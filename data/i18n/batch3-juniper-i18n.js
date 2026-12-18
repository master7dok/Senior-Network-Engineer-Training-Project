// Localized Batch 3 Juniper Networks Mastery Curriculum (+30 Topics: #1..#30 + 6 Subcategories)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, JSON/Python identifiers, protocol names, and industry acronyms remain strictly in English.
// NEVER include cliConfigs inside LEARNING_I18N topic objects!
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

  ensureVendor('uk', 'juniper');
  ensureVendor('pl', 'juniper');

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // NEW SUBCATEGORIES (6)
  // =========================================================================
  regSub(
    'juniper',
    'cisco-to-juniper-transition',
    {
      name: 'Apply-Groups, життєвий цикл оновлень та перехід із Cisco на Junos',
      summary: 'Шаблони успадкування через groups/apply-groups, безпека життєвого циклу NSSU/ISSU та структурна адаптація ментальної моделі з Cisco IOS-XE на Junos OS.'
    },
    {
      name: 'Apply-Groups, cykl aktualizacji i przejście z Cisco na Junos',
      summary: 'Szablony dziedziczenia przez groups/apply-groups, bezpieczeństwo aktualizacji NSSU/ISSU oraz strukturalne mapowanie modelu mentalnego z Cisco IOS-XE na Junos OS.'
    }
  );

  regSub(
    'juniper',
    'junos-ex-switching-security',
    {
      name: 'Кампусна комутація EX, ELS, STP та безпека доступу',
      summary: 'EX4100/EX4400/EX4650 Enhanced Layer 2 Software (ELS), поведінка VLAN/IRB/native-vlan-id, RSTP/MSTP/VSTP, безпека DHCP, 802.1X/PoE+ та порівняння з Catalyst/ISE.'
    },
    {
      name: 'Przełączanie kampusowe EX, ELS, STP i bezpieczeństwo dostępu',
      summary: 'EX4100/EX4400/EX4650 Enhanced Layer 2 Software (ELS), zachowanie VLAN/IRB/native-vlan-id, RSTP/MSTP/VSTP, bezpieczeństwo DHCP, 802.1X/PoE+ oraz porównanie z Catalyst/ISE.'
    }
  );

  regSub(
    'juniper',
    'junos-qfx-apstra-dc',
    {
      name: 'QFX EVPN-VXLAN Anycast, Type-5 DCI та Juniper Apstra IBN',
      summary: 'Розподілені Anycast-шлюзи проти VGA, архітектура MAC-VRF, запобігання петлям EVPN Type-5 DCI, blueprint-и й IBA-зонди Juniper Apstra та порівняння з Nexus/ACI.'
    },
    {
      name: 'QFX EVPN-VXLAN Anycast, Type-5 DCI oraz Juniper Apstra IBN',
      summary: 'Rozproszone bramy Anycast vs VGA, architektura MAC-VRF, zapobieganie pętlom EVPN Type-5 DCI, blueprinty i sondy IBA w Juniper Apstra oraz porównanie z Nexus/ACI.'
    }
  );

  regSub(
    'juniper',
    'junos-routing-ha-redistribution',
    {
      name: 'Редистрибуція маршрутів і висока доступність GRES/NSR',
      summary: 'Безпечна безпетльова редистрибуція протоколів через теги/preference та інженерія подвійного RE з GRES і Nonstop Active Routing (NSR).'
    },
    {
      name: 'Redystrybucja tras i wysoka dostępność GRES/NSR',
      summary: 'Bezpieczna bezpętlowa redystrybucja protokołów z użyciem tagów i preference oraz inżynieria podwójnych RE z GRES i Nonstop Active Routing (NSR).'
    }
  );

  regSub(
    'juniper',
    'junos-srx-ha-mnha',
    {
      name: 'SRX Multinode HA, діагностика IPsec і порівняння NGFW',
      summary: 'Layer 3 SRX Multinode HA (MNHA) через ICL/SRG проти Chassis Cluster, traceoptions для route-based IPsec та архітектурне порівняння SRX проти PAN-OS і FortiGate.'
    },
    {
      name: 'SRX Multinode HA, diagnostyka IPsec i porównanie NGFW',
      summary: 'Layer 3 SRX Multinode HA (MNHA) przez ICL/SRG vs Chassis Cluster, traceoptions dla route-based IPsec oraz architektoniczne porównanie SRX vs PAN-OS i FortiGate.'
    }
  );

  regSub(
    'juniper',
    'mist-cloud-api-operations',
    {
      name: 'Хмарні шаблони Mist, онбординг та автоматизація REST API',
      summary: 'Шаблони Org/Site, процеси онбордингу Claim/Adopt, успадкування змінних та офлайн-верифікація через синтетичні фікстури Python REST API.'
    },
    {
      name: 'Szablony chmurowe Mist, onboarding i automatyzacja REST API',
      summary: 'Szablony Org/Site, procesy onboardingu Claim/Adopt, dziedziczenie zmiennych oraz weryfikacja offline za pomocą syntetycznych testów Python REST API.'
    }
  );

  // =========================================================================
  // TOPIC 1: junos-re-pfe-ksyncd-exceptions
  // =========================================================================
  regTopic(
    'juniper',
    'junos-re-pfe-ksyncd-exceptions',
    {
      title: 'Внутрішня архітектура RE проти PFE, реплікація ядра ksyncd та ddos-protection від exception-трафіку',
      designBrief: 'Ізолюйте демони керування Routing Engine від конвеєрів ASIC Packet Forwarding Engine, перевіряйте реплікацію ядра ksyncd на подвійному RE й налаштовуйте багаторівневі полісери ddos-protection проти штормів винятків.',
      overview: 'Після Cisco IOS-XE, де одне ядро Linux (`IOSd` + `FED`/`QFP`) тісніше повʼязане на одношасійних комутаторах, інженери в Junos мають чітко усвідомлювати, що Routing Engine (RE) і Packet Forwarding Engine (PFE) працюють як окремі мережеві компʼютери всередині одного шасі. Транзитний трафік іде виключно в ASIC PFE, тоді як control-plane пакети й пошкоджені/TTL-1/ARP/нерозвʼязані кадри проходять внутрішнім punt-каналом під захистом трирівневих полісерів `ddos-protection` і фільтрів `lo0.0`, поки `ksyncd` реплікує стан ядра між Primary та Backup RE.',
      keyConcepts: [
        {
          term: 'Внутрішній транспорт RE-to-PFE і програмування FIB',
          detail: 'RE виконує `rpd` (RIB/протоколи), `dcd` (інтерфейси) і `chassisd`, передаючи активну таблицю пересилання (FIB/ланцюжки next-hop) внутрішнім IP-каналом (`em0`/`bme0`/`fxp`) до мікроядер PFE (`fpc`/`pfed` у класичному Junos або Distributed Data Store `evo-aftmand` у Junos Evolved).'
        },
        {
          term: 'ksyncd (Kernel Synchronization Daemon)',
          detail: 'На системах із двома RE (MX480/MX960, EX9200 або dual-RE QFX/SRX) `ksyncd` працює на Backup RE та віддзеркалює обʼєкти ядра Primary RE — інтерфейси, логічні юніти (`ifl`), маршрути (`rt`) і вказівники firewall-фільтрів, — завдяки чому перемикання GRES завершується без повної перебудови PFE next-hop.'
        },
        {
          term: 'Exception та host-bound punt-трафік',
          detail: 'Пакети, що потребують втручання CPU RE — привітання BGP/OSPF/IS-IS, розвʼязання ARP/ND, IP options, вичерпання TTL=0/1 для traceroute, генерація ICMP MTU-exceeded та gleaning-трафік — проходять punt-каналом із PFE на RE. Неполісовані шторми винятків (наприклад, сканування нерозподіленої /24 підмережі) здатні перевантажити CPU RE навіть при транзитному навантаженні менше 5%.'
        },
        {
          term: 'Трирівневий Junos ddos-protection проти фільтрів lo0.0',
          detail: 'Junos застосовує апаратний `ddos-protection` через полісери чипсетів PFE, агрегатні полісери FPC та агрегатні полісери RE (приблизно 50 груп протоколів: `ttl`, `arp`, `bgp`, `ospf`, `resolve`) ДО того, як пакети потраплять до stateless firewall-фільтрів на `lo0.0`. Вважайте `ddos-protection` автоматизованим rate-based CoPP, а input-фільтр на `lo0.0` — явним ACL-based CoPP.'
        }
      ],
      architectureDetails: [
        'Радіус ураження control plane і чому самих фільтрів `lo0.0` недостатньо: firewall-фільтр на `lo0.0` не розрізняє легітимний ARP/TTL-1 traceroute і петлю підсилення, якщо обидва підпадають під дозволене правило; `system ddos-protection` автоматично виявляє порушників на рівні PFE/FPC та ізолює проблемні потоки протоколів без втрати валідних BGP keepalive.',
        'Розподіл стану в Junos OS проти Junos OS Evolved: класичний FreeBSD Junos покладається на сокетну реплікацію `ksyncd` між RE0 і RE1; Junos Evolved (QFX5130/5220, PTX10000) замінює `ksyncd` розподіленим сховищем стану etcd/DDS Distributed Data Store, на яке нативно підписуються менеджери ASIC PFE й процеси маршрутизації.',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте `set system ddos-protection global disable-routing-engine` і не вимикайте PFE-полісери на робочих маршрутизаторах MX/QFX під час активного інциденту. Вимкнення DDoS-захисту знімає апаратне обмеження punt-трафіку й дає шторму ARP або TTL=1 заблокувати `rpd` і SSH-керування. Спершу завжди перевіряйте `show ddos-protection protocols violators`.',
        'Детермінований відкат та безпечний тюнінг: зафіксуйте базові лічильники через `show ddos-protection statistics`, застосуйте збільшення `bandwidth`/`burst` під `edit system ddos-protection protocols <proto>` із `commit confirmed 5`, перевірте `show ksyncd statistics` на резервному RE (`request routing-engine login other-routing-engine`) і виконайте відкат `rollback 1` + `commit`, якщо CPU RE перевищує 60%.'
      ],
      cliTitles: [
        'Перевірка стану RE/PFE, синхронізації ksyncd та порушників DDoS Protection',
        'Симульований діагностичний вивід і безпечний тюнінг DDoS-полісера з відкатом'
      ],
      expected: 'Simulated evidence: `show ddos-protection protocols violators` виділяє `ttl aggregate` у стані `violated` (`Dropped: 1690210` при `4500 pps`), тоді як `bgp` і `ospf` лишаються `ok` та утримують сесії в `Established`; на платформах із подвійним RE `show task replication` підтверджує `Synchronization complete`, а `show ksyncd state` показує нульові несинхронізовані дельти ядра.',
      troubleshooting: [
        {
          symptom: 'Сесії BGP і OSPF залишаються Up, але `show system processes extensive` показує перезапуски `ksyncd` на Backup RE (RE1) із тривогами `GRES not ready`',
          causes: [
            'Масове оновлення маршрутів/інтерфейсів або пошкоджений стан ядра `/var/db` переповнив чергу реплікації `ksyncd` між RE0 та RE1.',
            'Розбіжність версій Junos між RE0 і RE1 після перерваного встановлення ПЗ.'
          ],
          resolution: [
            'Звірте версії ПЗ на обох RE (`show version invoke-on all-routing-engines`) та перевірте аптайм через `show chassis routing-engine`.',
            'Перевірте реплікацію через `show task replication` та `/var/log/messages` на RE1 (`request routing-engine login other-routing-engine`).',
            'Якщо `ksyncd` застряг у розсинхронізації, тимчасово деактивуйте GRES у вікні обслуговування, чисто перезапустіть `ksyncd` або резервний RE (`request system reboot other-routing-engine`) та переконайтеся в `GRES ready` перед поверненням резервування.'
          ]
        },
        {
          symptom: 'NOC traceroute або ARP-розвʼязання періодично зазнають таймауту на одній лінійній карті, хоча транзитне пересилання через цей FPC не має втрат',
          causes: [
            'Полісер PFE `ddos-protection` для `ttl` або `resolve` (glean) перейшов у стан `violated` через петлю маршрутизації або зовнішнє сканування IP по нерозподіленій підмережі.',
            'Надмірно жорсткий вхідний firewall-фільтр `lo0.0` відкидає контрольні пакети ICMP/ARP після punt із PFE.'
          ],
          resolution: [
            'Виконайте `show ddos-protection protocols violators` і `show ddos-protection protocols resolve extensive`, щоб локалізувати точний FPC/PFE.',
            'Усуньте джерело сканування/петлі або додайте `discard`/`blackhole` маршрут для нерозподіленого простору в `routing-options static`, щоб такі пакети відкидалися в ASIC без punt на RE.',
            'Переконайтеся, що `State` повернувся до `ok` і лічильник `Dropped` перестав зростати.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим механізм Junos `system ddos-protection` захищає Routing Engine інакше, ніж stateless firewall-фільтр на `lo0.0`?',
          a: 'Фільтр на `lo0.0` — це явний ACL, який дозволяє або відкидає пакети за IP/протоколом/портом вже на етапі фільтрації до RE, тому флуд дозволеним протоколом (наприклад, ARP чи TTL=1) усе одно може перевантажити CPU. `system ddos-protection` працює раніше на рівні апаратних черг PFE, FPC і RE через по-протокольні token-bucket полісери (`ttl`, `arp`, `resolve`, `bgp`, `ospf`), автоматично ізолюючи шумних порушників і зберігаючи критичні протоколи маршрутизації. Найкраща практика — поєднувати обидва підходи: `lo0.0` блокує неавторизовані джерела, а `ddos-protection` обмежує швидкість дозволених винятків.'
        },
        {
          q: 'Яку саме роль виконує `ksyncd` на шасі Junos із двома RE і що зламається, якщо його реплікація зупиниться?',
          a: '`ksyncd` працює на Backup RE та реплікує стан ядра — описи інтерфейсів, логічні юніти, структури FIB/next-hop та привʼязки firewall-фільтрів — із ядра Primary RE. Якщо `ksyncd` зупиняється або падає, готовність GRES втрачається (`show system switchover` звітує `not ready`), тож відмова Primary RE призведе до холодного скидання PFE та перерви трафіку замість безшовного перемикання.'
        },
        {
          q: 'Чому сканування нерозподілених IP-адрес у безпосередньо підключеній підмережі /24 на MX або QFX спричиняє стрибки CPU на шляху PFE-to-RE?',
          a: 'Пакети, що потрапляють до безпосередньо підключеної підмережі без наявного хостового запису ARP/ND, викликають виняток PFE `resolve` (glean) і передаються на RE для надсилання запитів ARP/ND. Безперервне сканування вільних IP заливає чергу `resolve` DDoS; додавання статичного `discard`-маршруту з гіршим preference або налаштування полісерів `resolve` запобігає потраплянню ASIC-винятків на RE.'
        }
      ],
      labExercise: {
        title: 'Аудит винятків Control Plane і лабораторна робота з багаторівневих DDoS-полісерів',
        objectives: [
          'Простежити шляхи punt RE-to-PFE і перевірити базові пороги `ddos-protection`.',
          'Зімітувати флуд винятків TTL-1 на граничному інтерфейсі та спостерігати ізоляцію лічильника `violated` без впливу на BGP.'
        ],
        steps: [
          'Топологія: лабораторний vMX/MX (`192.0.2.1/30` на `ge-0/0/0.0`) у пірингу eBGP із `192.0.2.2/30` (`AS 65002`) під захистом CoPP-фільтра `lo0.0`.',
          'Зніміть базові показники `show ddos-protection statistics`, `show bgp summary` та `show chassis routing-engine`.',
          'Подайте сплеск UDP-пакетів із TTL=1 (`>3000 pps`) від генератора трафіку до немаршрутизованої IP-адреси через маршрутизатор; зафіксуйте статус `violated` для `ttl` у `show ddos-protection protocols violators`.',
          'Переконайтеся, що `show bgp summary` залишається `Established` без флапів сесії, зупиніть TTL-сплеск і перевірте відновлення полісера.'
        ]
      }
    },
    {
      title: 'Architektura RE vs PFE, replikacja jądra ksyncd oraz ddos-protection dla ruchu exception',
      designBrief: 'Odizoluj demony sterowania Routing Engine od potoków ASIC Packet Forwarding Engine, weryfikuj replikację jądra ksyncd na podwójnym RE i dostrajaj wielopoziomowe policery ddos-protection przeciwko burzom wyjątków.',
      overview: 'Po doświadczeniach z Cisco IOS-XE, gdzie jedno jądro Linux (`IOSd` + `FED`/`QFP`) jest ściślej powiązane na pojedynczych przełącznikach, inżynierowie Junos muszą przyswoić, że Routing Engine (RE) i Packet Forwarding Engine (PFE) działają jak dwa osobne komputery sieciowe w jednej obudowie. Ruch tranzytowy płynie wyłącznie w układach ASIC PFE, podczas gdy pakiety control-plane oraz ramki uszkodzone/TTL-1/ARP/nierozwiązane przechodzą wewnętrzną ścieżką punt chronioną trzystopniowymi policerami `ddos-protection` i filtrami `lo0.0`, a `ksyncd` replikuje stan jądra między Primary i Backup RE.',
      keyConcepts: [
        {
          term: 'Wewnętrzny transport RE-to-PFE i programowanie FIB',
          detail: 'RE uruchamia `rpd` (RIB/protokoły), `dcd` (interfejsy) i `chassisd`, przekazując aktywną tablicę przekazywania (FIB/łańcuchy next-hop) wewnętrznym łączem IP (`em0`/`bme0`/`fxp`) do mikrojąder PFE (`fpc`/`pfed` w klasycznym Junos lub Distributed Data Store `evo-aftmand` w Junos Evolved).'
        },
        {
          term: 'ksyncd (Kernel Synchronization Daemon)',
          detail: 'Na systemach z dwoma RE (MX480/MX960, EX9200 lub dual-RE QFX/SRX) `ksyncd` działa na Backup RE i odzwierciedla obiekty jądra Primary RE — interfejsy, jednostki logiczne (`ifl`), trasy (`rt`) i wskaźniki filtrów firewall — dzięki czemu przełączenie GRES kończy się bez przebudowy next-hopów PFE od zera.'
        },
        {
          term: 'Ruch exception i punt kierowany do hosta',
          detail: 'Pakiety wymagające interwencji CPU RE — pakiety hello BGP/OSPF/IS-IS, rozwiązywanie ARP/ND, opcje IP, wygaśnięcie TTL=0/1 w traceroute, generacja ICMP MTU-exceeded oraz ruch glean — przekraczają wewnętrzny kanał punt z PFE do RE. Nieograniczone powodzie wyjątków (np. skanowanie niealokowanej podsieci /24) potrafią wysycić CPU RE nawet przy ruchu tranzytowym poniżej 5%.'
        },
        {
          term: 'Trójwarstwowy Junos ddos-protection vs filtry lo0.0',
          detail: 'Junos egzekwuje sprzętowy `ddos-protection` przez policery chipsetów PFE, policery agregatowe FPC i policery agregatowe RE (ok. 50 grup protokołów, takich jak `ttl`, `arp`, `bgp`, `ospf`, `resolve`) ZANIM pakiety trafią do bezstanowych filtrów firewall na `lo0.0`. Traktuj `ddos-protection` jak automatyczny rate-based CoPP, a filtr wejściowy `lo0.0` jak jawny ACL-based CoPP.'
        }
      ],
      architectureDetails: [
        'Promień rażenia control plane i dlaczego same filtry `lo0.0` nie wystarczą: bezstanowy filtr na `lo0.0` nie odróżni uprawnionego ruchu ARP/TTL-1 traceroute od pętli wzmacniającej, jeśli oba trafiają w tę samą dozwoloną regułę; `system ddos-protection` wykrywa naruszycieli automatycznie na poziomie PFE/FPC i izoluje błędne strumienie bez zrywania poprawnych keepalive BGP.',
        'Dystrybucja stanu w Junos OS vs Junos OS Evolved: klasyczny Junos oparty na FreeBSD polega na replikacji gniazd `ksyncd` między RE0 a RE1; Junos Evolved (QFX5130/5220, PTX10000) zastępuje `ksyncd` rozproszoną bazą stanu etcd/DDS Distributed Data Store, do której natywnie subskrybują się menedżery ASIC PFE i procesy routingu.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie ustawiaj `set system ddos-protection global disable-routing-engine` ani nie wyłączaj policerów PFE na produkcyjnych routerach MX/QFX podczas trwającego incydentu. Wyłączenie ochrony DDoS usuwa sprzętowe ograniczanie ruchu punt i pozwala burzy ARP lub TTL=1 zablokować `rpd` oraz zarządzanie SSH. Najpierw zawsze sprawdzaj `show ddos-protection protocols violators`.',
        'Deterministyczny rollback i bezpieczne strojenie: zapisz bazowe liczniki poleceniem `show ddos-protection statistics`, wdróż zwiększenie `bandwidth`/`burst` w `edit system ddos-protection protocols <proto>` z `commit confirmed 5`, sprawdź `show ksyncd statistics` na zapasowym RE (`request routing-engine login other-routing-engine`) i wycofaj zmianę przez `rollback 1` + `commit`, jeśli obciążenie CPU RE przekroczy 60%.'
      ],
      cliTitles: [
        'Inspekcja kondycji RE/PFE, synchronizacji ksyncd i naruszycieli DDoS Protection',
        'Symulowany wynik diagnostyczny i bezpieczne strojenie policera DDoS z rollbackiem'
      ],
      expected: 'Simulated evidence: `show ddos-protection protocols violators` izoluje `ttl aggregate` w stanie `violated` (`Dropped: 1690210` przy `4500 pps`), podczas gdy `bgp` i `ospf` pozostają `ok` i utrzymują sesje w `Established`; na platformach dual-RE `show task replication` potwierdza `Synchronization complete`, a `show ksyncd state` wykazuje zero zaległych delt obiektów jądra.',
      troubleshooting: [
        {
          symptom: 'Sesje BGP i OSPF pozostają Up, lecz `show system processes extensive` zgłasza restarty `ksyncd` na Backup RE (RE1) z alarmami `GRES not ready`',
          causes: [
            'Masowa zmiana tras/interfejsów lub uszkodzony stan jądra `/var/db` przepełniły kolejkę replikacji `ksyncd` między RE0 i RE1.',
            'Rozbieżność wersji Junos między RE0 i RE1 po przerwanej instalacji oprogramowania.'
          ],
          resolution: [
            'Porównaj wersje oprogramowania na obu RE (`show version invoke-on all-routing-engines`) i sprawdź czas pracy przez `show chassis routing-engine`.',
            'Zweryfikuj status replikacji przez `show task replication` oraz logi `/var/log/messages` na RE1 (`request routing-engine login other-routing-engine`).',
            'Jeśli `ksyncd` pozostaje zablokowany w desynchronizacji, wyłącz tymczasowo GRES w oknie serwisowym, czysto zrestartuj `ksyncd` lub przeładuj zapasowy RE (`request system reboot other-routing-engine`) i potwierdź `GRES ready` przed przywróceniem gotowości failover.'
          ]
        },
        {
          symptom: 'Traceroute NOC lub rozwiązywanie ARP okresowo wygasają na jednej karcie liniowej, mimo że ruch tranzytowy przez ten FPC ma zero strat',
          causes: [
            'Policer PFE `ddos-protection` dla `ttl` lub `resolve` (glean) przeszedł w stan `violated` z powodu pętli routingu lub skanowania zewnętrznych IP w niezaalokowanej podsieci podłączonej bezpośrednio.',
            'Zbyt restrykcyjny filtr wejściowy firewall `lo0.0` odrzucający pakiety sterujące ICMP/ARP po przejściu punt z PFE.'
          ],
          resolution: [
            'Uruchom `show ddos-protection protocols violators` oraz `show ddos-protection protocols resolve extensive`, aby wskazać dokładny FPC/PFE odrzucający pakiety.',
            'Wyeliminuj źródło skanowania/pętli lub dodaj trasę `discard`/`blackhole` dla nieprzydzielonej przestrzeni w podsumowaniu `routing-options static`, by niechciane pakiety ginęły w układzie ASIC zamiast trafiać na RE.',
            'Potwierdź przywrócenie, obserwując powrót `State` do `ok` i zatrzymanie przyrostu licznika `Dropped`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `system ddos-protection` w Junos chroni Routing Engine inaczej niż bezstanowy filtr firewall na `lo0.0`?',
          a: 'Filtr na `lo0.0` jest jawnym ACL, który przepuszcza lub odrzuca pakiety na podstawie IP/protokołu/portu dopiero na etapie filtra RE, więc powódź dozwolonym protokołem (jak ARP czy TTL=1) może nadal przeciążyć CPU. `system ddos-protection` działa wcześniej w sprzęcie na kolejkach PFE, FPC i RE poprzez policery token-bucket per protokół (`ttl`, `arp`, `resolve`, `bgp`, `ospf`), automatycznie izolując hałaśliwych sprawców przy jednoczesnej ochronie kluczowych protokołów routingu. Najlepsza praktyka łączy oba mechanizmy: `lo0.0` odcina nieautoryzowane źródła, a `ddos-protection` ogranicza tempo dozwolonych wyjątków.'
        },
        {
          q: 'Jaką dokładnie rolę pełni `ksyncd` w obudowie Junos z dwoma RE i co przestaje działać po zatrzymaniu replikacji?',
          a: '`ksyncd` działa na Backup RE, replikując stan jądra — definicje interfejsów, jednostki logiczne, struktury FIB/next-hop i powiązania filtrów firewall — z jądra Primary RE. Jeśli `ksyncd` zatrzyma się lub ulegnie awarii, gotowość GRES zawodzi (`show system switchover` zgłasza `not ready`), co oznacza, że awaria Primary RE wymusi zimny reset PFE i wielosekundową/minutową przerwę zamiast bezuderzeniowego przełączenia.'
        },
        {
          q: 'Dlaczego skanowanie niezaalokowanych adresów IP wewnątrz bezpośrednio podłączonej podsieci /24 na MX lub QFX wywołuje skoki CPU na ścieżce PFE-to-RE?',
          a: 'Pakiety trafiające do bezpośrednio podłączonej podsieci bez istniejącego wpisu hosta ARP/ND wyzwalają wyjątek PFE `resolve` (glean) kierowany metodą punt do RE, aby jądro mogło wysłać zapytania ARP/ND. Ciągłe skanowanie wolnych adresów zalewa kolejkę DDoS `resolve`; dodanie statycznej trasy `discard` o niższym preference lub dostrojenie policerów `resolve` zapobiega docieraniu wyjątków ASIC do RE.'
        }
      ],
      labExercise: {
        title: 'Audyt wyjątków Control Plane i laboratorium wielopoziomowych policerów DDoS',
        objectives: [
          'Zmapować ścieżki punt RE-to-PFE i zweryfikować bazowe progi `ddos-protection`.',
          'Zasymulować powódź wyjątków TTL-1 na interfejsie brzegowym i zaobserwować izolację licznika `violated` bez zakłócania BGP.'
        ],
        steps: [
          'Topologia: laboratoryjny vMX/MX (`192.0.2.1/30` na `ge-0/0/0.0`) w sesji eBGP z `192.0.2.2/30` (`AS 65002`) chroniony filtrem CoPP na `lo0.0`.',
          'Zapisz wartości bazowe `show ddos-protection statistics`, `show bgp summary` oraz `show chassis routing-engine`.',
          'Wygeneruj impuls pakietów UDP z TTL=1 (`>3000 pps`) w kierunku nieroutowanego adresu IP przez router; zaobserwuj flagę `violated` dla `ttl` w `show ddos-protection protocols violators`.',
          'Potwierdź, że `show bgp summary` pozostaje `Established` z zerowym flappowaniem sesji, zatrzymaj strumień TTL i zweryfikuj powrót policera.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: junos-commit-confirmed-rollback-rescue
  // =========================================================================
  regTopic(
    'juniper',
    'junos-commit-confirmed-rollback-rescue',
    {
      title: 'Транзакційні коміти: Candidate/Active DB, commit confirmed, Rollback 0–49 та архівування Rescue',
      designBrief: 'Усуньте втрату доступу до керування й дрейф конфігурації завдяки транзакційному буферу candidate, аварійним таймерам commit confirmed, 50-слотовим дифам rollback, базовому знімку rescue та автоматичному зовнішньому архівуванню.',
      overview: 'Cisco IOS-XE виконує кожну команду негайно у `running-config` (`wr mem` лише копіює running у startup), змушуючи інженерів покладатися на перезавантаження `reload in 5` під час редагування віддалених WAN ACL. Junos замінює негайне виконання атомарним рушієм бази даних: зміни живуть виключно у файлі candidate, доки `commit` не пройде семантичну перевірку (`commit check`). Разом із таймерами автовідкату `commit confirmed`, 50 історичними слотами (`0`–`49`), еталонним образом `rescue` та експортом `transfer-on-commit` через SCP/SFTP Junos забезпечує безпеку змін рівня баз даних без ребуту пристрою.',
      keyConcepts: [
        {
          term: 'Буфер Candidate проти бази Active та місця зберігання',
          detail: 'Редагування змінює БД candidate (`juniper.db`) без впливу на `rpd`/`pfed`. Після `commit` активний файл (`juniper.conf.gz`) і 3 останні коміти (`0..3`) зберігаються у flash `/config/`, а історичні ревізії `4..49` ротуються в `/var/db/config/`.'
        },
        {
          term: 'commit check, commit confirmed і семантика подвійного підтвердження',
          detail: '`commit check` перевіряє синтаксис, перехресні посилання (відсутні prefix-list/зони) й апаратні обмеження без зміни runtime-стану. `commit confirmed <minutes>` (1–65535, типово 10) активує зміни й запускає таймер відліку; виконання повторного `commit check`, `commit` або `commit and-quit` до завершення таймера закріплює зміни назавжди.'
        },
        {
          term: 'rollback 0 проти rollback 1 проти load replace',
          detail: '`rollback 0` скидає незакомічені правки у вашому candidate-буфері, повертаючи його до поточної активної конфігурації. `rollback 1` завантажує попередній закомічений конфіг у candidate (`rollback 1` НЕ набуває чинності, доки ви не перевірите `show | compare` і не виконаєте `commit`!).'
        },
        {
          term: 'Rescue-конфігурація та зовнішнє архівування',
          detail: '`request system configuration rescue save` знімає перевірений аварійний зліпок (`rollback rescue`), що зберігається окремо від 50 ротаційних комітів. Налаштування `system archival configuration transfer-on-commit` автоматично експортує кожен закомічений конфіг через SCP/SFTP/HTTP до Git або резервного сервера.'
        }
      ],
      architectureDetails: [
        'Пастка синхронізації Dual-RE (`commit synchronize`): на шасі з двома RE (MX480/EX9200/SRX) звичайний `commit` оновлює ЛИШЕ локальний Primary RE! Якщо RE0 відмовить до запуску `commit synchronize`, RE1 завантажиться із застарілою конфігурацією. Завжди вмикайте `set system commit synchronize` глобально, щоб кожен commit атомарно записувався на обидва RE.',
        'Контексти редагування Shared проти Private проти Exclusive: використовуйте `configure private` у щоденному траблшутингу, щоб інший оператор чи скрипт Mist/Ansible випадково не закомітив ваш незавершений фрагмент; залишайте `configure exclusive` для великих вікон змін, де треба заблокувати паралельні коміти автоматизації.',
        'Передумови та попередження про операційний ризик: ніколи не запускайте `commit confirmed` на щойно зібраному dual-RE шасі без перевірки `commit synchronize` і вільного місця у `/var/log/messages` (`>15%` вільно в `/config` і `/var`). Якщо flash-розділ `/config` переповниться через старі core-дампи або trace-логи, коміти падають із `mgd: error: cannot write configuration file`, не даючи оператору чисто виконати відкат під час збою.',
        'Детермінований відкат та аварійне відновлення: перед редагуванням WAN-аплинків, BGP-політик чи фільтрів `lo0.0` оновіть rescue-точку (`request system configuration rescue save`), виконайте `commit confirmed 3 comment "CHG-xxx"`, перевірте OOB-доступ і стан BGP/OSPF та підтвердіть зміну. Якщо SSH завис, зачекайте 180 секунд для авто-відкату Junos; якщо помилковий конфіг уже підтверджено, виконайте `rollback 1` -> `show | compare` -> `commit` (або `rollback rescue` + `commit` при серйозному пошкодженні).'
      ],
      cliTitles: [
        'Глобальні параметри безпеки Commit, базовий знімок Rescue й автоматичне зовнішнє архівування',
        'Безпечний процес перемикання, аудит Diff та виконання Rollback'
      ],
      expected: 'Simulated evidence: `show system commit` фіксує індекс `0` зі статусом `commit confirmed, rollback in 4mins`, доки підтверджувальний `commit` не знімає таймер; якщо підтвердження не надходить протягом 3 хвилин, Junos автоматично відновлює ревізію `1`, записує `UI_COMMIT_CONFIRMED_ROLLBACK` у syslog і видаляє підготовлений маршрут `198.51.100.0/24`.',
      troubleshooting: [
        {
          symptom: 'Оператор вводить `rollback 1` у режимі configure, очікуючи миттєвого повернення трафіку, але зламаний маршрут чи фільтр залишається активним',
          causes: [
            'У Junos `rollback N` лише завантажує історичну ревізію N у буфер candidate; це НЕ змінює активне пересилання до виконання `commit`.'
          ],
          resolution: [
            'Виконайте `show | compare` у режимі configure для перевірки точної дельти `-` і `+`.',
            'Запустіть `commit` (або `commit and-quit`) для активації відновленої конфігурації та перевірте `show system commit`.'
          ]
        },
        {
          symptom: '`commit` завершується з помилкою `error: configuration database modified` або `error: file write failed` у `/config`',
          causes: [
            'Паралельний commit автоматизації відбувся під час роботи в неприватному режимі `configure`, або розділ `/config` чи `/var` заповнився на 100% через неротовані traceoptions/core-файли.'
          ],
          resolution: [
            'Перевірте використання диска через `show system storage` і визначте великі файли через `request system storage cleanup dry-run`.',
            'Очистьте старі знімки/логи (`request system storage cleanup`), увійдіть у `configure private`, звірте `show | compare` і повторіть commit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `commit confirmed` вимагає повторного `commit` (або `commit check`) і яка типова помилка застає інженерів Cisco зненацька після введення `rollback 1`?',
          a: '`commit confirmed N` запускає аварійний таймер зворотного відкату в `mgd`; без другого `commit` або `commit check` до спливання N хвилин Junos вважає зміну втратою керування та автоматично повертає попередній конфіг. Інженери Cisco також часто забувають, що `rollback 1` лише завантажує попередню версію в буфер candidate — до перегляду `show | compare` та виконання `commit` робочий трафік продовжує працювати зі старим/зламаним конфігом.'
        },
        {
          q: 'Чим `rescue configuration` відрізняється від `rollback 49` і коли варто покладатися на кожен механізм?',
          a: 'Слоти `0..49` утворюють кільцевий буфер FIFO: якщо конвеєр автоматизації або серія правок зробить 55 швидких комітів, остання відома справна конфігурація витісниться зі слоту 49. Конфігурація `rescue` (`request system configuration rescue save`) зберігається окремо від рухомої 50-комітної історії до явного перезапису, дозволяючи детерміновано відновити доступ і ядро маршрутизації командою `rollback rescue` + `commit`.'
        },
        {
          q: 'Чому на шасі MX480 із двома RE обовʼязковий параметр `commit synchronize`, навіть якщо звичайний `commit` успішно виконується на RE0?',
          a: 'Звичайний `commit` оновлює лише активний RE (`re0`). Без `set system commit synchronize` (або явного `commit synchronize`) на RE1 залишається застаріла база конфігурації, тож під час GRES/перемикання RE резервний модуль стартує зі старими політиками чи відсутніми інтерфейсами.'
        }
      ],
      labExercise: {
        title: 'Симуляція відновлення після втрати доступу через commit confirmed і Rescue Rollback',
        objectives: [
          'Простежити автоматичний відкат по таймеру після застосування фільтра, що блокує керування, через `commit confirmed 1`.',
          'Відпрацювати відновлення еталонного стану командою `rollback rescue` та перевірку історії `show system commit`.'
        ],
        steps: [
          'Виконайте `request system configuration rescue save` на лабораторному vMX/vEX після перевірки працездатності SSH і BGP.',
          'У режимі `configure private` застосуйте фільтр на `lo0.0`, що блокує порт `22`, перевірте `show | compare` та виконайте `commit confirmed 1`.',
          'Переконайтеся, що SSH-сесія обривається, зачекайте 70 секунд без втручання через консоль, а потім перевірте автоматичне відновлення SSH.',
          'Увійдіть знову та перегляньте `show system commit` і `show log messages | match COMMIT_CONFIRMED` для підтвердження авто-відкату.'
        ]
      }
    },
    {
      title: 'Transakcyjne commity: Candidate/Active DB, commit confirmed, Rollback 0–49 i archiwizacja Rescue',
      designBrief: 'Wyeliminuj utratę dostępu zarządzającego i dryf konfiguracji dzięki transakcyjnemu buforowi candidate, awaryjnym timerom commit confirmed, 50-slotowym diffom rollback, bazowym migawkom rescue i automatycznej archiwizacji poza urządzeniem.',
      overview: 'Cisco IOS-XE wykonuje każde polecenie natychmiast w `running-config` (`wr mem` kopiuje jedynie running do startup), zmuszając inżynierów do polegania na restartach `reload in 5` przy edycji zdalnych ACL WAN. Junos zastępuje natychmiastową egzekucję atomowym silnikiem bazodanowym: zmiany żyją wyłącznie w pliku candidate do momentu przejścia walidacji semantycznej (`commit check`) w trakcie `commit`. W połączeniu z timerem cofnięcia `commit confirmed`, 50 historycznymi slotami (`0`–`49`), złotym punktem `rescue` i eksportem `transfer-on-commit` przez SCP/SFTP Junos gwarantuje bezpieczeństwo zmian klasy bazodanowej bez restartu sprzętu.',
      keyConcepts: [
        {
          term: 'Bufor Candidate vs baza Active i lokalizacje zapisu',
          detail: 'Edycja modyfikuje bazę candidate (`juniper.db`) bez wpływu na `rpd`/`pfed`. Po wykonaniu `commit` plik aktywny (`juniper.conf.gz`) oraz 3 najnowsze commity (`0..3`) trafiają do pamięci flash `/config/`, natomiast rewizje historyczne `4..49` rotują w `/var/db/config/`.'
        },
        {
          term: 'commit check, commit confirmed i semantyka podwójnego potwierdzenia',
          detail: '`commit check` sprawdza składnię, odwołania krzyżowe (brakujące prefix-listy/strefy) i ograniczenia sprzętowe bez zmiany stanu runtime. `commit confirmed <minutes>` (1–65535, domyślnie 10) aktywuje zmiany wraz z odliczaniem powrotu; wydanie drugiego `commit check`, `commit` lub `commit and-quit` przed upływem czasu zatwierdza zmianę na stałe.'
        },
        {
          term: 'rollback 0 vs rollback 1 vs load replace',
          detail: '`rollback 0` odrzuca niezatwierdzone zmiany w buforze candidate, wyrównując go do bieżącej konfiguracji aktywnej. `rollback 1` ładuje poprzedni zatwierdzony stan do candidate (`rollback 1` NIE działa w sieci, dopóki nie sprawdzisz `show | compare` i nie wydasz `commit`!).'
        },
        {
          term: 'Konfiguracja Rescue i archiwizacja poza urządzeniem',
          detail: '`request system configuration rescue save` zapisuje sprawdzony punkt awaryjny (`rollback rescue`) niezależnie od 50 rotujących commitów. Włączenie `system archival configuration transfer-on-commit` automatycznie eksportuje każdy commit przez SCP/SFTP/HTTP na serwer Git lub backupowy.'
        }
      ],
      architectureDetails: [
        'Pułapka synchronizacji Dual-RE (`commit synchronize`): na obudowach z dwoma RE (MX480/EX9200/SRX) zwykły `commit` aktualizuje WYŁĄCZNIE lokalny Primary RE! Jeśli RE0 zawiedzie przed uruchomieniem `commit synchronize`, RE1 uruchomi się z nieaktualną konfiguracją. Zawsze włączaj `set system commit synchronize` globalnie, by każdy commit atomowo zapisywał się na obu RE.',
        'Konteksty edycji Shared vs Private vs Exclusive: używaj `configure private` w codziennym troubleshootingu, aby inny operator albo skrypt Mist/Ansible przypadkiem nie zatwierdził twoich niedokończonych zmian; rezerwuj `configure exclusive` na duże okna zmian blokujące równoległą automatyzację.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie używaj `commit confirmed` na nowo zestawianym dual-RE bez weryfikacji `commit synchronize` i wolnej przestrzeni w `/var/log/messages` (`>15%` wolnego w `/config` i `/var`). Jeśli partycja flash `/config` zapełni się z powodu starych zrzutów core lub logów trace, commity zakończą się błędem `mgd: error: cannot write configuration file`, uniemożliwiając czyste wycofanie podczas awarii.',
        'Deterministyczny rollback i odzyskiwanie awaryjne: przed dotknięciem uplinków WAN, polityk BGP lub filtrów `lo0.0` zapisz świeży punkt ratunkowy (`request system configuration rescue save`), uruchom `commit confirmed 3 comment "CHG-xxx"`, sprawdź dostęp OOB oraz BGP/OSPF i potwierdź zmianę. Gdy SSH zawiśnie, odczekaj 180 sekund na automatyczny powrót Junos; jeśli błędny stan został już potwierdzony, wykonaj `rollback 1` -> `show | compare` -> `commit` (lub `rollback rescue` + `commit` przy poważnym uszkodzeniu).'
      ],
      cliTitles: [
        'Globalne mechanizmy bezpieczeństwa Commit, baza Rescue i automatyczna archiwizacja',
        'Bezpieczny proces wdrożenia, audyt Diff i procedura Rollback'
      ],
      expected: 'Simulated evidence: `show system commit` zapisuje indeks `0` z komunikatem `commit confirmed, rollback in 4mins`, dopóki potwierdzający `commit` nie anuluje odliczania; w razie braku potwierdzenia przez 3 minuty Junos automatycznie przywraca rewizję `1`, loguje `UI_COMMIT_CONFIRMED_ROLLBACK` w syslogu i usuwa przygotowaną trasę `198.51.100.0/24`.',
      troubleshooting: [
        {
          symptom: 'Operator wpisuje `rollback 1` w trybie configure oczekując natychmiastowego powrotu ruchu, lecz uszkodzona trasa lub filtr pozostaje aktywna',
          causes: [
            'W Junos `rollback N` ładuje jedynie historyczną rewizję N do bufora candidate; NIE zmienia aktywnego przekazywania dopóki nie zostanie wykonany `commit`.'
          ],
          resolution: [
            'Uruchom `show | compare` w trybie configure, aby sprawdzić dokładną deltę `-` i `+`.',
            'Wykonaj `commit` (lub `commit and-quit`), aby aktywować przywróconą konfigurację, a następnie sprawdź `show system commit`.'
          ]
        },
        {
          symptom: '`commit` kończy się błędem `error: configuration database modified` lub `error: file write failed` na `/config`',
          causes: [
            'Równoległy commit automatyzacji nastąpił w nieprywatnym trybie `configure`, albo partycja flash `/config` / `/var` osiągnęła 100% zajętości przez nierotowane logi traceoptions lub pliki core.'
          ],
          resolution: [
            'Sprawdź zajętość dysku przez `show system storage` i namierz duże pliki poleceniem `request system storage cleanup dry-run`.',
            'Usuń stare migawki/logi (`request system storage cleanup`), przejdź do `configure private`, sprawdź `show | compare` i ponów commit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `commit confirmed` wymaga drugiego `commit` (lub `commit check`) i jaka częsta pomyłka zaskakuje inżynierów Cisco po wydaniu `rollback 1`?',
          a: '`commit confirmed N` uruchamia w `mgd` zegar awaryjnego wycofania; bez powtórnego `commit` lub `commit check` przed upływem N minut Junos uznaje zmianę za odcięcie dostępu i automatycznie przywraca poprzedni stan. Inżynierowie Cisco często zapominają też, że `rollback 1` ładuje wcześniejszą konfigurację jedynie do bufora candidate — dopóki nie przejrzysz `show | compare` i nie wydasz `commit`, ruch produkcyjny nadal korzysta z błędnej konfiguracji.'
        },
        {
          q: 'Czym różni się `rescue configuration` od `rollback 49` i kiedy należy polegać na każdym z nich?',
          a: 'Sloty `0..49` tworzą bufor pierścieniowy FIFO: jeśli potok automatyzacji lub seria testów wykona 55 szybkich commitów, ostatni znany poprawny stan wypadnie poza slot 49. Konfiguracja `rescue` (`request system configuration rescue save`) jest przechowywana niezależnie poza 50-slotową historią do czasu jawnego nadpisania, umożliwiając deterministyczne przywrócenie dostępu i rdzenia poleceniem `rollback rescue` + `commit`.'
        },
        {
          q: 'Dlaczego na obudowie MX480 z dwoma RE wymagane jest `commit synchronize`, nawet jeśli zwykły `commit` przechodzi bezbłędnie na RE0?',
          a: 'Standardowy `commit` zapisuje zmianę tylko na aktywnym RE (`re0`). Bez `set system commit synchronize` (lub jawnego `commit synchronize`) moduł RE1 zachowuje przestarzałą bazę konfiguracji i podczas przełączenia GRES/RE uruchomi się ze starymi politykami albo brakującymi interfejsami.'
        }
      ],
      labExercise: {
        title: 'Symulacja odzyskania po utracie dostępu z użyciem commit confirmed i Rescue Rollback',
        objectives: [
          'Zaobserwować automatyczny rollback po wygaśnięciu czasu po zastosowaniu filtra blokującego zarządzanie przez `commit confirmed 1`.',
          'Przećwiczyć odzyskiwanie znanego poprawnego stanu przez `rollback rescue` i weryfikację historii `show system commit`.'
        ],
        steps: [
          'Uruchom `request system configuration rescue save` na laboratoryjnym vMX/vEX po potwierdzeniu poprawnego działania SSH i BGP.',
          'W trybie `configure private` nałóż na `lo0.0` filtr blokujący port `22`, przejrzyj `show | compare` i wykonaj `commit confirmed 1`.',
          'Potwierdź przerwanie połączenia SSH, odczekaj 70 sekund bez ingerencji w konsolę, a następnie zweryfikuj samoczynne odzyskanie dostępu SSH.',
          'Zaloguj się ponownie i sprawdź `show system commit` oraz `show log messages | match COMMIT_CONFIRMED`, potwierdzając automatyczne cofnięcie.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: junos-apply-groups-upgrades-lifecycle
  // =========================================================================
  regTopic(
    'juniper',
    'junos-apply-groups-upgrades-lifecycle',
    {
      title: 'Шаблони успадкування (groups / apply-groups), display-фільтри та життєвий цикл оновлень NSSU/ISSU',
      designBrief: 'Стандартизуйте конфігурації парку через шаблони успадкування groups/apply-groups із масками, перевіряйте розгорнуті блоки за допомогою pipe display inheritance та виконуйте зважені оновлення ПЗ NSSU/ISSU.',
      overview: 'Великі мережі Junos уникають дрейфу copy-paste, виносячи спільні параметри інтерфейсів, CoPP-фільтри, NTP/syslog та таймери OSPF/BFD у блоки `[edit groups]`, що підключаються через `apply-groups`. Водночас команди часто наштовхуються на дві пастки: інженери не бачать успадкованих рядків під час звичайного `show` або припускають, що `NSSU`/`ISSU` дає безперервне оновлення на апаратних топологіях, які насправді мовчки перезавантажують лінійні карти.',
      keyConcepts: [
        {
          term: 'Конфігураційні групи з масками й порядок apply-groups',
          detail: 'Блок `groups` використовує шаблони на кшталт `<ge-*>` або `<*>`, щоб підставляти спільні атрибути (`mtu 9216`, `lacp periodic fast`, `ether-options`) у відповідні обʼєкти. `apply-groups` обчислюється зліва направо: перші в списку групи мають вищий пріоритет за наступні, а явна локальна конфігурація завжди перекриває успадковані значення, якщо не вказано `apply-groups-except`.'
        },
        {
          term: 'Ієрархічний режим проти Set та інспекція pipe (`| display inheritance`)',
          detail: 'Звичайний `show` показує лише посилання `apply-groups`, приховуючи успадковані листки! Завжди запускайте `show interfaces | display inheritance` (або `| display inheritance no-comments` + `| display set`) перед аудитом чи траблшутингом, щоб не проґавити приховані `mtu`, `hold-time` чи `filter`.'
        },
        {
          term: 'Архітектурні передумови NSSU проти Unified ISSU',
          detail: 'NSSU (`request system software nonstop-upgrade`) оновлює учасників Virtual Chassis послідовно (Backup RE -> Linecards -> перемикання Primary RE) на підтримуваних стеках EX. Unified ISSU (`request system software in-service-upgrade`) оновлює дво-RE шасі MX/EX9200 із GRES + NSR так, що транзитне пересилання PFE триває під час перезапуску control plane.'
        },
        {
          term: 'Попереднє завантаження та платформні обмеження оновлення',
          detail: 'ISSU/NSSU накладає суворі обмеження на крок версій (зазвичай сусідні EEOL/feature-релізи), вимагає чистої синхронізації `GRES` + `NSR` + `commit synchronize` і часто НЕ ПІДТРИМУЄТЬСЯ при увімкненому EVPN-VXLAN чи змінах мікрокоду ASIC — тоді застосовують планові вікна зі стандартним `request system software add`.'
        }
      ],
      architectureDetails: [
        'Запобігання несподіваному локальному перекриттю груп: оскільки явні значення перемагають `apply-groups`, якщо хтось вручну вкаже `mtu 1500` на `xe-0/0/5`, група `GLOBAL-JUMBO` (`mtu 9216`) мовчки поступиться на цьому порту. Поєднуйте `| display inheritance` із перевірками дрейфу NetBox/CI.',
        'Подвійна страховка розділом (`request system snapshot slice alternate`): перед оновленням будь-якого EX/MX/QFX зробіть знімок робочої Junos OS на альтернативний slice диска/USB. У разі післяоновленнєвої паніки BIOS/ядра пристрій завантажиться зі здорового резервного розділу без виїзду інженера з консоллю.',
        'Передумови та попередження про операційний ризик: ніколи не запускайте `request system software in-service-upgrade` або `nonstop-upgrade` без перевірки матриць сумісності ISSU/NSSU в Release Notes саме для вашого переходу версій, вільного простору `show chassis routing-engine` (`>2.5 GB` після `request system storage cleanup`) та чистого `show task replication`. Пропуск проміжних релізів або запуск ISSU на непідтримуваних EVPN/QFX топологіях призводить до аварійного перезавантаження лінійних карт.',
        'Детермінований відкат: зніміть резервний root (`request system snapshot slice alternate`), збережіть `rescue` конфіг (`request system configuration rescue save`), скопіюйте конфігурацію назовні та тестуйте новий `.tgz` без `no-validate`. У разі збою після оновлення поверніться командою `request system software rollback` або завантажте резервний розділ (`request system reboot slice alternate`).'
      ],
      cliTitles: [
        'Стандартизовані параметри інтерфейсів і маршрутизації через groups / apply-groups',
        'Ворота перевірки перед оновленням, snapshot та контрольоване оновлення ПЗ'
      ],
      expected: 'Simulated evidence: `show interfaces ge-0/0/10 | display inheritance` показує рядок `## \'ACCESS-PORT-DEFAULTS\' storm-control DEFAULT-SC` під `ge-0/0/10`, тоді як `ge-0/0/47` його не має через `apply-groups-except`; `show system switchover` звітує `Switchover Ready` перед запуском `nonstop-upgrade`.',
      troubleshooting: [
        {
          symptom: 'Порти відкидають jumbo-кадри (поведінка `MTU 1514`), хоча група `CORE-UPLINK-DEFAULTS` задає `mtu 9216`',
          causes: [
            'Аплинк має імʼя `xe-0/0/x` або `ae0` замість `<et-*>`, тому маска `<et-*>` у `groups` не спрацювала.',
            'Раніша в списку `apply-groups` група або явне `mtu 1500` на фізичному інтерфейсі перекрили налаштування групи.'
          ],
          resolution: [
            'Запустіть `show interfaces xe-0/0/1 | display inheritance`, щоб побачити фактично успадковані атрибути й коментарі походження (`## inherited from group ...`).',
            'Оновіть маску групи до `<[xe|et]-*>` або додайте `ae*`, перевірте порядок пріоритету `apply-groups` та активне MTU через `show interfaces xe-0/0/1 | match MTU`.'
          ]
        },
        {
          symptom: '`request system software in-service-upgrade` зупиняється на попередній перевірці з `ISSU not supported` або `configuration validation failed`',
          causes: [
            'Діапазон версій перевищує підтримуваний Juniper однокроковий перехід ISSU, або активна непідтримувана функція (напр., окремі профілі EVPN/VXLAN чи firewall).',
            'Незакомічені правки candidate або розсинхронізація конфігу/ПЗ між RE0 і RE1 зірвали готовність GRES.'
          ],
          resolution: [
            'Переконайтеся, що `show configuration | compare` порожній, і виконайте `commit synchronize` між обома RE.',
            'Звіртеся з матрицею ISSU у Release Notes цільової версії; за відсутності підтримки заплануйте вікно обслуговування та виконайте стандартне двокрокове оновлення (`request system software add ...` із `validate`), оновивши спершу backup RE, потім перемикання і primary RE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому перегляд `show interfaces` без `| display inheritance` здатен ввести інженера в оману під час траблшутингу Junos?',
          a: 'Типово `show` виводить лише явно записані рядки блоку й окремо друкує посилання `apply-groups [ ... ]`, приховуючи успадковані параметри (`mtu`, `storm-control`, `bfd-liveness-detection` чи фільтри `lo0`). Додавання `| display inheritance` розгортає всі успадковані твердження прямо всередині цільового обʼєкта з коментарями `##`, що називають групу-джерело.'
        },
        {
          q: 'Як працює пріоритет, коли кілька груп у `apply-groups [ G1 G2 ]` задають суперечливі значення, і як допомагає `apply-groups-except`?',
          a: 'Явна конфігурація безпосередньо на обʼєкті завжди має найвищий пріоритет над будь-якою групою. Між групами в `apply-groups [ G1 G2 ]` порядок іде зліва направо, тож `G1` перемагає `G2` при збігу атрибута. Щоб виключити окремий інтерфейс або піра з широкої маски на кшталт `<ge-*>`, вкажіть `apply-groups-except <group-name>` прямо під цим обʼєктом.'
        },
        {
          q: 'Коли архітектор рівня Principal повинен відхилити Unified ISSU/NSSU на користь стандартного поетапного оновлення з перезавантаженням?',
          a: 'ISSU/NSSU слід уникати при стрибку через кілька мажорних гілок Junos (поза матрицею Release Notes), при використанні функцій без підтримки ISSU (окремі профілі QFX/EX EVPN-VXLAN або оновлення FPGA/мікрокоду), або коли `show task replication` / `show system switchover` свідчить про нестабільну синхронізацію RE. У таких випадках дренаж трафіку через BGP `overload` / IGP overload-біт і контрольований стандартний апгрейд унеможливлюють блокування dual-RE.'
        }
      ],
      labExercise: {
        title: 'Лабораторія успадкування apply-groups із масками та аудиту готовності до оновлення',
        objectives: [
          'Створити впорядковані шаблони `groups` із масками та `apply-groups-except`.',
          'Перевірити злиту конфігурацію через `| display inheritance` та виконати чекліст готовності до апгрейду.'
        ],
        steps: [
          'Створіть дві групи: `GRP-BASE` (`<ge-*> mtu 1522`) і `GRP-JUMBO` (`<ge-*> mtu 9216`). Застосуйте `[ GRP-BASE GRP-JUMBO ]` і перевірте `show interfaces ge-0/0/1 | display inheritance`, переконавшись у перемозі `GRP-BASE`.',
          'Змініть порядок на `[ GRP-JUMBO GRP-BASE ]` і перевірте перемогу `mtu 9216`; виключіть `ge-0/0/5` через `apply-groups-except GRP-JUMBO`.',
          'Виконайте `show system storage`, `request system storage cleanup dry-run` і `request system configuration rescue save` як чекліст перед оновленням.'
        ]
      }
    },
    {
      title: 'Szablony dziedziczenia (groups / apply-groups), filtry display i cykl aktualizacji NSSU/ISSU',
      designBrief: 'Standaryzuj konfiguracje floty przez szablony dziedziczenia groups/apply-groups z maskami, sprawdzaj rozwinięte sekcje za pomocą potoku display inheritance i prowadź bezpieczne aktualizacje NSSU/ISSU.',
      overview: 'Duże wdrożenia Junos unikają dryfu copy-paste, przenosząc wspólne ustawienia interfejsów, filtry CoPP, NTP/syslog oraz timery OSPF/BFD do bloków `[edit groups]` podpinanych przez `apply-groups`. Zespoły często jednak wpadają w dwie pułapki: pomijają odziedziczone linie podczas zwykłego `show` lub zakładają, że `NSSU`/`ISSU` zapewnia bezprzerwowy upgrade w topologiach sprzętowych, które w rzeczywistości po cichu przeładowują karty liniowe.',
      keyConcepts: [
        {
          term: 'Grupy konfiguracyjne z maskami i kolejność apply-groups',
          detail: 'Blok `groups` używa masek jak `<ge-*>` lub `<*>`, aby wstrzykiwać wspólne atrybuty (`mtu 9216`, `lacp periodic fast`, `ether-options`) do pasujących obiektów. `apply-groups` ewaluuje listę od lewej do prawej: wcześniejsza grupa ma pierwszeństwo przed kolejną, a jawna konfiguracja lokalna zawsze wygrywa z grupą, chyba że użyto `apply-groups-except`.'
        },
        {
          term: 'Tryb hierarchiczny vs Set oraz inspekcja potoku (`| display inheritance`)',
          detail: 'Zwykłe `show` pokazuje wyłącznie odwołania `apply-groups`, ukrywając odziedziczone liście! Przed audytem lub diagnostyką zawsze używaj `show interfaces | display inheritance` (lub `| display inheritance no-comments` + `| display set`), aby nie przeoczyć ukrytych `mtu`, `hold-time` czy `filter`.'
        },
        {
          term: 'Wymagania architektoniczne NSSU vs Unified ISSU',
          detail: 'NSSU (`request system software nonstop-upgrade`) aktualizuje członków Virtual Chassis sekwencyjnie (Backup RE -> Linecards -> przełączenie Primary RE) na wspieranych stosach EX. Unified ISSU (`request system software in-service-upgrade`) aktualizuje obudowy dual-RE MX/EX9200 z GRES + NSR tak, że sprzętowe przekazywanie PFE trwa podczas restartu control plane.'
        },
        {
          term: 'Przygotowanie obrazu i ograniczenia platformowe upgrade',
          detail: 'ISSU/NSSU narzuca ścisłe limity przeskoku wersji (zwykle sąsiednie wydania EEOL/feature), wymaga czystej synchronizacji `GRES` + `NSR` + `commit synchronize` i często NIE JEST WSPIERANE przy aktywnym EVPN-VXLAN lub zmianach mikrokodu ASIC — wtedy należy zaplanować okno serwisowe ze zwykłym `request system software add`.'
        }
      ],
      architectureDetails: [
        'Unikanie niespodziewanych nadpisań lokalnych: ponieważ jawne parametry wygrywają z `apply-groups`, ręczne wpisanie `mtu 1500` na `xe-0/0/5` powoduje, że grupa `GLOBAL-JUMBO` (`mtu 9216`) po cichu ustępuje na tym porcie. Łącz `| display inheritance` z testami dryfu NetBox/CI.',
        'Podwójne zabezpieczenie partycją (`request system snapshot slice alternate`): przed aktualizacją dowolnego EX/MX/QFX wykonaj migawkę działającego Junos OS na alternatywny slice dysku/USB. W razie paniki jądra/BIOS po aktualizacji urządzenie wystartuje z zapasowej partycji bez wyjazdu z kablem konsolowym.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wywołuj `request system software in-service-upgrade` ani `nonstop-upgrade` bez sprawdzenia macierzy wsparcia ISSU/NSSU w Release Notes dla konkretnego skoku wersji, ilości wolnego miejsca w `show chassis routing-engine` (`>2.5 GB` po `request system storage cleanup`) oraz czystego `show task replication`. Pominięcie wersji pośrednich lub uruchomienie ISSU na niewspieranej topologii EVPN/QFX grozi nieplanowanym restartem kart liniowych.',
        'Deterministyczny rollback: wykonaj migawkę alternatywnego root (`request system snapshot slice alternate`), zapisz konfigurację ratunkową (`request system configuration rescue save`), zarchiwizuj konfigurację na zewnątrz i wgraj `.tgz` bez flagi `no-validate`. Gdy testy po aktualizacji zawiodą, wycofaj się przez `request system software rollback` lub rozruch z zapasowej partycji (`request system reboot slice alternate`).'
      ],
      cliTitles: [
        'Standaryzowane ustawienia interfejsów i routingu przez groups / apply-groups',
        'Bramka przed aktualizacją, snapshot oraz kontrolowana procedura upgrade'
      ],
      expected: 'Simulated evidence: `show interfaces ge-0/0/10 | display inheritance` ujawnia wpis `## \'ACCESS-PORT-DEFAULTS\' storm-control DEFAULT-SC` odziedziczony pod `ge-0/0/10`, podczas gdy `ge-0/0/47` go pomija dzięki `apply-groups-except`; `show system switchover` raportuje `Switchover Ready` przed rozpoczęciem `nonstop-upgrade`.',
      troubleshooting: [
        {
          symptom: 'Porty odrzucają ramki jumbo (zachowanie `MTU 1514`), mimo że grupa `CORE-UPLINK-DEFAULTS` ustawia `mtu 9216`',
          causes: [
            'Interfejs uplink ma nazwę `xe-0/0/x` lub `ae0` zamiast `<et-*>`, więc maska `<et-*>` w `groups` nigdy nie dopasowała portu.',
            'Wcześniejsza grupa na liście `apply-groups` lub jawny zapis `mtu 1500` na porcie fizycznym nadpisały wartość z grupy.'
          ],
          resolution: [
            'Uruchom `show interfaces xe-0/0/1 | display inheritance`, aby sprawdzić rzeczywiste atrybuty i komentarze pochodzenia (`## inherited from group ...`).',
            'Zmień maskę grupy na `<[xe|et]-*>` lub dopisz `ae*`, zweryfikuj kolejność w `apply-groups` i potwierdź aktywne MTU przez `show interfaces xe-0/0/1 | match MTU`.'
          ]
        },
        {
          symptom: '`request system software in-service-upgrade` przerywa etap pre-check błędem `ISSU not supported` lub `configuration validation failed`',
          causes: [
            'Zakres wersji przekracza wspierany przez Juniper pojedynczy przeskok ISSU albo włączono funkcję niewspieraną przez ISSU (np. niektóre profile EVPN/VXLAN lub firewalla).',
            'Niezatwierdzone zmiany w candidate lub desynchronizacja konfiguracji/wersji między RE0 a RE1 uniemożliwiły gotowość GRES.'
          ],
          resolution: [
            'Upewnij się, że `show configuration | compare` jest pusty, i wykonaj `commit synchronize` między oboma RE.',
            'Sprawdź macierz wsparcia ISSU w Release Notes docelowej wersji; jeśli brak wsparcia, zaplanuj okno serwisowe i przeprowadź dwuetapowy standardowy upgrade (`request system software add ...` z `validate`), przeładowując najpierw backup RE, a potem po przełączeniu primary RE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego użycie `show interfaces` bez `| display inheritance` może wprowadzić inżyniera w błąd podczas diagnostyki Junos?',
          a: 'Domyślnie `show` wyświetla tylko jawnie skonfigurowane wiersze sekcji i osobno wypisuje odwołanie `apply-groups [ ... ]`, ukrywając odziedziczone parametry takie jak `mtu`, `storm-control`, `bfd-liveness-detection` czy filtry `lo0`. Dopisanie `| display inheritance` rozwija wszystkie odziedziczone wpisy wprost pod docelowym obiektem wraz z komentarzami `##` wskazującymi dokładną grupę źródłową.'
        },
        {
          q: 'Jak działa pierwszeństwo, gdy wiele grup w `apply-groups [ G1 G2 ]` definiuje sprzeczne wartości, i w czym pomaga `apply-groups-except`?',
          a: 'Jawna konfiguracja bezpośrednio na obiekcie ma zawsze najwyższy priorytet przed każdą grupą. W obrębie `apply-groups [ G1 G2 ]` ewaluacja przebiega od lewej do prawej, więc `G1` wygrywa z `G2` przy wspólnym atrybucie. Aby wykluczyć pojedynczy port lub sąsiada z szerokiej maski jak `<ge-*>`, dodaj `apply-groups-except <group-name>` bezpośrednio pod tym obiektem.'
        },
        {
          q: 'Kiedy architekt Principal powinien odrzucić Unified ISSU/NSSU na rzecz standardowego upgrade z zaplanowanym przeładowaniem?',
          a: 'ISSU/NSSU należy unikać przy przeskoku przez wiele głównych gałęzi Junos (poza macierzą Release Notes), przy funkcjach nieobsługiwanych przez ISSU (konkretne profile QFX/EX EVPN-VXLAN czy aktualizacje FPGA/mikrokodu) albo gdy `show task replication` / `show system switchover` sygnalizuje niestabilną synchronizację RE. Wówczas kontrolowany drenaż ruchu przez BGP `overload` / IGP overload-bit i standardowy upgrade eliminują ryzyko zawieszenia dual-RE.'
        }
      ],
      labExercise: {
        title: 'Laboratorium dziedziczenia apply-groups z maskami i audytu gotowości do upgrade',
        objectives: [
          'Zbudować uporządkowane szablony `groups` z maskami oraz `apply-groups-except`.',
          'Zweryfikować wynikową konfigurację przez `| display inheritance` i wykonać listę kontrolną przed aktualizacją.'
        ],
        steps: [
          'Utwórz dwie grupy: `GRP-BASE` (`<ge-*> mtu 1522`) oraz `GRP-JUMBO` (`<ge-*> mtu 9216`). Zastosuj `[ GRP-BASE GRP-JUMBO ]` i sprawdź `show interfaces ge-0/0/1 | display inheritance`, potwierdzając wygraną `GRP-BASE`.',
          'Odwróć kolejność na `[ GRP-JUMBO GRP-BASE ]`, weryfikując `mtu 9216`, a następnie wyklucz `ge-0/0/5` przez `apply-groups-except GRP-JUMBO`.',
          'Uruchom `show system storage`, `request system storage cleanup dry-run` i `request system configuration rescue save` jako check-listę przed aktualizacją.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: junos-cisco-iosxe-transition
  // =========================================================================
  regTopic(
    'juniper',
    'junos-cisco-iosxe-transition',
    {
      title: 'Перехід з Cisco IOS-XE на Junos OS: ментальна модель, CLI та операційні пастки',
      designBrief: 'Адаптуйте глибокий досвід Cisco IOS-XE до Junos OS, зіставивши імперативні та транзакційні коміти, фізичні порти й логічні юніти, неявні route-map і policy-statement та операційні pipe-фільтри.',
      overview: 'Досвідчені інженери Cisco при переході на Juniper рідко плутаються в мережевих протоколах — вони спотикаються об структурні відмінності Junos. У Cisco IOS-XE команди діють миттєво, сабінтерфейси пишуться через `.10` без обовʼязкового `unit 0`, `interface Vlan10` існує самостійно, а `route-map` наприкінці має неявний `deny`. У Junos OS усе побудовано як ієрархічне дерево з обовʼязковими юнітами `unit`, інтерфейсами `irb.10` всередині `[edit vlans]`, явним `commit` та типовими політиками протоколів (найвідоміша пастка — BGP типово експортує ВСІ активні маршрути BGP, якщо їх явно не відхилити!).',
      keyConcepts: [
        {
          term: 'Фізичний порт проти логічного `unit` (ifd проти ifl)',
          detail: 'В IOS-XE `GigabitEthernet1/0/1` тримає `ip address` безпосередньо. У Junos `ge-0/0/1` — це фізичний пристрій (`ifd`, що задає MTU, швидкість, VLAN-тегування), тоді як `unit 0` (або `unit 100` для `vlan-id 100`) — логічний інтерфейс (`ifl` для `family inet`, `inet6` чи `ethernet-switching`). Пропуск `unit 0` викликає синтаксичну помилку.'
        },
        {
          term: 'Типові політики маршрутизації: IOS route-map проти Junos policy-statement',
          detail: 'IOS `route-map` закінчується неявним `deny any`. Junos `policy-statement` без завершального `reject` переходить до **типової політики протоколу** — що для BGP означає прийом УСІХ маршрутів BGP на вході та анонс УСІХ активних BGP-маршрутів на виході!'
        },
        {
          term: 'Операційний режим проти конфігураційного (`run`, `| match`, `| display set`)',
          detail: 'Замість IOS `do show ...` та `| include` / `| section` у Junos використовуються `run show ...` із режиму `configure`, `| match` (регулярний пошук), `| except`, `| find`, `| display set` (однорядковий формат команд) та `| display json` / `| display xml rpc`.'
        },
        {
          term: 'Відмінності адресації VRF і Loopback',
          detail: 'IOS `vrf definition CORP` + `ping vrf CORP` відповідають `routing-instances CORP instance-type virtual-router` (або `vrf`) + `ping routing-instance CORP`. Так само IOS `interface Loopback0` стає `lo0 unit 0`, а `show ip route vrf CORP` — `show route table CORP.inet.0`.'
        }
      ],
      architectureDetails: [
        'Розшифрування імен інтерфейсів (`ge-0/0/1.0`, `xe-`, `et-`, `ae0`): префікс кодує швидкість (`fe`=100M, `ge`=1G, `xe`=10G, `et`=25G/40G/100G/400G, `ae`=Aggregate Ethernet / Port-Channel). Трійка `FPC/PIC/Port` відповідає слоту шасі (або ID учасника VC `0..9`), модулю PIC (`0`) і номеру порту (`0..47`), далі `.unit`.',
        'Не потрібен `no shutdown` — використовуйте `disable` / `deactivate`: інтерфейси Junos адміністративно UP одразу після створення! Щоб вимкнути порт, додайте `set interfaces ge-0/0/1 disable`; щоб тимчасово вимкнути блок без видалення, застосуйте `deactivate interfaces ge-0/0/1` (аналог коментування в Git).',
        'Передумови та попередження про операційний ризик: ніколи не переносьте мислення Cisco IOS-XE BGP на прикордонний eBGP-маршрутизатор Junos. Застосування вихідної `policy-statement`, яка лише додає community без фінального `term DENY-ALL then reject`, пропускає всі активні маршрути BGP через типову політику експорту й перетворює корпоративний WAN-периметр на випадкову транзитну AS інтернету.',
        'Детермінований відкат і перенесення: завжди вводьте міграційні блоки через `load merge terminal` або `set`-скрипти в `configure private`, перевіряйте `show | compare` та `commit check`, застосовуйте `commit confirmed 5` і тримайте `rollback 1` напоготові при збоях сусідств чи VRF.'
      ],
      comparisonTable: {
        title: 'Інженерна шпаргалка переходу з Cisco IOS-XE на Junos OS',
        headers: [
          'Концепція / Завдання',
          'Еквівалент Cisco IOS-XE',
          'Еквівалент Juniper Junos OS'
        ],
        rows: [
          [
            'Редагування й застосування',
            '`conf t` (діє миттєво) + `wr mem`',
            '`configure private` -> `show | compare` -> `commit confirmed` -> `commit`'
          ],
          [
            'Плаский перегляд конфігу',
            '`show running-config`',
            '`show configuration | display set`'
          ],
          [
            'Пошук у виводі',
            '`show ... | include / section`',
            '`show ... | match / find / display set`'
          ],
          [
            'L3-інтерфейс / LACP',
            '`Gi1/0/1` / `Port-channel1`',
            '`ge-0/0/1.0` / `ae0.0` (`chassis aggregated-devices ethernet device-count`)'
          ],
          [
            'VLAN SVI та Trunk',
            '`interface Vlan10` / `switchport mode trunk`',
            '`irb.10` привʼязаний у `vlans V10 l3-interface irb.10` / `interface-mode trunk`'
          ],
          [
            'Вимкнення / коментування',
            '`shutdown` / видалення рядка',
            '`set interfaces ... disable` / `deactivate <stanza>`'
          ],
          [
            'Маршрутизація VRF і ping',
            '`show ip route vrf X` / `ping vrf X`',
            '`show route table X.inet.0` / `ping routing-instance X`'
          ],
          [
            'Кінець політики за замовчуванням',
            'Неявний `deny` в кінці `route-map`',
            'Перехід до протокольного default (BGP дозволяє все без явного `reject`!)'
          ]
        ]
      },
      cliTitles: [
        'Трансляція L3-сабінтерфейсу + LACP + VRF із Cisco IOS-XE у Junos OS',
        'Безпечне використання deactivate / activate та діагностика з pipe'
      ],
      expected: 'Simulated evidence: `show interfaces terse | match ae0` показує `ae0 up up` та `ae0.100 up up inet 10.10.100.1/30`; `show configuration protocols bgp | display set` позначає деактивовані блоки префіксом `inactive:` в ієрархічному вигляді, зберігаючи шаблони сусідів без видалення параметрів.',
      troubleshooting: [
        {
          symptom: 'Новий маршрутизатор Junos комітиться без помилок, але сабінтерфейс `ae0.100` відкидає теговані кадри або commit падає з `vlan-id only valid with vlan-tagging`',
          causes: [
            'Cisco IOS задає `encapsulation dot1q` всередині сабінтерфейсу, тоді як Junos вимагає `vlan-tagging` (або `flexible-vlan-tagging`) на батьківському `ifd` (`ae0`) перед оголошенням `vlan-id` на логічних юнітах.',
            'Пропущений `chassis aggregated-devices ethernet device-count` не створює `ae0` у PFE.'
          ],
          resolution: [
            'Налаштуйте `set chassis aggregated-devices ethernet device-count <N>` та `set interfaces ae0 vlan-tagging` (або `flexible-vlan-tagging` для QinQ / змішаних L2+L3 юнітів).',
            'Переконайтеся, що `show interfaces ae0 extensive` показує `Link-level type: Ethernet, VLAN-tagging`, а `ae0.100` привʼязаний до `CORP.inet.0`.'
          ]
        },
        {
          symptom: 'Перенесений eBGP-сусід починає несподівано отримувати внутрішні IGP/BGP-маршрути після застосування політики тегування community, конвертованої з IOS `route-map`',
          causes: [
            'Конвертована політика закінчилася на `term TAG then community add ...; then next term` без фінального `term REJECT-REST then reject`, через що решта маршрутів потрапила у дозвільну типову політику експорту BGP.'
          ],
          resolution: [
            'Додайте явний `term DENY-ALL then reject` наприкінці кожної вхідної та вихідної eBGP `policy-statement`.',
            'Перевірте результат через `test policy <POLICY> 10.0.0.0/8` і `show route advertising-protocol bgp <peer>` одразу після commit.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які три головні поведінкові пастки трапляються інженерам Cisco IOS-XE протягом першого тижня роботи з Junos OS?',
          a: 'По-перше, Junos `policy-statement` провалюється до типових правил протоколу замість неявного deny — пропуск явного `reject` наприкінці експортної політики BGP зливає зайві маршрути. По-друге, інтерфейси вимагають явного логічного `unit` і `vlan-tagging` на фізичному `ifd`, причому порти стають UP автоматично без `no shutdown`. По-третє, `rollback N` лише готує зміни у candidate, доки ви не виконаєте `commit`.'
        },
        {
          q: 'Чим `deactivate` у Junos відрізняється від `shutdown` або видалення рядків конфігурації у Cisco IOS-XE?',
          a: '`deactivate <stanza>` залишає кожен рядок конфігурації недоторканим у candidate/active базі, але позначає блок як `inactive:`, тож демони (`rpd`, `dcd`) ігнорують його в роботі — це неруйнівне коментування всього BGP-піра чи політики під час обслуговування з атомарним поверненням через `activate`.'
        }
      ],
      labExercise: {
        title: 'Трансляція конфігурації IOS-XE у Junos та лабораторна з безпеки типових політик',
        objectives: [
          'Конвертувати багато-VLAN LACP аплинк і VRF з IOS-XE у чистий синтаксис Junos `ifd`/`ifl`.',
          'Довести за допомогою `test policy`, як відсутність фінального `reject` призводить до витоку префіксів через типову політику BGP.'
        ],
        steps: [
          'Налаштуйте `ae0` з `device-count 4`, `vlan-tagging` та `unit 100` у `routing-instances CORP`.',
          'Створіть `POL-NO-REJECT` для `198.51.100.0/24` із `community add` + `next term` без `reject`; порівняйте `show route advertising-protocol bgp` до і після додавання `term DENY then reject`.',
          'Відпрацюйте цикл `deactivate protocols bgp group WAN` -> `commit confirmed 2` -> `activate` -> `commit`.'
        ]
      }
    },
    {
      title: 'Przejście z Cisco IOS-XE na Junos OS: model mentalny, CLI i pułapki operacyjne',
      designBrief: 'Przenieś zaawansowaną wiedzę Cisco IOS-XE na Junos OS, mapując tryb imperatywny vs transakcyjne commity, interfejsy fizyczne vs logiczne unity, niejawne route-mapy vs policy-statement oraz filtry potoków.',
      overview: 'Doświadczeni inżynierowie Cisco przechodzący na Juniper rzadko mylą same protokoły sieciowe — potykają się o różnice strukturalne Junos. W Cisco IOS-XE polecenia działają natychmiast, podinterfejsy mają skrót `.10` bez obowiązkowego `unit 0`, `interface Vlan10` istnieje samodzielnie, a `route-map` kończy się niejawnym `deny`. W Junos OS wszystko jest drzewem hierarchicznym z wymaganymi jednostkami `unit`, interfejsami `irb.10` podpinanymi w `[edit vlans]`, jawnym `commit` oraz domyślnymi politykami protokołów (najsłynniejsza pułapka: BGP domyślnie eksportuje WSZYSTKIE aktywne trasy BGP, jeśli ich jawnie nie odrzucisz!).',
      keyConcepts: [
        {
          term: 'Port fizyczny vs logiczny `unit` (ifd vs ifl)',
          detail: 'W IOS-XE `GigabitEthernet1/0/1` bezpośrednio posiada `ip address`. W Junos `ge-0/0/1` to interfejs fizyczny (`ifd` — MTU, prędkość, tagowanie VLAN), natomiast `unit 0` (lub `unit 100` dla `vlan-id 100`) to interfejs logiczny (`ifl` — `family inet`, `inet6` lub `ethernet-switching`). Pominięcie `unit 0` powoduje błąd składni.'
        },
        {
          term: 'Domyślne polityki routingu: IOS route-map vs Junos policy-statement',
          detail: 'IOS `route-map` kończy się niejawnym `deny any`. Junos `policy-statement` bez końcowego `reject` wpada w **domyślną politykę protokołu** — co dla BGP oznacza przyjmowanie WSZYSTKICH tras BGP na wejściu i rozgłaszanie WSZYSTKICH aktywnych tras BGP na wyjściu!'
        },
        {
          term: 'Tryb operacyjny vs konfiguracyjny (`run`, `| match`, `| display set`)',
          detail: 'Zamiast IOS `do show ...` oraz `| include` / `| section` Junos stosuje `run show ...` z trybu `configure`, `| match` (grep regex), `| except`, `| find`, `| display set` (płaska lista poleceń) i `| display json` / `| display xml rpc`.'
        },
        {
          term: 'Różnice w adresacji VRF i Loopback',
          detail: 'IOS `vrf definition CORP` + `ping vrf CORP` odpowiadają `routing-instances CORP instance-type virtual-router` (lub `vrf`) + `ping routing-instance CORP`. Analogicznie `interface Loopback0` staje się `lo0 unit 0`, a `show ip route vrf CORP` — `show route table CORP.inet.0`.'
        }
      ],
      architectureDetails: [
        'Dekoder nazw interfejsów (`ge-0/0/1.0`, `xe-`, `et-`, `ae0`): prefiks koduje przepływność (`fe`=100M, `ge`=1G, `xe`=10G, `et`=25G/40G/100G/400G, `ae`=Aggregate Ethernet / Port-Channel). Trójka `FPC/PIC/Port` oznacza slot obudowy (lub numer członka VC `0..9`), moduł PIC (`0`) i numer portu (`0..47`), po czym następuje `.unit`.',
        'Brak potrzeby `no shutdown` — stosuj `disable` / `deactivate`: interfejsy w Junos są administracyjnie UP natychmiast po skonfigurowaniu! Aby wyłączyć port, wpisz `set interfaces ge-0/0/1 disable`; aby tymczasowo wyłączyć blok bez kasowania, użyj `deactivate interfaces ge-0/0/1` (odpowiednik zakomentowania w Git).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przenoś nawyków Cisco IOS-XE BGP ślepo na brzegowy router eBGP Junos. Zastosowanie wyjściowej `policy-statement`, która jedynie ustawia community bez końcowego `term DENY-ALL then reject`, przepuszcza wszystkie aktywne trasy BGP przez domyślną politykę eksportu BGP, zamieniając brzeg korporacyjny w przypadkowy AS tranzytowy internetu.',
        'Deterministyczny rollback i translacja przejścia: zawsze wprowadzaj migracje przez `load merge terminal` lub skrypty `set` w `configure private`, weryfikuj `show | compare` i `commit check`, wymuszaj `commit confirmed 5` i utrzymuj `rollback 1` w pogotowiu na wypadek problemów z sąsiedztwem lub VRF.'
      ],
      comparisonTable: {
        title: 'Ściągawka inżynierska: Cisco IOS-XE na Juniper Junos OS',
        headers: [
          'Koncepcja / Zadanie',
          'Odpowiednik Cisco IOS-XE',
          'Odpowiednik Juniper Junos OS'
        ],
        rows: [
          [
            'Edycja i zapis konfiguracji',
            '`conf t` (działa od razu) + `wr mem`',
            '`configure private` -> `show | compare` -> `commit confirmed` -> `commit`'
          ],
          [
            'Płaski widok konfiguracji',
            '`show running-config`',
            '`show configuration | display set`'
          ],
          [
            'Filtrowanie wyniku',
            '`show ... | include / section`',
            '`show ... | match / find / display set`'
          ],
          [
            'Interfejs L3 / LACP',
            '`Gi1/0/1` / `Port-channel1`',
            '`ge-0/0/1.0` / `ae0.0` (`chassis aggregated-devices ethernet device-count`)'
          ],
          [
            'VLAN SVI i Trunk',
            '`interface Vlan10` / `switchport mode trunk`',
            '`irb.10` podpięty w `vlans V10 l3-interface irb.10` / `interface-mode trunk`'
          ],
          [
            'Wyłączenie / zakomentowanie',
            '`shutdown` / usunięcie linii',
            '`set interfaces ... disable` / `deactivate <stanza>`'
          ],
          [
            'Routing VRF i ping',
            '`show ip route vrf X` / `ping vrf X`',
            '`show route table X.inet.0` / `ping routing-instance X`'
          ],
          [
            'Koniec polityki domyślnej',
            'Niejawne `deny` na końcu `route-map`',
            'Przejście do polityki protokołu (BGP zezwala na wszystko bez jawnego `reject`!)'
          ]
        ]
      },
      cliTitles: [
        'Tłumaczenie podinterfejsu L3 + LACP + VRF z Cisco IOS-XE na Junos OS',
        'Bezpieczne użycie deactivate / activate i diagnostyka z potokami'
      ],
      expected: 'Simulated evidence: `show interfaces terse | match ae0` wyświetla `ae0 up up` oraz `ae0.100 up up inet 10.10.100.1/30`; `show configuration protocols bgp | display set` oznacza wyłączone bloki prefiksem `inactive:` w widoku hierarchicznym, zachowując szablony sąsiadów bez usuwania parametrów.',
      troubleshooting: [
        {
          symptom: 'Nowo zmigrowany router Junos wykonuje commit bez błędów, lecz podinterfejs `ae0.100` odrzuca ramki tagowane albo commit kończy się błędem `vlan-id only valid with vlan-tagging`',
          causes: [
            'Cisco IOS nakłada `encapsulation dot1q` bezpośrednio na podinterfejsie, podczas gdy Junos wymaga `vlan-tagging` (lub `flexible-vlan-tagging`) na nadrzędnym `ifd` (`ae0`) przed zdefiniowaniem `vlan-id` w jednostkach logicznych.',
            'Pominięcie `chassis aggregated-devices ethernet device-count` powoduje brak utworzenia `ae0` w PFE.'
          ],
          resolution: [
            'Skonfiguruj `set chassis aggregated-devices ethernet device-count <N>` oraz `set interfaces ae0 vlan-tagging` (lub `flexible-vlan-tagging` dla QinQ / mieszanych jednostek L2+L3).',
            'Sprawdź, czy `show interfaces ae0 extensive` zgłasza `Link-level type: Ethernet, VLAN-tagging`, a `ae0.100` znajduje się w `CORP.inet.0`.'
          ]
        },
        {
          symptom: 'Zmigrowany sąsiad eBGP zaczyna niespodziewanie otrzymywać wewnętrzne trasy IGP/BGP po nałożeniu polityki tagowania community przekonwertowanej z IOS `route-map`',
          causes: [
            'Przekonwertowana polityka kończyła się na `term TAG then community add ...; then next term` bez końcowego `term REJECT-REST then reject`, przez co niedopasowane trasy przeszły przez pobłażliwą domyślną politykę eksportu BGP.'
          ],
          resolution: [
            'Dopisz jawny `term DENY-ALL then reject` na końcu każdej wejściowej i wyjściowej `policy-statement` dla eBGP.',
            'Zweryfikuj wynik przez `test policy <POLICY> 10.0.0.0/8` oraz `show route advertising-protocol bgp <peer>` natychmiast po commicie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie trzy największe pułapki zachowania spotykają inżynierowie Cisco IOS-XE w pierwszym tygodniu pracy z Junos OS?',
          a: 'Po pierwsze, `policy-statement` w Junos przechodzi do reguł domyślnych protokołu zamiast niejawnego deny — brak końcowego `reject` w polityce eksportu BGP wycieka trasy. Po drugie, interfejsy wymagają jawnego obiektu `unit` oraz `vlan-tagging` na fizycznym `ifd`, a porty wstają automatycznie bez `no shutdown`. Po trzecie, `rollback N` umieszcza zmianę jedynie w buforze candidate do czasu wywołania `commit`.'
        },
        {
          q: 'Czym `deactivate` w Junos różni się od `shutdown` lub usuwania linii konfiguracyjnych w Cisco IOS-XE?',
          a: '`deactivate <stanza>` pozostawia całą konfigurację w pliku candidate/active, oznaczając ją jako `inactive:`, dzięki czemu demony (`rpd`, `dcd`) ignorują ją podczas działania — to bezpieczne zakomentowanie całego sąsiada BGP lub polityki w czasie prac serwisowych z atomowym przywróceniem przez `activate`.'
        }
      ],
      labExercise: {
        title: 'Tłumaczenie konfiguracji IOS-XE na Junos i laboratorium bezpieczeństwa polityk domyślnych',
        objectives: [
          'Przełożyć wielo-VLAN-owy uplink LACP i VRF z IOS-XE na czystą składnię Junos `ifd`/`ifl`.',
          'Udowodnić przy użyciu `test policy`, jak brak końcowego `reject` powoduje wyciek prefiksów pod domyślną polityką BGP.'
        ],
        steps: [
          'Skonfiguruj `ae0` z `device-count 4`, `vlan-tagging` oraz `unit 100` przypisanym do `routing-instances CORP`.',
          'Utwórz `POL-NO-REJECT` dopasowujący `198.51.100.0/24` z `community add` + `next term` i pomiń `reject`; porównaj `show route advertising-protocol bgp` przed i po dodaniu `term DENY then reject`.',
          'Przećwicz `deactivate protocols bgp group WAN` -> `commit confirmed 2` -> `activate` -> `commit`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: junos-vc-split-member-replacement
  // =========================================================================
  regTopic(
    'juniper',
    'junos-vc-split-member-replacement',
    {
      title: 'Інженерія Virtual Chassis: Mastership, збій VCP, пастки Split-Brain і заміна учасника RMA',
      designBrief: 'Проєктуйте детерміноване лідерство EX/QFX Virtual Chassis, усувайте загрозу dual-active split-brain від no-split-detection у 2-юнітових стеках та виконуйте заміну учасників RMA без колізій.',
      overview: 'На відміну від Cisco StackWise, де пропрієтарні тильні кабелі стекування формують фіксоване кільце, Juniper EX4100/EX4400 Virtual Chassis (VC) будує єдиний control plane поверх виділених VCP-портів або конвертованих аплинків 10G/25G/100G SFP+/QSFP. Коли лінки VCP обриваються або учасників замінюють по RMA без жорсткої привʼязки серійних номерів у `preprovisioned` та дисципліни `split-detection`, стек стикається або з миттєвим відключенням резервного комутатора, або з катастрофічним dual-active split-brain, коли обидва комутатори водночас володіють однаковими IP IRB та ID системи LACP.',
      keyConcepts: [
        {
          term: 'Вибір Mastership і Preprovisioned проти Nonprovisioned VC',
          detail: 'У nonprovisioned-режимі вибори враховують mastership-priority (типово 128; макс. 255), поточний статус Primary, аптайм і найменший MAC — тому при перезавантаженні легко отримати неочікуване перемикання Primary. Продакшн-шафи ПОВИННІ працювати в `preprovisioned`-режимі з точною привʼязкою серійних номерів шасі до `member 0..9` і фіксацією ролей `routing-engine` на Members 0 і 1.'
        },
        {
          term: 'Split Detection і пастка `no-split-detection` у 2-учасниковому стеку',
          detail: 'Типово split-detection лишає `Active` лише розділ із первинним Primary RE (або кворумом більшості), переводячи ізольовану частину в `Inactive` для уникнення дублікатів IP. У **2-членному VC** обрив одного VCP ділить кластер 1-на-1 (50/50); Backup-учасник вимикається! Інженери часто додають `no-split-detection`, щоб Backup продовжував пересилання — але якщо VCP обірветься при збереженні обох аплинків, **ОБИДВА стають Primary (dual-active split-brain)**!'
        },
        {
          term: 'Резервована кільцева топологія VCP (2+ VCP на учасника)',
          detail: 'Ніколи не зʼєднуйте 2-членний VC одним кабелем VCP! Завжди прокладайте щонайменше два незалежні шляхи VCP (наприклад, задні порти VCP + передні SFP+ VCP або подвійні VCP DAC), щоб збій одного кабелю чи оптики не розірвав control plane VC.'
        },
        {
          term: 'Безпечний процес заміни учасника RMA',
          detail: 'Комутатор після RMA прибуває з невідомою версією Junos і потенційно брудним залишковим VC ID. Правильна процедура: заздалегідь узгодити версію Junos OS (або покладатися на `virtual-chassis auto-sw-update`), очистити старий стан (`zeroize`), оновити `member <N> serial-number <NEW-SN>` у `preprovisioned`-конфігу й підключати кабелі VCP лише після збігу версії та ID.'
        }
      ],
      architectureDetails: [
        'Радіус ураження Dual-Active Split-Brain: коли 2-членний VC із `no-split-detection` розколюється в шафі доступу, Member 0 і Member 1 водночас анонсують одну й ту саму IP/MAC-адресу шлюзу `irb.x` та ідентичний system-id LACP `ae` догори — спричиняючи хаотичний фліп MAC, зламане хешування LACP і часткові чорні діри L3.',
        'Правило крос-учасникових аплинків LACP: завжди розносьте лінки `ae0` між Member 0 і Member 1 (`ge-0/0/48` + `ge-1/0/48`) і використовуйте подвійне кільце VCP, щоб обрив одного VCP не ізолював іншого члена від ядра.',
        'Передумови та попередження про операційний ризик: ніколи не підключайте змінний RMA-комутатор напряму до живого VC перед очищенням його старої конфігурації (`request system zeroize`) і перевіркою версії Junos OS (`show version`). Замінний комутатор із високим `mastership-priority 255` від попереднього стенда чи іншим релізом Junos здатний перехопити Primary RE або покласти весь стек!',
        'Детермінований відкат і процедура RMA: зафіксуйте `show virtual-chassis status` та `show virtual-chassis vc-port` до RMA; змініть лише `set virtual-chassis member <id> serial-number <new-sn>` у `configure private`, перевірте `commit check`, а якщо новий член не переходить у `Prsnt`, негайно відʼєднайте його VCP, поверніть старий серійник або підготуйте заміну офлайн.'
      ],
      cliTitles: [
        'Продакшн Preprovisioned 4-членний EX4400 VC з резервними VCP',
        'Підготовка перед RMA, оновлення серійного номера та рециклінг ID'
      ],
      expected: 'Simulated evidence: `show virtual-chassis status` звітує `Preprovisioned Virtual Chassis` із Member 0 у ролі `Master*`, Member 1 у ролі `Backup`, а щойно замінений Member 2 переходить у стан `Prsnt` (`Linecard`) після збігу серійного номера та версії Junos.',
      troubleshooting: [
        {
          symptom: 'У 2-членному EX4100/EX4400 VC зникає один кабель VCP; половина користувачів шафи падає, а `show virtual-chassis status` показує Member 1 відсутнім або `Inactive`',
          causes: [
            'Обрив єдиного VCP активував типову логіку Junos `split-detection`; втративши кворум без Primary RE (1 із 2), Member 1 перейшов у стан `Inactive` і вимкнув користувацькі порти.'
          ],
          resolution: [
            'Негайно відновіть збійний VCP-лінк (`show virtual-chassis vc-port` для пошуку несправної оптики/DAC) і перевірте повернення Member 1 у `Prsnt` (`Backup`).',
            'На постійній основі додайте другий резервний шлях VCP (`request virtual-chassis vc-port set pic-slot 1 port 0` на вільних SFP+ аплинках), уникаючи `no-split-detection` без повної маршрутизованої ізоляції.'
          ]
        },
        {
          symptom: 'Після заміни збійного Member 2 `show virtual-chassis status` створює фантомний Member 4 замість повторного використання FPC 2, залишаючи всі порти `ge-2/0/*` осиротілими',
          causes: [
            'VC працював у nonprovisioned-режимі або RMA-комутатор зберіг старий member ID / невідповідний серійний номер, через що автопризначення виділило наступний вільний ID (`4`).'
          ],
          resolution: [
            'Відʼєднайте VCP нового комутатора, виконайте `request system zeroize` за потреби, переведіть VC у режим `preprovisioned` із явною привʼязкою Member 2 до нового серійного номера і звільніть фантомний ID командою `request virtual-chassis recycle member-id 4`.',
            'Підключіть VCP знову й перевірте, що `show virtual-chassis status` закріпив нове шасі як `2 (FPC 2)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому налаштування `no-split-detection` у двочленному Virtual Chassis небезпечне в разі відмови VCP?',
          a: 'За наявності `no-split-detection` жоден із двох комутаторів не вимикає свої порти при розриві VCP — тож ОБИДВА, Member 0 і Member 1, водночас стають незалежними `Master`. Оскільки обидва мають ідентичну конфігурацію (однакові VIP/MAC на `irb`, однаковий `ae` LACP system-id, однаковий STP Bridge ID), комутатори вищого рівня фіксують масові фліпи MAC, розпад LACP і роздвоєні чорні діри маршрутизації. Подвійні резервовані VCP завжди кращі за `no-split-detection`.'
        },
        {
          q: 'Які обовʼязкові попередні перевірки треба виконати перед підключенням RMA-комутатора в живий EX4400 Virtual Chassis?',
          a: 'По-перше, підтвердьте точно такий самий реліз Junos OS на RMA-комутаторі (або підготуйте `auto-sw-update`). По-друге, виконайте `request system zeroize` по консолі, щоб залишковий `mastership-priority` або старий VC ID не захопили лідерство Primary. По-третє, оновіть `virtual-chassis member <id> serial-number <new-sn>` у `preprovisioned`-конфігу до підключення резервованих кабелів VCP.'
        }
      ],
      labExercise: {
        title: 'Відпрацювання Preprovisioned Virtual Chassis Split-Detection і заміни учасника',
        objectives: [
          'Перевірити привʼязку серійних номерів `preprovisioned` та подвійне кільце VCP.',
          'Спостерігати переходи станів `split-detection` проти `no-split-detection` у лабораторному стеку.'
        ],
        steps: [
          'Перевірте `show virtual-chassis status` та `show virtual-chassis vc-port` на 2- або 3-членному лабораторному VC.',
          'Переконайтеся, що `preprovisioned` активний із ролями `routing-engine` на Members 0 і 1.',
          'Відʼєднайте 1 із 2 VCP-лінків, переконайтеся у відсутності втрат на портах доступу й перемаршрутизації `show virtual-chassis protocol adjacency` через резервний VCP.',
          'Відпрацюйте послідовність конфігу RMA (`delete` старий серійник -> `set` новий серійник -> `commit check`) без порушення нумерації інтерфейсів.'
        ]
      }
    },
    {
      title: 'Inżynieria Virtual Chassis: Mastership, awaria VCP, pułapki Split-Brain i wymiana RMA',
      designBrief: 'Projektuj deterministyczne przywództwo EX/QFX Virtual Chassis, eliminuj zagrożenie dual-active split-brain wywołane przez no-split-detection w 2-członkowych stosach i realizuj bezkolizyjne wymiany RMA.',
      overview: 'W przeciwieństwie do Cisco StackWise, gdzie dedykowane tylne kable stosu wymuszają fizyczny pierścień, Juniper EX4100/EX4400 Virtual Chassis (VC) tworzy jeden control plane na dedykowanych portach VCP lub przekonwertowanych uplinkach 10G/25G/100G SFP+/QSFP. Gdy łącza VCP ulegają awarii lub członkowie są wymieniani przez RMA bez ścisłego powiązania numerów seryjnych `preprovisioned` i dyscypliny `split-detection`, stos traci przełącznik zapasowy albo wpada w katastrofalny dual-active split-brain, gdzie dwa urządzenia posiadają jednocześnie te same adresy IP IRB i LACP system-id.',
      keyConcepts: [
        {
          term: 'Elekcja Mastership i tryb Preprovisioned vs Nonprovisioned VC',
          detail: 'W trybie nonprovisioned elekcja ocenia mastership-priority (domyślnie 128; maks. 255), obecny status Primary, uptime oraz najniższy MAC — łatwo więc o nieoczekiwane przejęcie roli przy restarcie. Szafy produkcyjne MUSZĄ działać w trybie `preprovisioned`, wiążącym dokładne numery seryjne z `member 0..9` i blokującym role `routing-engine` na Member 0 i 1.'
        },
        {
          term: 'Split Detection i pułapka `no-split-detection` w stosie 2-członkowym',
          detail: 'Domyślnie split-detection zostawia `Active` wyłącznie partycję z dotychczasowym Primary RE (lub większością), przestawiając izolowaną część w `Inactive`, aby uniknąć duplikatów IP. W **2-członkowym VC** awaria jednego łącza VCP dzieli klaster 1-na-1 (50/50); Backup wyłącza swoje porty! Inżynierowie często włączają `no-split-detection`, by Backup działał dalej — lecz jeśli VCP pęknie przy zachowanych uplinkach, **OBA przełączniki stają się Primary (dual-active split-brain)**!'
        },
        {
          term: 'Redundantna topologia pierścienia VCP (2+ VCP na członka)',
          detail: 'Nigdy nie łącz 2-członkowego VC pojedynczym kablem VCP! Zawsze prowadź co najmniej dwa rozdzielne łącza VCP (np. tylne porty VCP + przednie SFP+ VCP lub dwa przewody VCP DAC), aby awaria jednego kabla/optyki nie podzieliła control plane VC.'
        },
        {
          term: 'Bezpieczna procedura wymiany członka RMA',
          detail: 'Przełącznik z RMA przychodzi z nieznaną wersją Junos i potencjalnie brudnym VC ID. Właściwy proces: uzgodnij wersję Junos OS poza siecią (lub użyj `virtual-chassis auto-sw-update`), wyczyść stan (`zeroize`), zaktualizuj `member <N> serial-number <NEW-SN>` w konfiguracji `preprovisioned` i dopiero potem podepnij VCP.'
        }
      ],
      architectureDetails: [
        'Promień rażenia Dual-Active Split-Brain: gdy 2-członkowy VC z `no-split-detection` podzieli się w szafie dostępowej, Member 0 i Member 1 jednocześnie rozgłaszają ten sam adres IP/MAC bramy `irb.x` i identyczne ID systemu LACP `ae` w górę sieci — powodując gwałtowny flapping MAC, błędy haszowania LACP i częściowe czarne dziury L3.',
        'Zasada uplinków LACP między członkami: zawsze rozkładaj łącza `ae0` pomiędzy Member 0 i Member 1 (`ge-0/0/48` + `ge-1/0/48`) oraz stosuj podwójne okablowanie VCP, by przerwanie jednego VCP nie odizolowało drugiego członka od rdzenia.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wpinaj zamiennego przełącznika RMA bezpośrednio do żywego VC przed wyczyszczeniem jego starej konfiguracji (`request system zeroize`) i sprawdzeniem wersji Junos OS (`show version`). Zamiennik z wysokim `mastership-priority 255` ze starego środowiska lub niezgodną wersją Junos może przejąć Primary RE lub zawiesić cały stos!',
        'Deterministyczny rollback i procedura RMA: zbierz `show virtual-chassis status` oraz `show virtual-chassis vc-port` przed RMA; edytuj wyłącznie `set virtual-chassis member <id> serial-number <new-sn>` w `configure private`, sprawdź `commit check`, a jeśli nowy członek nie wejdzie w stan `Prsnt`, natychmiast odłącz jego kable VCP, przywróć stary numer seryjny lub przeładuj jednostkę offline.'
      ],
      cliTitles: [
        'Produkcyjny 4-członkowy EX4400 VC w trybie Preprovisioned z redundantnymi VCP',
        'Czyszczenie przed RMA, aktualizacja numeru seryjnego i recykling ID członka'
      ],
      expected: 'Simulated evidence: `show virtual-chassis status` zgłasza `Preprovisioned Virtual Chassis` z Member 0 jako `Master*`, Member 1 jako `Backup`, a świeżo wymieniony Member 2 przechodzi czysto do stanu `Prsnt` (`Linecard`) po dopasowaniu numeru seryjnego i wersji Junos.',
      troubleshooting: [
        {
          symptom: 'Dwuczłonkowy stos EX4100/EX4400 traci jeden kabel VCP; połowa użytkowników szafy traci sieć, a `show virtual-chassis status` pokazuje Member 1 jako brakujący lub `Inactive`',
          causes: [
            'Pojedyncza awaria VCP wyzwoliła domyślną logikę `split-detection`; ponieważ Member 1 stracił kworum bez Primary RE (1 z 2), przeszedł w stan `Inactive` i wyłączył porty użytkowników.'
          ],
          resolution: [
            'Natychmiast przywróć uszkodzone łącze VCP (`show virtual-chassis vc-port`, aby wskazać martwą optykę/DAC) i potwierdź powrót Member 1 do `Prsnt` (`Backup`).',
            'Na stałe dołóż drugą redundantną ścieżkę VCP (`request virtual-chassis vc-port set pic-slot 1 port 0` na wolnych portach SFP+), unikając `no-split-detection` bez pełnej separacji routowanych uplinków.'
          ]
        },
        {
          symptom: 'Po wymianie uszkodzonego Member 2 `show virtual-chassis status` tworzy widmowy Member 4 zamiast ponownie użyć FPC 2, osierocając konfigurację `ge-2/0/*`',
          causes: [
            'VC działał w trybie nonprovisioned lub zamiennik RMA zachował stary member ID / niezgodny numer seryjny, powodując automatyczne przydzielenie kolejnego wolnego ID (`4`).'
          ],
          resolution: [
            'Odłącz VCP na nowym przełączniku, wykonaj `request system zeroize` w razie potrzeby, przełącz VC na `preprovisioned` wiążąc Member 2 z nowym numerem seryjnym i zwolnij widmowe ID poleceniem `request virtual-chassis recycle member-id 4`.',
            'Podłącz VCP ponownie i zweryfikuj w `show virtual-chassis status`, że nowa jednostka zgłasza się jako `2 (FPC 2)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego konfiguracja `no-split-detection` w dwuczłonkowym Virtual Chassis jest groźna w razie awarii połączeń VCP?',
          a: 'Przy `no-split-detection` żaden z dwóch przełączników nie wyłącza portów po zerwaniu łącza VCP — przez co OBA, Member 0 i Member 1, stają się jednocześnie niezależnymi przełącznikami `Master`. Ponieważ współdzielą identyczną konfigurację (ten sam VIP/MAC `irb`, ten sam system-id LACP `ae`, ten sam Bridge ID STP), przełączniki nadrzędne doświadczają masowego flappingu MAC, zerwania LACP i czarnych dziur split-brain. Nadmiarowe pary łączy VCP są zawsze lepsze niż `no-split-detection`.'
        },
        {
          q: 'Jakie są obowiązkowe kroki kontrolne przed wpięciem zamiennego przełącznika RMA do produkcyjnego stosu EX4400 Virtual Chassis?',
          a: 'Po pierwsze, potwierdź dokładnie tę samą wersję Junos OS na jednostce RMA (lub przygotuj `auto-sw-update`). Po drugie, wykonaj `request system zeroize` na konsoli, by pozostałości `mastership-priority` lub stary VC ID nie przejęły roli Primary. Po trzecie, zaktualizuj `virtual-chassis member <id> serial-number <new-sn>` w trybie `preprovisioned` przed podłączeniem redundantnych kabli VCP.'
        }
      ],
      labExercise: {
        title: 'Ćwiczenie Preprovisioned Virtual Chassis Split-Detection i wymiany członka',
        objectives: [
          'Zweryfikować wiązanie numerów seryjnych `preprovisioned` oraz redundancję pierścienia z dwoma VCP.',
          'Zaobserwować przejścia stanów `split-detection` vs `no-split-detection` w stosie laboratoryjnym.'
        ],
        steps: [
          'Sprawdź `show virtual-chassis status` oraz `show virtual-chassis vc-port` na 2- lub 3-członkowym stosie laboratoryjnym.',
          'Upewnij się, że aktywny jest tryb `preprovisioned` z rolami `routing-engine` na Member 0 i 1.',
          'Odłącz 1 z 2 łączy VCP i potwierdź zero strat na portach użytkowników oraz przejście ruchu `show virtual-chassis protocol adjacency` na pozostałą ścieżkę VCP.',
          'Przećwicz sekwencję konfiguracji RMA (`delete` stary numer seryjny -> `set` nowy numer -> `commit check`) bez naruszania numeracji interfejsów.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 6: junos-ex-architecture-els
  // =========================================================================
  regTopic(
    'juniper',
    'junos-ex-architecture-els',
    {
      title: 'Архітектура серії EX (EX4100/EX4400/EX4650), синтаксис ELS проти Legacy та ліміти UFT',
      designBrief: 'Підбирайте правильні комутатори EX для кампусного доступу/розподілу (EX4100/EX4400/EX4650), переводьте застарілий non-ELS синтаксис Junos у Enhanced Layer 2 Software (ELS) і розраховуйте межі апаратної таблиці Unified Forwarding Table (UFT).',
      overview: 'Juniper оновив кампусну лінійку на базі Broadcom моделями EX4100 (корпоративний доступ, PoE++, 10-членний VC, EVPN L2 VTEP), EX4400 (преміум multi-gig доступ/компактний розподіл із MACsec, потоковою телеметрією та EVPN-VXLAN ERB) і EX4650 (25G/100G Broadcom Trident 3 для ядра кампусу/розподілу або невеликих ЦОД). Разом з апаратним оновленням Junos замінив застарілі non-ELS конструкції комутації (EX2200/EX4200) уніфікованим Enhanced Layer 2 Software (ELS), запровадивши спільну памʼять UFT для таблиць MAC, ARP/host і маршрутів LPM.',
      keyConcepts: [
        {
          term: 'Апаратні ролі EX4100 проти EX4400 проти EX4650',
          detail: 'EX4100 орієнтований на сучасні шафи доступу (1G/mGig, 90W PoE++, 10-членний VC, EVPN-VXLAN L2 edge). EX4400 додає підвищену масштабність кампусу, нативну телеметрію потоків, MACsec AES-256 і повноцінний EVPN-VXLAN ERB L3-маршрутинг. EX4650 використовує ASIC Trident 3 (48x 25G + 8x 100G) для згорнутого ядра/розподілу.'
        },
        {
          term: 'Зрушення синтаксису ELS проти застарілого Non-ELS',
          detail: 'Старий Junos (`EX2200/EX3300/EX4200`) використовував `port-mode trunk/access`, `l3-interface vlan.10`, `ethernet-switching-options` і `show ethernet-switching interfaces`. ELS (`EX2300/EX3400/EX4100/EX4300/EX4400/EX4650`) стандартизує `interface-mode trunk/access`, `l3-interface irb.10`, `[edit protocols l2-learning]` та `[edit forwarding-options storm-control-profiles]`.'
        },
        {
          term: 'Апаратне розділення Unified Forwarding Table (UFT)',
          detail: 'ASIC Broadcom Trident/Helix ділять спільні банки SRAM між L2 MAC-записами, L3 хост-записами (/32 ARP/ND) та L3 longest-prefix match (LPM) маршрутами. Помилковий профіль UFT (`l2-profile` замість `l3-profile` / `alpm`) переповнює апаратні таблиці навіть за вільних 70% оперативної памʼяті RE.'
        },
        {
          term: 'Готовність до EVPN та мікросегментації на EX',
          detail: 'EX4100/EX4400 підтримують теги Group-Based Policy (GBP) у заголовках VXLAN під керуванням Mist Campus Fabric, забезпечуючи кампусну мікросегментацію без розростання VLAN.'
        }
      ],
      architectureDetails: [
        'Чому копіювання конфігу EX4200 на EX4100/EX4400 зазнає краху: застарілі storm-control, MAC-aging (`ethernet-switching-options`) та `vlan.x` SVI не проходять `commit check` на ELS. Ще небезпечніше те, що поведінка `native-vlan-id` інвертується між non-ELS і ELS, призводячи до тихих чорних дір.',
        'Планування масштабу UFT у ядрі кампусу проти доступу: на EX4650/QFX5120 L2-орієнтоване ядро потребує більше MAC-банків (`l2-profile`), тоді як ERB-листок чи розподільчий маршрутизатор із 60k+ IP-маршрутів і хост-записів EVPN вимагає L3/ALPM профілю (`show pfe route summary`).',
        'Передумови та попередження про операційний ризик: зміна профілів пересилання UFT на комутаторах Trident/Broadcom EX/QFX спричиняє автоматичний скид PFE/FPC або вимагає перезавантаження шасі для перерозподілу банків SRAM! Ніколи не змінюйте профілі UFT чи дії storm-control у робочі години без повноцінного вікна обслуговування.',
        'Детермінований відкат: експортуйте старі конфіги EX через `show configuration | display set`, перевіряйте ELS-синтаксис на стендовому комутаторі (`commit check`), тримайте збережений `rescue`-конфіг та відкочуйте ELS-зміни через `rollback 1` + `commit` (памʼятайте, що відкат профілю UFT теж вимагає ребуту).'
      ],
      comparisonTable: {
        title: 'Застарілий Non-ELS проти сучасного ELS синтаксису комутації Junos',
        headers: [
          'Функція',
          'Застарілий Non-ELS (EX2200/EX4200)',
          'Сучасний ELS (EX4100/EX4400/EX4650/QFX)'
        ],
        rows: [
          [
            'Режим L2-порту',
            '`family ethernet-switching port-mode access|trunk`',
            '`family ethernet-switching interface-mode access|trunk`'
          ],
          [
            'L3 VLAN SVI',
            '`interfaces vlan unit 10` + `l3-interface vlan.10`',
            '`interfaces irb unit 10` + `l3-interface irb.10`'
          ],
          [
            'Таймер старіння MAC',
            '`ethernet-switching-options mac-table-aging-time`',
            '`protocols l2-learning global-mac-table-aging-time`'
          ],
          [
            'Storm control',
            '`ethernet-switching-options storm-control`',
            '`forwarding-options storm-control-profiles <name>`'
          ],
          [
            'Вихідний трафік Native VLAN',
            'Не включати native VLAN до `vlan members`, щоб був untagged',
            'ОБОВʼЯЗКОВО включати native VLAN до `vlan members` + `native-vlan-id`'
          ]
        ]
      },
      cliTitles: [
        'Сучасний базовий шаблон ELS (EX4100 / EX4400): Storm Control, MAC Aging та IRB',
        'Перевірка апаратних таблиць ASIC, масштабу UFT і дропів Storm-Control'
      ],
      expected: 'Simulated evidence: `show pfe route summary` підтверджує заповненість апаратних таблиць LPM, Host і MAC значно нижче меж ASIC (`14,220 / 131,072` IPv4 LPM), тоді як `show ethernet-switching interface ge-0/0/10` показує `CORP-DATA` як untagged у стані forwarding з активним профілем `ACCESS-SC`.',
      troubleshooting: [
        {
          symptom: 'Маршрути присутні в `show route` (`inet.0`), але розподільчий EX4650 відкидає пакети до нових підмереж і видає тривогу `PFE_ROUTE_ADD_FAILED` або переповнення апаратної таблиці',
          causes: [
            'Ємність хостової/LPM-таблиці Broadcom UFT вичерпано при стандартному збалансованому профілі через несподіване вкидання великої таблиці BGP чи /32 хост-маршрутів EVPN.'
          ],
          resolution: [
            'Перевірте апаратне заповнення через `show pfe route summary` та `show chassis alarms`.',
            'Сумаризуйте зовнішні/віддалені маршрути в ядро кампусу через агрегацію BGP/OSPF або заплануйте вікно обслуговування для перемикання профілю UFT (`l3-profile`), якщо це підтримує SKU комутатора.'
          ]
        },
        {
          symptom: 'Порт `ge-0/0/10` переходить у `Blocked (Storm Control)` (`disabled` через `action-shutdown`) без ручної команди `disable` у конфігу',
          causes: [
            'Сплеск широкомовного/мультикаст-трафіку (наприклад, петля на некерованому хабі або шторм PXE/mDNS) перевищив 10% поріг `ACCESS-SC`.'
          ],
          resolution: [
            'Перевірте причину через `show ethernet-switching interface ge-0/0/10` і `show log messages | match STORM`.',
            'Усуньте петлю на рівні доступу, потім розблокуйте порт командою `clear ethernet-switching port-error interface ge-0/0/10` (або додайте `recovery-timeout 300` у профіль storm-control для контрольованого автовідновлення).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які найкритичніші відмінності в CLI та поведінці виникають при міграції зі старих комутаторів EX4200 на ELS-моделі EX4100/EX4400?',
          a: 'ELS змінює L3 SVI із `vlan.<id>` на `irb.<id>`, перейменовує `port-mode` на `interface-mode`, переносить глобальний MAC aging з `ethernet-switching-options` до `protocols l2-learning`, замінює вбудований storm-control на `forwarding-options storm-control-profiles` та інвертує правила членства `native-vlan-id` (ELS вимагає присутності native VLAN у `vlan members`).'
        },
        {
          q: 'Чому архітектура Unified Forwarding Table (UFT) критична при розміщенні EX4650 у ядрі кампусу проти чистої L2-агрегації?',
          a: 'ASIC Broadcom Trident ділять спільні банки SRAM між MAC-адресами, хост-записами /32 ARP та LPM-префіксами IP. Якщо комутатор у L3/EVPN-ядрі працює зі стандартним L2-профілем UFT під навантаженням тисяч /32 маршрутів і підмереж, банки LPM/Host переповнюються й починають апаратно губити трафік попри вільну памʼять RE — потрібна сумаризація маршрутів або L3-оптимізований профіль UFT.'
        }
      ],
      labExercise: {
        title: 'Міграція синтаксису Legacy-to-ELS та відпрацювання відновлення Storm-Control',
        objectives: [
          'Конвертувати застарілі блоки доступу/VLAN/storm-control від EX4200 у чистий ELS-синтаксис.',
          'Безпечно активувати й скинути блокування ELS `action-shutdown` від storm-control.'
        ],
        steps: [
          'Створіть ELS-конфігурацію з використанням `irb.100`, `interface-mode access`, `l2-learning` і `storm-control-profiles` з `action-shutdown`.',
          'Перевірте синтаксис через `commit check` та стан порту через `show ethernet-switching interface`.',
          'Перевірте синтаксис відновлення (`clear ethernet-switching port-error interface ...`) та протестуйте додавання `recovery-timeout`.'
        ]
      }
    },
    {
      title: 'Architektura serii EX (EX4100/EX4400/EX4650), składnia ELS vs Legacy i limity UFT',
      designBrief: 'Dobieraj właściwe przełączniki kampusowe EX (EX4100/EX4400/EX4650), przekładaj starszą składnię Junos non-ELS na Enhanced Layer 2 Software (ELS) i wymiaruj sprzętowe limity Unified Forwarding Table (UFT).',
      overview: 'Juniper odświeżył linię kampusową opartą na układach Broadcom modelami EX4100 (dostęp korporacyjny, PoE++, 10-członkowy VC, EVPN L2 VTEP), EX4400 (zaawansowany dostęp multi-gig/dystrybucja z MACsec, telemetrią przepływów i EVPN-VXLAN ERB) oraz EX4650 (25G/100G Broadcom Trident 3 dla rdzenia/dystrybucji lub małych leafów DC). Wraz ze sprzętem Junos zastąpił stare sekcje non-ELS (EX2200/EX4200) przez Enhanced Layer 2 Software (ELS) — ujednolicając składnię EX, QFX i MX oraz wprowadzając współdzieloną pamięć UFT dla tablic MAC, ARP/host i tras LPM.',
      keyConcepts: [
        {
          term: 'Role sprzętowe EX4100 vs EX4400 vs EX4650',
          detail: 'EX4100 służy do nowoczesnych szaf dostępowych (1G/mGig, 90W PoE++, 10-członkowy VC, EVPN-VXLAN L2 edge). EX4400 dodaje wyższą skalę kampusową, natywną telemetrię przepływów, MACsec AES-256 i pełny routing L3 EVPN-VXLAN ERB. EX4650 wykorzystuje układ ASIC Trident 3 (48x 25G + 8x 100G) dla rdzenia kampusowego lub dystrybucji.'
        },
        {
          term: 'Zmiany składni ELS vs starszy Non-ELS',
          detail: 'Stary Junos (`EX2200/EX3300/EX4200`) używał `port-mode trunk/access`, `l3-interface vlan.10`, `ethernet-switching-options` oraz `show ethernet-switching interfaces`. ELS (`EX2300/EX3400/EX4100/EX4300/EX4400/EX4650`) standaryzuje `interface-mode trunk/access`, `l3-interface irb.10`, `[edit protocols l2-learning]` i `[edit forwarding-options storm-control-profiles]`.'
        },
        {
          term: 'Sprzętowy podział pamięci Unified Forwarding Table (UFT)',
          detail: 'Układy Broadcom Trident/Helix dzielą wspólną pamięć SRAM pomiędzy wpisy L2 MAC, wpisy hostów L3 (/32 ARP/ND) i trasy LPM L3. Wybór złego profilu UFT (`l2-profile` zamiast `l3-profile` / `alpm`) przepełnia tablice sprzętowe nawet przy zużyciu pamięci RAM RE poniżej 30%.'
        },
        {
          term: 'Gotowość do EVPN i mikrosegmentacji na EX',
          detail: 'EX4100/EX4400 obsługują tagi Group-Based Policy (GBP) wewnątrz nagłówków VXLAN pod kontrolą Mist Campus Fabric, zapewniając mikrosegmentację kampusową bez mnożenia VLAN-ów.'
        }
      ],
      architectureDetails: [
        'Dlaczego kopiowanie konfiguracji EX4200 na EX4100/EX4400 zawodzi: starsze wpisy storm-control, starzenia MAC (`ethernet-switching-options`) oraz SVI `vlan.x` nie przechodzą `commit check` na platformach ELS. Co gorsza, logika `native-vlan-id` odwraca się między non-ELS a ELS, powodując ciche czarne dziury.',
        'Planowanie skali UFT w rdzeniu kampusu vs dostępie: na EX4650/QFX5120 rdzeń ukierunkowany na L2 wymaga większych banków MAC (`l2-profile`), podczas gdy leaf ERB lub przełącznik dystrybucyjny przenoszący 60k+ tras IP i tras hostów EVPN wymaga profilu L3/ALPM (`show pfe route summary`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana profilu przekazywania UFT na przełącznikach Trident/Broadcom EX/QFX wymusza automatyczny reset PFE/FPC lub restart obudowy w celu repartycjonowania banków SRAM! Nigdy nie zmieniaj profili UFT ani akcji storm-control w godzinach produkcyjnych bez pełnego okna serwisowego.',
        'Deterministyczny rollback: wyeksportuj stare konfiguracje EX poleceniem `show configuration | display set`, zweryfikuj składnię ELS na przełączniku testowym (`commit check`), utrzymuj zapisaną konfigurację `rescue` i wycofuj zmiany ELS przez `rollback 1` + `commit` (pamiętaj, że powrót profilu UFT również wymaga restartu).'
      ],
      comparisonTable: {
        title: 'Starsza składnia Non-ELS vs nowoczesna składnia ELS w Junos',
        headers: [
          'Funkcja',
          'Starszy Non-ELS (EX2200/EX4200)',
          'Nowoczesny ELS (EX4100/EX4400/EX4650/QFX)'
        ],
        rows: [
          [
            'Tryb L2 portu',
            '`family ethernet-switching port-mode access|trunk`',
            '`family ethernet-switching interface-mode access|trunk`'
          ],
          [
            'L3 VLAN SVI',
            '`interfaces vlan unit 10` + `l3-interface vlan.10`',
            '`interfaces irb unit 10` + `l3-interface irb.10`'
          ],
          [
            'Czas starzenia MAC',
            '`ethernet-switching-options mac-table-aging-time`',
            '`protocols l2-learning global-mac-table-aging-time`'
          ],
          [
            'Storm control',
            '`ethernet-switching-options storm-control`',
            '`forwarding-options storm-control-profiles <name>`'
          ],
          [
            'Ruch wychodzący Native VLAN',
            'Pomiń native VLAN w `vlan members`, by wychodził untagged',
            'MUSISZ ująć native VLAN w `vlan members` + `native-vlan-id`'
          ]
        ]
      },
      cliTitles: [
        'Nowoczesna baza ELS (EX4100 / EX4400): Storm Control, MAC Aging oraz IRB',
        'Inspekcja sprzętowych tablic ASIC, skali UFT i odrzuceń Storm-Control'
      ],
      expected: 'Simulated evidence: `show pfe route summary` potwierdza zajętość sprzętowych tablic LPM, Host i MAC znacznie poniżej limitów ASIC (`14,220 / 131,072` IPv4 LPM), a `show ethernet-switching interface ge-0/0/10` wyświetla `CORP-DATA` w stanie untagged forwarding z aktywnym `ACCESS-SC`.',
      troubleshooting: [
        {
          symptom: 'Trasy widnieją w `show route` (`inet.0`), lecz przełącznik dystrybucyjny EX4650 odrzuca pakiety do nowych podsieci i zgłasza alarmy `PFE_ROUTE_ADD_FAILED` lub przepełnienia tablicy sprzętowej',
          causes: [
            'Pojemność tablicy hostów/LPM Broadcom UFT została wyczerpana przy domyślnym profilu zrównoważonym z powodu nagłego wstrzyknięcia dużej tablicy BGP lub tras hostów /32 EVPN.'
          ],
          resolution: [
            'Sprawdź utylizację sprzętową poleceniem `show pfe route summary` i `show chassis alarms`.',
            'Agreguj zewnętrzne/zdalne trasy do rdzenia kampusu przez podsumowanie BGP/OSPF albo zaplanuj okno serwisowe w celu zmiany profilu UFT (`l3-profile`), jeśli dany model EX/QFX go wspiera.'
          ]
        },
        {
          symptom: 'Port `ge-0/0/10` wchodzi w stan `Blocked (Storm Control)` (`disabled` przez `action-shutdown`) bez ręcznego `disable` w konfiguracji',
          causes: [
            'Impuls ruchu broadcast/multicast (np. pętla na niezarządzanym przełączniku biurkowym lub powódź PXE/mDNS) przekroczył próg 10% profilu `ACCESS-SC`.'
          ],
          resolution: [
            'Zweryfikuj przyczynę przez `show ethernet-switching interface ge-0/0/10` oraz `show log messages | match STORM`.',
            'Usuń pętlę w sieci dostępowej, a następnie odblokuj port przez `clear ethernet-switching port-error interface ge-0/0/10` (lub skonfiguruj `recovery-timeout 300` w profilu storm-control dla kontrolowanego autoodzyskiwania).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie są najważniejsze różnice składniowe i operacyjne przy migracji ze starszych przełączników EX4200 na oparte na ELS modele EX4100/EX4400?',
          a: 'ELS zmienia SVI warstwy 3 z `vlan.<id>` na `irb.<id>`, zamienia `port-mode` na `interface-mode`, przenosi globalne starzenie MAC z `ethernet-switching-options` do `protocols l2-learning`, zastępuje wbudowany storm-control przez `forwarding-options storm-control-profiles` oraz odwraca zasady członkostwa `native-vlan-id` (ELS wymaga umieszczenia native VLAN w `vlan members`).'
        },
        {
          q: 'Dlaczego architektura Unified Forwarding Table (UFT) ma znaczenie przy umieszczaniu EX4650 w rdzeniu kampusu zamiast czystej agregacji L2?',
          a: 'Układy Broadcom Trident dzielą wspólne banki pamięci SRAM między adresy MAC, wpisy hostów /32 ARP oraz prefiksy IP LPM. Jeśli przełącznik działa w rdzeniu L3/EVPN ze zoptymalizowanym pod L2 profilem UFT przy tysiącach tras hostów /32 i podsieci, bank LPM/Host przepełnia się i gubi ruch sprzętowo pomimo dużego zapasu RAM w RE — wymagana jest sumaryzacja tras albo profil UFT zoptymalizowany pod L3.'
        }
      ],
      labExercise: {
        title: 'Migracja składni Legacy-to-ELS i ćwiczenie przywracania po Storm-Control',
        objectives: [
          'Przekonwertować starszą sekcję dostępu/VLAN/storm-control z EX4200 na czystą składnię ELS.',
          'Wywołać i bezpiecznie wyczyścić blokadę ELS `action-shutdown` z tytułu storm-control.'
        ],
        steps: [
          'Przygotuj konfigurację ELS używając `irb.100`, `interface-mode access`, `l2-learning` oraz `storm-control-profiles` z `action-shutdown`.',
          'Zweryfikuj składnię poleceniem `commit check` i sprawdź stan portu przez `show ethernet-switching interface`.',
          'Zweryfikuj procedurę odblokowania (`clear ethernet-switching port-error interface ...`) i przetestuj dodanie `recovery-timeout`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 7: junos-vlan-irb-native-ae-lacp
  // =========================================================================
  regTopic(
    'juniper',
    'junos-vlan-irb-native-ae-lacp',
    {
      title: 'VLAN, шлюзи IRB L3, пастки ELS native-vlan-id, транки та агрегати ae LACP',
      designBrief: 'Будуйте чисті L3-топології VLAN-to-IRB на EX/QFX, уникайте фатальної пастки інверсії вихідного тегування native-vlan-id у ELS проти non-ELS та зміцнюйте агрегати ae LACP через явний device-count і таймери.',
      overview: 'Хоча VLAN та агрегація LACP здаються однаковими в усіх вендорів, Junos ELS навʼязує тонкі правила, на яких регулярно помиляються мігруючі інженери Cisco. Головне з них — членство `native-vlan-id` на транках: у ELS пропуск native VLAN зі списку `vlan members` зриває нетегований вхідний трафік, тоді як у старому non-ELS додавання його туди змушувало кадри виходити *тегованими*. Разом із виділенням `chassis aggregated-devices`, привʼязкою `irb.<unit>` і таймерами LACP active/periodic знання цих правил усуває загадкові збої транків для точок доступу й гіпервізорів.',
      keyConcepts: [
        {
          term: 'Відокремлення VLAN від IRB (`vlans` + `interfaces irb`)',
          detail: 'У Junos ELS VLAN оголошується в `[edit vlans <NAME>]` (`vlan-id 100`) і зʼєднується з L3 через `l3-interface irb.100`. На відміну від Cisco `interface Vlan100`, інтерфейс `irb.100` залишається Down, доки принаймні один активний access/trunk порт із `vlan-id 100` фізично не підніметься.'
        },
        {
          term: 'Пастка інверсії `native-vlan-id` у ELS',
          detail: 'На **ELS-комутаторах** (EX2300/3400/4100/4400/4650, QFX5120) ОБОВʼЯЗКОВО задати `native-vlan-id 10` ТА вказати `VLAN10` у `vlan members [ VLAN10 VLAN20 ]`, щоб вхідні нетеговані кадри потрапляли у VLAN 10, а вихідні кадри VLAN 10 йшли **нетегованими**. На **старих non-ELS** додавання VLAN 10 у `vlan members` змушувало вихідні кадри бути **тегованими**!'
        },
        {
          term: 'Виділення Aggregate Ethernet (`ae`) і таймери LACP',
          detail: 'Перш ніж `ae0` зʼявиться у PFE, `[edit chassis aggregated-devices ethernet device-count N]` мусить виділити достатньо агрегатів (`0..N-1`). Вмикайте `aggregated-ether-options lacp active` та `periodic fast` (1 с hello, 3 с таймаут) проти `periodic slow` (30 с hello, 90 с таймаут — узгоджуйте з піром!).'
        },
        {
          term: 'Змішаний L2/L3 проти чистого L2 на юнітах `ae`',
          detail: 'Комутований транк `ae0` використовує `unit 0 family ethernet-switching interface-mode trunk`. Ніколи не змішуйте `family inet` і `family ethernet-switching` на одному `unit 0` — для маршрутизації на комутованому порту привʼязуйте `irb`-юніт усередині `[edit vlans]`.'
        }
      ],
      architectureDetails: [
        'Механізм відмови транків AP і гіпервізорів: Mist/Cisco AP та хости ESXi зазвичай надсилають DHCP/RADIUS керування нетегованим у native VLAN, а корпоративні SSID / VM port-groups тегують. Пропуск керуючого VLAN у `vlan members` на ELS-комутаторі призводить до тихої втрати DHCP-запитів AP попри заданий `native-vlan-id`!',
        'Захист LACP і резервний режим PXE (`force-up`): під час завантаження PXE, доки ядро Linux/ESXi ще не підняло драйвер бондингу LACP, порти `ae` блокують PXE DHCP. Налаштування `set interfaces ae0 aggregated-ether-options lacp force-up` на одному учаснику (`ge-0/0/10`) дозволяє автономне пересилання до появи PDU LACP.',
        'Передумови та попередження про операційний ризик: збільшення `chassis aggregated-devices ethernet device-count` на сучасних EX/QFX відбувається без переривання, тоді як зменшення нижче активних ID `ae` блокується `commit check`. Ніколи не ставте `lacp periodic fast` з одного боку WAN/кампусного транку, якщо старий партнер чи firewall тримає `slow`, без перевірки сумісності (`3с` агресивного таймауту при мікросплесках CPU).',
        'Детермінований відкат: готуйте зміни `native-vlan-id` або `ae` у `configure private`, перегляньте `show | compare`, виконайте `commit confirmed 3`, перевірте `show lacp interfaces` (`Collecting/Distributing`) та `show ethernet-switching interface` і відкочуйте `rollback 1` + `commit`, якщо AP/хости втратили доступ.'
      ],
      cliTitles: [
        'ELS-транк із правильним native-vlan-id + IRB + агрегат LACP',
        'Перевірка стану мультиплексора LACP, операційного статусу IRB і членства VLAN'
      ],
      expected: 'Simulated evidence: `show ethernet-switching interface ae0.0` підтверджує `AP-MGMT` (`10`) як `untagged` у стані forwarding і `CORP-WIFI` (`20`) як `tagged` у forwarding, тоді як `show lacp interfaces ae0` звітує стан `Collecting Distributing` для обох портів `ge-0/0/12` та `ge-1/0/12`.',
      troubleshooting: [
        {
          symptom: 'Щойно підключені Mist AP на ELS-транках не отримують DHCP-адрес у native VLAN 10, хоча теговані SSID VLAN працюють при статичному IP',
          causes: [
            'Інженер налаштував `native-vlan-id 10` та `vlan members [ CORP-WIFI ]` за старою non-ELS звичкою, пропустивши `AP-MGMT` (VLAN 10) у `vlan members` на ELS-комутаторі.'
          ],
          resolution: [
            'Перевірте `show ethernet-switching interface ge-0/0/15.0`; якщо `AP-MGMT` відсутній або заблокований, явно додайте `AP-MGMT` до `vlan members` поруч із `native-vlan-id 10`.',
            'Закомітьте та переконайтеся, що `show ethernet-switching interface` показує `AP-MGMT` як `untagged`, а `show dhcp relay binding` / `show arp` реєструє точку доступу.'
          ]
        },
        {
          symptom: 'Один учасник `ae0` показує `Detached` або `LACP state: Current` лише з одного боку при активному фізичному лінку',
          causes: [
            'Віддалений порт налаштований як статичний LAG (`mode on` без LACP) або обидві сторони стоять у `passive`.',
            'Невідповідність швидкості/дуплексу фізичних портів (`1G` проти `10G` оптики), що не дає включити лінк у бандл.'
          ],
          resolution: [
            'Перевірте `show lacp interfaces ae0` і подивіться на `Receive state` (`Current` проти `Defaulted`); `Defaulted` означає відсутність вхідних LACP PDU.',
            'Увімкніть `lacp active` принаймні з одного (краще з обох) боків, перевірте однакові швидкості через `show interfaces ge-0/0/12 media` та дочекайтеся `Collecting Distributing`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точну різницю поведінки `native-vlan-id` між Junos ELS та старими non-ELS комутаторами і як це ламає міграції з Cisco.',
          a: 'На старих non-ELS комутаторах додавання native VLAN у `vlan members` змушувало кадри цього VLAN виходити *тегованими*, тому його навмисно пропускали. На сучасних ELS-комутаторах (EX4100/EX4400/EX4650/QFX) логіку приведено до індустріального стандарту: треба ОБОВʼЯЗКОВО вписати native VLAN у `vlan members` ТА вказати `native-vlan-id <id>`, щоб забезпечити нетегований вхід і вихід. Пропуск у ELS призводить до тихої втрати нетегованих кадрів.'
        },
        {
          q: 'Чому інтерфейс `irb.100` може лишатися у стані `Up/Down` (недосяжний `inet`), навіть якщо ви призначили IP-адресу й виконали commit?',
          a: 'Інтерфейс `irb` L3 відстежує операційний стан привʼязаного VLAN у `[edit vlans]`. Доки принаймні один фізичний або `ae`-порт, що несе цей VLAN, не буде адміністративно увімкнений, фізично Up і в стані STP `Forwarding`, інтерфейс `irb` залишається операційно Down, а його безпосередня підмережа вилучається з `inet.0`.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з перевірки ELS-транка native-vlan-id і відмовостійкості LACP',
        objectives: [
          'Спостерігати збій нетегованого трафіку при вилученні native VLAN із `vlan members` на ELS.',
          'Перевірити швидку збіжність `ae0` LACP active/fast між учасниками VC.'
        ],
        steps: [
          'Налаштуйте `ae0` на двох портах із `lacp active` та `periodic fast` до сусіднього комутатора/хоста.',
          'Встановіть `native-vlan-id 10`, не додаючи VLAN 10 до `vlan members`, і переконайтеся, що `show ethernet-switching interface ae0.0` не містить VLAN 10.',
          'Додайте VLAN 10 до `vlan members`, перевірте стан `untagged Forwarding` і доступність `irb.10`, потім вимкніть один порт бандла та переконайтеся в субсекундному збереженні трафіку.'
        ]
      }
    },
    {
      title: 'VLAN-y, bramy IRB L3, pułapki ELS native-vlan-id, trunki i wiązki ae LACP',
      designBrief: 'Projektuj czyste topologie VLAN-do-IRB L3 na EX/QFX, unikaj fatalnej pułapki odwróconego tagowania wyjściowego native-vlan-id w ELS vs non-ELS i utwardzaj wiązki ae LACP jawnym device-count oraz timerami.',
      overview: 'Choć VLAN-y i agregacja LACP wydają się identyczne u każdego dostawcy, Junos ELS narzuca subtelne reguły regularnie mylące inżynierów przechodzących z Cisco. Kluczowa jest przynależność `native-vlan-id` na trunkach — w ELS pominięcie native VLAN w `vlan members` odcina nietagowany ruch przychodzący, podczas gdy w starym non-ELS wpisanie go tam sprawiało, że ramki wychodziły *otagowane*. W połączeniu z alokacją `chassis aggregated-devices`, powiązaniem `irb.<unit>` oraz timerami LACP active/periodic opanowanie tych zasad eliminuje tajemnicze awarie trunków punktów dostępowych i hypervisorów.',
      keyConcepts: [
        {
          term: 'Rozdzielenie VLAN od IRB (`vlans` + `interfaces irb`)',
          detail: 'W Junos ELS VLAN definiuje się w `[edit vlans <NAME>]` (`vlan-id 100`) i wiąże z L3 przez `l3-interface irb.100`. W przeciwieństwie do Cisco `interface Vlan100`, interfejs `irb.100` pozostaje Down, dopóki co najmniej jeden aktywny port access lub trunk niosący `vlan-id 100` nie jest fizycznie Up.'
        },
        {
          term: 'Pułapka odwrócenia `native-vlan-id` w ELS',
          detail: 'Na **przełącznikach ELS** (EX2300/3400/4100/4400/4650, QFX5120) MUSISZ ustawić `native-vlan-id 10` ORAZ wymienić `VLAN10` w `vlan members [ VLAN10 VLAN20 ]`, by nietagowane ramki trafiały do VLAN 10, a ruch wychodzący opuszczał port **nietagowany**. Na **starszych non-ELS** dodanie VLAN 10 do `vlan members` wymuszało wysyłkę **tagowaną**!'
        },
        {
          term: 'Alokacja Aggregate Ethernet (`ae`) i timery LACP',
          detail: 'Zanim `ae0` zaistnieje w PFE, `[edit chassis aggregated-devices ethernet device-count N]` musi przydzielić odpowiednią liczbę wiązek (`0..N-1`). Ustaw `aggregated-ether-options lacp active` oraz `periodic fast` (1s hello, 3s timeout) vs `periodic slow` (30s hello, 90s timeout — dopasuj do sąsiada!).'
        },
        {
          term: 'Mieszane L2/L3 vs czyste L2 na jednostkach `ae`',
          detail: 'Przełączany trunk `ae0` posiada `unit 0 family ethernet-switching interface-mode trunk`. Nigdy nie mieszaj `family inet` i `family ethernet-switching` na tym samym `unit 0` — do routingu na porcie przełączanym powiąż jednostkę `irb` w `[edit vlans]`.'
        }
      ],
      architectureDetails: [
        'Mechanizm awarii trunków AP i hypervisorów: punkty dostępowe Mist/Cisco oraz hosty ESXi często wysyłają ruch DHCP/RADIUS zarządzania jako nietagowany na native VLAN, tagując firmowe SSID i grupy portów VM. Pominięcie VLAN-u zarządzającego w `vlan members` na przełączniku ELS powoduje ciche odrzucanie żądań DHCP AP mimo ustawionego `native-vlan-id`!',
        'Ochrona łącza LACP i fallback dla PXE (`force-up`): podczas rozruchu PXE, zanim Linux/ESXi załaduje sterownik LACP, porty `ae` blokują ruch PXE DHCP. Skonfigurowanie `set interfaces ae0 aggregated-ether-options lacp force-up` na jednym porcie (`ge-0/0/10`) pozwala na samodzielne przekazywanie aż do nadejścia ramek LACP PDU.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zwiększanie `chassis aggregated-devices ethernet device-count` na nowoczesnych EX/QFX jest bezuderzeniowe, natomiast zmniejszenie poniżej używanych ID `ae` nie przejdzie `commit check`. Nigdy nie ustawiaj `lacp periodic fast` jednostronnie naprzeciw starego urządzenia ze `slow` bez weryfikacji zgodności (`3s` agresywnego timeoutu przy krótkich skokach CPU).',
        'Deterministyczny rollback: zmiany `native-vlan-id` lub `ae` przygotuj w `configure private`, obejrzyj `show | compare`, użyj `commit confirmed 3`, sprawdź `show lacp interfaces` (`Collecting/Distributing`) i `show ethernet-switching interface`, a w razie utraty AP/hostów wróć przez `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Trunk ELS z poprawnym native-vlan-id + IRB + wiązką LACP Aggregate',
        'Weryfikacja stanu MUX LACP, statusu operacyjnego IRB oraz członkostwa VLAN'
      ],
      expected: 'Simulated evidence: `show ethernet-switching interface ae0.0` potwierdza przekazywanie `AP-MGMT` (`10`) jako `untagged` i `CORP-WIFI` (`20`) jako `tagged`, podczas gdy `show lacp interfaces ae0` raportuje stan `Collecting Distributing` na obu portach `ge-0/0/12` oraz `ge-1/0/12`.',
      troubleshooting: [
        {
          symptom: 'Świeżo podłączone punkty Mist AP na portach trunk ELS nie dostają adresów DHCP w native VLAN 10, podczas gdy tagowane SSID działają ze statycznym IP',
          causes: [
            'Inżynier ustawił `native-vlan-id 10` i `vlan members [ CORP-WIFI ]` z dawnego nawyku non-ELS, pomijając `AP-MGMT` (VLAN 10) w `vlan members` na przełączniku ELS.'
          ],
          resolution: [
            'Sprawdź `show ethernet-switching interface ge-0/0/15.0`; jeśli `AP-MGMT` brakuje lub jest zablokowany, dopisz jawnie `AP-MGMT` w `vlan members` obok `native-vlan-id 10`.',
            'Wykonaj commit i sprawdź, czy `show ethernet-switching interface` oznacza `AP-MGMT` jako `untagged`, a `show dhcp relay binding` / `show arp` rejestruje AP.'
          ]
        },
        {
          symptom: 'Jeden z członków `ae0` pokazuje `Detached` lub `LACP state: Current` tylko z jednej strony przy świecącym linku fizycznym',
          causes: [
            'Zdalny port skonfigurowano jako statyczny LAG (`mode on` bez LACP) lub obie strony działają jako `passive`.',
            'Niezgodność prędkości/dupleksu portów fizycznych (optyka `1G` vs `10G`) blokująca dołączenie do wiązki.'
          ],
          resolution: [
            'Uruchom `show lacp interfaces ae0` i sprawdź `Receive state` (`Current` vs `Defaulted`). `Defaulted` oznacza brak przychodzących ramek LACP PDU.',
            'Włącz `lacp active` co najmniej po jednej (najlepiej po obu) stronie, potwierdź identyczną prędkość w `show interfaces ge-0/0/12 media` i sprawdź stan `Collecting Distributing`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną różnicę zachowania `native-vlan-id` między Junos ELS a starszymi przełącznikami non-ELS oraz jak psuje ona migracje z Cisco.',
          a: 'Na starszych przełącznikach non-ELS umieszczenie native VLAN w `vlan members` sprawiało, że ramki tego VLAN-u wychodziły *otagowane*, więc inżynierowie celowo go pomijali. Na nowoczesnych przełącznikach ELS (EX4100/EX4400/EX4650/QFX) logika jest zrównana ze standardem branżowym: MUSISZ wpisać native VLAN do `vlan members` ORAZ ustawić `native-vlan-id <id>`, aby ruch nietagowany wchodził i wychodził bez taga. Pominięcie go w ELS po cichu odrzuca ramki nietagowane.'
        },
        {
          q: 'Dlaczego interfejs `irb.100` może pozostawać w stanie `Up/Down` (`inet` nieosiągalny) nawet po przypisaniu adresu IP i poprawnym commicie?',
          a: 'Interfejs `irb` L3 śledzi stan operacyjny przypisanego VLAN-u w `[edit vlans]`. Dopóki przynajmniej jeden port fizyczny lub `ae` przenoszący ten VLAN nie jest administracyjnie włączony, fizycznie Up i w stanie STP `Forwarding`, interfejs `irb` pozostaje operacyjnie Down, a jego podsieć nie pojawia się w `inet.0`.'
        }
      ],
      labExercise: {
        title: 'Ćwiczenie weryfikacji trunka ELS native-vlan-id i przełączania awaryjnego LACP',
        objectives: [
          'Zaobserwować utratę ruchu nietagowanego po pominięciu native VLAN w `vlan members` na ELS.',
          'Potwierdzić konwergencję `ae0` LACP active/fast między członkami VC.'
        ],
        steps: [
          'Skonfiguruj `ae0` z dwoma portami z `lacp active` i `periodic fast` w stronę sąsiedniego przełącznika lub hosta.',
          'Ustaw `native-vlan-id 10` bez dodawania VLAN 10 do `vlan members` i potwierdź, że `show ethernet-switching interface ae0.0` nie wymienia VLAN 10.',
          'Dodaj VLAN 10 do `vlan members`, potwierdź stan `untagged Forwarding` oraz osiągalność `irb.10`, a następnie wyłącz jeden port składowy i sprawdź subsekundową ciągłość ruchu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 8: junos-rstp-mstp-vstp-bpdu-loop
  // =========================================================================
  regTopic(
    'juniper',
    'junos-rstp-mstp-vstp-bpdu-loop',
    {
      title: 'Spanning Tree у Junos: RSTP, MSTP, VSTP проти Cisco PVST+, bpdu-block-on-edge і loop-protection',
      designBrief: 'Забезпечте чисту сумісність між ядром Cisco Rapid-PVST+ та шафами доступу Juniper EX за допомогою VSTP/MSTP/RSTP і захистіть кампусні порти доступу через bpdu-block-on-edge і односпрямований loop-protection.',
      overview: 'Мережі Cisco типово використовують пропрієтарний Rapid-PVST+ (окремий екземпляр STP на кожен VLAN із мультикаст-MAC Cisco `01:00:0c:cc:cc:cd`), тоді як комутатори Juniper EX стартують із єдиним екземпляром **RSTP** (`01:80:c2:00:00:00`). Підключення EX із типовим RSTP до ядра Catalyst Rapid-PVST+ працює коректно ЛИШЕ у VLAN 1, натомість кадри Cisco PVST+ BPDU для інших VLAN сліпо пересилаються транками — потенційно створюючи приховані L2-петлі! Інженери повинні знати, коли впроваджувати **VSTP** (протокол сумісності Juniper із PVST+), стандартизувати **MSTP** (IEEE 802.1s) і налаштовувати `bpdu-block-on-edge` (BPDU Guard) + `loop-protection` (Loop Guard).',
      keyConcepts: [
        {
          term: 'Матриця сумісності RSTP проти MSTP проти VSTP',
          detail: 'RSTP (`protocols rstp`) працює в одному екземплярі на всі VLAN і ігнорує теговані Cisco PVST+ BPDU (`01:00:0c:cc:cc:cd`). VSTP (`protocols vstp`) підтримує нативний PVST+/Rapid-PVST+ по кожному VLAN (прямо взаємодіє з Cisco Catalyst!), хоча обмежений приблизно 253–510 екземплярами VLAN на шасі. MSTP (`protocols mstp`) компактно групує сотні VLAN у MSTI (`msti 1`, `msti 2`) у мультивендорних мережах.'
        },
        {
          term: 'Порти доступу (`edge`) та `bpdu-block-on-edge` (BPDU Guard)',
          detail: 'У Junos позначення порту як `edge` відповідає Cisco `spanning-tree portfast`. Додавання `protocols layer2-control bpdu-block interface <if>` (або `bpdu-block-on-edge` під `protocols rstp`/`vstp`) працює як Cisco BPDU Guard — миттєво переводячи порт у `Blocked (BPDU Error)` при появі BPDU від стороннього комутатора чи петлі.'
        },
        {
          term: 'Захист від односпрямованої оптики (`loop-protection` проти Root Guard)',
          detail: 'Junos `protocols rstp interface <if> no-root-port` не дає сторонньому комутатору перехопити Root Bridge (Cisco Root Guard). `protocols layer2-control` / `rstp` `loop-protection` виявляє втрату вхідних BPDU на не-designated транку (наприклад, при обриві Rx-волокна) й переводить порт у блокування `Loop-Inconsistent` замість петлі (Cisco Loop Guard).'
        },
        {
          term: 'Критичне правило взаємовиключення STP у Juniper',
          detail: 'Ніколи не вмикайте одночасно `protocols rstp` і `protocols mstp` (або `vstp` на перехресних VLAN без явної міграційної конфігурації) — Junos відхилить конфліктні блоки `rstp` + `mstp` на етапі `commit check`. Також памʼятайте обмеження співіснування `vstp` + `rstp` при >253 VLAN.'
        }
      ],
      architectureDetails: [
        'Чому Cisco Rapid-PVST+ + типовий Junos RSTP утворює приховані петлі: у VLAN 10 Cisco Catalyst надсилає теговані PVST+ BPDU (`01:00:0c:cc:cc:cd`). Типовий Juniper EX з RSTP вважає ці кадри звичайним мультикаст-трафіком і заливає ними транки! При двох аплинках між Cisco та Juniper у VLAN 10 виникає тиха петля до падіння шафи від широкомовного шторму. Переведіть EX на **VSTP** або мігруйте обидва вендори на **MSTP** з однаковими `configuration-name`, `revision-level` і мапами `msti`.',
        'Нюанс ієрархії ELS `bpdu-block`: на сучасних ELS-комутаторах EX глобальне вимкнення edge-порту при появі BPDU налаштовується під `set protocols layer2-control bpdu-block disable-timeout 300` разом з `edge` + `bpdu-block-on-edge` в активному блоці STP (`rstp`, `mstp` або `vstp`).',
        'Передумови та попередження про операційний ризик: перед переведенням живого транку Catalyst-to-EX із Rapid-PVST+/VSTP на MSTP переконайтеся в ідентичному імені регіону MST, номері ревізії та точних діапазонах VLAN-to-instance на кожному комутаторі кільця; розбіжність MST-регіону ізолює граничні лінки як CST Instance 0.',
        'Детермінований відкат: тримайте `commit confirmed 5` під час зміни `bridge-priority` чи міграції `rstp` -> `vstp`/`mstp`. Перевіряйте Root Bridge (`show spanning-tree bridge`), блоковані порти (`show spanning-tree interface`) та очищайте заблоковані edge-порти після усунення петлі командою `clear ethernet-switching bpdu-error interface <if>`.'
      ],
      cliTitles: [
        'Посилений Junos ELS RSTP на доступі + bpdu-block-on-edge + захист Root/Loop',
        'Сумісність із Cisco Rapid-PVST+ через VSTP (або мультивендорний регіон MSTP)'
      ],
      expected: 'Simulated evidence: `show spanning-tree bridge` підтверджує `Enabled protocol: VSTP` (або `RSTP`/`MSTP`) із детермінованим Root ID `4096.<mac>`, тоді як `show spanning-tree interface` показує аплинк `ae0` у `FWD` (`Root`/`Designated`), а несанкціонований комутатор на `ge-0/0/10` чисто ізольований блокуванням `BPDU-error`.',
      troubleshooting: [
        {
          symptom: 'Два комутатори Juniper EX із резервними транками до ядра Cisco Catalyst Rapid-PVST+ спричиняють широкомовний шторм у VLAN 50, хоча VLAN 1 блокується чисто',
          causes: [
            'Комутатори EX працюють із типовим одно-екземплярним RSTP (`protocols rstp`), який ігнорує мультикаст-MAC Cisco PVST+ `01:00:0c:cc:cc:cd` у VLAN 50 і пересилає BPDU замість блокування резервного транку.'
          ],
          resolution: [
            'Тимчасово розірвіть фізичну петлю на вторинному транку, після чого переведіть EX із `rstp` на `vstp` (`set protocols vstp vlan all`) — або переведіть обидва вендори на узгоджений **MSTP**.',
            'Підтвердіть через `show spanning-tree bridge vlan-id 50`, що один із транків перейшов у роль `BLK/ALT` для VLAN 50 перед відновленням резервного лінку.'
          ]
        },
        {
          symptom: 'Користувацький порт `ge-0/0/10` лишається вимкненим навіть після відʼєднання нелегального настільного міні-світча',
          causes: [
            '`bpdu-block-on-edge` перевів `ge-0/0/10` у стан `BPDU-error`, причому `disable-timeout` не налаштовано (потрібне ручне скидання) або таймер ще не минув.'
          ],
          resolution: [
            'Перевірте `show spanning-tree interface ge-0/0/10` та `show ethernet-switching interface ge-0/0/10` на наявність статусу `BPDU Error`.',
            'Скиньте блокування вручну після усунення світча: `clear ethernet-switching bpdu-error interface ge-0/0/10` (і додайте `bpdu-block disable-timeout 300` для майбутнього автовідновлення).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому підключення типово налаштованого комутатора Juniper EX (RSTP) двома транками до ядра Cisco Catalyst (Rapid-PVST+) здатне створити L2-петлю в не-native VLAN?',
          a: 'Cisco Rapid-PVST+ надсилає стандартні нетеговані BPDU у VLAN 1 (`01:80:c2:00:00:00`) і теговані пропрієтарні Cisco BPDU (`01:00:0c:cc:cc:cd`) для кожного іншого VLAN. Типовий Junos RSTP обробляє лише стандартний BPDU для VLAN 1 і трактує `01:00:0c:cc:cc:cd` як звичайні мультикаст-дані, пересилаючи їх без блокування резервних лінків для VLAN >1. Проблема вирішується запуском Junos **VSTP** або переведенням обох вендорів на **MSTP**.'
        },
        {
          q: 'Зіставте Cisco BPDU Guard, Root Guard і Loop Guard із їхніми точними еквівалентами в CLI Junos EX.',
          a: 'Cisco PortFast відповідає `edge`; BPDU Guard — `bpdu-block-on-edge` (разом із `protocols layer2-control bpdu-block disable-timeout`); Root Guard — `no-root-port` на STP-інтерфейсі; а Loop Guard — `loop-protection` на транкових інтерфейсах (не-edge).'
        }
      ],
      labExercise: {
        title: 'Спрацювання BPDU Guard, відновлення й перевірка сумісності VSTP/MSTP',
        objectives: [
          'Перевірити, що `bpdu-block-on-edge` ізолює петлі сторонніх комутаторів без впливу на сусідні порти доступу.',
          'Перевірити `no-root-port` та вибір кореневого комутатора для кожного VLAN у `vstp` проти імітованого сусіда Cisco PVST+.'
        ],
        steps: [
          'Увімкніть `protocols rstp bpdu-block-on-edge`, `disable-timeout 120` та `interface ge-0/0/10 edge`.',
          'Подайте імітований BPDU на `ge-0/0/10` (через патчкорд у транковий порт) і зафіксуйте перехід `show ethernet-switching interface` у `Blocked/BPDU-error`.',
          'Приберіть петлю, виконайте відновлення через `clear ethernet-switching bpdu-error interface ge-0/0/10`, потім відпрацюйте конвертацію `rstp` у `vstp` в `configure private`.'
        ]
      }
    },
    {
      title: 'Spanning Tree w Junos: RSTP, MSTP, VSTP vs Cisco PVST+, bpdu-block-on-edge i loop-protection',
      designBrief: 'Zapewnij czystą współpracę rdzenia Cisco Rapid-PVST+ z szafami dostępowymi Juniper EX za pomocą VSTP/MSTP/RSTP i zabezpiecz porty kampusowe funkcjami bpdu-block-on-edge oraz jednokierunkowym loop-protection.',
      overview: 'Sieci Cisco domyślnie korzystają z własnościowego Rapid-PVST+ (osobna instancja STP na VLAN z adresem multicast Cisco `01:00:0c:cc:cc:cd`), natomiast przełączniki Juniper EX uruchamiają się z pojedynczą instancją **RSTP** (`01:80:c2:00:00:00`). Podłączenie domyślnego EX RSTP do rdzenia Catalyst Rapid-PVST+ działa wyłącznie dla VLAN 1, podczas gdy ramki Cisco PVST+ BPDU pozostałych VLAN-ów są ślepo przesyłane przez trunki — grożąc cichą pętlą L2! Inżynierowie muszą wiedzieć, kiedy wdrożyć **VSTP** (protokół zgodności PVST+ w Juniperze), kiedy ujednolicić sieć na **MSTP** (IEEE 802.1s), oraz jak skonfigurować `bpdu-block-on-edge` (BPDU Guard) i `loop-protection` (Loop Guard).',
      keyConcepts: [
        {
          term: 'Macierz zgodności RSTP vs MSTP vs VSTP',
          detail: 'RSTP (`protocols rstp`) utrzymuje jedną instancję dla wszystkich VLAN-ów i ignoruje tagowane ramki Cisco PVST+ BPDU (`01:00:0c:cc:cc:cd`). VSTP (`protocols vstp`) obsługuje natywny PVST+/Rapid-PVST+ per VLAN (bezpośrednio współpracując z Cisco Catalyst!), przy limicie ok. 253–510 instancji VLAN na obudowę. MSTP (`protocols mstp`) mapuje setki VLAN-ów do zwięzłych MSTI (`msti 1`, `msti 2`) w sieciach wielodostawcowych.'
        },
        {
          term: 'Porty brzegowe (`edge`) i `bpdu-block-on-edge` (BPDU Guard)',
          detail: 'W Junos oznaczenie portu jako `edge` odpowiada Cisco `spanning-tree portfast`. Dodanie `protocols layer2-control bpdu-block interface <if>` (lub `bpdu-block-on-edge` pod `protocols rstp`/`vstp`) działa jak Cisco BPDU Guard — natychmiast przestawiając port w `Blocked (BPDU Error)`, gdy nieautoryzowany switch lub pętla wyśle BPDU.'
        },
        {
          term: 'Ochrona jednokierunkowych włókien (`loop-protection` vs Root Guard)',
          detail: 'Junos `protocols rstp interface <if> no-root-port` blokuje próbę przejęcia roli Root Bridge (Cisco Root Guard). `protocols layer2-control` / `rstp` `loop-protection` wykrywa zanik przychodzących BPDU na trunku non-designated (np. przerwane włókno Rx) i wprowadza port w stan blokowania `Loop-Inconsistent` zamiast otwarcia pętli (Cisco Loop Guard).'
        },
        {
          term: 'Krytyczna reguła wzajemnego wykluczania STP w Juniperze',
          detail: 'Nigdy nie włączaj jednocześnie `protocols rstp` i `protocols mstp` (ani `vstp` na pokrywających się VLAN-ach bez precyzyjnego planu migracji) — Junos odrzuci sprzeczne sekcje `rstp` + `mstp` w `commit check`. Pamiętaj także o limitach współistnienia `vstp` + `rstp` powyżej 253 VLAN-ów.'
        }
      ],
      architectureDetails: [
        'Dlaczego Cisco Rapid-PVST+ + domyślny Junos RSTP tworzy ukryte pętle: w VLAN 10 Cisco Catalyst wysyła tagowane PVST+ BPDU (`01:00:0c:cc:cc:cd`). Domyślny EX z RSTP traktuje te ramki jak zwykły ruch multicast i rozsyła je po trunkach! Przy dwóch uplinkach między Cisco a Juniperem VLAN 10 zapętla się po cichu aż do burzy broadcastowej. Rozwiązaniem jest **VSTP** na EX podczas migracji lub przejście obu stron na **MSTP** z identycznymi `configuration-name`, `revision-level` oraz mapami `msti`.',
        'Niuans hierarchii ELS `bpdu-block`: na nowoczesnych przełącznikach ELS EX globalne wyłączanie portów edge przy BPDU konfiguruje się przez `set protocols layer2-control bpdu-block disable-timeout 300` w parze z `edge` + `bpdu-block-on-edge` w aktywnym bloku STP (`rstp`, `mstp` lub `vstp`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed przełączeniem żywego trunka Catalyst-do-EX z Rapid-PVST+/VSTP na MSTP sprawdź identyczność nazwy regionu MST, numeru rewizji oraz dokładnego mapowania VLAN-ów na każdym przełączniku pierścienia; rozbieżność regionu MST degraduje granicę do CST Instance 0 i nieoczekiwanie blokuje łącza zapasowe.',
        'Deterministyczny rollback: utrzymuj `commit confirmed 5` przy zmianie `bridge-priority` lub przejściu `rstp` -> `vstp`/`mstp`. Weryfikuj Root Bridge (`show spanning-tree bridge`), sprawdzaj zablokowane porty (`show spanning-tree interface`) i zdejmuj blokadę portu po usunięciu pętli poleceniem `clear ethernet-switching bpdu-error interface <if>`.'
      ],
      cliTitles: [
        'Utwardzony dostęp Junos ELS RSTP + bpdu-block-on-edge + ochrona Root/Loop',
        'Współpraca z Cisco Rapid-PVST+ przez VSTP (lub wielodostawcowy region MSTP)'
      ],
      expected: 'Simulated evidence: `show spanning-tree bridge` potwierdza `Enabled protocol: VSTP` (lub `RSTP`/`MSTP`) z deterministycznym Root ID `4096.<mac>`, `show spanning-tree interface` wykazuje uplink `ae0` w stanie `FWD` (`Root`/`Designated`), a nieautoryzowany przełącznik wpięty do `ge-0/0/10` zostaje czysto wyłączony blokadą `BPDU-error`.',
      troubleshooting: [
        {
          symptom: 'Dwa przełączniki Juniper EX połączone redundantnymi trunkami z rdzeniem Cisco Catalyst Rapid-PVST+ wywołują burzę broadcastową w VLAN 50, podczas gdy VLAN 1 blokuje poprawnie',
          causes: [
            'Przełączniki EX działają w domyślnym jednoinstancyjnym RSTP (`protocols rstp`), który ignoruje ramki Cisco PVST+ `01:00:0c:cc:cc:cd` w VLAN 50 i rozsyła je jako zwykły multicast zamiast blokować zapasowy trunk.'
          ],
          resolution: [
            'Przerwij tymczasowo fizyczną pętlę na drugim trunku, a następnie zmigruj EX z `rstp` na `vstp` (`set protocols vstp vlan all`) — albo przenieś oba urządzenia na zgodne **MSTP**.',
            'Potwierdź przez `show spanning-tree bridge vlan-id 50`, że jeden trunk przyjął rolę `BLK/ALT` dla VLAN 50 zanim przywrócisz zapasowe łącze.'
          ]
        },
        {
          symptom: 'Port użytkownika `ge-0/0/10` pozostaje wyłączony po odpięciu nieautoryzowanego mini-switcha biurkowego',
          causes: [
            '`bpdu-block-on-edge` przeniósł `ge-0/0/10` w stan `BPDU-error`, a `disable-timeout` nie jest ustawiony (wymagane ręczne czyszczenie) lub czas odliczenia jeszcze nie minął.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree interface ge-0/0/10` oraz `show ethernet-switching interface ge-0/0/10` pod kątem statusu `BPDU Error`.',
            'Wyczyść ręcznie po usunięciu obcego switcha: `clear ethernet-switching bpdu-error interface ge-0/0/10` (i dodaj `bpdu-block disable-timeout 300` dla przyszłego autoodzyskiwania).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podłączenie domyślnie skonfigurowanego przełącznika Juniper EX (RSTP) dwoma trunkami do rdzenia Cisco Catalyst (Rapid-PVST+) może wywołać pętlę L2 w innych VLAN-ach niż natywny?',
          a: 'Cisco Rapid-PVST+ wysyła standardowe nietagowane BPDU w VLAN 1 (`01:80:c2:00:00:00`) oraz tagowane własnościowe ramki Cisco BPDU (`01:00:0c:cc:cc:cd`) dla każdego kolejnego VLAN-u. Domyślny Junos RSTP przetwarza tylko standardowe BPDU w VLAN 1 i traktuje ramki `01:00:0c:cc:cc:cd` jak zwykły ruch multicast, zalewając nim porty bez blokowania zapasowych łączy na VLAN >1. Rozwiązaniem jest **VSTP** w Junos lub ujednolicenie obu dostawców na **MSTP**.'
        },
        {
          q: 'Zmapuj funkcje Cisco BPDU Guard, Root Guard i Loop Guard na ich dokładne odpowiedniki CLI w Junos EX.',
          a: 'Cisco PortFast odpowiada `edge`; BPDU Guard to `bpdu-block-on-edge` (w parze z `protocols layer2-control bpdu-block disable-timeout`); Root Guard to `no-root-port` na interfejsie STP; a Loop Guard to `loop-protection` na interfejsach trunkowych (nie-edge).'
        }
      ],
      labExercise: {
        title: 'Wyzwolenie BPDU Guard, odblokowanie i weryfikacja współpracy VSTP/MSTP',
        objectives: [
          'Zweryfikować, że `bpdu-block-on-edge` izoluje pętle nieautoryzowanych przełączników bez wpływu na sąsiednie porty dostępowe.',
          'Sprawdzić `no-root-port` i elekcję Root dla poszczególnych VLAN-ów w `vstp` wobec symulowanego sąsiada Cisco PVST+.'
        ],
        steps: [
          'Włącz `protocols rstp bpdu-block-on-edge`, `disable-timeout 120` oraz `interface ge-0/0/10 edge`.',
          'Wyślij symulowaną ramkę BPDU w `ge-0/0/10` (łącząc go z portem trunk) i potwierdź przejście `show ethernet-switching interface` w `Blocked/BPDU-error`.',
          'Usuń pętlę i odblokuj port przez `clear ethernet-switching bpdu-error interface ge-0/0/10`, a potem przećwicz konwersję `rstp` na `vstp` w `configure private`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 9: junos-ex-dhcp-8021x-poe
  // =========================================================================
  regTopic(
    'juniper',
    'junos-ex-dhcp-8021x-poe',
    {
      title: 'Безпека доступу та живлення EX: DHCP Snooping / DAI, 802.1X / MAB NAC та бюджет PoE+ / PoE++',
      designBrief: 'Захистіть кампусні шафи EX через ELS dhcp-security (DHCP snooping, DAI, IP Source Guard), інтеграцію NAC 802.1X/MAB із динамічним VLAN/CoA та точну діагностику бюджетів живлення PoE+/PoE++.',
      overview: 'На кампусних комутаторах EX4100/EX4400 засоби First-Hop Security й підключення клієнтів переходять від глобальних команд Cisco IOS (`ip dhcp snooping`) до блоків ELS `[edit vlans <VLAN> forwarding-options dhcp-security]` разом із `[edit protocols dot1x]`. Тим часом сучасні точки доступу Wi-Fi 6E/7 та PTZ-камери потребують 802.3at (30W) і 802.3bt (60W–90W PoE++), тож вибір `poe management class` проти `static` та узгодження LLDP-MED стають критичними операційними навичками.',
      keyConcepts: [
        {
          term: 'ELS `dhcp-security` (Snooping, DAI та IP Source Guard)',
          detail: 'На відміну від старого EX (`ethernet-switching-options secure-access-port`), ELS розміщує DHCP snooping, Dynamic ARP Inspection (`arp-inspection`) та IP Source Guard (`ip-source-guard`) у `[edit vlans <NAME> forwarding-options dhcp-security]`. Аплинки (`ae0`) ОБОВʼЯЗКОВО мають бути позначені `overrides trusted`, інакше всі DHCP Offer і пакети ARP будуть відкинуті!'
        },
        {
          term: 'Суплікант 802.1X та резервування MAC-RADIUS (MAB)',
          detail: 'Налаштовується під `[edit protocols dot1x authenticator]` з посиланням на `[edit access radius-server]` та `[edit access profile]`. Застосовуйте `supplicant multiple` для ланцюжків IP-телефон + ПК, `mac-radius` для безекранних IoT/принтерів, `guest-vlan` чи `server-fail use-cache` для стійкості при втраті RADIUS та RFC 5176 `dynamic-requests` для CoA.'
        },
        {
          term: 'Бюджетування PoE+ / PoE++ (керування `class` проти `static`)',
          detail: '`poe management class` резервує максимальну потужність класу IEEE (30W Class 4, 60W Class 6, 90W Class 8) динамічно через LLDP-MED; `static` виділяє фіксований `maximum-power`. Забезпечуйте `poe guard-band`, щоб одночасний ребут точок доступу не знеструмив пріоритетні VoIP-телефони (`priority high`).'
        },
        {
          term: 'Динамічне призначення VLAN проти Mist Access Assurance',
          detail: 'RADIUS (`Access-Accept`) повертає стандартні атрибути `Tunnel-Type=VLAN`, `Tunnel-Medium-Type=802`, `Tunnel-Private-Group-Id=<VLAN-Name-or-ID>` (має відповідати імені або ID VLAN на EX) або привʼязки firewall-фільтра через `Filter-Id`.'
        }
      ],
      architectureDetails: [
        'Пастки довірених портів на Virtual Chassis і транках: у ELS `dhcp-security` довіра на аплинку `ae0` (`set vlans CORP forwarding-options dhcp-security group TRUSTED-UPLINKS overrides trusted`) мусить охоплювати ВСІ аплинки та транки між шафами; забутий `overrides trusted` на лінку до сусіднього комутатора тихо дропає DHCP ACK.',
        'Критичний порядок IP-телефон + ПК (`supplicant multiple` + `voip`): задайте `set switch-options voip interface ge-0/0/10.0 vlan VOICE` поруч із `mac-radius` / `dot1x`, щоб телефони авторизувалися в тегованому голосовому VLAN через LLDP-MED, а робочі станції лишалися в `CORP-DATA`.',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте `arp-inspection` або `ip-source-guard` усередині `dhcp-security` на VLAN зі статично адресованими серверами чи принтерами без попереднього внесення записів `dhcp-security static-ip`! DAI миттєво відкидає ARP для будь-якої IP, відсутньої в таблиці оренд DHCP snooping або статичних привʼязках.',
        'Детермінований відкат: розгортайте `dhcp-security` і `dot1x` пошафово з `commit confirmed 5`; тримайте налаштованим `server-fail vlan-name SURVIVABILITY-DATA` на випадок втрати RADIUS і відкочуйте через `deactivate vlans <V> forwarding-options dhcp-security` або `rollback 1` + `commit`, якщо легітимні хости втрачають ARP/DHCP.'
      ],
      cliTitles: [
        'EX4100/EX4400 ELS DHCP Snooping + DAI + Trusted Uplink + керування класами PoE++',
        'EX 802.1X + MAB (MAC-RADIUS) + CoA Dynamic Requests і верифікація'
      ],
      expected: 'Simulated evidence: `show dhcp-security binding` містить активну оренду `10.100.0.101` на `ge-0/0/15.0` та статичний запис `10.100.0.50` на `ge-0/0/20.0`; `show dot1x interface ge-0/0/15.0 detail` показує `Supplicant state: Authenticated` через `802.1X` (або `MAC-RADIUS`), а `show poe interface` підтверджує `Delivering power` на `25.4W` (`AT`/`BT`).',
      troubleshooting: [
        {
          symptom: 'Клієнти отримують DHCP-адреси без проблем, але статичні принтери або шлюзи втрачають звʼязок одразу після увімкнення `arp-inspection`',
          causes: [
            'Dynamic ARP Inspection (DAI) відкидає ARP-пакети хостів, яких немає в `show dhcp-security binding` — зокрема статичних принтерів чи недовіреного порту шлюзу.'
          ],
          resolution: [
            'Перевірте дропи в `show dhcp-security statistics` (зростає `ARP Packets Dropped`).',
            'Додайте записи `static-ip <ip> mac <mac>` для статичних пристроїв та переконайтеся, що `ae0`/порти до маршрутизатора мають `overrides trusted`.'
          ]
        },
        {
          symptom: 'Щойно встановлена точка доступу Wi-Fi 6E запускається зі зниженою потужністю (15.4W режим AF замість 30W+ AT/BT) на EX4100/EX4400',
          causes: [
            'На порту комутатора вимкнено LLDP/LLDP-MED (`protocols lldp`), що блокує узгодження живлення 802.3at/bt (`TLV` power via MDI).',
            'Загальний бюджет живлення PoE комутатора вичерпано сусідніми портами без пріоритизації.'
          ],
          resolution: [
            'Перевірте `show poe controller` (доступні проти спожитих Ватів) та `show poe interface ge-0/0/10` (`Power limit`).',
            'Увімкніть `set protocols lldp interface all` та `set protocols lldp-med interface all`, задайте порту AP `priority high` і переконайтеся, що `show lldp neighbors interface ge-0/0/10` узгоджує повну потужність.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Де саме Junos ELS налаштовує DHCP snooping і Dynamic ARP Inspection та що трапляється, якщо забути `overrides trusted` на аплинку?',
          a: 'У ELS DHCP snooping (`dhcp-security`) та DAI (`arp-inspection`) конфігуруються по кожному VLAN у `[edit vlans <NAME> forwarding-options dhcp-security]`, а не глобально чи в старому `ethernet-switching-options`. Якщо забути `overrides trusted` на аплинку `ae` або порту до маршрутизатора, комутатор блокує вхідні `DHCPOFFER`/`DHCPACK` від сервера й відкидає ARP шлюзу, ізолюючи весь VLAN.'
        },
        {
          q: 'Як Juniper EX реагує на недоступність RADIUS під час роботи 802.1X порівняно з critical VLAN на Cisco Catalyst?',
          a: 'У `[edit protocols dot1x authenticator interface <if>]` налаштування `server-fail vlan-name <VLAN>` (еквівалент Cisco `authentication event server dead action authorize vlan`) поміщає пристрої до контрольованого резервного VLAN при таймауті всіх серверів RADIUS, або ж `server-fail use-cache` дозволяє доступ раніше автентифікованим MAC-адресам.'
        }
      ],
      labExercise: {
        title: 'Лабораторний аудит ELS DHCP Snooping / DAI + 802.1X + класів PoE',
        objectives: [
          'Перевірити поведінку довіреного аплинка `dhcp-security` та статичних винятків ARP.',
          'Перевірити стійкість `dot1x` + `mac-radius` і виділення живлення PoE через LLDP-MED.'
        ],
        steps: [
          'Налаштуйте `CORP-DATA` із `dhcp-security arp-inspection` та довірте `ae0.0`; додайте `static-ip` привʼязку для імітованого статичного IoT-сенсора.',
          'Увімкніть `dot1x` із `mac-radius`, `dynamic-request-port 3799` та `server-fail vlan-name SURVIVAL-VLAN` на `ge-0/0/15`.',
          'Перевірте `show dhcp-security binding`, `show dot1x interface detail` та `show poe controller` для підтвердження узгодженої політики.'
        ]
      }
    },
    {
      title: 'Bezpieczeństwo dostępu EX i zasilanie: DHCP Snooping / DAI, 802.1X / MAB NAC i budżet PoE+ / PoE++',
      designBrief: 'Zabezpiecz szafy kampusowe EX za pomocą ELS dhcp-security (DHCP snooping, DAI, IP Source Guard), integracji NAC 802.1X/MAB z dynamicznymi VLAN-ami/CoA oraz diagnostyki budżetów zasilania PoE+/PoE++.',
      overview: 'Na przełącznikach kampusowych EX4100/EX4400 mechanizmy First-Hop Security i uwierzytelnianie końcówek przechodzą z globalnych poleceń Cisco IOS (`ip dhcp snooping`) do bloków ELS `[edit vlans <VLAN> forwarding-options dhcp-security]` wraz z `[edit protocols dot1x]`. Jednocześnie nowoczesne punkty dostępowe Wi-Fi 6E/7 i kamery PTZ wymagają 802.3at (30W) oraz 802.3bt (60W–90W PoE++), czyniąc tryb `poe management class` vs `static` i negocjację LLDP-MED kluczowymi kompetencjami operacyjnymi.',
      keyConcepts: [
        {
          term: 'ELS `dhcp-security` (Snooping, DAI i IP Source Guard)',
          detail: 'W przeciwieństwie do starego EX (`ethernet-switching-options secure-access-port`), ELS umieszcza DHCP snooping, Dynamic ARP Inspection (`arp-inspection`) oraz IP Source Guard (`ip-source-guard`) pod `[edit vlans <NAME> forwarding-options dhcp-security]`. Uplinki (`ae0`) MUSZĄ być jawnie oznaczone jako `overrides trusted`, inaczej wszystkie pakiety DHCP Offer i ARP zostaną odrzucone!'
        },
        {
          term: 'Suplikant 802.1X i fallback MAC-RADIUS (MAB)',
          detail: 'Konfigurowane pod `[edit protocols dot1x authenticator]` z odwołaniem do `[edit access radius-server]` i `[edit access profile]`. Stosuj `supplicant multiple` dla łańcucha telefon IP + PC, `mac-radius` dla drukarek/IoT bez suplikanta, `guest-vlan` lub `server-fail use-cache` na wypadek awarii RADIUS oraz RFC 5176 `dynamic-requests` dla CoA.'
        },
        {
          term: 'Budżetowanie PoE+ / PoE++ (zarządzanie `class` vs `static`)',
          detail: '`poe management class` rezerwuje maksymalną moc klasy IEEE (30W Class 4, 60W Class 6, 90W Class 8) dynamicznie przez LLDP-MED; `static` przydziela sztywno zdefiniowany `maximum-power`. Zapewnij `poe guard-band`, aby jednoczesny restart AP nie pozbawił zasilania telefonów VoIP o wyższym priorytecie (`priority high`).'
        },
        {
          term: 'Dynamiczne przypisywanie VLAN vs Mist Access Assurance',
          detail: 'RADIUS (`Access-Accept`) zwraca standardowe atrybuty `Tunnel-Type=VLAN`, `Tunnel-Medium-Type=802`, `Tunnel-Private-Group-Id=<VLAN-Name-or-ID>` (zgodny z nazwą lub ID VLAN-u na EX) albo powiązania filtrów firewall przez `Filter-Id`.'
        }
      ],
      architectureDetails: [
        'Pułapki portów zaufanych w Virtual Chassis i trunkach: w ELS `dhcp-security` zaufanie na uplinku `ae0` (`set vlans CORP forwarding-options dhcp-security group TRUSTED-UPLINKS overrides trusted`) musi obejmować WSZYSTKIE uplinki i trunki międzyszafowe; pominięcie `overrides trusted` na łączu do sąsiedniego przełącznika po cichu wycina pakiety DHCP ACK.',
        'Krytyczna kolejność telefon IP + PC (`supplicant multiple` + `voip`): ustaw `set switch-options voip interface ge-0/0/10.0 vlan VOICE` obok `mac-radius` / `dot1x`, aby telefony uwierzytelniały się w tagowanym VLAN-ie głosowym przez LLDP-MED, podczas gdy stacje robocze pozostają w `CORP-DATA`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie włączaj `arp-inspection` ani `ip-source-guard` w `dhcp-security` dla VLAN-u zawierającego statycznie adresowane serwery lub drukarki bez uprzedniego dodania wpisów `dhcp-security static-ip`! DAI natychmiast odrzuca ARP dla każdego IP nieobecnego w tablicy dzierżaw DHCP snooping lub wiązań statycznych.',
        'Deterministyczny rollback: wdrażaj `dhcp-security` i `dot1x` szafa po szafie z użyciem `commit confirmed 5`; utrzymuj skonfigurowany `server-fail vlan-name SURVIVABILITY-DATA` na wypadek utraty RADIUS i wycofuj przez `deactivate vlans <V> forwarding-options dhcp-security` lub `rollback 1` + `commit`, jeśli legalne hosty tracą ARP/DHCP.'
      ],
      cliTitles: [
        'EX4100/EX4400 ELS DHCP Snooping + DAI + Trusted Uplink + zarządzanie klasami PoE++',
        'EX 802.1X + MAB (MAC-RADIUS) + CoA Dynamic Requests i weryfikacja'
      ],
      expected: 'Simulated evidence: `show dhcp-security binding` wymienia aktywną dzierżawę `10.100.0.101` na `ge-0/0/15.0` oraz wpis statyczny `10.100.0.50` na `ge-0/0/20.0`; `show dot1x interface ge-0/0/15.0 detail` raportuje `Supplicant state: Authenticated` przez `802.1X` (lub `MAC-RADIUS`), a `show poe interface` pokazuje `Delivering power` na `25.4W` (`AT`/`BT`).',
      troubleshooting: [
        {
          symptom: 'Końcówki bez problemu pobierają dzierżawy DHCP, lecz statyczne drukarki lub bramy tracą łączność natychmiast po włączeniu `arp-inspection`',
          causes: [
            'Dynamic ARP Inspection (DAI) odrzuca pakiety ARP hostów nieposiadających wpisu w `show dhcp-security binding`, takich jak drukarki statyczne czy niezaufany port bramy.'
          ],
          resolution: [
            'Sprawdź odrzucenia w `show dhcp-security statistics` (rosnący licznik `ARP Packets Dropped`).',
            'Dodaj wpisy `static-ip <ip> mac <mac>` dla urządzeń statycznych oraz upewnij się, że `ae0` i porty do routera mają `overrides trusted`.'
          ]
        },
        {
          symptom: 'Nowo podpięty punkt dostępowy Wi-Fi 6E startuje w obniżonym trybie zasilania (15.4W AF zamiast 30W+ AT/BT) na EX4100/EX4400',
          causes: [
            'Na porcie przełącznika wyłączono LLDP/LLDP-MED (`protocols lldp`), co uniemożliwia negocjację mocy 802.3at/bt (`TLV` power via MDI).',
            'Budżet zasilacza PoE przełącznika został wyczerpany przez sąsiednie porty bez określonych priorytetów.'
          ],
          resolution: [
            'Sprawdź `show poe controller` (dostępne vs zużyte Waty) i `show poe interface ge-0/0/10` (`Power limit`).',
            'Włącz `set protocols lldp interface all` i `set protocols lldp-med interface all`, ustaw portowi AP `priority high` oraz potwierdź w `show lldp neighbors interface ge-0/0/10` wynegocjowanie żądanej mocy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdzie Junos ELS konfiguruje DHCP snooping oraz Dynamic ARP Inspection i co się stanie, jeśli zapomnisz `overrides trusted` na uplinku?',
          a: 'W ELS DHCP snooping (`dhcp-security`) i DAI (`arp-inspection`) konfiguruje się per VLAN pod `[edit vlans <NAME> forwarding-options dhcp-security]` — a nie globalnie ani pod starym `ethernet-switching-options`. Pominięcie `overrides trusted` na uplinku `ae` lub porcie routera powoduje blokowanie przychodzących odpowiedzi `DHCPOFFER`/`DHCPACK` oraz odrzucanie zapytań ARP do bramy, odcinając cały VLAN.'
        },
        {
          q: 'Jak Juniper EX obsługuje niedostępność serwera RADIUS podczas pracy 802.1X w porównaniu z critical VLAN w Cisco Catalyst?',
          a: 'Pod `[edit protocols dot1x authenticator interface <if>]` opcja `server-fail vlan-name <VLAN>` (odpowiednik Cisco `authentication event server dead action authorize vlan`) przydziela końcówki do kontrolowanego VLAN-u awaryjnego, gdy wszystkie serwery RADIUS przestaną odpowiadać, lub `server-fail use-cache` przepuszcza wcześniej uwierzytelnione adresy MAC.'
        }
      ],
      labExercise: {
        title: 'Audyt ELS DHCP Snooping / DAI + 802.1X + klas zasilania PoE',
        objectives: [
          'Zweryfikować zachowanie zaufanego uplinku `dhcp-security` i statycznych wyjątków ARP.',
          'Sprawdzić przeżywalność `dot1x` + `mac-radius` oraz przydział mocy PoE przez LLDP-MED.'
        ],
        steps: [
          'Skonfiguruj `CORP-DATA` z `dhcp-security arp-inspection` oraz zaufaj `ae0.0`; dodaj wpis `static-ip` dla symulowanego statycznego czujnika IoT.',
          'Włącz `dot1x` z `mac-radius`, `dynamic-request-port 3799` i `server-fail vlan-name SURVIVAL-VLAN` na `ge-0/0/15`.',
          'Zweryfikuj spójność polityki przez `show dhcp-security binding`, `show dot1x interface detail` oraz `show poe controller`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 10: junos-catalyst-vs-ex-nac-comparison
  // =========================================================================
  regTopic(
    'juniper',
    'junos-catalyst-vs-ex-nac-comparison',
    {
      title: 'Порівняння архітектур: Cisco Catalyst 9000 + ISE проти Juniper EX + Mist Access Assurance',
      designBrief: 'Оцінюйте Cisco Catalyst 9300/9500 + Catalyst Center + ISE проти Juniper EX4100/EX4400 + Mist Cloud + Mist Access Assurance без хибних припущень про повний функціональний паритет.',
      overview: 'Архітектори підприємств при міграції чи роботі в мультивендорному кампусі часто питають, як Cisco Catalyst 9000 + Cisco ISE співвідноситься з Juniper EX + Mist Access Assurance. Хоча обидва стеки забезпечують 802.1X/MAB NAC, PoE++ і кампусні фабрики EVPN-VXLAN, їхні архітектурні межі НЕ еквівалентні: Cisco ISE спирається на локальні/VM вузли PSN з dACL і пропрієтарними метаданими SGT/TrustSec у Catalyst IOS-XE/SD-Access, тоді як Mist Access Assurance — це хмарний рушій AuthN/AuthZ із стандартним RADIUS/CoA та тегами Group-Based Policy (GBP) усередині Mist Wired/Wi-Fi Assurance.',
      keyConcepts: [
        {
          term: 'Площина керування: Catalyst Center проти мікросервісів Mist Cloud',
          detail: 'Cisco Catalyst Center працює як важкий багатовузловий on-prem кластер аплаєнсів для комутаторів Catalyst із ліцензіями DNA. Juniper Mist працює як еластична хмарна мікросервісна платформа без локальних контролерів (лише вихідні TCP 443/2200 з EX і AP).'
        },
        {
          term: 'Рушій NAC: Cisco ISE (вузли PSN) проти Mist Access Assurance',
          detail: 'Cisco ISE пропонує глибокий on-prem/гібридний NAC (інтеграції PxGrid, гостьові портали, агенти перевірки стану AnyConnect ISE Posture, адміністрування пристроїв TACACS+ і матриці TrustSec SGT). Mist Access Assurance замінює фізичні RADIUS PSN хмарним AuthN/AuthZ, нативно інтегрованим з Entra ID / Okta / Google Workspace SAML і таймлайнами Mist SLE без важких клієнтських агентів і локальної екосистеми PxGrid.'
        },
        {
          term: 'Стекування й фабрика: StackWise-480/1T проти EX Virtual Chassis / EVPN ESI-LAG',
          detail: 'Catalyst 9300 використовує виділені тильні кабелі 480G–1T StackWise і спільне живлення StackPower. Juniper EX4100/EX4400 будує Virtual Chassis на стандартній оптиці/DAC 25G/50G/100G (дотягуючись між шафами на кілометри, хоча без спільних шин живлення DC) і чисто масштабується до EVPN ESI-LAG у розподілі/ядрі.'
        },
        {
          term: 'Попередження про нееквівалентний обсяг (TACACS+ та агентна перевірка стану)',
          detail: 'Mist Access Assurance НЕ є прямою заміною Cisco ISE TACACS+ для аудиту CLI-команд маршрутизаторів/комутаторів чи агентної перевірки комплаєнсу ОС! Організації, що переходять на Mist Access Assurance, використовують SAML/SSO Mist Cloud RBAC + Okta/Duo для адмін-доступу або зберігають легкий зовнішній TACACS+ та API інтеграцію з MDM (Intune/Jamf).'
        }
      ],
      architectureDetails: [
        'Механіка сегментації (SGT/CTS проти EVPN GBP): Cisco SD-Access кодує теги Security Group Tags (SGT) у заголовки VXLAN-GPO на ASIC Catalyst UADP (`cts role-based permissions`). Juniper Mist Campus Fabric так само мапить динамічні ролі Mist Roles на теги Group-Based Policy (GBP) у заголовках VXLAN на EX4100/EX4400/EX4650 або видає стандартний RADIUS `Filter-Id` / динамічний VLAN на портах доступу.',
        'Витривалість під час збою хмари чи WAN: у Cisco Catalyst + ISE локальні PSN або `critical-auth` легко переживають втрату WAN. У Juniper EX + Mist Access Assurance хмарне розташування NAC впливає на *нові* автентифікації при падінні інтернету, якщо не налаштовано локальний `server-fail` (`use-cache` / VLAN виживання) або локальний проксі / ретранслятор Mist Edge NAC.',
        'Передумови та попередження про операційний ризик: ніколи не виводьте Cisco ISE з експлуатації по всьому підприємству лише через придбання Mist Access Assurance без аудиту трьох залежностей: 1) застарілого TACACS+ контролю команд на ядрі маршрутизаторів/фаєрволів, 2) локальних AD машинних сертифікатів/PEAP проти хмарного PKI Entra ID EAP-TLS та 3) агентного posture AnyConnect проти MDM API (Intune/CrowdStrike).',
        'Детермінований відкат і модель співіснування: під час поетапної міграції спершу підключіть комутатори EX до Mist Wired Assurance для телеметрії/dPCAP/SLE, залишаючи `[edit access radius-server]` спрямованим на існуючі Cisco ISE PSN! Перемикайте RADIUS на Mist Access Assurance по одній тестовій будівлі через `apply-groups` із `commit confirmed 5`, щоб повернення до ISE займало 10 секунд.'
      ],
      comparisonTable: {
        title: 'Порівняння охоплення: Cisco Catalyst + ISE проти Juniper EX + Mist Access Assurance',
        headers: [
          'Архітектурний вимір',
          'Cisco Catalyst 9000 + Catalyst Center + ISE',
          'Juniper EX4100/4400 + Mist Cloud + Access Assurance'
        ],
        rows: [
          [
            'Інфраструктура контролерів',
            'Локальний Catalyst Center + VM/аплаєнси ISE PAN/MnT/PSN',
            'Хмарні мікросервіси (нуль локальних контролерів NAC)'
          ],
          [
            'Стекування / розподіл живлення',
            'StackWise-480/1T + StackPower (лише в одній стійці)',
            'Virtual Chassis через оптику/DAC VCP (можливо між різними шафами)'
          ],
          [
            'Тегування мікросегментації',
            'TrustSec SGT усередині VXLAN-GPO (SD-Access)',
            'Group-Based Policy (GBP) у VXLAN або динамічний VLAN/Filter-Id'
          ],
          [
            'Адміністрування пристроїв (TACACS+)',
            'Вбудований TACACS+ Device Admin і аудит команд',
            'Хмарний RBAC/SAML для Mist GUI; зовнішній TACACS+ для спадкового CLI'
          ],
          [
            'Posture та екосистема',
            'Глибокий AnyConnect Posture + широкі інтеграції PxGrid',
            'Перевірки через хмарний IdP/MDM API (Intune/Jamf/Okta); без важкого агента'
          ],
          [
            'Діагностика й телеметрія',
            'DNA Assurance + ISE Live Logs',
            'Wired/Wi-Fi SLE, автоматичний dPCAP та розмовний помічник Marvis VNA'
          ]
        ]
      },
      cliTitles: [
        'Конфігурація співіснування: телеметрія EX у Mist + RADIUS на Cisco ISE (безпечна Фаза 1)',
        'Аудит переходу Фази 2: перевірка затримок RADIUS, кешу та виживання'
      ],
      expected: 'Simulated evidence: `show network-access aaa statistics radius` підтверджує нульові таймаути на обох серверах — наявному Cisco ISE (`4ms` RTT) та пілотному Mist Access Assurance (`22ms` RTT), а `show system connections` показує активний тунель керування Mist на TCP `2200`.',
      troubleshooting: [
        {
          symptom: 'Комутатор EX проходить автентифікацію 802.1X проти Cisco ISE, але клієнт втрачає доступ, коли ISE повертає Cisco `dACL` (`acs:CiscoSecure-Defined-ACL`)',
          causes: [
            'Синтаксис завантажуваних ACL Cisco `dACL` (`ip:inacl#` / `Cisco-AVPair`) є пропрієтарним для Cisco IOS/IOS-XE; Junos EX ігнорує AV-пари `dACL` і вимагає `Filter-Id` із посиланням на локально підготовлений фільтр або тег EVPN GBP.'
          ],
          resolution: [
            'Створіть в ISE окремий Authorization Profile для пристроїв Juniper EX, що повертає стандартний `Filter-Id=<FILTER-NAME>` (або `Tunnel-Private-Group-Id`) замість Cisco `dACL`.',
            'Розгорніть відповідні блоки `[edit firewall family ethernet-switching filter <FILTER-NAME>]` по всьому парку EX через шаблони Mist Switch Templates.'
          ]
        },
        {
          symptom: 'Після переведення філії з ISE на хмарний Mist Access Assurance короткочасна втрата пакетів ISP не дає новим дротовим принтерам автентифікуватися',
          causes: [
            'Хмарна автентифікація RADIUS проходила через WAN без налаштованого локального кешування/виживання RADIUS на комутаторі доступу EX.'
          ],
          resolution: [
            'Увімкніть `server-fail use-cache` або `server-fail vlan-name SURVIVAL-VLAN` на інтерфейсах автентикатора `dot1x`, щоб відомі MAC/пристрої працювали під час транзиторних перебоїв WAN.',
            'Для критичних кампусів розгляньте розміщення локального Mist Edge / проксі RadSec для усунення прямої залежності від інтернету.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Радячи CTO під час порівняння Cisco ISE та Juniper Mist Access Assurance, які критичні операційні прогалини ви мусите підкреслити перед згодою на повне виведення ISE?',
          a: 'Mist Access Assurance усуває локальні RADIUS-аплаєнси та нативно інтегрується з хмарними IdP (Entra/Okta) й Mist SLE, що ідеально для сучасного EAP-TLS та IoT-доступу. Однак він НЕ еквівалентний Cisco ISE у частині **TACACS+ авторизації CLI-команд** на мультивендорних маршрутизаторах/фаєрволах, агентної перевірки стану хостів (AnyConnect posture) та глибоких сценаріїв карантину PxGrid — ці залежності треба спершу перенести в MDM чи зовнішній TACACS+.'
        },
        {
          q: 'Як виконати низькоризикову міграцію з Cisco Catalyst + ISE на Juniper EX + Mist Access Assurance на підприємстві з 50 майданчиками?',
          a: 'Відокремте заміну комутації від переключення NAC: спершу розгорніть комутатори EX із шаблонами Mist Wired Assurance, спрямувавши RADIUS-автентифікацію на наявні PSN Cisco ISE (зі стандартними атрибутами `Filter-Id` / VLAN замість пропрієтарних Cisco `dACL`). Щойно фізична комутація й телеметрія стабілізуються, переводьте цілі RADIUS по черзі на Mist Access Assurance.'
        }
      ],
      labExercise: {
        title: 'Сумісність Brownfield Cisco ISE з Mist EX та дизайн стійкості RADIUS',
        objectives: [
          'Замінити пропрієтарні відповіді Cisco `dACL` на стандартні Junos `Filter-Id` + динамічні шаблони VLAN.',
          'Налаштувати й перевірити поведінку виживання `dot1x server-fail`.'
        ],
        steps: [
          'Визначте фільтр Junos `ethernet-switching` (`ACL-GUEST`) у шаблоні EX відповідно до стандартного атрибута `Filter-Id`.',
          'Налаштуйте пару цілей RADIUS (основний ISE/тестовий RADIUS і резервний) та `dynamic-request-port 3799` для CoA.',
          'Зімітуйте таймаут RADIUS (`server-fail vlan-name SURVIVAL-VLAN`) і перевірте, що `show dot1x interface detail` чисто переводить пристрої замість чорної діри.'
        ]
      }
    },
    {
      title: 'Porównanie architektur: Cisco Catalyst 9000 + ISE vs Juniper EX + Mist Access Assurance',
      designBrief: 'Oceniaj Cisco Catalyst 9300/9500 + Catalyst Center + ISE naprzeciw Juniper EX4100/EX4400 + Mist Cloud + Mist Access Assurance bez ulegania błędnemu założeniu pełnej wymienności funkcji.',
      overview: 'Architekci korporacyjni migrujący lub utrzymujący dwudostawcowe kampusy często pytają, jak Cisco Catalyst 9000 + Cisco ISE przekłada się na Juniper EX + Mist Access Assurance. Choć oba stosy dostarczają 802.1X/MAB NAC, PoE++ oraz sieci EVPN-VXLAN, ich granice architektoniczne NIE są identyczne: Cisco ISE bazuje na lokalnych/VM węzłach PSN wymuszających dACL oraz własnościowe metadane SGT/TrustSec na Catalyst IOS-XE/SD-Access, podczas gdy Mist Access Assurance jest chmurowym silnikiem AuthN/AuthZ łączącym standardowy RADIUS/CoA z tagami Group-Based Policy (GBP) w ramach Mist Wired/Wi-Fi Assurance.',
      keyConcepts: [
        {
          term: 'Płaszczyzna zarządzania: Catalyst Center vs mikroserwisy Mist Cloud',
          detail: 'Cisco Catalyst Center działa jako ciężki wielowęzłowy klaster lokalnych urządzeń zarządzających przełącznikami Catalyst na licencjach DNA. Juniper Mist to elastyczna platforma mikroserwisowa w chmurze niewymagająca lokalnych kontrolerów (jedynie ruch wychodzący TCP 443/2200 z EX i AP).'
        },
        {
          term: 'Silnik NAC: Cisco ISE (węzły PSN) vs Mist Access Assurance',
          detail: 'Cisco ISE oferuje rozbudowany lokalny/hybrydowy NAC (integracje PxGrid, portale gościnne, agenty posture AnyConnect ISE, administrację TACACS+ i macierze TrustSec SGT). Mist Access Assurance zastępuje fizyczne serwery RADIUS PSN chmurowym silnikiem AuthN/AuthZ zintegrowanym natywnie z Entra ID / Okta / Google Workspace SAML oraz osiami czasu Mist SLE bez ciężkich agentów klienckich i lokalnego ekosystemu PxGrid.'
        },
        {
          term: 'Stackowanie i fabric: StackWise-480/1T vs EX Virtual Chassis / EVPN ESI-LAG',
          detail: 'Catalyst 9300 korzysta z dedykowanych tylnych kabli 480G–1T StackWise i współdzielenia zasilania StackPower. Juniper EX4100/EX4400 buduje Virtual Chassis na standardowej optyce/DAC 25G/50G/100G (zasięg między szafami na kilometry, choć bez wspólnych szyn DC) i płynnie przechodzi do EVPN ESI-LAG w dystrybucji/rdzeniu.'
        },
        {
          term: 'Ostrzeżenie o nierównoważności zakresu (TACACS+ i posture agentowy)',
          detail: 'Mist Access Assurance NIE jest bezpośrednim zamiennikiem Cisco ISE TACACS+ do audytu poleceń CLI na routerach/przełącznikach ani agentowego sprawdzania zgodności systemu OS! Organizacje wdrażające Mist Access Assurance przechodzą na SAML/SSO Mist Cloud RBAC + Okta/Duo dla administracji albo utrzymują lekki zewnętrzny TACACS+ oraz integrację z MDM (API Intune/Jamf).'
        }
      ],
      architectureDetails: [
        'Mechanizm segmentacji (SGT/CTS vs EVPN GBP): Cisco SD-Access zapisuje znaczniki Security Group Tags (SGT) w nagłówkach VXLAN-GPO egzekwowanych w układach ASIC Catalyst UADP (`cts role-based permissions`). Juniper Mist Campus Fabric podobnie mapuje dynamiczne role Mist Roles na tagi Group-Based Policy (GBP) w VXLAN na EX4100/EX4400/EX4650 lub wysyła standardowe atrybuty RADIUS `Filter-Id` / dynamiczny VLAN na portach brzegowych.',
        'Odporność na awarię chmury lub WAN: w Cisco Catalyst + ISE lokalne węzły PSN lub `critical-auth` bez trudu przetrwają zerwanie WAN. W Juniper EX + Mist Access Assurance chmurowy charakter NAC wpływa na *nowe* uwierzytelnienia przy awarii łącza internetowego, jeśli nie włączono lokalnego `server-fail` (`use-cache` / VLAN awaryjny) albo lokalnego przekaźnika Mist Edge NAC / proxy RADIUS.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wycofuj Cisco ISE w całej firmie tylko na podstawie zakupu Mist Access Assurance bez audytu trzech zależności: 1) starszej autoryzacji poleceń CLI przez TACACS+ na rdzeniu i zaporach, 2) lokalnych certyfikatów AD/PEAP vs chmurowego PKI Entra ID EAP-TLS oraz 3) agentowego posture AnyConnect vs integracji API MDM (Intune/CrowdStrike).',
        'Deterministyczny rollback i model współistnienia: podczas migracji etapowej najpierw podepnij przełączniki EX do szablonów Mist Wired Assurance dla telemetrii/dPCAP/SLE, pozostawiając `[edit access radius-server]` skierowany do istniejących PSN Cisco ISE! Przełączaj cele RADIUS budynek po budynku przez `apply-groups` z `commit confirmed 5`, by powrót do ISE zajmował 10 sekund.'
      ],
      comparisonTable: {
        title: 'Porównanie możliwości: Cisco Catalyst + ISE vs Juniper EX + Mist Access Assurance',
        headers: [
          'Wymiar architektoniczny',
          'Cisco Catalyst 9000 + Catalyst Center + ISE',
          'Juniper EX4100/4400 + Mist Cloud + Access Assurance'
        ],
        rows: [
          [
            'Infrastruktura kontrolerów',
            'Lokalny Catalyst Center + maszyny/urządzenia ISE PAN/MnT/PSN',
            'Chmurowe mikroserwisy (zero lokalnych kontrolerów NAC)'
          ],
          [
            'Stackowanie / zasilanie',
            'StackWise-480/1T + StackPower (wyłącznie jedna szafa)',
            'Virtual Chassis po optyce/DAC VCP (możliwy między szafami/IDF)'
          ],
          [
            'Tagowanie mikrosegmentacji',
            'TrustSec SGT wewnątrz VXLAN-GPO (SD-Access)',
            'Group-Based Policy (GBP) w VXLAN lub dynamiczny VLAN/Filter-Id'
          ],
          [
            'Administracja urządzeniami (TACACS+)',
            'Wbudowany TACACS+ Device Admin i audyt poleceń',
            'Chmurowy RBAC/SAML dla Mist GUI; zewnętrzny TACACS+ dla starszego CLI'
          ],
          [
            'Posture i ekosystem',
            'Rozbudowany AnyConnect Posture + szerokie integracje PxGrid',
            'Sprawdzenia przez chmurowe IdP/MDM API (Intune/Jamf/Okta); lżejszy model bezagentowy'
          ],
          [
            'Diagnostyka i telemetria',
            'DNA Assurance + ISE Live Logs',
            'Wired/Wi-Fi SLE, automatyczny dPCAP oraz konwersacyjny Marvis VNA'
          ]
        ]
      },
      cliTitles: [
        'Konfiguracja współistnienia: telemetria EX w Mist + RADIUS do Cisco ISE (bezpieczna Faza 1)',
        'Audyt przełączenia Fazy 2: weryfikacja opóźnień RADIUS, pamięci cache i przeżywalności'
      ],
      expected: 'Simulated evidence: `show network-access aaa statistics radius` potwierdza zero przekroczeń czasu zarówno dla dotychczasowego Cisco ISE (`4ms` RTT), jak i pilotażowego Mist Access Assurance (`22ms` RTT), a `show system connections` pokazuje aktywny tunel zarządzający Mist na porcie TCP `2200`.',
      troubleshooting: [
        {
          symptom: 'Przełącznik EX przechodzi uwierzytelnianie 802.1X w Cisco ISE, lecz końcówka traci dostęp, gdy ISE zwraca Cisco `dACL` (`acs:CiscoSecure-Defined-ACL`)',
          causes: [
            'Składnia pobieranych list ACL Cisco `dACL` (`ip:inacl#` / `Cisco-AVPair`) jest własnościowa dla Cisco IOS/IOS-XE; Junos EX ignoruje te atrybuty i wymaga `Filter-Id` wskazującego lokalny filtr z szablonu lub tag EVPN GBP.'
          ],
          resolution: [
            'Utwórz w ISE dedykowany Authorization Profile dla przełączników Juniper EX zwracający standardowy `Filter-Id=<FILTER-NAME>` (lub `Tunnel-Private-Group-Id`) zamiast Cisco `dACL`.',
            'Wdróż odpowiadające bloki `[edit firewall family ethernet-switching filter <FILTER-NAME>]` spójnie we flocie EX przez szablony Mist Switch Templates.'
          ]
        },
        {
          symptom: 'Po migracji oddziału z ISE do chmurowego Mist Access Assurance krótkie straty pakietów ISP uniemożliwiają uwierzytelnienie nowych drukarek przewodowych',
          causes: [
            'Chmurowe zapytania RADIUS biegły przez łącze WAN bez włączonego lokalnego cache/mechanizmu przeżywalności RADIUS na przełączniku dostępowym EX.'
          ],
          resolution: [
            'Włącz `server-fail use-cache` lub `server-fail vlan-name SURVIVAL-VLAN` na interfejsach `dot1x` authenticator, by znane adresy MAC/urządzenia mogły pracować podczas chwilowej awarii WAN.',
            'Dla kluczowych kampusów rozważ lokalny Mist Edge / proxy RadSec, eliminując bezpośrednią zależność od internetu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Doradzając CTO przy porównaniu Cisco ISE i Juniper Mist Access Assurance, jakie krytyczne luki operacyjne musisz wskazać przed zatwierdzeniem pełnego wycofania ISE?',
          a: 'Mist Access Assurance eliminuje lokalne urządzenia RADIUS i integruje się natywnie z chmurowymi IdP (Entra/Okta) oraz Mist SLE, świetnie sprawdzając się w nowoczesnym EAP-TLS i dostępie IoT. Nie jest jednak odpowiednikiem Cisco ISE w zakresie **autoryzacji komend CLI przez TACACS+** na wielodostawcowych routerach/zaporach, agentowej kontroli posture końcówek (AnyConnect posture) ani zaawansowanych przepływów kwarantanny PxGrid — te zależności trzeba wcześniej przenieść do MDM lub zewnętrznego TACACS+.'
        },
        {
          q: 'Jak przeprowadzić migrację o niskim ryzyku z Cisco Catalyst + ISE na Juniper EX + Mist Access Assurance w firmie posiadającej 50 lokalizacji?',
          a: 'Rozdziel wymianę przełączników od przełączenia NAC: najpierw wdróż przełączniki EX z szablonami Mist Wired Assurance, kierując uwierzytelnianie RADIUS do istniejących węzłów PSN Cisco ISE (ze standardowymi atrybutami `Filter-Id` / VLAN zamiast własnościowych Cisco `dACL`). Po ustabilizowaniu przełączania i telemetrii migruj cele RADIUS oddział po oddziale do Mist Access Assurance.'
        }
      ],
      labExercise: {
        title: 'Współpraca Brownfield Cisco ISE z Mist EX i projekt przeżywalności RADIUS',
        objectives: [
          'Zastąpić własnościowe odpowiedzi Cisco `dACL` standardowymi filtrami Junos `Filter-Id` + szablonami dynamicznych VLAN-ów.',
          'Skonfigurować i przetestować zachowanie przeżywalności `dot1x server-fail`.'
        ],
        steps: [
          'Zdefiniuj filtr Junos `ethernet-switching` (`ACL-GUEST`) w szablonie EX zgodnie ze standardowym atrybutem `Filter-Id`.',
          'Skonfiguruj parę serwerów RADIUS (podstawowy ISE/testowy RADIUS oraz zapasowy) oraz `dynamic-request-port 3799` dla CoA.',
          'Zasymuluj przerwę odpowiedzi RADIUS (`server-fail vlan-name SURVIVAL-VLAN`) i zweryfikuj, że `show dot1x interface detail` płynnie przenosi końcówki bez odcięcia ruchu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 11: junos-static-qnh-bfd-ecmp
  // =========================================================================
  regTopic(
    'juniper',
    'junos-static-qnh-bfd-ecmp',
    {
      title: 'Інженерія статичної маршрутизації: qualified-next-hop, BFD Liveness та Per-Packet ECMP балансування',
      designBrief: 'Проєктуйте active/backup перемикання статики через qualified-next-hop, привʼязуйте субсекундний BFD liveness для виявлення сірих відмов за L2 медіаконвертерами та вмикайте per-flow ECMP через експортну політику forwarding-table.',
      overview: 'Маршрутизатори Cisco IOS вмикають ECMP (equal-cost multipath) автоматично до 4 однакових маршрутів, натомість **Junos типово інсталює в таблицю пересилання PFE ЛИШЕ ОДИН активний next-hop** — навіть якщо `show route` показує кілька рівнозначних шляхів! Більше того, статичний маршрут лишається активним, доки вихідний Ethernet-порт тримає несучу Up, тож обрив темного волокна посеред каналу створює чорну діру без перевірки BFD (`bfd-liveness-detection`) чи RPM. Володіння `qualified-next-hop`, статичним BFD та `then load-balance per-packet` (що хешує per-flow!) є базовою вимогою до інженера Junos.',
      keyConcepts: [
        {
          term: 'qualified-next-hop для основних і резервних статичних шляхів',
          detail: 'У Junos запис двох `next-hop` під одним статичним маршрутом дає їм однаковий preference (`5`). Щоб зробити ISP-B резервом із нижчим пріоритетом, а ISP-A основним, вказуйте `next-hop <ISP-A>` (типовий preference 5) + `qualified-next-hop <ISP-B> preference 10` (або `metric 10` для симетричного вибору).'
        },
        {
          term: 'Виявлення живучості BFD на статичних маршрутах',
          detail: 'Додавання `bfd-liveness-detection` безпосередньо під `routing-options static route <prefix>` запускає легкі UDP 3784/4784 BFD-імпульси до шлюзу next-hop (наприклад, `minimum-interval 100 multiplier 3` = детекція за 300мс). Якщо маршрутизатор ISP завис за L2 NID/комутатором при активному локальному порту, BFD падає й миттєво відкликає статичний маршрут.'
        },
        {
          term: 'Міф про Per-Packet ECMP (`load-balance per-packet` = Per-Flow!)',
          detail: 'Типово Junos хешує кілька рівнозначних шляхів до одного обраного маршруту при програмуванні FIB PFE (`show route forwarding-table`). Щоб записати ВСІ рівнозначні next-hop у групи ECMP на ASIC, застосуйте політику `forwarding-table export` із `then load-balance per-packet` — на сучасних ASIC Junos вона виконує **per-flow** хешування за 5-кортежем L3/L4 без перемішування пакетів!'
        },
        {
          term: 'resolve проти no-readvertise та discard/reject',
          detail: 'Застосовуйте `no-readvertise` на статичних маршрутах керування (`10.0.0.0/8` через OOB-шлюз), щоб вони ніколи не просочилися в OSPF/BGP. Використовуйте `discard` (тихий скид без навантаження CPU на ICMP) замість `reject` (генерує ICMP Unreachable на CPU RE) для blackhole/summary маршрутів.'
        }
      ],
      architectureDetails: [
        'Доказ роботи ECMP у FIB (`show route forwarding-table`): перегляд лише `show route` оманливий — `show route` виводить кілька шляхів BGP/OSPF (`#` та `*`), але `show route forwarding-table destination <prefix>` показує лише ОДИН `unicast` next-hop без закоміченого `routing-options forwarding-table export ECMP-HASH`! З активним ECMP у `forwarding-table` зʼявляється `ulst` (unilist) із вказівниками на кілька `ucst` next-hop.',
        'Налаштування хешу ECMP (`forwarding-options hash-key`): якщо весь трафік іде в одному GRE/VXLAN тунелі або несе симетричні L3-потоки, підсильте хешування 5-кортежу через `set forwarding-options hash-key family inet layer-3 layer-4` (та `family mpls` / `payload` на ядрах MX/QFX) проти поляризації потоків.',
        'Передумови та попередження про операційний ризик: перед додаванням `bfd-liveness-detection` до статичного маршруту в бік партнера чи ISP переконайтеся, що віддалений пір явно підтримує й увімкнув BFD із сумісними таймерами (`100ms x 3`) ТА що ваш фільтр на `lo0.0`/інтерфейсі дозволяє UDP 3784/4784! Увімкнення BFD до піра без BFD залишає статичний маршрут назавжди **вимкненим** (вилученим із `inet.0`).',
        'Детермінований відкат: готуйте `forwarding-table export` чи статичний `bfd-liveness-detection` у `configure private`, перевірте через `commit confirmed 3`, упевніться в `show bfd session` (`Up`) та `show route forwarding-table` (`ulst`) і виконайте `rollback 1` + `commit`, якщо BFD не встановлюється.'
      ],
      cliTitles: [
        'Статичний Primary/Backup через qualified-next-hop + відстеження Static BFD',
        'Увімкнення Per-Flow ECMP у Forwarding Table та перевірка Unilist Next-Hops'
      ],
      expected: 'Simulated evidence: `show route forwarding-table destination 172.16.0.0/16` переходить з одиничного `ucst` запису до списку ECMP `ulst`, що посилається на обидва `ge-0/0/0.0` і `ge-0/0/1.0`; `show bfd session` показує `State: Up` для `192.0.2.1` (`Detect time: 0.300`).',
      troubleshooting: [
        {
          symptom: 'У `show route` є два однакові маршрути BGP/OSPF, але `show interfaces xe-0/0/1` несе 0% трафіку, тоді як `xe-0/0/0` заповнений на 100%',
          causes: [
            'Типовий експорт у таблицю пересилання Junos програмує в PFE FIB лише ОДИН вибраний next-hop, бо бракує політики `then load-balance per-packet`.'
          ],
          resolution: [
            'Перевірте кількість next-hop у FIB командою `show route forwarding-table destination <prefix>`.',
            'Створіть `policy-statement ECMP-POLICY then load-balance per-packet`, застосуйте під `routing-options forwarding-table export` і перевірте появу `ulst` у FIB.'
          ]
        },
        {
          symptom: 'Статичний маршрут за замовчуванням із `bfd-liveness-detection` повністю зникає із `show route`, хоча інтерфейс ISP `ge-0/0/0.0` є `Up/Up` і ping проходить',
          causes: [
            'Шлюз ISP не налаштував BFD на своєму інтерфейсі або вхідний firewall-фільтр `lo0.0` заблокував зворотні пакети BFD UDP 3784/4784.'
          ],
          resolution: [
            'Перевірте `show bfd session` (`State: Down` / `Init`) і лічильники `show firewall filter PROTECT-RE`.',
            'Дозвольте порти UDP `3784` і `4784` на `lo0.0`, підтвердьте активацію BFD у партнера (або тимчасово деактивуйте `bfd-liveness-detection`, перейшовши на `rpm` probe + event-script, якщо партнер не підтримує BFD).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому маршрутизатор Junos із 4 рівнозначними маршрутами OSPF або BGP типово пересилає трафік лише через ОДИН інтерфейс і як це виправити без порушення порядку пакетів?',
          a: 'На відміну від Cisco IOS, Junos типово обирає один активний next-hop для кожного префікса під час програмування FIB PFE. Застосування політики з `then load-balance per-packet` у `routing-options forwarding-table export` змушує RE запрограмувати всі рівнозначні шляхи (`ulst` unilist) у PFE — і попри стару назву `per-packet`, сучасні ASIC Junos хешують суворо **per-flow** за L3/L4-кортежами, зберігаючи порядок пакетів.'
        },
        {
          q: 'Чому при налаштуванні основного та резервного статичних маршрутів у Junos слід використовувати `qualified-next-hop`, а не два окремі `next-hop` під одним префіксом?',
          a: 'Два звичайні рядки `next-hop` під одним статичним маршрутом мають однаковий preference (`5`) та утворюють рівнозначні записи (спричиняючи ECMP або довільний вибір одного шляху). `qualified-next-hop` дозволяє задавати окремі параметри на кожен шлюз — наприклад `preference 20` або власні таймери BFD — щоб один ISP гарантовано був основним, а резервний активувався лише після відкликання основного.'
        }
      ],
      labExercise: {
        title: 'Перевірка ECMP Unilist у FIB і лабораторна з перемикання Static BFD',
        objectives: [
          'Порівняти `show route forwarding-table` до та після `load-balance per-packet`.',
          'Перевірити субсекундний статичний failover із `qualified-next-hop` + BFD.'
        ],
        steps: [
          'Підніміть два рівнозначні шляхи OSPF/static до `172.16.0.0/16` і переконайтеся, що `show route forwarding-table destination 172.16.0.0/16` показує лише один `ucst` next-hop.',
          'Закомітьте `forwarding-table export ECMP-POLICY` і перевірте появу `ulst` із двома `ucst` гілками.',
          'Налаштуйте основний статичний маршрут із BFD (`100ms x 3`) і `qualified-next-hop ... preference 20`; заблокуйте BFD на основному пірі й зафіксуйте миттєвий перехід на резервний шлях.'
        ]
      }
    },
    {
      title: 'Inżynieria routingu statycznego: qualified-next-hop, BFD Liveness i balansowanie Per-Packet ECMP',
      designBrief: 'Projektuj przełączanie statyczne active/backup przez qualified-next-hop, dołączaj subsekundowe BFD liveness do wykrywania cichych awarii za konwerterami L2 i włączaj per-flow ECMP polityką eksportu forwarding-table.',
      overview: 'Routery Cisco IOS włączają ECMP (equal-cost multipath) automatycznie nawet dla 4 jednakowych tras, podczas gdy **Junos domyślnie instaluje w tablicy przekazywania PFE WYŁĄCZNIE JEDEN aktywny next-hop** — nawet jeśli `show route` wyświetla wiele ścieżek o równym koszcie! Ponadto trasa statyczna pozostaje aktywna dopóki port Ethernet utrzymuje nośną Up, przez co przerwanie ciemnego włókna w połowie łącza tworzy czarną dziurę bez kontroli BFD (`bfd-liveness-detection`) lub RPM. Opanowanie `qualified-next-hop`, statycznego BFD oraz `then load-balance per-packet` (działającego per-flow!) jest niezbędne dla każdego inżyniera Junos.',
      keyConcepts: [
        {
          term: 'qualified-next-hop dla tras statycznych Primary / Backup',
          detail: 'W Junos wpisanie dwóch `next-hop` pod jedną trasą statyczną nadaje im identyczne preference (`5`). Aby ISP-B był zapasem o niższym priorytecie przy zachowaniu ISP-A jako podstawowego, użyj `next-hop <ISP-A>` (domyślne preference 5) + `qualified-next-hop <ISP-B> preference 10` (lub `metric 10` dla symetrycznego rozstrzygania).'
        },
        {
          term: 'Wykrywanie żywotności BFD na trasach statycznych',
          detail: 'Dodanie `bfd-liveness-detection` bezpośrednio pod `routing-options static route <prefix>` uruchamia lekkie pulsy UDP 3784/4784 BFD do bramy next-hop (np. `minimum-interval 100 multiplier 3` = detekcja 300ms). Gdy router ISP zawiesi się za przełącznikiem L2 NID mimo świecącego portu lokalnego, BFD wygasa i natychmiast wycofuje trasę statyczną.'
        },
        {
          term: 'Mit Per-Packet ECMP (`load-balance per-packet` = Per-Flow!)',
          detail: 'Domyślnie Junos redukuje równoważne ścieżki do jednej wybranej trasy podczas programowania PFE FIB (`show route forwarding-table`). Aby zapisać WSZYSTKIE równoważne next-hopy w grupach ECMP układu ASIC, nałóż politykę `forwarding-table export` zawierającą `then load-balance per-packet` — w nowoczesnych ASIC Junos realizuje ona haszowanie **per-flow** (5-krotka L3/L4) bez zmiany kolejności pakietów!'
        },
        {
          term: 'resolve vs no-readvertise oraz discard/reject',
          detail: 'Stosuj `no-readvertise` na statycznych trasach zarządzania (`10.0.0.0/8` przez bramę OOB), by nigdy przypadkowo nie wyciekły do OSPF/BGP. Używaj `discard` (ciche odrzucenie bez obciążania CPU przez ICMP) zamiast `reject` (generuje ICMP Unreachable na CPU RE) dla tras blackhole/summary.'
        }
      ],
      architectureDetails: [
        'Dowód ECMP w FIB (`show route forwarding-table`): patrzenie wyłącznie na `show route` bywa złudne — `show route` listuje wiele ścieżek BGP/OSPF (`#` vs `*`), lecz `show route forwarding-table destination <prefix>` pokaże tylko JEDEN `unicast` next-hop bez zatwierdzonej polityki `routing-options forwarding-table export ECMP-HASH`! Z aktywnym ECMP w `forwarding-table` pojawia się obiekt `ulst` (unilist) wskazujący na wiele `ucst` next-hopów.',
        'Dostrajanie hasza ECMP (`forwarding-options hash-key`): jeśli cały ruch trafia jednym tunelem GRE/VXLAN lub ma symetryczne przepływy L3, rozszerz haszowanie 5-krotki poleceniem `set forwarding-options hash-key family inet layer-3 layer-4` (oraz `family mpls` / `payload` na rdzeniach MX/QFX), przeciwdziałając polaryzacji.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed przypięciem `bfd-liveness-detection` do trasy statycznej w stronę partnera lub ISP upewnij się, że zdalny router jawnie obsługuje i włączył BFD o zgodnych timerach (`100ms x 3`) ORAZ że twój filtr na `lo0.0`/interfejsie przepuszcza UDP 3784/4784! Włączenie BFD wobec sąsiada bez BFD pozostawia trasę statyczną trwale **nieaktywną** (wycofaną z `inet.0`).',
        'Deterministyczny rollback: przygotuj `forwarding-table export` lub statyczne `bfd-liveness-detection` w `configure private`, sprawdź z `commit confirmed 3`, zweryfikuj `show bfd session` (`Up`) oraz `show route forwarding-table` (`ulst`) i natychmiast wycofaj przez `rollback 1` + `commit`, jeśli BFD nie wstaje.'
      ],
      cliTitles: [
        'Statyczny Primary/Backup przez qualified-next-hop + śledzenie Static BFD',
        'Włączenie Per-Flow ECMP w Forwarding Table i weryfikacja Unilist Next-Hops'
      ],
      expected: 'Simulated evidence: `show route forwarding-table destination 172.16.0.0/16` przechodzi z pojedynczego wpisu `ucst` do listy ECMP `ulst` wskazującej na oba interfejsy `ge-0/0/0.0` oraz `ge-0/0/1.0`; `show bfd session` raportuje `State: Up` dla `192.0.2.1` (`Detect time: 0.300`).',
      troubleshooting: [
        {
          symptom: 'Dwie identyczne ścieżki BGP/OSPF widnieją w `show route`, lecz `show interfaces xe-0/0/1` przenosi 0% ruchu, podczas gdy `xe-0/0/0` wysyca się w 100%',
          causes: [
            'Domyślny eksport tablicy przekazywania Junos instaluje w PFE FIB tylko JEDEN wybrany next-hop z powodu braku polityki `then load-balance per-packet`.'
          ],
          resolution: [
            'Sprawdź liczbę next-hopów w FIB poleceniem `show route forwarding-table destination <prefix>`.',
            'Utwórz `policy-statement ECMP-POLICY then load-balance per-packet`, podepnij pod `routing-options forwarding-table export` i zweryfikuj instalację `ulst` w FIB.'
          ]
        },
        {
          symptom: 'Statyczna trasa domyślna z `bfd-liveness-detection` znika całkowicie z `show route`, mimo że interfejs ISP `ge-0/0/0.0` jest `Up/Up` i ping działa',
          causes: [
            'Brama ISP nie ma włączonego BFD na swoim interfejsie lub wejściowy filtr firewall na `lo0.0` odrzucił zwrotne pakiety BFD UDP 3784/4784.'
          ],
          resolution: [
            'Sprawdź `show bfd session` (`State: Down` / `Init`) oraz liczniki `show firewall filter PROTECT-RE`.',
            'Przepuść porty UDP `3784` i `4784` na `lo0.0`, potwierdź aktywację BFD u partnera (albo tymczasowo dezaktywuj `bfd-liveness-detection`, przechodząc na sondę `rpm` + skrypt zdarzeń przy braku wsparcia po drugiej stronie).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego router Junos z 4 równokosztowymi trasami OSPF lub BGP wysyła ruch domyślnie tylko JEDNYM interfejsem i jak to naprawić bez zmiany kolejności pakietów?',
          a: 'W przeciwieństwie do Cisco IOS, Junos domyślnie wybiera jeden aktywny next-hop na prefiks przy programowaniu FIB w PFE. Nałożenie polityki z `then load-balance per-packet` pod `routing-options forwarding-table export` nakazuje RE zaprogramowanie wszystkich równoważnych ścieżek (`ulst` unilist) w PFE — a mimo historycznej nazwy `per-packet` nowoczesne układy ASIC Junos haszują ściśle **per-flow** po nagłówkach L3/L4, zachowując kolejność pakietów.'
        },
        {
          q: 'Dlaczego przy konfiguracji głównej i zapasowej trasy statycznej w Junos należy używać `qualified-next-hop` zamiast dwóch osobnych wpisów `next-hop` pod jednym prefiksem?',
          a: 'Dwie standardowe linie `next-hop` pod jedną trasą statyczną współdzielą identyczne preference (`5`) i tworzą wpisy równokosztowe (powodując ECMP lub arbitralny wybór jednej ścieżki). `qualified-next-hop` pozwala przypisać osobne atrybuty per next-hop — jak `preference 20` czy odrębne timery BFD — dzięki czemu jeden ISP pozostaje podstawowy, a zapasowy aktywuje się deterministycznie dopiero po wycofaniu pierwszego.'
        }
      ],
      labExercise: {
        title: 'Weryfikacja ECMP Unilist w FIB i laboratorium przełączania Static BFD',
        objectives: [
          'Porównać `show route forwarding-table` przed i po użyciu `load-balance per-packet`.',
          'Przetestować subsekundowe przełączanie statyczne przez `qualified-next-hop` + BFD.'
        ],
        steps: [
          'Zestaw dwie równoważne ścieżki OSPF/static do `172.16.0.0/16` i potwierdź, że `show route forwarding-table destination 172.16.0.0/16` pokazuje wyłącznie jeden `ucst` next-hop.',
          'Zatwierdź `forwarding-table export ECMP-POLICY` i sprawdź pojawienie się `ulst` z dwoma wpisami `ucst`.',
          'Skonfiguruj główną trasę statyczną z BFD (`100ms x 3`) oraz `qualified-next-hop ... preference 20`; zablokuj BFD na głównym sąsiedzie i potwierdź natychmiastowe przejście na ścieżkę zapasową.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 12: junos-ospf-ospfv3-deep-dive
  // =========================================================================
  regTopic(
    'juniper',
    'junos-ospf-ospfv3-deep-dive',
    {
      title: 'OSPF і OSPFv3 у Junos: reference-bandwidth, політика експорту проти network, NSSA та налагодження сусідства',
      designBrief: 'Позбудьтеся звичок Cisco network-statement при розгортанні Junos OSPF/OSPFv3, масштабуйте reference-bandwidth для 100G/400G фабрик, застосовуйте point-to-point без DR та діагностуйте зависання в ExStart/NSSA.',
      overview: 'Інженери Cisco при переході на Junos OSPF одразу шукають `router ospf 1` і `network 10.0.0.0 0.0.0.255 area 0` — у Junos немає жодного з них! Натомість Junos привʼязує інтерфейси явно в `[edit protocols ospf area 0.0.0.0 interface <ifl>]` (і `ospf3` для IPv6 або `ospf3 realm ipv4-unicast` для мульти-AF), а зовнішня редистрибуція відбувається виключно через `export <policy-statement>` (LSA `Type 5` / `Type 7` ASBR). Разом з архаїчним типовим reference-bandwidth `100 Mbps` (`100m`!), явним `interface-type p2p` та пасивним `lo0.0` грамотне проєктування OSPF/OSPFv3 запобігає катастрофам із рівними метриками на 10G/100G каналах.',
      keyConcepts: [
        {
          term: 'Привʼязка інтерфейсів і відсутність команд `network`',
          detail: 'Junos вмикає OSPF на інтерфейсі, перелічуючи його логічний юніт (`ge-0/0/1.0`, `lo0.0 passive`) безпосередньо під `[edit protocols ospf area <id>]`. Wildcard-масок IP тут немає, що значно знижує ризик випадкового запуску OSPF на клієнтських портах.'
        },
        {
          term: 'Катастрофа типового `reference-bandwidth` (`100m`) і виправлення на `100g`/`1t`',
          detail: 'Типово Junos OSPF використовує reference-bandwidth `100 Mbps` (`10^8`), надаючи лінкам 1G, 10G, 25G, 100G і 400G однакову вартість `1`! Завжди задавайте `set protocols ospf reference-bandwidth 100g` (або `1000g`/`1t` у 400G-ядрах) ідентично на всіх маршрутизаторах IGP-домену, щоб 10G мав вартість `10`, а 100G — `1`.'
        },
        {
          term: 'Політика зовнішнього експорту OSPF (`export`) проти пасток Import',
          detail: 'Імпорт маршрутів у OSPF заборонений (бази link-state в області мусять лишатися однаковими — `import` лише фільтрує Type-3/Type-5 від потрапляння до локального RIB `inet.0`, а НЕ з LSDB!). Зовнішня інʼєкція виконується через `protocols ospf export <POL>` (`from protocol static/direct/bgp`), породжуючи LSA Type-5 (або Type-7 у NSSA).'
        },
        {
          term: 'OSPFv3 (`protocols ospf3`) і P2P/ненумеровані лінки',
          detail: 'OSPFv3 використовує link-local IPv6 адреси (`fe80::`) на інтерфейсах `family inet6` (і вимагає явного 32-бітного `routing-options router-id`!). Вмикайте `interface-type p2p` на транзитних лінках, щоб прибрати зайві вибори DR/BDR та 2-секундні таймери очікування.'
        }
      ],
      architectureDetails: [
        'Чому політика `import` в OSPF створює чорні діри при невірному вживанні: оскільки маршрутизатори області зобовʼязані мати ідентичну LSDB, Junos не дозволяє блокувати intra-area LSA через `import` — політика `import` зупиняє лише Type-5 external (або Type-3 на ABR) від запису до локального RIB (`inet.0`). Локальне блокування префікса, через який сусіди й далі маршрутизують на вас, утворює петлі; фільтруйте на ASBR `export` або ABR `area-range`.',
        'Невідповідність MTU та пастки ExStart між вендорами: Cisco IOS типово має `1500`, тоді як транзитні jumbo-лінки Junos часто несуть IP MTU `9192` або `9216` (`9216 - 14 = 9202` чи `9000`). Якщо один бік має `1500`, а інший `9000`, OSPF застрягне в `ExStart`/`Exchange` назавжди (в Junos НЕМАЄ команди `mtu-ignore` — треба вирівнювати MTU по-справжньому!).',
        'Передумови та попередження про операційний ризик: ніколи не змінюйте `reference-bandwidth` на одному робочому маршрутизаторі вдень без планового розгортання по всьому домену; неузгоджений `reference-bandwidth` перекошує асиметричні метрики між 1G/10G/100G. Також обовʼязково зафіксуйте `router-id` до IPv4 `lo0.0` перед запуском `ospf3` на суто IPv6-вузлах.',
        'Детермінований відкат: готуйте зміни областей OSPF/OSPFv3, `reference-bandwidth` чи `export` у `configure private` + `commit confirmed 5`, контролюйте `show ospf neighbor` (`Full`), `show ospf3 neighbor` і `show ospf database`, а в разі збою повертайтесь через `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Продакшн Multi-Area OSPF & OSPFv3 із 1T Reference Bandwidth та NSSA',
        'Налагодження сусідства OSPF, Traceoptions і безпечне очищення'
      ],
      expected: 'Simulated evidence: `show ospf neighbor extensive` і `show ospf3 neighbor` звітують стан `Full` на `ae0.0` (`Interface type: P2P`), де 100G-лінки обчислюють вартість `10` (`1T / 100G`), а резервні 10G — `100`, гарантуючи детермінований вибір основного шляху.',
      troubleshooting: [
        {
          symptom: 'Сусідство Junos-to-Cisco OSPF нескінченно коливається між `ExStart` і `Down`, хоча ping на 1400 байтів проходить',
          causes: [
            'Невідповідність L3 IP MTU між Cisco (`ip mtu 1500` або стандартний) і Juniper (`mtu 9000` / `9192`). На відміну від Cisco `ip ospf mtu-ignore`, Junos суворо перевіряє збіг MTU в DBD.'
          ],
          resolution: [
            'Порівняйте `show ospf interface ae0.0` (`MTU`) із сусідом Cisco `show ip ospf interface` (`MTU`).',
            'Протестуйте наскрізний DF-ping на цільовому MTU (`ping <peer> size 8972 do-not-fragment`) та вирівняйте `interfaces <if> mtu` (або `family inet mtu`) однаково на обох кінцях.'
          ]
        },
        {
          symptom: 'OSPFv3 не стартує або не піднімає сусідів після commit із помилкою `No router-id configured`',
          causes: [
            'Маршрутизатор має лише IPv6-інтерфейси, включно з `lo0.0`, тому Junos не зміг автоматично вивести 32-бітний OSPF Router ID.'
          ],
          resolution: [
            'Явно задайте 32-бітний `set routing-options router-id <ipv4-format-id>` (напр., `10.255.0.11`) і виконайте commit.',
            'Переконайтеся, що `show ospf3 overview` показує активний Router ID, а сусіди переходять у `Full`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Junos принципово не має опції `ip ospf mtu-ignore`, як Cisco IOS-XE, та як правильно вирішити зависання OSPF у `ExStart`?',
          a: 'Juniper суворо дотримується перевірки MTU у DBD за RFC 2328, бо дозвіл стану `Full` при різних MTU призводить до тихої фрагментації та чорних дір для великих пакетів даних. Щоб виправити `ExStart`, звірте MTU у `show ospf interface` на обох вузлах, перевірте `ping <peer> size <mtu-28> do-not-fragment` і вирівняйте `mtu` однаково на обох інтерфейсах.'
        },
        {
          q: 'Що ламається, якщо залишити Junos OSPF `reference-bandwidth` на типовому значенні у кампусі/ЦОД із лінками 1G, 10G та 100G?',
          a: 'Junos типово задає `reference-bandwidth` на `100 Mbps`, через що кожен канал 1G, 10G, 25G і 100G отримує однакову мінімальну вартість `1`. У результаті OSPF балансує або пускає трафік 1G-резервом нарівні зі 100G-магістраллю. Налаштування `reference-bandwidth 1000g` (`1t`) на всіх маршрутизаторах домену зберігає реальну різницю пропускної здатності.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з OSPF/OSPFv3 Reference-Bandwidth і діагностики MTU в ExStart',
        objectives: [
          'Перевірити диференціацію вартості `reference-bandwidth 1t` між симульованими лінками 10G/100G.',
          'Спровокувати й діагностувати збій `ExStart` через MTU за допомогою `ospf traceoptions`.'
        ],
        steps: [
          'Підніміть двостековий OSPF та OSPFv3 на `ae0.0` (`interface-type p2p`, `router-id 10.255.0.11`) і перевірте стан `Full`.',
          'Зменште `family inet mtu` до `1500` з одного боку, лишивши `4000` на сусіді; проаналізуйте `show ospf neighbor` (`ExStart`) та логи `ospf traceoptions`.',
          'Поверніть узгоджений MTU, видаліть `traceoptions` і переконайтеся, що `show ospf route` відображає пропорційні швидкості метрики.'
        ]
      }
    },
    {
      title: 'OSPF i OSPFv3 w Junos: reference-bandwidth, polityka eksportu vs komenda network, NSSA i debugowanie sąsiedztwa',
      designBrief: 'Odrzuć nawyki Cisco network-statement podczas wdrażania Junos OSPF/OSPFv3, skaluj reference-bandwidth dla sieci 100G/400G, wymuszaj point-to-point bez DR i diagnozuj blokady ExStart/NSSA.',
      overview: 'Inżynierowie Cisco przechodzący na Junos OSPF od razu szukają `router ospf 1` oraz `network 10.0.0.0 0.0.0.255 area 0` — w Junos nie istnieje żadna z nich! Zamiast tego Junos przypisuje interfejsy jawnie w `[edit protocols ospf area 0.0.0.0 interface <ifl>]` (i `ospf3` dla IPv6 lub `ospf3 realm ipv4-unicast` dla multi-AF), a redystrybucja zewnętrzna odbywa się wyłącznie przez `export <policy-statement>` (LSA `Type 5` / `Type 7` ASBR). W połączeniu z archaiczną domyślną wartością `100 Mbps` dla reference-bandwidth (`100m`!), jawnym `interface-type p2p` i pasywnym `lo0.0` rzetelna konfiguracja OSPF/OSPFv3 zapobiega katastrofom równokosztowym na łączach 10G/100G.',
      keyConcepts: [
        {
          term: 'Wiązanie interfejsów i brak poleceń `network`',
          detail: 'Junos uruchamia OSPF na interfejsie poprzez wpisanie jego jednostki logicznej (`ge-0/0/1.0`, `lo0.0 passive`) bezpośrednio pod `[edit protocols ospf area <id>]`. Dopasowanie maską wildcard nie istnieje, co chroni przed przypadkowym włączeniem OSPF na portach klienckich.'
        },
        {
          term: 'Katastrofa domyślnego `reference-bandwidth` (`100m`) i naprawa przez `100g`/`1t`',
          detail: 'Domyślnie Junos OSPF przyjmuje reference-bandwidth `100 Mbps` (`10^8`), nadając łączom 1G, 10G, 25G, 100G i 400G identyczny koszt `1`! Zawsze ustawiaj `set protocols ospf reference-bandwidth 100g` (lub `1000g`/`1t` w rdzeniach 400G) jednakowo na każdym routerze domeny IGP, by 10G miało koszt `10`, a 100G koszt `1`.'
        },
        {
          term: 'Polityka zewnętrznego eksportu OSPF (`export`) vs pułapki Import',
          detail: 'Import tras do OSPF jest zabroniony (bazy link-state w obszarze muszą pozostać identyczne — `import` filtruje jedynie trasy Type-3/Type-5 przed wpisaniem do lokalnego RIB `inet.0`, NIE z LSDB!). Wstrzykiwanie zewnętrzne używa `protocols ospf export <POL>` (`from protocol static/direct/bgp`), generując LSA Type-5 (lub Type-7 w NSSA).'
        },
        {
          term: 'OSPFv3 (`protocols ospf3`) oraz łącza P2P/nienumerowane',
          detail: 'OSPFv3 wykorzystuje adresy link-local IPv6 (`fe80::`) na interfejsach `family inet6` (wymagając jawnego 32-bitowego `routing-options router-id`!). Ustawiaj `interface-type p2p` na łączach tranzytowych, aby wyeliminować zbędne elekcje DR/BDR i 2-sekundowe opóźnienia startowe.'
        }
      ],
      architectureDetails: [
        'Dlaczego błędne użycie polityki `import` w OSPF tworzy czarne dziury: ponieważ routery w obszarze muszą utrzymywać identyczną LSDB, Junos nie pozwala blokować intra-area LSA przez `import` — polityka `import` powstrzymuje tylko zewnętrzne Type-5 (lub międzyobszarowe Type-3 na ABR) przed wejściem do lokalnego RIB (`inet.0`). Lokalne zablokowanie prefiksu, przez który sąsiedzi nadal kierują ruch na twój router, tworzy pętle; filtruj na ASBR `export` lub ABR `area-range`.',
        'Niezgodność MTU i pułapki ExStart między dostawcami: Cisco IOS domyślnie używa `1500`, natomiast łącza tranzytowe jumbo w Junos często mają IP MTU `9192` lub `9216` (`9216 - 14 = 9202` albo `9000`). Gdy jedna strona ma `1500`, a druga `9000`, OSPF blokuje się na stałe w stanie `ExStart`/`Exchange` (Junos NIE ma opcji `mtu-ignore` — trzeba naprawić MTU po obu stronach!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zmieniaj `reference-bandwidth` na pojedynczym routerze produkcyjnym w ciągu dnia bez zaplanowanego wdrożenia w całej domenie; niezgodny `reference-bandwidth` wypacza asymetryczne koszty między łączami 1G/10G/100G. Upewnij się też, że `router-id` jest ręcznie przypięty do IPv4 `lo0.0` przed startem `ospf3` na routerach wyłącznie IPv6.',
        'Deterministyczny rollback: zmiany obszarów OSPF/OSPFv3, `reference-bandwidth` lub `export` przygotuj w `configure private` + `commit confirmed 5`, obserwuj `show ospf neighbor` (`Full`), `show ospf3 neighbor` i `show ospf database`, a w razie problemu wróć przez `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Produkcyjny Multi-Area OSPF & OSPFv3 z 1T Reference Bandwidth i NSSA',
        'Diagnostyka sąsiedztwa OSPF, Traceoptions i bezpieczne czyszczenie'
      ],
      expected: 'Simulated evidence: `show ospf neighbor extensive` oraz `show ospf3 neighbor` raportują stan `Full` na `ae0.0` (`Interface type: P2P`), gdzie łącza `100G` wyliczają koszt `10` (`1T / 100G`), a zapasowe `10G` koszt `100`, gwarantując deterministyczny wybór ścieżki głównej.',
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo Junos-do-Cisco OSPF oscyluje bez końca między `ExStart` a `Down`, podczas gdy ping dla 1400 bajtów działa',
          causes: [
            'Niezgodność L3 IP MTU pomiędzy Cisco (`ip mtu 1500` lub domyślnie) a Juniperem (`mtu 9000` / `9192`). W odróżnieniu od Cisco `ip ospf mtu-ignore` Junos rygorystycznie egzekwuje zgodność MTU w DBD.'
          ],
          resolution: [
            'Porównaj `show ospf interface ae0.0` (`MTU`) z sąsiadem Cisco `show ip ospf interface` (`MTU`).',
            'Przetestuj ping DF dla docelowego MTU (`ping <peer> size 8972 do-not-fragment`) i wyrównaj `interfaces <if> mtu` (lub `family inet mtu`) identycznie po obu stronach.'
          ]
        },
        {
          symptom: 'OSPFv3 nie uruchamia się ani nie nawiązuje sąsiedztwa po commicie z błędem `No router-id configured`',
          causes: [
            'Router posiada wyłącznie łącza i loopback `lo0.0` w IPv6, więc Junos nie ma skąd wygenerować 32-bitowego OSPF Router ID.'
          ],
          resolution: [
            'Skonfiguruj jawnie 32-bitowy `set routing-options router-id <ipv4-format-id>` (np. `10.255.0.11`) i zatwierdź zmianę.',
            'Sprawdź, czy `show ospf3 overview` wyświetla aktywny Router ID i sąsiedzi osiągają stan `Full`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Junos odmawia udostępnienia opcji `ip ospf mtu-ignore` znanej z Cisco IOS-XE i jak rozwiązać blokadę OSPF w `ExStart`?',
          a: 'Juniper rygorystycznie przestrzega dopasowania MTU w pakietach DBD wg RFC 2328, ponieważ dopuszczenie sesji `Full` przy różnych MTU prowadzi do cichej fragmentacji i gubienia dużych pakietów danych. Aby naprawić `ExStart`, porównaj MTU w `show ospf interface` na obu routerach, zweryfikuj przez `ping <peer> size <mtu-28> do-not-fragment` i wyrównaj `mtu` identycznie na obu interfejsach.'
        },
        {
          q: 'Co psuje się w kampusie/DC z mieszanymi łączami 1G, 10G i 100G, jeśli pozostawisz `reference-bandwidth` OSPF w Junos na wartości domyślnej?',
          a: 'Junos domyślnie przyjmuje `reference-bandwidth` na poziomie `100 Mbps`, przez co każde łącze 1G, 10G, 25G i 100G otrzymuje ten sam minimalny koszt `1`. W efekcie OSPF rozkłada ruch równokosztowo lub wybiera zapasowe 1G obok głównego łącza 100G. Ustawienie `reference-bandwidth 1000g` (`1t`) w całej domenie zachowuje właściwe proporcje przepustowości.'
        }
      ],
      labExercise: {
        title: 'Laboratorium OSPF/OSPFv3 Reference-Bandwidth i diagnostyki MTU w ExStart',
        objectives: [
          'Zweryfikować zróżnicowanie kosztów `reference-bandwidth 1t` dla symulowanych łączy 10G/100G.',
          'Wywołać i zdiagnozować błąd `ExStart` wynikający z MTU za pomocą `ospf traceoptions`.'
        ],
        steps: [
          'Uruchom dwustackowy OSPF i OSPFv3 na `ae0.0` (`interface-type p2p`, `router-id 10.255.0.11`) i potwierdź sąsiedztwa `Full`.',
          'Obniż `family inet mtu` do `1500` po jednej stronie przy pozostawieniu `4000` u sąsiada; przeanalizuj `show ospf neighbor` (`ExStart`) i logi `ospf traceoptions`.',
          'Przywróć zgodne MTU, usuń `traceoptions` i potwierdź w `show ospf route` prawidłowe metryki proporcjonalne do przepustowości.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 13: junos-isis-enterprise-engineering
  // =========================================================================
  regTopic(
    'juniper',
    'junos-isis-enterprise-engineering',
    {
      title: 'Інженерія IS-IS на Junos: адресація NET/NSAP, L1/L2, Wide-Metrics та біт Overload',
      designBrief: 'Будуйте бездоганні андерлеї IS-IS на Junos через family iso на lo0.0 і транзитних портах, налаштовуйте wide-metrics-only для метрик >63 та Segment Routing і використовуйте overload-bit для безшовного обслуговування.',
      overview: 'IS-IS став улюбленим андерлеєм IGP у сучасних корпоративних ядрах, магістралях провайдерів та фабриках Segment Routing (SR-MPLS / SRv6), оскільки передає IPv4 і IPv6 нативно в одному кадрі CLNS рівня 2 (без поверхні IP-спуфінгу!) і легко розширюється новими TLV. Проте в Junos IS-IS вимагає увімкнення `family iso` на КОЖНОМУ транзитному інтерфейсі ТА прописування Network Entity Title (`NET` / NSAP) під `interfaces lo0.0 family iso address` — на чому часто спотикаються інженери після OSPF.',
      keyConcepts: [
        {
          term: 'Адресація NET / NSAP та обовʼязкова привʼязка `family iso`',
          detail: 'Кожен транзитний інтерфейс у IS-IS МУСИТЬ мати `set interfaces <if> unit 0 family iso` поруч із `family inet`/`inet6`. Унікальна ідентичність маршрутизатора (`49.0001.0102.5500.0011.00`) прописується на `lo0.0 family iso address` (`49`=приватний AFI, `0001`=Area ID, `0102.5500.0011`=6-байтний System ID із доповненої нулями IPv4-адреси loopback `10.255.0.11`, `00`=NSEL).'
        },
        {
          term: 'Level 1 проти Level 2 і простота хребта з `level 1 disable`',
          detail: 'Типово Junos вмикає І Level 1, І Level 2 на кожному інтерфейсі (`L1/L2`). У сучасних корпоративних/SP ядрах з єдиним пласким хребтом вимикайте Level 1 глобально (`set protocols isis level 1 disable`), щоб підтримувати одну чисту LSDB Level 2 без зайвого дублювання LSP L1/L2.'
        },
        {
          term: 'Обовʼязкова вимога `wide-metrics-only`',
          detail: 'Застарілі вузькі метрики IS-IS обмежують вартість інтерфейсу числом **63** (максимальний шлях 1023) — що ламає traffic engineering і TLV Segment Routing! Завжди задавайте `set protocols isis level 2 wide-metrics-only` (та `level 1 wide-metrics-only`, якщо L1 активний) однаково на кожному вузлі для масштабу метрик до 16,777,215 і повної підтримки TE/SR.'
        },
        {
          term: 'Плавне обслуговування з бітом IS-IS `overload`',
          detail: 'Встановлення `set protocols isis overload` (або `overload timeout 300` при завантаженні, щоб BGP зібрався ДО залучення транзитного трафіку!) піднімає OL-біт в LSP маршрутизатора: сусіди все одно бачать його `lo0.0` і локальні підмережі, але негайно обходять його для всього *транзитного* трафіку.'
        }
      ],
      architectureDetails: [
        'Чому IS-IS переважає OSPF для двостекових та Segment Routing андерлеїв: IS-IS інкапсулюється прямо поверх рівня 2 (`0xFEFE` LLC) без IP-заголовків — це усуває ризики блокування IGP-привітань CoPP-фільтрами `lo0.0`! Ба більше, `protocols isis` нативно анонсує IPv4 + IPv6 + SR-MPLS SID в одному SPF-дереві (`single-topology` або `multi-topology`, якщо покриття лінків IPv4/IPv6 різне).',
        'Пастка доповнення MTU в IS-IS (`no-hello-padding` проти узгодженості MTU): типово IS-IS доповнює Hello PDU до повного MTU інтерфейсу (`1497` байтів або jumbo `9000`!), щоб одразу виявити розбіжність MTU. Якщо проміжний оператор ріже jumbo-кадри, Hello зникають мовчки, доки MTU не буде вирівняно (уникайте глобального `hello-padding disable` без діагностики).',
        'Передумови та попередження про операційний ризик: ніколи не змішуйте маршрутизатори `wide-metrics-only` зі старими вузлами лише на вузьких метриках в одному рівні без перехідного режиму — маршрутизатор із `wide-metrics-only` ігнорує вузькі TLV, створюючи тихі чорні діри! Також гарантуйте 100% унікальність 6-байтних System ID у всій мережі.',
        'Детермінований відкат: додайте `protocols isis overload timeout 600` до стандартного базового шаблону; готуйте правки метрик чи рівнів у `configure private` + `commit confirmed 5`, перевіряйте `show isis adjacency` (`Up`) та `show isis database` (біт `OL`) і відкочуйтесь через `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Продакшн Level-2-Only двостековий IS-IS андерлей ядра з Wide Metrics і BFD',
        'Безперервний дренаж обслуговування через біт Overload і перевірка IS-IS'
      ],
      expected: 'Simulated evidence: `show isis adjacency` звітує `ae0.0` у стані `Up` (`Level 2`, `Hold: 24s`); `show isis database extensive` показує TLV `Wide metric` (`IPv4` + `IPv6`) і підтверджує, що біт `Overload` перемикає транзитну досяжність без розриву локальних BGP-сесій на `lo0.0`.',
      troubleshooting: [
        {
          symptom: 'IS-IS налаштовано на `protocols isis interface ae0.0`, але `show isis adjacency` порожній і жоден пакет IS-IS не виходить із маршрутизатора',
          causes: [
            'Забули `set interfaces ae0 unit 0 family iso` на транзитному лінку АБО забули `set interfaces lo0 unit 0 family iso address 49.xxxx...` на loopback.'
          ],
          resolution: [
            'Перевірте `show isis interface` — за відсутності `family iso` інтерфейс узагалі не зʼявляється в списку.',
            'Додайте `family iso` на транзитний `ae0.0` і унікальну адресу NET на `lo0.0`, закомітьте та переконайтеся, що сусідство стає `Up`.'
          ]
        },
        {
          symptom: 'Сусідство IS-IS флапає або не переходить вище `Initializing` через L2-канал оператора, хоча малі пінги проходять',
          causes: [
            'Доповнені до повного розміру кадри Hello IS-IS (`~1497` або `9000` байтів) тихо відкидаються через занижений L2 MTU операторського Metro Ethernet каналу.'
          ],
          resolution: [
            'Перевірте канальний MTU через `ping <peer> size 1472 do-not-fragment` (або jumbo-розмір) і переконайтеся у збігу L2 MTU з обох кінців.',
            'Перегляньте `show isis statistics` щодо втрат Hello PDU та `show interfaces ae0 extensive` щодо фізичного MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в сучасних мережах Junos IS-IS обовʼязково вмикати `protocols isis level 2 wide-metrics-only` і що станеться, якщо один маршрутизатор це пропустить?',
          a: 'Класичні вузькі метрики IS-IS обмежені значенням `63` на інтерфейс, не здатні передавати TLV Segment Routing (SR-MPLS) чи Traffic Engineering та змушують лінки 10G/100G/400G мати однакові низькі вартості. Увімкнення `wide-metrics-only` розширює метрики до 24 біт (`16.7M`) і відкриває TE/SR TLV — але оскільки вузькі й широкі TLV не конвертуються між собою, пропуск цього параметра на одному маршрутизаторі спричиняє зникнення маршрутів до вирівнювання всіх сусідів.'
        },
        {
          q: 'Як налаштування `protocols isis overload timeout 300` підвищує доступність під час перезавантаження маршрутизатора ядра?',
          a: 'Після старту вузла IS-IS збирається за секунди, тоді як повна таблиця BGP сходиться 60–180 секунд. Без `overload timeout` сусіди миттєво спрямують транзитний трафік через щойно піднятий маршрутизатор до завершення заповнення `inet.0` від BGP, утворюючи чорну діру! `overload timeout 300` утримує біт IS-IS OL активним 5 хвилин (або до збіжності BGP), тримаючи транзит на здорових альтернативах.'
        }
      ],
      labExercise: {
        title: 'Лабораторія двостекового Level-2 IS-IS андерлею та обслуговування з Overload',
        objectives: [
          'Налаштувати NET-адресацію `family iso` та перевірити сусідства Level-2-only із `wide-metrics-only`.',
          'Безшовно дренувати транзитний трафік за допомогою `protocols isis overload` без втрати BGP на loopback.'
        ],
        steps: [
          'Налаштуйте унікальні NET `49.0001.<sysid>.00` на `lo0.0` у трикутнику з 3 вузлів (`R1-R2-R3`) та увімкніть `family iso` + `point-to-point` на транзитних портах.',
          'Вимкніть Level 1 (`level 1 disable`), увімкніть `level 2 wide-metrics-only` і перевірте `show isis adjacency` (`Up`) та `show isis route`.',
          'Застосуйте `set protocols isis overload` на `R2` і переконайтеся, що traceroute `R1 -> R3` миттєво йде напряму (`R1 -> R3`) без падіння BGP-сесій на `R2`.'
        ]
      }
    },
    {
      title: 'Inżynieria IS-IS w Junos: adresacja NET/NSAP, L1/L2, Wide-Metrics i bit Overload',
      designBrief: 'Wdrażaj stabilne underleye IS-IS na Junos konfigurując family iso na lo0.0 i portach tranzytowych, ustawiając wide-metrics-only dla kosztów >63 i Segment Routing oraz stosując overload-bit do bezuderzeniowego serwisu.',
      overview: 'IS-IS stał się preferowanym IGP underlayem w nowoczesnych rdzeniach korporacyjnych, sieciach operatorskich oraz fabricach Segment Routing (SR-MPLS / SRv6), ponieważ przenosi IPv4 i IPv6 natywnie w jednej ramce CLNS warstwy 2 (bez powierzchni ataku IP spoofing!) i łatwo przyjmuje nowe TLV. W Junos wymaga jednak włączenia `family iso` na KAŻDYM interfejsie tranzytowym ORAZ wpisania Network Entity Title (`NET` / NSAP) w `interfaces lo0.0 family iso address` — co bywa częstym potknięciem po migracji z OSPF.',
      keyConcepts: [
        {
          term: 'Adresacja NET / NSAP i obowiązkowe powiązanie `family iso`',
          detail: 'Każdy interfejs tranzytowy w IS-IS MUSI zawierać `set interfaces <if> unit 0 family iso` obok `family inet`/`inet6`. Unikalna tożsamość routera (`49.0001.0102.5500.0011.00`) trafia na `lo0.0 family iso address` (`49`=prywatny AFI, `0001`=Area ID, `0102.5500.0011`=6-bajtowy System ID z dopełnionego zerami IPv4 loopback `10.255.0.11`, `00`=NSEL).'
        },
        {
          term: 'Level 1 vs Level 2 oraz prostota szkieletu z `level 1 disable`',
          detail: 'Domyślnie Junos uruchamia ZARÓWNO Level 1, jak i Level 2 na każdym porcie (`L1/L2`). W nowoczesnych rdzeniach korporacyjnych/SP z pojedynczym płaskim szkieletem wyłączaj Level 1 globalnie (`set protocols isis level 1 disable`), aby utrzymywać jedną czystą bazę LSDB Level 2 bez duplikacji LSP L1/L2.'
        },
        {
          term: 'Obowiązkowe wymaganie `wide-metrics-only`',
          detail: 'Starsze wąskie metryki IS-IS ograniczają koszt portu do **63** (maks. ścieżka 1023) — blokując Traffic Engineering i TLV Segment Routing! Zawsze włączaj `set protocols isis level 2 wide-metrics-only` (oraz `level 1 wide-metrics-only` przy użyciu L1) identycznie na każdym węźle, skalując metryki do 16,777,215 z obsługą TE/SR.'
        },
        {
          term: 'Płynna konserwacja z bitem IS-IS `overload`',
          detail: 'Ustawienie `set protocols isis overload` (lub `overload timeout 300` przy rozruchu, aby BGP zdążyło zebrać trasy PRZED przyjęciem ruchu tranzytowego!) podnosi bit OL w LSP routera: sąsiedzi wciąż osiągają jego `lo0.0` oraz lokalne podsieci, lecz natychmiast omijają go dla całego ruchu *tranzytowego*.'
        }
      ],
      architectureDetails: [
        'Dlaczego IS-IS wygrywa z OSPF jako underlay dual-stack i Segment Routing: IS-IS enkapsuluje się bezpośrednio nad warstwą 2 (`0xFEFE` LLC) bez nagłówków IP — eliminując ryzyko zablokowania hello IGP przez filtry CoPP na `lo0.0`! Ponadto `protocols isis` natywnie rozgłasza IPv4 + IPv6 + SID SR-MPLS w jednym drzewie SPF (`single-topology` lub `multi-topology` przy różnych topologiach IPv4/IPv6).',
        'Pułapka dopełniania MTU w IS-IS (`no-hello-padding` vs spójność MTU): domyślnie IS-IS dopełnia ramki Hello PDU do pełnego MTU interfejsu (`1497` bajtów lub jumbo `9000`!), aby wcześnie wykryć różnice MTU. Jeśli pośrednie łącze operatorskie odrzuca ramki jumbo, pakiety Hello giną po cichu aż do wyrównania MTU (unikaj globalnego `hello-padding disable` bez analizy).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie mieszaj routerów z `wide-metrics-only` ze starszymi routerami obsługującymi tylko wąskie metryki na tym samym poziomie bez trybu przejściowego — węzeł `wide-metrics-only` ignoruje wąskie TLV, tworząc ciche czarne dziury! Zadbaj też o 100% unikalność 6-bajtowych System ID w całej sieci.',
        'Deterministyczny rollback: dodawaj `protocols isis overload timeout 600` jako standardowe utwardzenie; zmiany metryk lub poziomów przygotowuj w `configure private` + `commit confirmed 5`, weryfikuj `show isis adjacency` (`Up`) oraz `show isis database` (bit `OL`) i wycofuj przez `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Produkcyjny dwustackowy underlay rdzenia IS-IS Level-2-Only z Wide Metrics i BFD',
        'Bezuderzeniowy drenaż serwisowy przez bit Overload i weryfikacja IS-IS'
      ],
      expected: 'Simulated evidence: `show isis adjacency` raportuje `ae0.0` w stanie `Up` (`Level 2`, `Hold: 24s`); `show isis database extensive` wyświetla TLV `Wide metric` (`IPv4` + `IPv6`) i potwierdza, że bit `Overload` przełącza ścieżki tranzytowe bez przerywania lokalnych sesji BGP na `lo0.0`.',
      troubleshooting: [
        {
          symptom: 'IS-IS skonfigurowano na `protocols isis interface ae0.0`, lecz `show isis adjacency` zwraca pusty wynik i żadne pakiety IS-IS nie opuszczają routera',
          causes: [
            'Brak `set interfaces ae0 unit 0 family iso` na łączu tranzytowym LUB brak `set interfaces lo0 unit 0 family iso address 49.xxxx...` na loopbacku.'
          ],
          resolution: [
            'Sprawdź `show isis interface` — brak `family iso` sprawia, że interfejs w ogóle nie pojawia się na liście IS-IS.',
            'Dodaj `family iso` na tranzytowym `ae0.0` oraz unikalny adres NET na `lo0.0`, wykonaj commit i potwierdź stan `Up`.'
          ]
        },
        {
          symptom: 'Sąsiedztwo IS-IS flappuje lub nie przechodzi poza `Initializing` na łączu operatorskim L2, podczas gdy małe pingi przechodzą',
          causes: [
            'Dopełniane ramki Hello IS-IS (`~1497` lub `9000` bajtów) są po cichu odrzucane przez zaniżone MTU łącza Metro Ethernet L2.'
          ],
          resolution: [
            'Zweryfikuj MTU łącza poleceniem `ping <peer> size 1472 do-not-fragment` (lub dla jumbo MTU) i wyrównaj L2 MTU po obu stronach.',
            'Sprawdź `show isis statistics` pod kątem strat Hello PDU oraz `show interfaces ae0 extensive` pod kątem fizycznego MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `protocols isis level 2 wide-metrics-only` musi być włączone w nowoczesnych sieciach Junos IS-IS i co się stanie, jeśli jeden router je pominie?',
          a: 'Klasyczne wąskie metryki IS-IS kończą się na `63` na interfejs, nie obsługują TLV Segment Routing (SR-MPLS) ani Traffic Engineering i zmuszają łącza 10G/100G/400G do kolizji płaskich kosztów. Włączenie `wide-metrics-only` rozszerza metryki do 24 bitów (`16.7M`) i odblokowuje TLV TE/SR — lecz ponieważ wąskie i szerokie TLV nie przeliczają się nawzajem, pozostawienie jednego routera w trybie narrow powoduje brak tras do czasu wyrównania wszystkich sąsiadów.'
        },
        {
          q: 'W jaki sposób ustawienie `protocols isis overload timeout 300` poprawia dostępność podczas restartu routera rdzeniowego?',
          a: 'Po starcie routera IS-IS zbiega się w kilka sekund, natomiast pełna tablica BGP ładuje się 60–180 sekund. Bez `overload timeout` sąsiedzi natychmiast kierują ruch tranzytowy przez nowo uruchomiony węzeł zanim BGP zapełni `inet.0`, powodując czarne dziury! Ustawienie `overload timeout 300` podnosi bit OL w IS-IS na 5 minut (lub do zbieżności BGP), kierując tranzyt sprawnymi routerami zapasowymi aż do pełnej gotowości.'
        }
      ],
      labExercise: {
        title: 'Laboratorium dwustackowego underlayu IS-IS Level-2 i serwisu z bitem Overload',
        objectives: [
          'Skonfigurować adresację NET `family iso` i zweryfikować sąsiedztwa Level-2-only z `wide-metrics-only`.',
          'Bezuderzeniowo zdrenować ruch tranzytowy przez `protocols isis overload` bez zrywania sesji BGP na loopbacku.'
        ],
        steps: [
          'Skonfiguruj unikalne NET `49.0001.<sysid>.00` na `lo0.0` w trójkącie 3 węzłów (`R1-R2-R3`) oraz włącz `family iso` + `point-to-point` na portach tranzytowych.',
          'Wyłącz Level 1 (`level 1 disable`), włącz `level 2 wide-metrics-only` i potwierdź `show isis adjacency` (`Up`) oraz `show isis route`.',
          'Zastosuj `set protocols isis overload` na `R2` i sprawdź, czy traceroute `R1 -> R3` natychmiast przełącza się bezpośrednio (`R1 -> R3`) bez zrywania sesji BGP na `R2`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 14: junos-bgp-policies-rr-tshoot
  // =========================================================================
  regTopic(
    'juniper',
    'junos-bgp-policies-rr-tshoot',
    {
      title: 'Обчислення Policy-Statement у BGP, Prefix-Lists, Communities, Route Reflection і траблшутинг',
      designBrief: 'Будуйте безпетльові ланцюжки політик Junos BGP, опануйте різницю prefix-list проти route-filter, проєктуйте Route Reflector (cluster-id, no-nexthop-change, add-path) та діагностуйте приховані й відхилені маршрути.',
      overview: 'Junos BGP високо цінують у провайдерських мережах за детерміноване ланцюжкування політик (`export [ P1 P2 ]`), вбудовану симуляцію `test policy` і чітку модель Route Reflector (`cluster` + `rib-group` / `add-path`). Проте в продакшені регулярно трапляються підступні пастки: `prefix-list` перевіряє **лише точний збіг маски**, якщо не обгорнути його у `prefix-list-filter <name> orlonger`, забутий `next-hop-self` лишає зовнішні next-hop недосяжними (`Hidden`) в iBGP, а Route Reflector без `add-path` приховує резервні ECMP-шляхи.',
      keyConcepts: [
        {
          term: 'prefix-list проти prefix-list-filter проти route-filter',
          detail: 'Запис `from prefix-list MY-NETS` збігається ЛИШЕ за точною довжиною префікса (наприклад, `10.0.0.0/16` НЕ збіжиться з `10.0.1.0/24`!). Для пошуку підмереж усередині `MY-NETS` пишіть `from prefix-list-filter MY-NETS orlonger` або використовуйте вбудований `route-filter 10.0.0.0/16 upto /24` (увага: усередині одного term найдовший `route-filter` перемагає незалежно від порядку рядків!).'
        },
        {
          term: 'Потік виконання ланцюжка (`accept`, `reject`, `next term`, `next policy`)',
          detail: '`accept` і `reject` негайно припиняють обчислення ВСІЄЇ черги політик. `next term` переходить до наступного term у тій самій політиці; `next policy` виходить із поточної політики до наступної в `export [ POL1 POL2 ]` (даючи `POL1` чисто додати community перед фінальною фільтрацією в `POL2`!).'
        },
        {
          term: 'iBGP Route Reflection (`cluster`), `next-hop-self` та `add-path`',
          detail: 'Налаштуйте `set protocols bgp group IBGP-CLIENTS cluster 10.255.0.1` на RR для відбиття iBGP-маршрутів клієнтам (резервні RR одного кластера ділять однаковий ID `cluster`!). Критично: **НЕ застосовуйте `next-hop-self` на виділеному контрольному RR** (інакше затягнете транзитний трафік через сам RR!) — ставте `next-hop-self` на граничних PE та вмикайте `family inet unicast add-path send path-count 2` для анонсу резервних ECMP-виходів.'
        },
        {
          term: 'Перегляд відхилених маршрутів (`keep all` проти `soft-reconfiguration`)',
          detail: 'Типово Junos відкидає вхідні маршрути BGP, відхилені `import`-політикою (`Adj-RIB-In` звільняє RAM, покладаючись на RFC 2918 Route Refresh при зміні політик). Тимчасове увімкнення `keep all` (або `show route receive-protocol bgp <ip> hidden`) показує заблоковані фільтром маршрути без скидання пірингу.'
        }
      ],
      architectureDetails: [
        'Сюрприз longest-match у `route-filter`: усередині одного `term` кілька рядків `route-filter` НЕ виконуються зверху вниз за порядком запису — Junos спершу обирає **найдовший збіг** (`route-filter`)! Розділяйте суперечливі винятки allow/deny на впорядковані блоки `term` (`term DENY-SPECIFIC` вище `term ALLOW-AGGREGATE`) для передбачуваного покрокового виконання.',
        'Безпека RFC 8212 (дисципліна `reject` для eBGP): завжди завершуйте кожен вхідний і вихідний ланцюжок політик eBGP блоком `term DENY-REST then reject` і перевіряйте `max-prefix` (`prefix-limit maximum 1000 teardown 80`) для захисту лімітів FIB PFE від витоків з боку провайдера.',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте експортну політику `next-hop-self` на окремому out-of-path Route Reflector (`MX` або віртуальному `vRR`) та не лишайте `keep all` постійно на сесіях із повною інтернет-таблицею (950k+ маршрутів), якщо памʼять RE обмежена (`keep all` утримує відкинуті Adj-RIB-In маршрути в RAM RE!).',
        'Детермінований відкат: перевіряйте кожну зміну політики через `test policy <POLICY> <PREFIX>` ДО коміту, застосовуйте з `commit confirmed 5`, звіряйте `show bgp summary` та `show route advertising-protocol bgp <peer>` і негайно виконуйте `rollback 1` + `commit` при аномальному стрибку або падінні префіксів.'
      ],
      cliTitles: [
        'Модульний ланцюжок політик BGP + Route Reflector із add-path та Prefix-Limit',
        'Симуляція політик BGP і діагностичні show-команди'
      ],
      expected: 'Simulated evidence: `test policy POL-EBGP-OUT 198.51.100.0/24` збігається з `PERMIT-CORP` (`Policy POL-EBGP-OUT: 1 prefix accepted`), а `show bgp summary` підтверджує піри `IBGP-RR-CLIENTS` у стані `Establ`, що обмінюються багатьма шляхами через `add-path` зі збереженням оригінального `Protocol next hop` PE.',
      troubleshooting: [
        {
          symptom: 'Маршрути видно в `show route receive-protocol bgp <ibgp-peer>`, але вони не потрапляють в `inet.0` (лічильник `Hidden` дорівнює отриманим префіксам)',
          causes: [
            'Граничний PE анонсував eBGP-маршрути в iBGP без `next-hop-self`, лишивши зовнішню /30 адресу провайдера як `Protocol next hop` — недосяжну в `inet.0` ядра IGP.'
          ],
          resolution: [
            'Виконайте `show route receive-protocol bgp <peer> hidden detail` і підтвердьте причину `Unusable path` / `Next hop unusable`.',
            'Застосуйте вихідну політику `term NHS from protocol bgp; term NHS then next-hop self; then accept` на граничному PE до iBGP RR/mesh (НЕ на самому RR!).'
          ]
        },
        {
          symptom: 'Політика BGP `from prefix-list MY-NETS` не ловить клієнтські маршрути `/24`, хоча `10.50.0.0/16` є в `MY-NETS`',
          causes: [
            'Прямий `from prefix-list` перевіряє лише точну довжину префікса (`/16`), а не довші підмережі всередині агрегату.'
          ],
          resolution: [
            'Замініть `from prefix-list MY-NETS` на `from prefix-list-filter MY-NETS orlonger` (або `upto /24` для обмеження довжини масок).',
            'Перевірте збіг через `test policy <POLICY> 10.50.1.0/24` до коміту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть критичну різницю в поведінці між `from prefix-list PL` та `from prefix-list-filter PL orlonger` усередині Junos BGP-політики.',
          a: 'Зіставлення `prefix-list` (`from prefix-list PL`) виконує лише **точну** перевірку довжини маски — тож запис `/16` у `PL` ніколи не спрацює для підмережі `/24`. Обгортання списку в `from prefix-list-filter PL orlonger` (або `upto /24`) вмикає longest-prefix зіставлення підмереж для кожного префікса у списку.'
        },
        {
          q: 'Чому не можна застосовувати `next-hop-self` на виділеному контрольному BGP Route Reflector і як `add-path` вирішує проблему видимості резервних виходів на RR?',
          a: 'Зовнішній Route Reflector мусить відбивати маршрути зі збереженим `Protocol next hop`, щоб трафік даних ішов напряму між вхідним та вихідним PE; увімкнення `next-hop-self` на RR змусить весь транзитний трафік петляти через сам RR! Додатково, оскільки звичайний RR анонсує лише один найкращий шлях, активація BGP `add-path` (`send path-count 2`) дозволяє RR віддавати клієнтам резервні виходи для active-active ECMP і швидкого PIC-перемикання.'
        }
      ],
      labExercise: {
        title: 'Ланцюжкування політик BGP, діагностика Hidden Next-Hop і лабораторія RR add-path',
        objectives: [
          'Перевірити ланцюжок атрибутів `next policy` і `prefix-list-filter` через `test policy`.',
          'Відтворити й усунути помилку iBGP `Hidden` next-hop та перевірити багатошляховий анонс `add-path`.'
        ],
        steps: [
          'Створіть `POL-TAG` (`next policy`) + `POL-FILTER` (`upto /24`, фінальний `reject`) і перевірте результати `test policy` для `/16`, `/24` і `/28`.',
          'Передайте eBGP-маршрут через iBGP RR без `next-hop-self` на граничному PE; перевірте `show route hidden detail` (`Next hop unusable`).',
          'Додайте `next-hop self` на граничному PE (НЕ на RR) і ввімкніть `add-path send path-count 2` на RR; переконайтеся, що клієнти отримують як основний, так і резервний виходи.'
        ]
      }
    },
    {
      title: 'Ewaluacja Policy-Statement w BGP, Prefix-Lists, Communities, Route Reflection i diagnostyka',
      designBrief: 'Projektuj bezpętlowe łańcuchy polityk BGP w Junos, opanuj różnice prefix-list vs route-filter, konfiguruj Route Reflectory (cluster-id, no-nexthop-change, add-path) i diagnozuj trasy hidden/odrzucane.',
      overview: 'Junos BGP jest ceniony przez inżynierów operatorskich za deterministyczne łączenie polityk (`export [ P1 P2 ]`), wbudowaną symulację `test policy` oraz przejrzystą obsługę Route Reflectorów (`cluster` + `rib-group` / `add-path`). W produkcji często pojawiają się jednak podchwytliwe pułapki: `prefix-list` wykonuje **wyłącznie dokładne dopasowanie**, dopóki nie użyjesz `prefix-list-filter <name> orlonger`, brak `next-hop-self` pozostawia zewnętrzne next-hopy nieosiągalne (`Hidden`) w iBGP, a Route Reflector bez `add-path` ukrywa zapasowe ścieżki ECMP.',
      keyConcepts: [
        {
          term: 'prefix-list vs prefix-list-filter vs route-filter',
          detail: 'Zapis `from prefix-list MY-NETS` dopasowuje WYŁĄCZNIE dokładną długość prefiksu (np. `10.0.0.0/16` NIE dopasuje `10.0.1.0/24`!). Aby dopasować podsieci wewnątrz `MY-NETS`, użyj `from prefix-list-filter MY-NETS orlonger` lub osadzonego `route-filter 10.0.0.0/16 upto /24` (uwaga: w obrębie jednego term najdłuższy `route-filter` wygrywa niezależnie od kolejności linii!).'
        },
        {
          term: 'Przepływ łańcucha polityk (`accept`, `reject`, `next term`, `next policy`)',
          detail: '`accept` i `reject` natychmiast kończą przetwarzanie CAŁEJ listy polityk. `next term` przechodzi do kolejnego term w tej samej polityce; `next policy` opuszcza bieżącą politykę i przechodzi do następnej w `export [ POL1 POL2 ]` (pozwalając `POL1` otagować community przed końcowym filtrowaniem w `POL2`!).'
        },
        {
          term: 'iBGP Route Reflection (`cluster`), `next-hop-self` oraz `add-path`',
          detail: 'Skonfiguruj `set protocols bgp group IBGP-CLIENTS cluster 10.255.0.1` na RR do odbijania tras iBGP wśród klientów (redundantne RR w klastrze dzielą identyczne ID `cluster`!). Kluczowe: **NIE stosuj `next-hop-self` na dedykowanym kontrolnym RR** (inaczej przeciągniesz ruch tranzytowy przez sam RR!) — nakładaj `next-hop-self` na brzegowych PE i włącz `family inet unicast add-path send path-count 2` do rozgłaszania zapasowych ścieżek ECMP.'
        },
        {
          term: 'Inspekcja odrzuconych tras (`keep all` vs `soft-reconfiguration`)',
          detail: 'Domyślnie Junos odrzuca przychodzące trasy BGP zablokowane przez politykę `import` (`Adj-RIB-In` zwalnia RAM, polegając na RFC 2918 Route Refresh po zmianie polityk). Tymczasowe włączenie `keep all` (lub sprawdzenie `show route receive-protocol bgp <ip> hidden`) ujawnia zablokowane trasy bez restartu sesji.'
        }
      ],
      architectureDetails: [
        'Niespodzianka longest-match w `route-filter`: wewnątrz pojedynczego `term` wiele wpisów `route-filter` NIE jest sprawdzanych od góry do dołu według kolejności wierszy — Junos zawsze wybiera **najdłuższy pasujący prefiks** (`route-filter`)! Rozdzielaj sprzeczne wyjątki allow/deny na osobne uporządkowane bloki `term` (`term DENY-SPECIFIC` nad `term ALLOW-AGGREGATE`), by zachować przewidywalny porządek.',
        'Bezpieczeństwo RFC 8212 (dyscyplina `reject` dla eBGP): zawsze kończ każdy łańcuch importu i eksportu eBGP blokiem `term DENY-REST then reject` i kontroluj `max-prefix` (`prefix-limit maximum 1000 teardown 80`), chroniąc limity FIB w PFE przed wyciekami od operatorów.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie stosuj polityki eksportu `next-hop-self` na autonomicznym Route Reflectorze poza ścieżką danych (`MX` lub wirtualny `vRR`) i nie zostawiaj `keep all` na stałe na sesjach z pełną tablicą internetu (950k+ tras) przy ograniczonym RAM RE (`keep all` trzyma odrzucone trasy Adj-RIB-In w pamięci RE!).',
        'Deterministyczny rollback: testuj każdą zmianę polityki BGP przez `test policy <POLICY> <PREFIX>` PRZED commitem, wdrażaj z `commit confirmed 5`, weryfikuj `show bgp summary` oraz `show route advertising-protocol bgp <peer>` i wykonuj `rollback 1` + `commit` w razie nagłego skoku lub spadku prefiksów.'
      ],
      cliTitles: [
        'Modularny łańcuch polityk BGP + Route Reflector z add-path i Prefix-Limit',
        'Symulacja polityki BGP i diagnostyczne polecenia show'
      ],
      expected: 'Simulated evidence: `test policy POL-EBGP-OUT 198.51.100.0/24` dopasowuje `PERMIT-CORP` (`Policy POL-EBGP-OUT: 1 prefix accepted`), podczas gdy `show bgp summary` potwierdza sąsiadów `IBGP-RR-CLIENTS` w stanie `Establ` wymieniających wiele ścieżek przez `add-path` z zachowanym oryginalnym `Protocol next hop` PE.',
      troubleshooting: [
        {
          symptom: 'Trasy są widoczne w `show route receive-protocol bgp <ibgp-peer>`, ale nie trafiają do `inet.0` (licznik `Hidden` równy otrzymanym prefiksom)',
          causes: [
            'Brzegowy router PE rozgłosił trasy eBGP do iBGP bez `next-hop-self`, pozostawiając zewnętrzny adres `/30` operatora jako `Protocol next hop` — nieosiągalny w rdzeniu IGP `inet.0`.'
          ],
          resolution: [
            'Uruchom `show route receive-protocol bgp <peer> hidden detail` i potwierdź `Unusable path` / `Next hop unusable`.',
            'Zastosuj politykę eksportu z `term NHS from protocol bgp; term NHS then next-hop self; then accept` na brzegowym PE w stronę iBGP RR/mesh (NIE na samym RR!).'
          ]
        },
        {
          symptom: 'Polityka BGP `from prefix-list MY-NETS` nie dopasowuje tras klienckich `/24`, mimo że `10.50.0.0/16` znajduje się w `MY-NETS`',
          causes: [
            'Bezpośredni warunek `from prefix-list` dopasowuje wyłącznie dokładną długość maski (`/16`), pomijając dłuższe podsieci w agregacie.'
          ],
          resolution: [
            'Zmień `from prefix-list MY-NETS` na `from prefix-list-filter MY-NETS orlonger` (lub `upto /24` dla ograniczenia długości masek).',
            'Zweryfikuj dopasowanie przez `test policy <POLICY> 10.50.1.0/24` przed commitem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij kluczową różnicę w zachowaniu pomiędzy `from prefix-list PL` a `from prefix-list-filter PL orlonger` w polityce BGP Junos.',
          a: 'Dopasowanie `prefix-list` (`from prefix-list PL`) sprawdza wyłącznie **dokładną długość maski** — wpis `/16` w `PL` nigdy nie dopasuje podsieci `/24`. Umieszczenie listy w `from prefix-list-filter PL orlonger` (lub `upto /24`) włącza dopasowanie podsieci dla każdego prefiksu z listy.'
        },
        {
          q: 'Dlaczego należy unikać `next-hop-self` na dedykowanym BGP Route Reflectorze płaszczyzny sterowania i jak `add-path` rozwiązuje widoczność dual-homingu na RR?',
          a: 'Zewnętrzny Route Reflector powinien odbijać trasy z nienaruszonym `Protocol next hop`, aby ruch danych płynął bezpośrednio między PE wejściowym a wyjściowym; użycie `next-hop-self` na RR ściągnęłoby cały ruch tranzytowy przez RR! Ponieważ zwykły RR rozgłasza tylko jedną najlepszą trasę, włączenie BGP `add-path` (`send path-count 2`) pozwala RR rozsyłać zapasowe ścieżki wyjścia dla active-active ECMP i szybkiej konwergencji PIC.'
        }
      ],
      labExercise: {
        title: 'Łańcuchy polityk BGP, diagnoza Hidden Next-Hop i laboratorium RR add-path',
        objectives: [
          'Zweryfikować łączenie atrybutów `next policy` oraz dopasowanie `prefix-list-filter` przez `test policy`.',
          'Odtworzyć i rozwiązać błąd iBGP `Hidden` next-hop oraz zweryfikować rozgłaszanie wielościeżkowe `add-path`.'
        ],
        steps: [
          'Utwórz `POL-TAG` (`next policy`) + `POL-FILTER` (`upto /24`, końcowy `reject`) i sprawdź wyniki `test policy` dla `/16`, `/24` i `/28`.',
          'Prześlij trasę eBGP przez iBGP RR bez `next-hop-self` na brzegowym PE; zweryfikuj `show route hidden detail` (`Next hop unusable`).',
          'Dodaj `next-hop self` na brzegowym PE (NIE na RR) i włącz `add-path send path-count 2` na RR; potwierdź, że klienci odbierają zarówno główną, jak i zapasową ścieżkę wyjścia.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 15: junos-routing-tables-preference-vrfs
  // =========================================================================
  regTopic(
    'juniper',
    'junos-routing-tables-preference-vrfs',
    {
      title: 'Таблиці маршрутизації Junos (inet.0/inet6.0/inet.3), Route Preference проти Cisco AD та інстанси VRF',
      designBrief: 'Опануйте розділення таблиць RIB Junos (inet.0, inet6.0, inet.3, bgp.l3vpn.0), зіставте пастки Junos Route Preference з Administrative Distance Cisco та обирайте між virtual-router і vrf.',
      overview: 'Cisco IOS-XE зводить усі маршрути IPv4 unicast — IGP, BGP, статичні та рекурсію next-hop MPLS — в одну таблицю RIB на VRF, різко розділяючи Administrative Distance між eBGP (`20`) та iBGP (`200`). Junos застосовує чистіший, але несподіваний підхід: `inet.0` тримає IPv4 unicast, `inet6.0` — IPv6 unicast, `inet.3` ізолює кінцеві точки тунелів MPLS/RSVP/LDP/SR-TE виключно для розвʼязання next-hop BGP (не для звичайного IP-пересилання!), причому **і eBGP, і iBGP мають типовий Route Preference `170`**, а **зовнішній OSPF має preference `150` проти внутрішнього `10`**.',
      keyConcepts: [
        {
          term: 'Базові таблиці маршрутизації Junos (`inet.0`, `inet6.0`, `inet.3`, `mpls.0`)',
          detail: '`inet.0` — основна таблиця IPv4 unicast (`inet6.0` — для IPv6). `inet.3` зберігає кінцеві точки тунелів MPLS LSP (LDP/RSVP/SR-TE), щоб BGP розвʼязував loopback віддалених PE через міткові шляхи, поки звичайний IP/IGP трафік використовує `inet.0`. `mpls.0` мапить вхідні мітки на дії swap/pop, а `bgp.l3vpn.0` / `bgp.evpn.0` тримають маршрути MP-BGP до імпорту за RD/RT у `<VRF>.inet.0`.'
        },
        {
          term: 'Junos Route Preference проти Cisco Administrative Distance (AD)',
          detail: 'Менше число перемагає в обох, але цифри різко відрізняються: Junos Direct=`0`, Static=`5`, RSVP=`7`, LDP=`9`, OSPF Internal=`10`, IS-IS L1/L2 Internal=`15`/`18`, OSPF External=`150`, IS-IS L1/L2 External=`160`/`165`, BGP (внутрішній І зовнішній!)=`170`. Інженери Cisco, які чекають, що eBGP (`20`) переможе OSPF (`110`), бувають шоковані, коли Junos тримає OSPF (`10`) або Static (`5`) над eBGP (`170`).'
        },
        {
          term: 'Однаковий Preference (`170`) eBGP і iBGP та вибір шляху BGP',
          detail: 'Оскільки Junos призначає `170` ОБОМ (eBGP та iBGP), якщо маршрутизатор отримує префікс через eBGP та iBGP з однаковими Local-Preference та AS-Path, Junos проходить дерево вибору BGP (Origin, MED, потім **eBGP над iBGP** на кроці 7) — тож вищий Local-Pref на iBGP автоматично перемагає eBGP без хаків із AD!'
        },
        {
          term: 'Типи Routing Instance: `virtual-router` проти `vrf` проти `forwarding`',
          detail: '`virtual-router` (VRF-Lite) створює ізольовані таблиці `<name>.inet.0` без накладних витрат MPLS/RD/RT. `vrf` додає `route-distinguisher` і `vrf-target` для MP-BGP L3VPN чи EVPN Type-5. `forwarding` створює безінтерфейсну цільову FIB виключно для Filter-Based Forwarding (PBR).'
        }
      ],
      architectureDetails: [
        'Чому `inet.3` не перехоплює звичайний IP-трафік: на відміну від Cisco, де мітки MPLS LDP прикріплюються прямо до префіксів `show ip route` у глобальній RIB, Junos відділяє розвʼязання тунелів (`inet.3`) від пересилання IP (`inet.0`). Звичайні IP-пінги й IGP-пакети ідуть через `inet.0`, а маршрути BGP із `Protocol next hop` віддаленого PE спочатку шукають в `inet.3` (переходячи до `inet.0`, якщо LSP немає).',
        'Пастки з перекриттям Preference проти Qualified-Preference: щоб резервний плаваючий статичний маршрут поступився BGP (`170`), треба задати `preference 180` (а не `25` чи `250` наосліп — памʼятайте: OSPF External має `150`, а BGP — `170`!).',
        'Передумови та попередження про операційний ризик: ніколи не копіюйте наосліп `traffic-engineering bgp-igp` (`mpls traffic-engineering bgp-igp`) у продакшн, якщо не хочете злити ВСІ LSP-маршрути з `inet.3` в `inet.0`; це відкриває MPLS-тунелі напряму для звичайного IP-трафіку й порушує суворий поділ.',
        'Детермінований відкат: при коригуванні `preference` у `policy-statement` або статиці готуйте зміну в `configure private`, перевіряйте зміну переможця (`*`) через `show route <prefix> detail`, тестуйте з `commit confirmed 5` та відкочуйте `rollback 1` + `commit` при появі асиметричної маршрутизації.'
      ],
      comparisonTable: {
        title: 'Пріоритет протоколів: Cisco Administrative Distance проти Junos Route Preference',
        headers: [
          'Джерело маршруту',
          'Cisco IOS-XE AD',
          'Juniper Junos OS Preference',
          'Операційний вплив при міграції'
        ],
        rows: [
          [
            'Connected / Direct',
            '0',
            '0 (`Direct` / `Local`)',
            'Ідентичний найвищий пріоритет'
          ],
          [
            'Static Route',
            '1',
            '5 (`Static`)',
            'Резервні плаваючі маршрути Junos мусять мати `preference > 170`, щоб поступитися BGP'
          ],
          [
            'OSPF Internal (Intra/Inter)',
            '110',
            '10 (`OSPF`)',
            'Перемагає статику, якщо статичний preference піднято вище 10'
          ],
          [
            'OSPF External (E1/E2)',
            '110',
            '150 (`OSPF`)',
            'Автоматично поступається OSPF Internal (10) ТА IS-IS Internal (15/18)!'
          ],
          [
            'IS-IS Internal (L1 / L2)',
            '115',
            '15 (L1) / 18 (L2)',
            'Перемагає OSPF External (150) без ручного підкручування AD'
          ],
          [
            'eBGP',
            '20',
            '170 (`BGP`)',
            'НЕ перемагає OSPF (10) чи Static (5), доки не змінити політикою!'
          ],
          [
            'iBGP',
            '200',
            '170 (`BGP`)',
            'Зрівнюється з eBGP на 170, тому Local-Pref керує на межі AS'
          ]
        ]
      },
      cliTitles: [
        'Інспекція багаторівневих RIB і вибіркова зміна BGP Preference',
        'Каркас інстансів Virtual-Router проти L3VPN/EVPN VRF'
      ],
      expected: 'Simulated evidence: `show route table inet.0 10.200.0.0/16 detail` показує активним (`*`) `[BGP/170]` над резервною статикою `[Static/190]`, підтверджуючи очікування резерву до відкликання BGP; `show route table CORP.inet.0` чисто ізолює маршрути тенанта від `inet.0`.',
      troubleshooting: [
        {
          symptom: 'Плаваючий статичний резервний маршрут (`preference 25`) перехоплює основний eBGP маршрут за замовчуванням (`170`) на новому WAN-маршрутизаторі Juniper',
          causes: [
            'Інженер задав резервній статиці `preference 25` за звичкою Cisco AD (`eBGP=20`, `Static=25`), забувши, що BGP у Junos має preference `170`.'
          ],
          resolution: [
            'Змініть preference резервної статики на `180`–`200` (`> 170`), щоб активний eBGP (`170`) залишався основним (`*`), а статика чекала в резерві.',
            'Переконайтеся через `show route 0.0.0.0/0`, що прапорець `*` утримує `[BGP/170]`.'
          ]
        },
        {
          symptom: 'PE MPLS L3VPN отримує VPNv4-маршрути в `bgp.l3vpn.0`, але вони мають статус `Hidden` (`Unusable`) і відсутні в `PROD-VRF.inet.0`',
          causes: [
            'IP-адреса loopback віддаленого PE (BGP next-hop) відсутня в таблиці `inet.3` (LDP/RSVP/SR-TE не побудував LSP до цього loopback).'
          ],
          resolution: [
            'Запустіть `show route table bgp.l3vpn.0 hidden extensive` (`Reason: Next hop unusable`) і `show route table inet.3 <remote-pe-loopback>`.',
            'Відновіть досяжність `/32` loopback віддаленого PE через LDP/RSVP/SR-MPLS у `inet.3`, щоб VPN-маршрути розвʼязалися й імпортувалися в `PROD-VRF.inet.0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Junos призначає Route Preference `170` ОБОМ — і eBGP, і iBGP — замість значень Cisco `20` і `200`, і якій операційній проблемі це запобігає?',
          a: 'У Cisco IOS через те, що eBGP (`20`) бʼє iBGP (`200`) за Administrative Distance ще до порівняння атрибутів BGP, неоптимальний резервний eBGP-канал на Router A здатен перекрити основний шлях iBGP із вищим `LOCAL_PREF` від Router B. У Junos рівний preference `170` дає стандартним правилам вибору шляху BGP (`LOCAL_PREF`, `AS_PATH`, `MED`, а потім `eBGP > iBGP`) коректно працювати по всій AS.'
        },
        {
          q: 'Яке призначення таблиці `inet.3` у Junos OS і чому її тримають окремо від `inet.0`?',
          a: '`inet.3` зберігає кінцеві точки міткових тунелів MPLS (LDP, RSVP, SR-TE) спеціально для рекурсивного розвʼязання next-hop у BGP (L3VPN/EVPN/6PE). Відділення `inet.3` від `inet.0` гарантує, що IGP та звичайне пересилання IP продовжують слідувати чистим IP-таблицям, доки BGP явно не розвʼяже сервісний маршрут через MPLS LSP.'
        }
      ],
      labExercise: {
        title: 'Лабораторія перевірки Route Preference та багаторівневих таблиць RIB',
        objectives: [
          'Довести взаємодію Junos OSPF External (`150`) проти BGP (`170`) проти плаваючої статики (`190`) у `inet.0`.',
          'Перевірити ізоляцію VRF між `virtual-router` і глобальною `inet.0`.'
        ],
        steps: [
          'Подайте `198.51.100.0/24` через eBGP (`170`) і налаштуйте резервну статику з `preference 190`. Переконайтеся, що `show route 198.51.100.0/24` обирає BGP (`*`).',
          'Тимчасово змініть preference статики на `25` і зафіксуйте негайне перехоплення eBGP — підтвердивши пастку Cisco AD vs Junos Preference, після чого поверніть `190`.',
          'Переконайтеся, що маршрути `GUEST-VR.inet.0` не потрапляють до `show route table inet.0`.'
        ]
      }
    },
    {
      title: 'Tablice routingu Junos (inet.0/inet6.0/inet.3), Route Preference vs Cisco AD i instancje VRF',
      designBrief: 'Opanuj podział tablic RIB w Junos (inet.0, inet6.0, inet.3, bgp.l3vpn.0), porównaj pułapki Junos Route Preference względem Cisco Administrative Distance i dobieraj virtual-router vs vrf.',
      overview: 'Cisco IOS-XE gromadzi wszystkie trasy IPv4 unicast — IGP, BGP, statyczne i rekurencję next-hop MPLS — w jednym RIB na VRF, ostro rozdzielając Administrative Distance między eBGP (`20`) a iBGP (`200`). Junos przyjmuje czystsze, choć zaskakujące podejście: `inet.0` przechowuje IPv4 unicast, `inet6.0` IPv6 unicast, `inet.3` izoluje końce tuneli MPLS/RSVP/LDP/SR-TE wyłącznie do rozwiązywania next-hopów BGP (nie do zwykłego ruchu IP!), a **zarówno eBGP, jak i iBGP dzielą domyślne Route Preference `170`**, podczas gdy **OSPF external ma preference `150` wobec internal `10`**.',
      keyConcepts: [
        {
          term: 'Główne tablice routingu Junos (`inet.0`, `inet6.0`, `inet.3`, `mpls.0`)',
          detail: '`inet.0` to podstawowa tablica IPv4 unicast (`inet6.0` dla IPv6). `inet.3` przechowuje końce tuneli MPLS LSP (LDP/RSVP/SR-TE), aby BGP rozwiązywało loopbacki zdalnych PE przez ścieżki etykietowane, gdy zwykły ruch IP/IGP korzysta z `inet.0`. `mpls.0` mapuje etykiety przychodzące na akcje swap/pop, a `bgp.l3vpn.0` / `bgp.evpn.0` przechowują trasy MP-BGP przed importem po RD/RT do `<VRF>.inet.0`.'
        },
        {
          term: 'Junos Route Preference vs Cisco Administrative Distance (AD)',
          detail: 'Niższa wartość wygrywa w obu systemach, ale liczby mocno się różnią: Junos Direct=`0`, Static=`5`, RSVP=`7`, LDP=`9`, OSPF Internal=`10`, IS-IS L1/L2 Internal=`15`/`18`, OSPF External=`150`, IS-IS L1/L2 External=`160`/`165`, BGP (wewnętrzny ORAZ zewnętrzny!)=`170`. Inżynierowie Cisco oczekujący, że eBGP (`20`) pokona OSPF (`110`), są zaskoczeni, gdy Junos utrzymuje OSPF (`10`) lub Static (`5`) nad eBGP (`170`).'
        },
        {
          term: 'Równe Preference (`170`) eBGP vs iBGP i mechanizm wyboru ścieżki BGP',
          detail: 'Ponieważ Junos przypisuje `170` OBU protokołom (eBGP i iBGP), jeśli router uczy się prefiksu przez eBGP i iBGP o identycznym Local-Preference i długości AS-Path, Junos schodzi niżej w drzewie wyboru BGP (Origin, MED, potem **eBGP przed iBGP** w kroku 7) — więc wyższy Local-Pref na iBGP automatycznie wygrywa z eBGP bez trików AD!'
        },
        {
          term: 'Typy instancji routingu: `virtual-router` vs `vrf` vs `forwarding`',
          detail: '`virtual-router` (VRF-Lite) buduje izolowane tablice `<name>.inet.0` bez narzutu MPLS/RD/RT. `vrf` dodaje `route-distinguisher` oraz `vrf-target` dla MP-BGP L3VPN lub EVPN Type-5. `forwarding` tworzy bezinterfejsową docelową tablicę FIB wyłącznie dla Filter-Based Forwarding (PBR).'
        }
      ],
      architectureDetails: [
        'Dlaczego `inet.3` nie przechwytuje zwykłego ruchu IP: w odróżnieniu od Cisco, gdzie etykiety MPLS LDP dopinają się wprost do prefiksów `show ip route` w globalnym RIB, Junos rozdziela rozwiązywanie tuneli (`inet.3`) od przekazywania IP (`inet.0`). Zwykłe pingi IP i pakiety IGP rozwiązują się w `inet.0`, podczas gdy trasy BGP z `Protocol next hop` zdalnego PE sprawdzają najpierw `inet.3` (z fallbackiem do `inet.0`, jeśli brak LSP).',
        'Pułapki nakładania Preference vs Qualified-Preference: aby zapasowa trasa pływająca przegrała z BGP (`170`), MUSISZ ustawić `preference 180` (a nie `25` czy `250` na ślepo — pamiętaj, że OSPF External to `150`, a BGP to `170`!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wpisuj na ślepo `traffic-engineering bgp-igp` (`mpls traffic-engineering bgp-igp`) na produkcji, jeśli nie chcesz celowo połączyć WSZYSTKICH tras LSP z `inet.3` do `inet.0`; wystawia to skróty MPLS bezpośrednio dla zwykłego ruchu IP i łamie ścisłą separację.',
        'Deterministyczny rollback: zmieniając `preference` w `policy-statement` lub trasie statycznej, przygotuj edit w `configure private`, sprawdź zmianę zwycięzcy (`*`) przez `show route <prefix> detail`, przetestuj z `commit confirmed 5` i wycofaj `rollback 1` + `commit` w razie nieoczekiwanego routingu asymetrycznego.'
      ],
      cliTitles: [
        'Inspekcja wielotablicowych RIB i selektywne nadpisanie BGP Preference',
        'Szkielet instancji routingu Virtual-Router vs L3VPN/EVPN VRF'
      ],
      expected: 'Simulated evidence: `show route table inet.0 10.200.0.0/16 detail` pokazuje aktywną (`*`) trasę `[BGP/170]` nad zapasową trasą statyczną `[Static/190]` — potwierdzając, że zapas śpi aż do wycofania BGP; `show route table CORP.inet.0` czysto izoluje trasy tenanta od `inet.0`.',
      troubleshooting: [
        {
          symptom: 'Pływająca zapasowa trasa statyczna (`preference 25`) przejmuje główną trasę eBGP (`170`) na nowo zmigrowanym routerze WAN Juniper',
          causes: [
            'Inżynier ustawił na zapasie statycznym `preference 25` zgodnie z nawykiem Cisco AD (`eBGP=20`, `Static=25`), zapominając, że BGP w Junos ma preference `170`.'
          ],
          resolution: [
            'Zmień preference zapasowej trasy statycznej na `180`–`200` (`> 170`), aby aktywny eBGP (`170`) pozostał główny (`*`), a statyka czekała w rezerwie.',
            'Sprawdź przez `show route 0.0.0.0/0`, czy flaga `*` wskazuje na `[BGP/170]`.'
          ]
        },
        {
          symptom: 'PE MPLS L3VPN odbiera trasy VPNv4 w `bgp.l3vpn.0`, lecz są oznaczone jako `Hidden` (`Unusable`) i nie pojawiają się w `PROD-VRF.inet.0`',
          causes: [
            'Adres IP loopback zdalnego PE będący BGP next-hopem nie występuje w `inet.3` (LDP/RSVP/SR-TE nie utworzyły LSP do tego loopbacka).'
          ],
          resolution: [
            'Uruchom `show route table bgp.l3vpn.0 hidden extensive` (`Reason: Next hop unusable`) oraz `show route table inet.3 <remote-pe-loopback>`.',
            'Przywróć osiągalność `/32` loopbacka zdalnego PE przez LDP/RSVP/SR-MPLS w `inet.3`, aby trasy BGP VPN rozwiązały się i zaimportowały do `PROD-VRF.inet.0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Junos przypisuje Route Preference `170` ZARÓWNO dla eBGP, jak i iBGP zamiast ciskowego `20` vs `200`, i jakiemu problemowi operacyjnemu to zapobiega?',
          a: 'W Cisco IOS, ponieważ eBGP (`20`) pokonuje iBGP (`200`) przez Administrative Distance jeszcze przed porównaniem atrybutów BGP, suboptymalne zapasowe łącze eBGP na Routerze A może nadpisać główną ścieżkę iBGP o wyższym `LOCAL_PREF` z Routera B. W Junos równe preference `170` pozwala standardowym regułom wyboru ścieżki BGP (`LOCAL_PREF`, `AS_PATH`, `MED`, potem `eBGP > iBGP`) działać spójnie w całym AS.'
        },
        {
          q: 'Do czego służy `inet.3` w Junos OS i dlaczego jest utrzymywana oddzielnie od `inet.0`?',
          a: '`inet.3` przechowuje końce tuneli MPLS LSP (LDP, RSVP, SR-TE) przeznaczone specjalnie do rekurencyjnego rozwiązywania next-hopów BGP (L3VPN/EVPN/6PE). Separacja `inet.3` od `inet.0` gwarantuje, że IGP i zwykły ruch IP podążają czystymi tablicami IP, dopóki BGP jawnie nie rozwiąże trasy usługowej po tunelu MPLS LSP.'
        }
      ],
      labExercise: {
        title: 'Laboratorium weryfikacji Route Preference i wielotablicowych RIB',
        objectives: [
          'Udowodnić interakcję Junos OSPF External (`150`) vs BGP (`170`) vs pływająca statyka (`190`) w `inet.0`.',
          'Zweryfikować izolację VRF między `virtual-router` a globalnym `inet.0`.'
        ],
        steps: [
          'Wstrzyknij `198.51.100.0/24` przez eBGP (`170`) i skonfiguruj zapas statyczny z `preference 190`. Sprawdź, czy `show route 198.51.100.0/24` wybiera BGP (`*`).',
          'Tymczasowo zmień preference statyki na `25` i zaobserwuj natychmiastowe wywłaszczenie eBGP — potwierdzając pułapkę Cisco AD vs Junos Preference, po czym przywróć `190`.',
          'Potwierdź, że trasy `GUEST-VR.inet.0` nie pojawiają się w `show route table inet.0`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 16: junos-redistribution-nsr-gres
  // =========================================================================
  regTopic(
    'juniper',
    'junos-redistribution-nsr-gres',
    {
      title: 'Запобігання петлям при взаємній редистрибуції та нюанси GRES + Nonstop Active Routing (NSR)',
      designBrief: 'Усувайте петлі маршрутизації під час взаємної редистрибуції за допомогою тегів і тюнінгу preference та проєктуйте безшовне перемикання подвійного RE через GRES + Nonstop Active Routing (NSR) з урахуванням платформних обмежень.',
      overview: 'Редистрибуція префіксів між протоколами (наприклад, OSPF <-> BGP на двомходових WAN-хабах) породжує класичні зворотні петлі щоразу, коли редистрибуйований маршрут повертається з нижчим Route Preference (`OSPF internal 10` або `external 150` проти `BGP 170`)! Водночас досягнення субсекундного безшовного перемикання Routing Engine на дво-RE ядрах MX/EX9200 вимагає точного складання трьох взаємозалежних опор: **GRES** (збереження ядра/інтерфейсів/PFE через `ksyncd`), **NSR** (реплікація стану `rpd` без вимоги підтримки з боку сусідів) та **commit synchronize** — із чітким урахуванням обмежень BFD, Graceful Restart і протоколів.',
      keyConcepts: [
        {
          term: 'Запобігання петлям редистрибуції (Route Tags + Preference)',
          detail: 'На відміну від Cisco, де eBGP (`20`) перемагає OSPF (`110`), у Junos BGP (`170`) **програє** І внутрішньому OSPF (`10`), І зовнішньому OSPF (`150`)! Якщо двомходові Hub-1 та Hub-2 редистрибують BGP -> OSPF (`150`), Hub-2 вивчає префікс через OSPF із preference `150`, перебиваючи свій власний eBGP (`170`) і завертаючи трафік через Hub-1! Завжди вішайте числовий `tag` (`tag 65100`) на експорт `BGP -> OSPF` ТА блокуйте `from tag 65100` в експорті `OSPF -> BGP` (а також піднімайте зовнішній preference OSPF вище `170`).'
        },
        {
          term: 'GRES (Graceful Routing Engine Switchover)',
          detail: 'Вмикається під `[edit chassis redundancy graceful-switchover]`. Використовує `ksyncd` для синхронізації станів інтерфейсів, таблиць ядра й FIB PFE між Primary та Backup RE, щоб ASIC PFE не скидалися при відмові RE — хоча сам по собі GRES перезапускає `rpd` і обриває сесії маршрутизації!'
        },
        {
          term: 'NSR (Nonstop Active Routing) проти Graceful Restart (GR)',
          detail: 'Вмикається через `[edit routing-options nonstop-routing]`. На відміну від Graceful Restart (який просить зовнішніх пірів BGP/OSPF побути «помічниками» під час перезапуску `rpd` — що часто не підтримується чи блокується BFD), **NSR запускає `rpd` наживо на ОБОХ RE одночасно** та реплікує TCP-сокети й стан BGP/OSPF/IS-IS/LDP усередині шасі, тож сусіди взагалі не помічають перемикання RE!'
        },
        {
          term: 'Операційні обмеження NSR + GRES (`commit synchronize`, BFD та несумісність із GR)',
          detail: '1) Ніколи не вмикайте NSR і Graceful Restart одночасно (конфлікт у `commit check` або збій helper-поведінки). 2) `set system commit synchronize` обовʼязковий для ідентичності політик на обох RE. 3) За агресивного неделегованого софтового BFD (`<100ms`) таймери можуть зірватися швидше за підхоплення Backup RE — застосовуйте inline апаратний BFD (`delegate-processing`) або інтервали від `100ms x 3`.'
        }
      ],
      architectureDetails: [
        'Подвійна лінія оборони при взаємній редистрибуції: на кожному прикордонному вузлі між OSPF та BGP тегуйте маршрути при виході з BGP у OSPF (`tag 65100`), відхиляйте `from tag 65100` при поверненні в BGP ТА перевіряйте `show route <prefix>` на обох хабах, щоб жоден не вибрав OSPF Type-5 (`150`) замість прямого eBGP (`170`)! Політика `import` для OSPF із `from route-type external then preference 180` безпечно опускає зовнішній OSPF нижче BGP `170`.',
        'Перевірка реальної готовності NSR перед обслуговуванням: ніколи не вважайте NSR робочим лише через присутність `nonstop-routing` у конфігу! Завжди перевіряйте `show task replication` (`Synchronization complete` для `BGP`, `OSPF`, `IS-IS`, `LDP`) ТА `show system switchover` (`Graceful switchover: On`, `Configuration database: Ready`, `Kernel database: Ready`) перед тестом перемикання RE.',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте `graceful-switchover` або `nonstop-routing` посеред дня на дво-RE шасі, якщо Backup RE працює на іншій версії Junos OS або тримає незакомічені правки — це призведе до падіння `ksyncd` або розколу RE. Також перевірте підтримку NSR для всіх увімкнених протоколів (напр., окремі режими мультикасту/PIM мають версійні обмеження).',
        'Детермінований відкат: готуйте фільтри тегів редистрибуції в `configure private` із `commit confirmed 5`, перевіряйте теги та безпетльові next-hop у `show route <prefix> extensive` на обох хабах і відкочуйте `rollback 1` + `commit` у разі небажаних стрибків шляхів.'
      ],
      cliTitles: [
        'Безпетльова взаємна редистрибуція OSPF <-> BGP із тегами маршрутів і виправленням Preference',
        'Dual-RE GRES + NSR + Commit Synchronize і перевірка готовності'
      ],
      expected: 'Simulated evidence: `show system switchover` показує `Graceful switchover: On` і `Kernel database: Ready`; `show task replication` підтверджує `Synchronization complete` для BGP та OSPF; `show route 198.51.100.0/24 extensive` на Hub-2 залишає активним `[BGP/170]`, а зовнішні OSPF-маршрути імпортуються зі зміненим preference `180` і тегом `65100`.',
      troubleshooting: [
        {
          symptom: 'Двомходові WAN-хаби постійно осцилюють маршрутами або женуть міжфіліальний трафік асиметрично через резервний хаб після увімкнення редистрибуції BGP-to-OSPF',
          causes: [
            'Типовий preference зовнішніх маршрутів OSPF у Junos (`150`) перебиває BGP (`170`), змушуючи Hub-2 інсталювати редистрибуйований від Hub-1 маршрут OSPF Type-5 замість свого прямого eBGP (`170`).'
          ],
          resolution: [
            'Застосуйте `OSPF-PREF-FIX` (`from route-type external then preference 180`) під `protocols ospf import` на всіх маршрутизаторах домену (зберігаючи LSDB ідентичною, але опускаючи локальний RIB preference нижче `170`).',
            'Узгодьте симетричне блокування `tag 65100` у `OSPF-TO-BGP` і перевірте, що `show route <prefix>` стабілізується на прямому `[BGP/170]`.'
          ]
        },
        {
          symptom: 'Кероване перемикання RE (`request chassis routing-engine master switch`) зриває всі сесії BGP і BFD попри налаштований `nonstop-routing`',
          causes: [
            'Були відсутні `system commit synchronize` або `chassis redundancy graceful-switchover`, або одночасно лишався увімкненим `routing-options graceful-restart`.',
            'Софтові таймери BFD (<50ms) вичерпалися під час переходу керування між RE.'
          ],
          resolution: [
            'Перевіряйте `show system switchover` і `show task replication` ДО перемикання — ніколи не перемикайте RE за відсутності `Synchronization complete`.',
            'Приберіть `graceful-restart`, перевірте наявність `commit synchronize` + `graceful-switchover` + `nonstop-routing` та використовуйте inline апаратний BFD або таймери >=100ms.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому взаємна редистрибуція BGP <-> OSPF на двомходових хабах більш схильна до перехоплення маршрутів на Junos, ніж на Cisco IOS, і як це виправити?',
          a: 'У Cisco IOS eBGP (`20`) автоматично перемагає OSPF (`110`), тому межа eBGP тримається свого прямого піра. У Junos зовнішній OSPF (`150`) має **нижчий** (кращий) preference, ніж BGP (`170`)! Тож Hub-2 обирає редистрибуйований OSPF Type-5 маршрут від Hub-1 замість власного eBGP. Необхідно поєднати фільтрацію за `tag` (`tag 65100` заборонено на зворотній редистрибуції) з політикою `import` OSPF, що задає `from route-type external then preference 180` по всьому домену.'
        },
        {
          q: 'Чим відрізняються GRES, NSR та Graceful Restart на шасі MX із двома RE і чому не можна вмикати NSR і Graceful Restart одночасно?',
          a: 'GRES зберігає стан ядра (`ksyncd`) та пересилання PFE під час перемикання RE, тоді як NSR синхронізує живий стан `rpd`/TCP на Backup RE так, що сусіди взагалі не помічають перемикання (без потреби в підтримці від пірів). Graceful Restart натомість гасить локальні процеси й покладається на сусідів як GR-помічників. Одночасне увімкнення конфліктує операційно; в промислових дво-RE ядрах застосовують GRES + NSR + `commit synchronize`.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з тегування взаємної редистрибуції та передперевірки Dual-RE NSR',
        objectives: [
          'Спостерігати пріоритет зворотного звʼязку Junos OSPF External (`150`) проти BGP (`170`) і вилікувати його через `tag` + `preference 180`.',
          'Перевірити команди готовності GRES/NSR (`show system switchover` та `show task replication`).'
        ],
        steps: [
          'Налаштуйте Hub-1 і Hub-2 на редистрибуцію філіального `/24` з eBGP в OSPF Area 0; перегляньте `show route` на Hub-2 і зафіксуйте перемогу `[OSPF/150]` над `[BGP/170]`.',
          'Додайте захист від петлі `tag 65100` і `OSPF-PREF-FIX` (`preference 180` для `external`), потім перевірте миттєве повернення `[BGP/170]` як активного маршруту.',
          'Перевірте синтаксис `commit synchronize`, `graceful-switchover` та `nonstop-routing` командою `commit check`.'
        ]
      }
    },
    {
      title: 'Zapobieganie pętlom przy wzajemnej redystrybucji i niuanse GRES + Nonstop Active Routing (NSR)',
      designBrief: 'Chroń sieć przed pętlami wzajemnej redystrybucji za pomocą tagów tras i strojenia preference oraz projektuj bezuderzeniowe przełączanie dual-RE przez GRES + Nonstop Active Routing (NSR) z poszanowaniem ograniczeń platformy.',
      overview: 'Redystrybucja prefiksów między protokołami (np. OSPF <-> BGP na redundantnych hubach WAN) wywołuje klasyczne pętle zwrotne zawsze, gdy redystrybuowana trasa wraca z niższym Route Preference (`OSPF internal 10` lub `external 150` vs `BGP 170`)! Z kolei osiągnięcie subsekundowego przełączenia Routing Engine na rdzeniach dual-RE MX/EX9200 wymaga spójnego zestawienia trzech filarów: **GRES** (zachowanie jądra/interfejsów/PFE przez `ksyncd`), **NSR** (replikacja stanu `rpd` bez udziału sąsiadów) oraz **commit synchronize** — ze świadomością ograniczeń BFD, Graceful Restart i protokołów.',
      keyConcepts: [
        {
          term: 'Ochrona przed pętlami redystrybucji (Route Tags + Preference)',
          detail: 'W odróżnieniu od Cisco, gdzie eBGP (`20`) pokonuje OSPF (`110`), w Junos BGP (`170`) **przegrywa** ZARÓWNO z wewnętrznym OSPF (`10`), jak i zewnętrznym OSPF (`150`)! Jeśli Hub-1 i Hub-2 redystrybuują BGP -> OSPF (`150`), Hub-2 uczy się prefiksu przez OSPF z preference `150`, nadpisując własną trasę eBGP (`170`) i zawracając ruch przez Hub-1! Zawsze dopinaj liczbowy `tag` (`tag 65100`) na eksporcie `BGP -> OSPF` ORAZ blokuj `from tag 65100` przy `OSPF -> BGP` (podnosząc też preference OSPF external powyżej `170`).'
        },
        {
          term: 'GRES (Graceful Routing Engine Switchover)',
          detail: 'Włączane pod `[edit chassis redundancy graceful-switchover]`. Wykorzystuje `ksyncd` do synchronizacji stanów interfejsów, tablic jądra i FIB PFE między Primary a Backup RE, dzięki czemu układy ASIC PFE nie resetują się podczas przełączenia RE — choć samo GRES restartuje `rpd` i zrywa sesje routingu!'
        },
        {
          term: 'NSR (Nonstop Active Routing) vs Graceful Restart (GR)',
          detail: 'Włączane przez `[edit routing-options nonstop-routing]`. W przeciwieństwie do Graceful Restart (proszącego sąsiadów BGP/OSPF o rolę „helperów” podczas restartu `rpd` — często niewspieranego lub blokowanego przez BFD), **NSR utrzymuje żywy proces `rpd` na OBU RE jednocześnie** i replikuje gniazda TCP oraz stan BGP/OSPF/IS-IS/LDP wewnętrznie, więc sąsiedzi w ogóle nie widzą przełączenia RE!'
        },
        {
          term: 'Zastrzeżenia operacyjne NSR + GRES (`commit synchronize`, BFD i konflikt z GR)',
          detail: '1) Nigdy nie włączaj NSR i Graceful Restart razem (konflikt `commit check` lub błędne działanie helpera). 2) `set system commit synchronize` jest obowiązkowy dla identycznych polityk na obu RE. 3) Przy agresywnym programowym BFD (`<100ms`) timery mogą wygasnąć przed przejęciem przez Backup RE — stosuj inline sprzętowy BFD (`delegate-processing`) lub minimum `100ms x 3`.'
        }
      ],
      architectureDetails: [
        'Dwustopniowa obrona przy wzajemnej redystrybucji: na każdym routerze granicznym między OSPF a BGP taguj trasy opuszczające BGP do OSPF (`tag 65100`), odrzucaj `from tag 65100` przy powrocie do BGP ORAZ sprawdzaj `show route <prefix>` na obu hubach, by żaden nie preferował trasy OSPF Type-5 (`150`) nad lokalnym wyjściem eBGP (`170`)! Polityka `import` OSPF z `from route-type external then preference 180` bezpiecznie obniża priorytet zewnętrznego OSPF poniżej BGP `170`.',
        'Weryfikacja gotowości NSR przed serwisem: nigdy nie zakładaj działania NSR wyłącznie na podstawie obecności `nonstop-routing` w konfiguracji! Zawsze sprawdzaj `show task replication` (`Synchronization complete` dla `BGP`, `OSPF`, `IS-IS`, `LDP`) ORAZ `show system switchover` (`Graceful switchover: On`, `Configuration database: Ready`, `Kernel database: Ready`) przed testem przełączenia RE.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie włączaj `graceful-switchover` ani `nonstop-routing` w środku dnia na obudowie dual-RE, której Backup RE ma inną wersję Junos OS lub zaległe niezatwierdzone zmiany — grozi to awarią `ksyncd` lub rozjechaniem RE. Zweryfikuj też wsparcie NSR dla wszystkich włączonych protokołów (np. niektóre tryby multicast/PIM mają ograniczenia wersji).',
        'Deterministyczny rollback: przygotuj filtry tagów redystrybucji w `configure private` z `commit confirmed 5`, sprawdź w `show route <prefix> extensive` obecność tagów i bezpętlowe next-hopy na obu hubach i wycofaj przez `rollback 1` + `commit` w razie niepożądanej zmiany ścieżek.'
      ],
      cliTitles: [
        'Bezpętlowa wzajemna redystrybucja OSPF <-> BGP z tagami tras i korektą Preference',
        'Dual-RE GRES + NSR + Commit Synchronize i weryfikacja gotowości'
      ],
      expected: 'Simulated evidence: `show system switchover` raportuje `Graceful switchover: On` oraz `Kernel database: Ready`; `show task replication` potwierdza `Synchronization complete` dla BGP i OSPF; `show route 198.51.100.0/24 extensive` na Hub-2 utrzymuje aktywną trasę `[BGP/170]`, podczas gdy zewnętrzne trasy OSPF importują się ze zmienionym preference `180` i tagiem `65100`.',
      troubleshooting: [
        {
          symptom: 'Dwa huby WAN oscylują trasami lub kierują ruch między oddziałami asymetrycznie przez zapasowy hub po włączeniu redystrybucji BGP-do-OSPF',
          causes: [
            'Domyślne preference zewnętrznych tras OSPF w Junos (`150`) bije BGP (`170`), przez co Hub-2 instaluje redystrybuowaną przez Hub-1 trasę OSPF Type-5 zamiast własnej ścieżki eBGP (`170`).'
          ],
          resolution: [
            'Nałóż `OSPF-PREF-FIX` (`from route-type external then preference 180`) w `protocols ospf import` na wszystkich routerach domeny (zachowując spójną LSDB przy zmianie preference w lokalnym RIB powyżej `170`).',
            'Wymuś symetryczne odrzucanie `tag 65100` w `OSPF-TO-BGP` i potwierdź ustabilizowanie `show route <prefix>` na bezpośrednim `[BGP/170]`.'
          ]
        },
        {
          symptom: 'Kontrolowane przełączenie RE (`request chassis routing-engine master switch`) zrywa wszystkie sesje BGP i BFD mimo skonfigurowanego `nonstop-routing`',
          causes: [
            'Brakowało `system commit synchronize` albo `chassis redundancy graceful-switchover`, lub jednocześnie pozostawał aktywny `routing-options graceful-restart`.',
            'Programowe timery BFD (<50ms) wygasły podczas przejmowania sterowania przez zapasowy RE.'
          ],
          resolution: [
            'Sprawdzaj `show system switchover` i `show task replication` PRZED przełączeniem — nigdy nie wykonuj switchover bez `Synchronization complete`.',
            'Usuń `graceful-restart`, potwierdź `commit synchronize` + `graceful-switchover` + `nonstop-routing` oraz użyj sprzętowego inline BFD lub timerów >=100ms.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wzajemna redystrybucja BGP <-> OSPF na podwójnych hubach jest w Junos bardziej podatna na przejmowanie tras niż w Cisco IOS i jak temu zapobiec?',
          a: 'W Cisco IOS eBGP (`20`) automatycznie wygrywa z OSPF (`110`), więc brzeg eBGP pozostaje wierny bezpośredniemu sąsiadowi. W Junos zewnętrzny OSPF (`150`) ma **niższe** (lepsze) preference niż BGP (`170`)! Dlatego Hub-2 woli zredystrybuowaną trasę OSPF Type-5 z Hub-1 zamiast własnego eBGP. Trzeba połączyć filtrowanie przez `tag` (`tag 65100` odrzucany przy powrocie) z polityką `import` OSPF ustawiającą `from route-type external then preference 180` w całej domenie.'
        },
        {
          q: 'Czym różnią się GRES, NSR i Graceful Restart w obudowie MX z dwoma RE oraz dlaczego nigdy nie wolno włączać NSR razem z Graceful Restart?',
          a: 'GRES zachowuje stan jądra (`ksyncd`) i przekazywanie PFE podczas przełączenia RE, natomiast NSR replikuje żywy stan procesów `rpd`/TCP na Backup RE tak, aby sąsiedzi w ogóle nie odczuli awarii (bez wymogu wsparcia po stronie sąsiadów). Graceful Restart z kolei wyłącza lokalne demony i liczy na sąsiadów jako helperów GR. Włączenie obu jednocześnie powoduje konflikt operacyjny; rdzenie dual-RE używają GRES + NSR + `commit synchronize`.'
        }
      ],
      labExercise: {
        title: 'Laboratorium tagowania wzajemnej redystrybucji i testów wstępnych Dual-RE NSR',
        objectives: [
          'Zaobserwować pierwszeństwo pętli zwrotnej Junos OSPF External (`150`) vs BGP (`170`) i naprawić je przez `tag` + `preference 180`.',
          'Zweryfikować polecenia gotowości GRES/NSR (`show system switchover` i `show task replication`).'
        ],
        steps: [
          'Skonfiguruj Hub-1 i Hub-2 redystrybuujące `/24` oddziału z eBGP do OSPF Area 0; sprawdź `show route` na Hub-2, obserwując jak `[OSPF/150]` wyprzedza `[BGP/170]`.',
          'Zastosuj ochronę przed pętlą `tag 65100` i `OSPF-PREF-FIX` (`preference 180` dla `external`), a potem potwierdź natychmiastowy powrót `[BGP/170]` jako trasy aktywnej.',
          'Zweryfikuj składnię `commit synchronize`, `graceful-switchover` i `nonstop-routing` poleceniem `commit check`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 17: junos-srx-flowd-addrbook-apps
  // =========================================================================
  regTopic(
    'juniper',
    'junos-srx-flowd-addrbook-apps',
    {
      title: 'Внутрішня робота SRX flowd: пошук сесій, Global проти Zone Address Books та обʼєкти Application',
      designBrief: 'Простежуйте конвеєр first-path проти fast-path у SRX flowd, стандартизуйтесь на global address-book із привʼязаними зонами замість спадкових по-зонних книг та уникайте невідповідності таймаутів TCP/UDP.',
      overview: 'На відміну від зонних фаєрволів Cisco IOS-XE або stateless маршрутизаторів, Juniper SRX виконує інспекцію безпеки всередині спеціалізованого багатопотокового пакетного рушія `flowd` (потоки пересилання `SPU`/vSRX). Кожен транзитний пакет проходить детермінований пошук у таблиці сесій `fast-path` (`6-tuple`) або конвеєр `first-path` (Screens -> Static/Dest NAT -> Route Lookup -> Zone Security Policy -> Source NAT -> створення сесії). Розуміння станів сесій `flowd`, сучасної моделі `security address-book global` проти застарілих книг у кожній зоні та `junos-defaults` проти власних `applications` усуває типові помилки коміту й раптові розриви.',
      keyConcepts: [
        {
          term: 'First-Path (Slowpath) проти Fast-Path у `flowd`',
          detail: 'Перший пакет не знаходить запису в хеш-таблиці сесій `flowd` і запускає повний конвеєр First-Path (Screens, NAT, RIB/FIB пошук маршруту, Security Policy, ALG/AppID та створення двонапрямної сесії). Наступні пакети збіжного `(src-ip, dst-ip, src-port, dst-port, protocol, ingress-zone/routing-instance)` проходять швидкісним Fast-Path напряму.'
        },
        {
          term: 'Global проти застарілих по-зонних Address Books (конфлікт `Cannot attach...`)',
          detail: 'Старий SRX зберігав `address-book` всередині `[edit security zones security-zone <NAME> address-book]`, не даючи повторно використовувати обʼєкти між зонами. Сучасний Junos вимагає `[edit security address-book global]` (або іменовані книги, приєднані до кількох зон). **КРИТИЧНА ПАСТКА:** не можна змішувати стару локальну `address-book` усередині зони з `global` політиками чи глобальною адресною книгою — `commit check` заблокує конфігурацію!'
        },
        {
          term: '`junos-defaults` проти власних Applications і таймери неактивності',
          detail: 'Junos містить сотні вбудованих застосунків `junos-*` (`junos-https`, `junos-dns-udp`, `junos-ssh`). Кастомні застосунки під `[edit applications application <NAME>]` вимагають явних `protocol`, `destination-port` та `inactivity-timeout` (типовий таймаут TCP-сесії 1800с; UDP — 60с; довготривалі БД/SMB потребують тюнінгу `inactivity-timeout`).'
        },
        {
          term: '`host-inbound-traffic` проти транзитних політик безпеки',
          detail: 'Трафік, адресований **самому SRX** (SSH, BGP, OSPF, IKE, ping на `reth0.0`), контролюється через `host-inbound-traffic` під вхідною `security-zone`, а НЕ транзитними політиками `from-zone X to-zone Y`! Пропущений `system-services ike` чи `protocols bgp` тихо дропає control plane навіть за наявності транзитного правила `any-any permit`.'
        }
      ],
      architectureDetails: [
        'Порядок обчислення зонних і глобальних політик безпеки: SRX перевіряє політики `(from-zone A to-zone B)` згори донизу першими; ЛИШЕ якщо жодне правило в цій парі зон не збіглося, оцінка переходить до `[edit security policies global]`, і нарешті до `[edit security policies default-policy deny-all]`. Ніколи не ставте загальний `deny-all` у `from-zone A to-zone B`, якщо хочете, щоб спрацьовували правила з `global`!',
        'TCP SYN-Check та дропи при асиметричній маршрутизації: типово `flowd` застосовує `tcp-syn-check` (відкидає пакети з середини TCP-сесії без наявного запису — наприклад, SYN-ACK, що прибув на інший фаєрвол). Перевіряйте `show security flow statistics` (`TCP syn check failed` / `No session`), перш ніж послаблювати `tcp-syn-check` глобально.',
        'Передумови та попередження про операційний ризик: ніколи не переносьте живий SRX зі старих по-зонних адресних книг до `security address-book global` частинами в окремих комітах — посилання на адресу в зоні, яка ще тримає локальну `address-book`, не пройде `commit check`. Переносьте всі адресні обʼєкти в `global` і видаляйте по-зонні книги атомарно в одному коміті з `show | compare` і `commit confirmed 5`.',
        'Детермінований відкат: збережіть `request system configuration rescue save` перед рефакторингом політик/адресних книг, редагуйте в `configure private`, перевіряйте активні потоки через `show security flow session` та `show security policies hit-count` і відкочуйте `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Сучасна глобальна Address-Book SRX, таймаут власного застосунку та посилення Zone Inbound',
        'Перевірка таблиці сесій flowd, лічильників влучань і дропів пакетів'
      ],
      expected: 'Simulated evidence: `show security flow session destination-prefix 10.20.40.10` показує `Policy name: ALLOW-PGSQL/12` зі зміненим `Timeout: 3588`с (із `inactivity-timeout 3600`), підтверджуючи двонапрямний стан `In`/`Out` між `reth1.0` і `reth2.0`.',
      troubleshooting: [
        {
          symptom: 'Commit завершується помилкою `error: Zone TRUST cannot have a local address book when global address book is referenced`',
          causes: [
            'Стара конфігурація ще містить `[edit security zones security-zone TRUST address-book ...]`, тоді як нові політики посилаються на обʼєкти з `[edit security address-book global]`.'
          ],
          resolution: [
            'Експортуйте по-зонні записи (`show security zones security-zone TRUST address-book | display set`), перестворіть їх під `set security address-book global` і видаліть по-зонний блок `address-book` в одному і тому ж candidate-коміті.',
            'Переконайтеся в чистоті через `commit check` перед виконанням commit.'
          ]
        },
        {
          symptom: 'Піринг BGP або IPsec IKE на loopback/інтерфейс SRX тихо падає попри політику `from-zone UNTRUST to-zone TRUST` із дозволом усього трафіку',
          causes: [
            'Трафік до самого SRX (`self` / `junos-host`) регулюється параметром `host-inbound-traffic` на інтерфейсі вхідної `security-zone`, а не транзитними політиками.'
          ],
          resolution: [
            'Перевірте `show security zones security-zone <zone>` на відсутність `protocols bgp` або `system-services ike` у `host-inbound-traffic`.',
            'Додайте потрібний сервіс (`set security zones security-zone UNTRUST interfaces reth0.0 host-inbound-traffic system-services ike`) і перевірте встановлення сесій.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як SRX визначає, чи підпадає трафік під `host-inbound-traffic`, чи під транзитну політику `from-zone ... to-zone ...`?',
          a: 'Під час First-Path пошуку маршруту у `flowd`, якщо IP призначення належить локально самому SRX (IP інтерфейсу, `lo0`, локальний шлюз NAT/VPN), SRX перевіряє `host-inbound-traffic` (`system-services` / `protocols`) на вхідній `security-zone` (або правила `from-zone ... to-zone junos-host`, якщо налаштовані) замість звичайних транзитних політик. Транзитний трафік, що маршрутизується *крізь* SRX, перевіряється політиками `from-zone <in> to-zone <out>`.'
        },
        {
          q: 'Чому Juniper наполегливо рекомендує `security address-book global` замість старих по-зонних адресних книг і яка пастка виникає під час міграції?',
          a: 'По-зонні книги дублюють однакові IP-обʼєкти в кожній зоні та не дозволяють `global` політикам безпеки спільно використовувати адреси. `security address-book global` централізує обʼєкти для всіх зон — проте Junos забороняє одночасну наявність локальної книги на зоні та посилань на глобальну книгу в політиках цієї зони, тож перенесення обʼєктів у `global` і видалення старої книги має відбутися одним атомарним комітом.'
        }
      ],
      labExercise: {
        title: 'Рефакторинг Global Address-Book SRX та лабораторна з таймаутів сесій flowd',
        objectives: [
          'Конвертувати стару по-зонну конфігурацію address-book у `security address-book global`.',
          'Спостерігати різницю між `host-inbound-traffic` і транзитними політиками у `show security flow session`.'
        ],
        steps: [
          'Перенесіть `APP-SERVERS` і `DB-CLUSTER` у `security address-book global` і застосуйте `CUSTOM-PGSQL` (`inactivity-timeout 3600`).',
          'Тимчасово приберіть `host-inbound-traffic system-services ping` на `TRUST` і переконайтеся, що ping на шлюз SRX блокується попри транзитну політику `any-any`, а потім поверніть `ping`.',
          'Перевірте активні таймаути сесій і приріст `hit-count` через `show security flow session` та `show security policies hit-count`.'
        ]
      }
    },
    {
      title: 'Wnętrze SRX flowd: wyszukiwanie sesji, Global vs Zone Address Books i obiekty Application',
      designBrief: 'Śledź potok first-path vs fast-path w SRX flowd, standaryzuj konfigurację na global address-book z podpiętymi strefami zamiast starszych ksiąg per strefa i zapobiegaj rozjazdom timeoutów TCP/UDP.',
      overview: 'W przeciwieństwie do strefowych zapór Cisco IOS-XE czy bezstanowych routerów, Juniper SRX wymusza bezpieczeństwo w dedykowanym wielowątkowym silniku pakietowym `flowd` (wątki przekazywania `SPU`/vSRX). Każdy pakiet tranzytowy przechodzi deterministyczne dopasowanie sesji `fast-path` (`6-tuple`) lub potok `first-path` (Screens -> Static/Dest NAT -> Route Lookup -> Zone Security Policy -> Source NAT -> alokacja sesji). Zrozumienie stanów sesji `flowd`, nowoczesnego modelu `security address-book global` vs starych ksiąg strefowych oraz `junos-defaults` vs własnych `applications` zapobiega blokadom commitów i nagłym przerwom.',
      keyConcepts: [
        {
          term: 'First-Path (Slowpath) vs Fast-Path w `flowd`',
          detail: 'Pierwszy pakiet nie trafia w tablicę haszową sesji `flowd` i uruchamia pełną ścieżkę First-Path (Screens, NAT, sprawdzenie trasy RIB/FIB, Security Policy, ALG/AppID oraz utworzenie dwukierunkowej sesji). Kolejne pakiety pasujące do `(src-ip, dst-ip, src-port, dst-port, protocol, ingress-zone/routing-instance)` idą bezpośrednio szybkim torem Fast-Path.'
        },
        {
          term: 'Global vs starsze strefowe Address Books (konflikt `Cannot attach...`)',
          detail: 'Starsze SRX trzymały `address-book` wewnątrz `[edit security zones security-zone <NAME> address-book]`, uniemożliwiając współdzielenie obiektów między strefami. Nowoczesny Junos zaleca `[edit security address-book global]` (lub nazwane księgi przypięte do wielu stref). **KRYTYCZNA PUŁAPKA:** nie wolno mieszać starej księgi per strefa wewnątrz strefy z politykami `global` lub globalną księgą adresową — `commit check` odrzuci taki układ!'
        },
        {
          term: '`junos-defaults` vs własne Applications i timery bezczynności',
          detail: 'Junos dostarcza setki wbudowanych aplikacji `junos-*` (`junos-https`, `junos-dns-udp`, `junos-ssh`). Własne aplikacje pod `[edit applications application <NAME>]` wymagają jawnych pól `protocol`, `destination-port` oraz `inactivity-timeout` (domyślny timeout TCP to 1800s; UDP to 60s — długotrwałe sesje DB/SMB wymagają dostrojenia `inactivity-timeout`).'
        },
        {
          term: '`host-inbound-traffic` vs tranzytowe polityki bezpieczeństwa',
          detail: 'Ruch kierowany **do samego SRX** (SSH, BGP, OSPF, IKE, ping na `reth0.0`) jest kontrolowany przez `host-inbound-traffic` pod wejściową `security-zone`, a NIE przez polityki tranzytowe `from-zone X to-zone Y`! Brak `system-services ike` lub `protocols bgp` po cichu odrzuca ruch sterujący nawet przy regule tranzytowej `any-any permit`.'
        }
      ],
      architectureDetails: [
        'Kolejność ewaluacji polityk strefowych i globalnych: SRX sprawdza polityki `(from-zone A to-zone B)` od góry do dołu jako pierwsze; TYLKO jeśli żadna reguła w tej parze stref nie pasuje, ocena przechodzi do `[edit security policies global]`, a ostatecznie do `[edit security policies default-policy deny-all]`. Nigdy nie wstawiaj ogólnego `deny-all` w `from-zone A to-zone B`, jeśli chcesz, by reguły `global` zadziałały potem!',
        'TCP SYN-Check i odrzucenia przy routingu asymetrycznym: domyślnie `flowd` wymusza `tcp-syn-check` (odrzuca pakiety ze środka sesji TCP bez istniejącego wpisu — np. SYN-ACK wracający na inną zaporę). Sprawdzaj `show security flow statistics` (`TCP syn check failed` / `No session`), zanim globalnie rozluźnisz `tcp-syn-check`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie migruj produkcyjnego SRX ze strefowych ksiąg adresowych do `security address-book global` na raty w osobnych commitach — odwołanie do adresu w strefie wciąż posiadającej lokalną `address-book` zablokuje `commit check`. Przenieś wszystkie obiekty do `global` i usuń stare księgi strefowe atomowo w jednym commicie z `show | compare` i `commit confirmed 5`.',
        'Deterministyczny rollback: zapisz `request system configuration rescue save` przed refaktoryzacją polityk/ksiąg adresowych, edytuj w `configure private`, kontroluj aktywne przepływy przez `show security flow session` oraz `show security policies hit-count` i wycofuj `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Nowoczesna globalna Address-Book SRX, timeout własnej aplikacji i utwardzenie Zone Inbound',
        'Inspekcja tablicy sesji flowd, liczników trafień i odrzuceń pakietów'
      ],
      expected: 'Simulated evidence: `show security flow session destination-prefix 10.20.40.10` wyświetla `Policy name: ALLOW-PGSQL/12` z dostrojonym `Timeout: 3588`s (z `inactivity-timeout 3600`), potwierdzając dwukierunkowy stan `In`/`Out` przez `reth1.0` oraz `reth2.0`.',
      troubleshooting: [
        {
          symptom: 'Commit kończy się błędem `error: Zone TRUST cannot have a local address book when global address book is referenced`',
          causes: [
            'Stara konfiguracja nadal zawiera `[edit security zones security-zone TRUST address-book ...]`, podczas gdy nowe polityki wskazują obiekty z `[edit security address-book global]`.'
          ],
          resolution: [
            'Wyeksportuj wpisy strefowe (`show security zones security-zone TRUST address-book | display set`), utwórz je pod `set security address-book global` i usuń blok strefowy `address-book` w tym samym commicie candidate.',
            'Sprawdź poprawność przez `commit check` przed zatwierdzeniem.'
          ]
        },
        {
          symptom: 'Sesja BGP lub IPsec IKE na loopback/interfejs SRX cicho zawodzi mimo reguły `from-zone UNTRUST to-zone TRUST` zezwalającej na cały ruch',
          causes: [
            'Ruch kierowany do samego SRX (`self` / `junos-host`) podlega ustawieniom `host-inbound-traffic` na interfejsie wejściowej `security-zone`, a nie politykom tranzytowym.'
          ],
          resolution: [
            'Sprawdź `show security zones security-zone <zone>` pod kątem brakujących `protocols bgp` lub `system-services ike` w `host-inbound-traffic`.',
            'Dodaj wymaganą usługę (`set security zones security-zone UNTRUST interfaces reth0.0 host-inbound-traffic system-services ike`) i potwierdź zestawienie sesji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak SRX rozstrzyga, czy dany ruch podlega regułom `host-inbound-traffic`, czy polityce bezpieczeństwa `from-zone ... to-zone ...`?',
          a: 'Podczas wyszukiwania trasy w First-Path `flowd`, jeśli docelowe IP należy lokalnie do samego SRX (IP interfejsu, `lo0`, lokalne IP bramy NAT/VPN), SRX sprawdza `host-inbound-traffic` (`system-services` / `protocols`) na wejściowej `security-zone` (lub reguły `from-zone ... to-zone junos-host`, jeśli istnieją) zamiast zwykłych polityk tranzytowych. Ruch tranzytowy przechodzący *przez* SRX podlega politykom `from-zone <in> to-zone <out>`.'
        },
        {
          q: 'Dlaczego Juniper stanowczo zaleca `security address-book global` zamiast starych ksiąg per strefa i jaka pułapka czyha podczas migracji?',
          a: 'Księgi strefowe wymuszają duplikowanie tych samych obiektów IP w każdej strefie i blokują współdzielenie adresów przez polityki `global`. `security address-book global` centralizuje obiekty dla wszystkich stref — jednak Junos zabrania jednoczesnego istnienia lokalnej księgi strefowej i odwołań do księgi globalnej w tej samej strefie, więc przeniesienie obiektów do `global` oraz usunięcie starej księgi musi nastąpić w jednym atomowym commicie.'
        }
      ],
      labExercise: {
        title: 'Refaktoryzacja Global Address-Book SRX i laboratorium timeoutów sesji flowd',
        objectives: [
          'Przekonwertować starszą konfigurację strefowej księgi adresowej na `security address-book global`.',
          'Zaobserwować różnicę egzekwowania `host-inbound-traffic` vs polityki tranzytowe w `show security flow session`.'
        ],
        steps: [
          'Przenieś `APP-SERVERS` oraz `DB-CLUSTER` do `security address-book global` i podepnij `CUSTOM-PGSQL` (`inactivity-timeout 3600`).',
          'Usuń tymczasowo `host-inbound-traffic system-services ping` ze strefy `TRUST` i zweryfikuj, że ping na bramę SRX odpada mimo polityki tranzytowej `any-any`, po czym przywróć `ping`.',
          'Zweryfikuj aktywne timeouty sesji i wzrost `hit-count` przez `show security flow session` oraz `show security policies hit-count`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 18: junos-srx-nat-source-dest-static
  // =========================================================================
  regTopic(
    'juniper',
    'junos-srx-nat-source-dest-static',
    {
      title: 'Глибокий розбір конвеєра SRX NAT: Source NAT, Destination NAT + Proxy-ARP та порядок Static NAT',
      designBrief: 'Опануйте точний порядок виконання SRX NAT (Static -> Destination -> Route -> Policy -> Source), розраховуйте пули Source NAT проти PAT-перевантаження та усувайте чорні діри VIP обовʼязковими привʼязками proxy-arp.',
      overview: 'Діагностика NAT на Juniper SRX найчастіше гальмує тоді, коли інженери плутають, **яку саме IP-адресу** (до NAT чи після NAT) бачать маршрутизація й політика безпеки! Оскільки SRX виконує **Static NAT** і **Destination NAT** *до* пошуку маршруту та оцінки політики безпеки — тоді як **Source NAT** виконується *після* політики безпеки — політика завжди перевіряє **pre-NAT source IP** і **post-NAT destination IP** (та post-DNAT вихідну зону!). Додавання `security nat proxy-arp` замикає пазл скрізь, де VIP/пули NAT лежать у підмережі untrust без прямої привʼязки на фізичних інтерфейсах.',
      keyConcepts: [
        {
          term: 'Точний порядок операцій SRX NAT',
          detail: '1) Screens -> 2) **Static NAT** (пряма трансляція призначення) -> 3) **Destination NAT** -> 4) **Route Lookup** (використовує post-DNAT IP призначення для вибору вихідного інтерфейсу та вихідної зони!) -> 5) **Security Policy** (оцінює **pre-NAT src IP** + **post-NAT dst IP** + вихідну зону!) -> 6) **Source NAT** (і зворотна source-трансляція Static NAT) -> 7) Встановлення сесії.'
        },
        {
          term: 'Source NAT (`interface` PAT проти `pool` із `port-overloading`)',
          detail: '`source-nat interface` транслює вихідний трафік в IP вихідного фізичного/reth інтерфейсу (~64k портів PAT максимум). Високонавантажені корпоративні периметри вимагають `source-nat pool` (`address <range>`, `port deterministic` / `port no-translation` / `overflow-pool`) проти вичерпання портів PAT (`show security nat source pool all`).'
        },
        {
          term: 'Destination NAT (`pool` + `rule-set from zone`)',
          detail: 'Вхідний DNAT збігається за `from zone UNTRUST` (або `from routing-instance`), переводить `203.0.113.50:443 -> 172.16.50.10:8443` через `destination pool`, а далі передає пакет маршрутизації (`172.16.50.10` -> зона `DMZ`) та політиці (`from-zone UNTRUST to-zone DMZ`, де збігається `172.16.50.10`!).'
        },
        {
          term: 'Static NAT (`static rule-set`) та обовʼязковий `proxy-arp`',
          detail: 'Static NAT утворює двонапрямне зіставлення 1:1 (`static-nat prefix 172.16.50.20/32` для вхідного `203.0.113.51/32`) — автоматично створюючи й зворотне правило SNAT! Якщо будь-яка IP-адреса Static, Destination чи Source NAT входить у підключену untrust-підмережу без призначення на `reth0.0`, ОБОВʼЯЗКОВО додайте `security nat proxy-arp interface reth0.0 address <ip>`, інакше ARP-запити провайдера залишаться без відповіді.'
        }
      ],
      architectureDetails: [
        'Перекриття rule-set та пріоритет правил: усередині `security nat source`/`destination`/`static` SRX обирає контекст `rule-set` (`from`/`to`) і переглядає правила згори донизу. Зауважте: Static NAT має абсолютний пріоритет над Destination NAT, і коли Static NAT збігається на вході, правила Source NAT для зворотного потоку пропускаються, щоб не виник подвійний NAT без явного наміру (`source-nat off`).',
        'Моніторинг вичерпання портів PAT (`pool-utilization-alarm`): на великих кампусних NAT-шлюзах одна IP-адреса вміщує `~64,511` робочих TCP/UDP портів на 5-кортеж призначення (або спільно при `address-pooling paired`). Налаштуйте `set security nat source pool-utilization-alarm raise-threshold 80` і підключіть `overflow-pool` (`interface` або додатковий пул IP) проти ранкових відмов вихідного доступу.',
        'Передумови та попередження про операційний ризик: ніколи не ставте широке правило `source-nat` вище правила виключення IPsec VPN `no-nat` (`then source-nat off`), коли ваші VPN-піри знаходяться в зоні `UNTRUST` (`st0` або тунельний трафік). Інакше вихідний міжфіліальний трафік першим збіжиться з інтернет-PAT і буде заНАТений до шифрування або не пройде політику!',
        'Детермінований відкат: готуйте NAT-пули, `proxy-arp` та відповідні post-DNAT політики безпеки разом в одному коміті `configure private` з `commit confirmed 3`; перевіряйте лічильники через `show security nat destination rule all`, `show security nat source summary` і `show security flow session` (`In:` проти `Out:` кортежів) та відкочуйте `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Повна матриця SRX NAT: Source Pool + VPN No-NAT, Dest NAT + Post-DNAT Policy + Proxy-ARP і Static 1:1',
        'Перевірка лічильників влучань NAT, вичерпання пулу та двонапрямних трансляцій'
      ],
      expected: 'Simulated evidence (Приклад конфігурації — не тестовано на фізичному пристрої): `show security nat destination rule all` збільшує `Translation hits` на `R1-WEB-8443`, `show security flow session destination-prefix 203.0.113.50` показує `In: 203.0.113.50/443 -> Out: 172.16.50.10/8443`, `show security flow session source-prefix 10.10.10.50` перекладає вихід на `203.0.113.61/21409` з `POOL-INET-PAT`, а `show security nat proxy-arp` підтверджує ARP для `203.0.113.50/32`, `203.0.113.51/32` та `203.0.113.60/30`.',
      troubleshooting: [
        {
          symptom: 'Вхідне правило Static NAT або Destination NAT показує `Translation hits: 0`, коли зовнішні клієнти звертаються до `203.0.113.51`',
          causes: [
            'Відсутній `security nat proxy-arp interface reth0.0 address 203.0.113.51/32`, через що маршрутизатор ISP тримає запис ARP у стані `Incomplete`.'
          ],
          resolution: [
            'Перевірте розвʼязання ARP з боку провайдера та `show security nat proxy-arp` на SRX.',
            'Додайте `set security nat proxy-arp interface reth0.0 address 203.0.113.51/32`, закомітьте та знову перевірте лічильники вхідних трансляцій.'
          ]
        },
        {
          symptom: 'Лічильники трансляції Destination NAT зростають, але вхідні зʼєднання все одно зазнають таймауту (`SYN` відкидається)',
          causes: [
            'Політика безпеки `from-zone UNTRUST to-zone DMZ` збігалася з публічним VIP (`203.0.113.50`) замість **post-DNAT** приватної IP (`172.16.50.10`), спричиняючи дроп за default-deny на етапі політики.'
          ],
          resolution: [
            'Перевірте `show security policies hit-count`, `flow traceoptions` або `show security flow session`.',
            'Змініть destination-address у політиці `to-zone DMZ` на `172.16.50.10/32` (post-NAT IP) і переконайтеся у встановленні сесій.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Простежте точний пакетний конвеєр SRX для потоку, що проходить і Destination NAT, і Source NAT — яку IP-адресу перевіряє політика безпеки?',
          a: 'На SRX Static NAT і Destination NAT виконуються *до* пошуку маршруту й оцінки політики безпеки, тоді як Source NAT — *після* політики безпеки. Тому політика безпеки завжди перевіряє **pre-NAT source IP** (`10.x` або IP клієнта інтернету) і **post-NAT destination IP** (`172.16.x` внутрішня адреса сервера) у post-DNAT вихідній зоні.'
        },
        {
          q: 'Чому корпоративний SRX із вихідним інтернет-PAT мусить явно розміщувати правило виключення `then source-nat off` вище правила інтернет-PAT для корпоративних/VPN підмереж?',
          a: 'Оскільки `flowd` перевіряє Source NAT rule-set згори донизу (`from zone TRUST to zone UNTRUST` або `VPN`), якщо корпоративна чи партнерська підмережа виходить через інтерфейс у тій самій зоні або перетинається з широким збігом `0.0.0.0/0`, загальне правило PAT підмінить приватну IP-адресу джерела до шифрування чи партнерського пірингу — ламаючи звʼязок без першочергового виключення через `then source-nat off`.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з порядку правил SRX NAT і траблшутингу Proxy-ARP',
        objectives: [
          'Перевірити порядок виключення `source-nat off` над інтернет-PAT.',
          'Розрізнити відсутній `proxy-arp` і падіння на post-DNAT політиці безпеки через `show security nat` і `show security flow session`.'
        ],
        steps: [
          'Налаштуйте `RS-STATIC` (`203.0.113.51 <-> 172.16.50.20`) БЕЗ `proxy-arp` і зафіксуйте нульові влучання NAT із зовнішнього хоста.',
          'Додайте `proxy-arp` на `reth0.0`, лишивши політику `UNTRUST -> DMZ` спрямованою на `203.0.113.51` — спостерігайте приріст NAT hits при подальшому блокуванні на політиці безпеки.',
          'Оновіть призначення в політиці на `172.16.50.20`, підтвердьте встановлення сесії та перегляньте кортежі `In`/`Out` у `show security flow session`.'
        ]
      }
    },
    {
      title: 'Głęboka analiza potoku SRX NAT: Source NAT, Destination NAT + Proxy-ARP i kolejność Static NAT',
      designBrief: 'Opanuj dokładną kolejność wykonania SRX NAT (Static -> Destination -> Route -> Policy -> Source), wymiaruj pule Source NAT vs przeciążenie PAT i eliminuj czarne dziury VIP przez obowiązkowy proxy-arp.',
      overview: 'Rozwiązywanie problemów z NAT na Juniper SRX zawodzi najczęściej wtedy, gdy inżynierowie mylą, **który adres IP** (pre-NAT czy post-NAT) jest sprawdzany przez routing i politykę bezpieczeństwa! Ponieważ SRX wykonuje **Static NAT** i **Destination NAT** *przed* sprawdzeniem trasy i oceną polityki — podczas gdy **Source NAT** wykonuje się *po* polityce bezpieczeństwa — reguła firewall zawsze analizuje **pre-NAT source IP** oraz **post-NAT destination IP** (i wyjściową strefę post-DNAT!). Konfiguracja `security nat proxy-arp` domyka układ tam, gdzie VIP-y/pule NAT współdzielą podsieć untrust bez bezpośredniego przypisania do interfejsów.',
      keyConcepts: [
        {
          term: 'Dokładna kolejność operacji SRX NAT',
          detail: '1) Screens -> 2) **Static NAT** (translacja docelowa w przód) -> 3) **Destination NAT** -> 4) **Route Lookup** (używa docelowego IP post-DNAT do wyboru interfejsu i strefy wyjściowej!) -> 5) **Security Policy** (ocenia **pre-NAT src IP** + **post-NAT dst IP** + strefę wyjściową!) -> 6) **Source NAT** (oraz odwrotna translacja źródłowa Static NAT) -> 7) Zapis sesji.'
        },
        {
          term: 'Source NAT (`interface` PAT vs `pool` z `port-overloading`)',
          detail: '`source-nat interface` tłumaczy ruch wychodzący na IP interfejsu fizycznego/reth (~64k portów PAT maks.). Obciążone brzegi korporacyjne wymagają `source-nat pool` (`address <range>`, `port deterministic` / `port no-translation` / `overflow-pool`), by uniknąć wyczerpania portów PAT (`show security nat source pool all`).'
        },
        {
          term: 'Destination NAT (`pool` + `rule-set from zone`)',
          detail: 'Przychodzący DNAT dopasowuje `from zone UNTRUST` (lub `from routing-instance`), tłumaczy `203.0.113.50:443 -> 172.16.50.10:8443` przez `destination pool`, a następnie przekazuje pakiet do Routingu (`172.16.50.10` -> strefa `DMZ`) i Polityki (`from-zone UNTRUST to-zone DMZ` dopasowującej `172.16.50.10`!).'
        },
        {
          term: 'Static NAT (`static rule-set`) i obowiązkowy `proxy-arp`',
          detail: 'Static NAT tworzy dwukierunkowe mapowanie 1:1 (`static-nat prefix 172.16.50.20/32` dla przychodzącego `203.0.113.51/32`) — automatycznie tworząc też regułę zwrotną SNAT! Gdy dowolny adres Static, Destination lub Source NAT leży w podłączonej podsieci untrust bez konfiguracji na `reth0.0`, MUSISZ dodać `security nat proxy-arp interface reth0.0 address <ip>`, inaczej zapytania ARP operatora pozostaną bez odpowiedzi.'
        }
      ],
      architectureDetails: [
        'Nakładanie się rule-setów i kolejność reguł: w obrębie `security nat source`/`destination`/`static` SRX dopasowuje kontekst `rule-set` (`from`/`to`) i ewaluuje reguły od góry do dołu. Uwaga: Static NAT ma absolutne pierwszeństwo przed Destination NAT, a gdy Static NAT dopasuje ruch przychodzący, reguły Source NAT są pomijane dla przepływu powrotnego, by uniknąć przypadkowego podwójnego NAT (`source-nat off`).',
        'Monitorowanie wyczerpania portów PAT (`pool-utilization-alarm`): na dużych bramach kampusowych jeden adres IP mieści `~64,511` portów TCP/UDP na 5-krotkę docelową (lub wspólnie przy `address-pooling paired`). Ustaw `set security nat source pool-utilization-alarm raise-threshold 80` i dodaj `overflow-pool` (`interface` lub zapasową pulę IP), by uniknąć nagłych blokad ruchu wychodzącego.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie umieszczaj szerokiej reguły `source-nat` powyżej reguły wyłączenia IPsec VPN `no-nat` (`then source-nat off`), gdy tunele VPN lub partnerzy znajdują się w strefie `UNTRUST` (`st0`). Inaczej ruch oddział-oddział najpierw trafi w internetowy PAT i zostanie przetłumaczony przed szyfrowaniem lub nie dopasuje polityki!',
        'Deterministyczny rollback: pule NAT, `proxy-arp` oraz odpowiadające polityki bezpieczeństwa post-DNAT przygotuj razem w jednym commicie `configure private` z `commit confirmed 3`; weryfikuj liczniki przez `show security nat destination rule all`, `show security nat source summary` i `show security flow session` (krotki `In:` vs `Out:`) oraz wycofuj przez `rollback 1` + `commit`.'
      ],
      cliTitles: [
        'Kompletna macierz SRX NAT: Source Pool + VPN No-NAT, Dest NAT + polityka Post-DNAT + Proxy-ARP i Static 1:1',
        'Inspekcja liczników trafień NAT, wyczerpania pul i dwukierunkowych translacji'
      ],
      expected: 'Simulated evidence (Przykładowa konfiguracja — nie przetestowano na fizycznym urządzeniu): `show security nat destination rule all` zlicza `Translation hits` na `R1-WEB-8443`, `show security flow session destination-prefix 203.0.113.50` mapuje `In: 203.0.113.50/443 -> Out: 172.16.50.10/8443`, `show security flow session source-prefix 10.10.10.50` mapuje wyjście na `203.0.113.61/21409` z `POOL-INET-PAT`, a `show security nat proxy-arp` potwierdza ARP dla `203.0.113.50/32`, `203.0.113.51/32` oraz `203.0.113.60/30`.',
      troubleshooting: [
        {
          symptom: 'Przychodząca reguła Static NAT lub Destination NAT wykazuje `Translation hits: 0`, gdy zewnętrzni klienci łączą się z `203.0.113.51`',
          causes: [
            'Brak `security nat proxy-arp interface reth0.0 address 203.0.113.51/32`, przez co router operatora utrzymuje wpis ARP w stanie `Incomplete`.'
          ],
          resolution: [
            'Zweryfikuj rozwiązywanie ARP po stronie operatora oraz sprawdź `show security nat proxy-arp` na SRX.',
            'Dodaj `set security nat proxy-arp interface reth0.0 address 203.0.113.51/32`, wykonaj commit i ponownie sprawdź liczniki trafień.'
          ]
        },
        {
          symptom: 'Liczniki translacji Destination NAT rosną, lecz połączenia przychodzące nadal wygasają (`SYN` odrzucany)',
          causes: [
            'Polityka bezpieczeństwa `from-zone UNTRUST to-zone DMZ` dopasowywała publiczny VIP (`203.0.113.50`) zamiast prywatnego IP **post-DNAT** (`172.16.50.10`), wpadając w domyślne odrzucenie na etapie polityki.'
          ],
          resolution: [
            'Sprawdź `show security policies hit-count`, `flow traceoptions` lub `show security flow session`.',
            'Zmień destination-address w polityce `to-zone DMZ` na `172.16.50.10/32` (IP post-NAT) i potwierdź zestawienie sesji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź dokładny potok pakietu w SRX dla przepływu przechodzącego jednocześnie przez Destination NAT i Source NAT — który adres IP ocenia polityka bezpieczeństwa?',
          a: 'W SRX Static NAT i Destination NAT działają *przed* sprawdzeniem trasy i oceną polityki bezpieczeństwa, podczas gdy Source NAT działa *po* polityce bezpieczeństwa. Dlatego polityka bezpieczeństwa zawsze ocenia **źródłowe IP pre-NAT** (`10.x` lub IP klienta internetowego) oraz **docelowe IP post-NAT** (`172.16.x` wewnętrzny adres serwera) dla wyjściowej strefy post-DNAT.'
        },
        {
          q: 'Dlaczego korporacyjny SRX wykonujący internetowy PAT powinien jawnie umieścić regułę wyjątku `then source-nat off` powyżej reguły PAT dla podsieci firmowych/VPN?',
          a: 'Ponieważ `flowd` przetwarza reguły Source NAT od góry do dołu (`from zone TRUST to zone UNTRUST` lub `VPN`), jeśli podsieć firmowa lub partnerska wychodzi przez interfejs w tej samej strefie lub nakłada się na szeroki warunek `0.0.0.0/0`, ogólna reguła PAT zamieni prywatne IP źródłowe przed szyfrowaniem albo ruchem partnerskim — psując połączenie bez wcześniejszego wykluczenia `then source-nat off`.'
        }
      ],
      labExercise: {
        title: 'Laboratorium kolejności reguł SRX NAT i diagnostyki Proxy-ARP',
        objectives: [
          'Zweryfikować kolejność wyjątku `source-nat off` ponad internetowym PAT.',
          'Rozróżnić brakujący `proxy-arp` od odrzucenia na polityce bezpieczeństwa post-DNAT za pomocą `show security nat` i `show security flow session`.'
        ],
        steps: [
          'Skonfiguruj `RS-STATIC` (`203.0.113.51 <-> 172.16.50.20`) BEZ `proxy-arp` i potwierdź zerowe trafienia NAT z zewnętrznego hosta testowego.',
          'Dodaj `proxy-arp` na `reth0.0`, pozostawiając politykę `UNTRUST -> DMZ` skierowaną na `203.0.113.51` — zaobserwuj przyrost trafień NAT przy dalszym odrzucaniu na polityce bezpieczeństwa.',
          'Zmień cel w polityce na `172.16.50.20`, potwierdź nawiązanie sesji i sprawdź krotki `In`/`Out` w `show security flow session`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 19: junos-srx-mnha-vs-chassis-cluster
  // =========================================================================
  regTopic(
    'juniper',
    'junos-srx-mnha-vs-chassis-cluster',
    {
      title: 'SRX Multinode High Availability (MNHA) через L3 ICL/SRG проти застарілого L2 Chassis Cluster',
      designBrief: 'Проєктуйте сучасну Layer-3 SRX Multinode High Availability (MNHA) з використанням Interchassis Links (ICL), Service Redundancy Groups (SRG), VIP та signal-маршрутів проти традиційного L2 Chassis Cluster RG0/RG1/reth.',
      overview: 'Застарілий SRX Chassis Cluster звʼязує два ідентичні модулі SRX у єдине псевдошасі з вимогою прямого L2/оптичного сусідства (`fxp1` control + `fab0` fabric) і спільних звʼязок LACP `reth` — що ускладнює хмарні розгортання, розділення L3 spine-leaf та незалежні оновлення. Сучасна Junos OS (`22.4+` / `24.4+`) пропонує **Multinode High Availability (MNHA)**: два автономні маршрутизатори SRX/vSRX в Active/Active на control plane через **маршрутизований Layer 3 Interchassis Link (ICL)**, синхронізуючи stateful-сесії фаєрвола та IPsec SA (RTO) і керуючи трафіком по **Service Redundancy Group (SRG)** через плаваючі VIP або динамічні `signal`-маршрути BGP/OSPF.',
      keyConcepts: [
        {
          term: 'Незалежні Control Planes + Layer 3 ICL проти спільних `fxp1`/`fab0`',
          detail: 'У Chassis Cluster один RE керує обома вузлами (`RG0`), а `fxp1`/`fab0` вимагають жорсткої фізичної L2-суміжності. У MNHA Node A і Node B мають повністю незалежні control planes та протоколи маршрутизації (BGP/OSPF), зʼєднані довільним L3 IP/IPsec **Interchassis Link (ICL)** (`chassis high-availability interchassis-link`), що дозволяє розносити HA між стійками, листками чи навіть AZ/ЦОД.'
        },
        {
          term: 'Service Redundancy Groups (SRG0 / SRG1+) і плаваючі VIP',
          detail: 'SRG0 координує здоровʼя пірів, BFD-живучість і обмін конфігами/RTO; SRG1 (та додаткові SRG для балансування Active/Active!) керують володінням площиною даних. Активні вузли SRG тримають плаваючі **VIP** (через VRRP/ARP-оновлення в локальному L2) або анонсують кращі **signal-маршрути** (кращий BGP MED/Local-Pref чи метрика OSPF) сусідам L3.'
        },
        {
          term: 'Синхронізація Run-Time Object (RTO) і незалежні оновлення',
          detail: 'Через L3 ICL (опційно під IPsec) MNHA безперервно реплікує живі сесії `flowd` і асоціації IKE/IPsec (`RTO`) з Active SRG на Backup SRG. Оскільки вузли не утворюють звʼязаного кластера, інженери можуть чисто дренувати SRG, оновити Node A окремо, перевірити та повернути SRG без ризику split-brain усього кластера.'
        },
        {
          term: 'Керування конфігурацією (`commit peers-synchronize`)',
          detail: 'На відміну від єдиного конфігу Chassis Cluster, вузли MNHA зберігають окремі локальні конфігурації (локальні IP інтерфейсів і сусіди BGP). Спільні політики безпеки, NAT і обʼєкти SRG розміщуються в `[edit groups]` та автоматично передаються між вузлами командою `set system commit peers-synchronize` через NETCONF.'
        }
      ],
      architectureDetails: [
        'Signal-маршрути проти VIP-керування в L3-фабриках: при розгортанні MNHA за фабрикою EVPN-VXLAN spine-leaf або маршрутизованим MPLS-краєм без спільних L2 VLAN стан SRG автоматично змінює пріоритет динамічної маршрутизації (`routing-options` / BGP `export` за станом `srg`), щоб Active SRG анонсував низьку метрику/високий Local-Pref, а Backup SRG — погіршені атрибути, гарантуючи симетрію без L2 ARP-штормів.',
        'Апаратна й платформна сумісність: MNHA підтримується на сучасних апаратних SRX (SRX1500/4100/4200/4600/5400+, SRX4300/4700) і хмарних/віртуальних vSRX 3.0; застарілі філіальні SRX300/320/345 або середовища без динамічної маршрутизації на L2-периметрі досі використовують Chassis Cluster (`reth`).',
        'Передумови та попередження про операційний ризик: ніколи не розгортайте MNHA через високозатримкові канали WAN без захисту ICL (IPsec-шифрування в недовіреному транспорті) та перевірки симетричності (`signal`-маршрутів або таймерів VRRP/VIP + BFD на ICL)! Якщо ICL обірветься при збереженні звʼязку обох вузлів із LAN/WAN без BFD чи `backup-liveness-detection`, split-brain Active/Active SRG викличе асиметричні дропи сесій.',
        'Детермінований відкат і кероване перемикання: відпрацьовуйте ручний перехід SRG командою `request chassis high-availability services-redundancy-group 1 switchover` у вікні змін; перевіряйте паритет сесій RTO (`show chassis high-availability information`), стан `show security flow session` на обох вузлах і тримайте `commit peers-synchronize` під захистом `commit confirmed` під час оновлення політик.'
      ],
      comparisonTable: {
        title: 'Висока доступність SRX: спадковий Chassis Cluster проти сучасного Multinode HA (MNHA)',
        headers: [
          'Архітектурний вимір',
          'Спадковий Chassis Cluster',
          'Multinode High Availability (MNHA)'
        ],
        rows: [
          [
            'Control Plane та конфіг',
            'Єдиний Primary RE (`RG0`); спільна база конфігурації',
            'Незалежні RE на обох вузлах; локальна маршрутизація + `peers-synchronize`'
          ],
          [
            'Міжвузлові лінки',
            'Виділені L2/оптичні Control (`fxp1`) та Fabric (`fab0`)',
            'Маршрутизований Layer 3 Interchassis Link (ICL) через IP / IPsec'
          ],
          [
            'Фізичне розміщення',
            'Потрібна одна стійка / пряме L2-зʼєднання оптикою',
            'Різні стійки, L3 Spine-Leaf ЦОД або окремі ЦОД / AZ'
          ],
          [
            'Керування трафіком',
            'Віртуальний MAC на L2-бондах redundant Ethernet (`reth`)',
            'Плаваючі VIP (L2) АБО динамічні `signal`-маршрути BGP/OSPF (L3)'
          ],
          [
            'Життєвий цикл оновлень',
            'Складна звʼязка кластера/ISSU; спільний радіус ураження',
            'Незалежний дренаж SRG на вузол та почергові оновлення ОС'
          ],
          [
            'Найкраще застосування',
            'Філіальна/кампусна L2-пара в розрив (SRX345/1500 `reth`)',
            'Сучасні L3 Spine-Leaf ЦОД, Cloud/vSRX та Geo-HA'
          ]
        ]
      },
      cliTitles: [
        'Конфігурація SRX MNHA: піринг ICL, пріоритети SRG1, VIP та commit peers-synchronize',
        'Перевірка станів MNHA SRG, здоровʼя ICL, синхронізації RTO та кероване перемикання'
      ],
      expected: 'Simulated evidence: `show chassis high-availability services-redundancy-group all` показує `SRG 1: Local Status: Active` на Node0 і `Backup` на Node1, а `show chassis high-availability icl-statistics` підтверджує здорові BFD-захищені heartbeat-сигнали ICL та віддзеркалені сесії RTO через L3-лінк.',
      troubleshooting: [
        {
          symptom: 'Обидва вузли SRX MNHA оголошують себе `Active` для SRG 1 після зміни аплинка або маршрутизації ICL, спричиняючи асиметричні обриви TCP',
          causes: [
            'Досяжність ICL (`10.255.10.1 <-> .2`) впала, причому `backup-liveness-detection` (або багатошляховий моніторинг) не змусив ізольований вузол понизити свій SRG.'
          ],
          resolution: [
            'Перевірте `show chassis high-availability peer-info` (`Peer state: Down`) та маршрутизацію/BFD для ICL резервними шляхами андерлею.',
            'Налаштуйте резервний транспорт ICL + `backup-liveness-detection` (напр., зондування незалежної IP у ядрі), щоб вузол, який втратив і ICL, і аплинки, чисто віддавав володіння SRG.'
          ]
        },
        {
          symptom: 'Оновлення політики, закомічене на Node0, проходить успішно, але Node1 відкидає трафік за новим правилом після перемикання SRG',
          causes: [
            '`system commit peers-synchronize` не спрацював (невідповідність SSH/NETCONF-ключів або недоступність піра) АБО політика знаходилася поза `[edit groups]` / синхронізованою ієрархією.'
          ],
          resolution: [
            'Перевірте `show system commit` і `/var/log/messages` на Node0 щодо помилок `peers-synchronize`.',
            'Протестуйте SSH NETCONF між вузлами по ICL/management та тримайте спільні політики безпеки/NAT у синхронізованих групах під контролем CI/Mist.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як SRX Multinode High Availability (MNHA) усуває найбільші операційні обмеження спадкового SRX Chassis Cluster?',
          a: 'Спадковий Chassis Cluster навʼязує жорстке L2/оптичне зчеплення (`fxp1`/`fab0`), один спільний control plane (`RG0`), складні кластерні простої під час оновлення ОС і не працює в чистих L3 leaf-spine чи публічних хмарах. MNHA запускає два незалежні вузли маршрутизації через довільний **Layer 3 ICL**, розмежовує володіння трафіком через **Service Redundancy Groups (SRGs)** за допомогою плаваючих VIP або **signal-маршрутів** BGP/OSPF, реплікує stateful-сесії/IPsec SA (`RTO`) і дозволяє незалежні почергові оновлення.'
        },
        {
          q: 'У розгортанні MNHA поверх чистої Layer 3 фабрики spine-leaf (без спільної L2-підмережі), як верхні маршрутизатори дізнаються, який SRX тримає Active SRG1?',
          a: 'Замість L2 GARP чи плаваючих MAC на лінках `reth` MNHA інтегрує стан SRG із динамічною маршрутизацією через `signal`-маршрути (`deploy-mode routing-signal` / `bfd` + експортна політика BGP/OSPF): вузол Active SRG анонсує кращі маршрути (нижчу метрику OSPF / вищий BGP Local-Pref), тоді як Backup SRG анонсує погіршені метрики, динамічно спрямовуючи трафік фабрики туди, де є живий стан RTO.'
        }
      ],
      labExercise: {
        title: 'Перевірка станів SRG в SRX MNHA та перемикання через Signal-Route',
        objectives: [
          'Порівняти домени відмов `Chassis Cluster` (`RG0`/`RG1`/`reth`) проти `MNHA` (`ICL`/`SRG`/`peers-synchronize`).',
          'Перевірити перемикання SRG і збереження RTO-сесій.'
        ],
        steps: [
          'Налаштуйте ICL-піринг (`peer-id 1`, BFD `100ms x 3`) та `services-redundancy-group 1` із `monitor interface` між двома vSRX через L3 транзитний маршрутизатор.',
          'Установіть довготривалу TCP-сесію крізь активний SRG 1 і перевірте реплікацію RTO у `show chassis high-availability icl-statistics`.',
          'Виконайте `request chassis high-availability services-redundancy-group 1 switchover` і переконайтеся, що активна TCP-сесія продовжує роботу без розриву.'
        ]
      }
    },
    {
      title: 'SRX Multinode High Availability (MNHA) przez L3 ICL/SRG vs starszy L2 Chassis Cluster',
      designBrief: 'Projektuj nowoczesną architekturę Layer-3 SRX Multinode High Availability (MNHA) z użyciem Interchassis Links (ICL), Service Redundancy Groups (SRG), VIP oraz tras signal w porównaniu do klasycznego L2 Chassis Cluster RG0/RG1/reth.',
      overview: 'Starszy SRX Chassis Cluster spina dwie identyczne jednostki SRX w jedną pseudo-obudowę wymagającą bezpośredniego sąsiedztwa L2/światłowodowego (`fxp1` control + `fab0` fabric) i wspólnych wiązek LACP `reth` — co utrudnia wdrożenia chmurowe, separację L3 spine-leaf oraz niezależne aktualizacje. Nowoczesny Junos OS (`22.4+` / `24.4+`) wprowadza **Multinode High Availability (MNHA)**: dwa niezależne węzły SRX/vSRX działające Active/Active w warstwie sterowania przez **routowany Layer 3 Interchassis Link (ICL)**, replikujące stanowe sesje firewalla i IPsec SA (RTO) oraz sterujące ruchem dla **Service Redundancy Group (SRG)** przez pływające VIP-y lub dynamiczne trasy `signal` BGP/OSPF.',
      keyConcepts: [
        {
          term: 'Niezależne Control Planes + Layer 3 ICL vs wspólne `fxp1`/`fab0`',
          detail: 'W Chassis Cluster jeden RE zarządza oboma urządzeniami (`RG0`), a `fxp1`/`fab0` narzucają bliskie połączenie L2. W MNHA Node A i Node B utrzymują w pełni niezależne control planes oraz protokoły routingu (BGP/OSPF) połączone dowolnym łączem L3 IP/IPsec **Interchassis Link (ICL)** (`chassis high-availability interchassis-link`), umożliwiając HA między szafami, leafami, a nawet strefami AZ/DC.'
        },
        {
          term: 'Service Redundancy Groups (SRG0 / SRG1+) i pływające VIP-y',
          detail: 'SRG0 koordynuje zdrowie sąsiadów, żywotność BFD oraz wymianę konfiguracji/RTO; SRG1 (i dodatkowe SRG dla równoważenia Active/Active!) odpowiadają za płaszczyznę danych. Aktywne węzły SRG utrzymują pływające **VIP-y** (przez VRRP/ARP w lokalnym L2) albo rozgłaszają preferowane **trasy signal** (lepszy BGP MED/Local-Pref lub metrykę OSPF) sąsiadom L3.'
        },
        {
          term: 'Synchronizacja Run-Time Object (RTO) i niezależne aktualizacje',
          detail: 'Przez L3 ICL (opcjonalnie szyfrowany IPsec) MNHA stale replikuje żywe sesje `flowd` i skojarzenia IKE/IPsec (`RTO`) z Active SRG na Backup SRG. Ponieważ węzły nie tworzą zblokowanego klastra, inżynierowie mogą czysto zdrenować SRG, zaktualizować Node A niezależnie, zweryfikować i przełączyć z powrotem bez ryzyka split-brain całego klastra.'
        },
        {
          term: 'Zarządzanie konfiguracją (`commit peers-synchronize`)',
          detail: 'W przeciwieństwie do wspólnej bazy Chassis Cluster, węzły MNHA przechowują odrębne konfiguracje lokalne (lokalne adresy interfejsów i sąsiadów BGP). Wspólne polityki bezpieczeństwa, reguły NAT i obiekty SRG umieszczane są w `[edit groups]` i wypychane automatycznie między węzłami przez `set system commit peers-synchronize` po NETCONF.'
        }
      ],
      architectureDetails: [
        'Trasy signal vs sterowanie VIP w fabricach L3: przy wdrażaniu MNHA za fabriciem EVPN-VXLAN spine-leaf lub na krawędzi MPLS bez współdzielonych VLAN-ów L2 stan SRG automatycznie modyfikuje preferencje routingu dynamicznego (`routing-options` / polityki `export` BGP dla stanu `srg`), dzięki czemu Active SRG ogłasza niską metrykę/wysoki Local-Pref, a Backup SRG gorsze atrybuty — zapewniając symetrię bez burz ARP.',
        'Wsparcie sprzętowe i platformowe: MNHA działa na nowoczesnym sprzęcie SRX (SRX1500/4100/4200/4600/5400+, SRX4300/4700) oraz w chmurowym/wirtualnym vSRX 3.0; starsze oddziałowe SRX300/320/345 lub miejsca bez routingu dynamicznego na brzegu L2 nadal korzystają z Chassis Cluster (`reth`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj MNHA przez łącza WAN o dużym opóźnieniu bez ochrony ICL (szyfrowanie IPsec na niezaufanym transporcie) oraz weryfikacji symetrii (`signal`-routes lub timery VRRP/VIP + BFD na ICL)! Zerwanie ICL przy zachowaniu łączności LAN/WAN na obu węzłach bez BFD lub `backup-liveness-detection` prowadzi do split-brain Active/Active SRG i asymetrycznego zrywania sesji.',
        'Deterministyczny rollback i kontrolowane przełączenie: przetestuj ręczne przełączenie SRG poleceniem `request chassis high-availability services-redundancy-group 1 switchover` w oknie serwisowym; sprawdź zgodność liczby sesji RTO (`show chassis high-availability information`), skontroluj `show security flow session` na obu węzłach i stosuj `commit peers-synchronize` wraz z `commit confirmed` przy edycji polityk.'
      ],
      cliTitles: [
        'Konfiguracja SRX MNHA: sąsiedztwo ICL, priorytety SRG1, VIP i commit peers-synchronize',
        'Weryfikacja stanów MNHA SRG, kondycji ICL, synchronizacji RTO i kontrolowany switchover'
      ],
      expected: 'Simulated evidence: `show chassis high-availability services-redundancy-group all` wyświetla `SRG 1: Local Status: Active` na Node0 oraz `Backup` na Node1, a `show chassis high-availability icl-statistics` potwierdza sprawne pulsy ICL chronione przez BFD i zreplikowane sesje RTO przez łącze L3.',
      troubleshooting: [
        {
          symptom: 'Oba węzły SRX MNHA ogłaszają `Active` dla SRG 1 po zmianie uplinku lub routingu ICL, wywołując asymetryczne zrywanie sesji TCP',
          causes: [
            'Łączność ICL (`10.255.10.1 <-> .2`) upadła, a `backup-liveness-detection` (lub monitoring wielu ścieżek) nie wymusił na odizolowanym węźle degradacji swojego SRG.'
          ],
          resolution: [
            'Sprawdź `show chassis high-availability peer-info` (`Peer state: Down`) oraz routing/BFD dla ICL na redundantnych ścieżkach underlayu.',
            'Skonfiguruj zapasowy transport ICL + `backup-liveness-detection` (np. sondowanie niezależnego IP rdzenia), aby węzeł tracący jednocześnie ICL i uplinki czysto oddawał własność SRG.'
          ]
        },
        {
          symptom: 'Aktualizacja polityki zatwierdzona na Node0 powiodła się, lecz Node1 odrzuca ruch pasujący do nowej reguły po przełączeniu SRG',
          causes: [
            '`system commit peers-synchronize` zawiódł (niezgodność kluczy SSH/NETCONF lub niedostępny sąsiad) ALBO polityka leżała poza `[edit groups]` / zsynchronizowaną hierarchią.'
          ],
          resolution: [
            'Sprawdź `show system commit` oraz `/var/log/messages` na Node0 pod kątem błędów `peers-synchronize`.',
            'Przetestuj komunikację SSH NETCONF po ICL/zarządzaniu i utrzymuj wspólne polityki bezpieczeństwa/NAT w zsynchronizowanych grupach weryfikowanych przez CI/Mist.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób SRX Multinode High Availability (MNHA) eliminuje największe ograniczenia operacyjne starszego SRX Chassis Cluster?',
          a: 'Starszy Chassis Cluster wymusza ścisłe połączenie L2/światłowodowe (`fxp1`/`fab0`), współdzieli jeden control plane (`RG0`), wymaga skoordynowanych przestojów podczas złożonych aktualizacji klastra i nie sprawdza się w czystych sieciach L3 leaf-spine ani chmurach publicznych. MNHA uruchamia dwa niezależne routery po dowolnym łączu **Layer 3 ICL**, rozdziela ruch przez **Service Redundancy Groups (SRGs)** z użyciem pływających VIP lub **tras signal** BGP/OSPF, replikuje stanowe sesje/IPsec SA (`RTO`) i umożliwia niezależne aktualizacje krokowe.'
        },
        {
          q: 'We wdrożeniu MNHA w czystej sieci Layer 3 spine-leaf (bez współdzielonej podsieci L2) skąd nadrzędne routery wiedzą, który SRX utrzymuje Active SRG1?',
          a: 'Zamiast L2 GARP lub pływających adresów MAC na wiązkach `reth`, MNHA wiąże stan SRG z routingiem dynamicznym przez trasy `signal` (`deploy-mode routing-signal` / `bfd` + polityka eksportu BGP/OSPF): aktywny węzeł SRG ogłasza preferowane trasy (niższa metryka OSPF / wyższy BGP Local-Pref), a zapasowy węzeł SRG gorsze metryki, dynamicznie kierując ruch fabricu do węzła posiadającego żywy stan sesji RTO.'
        }
      ],
      labExercise: {
        title: 'Weryfikacja stanów SRG w SRX MNHA i ćwiczenie przełączania tras Signal',
        objectives: [
          'Porównać domeny awarii `Chassis Cluster` (`RG0`/`RG1`/`reth`) vs `MNHA` (`ICL`/`SRG`/`peers-synchronize`).',
          'Zweryfikować przełączenie SRG i ciągłość sesji RTO.'
        ],
        steps: [
          'Skonfiguruj sąsiedztwo ICL (`peer-id 1`, BFD `100ms x 3`) oraz `services-redundancy-group 1` z `monitor interface` na dwóch instancjach vSRX rozdzielonych routerem tranzytowym L3.',
          'Uruchom długotrwałą sesję TCP przez aktywny węzeł SRG 1 i sprawdź replikację RTO w `show chassis high-availability icl-statistics`.',
          'Wykonaj `request chassis high-availability services-redundancy-group 1 switchover` i potwierdź, że otwarty przepływ TCP działa dalej bez przerwania.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 20: junos-srx-ipsec-traceoptions-ha
  // =========================================================================
  regTopic(
    'juniper',
    'junos-srx-ipsec-traceoptions-ha',
    {
      title: 'Інженерія Route-Based st0 IPsec на SRX: пропозиції IKEv2, HA-перемикання та діагностика Traceoptions',
      designBrief: 'Будуйте відмовостійкі тунелі route-based st0 IPsec із шифруванням IKEv2 AEAD, забезпечуйте стабільний HA-перехід через привʼязки DPD/BGP/st0 та миттєво локалізуйте збої Phase 1/2 і потоків за допомогою обмежених traceoptions.',
      overview: 'Route-based IPsec (`bind-interface st0.x`) перетворює шифровані тунелі WAN на чисті інтерфейси L3 із підтримкою BGP, ECMP та BFD — витісняючи крихкі policy-based VPN. Проте в продакшені HA-середовищ інженери часто стикаються з трьома гострими збоями: незбіг криптографії чи `traffic-selector` на Phase 1/2 за загальними логами, тихі чорні діри при перемиканні HA через привʼязку `st0` до невірної групи резервування чи відсутність VIP `local-address`, а також фрагментація MTU/DF. Впевнене володіння `security ike traceoptions`, `security flow traceoptions` (`packet-filter`) та HA-механікою `st0` вирішує такі інциденти за лічені хвилини.',
      keyConcepts: [
        {
          term: 'Пропозиції IKEv2 (`aes-256-gcm`) і сумісність `traffic-selector`',
          detail: 'Використовуйте `version v2-only` із шифрами AEAD (`aes-256-gcm`, `dh-group group20` / `group19`), виключаючи застарілі SHA1/CBC. Підключаючись до policy-based сторонніх фаєрволів (ASA/Check Point/FortiGate), що вимагають вузьких Proxy-ID замість `0.0.0.0/0`, налаштовуйте явні `traffic-selector <name> local-ip ... remote-ip ...` під `security ipsec vpn`, зберігаючи локальний інтерфейс `st0.x`!'
        },
        {
          term: 'Неперервність тунелів HA (зовнішній IP `reth`, DPD і синхронізація сесій)',
          detail: 'У Chassis Cluster привʼязуйте `external-interface reth0.0` (ніколи не фізичний порт!) і стежте, щоб `st0.x` синхронізував IKE/IPsec SA між нодами (`show security ipsec security-associations`). Вмикайте `dead-peer-detection always-send interval 10 threshold 3`, щоб тихе зависання віддаленого WAN запускало чистий re-key або перемикання.'
        },
        {
          term: 'Прицільний `flow traceoptions` і `ike traceoptions` без перевантаження CPU',
          detail: 'НІКОЛИ не вмикайте невідфільтрований `security flow traceoptions flag all` на навантаженому SRX! Завжди прикріплюйте `packet-filter` під точні тестові IP перед увімкненням `flag basic-datapath`, обмежуйте `size 5m files 2`, збирайте лог 15 секунд і негайно видаляйте (`delete`/`deactivate`) traceoptions після завершення.'
        },
        {
          term: 'Обмеження TCP MSS (`tcp-mss ipsec-vpn`) і Path MTU',
          detail: 'IPsec ESP + NAT-T додає ~60–80 байтів службових заголовків. Задайте `set security flow tcp-mss ipsec-vpn mss 1350` (а `no-df` лише якщо старі застосунки блокують ICMP Frag-Needed), щоб TCP-рукостискання не узгоджували 1460 MSS крізь тунелі 1420 байтів.'
        }
      ],
      architectureDetails: [
        'BGP поверх `st0`: ECMP проти Active/Backup дизайну: за наявності двох резервних шлюзів ISP (`reth0.0` та `reth1.0`) термінуйте `st0.0` (ISP1) та `st0.1` (ISP2) з адресами `/30` або `/31` та запускайте eBGP + BFD поверх обох тунелів. Якщо ISP1 впаде або почне губити пакети, BGP/BFD переведе трафік на `st0.1` миттєво, не чекаючи спрацювання DPD.',
        'IKE NAT-T (`UDP 4500`) та `host-inbound-traffic`: не забудьте дозволити `system-services ike` у зоні `UNTRUST` (`reth0.0`), що автоматично відкриває UDP 500 І UDP 4500 у Junos; також помістіть `st0.x` у виділену зону безпеки `VPN` із явними політиками `TRUST <-> VPN`.',
        'Передумови та попередження про операційний ризик: ніколи не залишайте `security flow traceoptions` активним після діагностики на продакшн SRX4100/SRX1500; запис по-пакетного трасування до `/var/log` серіалізує потоки dataplane і здатен підняти навантаження SPU CPU на 30–60% у пік! Завжди застосовуйте `packet-filter` + `commit confirmed 2` (або миттєве прибирання).',
        'Детермінований відкат: готуйте правки пропозицій IKEv2, `traffic-selector` чи `mss` у `configure private` з `commit confirmed 5`; перевіряйте `show security ike security-associations` (`UP`), `show security ipsec security-associations` (зростання лічильників `ESP` encrypt/decrypt) і відкочуйте `rollback 1` + `commit` при деградації тунелів.'
      ],
      cliTitles: [
        'Захищений IKEv2 st0 VPN із DPD, власним Traffic-Selector та MSS Clamping',
        'Безпечне прицільне налагодження IKE & Flow Traceoptions (з обовʼязковим очищенням)'
      ],
      expected: 'Simulated evidence: `show security ipsec statistics index 1` підтверджує стабільне зростання і `Encrypted packets`, і `Decrypted packets` на `st0.0`, тоді як прицільні `ike-debug` / `flow-vpn-debug` локалізують точний етап відкидання без впливу на CPU SPU до вимкнення трасування.',
      troubleshooting: [
        {
          symptom: 'IKEv2 Phase 1 показує `UP`, але Phase 2 миттєво падає з `TS_UNACCEPTABLE` у лозі `ike-debug`',
          causes: [
            'Віддалений пір очікує явні підмережі Proxy-ID (наприклад, `10.10.0.0/16 <-> 10.200.0.0/16`), тоді як route-based `st0` у Junos типово пропонує `0.0.0.0/0 <-> 0.0.0.0/0`.'
          ],
          resolution: [
            'Налаштуйте відповідний `traffic-selector TS-1 local-ip 10.10.0.0/16 remote-ip 10.200.0.0/16` під `security ipsec vpn VPN-DC2` (зверніть увагу: Junos автоматично інсталює маршрути для підмереж `traffic-selector` через `st0.0`, тому перевірте таблицю маршрутів!).',
            'Перезапустіть SA командою `clear security ipsec security-associations` і перевірте перехід Phase 2 у `Active`.'
          ]
        },
        {
          symptom: 'Лічильник `Encrypted packets` зростає при ping, але `Decrypted packets` стоїть на `0` або великі HTTPS/SSH сесії зависають одразу після TLS ClientHello',
          causes: [
            'Проміжний ISP ріже зворотні пакети ESP (`IP proto 50`) або UDP 4500, АБО не налаштовано `tcp-mss ipsec-vpn`, через що DF-пакети >1420 байтів тихо губляться.'
          ],
          resolution: [
            'Перевірте `show security ipsec statistics` (помилки розшифрування `ESP` проти `0` розшифрованих пакетів) і протестуйте `ping 10.200.10.50 size 1300 do-not-fragment` проти `size 1472`.',
            'Додайте `set security flow tcp-mss ipsec-vpn mss 1350`, перевірте політики безпеки `VPN <-> TRUST` з обох боків і зворотний маршрут через `st0.0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `security flow traceoptions` на продакшн SRX ОБОВʼЯЗКОВО поєднувати з вузьким `packet-filter` і негайним видаленням після тесту?',
          a: 'Запуск невідфільтрованого `security flow traceoptions` змушує потоки dataplane `flowd` форматувати й писати на диск рішення по кожному з мільйонів транзитних пакетів — це стрімко забиває CPU SPU/RE та переповнює `/var/log`. Використання вузького `packet-filter` (наприклад, єдиного тестового `/32` src/dst), ліміту `size 5m files 2` і страховки `commit confirmed 3` виключає вплив на продакшн.'
        },
        {
          q: 'Як підключити route-based Junos SRX `st0` IPsec VPN до старого партнерського фаєрвола, що суворо вимагає policy-based підмереж на Phase 2?',
          a: 'Залиште тунель route-based (`bind-interface st0.0`) на SRX і додайте явні блоки `traffic-selector` під `security ipsec vpn <name>` із точними локальними/віддаленими CIDR партнера (`local-ip`, `remote-ip`). Це задовольняє узгодження IKEv2 `TSi`/`TSr`, зберігаючи простоту зонних політик безпеки на `st0`.'
        }
      ],
      labExercise: {
        title: 'Налагодження Route-Based IKEv2 st0 і лабораторна з прицільних Traceoptions',
        objectives: [
          'Діагностувати незбіг Phase 2 `TS_UNACCEPTABLE` за допомогою `security ike traceoptions`.',
          'Локалізувати відсутню політику безпеки `VPN -> TRUST` через `flow traceoptions` + `packet-filter`.'
        ],
        steps: [
          'Підніміть IKEv2 `st0.0` між двома vSRX, потім навмисно зламайте `traffic-selector` з одного боку та знайдіть `TS_UNACCEPTABLE` у `ike-debug`.',
          'Виправте Phase 2, тимчасово видаліть політику `VPN -> TRUST`, увімкніть `flow traceoptions` суворо для `10.10.10.50 -> 10.200.10.50` і підтвердьте запис `policy denied` у лозі.',
          'Поверніть політику, видаліть усі `traceoptions`, перевірте зростання `Encrypted`/`Decrypted` і протестуйте `mss 1350`.'
        ]
      }
    },
    {
      title: 'Inżynieria Route-Based st0 IPsec na SRX: propozycje IKEv2, przełączanie HA i diagnostyka Traceoptions',
      designBrief: 'Buduj odporne tunele route-based st0 IPsec z kryptografią IKEv2 AEAD, utrzymuj deterministyczny failover HA przez powiązania DPD/BGP/st0 i błyskawicznie diagnozuj błędy Phase 1/2 oraz przepływów przy użyciu zawężonych traceoptions.',
      overview: 'Route-based IPsec (`bind-interface st0.x`) zamienia szyfrowane tunele WAN w czyste interfejsy warstwy 3 obsługujące BGP, ECMP oraz BFD — wypierając kruche VPN-y oparte na politykach. Jednak w środowiskach produkcyjnych HA inżynierowie często trafiają na trzy trudne awarie: niezgodności kryptografii lub `traffic-selector` Phase 1/2 ukryte w ogólnych logach, ciche czarne dziury przy failoverze HA z powodu błędnej grupy redundancji `st0` lub braku VIP `local-address` oraz fragmentację MTU/DF. Opanowanie `security ike traceoptions`, `security flow traceoptions` (`packet-filter`) i mechaniki HA `st0` pozwala usuwać te awarie w kilka minut.',
      keyConcepts: [
        {
          term: 'Propozycje IKEv2 (`aes-256-gcm`) i współpraca `traffic-selector`',
          detail: 'Stosuj `version v2-only` z szyframi AEAD (`aes-256-gcm`, `dh-group group20` / `group19`), eliminując stare SHA1/CBC. Łącząc się z zaporami policy-based innych dostawców (ASA/Check Point/FortiGate) wymagającymi wąskich Proxy-ID zamiast `0.0.0.0/0`, skonfiguruj jawne `traffic-selector <name> local-ip ... remote-ip ...` pod `security ipsec vpn`, zachowując lokalnie interfejs `st0.x`!'
        },
        {
          term: 'Ciągłość tunelu HA (zewnętrzny IP `reth`, DPD i synchronizacja sesji)',
          detail: 'W Chassis Cluster wiąż `external-interface reth0.0` (nigdy fizyczny port!) i dopilnuj, aby `st0.x` synchronizował IKE/IPsec SA między węzłami (`show security ipsec security-associations`). Włącz `dead-peer-detection always-send interval 10 threshold 3`, aby ciche zawieszenie zdalnego WAN wyzwalało czysty re-key lub failover.'
        },
        {
          term: 'Zawężone `flow traceoptions` i `ike traceoptions` bez zatkania CPU',
          detail: 'NIGDY nie włączaj niefiltrowanego `security flow traceoptions flag all` na obciążonym SRX! Zawsze dołączaj `packet-filter` z dokładnymi testowymi IP przed ustawieniem `flag basic-datapath`, ogranicz `size 5m files 2`, zbieraj log przez 15 sekund i natychmiast usuwaj (`delete`/`deactivate`) traceoptions po badaniu.'
        },
        {
          term: 'Klamrowanie TCP MSS (`tcp-mss ipsec-vpn`) i Path MTU',
          detail: 'IPsec ESP + NAT-T dodaje ok. 60–80 bajtów narzutu. Wymuś `set security flow tcp-mss ipsec-vpn mss 1350` (a `no-df` tylko jeśli wadliwe stare aplikacje blokują ICMP Frag-Needed), by sesje TCP nie negocjowały 1460 MSS przez tunele 1420-bajtowe.'
        }
      ],
      architectureDetails: [
        'BGP po `st0`: ECMP vs Active/Backup: korzystając z dwóch redundantnych bram ISP (`reth0.0` i `reth1.0`), zakończ `st0.0` (ISP1) oraz `st0.1` (ISP2) adresami `/30` lub `/31` i uruchom eBGP + BFD nad oboma tunelami. Gdy ISP1 padnie lub zacznie gubić pakiety, BGP/BFD przesunie ruch na `st0.1` bez czekania na wygaśnięcie DPD.',
        'IKE NAT-T (`UDP 4500`) i `host-inbound-traffic`: pamiętaj o dodaniu `system-services ike` w strefie `UNTRUST` (`reth0.0`), co otwiera w Junos jednocześnie UDP 500 I UDP 4500; przypisz też `st0.x` do dedykowanej strefy `VPN` z jawnymi regułami `TRUST <-> VPN`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zostawiaj włączonego `security flow traceoptions` po zakończeniu diagnostyki na produkcyjnym SRX4100/SRX1500; zapisywanie śledzenia pakiet po pakiecie do `/var/log` serializuje wątki dataplane i potrafi podbić obciążenie CPU SPU o 30–60% w szczycie ruchu! Zawsze stosuj `packet-filter` + `commit confirmed 2` (lub natychmiastowe sprzątanie).',
        'Deterministyczny rollback: propozycje IKEv2, `traffic-selector` czy `mss` wprowadzaj w `configure private` z `commit confirmed 5`; sprawdź `show security ike security-associations` (`UP`), `show security ipsec security-associations` (przyrost liczników `ESP` encrypt/decrypt) i wycofuj przez `rollback 1` + `commit`, jeśli tunele ulegną pogorszeniu.'
      ],
      cliTitles: [
        'Utwardzony IKEv2 st0 VPN z DPD, własnym Traffic-Selector i klamrowaniem MSS',
        'Bezpieczne zawężone debugowanie IKE & Flow Traceoptions (z obowiązkowym sprzątaniem)'
      ],
      expected: 'Simulated evidence: `show security ipsec statistics index 1` potwierdza ciągły przyrost zarówno `Encrypted packets`, jak i `Decrypted packets` na `st0.0`, natomiast zawężone `ike-debug` / `flow-vpn-debug` wskazują dokładny etap odrzucenia bez wpływu na CPU SPU przed wyłączeniem logowania.',
      troubleshooting: [
        {
          symptom: 'IKEv2 Phase 1 zgłasza `UP`, lecz Phase 2 natychmiast zawodzi z komunikatem `TS_UNACCEPTABLE` w `ike-debug`',
          causes: [
            'Zdalny sąsiad oczekuje jawnych podsieci Proxy-ID (np. `10.10.0.0/16 <-> 10.200.0.0/16`), podczas gdy route-based `st0` w Junos domyślnie negocjuje `0.0.0.0/0 <-> 0.0.0.0/0`.'
          ],
          resolution: [
            'Skonfiguruj pasujący `traffic-selector TS-1 local-ip 10.10.0.0/16 remote-ip 10.200.0.0/16` pod `security ipsec vpn VPN-DC2` (uwaga: Junos automatycznie instaluje trasy dla podsieci `traffic-selector` po `st0.0`, więc zweryfikuj routing!).',
            'Zresetuj SA poleceniem `clear security ipsec security-associations` i sprawdź, czy Phase 2 przechodzi w `Active`.'
          ]
        },
        {
          symptom: 'Licznik `Encrypted packets` rośnie przy pingu, lecz `Decrypted packets` pozostaje na `0` lub duże transfery HTTPS/SSH zacinają się tuż po TLS ClientHello',
          causes: [
            'Pośredni ISP blokuje zwrotne pakiety ESP (`IP proto 50`) lub UDP 4500, ALBO nie skonfigurowano `tcp-mss ipsec-vpn`, przez co pakiety DF >1420 bajtów giną po cichu.'
          ],
          resolution: [
            'Sprawdź `show security ipsec statistics` (błędy deszyfrowania `ESP` vs `0` odszyfrowanych pakietów) oraz przetestuj `ping 10.200.10.50 size 1300 do-not-fragment` vs `size 1472`.',
            'Włącz `set security flow tcp-mss ipsec-vpn mss 1350`, zweryfikuj polityki `VPN <-> TRUST` po obu stronach oraz routing powrotny przez `st0.0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `security flow traceoptions` na produkcyjnych zaporach SRX ZAWSZE musi być łączone z wąskim `packet-filter` i natychmiastowym usunięciem?',
          a: 'Uruchomienie niefiltrowanego `security flow traceoptions` zmusza wątki dataplane `flowd` do formatowania i zapisu na dysk decyzji dla każdego z milionów pakietów tranzytowych — błyskawicznie wysycając CPU SPU/RE i zapełniając `/var/log`. Zastosowanie precyzyjnego `packet-filter` (np. pojedyncze testowe `/32` src/dst), limitu `size 5m files 2` oraz osłony `commit confirmed 3` chroni produkcję przed przeciążeniem.'
        },
        {
          q: 'Jak połączyć route-based Junos SRX `st0` IPsec VPN ze starszą zaporą partnera, która sztywno wymusza podsieci policy-based w Phase 2?',
          a: 'Pozostaw tunel w trybie route-based (`bind-interface st0.0`) na SRX i skonfiguruj jawne sekcje `traffic-selector` pod `security ipsec vpn <name>` odpowiadające lokalnym/zdalnym CIDR-om partnera (`local-ip`, `remote-ip`). Spełnia to wymagania negocjacji IKEv2 `TSi`/`TSr`, zachowując prostotę strefowych polityk bezpieczeństwa na `st0`.'
        }
      ],
      labExercise: {
        title: 'Debugowanie Route-Based IKEv2 st0 i laboratorium zawężonych Traceoptions',
        objectives: [
          'Zdiagnozować niezgodność Phase 2 `TS_UNACCEPTABLE` z użyciem `security ike traceoptions`.',
          'Wyizolować brakującą politykę `VPN -> TRUST` za pomocą `flow traceoptions` + `packet-filter`.'
        ],
        steps: [
          'Zestaw IKEv2 `st0.0` między dwiema zaporami vSRX, następnie celowo popsuj `traffic-selector` po jednej stronie i odnajdź `TS_UNACCEPTABLE` w `ike-debug`.',
          'Napraw Phase 2, usuń tymczasowo politykę `VPN -> TRUST`, włącz `flow traceoptions` zawężone ściśle do `10.10.10.50 -> 10.200.10.50` i potwierdź wpis `policy denied` w logu.',
          'Przywróć politykę, usuń wszystkie `traceoptions`, sprawdź przyrost liczników `Encrypted`/`Decrypted` i przetestuj `mss 1350`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 21: junos-srx-vs-pan-fortigate
  // =========================================================================
  regTopic(
    'juniper',
    'junos-srx-vs-pan-fortigate',
    {
      title: 'Порівняння архітектур NGFW: Juniper SRX проти Palo Alto PAN-OS проти Fortinet FortiGate',
      designBrief: 'Зіставляйте апаратні архітектури площини даних, конвеєри NAT і політик, глибину маршрутизації, моделі високої доступності та централізоване керування між Juniper SRX, Palo Alto PAN-OS і Fortinet FortiGate.',
      overview: 'Головні архітектори безпеки регулярно оцінюють Juniper SRX поруч із Palo Alto Networks PAN-OS та Fortinet FortiGate під час оновлення фаєрволів або інтеграції M&A. Кожна платформа оптимізує принципово іншу інженерну концепцію: **Juniper SRX** поєднує повноцінний операторський маршрутизатор Junos (`rpd`) із stateful-інспекцією `flowd` та L3 MNHA (неперевершений у високомасштабному BGP/MPLS/DC-периметрі); **Palo Alto PAN-OS** задає стандарт єдиної однопрохідної інспекції **App-ID / User-ID / Content-ID** (SP3) із найкращою L7-видимістю та керуванням Panorama; **Fortinet FortiGate** інтегрує спеціалізовані ASIC **NP7/SP5** прямо у FortiOS для максимальної пропускної здатності на долар та філіального SD-WAN.',
      keyConcepts: [
        {
          term: 'Обробка площини даних: SRX `flowd` проти PAN-OS SP3 проти FortiGate NP7/CP9',
          detail: 'SRX обробляє потоки в `flowd` (з апаратним прискоренням Express/SPC3/DPU на SRX4600/5000+) під керуванням маршрутизації Junos `rpd`. PAN-OS використовує Single-Pass Parallel Processing (SP3) + офлоад Tiger/FPGA, інспектуючи L7 App-ID/SSL/Content-ID у спільній памʼяті DP. FortiGate розвантажує встановлені сесії на власні процесори **NP7/SP5** ASIC, забезпечуючи рекордні Gbps на долар для firewall/IPsec.'
        },
        {
          term: 'Семантика зіставлення NAT і політик безпеки (критична пастка міграції!)',
          detail: 'Звертайте особливу увагу на **PAN-OS**! У **PAN-OS** політики безпеки перевіряють **pre-NAT IP-адреси + post-NAT зони**! Натомість у **Juniper SRX** та **FortiGate** Destination NAT виконується *до* перевірки політики, тому політика на SRX мусить містити **post-NAT destination IP** (а на FortiGate без Central NAT посилаються на обʼєкт VIP). Завжди перевіряйте порядок NAT-before-policy перед перенесенням правил!'
        },
        {
          term: 'Рушій маршрутизації та глибина операторських протоколів',
          detail: 'Juniper SRX виконує нативний повнофункціональний Junos `rpd` (повні таблиці інтернет-BGP, IS-IS, MPLS L3VPN/EVPN стикування, `rib-groups`, `policy-statement`), що робить SRX поза конкуренцією там, де фаєрвол водночас працює як WAN/PE-маршрутизатор ядра. PAN-OS і FortiOS мають надійні корпоративні BGP/OSPF/SD-WAN, але масштабування багатьох VRF та складних політик простіше в Junos.'
        },
        {
          term: 'Висока доступність і моделі площини керування',
          detail: 'SRX пропонує спадковий Chassis Cluster (`reth`) ТА сучасний L3 **MNHA** (`ICL`/`SRG`) під керуванням Junos Space Security Director Cloud або Mist WAN Assurance (для філіальних SRX). PAN-OS використовує Active/Passive або Active/Active HA під керуванням Panorama Templates + Device Groups. FortiGate використовує FGCP (Active-Passive/Active-Active) та FGSP (L3-синхронізація сесій) під FortiManager / FortiAnalyzer.'
        }
      ],
      architectureDetails: [
        'Де кожна платформа виграє архітектурно: обирайте **Juniper SRX**, коли фаєрвол термінує складні multi-VRF BGP/MPLS WAN, потребує георозподіленого L3 MNHA або уніфікації автоматизації Junos (NETCONF/PyEZ/Mist WAN). Обирайте **Palo Alto PAN-OS**, коли головний пріоритет — глибокий L7 App-ID, zero-trust User-ID, точність TLS-дешифрування та UX загроз WildFire. Обирайте **FortiGate**, коли домінують вартість Gbps IPsec/NGFW (ASIC NP7) та інтегрований філіальний SD-WAN.',
        'Пастка крос-вендорної трансляції політик (PAN-OS `pre-NAT` проти SRX `post-DNAT` IP): перенесення DNAT-правила з PAN-OS (`dst = публічний VIP 203.0.113.50`, `to-zone = DMZ`) прямо в SRX без заміни адреси призначення на приватний сервер (`172.16.50.10`) миттєво ламає вхідний доступ!',
        'Передумови та попередження про операційний ризик: ніколи не порівнюйте сирі даташит-цифри UDP/HTTP пропускної здатності між SRX, PAN-OS та FortiGate — апаратно розвантажені показники відкритого тексту різко падають щойно активуються дешифрування TLS 1.3, повний IPS і логування (`SPU`/`DP`/`SP5`). Завжди закладайте розмір за показником **Threat Prevention + TLS Decryption** із запасом >=35%.',
        'Детермінований відкат і співіснування: під час заміни вендора фаєрволів зʼєднуйте старий і новий кластери через транзитні VLAN/VRF із BGP AS-Prepend/MED або динамічними перемиканнями VIP по підмережах (`commit confirmed 5` на SRX), щоб повернення будь-якого DMZ займало <30 секунд.'
      ],
      comparisonTable: {
        title: 'Архітектурна матриця: Juniper SRX проти Palo Alto PAN-OS проти Fortinet FortiGate',
        headers: [
          'Можливість',
          'Juniper SRX Series',
          'Palo Alto Networks PAN-OS',
          'Fortinet FortiGate'
        ],
        rows: [
          [
            'Базовий рушій',
            'Junos `rpd` + stateful `flowd` / SPC3',
            'SP3 Parallel App-ID/CTD + DP/FPGA',
            'FortiOS + спеціалізовані ASIC NP7 / CP9 / SP5'
          ],
          [
            'Обчислення NAT у політиці',
            'Pre-NAT src IP, **Post-NAT dst IP**',
            '**Pre-NAT src & dst IP**, Post-NAT зона',
            'Зіставлення обʼєкта VIP (або Post-DNAT у Central NAT)'
          ],
          [
            'Маршрутизація і масштаб MPLS',
            'Повний Junos `rpd` (MPLS, IS-IS, 1M+ BGP)',
            'Корпоративні Virtual Routers / ARE (FRR)',
            'Сильні корпоративні BGP/OSPF + інтегрований SD-WAN'
          ],
          [
            'Архітектура L3 HA',
            'MNHA (L3 ICL + SRG + синхр. RTO) / Cluster',
            'HA1/HA2/HA3 Active-Passive / Active-Active',
            'FGCP (L2 кластер) / FGSP (L3 синхронізація сесій)'
          ],
          [
            'Централізоване керування',
            'Security Director Cloud / Mist WAN / NETCONF',
            'Panorama (Template Stacks + Device Groups)',
            'FortiManager + FortiAnalyzer'
          ],
          [
            'Оптимальна ніша',
            'Високомасштабні периметри маршрутизації, SP/DC, Junos-інфраструктури',
            'Найкращий App-ID, TLS-інспекція та SecOps UX',
            'Найкраще співвідношення Gbps/$, NP7 IPsec і філіальний SD-WAN'
          ]
        ]
      },
      cliTitles: [
        'Чиста трансляція DNAT + зонної політики з PAN-OS / FortiGate на Juniper SRX',
        'Порівняльні діагностичні команди (SRX проти PAN-OS проти FortiGate)'
      ],
      expected: 'Simulated evidence: `show security flow session destination-prefix 172.16.50.10` підтверджує, що перенесений трафік збігається з `WEB-IN` після трансляції `DNAT-EXT`, а `show security monitoring fpc 0` фіксує стабільне навантаження CPU/сесій SPU в межах норми.',
      troubleshooting: [
        {
          symptom: 'Скрипт автоматизації конвертує 200 вхідних NAT-правил Palo Alto PAN-OS на Juniper SRX, і всі опубліковані DMZ-сервери падають одразу після перемикання',
          causes: [
            'Скрипт дослівно скопіював обʼєкти призначення з політик PAN-OS (публічні VIP) у політики SRX, порушивши порядок SRX зіставлення політики за post-DNAT адресою.'
          ],
          resolution: [
            'Звірте `show security nat destination rule all` із `show security policies detail` на SRX.',
            'Перепишіть адреси призначення в політиках SRX на трансльовані внутрішні приватні IP (цілі `pool` DNAT) і перевірте зростання `show security policies hit-count`.'
          ]
        },
        {
          symptom: 'Пропускна здатність філіального IPsec VPN різко просідає після увімкнення TLS-дешифрування та IPS на недостатньо потужній моделі фаєрвола',
          causes: [
            'Розрахунок розміру спирався на сирі показники апаратного офлоаду (`NP7` / `FPGA` / `SPC`) замість пропускної здатності розшифрованого Threat Prevention, через що CPU/SPU перевантажився при обході офлоаду SSL-проксі.'
          ],
          resolution: [
            'Перевірте `show security monitoring` (SRX) / `show running resource-monitor` (PAN-OS) / `diagnose sys npu-session` (FortiGate) для підтвердження обходу офлоаду й насичення CPU.',
            'Виключіть перевірені високошвидкісні потоки (`zoom`, `teams`, внутрішня реплікація) із SSL-дешифрування та перерахуйте апаратну модель під бенчмарк Threat Prevention із TLS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час перенесення вхідних правил фаєрвола з Palo Alto PAN-OS на Juniper SRX, яка єдина архітектурна відмінність NAT/політики ламає більшість конверсій?',
          a: 'У Palo Alto PAN-OS політики безпеки оцінюють **pre-NAT IP-адресу** разом із **post-NAT зоною** — тож вхідне правило DNAT вказує публічний VIP у політиці. На Juniper SRX Destination NAT і Static NAT виконуються *до* перевірки політики безпеки, тому політика SRX ПОВИННА збігатися з **post-NAT приватною IP** (`172.16.x`), а не з публічним VIP.'
        },
        {
          q: 'У яких корпоративних сценаріях архітектор рівня Principal свідомо обере Juniper SRX замість Palo Alto PAN-OS або Fortinet FortiGate?',
          a: 'Juniper SRX незамінний там, де шлюз безпеки мусить водночас працювати повномасштабним маршрутизатором (multi-VRF BGP, IS-IS, інтеграція MPLS L3VPN/EVPN, >500k маршрутів BGP), де потрібна георозподілена відмовостійкість **Layer 3 Multinode HA (MNHA)** без розтягування L2, або де команди NetDevOps уже стандартизовані на автоматизації Junos OS NETCONF/PyEZ/Mist.'
        }
      ],
      labExercise: {
        title: 'Крос-вендорне перенесення правил PAN-OS на SRX та вправа з верифікації',
        objectives: [
          'Чисто перекласти pre-NAT DNAT базу правил PAN-OS у семантику post-DNAT SRX.',
          'Перевірити стан сесій і повноту `proxy-arp`.'
        ],
        steps: [
          'Візьміть 3-правильну вхідну політику PAN-OS із посиланням на публічні VIP (`203.0.113.50–52`) і зіставте кожне правило з `destination pool` + `proxy-arp` + приватними `global` адресними обʼєктами post-DNAT на SRX.',
          'Закомітьте через `configure private` + `commit check` та переконайтеся, що жоден тестовий пакет не падає на `default-deny`.'
        ]
      }
    },
    {
      title: 'Porównanie architektur NGFW: Juniper SRX vs Palo Alto PAN-OS vs Fortinet FortiGate',
      designBrief: 'Porównuj sprzętowe architektury płaszczyzny danych, potoki NAT/polityk, głębię routingu, modele HA oraz zarządzanie wieloma zaporami między Juniper SRX, Palo Alto PAN-OS i Fortinet FortiGate.',
      overview: 'Architekci bezpieczeństwa poziomu Principal regularnie zestawiają Juniper SRX z Palo Alto Networks PAN-OS i Fortinet FortiGate przy odświeżaniu zapór lub integracjach M&A. Każda platforma realizuje odmienną tezę inżynierską: **Juniper SRX** łączy pełny operatorski router Junos (`rpd`) ze stanową inspekcją `flowd` i L3 MNHA (świetny dla wysokoskalowego routingu BGP/MPLS/DC); **Palo Alto PAN-OS** wyznacza standard jednoprzebiegowej inspekcji **App-ID / User-ID / Content-ID** (SP3) z najlepszą widocznością L7 i zarządzaniem Panorama; **Fortinet FortiGate** integruje własne układy **NP7/SP5 ASIC** bezpośrednio z FortiOS dla maksymalnej przepustowości na dolara i oddziałowego SD-WAN.',
      keyConcepts: [
        {
          term: 'Przetwarzanie płaszczyzny danych: SRX `flowd` vs PAN-OS SP3 vs FortiGate NP7/CP9',
          detail: 'SRX przetwarza przepływy w `flowd` (ze sprzętową akceleracją Express/SPC3/DPU na SRX4600/5000+) wspieranym przez routing Junos `rpd`. PAN-OS stosuje Single-Pass Parallel Processing (SP3) + odciążenie Tiger/FPGA, badając L7 App-ID/SSL/Content-ID we wspólnej pamięci DP. FortiGate odciąża ustanowione sesje wprost na wyspecjalizowane układy **NP7/SP5** ASIC, osiągając rekordowe Mbps/USD dla firewall/IPsec.'
        },
        {
          term: 'Semantyka dopasowania NAT i polityk bezpieczeństwa (kluczowa pułapka migracji!)',
          detail: 'Uważnie sprawdź **PAN-OS**! W **PAN-OS** polityki bezpieczeństwa dopasowują **adres IP pre-NAT + strefę post-NAT**! Natomiast w **Juniper SRX** i **FortiGate** Destination NAT wykonuje się *przed* sprawdzeniem polityki, więc polityka SRX musi wskazywać **IP docelowe post-NAT** (a w FortiGate bez Central NAT odwołuje się do obiektu VIP). Zawsze weryfikuj kolejność NAT-przed-polityką przed tłumaczeniem reguł!'
        },
        {
          term: 'Silnik routingu i głębia protokołów operatorskich',
          detail: 'Juniper SRX uruchamia natywny pełnofunkcyjny Junos `rpd` (pełne tablice BGP internetu, IS-IS, łączenie MPLS L3VPN/EVPN, `rib-groups`, `policy-statement`), dzięki czemu SRX nie ma sobie równych, gdy zapora musi jednocześnie pełnić rolę pełnego routera WAN/PE. PAN-OS i FortiOS oferują solidny BGP/OSPF/SD-WAN, lecz skalowanie wielu VRF i złożonych polityk jest prostsze w Junos.'
        },
        {
          term: 'Wysoka dostępność i modele płaszczyzny zarządzania',
          detail: 'SRX oferuje starszy Chassis Cluster (`reth`) ORAZ nowoczesne L3 **MNHA** (`ICL`/`SRG`), zarządzane przez Junos Space Security Director Cloud lub Mist WAN Assurance (dla oddziałowych SRX). PAN-OS oferuje HA Active/Passive lub Active/Active zarządzane z Panorama Templates + Device Groups. FortiGate dostarcza FGCP (Active-Passive/Active-Active) i FGSP (synchronizacja sesji L3) pod FortiManager / FortiAnalyzer.'
        }
      ],
      architectureDetails: [
        'Gdzie każda platforma wygrywa architektonicznie: wybierz **Juniper SRX**, gdy zapory zamykają złożone wielo-VRF-owe sieci BGP/MPLS WAN, wymagają geodystrybuowanego L3 MNHA lub ujednolicenia z automatyzacją Junos (NETCONF/PyEZ/Mist WAN). Wybierz **Palo Alto PAN-OS**, gdy kluczowe są głęboki L7 App-ID, zero-trust User-ID, precyzja deszyfracji TLS i UX WildFire. Wybierz **FortiGate**, gdy decydują koszt Gbps IPsec/NGFW (NP7 ASIC) oraz zintegrowany SD-WAN oddziałów.',
        'Pułapka tłumaczenia polityk między dostawcami (PAN-OS `pre-NAT` vs SRX `post-DNAT` IP): przeniesienie reguły DNAT z PAN-OS (`dst = publiczny VIP 203.0.113.50`, `to-zone = DMZ`) wprost do SRX bez podmiany adresu docelowego na prywatny serwer (`172.16.50.10`) natychmiast odcina dostęp przychodzący!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie porównuj ślepo katalogowej przepustowości UDP/HTTP między SRX, PAN-OS i FortiGate — liczby z odciążeniem sprzętowym dla otwartego ruchu gwałtownie spadają po włączeniu deszyfracji TLS 1.3, pełnego IPS i logowania (`SPU`/`DP`/`SP5`). Zawsze dobieraj sprzęt pod **Threat Prevention + TLS Decryption** z min. 35% zapasu.',
        'Deterministyczny rollback i współistnienie: podczas wymiany dostawcy zapór zestaw stary i nowy klaster przez tranzytowe VLAN/VRF z użyciem BGP AS-Prepend/MED lub dynamicznych przełączeń VIP per podsieć (`commit confirmed 5` na SRX), aby wycofanie dowolnego DMZ trwało <30 sekund.'
      ],
      comparisonTable: {
        title: 'Macierz architektoniczna: Juniper SRX vs Palo Alto PAN-OS vs Fortinet FortiGate',
        headers: [
          'Obszar',
          'Juniper SRX Series',
          'Palo Alto Networks PAN-OS',
          'Fortinet FortiGate'
        ],
        rows: [
          [
            'Silnik główny',
            'Junos `rpd` + stanowy `flowd` / SPC3',
            'SP3 Parallel App-ID/CTD + DP/FPGA',
            'FortiOS + dedykowane układy NP7 / CP9 / SP5 ASIC'
          ],
          [
            'Ewaluacja NAT w polityce',
            'Pre-NAT src IP, **Post-NAT dst IP**',
            '**Pre-NAT src i dst IP**, Post-NAT strefa',
            'Dopasowanie obiektu VIP (lub Post-DNAT w Central NAT)'
          ],
          [
            'Skala routingu i MPLS',
            'Pełny Junos `rpd` (MPLS, IS-IS, 1M+ BGP)',
            'Korporacyjne Virtual Routers / ARE (FRR)',
            'Silne BGP/OSPF + zintegrowany SD-WAN'
          ],
          [
            'Architektura L3 HA',
            'MNHA (L3 ICL + SRG + synch. RTO) / Cluster',
            'HA1/HA2/HA3 Active-Passive / Active-Active',
            'FGCP (klaster L2) / FGSP (synchronizacja sesji L3)'
          ],
          [
            'Zarządzanie centralne',
            'Security Director Cloud / Mist WAN / NETCONF',
            'Panorama (Template Stacks + Device Groups)',
            'FortiManager + FortiAnalyzer'
          ],
          [
            'Najlepsze dopasowanie',
            'Duże brzegi routingowe, SP/DC, środowiska Junos',
            'Najlepszy App-ID, inspekcja TLS i SecOps UX',
            'Wysokie Gbps/$, NP7 IPsec i zintegrowany SD-WAN oddziałowy'
          ]
        ]
      },
      cliTitles: [
        'Czyste przełożenie DNAT + polityki strefowej z PAN-OS / FortiGate na Juniper SRX',
        'Porównawcze polecenia diagnostyczne (SRX vs PAN-OS vs FortiGate)'
      ],
      expected: 'Simulated evidence: `show security flow session destination-prefix 172.16.50.10` potwierdza, że zmigrowany ruch trafia w regułę `WEB-IN` po translacji `DNAT-EXT`, podczas gdy `show security monitoring fpc 0` wykazuje obciążenie CPU/sesji SPU bezpiecznie w normie.',
      troubleshooting: [
        {
          symptom: 'Skrypt automatyzacji konwertuje 200 reguł przychodzącego NAT z Palo Alto PAN-OS na Juniper SRX i wszystkie publikowane serwery DMZ przestają odpowiadać natychmiast po przełączeniu',
          causes: [
            'Skrypt konwertujący skopiował obiekty docelowe polityk PAN-OS (publiczne VIP-y) dosłownie do polityk SRX, naruszając wymóg dopasowania adresu post-DNAT w politykach SRX.'
          ],
          resolution: [
            'Porównaj `show security nat destination rule all` z `show security policies detail` na SRX.',
            'Przepisz adresy docelowe w politykach SRX na przetłumaczone wewnętrzne prywatne IP (adresy docelowe `pool` DNAT) i potwierdź wzrost w `show security policies hit-count`.'
          ]
        },
        {
          symptom: 'Przepustowość oddziałowego IPsec VPN gwałtownie spada po włączeniu deszyfracji TLS i IPS na zbyt małym modelu zapory',
          causes: [
            'Dobór sprzętu oparto na surowych liczbach odciążenia firewall/IPsec (`NP7` / `FPGA` / `SPC`) zamiast wydajności odszyfrowanego Threat Prevention, co wysyciło CPU/SPU po ominięciu offloadu przez SSL proxy.'
          ],
          resolution: [
            'Sprawdź `show security monitoring` (SRX) / `show running resource-monitor` (PAN-OS) / `diagnose sys npu-session` (FortiGate), potwierdzając ominięcie offloadu i nasycenie CPU.',
            'Wyłącz z deszyfracji SSL zaufane strumienie o dużym natężeniu (`zoom`, `teams`, wewnętrzna replikacja) i dobierz sprzęt według wyników Threat Prevention z TLS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przy migracji przychodzących reguł zapory z Palo Alto PAN-OS na Juniper SRX, która jedna różnica architektoniczna NAT/polityk psuje najwięcej konwersji?',
          a: 'W Palo Alto PAN-OS polityki bezpieczeństwa oceniają **adres IP pre-NAT** wraz ze **strefą post-NAT** — więc przychodząca reguła DNAT wskazuje publiczny VIP w polityce bezpieczeństwa. W Juniper SRX Destination NAT i Static NAT wykonują się *przed* ewaluacją polityki, więc polityka SRX MUSI dopasować **prywatne IP post-NAT** (`172.16.x`), a nie publiczny VIP.'
        },
        {
          q: 'W jakich scenariuszach korporacyjnych architekt Principal świadomie wybierze Juniper SRX zamiast Palo Alto PAN-OS lub Fortinet FortiGate?',
          a: 'Juniper SRX wyróżnia się, gdy brama bezpieczeństwa musi jednocześnie pełnić funkcję pełnoskalowego routera (multi-VRF BGP, IS-IS, integracja brzegu MPLS L3VPN/EVPN, >500k tras BGP), gdy wymagane jest rozproszone geograficznie **Layer 3 Multinode HA (MNHA)** bez rozciągania L2 lub gdy zespół NetDevOps standaryzuje już automatyzację Junos OS NETCONF/PyEZ/Mist.'
        }
      ],
      labExercise: {
        title: 'Międzydostawcowa konwersja reguł PAN-OS na SRX i ćwiczenie weryfikacyjne',
        objectives: [
          'Przełożyć 3-regułową politykę pre-NAT DNAT z PAN-OS czysto na semantykę post-DNAT SRX.',
          'Zweryfikować stan sesji i kompletność `proxy-arp`.'
        ],
        steps: [
          'Weź 3-regułową przychodzącą politykę PAN-OS odwołującą się do publicznych VIP-ów (`203.0.113.50–52`) i zmapuj każdą na `destination pool` + `proxy-arp` + prywatne obiekty `global` post-DNAT w SRX.',
          'Wykonaj commit przez `configure private` + `commit check` i sprawdź, że żaden symulowany ruch nie wpada w `default-deny`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 22: junos-qfx-evpn-anycast-dist-routing
  // =========================================================================
  regTopic(
    'juniper',
    'junos-qfx-evpn-anycast-dist-routing',
    {
      title: 'Anycast-шлюзи QFX EVPN-VXLAN: virtual-gateway-address, керування default-gateway і MAC-VRF проти Legacy Switch',
      designBrief: 'Проєктуйте active-active Anycast-шлюзи EVPN-VXLAN на комутаторах QFX5120/5130, розрізняйте virtual-gateway-address і чистий Anycast IRB IP, контролюйте анонси Type-2 default-gateway та стандартизуйтесь на instance-type mac-vrf.',
      overview: 'У фабриках Edge-Routed Bridging (ERB) на комутаторах Juniper QFX5120/EX4650/QFX5130 кожен листковий комутатор виступає active-active маршрутизатором першого хопу для підключених серверних VLAN. Junos підтримує дві окремі архітектури розподілених шлюзів: **Pure Anycast Gateway** (ідентична IP-адреса `irb.<id>` + спільний `mac` на кожному листку) та **Virtual Gateway Address (VGA)** (унікальна локальна первинна IP на `irb` кожного листка в парі зі спільною `virtual-gateway-address` + `virtual-gateway-v4-mac`). Водночас сучасний Junos замінює монолітний глобальний екземпляр `default-switch` EVPN ізольованими контейнерами `instance-type mac-vrf` — запобігаючи перетинам VLAN між тенантами та плутанині RD/RT.',
      keyConcepts: [
        {
          term: 'Чистий Anycast IRB проти Virtual Gateway Address (`virtual-gateway-address`)',
          detail: 'Чистий Anycast призначає ту саму `/24` IP і кастомний `mac` на `irb.<id>` на всіх листках — просто й економно щодо IP, але листки не мають унікальної локальної IP-адреси в підмережі для по-листкового ретранслятора DHCP, пірингу OSPF/BGP із серверами чи SNMP/ICMP діагностики. `virtual-gateway-address` дає кожному листку власну `preferred` IP (`.2`, `.3`, `.4`) при спільному `.1` + `virtual-gateway-v4-mac` для шлюзу хостів.'
        },
        {
          term: '`virtual-gateway-accept-data` та дропи при Active-Active ESI-LAG',
          detail: 'Без `set interfaces irb unit <id> virtual-gateway-accept-data` листок QFX у режимі active-active multihoming здатен відхиляти L3-кадри на адресу virtual-gateway MAC, якщо саме цей листок не є Designated Forwarder або тримає вторинний контекст MAC. Увімкнення `virtual-gateway-accept-data` гарантує симетричне апаратне пересилання на кожному VTEP.'
        },
        {
          term: '`protocols evpn default-gateway` (`do-not-advertise` проти `no-gateway-community`)',
          detail: 'У чистому Anycast ERB, де кожен листок має однаковий IP/MAC шлюзу, залишений типовий анонс Type-2 default-gateway заливає control plane конкуруючими VTEP для одного MAC-IP. `default-gateway do-not-advertise` прибирає цей шторм; `no-gateway-community` застосовується в гібридах CRB/VGA, коли віддалені L2-листки мають вивчити розташування шлюзу без встановлення прапора Extended Community.'
        },
        {
          term: '`instance-type mac-vrf` проти спадкового `default-switch`',
          detail: 'Застарілий `default-switch` привʼязує всі EVPN VLAN/VNI до одного глобального `switch-options` та `protocols evpn` — забороняючи перехресні VLAN ID різних тенантів. `instance-type mac-vrf` (`vlan-based`, `vlan-aware` або `vlan-bundle` service-type) ізолює кожного тенанта власними `route-distinguisher`, `vrf-target` та `vtep-source-interface`.'
        }
      ],
      architectureDetails: [
        'Вибір `service-type` усередині `mac-vrf`: обирайте `vlan-aware`, коли кілька VLAN ділять одну tenant MAC-VRF і спільний route-target із власними bridge domains (`vxlan vni` на VLAN); `vlan-based` — для суворої ізоляції 1:1 VLAN-to-EVI на сервіс; `vlan-bundle` — для провайдерського Q-in-Q транспорту в одній таблиці MAC.',
        'Сумісність із DHCP Relay і маршрутизацією до обчислень: якщо сервери будують BGP напряму з ToR-листками QFX (Kubernetes Calico/Cilium BGP або Nutanix/VMware), чистий Anycast ламає TCP BGP, бо обидва листки мають одну IP! Використовуйте `virtual-gateway-address`, щоб кожен листок мав унікальний `preferred` IP для пірингу, поки VM ходять у спільний `.1` VGA.',
        'Передумови та попередження про операційний ризик: Junos НЕ підтримує безшовного змішування чи конвертації на льоту між спадковим `default-switch` EVPN (`switch-options` + глобальний `protocols evpn`) та `instance-type mac-vrf` для тих самих VLAN/VNI на одному комутаторі. Міграція потребує вікна обслуговування, переведення листків по секціях або тимчасового L3-транзиту й перевірки ємності UFT перед увімкненням `proxy-macip-advertisement`.',
        'Детермінований відкат: готуйте правки `mac-vrf` чи `irb` `virtual-gateway-address` у `configure private`, перевірте `commit check`, застосуйте через `commit confirmed 5`, підтвердьте `show mac-vrf forwarding mac-ip-table` і ARP шлюзу на хостах та відкочуйте `rollback 1` + `commit` при збої звʼязності IRB.'
      ],
      cliTitles: [
        'QFX5120 ERB Anycast-шлюз на базі MAC-VRF (vlan-aware) + Virtual Gateway Address',
        'Варіант чистого Anycast Gateway (do-not-advertise) та операційна верифікація'
      ],
      expected: 'Simulated evidence: `show mac-vrf forwarding mac-ip-table instance PROD-MACVRF` відображає `10.110.0.1`, привʼязаний до локального IRB `00:00:5e:00:01:10` з активним `virtual-gateway-accept-data`, а `show evpn database` підтверджує нульовий фліп MAC шлюзу між сусідніми VTEP.',
      troubleshooting: [
        {
          symptom: 'Двомходові сервери ESI-LAG періодично втрачають 50% трафіку до шлюзу `10.110.0.1`, хоча локальний ARP розвʼязується чисто',
          causes: [
            'На `irb.110` пропущено `virtual-gateway-accept-data`, тому один із листків відкидає L3-пакети на `virtual-gateway-v4-mac`, коли хеш LACP приводить їх на не-власника.',
            'Розбіжність `virtual-gateway-v4-mac` або `mac` між Leaf-1 і Leaf-2.'
          ],
          resolution: [
            'Перевірте `show interfaces irb.110 extensive` на кожному VTEP для підтвердження ідентичного віртуального MAC (`00:00:5e:00:01:10`) і ввімкненого `virtual-gateway-accept-data`.',
            'Додайте `set interfaces irb unit 110 virtual-gateway-accept-data` на всіх листках через `commit confirmed 3`.'
          ]
        },
        {
          symptom: 'Після переходу з CRB на Pure Anycast ERB листки інсталюють віддалений шлях VTEP для `00:00:5e:00:53:10` і женуть локальний трафік через spine',
          causes: [
            '`protocols evpn default-gateway` залишився на типовій поведінці анонсування (`advertise`), тож листки імпортували віддалені маршрути Type-2 для ідентичного MAC/IP шлюзу.'
          ],
          resolution: [
            'Налаштуйте `set routing-instances PROD-MACVRF protocols evpn default-gateway do-not-advertise` на всіх Pure Anycast ERB листках (або `no-gateway-community` для гібридів VGA за потреби).',
            'Переконайтеся, що `show evpn database` очищає віддалене володіння MAC шлюзу й повертає суворо локальне пересилання IRB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час налаштування EVPN-VXLAN Anycast-шлюзів на комутаторах QFX5120, чому архітектор обирає `virtual-gateway-address` з унікальними локальними IRB IP замість однакового первинного `irb` IP на всіх листках?',
          a: 'Хоча чистий Anycast (однаковий первинний IP IRB + `mac`) економить адреси, комутатори не можуть ініціювати унікальні для листка control-plane сесії (по-листковий source IP для DHCP relay, ICMP-діагностику чи eBGP-піринг від обчислювальних/Kubernetes-вузлів до кожного ToR) зі спільного anycast IP. `virtual-gateway-address` надає кожному листку унікальний `preferred` локальний IP поруч зі спільним віртуальним IP і MAC шлюзу для робочих навантажень.'
        },
        {
          q: 'Що ламається у фабриці EVPN-VXLAN ERB, якщо залишити `protocols evpn default-gateway` у типовій поведінці анонсування замість `do-not-advertise` або `no-gateway-community`?',
          a: 'Коли всі листки поділяють ідентичні Anycast IP та MAC шлюзу, анонсування цього MAC-IP шлюзу через EVPN Type-2 змушує конкуруючі VTEP перезаписувати чи флапати локальні записи шлюзу — спричиняючи асиметричне петляння через VXLAN, хибні події мобільності MAC або дропи ARP. `do-not-advertise` приглушує віддалені Type-2 маршрути шлюзу в Pure Anycast ERB.'
        },
        {
          q: 'Чому не можна на льоту (in-place) перевести живий тенант QFX EVPN-VXLAN із застарілого `default-switch` на `instance-type mac-vrf` і які структурні переваги виправдовують вікно робіт?',
          a: 'Junos забороняє одночасне привʼязування одного й того самого VLAN ID / VNI у глобальному `default-switch` (`switch-options`) та в іменованому `mac-vrf` на одному комутаторі — тож перехід вимагає планового вікна перемикання. `mac-vrf` чітко розділяє політики RD/RT для кожного тенанта, дозволяє перетин VLAN ID, задає явний `service-type` (`vlan-based`/`vlan-aware`/`vlan-bundle`) та узгоджується з Apstra.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з QFX MAC-VRF Anycast Gateway та перевірки відмовостійкості VGA',
        objectives: [
          'Розгорнути `vlan-aware` `mac-vrf` із `virtual-gateway-address` та `virtual-gateway-accept-data`.',
          'Порівняти анонси шлюзу EVPN Type-2 між `do-not-advertise` та `no-gateway-community`.'
        ],
        steps: [
          'Налаштуйте Leaf-1 (`10.110.0.2/24`) та Leaf-2 (`10.110.0.3/24`) зі спільним `virtual-gateway-address 10.110.0.1` і `virtual-gateway-v4-mac 00:00:5e:00:01:10` у `PROD-MACVRF`.',
          'Перевірте `show mac-vrf forwarding mac-ip-table instance PROD-MACVRF` і переконайтеся, що хост на ESI-LAG безперервно пінгує `10.110.0.1` під час дренажу аплинка одного листка.',
          'Порівняйте `show route table PROD-MACVRF.evpn.0` до і після перемикання `default-gateway no-gateway-community` проти `do-not-advertise`.'
        ]
      }
    },
    {
      title: 'Bramy Anycast QFX EVPN-VXLAN: virtual-gateway-address, kontrola default-gateway i MAC-VRF vs Legacy Switch',
      designBrief: 'Projektuj aktywne bramy Anycast EVPN-VXLAN na przełącznikach QFX5120/5130, rozróżniaj virtual-gateway-address od czystego Anycast IRB IP, kontroluj rozgłoszenia Type-2 default-gateway i standaryzuj się na instance-type mac-vrf.',
      overview: 'W fabricach Edge-Routed Bridging (ERB) na przełącznikach Juniper QFX5120/EX4650/QFX5130 każdy przełącznik leaf pełni funkcję aktywnego routera pierwszego skoku dla podpiętych serwerowych VLAN-ów. Junos wspiera dwie architektury rozproszonych bram: **Pure Anycast Gateway** (identyczne IP `irb.<id>` + wspólny `mac` na każdym leafie) oraz **Virtual Gateway Address (VGA)** (unikalne per-leaf podstawowe IP na `irb` w parze ze wspólnym `virtual-gateway-address` + `virtual-gateway-v4-mac`). Jednocześnie nowoczesny Junos zastępuje monolityczną globalną instancję `default-switch` EVPN izolowanymi kontenerami `instance-type mac-vrf` — eliminując kolizje VLAN-ów między tenantami i splątanie RD/RT.',
      keyConcepts: [
        {
          term: 'Czysty Anycast IRB vs Virtual Gateway Address (`virtual-gateway-address`)',
          detail: 'Czysty Anycast nadaje identyczne `/24` IP oraz własny `mac` na `irb.<id>` wszystkich leafów — prosto i oszczędnie adresowo, ale poszczególne leafy nie mają unikalnego źródłowego IP w podsieci dla per-leaf DHCP relay, sesji OSPF/BGP do serwerów czy diagnostyki SNMP/ICMP. `virtual-gateway-address` przydziela każdemu leafowi własne `preferred` IP (`.2`, `.3`, `.4`), dzieląc `.1` + `virtual-gateway-v4-mac` dla bram hostów.'
        },
        {
          term: '`virtual-gateway-accept-data` i gubienie ruchu w Active-Active ESI-LAG',
          detail: 'Bez `set interfaces irb unit <id> virtual-gateway-accept-data` leaf QFX w multihomingu active-active może odrzucać ramki L3 zaadresowane na virtual-gateway MAC, jeśli dany leaf nie jest Designated Forwarderem lub trzyma wtórny kontekst MAC. Włączenie `virtual-gateway-accept-data` gwarantuje symetryczny routing sprzętowy na każdym VTEP.'
        },
        {
          term: '`protocols evpn default-gateway` (`do-not-advertise` vs `no-gateway-community`)',
          detail: 'W czystym Anycast ERB, gdzie wszystkie leafy dzielą dokładnie ten sam IP/MAC bramy, pozostawienie domyślnego rozgłaszania Type-2 default-gateway zalewa control plane konkurującymi trasami VTEP dla jednego MAC-IP. `default-gateway do-not-advertise` ucina ten szum; `no-gateway-community` stosuje się w hybrydach CRB/VGA, gdy zdalne leafy L2 muszą poznać położenie bramy bez flagi Extended Community.'
        },
        {
          term: '`instance-type mac-vrf` vs starszy `default-switch`',
          detail: 'Starszy `default-switch` spina wszystkie VLAN-y/VNI EVPN w jednej globalnej sekcji `switch-options` i `protocols evpn` — blokując nakładające się ID VLAN między tenantami. `instance-type mac-vrf` (`vlan-based`, `vlan-aware` lub `vlan-bundle` service-type) izoluje każdego tenanta osobnym `route-distinguisher`, `vrf-target` oraz `vtep-source-interface`.'
        }
      ],
      architectureDetails: [
        'Dobór `service-type` wewnątrz `mac-vrf`: wybierz `vlan-aware`, gdy wiele VLAN-ów współdzieli jedną instancję tenant MAC-VRF i jeden route-target przy osobnych domenach mostkowania (`vxlan vni` na VLAN); `vlan-based` dla ścisłej izolacji 1:1 VLAN-do-EVI per usługa; `vlan-bundle` dla transportu Q-in-Q we wspólnej tablicy MAC.',
        'Zgodność z DHCP Relay i routingiem do węzłów obliczeniowych: jeśli serwery zestawiają BGP bezpośrednio z leafami ToR QFX (Kubernetes Calico/Cilium BGP lub Nutanix/VMware), czysty Anycast psuje sesję TCP BGP z powodu współdzielonego IP! Wdróż `virtual-gateway-address`, aby każdy leaf miał unikalne IP `preferred` do sąsiedztwa, podczas gdy VM kierują ruch na wspólny `.1` VGA.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: Junos NIE pozwala na bezuderzeniowe współistnienie ani konwersję w miejscu między starszym `default-switch` EVPN (`switch-options` + globalne `protocols evpn`) a `instance-type mac-vrf` dla tych samych VLAN/VNI na jednym przełączniku. Migracja wymaga okna serwisowego, przełączania leafów podami lub przez tymczasowy tranzyt L3 i sprawdzenia pojemności UFT przed włączeniem `proxy-macip-advertisement`.',
        'Deterministyczny rollback: przygotuj zmiany `mac-vrf` lub `irb` `virtual-gateway-address` w `configure private`, sprawdź `commit check`, wdróż przez `commit confirmed 5`, zweryfikuj `show mac-vrf forwarding mac-ip-table` oraz ARP bramy na hostach i wycofaj przez `rollback 1` + `commit` w razie utraty osiągalności IRB.'
      ],
      cliTitles: [
        'Brama Anycast QFX5120 ERB w MAC-VRF (vlan-aware) + Virtual Gateway Address',
        'Opcja czystego Anycast Gateway (do-not-advertise) i weryfikacja operacyjna'
      ],
      expected: 'Simulated evidence: `show mac-vrf forwarding mac-ip-table instance PROD-MACVRF` wymienia `10.110.0.1` powiązane z lokalnym IRB `00:00:5e:00:01:10` przy aktywnym `virtual-gateway-accept-data`, a `show evpn database` potwierdza brak konfliktowego flappingu MAC bramy między sąsiednimi VTEP.',
      troubleshooting: [
        {
          symptom: 'Podwójnie podłączone serwery ESI-LAG gubią okresowo 50% ruchu do bramy domyślnej `10.110.0.1`, mimo że lokalny ARP rozwiązuje się poprawnie',
          causes: [
            'Na `irb.110` pominięto `virtual-gateway-accept-data`, co powoduje odrzucanie przez jeden z leafów pakietów L3 kierowanych na `virtual-gateway-v4-mac` przy haszowaniu na łącze nie-właściciela.',
            'Niezgodny `virtual-gateway-v4-mac` lub `mac` między Leaf-1 a Leaf-2.'
          ],
          resolution: [
            'Sprawdź `show interfaces irb.110 extensive` na każdym VTEP, potwierdzając identyczny wirtualny MAC (`00:00:5e:00:01:10`) i włączony `virtual-gateway-accept-data`.',
            'Wdróż `set interfaces irb unit 110 virtual-gateway-accept-data` na wszystkich uczestniczących leafach z `commit confirmed 3`.'
          ]
        },
        {
          symptom: 'Po przejściu z CRB na Pure Anycast ERB leafy instalują zdalną ścieżkę VTEP dla `00:00:5e:00:53:10` i zawracają ruch lokalny przez spine',
          causes: [
            '`protocols evpn default-gateway` pozostał przy domyślnym rozgłaszaniu (`advertise`), więc leafy zaimportowały zdalne trasy Type-2 dla identycznego MAC/IP bramy.'
          ],
          resolution: [
            'Skonfiguruj `set routing-instances PROD-MACVRF protocols evpn default-gateway do-not-advertise` na wszystkich leafach Pure Anycast ERB (lub `no-gateway-community` w hybrydach VGA).',
            'Potwierdź, że `show evpn database` oczyszcza zdalną własność MAC bramy i przywraca czysto lokalne przekazywanie IRB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Konfigurując bramy Anycast EVPN-VXLAN na przełącznikach QFX5120, dlaczego architekt wybiera `virtual-gateway-address` z unikalnymi adresami IRB per leaf zamiast identycznego podstawowego IP `irb` na wszystkich leafach?',
          a: 'Choć czysty Anycast (identyczne podstawowe IP IRB + `mac`) oszczędza adresy, przełączniki nie mogą inicjować unikalnych dla leafa sesji płaszczyzny sterowania (np. źródłowego IP przekaźnika DHCP per leaf, diagnostyki ICMP czy sesji eBGP z węzłów obliczeniowych/Kubernetes do każdego ToR) ze współdzielonego IP anycast. `virtual-gateway-address` daje każdemu leafowi unikalny lokalny IP `preferred` obok wspólnego wirtualnego IP i MAC bramy dla maszyn wirtualnych.'
        },
        {
          q: 'Co psuje się w fabricu EVPN-VXLAN ERB, jeśli `protocols evpn default-gateway` pozostanie przy domyślnym rozgłaszaniu zamiast `do-not-advertise` lub `no-gateway-community`?',
          a: 'Gdy wszystkie leafy współdzielą ten sam Anycast IP i MAC bramy, rozgłaszanie tego MAC-IP bramy przez EVPN Type-2 sprawia, że konkurujące VTEP nadpisują lub flappują lokalne wpisy bramy — powodując asymetryczne odbicia po VXLAN, fałszywe alerty mobilności MAC albo odrzucenia odpowiedzi ARP. `do-not-advertise` wyłącza rozgłaszanie zdalnych tras bramy Type-2 w Pure Anycast ERB.'
        },
        {
          q: 'Dlaczego nie można zmigrować żywego tenanta QFX EVPN-VXLAN w miejscu (in-place) ze starszego `default-switch` do `instance-type mac-vrf` i jakie korzyści uzasadniają okno serwisowe?',
          a: 'Junos zabrania jednoczesnego wiązania tego samego VLAN ID / VNI wewnątrz globalnego `default-switch` (`switch-options`) i nazwanego `mac-vrf` na tym samym przełączniku — więc konwersja wymaga planowanego okna serwisowego. `mac-vrf` czysto rozdziela polityki RD/RT per tenant, dopuszcza nakładające się ID VLAN, wymusza jawny `service-type` (`vlan-based`/`vlan-aware`/`vlan-bundle`) i integruje się natywnie z Apstra.'
        }
      ],
      labExercise: {
        title: 'Laboratorium bramy Anycast QFX MAC-VRF i weryfikacji failover VGA',
        objectives: [
          'Wdrożyć instancję `vlan-aware` `mac-vrf` z `virtual-gateway-address` oraz `virtual-gateway-accept-data`.',
          'Porównać różnice w rozgłaszaniu bramy EVPN Type-2 między `do-not-advertise` a `no-gateway-community`.'
        ],
        steps: [
          'Skonfiguruj Leaf-1 (`10.110.0.2/24`) i Leaf-2 (`10.110.0.3/24`) ze wspólnym `virtual-gateway-address 10.110.0.1` oraz `virtual-gateway-v4-mac 00:00:5e:00:01:10` w `PROD-MACVRF`.',
          'Sprawdź `show mac-vrf forwarding mac-ip-table instance PROD-MACVRF` i potwierdź, że host ESI-LAG pinguje `10.110.0.1` nieprzerwanie podczas drenażu uplinku jednego leafa.',
          'Porównaj `show route table PROD-MACVRF.evpn.0` przed i po przełączeniu `default-gateway no-gateway-community` vs `do-not-advertise`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 23: junos-qfx-spine-leaf-dci-type5
  // =========================================================================
  regTopic(
    'juniper',
    'junos-qfx-spine-leaf-dci-type5',
    {
      title: 'QFX Spine-Leaf DCI: маршрутизація EVPN Type-5 IP Prefix, петлі T5 проти IRB та приглушення ARP/ND',
      designBrief: 'Зʼєднуйте географічно рознесені ЦОД на QFX EVPN-VXLAN за допомогою маршрутів EVPN Type-5 IP Prefix, запобігайте петлям маршрутизації Type-5 проти Type-2/IRB на Border Leaf та оптимізуйте WAN через приглушення ARP/ND.',
      overview: 'Масштабування EVPN-VXLAN між кількома дата-центрами (DCI) вимагає чіткого розмежування між розтягуванням доменів Layer 2 (Type-2/Type-3) і чистою L3-маршрутизацією префіксів через **EVPN Type-5 (IP Prefix Routes)**. На прикордонних листках QFX5120/5130/10002 блок `ip-prefix-routes` у `instance-type vrf` забезпечує міжмайданчикову маршрутизацію через L3VNI без розтягування широкомовних доменів. Водночас гібридні DCI, де поєднується вибіркове L2-розтягування та L3 Type-5 експорт через резервні Border Leaves, загрожують підступними **петлями пересилання T5-проти-IRB** і застарілим кешем ARP/ND-приглушення без жорсткого контролю Route Target, split-horizon і фільтрації хост-маршрутів `/32`.',
      keyConcepts: [
        {
          term: 'Режими EVPN Type-5: `direct-nexthop` проти розвʼязання через Gateway IP',
          detail: 'У чистому Type-5 (`advertise direct-nexthop`) Border Leaf анонсує `5:<RD>::<prefix>/<len>` із нульовим Gateway IP та власним VTEP loopback як EVPN protocol next-hop — забезпечуючи симетричний L3VNI-маршрутинг напряму без залежності від Type-2 MAC. У режимі Gateway-IP (ненульовий GW IP) віддалені VTEP мусять рекурсивно розвʼязувати Gateway IP через маршрут Type-2 MAC-IP, що корисно при стикуванні із зовнішніми не-EVPN шлюзами.'
        },
        {
          term: 'Петлі T5 проти IRB / Type-2 на резервованих Border Leaves DCI',
          detail: 'Коли два Border Leaves (BL1 і BL2) зʼєднують DC1 та DC2 й водночас розтягують VLAN 100 (`irb.100`), BL1 може знати підмережу DC1 `10.10.0.0/24` локально через IRB/Type-2 ТА отримати Type-5 суму/маршрут від BL2 чи DC2. Без явної експортної політики фільтрації `/32` Type-2 витоків, ізоляції community `vrf-target` і DCI `interconnect` split-horizon/переписування RT трафік петлятиме між BL1 і BL2 крізь DCI!'
        },
        {
          term: 'Приглушення ARP/ND (`proxy-arp` / `ip-address-learning`)',
          detail: 'Увімкнене під VLAN-ами `mac-vrf` (`proxy-macip-advertisement` + `protocols evpn ip-address-learning`), воно дозволяє кожному локальному листку перехоплювати хостові ARP Who-Has та ICMPv6 NS і відповідати з локальної EVPN Type-2 таблиці `mac-ip-table` замість заливання BUM-кадрів через дорогі DCI WAN-канали.'
        },
        {
          term: 'DCI Border-Leaf Stitching (`interconnect`) проти наскрізного EVPN',
          detail: 'Наскрізний EVPN тягне один спільний BGP-оверлей поверх WAN (просто, але відкриває DC1 до штормів Type-3 BUM із DC2). Шлюз Border-Leaf `interconnect` (QFX10002/MX) термінує внутрішні VXLAN-тунелі на межі, транслює Route Target і захищає майданчики обмеженням BUM та агрегацією Type-5.'
        }
      ],
      architectureDetails: [
        'Запобігання витоку `/32` хост-маршрутів у Type-5 крізь DCI: типово локальний IRB ARP або `proxy-macip-advertisement` здатні інжектувати `/32` хост-маршрути в L3 VRF (`TENANT-A.inet.0`). Завжди ставте явну політику `ip-prefix-routes export`, що пропускає лише цільові агреговані підмережі (наприклад, `/16`–`/24` і ріже `/32`), щоб міграції Type-2 у DC1 не трясли таблиці Type-5 у DC2!',
        'Узгодженість L3VNI і VTEP Source: симетрична маршрутизація Type-5 вимагає ідентичного L3VNI (`protocols evpn ip-prefix-routes vni 50000`) та узгоджених Route Target імпорту/експорту в DC1 і DC2; розбіжність L3VNI спричиняє тихе відкидання декапсуляції VXLAN у PFE, навіть коли `show route` виглядає справним.',
        'Передумови та попередження про операційний ризик: ніколи не зʼєднуйте дві фабрики EVPN-VXLAN неізольованим L2 DCI без `evpn interconnect` / `esi` split-horizon та фільтрації петель Type-2 MAC. Також перевірте, чи кластери БД/балансувальників VIP покладаються на Gratuitous ARP (GARP) — агресивне приглушення ARP без оновлень `proxy-macip-advertisement` здатне затримати збіжність GARP при перемиканні VIP.',
        'Детермінований відкат: готуйте експортні фільтри `ip-prefix-routes` і `vrf-target` у `configure private` із `commit confirmed 5`; перевіряйте `show route table TENANT-A.evpn.0 match-prefix 5:*` та `show evpn ip-prefix-routes`, і негайно відкочуйте `rollback 1` + `commit` при втраті міжмайданчикової звʼязності чи асиметрії ECMP.'
      ],
      cliTitles: [
        'Конфігурація QFX Border Leaf EVPN Type-5 DCI з безпетльовим експортом префіксів',
        'Перевірка маршрутів Type-5, інкапсуляції L3VNI та таблиці приглушення ARP/ND'
      ],
      expected: 'Simulated evidence: `show route table TENANT-A-VRF.evpn.0 match-prefix "5:*"` показує віддалені `/24` Type-5 префікси DC2 через `VNI 50000` без жодного витоку `/32` хост-маршрутів через DCI, а `show mac-vrf forwarding arp-table` підтверджує локальне приглушення ARP прямо зі стану EVPN Type-2.',
      troubleshooting: [
        {
          symptom: 'Border Leaf у DC1 бачить префікси Type-5 від DC2 у `TENANT-A-VRF.evpn.0`, але пакети з DC1 у DC2 тихо зникають на DCI',
          causes: [
            'Розбіжність L3VNI (`vni 50000` у DC1 проти `vni 50001` у DC2) або пропущений `encapsulation vxlan` під `ip-prefix-routes`.',
            'Андерлей spine/WAN не має досяжності до loopback `vtep-source-interface` віддаленого Border Leaf (`10.255.1.22/32`).'
          ],
          resolution: [
            'Перевірте збіг L3VNI та досяжність VTEP loopback через `show evpn ip-prefix-routes instance TENANT-A-VRF` і `show route 10.255.1.22`.',
            'Переконайтеся, що MTU >= 1600 (або 9000 jumbo) по всьому тракту DCI WAN, щоб інкапсульовані VXLAN 1500B кадри не дропались тихо.'
          ]
        },
        {
          symptom: 'Після живої vMotion міграції VM із DC1 в DC2 на розтягнутому VLAN віддалені клієнти не досягають VM понад 10 хвилин попри оновлення Type-2',
          causes: [
            'Приглушення ARP на віддаленому листку відповідало старим кешованим записом MAC-IP, бо мігрована VM не надіслала GARP або на одному IRB було вимкнено `proxy-macip-advertisement`.'
          ],
          resolution: [
            'Увімкніть `proxy-macip-advertisement` узгоджено на всіх розтягнутих `irb` і перевірте `show evpn database mac-address <vm-mac> extensive` на наявність збільшеного порядкового номера мобільності MAC EVPN.',
            'Протестуйте міграцію некритичної VM із моніторингом `show ethernet-switching evpn mac-table` та `mac-vrf forwarding arp-table`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим маршрути префіксів IP EVPN Type-5 `direct-nexthop` операційно відрізняються від Type-5 маршрутів із рекурсивним розвʼязанням через ненульовий IRB Gateway IP при проєктуванні QFX DCI?',
          a: 'З `advertise direct-nexthop` маршрут Type-5 встановлює Gateway IP у `0.0.0.0` і розвʼязує трафік прямо через L3VNI та protocol next-hop VTEP-джерела — повністю прибираючи залежність від обміну Type-2 MAC між майданчиками. Режим із ненульовим Gateway IP змушує приймаючі листки робити рекурсивний пошук Gateway IP у таблиці маршрутів EVPN Type-2, що стає в пригоді при стикуванні із зовнішніми шлюзами.'
        },
        {
          q: 'Як запобігти тому, щоб топологія QFX DCI із двома Border Leaf відбивала вивчені з віддаленого ЦОД префікси EVPN Type-5 назад у локальні IRB-шлюзи чи створювала L3-петлі?',
          a: 'Застосовуйте жорсткі експортні політики `ip-prefix-routes export`, пропускаючи лише локальні підсумовані префікси свого ЦОД (блокуючи витоки `/32`), тримайте унікальні Route Distinguisher (`<loopback>:<id>`) на кожному Border Leaf, розділяйте внутрішні та міжмайданчикові Route Target через `evpn interconnect` або теги community та перевіряйте захист від петель BGP `as-path`/cluster-list на оверлеї DCI.'
        },
        {
          q: 'Чому увімкнення EVPN ARP/ND приглушення всередині `mac-vrf` може викликати тимчасові чорні діри під час живої vMotion міграції VM у разі розсинхронізації таймерів мобільності MAC або `proxy-macip-advertisement`?',
          a: 'Оскільки VTEP локально перехоплюють ARP-запити хостів і відповідають із EVPN Type-2 `mac-ip-table`, будь-яка затримка в оновленні нового порядкового номера MAC+IP переміщеної VM — чи пропущений `proxy-macip-advertisement` на цільовому листку — змушує віддалені VTEP видавати клієнтам стару привʼязку VTEP аж до спливання таймера ARP-кешу.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з багатомайданчикового QFX EVPN Type-5 DCI і фільтрації петель',
        objectives: [
          'Налаштувати `ip-prefix-routes advertise direct-nexthop` із фільтрацією витоків `/32` між DC1 та DC2.',
          'Перевірити пересилання L3VNI та роботу приглушення ARP у `mac-vrf`.'
        ],
        steps: [
          'Побудуйте eBGP/iBGP EVPN оверлей між DC1-BL1 і DC2-BL1 поверх імітованого WAN-андерлею (`MTU 9000`).',
          'Налаштуйте `TENANT-A-VRF` із `vni 50000` та `EXPORT-T5-DCI`, відхиляючи `/32` і пропускаючи `/24` з `10.10.0.0/16`.',
          'Перевірте `show route table TENANT-A-VRF.evpn.0 match-prefix "5:*"` і чистий ping між DC1 (`10.10.10.10`) та DC2 (`10.20.10.10`) без розтягування L2 VLAN.'
        ]
      }
    },
    {
      title: 'QFX Spine-Leaf DCI: routing prefiksów EVPN Type-5, pętle T5 vs IRB i tłumienie ARP/ND',
      designBrief: 'Łącz centra danych QFX EVPN-VXLAN przy użyciu tras IP Prefix EVPN Type-5, zapobiegaj pętlom routingu Type-5 vs Type-2/IRB na Border Leafach i oszczędzaj pasmo WAN dzięki tłumieniu ARP/ND.',
      overview: 'Skalowanie EVPN-VXLAN między wieloma centrami danych (DCI) wymaga świadomego wyboru między rozciąganiem domen warstwy 2 (Type-2/Type-3) a czystym routingiem prefiksów warstwy 3 przez **EVPN Type-5 (IP Prefix Routes)**. Na przełącznikach granicznych QFX5120/5130/10002 sekcja `ip-prefix-routes` w `instance-type vrf` realizuje routing między DC po L3VNI bez rozciągania domen broadcastowych. Jednak hybrydowe DCI łączące wybiórcze rozciąganie L2 z eksportem L3 Type-5 przez redundantne Border Leafy grozi subtelnymi **pętlami przekazywania T5-vs-IRB** oraz czarnymi dziurami przestarzałego cache ARP/ND bez rygorystycznej kontroli Route Target, split-horizon i filtrowania tras hostów `/32`.',
      keyConcepts: [
        {
          term: 'Tryby EVPN Type-5: `direct-nexthop` vs rozwiązywanie przez Gateway IP',
          detail: 'W czystym Type-5 (`advertise direct-nexthop`) Border Leaf rozgłasza `5:<RD>::<prefix>/<len>` z zerowym Gateway IP oraz własnym loopbackiem VTEP jako EVPN protocol next-hop — umożliwiając symetryczny routing L3VNI wprost bez zależności od Type-2 MAC. W trybie Gateway-IP (niezerowy GW IP) zdalne VTEP muszą rekurencyjnie rozwiązywać Gateway IP przez trasę Type-2 MAC-IP, co przydaje się przy styku z zewnętrznymi bramami nie-EVPN.'
        },
        {
          term: 'Pętle T5 vs IRB / Type-2 na redundantnych Border Leafach DCI',
          detail: 'Gdy dwa Border Leafy (BL1 i BL2) łączą DC1 z DC2 i jednocześnie rozciągają VLAN 100 (`irb.100`), BL1 zna podsieć DC1 `10.10.0.0/24` lokalnie przez IRB/Type-2 ORAZ może otrzymać trasę Type-5 od BL2 lub DC2. Bez jawnej polityki eksportu blokującej wycieki `/32` Type-2, separacji `vrf-target` i reguł DCI `interconnect` split-horizon/przepisania RT ruch odbija się w pętli między BL1 i BL2!'
        },
        {
          term: 'Tłumienie ARP/ND (`proxy-arp` / `ip-address-learning`)',
          detail: 'Włączane pod VLAN-ami w `mac-vrf` (`proxy-macip-advertisement` + `protocols evpn ip-address-learning`), pozwala każdemu lokalnemu leafowi przechwytywać żądania ARP Who-Has oraz ICMPv6 NS i odpowiadać wprost z lokalnej bazy EVPN Type-2 `mac-ip-table`, zamiast zalewać łącza WAN ruchem BUM.'
        },
        {
          term: 'Zszywanie DCI Border-Leaf (`interconnect`) vs jednolity EVPN end-to-end',
          detail: 'Jednolity EVPN prowadzi jeden wspólny overlay BGP nad WAN (prostsze, lecz wystawia DC1 na burze Type-3 BUM z DC2). Brama Border-Leaf `interconnect` (QFX10002/MX) zamyka wewnętrzne tunele VXLAN na granicy, tłumaczy Route Targety i chroni obiekty limitowaniem BUM oraz agregacją Type-5.'
        }
      ],
      architectureDetails: [
        'Zapobieganie wyciekom tras hostów `/32` do Type-5 przez DCI: domyślnie lokalne wpisy ARP IRB lub `proxy-macip-advertisement` mogą wstrzykiwać trasy hostów `/32` do L3 VRF (`TENANT-A.inet.0`). Zawsze dołączaj jawną politykę `ip-prefix-routes export` przepuszczającą wyłącznie zamierzone agregaty podsieci (np. `/16`–`/24` z odrzuceniem `/32`), aby mobilność Type-2 w DC1 nie wywoływała flappowania RIB Type-5 w DC2!',
        'Spójność L3VNI i źródła VTEP: symetryczny routing Type-5 wymaga identycznego L3VNI (`protocols evpn ip-prefix-routes vni 50000`) i zgodnych Route Targetów import/export między DC1 a DC2; niezgodne L3VNI powoduje ciche odrzucanie dekapsulacji VXLAN w PFE mimo poprawnego wyniku `show route`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie spinaj dwóch fabriców EVPN-VXLAN nieodizolowanym łączem L2 DCI bez `evpn interconnect` / `esi` split-horizon oraz filtrowania pętli MAC Type-2. Sprawdź też, czy klastry baz danych/load balancery VIP polegają na Gratuitous ARP (GARP) — agresywne tłumienie ARP bez aktualizacji `proxy-macip-advertisement` może opóźniać konwergencję GARP przy przełączeniu VIP.',
        'Deterministyczny rollback: filtry eksportu `ip-prefix-routes` oraz zmiany `vrf-target` wprowadzaj w `configure private` z `commit confirmed 5`; zweryfikuj `show route table TENANT-A.evpn.0 match-prefix 5:*` i `show evpn ip-prefix-routes` oraz natychmiast wycofaj przez `rollback 1` + `commit`, jeśli ucierpi osiągalność między DC lub symetria ECMP.'
      ],
      cliTitles: [
        'Konfiguracja QFX Border Leaf EVPN Type-5 DCI z bezpętlowym eksportem prefiksów',
        'Weryfikacja tras Type-5, enkapsulacji L3VNI oraz tablicy tłumienia ARP/ND'
      ],
      expected: 'Simulated evidence: `show route table TENANT-A-VRF.evpn.0 match-prefix "5:*"` wyświetla zdalne prefiksy `/24` Type-5 z DC2 rozwiązywane przez `VNI 50000` z zerowym wyciekiem tras hostów `/32` przez DCI, podczas gdy `show mac-vrf forwarding arp-table` wykazuje lokalne trafienia tłumienia ARP obsługiwane bezpośrednio ze stanu EVPN Type-2.',
      troubleshooting: [
        {
          symptom: 'Border Leaf w DC1 widzi prefiksy Type-5 z DC2 w `TENANT-A-VRF.evpn.0`, lecz pakiety z DC1 do DC2 giną po cichu w drodze przez DCI',
          causes: [
            'Niezgodność L3VNI (`vni 50000` w DC1 vs `vni 50001` w DC2) lub brak `encapsulation vxlan` pod `ip-prefix-routes`.',
            'Underlay spine/WAN nie ma trasy do loopbacka `vtep-source-interface` zdalnego Border Leafa (`10.255.1.22/32`).'
          ],
          resolution: [
            'Sprawdź zgodność L3VNI oraz osiągalność loopbacka VTEP poleceniami `show evpn ip-prefix-routes instance TENANT-A-VRF` i `show route 10.255.1.22`.',
            'Upewnij się, że MTU >= 1600 (lub 9000 jumbo) jest zachowane na całej trasie DCI WAN, aby pakiety 1500B w VXLAN nie ginęły bez śladu.'
          ]
        },
        {
          symptom: 'Po migracji na żywo vMotion VM z DC1 do DC2 w rozciągniętym VLAN-ie zdalni klienci tracą łączność z VM na ponad 10 minut mimo aktualizacji Type-2',
          causes: [
            'Tłumienie ARP na zdalnym leafie odpowiadało nieaktualnym wpisem MAC-IP z cache, ponieważ przeniesiona VM nie wysłała GARP lub na jednym IRB wyłączono `proxy-macip-advertisement`.'
          ],
          resolution: [
            'Włącz `proxy-macip-advertisement` spójnie na wszystkich rozciągniętych `irb` i sprawdź `show evpn database mac-address <vm-mac> extensive` pod kątem podbitego numeru sekwencyjnego mobilności MAC EVPN.',
            'Przetestuj migrację niekrytycznej VM, obserwując `show ethernet-switching evpn mac-table` oraz `mac-vrf forwarding arp-table`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym trasy prefiksów IP EVPN Type-5 `direct-nexthop` różnią się operacyjnie od tras Type-5 rozwiązywanych rekurencyjnie przez niezerowy IRB Gateway IP w projekcie QFX DCI?',
          a: 'Przy `advertise direct-nexthop` trasa Type-5 ustawia Gateway IP na `0.0.0.0` i rozwiązuje ruch bezpośrednio przez L3VNI oraz protocol next-hop ogłaszającego VTEP — całkowicie usuwając zależność od wymiany MAC Type-2 między centrami. Tryb niezerowego Gateway IP wymusza na odbierających leafach rekurencyjne wyszukanie Gateway IP w tablicy tras EVPN Type-2, co bywa przydatne przy współpracy z zewnętrznymi urządzeniami.'
        },
        {
          q: 'Jak zapobiec temu, by topologia QFX DCI z dwoma Border Leafami odbijała prefiksy EVPN Type-5 poznane ze zdalnego centrum danych z powrotem do lokalnych bram IRB lub tworzyła pętle L3?',
          a: 'Stosuj ścisłe polityki `ip-prefix-routes export` przepuszczające tylko lokalne podsumowane prefiksy DC (blokując wycieki `/32`), utrzymuj unikalne Route Distinguishers (`<loopback>:<id>`) na każdym Border Leafie, rozdzielaj wewnątrz-DC i między-DC Route Targety przez `evpn interconnect` lub tagowanie community oraz kontroluj sprawdzanie pętli BGP `as-path`/cluster-list na overlayu DCI.'
        },
        {
          q: 'Dlaczego włączenie tłumienia EVPN ARP/ND w `mac-vrf` może powodować przejściowe czarne dziury przy migracji vMotion na żywo, jeśli timery mobilności MAC lub `proxy-macip-advertisement` się rozjadą?',
          a: 'Ponieważ przełączniki VTEP przechwytują zapytania ARP lokalnie i odpowiadają z bazy EVPN Type-2 `mac-ip-table`, jakiekolwiek opóźnienie w rozgłoszeniu zaktualizowanego numeru sekwencyjnego MAC+IP przeniesionej VM — albo brak `proxy-macip-advertisement` na leafie docelowym — sprawia, że zdalne VTEP podają klientom stary adres VTEP aż do wygaśnięcia lokalnego cache ARP.'
        }
      ],
      labExercise: {
        title: 'Laboratorium wielooddziałowego QFX EVPN Type-5 DCI i filtrowania pętli',
        objectives: [
          'Skonfigurować `ip-prefix-routes advertise direct-nexthop` z blokowaniem wycieków `/32` między DC1 a DC2.',
          'Zweryfikować przekazywanie L3VNI i działanie tłumienia ARP w `mac-vrf`.'
        ],
        steps: [
          'Zestaw overlay eBGP/iBGP EVPN między DC1-BL1 a DC2-BL1 przez symulowany underlay WAN (`MTU 9000`).',
          'Skonfiguruj `TENANT-A-VRF` z `vni 50000` oraz `EXPORT-T5-DCI` odrzucającym `/32`, a przepuszczającym `/24` z `10.10.0.0/16`.',
          'Sprawdź `show route table TENANT-A-VRF.evpn.0 match-prefix "5:*"` i potwierdź płynny ping między DC1 (`10.10.10.10`) a DC2 (`10.20.10.10`) bez rozciągania VLAN-ów L2.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 24: junos-apstra-ibn-blueprints
  // =========================================================================
  regTopic(
    'juniper',
    'junos-apstra-ibn-blueprints',
    {
      title: 'Juniper Apstra Intent-Based Networking: Device Profiles, Blueprints, IBA-зонди та відхилення конфігурацій',
      designBrief: 'Моделюйте фабрики ЦОД через Device Profiles, Logical Devices, Rack Types і Blueprints в Apstra, перевіряйте здоровʼя через зонди Intent-Based Analytics (IBA) та безпечно усувайте ручні відхилення Config Deviations.',
      overview: 'Juniper Apstra — це мультивендорна система Intent-Based Networking (IBN), побудована на базі **графової БД єдиного джерела істини (SSOT)**. Замість крихких текстових шаблонів CLI Apstra моделює апаратні профілі (**Device Profiles**), вендорно-незалежні макети портів (**Logical Devices**), фізичні привʼязки (**Interface Maps**), **Rack Types** і **Blueprint Templates** — автономно генеруючи повні конфігурації EVPN-VXLAN і безперервно звіряючи живу телеметрію з наміром графу через зонди **Intent-Based Analytics (IBA)**.',
      keyConcepts: [
        {
          term: 'Device Profiles, Logical Devices та Interface Maps',
          detail: '**Device Profiles** описують точне фізичне залізо (модель ASIC, швидкості портів, правила breakout, драйвер Junos/EOS/NX-OS/SONiC). **Logical Devices** — це абстрактні шаблони портів (`32x100G-Spine` чи `48x25G+8x100G-Leaf`). **Interface Maps** повʼязують Logical Device із Device Profile, дозволяючи розгортати ті самі Rack Types і Blueprints на QFX5120, QFX5130 або сторонніх NOS.'
        },
        {
          term: 'Rack Types, Templates і Blueprints (`Uncommitted` проти `Committed`)',
          detail: '**Rack Types** задають пари листків (ESI-LAG/standalone) і підключення серверів/СЗД. **Templates** поєднують кількість Spine і Rack Types у 3- або 5-рівневий IP Clos. Екземпляр шаблону утворює живий **Blueprint**, де підготовлені правки спершу проходять перевірки графу в стані `Uncommitted` перед розкочуванням на комутатори.'
        },
        {
          term: 'Зонди Intent-Based Analytics (IBA) і графові запити',
          detail: 'Замість сліпого SNMP-опитування портів зонди IBA підписуються на потокову телеметрію пристроїв і одночасно запитують SSOT-граф: наприклад, перевіряють, що *кожен* очікуваний eBGP-сусід андерлею в blueprint має стан `Established`, ловлять дисбаланс ECMP на лінках spine, перевіряють списки флуду VTEP EVPN і миттєво сигналізують переплутані патчкорди за LLDP.'
        },
        {
          term: 'Config Deviations і відкат Time Voyager',
          detail: 'Будь-яка позапланова ручна CLI-правка (`configure; commit`) на керованому QFX піднімає червону тривогу **Config Deviation Anomaly**, порівнюючи робочий конфіг Junos з еталонним Golden Config від Apstra. Оператори вирішують відхилення або через **Apply Full Config** (повернення наміру), або переносячи корисну зміну в **Configlet**. **Time Voyager** зберігає кожну ревізію blueprint для детермінованого відкату всієї фабрики.'
        }
      ],
      architectureDetails: [
        'Агенти On-Box проти Off-Box: Apstra керує комутаторами QFX через **Off-Box Agent** (сервер Apstra підключається віддалено через Junos NETCONF/API без займання flash комутатора) або **On-Box Agent** (демон всередині Junos/Linux, що шле високочастотну потокову телеметрію). Завжди перевіряйте матрицю сумісності перед вибором On-Box чи Off-Box.',
        'Гігієна Configlets і Property Sets: специфічні функції Junos поза базовим UI Blueprint (наприклад, кастомні SNMPv3 traps, TACACS+ чи граничні firewall-фільтри) оформлюються у версіонованих **Configlets** із Jinja2-змінними, а не через ручний SSH.',
        'Передумови та попередження про операційний ризик: ніколи не робіть неузгоджені ручні `configure; commit` правки на комутаторі під керуванням Apstra — наступний commit у blueprint Apstra ПЕРЕЗАПИШЕ ручні CLI-правки й може покласти продакшн, якщо терміновий хотфікс не перенесено у Configlet чи Blueprint. Завжди оновлюйте Junos OS суворо в межах Hardware Compatibility List (HCL) Apstra.',
        'Детермінований відкат через Time Voyager: перед великими змінами blueprint (нові VRF, розширення листків, політики маршрутизації) перевірте мітку поточної ревізії Time Voyager; якщо після коміту IBA-зонди почервоніли, відновіть попередню ревізію в Time Voyager і закомітьте атомарне повернення всієї фабрики.'
      ],
      cliTitles: [
        'Перевірка системного агента Apstra, телеметрії та маркерів керованого конфігу на комутаторі',
        'Структурований Configlet Apstra (Junos) і безпечне усунення Config Deviation'
      ],
      expected: 'Simulated evidence: `show bgp summary` і `show lldp neighbors` збігаються з топологією Apstra Blueprint 1:1 із нульовими Cabling Anomalies, нульовими Config Deviations та зеленим статусом усіх IBA-зондів (`BGP Session`, `Traffic Imbalance`, `EVPN Type-3`).',
      troubleshooting: [
        {
          symptom: 'Щойно змонтований листок QFX5120 падає при розгортанні Blueprint із червоними `Cabling Anomaly` та `BGP Anomaly` на аплинках Spine',
          causes: [
            'Оптичний кабель увімкнули в `et-0/0/49` замість `et-0/0/48`, АБО до Logical Device листка привʼязали невірний **Interface Map** (наприклад, `4x25G` breakout замість `1x100G`).'
          ],
          resolution: [
            'Виконайте `show lldp neighbors` на листку і звірте з вкладкою `Links` у Apstra Blueprint (`Expected` проти `Actual` віддаленого порту LLDP).',
            'Або переставте патчкорд згідно з Blueprint, або оновіть Interface Map / привʼязку порту в стані `Uncommitted` і закомітьте.'
          ]
        },
        {
          symptom: 'У Blueprint спалахує червона `Config Deviation` на Spine-1 одразу після того, як оператор виконав `rollback 1` чи ручний `set interfaces ... description` через SSH',
          causes: [
            'Позасмуговий Junos commit змінив контрольну суму/текст робочого конфігу відносно Pristine/Golden Config Apstra.'
          ],
          resolution: [
            'Відкрийте diff Config Deviation в інтерфейсі Apstra та проаналізуйте кожен відмінний рядок Junos.',
            'Якщо ручна правка була тимчасовою чи помилковою, натисніть `Apply Full Config` з Apstra; якщо зміна потрібна постійно — перенесіть її у Configlet або властивість Blueprint перед новим комітом.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точне розмежування між Logical Devices, Device Profiles та Interface Maps у Juniper Apstra та як ця абстракція забезпечує мультивендорну переносимість blueprint-ів.',
          a: '**Logical Device** задає абстрактний проєктний намір (кількість портів, ролі та швидкості, як-от `48x25G+8x100G`) незалежно від вендора. **Device Profile** описує фізичні параметри конкретного заліза й NOS (ASIC, нумерація портів, правила breakout). **Interface Map** звʼязує порти Logical Device із конкретним Device Profile — дозволяючи замінити QFX5120 на QFX5130 чи Arista/SONiC без переробки Rack Types і Blueprints.'
        },
        {
          q: 'Чому пряме редагування опису інтерфейсу чи BGP-сусіда через Junos CLI викликає червону тривогу Config Deviation Anomaly в Apstra і що станеться, якщо проігнорувати її до наступного commit у blueprint?',
          a: 'Apstra безперервно звіряє живу конфігурацію комутатора з детермінованим Golden Config, згенерованим із SSOT-графа. Будь-який позасмуговий Junos commit створює розбіжність, яку Apstra позначає як Config Deviation. Якщо її проігнорувати, наступний commit blueprint в Apstra перезапише комутатор конфігом із графа й тихо зітре ручні зміни.'
        },
        {
          q: 'Чим зонди Intent-Based Analytics (IBA) в Apstra принципово відрізняються від традиційних порогових алертів SNMP/Syslog у виявленні тихої деградації фабрики?',
          a: 'SNMP/Syslog перевіряють ізольовані лічильники пристрою без топологічного контексту — вони не знають, чи впали 2 з 4 очікуваних ECMP-лінків до spine, чи зник EVPN VNI на одному листку. IBA-зонди опитують граф наміру Apstra разом із потоковою телеметрією, миттєво виявляючи **порушення очікуваного стану мережі** (відсутні BGP-сусіди, перекіс ECMP-хешування, тихі втрати headend-реплікації).'
        }
      ],
      labExercise: {
        title: 'Життєвий цикл Apstra Blueprint, перевірка IBA і відновлення після Config Deviation',
        objectives: [
          'Простежити ланцюг Device Profile -> Logical Device -> Interface Map -> Rack Type -> Blueprint.',
          'Зімітувати Config Deviation і безпечно усунути його через Configlet та відкат Time Voyager.'
        ],
        steps: [
          'Задокументуйте привʼязку від Logical Device `48x25G+6x100G` до Device Profile QFX5120-48Y через його Interface Map.',
          'Зімітуйте позасмуговий commit `set interfaces et-0/0/48 description TEMP-TEST` на листку та перегляньте diff Config Deviation в Apstra.',
          'Оформіть валідне налаштування syslog/NTP як декларативний Configlet та перевірте механіку відкату ревізії у Time Voyager.'
        ]
      }
    },
    {
      title: 'Juniper Apstra Intent-Based Networking: Device Profiles, Blueprints, sondy IBA i Config Deviations',
      designBrief: 'Modeluj fabryki centrów danych za pomocą Device Profiles, Logical Devices, Rack Types i Blueprintów w Apstra, weryfikuj kondycję sondami Intent-Based Analytics (IBA) i bezpiecznie usuwaj ręczne rozbieżności Config Deviations.',
      overview: 'Juniper Apstra to wielodostawcowy system Intent-Based Networking (IBN) napędzany w czasie rzeczywistym przez **grafową bazę Single Source of Truth (SSOT)**. Zamiast kruchych tekstowych szablonów CLI Apstra modeluje profile sprzętu (**Device Profiles**), niezależne od dostawcy układy portów (**Logical Devices**), mapowania fizyczne (**Interface Maps**), **Rack Types** oraz **Blueprint Templates** — autonomicznie renderując kompletne konfiguracje EVPN-VXLAN i weryfikując żywą telemetrię względem zamierzenia grafu za pomocą sond **Intent-Based Analytics (IBA)**.',
      keyConcepts: [
        {
          term: 'Device Profiles, Logical Devices i Interface Maps',
          detail: '**Device Profiles** opisują konkretny sprzęt fizyczny (układ ASIC, prędkości portów, możliwości breakout, sterownik Junos/EOS/NX-OS/SONiC). **Logical Devices** to abstrakcyjne szablony portów niezależne od dostawcy (np. `32x100G-Spine` czy `48x25G+8x100G-Leaf`). **Interface Maps** łączą Logical Device z Device Profile — pozwalając wdrażać identyczne Rack Types i Blueprinty na QFX5120, QFX5130 lub innych systemach NOS.'
        },
        {
          term: 'Rack Types, Templates i Blueprints (`Uncommitted` vs `Committed`)',
          detail: '**Rack Types** definiują pary leafów (ESI-LAG/standalone) i połączenia serwerów/macierzy. **Templates** łączą liczbę spine’ów i Rack Types w 3- lub 5-stopniowy IP Clos. Instancja szablonu tworzy żywy **Blueprint**, gdzie zmiany czekają w stanie `Uncommitted` (walidowanym przez reguły grafu Apstra) przed wypchnięciem na przełączniki.'
        },
        {
          term: 'Sondy Intent-Based Analytics (IBA) i zapytania grafowe',
          detail: 'Zamiast pasywnego odpytywania SNMP portów sondy IBA subskrybują strumieniową telemetrię urządzeń i równolegle odpytują graf SSOT: np. sprawdzają, czy *każdy* oczekiwany sąsiad eBGP underlayu w blueprincie ma stan `Established`, wykrywają nierównowagę ruchu ECMP na łączach spine, kontrolują listy zalewania VTEP EVPN i błyskawicznie alarmują pomyłki okablowania po LLDP.'
        },
        {
          term: 'Config Deviations i rollback w Time Voyager',
          detail: 'Każda ręczna edycja poza Apstra (`configure; commit`) na zarządzanym QFX wyzwala czerwony alert **Config Deviation Anomaly** porównujący działający config Junos z wyrenderowanym Golden Config Apstra. Operatorzy rozwiązują rozbieżności przez **Apply Full Config** (przywrócenie intencji) lub przenosząc potrzebne zmiany do **Configletu**. **Time Voyager** migawkuje każdą zatwierdzoną rewizję blueprintu dla deterministycznego wycofania całego fabricu.'
        }
      ],
      architectureDetails: [
        'Agenci On-Box vs Off-Box: Apstra zarządza przełącznikami QFX przez **Off-Box Agent** (serwer Apstra łączy się zdalnie po Junos NETCONF/API — zero śladu w pamięci flash przełącznika) lub **On-Box Agent** (demon w Junos/Linux przesyłający telemetrię wysokiej częstotliwości). Przed wyborem trybu sprawdź macierz zgodności sprzętu.',
        'Higiena Configlets i Property Sets: niestandardowe funkcje Junos niewymodelowane natywnie w UI Blueprintu (np. własne pułapki SNMPv3, serwery TACACS+, filtry brzegowe) powinny trafiać do wersjonowanych **Configlets** ze zmiennymi Jinja2 — nigdy nie stosuj ich ręcznie przez SSH.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wykonuj nieskoordynowanych ręcznych commitów (`configure; commit`) na przełączniku zarządzanym przez Apstra — najbliższy commit blueprintu w Apstra NADPISZE zmiany CLI i może zerwać ruch produkcyjny, jeśli awaryjny hotfix nie został ujęty w Configlecie lub Blueprincie. Zawsze aktualizuj Junos OS w granicach Hardware Compatibility List (HCL) Apstra.',
        'Deterministyczny rollback przez Time Voyager: przed większymi zmianami w blueprincie (nowe VRF, dokładanie leafów, zmiany polityk routingu) zanotuj bieżącą etykietę rewizji Time Voyager; jeśli po commicie sondy IBA zaświecą na czerwono, przywróć poprzednią rewizję w Time Voyager i zatwierdź atomowy powrót całego fabricu.'
      ],
      cliTitles: [
        'Weryfikacja na przełączniku: agent systemowy Apstra, telemetria i znaczniki zarządzanej konfiguracji',
        'Strukturalny Configlet Apstra (Junos) i bezpieczna procedura usunięcia Config Deviation'
      ],
      expected: 'Simulated evidence: `show bgp summary` i `show lldp neighbors` pokrywają się 1:1 z topologią Apstra Blueprint przy zerowej liczbie Cabling Anomalies, zerowych Config Deviations oraz zielonym statusie wszystkich sond IBA (`BGP Session`, `Traffic Imbalance`, `EVPN Type-3`).',
      troubleshooting: [
        {
          symptom: 'Świeżo zamontowany leaf QFX5120 nie przechodzi wdrożenia Blueprintu, wyświetlając czerwone alerty `Cabling Anomaly` oraz `BGP Anomaly` na uplinkach Spine',
          causes: [
            'Włókno wpięto fizycznie do `et-0/0/49` zamiast `et-0/0/48` ALBO do Logical Device leafa podpięto błędny **Interface Map** (np. `4x25G` breakout zamiast `1x100G`).'
          ],
          resolution: [
            'Uruchom `show lldp neighbors` na leafie i porównaj z zakładką `Links` w Apstra Blueprint (`Expected` vs `Actual` zdalnego portu LLDP).',
            'Przepnij światłowód zgodnie z projektem Blueprintu albo zmień Interface Map / przypisanie portu w stanie `Uncommitted` i zatwierdź.'
          ]
        },
        {
          symptom: 'Blueprint sygnalizuje czerwoną anomalię `Config Deviation` na Spine-1 natychmiast po wykonaniu przez operatora `rollback 1` lub ręcznego `set interfaces ... description` przez SSH',
          causes: [
            'Commit Junos wykonany poza Apstra zmienił sumę kontrolną/treść działającej konfiguracji względem wzorca Pristine/Golden Config w Apstra.'
          ],
          resolution: [
            'Otwórz widok diff Config Deviation w Apstra, aby obejrzeć każdą różniącą się sekcję Junos.',
            'Jeśli zmiana ręczna była zbędna lub tymczasowa, użyj `Apply Full Config` z Apstra; jeśli zmiana ma pozostać na stałe, zapisz ją jako Configlet lub właściwość Blueprintu przed zatwierdzeniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładny podział ról między Logical Devices, Device Profiles oraz Interface Maps w Juniper Apstra i w jaki sposób ta abstrakcja daje przenośność blueprintów między dostawcami.',
          a: '**Logical Device** określa abstrakcyjną intencję projektową (liczbę portów, role i przepustowości, np. `48x25G+8x100G`) całkowicie niezależnie od producenta. **Device Profile** opisuje fizyczną specyfikację konkretnego sprzętu i NOS (układ ASIC, numerację portów, zasady breakout). **Interface Map** mapuje porty Logical Device na dany Device Profile — pozwalając zamienić leaf QFX5120 na QFX5130 albo Arista/SONiC bez przeprojektowania Rack Types ani Blueprintów.'
        },
        {
          q: 'Dlaczego edycja opisu interfejsu lub sąsiada BGP bezpośrednio w Junos CLI wyzwala czerwoną anomalię Config Deviation w Apstra i co się stanie, jeśli zignorujesz ją przed kolejnym commitem blueprintu?',
          a: 'Apstra stale porównuje żywą konfigurację przełącznika z deterministycznym Golden Config wygenerowanym z grafu SSOT. Każdy commit wykonany poza Apstra tworzy rozbieżność oznaczaną jako Config Deviation. Jeśli zostanie zignorowana, kolejny commit blueprintu w Apstra nadpisze przełącznik konfiguracją z grafu, po cichu kasując ręczne zmiany z CLI.'
        },
        {
          q: 'Czym sondy Intent-Based Analytics (IBA) w Apstra różnią się zasadniczo od tradycyjnego progowego alarmowania SNMP/Syslog przy wykrywaniu cichej degradacji fabricu?',
          a: 'Narzędzia SNMP/Syslog analizują izolowane liczniki urządzeń bez kontekstu topologicznego — nie wykryją łatwo, że zniknęły 2 z 4 oczekiwanych ścieżek ECMP do spine albo brakuje VNI EVPN na jednym leafie. Sondy IBA odpytują jednocześnie graf intencji Apstra i telemetrię strumieniową, natychmiast wykrywając **naruszenia oczekiwanego stanu sieci** (brakujący sąsiedzi BGP, asymetryczny hasz ECMP, ciche straty replikacji headend).'
        }
      ],
      labExercise: {
        title: 'Cykl życia Apstra Blueprint, weryfikacja IBA i odtwarzanie po Config Deviation',
        objectives: [
          'Prześledzić łańcuch Device Profile -> Logical Device -> Interface Map -> Rack Type -> Blueprint.',
          'Zasymulować Config Deviation i bezpiecznie go naprawić przez Configlet + rollback Time Voyager.'
        ],
        steps: [
          'Opisz mapowanie od Logical Device `48x25G+6x100G` do Device Profile QFX5120-48Y przez jego Interface Map.',
          'Zasymuluj pozapasmowy commit `set interfaces et-0/0/48 description TEMP-TEST` na leafie i przeanalizuj diff Config Deviation w Apstra.',
          'Przekształć poprawny wpis syslog/NTP w deklaratywny Configlet i przećwicz procedurę wycofania rewizji w Time Voyager.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 25: junos-nexus-vs-qfx-apstra
  // =========================================================================
  regTopic(
    'juniper',
    'junos-nexus-vs-qfx-apstra',
    {
      title: 'Архітектура фабрики ЦОД: Cisco Nexus (NX-OS / ACI) проти Juniper QFX + Apstra',
      designBrief: 'Оцінюйте Cisco Nexus NX-OS (NDFC), Cisco ACI (APIC) та Juniper QFX + Apstra за протоколами control plane, механікою мультіхомінгу, відмовами контролера, привʼязкою ліцензій і хвилями міграції Nexus -> QFX.',
      overview: 'Головні архітектори ЦОД зазвичай обирають серед трьох домінуючих архітектур фабрик: **Cisco Nexus NX-OS** (через CLI або Nexus Dashboard Fabric Controller / NDFC), **Cisco ACI** (політико-орієнтована фабрика OpFlex/COOP/EPM під керуванням APIC) та **Juniper QFX + Apstra** (стандартний BGP EVPN-VXLAN під оркестрацією мультивендорного графу Intent-Based). Усі три будують Clos-фабрики leaf-spine VXLAN, але докорінно різняться за механізмом мультіхомінгу (**vPC** проти **ESI-LAG**), моделлю політик (**EPG Contracts** проти **L3 VRF/Firewall**), гнучкістю вибору вендора та складністю подальшого виходу.',
      keyConcepts: [
        {
          term: 'Мультіхомінг: Cisco vPC (NX-OS / ACI) проти Juniper EVPN ESI-LAG',
          detail: 'NX-OS vPC потребує виділеного міжлисткового `vPC peer-link`, `peer-keepalive`, синхронізованого Anycast VTEP loopback та жорсткого ліміту в 2 комутатори. ACI реалізує vPC всередині доменів політик APIC. Juniper QFX використовує стандартний RFC 7432/8365 **EVPN ESI-LAG** (вибори DF через Type-1 + Type-4): нуль міжлисткового peer-link, підтримка 2–4+ листків active-active і незалежне оновлення ОС.'
        },
        {
          term: 'Control Plane і політика: ACI COOP/OpFlex/Contracts проти стандартних EVPN + VRF',
          detail: 'Cisco ACI абстрагує VLAN/VRF у Tenants, Bridge Domains, Endpoint Groups (EPG) і білі списки Contracts у TCAM листків (база `COOP` на spine відстежує кінцеві точки поверх пропрієтарного IS-IS). Juniper QFX + Apstra працює на відкритих RFC BGP EVPN + eBGP/OSPF андерлеї зі стандартним Junos CLI, використовуючи VRF і зовнішні/inline фаєрволи SRX/PAN для stateful мікросегментації.'
        },
        {
          term: 'Залежність від контролера й стратегія мультивендорного виходу',
          detail: 'Як в ACI, так і в Apstra відмова кластера APIC чи сервера Apstra залишає наявне пересилання трафіку незмінним (**автономне виживання**). Проте залізо ACI запускає пропрієтарні ACI-образи, прикуті до Cisco APIC/Nexus 9000; Apstra водночас керує стандартними Junos QFX, Arista EOS, Cisco NX-OS та Enterprise SONiC — і комутатори лишаються прозорими у стандартному CLI.'
        },
        {
          term: 'Ліцензування, оновлення заліза та Day-2 експлуатація',
          detail: 'Cisco Nexus/ACI спирається на періодичні підписки DCN Advantage/Premier за профілями портів разом із супроводом кластера APIC. Juniper QFX використовує стандартні ліцензії функцій Junos Base/Advanced/Premium плюс по-вузлове керування Apstra з меншим ризиком ASIC lock-in при змішуванні поколінь QFX5120/5130/5230.'
        }
      ],
      architectureDetails: [
        'Де виграє Cisco ACI проти Juniper QFX + Apstra: обирайте **Cisco ACI**, коли підприємство активно використовує вбудовану в leaf ASIC мікросегментацію через EPG-контракти, інтегровану через APIC автоматизацію VMware/Kubernetes CNI та чинні угоди Cisco DCN. Обирайте **Juniper QFX + Apstra**, коли пріоритетом є відкриті стандарти (RFC EVPN-VXLAN), ESI-LAG без peer-link, мультивендорність (Junos + Arista + SONiC) та прозорий CLI/NetDevOps траблшутинг.',
        'Проміжний варіант NX-OS (NDFC): Cisco NX-OS VXLAN EVPN під NDFC набагато ближчий до Juniper QFX завдяки відкритим стандартам BGP EVPN, але все одно зберігає обмеження vPC peer-link порівняно з безпірлінковим ESI-LAG від Juniper.',
        'Передумови та попередження про операційний ризик: під час поетапної міграції **Cisco Nexus/ACI -> Juniper QFX** НІКОЛИ не розтягуйте сліпо Layer 2 STP BPDU чи однакові Anycast Gateway MAC між Bridge Domain ACI / доменом NX-OS vPC та `mac-vrf` QFX без жорстких меж захисту від L2-петель (BPDU protection, ізольованих міграційних VLAN і контролю BGP AS-prepend/MED на L3 стиках).',
        'Детермінований відкат під час міграції фабрик: зʼєднуйте стару фабрику Nexus/ACI та нову QFX через резервовані L3 транзитні VRF із eBGP + BFD (`commit confirmed 5` на прикордонних QFX), переводьте підмережі хвилями й відкочуйте будь-яку хвилю за <15 секунд перемиканням BGP local-preference / MED назад на стару фабрику.'
      ],
      comparisonTable: {
        title: 'Матриця фабрик ЦОД: Cisco NX-OS (NDFC) проти Cisco ACI (APIC) проти Juniper QFX + Apstra',
        headers: [
          'Архітектурний вимір',
          'Cisco NX-OS (NDFC EVPN)',
          'Cisco ACI (APIC Fabric)',
          'Juniper QFX + Apstra IBN'
        ],
        rows: [
          [
            'Андерлей та Оверлей',
            'OSPF/IS-IS + BGP EVPN VXLAN',
            'Пропрієтарний ACI IS-IS + COOP/OpFlex VXLAN',
            'Стандартний eBGP/OSPF + RFC BGP EVPN VXLAN'
          ],
          [
            'Мультіхомінг хостів',
            'vPC (2 комутатори + Peer-Link + Anycast VTEP)',
            'ACI vPC (2 листки, координує APIC)',
            'EVPN ESI-LAG (2–4+ листки, БЕЗ peer-link)'
          ],
          [
            'Модель політик безпеки',
            'Ізоляція VRF + ACL / перенаправлення на L3-фаєрвол',
            'Нативний білий список EPG / Contract у TCAM всередині фабрики',
            'Ізоляція MAC-VRF/VRF + Firewall/Cilium/Group Policy'
          ],
          [
            'Мультивендорна підтримка NOS',
            'Орієнтовано на Cisco NX-OS',
            'Суворо Cisco Nexus 9000 в ACI-mode',
            'Мультивендорність (Junos QFX, Arista EOS, NX-OS, SONiC)'
          ],
          [
            'Вплив падіння контролера',
            'Control і Data Plane працюють автономно',
            'Data plane працює; зміни політик/EPG заморожено',
            'BGP EVPN працює автономно; телеметрія IBA на паузі'
          ],
          [
            'Привʼязка до вендора (Exit Risk)',
            'Низький-Середній (стандартний EVPN, специфіка vPC)',
            'Високий (ACI mode, модель EPG, пропрієтарний APIC)',
            'Низький (відкритий Junos CLI + мультивендорний граф Apstra)'
          ]
        ]
      },
      cliTitles: [
        'Порівняльна еквівалентність: Cisco NX-OS EVPN Anycast проти Juniper QFX MAC-VRF EVPN',
        'Міграційний стик співіснування: QFX Border Leaf eBGP до старого ACI L3Out / ядра NX-OS'
      ],
      expected: 'Simulated evidence: `show evpn ethernet-segment` підтверджує all-active ESI-LAG піринг без міжлисткового peer-link, тоді як `show bgp summary instance TENANT-A-L3` фіксує чисте співіснування eBGP + BFD зі старою фабрикою Nexus/ACI під час поетапного перемикання підмереж.',
      troubleshooting: [
        {
          symptom: 'Bare-metal сервери при переключенні 1 NIC із Cisco Nexus vPC на Juniper QFX ESI-LAG втрачають симетрію або тримають половину лінків у LACP Standby',
          causes: [
            'Сервер не може водночас агрегувати одну мережеву карту до домену Nexus vPC, а другу — до домену QFX ESI-LAG в єдиний бандл LACP (різні LACP Partner System ID!).'
          ],
          resolution: [
            'Або переводьте обидва NIC у плановому вікні перемикання LACP (вирівнявши `lacp system-id` на обох QFX Leaf-1 і Leaf-2), або тимчасово розірвіть LACP в active-standby (`mode=1`) перед перенесенням обох аплинків на QFX ESI-LAG.'
          ]
        },
        {
          symptom: 'Після підключення ACI L3Out до QFX Border Leaf для міграції трафік між двома EPG всередині ACI петляє через QFX або падає на контрактах',
          causes: [
            'QFX анонсував агрегат чи перехресну підмережу з кращим пріоритетом назад в ACI, або прапорці підмережі ACI BD (`Advertised Externally` / `Shared`) конфліктували з транзитним експортом L3Out.'
          ],
          resolution: [
            'Налаштуйте суворі префікс-фільтри експорту/імпорту на QFX Border Leaf (`LEGACY-FABRIC-HANDOFF`), пропускаючи лише мігровані хвилі префіксів із QFX і блокуючи повернення належних ACI префіксів назад у ACI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Архітектурно, чим модель Cisco ACI з Endpoint Groups (EPG), Contracts і spine-proxy COOP відрізняється від фабрики Juniper QFX EVPN-VXLAN під керуванням Apstra?',
          a: 'Cisco ACI вбудовує політику безпеки прямо в ASIC листка через EPG і Contracts, відстежує розташування хостів через APIC і базу COOP на spine та використовує пропрієтарний андерлей IS-IS/OpFlex у режимі ACI на Nexus. Juniper QFX + Apstra будується на відкритому RFC BGP EVPN-VXLAN зі стандартними таблицями маршрутизації/VRF (`mac-vrf` + `vrf`) і ESI-LAG без peer-link, покладаючись на зовнішні фаєрволи чи політики хостів для L4-L7 сегментації при збереженні мультивендорної портативності.'
        },
        {
          q: 'Якщо центральний контролер (кластер Cisco APIC проти сервера Juniper Apstra) повністю відмовить, що станеться з поточним пересиланням і навчанням нових MAC — і як відрізняється довгостроковий ризик виходу/міграції між ACI та Apstra?',
          a: 'Обидві фабрики стійко переживають падіння контролера в площині даних: комутатори QFX автономно працюють на стандартному BGP EVPN і продовжують вивчати MAC/маршрути навіть без Apstra, а листки ACI пересилають трафік через COOP/IS-IS за офлайн-APIC (заморожуються лише зміни політик). Проте ризик виходу кардинально різний: ACI замикає залізо й конфігурацію у пропрієтарних обʼєктах EPG/APIC, тоді як QFX працює на відкритому Junos CLI, а Apstra підтримує також EOS/NX-OS/SONiC.'
        },
        {
          q: 'Під час живої міграції двомходових bare-metal серверів із Cisco Nexus vPC на Juniper QFX EVPN ESI-LAG, яка розсинхронізація LACP зазвичай залишає половину лінків сервера в стані suspended?',
          a: 'Залишення однієї мережевої карти на Nexus vPC при переведенні другої на QFX ESI-LAG розщеплює LACP Partner System ID — тож драйвер NIC сервера одразу блокує невідповідне плече! Навіть у межах самого QFX забутий однаковий `aggregated-ether-options lacp system-id` на обох листках переводить лінк другого листка у стан Individual/Standby.'
        }
      ],
      labExercise: {
        title: 'Плейбук міграції з Nexus vPC на QFX ESI-LAG та проєкт співіснування',
        objectives: [
          'Зіставити конструкції Cisco NX-OS EVPN/vPC із конфігурацією QFX `mac-vrf` + `esi`.',
          'Спроєктувати неперехресний фільтр L3 транзитної міграції між старим Nexus/ACI та прикордонними листками QFX.'
        ],
        steps: [
          'Перекладіть 2-листковий NX-OS vPC + Anycast `interface Vlan100` у синтаксис QFX `mac-vrf` + `esi all-active` + `lacp system-id`.',
          'Створіть `policy-statement` імпорту/експорту eBGP на QFX Border Leaf, щоб підмережі 1-ї хвилі (`10.10.1.0/24`) анонсувалися чисто без утворення транзитних петель між двома Border Leaves.'
        ]
      }
    },
    {
      title: 'Architektura fabriców DC: Cisco Nexus (NX-OS / ACI) vs Juniper QFX + Apstra',
      designBrief: 'Oceniaj Cisco Nexus NX-OS (NDFC), Cisco ACI (APIC) i Juniper QFX + Apstra w zakresie protokołów control plane, mechaniki multihomingu, awarii kontrolera, licencjonowania i fal migracji Nexus -> QFX.',
      overview: 'Architekci centrów danych regularnie wybierają pomiędzy trzema dominującymi architekturami fabriców: **Cisco Nexus NX-OS** (CLI lub Nexus Dashboard Fabric Controller / NDFC), **Cisco ACI** (fabric polityk OpFlex/COOP/EPM zarządzany przez APIC) oraz **Juniper QFX + Apstra** (standardowy BGP EVPN-VXLAN orkiestrowany przez wielodostawcowy graf Intent-Based). Wszystkie trzy budują sieci Clos leaf-spine VXLAN, lecz fundamentalnie różnią się multihomingiem (**vPC** vs **ESI-LAG**), sprzężeniem polityk (**EPG Contracts** vs **L3 VRF/Firewall**), elastycznością dostawcy i kosztami wyjścia.',
      keyConcepts: [
        {
          term: 'Multihoming: Cisco vPC (NX-OS / ACI) vs Juniper EVPN ESI-LAG',
          detail: 'NX-OS vPC wymaga dedykowanego łącza między leafami `vPC peer-link`, `peer-keepalive`, zsynchronizowanego loopbacka Anycast VTEP i twardego limitu 2 przełączników. ACI implementuje vPC wewnątrz domen polityk APIC. Juniper QFX stosuje standardowy RFC 7432/8365 **EVPN ESI-LAG** (elekcja DF przez Type-1 + Type-4): brak peer-linka między leafami, obsługa 2–4+ leafów active-active i niezależne aktualizacje OS.'
        },
        {
          term: 'Control Plane i polityka: ACI COOP/OpFlex/Contracts vs standardowe EVPN + VRF',
          detail: 'Cisco ACI abstrahuje VLAN/VRF do Tenantów, Bridge Domains, Endpoint Groups (EPG) i białych list Contracts w TCAM leafów (baza `COOP` na spine śledzi końcówki na własnościowym IS-IS). Juniper QFX + Apstra działa na otwartych standardach RFC BGP EVPN + underlay eBGP/OSPF z przejrzystym CLI Junos, używając VRF oraz zewnętrznych/inline zapór SRX/PAN do stanowej mikrosegmentacji.'
        },
        {
          term: 'Zależność od kontrolera i strategia wyjścia wielodostawcowego',
          detail: 'Zarówno w ACI, jak i w Apstra awaria klastra APIC lub serwera Apstra pozostawia działający ruch tranzytowy bez przerw (**przeżycie bezgłowe**). Jednak sprzęt ACI uruchamia własnościowe obrazy ACI przywiązane do Cisco APIC/Nexus 9000; Apstra zarządza standardowym Junos QFX, Arista EOS, Cisco NX-OS i Enterprise SONiC równolegle — a przełączniki pozostają czytelne w standardowym CLI.'
        },
        {
          term: 'Licencjonowanie, odświeżanie sprzętu i operacje Day-2',
          detail: 'Cisco Nexus/ACI opiera się na odnawialnych subskrypcjach DCN Advantage/Premier przypisanych do profili portów wraz z utrzymaniem klastra APIC. Juniper QFX wykorzystuje standardowe licencje funkcji Junos Base/Advanced/Premium plus licencjonowanie Apstra per węzeł — z mniejszym uzależnieniem od konkretnego ASIC przy mieszaniu generacji QFX5120/5130/5230.'
        }
      ],
      architectureDetails: [
        'Kiedy wygrywa Cisco ACI vs kiedy Juniper QFX + Apstra: wybierz **Cisco ACI**, gdy firma intensywnie korzysta z wbudowanej w ASIC leafów mikrosegmentacji EPG/Contract, automatyzacji VMware/Kubernetes CNI z APIC i umów Cisco DCN. Wybierz **Juniper QFX + Apstra**, gdy priorytetem są otwarte standardy (RFC EVPN-VXLAN), ESI-LAG bez peer-linka, przenośność wielodostawcowa (Junos + Arista + SONiC) oraz przejrzysta diagnostyka CLI/NetDevOps.',
        'Pośredni wariant NX-OS (NDFC): Cisco NX-OS VXLAN EVPN pod NDFC jest znacznie bliższy Juniper QFX dzięki otwartym standardom BGP EVPN, choć nadal zachowuje ograniczenia vPC peer-link wobec bezpeerlinkowego ESI-LAG Junipra.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: podczas etapowej migracji **Cisco Nexus/ACI -> Juniper QFX** NIGDY nie rozciągaj ślepo ramek L2 STP BPDU ani nakładających się MAC Anycast Gateway między Bridge Domain ACI / domeną NX-OS vPC a `mac-vrf` QFX bez wyraźnych barier przed pętlami L2 (BPDU protection, wydzielonych VLAN-ów migracyjnych i kontroli BGP AS-prepend/MED na stykach L3).',
        'Deterministyczny rollback podczas migracji fabriców: połącz stary fabric Nexus/ACI i nowy QFX redundantnymi tranzytowymi VRF L3 z eBGP + BFD (`commit confirmed 5` na brzegowych QFX), przenoś podsieci falami i cofaj dowolną falę w <15 sekund przez przestawienie BGP local-preference / MED z powrotem na stary fabric.'
      ],
      comparisonTable: {
        title: 'Macierz fabriców Data Center: Cisco NX-OS (NDFC) vs Cisco ACI (APIC) vs Juniper QFX + Apstra',
        headers: [
          'Wymiar architektoniczny',
          'Cisco NX-OS (NDFC EVPN)',
          'Cisco ACI (APIC Fabric)',
          'Juniper QFX + Apstra IBN'
        ],
        rows: [
          [
            'Underlay i Overlay',
            'OSPF/IS-IS + BGP EVPN VXLAN',
            'Własnościowy ACI IS-IS + COOP/OpFlex VXLAN',
            'Standardowy eBGP/OSPF + RFC BGP EVPN VXLAN'
          ],
          [
            'Multihoming hostów',
            'vPC (2 przełączniki + Peer-Link + Anycast VTEP)',
            'ACI vPC (2 leafy, koordynuje APIC)',
            'EVPN ESI-LAG (2–4+ leafy, BEZ peer-linka)'
          ],
          [
            'Model polityk bezpieczeństwa',
            'Izolacja VRF + ACL / przekierowanie L3 do firewalla',
            'Natywna biała lista EPG / Contract w TCAM wewnątrz fabricu',
            'Izolacja MAC-VRF/VRF + Firewall/Cilium/Group Policy'
          ],
          [
            'Wsparcie wielu dostawców NOS',
            'Skupione na Cisco NX-OS',
            'Wyłącznie Cisco Nexus 9000 w trybie ACI',
            'Wielodostawcowe (Junos QFX, Arista EOS, NX-OS, SONiC)'
          ],
          [
            'Skutek awarii kontrolera',
            'Control i Data Plane działają autonomicznie',
            'Data plane działa; zmiany polityk/EPG zamrożone',
            'BGP EVPN działa autonomicznie; telemetria IBA wstrzymana'
          ],
          [
            'Uzależnienie od dostawcy (Exit Risk)',
            'Niski-Średni (standardowy EVPN, specyfika vPC)',
            'Wysoki (tryb ACI, model EPG, własnościowy APIC)',
            'Niski (otwarty CLI Junos + wielodostawcowy graf Apstra)'
          ]
        ]
      },
      cliTitles: [
        'Porównanie 1:1: Cisco NX-OS EVPN Anycast vs Juniper QFX MAC-VRF EVPN',
        'Styk migracyjny współistnienia: QFX Border Leaf eBGP do starego ACI L3Out / rdzenia NX-OS'
      ],
      expected: 'Simulated evidence: `show evpn ethernet-segment` potwierdza sąsiedztwo all-active ESI-LAG bez łącza peer-link między leafami, natomiast `show bgp summary instance TENANT-A-L3` potwierdza czyste współistnienie eBGP + BFD ze starym fabriciem Nexus/ACI w trakcie przełączania podsieci.',
      troubleshooting: [
        {
          symptom: 'Serwery bare-metal przenoszące 1 kartę NIC z Cisco Nexus vPC na Juniper QFX ESI-LAG doświadczają asymetrycznych strat lub połowa łączy zostaje w LACP Standby',
          causes: [
            'Serwer nie może jednocześnie agregować jednego NIC do domeny Nexus vPC, a drugiego do domeny QFX ESI-LAG w ramach pojedynczej wiązki LACP (różne LACP Partner System ID!).'
          ],
          resolution: [
            'Przenieś oba NIC w zaplanowanym oknie przełączenia LACP (ustawiając identyczny `lacp system-id` na obu QFX Leaf-1 i Leaf-2) ALBO tymczasowo rozdziel LACP na bonding active-standby (`mode=1`) przed przepięciem obu uplinków na QFX ESI-LAG.'
          ]
        },
        {
          symptom: 'Po połączeniu ACI L3Out z QFX Border Leafem na potrzeby migracji ruch między dwoma EPG w ACI zapętla się przez QFX lub odpada na kontraktach',
          causes: [
            'QFX rozgłosił agregat lub nakładającą się podsieć z lepszą preferencją z powrotem do ACI albo flagi podsieci ACI BD (`Advertised Externally` / `Shared`) weszły w kolizję z tranzytowym eksportem L3Out.'
          ],
          resolution: [
            'Skonfiguruj ścisłe filtry prefiksów eksportu/importu na QFX Border Leaf (`LEGACY-FABRIC-HANDOFF`), przepuszczając wyłącznie zmigrowane fale z QFX i blokując pętlę powrotną prefiksów należących do ACI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Pod względem architektonicznym, czym model Endpoint Group (EPG), Contract i spine-proxy COOP w Cisco ACI różni się od fabricu Juniper QFX EVPN-VXLAN orkiestrowanego przez Apstra?',
          a: 'Cisco ACI osadza polityki bezpieczeństwa bezpośrednio w układach ASIC leafów przez EPG i kontrakty, śledzi położenie hostów w APIC i bazie COOP na spine oraz korzysta z własnościowego underlayu IS-IS/OpFlex w sprzęcie Nexus trybu ACI. Juniper QFX + Apstra wykorzystuje otwarty RFC BGP EVPN-VXLAN ze standardowymi tablicami routingu/VRF (`mac-vrf` + `vrf`) i ESI-LAG bez peer-linka, zlecając segmentację L4-L7 zaporom zewnętrznym lub politykom na hostach przy pełnej przenośności między dostawcami.'
        },
        {
          q: 'Jeśli centralny kontroler (klaster Cisco APIC vs serwer Juniper Apstra) ulegnie całkowitej awarii, co dzieje się z bieżącym przekazywaniem i uczeniem nowych adresów MAC — oraz jak różni się długofalowe ryzyko wyjścia/migracji między ACI a Apstra?',
          a: 'Oba fabryki przetrwają awarię kontrolera w płaszczyźnie danych: przełączniki QFX działają autonomicznie na standardowym BGP EVPN i dalej uczą się MAC/tras mimo braku Apstra, a leafy ACI przekazują ruch przez COOP/IS-IS przy niedostępnym APIC (zamrażając tylko zmiany polityk). Ryzyko wyjścia różni się jednak diametralnie: ACI zamyka sprzęt i konfigurację we własnościowym modelu EPG/APIC, podczas gdy QFX używa czytelnego CLI Junos, a Apstra wspiera wielodostawcowość EOS/NX-OS/SONiC.'
        },
        {
          q: 'Podczas migracji na żywo serwerów bare-metal z Cisco Nexus vPC na Juniper QFX EVPN ESI-LAG, jaka niezgodność synchronizacji LACP często pozostawia połowę łączy serwera w stanie suspended?',
          a: 'Pozostawienie jednej karty NIC serwera w Nexus vPC przy przeniesieniu drugiej na QFX ESI-LAG rozdziela LACP Partner System ID — sterownik serwera natychmiast zawiesza niezgodną nogę! Nawet na samym QFX brak identycznego `aggregated-ether-options lacp system-id` na obu leafach wprowadza łącze drugiego leafa w stan Individual/Standby.'
        }
      ],
      labExercise: {
        title: 'Playbook migracji z Nexus vPC na QFX ESI-LAG i projekt współistnienia',
        objectives: [
          'Przełożyć sekcje Cisco NX-OS EVPN/vPC na konfigurację QFX `mac-vrf` + `esi`.',
          'Zaprojektować nienakładający się filtr tranzytowej migracji L3 między starym Nexus/ACI a Border Leafami QFX.'
        ],
        steps: [
          'Przetłumacz 2-leafowy NX-OS vPC + Anycast `interface Vlan100` na składnię QFX `mac-vrf` + `esi all-active` + `lacp system-id`.',
          'Napisz `policy-statement` eksportu/importu eBGP na QFX Border Leaf, gwarantując czyste rozgłaszanie podsieci 1. fali (`10.10.1.0/24`) bez tworzenia pętli tranzytowych między dwoma Border Leafami.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 26: junos-mist-cloud-templates-onboarding
  // =========================================================================
  regTopic(
    'juniper',
    'junos-mist-cloud-templates-onboarding',
    {
      title: 'Архітектура Mist Cloud, онбординг Claim/Adopt, шаблони Org та успадкування Site Variables',
      designBrief: 'Розумійте відмовостійкість регіональних мікросервісів Mist, проводьте безпечний greenfield Claim проти brownfield Adopt онбордингу на EX/QFX/SRX та будуйте ієрархію шаблонів Org Templates і Site Variables без дрейфу перевизначень.',
      overview: 'Juniper Mist працює як глобально розподілена хмарна мікросервісна платформа (`api.mist.com`, `api.eu.mist.com`, `api.ac2.mist.com`), де конфігураційний намір, динамічна телеметрія та ШІ Marvis масштабуються незалежно від локальної кампусної комутації. Для інженерів корпоративних розгортань чітке розуміння операційної різниці між **Claim** (zero-touch greenfield) та **Adopt** (brownfield через `outbound-ssh`), а також 3-рівневого ланцюжка успадкування (**Org Template -> Site Variables -> Device Overrides**) запобігає катастрофічному затиранню конфігів на brownfield-комутаторах.',
      keyConcepts: [
        {
          term: 'Хмарні мікросервіси та локальна живучість Control Plane',
          detail: 'Точки доступу Mist AP, комутатори EX/QFX та шлюзи SRX/SSR зберігають активні конфігурації локально. Якщо вихідний канал TLS/WebSocket (`TCP 443`) чи Netconf `outbound-ssh` (`TCP 2200`) до хмари Mist перерветься, Wi-Fi SSID, локальний 802.1X/RADIUS, комутація L2/L3 і WAN-маршрутизація працюють автономно до відновлення звʼязку.'
        },
        {
          term: 'Greenfield `Claim` проти Brownfield `Adopt` онбордингу',
          detail: '**Claim** використовує апаратний Claim Code / QR-код на Mist-пристроях (Mist AP, хмарні EX/SRX): при завантаженні DHCP + DNS + NTP виконують zero-touch підключення по `TCP 443`. **Adopt** додає короткий Junos-блок `system services outbound-ssh` + телеметрію `mist` на наявний налаштований комутатор EX/QFX/SRX — миттєво даючи читану телеметрію Wired/WAN Assurance SLE (`Manage Configuration` OFF) перед увімкненням керування конфігом!'
        },
        {
          term: 'Успадкування конфігурації: Org Template -> Site Variables -> Device Overrides',
          detail: 'Визначайте глобальні стандарти один раз у **Org Switch/RF/WLAN/WAN Template** зі змінними у стилі Jinja (`{{corp_vlan}}`, `{{radius_ip}}`). Призначайте шаблон на **Site** і заповнюйте значення майданчика в **Site Configuration -> Variables**. Лишайте **Device-Level Overrides** суворо для поодиноких апаратних відхилень — зловживання ними породжує некерований дрейф.'
        },
        {
          term: 'Ризик затирання при ввімкненні `Manage Configuration` на Brownfield',
          detail: 'Коли brownfield EX комутатор підключено через Adopt із вимкненим `Manage Configuration`, Mist ЛИШЕ читає телеметрію (`show`/gRPC/syslog) і не чіпає CLI. Щойно адмін перемикає **Manage Configuration ON**, Mist перезаписує керовані шаблоном секції конфігурації — видаляючи немодельовані VLAN, транки чи маршрути `mgmt_junos`, якщо їх забули перенести до шаблону!'
        }
      ],
      architectureDetails: [
        'Правило обходу SSL-інспекції та закріплених сертифікатів: Mist AP і підключені EX/SRX суворо перевіряють сертифікати хмари Mist (`ep-terminator` / `oc-term`). Проходження керуючого трафіку Mist через корпоративний TLS-проксі з перешифруванням зриває онбординг — завжди додавайте виняток SSL inspection для `*.mist.com` на портах TCP 443 та 2200.',
        'Виділений `mgmt_junos` проти in-band керування: на EX4100/4400/4650 з OOB-керуванням (`me0` / `vme`) переконайтеся, що `routing-instances mgmt_junos` має маршрут за замовчуванням і доступ до DNS/NTP, а блок `outbound-ssh` не привʼязався до недосяжного IRB.',
        'Передумови та попередження про операційний ризик: НІКОЛИ не вмикайте `Manage Configuration` ON на робочому brownfield EX-стеку без попереднього бекапу `show configuration | display set`, перенесення кожного активного VLAN/транку/LACP/RADIUS у Mist Switch Template + Site Variables і перевірки на 1 пілотному комутаторі.',
        'Детермінований відкат: якщо хмарний пуш зламав доступ, Mist автоматично відкотить непідтверджені зміни при втраті звʼязку з хмарою — або підключіться через консоль/OOB і виконайте `rollback 1; commit` (чи `delete system services outbound-ssh; commit`), одночасно вимкнувши `Manage Configuration` OFF у Mist UI.'
      ],
      cliTitles: [
        'Stanza підключення Brownfield EX4400 до Mist та перевірка вихідної телеметрії',
        'Модель шаблону Org Switch Template і спадкування Site Variables у Mist (JSON)'
      ],
      expected: 'Simulated evidence: `show system connections | match 2200` показує `ESTABLISHED` до `oc-term.mistsys.net:2200`, Mist UI відображає підключений комутатор `Connected` у режимі Wired Assurance лише для читання, а Site Variables підставляють `{{corp_vlan}}` = `120` без дрейфу перевизначень на пристроях.',
      troubleshooting: [
        {
          symptom: 'Brownfield EX комутатор закомітив `outbound-ssh`, але в панелі Mist Dashboard завис у статусі `Disconnected`',
          causes: [
            'Корпоративний фаєрвол блокує вихідний `TCP 2200` або виконує TLS-інспекцію на `TCP 443` до `*.mist.com` / `*.mistsys.net`.',
            'Системний годинник комутатора збитий на роки (немає NTP) або DNS не працює в `mgmt_junos`, зриваючи перевірку хмарного сертифіката.'
          ],
          resolution: [
            'Перевірте `show ntp status` та DNS-розвʼязання (`show system name-resolution` / `ping oc-term.mistsys.net`).',
            'Переконайтеся, що фаєрвол дозволяє вихідні `TCP 443` і `TCP 2200` без SSL-дешифрування; перегляньте `/var/log/messages | match outbound-ssh`.'
          ]
        },
        {
          symptom: 'Перемикання `Manage Configuration` ON на щойно доданому комутаторі стирає його кастомний статичний маршрут керування або транкові VLAN',
          causes: [
            'Призначений Org Switch Template не містив старих транкових VLAN чи статичних маршрутів, і Mist перезаписав немодельовані секції.'
          ],
          resolution: [
            'Негайно вимкніть `Manage Configuration` OFF у картці комутатора Mist (або відновіться по консолі `rollback 1; commit`).',
            'Додайте відсутні VLAN, профілі портів і `Additional CLI Commands` / змінні до Org Switch Template на тестовому комутаторі перед повторним увімкненням керування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому полягає критична операційна різниця між онбордингом Mist "Claim" (greenfield) та "Adopt" (brownfield) на комутаторах EX/QFX, і що відбувається в момент увімкнення `Manage Configuration` ON?',
          a: '**Claim** — це процес zero-touch для нових пристроїв (через Claim/QR код по DHCP + TCP 443/2200), де Mist одразу бере повне керування конфігом. **Adopt** додає на наявний робочий комутатор блок телеметрії `outbound-ssh`, одразу вмикаючи безпечний моніторинг SLE лише для читання. Увімкнення `Manage Configuration` ON переводить Mist із телеметрії в авторитарний пуш — затираючи існуючі локальні VLAN і порти, якщо вони не описані в Switch Template!'
        },
        {
          q: 'Як успадкування конфігурації в Mist вирішує конфлікти між Organization Switch/RF Templates, Site Variables (`{{var}}`) та індивідуальними Device Overrides — і чому надмірні device overrides є архітектурним антипатерном?',
          a: 'Mist застосовує пріоритет знизу вгору: **Device Overrides** перекривають **Site Variables/Site Settings**, які перекривають **Org Templates**. Хоча поодинокі перевизначення портів вирішують нестандартні шафи, масові device overrides руйнують стандартизацію шаблонів, приховують дрейф конфігурації та зривають масові зміни RADIUS чи безпеки на рівні Org.'
        }
      ],
      labExercise: {
        title: 'Поетапне підключення комутатора до Mist та проєктування спадкування змінних',
        objectives: [
          'Перевірити передумови DNS, NTP і `outbound-ssh` для brownfield Adopt.',
          'Спроєктувати Org Switch Template із `{{variables}}` для двох філій без жодного device override.'
        ],
        steps: [
          'Проаналізуйте конфіг brownfield EX4400 (`vlans`, `interfaces`, `radius`) і винесіть локальні значення майданчика в `site_variables` (`{{corp_vlan}}`, `{{mgmt_gw}}`, `{{radius_ip}}`).',
          'Перевірте правила виходу на фаєрволі (`TCP 443`, `TCP 2200`, виняток SSL) і поведінку `show system connections | match 2200` перед активацією `Manage Configuration`.'
        ]
      }
    },
    {
      title: 'Architektura Mist Cloud, onboarding Claim/Adopt, szablony Org i dziedziczenie Site Variables',
      designBrief: 'Zrozum odporność regionalnych mikroserwisów Mist, przeprowadzaj bezpieczny onboarding greenfield Claim vs brownfield Adopt na EX/QFX/SRX oraz modeluj Org Templates i Site Variables bez dryfu nadpisań.',
      overview: 'Juniper Mist działa jako globalnie rozproszona platforma mikroserwisów w chmurze (`api.mist.com`, `api.eu.mist.com`, `api.ac2.mist.com`), gdzie intencja konfiguracji, dynamiczna telemetria i AI Marvis skalują się niezależnie od lokalnych przełączników kampusowych. Dla inżynierów wdrożeń kluczowe jest opanowanie różnicy między **Claim** (zero-touch greenfield) a **Adopt** (brownfield przez `outbound-ssh`) oraz 3-warstwowego łańcucha dziedziczenia (**Org Template -> Site Variables -> Device Overrides**), aby uniknąć przypadkowego nadpisania konfiguracji na działających przełącznikach.',
      keyConcepts: [
        {
          term: 'Mikroserwisy chmurowe i lokalna przeżywalność Control Plane',
          detail: 'Punkty Mist AP, przełączniki EX/QFX oraz bramy SRX/SSR przechowują aktywną konfigurację lokalnie. Gdy połączenie TLS/WebSocket (`TCP 443`) lub Netconf `outbound-ssh` (`TCP 2200`) do chmury Mist zostanie zerwane, SSID Wi-Fi, lokalny 802.1X/RADIUS, przełączanie L2/L3 i routing WAN działają autonomicznie aż do odzyskania łączności.'
        },
        {
          term: 'Onboarding Greenfield `Claim` vs Brownfield `Adopt`',
          detail: '**Claim** wykorzystuje sprzętowy kod Claim / QR w urządzeniach natywnych dla Mist (Mist AP, chmurowe EX/SRX): przy rozruchu DHCP + DNS + NTP zapewniają zero-touch rejestrację po `TCP 443`. **Adopt** wstrzykuje krótką sekcję Junos `system services outbound-ssh` + telemetrię `mist` na istniejący przełącznik EX/QFX/SRX — dając natychmiast telemetrię Wired/WAN Assurance SLE w trybie odczytu (`Manage Configuration` OFF) zanim włączysz wypychanie zmian!'
        },
        {
          term: 'Dziedziczenie konfiguracji: Org Template -> Site Variables -> Device Overrides',
          detail: 'Definiuj globalne standardy raz w **Org Switch/RF/WLAN/WAN Template** za pomocą zmiennych w stylu Jinja (`{{corp_vlan}}`, `{{radius_ip}}`). Przypisz szablon do **Site** i uzupełnij wartości dla lokalizacji w **Site Configuration -> Variables**. Zostaw **Device-Level Overrides** wyłącznie dla wyjątków sprzętowych — ich nadużywanie tworzy niezarządzalny dryf.'
        },
        {
          term: 'Ryzyko nadpisania konfiguracji Brownfield przez `Manage Configuration`',
          detail: 'Gdy istniejący przełącznik EX jest zaadoptowany z wyłączonym `Manage Configuration`, Mist TYLKO zbiera telemetrię (`show`/gRPC/syslog) i nie dotyka CLI. W chwili przestawienia **Manage Configuration ON** Mist zastępuje sekcje zarządzane przez Switch Template — usuwając niezamodelowane VLAN-y, trunki czy trasy `mgmt_junos`, jeśli pominięto je w szablonie!'
        }
      ],
      architectureDetails: [
        'Zasada obejścia inspekcji SSL i przypiętych certyfikatów: punkty Mist AP i przełączniki EX/SRX rygorystycznie weryfikują certyfikaty chmury Mist (`ep-terminator` / `oc-term`). Przepuszczanie ruchu zarządzającego Mist przez firmowe proxy deszyfrujące TLS zrywa onboarding — zawsze wyłączaj inspekcję SSL dla `*.mist.com` na portach TCP 443 i 2200.',
        'Dedykowany `mgmt_junos` vs zarządzanie in-band: na EX4100/4400/4650 używających portu OOB (`me0` / `vme`) upewnij się, że `routing-instances mgmt_junos` ma trasę domyślną oraz dostęp do DNS/NTP, a sekcja `outbound-ssh` nie próbuje łączyć się przez nieosiągalne IRB.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie przestawiaj `Manage Configuration` na ON dla produkcyjnego stosu EX w środowisku brownfield bez wykonania kopii `show configuration | display set`, odwzorowania każdego aktywnego VLAN-u/trunka/LACP/RADIUS w Mist Switch Template + Site Variables oraz pilotażu na jednym przełączniku.',
        'Deterministyczny rollback: jeśli wypchnięta konfiguracja odetnie dostęp, Mist automatycznie wycofa niepotwierdzoną zmianę przy utracie łączności z chmurą — lub podłącz się przez konsolę/OOB i wykonaj `rollback 1; commit` (albo `delete system services outbound-ssh; commit`), wyłączając równocześnie `Manage Configuration` OFF w panelu Mist.'
      ],
      cliTitles: [
        'Sekcja adopcji Brownfield EX4400 do Mist i weryfikacja telemetrii wychodzącej',
        'Model szablonu Org Switch Template i dziedziczenia Site Variables w Mist (JSON)'
      ],
      expected: 'Simulated evidence: `show system connections | match 2200` pokazuje `ESTABLISHED` do `oc-term.mistsys.net:2200`, panel Mist raportuje zaadoptowany przełącznik jako `Connected` w trybie Wired Assurance tylko do odczytu, a Site Variables poprawnie podstawiają `{{corp_vlan}}` = `120` bez dryfu nadpisań na urządzeniach.',
      troubleshooting: [
        {
          symptom: 'Przełącznik Brownfield EX zatwierdził `outbound-ssh`, lecz w Mist Dashboard pozostaje zablokowany w stanie `Disconnected`',
          causes: [
            'Zapora firmowa blokuje ruch wychodzący `TCP 2200` lub prowadzi inspekcję TLS na `TCP 443` do `*.mist.com` / `*.mistsys.net`.',
            'Zegar systemowy przełącznika jest rozjechany o lata (brak NTP) albo DNS nie działa w `mgmt_junos`, powodując odrzucenie certyfikatów chmury.'
          ],
          resolution: [
            'Sprawdź `show ntp status` i rozwiązywanie nazw DNS (`show system name-resolution` / `ping oc-term.mistsys.net`).',
            'Potwierdź zezwolenie na zaporze dla ruchu wychodzącego `TCP 443` i `TCP 2200` bez deszyfracji SSL; sprawdź logi `/var/log/messages | match outbound-ssh`.'
          ]
        },
        {
          symptom: 'Włączenie `Manage Configuration` ON na świeżo zaadoptowanym przełączniku usuwa własną trasę statyczną zarządzania lub produkcyjne VLAN-y trunkowe',
          causes: [
            'Przypisany Org Switch Template nie zawierał starszych VLAN-ów trunkowych lub tras statycznych, przez co Mist wypchnął intencję szablonu nadpisującą nieujęte sekcje.'
          ],
          resolution: [
            'Natychmiast przestaw `Manage Configuration` na OFF w widoku Switch Details w Mist (lub odtwórz stan z konsoli przez `rollback 1; commit`).',
            'Dodaj brakujące VLAN-y, profile portów i `Additional CLI Commands` / zmienne do Org Switch Template na jednostce testowej przed ponownym włączeniem zarządzania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest kluczowa różnica operacyjna między onboardingiem Mist "Claim" (greenfield) a "Adopt" (brownfield) na przełącznikach EX/QFX i co dzieje się w momencie przestawienia `Manage Configuration` na ON?',
          a: '**Claim** to proces zero-touch dla nowych urządzeń (przez kod Claim/QR po DHCP + TCP 443/2200), w którym Mist od razu przejmuje pełną kontrolę nad konfiguracją. **Adopt** wstrzykuje na działający przełącznik telemetrię `outbound-ssh`, dając bezpieczny wgląd SLE tylko do odczytu. Włączenie `Manage Configuration` na ON przełącza Mist z telemetrii w autorytatywne wypychanie — nadpisując lokalne VLAN-y i porty, jeśli nie zostały zamodelowane w Switch Template!'
        },
        {
          q: 'W jaki sposób dziedziczenie konfiguracji Mist rozstrzyga konflikty między Organization Switch/RF Templates, Site Variables (`{{var}}`) a Device Overrides — i dlaczego nadmiar nadpisań na urządzeniach jest antywzorcem?',
          a: 'Mist stosuje pierwszeństwo od najwęższego poziomu: **Device Overrides** wygrywają z **Site Variables/Site Settings**, a te z **Org Templates**. Pojedyncze nadpisania portów obsługują nietypowe szafy, jednak nadmiar Device Overrides rozbija standaryzację szablonów, ukrywa dryf konfiguracji i uniemożliwia masowe zmiany RADIUS czy polityk na poziomie Org.'
        }
      ],
      labExercise: {
        title: 'Etapowa adopcja przełącznika Mist i projekt dziedziczenia zmiennych',
        objectives: [
          'Zweryfikować warunki wstępne DNS, NTP oraz `outbound-ssh` dla adopcji brownfield.',
          'Zaprojektować Org Switch Template używający `{{variables}}` dla dwóch oddziałów z zerową liczbą nadpisań na urządzeniach.'
        ],
        steps: [
          'Przeanalizuj konfigurację brownfield EX4400 (`vlans`, `interfaces`, `radius`) i przenieś parametry lokalne do `site_variables` (`{{corp_vlan}}`, `{{mgmt_gw}}`, `{{radius_ip}}`).',
          'Zweryfikuj reguły wyjścia na zaporze (`TCP 443`, `TCP 2200`, wyłączenie inspekcji SSL) i zachowanie `show system connections | match 2200` przed włączeniem `Manage Configuration`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 27: junos-mist-wireless-sle-roaming
  // =========================================================================
  regTopic(
    'juniper',
    'junos-mist-wireless-sle-roaming',
    {
      title: 'Mist Wi-Fi Assurance: класифікатори SLE, AI RRM, Band Steering і діагностика роумінгу 802.11k/v/r',
      designBrief: 'Діагностуйте зриви підключення та роумінгу за допомогою підкласифікаторів Wi-Fi SLE і автоматичних dPCAP, налаштовуйте RRM із підкріпленням і band steering та уникайте поломок IoT від примусового 802.11r.',
      overview: 'Mist Wi-Fi Assurance замінює нескінченне відтворення плаваючих проблем детермінованими метриками клієнтського досвіду **Service Level Expectations (SLE)** по 7 напрямках (`Time to Connect`, `Successful Connects`, `Coverage`, `Capacity`, `Roaming`, `Throughput`, `AP Health`). Замість самих карт RSSI система поєднує **RRM** на базі навчання з підкріпленням, **Band Steering**, оптимізацію сусідів/переходів **802.11k/v/r** і тригерні **dPCAP** — миттєво виявляючи затримки роумінгу, «липких» клієнтів через перевищений TX power і відмови застарілих IoT-сканерів при Fast Transition.',
      keyConcepts: [
        {
          term: 'Класифікатори першопричин Wi-Fi SLE (`Time to Connect` і `Roaming`)',
          detail: 'Кожен Mist SLE розкладає збій на точні підкласифікатори: `Time to Connect` розділяє `Association`, `Authorization` (802.1X/RADIUS), `DHCP`, `DNS` та `ARP`. `Roaming` виділяє `Latency` (перехід >150мс), `Suboptimal Roaming` (клієнт пропустив ближчу AP), `Sticky Client` (тримався за далеку AP < -75 dBm) та `802.11r Slow Roaming`.'
        },
        {
          term: 'AI RRM із навчанням із підкріпленням проти періодичних DCA-сканів',
          detail: 'Старі контролери сліпо запускають таймерні скани каналів/потужності попри активні дзвінки. Mist RRM аналізує реальні оцінки SLE клієнтів, інтерференцію в каналі, радарні події DFS і RSSI сусідніх AP — оптимізуючи канали/ширину/TX power (напр., обмежуючи 5 GHz на 11–14 dBm і 2.4 GHz на 5–8 dBm) для чітких меж комірок.'
        },
        {
          term: '802.11k (RNR), 802.11v (BTM) і 802.11r (Fast BSS Transition)',
          detail: '**802.11k** видає Neighbor Reports (плюс 6 GHz Reduced Neighbor Reports **RNR**, що прибирають сканування всіх 59 каналів!). **802.11v** надсилає кадри BSS Transition Management, підштовхуючи липких клієнтів до сильнішої AP. **802.11r** кешує ключі PTK між AP через Over-the-Air (OTA) чи Over-the-DS — скорочуючи роумінг 802.1X EAP-TLS із ~350мс до <30мс!'
        },
        {
          term: 'Band Steering та ризики сумісності 802.11r зі старим IoT',
          detail: 'Mist Band Steering переводить двохдіапазонні ноутбуки із завантажених 2.4 GHz у 5/6 GHz затримкою probe response на 2.4 GHz / 802.11v BTM. Проте примусовий **802.11r (`Enabled`)** або заборона швидкостей 2.4 GHz нижче `12 Mbps` часто ламають старі сканери штрих-кодів і медичні помпи — використовуйте **Adaptive 802.11r** або виносьте IoT у виділений SSID без FT.'
        }
      ],
      architectureDetails: [
        'Виявлення 6 GHz Wi-Fi 6E/7 і канали PSC: оскільки діапазон 6 GHz налічує 59 каналів по 20 МГц, активне сканування кожного каналу вбиває голосовий роумінг. Mist AP анонсують BSSID 6 GHz у маяках 2.4/5 GHz через **Reduced Neighbor Report (RNR)** та вирівнюють 20-МГц контрольні канали на **Preferred Scanning Channels (PSC)**.',
        'Кореляція залежності Switch-to-AP (PoE і mGig): чимало проблем «Wi-Fi роумінгу» чи «AP Health» насправді починаються на комутаторі доступу EX — нестача PoE `802.3at` (30W) проти `802.3bt` (60W) вимикає радіо 6 GHz або ріже ланцюги `1x1`, а помилкове автоузгодження `2.5G/5G` mGig дає CRC-втрати!',
        'Передумови та попередження про операційний ризик: ніколи не викручуйте TX power 5 GHz на `Max` (20+ dBm), щоб «полагодити покриття» на поверсі зі скаргами на `Sticky Client` — асиметрична потужність (AP кричить на 20 dBm, а ноутбук шепоче на 14 dBm) змушує клієнтів триматися за далеку AP замість роумінгу! Завжди оцінюйте `Coverage` разом із `Roaming` SLE.',
        'Детермінований відкат: клонуйте робочі Mist RF Template і профіль WLAN перед зміною `802.11r` або меж TX power; тестуйте на 1 пілотному поверсі й повертайте шаблон у Mist UI (застосування на AP ~30 секунд), якщо `Successful Connects` просяде.'
      ],
      cliTitles: [
        'Рекомендовані параметри шаблонів Mist RF і WLAN (концептуальний JSON)',
        'Перевірка аплинка AP, класу PoE на комутаторі EX і кореляція dPCAP'
      ],
      expected: 'Simulated evidence: Mist `Roaming` SLE перевищує `97%`, звʼязка `802.11k` + `6 GHz RNR` тримає затримку роумінгу нижче `35ms`, а `show poe interface mge-0/0/10` підтверджує повний бюджет `802.3bt` без жодних CRC-помилок.',
      troubleshooting: [
        {
          symptom: 'Користувачі під час ходьби коридорами скаржаться на обриви звуку Microsoft Teams, а Mist `Roaming` SLE показує `Sticky Client` + `Suboptimal Roaming`',
          causes: [
            'Потужність передавача 5 GHz занадто висока (`18–22 dBm`), утворюючи величезне перекриття комірок, де ноутбук бачить далеку AP на `-68 dBm` і не перемикається на ближчу.',
            'Вимкнено `802.11v` BSS Transition Management або занизький мінімальний basic rate (`<12 Mbps`).'
          ],
          resolution: [
            'Обмежте потужність RRM 5 GHz у Mist RF Template (`min 8 dBm` / `max 14 dBm`), увімкніть `802.11k` + `802.11v` та підніміть мінімальний basic rate до `12 Mbps`, щоб зменшити зайвий радіус маяків.',
            'Перевірте покращення за графіком Mist `Client Insights` та `Roaming` SLE протягом 24 годин.'
          ]
        },
        {
          symptom: 'Застарілі складські сканери Zebra/Honeywell перестають підключатися в `Successful Connects` (`Association`) одразу після ввімкнення 802.11r FT',
          causes: [
            'Примусовий `802.11r` передає Mobility Domain IE та набори FT AKMP (`00-0F-AC:3` чи `:4`), які старі Wi-Fi драйвери відхиляють під час асоціації.'
          ],
          resolution: [
            'Відкрийте автоматично зібраний Mist **dPCAP** у `Client Insights` і перевірте наявність `Status Code 19 / 40 (Invalid AKMP)` у кадрах Association.',
            'Перемкніть WLAN із жорсткого `11r` на `Adaptive 11r` (резерв OKC) або винесіть сканери в окремий IoT SSID без 802.11r.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли Mist `Roaming` SLE погіршується через класифікатори `Sticky Client` та `Suboptimal Roaming` у відкритому офісі, чому зниження TX-потужності AP 5/6 GHz і ввімкнення 802.11v BTM ефективніше за саме лише підняття мінімальних базових швидкостей?',
          a: 'Підвищення мінімальних швидкостей трохи обмежує дальність маяків, але AP на 20+ dBm усе одно змушує клієнтський адаптер бачити привабливий RSSI далеко за межами власного 14-dBm зворотного каналу — створюючи асиметричний «липкий» звʼязок. Зниження TX power AP до паритету з клієнтом (`8–14 dBm`) формує чіткі межі комірок, а `802.11v` BTM активно підказує клієнтам вчасно переключитися на кращу сусідню AP.'
        },
        {
          q: 'Чому старі складські сканери штрих-кодів або медичні IoT-пристрої часто падають на Mist `Successful Connects` одразу після ввімкнення примусового 802.11r Fast Transition (FT), і як Mist dPCAP це доводить?',
          a: 'Примусовий `802.11r` замінює стандартні RSNE AKMP (`802.1X`/`PSK`) на FT AKMP (`FT-802.1X`/`FT-PSK`). Застарілі клієнтські драйвери без підтримки FT Mobility Domain IE відкидають асоціацію або миттєво розривають зʼєднання. Mist автоматично знімає тригерний **dPCAP** на точці доступу, показуючи точний кадр відмови `802.11` (`Invalid AKMP` / миттєвий Deauth).'
        }
      ],
      labExercise: {
        title: 'Тюнінг роумінгу Mist Wi-Fi SLE та розбір класифікаторів dPCAP',
        objectives: [
          'Зіставити кожен підкласифікатор `Time to Connect` і `Roaming` SLE з рівнем протоколу 802.11/дроту.',
          'Налаштувати безпечні межі потужності в RF Template та `Adaptive 802.11r` без зриву старих клієнтів.'
        ],
        steps: [
          'Перегляньте імітований Mist WLAN + RF Template, знизьте стелю 5 GHz TX із `20 dBm` до `14 dBm` і ввімкніть `802.11k` (RNR) + `802.11v` (BTM).',
          'Розберіть симульований слід dPCAP у `Client Insights`, розрізнивши збій `Authorization` (таймаут RADIUS) та `Association` (відмова FT AKMP).',
          'Переконайтеся, що `show poe interface` на EX забезпечує достатню потужність (`802.3bt` / `at`) для багатодіапазонних Mist AP.'
        ]
      }
    },
    {
      title: 'Mist Wi-Fi Assurance: klasyfikatory SLE, AI RRM, Band Steering i diagnostyka roamingu 802.11k/v/r',
      designBrief: 'Diagnozuj problemy z podłączaniem i roamingiem za pomocą podklasyfikatorów Wi-Fi SLE i automatycznego dPCAP, dostrajaj AI RRM oraz band steering i unikaj awarii IoT przez wymuszony 802.11r.',
      overview: 'Mist Wi-Fi Assurance zastępuje żmudne odtwarzanie ulotnych awarii deterministycznymi wskaźnikami doświadczeń użytkownika **Service Level Expectations (SLE)** w 7 obszarach (`Time to Connect`, `Successful Connects`, `Coverage`, `Capacity`, `Roaming`, `Throughput`, `AP Health`). Zamiast samych map RSSI platforma łączy **RRM** oparte na uczeniu ze wzmocnieniem, **Band Steering**, optymalizację sąsiadów/przełączeń **802.11k/v/r** oraz wyzwalane zdarzeniami **dPCAP** — natychmiast wskazując opóźnienia roamingu, „lepkich” klientów z powodu zbyt wysokiej mocy TX i odrzucenia starszych urządzeń IoT przy Fast Transition.',
      keyConcepts: [
        {
          term: 'Klasyfikatory przyczyn źródłowych Wi-Fi SLE (`Time to Connect` i `Roaming`)',
          detail: 'Każdy SLE w Mist rozbija awarie na precyzyjne klasyfikatory: `Time to Connect` rozdziela `Association`, `Authorization` (802.1X/RADIUS), `DHCP`, `DNS` i `ARP`. `Roaming` izoluje `Latency` (przełączenie >150ms), `Suboptimal Roaming` (klient pominął bliższy AP), `Sticky Client` (trzymanie dalekiego AP < -75 dBm) oraz `802.11r Slow Roaming`.'
        },
        {
          term: 'AI RRM z uczeniem ze wzmocnieniem vs okresowe przeloty DCA',
          detail: 'Starsze kontrolery uruchamiają ślepe skany kanałów/mocy według zegara mimo trwających rozmów. Mist RRM analizuje rzeczywiste wskaźniki SLE klientów, zakłócenia współkanałowe, zdarzenia radarowe DFS i RSSI sąsiednich AP — dobierając kanały/szerokości/moc TX (np. limitując 5 GHz do 11–14 dBm i 2.4 GHz do 5–8 dBm) dla wyraźnych granic komórek.'
        },
        {
          term: '802.11k (RNR), 802.11v (BTM) oraz 802.11r (Fast BSS Transition)',
          detail: '**802.11k** dostarcza Neighbor Reports (oraz 6 GHz Reduced Neighbor Reports **RNR**, eliminujące koszt skanowania 59 kanałów!). **802.11v** wysyła ramki BSS Transition Management zachęcające lepkich klientów do przejścia na silniejszy AP. **802.11r** buforuje klucze PTK między AP przez Over-the-Air (OTA) lub Over-the-DS — skracając roaming 802.1X EAP-TLS z ~350ms poniżej 30ms!'
        },
        {
          term: 'Band Steering i ryzyko interoperacyjności 802.11r dla starszego IoT',
          detail: 'Mist Band Steering kieruje dwuzakresowe laptopy z zatłoczonego 2.4 GHz na 5/6 GHz poprzez opóźnianie probe response na 2.4 GHz / 802.11v BTM. Jednak wymuszenie obowiązkowego **802.11r (`Enabled`)** lub wycięcie prędkości poniżej `12 Mbps` na 2.4 GHz potrafi odciąć starsze skanery magazynowe i pompy medyczne — stosuj **Adaptive 802.11r** lub wydzielony SSID IoT bez FT.'
        }
      ],
      architectureDetails: [
        'Odkrywanie 6 GHz Wi-Fi 6E/7 i kanały PSC: ponieważ pasmo 6 GHz obejmuje 59 kanałów po 20 MHz, aktywne skanowanie każdego kanału niszczy roaming głosowy. Punkty Mist AP ogłaszają BSSID 6 GHz w beaconach 2.4/5 GHz przez **Reduced Neighbor Report (RNR)** i wyrównują 20-MHz kanały bazowe do **Preferred Scanning Channels (PSC)**.',
        'Korelacja zależności Switch-to-AP (PoE i mGig): wiele rzekomych problemów „roamingu Wi-Fi” lub „AP Health” ma źródło na przełączniku dostępowym EX — niedobór mocy PoE `802.3at` (30W) wobec `802.3bt` (60W) wyłącza radio 6 GHz albo redukuje tory `1x1`, a błędna negocjacja `2.5G/5G` mGig generuje błędy CRC!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie podkręcaj mocy TX 5 GHz na `Max` (20+ dBm), aby „poprawić zasięg” na piętrze z alertami `Sticky Client` — asymetria mocy (AP krzyczy z 20 dBm, laptop odpowiada z 14 dBm) sprawia, że klienci kurczowo trzymają się odległego AP zamiast się przełączać! Zawsze oceniaj łącznie `Coverage` i `Roaming` SLE.',
        'Deterministyczny rollback: sklonuj produkcyjny Mist RF Template oraz profil WLAN przed zmianą trybu `802.11r` lub progów TX power; wdróż na jedno piętro pilotażowe i w razie spadku `Successful Connects` cofnij zmianę w Mist UI (synchronizacja na AP zajmuje ~30 sekund).'
      ],
      cliTitles: [
        'Rekomendowane ustawienia szablonów Mist RF i WLAN (koncepcyjny JSON)',
        'Sprawdzenie uplinku AP, klasy PoE na przełączniku EX oraz korelacja dPCAP'
      ],
      expected: 'Simulated evidence: Mist `Roaming` SLE przekracza `97%`, `802.11k` + `6 GHz RNR` utrzymują opóźnienie przełączenia poniżej `35ms`, a `show poe interface mge-0/0/10` potwierdza pełny przydział `802.3bt` z zerową liczbą błędów CRC.',
      troubleshooting: [
        {
          symptom: 'Użytkownicy idący korytarzem doświadczają zacięć audio w Microsoft Teams, a Mist `Roaming` SLE wskazuje `Sticky Client` + `Suboptimal Roaming`',
          causes: [
            'Moc nadawcza 5 GHz ustawiona zbyt wysoko (`18–22 dBm`) tworzy ogromne nakładanie komórek, przez co laptop widzi odległy AP na `-68 dBm` i ignoruje bliższe punkty.',
            'Wyłączone `802.11v` BSS Transition Management lub zbyt niski minimalny basic rate (`<12 Mbps`).'
          ],
          resolution: [
            'Ogranicz moc RRM 5 GHz w Mist RF Template (`min 8 dBm` / `max 14 dBm`), włącz `802.11k` + `802.11v` i podnieś minimalny basic rate do `12 Mbps`, zmniejszając zasięg starych beaconów.',
            'Zweryfikuj poprawę w Mist `Client Insights` oraz na wykresie `Roaming` SLE po 24 godzinach.'
          ]
        },
        {
          symptom: 'Starsze skanery magazynowe Zebra/Honeywell odpadają w `Successful Connects` (`Association`) zaraz po włączeniu 802.11r FT',
          causes: [
            'Obowiązkowe `802.11r` ogłasza Mobility Domain IE oraz zestawy FT AKMP (`00-0F-AC:3` lub `:4`), które starsze suplikanty odrzucają na etapie asocjacji.'
          ],
          resolution: [
            'Obejrzyj automatycznie przechwycony w Mist **dPCAP** w `Client Insights` pod kątem `Status Code 19 / 40 (Invalid AKMP)` w ramkach Association.',
            'Przełącz WLAN z wymuszonego `11r` na `Adaptive 11r` (fallback OKC) lub przenieś skanery na dedykowany SSID IoT z wyłączonym 802.11r.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy wskaźnik `Roaming` SLE w Mist spada z powodu klasyfikatorów `Sticky Client` i `Suboptimal Roaming` w otwartym biurze, dlaczego obniżenie mocy nadawczej AP 5/6 GHz oraz włączenie 802.11v BTM działa lepiej niż samo podniesienie minimalnych prędkości bazowych?',
          a: 'Podniesienie minimalnych prędkości nieznacznie ogranicza zasięg beaconów, lecz AP nadający z mocą 20+ dBm nadal pokazuje karcie klienta dobry RSSI daleko poza zasięgiem jego własnego nadajnika 14 dBm — tworząc asymetryczne lepkie łącze. Obniżenie TX power AP do parytetu z klientem (`8–14 dBm`) wyznacza czyste granice komórek, a `802.11v` BTM aktywnie instruuje kompatybilnych klientów, kiedy przejść do lepszego sąsiedniego AP.'
        },
        {
          q: 'Dlaczego starsze skanery kodów kreskowych lub urządzenia medyczne IoT często zawodzą w `Successful Connects` natychmiast po włączeniu obowiązkowego 802.11r Fast Transition (FT) i jak Mist dPCAP tego dowodzi?',
          a: 'Obowiązkowe `802.11r` zastępuje standardowe RSNE AKMP (`802.1X`/`PSK`) zestawami Fast BSS Transition AKMP (`FT-802.1X`/`FT-PSK`). Starsze sterowniki bez obsługi elementu FT Mobility Domain odrzucają uzgodnienie lub natychmiast rozłączają sesję. Mist automatycznie zapisuje wyzwalany zdarzeniem **dPCAP** na AP, ukazując dokładną ramkę odrzucenia `802.11` (`Invalid AKMP` / natychmiastowy Deauth).'
        }
      ],
      labExercise: {
        title: 'Strojenie roamingu Mist Wi-Fi SLE i analiza klasyfikatorów dPCAP',
        objectives: [
          'Zmapować każdy podklasyfikator `Time to Connect` i `Roaming` SLE na warstwę protokołu 802.11/kablową.',
          'Skonfigurować bezpieczne progi mocy w RF Template oraz `Adaptive 802.11r` bez odcinania starszych klientów.'
        ],
        steps: [
          'Przeanalizuj symulowany Mist WLAN + RF Template, obniż sufit mocy 5 GHz z `20 dBm` do `14 dBm` i włącz `802.11k` (RNR) + `802.11v` (BTM).',
          'Prześledź symulowany ślad dPCAP w `Client Insights`, odróżniając błąd `Authorization` (timeout RADIUS) od `Association` (odrzucenie FT AKMP).',
          'Potwierdź, że `show poe interface` na EX dostarcza odpowiednią moc (`802.3bt` / `at`) dla wielozakresowych punktów Mist AP.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 28: junos-mist-wan-assurance-ssr
  // =========================================================================
  regTopic(
    'juniper',
    'junos-mist-wan-assurance-ssr',
    {
      title: 'Mist WAN Assurance: SSR (Session Smart Router) проти SRX Spokes, Application Steering та SLA-зонди',
      designBrief: 'Порівнюйте безтунельний Session Smart Router (SSR) Secure Vector Routing і Junos SRX Auto-VPN під Mist WAN Assurance, проєктуйте профілі керування застосунками та діагностуйте SLA-зонди brownout.',
      overview: 'Mist WAN Assurance обʼєднує SD-WAN оркестрацію та ШІ-моніторинг досвіду користувачів для двох платформ периметра Juniper: **Session Smart Router (SSR / 128T)** і **SRX Series NGFW**. Тоді як філіальні SRX будують класичні IPsec (`st0`) хаб-і-споук оверлеї з нативним NGFW/UTM, SSR усуває накладні витрати інкапсуляції завдяки **Secure Vector Routing (SVR)** — зберігаючи повний payload MTU і заощаджуючи 20–30% каналу на дрібних голосових/телеметричних пакетах, живлячи метрики **WAN SLE** (`WAN Link Health`, `Gateway Health`, `Application Health`).',
      keyConcepts: [
        {
          term: 'Безтунельний SSR Secure Vector Routing (SVR) проти SRX Auto-VPN IPsec',
          detail: 'SRX огортає кожен пакет заголовками IPsec/ESP/UDP (`~56–76` байтів витрат), зменшуючи ефективне MTU філії до ~1350–1420 байтів. SSR додає шифровані **метадані SVR** лише до першого пакета потоку для побудови stateful-шляху між пірами — наступні пакети йдуть нативно без тунельних заголовків, без фрагментації MTU та з субсекундним перемиканням.'
        },
        {
          term: 'Mist WAN Edge Templates, Hub Profiles і Traffic Steering Profiles',
          detail: 'Шаблони рівня Org **WAN Edge Templates** описують локальні LAN/WAN мережі філії, **Hub Profiles** (концентратори SRX/SSR у ЦОД) і **Application Policies**, привʼязані до **Traffic Steering Profiles** (`Ordered`, `Weighted` або `ECMP`) із порогами SLA (затримка, джиттер, втрати пакетів).'
        },
        {
          term: 'Пасивна inline-телеметрія (SSR) проти активних SLA-зондів (SRX AppQoS/RPM)',
          detail: 'SRX використовує активні зонди **RPM / AppQoS** (`ICMP`/`TWAMP`/`HTTP`) крізь IPsec-тунелі для виявлення brownout — інтервали треба добирати обережно, щоб тисячі філій не перевантажили CPU хабів. SSR вимірює втрати, джиттер і MOS пасивно на живих TCP/RTP-сесіях разом із легкими пульсами SVR.'
        },
        {
          term: 'Діагностика WAN SLE (`WAN Link Health` і `Application Health`)',
          detail: 'WAN SLE в Mist повʼязують CPU/дропи шлюзу (`Gateway Health`), деградацію провайдера (`WAN Link Health`) і якість окремих сервісів (`Application Health`) — одразу показуючи, чи зрив Teams стався через джиттер ISP, bufferbloat на LTE або надто нервовий поріг перемикання.'
        }
      ],
      architectureDetails: [
        'Вибір SSR проти SRX на філії: ставте **SSR** для високоефективного SD-WAN, вузьких LTE/супутникових каналів, масової роздрібної мережі чи сервіс-орієнтованої маршрутизації, де глибокий UTM виконує хмарний SSE/хаб. Ставте **SRX**, коли на самій філії обовʼязковий апаратний NGFW (IPS/IDP, UTM, URL-фільтрація, складний multi-VRF BGP/OSPF).',
        'Пастка стратегії керування (`Ordered` проти `ECMP` для stateful SaaS/голосу): розкидання активних дзвінків Microsoft Teams чи ERP по `ECMP` через два окремі широкосмугові DIA NAT-канали ламає сесії при зміні публічної NAT IP! Використовуйте `Ordered` (Primary DIA -> Backup LTE або Hub1 -> Hub2) із **таймером hold-down**, щоб brownout перемикався плавно без «пінг-понгу».',
        'Передумови та попередження про операційний ризик: ніколи не ставте гіперчутливі пороги SLA (`latency < 20ms`, `loss < 0.1%`, нульовий hold-down) на звичайному інтернеті/LTE — дрібні коливання ISP безперервно кидатимуть голосові/ERP-сесії між WAN1 і WAN2! Також при роботі SSR SVR чи SRX IPsec за подвійним NAT модемів перевіряйте таймаути UDP NAT та затиск `tcp-mss` (`1350` на SRX).',
        'Детермінований відкат: зніміть снапшот Mist WAN Edge Template перед зміною пріоритетів чи порогів SLA; на хабах/споуках SRX додатково тримайте `commit confirmed` для підкладу BGP/IPsec і за потреби повертайте ревізію шаблону в Mist UI за один цикл синхронізації (~60с).'
      ],
      cliTitles: [
        'Політика Mist WAN Edge Template: Application Steering для Dual-WAN філії (JSON)',
        'Діагностика SVR-шляхів, SLA-зондів і керування сесіями на SSR та SRX'
      ],
      expected: 'Simulated evidence: SSR `show peers` показує `Up` через `WAN1-FIBER-DIA` (`18ms` RTT, `0.0%` loss) із детермінованою привʼязкою голосу до `HUB-FRA-SSR-01` через `CORP_VOICE_ORDERED`, а `WAN Link Health` SLE утримується вище `98%` без коливань шляхів.',
      troubleshooting: [
        {
          symptom: 'Звук у Microsoft Teams зривається кожні 15–20 секунд на філії Dual-ISP, хоча обидва канали показують зелений статус Up',
          causes: [
            'Пороги WAN SLA виставлено надто агресивно (`max_latency_ms: 25`, нульовий `hold_down_sec`), через що потоки безперервно перестрибують між Fiber DIA і 5G LTE під час мікросплесків.',
            'Локальний вихід налаштовано як `ECMP` через дві різні публічні NAT IP, що зриває stateful UDP-сокети медіа.'
          ],
          resolution: [
            'Послабте SLA до реалістичних меж голосу (`latency <= 120ms`, `jitter <= 30ms`, `loss <= 1.5%`), задайте `hold_down_sec: 30` і переведіть `TEAMS_REALTIME` з `ECMP` на `ordered`.',
            'Перегляньте Mist `Application Health` SLE та SSR `show stats traffic-eng path`, переконавшись у припиненні флапів.'
          ]
        },
        {
          symptom: 'Філіальний SSR/SRX споук пропускає малі ICMP-пінги до ERP-серверів хаба, але HTTPS/SMB передачі зависають після TCP-рукостискання',
          causes: [
            'Проміжний ISP чи PPPoE-модем ріже фрагментовані пакети SVR/ESP (>1460B), поки `tcp-mss` клемпінг вимкнено на інтерфейсі SRX `st0` або WAN-лінку.'
          ],
          resolution: [
            'Протестуйте DF Path MTU (`ping <hub-ip> size 1400 do-not-fragment` проти `1472`).',
            'Застосуйте `security flow tcp-mss ipsec-vpn mss 1350` на споуках SRX (або скоригуйте MTU/MSS WAN-інтерфейсу на SSR для PPPoE/LTE) і перевірте відновлення TLS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Secure Vector Routing (SVR) у Juniper Session Smart Router (SSR) усуває традиційні накладні витрати IPsec/GRE тунелів на споуках Mist WAN Assurance порівняно з Junos SRX `st0` Auto-VPN?',
          a: 'SRX Auto-VPN інкапсулює кожен пакет у заголовки IPsec/ESP (`~56–76` байтів витрат на пакет), зменшуючи ефективне MTU і відчутно знижуючи пропускну здатність на дрібних VoIP/RTP пакетах. SSR SVR додає шифровані метадані сесії лише в перший пакет для побудови stateful векторного шляху — наступні пакети ідуть без тунельних заголовків, зберігаючи повне MTU й заощаджуючи 20–30% ширини WAN-каналу.'
        },
        {
          q: 'Чому налаштування надто агресивних порогів перемикання WAN SLA (як-от `latency < 20ms` або `loss < 0.1%`) на двомходових broadband/LTE споуках Mist WAN може насправді погіршити якість дзвінків Microsoft Teams?',
          a: 'Звичайні канали broadband та LTE природно мають короткі сплески затримки й втрати <1%. Без реалістичних допусків і таймера `hold-down` занадто суворі пороги SLA постійно запускають перемикання посеред дзвінка — змушуючи stateful сесії Teams/RTP і TCP пере-НАТитися на іншу публічну IP провайдера та викликаючи регулярні випадання звуку кожні кілька секунд.'
        }
      ],
      labExercise: {
        title: 'Лабораторна з Dual-ISP керування Mist WAN Assurance та перемикання при Brownout',
        objectives: [
          'Спроєктувати профіль `ordered` SLA steering, що виключає осциляцію між broadband і LTE.',
          'Зіставити аномалії `WAN Link Health` SLE з командами SSR `show peers` та SRX `show services rpm probe-results`.'
        ],
        steps: [
          'Змоделюйте філіальний WAN Edge Template з Fiber DIA (WAN1) + 5G LTE (WAN2) і розділіть `TEAMS_REALTIME` (`ordered`, `120ms/30ms/1.5%`, `30s` hold-down) від `GUEST_INTERNET`.',
          'Інжектуйте імітовані `5%` втрати пакетів (brownout) на WAN1 і перевірте плавний перехід на WAN2 без повернення назад до чистого завершення 30-секундного вікна hold-down.'
        ]
      }
    },
    {
      title: 'Mist WAN Assurance: SSR (Session Smart Router) vs SRX Spokes, Application Steering i sondy SLA',
      designBrief: 'Porównuj beztunelowy Session Smart Router (SSR) Secure Vector Routing z Junos SRX Auto-VPN pod Mist WAN Assurance, projektuj profile sterowania aplikacjami i diagnozuj sondy SLA brownout.',
      overview: 'Mist WAN Assurance łączy orkiestrację SD-WAN i monitorowanie doświadczeń AI na dwóch uzupełniających się platformach brzegowych Juniper: **Session Smart Router (SSR / 128T)** oraz **SRX Series NGFW**. Podczas gdy oddziały SRX zestawiają klasyczne tunele IPsec (`st0`) hub-and-spoke z pełnym NGFW/UTM, SSR eliminuje narzut enkapsulacji przez **Secure Vector Routing (SVR)** — zachowując pełne payload MTU i oszczędzając 20–30% pasma na małych pakietach głosowych/telemetrycznych oraz zasilając **WAN SLE** (`WAN Link Health`, `Gateway Health`, `Application Health`).',
      keyConcepts: [
        {
          term: 'Beztunelowy SSR Secure Vector Routing (SVR) vs SRX Auto-VPN IPsec',
          detail: 'Spoke’i SRX opakowują każdy pakiet w nagłówki IPsec/ESP/UDP (`~56–76` bajtów narzutu), obniżając efektywne MTU oddziału do ~1350–1420 bajtów. SSR modyfikuje wyłącznie pierwszy pakiet przepływu szyfrowanymi **metadanymi SVR**, zestawiając stanowe ścieżki bezpośrednio po UDP/TCP/ICMP — kolejne pakiety płyną natywnie bez nagłówków tunelu, bez fragmentacji MTU i z subsekundowym failoverem.'
        },
        {
          term: 'Mist WAN Edge Templates, Hub Profiles i Traffic Steering Profiles',
          detail: 'Szablony poziomu Org **WAN Edge Templates** modelują sieci LAN/WAN oddziału, **Hub Profiles** (koncentratory SRX/SSR w DC) i **Application Policies** odwołujące się do **Traffic Steering Profiles** (`Ordered`, `Weighted` lub `ECMP`) powiązanych z progami SLA (opóźnienie, jitter, utrata pakietów).'
        },
        {
          term: 'Pasywna telemetria inline (SSR) vs aktywne sondy syntetyczne SLA (SRX AppQoS/RPM)',
          detail: 'SRX używa aktywnych sond **RPM / AppQoS** (`ICMP`/`TWAMP`/`HTTP`) przez tunele IPsec do wykrywania brownoutów — wymagając rozsądnych interwałów, aby tysiące oddziałów nie przeciążyły CPU hubów. SSR mierzy utratę pakietów, jitter i MOS pasywnie na żywych sesjach TCP/RTP wraz z lekkimi impulsami między peerami SVR.'
        },
        {
          term: 'Diagnostyka WAN SLE (`WAN Link Health` i `Application Health`)',
          detail: 'WAN SLE w Mist korelują obciążenie/odrzucenia bramy (`Gateway Health`), spadki jakości łączy ISP (`WAN Link Health`) oraz QoE aplikacji (`Application Health`) — ujawniając od razu, czy rwanie połączeń Teams wynika z jittera ISP, bufferbloatu na LTE czy zbyt wrażliwego progu przełączenia.'
        }
      ],
      architectureDetails: [
        'Wybór SSR vs SRX w oddziale: wybierz **SSR** do wysokowydajnego SD-WAN, oddziałów o ograniczonym paśmie LTE/satelitarnym, masowych lokalizacji retail albo czystego routingu usługowego, gdzie głęboką inspekcję UTM wykonuje chmurowy SSE/hub. Wybierz **SRX**, gdy lokalnie w oddziale obowiązkowy jest sprzętowy NGFW (IPS/IDP, UTM, filtrowanie URL, złożony routing multi-VRF BGP/OSPF).',
        'Pułapka strategii sterowania (`Ordered` vs `ECMP` dla stanowego SaaS/głosu): rozkładanie żywych połączeń Microsoft Teams lub ERP przez `ECMP` po dwóch osobnych łączach DIA z różnymi publicznymi IP NAT zrywa sesje przy naprzemiennych adresach źródłowych! Stosuj `Ordered` (Primary DIA -> Backup LTE lub Primary Hub -> Secondary Hub) z **histerezą hold-down**, by brownout przełączał ruch płynnie bez ping-ponga.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie ustawiaj nadwrażliwych progów SLA (`latency < 20ms`, `loss < 0.1%`, brak hold-down) na zwykłych łączach internetowych/LTE — drobne wahania ISP będą ciągle przerzucać sesje głosowe i ERP między WAN1 a WAN2! Przy pracy SSR SVR lub SRX IPsec za podwójnym NAT modemów sprawdź też timeouty UDP NAT oraz klamrowanie `tcp-mss` (`1350` na SRX).',
        'Deterministyczny rollback: wykonaj migawkę Mist WAN Edge Template przed edycją priorytetów sterowania lub progów SLA; na hubach/spoke’ach SRX utrzymuj ochronę `commit confirmed` podczas zmian podkładu BGP/IPsec, a w razie problemu cofnij rewizję szablonu w Mist UI w ciągu jednego cyklu synchronizacji (~60s).'
      ],
      cliTitles: [
        'Polityka Mist WAN Edge Template: Application Steering dla oddziału Dual-WAN (JSON)',
        'Weryfikacja operacyjna ścieżek SVR, sond SLA i sterowania sesjami na SSR oraz SRX'
      ],
      expected: 'Simulated evidence: SSR `show peers` wykazuje `Up` przez `WAN1-FIBER-DIA` (`18ms` RTT, `0.0%` loss) z deterministycznym przypięciem głosu do `HUB-FRA-SSR-01` przez `CORP_VOICE_ORDERED`, a `WAN Link Health` SLE utrzymuje się powyżej `98%` bez oscylacji ścieżek.',
      troubleshooting: [
        {
          symptom: 'Dźwięk Microsoft Teams tnie się co 15–20 sekund w oddziale Dual-ISP, mimo że oba łącza świecą na zielono',
          causes: [
            'Polityka WAN SLA miała zbyt agresywne progi (`max_latency_ms: 25`, brak `hold_down_sec`), przez co przepływy nieustannie skakały między Fiber DIA a 5G LTE przy drobnych mikroskokach.',
            'Lokalne wyjście ustawiono jako `ECMP` na dwóch różnych publicznych IP NAT, zrywając stanowe gniazda mediów UDP.'
          ],
          resolution: [
            'Złagodź progi SLA do realistycznych granic głosowych (`latency <= 120ms`, `jitter <= 30ms`, `loss <= 1.5%`), ustaw `hold_down_sec: 30` i zmień `TEAMS_REALTIME` z `ECMP` na `ordered`.',
            'Sprawdź Mist `Application Health` SLE oraz SSR `show stats traffic-eng path`, potwierdzając spadek liczby przełączeń do zera.'
          ]
        },
        {
          symptom: 'Oddziałowy spoke SSR/SRX przepuszcza małe pingi ICMP do serwerów ERP w hubie, lecz transfery HTTPS/SMB zawieszają się po uzgodnieniu TCP',
          causes: [
            'Pośredni ISP lub modem PPPoE odrzuca pofragmentowane pakiety SVR/ESP (>1460B), przy wyłączonym klamrowaniu `tcp-mss` na tunelu SRX `st0` lub interfejsie WAN.'
          ],
          resolution: [
            'Przetestuj DF Path MTU (`ping <hub-ip> size 1400 do-not-fragment` vs `1472`).',
            'Skonfiguruj `security flow tcp-mss ipsec-vpn mss 1350` na spoke’ach SRX (lub skoryguj MTU/MSS interfejsu WAN na SSR dla łączy PPPoE/LTE) i sprawdź powrót sesji TLS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak technologia Secure Vector Routing (SVR) w Juniper Session Smart Router (SSR) eliminuje tradycyjny narzut tuneli IPsec/GRE na spoke’ach Mist WAN Assurance w porównaniu z Junos SRX `st0` Auto-VPN?',
          a: 'SRX Auto-VPN zamyka każdy pakiet w nagłówkach IPsec/ESP (`~56–76` bajtów narzutu na pakiet), zmniejszając efektywne MTU i nakładając spory podatek pasma na małe pakiety VoIP/RTP. SSR SVR dołącza szyfrowane metadane sesji wyłącznie w pierwszym pakiecie do zestawienia stanowych ścieżek wektorowych — kolejne pakiety płyną bez enkapsulacji tunelowej, zachowując pełne MTU i oszczędzając 20–30% pasma WAN.'
        },
        {
          q: 'Dlaczego ustawienie zbyt agresywnych progów przełączania WAN SLA (np. `latency < 20ms` lub `loss < 0.1%`) na łączach broadband/LTE w Mist WAN może wręcz pogorszyć jakość rozmów Microsoft Teams?',
          a: 'Standardowe łącza szerokopasmowe i LTE mają naturalne krótkie skoki opóźnień i straty poniżej 1%. Bez realistycznych marginesów i timera `hold-down` zbyt czułe progi SLA nieustannie wyzwalają przełączenia w trakcie rozmowy — zmuszając stanowe sesje Teams/RTP oraz TCP do ponownego NAT-owania pod zmiennym publicznym IP operatora i wywołując regularne zaniki dźwięku co kilka sekund.'
        }
      ],
      labExercise: {
        title: 'Laboratorium sterowania Dual-ISP Mist WAN Assurance i przełączania przy Brownout',
        objectives: [
          'Zaprojektować profil `ordered` SLA steering zapobiegający oscylacji między broadband a LTE.',
          'Skorelować anomalie `WAN Link Health` SLE z wynikami SSR `show peers` oraz SRX `show services rpm probe-results`.'
        ],
        steps: [
          'Zamodeluj oddziałowy WAN Edge Template z Fiber DIA (WAN1) + 5G LTE (WAN2) i rozdziel `TEAMS_REALTIME` (`ordered`, `120ms/30ms/1.5%`, `30s` hold-down) od `GUEST_INTERNET`.',
          'Wstrzyknij symulowane `5%` strat pakietów (brownout) na WAN1 i potwierdź płynne przejście na WAN2 bez powrotu przed bezbłędnym upływem 30-sekundowego okna hold-down.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 29: junos-mist-marvis-capabilities-limits
  // =========================================================================
  regTopic(
    'juniper',
    'junos-mist-marvis-capabilities-limits',
    {
      title: 'Можливості Marvis VNA проти реальних обмежень та обовʼязкових воріт людської верифікації',
      designBrief: 'Чітко розмежовуйте, де Marvis VNA забезпечує детерміновану автоматичну локалізацію першопричин, а де проходять реальні сліпі зони, зовнішні залежності й обовʼязкові ворота інженерної перевірки.',
      overview: 'Marvis Virtual Network Assistant (VNA) є одним із найзріліших рішень AIOps на ринку — він корелює телеметрію Wi-Fi, EX/QFX Wired та SSR/SRX WAN у високоточні **Marvis Actions** (`Bad Cable`, `Missing VLAN`, `Negotiation Mismatch`, `RADIUS Unresponsive`) і синтетичні тести **Marvis Minis**. Проте інженери рівня Principal відкидають сліпий «автопілот ШІ»: точне знання **меж видимості Marvis**, **зовнішніх не-Juniper сліпих зон** та **безпечних рамок Auto-Remediation** рятує продакшн від автоматизованих збоїв.',
      keyConcepts: [
        {
          term: 'У чому Marvis сильний: крос-стекова кореляція телеметрії та Marvis Minis',
          detail: 'Marvis чудово діагностує збої, повністю видимі всередині підключених до Mist AP, комутаторів EX/QFX та шлюзів SRX/SSR: байєсівське відділення бага клієнтського NIC від збою інфраструктури, виявлення `Bad Cable` через TDR+CRC, пошук `Missing VLAN` між AP і комутатором, нестачу PoE, телеметрію `Marvis Client` SDK та проактивні синтетичні зонди `Marvis Minis` (DHCP/DNS/ARP).'
        },
        {
          term: 'Реальне обмеження #1: сліпота до зовнішньої «чорної скриньки»',
          detail: 'Коли Marvis сигналізує `Auth Server Failure` або `DNS Server Unresponsive`, він доводить, що **симптоми досягли межі мережі** (EX/AP отримав RADIUS Reject чи таймаут) — але Marvis НЕ МОЖЕ зазирнути всередину політик Cisco ISE/ClearPass, побачити прострочені сертифікати AD, правила сторонніх NGFW (Palo Alto/FortiGate) або витік BGP у магістрального провайдера!'
        },
        {
          term: 'Реальне обмеження #2: некеровані комутатори нижнього рівня та «мовчазний» IoT',
          detail: 'Недодані до Mist сторонні комутатори, некеровані настільні хаби або статичні OT/IoT-пристрої, що не шлють DHCP/ARP/EAPOL, створюють сліпі зони, де Marvis не бачить попортової топології чи джерела L2-петлі за не-Mist комутатором.'
        },
        {
          term: 'Driver-Assist проти Self-Driving і дисципліна перевірки NLP',
          detail: 'Marvis розрізняє **Driver-Assist** (людина підтверджує рекомендовану дію) і **Self-Driving** (автоматичне виправлення, як-от перезавантаження завислого PoE-порту, RRM-підлаштування чи додавання VLAN у профіль порту). Ніколи не приймайте відповіді розмовного NLP на віру без відкриття сирих **Client Insights**, **dPCAP** та лічильників CLI Junos (`show diagnostics tdr`, `show interfaces extensive`, `show bgp`).'
        }
      ],
      architectureDetails: [
        'Чому трапляються хибні тривоги «Bad Cable»: Marvis позначає `Bad Cable`, коли зростають помилки RX/CRC і флапи лінка — проте перегрітий чи несумісний сторонній SFP+ трансивер або забруднений оптичний патчкорд LC дають точно такі самі лічильники CRC, доки інженер не звірить `show interfaces diagnostics optics` із `show diagnostics tdr`!',
        'Обмеження радіуса ураження Self-Driving Auto-Actions: дозволяйте Self-Driving лише для вузьких дій на рівні доступу (перезавантаження завислого PoE для AP або стандартизованих портів доступу) після кількатижневої перевірки в Driver-Assist; НІКОЛИ не вмикайте неконтрольований авто-ребут портів на аплинках ядра чи транках ЦОД.',
        'Передумови та попередження про операційний ризик: ніколи не сприймайте алерт Marvis `RADIUS Unresponsive` чи `Gateway Down` як привід для молодшого персоналу NOC масово перезавантажувати комутатори або правити Org Templates наосліп. Ребут EX Virtual Chassis під час збою сертифіката на зовнішньому Cisco ISE лише додасть зайвий даунтайм і приховає реальну причину в NAC.',
        'Детермінований відкат і слід аудиту: кожна дія Marvis Self-Driving або Driver-Assist фіксується в **Organization -> Audit Logs** із дифом до/після; у разі небажаних флапів портів миттєво зніміть перемикач `Auto-Remediation` у налаштуваннях Mist Org і поверніть стан комутатора з історії конфігів Mist або Junos `rollback`.'
      ],
      comparisonTable: {
        title: 'Матриця меж Marvis VNA: автономна дія проти обовʼязкової людської перевірки',
        headers: [
          'Сценарій / Marvis Action',
          'Видимість і можливості Marvis',
          'Реальне обмеження / Сліпа зона',
          'Рекомендований режим експлуатації'
        ],
        rows: [
          [
            '`Missing VLAN` між AP і комутатором',
            'Висока: корелює SSID VLAN на AP з LLDP-портом транку',
            'Не може перевірити, чи верхній маршрутизатор/фаєрвол дозволяє новий VLAN SVI',
            'Driver-Assist (або Self-Driving на стандартизованих шафах AP)'
          ],
          [
            '`Bad Cable` (CRC / флапи лінка)',
            'Висока: поєднує лічильники CRC та Junos TDR-діагностику',
            'Не завжди розрізняє пошкоджений патчкорд, вмираючий лазер SFP+ чи баг NIC клієнта',
            'Driver-Assist + людська перевірка `diagnostics optics`'
          ],
          [
            '`RADIUS Unresponsive` / `Auth Failure`',
            'Середня: відокремлює проблемний сайт/VLAN від глобального таймауту RADIUS',
            'Нульова видимість усередині політик Cisco ISE/ClearPass, блокувань AD чи прострочених EAP-сертифікатів',
            'Людська верифікація обовʼязкова (ескалація на команду NAC/Identity)'
          ],
          [
            'Деградація `WAN Application Health`',
            'Висока: фіксує затримку/втрати на SSR/SRX та локальному ISP-лінку',
            'Не може діагностувати збій усередині хмарного SaaS чи перевантаження пірингу далеко в інтернеті',
            'Driver-Assist + зовнішній traceroute / запит до ISP NOC'
          ],
          [
            'Перепроєктування маршрутизації / баг BGP',
            'Низька: бачить розрив сесій чи вплив на SLE, але не логіку маршрутизації',
            'Не здатен автономно перепроєктувати області OSPF, політики BGP чи порядок NAT',
            'Суворо інженерна робота людини + рецензування (Peer Review)'
          ]
        ]
      },
      cliTitles: [
        'Чекліст верифікації рівня Principal: перевірка алертів Marvis у CLI Junos перед дією',
        'Політика запобіжників безпеки для Marvis Auto-Remediation і Driver-Assist (JSON)'
      ],
      expected: 'Simulated evidence: `show interfaces diagnostics optics xe-0/0/48` виявляє низьку потужність `Rx optical power (-14.8 dBm)` (`Alarm`), тоді як `tdr` показує справні пари — підтверджуючи, що людська верифікація вчасно виявила збійний SFP+ трансивер до даремної заміни кабельної траси.',
      troubleshooting: [
        {
          symptom: 'Marvis Actions піднімає тривогу `RADIUS Unresponsive` на 4 майданчиках, і черговий NOC пропонує перезавантажити всі філіальні комутатори',
          causes: [
            'Комутатори та WAN справні; на зовнішньому вузлі Cisco ISE / ClearPass Policy Service Node прострочився серверний EAP-сертифікат або відмовив контролер домену AD — поза межами видимості Marvis.'
          ],
          resolution: [
            'Перевірте IP-досяжність від комутатора до RADIUS (`ping 10.250.40.15`) та перегляньте Mist `dPCAP` на наявність `EAP-Failure` чи `TLS Alert Certificate Expired`.',
            'НЕ перезавантажуйте комутатори; негайно передайте інцидент команді NAC/Identity разом із захопленим dPCAP.'
          ]
        },
        {
          symptom: 'Marvis позначає `Bad Cable` на оптичному аплинку `xe-0/0/48` EX4400 зі зростанням CRC, але заміна LC патчкорду не знімає тривогу',
          causes: [
            'Збійний або перегрітий SFP+ трансивер (чи брудний розʼєм / деградація лазера на протилежному кінці) породжує ті самі фізичні лічильники CRC, які Marvis класифікує як `Bad Cable`.'
          ],
          resolution: [
            'Виконайте `show interfaces diagnostics optics xe-0/0/48` з обох боків для порівняння оптичної потужності `Tx` та `Rx` dBm з порогами модуля.',
            'Замініть деградований SFP+ у вікні обслуговування та переконайтеся у зупинці лічильника CRC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли Marvis Actions видає алерт `RADIUS Unresponsive` або `Bad Cable` у корпоративному кампусі, які діагностичні докази лежать суворо поза межами видимості Marvis і досі потребують людської перевірки?',
          a: 'Для `RADIUS Unresponsive` Marvis бачить лише межу комутатора/AP (таймаути EAP чи Access-Reject) — він не бачить внутрішніх політик Cisco ISE/ClearPass, синхронізації груп AD чи прострочених EAP-сертифікатів у NAC. Для `Bad Cable` Marvis фіксує фізичні CRC/втрати, але не завжди відрізнить битий патчкорд від деградованого SFP+ лазера (`show interfaces diagnostics optics`) або дефектного NIC на тому кінці.'
        },
        {
          q: 'Де інженер рівня Principal повинен провести межу між увімкненням автономного Marvis Self-Driving Auto-Remediation і суворим людським контролем Driver-Assist?',
          a: 'Вмикайте **Self-Driving** виключно для вузьких, легко оборотних операцій краю після базової валідації (наприклад, AI RRM каналів/потужності чи перезапуску завислого PoE на точці доступу). Залишайте **Driver-Assist** із підтвердженням інженера для будь-яких змін, що впливають на топологію — редагування VLAN на транках, перезавантаження аплинків/ядра, змін політик WAN чи безпеки — обовʼязково перевіряючи `Client Insights`, `dPCAP` і CLI Junos.'
        }
      ],
      labExercise: {
        title: 'Верифікація алертів Marvis та вправа з безпечного врядування AIOps',
        objectives: [
          'Відокремити телеметрію, видиму в Mist, від зовнішніх сліпих зон NAC та оптики.',
          'Скласти політику розмежування Driver-Assist і Self-Driving для мережі з 30 майданчиків.'
        ],
        steps: [
          'Розгляньте три імітовані сповіщення Marvis Actions (`Missing VLAN`, `Bad Cable`, `Auth Server Failure`) і зафіксуйте точну команду Junos CLI або перевірку dPCAP перед виправленням.',
          'Порівняйте вивід `show interfaces diagnostics optics` проти `show diagnostics tdr` і поясніть, чому низька оптична потужність Rx спростовує гіпотезу про пошкоджений мідний/патч-кабель.'
        ]
      }
    },
    {
      title: 'Możliwości Marvis VNA vs realne ograniczenia i bramki ludzkiej weryfikacji',
      designBrief: 'Rozróżniaj obszary, w których Marvis VNA zapewnia deterministyczną izolację przyczyn źródłowych, od jego faktycznych ślepych punktów, zewnętrznych zależności i obowiązkowych bramek weryfikacji inżynierskiej.',
      overview: 'Marvis Virtual Network Assistant (VNA) należy do najbardziej dojrzałych systemów AIOps w branży — koreluje telemetrię Wi-Fi, przełączników EX/QFX oraz WAN SSR/SRX w precyzyjne **Marvis Actions** (`Bad Cable`, `Missing VLAN`, `Negotiation Mismatch`, `RADIUS Unresponsive`) i syntetyczne sondy **Marvis Minis**. Inżynierowie Principal odrzucają jednak ślepą wiarę w „autopilota AI”: znajomość dokładnych **granic widoczności Marvis**, **zewnętrznych ślepych plam spoza ekosystemu Juniper** i **bezpiecznych granic Auto-Remediation** chroni produkcję przed zautomatyzowanymi awariami.',
      keyConcepts: [
        {
          term: 'W czym Marvis jest świetny: korelacja międzywarstwowa i Marvis Minis',
          detail: 'Marvis błyszczy w problemach w pełni obserwowalnych wewnątrz adoptowanych przez Mist AP, przełączników EX/QFX i brzegów SRX/SSR: bayesowskie oddzielenie błędu karty sieciowej klienta od awarii infrastruktury, wykrywanie `Bad Cable` przez TDR+CRC, `Missing VLAN` między AP a trunkiem przełącznika, niedobory PoE, telemetria `Marvis Client` SDK oraz proaktywne testy syntetyczne `Marvis Minis` (DHCP/DNS/ARP).'
        },
        {
          term: 'Realne ograniczenie #1: ślepota wobec zewnętrznych „czarnych skrzynek”',
          detail: 'Gdy Marvis alarmuje `Auth Server Failure` lub `DNS Server Unresponsive`, udowadnia, że **objaw dotarł do granicy sieci** (przełącznik EX/AP otrzymał RADIUS Reject albo timeout) — lecz Marvis NIE MOŻE zajrzeć do reguł polityk Cisco ISE/ClearPass, wygasłych certyfikatów maszynowych AD, zapór innych dostawców (Palo Alto/FortiGate) ani wycieków BGP u operatora!'
        },
        {
          term: 'Realne ograniczenie #2: niezarządzane przełączniki dostępowe i „milczący” IoT',
          detail: 'Niezaadoptowane przełączniki firm trzecich, biurkowe switche niezarządzane lub statyczne urządzenia OT/IoT niewysyłające DHCP/ARP/EAPOL tworzą martwe strefy, w których Marvis nie odwzoruje dokładnej topologii portów ani źródła pętli L2 za obcym switchem.'
        },
        {
          term: 'Driver-Assist vs Self-Driving oraz dyscyplina weryfikacji NLP',
          detail: 'Marvis rozdziela **Driver-Assist** (człowiek zatwierdza sugerowaną akcję) od **Self-Driving** (autonaprawa, np. restart zawieszonego portu PoE, strojenie RRM czy dopisanie VLAN-u do profilu portu). Nigdy nie traktuj odpowiedzi konwersacyjnego NLP bezkrytycznie bez otwarcia surowych **Client Insights**, **dPCAP** oraz liczników CLI Junos (`show diagnostics tdr`, `show interfaces extensive`, `show bgp`).'
        }
      ],
      architectureDetails: [
        'Skąd biorą się fałszywe alarmy „Bad Cable”: Marvis zgłasza `Bad Cable`, gdy rosną błędy RX/CRC i flappuje link — tymczasem przegrzewająca się lub niekompatybilna wkładka SFP+ firmy trzeciej albo brudne złącze LC dają identyczne objawy CRC, dopóki człowiek nie zestawi `show interfaces diagnostics optics` z `show diagnostics tdr`!',
        'Kontrola promienia rażenia Self-Driving Auto-Actions: włączaj Self-Driving wyłącznie dla wąsko ograniczonych akcji brzegowych (reset zawieszonego PoE dla AP lub wystandaryzowanych portów dostępowych) po kilkutygodniowej próbie w Driver-Assist; NIGDY nie pozwalaj na nienadzorowany autorestart portów na uplinkach rdzenia ani trunkach centrów danych.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie traktuj alertu Marvis `RADIUS Unresponsive` ani `Gateway Down` jako zielonego światła dla młodszego NOC do masowego restartowania przełączników lub ślepej edycji Org Templates. Restart EX Virtual Chassis podczas wygaśnięcia certyfikatu w zewnętrznym Cisco ISE dołoży tylko niepotrzebny przestój i zamaskuje właściwą przyczynę NAC.',
        'Deterministyczny rollback i ślad audytowy: każda akcja Marvis Self-Driving lub Driver-Assist jest logowana w **Organization -> Audit Logs** z diffem przed/po; w razie niepożądanego flappowania natychmiast wyłącz przełącznik `Auto-Remediation` w ustawieniach Mist Org i przywróć stan z historii konfiguracji Mist lub Junos `rollback`.'
      ],
      comparisonTable: {
        title: 'Macierz granic Marvis VNA: akcja autonomiczna vs obowiązkowa weryfikacja człowieka',
        headers: [
          'Scenariusz / Marvis Action',
          'Widoczność i możliwości Marvis',
          'Realne ograniczenie / Ślepy punkt',
          'Zalecany tryb operacyjny'
        ],
        rows: [
          [
            '`Missing VLAN` między AP a przełącznikiem',
            'Wysoka: koreluje VLAN-y SSID na AP z portem trunka LLDP',
            'Nie sprawdzi, czy nadrzędny router/zapora przepuszcza nowy SVI tego VLAN-u',
            'Driver-Assist (lub Self-Driving na standaryzowanych szafach AP)'
          ],
          [
            '`Bad Cable` (CRC / flappowanie łącza)',
            'Wysoka: łączy liczniki CRC portu z diagnostyką Junos TDR',
            'Nie zawsze odróżni uszkodzony patchcord od umierającego lasera SFP+ czy błędu NIC',
            'Driver-Assist + ludzkie sprawdzenie `diagnostics optics`'
          ],
          [
            '`RADIUS Unresponsive` / `Auth Failure`',
            'Średnia: izoluje dotknięty oddział/VLAN vs globalny timeout RADIUS',
            'Zero wglądu w reguły polityk Cisco ISE/ClearPass, blokady AD lub wygasłe certyfikaty EAP',
            'Weryfikacja człowieka obowiązkowa (eskalacja do zespołu NAC/Identity)'
          ],
          [
            'Degradacja `WAN Application Health`',
            'Wysoka: wykrywa opóźnienia/straty na SSR/SRX oraz lokalnym łączu ISP',
            'Nie zdiagnozuje awarii wewnątrz aplikacji SaaS ani zatorów peeringu daleko w internecie',
            'Driver-Assist + zewnętrzny traceroute / zgłoszenie do NOC ISP'
          ],
          [
            'Przeprojektowanie routingu / błąd BGP',
            'Niska: widzi zerwanie sesji lub spadek SLE, lecz nie intencję routingu',
            'Nie potrafi autonomicznie przeprojektować obszarów OSPF, polityk BGP czy kolejności NAT',
            'Wyłącznie inżynieria ludzka + przegląd koleżeński (Peer Review)'
          ]
        ]
      },
      cliTitles: [
        'Runbook weryfikacji Principal: potwierdzanie alertów Marvis w CLI Junos przed działaniem',
        'Polityka barier bezpieczeństwa dla Marvis Auto-Remediation i Driver-Assist (JSON)'
      ],
      expected: 'Simulated evidence: `show interfaces diagnostics optics xe-0/0/48` ujawnia niską moc `Rx optical power (-14.8 dBm)` (`Alarm`), podczas gdy `tdr` wykazuje sprawne pary kabla — dowodząc, że ludzka weryfikacja wyłapała awarię transceivera SFP+ zanim ekipa terenowa zaczęła wymieniać okablowanie.',
      troubleshooting: [
        {
          symptom: 'Marvis Actions zgłasza `RADIUS Unresponsive` w 4 lokalizacjach i dyżurny NOC planuje restartować wszystkie przełączniki oddziałowe',
          causes: [
            'Przełączniki i WAN są zdrowe; na zewnętrznym serwerze Cisco ISE / ClearPass wygasł certyfikat EAP lub zawiesił się kontroler domeny AD — poza zasięgiem widoczności Marvis.'
          ],
          resolution: [
            'Sprawdź osiągalność IP z przełącznika do RADIUS (`ping 10.250.40.15`) i zbadaj Mist `dPCAP` pod kątem `EAP-Failure` lub `TLS Alert Certificate Expired`.',
            'NIE restartuj przełączników; natychmiast eskaluj do zespołu NAC/Identity wraz z zebranym plikiem dPCAP.'
          ]
        },
        {
          symptom: 'Marvis oznacza `Bad Cable` na światłowodowym uplinku `xe-0/0/48` EX4400 z rosnącymi błędami CRC, lecz wymiana patchcordu LC nie usuwa alarmu',
          causes: [
            'Uszkodzony lub przegrzany transceiver SFP+ (albo brudne gniazdo / degradacja lasera po drugiej stronie) generuje identyczne liczniki błędów fizycznych CRC klasyfikowane przez Marvis jako `Bad Cable`.'
          ],
          resolution: [
            'Uruchom `show interfaces diagnostics optics xe-0/0/48` na obu końcach, porównując moc optyczną `Tx` i `Rx` dBm z progami modułu.',
            'Wymień zdegradowaną wkładkę SFP+ w oknie serwisowym i potwierdź zatrzymanie liczników CRC na zerze.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy Marvis Actions zgłasza alert `RADIUS Unresponsive` lub `Bad Cable` w kampusie korporacyjnym, jakie dowody diagnostyczne leżą całkowicie poza granicą widoczności Marvis i nadal wymagają ludzkiej weryfikacji?',
          a: 'Przy `RADIUS Unresponsive` Marvis widzi jedynie granicę przełącznika/AP (timeouty EAP lub Access-Reject) — nie ma wglądu w wewnętrzne polityki autoryzacji Cisco ISE/ClearPass, synchronizację grup AD ani wygasłe certyfikaty EAP wewnątrz klastra NAC. Przy `Bad Cable` Marvis widzi fizyczne błędy CRC/straty, ale nie zawsze odróżni uszkodzony patchcord od psującego się lasera SFP+ (`show interfaces diagnostics optics`) czy wadliwej karty NIC po drugiej stronie.'
        },
        {
          q: 'Gdzie inżynier Principal powinien wyznaczyć granicę operacyjną między włączeniem autonomicznego Marvis Self-Driving Auto-Remediation a egzekwowaniem ludzkich bramek zmian Driver-Assist?',
          a: 'Włączaj **Self-Driving** tylko dla wąskich, łatwo odwracalnych działań na brzegu po wcześniejszej walidacji bazowej (jak AI RRM kanałów/mocy czy odblokowanie zawieszonego PoE punktu dostępowego). Wymagaj akceptacji **Driver-Assist** przy wszelkich zmianach wpływających na topologię — modyfikacjach VLAN na trunkach, restartach portów rdzenia/uplinków, zmianach polityk WAN czy bezpieczeństwa — zawsze popartych inspekcją `Client Insights`, `dPCAP` oraz CLI Junos.'
        }
      ],
      labExercise: {
        title: 'Walidacja alertów Marvis i ćwiczenie bezpiecznego zarządzania AIOps',
        objectives: [
          'Oddzielić telemetrię widoczną w Mist od zewnętrznych martwych punktów NAC i optyki.',
          'Zdefiniować politykę rozdziału Driver-Assist vs Self-Driving dla sieci 30 lokalizacji.'
        ],
        steps: [
          'Przeanalizuj trzy symulowane alerty Marvis Actions (`Missing VLAN`, `Bad Cable`, `Auth Server Failure`) i wskaż dokładne polecenie Junos CLI lub analizę dPCAP wymaganą przed wdrożeniem poprawki.',
          'Porównaj wynik `show interfaces diagnostics optics` z `show diagnostics tdr` i wyjaśnij, dlaczego spadek mocy optycznej Rx obala hipotezę uszkodzonego kabla miedzianego/patchcordu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 30: junos-mist-api-synthetic-automation
  // =========================================================================
  regTopic(
    'juniper',
    'junos-mist-api-synthetic-automation',
    {
      title: 'Автоматизація Mist REST API та Webhooks: офлайн синтетичні фікстури Python для SLE, інвентарю й алертів',
      designBrief: 'Будуйте стійких до rate-limit клієнтів Mist REST API з backoff за HTTP 429 Retry-After, перевіряйте HMAC-SHA256 підпис X-Mist-Signature-v2 по сирих байтах запиту і тестуйте комплаєнс SLE/інвентарю офлайн на stdlib unittest.',
      overview: 'Juniper Mist від самого початку проєктувався API-first: кожна дія в панелі Mist відповідає 1:1 документованому REST-ендпоїнту під `https://api.<region>.mist.com/api/v1/`. Проте наївні продакшн-скрипти швидко впираються в обмеження Mist **5,000 запитів/годину** (блокуючи сесії Terraform/UI помилками `HTTP 429`) або тихо падають при перевірці вебхуків на повторно серіалізованому JSON. Надійні NetDevOps-конвеєри Mist вимагають суворого RBAC-обмеження токенів, backoff за `Retry-After`, перевірки `HMAC-SHA256` по сирих байтах та **100% stdlib офлайн синтетичних `unittest` тестів** до запуску в проді.',
      keyConcepts: [
        {
          term: 'Автентифікація Mist REST API, регіональні домени і ліміт 5,000 req/hr',
          detail: 'Звертайтесь до регіональних базових URL (`api.mist.com`, `api.eu.mist.com`, `api.ac2.mist.com`) із заголовком `Authorization: Token <MIST_API_TOKEN>` (обирайте RBAC-обмежені **Org API Tokens** замість персональних токенів адміна; Basic Auth застаріла). Поважайте жорстку квоту **5,000 викликів/год** на токен/Org, використовуючи зведені ендпоїнти рівня сайту й кешування інвентарю замість частого по-клієнтського опитування.'
        },
        {
          term: 'Пагінація та детермінований backoff при `HTTP 429 Retry-After`',
          detail: 'Великі інвентарі (`/orgs/{org_id}/inventory`, `/sites/{site_id}/stats/devices`) розбиваються на сторінки параметрами `limit` і `page` (заголовки `X-Page-Total`). При отриманні `HTTP 429` клієнт ОБОВʼЯЗКОВО мусить поважати `Retry-After` з експоненційним backoff і джиттером — без сліпих циклів `while True`.'
        },
        {
          term: 'Потокові Webhooks і перевірка `X-Mist-Signature-v2` по сирих байтах',
          detail: 'Замість опитування станів кожні 30 секунд налаштуйте Org/Site **Webhooks** (`alarms`, `device-updowns`, `audits`, `client-join`). Mist підписує корисне навантаження HMAC-SHA256 у заголовку `X-Mist-Signature-v2`: приймач МУСИТЬ рахувати HMAC над **точними сирими байтами HTTP-тіла** (`request.body`), а НЕ над `json.dumps(parsed_json)`, бо зміна пробілів чи порядку ключів зірве перевірку!'
        },
        {
          term: '100% stdlib офлайн синтетичні фікстури (`unittest` + `urllib.request`)',
          detail: 'Для валідації логіки автоматизації Mist у CI/CD не потрібні жодні зовнішні `pip`-пакети: стандартні модулі Python `urllib.request`, `hmac`, `hashlib`, `json` та `unittest` чисто перевіряють пороги SLE, дрейф версій ОС, таймінги повтору `429` і безпеку вебхуків на детермінованих JSON-фікстурах повністю офлайн.'
        }
      ],
      architectureDetails: [
        'Дедуплікація подій та ідемпотентність на приймачі вебхуків: Mist групує події в батчі й повторює HTTP POST доставку при тимчасових 5xx/таймаутах — тож інтеграція із ServiceNow/PagerDuty мусить дедуплікувати події за міткою часу/MAC пристрою/ID тривоги, щоб повторні доставки хмари не плодили дублікати інцидентів.',
        'Гігієна токенів і розділення Read-Only: зберігайте токени Mist Org у Vault/CI-секретах (ніколи в Git!), використовуйте `Read-Only` токени для колекторів SLE/інвентарю і виділяйте токени `Network Admin` виключно для контрольованих CI/CD запусків із попереднім `--dry-run` бекапом шаблонів.',
        'Передумови та попередження про операційний ризик: ніколи не запускайте багатопотоковий скрейпер без тротлінгу (`50` потоків, що опитують `/sites/{id}/stats/clients` кожні 15 секунд по 300 майданчиках) проти Mist Org — це вичерпає `5,000` викликів менш ніж за 3 хвилини, заблокувавши запуски Terraform Mist та інженерів NOC помилками `HTTP 429`! Також зберігайте знімок поточного JSON сайту/шаблону на диск до будь-якого запису `PUT`/`POST`.',
        'Детермінований відкат: скрипти аудиту лише для читання мають нульовий радіус ураження конфігурації; для автоматизації запису (`PUT /orgs/{org_id}/networktemplates/{id}`) зберігайте початкові JSON-знімки локально, щоб відкат помилкової правки зводився до одного ідемпотентного `PUT` із архівним JSON.'
      ],
      cliTitles: [
        '100% stdlib Python аудитор Mist SLE/інвентарю та верифікатор вебхуків HMAC-SHA256',
        'Офлайн синтетичний набір модульних тестів (Python unittest — без викликів живої хмари)'
      ],
      expected: 'Перевірене офлайн-виконання (Python 3.15 stdlib `unittest`): усі 3 синтетичні тести (`test_webhook_hmac_requires_raw_bytes`, `test_429_backoff_respects_retry_after`, `test_site_posture_flags_sle_and_inventory_drift`) проходять успішно (`Ran 3 tests in 0.001s — OK`) без зовнішніх бібліотек чи викликів живої хмари Mist.',
      troubleshooting: [
        {
          symptom: 'CI/CD скрипт інвентаризації Mist періодично падає з `HTTP 429 Too Many Requests` і блокує запуски Terraform Mist',
          causes: [
            'Паралельне опитування сотень майданчиків перевищило квоту Org `5,000` викликів/год без обробки заголовків `Retry-After`.'
          ],
          resolution: [
            'Замініть часте опитування пристроїв на Mist Webhooks (`device-updowns`, `alarms`) для подій реального часу та використовуйте пагіновані зведення рівня Org (`/orgs/{org_id}/stats/devices`) кожні 10–15 хвилин.',
            'Застосуйте `fetch_with_429_backoff` із урахуванням `Retry-After` та рознесіть read-only моніторинг по окремому токену/розкладу поза вікнами деплою.'
          ]
        },
        {
          symptom: 'Python-приймач вебхуків відхиляє справжні POST-сповіщення Mist із `401 Invalid HMAC Signature` попри правильний спільний секрет',
          causes: [
            'Приймач спершу розпарсив JSON (`data = json.loads(body)`) і обчислив HMAC-SHA256 від `json.dumps(data)`, змінивши пробіли чи порядок ключів відносно підписаних сирих HTTP-байтів Mist.'
          ],
          resolution: [
            'Зчитуйте й передавайте незмінені сирі байти `raw_body` безпосередньо в `verify_mist_webhook_hmac()` через `hmac.compare_digest` ДО виклику `json.loads()`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Mist вимагає перевіряти заголовок `X-Mist-Signature-v2` HMAC-SHA256 саме по сирих байтах HTTP-запиту, а не по повторно серіалізованому обʼєкту Python `json.dumps()`, і як приймач має запобігати шторму дубльованих тікетів із вебхуків?',
          a: 'Повторна серіалізація розпарсеного JSON через `json.dumps()` змінює пробіли, відступи чи порядок ключів — змінюючи послідовність байтів, через що перевірка SHA-256 HMAC провалюється. Завжди хешуйте недоторкані сирі байти тіла HTTP за допомогою `hmac.compare_digest()` і зберігайте оброблені ID/мітки часу подій у кеші ідемпотентності, щоб повторні доставки вебхука не відкривали дублікати інцидентів.'
        },
        {
          q: 'Як Python-конвеєр автоматизації повинен дотримуватися ліміту Mist API у 5,000 викликів/год на Org при аудиті здоровʼя SLE та інвентарю пристроїв у 300 філіях?',
          a: 'Уникайте по-пристроєвих і по-клієнтських циклів опитування в коротких cron-інтервалах. Використовуйте подієві Mist **Webhooks** для миттєвих алертів up/down/alarm, опитуйте консолідовані пагіновані ендпоїнти рівня Org (`/orgs/{org_id}/inventory`) зі спокійним періодом (10–15 хв) та забезпечуйте детермінований backoff на `HTTP 429` за заголовком відповіді `Retry-After`.'
        }
      ],
      labExercise: {
        title: 'Офлайн-лабораторія синтетичних фікстур Mist REST API і перевірки HMAC вебхуків',
        objectives: [
          'Запустити набір тестів stdlib `unittest`, що перевіряє верифікацію `X-Mist-Signature-v2` по сирих байтах і backoff `429 Retry-After`.',
          'Розширити `audit_site_posture()` для фіксації порушень PoE/SLE та експорту JSON-звітів аудиту.'
        ],
        steps: [
          'Обʼєднайте обидва блоки коду Python у локальний файл `mist_synthetic_check.py` і запустіть `python3 mist_synthetic_check.py` повністю офлайн.',
          'Переконайтеся, що `test_webhook_hmac_requires_raw_bytes` проходить на `raw_payload` і повертає `False`, коли `json.dumps(..., indent=2)` змінює байти.',
          'Додайте 4-й юніт-тест, який перевіряє, що метрика SLE `capacity` < `0.90` виставляє `compliant = False` без необроблених винятків.'
        ]
      }
    },
    {
      title: 'Automatyzacja Mist REST API i Webhooks: syntetyczne testy offline Python dla SLE, inwentarza i alertów',
      designBrief: 'Buduj odpornych na limity zapytań klientów Mist REST API z backoffem HTTP 429 Retry-After, weryfikuj podpis HMAC-SHA256 X-Mist-Signature-v2 na surowych bajtach żądania i testuj zgodność SLE/inwentarza offline przez stdlib unittest.',
      overview: 'Juniper Mist został zaprojektowany od podstaw jako API-first: każde kliknięcie w portalu Mist ma dokładny odpowiednik w udokumentowanym punkcie REST pod `https://api.<region>.mist.com/api/v1/`. Naiwne skrypty produkcyjne szybko jednak uderzają w limit Mist **5,000 zapytań/godzinę** (blokując sesje Terraform/UI błędami `HTTP 429`) albo po cichu odrzucają webhooki przy weryfikacji podpisu na powtórnie zserializowanym JSON-ie. Niezawodne potoki NetDevOps Mist wymagają ścisłego ograniczania tokenów RBAC, backoffu po `Retry-After`, walidacji `HMAC-SHA256` na surowych bajtach oraz **100% stdlib syntetycznych testów `unittest` offline** przed kontaktem z produkcją.',
      keyConcepts: [
        {
          term: 'Autoryzacja Mist REST API, punkty regionalne i limit 5,000 req/hr',
          detail: 'Łącz się z regionalnymi adresami bazowymi (`api.mist.com`, `api.eu.mist.com`, `api.ac2.mist.com`) za pomocą nagłówka `Authorization: Token <MIST_API_TOKEN>` (preferuj ograniczone rolą **Org API Tokens** zamiast indywidualnych tokenów admina; Basic Auth jest wycofane). Szanuj twardą pulę **5,000 wywołań/godzinę** na token/Org, korzystając z podsumowań na poziomie strony i buforowania inwentarza zamiast częstego odpytywania per klient.'
        },
        {
          term: 'Paginacja i deterministyczny backoff dla `HTTP 429 Retry-After`',
          detail: 'Rozległe zasoby (`/orgs/{org_id}/inventory`, `/sites/{site_id}/stats/devices`) stronicuje się parametrami `limit` i `page` (nagłówki `X-Page-Total`). Każdy klient trafiający na `HTTP 429` MUSI respektować nagłówek `Retry-After` wraz z wykładniczym backoffem i jitterem — bez pętli `while True` bez hamulców.'
        },
        {
          term: 'Strumieniowe Webhooks i weryfikacja `X-Mist-Signature-v2` na surowych bajtach',
          detail: 'Zamiast odpytywać alarmy co 30 sekund skonfiguruj **Webhooks** na poziomie Org/Site (`alarms`, `device-updowns`, `audits`, `client-join`). Mist podpisuje treść przez HMAC-SHA256 w nagłówku `X-Mist-Signature-v2`: odbiorca MUSI liczyć HMAC po **dokładnych surowych bajtach ciała HTTP** (`request.body`), a NIE po `json.dumps(parsed_json)`, bo zmiana białych znaków lub kolejności kluczy psuje podpis!'
        },
        {
          term: '100% stdlib syntetyczne testy offline (`unittest` + `urllib.request`)',
          detail: 'Walidacja logiki automatyzacji Mist w CI/CD nie wymaga zewnętrznych paczek `pip`: standardowa biblioteka Pythona (`urllib.request`, `hmac`, `hashlib`, `json`, `unittest`) czysto testuje progi SLE, dryf wersji OS, czasy ponowień `429` oraz bezpieczeństwo webhooków na deterministycznych plikach JSON w pełni offline.'
        }
      ],
      architectureDetails: [
        'Deduplikacja zdarzeń i idempotentność w odbiorniku webhooków: Mist zbiera zdarzenia w paczki i ponawia HTTP POST przy chwilowych błędach 5xx lub timeoutach — więc integracja z ServiceNow/PagerDuty musi deduplikować zdarzenia po znaczniku czasu/MAC urządzenia/ID alarmu, aby powtórki chmury nie otwierały duplikatów incydentów.',
        'Higiena tokenów i separacja Read-Only: przechowuj tokeny Mist Org w Vault/sekretach CI (nigdy w repozytorium Git!), używaj tokenów `Read-Only` dla kolektorów SLE/inwentarza i ograniczaj tokeny `Network Admin` wyłącznie do bramkowanych potoków CI/CD robiących najpierw migawkę i `--dry-run`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie uruchamiaj wielowątkowego odpytywacza bez limitowania (`50` wątków pytających `/sites/{id}/stats/clients` co 15 sekund dla 300 oddziałów) przeciwko Mist Org — zużyje to `5,000` zapytań poniżej 3 minut, blokując Terraform Mist i inżynierów NOC błędami `HTTP 429`! Przed każdą modyfikacją `PUT`/`POST` zapisz kopię JSON obecnego szablonu/oddzału na dysk.',
        'Deterministyczny rollback: skrypty audytowe tylko do odczytu mają zerowy promień rażenia na urządzeniach; w automatyzacji zapisującej (`PUT /orgs/{org_id}/networktemplates/{id}`) zachowuj lokalnie migawki JSON sprzed zmiany, aby przywrócenie błędnego szablonu wymagało jednego idempotentnego `PUT` z archiwalnym JSON-em.'
      ],
      cliTitles: [
        '100% stdlib Python audytor Mist SLE/inwentarza i weryfikator webhooków HMAC-SHA256',
        'Syntetyczny zestaw testów jednostkowych offline (Python unittest — bez połączeń z chmurą)'
      ],
      expected: 'Zweryfikowane wykonanie offline (Python 3.15 stdlib `unittest`): wszystkie 3 testy syntetyczne (`test_webhook_hmac_requires_raw_bytes`, `test_429_backoff_respects_retry_after`, `test_site_posture_flags_sle_and_inventory_drift`) przechodzą poprawnie (`Ran 3 tests in 0.001s — OK`) bez zewnętrznych bibliotek ani żywej chmury Mist.',
      troubleshooting: [
        {
          symptom: 'Skrypt inwentaryzacji Mist w CI/CD przerywa działanie błędami `HTTP 429 Too Many Requests` i blokuje wdrożenia Terraform Mist',
          causes: [
            'Równoległe odpytywanie setek lokalizacji przekroczyło limit Org `5,000` zapytań/godz. bez honorowania nagłówków `Retry-After`.'
          ],
          resolution: [
            'Zastąp częste odpytywanie urządzeń przez Mist Webhooks (`device-updowns`, `alarms`) dla zdarzeń w czasie rzeczywistym i pobieraj stronicowane punkty poziomu Org (`/orgs/{org_id}/stats/devices`) co 10–15 minut.',
            'Wymuś `fetch_with_429_backoff` respektujący `Retry-After` i rozdziel monitoring tylko do odczytu na osobny harmonogram poza oknami zmian.'
          ]
        },
        {
          symptom: 'Odbiornik webhooków w Pythonie odrzuca autentyczne żądania POST z alarmami Mist błędem `401 Invalid HMAC Signature` mimo zgodnego sekretu',
          causes: [
            'Odbiornik najpierw parsował JSON (`data = json.loads(body)`), a następnie liczył HMAC-SHA256 z `json.dumps(data)` — zmieniając formatowanie spacji lub kolejność kluczy względem podpisanych surowych bajtów HTTP z Mist.'
          ],
          resolution: [
            'Odczytuj i przekazuj nienaruszone surowe bajty `raw_body` wprost do `verify_mist_webhook_hmac()` z użyciem `hmac.compare_digest` PRZED wywołaniem `json.loads()`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Mist wymaga weryfikacji nagłówka `X-Mist-Signature-v2` HMAC-SHA256 na surowych bajtach żądania HTTP zamiast na ponownie zserializowanym obiekcie Python `json.dumps()`, i jak odbiornik powinien zapobiegać burzom duplikatów ticketów z webhooków?',
          a: 'Ponowna serializacja sparsowanego JSON przez `json.dumps()` zmienia białe znaki, wcięcia lub kolejność kluczy — modyfikując ciąg bajtów i powodując błąd sumy SHA-256 HMAC. Zawsze wyliczaj HMAC na nietkniętych surowych bajtach HTTP przez `hmac.compare_digest()` oraz zapisuj przetworzone identyfikatory/znaczniki czasu zdarzeń w cache idempotentności, by powtórne dostarczenia webhooka nie tworzyły zduplikowanych zgłoszeń.'
        },
        {
          q: 'Jak potok automatyzacji w Pythonie powinien przestrzegać limitu Mist API 5,000 wywołań/godzinę na organizację podczas audytu kondycji SLE i inwentarza w 300 oddziałach?',
          a: 'Unikaj ciasnych pętli odpytywania per urządzenie czy per klient w częstym harmonogramie cron. Stosuj zdarzeniowe **Webhooks** Mist dla natychmiastowych alertów up/down/alarm, odpytuj zbiorcze stronicowane punkty poziomu Org (`/orgs/{org_id}/inventory`) w spokojnych interwałach (10–15 minut) i implementuj deterministyczny backoff na `HTTP 429` według nagłówka `Retry-After`.'
        }
      ],
      labExercise: {
        title: 'Laboratorium offline syntetycznych fikstur Mist REST API i weryfikacji HMAC webhooków',
        objectives: [
          'Uruchomić pakiet `unittest` ze stdlib weryfikujący sprawdzanie `X-Mist-Signature-v2` na surowych bajtach i backoff `429 Retry-After`.',
          'Rozszerzyć `audit_site_posture()` o wykrywanie naruszeń PoE/SLE oraz eksport raportów audytowych JSON.'
        ],
        steps: [
          'Połącz oba bloki kodu Pythona w jednym lokalnym pliku `mist_synthetic_check.py` i wykonaj `python3 mist_synthetic_check.py` całkowicie offline.',
          'Potwierdź, że `test_webhook_hmac_requires_raw_bytes` przechodzi dla `raw_payload` i zwraca `False`, gdy `json.dumps(..., indent=2)` zmienia bajty.',
          'Dopisz czwarty test jednostkowy weryfikujący, że metryka SLE `capacity` < `0.90` ustawia `compliant = False` bez nieobsłużonych wyjątków.'
        ]
      }
    }
  );
})();
