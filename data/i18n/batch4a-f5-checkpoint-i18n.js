// Localized Batch 4A additions under services (8 F5 BIG-IP + 8 Check Point R82 topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, tmsh/fwaccel/clish stanzas, protocol names, and industry acronyms remain strictly in English.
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

  ensureVendor('uk', 'services');
  ensureVendor('pl', 'services');

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'services').subcategories[id] = ukSub;
    ensureVendor('pl', 'services').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'services').topics[id] = ukTopic;
    ensureVendor('pl', 'services').topics[id] = plTopic;
  };

  regSub(
    'f5-enterprise-engineering',
    {
      name: 'F5 TMOS/CMP, DSC HA, ASM/APM, автоматизація AS3 та діагностика пакетів',
      summary: 'Розділення Linux/TMM, DAG CMP, DSC Trust/ConfigSync, AWAF Staging, APM SAML/CCU, декларативні AS3/DO, ECV-монітори та tcpdump 0.0:nnnp з f5ethtrailer.'
    },
    {
      name: 'F5 TMOS/CMP, DSC HA, ASM/APM, automatyzacja AS3 i diagnostyka pakietów',
      summary: 'Rozdział Linux/TMM, DAG CMP, DSC Trust/ConfigSync, AWAF Staging, APM SAML/CCU, deklaratywne AS3/DO, monitory ECV oraz tcpdump 0.0:nnnp z f5ethtrailer.'
    }
  );

  regSub(
    'checkpoint-enterprise-engineering',
    {
      name: 'Check Point SecureXL, CoreXL, порядок NAT, VPN, маршрутизація Gaia та траблшутинг',
      summary: 'Шляхи прискорення KPPAK/UPPAK, баланс SND/fwk, Ordered/Inline шари, Pre-NAT політика vs Manual NAT, Star/VTI VPN, Gaia routed та cpview/zdebug.'
    },
    {
      name: 'Check Point SecureXL, CoreXL, kolejność NAT, VPN, routing Gaia i diagnostyka',
      summary: 'Ścieżki akceleracji KPPAK/UPPAK, bilans SND/fwk, warstwy Ordered/Inline, polityka Pre-NAT vs Manual NAT, Star/VTI VPN, Gaia routed oraz cpview/zdebug.'
    }
  );

  // -------------------------------------------------------------------------
  // 1. svc-f5-tmm-cmp-architecture
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-tmm-cmp-architecture',
    {
      title: 'F5 TMOS Control проти TMM Data Plane, хешування CMP DAG та привʼязка до ядер',
      designBrief: 'Відокремлюйте CPU площини керування Linux від ядер TMM, усувайте деградацію до одного TMM через глобальні змінні iRules чи невідповідність маршрутизації та перевіряйте розподіл DAG через tmctl.',
      overview: 'BIG-IP TMOS поділяє пристрій на два світи виконання: Linux host control plane (`mcpd`, SSH, `httpd`, `restjavad`) та мікроядро реального часу **Traffic Management Microkernel (TMM)** у просторі користувача, що напряму керує мережевими NIC. За **Clustered Multiprocessing (CMP)** апаратний/FPGA **Disaggregator (DAG)** розподіляє потоки між екземплярами TMM на всіх ядрах. Проте одна необережна глобальна змінна `::var` в iRule або несумісний параметр тихо переводить весь Virtual Server у режим одного TMM (`TMM 0`), перевантажуючи одне ядро при вільних сусідніх.',
      keyConcepts: [
        { term: 'User-Space TMM Dataplane проти Linux Control Plane', detail: 'TMM обходить мережевий стек ядра Linux для транзитного трафіку (`NIC DMA -> TMM`). Інтерфейс `mgmt` працює у таблицях Linux, а Self-IP і VIP — у маршрутизації TMM (`net route`), тож звичайний `ping` із Bash може піти через `mgmt` замість dataplane.' },
        { term: 'Clustered Multiprocessing (CMP) і режими хешування DAG', detail: 'Апаратний **DAG** хешує вхідні потоки на конкретне ядро TMM (`cmp-hash`). Клієнтська та серверна гілки мають повертатися на той самий екземпляр TMM, інакше зʼявляється міжядерне IPC-пересилання.' },
        { term: 'Причини деградації CMP (`cmp-enabled no` і глобальні змінні)', detail: 'Використання застарілих глобальних змінних `::var` в iRule вимикає CMP для всього Virtual Server — закріплюючи весь трафік на `TMM 0`! Використовуйте `static::` для констант і `table`/субтаблиці для спільного стану.' },
        { term: 'Телеметрія та лічильники (`tmctl` і `sys tmm-info`)', detail: '`tmsh show sys tmm-info` показує навантаження CPU, памʼять і зʼєднання на кожному TMM; `tmctl` напряму читає таблиці спільної памʼяті TMM із мінімальними витратами.' }
      ],
      architectureDetails: [
        'Симетричність хешування `vlan cmp-hash`: якщо клієнтський VLAN хешує за `dst-ip`, а серверний за `src-ip`, відповідь пулу може впасти на інший TMM, додаючи міжядерні затримки.',
        'Поділ памʼяті Linux і TMM: TMM резервує більшість RAM під час старту. Активація важких демонів (`AVR`, `restjavad`, `AS3`) без запасу `provision` викликає OOM-завершення `restjavad`/`httpd` при живому TMM.',
        'Передумови та попередження про ризик: зміна `vlan cmp-hash` або `sys provision` перезапускає `tmm`! Ніколи не змінюйте ці параметри на активному вузлі без попереднього переведення трафіку на Standby (`tmsh run sys failover standby`).',
        'Детермінований відкат: збережіть UCS (`tmsh save sys ucs /var/local/ucs/pre-cmp-chg.ucs`), перевіряйте статус `CMP`, і при піку `TMM 0` після релізу iRule відʼєднайте модифікований iRule або поверніть `static::`.'
      ],
      cliTitles: [
        'Аудит статусу CMP, завантаження по ядрах TMM і виправлення iRule без деградації',
        'Перевірка памʼяті TMM проти Linux та порівняння таблиць маршрутизації'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `tmsh show ltm virtual` виводить `cmp-enabled yes` та `cmp-mode all-cpus`; `tmsh show sys tmm-info` показує рівномірне навантаження CPU між `tmm0..tmm7` у межах +/-10% без перевантаження лише `tmm0`.',
      comparisonTable: {
        title: 'Розподіл обовʼязків між мікроядром TMM і площиною Linux у BIG-IP',
        headers: ['Площина', 'Ключові процеси', 'Трафік / стан', 'Команда діагностики'],
        rows: [
          ['Dataplane (TMM)', '`tmm0..tmmN`', 'VIP, SNAT, Self-IP, форвардинг LTM/ASM/APM, TCP/TLS проксі', '`tmsh show sys tmm-info`, `tmctl`'],
          ['Control Plane (Linux)', '`mcpd`, `httpd`, `restjavad`, `csyncd`', 'Порт Mgmt, GUI, iControl REST/AS3, ConfigSync HA, SNMP/SSH', '`bigstart status`, `/var/log/ltm`'],
          ['Disaggregator (DAG)', 'Апаратний комутатор/FPGA і драйвер `dag`', 'Детерміноване хешування потоків між ядрами TMM', '`tmsh list net vlan <v> cmp-hash`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Затримка Virtual Server різко зростає й губляться SYN після 1.2 Gbps, хоча загальний CPU у `top` лише 18%',
          causes: ['В iRule додали глобальну змінну `::` (`set ::debug 1`), через що `mcpd` перевів VIP у `cmp-enabled no` (лише `TMM 0`), завантаживши ядро 0 на 100%.'],
          resolution: ['Перевірте `tmsh show sys tmm-info` і `tmsh list ltm virtual <vs> cmp-enabled`.', 'Замініть `::` змінні на `static::` або `table` і перевірте відновлення `cmp-enabled yes`.']
        },
        {
          symptom: 'ICMP ping із Bash BIG-IP до члена пулу проходить, але монітор TMM позначає вузол Down',
          causes: ['Bash `ping` пішов через таблицю маршрутизації `mgmt` ядра Linux замість TMM Self-IP (`net route`), приховавши відсутній маршрут або тег VLAN у TMM.'],
          resolution: ['Тестуйте TMM через `ping -I <self_ip>` або `rdexec` і перевіряйте `tmsh show net arp` + `tmsh list net route`.']
        }
      ],
      interviewQA: [
        { q: 'Чому одна глобальна змінна `::var` в F5 iRule може обвалити пропускну здатність Virtual Server на 16-ядерному BIG-IP?', a: 'Змінні `::` не синхронізуються між окремими процесами TMM, тож BIG-IP автоматично вимикає CMP (`cmp-enabled no`) і привʼязує весь трафік VIP до одного `TMM 0`. Перехід на `static::` або `table` повертає масштабування на всі ядра.', difficulty: 'Principal' },
        { q: 'Як перевірити, чи маршрутизація `mgmt` відрізняється від dataplane-маршрутизації TMM під час збою доступності?', a: '`mgmt` використовує маршрути ядра Linux (`ip route`), а транзитний трафік — таблиці TMM (`tmsh list net route`). У Bash завжди тестуйте з `-I <self-ip>` (або `rdexec`) і звіряйте `tmsh show net arp`.', difficulty: 'Senior' },
        { q: 'Чому розбіжність `vlan cmp-hash` створює паразитне навантаження на CPU у багатоінтерфейсних топологіях?', a: 'DAG спрямовує клієнтську й серверну гілки за `cmp-hash`. Якщо зворотні пакети пулу хешуються на інший TMM, той змушений проксувати їх внутрішньо до TMM-власника сесії.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика деградації CMP та порівняння маршрутів TMM і Mgmt',
        objectives: ['Спостерігати зміну `cmp-enabled` із `yes` на `no` через `::` змінну.', 'Порівняти таблиці `net route` і `sys management-route`.'],
        steps: ['Додайте тестовий iRule з `set ::hit_test 1` на лабораторний VIP та перевірте `tmsh show ltm virtual <vs> field-fmt | grep cmp`.', 'Переконайтеся у `cmp-enabled no` і навантаженні виключно на `tmm0`.', 'Перепишіть на `table incr -subtable hits [IP::client_addr]` і підтвердьте повернення `cmp-enabled yes`.']
      }
    },
    {
      title: 'F5 TMOS Control vs TMM Data Plane, hashowanie CMP DAG i przypięcie do rdzeni',
      designBrief: 'Oddzielaj CPU płaszczyzny sterowania Linux od rdzeni TMM, eliminuj degradację do pojedynczego TMM powodowaną przez zmienne globalne iRules lub routing oraz sprawdzaj rozkład DAG przez tmctl.',
      overview: 'BIG-IP TMOS rozdziela urządzenie na dwa środowiska: płaszczyznę sterowania Linux (`mcpd`, SSH, `httpd`, `restjavad`) oraz mikrojądro czasu rzeczywistego **Traffic Management Microkernel (TMM)** w przestrzeni użytkownika, obsługujące bezpośrednio karty sieciowe. W trybie **Clustered Multiprocessing (CMP)** układ **Disaggregator (DAG)** rozkłada przepływy na wszystkie rdzenie CPU. Wystarczy jednak jedna stara zmienna globalna `::var` w iRule, aby cały Virtual Server spadł do pojedynczego `TMM 0`, wysycając jeden rdzeń przy bezczynnych pozostałych.',
      keyConcepts: [
        { term: 'User-Space TMM Dataplane vs Linux Control Plane', detail: 'TMM omija stos TCP/IP jądra Linux dla ruchu tranzytowego (`NIC DMA -> TMM`). Interfejs `mgmt` działa w tablicach Linuxa, a Self-IP i VIP-y w tablicach TMM (`net route`), więc zwykły `ping` z Bash może zmylić diagnostykę.' },
        { term: 'Clustered Multiprocessing (CMP) i tryby hashowania DAG', detail: 'Sprzętowy **DAG** kieruje przepływy na konkretny rdzeń TMM (`cmp-hash`). Strona kliencka i serwerowa muszą wracać do TEGO SAMEGO TMM, inaczej rośnie opóźnienie międzyrdzeniowego IPC.' },
        { term: 'Wyzwalacze degradacji CMP (`cmp-enabled no` i zmienne globalne)', detail: 'Odwołanie do zmiennej globalnej `::var` w iRule wyłącza CMP dla całego Virtual Servera — przypinając ruch do `TMM 0`. Stosuj `static::` dla stałych oraz `table`/podtablice dla stanu współdzielonego.' },
        { term: 'Telemetria i liczniki (`tmctl` i `sys tmm-info`)', detail: '`tmsh show sys tmm-info` prezentuje zużycie CPU, pamięć i połączenia per TMM; `tmctl` odczytuje bezpośrednio tablice pamięci dzielonej TMM z minimalnym narzutem.' }
      ],
      architectureDetails: [
        'Symetria hashowania `vlan cmp-hash`: gdy VLAN kliencki hashuje po `dst-ip`, a serwerowy po `src-ip`, ruch powrotny z puli trafia do innego TMM niż właściciel sesji, wymuszając wewnętrzne przekazywanie między rdzeniami.',
        'Podział pamięci Linux vs TMM: TMM rezerwuje większość RAM przy starcie. Włączanie ciężkich modułów (`AVR`, `restjavad`, `AS3`) bez marginesu `provision` wywołuje OOM kille na `restjavad`/`httpd` przy działającym TMM.',
        'Warunki wstępne i ostrzeżenie o ryzyku: zmiana `vlan cmp-hash` lub `sys provision` restartuje `tmm`! Nigdy nie wykonuj tego na aktywnym urządzeniu bez wcześniejszego przeniesienia ruchu na Standby (`tmsh run sys failover standby`).',
        'Deterministyczny rollback: zapisz UCS (`tmsh save sys ucs /var/local/ucs/pre-cmp-chg.ucs`), monitoruj flagę `CMP` i w razie skoku `TMM 0` po wdrożeniu iRule odepnij zmieniony iRule lub przywróć `static::`.'
      ],
      cliTitles: [
        'Audyt statusu CMP, obciążenia per TMM i refaktoryzacja iRule',
        'Inspekcja pamięci TMM vs Linux oraz rozdziału tablic routingu'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `tmsh show ltm virtual` zwraca `cmp-enabled yes` i `cmp-mode all-cpus`; `tmsh show sys tmm-info` wskazuje zrównoważone zużycie CPU między `tmm0..tmm7` w granicach +/-10% zamiast przypięcia `tmm0`.',
      comparisonTable: {
        title: 'Podział odpowiedzialności między mikrojądro TMM a host Linux w BIG-IP',
        headers: ['Płaszczyzna', 'Kluczowe procesy', 'Obsługiwany ruch / stan', 'Polecenie diagnostyczne'],
        rows: [
          ['Dataplane (TMM)', '`tmm0..tmmN`', 'VIP-y, SNAT, Self-IP, LTM/ASM/APM, proxy TCP/TLS', '`tmsh show sys tmm-info`, `tmctl`'],
          ['Control Plane (Linux)', '`mcpd`, `httpd`, `restjavad`, `csyncd`', 'Port Mgmt, GUI, iControl REST/AS3, HA ConfigSync, SNMP/SSH', '`bigstart status`, `/var/log/ltm`'],
          ['Disaggregator (DAG)', 'Przełącznik sprzętowy/FPGA i sterownik `dag`', 'Deterministyczne hashowanie przepływów na rdzenie TMM', '`tmsh list net vlan <v> cmp-hash`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Opóźnienie Virtual Servera gwałtownie rośnie i pojawiają się dropy SYN powyżej 1.2 Gbps mimo 18% CPU w `top`',
          causes: ['Dodano iRule ze zmienną globalną `::` (`set ::debug 1`), co zdegradowało VIP do `cmp-enabled no` (`TMM 0`), wysycając rdzeń 0 w 100%.'],
          resolution: ['Sprawdź `tmsh show sys tmm-info` oraz `tmsh list ltm virtual <vs> cmp-enabled`.', 'Zamień zmienne `::` na `static::` lub `table` i potwierdź powrót `cmp-enabled yes`.']
        },
        {
          symptom: 'ICMP ping z Bash BIG-IP do członka puli działa, ale monitor TMM oznacza węzeł jako Down',
          causes: ['`ping` z Bash wyszedł przez tablicę routingu `mgmt` jądra Linux zamiast Self-IP TMM (`net route`), maskując brak trasy TMM lub tagu VLAN.'],
          resolution: ['Testuj z TMM przez `ping -I <self_ip>` lub `rdexec` i weryfikuj `tmsh show net arp` + `tmsh list net route`.']
        }
      ],
      interviewQA: [
        { q: 'Dlaczego pojedyncza zmienna `::var` w F5 iRule potrafi załamać przepustowość Virtual Servera na 16-rdzeniowym BIG-IP?', a: 'Zmienne `::` nie są współdzielone między osobnymi procesami TMM, więc BIG-IP wyłącza CMP (`cmp-enabled no`) i zamyka cały VIP na jednym rdzeniu `TMM 0`. Przejście na `static::` lub `table` przywraca pełne skalowanie na wszystkie rdzenie.', difficulty: 'Principal' },
        { q: 'Jak sprawdzić, czy routing `mgmt` różni się od routingu dataplane TMM podczas awarii dostępności backendu?', a: '`mgmt` korzysta z tablicy jądra Linux (`ip route`), a ruch produkcyjny z tablic TMM (`tmsh list net route`). W Bash używaj `ping -I <self-ip>` (lub `rdexec`) oraz sprawdzaj `tmsh show net arp`.', difficulty: 'Senior' },
        { q: 'Dlaczego niespójny `vlan cmp-hash` podnosi zużycie CPU w wielo-VLAN-owych wdrożeniach BIG-IP?', a: 'DAG przypina obie strony połączenia przez `cmp-hash`. Gdy ruch powrotny trafia do innego TMM niż właściciel stanu TCP, TMM musi przerzucać pakiety wewnętrznym łączem IPC między rdzeniami.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnoza degradacji CMP oraz porównanie tras TMM i Mgmt',
        objectives: ['Zaobserwować przejście `cmp-enabled` z `yes` na `no` przez zmienną `::`.', 'Porównać tablice `net route` i `sys management-route`.'],
        steps: ['Dodaj iRule z `set ::hit_test 1` do labowego VIP i sprawdź `tmsh show ltm virtual <vs> field-fmt | grep cmp`.', 'Potwierdź `cmp-enabled no` i skok obciążenia na `tmm0`.', 'Przepisz na `table incr -subtable hits [IP::client_addr]` i potwierdź powrót `cmp-enabled yes`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. svc-f5-ha-dsc-traffic-groups
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-ha-dsc-traffic-groups',
    {
      title: 'F5 Device Service Clustering (DSC): Trust Domains, ConfigSync, Traffic Groups, Failover і захист від Split-Brain',
      designBrief: 'Проєктуйте кластери Active/Standby BIG-IP DSC із двома незалежними шляхами Unicast Failover, детермінованими Traffic Groups, HA Groups і контролем авторства ConfigSync.',
      overview: 'Висока доступність BIG-IP будується на **Device Service Clustering (DSC)**, що розділяє **ConfigSync (`csyncd`)**, **State Mirroring** і **Failover Heartbeats (`sod`)** на незалежні канали керування та групує плаваючі VIP/SNAT у **Traffic Groups**. Єдиний канал серцебиття або безконтрольний `auto-sync` провокують конфлікти ARP при split-brain або перезапис живої конфігурації.',
      keyConcepts: [
        { term: 'Домен довіри та типи `device-group` (`Sync-Failover` проти `Sync-Only`)', detail: 'Сертифікати `Root` автентифікують учасників на TCP `4353`/`443`. Група `Sync-Failover` синхронізує конфіг і керує перемиканням Active/Standby; `Sync-Only` поширює спільні політики WAF/DNS між різними кластерами.' },
        { term: 'Traffic Groups і плаваючі обʼєкти + MAC Masquerade', detail: '`traffic-group-local-only` тримає локальні Self-IP та `mgmt`. **`traffic-group-1`** несе плаваючі Self-IP, Virtual Addresses і SNAT-пули разом із **MAC Masquerade** для швидкого оновлення таблиць комутаторів через GARP.' },
        { term: 'Резервні шляхи Network Failover', detail: 'Network failover шле UDP `1026` через обрані Unicast Self-IP. Завжди задавайте ДВА незалежні шляхи (окремий HA Self-IP VLAN + транзитний Self-IP), щоб обрив одного лінку не викликав Active/Active split-brain!' },
        { term: 'HA Groups, VLAN Failsafe та безпечний Failover', detail: 'HA Groups підраховують бал здоровʼя LACP-транків і пулів; VLAN Failsafe перемикає вузол у разі повної тиші трафіку (`>= 10s`), а вимкнений `auto-failback` запобігає подвійному флапу.' }
      ],
      architectureDetails: [
        'Чому єдиний HA-лінк породжує Split-Brain: якщо впаде єдиний HA VLAN без резервного Unicast-шляху, обидва вузли перестають чути UDP `1026` й оголошують себе `Active` із дубльованим MAC/IP.',
        'Передумови та попередження про ризик: ніколи не запускайте `config-sync to-group` з неавторитетного вузла після асиметричних правок — спочатку перевірте `Timestamp` змін у `show cm sync-status`, бо старий Standby миттєво перезапише живі VIP!',
        'Унікальність MAC Masquerade: ніколи не ставте однаковий MAC Masquerade двом різним HA-кластерам в одному L2-домені.',
        'Детермінований відкат: зберігайте UCS на обох вузлах перед HA-правками, а при хибному подвійному `Active` негайно виконайте `tmsh run sys failover offline` на небажаному вузлі.'
      ],
      cliTitles: [
        'Налаштування Unicast Failover (2 шляхи), ConfigSync, Mirroring і MAC Masquerade',
        'Перевірка довіри DSC, стану Failover та володіння Traffic-Group'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `tmsh show cm sync-status` показує `In Sync`, `tmsh show cm traffic-group` підтверджує `traffic-group-1` у `active` на `bigip01` і `standby` на `bigip02` з двома робочими шляхами `unicast-address`.',
      comparisonTable: {
        title: 'Канали керування BIG-IP DSC і межі відмов',
        headers: ['Канал', 'Порт / Транспорт', 'Рекомендований інтерфейс', 'Наслідок збою при помилці дизайну'],
        rows: [
          ['Failover Heartbeat (`sod`)', 'UDP `1026`', 'Окремий HA Self-IP + транзитний Self-IP резерв', 'Втрата єдиного шляху спричиняє Split-Brain Active/Active'],
          ['ConfigSync (`csyncd`)', 'TCP `4353` / HTTPS', 'Окремий HA Self-IP (ніколи WAN)', 'Розсинхронізація або перезапис зі Standby'],
          ['State Mirroring', 'TCP `1028` / `1029`', 'Низьколатентний HA VLAN (`>=10G` при високому CPS)', 'Перевантаження CPU TMM або втрата дзеркалення'],
          ['Trust / CMI', 'TCP `4353` / `443`', 'Доступні Mgmt або HA Self-IP', 'Статус `Disconnected`; неможливий ConfigSync']
        ]
      },
      troubleshooting: [
        { symptom: 'Обидва вузли BIG-IP стали `Active` для `traffic-group-1` після робіт на ToR, спричиняючи обриви TLS', causes: ['Лише один HA VLAN передавав UDP `1026` і був тимчасово ізольований під час робіт на комутаторі.'], resolution: ['Негайно переведіть зайвий вузол у `tmsh run sys failover standby`, відновіть HA VLAN і додайте другий `unicast-address` через транзитний Self-IP.'] },
        { symptom: '`config-sync to-group` падає з `Device certificate expired` або `Changes Pending`', causes: ['Прострочений сертифікат довіри DSC, зсув NTP `> 5 хв` або одночасні локальні правки на обох вузлах.'], resolution: ['Звірте `ntpq -p` і `tmsh show sys crypto cert`, поновіть trust-домен та виконайте авторитетний sync після перевірки обʼєктів.'] }
      ],
      interviewQA: [
        { q: 'Чому в більшості промислових Active/Standby пар F5 варто вимикати `auto-failback` на `traffic-group-1`?', a: 'При вимкненому `auto-failback-enabled false` після аварії та переходу на Standby відновлений Перший вузол лишається у Standby без другого неконтрольованого GARP-перемикання до завершення розслідування.', difficulty: 'Senior' },
        { q: 'Який операційний ризик несе безумовний `auto-sync` у кластері BIG-IP без жорсткого контролю змін?', a: 'Випадкова незакінчена правка на Standby чи збій під час інциденту може автоматично синхронізуватися на Active й покласти продуктивні сервіси.', difficulty: 'Principal' },
        { q: 'Чому F5 рекомендує два незалежні `unicast-address` для Network Failover замість одного `mgmt`?', a: 'Порт `mgmt` привʼязаний до площини Linux і окремого OOB-комутатора; дублювання через виділений HA TMM Self-IP і транзитний Self-IP виключає split-brain при локальному обриві кабелю.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка двошляхового DSC Failover і захист ConfigSync',
        objectives: ['Перевірити два `unicast-address` та власника `traffic-group-1`.', 'Безпечно протестувати `run sys failover standby`.'],
        steps: ['Перевірте `tmsh show cm sync-status` і `tmsh show cm traffic-group`.', 'Вимкніть `auto-failback-enabled`, виконайте `tmsh run sys failover standby` на Active й підтвердьте відсутність автоповернення.', 'Прочитайте логи переходів `sod` у `/var/log/ltm`.']
      }
    },
    {
      title: 'F5 Device Service Clustering (DSC): Trust Domains, ConfigSync, Traffic Groups, Failover i ochrona przed Split-Brain',
      designBrief: 'Projektuj klastry Active/Standby BIG-IP DSC z dwoma niezależnymi ścieżkami Unicast Failover, deterministycznymi Traffic Groups, HA Groups i kontrolą kierunku ConfigSync.',
      overview: 'Wysoka dostępność BIG-IP opiera się na **Device Service Clustering (DSC)**, rozdzielającym **ConfigSync (`csyncd`)**, **State Mirroring** oraz **Failover Heartbeats (`sod`)** na osobne kanały i grupującym pływające VIP/SNAT w **Traffic Groups**. Pojedyncze łącze heartbeat lub niekontrolowany `auto-sync` prowadzą do split-brain ARP lub nadpisania aktywnej konfiguracji.',
      keyConcepts: [
        { term: 'Domena zaufania i typy `device-group` (`Sync-Failover` vs `Sync-Only`)', detail: 'Certyfikaty `Root` uwierzytelniają węzły na TCP `4353`/`443`. `Sync-Failover` replikuje konfigurację i koordynuje przełączenie Active/Standby; `Sync-Only` dystrybuuje wspólne polityki WAF/DNS między niezależnymi parami.' },
        { term: 'Traffic Groups, obiekty pływające i MAC Masquerade', detail: '`traffic-group-local-only` utrzymuje lokalne Self-IP oraz `mgmt`. **`traffic-group-1`** przechowuje pływające Self-IP, Virtual Addresses i pule SNAT wraz z **MAC Masquerade** przyspieszającym GARP.' },
        { term: 'Redundantne ścieżki Network Failover', detail: 'Network failover wysyła UDP `1026` przez wybrane Unicast Self-IP. Zawsze definiuj DWIE niezależne ścieżki (dedykowany HA Self-IP VLAN + tranzytowy Self-IP), by odłączenie jednego łącza nie wywołało split-brain!' },
        { term: 'HA Groups, VLAN Failsafe i bezpieczny Failover', detail: 'HA Groups wyliczają punktację zdrowia trunków LACP i pul; VLAN Failsafe przełącza węzeł przy pełnej ciszy na VLAN-ie (`>= 10s`), a wyłączony `auto-failback` chroni przed podwójnym przeskoku.' }
      ],
      architectureDetails: [
        'Dlaczego pojedyncze łącze HA powoduje Split-Brain: utrata jedynego HA VLAN bez ścieżki zapasowej pozbawia oba węzły UDP `1026` — oba ogłaszają się `Active` z kolizją MAC/IP.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie wywołuj `config-sync to-group` ze złego węzła po niesymetrycznych zmianach — zweryfikuj najpierw `Timestamp` w `show cm sync-status`, inaczej stary Standby nadpisze produkcyjny Active!',
        'Unikalność MAC Masquerade: nigdy nie przypisuj identycznego MAC Masquerade dwóm osobnym klastrom HA w tej samej domenie rozgłoszeniowej L2.',
        'Deterministyczny rollback: wykonaj lokalne UCS na obu węzłach przed zmianami HA, a przy niepożądanym podwójnym `Active` natychmiast uruchom `tmsh run sys failover offline` na nadmiarowym urządzeniu.'
      ],
      cliTitles: [
        'Konfiguracja 2-ścieżkowego Unicast Failover, ConfigSync, Mirroring i MAC Masquerade',
        'Inspekcja zaufania DSC, stanu Failover oraz własności Traffic-Group'
      ],
      expected: 'Simulated evidence (Przykładowy wynik bazowy): `tmsh show cm sync-status` zwraca `In Sync`, `tmsh show cm traffic-group` wykazuje `traffic-group-1` jako `active` na `bigip01` i `standby` na `bigip02` z dwiema aktywnymi ścieżkami `unicast-address`.',
      comparisonTable: {
        title: 'Kanały sterujące BIG-IP DSC i granice awarii',
        headers: ['Kanał', 'Port / Transport', 'Zalecany interfejs', 'Skutek błędnej konfiguracji'],
        rows: [
          ['Failover Heartbeat (`sod`)', 'UDP `1026`', 'Dedykowany HA Self-IP + zapasowy tranzytowy Self-IP', 'Utrata pojedynczej ścieżki wywołuje Split-Brain Active/Active'],
          ['ConfigSync (`csyncd`)', 'TCP `4353` / HTTPS', 'Dedykowany HA Self-IP (nigdy WAN)', 'Rozjazd konfiguracji lub nadpisanie ze Standby'],
          ['State Mirroring', 'TCP `1028` / `1029`', 'Niskoopóźnieniowy HA VLAN (`>=10G` przy dużym CPS)', 'Wysycenie CPU TMM lub utrata synchronizacji'],
          ['Trust / CMI', 'TCP `4353` / `443`', 'Osiągalne Mgmt lub HA Self-IP', 'Peer `Disconnected`; brak ConfigSync']
        ]
      },
      troubleshooting: [
        { symptom: 'Oba węzły BIG-IP zgłaszają `Active` dla `traffic-group-1` po pracach na przełączniku ToR', causes: ['Tylko jeden HA VLAN przenosił pakiety UDP `1026` i został wyłączony podczas konserwacji.'], resolution: ['Uruchom `tmsh run sys failover standby` na nadmiarowym węźle, przywróć HA VLAN i dodaj drugi `unicast-address` przez tranzytowy Self-IP.'] },
        { symptom: '`config-sync to-group` zgłasza błąd `Device certificate expired` lub `Changes Pending`', causes: ['Wygasł certyfikat zaufania DSC, rozjechał się czas NTP `> 5 min` albo zmodyfikowano oba urządzenia osobno.'], resolution: ['Sprawdź `ntpq -p` i `tmsh show sys crypto cert`, odnów zaufanie DSC i wykonaj autorytatywną synchronizację.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego w większości wdrożeń Active/Standby F5 należy wyłączyć `auto-failback` na `traffic-group-1`?', a: 'Przy `auto-failback-enabled false` po przełączeniu na Standby zregenerowany węzeł główny pozostaje w Standby, unikając drugiego nieplanowanego przełączenia GARP przed wyjaśnieniem przyczyny awarii.', difficulty: 'Senior' },
        { q: 'Jakie ryzyko operacyjne niesie `auto-sync` bez ścisłego zarządzania zmianą?', a: 'Przypadkowa edycja na Standby lub niepełna zmiana w trakcie awarii może natychmiast nadpisać produkcyjny węzeł Active.', difficulty: 'Principal' },
        { q: 'Dlaczego F5 zaleca co najmniej dwa wpisy `unicast-address` dla Network Failover zamiast samego portu `mgmt`?', a: 'Port `mgmt` należy do warstwy Linux i osobnego przełącznika OOB; para HA Self-IP VLAN + tranzytowy Self-IP TMM eliminuje split-brain przy awarii pojedynczego kabla.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja 2-ścieżkowego DSC Failover i ochrona ConfigSync',
        objectives: ['Zweryfikować dwa adresy `unicast-address` i własność `traffic-group-1`.', 'Bezpiecznie przetestować `run sys failover standby`.'],
        steps: ['Sprawdź `tmsh show cm sync-status` i `tmsh show cm traffic-group`.', 'Wyłącz `auto-failback-enabled`, wywołaj `tmsh run sys failover standby` na Active i potwierdź brak samoczynnego powrotu.', 'Przejrzyj komunikaty `sod` w `/var/log/ltm`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. svc-f5-asm-awaf-bot-mitigation
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-asm-awaf-bot-mitigation',
    {
      title: 'Архітектура F5 Advanced WAF (ASM): Staging проти Blocking, навчання сутностей, DoS та точкові винятки',
      designBrief: 'Безпечно експлуатуйте F5 Advanced WAF (bd/asm) через переходи Transparent -> Blocking, вікна Staging, набори сигнатур, захист від L7-ботів та вузькі винятки за параметрами.',
      overview: '**F5 Advanced WAF (ASM)** працює через окремий демон інспекції **`bd`**, що обмінюється HTTP-буферами з `tmm` через IPC і перевіряє RFC HTTP, параметри, файли, сигнатури атак та L7 DoS. Миттєве увімкнення Blocking без **Staging** і JSON-профілів ламає легітимні SAML і REST API (`Support ID`).',
      keyConcepts: [
        { term: 'Режим `Transparent` проти `Blocking` і Signature Staging', detail: '`Transparent` лише логує порушення з **Support ID**. Навіть у `Blocking` нові сигнатури лишаються в **Staging** (наприклад, 7 днів), виявляючи хибні спрацювання без дропів клієнтів.' },
        { term: 'Конвеєр `tmm -> bd` і споживання памʼяті', detail: '`tmm` термінує L4/TLS і передає HTTP демону **`bd`**. Завантаження великих файлів без виключення навантажує буфери `bd`.' },
        { term: 'Точковий тюнінг хибних спрацювань', detail: 'Ніколи не вимикайте сигнатуру SQLi/XSS глобально через одне поле! Вимикайте конкретний ID сигнатури виключно для проблемного **Parameter** (`SAMLResponse`) або **URL**.' },
        { term: 'Поведінковий L7 DoS і Bot Defense', detail: 'Відрізняє мережеві L3/L4-флуди від важких L7-запитів (`/search`), обмежуючи ботів за TLS/IP-відбитками та JS-челенджами.' }
      ],
      architectureDetails: [
        'Профілі JSON/OpenAPI: стандартний HTML-парсер сприймає JSON-лапки чи SQL-слова за атаку; підключайте JSON Content Profile або OpenAPI-схему на API-шляхи.',
        'Передумови та попередження про ризик: не перемикайте політику з `Transparent` у `Blocking` до розбору черги `Staging Ready` та перевірки `Sync-Only`/`Sync-Failover` політик ASM у кластері.',
        'Механізм обходу при аварії `bd`: за стандартних налаштувань fail-open перезапуск `bd` тимчасово пропускає трафік для збереження доступності — відстежуйте `/var/log/asm`.',
        'Детермінований відкат: експортуйте XML/JSON-знімок політики перед оновленням сигнатур; при масових блоках `Support ID` миттєво повертайте `enforcement-mode transparent` + `publish asm policy`.'
      ],
      cliTitles: [
        'Перевірка стану ASM/`bd`, логів порушень та екстрений відкат у Transparent',
        'Експорт базового знімка політики ASM та перевірка привʼязки до VIP'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `bigstart status asm bd` показує `run`, нові сигнатури проходять Staging у `Transparent`, а точковий виняток для `SAMLResponse` прибирає хибні блоки зі збереженням глобального захисту.',
      comparisonTable: {
        title: 'Компроміси методів усунення хибних спрацювань F5 AWAF',
        headers: ['Обсяг винятку', 'Вплив на безпеку', 'Зусилля', 'Рекомендований сценарій'],
        rows: [
          ['Глобальне вимкнення сигнатури', 'Високий ризик — осліплює WAF скрізь', 'Мінімальні', 'Уникати, окрім підтверджених багів сигнатури'],
          ['Виняток на рівні URL', 'Середній — знімає правило для всіх полів шляху', 'Низькі', 'Застаріла адмін-форма з сирим HTML'],
          ['Override на Parameter + Signature', 'Низький — вимикає правило лише на 1 полі (`SAMLResponse`)', 'Помірні', 'Стандарт для SSO-токенів і пошукових полів'],
          ['Імпорт OpenAPI / JSON Schema', 'Оптимальний — жорсткі типи на REST API', 'Вищий старт', 'Мікросервіси та мобільні API-шлюзи']
        ]
      },
      troubleshooting: [
        { symptom: 'Користувачі бачать блок `Support ID` одразу після редіректу SAML SSO', causes: ['Параметр `SAMLResponse` містить Base64/XML-символи, що збіглися із сигнатурою XSS/CMDi.'], resolution: ['Знайдіть точний параметр і Signature ID у логах за `Support ID` та додайте точковий виняток саме для `SAMLResponse`.'] },
        { symptom: 'Завантаження 50 MB CSV завершується `HTTP 502`, тоді як малі запити працюють', causes: ['Перевищено `Maximum Request Length` або `long_request_buffer_size` в `bd`.'], resolution: ['Перевірте `/var/log/asm` і вимкніть ASM лише для перевіреного автентифікованого `/upload` через Local Traffic Policy.'] }
      ],
      interviewQA: [
        { q: 'Чому не можна глобально вимикати Attack Signature в F5 AWAF для усунення єдиного хибного блоку?', a: 'Це відкриває весь сайт для реальних експлоїтів; точковий виняток за `Support ID` на рівні конкретного параметра зберігає захист усіх інших форм.', difficulty: 'Senior' },
        { q: 'Поясніть взаємодію `tmm` і `bd` у BIG-IP AWAF та поведінку при краху `bd`.', a: '`tmm` термінує TCP/TLS і передає HTTP-потоки через IPC демону `bd`; при збої `bd` fail-open змінні тимчасово пропускають трафік без краху сервісу, поки `bd` перезапускається.', difficulty: 'Principal' },
        { q: 'Як Staging сигнатур захищає продакшн під час оновлень баз загроз?', a: 'Нові сигнатури працюють у режимі спостереження заданий термін (наприклад, 7 днів), накопичуючи логи порушень без блокування користувачів до переведення в Enforce.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Точковий виняток за Support ID проти глобального вимкнення',
        objectives: ['Знайти параметр і Signature ID за `Support ID`.', 'Налаштувати виняток виключно для одного параметра.'],
        steps: ['Надішліть тестовий POST `SAMLResponse=PD94bWw+PHNjcmlwdD4=` у режимі `Transparent`.', 'Зніміть `Support ID` та визначте Signature ID.', 'Вимкніть сигнатуру суворо для `SAMLResponse`, увімкніть `Blocking` і перевірте, що інші поля все ще блокують `<script>`.']
      }
    },
    {
      title: 'Architektura F5 Advanced WAF (ASM): Staging vs Blocking, uczenie encji, DoS i wyjątki punktowe',
      designBrief: 'Bezpiecznie utrzymuj F5 Advanced WAF (bd/asm) dzięki przejściom Transparent -> Blocking, oknom Staging, zestawom sygnatur, profilom Bot Defense i precyzyjnym wyjątkom na parametrach.',
      overview: '**F5 Advanced WAF (ASM)** wykorzystuje osobny demon inspekcji **`bd`** komunikujący się z `tmm` przez IPC. Włączenie trybu Blocking bez **Staging** i profili JSON błyskawicznie blokuje ruch SAML SSO oraz REST API (`Support ID`).',
      keyConcepts: [
        { term: 'Tryb `Transparent` vs `Blocking` oraz Signature Staging', detail: '`Transparent` loguje naruszenia z **Support ID** bez blokowania. Nawet w `Blocking` nowe sygnatury pozostają w **Staging** (np. 7 dni), ujawniając fałszywe alarmy przed egzekwowaniem.' },
        { term: 'Potok `tmm -> bd` i zużycie pamięci', detail: '`tmm` obsługuje L4/TLS i przekazuje HTTP do **`bd`**; duże uploady bez wykluczeń obciążają bufory `bd`.' },
        { term: 'Precyzyjne strojenie fałszywych alarmów', detail: 'Nigdy nie wyłączaj sygnatury globalnie z powodu jednego pola! Nadpisz ID sygnatury wyłącznie na konkretnym **Parametrze** (`SAMLResponse`) lub **URL**.' },
        { term: 'Behawioralny DoS L7 i Bot Defense', detail: 'Oddziela wolumetryczne ataki L3/L4 od kosztownych zapytań L7 (`/search`), limitując boty po odcisku TLS/IP i wyzwaniach JS.' }
      ],
      architectureDetails: [
        'Profile JSON / OpenAPI: domyślny parser HTML traktuje cudzysłowy JSON jako atak; podepnij profil JSON lub schemat OpenAPI pod endpointy API.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie przełączaj polityki na `Blocking` przed przeglądem kolejki `Staging Ready` i weryfikacją synchronizacji ASM między peerami HA.',
        'Mechanizm bypass przy awarii `bd`: w trybie fail-open restart `bd` tymczasowo przepuszcza ruch dla zachowania ciągłości — monitoruj `/var/log/asm`.',
        'Deterministyczny rollback: wyeksportuj XML/JSON przed aktualizacją sygnatur; przy masowych blokadach `Support ID` natychmiast wróć do `enforcement-mode transparent` + `publish asm policy`.'
      ],
      cliTitles: [
        'Kontrola demonów ASM/`bd`, logów naruszeń i awaryjny powrót do Transparent',
        'Eksport migawki bazowej ASM oraz audyt podpięcia pod VIP'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `bigstart status asm bd` wykazuje `run`, nowe sygnatury zbierają metryki w Staging w trybie `Transparent`, a wyjątek na `SAMLResponse` usuwa fałszywe blokady przy zachowanej ochronie reszty aplikacji.',
      comparisonTable: {
        title: 'Kompromisy metod usuwania fałszywych alarmów w F5 AWAF',
        headers: ['Zakres wyjątku', 'Wpływ na bezpieczeństwo', 'Nakład pracy', 'Zalecane użycie'],
        rows: [
          ['Globalne wyłączenie sygnatury', 'Wysokie ryzyko — wyłącza ochronę w całej aplikacji', 'Minimalny', 'Unikać poza potwierdzonym błędem sygnatury'],
          ['Wyjątek na poziomie URL', 'Średni — wyłącza regułę dla wszystkich pól ścieżki', 'Niski', 'Starsze formularze CMS przesyłające surowy HTML'],
          ['Nadpisanie Parameter + Signature', 'Niski — wyłącza regułę wyłącznie na 1 polu (`SAMLResponse`)', 'Umiarkowany', 'Standard korporacyjny dla tokenów SSO i pól wyszukiwania'],
          ['Import OpenAPI / JSON Schema', 'Optymalny — ścisła walidacja typów w REST API', 'Wyższy start', 'Nowoczesne mikroserwisy i bramki API']
        ]
      },
      troubleshooting: [
        { symptom: 'Użytkownicy trafiają na blokadę `Support ID` zaraz po przekierowaniu SAML SSO', causes: ['Parametr `SAMLResponse` zawiera znaki Base64/XML pasujące do sygnatury XSS/CMDi.'], resolution: ['Odszukaj parametr i ID sygnatury po `Support ID` i wyłącz ją wyłącznie na parametrze `SAMLResponse`.'] },
        { symptom: 'Wysyłanie pliku CSV 50 MB zwraca `HTTP 502`, gdy krótkie żądania przechodzą poprawnie', causes: ['Przekroczono `Maximum Request Length` lub bufor `long_request_buffer_size` w `bd`.'], resolution: ['Sprawdź `/var/log/asm` i wyłącz ASM wyłącznie dla autoryzowanej ścieżki `/upload` przez Local Traffic Policy.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego nie wolno wyłączać Attack Signature globalnie w F5 AWAF przy pojedynczym fałszywym alarmie?', a: 'Globalne wyłączenie odsłania wszystkie pozostałe formularze i parametry w aplikacji; punktowy wyjątek na podstawie `Support ID` chroni resztę ruchu.', difficulty: 'Senior' },
        { q: 'Wyjaśnij architekturę `tmm` vs `bd` w BIG-IP AWAF oraz skutek awarii procesu `bd`.', a: '`tmm` terminuje TCP/TLS i przekazuje strumienie HTTP przez IPC do `bd`; przy awarii `bd` tryb fail-open chwilowo przepuszcza ruch do czasu restartu demona.', difficulty: 'Principal' },
        { q: 'Jak Signature Staging chroni produkcję podczas aktualizacji bazy zagrożeń?', a: 'Nowe reguły startują w trybie obserwacji (np. 7 dni), generując logi bez blokowania użytkowników, co daje czas na wyjątki przed przejściem na Enforce.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Punktowy wyjątek według Support ID vs wyłączenie globalne',
        objectives: ['Odnaleźć parametr i ID sygnatury po `Support ID`.', 'Zastosować wyjątek zawężony wyłącznie do jednego parametru.'],
        steps: ['Wyślij testowy POST `SAMLResponse=PD94bWw+PHNjcmlwdD4=` w trybie `Transparent`.', 'Odczytaj `Support ID` i ID sygnatury.', 'Wyłącz sygnaturę tylko dla `SAMLResponse`, włącz `Blocking` i potwierdź, że inne pola nadal blokują `<script>`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. svc-f5-apm-saml-oauth-sso
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-apm-saml-oauth-sso',
    {
      title: 'Архітектура F5 BIG-IP APM: VPE Per-Session/Per-Request політики, SAML 2.0/OIDC і вичерпання ліцензій CCU',
      designBrief: 'Налаштовуйте федерацію SAML 2.0 та OIDC у Visual Policy Editor (VPE), розмежовуйте Per-Session та Per-Request перевірки і запобігайте циклам cookie MRHSession та вичерпанню сесійних ліцензій.',
      overview: '**BIG-IP Access Policy Manager (APM)** працює як ідентифікаційний проксі для SAML 2.0, OAuth 2.0/OIDC JWT, Kerberos Constrained Delegation (KCD) та Edge Client VPN. Розуміння таблиці сесій **`apmd`/`tmm`**, життєвого циклу **`MRHSession`** і лімітів **Access vs CCU** рятує корпоративний SSO від ранкового паралічу.',
      keyConcepts: [
        { term: 'VPE: Per-Session проти Per-Request Policy', detail: 'Per-Session запускається один раз на `/my.policy` і створює cookie `MRHSession`. Per-Request перевіряє кожен HTTP-запит усередині активної сесії (step-up MFA на `/admin`, RBAC API).' },
        { term: 'SAML 2.0 SP -> IdP і зсув часу', detail: 'IdP надсилає підписаний XML `SAMLResponse` на `/saml/sp/profile/post/acs`; APM перевіряє підпис, `Audience` і часові вікна `NotBefore`/`NotOnOrAfter`.' },
        { term: 'Ліцензії Access Sessions проти CCU', detail: 'Кожен клієнт без cookie на `/my.policy` миттєво споживає **Access Session** (навіть бот чи моніторинг без логіну!). Без обходу `/healthz` через `ACCESS::disable` синтетика здатна вичерпати пул сесій!' },
        { term: 'SSO-трансляція SAML/OIDC -> Kerberos (KCD)', detail: 'APM приймає зовнішній FIDO2/SAML токен і прозоро випускає внутрішній Kerberos-квиток для застарілих додатків без публікації AD у DMZ.' }
      ],
      architectureDetails: [
        'Чому проби здоровʼя вичерпують ліцензії APM: кожен GET без cookie створює `In-Progress` сесію на 300с; закривайте `/healthz` через `ACCESS::disable`.',
        'Передумови та попередження про ризик: під час ротації сертифіката IdP тримайте старий і новий сертифікати одночасно; розбіжність NTP `> 60с` між вузлами HA та Entra/Okta зриває SAML `NotBefore` після failover!',
        'Область cookie `SSO Domains`: помилки атрибута домену cookie між `app1` і `app2` викликають нескінченний редірект `/my.policy` <-> IdP.',
        'Детермінований відкат: експортуйте Access Profile / UCS перед змінами VPE; у разі збою SAML поверніть попередній Access Profile на Virtual Server.'
      ],
      cliTitles: [
        'Аудит ліцензій APM, змінних `sessiondump` та діагностика SAML',
        'iRule обходу виділення сесій APM для синтетичних проб `/healthz`'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `tmsh show apm license` тримає активні сесії `< 70%` ліміту, `ntpq -p` показує `< 10ms` зсуву, а `sessiondump` фіксує заповнений `session.saml.last.nameID` без редірект-петель.',
      comparisonTable: {
        title: 'Порівняння моделей політик F5 APM',
        headers: ['Шаблон', 'Коли виконується', 'Споживання стану', 'Типове застосування'],
        rows: [
          ['Per-Session Policy (VPE)', 'Одноразово при вході без сесії', 'Виділяє сесію APM у TMM (`MRHSession`)', 'SAML/OIDC вхід, мапінг груп AD, Endpoint Check, VPN'],
          ['Per-Request Policy', 'Кожен HTTP-запит в активній сесії', 'Нуль нових Access Session', 'Step-up MFA на `/wire-transfer`, RBAC шляхів API'],
          ['OAuth / OIDC Resource Server', 'На кожен API bearer-токен (з кешем)', 'Мінімальний кеш JWT у TMM', 'Валідація JWT-підписів Entra/Okta перед REST/gRPC API']
        ]
      },
      troubleshooting: [
        { symptom: 'Нескінченні редіректи або `Access Policy Evaluation is already in progress` при вході через Entra ID', causes: ['Зсув NTP, застарілий сертифікат підпису IdP або втрата cookie `MRHSession` проміжним CDN.'], resolution: ['Перевірте `/var/log/apm` (`grep SAML`), `ntpq -p` та збереження `Set-Cookie: MRHSession`.'] },
        { symptom: 'Вранці зʼявляється `Maximum number of concurrent access sessions reached`', causes: ['Зовнішні боти/монітори без cookies наплодили тисячі завислих `In-Progress` сесій.'], resolution: ['Перевірте `tmsh show apm license` і виключіть `/healthz` та статичні активи через `ACCESS::disable`.'] }
      ],
      interviewQA: [
        { q: 'Чому синтетичні перевірки `/healthz` здатні заблокувати вхід усіх співробітників через F5 APM?', a: 'Кожен HTTP GET без cookie `MRHSession` запускає VPE і резервує Access Session (`In-Progress` на 300 с). Тисячі проб швидко вичерпують ліміт ліцензій, якщо `/healthz` не виключено через `ACCESS::disable`.', difficulty: 'Principal' },
        { q: 'Коли доцільно обрати APM Per-Request Policy замість розширення Per-Session VPE?', a: 'Коли треба динамічно вимагати Step-Up MFA чи перевіряти права на окремі URL/API вже після початкового входу користувача.', difficulty: 'Senior' },
        { q: 'Назвіть 3 головні причини збою SAML 2.0 одразу після HA-перемикання BIG-IP на другий вузол.', a: '(1) Розбіжність NTP-годинника на Unit 2, (2) несинхронізований сертифікат IdP або SP-ключ, (3) відсутність вихідного маршруту/DNS на Unit 2 для CRL/OCSP чи JWKS.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика SAML-перевірок і захист ліцензій APM від проб',
        objectives: ['Відстежити ріст `In-Progress` сесій у `tmsh show apm license`.', 'Ізолювати `/healthz` через `ACCESS::disable`.'],
        steps: ['Виконайте 20 `curl -I` без cookies та зафіксуйте приріст активних сесій.', 'Підключіть iRule з `ACCESS::disable` для `/healthz` і підтвердьте `0` нових сесій на моніторинг.', 'Огляньте атрибути SAML у `sessiondump -allkeys`.']
      }
    },
    {
      title: 'Architektura F5 BIG-IP APM: polityki Per-Session/Per-Request w VPE, federacja SAML 2.0/OIDC i wyczerpanie sesji CCU',
      designBrief: 'Buduj przepływy SAML 2.0 i OIDC w Visual Policy Editor (VPE), rozdzielaj polityki Per-Session od Per-Request oraz eliminuj pętle cookie MRHSession i wyczerpanie licencji sesyjnych.',
      overview: '**BIG-IP Access Policy Manager (APM)** działa jako proxy tożsamościowe dla SAML 2.0, OAuth 2.0/OIDC JWT, Kerberos Constrained Delegation (KCD) i VPN Edge Client. Znajomość tabeli sesji **`apmd`/`tmm`**, cyklu cookie **`MRHSession`** oraz limitów **Access vs CCU** chroni logowanie firmowe przed porannymi blokadami.',
      keyConcepts: [
        { term: 'VPE: Polityka Per-Session vs Per-Request', detail: 'Per-Session wykonuje się raz na `/my.policy`, wystawiając cookie `MRHSession`. Per-Request ocenia każde kolejne żądanie HTTP (step-up MFA na `/admin`, RBAC dla API).' },
        { term: 'SAML 2.0 SP -> IdP i pułapki czasu', detail: 'IdP wysyła podpisany XML `SAMLResponse` na `/saml/sp/profile/post/acs`; APM weryfikuje podpis, `Audience` oraz okna czasu `NotBefore`/`NotOnOrAfter`.' },
        { term: 'Licencje Access Sessions vs CCU', detail: 'Każde żądanie bez cookie na `/my.policy` alokuje **Access Session** (nawet bez dokończenia logowania!). Bez obejścia `/healthz` przez `ACCESS::disable` sondy zdrowia potrafią wyczerpać pulę sesji.' },
        { term: 'Translacja SSO: SAML/OIDC -> Kerberos (KCD)', detail: 'APM weryfikuje zewnętrzny token SAML/FIDO2 i wstrzykuje wewnętrzny bilet Kerberos do starszych aplikacji bez wystawiania AD do strefy DMZ.' }
      ],
      architectureDetails: [
        'Dlaczego sondy zdrowia wyczerpują sesje APM: każdy bezstanowy GET bez cookie zakłada sesję `In-Progress` na 300s; wyłączaj APM na `/healthz` przez `ACCESS::disable`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przy rotacji certyfikatu IdP utrzymuj jednocześnie stary i nowy certyfikat w okresie przejściowym; rozjazd NTP `> 60s` między peerami HA a Entra/Okta psuje SAML `NotBefore` po failover!',
        'Zakres domen cookie (`SSO Domains`): błędny atrybut domeny cookie między `app1` i `app2` powoduje nieskończoną pętlę przekierowań `/my.policy` <-> IdP.',
        'Deterministyczny rollback: wyeksportuj Access Profile / UCS przed edycją VPE; w razie awarii SAML przywróć poprzedni Access Profile na Virtual Serverze.'
      ],
      cliTitles: [
        'Inspekcja licencji APM, zmiennych `sessiondump` i błędów SAML',
        'iRule omijający alokację sesji APM dla syntetycznych sond `/healthz`'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `tmsh show apm license` wykazuje zużycie `< 70%`, `ntpq -p` potwierdza offset `< 10ms`, a `sessiondump` zawiera `session.saml.last.nameID` bez pętli przekierowań.',
      comparisonTable: {
        title: 'Porównanie wzorców polityk F5 APM',
        headers: ['Wzorzec', 'Moment wykonania', 'Koszt stanu', 'Typowe zastosowanie'],
        rows: [
          ['Per-Session Policy (VPE)', 'Raz przy pierwszym dostępie bez sesji', 'Alokuje sesję TMM (`MRHSession`)', 'Logowanie SAML/OIDC, mapowanie grup AD, Endpoint Check, VPN'],
          ['Per-Request Policy', 'Na każde żądanie HTTP w sesji', 'Zero nowych Access Session', 'Step-up MFA na `/wire-transfer`, autoryzacja URL w API'],
          ['OAuth / OIDC Resource Server', 'Na token Bearer API (cache)', 'Minimalny cache JWT w TMM', 'Walidacja podpisu JWT z Entra/Okta przed API REST/gRPC']
        ]
      },
      troubleshooting: [
        { symptom: 'Pętle przekierowań lub `Access Policy Evaluation is already in progress` podczas logowania SAML', causes: ['Rozjazd czasu NTP, wygasły certyfikat podpisujący IdP lub wycięte cookie `MRHSession` przez CDN.'], resolution: ['Sprawdź `/var/log/apm` (`grep SAML`), `ntpq -p` i nagłówek `Set-Cookie: MRHSession`.'] },
        { symptom: 'Rano pojawia się `Maximum number of concurrent access sessions reached`', causes: ['Boty/sondy monitorujące bez cookie wygenerowały tysiące wiszących sesji `In-Progress`.'], resolution: ['Zweryfikuj `tmsh show apm license` i wyłącz APM na `/healthz` poprzez `ACCESS::disable`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego syntetyczne testy `/healthz` potrafią zablokować logowanie pracowników na F5 APM?', a: 'Każde żądanie GET bez ważnego cookie `MRHSession` wchodzi do VPE i rezerwuje Access Session (`In-Progress` na 300 s). Tysiące sond szybko wyczerpują limit licencji, dopóki `/healthz` nie zostanie wykluczone przez `ACCESS::disable`.', difficulty: 'Principal' },
        { q: 'Kiedy lepiej użyć APM Per-Request Policy zamiast rozbudowywania głównej polityki Per-Session?', a: 'Gdy trzeba wymuszać Step-Up MFA lub dynamiczną autoryzację dla konkretnych ścieżek URL/API już po nawiązaniu sesji użytkownika.', difficulty: 'Senior' },
        { q: 'Wymień 3 najczęstsze przyczyny awarii SAML 2.0 zaraz po przełączeniu HA BIG-IP na drugi węzeł.', a: '(1) Rozjazd czasu NTP na drugim węźle, (2) brak zsynchronizowanego certyfikatu IdP lub klucza SP, (3) brak ścieżki wyjściowej/DNS na drugim węźle dla CRL/OCSP lub JWKS.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnoza weryfikacji SAML i ochrona puli licencji APM',
        objectives: ['Zaobserwować przyrost sesji `In-Progress` w `tmsh show apm license`.', 'Wyizolować `/healthz` za pomocą `ACCESS::disable`.'],
        steps: ['Wywołaj 20 razy `curl -I` bez cookies i sprawdź wzrost licznika aktywnych sesji.', 'Podepnij iRule `ACCESS::disable` dla `/healthz` i potwierdź `0` nowych sesji od sond.', 'Sprawdź wyciągnięte atrybuty SAML w `sessiondump -allkeys`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. svc-f5-as3-do-declarative-cicd
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-as3-do-declarative-cicd',
    {
      title: 'F5 Automation Toolchain: декларативні AS3, DO, Telemetry Streaming (TS) та ідемпотентний GitOps',
      designBrief: 'Замініть імперативні tmsh-скрипти на декларативний F5 Toolchain (DO для платформи/HA, AS3 для ізольованих Tenant, TS для метрик) із безпечним по-тенантним розгортанням і відкатом.',
      overview: 'Імперативні SSH/`iControl REST` скрипти ламаються при повторах. **F5 Automation Toolchain** вирішує це через декларативний JSON: **DO (Declarative Onboarding)** задає базу пристрою і HA DSC, **AS3** атомарно керує L4–L7 VIP/пулами в ізольованих розділах **`Tenant`**, а **TS** експортує метрики й логи.',
      keyConcepts: [
        { term: 'Розмежування DO і AS3', detail: '**DO** керує Self-IP, VLAN, DNS, NTP і довірою DSC. **AS3** розгортає Virtual Servers, пули та профілі суворо в ізольованих **`Tenant`**-партиціях — ніколи не змішуйте ручний `/Common` з AS3-видаленнями!' },
        { term: 'По-тенантна ідемпотентність та атомарний відкат', detail: 'POST у `/mgmt/shared/appsvcs/declare/<Tenant>` розраховує дельту й відкочує всю транзакцію тенанта у разі помилки валідації чи відсутнього сертифіката.' },
        { term: 'Пастка посилань на `/Common`', detail: 'Посилайтеся на спільні сертифікати `/Common` через `{"bigip": "/Common/my_cert"}`, тримаючи сервіси в окремих тенантах `/Tenant_Payments`.' },
        { term: 'Telemetry Streaming (TS)', detail: 'Поєднує Pull-ендпоінти для Prometheus (`/metrics`) із високошвидкісним Push до Splunk HEC або OpenTelemetry.' }
      ],
      architectureDetails: [
        'Розмір памʼяті `restjavad`/`restnoded`: при 20+ тенантах збільшуйте `sys db provision.extramb` у вікні обслуговування проти таймаутів `HTTP 502`.',
        'Передумови та попередження про ризик: НІКОЛИ не робіть POST у кореневий `/mgmt/shared/appsvcs/declare` без усіх інших AS3-тенантів — AS3 миттєво ВИДАЛИТЬ пропущені тенанти! Завжди бийте у `/declare/<TenantName>`.',
        'Синхронізація HA: після успішного AS3-деплою на Active виконуйте детермінований ConfigSync на Standby.',
        'Детермінований відкат: просто зробіть POST попередньої перевіреної JSON-декларації з Git на `/mgmt/shared/appsvcs/declare/<TenantName>`.'
      ],
      cliTitles: [
        'Декларативна AS3-декларація тенанта (HTTPS VIP + Pool + Monitor)',
        'Перевірка версій AS3/DO, резервна вигрузка тенанта та контроль `restjavad`'
      ],
      expected: 'Simulated evidence (Приклад відповіді CI): `POST /mgmt/shared/appsvcs/declare/Tenant_Orders` повертає `200 OK` (`message: "success"`), атомарно створюючи обʼєкти лише у `/Tenant_Orders`.',
      comparisonTable: {
        title: 'Порівняння підходів автоматизації F5 BIG-IP',
        headers: ['Метод', 'Ідемпотентність', 'Деталізація відкату', 'Найкращий сценарій'],
        rows: [
          ['Сирий `tmsh` через SSH', 'Низька (імперативна)', 'Ручне `no` або UCS', 'Аварійна інтерактивна діагностика'],
          ['Імперативний iControl REST', 'Низька (GET->PATCH->POST)', 'Складна обробка винятків у Python', 'Разові запити стану/телеметрії'],
          ['Declarative Onboarding (DO)', 'Висока (база платформи)', 'Повторний POST старого DO JSON', 'Day-0/Day-1 VLAN, Self-IP, NTP, DSC HA'],
          ['AS3 (Per-Tenant Partition)', 'Висока (атомарна перевірка схеми)', 'Повторний POST старого Tenant JSON', 'CI/CD L4–L7 Virtual Servers, пули та WAF/SSL']
        ]
      },
      troubleshooting: [
        { symptom: 'Конвеєр CI/CD падає з `HTTP 502` або таймаутом `restjavad` під час AS3-деплою', causes: ['Недостатньо heap-памʼяті `provision.extramb` або синхронний POST великої конфігурації без `?async=true`.'], resolution: ['Перевірте `/var/log/restjavad.0.log`, збільште `provision.extramb`, використовуйте `?async=true` і по-тенантний `/declare/<Tenant>`.'] },
        { symptom: 'Деплой `Tenant_B` видалив віртуальні сервери `Tenant_A`', causes: ['POST надіслали в корінь `/declare` лише з `Tenant_B`, видаливши решту AS3-керованих тенантів!'], resolution: ['Негайно зробіть POST резервного JSON для `Tenant_A` і переведіть усі пайплайни строго на `/declare/<TenantName>`.'] }
      ],
      interviewQA: [
        { q: 'Чому CI/CD пайплайн ЗАВЖДИ має звертатися до `/mgmt/shared/appsvcs/declare/<Tenant>` замість кореневого `/declare`?', a: 'Кореневий `/declare` сприймає JSON як повний список усіх AS3-тенантів на пристрої та видаляє будь-який пропущений тенант; `/declare/<Tenant>` ізолює зміни й зменшує блокування `mcpd`.', difficulty: 'Principal' },
        { q: 'Що станеться, якщо AS3-декларація вказує на неіснуючий SSL-профіль `/Common/missing_cert`?', a: 'AS3 валідує схему й транзакцію `mcpd` атомарно: декларація відхиляється цілком (`422`), лишаючи попередній працюючий VIP тенанта без часткових пошкоджень.', difficulty: 'Senior' },
        { q: 'Як Declarative Onboarding (DO) і AS3 ділять зони відповідальності на HA-парі BIG-IP?', a: 'DO керує базою пристрою (інтерфейси, VLAN, Self-IP, маршрути, довіра DSC HA), тоді як AS3 керує прикладними L4–L7 сервісами всередині тенантних партицій.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Атомарний по-тенантний AS3-деплой і тест відкату',
        objectives: ['Перевірити атомарну відмову при посиланні на неіснуючий монітор.', 'Довести ізоляцію сусідніх тенантів.'],
        steps: ['Розгорніть `Tenant_Alpha` і `Tenant_Beta` окремими викликами `/declare/<Tenant>`.', 'Додайте помилковий `/Common/missing_mon` у `Tenant_Alpha.json`, зробіть POST і переконайтеся в збереженні обох тенантів.', 'Виправте монітор, виконайте деплой та відкотіться на коміт 1.']
      }
    },
    {
      title: 'F5 Automation Toolchain: deklaratywne AS3, DO, Telemetry Streaming (TS) i idempotentny GitOps',
      designBrief: 'Zastąp imperatywne skrypty tmsh przez deklaratywny F5 Toolchain (DO dla platformy/HA, AS3 dla izolowanych Tenantów, TS dla metryk) z bezpiecznym wdrożeniem per-tenant i rollbackiem.',
      overview: 'Imperatywne skrypty SSH/`iControl REST` zawodzą przy powtórzeniach. **F5 Automation Toolchain** opiera się na deklaratywnym JSON: **DO** konfiguruje bazę urządzenia i klaster DSC, **AS3** atomowo zarządza obiektami L4–L7 w izolowanych partycjach **`Tenant`**, a **TS** eksportuje telemetrię i logi.',
      keyConcepts: [
        { term: 'Podział ról między DO a AS3', detail: '**DO** zarządza VLAN-ami, Self-IP, DNS, NTP i zaufaniem DSC. **AS3** wdraża Virtual Servery, pule i profile wyłącznie w partycjach **`Tenant`** — nigdy nie mieszaj ręcznego `/Common` z usuwaniem AS3!' },
        { term: 'Idempotentność per-tenant i atomowy rollback', detail: 'POST na `/mgmt/shared/appsvcs/declare/<Tenant>` wylicza różnice i cofa całą transakcję tenanta w razie błędu walidacji czy brakującego certyfikatu.' },
        { term: 'Pułapka referencji do `/Common`', detail: 'Wskazuj wspólne certyfikaty z `/Common` przez `{"bigip": "/Common/my_cert"}`, utrzymując zasoby aplikacji wyłącznie w wydzielonych tenantach `/Tenant_Payments`.' },
        { term: 'Telemetry Streaming (TS)', detail: 'Łączy endpointy Pull dla Prometheusa (`/metrics`) z wydajnym Push do Splunk HEC lub OpenTelemetry.' }
      ],
      architectureDetails: [
        'Budżet pamięci `restjavad`/`restnoded`: przy ponad 20 tenantach zwiększ `sys db provision.extramb` w oknie serwisowym przeciw błędom `HTTP 502`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: NIGDY nie wysyłaj POST na główny `/mgmt/shared/appsvcs/declare` bez pozostałych tenantów AS3 — AS3 natychmiast USUNIE pominięte tenenty! Zawsze używaj `/declare/<TenantName>`.',
        'Synchronizacja HA: po wdrożeniu AS3 na Active wyzwól deterministyczny ConfigSync na Standby.',
        'Deterministyczny rollback: wyślij ponownie poprzedni zweryfikowany plik JSON z Gita na `/mgmt/shared/appsvcs/declare/<TenantName>`.'
      ],
      cliTitles: [
        'Deklaratywna definicja tenanta AS3 (HTTPS VIP + Pool + Monitor)',
        'Sprawdzenie wersji AS3/DO, eksport zapasowy tenanta i kontrola `restjavad`'
      ],
      expected: 'Simulated evidence (Przykładowa odpowiedź CI): `POST /mgmt/shared/appsvcs/declare/Tenant_Orders` zwraca `200 OK` (`message: "success"`), atomowo tworząc obiekty wyłącznie w `/Tenant_Orders`.',
      comparisonTable: {
        title: 'Porównanie metod automatyzacji F5 BIG-IP',
        headers: ['Metoda', 'Idempotentność', 'Szczegółowość rollbacku', 'Najlepsze dopasowanie'],
        rows: [
          ['Surowe `tmsh` przez SSH', 'Niska (imperatywna)', 'Ręczne `no` lub pełne UCS', 'Wyłącznie awaryjna diagnostyka interaktywna'],
          ['Imperatywne iControl REST', 'Niska (GET->PATCH->POST)', 'Złożona obsługa błędów w Pythonie', 'Jednorazowe odczyty stanu/telemetrii'],
          ['Declarative Onboarding (DO)', 'Wysoka (baza platformy)', 'Ponowny POST poprzedniego DO JSON', 'Day-0/Day-1 VLAN, Self-IP, NTP, DSC HA'],
          ['AS3 (Per-Tenant Partition)', 'Wysoka (atomowa walidacja)', 'Ponowny POST poprzedniego Tenant JSON', 'CI/CD L4–L7 Virtual Servery, pule oraz WAF/SSL']
        ]
      },
      troubleshooting: [
        { symptom: 'Pipeline CI/CD kończy się `HTTP 502` lub timeoutem `restjavad` przy wdrożeniu AS3', causes: ['Za mały heap `provision.extramb` albo synchroniczny POST dużej konfiguracji bez `?async=true`.'], resolution: ['Sprawdź `/var/log/restjavad.0.log`, podnieś `provision.extramb`, włącz `?async=true` i używaj `/declare/<Tenant>`.'] },
        { symptom: 'Wdrożenie `Tenant_B` usunęło produkcyjne VIP-y `Tenant_A`', causes: ['Wysłano POST na główny `/declare` tylko z `Tenant_B`, co skasowało pozostałe tenenty zarządzane przez AS3!'], resolution: ['Natychmiast wgraj kopię JSON dla `Tenant_A` i ogranicz wszystkie skrypty CI wyłącznie do `/declare/<TenantName>`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego potok CI/CD ZAWSZE powinien celować w `/mgmt/shared/appsvcs/declare/<Tenant>` zamiast głównego `/declare`?', a: 'Główny endpoint `/declare` traktuje JSON jako pełny stan wszystkich tenantów AS3 i kasuje pominięte; `/declare/<Tenant>` izoluje modyfikacje i skraca blokady `mcpd`.', difficulty: 'Principal' },
        { q: 'Co się stanie, gdy deklaracja AS3 odwoła się do nieistniejącego profilu SSL `/Common/missing_cert`?', a: 'AS3 waliduje schemat i transakcję `mcpd` atomowo: cała deklaracja zostaje odrzucona (`422`), pozostawiając dotychczasową konfigurację VIP bez uszczerbku.', difficulty: 'Senior' },
        { q: 'Jak Declarative Onboarding (DO) i AS3 dzielą odpowiedzialność w klastrze HA BIG-IP?', a: 'DO zarządza bazą urządzenia (interfejsy, VLAN, Self-IP, trasy, zaufanie DSC HA), natomiast AS3 zarządza obiektami aplikacyjnymi L4–L7 wewnątrz partycji tenantów.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Atomowe wdrożenie AS3 per-tenant i test wycofania',
        objectives: ['Potwierdzić atomowe odrzucenie przy błędnym monitorze.', 'Udowodnić izolację sąsiednich tenantów.'],
        steps: ['Wdróż `Tenant_Alpha` i `Tenant_Beta` osobnymi wywołaniami `/declare/<Tenant>`.', 'Wskaż nieistniejący `/Common/missing_mon` w `Tenant_Alpha.json`, wyślij POST i sprawdź nienaruszenie obu tenantów.', 'Napraw monitor, wdróż poprawnie i cofnij do commita 1.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. svc-f5-ltm-persistence-monitors-deep
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-ltm-persistence-monitors-deep',
    {
      title: 'F5 LTM Health Monitors (ECV/Inband/EAV), рушії Persistence (Cookie Encrypt/UIE) і компроміси Mirroring',
      designBrief: 'Прибирайте хибні падіння пулів через точні HTTP ECV Send/Receive/Reverse рядки, обирайте шифровані cookie замість памʼяттємісткого UIE і грамотно обмежуйте Connection/Persistence Mirroring.',
      overview: 'Стандартний `tcp`-монітор перевіряє лише відкритий порт, пускаючи клієнтів на HTTP 500 Maintenance. Натомість жорсткий **`HTTP/1.1` + `Connection: Close` ECV** з **`recv-disable`** гарантує чистий дренаж без ручних кліків, а відмова від надмірного `Connection Mirroring` на веб-VIP береже CPU TMM та HA-канал.',
      keyConcepts: [
        { term: 'ECV (`Send`/`Receive`/`Receive Disable`) проти `Inband` і `EAV`', detail: 'Завжди вказуйте `HTTP/1.1`, `Host:` і `Connection: Close\\r\\n\\r\\n` у `send`, плюс `recv-disable "MAINTENANCE"` для плавного виведення вузла. Уникайте `EAV` bash-скриптів при великій кількості пулів.' },
        { term: 'Правило `Timeout >= 3 * Interval + 1` та `service-down-action`', detail: 'Правило `3*interval+1` гасить одиночні втрати пакетів; ставте `service-down-action reset` або `reselect` замість стандартного `None`, щоб завислі сесії не лишалися на мертвому члені.' },
        { term: 'Безстановий Cookie Insert (Encrypted) проти табличних (`source_addr`, `UIE`)', detail: 'Шифрований Cookie Insert не витрачає RAM TMM, переживає HA failover без Mirroring і ховає внутрішні IP/порти серверів.' },
        { term: 'Connection Mirroring проти Persistence Mirroring', detail: 'НЕ вмикайте `Connection Mirroring` на короткоживучому HTTP/HTTPS-трафіку — це подвоює навантаження HA заради протоколів, що й так перепідключаються самі.' }
      ],
      architectureDetails: [
        'Чому HTTP/1.1-монітори падають без `Connection: Close`: бекенд тримає keepalive-сокет відкритим до повного таймауту `bigd`.',
        'Плавне обслуговування через `Receive Disable`: коли `/healthz` повертає `MAINTENANCE`, `bigd` припиняє нові підключення, даючи чинним завершитися.',
        'Передумови та попередження про ризик: не вмикайте Connection Mirroring на високо-CPS веб-VIP і перевіряйте збіг passphrase для Cookie Encryption в HA-парі.',
        'Детермінований відкат: тримайте базовий `tcp`/`https_443` монітор готовим для повернення, якщо надто вузький regex `recv` поклав увесь пул.'
      ],
      cliTitles: [
        'HTTP/1.1 ECV-монітор із `recv-disable`, шифрований Cookie та `service-down-action reselect`',
        'Перевірка станів пулу, таблиці persistence та навантаження Mirroring'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `tmsh show ltm pool members` показує `available`, повернення `MAINTENANCE` переводить вузол у `disabled (monitor)`, а заголовок `Set-Cookie` шифрує внутрішній IP.',
      comparisonTable: {
        title: 'Порівняння методів Persistence в F5 LTM',
        headers: ['Метод', 'Памʼять TMM', 'Переживає failover без Mirroring', 'Типовий нюанс'],
        rows: [
          ['Cookie Insert (Encrypted)', 'Нуль (безстановий)', 'Так (браузер повертає cookie)', 'Клієнти без підтримки cookies ігнорують його'],
          ['Source Address Affinity', 'Середня', 'Лише з Persistence Mirroring', 'Корпоративний NAT / CGNAT звалює тисячі клієнтів на 1 вузол'],
          ['Universal Persistence (`UIE`)', 'Висока', 'Лише з Persistence Mirroring', 'Потребує жорстких таймаутів проти переповнення RAM'],
          ['SSL Session ID', 'Середня', 'Обмежено при TLS 1.3 tickets', 'Застарів через ротацію session tickets TLS 1.3']
        ]
      },
      troubleshooting: [
        { symptom: 'Кастомний HTTP/1.1 монітор позначає живі бекенди Down кожні 16с', causes: ['Пропущено `Connection: Close\\r\\n\\r\\n` у рядку `send`, тож `bigd` чекає закриття keepalive-сокета до таймауту.'], resolution: ['Додайте `Connection: Close\\r\\n\\r\\n` і перевірте `timeout >= 3 * interval + 1`.'] },
        { symptom: 'Після падіння члена `10.20.30.11` активні клієнти все одно зависають на ньому', causes: ['На пулі лишився `Action On Service Down: None`.'], resolution: ['Перемкніть `service-down-action` на `reset` або `reselect`.'] }
      ],
      interviewQA: [
        { q: 'Чому F5 не радить вмикати `Connection Mirroring` на високонавантажених HTTPS веб-VIP?', a: 'Дзеркалювання кожної зміни стану TCP через HA-лінк перевантажує CPU TMM і мережу, тоді як браузери самі легко перепідключають короткі HTTPS-сесії після failover.', difficulty: 'Principal' },
        { q: 'Як відрізняється реакція пулу за `Action On Service Down: None`, `Reset` та `Reselect`?', a: '`None` лишає активні потоки зависати; `Reset` надсилає TCP `RST` клієнту для миттєвого перепідключення; `Reselect` перемикає наступні пакети на іншого члена (безпечно лише для безстанових/ідемпотентних потоків).', difficulty: 'Senior' },
        { q: 'Чому для BIG-IP HTTP Cookie Insert обовʼязково вмикати `Cookie Encryption`?', a: 'Незашифрована cookie прямо кодує внутрішній IP та порт бекенд-сервера в десятковому форматі, розкриваючи внутрішню адресацію зовнішнім клієнтам.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Баг keepalive у моніторі HTTP/1.1 та плавний дренаж `recv-disable`',
        objectives: ['Відтворити та виправити таймаут без `Connection: Close`.', 'Перевести вузол у дренаж через відповідь `MAINTENANCE`.'],
        steps: ['Створіть монітор HTTP/1.1 без `Connection: Close` на Nginx keepalive та зафіксуйте таймаут на 16с.', 'Додайте `Connection: Close\\r\\n\\r\\n` і `recv-disable "MAINTENANCE"`.', 'Змініть відповідь `/healthz` на `MAINTENANCE` і спостерігайте перехід вузла у drain.']
      }
    },
    {
      title: 'F5 LTM Health Monitors (ECV/Inband/EAV), silniki Persistence (Cookie Encrypt/UIE) i kompromisy Mirroring',
      designBrief: 'Eliminuj fałszywe alarmy pul dzięki precyzyjnym ciągom HTTP ECV Send/Receive/Reverse, wybieraj szyfrowane cookie zamiast ciężkiego UIE i rozsądnie ograniczaj Connection/Persistence Mirroring.',
      overview: 'Domyślny monitor `tcp` bada jedynie otwarty port, kierując klientów na błędy HTTP 500. Z kolei **`HTTP/1.1` + `Connection: Close` ECV** z **`recv-disable`** zapewnia bezuderzeniowe drenowanie bez ręcznego klikania, a unikanie zbędnego `Connection Mirroring` na VIP-ach webowych oszczędza CPU TMM oraz łącze HA.',
      keyConcepts: [
        { term: 'ECV (`Send`/`Receive`/`Receive Disable`) vs `Inband` i `EAV`', detail: 'Zawsze umieszczaj `HTTP/1.1`, `Host:` i `Connection: Close\\r\\n\\r\\n` w `send` oraz `recv-disable "MAINTENANCE"` do płynnego drenowania. Unikaj skryptów `EAV` w bashu w dużych pulach.' },
        { term: 'Zasada `Timeout >= 3 * Interval + 1` oraz `service-down-action`', detail: 'Reguła `3*interval+1` amortyzuje pojedyncze gubienie pakietów; ustaw `service-down-action reset` lub `reselect` zamiast domyślnego `None`, aby stare sesje nie wisiały na martwym serwerze.' },
        { term: 'Bezstanowy Cookie Insert (Encrypted) vs stanowy (`source_addr`, `UIE`)', detail: 'Szyfrowany Cookie Insert nie zużywa RAM-u TMM, przetrwa failover bez Mirroring i ukrywa wewnętrzne IP/porty.' },
        { term: 'Wpływ Connection Mirroring vs Persistence Mirroring', detail: 'NIE włączaj `Connection Mirroring` na krótkotrwałym ruchu HTTP/HTTPS — podwaja to narzut HA dla protokołów, które i tak odnawiają połączenia same.' }
      ],
      architectureDetails: [
        'Dlaczego monitory HTTP/1.1 wygasają bez `Connection: Close`: backend trzyma gniazdo keepalive otwarte aż do timeoutu `bigd`.',
        'Płynne drenowanie przez `Receive Disable`: gdy `/healthz` zwraca `MAINTENANCE`, `bigd` wstrzymuje nowe połączenia, pozwalając bieżącym dokończyć transakcje.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie włączaj Connection Mirroring na VIP-ach o wysokim CPS i pilnuj identycznego hasła Cookie Encryption w parze HA.',
        'Deterministyczny rollback: miej gotowy podstawowy monitor `tcp`/`https_443`, gdyby zbyt restrykcyjny regex `recv` odciął całą pulę.'
      ],
      cliTitles: [
        'Monitor HTTP/1.1 ECV z `recv-disable`, szyfrowany Cookie i `service-down-action reselect`',
        'Inspekcja stanu puli, wpisów persistence i narzutu Mirroring'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `tmsh show ltm pool members` pokazuje `available`, odpowiedź `MAINTENANCE` przełącza węzeł w `disabled (monitor)`, a `Set-Cookie` szyfruje wewnętrzne IP.',
      comparisonTable: {
        title: 'Porównanie metod Persistence w F5 LTM',
        headers: ['Metoda', 'Koszt pamięci TMM', 'Przetrwa failover bez Mirroring', 'Główne ograniczenie'],
        rows: [
          ['Cookie Insert (Encrypted)', 'Brak (bezstanowy)', 'Tak (przeglądarka zwraca cookie)', 'Klienci API bez obsługi cookie pomijają je'],
          ['Source Address Affinity', 'Średni', 'Tylko z Persistence Mirroring', 'Firmowy NAT / CGNAT kieruje tysiące klientów na 1 węzeł'],
          ['Universal Persistence (`UIE`)', 'Wysoki', 'Tylko z Persistence Mirroring', 'Wymaga ścisłych timeoutów przeciw przepełnieniu RAM'],
          ['SSL Session ID', 'Średni', 'Ograniczone przy TLS 1.3 tickets', 'Zastąpione przez rotację biletów sesji TLS 1.3']
        ]
      },
      troubleshooting: [
        { symptom: 'Własny monitor HTTP/1.1 oznacza zdrowe serwery jako Down dokładnie co 16s', causes: ['Brak `Connection: Close\\r\\n\\r\\n` w `send` powoduje czekanie `bigd` na zamknięcie keepalive do timeoutu.'], resolution: ['Dodaj `Connection: Close\\r\\n\\r\\n` i sprawdź `timeout >= 3 * interval + 1`.'] },
        { symptom: 'Po awarii członka `10.20.30.11` otwarte połączenia klientów wciąż wiszą zamiast przełączyć się na sprawne', causes: ['Pula używa domyślnego `Action On Service Down: None`.'], resolution: ['Ustaw `service-down-action reset` lub `reselect` na puli.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego F5 odradza włączanie `Connection Mirroring` na ruchliwych VIP-ach HTTPS?', a: 'Replikacja każdego stanu TCP przez łącze HA pochłania ogromne zasoby CPU TMM i pasma, podczas gdy przeglądarki automatycznie otwierają nowe sesje HTTPS po failoverze.', difficulty: 'Principal' },
        { q: 'Czym różni się `Action On Service Down: None` od `Reset` i `Reselect` przy awarii backendu?', a: '`None` zostawia otwarte sesje wiszące; `Reset` wysyła TCP `RST` do klienta w celu szybkiego odnowienia; `Reselect` kieruje kolejne pakiety do innego serwera (bezpieczne głównie dla bezstanowego UDP/stateless).', difficulty: 'Senior' },
        { q: 'Dlaczego w BIG-IP Cookie Insert trzeba włączać `Cookie Encryption`?', a: 'Nieszyfrowane ciasteczka wprost kodują wewnętrzny adres IP RFC 1918 i port TCP backendu w formacie dziesiętnym, ujawniając architekturę sieci.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Błąd keepalive w monitorze HTTP/1.1 i drenowanie `recv-disable`',
        objectives: ['Odtworzyć i naprawić timeout bez `Connection: Close`.', 'Zdrenuj serwer odpowiedzią `MAINTENANCE`.'],
        steps: ['Utwórz monitor HTTP/1.1 bez `Connection: Close` na Nginx keepalive i zaobserwuj timeout po 16s.', 'Dodaj `Connection: Close\\r\\n\\r\\n` oraz `recv-disable "MAINTENANCE"`.', 'Zmień `/healthz` na `MAINTENANCE` i sprawdź przejście węzła w tryb drain.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. svc-f5-http2-grpc-tcp-profiles
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-http2-grpc-tcp-profiles',
    {
      title: 'F5 BIG-IP HTTP/2 Full-Proxy vs MRF, мультиплексування gRPC, профілі `tcp-wan` vs `tcp-lan` та Reset Causes',
      designBrief: 'Налаштовуйте розділену буферизацію TCP (f5-tcp-wan на вході, f5-tcp-lan на виході), вмикайте наскрізний HTTP/2 для gRPC та уникайте зависання клієнтів при reset-on-timeout.',
      overview: 'Головна перевага full-proxy F5 BIG-IP — незалежна оптимізація втратної клієнтської **WAN-гілки (`f5-tcp-wan`)** та швидкої серверної **LAN-гілки (`f5-tcp-lan`)**. Для **HTTP/2** і особливо **gRPC** потрібне чітке розуміння ALPN `h2` та наскрізного фреймінгу на обох сторонах проксі.',
      keyConcepts: [
        { term: 'Розділена оптимізація TCP (`f5-tcp-wan` vs `f5-tcp-lan`)', detail: '`f5-tcp-wan` на стороні клієнта дає великі вікна, SACK і стійкість до втрат; `f5-tcp-lan` на сервері вимикає Nagle та миттєво вивантажує відповіді з бекенду в буфери TMM.' },
        { term: 'Профіль HTTP/2 та ALPN `h2`', detail: 'Дозволяє приймати `h2` від браузера й прозоро перетворювати в HTTP/1.1 для старих пулів, АБО тримати `h2` наскрізно.' },
        { term: 'Вимога наскрізного HTTP/2 для gRPC', detail: '**gRPC** вимагає бінарних фреймів та трейлерів `grpc-status`! Потрібен профіль HTTP/2 на ОБОХ сторонах (`clientside` + `serverside` з `activation-mode always` для `h2c` або ALPN).' },
        { term: 'Ризики `Proxy Buffer` та `Reset On Timeout`', detail: 'Вимкнений `reset-on-timeout` лишає зомбі-сокети в клієнтів та серверів після очищення неактивної сесії в TMM.' }
      ],
      architectureDetails: [
        'Чому клієнтський-лише HTTP/2 ламає gRPC: без серверного профілю `http2` BIG-IP переводить `h2` у `HTTP/1.1`, знищуючи трейлери `grpc-status`.',
        'Поєднання з `OneConnect`: HTTP/2 вже мультиплексує потоки в одному сокеті; не поєднуйте `OneConnect /0` із NTLM-автентифікацією на зʼєднання.',
        'Передумови та попередження про ризик: заміна профілів VIP впливає на нові сесії (або скидає потоки при зміні `http2`); завжди тестуйте на стейджингу.',
        'Детермінований відкат: збережіть базові профілі `tmsh list ltm virtual` / AS3 для повернення через `profiles replace-all-with`.'
      ],
      cliTitles: [
        'Розділені TCP-профілі WAN/LAN та наскрізний HTTP/2 для gRPC Virtual Server',
        'Перевірка потоків HTTP/2, ретрансмітів та статистики TCP-профілів'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `tmsh show ltm profile http2` показує активні мультиплексовані потоки без помилок фреймів, а `f5-tcp-wan` поглинає ретрансміти WAN без гальмування серверних потоків.',
      comparisonTable: {
        title: 'Топології HTTP/2 і gRPC на F5 BIG-IP LTM',
        headers: ['Режим', 'Клієнтська гілка', 'Серверна гілка', 'Компроміс / Умова'],
        rows: [
          ['Web Offload (h2 -> HTTP/1.1)', '`h2` (ALPN)', '`HTTP/1.1` (`OneConnect`)', 'Пришвидшує браузери для старих пулів HTTP/1.1'],
          ['Наскрізний gRPC (L7 Proxy)', '`h2` (ALPN)', '`h2` / `h2c` (`always`)', 'Обовʼязково для заголовків, трейлерів та L7-маршрутизації gRPC'],
          ['Чистий L4 TLS Passthrough', 'FastL4 / Performance L4', 'FastL4 (TLS напряму)', 'Найнижчий CPU, але нульова видимість HTTP/2']
        ]
      },
      troubleshooting: [
        { symptom: 'Клієнти gRPC отримують `UNIMPLEMENTED` або `RST_STREAM` за VIP BIG-IP', causes: ['Профіль `http2` налаштовано лише на `clientside` без `serverside`, що змусило знизити протокол до HTTP/1.1.'], resolution: ['Додайте обидва профілі `http2` (`clientside alpn` і `serverside always/alpn`) + `http`.'] },
        { symptom: 'Великі зовнішні завантаження надовго займають потоки IIS/Tomcat попри швидкий LAN', causes: ['Використано стандартний `tcp` або `f5-tcp-lan` замість розділеного `f5-tcp-wan` на вході.'], resolution: ['Розділіть `f5-tcp-wan` (`clientside`) та `f5-tcp-lan` (`serverside`).'] }
      ],
      interviewQA: [
        { q: 'Чому Virtual Server для gRPC із L7-інспекцією вимагає профілю HTTP/2 і на `clientside`, і на `serverside`?', a: 'Без серверного профілю `http2` BIG-IP перетворює потоки в `HTTP/1.1`, гублячи бінарний фреймінг і обовʼязкові HTTP/2 трейлери `grpc-status`.', difficulty: 'Principal' },
        { q: 'Як пара `f5-tcp-wan` + `f5-tcp-lan` зменшує вичерпання потоків на бекенд-серверах?', a: 'TMM швидко забирає всю відповідь сервера через `f5-tcp-lan` у памʼять BIG-IP, звільняючи потоки бекенду, а потім повільно віддає дані мобільному клієнту через `f5-tcp-wan`.', difficulty: 'Senior' },
        { q: 'Який ризик вимикання `reset-on-timeout` у TCP-профілі BIG-IP?', a: 'Коли сесія зникає з таблиці TMM по тайм-ауту без TCP `RST`, клієнт і сервер лишаються з завислими сокетами до системних тайм-аутів.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Розділені WAN/LAN буфери та наскрізний gRPC HTTP/2',
        objectives: ['Порівняти `f5-tcp-wan` і `f5-tcp-lan`.', 'Перевірити збереження трейлерів gRPC.'],
        steps: ['Виконайте `tmsh list ltm profile tcp f5-tcp-wan all-properties` і порівняйте з `f5-tcp-lan`.', 'Увімкніть `http2` з обох боків для gRPC і зніміть лічильники через `grpcurl`.', 'Тимчасово вимкніть серверний `http2` для спостереження відмови і поверніть назад.']
      }
    },
    {
      title: 'F5 BIG-IP HTTP/2 Full-Proxy vs MRF, multipleksowanie gRPC, profile `tcp-wan` vs `tcp-lan` i Reset Causes',
      designBrief: 'Optymalizuj buforowanie split-proxy TCP przez f5-tcp-wan po stronie klienta i f5-tcp-lan po stronie serwera, wdrażaj gRPC z pełnym HTTP/2 i unikaj zawieszonych gniazd przy reset-on-timeout.',
      overview: 'Kluczową zaletą architektury full-proxy BIG-IP jest niezależna optymalizacja stratnej strony **WAN klienta (`f5-tcp-wan`)** oraz szybkiej strony **LAN serwera (`f5-tcp-lan`)**. Obsługa **HTTP/2** i **gRPC** wymaga dodatkowo poprawnego ALPN `h2` oraz obustronnego profilowania HTTP/2.',
      keyConcepts: [
        { term: 'Optymalizacja split TCP (`f5-tcp-wan` vs `f5-tcp-lan`)', detail: '`f5-tcp-wan` od strony klienta daje duże okna, SACK i odporność na straty; `f5-tcp-lan` od strony serwera wyłącza Nagle i błyskawicznie opróżnia gniazda aplikacji do buforów TMM.' },
        { term: 'Profil HTTP/2 i negocjacja ALPN `h2`', detail: 'Pozwala przyjmować `h2` od przeglądarek i konwertować do HTTP/1.1 dla starszych pul lub utrzymywać `h2` end-to-end.' },
        { term: 'Wymóg obustronnego HTTP/2 dla gRPC', detail: '**gRPC** wymaga binarnych ramek oraz trailerów `grpc-status`! Konieczne są profile HTTP/2 po OBU stronach (`clientside` + `serverside` z `activation-mode always` dla `h2c` lub ALPN).' },
        { term: 'Pułapki `Proxy Buffer` i `Reset On Timeout`', detail: 'Wyłączenie `reset-on-timeout` zostawia osierocone gniazda u klientów i serwerów po wygaśnięciu sesji w TMM.' }
      ],
      architectureDetails: [
        'Dlaczego sam profil `http2` po stronie klienta psuje gRPC: bez profilu serwerowego BIG-IP obniża połączenie do `HTTP/1.1`, usuwając trailery `grpc-status`.',
        'Interakcja z `OneConnect`: HTTP/2 już multipleksuje strumienie w jednym gnieździe; nie łącz `OneConnect /0` z uwierzytelnianiem NTLM opartym o pojedyncze gniazdo.',
        'Warunki wstępne i ostrzeżenie o ryzyku: zmiana profili na żywym VIP dotyczy nowych połączeń (lub resetuje strumienie przy zmianie `http2`); testuj najpierw na środowisku testowym.',
        'Deterministyczny rollback: zachowaj bazowy zestaw profili z `tmsh list ltm virtual` / AS3 do szybkiego przywrócenia przez `profiles replace-all-with`.'
      ],
      cliTitles: [
        'Rozdzielone profile TCP WAN/LAN i konfiguracja gRPC HTTP/2 end-to-end',
        'Audyt strumieni HTTP/2, retransmisji oraz statystyk profili TCP'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `tmsh show ltm profile http2` wykazuje aktywne multipleksowane strumienie bez błędów ramek, a `f5-tcp-wan` pochłania retransmisje WAN bez blokowania wątków backendu.',
      comparisonTable: {
        title: 'Topologie HTTP/2 i gRPC na F5 BIG-IP LTM',
        headers: ['Tryb', 'Strona klienta', 'Strona serwera', 'Kompromis / Warunek'],
        rows: [
          ['Web Offload (h2 -> HTTP/1.1)', '`h2` (ALPN)', '`HTTP/1.1` (`OneConnect`)', 'Przyspiesza ruch przeglądarek przed starszymi serwerami HTTP/1.1'],
          ['End-to-End gRPC (L7 Proxy)', '`h2` (ALPN)', '`h2` / `h2c` (`always`)', 'Wymagane dla nagłówków, trailerów i routingu L7 gRPC'],
          ['Czysty L4 TLS Passthrough', 'FastL4 / Performance L4', 'FastL4 (TLS end-to-end)', 'Najniższe CPU, brak widoczności HTTP/2']
        ]
      },
      troubleshooting: [
        { symptom: 'Klienci gRPC otrzymują `UNIMPLEMENTED` lub `RST_STREAM` za VIP-em BIG-IP', causes: ['Profil `http2` podpięto wyłącznie po stronie `clientside`, co wymusiło degradację do HTTP/1.1 na serwerze.'], resolution: ['Skonfiguruj oba profile `http2` (`clientside alpn` oraz `serverside always/alpn`) wraz z profilem `http`.'] },
        { symptom: 'Duże pobieranie plików blokuje wątki IIS/Tomcat mimo szybkiej sieci LAN', causes: ['Wspólny domyślny profil `tcp` lub `f5-tcp-lan` po obu stronach zamiast rozdzielenia `f5-tcp-wan`.'], resolution: ['Rozdziel `f5-tcp-wan` (`clientside`) i `f5-tcp-lan` (`serverside`).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Virtual Server gRPC z inspekcją L7 wymaga profili HTTP/2 zarówno na `clientside`, jak i `serverside`?', a: 'Brak serwerowego profilu `http2` powoduje konwersję do `HTTP/1.1` w drodze do puli, co niszczy ramkowanie binarne gRPC i wymagane trailery `grpc-status`.', difficulty: 'Principal' },
        { q: 'Jak rozdzielenie `f5-tcp-wan` i `f5-tcp-lan` odciąża wątki serwerów aplikacji?', a: 'TMM błyskawicznie wczytuje odpowiedź po `f5-tcp-lan` do pamięci BIG-IP i natychmiast zwalnia gniazdo serwera, po czym spokojnie wysyła dane wolnemu klientowi po `f5-tcp-wan`.', difficulty: 'Senior' },
        { q: 'Jakie zagrożenie niesie wyłączenie `reset-on-timeout` w profilu TCP BIG-IP?', a: 'Ciche wygaszenie nieaktywnej sesji bez wysłania TCP `RST` zostawia zawieszone gniazda po stronie klienta i serwera aż do własnych timeoutów aplikacji.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Rozdzielone bufory WAN/LAN i weryfikacja gRPC HTTP/2',
        objectives: ['Porównać parametry `f5-tcp-wan` vs `f5-tcp-lan`.', 'Zweryfikować zachowanie trailerów gRPC.'],
        steps: ['Porównaj `tmsh list ltm profile tcp f5-tcp-wan all-properties` z `f5-tcp-lan`.', 'Podepnij oba profile `http2` dla gRPC i sprawdź liczniki podczas testu `grpcurl`.', 'Odepnij tymczasowo serwerowy `http2`, by zobaczyć błąd degradacji, a następnie przywróć.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. svc-f5-tcpdump-f5ethtrailer-upgrades
  // -------------------------------------------------------------------------
  regTopic(
    'svc-f5-tcpdump-f5ethtrailer-upgrades',
    {
      title: 'Точний захват пакетів F5 (`tcpdump 0.0:nnnp`, `f5ethtrailer` RST Cause, `ssldump`) та оновлення томів TMOS (`HD1.1`->`HD1.2`)',
      designBrief: 'Збирайте скорельовані потоки клієнт+сервер через tcpdump 0.0:nnnp та причини RST f5ethtrailer, розшифровуйте тестовий TLS і виконуйте оновлення TMOS у резервний том HD1.2 з перевіркою Service Check Date.',
      overview: 'У full-proxy F5 клієнтська й серверна гілки мають різні SNAT IP та номери послідовностей. Захоплення **`tcpdump -s 0 -ni 0.0:nnnp`** із **`tm.rstcause.pkt`** вбудовує точну причину скидання TMM прямо в розширення **`f5ethtrailer`** для Wireshark. А встановлення ISO у неактивний том **`HD1.2`** забезпечує миттєвий відкат одним перезавантаженням.',
      keyConcepts: [
        { term: 'Псевдоінтерфейс `tcpdump -i 0.0:nnnp` та кореляція `p`', detail: '`0.0` слухає всі TMM (`-s 0` зберігає повний кадр і трейлер), `:nnn` додає максимальні метадані `f5ethtrailer`, а прапорець **`p`** автоматично захоплює парний внутрішній/серверний потік!' },
        { term: '`tm.rstcause.pkt` та `tm.rstcause.log`', detail: '`tm.rstcause.log` пише причину скидання у `/var/log/ltm`. `tm.rstcause.pkt` тимчасово вставляє текст у трейлер пакетів (обовʼязково поверніть у `disable` після захвату на зовнішніх VIP!).' },
        { term: 'Розшифрування TLS із PFS (`SSLKEYLOGFILE` iRule)', detail: 'TLS 1.3 та ECDHE не розшифруються приватним ключем RSA. Використовуйте тимчасовий debug-iRule `SSL::sessionsecret`, обмежений тестовим IP, для генерації ключів Wireshark.' },
        { term: 'Безпечне оновлення томів (`HD1.1` -> `HD1.2`) та `Service Check Date`', detail: 'Перевірте `Service Check Date` ліцензії ДО інсталяції ISO у вільний том `HD1.2`, зніміть шифрований `.ucs` + `qkview` для iHealth і спочатку оновіть Standby.' }
      ],
      architectureDetails: [
        'Чому `0.0:nnnp` потребує вузького BPF-фільтра: широкий захват на 40G-інтерфейсі забиває диск керування; пишіть виключно в `/shared/tmp/` з `-c 20000`.',
        'Гігієна безпеки `tm.rstcause.pkt`: вимикайте одразу після тесту, щоб не світити назви внутрішніх політик WAF/VIP у зовнішніх TCP RST.',
        'Передумови та попередження про ризик: прострочений `Service Check Date` на ліцензії після перезавантаження в `HD1.2` блокує завантаження `mcpd` конфігурації TMM! Оновлюйте ліцензію ДО ребуту.',
        'Детермінований відкат: якщо оновлений Standby у `HD1.2` має проблему, лишіть трафік на Active і поверніть Standby у старий том командою `tmsh reboot volume HD1.1`.'
      ],
      cliTitles: [
        'Захоплення скорельованих потоків з `f5ethtrailer` RST Cause та обовʼязковим очищенням',
        'Передпольотна перевірка ліцензії, шифрований UCS та інсталяція у том `HD1.2`'
      ],
      expected: 'Simulated evidence (Приклад захвату й оновлення): Wireshark `f5ethtrailer` показує `RST Cause` і парний Flow ID, а `tmsh show sys software status` підтверджує готовий резервний том `HD1.2` поруч із активним `HD1.1`.',
      comparisonTable: {
        title: 'Опції пакетного захвату F5 та багатотомного оновлення',
        headers: ['Інструмент / Прапорець', 'Що розкриває', 'Застереження щодо безпеки / ресурсів'],
        rows: [
          ['`tcpdump -i 0.0:nnn`', 'Весь трафік TMM + метадані `f5ethtrailer` (VIP, ядро, RST)', 'Пишіть у `/shared/tmp` із суворим BPF-фільтром'],
          ['`tcpdump -i 0.0:nnnp`', 'Автоматична кореляція парного SNAT/серверного потоку', 'Необхідно при асиметричних NAT/SSL скиданнях'],
          ['`tm.rstcause.pkt`', 'Текстова причина RST всередині трейлера/пакета', 'Одразу вимикайте після захвату на зовнішніх VIP'],
          ['Два томи (`HD1.1`/`HD1.2`)', 'Інсталяція нової TMOS без перезапису старої ОС', 'Миттєвий відкат через `reboot volume HD1.1`']
        ]
      },
      troubleshooting: [
        { symptom: 'Після переходу на том `HD1.2` BIG-IP стартує у `INOPERATIVE` і не вантажить конфіг', causes: ['Дата `Service Check Date` у ліцензії старіша за дату виходу нової TMOS ISO.'], resolution: ['Або негайно реактивуйте ліцензію (`reloadlic` + `tmsh load sys config`), або відкотіть вузол на `HD1.1` (`tmsh reboot volume HD1.1`).'] },
        { symptom: 'У дампі `tcpdump` відсутня серверна гілка після SNAT', causes: ['Захват запускали без `:nnnp` або фільтрували лише по клієнтському IP на зовнішньому VLAN.'], resolution: ['Перезберіть дамп із `-ni 0.0:nnnp host <client_ip>` — `p` додасть серверну гілку автоматично.'] }
      ],
      interviewQA: [
        { q: 'Як модифікатор `:nnnp` у `tcpdump -i 0.0:nnnp` вирішує траблшутинг full-proxy через SNAT і TLS?', a: '`:nnn` додає внутрішній `f5ethtrailer` із TMM-причиною RST і Flow ID, а `p` автоматично дописує в той самий `.pcap` повʼязаний серверний/клієнтський потік після SNAT.', difficulty: 'Principal' },
        { q: 'Чому треба перевіряти `Service Check Date` ліцензії ДО перезавантаження в новий том `HD1.2`?', a: 'Якщо дата збірки ISO новіша за дату ліцензійного сервісу, після ребуту пристрій відмовляється завантажувати конфігурацію TMM (`mcpd` error) і зупиняє всі VIP.', difficulty: 'Senior' },
        { q: 'Чому статичного приватного ключа RSA недостатньо для розшифрування сучасного трафіку TLS на F5 за допомогою `ssldump`?', a: 'TLS 1.2 ECDHE і TLS 1.3 використовують ефемерні ключі Perfect Forward Secrecy; потрібен тимчасовий debug-iRule `SSLKEYLOGFILE`, обмежений тестовим IP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Захват і аналіз `f5ethtrailer` RST Cause у Wireshark',
        objectives: ['Увімкнути `tm.rstcause.log` і `tm.rstcause.pkt` безпечно в лабораторії.', 'Захопити потік із `0.0:nnnp` і прочитати RST Cause.'],
        steps: ['Увімкніть `tm.rstcause.pkt` і запустіть `tcpdump -s 0 -ni 0.0:nnnp -c 1000 -w /shared/tmp/rst.pcap host <test_client>`.', 'Зімітуйте скидання зʼєднання (`service-down-action reset`), вимкніть `tm.rstcause.pkt`.', 'Відкрийте дамп у Wireshark, розгорніть `F5 Ethernet Trailer` і знайдіть точну причину RST.']
      }
    },
    {
      title: 'Precyzyjna diagnostyka pakietów F5 (`tcpdump 0.0:nnnp`, `f5ethtrailer` RST Cause, `ssldump`) i aktualizacje wolumenów TMOS (`HD1.1`->`HD1.2`)',
      designBrief: 'Przechwytuj skorelowane przepływy klient+serwer przez tcpdump 0.0:nnnp z f5ethtrailer RST cause, deszyfruj testowy ruch TLS i przeprowadzaj aktualizacje TMOS na osobny wolumen HD1.2 z kontrolą Service Check Date.',
      overview: 'W architekturze full-proxy F5 strona klienta i serwera mają różne adresy SNAT oraz numery sekwencyjne TCP. Przechwytywanie **`tcpdump -s 0 -ni 0.0:nnnp`** z **`tm.rstcause.pkt`** osadza dokładny powód zresetowania przez TMM w sekcji **`f5ethtrailer`** w Wiresharku, a instalacja ISO na nieaktywnym wolumenie **`HD1.2`** pozwala na szybki powrót jednym restartem.',
      keyConcepts: [
        { term: 'Pseudointerfejs `tcpdump -i 0.0:nnnp` i korelacja `p`', detail: '`0.0` nasłuchuje wszystkich rdzeni TMM (`-s 0` zachowuje cały pakiet z trailerem), `:nnn` dodaje pełne metadane `f5ethtrailer`, a flaga **`p`** automatycznie przechwytuje powiązany przepływ po drugiej stronie proxy!' },
        { term: '`tm.rstcause.pkt` i `tm.rstcause.log`', detail: '`tm.rstcause.log` zapisuje powody resetów w `/var/log/ltm`. `tm.rstcause.pkt` tymczasowo wstrzykuje ten powód w pakiet (po testach zawsze przywróć `disable` na publicznych VIP-ach!).' },
        { term: 'Deszyfrowanie TLS z PFS (`SSLKEYLOGFILE` iRule)', detail: 'TLS 1.3 i ECDHE nie dadzą się odszyfrować samym kluczem RSA serwera. Użyj tymczasowej debugowej iRule `SSL::sessionsecret` zawężonej do testowego IP, aby wyeksportować klucze sesji dla Wiresharka.' },
        { term: 'Bezpieczna aktualizacja wolumenów (`HD1.1` -> `HD1.2`) i `Service Check Date`', detail: 'Sprawdź `Service Check Date` licencji PRZED instalacją ISO na wolny wolumen `HD1.2`, zapisz zaszyfrowany `.ucs` + `qkview` do iHealth i zawsze aktualizuj najpierw Standby.' }
      ],
      architectureDetails: [
        'Dlaczego `0.0:nnnp` wymaga wąskiego filtra BPF: szeroki zrzut na łączu 40G zapycha dysk zarządzania; zapisuj wyłącznie do `/shared/tmp/` z limitem `-c 20000`.',
        'Higiena bezpieczeństwa `tm.rstcause.pkt`: wyłącz natychmiast po przechwyceniu, by w zewnętrznych pakietach TCP RST nie ujawniać nazw wewnętrznych VIP-ów ani polityk WAF.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przeterminowany `Service Check Date` licencji po restarcie na `HD1.2` blokuje załadowanie konfiguracji TMM przez `mcpd`! Odśwież licencję PRZED restartem.',
        'Deterministyczny rollback: gdy zaktualizowany Standby na `HD1.2` zgłasza błąd, utrzymuj ruch na Active i wróć starym wolumenem przez `tmsh reboot volume HD1.1`.'
      ],
      cliTitles: [
        'Przechwytywanie skorelowanych przepływów z `f5ethtrailer` RST Cause i obowiązkowe sprzątanie',
        'Weryfikacja licencji przed aktualizacją, szyfrowany UCS i instalacja na `HD1.2`'
      ],
      expected: 'Simulated evidence (Przykładowy wynik testu): Wireshark `f5ethtrailer` ujawnia `RST Cause` wraz z powiązanym Flow ID, a `tmsh show sys software status` potwierdza gotowy wolumen `HD1.2` obok aktywnego `HD1.1`.',
      comparisonTable: {
        title: 'Opcje przechwytywania pakietów F5 i aktualizacji na dwóch wolumenach',
        headers: ['Narzędzie / Flaga', 'Co ujawnia', 'Ograniczenie bezpieczeństwa / zasobów'],
        rows: [
          ['`tcpdump -i 0.0:nnn`', 'Cały ruch TMM + metadane `f5ethtrailer` (VIP, rdzeń, RST)', 'Zapisuj w `/shared/tmp` ze ścisłym filtrem BPF'],
          ['`tcpdump -i 0.0:nnnp`', 'Automatyczna korelacja drugiej strony SNAT/serwera', 'Kluczowe przy asymetrycznych zrzutach NAT/SSL'],
          ['`tm.rstcause.pkt`', 'Czytelny powód RST osadzony w pakiecie/trailerze', 'Wyłącz natychmiast po analizie na zewnętrznych VIP'],
          ['Dwa wolumeny (`HD1.1`/`HD1.2`)', 'Instalacja nowego TMOS bez nadpisywania działającego systemu', 'Natychmiastowy rollback przez `reboot volume HD1.1`']
        ]
      },
      troubleshooting: [
        { symptom: 'Po przełączeniu na wolumen `HD1.2` BIG-IP wstaje w stanie `INOPERATIVE` i nie ładuje konfiguracji', causes: ['Data `Service Check Date` w licencji była starsza niż data wydania nowego obrazu ISO.'], resolution: ['Reaktywuj licencję od ręki (`reloadlic` + `tmsh load sys config`) albo natychmiast wycofaj węzeł na `HD1.1` (`tmsh reboot volume HD1.1`).'] },
        { symptom: 'W pliku `.pcap` brakuje strony serwerowej po translacji SNAT', causes: ['Uruchomiono zrzut bez flagi `:nnnp` albo filtrowano tylko po IP klienta na wejściowym VLAN.'], resolution: ['Ponów z `-ni 0.0:nnnp host <client_ip>` — flaga `p` automatycznie dołączy pasujący przepływ serwerowy.'] }
      ],
      interviewQA: [
        { q: 'Jak modyfikator `:nnnp` w `tcpdump -i 0.0:nnnp` rozwiązuje diagnostykę full-proxy przez SNAT i TLS?', a: '`:nnn` osadza wewnętrzny `f5ethtrailer` z powodem RST i Flow ID, a `p` automatycznie zapisuje w tym samym `.pcap` sparowane połączenie po stronie serwera niezależnie od zmiany adresów SNAT.', difficulty: 'Principal' },
        { q: 'Dlaczego trzeba sprawdzić `Service Check Date` licencji PRZED restartem do nowego wolumenu `HD1.2`?', a: 'Jeśli obraz ISO powstał po wygaśnięciu daty serwisowej w licencji, po restarcie urządzenie odmawia wczytania konfiguracji TMM (`mcpd`), wyłączając wszystkie VIP-y.', difficulty: 'Senior' },
        { q: 'Dlaczego sam statyczny klucz prywatny RSA serwera nie wystarcza w `ssldump` dla nowoczesnego ruchu HTTPS na F5?', a: 'TLS 1.2 ECDHE i TLS 1.3 wymuszają Perfect Forward Secrecy z jednorazowymi kluczami sesji; do odszyfrowania wymagana jest tymczasowa iRule `SSLKEYLOGFILE` zawężona do testowego klienta.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Przechwycenie i odczyt `f5ethtrailer` RST Cause w Wiresharku',
        objectives: ['Bezpiecznie włączyć `tm.rstcause.log` i `tm.rstcause.pkt` w labie.', 'Złapać przepływ przez `0.0:nnnp` i odczytać przyczynę RST.'],
        steps: ['Włącz `tm.rstcause.pkt` i uruchom `tcpdump -s 0 -ni 0.0:nnnp -c 1000 -w /shared/tmp/rst.pcap host <test_client>`.', 'Wywołaj reset sesji (`service-down-action reset`), wyłącz `tm.rstcause.pkt`.', 'Otwórz `.pcap` w Wiresharku, rozwiń `F5 Ethernet Trailer` i zweryfikuj dokładny kod przyczyny RST.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. svc-cp-packet-flow-securexl
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-packet-flow-securexl',
    {
      title: 'Потік пакетів Check Point R82 (`fw ctl chain`), прискорення SecureXL (KPPAK vs UPPAK) та причини Slow-Path `F2F`',
      designBrief: 'Відстежуйте послідовність модулів ядра через fw ctl chain, розмежовуйте Fast Path (SecureXL), Medium (PSL) і Slow Path (F2F) через fwaccel stats та знаходьте правила, що ламають Accept Templates.',
      overview: 'Шлюзи Check Point розвантажують встановлені потоки через **SecureXL** (`KPPAK` у ядрі або `UPPAK` у просторі користувача на R81.20/R82). Коли обʼєкти часу `Time` у правилах, агресивне логування чи несумісні налаштування NAT/VPN вимикають **Accept Templates**, навіть короткі веб-зʼєднання `SYN` падають у **Slow Path (`F2F`)**, перевантажуючи робочі процеси `fwk`.',
      keyConcepts: [
        { term: 'Три шляхи виконання: Fast Path, Medium (`PSL`), Slow (`F2F`)', detail: 'Fast Path (`SecureXL`) пропускає відомі потоки та `SYN` за Accept Templates в обхід `fwk`; Medium (`PSL`) виконує потоковий IPS/AppControl; Slow Path (`F2F`) передає пакети в CoreXL `fwk`.' },
        { term: '`KPPAK` (Kernel) проти `UPPAK` (User-Space SecureXL) у R81.20/R82', detail: '`KPPAK` працює в ядрі Linux, а `UPPAK` переводить пересилання SecureXL у високошвидкісний user-space пулінг без перемикань контексту ядра (`fwaccel stat`).' },
        { term: 'Чинники, що ламають Accept Templates (`fwaccel stats -p`)', detail: 'Правило з **Time Object** або нестандартним обліком над основними правилами вимикає Accept Templates для всіх нижчих правил, скидаючи весь новий трафік CPS у `F2F`!' },
        { term: 'Перевірка порядку ланцюга `fw ctl chain`', detail: 'Відображає точний порядок модулів (`SecureXL inbound` -> `fw VM inbound` -> `NAT` -> `IPS` -> `fw VM outbound` -> `SecureXL outbound`).' }
      ],
      architectureDetails: [
        'Чому Accept Templates критичні для веб-трафіку: при високому CPS 90% CPU витрачається на перший `SYN`; опускайте правила з Time Object нижче базових правил.',
        'Окремий аудит IPv4 та IPv6: перевіряйте `fwaccel6 stats -s` поруч із `fwaccel stats -s`.',
        'Передумови та попередження про ризик: ніколи не залишайте `fwaccel off` у продакшні для тестування — це перекидає 100% Gbps у `F2F` на CPU `fwk` і миттєво кладе шлюз.',
        'Детермінований відкат: зафіксуйте `fwaccel stat` і `fwaccel stats -p`; при падінні прискорення приберіть проблемний Time/Logging атрибут правила в SmartConsole або увімкніть `fwaccel on`.'
      ],
      cliTitles: [
        'Аудит режиму SecureXL (KPPAK/UPPAK), причин `F2F` та ланцюга `fw ctl chain`',
        'Точкова інспекція `F2F`-потоків без глобального вимкнення SecureXL'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `fwaccel stat` підтверджує `Accelerator Status: on` (`UPPAK`/`KPPAK`), `fwaccel stats -s` показує `> 85%` Accelerated та `Accept Templates: enabled`.',
      comparisonTable: {
        title: 'Порівняння шляхів обробки пакетів у Check Point R82',
        headers: ['Шлях обробки', 'Хто виконує', 'Типовий трафік', 'Вплив на CPU'],
        rows: [
          ['Fast Path (Accelerated)', 'SecureXL (`KPPAK`/`UPPAK`)', 'Установлені L3/L4 потоки + `SYN` за Accept Template', 'Мінімальний (~80–95% обсягу)'],
          ['Medium Path (`PSL`)', 'SecureXL + Passive Streaming Lib', 'IPS / Application Control / URLF без повного `F2F`', 'Помірний'],
          ['Slow Path (`F2F`)', 'CoreXL `fwk` процеси', '1-й `SYN` без шаблону, VPN-контроль, ALG', 'Найвищий — насичує ядра `fwk`']
        ]
      },
      troubleshooting: [
        { symptom: 'CPU `fwk` злетів до 95% при помірних 3 Gbps веб-трафіку', causes: ['Правило з **Time Object** угорі політики вимкнуло SecureXL Accept Templates для всіх правил нижче.'], resolution: ['Перевірте `fwaccel templates -s` і перенесіть Time-правило нижче високочастотних allow-правил.'] },
        { symptom: 'Окремий TCP-потік працює при `fwaccel off`, але рветься із SecureXL', causes: ['Асиметрична маршрутизація або нестандартні TCP-прапорці відкидаються перевіркою стану SecureXL.'], resolution: ['Звірте `fwaccel stats -p` і `fw ctl zdebug + drop`, виправте симетрію маршрутів на ToR/кластері.'] }
      ],
      interviewQA: [
        { q: 'Як один Time Object біля правила #1 у Check Point здатен обвалити пропускну здатність R82?', a: 'Time Object змушує перевіряти правило на `fwk` (`F2F`) і вимикає Accept Templates для всіх правил нижче, заганяючи кожен новий TCP `SYN` у повільний `F2F`.', difficulty: 'Principal' },
        { q: 'Поясніть різницю між Fast Path, Medium Path (`PSL`) і Slow Path (`F2F`) та команду їх перевірки.', a: 'Fast Path — прискорені сесії та шаблони у SecureXL; Medium (`PSL`) — потоковий IPS/AppControl усередині SecureXL; Slow Path (`F2F`) — повна обробка ядрами `fwk`. Частки перевіряються через `fwaccel stats -s`.', difficulty: 'Senior' },
        { q: 'Чим відрізняється `KPPAK` від `UPPAK` SecureXL у нових шлюзах R81.20/R82?', a: '`KPPAK` працює всередині модуля ядра Linux, тоді як `UPPAK` переносить прискорення в user-space пулінг без витрат на перемикання контексту ядра.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Вимір частки `F2F` та діагностика блокування шаблонів',
        objectives: ['Проаналізувати `fw ctl chain` і `fwaccel stats -s/-p`.', 'Викликати й усунути сплеск `F2F` через правило з Time Object.'],
        steps: ['Зніміть базові `fwaccel stats -s` та `fwaccel templates -s` при 100 CPS.', 'Додайте Time-правило над основним HTTPS-правилом і зафіксуйте ріст `F2F`.', 'Перенесіть Time-правило вниз і підтвердьте відновлення Accept Templates.']
      }
    },
    {
      title: 'Przepływ pakietów Check Point R82 (`fw ctl chain`), akceleracja SecureXL (KPPAK vs UPPAK) i wyzwalacze `F2F`',
      designBrief: 'Analizuj kolejność modułów jądra przez fw ctl chain, oddzielaj ruch Fast Path (SecureXL), Medium (PSL) i Slow Path (F2F) w fwaccel stats oraz usuwaj reguły wyłączające Accept Templates.',
      overview: 'Bramki Check Point odciążają ruch przez **SecureXL** (`KPPAK` w jądrze lub `UPPAK` w przestrzeni użytkownika w R81.20/R82). Gdy obiekty czasu `Time`, agresywne logowanie lub funkcje NAT/VPN wyłączą **Accept Templates**, nawet nowe `SYN` trafiają na ścieżkę **Slow Path (`F2F`)**, wysycając workerów `fwk`.',
      keyConcepts: [
        { term: 'Trzy ścieżki wykonania: Fast Path, Medium (`PSL`), Slow (`F2F`)', detail: 'Fast Path (`SecureXL`) obsługuje znane sesje i `SYN` z Accept Templates bez `fwk`; Medium (`PSL`) realizuje strumieniowy IPS/AppControl; Slow Path (`F2F`) kieruje pakiety do CoreXL `fwk`.' },
        { term: '`KPPAK` (Kernel) vs `UPPAK` (User-Space SecureXL) w R81.20/R82', detail: '`KPPAK` działa jako moduł jądra Linux, natomiast `UPPAK` przenosi tabele i forwarding SecureXL do wydajnego user-space pollingu bez narzutu przełączeń kontekstu.' },
        { term: 'Czynniki łamiące Accept Templates (`fwaccel stats -p`)', detail: 'Reguła z **Time Object** lub niestandardowym logowaniem umieszczona wysoko w rulebase wyłącza Accept Templates dla wszystkich reguł poniżej, zrzucając CPS w `F2F`!' },
        { term: 'Weryfikacja kolejności modułów `fw ctl chain`', detail: 'Pokazuje aktualną sekwencję punktów kontrolnych (`SecureXL inbound` -> `fw VM inbound` -> `NAT` -> `IPS` -> `fw VM outbound` -> `SecureXL outbound`).' }
      ],
      architectureDetails: [
        'Dlaczego Accept Templates decydują o wydajności webowej: przy dużym CPS 90% CPU zużywa pierwszy `SYN`; umieszczaj reguły z Time Object pod głównym ruchem webowym.',
        'Rozdzielone statystyki IPv4 i IPv6: sprawdzaj `fwaccel6 stats -s` równolegle do `fwaccel stats -s`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie zostawiaj produkcyjnie `fwaccel off` do testów — kieruje to 100% ruchu na procesy `fwk` i może przeciążyć bramkę w kilka sekund.',
        'Deterministyczny rollback: zapisz `fwaccel stat` i `fwaccel stats -p`; przy skoku `F2F` usuń kolizyjny atrybut Time/Logging w SmartConsole lub włącz z powrotem `fwaccel on`.'
      ],
      cliTitles: [
        'Audyt trybu SecureXL (KPPAK/UPPAK), powodów `F2F` i kolejności `fw ctl chain`',
        'Selektywna inspekcja przepływów `F2F` bez wyłączania SecureXL'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `fwaccel stat` potwierdza `Accelerator Status: on` (`UPPAK`/`KPPAK`), `fwaccel stats -s` wykazuje `> 85%` Accelerated i `Accept Templates: enabled`.',
      comparisonTable: {
        title: 'Porównanie ścieżek przetwarzania pakietów w Check Point R82',
        headers: ['Ścieżka', 'Obsługiwana przez', 'Typowy ruch', 'Wpływ na CPU'],
        rows: [
          ['Fast Path (Accelerated)', 'SecureXL (`KPPAK`/`UPPAK`)', 'Ustalone przepływy L3/L4 + `SYN` z Accept Template', 'Minimalny (~80–95% wolumenu)'],
          ['Medium Path (`PSL`)', 'SecureXL + Passive Streaming Lib', 'Strumieniowy IPS / App Control / URLF bez pełnego `F2F`', 'Umiarkowany'],
          ['Slow Path (`F2F`)', 'Rdzenie CoreXL `fwk`', 'Pierwszy `SYN` poza szablonem, sterowanie VPN, ALG', 'Najwyższy — wysyca workerów `fwk`']
        ]
      },
      troubleshooting: [
        { symptom: 'CPU procesów `fwk` skacze do 95% przy umiarkowanych 3 Gbps ruchu HTTP', causes: ['Reguła z **Time Object** wysoko w polityce wyłączyła Accept Templates dla wszystkich reguł niżej.'], resolution: ['Sprawdź `fwaccel templates -s` i przesuń regułę czasową poniżej często trafianych reguł zezwalających.'] },
        { symptom: 'Wybrane połączenie TCP działa po `fwaccel off`, lecz zrywa się przy włączonym SecureXL', causes: ['Routing asymetryczny lub nietypowe flagi TCP odrzucane przez kontrolę stanu SecureXL.'], resolution: ['Zweryfikuj `fwaccel stats -p` oraz `fw ctl zdebug + drop` i przywróć symetrię routingu na przełącznikach/klastrze.'] }
      ],
      interviewQA: [
        { q: 'W jaki sposób jeden Time Object przy regule #1 potrafi załamać przepustowość R82?', a: 'Time Object wymusza ocenę reguły w `fwk` (`F2F`) i blokuje Accept Templates dla wszystkich kolejnych reguł pod nim, zrzucając każdy nowy `SYN` do powolnego `F2F`.', difficulty: 'Principal' },
        { q: 'Rozróżnij Fast Path, Medium Path (`PSL`) i Slow Path (`F2F`) oraz wskaż polecenie weryfikujące ich udział.', a: 'Fast Path — sesje/szablony w SecureXL; Medium (`PSL`) — strumieniowy IPS/AppControl w SecureXL; Slow Path (`F2F`) — pełne przetwarzanie w `fwk`. Udziały pokazuje `fwaccel stats -s`.', difficulty: 'Senior' },
        { q: 'Co odróżnia tryb `KPPAK` od `UPPAK` SecureXL w nowszych bramkach Check Point?', a: '`KPPAK` działa wewnątrz modułu jądra Linux, natomiast `UPPAK` realizuje akcelerację w przestrzeni użytkownika bez narzutu przełączeń kontekstu jądra.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Pomiar udziału `F2F` i diagnoza blokady szablonów',
        objectives: ['Zanalizować `fw ctl chain` i `fwaccel stats -s/-p`.', 'Wywołać i naprawić skok `F2F` przez regułę z Time Object.'],
        steps: ['Zmierz bazowe `fwaccel stats -s` oraz `fwaccel templates -s` przy 100 CPS.', 'Dodaj regułę czasową nad głównym ruchem HTTPS i obserwuj skok `F2F`.', 'Przenieś regułę na dół i potwierdź powrót Accept Templates.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. svc-cp-corexl-snd-sizing
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-corexl-snd-sizing',
    {
      title: 'Архітектура CoreXL у Check Point: баланс ядер SND проти `fwk`, Multi-Queue (`mq_mconfig`) та привʼязка IRQ',
      designBrief: 'Балансуйте ядра CPU між диспетчерами SND і процесами fwk згідно з часткою SecureXL, активуйте Multi-Queue (mq_mconfig) та усувайте перевантаження одного ядра перериваннями.',
      overview: '**CoreXL** ділить фізичні ядра на **SND (`Secure Network Distributor`)** (RX/TX черги NIC, IRQ та Fast Path SecureXL) і екземпляри **`fwk`** (інспекція правил/TLS/IPS). Без **Multi-Queue (`mq_mconfig`)** усі переривання карти лягають на одне ядро SND.',
      keyConcepts: [
        { term: 'Ролі SND проти `fwk` Worker', detail: 'SND обробляє переривання NIC і SecureXL Fast Path та хешує `F2F`-потоки на стабільне ядро `fwk` (`fw ctl multik stat`).' },
        { term: 'Пропорція SND / `fwk` за профілем навантаження', detail: 'Якщо SND на 95%, а `fwk` на 20% — додайте ядра SND; якщо `fwk` на 95% (TLS-інспекція/IPS), віддайте більше ядер `fwk` у `cpconfig`.' },
        { term: 'NIC Multi-Queue (`mq_mconfig`) і RSS', detail: 'Без `mq_mconfig` уся 10G/25G карта бʼє в 1 ядро CPU. Увімкнення `mq_mconfig -a` розподіляє черги RSS по всіх ядрах SND.' },
        { term: 'Dynamic Dispatcher та правила NUMA', detail: '`fw ctl multik dynamic_dispatching on` балансує важкі слонові потоки на найменш зайняте ядро `fwk`, а IRQ мають лежати на тому ж NUMA-сокеті, що й PCIe-карта.' }
      ],
      architectureDetails: [
        'Dynamic Dispatcher проти колізій хешування на слонових TLS-потоках.',
        'Передумови та попередження про ризик: зміна кількості `fwk` у `cpconfig` чи `mq_mconfig` вимагає перезавантаження (`reboot`)! Завжди виконуйте спершу на Standby-вузлі кластера.',
        'Ризик перепідписки vCPU у VMware/KVM: на CloudGuard потрібна фіксація фізичних ресурсів і підтримка RSS у віртуальному NIC.',
        'Детермінований відкат: збережіть вивід `fw ctl affinity -l -r -v`, `fw ctl multik stat` і `mq_mconfig -s`; при деградації на Standby відкотіть налаштування в `cpconfig`/`mq_mconfig` та перезавантажте до повернення трафіку.'
      ],
      cliTitles: [
        'Перевірка балансу `fwk` проти SND, привʼязки IRQ та стану Multi-Queue',
        'Перевірка Dynamic Dispatching і безпечне планування змін на Standby'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `fw ctl multik stat` демонструє рівні `Conns` на `fw_0..fw_11`, `mq_mconfig -s` показує `On` на всіх 10G/25G портах, а `/proc/interrupts` розподілений між ядрами SND.',
      comparisonTable: {
        title: 'Симптоми вузьких місць Check Point CoreXL і рішення',
        headers: ['Сигнатура у `cpview` / `top`', 'Першопричина', 'Дія з виправлення'],
        rows: [
          ['1 ядро SND = 100%, інші вільні, `fwk` < 20%', 'Вимкнено Multi-Queue (`mq_mconfig`) або 1 RSS-черга', 'Увімкніть `mq_mconfig -a` (ребут у вікні) та вирівняйте черги'],
          ['Усі SND = 95%, усі `fwk` < 25%', 'Високий SecureXL перевантажує замалу кількість SND', 'Зменшіть кількість `fwk` у `cpconfig` на користь SND'],
          ['Усі `fwk` = 95%, SND < 20%', 'Важка TLS-інспекція / IPS / `F2F`', 'Збільшіть `fwk`, виправте SecureXL-шаблони, увімкніть Dynamic Dispatcher'],
          ['Лише одне ядро `fwk` = 99%', 'Статична колізія слонових потоків', 'Увімкніть `fw ctl multik dynamic_dispatching on`']
        ]
      },
      troubleshooting: [
        { symptom: 'Втрати `rx_missed` зʼявляються вже на 1.8 Gbps попри 6 виділених SND ядер', causes: ['Вимкнено `mq_mconfig`, тож 100% RX IRQ `eth1` падали на ядро 0.'], resolution: ['Підтвердьте одну чергу у `/proc/interrupts` та активуйте `mq_mconfig -a` через Standby-перезавантаження.'] },
        { symptom: 'Увімкнення HTTPS-інспекції навантажило всі `fwk` до 98%, тоді як SND < 15%', causes: ['Замало ядер віддано під `fwk` для важкого TLS-розшифрування.'], resolution: ['Збільшіть число `fwk` у `cpconfig` на Standby і виключіть довірені стримінгові CDN із HTTPS-інспекції.'] }
      ],
      interviewQA: [
        { q: 'Якщо `cpview` показує SND на 95%, а CoreXL `fwk` на 15%, який трафік переважає та як змінити баланс ядер?', a: 'Переважає прискорений Fast Path SecureXL. Додавання `fwk` лише погіршить стан! Потрібно зменшити `fwk` у `cpconfig`, віддавши ядра під SND, і перевірити `mq_mconfig`.', difficulty: 'Principal' },
        { q: 'Чому `mq_mconfig` здатен подвоїти пропускну здатність без заміни заліза?', a: 'Без Multi-Queue усі RX-переривання NIC йдуть на одне ядро CPU; `mq_mconfig` активує RSS-черги на всі ядра SND.', difficulty: 'Senior' },
        { q: 'Яку проблему вирішує CoreXL Dynamic Dispatcher?', a: 'Запобігає перевантаженню одного ядра `fwk` через статичний збіг хешів кількох важких TLS/IPS-потоків, скеровуючи нові `F2F` на найменш навантажений воркер.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення `cpview` із `fw ctl multik stat` та IRQ',
        objectives: ['Розрізнити ядра SND та `fwk` через `fw ctl affinity -l -r -v`.', 'Перевірити стан Dynamic Dispatcher і Multi-Queue.'],
        steps: ['Запустіть `fw ctl multik stat` і `fw ctl affinity -l -r -v`.', 'Подайте змішаний трафік і зафіксуйте ріст навантаження у `cpview`.', 'Задокументуйте послідовність Standby-first змін у `cpconfig`.']
      }
    },
    {
      title: 'Architektura CoreXL w Check Point: bilans rdzeni SND vs `fwk`, Multi-Queue (`mq_mconfig`) i przypięcie IRQ',
      designBrief: 'Dobieraj proporcje rdzeni CPU między dyspozytorami SND a instancjami fwk stosownie do udziału SecureXL, wdrażaj Multi-Queue (mq_mconfig) i usuwaj wąskie gardła przerwań pojedynczego rdzenia.',
      overview: '**CoreXL** dzieli rdzenie CPU na **SND (`Secure Network Distributor`)** (kolejki RX/TX NIC, IRQ i Fast Path SecureXL) oraz instancje **`fwk`** (inspekcja reguł/TLS/IPS). Bez **Multi-Queue (`mq_mconfig`)** wszystkie przerwania karty sieciowej trafiają w jeden rdzeń SND.',
      keyConcepts: [
        { term: 'Role SND vs worker `fwk`', detail: 'SND obsługuje przerwania NIC i SecureXL Fast Path oraz hashuje przepływy `F2F` na konkretny rdzeń `fwk` (`fw ctl multik stat`).' },
        { term: 'Zasady proporcji SND / `fwk`', detail: 'Gdy SND ma 95%, a `fwk` 20% — daj więcej rdzeni SND; gdy `fwk` ma 95% (inspekcja TLS/IPS), zwiększ liczbę `fwk` w `cpconfig`.' },
        { term: 'NIC Multi-Queue (`mq_mconfig`) i RSS', detail: 'Bez `mq_mconfig` karta 10G/25G obciąża tylko 1 rdzeń CPU. Włączenie `mq_mconfig -a` rozkłada kolejki RSS na wszystkie rdzenie SND.' },
        { term: 'Dynamic Dispatcher i zasady NUMA', detail: '`fw ctl multik dynamic_dispatching on` kieruje nowe połączenia `F2F` na najmniej obciążony `fwk`, a przerwania IRQ powinny pokrywać się z gniazdem NUMA karty PCIe.' }
      ],
      architectureDetails: [
        'Dynamic Dispatcher chroni przed kolizją hashy na ciężkich strumieniach TLS.',
        'Warunki wstępne i ostrzeżenie o ryzyku: zmiana liczby `fwk` w `cpconfig` lub `mq_mconfig` wymaga restartu systemu (`reboot`)! Zawsze wykonuj najpierw na węźle Standby.',
        'Ryzyko oversubskrypcji vCPU na VM: na CloudGuard wymagana jest rezerwacja CPU i wielokolejkowy vNIC.',
        'Deterministyczny rollback: zapisz `fw ctl affinity -l -r -v`, `fw ctl multik stat` i `mq_mconfig -s`; przy problemach na Standby wycofaj zmianę w `cpconfig`/`mq_mconfig` i zrestartuj przed przejęciem ruchu.'
      ],
      cliTitles: [
        'Inspekcja bilansu `fwk` vs SND, mapowania IRQ i statusu Multi-Queue',
        'Sprawdzenie Dynamic Dispatching oraz planowanie zmian na Standby'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `fw ctl multik stat` pokazuje zrównoważone `Conns` na `fw_0..fw_11`, `mq_mconfig -s` zwraca `On` na portach 10G/25G, a `/proc/interrupts` rozkłada przerwania na rdzenie SND.',
      comparisonTable: {
        title: 'Sygnatury wąskich gardeł Check Point CoreXL i naprawa',
        headers: ['Objaw w `cpview` / `top`', 'Przyczyna główna', 'Działanie naprawcze'],
        rows: [
          ['1 rdzeń SND = 100%, inne wolne, `fwk` < 20%', 'Wyłączony Multi-Queue (`mq_mconfig`) lub 1 kolejka RSS', 'Włącz `mq_mconfig -a` (restart w oknie) i wyrównaj kolejki'],
          ['Wszystkie SND = 95%, wszystkie `fwk` < 25%', 'Wysoki SecureXL wysyca zbyt małą liczbę SND', 'Zmniejsz liczbę `fwk` w `cpconfig`, oddając rdzenie dla SND'],
          ['Wszystkie `fwk` = 95%, SND < 20%', 'Ciężka inspekcja TLS / IPS / `F2F`', 'Zwiększ `fwk`, napraw szablony SecureXL, włącz Dynamic Dispatcher'],
          ['Jeden `fwk` = 99%, reszta < 30%', 'Statyczna kolizja długich strumieni', 'Włącz `fw ctl multik dynamic_dispatching on`']
        ]
      },
      troubleshooting: [
        { symptom: 'Dropy `rx_missed` pojawiają się już przy 1.8 Gbps mimo 6 przydzielonych rdzeni SND', causes: ['Wyłączono `mq_mconfig`, więc 100% IRQ `eth1` trafiało na rdzeń 0.'], resolution: ['Potwierdź jedną kolejkę w `/proc/interrupts` i włącz `mq_mconfig -a` z restartem najpierw na Standby.'] },
        { symptom: 'Włączenie HTTPS Inspection obciążyło wszystkie `fwk` w 98% przy SND < 15%', causes: ['Za mało rdzeni przydzielono do `fwk` dla ciężkiego deszyfrowania TLS.'], resolution: ['Zwiększ liczbę `fwk` w `cpconfig` na Standby i wyłącz z inspekcji zaufane domeny streamingowe.'] }
      ],
      interviewQA: [
        { q: 'Gdy `cpview` pokazuje SND na 95% a `fwk` na 15%, jaki ruch dominuje i jak dostroić CoreXL?', a: 'Dominuje przyspieszony ruch Fast Path SecureXL. Dodanie `fwk` pogorszyłoby sytuację! Zmniejsz liczbę `fwk` w `cpconfig`, oddając rdzenie dla SND, i weryfikuj `mq_mconfig`.', difficulty: 'Principal' },
        { q: 'Dlaczego `mq_mconfig` potrafi podwoić przepustowość bez wymiany sprzętu?', a: 'Bez Multi-Queue całość przerwań RX z karty trafia na jeden rdzeń CPU; `mq_mconfig` rozkłada kolejki RSS na wszystkie rdzenie SND.', difficulty: 'Senior' },
        { q: 'Jaki problem rozwiązuje CoreXL Dynamic Dispatcher?', a: 'Zapobiega przeciążeniu pojedynczego rdzenia `fwk` przy przypadkowej kolizji hashy ciężkich przepływów TLS/IPS, przypisując nowe sesje `F2F` do najmniej obciążonego workera.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Korelacja `cpview` z `fw ctl multik stat` i przerwaniami IRQ',
        objectives: ['Rozróżnić rdzenie SND i `fwk` przez `fw ctl affinity -l -r -v`.', 'Zweryfikować tryb Dynamic Dispatcher i Multi-Queue.'],
        steps: ['Wywołaj `fw ctl multik stat` i `fw ctl affinity -l -r -v`.', 'Wygeneruj mieszany ruch i obserwuj skalowanie rdzeni w `cpview`.', 'Udokumentuj procedurę zmiany `cpconfig` najpierw na Standby.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 11. svc-cp-smartconsole-policy-layers
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-smartconsole-policy-layers',
    {
      title: 'Архітектура політик Check Point SmartConsole: Ordered проти Inline шарів, Updatable Objects, MDS та `mgmt_cli`',
      designBrief: 'Організовуйте великі таблиці правил через Ordered та Inline шари, хмарні Updatable Objects, глобальну ієрархію Multi-Domain Server (MDS) та атомарні сесії mgmt_cli.',
      overview: 'Роздуті 2000-рядкові таблиці правил усуваються в Check Point R82 поділом на **Ordered Policy Layers** (`AND` між шарами), **Inline Layers** (гілкування під батьківським правилом з підступним типовим `Implicit Cleanup: Drop`!), **Updatable Objects** і **MDS** із REST-автоматизацією **`mgmt_cli`**.',
      keyConcepts: [
        { term: 'Ordered Layers проти Inline Layers (`Implicit Cleanup`)', detail: '**Ordered Layers** вимагають `Accept` у кожному шарі послідовно (`AND`). **Inline Layer** спрацьовує лише при збігу Parent Rule, а новий Inline Layer типово має неявний **`Drop`** без логів, якщо не додати явний Cleanup `Log`!' },
        { term: 'Updatable Objects проти Dynamic Objects', detail: '**Updatable Objects** (`Microsoft 365`, `AWS`, `Azure`) підтягуються динамічно з Check Point Cloud; **Dynamic Objects** резолвляться локально на конкретному шлюзі.' },
        { term: 'Multi-Domain Server (MDS): Global Pre/Post', detail: 'Дозволяє CISO навʼязати обовʼязкові глобальні блоки до та після доменних політик регіональних CMA.' },
        { term: 'Цикл `mgmt_cli`: Publish -> Verify -> Install', detail: 'Правки живуть у сесії до **`publish`** у базу PostgreSQL SMS, перевірки **`verify-policy`** і пушу **`install-policy`**.' }
      ],
      architectureDetails: [
        'Розділення повноважень через Ordered Layers: команда App Control не відкриє порт, заборонений мережевим шаром L3/L4.',
        'Передумови та попередження про ризик: перед `install-policy` перевіряйте чужі незавершені правки (`show-changes`) і завжди ставте видиме Cleanup-правило з `Track: Log` всередині кожного Inline Layer.',
        'Залежність Updatable Objects від доступу SMS/Gateway до `updates.checkpoint.com` через HTTPS-проксі.',
        'Детермінований відкат: обирайте попередню робочу ревізію в SmartConsole (`Install Policy` -> `Revision`) або `mgmt_cli revert-to-revision`.'
      ],
      cliTitles: [
        'Атомарний сценарій `mgmt_cli`: додавання правила, верифікація, publish та install',
        'Перевірка встановленої ревізії політики, Dynamic Objects і синхронізації на шлюзі'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `mgmt_cli verify-policy` повертає `0` помилок, `install-policy` синхронізує обидва вузли ClusterXL, а `fw stat` показує ідентичну мітку часу.',
      comparisonTable: {
        title: 'Порівняння структур політик у Check Point',
        headers: ['Конструкція', 'Логіка оцінки', 'Типовий кінець шару', 'Найкраще застосування'],
        rows: [
          ['Ordered Layer', 'Послідовне `AND` між шарами', 'Налаштовний (`Drop` / `Accept`)', 'Суворе розмежування L3/L4 Firewall і L7 App/URL'],
          ['Inline Layer', 'Гілка `IF` від батьківського правила', '**`Drop` без логу** за замовчуванням', 'Мікрополітики окремих зон/додатків без сканування всієї таблиці'],
          ['Updatable Object', 'Хмарні списки IP/доменів', 'У полях Source/Destination', 'Динамічні діапазони AWS, Azure, M365, TOR'],
          ['Global Policy (MDS)', 'Global Pre / Post обгортка', 'Наслідується доменом', 'Єдині стандарти безпеки на 30+ CMA']
        ]
      },
      troubleshooting: [
        { symptom: 'Трафік влучає у Parent Rule (Inline Layer), але безслідно зникає без записів у SmartLog', causes: ['Кінець Inline Layer має неявний `Implicit Cleanup: Drop` без явного правила з `Log`.'], resolution: ['Додайте внизу Inline Layer явне правило `Any -> Any -> Drop -> Log` і перевстановіть політику.'] },
        { symptom: '`mgmt_cli publish` відхиляється через `Object locked by session`', causes: ['Незавершена сесія іншого адміністратора або завислого скрипта утримує блокування.'], resolution: ['Виконайте `mgmt_cli show sessions`, узгодьте й скиньте покинуту сесію.'] }
      ],
      interviewQA: [
        { q: 'Порівняйте Ordered Layers і Inline Layers — коли Inline Layer породжує тихі дропи?', a: 'Ordered вимагають `Accept` у всіх шарах; Inline запускаються лише за Parent Rule і типово завершуються нелогованим `Implicit Drop`, тож без явного правила очищення з `Track: Log` дропи не видно у SmartLog.', difficulty: 'Principal' },
        { q: 'Навіщо `mgmt_cli` потребує і `publish`, і `install-policy`?', a: '`publish` комітить сесію редагування в базу PostgreSQL SMS; `install-policy` компілює пакунок у таблиці ядра `.pf` та шле його через SIC на шлюзи.', difficulty: 'Senior' },
        { q: 'Яку проблему усувають Updatable Objects порівняно з ручними FQDN/IP групами?', a: 'Вони автоматично оновлюються через Check Point Cloud при ротації діапазонів M365/AWS/Azure.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Видимий Cleanup у Inline Layer і пріоритет Ordered Layers',
        objectives: ['Перевірити блокування в Ordered Layer 1 попри `Accept` у Layer 2.', 'Додати явний лог у Inline Layer.'],
        steps: ['Заблокуйте `TCP/8080` у Layer 1 за дозволу `Any` у Layer 2.', 'Створіть Inline Layer без явного Cleanup, зафіксуйте тихий дроп, додайте `Drop+Log` і перевірте появу логу.']
      }
    },
    {
      title: 'Architektura polityk Check Point SmartConsole: warstwy Ordered vs Inline, Updatable Objects, MDS i `mgmt_cli`',
      designBrief: 'Porządkuj rozbudowane rulebase za pomocą warstw Ordered i Inline, chmurowych Updatable Objects, hierarchii Multi-Domain Server (MDS) oraz atomowych sesji mgmt_cli.',
      overview: 'Ogromne 2000-liniowe tabele reguł zastępuje się w Check Point R82 przez **Ordered Policy Layers** (`AND` między warstwami), **Inline Layers** (rozgałęzienia pod regułą nadrzędną z podstępnym domyślnym `Implicit Cleanup: Drop`!), **Updatable Objects** i **MDS** sterowane przez **`mgmt_cli`**.',
      keyConcepts: [
        { term: 'Ordered Layers vs Inline Layers (`Implicit Cleanup`)', detail: '**Ordered Layers** wymagają `Accept` w każdej warstwie kolejno (`AND`). **Inline Layer** otwiera się tylko po dopasowaniu Parent Rule, a domyślny koniec nowej warstwy Inline to niezalogoawny **`Drop`**!' },
        { term: 'Updatable Objects vs Dynamic Objects', detail: '**Updatable Objects** (`Microsoft 365`, `AWS`, `Azure`) aktualizują się automatycznie z Check Point Cloud; **Dynamic Objects** rozwiązują się lokalnie na każdej bramce.' },
        { term: 'Multi-Domain Server (MDS): Global Pre/Post', detail: 'Pozwala wymusić obowiązkowe reguły korporacyjne przed i po politykach lokalnych w dziesiątkach domen CMA.' },
        { term: 'Cykl `mgmt_cli`: Publish -> Verify -> Install', detail: 'Zmiany pozostają w izolowanej sesji do **`publish`** w bazie PostgreSQL SMS, sprawdzenia **`verify-policy`** i wdrożenia **`install-policy`**.' }
      ],
      architectureDetails: [
        'Rozdział obowiązków w Ordered Layers: zespół App Control nie otworzy portu zablokowanego w warstwie sieciowej L3/L4.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed `install-policy` sprawdź otwarte zmiany innych administratorów (`show-changes`) i zawsze dodawaj jawną regułę Cleanup z `Track: Log` w każdej warstwie Inline.',
        'Zależność Updatable Objects od dostępu HTTPS SMS/Gateway do `updates.checkpoint.com`.',
        'Deterministyczny rollback: wybierz poprzednią rewizję polityki w SmartConsole (`Install Policy` -> `Revision`) lub `mgmt_cli revert-to-revision`.'
      ],
      cliTitles: [
        'Atomowy przepływ `mgmt_cli`: dodanie reguły, weryfikacja, publish i install',
        'Inspekcja wdrożonej rewizji, Dynamic Objects oraz synchronizacji na bramce'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `mgmt_cli verify-policy` zwraca `0` błędów, `install-policy` aktualizuje oba węzły ClusterXL, a `fw stat` wyświetla identyczny znacznik czasu.',
      comparisonTable: {
        title: 'Porównanie konstrukcji polityk w Check Point',
        headers: ['Konstrukcja', 'Logika ewaluacji', 'Domyślny koniec warstwy', 'Optymalne użycie'],
        rows: [
          ['Ordered Layer', 'Sekwencyjne `AND` między warstwami', 'Konfigurowalny (`Drop` / `Accept`)', 'Rozdział uprawnień L3/L4 Firewall vs L7 App/URL'],
          ['Inline Layer', 'Gałąź `IF` z reguły nadrzędnej', '**`Drop` bez loga** domyślnie', 'Mikropolityki stref/aplikacji bez skanowania 2000 reguł'],
          ['Updatable Object', 'Chmurowe listy IP/domen', 'W polach Source/Destination', 'Dynamiczne zakresy AWS, Azure, M365, TOR'],
          ['Global Policy (MDS)', 'Global Pre / Post wokół domeny', 'Dziedziczone przez domenę', 'Spójne blokady CISO w ponad 30 domenach CMA']
        ]
      },
      troubleshooting: [
        { symptom: 'Ruch trafia w Parent Rule (`Inline Layer`), lecz znika bez wpisów w SmartLog', causes: ['Warstwa Inline zakończyła się ukrytym `Implicit Cleanup: Drop` bez jawnej reguły logującej.'], resolution: ['Dodaj na dole warstwy Inline jawną regułę `Any -> Any -> Drop -> Log` i zainstaluj politykę.'] },
        { symptom: '`mgmt_cli publish` zawodzi błędem `Object locked by session`', causes: ['Porzucona sesja skryptu lub otwarta edycja GUI blokuje obiekt.'], resolution: ['Sprawdź `mgmt_cli show sessions`, skoordynuj i odrzuć zablokowaną porzuconą sesję.'] }
      ],
      interviewQA: [
        { q: 'Porównaj Ordered Layers i Inline Layers — kiedy warstwa Inline generuje ciche dropy?', a: 'Ordered wymagają `Accept` w każdej warstwie; Inline działają po trafieniu w Parent Rule i domyślnie kończą się niezalogoawnym `Implicit Drop`, więc bez jawnej reguły z `Log` dropy są niewidoczne w SmartLog.', difficulty: 'Principal' },
        { q: 'Dlaczego `mgmt_cli` rozdziela `publish` od `install-policy`?', a: '`publish` zapisuje sesję w bazie PostgreSQL SMS; `install-policy` kompiluje paczkę do tablic jądra `.pf` i wypycha ją przez SIC na bramki.', difficulty: 'Senior' },
        { q: 'Jaką przewagę dają Updatable Objects nad ręcznymi grupami IP/FQDN?', a: 'Pobierają bieżące zakresy SaaS/Chmury automatycznie przez Check Point Cloud bez ryzyka przeterminowania.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Jawne logowanie Cleanup w Inline Layer i precedencja Ordered Layers',
        objectives: ['Udowodnić blokadę w Ordered Layer 1 mimo `Accept` w Layer 2.', 'Dodać jawny log w Inline Layer.'],
        steps: ['Zablokuj `TCP/8080` w Layer 1 przy `Any Accept` w Layer 2.', 'Utwórz Inline Layer bez jawnego Cleanup, potwierdź brak loga przy dropie, po czym dodaj `Drop+Log` i zweryfikuj widoczność.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 12. svc-cp-nat-order-proxyarp
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-nat-order-proxyarp',
    {
      title: 'Конвеєр NAT у Check Point: пріоритет Automatic vs Manual NAT, NAT Merge, Proxy-ARP і Pre/Post-NAT `fw monitor`',
      designBrief: 'Усувайте перекриття в таблиці NAT Check Point, розрізняйте оцінку Security Policy за Pre-NAT IP та маршрутизацію за Post-NAT IP, правильно додавайте Gaia Proxy-ARP і знімайте 4-точковий дамп fw monitor.',
      overview: 'На відміну від Junos SRX і PAN-OS, у Check Point **Security Policy ЗАВЖДИ перевіряє Pre-NAT Source і Pre-NAT Destination VIP (`203.0.113.50`)**, тоді як таблиця NAT має 4 суворі кошики (`Manual Pre-Auto` -> `Auto Static` -> `Auto Hide` -> `Manual Post-Auto`). А перехід з Automatic на **Manual NAT** без явного Gaia **`add arp proxy`** миттєво обриває весь вхідний трафік!',
      keyConcepts: [
        { term: 'Порядок пакетів: Pre-NAT Policy -> NAT -> Post-NAT Route', detail: 'Вхід (`i`) -> Anti-Spoofing -> **Security Policy** (зіставляє **публічний VIP `203.0.113.50`**!) -> **NAT** (`I`) -> Маршрут за приватним IP -> Вихід (`o`/`O`).' },
        { term: 'Точний пріоритет таблиці NAT (4 рівні)', detail: '1) Manual NAT вище Auto, 2) Automatic Static NAT, 3) Automatic Hide NAT, 4) Manual NAT нижче Auto. Виключення VPN `No-NAT` має стояти у 1-му кошику вище Hide NAT!' },
        { term: 'NAT Merge та Proxy-ARP (`add arp proxy` / `local.arp`)', detail: '`Automatic ARP` працює ЛИШЕ для Automatic NAT! Будь-який Manual Static/DNAT вимагає явного `clish "add arp proxy ..."` (або `local.arp`).' },
        { term: '4 точки захвату `fw monitor` (`i`, `I`, `o`, `O`)', detail: '`i` (до inbound VM), `I` (після inbound VM та client-side DNAT), `o` (до outbound VM), `O` (після outbound VM та SNAT).' }
      ],
      architectureDetails: [
        'Чому міграція з Automatic на Manual NAT ламає ARP без `add arp proxy`: автоматична генерація ARP на Manual NAT не поширюється.',
        'Надавайте перевагу `clish "add arp proxy"` замість ручного `$FWDIR/conf/local.arp` — це зберігається у Gaia конфізі та переживає оновлення.',
        'Передумови та попередження про ризик: ніколи не ставте широкі Manual NAT (`Dest = Any`) у 1-й кошик без виключень SIC/ClusterXL.',
        'Детермінований відкат: збережіть `show arp proxy all` і ревізію SmartConsole; у разі збою вимкніть проблемне правило Manual NAT або виконайте `delete arp proxy`.'
      ],
      cliTitles: [
        'Gaia Proxy-ARP, 4-точкове трасування `fw monitor` і таблиця трансляцій NAT',
        'Перевірка прапорців Proxy-ARP Merge та топології Anti-Spoofing на шлюзі'
      ],
      expected: 'Simulated evidence (Приклад трасування): `fw monitor` показує `i` з `203.0.113.50:443`, `I` після DNAT у `172.16.50.10:8443`, і вихід `o`/`O` у DMZ; `show arp proxy all` підтверджує відповідь ARP на `eth0`.',
      comparisonTable: {
        title: 'Оцінка NAT і політик: Check Point vs PAN-OS vs Junos SRX',
        headers: ['Платформа NGFW', 'Source IP у політиці', 'Destination IP у політиці', 'Вимога Proxy-ARP'],
        rows: [
          ['Check Point R82', '**Pre-NAT** Source IP', '**Pre-NAT** публічний VIP (`203.0.113.50`)', 'Явний Gaia `add arp proxy` / `local.arp` для Manual NAT'],
          ['Palo Alto PAN-OS', '**Pre-NAT** Source IP', '**Pre-NAT** VIP (плюс **Post-NAT Zone**)', 'Перевіряйте умови підмережі/маршруту та `proxy-arp`'],
          ['Juniper Junos SRX', '**Pre-NAT** Source IP', '**Post-NAT** приватний IP (`172.16.50.10`)', 'Явний `security nat proxy-arp` обовʼязковий для всіх VIP']
        ]
      },
      troubleshooting: [
        { symptom: 'Після переведення Static NAT у Manual NAT (`443 -> 8443`) трафік зник із `0` влучень', causes: ['Для Manual NAT Check Point не генерує автоматичний ARP без явного `add arp proxy`.'], resolution: ['Додайте `add arp proxy ipv4-address 203.0.113.50 interface eth0` у `clish` на обох вузлах ClusterXL.'] },
        { symptom: 'Після міграції з SRX правило для `172.16.50.10` дропається Cleanup-правилом Check Point', causes: ['Політика Check Point зіставляє **Pre-NAT** VIP `203.0.113.50`, а не приватний `172.16.50.10`.'], resolution: ['Підтвердьте дроп у `fw ctl zdebug + drop` та змініть Destination правила на публічний обʼєкт `203.0.113.50`.'] }
      ],
      interviewQA: [
        { q: 'Який Destination IP треба вказувати в Security Policy Check Point при вхідному Destination NAT?', a: 'Завжди **Pre-NAT Destination VIP (`203.0.113.50`)**, оскільки NAT у Check Point відбувається *після* перевірки Security Policy (на відміну від Junos SRX, де вказується Post-NAT IP).', difficulty: 'Principal' },
        { q: 'Чому перехід з Automatic Static NAT на Manual NAT раптом обриває звʼязок для того самого VIP?', a: 'Automatic ARP створюється автоматично ЛИШЕ для Automatic NAT правил; Manual NAT вимагає явного `add arp proxy` у Gaia Clish або `local.arp`.', difficulty: 'Senior' },
        { q: 'Що показують чотири точки `fw monitor`: `i`, `I`, `o`, `O`?', a: '`i` — до вхідного VM, `I` — після вхідного VM і client-side DNAT, `o` — до вихідного VM, `O` — після вихідного VM і SNAT.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Доведення Pre-NAT політики та Manual Proxy-ARP у `fw monitor`',
        objectives: ['Простежити `203.0.113.50:443 -> 172.16.50.10:8443` по `i/I/o/O`.', 'Налаштувати Manual Proxy-ARP у `clish`.'],
        steps: ['Налаштуйте Manual NAT і тимчасово вкажіть у політиці `172.16.50.10` без Proxy-ARP.', 'Додайте `add arp proxy`, зафіксуйте дроп на `203.0.113.50` у `zdebug`, виправте Destination у політиці на `203.0.113.50` і зніміть `fw monitor`.']
      }
    },
    {
      title: 'Potok NAT w Check Point: kolejność Automatic vs Manual NAT, NAT Merge, Proxy-ARP i `fw monitor` Pre/Post-NAT',
      designBrief: 'Eliminuj przesłanianie reguł NAT, odróżniaj ewaluację Security Policy na adresach Pre-NAT od routingu Post-NAT, konfiguruj Gaia Proxy-ARP vs local.arp i śledź 4 punkty fw monitor.',
      overview: 'W przeciwieństwie do Junos SRX czy PAN-OS, w Check Point **Security Policy ZAWSZE ocenia Pre-NAT Source i Pre-NAT Destination VIP (`203.0.113.50`)**, a reguły NAT działają w 4 koszykach (`Manual Pre-Auto` -> `Auto Static` -> `Auto Hide` -> `Manual Post-Auto`). Przejście z Automatic na **Manual NAT** bez jawnego **`add arp proxy`** natychmiast odcina ruch przychodzący!',
      keyConcepts: [
        { term: 'Kolejność pakietu: Pre-NAT Policy -> NAT -> Post-NAT Route', detail: 'Wejście (`i`) -> Anti-Spoofing -> **Security Policy** (dopasowuje **publiczny VIP `203.0.113.50`**!) -> **NAT** (`I`) -> Routing po prywatnym IP -> Wyjście (`o`/`O`).' },
        { term: 'Ścisła kolejność tabeli NAT (4 poziomy)', detail: '1) Manual NAT nad Auto, 2) Automatic Static NAT, 3) Automatic Hide NAT, 4) Manual NAT pod Auto. Wyjątek VPN `No-NAT` musi stać w koszyku 1 ponad Hide NAT!' },
        { term: 'NAT Merge oraz Proxy-ARP (`add arp proxy` / `local.arp`)', detail: '`Automatic ARP` działa WYŁĄCZNIE dla Automatic NAT! Każdy Manual Static/DNAT wymaga jawnego `clish "add arp proxy ..."` (lub `local.arp`).' },
        { term: '4 punkty przechwytywania `fw monitor` (`i`, `I`, `o`, `O`)', detail: '`i` (przed inbound VM), `I` (po inbound VM i client-side DNAT), `o` (przed outbound VM), `O` (po outbound VM i SNAT).' }
      ],
      architectureDetails: [
        'Dlaczego konwersja Automatic NAT na Manual NAT zrywa ARP bez `add arp proxy`.',
        'Zalecane `clish "add arp proxy"` zamiast ręcznego `$FWDIR/conf/local.arp` — przetrwa aktualizacje i synchronizuje się czysto w Gaia.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie wrzucaj szerokich reguł Manual NAT (`Dest = Any`) do koszyka 1 bez wykluczenia SIC/ClusterXL.',
        'Deterministyczny rollback: zachowaj `show arp proxy all` i rewizję SmartConsole; przy błędzie wyłącz regułę Manual NAT lub wykonaj `delete arp proxy`.'
      ],
      cliTitles: [
        'Gaia Proxy-ARP, 4-punktowy ślad `fw monitor` i tabela translacji NAT',
        'Sprawdzenie flag Proxy-ARP Merge oraz topologii Anti-Spoofing na bramce'
      ],
      expected: 'Simulated evidence (Przykładowy ślad): `fw monitor` pokazuje `i` na `203.0.113.50:443`, `I` przepisane na `172.16.50.10:8443`, oraz wyjście `o`/`O` do DMZ; `show arp proxy all` potwierdza odpowiedzi ARP na `eth0`.',
      comparisonTable: {
        title: 'Ewaluacja NAT i polityk: Check Point vs PAN-OS vs Junos SRX',
        headers: ['Platforma NGFW', 'Source IP w polityce', 'Destination IP w polityce', 'Wymóg Proxy-ARP'],
        rows: [
          ['Check Point R82', '**Pre-NAT** Source IP', '**Pre-NAT** publiczny VIP (`203.0.113.50`)', 'Jawny Gaia `add arp proxy` / `local.arp` dla Manual NAT'],
          ['Palo Alto PAN-OS', '**Pre-NAT** Source IP', '**Pre-NAT** VIP (plus **Post-NAT Zone**)', 'Weryfikuj dopasowanie podsieci/trasy i `proxy-arp`'],
          ['Juniper Junos SRX', '**Pre-NAT** Source IP', '**Post-NAT** prywatny IP (`172.16.50.10`)', 'Jawny `security nat proxy-arp` wymagany dla każdego VIP']
        ]
      },
      troubleshooting: [
        { symptom: 'Po zmianie Static NAT na Manual NAT (`443 -> 8443`) ruch ustał przy `0` trafień', causes: ['Dla Manual NAT Check Point nie generuje automatycznego ARP bez jawnego `add arp proxy`.'], resolution: ['Dodaj `add arp proxy ipv4-address 203.0.113.50 interface eth0` w `clish` na obu węzłach ClusterXL.'] },
        { symptom: 'Po migracji z SRX reguła dla `172.16.50.10` wpada w regułę Cleanup Check Pointa', causes: ['Polityka Check Point dopasowuje **Pre-NAT** VIP `203.0.113.50`, a nie prywatne `172.16.50.10`.'], resolution: ['Potwierdź drop przez `fw ctl zdebug + drop` i zmień Destination w regule na publiczny obiekt `203.0.113.50`.'] }
      ],
      interviewQA: [
        { q: 'Który docelowy adres IP należy wpisać w Security Policy Check Point przy przychodzącym Destination NAT?', a: 'Zawsze **Pre-NAT Destination VIP (`203.0.113.50`)**, ponieważ translacja NAT następuje *po* ocenie Security Policy (odwrotnie niż w Junos SRX).', difficulty: 'Principal' },
        { q: 'Dlaczego zamiana Automatic Static NAT na Manual NAT często przerywa działanie tego samego VIP-a?', a: 'Automatic ARP działa wyłącznie dla reguł Automatic NAT; Manual NAT wymaga ręcznego dodania `add arp proxy` w Gaia Clish lub `local.arp`.', difficulty: 'Senior' },
        { q: 'Co oznaczają cztery punkty `fw monitor`: `i`, `I`, `o`, `O`?', a: '`i` — przed inbound VM, `I` — po inbound VM i client-side DNAT, `o` — przed outbound VM, `O` — po outbound VM i SNAT.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Potwierdzenie polityki Pre-NAT i Manual Proxy-ARP w `fw monitor`',
        objectives: ['Prześledzić `203.0.113.50:443 -> 172.16.50.10:8443` w punktach `i/I/o/O`.', 'Skonfigurować Manual Proxy-ARP w `clish`.'],
        steps: ['Skonfiguruj Manual NAT i tymczasowo wskaż w regule `172.16.50.10` bez Proxy-ARP.', 'Dodaj `add arp proxy`, zaobserwuj drop `203.0.113.50` w `zdebug`, zmień Destination polityki na `203.0.113.50` i wykonaj `fw monitor`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 13. svc-cp-ipsec-vpn-communities
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-ipsec-vpn-communities',
    {
      title: 'Site-to-Site IPsec VPN у Check Point: Star vs Meshed Communities, Route-Based VTI vs Domain-Based і `vpn tu`',
      designBrief: 'Будуйте Star/Meshed VPN-спільноти, обирайте між Domain-Based Encryption Domain та Route-Based VTI + BGP, усувайте помилки Supernet Proxy-ID (`TS_UNACCEPTABLE`) з іншими вендорами та керуйте SA через vpn tu.',
      overview: 'Check Point типово працює в **Domain-Based IPsec** із агрегацією підмереж у **Supernet Proxy-ID**, що масово зриває Phase 2 (`TS_UNACCEPTABLE`) при підключенні до Palo Alto, Cisco ASA або хмар. Перемикання на **`One VPN tunnel per subnet pair`** або на сучасний **Route-Based VTI (`vpntX` + BGP)** з діагностикою `vpn tu` і `ike.elg` вирішує сумісність назавжди.',
      keyConcepts: [
        { term: 'Спільноти Star проти Meshed та транзит через центр', detail: '**Meshed** будує повний граф; **Star** зʼєднує філії з HQ і дозволяє spoke-to-spoke через `Route through center`.' },
        { term: 'Domain-Based проти Route-Based VTI (`vpntX`)', detail: 'Route-Based VTI створює маршрутизовані інтерфейси `vpnt<id>` для **BGP/OSPF** поверх `0.0.0.0/0` селекторів — стандарт для dual-ISP та хмарних VPN.' },
        { term: 'Пастка Phase 2 Supernet (`TS_UNACCEPTABLE`)', detail: 'Сторонні піри відхиляють агрегований `0.0.0.0/0` або Supernet-селектор Domain-Based режиму; задайте **`One VPN tunnel per subnet pair`** або VTI!' },
        { term: 'Точковий траблшутинг (`vpn tu`, `ike.elg`, `vpn debug`)', detail: '`vpn tu` чистить SA конкретного піра без скидання сусідніх 100 тунелів; `ike.elg` показує точні payload-невідповідності.' }
      ],
      architectureDetails: [
        'Чому автоматичний `VPN Domain` небезпечний: новий статичний/динамічний маршрут може затягнути інтернет або партнерів у шифрування — задавайте явну статичну групу мереж!',
        'Передумови та попередження про ризик: обовʼязково створюйте однакові `vpnt<id>` на ОБОХ вузлах ClusterXL до `Get Interfaces with Topology`, і не лишайте `vpn debug ikeon` увімкненим надовго.',
        'Редагування `user.def.NGX` лишайте лише для крайніх нестандартних випадків, надаючи перевагу налаштуванням конкретної спільноти.',
        'Детермінований відкат: для перезапуску єдиного зламаного тунелю видаляйте SA суворо за IP цього піра через `vpn tu`.'
      ],
      cliTitles: [
        'Створення Route-Based VTI `vpnt10` у Gaia та перевірка активних SA через `vpn tu`',
        'Таблиці IKE/IPsec, фільтрація `TS_UNACCEPTABLE` в `ike.elg`'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `vpn tu list` показує активні Phase 1 IKEv2 (`AES-256-GCM`) та Phase 2 SPI, а видалення SA одного піра оновлює тунель за `< 2s` без впливу на решту філій.',
      comparisonTable: {
        title: 'Гранулярність тунелів IPsec у Check Point',
        headers: ['Режим', 'Селектори Phase 2', 'Динамічна маршрутизація', 'Сумісність з PAN-OS / FortiGate / Cloud'],
        rows: [
          ['`One tunnel per gateway pair`', 'Агрегований Supernet / `0.0.0.0/0`', 'Ні', 'Часто відхиляється policy-based пірами'],
          ['`One tunnel per subnet pair`', 'Точні пари CIDR <-> CIDR', 'Ні', 'Висока сумісність зі старими ASA/SRX (ліміт SA)'],
          ['Route-Based VTI (`vpntX`)', '`0.0.0.0/0 <-> 0.0.0.0/0`', '**Так (BGP / OSPF / ECMP)**', '**Найкраща практика** для AWS/Azure, PAN-OS `st0` і FortiGate VTI']
        ]
      },
      troubleshooting: [
        { symptom: 'IKEv2 Phase 1 проходить з Palo Alto, але Phase 2 падає з `TS_UNACCEPTABLE` в `ike.elg`', causes: ['Check Point надіслав Supernet Proxy-ID (`One tunnel per gateway pair`), який партнер не приймає.'], resolution: ['Перемкніть на **Route-Based VTI (`0.0.0.0/0`)** або **`One VPN tunnel per subnet pair`** під точні підмережі партнера.'] },
        { symptom: 'Додавання нової підмережі за іншим маршрутизатором поламало доступ через VPN', causes: ['Шлюз використовував `Calculate automatically based on Topology`, затягнувши зайву підмережу у Encryption Domain.'], resolution: ['Задайте фіксовану ручну Network Group для VPN Domain і оновіть SA через `vpn tu`.'] }
      ],
      interviewQA: [
        { q: 'Чому Check Point часто дає `TS_UNACCEPTABLE` на Phase 2 із Cisco ASA чи PAN-OS, якщо не змінити Tunnel Management?', a: 'Через типовий режим `One tunnel per gateway pair`, що узагальнює підмережі у Supernet або `0.0.0.0/0`. Перехід на `One VPN tunnel per subnet pair` або Route-Based VTI усуває розбіжність.', difficulty: 'Principal' },
        { q: 'Чому в продакшні не можна лишати `VPN Domain: Calculate automatically based on Topology`?', a: 'Будь-яка нова внутрішня чи партнерська мережа в таблиці маршрутизації автоматично потрапить у домен шифрування й почне падати.', difficulty: 'Senior' },
        { q: 'Як скинути один завислий тунель IPsec на Check Point без розриву 50 інших філій?', a: 'Скористатися **`vpn tu`** і видалити SA суворо для IP конкретного піра — без `vpn restart` чи `cpstop`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Перехід з помилкового Supernet на `vpnt10` і аналіз `ike.elg`',
        objectives: ['Знайти `TS_UNACCEPTABLE` через `vpn debug ikeon`.', 'Запустити BGP поверх `vpnt10`.'],
        steps: ['Зʼєднайте Check Point VE у Domain Supernet із піром на `/24` селектори, зафіксуйте `TS_UNACCEPTABLE` в `ike.elg`.', 'Вимкніть `vpn debug ikeoff`, створіть `vpnt10` у Clish та перемкніть на `0.0.0.0/0`, скиньте SA піра через `vpn tu`.']
      }
    },
    {
      title: 'Site-to-Site IPsec VPN w Check Point: społeczności Star vs Meshed, Route-Based VTI vs Domain-Based i `vpn tu`',
      designBrief: 'Buduj społeczności VPN Star/Meshed, wybieraj między domeną szyfrowania a Route-Based VTI + BGP, eliminuj błędy Supernet Proxy-ID (`TS_UNACCEPTABLE`) z obcymi peerami i zarządzaj SA przez vpn tu.',
      overview: 'Check Point domyślnie używa **Domain-Based IPsec** z agregacją podsieci w **Supernet Proxy-ID**, co często kończy się błędem `TS_UNACCEPTABLE` w Phase 2 wobec Palo Alto, Cisco ASA czy chmury. Przełączenie na **`One VPN tunnel per subnet pair`** lub **Route-Based VTI (`vpntX` + BGP)** i diagnostyka `vpn tu`/`ike.elg` rozwiązują ten problem trwale.',
      keyConcepts: [
        { term: 'Społeczności Star vs Meshed i ruch przez centrum', detail: '**Meshed** tworzy pełną siatkę; **Star** łączy oddziały z centralą, pozwalając na tranzyt spoke-to-spoke przez `Route through center`.' },
        { term: 'Domain-Based vs Route-Based VTI (`vpntX`)', detail: 'Route-Based VTI tworzy routowane interfejsy `vpnt<id>` dla **BGP/OSPF** na selektorach `0.0.0.0/0` — standard dla dual-ISP i chmur.' },
        { term: 'Pułapka Phase 2 Supernet (`TS_UNACCEPTABLE`)', detail: 'Obce firewalle odrzucają zagregowany selektor Domain-Based; włącz **`One VPN tunnel per subnet pair`** albo przejdź na VTI!' },
        { term: 'Precyzyjna diagnostyka (`vpn tu`, `ike.elg`, `vpn debug`)', detail: '`vpn tu` usuwa SA konkretnego peera bez zrywania 100 innych tuneli; `ike.elg` ujawnia dokładną niezgodność payloadów TS.' }
      ],
      architectureDetails: [
        'Dlaczego automatyczna domena VPN jest ryzykowna: nowa trasa statyczna/BGP może przypadkowo wciągnąć Internet lub partnera do szyfrowania — stosuj ręczną grupę sieciową!',
        'Warunki wstępne i ostrzeżenie o ryzyku: identyczne interfejsy `vpnt<id>` muszą powstać na OBU węzłach ClusterXL przed `Get Interfaces with Topology`, a po `vpn debug ikeon` zawsze wykonaj `vpn debug ikeoff`.',
        'Ręczną edycję `user.def.NGX` traktuj jako ostateczność zamiast ustawień konkretnej społeczności.',
        'Deterministyczny rollback: do restartu pojedynczego tunelu używaj wyłącznie kasowania SA dla IP jednego peera w `vpn tu`.'
      ],
      cliTitles: [
        'Konfiguracja Route-Based VTI `vpnt10` w Gaia oraz inspekcja SA przez `vpn tu`',
        'Tablice IKE/IPsec i wyszukiwanie `TS_UNACCEPTABLE` w `ike.elg`'
      ],
      expected: 'Simulated evidence (Przykładowy wynik): `vpn tu list` potwierdza aktywne IKEv2 (`AES-256-GCM`) oraz SPI Phase 2, a usunięcie SA jednego peera odnawia tunel w `< 2s` bez wpływu na resztę oddziałów.',
      comparisonTable: {
        title: 'Granularność tuneli IPsec w Check Point',
        headers: ['Tryb', 'Selektory Phase 2', 'Routing dynamiczny', 'Zgodność z PAN-OS / FortiGate / Cloud'],
        rows: [
          ['`One tunnel per gateway pair`', 'Zagregowany Supernet / `0.0.0.0/0`', 'Nie', 'Często odrzucany przez peery policy-based'],
          ['`One tunnel per subnet pair`', 'Jawne pary CIDR <-> CIDR', 'Nie', 'Wysoka kompatybilność ze starszymi ASA/SRX (limit SA)'],
          ['Route-Based VTI (`vpntX`)', '`0.0.0.0/0 <-> 0.0.0.0/0`', '**Tak (BGP / OSPF / ECMP)**', '**Najlepsza praktyka** dla AWS/Azure, PAN-OS `st0` i FortiGate VTI']
        ]
      },
      troubleshooting: [
        { symptom: 'IKEv2 Phase 1 działa z Palo Alto, lecz Phase 2 wpada w pętlę `TS_UNACCEPTABLE` w `ike.elg`', causes: ['Check Point wysłał zagregowany Supernet Proxy-ID (`One tunnel per gateway pair`), odrzucany przez partnera.'], resolution: ['Przełącz obie strony na **Route-Based VTI (`0.0.0.0/0`)** lub ustaw **`One VPN tunnel per subnet pair`** dla dokładnych podsieci.'] },
        { symptom: 'Dodanie nowej podsieci za innym routerem przerwało lokalny dostęp przez VPN', causes: ['Bramka używała `Calculate automatically based on Topology`, wciągając zbędną sieć do domeny szyfrowania.'], resolution: ['Zdefiniuj stałą grupę sieciową dla VPN Domain i odśwież SA przez `vpn tu`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Check Point często zwraca `TS_UNACCEPTABLE` w Phase 2 z Cisco ASA lub PAN-OS bez zmiany Tunnel Management?', a: 'Z powodu domyślnego trybu `One tunnel per gateway pair`, który sumuje podsieci w Supernet lub `0.0.0.0/0`. Zmiana na `One VPN tunnel per subnet pair` albo VTI usuwa konflikt.', difficulty: 'Principal' },
        { q: 'Dlaczego w produkcji nie wolno zostawiać `VPN Domain: Calculate automatically based on Topology`?', a: 'Każda nowa trasa w tablicy routingu potrafi automatycznie trafić do domeny szyfrowania i zablokować ruch nieprzeznaczony do tunelu.', difficulty: 'Senior' },
        { q: 'Jak zrestartować pojedynczy zawieszony tunel IPsec w Check Point bez zrywania 50 pozostałych?', a: 'Użyć **`vpn tu`** i usunąć SA wyłącznie dla docelowego IP jednego peera — bez `vpn restart` ani `cpstop`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Migracja z błędnego Supernetu na `vpnt10` i analiza `ike.elg`',
        objectives: ['Zdiagnozować `TS_UNACCEPTABLE` przez `vpn debug ikeon`.', 'Uruchomić BGP po `vpnt10`.'],
        steps: ['Połącz Check Point VE w trybie Supernet z peerem wymuszającym `/24` i odczytaj `TS_UNACCEPTABLE` w `ike.elg`.', 'Wyłącz `vpn debug ikeoff`, dodaj `vpnt10` w Clish, przełącz na `0.0.0.0/0` i zresetuj SA tego peera przez `vpn tu`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 14. svc-cp-gaia-routing-bgp-ospf
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-gaia-routing-bgp-ospf',
    {
      title: 'Маршрутизація Check Point Gaia (`routed`), BGP/OSPF Graceful Restart, PBR та синхронізація Anti-Spoofing',
      designBrief: 'Налаштовуйте BGP, OSPF, Route-Maps та PBR у Check Point Gaia (routed), враховуйте межі Graceful Restart і синхронізуйте Anti-Spoofing топологію проти втрати динамічно переключених маршрутів.',
      overview: 'Динамічна маршрутизація живе у **Gaia OS (`routed` / `clish`)**, тоді як **Anti-Spoofing** компілюється в SmartConsole! Якщо BGP або OSPF перекине префікс на резервний порт чи VTI без оновлення групи Anti-Spoofing у SmartConsole, ядро `fw` безжально дропне весь резервний трафік.',
      keyConcepts: [
        { term: 'Розрив між `routed` (Gaia) та Anti-Spoofing (SmartConsole)', detail: '`routed` міняє Linux FIB у реальному часі, а `fw getifs` перевіряє заздалегідь скомпільовані групи Anti-Spoofing на інтерфейсах.' },
        { term: 'Групи `Specific` проти чорних дір Anti-Spoofing', detail: 'На всіх резервних WAN/VTI портах із BGP/OSPF вказуйте спільну сумарну групу філій (`Override -> Specific`) і спершу тестуйте в режимі `Detect`.' },
        { term: 'ClusterXL і межі Graceful Restart', detail: 'GR тримає маршрути при перезапуску `routed`, але НЕ захищає при падінні фізичного лінку чи апаратного вузла (`stale` маршрути створюють чорні діри).' },
        { term: 'Gaia PBR (`set pbr`)', detail: 'Маршрутизує вихідний трафік окремих серверів чи підмереж через резервного провайдера без віртуалізації VRF.' }
      ],
      architectureDetails: [
        'Обовʼязковість `save config` у `clish`: без цієї команди правки BGP/OSPF працюють лише в памʼяті до першого перезавантаження.',
        'Передумови та попередження про ризик: не переводьте Anti-Spoofing у `Prevent` на BGP-портах без єдиної групи філіальних супернетів на всіх резервних лінках і налаштуйте вхідні/вихідні `routemap` проти транзитного витоку.',
        'Окремий моніторинг `cpstat os -f routing`.',
        'Детермінований відкат: зберігайте `show configuration` перед змінами в `clish`, видаляйте зламані `routemap`/`pbr` і перевіряйте `show bgp peers`.'
      ],
      cliTitles: [
        'Базові налаштування BGP Route-Map, Graceful Restart і PBR у Gaia Clish',
        'Перевірка таблиць `routed` і виявлення дропів Anti-Spoofing'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `show bgp peers` показує `Established`, `show route` приймає префікси `10.0.0.0/8` через `RM-WAN-IN`, а `fw ctl zdebug + drop` фіксує `0` дропів Anti-Spoofing при переході на резервний WAN.',
      comparisonTable: {
        title: 'Розподіл маршрутизації та Anti-Spoofing у Check Point Gaia',
        headers: ['Компонент', 'Де налаштовується', 'Поведінка в ClusterXL', 'Типова пастка'],
        rows: [
          ['BGP / OSPF (`routed`)', 'Gaia OS (`clish` / WebUI)', 'Лише Active тримає живі сесії', 'Забутий `save config` стирає маршрути після ребуту'],
          ['Anti-Spoofing Topology', 'SmartConsole (`Gateway -> Topology`)', 'Через Policy Install', 'Failover на резервний порт -> Anti-Spoof Drop'],
          ['PBR (`Policy-Based Routing`)', 'Gaia OS (`clish`)', 'Ідентична конфігурація на обох вузлах', 'Перебиває main FIB навіть при мертвому next-hop без моніторингу']
        ]
      },
      troubleshooting: [
        { symptom: 'BGP на резервному ISP вивчив усі маршрути філій у `show route`, але трафік не йде 100%', causes: ['Резервний порт `eth2` мав статичний Anti-Spoofing у SmartConsole без префіксів філій.'], resolution: ['Підтвердьте `Address spoofing` у `fw ctl zdebug + drop` та додайте спільну групу підмереж на `eth2` (`Detect` -> `Prevent`).'] },
        { symptom: 'Після ребуту зникли всі сусіди BGP та статичні маршрути', causes: ['Зміни в `clish` не були збережені командою `save config`.'], resolution: ['Відновіть конфіг із бекапу `.clish` та завжди виконуйте `save config`.'] }
      ],
      interviewQA: [
        { q: 'Чому після переключення BGP/OSPF на резервний порт Check Point усі маршрути є в `show route`, але 100% пакетів губиться?', a: 'Gaia `routed` оновила таблицю ядра Linux, тоді як ядро фаєрволу `fw` продовжує блокувати їх правилом Anti-Spoofing зі SmartConsole, якщо на резервному порту немає дозволеного супернету.', difficulty: 'Principal' },
        { q: 'Яка найчастіша помилка адміністратора при конфігурації маршрутизації в Gaia `clish`?', a: 'Забута команда `save config`: правки активуються одразу в памʼяті, але зникають при наступному перезавантаженні.', difficulty: 'Senior' },
        { q: 'Чому BGP Graceful Restart не гарантує нульової втрати пакетів при відмові Active-вузла ClusterXL?', a: 'При апаратній чи канальній аварії застарілі (`stale`) маршрути на сусідах подовжують чорну діру в бік померлого пристрою до вичерпання таймера або GARP-конвергенції.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення дропу Anti-Spoofing при BGP failover і синхронізація топології',
        objectives: ['Зафіксувати `Address spoofing` після перемикання на `eth2`.', 'Перевірити збереження через `save config`.'],
        steps: ['Налаштуйте BGP на `eth1` та `eth2`, звузивши Anti-Spoofing `eth2` лише до його `/30`.', 'Вимкніть `eth1`, перевірте `10.50.0.0/16` у `show route` та впіймайте `Address spoofing` у `fw ctl zdebug`.', 'Додайте `10.50.0.0/16` на `eth2` у SmartConsole і збережіть `save config`.']
      }
    },
    {
      title: 'Routing Check Point Gaia (`routed`), BGP/OSPF Graceful Restart, PBR i synchronizacja Anti-Spoofing',
      designBrief: 'Konfiguruj BGP, OSPF, Route-Maps oraz PBR w Check Point Gaia (routed), uwzględniaj ograniczenia Graceful Restart i synchronizuj topologię Anti-Spoofing przeciwko utracie dynamicznie przełączonych tras.',
      overview: 'Routing dynamiczny działa w **Gaia OS (`routed` / `clish`)**, podczas gdy **Anti-Spoofing** kompiluje się w SmartConsole! Gdy BGP lub OSPF przełączy prefiks na port zapasowy albo VTI bez aktualizacji grupy Anti-Spoofing w SmartConsole, jądro `fw` cicho odrzuci cały ruch zapasowy.',
      keyConcepts: [
        { term: 'Rozdział między `routed` (Gaia) a Anti-Spoofing (SmartConsole)', detail: '`routed` modyfikuje Linux FIB na żywo, ale `fw getifs` egzekwuje wcześniej skompilowane grupy Anti-Spoofing per interfejs.' },
        { term: 'Grupy `Specific` przeciw czarnym dziurom Anti-Spoofing', detail: 'Na wszystkich zapasowych portach WAN/VTI z BGP/OSPF przypisz wspólną nadrzędną grupę oddziałów (`Override -> Specific`) i testuj najpierw w trybie `Detect`.' },
        { term: 'ClusterXL a granice Graceful Restart', detail: 'GR chroni trasy przy restarcie `routed`, lecz NIE zabezpiecza przed awarią sprzętu czy łącza (`stale` trasy wydłużają blackholing).' },
        { term: 'Gaia PBR (`set pbr`)', detail: 'Kieruje ruch wybranych serwerów lub podsieci przez drugiego operatora bez użycia VRF.' }
      ],
      architectureDetails: [
        'Obowiązkowe `save config` w `clish`: bez tej komendy zmiany BGP/OSPF działają tylko w RAM do najbliższego restartu.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie przełączaj Anti-Spoofing w tryb `Prevent` na portach BGP bez ujednoliconej grupy supernetów na obu łączach i skonfiguruj `routemap` przeciw wyciekom tranzytu.',
        'Osobne monitorowanie przez `cpstat os -f routing`.',
        'Deterministyczny rollback: zapisz `show configuration` przed edycją w `clish`, usuwaj błędne `routemap`/`pbr` i sprawdzaj `show bgp peers`.'
      ],
      cliTitles: [
        'Bazowa konfiguracja BGP Route-Map, Graceful Restart i PBR w Gaia Clish',
        'Inspekcja tablic `routed` oraz wykrywanie odrzuceń Anti-Spoofing'
      ],
      expected: 'Simulated evidence (Przykładowy wynik): `show bgp peers` raportuje `Established`, `show route` filtruje prefiksy `10.0.0.0/8` przez `RM-WAN-IN`, a `fw ctl zdebug + drop` pokazuje `0` odrzuceń Anti-Spoofing podczas przełączenia WAN.',
      comparisonTable: {
        title: 'Podział routingu i Anti-Spoofing w Check Point Gaia',
        headers: ['Komponent', 'Gdzie konfigurowany', 'Zachowanie w ClusterXL', 'Typowa pułapka'],
        rows: [
          ['BGP / OSPF (`routed`)', 'Gaia OS (`clish` / WebUI)', 'Tylko Active utrzymuje aktywne sesje', 'Brak `save config` kasuje trasy po restarcie'],
          ['Anti-Spoofing Topology', 'SmartConsole (`Gateway -> Topology`)', 'Przez Policy Install', 'Failover na łącze zapasowe -> Anti-Spoof Drop'],
          ['PBR (`Policy-Based Routing`)', 'Gaia OS (`clish`)', 'Wymaga identycznej konfiguracji na obu węzłach', 'Nadpisuje główny FIB nawet przy martwym next-hopie bez sondy']
        ]
      },
      troubleshooting: [
        { symptom: 'Zapasowe łącze BGP ma wszystkie trasy oddziałów w `show route`, ale ruch nie przechodzi w 100%', causes: ['Zapasowy port `eth2` miał statyczny Anti-Spoofing w SmartConsole bez prefiksów oddziałów.'], resolution: ['Potwierdź `Address spoofing` przez `fw ctl zdebug + drop` i dodaj wspólną grupę podsieci na `eth2` (`Detect` -> `Prevent`).'] },
        { symptom: 'Po restarcie zniknęli wszyscy sąsiedzi BGP i trasy statyczne', causes: ['Zmiany w `clish` nie zostały utrwalone poleceniem `save config`.'], resolution: ['Przywróć plik `.clish` z kopii i zawsze wykonuj `save config`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego po przełączeniu BGP/OSPF na port zapasowy Check Point trasy są w `show route`, a ruch ginie w 100%?', a: 'Gaia `routed` zaktualizowała tablicę jądra Linux, lecz jądro `fw` blokuje pakiety regułą Anti-Spoofing ze SmartConsole, jeśli port zapasowy nie zawiera tych podsieci.', difficulty: 'Principal' },
        { q: 'Jaki jest najczęstszy błąd ludzki przy konfiguracji routingu w Gaia `clish`?', a: 'Pominięcie polecenia `save config`: zmiany działają w pamięci operacyjnej, lecz znikają po restarcie bramki.', difficulty: 'Senior' },
        { q: 'Dlaczego BGP Graceful Restart nie gwarantuje zerowej utraty pakietów przy awarii węzła Active w ClusterXL?', a: 'Przy awarii fizycznego łącza lub sprzętu trasy `stale` utrzymywane przez sąsiadów wydłużają czarną dziurę aż do wygaśnięcia timerów lub konwergencji GARP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie dropa Anti-Spoofing przy BGP failover i synchronizacja topologii',
        objectives: ['Złapać `Address spoofing` po przejściu ruchu na `eth2`.', 'Potwierdzić trwałość przez `save config`.'],
        steps: ['Skonfiguruj BGP na `eth1` i `eth2`, ograniczając Anti-Spoofing `eth2` do samego `/30`.', 'Wyłącz `eth1`, potwierdź `10.50.0.0/16` w `show route` i przechwyć `Address spoofing` w `fw ctl zdebug`.', 'Dodaj `10.50.0.0/16` na `eth2` w SmartConsole i wykonaj `save config`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 15. svc-cp-https-inspection-identity
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-https-inspection-identity',
    {
      title: 'Check Point HTTPS Inspection (`Outbound`/`Inbound` Proxy CA, TLS 1.3 і Bypass) + Identity Awareness (`IDC`/`pdpd`)',
      designBrief: 'Розгортайте Outbound і Inbound HTTPS-інспекцію з корпоративним Sub-CA і білими списками для pinning, та впроваджуйте Identity Awareness через Identity Collector і Terminal Server Agent замість WMI AD Query.',
      overview: 'Без **HTTPS Inspection** контроль додатків і IPS не бачать вміст зашифрованого трафіку, але увімкнення дешифрування без Sub-CA і виключень для certificate-pinned сервісів зупиняє оновлення й API. Поруч із цим правильне джерело **Identity Awareness** (`Identity Collector` + `Terminal Servers Agent` через `pdpd`/`pepd`) виключає плутанину користувачів на Citrix/RDS.',
      keyConcepts: [
        { term: 'Outbound Proxy (`Sub-CA`) проти Inbound (`Server Cert`)', detail: 'Outbound використовує підлеглий корпоративний CA з GPO/MDM та налаштуваннями Untrusted Certificate; Inbound завантажує реальний ключ/сертифікат DMZ-сервера.' },
        { term: 'Виключення Updatable Categories і Certificate Pinning', detail: 'Ставте Bypass-правила для банківських/оновлень/EDR вище правила інспекції (`cpstat https_inspection`).' },
        { term: 'Демони Identity Awareness: `pdpd` і `pepd`', detail: '`pdpd` збирає події логінів та поширює таблиці `IP -> User/Group` на віддалені шлюзи `pepd` (`PDP/PEP Sharing`).' },
        { term: 'Identity Collector проти AD Query і Terminal Servers (MUH)', detail: 'Відмовтеся від навантаженого WMI polling (`AD Query`) на користь `Identity Collector` і ставте **Terminal Server Agent** на Citrix/RDS, інакше останній логін перезапише всіх сусідів по IP!' }
      ],
      architectureDetails: [
        'Підтримка TLS 1.3 у R81.20+ та контроль помилок `cpstat https_inspection`.',
        'Передумови та попередження про ризик: НІКОЛИ не вмикайте Outbound HTTPS Inspection до 100% розгортання корпоративного Outbound CA на Windows, macOS і Linux (`/etc/pki`) — пілотуйте в окремій групі Access Role!',
        'Пріоритети джерел `pdpd` і розумні TTL для виключення застарілих DHCP-сесій.',
        'Детермінований відкат: тримайте верхнє правило Bypass у політиці HTTPS Inspection для швидкого виключення проблемного домену або вимикайте проблемний PDP-колектор без зупинки `fw`.'
      ],
      cliTitles: [
        'Перевірка лічильників HTTPS Inspection і таблиць користувачів `pdp`/`pep`',
        'Контроль звʼязку PDP, таймаутів і ручне скидання застарілого IP'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `cpstat https_inspection` фіксує активну інспекцію й очікувані обходи, а `pdp monitor ip 10.20.40.15` повертає точного користувача і групи з `Identity Collector`.',
      comparisonTable: {
        title: 'Порівняння джерел ідентичності Check Point',
        headers: ['Джерело', 'Навантаження на DC / Протокол', 'Підтримка спільного RDS/Citrix', 'Рекомендована роль'],
        rows: [
          ['Identity Collector (IDC)', 'Низьке (Security Event / Syslog / ISE)', 'Ні (потрібен IDC + TS Agent)', '**Основне** виявлення користувачів AD/NAC'],
          ['AD Query (Legacy WMI)', 'Високе опитування WMI/DCOM', 'Ні', 'Застарілий варіант; ламається при посиленні WinRM'],
          ['Terminal Server Identity Agent', 'Легкий агент на RDS/Citrix', '**Так (режим `MUH`)**', 'Обовʼязковий для Citrix VDI / RDS серверів'],
          ['Captive Portal', 'HTTP/SAML/RADIUS форма', 'Один користувач на браузер', 'Гостьовий Wi-Fi та BYOD']
        ]
      },
      troubleshooting: [
        { symptom: 'Linux-раннери та `pip`/`curl` падають із `CERTIFICATE_VERIFY_FAILED` після запуску HTTPS Inspection', causes: ['Довірчий сертифікат Sub-CA розгорнуто лише на Windows через GPO, але не в `/etc/ssl/certs` Linux чи Python `certifi`.'], resolution: ['Імпортуйте корпоративний CA у Linux (`update-ca-certificates`) або додайте Bypass-правило до репозиторіїв пакетів.'] },
        { symptom: 'На Citrix-сервері Користувач B отримав права ERP Користувача A', causes: ['`Identity Collector` бачить один спільний IP Citrix — останній вхід перезаписав попереднього!'], resolution: ['Встановіть Check Point **Terminal Servers Identity Agent** (`MUH` поділ по діапазонах портів).'] }
      ],
      interviewQA: [
        { q: 'Чому Identity Awareness ламається на Citrix / Terminal Server без окремого Terminal Servers Identity Agent?', a: 'Мережеві джерела маплять `1 IP -> 1 User`; на сервері з 40 користувачами останній логін перезаписує всіх. TS Agent виділяє унікальні діапазони портів на кожного користувача (`(IP + Port) -> User`).', difficulty: 'Principal' },
        { q: 'Чому краще використовувати Enterprise Subordinate CA для Outbound HTTPS Inspection замість самопідписаного CA на шлюзі?', a: 'Користувачі вже довіряють корпоративному AD CS Root, тож не треба вручну розсилати окремі сертифікати при кожній зміні кластера.', difficulty: 'Senior' },
        { q: 'Яка архітектурна перевага розділення `pdpd` і `pepd` на різних шлюзах Check Point?', a: '2 центральні шлюзи PDP приймають логіни з DC/ISE й передають готові дельти `IP -> Group` на десятки периметрових PEP-шлюзів, зменшуючи навантаження на контролери домену.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Обхід pinned-клієнтів і очищення запису `pdp`',
        objectives: ['Налаштувати Bypass для certificate-pinned утиліти.', 'Скинути застарілий запис `pdp monitor`.'],
        steps: ['Зафіксуйте `TLS alert` на скрипті з жорстким pinning при активній інспекції та перегляньте `cpstat https_inspection`.', 'Додайте Host/Category Bypass вище загального правила й перевірте успіх.', 'Перевірте `pdp monitor ip 10.20.40.15` та виконайте `pdp control revoke_ip 10.20.40.15`.']
      }
    },
    {
      title: 'Check Point HTTPS Inspection (`Outbound`/`Inbound` Proxy CA, TLS 1.3 i Bypass) + Identity Awareness (`IDC`/`pdpd`)',
      designBrief: 'Wdrażaj inspekcję HTTPS Outbound i Inbound z korporacyjnym Sub-CA i wyjątkami dla pinningu oraz buduj Identity Awareness na Identity Collector i Terminal Server Agent zamiast WMI AD Query.',
      overview: 'Bez **HTTPS Inspection** App Control i IPS nie widzą zaszyfrowanych ładunków, jednak uruchomienie deszyfrowania bez Sub-CA i wyjątków certificate pinning zatrzymuje aktualizacje i narzędzia API. Z kolei dobór właściwego źródła **Identity Awareness** (`Identity Collector` + `Terminal Servers Agent` przez `pdpd`/`pepd`) zapobiega mieszaniu tożsamości na Citrix/RDS.',
      keyConcepts: [
        { term: 'Outbound Proxy (`Sub-CA`) vs Inbound (`Server Cert`)', detail: 'Outbound korzysta z podrzędnego korporacyjnego CA rozesłanego przez GPO/MDM; Inbound używa prawdziwego klucza/certyfikatu serwera z DMZ.' },
        { term: 'Wykluczenia Updatable Categories i Certificate Pinning', detail: 'Umieszczaj reguły Bypass dla banków/aktualizacji/EDR ponad regułą inspekcji (`cpstat https_inspection`).' },
        { term: 'Demony Identity Awareness: `pdpd` i `pepd`', detail: '`pdpd` zbiera logowania i rozsyła tabele `IP -> User/Group` do zdalnych bramek `pepd` (`PDP/PEP Sharing`).' },
        { term: 'Identity Collector vs AD Query i Terminal Servers (MUH)', detail: 'Zastąp obciążający WMI (`AD Query`) lekkim `Identity Collector` i instaluj **Terminal Server Agent** na Citrix/RDS, inaczej ostatnie logowanie nadpisze innych użytkowników tego samego IP!' }
      ],
      architectureDetails: [
        'Wsparcie TLS 1.3 od R81.20+ oraz kontrola liczników błędów `cpstat https_inspection`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: NIGDY nie włączaj Outbound HTTPS Inspection przed pełnym wdrożeniem korporacyjnego Outbound CA w Windows, macOS i Linux (`/etc/pki`) — rozpoczynaj pilotaż od wąskiej grupy Access Role!',
        'Priorytety źródeł `pdpd` oraz rozsądne TTL wykluczające stare wpisy po rotacji DHCP.',
        'Deterministyczny rollback: trzymaj nadrzędną regułę Bypass na szczycie polityki HTTPS Inspection lub wyłącz wadliwe źródło PDP bez zatrzymywania `fw`.'
      ],
      cliTitles: [
        'Kontrola liczników HTTPS Inspection i mapowań użytkowników `pdp`/`pep`',
        'Status połączeń PDP, timeouty i ręczne czyszczenie starego IP'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `cpstat https_inspection` rejestruje poprawną inspekcję i wykluczenia, a `pdp monitor ip 10.20.40.15` zwraca użytkownika i grupy z `Identity Collector`.',
      comparisonTable: {
        title: 'Porównanie źródeł tożsamości Check Point',
        headers: ['Źródło', 'Obciążenie DC / Protokół', 'Wsparcie wspólnego RDS/Citrix', 'Zalecana rola'],
        rows: [
          ['Identity Collector (IDC)', 'Niskie (Security Event / Syslog / ISE)', 'Nie (wymaga IDC + TS Agent)', '**Główne** źródło dla AD i NAC'],
          ['AD Query (Legacy WMI)', 'Wysoki polling WMI/DCOM', 'Nie', 'Przestarzałe; wrażliwe na hardening WinRM'],
          ['Terminal Server Identity Agent', 'Lekki agent na RDS/Citrix', '**Tak (tryb `MUH`)**', 'Obowiązkowe dla farm Citrix VDI / Windows RDS'],
          ['Captive Portal', 'Formularz HTTP/SAML/RADIUS', 'Jeden użytkownik na przeglądarkę', 'Sieci gościnne i BYOD']
        ]
      },
      troubleshooting: [
        { symptom: 'Kontenery/hosty Linux i `pip`/`curl` zwracają `CERTIFICATE_VERIFY_FAILED` po uruchomieniu HTTPS Inspection', causes: ['Certyfikat Sub-CA wdrożono przez GPO tylko na Windows, bez `/etc/ssl/certs` na Linuksie ani Python `certifi`.'], resolution: ['Wgraj CA na hosty Linux (`update-ca-certificates`) lub utwórz regułę Bypass do repozytoriów pakietów.'] },
        { symptom: 'Na serwerze Citrix Użytkownik B uzyskał uprawnienia ERP Użytkownika A', causes: ['`Identity Collector` przypisuje 1 użytkownika do współdzielonego IP Citrix — ostatni login nadpisuje poprzednich!'], resolution: ['Wdróż Check Point **Terminal Servers Identity Agent** (podział `MUH` po zakresach portów).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Identity Awareness zawodzi na serwerach Citrix / RDS bez dedykowanego Terminal Servers Identity Agent?', a: 'Źródła sieciowe mapują `1 IP -> 1 User`; na hoście współdzielonym przez 40 osób ostatnie logowanie nadpisuje wszystkich. TS Agent przydziela unikalne zakresy portów na sesję (`(IP + Port) -> User`).', difficulty: 'Principal' },
        { q: 'Dlaczego w Outbound HTTPS Inspection lepiej użyć Enterprise Subordinate CA niż samopodpisanego CA z bramki?', a: 'Stacje robocze już ufają firmowemu Root CA w AD CS, co eliminuje ręczną dystrybucję nowych certyfikatów przy każdej wymianie klastra.', difficulty: 'Senior' },
        { q: 'Jaką korzyść daje rozdzielenie ról `pdpd` i `pepd` w dużym środowisku Check Point?', a: '2 centralne bramki PDP zbierają zdarzenia logowania z DC/ISE i rozsyłają zwięzłe delty `IP -> Group` do dziesiątek bramek PEP, odciążając kontrolery domeny.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Wyjątek Bypass dla pinningu i czyszczenie wpisu `pdp`',
        objectives: ['Dodać Bypass dla narzędzia z certificate pinning.', 'Usunąć nieaktualny wpis `pdp monitor`.'],
        steps: ['Zaobserwuj `TLS alert` na skrypcie z pinningiem podczas inspekcji i sprawdź `cpstat https_inspection`.', 'Dodaj regułę Bypass powyżej inspekcji i zweryfikuj poprawne połączenie.', 'Sprawdź `pdp monitor ip 10.20.40.15` i uruchom `pdp control revoke_ip 10.20.40.15`.']
      }
    }
  );

  // -------------------------------------------------------------------------
  // 16. svc-cp-vs-panos-fortigate-matrix
  // -------------------------------------------------------------------------
  regTopic(
    'svc-cp-vs-panos-fortigate-matrix',
    {
      title: 'Діагностика Check Point R82 (`cpview`/`zdebug`) та глибоке порівняння: Check Point vs Palo Alto PAN-OS vs FortiGate',
      designBrief: 'Миттєво знаходьте причини дропів через cpview і fw ctl zdebug + drop, безпечно виконуйте Gaia Snapshots / відкат JHF Take і порівнюйте архітектури Check Point R82, PAN-OS та FortiOS 7.6.',
      overview: 'Порівняння **Check Point R82**, **Palo Alto PAN-OS** і **Fortinet FortiOS 7.6** вимагає знання ключових відмінностей: конвеєрів NAT/Policy, механізмів прискорення (**SecureXL** проти **PAN SP3** проти **NP7 ASIC**) та живого траблшутингу (**`cpview` / `fw ctl zdebug + drop`** проти **`show counter global`** проти **`diagnose debug flow`**).',
      keyConcepts: [
        { term: 'Тріада діагностики: `cpview` + `fw ctl zdebug + drop`', detail: '`cpview` показує навантаження по ядрах і дропи в реальному часі без навантаження; `fw ctl zdebug -m fw + drop` миттєво друкує причини дропів ядра (1 МБ буфер, авто-скидання по Ctrl+C).' },
        { term: 'Оновлення Gaia (`CPUSE`/`Blink`), Snapshots та JHF Take', detail: 'Перевіряйте вільний простір у Volume Group (`vgs` — НЕ лише `df -h`!) перед `add snapshot`, і застосовуйте `installer uninstall` для відкату Hotfix Accumulator (`Take`).' },
        { term: 'Програмне прискорення (`SecureXL`) проти спецчипів (`SP3`/`NP7`)', detail: 'Check Point масштабується через x86 CoreXL + UPPAK/Maestro; Palo Alto покладається на однопрохідний SP3; FortiGate розвантажує IPsec/VXLAN/L4 безпосередньо в NP7 ASIC.' },
        { term: 'Контраст керування (`SmartConsole/MDS` проти `Panorama/SCM` проти `FortiManager`)', detail: 'Check Point чітко відділяє `Publish` бази від `Install Policy` та оцінює правила за **Pre-NAT** адресами.' }
      ],
      architectureDetails: [
        'Коли переважає кожна платформа: Check Point R82 — у складному MDS/Maestro та глибокому `fw monitor`; Palo Alto — у App-ID і SP3; FortiGate — у SD-WAN SLA та NP7.',
        'Передумови та попередження про ризик: не запускайте важкий `fw ctl debug -buf 32768` на завантаженому шлюзі (беріть `zdebug`) і обовʼязково перевіряйте `vgs` Free PE перед Gaia Snapshot!',
        'Перевірка вільного місця під час збору `cpinfo -z -o /var/log/tmp/case.cpinfo.gz` із подальшим прибиранням.',
        'Детермінований відкат: для JHF — `installer uninstall <pkg>`; для мажорного оновлення R81.20->R82 — `set snapshot revert <pre_snap>` на Standby спочатку.'
      ],
      cliTitles: [
        'Check Point `fw ctl zdebug + drop`, перевірка `vgs` під Snapshot та міжвендорна шпаргалка',
        'Перевірка рівня JHF Take, експорт історії `cpview` і статус ClusterXL'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `fw ctl zdebug + drop` виявляє точну причину дропу за секунди, `vgs` підтверджує `>= 20%` вільних PE перед знімком, а `cpinfo -y all` показує ідентичний JHF Take на обох вузлах.',
      comparisonTable: {
        title: 'Матриця архітектур NGFW: Check Point R82 vs PAN-OS vs FortiGate',
        headers: ['Вимір', 'Check Point R82', 'Palo Alto PAN-OS', 'Fortinet FortiOS 7.6'],
        rows: [
          ['Прискорення dataplane', '`SecureXL` (`KPPAK`/`UPPAK`) + `CoreXL`', 'Окремий DP + однопрохідний **SP3**', 'Спеціалізовані ASIC **NP7 / SPU** + CP9'],
          ['Оцінка правил і NAT IP', '**Pre-NAT** Src + **Pre-NAT** Dst VIP', '**Pre-NAT** IP + **Post-NAT** Dest Zone', 'Обʼєкт **VIP** у правилі (або Central NAT)'],
          ['Нативна модель VPN', 'Domain-Based Communities + `vpntX` VTI', 'Route-Based `tunnel.X` (без Proxy-ID політик)', 'Route-Based `ipsec-interface` + SD-WAN SLA'],
          ['Архітектура HA', 'ClusterXL (`cphaprob`) + Maestro', 'Active/Passive (`HA1`/`HA2`) & A/A (`HA3`)', 'FGCP Active/Passive & FGSP'],
          ['CLI трасування дропів', '`fw ctl zdebug + drop` / `fw monitor`', '`show counter global` / `packet-diag`', '`diagnose debug flow` / `diagnose sniffer`']
        ]
      },
      troubleshooting: [
        { symptom: 'Створення Gaia Snapshot падає з помилкою `Not enough free space in Volume Group vg_splat` попри вільні гігабайти в `df -h`', causes: ['Знімки LVM беруть нерозподілені Physical Extents (`Free PE` у `vgs`), а не вільне місце всередині файлової системи `/var/log`.'], resolution: ['Перевірте `vgs` і видаліть старі непотрібні знімки через `clish -c "delete snapshot <old>"`.'] },
        { symptom: '`fw ctl zdebug + drop` фіксує `First packet isn’t SYN`', causes: ['Асиметрична маршрутизація на L3-комутаторах або збій синхронізації ClusterXL Sync.'], resolution: ['Перевірте `cphaprob -a if`, `cphaprob syncstat` і симетрію маршрутів на ToR.'] }
      ],
      interviewQA: [
        { q: 'Порівняйте оцінку Destination NAT у Check Point R82, PAN-OS та FortiGate — чому міграції правил найчастіше ламаються тут?', a: 'Check Point перевіряє Pre-NAT VIP (`203.0.113.50`); PAN-OS перевіряє Pre-NAT VIP + Post-NAT Dest Zone; FortiGate (без Central NAT) вимагає самого обʼєкта VIP як Destination. Пряме копіювання правил 1:1 миттєво блокує вхідний NAT.', difficulty: 'Architect' },
        { q: 'Чому `add snapshot` у Gaia може впасти через нестачу місця, коли `df -h` показує 100 ГБ вільного місця в `/var/log`?', a: 'Снепшоти LVM потребують неформатованих Physical Extents у Volume Group (`vgs`), а не вільного місця всередині файлової системи `/var/log`.', difficulty: 'Principal' },
        { q: 'Чому `fw ctl zdebug + drop` безпечніший на продакшні за `fw ctl debug`?', a: '`zdebug` використовує фіксований 1 МБ кільцевий буфер і автоматично скидає всі debug-прапорці після натискання Ctrl+C.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Пошук тихих дропів через `fw ctl zdebug + drop` та переклад NAT-правил',
        objectives: ['Захопити `First packet isn’t SYN` через `zdebug`.', 'Записати правило DNAT для трьох вендорів.'],
        steps: ['Надішліть поодинокий TCP `ACK` через тестовий Check Point VE під `fw ctl zdebug -m fw + drop`.', 'Перевірте `vgs` і `show snapshots`.', 'Опишіть правило для `203.0.113.50:443 -> 172.16.50.10:8443` у синтаксисі Check Point, PAN-OS та FortiOS.']
      }
    },
    {
      title: 'Diagnostyka Check Point R82 (`cpview`/`zdebug`) i głębokie porównanie: Check Point vs Palo Alto PAN-OS vs FortiGate',
      designBrief: 'Błyskawicznie namierzaj powody odrzuceń za pomocą cpview i fw ctl zdebug + drop, bezpiecznie twórz Gaia Snapshots / wycofuj JHF Take oraz porównuj architektury Check Point R82, PAN-OS i FortiOS 7.6.',
      overview: 'Zestawienie **Check Point R82**, **Palo Alto PAN-OS** i **Fortinet FortiOS 7.6** wymaga znajomości kluczowych różnic: kolejności NAT/Policy, mechanizmów akceleracji (**SecureXL** vs **PAN SP3** vs **NP7 ASIC**) oraz narzędzi diagnostycznych (**`cpview` / `fw ctl zdebug + drop`** vs **`show counter global`** vs **`diagnose debug flow`**).',
      keyConcepts: [
        { term: 'Duet diagnostyczny: `cpview` + `fw ctl zdebug + drop`', detail: '`cpview` monitoruje obciążenie per rdzeń i odrzucenia na żywo bez narzutu; `fw ctl zdebug -m fw + drop` wypisuje powody odrzuceń jądra (bezpieczny bufor 1 MB, reset po Ctrl+C).' },
        { term: 'Aktualizacje Gaia (`CPUSE`/`Blink`), Snapshots i JHF Take', detail: 'Weryfikuj wolne PE w Volume Group (`vgs` — NIE tylko `df -h`!) przed `add snapshot`, a poprawki JHF cofaj przez `installer uninstall`.' },
        { term: 'Akceleracja programowa (`SecureXL`) vs układy specjalizowane (`SP3`/`NP7`)', detail: 'Check Point skaluje się przez x86 CoreXL + UPPAK/Maestro; Palo Alto używa jednoprzebiegowego SP3; FortiGate odciąża IPsec/VXLAN/L4 sprzętowo w układach NP7 ASIC.' },
        { term: 'Kontrast zarządzania (`SmartConsole/MDS` vs `Panorama/SCM` vs `FortiManager`)', detail: 'Check Point rozdziela `Publish` bazy od `Install Policy` i ocenia reguły według adresów **Pre-NAT**.' }
      ],
      architectureDetails: [
        'Gdzie wygrywa każda z platform: Check Point R82 w złożonym MDS/Maestro i głębokim `fw monitor`; Palo Alto w App-ID i SP3; FortiGate w SD-WAN SLA i wydajności NP7.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie uruchamiaj ciężkiego `fw ctl debug -buf 32768` na obciążonej bramce (używaj `zdebug`) i zawsze sprawdzaj `vgs` Free PE przed Gaia Snapshot!',
        'Kontrola wolnego miejsca podczas zbierania `cpinfo -z -o /var/log/tmp/case.cpinfo.gz` i usuwanie starych paczek.',
        'Deterministyczny rollback: dla JHF — `installer uninstall <pkg>`; dla dużej migracji R81.20->R82 — `set snapshot revert <pre_snap>` najpierw na Standby.'
      ],
      cliTitles: [
        'Check Point `fw ctl zdebug + drop`, kontrola `vgs` przed Snapshotem i ściąga wielowendorowa',
        'Weryfikacja poziomu JHF Take, eksport historii `cpview` i status ClusterXL'
      ],
      expected: 'Simulated evidence (Przykładowy wynik testu): `fw ctl zdebug + drop` wskazuje przyczynę dropa w kilka sekund, `vgs` potwierdza `>= 20%` wolnych PE przed snapshotem, a `cpinfo -y all` wykazuje identyczny JHF Take na obu węzłach.',
      comparisonTable: {
        title: 'Macierz architektur NGFW: Check Point R82 vs PAN-OS vs FortiGate',
        headers: ['Wymiar', 'Check Point R82', 'Palo Alto PAN-OS', 'Fortinet FortiOS 7.6'],
        rows: [
          ['Akceleracja dataplane', '`SecureXL` (`KPPAK`/`UPPAK`) + `CoreXL`', 'Osobny DP + jednoprzebiegowy **SP3**', 'Dedykowane ASIC **NP7 / SPU** + CP9'],
          ['Ocena reguł i NAT IP', '**Pre-NAT** Src + **Pre-NAT** Dst VIP', '**Pre-NAT** IP + **Post-NAT** Dest Zone', 'Obiekt **VIP** w regule (lub Central NAT)'],
          ['Natywny model VPN', 'Domain-Based Communities + `vpntX` VTI', 'Route-Based `tunnel.X` (bez Proxy-ID polityk)', 'Route-Based `ipsec-interface` + SD-WAN SLA'],
          ['Architektura HA', 'ClusterXL (`cphaprob`) + Maestro', 'Active/Passive (`HA1`/`HA2`) & A/A (`HA3`)', 'FGCP Active/Passive & FGSP'],
          ['CLI śledzenia dropów', '`fw ctl zdebug + drop` / `fw monitor`', '`show counter global` / `packet-diag`', '`diagnose debug flow` / `diagnose sniffer`']
        ]
      },
      troubleshooting: [
        { symptom: 'Tworzenie Gaia Snapshot zawodzi komunikatem `Not enough free space in Volume Group vg_splat` mimo wolnych GB w `df -h`', causes: ['Migawki LVM alokują nieprzydzielone Physical Extents (`Free PE` w `vgs`), a nie wolne bloki systemu plików `/var/log`.'], resolution: ['Sprawdź `vgs` i skasuj stare nieużywane migawki przez `clish -c "delete snapshot <old>"`.'] },
        { symptom: '`fw ctl zdebug + drop` zgłasza `First packet isn’t SYN`', causes: ['Asymetria routingu na przełącznikach L3 lub przerwanie synchronizacji ClusterXL Sync.'], resolution: ['Sprawdź `cphaprob -a if`, `cphaprob syncstat` i symetrię tras na ToR.'] }
      ],
      interviewQA: [
        { q: 'Porównaj ocenę Destination NAT w Check Point R82, PAN-OS i FortiGate — dlaczego migracje najczęściej psują się właśnie tu?', a: 'Check Point sprawdza Pre-NAT VIP (`203.0.113.50`); PAN-OS sprawdza Pre-NAT VIP + Post-NAT Dest Zone; FortiGate (bez Central NAT) wymaga samego obiektu VIP jako Destination. Ślepa translacja 1:1 natychmiast odcina ruch DNAT.', difficulty: 'Architect' },
        { q: 'Dlaczego `add snapshot` w Gaia potrafi zgłosić brak miejsca, gdy `df -h` pokazuje 100 GB wolnego w `/var/log`?', a: 'Migawki LVM korzystają z nieprzydzielonych Physical Extents w Volume Group (`vgs`), a nie z wolnego miejsca wewnątrz zamontowanego systemu plików `/var/log`.', difficulty: 'Principal' },
        { q: 'Dlaczego `fw ctl zdebug + drop` jest bezpieczniejszy w produkcji niż zwykły `fw ctl debug`?', a: '`zdebug` rezerwuje jedynie mały bufor 1 MB i samoczynnie wyłącza flagi debugowania po przerwaniu polecenia klawiszami Ctrl+C.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Namierzanie cichych dropów w `fw ctl zdebug + drop` i translacja reguł NAT',
        objectives: ['Przechwycić `First packet isn’t SYN` przez `zdebug`.', 'Zapisać tę samą regułę DNAT u trzech wendorów.'],
        steps: ['Wyślij pojedynczy pakiet TCP `ACK` przez labowy Check Point VE pod `fw ctl zdebug -m fw + drop`.', 'Sprawdź `vgs` oraz `show snapshots`.', 'Rozpisz regułę dla `203.0.113.50:443 -> 172.16.50.10:8443` w składni Check Point, PAN-OS i FortiOS.']
      }
    }
  );
})();
