// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module E Localization (15 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic (NO regCat).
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
    'evpn-route-types',
    {
      name: 'Типи маршрутів EVPN та інтерпретація маршрутів',
      summary:
        'Експертне володіння EVPN Route Types 1–5 (RFC 7432/8365/9136/8584), декодуванням NLRI, MAC Mobility, Extended Communities Router MAC та Encapsulation, відмінностями NX-OS і RFC, читанням таблиць BGP/L2RIB, діагностикою відсутніх/неімпортованих/застарілих маршрутів і комплексними вправами з інтерпретації.'
    },
    {
      name: 'Typy tras EVPN i interpretacja tras',
      summary:
        'Ekspercka znajomość EVPN Route Types 1–5 (RFC 7432/8365/9136/8584), dekodowania NLRI, MAC Mobility, Extended Communities Router MAC i Encapsulation, różnic NX-OS vs RFC, odczytu tabel BGP/L2RIB, diagnostyki tras brakujących/niezaimportowanych/nieaktualnych oraz zaawansowanych ćwiczeń interpretacyjnych.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-rt-route-types-applicability
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-route-types-applicability',
    {
      title: 'Застосовність EVPN Route Types 1–5: чому здоровій фабриці не потрібні всі типи маршрутів',
      designBrief:
        'Побудуйте архітектурну матрицю застосовності для Route Types 1–5 за RFC 7432 та RFC 9136, щоб миттєво визначати, які типи маршрутів мають бути в конкретній топології NX-OS, а які відсутні цілком законно.',
      overview:
        'Однією з найпоширеніших діагностичних помилок інженерів під час першого перегляду `show bgp l2vpn evpn` у фабриці Cisco Nexus 9000 є припущення, що здоровий control plane EVPN обовʼязково повинен містити всі пʼять типів маршрутів (від 1 до 5). Насправді **EVPN Route Types залежать від увімкнених функцій, а не є універсально обовʼязковими**. Стандартна фабрика **vPC Anycast VTEP** із Symmetric IRB, яка використовує **Ingress Replication** або **Underlay Multicast BUM**, абсолютно штатно працює з **Route Types 2, 3 і 5** (або навіть лише з Types 2 і 3 у суто L2-фабриках), тоді як **Route Types 1 і 4 повністю відсутні**, оскільки vPC замінює 10-байтні Ethernet Segment Identifiers (ESI) спільною вторинною адресою Anycast VTEP та синхронізацією через Peer-Link. Натомість фабрика **EVPN Multi-Homing (ESI-LAG)** генерує Types 1 і 4 для кожного мультипідключеного port-channel, а суто L2-фабрика без IRB і зовнішніх Border-маршрутів може не мати жодного Type 5.',
      keyConcepts: [
        {
          term: 'Матриця L2-only проти Symmetric IRB та зовнішнього Border',
          detail: 'Суто Layer 2 фабрика VXLAN EVPN (без SVI/L3VNI) потребує **Type 2 (MAC-only)** для unicast-комутації та **Type 3 (IMET)** при використанні Ingress Replication. Увімкнення Symmetric IRB додає **Type 2 (MAC/IP)** для маршрутизації хостів `/32`/`/128`, а підключення зовнішнього L3Out/Border або анонс підмереж додає **Type 5 (IP Prefix)**.'
        },
        {
          term: 'Чому Route Types 1 і 4 відсутні в Cisco vPC Anycast VTEP',
          detail: 'RFC 7432 визначає Route Type 1 (Ethernet A-D) і Route Type 4 (Ethernet Segment) спеціально для **мультипідключення на базі ESI** (aliasing, mass withdrawal і вибір DF). У Cisco NX-OS **vPC Anycast VTEP** обидва партнери vPC поділяють одну логічну вторинну IP-адресу NVE (`10.255.254.1`) і синхронізують MAC/ARP/split-horizon через vPC Peer-Link, тож ESI залишається `0`, а Types 1/4 ніколи не генеруються.'
        },
        {
          term: 'Присутність Type 3 IMET у Multicast проти Ingress Replication',
          detail: 'У Cisco NX-OS 10.4(x) налаштування `ingress-replication protocol bgp` під L2VNI змушує кожен VTEP генерувати маршрут **Type 3 IMET** з PMSI Tunnel Attribute (Ingress Replication). За використання **Underlay ASM/Bidir Multicast (`mcast-group`)** NX-OS будує дерево BUM через PIM/IGMP в underlay, і Type 3 зазвичай не потрібен для реплікації BUM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектурна базова модель застосовності',
          detail: 'Перш ніж оголосити маршрут «зниклим», класифікуйте фабрику за чотирма осями: (1) режим резервування (vPC Anycast VTEP проти EVPN ESI Multi-Homing чи окремого Leaf), (2) масштаб пересилання (L2-only VNI проти Symmetric IRB L3VNI), (3) режим реплікації BUM (Ingress Replication проти Underlay Multicast) і (4) зовнішня звʼязність (Border Leaf L3Out / DCI).'
        },
        {
          title: 'Очікування для одиночного Leaf проти мультипідключеного Leaf',
          detail: 'Навіть у фабриці EVPN ESI Multi-Homing (`evpn esi multihoming`) одиночно підключені серверні порти зберігають `ESI = 0000.0000.0000.0000.0000` і не генерують Type 1 або Type 4 — їх створюють лише port-channel із ненульовим `ethernet-segment` ESI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `evpn esi multihoming` на комутаторі з `feature vpc`, щоб «змусити» BGP генерувати маршрути Type 1/4. NX-OS розглядає vPC Anycast VTEP та EVPN ESI Multi-Homing як взаємовиключні площини керування на тій самій парі Leaf; їх змішування призводить до відмови NVE/port-channel або петель BUM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Завжди знімайте `checkpoint pre-evpn-rt-audit` та фіксуйте лічильники `show bgp l2vpn evpn summary` / `show nve peers` перед зміною режимів реплікації `member vni` або RT; у разі деградації BUM чи L3 виконайте `rollback running-config checkpoint pre-evpn-rt-audit`.'
        }
      ],
      cliTitles: [
        'Аудит наявності типів маршрутів у BGP EVPN та режимах NVE (Simulated evidence)',
        'Перевірка законної відсутності Types 1/4 на здоровому vPC Anycast Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): у здоровій фабриці Cisco NX-OS 10.4(x) vPC Anycast VTEP з Ingress Replication і Symmetric IRB команди `show bgp l2vpn evpn route-type 2`, `route-type 3` і `route-type 5` повертають заповнені записи NLRI, тоді як `route-type 1` і `route-type 4` законно повертають нуль записів без впливу на пересилання чи відмовостійкість.',
      comparisonTable: {
        title: 'Матриця застосовності EVPN Route Types 1–5 (Cisco NX-OS 10.4(x))',
        headers: ['Тип маршруту', 'Назва за RFC', 'Потрібен у vPC Anycast VTEP?', 'Потрібен у EVPN ESI-MH?', 'Основна роль у пересиланні / керуванні'],
        rows: [
          ['Type 1', 'Ethernet Auto-Discovery (per-ESI / per-EVI)', 'Ні (очікується 0 маршрутів)', 'Так (для кожного мультипідключеного ESI)', 'Aliasing ECMP, Mass Withdrawal, Split-Horizon'],
          ['Type 2 (MAC)', 'MAC/IP Advertisement (IP len = 0)', 'Так (усі L2VNI)', 'Так (усі L2VNI)', 'Віддалена досяжність L2 MAC через L2VNI'],
          ['Type 2 (MAC/IP)', 'MAC/IP Advertisement (IP len = 32/128)', 'Так (з IRB + ARP suppression)', 'Так (з IRB + ARP suppression)', 'Досяжність хоста /32 або /128 L3 + кеш придушення ARP'],
          ['Type 3', 'Inclusive Multicast Ethernet Tag (IMET)', 'Так з Ingress Replication; Ні з ASM/Bidir', 'Так з Ingress Replication', 'Автовиявлення віддалених VTEP для списку реплікації BUM'],
          ['Type 4', 'Ethernet Segment (ES)', 'Ні (очікується 0 маршрутів)', 'Так (для кожного мультипідключеного ESI)', 'Виявлення ESI та вибір Designated Forwarder (DF)'],
          ['Type 5', 'IP Prefix Route (RFC 9136)', 'Так (зовнішні/підмережні префікси в L3VNI)', 'Так (зовнішні/підмережні префікси в L3VNI)', 'Маршрутизація IPv4/IPv6 підмереж і зовнішнього L3Out через L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда експлуатації ескалує P1-інцидент зі скаргою: «BGP EVPN зламаний, бо таблиці Route Type 1 і Type 4 порожні»',
          causes: [
            'Фабрика розгорнута в режимі Cisco vPC Anycast VTEP (`interface nve1` із вторинною адресою Anycast на `loopback1`), який ніколи не використовує ESI чи Types 1/4.',
            'Чеклист скопійовано із середовища EVPN ESI Multi-Homing або Junos/Arista ESI-LAG без урахування архітектури NX-OS vPC.'
          ],
          resolution: [
            'Перевірте `show vpc brief` і `show nve interface nve 1 detail`, щоб підтвердити режим vPC Anycast VIP.',
            'Верифікуйте робочий трафік через `route-type 2`, `route-type 3` (якщо IR), `route-type 5` та `show nve peers`, не шукаючи Type 1/4.'
          ]
        },
        {
          symptom: 'Leaf у фабриці з Ingress Replication отримує нуль BUM-трафіку в L2VNI 10010 попри активну сесію BGP EVPN',
          causes: [
            'На частині Leaf для L2VNI 10010 налаштовано `mcast-group`, а на інших — `ingress-replication protocol bgp`, що спричинило неузгоджену генерацію Type 3 IMET.',
            'Маршрут Type 3 IMET відфільтровано route-map або відсутній `route-target` L2VNI.'
          ],
          resolution: [
            'Уніфікуйте режим BUM на всіх VTEP для VNI 10010 (`show nve vni 10010 detail`).',
            'Перевірте `show bgp l2vpn evpn route-type 3`, щоб кожен залучений VTEP генерував та імпортував маршрут `[3]:[0]:[32]:[<VTEP-IP>]`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в здоровій фабриці Cisco Nexus 9000 vPC EVPN зазвичай показує нуль записів Route Type 1 і Route Type 4?',
          a: 'B1-B2: Оскільки Cisco vPC використовує спільну IP-адресу Anycast VTEP і Peer-Link замість ESI multi-homing, тож Types 1 і 4 не потрібні. Деталі Senior: Route Types 1 і 4 за RFC 7432 існують для керування 10-байтними ESI (aliasing, mass withdrawal, вибір DF). У NX-OS vPC Anycast VTEP обидва партнери ділять одну вторинну IP-адресу NVE та синхронізують MAC/ARP/BUM split-horizon через CFS по vPC Peer-Link, залишаючи ESI = 0.',
          difficulty: 'Foundation'
        },
        {
          q: 'За якого саме дизайну фабрики здоровий VXLAN EVPN Leaf може мати Route Type 2 без Route Type 3 і Route Type 5?',
          a: 'B1-B2: Суто L2-фабрика з underlay multicast для BUM і без L3VNI чи зовнішнього маршрутизування потребує лише Route Type 2. Деталі Senior: Якщо `member vni 10010` використовує `mcast-group 239.1.1.10` замість `ingress-replication protocol bgp`, реплікація BUM покладається на дерева PIM/IGMP в underlay, а не на Type 3 IMET; за відсутності SVI/L3VNI і Border L3Out не створюються ані Type 2 MAC/IP, ані Type 5 IP Prefix.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому інженер може бачити записи Route Type 2 MAC-only для VLAN за повної відсутності Route Type 2 MAC/IP?',
          a: 'B1-B2: Або у VLAN немає активного L3 Anycast Gateway SVI / придушення ARP, або хости мовчать на рівні Layer 3. Деталі Senior: MAC-only Type 2 запускається щойно bridge domain вивчає джерело MAC у L2RIB. Для комбінованого маршруту MAC/IP потрібен L3 SVI (з `fabric forwarding mode anycast-gateway`) або кеш придушення ARP (`host-reachability protocol bgp` + `suppress-arp`), що фіксує обмін ARP/ND для цього IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як запобігти тому, щоб молодший інженер NOC помилково діагностував відсутній тип маршруту в автоматизованій перевірці здоровʼя?',
          a: 'B1-B2: Будуйте перевірки валідації під профіль фабрики, а не вимагайте сліпо всі пʼять типів маршрутів EVPN. Деталі Senior: Закладіть намір топології в перевірки до/після змін: вимагайте Type 1/4 лише на вузлах із ненульовими ESI, Type 3 лише на VNI з `ingress-replication protocol bgp`, Type 5 лише у VRF з експортом підмереж чи Border-префіксів, і завжди перевіряйте паритет імпорту L2VNI/L3VNI RT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Класифікація очікуваних типів маршрутів для чотирьох профілів фабрики',
        objectives: [
          'Зіставити чотири реальні профілі фабрики NX-OS із точним набором Route Types 1–5 у BGP',
          'Відрізняти законну відсутність Type 1/4/3/5 від реальних збоїв control plane'
        ],
        steps: [
          'Профіль A (vPC Anycast VTEP + Underlay ASM Multicast + L2-only): перелічіть очікувані типи маршрутів і поясніть відсутність Types 1, 3, 4 та 5.',
          'Профіль B (vPC Anycast VTEP + Ingress Replication + Symmetric IRB + Border Leaf L3Out): перевірте обовʼязковість Types 2, 3 і 5.',
          'Профіль C (EVPN ESI Multi-Homing + Ingress Replication + Symmetric IRB): перевірте появу всіх пʼяти Route Types 1–5 і задокументуйте тригер кожного.'
        ]
      }
    },
    {
      title: 'Zastosowanie EVPN Route Types 1–5: dlaczego zdrowa fabryka nie potrzebuje każdego typu trasy',
      designBrief:
        'Zbuduj architektoniczną macierz zastosowania dla Route Types 1–5 według RFC 7432 i RFC 9136, aby natychmiast oceniać, które typy tras muszą występować w danej topologii NX-OS, a których brak jest całkowicie prawidłowy.',
      overview:
        'Jednym z najczęstszych błędów diagnostycznych przy pierwszym przeglądzie `show bgp l2vpn evpn` w fabryce Cisco Nexus 9000 jest założenie, że zdrowy control plane EVPN musi zawierać wszystkie pięć typów tras (1–5). W rzeczywistości **EVPN Route Types wynikają z włączonych funkcji, a nie są uniwersalnie obowiązkowe**. Standardowa fabryka **vPC Anycast VTEP** z Symmetric IRB, używająca **Ingress Replication** lub **Underlay Multicast BUM**, działa całkowicie poprawnie z **Route Types 2, 3 i 5** (a w czystych fabrykach L2 nawet wyłącznie z Types 2 i 3), podczas gdy **Route Types 1 i 4 są całkowicie nieobecne**, ponieważ vPC zastępuje 10-bajtowe identyfikatory Ethernet Segment Identifier (ESI) współdzielonym drugorzędnym adresem Anycast VTEP i synchronizacją przez Peer-Link. Natomiast fabryka **EVPN Multi-Homing (ESI-LAG)** generuje Types 1 i 4 dla każdego wielodostępnego port-channel, a czysto warstwa-2 rozciągnięta fabryka bez IRB ani zewnętrznego routingu Border może nie posiadać żadnych tras Type 5.',
      keyConcepts: [
        {
          term: 'Macierz L2-only vs Symmetric IRB vs zewnętrzny Border',
          detail: 'Fabryka VXLAN EVPN wyłącznie Layer 2 (bez SVI/L3VNI) wymaga **Type 2 (MAC-only)** do przełączania unicast oraz **Type 3 (IMET)** przy Ingress Replication. Włączenie Symmetric IRB dodaje **Type 2 (MAC/IP)** dla routingu hostów `/32`/`/128`, a dodanie zewnętrznego L3Out/Border lub rozgłaszania podsieci dodaje **Type 5 (IP Prefix)**.'
        },
        {
          term: 'Dlaczego Route Types 1 i 4 nie występują w Cisco vPC Anycast VTEP',
          detail: 'RFC 7432 definiuje Route Type 1 (Ethernet A-D) i Route Type 4 (Ethernet Segment) specjalnie dla **wielodostępowego podłączenia opartego na ESI** (aliasing, mass withdrawal i wybór DF). W Cisco NX-OS **vPC Anycast VTEP** obaj partnerzy vPC współdzielą jeden logiczny drugorzędny adres IP NVE (`10.255.254.1`) i synchronizują MAC/ARP/split-horizon przez vPC Peer-Link — ESI pozostaje `0`, a Types 1/4 nigdy nie powstają.'
        },
        {
          term: 'Obecność Type 3 IMET przy Multicast vs Ingress Replication',
          detail: 'W Cisco NX-OS 10.4(x) konfiguracja `ingress-replication protocol bgp` pod L2VNI wymusza na każdym VTEP wygenerowanie trasy **Type 3 IMET** z atrybutem PMSI Tunnel Attribute (Ingress Replication). Przy **Underlay ASM/Bidir Multicast (`mcast-group`)** NX-OS buduje drzewo BUM poprzez PIM/IGMP w underlay, więc Type 3 nie jest potrzebny do replikacji BUM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektoniczna linia bazowa zastosowania',
          detail: 'Zanim uznasz trasę za „brakującą”, sklasyfikuj fabrykę w czterech wymiarach: (1) tryb redundancji (vPC Anycast VTEP vs EVPN ESI Multi-Homing vs pojedynczy Leaf), (2) zakres przekazywania (L2-only VNI vs Symmetric IRB L3VNI), (3) tryb replikacji BUM (Ingress Replication vs Underlay Multicast) oraz (4) łączność zewnętrzna (Border Leaf L3Out / DCI).'
        },
        {
          title: 'Oczekiwania dla pojedynczego Leaf vs wielodostępnego Leaf',
          detail: 'Nawet w fabryce EVPN ESI Multi-Homing (`evpn esi multihoming`) pojedynczo podłączone porty serwerów zachowują `ESI = 0000.0000.0000.0000.0000` i nie generują tras Type 1 ani Type 4 — generują je tylko port-channel z niezerowym `ethernet-segment` ESI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `evpn esi multihoming` na przełączniku z aktywnym `feature vpc`, aby „wymusić” trasy Type 1/4 w BGP. NX-OS traktuje vPC Anycast VTEP i EVPN ESI Multi-Homing jako wzajemnie wykluczające się płaszczyzny sterowania na tej samej parze Leaf; ich mieszanie powoduje odrzucenie NVE/port-channel lub pętle BUM.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Zawsze wykonaj `checkpoint pre-evpn-rt-audit` oraz zapisz bazowe liczniki `show bgp l2vpn evpn summary` / `show nve peers` przed zmianą trybów replikacji `member vni` lub RT; w razie problemów z BUM lub L3 przywróć stan przez `rollback running-config checkpoint pre-evpn-rt-audit`.'
        }
      ],
      cliTitles: [
        'Audyt obecności typów tras w BGP EVPN i trybach NVE (Simulated evidence)',
        'Weryfikacja prawidłowego braku Types 1/4 na zdrowym vPC Anycast Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): w zdrowej fabryce Cisco NX-OS 10.4(x) vPC Anycast VTEP z Ingress Replication i Symmetric IRB polecenia `show bgp l2vpn evpn route-type 2`, `route-type 3` i `route-type 5` zwracają wypełnione wpisy NLRI, podczas gdy `route-type 1` i `route-type 4` prawidłowo zwracają zero wpisów bez wpływu na ruch ani przełączanie awaryjne.',
      comparisonTable: {
        title: 'Macierz zastosowania EVPN Route Types 1–5 (Cisco NX-OS 10.4(x))',
        headers: ['Typ trasy', 'Nazwa wg RFC', 'Wymagany w vPC Anycast VTEP?', 'Wymagany w EVPN ESI-MH?', 'Główna rola w płaszczyźnie danych / sterowania'],
        rows: [
          ['Type 1', 'Ethernet Auto-Discovery (per-ESI / per-EVI)', 'Nie (oczekiwane 0 tras)', 'Tak (dla każdego wielodostępnego ESI)', 'Aliasing ECMP, Mass Withdrawal, Split-Horizon'],
          ['Type 2 (MAC)', 'MAC/IP Advertisement (IP len = 0)', 'Tak (wszystkie L2VNI)', 'Tak (wszystkie L2VNI)', 'Zdalna osiągalność L2 MAC przez L2VNI'],
          ['Type 2 (MAC/IP)', 'MAC/IP Advertisement (IP len = 32/128)', 'Tak (z IRB + ARP suppression)', 'Tak (z IRB + ARP suppression)', 'Osiągalność hosta /32 lub /128 L3 + cache tłumienia ARP'],
          ['Type 3', 'Inclusive Multicast Ethernet Tag (IMET)', 'Tak przy Ingress Replication; Nie przy ASM/Bidir', 'Tak przy Ingress Replication', 'Autowykrywanie zdalnych VTEP dla listy replikacji BUM'],
          ['Type 4', 'Ethernet Segment (ES)', 'Nie (oczekiwane 0 tras)', 'Tak (dla każdego wielodostępnego ESI)', 'Wykrywanie ESI i elekcja Designated Forwarder (DF)'],
          ['Type 5', 'IP Prefix Route (RFC 9136)', 'Tak (prefiksy zewnętrzne/podsieci w L3VNI)', 'Tak (prefiksy zewnętrzne/podsieci w L3VNI)', 'Routing podsieci IPv4/IPv6 i zewnętrznego L3Out przez L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zespół operacyjny eskaluje incydent P1, twierdząc, że „BGP EVPN nie działa, bo tabele Route Type 1 i Type 4 są puste”',
          causes: [
            'Fabryka działa w trybie Cisco vPC Anycast VTEP (`interface nve1` z drugorzędnym adresem Anycast na `loopback1`), który nigdy nie używa ESI ani Types 1/4.',
            'Lista kontrolna została skopiowana ze środowiska EVPN ESI Multi-Homing lub Junos/Arista ESI-LAG bez uwzględnienia architektury NX-OS vPC.'
          ],
          resolution: [
            'Sprawdź `show vpc brief` i `show nve interface nve 1 detail`, potwierdzając tryb vPC Anycast VIP.',
            'Zweryfikuj ruch roboczy przez `route-type 2`, `route-type 3` (jeśli IR), `route-type 5` i `show nve peers` zamiast szukać Type 1/4.'
          ]
        },
        {
          symptom: 'Leaf w fabryce z Ingress Replication otrzymuje zero ruchu BUM w L2VNI 10010 mimo zdrowej sesji BGP EVPN',
          causes: [
            'Część Leaf ma skonfigurowane `mcast-group` dla L2VNI 10010, a inne `ingress-replication protocol bgp`, co powoduje niezgodną generację Type 3 IMET.',
            'Trasa Type 3 IMET została odfiltrowana przez route-map lub brakuje `route-target` L2VNI.'
          ],
          resolution: [
            'Ujednolić tryb BUM na wszystkich VTEP dla VNI 10010 (`show nve vni 10010 detail`).',
            'Sprawdź `show bgp l2vpn evpn route-type 3`, aby potwierdzić, że każdy uczestniczący VTEP generuje i importuje trasę `[3]:[0]:[32]:[<VTEP-IP>]`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zdrowa fabryka Cisco Nexus 9000 vPC EVPN zazwyczaj pokazuje zero wpisów Route Type 1 i Route Type 4?',
          a: 'B1-B2: Ponieważ Cisco vPC używa współdzielonego adresu Anycast VTEP i Peer-Link zamiast wielodostępności ESI, więc Types 1 i 4 nie są potrzebne. Szczegóły Senior: Route Types 1 i 4 według RFC 7432 służą do obsługi 10-bajtowych ESI (aliasing, mass withdrawal i elekcja DF). W NX-OS vPC Anycast VTEP oba przełączniki vPC współdzielą jeden drugorzędny adres NVE i synchronizują MAC/ARP/BUM split-horizon przez CFS na vPC Peer-Link, pozostawiając ESI = 0.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jakim dokładnie projekcie fabryki zdrowy VXLAN EVPN Leaf może mieć Route Type 2 bez Route Type 3 i Route Type 5?',
          a: 'B1-B2: Fabryka wyłącznie L2 z underlay multicast dla BUM oraz bez L3VNI ani zewnętrznego routingu potrzebuje tylko Route Type 2. Szczegóły Senior: Gdy `member vni 10010` korzysta z `mcast-group 239.1.1.10` zamiast `ingress-replication protocol bgp`, replikacja BUM używa drzew PIM/IGMP w underlay zamiast Type 3 IMET; bez SVI/L3VNI i Border L3Out nie powstają ani Type 2 MAC/IP, ani Type 5 IP Prefix.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego inżynier może widzieć wpisy Route Type 2 MAC-only dla sieci VLAN, podczas gdy brakuje wpisów Route Type 2 MAC/IP?',
          a: 'B1-B2: Albo sieć VLAN nie ma aktywnego interfejsu L3 Anycast Gateway SVI / tłumienia ARP, albo hosty milczą w warstwie L3. Szczegóły Senior: MAC-only Type 2 jest wyzwalane natychmiast po nauczeniu źródłowego MAC w L2RIB. Wygenerowanie łączonej trasy MAC/IP wymaga L3 SVI (z `fabric forwarding mode anycast-gateway`) lub pamięci podręcznej tłumienia ARP (`host-reachability protocol bgp` + `suppress-arp`), obserwującej wymianę ARP/ND dla danego IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zapobiec błędnej diagnozie brakującego typu trasy przez młodszego inżyniera NOC w zautomatyzowanym teście zdrowia?',
          a: 'B1-B2: Buduj testy walidacji pod profil fabryki zamiast ślepo wymagać wszystkich pięciu typów tras EVPN. Szczegóły Senior: Zakoduj intencję topologii w asercjach przed/po zmianie: wymagaj Type 1/4 tylko na węzłach z niezerowymi ESI, Type 3 tylko na VNI z `ingress-replication protocol bgp`, Type 5 tylko w VRF eksportujących podsieci lub prefiksy Border i zawsze sprawdzaj zgodność importu L2VNI/L3VNI RT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Klasyfikacja oczekiwanych typów tras dla czterech profili fabryki',
        objectives: [
          'Przyporządkować cztery rzeczywiste profile fabryk NX-OS do dokładnego podzbioru Route Types 1–5 w BGP',
          'Odróżniać celowy brak Type 1/4/3/5 od rzeczywistych awarii płaszczyzny sterowania'
        ],
        steps: [
          'Profil A (vPC Anycast VTEP + Underlay ASM Multicast + L2-only): wymień oczekiwane typy tras i wyjaśnij brak Types 1, 3, 4 oraz 5.',
          'Profil B (vPC Anycast VTEP + Ingress Replication + Symmetric IRB + Border Leaf L3Out): potwierdź obowiązkowość Types 2, 3 i 5.',
          'Profil C (EVPN ESI Multi-Homing + Ingress Replication + Symmetric IRB): potwierdź obecność wszystkich pięciu Route Types 1–5 i udokumentuj wyzwalacz każdego z nich.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. evpn5d2b-rt-type1-ethernet-ad
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type1-ethernet-ad',
    {
      title: 'Route Type 1 (Ethernet Auto-Discovery): Per-ESI та Per-EVI, Aliasing, Mass Withdrawal і межа vPC',
      designBrief:
        'Опануйте всі 13 операційних вимірів EVPN Route Type 1 — розмежовуючи Ethernet A-D per-ESI (Mass Withdrawal і Split-Horizon ESI Label) та Ethernet A-D per-EVI (All-Active Aliasing) і порівнюючи ESI-LAG із NX-OS vPC.',
      overview:
        '**Route Type 1 (Ethernet Auto-Discovery / Ethernet A-D)** за RFC 7432 розвʼязує три критичні задачі мультипідключення на **сегментах Ethernet на базі ESI** (не vPC): (1) **All-Active Aliasing** — дозволяє віддаленому VTEP балансувати трафік між усіма мультипідключеними PE одного ESI, навіть якщо лише один PE вивчив MAC хоста; (2) **Fast Mass Withdrawal** — відкликання одного маршруту Type 1 per-ESI при падінні port-channel замість видалення тисяч окремих Type 2 MAC; та (3) **Split-Horizon** — сигналізація **ESI Label (`0x0601`)**, щоб BUM-кадри, повернені до партнерського PE того самого ES, відкидалися. Принципово, що Type 1 має **два підтипи**, які розрізняються за **Ethernet Tag ID** (`0xFFFFFFFF` MAX-ET для per-ESI; `0` або VLAN/VNI тег для per-EVI).',
      keyConcepts: [
        {
          term: 'Виміри 1–3: Призначення, пристрій-генератор і умови',
          detail: '**Призначення**: забезпечити All-Active ECMP Aliasing, Mass Withdrawal та сигналізацію Split-Horizon між мультипідключеними PE. **Пристрій-генератор**: кожен PE/Leaf, що бере участь у ненульовому 10-байтному сегменті Ethernet (`ESI != 0`) — зокрема **EVPN ESI Multi-Homing** Leaf (`evpn esi multihoming`), а НЕ vPC Anycast VTEP. **Умови**: ненульовий ESI на активному LACP port-channel (`evpn multihoming` / `ethernet-segment`), port-channel у стані UP і щонайменше один активний L2VNI/EVI на транку.'
        },
        {
          term: 'Виміри 4–7: Поля NLRI, RD, RT та Next-Hop',
          detail: '**Поля NLRI**: `RD (8B) | ESI (10B) | Ethernet Tag ID (4B) | MPLS Label/VNI (3B)`. Для **Ethernet A-D per-ESI**: `Eth Tag = 0xFFFFFFFF` (`4294967295`) і Label = 0 (несе `ESI Label Extended Community 0x0601` для split-horizon). Для **Ethernet A-D per-EVI**: `Eth Tag = 0` (VLAN-based) або VLAN ID (VLAN-aware bundle) і Label = L2VNI. **RD**: per-ES/шасі RD (per-ESI) або L2VNI EVI RD (per-EVI). **RT**: усі RT L2VNI на ES (per-ESI) або RT конкретного L2VNI (per-EVI). **Next-hop**: унікальний VTEP Primary IP (PIP) генеруючого Leaf (ніколи не спільний Anycast VIP).'
        },
        {
          term: 'Виміри 8–9: Звʼязок із Data Plane та інтерпретація отримувачем',
          detail: '**Звʼязок із площиною пересилання**: віддалений VTEP будує список ECMP-суміжностей overlay на `{ESI, L2VNI}` до кожного VTEP, що анонсує валідні per-EVI + per-ESI Type 1 для цього ESI, привʼязуючи Type 2 MAC із цим ESI до ECMP-групи NVE. **Інтерпретація отримувачем**: коли Leaf-3 отримує Type 2 MAC з `ESI = 0001...0001` лише від Leaf-1, але має Type 1 per-EVI та per-ESI для `ESI = 0001...0001` від Leaf-1 і Leaf-2, Leaf-3 виконує **aliasing** (ECMP-хешування) unicast-потоків на обидва Leaf. Якщо Leaf-1 відкликає свій Type 1 per-ESI, Leaf-3 миттєво виключає Leaf-1 із кошика ECMP без очікування тисяч відкликань Type 2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виміри 10–12: Симптоми відсутності, очікувані докази й діагностика',
          detail: '**Симптоми при відсутності** (у фабриці ESI-MH): трафік до двопідключеного сервера йде одним шляхом до того Leaf, що вивчив MAC (Aliasing не працює), відмова лінку дає багатосекундний blackhole під час поштучного видалення Type 2 MAC (Mass Withdrawal не працює), або BUM-трафік петляє назад у сервер без per-ESI split-horizon. **Очікувані докази**: `show bgp l2vpn evpn route-type 1` показує і `[1]:[esi]:[4294967295]` (per-ESI), і `[1]:[esi]:[0]` (per-EVI) від кожного ESI-партнера. **Діагностика**: перевірте `show nve ethernet-segment`, звірте однаковий 10-байтний ESI на партнерах, переконайтеся в активності `evpn esi multihoming` і паритеті імпорту L2VNI RT.'
        },
        {
          title: 'Вимір 13: Обмеження платформ та релізів NX-OS 10.4(x)',
          detail: '**Обмеження платформ/NX-OS**: Cisco NX-OS підтримує EVPN ESI Multi-Homing (`evpn esi multihoming`) на комутаторах Nexus 9300-EX/FX/FX2/FX3/GX Cloud Scale (зазвичай NX-OS 9.3(5)+ / 10.x), вимагає **Ingress Replication** для BUM (без multicast underlay BUM при ESI-MH на NX-OS) і є **взаємовиключним із `feature vpc`** на тому самому комутаторі. Більшість корпоративних впроваджень Nexus 9000 натомість використовують **vPC Anycast VTEP**, де Type 1 свідомо відсутній.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не призначайте однакові ненульові значення ESI різним серверам на різних парах Leaf і ніколи не налаштовуйте `evpn esi multihoming` на комутаторі з активними доменами vPC. Дубльовані ESI на неповʼязаних сегментах спричиняють хибний Aliasing і чорні діри трафіку в чужі стійки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-esi-type1` перед призначенням або зміною `evpn multihoming` / `ethernet-segment` ESI на port-channel. Якщо Aliasing або вибір DF дестабілізують досяжність хоста, вимкніть новододаний port-channel ES або відкотіться через `rollback running-config checkpoint pre-esi-type1`.'
        }
      ],
      cliTitles: [
        'Конфігурація EVPN ESI Multi-Homing Type 1 на non-vPC Nexus Leaf (Simulated evidence)',
        'Інспекція Route Type 1 Per-ESI та Per-EVI у BGP і L2RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на активній парі Leaf EVPN ESI-MH (`10.255.1.11` і `10.255.1.12`) зі спільним ESI `0001.0001.0001.0001.0010` команда `show bgp l2vpn evpn route-type 1` виводить маршрути per-ESI з Ethernet Tag `4294967295` (`0xFFFFFFFF`) і `ESI Label` та маршрути per-EVI з Ethernet Tag `0` і L2VNI `10010`, дозволяючи віддаленим VTEP виконувати ECMP-aliasing на обидва Leaf.',
      comparisonTable: {
        title: 'Підтипи Route Type 1: Ethernet A-D per-ESI проти Ethernet A-D per-EVI',
        headers: ['Вимір', 'Ethernet A-D per-ESI', 'Ethernet A-D per-EVI'],
        rows: [
          ['Ethernet Tag ID', '0xFFFFFFFF (4294967295 / MAX-ET)', '0 (VLAN-based) або VLAN ID (VLAN-aware)'],
          ['Поле NLRI Label / VNI', '0 (несе ESI Label у ExtComm 0x0601)', 'L2VNI (наприклад, 10010)'],
          ['Прикріплені Route Targets', 'Список RT для всіх EVI/L2VNI на ES', 'Один RT конкретного EVI/L2VNI'],
          ['Основна операційна роль', 'Mass Withdrawal + Split-Horizon (single-active/BUM)', 'All-Active Aliasing ECMP між мультипідключеними PE'],
          ['Наслідок відсутності в ESI-MH', 'Повільне видалення по одному MAC; ризик петлі BUM', 'Трафік прибитий до одного PE, що вивчив MAC (без ECMP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений Leaf надсилає весь трафік до двопідключеного ESI-MH сервера лише через Leaf-1 замість ECMP між Leaf-1 і Leaf-2',
          causes: [
            'Leaf-2 не згенерував Type 1 Ethernet A-D per-EVI (наприклад, port-channel у down, VLAN відсутній на транку або не збігаються байти ESI).',
            'Route Type 1 per-EVI відхилено вхідною route-map або відсутній відповідний Route Target L2VNI.'
          ],
          resolution: [
            'Перевірте `show nve ethernet-segment` на Leaf-1 і Leaf-2 — однаковий 10-байтний ESI та `State: Up`.',
            'Виконайте `show bgp l2vpn evpn route-type 1` на віддаленому Leaf і підтвердіть, що обидва `10.255.1.11` і `10.255.1.12` є валідними next-hop для `[1]:[esi]:[0]`.'
          ]
        },
        {
          symptom: 'Відмова лінку port-channel на Leaf ESI-MH спричиняє 15–30 секунд blackhole для 5000 MAC за аварійним транком',
          causes: [
            'Mass Withdrawal не спрацював, бо Type 1 per-ESI (`Eth Tag = 4294967295`) був відсутній або відфільтрований на Route Reflector.',
            'На порті відсутній `lacp suspend-individual` або лінк логічно лишався UP попри відмову NIC сервера.'
          ],
          resolution: [
            'Підтвердіть, що маршрути Type 1 per-ESI (`[1]:[esi]:[4294967295]`) анонсуються та зберігаються всіма RR і віддаленими VTEP.',
            'Налаштуйте `lacp suspend-individual` на ESI port-channel і перевірте миттєве відкликання Type 1 per-ESI при вимкненні порту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які два підтипи має EVPN Route Type 1 і як їх розрізнити в таблиці BGP?',
          a: 'B1-B2: Route Type 1 має маршрут per-ESI та маршрут per-EVI, які розрізняються за Ethernet Tag ID. Деталі Senior: Ethernet A-D per-ESI встановлює `Ethernet Tag ID = 0xFFFFFFFF (4294967295)`, мітку NLRI = `0` і несе ESI Label Extended Community (`0x0601`) плюс RT усіх EVI на сегменті. Ethernet A-D per-EVI встановлює `Ethernet Tag ID = 0` (або VLAN ID) і кодує L2VNI у мітці NLRI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як працює EVPN Aliasing за допомогою Route Type 1 per-EVI, коли MAC сервера вивчив лише Leaf-1?',
          a: 'B1-B2: Віддалені Leaf бачать, що й Leaf-1, і Leaf-2 анонсують Type 1 для того самого ESI, тому балансують трафік на обидва Leaf. Деталі Senior: Коли Leaf-1 генерує Type 2 із `ESI = X`, віддалений Leaf-3 перевіряє таблицю Type 1 для `ESI = X`. Бачачи валідні Type 1 per-EVI і per-ESI від Leaf-1 і Leaf-2, Leaf-3 будує ECMP-суміжність VXLAN на обидва VTEP, навіть якщо Leaf-2 не генерував Type 2 для цього MAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як Fast Mass Withdrawal усуває затримки збіжності по кожному MAC під час збою ESI-транку?',
          a: 'B1-B2: Відкликання одного маршруту Type 1 per-ESI одразу сигналізує віддаленим VTEP припинити використовувати цей Leaf для всіх MAC цього Ethernet Segment. Деталі Senior: Замість генерації 10 000 відкликань BGP `MP_UNREACH_NLRI` Type 2, аварійний PE миттєво відкликає єдиний маршрут `[1]:[esi]:[4294967295]` per-ESI. Віддалені VTEP бачать зникнення залежності per-ESI і миттєво прибирають цей PE зі списку ECMP next-hop для всіх Type 2 MAC цього ESI.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Cisco NX-OS забороняє співіснування EVPN ESI Multi-Homing (`evpn esi multihoming`) із `feature vpc`?',
          a: 'B1-B2: Обидві технології по-різному вирішують подвійне підключення — vPC використовує спільний Anycast VTEP і Peer-Link, а ESI-MH — BGP Types 1 і 4 з окремими IP VTEP. Деталі Senior: vPC покладається на один Anycast VIP у `nve1` і Peer-Link CFS split-horizon (`feature vpc`), тоді як ESI-MH потребує унікальних PIP VTEP next-hop на кожному PE, Type 1 ESI Label split-horizon і Type 4 DF через Ingress Replication. Одночасний запуск створює несумісні стани NVE/DF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування Type 1 Per-ESI проти Per-EVI для Aliasing і Mass Withdrawal',
        objectives: [
          'Розрізняти `[1]:[esi]:[4294967295]` і `[1]:[esi]:[0]` у виводі BGP EVPN',
          'Простежити, як одне відкликання per-ESI інвалідує тисячі записів Type 2 MAC без окремих оновлень BGP'
        ],
        steps: [
          'Проаналізуйте змодельований вивід `show bgp l2vpn evpn route-type 1`, де два PE поділяють ESI `0001.0001.0001.0001.0010` у двох L2VNI (`10010`, `10020`).',
          'Визначте, який маршрут несе `0x0601` ESI Label Extended Community, і поясніть значення `Eth Tag = 4294967295`.',
          'Простежте рішення пересилання на віддаленому VTEP, коли Leaf-1 втрачає транк і відкликає лише свій Type 1 per-ESI.'
        ]
      }
    },
    {
      title: 'Route Type 1 (Ethernet Auto-Discovery): Per-ESI i Per-EVI, Aliasing, Mass Withdrawal oraz granica vPC',
      designBrief:
        'Opanuj wszystkie 13 wymiarów operacyjnych EVPN Route Type 1 — rozdzielając Ethernet A-D per-ESI (Mass Withdrawal i Split-Horizon ESI Label) od Ethernet A-D per-EVI (All-Active Aliasing) oraz porównując ESI-LAG z NX-OS vPC.',
      overview:
        '**Route Type 1 (Ethernet Auto-Discovery / Ethernet A-D)** z RFC 7432 rozwiązuje trzy kluczowe problemy wielodostępowości na **segmentach Ethernet opartych na ESI** (poza vPC): (1) **All-Active Aliasing** — umożliwia zdalnemu VTEP równoważenie ruchu między wszystkimi wielodostępnymi PE podłączonymi do ESI, nawet jeśli tylko jeden PE nauczył się MAC hosta; (2) **Fast Mass Withdrawal** — wycofanie jednej trasy Type 1 per-ESI przy awarii port-channel zamiast usuwania tysięcy pojedynczych tras Type 2 MAC; oraz (3) **Split-Horizon** — sygnalizację **ESI Label (`0x0601`)**, aby ramki BUM odbite do partnerskiego PE tego samego ES zostały odrzucone. Kluczowe jest rozróżnienie **dwóch podtypów** Type 1 po polu **Ethernet Tag ID** (`0xFFFFFFFF` MAX-ET dla per-ESI; `0` lub tag VLAN/VNI dla per-EVI).',
      keyConcepts: [
        {
          term: 'Wymiary 1–3: Cel, urządzenie generujące i warunki',
          detail: '**Cel**: zapewnić All-Active ECMP Aliasing, Mass Withdrawal i sygnalizację Split-Horizon między wielodostępnymi PE. **Urządzenie generujące**: każdy PE/Leaf należący do niezerowego 10-bajtowego segmentu Ethernet (`ESI != 0`) — w szczególności przełączniki **EVPN ESI Multi-Homing** (`evpn esi multihoming`), a NIE vPC Anycast VTEP. **Warunki**: niezerowe ESI skonfigurowane na aktywnym port-channel LACP (`evpn multihoming` / `ethernet-segment`), port-channel w stanie UP oraz co najmniej jeden aktywny L2VNI/EVI przypisany do trunku.'
        },
        {
          term: 'Wymiary 4–7: Pola NLRI, RD, RT i Next-Hop',
          detail: '**Pola NLRI**: `RD (8B) | ESI (10B) | Ethernet Tag ID (4B) | MPLS Label/VNI (3B)`. Dla **Ethernet A-D per-ESI**: `Eth Tag = 0xFFFFFFFF` (`4294967295`) i Label = 0 (przenosi `ESI Label Extended Community 0x0601` dla split-horizon). Dla **Ethernet A-D per-EVI**: `Eth Tag = 0` (VLAN-based) lub VLAN ID (VLAN-aware bundle) oraz Label = L2VNI. **RD**: RD per-ES/obudowa (per-ESI) lub RD L2VNI EVI (per-EVI). **RT**: wszystkie RT L2VNI na ES (per-ESI) lub RT konkretnego L2VNI (per-EVI). **Next-hop**: unikalny adres VTEP Primary IP (PIP) generującego Leaf (nigdy współdzielony Anycast VIP).'
        },
        {
          term: 'Wymiary 8–9: Powiązanie z Data Plane i interpretacja przez odbiorcę',
          detail: '**Powiązanie z płaszczyzną przekazywania**: zdalny VTEP buduje listę przyległości ECMP overlay dla `{ESI, L2VNI}` wskazującą wszystkie VTEP rozgłaszające poprawne trasy per-EVI + per-ESI Type 1 dla tego ESI, wiążąc trasy Type 2 MAC z tym ESI w grupę ECMP NVE. **Interpretacja odbiorcy**: gdy Leaf-3 otrzyma Type 2 MAC z `ESI = 0001...0001` tylko od Leaf-1, ale posiada Type 1 per-EVI i per-ESI dla `ESI = 0001...0001` zarówno od Leaf-1, jak i Leaf-2, Leaf-3 wykonuje **aliasing** (haszowanie ECMP) ruchu unicast na oba Leaf. Jeśli Leaf-1 wycofa Type 1 per-ESI, Leaf-3 natychmiast usuwa Leaf-1 z koszyka ECMP bez czekania na wycofanie tysięcy tras Type 2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymiary 10–12: Objawy braku, oczekiwane dowody i diagnostyka',
          detail: '**Objawy braku** (w fabryce ESI-MH): ruch do podwójnie podłączonego serwera trafia jedną ścieżką tylko do Leaf znającego MAC (brak Aliasing), awaria łącza powoduje wielosekundowy blackhole podczas pojedynczego wycofywania Type 2 MAC (brak Mass Withdrawal) albo ruch BUM zapętla się do serwera bez per-ESI split-horizon. **Oczekiwane dowody**: `show bgp l2vpn evpn route-type 1` pokazuje zarówno `[1]:[esi]:[4294967295]` (per-ESI), jak i `[1]:[esi]:[0]` (per-EVI) od każdego partnera ESI. **Diagnostyka**: sprawdź `show nve ethernet-segment`, potwierdź identyczne 10-bajtowe ESI na partnerach, zweryfikuj `evpn esi multihoming` i spójność importu L2VNI RT.'
        },
        {
          title: 'Wymiar 13: Ograniczenia platform i wydań NX-OS 10.4(x)',
          detail: '**Ograniczenia platform/NX-OS**: Cisco NX-OS obsługuje EVPN ESI Multi-Homing (`evpn esi multihoming`) na przełącznikach Nexus 9300-EX/FX/FX2/FX3/GX Cloud Scale (zazwyczaj NX-OS 9.3(5)+ / 10.x), wymaga **Ingress Replication** dla BUM (brak multicast underlay BUM z ESI-MH na NX-OS) oraz jest **wzajemnie wykluczające się z `feature vpc`** na tym samym przełączniku. Większość wdrożeń korporacyjnych Nexus 9000 korzysta z **vPC Anycast VTEP**, gdzie Type 1 celowo nie występuje.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przypisuj identycznych niezerowych wartości ESI niepowiązanym serwerom na różnych parach Leaf i nigdy nie konfiguruj `evpn esi multihoming` na przełączniku z aktywnymi domenami vPC. Zduplikowane ESI na różnych segmentach powodują błędny Aliasing i czarne dziury ruchu do niewłaściwych szaf.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-esi-type1` przed przypisaniem lub zmianą `evpn multihoming` / `ethernet-segment` ESI na port-channel. Jeśli Aliasing lub elekcja DF zdestabilizują osiągalność hosta, wyłącz nowo dodany port-channel ES lub wycofaj stan przez `rollback running-config checkpoint pre-esi-type1`.'
        }
      ],
      cliTitles: [
        'Konfiguracja EVPN ESI Multi-Homing Type 1 na non-vPC Nexus Leaf (Simulated evidence)',
        'Inspekcja Route Type 1 Per-ESI i Per-EVI w BGP oraz L2RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na aktywnej parze Leaf EVPN ESI-MH (`10.255.1.11` i `10.255.1.12`) współdzielącej ESI `0001.0001.0001.0001.0010`, `show bgp l2vpn evpn route-type 1` wyświetla trasy per-ESI z Ethernet Tag `4294967295` (`0xFFFFFFFF`) i `ESI Label` oraz trasy per-EVI z Ethernet Tag `0` i L2VNI `10010`, umożliwiając zdalnym VTEP wykonywanie ECMP-aliasingu ruchu na oba Leaf.',
      comparisonTable: {
        title: 'Podtypy Route Type 1: Ethernet A-D per-ESI vs Ethernet A-D per-EVI',
        headers: ['Wymiar', 'Ethernet A-D per-ESI', 'Ethernet A-D per-EVI'],
        rows: [
          ['Ethernet Tag ID', '0xFFFFFFFF (4294967295 / MAX-ET)', '0 (VLAN-based) lub VLAN ID (VLAN-aware)'],
          ['Pole NLRI Label / VNI', '0 (przenosi ESI Label w ExtComm 0x0601)', 'L2VNI (np. 10010)'],
          ['Dołączone Route Targets', 'Lista RT wszystkich EVI/L2VNI na ES', 'Pojedynczy RT konkretnego EVI/L2VNI'],
          ['Główna rola operacyjna', 'Mass Withdrawal + Split-Horizon (single-active/BUM)', 'All-Active Aliasing ECMP między wielodostępnymi PE'],
          ['Skutek braku w ESI-MH', 'Wolne usuwanie po jednym MAC; ryzyko pętli BUM', 'Ruch przypięty do jednego PE znającego MAC (brak ECMP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny Leaf kieruje cały ruch do podwójnie podłączonego serwera ESI-MH tylko przez Leaf-1 zamiast ECMP przez Leaf-1 i Leaf-2',
          causes: [
            'Leaf-2 nie wygenerował Type 1 Ethernet A-D per-EVI (np. port-channel down, brak VLAN na trunku lub niezgodne bajty ESI).',
            'Trasa Route Type 1 per-EVI została odrzucona przez wejściową route-map lub brakuje pasującego Route Target L2VNI.'
          ],
          resolution: [
            'Sprawdź, czy `show nve ethernet-segment` na Leaf-1 i Leaf-2 pokazuje identyczne 10-bajtowe ESI i `State: Up`.',
            'Uruchom `show bgp l2vpn evpn route-type 1` na zdalnym Leaf i potwierdź, że zarówno `10.255.1.11`, jak i `10.255.1.12` widnieją jako poprawne next-hop dla `[1]:[esi]:[0]`.'
          ]
        },
        {
          symptom: 'Awaria łącza port-channel na Leaf ESI-MH powoduje 15–30 sekund blackhole dla 5000 MAC za uszkodzonym trunkiem',
          causes: [
            'Mass Withdrawal nie zadziałał, ponieważ Type 1 per-ESI (`Eth Tag = 4294967295`) nie był obecny lub został odfiltrowany na Route Reflector.',
            'Brak `lacp suspend-individual` na Leaf lub łącze pozostało logicznie UP mimo awarii NIC serwera.'
          ],
          resolution: [
            'Potwierdź, że trasy Type 1 per-ESI (`[1]:[esi]:[4294967295]`) są rozgłaszane i zachowywane na wszystkich RR i zdalnych VTEP.',
            'Skonfiguruj `lacp suspend-individual` na port-channel ESI i przetestuj wyłączenie portu w celu potwierdzenia natychmiastowego wycofania Type 1 per-ESI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie są dwa podtypy EVPN Route Type 1 i jak je rozróżnić w tabeli BGP?',
          a: 'B1-B2: Route Type 1 ma trasę per-ESI i trasę per-EVI, rozróżniane po wartości Ethernet Tag ID. Szczegóły Senior: Ethernet A-D per-ESI ustawia `Ethernet Tag ID = 0xFFFFFFFF (4294967295)`, etykietę NLRI = `0` oraz przenosi ESI Label Extended Community (`0x0601`) i RT wszystkich EVI na tym segmencie. Ethernet A-D per-EVI ustawia `Ethernet Tag ID = 0` (lub VLAN ID) i koduje L2VNI w etykiecie NLRI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak działa EVPN Aliasing z wykorzystaniem Route Type 1 per-EVI, gdy tylko Leaf-1 nauczył się MAC serwera?',
          a: 'B1-B2: Zdalne Leaf widzą, że zarówno Leaf-1, jak i Leaf-2 rozgłaszają Type 1 dla tego samego ESI, więc równoważą ruch na oba Leaf. Szczegóły Senior: Gdy Leaf-1 wygeneruje Type 2 z `ESI = X`, zdalny Leaf-3 sprawdza tabelę Type 1 dla `ESI = X`. Widząc poprawne Type 1 per-EVI i per-ESI od Leaf-1 i Leaf-2, Leaf-3 buduje przyległość ECMP VXLAN do obu VTEP, nawet jeśli Leaf-2 nigdy nie wysłał Type 2 dla tego MAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak Fast Mass Withdrawal eliminuje opóźnienia zbieżności na pojedynczym MAC podczas awarii trunku ESI?',
          a: 'B1-B2: Wycofanie jednej trasy Type 1 per-ESI natychmiast informuje zdalne VTEP, aby przestały używać tego Leaf dla wszystkich MAC na tym Ethernet Segment. Szczegóły Senior: Zamiast generować 10 000 wycofań BGP `MP_UNREACH_NLRI` Type 2, uszkodzony PE natychmiast wycofuje pojedynczą trasę `[1]:[esi]:[4294967295]` per-ESI. Zdalne VTEP wykrywają brak zależności per-ESI i błyskawicznie usuwają ten PE z listy ECMP next-hop dla wszystkich Type 2 MAC pasujących do ESI.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco NX-OS zakazuje współistnienia EVPN ESI Multi-Homing (`evpn esi multihoming`) z `feature vpc`?',
          a: 'B1-B2: Obie technologie rozwiązują podwójne podłączenie inaczej — vPC używa współdzielonego Anycast VTEP i Peer-Link, a ESI-MH tras BGP Types 1 i 4 z osobnymi adresami VTEP. Szczegóły Senior: vPC opiera się na jednym Anycast VIP w `nve1` i Peer-Link CFS split-horizon (`feature vpc`), natomiast ESI-MH wymaga unikalnych PIP VTEP next-hop na każdym PE, Type 1 ESI Label split-horizon i Type 4 DF po Ingress Replication. Uruchomienie obu tworzy sprzeczne stany NVE/DF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie Type 1 Per-ESI vs Per-EVI dla Aliasing i Mass Withdrawal',
        objectives: [
          'Odróżniać `[1]:[esi]:[4294967295]` od `[1]:[esi]:[0]` w wynikach BGP EVPN',
          'Prześledzić, jak pojedyncze wycofanie per-ESI unieważnia tysiące wpisów Type 2 MAC bez aktualizacji per-MAC w BGP'
        ],
        steps: [
          'Przeanalizuj symulowany wynik `show bgp l2vpn evpn route-type 1` zawierający dwa PE współdzielące ESI `0001.0001.0001.0001.0010` w dwóch L2VNI (`10010`, `10020`).',
          'Wskaż trasę przenoszącą `0x0601` ESI Label Extended Community i wyjaśnij wartość `Eth Tag = 4294967295`.',
          'Prześledź decyzję przekazywania zdalnego VTEP, gdy Leaf-1 traci swój trunk i wycofuje wyłącznie trasę Type 1 per-ESI.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. evpn5d2b-rt-type2-mac-only
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type2-mac-only',
    {
      title: 'Route Type 2 (MAC-Only): L2VNI NLRI, генерація L2RIB-до-BGP і звʼязок з Unicast Bridging',
      designBrief:
        'Дослідіть усі 13 вимірів оголошень EVPN Route Type 2 MAC-only — простежте, як локальне вивчення MAC потрапляє в L2RIB, публікується в BGP EVPN з однією міткою L2VNI й одним RT та програмує таблиці MAC віддалених VTEP.',
      overview:
        'EVPN **Route Type 2 (MAC/IP Advertisement)** існує у двох формах: **MAC-only** (коли IP Address Length = `0`) та **MAC/IP** (коли IP Address Length = `32` або `128`). Варіант **MAC-only** є базовим записом Layer 2 у control plane BGP EVPN: він замінює класичне flood-and-learn вивчення джерела MAC у data plane VXLAN детермінованим анонсом BGP. Щойно Nexus Leaf вивчає локальний MAC хоста у VLAN з привʼязкою VXLAN, підсистема L2 (`mac address-table`) повідомляє **L2RIB (`l2route`)**, яка передає локальний маршрут MAC у BGP `l2vpn evpn` з **однією міткою (L2VNI)** та **одним Route Target (L2VNI RT)**.',
      keyConcepts: [
        {
          term: 'Виміри 1–3: Призначення, пристрій-генератор і умови',
          detail: '**Призначення**: анонсувати L2 MAC-досяжність через розтягнутий VXLAN L2VNI без лавинного розсилання unknown unicast. **Пристрій-генератор**: вхідний VTEP Leaf (або пара vPC VTEP), який локально вивчив MAC хоста на порту доступу/транку. **Умови**: `feature vn-segment-vlan-based`, `feature nv overlay`, `nv overlay evpn`, VLAN привʼязаний до `vn-segment <L2VNI>`, `member vni <L2VNI>` активний на `interface nve1`, `evpn -> vni <L2VNI> l2` налаштований із валідними `rd`/`route-target`, а на `nve1` увімкнено `host-reachability protocol bgp`.'
        },
        {
          term: 'Виміри 4–7: Поля NLRI, RD, RT та Next-Hop',
          detail: '**Поля NLRI**: `RD (8B) | ESI (10B, 0 у vPC) | Ethernet Tag ID (4B, 0) | MAC Addr Len (1B, 48) | MAC Addr (6B) | IP Addr Len (1B, 0) | IP Addr (0B) | MPLS Label1 / L2VNI (3B)`. **RD**: специфічний для L2VNI (`evpn -> vni <L2VNI> l2 -> rd auto`, тобто `<RouterID>:<32767+VLAN>`). **RT**: один Route Target L2VNI (`route-target export auto`, наприклад `<ASN>:<L2VNI>`). **Next-hop**: Loopback IP генеруючого VTEP (спільний Anycast VIP для vPC VTEP; PIP для одиночних Leaf).'
        },
        {
          term: 'Виміри 8–9: Звʼязок із Data Plane та інтерпретація отримувачем',
          detail: '**Звʼязок із площиною пересилання**: віддалений Leaf імпортує маршрут у свій L2VNI, передає його з BGP -> L2RIB -> UFD/L2FM (`mac address-table`) і програмує апаратно `{VLAN -> MAC -> VXLAN L2VNI + Outer Dest IP = Next-Hop VTEP + Outer DMAC = Underlay Spine}`. **Інтерпретація отримувачем**: віддалений Leaf зіставляє L2VNI RT зі своїм локальним списком `evpn -> vni <L2VNI> l2 -> route-target import`; за збігу встановлює MAC на `NVE` (`nve1` peer IP), інкапсулюючи внутрішньопідмережні L2-кадри напряму у VXLAN UDP/4789 без ARP/unknown-unicast flooding.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виміри 10–12: Симптоми відсутності, очікувані докази й діагностика',
          detail: '**Симптоми при відсутності**: віддалені Leaf не встановлюють MAC у `show mac address-table`, що спричиняє безперервний unknown-unicast flooding через BUM (`Type 3`/multicast) або тиху втрату L2-пакетів при придушенні unknown-unicast. **Очікувані докази**: `show bgp l2vpn evpn route-type 2` показує `[2]:[0]:[0]:[48]:[<mac>]:[0]:[0.0.0.0]/216` з однією міткою (`<L2VNI>`) і одним RT (`<ASN>:<L2VNI>`), а `show l2route evpn mac all` на віддалених Leaf показує `Prod: BGP`. **Діагностика**: перевірте `host-reachability protocol bgp` на `nve1`, наявність `evpn -> vni <L2VNI> l2`, `show l2route evpn mac all` на локальному Leaf (`Prod: Local`) і паритет імпорту/експорту RT.'
        },
        {
          title: 'Вимір 13: Обмеження платформ та релізів NX-OS 10.4(x)',
          detail: '**Обмеження платформ/NX-OS**: потрібні платформи Nexus 9300/9500 Cloud Scale із підтримкою VXLAN BGP EVPN в NX-OS 10.4(x). **Обидва** блоки — `member vni <L2VNI>` під `interface nve1` **і** `vni <L2VNI> l2` під `evpn` — є обовʼязковими; якщо відсутній `evpn -> vni <L2VNI> l2`, NVE може піднятися для flood-and-learn, але жоден маршрут Type 2 MAC не потрапить у BGP. Також на `nve1` не можна пропускати `host-reachability protocol bgp`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Не вважайте, що MAC, видимий у `show mac address-table`, автоматично існує в BGP EVPN. Без `host-reachability protocol bgp` на `nve1` або секції `evpn vni l2` NX-OS тихо працює лише в локальній комутації без оголошення MAC віддаленим VTEP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-l2vni-type2` перед зміною RD/RT в `evpn -> vni <L2VNI> l2` чи привʼязок VNI на `interface nve1`. Якщо після зміни політики L2-комутація порушується, негайно відновіть стан через `rollback running-config checkpoint pre-l2vni-type2`.'
        }
      ],
      cliTitles: [
        'Мінімальна конфігурація NX-OS 10.4(x) для генерації Type 2 MAC-Only (Simulated evidence)',
        'Трасування конвеєра Type 2 MAC-Only: MAC Table -> L2RIB -> BGP -> NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на локальному Leaf `show l2route evpn mac evi 10` показує `0050.5689.1101` із `Prod: Local`, а `show bgp l2vpn evpn` показує `[2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216` з `Label: 10010`, `RT:65100:10010` та `Encap:VXLAN`. На віддалених Leaf `show mac address-table vlan 10` встановлює `0050.5689.1101` через вузол `nve1` `10.255.254.1`.',
      comparisonTable: {
        title: 'Порівняння Type 2 MAC-Only та Type 2 MAC/IP Advertisement',
        headers: ['Атрибут', 'Type 2 MAC-Only', 'Type 2 MAC/IP Host Route'],
        rows: [
          ['Довжина IP в NLRI / суфікс префікса', '0 (повна довжина EVPN `/216`)', '32 IPv4 (`/272`) або 128 IPv6 (`/368`)'],
          ['Кількість міток MPLS / VNI', '1 мітка (`L2VNI`, напр. `10010`)', '2 мітки (`L2VNI/L3VNI`, напр. `10010/50001`)'],
          ['Прикріплені Route Targets', '1 RT (лише L2VNI RT)', '2 RT (L2VNI RT + L3VNI L3VRF RT)'],
          ['Router MAC ExtComm (0x0603)', 'Не потрібен для L2-комутації', 'Обовʼязковий (RMAC VTEP для симетричного L3VNI)'],
          ['Тригер у Control Plane', 'Вивчення L2 MAC у VLAN/L2VNI', 'Локальний ARP/ND + L3 SVI / ARP Suppression']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC хоста присутній у `show mac address-table vlan 10` на Leaf-1, але `show bgp l2vpn evpn route-type 2` не містить жодного запису',
          causes: [
            'Під `interface nve1` пропущено `host-reachability protocol bgp`, тому NVE залишився в режимі data-plane flood-and-learn.',
            'Пропущено блок `evpn -> vni 10010 l2`, через що L2RIB не має контексту RD/RT EVPN для експорту MAC у BGP.'
          ],
          resolution: [
            'Перевірте `show running-config interface nve1` на наявність `host-reachability protocol bgp`.',
            'Додайте `evpn -> vni 10010 l2` з `rd auto` та `route-target import/export auto`, і переконайтеся, що `show l2route evpn mac evi 10` публікує запис у BGP.'
          ]
        },
        {
          symptom: 'Маршрут Type 2 MAC-only приходить у `show bgp l2vpn evpn` на віддаленому Leaf-2, але `show mac address-table vlan 10` на Leaf-2 його не встановлює',
          causes: [
            'На Leaf-2 інша привʼязка VLAN-до-VNI або відсутній `evpn -> vni 10010 l2` з відповідним `route-target import`.',
            'BGP Next-Hop (IP вихідного VTEP) недосяжний у таблиці маршрутизації default VRF на Leaf-2, що робить шлях невалідним.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn <prefix>` на Leaf-2, щоб перевірити `Imported to` VNI та статус `valid, best` (досяжність Next-Hop).',
            'Узгодьте `vlan 10 -> vn-segment 10010` і RT у `evpn -> vni 10010 l2` на всіх залучених Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що змушує комутатор Cisco Nexus Leaf згенерувати оголошення EVPN Route Type 2 MAC-only?',
          a: 'B1-B2: Вивчення локальної MAC-адреси хоста у VLAN з увімкненим VXLAN запускає генерацію маршруту Type 2 MAC-only. Деталі Senior: Коли апаратне L2-вивчення (`l2fm`) фіксує динамічний або статичний MAC у VLAN із `vn-segment <L2VNI>`, L2RIB публікує його в BGP `l2vpn evpn` за умови увімкненого `host-reachability protocol bgp` на `nve1` і наявності `evpn -> vni <L2VNI> l2`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Route Type 2 MAC-only NLRI має довжину префікса `/216` у `show bgp l2vpn evpn`, тоді як MAC/IP IPv4 має `/272`?',
          a: 'B1-B2: Довжина префікса відображає точний розмір полів EVPN NLRI у байтах — MAC/IP додає 4-байтну IPv4-адресу та 3-байтну мітку L3VNI. Деталі Senior: У виводі Cisco NX-OS BGP EVPN (без RD у заголовку) MAC-only містить 2B Type+Len + 10B ESI + 4B Eth Tag + 1B MAC Len + 6B MAC + 1B IP Len + 3B Label1 = 27 байтів (`/216`). Додавання 4B IPv4 (+32 біти) та 3B L3VNI Label2 (+24 біти) дає рівно 34 байти (`/272`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо маршрут Type 2 MAC-only видно в `show bgp l2vpn evpn` на віддаленому Leaf, чому він може бути відсутній у `show mac address-table`?',
          a: 'B1-B2: Маршрут або не пройшов імпорт за Route Target у цей L2VNI, або його VTEP Next-Hop недосяжний в underlay. Деталі Senior: BGP зберігає маршрути на Leaf лише після імпорту через `route-target import` у `evpn -> vni <L2VNI> l2` (або при `retain route-target all`) і передає їх у L2RIB/L2FM лише тоді, коли шлях має статус `best` із досяжним в underlay VTEP Next-Hop.',
          difficulty: 'Senior'
        },
        {
          q: 'Що зламається, якщо налаштувати `member vni 10010` на `interface nve1`, але забути `evpn -> vni 10010 l2`?',
          a: 'B1-B2: BGP не матиме RD і Route Target для VNI 10010, тому жодні маршрути Type 2 не анонсуватимуться і не імпортуватимуться. Деталі Senior: `interface nve1` відповідає за інкапсуляцію data plane, тоді як `evpn -> vni <L2VNI> l2` надає RD та імпорт/експорт RT для BGP і L2RIB. Без нього `show l2route evpn mac` для цього EVI буде порожнім.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування поширення Type 2 MAC-Only без L3 SVI',
        objectives: [
          'Переконатися, що L2VNI-комутація працює виключно на базі Type 2 MAC-only (`/216`)',
          'Проінспектувати весь ланцюжок L2FM -> L2RIB -> BGP -> Remote L2RIB -> Hardware MAC'
        ],
        steps: [
          'Налаштуйте VLAN 10 -> VNI 10010 без `interface Vlan10` і подайте тихий L2-кадр із MAC `0050.5689.1101`.',
          'Перевірте, що `show l2route evpn mac evi 10` показує `Prod: Local` на Leaf-1, а `show bgp l2vpn evpn` несе одну мітку (`10010`) і IP length `0`.',
          'Перевірте, що Leaf-2 імпортує маршрут у L2VNI 10010 і програмує `0050.5689.1101` через `nve1` без жодного L3VNI чи спільноти RMAC.'
        ]
      }
    },
    {
      title: 'Route Type 2 (MAC-Only): L2VNI NLRI, generacja L2RIB-do-BGP i powiązanie z Unicast Bridging',
      designBrief:
        'Przeanalizuj wszystkie 13 wymiarów ogłoszeń EVPN Route Type 2 MAC-only — śledząc, jak lokalnie nauczony MAC trafia do L2RIB, jest publikowany w BGP EVPN z jedną etykietą L2VNI i jednym RT oraz programuje tabele MAC zdalnych VTEP.',
      overview:
        'EVPN **Route Type 2 (MAC/IP Advertisement)** występuje w dwóch formach: **MAC-only** (gdy IP Address Length = `0`) oraz **MAC/IP** (gdy IP Address Length = `32` lub `128`). Wariant **MAC-only** to podstawowy rekord Layer 2 w płaszczyźnie sterowania BGP EVPN: zastępuje klasyczne uczenie MAC flood-and-learn w warstwie danych VXLAN deterministycznym ogłoszeniem BGP. Za każdym razem, gdy Nexus Leaf nauczy się lokalnego MAC hosta w sieci VLAN powiązanej z VXLAN, nauka sprzętowa (`mac address-table`) powiadamia **L2RIB (`l2route`)**, który wstrzykuje lokalną trasę MAC do BGP `l2vpn evpn` z **tylko jedną etykietą (L2VNI)** i **tylko jednym Route Target (L2VNI RT)**.',
      keyConcepts: [
        {
          term: 'Wymiary 1–3: Cel, urządzenie generujące i warunki',
          detail: '**Cel**: rozgłaszać osiągalność Layer 2 MAC przez rozciągnięty VXLAN L2VNI bez zalewania underlay ruchem unknown unicast. **Urządzenie generujące**: wejściowy VTEP Leaf (lub para vPC VTEP), który lokalnie nauczył się MAC hosta na porcie dostępowym/trunk. **Warunki**: `feature vn-segment-vlan-based`, `feature nv overlay`, `nv overlay evpn`, VLAN zmapowany na `vn-segment <L2VNI>`, aktywne `member vni <L2VNI>` na `interface nve1`, skonfigurowane `evpn -> vni <L2VNI> l2` z poprawnym `rd`/`route-target` oraz `host-reachability protocol bgp` na `nve1`.'
        },
        {
          term: 'Wymiary 4–7: Pola NLRI, RD, RT i Next-Hop',
          detail: '**Pola NLRI**: `RD (8B) | ESI (10B, 0 w vPC) | Ethernet Tag ID (4B, 0) | MAC Addr Len (1B, 48) | MAC Addr (6B) | IP Addr Len (1B, 0) | IP Addr (0B) | MPLS Label1 / L2VNI (3B)`. **RD**: specyficzny dla L2VNI (`evpn -> vni <L2VNI> l2 -> rd auto`, kodowany jako `<RouterID>:<32767+VLAN>`). **RT**: pojedynczy Route Target L2VNI (`route-target export auto`, np. `<ASN>:<L2VNI>`). **Next-hop**: Loopback IP źródłowego VTEP (współdzielony Anycast VIP dla vPC VTEP; PIP dla pojedynczych Leaf).'
        },
        {
          term: 'Wymiary 8–9: Powiązanie z Data Plane i interpretacja przez odbiorcę',
          detail: '**Powiązanie z płaszczyzną przekazywania**: zdalny Leaf importuje trasę do pasującego L2VNI, przekazuje ją z BGP -> L2RIB -> UFD/L2FM (`mac address-table`) i programuje sprzętowo `{VLAN -> MAC -> VXLAN L2VNI + Outer Dest IP = Next-Hop VTEP + Outer DMAC = Underlay Spine}`. **Interpretacja odbiorcy**: zdalny Leaf porównuje L2VNI RT z lokalną listą `evpn -> vni <L2VNI> l2 -> route-target import`; przy dopasowaniu instaluje MAC jako `NVE` (`nve1` peer IP), kapsułkując ramki L2 w ramach podsieci bezpośrednio w VXLAN UDP/4789 bez zalewania ARP/unknown-unicast.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymiary 10–12: Objawy braku, oczekiwane dowody i diagnostyka',
          detail: '**Objawy braku**: zdalne Leaf nigdy nie instalują MAC w `show mac address-table`, wymuszając ciągłe zalewanie unknown-unicast przez BUM (`Type 3`/multicast) lub ciche odrzucanie L2 przy tłumieniu unknown-unicast. **Oczekiwane dowody**: `show bgp l2vpn evpn route-type 2` pokazuje `[2]:[0]:[0]:[48]:[<mac>]:[0]:[0.0.0.0]/216` z jedną etykietą (`<L2VNI>`) i jednym RT (`<ASN>:<L2VNI>`), a `show l2route evpn mac all` na zdalnych Leaf pokazuje `Prod: BGP`. **Diagnostyka**: sprawdź `host-reachability protocol bgp` na `nve1`, obecność `evpn -> vni <L2VNI> l2`, `show l2route evpn mac all` na lokalnym Leaf (`Prod: Local`) oraz spójność importu/eksportu RT.'
        },
        {
          title: 'Wymiar 13: Ograniczenia platform i wydań NX-OS 10.4(x)',
          detail: '**Ograniczenia platform/NX-OS**: wymaga platform Nexus 9300/9500 Cloud Scale obsługujących VXLAN BGP EVPN w NX-OS 10.4(x). **Zarówno** `member vni <L2VNI>` pod `interface nve1`, **jak i** `vni <L2VNI> l2` pod `evpn` są obowiązkowe; jeśli brakuje `evpn -> vni <L2VNI> l2`, NVE może działać w trybie flood-and-learn, ale żadne trasy Type 2 MAC nie trafią do BGP. Ponadto na `nve1` nie wolno pominąć `host-reachability protocol bgp`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nie zakładaj, że MAC widoczny w `show mac address-table` automatycznie istnieje w BGP EVPN. Jeśli na `nve1` brakuje `host-reachability protocol bgp` lub VLAN nie ma sekcji `evpn vni l2`, NX-OS po cichu działa tylko w lokalnym przełączaniu bez rozgłaszania MAC zdalnym VTEP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-l2vni-type2` przed modyfikacją RD/RT w `evpn -> vni <L2VNI> l2` lub powiązań VNI na `interface nve1`. Jeśli po zmianie polityki ruch L2 zostanie przerwany, natychmiast przywróć konfigurację przez `rollback running-config checkpoint pre-l2vni-type2`.'
        }
      ],
      cliTitles: [
        'Minimalna konfiguracja NX-OS 10.4(x) do generowania tras Type 2 MAC-Only (Simulated evidence)',
        'Śledzenie potoku Type 2 MAC-Only: MAC Table -> L2RIB -> BGP -> NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na lokalnym Leaf `show l2route evpn mac evi 10` wyświetla `0050.5689.1101` z `Prod: Local`, a `show bgp l2vpn evpn` pokazuje `[2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216` z `Label: 10010`, `RT:65100:10010` i `Encap:VXLAN`. Na zdalnych Leaf `show mac address-table vlan 10` instaluje `0050.5689.1101` wskazujący na peer `nve1` `10.255.254.1`.',
      comparisonTable: {
        title: 'Porównanie Type 2 MAC-Only vs Type 2 MAC/IP Advertisement',
        headers: ['Atrybut', 'Type 2 MAC-Only', 'Type 2 MAC/IP Host Route'],
        rows: [
          ['Długość IP w NLRI / sufiks prefiksu', '0 (całkowita długość EVPN `/216`)', '32 IPv4 (`/272`) lub 128 IPv6 (`/368`)'],
          ['Liczba etykiet MPLS / VNI', '1 etykieta (`L2VNI`, np. `10010`)', '2 etykiety (`L2VNI/L3VNI`, np. `10010/50001`)'],
          ['Dołączone Route Targets', '1 RT (tylko L2VNI RT)', '2 RT (L2VNI RT + L3VNI L3VRF RT)'],
          ['Router MAC ExtComm (0x0603)', 'Niepotrzebny do przełączania L2', 'Obowiązkowy (RMAC VTEP dla routingu L3VNI)'],
          ['Wyzwalacz Control Plane', 'Nauka L2 MAC w VLAN/L2VNI', 'Lokalny ARP/ND + L3 SVI / ARP Suppression']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC hosta widnieje w `show mac address-table vlan 10` na Leaf-1, ale `show bgp l2vpn evpn route-type 2` nie ma dla niego wpisu',
          causes: [
            'Brakuje `host-reachability protocol bgp` pod `interface nve1`, przez co NVE pozostał w trybie flood-and-learn płaszczyzny danych.',
            'Pominięto blok `evpn -> vni 10010 l2`, więc L2RIB nie ma kontekstu RD/RT EVPN do eksportu MAC do BGP.'
          ],
          resolution: [
            'Sprawdź, czy `show running-config interface nve1` zawiera `host-reachability protocol bgp`.',
            'Dodaj `evpn -> vni 10010 l2` z `rd auto` i `route-target import/export auto`, a następnie sprawdź `show l2route evpn mac evi 10`.'
          ]
        },
        {
          symptom: 'Trasa Type 2 MAC-only dociera do `show bgp l2vpn evpn` na zdalnym Leaf-2, ale `show mac address-table vlan 10` na Leaf-2 jej nie instaluje',
          causes: [
            'Zdalny Leaf-2 ma inne mapowanie VLAN-do-VNI lub nie posiada `evpn -> vni 10010 l2` z pasującym `route-target import`.',
            'BGP Next-Hop (adres IP źródłowego VTEP) jest nieosiągalny w tablicy routingu default VRF na Leaf-2, oznaczając ścieżkę jako nieważną.'
          ],
          resolution: [
            'Wykonaj `show bgp l2vpn evpn <prefix>` na Leaf-2, aby sprawdzić `Imported to` VNI oraz status `valid, best` (osiągalność Next-Hop).',
            'Ujednolić mapowanie `vlan 10 -> vn-segment 10010` oraz RT w `evpn -> vni 10010 l2` na wszystkich uczestniczących Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co powoduje, że przełącznik Cisco Nexus Leaf generuje ogłoszenie EVPN Route Type 2 MAC-only?',
          a: 'B1-B2: Nauczenie lokalnego adresu MAC hosta w sieci VLAN z włączonym VXLAN wyzwala ogłoszenie trasy Type 2 MAC-only. Szczegóły Senior: Gdy sprzętowe uczenie L2 (`l2fm`) zapisze dynamiczny lub statyczny MAC w sieci VLAN zmapowanej na `vn-segment <L2VNI>`, L2RIB publikuje go do BGP `l2vpn evpn`, o ile na `nve1` włączono `host-reachability protocol bgp` i skonfigurowano `evpn -> vni <L2VNI> l2`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Route Type 2 MAC-only NLRI ma długość prefiksu `/216` w `show bgp l2vpn evpn`, podczas gdy MAC/IP IPv4 ma `/272`?',
          a: 'B1-B2: Długość prefiksu odzwierciedla dokładny rozmiar pól EVPN NLRI w bajtach — MAC/IP dodaje 4-bajtowy adres IPv4 i 3-bajtową etykietę L3VNI. Szczegóły Senior: W wyświetlaniu Cisco NX-OS BGP EVPN (bez RD z nagłówka) MAC-only liczy 2B Type+Len + 10B ESI + 4B Eth Tag + 1B MAC Len + 6B MAC + 1B IP Len + 3B Label1 = 27 bajtów (`/216`). Dodanie 4B IPv4 (+32 bity) i 3B L3VNI Label2 (+24 bity) daje 34 bajty (`/272`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli trasa Type 2 MAC-only jest widoczna w `show bgp l2vpn evpn` na zdalnym Leaf, dlaczego może jej nadal brakować w `show mac address-table`?',
          a: 'B1-B2: Trasa albo nie przeszła importu po Route Target dla tego L2VNI, albo jej VTEP Next-Hop jest nieosiągalny w underlay. Szczegóły Senior: BGP zachowuje trasy na Leaf tylko po dopasowaniu `route-target import` w `evpn -> vni <L2VNI> l2` (lub przy `retain route-target all`) i instaluje je do L2RIB/L2FM wyłącznie wtedy, gdy ścieżka ma status `best` z osiągalnym w underlay VTEP Next-Hop.',
          difficulty: 'Senior'
        },
        {
          q: 'Co przestaje działać, jeśli skonfigurujesz `member vni 10010` na `interface nve1`, ale zapomnisz o `evpn -> vni 10010 l2`?',
          a: 'B1-B2: BGP nie ma RD ani Route Target dla VNI 10010, więc żadne trasy Type 2 nie są rozgłaszane ani importowane. Szczegóły Senior: `interface nve1` obsługuje enkapsulację płaszczyzny danych, podczas gdy `evpn -> vni <L2VNI> l2` dostarcza RD oraz RT import/eksport dla BGP i L2RIB. Bez tego `show l2route evpn mac` pozostaje puste dla tego EVI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie propagacji Type 2 MAC-Only bez L3 SVI',
        objectives: [
          'Zweryfikować, że przełączanie L2VNI działa wyłącznie z ogłoszeniami Type 2 MAC-only (`/216`)',
          'Prześledzić dokładny potok L2FM -> L2RIB -> BGP -> Remote L2RIB -> Hardware MAC'
        ],
        steps: [
          'Skonfiguruj VLAN 10 -> VNI 10010 bez tworzenia `interface Vlan10` i wyślij cichą ramkę L2 z MAC `0050.5689.1101`.',
          'Sprawdź, czy `show l2route evpn mac evi 10` pokazuje `Prod: Local` na Leaf-1, a `show bgp l2vpn evpn` przenosi jedną etykietę (`10010`) i długość IP `0`.',
          'Zweryfikuj, że Leaf-2 importuje trasę do L2VNI 10010 i programuje `0050.5689.1101` przez `nve1` bez żadnego L3VNI ani społeczności RMAC.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. evpn5d2b-rt-type2-mac-ip-host
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type2-mac-ip-host',
    {
      title: 'Route Type 2 (MAC/IP Host Route): подвійні мітки L2VNI/L3VNI, подвійний імпорт RT, RMAC і ARP Suppression',
      designBrief:
        'Проаналізуйте всі 13 вимірів хостових маршрутів EVPN Route Type 2 MAC/IP — пояснюючи, чому один BGP UPDATE несе одночасно мітки L2VNI та L3VNI, два Route Targets і Router MAC для Symmetric IRB та ARP Suppression.',
      overview:
        'Тоді як MAC-only Type 2 забезпечує комутацію Layer 2, **Route Type 2 MAC/IP** (`IP Length = 32` для IPv4 або `128` для IPv6) рухає **хостову маршрутизацію Symmetric IRB** і **розподілене придушення ARP/ND**. Коли Leaf з тенантним Anycast Gateway SVI (та `suppress-arp` або активним ARP/ND) розвʼязує звʼязку IP-до-MAC хоста, NX-OS генерує **єдине повідомлення BGP EVPN Type 2 MAC/IP UPDATE**, яке одночасно живить дві незалежні таблиці на віддалених Leaf: (1) **кеш MAC + ARP suppression у L2VNI** (використовуючи Label 1 = `L2VNI` та L2VNI RT) і (2) **Tenant VRF RIB/FIB у L3VNI** як маршрут `/32` (або `/128`) (використовуючи Label 2 = `L3VNI`, L3VNI RT і **Router MAC Extended Community `0x0603`**).',
      keyConcepts: [
        {
          term: 'Виміри 1–3: Призначення, пристрій-генератор і умови',
          detail: '**Призначення**: анонсувати `/32` IPv4 (`/128` IPv6) хостову досяжність для міжпідмережної маршрутизації Symmetric IRB і наповнювати віддалені кеші придушення ARP/ND. **Пристрій-генератор**: Leaf VTEP, який обслуговує локальний L3 Anycast Gateway SVI (`interface Vlan<x>`) і запис ARP/ND. **Умови**: налаштований `fabric forwarding anycast-gateway-mac`, `vrf context` тенанта привʼязаний до `L3VNI` (`vni <L3VNI>` + `route-target both auto evpn`), SVI L2VNI у цьому VRF (`ip forward` на L3VNI SVI, `fabric forwarding mode anycast-gateway` на хостовому SVI) і активний локальний запис ARP/ND.'
        },
        {
          term: 'Виміри 4–7: Поля NLRI, RD, RT та Next-Hop',
          detail: '**Поля NLRI**: `RD (8B) | ESI (10B) | Eth Tag (4B) | MAC Len (48) | MAC (6B) | IP Len (32 або 128) | IP Addr (4B/16B) | Label1=L2VNI (3B) | Label2=L3VNI (3B)`. **RD**: RD L2VNI (маршрут походить із таблиці MAC-IP L2VNI). **RT**: **подвійні Route Targets** одночасно — `L2VNI RT` (наприклад, `65100:10010`) ТА `L3VNI VRF RT` (наприклад, `65100:50001`). **Next-hop**: Loopback IP генеруючого VTEP (Anycast VIP на vPC; PIP на одиночному Leaf).'
        },
        {
          term: 'Виміри 8–9: Звʼязок із Data Plane та інтерпретація отримувачем',
          detail: '**Звʼязок із площиною пересилання**: віддалений Leaf у **тому самому L2VNI** імпортує маршрут за **L2VNI RT**, встановлюючи MAC у `mac address-table` (VXLAN `L2VNI`) та IP->MAC у **кеш придушення ARP**. Віддалений Leaf в **іншому L2VNI того самого Tenant VRF** НЕ імпортує L2VNI RT, але **імпортує маршрут за L3VNI RT**, встановлюючи `10.10.10.50/32` у Tenant VRF FIB із `VXLAN L3VNI 50001`, зовнішнім VTEP Next-Hop і **внутрішнім MAC призначення = Router MAC (`0x0603`)** вихідного VTEP!'
        }
      ],
      architectureDetails: [
        {
          title: 'Виміри 10–12: Симптоми відсутності, очікувані докази й діагностика',
          detail: '**Симптоми при відсутності**: внутрішньо-VLAN L2 працює (MAC-only існує), придушення ARP відкочується до флудингу, а **між-VLAN Symmetric IRB не працює або неоптимально падає на `/24` Type 5** (чи в blackhole без `/24` Type 5). **Очікувані докази**: `show bgp l2vpn evpn route-type 2` показує `[2]:[0]:[0]:[48]:[mac]:[32]:[ip]/272` з `Label: 10010/50001`, двома RT (`65100:10010 65100:50001`) та `Router MAC:<rmac>`. **Діагностика**: перевірте `show ip arp vlan <x>`, `show l2route evpn mac-ip all`, наявність `route-target both auto evpn` у `vrf context` і `/32` у `show ip route vrf <tenant>`.'
        },
        {
          title: 'Вимір 13: Обмеження платформ та релізів NX-OS 10.4(x)',
          detail: '**Обмеження платформ/NX-OS**: NX-OS 10.4(x) на Nexus 9300/9500 потребує належного профілю TCAM; `suppress-arp` вимагає виділення TCAM (`hardware access-list tcam region arp-ether <size> double-wide` на раніших профілях до стандартів 10.x), а тихі хости без ARP/GARP не генерують Type 2 MAC/IP до першого запиту.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Не вмикайте `suppress-arp`, не перевіривши вільний простір TCAM `arp-ether` (`show hardware access-list tcam region`); на комутаторах Nexus 9300 із вичерпаним TCAM активація `suppress-arp` мовчки відмовляє або відкидає відповіді ARP, ламаючи розвʼязання IP у всьому L2VNI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-macip-irb` перед зміною EVPN RT у `vrf context`, `suppress-arp` або привʼязок L3VNI SVI. Якщо маршрути `/32` зникають із віддалених VRF або ламається ARP, виконайте `rollback running-config checkpoint pre-macip-irb`.'
        }
      ],
      cliTitles: [
        'Конфігурація Symmetric IRB та подвійних RT для Type 2 MAC/IP у NX-OS 10.4(x) (Simulated evidence)',
        'Інспекція подвійних міток, подвійних RT, RMAC і інсталяції /32 у Tenant RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.10.50` показує `[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272` з `Label: 10010/50001`, обома RT (`65100:10010` і `65100:50001`) та `Router MAC`. На віддаленому Leaf-2 (навіть без VLAN 10) `show ip route 10.10.10.50 vrf TENANT-A` встановлює `10.10.10.50/32` через `10.255.254.1 (segid: 50001, rmac: ...)` для Symmetric IRB.',
      comparisonTable: {
        title: 'Як один маршрут Type 2 MAC/IP обслуговує дві окремі площини пересилання',
        headers: ['Споживач маршруту', 'Тригерний Route Target', 'Використана мітка', 'Запрограмована таблиця на віддаленому Leaf', 'Необхідна локальна конфігурація'],
        rows: [
          ['L2-комутація та ARP Suppression', 'L2VNI RT (напр. 65100:10010)', 'Label 1 = L2VNI (10010)', 'Таблиця L2 MAC + кеш придушення ARP NVE', 'Наявні локально VLAN 10 / `evpn vni 10010 l2`'],
          ['L3 Symmetric IRB хостовий маршрут', 'L3VNI EVPN RT (напр. 65100:50001)', 'Label 2 = L3VNI (50001)', 'Tenant VRF RIB/FIB `/32` + RMAC (`0x0603`)', '`vrf context TENANT-A` + `member vni 50001 associate-vrf`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост 10.10.10.50 досяжний усередині VLAN 10, але на віддаленому Leaf-2 (із VLAN 20 у TENANT-A) відсутній маршрут `/32` для `10.10.10.50`',
          causes: [
            'Згенерований Type 2 є лише MAC-only (`/216`), бо на Leaf-1 відсутній активний `interface Vlan10` SVI або немає запису ARP для `10.10.10.50`.',
            'У `vrf context TENANT-A -> address-family ipv4 unicast` пропущено `route-target both auto evpn`, тому BGP експортував лише L2VNI RT без L3VNI RT і Label 2.'
          ],
          resolution: [
            'Перевірте `show ip arp vrf TENANT-A` на Leaf-1 на наявність запису `10.10.10.50` (пінгуйте з локального SVI, якщо хост тихий).',
            'Перевірте `show bgp l2vpn evpn 10.10.10.50` на подвійні мітки (`10010/50001`), `Router MAC` і `RT:65100:50001`; додайте `route-target both auto evpn` і `member vni 50001 associate-vrf`.'
          ]
        },
        {
          symptom: 'ARP Suppression не працює або CLI `suppress-arp` видає помилку ресурсів TCAM на Nexus 9300',
          causes: [
            'Регіон TCAM `arp-ether` має розмір `0` (недостатньо double-wide ACL TCAM для перенаправлення ARP snooping).',
            'У VLAN відсутній SVI з `ip address` або `host-reachability protocol bgp` на `nve1`.'
          ],
          resolution: [
            'Перевірте `show hardware access-list tcam region | include arp-ether` і виділіть `hardware access-list tcam region arp-ether 256 double-wide` (на деяких платформах потрібне перезавантаження).',
            'Підтвердіть, що `show ip arp suppression-cache vlan 10` заповнюється віддаленими парами IP-to-MAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому маршрут EVPN Route Type 2 MAC/IP несе дві мітки VNI і два Route Targets?',
          a: 'B1-B2: Одна мітка й RT слугують для L2-комутації у VLAN, а друга мітка й RT — для L3-маршрутизації в тенантному VRF. Деталі Senior: Label 1 (`L2VNI`) + L2VNI RT дозволяють віддаленим Leaf із тим самим VLAN встановити MAC та запис ARP suppression. Label 2 (`L3VNI`) + L3VNI EVPN RT дозволяють віддаленим Leaf того самого VRF — навіть без цього VLAN — імпортувати `/32` для Symmetric IRB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що станеться з маршрутом Type 2 MAC/IP, якщо налаштувати `route-target both auto` у `vrf context`, але забути ключове слово `evpn` (`route-target both auto evpn`)?',
          a: 'B1-B2: VRF не експортує та не імпортує маршрути EVPN для L3VNI, що ламає міжпідмережну маршрутизацію. Деталі Senior: Звичайне `route-target both auto` стосується сімейств адрес VPNv4/VPNv6, а не L2VPN EVPN. Без `route-target both auto evpn` BGP не додає L3VNI RT до маршрутів Type 2 MAC/IP і Type 5, і віддалені Leaf не імпортують `/32` у тенантний VRF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У чому різниця між MAC-адресою хоста всередині Type 2 NLRI та Router MAC Extended Community (`0x0603`)?',
          a: 'B1-B2: MAC у NLRI належить серверу або VM, тоді як Router MAC належить самому комутатору Nexus Leaf VTEP. Деталі Senior: Під час Symmetric IRB вхідний Leaf маршрутизує кадр, інкапсулює його з `VNI = L3VNI` і підміняє внутрішній MAC призначення на Router MAC вихідного VTEP (`0x0603`), щоб вихідний VTEP розпізнав кадр як призначений своєму L3-інтерфейсу й виконав пошук у VRF до MAC сервера.',
          difficulty: 'Senior'
        },
        {
          q: 'Як хост може бути досяжним у межах власного Leaf і свого L2VNI, залишаючись недосяжним через L3VNI Symmetric IRB з іншого VLAN?',
          a: 'B1-B2: Якщо хост ніколи не надсилав ARP до свого Leaf SVI, існує лише MAC-only Type 2, тому віддалені Leaf не мають `/32` маршруту (якщо не рятує `/24` Type 5). Деталі Senior: Тихі хости зі статичним IP без ARP до Anycast Gateway або Leaf без `ip forward` на L3VNI SVI / `member vni <L3VNI> associate-vrf` блокують поширення подвійних міток MAC/IP або інсталяцію у VRF RIB навіть за робочої L2-комутації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит подвійного імпорту міток і RT у Type 2 MAC/IP',
        objectives: [
          'Спостерігати, як віддалений Leaf без VLAN 10 імпортує `10.10.10.50/32` у `vrf TENANT-A` через L3VNI RT',
          'Перевірити точні внутрішні й зовнішні значення заголовків для Symmetric IRB'
        ],
        steps: [
          'Налаштуйте Leaf-1 із VLAN 10 (VNI 10010) і Leaf-2 із VLAN 20 (VNI 10020) у спільному `vrf context TENANT-A` (`L3VNI 50001`).',
          'Інспектуйте `show bgp l2vpn evpn 10.10.10.50` на Leaf-2 і підтвердьте імпорт ЛИШЕ у `[VRF TENANT-A]`, а не в жоден L2VNI на Leaf-2.',
          'Простежте пакет від `10.10.20.60` (Leaf-2) до `10.10.10.50` (Leaf-1): перевірте зовнішній VNI `50001` і внутрішній DMAC = Router MAC Leaf-1.'
        ]
      }
    },
    {
      title: 'Route Type 2 (MAC/IP Host Route): podwójne etykiety L2VNI/L3VNI, podwójny import RT, RMAC i ARP Suppression',
      designBrief:
        'Przeanalizuj wszystkie 13 wymiarów tras hosta EVPN Route Type 2 MAC/IP — wyjaśniając, dlaczego jeden BGP UPDATE przenosi jednocześnie etykiety L2VNI i L3VNI, dwa Route Targets oraz Router MAC dla Symmetric IRB i ARP Suppression.',
      overview:
        'Podczas gdy MAC-only Type 2 realizuje przełączanie Layer 2, **Route Type 2 MAC/IP** (`IP Length = 32` dla IPv4 lub `128` dla IPv6) napędza **routing hostów Symmetric IRB** oraz **rozproszone tłumienie ARP/ND**. Gdy Leaf posiadający Anycast Gateway SVI najemcy (oraz `suppress-arp` lub aktywną naukę ARP/ND) rozwiąże powiązanie IP-do-MAC hosta, NX-OS generuje **jeden komunikat BGP EVPN Type 2 MAC/IP UPDATE**, który jednocześnie zasila dwie niezależne tabele na zdalnych Leaf: (1) **pamięć podręczną MAC + ARP suppression w L2VNI** (przez Label 1 = `L2VNI` i L2VNI RT) oraz (2) **Tenant VRF RIB/FIB w L3VNI** jako trasę hosta `/32` (lub `/128`) (przez Label 2 = `L3VNI`, L3VNI RT i **Router MAC Extended Community `0x0603`**).',
      keyConcepts: [
        {
          term: 'Wymiary 1–3: Cel, urządzenie generujące i warunki',
          detail: '**Cel**: rozgłaszać osiągalność hosta `/32` IPv4 (`/128` IPv6) dla międzypodsieciowego routingu Symmetric IRB i zasilać zdalne tablice tłumienia ARP/ND. **Urządzenie generujące**: Leaf VTEP utrzymujący lokalny interfejs L3 Anycast Gateway SVI (`interface Vlan<x>`) i wpis ARP/ND. **Warunki**: skonfigurowany `fabric forwarding anycast-gateway-mac`, `vrf context` najemcy powiązany z `L3VNI` (`vni <L3VNI>` + `route-target both auto evpn`), SVI L2VNI w tym VRF (`ip forward` na L3VNI SVI, `fabric forwarding mode anycast-gateway` na SVI hostów) oraz aktywny lokalny wpis ARP/ND.'
        },
        {
          term: 'Wymiary 4–7: Pola NLRI, RD, RT i Next-Hop',
          detail: '**Pola NLRI**: `RD (8B) | ESI (10B) | Eth Tag (4B) | MAC Len (48) | MAC (6B) | IP Len (32 lub 128) | IP Addr (4B/16B) | Label1=L2VNI (3B) | Label2=L3VNI (3B)`. **RD**: RD L2VNI (trasa pochodzi z tabeli MAC-IP L2VNI). **RT**: **podwójne Route Targets** jednocześnie — `L2VNI RT` (np. `65100:10010`) ORAZ `L3VNI VRF RT` (np. `65100:50001`). **Next-hop**: Loopback IP źródłowego VTEP (Anycast VIP na vPC; PIP na pojedynczym Leaf).'
        },
        {
          term: 'Wymiary 8–9: Powiązanie z Data Plane i interpretacja przez odbiorcę',
          detail: '**Powiązanie z płaszczyzną przekazywania**: zdalny Leaf w **tym samym L2VNI** importuje trasę przez **L2VNI RT**, instalując MAC w `mac address-table` (VXLAN `L2VNI`) i IP->MAC w **cache tłumienia ARP**. Zdalny Leaf w **innym L2VNI tego samego Tenant VRF** NIE importuje L2VNI RT, ale **importuje trasę przez L3VNI RT**, instalując `10.10.10.50/32` w Tenant VRF FIB z `VXLAN L3VNI 50001`, zewnętrznym VTEP Next-Hop i **wewnętrznym MAC docelowym = Router MAC (`0x0603`)** wyjściowego VTEP!'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymiary 10–12: Objawy braku, oczekiwane dowody i diagnostyka',
          detail: '**Objawy braku**: L2 wewnątrz VLAN działa (istnieje MAC-only), tłumienie ARP wraca do zalewania, a **między-VLAN Symmetric IRB zawodzi lub nieoptymalnie spada na trasę `/24` Type 5** (albo czarną dziurę bez Type 5). **Oczekiwane dowody**: `show bgp l2vpn evpn route-type 2` wyświetla `[2]:[0]:[0]:[48]:[mac]:[32]:[ip]/272` z `Label: 10010/50001`, dwoma RT (`65100:10010 65100:50001`) oraz `Router MAC:<rmac>`. **Diagnostyka**: sprawdź `show ip arp vlan <x>`, `show l2route evpn mac-ip all`, obecność `route-target both auto evpn` w `vrf context` i wpis `/32` w `show ip route vrf <tenant>`.'
        },
        {
          title: 'Wymiar 13: Ograniczenia platform i wydań NX-OS 10.4(x)',
          detail: '**Ograniczenia platform/NX-OS**: NX-OS 10.4(x) na Nexus 9300/9500 wymaga odpowiedniego profilu TCAM; `suppress-arp` wymaga wydzielenia TCAM (`hardware access-list tcam region arp-ether <size> double-wide` na starszych profilach przed domyślnymi ustawieniami 10.x), a ciche hosty bez ARP/GARP nie generują Type 2 MAC/IP aż do odpytania.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nie wdrażaj `suppress-arp` bez weryfikacji wolnego miejsca TCAM `arp-ether` (`show hardware access-list tcam region`); na przełącznikach Nexus 9300 z wyczerpanym TCAM włączenie `suppress-arp` zawodzi po cichu lub odrzuca odpowiedzi ARP, psując rozwiązywanie IP w całym L2VNI.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-macip-irb` przed modyfikacją EVPN RT w `vrf context`, `suppress-arp` lub powiązań L3VNI SVI. Jeśli trasy `/32` znikną ze zdalnych VRF lub zawiedzie ARP, uruchom `rollback running-config checkpoint pre-macip-irb`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Symmetric IRB i podwójnych RT dla Type 2 MAC/IP w NX-OS 10.4(x) (Simulated evidence)',
        'Inspekcja podwójnych etykiet, podwójnych RT, RMAC i instalacji /32 w Tenant RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.10.50` wyświetla `[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272` z `Label: 10010/50001`, obydwoma RT (`65100:10010` i `65100:50001`) oraz `Router MAC`. Na zdalnym Leaf-2 (nawet bez VLAN 10) `show ip route 10.10.10.50 vrf TENANT-A` instaluje `10.10.10.50/32` przez `10.255.254.1 (segid: 50001, rmac: ...)` dla Symmetric IRB.',
      comparisonTable: {
        title: 'Jak jedna trasa Type 2 MAC/IP zasila dwie odrębne płaszczyzny przekazywania',
        headers: ['Płaszczyzna odbiorcy', 'Wyzwalający Route Target', 'Użyta etykieta', 'Zaprogramowana tabela na zdalnym Leaf', 'Wymagana lokalna konfiguracja Leaf'],
        rows: [
          ['Przełączanie L2 i ARP Suppression', 'L2VNI RT (np. 65100:10010)', 'Label 1 = L2VNI (10010)', 'Tabela L2 MAC + cache tłumienia ARP NVE', 'Obecne lokalnie VLAN 10 / `evpn vni 10010 l2`'],
          ['Routing hostów L3 Symmetric IRB', 'L3VNI EVPN RT (np. 65100:50001)', 'Label 2 = L3VNI (50001)', 'Tenant VRF RIB/FIB `/32` + RMAC (`0x0603`)', '`vrf context TENANT-A` + `member vni 50001 associate-vrf`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host 10.10.10.50 jest osiągalny w VLAN 10, ale zdalny Leaf-2 (obsługujący VLAN 20 w TENANT-A) nie ma trasy `/32` dla `10.10.10.50`',
          causes: [
            'Wygenerowana trasa Type 2 jest wyłącznie MAC-only (`/216`), ponieważ Leaf-1 nie ma aktywnego `interface Vlan10` SVI lub brakuje wpisu ARP dla `10.10.10.50`.',
            'Pominięto `route-target both auto evpn` pod `vrf context TENANT-A -> address-family ipv4 unicast`, więc BGP wyeksportował tylko L2VNI RT bez L3VNI RT i Label 2.'
          ],
          resolution: [
            'Potwierdź w `show ip arp vrf TENANT-A` na Leaf-1 obecność aktywnego wpisu `10.10.10.50` (wyślij ping z lokalnego SVI, jeśli host milczy).',
            'Sprawdź `show bgp l2vpn evpn 10.10.10.50` pod kątem podwójnych etykiet (`10010/50001`), `Router MAC` i `RT:65100:50001`; dodaj `route-target both auto evpn` i `member vni 50001 associate-vrf`.'
          ]
        },
        {
          symptom: 'ARP Suppression nie działa lub CLI `suppress-arp` zgłasza błąd zasobów TCAM na Nexus 9300',
          causes: [
            'Region TCAM `arp-ether` ma wartość `0` (brak wydzielonego double-wide ACL TCAM dla przekierowania ARP snooping).',
            'Sieć VLAN nie posiada SVI z `ip address` lub brakuje `host-reachability protocol bgp` na `nve1`.'
          ],
          resolution: [
            'Sprawdź `show hardware access-list tcam region | include arp-ether` i wydziel `hardware access-list tcam region arp-ether 256 double-wide` (na części platform wymaga przeładowania).',
            'Potwierdź, że `show ip arp suppression-cache vlan 10` wypełnia się zdalnymi wpisami IP-to-MAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego trasa EVPN Route Type 2 MAC/IP przenosi dwie etykiety VNI i dwa Route Targets?',
          a: 'B1-B2: Jedna etykieta i RT obsługują przełączanie L2 w obrębie VLAN, a druga etykieta i RT routing L3 w obrębie VRF najemcy. Szczegóły Senior: Label 1 (`L2VNI`) + L2VNI RT pozwalają zdalnym Leaf współdzielącym ten VLAN zainstalować MAC i wpis tłumienia ARP. Label 2 (`L3VNI`) + L3VNI EVPN RT pozwalają zdalnym Leaf w tym samym VRF — nawet bez skonfigurowanego tego VLAN — zaimportować trasę `/32` dla Symmetric IRB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie z trasą Type 2 MAC/IP, jeśli skonfigurujesz `route-target both auto` w `vrf context`, ale zapomnisz słowa kluczowego `evpn` (`route-target both auto evpn`)?',
          a: 'B1-B2: VRF nie eksportuje ani nie importuje tras EVPN dla L3VNI, co przerywa routing międzypodsieciowy. Szczegóły Senior: Zwykłe `route-target both auto` dotyczy rodzin adresów VPNv4/VPNv6, a nie L2VPN EVPN. Bez `route-target both auto evpn` BGP pomija L3VNI RT na trasach Type 2 MAC/IP i Type 5, a zdalne Leaf nie mogą zaimportować tras `/32` do VRF najemcy.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest różnica między adresem MAC hosta w Type 2 NLRI a Router MAC Extended Community (`0x0603`)?',
          a: 'B1-B2: MAC w NLRI należy do serwera lub VM, podczas gdy Router MAC należy do samego przełącznika Nexus Leaf VTEP. Szczegóły Senior: Podczas Symmetric IRB wejściowy Leaf routuje ramkę, kapsułkuje ją z `VNI = L3VNI` i przepisuje wewnętrzny docelowy MAC na Router MAC wyjściowego VTEP (`0x0603`), aby wyjściowy VTEP rozpoznał ją jako skierowaną do swojego interfejsu L3 i wykonał końcowy lookup w VRF do MAC serwera.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak host może być osiągalny na własnym Leaf i w swoim L2VNI, pozostając jednocześnie nieosiągalnym przez L3VNI Symmetric IRB z innego VLAN?',
          a: 'B1-B2: Jeśli host nigdy nie wywołał ARP na SVI swojego Leaf, istnieje tylko trasa MAC-only Type 2, więc zdalne Leaf nie mają trasy `/32` (chyba że ratuje je `/24` Type 5). Szczegóły Senior: Ciche hosty ze statycznym IP bez ARP do Anycast Gateway lub Leaf bez `ip forward` na L3VNI SVI / `member vni <L3VNI> associate-vrf` blokują propagację podwójnych etykiet MAC/IP lub instalację w VRF RIB przy działającym przełączaniu L2.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt podwójnego importu etykiet i RT w Type 2 MAC/IP',
        objectives: [
          'Zaobserwować, jak zdalny Leaf bez VLAN 10 importuje `10.10.10.50/32` do `vrf TENANT-A` przez L3VNI RT',
          'Zweryfikować dokładne wartości nagłówków wewnętrznych i zewnętrznych dla Symmetric IRB'
        ],
        steps: [
          'Skonfiguruj Leaf-1 z VLAN 10 (VNI 10010) i Leaf-2 z VLAN 20 (VNI 10020), współdzielące `vrf context TENANT-A` (`L3VNI 50001`).',
          'Sprawdź `show bgp l2vpn evpn 10.10.10.50` na Leaf-2 i potwierdź import WYŁĄCZNIE do `[VRF TENANT-A]`, a nie do żadnego L2VNI na Leaf-2.',
          'Prześledź pakiet z `10.10.20.60` (Leaf-2) do `10.10.10.50` (Leaf-1): zweryfikuj zewnętrzne VNI `50001` oraz wewnętrzny DMAC = Router MAC Leaf-1.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. evpn5d2b-rt-type3-imet
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type3-imet',
    {
      title: 'Route Type 3 (IMET): PMSI Tunnel Attribute, Ingress Replication проти Underlay Multicast',
      designBrief:
        'Охопіть усі 13 вимірів EVPN Route Type 3 (Inclusive Multicast Ethernet Tag), прапорці та типи тунелів PMSI Tunnel Attribute, списки реплікації Ingress Replication і взаємодію з underlay multicast.',
      overview:
        'EVPN **Route Type 3 (Inclusive Multicast Ethernet Tag / IMET)** автоматизує виявлення всіх віддалених VTEP, які беруть участь у певному **L2VNI**, щоб кадри Broadcast, Unknown Unicast та Multicast (**BUM**) могли реплікуватися через underlay. Замість статичних списків VTEP або PIM ASM/Bidir Rendezvous Points в underlay кожен Leaf з налаштуванням **Ingress Replication (`ingress-replication protocol bgp`)** генерує маршрут Type 3 з **PMSI Tunnel Attribute (PTA, Path Attribute 22)**, де Tunnel Type = `6` (Ingress Replication), своїм VTEP IP і L2VNI. Отримувачі розбирають PTA та динамічно будують список віддалених вузлів на `nve1` для цього VNI.',
      keyConcepts: [
        {
          term: 'Виміри 1–3: Призначення, пристрій-генератор і умови',
          detail: '**Призначення**: автовиявлення віддалених VTEP на L2VNI та побудова списку реплікації BUM (HER — Head-End Replication). **Пристрій-генератор**: кожен Leaf VTEP із `ingress-replication protocol bgp` на `member vni <L2VNI>`. **Умови**: `interface nve1` UP (`source-interface` loopback UP), `host-reachability protocol bgp`, `member vni <L2VNI> -> ingress-replication protocol bgp`, активний VLAN і відповідні `evpn -> vni <L2VNI> l2` RD/RT.'
        },
        {
          term: 'Виміри 4–7: Поля NLRI, RD, RT та Next-Hop',
          detail: '**Поля NLRI**: `RD (8B) | Ethernet Tag ID (4B, 0) | IP Addr Len (1B, 32/128) | Originating Router IP (4B/16B)`. Плюс **PMSI Tunnel Attribute (Attr 22)**: `Flags (1B) | Tunnel Type (1B, 6=Ingress Replication) | MPLS Label/L2VNI (3B) | Tunnel Identifier (4B VTEP IP)`. **RD**: L2VNI RD. **RT**: L2VNI RT (`route-target export auto`). **Next-hop**: Loopback IP генеруючого VTEP (спільний Anycast VIP у vPC; PIP в одиночному Leaf/ESI-MH).'
        },
        {
          term: 'Виміри 8–9: Звʼязок із Data Plane та інтерпретація отримувачем',
          detail: '**Звʼязок із площиною пересилання**: отримуючий Leaf програмує апаратний список NVE Ingress Replication (`show nve vni <vni> detail` / `show nve peers`) із `{L2VNI -> Remote VTEP IP}`, витягнутим із Tunnel Identifier у PTA. **Інтерпретація отримувачем**: коли Leaf-2 імпортує маршрут Type 3 за RT `evpn -> vni <L2VNI> l2` і бачить `Tunnel Type = Ingress Replication (6)`, він додає цей Tunnel Identifier IP як ціль реплікації BUM для цього L2VNI (дедуплікуючи однакові Anycast VIP від пари vPC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Виміри 10–12: Симптоми відсутності, очікувані докази й діагностика',
          detail: '**Симптоми при відсутності** (у фабриці з IR): широкомовні ARP, DHCP та unknown-unicast кадри **тихо відкидаються або не доходять до віддалених Leaf**, хоча сесія BGP `Established` і маршрути Type 2 MAC працюють для вже відомих потоків! **Очікувані докази**: `show bgp l2vpn evpn route-type 3` показує `[3]:[0]:[32]:[<VTEP-IP>]/88` із `PMSI Tunnel: Type 6 (Ingress Replication), Label: <L2VNI>, Tunnel Id: <VTEP-IP>`. **Діагностика**: перевірте `show nve peers`, `show nve vni <vni> detail`, упевніться в `ingress-replication protocol bgp` (не `static` і не неузгоджений `mcast-group`) і стані UP для `source-interface` на `nve1`.'
        },
        {
          title: 'Вимір 13: Обмеження платформ та релізів NX-OS 10.4(x)',
          detail: '**Обмеження платформ/NX-OS**: NX-OS 10.4(x) підтримує як `ingress-replication protocol bgp` (Type 3 IMET), так і `mcast-group` (PIM ASM/Bidir underlay). При `mcast-group` NX-OS НЕ покладається на Type 3 IMET для пересилання BUM; однак **EVPN ESI Multi-Homing суворо вимагає `ingress-replication protocol bgp`** (Type 3). Також враховуйте ліміти розгалуження HER на Nexus 9300 Cloud Scale ASIC при сотнях VTEP на один VNI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте `mcast-group` та `ingress-replication protocol bgp` для одного й того самого L2VNI на різних Leaf фабрики: Leaf з IR шлють unicast-копії VXLAN до вузлів із Type 3, тоді як multicast Leaf чекають на дерева `(*,G)` / `(S,G)` і не генерують Type 3, спричиняючи асиметричний blackhole BUM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-bum-mode` перед міграцією L2VNI між `mcast-group` та `ingress-replication protocol bgp`. Якщо між стійками зникає broadcast/ARP, негайно виконайте `rollback running-config checkpoint pre-bum-mode`.'
        }
      ],
      cliTitles: [
        'Інспекція Type 3 IMET та PMSI Tunnel Attribute (Type 6 IR) у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка програмування списку NVE Head-End Replication із Type 3 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 3` виводить `[3]:[0]:[32]:[10.255.254.1]/88` і `[3]:[0]:[32]:[10.255.254.2]/88` із `PMSI Tunnel Attribute: Ingress Replication (6)` та `Label: 10010`, а `show nve peers` підтверджує стан `Up` для віддалених VTEP, вивчених через `CP` (Control Plane).',
      comparisonTable: {
        title: 'Моделі реплікації BUM: Type 3 IMET Ingress Replication проти Underlay Multicast',
        headers: ['Вимір', 'Ingress Replication (Type 3 IMET)', 'Underlay Multicast (ASM / Bidir)'],
        rows: [
          ['Чи потрібен маршрут BGP Type 3?', 'Так (обовʼязковий на кожен IR L2VNI)', 'Ні (деревом BUM керує underlay PIM/IGMP)'],
          ['PMSI Tunnel Attribute', 'Tunnel Type 6 (Ingress Replication)', 'Не використовується у стандартному NX-OS mcast-group'],
          ['Складність Underlay', 'Нуль PIM/RP у spine/leaf underlay', 'Потрібні PIM, Anycast RP / Bidir RP на Spine'],
          ['Навантаження реплікації', 'Вхідний VTEP реплікує N-1 unicast-копій', 'Spine в underlay реплікують multicast одноразово на хоп'],
          ['Підтримка NX-OS EVPN ESI-MH', 'Підтримується (обовʼязково)', 'Не підтримується для ESI-MH на NX-OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Широкомовні ARP-запити від хостів на Leaf-1 не доходять до хостів на Leaf-2 у VLAN 10 попри здоровий underlay unicast',
          causes: [
            'На Leaf-2 `member vni 10010` налаштовано на `mcast-group 239.1.1.10`, тоді як Leaf-1 використовує `ingress-replication protocol bgp`, тому Leaf-2 не генерує Type 3.',
            'Route-map на Spine RR або Leaf обрізала Path Attribute 22 (PMSI) або відкинула маршрути Type 3.'
          ],
          resolution: [
            'Виконайте `show nve vni 10010 detail` на обох Leaf і підтвердьте однаковий режим реплікації (`Control-Plane` / `IR`).',
            'Перевірте `show bgp l2vpn evpn route-type 3` на Leaf-1, щоб переконатися в наявності VTEP IP Leaf-2 з валідним атрибутом `PMSI Tunnel`.'
          ]
        },
        {
          symptom: '`show bgp l2vpn evpn route-type 3` містить маршрут Leaf-2, але `show nve peers` на Leaf-1 залишається порожнім',
          causes: [
            'Інтерфейс `nve1` на Leaf-1 у стані `admin down` або його `source-interface loopback1` вимкнений.',
            'У таблиці маршрутизації default VRF на Leaf-1 відсутній `/32` маршрут до VTEP Tunnel Id Leaf-2 (`10.255.254.2`), що блокує підняття NVE peer.'
          ],
          resolution: [
            'Перевірте, що `show interface nve1` та `show interface loopback1` мають статус `up/up`.',
            'Перевірте `show ip route 10.255.254.2` у default VRF на наявність ECMP-досяжності в underlay.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку задачу розвʼязує EVPN Route Type 3 (IMET) у фабриці VXLAN?',
          a: 'B1-B2: Він автоматично виявляє всі віддалені VTEP у межах L2VNI, щоб комутатори знали, куди надсилати широкомовний та multicast BUM-трафік. Деталі Senior: У фабриках з Ingress Replication без underlay PIM multicast кожен VTEP генерує маршрут Type 3 IMET для кожного L2VNI з власним VTEP IP і L2VNI в PMSI Tunnel Attribute (Type 6). Віддалені VTEP імпортують збіжні RT і динамічно формують апаратні списки HER.',
          difficulty: 'Foundation'
        },
        {
          q: 'Який атрибут шляху BGP у Route Type 3 переносить VTEP IP і VNI для Ingress Replication?',
          a: 'B1-B2: PMSI Tunnel Attribute (Attribute 22) переносить Tunnel Type, мітку VNI та Tunnel Identifier IP VTEP. Деталі Senior: RFC 7432 використовує PMSI Tunnel Attribute із Tunnel Type = `6` (Ingress Replication), записує L2VNI (напр. `10010`) у 3-байтне поле Label і встановлює Tunnel Identifier рівним loopback IP генеруючого VTEP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що станеться, якщо Leaf отримує Route Type 3 IMET із відповідним L2VNI RT, але його underlay OSPF/eBGP не має маршруту до PMSI Tunnel Identifier?',
          a: 'B1-B2: BGP залишає маршрут невалідним/недосяжним, і інтерфейс NVE не додає цей VTEP до свого списку реплікації. Деталі Senior: Оскільки BGP Next-Hop і PMSI Tunnel Id розвʼязуються через RIB default VRF в underlay, недосяжний loopback VTEP не дає маршруту перемогти у відборі найкращого шляху BGP (`next-hop inaccessible`) і блокує створення NVE peer, тихо відкидаючи BUM до цього Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому два партнери vPC Anycast VTEP, що анонсують Type 3 IMET для одного L2VNI, не змушують віддалені Leaf надсилати дублікати BUM-пакетів?',
          a: 'B1-B2: Обидва партнери vPC анонсують один і той самий спільний Anycast VTEP IP, тому віддалені Leaf обʼєднують їх в один пункт призначення NVE. Деталі Senior: Обидва Leaf vPC встановлюють BGP Next-Hop і PMSI Tunnel Identifier у спільну вторинну адресу loopback Anycast VIP (`10.255.254.1`). Віддалені Leaf встановлюють одного NVE peer і шлють одну копію VXLAN BUM, яка ECMP-хешується на одного з партнерів vPC з дотриманням правил запобігання петлям vPC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка розбору PMSI Type 3 IMET та динамічного виявлення NVE-сусідів',
        objectives: [
          'Декодувати Type 3 NLRI `[3]:[0]:[32]:[<VTEP-IP>]/88` і PMSI Tunnel Attribute Type 6',
          'Побачити, як додавання `ingress-replication protocol bgp` динамічно додає віддалені VTEP у `show nve peers`'
        ],
        steps: [
          'Перевірте `show nve peers` до налаштування `member vni 10010` на Leaf-2 і підтвердіть нуль сусідів.',
          'Додайте `member vni 10010 -> ingress-replication protocol bgp` та `evpn -> vni 10010 l2` на Leaf-2.',
          'Інспектуйте `show bgp l2vpn evpn route-type 3` на Leaf-1, знайдіть PMSI Tunnel Attribute Leaf-2 (Type 6, Label 10010) і перевірте перехід `show nve peers` у `Up`.'
        ]
      }
    },
    {
      title: 'Route Type 3 (IMET): PMSI Tunnel Attribute, Ingress Replication vs Underlay Multicast',
      designBrief:
        'Poznaj wszystkie 13 wymiarów EVPN Route Type 3 (Inclusive Multicast Ethernet Tag), flagi i typy tuneli PMSI Tunnel Attribute, listy replikacji Ingress Replication oraz interakcję z underlay multicast.',
      overview:
        'EVPN **Route Type 3 (Inclusive Multicast Ethernet Tag / IMET)** automatyzuje wykrywanie wszystkich zdalnych VTEP uczestniczących w danym **L2VNI**, aby ramki Broadcast, Unknown Unicast oraz Multicast (**BUM**) mogły być replikowane przez underlay. Zamiast statycznych list VTEP lub punktów Rendezvous Point PIM ASM/Bidir w underlay, każdy Leaf ze skonfigurowanym **Ingress Replication (`ingress-replication protocol bgp`)** generuje trasę Type 3 z **PMSI Tunnel Attribute (PTA, Path Attribute 22)** z Tunnel Type = `6` (Ingress Replication), swoim adresem VTEP IP i L2VNI. Odbierające Leaf analizują PTA i dynamicznie budują listę zdalnych peerów `nve1` dla tego VNI.',
      keyConcepts: [
        {
          term: 'Wymiary 1–3: Cel, urządzenie generujące i warunki',
          detail: '**Cel**: automatyczne wykrywanie zdalnych VTEP per L2VNI i budowa listy replikacji BUM (HER — Head-End Replication). **Urządzenie generujące**: każdy Leaf VTEP ze skonfigurowanym `ingress-replication protocol bgp` pod `member vni <L2VNI>`. **Warunki**: `interface nve1` UP (`source-interface` loopback UP), `host-reachability protocol bgp`, `member vni <L2VNI> -> ingress-replication protocol bgp`, aktywny VLAN oraz pasujące RD/RT w `evpn -> vni <L2VNI> l2`.'
        },
        {
          term: 'Wymiary 4–7: Pola NLRI, RD, RT i Next-Hop',
          detail: '**Pola NLRI**: `RD (8B) | Ethernet Tag ID (4B, 0) | IP Addr Len (1B, 32/128) | Originating Router IP (4B/16B)`. Dodatkowo **PMSI Tunnel Attribute (Attr 22)**: `Flags (1B) | Tunnel Type (1B, 6=Ingress Replication) | MPLS Label/L2VNI (3B) | Tunnel Identifier (4B VTEP IP)`. **RD**: L2VNI RD. **RT**: L2VNI RT (`route-target export auto`). **Next-hop**: Loopback IP źródłowego VTEP (współdzielony Anycast VIP w vPC; PIP w pojedynczym Leaf/ESI-MH).'
        },
        {
          term: 'Wymiary 8–9: Powiązanie z Data Plane i interpretacja przez odbiorcę',
          detail: '**Powiązanie z płaszczyzną przekazywania**: odbierający Leaf programuje sprzętową listę NVE Ingress Replication (`show nve vni <vni> detail` / `show nve peers`) wpisem `{L2VNI -> Remote VTEP IP}` odczytanym z Tunnel Identifier w PTA. **Interpretacja odbiorcy**: gdy Leaf-2 zaimportuje trasę Type 3 pasującą do RT `evpn -> vni <L2VNI> l2` i zobaczy `Tunnel Type = Ingress Replication (6)`, dodaje ten adres Tunnel Identifier jako cel replikacji BUM dla tego L2VNI (deduplikując identyczne Anycast VIP z pary vPC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymiary 10–12: Objawy braku, oczekiwane dowody i diagnostyka',
          detail: '**Objawy braku** (w fabryce z IR): ramki rozgłoszeniowe ARP, DHCP i unknown-unicast są **po cichu odrzucane lub nie docierają do zdalnych Leaf**, mimo że sesja BGP jest `Established`, a trasy Type 2 MAC działają dla znanych przepływów! **Oczekiwane dowody**: `show bgp l2vpn evpn route-type 3` wyświetla `[3]:[0]:[32]:[<VTEP-IP>]/88` z `PMSI Tunnel: Type 6 (Ingress Replication), Label: <L2VNI>, Tunnel Id: <VTEP-IP>`. **Diagnostyka**: sprawdź `show nve peers`, `show nve vni <vni> detail`, potwierdź `ingress-replication protocol bgp` (nie `static` ani niezgodne `mcast-group`) oraz stan UP dla `source-interface` na `nve1`.'
        },
        {
          title: 'Wymiar 13: Ograniczenia platform i wydań NX-OS 10.4(x)',
          detail: '**Ograniczenia platform/NX-OS**: NX-OS 10.4(x) obsługuje zarówno `ingress-replication protocol bgp` (Type 3 IMET), jak i `mcast-group` (PIM ASM/Bidir underlay). Przy `mcast-group` NX-OS NIE używa Type 3 IMET do przekazywania BUM; jednak **EVPN ESI Multi-Homing bezwzględnie wymaga `ingress-replication protocol bgp`** (Type 3). Należy też uwzględnić limity rozgałęzienia HER na układach Nexus 9300 Cloud Scale ASIC przy setkach VTEP na VNI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj `mcast-group` i `ingress-replication protocol bgp` dla tego samego L2VNI na różnych Leaf fabryki: Leaf z IR wysyłają kopie unicast VXLAN do peerów z Type 3, podczas gdy Leaf multicast czekają na drzewa `(*,G)` / `(S,G)` i nie generują Type 3, powodując asymetryczny blackhole BUM.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-bum-mode` przed migracją L2VNI między `mcast-group` a `ingress-replication protocol bgp`. Jeśli między szafami zniknie ruch broadcast/ARP, natychmiast wykonaj `rollback running-config checkpoint pre-bum-mode`.'
        }
      ],
      cliTitles: [
        'Inspekcja Type 3 IMET i PMSI Tunnel Attribute (Type 6 IR) w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja programowania listy NVE Head-End Replication z Type 3 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 3` wyświetla `[3]:[0]:[32]:[10.255.254.1]/88` i `[3]:[0]:[32]:[10.255.254.2]/88` z `PMSI Tunnel Attribute: Ingress Replication (6)` oraz `Label: 10010`, a `show nve peers` potwierdza zdalne VTEP w stanie `Up` nauczone przez `CP` (Control Plane).',
      comparisonTable: {
        title: 'Modele replikacji BUM: Type 3 IMET Ingress Replication vs Underlay Multicast',
        headers: ['Wymiar', 'Ingress Replication (Type 3 IMET)', 'Underlay Multicast (ASM / Bidir)'],
        rows: [
          ['Czy wymagana trasa BGP Type 3?', 'Tak (obowiązkowa per IR L2VNI)', 'Nie (drzewo BUM buduje underlay PIM/IGMP)'],
          ['PMSI Tunnel Attribute', 'Tunnel Type 6 (Ingress Replication)', 'Nieużywany w standardowym NX-OS mcast-group'],
          ['Złożoność Underlay', 'Zero PIM/RP w spine/leaf underlay', 'Wymaga PIM, Anycast RP / Bidir RP na Spine'],
          ['Obciążenie replikacji', 'Wejściowy VTEP replikuje N-1 kopii unicast', 'Spine w underlay replikują multicast raz na przeskok'],
          ['Wsparcie NX-OS EVPN ESI-MH', 'Obsługiwane (obowiązkowe)', 'Nieobsługiwane dla ESI-MH na NX-OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rozgłoszenia ARP od hostów na Leaf-1 nigdy nie docierają do hostów na Leaf-2 w VLAN 10 mimo zdrowego underlay unicast',
          causes: [
            'Leaf-2 ma `member vni 10010` ustawione na `mcast-group 239.1.1.10`, podczas gdy Leaf-1 używa `ingress-replication protocol bgp`, więc Leaf-2 nie generuje trasy Type 3.',
            'Route-map na Spine RR lub Leaf wycięła Path Attribute 22 (PMSI) albo odrzuciła trasy Type 3.'
          ],
          resolution: [
            'Uruchom `show nve vni 10010 detail` na obu Leaf i potwierdź identyczny tryb replikacji (`Control-Plane` / `IR`).',
            'Sprawdź `show bgp l2vpn evpn route-type 3` na Leaf-1, aby potwierdzić obecność VTEP IP Leaf-2 z poprawnym atrybutem `PMSI Tunnel`.'
          ]
        },
        {
          symptom: '`show bgp l2vpn evpn route-type 3` zawiera trasę Leaf-2, ale `show nve peers` na Leaf-1 pozostaje puste',
          causes: [
            'Interfejs `nve1` na Leaf-1 jest w stanie `admin down` lub jego `source-interface loopback1` jest wyłączony.',
            'Tablica routingu default VRF nie ma trasy `/32` do VTEP Tunnel Id Leaf-2 (`10.255.254.2`), co blokuje podniesienie peera NVE.'
          ],
          resolution: [
            'Sprawdź, czy `show interface nve1` i `show interface loopback1` mają stan `up/up`.',
            'Sprawdź `show ip route 10.255.254.2` w default VRF pod kątem osiągalności ECMP w underlay.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje EVPN Route Type 3 (IMET) w fabryce VXLAN?',
          a: 'B1-B2: Automatycznie wykrywa wszystkie zdalne VTEP należące do danego L2VNI, dzięki czemu przełączniki wiedzą, dokąd wysyłać ruch broadcast i multicast BUM. Szczegóły Senior: W fabrykach Ingress Replication bez underlay PIM multicast każdy VTEP generuje trasę Type 3 IMET na L2VNI z własnym VTEP IP i L2VNI w PMSI Tunnel Attribute (Type 6). Zdalne VTEP importują pasujące RT i dynamicznie tworzą sprzętowe listy HER.',
          difficulty: 'Foundation'
        },
        {
          q: 'Który atrybut ścieżki BGP wewnątrz Route Type 3 przenosi adres VTEP IP i VNI dla Ingress Replication?',
          a: 'B1-B2: PMSI Tunnel Attribute (Attribute 22) przenosi Tunnel Type, etykietę VNI oraz adres Tunnel Identifier IP VTEP. Szczegóły Senior: RFC 7432 wykorzystuje PMSI Tunnel Attribute z Tunnel Type = `6` (Ingress Replication), wpisuje L2VNI (np. `10010`) w 3-bajtowe pole Label i ustawia Tunnel Identifier na adres loopback źródłowego VTEP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli Leaf odbierze trasę Route Type 3 IMET z pasującym L2VNI RT, ale jego underlay OSPF/eBGP nie ma trasy do PMSI Tunnel Identifier?',
          a: 'B1-B2: BGP oznacza trasę jako nieosiągalną, a interfejs NVE nie dodaje tego VTEP do swojej listy replikacji. Szczegóły Senior: Ponieważ BGP Next-Hop i PMSI Tunnel Id są rozwiązywane w tabeli RIB default VRF w underlay, nieosiągalny loopback VTEP uniemożliwia wygranie selekcji najlepszej ścieżki BGP (`next-hop inaccessible`) i blokuje utworzenie peera NVE, po cichu gubiąc ruch BUM do tego Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dwaj partnerzy vPC Anycast VTEP rozgłaszający Type 3 IMET dla tego samego L2VNI nie powodują wysyłania duplikatów BUM przez zdalne Leaf?',
          a: 'B1-B2: Obaj partnerzy vPC rozgłaszają ten sam współdzielony adres Anycast VTEP IP, więc zdalne Leaf łączą ich w jeden cel NVE. Szczegóły Senior: Obydwa Leaf vPC ustawiają BGP Next-Hop i PMSI Tunnel Identifier na współdzielony drugorzędny adres loopback Anycast VIP (`10.255.254.1`). Zdalne Leaf instalują jednego peera NVE i wysyłają jedną kopię VXLAN BUM, która przez ECMP trafia do jednego z partnerów vPC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja parsowania PMSI Type 3 IMET i dynamicznego wykrywania peerów NVE',
        objectives: [
          'Zdekodować Type 3 NLRI `[3]:[0]:[32]:[<VTEP-IP>]/88` i PMSI Tunnel Attribute Type 6',
          'Zaobserwować, jak dodanie `ingress-replication protocol bgp` dynamicznie dodaje zdalne VTEP do `show nve peers`'
        ],
        steps: [
          'Sprawdź `show nve peers` przed skonfigurowaniem `member vni 10010` na Leaf-2 i potwierdź zero peerów.',
          'Dodaj `member vni 10010 -> ingress-replication protocol bgp` oraz `evpn -> vni 10010 l2` na Leaf-2.',
          'Sprawdź `show bgp l2vpn evpn route-type 3` na Leaf-1, zlokalizuj PMSI Tunnel Attribute Leaf-2 (Type 6, Label 10010) i potwierdź przejście `show nve peers` do `Up`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. evpn5d2b-rt-type4-ethernet-segment
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type4-ethernet-segment',
    {
      title: 'Route Type 4 (Ethernet Segment): 10-байтний ESI, ES-Import RT, вибір DF і межа підтримки NX-OS',
      designBrief:
        'Дослідіть усі 13 вимірів EVPN Route Type 4 — структуру 10-байтного ESI, фільтрацію ES-Import Route Target (0x0602), механіку вибору Designated Forwarder (Modulus проти HRW) та межу між NX-OS vPC і ESI-MH.',
      overview:
        'У **EVPN Multi-Homing** (без vPC), коли два або більше Leaf підключаються до одного сервера чи комутатора через спільний LACP port-channel (**ESI-LAG**), лише **один Leaf на кожен VLAN/EVI** має право пересилати BUM-трафік у цей сегмент — інакше кожен широкомовний кадр дублювався б назад до сервера. **RFC 7432 Route Type 4 (Ethernet Segment Route)** розвʼязує це, дозволяючи співпідключеним PE автоматично знаходити один одного через спеціальний **ES-Import Route Target (`0x0602`)**, похідний від 10-байтного ESI, і детерміновано обирати **Designated Forwarder (DF)** без потреби в міжшасіному Peer-Link чи CFS.',
      keyConcepts: [
        {
          term: 'Виміри 1–3: Призначення, пристрій-генератор і умови',
          detail: '**Призначення**: виявити всі PE, підключені до того самого мультипідключеного Ethernet Segment, і обрати єдиного **Designated Forwarder (DF)** на EVI/VLAN для запобігання дублюванню BUM. **Пристрій-генератор**: кожен PE/Leaf із ненульовим 10-байтним ESI у режимі EVPN Multi-Homing (`evpn esi multihoming`). **Умови**: ненульовий ESI на робочому port-channel (`ethernet-segment <10B-ESI>`), `interface nve1` UP з унікальним PIP VTEP IP і встановлена сесія BGP `l2vpn evpn`.'
        },
        {
          term: 'Виміри 4–7: Поля NLRI, RD, RT та Next-Hop',
          detail: '**Поля NLRI**: `RD (8B) | ESI (10B) | IP Addr Len (1B, 32/128) | Originating Router IP (4B/16B)`. **RD**: per-ES / шасі RD (автоматично з router-id/loopback). **RT**: **ES-Import Route Target (`0x0602`)** — автоматично обчислюється з байтів 1–6 10-байтного ESI (MAC-частина), тож **лише PE зі спільним ESI** імпортують маршрут Type 4! **Next-hop**: унікальний VTEP Primary IP (PIP) генеруючого Leaf.'
        },
        {
          term: 'Виміри 8–9: Звʼязок із Data Plane та інтерпретація отримувачем',
          detail: '**Звʼязок із площиною пересилання**: кожен PE виконує вибір DF по впорядкованому списку PE для цього ESI й апаратно блокує вихідний BUM на port-channel у non-DF PE на рівні VLAN (`BUM-block` на non-DF; `DF=Forward` на переможці). **Інтерпретація отримувачем**: віддалені VTEP без цього ESI **ігнорують / не імпортують** Type 4 (не мають `0x0602` ES-Import RT; Route Reflectors усе ж передають його за умови `retain route-target all`). Лише співпідключені PE імпортують Type 4, будують список кандидатів, чекають таймер DF (типово 3 с) і обирають DF через `(V mod N)` (RFC 7432) або **HRW (RFC 8584)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виміри 10–12: Симптоми відсутності, очікувані докази й діагностика',
          detail: '**Симптоми при відсутності** (у фабриці ESI-MH): і Leaf-1, і Leaf-2 вважають себе єдиним PE для ESI (`N=1`), тому **обидва стають DF**, спричиняючи **дублювання BUM-кадрів** на сервері (або повну втрату BUM при зависанні DF). **Очікувані докази**: `show bgp l2vpn evpn route-type 4` показує `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.11]/280` з `ES-Import RT`, а `show nve ethernet-segment esi <esi>` підтверджує `DF: Yes` на одному партнері та `DF: No` на іншому по VLAN. **Діагностика**: перевірте `retain route-target all` на Spine RR (критично — без цього RR відкидає Type 4!), звірте ідентичність 10-байтного ESI та `show nve ethernet-segment`.'
        },
        {
          title: 'Вимір 13: Обмеження платформ та релізів NX-OS 10.4(x)',
          detail: '**Обмеження платформ/NX-OS**: у Cisco NX-OS 10.4(x) Route Type 4 існує лише на платформах з **EVPN ESI Multi-Homing** (`evpn esi multihoming`, Nexus 9300-EX/FX/FX2/FX3/GX, без vPC). Стандартні корпоративні фабрики **vPC Anycast VTEP** покладаються на vPC Peer-Link + CFS і **ніколи не генерують Route Type 4**. До того ж NX-OS ESI-MH підтримує **Type 0 (ручний 10-байтний)** і **Type 3 (похідний від LACP)** ESI та вимагає `retain route-target all` на Spine RR.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте EVPN ESI Multi-Homing через Spine Route Reflector без `retain route-target all` під `address-family l2vpn evpn`. Оскільки Spine RR не мають локальних портів доступу чи ESI, стандартна автоматична фільтрація RT на BGP RR тихо відкине маршрути Type 4 ES-Import, залишивши кожен Leaf єдиним DF!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-es-df` перед зміною значень ESI, таймерів вибору DF чи політик утримання на RR. Якщо виникає подвійний DF або blackhole BUM на ES-транку, вимкніть вторинний port-channel ES або відкотіться через `rollback running-config checkpoint pre-es-df`.'
        }
      ],
      cliTitles: [
        'Утримання RT на Spine RR та інспекція Type 4 на Leaf у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка стану Designated Forwarder (DF) та списку виборів ESI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 4` показує `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.11]/280` і `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.12]/280` з `ES-Import RT:0001:0001.0001`, а `show nve ethernet-segment` демонструє чистий розподіл `DF` за VLAN (`Vlan 10 -> Leaf-1 DF`, `Vlan 11 -> Leaf-2 DF`).',
      comparisonTable: {
        title: 'Вибір DF та запобігання BUM: EVPN Type 4 (ESI-MH) проти Cisco vPC Anycast VTEP',
        headers: ['Механізм', 'EVPN ESI Multi-Homing (Type 4)', 'Cisco vPC Anycast VTEP'],
        rows: [
          ['Виявлення партнерів', 'BGP EVPN Route Type 4 + ES-Import RT (0x0602)', 'vPC Peer-Link + Peer-Keepalive'],
          ['Чи генерується BGP Type 4?', 'Так (1 маршрут на PE на активний ESI)', 'Ні (0 маршрутів Type 4)'],
          ['Алгоритм вибору DF', '(V mod N) Service Carving (RFC 7432) або HRW (RFC 8584)', 'Роль vPC Primary/Secondary + Anycast ECMP'],
          ['Залежність від Spine RR', 'Вимагає `retain route-target all` на RR', 'Не застосовується для DF (лише L2VNI/L3VNI RT)'],
          ['Потрібен міжкомутаторний лінк?', 'Виділений Peer-Link не потрібен', 'Обовʼязковий виділений vPC Peer-Link']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Двопідключений сервер ESI-MH отримує дублікати широкомовних ARP-пакетів одночасно від Leaf-1 і Leaf-2',
          causes: [
            'На Spine Route Reflector відсутній `retain route-target all`, тож маршрути Type 4 з `ES-Import RT` відкидаються на RR, і Leaf-1/Leaf-2 не бачать одне одного.',
            'Помилка в 10-байтному ESI між Leaf-1 і Leaf-2 (`...0010` проти `...0011`), що створює два окремі ES-Import RT і двоє незалежних виборів DF.'
          ],
          resolution: [
            'Додайте `retain route-target all` під `address-family l2vpn evpn` на кожному Spine Route Reflector.',
            'Перевірте `show nve ethernet-segment`, щоб і `10.255.1.11`, і `10.255.1.12` входили до `Originator List` для ідентичного 10-байтного ESI.'
          ]
        },
        {
          symptom: 'BUM-трафік завмирає на 3+ секунди щоразу при приєднанні чи перезавантаженні сусіда ESI-MH',
          causes: [
            'Типовий 3-секундний таймер очікування вибору DF за RFC 7432 збирає маршрути Type 4 перед розблокуванням BUM на port-channel.',
            'Розподіл за модулем `(V mod N)` перераховує DF для всіх VLAN при зміні `N`.'
          ],
          resolution: [
            'Перевірте очікуваний 3-секундний таймер DF у `show nve ethernet-segment detail` (штатна поведінка RFC 7432).',
            'Де підтримується, оцініть перехід на Highest Random Weight (HRW, RFC 8584) для мінімізації перебоїв суміжних сегментів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яке єдине призначення EVPN Route Type 4 і чому віддалені Leaf його ігнорують?',
          a: 'B1-B2: Route Type 4 дозволяє Leaf, підключеним до одного мультипідключеного port-channel, знайти одне одного й обрати одного Designated Forwarder для BUM; сторонні Leaf ігнорують його завдяки ES-Import RT. Деталі Senior: Type 4 несе 10-байтний ESI та `ES-Import Route Target (0x0602)`, автоматично обчислений з ESI. Лише PE із цим самим ESI імпортують цей RT для вибору DF, не засмічуючи решту VTEP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому пропуск `retain route-target all` на Spine Route Reflector тихо ламає вибір DF за Type 4, тоді як Type 2 може працювати при збігу RT?',
          a: 'B1-B2: Route Reflectors відкидають маршрути, чиї Route Targets не імпортовані локально, якщо не ввімкнено `retain route-target all`. Деталі Senior: Spine RR не мають локальних тенантних VRF, L2VNI або ESI. Без `retain route-target all` під `address-family l2vpn evpn` автоматична фільтрація RT відхиляє Type 4 (та Type 2/3/5) на RR, через що кожен ESI Leaf вважає `N=1` і спричиняє подвійний DF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як RFC 8584 HRW (Highest Random Weight) покращує алгоритм `(V mod N)` із RFC 7432 для вибору DF?',
          a: 'B1-B2: HRW запобігає зміні Designated Forwarder для неповʼязаних VLAN при виході або поверненні партнера. Деталі Senior: Класичний `(V mod N)` перерозподіляє DF майже для всіх VLAN при зміні `N` (напр., 2 PE -> 3 PE або 3 -> 2). HRW обчислює псевдовипадкову вагу `W(V, IP_i)` для кожного PE і обирає найбільшу, тож переміщуються лише VLAN зниклого PE.',
          difficulty: 'Senior'
        },
        {
          q: 'Читаючи дамп Cisco NX-OS `show bgp l2vpn evpn`, як миттєво відрізнити маршрут Type 4 від маршруту Type 1?',
          a: 'B1-B2: Type 4 починається з `[4]:[ESI]:[IP-len]:[IP]` і несе `ES-Import RT`, тоді як Type 1 починається з `[1]:[ESI]:[Eth-Tag]` і несе L2VNI/ESI Label. Деталі Senior: Type 4 NLRI містить лише `{RD, 10B ESI, IP Len, Originating Router IP}` (без Ethernet Tag ID і без мітки MPLS/VNI) плюс Extended Community `0x0602`, тоді як Type 1 має 4-байтний `Eth Tag` (`4294967295` або `0`) і 3-байтну мітку.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит ES-Import RT у Type 4 та сценаріїв відмови вибору DF',
        objectives: [
          'Пояснити, як `ES-Import RT` (`0x0602`) обмежує видимість Type 4 лише співпідключеними ESI-партнерами',
          'Діагностувати пастку відсутності `retain route-target all` на Spine RR'
        ],
        steps: [
          'Для ESI `0001.0001.0001.0001.0010` визначте 6 байтів, що формують `ES-Import RT`.',
          'Простежте поведінку Spine Route Reflector без `retain route-target all`, коли Leaf-1 анонсує Type 4.',
          'Перевірте список кандидатів у `show nve ethernet-segment` і стан DF на Leaf-1 і Leaf-2 після ввімкнення `retain route-target all`.'
        ]
      }
    },
    {
      title: 'Route Type 4 (Ethernet Segment): 10-bajtowy ESI, ES-Import RT, elekcja DF i granica wsparcia NX-OS',
      designBrief:
        'Przeanalizuj wszystkie 13 wymiarów EVPN Route Type 4 — w tym strukturę 10-bajtowego ESI, filtrowanie ES-Import Route Target (0x0602), mechanikę elekcji Designated Forwarder (Modulus vs HRW) i granice między NX-OS vPC a ESI-MH.',
      overview:
        'W **EVPN Multi-Homing** (bez vPC), gdy co najmniej dwa przełączniki Leaf łączą się z tym samym serwerem lub przełącznikiem wspólnym port-channel LACP (**ESI-LAG**), tylko **jeden Leaf na dany VLAN/EVI** może przekazywać ruch BUM do tego segmentu — w przeciwnym razie każda ramka rozgłoszeniowa wracałaby do serwera podwójnie. **RFC 7432 Route Type 4 (Ethernet Segment Route)** rozwiązuje ten problem, pozwalając współpodłączonym PE automatycznie wykrywać się przez specjalny **ES-Import Route Target (`0x0602`)** wyliczany z 10-bajtowego ESI oraz prowadzić deterministyczną elekcję **Designated Forwarder (DF)** bez łącza Peer-Link ani protokołu CFS.',
      keyConcepts: [
        {
          term: 'Wymiary 1–3: Cel, urządzenie generujące i warunki',
          detail: '**Cel**: wykryć wszystkie PE podłączone do tego samego wielodostępnego Ethernet Segment i wybrać jednego **Designated Forwarder (DF)** per EVI/VLAN, aby zapobiec duplikacji BUM. **Urządzenie generujące**: każdy PE/Leaf z niezerowym 10-bajtowym ESI w trybie EVPN Multi-Homing (`evpn esi multihoming`). **Warunki**: niezerowy ESI na działającym port-channel (`ethernet-segment <10B-ESI>`), `interface nve1` UP z unikalnym PIP VTEP IP oraz zestawiona sesja BGP `l2vpn evpn`.'
        },
        {
          term: 'Wymiary 4–7: Pola NLRI, RD, RT i Next-Hop',
          detail: '**Pola NLRI**: `RD (8B) | ESI (10B) | IP Addr Len (1B, 32/128) | Originating Router IP (4B/16B)`. **RD**: per-ES / RD obudowy (automatycznie z router-id/loopback). **RT**: **ES-Import Route Target (`0x0602`)** — wyliczany automatycznie z bajtów 1–6 10-bajtowego ESI (część MAC), dzięki czemu **tylko PE współdzielące dokładnie ten ESI** importują trasę Type 4! **Next-hop**: unikalny adres VTEP Primary IP (PIP) źródłowego Leaf.'
        },
        {
          term: 'Wymiary 8–9: Powiązanie z Data Plane i interpretacja przez odbiorcę',
          detail: '**Powiązanie z płaszczyzną przekazywania**: każdy PE przeprowadza elekcję DF na uporządkowanej liście PE dla tego ESI i programuje sprzętowe blokowanie wychodzącego BUM na port-channel na przełącznikach non-DF per VLAN (`BUM-block` na non-DF; `DF=Forward` na zwycięzcy). **Interpretacja odbiorcy**: zdalne VTEP niewspółdzielące tego ESI **ignorują / nie importują** Type 4 (nie posiadają `0x0602` ES-Import RT; Route Reflectors nadal go odbijają przy `retain route-target all`). Tylko współpodłączone PE importują Type 4, budują listę kandydatów, odczekują timer DF (domyślnie 3 s) i wybierają DF przez `(V mod N)` (RFC 7432) lub **HRW (RFC 8584)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymiary 10–12: Objawy braku, oczekiwane dowody i diagnostyka',
          detail: '**Objawy braku** (w fabryce ESI-MH): zarówno Leaf-1, jak i Leaf-2 uznają się za jedyny PE dla ESI (`N=1`), więc **oba zostają DF**, powodując **duplikację ramek BUM** na serwerze (lub całkowity zanik BUM przy zawieszeniu elekcji DF). **Oczekiwane dowody**: `show bgp l2vpn evpn route-type 4` wyświetla `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.11]/280` z `ES-Import RT`, a `show nve ethernet-segment esi <esi>` potwierdza `DF: Yes` u jednego partnera i `DF: No` u drugiego per VLAN. **Diagnostyka**: sprawdź `retain route-target all` na Spine RR (krytyczne — bez tego RR odrzuca Type 4!), zweryfikuj identyczność 10-bajtowego ESI i `show nve ethernet-segment`.'
        },
        {
          title: 'Wymiar 13: Ograniczenia platform i wydań NX-OS 10.4(x)',
          detail: '**Ograniczenia platform/NX-OS**: w Cisco NX-OS 10.4(x) Route Type 4 istnieje wyłącznie na platformach z **EVPN ESI Multi-Homing** (`evpn esi multihoming`, Nexus 9300-EX/FX/FX2/FX3/GX, bez vPC). Standardowe fabryki **vPC Anycast VTEP** używają vPC Peer-Link + CFS i **nigdy nie generują Route Type 4**. Ponadto NX-OS ESI-MH obsługuje **Type 0 (ręczne 10-bajtowe)** i **Type 3 (wyprowadzone z LACP)** ESI oraz wymaga `retain route-target all` na Spine RR.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj EVPN ESI Multi-Homing przez Spine Route Reflector bez `retain route-target all` pod `address-family l2vpn evpn`. Ponieważ Spine RR nie mają portów dostępowych ani ESI, domyślne automatyczne filtrowanie RT na BGP RR po cichu odrzuca trasy Type 4 ES-Import, pozostawiając każdy ESI Leaf w przekonaniu, że jest jedynym DF!'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-es-df` przed zmianą wartości ESI, timerów elekcji DF lub polityk retencji na RR. Jeśli pojawi się podwójny DF lub blackhole BUM na trunku ES, wyłącz zapasowy port-channel ES lub wycofaj konfigurację przez `rollback running-config checkpoint pre-es-df`.'
        }
      ],
      cliTitles: [
        'Retencja RT na Spine RR oraz inspekcja Type 4 na Leaf w NX-OS 10.4(x) (Simulated evidence)',
        'Sprawdzanie stanu Designated Forwarder (DF) i listy elekcyjnej ESI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 4` pokazuje `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.11]/280` i `[4]:[0001.0001.0001.0001.0010]:[32]:[10.255.1.12]/280` z `ES-Import RT:0001:0001.0001`, a `show nve ethernet-segment` pokazuje naprzemienny rozkład `DF` według VLAN (`Vlan 10 -> Leaf-1 DF`, `Vlan 11 -> Leaf-2 DF`).',
      comparisonTable: {
        title: 'Elekcja DF i zapobieganie BUM: EVPN Type 4 (ESI-MH) vs Cisco vPC Anycast VTEP',
        headers: ['Mechanizm', 'EVPN ESI Multi-Homing (Type 4)', 'Cisco vPC Anycast VTEP'],
        rows: [
          ['Wykrywanie partnerów', 'BGP EVPN Route Type 4 + ES-Import RT (0x0602)', 'vPC Peer-Link + Peer-Keepalive'],
          ['Czy generowane jest BGP Type 4?', 'Tak (1 trasa na PE na aktywny ESI)', 'Nie (0 tras Type 4)'],
          ['Algorytm elekcji DF', '(V mod N) Service Carving (RFC 7432) lub HRW (RFC 8584)', 'Rola vPC Primary/Secondary + Anycast ECMP'],
          ['Zależność od Spine RR', 'Wymaga `retain route-target all` na RR', 'Nie dotyczy DF (tylko L2VNI/L3VNI RT)'],
          ['Wymagane łącze między przełącznikami?', 'Dedykowany Peer-Link niewymagany', 'Obowiązkowy dedykowany vPC Peer-Link']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podwójnie podłączony serwer ESI-MH otrzymuje duplikaty rozgłoszeń ARP jednocześnie z Leaf-1 i Leaf-2',
          causes: [
            'Spine Route Reflector nie ma `retain route-target all`, więc trasy Type 4 z `ES-Import RT` są odrzucane na RR, a Leaf-1 i Leaf-2 nie widzą się nawzajem.',
            'Literówka w 10-bajtowym ESI między Leaf-1 i Leaf-2 (`...0010` vs `...0011`), powodująca dwa osobne ES-Import RT i dwie niezależne elekcje DF.'
          ],
          resolution: [
            'Dodaj `retain route-target all` pod `address-family l2vpn evpn` na każdym Spine Route Reflector.',
            'Sprawdź w `show nve ethernet-segment`, czy zarówno `10.255.1.11`, jak i `10.255.1.12` figurują na liście `Originator List` dla identycznego 10-bajtowego ESI.'
          ]
        },
        {
          symptom: 'Ruch BUM zamiera na ponad 3 sekundy przy każdym dołączeniu lub restarcie partnera ESI-MH',
          causes: [
            'Domyślny 3-sekundowy timer wstrzymania elekcji DF z RFC 7432 czeka na zebranie tras Type 4 przed odblokowaniem BUM na port-channel.',
            'Podział modulo `(V mod N)` przelicza własność DF dla niemal wszystkich sieci VLAN przy zmianie `N`.'
          ],
          resolution: [
            'Potwierdź oczekiwany 3-sekundowy timer DF w `show nve ethernet-segment detail` (normalne zachowanie RFC 7432).',
            'Tam gdzie to wspierane, rozważ Highest Random Weight (HRW, RFC 8584), aby zminimalizować zakłócenia na sąsiednich segmentach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki jest wyłączny cel EVPN Route Type 4 i dlaczego zdalne Leaf go ignorują?',
          a: 'B1-B2: Route Type 4 pozwala przełącznikom Leaf podłączonym do tego samego wielodostępnego port-channel wykryć się nawzajem i wybrać jednego Designated Forwarder dla ruchu BUM; niepowiązane Leaf ignorują go dzięki ES-Import RT. Szczegóły Senior: Type 4 przenosi 10-bajtowy ESI i `ES-Import Route Target (0x0602)` wyliczany z ESI. Tylko PE współdzielące ten ESI automatycznie importują ten RT na potrzeby elekcji DF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego pominięcie `retain route-target all` na Spine Route Reflector po cichu psuje elekcję DF Type 4, podczas gdy Type 2 może działać przy zgodnych RT?',
          a: 'B1-B2: Route Reflectory odrzucają trasy, których Route Targets nie są lokalnie importowane, chyba że włączono `retain route-target all`. Szczegóły Senior: Spine RR nie posiadają lokalnych VRF najemców, L2VNI ani ESI. Bez `retain route-target all` pod `address-family l2vpn evpn` automatyczne filtrowanie RT w BGP odrzuca Type 4 (oraz Type 2/3/5) na RR, przez co każdy ESI Leaf sądzi, że `N=1`, wywołując podwójnego DF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób RFC 8584 HRW (Highest Random Weight) ulepsza algorytm `(V mod N)` z RFC 7432 dla elekcji DF?',
          a: 'B1-B2: HRW zapobiega zmianie Designated Forwarder w niepowiązanych VLAN przy odłączeniu lub powrocie partnera. Szczegóły Senior: Standardowe `(V mod N)` przelicza własność DF dla niemal wszystkich sieci VLAN przy zmianie `N` (np. 2 PE -> 3 PE lub 3 -> 2). HRW wylicza pseudolosową wagę `W(V, IP_i)` na PE i wybiera najwyższą, więc migrują wyłącznie VLAN utraconego PE.',
          difficulty: 'Senior'
        },
        {
          q: 'Czytając zrzut Cisco NX-OS `show bgp l2vpn evpn`, jak natychmiast odróżnić trasę Type 4 od trasy Type 1?',
          a: 'B1-B2: Type 4 zaczyna się od `[4]:[ESI]:[IP-len]:[IP]` i niesie `ES-Import RT`, natomiast Type 1 zaczyna się od `[1]:[ESI]:[Eth-Tag]` i niesie L2VNI/ESI Label. Szczegóły Senior: Type 4 NLRI zawiera tylko `{RD, 10B ESI, IP Len, Originating Router IP}` (bez Ethernet Tag ID i etykiety MPLS/VNI) plus Extended Community `0x0602`, podczas gdy Type 1 zawiera 4-bajtowy `Eth Tag` (`4294967295` lub `0`) i 3-bajtową etykietę.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt ES-Import RT w Type 4 i scenariuszy awarii elekcji DF',
        objectives: [
          'Wyjaśnić, dlaczego `ES-Import RT` (`0x0602`) izoluje widoczność Type 4 do współpodłączonych partnerów ESI',
          'Zdiagnozować pułapkę braku `retain route-target all` na Spine RR'
        ],
        steps: [
          'Dla ESI `0001.0001.0001.0001.0010` wskaż 6 bajtów tworzących `ES-Import RT`.',
          'Prześledź zachowanie Spine Route Reflector bez `retain route-target all`, gdy Leaf-1 rozgłasza Type 4.',
          'Sprawdź listę kandydatów i stan DF w `show nve ethernet-segment` na Leaf-1 i Leaf-2 po włączeniu `retain route-target all`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. evpn5d2b-rt-type5-ip-prefix
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type5-ip-prefix',
    {
      title: 'Route Type 5 (IP Prefix / RFC 9136): підмережі та зовнішні маршрути, GW IP проти Overlay Index, L3VNI і чому Type 5 не замінює Type 2',
      designBrief:
        'Опануйте всі 13 вимірів RFC 9136 Route Type 5 — редистрибуцію на Border L3Out, поля IPv4/IPv6 NLRI, Gateway IP проти Overlay Index, поведінку Next-Hop при `advertise-pip` і причини, чому Type 5 не може замінити Type 2.',
      overview:
        'Тоді як Route Type 2 MAC/IP анонсує індивідуальні хостові маршрути `/32` та `/128`, привʼязані до L2VNI, **RFC 9136 Route Type 5 (IP Prefix Route)** повністю відокремлює IP-маршрутизацію від MAC-адрес. Він переносить довільні підмережі IPv4/IPv6 (маршрут за замовчуванням `/0`, підключені/підсумкові префікси `/24` або зовнішні префікси WAN/firewall із Border Leaf) усередині тенантного **L3VNI**. Принципово: **Type 5 НЕ замінює Type 2 універсально**: Type 5 не переносить L2 MAC-досяжність, не заповнює кеші придушення ARP і не забезпечує внутрішньопідмережну VXLAN-комутацію чи безшовну живу міграцію VM — він працює **поруч** із Type 2 як площина префіксів L3 та зовнішнього маршрутизування.',
      keyConcepts: [
        {
          term: 'Виміри 1–3: Призначення, пристрій-генератор і умови',
          detail: '**Призначення**: анонсувати IPv4/IPv6-префікси (зовнішні маршрути, `0.0.0.0/0` або локальні `/24` підмережі) через тенантний L3VNI без потреби в MAC-адресі хоста. **Пристрій-генератор**: Border Leaf (редистрибуція eBGP/OSPF/статичних маршрутів L3Out у EVPN) і Compute Leaf з `redistribute direct` під `router bgp -> vrf <tenant> -> address-family ipv4 unicast -> advertise l2vpn evpn`. **Умови**: тенантний VRF із `vni <L3VNI>`, `route-target both auto evpn`, `member vni <L3VNI> associate-vrf` на `nve1` та активний `advertise l2vpn evpn` у BGP VRF AF.'
        },
        {
          term: 'Виміри 4–7: Поля NLRI, RD, RT та Next-Hop',
          detail: '**Поля NLRI**: `RD (8B) | ESI (10B, 0) | Eth Tag ID (4B, 0) | IP Prefix Len (1B) | IP Prefix (4B/16B) | GW IP Addr (4B/16B, 0 в Interface-less) | MPLS Label/L3VNI (3B)`. **RD**: RD тенантного VRF (`vrf context -> rd auto`). **RT**: EVPN RT тенантного L3VNI (`route-target both auto evpn`). **Next-hop**: Loopback IP генеруючого VTEP; на vPC Border Leaf команда **`advertise-pip`** встановлює Next-Hop = Primary IP (PIP) і RMAC = System RMAC замість спільного Anycast VIP, щоб зворотний зовнішній трафік не потрапив на помилкового партнера vPC.'
        },
        {
          term: 'Виміри 8–9: Звʼязок із Data Plane та інтерпретація отримувачем',
          detail: '**Звʼязок із площиною пересилання**: отримуючий Leaf встановлює IP-префікс у Tenant VRF RIB/FIB на `{VXLAN L3VNI, Next-Hop VTEP IP, Inner DMAC = Router MAC (0x0603)}` (модель Interface-less IP-VRF-to-IP-VRF). За наявності ненульового `GW IP` або `ESI` Overlay Index (модель Interface-ful) отримувач спершу рекурсивно розвʼязує цей GW IP/MAC через Type 2. **Інтерпретація отримувачем**: кожен Leaf із цим Tenant VRF імпортує маршрут Type 5 за L3VNI RT і будує пряму L3-суміжність VXLAN до Border/джерельного VTEP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виміри 10–12: Симптоми відсутності, очікувані докази й діагностика',
          detail: '**Симптоми при відсутності**: VM тенанта пінгують одна одну всередині фабрики (`/32` Type 2 працює), але **трафік north-south до WAN/firewall/зовнішніх мереж падає** (відсутні `0.0.0.0/0` чи зовнішні `/16` у VRF), або тихі хости без ARP у `/24` недосяжні без анонсу підмережі Type 5. **Очікувані докази**: `show bgp l2vpn evpn route-type 5` показує `[5]:[0]:[0]:[24]:[10.20.0.0]/224` з `Label: 50001`, `RT:65100:50001`, `Router MAC:<rmac>` і `Encap:VXLAN`. **Діагностика**: перевірте `advertise l2vpn evpn` під `router bgp -> vrf <tenant> -> address-family ipv4 unicast`, route-map редистрибуції, імпорт/експорт RT у VRF та `show ip route vrf <tenant>`.'
        },
        {
          title: 'Вимір 13: Обмеження платформ та релізів NX-OS 10.4(x)',
          detail: '**Обмеження платформ/NX-OS**: NX-OS 10.4(x) реалізує **Interface-less IP-VRF-to-IP-VRF** за RFC 9136 (`GW IP = 0.0.0.0`, `ESI = 0`) через `L3VNI + Router MAC`. На vPC Border Leaf команда `advertise-pip` (під `router bgp -> address-family l2vpn evpn`) разом з `advertise virtual-rmac` (на `nve1`) критично розділяє Next-Hop: Type 5 використовує PIP + System RMAC, тоді як Type 2 зберігає Anycast VIP + Virtual RMAC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не редистрибуйте всю зовнішню таблицю BGP/OSPF у EVPN Type 5 без жорсткого prefix-list/route-map і ніколи не пропускайте `advertise-pip` на vPC Border Leaf із зовнішнім L3-пірингом, якщо зовнішні канали не є симетричними vPC — інакше Type 5 використає спільний VIP і спричинить асиметричний blackhole через peer-link.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-type5-l3out` перед активацією `advertise l2vpn evpn` чи зміною політик редистрибуції на Border. Якщо зовнішня досяжність зациклюється або переповнює TCAM на Leaf, вимкніть `advertise l2vpn evpn` або виконайте `rollback running-config checkpoint pre-type5-l3out`.'
        }
      ],
      cliTitles: [
        'Генерація Type 5 на Border Leaf та vPC advertise-pip у NX-OS 10.4(x) (Simulated evidence)',
        'Інспекція Type 5 IP Prefix NLRI, GW IP, L3VNI та інсталяції у VRF RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 5` виводить `[5]:[0]:[0]:[0]:[0.0.0.0]/224` з `Next Hop: 10.255.1.21` (PIP Border через `advertise-pip`), `Label: 50001`, `GW IP: 0.0.0.0`, `RT:65100:50001` та `Router MAC`, встановлюючи `0.0.0.0/0` у `vrf TENANT-A` на всіх Compute Leaf.',
      comparisonTable: {
        title: 'Чому Route Type 5 НЕ замінює Route Type 2',
        headers: ['Можливість', 'Route Type 2 (MAC та MAC/IP)', 'Route Type 5 (IP Prefix / RFC 9136)'],
        rows: [
          ['Внутрішньопідмережна L2 VXLAN-комутація', 'Так (переносить MAC хоста + L2VNI)', 'Ні (в NLRI немає MAC-адреси)'],
          ['Розподілене придушення ARP/ND', 'Так (наповнює кеш IP->MAC)', 'Ні'],
          ['Безшовний VM vMotion між Leaf', 'Так (відстежує /32 + seq MAC Mobility)', 'Ні (префікс підмережі привʼязаний до шлюзу)'],
          ['Зовнішні / default / summary префікси', 'Ні (лише хости /32 та /128)', 'Так (будь-які IP-префікси /0../32 або /0../128)'],
          ['Interface-less VXLAN-маршрутизація', 'Через L3VNI + RMAC (із подвійною міткою L2VNI)', 'Лише через L3VNI + RMAC (`GW IP = 0.0.0.0`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Border Leaf вивчає `0.0.0.0/0` по eBGP у `vrf TENANT-A`, але Compute Leaf ніколи не отримують маршрут Type 5',
          causes: [
            'Пропущено `advertise l2vpn evpn` під `router bgp -> vrf TENANT-A -> address-family ipv4 unicast`.',
            'У `vrf context TENANT-A` відсутні `vni 50001` або `route-target both auto evpn`, через що BGP не має мітки L3VNI чи EVPN RT.'
          ],
          resolution: [
            'Перевірте `show running-config bgp` під `vrf TENANT-A` на наявність `advertise l2vpn evpn`.',
            'Переконайтеся, що `show bgp vrf TENANT-A ipv4 unicast` показує префікс як `best`, і перевірте `show bgp l2vpn evpn route-type 5` на `Label: 50001`.'
          ]
        },
        {
          symptom: 'Зовнішній трафік north-south періодично зникає на парі vPC Border Leaf при падінні одного каналу WAN',
          causes: [
            'На vPC Border Leaf немає `advertise-pip`, тому обидва Border-партнери анонсують Type 5 зі спільним Anycast VIP (`10.255.254.21`) та Virtual RMAC.',
            'Compute Leaf хешує трафік на партнера, чий локальний канал WAN впав, спричиняючи hairpin через Peer-Link або втрати без резервного L3 через Peer-Link.'
          ],
          resolution: [
            'Налаштуйте `advertise-pip` під `router bgp -> address-family l2vpn evpn` на обох vPC Border Leaf (разом з `advertise virtual-rmac` на `nve1` для Type 2).',
            'Перевірте `show bgp l2vpn evpn route-type 5` на наявність окремих PIP Next-Hop (`10.255.1.21` і `10.255.1.22`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Route Type 5 не може універсально замінити Route Type 2 у фабриці ЦОД на базі VXLAN EVPN?',
          a: 'B1-B2: Type 5 анонсує лише IP-префікси й не містить MAC-адрес хостів, тому він не може забезпечити Layer 2 комутацію, придушення ARP чи живу міграцію VM. Деталі Senior: Розтягнуті VLAN, VM vMotion і розподілене придушення ARP вимагають точного MAC кінцевого вузла, L2VNI й лічильника послідовності MAC Mobility — усе це є лише в Route Type 2. Type 5 доповнює Type 2 зовнішніми, підсумковими та L3-підмережними префіксами через L3VNI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що означає `Gateway IP = 0.0.0.0` у RFC 9136 Route Type 5 в Cisco NX-OS?',
          a: 'B1-B2: Це означає модель Interface-less IP-VRF-to-IP-VRF із прямим використанням L3VNI та Router MAC. Деталі Senior: Коли `GW IP` і `ESI` дорівнюють нулю, отримуючий VTEP не виконує вторинний рекурсивний пошук за Type 2 overlay index, а напряму інкапсулює трафік до Next-Hop IP анонсуючого VTEP з `VNI = L3VNI` і внутрішнім DMAC = `Router MAC (0x0603)`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `advertise-pip` є критичним на vPC Border Leaf Cisco Nexus, що генерують Route Type 5?',
          a: 'B1-B2: Це змушує кожен Border Leaf анонсувати Type 5 із власним Primary IP, щоб Compute Leaf не слали трафік на партнера, чий зовнішній лінк упав. Деталі Senior: Без `advertise-pip` обидва vPC Border Leaf анонсують Type 5 зі спільним Anycast VIP і Virtual RMAC. Якщо у Border-1 зникає канал L3Out до WAN, Compute Leaf продовжують ECMP-хешувати на VIP. `advertise-pip` привʼязує Type 5 до унікальних PIP + System RMAC, зберігаючи Anycast VIP для Type 2.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим Overlay Index (`Gateway IP != 0` або `ESI != 0`) у RFC 9136 відрізняється від типової моделі Interface-less Type 5 у NX-OS?',
          a: 'B1-B2: Overlay Index вимагає від отримувача рекурсивно розвʼязати проміжний IP або MAC через Route Type 2 замість прямого пересилання на BGP Next-Hop. Деталі Senior: У сценаріях RFC 9136 Interface-ful / Overlay Index (напр., мультипідключений firewall чи SNAT-шлюз за L2VNI) Type 5 встановлює `GW IP` на IP пристрою (що вимагає пошуку Type 2 MAC/IP для цього GW IP). NX-OS за замовчуванням працює в Interface-less (`GW IP = 0`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Анонсування зовнішніх і підмережних маршрутів Type 5 з `advertise-pip`',
        objectives: [
          'Налаштувати `advertise l2vpn evpn` у тенантному VRF на Border Leaf',
          'Перевірити Interface-less пересилання з `GW IP = 0.0.0.0` і розділені PIP Next-Hop на vPC Border'
        ],
        steps: [
          'Налаштуйте зовнішнього eBGP-сусіда у `vrf TENANT-A` на Border-1 і Border-2 з анонсом `0.0.0.0/0` і `198.51.100.0/24`.',
          'Увімкніть `advertise l2vpn evpn` у `vrf TENANT-A` і проінспектуйте `show bgp l2vpn evpn route-type 5` на Compute Leaf-1.',
          'Перемкніть `advertise-pip` на парі vPC Border і спостерігайте перехід Type 5 Next-Hop зі спільного VIP на унікальні PIP (`10.255.1.21` / `10.255.1.22`), тоді як Type 2 лишається на Anycast VIP.'
        ]
      }
    },
    {
      title: 'Route Type 5 (IP Prefix / RFC 9136): podsieci i trasy zewnętrzne, GW IP vs Overlay Index, L3VNI oraz dlaczego Type 5 nie zastępuje Type 2',
      designBrief:
        'Opanuj wszystkie 13 wymiarów RFC 9136 Route Type 5 — redystrybucję Border L3Out, pola IPv4/IPv6 NLRI, Gateway IP vs Overlay Index, zachowanie Next-Hop z `advertise-pip` oraz powody, dla których Type 5 nie zastępuje Type 2.',
      overview:
        'Podczas gdy Route Type 2 MAC/IP rozgłasza pojedyncze trasy hostów `/32` i `/128` powiązane z L2VNI, **RFC 9136 Route Type 5 (IP Prefix Route)** całkowicie oddziela routing IP od adresów MAC. Przenosi dowolne podsieci IPv4/IPv6 (trasy domyślne `/0`, podłączone/sumaryczne prefiksy `/24` lub zewnętrzne prefiksy WAN/firewall z Border Leaf) w obrębie **L3VNI** najemcy. Kluczowa zasada: **Type 5 NIE zastępuje uniwersalnie Type 2**: Type 5 nie przenosi osiągalności L2 MAC, nie zasila tablic tłumienia ARP i nie zapewnia przełączania VXLAN wewnątrz podsieci ani bezprzerwowej migracji VM — działa **obok** Type 2 jako płaszczyzna prefiksów L3 i routingu zewnętrznego.',
      keyConcepts: [
        {
          term: 'Wymiary 1–3: Cel, urządzenie generujące i warunki',
          detail: '**Cel**: rozgłaszać prefiksy IPv4/IPv6 (trasy zewnętrzne, `0.0.0.0/0` lub lokalne podsieci `/24`) przez L3VNI najemcy bez wymogu posiadania MAC hosta. **Urządzenie generujące**: Border Leaf (redystrybucja tras eBGP/OSPF/statycznych L3Out do EVPN) oraz Compute Leaf z `redistribute direct` pod `router bgp -> vrf <tenant> -> address-family ipv4 unicast -> advertise l2vpn evpn`. **Warunki**: VRF najemcy z `vni <L3VNI>`, `route-target both auto evpn`, `member vni <L3VNI> associate-vrf` na `nve1` i aktywne `advertise l2vpn evpn` w BGP VRF AF.'
        },
        {
          term: 'Wymiary 4–7: Pola NLRI, RD, RT i Next-Hop',
          detail: '**Pola NLRI**: `RD (8B) | ESI (10B, 0) | Eth Tag ID (4B, 0) | IP Prefix Len (1B) | IP Prefix (4B/16B) | GW IP Addr (4B/16B, 0 w Interface-less) | MPLS Label/L3VNI (3B)`. **RD**: RD VRF najemcy (`vrf context -> rd auto`). **RT**: EVPN RT L3VNI najemcy (`route-target both auto evpn`). **Next-hop**: Loopback IP źródłowego VTEP; na vPC Border Leaf polecenie **`advertise-pip`** ustawia Next-Hop = Primary IP (PIP) oraz RMAC = System RMAC zamiast współdzielonego Anycast VIP, aby zewnętrzny ruch powrotny nie trafił do niewłaściwego partnera vPC.'
        },
        {
          term: 'Wymiary 8–9: Powiązanie z Data Plane i interpretacja przez odbiorcę',
          detail: '**Powiązanie z płaszczyzną przekazywania**: odbierający Leaf instaluje prefiks IP w Tenant VRF RIB/FIB wskazując `{VXLAN L3VNI, Next-Hop VTEP IP, Inner DMAC = Router MAC (0x0603)}` (model Interface-less IP-VRF-to-IP-VRF). Jeśli obecny jest niezerowy `GW IP` lub `ESI` Overlay Index (model Interface-ful), odbiorca musi rekurencyjnie rozwiązać ten GW IP/MAC przez Type 2. **Interpretacja odbiorcy**: każdy Leaf posiadający ten VRF najemcy importuje trasę Type 5 po L3VNI RT i buduje przyległość VXLAN L3 do VTEP Border/źródłowego.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymiary 10–12: Objawy braku, oczekiwane dowody i diagnostyka',
          detail: '**Objawy braku**: maszyny VM najemcy komunikują się wewnątrz fabryki (`/32` Type 2 działa), ale **ruch north-south do WAN/firewalli/sieci zewnętrznych nie działa** (brak `0.0.0.0/0` lub zewnętrznych `/16` w VRF), albo ciche hosty bez ARP w `/24` są nieosiągalne bez rozgłaszania podsieci Type 5. **Oczekiwane dowody**: `show bgp l2vpn evpn route-type 5` wyświetla `[5]:[0]:[0]:[24]:[10.20.0.0]/224` z `Label: 50001`, `RT:65100:50001`, `Router MAC:<rmac>` i `Encap:VXLAN`. **Diagnostyka**: sprawdź `advertise l2vpn evpn` pod `router bgp -> vrf <tenant> -> address-family ipv4 unicast`, route-map redystrybucji, import/eksport RT w VRF i `show ip route vrf <tenant>`.'
        },
        {
          title: 'Wymiar 13: Ograniczenia platform i wydań NX-OS 10.4(x)',
          detail: '**Ograniczenia platform/NX-OS**: NX-OS 10.4(x) implementuje **Interface-less IP-VRF-to-IP-VRF** według RFC 9136 (`GW IP = 0.0.0.0`, `ESI = 0`) z `L3VNI + Router MAC`. Na vPC Border Leaf polecenie `advertise-pip` (pod `router bgp -> address-family l2vpn evpn`) wraz z `advertise virtual-rmac` (na `nve1`) rozdziela Next-Hop: Type 5 używa PIP + System RMAC, podczas gdy Type 2 zachowuje Anycast VIP + Virtual RMAC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie redystrybuuj całej zewnętrznej tabeli BGP/OSPF do EVPN Type 5 bez restrykcyjnego prefix-list/route-map i nigdy nie pomijaj `advertise-pip` na vPC Border Leaf z zewnętrznym peeringiem L3, chyba że wszystkie łącza zewnętrzne są symetrycznie podpięte w vPC — inaczej Type 5 użyje współdzielonego VIP i wywoła asymetryczny blackhole przez peer-link.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-type5-l3out` przed włączeniem `advertise l2vpn evpn` lub zmianą polityk redystrybucji na Border. Jeśli osiągalność zewnętrzna zapętli się lub przepełni TCAM na Leaf, usuń `advertise l2vpn evpn` lub uruchom `rollback running-config checkpoint pre-type5-l3out`.'
        }
      ],
      cliTitles: [
        'Generacja Type 5 na Border Leaf oraz vPC advertise-pip w NX-OS 10.4(x) (Simulated evidence)',
        'Inspekcja Type 5 IP Prefix NLRI, GW IP, L3VNI i instalacji w VRF RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 5` wyświetla `[5]:[0]:[0]:[0]:[0.0.0.0]/224` z `Next Hop: 10.255.1.21` (PIP Border przez `advertise-pip`), `Label: 50001`, `GW IP: 0.0.0.0`, `RT:65100:50001` i `Router MAC`, instalując `0.0.0.0/0` w `vrf TENANT-A` na wszystkich Compute Leaf.',
      comparisonTable: {
        title: 'Dlaczego Route Type 5 NIE zastępuje Route Type 2',
        headers: ['Możliwość', 'Route Type 2 (MAC i MAC/IP)', 'Route Type 5 (IP Prefix / RFC 9136)'],
        rows: [
          ['Przełączanie L2 VXLAN wewnątrz podsieci', 'Tak (przenosi MAC hosta + L2VNI)', 'Nie (brak adresu MAC w NLRI)'],
          ['Rozproszone tłumienie ARP/ND', 'Tak (zasila cache IP->MAC)', 'Nie'],
          ['Bezprzerwowy VM vMotion między Leaf', 'Tak (śledzi /32 + seq MAC Mobility)', 'Nie (prefiks podsieci przypięty do bramy)'],
          ['Prefiksy zewnętrzne / default / summary', 'Nie (wyłącznie hosty /32 i /128)', 'Tak (dowolne prefiksy IP /0../32 lub /0../128)'],
          ['Routing VXLAN Interface-less', 'Przez L3VNI + RMAC (z podwójną etykietą L2VNI)', 'Wyłącznie przez L3VNI + RMAC (`GW IP = 0.0.0.0`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Border Leaf uczy się `0.0.0.0/0` przez eBGP w `vrf TENANT-A`, ale Compute Leaf nigdy nie otrzymują trasy Type 5',
          causes: [
            'Brak `advertise l2vpn evpn` pod `router bgp -> vrf TENANT-A -> address-family ipv4 unicast`.',
            'Brak `vni 50001` lub `route-target both auto evpn` w `vrf context TENANT-A`, przez co BGP nie ma etykiety L3VNI ani EVPN RT.'
          ],
          resolution: [
            'Sprawdź, czy `show running-config bgp` pod `vrf TENANT-A` zawiera `advertise l2vpn evpn`.',
            'Potwierdź, że `show bgp vrf TENANT-A ipv4 unicast` pokazuje prefiks zewnętrzny jako `best`, oraz sprawdź `Label: 50001` w `show bgp l2vpn evpn route-type 5`.'
          ]
        },
        {
          symptom: 'Zewnętrzny ruch north-south przerywa na parze vPC Border Leaf po awarii jednego łącza WAN',
          causes: [
            'vPC Border Leaf nie ma `advertise-pip`, więc obaj partnerzy Border rozgłaszają Type 5 ze współdzielonym Anycast VIP (`10.255.254.21`) i Virtual RMAC.',
            'Compute Leaf haszuje ruch na partnera, którego lokalny link WAN upadł, wymuszając hairpin przez Peer-Link lub odrzucenia bez zapasu L3 przez Peer-Link.'
          ],
          resolution: [
            'Skonfiguruj `advertise-pip` pod `router bgp -> address-family l2vpn evpn` na obu vPC Border Leaf (wraz z `advertise virtual-rmac` na `nve1` dla Type 2).',
            'Zweryfikuj w `show bgp l2vpn evpn route-type 5` obecność osobnych PIP Next-Hop (`10.255.1.21` i `10.255.1.22`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Route Type 5 nie może uniwersalnie zastąpić Route Type 2 w fabryce Data Center opartej na VXLAN EVPN?',
          a: 'B1-B2: Type 5 rozgłasza wyłącznie prefiksy IP i nie przenosi adresów MAC hostów, więc nie obsłuży przełączania Layer 2, tłumienia ARP ani migracji VM na żywo. Szczegóły Senior: Rozciągnięte VLAN, VM vMotion i rozproszone tłumienie ARP wymagają znajomości dokładnego MAC punktu końcowego, L2VNI oraz numeru sekwencji MAC Mobility — wszystko to występuje tylko w Route Type 2. Type 5 uzupełnia Type 2 o prefiksy zewnętrzne, sumaryczne i L3 przez L3VNI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co oznacza `Gateway IP = 0.0.0.0` w RFC 9136 Route Type 5 w Cisco NX-OS?',
          a: 'B1-B2: Oznacza model Interface-less IP-VRF-to-IP-VRF używający bezpośrednio L3VNI i Router MAC. Szczegóły Senior: Gdy `GW IP` i `ESI` wynoszą zero, odbierający VTEP nie wykonuje wtórnego rekurencyjnego lookupu w indeksie Type 2, lecz kapsułkuje pakiet bezpośrednio do Next-Hop IP źródłowego VTEP z `VNI = L3VNI` oraz wewnętrznym DMAC = `Router MAC (0x0603)`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `advertise-pip` jest kluczowe na vPC Border Leaf Cisco Nexus generujących Route Type 5?',
          a: 'B1-B2: Powoduje, że każdy Border Leaf rozgłasza Type 5 z własnym Primary IP, dzięki czemu Compute Leaf unikają wysyłania ruchu do partnera z uszkodzonym łączem zewnętrznym. Szczegóły Senior: Bez `advertise-pip` obaj partnerzy vPC Border ogłaszają Type 5 ze współdzielonym Anycast VIP i Virtual RMAC. Gdy Border-1 traci L3Out do WAN, Compute Leaf nadal haszują ECMP na VIP. `advertise-pip` wiąże Type 5 z unikalnymi PIP + System RMAC, zachowując Anycast VIP dla Type 2.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym Overlay Index (`Gateway IP != 0` lub `ESI != 0`) w RFC 9136 różni się od domyślnego modelu Interface-less Type 5 w NX-OS?',
          a: 'B1-B2: Overlay Index wymaga od odbiorcy rozwiązania pośredniego IP lub MAC przez Route Type 2 zamiast bezpośredniego przesyłania na BGP Next-Hop. Szczegóły Senior: W scenariuszach RFC 9136 Interface-ful / Overlay Index (np. wielodostępny firewall lub brama SNAT za L2VNI) Type 5 ustawia `GW IP` na IP urządzenia (wymagając rekurencyjnego wyszukania Type 2 MAC/IP dla tego GW IP). NX-OS domyślnie stosuje Interface-less (`GW IP = 0`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozgłaszanie tras zewnętrznych i podsieci Type 5 z `advertise-pip`',
        objectives: [
          'Skonfigurować `advertise l2vpn evpn` w VRF najemcy na Border Leaf',
          'Zweryfikować przekazywanie Interface-less z `GW IP = 0.0.0.0` i rozdzielone PIP Next-Hop na vPC Border'
        ],
        steps: [
          'Skonfiguruj zewnętrznego peera eBGP w `vrf TENANT-A` na Border-1 i Border-2 rozgłaszającego `0.0.0.0/0` i `198.51.100.0/24`.',
          'Włącz `advertise l2vpn evpn` w `vrf TENANT-A` i sprawdź `show bgp l2vpn evpn route-type 5` na Compute Leaf-1.',
          'Przełącz `advertise-pip` na parze vPC Border i zaobserwuj zmianę Type 5 Next-Hop ze współdzielonego VIP na unikalne PIP (`10.255.1.21` / `10.255.1.22`), podczas gdy Type 2 pozostaje na Anycast VIP.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. evpn5d2b-rt-type2-vs-type5-interplay
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-type2-vs-type5-interplay',
    {
      title: 'Взаємодія Type 2 `/32` і Type 5 `/24`: пріоритет найдовшого префікса, тихі хости та пастки асиметричного повернення',
      designBrief:
        'Розвʼяжіть тонкі колізії пересилання, коли в одному тенантному VRF співіснують хостові маршрути Type 2 `/32` та підмережні Type 5 `/24` — запобігаючи тромбонам через Border, падінню тихих хостів і асиметричним петлям.',
      overview:
        'У багатостійковій фабриці VXLAN EVPN, де Leaf анонсують як **хостові маршрути Type 2 `/32` MAC/IP**, так і **підмережні маршрути Type 5 `/24`** (наприклад, через `redistribute direct` або сумаризацію `10.10.10.0/24` на Border Leaf), обидва типи потрапляють до **тієї самої таблиці Tenant VRF RIB/FIB**. Звичайний IP **Longest-Prefix Match (LPM)** гарантує, що **`/32` Type 2 завжди перемагає** `/24` Type 5 для відомих хостів з ARP — забезпечуючи прямий Symmetric IRB між Leaf без гаків. Проте якщо хост **тихий** (немає `/32` Type 2), трафік падає на **`/24` Type 5**, який може завести потік на небажаний Leaf або Border.',
      keyConcepts: [
        {
          term: 'Пріоритет LPM: `/32` Type 2 перемагає `/24` Type 5',
          detail: 'Припустімо, VLAN 10 (`10.10.10.0/24`) розтягнутий на Leaf-1, Leaf-2 і Border-1. Border-1 анонсує `10.10.10.0/24` як **Type 5** назовні, тоді як Leaf-1 анонсує `10.10.10.50/32` як **Type 2**. Коли Leaf-3 (VLAN 20) шле трафік до `10.10.10.50`, LPM обирає `10.10.10.50/32` -> прямий VXLAN L3VNI до Leaf-1, повністю оминаючи Border-1.'
        },
        {
          term: 'Пастка тихого хоста та Anycast Gateway',
          detail: 'Якщо `10.10.10.99` мовчить (не надсилав ARP, тож `/32` Type 2 немає), пакет із Leaf-3 потрапляє в `/24` Type 5. Якщо **усі** Leaf із `interface Vlan10` анонсують `10.10.10.0/24` через `redistribute direct`, Leaf-3 може відправити пакет на **Leaf-2**, який не має локально `10.10.10.99` і мусить розсилати ARP через L2VNI 10010, створюючи гак!'
        },
        {
          term: 'Асиметричне повернення та гаки через vPC Peer-Link',
          detail: 'Якщо Border-1 анонсує `10.10.10.0/24` зовнішньому firewall без `/32` специфіки, або якщо зворотний трафік із firewall потрапляє на Border-1 -> `/24` Type 5 -> Leaf-2 замість Leaf-1, зворотний потік іде зайвими VXLAN чи L2 хопами. Натомість якщо Border-1 не має VLAN 10 і тримається лише на `/32` Type 2, тихі хости взагалі недосяжні ззовні без `/24` Type 5.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шаблон проєктування: анонсування підмережі розтягнутого VLAN',
          detail: 'Краща практика в NX-OS 10.4(x): **не** вмикайте сліпо `redistribute direct` для розтягнутих `/24` Anycast SVI у Type 5, якщо це не потрібно для тихих хостів чи сумаризації назовні. Коли зовнішнім мережам потрібен `10.10.10.0/24`, анонсуйте `/24` вибірково з **Border Leaf** (який обслуговує зовнішній вихід і ARP-пробудження), тоді як внутрішній Symmetric IRB використовує `/32` Type 2 LPM.'
        },
        {
          title: 'Поведінка під час vMotion: застарілий Type 5 проти свіжого Type 2',
          detail: 'Коли VM `10.10.10.50` мігрує через vMotion з Leaf-1 на Leaf-2, Leaf-2 миттєво генерує Type 2 `/32` із вищим номером послідовності (`seq+1`). Оскільки `/32` завжди перемагає `/24` за LPM, усі Leaf миттєво перенаправляють `10.10.10.50/32` на Leaf-2 незалежно від того, хто анонсує `/24` Type 5.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не фільтруйте експорт Type 2 `/32`, вважаючи, що `/24` Type 5 покриває всю підмережу розтягнутого VLAN. Видалення `/32` Type 2 змушує весь між-VLAN трафік робити тромбон через вузол із `/24` Type 5, руйнуючи розподілений Symmetric IRB.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-t2t5-policy` перед зміною route-map для `redistribute direct` чи `aggregate-address` під `router bgp -> vrf <tenant>`. У разі тромбонів або втрати тихих хостів виконайте `rollback running-config checkpoint pre-t2t5-policy`.'
        }
      ],
      cliTitles: [
        'Вибірковий анонс `/24` Type 5 на Border проти `/32` Type 2 хостової маршрутизації (Simulated evidence)',
        'Перевірка пріоритету LPM (`/32` Type 2 над `/24` Type 5) у Tenant VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf TENANT-A 10.10.10.0/24 longer-prefixes` виводить і `10.10.10.0/24` (через Border Type 5), і `10.10.10.50/32` (через Leaf-1 Type 2). `show forwarding ipv4 route 10.10.10.50 vrf TENANT-A` підтверджує, що апаратний FIB обирає суміжність `/32` Type 2 напряму до `10.255.254.1` без гаку через Border.',
      comparisonTable: {
        title: 'Матриця співіснування: Type 2 `/32` проти Type 5 `/24` у Tenant VRF FIB',
        headers: ['Сценарій трафіку', 'Збіг у FIB', 'Джерело маршруту', 'Шлях пересилання', 'Операційний ефект'],
        rows: [
          ['Активний хост `10.10.10.50` (є ARP)', '`10.10.10.50/32` (LPM перемагає)', 'Type 2 MAC/IP від Leaf-1', 'Прямо Leaf-3 -> Leaf-1 (L3VNI)', 'Оптимальний Symmetric IRB; без гаків'],
          ['Тихий хост `10.10.10.99` (без ARP)', '`10.10.10.0/24` (резерв)', 'Type 5 IP Prefix', 'Leaf-3 -> Leaf/Border з /24', 'Запускає ARP gleaning (1 хоп-гак, якщо хост на іншому Leaf)'],
          ['Зовнішній WAN -> `10.10.10.50` через Border', '`10.10.10.50/32` (на Border)', 'Type 2 MAC/IP від Leaf-1', 'Border -> Leaf-1 (L3VNI)', 'Оптимальна доставка до хоста'],
          ['Зовнішній WAN -> тихий `10.10.10.99`', '`10.10.10.0/24` (якщо Border має SVI)', 'Локально підключений / Type 5', 'Border розсилає ARP по L2VNI 10010', 'Будить тихого хоста; падає, якщо Border без VLAN 10 і /24']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Між-VLAN трафік до `10.10.10.50` працює з Leaf-3, але `traceroute` показує зайвий хоп через Border-1',
          causes: [
            'Маршрут Type 2 `/32` для `10.10.10.50` відсутній (хост мовчав або у Type 2 немає L3VNI RT), тож Leaf-3 пішов за `/24` Type 5 від Border-1.',
            'Border-1 має VLAN 10 локально, виконав ARP `10.10.10.50` через L2VNI 10010 і розвернув потік по L2.'
          ],
          resolution: [
            'Виконайте `show ip route vrf TENANT-A 10.10.10.50` на Leaf-3 і перевірте, що збіглося — `/32` чи `/24`.',
            'Перевірте таблицю ARP на Leaf-1 та Type 2 анонс `10.10.10.50` (`Label: 10010/50001` + L3VNI RT) для відновлення прямого `/32` Symmetric IRB.'
          ]
        },
        {
          symptom: 'Тихий IPMI-хост `10.10.10.99` недосяжний із зовнішнього WAN, доки хтось не пінгує його з CLI самого Leaf',
          causes: [
            'Жоден Leaf не анонсує `10.10.10.0/24` як Type 5 (а Border Leaf не має VLAN 10), тому на Border є лише `/32` маршрути для активних хостів.',
            'Доки `10.10.10.99` не відповість на ARP, у BGP EVPN немає `/32` Type 2.'
          ],
          resolution: [
            'Або розтягніть VLAN 10 на виділений Border/Services Leaf, що анонсує `10.10.10.0/24` і може робити ARP gleaning через L2VNI 10010, або редистрибуйте `/24` Type 5 із Leaf, де є VLAN 10.',
            'Переконайтеся, що `show ip route vrf TENANT-A 10.10.10.0/24` присутній на Border Leaf для пробудження тихих хостів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли в тенантному VRF одночасно є Route Type 2 `/32` і Route Type 5 `/24` для однієї підмережі, який перемагає і чому?',
          a: 'B1-B2: Завжди перемагає Route Type 2 `/32`, бо стандартний IP Longest-Prefix Match (LPM) надає перевагу `/32` перед `/24`. Деталі Senior: BGP EVPN імпортує обидва маршрути до того самого VRF RIB/FIB. Оскільки `/32` конкретніший за `/24`, апаратний FIB завжди обирає пряму суміжність `/32` VTEP для відомих хостів, залишаючи `/24` Type 5 як резерв для тихих хостів або зовнішніх анонсів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому тихі хости стають недосяжними із зовнішніх мереж, якщо у VRF існують лише `/32` маршрути Type 2?',
          a: 'B1-B2: Якщо хост ніколи не надсилає ARP чи трафіку, маршрут Type 2 `/32` не створюється, тож Border Leaf не має маршруту до нього. Деталі Senior: Маршрути Type 2 MAC/IP реактивно залежать від ARP/ND на SVI. Без підмережного маршруту Type 5 `/24` (від вузла з розтягнутим L2VNI, здатного на ARP gleaning) вхідний пакет із WAN до тихого хоста відкидається на Border Leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яка проблема пересилання виникне, якщо анонсувати `10.10.10.0/24` як Type 5 із 20 Compute Leaf одночасно, а хост `10.10.10.99` на Leaf-1 мовчить?',
          a: 'B1-B2: Віддалені Leaf можуть через ECMP надіслати пакети для тихого хоста на Leaf-14 замість Leaf-1, спричинивши зайві L2-гаки або затримку ARP. Деталі Senior: 20 Compute Leaf із `/24` Type 5 створюють 20-шляховий ECMP для `10.10.10.0/24`. Віддалений VTEP хешує потік до випадкового Leaf (напр., Leaf-14), який мусить робити ARP через L2VNI 10010 і завертати L2-кадри до появи `/32` Type 2 від Leaf-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `advertise-pip` взаємодіє з Type 2 `/32` проти Type 5 `/24` на парі vPC Border Leaf?',
          a: 'B1-B2: Type 2 `/32` продовжує використовувати спільний Anycast VIP для локальних vPC-серверів, тоді як Type 5 `/24` використовує унікальний Primary IP кожного Border Leaf. Деталі Senior: При `advertise-pip` хостові маршрути Type 2 для портів vPC зберігають Anycast VIP + Virtual RMAC (Active-Active на обох партнерах vPC), а зовнішні/підмережні Type 5 використовують унікальний PIP + System RMAC кожного Border Leaf для захисту від асиметрії WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спостереження перекриття `/24` Type 5 маршрутом `/32` Type 2 та ARP-пробудження тихих хостів',
        objectives: [
          'Довести пріоритет LPM маршруту Type 2 `/32` над Type 5 `/24` у `show ip route vrf`',
          'Простежити пробудження тихого хоста за наявності `/24` Type 5 на Leaf із VLAN 10'
        ],
        steps: [
          'Анонсуйте `10.10.10.0/24` через Type 5 із Border-1 (який також розтягує VLAN 10 / L2VNI 10010).',
          'Очистьте ARP для `10.10.10.50` на Leaf-1, щоб зник Type 2 `/32`, і перевірте, що FIB Leaf-3 перемикається на `10.10.10.0/24` через Border-1.',
          'Надішліть пакет із Leaf-3 на `10.10.10.50`: спостерігайте ARP gleaning на Border-1, відповідь і генерацію `/32` Type 2 від Leaf-1 та миттєве повернення FIB Leaf-3 на прямий `/32` через Leaf-1.'
        ]
      }
    },
    {
      title: 'Interakcja Type 2 `/32` vs Type 5 `/24`: pierwszeństwo najdłuższego prefiksu, ciche hosty i pułapki asymetrii',
      designBrief:
        'Rozwiąż subtelne interakcje przekazywania, gdy w tym samym VRF najemcy współistnieją trasy hosta Type 2 `/32` i podsieci Type 5 `/24` — zapobiegając wydłużonym trasom przez Border, stratom cichych hostów i pętlom asymetrycznego powrotu.',
      overview:
        'W wieloprzelotowej fabryce VXLAN EVPN, gdzie Leaf rozgłaszają zarówno **trasy hosta Type 2 `/32` MAC/IP**, jak i **trasy podsieci Type 5 `/24`** (np. przez `redistribute direct` lub sumaryzację `10.10.10.0/24` na Border Leaf), oba typy trafiają do **tej samej tabeli Tenant VRF RIB/FIB**. Zwykłe dopasowanie **Longest-Prefix Match (LPM)** gwarantuje, że **`/32` Type 2 zawsze wygrywa** z `/24` Type 5 dla znanych hostów z ARP — zapewniając bezpośredni Symmetric IRB między Leaf bez pętli. Jeśli jednak host jest **cichy** (brak `/32` Type 2), ruch spada na **`/24` Type 5**, co może skierować pakiet na niezamierzony Leaf lub Border.',
      keyConcepts: [
        {
          term: 'Pierwszeństwo LPM: `/32` Type 2 wygrywa z `/24` Type 5',
          detail: 'Załóżmy, że VLAN 10 (`10.10.10.0/24`) jest rozciągnięty na Leaf-1, Leaf-2 i Border-1. Border-1 rozgłasza `10.10.10.0/24` jako **Type 5** na zewnątrz, a Leaf-1 rozgłasza `10.10.10.50/32` jako **Type 2**. Gdy Leaf-3 (VLAN 20) wysyła ruch do `10.10.10.50`, LPM wybiera `10.10.10.50/32` -> bezpośredni VXLAN L3VNI do Leaf-1, całkowicie omijając Border-1.'
        },
        {
          term: 'Pułapka cichego hosta i Anycast Gateway',
          detail: 'Jeśli `10.10.10.99` milczy (nie wysłał ARP, więc nie ma `/32` Type 2), pakiet z Leaf-3 trafia w `/24` Type 5. Gdy **wszystkie** Leaf z `interface Vlan10` rozgłaszają `10.10.10.0/24` przez `redistribute direct`, Leaf-3 może wysłać pakiet do **Leaf-2**, który nie ma lokalnie `10.10.10.99` i musi wysłać ARP po L2VNI 10010, powodując zbędne obejście!'
        },
        {
          term: 'Asymetryczny powrót i zawracanie przez vPC Peer-Link',
          detail: 'Jeśli Border-1 rozgłasza `10.10.10.0/24` do zewnętrznego firewalla bez specyfiki `/32` albo ruch powrotny trafia na Border-1 -> `/24` Type 5 -> Leaf-2 zamiast Leaf-1, ruch powrotny pokonuje nadmiarowe przeskoki VXLAN lub L2. Z kolei jeśli Border-1 nie ma VLAN 10 i opiera się wyłącznie na `/32` Type 2, ciche hosty są z zewnątrz nieosiągalne bez `/24` Type 5.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wzorzec projektowy: rozgłaszanie podsieci rozciągniętego VLAN',
          detail: 'Dobra praktyka w NX-OS 10.4(x): **nie** uruchamiaj ślepo `redistribute direct` dla rozciągniętych `/24` Anycast SVI do Type 5, jeśli nie jest to potrzebne dla cichych hostów lub sumaryzacji zewnętrznej. Gdy sieci zewnętrzne wymagają `10.10.10.0/24`, rozgłaszaj `/24` selektywnie z **Border Leaf**, podczas gdy ruch wewnątrz fabryki korzysta z `/32` Type 2 LPM.'
        },
        {
          title: 'Zachowanie podczas vMotion: przestarzały Type 5 vs świeży Type 2',
          detail: 'Gdy VM `10.10.10.50` wykonuje vMotion z Leaf-1 na Leaf-2, Leaf-2 natychmiast generuje Type 2 `/32` z wyższym numerem sekwencji (`seq+1`). Ponieważ `/32` zawsze bije `/24` w LPM, wszystkie Leaf kierują `10.10.10.50/32` do Leaf-2 niezależnie od tego, który węzeł trzyma podsumowanie `/24` Type 5.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie filtruj ani nie wyłączaj eksportu Type 2 `/32` w przekonaniu, że `/24` Type 5 wystarczy dla rozciągniętego VLAN. Usunięcie tras `/32` Type 2 wymusza zawracanie całego ruchu między-VLAN przez węzeł rozgłaszający `/24` Type 5, niszcząc rozproszony Symmetric IRB.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-t2t5-policy` przed zmianą route-map dla `redistribute direct` lub `aggregate-address` pod `router bgp -> vrf <tenant>`. Jeśli pojawią się nieoptymalne trasy lub awarie cichych hostów, uruchom `rollback running-config checkpoint pre-t2t5-policy`.'
        }
      ],
      cliTitles: [
        'Selektywne rozgłaszanie `/24` Type 5 na Border vs routing hostów `/32` Type 2 (Simulated evidence)',
        'Weryfikacja pierwszeństwa LPM (`/32` Type 2 nad `/24` Type 5) w Tenant VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf TENANT-A 10.10.10.0/24 longer-prefixes` wyświetla zarówno `10.10.10.0/24` (przez Border Type 5), jak i `10.10.10.50/32` (przez Leaf-1 Type 2). `show forwarding ipv4 route 10.10.10.50 vrf TENANT-A` potwierdza, że sprzętowy FIB wybiera przyległość `/32` Type 2 bezpośrednio do `10.255.254.1`, omijając Border.',
      comparisonTable: {
        title: 'Macierz współistnienia: Type 2 `/32` vs Type 5 `/24` w Tenant VRF FIB',
        headers: ['Scenariusz ruchu', 'Dopasowany prefiks FIB', 'Źródło trasy', 'Ścieżka przekazywania', 'Konsekwencja operacyjna'],
        rows: [
          ['Aktywny host `10.10.10.50` (jest ARP)', '`10.10.10.50/32` (LPM wygrywa)', 'Type 2 MAC/IP z Leaf-1', 'Bezpośrednio Leaf-3 -> Leaf-1 (L3VNI)', 'Optymalny Symmetric IRB; brak obejść'],
          ['Cichy host `10.10.10.99` (brak ARP)', '`10.10.10.0/24` (zapas)', 'Type 5 IP Prefix', 'Leaf-3 -> Leaf/Border ogłaszający /24', 'Wyzwala ARP gleaning (1-hop obejście, jeśli host jest gdzie indziej)'],
          ['Zewnętrzny WAN -> `10.10.10.50` przez Border', '`10.10.10.50/32` (na Border)', 'Type 2 MAC/IP z Leaf-1', 'Border -> Leaf-1 (L3VNI)', 'Optymalne dostarczenie zewnętrzne do hosta'],
          ['Zewnętrzny WAN -> cichy `10.10.10.99`', '`10.10.10.0/24` (jeśli Border ma SVI)', 'Lokalnie podłączona / Type 5', 'Border wysyła ARP po L2VNI 10010', 'Budzi cichego hosta; zawodzi bez VLAN 10 i /24 na Border']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch między-VLAN do `10.10.10.50` działa z Leaf-3, ale `traceroute` pokazuje nadmiarowy przeskok przez Border-1',
          causes: [
            'Brakuje trasy Type 2 `/32` dla `10.10.10.50` (host był cichy lub Type 2 nie ma L3VNI RT), więc Leaf-3 dopasował trasę `/24` Type 5 z Border-1.',
            'Border-1 ma lokalnie VLAN 10, rozwiązał ARP `10.10.10.50` przez L2VNI 10010 i zawrócił ruch w L2.'
          ],
          resolution: [
            'Uruchom `show ip route vrf TENANT-A 10.10.10.50` na Leaf-3 i sprawdź, czy dopasowano `/32`, czy `/24`.',
            'Zweryfikuj tabelę ARP na Leaf-1 i ogłoszenie Type 2 dla `10.10.10.50` (`Label: 10010/50001` + L3VNI RT), aby przywrócić bezpośredni `/32` Symmetric IRB.'
          ]
        },
        {
          symptom: 'Cichy host bare-metal IPMI `10.10.10.99` jest nieosiągalny z zewnętrznego WAN, dopóki ktoś nie wykona ping z CLI samego Leaf',
          causes: [
            'Żaden Leaf nie rozgłasza `10.10.10.0/24` jako Type 5 (a Border Leaf nie posiada VLAN 10), więc Border ma tylko trasy `/32` Type 2 dla aktywnych hostów.',
            'Dopóki `10.10.10.99` nie odpowie na ARP, w BGP EVPN nie istnieje `/32` Type 2.'
          ],
          resolution: [
            'Rozciągnij VLAN 10 na wyznaczony Border/Services Leaf rozgłaszający `10.10.10.0/24` i zdolny do ARP gleaning przez L2VNI 10010, lub redystrybuuj `/24` Type 5 z Leaf posiadającego VLAN 10.',
            'Sprawdź obecność `show ip route vrf TENANT-A 10.10.10.0/24` na Border Leaf do wybudzania cichych hostów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy w VRF najemcy istnieją jednocześnie Route Type 2 `/32` i Route Type 5 `/24` dla tej samej podsieci, która wygrywa i dlaczego?',
          a: 'B1-B2: Zawsze wygrywa Route Type 2 `/32`, ponieważ standardowe dopasowanie najdłuższego prefiksu (LPM) preferuje `/32` nad `/24`. Szczegóły Senior: BGP EVPN importuje zarówno `/32` Type 2, jak i `/24` Type 5 do tego samego VRF RIB/FIB. Ponieważ `/32` jest bardziej szczegółowy niż `/24`, sprzętowy FIB zawsze wybiera bezpośrednią przyległość `/32` VTEP dla znanych hostów, zostawiając `/24` Type 5 jako zapas.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego ciche hosty stają się nieosiągalne z sieci zewnętrznych, jeśli w VRF istnieją wyłącznie trasy `/32` Type 2?',
          a: 'B1-B2: Jeśli host nigdy nie wysłał ARP ani pakietu, nie powstaje trasa Type 2 `/32`, więc Border Leaf nie ma drogi dotarcia do niego. Szczegóły Senior: Trasy Type 2 MAC/IP reagują na stan ARP/ND na interfejsie SVI. Bez podsieciowej trasy Type 5 `/24` (rozgłaszanej przez węzeł z rozciągniętym L2VNI zdolny do ARP gleaning) ruch z zewnątrz do cichego hosta zostaje odrzucony na Border Leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaki problem przekazywania pojawi się, gdy rozgłosisz `10.10.10.0/24` jako Type 5 z 20 przełączników Compute Leaf jednocześnie, a host `10.10.10.99` na Leaf-1 milczy?',
          a: 'B1-B2: Zdalne Leaf mogą przez ECMP wysyłać pakiety dla cichego hosta na Leaf-14 zamiast na Leaf-1, powodując zbędne obejścia L2 lub opóźnienia ARP. Szczegóły Senior: 20 Compute Leaf rozgłaszających `/24` Type 5 tworzy 20-ścieżkowy ECMP dla `10.10.10.0/24`. Zdalny VTEP kieruje ruch do losowego Leaf (np. Leaf-14), który musi wykonać ARP po L2VNI 10010 i zawracać ramki L2 do czasu pojawienia się `/32` Type 2 z Leaf-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `advertise-pip` współdziała z Type 2 `/32` vs Type 5 `/24` na parze vPC Border Leaf?',
          a: 'B1-B2: Type 2 `/32` nadal używa współdzielonego Anycast VIP dla lokalnych serwerów vPC, podczas gdy Type 5 `/24` używa unikalnego Primary IP każdego Border Leaf. Szczegóły Senior: Z `advertise-pip` trasy hostów Type 2 dla portów vPC zachowują współdzielony Anycast VIP + Virtual RMAC (Active-Active po obu stronach vPC), natomiast trasy zewnętrzne/podsieciowe Type 5 używają indywidualnego PIP + System RMAC każdego Border Leaf dla ochrony przed asymetrią WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obserwacja nadpisania `/24` Type 5 przez `/32` Type 2 i wybudzania cichych hostów',
        objectives: [
          'Udowodnić pierwszeństwo LPM trasy Type 2 `/32` nad Type 5 `/24` w `show ip route vrf`',
          'Prześledzić wybudzenie cichego hosta przy obecności `/24` Type 5 na Leaf z VLAN 10'
        ],
        steps: [
          'Rozgłoś `10.10.10.0/24` przez Type 5 z Border-1 (który również rozciąga VLAN 10 / L2VNI 10010).',
          'Wyczyść wpis ARP dla `10.10.10.50` na Leaf-1, aby wycofać Type 2 `/32`, i potwierdź przełączenie FIB Leaf-3 na `10.10.10.0/24` przez Border-1.',
          'Wyślij pakiet z Leaf-3 do `10.10.10.50`: zaobserwuj ARP gleaning na Border-1, odpowiedź i publikację `/32` Type 2 przez Leaf-1 oraz natychmiastowy powrót FIB Leaf-3 na bezpośredni `/32` przez Leaf-1.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. evpn5d2b-rt-nlri-decoding
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-nlri-decoding',
    {
      title: 'Побайтове декодування EVPN NLRI: RD, ESI, Ethernet Tag ID, довжини MAC/IP і мітки у Types 1–5',
      designBrief:
        'Декодуйте кожен байт і токен у квадратних дужках CLI NX-OS для EVPN Route Types 1–5, щоб миттєво читати сирі захоплення MP_REACH_NLRI та префікси `show bgp l2vpn evpn`.',
      overview:
        'У MP-BGP (`AFI 25 / SAFI 70`) кожен маршрут EVPN усередині `MP_REACH_NLRI` починається з **1-байтного Route Type**, **1-байтного Length** і **корисного навантаження NLRI, специфічного для типу маршруту**. Хоча RFC 7432 та RFC 9136 кодують 8-байтний Route Distinguisher (RD) у самому дротовому NLRI, Cisco NX-OS `show bgp l2vpn evpn` групує вивід під заголовками `Route Distinguisher: <rd>` і відображає решту полів NLRI як розділені двокрапкою токени в дужках `[Type]:[...]/<bits>`. Розуміння точного звʼязку між дротовими байтами й нотацією NX-OS усуває сумніви під час розрізнення Route Types 1–5, сервісів VLAN-based проти VLAN-aware чи одно- й двоміткових записів Type 2.',
      keyConcepts: [
        {
          term: 'Спільний дротовий заголовок і область дії RD',
          detail: 'Кожен EVPN NLRI починається з `Type (1B)` + `Length (1B)` + `RD (8B)`. RD гарантує унікальність на BGP Route Reflectors, коли два VTEP анонсують однаковий MAC або префікс. У NX-OS `rd auto` формує `<Router-ID>:<32767+VLAN>` для L2VNI та `<Router-ID>:<VRF-ID>` для L3VNI.'
        },
        {
          term: 'Семантика Ethernet Tag ID (4B) у Types 1, 2, 3 і 5',
          detail: 'У **VLAN-based сервісі** (типово в NX-OS: 1 VLAN = 1 L2VNI = 1 EVI) `Ethernet Tag ID` дорівнює **`0`** у Type 1 per-EVI, Type 2, Type 3 і Type 5. У **VLAN-aware bundle** `Ethernet Tag ID` містить клієнтський VLAN ID. У **Type 1 per-ESI** `Ethernet Tag ID` завжди дорівнює **`0xFFFFFFFF` (`4294967295`)**.'
        },
        {
          term: 'Нотація префіксів NX-OS у дужках та формула бітової довжини',
          detail: 'Без урахування 8-байтного RD у заголовку, NX-OS підсумовує `2B (Type+Len) + решта полів NLRI`: Type 3 IPv4 `[3]:[0]:[32]:[10.255.254.1]/88` (`2+4+1+4=11B=88b`); Type 2 MAC-only `[2]:[0]:[0]:[48]:[mac]:[0]:[0.0.0.0]/216` (`27B`); Type 2 MAC/IP IPv4 `[2]:[0]:[0]:[48]:[mac]:[32]:[ip]/272` (`34B` разом із Label2); Type 5 IPv4 `[5]:[0]:[0]:[24]:[10.20.0.0]/224` (`28B`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Правила розміщення ESI (10B) і Label (3B)',
          detail: 'Types 1, 2, 4 і 5 включають **10-байтний ESI** (у NX-OS показується як `0`, коли всі байти нульові — як у vPC Anycast VTEP чи одиночних портах). Type 3 повністю опускає ESI. У VXLAN EVPN (RFC 8365) 3-байтні поля MPLS Label переносять **24-бітний VNI напряму** (без зсуву на 4 біти ліворуч, як у MPLS), коли Encapsulation = VXLAN (`0x030c`, Type 8).'
        },
        {
          title: 'Лічильники бітів MAC Length та IP Length',
          detail: 'Type 2 завжди задає `MAC Addr Length = 48` (6-байтний MAC); `IP Addr Length` дорівнює `0` (MAC-only, показується як `[0]:[0.0.0.0]`), `32` (IPv4) або `128` (IPv6). Type 5 задає `IP Prefix Length` (`0`..`32` або `0`..`128`) і кодує 4- або 16-байтний префікс плюс 4- або 16-байтний `GW IP`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вважайте `[0]` у `[2]:[0]:[0]:[48]:...` «помилкою» або «невалідним ESI/VLAN»: перший `[0]` — це `ESI = 0` (норма для одиночних портів і vPC Anycast VTEP), а другий `[0]` — `Ethernet Tag ID = 0` (норма для VLAN-based EVPN).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною форматів `rd` (напр., `rd auto` на ручне `<ip>:<num>`) чи переходом між шаблонами VLAN-based і VLAN-aware зніміть `checkpoint pre-nlri-rd`, щоб мати миттєвий відкат через `rollback running-config checkpoint pre-nlri-rd`.'
        }
      ],
      cliTitles: [
        'Інспекція форматів EVPN NLRI у дужках для Types 2, 3 і 5 (Simulated evidence)',
        'Детальний перегляд RD, міток, GW IP та дротових атрибутів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` виводить чіткі префікси в дужках під кожною секцією RD L2VNI/VRF (`/216` для MAC-only, `/272` для MAC/IP IPv4, `/88` для IMET IPv4, `/224` для Type 5 IPv4), а детальні запити показують `Label: 10010/50001` або `Label: 50001` і `GW IP: 0.0.0.0`.',
      comparisonTable: {
        title: 'Побайтова структура EVPN NLRI у Route Types 1–5 (IPv4)',
        headers: ['Тип маршруту', 'RD (8B)', 'ESI (10B)', 'Eth Tag (4B)', 'Поля MAC / IP', 'Поле Label / Tunnel'],
        rows: [
          ['Type 1 (per-ESI)', 'Так', 'Ненульовий ESI', '0xFFFFFFFF', 'Немає', 'Label=0 (ESI Label у ExtComm 0x0601)'],
          ['Type 1 (per-EVI)', 'Так', 'Ненульовий ESI', '0 (або VLAN)', 'Немає', 'Label1 = L2VNI (3B)'],
          ['Type 2 (MAC-only)', 'Так', '0 або ESI', '0 (або VLAN)', 'MAC Len=48 + MAC (6B) + IP Len=0', 'Label1 = L2VNI (3B)'],
          ['Type 2 (MAC/IP v4)', 'Так', '0 або ESI', '0 (або VLAN)', 'MAC (6B) + IP Len=32 + IPv4 (4B)', 'Label1=L2VNI (3B) + Label2=L3VNI (3B)'],
          ['Type 3 (IMET v4)', 'Так', 'Опущено', '0 (або VLAN)', 'IP Len=32 + Originating VTEP IP (4B)', 'PMSI Attr 22 (Tunnel Id + L2VNI)'],
          ['Type 4 (ES v4)', 'Так', 'Ненульовий ESI', 'Опущено', 'IP Len=32 + Originating VTEP IP (4B)', 'Немає (ES-Import RT у ExtComm 0x0602)'],
          ['Type 5 (Prefix v4)', 'Так', '0 (або ESI)', '0 (або VLAN)', 'Prefix Len + IPv4 (4B) + GW IP (4B)', 'Label = L3VNI (3B)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер бачить `[2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216` і підозрює витік маршруту за замовчуванням `0.0.0.0` у Layer 2',
          causes: [
            'Хибне читання нотації NX-OS Type 2 MAC-only, де `[0]:[0.0.0.0]` означає `IP Address Length = 0` та порожній заповнювач IP.',
            'Плутанина синтаксису Type 2 MAC-only з Type 5 `[5]:[0]:[0]:[0]:[0.0.0.0]/224` (справжнім IPv4 default route).'
          ],
          resolution: [
            'Перевірте початкову дужку типу маршруту `[2]` проти `[5]` і довжину префікса `/216` проти `/224`.',
            'Поясніть, що `[2]:...:[0]:[0.0.0.0]/216` є штатним L2 MAC-only маршрутом без жодної IP-інформації.'
          ]
        },
        {
          symptom: 'Два партнери vPC не передають окремих шляхів на Spine RR — BGP приховує шлях через однакові ручні RD',
          causes: [
            'Оператор вручну задав однаковий `rd 65100:10010` на Leaf-1 і Leaf-2 замість `rd auto` чи унікальних `<RouterID>:<VNI>`.',
            'Spine RR відбиває лише один найкращий шлях, бо ідентичні RD + NLRI зливаються в один префікс BGP.'
          ],
          resolution: [
            'Поверніть усі Leaf на `rd auto` (використовує унікальний BGP Router-ID кожного комутатора) або задайте унікальні RD `<Loopback0-IP>:<ID>`.',
            'Перевірте `show bgp l2vpn evpn` на Spine RR на наявність двох окремих блоків `Route Distinguisher:`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що означають два токени `[0]` у записі `[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272`?',
          a: 'B1-B2: Перший `[0]` — це нульовий Ethernet Segment Identifier (ESI), а другий `[0]` — Ethernet Tag ID 0. Деталі Senior: У NX-OS VLAN-based EVPN без ESI multi-homing (одиночні порти або vPC Anycast VTEP) ESI заповнений нулями (`[0]`), а Ethernet Tag ID дорівнює `0` (`[0]`), далі йдуть `[48]` (довжина MAC), 6-байтний MAC, `[32]` (довжина IPv4) та IPv4-адреса хоста.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому префікс Route Type 5 `[5]:[0]:[0]:[8]:[10.0.0.0]/224` має точно таку саму довжину EVPN `/224`, як і `[5]:[0]:[0]:[29]:[192.0.2.8]/224`?',
          a: 'B1-B2: Оскільки RFC 9136 Route Type 5 використовує фіксовані 4-байтні поля для IPv4-префікса та GW IP незалежно від маски підмережі. Деталі Senior: На відміну від IPv4 Unicast NLRI, Type 5 IPv4 NLRI завжди виділяє 4 октети під IP Prefix і 4 октети під GW IP (заповнюючи невикористані біти нулями), даючи сталу довжину 28 байтів (`/224`) для всіх масок `/0`–`/32`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Cisco NX-OS вимагає унікальних Route Distinguisher (`rd auto`) на кожному VTEP навіть у парі vPC Anycast VTEP?',
          a: 'B1-B2: Унікальні RD не дають Spine Route Reflector приховати анонс одного Leaf за шляхом іншого. Деталі Senior: Навіть коли vPC Peer-1 і Peer-2 ділять один Anycast VTEP Next-Hop, їм потрібні різні RD (`<Peer1-RID>:<id>` проти `<Peer2-RID>:<id>`), щоб Spine RR сприймав їх як окремі NLRI та відбивав обидва — зберігаючи швидку конвергенцію та видимість при падінні лінку на одному з партнерів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як RFC 8365 кодує 24-бітний VXLAN VNI всередині 3-байтного поля EVPN MPLS Label?',
          a: 'B1-B2: Для інкапсуляції VXLAN 24-бітний VNI записується напряму у 3-октетне поле мітки без 4-бітового зсуву MPLS. Деталі Senior: Класичний MPLS розміщує 20-бітну мітку у старших 20 бітах (`value << 4`). RFC 8365 Розділ 5.1 визначає, що коли BGP Encapsulation Extended Community (`0x030c`) вказує на VXLAN (`Tunnel Type = 8`), 3-октетні поля Label1/Label2 кодують сирий 24-бітний VNI напряму (`0x00271A` = VNI `10010`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування сирих рядків префіксів EVPN без звернення до детального виводу',
        objectives: [
          'Розбирати кожне поле в дужках у префіксах `[1]`, `[2]`, `[3]`, `[4]` та `[5]` із першого погляду',
          'Визначати тип сервісу (VLAN-based проти VLAN-aware), IPv4 проти IPv6 і MAC-only проти MAC/IP лише за бітовою довжиною'
        ],
        steps: [
          'Декодуйте `[2]:[0]:[0]:[48]:[0050.5689.2202]:[128]:[2001:db8:10::50]/368`: визначте Route Type, ESI, Eth Tag, MAC, IPv6-адресу й перевірте, чому довжина дорівнює `/368` (`272 + 96` додаткових бітів IPv6).',
          'Декодуйте `[5]:[0]:[0]:[24]:[198.51.100.0]/224`: поясніть, чому префікс завжди `/224` як для маски `/24`, так і для `/8`.',
          'Перевірте, як `rd auto` запобігає приховуванню шляхів на Spine Route Reflectors.'
        ]
      }
    },
    {
      title: 'Bajtowe dekodowanie EVPN NLRI: RD, ESI, Ethernet Tag ID, długości MAC/IP i etykiety w Types 1–5',
      designBrief:
        'Zdekoduj każdy bajt i token w nawiasach kwadratowych CLI NX-OS dla EVPN Route Types 1–5, aby od razu odczytywać surowe przechwycenia MP_REACH_NLRI i prefiksy `show bgp l2vpn evpn`.',
      overview:
        'W MP-BGP (`AFI 25 / SAFI 70`) każda trasa EVPN wewnątrz `MP_REACH_NLRI` zaczyna się od **1-bajtowego Route Type**, **1-bajtowego Length** oraz **ładunku NLRI specyficznego dla typu trasy**. Choć RFC 7432 i RFC 9136 kodują 8-bajtowy Route Distinguisher (RD) wewnątrz samego pakietu NLRI, Cisco NX-OS `show bgp l2vpn evpn` grupuje wynik pod nagłówkami `Route Distinguisher: <rd>` i wyświetla pozostałe pola NLRI jako rozdzielane dwukropkiem tokeny w nawiasach `[Type]:[...]/<bits>`. Zrozumienie dokładnego mapowania między bajtami w sieci a notacją NX-OS eliminuje pomyłki przy rozróżnianiu Route Types 1–5, usług VLAN-based vs VLAN-aware oraz wpisów Type 2 z jedną lub dwiema etykietami.',
      keyConcepts: [
        {
          term: 'Wspólny nagłówek przewodowy i zakres RD',
          detail: 'Każdy EVPN NLRI zaczyna się od `Type (1B)` + `Length (1B)` + `RD (8B)`. RD zapewnia unikalność na BGP Route Reflectors, gdy dwa VTEP rozgłaszają ten sam MAC lub prefiks. W NX-OS `rd auto` buduje `<Router-ID>:<32767+VLAN>` dla L2VNI oraz `<Router-ID>:<VRF-ID>` dla L3VNI.'
        },
        {
          term: 'Semantyka Ethernet Tag ID (4B) w Types 1, 2, 3 i 5',
          detail: 'W **usłudze VLAN-based** (domyślnej w NX-OS: 1 VLAN = 1 L2VNI = 1 EVI) `Ethernet Tag ID` wynosi **`0`** w Type 1 per-EVI, Type 2, Type 3 i Type 5. W **VLAN-aware bundle** `Ethernet Tag ID` przenosi kliencki VLAN ID. W **Type 1 per-ESI** `Ethernet Tag ID` zawsze wynosi **`0xFFFFFFFF` (`4294967295`)**.'
        },
        {
          term: 'Notacja prefiksów NX-OS w nawiasach i wzór na długość bitową',
          detail: 'Z wyłączeniem 8-bajtowego RD pokazanego w nagłówku, NX-OS zlicza `2B (Type+Len) + pozostałe pola NLRI`: Type 3 IPv4 `[3]:[0]:[32]:[10.255.254.1]/88` (`2+4+1+4=11B=88b`); Type 2 MAC-only `[2]:[0]:[0]:[48]:[mac]:[0]:[0.0.0.0]/216` (`27B`); Type 2 MAC/IP IPv4 `[2]:[0]:[0]:[48]:[mac]:[32]:[ip]/272` (`34B` wraz z Label2); Type 5 IPv4 `[5]:[0]:[0]:[24]:[10.20.0.0]/224` (`28B`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Reguły umieszczania ESI (10B) i Label (3B)',
          detail: 'Types 1, 2, 4 i 5 zawierają **10-bajtowy ESI** (wyświetlany w NX-OS jako `0`, gdy wszystkie bajty są zerowe — np. w vPC Anycast VTEP lub portach pojedynczych). Type 3 całkowicie pomija ESI. W VXLAN EVPN (RFC 8365) 3-bajtowe pola MPLS Label przenoszą **24-bitowy VNI bezpośrednio** (bez przesunięcia o 4 bity w lewo jak w etykietach MPLS), gdy Encapsulation = VXLAN (`0x030c`, Type 8).'
        },
        {
          title: 'Liczniki bitów MAC Length i IP Length',
          detail: 'Type 2 zawsze ustawia `MAC Addr Length = 48` (6-bajtowy MAC); `IP Addr Length` wynosi `0` (MAC-only, wyświetlane jako `[0]:[0.0.0.0]`), `32` (IPv4) lub `128` (IPv6). Type 5 ustawia `IP Prefix Length` (`0`..`32` lub `0`..`128`) i koduje 4- lub 16-bajtowy prefiks oraz 4- lub 16-bajtowy `GW IP`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że `[0]` w `[2]:[0]:[0]:[48]:...` oznacza „błąd” lub „nieprawidłowy ESI/VLAN”: pierwsze `[0]` to `ESI = 0` (norma dla portów pojedynczych i vPC Anycast VTEP), a drugie `[0]` to `Ethernet Tag ID = 0` (norma dla VLAN-based EVPN).'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed zmianą formatów `rd` (np. z `rd auto` na ręczne `<ip>:<num>`) lub przełączaniem między szablonami VLAN-based i VLAN-aware wykonaj `checkpoint pre-nlri-rd`, aby błyskawicznie przywrócić stan przez `rollback running-config checkpoint pre-nlri-rd`.'
        }
      ],
      cliTitles: [
        'Inspekcja formatów EVPN NLRI w nawiasach dla Types 2, 3 i 5 (Simulated evidence)',
        'Szczegółowy podgląd RD, etykiet, GW IP i atrybutów przewodowych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` wyświetla czytelne prefiksy w nawiasach pod każdą sekcją RD L2VNI/VRF (`/216` dla MAC-only, `/272` dla MAC/IP IPv4, `/88` dla IMET IPv4, `/224` dla Type 5 IPv4), a zapytania szczegółowe pokazują `Label: 10010/50001` lub `Label: 50001` oraz `GW IP: 0.0.0.0`.',
      comparisonTable: {
        title: 'Układ bajt po bajcie EVPN NLRI w Route Types 1–5 (IPv4)',
        headers: ['Typ trasy', 'RD (8B)', 'ESI (10B)', 'Eth Tag (4B)', 'Pola MAC / IP', 'Pole Label / Tunnel'],
        rows: [
          ['Type 1 (per-ESI)', 'Tak', 'Niezerowy ESI', '0xFFFFFFFF', 'Brak', 'Label=0 (ESI Label w ExtComm 0x0601)'],
          ['Type 1 (per-EVI)', 'Tak', 'Niezerowy ESI', '0 (lub VLAN)', 'Brak', 'Label1 = L2VNI (3B)'],
          ['Type 2 (MAC-only)', 'Tak', '0 lub ESI', '0 (lub VLAN)', 'MAC Len=48 + MAC (6B) + IP Len=0', 'Label1 = L2VNI (3B)'],
          ['Type 2 (MAC/IP v4)', 'Tak', '0 lub ESI', '0 (lub VLAN)', 'MAC (6B) + IP Len=32 + IPv4 (4B)', 'Label1=L2VNI (3B) + Label2=L3VNI (3B)'],
          ['Type 3 (IMET v4)', 'Tak', 'Pominięte', '0 (lub VLAN)', 'IP Len=32 + Originating VTEP IP (4B)', 'PMSI Attr 22 (Tunnel Id + L2VNI)'],
          ['Type 4 (ES v4)', 'Tak', 'Niezerowy ESI', 'Pominięte', 'IP Len=32 + Originating VTEP IP (4B)', 'Brak (ES-Import RT w ExtComm 0x0602)'],
          ['Type 5 (Prefix v4)', 'Tak', '0 (lub ESI)', '0 (lub VLAN)', 'Prefix Len + IPv4 (4B) + GW IP (4B)', 'Label = L3VNI (3B)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier widzi `[2]:[0]:[0]:[48]:[0050.5689.1101]:[0]:[0.0.0.0]/216` i podejrzewa wyciek trasy domyślnej `0.0.0.0` do Layer 2',
          causes: [
            'Błędny odczyt notacji NX-OS Type 2 MAC-only, gdzie `[0]:[0.0.0.0]` oznacza `IP Address Length = 0` i pusty wypełniacz IP.',
            'Pomylenie składni Type 2 MAC-only z Type 5 `[5]:[0]:[0]:[0]:[0.0.0.0]/224` (prawdziwą trasą domyślną IPv4).'
          ],
          resolution: [
            'Sprawdź początkowy nawias typu trasy `[2]` vs `[5]` oraz długość prefiksu `/216` vs `/224`.',
            'Wyjaśnij, że `[2]:...:[0]:[0.0.0.0]/216` jest całkowicie prawidłową trasą L2 MAC-only bez żadnych danych IP.'
          ]
        },
        {
          symptom: 'Dwaj partnerzy vPC nie rozgłaszają osobnych ścieżek do Spine RR, powodując ukrywanie ścieżek BGP przy identycznych ręcznych RD',
          causes: [
            'Operator ręcznie skonfigurował identyczne `rd 65100:10010` na Leaf-1 i Leaf-2 zamiast `rd auto` lub unikalnych RD `<RouterID>:<VNI>`.',
            'Spine RR odbija tylko jedną najlepszą ścieżkę, ponieważ identyczne RD + NLRI zlewają się w jeden prefiks BGP.'
          ],
          resolution: [
            'Przywróć `rd auto` na wszystkich Leaf (używa unikalnego BGP Router-ID każdego przełącznika) lub ustaw unikalne RD `<Loopback0-IP>:<ID>`.',
            'Sprawdź w `show bgp l2vpn evpn` na Spine RR, czy widnieją dwa osobne bloki `Route Distinguisher:`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co oznaczają dwa tokeny `[0]` w zapisie `[2]:[0]:[0]:[48]:[0050.5689.1101]:[32]:[10.10.10.50]/272`?',
          a: 'B1-B2: Pierwsze `[0]` to zerowy Ethernet Segment Identifier (ESI), a drugie `[0]` to Ethernet Tag ID 0. Szczegóły Senior: W NX-OS VLAN-based EVPN bez ESI multi-homing (porty pojedyncze lub vPC Anycast VTEP) ESI składa się z samych zer (`[0]`), a Ethernet Tag ID wynosi `0` (`[0]`), po czym następują `[48]` (długość MAC), 6-bajtowy MAC, `[32]` (długość IPv4) i adres IPv4 hosta.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego prefiks Route Type 5 `[5]:[0]:[0]:[8]:[10.0.0.0]/224` ma dokładnie taką samą długość EVPN `/224` jak `[5]:[0]:[0]:[29]:[192.0.2.8]/224`?',
          a: 'B1-B2: Ponieważ RFC 9136 Route Type 5 używa pól o stałym rozmiarze 4 bajtów dla prefiksu IPv4 i GW IP niezależnie od maski podsieci. Szczegóły Senior: W przeciwieństwie do IPv4 Unicast NLRI, Type 5 IPv4 NLRI zawsze przydziela 4 oktety na IP Prefix i 4 oktety na GW IP (wypełniając nieużywane bity zerami), dając stałą długość 28 bajtów (`/224`) dla wszystkich masek `/0`–`/32`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Cisco NX-OS wymaga unikalnych Route Distinguisher (`rd auto`) na każdym VTEP nawet w parze vPC Anycast VTEP?',
          a: 'B1-B2: Unikalne RD zapobiegają ukryciu ogłoszenia jednego Leaf za ścieżką drugiego na Spine Route Reflector. Szczegóły Senior: Nawet gdy vPC Peer-1 i Peer-2 współdzielą ten sam Anycast VTEP Next-Hop, potrzebują różnych RD (`<Peer1-RID>:<id>` vs `<Peer2-RID>:<id>`), aby Spine RR traktował je jako osobne NLRI i odbijał oba — zachowując szybkość zbieżności i przejrzystość diagnostyki.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak RFC 8365 koduje 24-bitowy VXLAN VNI w 3-bajtowym polu EVPN MPLS Label?',
          a: 'B1-B2: Dla enkapsulacji VXLAN 24-bitowy VNI wpisuje się bezpośrednio w 3-oktetowe pole etykiety bez 4-bitowego przesunięcia MPLS. Szczegóły Senior: Klasyczny MPLS umieszcza 20-bitową etykietę w starszych 20 bitach (`value << 4`). Sekcja 5.1 RFC 8365 określa, że gdy BGP Encapsulation Extended Community (`0x030c`) wskazuje VXLAN (`Tunnel Type = 8`), 3-oktetowe pola Label1/Label2 kodują surowy 24-bitowy VNI bezpośrednio (`0x00271A` = VNI `10010`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie surowych ciągów prefiksów EVPN bez podglądu szczegółów',
        objectives: [
          'Parsować każde pole w nawiasach w prefiksach `[1]`, `[2]`, `[3]`, `[4]` i `[5]` od pierwszego rzutu oka',
          'Rozpoznawać typ usługi (VLAN-based vs VLAN-aware), IPv4 vs IPv6 oraz MAC-only vs MAC/IP wyłącznie po długości bitowej'
        ],
        steps: [
          'Zdekoduj `[2]:[0]:[0]:[48]:[0050.5689.2202]:[128]:[2001:db8:10::50]/368`: określ Route Type, ESI, Eth Tag, MAC, adres IPv6 i potwierdź długość `/368` (`272 + 96` dodatkowych bitów IPv6).',
          'Zdekoduj `[5]:[0]:[0]:[24]:[198.51.100.0]/224`: wyjaśnij, dlaczego prefiks ma zawsze `/224` zarówno dla maski `/24`, jak i `/8`.',
          'Sprawdź, dlaczego `rd auto` zapobiega ukrywaniu ścieżek na Spine Route Reflectors.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. evpn5d2b-rt-mac-mobility-sticky
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-mac-mobility-sticky',
    {
      title: 'MAC Mobility Extended Community (`0x0600`): прапорець Sticky (`S`), арбітраж послідовності та заморожування дублікатів',
      designBrief:
        'Проаналізуйте арбітраж MAC Mobility за RFC 7432 — приріст номера послідовності під час живої міграції VM, захист Static/Sticky (`S=1`) та пороги блокування дубльованих MAC у NX-OS під час L2-петель.',
      overview:
        'Коли віртуальна машина мігрує в реальному часі (**vMotion**) із Leaf-1 на Leaf-2, Leaf-1 може ще короткий час тримати старий запис ARP/MAC, тоді як Leaf-2 миттєво вивчає переміщений MAC. Без детермінованого арбітражу віддалені VTEP могли б коливатися між Leaf-1 і Leaf-2 або віддавати перевагу старому шляху за BGP MED/Router-ID. **MAC Mobility Extended Community (`Type 0x06, Sub-Type 0x00`)** за RFC 7432 розвʼязує як **чисту мобільність VM**, так і **виявлення циклічних дубльованих MAC** за допомогою двох полів: **1-бітного прапорця Sticky (`S`)** і **32-бітного Sequence Number** (`seq`).',
      keyConcepts: [
        {
          term: 'Дротова структура Extended Community `0x0600`',
          detail: '8-байтна EVPN Extended Community: `Type=0x06 | Sub-Type=0x00 | Flags (1B, біт 0 = Sticky S) | Reserved (1B) | Sequence Number (4B ціле без знаку)`. Початкове локальне вивчення MAC опускає `0x0600` (неявно `seq = 0`, `S = 0`). Коли Leaf-2 вивчає MAC, уже відомий віддалено з `seq = N`, Leaf-2 генерує Type 2 із **`seq = N + 1`**.'
        },
        {
          term: 'Правило арбітражу послідовності (вищий Seq перемагає до BGP Best-Path)',
          detail: 'В EVPN **вищий Sequence Number переважає над стандартними атрибутами BGP** (Local-Pref, AS-Path, Router-ID). Коли Leaf-3 отримує Type 2 від Leaf-2 із `seq = 1` поруч із застарілим `seq = 0` від Leaf-1, Leaf-3 негайно перемикає пересилання на Leaf-2, а Leaf-1 відкликає свій `seq = 0`.'
        },
        {
          term: 'Прапорець Sticky (`S = 1`) і захист від дублікатів Duplicate-MAC Freeze',
          detail: 'Статично налаштовані MAC (`mac-address-table static` або статичні привʼязки port-security) анонсуються з **`S = 1` (Sticky)**, забороняючи динамічним вивченням перебивати цей MAC. Натомість якщо динамічний MAC швидко стрибає між двома Leaf (типовий поріг NX-OS: **5 переміщень за 180 секунд**), NX-OS позначає **Duplicate MAC**, заморожує його локально, блокує анонс у BGP і пише `%L2RIB-2-L2RIB_DUPLICATE_MAC`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виявлення дублікатів проти легітимного швидкого vMotion',
          detail: 'У NX-OS 10.4(x) типові параметри виявлення дублікатів (5 переміщень за 180 с, авто-відновлення або ручне `clear l2route evpn mac ...`) захищають фабрику від петель L2 або некоректного Active-Active NIC teaming без LACP.'
        },
        {
          title: 'Ризик надмірного зростання Sequence на партнерах vPC',
          detail: 'У парі vPC Anycast VTEP Peer-1 і Peer-2 синхронізують MAC через Peer-Link CFS та анонсують спільний Anycast VIP (`10.255.254.1`) з однаковими номерами послідовності, тому звичайне хешування port-channel між учасниками vPC **не** збільшує лічильник EVPN mobility.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не налаштовуйте Active-Active NIC bonding без LACP через два окремі не-vPC Leaf з однаковим вихідним MAC і ніколи не вимикайте виявлення дублікатів глобально без усунення петлі L2 — нескінченні шторми `seq` можуть перевантажити control plane BGP на всіх Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-mac-mob` перед налаштуванням таймерів `l2route`/`evpn` або статичних sticky MAC. У разі заморожування робочого хоста чи конфліктів sticky видаліть запис або виконайте `rollback running-config checkpoint pre-mac-mob`, а потім очистьте заморожений запис.'
        }
      ],
      cliTitles: [
        'Інспекція Sequence Numbers, прапорця Sticky та стану Duplicate-MAC у NX-OS 10.4(x) (Simulated evidence)',
        'Налаштування порогу Duplicate-MAC та очищення заморожених MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): після чистого VM vMotion із Leaf-1 на Leaf-2 команда `show bgp l2vpn evpn 0050.5689.1101` показує `EVPN Mobility:Seq:1` від Leaf-2, Leaf-1 відкликає свій шлях `Seq:0`, а `show l2route evpn mac evi 10` не має жодних прапорців `Dup`.',
      comparisonTable: {
        title: 'Сценарії MAC Mobility (`0x0600`) та поведінка Control Plane',
        headers: ['Сценарій', 'Значення Seq / Sticky (`S`)', 'Результат у BGP та L2RIB', 'Першопричина / дія'],
        rows: [
          ['Початкове вивчення MAC', 'Без `0x0600` (неявно `Seq:0, S:0`)', 'Штатна інсталяція Type 2', 'Нормальний базовий стан'],
          ['Чистий VM vMotion (Leaf-1 -> Leaf-2)', 'Leaf-2 анонсує `Seq:1, S:0`', 'Віддалені Leaf перемикаються на Leaf-2; Leaf-1 відкликає `Seq:0`', 'Очікувана конвергенція мобільності'],
          ['Static / Sticky MAC (`S=1`)', 'Додано `S:1` (`Sticky`)', 'Динамічні вивчення з вищим `Seq` не можуть перехопити MAC', 'Захист статичних шлюзів / appliance'],
          ['Петля L2 / флап NIC (5 рухів / 180 с)', 'Швидкий ріст `Seq` -> Заморожування', 'MAC позначено `Dup` у L2RIB; оновлення BGP придушено', 'Ізолюйте петлю L2 / виправте LACP перед очищенням']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост втрачає звʼязок після міграції або флапу між двома стійками; `show l2route evpn mac all` позначає MAC як `Duplicate`',
          causes: [
            'Серверний NIC team налаштований як Active-Active без LACP на два незалежні не-vPC Leaf або у VLAN 10 існує фізична L2-петля.',
            'MAC перемістився >= 5 разів за 180 секунд, запустивши заморожування Duplicate-MAC в NX-OS.'
          ],
          resolution: [
            'Перевірте `show system internal l2rib event-history dup-mac` і syslog `%L2RIB-2-L2RIB_DUPLICATE_MAC`, щоб знайти два конфліктні порти/VTEP.',
            'Спершу усуньте петлю L2 або налаштуйте LACP, потім дочекайтесь авто-відновлення або очистьте (`show l2route evpn mac evi 10 duplicate`).'
          ]
        },
        {
          symptom: 'VM мігрувала на Leaf-2, але віддалений Leaf-3 ще 30+ секунд шле трафік на Leaf-1',
          causes: [
            'Переміщена VM мовчала після vMotion (не надіслала GARP/RARP/трафік), тому Leaf-2 ще не вивчив MAC.',
            'На Leaf-1 лишився статичний запис Sticky (`S=1`), що блокує динамічне перевизначення від Leaf-2.'
          ],
          resolution: [
            'Перевірте `show mac address-table address <mac> vlan 10` на Leaf-2 і перевірте Leaf-1 на наявність статичного запису (`S=1`).',
            'Ініціюйте GARP з гіпервізора VM або видаліть застарілу статичну привʼязку MAC на Leaf-1.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як EVPN MAC Mobility Extended Community (`0x0600`) не дає застарілим маршрутам перемогти нове розташування переміщеної VM?',
          a: 'B1-B2: Новий Leaf збільшує Sequence Number у MAC Mobility, а EVPN завжди надає перевагу найвищому Sequence Number незалежно від інших метрик BGP. Деталі Senior: Коли Leaf-2 вивчає MAC, уже відомий від Leaf-1 із `Seq:0`, Leaf-2 додає `0x0600` із `Seq:1`. Віддалені Leaf оцінюють Sequence Number перед Local-Pref, AS-Path чи Router-ID, миттєво перемикаючись на Leaf-2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що забезпечує прапорець Sticky (`S=1`) у Extended Community `0x0600`?',
          a: 'B1-B2: Він позначає MAC як статично закріплений за Leaf, щоб динамічні вивчення в іншому місці не могли його перемістити. Деталі Senior: `S=1` повідомляє приймаючим VTEP, що MAC є адміністративно закріпленим (напр., статичний шлюз чи захищений порт). Будь-яке динамічне вивчення Type 2 з іншого Leaf при `S=0` — навіть із вищим номером послідовності — відхиляється.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається в Cisco NX-OS, коли MAC перевищує поріг виявлення дублікатів (`5 рухів за 180 секунд`)?',
          a: 'B1-B2: NX-OS заморожує MAC локально, припиняє публікувати нові оновлення мобільності в BGP і записує тривогу про дублікат MAC. Деталі Senior: Заморожування захищає Spine RR від нескінченного шторму оновлень послідовності внаслідок L2-петлі. L2RIB позначає MAC як `Duplicate`, блокує оновлення BGP і потребує усунення петлі плюс таймера відновлення або ручного очищення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому звичайне балансування port-channel vPC між двома vPC Nexus Leaf НЕ спричиняє приросту послідовності MAC Mobility?',
          a: 'B1-B2: Обидва партнери vPC ділять стан MAC через Peer-Link і анонсують однаковий Anycast VTEP Next-Hop замість конкуренції як окремі VTEP. Деталі Senior: Коли пакети сервера хешуються поперемінно на Peer-1 і Peer-2, CFS через Peer-Link синхронізує MAC як одне логічне вивчення vPC port-channel зі спільним Sequence Number і Anycast VIP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження приросту Sequence Number та заморожування Duplicate-MAC',
        objectives: [
          'Спостерігати зростання `EVPN Mobility:Seq:N` під час модельованих переміщень VM',
          'Викликати та безпечно зняти стан замороженого дубльованого MAC у L2RIB'
        ],
        steps: [
          'Вивчіть `0050.5689.1101` на Leaf-1 (`Seq:0`) і перемістіть один раз на Leaf-2 (`Seq:1`): перевірте відкликання старого шляху Leaf-1.',
          'Перемістіть MAC туди й назад 5+ разів за 60 секунд між Leaf-1 і Leaf-2.',
          'Перевірте позначку `Duplicate` у `show l2route evpn mac evi 10`, перегляньте `event-history dup-mac`, зупиніть флап і підтвердьте відновлення.'
        ]
      }
    },
    {
      title: 'MAC Mobility Extended Community (`0x0600`): flaga Sticky (`S`), arbitraż sekwencji i zamrażanie duplikatów',
      designBrief:
        'Przeanalizuj arbitraż MAC Mobility z RFC 7432 — inkrementację numeru sekwencyjnego podczas migracji VM na żywo, ochronę Static/Sticky (`S=1`) oraz progi zamrażania duplikatów MAC w NX-OS podczas pętli L2.',
      overview:
        'Gdy maszyna wirtualna migruje na żywo (**vMotion**) z Leaf-1 na Leaf-2, Leaf-1 może jeszcze przez chwilę utrzymywać stary wpis ARP/MAC, podczas gdy Leaf-2 natychmiast uczy się przeniesionego adresu MAC. Bez deterministycznego arbitrażu zdalne VTEP mogłyby oscylować między Leaf-1 i Leaf-2 lub preferować starszą ścieżkę przez BGP MED/Router-ID. **MAC Mobility Extended Community (`Type 0x06, Sub-Type 0x00`)** z RFC 7432 rozwiązuje zarówno **czystą mobilność VM**, jak i **wykrywanie pętlowych duplikatów MAC** przy użyciu dwóch pól: **1-bitowej flagi Sticky (`S`)** i **32-bitowego Sequence Number** (`seq`).',
      keyConcepts: [
        {
          term: 'Struktura przewodowa Extended Community `0x0600`',
          detail: '8-bajtowa EVPN Extended Community: `Type=0x06 | Sub-Type=0x00 | Flags (1B, bit 0 = Sticky S) | Reserved (1B) | Sequence Number (4B bez znaku)`. Pierwsze lokalne nauczenie MAC pomija `0x0600` (domyślnie `seq = 0`, `S = 0`). Gdy Leaf-2 uczy się MAC już znanego zdalnie z `seq = N`, Leaf-2 wysyła Type 2 z **`seq = N + 1`**.'
        },
        {
          term: 'Reguła arbitrażu sekwencji (wyższy Seq wygrywa przed BGP Best-Path)',
          detail: 'W EVPN **wyższy Sequence Number ma pierwszeństwo przed standardowymi atrybutami BGP** (Local-Pref, AS-Path, Router-ID). Gdy Leaf-3 otrzyma Type 2 od Leaf-2 z `seq = 1` obok starego `seq = 0` od Leaf-1, Leaf-3 natychmiast przełącza przekazywanie na Leaf-2, a Leaf-1 wycofuje swoje `seq = 0`.'
        },
        {
          term: 'Flaga Sticky (`S = 1`) oraz ochrona Duplicate-MAC Freeze',
          detail: 'Statycznie skonfigurowane MAC (`mac-address-table static` lub statyczne powiązania port-security) rozgłaszają **`S = 1` (Sticky)**, zabraniając dynamicznym naukom przejęcia tego MAC. Natomiast jeśli dynamiczny MAC szybko skacze między dwoma Leaf (domyślny próg NX-OS: **5 przeniesień w 180 sekund**), NX-OS oznacza **Duplicate MAC**, zamraża go lokalnie, blokuje rozgłaszanie w BGP i loguje `%L2RIB-2-L2RIB_DUPLICATE_MAC`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wykrywanie duplikatów vs legalny szybki vMotion',
          detail: 'W NX-OS 10.4(x) domyślne progi wykrywania duplikatów (5 ruchów w 180 s, auto-recovery lub ręczne `clear l2route evpn mac ...`) chronią fabrykę przed pętlami L2 lub błędnym Active-Active NIC teaming bez LACP.'
        },
        {
          title: 'Ryzyko nadmiernego wzrostu Sequence na partnerach vPC',
          detail: 'W parze vPC Anycast VTEP Peer-1 i Peer-2 synchronizują MAC przez Peer-Link CFS i rozgłaszają ten sam Anycast VIP (`10.255.254.1`) ze zgodnymi numerami sekwencyjnymi, więc zwykłe haszowanie port-channel między partnerami vPC **nie** podbija licznika EVPN mobility.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie konfiguruj Active-Active NIC bonding bez LACP na dwóch osobnych nie-vPC Leaf z tym samym źródłowym MAC i nigdy nie wyłączaj wykrywania duplikatów globalnie bez usunięcia pętli L2 — nieograniczone burze `seq` mogą nasycić płaszczyznę sterowania BGP na wszystkich Leaf.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-mac-mob` przed dostrajaniem timerów `l2route`/`evpn` lub dodawaniem statycznych sticky MAC. Jeśli działający host zostanie zamrożony lub wystąpi konflikt sticky, usuń wpis lub wykonaj `rollback running-config checkpoint pre-mac-mob`, a następnie wyczyść zamrożony wpis.'
        }
      ],
      cliTitles: [
        'Inspekcja Sequence Numbers, flagi Sticky i stanu Duplicate-MAC w NX-OS 10.4(x) (Simulated evidence)',
        'Dostrajanie progu Duplicate-MAC i czyszczenie zamrożonych MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): po czystym VM vMotion z Leaf-1 na Leaf-2 `show bgp l2vpn evpn 0050.5689.1101` wyświetla `EVPN Mobility:Seq:1` od Leaf-2, Leaf-1 wycofuje ścieżkę `Seq:0`, a `show l2route evpn mac evi 10` nie wykazuje flag `Dup`.',
      comparisonTable: {
        title: 'Scenariusze MAC Mobility (`0x0600`) i zachowanie płaszczyzny sterowania',
        headers: ['Scenariusz', 'Wartości Seq / Sticky (`S`)', 'Rezultat w BGP i L2RIB', 'Przyczyna źródłowa / działanie'],
        rows: [
          ['Początkowa nauka MAC', 'Brak `0x0600` (domyślnie `Seq:0, S:0`)', 'Normalna instalacja Type 2', 'Zdrowy stan bazowy'],
          ['Czysty VM vMotion (Leaf-1 -> Leaf-2)', 'Leaf-2 ogłasza `Seq:1, S:0`', 'Zdalne Leaf przełączają się na Leaf-2; Leaf-1 wycofuje `Seq:0`', 'Oczekiwana zbieżność mobilności'],
          ['Static / Sticky MAC (`S=1`)', 'Dołączone `S:1` (`Sticky`)', 'Dynamiczne nauki z wyższym `Seq` nie przejmują MAC', 'Ochrona statycznych bram / urządzeń'],
          ['Pętla L2 / flap NIC (5 ruchów / 180 s)', 'Szybki wzrost `Seq` -> Zamrożenie', 'MAC oznaczony `Dup` w L2RIB; aktualizacja BGP wstrzymana', 'Usuń pętlę L2 / napraw LACP przed czyszczeniem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host traci łączność po migracji lub flapowaniu między dwiema szafami; `show l2route evpn mac all` oznacza MAC jako `Duplicate`',
          causes: [
            'Zespół NIC serwera jest skonfigurowany jako Active-Active bez LACP do dwóch niezależnych nie-vPC Leaf lub w VLAN 10 istnieje fizyczna pętla L2.',
            'MAC przeniósł się >= 5 razy w ciągu 180 sekund, wyzwalając zamrożenie Duplicate-MAC w NX-OS.'
          ],
          resolution: [
            'Sprawdź `show system internal l2rib event-history dup-mac` i syslog `%L2RIB-2-L2RIB_DUPLICATE_MAC`, aby wskazać dwa kolidujące porty/VTEP.',
            'Najpierw usuń pętlę L2 lub popraw port-channel LACP, następnie poczekaj na auto-recovery lub wyczyść wpis (`show l2route evpn mac evi 10 duplicate`).'
          ]
        },
        {
          symptom: 'VM wykonała vMotion na Leaf-2, ale zdalny Leaf-3 przez 30+ sekund wysyła ruch na Leaf-1',
          causes: [
            'Przeniesiona VM milczała po vMotion (nie wysłała GARP/RARP/ruchu), więc Leaf-2 jeszcze nie nauczył się MAC.',
            'Leaf-1 utrzymuje statyczny wpis Sticky (`S=1`), blokujący dynamiczne nadpisanie z Leaf-2.'
          ],
          resolution: [
            'Sprawdź `show mac address-table address <mac> vlan 10` na Leaf-2 oraz czy Leaf-1 nie ma przestarzałego wpisu statycznego (`S=1`).',
            'Wyzwól GARP z hypervisora VM lub usuń nieaktualne statyczne przypisanie MAC na Leaf-1.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób EVPN MAC Mobility Extended Community (`0x0600`) zapobiega wygrywaniu przestarzałych tras z nową lokalizacją przeniesionej VM?',
          a: 'B1-B2: Nowy Leaf zwiększa Sequence Number w MAC Mobility, a EVPN zawsze wybiera najwyższy Sequence Number niezależnie od innych metryk BGP. Szczegóły Senior: Gdy Leaf-2 uczy się MAC już znanego z Leaf-1 przy `Seq:0`, Leaf-2 dołącza `0x0600` z `Seq:1`. Zdalne Leaf oceniają Sequence Number przed Local-Pref, AS-Path i Router-ID, natychmiast kierując ruch do Leaf-2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Do czego służy flaga Sticky (`S=1`) w Extended Community `0x0600`?',
          a: 'B1-B2: Oznacza MAC jako statycznie przypięty do danego Leaf, aby dynamiczne nauki w innym miejscu nie mogły go przenieść. Szczegóły Senior: Ustawienie `S=1` informuje odbierające VTEP, że MAC jest administracyjnie przypięty (np. statyczna brama lub port-security). Każda dynamiczna nauka Type 2 z innego Leaf przy `S=0` — nawet z wyższym numerem sekwencji — zostaje odrzucona.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się w Cisco NX-OS, gdy MAC wyzwoli wykrywanie duplikatów (`5 ruchów w 180 sekund`)?',
          a: 'B1-B2: NX-OS zamraża MAC lokalnie, przestaje rozgłaszać aktualizacje mobilności w BGP i loguje alarm duplikatu MAC. Szczegóły Senior: Zamrożenie chroni Spine RR przed nieskończoną burzą numerów sekwencyjnych wywołaną pętlą L2. L2RIB oznacza MAC jako `Duplicate`, blokuje publikację w BGP i wymaga usunięcia pętli oraz wygaśnięcia timera lub ręcznego wyczyszczenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zwykłe równoważenie ruchu port-channel vPC między dwoma przełącznikami vPC Nexus Leaf NIE powoduje wzrostu numeru sekwencji MAC Mobility?',
          a: 'B1-B2: Obaj partnerzy vPC współdzielą stan MAC przez Peer-Link i rozgłaszają ten sam Anycast VTEP Next-Hop zamiast rywalizować jako osobne VTEP. Szczegóły Senior: Gdy pakiety serwera haszują naprzemiennie na Peer-1 i Peer-2, CFS przez Peer-Link synchronizuje MAC jako jedną logiczną naukę vPC port-channel ze wspólnym Sequence Number i Anycast VIP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie wzrostu Sequence Number i zamrożenia Duplicate-MAC',
        objectives: [
          'Zaobserwować wzrost `EVPN Mobility:Seq:N` podczas symulowanych przeniesień VM',
          'Wyzwolić i bezpiecznie odblokować zamrożony duplikat MAC w L2RIB'
        ],
        steps: [
          'Naucz `0050.5689.1101` na Leaf-1 (`Seq:0`) i przenieś raz na Leaf-2 (`Seq:1`): zweryfikuj wycofanie starej ścieżki z Leaf-1.',
          'Przełączaj MAC tam i z powrotem ponad 5 razy w ciągu 60 sekund między Leaf-1 i Leaf-2.',
          'Sprawdź oznaczenie `Duplicate` w `show l2route evpn mac evi 10`, przejrzyj `event-history dup-mac`, zatrzymaj flapowanie i zweryfikuj odblokowanie.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. evpn5d2b-rt-rmac-encap-communities
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-rmac-encap-communities',
    {
      title: 'Спільноти Router MAC (`0x0603`) і VXLAN Encapsulation (`0x030c`): System RMAC проти vPC Virtual RMAC',
      designBrief:
        'Розгляньте, як Router MAC (0x0603) керує перезаписом внутрішнього Ethernet у Symmetric IRB L3VNI, чому VXLAN Encapsulation (0x030c, Type 8) є обовʼязковою і коли NX-OS використовує System RMAC проти vPC Virtual RMAC.',
      overview:
        'Кожен маршрут EVPN, який будує тунель Layer 3 VXLAN (**Type 2 MAC/IP** через L3VNI та **Type 5 IP Prefix**) або вказує інкапсуляцію VXLAN, спирається на дві BGP Extended Communities з **RFC 8365 / RFC 9012**: **BGP Encapsulation (`0x030c`, Tunnel Type = 8 для VXLAN)** та **EVPN Router’s MAC (`0x0603`)**. У топологіях Cisco NX-OS vPC тонка апаратна відмінність розділяє **System RMAC** (унікальний для кожного фізичного шасі Nexus) і **vPC Virtual RMAC** (спільний для vPC Peer-1 та Peer-2 при `advertise virtual-rmac` на `nve1`) — це безпосередньо визначає, чи працюватиме декапсуляція Symmetric IRB на обох партнерах vPC.',
      keyConcepts: [
        {
          term: 'VXLAN Encapsulation Extended Community (`0x030c`, Tunnel Type = 8)',
          detail: 'Opaque Extended Community `Type=0x03, Sub-Type=0x0c`, що несе **Tunnel Type = 8 (VXLAN)**. Якщо вхідна route-map обрізає розширені спільноти (або відсутнє `send-community extended`), NX-OS не може запрограмувати апаратну суміжність VXLAN NVE для маршруту.'
        },
        {
          term: 'Router’s MAC Extended Community (`0x0603`) у пересиланні L3VNI',
          detail: 'EVPN Extended Community `Type=0x06, Sub-Type=0x03` вбудовує 6-байтну MAC-адресу в BGP UPDATE. Коли вхідний Leaf-3 маршрутизує пакет через `L3VNI 50001` на вихідний Leaf-1, Leaf-3 встановлює `Inner SMAC = Leaf-3 RMAC` і **`Inner DMAC = Leaf-1 RMAC (із 0x0603)`**, щоб ASIC Leaf-1 упізнав пакет як адресований своєму L3VNI SVI (`Vlan999`) і виконав пошук у VRF.'
        },
        {
          term: 'System RMAC проти vPC Virtual RMAC (`advertise virtual-rmac`)',
          detail: 'Одиночний Leaf анонсує свій System RMAC шасі разом із PIP VTEP. У **vPC Anycast VTEP** обидва партнери ділять Anycast VIP (`10.255.254.1`), тож ECMP може доставити пакет L3VNI на **будь-якого** з двох партнерів. Із **`advertise virtual-rmac`** на `interface nve1` обидва партнери анонсують і програмують **ідентичний Virtual RMAC** (`0200.<vip-hex>`), тому будь-хто з них декодує й маршрутизує пакет напряму!'
        }
      ],
      architectureDetails: [
        {
          title: 'Роздільна поведінка Virtual RMAC + `advertise-pip`',
          detail: 'Коли на vPC Border Leaf увімкнені і `advertise virtual-rmac` (під `interface nve1`), і `advertise-pip` (під `router bgp -> address-family l2vpn evpn`): **Type 2 MAC/IP** використовує `Anycast VIP + Virtual RMAC`, а **Type 5** використовує `Primary IP (PIP) + System RMAC`. Перевірка `0x0603` одразу показує тип шляху!'
        },
        {
          title: 'Асиметричне відкидання RMAC у vPC без Virtual RMAC',
          detail: 'Якщо партнер vPC анонсує Anycast VIP зі своїм **System RMAC** замість Virtual RMAC (або `advertise virtual-rmac` увімкнено лише на Peer-1), пакет до Anycast VIP із System RMAC Peer-1, що потрапить через Spine ECMP на Peer-2, прибуде туди з чужим внутрішнім DMAC — спричиняючи тихе відкидання або флуд через Peer-Link.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `advertise virtual-rmac` лише на одному учаснику пари vPC і не застосовуйте в `route-map` команду `set extcommunity` без ключового слова `additive` — перезапис знищує `0x0603` (RMAC) і `0x030c` (VXLAN Encap), миттєво ламаючи весь L3VNI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-rmac-policy` перед зміною `advertise virtual-rmac`, `advertise-pip` чи route-map для extended communities. Якщо трафік L3VNI зникає після правки політики, виконайте `rollback running-config checkpoint pre-rmac-policy`.'
        }
      ],
      cliTitles: [
        'Перевірка vPC Virtual RMAC та `advertise-pip` у NX-OS 10.4(x) (Simulated evidence)',
        'Інспекція `0x0603` Router MAC та `0x030c` Encap=VXLAN у деталях BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` показує і `Router-Mac` (System), і `Virtual Router-Mac` (`0200.0aff.fe01`, похідний від `10.255.254.1`), `show bgp l2vpn evpn` виводить `ENCAP:8` та `Router MAC:0200.0aff.fe01` на маршрутах Type 2 MAC/IP, а `show l2route evpn rmac all` підтверджує програмування віддалених RMAC.',
      comparisonTable: {
        title: 'System RMAC проти vPC Virtual RMAC на Cisco Nexus 9000',
        headers: ['Атрибут', 'System RMAC', 'vPC Virtual RMAC (`advertise virtual-rmac`)'],
        rows: [
          ['Область дії', 'Унікальний для фізичного шасі', 'Спільний ідентичний на vPC Peer-1 і Peer-2'],
          ['Типове значення MAC', 'MAC шасі (напр. `5000.0001.0007`)', 'Похідний від Anycast VIP (напр. `0200.0aff.fe01`)'],
          ['Парний Next-Hop IP', 'Primary IP (PIP)', 'Вторинний Anycast VIP (`10.255.254.1`)'],
          ['Ким використовується (з `advertise-pip`)', 'Route Type 5 (зовнішні/підмережні префікси Border)', 'Route Type 2 MAC/IP (двопідключені vPC-хости)'],
          ['Ризик неправильної конфігурації', 'Норма для одиночних; ламає vPC у парі з VIP', 'Асиметричні втрати ECMP, якщо є лише на 1 партнері']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пінг Symmetric IRB до двопідключеного vPC-сервера має ~50% втрат, тоді як внутрішньо-VLAN L2-пінг працює на 100%',
          causes: [
            '`advertise virtual-rmac` увімкнено на vPC Peer-1, але пропущено на vPC Peer-2 (або відсутній на обох за наявності Anycast VIP).',
            'Половина потоків underlay ECMP потрапляє на Peer-2 із RMAC Peer-1 у внутрішньому DMAC, і Peer-2 відкидає кадри.'
          ],
          resolution: [
            'Перевірте `show nve interface nve 1 detail` на **обох** партнерах vPC — ідентичні `Virtual-RMac` і `Secondary IP`.',
            'Додайте `advertise virtual-rmac` під `interface nve1` на обох партнерах і перевірте оновлення `0x0603` у `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Маршрут Type 2 MAC/IP або Type 5 у `show bgp l2vpn evpn` має статус `valid, best`, але не встановлюється в `show ip route vrf <tenant>`',
          causes: [
            'Вихідна або вхідна `route-map` використала `set extcommunity ...` без `additive`, затерши `ENCAP:8 (0x030c)` або `Router MAC (0x0603)`.',
            'Вищестоячий сусід BGP не має `send-community extended`, що обрізає `0x0603` і `0x030c`.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn <prefix>` і переконайтеся, що в `Extended Community:` присутні **обидва** значення — `ENCAP:8` та `Router MAC:<mac>`.',
            'Додайте `additive` у `set extcommunity` і ввімкніть `send-community extended` на всіх EVPN-сусідах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Symmetric IRB через VXLAN L3VNI потребує Router MAC Extended Community (`0x0603`)?',
          a: 'B1-B2: Вхідний Leaf мусить знати MAC-адресу маршрутизатора вихідного Leaf, щоб вихідний Leaf упізнав внутрішній пакет і виконав L3-маршрутизацію. Деталі Senior: На відміну від L2VNI (що зберігає MAC хоста призначення), маршрутизація L3VNI вимагає від вхідного VTEP замінити внутрішній DMAC на RMAC вихідного VTEP (`0x0603`), змушуючи вихідний ASIC зняти внутрішній L2-заголовок і виконати пошук у тенантному VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що зламається, якщо BGP route-map видалить спільноту `0x030c` Encapsulation (`ENCAP:8`) або `0x0603` Router MAC?',
          a: 'B1-B2: Отримуючий Leaf не зможе побудувати суміжність VXLAN L3 і не встановить маршрут у Tenant VRF FIB. Деталі Senior: Навіть якщо RT збігається і маршрут у BGP має статус `valid, best`, NX-OS відмовляється програмувати L3VNI next-hop без типу інкапсуляції (`ENCAP:8 = VXLAN`) та RMAC цільового VTEP (`0x0603`). Завжди додавайте `additive` у `set extcommunity`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Cisco Nexus vPC Anycast VTEP потребує `advertise virtual-rmac` на `interface nve1`?',
          a: 'B1-B2: Обидва vPC Leaf ділять спільну Anycast VTEP IP, тому вони мають ділити й однаковий Virtual RMAC для обробки трафіку ECMP на кожному з партнерів. Деталі Senior: Оскільки Spine ECMP розкидає вхідні L3VNI-пакети на Peer-1 і Peer-2, Peer-2 може отримати пакет із System RMAC Peer-1. `advertise virtual-rmac` формує спільний MAC (`0200.<vip-hex>`), яким володіють обидва шасі.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли на vPC Border Leaf налаштовані й `advertise virtual-rmac`, і `advertise-pip`, як за `show bgp l2vpn evpn` визначити, чи походить маршрут із конвеєра Type 2 чи Type 5?',
          a: 'B1-B2: Маршрути Type 2 несуть спільний Anycast VIP і Virtual RMAC, тоді як маршрути Type 5 несуть індивідуальний PIP Border та System RMAC. Деталі Senior: Перегляд `Next Hop` і `Router MAC (0x0603)` показує, що Type 2 MAC/IP привʼязаний до `VIP + 0200.<vip-hex>`, а зовнішній/підмережний Type 5 — до `PIP + System RMAC`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит Extended Communities `0x0603` RMAC та `0x030c` Encap',
        objectives: [
          'Побачити, як Virtual RMAC (`0200.xxxx.xxxx`) усуває 50% втрату пакетів ECMP на vPC Anycast VTEP',
          'Протестувати й виправити випадкове затирання `0x0603`/`0x030c` через `set extcommunity`'
        ],
        steps: [
          'Увімкніть `advertise virtual-rmac` на vPC Leaf-1 і Leaf-2 із VIP `10.255.254.1` та обчисліть похідний Virtual RMAC (`0200.0aff.fe01`).',
          'Перевірте `show bgp l2vpn evpn` на Leaf-3 на наявність `ENCAP:8` і `Router MAC:0200.0aff.fe01` у Type 2 MAC/IP.',
          'Підтвердіть у `show l2route evpn rmac all` на Leaf-3 привʼязку `0200.0aff.fe01` до `10.255.254.1`.'
        ]
      }
    },
    {
      title: 'Społeczności Router MAC (`0x0603`) i VXLAN Encapsulation (`0x030c`): System RMAC vs vPC Virtual RMAC',
      designBrief:
        'Przeanalizuj, jak Router MAC (0x0603) steruje przepisywaniem wewnętrznego nagłówka Ethernet w Symmetric IRB L3VNI, dlaczego VXLAN Encapsulation (0x030c, Type 8) jest obowiązkowa oraz kiedy NX-OS używa System RMAC vs vPC Virtual RMAC.',
      overview:
        'Każda trasa EVPN budująca tunel Layer 3 VXLAN (**Type 2 MAC/IP** przez L3VNI i **Type 5 IP Prefix**) lub określająca enkapsulację VXLAN opiera się na dwóch BGP Extended Communities z **RFC 8365 / RFC 9012**: **BGP Encapsulation (`0x030c`, Tunnel Type = 8 dla VXLAN)** oraz **EVPN Router’s MAC (`0x0603`)**. W topologiach Cisco NX-OS vPC subtelna różnica sprzętowa oddziela **System RMAC** (unikalny na fizyczną obudowę Nexus) od **vPC Virtual RMAC** (współdzielonego między vPC Peer-1 i Peer-2 przy `advertise virtual-rmac` na `nve1`) — decydując bezpośrednio o tym, czy dekapsulacja Symmetric IRB zadziała poprawnie na obu partnerach vPC.',
      keyConcepts: [
        {
          term: 'VXLAN Encapsulation Extended Community (`0x030c`, Tunnel Type = 8)',
          detail: 'Opaque Extended Community `Type=0x03, Sub-Type=0x0c` przenosząca **Tunnel Type = 8 (VXLAN)**. Jeśli wejściowa route-map wytnie rozszerzone społeczności (lub brakuje `send-community extended`), NX-OS nie może zaprogramować sprzętowej przyległości VXLAN NVE dla takiej trasy.'
        },
        {
          term: 'Router’s MAC Extended Community (`0x0603`) w przekazywaniu L3VNI',
          detail: 'EVPN Extended Community `Type=0x06, Sub-Type=0x03` osadza 6-bajtowy adres MAC wewnątrz BGP UPDATE. Gdy wejściowy Leaf-3 routuje pakiet przez `L3VNI 50001` do wyjściowego Leaf-1, Leaf-3 ustawia `Inner SMAC = Leaf-3 RMAC` oraz **`Inner DMAC = Leaf-1 RMAC (z 0x0603)`**, aby układ ASIC Leaf-1 rozpoznał pakiet jako skierowany do własnego L3VNI SVI (`Vlan999`) i wykonał końcowy lookup w VRF.'
        },
        {
          term: 'System RMAC vs vPC Virtual RMAC (`advertise virtual-rmac`)',
          detail: 'Pojedynczy Leaf rozgłasza swój System RMAC obudowy wraz z PIP VTEP. W **vPC Anycast VTEP** obaj partnerzy współdzielą Anycast VIP (`10.255.254.1`), więc ECMP w underlay może dostarczyć pakiet L3VNI na **którąkolwiek** stronę pary vPC. Z **`advertise virtual-rmac`** na `interface nve1` obaj partnerzy rozgłaszają i programują w sprzęcie **identyczny Virtual RMAC** (`0200.<vip-hex>`), dzięki czemu każdy z nich dekapsuluje i routuje ramkę bezpośrednio!'
        }
      ],
      architectureDetails: [
        {
          title: 'Rozdzielone zachowanie Virtual RMAC + `advertise-pip`',
          detail: 'Gdy na vPC Border Leaf skonfigurowano zarówno `advertise virtual-rmac` (pod `interface nve1`), jak i `advertise-pip` (pod `router bgp -> address-family l2vpn evpn`): **Type 2 MAC/IP** używa `Anycast VIP + Virtual RMAC`, natomiast **Type 5** używa `Primary IP (PIP) + System RMAC`. Inspekcja `0x0603` od razu zdradza ścieżkę przekazywania!'
        },
        {
          title: 'Asymetryczne odrzucanie RMAC w vPC bez Virtual RMAC',
          detail: 'Jeśli partner vPC rozgłasza Anycast VIP ze swoim **System RMAC** zamiast Virtual RMAC (lub `advertise virtual-rmac` włączono tylko na Peer-1), pakiet wysłany na Anycast VIP z System RMAC Peer-1, który trafi przez Spine ECMP na Peer-2, dotrze tam z obcym wewnętrznym DMAC — powodując ciche odrzucenie lub zalewanie przez Peer-Link.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `advertise virtual-rmac` tylko na jednym członku pary vPC i nigdy nie używaj w `route-map` klauzuli `set extcommunity` bez słowa kluczowego `additive` — nadpisanie wycina `0x0603` (RMAC) i `0x030c` (VXLAN Encap), natychmiast zrywając cały routing L3VNI.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-rmac-policy` przed zmianą `advertise virtual-rmac`, `advertise-pip` lub route-map dla extended communities. Jeśli ruch L3VNI przestanie działać po zmianie polityki, uruchom `rollback running-config checkpoint pre-rmac-policy`.'
        }
      ],
      cliTitles: [
        'Weryfikacja vPC Virtual RMAC i `advertise-pip` w NX-OS 10.4(x) (Simulated evidence)',
        'Inspekcja `0x0603` Router MAC i `0x030c` Encap=VXLAN w szczegółach BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` wyświetla zarówno `Router-Mac` (System), jak i `Virtual Router-Mac` (`0200.0aff.fe01`, wyprowadzony z `10.255.254.1`), `show bgp l2vpn evpn` drukuje `ENCAP:8` oraz `Router MAC:0200.0aff.fe01` na trasach Type 2 MAC/IP, a `show l2route evpn rmac all` potwierdza zaprogramowanie zdalnych RMAC.',
      comparisonTable: {
        title: 'System RMAC vs vPC Virtual RMAC na Cisco Nexus 9000',
        headers: ['Atrybut', 'System RMAC', 'vPC Virtual RMAC (`advertise virtual-rmac`)'],
        rows: [
          ['Zakres', 'Unikalny na fizyczną obudowę', 'Współdzielony identycznie między vPC Peer-1 i Peer-2'],
          ['Typowa wartość MAC', 'MAC obudowy (np. `5000.0001.0007`)', 'Wyprowadzony z Anycast VIP (np. `0200.0aff.fe01`)'],
          ['Powiązany Next-Hop IP', 'Primary IP (PIP)', 'Drugorzędny Anycast VIP (`10.255.254.1`)'],
          ['Używany przez (z `advertise-pip`)', 'Route Type 5 (prefiksy zewnętrzne/podsieci Border)', 'Route Type 2 MAC/IP (podwójnie podpięte hosty vPC)'],
          ['Ryzyko przy błędzie konfiguracji', 'Brak na pojedynczych; psuje vPC w parze z VIP', 'Asymetryczne straty ECMP, jeśli włączone tylko na 1 peerze']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pingi Symmetric IRB do podwójnie podłączonego serwera vPC mają ~50% strat pakietów, podczas gdy pingi L2 wewnątrz VLAN działają w 100%',
          causes: [
            '`advertise virtual-rmac` jest włączone na vPC Peer-1, ale brakuje go na vPC Peer-2 (lub brakuje na obu przy Anycast VIP).',
            'Połowa przepływów underlay ECMP trafia na Peer-2 z RMAC Peer-1 w wewnętrznym DMAC, co Peer-2 odrzuca jako nieznany MAC.'
          ],
          resolution: [
            'Sprawdź, czy `show nve interface nve 1 detail` na **obu** partnerach vPC pokazuje identyczny `Virtual-RMac` i `Secondary IP`.',
            'Dodaj `advertise virtual-rmac` pod `interface nve1` na obu partnerach vPC i potwierdź aktualizację `0x0603` w `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Trasa Route Type 2 MAC/IP lub Type 5 widnieje w `show bgp l2vpn evpn` jako `valid, best`, lecz nie trafia do `show ip route vrf <tenant>`',
          causes: [
            'Wychodząca lub wejściowa `route-map` użyła `set extcommunity ...` bez `additive`, kasując `ENCAP:8 (0x030c)` lub `Router MAC (0x0603)`.',
            'Sąsiad BGP powyżej nie ma `send-community extended`, wycinając `0x0603` i `0x030c`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn <prefix>` i upewnij się, że w sekcji `Extended Community:` występują **oba** wpisy — `ENCAP:8` i `Router MAC:<mac>`.',
            'Dodaj `additive` do klauzul `set extcommunity` oraz włącz `send-community extended` na wszystkich sąsiadach EVPN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Symmetric IRB przez VXLAN L3VNI wymaga Router MAC Extended Community (`0x0603`)?',
          a: 'B1-B2: Wejściowy Leaf musi znać adres MAC routera wyjściowego Leaf, aby wyjściowy Leaf rozpoznał wewnętrzny pakiet i wykonał routing L3. Szczegóły Senior: W przeciwieństwie do L2VNI (gdzie zachowywany jest MAC docelowego hosta), routing L3VNI wymaga od wejściowego VTEP przepisania wewnętrznego DMAC na RMAC wyjściowego VTEP (`0x0603`), wyzwalając na wyjściowym ASIC zdjęcie wewnętrznego nagłówka L2 i lookup w VRF najemcy.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co przestaje działać, jeśli route-map BGP usunie społeczność `0x030c` Encapsulation (`ENCAP:8`) lub `0x0603` Router MAC?',
          a: 'B1-B2: Odbierający Leaf nie może zbudować przyległości VXLAN L3 i nie instaluje trasy w Tenant VRF FIB. Szczegóły Senior: Nawet jeśli Route Target pasuje i trasa ma w BGP status `valid, best`, NX-OS odmawia zaprogramowania next-hopu L3VNI bez znajomości typu enkapsulacji (`ENCAP:8 = VXLAN`) oraz RMAC docelowego VTEP (`0x0603`). Zawsze stosuj `additive` w `set extcommunity`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Cisco Nexus vPC Anycast VTEP wymaga `advertise virtual-rmac` na `interface nve1`?',
          a: 'B1-B2: Obaj partnerzy vPC współdzielą ten sam Anycast VTEP IP, więc muszą też współdzielić ten sam Virtual RMAC, aby obsłużyć ruch ECMP trafiający na dowolnego z nich. Szczegóły Senior: Ponieważ Spine ECMP rozkłada pakiety L3VNI między Peer-1 i Peer-2 dla wspólnego Anycast VIP, Peer-2 mógłby otrzymać pakiet z System RMAC Peer-1. `advertise virtual-rmac` tworzy wspólny MAC (`0200.<vip-hex>`) posiadany przez obie obudowy.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy na vPC Border Leaf skonfigurowano zarówno `advertise virtual-rmac`, jak i `advertise-pip`, jak po `show bgp l2vpn evpn` rozpoznać, czy trasa pochodzi z potoku Type 2 czy Type 5?',
          a: 'B1-B2: Trasy Type 2 przenoszą współdzielony Anycast VIP i Virtual RMAC, natomiast trasy Type 5 przenoszą indywidualny PIP Border oraz System RMAC. Szczegóły Senior: Inspekcja `Next Hop` i `Router MAC (0x0603)` pokazuje Type 2 MAC/IP zakotwiczone na `VIP + 0200.<vip-hex>`, a zewnętrzne/podsieciowe Type 5 zakotwiczone na `PIP + System RMAC`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt Extended Communities `0x0603` RMAC i `0x030c` Encap',
        objectives: [
          'Zaobserwować, jak Virtual RMAC (`0200.xxxx.xxxx`) eliminuje 50% strat pakietów ECMP na vPC Anycast VTEP',
          'Przetestować i naprawić przypadkowe nadpisanie `0x0603`/`0x030c` przez `set extcommunity`'
        ],
        steps: [
          'Włącz `advertise virtual-rmac` na vPC Leaf-1 i Leaf-2 z VIP `10.255.254.1` i oblicz wynikowy Virtual RMAC (`0200.0aff.fe01`).',
          'Sprawdź w `show bgp l2vpn evpn` na Leaf-3 obecność `ENCAP:8` oraz `Router MAC:0200.0aff.fe01` na trasach Type 2 MAC/IP.',
          'Potwierdź w `show l2route evpn rmac all` na Leaf-3 mapowanie `0200.0aff.fe01` na `10.255.254.1`.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. evpn5d2b-rt-rfc-vs-nxos-nuances
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-rfc-vs-nxos-nuances',
    {
      title: 'IETF RFC 7432/8365/9136 проти особливостей Cisco NX-OS 10.3/10.4: `evpn -> vni l2`, `vrf context` і vPC проти EVPN MH',
      designBrief:
        'Чітко розмежуйте вендоронезалежну термінологію IETF RFC (EVI, MAC-VRF, IP-VRF, ESI-LAG) і реалізацію Cisco NX-OS 10.3/10.4 (`evpn -> vni l2`, `vrf context`, vPC Anycast VTEP та `rd/rt auto`).',
      overview:
        'Інженери, які вивчають вендоронезалежні RFC з EVPN (**RFC 7432, 8365, 9136**) поруч із документацією Cisco Nexus 9000, часто плутаються в термінології та архітектурних розбіжностях. RFC оперують поняттями **MAC-VRF**, **IP-VRF**, **EVI** і **10-байтного мультипідключення ESI**, тоді як Cisco NX-OS 10.3/10.4 розділяє конфігурацію між `vlan -> vn-segment`, `evpn -> vni <L2VNI> l2` (MAC-VRF), `vrf context` (IP-VRF) та **vPC Anycast VTEP** як основним механізмом резервування. Розуміння того, де NX-OS точно слідує RFC, а де використовує пропрієтарні розширення vPC, є критичним для мультивендорного DCI.',
      keyConcepts: [
        {
          term: 'RFC MAC-VRF / EVI проти NX-OS `evpn -> vni <L2VNI> l2`',
          detail: 'RFC 7432 визначає **EVI (EVPN Instance)** / **MAC-VRF**; NX-OS за замовчуванням працює в **VLAN-based сервісі** (1 VLAN = 1 Bridge Domain = 1 L2VNI = 1 блок `evpn vni <id> l2`) з `Ethernet Tag ID = 0` — на відміну від Junos/IOS-XR, де часто використовується **VLAN-aware bundle** (`Ethernet Tag ID = VLAN ID`).'
        },
        {
          term: 'RFC ESI Multi-Homing проти Cisco vPC Anycast VTEP',
          detail: 'RFC 7432 описує **ESI-LAG (Types 1 і 4)** для Active-Active мультипідключення. Cisco NX-OS переважно впроваджує **vPC Anycast VTEP** (`feature vpc` + вторинний IP на `nve1`), замінюючи Types 1 і 4 синхронізацією Peer-Link CFS і `advertise virtual-rmac` — зберігаючи `ESI = 0` у всіх vPC Type 2.'
        },
        {
          term: 'Похідні `rd`/`rt` за RFC проти NX-OS `auto` (`32767+VLAN` та 2/4-байтні ASN)',
          detail: 'У NX-OS `rd auto` формує `<BGP-Router-ID>:<32767+VLAN>` для L2VNI та `<BGP-Router-ID>:<VRF-ID>` для L3VNI. `route-target both auto` будує `<ASN>:<VNI>` для 2-байтних ASN, а при 4-байтних ASN із VNI > 65535 потрібні явні RT, оскільки 4-байтний RFC 4360 RT має лише 2-байтне локальне поле!'
        }
      ],
      architectureDetails: [
        {
          title: 'RFC 9136 Interface-less проти стандартного NX-OS `L3VNI + ip forward`',
          detail: 'NX-OS реалізує RFC 9136 Interface-less IP-VRF-to-IP-VRF через привʼязку виділеного **L3VNI VLAN** (`vlan 999 -> vn-segment 50001`) до SVI з `vrf member <TENANT>` і `ip forward`, зʼєднаного через `vrf context -> vni 50001` і `nve1 -> member vni 50001 associate-vrf`.'
        },
        {
          title: 'Type 3 IMET проти Underlay PIM Multicast BUM',
          detail: 'Хоча RFC 7432/8365 описують Type 3 PMSI і для Ingress Replication, і для multicast-тунелів (`Tunnel Type 3/4/5`), NX-OS при виборі underlay multicast (`mcast-group`) використовує PIM/IGMP без Type 3 IMET, залишаючи Type 3 для `ingress-replication protocol bgp`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не покладайтеся на `route-target both auto` у багато-AS фабриках eBGP overlay або при 4-байтних ASN (`AS > 65535`) із VNI `> 65535`: у eBGP, де Leaf-1 (`AS 65101`) і Leaf-2 (`AS 65102`) мають різні ASN, `auto` генерує несумісні RT (`65101:10010` проти `65102:10010`), що мовчки блокує імпорт без явних RT або `rewrite-evpn-rt-asn`!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-rt-interop` перед переходом з `route-target both auto` на явні мультивендорні/eBGP RT (`route-target import/export <ASN>:<VNI>`). За збою імпорту миттєво відновіть стан через `rollback running-config checkpoint pre-rt-interop`.'
        }
      ],
      cliTitles: [
        'Явні RT для eBGP Multi-AS та мультивендорності проти `auto` у NX-OS 10.4(x) (Simulated evidence)',
        'Аудит автогенерованих значень RD/RT і режиму сервісу в NX-OS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni 10010` підтверджує `RD` у форматі `<RouterID>:32777` (для VLAN 10) та `RT` або `<ASN>:10010` (iBGP `auto`), або `65000:10010` (явний multi-AS), забезпечуючи безперебійний імпорт між вузлами eBGP і сторонніми VTEP.',
      comparisonTable: {
        title: 'Термінологія IETF EVPN RFC проти конструкцій Cisco NX-OS 10.4(x)',
        headers: ['IETF RFC 7432 / 8365 / 9136', 'Реалізація Cisco NX-OS 10.4(x)', 'Ключова особливість / інтероперабельність'],
        rows: [
          ['EVI / MAC-VRF', '`vlan <id> -> vn-segment <L2VNI>` + `evpn -> vni <L2VNI> l2`', 'NX-OS типово використовує VLAN-based (Eth Tag = 0)'],
          ['IP-VRF (Tenant L3)', '`vrf context <name>` + `vni <L3VNI>` + L3VNI SVI (`ip forward`)', 'Потребує `route-target both ... evpn` (не plain VPNv4)'],
          ['Active-Active Multi-Homing', 'ESI-LAG + Route Types 1 і 4', 'vPC Anycast VTEP (Types 1 і 4 відсутні) або `evpn esi multihoming`'],
          ['Автопризначення RT', 'Політика оператора / Type-0 або Type-2 RT', '`auto` бере локальний ASN (`<ASN>:<VNI>`) — ламається в eBGP без явного RT'],
          ['BUM PMSI Tunnel', 'Type 3 IMET для IR або Multicast PMSI', 'Type 3 для IR; underlay `mcast-group` опускає Type 3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У фабриці eBGP EVPN (окремий ASN на кожен Leaf) усі сесії BGP Established, але жоден віддалений маршрут Type 2/3/5 не імпортується',
          causes: [
            'Кожен Leaf використовує `route-target both auto` / `auto evpn`, генеруючи різні RT (`65101:10010` проти `65102:10010`), які не збігаються.',
            'На Spine eBGP route-servers відсутній `retain route-target all` або `rewrite-evpn-rt-asn`.'
          ],
          resolution: [
            'Замініть `auto` RT на спільні явні RT фабрики (`route-target import/export 65000:10010` і `65000:50001 evpn`) або налаштуйте `rewrite-evpn-rt-asn`.',
            'Переконайтеся, що Spine eBGP зберігають усі RT (`retain route-target all`).'
          ]
        },
        {
          symptom: 'Мультивендорний піринг між Cisco NX-OS 10.4 і Arista/Junos VTEP не комутує VLAN 10 попри однаковий VNI 10010',
          causes: [
            'Інший вендор налаштований на VLAN-aware bundle (`Ethernet Tag ID = 10`), тоді як NX-OS працює у VLAN-based (`Ethernet Tag ID = 0`).',
            'Інший вендор використовує зсунуте кодування мітки MPLS замість сирого 24-бітного VNI за RFC 8365.'
          ],
          resolution: [
            'Переведіть суміжного вендора на VLAN-based EVPN (`Ethernet Tag ID = 0`) та інкапсуляцію VXLAN (`0x030c` Tunnel Type 8).',
            'Звірте префікс `[2]:[0]:[0]:...` і `Label: 10010` у `show bgp l2vpn evpn` з обох боків.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `route-target both auto` бездоганно працює в iBGP EVPN, але тихо ламається в eBGP overlay з окремими ASN на Leaf?',
          a: 'B1-B2: Оскільки `auto` формує Route Target із локального номера AS кожного комутатора, який різниться на кожному Leaf у eBGP. Деталі Senior: В iBGP (`AS 65100` всюди) `auto` створює `65100:10010`. У eBGP із `AS 65101` на Leaf-1 і `AS 65102` на Leaf-2 генеруються `65101:10010` проти `65102:10010` — маршрути не імпортуються без явних RT або `rewrite-evpn-rt-asn`.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому різниця між VLAN-based EVPN (типово в NX-OS) і сервісом VLAN-aware bundle у `show bgp l2vpn evpn`?',
          a: 'B1-B2: VLAN-based встановлює Ethernet Tag ID = 0 і виділяє окремий EVI на кожен VLAN, тоді як VLAN-aware записує VLAN ID у поле Ethernet Tag ID. Деталі Senior: У NX-OS кожен VLAN має власний L2VNI й окремий блок `evpn -> vni <L2VNI> l2` з `Eth Tag = 0`, тоді як VLAN-aware обʼєднує кілька VLAN під одним EVI RD/RT із ненульовим `Eth Tag`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається в NX-OS при поєднанні 4-байтного BGP ASN (`AS 4200000100`) із `route-target both auto` та VNI `100010`?',
          a: 'B1-B2: Стандартний 4-байтний ASN Route Target залишає лише 2 байти (0–65535) для локального значення, тож VNI понад 65535 не вміщуються. Деталі Senior: 4-октетні AS Extended Communities за RFC 4360 виділяють 4 байти під ASN і лише 2 байти (`<= 65535`) під Local Administrator; потрібні явні RT із 2-байтним псевдо-ASN (`65000:100010`) або IP-адресні RT.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо `vrf context` у NX-OS потребує додаткового VLAN та `interface Vlan999` з `ip forward` для роботи L3VNI?',
          a: 'B1-B2: NX-OS привʼязує L3VNI до внутрішнього транзитного VLAN і SVI (`ip forward`), щоб Cloud Scale ASIC мав L3-інтерфейс для декапсуляції VXLAN. Деталі Senior: На відміну від платформ із суто програмною абстракцією VRF для L3VNI, Nexus 9000 звʼязує `vrf context -> vni 50001` із `vlan 999 -> vn-segment 50001`, `interface Vlan999 (vrf member + ip forward)` і `nve1 -> member vni 50001 associate-vrf` для апаратного RMAC-прийому.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення пастки `route-target both auto` в eBGP і мультивендорне узгодження',
        objectives: [
          'Пояснити, чому `route-target both auto` працює в iBGP AS 65100, але тихо ламається в eBGP multi-AS overlay',
          'Перевірити очікування NX-OS VLAN-based (`Eth Tag = 0`) проти VLAN-aware (`Eth Tag = VLAN`)'
        ],
        steps: [
          'Інспектуйте `evpn -> vni 10010 l2 -> route-target both auto` на Leaf-1 (`AS 65101`) та Leaf-2 (`AS 65102`) і зафіксуйте невідповідність `65101:10010` проти `65102:10010`.',
          'Перейдіть на явні RT `65000:10010` і `65000:50001 evpn` та перевірте миттєвий імпорт маршрутів між обома AS.',
          'Перевірте `show bgp l2vpn evpn`, щоб підтвердити `Ethernet Tag ID = 0` для режиму VLAN-based у NX-OS.'
        ]
      }
    },
    {
      title: 'IETF RFC 7432/8365/9136 vs specyfika Cisco NX-OS 10.3/10.4: `evpn -> vni l2`, `vrf context` i vPC vs EVPN MH',
      designBrief:
        'Rozdziel neutralne pojęcia IETF RFC (EVI, MAC-VRF, IP-VRF, ESI-LAG) od implementacji Cisco NX-OS 10.3/10.4 (`evpn -> vni l2`, `vrf context`, vPC Anycast VTEP oraz `rd/rt auto`).',
      overview:
        'Inżynierowie studiujący niezależne od dostawców dokumenty RFC dla EVPN (**RFC 7432, 8365, 9136**) obok dokumentacji Cisco Nexus 9000 często napotykają rozbieżności terminologiczne i architektoniczne. RFC posługują się pojęciami **MAC-VRF**, **IP-VRF**, **EVI** i **10-bajtowego wielodostępowego ESI**, podczas gdy Cisco NX-OS 10.3/10.4 dzieli konfigurację na `vlan -> vn-segment`, `evpn -> vni <L2VNI> l2` (MAC-VRF), `vrf context` (IP-VRF) oraz **vPC Anycast VTEP** jako główny mechanizm redundancji. Świadomość tego, gdzie NX-OS dokładnie podąża za RFC, a gdzie stosuje własne rozszerzenia vPC, jest kluczowa przy integracji wielu dostawców i przeglądach architektury.',
      keyConcepts: [
        {
          term: 'RFC MAC-VRF / EVI vs NX-OS `evpn -> vni <L2VNI> l2`',
          detail: 'RFC 7432 definiuje **EVI (EVPN Instance)** / **MAC-VRF**; NX-OS domyślnie stosuje **usługę VLAN-based** (1 VLAN = 1 Bridge Domain = 1 L2VNI = 1 blok `evpn vni <id> l2`) z `Ethernet Tag ID = 0` — w odróżnieniu od Junos/IOS-XR, które często stosują **VLAN-aware bundle** (`Ethernet Tag ID = VLAN ID`).'
        },
        {
          term: 'RFC ESI Multi-Homing vs Cisco vPC Anycast VTEP',
          detail: 'RFC 7432 określa **ESI-LAG (Types 1 i 4)** dla wielodostępowości Active-Active. Cisco NX-OS wdraża głównie **vPC Anycast VTEP** (`feature vpc` + drugorzędny IP na `nve1`), zastępując Types 1 i 4 synchronizacją Peer-Link CFS i `advertise virtual-rmac` — pozostawiając `ESI = 0` we wszystkich trasach vPC Type 2.'
        },
        {
          term: 'Wyliczanie `rd`/`rt` wg RFC vs NX-OS `auto` (`32767+VLAN` i 2/4-bajtowe ASN)',
          detail: 'W NX-OS `rd auto` tworzy `<BGP-Router-ID>:<32767+VLAN>` dla L2VNI oraz `<BGP-Router-ID>:<VRF-ID>` dla L3VNI. `route-target both auto` buduje `<ASN>:<VNI>` dla 2-bajtowych ASN, natomiast przy 4-bajtowych ASN i VNI > 65535 wymagane są ręczne RT, ponieważ 4-bajtowy RT z RFC 4360 ma tylko 2-bajtowe pole lokalne!'
        }
      ],
      architectureDetails: [
        {
          title: 'RFC 9136 Interface-less vs domyślne NX-OS `L3VNI + ip forward`',
          detail: 'NX-OS realizuje RFC 9136 Interface-less IP-VRF-to-IP-VRF przez powiązanie dedykowanego **L3VNI VLAN** (`vlan 999 -> vn-segment 50001`) z SVI mającym `vrf member <TENANT>` i `ip forward`, połączonego z `vrf context -> vni 50001` i `nve1 -> member vni 50001 associate-vrf`.'
        },
        {
          title: 'Type 3 IMET vs Underlay PIM Multicast BUM',
          detail: 'Choć RFC 7432/8365 definiują Type 3 PMSI zarówno dla Ingress Replication, jak i tuneli multicast (`Tunnel Type 3/4/5`), NX-OS przy użyciu underlay multicast (`mcast-group`) polega na PIM/IGMP bez Type 3 IMET, rezerwując Type 3 dla `ingress-replication protocol bgp`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie polegaj na `route-target both auto` w wielo-AS fabrykach eBGP overlay lub topologiach z 4-bajtowymi ASN (`AS > 65535`) i VNI `> 65535`: w eBGP, gdzie Leaf-1 (`AS 65101`) i Leaf-2 (`AS 65102`) mają różne ASN, `auto` generuje niezgodne RT (`65101:10010` vs `65102:10010`), powodując cichy brak importu bez jawnych RT lub `rewrite-evpn-rt-asn`!'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-rt-interop` przed przejściem z `route-target both auto` na jawne RT wielodostępowe/eBGP (`route-target import/export <ASN>:<VNI>`). Jeśli import tras zawiedzie, natychmiast przywróć stan przez `rollback running-config checkpoint pre-rt-interop`.'
        }
      ],
      cliTitles: [
        'Jawne RT dla eBGP Multi-AS i wielu dostawców vs `auto` w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt automatycznie wyliczonych wartości RD/RT i trybu usługi w NX-OS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni 10010` potwierdza `RD` jako `<RouterID>:32777` (dla VLAN 10) i `RT` jako `<ASN>:10010` (iBGP `auto`) lub `65000:10010` (jawny multi-AS), gwarantując płynny import między peerami eBGP lub obcymi VTEP.',
      comparisonTable: {
        title: 'Terminologia IETF EVPN RFC vs konstrukcje Cisco NX-OS 10.4(x)',
        headers: ['IETF RFC 7432 / 8365 / 9136', 'Implementacja Cisco NX-OS 10.4(x)', 'Kluczowy niuans / interoperacyjność'],
        rows: [
          ['EVI / MAC-VRF', '`vlan <id> -> vn-segment <L2VNI>` + `evpn -> vni <L2VNI> l2`', 'NX-OS domyślnie używa VLAN-based (Eth Tag = 0)'],
          ['IP-VRF (Tenant L3)', '`vrf context <name>` + `vni <L3VNI>` + L3VNI SVI (`ip forward`)', 'Wymaga `route-target both ... evpn` (nie zwykłe VPNv4)'],
          ['Active-Active Multi-Homing', 'ESI-LAG + Route Types 1 i 4', 'vPC Anycast VTEP (brak Types 1 i 4) lub `evpn esi multihoming`'],
          ['Automatyczne przypisanie RT', 'Polityka operatora / Type-0 lub Type-2 RT', '`auto` pobiera lokalny ASN (`<ASN>:<VNI>`) — psuje się w eBGP bez jawnych RT'],
          ['Tunel BUM PMSI', 'Type 3 IMET dla IR lub Multicast PMSI', 'Type 3 dla IR; underlay `mcast-group` pomija Type 3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W fabryce eBGP EVPN (unikalny ASN na każdym Leaf) wszystkie sesje BGP są Established, ale nie importują się żadne zdalne trasy Type 2/3/5',
          causes: [
            'Każdy Leaf używa `route-target both auto` / `auto evpn`, generując różne per-Leaf RT (`65101:10010` vs `65102:10010`), które do siebie nie pasują.',
            'Serwery tras Spine eBGP nie mają `retain route-target all` ani `rewrite-evpn-rt-asn`.'
          ],
          resolution: [
            'Zastąp `auto` RT jawnymi RT wspólnymi dla fabryki (`route-target import/export 65000:10010` i `65000:50001 evpn`) lub użyj `rewrite-evpn-rt-asn`.',
            'Potwierdź, że Spine eBGP zachowują wszystkie RT (`retain route-target all`).'
          ]
        },
        {
          symptom: 'Peering wielu dostawców między Cisco NX-OS 10.4 a VTEP Arista/Junos nie przełącza VLAN 10 mimo zgodnego VNI 10010',
          causes: [
            'Partner innego dostawcy używa VLAN-aware bundle (`Ethernet Tag ID = 10`), podczas gdy NX-OS pracuje w VLAN-based (`Ethernet Tag ID = 0`).',
            'Partner koduje etykiety z przesunięciem MPLS zamiast surowego 24-bitowego VNI według RFC 8365.'
          ],
          resolution: [
            'Skonfiguruj przełącznik drugiego dostawcy w tryb VLAN-based EVPN (`Ethernet Tag ID = 0`) i enkapsulację VXLAN (`0x030c` Tunnel Type 8).',
            'Porównaj prefiks `[2]:[0]:[0]:...` oraz `Label: 10010` w `show bgp l2vpn evpn` po obu stronach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `route-target both auto` działa bezproblemowo w iBGP EVPN, a po cichu zawodzi w nakładce eBGP z osobnym ASN na każdym Leaf?',
          a: 'B1-B2: Ponieważ `auto` wylicza Route Target z lokalnego numeru AS każdego przełącznika, który jest inny na każdym Leaf w eBGP. Szczegóły Senior: W iBGP (`AS 65100` wszędzie) `auto` tworzy `65100:10010`. W eBGP z `AS 65101` na Leaf-1 i `AS 65102` na Leaf-2 powstają `65101:10010` vs `65102:10010` — trasy nie importują się bez jawnych RT lub `rewrite-evpn-rt-asn`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica między VLAN-based EVPN (domyślnym w NX-OS) a usługą VLAN-aware bundle w `show bgp l2vpn evpn`?',
          a: 'B1-B2: VLAN-based ustawia Ethernet Tag ID na 0 i używa jednego EVI na VLAN, podczas gdy VLAN-aware umieszcza VLAN ID w polu Ethernet Tag ID. Szczegóły Senior: W NX-OS każdy VLAN mapuje się na własny L2VNI i blok `evpn -> vni <L2VNI> l2` z `Eth Tag = 0`, podczas gdy VLAN-aware grupuje wiele VLAN pod jednym EVI RD/RT z niezerowym `Eth Tag`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się w NX-OS, jeśli połączysz 4-bajtowy BGP ASN (`AS 4200000100`) z `route-target both auto` i VNI `100010`?',
          a: 'B1-B2: Standardowy 4-bajtowy ASN Route Target zostawia tylko 2 bajty (0–65535) na wartość lokalną, więc VNI powyżej 65535 nie mieszczą się w `auto`. Szczegóły Senior: 4-oktetowe AS Extended Communities z RFC 4360 przydzielają 4 bajty na ASN i tylko 2 bajty (`<= 65535`) na Local Administrator; wymagane są jawne RT z 2-bajtowym pseudo-ASN (`65000:100010`) lub RT oparte na IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `vrf context` w NX-OS wymaga dodatkowego VLAN oraz `interface Vlan999` z `ip forward` do działania L3VNI?',
          a: 'B1-B2: NX-OS mapuje L3VNI na dedykowany tranzytowy VLAN i SVI (`ip forward`), aby układ Cloud Scale ASIC miał interfejs L3 do dekapsulacji VXLAN. Szczegóły Senior: W przeciwieństwie do platform z czysto programową abstrakcją VRF dla L3VNI, Nexus 9000 wiąże `vrf context -> vni 50001` z `vlan 999 -> vn-segment 50001`, `interface Vlan999 (vrf member + ip forward)` i `nve1 -> member vni 50001 associate-vrf` dla sprzętowego odbioru RMAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie pułapki `route-target both auto` w eBGP i wyrównanie wielu dostawców',
        objectives: [
          'Wyjaśnić, dlaczego `route-target both auto` działa w iBGP AS 65100, ale po cichu zawodzi w nakładkach eBGP multi-AS',
          'Zweryfikować oczekiwania NX-OS VLAN-based (`Eth Tag = 0`) vs VLAN-aware (`Eth Tag = VLAN`)'
        ],
        steps: [
          'Sprawdź `evpn -> vni 10010 l2 -> route-target both auto` na Leaf-1 (`AS 65101`) vs Leaf-2 (`AS 65102`) i zaobserwuj niezgodne `65101:10010` vs `65102:10010`.',
          'Przełącz na jawne RT `65000:10010` i `65000:50001 evpn` i potwierdź natychmiastowy import tras między obydwoma AS.',
          'Sprawdź w `show bgp l2vpn evpn`, że `Ethernet Tag ID = 0` w trybie VLAN-based NX-OS.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. evpn5d2b-rt-reading-bgp-l2route
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-reading-bgp-l2route',
    {
      title: 'Читання таблиць `show bgp l2vpn evpn` та `show l2route evpn`: локальні проти віддалених і імпортовані проти неімпортованих',
      designBrief:
        'Набувайте впевненої швидкості читання `show bgp l2vpn evpn`, `show l2route evpn mac-ip all`, `show l2route evpn mac all` і `show bgp l2vpn evpn vni`, щоб розмежовувати локальні вивчення, віддалені імпорти й неімпортовані записи BGP.',
      overview:
        'Навіть досвідчені інженери часто неправильно читають `show bgp l2vpn evpn`, оскільки NX-OS розділяє маршрути на **локально згенеровані блоки RD**, **локально імпортовані блоки RD L2VNI/VRF** і (на Route Reflectors або вузлах із `retain route-target all`) **неімпортовані записи глобального BGP RIB**. Вільне читання статус-кодів (`*>`, `*>i`, `* i`), Next-Hop (`0.0.0.0` проти локального й віддаленого VTEP), маркерів `Imported to:` та полів **L2RIB (`show l2route evpn`)** `Prod` (`Local` проти `BGP`) і `Next Hop (s)` дозволяє відстежити будь-який збій від BGP до апаратної таблиці за менш ніж 60 секунд.',
      keyConcepts: [
        {
          term: 'Локальна генерація проти віддаленого імпорту в `show bgp l2vpn evpn`',
          detail: 'Маршрут, згенерований **цим Leaf**, має **`*>`** і Next-Hop = **VTEP IP цього Leaf** (або `0.0.0.0` для локально редистрибуйованого Type 5) і Weight `32768`. Маршрут від віддаленого Leaf має **`*>i`** (iBGP) або **`*>`** (eBGP) із Next-Hop = віддалений VTEP IP (`10.255.254.2`).'
        },
        {
          term: 'Імпортовані проти неімпортованих маршрутів у `show bgp l2vpn evpn`',
          detail: 'Наявність маршруту в `show bgp l2vpn evpn` на Route Reflector (`retain route-target all`) або на Leaf із `retain` **НЕ** означає, що він активний у L2VNI або VRF! Слід перевірити **заголовок RD** (`Route Distinguisher: 10.255.0.11:32777 (L2VNI 10010)`) або `show bgp l2vpn evpn <prefix>` на рядок `Imported to: VNI 10010` / `[VRF TENANT-A]`.'
        },
        {
          term: 'Читання `show l2route evpn mac-ip all` і `mac all` (`Prod` і `Flags`)',
          detail: 'L2RIB (`l2route`) стоїть між BGP і апаратними таблицями MAC/ARP. `Prod: Local` означає вивчення на локальному порту/SVI (`Next Hop: Eth1/5` або `Po10`); `Prod: BGP` — імпорт від віддаленого VTEP (`Next Hop: 10.255.254.2`); `Flags: St` — Static/Sticky, `Dup` — заморожування дублікатів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому `show bgp l2vpn evpn` показує дві копії імпортованих маршрутів',
          detail: 'Коли Leaf-1 імпортує маршрут Type 2 від Leaf-2 (`RD 10.255.0.12:32777`), NX-OS виводить отриманий NLRI під RD Leaf-2 **і** (після імпорту в L2VNI 10010 або VRF `TENANT-A`) показує імпортовану копію під локальним RD Leaf-1 (`L2VNI 10010` / `VRF TENANT-A`). На Spine RR існує лише RD джерела.'
        },
        {
          title: 'Ланцюжок кореляції: BGP -> L2RIB -> UFD/L2FM -> Hardware',
          detail: 'Завжди читайте зверху вниз: (1) `show bgp l2vpn evpn` (отримання й best-path), (2) `show bgp l2vpn evpn <prefix>` (імпорт RT і `ENCAP:8`/`RMAC`), (3) `show l2route evpn mac-ip all` (прийняття L2RIB і `Dup`), і (4) `show mac address-table` / `show ip route vrf` (інсталяція в data plane).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте невідфільтровані `show bgp l2vpn evpn` або `show l2route evpn mac-ip all` на Leaf зі 100 000+ маршрутів під час високого завантаження CPU — завжди обмежуйте вивід через `vni <vni>`, `evi <vlan>`, `route-type <n>` або конкретний MAC/IP префікс.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Команди перегляду безпечні (read-only); однак якщо діагностика веде до очищення BGP чи L2RIB (`clear bgp l2vpn evpn` / `clear l2route`), спершу зніміть `checkpoint pre-evpn-clear` і базові показники `show bgp l2vpn evpn summary` та віддавайте перевагу мʼякому `soft in`.'
        }
      ],
      cliTitles: [
        'Фільтрована інспекція BGP EVPN: локальна генерація проти віддаленого імпорту (Simulated evidence)',
        'Кореляція BGP EVPN із L2RIB (`show l2route evpn`) та апаратними таблицями (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni-id 10010` чітко розділяє локальні записи `*>l` (`Weight 32768`) та віддалені `*>i` (`LocPrf 100`), а `show l2route evpn mac-ip evi 10` підтверджує активність `0050.5689.1101` (`Prod: Local`, `Next-Hops: Po10`) і `0050.5689.2202` (`Prod: BGP`, `Next-Hops: 10.255.254.2`).',
      comparisonTable: {
        title: 'Швидкий декодер прапорців `show bgp l2vpn evpn` та `show l2route evpn`',
        headers: ['Команда та індикатор', 'Значення в NX-OS 10.4(x)', 'Готовність до пересилання'],
        rows: [
          ['BGP `*>l` / `Weight 32768`', 'Локально згенерований маршрут EVPN на цьому VTEP', 'Експортується до Spine RR / віддалених вузлів'],
          ['BGP `*>i` / `LocPrf 100`', 'Віддалений iBGP EVPN маршрут, валідний і найкращий', 'Готовий до імпорту в L2RIB / VRF за збігом RT'],
          ['BGP `* i` (без `>`)', 'Валідний віддалений маршрут, але НЕ найкращий (або NH недосяжний)', 'Перевірте `show bgp l2vpn evpn <prefix>` на NH чи tie-break'],
          ['L2RIB `Prod: Local`', 'Вивчено на локальному порту/port-channel/SVI', 'Експортується в BGP EVPN'],
          ['L2RIB `Prod: BGP`', 'Імпортовано з BGP EVPN у L2RIB', 'Програмується в апаратний MAC / ARP suppression'],
          ['L2RIB `Flags: Dup`', 'Заморожено через флапи дубльованого MAC', 'Придушено в BGP / перевірте петлю L2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC/IP є в `show bgp l2vpn evpn` на Leaf зі статусом `* i` (без `>`), але не зʼявляється в `show l2route evpn mac-ip all`',
          causes: [
            'Next-Hop VTEP IP позначений як `(inaccessible)`, бо в таблиці underlay OSPF/IS-IS/eBGP немає `/32` маршруту до нього.',
            'Маршрут не імпортовано в жоден локальний L2VNI/VRF (видимий лише при `retain route-target all`).'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn <prefix>` і перевірте рядок `Next Hop` на `(inaccessible)` та секцію `Imported to:`.',
            'Відновіть underlay-досяжність до loopback IP віддаленого VTEP або вирівняйте `route-target import`.'
          ]
        },
        {
          symptom: 'Хост видимий у `show l2route evpn mac evi 10` (`Prod: BGP`), але його IP відсутній у `show ip arp suppression-cache vlan 10`',
          causes: [
            'Віддалений Leaf згенерував лише MAC-only Type 2 (`/216`) замість MAC/IP (`/272`).',
            'На локальному Leaf вимкнено `suppress-arp` під `member vni 10010` на `interface nve1`.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn` для цього MAC на наявність `/272` (IPv4) замість `/216` (MAC-only).',
            'Увімкніть `suppress-arp` під `interface nve1 -> member vni 10010` на обох Leaf (перевіривши TCAM `arp-ether`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка різниця між `show bgp l2vpn evpn` і `show l2route evpn mac-ip all`?',
          a: 'B1-B2: `show bgp l2vpn evpn` показує таблицю control plane BGP, а `show l2route evpn` — проміжну таблицю L2RIB, яка живить апаратні таблиці MAC і ARP. Деталі Senior: BGP приймає й фільтрує EVPN NLRI за Route Targets і best-path; лише імпортовані найкращі маршрути потрапляють у L2RIB (`l2route`), який узгоджує виробників `Local`, `BGP` і `VXLAN` перед програмуванням апаратного L2FM/ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому на Spine Route Reflector префікс у `show bgp l2vpn evpn` може мати `*>i`, навіть якщо на Spine немає жодного `L2VNI` чи `VRF`?',
          a: 'B1-B2: Spine Route Reflectors утримують і відбивають маршрути завдяки `retain route-target all` без імпорту в локальні таблиці пересилання. Деталі Senior: На Spine RR із `retain route-target all` BGP тримає валідні EVPN NLRI у глобальній таблиці `l2vpn evpn` суто для відбиття (`*>i`), із нульовим `Imported to:`. Натомість на Leaf маршрут лише в глобальному BGP без локального імпорту свідчить про невідповідність RT.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що означає літера `l` у статусі `*>l` у `show bgp l2vpn evpn` порівняно з `*>i`?',
          a: 'B1-B2: `*>l` позначає локально згенерований маршрут EVPN на цьому комутаторі, а `*>i` — отриманий по iBGP від віддаленого VTEP. Деталі Senior: Локально згенеровані маршрути (`*>l`, `Weight 32768`) надходять із L2RIB або локального перерозподілу VRF та експортуються сусідам EVPN. Віддалені (`*>i`) мають пройти імпорт RT і розвʼязання Next-Hop в underlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `show bgp l2vpn evpn` показує віддалений Type 2 MAC/IP зі статусом `*>i`, чому `show l2route evpn mac-ip all` може залишатися порожнім для нього?',
          a: 'B1-B2: Маршрут або не збігається за RT з жодним локальним L2VNI/VRF, або імпортується лише в L3VNI VRF (без L2VNI). Деталі Senior: Якщо Leaf-2 обслуговує `vrf TENANT-A` (`L3VNI 50001`) без `VLAN 10 / L2VNI 10010`, Leaf-2 імпортує маршрут у IP RIB `TENANT-A` (`/32`) за L3VNI RT — отже `show ip route vrf TENANT-A` має його, а `show l2route evpn mac-ip evi 10` порожній.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування одного хоста через BGP, L2RIB, ARP Suppression і Hardware MAC',
        objectives: [
          'Розрізняти локальні (`*>l`, `Prod: Local`) і віддалені (`*>i`, `Prod: BGP`) записи в таблицях NX-OS',
          'Перевіряти через `show bgp l2vpn evpn <prefix>` точні цілі `Imported to:` L2VNI і VRF'
        ],
        steps: [
          'Перевірте `show l2route evpn mac-ip evi 10` на Leaf-1 для локального хоста `10.10.10.50` і віддаленого `10.10.10.60`.',
          'Виконайте `show bgp l2vpn evpn 10.10.10.60` на Leaf-1 і знайдіть заголовок `Route Distinguisher`, `Next Hop`, `Extended Community` та `Imported to:`.',
          'Переконайтеся, що `show mac address-table vlan 10` і `show ip arp suppression-cache vlan 10` збігаються зі станом L2RIB.'
        ]
      }
    },
    {
      title: 'Czytanie tabel `show bgp l2vpn evpn` i `show l2route evpn`: lokalne vs zdalne oraz zaimportowane vs niezaimportowane',
      designBrief:
        'Opanuj biegły odczyt `show bgp l2vpn evpn`, `show l2route evpn mac-ip all`, `show l2route evpn mac all` oraz `show bgp l2vpn evpn vni`, aby rozróżniać lokalne nauki, zdalne importy i niezaimportowane wpisy BGP.',
      overview:
        'Nawet doświadczeni inżynierowie często błędnie odczytują `show bgp l2vpn evpn`, ponieważ NX-OS dzieli trasy na **lokalnie wygenerowane bloki RD**, **lokalnie zaimportowane bloki RD L2VNI/VRF** oraz (na Route Reflectorach lub węzłach z `retain route-target all`) **niezaimportowane wpisy globalnego BGP RIB**. Biegłość w interpretacji kodów statusu (`*>`, `*>i`, `* i`), Next-Hop (`0.0.0.0` vs lokalny i zdalny VTEP), znaczników `Imported to:` oraz pól **L2RIB (`show l2route evpn`)** `Prod` (`Local` vs `BGP`) i `Next Hop (s)` pozwala prześledzić każdą usterkę od BGP po sprzętowe tablice w mniej niż 60 sekund.',
      keyConcepts: [
        {
          term: 'Lokalne rozgłaszanie vs zdalny import w `show bgp l2vpn evpn`',
          detail: 'Trasa wygenerowana przez **ten Leaf** ma status **`*>`** i Next-Hop = **VTEP IP tego Leaf** (lub `0.0.0.0` dla lokalnie redystrybuowanego Type 5) oraz Weight `32768`. Trasa ze zdalnego Leaf ma **`*>i`** (iBGP) lub **`*>`** (eBGP) z Next-Hop = zdalny VTEP IP (`10.255.254.2`).'
        },
        {
          term: 'Trasy zaimportowane vs niezaimportowane w `show bgp l2vpn evpn`',
          detail: 'Widok trasy w `show bgp l2vpn evpn` na Route Reflector (`retain route-target all`) lub na Leaf z `retain` **NIE** oznacza, że trasa działa w L2VNI lub VRF! Należy sprawdzić **nagłówek RD** (`Route Distinguisher: 10.255.0.11:32777 (L2VNI 10010)`) lub `show bgp l2vpn evpn <prefix>` dla linii `Imported to: VNI 10010` / `[VRF TENANT-A]`.'
        },
        {
          term: 'Odczyt `show l2route evpn mac-ip all` i `mac all` (`Prod` i `Flags`)',
          detail: 'L2RIB (`l2route`) pośredniczy między BGP a sprzętowymi tablicami MAC/ARP. `Prod: Local` oznacza naukę z lokalnego portu/SVI (`Next Hop: Eth1/5` lub `Po10`); `Prod: BGP` oznacza import ze zdalnego VTEP (`Next Hop: 10.255.254.2`); `Flags: St` to Static/Sticky, `Dup` to zamrożenie duplikatu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego `show bgp l2vpn evpn` wyświetla dwie kopie zaimportowanych tras',
          detail: 'Gdy Leaf-1 importuje trasę Type 2 z Leaf-2 (`RD 10.255.0.12:32777`), NX-OS wyświetla odebrany NLRI pod RD Leaf-2 **oraz** (po imporcie do L2VNI 10010 lub VRF `TENANT-A`) kopię zaimportowaną pod lokalną sekcją RD Leaf-1 (`L2VNI 10010` / `VRF TENANT-A`). Na Spine RR istnieje tylko RD źródła.'
        },
        {
          title: 'Łańcuch korelacji: BGP -> L2RIB -> UFD/L2FM -> Hardware',
          detail: 'Zawsze analizuj od góry do dołu: (1) `show bgp l2vpn evpn` (odbiór i best-path), (2) `show bgp l2vpn evpn <prefix>` (import RT i `ENCAP:8`/`RMAC`), (3) `show l2route evpn mac-ip all` (akceptacja L2RIB i `Dup`), oraz (4) `show mac address-table` / `show ip route vrf` (instalacja w data plane).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie uruchamiaj niefiltrowanych poleceń `show bgp l2vpn evpn` ani `show l2route evpn mac-ip all` na przełączniku Leaf utrzymującym ponad 100 000 tras MAC/IP podczas wysokiego obciążenia CPU — zawsze zawężaj wynik przez `vni <vni>`, `evi <vlan>`, `route-type <n>` lub konkretny prefiks MAC/IP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Polecenia podglądu działają wyłącznie w trybie odczytu (read-only); jeśli jednak diagnostyka prowadzi do czyszczenia BGP lub L2RIB (`clear bgp l2vpn evpn` / `clear l2route`), najpierw wykonaj `checkpoint pre-evpn-clear` oraz zapisz `show bgp l2vpn evpn summary` i preferuj miękkie odświeżenie (`soft in`).'
        }
      ],
      cliTitles: [
        'Filtrowana inspekcja BGP EVPN: lokalna generacja vs zdalny import (Simulated evidence)',
        'Korelacja BGP EVPN z L2RIB (`show l2route evpn`) i tabelami sprzętowymi (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni-id 10010` wyraźnie rozdziela wpisy lokalne `*>l` (`Weight 32768`) od zdalnych `*>i` (`LocPrf 100`), a `show l2route evpn mac-ip evi 10` potwierdza aktywność `0050.5689.1101` (`Prod: Local`, `Next-Hops: Po10`) oraz `0050.5689.2202` (`Prod: BGP`, `Next-Hops: 10.255.254.2`).',
      comparisonTable: {
        title: 'Szybki dekoder flag `show bgp l2vpn evpn` oraz `show l2route evpn`',
        headers: ['Polecenie i wskaźnik', 'Znaczenie w NX-OS 10.4(x)', 'Gotowość do przekazywania'],
        rows: [
          ['BGP `*>l` / `Weight 32768`', 'Trasa EVPN wygenerowana lokalnie na tym VTEP', 'Eksportowana do Spine RR / zdalnych peerów'],
          ['BGP `*>i` / `LocPrf 100`', 'Zdalna trasa iBGP EVPN, poprawna i najlepsza', 'Gotowa do importu do L2RIB / VRF po dopasowaniu RT'],
          ['BGP `* i` (brak `>`)', 'Poprawna trasa zdalna, ale NIE najlepsza (lub NH nieosiągalny)', 'Sprawdź `show bgp l2vpn evpn <prefix>` pod kątem NH lub tie-break'],
          ['L2RIB `Prod: Local`', 'Nauczona z lokalnego portu/port-channel/SVI', 'Eksportowana do BGP EVPN'],
          ['L2RIB `Prod: BGP`', 'Zaimportowana z BGP EVPN do L2RIB', 'Programowana do sprzętowego MAC / ARP suppression'],
          ['L2RIB `Flags: Dup`', 'Zamrożona z powodu flapowania duplikatu MAC', 'Wstrzymana w BGP / sprawdź pętlę L2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wpis MAC/IP widnieje w `show bgp l2vpn evpn` na Leaf ze statusem `* i` (bez `>`), lecz nie pojawia się w `show l2route evpn mac-ip all`',
          causes: [
            'Next-Hop VTEP IP ma oznaczenie `(inaccessible)`, ponieważ w tabeli underlay OSPF/IS-IS/eBGP brakuje trasy `/32` do niego.',
            'Trasa nie została zaimportowana do żadnego lokalnego L2VNI/VRF (widoczna jedynie dzięki `retain route-target all`).'
          ],
          resolution: [
            'Wykonaj `show bgp l2vpn evpn <prefix>` i sprawdź linię `Next Hop` pod kątem `(inaccessible)` oraz sekcję `Imported to:`.',
            'Przywróć osiągalność w underlay do adresu loopback zdalnego VTEP lub wyrównaj `route-target import`.'
          ]
        },
        {
          symptom: 'Host jest widoczny w `show l2route evpn mac evi 10` (`Prod: BGP`), ale w `show ip arp suppression-cache vlan 10` brakuje jego IP',
          causes: [
            'Zdalny Leaf wygenerował tylko trasę Type 2 MAC-only (`/216`) zamiast MAC/IP (`/272`).',
            'Lokalny Leaf ma wyłączone `suppress-arp` pod `member vni 10010` na `interface nve1`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn` dla tego MAC pod kątem `/272` (IPv4) zamiast `/216` (MAC-only).',
            'Włącz `suppress-arp` pod `interface nve1 -> member vni 10010` na obu Leaf (po weryfikacji TCAM `arp-ether`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `show bgp l2vpn evpn` a `show l2route evpn mac-ip all`?',
          a: 'B1-B2: `show bgp l2vpn evpn` pokazuje tabelę płaszczyzny sterowania BGP, podczas gdy `show l2route evpn` pokazuje pośredniczącą tabelę L2RIB zasilającą sprzętowe tablice MAC i ARP. Szczegóły Senior: BGP odbiera i filtruje EVPN NLRI według Route Targets i best-path; tylko zaimportowane najlepsze trasy trafiają do L2RIB (`l2route`), który rozstrzyga między źródłami `Local`, `BGP` i `VXLAN` przed zaprogramowaniem sprzętowego L2FM/ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego na Spine Route Reflector prefiks w `show bgp l2vpn evpn` może pokazywać `*>i`, mimo że Spine nie ma skonfigurowanego żadnego `L2VNI` ani `VRF`?',
          a: 'B1-B2: Spine Route Reflectory przechowują i odbijają trasy dzięki `retain route-target all` bez importowania ich do lokalnych tablic przekazywania. Szczegóły Senior: Na Spine RR z `retain route-target all` BGP trzyma poprawne EVPN NLRI w globalnej tabeli `l2vpn evpn` wyłącznie do odbijania (`*>i`), z zerowym `Imported to:`. Natomiast na Leaf trasa widoczna tylko w globalnym BGP bez lokalnego importu oznacza niezgodność RT.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co oznacza litera `l` w statusie `*>l` w `show bgp l2vpn evpn` w porównaniu z `*>i`?',
          a: 'B1-B2: `*>l` oznacza trasę EVPN wygenerowaną lokalnie na tym przełączniku, natomiast `*>i` trasę iBGP ze zdalnego VTEP. Szczegóły Senior: Trasy lokalnie wygenerowane (`*>l`, `Weight 32768`) pochodzą z L2RIB lub lokalnej redystrybucji VRF i są eksportowane do peerów EVPN. Trasy zdalne (`*>i`) muszą przejść import RT i rozwiązanie Next-Hop w underlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `show bgp l2vpn evpn` pokazuje zdalną trasę Type 2 MAC/IP jako `*>i`, dlaczego `show l2route evpn mac-ip all` może jej nadal nie zawierać?',
          a: 'B1-B2: Trasa albo nie pasuje do żadnego lokalnego L2VNI/VRF po RT, albo jest zaimportowana wyłącznie do L3VNI VRF (a nie do L2VNI). Szczegóły Senior: Jeśli Leaf-2 utrzymuje `vrf TENANT-A` (`L3VNI 50001`) bez `VLAN 10 / L2VNI 10010`, Leaf-2 importuje trasę do IP RIB `TENANT-A` (`/32`) po L3VNI RT — więc `show ip route vrf TENANT-A` ją zawiera, a `show l2route evpn mac-ip evi 10` pozostaje puste.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie jednego hosta przez BGP, L2RIB, ARP Suppression i Hardware MAC',
        objectives: [
          'Rozróżniać wpisy lokalne (`*>l`, `Prod: Local`) od zdalnych (`*>i`, `Prod: BGP`) w tabelach NX-OS',
          'Weryfikować przez `show bgp l2vpn evpn <prefix>` dokładne cele `Imported to:` L2VNI i VRF'
        ],
        steps: [
          'Sprawdź `show l2route evpn mac-ip evi 10` na Leaf-1 dla lokalnego hosta `10.10.10.50` i zdalnego `10.10.10.60`.',
          'Wykonaj `show bgp l2vpn evpn 10.10.10.60` na Leaf-1 i odszukaj nagłówek `Route Distinguisher`, `Next Hop`, `Extended Community` oraz `Imported to:`.',
          'Potwierdź, że `show mac address-table vlan 10` i `show ip arp suppression-cache vlan 10` zgadzają się ze stanem L2RIB.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. evpn5d2b-rt-missing-unimported-stale
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-missing-unimported-stale',
    {
      title: 'Діагностика відсутніх, неімпортованих і застарілих маршрутів EVPN: збої RT, застарілі Seq і невалідні Next-Hop',
      designBrief:
        'Застосуйте системний чотириквадрантний метод сортування, щоб точно визначити, чому маршрути EVPN Type 2, Type 3 або Type 5 не генеруються на джерелі, не імпортуються на отримувачі, застрягли із застарілим Seq чи невалідні через underlay Next-Hop.',
      overview:
        'Реальні інциденти VXLAN EVPN рідко виглядають як «BGP Idle». Значно частіше `show bgp l2vpn evpn summary` показує повністю здоровий `Established`, але трафік тихо зникає через один із чотирьох станів: **(1) Не згенеровано на джерелі** (відсутні `host-reachability protocol bgp`, `evpn vni l2` або `advertise l2vpn evpn`), **(2) Втрачено транзитом чи не імпортовано отримувачем** (немає `retain route-target all` на Spine RR, немає `send-community extended` або розбіжність RT L2VNI/L3VNI), **(3) Невалідний Next-Hop** (`/32` loopback відсутній в underlay або Spine помилково робить `next-hop-self`), або **(4) Застарілий/заморожений стан** (застарілий Sequence Number або L2RIB Duplicate-MAC freeze).',
      keyConcepts: [
        {
          term: 'Класи відмов 1 та 2: відсутня генерація проти неімпортованого RT',
          detail: 'Якщо маршруту немає на **джерельному Leaf** (немає `*>l` у `show bgp l2vpn evpn`), перевірте локальний тригер (`nve1`, `evpn vni l2`, SVI ARP, `vrf` `advertise l2vpn evpn`). Якщо маршрут є на джерелі й Spine RR (`*>i`), але відсутній на **віддаленому Leaf**, перевірте `send-community extended`, `retain route-target all` на Spine і точний збіг `route-target import`.'
        },
        {
          term: 'Клас відмови 3: невалідний / недосяжний BGP Next-Hop (`* i` без `>`)',
          detail: 'Коли віддалений Leaf показує `* i` без шеврона `>`, перевірте рядок `Next Hop` у `show bgp l2vpn evpn <prefix>`. Позначка `(inaccessible)` свідчить про відсутність `/32` маршруту до VTEP IP (`10.255.254.2`) у default VRF underlay або про помилковий `next-hop-self` на Spine RR!'
        },
        {
          term: 'Клас відмови 4: застарілі Sequence Numbers і заморожування дублікатів',
          detail: 'Якщо два Leaf розходяться щодо локації хоста, порівняйте `EVPN Mobility:Seq` в обох анонсах. Новий Leaf не зможе перебити застарілий `Seq:0`, якщо route-map або стан `Dup` в L2RIB пригнічує оновлення `Seq:1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Антипатерн `next-hop-self` на Spine Route Reflector',
          detail: 'Налаштування `next-hop-self` на Spine Route Reflector під `address-family l2vpn evpn` переписує VTEP Next-Hop із вихідного Leaf (`10.255.254.2`) на loopback самого Spine (`10.255.0.101`). Оскільки Spine не мають `interface nve1` і тенантних VNI, віддалені Leaf будують тунелі VXLAN до Spine — миттєво кладучи всю фабрику.'
        },
        {
          title: 'Тихе відкидання при асиметрії `route-target import/export`',
          detail: 'Оскільки на Leaf типово ввімкнено автоматичну фільтрацію Route Target у BGP EVPN, неімпортований маршрут навіть не зʼявляється в `show bgp l2vpn evpn` на отримувачі — він відкидається при отриманні. Завжди звіряйте експортовані RT джерела з імпортованими RT отримувача.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `next-hop-self` на Spine Route Reflectors і не застосовуйте наосліп `disable-peer-as-check` без перевірки значень Next-Hop у `show bgp l2vpn evpn <prefix>`; підміна EVPN Next-Hop на Spine без VTEP руйнує інкапсуляцію для всіх VNI одразу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зробіть `checkpoint pre-evpn-tshoot` перед редагуванням шаблонів Spine RR, політик RT або редистрибуції loopback в underlay. За небажаних збоїв відновіться через `rollback running-config checkpoint pre-evpn-tshoot`.'
        }
      ],
      cliTitles: [
        'Чотирикрокова діагностика відсутніх / неімпортованих / невалідних маршрутів EVPN (Simulated evidence)',
        'Перевірка автоматичної фільтрації RT та відсутніх Extended Communities (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): послідовне проходження 4 кроків точно локалізує місце втрати — відсутню локальну генерацію (`*>l`), обрізані extended communities / пропущений `retain route-target all` на RR, недосяжний Next-Hop в underlay / хибний `next-hop-self` на Spine або заморожування `Dup` у L2RIB.',
      comparisonTable: {
        title: 'Матриця діагностики збоїв маршрутів EVPN',
        headers: ['Спостережуваний симптом', 'Точна першопричина', 'Команда доказу', 'Виправлення'],
        rows: [
          ['Відсутній у BGP на джерельному Leaf', 'Немає `evpn vni l2`, `nve1` `host-reachability` або `advertise l2vpn evpn`', '`show l2route evpn mac` / `show nve vni`', 'Додати відсутній блок `evpn` / `nve1` / `bgp vrf`'],
          ['Є на джерелі, немає на Spine RR', 'Немає `retain route-target all` на Spine RR або `send-community extended`', '`show bgp l2vpn evpn` на Spine RR', 'Додати `retain route-target all` і `send-community extended`'],
          ['Є на Spine RR, немає на віддаленому Leaf', 'Невідповідність `route-target import` (напр., eBGP `auto` ASN)', '`show bgp l2vpn evpn <prefix>` на джерелі та отримувачі', 'Узгодити імпорт/експорт RT для L2VNI/L3VNI'],
          ['На віддаленому Leaf як `* i` (без `>`)', 'VTEP Next-Hop `(inaccessible)` у default VRF або хибний Spine NH', '`show ip route <vtep-ip>`', 'Анонсувати loopback VTEP в underlay; прибрати Spine `next-hop-self`'],
          ['Трафік лишається на старому Leaf після руху', 'Новий Leaf заморозив MAC (`Dup`) або старий тримає `Sticky (S=1)`', '`show l2route evpn mac ... duplicate` / `0x0600`', 'Прибрати петлю / старий static MAC, потім очистити L2RIB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений Leaf показує маршрути `show bgp l2vpn evpn` із `Next Hop: 10.255.0.101` (loopback Spine RR) замість `10.255.254.2`',
          causes: [
            'Інженер помилково налаштував `next-hop-self` під `address-family l2vpn evpn` на Spine Route Reflector.',
            'Весь інкапсульований VXLAN-трафік прямує на Spine RR, який не має NVE VTEP або тенантного VRF.'
          ],
          resolution: [
            'Видаліть `next-hop-self` з усіх шаблонів і сусідів `l2vpn evpn` на Spine RR.',
            'Перевірте, що `Next Hop` у `show bgp l2vpn evpn` повернувся до IP VTEP вихідних Leaf (`10.255.254.x`).'
          ]
        },
        {
          symptom: 'Leaf-1 анонсує `RT:65100:50001` у маршруті Type 5, але Leaf-2 не встановлює префікс у `vrf TENANT-A`',
          causes: [
            'На Leaf-2 налаштовано `route-target both auto` (VPNv4) без `route-target both auto evpn` під `vrf context TENANT-A`.',
            'На Leaf-2 відсутній `member vni 50001 associate-vrf` на `interface nve1`, що блокує активацію L3VNI.'
          ],
          resolution: [
            'Перевірте `show vrf TENANT-A detail` на Leaf-2, щоб `65100:50001` був у списку імпорту EVPN RT.',
            'Додайте `route-target both auto evpn` і `member vni 50001 associate-vrf`, а потім перевірте `show ip route vrf TENANT-A`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `next-hop-self` на Spine Route Reflector руйнує фабрику EVPN VXLAN?',
          a: 'B1-B2: Він підміняє IP віддаленого Leaf VTEP на IP Spine, змушуючи Leaf слати VXLAN-трафік на Spine, який не вміє його декапсулювати. Деталі Senior: Spine RR є суто відбивачами control plane без `nve1` VTEP і тенантних VNI. Перезапис `Next Hop` на loopback Spine ламає відповідність тунелів VXLAN та суміжностей PMSI/RMAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо маршрут видимий у `show bgp l2vpn evpn` як `* i` (валідний, НЕ найкращий) із `(inaccessible)` Next-Hop, яка безпосередня першопричина?',
          a: 'B1-B2: Leaf не має IP-маршруту у своєму default VRF underlay до loopback IP анонсуючого VTEP. Деталі Senior: BGP EVPN виконує рекурсивну перевірку Next-Hop у таблиці маршрутизації default VRF. Якщо OSPF/IS-IS/eBGP в underlay не розповсюджує `/32` loopback VTEP, BGP позначає EVPN-шлях недосяжним і не інсталює його в L2RIB/VRF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як відрізнити неімпортований маршрут EVPN від маршруту, який взагалі не надходив до BGP на Leaf?',
          a: 'B1-B2: Перевірте `advertised-routes` на Spine RR (або `received-routes` за увімкненого soft-reconfig) проти локальних блоків RD у `show bgp l2vpn evpn` на Leaf. Деталі Senior: Оскільки NX-OS автоматично відкидає неімпортовані RT на межі (без `retain route-target all`), відсутність маршруту на Leaf при його наявності в `advertised-routes` на RR майже завжди свідчить про невідповідність RT L2VNI/L3VNI.',
          difficulty: 'Senior'
        },
        {
          q: 'Хост переїхав чисто, але трафік усе одно зникає у напрямку старого Leaf. Які три перевірки control plane виявлять причину?',
          a: 'B1-B2: Перевірте номери послідовності MAC Mobility на обох Leaf, перевірте наявність статичної привʼязки Sticky (`S=1`) на старому Leaf і перевірте L2RIB на заморожування `Duplicate` на новому Leaf. Деталі Senior: Огляньте `show bgp l2vpn evpn <mac>` щодо `EVPN Mobility:Seq` і `Sticky`, а також `show l2route evpn mac all | include <mac>` на наявність `Dup`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інʼєкція чотирьох несправностей EVPN та системне сортування',
        objectives: [
          'Послідовно ізолювати відсутню генерацію, розбіжність RT, Spine `next-hop-self` і заморожування дублікатів L2RIB',
          'Підтверджувати кожен дефект безпечними read-only командами перевірки'
        ],
        steps: [
          'Дефект A: приберіть `retain route-target all` на Spine RR і спостерігайте зникнення віддалених Type 2/3/5 на Leaf-2 за збереження `*>l` на Leaf-1.',
          'Дефект B: увімкніть `next-hop-self` на Spine RR і перевірте підміну Next-Hop на loopback Spine.',
          'Дефект C: приберіть ключове слово `evpn` із `route-target both auto evpn` на VRF Leaf-2 і спостерігайте працездатний Type 2 MAC-only при зламаному `/32` Symmetric IRB.'
        ]
      }
    },
    {
      title: 'Diagnostyka brakujących, niezaimportowanych i nieaktualnych tras EVPN: błędy RT, stare Seq i błędne Next-Hop',
      designBrief:
        'Zastosuj systematyczną czterokwadrantową metodę analizy, aby precyzyjnie ustalić, dlaczego trasy EVPN Type 2, Type 3 lub Type 5 nie powstają u źródła, nie importują się u odbiorcy, utknęły ze starym Seq lub są nieważne z powodu underlay Next-Hop.',
      overview:
        'Rzeczywiste awarie VXLAN EVPN rzadko pokazują „BGP Idle”. Znacznie częściej `show bgp l2vpn evpn summary` wygląda na w pełni zdrowe (`Established`), podczas gdy ruch po cichu znika z powodu jednego z czterech stanów: **(1) Brak generacji u źródła** (brak `host-reachability protocol bgp`, `evpn vni l2` lub `advertise l2vpn evpn`), **(2) Utrata po drodze lub brak importu u odbiorcy** (brak `retain route-target all` na Spine RR, brak `send-community extended` lub niezgodność RT L2VNI/L3VNI), **(3) Nieosiągalny Next-Hop** (brak `/32` loopback w underlay lub błędny `next-hop-self` na Spine RR), albo **(4) Stan nieaktualny/zamrożony** (przestarzały Sequence Number lub L2RIB Duplicate-MAC freeze).',
      keyConcepts: [
        {
          term: 'Klasy usterek 1 i 2: brak generacji vs niezaimportowany RT',
          detail: 'Jeśli trasy brakuje na **źródłowym Leaf** (brak `*>l` w `show bgp l2vpn evpn`), sprawdź lokalny wyzwalacz (`nve1`, `evpn vni l2`, SVI ARP, `vrf` `advertise l2vpn evpn`). Jeśli trasa istnieje u źródła i na Spine RR (`*>i`), ale brakuje jej na **zdalnym Leaf**, sprawdź `send-community extended`, `retain route-target all` na Spine i dokładną zgodność `route-target import`.'
        },
        {
          term: 'Klasa usterki 3: nieprawidłowy / nieosiągalny BGP Next-Hop (`* i` bez `>`)',
          detail: 'Gdy zdalny Leaf wyświetla `* i` bez symbolu `>`, sprawdź linię `Next Hop` w `show bgp l2vpn evpn <prefix>`. Oznaczenie `(inaccessible)` oznacza brak trasy `/32` do VTEP IP (`10.255.254.2`) w default VRF underlay lub błędną konfigurację `next-hop-self` na Spine RR!'
        },
        {
          term: 'Klasa usterki 4: przestarzałe Sequence Numbers i zamrożenie duplikatu',
          detail: 'Gdy dwa Leaf nie zgadzają się co do lokalizacji hosta, porównaj `EVPN Mobility:Seq` w obu ogłoszeniach. Nowy Leaf nie nadpisze starego `Seq:0`, jeśli route-map lub stan `Dup` w L2RIB blokuje publikację aktualizacji `Seq:1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Antywzorzec `next-hop-self` na Spine Route Reflector',
          detail: 'Skonfigurowanie `next-hop-self` na Spine Route Reflector pod `address-family l2vpn evpn` nadpisuje VTEP Next-Hop z wyjściowego Leaf (`10.255.254.2`) na loopback samego Spine (`10.255.0.101`). Ponieważ Spine nie mają `interface nve1` ani VNI najemców, zdalne Leaf budują tunele VXLAN do Spine — natychmiast kładąc fabrykę.'
        },
        {
          title: 'Ciche odrzucanie przy asymetrii `route-target import/export`',
          detail: 'Ponieważ Leaf mają domyślnie włączone automatyczne filtrowanie Route Target w BGP EVPN, niezaimportowana trasa w ogóle nie pojawia się w `show bgp l2vpn evpn` na odbierającym Leaf — zostaje odrzucona przy odbiorze. Zawsze porównuj eksportowane RT źródła z importowanymi RT odbiorcy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `next-hop-self` na Spine Route Reflectorach i nie dodawaj na ślepo `disable-peer-as-check` bez weryfikacji wartości Next-Hop w `show bgp l2vpn evpn <prefix>`; nadpisanie EVPN Next-Hop na Spine bez VTEP psuje enkapsulację dla wszystkich VNI najemców jednocześnie.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wykonaj `checkpoint pre-evpn-tshoot` przed zmianą szablonów Spine RR, polityk importu/eksportu RT lub redystrybucji loopbacków w underlay. W razie niepożądanego zrywania tras przywróć stan przez `rollback running-config checkpoint pre-evpn-tshoot`.'
        }
      ],
      cliTitles: [
        'Czterokrokowe polecenia analizy brakujących / niezaimportowanych / błędnych tras EVPN (Simulated evidence)',
        'Sprawdzanie automatycznego filtrowania RT i brakujących Extended Communities (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przejście 4 kroków izoluje dokładny punkt awarii — brak lokalnej generacji (`*>l`), wycięte extended communities / brak `retain route-target all` na RR, `(inaccessible)` Next-Hop w underlay / błędny `next-hop-self` na Spine lub zamrożenie `Dup` w L2RIB.',
      comparisonTable: {
        title: 'Macierz diagnostyki usterek tras EVPN',
        headers: ['Obserwowany objaw', 'Dokładna przyczyna źródłowa', 'Polecenie potwierdzające', 'Naprawa'],
        rows: [
          ['Brak w BGP na źródłowym Leaf', 'Brak `evpn vni l2`, `nve1` `host-reachability` lub `advertise l2vpn evpn`', '`show l2route evpn mac` / `show nve vni`', 'Dodaj brakujący blok `evpn` / `nve1` / `bgp vrf`'],
          ['Jest na źródle, brak na Spine RR', 'Brak `retain route-target all` na Spine RR lub `send-community extended`', '`show bgp l2vpn evpn` na Spine RR', 'Dodaj `retain route-target all` i `send-community extended`'],
          ['Jest na Spine RR, brak na zdalnym Leaf', 'Niezgodność `route-target import` (np. eBGP `auto` ASN)', '`show bgp l2vpn evpn <prefix>` na źródle i odbiorcy', 'Wyrównaj import/eksport RT dla L2VNI/L3VNI'],
          ['Na zdalnym Leaf jako `* i` (bez `>`)', 'VTEP Next-Hop `(inaccessible)` w default VRF lub błędny Spine NH', '`show ip route <vtep-ip>`', 'Rozgłoś loopback VTEP w underlay; usuń Spine `next-hop-self`'],
          ['Ruch tkwi na starym Leaf po przeniesieniu', 'Nowy Leaf zamroził MAC (`Dup`) lub stary ma `Sticky (S=1)`', '`show l2route evpn mac ... duplicate` / `0x0600`', 'Usuń pętlę / stary static MAC, potem wyczyść L2RIB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny Leaf pokazuje trasy w `show bgp l2vpn evpn` z `Next Hop: 10.255.0.101` (loopback Spine RR) zamiast `10.255.254.2`',
          causes: [
            'Inżynier omyłkowo skonfigurował `next-hop-self` pod `address-family l2vpn evpn` na Spine Route Reflector.',
            'Cały ruch kapsułkowany w VXLAN trafia błędnie do Spine RR, który nie ma NVE VTEP ani VRF najemcy.'
          ],
          resolution: [
            'Usuń `next-hop-self` ze wszystkich konfiguracji sąsiadów/szablonów `l2vpn evpn` na Spine RR.',
            'Potwierdź, że `Next Hop` w `show bgp l2vpn evpn` wrócił do adresów VTEP źródłowych Leaf (`10.255.254.x`).'
          ]
        },
        {
          symptom: 'Leaf-1 rozgłasza `RT:65100:50001` na trasie Type 5, ale Leaf-2 nie instaluje prefiksu w `vrf TENANT-A`',
          causes: [
            'Leaf-2 ma `route-target both auto` (VPNv4) bez `route-target both auto evpn` pod `vrf context TENANT-A`.',
            'Leaf-2 nie ma `member vni 50001 associate-vrf` na `interface nve1`, co blokuje aktywację L3VNI.'
          ],
          resolution: [
            'Sprawdź, czy `show vrf TENANT-A detail` na Leaf-2 wymienia `65100:50001` w importowanych EVPN RT.',
            'Dodaj `route-target both auto evpn` i `member vni 50001 associate-vrf`, następnie zweryfikuj `show ip route vrf TENANT-A`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `next-hop-self` na Spine Route Reflector psuje fabrykę EVPN VXLAN?',
          a: 'B1-B2: Zastępuje adres VTEP zdalnego Leaf adresem Spine, powodując wysyłanie ruchu VXLAN na Spine, który nie potrafi go zdekapsulować. Szczegóły Senior: Spine RR pełnią wyłącznie rolę reflektorów płaszczyzny sterowania bez `nve1` VTEP i VNI najemców. Nadpisanie `Next Hop` na loopback Spine niszczy mapowanie docelowych tuneli VXLAN oraz spójność PMSI/RMAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli trasa jest widoczna w `show bgp l2vpn evpn` jako `* i` (ważna, NIE najlepsza) z `(inaccessible)` Next-Hop, jaka jest bezpośrednia przyczyna?',
          a: 'B1-B2: Leaf nie ma trasy IP w swoim default VRF underlay do adresu loopback rozgłaszającego VTEP. Szczegóły Senior: BGP EVPN wykonuje rekurencyjną weryfikację Next-Hop w tablicy routingu default VRF. Jeśli OSPF/IS-IS/eBGP w underlay nie rozgłasza `/32` loopback VTEP, BGP oznacza ścieżkę EVPN jako nieosiągalną i nie instaluje jej do L2RIB/VRF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak odróżnić niezaimportowaną trasę EVPN od trasy, która nigdy nie dotarła do BGP na przełączniku Leaf?',
          a: 'B1-B2: Porównaj `advertised-routes` na Spine RR (lub `received-routes` przy włączonym soft-reconfig) z lokalnymi blokami RD w `show bgp l2vpn evpn` na Leaf. Szczegóły Senior: Ponieważ NX-OS automatycznie odrzuca niezaimportowane RT na brzegu (bez `retain route-target all`), brak trasy na Leaf mimo jej obecności w `advertised-routes` na RR niemal zawsze oznacza niezgodność RT L2VNI/L3VNI.',
          difficulty: 'Senior'
        },
        {
          q: 'Host przeniósł się poprawnie, ale ruch nadal wpada w czarną dziurę w stronę starego Leaf. Jakie trzy sprawdzenia płaszczyzny sterowania wskażą przyczynę?',
          a: 'B1-B2: Sprawdź numery sekwencji MAC Mobility na obu Leaf, sprawdź czy stary Leaf nie ma statycznego wpisu Sticky (`S=1`) i sprawdź L2RIB pod kątem zamrożenia `Duplicate` na nowym Leaf. Szczegóły Senior: Przejrzyj `show bgp l2vpn evpn <mac>` pod kątem `EVPN Mobility:Seq` i `Sticky` oraz `show l2route evpn mac all | include <mac>` pod kątem flagi `Dup`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wstrzykiwanie czterech usterek EVPN i systematyczna analiza',
        objectives: [
          'Kolejno wyizolować brak generacji, niezgodność RT, Spine `next-hop-self` oraz zamrożenie duplikatu L2RIB',
          'Potwierdzić każdy defekt bezpiecznymi poleceniami weryfikacji wyłącznie do odczytu'
        ],
        steps: [
          'Defekt A: usuń `retain route-target all` na Spine RR i zaobserwuj utratę zdalnych Type 2/3/5 na Leaf-2 przy zachowanym `*>l` na Leaf-1.',
          'Defekt B: włącz `next-hop-self` na Spine RR i sprawdź nadpisanie Next-Hop na loopback Spine.',
          'Defekt C: usuń słowo kluczowe `evpn` z `route-target both auto evpn` w VRF Leaf-2 i zaobserwuj działające Type 2 MAC-only przy zepsutym `/32` Symmetric IRB.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. evpn5d2b-rt-senior-interpretation-drills
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-rt-senior-interpretation-drills',
    {
      title: 'Сеніор-вправи з інтерпретації таблиць EVPN: аналіз належності до тенантів і готовності пересилання',
      designBrief:
        'Синтезуйте всі знання Модуля E через реалістичні багатомаршрутні вправи з інтерпретації `show bgp l2vpn evpn` і `show l2route evpn` — оцінюючи тенантність, готовність VNI та точні шляхи пересилання.',
      overview:
        'На інцидентному містку рівня Principal або технічному ревʼю вас рідко питають «що таке Route Type 3?» — вам дають 25-рядковий дамп `show bgp l2vpn evpn` і `show l2route evpn` із запитанням: **Які тенанти здорові, які хости можуть комутуватися на L2 проти маршрутизації на L3, куди реально піде пакет і чому падає один із потоків?** Цей підсумковий модуль тренує швидку дедукцію за комбінованими дампами **Type 2 MAC-only (`/216`)**, **Type 2 MAC/IP (`/272`)**, **Type 3 IMET (`/88`)**, **Type 5 IP Prefix (`/224`)**, **`0x0600` Mobility**, **`0x0603` RMAC** і прапорців L2RIB.',
      keyConcepts: [
        {
          term: 'Метод Вправи 1: реконструкція топології та тенантності з RT і міток',
          detail: 'Отримавши запис із `RT:65100:10010` + `RT:65100:50001` для `0050.5689.1101 / 10.10.10.50` (`Label: 10010/50001`), ви миттєво виводите: хост належить до **L2VNI 10010** всередині **Tenant VRF L3VNI 50001**, ARP розвʼязаний, Symmetric IRB `/32` і придушення ARP готові. Водночас `0050.5689.3303` у `/216` із `Label: 10020` і `RT:65100:10020` **лише** означає готовність L2-комутації в L2VNI 10020 за повної відсутності `/32` Symmetric IRB!'
        },
        {
          term: 'Метод Вправи 2: виявлення прихованих аномалій Next-Hop, RMAC та `advertise-pip`',
          detail: 'Порівнюючи `Next Hop: 10.255.254.1` (`Router MAC: 0200.0aff.fe01`) у Type 2 з `Next Hop: 10.255.1.21` (`Router MAC: 5000.0001.0021`) у Type 5 `[5]:[0]:[0]:[0]:[0.0.0.0]/224`, ви визначаєте: фабрика працює в **vPC Anycast VTEP** (`10.255.254.1`) з **`advertise virtual-rmac`** для серверів та **`advertise-pip`** на Border Leaf-1 (`10.255.1.21`) для зовнішнього виходу за замовчуванням.'
        },
        {
          term: 'Метод Вправи 3: ізоляція застарілих чи неімпортованих сценаріїв між таблицями',
          detail: 'Якщо `10.10.10.50` показує `*>i` на Leaf-3 (`Label: 10010/50001`, `Next Hop: 10.255.254.1`), але `show ip route vrf TENANT-A 10.10.10.50` збігається з `10.10.10.0/24` через `10.255.1.21` замість `/32`, ви одразу знаєте, що Leaf-3 бракує `ENCAP:8`/`0x0603`, `route-target import 65100:50001 evpn` або `member vni 50001 associate-vrf`!'
        }
      ],
      architectureDetails: [
        {
          title: 'Структурований 5-кроковий чеклист дедукції',
          detail: 'Для будь-якого багатомаршрутного виводу EVPN відповідайте послідовно: (1) **Який режим фабрики?** (Types 1/4 відсутні = vPC/одиночні; Types 1/4 є = ESI-MH); (2) **Які L2VNI й L3VNI активні?** (перевірте мітки та RT); (3) **Чи готовий BUM?** (Type 3 IMET `Tunnel Type 6` для кожного IR L2VNI); (4) **Чи готовий L3 Symmetric IRB?** (Type 2 `/272` подвійна мітка + `0x0603` + `0x030c` + Type 5); (5) **Чи є аномалії шляхів/мобільності?** (`Seq`, `Dup`, `(inaccessible)`, відсутній `>`).'
        },
        {
          title: 'Критерії підтвердження готовності пересилання',
          detail: 'Ніколи не підписуйте готовність міграції тенанта лише за `Established` у BGP: підтвердження вимагає перевірених Type 2 `/272` із двома мітками + RMAC, Type 3 IMET у `show nve peers Up` (для IR), Type 5 у `show ip route vrf` і нуля записів `Dup` чи `(inaccessible)`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не покладайтеся лише на лічильники `PfxRcd` у `show bgp l2vpn evpn summary` — Leaf може прийняти 5000 префіксів, поки 100% маршрутів певного тенанта не імпортовані або позбавлені `0x0603` RMAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Вбудуйте 5-кроковий скрипт верифікації у шлюзи до та після зміни разом із `checkpoint pre-cutover`; якщо будь-який тенант провалює перевірку готовності Type 2/3/5 у вікні змін, негайно виконайте `rollback running-config checkpoint pre-cutover`.'
        }
      ],
      cliTitles: [
        'Синтетичне багатомаршрутне захоплення EVPN для Principal-вправи інтерпретації (Simulated evidence)',
        'Команди верифікації апаратної готовності на Leaf-3 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): із 4-маршрутного захоплення підтверджено, що Leaf-3 готовий до Symmetric IRB до `10.10.10.50/32` (Route A, переїхав один раз `Seq:1`, vPC VIP `10.255.254.1`), готовий до L2 BUM у VNI `10010` (Route C), готовий до виходу WAN через Border-1 PIP `10.255.1.21` (Route D) і обмежений L2-комутацією для `0050.5689.3303` у VNI `10020` (Route B, без IP/L3VNI).',
      comparisonTable: {
        title: 'Ключ розвʼязку вправи: інтерпретація маршрутів A–D на Leaf-3',
        headers: ['Маршрут', 'Тип і масштаб', 'Належність до тенанта / VNI', 'Готовність до пересилання та архітектурний висновок'],
        rows: [
          ['Route A', 'Type 2 MAC/IP (`/272`)', 'L2VNI `10010` + VRF L3VNI `50001`', 'Готовий для L2 + L3 `/32` Symmetric IRB; VM перемістилась (`Seq:1`) на vPC Anycast VTEP (`0200.0aff.fe01`)'],
          ['Route B', 'Type 2 MAC-only (`/216`)', 'Лише L2VNI `10020`', 'Готова лише L2-комутація; IP/L3VNI не анонсовано (хост мовчить на L3 або VLAN 20 без IRB SVI)'],
          ['Route C', 'Type 3 IMET (`/88`)', 'L2VNI `10010`', 'Ingress Replication BUM готовий до vPC Anycast VTEP `10.255.254.1`'],
          ['Route D', 'Type 5 IP Prefix (`/224`)', 'Лише VRF L3VNI `50001`', 'Маршрут `0.0.0.0/0` готовий через Border-1 PIP (`10.255.1.21` + System RMAC, активний `advertise-pip`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У багатомаршрутному дампі Route A (`/272`) має `NH: 10.255.254.1` і `Label: 10010/50001`, але маршрут `0.0.0.0/0` Route D має статус `* i` (без `>`)',
          causes: [
            'Loopback `advertise-pip` Border-1 (`10.255.1.21`) не анонсовано в underlay OSPF/IS-IS/eBGP, хоча Anycast VIP (`10.255.254.1`) анонсований.',
            'Leaf-3 бачить `10.255.254.1` (Route A працює), але позначає Route D `(inaccessible)` через відсутність `10.255.1.21` у default VRF.'
          ],
          resolution: [
            'Виконайте `show ip route 10.255.1.21` на Leaf-3, щоб перевірити досяжність Primary IP Border-1 в underlay.',
            'Переконайтеся, що основна IP (`/32`) на `loopback1` анонсується в underlay IGP/BGP поруч із вторинним Anycast VIP.'
          ]
        },
        {
          symptom: 'Хост `0050.5689.3303` (Route B) пінгує сусідів у VLAN 20 на Leaf-3, але не досягає `10.10.10.50` (Route A) у VLAN 10',
          causes: [
            'Route B є MAC-only (`/216`, одна мітка `10020`, один RT `65100:10020`): або у VLAN 20 немає Anycast Gateway SVI у `TENANT-A`, або хост не робив ARP до шлюзу.',
            'Без тенантного VRF SVI на своєму Leaf хост не може вийти в L3VNI `50001`, а віддалені Leaf не мають `/32` маршруту повернення.'
          ],
          resolution: [
            'Перевірте `interface Vlan20` на Leaf хоста: має бути `vrf member TENANT-A` і `fabric forwarding mode anycast-gateway`.',
            'Ініціюйте ARP до Anycast Gateway від хоста й перевірте оновлення Route B до подвійного `/272` MAC/IP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час аналізу `show bgp l2vpn evpn` із Route A (`/272`, `10010/50001`) та Route B (`/216`, `10020`), яка миттєва операційна різниця між цими двома вузлами?',
          a: 'B1-B2: Вузол A має анонсовану і L2-, і L3-досяжність хоста для Symmetric IRB, тоді як вузол B наразі має лише L2 MAC-комутацію. Деталі Senior: Route A несе IP, подвійні мітки (`10010/50001`), подвійні RT і Router MAC (`0x0603`), забезпечуючи маршрутизацію в `L3VNI 50001`. Route B не має IP/L3VNI/RMAC — або це L2-only VLAN, або хост ще не робив ARP до шлюзу.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як із єдиного дампу таблиці BGP EVPN зрозуміти, що фабрика використовує vPC Anycast VTEP з `advertise-pip` на Border Leaf?',
          a: 'B1-B2: Маршрути Type 2 використовують спільний Anycast VIP і Virtual RMAC (`0200.xxxx.xxxx`), Types 1/4 відсутні, а Type 5 використовують унікальні PIP Border і System RMAC. Деталі Senior: Зіставлення Route A (`NH 10.255.254.1`, `RMAC 0200.0aff.fe01`) із Route D (`NH 10.255.1.21`, `RMAC 5000.0001.0021`) за відсутності Types 1/4 однозначно ідентифікує NX-OS vPC Anycast VTEP із `advertise virtual-rmac` і `advertise-pip`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У Route C вправи (`[3]:[0]:[32]:[10.255.254.1]/88`) чому немає запису Route Type 3 для VNI `10020`, хоча хост `0050.5689.3303` у VNI `10020` уже є в Route B?',
          a: 'B1-B2: Або VNI `10020` використовує underlay multicast (`mcast-group`) замість Ingress Replication, або його Type 3 відфільтровано. Деталі Senior: Якщо для VNI `10020` налаштовано underlay PIM ASM/Bidir multicast (`mcast-group`), NX-OS будує дерева BUM через PIM/IGMP і законно не генерує Type 3 IMET для `10020`, навіть коли сусідній VNI `10010` працює на Ingress Replication.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час перевірки перемикання `show bgp l2vpn evpn summary` показує `PfxRcd = 12,400`, але команди додатків повідомляють про нульову між-VLAN звʼязність. Яка перевірка з 3 команд доведе готовність пересилання?',
          a: 'B1-B2: Перевірте `show bgp l2vpn evpn <host-ip>` на імпорт L3VNI RT і RMAC, `show ip route vrf <tenant>` на `/32` і зовнішні префікси та `show nve peers` на стан Up тунелів VTEP. Деталі Senior: Лічильники префіксів сусіда не доводять локального імпорту чи апаратної суміжності — потрібне підтвердження `Imported to: [VRF]`, `ENCAP:8` + `RMAC`, наявності `/32` і `/0` у RIB та `nve peers Up`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 10-хвилинна вправа з розслідування багатомаршрутного інциденту EVPN',
        objectives: [
          'Визначати топологію тенантів, режим BUM, vPC проти ESI-MH та `advertise-pip` суто з виводу BGP/L2RIB',
          'Виявляти приховані збої L3VNI, underlay PIP і MAC-only за чотирма одночасними маршрутами'
        ],
        steps: [
          'Проаналізуйте Routes A–D із наведеного захоплення й випишіть усі L2VNI, L3VNI, VTEP IP та RMAC.',
          'Передбачте, що зламається, якщо `10.255.1.21/32` відфільтрують в underlay за збереження досяжності `10.255.254.1/32`.',
          'Передбачте, що станеться, коли `0050.5689.3303` надішле ARP-запит до `10.10.20.1` у VLAN 20 (з налаштованим `vrf TENANT-A`).'
        ]
      }
    },
    {
      title: 'Zaawansowane ćwiczenia z interpretacji tabel EVPN: analiza przynależności do najemcy i gotowości przekazywania',
      designBrief:
        'Zsyntetyzuj wiedzę z Modułu E w realistycznych ćwiczeniach interpretacji wielotrasowych zrzutów `show bgp l2vpn evpn` i `show l2route evpn`, wnioskując o przynależności do najemców, gotowości VNI oraz dokładnych ścieżkach pakietów.',
      overview:
        'Podczas incydentu krytycznego poziomu Principal lub panelu architektonicznego rzadko pada pytanie „czym jest Route Type 3?” — otrzymujesz 25-linijkowy zrzut `show bgp l2vpn evpn` oraz `show l2route evpn` i pytanie: **Którzy najemcy są zdrowi, które hosty mogą komunikować się w L2 vs routować w L3, którędy naprawdę idzie ruch i dlaczego jeden przepływ zawodzi?** Ten moduł zamykający ćwiczy szybką dedukcję na mieszanych tabelach z **Type 2 MAC-only (`/216`)**, **Type 2 MAC/IP (`/272`)**, **Type 3 IMET (`/88`)**, **Type 5 IP Prefix (`/224`)**, **`0x0600` Mobility**, **`0x0603` RMAC** i flagami L2RIB.',
      keyConcepts: [
        {
          term: 'Metoda Ćwiczenia 1: odtwarzanie topologii i najemców z RT oraz etykiet',
          detail: 'Widząc wpis z `RT:65100:10010` + `RT:65100:50001` dla `0050.5689.1101 / 10.10.10.50` (`Label: 10010/50001`), od razu wnioskujesz: host należy do **L2VNI 10010** wewnątrz **Tenant VRF L3VNI 50001**, ARP jest rozwiązany, routing Symmetric IRB `/32` i tłumienie ARP są gotowe. Natomiast `0050.5689.3303` jako `/216` z `Label: 10020` i `RT:65100:10020` oznacza **wyłącznie** gotowość przełączania L2 w L2VNI 10020 bez żadnego `/32` Symmetric IRB!'
        },
        {
          term: 'Metoda Ćwiczenia 2: wykrywanie ukrytych anomalii Next-Hop, RMAC i `advertise-pip`',
          detail: 'Porównując `Next Hop: 10.255.254.1` (`Router MAC: 0200.0aff.fe01`) w Type 2 z `Next Hop: 10.255.1.21` (`Router MAC: 5000.0001.0021`) w Type 5 `[5]:[0]:[0]:[0]:[0.0.0.0]/224`, od razu widzisz: fabryka działa w **vPC Anycast VTEP** (`10.255.254.1`) z **`advertise virtual-rmac`** dla serwerów oraz **`advertise-pip`** na Border Leaf-1 (`10.255.1.21`) dla wyjścia domyślnego.'
        },
        {
          term: 'Metoda Ćwiczenia 3: izolowanie błędów niezaimportowania i cichych hostów między tabelami',
          detail: 'Jeśli `10.10.10.50` ma `*>i` na Leaf-3 (`Label: 10010/50001`, `Next Hop: 10.255.254.1`), a `show ip route vrf TENANT-A 10.10.10.50` dopasowuje `10.10.10.0/24` przez `10.255.1.21` zamiast `/32`, od razu wiesz, że na Leaf-3 brakuje `ENCAP:8`/`0x0603`, `route-target import 65100:50001 evpn` lub `member vni 50001 associate-vrf`!'
        }
      ],
      architectureDetails: [
        {
          title: 'Ustrukturyzowana 5-pytaniowa lista kontrolna dedukcji',
          detail: 'Dla każdego zrzutu wielotrasowego EVPN odpowiedz kolejno: (1) **Jaki tryb fabryki?** (brak Types 1/4 = vPC/pojedyncze; obecne Types 1/4 = ESI-MH); (2) **Jakie L2VNI i L3VNI istnieją?** (sprawdź etykiety i RT); (3) **Czy BUM jest gotowy?** (Type 3 IMET `Tunnel Type 6` per IR L2VNI); (4) **Czy L3 Symmetric IRB jest gotowy?** (Type 2 `/272` podwójna etykieta + `0x0603` + `0x030c` + Type 5); (5) **Czy są anomalie ścieżek/mobilności?** (`Seq`, `Dup`, `(inaccessible)`, brak `>`).'
        },
        {
          title: 'Kryteria akceptacji gotowości przekazywania',
          detail: 'Nigdy nie potwierdzaj gotowości migracji najemcy wyłącznie na podstawie `Established` w BGP: akceptacja wymaga zweryfikowanych tras Type 2 `/272` z dwiema etykietami + RMAC, peerów Type 3 IMET w `show nve peers Up` (dla IR), tras Type 5 w `show ip route vrf` oraz zera wpisów `Dup` i `(inaccessible)`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie polegaj wyłącznie na licznikach `PfxRcd` w `show bgp l2vpn evpn summary` podczas weryfikacji cięcia — Leaf może odebrać 5000 prefiksów, podczas gdy 100% tras danego najemcy pozostaje niezaimportowanych lub bez `0x0603` RMAC.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wbuduj 5-etapowy skrypt weryfikacji w bramki przed i po zmianie wraz z `checkpoint pre-cutover`; jeśli jakikolwiek najemca nie przejdzie kontroli gotowości Type 2/3/5 w oknie serwisowym, natychmiast uruchom `rollback running-config checkpoint pre-cutover`.'
        }
      ],
      cliTitles: [
        'Syntetyczne przechwycenie wielotrasowe EVPN do ćwiczenia interpretacji Principal (Simulated evidence)',
        'Polecenia weryfikacji gotowości sprzętowej na Leaf-3 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): z przechwycenia 4 tras wynika, że Leaf-3 jest gotowy do Symmetric IRB do `10.10.10.50/32` (Route A, przeniesiony raz `Seq:1`, vPC VIP `10.255.254.1`), gotowy do L2 BUM w VNI `10010` (Route C), gotowy do wyjścia WAN przez Border-1 PIP `10.255.1.21` (Route D) oraz ograniczony wyłącznie do L2 dla `0050.5689.3303` w VNI `10020` (Route B, brak IP/L3VNI).',
      comparisonTable: {
        title: 'Klucz rozwiązania ćwiczenia: interpretacja tras A–D na Leaf-3',
        headers: ['Trasa', 'Typ i zakres', 'Przynależność do najemcy / VNI', 'Gotowość przekazywania i wniosek architektoniczny'],
        rows: [
          ['Route A', 'Type 2 MAC/IP (`/272`)', 'L2VNI `10010` + VRF L3VNI `50001`', 'Gotowy dla L2 + L3 `/32` Symmetric IRB; VM przeniesiona (`Seq:1`) na vPC Anycast VTEP (`0200.0aff.fe01`)'],
          ['Route B', 'Type 2 MAC-only (`/216`)', 'Wyłącznie L2VNI `10020`', 'Gotowe tylko przełączanie L2; brak IP/L3VNI (host milczy w L3 lub VLAN 20 bez IRB SVI)'],
          ['Route C', 'Type 3 IMET (`/88`)', 'L2VNI `10010`', 'Ingress Replication BUM gotowy do vPC Anycast VTEP `10.255.254.1`'],
          ['Route D', 'Type 5 IP Prefix (`/224`)', 'Wyłącznie VRF L3VNI `50001`', 'Trasa domyślna `0.0.0.0/0` gotowa przez Border-1 PIP (`10.255.1.21` + System RMAC, aktywne `advertise-pip`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W zrzucie wielotrasowym Route A (`/272`) ma `NH: 10.255.254.1` i `Label: 10010/50001`, lecz trasa `0.0.0.0/0` Route D ma status `* i` (brak `>`)',
          causes: [
            'Loopback `advertise-pip` z Border-1 (`10.255.1.21`) został pominięty w rozgłaszaniu underlay OSPF/IS-IS/eBGP, choć Anycast VIP (`10.255.254.1`) jest rozgłaszany.',
            'Leaf-3 osiąga `10.255.254.1` poprawnie (Route A działa), ale oznacza Route D jako `(inaccessible)` z powodu braku `10.255.1.21` w default VRF.'
          ],
          resolution: [
            'Uruchom `show ip route 10.255.1.21` na Leaf-3, aby sprawdzić osiągalność Primary IP Border-1 w underlay.',
            'Upewnij się, że podstawowy adres IP (`/32`) na `loopback1` jest rozgłaszany w underlay IGP/BGP obok drugorzędnego Anycast VIP.'
          ]
        },
        {
          symptom: 'Host `0050.5689.3303` (Route B) pinguje sąsiadów w VLAN 20 na Leaf-3, lecz nie może osiągnąć `10.10.10.50` (Route A) w VLAN 10',
          causes: [
            'Route B jest MAC-only (`/216`, pojedyncza etykieta `10020`, jeden RT `65100:10020`): VLAN 20 nie ma Anycast Gateway SVI w `TENANT-A` albo host nie wysłał ARP do bramy.',
            'Bez VRF SVI najemcy na swoim Leaf host nie wejdzie do L3VNI `50001`, a zdalne Leaf nie mają trasy powrotnej `/32`.'
          ],
          resolution: [
            'Sprawdź `interface Vlan20` na Leaf hosta: musi zawierać `vrf member TENANT-A` i `fabric forwarding mode anycast-gateway`.',
            'Wyzwól ARP do Anycast Gateway z hosta i potwierdź przejście Route B do dwuetykietowego `/272` MAC/IP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Analizując `show bgp l2vpn evpn` zawierające Route A (`/272`, `10010/50001`) i Route B (`/216`, `10020`), jaka natychmiastowa różnica operacyjna dzieli oba punkty końcowe?',
          a: 'B1-B2: Punkt A ma rozgłoszoną zarówno osiągalność L2, jak i L3 hosta dla Symmetric IRB, podczas gdy punkt B ma obecnie rozgłoszone jedynie przełączanie L2 MAC. Szczegóły Senior: Route A przenosi IP, dwie etykiety (`10010/50001`), dwa RT i Router MAC (`0x0603`), umożliwiając routing w `L3VNI 50001`. Route B nie ma IP/L3VNI/RMAC — to albo VLAN wyłącznie L2, albo host jeszcze nie wysłał ARP do bramy.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak na podstawie jednego zrzutu tabeli BGP EVPN rozpoznać, że fabryka używa vPC Anycast VTEP z `advertise-pip` na Border Leaf?',
          a: 'B1-B2: Trasy Type 2 używają współdzielonego Anycast VIP i Virtual RMAC (`0200.xxxx.xxxx`), Types 1/4 nie występują, a trasy Type 5 używają unikalnych PIP Border oraz System RMAC. Szczegóły Senior: Zestawienie Route A (`NH 10.255.254.1`, `RMAC 0200.0aff.fe01`) z Route D (`NH 10.255.1.21`, `RMAC 5000.0001.0021`) przy braku Types 1/4 jednoznacznie wskazuje na Cisco NX-OS vPC Anycast VTEP z `advertise virtual-rmac` i `advertise-pip`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego w Route C z ćwiczenia (`[3]:[0]:[32]:[10.255.254.1]/88`) brakuje wpisu Route Type 3 dla VNI `10020`, mimo że host `0050.5689.3303` z VNI `10020` widnieje w Route B?',
          a: 'B1-B2: Albo VNI `10020` używa underlay multicast (`mcast-group`) zamiast Ingress Replication, albo jego trasa Type 3 została odfiltrowana. Szczegóły Senior: Jeśli VNI `10020` skonfigurowano pod underlay PIM ASM/Bidir multicast (`mcast-group`), NX-OS buduje drzewa BUM przez PIM/IGMP i prawidłowo nie generuje tras Type 3 IMET dla `10020`, nawet gdy sąsiedni VNI `10010` używa Ingress Replication.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas weryfikacji wdrożenia `show bgp l2vpn evpn summary` pokazuje `PfxRcd = 12,400`, lecz zespoły aplikacyjne zgłaszają brak łączności między VLAN. Jakie 3 polecenia udowodnią gotowość przekazywania?',
          a: 'B1-B2: Sprawdź `show bgp l2vpn evpn <host-ip>` pod kątem importu L3VNI RT i RMAC, `show ip route vrf <tenant>` pod kątem `/32` i prefiksów zewnętrznych oraz `show nve peers` pod kątem stanu Up tuneli VTEP. Szczegóły Senior: Liczniki prefiksów sąsiada nie dowodzą lokalnego importu ani przyległości sprzętowej — wymagane jest potwierdzenie `Imported to: [VRF]`, `ENCAP:8` + `RMAC`, tras `/32` i `/0` w RIB oraz `nve peers Up`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 10-minutowe ćwiczenie analizy wielotrasowego incydentu EVPN',
        objectives: [
          'Wydedukować topologię najemców, tryb BUM, vPC vs ESI-MH oraz `advertise-pip` wyłącznie z wyników BGP/L2RIB',
          'Wskazać ukryte awarie L3VNI, underlay PIP i MAC-only na czterech jednoczesnych trasach'
        ],
        steps: [
          'Przeanalizuj trasy Routes A–D z powyższego zrzutu i wypisz wszystkie L2VNI, L3VNI, VTEP IP oraz RMAC.',
          'Przewidź, co przestanie działać, jeśli `10.255.1.21/32` zostanie odfiltrowane w underlay przy zachowaniu osiągalności `10.255.254.1/32`.',
          'Przewidź, co się stanie, gdy `0050.5689.3303` wyśle żądanie ARP do `10.10.20.1` w VLAN 20 (ze skonfigurowanym `vrf TENANT-A`).'
        ]
      }
    }
  );

})();
