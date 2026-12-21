// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module F Localization (15 Topics)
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
    'evpn-tenant-irb',
    {
      name: 'Сегментація орендарів, L2VNI/L3VNI та IRB',
      summary:
        'Мультитенантна ізоляція VRF, локальне відображення VLAN-на-L2VNI, транзитна архітектура L3VNI associate-vrf, Distributed Anycast Gateway, механіка Asymmetric проти Symmetric IRB, 20 покрокових анотованих маршрутів пакетів (Packet Walk #01–#20), route leaking спільних сервісів, інтеграція NGFW, dual-stack IPv6 IRB і діагностика збоїв.'
    },
    {
      name: 'Segmentacja najemców, L2VNI/L3VNI i IRB',
      summary:
        'Wielonajemcza izolacja VRF, lokalne mapowanie VLAN-na-L2VNI, architektura tranzytowa L3VNI associate-vrf, Distributed Anycast Gateway, mechanika Asymmetric vs Symmetric IRB, 20 szczegółowych ścieżek pakietów (Packet Walk #01–#20), route leaking usług współdzielonych, integracja NGFW, dual-stack IPv6 IRB oraz diagnostyka awarii.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-irb-tenant-vrf-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-tenant-vrf-architecture',
    {
      title: 'Архітектура Tenant VRF у BGP EVPN: індивідуальні RD/RT, ізоляція FIB і розділення Control Plane',
      designBrief:
        'Спроєктуйте жорстку мультитенантну ізоляцію Layer 3 у фабриці Nexus 9000 EVPN-VXLAN за допомогою окремих VRF для орендарів, унікальних Route Distinguisher, спрямованих Route Target та апаратного розділення таблиць FIB.',
      overview:
        'У мультитенантній фабриці EVPN-VXLAN екземпляри **Virtual Routing and Forwarding (VRF)** розділяють перекривні адресні простори RFC 1918 та забезпечують сувору ізоляцію пересилання поверх спільного underlay Leaf-Spine. Кожен VRF орендаря (`vrf context VRF_CORP`, `vrf context VRF_PCI`) підтримує незалежну IPv4/IPv6 RIB, таблицю суміжностей і апаратний індекс FIB у Cloud Scale ASIC, дозволяючи мережам `10.10.10.0/24` у **VRF-A** (`VRF_CORP`) та **VRF-B** (`VRF_PCI`) співіснувати на одному Leaf без колізій. У control plane BGP EVPN **Route Distinguisher (RD)** гарантує унікальність перекривних NLRI у глобальній таблиці BGP, тоді як **Route Target (RT)** визначає політики імпорту та експорту маршрутів.',
      keyConcepts: [
        {
          term: 'Розділення Control Plane: RD проти RT у Tenant VRF',
          detail: '**Route Distinguisher (RD)** (`rd auto` формує `<BGP-Router-ID>:<VRF-ID>` або `<VNI>`) додає 8-байтовий дискримінатор, щоб однакові префікси (`10.10.10.0/24` у `VRF-A` та `VRF-B`) залишалися різними у BGP Type-2 і Type-5 NLRI. **Route Target (RT)** (`65100:50001` проти `65100:50002`) є BGP Extended Community, яка керує імпортом префіксів у локальну VRF RIB.'
        },
        {
          term: 'Апаратне розділення FIB та суміжностей',
          detail: 'У Cisco Nexus 9000 Cloud Scale ASIC кожному VRF призначається внутрішній апаратний **VRF ID (індекс таблиці)**. Кожен L3-пошук хешує `{VRF_ID, Dest_IP}`, гарантуючи, що пакет із SVI у `VRF_CORP` ніколи не зіставиться з маршрутом у `VRF_PCI` без явного RT route-leaking.'
        },
        {
          term: 'Overlay VRF проти Underlay Default VRF',
          detail: '**Default VRF** (і опціональний `management` VRF) переносить underlay loopback-адреси (`10.255.0.0/24`, `10.255.1.0/24`), underlay-лінки OSPF/IS-IS/eBGP та зовнішні тунельні адреси NVE. Робочі навантаження орендарів не повинні міститися в default VRF за наявності вимог мультитенантності.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ієрархія RD/RT для IP-VRF проти MAC-VRF',
          detail: 'EVPN розмежовує **MAC-VRF** (Layer 2 EVI на кожен L2VNI у `evpn -> vni <l2vni> l2`) та **IP-VRF** (Layer 3 `vrf context`, привʼязаний до L3VNI). Хостові маршрути Type-2 MAC/IP несуть одночасно RT для L2VNI (заповнення таблиць MAC) та RT для IP-VRF (коли Symmetric IRB експортує `/32` маршрути у VRF).'
        },
        {
          title: 'Експорт із VRF у BGP L2VPN EVPN',
          detail: 'У секції `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` команда `advertise l2vpn evpn` змушує NX-OS експортувати локальні connected, статичні та динамічні префікси в `address-family l2vpn evpn` як маршрути **EVPN Route Type-5 (IP Prefix)** із тегами RT і L3VNI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Використання `route-target both auto` працює безперебійно лише в єдиному BGP ASN (iBGP) або при узгодженому формуванні `auto`. У фабриках eBGP Spine-Leaf, де кожен Leaf має власний ASN, `auto` породжує різні `ASN:VNI` цілі й блокує імпорт без явних `route-target both 65100:50001`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед створенням нового VRF або зміною політик RT зніміть `checkpoint pre-vrf-tenant`. У разі випадкового витоку маршрутів між орендарями видаліть хибний рядок `route-target import` або виконайте `rollback running-config checkpoint pre-vrf-tenant`.'
        },
          'Передумова та ризик: перед розгортанням VRF тенанта переконайтеся в унікальності RD/RT і правильності прив’язки L3VNI associate-vrf, щоб не допустити витоків між тенантами.'
        ],
      cliTitles: [
        'Контексти Tenant VRF з окремими RD/RT та експортом BGP EVPN (Simulated evidence)',
        'Перевірка ізоляції Tenant VRF, RD, RT та окремих таблиць FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrf VRF_CORP detail` показує `VNI: 50001`, унікальний `RD` (`10.255.0.11:3`) та `Import/Export VPN Route-Targets` (`65100:50001`). `show ip route vrf VRF_CORP` і `show ip route vrf VRF_PCI` незалежно утримують `10.10.10.0/24` без перетинання, а `show bgp l2vpn evpn` розрізняє їх через різні RD.',
      comparisonTable: {
        title: 'Ідентифікатори Control Plane та обладнання для Tenant VRF у NX-OS',
        headers: ['Ідентифікатор', 'Область дії', 'Призначення в EVPN-VXLAN', 'Чи дозволено перетин між орендарями?'],
        rows: [
          ['Назва VRF і апаратний VRF ID', 'Локально на Leaf', 'Розділяє локальні RIB, ARP/ND та пошук FIB у ASIC', 'Ні (кожен VRF має унікальний локальний ID)'],
          ['Route Distinguisher (RD)', 'Глобальний BGP NLRI', 'Робить перекривні IP/MAC-префікси унікальними в BGP', 'Ні (має відрізнятися на VRF або VTEP+VRF)'],
          ['Route Target (RT)', 'BGP Extended Community', 'Керує імпортом/експортом Type-2 і Type-5 у VRF', 'Ні (крім навмисного route-leaking)'],
          ['L3VNI (`vni 50001`)', 'Заголовок VXLAN у фабриці', 'Визначає цільовий IP-VRF під час декапсуляції на VTEP', 'Ні (1:1 на кожен VRF орендаря)'],
          ['Префікс орендаря (`10.10.10.0/24`)', 'Усередині VRF', 'Підмережа навантажень у межах домену маршрутизації', 'Так (повна ізоляція між різними VRF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалена підмережа є в `show bgp l2vpn evpn` на Leaf-1, але відсутня в `show ip route vrf VRF_CORP`',
          causes: [
            'Пропущено `route-target import <ASN>:<L3VNI> evpn` у `vrf context VRF_CORP -> address-family ipv4 unicast` на Leaf-1.',
            'Spine Route Reflector відкинув маршрут Type-5/Type-2, бо на RR без локальних VRF не налаштовано `retain route-target all`.'
          ],
          resolution: [
            'Перевірте однакові `route-target both 65100:50001` та `route-target both 65100:50001 evpn` на всіх Leaf із `VRF_CORP`.',
            'Додайте `retain route-target all` у `address-family l2vpn evpn` на Spine RR та перевірте `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Перекривні префікси `10.10.10.0/24` із `VRF_CORP` і `VRF_PCI` перезаписують один одного в BGP',
          causes: [
            'Адміністратор задав однаковий статичний `rd` у обох контекстах VRF.',
            'Експортний route-map помилково призначив однаковий RT обом VRF.'
          ],
          resolution: [
            'Використовуйте `rd auto` (або унікальні `<Router-ID>:<VRF-Index>`) у кожному `vrf context`.',
            'Перевірте `show bgp l2vpn evpn route-type 5`, переконавшись у різних RD і RT для кожного VRF.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція Tenant VRF із перекривними підмережами RFC 1918',
        objectives: [
          'Розгорнути `VRF_CORP` (L3VNI 50001) і `VRF_PCI` (L3VNI 50002) на Leaf-1 і Leaf-2 із перекривною мережею `10.10.10.0/24`',
          'Перевірити унікальність RD у BGP EVPN та повну ізоляцію апаратних таблиць FIB у NX-OS'
        ],
        steps: [
          'Налаштуйте `vrf context VRF_CORP` (`vni 50001`, `rd auto`, RT `65100:50001`) та `vrf context VRF_PCI` (`vni 50002`, `rd auto`, RT `65100:50002`) на Leaf-1 і Leaf-2.',
          'Увімкніть `advertise l2vpn evpn` у `router bgp 65100` для обох VRF та переконайтеся через `show bgp l2vpn evpn` у наявності двох різних записів RD для `10.10.10.0/24`.',
          'Перевірте, що `ping 10.10.10.11 vrf VRF_CORP` досягає `Host-A1`, тоді як `VRF_PCI` розвʼязує лише `Host-B1` (`0050.5600.1011`).'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо мультитенантним фабрикам EVPN потрібні одночасно Route Distinguisher (RD) і Route Target (RT) для кожного VRF?',
          a: 'B1-B2: RD робить перекривні IP-адреси клієнтів унікальними в BGP, а RT визначає, який VRF приймає ці маршрути. Деталі Senior: За RFC 4364 та RFC 7432 8-байтовий RD є частиною ключа BGP NLRI, тому `10.10.10.0/24` у `VRF_CORP` і `VRF_PCI` не перезаписують один одного в Loc-RIB. RT — це Extended Community для фільтрації імпорту/експорту в локальні IP-VRF і MAC-VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `route-target both auto` не працює в eBGP Spine-Leaf фабриках, де кожен Leaf має власний приватний ASN?',
          a: 'B1-B2: Автогенеровані Route Target включають BGP ASN комутатора, тому Leaf із різними ASN створюють несумісні цілі. Деталі Senior: У NX-OS `auto` будує RT як `<local-BGP-ASN>:<VNI>`. Якщо Leaf-1 має AS 65101, а Leaf-2 — AS 65102, Leaf-1 експортує `65101:50001`, а Leaf-2 очікує `65102:50001`, блокуючи імпорт без явних спільних RT (наприклад, `65100:50001`).',
          difficulty: 'Senior'
        },
        {
          q: 'Яка практична різниця між `route-target both 65100:50001` та `route-target both 65100:50001 evpn` у `vrf context` NX-OS?',
          a: 'B1-B2: Без ключового слова `evpn` Route Target застосовується лише до класичного VPNv4/VPNv6, а не до маршрутів BGP EVPN. Деталі Senior: У NX-OS `route-target import/export <ASN>:<id>` керує AFI 1 / SAFI 128 (MPLS VPNv4), тоді як додавання `evpn` привʼязує RT до AFI 25 / SAFI 70 (L2VPN EVPN). Відсутність `evpn` блокує імпорт маршрутів EVPN Type-2 `/32` і Type-5 у VRF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `advertise l2vpn evpn` у `router bgp -> vrf <name>` взаємодіє з EVPN Route Type-2 проти Type-5?',
          a: 'B1-B2: `advertise l2vpn evpn` передає IP-таблицю маршрутизації VRF орендаря в BGP EVPN як маршрути Type-5 IP Prefix. Деталі Senior: Хостові `/32` Type-2 MAC/IP генеруються L2RIB із локального ARP/ND snooping на SVI й несуть обидва RT автоматично. Натомість підмережі (`/24`), статичні маршрути та зовнішній eBGP у VRF потребують `advertise l2vpn evpn` для експорту як Type-5 NLRI за RFC 9136.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura Tenant VRF w BGP EVPN: indywidualne RD/RT, izolacja FIB i separacja Control Plane',
      designBrief:
        'Zaprojektuj rygorystyczną wielonajemczą izolację Layer 3 w fabryce Nexus 9000 EVPN-VXLAN przy użyciu osobnych VRF najemców, unikalnych Route Distinguisher, kierunkowych Route Target oraz sprzętowego partycjonowania FIB.',
      overview:
        'W wielonajemczej fabryce EVPN-VXLAN instancje **Virtual Routing and Forwarding (VRF)** rozdzielają nakładające się przestrzenie RFC 1918 i wymuszają ścisłą izolację przekazywania nad wspólnym underlay Leaf-Spine. Każdy VRF najemcy (`vrf context VRF_CORP`, `vrf context VRF_PCI`) utrzymuje niezależną tablicę IPv4/IPv6 RIB, tablicę sąsiedztw i indeks sprzętowy FIB w Cloud Scale ASIC, pozwalając sieciom `10.10.10.0/24` w **VRF-A** (`VRF_CORP`) i **VRF-B** (`VRF_PCI`) współistnieć na tym samym Leafie bez kolizji. W control plane BGP EVPN **Route Distinguisher (RD)** zapewnia unikalność nakładających się NLRI, natomiast **Route Target (RT)** steruje importem i eksportem tras.',
      keyConcepts: [
        {
          term: 'Separacja Control Plane: RD vs RT w Tenant VRF',
          detail: '**Route Distinguisher (RD)** (`rd auto` tworzy `<BGP-Router-ID>:<VRF-ID>` lub `<VNI>`) dodaje 8-bajtowy wyróżnik, aby identyczne prefiksy (`10.10.10.0/24` w `VRF-A` i `VRF-B`) pozostały odrębne w BGP Type-2 i Type-5 NLRI. **Route Target (RT)** (`65100:50001` vs `65100:50002`) to BGP Extended Community kontrolujące import do lokalnego VRF RIB.'
        },
        {
          term: 'Sprzętowe partycjonowanie FIB i sąsiedztw',
          detail: 'W układach Cisco Nexus 9000 Cloud Scale ASIC każdy VRF otrzymuje wewnętrzny sprzętowy **VRF ID (indeks tablicy)**. Każde wyszukiwanie L3 haszuje `{VRF_ID, Dest_IP}`, gwarantując, że pakiet z SVI w `VRF_CORP` nigdy nie dopasuje trasy z `VRF_PCI` bez jawnego RT route-leaking.'
        },
        {
          term: 'Overlay VRF vs Underlay Default VRF',
          detail: '**Default VRF** (oraz opcjonalny `management` VRF) przenosi adresy loopback underlay (`10.255.0.0/24`, `10.255.1.0/24`), łącza OSPF/IS-IS/eBGP underlay i zewnętrzne punkty końcowe NVE. Ruch najemców nie może trafiać do default VRF przy wymaganiu wielonajemczości.'
        }
      ],
      architectureDetails: [
        {
          title: 'Hierarchia RD/RT dla IP-VRF vs MAC-VRF',
          detail: 'EVPN rozdziela **MAC-VRF** (Layer 2 EVI na każdy L2VNI w `evpn -> vni <l2vni> l2`) od **IP-VRF** (Layer 3 `vrf context` powiązany z L3VNI). Trasy hostowe Type-2 MAC/IP przenoszą jednocześnie RT dla L2VNI (zasilenie tablic MAC) oraz RT dla IP-VRF (gdy Symmetric IRB eksportuje trasy `/32` do VRF).'
        },
        {
          title: 'Eksport z VRF do BGP L2VPN EVPN',
          detail: 'W sekcji `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` polecenie `advertise l2vpn evpn` nakazuje NX-OS eksportować lokalne trasy connected, statyczne i dynamiczne do `address-family l2vpn evpn` jako trasy **EVPN Route Type-5 (IP Prefix)** z tagami RT i L3VNI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Konfiguracja `route-target both auto` działa bezbłędnie tylko w jednym BGP ASN (iBGP) lub przy spójnym wyliczaniu `auto`. W fabrykach eBGP Spine-Leaf, gdzie każdy Leaf ma inny ASN, `auto` generuje rozbieżne `ASN:VNI` i blokuje import bez jawnych reguł `route-target both 65100:50001`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed utworzeniem nowego VRF lub zmianą polityk RT wykonaj `checkpoint pre-vrf-tenant`. W razie niezamierzonego wycieku tras między najemcami usuń błędny wpis `route-target import` lub użyj `rollback running-config checkpoint pre-vrf-tenant`.'
        },
          'Warunek wstępny i ryzyko: przed wdrożeniem VRF tenanta potwierdź unikalność RD/RT i poprawne powiązanie L3VNI associate-vrf, aby uniknąć wycieku ruchu między tenantami.'
        ],
      cliTitles: [
        'Konteksty Tenant VRF z odrębnymi RD/RT i eksportem BGP EVPN (Simulated evidence)',
        'Weryfikacja separacji Tenant VRF, RD, RT i oddzielnych tablic FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrf VRF_CORP detail` pokazuje `VNI: 50001`, unikalny `RD` (`10.255.0.11:3`) oraz `Import/Export VPN Route-Targets` (`65100:50001`). `show ip route vrf VRF_CORP` i `show ip route vrf VRF_PCI` niezależnie przechowują `10.10.10.0/24` bez kolizji, a `show bgp l2vpn evpn` rozróżnia je poprzez odmienne RD.',
      comparisonTable: {
        title: 'Identyfikatory Control Plane i sprzętu dla Tenant VRF w NX-OS',
        headers: ['Identyfikator', 'Zakres', 'Rola w EVPN-VXLAN', 'Czy dozwolone nakładanie między najemcami?'],
        rows: [
          ['Nazwa VRF i sprzętowy VRF ID', 'Lokalnie na Leaf', 'Rozdziela lokalne RIB, ARP/ND i wyszukiwanie FIB w ASIC', 'Nie (każdy VRF ma unikalny lokalny ID)'],
          ['Route Distinguisher (RD)', 'Globalne BGP NLRI', 'Nadaje unikalność nakładającym się prefiksom IP/MAC w BGP', 'Nie (musi się różnić per VRF lub VTEP+VRF)'],
          ['Route Target (RT)', 'BGP Extended Community', 'Steruje importem/eksportem tras Type-2 i Type-5 do VRF', 'Nie (chyba że celowy route-leaking)'],
          ['L3VNI (`vni 50001`)', 'Nagłówek VXLAN w fabryce', 'Identyfikuje docelowy IP-VRF przy dekapsulacji na VTEP', 'Nie (1:1 na każdy VRF najemcy)'],
          ['Prefiks najemcy (`10.10.10.0/24`)', 'Wewnątrz VRF', 'Podsieć obciążeń w obrębie domeny routingu', 'Tak (pełna izolacja między różnymi VRF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalna podsieć widnieje w `show bgp l2vpn evpn` na Leaf-1, ale nie pojawia się w `show ip route vrf VRF_CORP`',
          causes: [
            'Brak `route-target import <ASN>:<L3VNI> evpn` w `vrf context VRF_CORP -> address-family ipv4 unicast` na Leaf-1.',
            'Spine Route Reflector odrzucił trasę Type-5/Type-2 z powodu braku `retain route-target all` na RR bez lokalnych VRF.'
          ],
          resolution: [
            'Sprawdź zgodność `route-target both 65100:50001` oraz `route-target both 65100:50001 evpn` na wszystkich Leafach z `VRF_CORP`.',
            'Skonfiguruj `retain route-target all` w `address-family l2vpn evpn` na Spine RR i zweryfikuj `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Nakładające się prefiksy `10.10.10.0/24` z `VRF_CORP` i `VRF_PCI` nadpisują się nawzajem w BGP',
          causes: [
            'Administrator ustawił identyczny statyczny `rd` w obu kontekstach VRF.',
            'Mapa eksportu omyłkowo nadała ten sam RT obu VRF.'
          ],
          resolution: [
            'Użyj `rd auto` (lub unikalnych `<Router-ID>:<VRF-Index>`) w każdym `vrf context`.',
            'Zweryfikuj `show bgp l2vpn evpn route-type 5` i potwierdź osobne RD oraz RT dla każdego VRF.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja Tenant VRF z nakładającymi się podsieciami RFC 1918',
        objectives: [
          'Wdrożyć `VRF_CORP` (L3VNI 50001) i `VRF_PCI` (L3VNI 50002) na Leaf-1 i Leaf-2 z nakładającą się siecią `10.10.10.0/24`',
          'Zweryfikować unikalność RD w BGP EVPN i pełną izolację sprzętowych tablic FIB w NX-OS'
        ],
        steps: [
          'Skonfiguruj `vrf context VRF_CORP` (`vni 50001`, `rd auto`, RT `65100:50001`) oraz `vrf context VRF_PCI` (`vni 50002`, `rd auto`, RT `65100:50002`) na Leaf-1 i Leaf-2.',
          'Włącz `advertise l2vpn evpn` w `router bgp 65100` dla obu VRF i potwierdź przez `show bgp l2vpn evpn` obecność dwóch różnych wpisów RD dla `10.10.10.0/24`.',
          'Sprawdź, że `ping 10.10.10.11 vrf VRF_CORP` osiąga `Host-A1`, podczas gdy `VRF_PCI` rozwiązuje wyłącznie `Host-B1` (`0050.5600.1011`).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego wielonajemcze fabryki EVPN potrzebują jednocześnie Route Distinguisher (RD) i Route Target (RT) dla każdego VRF?',
          a: 'B1-B2: RD nadaje unikalność nakładającym się adresom IP klientów w BGP, a RT decyduje, który VRF odbierze daną trasę. Szczegóły Senior: Zgodnie z RFC 4364 i RFC 7432 8-bajtowy RD jest częścią klucza BGP NLRI, dzięki czemu `10.10.10.0/24` w `VRF_CORP` i `VRF_PCI` nie nadpisują się w Loc-RIB. RT to Extended Community sterujące filtrowaniem importu/eksportu w lokalnych IP-VRF i MAC-VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `route-target both auto` zawodzi w fabrykach eBGP Spine-Leaf, gdzie każdy Leaf ma własny prywatny ASN?',
          a: 'B1-B2: Automatyczne Route Target zawierają BGP ASN przełącznika, więc Leafy z różnymi ASN tworzą niezgodne cele. Szczegóły Senior: W NX-OS `auto` buduje RT jako `<local-BGP-ASN>:<VNI>`. Gdy Leaf-1 używa AS 65101, a Leaf-2 AS 65102, Leaf-1 eksportuje `65101:50001`, natomiast Leaf-2 oczekuje `65102:50001`, blokując import bez jawnych wspólnych RT (np. `65100:50001`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica między `route-target both 65100:50001` a `route-target both 65100:50001 evpn` w `vrf context` NX-OS?',
          a: 'B1-B2: Bez słowa kluczowego `evpn` Route Target dotyczy wyłącznie klasycznego VPNv4/VPNv6, a nie tras BGP EVPN. Szczegóły Senior: W NX-OS `route-target import/export <ASN>:<id>` steruje AFI 1 / SAFI 128 (MPLS VPNv4), natomiast dopisanie `evpn` wiąże RT z AFI 25 / SAFI 70 (L2VPN EVPN). Pominięcie `evpn` blokuje import tras EVPN Type-2 `/32` i Type-5 do VRF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak `advertise l2vpn evpn` w `router bgp -> vrf <name>` współdziała z EVPN Route Type-2 względem Type-5?',
          a: 'B1-B2: `advertise l2vpn evpn` publikuje tablicę routingu IP VRF najemcy do BGP EVPN jako trasy Type-5 IP Prefix. Szczegóły Senior: Trasy hostowe `/32` Type-2 MAC/IP generuje L2RIB z lokalnego podsłuchu ARP/ND na SVI i automatycznie niosą oba RT. Natomiast podsieci (`/24`), trasy statyczne i zewnętrzne trasy eBGP w VRF wymagają `advertise l2vpn evpn`, aby trafić do EVPN jako Type-5 NLRI według RFC 9136.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-irb-vlan-to-l2vni-mapping
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-vlan-to-l2vni-mapping',
    {
      title: 'Відображення VLAN-на-L2VNI: локальна значущість VLAN проти загальнофабричного 24-бітного VNID',
      designBrief:
        'Опануйте, як NX-OS відокремлює локальні 12-бітні 802.1Q VLAN ID від загальнофабричних 24-бітних L2VNI, дозволяючи повторно використовувати VLAN на окремих Leaf і синхронізувати MAC-VRF EVI.',
      overview:
        'Фундаментальним проривом масштабування VXLAN BGP EVPN є подолання межі у 4094 глобальні VLAN класичних L2-мереж. На Cisco Nexus 9000 із `feature vn-segment-vlan-based` **802.1Q VLAN ID** (`1..4094`) є лише **локальним дескриптором bridge-domain комутатора** (`vlan 10 -> vn-segment 10010`), тоді як **24-бітний L2VNI** (`10010`) є **загальнофабричним ідентифікатором домену трансляції** у заголовку VXLAN та EVPN Type-2/Type-3 NLRI. Завдяки цьому Leaf-1 може привʼязати `vlan 10` до `vn-segment 10010`, а Leaf-2 — `vlan 210` до того самого `vn-segment 10010`.',
      keyConcepts: [
        {
          term: 'Локальний VLAN проти глобального простору L2VNI',
          detail: 'Коли кадр із тегом `802.1Q VLAN 10` надходить на Leaf-1 `Eth1/1`, NX-OS знімає тег 802.1Q перед інкапсуляцією VXLAN і записує **VNI 10010** у байти 4–7 заголовка VXLAN. Віддалений VTEP не бачить `VLAN 10` у дроті — він декапсулює `VNI 10010` у свій локальний VLAN із `vn-segment 10010`.'
        },
        {
          term: 'Триточкова привʼязка L2VNI в NX-OS',
          detail: 'Активація сегмента Layer 2 потребує трьох узгоджених блоків: (1) `vlan 10 -> vn-segment 10010`, (2) `interface nve1 -> member vni 10010` з `ingress-replication protocol bgp` або `mcast-group`, та (3) `evpn -> vni 10010 l2 -> rd auto -> route-target import/export auto`.'
        },
        {
          term: 'Операційне обмеження: паритет VLAN у парі vPC',
          detail: 'Хоча незалежні Leaf можуть використовувати різні локальні VLAN ID для одного L2VNI, **пара vPC Leaf** ПОВИННА мати **ідентичний локальний VLAN ID** для `vn-segment 10010` на обох Peer-1 і Peer-2, адже vPC Peer-Link переносить кадри 802.1Q і Type-1 перевіряє відповідність VLAN-to-VNI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Автогенерація RD і RT для MAC-VRF (`evpn -> vni <id> l2`)',
          detail: 'У секції `evpn -> vni 10010 l2` NX-OS формує `rd auto` і `route-target auto` як `<ASN>:<L2VNI>`. Навіть якщо локальні VLAN ID різняться між Leaf-1 і Leaf-2 для `vn-segment 10010`, `route-target both auto` збігається, оскільки RT хешує саме **L2VNI (`10010`)**, а не номер VLAN.'
        },
        {
          title: 'Моделі VLAN-Based, Port-Based і VLAN-Aware Bundle',
          detail: 'RFC 7432 описує сервісні інтерфейси VLAN-Based, VLAN-Bundle та VLAN-Aware Bundle. Режим Cisco NX-OS `vn-segment-vlan-based` реалізує модель **1:1 VLAN-Based** (`1 VLAN : 1 Bridge Domain : 1 L2VNI`) з Ethernet Tag ID `0` у Type-2 та Type-3 NLRI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Якщо на Leaf-1 `vlan 10` привʼязано до `vn-segment 10010`, а оператор на Leaf-2 помилково привʼяже `vlan 10` до `vn-segment 10020`, комутатори або змішають неповʼязані домени L2, або мовчки відкидатимуть декапсульовані кадри.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `vn-segment` на активному VLAN перевірте `show mac address-table vlan <id>` і зніміть `checkpoint pre-l2vni-map`, оскільки зміна `vn-segment` очищає таблицю MAC мостового домену.'
        },
          'Передумова та ризик: переконайтеся в однаковому відображенні VLAN на vn-segment на всіх задіяних Leaf перед підключенням серверів; розбіжність VNI тихо ізолює сегмент L2.'
        ],
      cliTitles: [
        'Повна 3-точкова конфігурація VLAN-to-L2VNI у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка відображення VLAN-to-VNI, стану NVE Peer та EVPN MAC-VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vxlan` показує `VLAN 10 <-> VN-Segment 10010`, `show nve vni 10010` має `State: Up`, `Type: L2 [10010]`, `Mode: Control-Plane`, `BGP`, а `show l2route evpn mac evi 10010 all` виводить локальні й віддалені MAC-адреси через EVPN Type-2.',
      comparisonTable: {
        title: 'Порівняння атрибутів локального 802.1Q VLAN та загальнофабричного L2VNI',
        headers: ['Атрибут', '802.1Q VLAN (край доступу)', 'VXLAN L2VNI (фабрика overlay)'],
        rows: [
          ['Розрядність і масштаб', '12-біт (4094 придатних ID на комутатор)', '24-біт (16 777 215 сегментів на фабрику)'],
          ['Область значущості', 'Локально на комутаторі (або в парі vPC)', 'Загальнофабрично на всіх VTEP-учасниках'],
          ['Присутність у дроті underlay', 'Знімається перед інкапсуляцією VXLAN', 'Кодується в байтах 4–7 заголовка RFC 7348'],
          ['Ключ у Control Plane', 'Привʼязка до локального BD/EVI у L2RIB', 'Індексується як EVI (`vni 10010 l2`) у Type-2/Type-3'],
          ['Вимога паритету vPC', 'Має точно збігатися на обох vPC peer', 'Має точно збігатися на обох vPC peer']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости у VLAN 10 на Leaf-1 не пінгують хости у VLAN 10 на Leaf-2; `show nve vni` не показує `10010` або стан `Down`',
          causes: [
            'Пропущено `member vni 10010` під `interface nve1` або не задано `ingress-replication` / `mcast-group`.',
            'На `vlan 10` відсутній `vn-segment 10010` або `vlan 10` у стані `shutdown`.'
          ],
          resolution: [
            'Переконайтеся, що `show vlan id 10` має статус `active`, а `show vxlan` показує `10 -> 10010`.',
            'Додайте `member vni 10010` із `ingress-replication protocol bgp` під `interface nve1` та перевірте `State: Up`.'
          ]
        },
        {
          symptom: '`show bgp l2vpn evpn` отримує Type-2 MAC для VNI `10010`, але `show mac address-table vlan 10` на Leaf-1 порожня',
          causes: [
            'На Leaf-1 відсутній блок `evpn -> vni 10010 l2`, тому немає локального MAC-VRF EVI для імпорту Type-2.',
            'Route Target від Leaf-2 (`65102:10010` через eBGP `auto`) не збігається з import RT на Leaf-1.'
          ],
          resolution: [
            'Налаштуйте `evpn -> vni 10010 l2` із `rd auto` та узгодженими `route-target import/export` на Leaf-1.',
            'Перегляньте Extended Community RT у `show bgp l2vpn evpn route-type 2` і вирівняйте import targets.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Незалежні номери VLAN зі спільним L2VNI 10010',
        objectives: [
          'Звʼязати `vlan 10` на Leaf-1 та `vlan 210` на Leaf-2 з єдиним L2VNI `10010`',
          'Перевірити зняття тегу 802.1Q при інкапсуляції VXLAN та вивчення EVPN Type-2/Type-3'
        ],
        steps: [
          'На Leaf-1 задайте `vlan 10 -> vn-segment 10010`; на Leaf-2 задайте `vlan 210 -> vn-segment 10010`.',
          'Привʼяжіть `member vni 10010` під `interface nve1` і налаштуйте `evpn -> vni 10010 l2` на обох Leaf.',
          'Переконайтеся через `show nve vni 10010`, `show nve peers` та `show l2route evpn mac evi 10010 all`, що хости вільно спілкуються через L2VNI `10010`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи може Leaf-1 використовувати VLAN 10, а Leaf-2 — VLAN 210 для одного й того самого L2VNI `10010` у фабриці BGP EVPN?',
          a: 'B1-B2: Так, бо VLAN ID мають локальне значення на комутаторі, а 24-бітний L2VNI ідентифікує сегмент у всій фабриці. Деталі Senior: NX-OS знімає локальний тег 802.1Q перед інкапсуляцією VXLAN і записує `VNI 10010` у заголовок. Поки обидва Leaf привʼязують свої локальні VLAN до `vn-segment 10010`, мають `member vni 10010` на `nve1` і спільні RT в `evpn -> vni 10010 l2`, L2-комутація працює прозоро.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо в NX-OS потрібні одночасно `member vni 10010` під `interface nve1` І `vni 10010 l2` під `evpn`?',
          a: 'B1-B2: Перший блок вмикає data plane тунелю VXLAN для VNI, а другий — control plane BGP EVPN. Деталі Senior: `interface nve1 -> member vni 10010` програмує апаратну таблицю інкапсуляції/декапсуляції та реплікацію BUM (Type-3 IMET або multicast). Блок `evpn -> vni 10010 l2` створює MAC-VRF EVI, виділяє RD та задає RT для обміну Type-2 MAC-маршрутами.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається з вхідним тегом 802.1Q на транковому порту доступу, коли Leaf-1 інкапсулює кадр у VXLAN L2VNI `10010`?',
          a: 'B1-B2: Комутатор видаляє тег 802.1Q перед пакуванням кадру всередину VXLAN. Деталі Senior: Стандартна інкапсуляція RFC 7348 знімає 4-байтовий тег 802.1Q (`0x8100`), що відповідає bridge domain, тому внутрішній Ethernet несе лише DMAC, SMAC, EtherType і корисне навантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому пара vPC Leaf ніколи не повинна привʼязувати різні локальні номери VLAN до одного L2VNI `10010`?',
          a: 'B1-B2: Комутатори vPC обʼєднані спільним Layer 2 Peer-Link із тегами 802.1Q, тому різні VLAN ID ламають трафік і перевірки консистентності vPC. Деталі Senior: Трафік портів-сиріт та аварійне пересилання через vPC Peer-Link ідуть як стандартний 802.1Q транк, а Type-1 vPC перевіряє паритет відображення VLAN-to-vn-segment на обох вузлах.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mapowanie VLAN-na-L2VNI: lokalne znaczenie VLAN vs 24-bitowy VNID w całej fabryce',
      designBrief:
        'Opanuj sposób, w jaki NX-OS oddziela lokalne 12-bitowe identyfikatory 802.1Q VLAN od ogólno-fabrycznych 24-bitowych L2VNI, umożliwiając ponowne użycie VLAN per Leaf oraz spójną synchronizację MAC-VRF EVI.',
      overview:
        'Fundamentalnym przełomem skalowalności VXLAN BGP EVPN jest przełamanie limitu 4094 globalnych VLAN klasycznych sieci L2. W Cisco Nexus 9000 z `feature vn-segment-vlan-based` **802.1Q VLAN ID** (`1..4094`) stanowi wyłącznie **lokalny uchwyt bridge-domain przełącznika** (`vlan 10 -> vn-segment 10010`), podczas gdy **24-bitowy L2VNI** (`10010`) jest **ogólno-fabrycznym identyfikatorem domeny rozgłoszeniowej** w nagłówku VXLAN oraz EVPN Type-2/Type-3 NLRI. Dzięki temu Leaf-1 może mapować `vlan 10` na `vn-segment 10010`, a Leaf-2 — `vlan 210` na ten sam `vn-segment 10010`.',
      keyConcepts: [
        {
          term: 'Lokalny zakres VLAN vs globalna przestrzeń L2VNI',
          detail: 'Gdy ramka z tagiem `802.1Q VLAN 10` trafia na Leaf-1 `Eth1/1`, NX-OS zdejmuje tag 802.1Q przed enkapsulacją VXLAN i wpisuje **VNI 10010** w bajty 4–7 nagłówka VXLAN. Zdalny VTEP nie widzi `VLAN 10` w sieci transportowej — dekapsuluje `VNI 10010` do swojego lokalnego VLAN z `vn-segment 10010`.'
        },
        {
          term: 'Trzypunktowy łańcuch powiązań L2VNI w NX-OS',
          detail: 'Uruchomienie segmentu Layer 2 wymaga trzech skoordynowanych bloków: (1) `vlan 10 -> vn-segment 10010`, (2) `interface nve1 -> member vni 10010` z `ingress-replication protocol bgp` lub `mcast-group`, oraz (3) `evpn -> vni 10010 l2 -> rd auto -> route-target import/export auto`.'
        },
        {
          term: 'Zastrzeżenie operacyjne: zgodność VLAN w parze vPC',
          detail: 'Choć niezależne Leafy mogą używać różnych lokalnych VLAN ID dla tego samego L2VNI, **para vPC Leaf** MUSI posiadać **identyczny lokalny VLAN ID** dla `vn-segment 10010` na obu Peer-1 i Peer-2, ponieważ vPC Peer-Link przenosi ramki 802.1Q, a kontrola Type-1 vPC sprawdza parzystość VLAN-to-VNI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Automatyczne wyliczanie RD i RT dla MAC-VRF (`evpn -> vni <id> l2`)',
          detail: 'W `evpn -> vni 10010 l2` NX-OS wyznacza `rd auto` oraz `route-target auto` jako `<ASN>:<L2VNI>`. Nawet jeśli lokalne numery VLAN różnią się między Leaf-1 a Leaf-2 dla `vn-segment 10010`, `route-target both auto` pozostaje spójny, ponieważ RT haszuje **L2VNI (`10010`)**, a nie lokalny VLAN.'
        },
        {
          title: 'Modele VLAN-Based, Port-Based i VLAN-Aware Bundle',
          detail: 'RFC 7432 definiuje interfejsy usługowe VLAN-Based, VLAN-Bundle oraz VLAN-Aware Bundle. Tryb Cisco NX-OS `vn-segment-vlan-based` implementuje model **1:1 VLAN-Based** (`1 VLAN : 1 Bridge Domain : 1 L2VNI`) z Ethernet Tag ID `0` w Type-2 i Type-3 NLRI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Jeśli na Leaf-1 `vlan 10` wskazuje na `vn-segment 10010`, a operator na Leaf-2 omyłkowo zmapuje `vlan 10` na `vn-segment 10020`, przełączniki połączą niepowiązane domeny L2 lub po cichu odrzucą dekapsulowane ramki.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed zmianą `vn-segment` na aktywnym VLAN sprawdź `show mac address-table vlan <id>` i wykonaj `checkpoint pre-l2vni-map`, gdyż zmiana `vn-segment` czyści tablicę MAC domeny mostowej.'
        },
          'Warunek wstępny i ryzyko: zapewnij spójne mapowanie VLAN do vn-segment na wszystkich uczestniczących Leaf przed podłączeniem serwerów; niezgodny VNI cicho izoluje L2.'
        ],
      cliTitles: [
        'Pełna 3-punktowa konfiguracja VLAN-to-L2VNI w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja mapowania VLAN-to-VNI, stanu NVE Peer i EVPN MAC-VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vxlan` mapuje `VLAN 10 <-> VN-Segment 10010`, `show nve vni 10010` zgłasza `State: Up`, `Type: L2 [10010]`, `Mode: Control-Plane`, `BGP`, a `show l2route evpn mac evi 10010 all` wyświetla lokalne oraz zdalne adresy MAC przez EVPN Type-2.',
      comparisonTable: {
        title: 'Porównanie atrybutów lokalnego 802.1Q VLAN i ogólno-fabrycznego L2VNI',
        headers: ['Atrybut', '802.1Q VLAN (krawędź dostępu)', 'VXLAN L2VNI (fabryka overlay)'],
        rows: [
          ['Szerokość bitowa i skala', '12-bit (4094 użyteczne ID na przełącznik)', '24-bit (16 777 215 segmentów w fabryce)'],
          ['Zakres znaczenia', 'Lokalnie na przełączniku (lub w parze vPC)', 'Ogólno-fabrycznie na wszystkich VTEP'],
          ['Obecność w sieci underlay', 'Zdejmowany przed enkapsulacją VXLAN', 'Kodowany w bajtach 4–7 nagłówka RFC 7348'],
          ['Klucz Control Plane', 'Powiązany z lokalnym BD/EVI w L2RIB', 'Indeksowany jako EVI (`vni 10010 l2`) w Type-2/Type-3'],
          ['Wymóg spójności vPC', 'Musi być identyczny na obu peerach vPC', 'Musi być identyczny na obu peerach vPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty w VLAN 10 na Leaf-1 nie pingują hostów w VLAN 10 na Leaf-2; `show nve vni` nie zawiera `10010` lub pokazuje `Down`',
          causes: [
            'Pominięto `member vni 10010` pod `interface nve1` lub nie określono `ingress-replication` / `mcast-group`.',
            '`vlan 10` nie posiada `vn-segment 10010` lub `vlan 10` jest w stanie `shutdown`.'
          ],
          resolution: [
            'Sprawdź, czy `show vlan id 10` zwraca `active`, a `show vxlan` pokazuje `10 -> 10010`.',
            'Dodaj `member vni 10010` z `ingress-replication protocol bgp` pod `interface nve1` i zweryfikuj `State: Up`.'
          ]
        },
        {
          symptom: '`show bgp l2vpn evpn` odbiera trasy Type-2 MAC dla VNI `10010`, ale `show mac address-table vlan 10` na Leaf-1 pozostaje pusta',
          causes: [
            'Na Leaf-1 brakuje sekcji `evpn -> vni 10010 l2`, więc nie istnieje lokalny MAC-VRF EVI do importu Type-2.',
            'Route Target wyeksportowany przez Leaf-2 (`65102:10010` w eBGP `auto`) nie pasuje do import RT na Leaf-1.'
          ],
          resolution: [
            'Skonfiguruj `evpn -> vni 10010 l2` z `rd auto` i pasującymi `route-target import/export` na Leaf-1.',
            'Sprawdź Extended Community RT w `show bgp l2vpn evpn route-type 2` i uzgodnij cele importu.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Niezależne numery VLAN ze wspólnym L2VNI 10010',
        objectives: [
          'Zmapować `vlan 10` na Leaf-1 i `vlan 210` na Leaf-2 do tego samego L2VNI `10010`',
          'Zaobserwować zdejmowanie tagu 802.1Q przy enkapsulacji VXLAN oraz uczenie EVPN Type-2/Type-3'
        ],
        steps: [
          'Na Leaf-1 ustaw `vlan 10 -> vn-segment 10010`; na Leaf-2 ustaw `vlan 210 -> vn-segment 10010`.',
          'Powiąż `member vni 10010` pod `interface nve1` i skonfiguruj `evpn -> vni 10010 l2` na obu Leafach.',
          'Zweryfikuj przez `show nve vni 10010`, `show nve peers` i `show l2route evpn mac evi 10010 all` poprawną komunikację L2 przez L2VNI `10010`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy Leaf-1 może używać VLAN 10, a Leaf-2 VLAN 210 dla dokładnie tego samego L2VNI `10010` w fabryce BGP EVPN?',
          a: 'B1-B2: Tak, ponieważ VLAN ID mają znaczenie lokalne dla przełącznika, natomiast 24-bitowy L2VNI identyfikuje segment w całej fabryce. Szczegóły Senior: NX-OS zdejmuje lokalny tag 802.1Q przed enkapsulacją VXLAN i zapisuje `VNI 10010` w nagłówku. Dopóki oba Leafy mapują lokalne VLAN-y na `vn-segment 10010`, mają `member vni 10010` na `nve1` oraz zgodne RT w `evpn -> vni 10010 l2`, mostkowanie L2 działa przezroczyście.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego NX-OS wymaga jednocześnie `member vni 10010` pod `interface nve1` ORAZ `vni 10010 l2` pod `evpn`?',
          a: 'B1-B2: Pierwszy wpis uruchamia płaszczyznę danych tunelu VXLAN dla VNI, a drugi płaszczyznę sterowania BGP EVPN. Szczegóły Senior: `interface nve1 -> member vni 10010` programuje sprzętową tablicę enkapsulacji/dekapsulacji oraz replikację BUM (Type-3 IMET lub multicast). Blok `evpn -> vni 10010 l2` tworzy MAC-VRF EVI, przydziela RD i definiuje RT dla tras Type-2 MAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się z przychodzącym tagiem 802.1Q na porcie trunkowym, gdy Leaf-1 enkapsuluje ramkę Ethernet w VXLAN L2VNI `10010`?',
          a: 'B1-B2: Przełącznik usuwa tag 802.1Q przed zapakowaniem ramki do VXLAN. Szczegóły Senior: Standardowa enkapsulacja RFC 7348 zdejmuje 4-bajtowy tag 802.1Q (`0x8100`) powiązany z domeną mostową, dzięki czemu wewnętrzny Ethernet zawiera tylko DMAC, SMAC, EtherType i payload.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego para vPC Leaf nigdy nie może mapować różnych lokalnych numerów VLAN na ten sam L2VNI `10010`?',
          a: 'B1-B2: Przełączniki vPC współdzielą Layer 2 Peer-Link ze standardowymi tagami 802.1Q, więc niezgodne VLAN ID przerywają ruch i kontrole spójności vPC. Szczegóły Senior: Ruch portów osieroconych oraz odzyskiwanie przez vPC Peer-Link wykorzystują zwykły trunk 802.1Q, a kontrola spójności Type-1 vPC weryfikuje identyczność mapowania VLAN-to-vn-segment po obu stronach.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-irb-l3vni-associate-vrf
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-l3vni-associate-vrf',
    {
      title: 'Транзитна архітектура L3VNI: транзитний VLAN, ip forward SVI, vni <id> та associate-vrf',
      designBrief:
        'Побудуйте магістраль маршрутизації Symmetric IRB у NX-OS, звʼязавши виділений транзитний VLAN, L3 SVI з ip forward, vrf context vni та nve1 member vni associate-vrf.',
      overview:
        'У Symmetric EVPN IRB міжпідмережевий трафік між VTEP усередині одного VRF передається **не** через вихідний чи цільовий L2VNI, а через виділений для кожного орендаря **Layer 3 VNI (L3VNI)**, наприклад `50001` для `VRF_CORP`. Оскільки Cloud Scale ASIC привʼязують VXLAN VNI через внутрішні обʼєкти VLAN/bridge-domain, NX-OS вимагає **транзитний L3 VLAN** (`vlan 3001 -> vn-segment 50001`), поєднаний із **L3 транзитним SVI** (`interface Vlan3001`) із `vrf member VRF_CORP` та `ip forward` (без IP-адреси!). Далі L3VNI привʼязується через `vrf context VRF_CORP -> vni 50001` і `interface nve1 -> member vni 50001 associate-vrf`.',
      keyConcepts: [
        {
          term: 'Чотирикомпонентна звʼязка L3VNI у NX-OS',
          detail: 'Кожен орендар Symmetric IRB вимагає чотирьох повʼязаних декларацій: (1) `vlan 3001 -> vn-segment 50001`, (2) `interface Vlan3001` із `vrf member VRF_CORP`, `ip forward` (і `ipv6 forward` для dual-stack), `no ip redirects`, (3) `vrf context VRF_CORP -> vni 50001`, та (4) `interface nve1 -> member vni 50001 associate-vrf`.'
        },
        {
          term: 'Чому `interface Vlan3001` використовує `ip forward` без IP-адреси',
          detail: 'Транзитний SVI (`Vlan3001`) ніколи не підключає хости й не є шлюзом. `ip forward` (і `ipv6 forward`) вмикає апаратну L3-маршрутизацію на bridge-domain без витрачання IP-підмережі, дозволяючи ASIC звʼязати `L3VNI 50001 <-> VRF_CORP` і перезаписувати Router MAC.'
        },
        {
          term: 'Правило відсутності хостових портів у транзитному VLAN 3001',
          detail: 'Транзитний VLAN (`3001`) є суто внутрішнім для конвеєра маршрутизації VTEP. Ніколи не додавайте `3001` на серверні порти й не налаштовуйте `evpn -> vni 50001 l2` або `ingress-replication` під `member vni 50001 associate-vrf`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Використання L3VNI на вхідному та вихідному ASIC',
          detail: 'На **вхідному Leaf** після маршрутизації `Host-A1` (`VLAN 10`) у `VRF_CORP` суміжність вказує на віддалений VTEP через `L3VNI 50001`: ASIC встановлює `VNI = 50001`, внутрішній DMAC = **Router MAC (RMAC)** віддаленого VTEP і SMAC = локальний RMAC. На **вихідному Leaf** `nve1` декапсулює `VNI 50001`, визначає `associate-vrf -> Vlan3001 -> VRF_CORP`, перевіряє DMAC == власний RMAC та виконує L3-пошук у `VRF_CORP`.'
        },
        {
          title: 'Чому `associate-vrf` вимикає реплікацію BUM',
          detail: 'L2VNI потребує `ingress-replication` або `mcast-group` для L2-широкомовлення. L3VNI (`member vni 50001 associate-vrf`) переносить **виключно одноадресну IP-маршрутизацію** (Type-2 `/32` і Type-5) — жоден L2 BUM-трафік не йде через `L3VNI 50001`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Пропуск `ip forward` на `interface Vlan3001` (або стан `shutdown` для `Vlan3001`) — одна з найчастіших тихих помилок Symmetric IRB: BGP EVPN встановлює маршрути у RIB, але декапсульовані пакети L3VNI відкидаються на вихідному VTEP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною активного L3VNI чи транзитного VLAN зніміть `checkpoint pre-l3vni-change`. Зміна `vni 50001` у `vrf context` руйнує всі Type-5 і симетричні Type-2 суміжності; відкат виконується через `rollback running-config checkpoint pre-l3vni-change`.'
        },
          'Передумова та ризик: перевірте узгодженість VRF, транзитного SVI (`ip forward`) та `member vni ... associate-vrf` на кожному Leaf до міграції хостів.'
        ],
      cliTitles: [
        'Повний транзитний конвеєр L3VNI у NX-OS 10.4(x) для VRF_CORP (Simulated evidence)',
        'Перевірка привʼязки L3VNI до VRF, стану транзитного SVI та суміжності RMAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni 50001` показує `Type: L3 [VRF_CORP]`, `State: Up`, `Vlan: 3001`, `Router-MAC: <peer-rmac>`, а `show interface Vlan3001` відображає `Vlan3001 is up, line protocol is up` з `IP Forward feature is enabled` без IPv4-адреси.',
      comparisonTable: {
        title: 'Порівняння конфігурації та Data Plane для L2VNI проти L3VNI',
        headers: ['Вимір', 'L2VNI (напр., 10010)', 'L3VNI (напр., 50001)'],
        rows: [
          ['Синтаксис NVE у NX-OS', 'member vni 10010 -> ingress-replication / mcast-group', 'member vni 50001 associate-vrf'],
          ['Секція EVPN', 'evpn -> vni 10010 l2 (потрібні RD/RT)', 'Запису під evpn немає (RD/RT задані в vrf context)'],
          ['Повʼязаний SVI', 'Anycast GW SVI орендаря (напр., Vlan10, 10.10.10.1/24)', 'Ненумерований транзитний SVI (напр., Vlan3001, ip forward)'],
          ['Внутрішній DMAC у дроті', 'MAC кінцевого хоста (L2 або Asym IRB)', 'Router MAC (RMAC) вихідного VTEP'],
          ['Підтримка BUM-флудингу', 'Так (Type-3 IMET або underlay multicast)', 'Ні (лише одноадресна IP-маршрутизація)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Міжпідмережевий ping між Leaf у `VRF_CORP` не проходить, хоча `show ip route vrf VRF_CORP` бачить віддалений `/32` або `/24` через NVE',
          causes: [
            'На транзитному `interface Vlan3001` відсутній `ip forward` (або `ipv6 forward`), чи `Vlan3001` у `shutdown`.',
            'Транзитний `vlan 3001` існує на Leaf без `vn-segment 50001`, що ламає апаратну привʼязку NVE-до-VRF.'
          ],
          resolution: [
            'Перевірте `show interface Vlan3001`, переконавшись у стані `up/up` та наявності `ip forward`.',
            'Підтвердьте `show nve vni 50001` зі статусом `Type: L3 [VRF_CORP]` і `State: Up` на кожному Leaf із `VRF_CORP`.'
          ]
        },
        {
          symptom: 'CLI відхиляє `member vni 50001 associate-vrf` під `interface nve1` або повідомляє про конфлікт VNI',
          causes: [
            'VNI `50001` не оголошено в `vrf context VRF_CORP` або вже зайнятий як L2VNI.',
            'Транзитний `vlan 3001` не має `vn-segment 50001` або `interface Vlan3001` не належить `VRF_CORP`.'
          ],
          resolution: [
            'Перевірте узгодженість `vrf context VRF_CORP -> vni 50001`, `vlan 3001 -> vn-segment 50001` та `interface Vlan3001 -> vrf member VRF_CORP`.',
            'Видаліть помилковий блок `evpn -> vni 50001 l2`, якщо він був створений для L3VNI.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова та діагностика відмови транзитного SVI для L3VNI 50001',
        objectives: [
          'Налаштувати 4-компонентну привʼязку L3VNI 50001 на Leaf-1 і Leaf-2 для `VRF_CORP`',
          'Спостерігати точну поведінку збою при видаленні `ip forward` із `Vlan3001` та перевірити відновлення'
        ],
        steps: [
          'Налаштуйте `vlan 3001` (`vn-segment 50001`), `interface Vlan3001` (`vrf member VRF_CORP`, `ip forward`), `vrf context VRF_CORP` (`vni 50001`) та `nve1 -> member vni 50001 associate-vrf`.',
          'Переконайтеся, що `show nve vni 50001` має статус `Up`, і пропінгуйте з `Host-A1` (`10.10.10.11`, Leaf-1) до `Host-A5` (`10.10.20.22`, Leaf-2).',
          'Тимчасово вимкніть `ip forward` на Leaf-2 `Vlan3001`, зафіксуйте чорну діру попри валідні маршрути BGP, і відновіть `ip forward`.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо для Symmetric IRB на Cisco Nexus 9000 потрібен транзитний VLAN (`vlan 3001`) та SVI (`Vlan3001`) із `ip forward`?',
          a: 'B1-B2: Комутатори Nexus внутрішньо привʼязують кожен VXLAN VNI до VLAN і SVI, щоб апаратний конвеєр маршрутизував декапсульовані пакети у потрібний VRF. Деталі Senior: Cloud Scale ASIC привʼязують NVE VNI через обʼєкти VLAN. Оскільки L3VNI `50001` переносить маршрутизований трафік між VTEP, NX-OS відображає `vn-segment 50001` на `vlan 3001` і використовує ненумерований `Vlan3001` (`ip forward`) як L3-точку декапсуляції RMAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що зламається, якщо задати IP-адресу на `interface Vlan3001` або пропустити `ip forward`?',
          a: 'B1-B2: Пропуск `ip forward` вимикає IP-маршрутизацію на транзитному SVI й відкидає віддалений трафік орендаря; додавання IP марно витрачає підмережу. Деталі Senior: Без `ip forward` NX-OS не активує апаратну IPv4-маршрутизацію на `Vlan3001`, тож декапсульовані пакети VNI `50001` тихо губляться на вихідному VTEP. Додавання фіктивної IP-адреси створює зайвий connected-маршрут у `VRF_CORP`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому L3VNI (`50001`) НІКОЛИ не можна додавати під `evpn -> vni 50001 l2` чи налаштовувати для нього `ingress-replication`?',
          a: 'B1-B2: L3VNI призначений лише для одноадресної маршрутизації між VTEP, а не для L2-комутації чи широкомовного флудингу. Деталі Senior: Додавання `50001` у `evpn -> vni ... l2` або `ingress-replication` трактує його як L2VNI, генеруючи маршрути Type-3 IMET і конфлікти bridge-domain. Ключове слово `associate-vrf` під `nve1` явно програмує декапсуляцію RMAC і привʼязку до IP-VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи має номер транзитного VLAN для L3VNI (`3001`) збігатися на Leaf-1 і Leaf-2, чи лише сам L3VNI (`50001`)?',
          a: 'B1-B2: У всій фабриці має збігатися лише L3VNI (`50001`); транзитний VLAN ID (`3001`) локальний для комутатора, хоча уніфікація є найкращою практикою. Деталі Senior: У заголовку VXLAN передається лише `VNI 50001`, а не `3001`. Проте в парі vPC обидва комутатори повинні мати ідентичний транзитний VLAN ID для консистентності.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura tranzytowa L3VNI: tranzytowy VLAN, ip forward SVI, vni <id> i associate-vrf',
      designBrief:
        'Zbuduj szkielet routingu Symmetric IRB w NX-OS poprzez powiązanie dedykowanego tranzytowego VLAN-u, L3 SVI z ip forward, vrf context vni oraz nve1 member vni associate-vrf.',
      overview:
        'W Symmetric EVPN IRB ruch między podsieciami pomiędzy VTEP wewnątrz VRF najemcy nie podróżuje w źródłowym ani docelowym L2VNI, lecz w dedykowanym na najemcę **Layer 3 VNI (L3VNI)**, np. `50001` dla `VRF_CORP`. Ponieważ układy Cloud Scale ASIC wiążą VXLAN VNI przez wewnętrzne struktury VLAN/bridge-domain, NX-OS wymaga **tranzytowego L3 VLAN-u** (`vlan 3001 -> vn-segment 50001`) połączonego z **tranzytowym L3 SVI** (`interface Vlan3001`) z `vrf member VRF_CORP` i `ip forward` (bez adresu IP!). Następnie L3VNI wiąże się przez `vrf context VRF_CORP -> vni 50001` oraz `interface nve1 -> member vni 50001 associate-vrf`.',
      keyConcepts: [
        {
          term: 'Czteroczęściowe powiązanie L3VNI w NX-OS',
          detail: 'Każdy najemca Symmetric IRB wymaga czterech powiązanych deklaracji: (1) `vlan 3001 -> vn-segment 50001`, (2) `interface Vlan3001` z `vrf member VRF_CORP`, `ip forward` (oraz `ipv6 forward` dla dual-stack), `no ip redirects`, (3) `vrf context VRF_CORP -> vni 50001`, oraz (4) `interface nve1 -> member vni 50001 associate-vrf`.'
        },
        {
          term: 'Dlaczego `interface Vlan3001` używa `ip forward` bez adresu IP',
          detail: 'Tranzytowy SVI (`Vlan3001`) nigdy nie obsługuje hostów ani nie działa jako brama domyślna. `ip forward` (i `ipv6 forward`) włącza sprzętowy routing L3 w domenie mostowej bez zużywania podsieci IP, pozwalając ASIC powiązać `L3VNI 50001 <-> VRF_CORP` i przepisywać Router MAC.'
        },
        {
          term: 'Zasada braku portów hostowych w tranzytowym VLAN 3001',
          detail: 'Tranzytowy VLAN (`3001`) jest wyłącznie wewnętrzny dla potoku routingu VTEP. Nigdy nie przypisuj `3001` do portów serwerowych ani nie dodawaj `evpn -> vni 50001 l2` czy `ingress-replication` pod `member vni 50001 associate-vrf`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Użycie L3VNI na wejściowym i wyjściowym układzie ASIC',
          detail: 'Na **wejściowym Leafie** po routingu `Host-A1` (`VLAN 10`) w `VRF_CORP` sąsiedztwo wskazuje na zdalny VTEP przez `L3VNI 50001`: ASIC wpisuje `VNI = 50001`, wewnętrzny DMAC = **Router MAC (RMAC)** zdalnego VTEP oraz SMAC = lokalny RMAC. Na **wyjściowym Leafie** `nve1` dekapsuluje `VNI 50001`, mapuje `associate-vrf -> Vlan3001 -> VRF_CORP`, weryfikuje DMAC == własny RMAC i wykonuje lookup L3 w `VRF_CORP`.'
        },
        {
          title: 'Dlaczego `associate-vrf` wyłącza replikację BUM',
          detail: 'L2VNI wymaga `ingress-replication` lub `mcast-group` do zalewania ruchu L2 BUM. L3VNI (`member vni 50001 associate-vrf`) przenosi **wyłącznie routing unicast IP** (Type-2 `/32` i Type-5) — żaden ruch rozgłoszeniowy L2 BUM nie przechodzi przez `L3VNI 50001`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Pominięcie `ip forward` na `interface Vlan3001` (lub pozostawienie `Vlan3001` w stanie `shutdown`) to jedna z najczęstszych cichych awarii Symmetric IRB: BGP EVPN instaluje trasy w RIB, lecz dekapsulowane pakiety L3VNI są porzucane przy wyjściu.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed modyfikacją aktywnego L3VNI lub tranzytowego VLAN wykonaj `checkpoint pre-l3vni-change`. Zmiana `vni 50001` w `vrf context` przerywa wszystkie sąsiedztwa Type-5 i symetryczne Type-2; przywrócisz je przez `rollback running-config checkpoint pre-l3vni-change`.'
        },
          'Warunek wstępny i ryzyko: zweryfikuj spójność VRF, tranzytowego SVI (`ip forward`) i `member vni ... associate-vrf` na każdym Leaf przed migracją hostów.'
        ],
      cliTitles: [
        'Pełny potok tranzytowy L3VNI w NX-OS 10.4(x) dla VRF_CORP (Simulated evidence)',
        'Weryfikacja powiązania L3VNI z VRF, stanu tranzytowego SVI i sąsiedztwa RMAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni 50001` zgłasza `Type: L3 [VRF_CORP]`, `State: Up`, `Vlan: 3001`, `Router-MAC: <peer-rmac>`, a `show interface Vlan3001` pokazuje `Vlan3001 is up, line protocol is up` z `IP Forward feature is enabled` bez skonfigurowanej podsieci IPv4.',
      comparisonTable: {
        title: 'Porównanie konfiguracji i Data Plane dla L2VNI vs L3VNI',
        headers: ['Wymiar', 'L2VNI (np. 10010)', 'L3VNI (np. 50001)'],
        rows: [
          ['Składnia NVE w NX-OS', 'member vni 10010 -> ingress-replication / mcast-group', 'member vni 50001 associate-vrf'],
          ['Sekcja EVPN', 'evpn -> vni 10010 l2 (wymaga RD/RT)', 'Brak wpisu pod evpn (RD/RT w vrf context)'],
          ['Powiązany SVI', 'Anycast GW SVI najemcy (np. Vlan10, 10.10.10.1/24)', 'Nienumerowany tranzytowy SVI (np. Vlan3001, ip forward)'],
          ['Wewnętrzny DMAC w sieci', 'MAC docelowego hosta (L2 lub Asym IRB)', 'Router MAC (RMAC) wyjściowego VTEP'],
          ['Wsparcie zalewania BUM', 'Tak (Type-3 IMET lub multicast underlay)', 'Nie (wyłącznie routing unicast IP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ping między podsieciami w `VRF_CORP` między Leafami nie działa, mimo że `show ip route vrf VRF_CORP` widzi zdalne `/32` lub `/24` przez NVE',
          causes: [
            'Na tranzytowym `interface Vlan3001` brakuje `ip forward` (lub `ipv6 forward`), albo `Vlan3001` jest w `shutdown`.',
            'Tranzytowy `vlan 3001` istnieje na Leafie bez `vn-segment 50001`, co przerywa mapowanie NVE-do-VRF.'
          ],
          resolution: [
            'Sprawdź `show interface Vlan3001`, potwierdzając stan `up/up` oraz aktywne `ip forward`.',
            'Zweryfikuj `show nve vni 50001` pod kątem `Type: L3 [VRF_CORP]` i `State: Up` na każdym Leafie z `VRF_CORP`.'
          ]
        },
        {
          symptom: 'CLI odrzuca `member vni 50001 associate-vrf` pod `interface nve1` lub zgłasza konflikt VNI',
          causes: [
            'VNI `50001` nie został zadeklarowany w `vrf context VRF_CORP` lub jest już używany jako L2VNI.',
            'Tranzytowy `vlan 3001` nie ma `vn-segment 50001` albo `interface Vlan3001` nie należy do `VRF_CORP`.'
          ],
          resolution: [
            'Potwierdź spójność `vrf context VRF_CORP -> vni 50001`, `vlan 3001 -> vn-segment 50001` oraz `interface Vlan3001 -> vrf member VRF_CORP`.',
            'Upewnij się, że nie istnieje błędny wpis `evpn -> vni 50001 l2`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa i diagnostyka awarii tranzytowego SVI dla L3VNI 50001',
        objectives: [
          'Zbudować 4-częściowe powiązanie L3VNI 50001 na Leaf-1 i Leaf-2 dla `VRF_CORP`',
          'Zaobserwować dokładny objaw awarii po usunięciu `ip forward` z `Vlan3001` oraz zweryfikować naprawę'
        ],
        steps: [
          'Skonfiguruj `vlan 3001` (`vn-segment 50001`), `interface Vlan3001` (`vrf member VRF_CORP`, `ip forward`), `vrf context VRF_CORP` (`vni 50001`) oraz `nve1 -> member vni 50001 associate-vrf`.',
          'Zweryfikuj `show nve vni 50001` w stanie `Up` i wykonaj ping z `Host-A1` (`10.10.10.11`, Leaf-1) do `Host-A5` (`10.10.20.22`, Leaf-2).',
          'Tymczasowo usuń `ip forward` na Leaf-2 `Vlan3001`, zaobserwuj czarną dziurę mimo poprawnych tras BGP, a następnie przywróć `ip forward`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Symmetric IRB na Cisco Nexus 9000 wymaga tranzytowego VLAN-u (`vlan 3001`) oraz SVI (`Vlan3001`) z `ip forward`?',
          a: 'B1-B2: Przełączniki Nexus wewnętrznie łączą każdy VXLAN VNI z VLAN-em i SVI, aby sprzęt mógł kierować dekapsulowane pakiety do właściwego VRF. Szczegóły Senior: Układy Cloud Scale ASIC wiążą NVE VNI przez obiekty VLAN. Ponieważ L3VNI `50001` przenosi ruch routowany między VTEP, NX-OS mapuje `vn-segment 50001` na `vlan 3001` i wykorzystuje nienumerowany `Vlan3001` (`ip forward`) jako punkt dekapsulacji RMAC i lookupu VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co przestanie działać, jeśli skonfigurujesz adres IP na `interface Vlan3001` lub pominiesz `ip forward`?',
          a: 'B1-B2: Pominięcie `ip forward` wyłącza routing IP na tranzytowym SVI i porzuca zdalny ruch najemcy; dodanie IP marnuje podsieć. Szczegóły Senior: Bez `ip forward` NX-OS nie włącza sprzętowego przekazywania IPv4 na `Vlan3001`, przez co dekapsulowane pakiety VNI `50001` giną po cichu na wyjściowym VTEP. Konfiguracja sztucznego IP wprowadza niepożądaną trasę connected w `VRF_CORP`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego L3VNI (`50001`) NIGDY nie powinien trafiać pod `evpn -> vni 50001 l2` ani otrzymywać `ingress-replication`?',
          a: 'B1-B2: L3VNI służy wyłącznie do routingu unicast między VTEP, a nie do mostkowania L2 czy zalewania rozgłoszeń. Szczegóły Senior: Umieszczenie `50001` w `evpn -> vni ... l2` lub dodanie `ingress-replication` traktuje go jak L2VNI, generując trasy Type-3 IMET i konflikty bridge-domain. Słowo kluczowe `associate-vrf` pod `nve1` jawnie programuje dekapsulację RMAC i powiązanie z IP-VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy numer tranzytowego VLAN-u dla L3VNI (`3001`) musi być identyczny na Leaf-1 i Leaf-2, czy tylko sam L3VNI (`50001`)?',
          a: 'B1-B2: W całej fabryce musi się zgadzać jedynie L3VNI (`50001`); ID tranzytowego VLAN-u (`3001`) jest lokalne dla przełącznika, choć jego standaryzacja jest dobrą praktyką. Szczegóły Senior: W nagłówku VXLAN przesyłane jest wyłącznie `VNI 50001`, a nie `3001`. Jednak na parze vPC oba przełączniki muszą używać identycznego numeru tranzytowego VLAN dla pełnej spójności.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-irb-distributed-anycast-gw
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-distributed-anycast-gw',
    {
      title: 'Distributed Anycast Gateway: anycast-gateway-mac, паритет SVI та вплив на ARP/ND Suppression',
      designBrief:
        'Усуньте петлі маршрутизації HSRP/VRRP, розгорнувши ідентичні віртуальні IP- і MAC-адреси шлюзу на кожному Leaf-комутаторі за допомогою Distributed Anycast Gateway.',
      overview:
        'У традиційних L2-фабриках протоколи FHRP (HSRP/VRRP) обирають одну активну пару маршрутизаторів, змушуючи трафік віддалених стійок робити зайвий гак через ядро. EVPN-VXLAN вирішує це через **Distributed Anycast Gateway (DAG)**: кожен Leaf із `VLAN 10` (`L2VNI 10010`) налаштовує **абсолютно однакову IP-адресу SVI** (`10.10.10.1/24`, `2001:db8:10:10::1/64`) та спільний **віртуальний MAC шлюзу фабрики** (`fabric forwarding anycast-gateway-mac 0000.2222.3333`). Оскільки кожен Leaf є активним шлюзом за замовчуванням для своїх локальних хостів, L3-маршрутизація завжди починається на першому Leaf.',
      keyConcepts: [
        {
          term: 'Глобальний віртуальний MAC (`fabric forwarding anycast-gateway-mac`)',
          detail: 'Налаштований ідентично на кожному Leaf (`0000.2222.3333`), цей єдиний MAC програмується на всіх SVI з `fabric forwarding mode anycast-gateway`. При vMotion `Host-A1` між Leaf-1, Leaf-2 і Leaf-3 його кеш ARP для `10.10.10.1` залишається валідним без простоїв.'
        },
        {
          term: 'Чому `anycast-gateway-mac` ніколи не експортується як маршрут Type-2',
          detail: 'Кожен Leaf володіє `0000.2222.3333` локально для `10.10.10.1`. NX-OS явно пригнічує експорт Anycast Gateway MAC/IP у BGP EVPN Type-2 NLRI, щоб уникнути конфліктів мобільності MAC across фабрику.'
        },
        {
          term: 'Обовʼязковий `no ip redirects` та паритет vPC Anycast',
          detail: 'Завжди додавайте `no ip redirects` (і `no ipv6 redirects`) на Anycast SVI, щоб Leaf не надсилав ICMP Redirect до CPU. У парі vPC обидва комутатори мають однакові `anycast-gateway-mac` і SVI IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обробка локальних ARP-запитів на `10.10.10.1`',
          detail: 'Коли `Host-A1` розсилає ARP Who-Has для `10.10.10.1`, Leaf-1 перехоплює запит локально на `Vlan10` і миттєво відповідає `0000.2222.3333`. Такі ARP-кадри ніколи не флудяться через VXLAN на інші VTEP.'
        },
        {
          title: 'Взаємодія з Distributed ARP Suppression',
          detail: 'Коли під `interface nve1 -> member vni 10010` увімкнено `suppress-arp`, Leaf веде локальний кеш ARP-ND із віддалених EVPN Type-2 `/32`, відповідаючи локально як за шлюз `10.10.10.1`, так і за віддалені хости (`10.10.10.13`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Інший `fabric forwarding anycast-gateway-mac` бодай на одному Leaf (або пропуск `fabric forwarding mode anycast-gateway` на SVI, що змушує використовувати апаратний BIA MAC) спричиняє миттєву чорну діру або флуд MAC після vMotion.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зміна `fabric forwarding anycast-gateway-mac` глобально зачіпає всі активні Anycast SVI. Стандартизуйте цей MAC на Day-0, перевіряйте через `show fabric forwarding` і майте `checkpoint pre-dag-edit`.'
        }
      ],
      cliTitles: [
        'Глобальне та SVI-налаштування Distributed Anycast Gateway у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка паритету Anycast Gateway MAC, стану SVI та апаратних прапорців (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show fabric forwarding` виводить `Anycast Gateway MAC: 0000.2222.3333` і перелік `Vlan10`, `Vlan20` зі статусом `Anycast-Gateway`, `Up`. `show interface Vlan10` підтверджує `address is 0000.2222.3333`, а `10.10.10.1` відсутній у `show bgp l2vpn evpn`.',
      comparisonTable: {
        title: 'Порівняння Legacy HSRP/VRRP та EVPN Distributed Anycast Gateway',
        headers: ['Параметр', 'Класична пара HSRP / VRRP', 'EVPN Distributed Anycast Gateway'],
        rows: [
          ['Кількість активних шлюзів', '1 Active + 1 Standby на VLAN', 'Кожен Leaf із цим VLAN одночасно Active'],
          ['Перший L3-крок маршрутизації', 'Петля через Spine/ядро до Active HSRP', 'Маршрутизація на вхідному Leaf (нуль петель)'],
          ['Службовий трафік FHRP', 'Періодичні Hello multicast кожні 1–3 с на VLAN', 'Нуль Hello-пакетів (суто локальний стан SVI)'],
          ['Вплив живого VM vMotion', 'Трафік усе одно йде через далекий Active HSRP', 'Безшовний; локальний Leaf одразу тримає 0000.2222.3333'],
          ['Синхронізація MAC шлюзу', 'Віртуальний MAC за ID групи HSRP', 'Єдиний глобальний `anycast-gateway-mac` на всіх Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости на Leaf-2 втрачають шлюз за замовчуванням одразу після міграції з Leaf-1',
          causes: [
            'На Leaf-2 задано інший `fabric forwarding anycast-gateway-mac` або забуто `fabric forwarding mode anycast-gateway` на `interface Vlan10`.',
            'На Leaf-2 `interface Vlan10` не привʼязаний до `VRF_CORP` або має хибну маску.'
          ],
          resolution: [
            'Виконайте `show fabric forwarding` на всіх Leaf і переконайтеся в ідентичному `0000.2222.3333` та статусі `Anycast-Gateway`.',
            'Перевірте `show ip interface Vlan10` щодо збігу `10.10.10.1/24` і `VRF_CORP`.'
          ]
        },
        {
          symptom: 'Спрацьовують попередження Duplicate IP або MAC flap для `10.10.10.1` у фабриці EVPN',
          causes: [
            'Один із комутаторів (часто новий Border) отримав SVI `Vlan10` із `10.10.10.1/24` БЕЗ `fabric forwarding mode anycast-gateway`.',
            'Сторонній сервер чи віртуальний пристрій відповів на ARP для `10.10.10.1`.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn | include 10.10.10.1`, щоб знайти VTEP, який помилково оголосив IP шлюзу як хостовий маршрут.',
            'Додайте `fabric forwarding mode anycast-gateway` (або приберіть конфліктний SVI) на проблемному комутаторі.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання Distributed Anycast Gateway та імітація розбіжності MAC',
        objectives: [
          'Налаштувати глобальний `anycast-gateway-mac 0000.2222.3333` і Anycast SVI `Vlan10`/`Vlan20` на Leaf-1 і Leaf-2',
          'Перевірити локальну відповідь ARP на `10.10.10.1` та вплив відсутності `fabric forwarding mode anycast-gateway`'
        ],
        steps: [
          'Налаштуйте `fabric forwarding anycast-gateway-mac 0000.2222.3333` і `interface Vlan10` (`10.10.10.1/24`, `fabric forwarding mode anycast-gateway`) на Leaf-1 і Leaf-2.',
          'Через `show fabric forwarding` переконайтеся, що `Host-A1` на Leaf-1 та `Host-A3` на Leaf-2 локально бачать `10.10.10.1` як `0000.2222.3333`.',
          'Видаліть `fabric forwarding mode anycast-gateway` на Leaf-2 `Vlan10`, зафіксуйте витік BIA MAC і відновіть параметр.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Distributed Anycast Gateway усуває петлі маршрутизації порівняно з HSRP/VRRP?',
          a: 'B1-B2: Кожен Leaf-комутатор виступає активним шлюзом для своїх портів, тож маршрутизація відбувається одразу на першому комутаторі. Деталі Senior: У HSRP хост на Leaf-1 мусить пересилати L2-трафік до Active HSRP-вузла перед L3-маршрутизацією. У EVPN DAG усі Leaf ділять спільні IP (`10.10.10.1/24`) та MAC (`0000.2222.3333`), виконуючи L3-маршрутизацію прямо на вході.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `10.10.10.1` / `0000.2222.3333` НІКОЛИ не повинні оголошуватися як BGP EVPN Type-2 у фабриці?',
          a: 'B1-B2: Бо кожен Leaf локально володіє тим самим IP і MAC шлюзу, а оголошення в BGP спричинило б стрибки MAC між комутаторами. Деталі Senior: NX-OS позначає `anycast-gateway-mac` як локальний ідентифікатор шлюзу та блокує його експорт із L2RIB у BGP Type-2. Відсутність `fabric forwarding mode anycast-gateway` призводить до витоку BIA MAC і поламки Anycast.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що трапиться, якщо забути `no ip redirects` на Anycast Gateway SVI?',
          a: 'B1-B2: Комутатор може надсилати зайві ICMP Redirect на CPU, навантажуючи CoPP і плутаючи маршрутизацію хостів. Деталі Senior: Коли пакети маршрутизуються через SVI на тому ж Leaf чи до іншого VTEP, без `no ip redirects` ASIC перенаправляє частину трафіку в CPU для генерації ICMP Redirect.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо всі Leaf мають однаковий MAC шлюзу (`0000.2222.3333`), як вхідний Leaf перезаписує внутрішній MAC у Symmetric IRB без плутанини для вихідного Leaf?',
          a: 'B1-B2: Між Leaf-комутаторами всередині VXLAN використовуються унікальні Router MAC (RMAC) кожного комутатора, а не Anycast Gateway MAC. Деталі Senior: `0000.2222.3333` дивиться виключно в бік хостів. Потрапивши в `L3VNI 50001`, Leaf-1 ставить у внутрішній SMAC свій RMAC (`0000.1111.0011`), а в DMAC — RMAC Leaf-2 (`0000.1111.0012`). Leaf-2 використовує `0000.2222.3333` лише на останньому кроці до хоста `Host-A5`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Distributed Anycast Gateway: anycast-gateway-mac, spójność SVI oraz wpływ na ARP/ND Suppression',
      designBrief:
        'Wyeliminuj routing trójkątny HSRP/VRRP, wdrażając identyczne wirtualne adresy IP i MAC bramy na każdym przełączniku Leaf za pomocą Distributed Anycast Gateway.',
      overview:
        'W klasycznych fabrykach L2 protokoły FHRP (HSRP/VRRP) wybierają jedną aktywną parę routerów, zmuszając ruch z odległych szaf do okrążenia przez rdzeń przed routingiem L3. EVPN-VXLAN rozwiązuje ten problem przez **Distributed Anycast Gateway (DAG)**: każdy Leaf obsługujący `VLAN 10` (`L2VNI 10010`) konfiguruje **dokładnie ten sam adres IP SVI** (`10.10.10.1/24`, `2001:db8:10:10::1/64`) oraz współdzielony **wirtualny MAC bramy fabryki** (`fabric forwarding anycast-gateway-mac 0000.2222.3333`). Ponieważ każdy Leaf jest jednocześnie aktywną bramą domyślną dla lokalnych hostów, routing L3 zaczyna się natychmiast na wejściu.',
      keyConcepts: [
        {
          term: 'Globalny wirtualny MAC (`fabric forwarding anycast-gateway-mac`)',
          detail: 'Skonfigurowany identycznie na każdym Leafie (`0000.2222.3333`), ten pojedynczy MAC jest programowany na wszystkich SVI z `fabric forwarding mode anycast-gateway`. Przy vMotion `Host-A1` między Leaf-1, Leaf-2 i Leaf-3 jego pamięć ARP dla `10.10.10.1` pozostaje ważna bez przestojów.'
        },
        {
          term: 'Dlaczego `anycast-gateway-mac` nigdy nie jest eksportowany jako trasa Type-2',
          detail: 'Każdy Leaf posiada lokalnie `0000.2222.3333` dla `10.10.10.1`. NX-OS jawnie blokuje eksport Anycast Gateway MAC/IP do BGP EVPN Type-2 NLRI, zapobiegając konfliktom mobilności MAC w całej fabryce.'
        },
        {
          term: 'Obowiązkowe `no ip redirects` i spójność vPC Anycast',
          detail: 'Zawsze dodawaj `no ip redirects` (oraz `no ipv6 redirects`) na Anycast SVI, aby Leaf nie wysyłał ICMP Redirect do CPU. W parze vPC oba przełączniki muszą współdzielić ten sam `anycast-gateway-mac` i SVI IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obsługa lokalnych zapytań ARP dla `10.10.10.1`',
          detail: 'Gdy `Host-A1` rozsyła ARP Who-Has dla `10.10.10.1`, Leaf-1 przechwytuje żądanie lokalnie na `Vlan10` i natychmiast odpowiada `0000.2222.3333`. Takie ramki ARP nigdy nie są zalewane przez VXLAN do innych VTEP.'
        },
        {
          title: 'Współpraca z Distributed ARP Suppression',
          detail: 'Gdy pod `interface nve1 -> member vni 10010` włączono `suppress-arp`, Leaf utrzymuje lokalny cache ARP-ND ze zdalnych tras EVPN Type-2 `/32`, odpowiadając lokalnie zarówno za bramę `10.10.10.1`, jak i zdalne hosty (`10.10.10.13`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Inny `fabric forwarding anycast-gateway-mac` choćby na jednym Leafie (lub pominięcie `fabric forwarding mode anycast-gateway` na SVI, co uruchamia sprzętowy BIA MAC) powoduje cichą czarną dziurę albo niestabilność ARP po vMotion.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Zmiana `fabric forwarding anycast-gateway-mac` globalnie wpływa na wszystkie aktywne Anycast SVI. Standaryzuj ten adres MAC od Day-0, weryfikuj przez `show fabric forwarding` i przygotuj `checkpoint pre-dag-edit`.'
        }
      ],
      cliTitles: [
        'Globalna i per-SVI konfiguracja Distributed Anycast Gateway w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt spójności Anycast Gateway MAC, stanu SVI i flag sprzętowych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show fabric forwarding` zwraca `Anycast Gateway MAC: 0000.2222.3333` i wylicza `Vlan10`, `Vlan20` ze statusem `Anycast-Gateway`, `Up`. `show interface Vlan10` potwierdza `address is 0000.2222.3333`, a `10.10.10.1` nie pojawia się w `show bgp l2vpn evpn`.',
      comparisonTable: {
        title: 'Porównanie Legacy HSRP/VRRP vs EVPN Distributed Anycast Gateway',
        headers: ['Wymiar', 'Klasyczna para HSRP / VRRP', 'EVPN Distributed Anycast Gateway'],
        rows: [
          ['Liczba aktywnych bram', '1 Active + 1 Standby na VLAN', 'Każdy Leaf z danym VLAN-em jest Active jednocześnie'],
          ['Pierwszy skok routingu L3', 'Ruch okrężny przez Spine/rdzeń do Active HSRP', 'Routing bezpośrednio na wejściowym Leafie (brak pętli)'],
          ['Ruch sterujący FHRP', 'Cykliczne Hello multicast co 1–3 s na VLAN', 'Zero pakietów Hello (wyłącznie lokalny stan SVI)'],
          ['Wpływ migracji VM vMotion', 'Ruch nadal musi wracać przez odległy Active HSRP', 'Bezszwowy; lokalny Leaf od razu serwuje 0000.2222.3333'],
          ['Synchronizacja MAC bramy', 'Wirtualny MAC z ID grupy HSRP', 'Jeden globalny `anycast-gateway-mac` na wszystkich Leafach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty podpięte do Leaf-2 tracą bramę domyślną natychmiast po migracji z Leaf-1',
          causes: [
            'Leaf-2 posiada inny `fabric forwarding anycast-gateway-mac` lub pominięto `fabric forwarding mode anycast-gateway` na `interface Vlan10`.',
            'Brak `vrf member VRF_CORP` lub błędna maska podsieci na `interface Vlan10` na Leaf-2.'
          ],
          resolution: [
            'Uruchom `show fabric forwarding` na wszystkich Leafach i potwierdź identyczny `0000.2222.3333` oraz status `Anycast-Gateway`.',
            'Sprawdź `show ip interface Vlan10` pod kątem zgodności `10.10.10.1/24` i przynależności do `VRF_CORP`.'
          ]
        },
        {
          symptom: 'Alarmy Duplicate IP lub MAC flap pojawiają się dla `10.10.10.1` w fabryce EVPN',
          causes: [
            'Jeden przełącznik (często nowy Border) otrzymał SVI `Vlan10` z `10.10.10.1/24` BEZ `fabric forwarding mode anycast-gateway`.',
            'Obcy serwer lub urządzenie wirtualne odpowiedziało na ARP dla `10.10.10.1`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn | include 10.10.10.1`, aby zidentyfikować VTEP omyłkowo ogłaszający IP bramy jako trasę hosta.',
            'Włącz `fabric forwarding mode anycast-gateway` (lub usuń konfliktowy SVI) na problematycznym przełączniku.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie Distributed Anycast Gateway i wstrzyknięcie niezgodności MAC',
        objectives: [
          'Skonfigurować globalny `anycast-gateway-mac 0000.2222.3333` i Anycast SVI `Vlan10`/`Vlan20` na Leaf-1 i Leaf-2',
          'Zweryfikować lokalną odpowiedź ARP dla `10.10.10.1` oraz skutek braku `fabric forwarding mode anycast-gateway`'
        ],
        steps: [
          'Skonfiguruj `fabric forwarding anycast-gateway-mac 0000.2222.3333` oraz `interface Vlan10` (`10.10.10.1/24`, `fabric forwarding mode anycast-gateway`) na Leaf-1 i Leaf-2.',
          'Sprawdź przez `show fabric forwarding`, że `Host-A1` na Leaf-1 i `Host-A3` na Leaf-2 lokalnie rozwiązują `10.10.10.1` na `0000.2222.3333`.',
          'Usuń `fabric forwarding mode anycast-gateway` na Leaf-2 `Vlan10`, zaobserwuj wyciek BIA MAC, a potem przywróć parametr.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Distributed Anycast Gateway eliminuje routing okrężny w porównaniu z HSRP/VRRP?',
          a: 'B1-B2: Każdy przełącznik Leaf działa jako aktywna brama domyślna dla własnych portów, więc pakiety są routowane od razu na pierwszym przełączniku. Szczegóły Senior: W HSRP host na Leaf-1 musi mostkować ruch L2 przez fabrykę do przełącznika Active HSRP przed routingiem L3. W EVPN DAG wszystkie Leafy współdzielą identyczny IP (`10.10.10.1/24`) i wirtualny MAC (`0000.2222.3333`), zaczynając routing L3 na wejściowym Leafie.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `10.10.10.1` / `0000.2222.3333` NIGDY nie mogą być ogłaszane jako trasa BGP EVPN Type-2 w fabryce?',
          a: 'B1-B2: Ponieważ każdy Leaf lokalnie posiada ten sam IP i MAC bramy, ogłoszenie ich w BGP wywołałoby flapy MAC między przełącznikami. Szczegóły Senior: NX-OS oznacza `anycast-gateway-mac` jako lokalną tożsamość bramy i blokuje jej eksport z L2RIB do BGP Type-2. Brak `fabric forwarding mode anycast-gateway` powoduje rozgłoszenie BIA MAC i zakłócenie Anycast.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli zapomnisz `no ip redirects` na Anycast Gateway SVI?',
          a: 'B1-B2: Przełącznik może wysyłać zbędne komunikaty ICMP Redirect do hostów, obciążając CPU i myląc tablice routingu. Szczegóły Senior: Gdy dwie podsieci dzielą fizyczny Leaf lub ruch przechodzi przez SVI do innego VTEP, bez `no ip redirects` ASIC kieruje część pakietów do CPU (`copp`) w celu generowania ICMP Redirect.',
          difficulty: 'Senior'
        },
        {
          q: 'Skoro każdy Leaf ma ten sam MAC SVI (`0000.2222.3333`), jak wejściowy Leaf przepisuje wewnętrzny MAC w Symmetric IRB bez dezorientacji wyjściowego Leafa?',
          a: 'B1-B2: Wewnętrzny pakiet VXLAN między Leafami używa unikalnych Router MAC (RMAC) każdego przełącznika, a nie Anycast Gateway MAC. Szczegóły Senior: `0000.2222.3333` to wyłącznie adres widoczny dla hostów. Po zroutowaniu do `L3VNI 50001` Leaf-1 ustawia wewnętrzny SMAC na własny RMAC (`0000.1111.0011`), a DMAC na RMAC Leaf-2 (`0000.1111.0012`). Leaf-2 używa `0000.2222.3333` dopiero przy wysłaniu ramki do `Host-A5`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-irb-asymmetric-irb-mechanics
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-asymmetric-irb-mechanics',
    {
      title: 'Механіка Asymmetric IRB: маршрутизація лише на вході, L2-комутація на виході та межі масштабування VLAN',
      designBrief:
        'Проаналізуйте пересилання Asymmetric IRB за RFC 9135, де маршрутизація відбувається виключно на вхідному Leaf, а тунель VXLAN несе цільовий L2VNI, змушуючи кожен Leaf тримати всі VLAN орендаря.',
      overview:
        'За моделі **Asymmetric IRB** (RFC 9135) L3-маршрутизація виконується **лише один раз** — на **вхідному Leaf**. Коли `Host-A1` (`VLAN 10`, `10.10.10.11` на Leaf-1) надсилає трафік до `Host-A5` (`VLAN 20`, `10.10.20.22` на Leaf-2), Leaf-1 маршрутизує пакет із `Vlan10` у `Vlan20` локально, знаходить `10.10.20.22` через EVPN Type-2 із **цільовим L2VNI `10020`** і MAC `Host-A5`, перезаписує внутрішні MAC на `{SMAC = 0000.2222.3333, DMAC = Host-A5 MAC}` та інкапсулює кадр у **L2VNI `10020`**. Leaf-2 отримує `VNI 10020` і просто виконує **L2-комутацію** в `Eth1/2`. Оскільки зворотний трафік повертається в `L2VNI 10010` (різні VNI в кожен бік), **кожен Leaf мусить мати всі VLAN та L2VNI орендаря**. ',
      keyConcepts: [
        {
          term: 'Асиметричний потік VNI (`L2VNI 10020` туди / `L2VNI 10010` назад)',
          detail: 'Прямий потік `VLAN 10 -> VLAN 20` інкапсулюється на Leaf-1 одразу у **вихідний L2VNI `10020`**. Зворотний потік `VLAN 20 -> VLAN 10` маршрутизується на Leaf-2 та інкапсулюється в **L2VNI `10010`**. L3VNI (`50001`) у дроті взагалі не використовується.'
        },
        {
          term: 'Чому кожен Leaf повинен містити всі VLAN і L2VNI орендаря',
          detail: 'Щоб змаршрутизувати `Host-A1 -> Host-A5` на вході, Leaf-1 ПОВИНЕН мати `interface Vlan20`, `vlan 20 -> vn-segment 10020`, `member vni 10020` та `evpn -> vni 10020 l2` — навіть за повної відсутності локальних серверів у VLAN 20 на Leaf-1.'
        },
        {
          term: 'Вибухове зростання таблиць ARP/MAC на великих фабриках',
          detail: 'Оскільки кожен Leaf розтягує всі VLAN/L2VNI орендаря та імпортує всі віддалені Type-2 MAC/IP для всіх підмереж, таблиці MAC, ARP та списки реплікації Type-3 IMET ростуть лінійно від загальної кількості хостів у фабриці.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вхідний пошук і перезапис внутрішніх MAC у Asymmetric IRB',
          detail: 'На Leaf-1 пакет `Host-A1` (`{SMAC: Host-A1, DMAC: 0000.2222.3333}`) маршрутизується з `Vlan10` у `Vlan20` (`VRF_CORP`), знаходить суміжність `10.10.20.22` (`0050.5600.0022` із Type-2 `L2VNI 10020`), перезаписує внутрішній Ethernet на `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0022}` та інкапсулює у `VNI 10020` до `10.255.1.12`.'
        },
        {
          title: 'Вихідна комутація та обмеження для «мовчазних» хостів',
          detail: 'Leaf-2 декапсулює `VNI 10020` і комутує в `Eth1/2`. Якщо ж `Host-A5` мовчить (немає Type-2 `/32`), Leaf-1 бачить `10.10.20.0/24` як локально підключену підмережу на `Vlan20` і змушений флудити ARP-запит через `L2VNI 10020` на всі VTEP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Cisco Nexus 9000 BGP EVPN за замовчуванням стандартизовано на **Symmetric IRB** (`L3VNI`). Змішування припущень Asymmetric IRB без створення `VLAN 20` на Leaf-1 миттєво призводить до відкидання пакетів через відсутність цільового L2VNI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Уникайте Asymmetric IRB у великих мультитенантних фабриках Nexus 9000; перехід із Asymmetric на Symmetric вимагає спершу розгорнути `L3VNI` (`vrf context vni`, `Vlan3001 ip forward`, `associate-vrf`) на всіх Leaf під захистом `checkpoint pre-irb-mode`.'
        }
      ],
      cliTitles: [
        'Вимога повного сліду Asymmetric IRB: обидва VLAN 10 і VLAN 20 обовʼязкові на Leaf-1 (Simulated evidence)',
        'Перевірка суміжності L2VNI та впливу на ємність таблиць MAC/ARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 20` на Leaf-1 містить віддалений `Host-A5` (`0050.5600.0022`) через `nve1(10.255.1.12)` у `L2VNI 10020` попри відсутність фізичних портів у VLAN 20, а `show hardware capacity forwarding` фіксує глобальне споживання MAC-таблиць.',
      comparisonTable: {
        title: 'Механіка пересилання та компроміси масштабування Asymmetric IRB',
        headers: ['Етап пересилання', 'Поведінка Asymmetric IRB', 'Операційний наслідок'],
        rows: [
          ['Пошук на вхідному Leaf', 'L2VNI -> Маршрут у VRF -> Вихідний L2VNI (`10020`)', 'Вхідний Leaf мусить мати цільовий VLAN і L2VNI'],
          ['VNI у дроті', 'Цільовий L2VNI (`10020` туди / `10010` назад)', 'Різні VNI в кожному напрямку; L3VNI не потрібен'],
          ['Внутрішні MAC у дроті', 'SMAC = Anycast GW MAC, DMAC = MAC віддаленого хоста', 'Вихідний Leaf бачить звичайний L2-кадр'],
          ['Пошук на вихідному Leaf', 'Тільки L2-пошук MAC у `VNI 10020` (без L3)', 'Простіший вихідний конвеєр без VRF lookup'],
          ['Масштаб VLAN на Leaf', 'Усі VLAN/VNI орендаря розтягнуті на кожен Leaf', 'Високе споживання MAC/ARP/IMET у всій фабриці']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-1 відкидає трафік від `Host-A1` (`VLAN 10`) до `Host-A5` (`10.10.20.22`) у дизайні Asymmetric IRB',
          causes: [
            'Інженер не створив `vlan 20`, `interface Vlan20` або `evpn -> vni 10020 l2` на Leaf-1, бо там немає серверів VLAN 20.',
            'На Leaf-1 є `Vlan20`, але пропущено `member vni 10020` під `interface nve1`.'
          ],
          resolution: [
            'Додайте `vlan 20 -> vn-segment 10020`, `interface Vlan20`, `nve1 member vni 10020` і `evpn -> vni 10020 l2` на Leaf-1 (або перейдіть на Symmetric IRB з L3VNI `50001`).',
            'Перевірте через `show ip arp vrf VRF_CORP` і `show l2route evpn mac evi 10020 all`, що `10.10.20.22` вказує на `10.255.1.12`.'
          ]
        },
        {
          symptom: 'На невеликих Leaf доступу спрацьовують пороги заповнення апаратної таблиці MAC попри малу кількість локальних портів',
          causes: [
            'Asymmetric IRB змушує кожен Leaf тримати всі VLAN орендаря та імпортувати всі віддалені MAC.',
            'Зайві блоки `evpn -> vni <id> l2` розтягують невикористовувані підмережі на всі Leaf.'
          ],
          resolution: [
            'Оцініть `show hardware capacity forwarding` і `show mac address-table count` на всіх Leaf.',
            'Перейдіть на **Symmetric IRB** із per-tenant `L3VNI`, щоб кожен Leaf тримав L2VNI лише для локально підключених VLAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування розтягнення L2VNI та L2-комутації на виході в Asymmetric IRB',
        objectives: [
          'Переконатися, чому Asymmetric IRB вимагає `VLAN 20` і `L2VNI 10020` на Leaf-1, коли `Host-A5` підключений лише до Leaf-2',
          'Перевірити асиметричну пару VNI (`10020` туди, `10010` назад) та перезапис SMAC на Anycast GW'
        ],
        steps: [
          'Налаштуйте `VLAN 10` (`10010`) і `VLAN 20` (`10020`) із Anycast SVI на Leaf-1 та Leaf-2 без L3VNI.',
          'Надішліть трафік від `Host-A1` (`10.10.10.11`, Leaf-1) до `Host-A5` (`10.10.20.22`, Leaf-2) та перевірте `show l2route evpn mac-ip all` на Leaf-1.',
          'Підтвердьте, що прямий потік використовує `VNI 10020` із `{SMAC: 0000.2222.3333, DMAC: Host-A5}`, а зворотний — `VNI 10010`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Asymmetric IRB називається «асиметричним»?',
          a: 'B1-B2: Тому що прямий і зворотний пакети між двома підмережами подорожують у різних VXLAN VNI та маршрутизуються лише на одному комутаторі. Деталі Senior: За RFC 9135 Leaf-1 маршрутизує `VLAN 10 -> VLAN 20` на вході та інкапсулює в цільовий `L2VNI 10020`; Leaf-2 лише комутує `10020` на L2 до `Host-A5`. Зворотний трафік маршрутизується на Leaf-2 і повертається в `L2VNI 10010`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яке головне обмеження масштабування має Asymmetric IRB у великому корпоративному дата-центрі?',
          a: 'B1-B2: Кожен Leaf-комутатор мусить налаштувати кожен VLAN орендаря й вивчити всі віддалені MAC-адреси по всій фабриці. Деталі Senior: Оскільки вхідна маршрутизація має вийти одразу у вихідний L2VNI, Leaf-1 не може маршрутизувати в `VLAN 20` без локально створених `VLAN 20`, SVI, `nve1 member vni` та EVPN MAC-VRF, що виснажує апаратні таблиці MAC/ARP/IMET.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У Asymmetric IRB якими є внутрішні Ethernet SMAC і DMAC усередині пакета VXLAN, що перетинає Spine?',
          a: 'B1-B2: Внутрішній SMAC — це Anycast Gateway MAC, а внутрішній DMAC — MAC-адреса цільового хоста. Деталі Senior: Оскільки Leaf-1 уже виконав L3-перехід із `Vlan10` у `Vlan20`, він перезаписує суміжність за ARP (`SMAC = 0000.2222.3333`, `DMAC = 0050.5600.0022`) перед інкапсуляцією в `L2VNI 10020`, тож Leaf-2 не потребує пошуку RMAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Як поводиться Asymmetric IRB, коли `Host-A5` (`10.10.20.22`) є «мовчазним» хостом без маршруту Type-2 у BGP EVPN?',
          a: 'B1-B2: Leaf-1 змушений флудити ARP-запит через `L2VNI 10020` на всі Leaf, які обслуговують VLAN 20. Деталі Senior: Оскільки `10.10.20.0/24` є локально підключеним SVI на Leaf-1, невідомий IP запускає ARP glean на `Vlan20`, що спричиняє BUM-флудинг через Type-3 IMET по всьому `L2VNI 10020` — ще одна причина надавати перевагу Symmetric IRB із Type-5 `/24`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mechanika Asymmetric IRB: routing tylko na wejściu, mostkowanie L2 na wyjściu i limity skali VLAN',
      designBrief:
        'Przeanalizuj przekazywanie Asymmetric IRB według RFC 9135, gdzie routing zachodzi wyłącznie na wejściowym Leafie, a tunel VXLAN przenosi docelowy L2VNI, zmuszając każdy Leaf do utrzymywania wszystkich VLAN-ów najemcy.',
      overview:
        'W trybie **Asymmetric IRB** (RFC 9135) routing L3 zachodzi **tylko raz** — na **wejściowym Leafie**. Gdy `Host-A1` (`VLAN 10`, `10.10.10.11` na Leaf-1) wysyła ruch do `Host-A5` (`VLAN 20`, `10.10.20.22` na Leaf-2), Leaf-1 routuje pakiet lokalnie z `Vlan10` do `Vlan20`, rozwiązuje `10.10.20.22` przez trasę EVPN Type-2 z **docelowym L2VNI `10020`** i MAC-em `Host-A5`, przepisuje wewnętrzne adresy MAC na `{SMAC = 0000.2222.3333, DMAC = Host-A5 MAC}` i enkapsuluje w **L2VNI `10020`**. Leaf-2 odbiera `VNI 10020` i wyłącznie **mostkuje L2** na `Eth1/2`. Ponieważ ruch powrotny wraca w `L2VNI 10010`, **każdy Leaf musi posiadać wszystkie VLAN-y i L2VNI najemcy**.',
      keyConcepts: [
        {
          term: 'Asymetryczny przepływ VNI (`L2VNI 10020` tam / `L2VNI 10010` z powrotem)',
          detail: 'Ruch w przód `VLAN 10 -> VLAN 20` jest enkapsulowany na Leaf-1 bezpośrednio w **wyjściowy L2VNI `10020`**. Ruch powrotny `VLAN 20 -> VLAN 10` jest routowany na Leaf-2 i enkapsulowany w **L2VNI `10010`**. L3VNI (`50001`) nie pojawia się w ogóle w sieci.'
        },
        {
          term: 'Dlaczego każdy Leaf musi mieć wszystkie VLAN-y i L2VNI najemcy',
          detail: 'Aby zroutować `Host-A1 -> Host-A5` na wejściu, Leaf-1 MUSI mieć `interface Vlan20`, `vlan 20 -> vn-segment 10020`, `member vni 10020` oraz `evpn -> vni 10020 l2` — nawet jeśli żaden serwer z VLAN 20 nie stoi na Leaf-1.'
        },
        {
          term: 'Eksplozja tablic ARP/MAC w dużych fabrykach wielonajemczych',
          detail: 'Ponieważ każdy Leaf rozciąga wszystkie VLAN/L2VNI najemcy i importuje wszystkie zdalne trasy Type-2 MAC/IP dla każdej podsieci, sprzętowe tablice MAC, ARP oraz listy replikacji Type-3 IMET rosną liniowo wraz z łączną liczbą hostów w fabryce.'
        }
      ],
      architectureDetails: [
        {
          title: 'Lookup wejściowy i przepisanie wewnętrznych MAC w Asymmetric IRB',
          detail: 'Na Leaf-1 ramka `Host-A1` (`{SMAC: Host-A1, DMAC: 0000.2222.3333}`) jest routowana z `Vlan10` do `Vlan20` (`VRF_CORP`), pobiera sąsiedztwo `10.10.20.22` (`0050.5600.0022` z Type-2 `L2VNI 10020`), przepisuje wewnętrzny Ethernet na `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0022}` i enkapsuluje w `VNI 10020` do `10.255.1.12`.'
        },
        {
          title: 'Mostkowanie wyjściowe i ograniczenie dla cichych hostów',
          detail: 'Leaf-2 dekapsuluje `VNI 10020` i mostkuje na `Eth1/2`. Jeśli jednak `Host-A5` milczy (brak Type-2 `/32`), Leaf-1 widzi `10.10.20.0/24` jako lokalnie podłączoną podsieć na `Vlan20` i musi rozsyłać żądanie ARP przez `L2VNI 10020` do wszystkich VTEP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Cisco Nexus 9000 BGP EVPN domyślnie i produkcyjnie stosuje **Symmetric IRB** (`L3VNI`). Mieszanie założeń Asymmetric IRB bez utworzenia `VLAN 20` na Leaf-1 natychmiast powoduje odrzucanie pakietów z braku docelowego L2VNI.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Unikaj Asymmetric IRB w dużych wielonajemczych fabrykach Nexus 9000; migracja z Asymmetric do Symmetric wymaga najpierw wdrożenia `L3VNI` (`vrf context vni`, `Vlan3001 ip forward`, `associate-vrf`) na wszystkich Leafach z kopią `checkpoint pre-irb-mode`.'
        }
      ],
      cliTitles: [
        'Wymóg pełnego śladu Asymmetric IRB: oba VLAN 10 i VLAN 20 wymagane na Leaf-1 (Simulated evidence)',
        'Inspekcja sąsiedztwa L2VNI i wpływu na pojemność tablic MAC/ARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 20` na Leaf-1 zawiera zdalny `Host-A5` (`0050.5600.0022`) wskazujący na `nve1(10.255.1.12)` przez `L2VNI 10020` mimo braku fizycznych portów w VLAN 20, a `show hardware capacity forwarding` odzwierciedla globalne zużycie tablic MAC.',
      comparisonTable: {
        title: 'Mechanika przekazywania i kompromisy skalowania Asymmetric IRB',
        headers: ['Etap przekazywania', 'Zachowanie Asymmetric IRB', 'Konsekwencja operacyjna'],
        rows: [
          ['Lookup na wejściowym Leafie', 'L2VNI -> Routing w VRF -> Wyjściowy L2VNI (`10020`)', 'Wejściowy Leaf musi posiadać docelowy VLAN i L2VNI'],
          ['VNI przesyłany w sieci', 'Docelowy L2VNI (`10020` tam / `10010` z powrotem)', 'Inny VNI w każdym kierunku; L3VNI niepotrzebny'],
          ['Wewnętrzne MAC w sieci', 'SMAC = Anycast GW MAC, DMAC = MAC zdalnego hosta', 'Wyjściowy Leaf widzi zwykłą ramkę mostkowaną L2'],
          ['Lookup na wyjściowym Leafie', 'Wyłącznie lookup L2 MAC w `VNI 10020` (bez L3)', 'Prostszy potok wyjściowy, zero lookupu VRF na wyjściu'],
          ['Skala VLAN na Leafie', 'Wszystkie VLAN/VNI najemcy rozciągnięte na każdy Leaf', 'Wysokie zużycie tablic MAC/ARP/IMET w całej fabryce']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-1 porzuca ruch z `Host-A1` (`VLAN 10`) do `Host-A5` (`10.10.20.22`) w architekturze Asymmetric IRB',
          causes: [
            'Inżynier pominął `vlan 20`, `interface Vlan20` lub `evpn -> vni 10020 l2` na Leaf-1, gdyż nie ma tam serwerów w VLAN 20.',
            'Leaf-1 ma `Vlan20`, lecz zabrakło `member vni 10020` pod `interface nve1`.'
          ],
          resolution: [
            'Skonfiguruj `vlan 20 -> vn-segment 10020`, `interface Vlan20`, `nve1 member vni 10020` oraz `evpn -> vni 10020 l2` na Leaf-1 (lub przejdź na Symmetric IRB z L3VNI `50001`).',
            'Zweryfikuj przez `show ip arp vrf VRF_CORP` i `show l2route evpn mac evi 10020 all`, że `10.10.20.22` wskazuje na `10.255.1.12`.'
          ]
        },
        {
          symptom: 'Alarmy przepełnienia sprzętowej tablicy MAC pojawiają się na małych Leafach dostępowych mimo niewielu lokalnych serwerów',
          causes: [
            'Asymmetric IRB wymusza na każdym Leafie tworzenie wszystkich VLAN-ów najemcy i import wszystkich zdalnych MAC-ów.',
            'Zbędne sekcje `evpn -> vni <id> l2` rozciągają nieużywane podsieci na każdy Leaf.'
          ],
          resolution: [
            'Sprawdź `show hardware capacity forwarding` oraz `show mac address-table count` na wszystkich Leafach.',
            'Migruj do **Symmetric IRB** z per-tenant `L3VNI`, aby Leafy tworzyły L2VNI wyłącznie dla lokalnie podpiętych VLAN-ów.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie rozciągnięcia L2VNI i mostkowania wyjściowego w Asymmetric IRB',
        objectives: [
          'Zrozumieć, dlaczego Asymmetric IRB wymaga `VLAN 20` i `L2VNI 10020` na Leaf-1, gdy `Host-A5` stoi wyłącznie na Leaf-2',
          'Zweryfikować asymetryczną parę VNI (`10020` tam, `10010` z powrotem) oraz przepisanie SMAC na Anycast GW'
        ],
        steps: [
          'Skonfiguruj `VLAN 10` (`10010`) i `VLAN 20` (`10020`) z Anycast SVI na Leaf-1 oraz Leaf-2 bez L3VNI.',
          'Wyślij ruch z `Host-A1` (`10.10.10.11`, Leaf-1) do `Host-A5` (`10.10.20.22`, Leaf-2) i sprawdź `show l2route evpn mac-ip all` na Leaf-1.',
          'Potwierdź, że kierunek w przód używa `VNI 10020` z `{SMAC: 0000.2222.3333, DMAC: Host-A5}`, a powrót `VNI 10010`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Asymmetric IRB nazywa się „asymetrycznym”?',
          a: 'B1-B2: Ponieważ pakiety tam i z powrotem między dwiema podsieciami wędrują w różnych VXLAN VNI i są routowane tylko na jednym przełączniku. Szczegóły Senior: Zgodnie z RFC 9135 Leaf-1 routuje `VLAN 10 -> VLAN 20` na wejściu i enkapsuluje w docelowy `L2VNI 10020`; Leaf-2 jedynie mostkuje `10020` w L2 do `Host-A5`. Ruch powrotny routuje Leaf-2 i odsyła w `L2VNI 10010`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie jest największe ograniczenie skalowalności Asymmetric IRB w dużym korporacyjnym centrum danych?',
          a: 'B1-B2: Każdy przełącznik Leaf musi skonfigurować każdy VLAN najemcy i uczyć się każdego zdalnego adresu MAC w całej fabryce. Szczegóły Senior: Ponieważ routing wejściowy musi trafić bezpośrednio do wyjściowego L2VNI, Leaf-1 nie może zroutować do `VLAN 20` bez lokalnie zdefiniowanych `VLAN 20`, SVI, `nve1 member vni` i EVPN MAC-VRF, co wyczerpuje sprzętowe zasoby MAC/ARP/IMET.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie są wewnętrzne adresy Ethernet SMAC i DMAC wewnątrz pakietu VXLAN przechodzącego przez Spine w Asymmetric IRB?',
          a: 'B1-B2: Wewnętrzny SMAC to Anycast Gateway MAC, a wewnętrzny DMAC to adres MAC docelowego hosta. Szczegóły Senior: Ponieważ Leaf-1 wykonał już skok L3 z `Vlan10` do `Vlan20`, przepisuje sąsiedztwo ARP (`SMAC = 0000.2222.3333`, `DMAC = 0050.5600.0022`) przed enkapsulacją w `L2VNI 10020`, dzięki czemu Leaf-2 nie potrzebuje wyszukiwania RMAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zachowuje się Asymmetric IRB, gdy `Host-A5` (`10.10.20.22`) jest cichym hostem bez trasy Type-2 w BGP EVPN?',
          a: 'B1-B2: Leaf-1 musi zalać żądanie ARP przez `L2VNI 10020` do wszystkich Leafów uczestniczących w VLAN 20. Szczegóły Senior: Ponieważ `10.10.20.0/24` jest bezpośrednio podłączonym SVI na Leaf-1, nierozwiązany IP uruchamia ARP glean na `Vlan20`, co wywołuje zalewanie BUM przez Type-3 IMET w `L2VNI 10020` — kolejny powód wyboru Symmetric IRB z Type-5 `/24`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-irb-symmetric-irb-mechanics
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-symmetric-irb-mechanics',
    {
      title: 'Механіка Symmetric IRB: подвійний L3-пошук (L2VNI -> L3VNI -> L2VNI), перезапис RMAC і локалізація VLAN',
      designBrief:
        'Опануйте промисловий стандарт Cisco Nexus 9000 EVPN: подвійний L3-пошук Symmetric IRB, привʼязку Extended Community Router MAC та локалізоване виділення VLAN на окремих Leaf.',
      overview:
        '**Symmetric IRB** (RFC 9135) — виробничий стандарт для фабрик Cisco Nexus 9000 EVPN-VXLAN. І прямий, і зворотний міжпідмережеві потоки використовують у дроті **один і той самий L3VNI орендаря** (`50001` для `VRF_CORP`) та проходять **два L3-пошуки**: спершу на **вхідному Leaf** (із вхідного `L2VNI 10010` у `L3VNI 50001`), а вдруге на **вихідному Leaf** (із `L3VNI 50001` у вихідний `L2VNI 10020`). Оскільки Leaf-1 достатньо знати віддалений префікс `/32` (Type-2) або `/24` (Type-5), **VTEP IP** і **Router MAC (RMAC)** Leaf-2 та спільний **L3VNI `50001`**, Leaf-1 взагалі **не потребує** локальних `VLAN 20` чи `L2VNI 10020`.',
      keyConcepts: [
        {
          term: 'Подвійний L3-конвеєр: L2VNI -> L3VNI -> L2VNI',
          detail: 'Вхідний Leaf-1 приймає `VLAN 10` (`L2VNI 10010`), зменшує TTL, перезаписує внутрішні MAC на `{SMAC: Leaf-1 RMAC, DMAC: Leaf-2 RMAC}` та інкапсулює у `L3VNI 50001`. Вихідний Leaf-2 декапсулює `L3VNI 50001`, звіряє внутрішній DMAC зі своїм RMAC, виконує другий L3-пошук у `VRF_CORP`, ще раз зменшує TTL, перезаписує MAC на `{SMAC: 0000.2222.3333, DMAC: Host-A5 MAC}` і видає в `VLAN 20`.'
        },
        {
          term: 'Extended Community Router MAC (RMAC, Type 0x0603)',
          detail: 'Кожен маршрут Type-2 (із IP та RT L3VNI) і кожен маршрут Type-5 IP Prefix несе системний MAC свого VTEP у спільноті **EVPN Router’s MAC Extended Community** (`0000.1111.0012` для Leaf-2). Leaf-1 записує цей RMAC у таблицю суміжностей для `L3VNI 50001`.'
        },
        {
          term: 'Чому хостові маршрути Type-2 несуть два RT та дві мітки',
          detail: 'Коли Leaf-2 вивчає `Host-A5` (`10.10.20.22` / `0050.5600.0022`) на `Vlan20`, NX-OS експортує **Type-2 MAC/IP** із **Label 1 = L2VNI `10020`**, **Label 2 = L3VNI `50001`**, **RT `65100:10020`** (MAC-VRF), **RT `65100:50001`** (IP-VRF) та **RMAC**. Leaf-1 відхиляє `10020`, якщо VLAN 20 відсутній локально, проте імпортує `/32` у `VRF_CORP` через `65100:50001`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Локалізований слід VLAN і вибіркова інстанціація VNI',
          detail: 'У Symmetric IRB `VLAN 10` (`10010`) існує лише на Leaf із серверами VLAN 10 (Leaf-1), а `VLAN 20` (`10020`) — лише на Leaf із серверами VLAN 20 (Leaf-2). Лише `VRF_CORP` та `L3VNI 50001` присутні на всіх залучених Leaf, радикально зменшуючи таблиці MAC, ARP та радіус флудингу BUM.'
        },
        {
          title: 'Поведінка TTL у Symmetric проти Asymmetric IRB',
          detail: 'Оскільки Symmetric IRB виконує **два** L3-переходи маршрутизації (вхідний Leaf + вихідний Leaf), **внутрішній IP TTL зменшується на 2** (на відміну від Asymmetric IRB, де TTL зменшується на 1). Зовнішній IP TTL тунелю VXLAN незалежний (255 -> 254 через Spine).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'У фабриках eBGP або багатохопових топологіях, якщо Spine RR чи межовий вузол переписує BGP `next-hop` на себе без `next-hop-unchanged` (або зрізає RMAC Extended Community), Leaf-1 інкапсулює `L3VNI 50001` на хибний VTEP або хибний RMAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед перемиканням tenant VRF перевірте RMAC у `show nve interface nve1 detail` та Label-2 / RMAC у `show bgp l2vpn evpn`. Зніміть `checkpoint pre-sym-irb` перед змінами `vrf context` чи `associate-vrf` для миттєвого відкату.'
        },
          'Передумова та ризик: вхідний і вихідний VTEP повинні мати активний L3VNI тенанта, узгоджені RT і коректні Router-MAC, інакше Symmetric IRB відкине прямий або зворотний трафік.'
        ],
      cliTitles: [
        'Локалізована конфігурація Leaf-1 проти Leaf-2 для Symmetric IRB (спільний VRF_CORP / L3VNI 50001) (Simulated evidence)',
        'Перевірка подвійних міток, RMAC Extended Community та суміжності L3VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.20.22` на Leaf-1 показує `Label: 10020, 50001`, `Router MAC: 0000.1111.0012`, `RT: 65100:10020 65100:50001`, а `show ip route 10.10.20.22 vrf VRF_CORP detail` встановлює `/32` через `10.255.1.12%default, segid: 50001, encap: VXLAN` попри відсутність `VLAN 20` на Leaf-1.',
      comparisonTable: {
        title: 'Покроковий конвеєр Symmetric IRB: вхідний Leaf-1 проти вихідного Leaf-2',
        headers: ['Етап конвеєра', 'Вхідний Leaf-1 (`10.255.1.11`)', 'Вихідний Leaf-2 (`10.255.1.12`)'],
        rows: [
          ['Вхідна інкапсуляція', '802.1Q VLAN 10 на `Eth1/1`', 'VXLAN UDP/4789, `VNI = 50001` на `nve1`'],
          ['L3-пошук у VRF', '`VRF_CORP` (`L3VNI 50001`)', '`VRF_CORP` (`Vlan3001 -> ip forward`)'],
          ['Перевірка внутрішнього DMAC', 'Збігається з Anycast GW `0000.2222.3333`', 'Збігається з Leaf-2 RMAC `0000.1111.0012`'],
          ['Перезапис внутрішніх MAC', 'SMAC=`0000.1111.0011`, DMAC=`0000.1111.0012`', 'SMAC=`0000.2222.3333`, DMAC=`0050.5600.0022`'],
          ['Вихідна дія', 'Інкапсуляція `L3VNI 50001` до `10.255.1.12`', 'Передача в `Eth1/2` у `VLAN 20` (`L2VNI 10020`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-1 отримує EVPN Type-2 для `10.10.20.22` з `Label: 10020, 50001` у BGP, але в `show ip route vrf VRF_CORP` немає `/32`',
          causes: [
            'На Leaf-1 пропущено `route-target import 65100:50001 evpn` у `vrf context VRF_CORP` або не збігається `vni 50001`.',
            'Spine RR чи eBGP-політика обрізали Extended Communities (відсутній `send-community extended`).'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn 10.10.20.22` на наявність `RT:65100:50001 ENCAP:8 Router MAC:0000.1111.0012`.',
            'Переконайтеся в однаковому `route-target both 65100:50001 evpn` та `send-community extended` на всіх сусідах BGP EVPN.'
          ]
        },
        {
          symptom: 'Leaf-1 інкапсулює пакети `L3VNI 50001` до Leaf-2, але Leaf-2 відкидає їх під час декапсуляції',
          causes: [
            'На Leaf-2 транзитний SVI `Vlan3001` без `ip forward` або в стані `shutdown`.',
            'Невідповідність RMAC через застаріле оновлення BGP або відсутній `member vni 50001 associate-vrf`.'
          ],
          resolution: [
            'Перевірте `show nve vni 50001` (`State: Up`, `Type: L3 [VRF_CORP]`) та `show interface Vlan3001` (`up/up`, `ip forward`) на Leaf-2.',
            'Порівняйте RMAC у `show nve peers` на Leaf-1 із Router MAC у `show nve interface nve1 detail` на Leaf-2.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Symmetric IRB із розділеними локальними VLAN на різних Leaf',
        objectives: [
          'Розгорнути `VLAN 10` (`10010`) лише на Leaf-1 і `VLAN 20` (`10020`) лише на Leaf-2 зі спільним `VRF_CORP` (`L3VNI 50001`)',
          'Простежити подвійний L3-пошук, внутрішній перезапис RMAC та зменшення TTL на 2'
        ],
        steps: [
          'Видаліть `VLAN 20` з Leaf-1 і `VLAN 10` з Leaf-2, зберігши `VRF_CORP` і `L3VNI 50001` на обох вузлах.',
          'На Leaf-1 переконайтеся, що `show vlan` не має VLAN 20, проте `show ip route vrf VRF_CORP` вивчив `10.10.20.22/32` (Type-2) та `10.10.20.0/24` (Type-5) через `segid: 50001`.',
          'Пропінгуйте `Host-A1 -> Host-A5`, зафіксувавши зменшення TTL на 2 (`64 -> 62`) і RMAC Leaf-2 у `show nve peers`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Symmetric IRB масштабується значно краще за Asymmetric IRB у багатолистових фабриках?',
          a: 'B1-B2: Кожному Leaf потрібні лише VLAN та L2VNI для локально підключених серверів, замість розтягування всіх VLAN орендаря всюди. Деталі Senior: У Symmetric IRB Leaf-1 маршрутизує `Host-A1` у `L3VNI 50001` до RMAC Leaf-2, використовуючи лише `VRF_CORP` і `L3VNI 50001`, не створюючи `VLAN 20` і не імпортуючи L2-таблиці `10020`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Які дві мітки містяться в EVPN Type-2 MAC/IP оголошенні для Symmetric IRB і який VTEP використовує кожну з них?',
          a: 'B1-B2: Label 1 — це L2VNI (`10020`) для L2-комутації, а Label 2 — L3VNI (`50001`) для L3-маршрутизації. Деталі Senior: Комутатори з локальним `VLAN 20` імпортують маршрут за L2VNI RT (`65100:10020`) для програмування MAC через `Label 1`. Комутатори, що тримають лише `VRF_CORP` без `VLAN 20`, імпортують `/32` IP за L3VNI RT (`65100:50001`) і використовують `Label 2 = 50001` та RMAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому внутрішній IP TTL зменшується на 2 у міжлистовому трафіку Symmetric IRB?',
          a: 'B1-B2: Тому що пакет маршрутизується двічі — один раз на вхідному Leaf і вдруге на вихідному Leaf. Деталі Senior: На Leaf-1 маршрутизація з `Vlan10` у `L3VNI 50001` зменшує TTL на 1 (`64 -> 63`), а на Leaf-2 декапсуляція `L3VNI 50001` та маршрутизація з `Vlan3001` у `Vlan20` виконує другий L3-крок (`63 -> 62`).',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається в Symmetric IRB, якщо Leaf-1 отримує маршрут Type-2 `/32` від Leaf-2 без Extended Community Router MAC (RMAC)?',
          a: 'B1-B2: Leaf-1 не може сформувати валідну суміжність інкапсуляції L3VNI до Leaf-2, і міжлистовий трафік до хоста не працює. Деталі Senior: За RFC 9135 пакети L3VNI у внутрішньому Ethernet-кадрі адресуються на RMAC вихідного VTEP; без спільноти RMAC (`0x0603`) наступний перехід у FIB залишається нерозвʼязаним.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mechanika Symmetric IRB: podwójny lookup L3 (L2VNI -> L3VNI -> L2VNI), przepisanie RMAC i lokalizacja VLAN',
      designBrief:
        'Opanuj produkcyjny standard Cisco Nexus 9000 EVPN: podwójny lookup Layer 3 w Symmetric IRB, wiązanie Extended Community Router MAC oraz lokalne przydzielanie VLAN per Leaf.',
      overview:
        '**Symmetric IRB** (RFC 9135) to produkcyjny standard fabryk Cisco Nexus 9000 EVPN-VXLAN. Zarówno ruch w przód, jak i powrotny między podsieciami wykorzystuje w sieci **ten sam L3VNI najemcy** (`50001` dla `VRF_CORP`) i przechodzi **dwa wyszukiwania L3**: najpierw na **wejściowym Leafie** (z wejściowego `L2VNI 10010` do `L3VNI 50001`), a następnie na **wyjściowym Leafie** (z `L3VNI 50001` do wyjściowego `L2VNI 10020`). Ponieważ Leaf-1 potrzebuje wyłącznie zdalnego prefiksu `/32` (Type-2) lub `/24` (Type-5), adresu **VTEP IP**, **Router MAC (RMAC)** Leaf-2 oraz wspólnego **L3VNI `50001`**, Leaf-1 nie musi posiadać lokalnie `VLAN 20` ani `L2VNI 10020`.',
      keyConcepts: [
        {
          term: 'Podwójny potok L3: L2VNI -> L3VNI -> L2VNI',
          detail: 'Wejściowy Leaf-1 odbiera `VLAN 10` (`L2VNI 10010`), zmniejsza TTL, przepisuje wewnętrzne MAC na `{SMAC: Leaf-1 RMAC, DMAC: Leaf-2 RMAC}` i enkapsuluje w `L3VNI 50001`. Wyjściowy Leaf-2 dekapsuluje `L3VNI 50001`, sprawdza zgodność wewnętrznego DMAC ze swoim RMAC, wykonuje drugi lookup L3 w `VRF_CORP`, ponownie zmniejsza TTL, przepisuje MAC na `{SMAC: 0000.2222.3333, DMAC: Host-A5 MAC}` i wysyła w `VLAN 20`.'
        },
        {
          term: 'Extended Community Router MAC (RMAC, Type 0x0603)',
          detail: 'Każda trasa Type-2 (z IP i RT L3VNI) oraz każda trasa Type-5 IP Prefix przenosi systemowy MAC swojego VTEP w **EVPN Router’s MAC Extended Community** (`0000.1111.0012` dla Leaf-2). Leaf-1 instaluje ten RMAC w sprzętowej tablicy sąsiedztw dla `L3VNI 50001`.'
        },
        {
          term: 'Dlaczego trasy hostowe Type-2 przenoszą dwa RT i dwie etykiety',
          detail: 'Gdy Leaf-2 uczy się `Host-A5` (`10.10.20.22` / `0050.5600.0022`) na `Vlan20`, NX-OS eksportuje **Type-2 MAC/IP** zawierający **Label 1 = L2VNI `10020`**, **Label 2 = L3VNI `50001`**, **RT `65100:10020`** (MAC-VRF), **RT `65100:50001`** (IP-VRF) oraz **RMAC**. Leaf-1 odrzuca `10020`, gdy brak VLAN 20 lokalnie, lecz importuje `/32` do `VRF_CORP` przez `65100:50001`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zlokalizowany zasięg VLAN i selektywna instancjacja VNI',
          detail: 'W Symmetric IRB `VLAN 10` (`10010`) istnieje tylko na Leafach z serwerami VLAN 10 (Leaf-1), a `VLAN 20` (`10020`) — tylko na Leafach z serwerami VLAN 20 (Leaf-2). Jedynie `VRF_CORP` i `L3VNI 50001` są wspólne na wszystkich Leafach najemcy, drastycznie redukując tablice MAC, ARP oraz zasięg zalewania BUM.'
        },
        {
          title: 'Zachowanie TTL w Symmetric vs Asymmetric IRB',
          detail: 'Ponieważ Symmetric IRB wykonuje **dwa** skoki routingu L3 (wejściowy Leaf + wyjściowy Leaf), **wewnętrzny IP TTL spada o 2** (w przeciwieństwie do Asymmetric IRB, gdzie TTL spada o 1). Zewnętrzny TTL nagłówka VXLAN jest niezależny (255 -> 254 przez Spine).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'W fabrykach eBGP lub wieloskokowych, jeśli Spine RR lub router brzegowy przepisze BGP `next-hop` na siebie bez `next-hop-unchanged` (lub usunie RMAC Extended Community), Leaf-1 zaenkapsuluje `L3VNI 50001` na błędny VTEP lub błędny RMAC.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed przełączeniem VRF zweryfikuj RMAC w `show nve interface nve1 detail` oraz atrybuty Label-2 / RMAC w `show bgp l2vpn evpn`. Wykonaj `checkpoint pre-sym-irb` przed edycją `vrf context` lub `associate-vrf`, aby móc błyskawicznie cofnąć zmiany.'
        },
          'Warunek wstępny i ryzyko: zarówno wejściowy, jak i wyjściowy VTEP muszą mieć aktywny L3VNI tenanta, zgodne RT i poprawne Router-MAC, inaczej Symmetric IRB odrzuci ruch.'
        ],
      cliTitles: [
        'Zlokalizowana konfiguracja Leaf-1 vs Leaf-2 w Symmetric IRB (wspólny VRF_CORP / L3VNI 50001) (Simulated evidence)',
        'Inspekcja podwójnych etykiet, RMAC Extended Community i sąsiedztwa L3VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.20.22` na Leaf-1 pokazuje `Label: 10020, 50001`, `Router MAC: 0000.1111.0012`, `RT: 65100:10020 65100:50001`, a `show ip route 10.10.20.22 vrf VRF_CORP detail` instaluje `/32` przez `10.255.1.12%default, segid: 50001, encap: VXLAN` mimo braku `VLAN 20` na Leaf-1.',
      comparisonTable: {
        title: 'Potok krok po kroku w Symmetric IRB: wejściowy Leaf-1 vs wyjściowy Leaf-2',
        headers: ['Etap potoku', 'Wejściowy Leaf-1 (`10.255.1.11`)', 'Wyjściowy Leaf-2 (`10.255.1.12`)'],
        rows: [
          ['Enkapsulacja wejściowa', '802.1Q VLAN 10 na `Eth1/1`', 'VXLAN UDP/4789, `VNI = 50001` na `nve1`'],
          ['Lookup L3 w VRF', '`VRF_CORP` (`L3VNI 50001`)', '`VRF_CORP` (`Vlan3001 -> ip forward`)'],
          ['Kontrola wewnętrznego DMAC', 'Pasuje do Anycast GW `0000.2222.3333`', 'Pasuje do Leaf-2 RMAC `0000.1111.0012`'],
          ['Przepisanie wewnętrznych MAC', 'SMAC=`0000.1111.0011`, DMAC=`0000.1111.0012`', 'SMAC=`0000.2222.3333`, DMAC=`0050.5600.0022`'],
          ['Akcja wyjściowa', 'Enkapsulacja `L3VNI 50001` do `10.255.1.12`', 'Wysłanie na `Eth1/2` w `VLAN 20` (`L2VNI 10020`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-1 otrzymuje EVPN Type-2 dla `10.10.20.22` z `Label: 10020, 50001` w BGP, ale `show ip route vrf VRF_CORP` nie ma wpisu `/32`',
          causes: [
            'Na Leaf-1 brakuje `route-target import 65100:50001 evpn` w `vrf context VRF_CORP` lub nie zgadza się `vni 50001`.',
            'Spine RR lub polityka eBGP usunęły Extended Communities (brak `send-community extended`).'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn 10.10.20.22` pod kątem obecności `RT:65100:50001 ENCAP:8 Router MAC:0000.1111.0012`.',
            'Zweryfikuj identyczne `route-target both 65100:50001 evpn` oraz `send-community extended` na wszystkich sesjach BGP EVPN.'
          ]
        },
        {
          symptom: 'Leaf-1 enkapsuluje pakiety `L3VNI 50001` w stronę Leaf-2, ale Leaf-2 odrzuca je przy dekapsulacji',
          causes: [
            'Na Leaf-2 tranzytowy SVI `Vlan3001` nie ma `ip forward` lub jest w stanie `shutdown`.',
            'Niezgodność RMAC spowodowana nieaktualnym wpisem BGP lub brakiem `member vni 50001 associate-vrf`.'
          ],
          resolution: [
            'Sprawdź `show nve vni 50001` (`State: Up`, `Type: L3 [VRF_CORP]`) i `show interface Vlan3001` (`up/up`, `ip forward`) na Leaf-2.',
            'Porównaj RMAC w `show nve peers` na Leaf-1 z Router MAC w `show nve interface nve1 detail` na Leaf-2.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symmetric IRB z rozłącznymi lokalnymi VLAN-ami na różnych Leafach',
        objectives: [
          'Wdrożyć `VLAN 10` (`10010`) wyłącznie na Leaf-1 i `VLAN 20` (`10020`) wyłącznie na Leaf-2 ze wspólnym `VRF_CORP` (`L3VNI 50001`)',
          'Prześledzić podwójny lookup L3, wewnętrzne przepisanie RMAC oraz spadek TTL o 2'
        ],
        steps: [
          'Usuń `VLAN 20` z Leaf-1 i `VLAN 10` z Leaf-2, zachowując `VRF_CORP` i `L3VNI 50001` na obu węzłach.',
          'Sprawdź na Leaf-1, że `show vlan` nie ma VLAN 20, lecz `show ip route vrf VRF_CORP` nauczył się `10.10.20.22/32` (Type-2) i `10.10.20.0/24` (Type-5) przez `segid: 50001`.',
          'Wykonaj ping `Host-A1 -> Host-A5`, potwierdzając spadek TTL o 2 (`64 -> 62`) oraz RMAC Leaf-2 w `show nve peers`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Symmetric IRB skaluje się znacznie lepiej niż Asymmetric IRB w wielo-Leafowych fabrykach?',
          a: 'B1-B2: Leafy potrzebują tylko tych VLAN-ów i L2VNI, dla których mają lokalnie podpięte serwery, zamiast rozciągać wszystkie VLAN-y najemcy wszędzie. Szczegóły Senior: W Symmetric IRB Leaf-1 routuje `Host-A1` do `L3VNI 50001` na RMAC Leaf-2, używając wyłącznie `VRF_CORP` i `L3VNI 50001`, bez tworzenia `VLAN 20` ani importu tablic MAC dla `10020`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie dwie etykiety znajdują się w ogłoszeniu EVPN Type-2 MAC/IP dla Symmetric IRB i który VTEP używa każdej z nich?',
          a: 'B1-B2: Label 1 to L2VNI (`10020`) do mostkowania, a Label 2 to L3VNI (`50001`) do routingu. Szczegóły Senior: Leafy posiadające lokalnie `VLAN 20` importują trasę przez L2VNI RT (`65100:10020`), programując MAC przez `Label 1`. Leafy obsługujące tylko `VRF_CORP` bez `VLAN 20` importują `/32` IP przez L3VNI RT (`65100:50001`), używając `Label 2 = 50001` i RMAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego wewnętrzny IP TTL maleje o 2 w ruchu między Leafami w Symmetric IRB?',
          a: 'B1-B2: Ponieważ pakiet jest routowany dwukrotnie — raz przez wejściowy Leaf i drugi raz przez wyjściowy Leaf. Szczegóły Senior: Na Leaf-1 routing z `Vlan10` do `L3VNI 50001` zmniejsza TTL o 1 (`64 -> 63`), a na Leaf-2 dekapsulacja `L3VNI 50001` i routing z `Vlan3001` do `Vlan20` wykonują drugi skok L3 (`63 -> 62`).',
          difficulty: 'Senior'
        },
        {
          q: 'Co stanie się w Symmetric IRB, jeśli Leaf-1 otrzyma trasę Type-2 `/32` od Leaf-2 pozbawioną Extended Community Router MAC (RMAC)?',
          a: 'B1-B2: Leaf-1 nie zbuduje poprawnego sąsiedztwa enkapsulacji L3VNI do Leaf-2 i ruch między Leafami do tego hosta zawiedzie. Szczegóły Senior: Zgodnie z RFC 9135 pakiety L3VNI w wewnętrznej ramce Ethernet są zaadresowane na RMAC wyjściowego VTEP; bez wspólnoty RMAC (`0x0603`) następny przeskok w FIB pozostaje nierozwiązany.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-irb-sym-vs-asym-head-to-head
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-sym-vs-asym-head-to-head',
    {
      title: 'Symmetric проти Asymmetric IRB лоб у лоб: ідентичний потік, слід VLAN/VNI та пошуки в ASIC',
      designBrief:
        'Порівняйте Symmetric та Asymmetric IRB пліч-о-пліч на ідентичній топології Leaf-1 -> Spine -> Leaf-2 (`Host-A1` у VLAN 10 до `Host-A5` у VLAN 20), перевіривши слід VLAN/VNI на кожному Leaf і відмови.',
      overview:
        'Щоб остаточно закріпити архітектурну різницю між **Asymmetric IRB** та **Symmetric IRB**, розгляньмо ідентичний потік: `Host-A1` (`10.10.10.11`, `VLAN 10`, на **Leaf-1**) надсилає TCP-трафік до `Host-A5` (`10.10.20.22`, `VLAN 20`, на **Leaf-2**) у `VRF_CORP`, тоді як **Leaf-3** обслуговує лише `VLAN 30` (`10.10.30.0/24`) у `VRF_CORP`. У **Asymmetric IRB** Leaf-1, Leaf-2 **і Leaf-3** мусять налаштувати всі три VLAN і всі три L2VNI (`10010`, `10020`, `10030`), а дріт несе `VNI 10020` туди й `VNI 10010` назад. У **Symmetric IRB** Leaf-1 тримає **лише** `VLAN 10` (`10010`), Leaf-2 — **лише** `VLAN 20` (`10020`), Leaf-3 — **лише** `VLAN 30` (`10030`), усі поділяють `L3VNI 50001`, а обидва напрямки йдуть у `VNI 50001`.',
      keyConcepts: [
        {
          term: 'Матриця сліду налаштувань на кожен Leaf',
          detail: 'У фабриці на 64 Leaf із 500 підмережами орендарів **Asymmetric IRB** змушує створити `64 x 500 = 32 000` екземплярів SVI/VLAN/L2VNI, навіть якщо кожен Leaf тримає лише 10 підмереж. **Symmetric IRB** потребує `64 x 10 = 640` L2VNI плюс `64` L3VNI — **45-кратне скорочення** стану.'
        },
        {
          term: 'Пряме порівняння заголовків у дроті (`Host-A1 -> Host-A5`)',
          detail: 'У **Asymmetric IRB**: Outer VNI = `10020`, Inner SMAC = `0000.2222.3333` (Anycast GW), Inner DMAC = `0050.5600.0022` (`Host-A5`), TTL = `63`. У **Symmetric IRB**: Outer VNI = `50001`, Inner SMAC = `0000.1111.0011` (Leaf-1 RMAC), Inner DMAC = `0000.1111.0012` (Leaf-2 RMAC), TTL = `63` у дроті -> `62` на виході.'
        },
        {
          term: 'Досяжність «мовчазних» хостів і маршрутизація підмереж Type-5',
          detail: 'Asymmetric IRB робить кожен SVI локальним усюди, змушуючи флудити ARP через L2VNI. Symmetric IRB оголошує `/24` через **EVPN Type-5** у `L3VNI 50001`, дозволяючи Leaf-1 маршрутизувати до Leaf-2 ще до появи першого пакета від `Host-A5` (`Packet Walk #19`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Трасування Symmetric (посилання на Packet Walk #10)',
          detail: 'У `Packet Walk #10` Leaf-1 маршрутизує `VLAN 10 -> L3VNI 50001` на RMAC Leaf-2 (`0000.1111.0012`), Spine-1/2 роблять ECMP для зовнішніх IP (`10.255.1.11 -> 10.255.1.12`), а Leaf-2 виконує другий L3-пошук у `VRF_CORP` (`Vlan3001 -> Vlan20`) до `Host-A5`. Зворотний потік дзеркально використовує `L3VNI 50001`.'
        },
        {
          title: 'Трасування Asymmetric (посилання на Packet Walk #11)',
          detail: 'У `Packet Walk #11` Leaf-1 маршрутизує `Vlan10 -> Vlan20` локально, перезаписує SMAC на `0000.2222.3333` і DMAC на `0050.5600.0022` та інкапсулює в `L2VNI 10020`. Leaf-2 пропускає L3 і просто комутує `VNI 10020` у `Eth1/2`. Зворотний потік іде через `L2VNI 10010`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте режими Asymmetric та Symmetric IRB в межах одного VRF орендаря (коли Leaf-1 без `L3VNI 50001` шле `L2VNI 10020`, а Leaf-2 очікує `L3VNI 50001`). Несумісність призводить до одностороннього руйнування маршрутизації.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Стандартизуйте 100% впроваджень Nexus 9000 на **Symmetric IRB** (`L3VNI` + `associate-vrf`) з першого дня; під час аудиту застарілого Asymmetric тримайте `checkpoint pre-irb-audit` перед міграцією.'
        },
          'Відкат (rollback): якщо зміна моделі IRB для тестового тенанта спричиняє втрату пересилання, негайно відновіть збережений checkpoint NVE/VRF і перевірте L2VNI.'
        ],
      cliTitles: [
        'Аудит лоб у лоб: перевірка активних L2VNI проти L3VNI на кожному Leaf (Simulated evidence)',
        'Порівняння вибору маршрутів Type-2 / Type-5 у Symmetric IRB на Leaf-1 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): у Symmetric IRB `show nve vni` на Leaf-1 містить лише `10010` (`L2`) та `50001` (`L3 [VRF_CORP]`) без `10020`, але `show ip route vrf VRF_CORP` має `10.10.20.22/32` (Type-2 через `50001`) та `10.10.20.0/24` (Type-5 через `50001`).',
      comparisonTable: {
        title: 'Symmetric проти Asymmetric IRB лоб у лоб (`Host-A1` VLAN 10 -> `Host-A5` VLAN 20)',
        headers: ['Атрибут', 'Asymmetric IRB', 'Symmetric IRB (стандарт NX-OS)'],
        rows: [
          ['Обовʼязкові VLAN на Leaf-1', 'VLAN 10 І VLAN 20 (плюс усі інші VLAN орендаря)', 'ЛИШЕ VLAN 10 + транзитний VLAN 3001'],
          ['Обовʼязкові VLAN на Leaf-2', 'VLAN 10 І VLAN 20 (плюс усі інші VLAN орендаря)', 'ЛИШЕ VLAN 20 + транзитний VLAN 3001'],
          ['VNI у дроті (прямий потік)', 'L2VNI 10020 (вихідний L2VNI)', 'L3VNI 50001 (спільний L3VNI орендаря)'],
          ['VNI у дроті (зворотний потік)', 'L2VNI 10010 (інший VNI)', 'L3VNI 50001 (той самий VNI)'],
          ['Пошуки (вхід / вихід)', 'Вхід: L2->L3 | Вихід: лише L2', 'Вхід: L2->L3 | Вихід: L3->L2'],
          ['Внутрішні MAC у дроті', 'SMAC: `0000.2222.3333`, DMAC: `Host-A5`', 'SMAC: `Leaf-1 RMAC`, DMAC: `Leaf-2 RMAC`'],
          ['Зменшення внутрішнього IP TTL', '1 крок (`64 -> 63`)', '2 кроки (`64 -> 62`)'],
          ['Зовнішня маршрутизація Type-5', 'Повноцінно не підтримується без L3VNI', 'Нативна через EVPN Type-5 поверх L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'На Leaf-1 `show mac address-table count` наближається до апаратної межі після додавання підмереж',
          causes: [
            'Автоматизація розгортає всі VLAN та `evpn -> vni <id> l2` на кожному Leaf (слід Asymmetric), хоча використовується Symmetric IRB.',
            'Шаблон конфігурації штовхає повну базу VLAN замість локально підключених.'
          ],
          resolution: [
            'Перевірте активність Symmetric IRB (`L3VNI 50001`) на всіх Leaf і приберіть зайві `vlan`, `interface Vlan`, `nve1 member vni` та `evpn vni l2` там, де немає локальних портів.',
            'Переконайтеся, що маршрути Type-5 `/24` (`advertise l2vpn evpn`) зберігають досяжність мовчазних хостів.'
          ]
        },
        {
          symptom: 'Зовнішні маршрути Border Leaf (Type-5) працюють до Leaf-2 (`VLAN 20`), але не працюють із Leaf-1 після видалення `L3VNI 50001` на Leaf-1',
          causes: [
            'Leaf-1 не може імпортувати маршрути Type-5 без активного `L3VNI 50001` `associate-vrf` та `ip forward` на `Vlan3001`.',
            'Asymmetric IRB не здатен представляти зовнішні L3-префікси без локального L2VNI.'
          ],
          resolution: [
            'Відновіть `vlan 3001 -> vn-segment 50001`, `interface Vlan3001 -> ip forward` і `nve1 -> member vni 50001 associate-vrf` на Leaf-1.',
            'Перевірте через `show bgp l2vpn evpn route-type 5`, що зовнішні маршрути повернулися до `show ip route vrf VRF_CORP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит сліду лоб у лоб на 3-Leaf, 3-підмережевій топології',
        objectives: [
          'Порівняти сумарну кількість обʼєктів VLAN/SVI/MAC/VNI на Leaf-1, Leaf-2 і Leaf-3 у Asymmetric проти Symmetric IRB',
          'Порівняти внутрішні Ethernet- і VXLAN-заголовки для потоку `Host-A1 -> Host-A5` в обох режимах'
        ],
        steps: [
          'Розмістіть `VLAN 10` (Leaf-1), `VLAN 20` (Leaf-2) та `VLAN 30` (Leaf-3) у `VRF_CORP`.',
          'Підрахуйте кількість `vlan`, `SVI` і `nve1 member vni` на всіх 3 Leaf для Asymmetric IRB проти Symmetric IRB (`L3VNI 50001`).',
          'Підтвердьте через `show bgp l2vpn evpn` та `show forwarding ipv4 route`, що Symmetric IRB забезпечує повну звʼязність із локалізованими VLAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Який режим IRB Cisco Nexus 9000 BGP EVPN використовує за замовчуванням у продакшені й чому?',
          a: 'B1-B2: Фабрики Cisco Nexus 9000 використовують Symmetric IRB, оскільки він тримає VLAN локально на кожному Leaf і нативно підтримує зовнішній Type-5 роутинг. Деталі Senior: Symmetric IRB відділяє привʼязку L2VNI від L3-досяжності через `L3VNI` (`associate-vrf`), зменшуючи навантаження на таблиці MAC/ARP і дозволяючи чисту інтеграцію з Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'У фабриці з 3 Leaf, де Leaf-1 тримає VLAN 10, Leaf-2 — VLAN 20, а Leaf-3 — VLAN 30, які VNI існують на Leaf-3 у Symmetric проти Asymmetric IRB?',
          a: 'B1-B2: У Symmetric IRB на Leaf-3 потрібні лише L2VNI 10030 і L3VNI 50001; у Asymmetric IRB Leaf-3 потребує всі три L2VNI (10010, 10020, 10030). Деталі Senior: Symmetric IRB потребує лише `VRF_CORP` + `L3VNI 50001` і локальні L2VNI (`10030`), тоді як Asymmetric змушує тримати всі L2VNI всюди для вхідної маршрутизації.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як із єдиного дампу Wireshark/Ethanalyzer зрозуміти, чи потік використовує Symmetric або Asymmetric IRB?',
          a: 'B1-B2: Подивіться на VXLAN VNI та внутрішні MAC-адреси: Symmetric IRB несе L3VNI орендаря й RMAC комутаторів, а Asymmetric IRB — цільовий L2VNI та хостовий/Anycast MAC. Деталі Senior: У Symmetric IRB у заголовку VXLAN буде `L3VNI 50001`, внутрішній SMAC/DMAC — це RMAC Leaf-1 і Leaf-2; у Asymmetric IRB — `L2VNI 10020`, `anycast-gateway-mac` і MAC хоста.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Asymmetric IRB погано інтегрується із зовнішніми маршрутами Border Leaf EVPN Type-5?',
          a: 'B1-B2: Asymmetric IRB очікує, що кожна цільова підмережа має L2VNI на вхідному Leaf, а зовнішні маршрути не мають L2VNI. Деталі Senior: Маршрути EVPN Type-5 (RFC 9136) оголошують зовнішні префікси через **L3VNI** (`50001`) та Border RMAC без жодного L2VNI чи хостового MAC, що несумісно з чистою без-L3VNI моделлю Asymmetric IRB.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Symmetric vs Asymmetric IRB bez ogródek: identyczny przepływ, ślad VLAN/VNI i lookup w ASIC',
      designBrief:
        'Porównaj Symmetric i Asymmetric IRB bezpośrednio na identycznej topologii Leaf-1 -> Spine -> Leaf-2 (`Host-A1` w VLAN 10 do `Host-A5` w VLAN 20), weryfikując ślad VLAN/VNI per Leaf oraz tryby awarii.',
      overview:
        'Aby utrwalić różnicę architektoniczną między **Asymmetric IRB** a **Symmetric IRB**, przeanalizujmy identyczny przepływ: `Host-A1` (`10.10.10.11`, `VLAN 10`, podłączony do **Leaf-1**) wysyła ruch TCP do `Host-A5` (`10.10.20.22`, `VLAN 20`, na **Leaf-2**) w `VRF_CORP`, podczas gdy **Leaf-3** obsługuje wyłącznie `VLAN 30` (`10.10.30.0/24`) w `VRF_CORP`. W **Asymmetric IRB** Leaf-1, Leaf-2 **oraz Leaf-3** muszą mieć skonfigurowane wszystkie trzy VLAN-y i L2VNI (`10010`, `10020`, `10030`), a w sieci leci `VNI 10020` tam i `VNI 10010` z powrotem. W **Symmetric IRB** Leaf-1 ma **tylko** `VLAN 10` (`10010`), Leaf-2 **tylko** `VLAN 20` (`10020`), Leaf-3 **tylko** `VLAN 30` (`10030`), wszystkie dzielą `L3VNI 50001`, a oba kierunki biegną w `VNI 50001`.',
      keyConcepts: [
        {
          term: 'Macierz śladu konfiguracji na każdy Leaf',
          detail: 'W fabryce z 64 Leafami i 500 podsieciami najemców **Asymmetric IRB** wymusza `64 x 500 = 32 000` instancji SVI/VLAN/L2VNI, nawet gdy każdy Leaf obsługuje tylko 10 podsieci. **Symmetric IRB** potrzebuje `64 x 10 = 640` L2VNI oraz `64` L3VNI — **45-krotną redukcję** stanu.'
        },
        {
          term: 'Bezpośrednie porównanie nagłówków w sieci (`Host-A1 -> Host-A5`)',
          detail: 'W **Asymmetric IRB**: Outer VNI = `10020`, Inner SMAC = `0000.2222.3333` (Anycast GW), Inner DMAC = `0050.5600.0022` (`Host-A5`), TTL = `63`. W **Symmetric IRB**: Outer VNI = `50001`, Inner SMAC = `0000.1111.0011` (Leaf-1 RMAC), Inner DMAC = `0000.1111.0012` (Leaf-2 RMAC), TTL = `63` w sieci -> `62` na wyjściu.'
        },
        {
          term: 'Osiągalność cichych hostów i routing podsieci Type-5',
          detail: 'Asymmetric IRB traktuje każdy SVI jako bezpośrednio podłączony wszędzie, wymuszając zalewanie ARP w L2VNI. Symmetric IRB ogłasza `/24` przez **EVPN Type-5** w `L3VNI 50001`, pozwalając Leaf-1 routować do Leaf-2 przed wysłaniem pierwszego pakietu przez `Host-A5` (`Packet Walk #19`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Podgląd śladu Symmetric (odniesienie do Packet Walk #10)',
          detail: 'W `Packet Walk #10` Leaf-1 routuje `VLAN 10 -> L3VNI 50001` na RMAC Leaf-2 (`0000.1111.0012`), Spine-1/2 rozkładają ruch ECMP po zewnętrznych IP (`10.255.1.11 -> 10.255.1.12`), a Leaf-2 wykonuje drugi lookup L3 w `VRF_CORP` (`Vlan3001 -> Vlan20`) do `Host-A5`. Ruch powrotny lustrzanie używa `L3VNI 50001`.'
        },
        {
          title: 'Podgląd śladu Asymmetric (odniesienie do Packet Walk #11)',
          detail: 'W `Packet Walk #11` Leaf-1 routuje `Vlan10 -> Vlan20` lokalnie, przepisuje SMAC na `0000.2222.3333` oraz DMAC na `0050.5600.0022` i enkapsuluje w `L2VNI 10020`. Leaf-2 pomija L3 i mostkuje `VNI 10020` na `Eth1/2`. Powrót idzie przez `L2VNI 10010`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj trybów Asymmetric i Symmetric IRB w tym samym VRF najemcy (np. Leaf-1 bez `L3VNI 50001` wysyłający `L2VNI 10020`, podczas gdy Leaf-2 oczekuje `L3VNI 50001`). Niespójność powoduje jednostronne załamanie routingu.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Standaryzuj 100% wdrożeń Nexus 9000 na **Symmetric IRB** (`L3VNI` + `associate-vrf`) od Day-0; podczas audytu starszego Asymmetric utrzymuj `checkpoint pre-irb-audit` przed przełączeniem.'
        },
          'Wycofanie (rollback): jeśli zmiana modelu IRB dla testowego tenanta powoduje utratę przekazywania, natychmiast przywróć checkpoint NVE/VRF i zweryfikuj obecność L2VNI.'
        ],
      cliTitles: [
        'Audyt porównawczy: sprawdzenie aktywnych L2VNI vs L3VNI na każdym Leafie (Simulated evidence)',
        'Porównanie wyboru tras Type-2 / Type-5 w Symmetric IRB na Leaf-1 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): w Symmetric IRB `show nve vni` na Leaf-1 wykazuje wyłącznie `10010` (`L2`) i `50001` (`L3 [VRF_CORP]`) bez `10020`, natomiast `show ip route vrf VRF_CORP` zawiera zarówno `10.10.20.22/32` (Type-2 przez `50001`), jak i `10.10.20.0/24` (Type-5 przez `50001`).',
      comparisonTable: {
        title: 'Porównanie Symmetric vs Asymmetric IRB (`Host-A1` VLAN 10 -> `Host-A5` VLAN 20)',
        headers: ['Atrybut', 'Asymmetric IRB', 'Symmetric IRB (standard NX-OS)'],
        rows: [
          ['Wymagane VLAN-y na Leaf-1', 'VLAN 10 ORAZ VLAN 20 (i wszystkie inne VLAN-y najemcy)', 'TYLKO VLAN 10 + tranzytowy VLAN 3001'],
          ['Wymagane VLAN-y na Leaf-2', 'VLAN 10 ORAZ VLAN 20 (i wszystkie inne VLAN-y najemcy)', 'TYLKO VLAN 20 + tranzytowy VLAN 3001'],
          ['VNI w sieci (kierunek tam)', 'L2VNI 10020 (wyjściowy L2VNI)', 'L3VNI 50001 (wspólny L3VNI najemcy)'],
          ['VNI w sieci (kierunek z powrotem)', 'L2VNI 10010 (inny VNI)', 'L3VNI 50001 (ten sam VNI)'],
          ['Wyszukiwania (wejście / wyjście)', 'Wejście: L2->L3 | Wyjście: tylko L2', 'Wejście: L2->L3 | Wyjście: L3->L2'],
          ['Wewnętrzne MAC w sieci', 'SMAC: `0000.2222.3333`, DMAC: `Host-A5`', 'SMAC: `Leaf-1 RMAC`, DMAC: `Leaf-2 RMAC`'],
          ['Spadek wewnętrznego IP TTL', '1 skok (`64 -> 63`)', '2 skoki (`64 -> 62`)'],
          ['Zewnętrzny routing Type-5', 'Brak czystego wsparcia bez L3VNI', 'Natywnie przez EVPN Type-5 nad L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Na Leaf-1 `show mac address-table count` zbliża się do progu sprzętowego po wdrożeniu nowych podsieci',
          causes: [
            'Automatyzacja wdraża wszystkie VLAN-y i `evpn -> vni <id> l2` na każdy Leaf (ślad Asymmetric) mimo używania Symmetric IRB.',
            'Szablon konfiguracji wysyła pełną bazę VLAN zamiast wyłącznie lokalnie podpiętych.'
          ],
          resolution: [
            'Potwierdź działanie Symmetric IRB (`L3VNI 50001`) na wszystkich Leafach i usuń nieużywane `vlan`, `interface Vlan`, `nve1 member vni` oraz `evpn vni l2` z Leafów bez lokalnych portów.',
            'Upewnij się, że trasy Type-5 `/24` (`advertise l2vpn evpn`) utrzymują osiągalność cichych hostów.'
          ]
        },
        {
          symptom: 'Zewnętrzne trasy Border Leaf (Type-5) działają do Leaf-2 (`VLAN 20`), ale zawodzą z Leaf-1 po usunięciu `L3VNI 50001` na Leaf-1',
          causes: [
            'Leaf-1 nie może importować tras Type-5 bez aktywnego `L3VNI 50001` `associate-vrf` i `ip forward` na `Vlan3001`.',
            'Asymmetric IRB nie potrafi reprezentować zewnętrznych prefiksów L3 bez lokalnego L2VNI.'
          ],
          resolution: [
            'Przywróć `vlan 3001 -> vn-segment 50001`, `interface Vlan3001 -> ip forward` i `nve1 -> member vni 50001 associate-vrf` na Leaf-1.',
            'Zweryfikuj przez `show bgp l2vpn evpn route-type 5`, że prefiksy wracają do `show ip route vrf VRF_CORP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt śladu na topologii 3-Leaf, 3-podsieci',
        objectives: [
          'Porównać łączną liczbę obiektów VLAN/SVI/MAC/VNI na Leaf-1, Leaf-2 i Leaf-3 w Asymmetric vs Symmetric IRB',
          'Porównać wewnętrzne nagłówki Ethernet i VXLAN dla przepływu `Host-A1 -> Host-A5` w obu modelach'
        ],
        steps: [
          'Rozmieść `VLAN 10` (Leaf-1), `VLAN 20` (Leaf-2) i `VLAN 30` (Leaf-3) w `VRF_CORP`.',
          'Policz wszystkie wpisy `vlan`, `SVI` oraz `nve1 member vni` na 3 Leafach dla Asymmetric IRB względem Symmetric IRB (`L3VNI 50001`).',
          'Zweryfikuj przez `show bgp l2vpn evpn` i `show forwarding ipv4 route`, że Symmetric IRB zapewnia pełną łączność przy zlokalizowanych VLAN-ach.'
        ]
      },
      interviewQA: [
        {
          q: 'Który tryb IRB Cisco Nexus 9000 BGP EVPN stosuje domyślnie w produkcji i dlaczego?',
          a: 'B1-B2: Fabryki Cisco Nexus 9000 stosują Symmetric IRB, ponieważ utrzymuje VLAN-y lokalnie na Leafach i natywnie wspiera zewnętrzny routing Type-5. Szczegóły Senior: Symmetric IRB oddziela przypisanie L2VNI od osiągalności L3 przez `L3VNI` (`associate-vrf`), redukując obciążenie tablic MAC/ARP i upraszczając integrację z Border Leafem.',
          difficulty: 'Foundation'
        },
        {
          q: 'W fabryce z 3 Leafami, gdzie Leaf-1 ma VLAN 10, Leaf-2 VLAN 20, a Leaf-3 VLAN 30, które VNI istnieją na Leaf-3 w Symmetric vs Asymmetric IRB?',
          a: 'B1-B2: W Symmetric IRB Leaf-3 potrzebuje tylko L2VNI 10030 i L3VNI 50001; w Asymmetric IRB Leaf-3 musi mieć wszystkie trzy L2VNI (10010, 10020, 10030). Szczegóły Senior: Symmetric IRB wymaga jedynie `VRF_CORP` + `L3VNI 50001` oraz lokalnego L2VNI (`10030`), podczas gdy Asymmetric wymusza rozciągnięcie każdego L2VNI na potrzeby wejściowego routingu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak na podstawie pojedynczego zrzutu Wireshark/Ethanalyzer rozpoznać, czy przepływ korzysta z Symmetric czy Asymmetric IRB?',
          a: 'B1-B2: Sprawdź VXLAN VNI i wewnętrzne adresy MAC: Symmetric IRB przenosi L3VNI najemcy i RMAC przełączników, natomiast Asymmetric IRB przenosi docelowy L2VNI oraz MAC hosta/Anycast. Szczegóły Senior: W Symmetric IRB nagłówek VXLAN ma `L3VNI 50001`, a wewnętrzny SMAC/DMAC to RMAC Leaf-1 i Leaf-2; w Asymmetric IRB jest to `L2VNI 10020`, `anycast-gateway-mac` i MAC hosta.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Asymmetric IRB ma problem ze współpracą z zewnętrznymi trasami Border Leaf EVPN Type-5?',
          a: 'B1-B2: Asymmetric IRB oczekuje, że każda docelowa podsieć ma L2VNI na wejściowym Leafie, podczas gdy trasy zewnętrzne nie posiadają L2VNI. Szczegóły Senior: Trasy EVPN Type-5 (RFC 9136) ogłaszają zewnętrzne prefiksy przez **L3VNI** (`50001`) i Border RMAC bez żadnego L2VNI ani MAC hosta, co nie pasuje do bez-L3VNI modelu Asymmetric IRB.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-irb-walks-intra-subnet (Packet Walks #01 - #04)
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-walks-intra-subnet',
    {
      title: 'Анотовані маршрути пакетів (#01–#04): локальний L2, віддалений VXLAN L2, vPC-до-сироти та пінг шлюзу',
      designBrief:
        'Простежте Packet Walks #01–#04 крок за кроком у межах однієї підмережі: локальна комутація на Leaf, міст VXLAN L2VNI між Leaf, передача з vPC на порт-сироту та локальний ICMP Echo на Anycast GW.',
      overview:
        'Перш ніж розбирати міжпідмережевий IRB, інженер має безпомилково відтворювати потоки всередині однієї підмережі. **Packet Walks #01–#04** деталізують чотири сценарії в одній підмережі (`Leaf-1 VTEP 10.255.1.11`, `Leaf-2 VTEP 10.255.1.12`, `Leaf-3/Leaf-4 vPC VIP 10.255.1.134`, `VRF_CORP`, `VLAN 10 -> L2VNI 10010`, Anycast GW `10.10.10.1` / `0000.2222.3333`). Жоден із них не залучає `L3VNI 50001` і не змінює внутрішній IP TTL під час L2-комутації.',
      keyConcepts: [
        {
          term: 'Відсутність перезапису внутрішніх MAC при L2-комутації в підмережі',
          detail: 'У `Packet Walk #01`, `#02` і `#03` обидва хости належать до `10.10.10.0/24` (`VLAN 10` / `L2VNI 10010`). Внутрішні SMAC і DMAC залишаються хостовими від початку до кінця; лише локальний тег 802.1Q знімається перед інкапсуляцією VXLAN.'
        },
        {
          term: 'vPC Anycast VTEP VIP (`10.255.1.134`) для дубльованих хостів',
          detail: 'У `Packet Walk #03` `Host-VPC1` (`10.10.10.31`) підключений через `Po11` (`vPC 11`) до Leaf-3 і Leaf-4. Обидва вузли оголошують `Host-VPC1` у Type-2 із BGP Next-Hop `10.255.1.134`, даючи ECMP без стрибків MAC.'
        },
        {
          term: 'Локальна обробка пінгу до Anycast GW (`Packet Walk #04`)',
          detail: 'Коли `Host-A1` пінгує `10.10.10.1`, кадр приходить на `0000.2222.3333` локального SVI `Vlan10` на Leaf-1, піднімається на CPU через `copp` і відповідає без виходу в `nve1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #01: Один VLAN на одному Leaf L2 (`Host-A1` -> `Host-A2` на Leaf-1)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` (access VLAN 10) | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A2` (`10.10.10.12`, `0050.5600.0012`) | **Джерело/Призначення VTEP:** `N/A — лише локальний Leaf-1 (10.255.1.11)` | **Tenant VRF:** `N/A — чистий L2 bridge domain (підмережа VRF_CORP)` | **L2VNI:** `10010` (локальний BD для VLAN 10) | **L3VNI:** `N/A — чистий L2` | **Перший пошук маршрутизації:** `N/A — L2 MAC lookup у BD VLAN 10 знаходить 0050.5600.0012 -> Eth1/2` | **Другий пошук маршрутизації:** `N/A` | **Перетворення внутрішніх MAC:** Жодних (`SMAC=0050.5600.0011`, `DMAC=0050.5600.0012` збережені; IP TTL без змін) | **Зовнішні заголовки VXLAN:** `N/A — без інкапсуляції VXLAN` | **Вихідний інтерфейс:** Leaf-1 `Eth1/2` (access VLAN 10) | **Залежності зворотного шляху:** Двостороннє вивчення MAC (`0050.5600.0011` на `Eth1/1`) і локальний ARP на обох хостах; NVE та BGP не потрібні.'
        },
        {
          title: 'Packet Walk #02: Віддалений Leaf VXLAN L2 (`Host-A1` на Leaf-1 -> `Host-A3` на Leaf-2)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A3` (`10.10.10.13`, `0050.5600.0013`) | **Джерело/Призначення VTEP:** `10.255.1.11` (Leaf-1 `nve1`) -> `10.255.1.12` (Leaf-2 `nve1`) | **Tenant VRF:** `N/A — чистий L2 міст через L2VNI 10010` | **L2VNI:** `10010` | **L3VNI:** `N/A — чистий L2` | **Перший пошук маршрутизації:** `N/A — L2 MAC lookup на Leaf-1 у VLAN 10 знаходить 0050.5600.0013 -> nve1 peer 10.255.1.12 (через EVPN Type-2)` | **Другий пошук маршрутизації:** `N/A — Leaf-2 декапсулює VNI 10010 та виконує L2 MAC lookup у VLAN 10 -> Eth1/1` | **Перетворення внутрішніх MAC:** Жодних (`SMAC=0050.5600.0011`, `DMAC=0050.5600.0013` незмінні; тег 802.1Q знято) | **Зовнішні заголовки VXLAN:** `Outer Eth (Leaf-1->Spine->Leaf-2)`, `Outer IP (10.255.1.11 -> 10.255.1.12, Proto 17)`, `UDP (Src=5-tuple hash, Dst=4789)`, `VXLAN (I=1, VNI=10010)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> `Eth1/1` | **Залежності зворотного шляху:** Leaf-2 мусить мати Type-2 MAC `0050.5600.0011 -> 10.255.1.11` у `L2VNI 10010`, активний `member vni 10010` і досяжність `10.255.1.11 <-> 10.255.1.12` в underlay.'
        },
        {
          title: 'Packet Walk #03: vPC-Leaf до порту-сироти L2 (`Host-VPC1` на Leaf-3/4 -> `Host-A3` на Leaf-2)',
          detail: '**Вхідний інтерфейс:** Leaf-3 `Po11` (`vPC 11`, хешовано LACP від `Host-VPC1`) | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-VPC1` (`10.10.10.31`, `0050.5600.0031`) -> `Host-A3` (`10.10.10.13`, `0050.5600.0013`) | **Джерело/Призначення VTEP:** `10.255.1.134` (спільний vPC Anycast VTEP VIP Leaf-3/4) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `N/A — чистий L2 vPC міст` | **L2VNI:** `10010` | **L3VNI:** `N/A — чистий L2` | **Перший пошук маршрутизації:** `N/A — L2 MAC lookup на Leaf-3 у VLAN 10 знаходить 0050.5600.0013 -> nve1 peer 10.255.1.12` | **Другий пошук маршрутизації:** `N/A — Leaf-2 декапсулює VNI 10010 і комутує L2 у Eth1/1` | **Перетворення внутрішніх MAC:** Жодних (`SMAC=0050.5600.0031`, `DMAC=0050.5600.0013`) | **Зовнішні заголовки VXLAN:** `Outer IP (Src=10.255.1.134 [vPC Anycast VIP], Dst=10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=10010)` | **Вихідний інтерфейс:** Leaf-3 аплинк `Eth1/51` -> Spine -> Leaf-2 `Eth1/1` | **Залежності зворотного шляху:** Leaf-3 і Leaf-4 оголошують `10.255.1.134/32` в underlay і синхронізують `0050.5600.0031` через Peer-Link CFS, щоб зворотний трафік на `10.255.1.134` виходив локально через `Po11` на будь-якому з vPC peer.'
        },
        {
          title: 'Packet Walk #04: Локальний ICMP Echo на Anycast GW (`Host-A1` -> `10.10.10.1` на Leaf-1)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Anycast GW Leaf-1 `Vlan10` (`10.10.10.1`, `0000.2222.3333`) | **Джерело/Призначення VTEP:** `N/A — завершується локально на control plane Leaf-1` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (вхідний BD) | **L3VNI:** `N/A — локальний punt на SVI` | **Перший пошук маршрутизації:** `Leaf-1 перевіряє локальну receive-суміжність у VRF_CORP для 10.10.10.1 -> punt на CPU Leaf-1 (CoPP ICMP)` | **Другий пошук маршрутизації:** `N/A — відповідь генерується локально у VRF_CORP на Vlan10` | **Перетворення внутрішніх MAC:** Запит `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> Відповідь `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0011}` | **Зовнішні заголовки VXLAN:** `N/A — не потрапляє в nve1` | **Вихідний інтерфейс:** Leaf-1 `Eth1/1` | **Залежності зворотного шляху:** Локальний SVI `Vlan10` у стані `up/up` у `VRF_CORP`, `fabric forwarding anycast-gateway-mac 0000.2222.3333` та дозвіл CoPP для ICMP на CPU; зовнішні VTEP не потрібні.'
        }
      ],
      cliTitles: [
        'Перевірка L2VNI-комутації в межах підмережі та стану vPC Anycast VTEP (Simulated evidence)',
        'Перевірка vPC Type-2 Anycast VIP і локальної суміжності Anycast SVI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 10` на Leaf-1 показує `0050.5600.0012` на `Eth1/2`, `0050.5600.0013` на `nve1(10.255.1.12)` та `0050.5600.0031` на `nve1(10.255.1.134)` — усе в `L2VNI 10010` без участі `L3VNI 50001`.',
      comparisonTable: {
        title: 'Зведена матриця Packet Walks #01–#04',
        headers: ['Walk ID', 'Сценарій потоку', 'Використаний VNI', 'Перезапис внутрішніх MAC?', 'Проходить через Spine?'],
        rows: [
          ['Packet Walk #01', 'Один VLAN на одному Leaf L2 (`Host-A1 -> Host-A2`)', 'Локальний VLAN 10 (`10010`)', 'Ні', 'Ні'],
          ['Packet Walk #02', 'Віддалений Leaf VXLAN L2 (`Host-A1 -> Host-A3`)', 'L2VNI `10010`', 'Ні', 'Так (`10.255.1.11 -> 10.255.1.12`)'],
          ['Packet Walk #03', 'vPC до порту-сироти L2 (`Host-VPC1 -> Host-A3`)', 'L2VNI `10010`', 'Ні', 'Так (`10.255.1.134 -> 10.255.1.12`)'],
          ['Packet Walk #04', 'Локальний пінг Anycast GW (`Host-A1 -> 10.10.10.1`)', 'Локальний SVI `Vlan10`', 'Так (SMAC відповіді `0000.2222.3333`)', 'Ні (CPU punt)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У `Packet Walk #03` зворотний трафік із Leaf-2 до `Host-VPC1` зникає при втраті локального лінка `Po11` на одному vPC peer (`Leaf-3`)',
          causes: [
            'На vPC Peer-Link (`Po10`) не дозволено `VLAN 10`, що блокує пересилання кадрів до Leaf-4 (`Po11`).',
            'На обох vPC peer відсутній однаковий вторинний VIP `10.255.1.134/32` на `loopback1`.'
          ],
          resolution: [
            'Додайте `VLAN 10` у `switchport trunk allowed vlan` на `Po10` та перевірте `show vpc consistency-parameters vpc 11`.',
            'Перевірте `show interface loopback1` на Leaf-3 і Leaf-4 щодо наявності вторинного `10.255.1.134/32`.'
          ]
        },
        {
          symptom: 'У `Packet Walk #04` `Host-A1` бачить `Host-A3` по L2, але не може пропінгувати свій Anycast Gateway `10.10.10.1`',
          causes: [
            '`interface Vlan10` у стані `shutdown` або `autostate` тримає його down.',
            'CoPP (`copp-system-p-class-icmp`) жорстко обмежує або відкидає ICMP Echo.'
          ],
          resolution: [
            'Перевірте `show interface Vlan10` (`no shutdown`) та стан порту `Eth1/1` у VLAN 10.',
            'Перегляньте `show policy-map interface control-plane` на наявність `violate` для ICMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захоплення та перевірка Packet Walks #01–#04 через Ethanalyzer',
        objectives: [
          'Підтвердити відсутність VXLAN-інкапсуляції у #01 та #04 проти `L2VNI 10010` у #02 і #03',
          'Перевірити vPC Anycast VTEP VIP `10.255.1.134` як зовнішній Source IP у #03'
        ],
        steps: [
          'Запустіть `ping 10.10.10.12` (#01), `ping 10.10.10.13` (#02) та `ping 10.10.10.1` (#04) з `Host-A1`, перевіряючи `show mac address-table vlan 10` і `show nve peers`.',
          'Ініціюйте трафік із `Host-VPC1` на `Po11` до `Host-A3` (#03) і переконайтеся, що Leaf-2 вивчив `0050.5600.0031` за `10.255.1.134` у `show l2route evpn mac evi 10010 all`.',
          'Переконайтеся, що лічильники `show nve vni 50001` не змінилися в жодному з чотирьох сценаріїв.'
        ]
      },
      interviewQA: [
        {
          q: 'У Packet Walk #02 (міжлистова L2-комутація через `L2VNI 10010`) чому внутрішні MAC-адреси джерела й призначення не змінюються?',
          a: 'B1-B2: Обидва хости перебувають в одній IP-підмережі (`10.10.10.0/24`), тому VXLAN лише розширює Layer 2 без маршрутизації. Деталі Senior: Leaf-1 знімає локальний 802.1Q тег, загортає вихідний кадр Ethernet (`SMAC=Host-A1, DMAC=Host-A3`) у `VNI 10010` і шле на `10.255.1.12`; змінюються лише зовнішні MAC underlay на кожному Spine.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Leaf-3 і Leaf-4 оголошують `10.255.1.134/32` (вторинний loopback VIP) замість власних первинних VTEP IP (`.13` / `.14`) для `Host-VPC1`?',
          a: 'B1-B2: Спільний VIP дозволяє віддаленим Leaf балансувати трафік на обидва комутатори vPC без стрибків MAC-адрес. Деталі Senior: Якби Leaf-3 оголошував `.13`, а Leaf-4 — `.14` під час хешування `Po11`, Leaf-2 постійно бачив би переміщення хоста; `10.255.1.134` дає один логічний VTEP із двома шляхами ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли `Host-A1` пінгує свій Anycast Gateway `10.10.10.1` (Packet Walk #04), чи залишає ICMP Echo межі Leaf-1?',
          a: 'B1-B2: Ні, Leaf-1 локально володіє `10.10.10.1` на `Vlan10` і відповідає прямо зі свого CPU. Деталі Senior: Оскільки кожен Leaf тримає `10.10.10.1/24` із `0000.2222.3333`, кадр потрапляє в локальну `receive`-суміжність у `VRF_CORP`, проходить через CoPP на Netstack NX-OS і повертається в `Eth1/1` без участі `nve1`.',
          difficulty: 'Senior'
        },
        {
          q: 'У Packet Walk #03, якщо VXLAN-трафік від Leaf-2 до `10.255.1.134` прибуває на Leaf-3 при справному локальному лінку `Po11`, чи перешле Leaf-3 його через Peer-Link на Leaf-4?',
          a: 'B1-B2: Ні, Leaf-3 передасть кадр напряму вниз у свій локальний `Po11` до `Host-VPC1`. Деталі Senior: vPC завжди надає перевагу локальним портам port-channel; vPC Peer-Link використовується для декапсульованого трафіку лише за відмови локального учасника `Po11` або для портів-сиріт на Leaf-4.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Ścieżki pakietów (#01–#04): lokalny L2, zdalny VXLAN L2, vPC-do-portu-osieroconego i lokalny ping GW',
      designBrief:
        'Prześledź krok po kroku Packet Walks #01–#04 w obrębie jednej podsieci: lokalne przełączanie na Leafie, most VXLAN L2VNI między Leafami, ruch vPC do sieroty oraz lokalny ICMP Echo na Anycast GW.',
      overview:
        'Zanim opanujesz między-podsieciowy IRB, musisz bezbłędnie śledzić przepływy wewnątrz jednej podsieci. **Packet Walks #01–#04** opisują cztery scenariusze w tej samej podsieci (`Leaf-1 VTEP 10.255.1.11`, `Leaf-2 VTEP 10.255.1.12`, `Leaf-3/Leaf-4 vPC VIP 10.255.1.134`, `VRF_CORP`, `VLAN 10 -> L2VNI 10010`, Anycast GW `10.10.10.1` / `0000.2222.3333`). Żaden z nich nie angażuje `L3VNI 50001` ani nie obniża wewnętrznego IP TTL podczas mostkowania L2.',
      keyConcepts: [
        {
          term: 'Brak przepisywania wewnętrznych MAC przy mostkowaniu L2 w podsieci',
          detail: 'W `Packet Walk #01`, `#02` oraz `#03` oba hosty dzielą `10.10.10.0/24` (`VLAN 10` / `L2VNI 10010`). Wewnętrzne SMAC i DMAC pozostają adresami hostów od końca do końca; jedynie lokalny tag 802.1Q jest zdejmowany przy enkapsulacji VXLAN.'
        },
        {
          term: 'vPC Anycast VTEP VIP (`10.255.1.134`) dla hostów dual-homed',
          detail: 'W `Packet Walk #03` `Host-VPC1` (`10.10.10.31`) łączy się przez `Po11` (`vPC 11`) do Leaf-3 i Leaf-4. Oba peery ogłaszają `Host-VPC1` w Type-2 z BGP Next-Hop `10.255.1.134`, zapewniając ECMP bez flapowania MAC.'
        },
        {
          term: 'Lokalna obsługa pingu do Anycast GW (`Packet Walk #04`)',
          detail: 'Gdy `Host-A1` pinguje `10.10.10.1`, ramka trafia na `0000.2222.3333` na lokalnym SVI `Vlan10` w Leaf-1, przechodzi do CPU przez `copp` i wraca bez wychodzenia przez `nve1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #01: Ten sam VLAN na tym samym Leafie L2 (`Host-A1` -> `Host-A2` na Leaf-1)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` (access VLAN 10) | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A2` (`10.10.10.12`, `0050.5600.0012`) | **VTEP źr./doc.:** `N/A — wyłącznie lokalny Leaf-1 (10.255.1.11)` | **Tenant VRF:** `N/A — czysta domena L2 (podsieć VRF_CORP)` | **L2VNI:** `10010` (lokalne BD dla VLAN 10) | **L3VNI:** `N/A — czyste L2` | **Pierwszy lookup routingu:** `N/A — L2 MAC lookup w BD VLAN 10 dopasowuje 0050.5600.0012 -> Eth1/2` | **Drugi lookup routingu:** `N/A` | **Transformacje wewnętrznych MAC:** Brak (`SMAC=0050.5600.0011`, `DMAC=0050.5600.0012` zachowane; IP TTL bez zmian) | **Zewnętrzne nagłówki VXLAN:** `N/A — brak enkapsulacji VXLAN` | **Interfejs wyjściowy:** Leaf-1 `Eth1/2` (access VLAN 10) | **Zależności ścieżki powrotnej:** Dwukierunkowe uczenie MAC (`0050.5600.0011` na `Eth1/1`) oraz lokalne wpisy ARP na obu hostach; NVE i BGP nie są potrzebne.'
        },
        {
          title: 'Packet Walk #02: Zdalny Leaf VXLAN L2 (`Host-A1` na Leaf-1 -> `Host-A3` na Leaf-2)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A3` (`10.10.10.13`, `0050.5600.0013`) | **VTEP źr./doc.:** `10.255.1.11` (Leaf-1 `nve1`) -> `10.255.1.12` (Leaf-2 `nve1`) | **Tenant VRF:** `N/A — czysty most L2 przez L2VNI 10010` | **L2VNI:** `10010` | **L3VNI:** `N/A — czyste L2` | **Pierwszy lookup routingu:** `N/A — L2 MAC lookup na Leaf-1 w VLAN 10 dopasowuje 0050.5600.0013 -> nve1 peer 10.255.1.12 (z EVPN Type-2)` | **Drugi lookup routingu:** `N/A — Leaf-2 dekapsuluje VNI 10010 i robi L2 MAC lookup w VLAN 10 -> Eth1/1` | **Transformacje wewnętrznych MAC:** Brak (`SMAC=0050.5600.0011`, `DMAC=0050.5600.0013` bez zmian; tag 802.1Q zdjęty) | **Zewnętrzne nagłówki VXLAN:** `Outer Eth (Leaf-1->Spine->Leaf-2)`, `Outer IP (10.255.1.11 -> 10.255.1.12, Proto 17)`, `UDP (Src=5-tuple hash, Dst=4789)`, `VXLAN (I=1, VNI=10010)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> `Eth1/1` | **Zależności ścieżki powrotnej:** Leaf-2 musi mieć trasę Type-2 MAC `0050.5600.0011 -> 10.255.1.11` w `L2VNI 10010`, aktywne `member vni 10010` oraz osiągalność underlay `10.255.1.11 <-> 10.255.1.12`.'
        },
        {
          title: 'Packet Walk #03: vPC-Leaf do sieroty L2 (`Host-VPC1` na Leaf-3/4 -> `Host-A3` na Leaf-2)',
          detail: '**Interfejs wejściowy:** Leaf-3 `Po11` (`vPC 11`, haszowane przez LACP z `Host-VPC1`) | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-VPC1` (`10.10.10.31`, `0050.5600.0031`) -> `Host-A3` (`10.10.10.13`, `0050.5600.0013`) | **VTEP źr./doc.:** `10.255.1.134` (wspólny vPC Anycast VTEP VIP Leaf-3/4) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `N/A — czyste mostkowanie L2 vPC` | **L2VNI:** `10010` | **L3VNI:** `N/A — czyste L2` | **Pierwszy lookup routingu:** `N/A — L2 MAC lookup na Leaf-3 w VLAN 10 wskazuje 0050.5600.0013 -> nve1 peer 10.255.1.12` | **Drugi lookup routingu:** `N/A — Leaf-2 dekapsuluje VNI 10010 i mostkuje L2 na Eth1/1` | **Transformacje wewnętrznych MAC:** Brak (`SMAC=0050.5600.0031`, `DMAC=0050.5600.0013`) | **Zewnętrzne nagłówki VXLAN:** `Outer IP (Src=10.255.1.134 [vPC Anycast VIP], Dst=10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=10010)` | **Interfejs wyjściowy:** Leaf-3 uplink `Eth1/51` -> Spine -> Leaf-2 `Eth1/1` | **Zależności ścieżki powrotnej:** Leaf-3 i Leaf-4 ogłaszają `10.255.1.134/32` w underlay i synchronizują `0050.5600.0031` przez Peer-Link CFS, aby ruch powrotny na `10.255.1.134` wyszedł lokalnie przez `Po11` na dowolnym z peerów vPC.'
        },
        {
          title: 'Packet Walk #04: Lokalny ICMP Echo na Anycast GW (`Host-A1` -> `10.10.10.1` na Leaf-1)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Anycast GW Leaf-1 `Vlan10` (`10.10.10.1`, `0000.2222.3333`) | **VTEP źr./doc.:** `N/A — kończy się lokalnie w control plane Leaf-1` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (wejściowe BD) | **L3VNI:** `N/A — lokalny punt na SVI` | **Pierwszy lookup routingu:** `Leaf-1 sprawdza lokalne sąsiedztwo receive w VRF_CORP dla 10.10.10.1 -> punt do CPU Leaf-1 (CoPP ICMP)` | **Drugi lookup routingu:** `N/A — odpowiedź generowana lokalnie w VRF_CORP na Vlan10` | **Transformacje wewnętrznych MAC:** Żądanie `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> Odpowiedź `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0011}` | **Zewnętrzne nagłówki VXLAN:** `N/A — nie trafia do nve1` | **Interfejs wyjściowy:** Leaf-1 `Eth1/1` | **Zależności ścieżki powrotnej:** Lokalny SVI `Vlan10` w stanie `up/up` w `VRF_CORP`, `fabric forwarding anycast-gateway-mac 0000.2222.3333` oraz zgoda CoPP dla ICMP do CPU; brak zależności od zdalnych VTEP.'
        }
      ],
      cliTitles: [
        'Weryfikacja mostkowania L2VNI wewnątrz podsieci i stanu vPC Anycast VTEP (Simulated evidence)',
        'Sprawdzenie vPC Type-2 Anycast VIP oraz lokalnego sąsiedztwa Anycast SVI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 10` na Leaf-1 pokazuje `0050.5600.0012` na `Eth1/2`, `0050.5600.0013` na `nve1(10.255.1.12)` oraz `0050.5600.0031` na `nve1(10.255.1.134)` — wszystko w `L2VNI 10010` bez udziału `L3VNI 50001`.',
      comparisonTable: {
        title: 'Macierz podsumowująca Packet Walks #01–#04',
        headers: ['Walk ID', 'Scenariusz przepływu', 'Użyty VNI', 'Przepisanie wewnętrznych MAC?', 'Przechodzi przez Spine?'],
        rows: [
          ['Packet Walk #01', 'Ten sam VLAN, ten sam Leaf L2 (`Host-A1 -> Host-A2`)', 'Lokalny VLAN 10 (`10010`)', 'Nie', 'Nie'],
          ['Packet Walk #02', 'Zdalny Leaf VXLAN L2 (`Host-A1 -> Host-A3`)', 'L2VNI `10010`', 'Nie', 'Tak (`10.255.1.11 -> 10.255.1.12`)'],
          ['Packet Walk #03', 'vPC do sieroty L2 (`Host-VPC1 -> Host-A3`)', 'L2VNI `10010`', 'Nie', 'Tak (`10.255.1.134 -> 10.255.1.12`)'],
          ['Packet Walk #04', 'Lokalny ping Anycast GW (`Host-A1 -> 10.10.10.1`)', 'Lokalny SVI `Vlan10`', 'Tak (SMAC odpowiedzi `0000.2222.3333`)', 'Nie (CPU punt)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W `Packet Walk #03` ruch powrotny z Leaf-2 do `Host-VPC1` zanika, gdy jeden peer vPC (`Leaf-3`) traci lokalne łącze `Po11`',
          causes: [
            'vPC Peer-Link (`Po10`) nie przepuszcza `VLAN 10`, blokując przekazanie ramek do Leaf-4 (`Po11`).',
            'Oba peery vPC nie mają identycznego drugorzędnego VIP `10.255.1.134/32` na `loopback1`.'
          ],
          resolution: [
            'Dodaj `VLAN 10` do `switchport trunk allowed vlan` na `Po10` i sprawdź `show vpc consistency-parameters vpc 11`.',
            'Zweryfikuj `show interface loopback1` na Leaf-3 i Leaf-4 pod kątem obecności `10.255.1.134/32`.'
          ]
        },
        {
          symptom: 'W `Packet Walk #04` `Host-A1` komunikuje się w L2 z `Host-A3`, ale nie pinguje własnej bramy Anycast `10.10.10.1`',
          causes: [
            '`interface Vlan10` jest w stanie `shutdown` lub `autostate` utrzymuje go w stanie down.',
            'CoPP (`copp-system-p-class-icmp`) agresywnie limituje lub odrzuca żądania ICMP Echo.'
          ],
          resolution: [
            'Sprawdź `show interface Vlan10` (`no shutdown`) i stan portu `Eth1/1` w VLAN 10.',
            'Przejrzyj `show policy-map interface control-plane` pod kątem odrzuceń `violate` dla ICMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przechwytywanie i weryfikacja Packet Walks #01–#04 w Ethanalyzer',
        objectives: [
          'Potwierdzić brak enkapsulacji VXLAN w #01 i #04 względem `L2VNI 10010` w #02 i #03',
          'Zweryfikować vPC Anycast VTEP VIP `10.255.1.134` jako zewnętrzny Source IP w #03'
        ],
        steps: [
          'Uruchom `ping 10.10.10.12` (#01), `ping 10.10.10.13` (#02) oraz `ping 10.10.10.1` (#04) z `Host-A1`, sprawdzając `show mac address-table vlan 10` i `show nve peers`.',
          'Wywołaj ruch z `Host-VPC1` na `Po11` do `Host-A3` (#03) i sprawdź na Leaf-2, że `0050.5600.0031` widnieje za `10.255.1.134` w `show l2route evpn mac evi 10010 all`.',
          'Potwierdź, że liczniki `show nve vni 50001` pozostają nietknięte przy wszystkich czterech ścieżkach.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego w Packet Walk #02 (mostkowanie L2 między Leafami przez `L2VNI 10010`) wewnętrzne adresy MAC źródłowy i docelowy nie zmieniają się?',
          a: 'B1-B2: Ponieważ oba hosty należą do tej samej podsieci IP (`10.10.10.0/24`), więc VXLAN jedynie rozszerza Layer 2 bez routingu. Szczegóły Senior: Leaf-1 zdejmuje lokalny tag 802.1Q, pakuje oryginalną ramkę Ethernet (`SMAC=Host-A1, DMAC=Host-A3`) w `VNI 10010` i wysyła do `10.255.1.12`; zmieniają się wyłącznie zewnętrzne MAC-i underlay na kolejnych Spine.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Leaf-3 i Leaf-4 ogłaszają `10.255.1.134/32` (drugi VIP na loopback) zamiast indywidualnych VTEP IP (`.13` / `.14`) dla `Host-VPC1`?',
          a: 'B1-B2: Wspólny VIP pozwala zdalnym Leafom rozkładać ruch na oba przełączniki vPC bez powodowania flapowania adresów MAC. Szczegóły Senior: Gdyby Leaf-3 ogłaszał `.13`, a Leaf-4 `.14` podczas haszowania `Po11`, Leaf-2 rejestrowałby ciągłą mobilność hosta; `10.255.1.134` prezentuje jeden logiczny VTEP ze ścieżkami ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy podczas pingu `Host-A1` na bramę Anycast `10.10.10.1` (Packet Walk #04) pakiet ICMP Echo opuszcza Leaf-1?',
          a: 'B1-B2: Nie, Leaf-1 lokalnie obsługuje `10.10.10.1` na `Vlan10` i odpowiada bezpośrednio z własnego CPU. Szczegóły Senior: Ponieważ każdy Leaf ma `10.10.10.1/24` z `0000.2222.3333`, ramka trafia w lokalne sąsiedztwo `receive` w `VRF_CORP`, przechodzi przez CoPP do stosu NX-OS i wraca przez `Eth1/1` z pominięciem `nve1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli w Packet Walk #03 ruch VXLAN z Leaf-2 do `10.255.1.134` dotrze do Leaf-3 przy sprawnym lokalnym łączu `Po11`, czy Leaf-3 prześle go przez Peer-Link do Leaf-4?',
          a: 'B1-B2: Nie, Leaf-3 przekaże ramkę bezpośrednio w dół lokalnego `Po11` do `Host-VPC1`. Szczegóły Senior: Standardowe przekazywanie vPC zawsze preferuje lokalne porty port-channel; vPC Peer-Link dla ruchu z VXLAN jest używany dopiero przy awarii lokalnego portu `Po11` lub dla hostów osieroconych na Leaf-4.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 9. evpn5d2b-irb-walks-inter-subnet-same (Packet Walks #05 - #09)
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-walks-inter-subnet-same',
    {
      title: 'Анотовані маршрути пакетів (#05–#09): локальний між-VLAN, Dual-Stack IPv6, vPC і ARP Glean',
      designBrief:
        'Простежте Packet Walks #05–#09 у межах одного Leaf або пари vPC: локальна маршрутизація SVI у Symmetric/Asymmetric, dual-stack IPv4/IPv6 IRB, локальний роутинг vPC peer та ARP gleaning для мовчазного хоста.',
      overview:
        'Коли джерело та призначення перебувають на **одному Leaf** (або в одній парі vPC) у **різних підмережах** (`VLAN 10` `10.10.10.0/24` -> `VLAN 20` `10.10.20.0/24` у `VRF_CORP`), трафік не інкапсулюється в `nve1`, проте розуміння SVI-маршрутизації на одному ASIC, IPv6 ND, перехоплення `vpc peer-gateway` та локального ARP gleaning є критичним для уникнення асиметричних втрат. **Packet Walks #05–#09** розбирають усі пʼять локальних міжпідмережевих потоків.',
      keyConcepts: [
        {
          term: 'Локальна маршрутизація SVI в Symmetric проти Asymmetric (`#05` vs `#06`)',
          detail: 'Коли і `Host-A1` (`VLAN 10`), і `Host-A4` (`VLAN 20`) підключені до Leaf-1, жоден пакет не потрапляє в `nve1`. Обидві моделі виконують ідентичну одночипову маршрутизацію з `Vlan10` у `Vlan20` у `VRF_CORP`.'
        },
        {
          term: 'Локальний роутинг vPC та перехоплення Peer-Gateway (`#08`)',
          detail: 'Якщо `Host-VPC1` (`VLAN 10`) приходить на Leaf-3 `Po11`, Leaf-3 маршрутизує `Vlan10 -> Vlan20` локально в `VRF_CORP` і видає через власний `Po12` (`VLAN 20`) без Peer-Link. Із `vpc peer-gateway` навіть відповідь на фізичний MAC Leaf-4 обробляється локально на Leaf-3.'
        },
        {
          term: 'Локальний ARP Gleaning для мовчазного хоста (`#09`)',
          detail: 'Якщо `Host-A1` шле пакет на невідомий локальний IP у `VLAN 20` без запису ARP, Leaf-1 потрапляє на glean-суміжність `/24` `Vlan20`, передає пакет на CPU та генерує ARP Request у `VLAN 20`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #05: Між-VLAN на одному Leaf Symmetric SVI (`Host-A1` -> `Host-A4` на Leaf-1)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A4` (`10.10.20.21`, `0050.5600.0021`) | **Джерело/Призначення VTEP:** `N/A — локальна маршрутизація Leaf-1 (10.255.1.11)` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (вхід) -> `10020` (вихід) | **L3VNI:** `50001` налаштований у `VRF_CORP`, але в дроті обійдений (`N/A` локально) | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить 10.10.20.21/32 -> суміжність на Vlan20 (Eth1/3)` | **Другий пошук маршрутизації:** `N/A — локальний SVI-to-SVI маршрут на одному ASIC (TTL - 1)` | **Перетворення внутрішніх MAC:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Зовнішні заголовки VXLAN:** `N/A — не потрапляє в nve1` | **Вихідний інтерфейс:** Leaf-1 `Eth1/3` (access VLAN 20) | **Залежності зворотного шляху:** Локальні `Vlan10` і `Vlan20` SVI у `up/up` в `VRF_CORP` з актуальним ARP для `10.10.10.11` та `10.10.20.21`.'
        },
        {
          title: 'Packet Walk #06: Між-VLAN на одному Leaf Asymmetric SVI (`Host-A1` -> `Host-A4`, без L3VNI)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A4` (`10.10.20.21`, `0050.5600.0021`) | **Джерело/Призначення VTEP:** `N/A — локальний Leaf-1` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `N/A — Asymmetric IRB не використовує L3VNI` | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить connected 10.10.20.0/24 через Vlan20 -> локальний ARP 0050.5600.0021 на Eth1/3` | **Другий пошук маршрутизації:** `N/A — один SVI-to-SVI перехід (TTL - 1)` | **Перетворення внутрішніх MAC:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Зовнішні заголовки VXLAN:** `N/A — локальна комутація/маршрутизація` | **Вихідний інтерфейс:** Leaf-1 `Eth1/3` (access VLAN 20) | **Залежності зворотного шляху:** Локально ідентично до #05, але модель Asymmetric вимагає розтягнення `VLAN 10` і `VLAN 20` на всі інші Leaf на випадок vMotion.'
        },
        {
          title: 'Packet Walk #07: Dual-Stack IPv4/IPv6 локальний IRB (`Host-A1` IPv6 -> `Host-A4` IPv6)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`2001:db8:10:10::11`, `0050.5600.0011`) -> `Host-A4` (`2001:db8:10:20::21`, `0050.5600.0021`) | **Джерело/Призначення VTEP:** `N/A — локальний Leaf-1` | **Tenant VRF:** `VRF_CORP` (`address-family ipv6 unicast`) | **L2VNI:** `10010` -> `10020` | **L3VNI:** `50001` (`ipv6 forward` на `Vlan3001`, локально обійдений) | **Перший пошук маршрутизації:** `IPv6 FIB VRF_CORP на Leaf-1 знаходить 2001:db8:10:20::21/128 -> ND-суміжність на Vlan20 (Eth1/3)` | **Другий пошук маршрутизації:** `N/A — один крок (Hop Limit - 1)` | **Перетворення внутрішніх MAC:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` (через `fe80::1`) -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Зовнішні заголовки VXLAN:** `N/A — локальний Leaf-1` | **Вихідний інтерфейс:** Leaf-1 `Eth1/3` | **Залежності зворотного шляху:** Обидва `Vlan10` і `Vlan20` мають однаковий `ipv6 address fe80::1 link-local` та `fabric forwarding mode anycast-gateway` для стабільних RA і Neighbor Cache.'
        },
        {
          title: 'Packet Walk #08: Локальна маршрутизація vPC Peer (`Host-VPC1` VLAN 10 -> `Host-VPC2` VLAN 20 на Leaf-3/4)',
          detail: '**Вхідний інтерфейс:** Leaf-3 `Po11` (`vPC 11`) | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-VPC1` (`10.10.10.31`, `0050.5600.0031`) -> `Host-VPC2` (`10.10.20.32`, `0050.5600.0032`) | **Джерело/Призначення VTEP:** `N/A — локальний vPC Leaf-3` (`10.255.1.134` обійдений) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `50001` налаштований, локально обійдений | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-3 знаходить 10.10.20.32 -> локальний ARP Vlan20 на Po12 (vPC 12)` | **Другий пошук маршрутизації:** `N/A — локальний SVI-маршрут на Leaf-3 (TTL - 1)` | **Перетворення внутрішніх MAC:** `{SMAC: 0050.5600.0031, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0032}` | **Зовнішні заголовки VXLAN:** `N/A — пряме локальне ASIC-пересилання` | **Вихідний інтерфейс:** Leaf-3 `Po12` (`vPC 12`, не перетинає Peer-Link) | **Залежності зворотного шляху:** `vpc peer-gateway` та `ip arp synchronize` на обох Leaf-3 і Leaf-4, щоб навіть за хешування відповіді від `Host-VPC2` на Leaf-4 `Po12` Leaf-4 локально видав у `Po11`.'
        },
        {
          title: 'Packet Walk #09: Локальний ARP Glean мовчазного хоста (`Host-A1` -> тихий `10.10.20.88` на Leaf-1)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Тихий локальний хост (`10.10.20.88`, MAC невідомий) | **Джерело/Призначення VTEP:** `N/A` (ARP-бродкаст іде в локальний `VLAN 20` і в `L2VNI 10020`, якщо розтягнутий) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `N/A` (локальний glean SVI) | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить connected 10.10.20.0/24 -> Glean-суміжність на Vlan20` | **Другий пошук маршрутизації:** `N/A — запуск ARP-розвʼязання на CPU` | **Перетворення внутрішніх MAC:** Перший пакет іде на CPU; Leaf-1 шле ARP Request `{SMAC: 0000.2222.3333, DMAC: ffff.ffff.ffff}`; після відповіді наступні пакети отримують `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0088}` | **Зовнішні заголовки VXLAN:** `Пакет даних: N/A; ARP флудиться в VLAN 20 (та Type-3 IMET 10020 за розтягнення)` | **Вихідний інтерфейс:** Порти Leaf-1 у `Vlan20` (`Eth1/4`) | **Залежності зворотного шляху:** Хост `10.10.20.88` мусить відповісти на ARP для `10.10.20.1`, створивши запис ARP + Type-2 `/32` та апаратну суміжність.'
        }
      ],
      cliTitles: [
        'Налаштування vPC Peer-Gateway, Dual-Stack Anycast SVI та синхронізації ARP (Simulated evidence)',
        'Перевірка локальних суміжностей, IPv6 ND, vPC Peer-Gateway та лічильників Glean (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip adjacency vrf VRF_CORP` розвʼязує локальні хости прямо в `Eth1/3` або `Po12` (`vPC 12`), `show vpc` підтверджує `peer-gateway` та `ip arp synchronize`, а `show hardware rate-limiter layer-3 glean` захищає CPU під час виявлення мовчазних хостів.',
      comparisonTable: {
        title: 'Матриця поведінки Packet Walks #05–#09 на одному Leaf / парі vPC',
        headers: ['Walk ID', 'Сценарій', 'Інкапсуляція VXLAN?', 'Зміна TTL / Hop Limit', 'Критична залежність'],
        rows: [
          ['Packet Walk #05', 'Локальний Symmetric SVI', 'Ні', '-1', 'Локальні `Vlan10` і `Vlan20` SVI активні'],
          ['Packet Walk #06', 'Локальний Asymmetric SVI', 'Ні', '-1', 'Усі VLAN орендаря розтягнуті всюди'],
          ['Packet Walk #07', 'Локальний Dual-Stack IPv6 IRB', 'Ні', '-1', 'Однаковий `fe80::1 link-local` + `ipv6 nd`'],
          ['Packet Walk #08', 'Локальний роутинг vPC Peer', 'Ні', '-1', '`peer-gateway` + `ip arp synchronize`'],
          ['Packet Walk #09', 'Локальний ARP Glean тихого хоста', 'Дані: Ні (ARP за розтягнення)', '-1 (після ARP)', 'Glean rate-limiter та ARP-відповідь хоста']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У `Packet Walk #08` трафік між `Host-VPC1` і `Host-VPC2` періодично зникає, коли один хост відповідає на фізичний MAC SVI сусіднього peer',
          causes: [
            'У `vpc domain 10` пропущено `peer-gateway`, через що Leaf-3 передає кадр до BIA MAC Leaf-4 через Peer-Link, де його блокує vPC loop avoidance.',
            'Вимкнено `ip arp synchronize`, залишаючи одного з vPC peer без актуального ARP.'
          ],
          resolution: [
            'Увімкніть `peer-gateway`, `ip arp synchronize` та `ipv6 nd synchronize` однаково в `vpc domain 10` на обох Leaf-3 і Leaf-4.',
            'Перевірте `show ip arp vrf VRF_CORP` на обох вузлах щодо дзеркальних записів `10.10.10.31` і `10.10.20.32`.'
          ]
        },
        {
          symptom: 'У `Packet Walk #09` перші 2–3 пінги до мовчазного хоста падають по таймауту або glean-шторми навантажують CPU',
          causes: [
            'Апаратний `rate-limiter layer-3 glean` обмежує потік на невідомі IP (наприклад, сканування портів) для захисту CoPP.',
            'Хост `10.10.20.88` блокує ARP локальним фаєрволом або фізично відключений.'
          ],
          resolution: [
            'Перегляньте `show hardware rate-limiter layer-3 glean` на предмет скинутих пакетів під час первинного виявлення ARP.',
            'Перевірте лінк і ARP-відповіді хоста через `ethanalyzer local interface inband capture-filter "arp"`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка локального роутингу vPC та поведінки Glean для тихих хостів',
        objectives: [
          'Підтвердити нульовий транзит через Peer-Link та NVE під час локального між-VLAN роутингу в vPC (`#08`)',
          'Спостерігати punt glean-суміжності та інсталяцію Type-2 маршруту під час виявлення тихого хоста (`#09`)'
        ],
        steps: [
          'Увімкніть `peer-gateway` і `ip arp synchronize` на Leaf-3 та Leaf-4 і пустіть трафік із `Host-VPC1` (`VLAN 10`) до `Host-VPC2` (`VLAN 20`).',
          'Перевірте лічильники `Po10` (Peer-Link) і `show nve vni`, переконавшись у суто локальній комутації/маршрутизації.',
          'Очистіть ARP для тестового IP у `VLAN 20`, пропінгуйте його з `Host-A1` і перевірте `show hardware rate-limiter layer-3 glean` та `show ip arp vrf VRF_CORP`.'
        ]
      },
      interviewQA: [
        {
          q: 'На одному Leaf, що тримає і VLAN 10, і VLAN 20, чи інкапсулює Symmetric IRB між-VLAN пакети в `L3VNI 50001`?',
          a: 'B1-B2: Ні, локальний між-VLAN трафік маршрутизується напряму між `Vlan10` і `Vlan20` усередині комутатора без інкапсуляції VXLAN. Деталі Senior: Оскільки обидва хости мають локальні суміжності на Leaf-1, FIB `VRF_CORP` вказує прямо на `Eth1/3` (`Vlan20`), а `L3VNI 50001` потрібен лише для віддалених VTEP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `vpc peer-gateway` обовʼязковий на парі vPC EVPN навіть за налаштованого Distributed Anycast Gateway?',
          a: 'B1-B2: Деякі сервери чи СЗД ігнорують віртуальний Anycast MAC і шлють пакети на реальний фізичний MAC комутатора, що `peer-gateway` дозволяє партнеру маршрутизувати локально. Деталі Senior: Без `peer-gateway` кадри на BIA MAC Leaf-4, які LACP захешував на Leaf-3, підуть на Peer-Link і будуть відкинуті правилом vPC loop-avoidance.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У Packet Walk #07 (Dual-Stack IPv6 локальний IRB) навіщо на всіх Leaf задавати ідентичний `ipv6 address fe80::1 link-local` на `Vlan10`?',
          a: 'B1-B2: Якщо кожен комутатор згенерує різну автоматичну link-local адресу IPv6, хости після переміщення між Leaf втратять шлюз за замовчуванням. Деталі Senior: IPv6-хости вивчають маршрутизатор із Router Advertisements через **link-local** (`fe80::...`), тому однаковий `fe80::1` на всіх Anycast SVI гарантує безшовну мобільність.',
          difficulty: 'Senior'
        },
        {
          q: 'Що захищає CPU Nexus 9000 від перевантаження, якщо зловмисник просканує цілу `/24` підмережу мовчазних хостів (Packet Walk #09)?',
          a: 'B1-B2: Апаратні обмежувачі glean rate-limiter і CoPP обрізають кількість пакетів на невідомі IP, що доходять до CPU для генерації ARP. Деталі Senior: Невідомі IP у локальній `/24` активують glean-суміжність із відправкою на CPU; `hardware rate-limiter layer-3 glean` у ASIC та класи CoPP скидають надлишкові пакети до вичерпання ресурсів BGP/BFD.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Ścieżki pakietów (#05–#09): lokalny inter-VLAN, Dual-Stack IPv6, vPC i ARP Glean',
      designBrief:
        'Prześledź Packet Walks #05–#09 w obrębie jednego Leafa lub pary vPC: lokalny routing SVI w Symmetric/Asymmetric, dual-stack IPv4/IPv6 IRB, lokalny routing vPC peer oraz ARP gleaning dla cichego hosta.',
      overview:
        'Gdy źródło i cel znajdują się na **tym samym Leafie** (lub w tej samej parze vPC) w **różnych podsieciach** (`VLAN 10` `10.10.10.0/24` -> `VLAN 20` `10.10.20.0/24` w `VRF_CORP`), ruch nie trafia do tunelu `nve1`, jednak zrozumienie routingu SVI w jednym ASIC, IPv6 ND, przechwytywania `vpc peer-gateway` i lokalnego ARP gleaning jest kluczowe w diagnostyce asymetrii vPC. **Packet Walks #05–#09** omawiają wszystkie pięć lokalnych przepływów.',
      keyConcepts: [
        {
          term: 'Lokalny routing SVI w Symmetric vs Asymmetric (`#05` vs `#06`)',
          detail: 'Gdy zarówno `Host-A1` (`VLAN 10`), jak i `Host-A4` (`VLAN 20`) są podpięte do Leaf-1, żaden pakiet nie trafia do `nve1`. Oba modele wykonują identyczny jednoukładowy routing z `Vlan10` do `Vlan20` w `VRF_CORP`.'
        },
        {
          term: 'Lokalny routing vPC i przechwytywanie Peer-Gateway (`#08`)',
          detail: 'Jeśli `Host-VPC1` (`VLAN 10`) trafia na Leaf-3 `Po11`, Leaf-3 routuje `Vlan10 -> Vlan20` lokalnie w `VRF_CORP` i wysyła przez własny `Po12` (`VLAN 20`) z pominięciem Peer-Link. Z `vpc peer-gateway` nawet odpowiedź na fizyczny MAC Leaf-4 jest routowana lokalnie na Leaf-3.'
        },
        {
          term: 'Lokalny ARP Gleaning dla cichego hosta (`#09`)',
          detail: 'Gdy `Host-A1` wysyła pakiet do nieznanego lokalnego IP w `VLAN 20` bez wpisu ARP, Leaf-1 trafia na sąsiedztwo glean `/24` `Vlan20`, kieruje pakiet do CPU i generuje ARP Request w `VLAN 20`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #05: Inter-VLAN na tym samym Leafie Symmetric SVI (`Host-A1` -> `Host-A4` na Leaf-1)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A4` (`10.10.20.21`, `0050.5600.0021`) | **VTEP źr./doc.:** `N/A — lokalny routing na Leaf-1 (10.255.1.11)` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (wejście) -> `10020` (wyjście) | **L3VNI:** `50001` zdefiniowany w `VRF_CORP`, pominięty w sieci (`N/A` lokalnie) | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje 10.10.20.21/32 -> sąsiedztwo na Vlan20 (Eth1/3)` | **Drugi lookup routingu:** `N/A — lokalna trasa SVI-do-SVI w jednym ASIC (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Zewnętrzne nagłówki VXLAN:** `N/A — nie trafia do nve1` | **Interfejs wyjściowy:** Leaf-1 `Eth1/3` (access VLAN 20) | **Zależności ścieżki powrotnej:** Lokalne SVI `Vlan10` i `Vlan20` w stanie `up/up` w `VRF_CORP` z ważnym ARP dla `10.10.10.11` i `10.10.20.21`.'
        },
        {
          title: 'Packet Walk #06: Inter-VLAN na tym samym Leafie Asymmetric SVI (`Host-A1` -> `Host-A4`, brak L3VNI)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A4` (`10.10.20.21`, `0050.5600.0021`) | **VTEP źr./doc.:** `N/A — lokalny Leaf-1` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `N/A — Asymmetric IRB nie używa L3VNI` | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje connected 10.10.20.0/24 przez Vlan20 -> lokalny ARP 0050.5600.0021 na Eth1/3` | **Drugi lookup routingu:** `N/A — pojedynczy skok SVI-do-SVI (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Zewnętrzne nagłówki VXLAN:** `N/A — lokalne przełączanie/routing` | **Interfejs wyjściowy:** Leaf-1 `Eth1/3` (access VLAN 20) | **Zależności ścieżki powrotnej:** Lokalnie identycznie jak w #05, lecz model Asymmetric wymaga rozciągnięcia `VLAN 10` i `VLAN 20` na wszystkie inne Leafy na wypadek vMotion.'
        },
        {
          title: 'Packet Walk #07: Dual-Stack IPv4/IPv6 lokalny IRB (`Host-A1` IPv6 -> `Host-A4` IPv6)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`2001:db8:10:10::11`, `0050.5600.0011`) -> `Host-A4` (`2001:db8:10:20::21`, `0050.5600.0021`) | **VTEP źr./doc.:** `N/A — lokalny Leaf-1` | **Tenant VRF:** `VRF_CORP` (`address-family ipv6 unicast`) | **L2VNI:** `10010` -> `10020` | **L3VNI:** `50001` (`ipv6 forward` na `Vlan3001`, pominięty lokalnie) | **Pierwszy lookup routingu:** `IPv6 FIB VRF_CORP na Leaf-1 dopasowuje 2001:db8:10:20::21/128 -> sąsiedztwo ND na Vlan20 (Eth1/3)` | **Drugi lookup routingu:** `N/A — jeden skok (Hop Limit - 1)` | **Transformacje wewnętrznych MAC:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` (przez `fe80::1`) -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Zewnętrzne nagłówki VXLAN:** `N/A — lokalny Leaf-1` | **Interfejs wyjściowy:** Leaf-1 `Eth1/3` | **Zależności ścieżki powrotnej:** Oba SVI `Vlan10` i `Vlan20` muszą mieć identyczne `ipv6 address fe80::1 link-local` i `fabric forwarding mode anycast-gateway` dla spójności RA oraz Neighbor Cache.'
        },
        {
          title: 'Packet Walk #08: Lokalny routing vPC Peer (`Host-VPC1` VLAN 10 -> `Host-VPC2` VLAN 20 na Leaf-3/4)',
          detail: '**Interfejs wejściowy:** Leaf-3 `Po11` (`vPC 11`) | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-VPC1` (`10.10.10.31`, `0050.5600.0031`) -> `Host-VPC2` (`10.10.20.32`, `0050.5600.0032`) | **VTEP źr./doc.:** `N/A — lokalny vPC Leaf-3` (`10.255.1.134` pominięty) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `50001` skonfigurowany, pominięty lokalnie | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-3 dopasowuje 10.10.20.32 -> lokalny ARP Vlan20 na Po12 (vPC 12)` | **Drugi lookup routingu:** `N/A — lokalny routing SVI na Leaf-3 (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{SMAC: 0050.5600.0031, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0032}` | **Zewnętrzne nagłówki VXLAN:** `N/A — bezpośrednie lokalne przekazywanie ASIC` | **Interfejs wyjściowy:** Leaf-3 `Po12` (`vPC 12`, nie przechodzi przez Peer-Link) | **Zależności ścieżki powrotnej:** `vpc peer-gateway` i `ip arp synchronize` włączone na Leaf-3 i Leaf-4, aby nawet gdy odpowiedź `Host-VPC2` trafi przez haszowanie na Leaf-4 `Po12`, Leaf-4 zroutował ją lokalnie w dół `Po11`.'
        },
        {
          title: 'Packet Walk #09: Lokalny ARP Glean cichego hosta (`Host-A1` -> cichy `10.10.20.88` na Leaf-1)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Cichy host lokalny (`10.10.20.88`, MAC nieznany) | **VTEP źr./doc.:** `N/A` (broadcast ARP idzie w lokalny `VLAN 20` oraz w `L2VNI 10020`, jeśli rozciągnięty) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `N/A` (lokalny glean SVI) | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje connected 10.10.20.0/24 -> sąsiedztwo Glean na Vlan20` | **Drugi lookup routingu:** `N/A — uruchamia rozwiązanie ARP przez CPU` | **Transformacje wewnętrznych MAC:** Pierwszy pakiet idzie do CPU; Leaf-1 wysyła ARP Request `{SMAC: 0000.2222.3333, DMAC: ffff.ffff.ffff}`; po odpowiedzi kolejne pakiety dostają `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0088}` | **Zewnętrzne nagłówki VXLAN:** `Pakiet danych: N/A; ARP zalewa VLAN 20 (oraz Type-3 IMET 10020 przy rozciągnięciu)` | **Interfejs wyjściowy:** Porty Leaf-1 w `Vlan20` (`Eth1/4`) | **Zależności ścieżki powrotnej:** Host `10.10.20.88` musi odpowiedzieć na ARP dla `10.10.20.1`, tworząc wpis ARP + Type-2 `/32` i sprzętowe sąsiedztwo.'
        }
      ],
      cliTitles: [
        'Konfiguracja vPC Peer-Gateway, Dual-Stack Anycast SVI i synchronizacji ARP (Simulated evidence)',
        'Weryfikacja lokalnych sąsiedztw, IPv6 ND, vPC Peer-Gateway i liczników Glean (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip adjacency vrf VRF_CORP` rozwiązuje lokalne hosty bezpośrednio na `Eth1/3` lub `Po12` (`vPC 12`), `show vpc` potwierdza `peer-gateway` oraz `ip arp synchronize`, a `show hardware rate-limiter layer-3 glean` chroni CPU przy odkrywaniu cichych hostów.',
      comparisonTable: {
        title: 'Macierz zachowania Packet Walks #05–#09 na jednym Leafie / parze vPC',
        headers: ['Walk ID', 'Scenariusz', 'Enkapsulacja VXLAN?', 'Zmiana TTL / Hop Limit', 'Kluczowa zależność'],
        rows: [
          ['Packet Walk #05', 'Lokalny Symmetric SVI', 'Nie', '-1', 'Lokalne SVI `Vlan10` i `Vlan20` aktywne'],
          ['Packet Walk #06', 'Lokalny Asymmetric SVI', 'Nie', '-1', 'Wszystkie VLAN-y najemcy rozciągnięte wszędzie'],
          ['Packet Walk #07', 'Lokalny Dual-Stack IPv6 IRB', 'Nie', '-1', 'Jednakowy `fe80::1 link-local` + `ipv6 nd`'],
          ['Packet Walk #08', 'Lokalny routing vPC Peer', 'Nie', '-1', '`peer-gateway` + `ip arp synchronize`'],
          ['Packet Walk #09', 'Lokalny ARP Glean cichego hosta', 'Dane: Nie (ARP przy rozciągnięciu)', '-1 (po ARP)', 'Glean rate-limiter i odpowiedź ARP hosta']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W `Packet Walk #08` ruch między `Host-VPC1` i `Host-VPC2` urywa się przerywanie, gdy jeden host odpowiada na fizyczny MAC SVI partnera',
          causes: [
            'Brak `peer-gateway` w `vpc domain 10`, przez co Leaf-3 mostkuje ramki do BIA MAC Leaf-4 przez Peer-Link, gdzie blokuje je vPC loop avoidance.',
            'Wyłączone `ip arp synchronize`, pozostawiające jednego peera vPC bez aktualnego wpisu ARP.'
          ],
          resolution: [
            'Skonfiguruj `peer-gateway`, `ip arp synchronize` oraz `ipv6 nd synchronize` identycznie w `vpc domain 10` na Leaf-3 i Leaf-4.',
            'Sprawdź `show ip arp vrf VRF_CORP` na obu peerach pod kątem lustrzanych wpisów `10.10.10.31` i `10.10.20.32`.'
          ]
        },
        {
          symptom: 'W `Packet Walk #09` pierwsze 2–3 pingi do cichego hosta kończą się timeoutem albo burze glean obciążają CPU',
          causes: [
            'Sprzętowy `rate-limiter layer-3 glean` ogranicza ruch do nieznanych IP (np. skanowanie portów), chroniąc CoPP.',
            'Host `10.10.20.88` ma lokalny firewall blokujący ARP lub jest fizycznie odłączony.'
          ],
          resolution: [
            'Zweryfikuj `show hardware rate-limiter layer-3 glean` pod kątem odrzuconych pakietów podczas wstępnego odkrywania ARP.',
            'Sprawdź łącze oraz odpowiedzi ARP hosta przez `ethanalyzer local interface inband capture-filter "arp"`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie lokalnego routingu vPC oraz mechanizmu Glean dla cichych hostów',
        objectives: [
          'Potwierdzić brak przejścia przez Peer-Link i NVE podczas lokalnego routingu inter-VLAN w vPC (`#08`)',
          'Zaobserwować punt sąsiedztwa glean i instalację trasy Type-2 przy odkrywaniu cichego hosta (`#09`)'
        ],
        steps: [
          'Włącz `peer-gateway` i `ip arp synchronize` na Leaf-3 oraz Leaf-4, a potem wyślij ruch z `Host-VPC1` (`VLAN 10`) do `Host-VPC2` (`VLAN 20`).',
          'Sprawdź liczniki `Po10` (Peer-Link) oraz `show nve vni`, upewniając się o wyłącznie lokalnym przekazywaniu.',
          'Wyczyść ARP dla testowego IP w `VLAN 20`, wykonaj ping z `Host-A1` i sprawdź `show hardware rate-limiter layer-3 glean` oraz `show ip arp vrf VRF_CORP`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy na pojedynczym przełączniku Leaf obsługującym VLAN 10 i VLAN 20 Symmetric IRB enkapsuluje ruch inter-VLAN w `L3VNI 50001`?',
          a: 'B1-B2: Nie, lokalny ruch między VLAN-ami jest routowany bezpośrednio między `Vlan10` a `Vlan20` wewnątrz przełącznika bez enkapsulacji VXLAN. Szczegóły Senior: Ponieważ oba hosty mają lokalne sąsiedztwa na Leaf-1, FIB `VRF_CORP` wskazuje prosto na `Eth1/3` (`Vlan20`), a `L3VNI 50001` służy wyłącznie do ruchu między różnymi VTEP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `vpc peer-gateway` jest wymagany w parze vPC EVPN nawet przy wdrożonym Distributed Anycast Gateway?',
          a: 'B1-B2: Niektóre serwery lub macierze ignorują wirtualny Anycast MAC i wysyłają pakiety na fizyczny MAC przełącznika, co `peer-gateway` pozwala zroutować lokalnie przez partnera. Szczegóły Senior: Bez `peer-gateway` ramki na BIA MAC Leaf-4, które LACP zahaszuje na Leaf-3, trafiają na Peer-Link i są porzucane przez regułę vPC loop-avoidance.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W Packet Walk #07 (Dual-Stack IPv6 lokalny IRB) dlaczego na wszystkich Leafach należy ustawić identyczny `ipv6 address fe80::1 link-local` na `Vlan10`?',
          a: 'B1-B2: Jeśli każdy przełącznik wygeneruje inny automatyczny adres link-local IPv6, hosty po migracji między Leafami stracą bramę domyślną. Szczegóły Senior: Hosty IPv6 uczą się domyślnego routera z ogłoszeń Router Advertisement po adresie **link-local** (`fe80::...`), więc wspólny `fe80::1` na wszystkich Anycast SVI zapewnia bezszwową mobilność.',
          difficulty: 'Senior'
        },
        {
          q: 'Co chroni CPU przełącznika Nexus 9000 przed przeciążeniem, jeśli atakujący przeskanuje całą podsieć `/24` cichych hostów (Packet Walk #09)?',
          a: 'B1-B2: Sprzętowe limitery glean rate-limiter i CoPP ograniczają liczbę pakietów do nieznanych IP trafiających do CPU w celu wywołania ARP. Szczegóły Senior: Nieznane adresy IP w lokalnej podsieci `/24` trafiają na sąsiedztwo glean wysyłające kopię do CPU; `hardware rate-limiter layer-3 glean` w ASIC oraz klasy CoPP odrzucają nadmiar przed zagłodzeniem BGP/BFD.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. evpn5d2b-irb-walks-inter-subnet-cross (Packet Walks #10 - #15)
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-walks-inter-subnet-cross',
    {
      title: 'Анотовані маршрути пакетів (#10–#15): міжлистовий Sym/Asym IRB, VRF-B, Border Type-5, vPC RMAC і Spine ECMP',
      designBrief:
        'Простежте Packet Walks #10–#15 через overlay і underlay Spine-Leaf: Symmetric IRB L3VNI 50001, Asymmetric IRB VNI-20, ізоляція VRF-B, повернення Border Type-5, збіг vPC Anycast VTEP RMAC та ECMP-перезапис на Spine.',
      overview:
        'Міжлистові міжпідмережеві маршрути пакетів є головним діагностичним еталоном для інженера рівня Principal. **Packet Walks #10–#15** охоплюють усі шість базових наскрізних проходжень: повний **Symmetric IRB** (`L3VNI 50001`, `#10`), **Asymmetric IRB** (`L2VNI 10020`, `#11`), **мультитенантний VRF-B** (`VRF_PCI`, `L3VNI 50002` із перекривним `10.10.10.0/24`, `#12`), **повернення Border Leaf Type-5** (`#13`), **vPC Anycast VTEP RMAC** (`#14`) та **Spine ECMP перезапис underlay** (`#15`).',
      keyConcepts: [
        {
          term: 'Зовнішній перезапис underlay проти незмінного VXLAN (`#15`)',
          detail: 'Під час проходження через Spine-1/2 комутатор Spine дивиться **лише** на зовнішній IP (`10.255.1.12`), перезаписує **лише** зовнішні Ethernet DMAC/SMAC на кожному кроці й зменшує **зовнішній** TTL; VXLAN `VNI 50001`, внутрішні RMAC і внутрішній IP не змінюються.'
        },
        {
          term: 'Спільний vPC Virtual RMAC на Anycast VTEP `10.255.1.134` (`#14`)',
          detail: 'Для Symmetric IRB у бік пари vPC (`Leaf-3`/`Leaf-4`) Leaf-1 шле `L3VNI 50001` на `10.255.1.134`. NX-OS призначає обом вузлам **спільний vPC Virtual RMAC** (`0200.0aff.0134`), щоб будь-який шлях ECMP успішно пройшов перевірку RMAC.'
        },
        {
          term: 'Ізоляція перекривних підмереж через VRF-ID + L3VNI (`#12`)',
          detail: 'Навіть коли `Host-B1` (`10.10.10.11` у `VRF_PCI`) має ту саму IP-адресу, що й `Host-A1` (`VRF_CORP`), Leaf-1 маршрутизує `Host-B1` виключно через `L3VNI 50002` (`VLAN 3002`), виключаючи перетин орендарів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #10: Міжлистовий Symmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L3VNI 50001)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A5` (`10.10.20.22`, `0050.5600.0022`) | **Джерело/Призначення VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Вхід `10010` / Вихід `10020` (у дроті не передаються) | **L3VNI:** `50001` (передається в дроті) | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить Type-2 10.10.20.22/32 -> Next-Hop 10.255.1.12, L3VNI 50001, RMAC 0000.1111.0012 (TTL - 1)` | **Другий пошук маршрутизації:** `Leaf-2 декапсулює VNI 50001 -> перевіряє DMAC == 0000.1111.0012 -> Vlan3001 FIB VRF_CORP знаходить 10.10.20.22/32 -> ARP Vlan20 0050.5600.0022 на Eth1/2 (TTL - 1)` | **Перетворення внутрішніх MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> у дроті `{Leaf-1 RMAC 0000.1111.0011 -> Leaf-2 RMAC 0000.1111.0012}` -> на виході `{0000.2222.3333 -> 0050.5600.0022}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP (Src=hash, Dst=4789)`, `VXLAN (I=1, VNI=50001)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> `Eth1/2` (access VLAN 20) | **Залежності зворотного шляху:** Leaf-2 повинен мати `10.10.10.11/32` (або Type-5 `/24`) у `VRF_CORP` на `10.255.1.11` із `L3VNI 50001`, RMAC Leaf-1 `0000.1111.0011` та `ip forward` на обох `Vlan3001`.'
        },
        {
          title: 'Packet Walk #11: Міжлистовий Asymmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L2VNI 10020)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A5` (`10.10.20.22`, `0050.5600.0022`) | **Джерело/Призначення VTEP:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_CORP` (пошук лише на Leaf-1) | **L2VNI:** `10020` (у дроті туди; назад іде `10010`) | **L3VNI:** `N/A — Asymmetric IRB використовує вихідний L2VNI` | **Перший пошук маршрутизації:** `Leaf-1 VRF_CORP маршрутизує Vlan10 -> локальний Vlan20 SVI -> Type-2 10.10.20.22 MAC 0050.5600.0022 через L2VNI 10020 на 10.255.1.12 (TTL - 1)` | **Другий пошук маршрутизації:** `N/A — Leaf-2 декапсулює VNI 10020 і виконує лише L2 MAC lookup у VLAN 20 -> Eth1/2` | **Перетворення внутрішніх MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> у дроті й на виході `{0000.2222.3333 -> 0050.5600.0022}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=10020)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/2` | **Залежності зворотного шляху:** Leaf-2 ТАКОЖ мусить тримати `VLAN 10` (`L2VNI 10010`), `Vlan10` SVI та Type-2 MAC `Host-A1` для зворотного шляху через `L2VNI 10010`.'
        },
        {
          title: 'Packet Walk #12: Мультитенантна ізоляція VRF-B (`Host-B1` `10.10.10.11` -> `Host-B2` `10.10.20.22`, L3VNI 50002)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/5` | **Вхідний VLAN:** `VLAN 110` | **Джерело/Призначення:** `Host-B1` (`10.10.10.11`, `0050.5600.1011`) -> `Host-B2` (`10.10.20.22`, `0050.5600.1022`) | **Джерело/Призначення VTEP:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_PCI` (ізольований від перекривного `VRF_CORP`) | **L2VNI:** Вхід `20110` / Вихід `20120` | **L3VNI:** `50002` (Транзитний `VLAN 3002`) | **Перший пошук маршрутизації:** `FIB VRF_PCI на Leaf-1 (окремий VRF_ID і RD) знаходить 10.10.20.22/32 -> 10.255.1.12, L3VNI 50002, RMAC 0000.1111.0012` | **Другий пошук маршрутизації:** `Leaf-2 декапсулює VNI 50002 -> Vlan3002 (VRF_PCI) -> FIB VRF_PCI знаходить 10.10.20.22 -> Vlan120 ARP 0050.5600.1022` | **Перетворення внутрішніх MAC:** `{0050.5600.1011 -> 0000.2222.3333}` -> у дроті `{0000.1111.0011 -> 0000.1111.0012}` -> на виході `{0000.2222.3333 -> 0050.5600.1022}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50002)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/50` -> Spine -> Leaf-2 `Eth1/5` (access VLAN 120) | **Залежності зворотного шляху:** Окремі RD для `VRF_PCI` і RT `65100:50002` на Leaf-1 і Leaf-2; `VRF_CORP` (`50001`) не бачить `Host-B1`/`Host-B2`.'
        },
        {
          title: 'Packet Walk #13: Повернення Border Leaf Type-5 (`203.0.113.50` Зовнішній -> `Host-A1` `10.10.10.11` через Border-1)',
          detail: '**Вхідний інтерфейс:** Border-1 `Eth1/10.100` (сабінтерфейс VRF-Lite у `VRF_CORP`) | **Вхідний VLAN:** `802.1Q 100` | **Джерело/Призначення:** Зовнішній хост (`203.0.113.50`) -> `Host-A1` (`10.10.10.11`, `0050.5600.0011`) | **Джерело/Призначення VTEP:** `10.255.1.21` (Border-1) -> `10.255.1.11` (Leaf-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `N/A на вході` / `10010` на виході Leaf-1 | **L3VNI:** `50001` | **Перший пошук маршрутизації:** `FIB VRF_CORP на Border-1 знаходить Type-2 10.10.10.11/32 (або Type-5 10.10.10.0/24 від Leaf-1) -> 10.255.1.11, L3VNI 50001, RMAC 0000.1111.0011` | **Другий пошук маршрутизації:** `Leaf-1 декапсулює VNI 50001 -> перевіряє RMAC 0000.1111.0011 -> FIB VRF_CORP видає 10.10.10.11 у Vlan10 Eth1/1` | **Перетворення внутрішніх MAC:** `{External_RTR -> Border-1_SubIF}` -> у дроті `{Border-1 RMAC 0000.1111.0021 -> Leaf-1 RMAC 0000.1111.0011}` -> на виході `{0000.2222.3333 -> 0050.5600.0011}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.21 -> 10.255.1.11)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Вихідний інтерфейс:** Аплинк Border-1 -> Spine -> Leaf-1 `Eth1/1` | **Залежності зворотного шляху:** Border-1 мусить експортувати `0.0.0.0/0` або `203.0.113.0/24` у `VRF_CORP` як EVPN Type-5 (`advertise l2vpn evpn`) з `L3VNI 50001` і RMAC `0000.1111.0021`.'
        },
        {
          title: 'Packet Walk #14: Збіг vPC Anycast VTEP RMAC (`Host-A1` Leaf-1 -> `Host-VPC2` VLAN 20 на Leaf-3/4)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-VPC2` (`10.10.20.32`, `0050.5600.0032`) | **Джерело/Призначення VTEP:** `10.255.1.11` -> `10.255.1.134` (спільний vPC Anycast VTEP VIP Leaf-3/4) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Вхід `10010` / Вихід `10020` | **L3VNI:** `50001` | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить Type-2 10.10.20.32/32 -> 10.255.1.134, L3VNI 50001, спільний vPC Virtual RMAC 0200.0aff.0134` | **Другий пошук маршрутизації:** `Той із peer (Leaf-3 або Leaf-4), що прийняв ECMP-потік, декапсулює VNI 50001, звіряє DMAC 0200.0aff.0134 зі спільним vPC RMAC і маршрутизує у VRF_CORP -> Vlan20 Po12` | **Перетворення внутрішніх MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> у дроті `{0000.1111.0011 -> vPC Virtual RMAC 0200.0aff.0134}` -> на виході `{0000.2222.3333 -> 0050.5600.0032}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.134)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/49` -> Spine -> Leaf-3 (або Leaf-4) `Po12` (`vPC 12`) | **Залежності зворотного шляху:** Leaf-3 і Leaf-4 повинні програмувати ідентичний віртуальний RMAC (`0200.0aff.0134`) й оголошувати `10.255.1.134` з однаковим RMAC у BGP.'
        },
        {
          title: 'Packet Walk #15: ECMP-перезапис Spine в underlay (`Leaf-1` -> `Spine-2` -> `Leaf-2` крок за кроком)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` (корисний трафік) -> Spine-2 `Eth1/1` (крок underlay) | **Вхідний VLAN:** `VLAN 10` (Leaf-1) / Маршрутизований `Eth1/1` (Spine-2) | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`) -> `Host-A5` (`10.10.20.22`) | **Джерело/Призначення VTEP:** `10.255.1.11` -> `10.255.1.12` (Spine-2 НЕ є VTEP) | **Tenant VRF:** `VRF_CORP` на Leaf / `default` VRF на Spine-2 | **L2VNI:** `10010` / `10020` | **L3VNI:** `50001` (непрозорий payload для Spine-2) | **Перший пошук маршрутизації:** `Leaf-1 маршрутизує в VRF_CORP до 10.255.1.12 (L3VNI 50001), underlay ECMP хешує 5-tuple на Spine-2 через Eth1/50` | **Другий пошук маршрутизації:** `Spine-2 виконує звичайний IPv4-пошук у default VRF для 10.255.1.12/32 -> перезаписує ЛИШЕ зовнішні Eth MAC (SMAC=Spine-2_Eth1/2, DMAC=Leaf-2_Eth1/50, Outer TTL 64->63); Leaf-2 робить фінальний VRF_CORP lookup` | **Перетворення внутрішніх MAC:** `Внутрішній {Leaf-1 RMAC -> Leaf-2 RMAC} лишається на 100% незмінним крізь Spine-2; змінюються лише зовнішні P2P MAC` | **Зовнішні заголовки VXLAN:** `Крок 1: Outer Eth (Leaf-1 -> Spine-2), Outer IP (10.255.1.11 -> 10.255.1.12, TTL 64)` -> `Крок 2: Outer Eth (Spine-2 -> Leaf-2), Outer IP (10.255.1.11 -> 10.255.1.12, TTL 63)`, `UDP Dst=4789`, `VXLAN (VNI=50001)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/50` -> Spine-2 `Eth1/2` -> Leaf-2 `Eth1/50` -> `Eth1/2` | **Залежності зворотного шляху:** Underlay MTU >= 1550 (рекомендовано 9216) на всіх лінках Leaf-Spine, маршрути ECMP в underlay до обох VTEP і симетричне хешування.'
        },
          'Передумова, ризик і відкат (rollback): перевірте import/export RT для L3VNI та досяжність VTEP /32 перед переведенням потоків; при збої виконайте rollback VRF/NVE до попереднього checkpoint.'
        ],
      cliTitles: [
        'Перевірка vPC Virtual RMAC, мультитенантних L3VNI (50001/50002) та маршрутів Border Type-5 (Simulated evidence)',
        'Трасування шляху Spine Underlay ECMP і вибору зовнішнього заголовка VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` на Leaf-3/4 показує локальний та спільний vPC віртуальний RMAC (`0200.0aff.0134`), `show ip route 10.10.10.11 vrf VRF_CORP` і `vrf VRF_PCI` розвʼязуються у різні VNI (`50001` проти `50002`), а `show ip route 10.255.1.12` показує два ECMP-напрямки через Spine.',
      comparisonTable: {
        title: 'Зведена матриця міжлистових маршрутів Packet Walks #10–#15',
        headers: ['Walk ID', 'Сценарій', 'VNI у дроті', 'Внутрішній DMAC у дроті', 'Зовнішні Src -> Dst VTEP'],
        rows: [
          ['Packet Walk #10', 'Міжлистовий Symmetric IRB', '`50001` (L3VNI)', 'Leaf-2 RMAC (`0000.1111.0012`)', '`10.255.1.11 -> 10.255.1.12`'],
          ['Packet Walk #11', 'Міжлистовий Asymmetric IRB', '`10020` (L2VNI)', '`Host-A5` (`0050.5600.0022`)', '`10.255.1.11 -> 10.255.1.12`'],
          ['Packet Walk #12', 'Мультитенантний `VRF_PCI`', '`50002` (L3VNI)', 'Leaf-2 RMAC (`0000.1111.0012`)', '`10.255.1.11 -> 10.255.1.12`'],
          ['Packet Walk #13', 'Повернення Border Type-5', '`50001` (L3VNI)', 'Leaf-1 RMAC (`0000.1111.0011`)', '`10.255.1.21 -> 10.255.1.11`'],
          ['Packet Walk #14', 'vPC Anycast VTEP RMAC', '`50001` (L3VNI)', 'vPC Virtual RMAC (`0200.0aff.0134`)', '`10.255.1.11 -> 10.255.1.134`'],
          ['Packet Walk #15', 'Перезапис Spine ECMP', '`50001` (непрозорий)', 'Leaf-2 RMAC (незмінний)', 'Перезапис лише зовнішніх MAC на кожному Spine']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У `Packet Walk #14` трафік Symmetric IRB із Leaf-1 до `Host-VPC2` проходить у 50% випадків і губиться в 50%',
          causes: [
            'Leaf-3 і Leaf-4 не сформували однаковий vPC Virtual RMAC (або втрачено sync Peer-Link/Keepalive), але все ще оголошують `10.255.1.134/32` в underlay.',
            'На одному з vPC peer відсутній `member vni 50001 associate-vrf` або `ip forward` на `Vlan3001`.'
          ],
          resolution: [
            'Перевірте `show nve peers` на Leaf-1 та `show nve interface nve1 detail` на обох Leaf-3 і Leaf-4 щодо збігу спільного vPC RMAC (`0200.0aff.0134`).',
            'Звірте `show nve vni 50001` та `show interface Vlan3001` на обох вузлах vPC.'
          ]
        },
        {
          symptom: 'У `Packet Walk #15` великі TCP-пакети губляться через Spine-2, тоді як короткі ICMP-пінги проходять',
          causes: [
            'На маршрутизованому інтерфейсі underlay між Spine-2 і Leaf-2 лишився `mtu 1500` замість jumbo (`9216`), що дропає VXLAN-пакети 1550+ байтів із DF=1.',
            'Лише один шлях ECMP має занижений MTU, даючи 50% втрат залежно від хешу.'
          ],
          resolution: [
            'Перевірте `show interface Eth1/50 | include MTU` на ВСІХ лінках Leaf-Spine і задайте `mtu 9216`.',
            'Протестуйте jumbo underlay командою `ping 10.255.1.12 source 10.255.1.11 packet-size 1600 df-bit`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка міжлистових маршрутів #10–#15 на мультитенантних і vPC-топологіях',
        objectives: [
          'Порівняти VNI та RMAC заголовки у дроті для `#10` (Symmetric), `#11` (Asymmetric) і `#12` (`VRF_PCI`)',
          'Перевірити спільний vPC RMAC (`#14`) і хешування шляхів Spine ECMP (`#15`)'
        ],
        steps: [
          'Запустіть паралельний трафік у `VRF_CORP` (`#10`) та `VRF_PCI` (`#12`) для перекривних `10.10.10.11 -> 10.10.20.22` і переконайтеся у зростанні лічильників `50001` і `50002` окремо.',
          'Простежте `Host-A1 -> Host-VPC2` (`#14`) та перевірте `show nve peers` на Leaf-1 на наявність `10.255.1.134` і спільного vPC RMAC.',
          'Перевірте розподіл Spine ECMP через `show routing hash` і `ping ... df-bit packet-size 1600`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому комутатору Spine у Packet Walk #15 не потрібно знати нічого про VRF орендарів, L3VNI `50001` чи MAC-адреси хостів?',
          a: 'B1-B2: Комутатори Spine маршрутизують лише зовнішні IP-адреси VTEP (`10.255.1.11 -> 10.255.1.12`) у default VRF underlay. Деталі Senior: Для Spine-1 і Spine-2 пакет VXLAN є звичайним IPv4/UDP-потоком між `/32` loopback-адресами; Spine змінює лише зовнішні MAC-адреси каналу й зменшує зовнішній TTL, не бачачи вмісту тунелю.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як NX-OS запобігає помилкам невідповідності RMAC, коли ECMP доставляє трафік Symmetric IRB до vPC Anycast VTEP (`10.255.1.134`) у Packet Walk #14?',
          a: 'B1-B2: Обидва комутатори vPC поділяють ідентичний віртуальний Router MAC, привʼязаний до їхньої спільної Anycast VTEP IP. Деталі Senior: За наявності `10.255.1.134` на обох Leaf-3 і Leaf-4 NX-OS детерміновано обчислює та програмує однаковий vPC Virtual RMAC (`0200.0aff.0134`), тому будь-який peer приймає кадр без відмов.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що зламається, якщо eBGP Spine між Leaf-1 і Border-1 у Packet Walk #13 застосує `next-hop-self` замість збереження next-hop?',
          a: 'B1-B2: Якщо Spine змінить EVPN Next-Hop на власну адресу, Leaf-1 спробує слати VXLAN-трафік до Spine замість Border-1. Деталі Senior: В eBGP EVPN Spine мусить зберігати Next-Hop (`next-hop-unchanged`) і RMAC Extended Community; інакше Leaf-1 інкапсулює `L3VNI 50001` на loopback Spine без `nve1`.',
          difficulty: 'Senior'
        },
        {
          q: 'У Packet Walk #12 чому `VRF_CORP` і `VRF_PCI` можуть використовувати `10.10.10.11 -> 10.10.20.22` між тими самими Leaf-1 і Leaf-2 VTEP (`10.255.1.11 -> 10.255.1.12`) без змішування пакетів?',
          a: 'B1-B2: Кожен VRF має власний унікальний L3VNI (`50001` проти `50002`) у заголовку VXLAN, тому приймальний Leaf поміщає пакети в окремі апаратні таблиці VRF. Деталі Senior: Попри однакові зовнішні VTEP IP і внутрішні RMAC, `VRF_CORP` ставить `VNI 50001`, а `VRF_PCI` — `VNI 50002`, розводячи декапсуляцію у `Vlan3001` або `Vlan3002`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Ścieżki pakietów (#10–#15): między-Leafowy Sym/Asym IRB, VRF-B, Border Type-5, vPC RMAC i Spine ECMP',
      designBrief:
        'Prześledź Packet Walks #10–#15 przez overlay i underlay Spine-Leaf: Symmetric IRB L3VNI 50001, Asymmetric IRB VNI-20, izolację VRF-B, powrót Border Type-5, dopasowanie vPC Anycast VTEP RMAC oraz przepisanie ECMP na Spine.',
      overview:
        'Między-Leafowe ścieżki pakietów między podsieciami to podstawowy test kompetencji inżyniera poziomu Principal. **Packet Walks #10–#15** obejmują sześć kluczowych przepływów przez fabrykę: pełny **Symmetric IRB** (`L3VNI 50001`, `#10`), **Asymmetric IRB** (`L2VNI 10020`, `#11`), **wielonajemczy VRF-B** (`VRF_PCI`, `L3VNI 50002` z nakładającym się `10.10.10.0/24`, `#12`), **powrót Border Leaf Type-5** (`#13`), **dopasowanie vPC Anycast VTEP RMAC** (`#14`) oraz **przepisanie nagłówka underlay na Spine ECMP** (`#15`).',
      keyConcepts: [
        {
          term: 'Zewnętrzne przepisanie underlay vs niezmienny ładunek VXLAN (`#15`)',
          detail: 'Podczas przejścia przez Spine-1/2 przełącznik Spine sprawdza **wyłącznie** zewnętrzne IP (`10.255.1.12`), przepisuje **wyłącznie** zewnętrzne MAC-i Ethernet na każdym skoku i zmniejsza **zewnętrzny** TTL; VXLAN `VNI 50001`, wewnętrzne RMAC i wewnętrzny pakiet IP pozostają nienaruszone.'
        },
        {
          term: 'Wspólny vPC Virtual RMAC na Anycast VTEP `10.255.1.134` (`#14`)',
          detail: 'Dla Symmetric IRB w kierunku pary vPC (`Leaf-3`/`Leaf-4`) Leaf-1 wysyła `L3VNI 50001` na `10.255.1.134`. NX-OS przydziela obu peerom **wspólny vPC Virtual RMAC** (`0200.0aff.0134`), aby każda ścieżka ECMP przeszła walidację RMAC.'
        },
        {
          term: 'Izolacja nakładających się podsieci przez VRF-ID + L3VNI (`#12`)',
          detail: 'Nawet gdy `Host-B1` (`10.10.10.11` w `VRF_PCI`) ma identyczny adres IP jak `Host-A1` (`VRF_CORP`), Leaf-1 routuje `Host-B1` ściśle wewnątrz `L3VNI 50002` (`VLAN 3002`), gwarantując zero wycieku między najemcami.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #10: Między-Leafowy Symmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L3VNI 50001)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A5` (`10.10.20.22`, `0050.5600.0022`) | **VTEP źr./doc.:** `10.255.1.11` (Leaf-1) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Wejście `10010` / Wyjście `10020` (nie przesyłane w sieci) | **L3VNI:** `50001` (przesyłany w sieci) | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje Type-2 10.10.20.22/32 -> Next-Hop 10.255.1.12, L3VNI 50001, RMAC 0000.1111.0012 (TTL - 1)` | **Drugi lookup routingu:** `Leaf-2 dekapsuluje VNI 50001 -> sprawdza DMAC == 0000.1111.0012 -> Vlan3001 FIB VRF_CORP dopasowuje 10.10.20.22/32 -> ARP Vlan20 0050.5600.0022 na Eth1/2 (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> w sieci `{Leaf-1 RMAC 0000.1111.0011 -> Leaf-2 RMAC 0000.1111.0012}` -> na wyjściu `{0000.2222.3333 -> 0050.5600.0022}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP (Src=hash, Dst=4789)`, `VXLAN (I=1, VNI=50001)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> `Eth1/2` (access VLAN 20) | **Zależności ścieżki powrotnej:** Leaf-2 musi posiadać `10.10.10.11/32` (lub Type-5 `/24`) w `VRF_CORP` wskazujące na `10.255.1.11`, `L3VNI 50001`, RMAC Leaf-1 `0000.1111.0011` oraz `ip forward` na obu `Vlan3001`.'
        },
        {
          title: 'Packet Walk #11: Między-Leafowy Asymmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L2VNI 10020)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A5` (`10.10.20.22`, `0050.5600.0022`) | **VTEP źr./doc.:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_CORP` (lookup tylko na Leaf-1) | **L2VNI:** `10020` (w sieci tam; powrót używa `10010`) | **L3VNI:** `N/A — Asymmetric IRB używa docelowego L2VNI` | **Pierwszy lookup routingu:** `Leaf-1 VRF_CORP routuje Vlan10 -> lokalny Vlan20 SVI -> Type-2 10.10.20.22 MAC 0050.5600.0022 przez L2VNI 10020 na 10.255.1.12 (TTL - 1)` | **Drugi lookup routingu:** `N/A — Leaf-2 dekapsuluje VNI 10020 i robi wyłącznie L2 MAC lookup w VLAN 20 -> Eth1/2` | **Transformacje wewnętrznych MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> w sieci i na wyjściu `{0000.2222.3333 -> 0050.5600.0022}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=10020)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/2` | **Zależności ścieżki powrotnej:** Leaf-2 MUSI także posiadać `VLAN 10` (`L2VNI 10010`), `Vlan10` SVI oraz Type-2 MAC `Host-A1` dla powrotu w `L2VNI 10010`.'
        },
        {
          title: 'Packet Walk #12: Izolacja wielonajemcza VRF-B (`Host-B1` `10.10.10.11` -> `Host-B2` `10.10.20.22`, L3VNI 50002)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/5` | **VLAN wejściowy:** `VLAN 110` | **Źródło/Cel:** `Host-B1` (`10.10.10.11`, `0050.5600.1011`) -> `Host-B2` (`10.10.20.22`, `0050.5600.1022`) | **VTEP źr./doc.:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_PCI` (odizolowany od nakładającego się `VRF_CORP`) | **L2VNI:** Wejście `20110` / Wyjście `20120` | **L3VNI:** `50002` (Tranzytowy `VLAN 3002`) | **Pierwszy lookup routingu:** `FIB VRF_PCI na Leaf-1 (osobny VRF_ID i RD) dopasowuje 10.10.20.22/32 -> 10.255.1.12, L3VNI 50002, RMAC 0000.1111.0012` | **Drugi lookup routingu:** `Leaf-2 dekapsuluje VNI 50002 -> Vlan3002 (VRF_PCI) -> FIB VRF_PCI dopasowuje 10.10.20.22 -> Vlan120 ARP 0050.5600.1022` | **Transformacje wewnętrznych MAC:** `{0050.5600.1011 -> 0000.2222.3333}` -> w sieci `{0000.1111.0011 -> 0000.1111.0012}` -> na wyjściu `{0000.2222.3333 -> 0050.5600.1022}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50002)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/50` -> Spine -> Leaf-2 `Eth1/5` (access VLAN 120) | **Zależności ścieżki powrotnej:** Odrębne RD dla `VRF_PCI` oraz RT `65100:50002` na Leaf-1 i Leaf-2; `VRF_CORP` (`50001`) nie ma żadnej widoczności `Host-B1`/`Host-B2`.'
        },
        {
          title: 'Packet Walk #13: Powrót Border Leaf Type-5 (`203.0.113.50` Zewnętrzny -> `Host-A1` `10.10.10.11` przez Border-1)',
          detail: '**Interfejs wejściowy:** Border-1 `Eth1/10.100` (podinterfejs VRF-Lite w `VRF_CORP`) | **VLAN wejściowy:** `802.1Q 100` | **Źródło/Cel:** Zewnętrzny host (`203.0.113.50`) -> `Host-A1` (`10.10.10.11`, `0050.5600.0011`) | **VTEP źr./doc.:** `10.255.1.21` (Border-1) -> `10.255.1.11` (Leaf-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `N/A na wejściu` / `10010` na wyjściu Leaf-1 | **L3VNI:** `50001` | **Pierwszy lookup routingu:** `FIB VRF_CORP na Border-1 dopasowuje Type-2 10.10.10.11/32 (lub Type-5 10.10.10.0/24 od Leaf-1) -> 10.255.1.11, L3VNI 50001, RMAC 0000.1111.0011` | **Drugi lookup routingu:** `Leaf-1 dekapsuluje VNI 50001 -> sprawdza RMAC 0000.1111.0011 -> FIB VRF_CORP wysyła 10.10.10.11 przez Vlan10 Eth1/1` | **Transformacje wewnętrznych MAC:** `{External_RTR -> Border-1_SubIF}` -> w sieci `{Border-1 RMAC 0000.1111.0021 -> Leaf-1 RMAC 0000.1111.0011}` -> na wyjściu `{0000.2222.3333 -> 0050.5600.0011}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.21 -> 10.255.1.11)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Interfejs wyjściowy:** Uplink Border-1 -> Spine -> Leaf-1 `Eth1/1` | **Zależności ścieżki powrotnej:** Border-1 musi eksportować `0.0.0.0/0` lub `203.0.113.0/24` w `VRF_CORP` jako EVPN Type-5 (`advertise l2vpn evpn`) z `L3VNI 50001` i RMAC `0000.1111.0021`.'
        },
        {
          title: 'Packet Walk #14: Dopasowanie vPC Anycast VTEP RMAC (`Host-A1` Leaf-1 -> `Host-VPC2` VLAN 20 na Leaf-3/4)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-VPC2` (`10.10.20.32`, `0050.5600.0032`) | **VTEP źr./doc.:** `10.255.1.11` -> `10.255.1.134` (wspólny vPC Anycast VTEP VIP Leaf-3/4) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Wejście `10010` / Wyjście `10020` | **L3VNI:** `50001` | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje Type-2 10.10.20.32/32 -> 10.255.1.134, L3VNI 50001, wspólny vPC Virtual RMAC 0200.0aff.0134` | **Drugi lookup routingu:** `Peer (Leaf-3 lub Leaf-4), który odebrał przepływ ECMP, dekapsuluje VNI 50001, dopasowuje DMAC 0200.0aff.0134 do wspólnego vPC RMAC i routuje w VRF_CORP -> Vlan20 Po12` | **Transformacje wewnętrznych MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> w sieci `{0000.1111.0011 -> vPC Virtual RMAC 0200.0aff.0134}` -> na wyjściu `{0000.2222.3333 -> 0050.5600.0032}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.134)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/49` -> Spine -> Leaf-3 (lub Leaf-4) `Po12` (`vPC 12`) | **Zależności ścieżki powrotnej:** Leaf-3 i Leaf-4 muszą programować identyczny wirtualny RMAC (`0200.0aff.0134`) i ogłaszać `10.255.1.134` z tym samym RMAC w BGP.'
        },
        {
          title: 'Packet Walk #15: Przepisanie ECMP na Spine w underlay (`Leaf-1` -> `Spine-2` -> `Leaf-2` krok po kroku)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` (ruch) -> Spine-2 `Eth1/1` (skok underlay) | **VLAN wejściowy:** `VLAN 10` (Leaf-1) / Routowany `Eth1/1` (Spine-2) | **Źródło/Cel:** `Host-A1` (`10.10.10.11`) -> `Host-A5` (`10.10.20.22`) | **VTEP źr./doc.:** `10.255.1.11` -> `10.255.1.12` (Spine-2 NIE jest VTEP) | **Tenant VRF:** `VRF_CORP` na Leafach / `default` VRF na Spine-2 | **L2VNI:** `10010` / `10020` | **L3VNI:** `50001` (przezroczysty payload dla Spine-2) | **Pierwszy lookup routingu:** `Leaf-1 routuje w VRF_CORP do 10.255.1.12 (L3VNI 50001), a underlay ECMP haszuje 5-tuple na Spine-2 przez Eth1/50` | **Drugi lookup routingu:** `Spine-2 robi zwykły lookup IPv4 w default VRF dla 10.255.1.12/32 -> przepisuje TYLKO zewnętrzne Eth MAC (SMAC=Spine-2_Eth1/2, DMAC=Leaf-2_Eth1/50, Outer TTL 64->63); Leaf-2 wykonuje końcowy lookup VRF_CORP` | **Transformacje wewnętrznych MAC:** `Wewnętrzne {Leaf-1 RMAC -> Leaf-2 RMAC} pozostaje w 100% niezmienne przez Spine-2; zmieniają się tylko zewnętrzne MAC łączy P2P` | **Zewnętrzne nagłówki VXLAN:** `Skok 1: Outer Eth (Leaf-1 -> Spine-2), Outer IP (10.255.1.11 -> 10.255.1.12, TTL 64)` -> `Skok 2: Outer Eth (Spine-2 -> Leaf-2), Outer IP (10.255.1.11 -> 10.255.1.12, TTL 63)`, `UDP Dst=4789`, `VXLAN (VNI=50001)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/50` -> Spine-2 `Eth1/2` -> Leaf-2 `Eth1/50` -> `Eth1/2` | **Zależności ścieżki powrotnej:** Underlay MTU >= 1550 (zalecane 9216) na wszystkich łączach Leaf-Spine, ścieżki ECMP w underlay do obu VTEP i symetryczne haszowanie.'
        },
          'Warunek wstępny, ryzyko i wycofanie (rollback): zweryfikuj import/eksport RT dla L3VNI oraz osiągalność VTEP /32 przed przełączeniem ruchu; w razie awarii przywróć checkpoint VRF/NVE.'
        ],
      cliTitles: [
        'Inspekcja vPC Virtual RMAC, wielonajemczych L3VNI (50001/50002) i tras Border Type-5 (Simulated evidence)',
        'Śledzenie ścieżki Spine Underlay ECMP i wyboru zewnętrznego nagłówka VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` na Leaf-3/4 podaje lokalny i wspólny wirtualny RMAC vPC (`0200.0aff.0134`), `show ip route 10.10.10.11 vrf VRF_CORP` i `vrf VRF_PCI` rozwiązują do odrębnych VNI (`50001` vs `50002`), a `show ip route 10.255.1.12` pokazuje dwie ścieżki ECMP przez Spine.',
      comparisonTable: {
        title: 'Macierz porównawcza ścieżek między-Leafowych Packet Walks #10–#15',
        headers: ['Walk ID', 'Scenariusz', 'VNI w sieci', 'Wewnętrzny DMAC w sieci', 'Zewnętrzny Src -> Dst VTEP'],
        rows: [
          ['Packet Walk #10', 'Między-Leafowy Symmetric IRB', '`50001` (L3VNI)', 'Leaf-2 RMAC (`0000.1111.0012`)', '`10.255.1.11 -> 10.255.1.12`'],
          ['Packet Walk #11', 'Między-Leafowy Asymmetric IRB', '`10020` (L2VNI)', '`Host-A5` (`0050.5600.0022`)', '`10.255.1.11 -> 10.255.1.12`'],
          ['Packet Walk #12', 'Wielonajemczy `VRF_PCI`', '`50002` (L3VNI)', 'Leaf-2 RMAC (`0000.1111.0012`)', '`10.255.1.11 -> 10.255.1.12`'],
          ['Packet Walk #13', 'Powrót Border Type-5', '`50001` (L3VNI)', 'Leaf-1 RMAC (`0000.1111.0011`)', '`10.255.1.21 -> 10.255.1.11`'],
          ['Packet Walk #14', 'vPC Anycast VTEP RMAC', '`50001` (L3VNI)', 'vPC Virtual RMAC (`0200.0aff.0134`)', '`10.255.1.11 -> 10.255.1.134`'],
          ['Packet Walk #15', 'Przepisanie Spine ECMP', '`50001` (nieprzezroczysty)', 'Leaf-2 RMAC (nietknięty)', 'Przepisanie zewnętrznych MAC na każdym Spine']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W `Packet Walk #14` ruch Symmetric IRB z Leaf-1 do `Host-VPC2` działa w 50% prób i ginie w 50%',
          causes: [
            'Leaf-3 i Leaf-4 nie wygenerowały identycznego vPC Virtual RMAC (lub utraciły synchronizację Peer-Link/Keepalive), nadal ogłaszając `10.255.1.134/32` w underlay.',
            'Jednemu peerowi vPC brakuje `member vni 50001 associate-vrf` lub `ip forward` na `Vlan3001`.'
          ],
          resolution: [
            'Sprawdź `show nve peers` na Leaf-1 oraz `show nve interface nve1 detail` na Leaf-3 i Leaf-4 pod kątem identycznego wspólnego vPC RMAC (`0200.0aff.0134`).',
            'Zweryfikuj `show nve vni 50001` i `show interface Vlan3001` na obu peerach vPC.'
          ]
        },
        {
          symptom: 'W `Packet Walk #15` duże pakiety TCP giną przez Spine-2, podczas gdy krótkie pingi ICMP przechodzą',
          causes: [
            'Routowany interfejs underlay między Spine-2 a Leaf-2 pozostał z domyślnym `mtu 1500` zamiast jumbo (`9216`), odrzucając pakiety VXLAN 1550+ B z DF=1.',
            'Tylko jedna ścieżka ECMP ma zbyt niski MTU, powodując 50% strat zależnych od hasza.'
          ],
          resolution: [
            'Sprawdź `show interface Eth1/50 | include MTU` na WSZYSTKICH łączach Leaf-Spine i ustaw `mtu 9216`.',
            'Przetestuj ścieżkę jumbo underlay poleceniem `ping 10.255.1.12 source 10.255.1.11 packet-size 1600 df-bit`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja ścieżek między-Leafowych #10–#15 w środowisku wielonajemczym i vPC',
        objectives: [
          'Porównać nagłówki VNI i RMAC w sieci dla `#10` (Symmetric), `#11` (Asymmetric) oraz `#12` (`VRF_PCI`)',
          'Zweryfikować wspólny vPC RMAC (`#14`) oraz rozkład ruchu Spine ECMP (`#15`)'
        ],
        steps: [
          'Uruchom równoległy ruch w `VRF_CORP` (`#10`) i `VRF_PCI` (`#12`) dla nakładających się `10.10.10.11 -> 10.10.20.22` i potwierdź oddzielny przyrost liczników `50001` oraz `50002`.',
          'Prześledź `Host-A1 -> Host-VPC2` (`#14`) i zweryfikuj `show nve peers` na Leaf-1 dla `10.255.1.134` oraz wspólnego vPC RMAC.',
          'Sprawdź rozkład Spine ECMP przez `show routing hash` i `ping ... df-bit packet-size 1600`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przełącznik Spine w Packet Walk #15 nie musi wiedzieć nic o VRF najemców, L3VNI `50001` ani adresach MAC hostów?',
          a: 'B1-B2: Przełączniki Spine routują wyłącznie zewnętrzne adresy IP VTEP (`10.255.1.11 -> 10.255.1.12`) w domyślnym VRF underlay. Szczegóły Senior: Dla Spine-1 i Spine-2 pakiet VXLAN jest zwykłym przepływem IPv4/UDP między adresami loopback `/32`; Spine zmienia tylko zewnętrzne adresy MAC łącza i zmniejsza zewnętrzny TTL, nie zaglądając do wnętrza tunelu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak NX-OS zapobiega błędom niezgodności RMAC, gdy ECMP kieruje ruch Symmetric IRB do vPC Anycast VTEP (`10.255.1.134`) w Packet Walk #14?',
          a: 'B1-B2: Oba przełączniki vPC współdzielą identyczny wirtualny Router MAC przypisany do ich wspólnego Anycast VTEP IP. Szczegóły Senior: Gdy `10.255.1.134` działa na Leaf-3 i Leaf-4, NX-OS deterministycznie wylicza i programuje identyczny vPC Virtual RMAC (`0200.0aff.0134`), dzięki czemu oba peery akceptują ramkę bez odrzuceń.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co przestanie działać, jeśli eBGP Spine między Leaf-1 i Border-1 w Packet Walk #13 ustawi `next-hop-self` zamiast zachować next-hop?',
          a: 'B1-B2: Jeśli Spine zmieni EVPN Next-Hop na własny adres, Leaf-1 spróbuje wysyłać ruch VXLAN na Spine zamiast na Border-1. Szczegóły Senior: W eBGP EVPN Spine musi zachowywać Next-Hop (`next-hop-unchanged`) oraz RMAC Extended Community; w przeciwnym razie Leaf-1 enkapsuluje `L3VNI 50001` na loopback Spine bez `nve1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w Packet Walk #12 `VRF_CORP` i `VRF_PCI` mogą używać `10.10.10.11 -> 10.10.20.22` między tymi samymi VTEP Leaf-1 i Leaf-2 (`10.255.1.11 -> 10.255.1.12`) bez pomieszania pakietów?',
          a: 'B1-B2: Każdy VRF używa własnego unikalnego L3VNI (`50001` vs `50002`) w nagłówku VXLAN, więc odbierający Leaf kieruje pakiety do odrębnych sprzętowych tablic VRF. Szczegóły Senior: Mimo identycznych zewnętrznych IP VTEP i wewnętrznych RMAC, `VRF_CORP` wpisuje `VNI 50001`, a `VRF_PCI` wpisuje `VNI 50002`, rozdzielając dekapsulację na `Vlan3001` lub `Vlan3002`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 11. evpn5d2b-irb-walks-external-shared (Packet Walks #16 - #20)
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-walks-external-shared',
    {
      title: 'Анотовані маршрути пакетів (#16–#20): Border VRF-Lite FW, Type-5, Shared DNS, Glean і NGFW Hairpin',
      designBrief:
        'Простежте Packet Walks #16–#20 на периметрі та спільних сервісах фабрики: VRF-A до Border VRF-Lite eBGP FW, повернення через Type-5, міжтенантний DNS leak, ARP gleaning мовчазного хоста через Symmetric IRB та NGFW hairpin.',
      overview:
        'Корпоративні фабрики EVPN рідко обмежуються лише трафіком усередині одного орендаря. Пакети виходять через **Border Leaf** і **VRF-Lite eBGP** на периметрові фаєрволи (`#16`, `#17`), звертаються до **спільних сервісів** (`VRF_SHARED`, `#18`), пробуджують **мовчазних хостів** без `/32` Type-2 (`#19`) та роблять **hairpin** між зонами безпеки через зовнішній **NGFW** (`#20`). **Packet Walks #16–#20** фіксують кожен перезапис заголовків і залежність зворотного шляху.',
      keyConcepts: [
        {
          term: 'Як Border Leaf поєднує VXLAN EVPN із VRF-Lite eBGP (`#16`, `#17`)',
          detail: 'Більшість NGFW не підтримують VXLAN EVPN напряму. **Border-1** термінує `L3VNI 50001` (`VRF_CORP`) з боку фабрики та піриться через **802.1Q VRF-Lite сабінтерфейси** (`Eth1/10.100`) із `NGFW-1` по eBGP, оголошуючи `0.0.0.0/0` чи `203.0.113.0/24` як **EVPN Type-5**.'
        },
        {
          term: 'Спільні сервіси між VRF через перехресний імпорт L3VNI (`#18`)',
          detail: 'Коли `VRF_CORP` імпортує `RT 65100:50099` із `VRF_SHARED`, Leaf-1 інсталює `10.99.99.53/32` (`Shared-DNS`) у FIB `VRF_CORP` із вихідною інкапсуляцією в **`L3VNI 50099`**, щоб Leaf-2 декапсулював прямо в `VRF_SHARED`.'
        },
        {
          term: 'Пробудження мовчазного хоста через Symmetric IRB (`#19`)',
          detail: 'Якщо `Silent-A6` (`10.10.20.99`) на Leaf-2 ще не має Type-2 `/32`, Leaf-1 знаходить **Type-5 `/24`** (`10.10.20.0/24` через `L3VNI 50001`), шле пакет на Leaf-2, і локальна glean-суміжність `Vlan20` на Leaf-2 запускає ARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #16: VRF-A -> Border VRF-Lite eBGP FW (`Host-A1` `10.10.10.11` -> `203.0.113.50` через `NGFW-1`)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Зовнішній сервер (`203.0.113.50`, через `NGFW-1` `198.51.100.2`) | **Джерело/Призначення VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.21` (Border-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Вхід `10010` (`N/A` на виході Border) | **L3VNI:** `50001` | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить Type-5 0.0.0.0/0 (або 203.0.113.0/24) -> 10.255.1.21, L3VNI 50001, RMAC 0000.1111.0021 (TTL - 1)` | **Другий пошук маршрутизації:** `Border-1 декапсулює VNI 50001 -> перевіряє RMAC 0000.1111.0021 -> FIB VRF_CORP видає в eBGP next-hop 198.51.100.2 на Eth1/10.100 (TTL - 1)` | **Перетворення внутрішніх MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> у дроті `{0000.1111.0011 -> 0000.1111.0021}` -> VRF-Lite вихід `{Border-1_Eth1/10.100_MAC -> NGFW-1_MAC}` (тег 802.1Q `100`) | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.21)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/49` -> Spine -> Border-1 `Eth1/10.100` (dot1q `100`) -> `NGFW-1` | **Залежності зворотного шляху:** Border-1 мусить оголошувати `10.10.10.0/24` по eBGP у `VRF_CORP` на `NGFW-1`, щоб відповідь повернулася в `Eth1/10.100`.'
        },
        {
          title: 'Packet Walk #17: Повернення від FW через Border Type-5 (`203.0.113.50` -> `NGFW-1` -> Border-1 -> `Host-A1`)',
          detail: '**Вхідний інтерфейс:** Border-1 `Eth1/10.100` (`VRF_CORP` VRF-Lite) | **Вхідний VLAN:** `802.1Q 100` | **Джерело/Призначення:** Зовнішній (`203.0.113.50`) через `NGFW-1` (`198.51.100.2`) -> `Host-A1` (`10.10.10.11`, `0050.5600.0011`) | **Джерело/Призначення VTEP:** `10.255.1.21` (Border-1) -> `10.255.1.11` (Leaf-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `N/A` на Border / `10010` на виході Leaf-1 | **L3VNI:** `50001` | **Перший пошук маршрутизації:** `FIB VRF_CORP на Border-1 знаходить Type-2 10.10.10.11/32 (або Type-5 10.10.10.0/24 від Leaf-1) -> 10.255.1.11, L3VNI 50001, RMAC 0000.1111.0011 (TTL - 1)` | **Другий пошук маршрутизації:** `Leaf-1 декапсулює VNI 50001 -> перевіряє RMAC 0000.1111.0011 -> FIB VRF_CORP знаходить 10.10.10.11 -> ARP Vlan10 0050.5600.0011 на Eth1/1 (TTL - 1)` | **Перетворення внутрішніх MAC:** `{NGFW-1_MAC -> Border-1_Eth1/10.100_MAC}` -> у дроті `{0000.1111.0021 -> 0000.1111.0011}` -> на виході `{0000.2222.3333 -> 0050.5600.0011}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.21 -> 10.255.1.11)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Вихідний інтерфейс:** Аплинк Border-1 -> Spine -> Leaf-1 `Eth1/1` (access VLAN 10) | **Залежності зворотного шляху:** Leaf-1 мусить експортувати `10.10.10.0/24` (`advertise l2vpn evpn` + `redistribute direct`) до Border-1, а подвійні Border Leaf мусять зберігати симетрію сесій `NGFW-1`.'
        },
        {
          title: 'Packet Walk #18: Міжтенантний DNS-витік спільних сервісів (`Host-A1` `VRF_CORP` -> `Shared-DNS` `10.99.99.53` у `VRF_SHARED`)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` (`VRF_CORP`) | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Shared-DNS` (`10.99.99.53`, `0050.5600.9953` на Leaf-2) | **Джерело/Призначення VTEP:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** Вхід `VRF_CORP` -> Вихід `VRF_SHARED` (route-leaked) | **L2VNI:** Вхід `10010` / Вихід `10099` | **L3VNI:** `50099` (у прямому напрямку несеться L3VNI цільового VRF!) | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 знаходить імпортований маршрут 10.99.99.53/32 (через RT 65100:50099) -> 10.255.1.12, L3VNI 50099, RMAC 0000.1111.0012 (TTL - 1)` | **Другий пошук маршрутизації:** `Leaf-2 декапсулює VNI 50099 -> Vlan3099 (VRF_SHARED) -> FIB VRF_SHARED знаходить 10.99.99.53 -> Vlan99 Eth1/8 (TTL - 1)` | **Перетворення внутрішніх MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> у дроті `{0000.1111.0011 -> 0000.1111.0012}` -> на виході `{0000.2222.3333 -> 0050.5600.9953}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50099)` | **Вихідний інтерфейс:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/8` (`VLAN 99`) | **Залежності зворотного шляху:** `VRF_SHARED` на Leaf-2 ПОВИНЕН імпортувати `10.10.10.0/24` (через `RT 65100:50001` з фільтром `import map`), щоб DNS-відповідь повернулася назад у **`L3VNI 50001`** (`VRF_CORP`).'
        },
        {
          title: 'Packet Walk #19: ARP Gleaning мовчазного хоста через Symmetric IRB (`Host-A1` Leaf-1 -> `Silent-A6` `10.10.20.99` на Leaf-2)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` | **Вхідний VLAN:** `VLAN 10` | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`) -> `Silent-A6` (`10.10.20.99`, ще немає ARP/MAC/Type-2) | **Джерело/Призначення VTEP:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Вхід `10010` / Вихід `10020` | **L3VNI:** `50001` | **Перший пошук маршрутизації:** `FIB VRF_CORP на Leaf-1 не має /32 Type-2 для 10.10.20.99, тому LPM знаходить Type-5 10.10.20.0/24 від Leaf-2 -> 10.255.1.12, L3VNI 50001, RMAC 0000.1111.0012 (TTL - 1)` | **Другий пошук маршрутизації:** `Leaf-2 декапсулює VNI 50001 -> FIB VRF_CORP потрапляє на локальний Glean 10.10.20.0/24 на Vlan20 -> punt на CPU Leaf-2 -> ARP Request для 10.10.20.99 у Vlan20` | **Перетворення внутрішніх MAC:** У дроті `{0000.1111.0011 -> 0000.1111.0012}`; ARP Request Leaf-2 `{0000.2222.3333 -> ffff.ffff.ffff}`; після відповіді `Silent-A6` Leaf-2 експортує Type-2 `/32` (`0050.5600.0099`), і далі пакети йдуть з `{0000.2222.3333 -> 0050.5600.0099}` | **Зовнішні заголовки VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Вихідний інтерфейс:** Leaf-2 `Eth1/4` (access VLAN 20) | **Залежності зворотного шляху:** Leaf-2 ПОВИНЕН оголошувати `10.10.20.0/24` як **EVPN Type-5** (`redistribute direct` + `advertise l2vpn evpn` у `VRF_CORP`), інакше Leaf-1 одразу відкине пакети до тихого хоста.'
        },
        {
          title: 'Packet Walk #20: Hairpin через NGFW (`Host-A1` VLAN 10 `VRF_WEB` -> `NGFW-1` -> `Host-A5` VLAN 20 `VRF_APP`)',
          detail: '**Вхідний інтерфейс:** Leaf-1 `Eth1/1` (`VRF_WEB`) -> Border-1 `Eth1/10.100` -> `NGFW-1` -> Border-1 `Eth1/10.200` (`VRF_APP`) -> Leaf-2 `Eth1/2` | **Вхідний VLAN:** `VLAN 10` (`VRF_WEB`) -> VRF-Lite `100`/`200` -> `VLAN 20` (`VRF_APP`) | **Джерело/Призначення:** `Host-A1` (`10.10.10.11`) -> `Host-A5` (`10.10.20.22`) | **Джерело/Призначення VTEP:** Крок 1: `10.255.1.11 -> 10.255.1.21` (`L3VNI 50001`); Крок 2: `10.255.1.21 -> 10.255.1.12` (`L3VNI 50003`) | **Tenant VRF:** `VRF_WEB` (`50001`) -> інспекція зон `NGFW-1` -> `VRF_APP` (`50003`) | **L2VNI:** `10010` (вхід) / `10020` (вихід) | **L3VNI:** Крок 1: `50001` (`VRF_WEB`) | Крок 2: `50003` (`VRF_APP`) | **Перший пошук маршрутизації:** `Крок 1: Leaf-1 VRF_WEB знаходить Type-5 маршрут Border-1 -> L3VNI 50001 до Border-1 -> Border-1 видає через Eth1/10.100 до NGFW-1` | **Другий пошук маршрутизації:** `Крок 2: NGFW-1 перевіряє політику, маршрутизує в Eth1/10.200 у Border-1 VRF_APP -> Border-1 знаходить 10.10.20.22/32 -> L3VNI 50003 до Leaf-2 -> Leaf-2 видає в Vlan20` | **Перетворення внутрішніх MAC:** `Крок 1: {Host-A1 -> DAG} -> {Leaf-1 RMAC -> Border-1 RMAC} -> {Border-1 -> NGFW-1}`; `Крок 2: {NGFW-1 -> Border-1} -> {Border-1 RMAC -> Leaf-2 RMAC} -> {DAG -> Host-A5}` | **Зовнішні заголовки VXLAN:** `Крок 1: (10.255.1.11 -> 10.255.1.21, VNI=50001)`; `Крок 2: (10.255.1.21 -> 10.255.1.12, VNI=50003)` | **Вихідний інтерфейс:** Leaf-2 `Eth1/2` (`VLAN 20`) | **Залежності зворотного шляху:** Жодного прямого витоку RT між `VRF_WEB` і `VRF_APP`; обидва VRF вчать лише зведені Type-5 від `NGFW-1` через Border-1, змушуючи зворотний трафік симетрично проходити `50003 -> NGFW-1 -> 50001`.'
        },
          'Передумова та ризик: підтвердіть наявність зворотних маршрутів Type-5 на Border Leaf і коректну станність міжмережевого екрана перед запуском зовнішніх чи спільних сервісів.'
        ],
      cliTitles: [
        'Конфігурація Border-1 VRF-Lite eBGP + експорт Type-5 та Type-5 підмереж на Leaf-2 (Simulated evidence)',
        'Перевірка експорту Type-5, L3VNI route-leaking та ARP Glean для мовчазних хостів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.99.99.53 vrf VRF_CORP detail` показує `segid: 50099` (цільовий L3VNI `VRF_SHARED`), `show bgp l2vpn evpn route-type 5` виводить і `0.0.0.0/0` від Border-1 (`50001`), і `10.10.20.0/24` від Leaf-2 (`50001`), а пінг тихого `10.10.20.99` запускає ARP glean на Leaf-2 з появою Type-2 `/32`.',
      comparisonTable: {
        title: 'Зведення периметрових, спільних і glean-маршрутів Packet Walks #16–#20',
        headers: ['Walk ID', 'Сценарій потоку', 'L3VNI у дроті', 'Ключовий тип маршруту EVPN', 'Критична зворотна залежність'],
        rows: [
          ['Packet Walk #16', 'VRF-A -> Border VRF-Lite FW', '`50001`', 'Border Type-5 (`0.0.0.0/0`)', 'Border оголошує `10.10.10.0/24` до `NGFW-1`'],
          ['Packet Walk #17', 'Повернення з FW через Border Type-5', '`50001`', 'Leaf Type-2 `/32` або Type-5 `/24`', 'На Leaf увімкнено `redistribute direct` + `advertise l2vpn evpn`'],
          ['Packet Walk #18', 'DNS-витік спільних сервісів', 'Туди `50099` / Назад `50001`', 'Імпортовані через RT Type-2/Type-5', 'Двосторонній фільтрований RT-імпорт на `VRF_SHARED`'],
          ['Packet Walk #19', 'Віддалений Glean тихого хоста', '`50001`', 'Leaf-2 Type-5 `/24` -> Type-2 `/32`', 'Connected `/24` мусить експортуватись як Type-5'],
          ['Packet Walk #20', 'Мультиврфний Hairpin через NGFW', 'Крок1 `50001` / Крок2 `50003`', 'Окремі Type-5 для кожного VRF', 'Нуль прямого витоку між `VRF_WEB` та `VRF_APP`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У `Packet Walk #19` тихий хост `10.10.20.99` на Leaf-2 недосяжний із Leaf-1, доки його не пропінгувати локально з Leaf-2',
          causes: [
            'На Leaf-2 не налаштовано `redistribute direct` + `advertise l2vpn evpn` у `router bgp -> vrf VRF_CORP`, тож є лише `/32` Type-2 без `/24` Type-5.',
            'Вихідний `route-map` заблокував експорт `/24` підмережі у Type-5.'
          ],
          resolution: [
            'Додайте `redistribute direct route-map RM_DIRECT_TO_EVPN` та `advertise l2vpn evpn` у `router bgp -> vrf VRF_CORP` на кожному Leaf.',
            'Перевірте `show bgp l2vpn evpn route-type 5` на Leaf-1 щодо `10.10.20.0/24` за `10.255.1.12` з `L3VNI 50001`.'
          ]
        },
        {
          symptom: 'У `Packet Walk #18` DNS-запити від `Host-A1` доходять до `Shared-DNS` (`10.99.99.53`), але відповіді не повертаються',
          causes: [
            'Імпортовано `RT 65100:50099` у `VRF_CORP`, але забуто зворотний імпорт (`RT 65100:50001` з префікс-фільтром) у `VRF_SHARED`.',
            'І `VRF_CORP`, і `VRF_PCI` перекриваються на `10.10.10.0/24` і обидва потрапили в `VRF_SHARED`.'
          ],
          resolution: [
            'Перевірте `show ip route 10.10.10.11 vrf VRF_SHARED` (`segid: 50001` до `10.255.1.11`).',
            'Ніколи не зливайте перекривні RFC 1918 підмережі напряму в `VRF_SHARED`; використовуйте NAT.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання Walks #16–#20 (Border Type-5, Shared DNS, Glean і NGFW Hairpin)',
        objectives: [
          'Довести обовʼязковість експорту Type-5 `/24` (`redistribute direct`) для досяжності тихих хостів (`#19`)',
          'Простежити асиметричне використання L3VNI (`50099` туди / `50001` назад) при route-leaking (`#18`)'
        ],
        steps: [
          'Вимкніть `redistribute direct` на Leaf-2 `VRF_CORP`, очистьте ARP для `10.10.20.99` і переконайтесь у недосяжності з Leaf-1; поверніть `redistribute direct` і зафіксуйте спрацювання remote glean.',
          'Налаштуйте `VRF_SHARED` (`L3VNI 50099`) із фільтрованим імпортом RT до `VRF_CORP` (`L3VNI 50001`) та перевірте `segid: 50099` у `show ip route vrf VRF_CORP detail`.',
          'Перевірте VRF-Lite eBGP на Border-1 (`#16`/`#17`) і розповсюдження `0.0.0.0/0` у `show bgp l2vpn evpn route-type 5`.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо Symmetric IRB потрібні маршрути EVPN Type-5 `/24` (`redistribute direct`), коли вже існують хостові `/32` Type-2?',
          a: 'B1-B2: Без `/24` Type-5 трафік до мовчазного хоста, який ще не посилав ARP, відкидається на вхідному Leaf, навіть не дійшовши до вихідного. Деталі Senior: У Packet Walk #19 `Silent-A6` (`10.10.20.99`) не має Type-2 `/32`; оголошення `10.10.20.0/24` як Type-5 дозволяє Leaf-1 інкапсулювати пакет у `L3VNI 50001` до Leaf-2, де glean на `Vlan20` пробуджує хост через ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'У Packet Walk #18 (спільні сервіси з `VRF_CORP` у `VRF_SHARED`) який L3VNI записується у заголовок VXLAN у прямому та зворотному напрямках?',
          a: 'B1-B2: Прямі пакети несуть L3VNI призначення `VRF_SHARED` (`50099`), а зворотні — L3VNI `VRF_CORP` (`50001`). Деталі Senior: За EVPN route-leaking експортований маршрут завжди несе **L3VNI початкового VRF** (`50099` для `10.99.99.53`), тож Leaf-1 інкапсулює у `50099`, а Leaf-2 повертає відповідь у `50001`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Навіщо команди безпеки створюють два окремі VRF (`VRF_WEB` `50001` і `VRF_APP` `50003`) для NGFW hairpinning (Packet Walk #20) замість одного спільного VRF?',
          a: 'B1-B2: Якщо обидва VLAN перебувають в одному VRF, кожен Leaf маршрутизує між ними апаратно напряму в обхід фаєрвола. Деталі Senior: Distributed Anycast Gateway скорочує шлях усередині VRF на вході; розділення зон у різні VRF без прямого RT leaking змушує обидві зони направляти міжзонний трафік на Type-5 маршрути `NGFW-1` через Border-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться у Packet Walk #16/#17, якщо два Border Leaf (`Border-1` і `Border-2`) оголосять рівнозначні Type-5 `0.0.0.0/0` на некластеризовану пару NGFW?',
          a: 'B1-B2: Зворотний трафік може повернутися через інший Border Leaf чи фаєрвол, ніж вихідний, спричинивши скидання stateful-сесій. Деталі Senior: Leaf-комутатори балансують вихідний трафік ECMP 50/50 між `Border-1` і `Border-2`; без кластеризації станів, vPC Border-привʼязки або пріоритизації `Local-Pref` фаєрвол відкине асиметричні TCP-пакети.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Ścieżki pakietów (#16–#20): Border VRF-Lite FW, Type-5, Shared DNS, Glean i NGFW Hairpin',
      designBrief:
        'Prześledź Packet Walks #16–#20 na styku zewnętrznym i usługach współdzielonych: VRF-A do Border VRF-Lite eBGP FW, powrót przez Type-5, między-najemczy wyciek DNS, ARP gleaning cichego hosta przez Symmetric IRB oraz NGFW hairpin.',
      overview:
        'Produkcyjne fabryki EVPN rzadko zamykają cały ruch wewnątrz jednego najemcy. Pakiety wychodzą przez **Border Leafy** i **VRF-Lite eBGP** do zapór brzegowych (`#16`, `#17`), sięgają po **usługi współdzielone** (`VRF_SHARED`, `#18`), budzą **ciche hosty** bez wpisu `/32` Type-2 (`#19`) oraz realizują **hairpin** między strefami bezpieczeństwa przez zewnętrzny **NGFW** (`#20`). **Packet Walks #16–#20** mapują każde przepisanie nagłówka i warunek ścieżki powrotnej.',
      keyConcepts: [
        {
          term: 'Jak Border Leaf łączy VXLAN EVPN z VRF-Lite eBGP (`#16`, `#17`)',
          detail: 'Większość NGFW nie obsługuje natywnie VXLAN EVPN. **Border-1** terminuje `L3VNI 50001` (`VRF_CORP`) od strony fabryki i zestawia sesje eBGP po **podinterfejsach 802.1Q VRF-Lite** (`Eth1/10.100`) z `NGFW-1`, rozgłaszając `0.0.0.0/0` lub `203.0.113.0/24` jako **EVPN Type-5**.'
        },
        {
          term: 'Usługi współdzielone między VRF przez krzyżowy import L3VNI (`#18`)',
          detail: 'Gdy `VRF_CORP` importuje `RT 65100:50099` z `VRF_SHARED`, Leaf-1 instaluje `10.99.99.53/32` (`Shared-DNS`) w FIB `VRF_CORP` z wyjściową enkapsulacją w **`L3VNI 50099`**, dzięki czemu Leaf-2 dekapsuluje prosto do `VRF_SHARED`.'
        },
        {
          term: 'Budzenie cichego hosta przez Symmetric IRB (`#19`)',
          detail: 'Jeśli `Silent-A6` (`10.10.20.99`) na Leaf-2 nie ma jeszcze Type-2 `/32`, Leaf-1 dopasowuje **Type-5 `/24`** (`10.10.20.0/24` przez `L3VNI 50001`), wysyła pakiet na Leaf-2, a lokalne sąsiedztwo glean `Vlan20` na Leaf-2 wywołuje ARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Packet Walk #16: VRF-A -> Border VRF-Lite eBGP FW (`Host-A1` `10.10.10.11` -> `203.0.113.50` przez `NGFW-1`)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Zewnętrzny serwer (`203.0.113.50`, przez `NGFW-1` `198.51.100.2`) | **VTEP źr./doc.:** `10.255.1.11` (Leaf-1) -> `10.255.1.21` (Border-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Wejście `10010` (`N/A` na wyjściu Border) | **L3VNI:** `50001` | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje Type-5 0.0.0.0/0 (lub 203.0.113.0/24) -> 10.255.1.21, L3VNI 50001, RMAC 0000.1111.0021 (TTL - 1)` | **Drugi lookup routingu:** `Border-1 dekapsuluje VNI 50001 -> sprawdza RMAC 0000.1111.0021 -> FIB VRF_CORP wysyła na eBGP next-hop 198.51.100.2 na Eth1/10.100 (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> w sieci `{0000.1111.0011 -> 0000.1111.0021}` -> wyjście VRF-Lite `{Border-1_Eth1/10.100_MAC -> NGFW-1_MAC}` (tag 802.1Q `100`) | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.21)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/49` -> Spine -> Border-1 `Eth1/10.100` (dot1q `100`) -> `NGFW-1` | **Zależności ścieżki powrotnej:** Border-1 musi ogłaszać `10.10.10.0/24` przez eBGP w `VRF_CORP` do `NGFW-1`, aby odpowiedź wróciła w `Eth1/10.100`.'
        },
        {
          title: 'Packet Walk #17: Powrót z FW przez Border Type-5 (`203.0.113.50` -> `NGFW-1` -> Border-1 -> `Host-A1`)',
          detail: '**Interfejs wejściowy:** Border-1 `Eth1/10.100` (`VRF_CORP` VRF-Lite) | **VLAN wejściowy:** `802.1Q 100` | **Źródło/Cel:** Zewnętrzny (`203.0.113.50`) przez `NGFW-1` (`198.51.100.2`) -> `Host-A1` (`10.10.10.11`, `0050.5600.0011`) | **VTEP źr./doc.:** `10.255.1.21` (Border-1) -> `10.255.1.11` (Leaf-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `N/A` na Border / `10010` na wyjściu Leaf-1 | **L3VNI:** `50001` | **Pierwszy lookup routingu:** `FIB VRF_CORP na Border-1 dopasowuje Type-2 10.10.10.11/32 (lub Type-5 10.10.10.0/24 z Leaf-1) -> 10.255.1.11, L3VNI 50001, RMAC 0000.1111.0011 (TTL - 1)` | **Drugi lookup routingu:** `Leaf-1 dekapsuluje VNI 50001 -> sprawdza RMAC 0000.1111.0011 -> FIB VRF_CORP rozwiązuje 10.10.10.11 -> ARP Vlan10 0050.5600.0011 na Eth1/1 (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{NGFW-1_MAC -> Border-1_Eth1/10.100_MAC}` -> w sieci `{0000.1111.0021 -> 0000.1111.0011}` -> na wyjściu `{0000.2222.3333 -> 0050.5600.0011}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.21 -> 10.255.1.11)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Interfejs wyjściowy:** Uplink Border-1 -> Spine -> Leaf-1 `Eth1/1` (access VLAN 10) | **Zależności ścieżki powrotnej:** Leaf-1 musi eksportować `10.10.10.0/24` (`advertise l2vpn evpn` + `redistribute direct`) do Border-1, a podwójne Border Leafy muszą zachować symetrię sesji `NGFW-1`.'
        },
        {
          title: 'Packet Walk #18: Między-najemczy wyciek DNS usług współdzielonych (`Host-A1` `VRF_CORP` -> `Shared-DNS` `10.99.99.53` w `VRF_SHARED`)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` (`VRF_CORP`) | **Źródło/Cel:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Shared-DNS` (`10.99.99.53`, `0050.5600.9953` na Leaf-2) | **VTEP źr./doc.:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** Wejście `VRF_CORP` -> Wyjście `VRF_SHARED` (route-leaked) | **L2VNI:** Wejście `10010` / Wyjście `10099` | **L3VNI:** `50099` (w przód leci L3VNI docelowego VRF!) | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 dopasowuje zaimportowaną trasę 10.99.99.53/32 (przez RT 65100:50099) -> 10.255.1.12, L3VNI 50099, RMAC 0000.1111.0012 (TTL - 1)` | **Drugi lookup routingu:** `Leaf-2 dekapsuluje VNI 50099 -> Vlan3099 (VRF_SHARED) -> FIB VRF_SHARED dopasowuje 10.99.99.53 -> Vlan99 Eth1/8 (TTL - 1)` | **Transformacje wewnętrznych MAC:** `{0050.5600.0011 -> 0000.2222.3333}` -> w sieci `{0000.1111.0011 -> 0000.1111.0012}` -> na wyjściu `{0000.2222.3333 -> 0050.5600.9953}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50099)` | **Interfejs wyjściowy:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/8` (`VLAN 99`) | **Zależności ścieżki powrotnej:** `VRF_SHARED` na Leaf-2 MUSI importować `10.10.10.0/24` (przez `RT 65100:50001` z filtrem `import map`), aby odpowiedź DNS wróciła w **`L3VNI 50001`** (`VRF_CORP`).'
        },
        {
          title: 'Packet Walk #19: ARP Gleaning cichego hosta przez Symmetric IRB (`Host-A1` Leaf-1 -> `Silent-A6` `10.10.20.99` na Leaf-2)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` | **VLAN wejściowy:** `VLAN 10` | **Źródło/Cel:** `Host-A1` (`10.10.10.11`) -> `Silent-A6` (`10.10.20.99`, brak ARP/MAC/Type-2) | **VTEP źr./doc.:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Wejście `10010` / Wyjście `10020` | **L3VNI:** `50001` | **Pierwszy lookup routingu:** `FIB VRF_CORP na Leaf-1 nie ma /32 Type-2 dla 10.10.20.99, więc LPM dopasowuje Type-5 10.10.20.0/24 z Leaf-2 -> 10.255.1.12, L3VNI 50001, RMAC 0000.1111.0012 (TTL - 1)` | **Drugi lookup routingu:** `Leaf-2 dekapsuluje VNI 50001 -> FIB VRF_CORP trafia w lokalny Glean 10.10.20.0/24 na Vlan20 -> punt do CPU Leaf-2 -> ARP Request dla 10.10.20.99 w Vlan20` | **Transformacje wewnętrznych MAC:** W sieci `{0000.1111.0011 -> 0000.1111.0012}`; ARP Request Leaf-2 `{0000.2222.3333 -> ffff.ffff.ffff}`; po odpowiedzi `Silent-A6` Leaf-2 eksportuje Type-2 `/32` (`0050.5600.0099`), a kolejne pakiety niosą `{0000.2222.3333 -> 0050.5600.0099}` | **Zewnętrzne nagłówki VXLAN:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Interfejs wyjściowy:** Leaf-2 `Eth1/4` (access VLAN 20) | **Zależności ścieżki powrotnej:** Leaf-2 MUSI ogłaszać `10.10.20.0/24` jako **EVPN Type-5** (`redistribute direct` + `advertise l2vpn evpn` w `VRF_CORP`), inaczej Leaf-1 natychmiast porzuci pakiety do cichego hosta.'
        },
        {
          title: 'Packet Walk #20: Hairpin przez NGFW (`Host-A1` VLAN 10 `VRF_WEB` -> `NGFW-1` -> `Host-A5` VLAN 20 `VRF_APP`)',
          detail: '**Interfejs wejściowy:** Leaf-1 `Eth1/1` (`VRF_WEB`) -> Border-1 `Eth1/10.100` -> `NGFW-1` -> Border-1 `Eth1/10.200` (`VRF_APP`) -> Leaf-2 `Eth1/2` | **VLAN wejściowy:** `VLAN 10` (`VRF_WEB`) -> VRF-Lite `100`/`200` -> `VLAN 20` (`VRF_APP`) | **Źródło/Cel:** `Host-A1` (`10.10.10.11`) -> `Host-A5` (`10.10.20.22`) | **VTEP źr./doc.:** Etap 1: `10.255.1.11 -> 10.255.1.21` (`L3VNI 50001`); Etap 2: `10.255.1.21 -> 10.255.1.12` (`L3VNI 50003`) | **Tenant VRF:** `VRF_WEB` (`50001`) -> inspekcja stref `NGFW-1` -> `VRF_APP` (`50003`) | **L2VNI:** `10010` (wejście) / `10020` (wyjście) | **L3VNI:** Etap 1: `50001` (`VRF_WEB`) | Etap 2: `50003` (`VRF_APP`) | **Pierwszy lookup routingu:** `Etap 1: Leaf-1 VRF_WEB dopasowuje Type-5 z Border-1 -> L3VNI 50001 do Border-1 -> Border-1 kieruje w Eth1/10.100 do NGFW-1` | **Drugi lookup routingu:** `Etap 2: NGFW-1 weryfikuje politykę, routuje w Eth1/10.200 do Border-1 VRF_APP -> Border-1 dopasowuje 10.10.20.22/32 -> L3VNI 50003 do Leaf-2 -> Leaf-2 wysyła w Vlan20` | **Transformacje wewnętrznych MAC:** `Etap 1: {Host-A1 -> DAG} -> {Leaf-1 RMAC -> Border-1 RMAC} -> {Border-1 -> NGFW-1}`; `Etap 2: {NGFW-1 -> Border-1} -> {Border-1 RMAC -> Leaf-2 RMAC} -> {DAG -> Host-A5}` | **Zewnętrzne nagłówki VXLAN:** `Etap 1: (10.255.1.11 -> 10.255.1.21, VNI=50001)`; `Etap 2: (10.255.1.21 -> 10.255.1.12, VNI=50003)` | **Interfejs wyjściowy:** Leaf-2 `Eth1/2` (`VLAN 20`) | **Zależności ścieżki powrotnej:** Brak bezpośredniego wycieku RT między `VRF_WEB` a `VRF_APP`; oba VRF uczą się jedynie sumarycznych Type-5 z `NGFW-1` przez Border-1, wymuszając symetryczny powrót `50003 -> NGFW-1 -> 50001`.'
        },
          'Warunek wstępny i ryzyko: potwierdź obecność tras powrotnych Type-5 na Border Leaf oraz spójność stanu zapory przed skierowaniem ruchu zewnętrznego lub usług współdzielonych.'
        ],
      cliTitles: [
        'Konfiguracja Border-1 VRF-Lite eBGP + eksport Type-5 oraz Type-5 podsieci na Leaf-2 (Simulated evidence)',
        'Weryfikacja eksportu Type-5, L3VNI route-leaking i ARP Glean dla cichych hostów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.99.99.53 vrf VRF_CORP detail` pokazuje `segid: 50099` (docelowy L3VNI `VRF_SHARED`), `show bgp l2vpn evpn route-type 5` zawiera zarówno `0.0.0.0/0` z Border-1 (`50001`), jak i `10.10.20.0/24` z Leaf-2 (`50001`), a ping na cichy `10.10.20.99` uruchamia ARP glean na Leaf-2 oraz wpis Type-2 `/32`.',
      comparisonTable: {
        title: 'Podsumowanie ścieżek brzegowych, współdzielonych i glean Packet Walks #16–#20',
        headers: ['Walk ID', 'Scenariusz przepływu', 'L3VNI w sieci', 'Kluczowy typ trasy EVPN', 'Krytyczna zależność powrotna'],
        rows: [
          ['Packet Walk #16', 'VRF-A -> Border VRF-Lite FW', '`50001`', 'Border Type-5 (`0.0.0.0/0`)', 'Border ogłasza `10.10.10.0/24` do `NGFW-1`'],
          ['Packet Walk #17', 'Powrót z FW przez Border Type-5', '`50001`', 'Leaf Type-2 `/32` lub Type-5 `/24`', 'Włączone `redistribute direct` + `advertise l2vpn evpn` na Leaf'],
          ['Packet Walk #18', 'Wyciek DNS usług współdzielonych', 'Tam `50099` / Powrót `50001`', 'Importowane przez RT Type-2/Type-5', 'Dwukierunkowy filtrowany import RT w `VRF_SHARED`'],
          ['Packet Walk #19', 'Zdalny Glean cichego hosta', '`50001`', 'Leaf-2 Type-5 `/24` -> Type-2 `/32`', 'Connected `/24` musi być eksportowane jako Type-5'],
          ['Packet Walk #20', 'Wielonajemczy Hairpin przez NGFW', 'Etap1 `50001` / Etap2 `50003`', 'Osobne Type-5 na każdy VRF', 'Zero bezpośredniego wycieku między `VRF_WEB` i `VRF_APP`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W `Packet Walk #19` cichy host `10.10.20.99` na Leaf-2 jest całkowicie nieosiągalny z Leaf-1 aż do lokalnego pingu z Leaf-2',
          causes: [
            'Na Leaf-2 brak `redistribute direct` + `advertise l2vpn evpn` w `router bgp -> vrf VRF_CORP`, więc istnieją tylko `/32` Type-2 bez `/24` Type-5.',
            'Wyjściowy `route-map` zablokował eksport podsieci `/24` do Type-5.'
          ],
          resolution: [
            'Skonfiguruj `redistribute direct route-map RM_DIRECT_TO_EVPN` i `advertise l2vpn evpn` w `router bgp -> vrf VRF_CORP` na każdym Leafie.',
            'Zweryfikuj `show bgp l2vpn evpn route-type 5` na Leaf-1 pod kątem `10.10.20.0/24` przez `10.255.1.12` z `L3VNI 50001`.'
          ]
        },
        {
          symptom: 'W `Packet Walk #18` zapytania DNS z `Host-A1` docierają do `Shared-DNS` (`10.99.99.53`), lecz odpowiedzi nie wracają',
          causes: [
            'Zaimportowano `RT 65100:50099` do `VRF_CORP`, ale zapomniano o odwrotnym imporcie (`RT 65100:50001` z filtrem prefiksów) do `VRF_SHARED`.',
            'Zarówno `VRF_CORP`, jak i `VRF_PCI` nakładają się na `10.10.10.0/24` i oba weszły do `VRF_SHARED`.'
          ],
          resolution: [
            'Sprawdź `show ip route 10.10.10.11 vrf VRF_SHARED` (`segid: 50001` do `10.255.1.11`).',
            'Nigdy nie wyciekaj bezpośrednio nakładających się podsieci RFC 1918 do `VRF_SHARED`; zastosuj NAT.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja Walks #16–#20 (Border Type-5, Shared DNS, Glean i NGFW Hairpin)',
        objectives: [
          'Udowodnić konieczność eksportu Type-5 `/24` (`redistribute direct`) dla osiągalności cichych hostów (`#19`)',
          'Prześledzić asymetryczne użycie L3VNI (`50099` tam / `50001` z powrotem) przy route-leaking (`#18`)'
        ],
        steps: [
          'Wyłącz `redistribute direct` na Leaf-2 `VRF_CORP`, wyczyść ARP dla `10.10.20.99` i potwierdź brak osiągalności z Leaf-1; przywróć `redistribute direct` i zaobserwuj zdalny glean.',
          'Skonfiguruj `VRF_SHARED` (`L3VNI 50099`) z filtrowanym importem RT do `VRF_CORP` (`L3VNI 50001`) i sprawdź `segid: 50099` w `show ip route vrf VRF_CORP detail`.',
          'Zweryfikuj VRF-Lite eBGP na Border-1 (`#16`/`#17`) i rozgłaszanie `0.0.0.0/0` w `show bgp l2vpn evpn route-type 5`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Symmetric IRB wciąż potrzebuje tras EVPN Type-5 `/24` (`redistribute direct`), skoro istnieją już trasy hostowe `/32` Type-2?',
          a: 'B1-B2: Bez `/24` Type-5 ruch do cichego hosta, który nigdy nie wysłał ARP, zostanie odrzucony na wejściowym Leafie przed dotarciem do wyjściowego. Szczegóły Senior: W Packet Walk #19 `Silent-A6` (`10.10.20.99`) nie ma Type-2 `/32`; ogłoszenie `10.10.20.0/24` jako Type-5 pozwala Leaf-1 enkapsulować w `L3VNI 50001` do Leaf-2, gdzie glean na `Vlan20` budzi hosta przez ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'W Packet Walk #18 (usługi współdzielone z `VRF_CORP` do `VRF_SHARED`) jaki L3VNI trafia do nagłówka VXLAN w przód i z powrotem?',
          a: 'B1-B2: Pakiety w przód niosą L3VNI docelowego `VRF_SHARED` (`50099`), a powrotne L3VNI `VRF_CORP` (`50001`). Szczegóły Senior: W EVPN route-leaking eksportowana trasa zawsze przenosi **L3VNI źródłowego VRF** (`50099` dla `10.99.99.53`), więc Leaf-1 enkapsuluje w `50099`, a Leaf-2 odsyła odpowiedź w `50001`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego zespoły bezpieczeństwa wydzielają dwa osobne VRF (`VRF_WEB` `50001` i `VRF_APP` `50003`) dla NGFW hairpinning (Packet Walk #20) zamiast jednego VRF?',
          a: 'B1-B2: Gdyby oba VLAN-y były w tym samym VRF, każdy Leaf routowałby między nimi sprzętowo z pominięciem zapory. Szczegóły Senior: Distributed Anycast Gateway skraca ruch wewnątrz VRF już na wejściu; rozdzielenie stref do osobnych VRF bez bezpośredniego wycieku RT wymusza skierowanie ruchu międzystrefowego do tras Type-5 `NGFW-1` przez Border-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie w Packet Walk #16/#17, jeśli dwa Border Leafy (`Border-1` i `Border-2`) ogłoszą równokosztowe Type-5 `0.0.0.0/0` do nieklastrowanej pary NGFW?',
          a: 'B1-B2: Ruch powrotny może trafić do innego Border Leafa lub zapory niż ruch wychodzący, powodując zrywanie sesji stanowych. Szczegóły Senior: Leafy rozłożą ruch wychodzący ECMP 50/50 między `Border-1` i `Border-2`; bez klastra stanowego, podpięcia vPC lub priorytetu `Local-Pref` zapora odrzuci asymetryczne pakiety TCP.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 12. evpn5d2b-irb-shared-services-leaking
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-shared-services-leaking',
    {
      title: 'Спільні сервіси та Route Leaking між орендарями: політики RT Import/Export проти VRF-Lite Hairpin',
      designBrief:
        'Порівняйте витік маршрутів через EVPN Route-Target (`import`/`export` route-maps) із зовнішнім витоком через VRF-Lite/NGFW, враховуючи перекривні IP та асиметричну інкапсуляцію L3VNI.',
      overview:
        'Мультитенантні фабрики регулярно потребують контрольованого доступу ізольованих VRF (`VRF_CORP`, `VRF_DEV`) до спільного **VRF сервісів** (`VRF_SHARED` із DNS, NTP, AD чи моніторингом). Інженери обирають між **двома шаблонами**: (1) **EVPN RT Route-Leaking** напряму в апаратній FIB Leaf через `route-target import/export` та `import route-map` (нуль зайвих хопів, швидкість ASIC через цільовий L3VNI), або (2) **зовнішнім VRF-Lite Leaking** через Border/NGFW (додає stateful-інспекцію та NAT для перекривних IP).',
      keyConcepts: [
        {
          term: 'Гранулярна фільтрація префіксів через `import map` / `export map`',
          detail: 'Ніколи не вмикайте сліпий `route-target both 65100:50099` на всіх орендарях. Використовуйте `import map` у `vrf context VRF_CORP -> address-family ipv4 unicast` із явними prefix-list (`10.99.99.53/32`), не забуваючи дозволити власні маршрути `VRF_CORP`.'
        },
        {
          term: 'Правило локального та віддаленого route-leaking у NX-OS',
          detail: 'Коли `VRF_CORP` і `VRF_SHARED` перебувають на **різних Leaf** (`Host-A1` на Leaf-1 -> `Shared-DNS` на Leaf-2), витік використовує **L3VNI `50099`** через `nve1`. Коли **обидва** VRF є на **одному Leaf**, NX-OS виконує локальний витік у RIB/FIB без VXLAN.'
        },
        {
          term: 'Чому перекривні підмережі ламають прямий RT Leaking',
          detail: 'Якщо і `VRF_CORP`, і `VRF_PCI` мають `10.10.10.0/24` й обидва імпортуються в `VRF_SHARED`, виникає колізія в таблиці `VRF_SHARED`. Перекривні орендарі **мусять** проходити через NAT/NGFW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запобігання транзитному витоку між орендарями',
          detail: 'За правилами BGP VPN/EVPN маршрут, імпортований з `VRF_CORP` у `VRF_SHARED`, автоматично **не** реекспортується в `VRF_DEV` — якщо `VRF_SHARED` не переоголошує його. Додатково захищайтеся суворим `export map`.'
        },
        {
          title: 'Type-2 `/32` проти Type-5 `/24` під час Route Leaking',
          detail: 'У `Packet Walk #18` `import map` із `10.99.99.0/24 le 32` імпортує і Type-5 `/24`, і конкретний Type-2 `/32` (`10.99.99.53/32`) зі штампом `L3VNI 50099` та RMAC Leaf-2. Без `le 32` `/32`-маршрути Type-2 не пройдуть.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Застосування `import map` без дозволу власного RT (`65100:50001`) миттєво відкидає ВСІ віддалені маршрути самого `VRF_CORP`, оскільки в NX-OS `import map` фільтрує увесь вхідний потік VRF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед застосуванням `import map` перевірте збіги префіксів у `show bgp l2vpn evpn` та зніміть `checkpoint pre-route-leak`, щоб у разі зникнення маршрутів повернутися через `rollback running-config checkpoint pre-route-leak`.'
        },
          'Передумова та ризик: застосовуйте сувору фільтрацію prefix-list/route-map до імпортованих RT спільних сервісів; надто широкий імпорт створює несанкціоновану зв’язність між тенантами.'
        ],
      cliTitles: [
        'Фільтрований EVPN Route Leaking між VRF_CORP і VRF_SHARED у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка витоку префіксів EVPN, цільових L3VNI та лічильників prefix-list (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf VRF_CORP 10.99.99.53 detail` показує ТІЛЬКИ `10.99.99.53/32` із `VRF_SHARED` (`segid: 50099`), інші підмережі заблоковано `RM_IMP_SHARED`, а `VRF_SHARED` бачить `10.10.10.0/24` через `segid: 50001`.',
      comparisonTable: {
        title: 'Дизайн спільних сервісів: EVPN RT Route-Leaking проти Border VRF-Lite NGFW',
        headers: ['Критерій', 'EVPN Control-Plane RT Leaking', 'Border VRF-Lite / NGFW Leaking'],
        rows: [
          ['Шлях Data Plane', 'Прямий найкоротший Leaf-to-Leaf (`L3VNI`)', 'Петля через Border Leaf + зовнішній NGFW'],
          ['Швидкість і затримка', 'Лінійна швидкість Cloud Scale ASIC', 'Обмежено продуктивністю NGFW та зайвими хопами'],
          ['Stateful L4–L7 політики', 'Лише stateless L3/L4 ACL', 'Повна інспекція App-ID, IPS, TLS, NAT'],
          ['Перекривні IP орендарів', 'Не підтримується (колізія RIB у `VRF_SHARED`)', 'Підтримується через Source/Destination NAT на NGFW'],
          ['Операційна складність', 'Акуратна гігієна `import map` / RT на VRF', 'Транзитні VLAN VRF-Lite та сесії eBGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після додавання `import map RM_IMP_SHARED` у `VRF_CORP` припинили імпортуватися навіть власні віддалені підмережі `VRF_CORP`',
          causes: [
            '`import map` у NX-OS фільтрує ВСІ імпортовані EVPN-маршрути (і власні `65100:50001`, і спільні `65100:50099`), а не лише маршрути витоку.',
            'Неявний `deny` наприкінці `RM_IMP_SHARED` відкинув рідні маршрути `VRF_CORP`.'
          ],
          resolution: [
            'Завжди додавайте послідовність `route-map` із дозволом власного RT (`extcommunity` `65100:50001`) або власних префіксів `VRF_CORP`.',
            'Перевіряйте `show ip route vrf VRF_CORP` одразу після привʼязки `import map`.'
          ]
        },
        {
          symptom: 'Маршрут `10.99.99.0/24` Type-5 імпортується в `VRF_CORP`, але `/32` Type-2 для `Shared-DNS` — ні',
          causes: [
            '`ip prefix-list` містить `10.99.99.0/24` без модифікатора `le 32` або окремого `/32`.',
            'Leaf із `Shared-DNS` пригнітив Type-2 `/32` або не додав `L3VNI 50099` RT.'
          ],
          resolution: [
            'Додайте `permit 10.99.99.53/32` або `permit 10.99.99.0/24 le 32` та перевірте `RT:65100:50099` у `show bgp l2vpn evpn route-type 2`.',
            'Перевірте інсталяцію `10.99.99.53/32` через `segid: 50099` у `show ip route vrf VRF_CORP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Безпечний фільтрований Route-Leaking без поламки власного VRF',
        objectives: [
          'Злити `10.99.99.53/32` (`VRF_SHARED`) у `VRF_CORP` через `import map`, зберігши всі внутрішні маршрути `VRF_CORP`',
          'Перевірити пастку втрати власного RT в `import map` та двосторонній пінг через `50099`/`50001`'
        ],
        steps: [
          'Налаштуйте `extcommunity-list` для `65100:50001` (власний VRF) та `prefix-list` для `10.99.99.53/32` (з `65100:50099`) у `RM_IMP_SHARED`.',
          'Застосуйте `import map RM_IMP_SHARED` у `vrf context VRF_CORP` і перевірте збереження `10.10.20.22/32` та появу `10.99.99.53/32`.',
          'Переконайтеся, що `VRF_PCI` не бачить `10.99.99.53`.'
        ]
      },
      interviewQA: [
        {
          q: 'Який небезпечний збій виникає, якщо застосувати NX-OS `import map` у `VRF_CORP`, що дозволяє лише IP спільних сервісів `10.99.99.53/32`?',
          a: 'B1-B2: Він випадково заблокує імпорт власних віддалених підмереж `VRF_CORP`, зламавши звичайну маршрутизацію орендаря! Деталі Senior: У NX-OS `import map` фільтрує **усі** вхідні EVPN/VPNv4-маршрути в VRF, тому без окремого `permit` для власного RT (`65100:50001`) усі внутрішні Type-2 і Type-5 потрапляють під неявний deny.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому два орендарі з перекривними підмережами `10.10.10.0/24` не можуть одночасно використовувати прямий EVPN RT route-leaking у `VRF_SHARED`?',
          a: 'B1-B2: `VRF_SHARED` побачить дві однакові мережі `10.10.10.0/24` від різних орендарів і не зможе однозначно повернути відповідь. Деталі Senior: В єдиній RIB `VRF_SHARED` один префікс може вказувати лише на один L3VNI, тому перекривні орендарі потребують NAT на межовому NGFW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як прямий EVPN RT route-leaking уникає транзитної маршрутизації (`Tenant A -> Shared -> Tenant B`)?',
          a: 'B1-B2: VRF експортує в EVPN лише власні локальні маршрути, а не маршрути, імпортовані з іншого VRF. Деталі Senior: За правилами BGP VPN/EVPN префікси, імпортовані в `VRF_SHARED`, не переоголошуються з експортним RT `VRF_SHARED` (`65100:50099`), тож `VRF_DEV` отримує лише власні підмережі `VRF_SHARED`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли архітектор рівня Principal повинен відмовитися від EVPN RT route-leaking на користь Border VRF-Lite NGFW?',
          a: 'B1-B2: Щоразу, коли між орендарями потрібна stateful-інспекція фаєрволом, L7-контроль або NAT для перекривних адрес. Деталі Senior: RT leaking підтримує лише stateless ACL на SVI без відстеження стану TCP і L7-політик; регульовані зони (`VRF_PCI` <-> `VRF_CORP`) потребують проходження через NGFW.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Usługi współdzielone i Route Leaking między najemcami: polityki RT Import/Export vs VRF-Lite Hairpin',
      designBrief:
        'Porównaj wyciek tras przez EVPN Route-Target (`import`/`export` route-maps) z wyciekiem przez VRF-Lite/NGFW, uwzględniając nakładające się adresy IP oraz asymetryczną enkapsulację L3VNI.',
      overview:
        'Wielonajemcze fabryki wymagają kontrolowanego dostępu odizolowanych VRF (`VRF_CORP`, `VRF_DEV`) do wspólnego **VRF usług** (`VRF_SHARED` z DNS, NTP, AD lub monitoringiem). Inżynierowie wybierają między **dwoma wzorcami**: (1) **EVPN RT Route-Leaking** bezpośrednio w sprzętowym FIB Leafa przez `route-target import/export` i `import route-map` (zero dodatkowych skoków, prędkość ASIC z docelowym L3VNI), lub (2) **zewnętrznym VRF-Lite Leaking** przez Border/NGFW (zapewnia stanową inspekcję i NAT dla nakładających się IP).',
      keyConcepts: [
        {
          term: 'Granularne filtrowanie prefiksów przez `import map` / `export map`',
          detail: 'Nigdy nie konfiguruj ślepego `route-target both 65100:50099` na wszystkich najemcach. Stosuj `import map` w `vrf context VRF_CORP -> address-family ipv4 unicast` z precyzyjnymi prefix-listami (`10.99.99.53/32`), pamiętając o przepuszczeniu własnych tras `VRF_CORP`.'
        },
        {
          term: 'Zasada lokalnego vs zdalnego route-leaking w NX-OS',
          detail: 'Gdy `VRF_CORP` i `VRF_SHARED` rezydują na **różnych Leafach** (`Host-A1` na Leaf-1 -> `Shared-DNS` na Leaf-2), wyciek używa **L3VNI `50099`** przez `nve1`. Gdy **oba** VRF istnieją na **tym samym Leafie**, NX-OS wykonuje lokalny wyciek w RIB/FIB bez VXLAN.'
        },
        {
          term: 'Dlaczego nakładające się podsieci psują bezpośredni RT Leaking',
          detail: 'Jeśli zarówno `VRF_CORP`, jak i `VRF_PCI` mają `10.10.10.0/24` i oba importują do `VRF_SHARED`, dochodzi do kolizji w tablicy `VRF_SHARED`. Nakładający się najemcy **muszą** przechodzić przez NAT/NGFW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zapobieganie tranzytowemu wyciekowi między najemcami',
          detail: 'Zgodnie z regułami BGP VPN/EVPN trasa zaimportowana z `VRF_CORP` do `VRF_SHARED` nie jest automatycznie reeksportowana do `VRF_DEV` — o ile `VRF_SHARED` jej ponownie nie ogłosi. Dodatkowo chroń się ścisłym `export map`.'
        },
        {
          title: 'Type-2 `/32` vs Type-5 `/24` podczas Route Leaking',
          detail: 'W `Packet Walk #18` `import map` z `10.99.99.0/24 le 32` importuje zarówno Type-5 `/24`, jak i konkretny Type-2 `/32` (`10.99.99.53/32`) ze znacznikiem `L3VNI 50099` oraz RMAC Leaf-2. Bez `le 32` trasy hostowe Type-2 `/32` zostaną odrzucone.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Włączenie `import map` bez zezwolenia na własny RT (`65100:50001`) natychmiast blokuje WSZYSTKIE zdalne trasy samego `VRF_CORP`, ponieważ w NX-OS `import map` filtruje cały ruch przychodzący do VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed nałożeniem `import map` zweryfikuj dopasowania prefiksów w `show bgp l2vpn evpn` i wykonaj `checkpoint pre-route-leak`, aby w razie utraty tras wrócić przez `rollback running-config checkpoint pre-route-leak`.'
        },
          'Warunek wstępny i ryzyko: egzekwuj ścisłe filtrowanie prefix-list/route-map na importowanych RT usług współdzielonych; zbyt szeroki import tworzy niepożądane wycieki między tenantami.'
        ],
      cliTitles: [
        'Filtrowany EVPN Route Leaking między VRF_CORP i VRF_SHARED w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja wyciekniętych prefiksów EVPN, docelowych L3VNI i liczników prefix-list (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf VRF_CORP 10.99.99.53 detail` pokazuje TYLKO `10.99.99.53/32` z `VRF_SHARED` (`segid: 50099`), pozostałe podsieci blokuje `RM_IMP_SHARED`, a `VRF_SHARED` widzi `10.10.10.0/24` przez `segid: 50001`.',
      comparisonTable: {
        title: 'Projekt usług współdzielonych: EVPN RT Route-Leaking vs Border VRF-Lite NGFW',
        headers: ['Kryterium', 'EVPN Control-Plane RT Leaking', 'Border VRF-Lite / NGFW Leaking'],
        rows: [
          ['Ścieżka Data Plane', 'Bezpośrednia najkrótsza Leaf-to-Leaf (`L3VNI`)', 'Hairpin przez Border Leaf + zewnętrzny NGFW'],
          ['Przepustowość i opóźnienie', 'Prędkość liniowa Cloud Scale ASIC', 'Ograniczone wydajnością NGFW i dodatkowymi skokami'],
          ['Stanowe polityki L4–L7', 'Wyłącznie bezstanowe ACL L3/L4', 'Pełna inspekcja App-ID, IPS, TLS, NAT'],
          ['Nakładające się IP najemców', 'Niewspierane (kolizja RIB w `VRF_SHARED`)', 'Wspierane przez Source/Destination NAT na NGFW'],
          ['Złożoność operacyjna', 'Ścisła higiena `import map` / RT per VRF', 'Tranzytowe VLAN-y VRF-Lite i sesje eBGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po dodaniu `import map RM_IMP_SHARED` do `VRF_CORP` przestały się importować nawet własne zdalne podsieci `VRF_CORP`',
          causes: [
            '`import map` w NX-OS filtruje WSZYSTKIE importowane trasy EVPN (zarówno własne `65100:50001`, jak i współdzielone `65100:50099`), nie tylko wyciekane.',
            'Niejawny `deny` na końcu `RM_IMP_SHARED` odrzucił rodzime trasy `VRF_CORP`.'
          ],
          resolution: [
            'Zawsze dodawaj sekwencję `route-map` zezwalającą na własny RT (`extcommunity` `65100:50001`) lub własne prefiksy `VRF_CORP`.',
            'Sprawdź `show ip route vrf VRF_CORP` od razu po nałożeniu `import map`.'
          ]
        },
        {
          symptom: 'Trasa `10.99.99.0/24` Type-5 importuje się do `VRF_CORP`, ale `/32` Type-2 dla `Shared-DNS` — nie',
          causes: [
            '`ip prefix-list` zawiera `10.99.99.0/24` bez modyfikatora `le 32` ani osobnego `/32`.',
            'Leaf obsługujący `Shared-DNS` wyciszył Type-2 `/32` lub pominął `L3VNI 50099` RT.'
          ],
          resolution: [
            'Dodaj `permit 10.99.99.53/32` lub `permit 10.99.99.0/24 le 32` i zweryfikuj `RT:65100:50099` w `show bgp l2vpn evpn route-type 2`.',
            'Potwierdź instalację `10.99.99.53/32` przez `segid: 50099` w `show ip route vrf VRF_CORP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezpieczny filtrowany Route-Leaking bez psucia własnego VRF',
        objectives: [
          'Wyciec `10.99.99.53/32` (`VRF_SHARED`) do `VRF_CORP` przez `import map`, zachowując wszystkie wewnętrzne trasy `VRF_CORP`',
          'Zweryfikować pułapkę utraty własnego RT w `import map` i dwukierunkowy ping przez `50099`/`50001`'
        ],
        steps: [
          'Skonfiguruj `extcommunity-list` dla `65100:50001` (własny VRF) i `prefix-list` dla `10.99.99.53/32` (z `65100:50099`) w `RM_IMP_SHARED`.',
          'Zastosuj `import map RM_IMP_SHARED` w `vrf context VRF_CORP` i sprawdź utrzymanie `10.10.20.22/32` oraz pojawienie się `10.99.99.53/32`.',
          'Potwierdź, że `VRF_PCI` nie widzi `10.99.99.53`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka groźna awaria wystąpi, jeśli nałożysz w NX-OS `import map` na `VRF_CORP` przepuszczający wyłącznie IP usług współdzielonych `10.99.99.53/32`?',
          a: 'B1-B2: Przypadkowo zablokujesz import własnych zdalnych podsieci `VRF_CORP`, przerywając normalny routing najemcy! Szczegóły Senior: W NX-OS `import map` filtruje **wszystkie** przychodzące trasy EVPN/VPNv4 w VRF, więc bez osobnego `permit` dla własnego RT (`65100:50001`) wszystkie wewnętrzne trasy Type-2 i Type-5 wpadną w niejawny deny.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dwóch najemców z nakładającymi się podsieciami `10.10.10.0/24` nie może jednocześnie korzystać z bezpośredniego EVPN RT route-leaking do `VRF_SHARED`?',
          a: 'B1-B2: `VRF_SHARED` zobaczy dwie identyczne sieci `10.10.10.0/24` od różnych najemców i nie będzie wiedział, któremu zwrócić odpowiedź. Szczegóły Senior: W pojedynczym RIB `VRF_SHARED` jeden prefiks może wskazywać tylko na jeden L3VNI, dlatego nakładający się najemcy wymagają NAT na brzegowym NGFW.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób bezpośredni EVPN RT route-leaking unika routingu tranzytowego (`Tenant A -> Shared -> Tenant B`)?',
          a: 'B1-B2: VRF eksportuje do EVPN wyłącznie własne lokalne trasy, a nie trasy zaimportowane z innego VRF. Szczegóły Senior: Zgodnie z regułami BGP VPN/EVPN prefiksy zaimportowane do `VRF_SHARED` nie są ponownie ogłaszane z eksportowym RT `VRF_SHARED` (`65100:50099`), więc `VRF_DEV` widzi jedynie natywne podsieci `VRF_SHARED`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy architekt poziomu Principal powinien odrzucić EVPN RT route-leaking na rzecz Border VRF-Lite NGFW?',
          a: 'B1-B2: Zawsze wtedy, gdy między najemcami wymagana jest stanowa inspekcja zapory, kontrola L7 lub NAT dla nakładających się adresów. Szczegóły Senior: RT leaking zapewnia wyłącznie bezstanowe ACL na SVI bez śledzenia stanu TCP i polityk L7; strefy regulowane (`VRF_PCI` <-> `VRF_CORP`) muszą przechodzić przez NGFW.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 13. evpn5d2b-irb-service-insertion-fw
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-service-insertion-fw',
    {
      title: 'Інтеграція сервісів і NGFW: мікропериметри North-South проти East-West та симетрія станів',
      designBrief:
        'Спроєктуйте детерміновану інтеграцію фаєрволів North-South та East-West у фабриках EVPN-VXLAN без порушення Distributed Anycast Gateway і без асиметричних скидань stateful-сесій.',
      overview:
        'Інтеграція Next-Generation Firewall (**NGFW**) у фабрику EVPN-VXLAN породжує базове протиріччя: Distributed Anycast Gateway **скорочує** маршрутизацію локально на кожному Leaf (`Packet Walk #05`/`#10`), тоді як фаєрвол вимагає **обовʼязкового вузького проходу** та **суворої симетрії станів**. Надійне проєктування розділяє **North-South** периметр (Border VRF-Lite eBGP із Type-5) та **East-West мікропериметри** (окремі VRF зон із hairpinning через NGFW, як у `Packet Walk #20`), не допускаючи розділення станів між двома Border Leaf.',
      keyConcepts: [
        {
          term: 'Шаблон меж VRF для North-South проти East-West',
          detail: 'Для **North-South** один `VRF_CORP` вільно маршрутизується на Leaf і виходить через `Border-1`/`Border-2` за Type-5 `0.0.0.0/0` на `NGFW-1`. Для **East-West** інспекції між Web та DB Web іде в `VRF_WEB` (`50001`), а DB — у `VRF_DB` (`50004`), змушуючи трафік проходити через `NGFW-1` (`Packet Walk #20`).'
        },
        {
          term: 'Пастка асиметрії Stateful Firewall на двох Border Leaf',
          detail: 'Якщо `Border-1` дивиться в `NGFW-1`, а `Border-2` — у незалежний `NGFW-2` (не в кластері), Leaf балансують вихідний трафік 50/50, тоді як зворотний заходить в інший NGFW — викликаючи **миттєві дропи TCP SYN-ACK**.'
        },
        {
          term: 'Чому PBR на локальних SVI ламається на масштабі EVPN',
          detail: 'Спроба залишити Web та DB в **одному VRF** і перенаправляти трафік через Policy-Based Routing (`route-map pbr`) на кожному Leaf створює розбіжність політик, навантажує TCAM і ламається на тихих хостах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Усунення асиметрії подвійного Border (3 перевірені патерни)',
          detail: '(1) **Active/Standby HA NGFW**, підключений через vPC до vPC-пари Border Leaf (`Border-1`/`Border-2` із VIP `10.255.1.210`), (2) **кластер Active/Active NGFW** із синхронізацією сесій, або (3) **Primary/Backup Type-5 Pinning** (`Local-Pref 200` на `Border-1`, `100` на `Border-2`).'
        },
        {
          title: 'Уникнення транзитних петель BGP через Border Leaf',
          detail: 'Коли `Border-1` піриться eBGP (`AS 65200`) з `NGFW-1` одночасно у `VRF_WEB` і `VRF_DB`, застосовуйте суворі префікс-фільтри та контроль `AS_PATH` (`allowas-in` / `as-override`), щоб маршрути Type-5 не зациклились назад крізь `NGFW-1`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не підключайте пару некластеризованих Active/Active фаєрволів до двох окремих Border Leaf з однаковими `Local-Pref` і MED: навіть 50% ECMP-поділ викликає плаваючі таймаути TCP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте failover, вимикаючи VRF-Lite сабінтерфейс `Border-1` (`Eth1/10.100`) і фіксуючи субсекундне перемикання BFD на `Border-2`. Зніміть `checkpoint pre-fw-insert` перед зміною політик Border Type-5.'
        },
          'Відкат (rollback): видаліть політику перенаправлення на сервісний екран із Border/Service Leaf і відновіть пряму маршрутизацію Symmetric IRB зі збереженого checkpoint.'
        ],
      cliTitles: [
        'Детермінована фіксація Border-1 (Primary) проти Border-2 (Backup) Type-5 із BFD (Simulated evidence)',
        'Перевірка єдиного активного Border Type-5 Bestpath і стану BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 0.0.0.0/0 vrf VRF_WEB` на Leaf-1 показує два шляхи (`10.255.1.21` із `LP 200` і `10.255.1.22` із `LP 100`) і обирає **лише** `10.255.1.21` (`Border-1`) як `best`, гарантуючи 100% stateful-симетрію.',
      comparisonTable: {
        title: 'Патерни інтеграції фаєрволів в EVPN-VXLAN',
        headers: ['Патерн інтеграції', 'Який трафік інспектується', 'Масштабованість і простота', 'Ризик асиметрії станів'],
        rows: [
          ['North-South Border VRF-Lite', 'Орендар <-> Інтернет / Кампус / WAN', 'Висока (стандартний Type-5 `0.0.0.0/0`)', 'Середній (вирішується vPC Border або LP pinning)'],
          ['East-West Multi-VRF Hairpin (`#20`)', 'Міжзонний (`VRF_WEB` <-> `VRF_DB`)', 'Висока (чистий BGP EVPN без PBR)', 'Середній (потрібен HA/кластерний NGFW)'],
          ['Прозорий L2 Bump-in-the-Wire', 'Пара VLAN усередині підмережі', 'Низька (розтягнення пар VLAN під FW)', 'Низький на одному FW, складний у HA'],
          ['Локальний PBR на SVI Leaf', 'Вибіркові потоки всередині VRF', 'Слабка (дрейф політик і TCAM ASIC)', 'Високий (зворотний шлях часто минає PBR)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесії HTTPS/SSH з `VRF_WEB` у `VRF_DB` (`Packet Walk #20`) обриваються одразу після TCP SYN/SYN-ACK',
          causes: [
            '`Border-1` і `Border-2` оголошують однакові `Local-Pref` Type-5 для `VRF_DB` на два некластеризовані фаєрволи (`NGFW-1`, `NGFW-2`), розділяючи прямий і зворотний потоки.',
            'NGFW бачить зворотний `SYN-ACK` без початкового `SYN` у таблиці станів і дропає його.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn vrf VRF_WEB`, щоб `Border-1` мав `LP 200`, а `Border-2` — `LP 100`, або підключіть HA/кластерний NGFW через vPC до обох Border.',
            'Зробіть ідентичний вибір bestpath в обох напрямках (`VRF_WEB` і `VRF_DB`).'
          ]
        },
        {
          symptom: 'Трафік від `Host-A1` (`VRF_WEB`) доходить до `Host-A5` (`VRF_DB`) напряму в обхід `NGFW-1`',
          causes: [
            'Хтось налаштував `route-target import` між `VRF_WEB` і `VRF_DB`, створивши прямий EVPN route-leaking в обхід фаєрвола.',
            '`Host-A1` і `Host-A5` помилково поміщено в один VRF (`VRF_CORP`).'
          ],
          resolution: [
            'Перегляньте `show vrf VRF_WEB detail` і `show vrf VRF_DB detail` — жодного спільного RT між зонами безпеки бути не повинно.',
            'Перевірте `traceroute 10.10.20.22 vrf VRF_WEB`, підтвердивши проходження `Border-1 -> NGFW-1 -> Border-1 -> Leaf-2`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симетрія станів подвійного Border і перевірка NGFW Hairpin',
        objectives: [
          'Усунути ECMP-асиметрію NGFW через пріоритизацію `Local-Pref 200/100` на `Border-1` і `Border-2`',
          'Перевірити маршрут `VRF_WEB -> NGFW-1 -> VRF_DB` та час перемикання BFD'
        ],
        steps: [
          'Налаштуйте `Border-1` (`LP 200`) і `Border-2` (`LP 100`) у VRF-Lite eBGP + BFD до `NGFW-1` у `VRF_WEB` і `VRF_DB`.',
          'Перевірте на Leaf-1 через `show ip route vrf VRF_WEB`, що `10.10.20.0/24` іде виключно через `Border-1` (`10.255.1.21`).',
          'Вимкніть `Eth1/10.100` на `Border-1` і зафіксуйте миттєве перемикання по BFD на `Border-2` (`10.255.1.22`).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Distributed Anycast Gateway ускладнює East-West фаєрволінг усередині одного VRF?',
          a: 'B1-B2: Бо кожен Leaf автоматично маршрутизує між підмережами одного VRF напряму, минаючи центральний фаєрвол. Деталі Senior: В EVPN внутрішньо-VRF маршрутизація відбувається на апаратній швидкості вхідного Leaf (`Packet Walk #05`/`#10`); щоб примусово провести трафік через NGFW, зони ізолюють у різні VRF (`VRF_WEB`, `VRF_DB`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Що викликає 50% обривів TCP-зʼєднань при використанні двох незалежних Border Leaf із некластеризованими фаєрволами?',
          a: 'B1-B2: Leaf-комутатори балансують вихідні пакети на один фаєрвол, а зворотні повертаються через інший, який не має запису сесії. Деталі Senior: За рівнозначних EVPN Type-5 маршрутів від `Border-1` і `Border-2` ECMP розводить `SYN` і `SYN-ACK` на різні NGFW, що ламає stateful TCP без кластера, vPC HA або `Local-Pref` pinning.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як правильно підключити пару Active/Standby NGFW HA до двох Border Leaf (`Border-1` і `Border-2`) без асиметричної маршрутизації?',
          a: 'B1-B2: Обʼєднати обидва Border Leaf у пару vPC і підключити Active/Standby NGFW через vPC port-channel. Деталі Senior: Зі спільним vPC Anycast VTEP VIP `10.255.1.210` активний фаєрвол приймає трафік через єдиний логічний `Po`, незалежно від того, на який Border Leaf прийшов VXLAN-пакет.',
          difficulty: 'Senior'
        },
        {
          q: 'У мультиврфному NGFW hairpin (`VRF_WEB -> NGFW-1 -> VRF_DB`) яка пастка запобігання петлям BGP виникає на `Border-1`?',
          a: 'B1-B2: `Border-1` може отримати від `NGFW-1` маршрут, що містить власний ASN `Border-1` у `AS_PATH`, і відхилити його. Деталі Senior: Коли `Border-1` (`AS 65100`) оголошує `10.10.10.0/24` з `VRF_WEB` до `NGFW-1` (`AS 65200`), а той повертає його в `VRF_DB` до `Border-1`, спрацьовує захист `AS_PATH` без обережного `allowas-in` або `as-override` з префікс-фільтрами.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Wstawianie usług i integracja NGFW: mikroperymetry North-South vs East-West i symetria stanów',
      designBrief:
        'Zaprojektuj deterministyczne wstawianie zapór North-South i East-West w fabrykach EVPN-VXLAN bez łamania Distributed Anycast Gateway oraz bez asymetrycznego zrywania sesji stanowych.',
      overview:
        'Integracja Next-Generation Firewall (**NGFW**) z fabryką EVPN-VXLAN rodzi fundamentalne napięcie: Distributed Anycast Gateway **skraca** routing lokalnie na każdym Leafie (`Packet Walk #05`/`#10`), podczas gdy zapory wymagają **punktu kontrolnego** i **ścisłej symetrii stanów**. Czysta architektura rozdziela **North-South** (Border VRF-Lite eBGP ogłaszający podsumowania Type-5) od **East-West mikroperymetrów** (wielo-VRF segmentacja stref z hairpinem przez NGFW jak w `Packet Walk #20`), eliminując podział stanów na podwójnych Border Leafach.',
      keyConcepts: [
        {
          term: 'Wzorzec granic VRF dla North-South vs East-West',
          detail: 'Dla **North-South** jeden `VRF_CORP` routuje swobodnie na Leafach i wychodzi przez `Border-1`/`Border-2` po Type-5 `0.0.0.0/0` na `NGFW-1`. Dla inspekcji **East-West** między Web i DB Web trafia do `VRF_WEB` (`50001`), a DB do `VRF_DB` (`50004`), wymuszając hairpin przez `NGFW-1` (`Packet Walk #20`).'
        },
        {
          term: 'Pułapka asymetrii stanowego firewalla na dwóch Border Leafach',
          detail: 'Gdy `Border-1` łączy się z `NGFW-1`, a `Border-2` z niezależnym `NGFW-2` (bez klastra), Leafy rozkładają ruch wychodzący 50/50, a powrót może wejść przez drugi NGFW — skutkując **natychmiastowym odrzuceniem TCP SYN-ACK**.'
        },
        {
          term: 'Dlaczego PBR na lokalnych SVI zawodzi w skali EVPN',
          detail: 'Pozostawienie Web i DB w **jednym VRF** i sterowanie ruchem przez Policy-Based Routing (`route-map pbr`) na każdym Leafie prowadzi do dryfu polityk, obciążenia TCAM i problemów z cichymi hostami.'
        }
      ],
      architectureDetails: [
        {
          title: 'Usuwanie asymetrii podwójnego Bordera (3 sprawdzone wzorce)',
          detail: '(1) **Active/Standby HA NGFW** podpięty przez vPC do pary vPC Border Leaf (`Border-1`/`Border-2` z VIP `10.255.1.210`), (2) **klaster Active/Active NGFW** dzielący stany sesji, lub (3) **Primary/Backup Type-5 Pinning** (`Local-Pref 200` na `Border-1`, `100` na `Border-2`).'
        },
        {
          title: 'Unikanie pętli tranzytowych BGP przez Border Leafy',
          detail: 'Gdy `Border-1` zestawia eBGP (`AS 65200`) z `NGFW-1` w `VRF_WEB` i `VRF_DB`, stosuj rygorystyczne filtry prefiksów i kontrolę `AS_PATH` (`allowas-in` / `as-override`), aby trasy Type-5 nie zapętliły się przez `NGFW-1`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie podłączaj pary nieklastrowanych zapór Active/Active do dwóch osobnych Border Leafów ogłaszających identyczne `Local-Pref` i MED: nawet 50% podział ECMP wywołuje trudne do diagnozy timeouty TCP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Testuj failover, wyłączając podinterfejs VRF-Lite na `Border-1` (`Eth1/10.100`) i sprawdzając subsekundowe przełączenie BFD na `Border-2`. Wykonaj `checkpoint pre-fw-insert` przed modyfikacją polityk Border Type-5.'
        },
          'Wycofanie (rollback): usuń politykę przekierowania do zapory z węzłów Border/Service Leaf i przywróć bezpośredni routing Symmetric IRB z zapisanego checkpointu.'
        ],
      cliTitles: [
        'Deterministyczne przypięcie Border-1 (Primary) vs Border-2 (Backup) Type-5 z BFD (Simulated evidence)',
        'Weryfikacja pojedynczego aktywnego Border Type-5 Bestpath i stanu BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 0.0.0.0/0 vrf VRF_WEB` na Leaf-1 pokazuje dwie ścieżki (`10.255.1.21` z `LP 200` i `10.255.1.22` z `LP 100`) oraz wybiera **wyłącznie** `10.255.1.21` (`Border-1`) jako `best`, zapewniając pełną symetrię stanową.',
      comparisonTable: {
        title: 'Wzorce wstawiania zapór sieciowych w EVPN-VXLAN',
        headers: ['Wzorzec wstawiania', 'Kierowany ruch', 'Skalowalność i prostota', 'Ryzyko asymetrii stanów'],
        rows: [
          ['North-South Border VRF-Lite', 'Najemca <-> Internet / Kampus / WAN', 'Wysoka (standardowy Type-5 `0.0.0.0/0`)', 'Średnie (rozwiązuje vPC Border lub LP pinning)'],
          ['East-West Multi-VRF Hairpin (`#20`)', 'Międzystrefowy (`VRF_WEB` <-> `VRF_DB`)', 'Wysoka (czysty BGP EVPN, zero PBR)', 'Średnie (wymaga HA/klastra NGFW)'],
          ['Przezroczysty L2 Bump-in-the-Wire', 'Para VLAN-ów wewnątrz podsieci', 'Niska (rozciąganie par VLAN per FW)', 'Niskie na pojedynczym FW, złożone w HA'],
          ['Lokalny PBR na SVI Leafa', 'Wybrane przepływy wewnątrz VRF', 'Słaba (dryf polityk i TCAM ASIC)', 'Wysokie (ścieżka powrotna często omija PBR)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesje HTTPS/SSH z `VRF_WEB` do `VRF_DB` (`Packet Walk #20`) zrywają się tuż po TCP SYN/SYN-ACK',
          causes: [
            '`Border-1` i `Border-2` ogłaszają identyczny `Local-Pref` Type-5 dla `VRF_DB` do dwóch nieklastrowanych zapór (`NGFW-1`, `NGFW-2`), rozdzielając ruch w przód i powrotny.',
            'NGFW widzi powrotny `SYN-ACK` bez początkowego `SYN` w tablicy stanów i odrzuca pakiet.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn vrf VRF_WEB`, aby `Border-1` miał `LP 200`, a `Border-2` `LP 100`, lub podepnij HA/klaster NGFW przez vPC do obu Borderów.',
            'Ujednolić wybór bestpath w obu kierunkach (`VRF_WEB` i `VRF_DB`).'
          ]
        },
        {
          symptom: 'Ruch z `Host-A1` (`VRF_WEB`) dociera do `Host-A5` (`VRF_DB`) bezpośrednio z pominięciem `NGFW-1`',
          causes: [
            'Skonfigurowano `route-target import` między `VRF_WEB` i `VRF_DB`, omijając zaporę przez bezpośredni wyciek EVPN.',
            '`Host-A1` i `Host-A5` omyłkowo umieszczono w tym samym VRF (`VRF_CORP`).'
          ],
          resolution: [
            'Zweryfikuj `show vrf VRF_WEB detail` i `show vrf VRF_DB detail` — nie mogą istnieć wspólne RT między strefami bezpieczeństwa.',
            'Uruchom `traceroute 10.10.20.22 vrf VRF_WEB`, potwierdzając ścieżkę `Border-1 -> NGFW-1 -> Border-1 -> Leaf-2`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symetria stanowa podwójnego Bordera i walidacja NGFW Hairpin',
        objectives: [
          'Wyeliminować asymetrię ECMP na NGFW przez przypięcie `Local-Pref 200/100` na `Border-1` i `Border-2`',
          'Zweryfikować trasę `VRF_WEB -> NGFW-1 -> VRF_DB` oraz czas przełączenia BFD'
        ],
        steps: [
          'Skonfiguruj `Border-1` (`LP 200`) i `Border-2` (`LP 100`) w VRF-Lite eBGP + BFD do `NGFW-1` w `VRF_WEB` i `VRF_DB`.',
          'Zweryfikuj na Leaf-1 przez `show ip route vrf VRF_WEB`, że `10.10.20.0/24` idzie wyłącznie przez `Border-1` (`10.255.1.21`).',
          'Wyłącz `Eth1/10.100` na `Border-1` i zaobserwuj błyskawiczne przełączenie BFD na `Border-2` (`10.255.1.22`).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Distributed Anycast Gateway komplikuje filtrowanie ruchu East-West wewnątrz jednego VRF?',
          a: 'B1-B2: Ponieważ każdy Leaf automatycznie routuje ruch między podsieciami w tym samym VRF bezpośrednio, omijając centralną zaporę. Szczegóły Senior: W EVPN routing wewnątrz VRF zachodzi sprzętowo już na wejściowym Leafie (`Packet Walk #05`/`#10`); aby wymusić przejście przez NGFW, strefy izoluje się w osobnych VRF (`VRF_WEB`, `VRF_DB`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Co powoduje 50% porażek połączeń TCP przy dwóch niezależnych Border Leafach i nieklastrowanych zaporach?',
          a: 'B1-B2: Leafy równoważą ruch wychodzący do jednej zapory, podczas gdy pakiety powrotne wracają przez drugą, pozbawioną wpisu sesji. Szczegóły Senior: Przy równokosztowych trasach EVPN Type-5 z `Border-1` i `Border-2` ECMP kieruje `SYN` i `SYN-ACK` na różne NGFW, co zrywa stanowy TCP bez klastra, podpięcia vPC HA lub przypięcia `Local-Pref`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak podłączyć parę Active/Standby NGFW HA do dwóch Border Leafów (`Border-1` i `Border-2`), aby uniknąć asymetrii?',
          a: 'B1-B2: Skonfiguruj oba Border Leafy jako parę vPC i podepnij parę Active/Standby NGFW przez port-channel vPC. Szczegóły Senior: Ze wspólnym vPC Anycast VTEP VIP `10.255.1.210` aktywna zapora odbiera ruch przez jeden logiczny `Po`, niezależnie od tego, na który Border Leaf trafił pakiet VXLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka pułapka zapobiegania pętlom BGP pojawia się na `Border-1` podczas wielo-VRF hairpinu przez NGFW (`VRF_WEB -> NGFW-1 -> VRF_DB`)?',
          a: 'B1-B2: `Border-1` może odebrać od `NGFW-1` trasę zawierającą własny ASN `Border-1` w `AS_PATH` i ją odrzucić. Szczegóły Senior: Gdy `Border-1` (`AS 65100`) ogłasza `10.10.10.0/24` z `VRF_WEB` do `NGFW-1` (`AS 65200`), a ten odsyła ją w `VRF_DB` do `Border-1`, mechanizm `AS_PATH` odrzuca trasę bez ostrożnego `allowas-in` lub `as-override` z filtrami prefiksów.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 14. evpn5d2b-irb-ipv6-dual-stack-tenant
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-ipv6-dual-stack-tenant',
    {
      title: 'IPv6 та Dual-Stack Tenant IRB: Link-Local Anycast GW, /128 ND Suppression Type-2 і /64 Type-5',
      designBrief:
        'Спроєктуйте dual-stack IPv4/IPv6 EVPN Symmetric IRB на Nexus 9000: ідентичний fe80::1 link-local Anycast Gateway, ipv6 forward на транзитних SVI, /128 ND-suppression Type-2 і /64 Type-5.',
      overview:
        'Розгортання IPv6 разом із IPv4 у мультитенантній фабриці EVPN-VXLAN **не** зводиться лише до додавання `ipv6 address` на SVI. Оскільки IPv6 замінює ARP на **Neighbor Discovery (ICMPv6 NS/NA)**, а хости маршрутизують через **link-local (`fe80::`) адресу** маршрутизатора з Router Advertisements (RA), dual-stack EVPN вимагає: (1) явний **ідентичний `ipv6 address fe80::1 link-local`** на всіх Leaf, (2) **`ipv6 forward`** на транзитному SVI `L3VNI` (`Vlan3001`), (3) `address-family ipv6 unicast` у `vrf context` і `router bgp -> vrf` (`advertise l2vpn evpn`), та (4) **`suppress-arp`** для кешування `/128` Type-2 і придушення флудингу NS.',
      keyConcepts: [
        {
          term: 'Явний ідентичний Link-Local Anycast Gateway (`fe80::1`)',
          detail: 'Без явного `ipv6 address fe80::1 link-local` на `interface Vlan10` кожен Nexus генерує різний EUI-64 link-local зі свого BIA MAC. Після vMotion між Leaf-1 і Leaf-2 IPv6-хост втрачає шлюз за замовчуванням до завершення таймера RA.'
        },
        {
          term: 'Маршрути EVPN Type-2 `/128` та придушення ND (`suppress-arp`)',
          detail: 'Коли `Host-A1` (`2001:db8:10:10::11`) шле NS/NA у `VLAN 10`, Leaf-1 експортує **Type-2 MAC/IP** з `IPLen = 128`, `Label 1 = 10010`, `Label 2 = 50001` та RMAC. У NX-OS `suppress-arp` на `nve1` обслуговує також і **IPv6 ND suppression**, відповідаючи на NS локально.'
        },
        {
          term: 'Транзитний SVI для Dual-Stack L3VNI (`ipv6 forward`) і `/64` Type-5',
          detail: 'Подібно до `ip forward`, пропуск **`ipv6 forward`** на `Vlan3001` ламає міжлистовий IPv6 Symmetric IRB навіть при справному IPv4! Крім того, `vrf context` і `router bgp -> vrf` потребують `address-family ipv6 unicast` для експорту `/64` Type-5.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка Solicited-Node Multicast (`ff02::1:ff00:0/104`) у VXLAN',
          detail: 'IPv6 NS використовує цільовий MAC `3333.ffxx.xxxx`. Із `suppress-arp` та наявним `/128` у кеші ND Leaf відповідає локально пакетом NA замість реплікації через Type-3 BUM.'
        },
        {
          title: 'Гігієна Router Advertisement (RA) та мобільності',
          detail: 'Усі Leaf із `Vlan10` розсилають RA із однаковим `Source Link-Local = fe80::1` та `Source MAC = 0000.2222.3333`, тож хости не бачать конфлікту маршрутизаторів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Якщо на одному Leaf пропустити `fabric forwarding mode anycast-gateway` на IPv6 SVI, він запустить **Duplicate Address Detection (DAD)** через `L2VNI 10010`, зіткнеться із сусідніми Leaf і переведе адресу в стан `DUPLICATE`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед увімкненням IPv6 Anycast Gateway перевірте `ipv6 forward` на `Vlan3001` та RT `ipv6 unicast` на пілотному VLAN, знявши `checkpoint pre-ipv6-irb`.'
        }
      ],
      cliTitles: [
        'Налаштування Dual-Stack Tenant VRF, транзитного SVI та IPv6 Anycast Gateway у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка IPv6 EVPN Type-2 (/128), Type-5 (/64), кешу ND та Link-Local Anycast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ipv6 interface Vlan10` виводить `link-local address is fe80::1` зі статусом `VALID` (нуль `DUPLICATE`), `show bgp l2vpn evpn` показує `/128` Type-2 і `/64` Type-5 із `L3VNI 50001`, а `show ipv6 route vrf VRF_CORP` маршрутизує через `nve1`.',
      comparisonTable: {
        title: 'Порівняння примітивів IPv4 проти IPv6 Symmetric IRB у NX-OS EVPN',
        headers: ['Механізм', 'IPv4 EVPN IRB', 'IPv6 EVPN IRB'],
        rows: [
          ['Протокол розвʼязання хостів', 'ARP (Broadcast `ffff.ffff.ffff`)', 'ICMPv6 NS/NA (Solicited-Node `3333.ffxx.xxxx`)'],
          ['Ідентичність Anycast GW', 'Глобальний `10.10.10.1/24` + `0000.2222.3333`', 'Глобальний `/64` + **Явний `fe80::1 link-local`** + `0000.2222.3333`'],
          ['Параметр транзитного SVI (`Vlan3001`)', '`ip forward`', '`ipv6 forward` (додається окремо!)'],
          ['Довжина хостового маршруту Type-2', '`/32` (32-бітний IP у Type-2)', '`/128` (128-бітний IP у Type-2)'],
          ['Префікс підмережі Type-5', '`/24` через `address-family ipv4 unicast`', '`/64` через `address-family ipv6 unicast`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IPv4 Symmetric IRB працює між Leaf-1 і Leaf-2 у `VRF_CORP`, але міжлистовий IPv6 (`2001:db8:10:10::11 -> 2001:db8:10:20::22`) тихо зникає',
          causes: [
            'На транзитному `interface Vlan3001` є `ip forward`, але пропущено `ipv6 forward`.',
            'У `vrf context VRF_CORP` або `router bgp -> vrf VRF_CORP` відсутній `address-family ipv6 unicast` із `route-target both ... evpn` та `advertise l2vpn evpn`.'
          ],
          resolution: [
            'Додайте `ipv6 forward` на `interface Vlan3001` та перевірте `show ipv6 interface Vlan3001`.',
            'Увімкніть `address-family ipv6 unicast` у `vrf context` та `router bgp`, потім перевірте `/128` і `/64` у `show ipv6 route vrf VRF_CORP`.'
          ]
        },
        {
          symptom: 'SVI `Vlan10` показує IPv6 `fe80::1` або `2001:db8:10:10::1` у стані `DUPLICATE`, вимикаючи IPv6 на шлюзі',
          causes: [
            'На одному Leaf забуто `fabric forwarding mode anycast-gateway` на `interface Vlan10`, що запустило DAD через `L2VNI 10010`.',
            'Інший пристрій у `VLAN 10` справді використовує `fe80::1`.'
          ],
          resolution: [
            'Увімкніть `fabric forwarding mode anycast-gateway` та однаковий `anycast-gateway-mac` на кожному Leaf.',
            'Виконайте `shutdown` / `no shutdown` на `interface Vlan10` для скидання прапорця `DUPLICATE`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Міграція Dual-Stack IPv4/IPv6 Symmetric IRB і Link-Local Anycast',
        objectives: [
          'Увімкнути IPv6 Symmetric IRB у `VRF_CORP` (`L3VNI 50001`) з `ipv6 forward` та спільним `fe80::1 link-local`',
          'Спостерігати `/128` Type-2 і `/64` Type-5 у BGP EVPN поруч із IPv4 `/32` та `/24`'
        ],
        steps: [
          'Налаштуйте `ipv6 forward` на `Vlan3001`, `address-family ipv6 unicast` у `vrf context` і `router bgp`, а також `ipv6 address ...` і `fe80::1 link-local` на `Vlan10` (Leaf-1) і `Vlan20` (Leaf-2).',
          'Переконайтеся, що `show ipv6 interface Vlan10` показує `fe80::1` `VALID`, а `show bgp l2vpn evpn` несе `/128` Type-2 і `/64` Type-5.',
          'Тимчасово приберіть `ipv6 forward` на Leaf-2 `Vlan3001`, переконавшись, що IPv4 працює, а IPv6 зник, і відновіть.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо вказувати явний ідентичний `ipv6 address fe80::1 link-local` на Anycast SVI кожного Leaf?',
          a: 'B1-B2: IPv6-хости використовують link-local адресу маршрутизатора як шлюз за замовчуванням, тож усі Leaf мусять мати однаковий link-local для безшовної мобільності. Деталі Senior: Без явного `fe80::1` кожен комутатор формує унікальний EUI-64 link-local зі свого MAC, і після переміщення ВМ втрачає шлюз.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо IPv4 Symmetric IRB уже працює в `VRF_CORP`, які два параметри IPv6 найчастіше пропускають?',
          a: 'B1-B2: Відсутність `ipv6 forward` на транзитному SVI `Vlan3001` та пропуск RT в `address-family ipv6 unicast` у `vrf context`. Деталі Senior: `ip forward` вмикає лише IPv4 на `Vlan3001`; для декапсуляції IPv6 із `L3VNI 50001` окремо потрібен `ipv6 forward`, а також `route-target both ... evpn` під `address-family ipv6 unicast`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як NX-OS реалізує придушення IPv6 Neighbor Discovery усередині VXLAN EVPN?',
          a: 'B1-B2: NX-OS використовує ту саму директиву `suppress-arp` під `nve1` для кешування віддалених `/128` Type-2 та локальних відповідей на NS. Деталі Senior: `/128` Type-2 маршрути заповнюють локальний кеш ARP/ND на Leaf, дозволяючи відповідати NA локально замість флуду `3333.ffxx.xxxx`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому пропуск `fabric forwarding mode anycast-gateway` на IPv6 SVI одного Leaf викликає блокування `DUPLICATE`?',
          a: 'B1-B2: Без режиму Anycast Gateway комутатор запускає стандартну перевірку DAD через VXLAN, стикається з іншими Leaf і вимикає адресу шлюзу. Деталі Senior: `fabric forwarding mode anycast-gateway` пригнічує конфлікти DAD для спільної адреси шлюзу; без нього сусідні Leaf відповідають на NS DAD, переводячи інтерфейс у `DUPLICATE`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'IPv6 i Dual-Stack Tenant IRB: Link-Local Anycast GW, /128 ND Suppression Type-2 i /64 Type-5',
      designBrief:
        'Wdróż dual-stack IPv4/IPv6 EVPN Symmetric IRB na Nexus 9000: jednolity link-local Anycast Gateway fe80::1, ipv6 forward na tranzytowym SVI, trasy /128 ND-suppression Type-2 oraz /64 Type-5.',
      overview:
        'Wdrożenie IPv6 obok IPv4 w wielonajemczej fabryce EVPN-VXLAN **nie** polega jedynie na dopisaniu `ipv6 address` do SVI. Ponieważ IPv6 zastępuje ARP protokołem **Neighbor Discovery (ICMPv6 NS/NA)**, a hosty używają **adresu link-local (`fe80::`)** z ogłoszeń Router Advertisement (RA), dual-stack EVPN wymaga: (1) jawnego **identycznego `ipv6 address fe80::1 link-local`** na każdym Leafie, (2) **`ipv6 forward`** na tranzytowym SVI `L3VNI` (`Vlan3001`), (3) `address-family ipv6 unicast` w `vrf context` i `router bgp -> vrf` (`advertise l2vpn evpn`), oraz (4) **`suppress-arp`** do obsługi `/128` Type-2 i tłumienia zalewania NS.',
      keyConcepts: [
        {
          term: 'Jawny identyczny Link-Local Anycast Gateway (`fe80::1`)',
          detail: 'Bez jawnego `ipv6 address fe80::1 link-local` na `interface Vlan10` każdy Nexus wylicza inny EUI-64 link-local z własnego BIA MAC. Po vMotion między Leaf-1 a Leaf-2 host IPv6 traci bramę domyślną aż do wygaśnięcia RA.'
        },
        {
          term: 'Trasy EVPN Type-2 `/128` i tłumienie ND (`suppress-arp`)',
          detail: 'Gdy `Host-A1` (`2001:db8:10:10::11`) wysyła NS/NA w `VLAN 10`, Leaf-1 eksportuje **Type-2 MAC/IP** z `IPLen = 128`, `Label 1 = 10010`, `Label 2 = 50001` oraz RMAC. W NX-OS `suppress-arp` pod `nve1` obsługuje również **tłumienie IPv6 ND**, odpowiadając lokalnie na NS.'
        },
        {
          term: 'Tranzytowy SVI Dual-Stack L3VNI (`ipv6 forward`) i `/64` Type-5',
          detail: 'Podobnie jak brak `ip forward`, pominięcie **`ipv6 forward`** na `Vlan3001` psuje między-Leafowy IPv6 Symmetric IRB mimo działającego IPv4! Ponadto `vrf context` i `router bgp -> vrf` wymagają `address-family ipv6 unicast` do eksportu `/64` Type-5.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie Solicited-Node Multicast (`ff02::1:ff00:0/104`) w VXLAN',
          detail: 'IPv6 NS używa docelowego MAC `3333.ffxx.xxxx`. Z włączonym `suppress-arp` i wpisem `/128` w cache ND Leaf odpowiada lokalnie komunikatem NA zamiast replikacji przez Type-3 BUM.'
        },
        {
          title: 'Higiena Router Advertisement (RA) i mobilności',
          detail: 'Wszystkie Leafy z `Vlan10` rozgłaszają RA z identycznym `Source Link-Local = fe80::1` i `Source MAC = 0000.2222.3333`, więc hosty nie widzą konfliktów routerów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Pominięcie `fabric forwarding mode anycast-gateway` na IPv6 SVI jednego Leafa uruchamia **Duplicate Address Detection (DAD)** przez `L2VNI 10010`, koliduje z pozostałymi Leafami i oznacza adres jako `DUPLICATE`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed dodaniem IPv6 Anycast Gateway zweryfikuj `ipv6 forward` na `Vlan3001` oraz RT `ipv6 unicast` na testowym VLAN-ie, tworząc `checkpoint pre-ipv6-irb`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Dual-Stack Tenant VRF, tranzytowego SVI i IPv6 Anycast Gateway w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja IPv6 EVPN Type-2 (/128), Type-5 (/64), cache ND i Link-Local Anycast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ipv6 interface Vlan10` podaje `link-local address is fe80::1` ze statusem `VALID` (zero `DUPLICATE`), `show bgp l2vpn evpn` wyświetla `/128` Type-2 i `/64` Type-5 z `L3VNI 50001`, a `show ipv6 route vrf VRF_CORP` routuje przez `nve1`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów IPv4 vs IPv6 Symmetric IRB w NX-OS EVPN',
        headers: ['Mechanizm', 'IPv4 EVPN IRB', 'IPv6 EVPN IRB'],
        rows: [
          ['Protokół rozwiązywania hostów', 'ARP (Broadcast `ffff.ffff.ffff`)', 'ICMPv6 NS/NA (Solicited-Node `3333.ffxx.xxxx`)'],
          ['Tożsamość Anycast GW', 'Globalny `10.10.10.1/24` + `0000.2222.3333`', 'Globalny `/64` + **Jawny `fe80::1 link-local`** + `0000.2222.3333`'],
          ['Parametr tranzytowego SVI (`Vlan3001`)', '`ip forward`', '`ipv6 forward` (dodawany osobno!)'],
          ['Długość trasy hostowej Type-2', '`/32` (32-bitowy IP w Type-2)', '`/128` (128-bitowy IP w Type-2)'],
          ['Prefiks podsieci Type-5', '`/24` przez `address-family ipv4 unicast`', '`/64` przez `address-family ipv6 unicast`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IPv4 Symmetric IRB działa między Leaf-1 i Leaf-2 w `VRF_CORP`, lecz ruch IPv6 między Leafami (`2001:db8:10:10::11 -> 2001:db8:10:20::22`) ginie po cichu',
          causes: [
            'Tranzytowy `interface Vlan3001` ma `ip forward`, ale pominięto `ipv6 forward`.',
            'W `vrf context VRF_CORP` lub `router bgp -> vrf VRF_CORP` brakuje `address-family ipv6 unicast` z `route-target both ... evpn` i `advertise l2vpn evpn`.'
          ],
          resolution: [
            'Dodaj `ipv6 forward` na `interface Vlan3001` i sprawdź `show ipv6 interface Vlan3001`.',
            'Skonfiguruj `address-family ipv6 unicast` w `vrf context` i `router bgp`, a następnie sprawdź `/128` oraz `/64` w `show ipv6 route vrf VRF_CORP`.'
          ]
        },
        {
          symptom: 'SVI `Vlan10` zgłasza IPv6 `fe80::1` lub `2001:db8:10:10::1` w stanie `DUPLICATE`, wyłączając IPv6 na bramie',
          causes: [
            'Na jednym Leafie pominięto `fabric forwarding mode anycast-gateway` na `interface Vlan10`, co wywołało DAD przez `L2VNI 10010`.',
            'Inne urządzenie w `VLAN 10` faktycznie używa `fe80::1`.'
          ],
          resolution: [
            'Włącz `fabric forwarding mode anycast-gateway` i identyczny `anycast-gateway-mac` na każdym Leafie.',
            'Wykonaj `shutdown` / `no shutdown` na `interface Vlan10`, aby wyczyścić flagę `DUPLICATE`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Migracja Dual-Stack IPv4/IPv6 Symmetric IRB i Link-Local Anycast',
        objectives: [
          'Włączyć IPv6 Symmetric IRB w `VRF_CORP` (`L3VNI 50001`) z `ipv6 forward` i jednolitym `fe80::1 link-local`',
          'Zaobserwować trasy `/128` Type-2 i `/64` Type-5 w BGP EVPN obok wpisów IPv4 `/32` oraz `/24`'
        ],
        steps: [
          'Skonfiguruj `ipv6 forward` na `Vlan3001`, `address-family ipv6 unicast` w `vrf context` i `router bgp` oraz `ipv6 address ...` i `fe80::1 link-local` na `Vlan10` (Leaf-1) i `Vlan20` (Leaf-2).',
          'Potwierdź, że `show ipv6 interface Vlan10` pokazuje `fe80::1` `VALID`, a `show bgp l2vpn evpn` przenosi `/128` Type-2 i `/64` Type-5.',
          'Tymczasowo usuń `ipv6 forward` na Leaf-2 `Vlan3001`, obserwując działające IPv4 przy niedziałającym IPv6, a następnie przywróć.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego trzeba jawnie skonfigurować identyczny `ipv6 address fe80::1 link-local` na Anycast SVI każdego Leafa?',
          a: 'B1-B2: Hosty IPv6 używają adresu link-local routera jako bramy domyślnej, więc wszystkie Leafy muszą mieć ten sam link-local dla bezszwowej mobilności. Szczegóły Senior: Bez jawnego `fe80::1` każdy przełącznik wylicza unikalny link-local EUI-64 z własnego MAC, przez co po migracji VM traci bramę.',
          difficulty: 'Foundation'
        },
        {
          q: 'Gdy IPv4 Symmetric IRB działa już w `VRF_CORP`, jakie dwie opcje IPv6 są najczęściej pomijane?',
          a: 'B1-B2: Brak `ipv6 forward` na tranzytowym SVI `Vlan3001` oraz brak RT w `address-family ipv6 unicast` w `vrf context`. Szczegóły Senior: `ip forward` włącza wyłącznie IPv4 na `Vlan3001`; do dekapsulacji IPv6 z `L3VNI 50001` wymagane jest osobne `ipv6 forward`, a także `route-target both ... evpn` pod `address-family ipv6 unicast`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób NX-OS realizuje tłumienie IPv6 Neighbor Discovery wewnątrz VXLAN EVPN?',
          a: 'B1-B2: NX-OS wykorzystuje tę samą dyrektywę `suppress-arp` pod `nve1` do buforowania zdalnych `/128` Type-2 i lokalnego odpowiadania na NS. Szczegóły Senior: Trasy `/128` Type-2 zasilają lokalny cache ARP/ND na Leafie, umożliwiając lokalne odpowiedzi NA zamiast zalewania `3333.ffxx.xxxx`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pominięcie `fabric forwarding mode anycast-gateway` na IPv6 SVI jednego Leafa wywołuje blokadę `DUPLICATE`?',
          a: 'B1-B2: Bez trybu Anycast Gateway przełącznik uruchamia standardowy test DAD przez VXLAN, koliduje z innymi Leafami i wyłącza adres bramy. Szczegóły Senior: `fabric forwarding mode anycast-gateway` wycisza konflikty DAD dla wspólnego IP bramy; bez niego sąsiednie Leafy odpowiadają na DAD NS, blokując SVI jako `DUPLICATE`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 15. evpn5d2b-irb-misconfig-failure-modes
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-irb-misconfig-failure-modes',
    {
      title: 'Режими збоїв конфігурації IRB: відсутній L3VNI, хибний RT, немає ip forward, незбіг MAC і відображень',
      designBrief:
        'Діагностуйте й усувайте шість найнебезпечніших виробничих збоїв EVPN IRB за точними сигнатурами control plane і data plane у Cisco NX-OS 10.4(x).',
      overview:
        'BGP EVPN Symmetric IRB зшиває шість окремих шарів (`vlan -> vn-segment`, `interface Vlan`, `vrf context`, `nve1`, `evpn`, `router bgp`). Пропуск одного рядка рідко викликає помилку CLI — натомість він породжує **тиху чорну діру**, де BGP виглядає `Established`, але пакети гинуть в апаратному конвеєрі. Цей підсумковий модуль привʼязує шість класичних помилок — **відсутній L3VNI**, **хибний RT**, **відсутній `ip forward` на транзитному SVI**, **розбіжний `anycast-gateway-mac`**, **помилковий VLAN-to-VNI** та **відсутній зворотний шлях** — до точних діагностичних команд.',
      keyConcepts: [
        {
          term: 'Сигнатури 1–2: Відсутній L3VNI (`associate-vrf`) проти відсутності `ip forward`',
          detail: 'Без `member vni 50001 associate-vrf` команда `show nve vni 50001` порожня. Коли ж `associate-vrf` є, але забуто `ip forward` на `Vlan3001`, `show ip route vrf VRF_CORP` **виглядає здоровим**, але вхідні пакети `L3VNI 50001` скидаються при декапсуляції.'
        },
        {
          term: 'Сигнатури 3–4: Хибний RT (без `evpn`) проти розбіжного `anycast-gateway-mac`',
          detail: 'Пропуск ключового слова `evpn` у `route-target both 65100:50001 evpn` залишає маршрути в `show bgp l2vpn evpn`, але робить `show ip route vrf VRF_CORP` **порожнім**. Невідповідність `anycast-gateway-mac` ламає трафік одразу після **vMotion** і миттєво виявляється через `show fabric forwarding`.'
        },
        {
          term: 'Сигнатури 5–6: Хибний VLAN-to-VNI проти відсутнього зворотного шляху',
          detail: 'Привʼязка `vlan 10 -> vn-segment 10020` на Leaf-2 змішує або рве L2 (`show vxlan`). **Відсутній зворотний шлях** (забутий `redistribute direct` на Leaf-1, односторонній `import map`) доставляє Echo Request до `Host-A5` (`tcpdump`), але відповіді губляться на зворотному VTEP.'
        }
      ],
      architectureDetails: [
        {
          title: '5-хвилинний чеклист тріажу від Control Plane до Data Plane',
          detail: 'Ізолюйте зверху вниз: (1) **Underlay & NVE Peers:** `show nve peers` (`Up` + RMAC), (2) **VNI Bindings:** `show vxlan` та `show nve vni` (`L2` і `L3 [VRF]` `Up`), (3) **Transit & Anycast SVIs:** `show interface Vlan3001` (`up/up`, `ip forward`) і `show fabric forwarding`, (4) **EVPN RIB -> VRF RIB:** `show bgp l2vpn evpn` -> `show ip route vrf`, (5) **Hardware FIB:** `show forwarding ipv4 route`.'
        },
        {
          title: 'Виявлення односторонньої чорної діри (відсутній зворотний шлях)',
          detail: 'Якщо `ping` із `Host-A1` до `Host-A5` не проходить, перевірте `tcpdump` на `Host-A5`: якщо `Echo Request` прибуває з `SMAC = 0000.2222.3333` і `Host-A5` шле `Echo Reply`, то **прямий шлях на 100% справний**, і проблема суто на зворотному шляху Leaf-2.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перезапускайте в продакшені `interface nve1` (`shutdown` / `no shutdown`) до перевірки `show nve vni` і `show bgp l2vpn evpn`: це одночасно скидає **всі** VNI орендарів на цьому Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед аварійним виправленням `vrf context`, `nve1` або `route-map` під час інциденту P1 зніміть `checkpoint pre-triage-fix`, щоб невдалу гіпотезу можна було миттєво відкотити.'
        }
      ],
      cliTitles: [
        'Комплексний скрипт аудиту EVPN IRB (перевірка 6 режимів збоїв) (Simulated evidence)',
        'Глибока кореляція маршруту й апаратної суміжності для пошуку тихих чорних дір (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Послідовність перевірок одразу вказує точний шар відмови — у `show vxlan` (VLAN-to-VNI), `show nve vni` (L3VNI `associate-vrf`), `show interface Vlan3001` (`ip forward`), `show fabric forwarding` (Anycast MAC) або `show ip route vrf` проти `show bgp l2vpn evpn` (RT чи зворотний Type-5).',
      comparisonTable: {
        title: 'Шість класичних збоїв EVPN IRB: Сигнатура -> Першопричина -> Виправлення',
        headers: ['Режим збою', 'Точний симптом / CLI-сигнатура', 'Першопричина', 'Усунення'],
        rows: [
          ['1. Відсутній L3VNI (`associate-vrf`)', '`show nve vni 50001` порожній; міжлистовий L3 не працює', 'Пропущено `member vni 50001 associate-vrf` на `nve1`', 'Додати `vni 50001` у VRF + `associate-vrf` на `nve1`'],
          ['2. Хибний / відсутній `evpn` RT', 'Маршрут у `show bgp l2vpn evpn`, відсутній у `show ip route vrf`', 'Пропущено `evpn` або різняться `RT`', 'Узгодити `route-target both 65100:50001 evpn` + RR `retain`'],
          ['3. Немає `ip forward` на транзитному SVI', 'Маршрут через NVE є в RIB, але декапсуляція дропає', '`interface Vlan3001` без `ip forward` або `shutdown`', 'Задати `no shutdown` + `ip forward` (+ `ipv6 forward`) на `Vlan3001`'],
          ['4. Розбіжний `anycast-gateway-mac`', 'Локально працює до vMotion; потім ARP-флап або дроп', 'MAC у `show fabric forwarding` різний на Leaf', 'Стандартизувати `fabric forwarding anycast-gateway-mac` скрізь'],
          ['5. Хибний VLAN-to-VNI', 'VLAN 10 потрапляє у VLAN 20 або рветься L2', '`vlan 10` має хибний `vn-segment` на одному Leaf', 'Вирівняти `vlan <id> -> vn-segment <vni>` у `show vxlan`'],
          ['6. Відсутній зворотний шлях', 'Echo доходить (`tcpdump`), але відповіді не повертаються', 'Немає `redistribute direct` Type-5 або кривий `import map`', 'Експортувати зворотний `/24` Type-5 і перевірити VRF RIB обох сторін']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Міжлистовий пінг у `VRF_CORP` падає; `show bgp l2vpn evpn` та `show ip route vrf VRF_CORP` на Leaf-1 показують `10.10.20.22` через `10.255.1.12 segid: 50001`',
          causes: [
            'Транзитний SVI `interface Vlan3001` на Leaf-2 у стані `shutdown` або без `ip forward` (дропає трафік після декапсуляції `L3VNI 50001`).',
            'Зворотний шлях із Leaf-2 до Leaf-1 зламаний через відсутній `redistribute direct` або `ip forward` на Leaf-1.'
          ],
          resolution: [
            'Перевірте `show interface Vlan3001` на ОБОХ Leaf-1 і Leaf-2 (`up/up` + `IP Forward feature is enabled`).',
            'Виконайте `show ip route 10.10.10.11 vrf VRF_CORP` на Leaf-2, щоб упевнитися у зворотному маршруті до `10.255.1.11` через `segid: 50001`.'
          ]
        },
        {
          symptom: 'Хост `10.10.10.11` пінгує `10.10.10.1` на Leaf-1, втрачає звʼязок одразу після vMotion на Leaf-2 і відновлюється через 4 хвилини',
          causes: [
            'На Leaf-2 SVI `Vlan10` не має `fabric forwarding mode anycast-gateway` (видає BIA MAC) або має інший `anycast-gateway-mac`.',
            'Кеш ARP хоста утримував MAC `0000.2222.3333` до закінчення 240-секундного таймауту ОС.'
          ],
          resolution: [
            'Перевірте `show fabric forwarding` на Leaf-1 і Leaf-2, забезпечивши однаковий `0000.2222.3333` та режим `Anycast-Gateway` на `Vlan10`.',
            'Перевірте `show bgp l2vpn evpn | include 10.10.10.1` щодо відсутності витоку BIA MAC шлюзу.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інʼєкція несправностей по всіх 6 режимах збою EVPN IRB',
        objectives: [
          'Зімітувати та діагностувати кожну з 6 помилок (`відсутній L3VNI`, `хибний RT`, `немає ip forward`, `розбіжний DAG MAC`, `хибний vn-segment`, `відсутній зворотний Type-5`)',
          'Сформувати 6-командний чеклист NX-OS, що ізолює збій менш ніж за 60 секунд'
        ],
        steps: [
          'По черзі ламайте по одному параметру на Leaf-2 (`Vlan3001 no ip forward`, хибний `RT`, інший `anycast-gateway-mac`, невірний `vn-segment`, вимкнений `redistribute direct`, видалений `associate-vrf`).',
          'Фіксуйте точну зміну у `show nve vni`, `show bgp l2vpn evpn`, `show ip route vrf VRF_CORP`, `show fabric forwarding` та `show interface Vlan3001`.',
          'Усувайте кожен збій і підтверджуйте повне відновлення Symmetric IRB.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо `show bgp l2vpn evpn` отримує віддалений Type-2 `/32` від Leaf-2, чому `show ip route vrf VRF_CORP` на Leaf-1 може лишатися порожнім?',
          a: 'B1-B2: Або Route Target VRF не збігається (чи пропущено ключове слово `evpn`), або `import map` відхилив маршрут. Деталі Senior: BGP приймає EVPN NLRI у глобальну таблицю L2VPN EVPN незалежно від локальних VRF; у VRF RIB маршрут потрапляє лише за точного збігу `route-target import 65100:50001 evpn` та дозволу `import map`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Ви бачите `10.10.20.22/32` і в `show bgp l2vpn evpn`, і в `show ip route vrf VRF_CORP` на Leaf-1 (`segid: 50001`), але пінг до `Host-A5` не йде. Яка головна підозра на Leaf-2?',
          a: 'B1-B2: На транзитному SVI `Vlan3001` Leaf-2 відсутній `ip forward` або SVI вимкнений, або ж зламаний зворотний шлях із Leaf-2 до Leaf-1. Деталі Senior: Справна RIB на Leaf-1 свідчить про коректний експорт із Leaf-2, переносячи фокус на data plane (`Vlan3001` без `ip forward`, `autostate`, RMAC) чи зворотну RIB Leaf-2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбудеться, якщо інженер помилково привʼяже `vlan 10 -> vn-segment 10020` на Leaf-2, тоді як Leaf-1 має `vlan 10 -> vn-segment 10010`?',
          a: 'B1-B2: Хости VLAN 10 на Leaf-2 по L2 потраплять у VLAN 20 (`10020`) на Leaf-1, змішавши дві різні підмережі й поламавши ARP/IP. Деталі Senior: Оскільки VXLAN несе 24-бітний VNI (`10020`), Leaf-2 інкапсулює локальний VLAN 10 у `10020`, доставляючи кадри в мостовий домен VLAN 20 на Leaf-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому збій `Host-A1 -> Host-A5` одразу після живого VM vMotion вказує безпосередньо на `fabric forwarding anycast-gateway-mac` або `fabric forwarding mode anycast-gateway`?',
          a: 'B1-B2: ВМ зберігає старий Anycast Gateway MAC у кеші ARP, тож якщо новий Leaf має інший MAC шлюзу або вимкнений режим Anycast, пакети до шлюзу губляться. Деталі Senior: Живий vMotion не скидає ARP-таблицю гостьової ОС (`10.10.10.1 -> 0000.2222.3333`), тому за відсутності `0000.2222.3333` на цільовому Leaf кадри до шлюзу відкидаються до таймауту ARP.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Tryby awarii konfiguracji IRB: brakujący L3VNI, błędny RT, brak ip forward, niezgodność MAC i mapowań',
      designBrief:
        'Diagnozuj i naprawiaj sześć najgroźniejszych awarii produkcyjnych EVPN IRB za pomocą jednoznacznych sygnatur control plane i data plane w Cisco NX-OS 10.4(x).',
      overview:
        'BGP EVPN Symmetric IRB spina sześć odrębnych warstw konfiguracji (`vlan -> vn-segment`, `interface Vlan`, `vrf context`, `nve1`, `evpn`, `router bgp`). Brak jednej linii rzadko wywołuje błąd CLI — zamiast tego tworzy **cichą czarną dziurę**, gdzie BGP wygląda na `Established`, lecz pakiety giną w sprzęcie. Ten moduł podsumowujący mapuje sześć klasycznych błędów — **brakujący L3VNI**, **błędny RT**, **brak `ip forward` na tranzytowym SVI**, **niezgodny `anycast-gateway-mac`**, **złe mapowanie VLAN-to-VNI** oraz **brak ścieżki powrotnej** — do dokładnych poleceń diagnostycznych.',
      keyConcepts: [
        {
          term: 'Sygnatury 1–2: Brakujący L3VNI (`associate-vrf`) vs brak `ip forward` na tranzytowym SVI',
          detail: 'Bez `member vni 50001 associate-vrf` polecenie `show nve vni 50001` jest puste. Gdy zaś `associate-vrf` istnieje, lecz pominięto `ip forward` na `Vlan3001`, `show ip route vrf VRF_CORP` **wygląda zdrowo**, a mimo to przychodzące pakiety `L3VNI 50001` są porzucane przy dekapsulacji.'
        },
        {
          term: 'Sygnatury 3–4: Błędny RT (bez `evpn`) vs niezgodny `anycast-gateway-mac`',
          detail: 'Pominięcie słowa `evpn` w `route-target both 65100:50001 evpn` zostawia trasy w `show bgp l2vpn evpn`, ale pozostawia `show ip route vrf VRF_CORP` **pustym**. Niezgodność `anycast-gateway-mac` psuje ruch tuż po **vMotion** i jest od razu widoczna w `show fabric forwarding`.'
        },
        {
          term: 'Sygnatury 5–6: Złe mapowanie VLAN-to-VNI vs brak ścieżki powrotnej',
          detail: 'Zmapowanie `vlan 10 -> vn-segment 10020` na Leaf-2 miesza lub zrywa L2 (`show vxlan`). **Brak ścieżki powrotnej** (brak `redistribute direct` na Leaf-1, jednostronny `import map`) dostarcza Echo Request do `Host-A5` (`tcpdump`), lecz odpowiedzi giną na powrotnym VTEP.'
        }
      ],
      architectureDetails: [
        {
          title: '5-minutowa checklista triage od Control Plane do Data Plane',
          detail: 'Izoluj od góry w dół: (1) **Underlay i NVE Peers:** `show nve peers` (`Up` + RMAC), (2) **Powiązania VNI:** `show vxlan` oraz `show nve vni` (`L2` i `L3 [VRF]` `Up`), (3) **Transit i Anycast SVI:** `show interface Vlan3001` (`up/up`, `ip forward`) i `show fabric forwarding`, (4) **EVPN RIB -> VRF RIB:** `show bgp l2vpn evpn` -> `show ip route vrf`, (5) **Sprzętowy FIB:** `show forwarding ipv4 route`.'
        },
        {
          title: 'Wykrywanie cichej jednostronnej czarnej dziury (brak ścieżki powrotnej)',
          detail: 'Gdy `ping` z `Host-A1` do `Host-A5` zawodzi, sprawdź `tcpdump` na `Host-A5`: jeśli `Echo Request` dociera z `SMAC = 0000.2222.3333`, a `Host-A5` wysyła `Echo Reply`, to **ścieżka w przód jest w 100% sprawna**, a problem leży po stronie powrotu z Leaf-2.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie restartuj produkcyjnie `interface nve1` (`shutdown` / `no shutdown`) przed sprawdzeniem `show nve vni` i `show bgp l2vpn evpn`: zrywa to jednocześnie **wszystkie** VNI najemców na tym Leafie.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed awaryjnymi poprawkami `vrf context`, `nve1` czy `route-map` podczas incydentu P1 wykonaj `checkpoint pre-triage-fix`, aby móc błyskawicznie cofnąć nieudaną hipotezę.'
        }
      ],
      cliTitles: [
        'Kompleksowy skrypt audytu EVPN IRB (weryfikacja 6 trybów awarii) (Simulated evidence)',
        'Głęboka korelacja trasy i sąsiedztwa sprzętowego do izolacji cichych czarnych dziur (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Sekwencja audytu natychmiast wskazuje błędną warstwę — w `show vxlan` (VLAN-to-VNI), `show nve vni` (L3VNI `associate-vrf`), `show interface Vlan3001` (`ip forward`), `show fabric forwarding` (Anycast MAC) lub `show ip route vrf` vs `show bgp l2vpn evpn` (RT albo brak powrotnego Type-5).',
      comparisonTable: {
        title: 'Sześć klasycznych awarii EVPN IRB: Sygnatura -> Przyczyna -> Naprawa',
        headers: ['Tryb awarii', 'Dokładny objaw / sygnatura CLI', 'Przyczyna źródłowa', 'Rozwiązanie'],
        rows: [
          ['1. Brakujący L3VNI (`associate-vrf`)', '`show nve vni 50001` pusty; L3 między Leafami nie działa', 'Brak `member vni 50001 associate-vrf` na `nve1`', 'Dodać `vni 50001` w VRF + `associate-vrf` na `nve1`'],
          ['2. Błędny / brakujący `evpn` RT', 'Trasa w `show bgp l2vpn evpn`, brak w `show ip route vrf`', 'Pominięto `evpn` lub niezgodne wartości `RT`', 'Uzgodnić `route-target both 65100:50001 evpn` + RR `retain`'],
          ['3. Brak `ip forward` na tranzytowym SVI', 'Trasa przez NVE jest w RIB, lecz dekapsulacja porzuca', '`interface Vlan3001` bez `ip forward` lub `shutdown`', 'Ustawić `no shutdown` + `ip forward` (+ `ipv6 forward`) na `Vlan3001`'],
          ['4. Niezgodny `anycast-gateway-mac`', 'Lokalnie działa do vMotion; potem flap ARP lub drop', 'MAC w `show fabric forwarding` różni się między Leafami', 'Ujednolicić `fabric forwarding anycast-gateway-mac` wszędzie'],
          ['5. Błędny VLAN-to-VNI', 'VLAN 10 wpada do VLAN 20 lub zrywa L2', '`vlan 10` ma błędny `vn-segment` na jednym Leafie', 'Wyrównać `vlan <id> -> vn-segment <vni>` w `show vxlan`'],
          ['6. Brak ścieżki powrotnej', 'Echo dociera (`tcpdump`), odpowiedzi nie wracają', 'Brak `redistribute direct` Type-5 lub zły `import map`', 'Eksportować powrotne `/24` Type-5 i sprawdzić VRF RIB obu stron']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ping między Leafami w `VRF_CORP` zawodzi; `show bgp l2vpn evpn` i `show ip route vrf VRF_CORP` na Leaf-1 pokazują `10.10.20.22` przez `10.255.1.12 segid: 50001`',
          causes: [
            'Tranzytowy SVI `interface Vlan3001` na Leaf-2 jest w stanie `shutdown` lub bez `ip forward` (odrzuca ruch po dekapsulacji `L3VNI 50001`).',
            'Ścieżka powrotna z Leaf-2 do Leaf-1 jest zerwana przez brak `redistribute direct` lub `ip forward` na Leaf-1.'
          ],
          resolution: [
            'Sprawdź `show interface Vlan3001` na OBU Leaf-1 i Leaf-2 (`up/up` + `IP Forward feature is enabled`).',
            'Wykonaj `show ip route 10.10.10.11 vrf VRF_CORP` na Leaf-2, potwierdzając trasę powrotną do `10.255.1.11` przez `segid: 50001`.'
          ]
        },
        {
          symptom: 'Host `10.10.10.11` pinguje `10.10.10.1` na Leaf-1, traci łączność zaraz po vMotion na Leaf-2 i odzyskuje ją po 4 minutach',
          causes: [
            'Na Leaf-2 SVI `Vlan10` nie ma `fabric forwarding mode anycast-gateway` (używa BIA MAC) albo ma inny `anycast-gateway-mac`.',
            'Pamięć ARP hosta trzymała MAC `0000.2222.3333` do wygaśnięcia 240-sekundowego timera ARP w OS.'
          ],
          resolution: [
            'Sprawdź `show fabric forwarding` na Leaf-1 i Leaf-2, wymuszając identyczny `0000.2222.3333` i tryb `Anycast-Gateway` na `Vlan10`.',
            'Sprawdź `show bgp l2vpn evpn | include 10.10.10.1` pod kątem braku wycieku BIA MAC bramy.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wstrzykiwanie błędów dla wszystkich 6 trybów awarii EVPN IRB',
        objectives: [
          'Zasymulować i zdiagnozować każdy z 6 błędów (`brak L3VNI`, `błędny RT`, `brak ip forward`, `niezgodny DAG MAC`, `zły vn-segment`, `brak powrotnego Type-5`)',
          'Zbudować 6-poleceniową checklistę NX-OS izolującą awarię w mniej niż 60 sekund'
        ],
        steps: [
          'Kolejno wprowadzaj po jednym błędzie na Leaf-2 (`Vlan3001 no ip forward`, błędny `RT`, inny `anycast-gateway-mac`, zły `vn-segment`, wyłączone `redistribute direct`, usunięte `associate-vrf`).',
          'Rejestruj dokładną zmianę w `show nve vni`, `show bgp l2vpn evpn`, `show ip route vrf VRF_CORP`, `show fabric forwarding` i `show interface Vlan3001`.',
          'Napraw każdą usterkę i potwierdź pełne przywrócenie Symmetric IRB.'
        ]
      },
      interviewQA: [
        {
          q: 'Jeśli `show bgp l2vpn evpn` odbiera zdalną trasę Type-2 `/32` od Leaf-2, dlaczego `show ip route vrf VRF_CORP` na Leaf-1 może pozostać puste?',
          a: 'B1-B2: Albo Route Target VRF nie pasuje (lub pominięto słowo kluczowe `evpn`), albo `import map` odrzucił trasę. Szczegóły Senior: BGP przyjmuje EVPN NLRI do globalnej tablicy L2VPN EVPN niezależnie od lokalnych VRF; do VRF RIB trasa trafia wyłącznie po dopasowaniu `route-target import 65100:50001 evpn` oraz przejściu `import map`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Widzisz `10.10.20.22/32` zarówno w `show bgp l2vpn evpn`, jak i w `show ip route vrf VRF_CORP` na Leaf-1 (`segid: 50001`), lecz ping do `Host-A5` nie przechodzi. Jaki jest główny podejrzany na Leaf-2?',
          a: 'B1-B2: Na tranzytowym SVI `Vlan3001` Leaf-2 brakuje `ip forward` lub SVI jest wyłączony, albo zerwana jest ścieżka powrotna z Leaf-2 do Leaf-1. Szczegóły Senior: Zdrowy RIB na Leaf-1 dowodzi poprawnego eksportu z Leaf-2, wskazując na płaszczyznę danych (`Vlan3001` bez `ip forward`, `autostate`, RMAC) lub powrotny RIB na Leaf-2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli inżynier omyłkowo zmapuje `vlan 10 -> vn-segment 10020` na Leaf-2, podczas gdy Leaf-1 ma `vlan 10 -> vn-segment 10010`?',
          a: 'B1-B2: Hosty z VLAN 10 na Leaf-2 trafią po L2 do VLAN 20 (`10020`) na Leaf-1, mieszając dwie różne podsieci i psując ARP/IP. Szczegóły Senior: Ponieważ VXLAN przenosi 24-bitowy VNI (`10020`), Leaf-2 enkapsuluje lokalny VLAN 10 w `10020`, dostarczając ramki do domeny mostowej VLAN 20 na Leaf-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego awaria `Host-A1 -> Host-A5` natychmiast po migracji VM vMotion wskazuje bezpośrednio na `fabric forwarding anycast-gateway-mac` lub `fabric forwarding mode anycast-gateway`?',
          a: 'B1-B2: VM zachowuje stary Anycast Gateway MAC w pamięci ARP, więc jeśli nowy Leaf ma inny MAC bramy lub wyłączony tryb Anycast, pakiety do bramy są porzucane. Szczegóły Senior: Żywy vMotion nie czyści tablicy ARP systemu gościa (`10.10.10.1 -> 0000.2222.3333`), więc przy braku `0000.2222.3333` na docelowym Leafie ramki do bramy giną aż do wygaśnięcia ARP.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
