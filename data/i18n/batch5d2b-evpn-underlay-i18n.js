// Batch 5D.2B Cisco VXLAN & BGP EVPN Fabric Engineering — Module B Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Category registration is owned by architecture-i18n; this file registers ONLY subcategory and topics.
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
    'evpn-underlay-engineering',
    {
      name: 'Інженерія Underlay для VXLAN EVPN',
      summary:
        'Інженерія IP-underlay Spine-Leaf для VXLAN BGP EVPN на Cisco Nexus 9000: адресація /31 за RFC 3021, розділення loopback-інтерфейсів і збереження маршрутів /32, OSPFv2/v3, IS-IS Level-2, Two-AS проти Multi-AS eBGP, хешування ECMP і поляризація, апаратний BFD, наскрізний Jumbo MTU, плавний дренаж, мультикаст PIM/Anycast-RP/BiDir, вибір протоколу та діагностика часткових збоїв.'
    },
    {
      name: 'Inżynieria Underlay dla VXLAN EVPN',
      summary:
        'Inżynieria IP underlay Spine-Leaf dla VXLAN BGP EVPN na Cisco Nexus 9000: adresacja /31 według RFC 3021, rozdzielenie interfejsów loopback i zachowanie tras /32, OSPFv2/v3, IS-IS Level-2, Two-AS vs Multi-AS eBGP, haszowanie ECMP i polaryzacja, sprzętowy BFD, spójne Jumbo MTU, kontrolowany drenaż, multicast PIM/Anycast-RP/BiDir, wybór protokołu oraz diagnostyka częściowych awarii.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-ul-p2p-31-addressing
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-p2p-31-addressing',
    {
      title: 'Маршрутизоване зʼєднання Spine-Leaf P2P: адресація /31 (RFC 3021) проти /30 та ризики unnumbered',
      designBrief:
        'Спроєктуйте детерміновані L3 point-to-point фабрики Spine-Leaf на NX-OS із підмережами /31 за RFC 3021 для вдвічі економнішого використання IP без операційних пасток IP unnumbered.',
      overview:
        'У фабриці Clos Spine-Leaf кожен Leaf зʼєднується з кожним Spine виділеними маршрутизованими інтерфейсами point-to-point (P2P) — без комутованих транків чи транзитних SVI — щоб повністю виключити Spanning Tree із ядра фабрики. Тоді як кампусні інженери за звичкою нарізають `/30` (втрачаючи два службових адреси на кожному лінку), великі фабрики EVPN застосовують **RFC 3021 `/31`** для скорочення витрат IP удвічі або розглядають **IP unnumbered** (`ip unnumbered loopback0`), що несе серйозні операційні застереження.',
      keyConcepts: [
        {
          term: 'Виділення /31 point-to-point за RFC 3021',
          detail: 'RFC 3021 скасовує резервування адреси мережі та broadcast на двовузлових лінках: обидві адреси `.0` і `.1` є валідними хостовими. Одна підмережа `/24` дає 128 лінків Spine-Leaf замість 64 `/30` без жодного штрафу в апаратному пересиланні Nexus 9000 Cloud Scale.'
        },
        {
          term: 'Маршрутизовані порти (`no switchport`) проти транзитних SVI',
          detail: 'Аплінки Spine-Leaf мають працювати як нативні L3 порти (`no switchport`), а не транкові VLAN SVI. Нативні L3 порти усувають залежність від бази VLAN/STP, запобігають петлям L2 при помилці комутації та миттєво привʼязують збій до фізичного втрачання носія.'
        },
        {
          term: 'Компроміси IP unnumbered (`ip unnumbered loopback0`)',
          detail: 'Unnumbered-інтерфейси позичають IP із `loopback0` і покладаються на IGP або BGP unnumbered (RFC 5549/8950) через IPv6 Link-Local. Хоча в RIB зникають транзитні префікси P2P, діагностика через `traceroute`, точковий `ping`, кореляція SNMP і ACL по лінках значно ускладнюються.'
        },
        {
          term: 'Детермінований алгоритмічний IP-план',
          detail: 'Призначайте пари `/31` детерміновано за ID Spine і Leaf (наприклад, лінки Spine-1 у `10.10.1.0/24`, парна `.0` на Spine, непарна `.1` на Leaf), щоб інженер одразу визначав обидва кінці за одним записом syslog чи traceroute.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка broadcast і directed broadcasts',
          detail: 'Оскільки `/31` не має broadcast-адреси за RFC 3021, протоколи з IPv4-широкомовленням не працюють на `/31`. Проте IGP (OSPF, IS-IS) і PIM використовують link-local multicast (`224.0.0.5`, `224.0.0.13`) або L2 multicast, а BGP працює через unicast TCP, тому `/31` сумісний нативно.'
        },
        {
          title: 'Прозорість ICMP traceroute та моніторингу',
          detail: 'Із явною адресацією `/31` кожен крок ECMP на Spine повертає унікальну IP-адресу джерела в ICMP Time Exceeded, дозволяючи точно виявити проблемне волокно Spine-Leaf. Unnumbered-інтерфейси відповідають адресою `loopback0`, приховуючи конкретний фізичний порт.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте `/31` з одного боку лінка і `/30` з іншого: різні маски створюють асиметрію ARP/proxy-ARP або блокують сусідство OSPF (`netmask mismatch`). Також уникайте IP unnumbered із OSPF на NX-OS, якщо команда залежить від інтерфейсного NetFlow/sFlow чи класичного IPAM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Переадресація живих P2P-лінків із `/30` на `/31` перериває трафік на конкретному лінку. Спочатку виконайте дренаж (`ip ospf cost 65535` або BGP `shutdown`), створіть `checkpoint pre-p2p-reip`, мігруйте по одному Spine, поки інші несуть 100% ECMP, і тримайте `rollback running-config checkpoint pre-p2p-reip`.'
        }
      ],
      cliTitles: [
        'Конфігурація маршрутизованих P2P інтерфейсів /31 за RFC 3021 на Spine та Leaf (Simulated evidence)',
        'Перевірка суміжності P2P /31, ARP і traceroute (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface brief` показує `10.10.1.1` у стані `protocol-up/link-up/admin-up`, `show ip arp 10.10.1.0` коректно розвʼязує MAC Spine, а `ping 10.10.1.0 df-bit packet-size 9188` проходить без фрагментації.',
      comparisonTable: {
        title: 'Моделі адресації P2P Spine-Leaf: /30 проти RFC 3021 /31 проти IP Unnumbered',
        headers: ['Параметр', 'Підмережа /30', 'Адресація /31 (RFC 3021)', 'IP Unnumbered (loopback0)'],
        rows: [
          ['Витрати IP на лінк', '4 адреси IPv4 (50% втрат)', '2 адреси IPv4 (0% втрат)', '0 транзитних P2P адрес IPv4'],
          ['Лінків на блок /24', '64 лінки', '128 лінків', 'Необмежено (повторно використовує loopback0)'],
          ['Деталізація traceroute', 'Унікальний IP на кожен лінк', 'Унікальний IP на кожен лінк', 'Неоднозначна (лише loopback0)'],
          ['Підтримка OSPF/IS-IS/eBGP', 'Універсальна', 'Універсальна на сучасному NX-OS', 'Вимагає OSPF/IS-IS або BGP RFC 5549'],
          ['Операційна складність', 'Низька (звична)', 'Низька (стандарт ЦОД)', 'Вища (складніша діагностика лінка)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'OSPF зависає в стані EXSTART або не доходить до FULL на новому лінку /31 Spine-Leaf',
          causes: [
            'На одному боці налаштовано `/30` (`10.10.1.1/30`), а на іншому `/31` (`10.10.1.0/31`), що зриває перевірку маски OSPF.',
            'Інтерфейс залишився в L2-режимі `switchport` із SVI замість `no switchport` або не збігається MTU.'
          ],
          resolution: [
            'Перевірте `show running-config interface Ethernet1/49` на обох вузлах: однакові `no switchport`, маска `/31` і `mtu 9216`.',
            'Перегляньте `show ip ospf neighbors detail` та `show ip ospf interface Ethernet1/49` на наявність розбіжностей маски чи MTU.'
          ]
        },
        {
          symptom: 'Застаріла NMS або ACL фаєрвола/TACACS блокує SSH чи ping із адрес .0 або .1 інтерфейсу /31',
          causes: [
            'Старий скрипт IPAM або ACL помилково вважає адресу `.0` неприпустимою адресою мережі.',
            'Інструмент моніторингу опитує транзитні P2P IP замість виділеного `/32` management або `loopback0`.'
          ],
          resolution: [
            'Привʼяжіть джерела сервісів (`ip tacacs source-interface loopback0`, `logging source-interface loopback0`), щоб менеджмент не виходив із лінків `/31`.',
            'Позначте транзитні блоки Spine-Leaf у системі IPAM як пули RFC 3021 `/31`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Алгоритмічний IP-план RFC 3021 /31 для Spine-Leaf',
        objectives: [
          'Спроєктувати безколізійну матрицю `/31` для 4 Spine і 16 Leaf',
          'Перевірити доступність маршрутизованих P2P `/31` та проходження jumbo-кадрів на NX-OS'
        ],
        steps: [
          'Виділіть `10.10.<spine_id>.0/24` на кожен Spine і розрахуйте пари `/31` для Leaf-1..Leaf-16 (усього 64 лінки).',
          'Налаштуйте `no switchport`, `mtu 9216` та `/31` IP між Spine-1 і Leaf-1.',
          'Виконайте `ping ... df-bit packet-size 9188` через `/31` і поясніть, чому TACACS/syslog/BGP мають використовувати loopback-джерела.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому адресація /31 за RFC 3021 працює на лінках Spine-Leaf без broadcast-адреси?',
          a: 'B1-B2: На лінку точка-точка є лише два маршрутизатори, тому широкомовна адреса для пошуку кількох хостів не потрібна. Деталі Senior: На двоточковому зʼєднанні кожен кадр на дроті апріорі призначений єдиному сусіду. OSPF та IS-IS застосовують link-local multicast або L2-кадри, а BGP працює через unicast TCP, тому відмова від мережевої/broadcast-адрес подвоює щільність лінків у `/24`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що станеться, якщо на Spine налаштувати `/31`, а на Leaf — `/30` на одному лінку?',
          a: 'B1-B2: Комутатори не погодяться щодо маски підмережі, і протокол маршрутизації не підніме сусідство. Деталі Senior: OSPF вкладає маску в Hello-пакети й відкидає сусідство при її розбіжності; прямий eBGP може зазнати збою ARP або перевірки next-hop через накладення адреси `.0`. Навіть якщо частковий ping проходить, control plane не працює.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому великі підприємства часто обирають RFC 3021 /31 замість IP unnumbered для underlay VXLAN на NX-OS?',
          a: 'B1-B2: Лінки `/31` дають кожному кабелю власний IP, що значно спрощує пошук несправностей. Деталі Senior: Із `/31` кожен хоп у `traceroute`, потоки телеметрії та ICMP-помилки вказують на точний лінк Spine-Leaf із втратами. IP unnumbered ховає ідентичність портів за `loopback0` і ускладнює IPAM та ACL, економлячи лише приватний простір RFC 1918.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому лінки underlay Spine-Leaf мають використовувати маршрутизовані порти `no switchport`, а не транкові VLAN SVI?',
          a: 'B1-B2: Маршрутизовані порти повністю прибирають Spanning Tree і ризик L2-петель із ядра фабрики. Деталі Principal: Транковий SVI затягує underlay у домени STP, бази VLAN і MAC-таблиць. Помилка перекомутації здатна зʼєднати транзитні VLAN між Leaf, тоді як `no switchport` ізолює порт на L3 RIB із миттєвою апаратною реакцією на втрату лінка.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Trasowane połączenia Spine-Leaf P2P: adresacja /31 (RFC 3021) vs /30 oraz pułapki unnumbered',
      designBrief:
        'Zaprojektuj deterministyczne połączenia L3 point-to-point Spine-Leaf na NX-OS z podsieciami /31 według RFC 3021, aby o połowę zmniejszyć zużycie adresów IP bez pułapek operacyjnych IP unnumbered.',
      overview:
        'W fabryce Clos Spine-Leaf każdy Leaf łączy się z każdym Spine dedykowanymi interfejsami trasowanymi point-to-point (P2P) — nigdy trunkami czy tranzytowymi SVI — aby całkowicie wyeliminować Spanning Tree z rdzenia sieci. Podczas gdy inżynierowie kampusowi z przyzwyczajenia dzielą adresy na `/30` (marnując połowę puli), duże fabryki EVPN stosują **RFC 3021 `/31`**, redukując zużycie adresów o 50%, lub rozważają **IP unnumbered** (`ip unnumbered loopback0`), które niesie istotne zastrzeżenia operacyjne.',
      keyConcepts: [
        {
          term: 'Przydział /31 point-to-point według RFC 3021',
          detail: 'RFC 3021 znosi rezerwację adresu sieci i rozgłoszeniowego na łączach dwupunktowych: zarówno `.0`, jak i `.1` są poprawnymi adresami hostów. Jedna podsieć `/24` daje 128 łącz Spine-Leaf zamiast 64 `/30` bez żadnego narzutu w układach Nexus 9000 Cloud Scale.'
        },
        {
          term: 'Porty trasowane (`no switchport`) vs tranzytowe SVI',
          detail: 'Łącza Spine-Leaf muszą pracować jako natywne porty L3 (`no switchport`), a nie trunkowane VLAN SVI. Natywne porty L3 eliminują zależności od STP i bazy VLAN, zapobiegają pętlom L2 przy błędzie okablowania oraz wiążą awarię bezpośrednio z utratą nośnika.'
        },
        {
          term: 'Kompromisy IP unnumbered (`ip unnumbered loopback0`)',
          detail: 'Interfejsy unnumbered pożyczają adres z `loopback0` i opierają się na IGP lub BGP unnumbered (RFC 5549/8950) przez IPv6 Link-Local. Choć z tablicy RIB znikają prefiksy tranzytowe P2P, diagnostyka `traceroute`, celowany `ping`, korelacja SNMP oraz reguły ACL per łącze stają się wyraźnie trudniejsze.'
        },
        {
          term: 'Deterministyczny algorytmiczny plan IP',
          detail: 'Przypisuj pary `/31` deterministycznie według ID Spine i Leaf (np. łącza Spine-1 w `10.10.1.0/24`, parzysty `.0` na Spine, nieparzysty `.1` na Leaf), dzięki czemu operator od razu rozpoznaje oba końce na podstawie pojedynczego logu syslog lub traceroute.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie rozgłoszeń i directed broadcasts',
          detail: 'Ponieważ `/31` nie ma adresu broadcast według RFC 3021, protokoły wymagające rozgłoszeń IPv4 nie działają na `/31`. Natomiast IGP (OSPF, IS-IS) i PIM używają multicastu link-local (`224.0.0.5`, `224.0.0.13`) lub L2, a BGP korzysta z unicast TCP — pełna zgodność z `/31`.'
        },
        {
          title: 'Przejrzystość ICMP traceroute i monitoringu',
          detail: 'Przy jawnej adresacji `/31` każdy przeskok ECMP na Spine zwraca unikalny adres źródłowy w komunikatach ICMP Time Exceeded, co pozwala precyzyjnie wskazać wadliwe włókno Spine-Leaf. Interfejsy unnumbered odpowiadają adresem `loopback0`, maskując konkretny port fizyczny.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj `/31` po jednej stronie łącza i `/30` po drugiej: niezgodność masek powoduje anomalie ARP/proxy-ARP lub zrywa sąsiedztwo OSPF (`netmask mismatch`). Unikaj też IP unnumbered z OSPF w NX-OS, jeśli narzędzia operacyjne wymagają per-interfejsowego NetFlow/sFlow lub klasycznej walidacji IPAM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zmiana adresacji żywych łącz P2P z `/30` na `/31` przerywa ruch na danym łączu. Najpierw wykonaj drenaż (`ip ospf cost 65535` lub BGP `shutdown`), zapisz `checkpoint pre-p2p-reip`, migruj kolejno płaszczyzny Spine przy zachowaniu 100% obciążenia na pozostałych i zachowaj `rollback running-config checkpoint pre-p2p-reip`.'
        }
      ],
      cliTitles: [
        'Konfiguracja trasowanych interfejsów P2P /31 (RFC 3021) na Spine i Leaf (Simulated evidence)',
        'Weryfikacja sąsiedztwa P2P /31, tablicy ARP i traceroute (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface brief` pokazuje `10.10.1.1` w stanie `protocol-up/link-up/admin-up`, `show ip arp 10.10.1.0` poprawnie rozwiązuje MAC przełącznika Spine, a `ping 10.10.1.0 df-bit packet-size 9188` przechodzi bez fragmentacji.',
      comparisonTable: {
        title: 'Modele adresacji P2P Spine-Leaf: /30 vs RFC 3021 /31 vs IP Unnumbered',
        headers: ['Cecha', 'Podsieć /30', 'Adresacja /31 (RFC 3021)', 'IP Unnumbered (loopback0)'],
        rows: [
          ['Zużycie IP na łącze', '4 adresy IPv4 (50% straty)', '2 adresy IPv4 (0% straty)', '0 tranzytowych adresów P2P IPv4'],
          ['Łączy w bloku /24', '64 łącza', '128 łącz', 'Bez limitu (współdzieli loopback0)'],
          ['Czytelność traceroute', 'Unikalny IP na każde łącze', 'Unikalny IP na każde łącze', 'Niejednoznaczna (tylko loopback0)'],
          ['Wsparcie OSPF/IS-IS/eBGP', 'Uniwersalne', 'Uniwersalne w nowoczesnym NX-OS', 'Wymaga OSPF/IS-IS lub BGP RFC 5549'],
          ['Złożoność operacyjna', 'Niska (znana)', 'Niska (standard Data Center)', 'Wyższa (trudniejsza analiza per łącze)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'OSPF zatrzymuje się w stanie EXSTART lub nie osiąga FULL na nowym łączu /31 Spine-Leaf',
          causes: [
            'Jedna strona ma maskę `/30` (`10.10.1.1/30`), a druga `/31` (`10.10.1.0/31`), co powoduje odrzucenie weryfikacji maski OSPF.',
            'Interfejs pozostał w trybie L2 `switchport` z SVI zamiast `no switchport` lub występuje niezgodność MTU.'
          ],
          resolution: [
            'Sprawdź `show running-config interface Ethernet1/49` po obu stronach pod kątem zgodności `no switchport`, maski `/31` oraz `mtu 9216`.',
            'Zweryfikuj `show ip ospf neighbors detail` i `show ip ospf interface Ethernet1/49` pod kątem błędów maski lub MTU.'
          ]
        },
        {
          symptom: 'Starszy system NMS lub ACL firewalla/TACACS odrzuca SSH albo ping z adresu .0 lub .1 interfejsu /31',
          causes: [
            'Przestarzały skrypt IPAM lub ACL traktuje `.0` jako niedozwolony adres sieci.',
            'System monitoringu odpytuje adresy tranzytowe P2P zamiast dedykowanego `/32` management lub `loopback0`.'
          ],
          resolution: [
            'Skonfiguruj źródła usług (`ip tacacs source-interface loopback0`, `logging source-interface loopback0`), aby ruch zarządzania nie wychodził z łącz `/31`.',
            'Oznacz bloki tranzytowe Spine-Leaf w IPAM jako pule RFC 3021 `/31`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Algorytmiczny plan adresacji RFC 3021 /31 dla Spine-Leaf',
        objectives: [
          'Zaprojektować bezkolizyjną macierz `/31` dla 4 Spine i 16 Leaf',
          'Zweryfikować osiągalność trasowanych łącz P2P `/31` oraz ramek jumbo w NX-OS'
        ],
        steps: [
          'Przydziel `10.10.<spine_id>.0/24` na każdy Spine i wyznacz pary `/31` dla Leaf-1..Leaf-16 (łącznie 64 łącza).',
          'Skonfiguruj `no switchport`, `mtu 9216` i adresy `/31` pomiędzy Spine-1 a Leaf-1.',
          'Uruchom `ping ... df-bit packet-size 9188` przez `/31` i uzasadnij, dlaczego TACACS/syslog/BGP muszą używać źródeł loopback.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego adresacja /31 według RFC 3021 działa na łączach Spine-Leaf bez adresu broadcast?',
          a: 'B1-B2: Na łączu punkt-punkt są tylko dwa routery, więc adres rozgłoszeniowy do wielu hostów nie jest potrzebny. Szczegóły Senior: Na łączu dwupunktowym każda ramka na przewodzie jest z natury kierowana do jedynego sąsiada. OSPF i IS-IS używają multicastu link-local lub ramek L2, a BGP korzysta z unicastu TCP, więc usunięcie rezerwacji sieci/broadcast podwaja gęstość łącz w `/24`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie, gdy na Spine skonfigurujesz `/31`, a na Leaf `/30` na tym samym łączu?',
          a: 'B1-B2: Przełączniki nie zgadzają się co do maski podsieci, przez co nie zestawią relacji routingu. Szczegóły Senior: OSPF umieszcza maskę interfejsu w pakietach Hello i odrzuca sąsiedztwo przy rozbieżności; bezpośredni eBGP może mieć problemy z ARP lub rozwiązywaniem next-hop przez nakładanie się adresu `.0`. Nawet jeśli częściowy ping przejdzie, płaszczyzna sterowania nie zadziała.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego duże przedsiębiorstwa nadal wybierają RFC 3021 /31 zamiast IP unnumbered dla underlay VXLAN w NX-OS?',
          a: 'B1-B2: Łącza `/31` dają każdemu przewodowi unikalny adres IP, co znacznie ułatwia diagnostykę. Szczegóły Senior: Z `/31` każdy przeskok w `traceroute`, telemetria i błędy ICMP wskazują konkretne łącze Spine-Leaf z utratą pakietów. IP unnumbered ukrywa tożsamość portów za `loopback0` i komplikuje IPAM oraz ACL, oszczędzając jedynie prywatną przestrzeń RFC 1918.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego łącza underlay Spine-Leaf muszą używać portów trasowanych `no switchport` zamiast trunkowanych VLAN SVI?',
          a: 'B1-B2: Porty trasowane całkowicie usuwają Spanning Tree i ryzyko pętli L2 z rdzenia fabryki. Szczegóły Principal: Trunkowany SVI wciąga underlay w domeny STP, bazy VLAN i uczenie MAC. Błąd okablowania może zmostkować tranzytowe VLAN-y między Leafami, podczas gdy `no switchport` izoluje port w tablicy L3 RIB z natychmiastową reakcją sprzętową na utratę nośnika.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-ul-loopback-vtep-rid
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-loopback-vtep-rid',
    {
      title: 'Розділення Loopback0 (BGP RID) і Loopback1 (VTEP NVE) проти ризиків сумаризації /32',
      designBrief:
        'Розділіть ідентичність control plane (loopback0) та інкапсуляцію VXLAN NVE VTEP (loopback1) і обґрунтуйте, чому сумаризація маршрутів VTEP /32 руйнує EVPN.',
      overview:
        'У фабриці Cisco NX-OS VXLAN EVPN інтерфейси loopback виконують дві окремі архітектурні ролі: **ідентичність площини керування** (Router-ID для IGP/BGP і джерело пірингу EVPN) та **термінацію тунелів data plane VXLAN** (`interface nve1` `source-interface`). Найкраща практика розносить їх на **`loopback0`** (control plane) і **`loopback1`** (джерело VTEP NVE), особливо у парах vPC зі спільним вторинним **Anycast VTEP**. Критично важливо, щоб кожна адреса VTEP `/32` анонсувалася точним хост-маршрутом — сумаризація префіксів VTEP руйнує інкапсуляцію VXLAN.',
      keyConcepts: [
        {
          term: 'Ізоляція площини керування (`loopback0`)',
          detail: '`loopback0` надає незмінний `/32` Router-ID для OSPF/IS-IS/BGP і джерело для сесій `l2vpn evpn`. Відокремлення від VTEP дає змогу налаштовувати політики control plane, BFD і незалежність вузлів vPC без колізій зі спільним IP data plane.'
        },
        {
          term: 'Data-Plane VTEP (`loopback1` і джерело NVE)',
          detail: '`loopback1` привʼязується до `interface nve1` (`source-interface loopback1`). На автономних Leaf він містить один `/32` PIP; у парі vPC кожен вузол має унікальний первинний `/32` (для локального L3/orphan-трафіку) та однаковий вторинний `/32` **VIP (Anycast VTEP IP)**.'
        },
        {
          term: 'Чому сумаризація маршрутів VTEP /32 ламає VXLAN',
          detail: 'VXLAN інкапсулює кадри до віддаленого VTEP `/32` із next-hop BGP EVPN. Якщо Spine сумаризує пул VTEP у `/24`, віддалені Leaf не бачать падіння окремого VTEP (створюючи blackhole), а відмова одного вузла vPC Anycast VTEP не спрацьовує коректно.'
        },
        {
          term: 'Правило досяжності loopback із underlay в overlay',
          detail: 'VTEP не підніме пірів `nve1` і не встановить апаратні суміжності EVPN Type-2/Type-5, доки віддалений VTEP `/32` не розвʼяжеться рекурсивно в default-VRF underlay RIB через фізичні шляхи ECMP Spine-Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Первинна (PIP) проти вторинної (VIP) IP у vPC Anycast VTEP',
          detail: 'У парі vPC VTEP Leaf-1A має первинну `10.255.1.11/32`, Leaf-1B — `10.255.1.12/32`, а обидва додають `ip address 10.255.1.110/32 secondary`. Обидва анонсують `.110/32` в underlay, щоб віддалені Leaf балансували трафік до vPC-хостів через усі Spine.'
        },
        {
          title: 'Пасивні інтерфейси та анонс в IGP',
          detail: 'Обовʼязково анонсуйте `loopback0` і `loopback1` в underlay IGP (`passive-interface` + `ip router ospf ... area 0`) або eBGP (`network <ip>/32`), гарантуючи збереження точних хост-маршрутів `/32` без агрегації.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не налаштовуйте OSPF `area range`, IS-IS `summary-address` або BGP `aggregate-address summary-only` на пул VTEP `/32`! Це приховує відмови окремого Leaf за агрегатом, ламає збіжність vPC Anycast VTEP і спричиняє мовчазний blackholing.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `nve1 source-interface` або вторинних VIP памʼятайте, що редагування `source-interface` скидає всі тунелі VXLAN на вузлі. Виконуйте зміни по одному Leaf у дренажному вікні (`checkpoint pre-vtep-edit`), перевіряйте `show nve peers` і тримайте `rollback running-config checkpoint pre-vtep-edit`.'
        }
      ],
      cliTitles: [
        'Виділений Loopback0 (RID) та Loopback1 (PIP + Anycast VIP) на vPC Leaf (Simulated evidence)',
        'Перевірка збереження точних маршрутів /32 VTEP та привʼязки NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.255.1.0/24 longer-prefixes` підтверджує точні маршрути `/32` (`10.255.1.11/32`, `10.255.1.12/32`, `10.255.1.110/32` з ECMP через Spine), а `show nve interface nve1 detail` показує `Source-Interface: loopback1`, `State: Up`.',
      comparisonTable: {
        title: 'Спільний Loopback проти розділених Loopback0 (RID) + Loopback1 (VTEP)',
        headers: ['Критерій проєктування', 'Єдиний спільний Loopback0', 'Розділені Loopback0 + Loopback1'],
        rows: [
          ['BGP EVPN та IGP RID', 'Спільний із IP джерела NVE', 'Ізольований на loopback0 (/32)'],
          ['Джерело VXLAN NVE', 'Той самий IP, що й піринг BGP', 'Ізольований на loopback1 (/32 PIP + VIP)'],
          ['Підтримка vPC Anycast VTEP', 'Ускладнена (змішує пір BGP і спільний VIP)', 'Чиста (BGP на PIP/lo0; NVE на вторинному VIP)'],
          ['Ізоляція control і data plane', 'Спільна доля та ACL', 'Окремі ACL, телеметрія та незалежність NVE'],
          ['Сумаризація в underlay', 'Заборонена (потрібні /32)', 'Заборонена (потрібні /32 для пулу VTEP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений VTEP є в `show bgp l2vpn evpn`, але `show nve peers` порожній або трафік за парою vPC зникає',
          causes: [
            'Underlay сумаризував `10.255.1.0/24` замість точних `/32`, або `loopback1` забули додати в `ip router ospf` / `network`.',
            'Вторинний Anycast VIP (`10.255.1.110/32`) налаштований лише на одному вузлі vPC чи не анонсується в IGP.'
          ],
          resolution: [
            'Виконайте `show ip route 10.255.1.110` на віддаленому Leaf і переконайтеся в точному збігу `/32` з ECMP-шляхами до обох вузлів vPC через Spine.',
            'Видаліть `area range` чи `summary-address` на Spine й перевірте приналежність `loopback1` до IGP/BGP underlay.'
          ]
        },
        {
          symptom: 'Пара vPC Leaf зазнає розривів сесій BGP EVPN або помилок дублювання Router-ID',
          causes: [
            'Інженер розмістив спільний вторинний Anycast IP на `loopback0` замість `loopback1`, викликавши конфлікт RID.',
            'Обидва вузли vPC отримали однаковий первинний `loopback0` IP із шаблону.'
          ],
          resolution: [
            'Перевірте `show ip ospf` та `show bgp l2vpn evpn summary` на унікальність `loopback0` RID на кожному комутаторі.',
            'Перенесіть спільний вторинний `/32` виключно на `loopback1`, привʼязаний до `interface nve1`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розділення loopback VTEP і сценарій збою при сумаризації',
        objectives: [
          'Налаштувати `loopback0` і `loopback1` (PIP + вторинний VIP) на парі vPC Leaf',
          'Довести, чому сумаризація `/32` маршрутів VTEP викликає тихий blackholing VXLAN'
        ],
        steps: [
          'Налаштуйте унікальні `/32` `loopback0` RID, `loopback1` PIP і спільний вторинний Anycast VIP на Leaf-1A та Leaf-1B.',
          'Переконайтеся, що `show ip route 10.255.1.0/24 longer-prefixes` на Leaf-2 показує `/32` ECMP через усі Spine.',
          'Опишіть точну механіку втрати пакетів, якщо агрегат `10.255.1.0/24` замінить `/32`, а Leaf-1A втратить усі аплінки.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому проєкти Cisco NX-OS EVPN відокремлюють `loopback0` (BGP RID) від `loopback1` (NVE VTEP)?',
          a: 'B1-B2: Розділення ідентичності маршрутизації та IP тунелю VXLAN запобігає конфліктам control plane і data plane. Деталі Senior: У vPC VTEP обидва вузли мусять ділити однаковий вторинний Anycast VTEP IP на `loopback1`, але кожен комутатор потребує унікального `loopback0` для OSPF/IS-IS RID та незалежних BGP EVPN сесій. Це також розділяє ACL, CoPP і моніторинг.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому маршрути `/32` VTEP loopback НІКОЛИ не можна сумаризувати в underlay VXLAN?',
          a: 'B1-B2: Сумаризація приховує, чи справді окремий Leaf доступний чи впав. Деталі Senior: VXLAN EVPN рекурсивно розвʼязує маршрути MAC/IP на `/32` next-hop віддаленого VTEP. Якщо Spine сумаризує VTEP у `/24`, ізольований Leaf все одно збігається з агрегатом, змушуючи віддалені Leaf штовхати трафік у blackhole та ламаючи vPC Anycast VIP failover.',
          difficulty: 'Senior'
        },
        {
          q: 'Які ролі виконують первинний IP (PIP) та вторинний IP (VIP) на `loopback1` у парі vPC VTEP?',
          a: 'B1-B2: Первинний IP ідентифікує конкретний комутатор, а спільний вторинний представляє всю пару vPC для фабрики. Деталі Senior: Віддалені VTEP інкапсулюють трафік до vPC-хостів на спільний VIP для ECMP через обидва вузли. Трафік від orphan-портів або локальних L3 SVI використовує унікальний PIP вузла, щоб відповідь повернулася саме на нього.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо `loopback1` стає досяжним лише через vPC peer-link замість аплінків Spine?',
          a: 'B1-B2: Трафік робить небажаний гак через peer-link і може блокуватися правилами захисту від петель vPC. Деталі Principal: Коли Leaf втрачає всі аплінки до Spine, але продовжує анонсувати Anycast VIP через peer-link, трафік іде крізь здорового партнера і peer-link; без коректного резервного маршруту та ізоляції `nve` правила vPC можуть дропати інкапсульовані кадри VXLAN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Rozdzielenie Loopback0 (BGP RID) i Loopback1 (VTEP NVE) vs ryzyko sumaryzacji /32',
      designBrief:
        'Oddziel tożsamość control plane (loopback0) od enkapsulacji VXLAN NVE VTEP (loopback1) i wykaż, dlaczego sumaryzacja tras VTEP /32 w warstwie underlay psuje osiągalność EVPN.',
      overview:
        'W fabryce Cisco NX-OS VXLAN EVPN interfejsy loopback pełnią dwie odrębne role: **tożsamość płaszczyzny sterowania** (Router-ID IGP/BGP i źródło sesji EVPN) oraz **zakończenie tuneli data plane VXLAN** (`interface nve1` `source-interface`). Dobra praktyka rozdziela je na **`loopback0`** (control plane) oraz **`loopback1`** (źródło VTEP NVE), szczególnie w parach vPC ze współdzielonym wtórnym adresem **Anycast VTEP**. Krytycznym wymogiem jest ogłaszanie każdego adresu VTEP `/32` jako dokładnej trasy hosta — sumaryzacja prefiksów VTEP niszczy enkapsulację VXLAN.',
      keyConcepts: [
        {
          term: 'Separacja płaszczyzny sterowania (`loopback0`)',
          detail: '`loopback0` dostarcza niezmienny `/32` Router-ID dla OSPF/IS-IS/BGP i adres źródłowy dla sesji `l2vpn evpn`. Oddzielenie od VTEP umożliwia niezależne polityki control plane, BFD i autonomię peerów vPC bez kolizji ze współdzielonym IP data plane.'
        },
        {
          term: 'Data-Plane VTEP (`loopback1` i źródło NVE)',
          detail: '`loopback1` wiąże się z `interface nve1` (`source-interface loopback1`). Na pojedynczym Leaf przechowuje jeden `/32` PIP; w parze vPC każdy węzeł zachowuje unikalny podstawowy `/32` (dla ruchu lokalnego L3/orphan) oraz identyczny wtórny `/32` **VIP (Anycast VTEP IP)**.'
        },
        {
          term: 'Dlaczego sumaryzacja tras VTEP /32 psuje VXLAN',
          detail: 'VXLAN enkapsuluje ramki do zdalnego VTEP `/32` będącego next-hopem BGP EVPN. Jeśli Spine zsumaryzuje pulę VTEP do `/24`, zdalne Leafy nie wykryją awarii pojedynczego VTEP (tworząc blackhole), a przełączenie vPC Anycast VTEP przestanie działać przy wycofaniu jednego `/32`.'
        },
        {
          term: 'Zasada osiągalności loopback z underlay do overlay',
          detail: 'VTEP nie podniesie peerów `nve1` ani sprzętowych wpisów EVPN Type-2/Type-5, dopóki zdalny VTEP `/32` nie rozwiąże się rekurencyjnie w tablicy RIB domyślnego VRF underlay przez fizyczne ścieżki ECMP Spine-Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Podstawowy (PIP) vs wtórny (VIP) adres IP w vPC Anycast VTEP',
          detail: 'W parze vPC VTEP Leaf-1A ma podstawowy `10.255.1.11/32`, Leaf-1B ma `10.255.1.12/32`, a oba konfigurują `ip address 10.255.1.110/32 secondary`. Oba ogłaszają `.110/32` do underlay, aby zdalne Leafy rozkładały ruch ECMP na oba węzły przez wszystkie Spine.'
        },
        {
          title: 'Interfejsy pasywne i ogłaszanie w IGP',
          detail: 'Zawsze ogłaszaj `loopback0` i `loopback1` w underlay IGP (`passive-interface` + `ip router ospf ... area 0`) lub eBGP (`network <ip>/32`), gwarantując zachowanie dokładnych tras hostów `/32` bez agregacji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie konfiguruj OSPF `area range`, IS-IS `summary-address` ani BGP `aggregate-address summary-only` obejmującego pulę VTEP `/32`! Ukrywa to awarię pojedynczego VTEP za agregatem, psuje zbieżność vPC Anycast VTEP i powoduje cichy blackholing.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `nve1 source-interface` lub wtórnych VIP pamiętaj, że modyfikacja `source-interface` restartuje wszystkie tunele VXLAN na węźle. Wprowadzaj zmiany pojedynczo w oknie drenażu (`checkpoint pre-vtep-edit`), zweryfikuj `show nve peers` i miej gotowe `rollback running-config checkpoint pre-vtep-edit`.'
        }
      ],
      cliTitles: [
        'Dedykowany Loopback0 (RID) i Loopback1 (PIP + Anycast VIP) na Leaf vPC (Simulated evidence)',
        'Weryfikacja zachowania dokładnych tras /32 VTEP oraz powiązania NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.255.1.0/24 longer-prefixes` potwierdza dokładne trasy `/32` (`10.255.1.11/32`, `10.255.1.12/32`, `10.255.1.110/32` z ECMP przez Spine), a `show nve interface nve1 detail` raportuje `Source-Interface: loopback1`, `State: Up`.',
      comparisonTable: {
        title: 'Wspólny Loopback vs dedykowane Loopback0 (RID) + Loopback1 (VTEP)',
        headers: ['Aspekt projektu', 'Pojedynczy wspólny Loopback0', 'Dedykowane Loopback0 + Loopback1'],
        rows: [
          ['BGP EVPN i IGP RID', 'Współdzielony z IP źródłowym NVE', 'Izolowany na loopback0 (/32)'],
          ['Źródło VXLAN NVE', 'Ten sam IP co sesja BGP', 'Izolowane na loopback1 (/32 PIP + VIP)'],
          ['Wsparcie vPC Anycast VTEP', 'Kłopotliwe (miesza peer BGP ze wspólnym VIP)', 'Czyste (BGP na PIP/lo0; NVE na wtórnym VIP)'],
          ['Izolacja control i data plane', 'Wspólny los oraz ACL', 'Niezależne ACL, telemetria i izolacja NVE'],
          ['Sumaryzacja w underlay', 'Zabroniona (wymagane /32)', 'Zabroniona (wymagane /32 dla puli VTEP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny VTEP widnieje w `show bgp l2vpn evpn`, ale `show nve peers` jest puste lub ruch za parą vPC zanika',
          causes: [
            'Underlay zsumaryzował `10.255.1.0/24` zamiast ogłaszać dokładne `/32` lub zapomniano dodać `loopback1` do `ip router ospf` / `network`.',
            'Wtórny Anycast VIP (`10.255.1.110/32`) został skonfigurowany tylko na jednym peerze vPC lub pominięty w IGP.'
          ],
          resolution: [
            'Uruchom `show ip route 10.255.1.110` na zdalnym Leaf i potwierdź dokładne dopasowanie `/32` ze ścieżkami ECMP do obu peerów vPC przez Spine.',
            'Usuń `area range` lub `summary-address` na Spine i upewnij się, że `loopback1` należy do ogłoszeń IGP/BGP underlay.'
          ]
        },
        {
          symptom: 'Para vPC Leaf doświadcza zrywania sesji BGP EVPN lub błędów duplikatu Router-ID',
          causes: [
            'Inżynier umieścił współdzielony wtórny Anycast IP na `loopback0` zamiast `loopback1`, wywołując kolizję RID.',
            'Oba peery vPC otrzymały identyczny podstawowy IP `loopback0` z szablonu.'
          ],
          resolution: [
            'Sprawdź `show ip ospf` i `show bgp l2vpn evpn summary`, potwierdzając unikalne RID `loopback0` na każdym przełączniku.',
            'Przenieś współdzielony wtórny `/32` wyłącznie na `loopback1` przypisany do `interface nve1`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Separacja loopback VTEP i analiza awarii po sumaryzacji',
        objectives: [
          'Skonfigurować `loopback0` i `loopback1` (PIP + wtórny VIP) na parze vPC Leaf',
          'Wykazać, dlaczego sumaryzacja tras `/32` VTEP powoduje cichy blackholing VXLAN'
        ],
        steps: [
          'Przydziel unikalne `/32` `loopback0` RID, `loopback1` PIP oraz wspólny wtórny Anycast VIP na Leaf-1A i Leaf-1B.',
          'Sprawdź, czy `show ip route 10.255.1.0/24 longer-prefixes` na Leaf-2 pokazuje ścieżki ECMP `/32` przez wszystkie Spine.',
          'Opisz dokładny mechanizm utraty pakietów, jeśli agregat `10.255.1.0/24` zastąpiłby `/32`, a Leaf-1A stracił wszystkie uplinki.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego projekty Cisco NX-OS EVPN oddzielają `loopback0` (BGP RID) od `loopback1` (NVE VTEP)?',
          a: 'B1-B2: Oddzielenie tożsamości routingu od adresu IP tunelu VXLAN zapobiega konfliktom między control plane a data plane. Szczegóły Senior: W konstrukcjach vPC VTEP oba peery muszą współdzielić identyczny wtórny Anycast VTEP IP na `loopback1`, podczas gdy każdy przełącznik musi mieć unikalny `loopback0` dla RID OSPF/IS-IS oraz niezależnych sesji BGP EVPN. Separacja ułatwia też osobne polityki CoPP i ACL.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego trasy `/32` loopback VTEP NIGDY nie mogą być sumaryzowane w underlay VXLAN?',
          a: 'B1-B2: Sumaryzacja ukrywa przed resztą sieci to, czy dany przełącznik Leaf faktycznie żyje czy uległ awarii. Szczegóły Senior: VXLAN EVPN rozwiązuje zdalne trasy MAC/IP rekurencyjnie do next-hopa `/32` VTEP. Jeśli Spine zsumaryzuje VTEP do `/24`, odizolowany Leaf nadal pasuje do agregatu, przez co zdalne Leafy wysyłają ramki w czarną dziurę, a przełączenie vPC Anycast VIP zawodzi.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie role pełnią podstawowy IP (PIP) i wtórny IP (VIP) na `loopback1` w parze vPC VTEP?',
          a: 'B1-B2: Podstawowy IP identyfikuje pojedynczy przełącznik, a wspólny wtórny IP reprezentuje całą parę vPC w fabryce. Szczegóły Senior: Zdalne VTEP enkapsulują ruch do hostów vPC na wspólny VIP dla ECMP na oba węzły. Ruch z portów orphan lub lokalnych SVI L3 korzysta z unikalnego PIP każdego peera, aby ruch powrotny wracał dokładnie na ten sam przełącznik.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się dzieje, gdy `loopback1` jest osiągalny wyłącznie przez vPC peer-link zamiast uplinków Spine?',
          a: 'B1-B2: Ruch okrąża przez peer-link i może zostać odrzucony przez mechanizmy ochrony przed pętlami vPC. Szczegóły Principal: Jeśli Leaf straci wszystkie uplinki Spine, ale nadal ogłasza wspólny Anycast VIP przez peer-link, ruch idzie przez zdrowego partnera i peer-link; bez poprawnego routingu zapasowego oraz izolacji `nve` reguły vPC mogą odrzucać enkapsulowane ramki VXLAN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-ul-ospf-underlay
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-ospf-underlay',
    {
      title: 'Underlay OSPFv2/v3 на NX-OS: лінки point-to-point, Reference Bandwidth, Area 0 та Graceful Restart',
      designBrief:
        'Розгорніть детермінований underlay OSPFv2/v3 в єдиній Area 0 на Nexus 9000 із типом лінка point-to-point, опорною смугою 400G, пасивними loopback і безперебійним Graceful Restart.',
      overview:
        'Для команд, що переходять із кампусів Cisco Catalyst, **OSPFv2/v3** в єдиній **Area 0** є найшвидшим у впровадженні та діагностиці протоколом underlay на Nexus 9000. Проте стандартні налаштування OSPF орієнтовані на застарілі broadcast-сегменти: вибори DR/BDR гальмують збіжність і роздувають LSA Type-2, а типова опорна смуга 40 Gbps зводить вартість 40G, 100G і 400G до `1`. Промисловий underlay EVPN вимагає `ip ospf network point-to-point`, підвищеного `auto-cost reference-bandwidth`, єдиної Area 0 та **Graceful Restart**.',
      keyConcepts: [
        {
          term: 'Тип лінка point-to-point (`ip ospf network point-to-point`)',
          detail: 'Кожен порт Spine-Leaf `/31` за замовчуванням є Ethernet broadcast, що запускає 40-секундний Wait-таймер виборів DR/BDR і створює зайві LSA Type-2. Директива `ip ospf network point-to-point` прибирає DR/BDR, зменшує LSDB і прискорює встановлення сусідства до долі секунди.'
        },
        {
          term: 'Масштабування опорної смуги (`400 gbps` / `1000 gbps`)',
          detail: 'NX-OS має стандартну `auto-cost reference-bandwidth` 40000 Mbps (40 Gbps), через що 40G, 100G і 400G отримують однаковий `cost = 1`. Уніфіковане підвищення до `400 gbps` або `1000 gbps` повертає розрізнення метрик між лінками різної швидкості.'
        },
        {
          term: 'Єдина Area 0 проти багатозонного Spine-Leaf',
          detail: 'Фабрики Clos є регулярними топологіями малого діаметра (20–500 комутаторів) лише з P2P-лінками та `/32` loopback. Єдина Area 0 усуває складність ABR, виключає випадкову сумаризацію VTEP `/32` на межах зон і тримає час SPF у межах одиниць мілісекунд.'
        },
        {
          term: 'Graceful Restart (RFC 3623 / режим Helper)',
          detail: 'Під час перезапуску процесу чи ISSU на NX-OS **Graceful Restart** повідомляє сусідів через Grace-LSA, дозволяючи продовжувати апаратне пересилання за чинною FIB без шторму перезбіжності фабрики.'
        }
      ],
      architectureDetails: [
        {
          title: 'Автентифікація та гігієна пасивних меж',
          detail: 'Вмикайте `passive-interface default` (і вимикайте пасивність лише на аплінках Spine-Leaf), щоб OSPF ніколи не формував випадкове сусідство з серверами, гіпервізорами чи фаєрволами. На міжстійкових або граничних лінках застосовуйте SHA-256 / keychain автентифікацію.'
        },
        {
          title: 'OSPFv3 для Dual-Stack / IPv6 underlay',
          detail: 'Для IPv6 underlay (RFC 5308) NX-OS запускає `feature ospfv3` з `ipv6 router ospfv3 UNDERLAY area 0.0.0.0` та `ospfv3 network point-to-point` прямо поверх IPv6 Link-Local із тими самими принципами Area 0.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Зміна `auto-cost reference-bandwidth` лише на частині комутаторів створює асиметричні метрики та перекошений ECMP. Ніколи не залишайте один бік у режимі `broadcast`, а інший у `point-to-point` — сусіди дійдуть до `FULL`, але не встановлять маршрути через конфлікт типів LSA!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Змінюючи reference bandwidth чи таймери OSPF по всій фабриці, спочатку застосуйте їх на дренажованих Spine, перевірте симетрію `show ip ospf database` і `show ip route` ECMP та збережіть `checkpoint pre-ospf-tune` для миттєвого `rollback running-config checkpoint pre-ospf-tune`.'
        }
      ],
      cliTitles: [
        'Промисловий шаблон процесу та інтерфейсів OSPFv2 underlay в NX-OS (Simulated evidence)',
        'Аудит point-to-point, Reference Bandwidth та ECMP у OSPFv2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf interface Ethernet1/49` звітує `Network Type POINT_TO_POINT, Cost: 4`, `BFD enabled`, а `show ip ospf database` показує нуль LSA Type-2 (`Network`) по всій фабриці.',
      comparisonTable: {
        title: 'Типовий NX-OS OSPF проти загартованого EVPN Underlay OSPF',
        headers: ['Параметр', 'NX-OS OSPF за замовчуванням', 'Загартований Underlay OSPF'],
        rows: [
          ['Тип мережі інтерфейсу', 'Broadcast (40с Wait, вибори DR/BDR)', 'Point-to-Point (без DR/BDR і Type-2 LSA)'],
          ['Опорна смуга (Reference BW)', '40 Gbps (100G і 400G мають cost 1)', '400 Gbps або 1000 Gbps однаково всюди'],
          ['Максимум шляхів ECMP', '8 шляхів', '16 або 32 шляхи (відповідно до Spine)'],
          ['Пасивні інтерфейси', 'Немає (Hello летять усюди)', 'passive-interface default; явні аплінки'],
          ['Виявлення відмов', '10с Hello / 40с Dead', 'Апаратний BFD (50/100мс x 3) + Graceful Restart']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сусіди OSPF показують `FULL/ -` з одного боку й `FULL/DR` з іншого, а маршрути VTEP відсутні в RIB',
          causes: [
            'На одному кінці налаштовано `ip ospf network point-to-point`, а партнер залишився в стандартному `broadcast`.',
            'Розрахунок SPF зривається, бо Type-1 LSA описує P2P-лінк, а партнер чекає транзитний Type-2 Network LSA.'
          ],
          resolution: [
            'Перевірте `show ip ospf interface <int>` на Spine і Leaf — обидва мають показувати `Network Type POINT_TO_POINT`.',
            'Додайте `ip ospf network point-to-point` на проблемний порт і переконайтеся, що LSA Type-2 зникли із `show ip ospf database`.'
          ]
        },
        {
          symptom: 'Трафік балансується на деградований 10G лінк порівну зі здоровими 100G аплінками Spine',
          causes: [
            'Стандартна `auto-cost reference-bandwidth` (40 Gbps) дає однаковий `cost 1` для 40G/100G/400G, або вручну задані вартості застаріли.',
            'Reference bandwidth оновили на Leaf, але забули на Spine.'
          ],
          resolution: [
            'Уніфікуйте `auto-cost reference-bandwidth 400 gbps` (або `1000 gbps`) у `router ospf UNDERLAY` на всіх Spine та Leaf.',
            'Перевірте симетрію вартостей через `show ip ospf interface brief`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Загартований OSPF underlay Area 0 Point-to-Point',
        objectives: [
          'Налаштувати NX-OS OSPFv2 із `point-to-point`, `passive-interface default` і `400 gbps` reference bandwidth',
          'Підтвердити відсутність Type-2 Network LSA та симетричні next-hop ECMP'
        ],
        steps: [
          'Увімкніть `feature ospf` і налаштуйте `router ospf UNDERLAY` із `auto-cost reference-bandwidth 400 gbps` і `passive-interface default`.',
          'Привʼяжіть `loopback0` і `loopback1` до Area 0 та задайте `no ip ospf passive-interface` + `ip ospf network point-to-point` на лінках Spine-Leaf.',
          'Перегляньте `show ip ospf database` (переконайтеся у відсутності Type-2 LSA) та `show ip route 10.255.1.0/24 longer-prefixes`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому кожен лінк Spine-Leaf в OSPF має використовувати `ip ospf network point-to-point`?',
          a: 'B1-B2: Це пропускає вибори DR/BDR, тож лінки піднімаються швидше, а база OSPF менша. Деталі Senior: На Ethernet P2P-лінку стандартний режим broadcast запускає 40-секундне очікування DR і генерує зайву Type-2 LSA на кожен лінк. Режим `point-to-point` усуває автомати DR/BDR, скорочує LSDB удвічі, запобігає збоям Type-1/Type-2 і прискорює SPF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що ламається, якщо один бік лінка OSPF налаштований як `point-to-point`, а інший як `broadcast`?',
          a: 'B1-B2: Сусіди все одно доходять до стану `FULL`, але жоден не встановлює маршрути через цей лінк. Деталі Senior: Hello-пакети не передають тип мережі, тому сусідство встановлюється. Проте `point-to-point` роутер рекламує Router-to-Router лінк у Type-1 LSA, а `broadcast` — транзитний лінк до Type-2 DR LSA; перевірка зворотного звʼязку SPF провалюється.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому стандартна `auto-cost reference-bandwidth` в NX-OS недостатня для сучасних фабрик 100G/400G VXLAN?',
          a: 'B1-B2: Типова опорна смуга 40 Gbps робить лінки 40G, 100G і 400G однаковими за вартістю (cost 1). Деталі Senior: OSPF рахує вартість як `reference-bandwidth / interface-bandwidth` (мінімум 1). За 40 Gbps і 100G, і 400G мають cost 1, що маскує різницю пропускної здатності у змішаних фабриках. Підняття до `400 gbps` чи `1000 gbps` відновлює гранулярність.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `passive-interface default` захищає OSPF EVPN underlay?',
          a: 'B1-B2: Він забороняє OSPF надсилати Hello та формувати випадкові сусідства на серверних портах. Деталі Senior: У багатотенантних ЦОД широкі network-правила ризикують підняти небажані сусідства OSPF із гіпервізорами чи зовнішніми роутерами, дозволяючи інʼєкцію фальшивих `/32`. `passive-interface default` обмежує OSPF явним білим списком аплінків Spine-Leaf.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Underlay OSPFv2/v3 w NX-OS: łącza point-to-point, Reference Bandwidth, Area 0 i Graceful Restart',
      designBrief:
        'Wdróż deterministyczny underlay OSPFv2/v3 w pojedynczej Area 0 na Nexus 9000 z typem łącza point-to-point, pasmem referencyjnym 400G, pasywnymi loopbackami i bezprzerwowym Graceful Restart.',
      overview:
        'Dla zespołów przechodzących z sieci kampusowych Cisco Catalyst **OSPFv2/v3** w płaskiej **Area 0** jest najszybszym do wdrożenia i diagnozowania protokołem underlay na Nexus 9000. Jednak domyślne ustawienia OSPF pochodzą z epoki sieci rozgłoszeniowych: wybory DR/BDR spowalniają zbieżność i powiększają bazę o LSA Type-2, a domyślne 40 Gbps spłaszcza koszt 40G, 100G i 400G do `1`. Produkcyjny underlay EVPN wymaga `ip ospf network point-to-point`, podniesionego `auto-cost reference-bandwidth`, spójnej Area 0 oraz **Graceful Restart**.',
      keyConcepts: [
        {
          term: 'Typ łącza point-to-point (`ip ospf network point-to-point`)',
          detail: 'Każdy port Spine-Leaf `/31` działa domyślnie jako Ethernet broadcast, uruchamiając 40-sekundowy timer Wait wyboru DR/BDR i tworząc zbędne LSA Type-2. Ustawienie `ip ospf network point-to-point` eliminuje DR/BDR, odchudza LSDB i skraca zestawienie relacji poniżej sekundy.'
        },
        {
          term: 'Skalowanie pasma referencyjnego (`400 gbps` / `1000 gbps`)',
          detail: 'NX-OS domyślnie ustawia `auto-cost reference-bandwidth` na 40000 Mbps (40 Gbps), przez co 40G, 100G i 400G mają identyczny `cost = 1`. Jednolite podniesienie na każdym przełączniku (np. `400 gbps` lub `1000 gbps`) przywraca właściwe rozróżnianie kosztów łączy.'
        },
        {
          term: 'Pojedyncza Area 0 vs wiele obszarów Spine-Leaf',
          detail: 'Fabryki Clos to regularne topologie o małej średnicy (20–500 przełączników) wyłącznie z łączami P2P i loopbackami `/32`. Pojedyncza Area 0 usuwa złożoność ABR, zapobiega przypadkowej sumaryzacji VTEP `/32` na granicach obszarów i utrzymuje czas SPF w pojedynczych milisekundach.'
        },
        {
          term: 'Graceful Restart (RFC 3623 / tryb Helper)',
          detail: 'Podczas restartu procesu lub ISSU w NX-OS **Graceful Restart** informuje sąsiadów przez Grace-LSA, dzięki czemu utrzymują oni sprzętowe wpisy FIB bez wywoływania burzy ponownej zbieżności w całej fabryce.'
        }
      ],
      architectureDetails: [
        {
          title: 'Uwierzytelnianie i higiena granic pasywnych',
          detail: 'Włącz `passive-interface default` (i wyłączaj tryb pasywny wyłącznie na uplinkach Spine-Leaf), aby OSPF nigdy nie tworzył przypadkowych sąsiedztw w stronę serwerów, hiperwizorów czy firewalli. Na łączach międzyszafowych lub brzegowych użyj uwierzytelniania SHA-256 / keychain.'
        },
        {
          title: 'OSPFv3 dla underlay Dual-Stack / IPv6',
          detail: 'W przypadku underlay IPv6 (RFC 5308) NX-OS używa `feature ospfv3` z `ipv6 router ospfv3 UNDERLAY area 0.0.0.0` oraz `ospfv3 network point-to-point` bezpośrednio nad IPv6 Link-Local, zachowując te same reguły Area 0.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zmiana `auto-cost reference-bandwidth` tylko na części przełączników tworzy asymetryczne metryki i zaburza ECMP. Nigdy nie zostawiaj jednej strony w trybie `broadcast`, a drugiej w `point-to-point` — sąsiedzi osiągną `FULL`, lecz nie zainstalują tras przez niezgodność typów LSA!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przy zmianie pasma referencyjnego lub timerów OSPF w całej fabryce najpierw wprowadź je na zdrenowanych Spine, sprawdź symetrię `show ip ospf database` oraz `show ip route` ECMP i zachowaj `checkpoint pre-ospf-tune` dla szybkiego `rollback running-config checkpoint pre-ospf-tune`.'
        }
      ],
      cliTitles: [
        'Produkcyjny szablon procesu i interfejsów OSPFv2 underlay w NX-OS (Simulated evidence)',
        'Audyt trybu point-to-point, Reference Bandwidth oraz ECMP w OSPFv2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf interface Ethernet1/49` raportuje `Network Type POINT_TO_POINT, Cost: 4`, `BFD enabled`, a `show ip ospf database` wykazuje zero LSA Type-2 (`Network`) w całej fabryce.',
      comparisonTable: {
        title: 'Domyślny NX-OS OSPF vs utwardzony EVPN Underlay OSPF',
        headers: ['Parametr', 'NX-OS OSPF domyślny', 'Utwardzony Underlay OSPF'],
        rows: [
          ['Typ sieci interfejsu', 'Broadcast (40s Wait, wybory DR/BDR)', 'Point-to-Point (bez DR/BDR i Type-2 LSA)'],
          ['Pasmo referencyjne', '40 Gbps (100G i 400G mają koszt 1)', '400 Gbps lub 1000 Gbps jednolicie w fabryce'],
          ['Maksimum ścieżek ECMP', '8 ścieżek', '16 lub 32 ścieżki (zgodnie z liczbą Spine)'],
          ['Interfejsy pasywne', 'Brak (Hello wysyłane wszędzie)', 'passive-interface default; jawne uplinki'],
          ['Wykrywanie awarii', '10s Hello / 40s Dead', 'Sprzętowy BFD (50/100ms x 3) + Graceful Restart']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedzi OSPF raportują `FULL/ -` z jednej strony i `FULL/DR` z drugiej, a trasy VTEP znikają z RIB',
          causes: [
            'Jedna strona ma `ip ospf network point-to-point`, a partner pozostał w domyślnym trybie `broadcast`.',
            'Obliczenie SPF zawodzi, ponieważ LSA Type-1 wskazuje łącze P2P, a sąsiad oczekuje tranzytowego LSA Type-2.'
          ],
          resolution: [
            'Sprawdź `show ip ospf interface <int>` na Spine i Leaf — oba końce muszą pokazywać `Network Type POINT_TO_POINT`.',
            'Skonfiguruj `ip ospf network point-to-point` na niezgodnym porcie i potwierdź zniknięcie LSA Type-2 z `show ip ospf database`.'
          ]
        },
        {
          symptom: 'Ruch obciąża zdegradowane łącze 10G na równi ze zdrowymi uplinkami 100G Spine',
          causes: [
            'Domyślne `auto-cost reference-bandwidth` (40 Gbps) nadaje koszt `1` łączom 40G/100G/400G lub ręczne koszty nie zostały skorygowane.',
            'Pasmo referencyjne zaktualizowano na Leafach, ale pominięto na Spine.'
          ],
          resolution: [
            'Ujednolić `auto-cost reference-bandwidth 400 gbps` (lub `1000 gbps`) w `router ospf UNDERLAY` na wszystkich Spine i Leaf.',
            'Potwierdź symetryczne koszty interfejsów poleceniem `show ip ospf interface brief`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzony OSPF underlay Area 0 Point-to-Point',
        objectives: [
          'Skonfigurować NX-OS OSPFv2 z `point-to-point`, `passive-interface default` i `400 gbps` reference bandwidth',
          'Potwierdzić brak LSA Type-2 Network oraz symetryczne next-hopy ECMP'
        ],
        steps: [
          'Włącz `feature ospf` i skonfiguruj `router ospf UNDERLAY` z `auto-cost reference-bandwidth 400 gbps` oraz `passive-interface default`.',
          'Przypisz `loopback0` i `loopback1` do Area 0 oraz ustaw `no ip ospf passive-interface` + `ip ospf network point-to-point` na łączach Spine-Leaf.',
          'Sprawdź `show ip ospf database` pod kątem zera LSA Type-2 oraz `show ip route 10.255.1.0/24 longer-prefixes`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego każde łącze Spine-Leaf w OSPF powinno używać `ip ospf network point-to-point`?',
          a: 'B1-B2: Pomija to wybory DR/BDR, dzięki czemu łącza podnoszą się szybciej, a baza OSPF pozostaje mniejsza. Szczegóły Senior: Na łączu Ethernet P2P domyślny tryb broadcast wymusza 40-sekundowe oczekiwanie na DR i tworzy zbędne LSA Type-2 na każde łącze. Tryb `point-to-point` usuwa automaty DR/BDR, zmniejsza LSDB o połowę, eliminuje błędy Type-1/Type-2 i przyspiesza SPF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co przestaje działać, jeśli jedna strona łącza OSPF ma tryb `point-to-point`, a druga `broadcast`?',
          a: 'B1-B2: Sąsiedzi nadal osiągają stan `FULL`, lecz żaden z nich nie instaluje tras przez to łącze. Szczegóły Senior: Pakiety Hello nie przenoszą typu sieci, więc relacja dochodzi do `FULL`. Jednak router `point-to-point` ogłasza łącze Router-to-Router w LSA Type-1, a `broadcast` ogłasza łącze tranzytowe do LSA Type-2 DR; walidacja łącza zwrotnego w SPF odrzuca ścieżkę.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego domyślne `auto-cost reference-bandwidth` w NX-OS nie wystarcza w nowoczesnych fabrykach 100G/400G VXLAN?',
          a: 'B1-B2: Domyślne pasmo 40 Gbps sprawia, że łącza 40G, 100G i 400G dostają ten sam koszt równy 1. Szczegóły Senior: OSPF wylicza koszt jako `reference-bandwidth / interface-bandwidth` (minimum 1). Przy 40 Gbps zarówno 100G, jak i 400G otrzymują koszt 1, maskując różnice przepustowości w mieszanych fabrykach. Podniesienie do `400 gbps` lub `1000 gbps` przywraca dokładne metryki.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób `passive-interface default` zabezpiecza underlay OSPF EVPN?',
          a: 'B1-B2: Powstrzymuje OSPF przed wysyłaniem Hello i tworzeniem przypadkowych sąsiedztw na portach serwerowych. Szczegóły Senior: W wielodostępnych centrach danych szerokie reguły network grożą zestawieniem nieautoryzowanych sesji OSPF z hiperwizorami lub zewnętrznymi routerami, umożliwiając wstrzyknięcie fałszywych `/32`. `passive-interface default` wymusza jawną białą listę uplinków Spine-Leaf.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-ul-isis-underlay
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-isis-underlay',
    {
      title: 'Плаский IS-IS Level-2 Underlay на NX-OS: адресація NET/NSAP, Wide Metrics і швидкий флудинг',
      designBrief:
        'Побудуйте операторський плаский underlay IS-IS Level-2 на Nexus 9000 із детермінованим кодуванням NET/NSAP, wide metrics, схемами P2P та швидким флудингом LSP.',
      overview:
        'Тоді як OSPF переважає в корпоративних мережах, **IS-IS** є стандартом сервіс-провайдерів і масштабних ЦОД як underlay для EVPN. Оскільки IS-IS інкапсулюється безпосередньо в L2-кадри (CLNS) без потреби в IP для Hello, він захищений від IP-спуфінгу ззовні лінка та обслуговує dual-stack IPv4/IPv6 в одній топології. На NX-OS пласка схема **Level-2-only** прибирає складність меж L1/L2, використовує **wide metrics** (`metric-style wide`) для 100G/400G і спирається на **PRC** (частковий розрахунок маршрутів) для миттєвої збіжності.',
      keyConcepts: [
        {
          term: 'Адресація NET / NSAP на базі Loopback0',
          detail: 'Кожен вузол IS-IS потребує унікального Network Entity Title (NET), наприклад `49.0001.0102.5500.0011.00`, де 6-байтовий System ID кодує `10.255.0.11`. Це робить вивід `show isis adjacency` миттєво зрозумілим.'
        },
        {
          term: 'Пласка топологія Level-2-Only (`is-type level-2-only`)',
          detail: 'Примусовий режим `level-2-only` на процесі та кожному P2P-каналі виключає запуск двох окремих баз SPF (L1 і L2), усуває витоки маршрутів за замовчуванням і стабільно масштабується на сотні вузлів Spine-Leaf.'
        },
        {
          term: 'Широкі метрики (`metric-style wide`)',
          detail: 'Застарілі вузькі метрики IS-IS обмежують лінк числом `63` (6 біт). Режим `metric-style wide` розширює метрики до 24 біт (TLV 135), що обовʼязково для коректного розрізнення 10G/25G/100G/400G і розширень Segment Routing.'
        },
        {
          term: 'Розділення PRC та швидкий флудинг LSP',
          detail: 'На відміну від OSPF, IS-IS відокремлює топологію (IS reachability TLV) від префіксів IP (IP reachability TLV). Додавання `/32` loopback запускає лише швидкий **Partial Route Calculation (PRC)** замість повного перерахунку Дейкстри.'
        }
      ],
      architectureDetails: [
        {
          title: 'Схеми Point-to-Point та вирівнювання MTU (Padding)',
          detail: 'Налаштуйте `isis network point-to-point` на всіх лінках Spine-Leaf для відключення виборів DIS і періодичних CSNP. Зауважте, що IS-IS доповнює пакети IIH Hello до повного MTU (`hello-padding`), автоматично блокуючи пошкоджені jumbo-лінки до формування сусідства!'
        },
        {
          title: 'Простота Dual-Stack IPv4/IPv6',
          detail: 'Додавання IPv6 underlay до наявної фабрики IS-IS зводиться до ввімкнення `address-family ipv6 unicast` під `router isis` та `ipv6 router isis UNDERLAY` на портах — без другого демона маршрутизації.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте `metric-style narrow` та `metric-style wide` (без `transition`) у межах фабрики: маршрутизатори ігноруватимуть TLV одне одного, спричиняючи тихий blackholing за активного стану `UP` у сусідстві. Також гарантуйте унікальність System ID.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `metric-style`, `reference-bandwidth` або `is-type` на робочому вузлі зробіть дренаж командою `set-overload-bit` під `router isis UNDERLAY`, зафіксуйте `checkpoint pre-isis-change`, перевірте `show isis database` + `show ip route` та тримайте `rollback running-config checkpoint pre-isis-change`.'
        }
      ],
      cliTitles: [
        'Плаский Level-2 IS-IS Underlay в NX-OS із Wide Metrics (Simulated evidence)',
        'Аудит суміжності IS-IS, Wide-Metric LSP і маршрутів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show isis adjacency` показує сусідів `UP` `L2` на каналах `P2P`, `show isis database detail` містить Extended IP Reachability TLV 135 (`wide`) для `/32` loopback, а `hello-padding` підтверджує 9216-байтний MTU.',
      comparisonTable: {
        title: 'OSPFv2/v3 проти IS-IS Level-2 як underlay для VXLAN EVPN',
        headers: ['Критерій', 'OSPFv2 / OSPFv3 (Area 0)', 'IS-IS (Плаский Level-2)'],
        rows: [
          ['Транспортний рівень', 'IPv4 Protocol 89 / IPv6 Protocol 89', 'Нативний Layer 2 (CLNS) — без IP для Hello'],
          ['Перевірка розбіжності MTU', 'У заголовках DBD (пастка mtu-ignore)', 'Доповнює IIH до MTU — одразу блокує битий jumbo'],
          ['Dual-Stack IPv4 + IPv6', 'Два окремі процеси (OSPFv2 + OSPFv3)', 'Один процес (`address-family ipv4` + `ipv6`)'],
          ['Вплив флапу префікса', 'Повний або iSPF на зміну Type-1', 'Лише PRC (без повного SPF для змін `/32`)'],
          ['Звичність для підприємств', 'Дуже висока (спадщина Catalyst)', 'Помірна (спадщина SP; формат NSAP NET)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Суміжність IS-IS між Spine і Leaf не піднімається, хоча `ping` через лінк /31 проходить',
          causes: [
            'Пакети IS-IS Hello (IIH) доповнюються до повного MTU (`9216`); транспорт чи інший MTU порту дропає IIH, тоді як 100-байтний ping проходить.',
            'Дублікат System ID у `net` на двох роутерах або конфлікт `is-type` (`level-1-only` проти `level-2-only`).'
          ],
          resolution: [
            'Перевірте `show interface Ethernet1/49 | include MTU` з обох боків і переконайтеся в наскрізному `9216`.',
            'Перегляньте `show isis interface` та `show isis` на унікальність System ID й однаковий тип `level-2-only`.'
          ]
        },
        {
          symptom: 'Сусіди IS-IS у стані UP в `show isis adjacency`, але віддалені VTEP /32 відсутні в `show ip route`',
          causes: [
            'Один комутатор використовує `metric-style narrow` (TLV 128), тоді як інші — `metric-style wide` (TLV 135).',
            'На loopback забули `ip router isis UNDERLAY` або `isis passive-interface level-2`.'
          ],
          resolution: [
            'Переконайтеся, що на всіх вузлах під `address-family ipv4 unicast` вказано `metric-style wide`.',
            'Перевірте в `show isis database detail` наявність `Extended IP Reachability` TLV для всіх `/32` loopback.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Плаский Level-2 IS-IS underlay із BCD-кодуванням NET',
        objectives: [
          'Закодувати IPv4-адреси `loopback0` у детерміновані NET-рядки IS-IS',
          'Налаштувати `level-2-only`, `metric-style wide` та `isis network point-to-point` в NX-OS'
        ],
        steps: [
          'Перетворіть `10.255.0.1` (`0102.5500.0001`) і `10.255.0.11` (`0102.5500.0011`) у формат NET `49.0001.<sysid>.00`.',
          'Налаштуйте `router isis UNDERLAY` із `is-type level-2-only` та `metric-style wide` на Spine і Leaf.',
          'Перевірте підняття padded IIH, відсутність виборів DIS та ECMP-маршрути в `show isis route` для `loopback1` VTEP `/32`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому IS-IS виявляє розбіжність Jumbo MTU швидше й безпечніше за OSPF?',
          a: 'B1-B2: IS-IS роздуває Hello-пакети до повного MTU інтерфейсу, тому лінк із битим jumbo взагалі не підніме сусідство. Деталі Senior: За замовчуванням IS-IS доповнює IIH (`hello-padding`) до MTU (9216 байтів). Якщо порт чи проміжний транспорт ріже кадри понад 1500 байтів, суміжність не формується, запобігаючи мовчазному blackhole. OSPF перевіряє MTU лише в DBD і може бути обійдений через `mtu-ignore`.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо в NX-OS IS-IS underlay задають `is-type level-2-only` та `metric-style wide`?',
          a: 'B1-B2: `level-2-only` тримає фабрику в одній пласкій зоні, а `wide` метрики дають точні вартості швидкісним лінкам. Деталі Senior: `level-2-only` виключає паралельну роботу баз L1/L2 та сумаризацію на межах. `metric-style wide` розширює метрику з 6 біт (макс. 63) до 24 біт (TLV 135), дозволяючи коректно розрізняти 10G, 25G, 100G і 400G.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому IS-IS природно стійкий до IP-спуфінгу площини керування на лінках Spine-Leaf?',
          a: 'B1-B2: IS-IS працює прямо поверх L2-кадрів Ethernet, а не в IP-пакетах. Деталі Senior: На відміну від OSPF (IP 89) чи BGP (TCP 179), IS-IS інкапсулює PDU в чисті 802.3/LLC кадри (multicast MAC `0180.c200.0014`/`0015`). Віддалений зловмисник не може примаршрутизувати підроблений пакет IS-IS до CPU через L3-хопи.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим обробка зміни `/32` VTEP loopback в IS-IS відрізняється від зміни фізичного лінка?',
          a: 'B1-B2: Додавання loopback запускає лише легке оновлення префіксів без перерахунку всього графа. Деталі Principal: IS-IS розділяє топологію лінків (IS Neighbor TLV) та прикріплені IP-префікси (Extended IP Reachability TLV). Зміна `loopback1` `/32` виконує частковий розрахунок PRC поверх готового дерева найкоротших шляхів без повного Dijkstra SPF.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Płaski IS-IS Level-2 Underlay w NX-OS: adresacja NET/NSAP, Wide Metrics i szybki flooding',
      designBrief:
        'Zbuduj operatorski płaski underlay IS-IS Level-2 na Nexus 9000 z deterministycznym kodowaniem NET/NSAP, szerokimi metrykami, obwodami P2P i szybkim zalewaniem LSP.',
      overview:
        'Podczas gdy OSPF dominuje w sieciach korporacyjnych, **IS-IS** jest ulubionym protokołem underlay EVPN wśród operatorów i wielkoskalowych centrów danych. Ponieważ IS-IS enkapsuluje ramki bezpośrednio w warstwie 2 (CLNS) bez potrzeby IP dla pakietów Hello, jest z natury odporny na spoofing IP spoza łącza i obsługuje dual-stack IPv4/IPv6 w jednej topologii. W NX-OS płaski projekt **Level-2-only** usuwa złożoność granic L1/L2, stosuje **wide metrics** (`metric-style wide`) dla 100G/400G i wykorzystuje **PRC** do błyskawicznej zbieżności.',
      keyConcepts: [
        {
          term: 'Adresacja NET / NSAP wywiedziona z Loopback0',
          detail: 'Każdy router IS-IS wymaga unikalnego Network Entity Title (NET), np. `49.0001.0102.5500.0011.00`, gdzie 6-bajtowy System ID koduje `10.255.0.11`. Dzięki temu wynik `show isis adjacency` jest od razu czytelny dla operatora.'
        },
        {
          term: 'Płaska topologia Level-2-Only (`is-type level-2-only`)',
          detail: 'Wymuszenie `level-2-only` na procesie oraz każdym łączu P2P eliminuje utrzymywanie dwóch osobnych baz SPF (L1 i L2), zapobiega wyciekom tras domyślnych i skaluje się bez przeszkód na setki węzłów Spine-Leaf.'
        },
        {
          term: 'Szerokie metryki (`metric-style wide`)',
          detail: 'Starsze wąskie metryki IS-IS ograniczają koszt interfejsu do `63` (6 bitów). Tryb `metric-style wide` rozszerza metryki do 24 bitów (TLV 135), co jest obowiązkowe dla właściwego różnicowania 10G/25G/100G/400G oraz Segment Routing.'
        },
        {
          term: 'Separacja PRC i szybki flooding LSP',
          detail: 'W przeciwieństwie do OSPF, IS-IS rozdziela topologię (IS reachability TLV) od prefiksów IP (IP reachability TLV). Zmiana loopbacka `/32` uruchamia jedynie lekki **Partial Route Calculation (PRC)** zamiast pełnego algorytmu Dijkstry.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obwody Point-to-Point i dopełnianie MTU (Padding)',
          detail: 'Skonfiguruj `isis network point-to-point` na każdym łączu Spine-Leaf, aby usunąć wybory DIS i okresowe CSNP. IS-IS dopełnia pakiety IIH Hello do pełnego MTU (`hello-padding`), automatycznie blokując wadliwe łącza jumbo jeszcze przed zestawieniem sąsiedztwa!'
        },
        {
          title: 'Prostota Dual-Stack IPv4/IPv6',
          detail: 'Dodanie underlay IPv6 do istniejącej fabryki IS-IS wymaga jedynie włączenia `address-family ipv6 unicast` pod `router isis` oraz `ipv6 router isis UNDERLAY` na portach — bez uruchamiania drugiego demona routingu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj `metric-style narrow` i `metric-style wide` (bez `transition`) w jednej fabryce: routery ignorują nawzajem swoje TLV osiągalności, powodując cichy blackholing mimo stanu `UP` sąsiedztwa. Zapewnij też globalną unikalność System ID.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją `metric-style`, `reference-bandwidth` lub `is-type` na działającym węźle wykonaj drenaż komendą `set-overload-bit` pod `router isis UNDERLAY`, zapisz `checkpoint pre-isis-change`, zweryfikuj `show isis database` + `show ip route` i zachowaj `rollback running-config checkpoint pre-isis-change`.'
        }
      ],
      cliTitles: [
        'Płaski Level-2 IS-IS Underlay w NX-OS z Wide Metrics (Simulated evidence)',
        'Audyt sąsiedztwa IS-IS, Wide-Metric LSP oraz tras (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show isis adjacency` wyświetla sąsiadów `UP` `L2` na obwodach `P2P`, `show isis database detail` pokazuje Extended IP Reachability TLV 135 (`wide`) dla `/32` loopback, a `hello-padding` potwierdza spójne MTU 9216 bajtów.',
      comparisonTable: {
        title: 'OSPFv2/v3 vs IS-IS Level-2 jako underlay dla VXLAN EVPN',
        headers: ['Wymiar', 'OSPFv2 / OSPFv3 (Area 0)', 'IS-IS (Płaski Level-2)'],
        rows: [
          ['Warstwa transportowa', 'IPv4 Protocol 89 / IPv6 Protocol 89', 'Natywna Warstwa 2 (CLNS) — bez IP dla Hello'],
          ['Obsługa niezgodności MTU', 'Sprawdzana w DBD (pułapka mtu-ignore)', 'Dopełnia IIH do MTU — natychmiast blokuje zepsute jumbo'],
          ['Dual-Stack IPv4 + IPv6', 'Dwa procesy (OSPFv2 + OSPFv3)', 'Jeden proces (`address-family ipv4` + `ipv6`)'],
          ['Wpływ niestabilności prefiksu', 'Pełny lub iSPF na zmianę Type-1', 'Tylko PRC (bez pełnego SPF dla zmian `/32`)'],
          ['Znajomość w przedsiębiorstwach', 'Bardzo wysoka (dziedzictwo Catalyst)', 'Umiarkowana (dziedzictwo SP; zapis NSAP NET)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo IS-IS nie podnosi się między Spine a Leaf, mimo że `ping` na łączu /31 działa',
          causes: [
            'Pakiety IS-IS Hello (IIH) są dopełniane do pełnego MTU (`9216`); łącze lub port z mniejszym MTU odrzuca IIH, podczas gdy 100-bajtowy ping przechodzi.',
            'Duplikat System ID w `net` na dwóch routerach lub niezgodność `is-type` (`level-1-only` vs `level-2-only`).'
          ],
          resolution: [
            'Sprawdź `show interface Ethernet1/49 | include MTU` po obu stronach i potwierdź spójne `9216` na całej ścieżce.',
            'Zweryfikuj `show isis interface` oraz `show isis` pod kątem unikalnych System ID i trybu `level-2-only`.'
          ]
        },
        {
          symptom: 'Sąsiedzi IS-IS są UP w `show isis adjacency`, ale zdalne VTEP /32 nie trafiają do `show ip route`',
          causes: [
            'Jeden przełącznik używa `metric-style narrow` (TLV 128), a pozostałe `metric-style wide` (TLV 135).',
            'Na interfejsach loopback brakuje `ip router isis UNDERLAY` lub `isis passive-interface level-2`.'
          ],
          resolution: [
            'Potwierdź `metric-style wide` pod `address-family ipv4 unicast` na każdym urządzeniu w fabryce.',
            'Sprawdź w `show isis database detail`, czy istnieją TLV `Extended IP Reachability` dla wszystkich `/32` loopback.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Płaski Level-2 IS-IS underlay z kodowaniem BCD NET',
        objectives: [
          'Zakodować adresy IPv4 `loopback0` do deterministycznych ciągów NET IS-IS',
          'Skonfigurować `level-2-only`, `metric-style wide` i `isis network point-to-point` w NX-OS'
        ],
        steps: [
          'Przekonwertuj `10.255.0.1` (`0102.5500.0001`) oraz `10.255.0.11` (`0102.5500.0011`) do formatu `49.0001.<sysid>.00`.',
          'Skonfiguruj `router isis UNDERLAY` z `is-type level-2-only` i `metric-style wide` na Spine oraz Leaf.',
          'Zweryfikuj zestawienie dopełnionych IIH, brak wyborów DIS oraz ścieżki ECMP w `show isis route` dla `loopback1` VTEP `/32`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego IS-IS wykrywa niezgodność Jumbo MTU szybciej i bezpieczniej niż OSPF?',
          a: 'B1-B2: IS-IS dopełnia pakiety Hello do pełnego MTU interfejsu, więc łącze z niedziałającym jumbo w ogóle nie zestawi sąsiedztwa. Szczegóły Senior: Domyślnie IS-IS stosuje `hello-padding` do MTU (9216 bajtów). Jeśli port lub transport pośredni wycina ramki powyżej 1500 bajtów, relacja IS-IS nie wstaje — zapobiegając cichym czarnym dziurom VXLAN. OSPF sprawdza MTU tylko w DBD i można go obejść przez `mtu-ignore`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest cel ustawienia `is-type level-2-only` i `metric-style wide` w underlay IS-IS na NX-OS?',
          a: 'B1-B2: `level-2-only` utrzymuje fabrykę w jednym płaskim obszarze, a `wide` metrics zapewniają precyzyjne koszty szybkim łączom. Szczegóły Senior: `level-2-only` eliminuje podwójne silniki SPF L1/L2 i sumaryzację na granicach obszarów. `metric-style wide` rozszerza metryki z 6 bitów (maks. 63) do 24 bitów (TLV 135), umożliwiając poprawne rozróżnienie 10G, 25G, 100G i 400G.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego IS-IS jest z natury odporny na spoofing IP płaszczyzny sterowania na łączach Spine-Leaf?',
          a: 'B1-B2: IS-IS działa bezpośrednio nad ramkami Ethernet Warstwy 2 zamiast w pakietach IP. Szczegóły Senior: W odróżnieniu od OSPF (IP 89) czy BGP (TCP 179), IS-IS enkapsuluje PDU w surowych ramkach 802.3/LLC (multicast MAC `0180.c200.0014`/`0015`). Zdalny atakujący nie może przyroutować sfałszowanego pakietu IS-IS przez skoki L3 do CPU przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym obsługa zmiany loopbacka `/32` VTEP w IS-IS różni się od zmiany fizycznej topologii łącza?',
          a: 'B1-B2: Dodanie loopbacka uruchamia jedynie lekką aktualizację prefiksów bez przeliczania całego grafu. Szczegóły Principal: IS-IS rozdziela topologię łącz (IS Neighbor TLV) od dołączonych prefiksów IP (Extended IP Reachability TLV). Zmiana `/32` `loopback1` wykonuje częściowe obliczenie PRC nad istniejącym drzewem SPT bez pełnego Dijkstra SPF.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-ul-ebgp-underlay
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-ebgp-underlay',
    {
      title: 'Two-AS проти Multi-AS eBGP Underlay: схема ASN, maximum-paths і пастки перезапису next-hop',
      designBrief:
        'Порівняйте архітектури Two-AS та Multi-AS RFC 7938 eBGP underlay на Nexus 9000, уникаючи відхилення через AS-path loop, path-hunting і помилок перезапису next-hop у EVPN.',
      overview:
        'За зразком гіперскейл-ЦОД (**RFC 7938**), **eBGP** може повністю замінити OSPF/IS-IS як underlay VXLAN, працюючи єдиним сімейством протоколів для underlay IPv4 та overlay EVPN — або несучи iBGP EVPN поверх eBGP underlay. Проєктування eBGP underlay вимагає вибору між **Two-AS** (усі Spine в одній ASN, усі Leaf у другій) і **Multi-AS** (спільна ASN Spine, унікальна 4-байтова приватна ASN на кожен Leaf/пару vPC), із точним керуванням `maximum-paths`, обходом AS-path і **`next-hop-unchanged`** для overlay.',
      keyConcepts: [
        {
          term: 'Модель Multi-AS eBGP (стандарт RFC 7938)',
          detail: 'Усі Spine ділять одну ASN (наприклад, `65000`), а кожен Leaf або пара vPC отримує унікальну ASN (`65101`, `65102` чи 4-байтову `4200000101`). Spine не пересилають маршрути між собою, а Leaf приймають префікси інших Leaf без обходу AS-path loop.'
        },
        {
          term: 'Модель Two-AS eBGP і пастка петлі AS-Path',
          detail: 'Усі Spine мають ASN `65000`, а всі Leaf — `65100`. Оскільки BGP відкидає префікси зі своєю ж ASN (`65100`), Leaf мовчки дропають усі `/32` VTEP інших Leaf без явної директиви `allowas-in 1` на Leaf (або `as-override` / `disable-peer-as-check` на Spine).'
        },
        {
          term: 'Звʼязок underlay IPv4 і overlay EVPN (`next-hop-unchanged`)',
          detail: 'Коли EVPN іде тими самими eBGP-сесіями, стандартний eBGP перезаписує `next-hop` на `/31` IP комутатора Spine, втягуючи Spine у шлях даних VXLAN. На Spine обовʼязково задають `next-hop-unchanged` для `l2vpn evpn`, зберігаючи звичайний next-hop-self для underlay IPv4.'
        },
        {
          term: 'ECMP і `bgp bestpath as-path multipath-relax`',
          detail: 'У симетричній фабриці Clos `maximum-paths 16` вмикає eBGP ECMP через Spine. Якщо різні Spine чи поди мають відмінні номери AS рівної довжини, потрібна команда `bestpath as-path multipath-relax` для балансування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запобігання Path-Hunting і згасанню маршрутів',
          detail: 'У Two-AS чи Multi-AS eBGP при перезавантаженні Leaf комутатори Spine можуть тимчасово шукати обхідні шляхи через сусідні Leaf за слабкої фільтрації. Застосовуйте жорсткі prefix-list (`ONLY_LOOPBACKS` `/32` ge 32 le 32) на лінках Spine-Leaf, щоб Leaf ніколи не ставали транзитними роутерами.'
        },
        {
          title: 'Узгодження ASN пари vPC у Multi-AS',
          detail: 'У фабриці Multi-AS обидва вузли пари vPC VTEP можуть використовувати спільну Leaf ASN (з `allowas-in 1` за потреби) або унікальні ASN; спільна ASN пари vPC дає однакову довжину AS-path для префіксів `/32` Anycast VTEP на віддалених Leaf.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте eBGP `l2vpn evpn` через Spine без `next-hop-unchanged` у `l2vpn evpn` та `retain route-target all` на Spine! Без `next-hop-unchanged` Spine перезапише next-hop на себе й зламає VXLAN, а без `retain route-target all` Spine відкине всі маршрути EVPN через відсутність локальних VRF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною ASN, `allowas-in` чи `next-hop-unchanged` на робочому Spine виконайте його дренаж через `bgp graceful-shutdown` (RFC 8326), зафіксуйте `checkpoint pre-ebgp-policy`, перевірте `show bgp ipv4 unicast` і `show bgp l2vpn evpn` та тримайте `rollback running-config checkpoint pre-ebgp-policy`.'
        }
      ],
      cliTitles: [
        'Multi-AS eBGP Underlay (Spine AS 65000 і Leaf AS 65101) (Simulated evidence)',
        'Виправлення пастки Two-AS і перевірка next-hop-unchanged на Spine EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast 10.255.1.12/32` відображає `16` (відповідно до кількості Spine) ECMP-шляхів через `/31` next-hop Spine, а `show bgp l2vpn evpn` підтверджує `next-hop` безпосередньо на VTEP `10.255.1.12` без підміни на Spine.',
      comparisonTable: {
        title: 'Two-AS проти Multi-AS eBGP Underlay (RFC 7938)',
        headers: ['Критерій', 'Two-AS eBGP (Spine AS + спільна Leaf AS)', 'Multi-AS eBGP (Spine AS + унікальна Leaf AS)'],
        rows: [
          ['Планування ASN', 'Тривіальне (лише 2 ASN на всю фабрику)', 'Таблиця ASN на кожен Leaf/пару (4-байтні приватні)'],
          ['Обробка петлі AS-Path', 'Потребує `allowas-in 1` або `as-override`', 'Нативний захист від петель BGP працює без змін'],
          ['Ризик path-hunting', 'Вищий без жорстких фільтрів на Leaf', 'Нижчий (унікальні ASN усувають петлі)'],
          ['Однорідність шаблонів', 'Ідентична конфігурація BGP ASN на кожному Leaf', 'Параметризована ASN через Ansible/NDFC'],
          ['Відповідність RFC 7938', 'Спрощений корпоративний варіант', 'Суворий гіперскейл-стандарт RFC 7938']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Two-AS eBGP underlay Leaf не отримують віддалені `/32` VTEP від Spine, попри сесії у стані Established',
          causes: [
            'Усі Leaf мають ASN `65100`, тому префікс із `AS_PATH: 65000 65100` спрацьовує на вбудованій перевірці петлі AS-path і відкидається.',
            'Prefix-list на Spine чи Leaf фільтрує анонси `/32`.'
          ],
          resolution: [
            'Додайте `allowas-in 1` у `address-family ipv4 unicast` сусіда Spine на Leaf (або `disable-peer-as-check` / `as-override` на Spine) і перевірте `received-routes`.',
            'Обовʼязково застосуйте суворий prefix-list (`ge 32 le 32`), щоб Leaf не стали транзитними вузлами при активному `allowas-in`.'
          ]
        },
        {
          symptom: 'Маршрути EVPN присутні в BGP, але трафік орендарів падає на CPU Spine або не проходить між Leaf',
          causes: [
            'EVPN іде по eBGP-сесіях, але на Spine забули `next-hop-unchanged` у `address-family l2vpn evpn`, через що next-hop перезаписався на `/31` IP Spine.',
            'На Spine відсутня команда `retain route-target all`, і маршрути EVPN відкидаються.'
          ],
          resolution: [
            'Налаштуйте `retain route-target all` глобально під `address-family l2vpn evpn` та `next-hop-unchanged` на сусідах Spine, виконайте `clear bgp l2vpn evpn * soft`.',
            'Переконайтеся, що `next-hop` у EVPN вказує на `loopback1` VTEP віддаленого Leaf.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Multi-AS eBGP Underlay та аудит звʼязності Next-Hop',
        objectives: [
          'Побудувати Multi-AS eBGP IPv4 underlay з анонсом префіксів `/32` `loopback0` і `loopback1`',
          'Перевірити ECMP-балансування та поведінку `next-hop-unchanged` для EVPN'
        ],
        steps: [
          'Призначте ASN `65000` на Spine і `65101`/`65102` на Leaf із `/31` P2P eBGP-сесіями.',
          'Анонсуйте лише `/32` loopback через суворий `prefix-list` (`ge 32 le 32`) й увімкніть `maximum-paths 16`.',
          'Протестуйте поведінку при відсутності `allowas-in 1` у варіанті Two-AS та перевірте `show bgp ipv4 unicast <vtep-ip>`.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому операційна різниця між Two-AS і Multi-AS eBGP underlay?',
          a: 'B1-B2: Two-AS використовує одну ASN для всіх Spine й одну спільну для всіх Leaf, а Multi-AS дає кожному Leaf власну ASN. Деталі Senior: Multi-AS відповідає RFC 7938, де вбудований захист від петель BGP працює природно без `allowas-in` чи `as-override`, спрощуючи запобігання path-hunting. Two-AS полегшує ручні шаблони однаковою ASN, але вимагає `allowas-in 1` і жорсткої фільтрації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому eBGP EVPN на Spine потребує `next-hop-unchanged` і `retain route-target all`?',
          a: 'B1-B2: Spine мають прозоро передавати маршрути EVPN далі, не відкидаючи їх і не стаючи на шляху тунелю. Деталі Principal: Оскільки Spine зазвичай не мають клієнтських VRF і NVE, фільтр route-target відкидає EVPN-маршрути без `retain route-target all`. До того ж eBGP за замовчуванням змінює `next-hop` на `/31` IP Spine; `next-hop-unchanged` зберігає VTEP `/32` Leaf.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Leaf у фабриці Two-AS eBGP повинні мати суворі вхідні/вихідні prefix-list на лінках до Spine?',
          a: 'B1-B2: Дозвіл приймати власну ASN назад (`allowas-in`) вимикає базовий захист від маршрутних петель. Деталі Senior: Оскільки `allowas-in 1` приймає префікси зі своєю ASN, помилковий редистрибут чи витік `/31` здатен утворити петлю через Leaf як транзит між Spine. Суворі списки лише `/32` loopback гарантують відсутність транзиту через Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли архітектор обирає звʼязку eBGP IPv4 underlay + iBGP EVPN overlay замість чистого eBGP для обох?',
          a: 'B1-B2: Відокремлення underlay eBGP від overlay iBGP позбавляє правил `next-hop-unchanged` та ізолює площини керування. Деталі Principal: Підхід eBGP для `/32` underlay та iBGP (`loopback0` до Spine Route Reflector) для `l2vpn evpn` автоматично зберігає `next-hop` EVPN і відділяє флапи фізичних лінків від сесій EVPN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Two-AS vs Multi-AS eBGP Underlay: schemat ASN, maximum-paths i pułapki nadpisywania next-hop',
      designBrief:
        'Porównaj architektury Two-AS i Multi-AS RFC 7938 eBGP underlay na Nexus 9000, unikając odrzucania tras przez pętlę AS-path, path-huntingu oraz błędów nadpisania next-hop w EVPN.',
      overview:
        'Wzorowany na centrach danych hyperscale (**RFC 7938**) protokół **eBGP** może całkowicie zastąpić OSPF/IS-IS jako underlay VXLAN, wykorzystując jedną rodzinę protokołów dla underlay IPv4 i overlay EVPN — lub przenosząc iBGP EVPN nad eBGP underlay. Projektowanie eBGP underlay wymaga wyboru między modelem **Two-AS** (wszystkie Spine w jednym ASN, wszystkie Leaf w drugim) a **Multi-AS** (wspólny ASN Spine, unikalny 4-bajtowy prywatny ASN na Leaf/parę vPC) przy precyzyjnym strojeniu `maximum-paths`, omijaniu pętli AS-path oraz **`next-hop-unchanged`**.',
      keyConcepts: [
        {
          term: 'Model Multi-AS eBGP (standard RFC 7938)',
          detail: 'Wszystkie Spine współdzielą jeden ASN (np. `65000`), podczas gdy każdy Leaf lub para vPC otrzymuje unikalny ASN (`65101`, `65102` lub 4-bajtowy `4200000101`). Spine nie odsyłają sobie tras nawzajem, a Leafy akceptują prefiksy innych Leafów bez wyłączania ochrony AS-path.'
        },
        {
          term: 'Model Two-AS eBGP i pułapka pętli AS-Path',
          detail: 'Wszystkie Spine mają ASN `65000`, a wszystkie Leafy mają `65100`. Ponieważ BGP odrzuca prefiksy z własnym ASN (`65100`), Leafy po cichu gubią wszystkie `/32` VTEP innych Leafów bez jawnego `allowas-in 1` na Leaf (lub `as-override` / `disable-peer-as-check` na Spine).'
        },
        {
          term: 'Sprzężenie underlay IPv4 z overlay EVPN (`next-hop-unchanged`)',
          detail: 'Gdy EVPN działa na tych samych sesjach eBGP, domyślny eBGP nadpisuje `next-hop` na adres `/31` Spine na każdym skoku — wciągając Spine w ścieżkę danych VXLAN. Spine musi ustawić `next-hop-unchanged` dla `l2vpn evpn`, zachowując normalny next-hop-self dla underlay IPv4.'
        },
        {
          term: 'ECMP i `bgp bestpath as-path multipath-relax`',
          detail: 'W symetrycznej fabryce Clos `maximum-paths 16` włącza ECMP eBGP przez Spine. Jeśli kiedykolwiek różne Spine lub pody wprowadzą różne numery AS o równej długości ścieżki, wymagane jest `bestpath as-path multipath-relax`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ograniczanie Path-Hunting i niestabilności tras',
          detail: 'W Two-AS lub Multi-AS eBGP podczas restartu Leaf przełączniki Spine mogą chwilowo szukać ścieżek okrężnych przez sąsiednie Leafy przy luźnym filtrowaniu. Stosuj ścisłe prefix-listy (`ONLY_LOOPBACKS` `/32` ge 32 le 32) na łączach Spine-Leaf, aby Leaf nigdy nie pełnił roli routera tranzytowego.'
        },
        {
          title: 'Dopasowanie ASN pary vPC w Multi-AS',
          detail: 'W fabryce Multi-AS oba przełączniki pary vPC VTEP mogą dzielić ten sam Leaf ASN (z `allowas-in 1` w razie potrzeby) lub mieć własne ASN; wspólny ASN pary vPC zapewnia identyczną długość AS-path dla tras `/32` Anycast VTEP na zdalnych Leafach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj eBGP `l2vpn evpn` przez Spine bez `next-hop-unchanged` w rodzinie `l2vpn evpn` ORAZ `retain route-target all` na Spine! Brak `next-hop-unchanged` kieruje tunel VXLAN na Spine, a brak `retain route-target all` powoduje odrzucenie wszystkich tras EVPN na Spine bez lokalnych VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą ASN, `allowas-in` czy `next-hop-unchanged` na produkcyjnym Spine zdrenuj go przez `bgp graceful-shutdown` (RFC 8326), zapisz `checkpoint pre-ebgp-policy`, zweryfikuj `show bgp ipv4 unicast` oraz `show bgp l2vpn evpn` i zachowaj `rollback running-config checkpoint pre-ebgp-policy`.'
        }
      ],
      cliTitles: [
        'Multi-AS eBGP Underlay (Spine AS 65000 i Leaf AS 65101) (Simulated evidence)',
        'Naprawa pułapki Two-AS i weryfikacja next-hop-unchanged na Spine EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast 10.255.1.12/32` pokazuje `16` (zgodnie z liczbą Spine) ścieżek ECMP przez `/31` next-hopy Spine, a `show bgp l2vpn evpn` potwierdza `next-hop` wskazujący bezpośrednio VTEP `10.255.1.12` zamiast interfejsu Spine.',
      comparisonTable: {
        title: 'Two-AS vs Multi-AS eBGP Underlay (RFC 7938)',
        headers: ['Kryterium', 'Two-AS eBGP (Spine AS + wspólny Leaf AS)', 'Multi-AS eBGP (Spine AS + unikalny Leaf AS)'],
        rows: [
          ['Planowanie ASN', 'Trywialne (tylko 2 ASN w całej fabryce)', 'Tabela ASN na Leaf/parę (4-bajtowe prywatne)'],
          ['Obsługa pętli AS-Path', 'Wymaga `allowas-in 1` lub `as-override`', 'Natywna ochrona przed pętlami BGP działa bez zmian'],
          ['Ryzyko path-hunting', 'Wyższe bez ścisłego filtrowania na Leaf', 'Niższe (unikalne ASN zapobiegają niejednoznaczności)'],
          ['Jednolitość szablonów', 'Identyczna konfiguracja BGP ASN na każdym Leaf', 'Parametryzacja ASN w Ansible/NDFC'],
          ['Zgodność z RFC 7938', 'Uproszczony wariant korporacyjny', 'Ścisły standard hyperscale RFC 7938']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Two-AS eBGP underlay Leafy nie dostają zdalnych `/32` VTEP od Spine mimo stanu Established',
          causes: [
            'Wszystkie Leafy dzielą ASN `65100`, więc prefiks z `AS_PATH: 65000 65100` wyzwala wbudowaną kontrolę pętli AS-path BGP i jest odrzucany.',
            'Prefix-list na Spine lub Leaf wycina ogłoszenia `/32`.'
          ],
          resolution: [
            'Dodaj `allowas-in 1` pod `address-family ipv4 unicast` sąsiada Spine na Leaf (lub `disable-peer-as-check` / `as-override` na Spine) i sprawdź `received-routes`.',
            'Stosuj ścisłe prefix-listy (`ge 32 le 32`) na łączach Spine-Leaf, aby Leafy nie stały się przypadkowym tranzytem przy aktywnym `allowas-in`.'
          ]
        },
        {
          symptom: 'Trasy EVPN są w BGP, ale ruch tenantów trafia na CPU Spine lub całkowicie zamiera między Leafami',
          causes: [
            'EVPN biegnie po sesjach eBGP, a Spine pominął `next-hop-unchanged` w `address-family l2vpn evpn`, nadpisując next-hop własnym `/31`.',
            'Spine pominął `retain route-target all`, przez co trasy EVPN są odrzucane na Spine.'
          ],
          resolution: [
            'Skonfiguruj `retain route-target all` globalnie pod `address-family l2vpn evpn` oraz `next-hop-unchanged` per sąsiad na Spine i uruchom `clear bgp l2vpn evpn * soft`.',
            'Potwierdź, że `next-hop` w EVPN odpowiada IP `loopback1` VTEP zdalnego Leaf.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Multi-AS eBGP Underlay oraz audyt sprzężenia Next-Hop',
        objectives: [
          'Zbudować Multi-AS eBGP IPv4 underlay ogłaszający prefiksy `/32` `loopback0` i `loopback1`',
          'Zweryfikować wielościeżkowość ECMP oraz zachowanie `next-hop-unchanged` dla EVPN'
        ],
        steps: [
          'Przydziel ASN `65000` przełącznikom Spine oraz `65101`/`65102` przełącznikom Leaf z sesjami `/31` P2P eBGP.',
          'Ogłaszaj wyłącznie `/32` loopbacki przez ścisłą `prefix-list` (`ge 32 le 32`) i włącz `maximum-paths 16`.',
          'Przetestuj skutek pominięcia `allowas-in 1` w wariancie Two-AS i sprawdź `show bgp ipv4 unicast <vtep-ip>`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica operacyjna między underlay eBGP Two-AS a Multi-AS?',
          a: 'B1-B2: Two-AS używa jednego ASN dla wszystkich Spine i jednego wspólnego dla Leafów, podczas gdy Multi-AS daje każdemu Leafowi osobny ASN. Szczegóły Senior: Multi-AS jest zgodne z RFC 7938, gdzie natywna ochrona przed pętlami AS-path działa bez `allowas-in` ani `as-override`, ułatwiając uniknięcie path-huntingu. Two-AS upraszcza ręczne szablony jednakowym ASN kosztem wymogu `allowas-in 1` i ścisłego filtrowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego eBGP EVPN na przełącznikach Spine wymaga `next-hop-unchanged` i `retain route-target all`?',
          a: 'B1-B2: Spine muszą przekazywać trasy EVPN dalej bez ich odrzucania i bez wstawiania się w ścieżkę tunelu. Szczegóły Principal: Spine zazwyczaj nie mają VRF klientów ani interfejsów NVE, więc automatyczny filtr route-target odrzuca trasy EVPN bez `retain route-target all`. Ponadto eBGP nadpisuje `next-hop` na `/31` Spine; `next-hop-unchanged` zachowuje IP `/32` VTEP źródłowego Leaf.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Leafy w fabryce Two-AS eBGP muszą wymuszać ścisłe prefix-listy na łączach do Spine?',
          a: 'B1-B2: Akceptacja własnego ASN z powrotem (`allowas-in`) znosi wbudowane zabezpieczenie przed pętlami routingu. Szczegóły Senior: Ponieważ `allowas-in 1` pozwala Leafowi przyjąć prefiks z własnym ASN, błędna redystrybucja lub wyciek `/31` może utworzyć pętlę przez Leaf jako tranzyt między Spine. Ścisłe listy tylko `/32` loopback blokują tranzyt przez Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy architekt powinien połączyć underlay eBGP IPv4 z overlay iBGP EVPN zamiast czystego eBGP dla obu?',
          a: 'B1-B2: Rozdzielenie underlay eBGP od overlay iBGP zwalnia z reguł `next-hop-unchanged` i izoluje płaszczyzny sterowania. Szczegóły Principal: eBGP dla osiągalności `/32` underlay i iBGP (`loopback0` do Spine Route Reflector) dla `l2vpn evpn` automatycznie zachowują `next-hop` EVPN oraz izolują niestabilności fizycznych łącz od sesji EVPN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-ul-ecmp-hashing
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-ecmp-hashing',
    {
      title: 'Балансування ECMP в Underlay, maximum-paths, асиметричні збої та запобігання поляризації хешу',
      designBrief:
        'Забезпечте рівномірний розподіл ECMP на фабриках Nexus 9000 Spine-Leaf завдяки ентропії зовнішнього UDP source-port, resilient hashing і усуненню поляризації хешу.',
      overview:
        'Фабрика Clos VXLAN реалізує повну бісекційну смугу лише за рівномірного розподілу потоків по всіх Spine через апаратний **ECMP**. Оскільки VXLAN загортає кадри в однаковий зовнішній заголовок IP/UDP між двома `/32` VTEP, просте L3-хешування спрямувало б увесь трафік Leaf-to-Leaf на один Spine! VTEP Nexus 9000 хешують внутрішній кортеж клієнта у випадковий **зовнішній UDP source port** (`49152–65535`), а комутатори фабрики потребують **`maximum-paths`**, L4-хешування та різних seed-значень проти **поляризації ECMP**.',
      keyConcepts: [
        {
          term: 'Ентропія зовнішнього UDP Source-Port у VXLAN',
          detail: 'За RFC 7348 вхідний VTEP обчислює хеш внутрішнього L2/L3/L4-заголовка та записує його в **зовнішній UDP source port** (`dst port 4789`). Spine достатньо стандартного L3+L4 ECMP-хешування (`src-ip, dst-ip, src-port, dst-port`) без парсингу внутрішнього VXLAN.'
        },
        {
          term: 'Поляризація хешу ECMP між рівнями фабрики',
          detail: 'Якщо кожен рівень (Leaf ECMP, Spine ECMP, нижчий Port-Channel) застосовує ідентичний алгоритм і seed, потоки з Bucket 1 першого рівня знову лягають у Bucket 1 другого — залишаючи паралельні лінки порожніми (**поляризація**). Nexus 9000 використовує унікальні `universal-id` / `rotate`.'
        },
        {
          term: 'Протокольний `maximum-paths` проти ширини апаратного ECMP',
          detail: 'Типовий `maximum-paths` (часто 8 в OSPF/BGP) мовчки обрізає ECMP у фабриках із 16 Spine чи парними лінками! Приводьте `maximum-paths` у відповідність до кількості шляхів (16, 32 або 64), щоб RIB завантажив усі шляхи в Cloud Scale ASIC.'
        },
        {
          term: 'Стійке хешування ECMP (`ecmp resilient`)',
          detail: 'Без resilient hashing флап одного лінка Spine перехешовує всі активні кошики ECMP, тимчасово перемішуючи пакети сторонніх TCP/storage-потоків. Апаратне **resilient hashing** перенаправляє лише потоки пошкодженого лінка.'
        }
      ],
      architectureDetails: [
        {
          title: 'Асиметричний збій шляху та тихі втрати',
          detail: 'Якщо один лінк Spine-Leaf має оптичні помилки FCS/CRC без падіння носія (або ріже jumbo), ECMP кидає 1/N потоків VXLAN у битий шлях — викликаючи загадкові вибіркові таймаути для частини TCP-портів.'
        },
        {
          title: 'Нюанс суто L2 / не-IP внутрішнього трафіку',
          detail: 'Чисті L2 не-IP кадри (ARP/FCoE) всередині VXLAN не мають TCP/UDP-портів; Cloud Scale ASIC у Nexus включають внутрішні MAC-адреси в обчислення зовнішнього UDP source-port, тож навіть L2-трафік розподіляється по Spine.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Зміна глобального `ip load-sharing address` або `rotate` перепрограмовує таблиці ECMP/port-channel в ASIC і здатна короткочасно змістити активні потоки (поодинока перестановка пакетів). Виконуйте це лише у вікні змін.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед тюнінгом ECMP seed або resilient hashing зніміть базові `show ip load-sharing` та завантаження портів (`show interface counters`), створіть `checkpoint pre-ecmp-tune`, перевірте баланс Tx/Rx і за погіршення поляризації виконайте `rollback running-config checkpoint pre-ecmp-tune`.'
        }
      ],
      cliTitles: [
        'L3+L4 ECMP-хешування NX-OS, seed проти поляризації та Resilient Hashing (Simulated evidence)',
        'Аудит кількості шляхів ECMP, прогнозування шляху та перекосу трафіку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` підтверджує `source-destination port` із заданим `universal-id`, `show ip route 10.255.1.12/32` показує рівноважні next-hop через усі Spine, а `show routing hash` видає різні інтерфейси при зміні зовнішнього UDP source-port (`51234` проти `51235`).',
      comparisonTable: {
        title: 'Режими хешування ECMP у фабриках VXLAN Underlay',
        headers: ['Режим хешування', 'Вхідні поля', 'Поведінка VXLAN', 'Ризик поляризації'],
        rows: [
          ['Лише L3 (`source-destination`)', 'Зовнішні Src IP + Dst IP', 'Весь трафік між Leaf A і Leaf B іде через 1 Spine', 'Критичний (поляризація потоків)'],
          ['L3+L4 (`source-destination port`)', 'Зовнішні IP + UDP Src/Dst порти', 'Розподіл по всіх Spine завдяки внутрішній ентропії', 'Помірний за однакових seed на рівнях'],
          ['L3+L4 + унікальний `universal-id` / `rotate`', 'Зовнішній 4-кортеж + seed вузла', 'Збалансований розподіл у багаторівневих Clos', 'Низький (декорельовано між рівнями)'],
          ['Resilient ECMP', 'Кільце консистентного хешу', 'Не зачіпає здорові потоки під час флапу лінка', 'Низький']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Один Spine несе 80%+ трафіку VXLAN, тоді як сусідні Spine майже порожні',
          causes: [
            '`ip load-sharing` налаштовано лише за L3 (`source-destination` без `port`), ігноруючи ентропію зовнішнього UDP source-port.',
            'Однакові алгоритми/seed на Leaf і Spine спричинили поляризацію, або `maximum-paths` менший за кількість Spine.'
          ],
          resolution: [
            'Переконайтеся, що `show ip load-sharing` містить `port` (L4), і задайте різні `universal-id` / `rotate` по рівнях фабрики.',
            'Перевірте `show ip route <vtep-ip>` на наявність усіх аплінків Spine у RIB (`maximum-paths` >= кількості Spine).'
          ]
        },
        {
          symptom: 'Частина TCP-сесій між двома VTEP зависає, тоді як інші сесії між тими самими хостами працюють ідеально',
          causes: [
            'Один лінк Spine-Leaf у пулі ECMP має приховані помилки оптики/CRC або дропи MTU, вражаючи лише ті потоки, чий UDP source-port хешується на нього.',
            'Звичайний `ping` між VTEP хешується на здоровий Spine, маскуючи несправний лінк.'
          ],
          resolution: [
            'Перевірте `show interface counters errors` та `show queuing interface` на всіх аплінках Spine і Leaf на предмет FCS/CRC або tail-дропів.',
            'За допомогою `show routing hash` або тестів із перебором UDP-портів виявіть і дренуйте пошкоджений лінк.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ентропії VXLAN ECMP і поляризації хешу',
        objectives: [
          'Перевірити L3+L4 ECMP-хешування з ентропією UDP source-port VXLAN',
          'Протестувати `show routing hash` по аплінках Spine та налаштувати `maximum-paths`'
        ],
        steps: [
          'Налаштуйте `ip load-sharing address source-destination port` із різними `universal-id` на Spine та Leaf.',
          'Переконайтеся, що `show ip route 10.255.1.12/32` встановлює всі рівноважні next-hop до Spine в межах `maximum-paths`.',
          'Виконайте `show routing hash 10.255.1.11 10.255.1.12 ip-proto 17 src-port <50000..50010> dst-port 4789` та підтвердьте розподіл по всіх аплінках.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому VXLAN не застрягає на одному лінку Spine, якщо весь трафік має однакові IP-адреси VTEP джерела й призначення?',
          a: 'B1-B2: Відправник VTEP записує хеш внутрішнього пакета в зовнішній UDP source port, даючи Spine різні порти для хешування. Деталі Senior: За RFC 7348 вхідний VTEP хешує внутрішній 5-кортеж у зовнішній UDP source port (`49152–65535`) зі сталим портом призначення `4789`. Коли Spine хешують за L3+L4 (`source-destination port`), потоки розходяться по всіх Spine.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що таке поляризація хешу ECMP у фабриці Spine-Leaf і як їй запобігти?',
          a: 'B1-B2: Поляризація виникає, коли сусідні комутатори рахують однаковий хеш і зганяють увесь трафік в одну частину лінків. Деталі Senior: Якщо Leaf ECMP і Spine ECMP або LACP використовують ідентичний поліном та seed, уже відфільтровані потоки з кошика X знову лягають у кошик X на наступному стрибку, залишаючи паралельні порти порожніми. Різні `universal-id` чи ротація по рівнях розривають кореляцію.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому звичайний `ping` часто проходить під час часткової асиметричної деградації ECMP у VXLAN?',
          a: 'B1-B2: Стандартний ICMP ping перевіряє лише один шлях із багатьох паралельних лінків ECMP. Деталі Senior: ICMP має фіксовані IP і не має змінних L4-портів, тому завжди хешується на один конкретний Spine. Якщо цей Spine здоровий, а сусідній дропає jumbo чи має CRC, ping покаже 100% успіху, поки клієнтські TCP-потоки рватимуться.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку операційну перевагу дає апаратне resilient ECMP hashing під час флапів лінка?',
          a: 'B1-B2: Воно залишає здорові потоки на їхніх поточних лінках замість перемішування всього трафіку при падінні одного кабелю. Деталі Principal: Класичне modulo-N хешування перерозподіляє майже всі потоки при зміні N на N-1, викликаючи перестановку пакетів для storage/RoCE чи TCP. Resilient hashing переносить лише частку `1/N` відмовленого члена.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Przekazywanie ECMP w Underlay, maximum-paths, awarie asymetryczne i zapobieganie polaryzacji hasza',
      designBrief:
        'Zapewnij równomierny rozkład ruchu ECMP w fabrykach Nexus 9000 Spine-Leaf dzięki entropii zewnętrznego portu źródłowego UDP, resilient hashing oraz eliminacji polaryzacji hasza.',
      overview:
        'Fabryka Clos VXLAN osiąga pełną przepustowość bisekcyjną wyłącznie przy równomiernym rozkładzie przepływów na wszystkie Spine przez sprzętowe **ECMP**. Ponieważ VXLAN opakowuje ruch w ten sam zewnętrzny nagłówek IP/UDP między parą `/32` VTEP, zwykłe haszowanie L3 wysłałoby cały ruch Leaf-do-Leaf na jeden Spine! VTEP Nexus 9000 haszują wewnętrzną piątkę klienta do losowego **zewnętrznego portu źródłowego UDP** (`49152–65535`), a przełączniki fabryki wymagają **`maximum-paths`**, haszowania L4 i różnych ziaren przeciw **polaryzacji ECMP**.',
      keyConcepts: [
        {
          term: 'Entropia zewnętrznego portu źródłowego UDP w VXLAN',
          detail: 'Zgodnie z RFC 7348 wejściowy VTEP oblicza hasz z wewnętrznego nagłówka L2/L3/L4 i wpisuje go do **zewnętrznego portu źródłowego UDP** (`dst port 4789`). Spine nie muszą analizować wnętrza VXLAN — standardowe haszowanie L3+L4 ECMP (`src-ip, dst-ip, src-port, dst-port`) naturalnie rozkłada ruch.'
        },
        {
          term: 'Polaryzacja hasza ECMP między warstwami fabryki',
          detail: 'Jeśli każda warstwa (Leaf ECMP, Spine ECMP, podrzędny Port-Channel) stosuje ten sam algorytm i ziarno, przepływy z koszyka 1 w warstwie 1 trafiają znowu do koszyka 1 w warstwie 2 — pozostawiając równoległe łącza puste (**polaryzacja**). Nexus 9000 używa unikalnych `universal-id` / `rotate`.'
        },
        {
          term: 'Protokołowe `maximum-paths` vs szerokość sprzętowego ECMP',
          detail: 'Domyślne `maximum-paths` (często 8 w OSPF/BGP) po cichu obcina ECMP w fabrykach z 16 Spine lub wieloma łączami! Dopasuj `maximum-paths` do pojemności grupy ECMP (16, 32 lub 64), aby RIB zainstalował wszystkie równoważne ścieżki w Cloud Scale ASIC.'
        },
        {
          term: 'Odporne haszowanie ECMP (`ecmp resilient`)',
          detail: 'Bez resilient hashing niestabilność jednego łącza Spine przelicza wszystkie koszyki ECMP, powodując chwilową zmianę kolejności pakietów w zdrowych sesjach TCP/storage. Sprzętowe **resilient hashing** przenosi wyłącznie przepływy z uszkodzonego łącza.'
        }
      ],
      architectureDetails: [
        {
          title: 'Asymetryczna awaria ścieżki i ciche straty pakietów',
          detail: 'Jeśli jedno łącze Spine-Leaf ma błędy optyczne FCS/CRC bez fizycznego rozłączenia (lub ucina ramki jumbo), ECMP kieruje 1/N przepływów VXLAN w uszkodzoną ścieżkę — wywołując zagadkowe przerwy tylko dla wybranych portów TCP.'
        },
        {
          title: 'Ruch wyłącznie L2 / nie-IP wewnątrz VXLAN',
          detail: 'Czyste ramki L2 nie-IP (ARP/FCoE) w VXLAN nie mają portów TCP/UDP; układy Nexus Cloud Scale włączają wewnętrzne adresy MAC do wyliczania zewnętrznego portu źródłowego UDP, więc nawet ruch L2 rozkłada się na Spine.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zmiana globalnego `ip load-sharing address` lub `rotate` przeprogramowuje sprzętowe tablice haszowania ECMP/port-channel w ASIC i może chwilowo przesunąć aktywne przepływy (przejściowa zmiana kolejności pakietów). Wykonuj ją tylko w oknie serwisowym.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą ziaren ECMP lub włączeniem resilient hashing zbierz bazowe `show ip load-sharing` oraz obciążenie portów (`show interface counters`), utwórz `checkpoint pre-ecmp-tune`, zweryfikuj równowagę Tx/Rx i w razie regresji wykonaj `rollback running-config checkpoint pre-ecmp-tune`.'
        }
      ],
      cliTitles: [
        'Haszowanie L3+L4 ECMP w NX-OS, ziarno antypolaryzacyjne i Resilient Hashing (Simulated evidence)',
        'Audyt liczby ścieżek ECMP, predykcji ścieżki oraz asymetrii ruchu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` raportuje `source-destination port` z zadanym `universal-id`, `show ip route 10.255.1.12/32` wymienia równoważne next-hopy przez wszystkie Spine, a `show routing hash` zwraca różne interfejsy przy zmianie portu źródłowego UDP (`51234` vs `51235`).',
      comparisonTable: {
        title: 'Tryby haszowania ECMP w fabrykach VXLAN Underlay',
        headers: ['Tryb haszowania', 'Analizowane pola', 'Zachowanie VXLAN', 'Ryzyko polaryzacji'],
        rows: [
          ['Tylko L3 (`source-destination`)', 'Zewnętrzne Src IP + Dst IP', 'Cały ruch między Leaf A i Leaf B trafia na 1 Spine', 'Krytyczne (polaryzacja przepływów)'],
          ['L3+L4 (`source-destination port`)', 'Zewnętrzne IP + porty UDP Src/Dst', 'Rozkład po wszystkich Spine przez entropię wewnętrzną', 'Umiarkowane przy identycznych ziarnach'],
          ['L3+L4 + unikalny `universal-id` / `rotate`', 'Zewnętrzna czwórka + ziarno węzła', 'Równomierny rozkład w wielostopniowym Clos', 'Niskie (dekorelacja między warstwami)'],
          ['Resilient ECMP', 'Pierścień spójnego haszowania', 'Chroni zdrowe przepływy przy awarii łącza', 'Niskie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jeden Spine przenosi ponad 80% ruchu VXLAN, podczas gdy równoległe Spine są prawie puste',
          causes: [
            '`ip load-sharing` ustawiono tylko na L3 (`source-destination` bez `port`), ignorując entropię zewnętrznego portu źródłowego UDP.',
            'Identyczne algorytmy/ziarna na Leaf i Spine wywołały polaryzację lub `maximum-paths` jest mniejsze niż liczba Spine.'
          ],
          resolution: [
            'Sprawdź, czy `show ip load-sharing` zawiera `port` (L4), oraz nadaj różne `universal-id` / `rotate` na warstwach fabryki.',
            'Zweryfikuj `show ip route <vtep-ip>`, potwierdzając instalację wszystkich uplinków Spine w RIB (`maximum-paths` >= liczbie Spine).'
          ]
        },
        {
          symptom: 'Wybrane sesje TCP między dwoma VTEP zrywają się, podczas gdy inne między tymi samymi hostami działają poprawnie',
          causes: [
            'Jedno łącze Spine-Leaf w grupie ECMP ma ciche błędy optyki/CRC lub gubi ramki jumbo, psując tylko przepływy o określonym porcie źródłowym UDP.',
            'Domyślny `ping` między VTEP haszuje się na zdrowy Spine, maskując wadliwe łącze.'
          ],
          resolution: [
            'Sprawdź `show interface counters errors` i `show queuing interface` na wszystkich uplinkach Spine oraz Leaf pod kątem FCS/CRC lub odrzuceń kolejki.',
            'Użyj `show routing hash` lub próbkowania z różnymi portami UDP, aby wyizolować i zdrenować wadliwe łącze.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja entropii VXLAN ECMP i polaryzacji hasza',
        objectives: [
          'Potwierdzić haszowanie L3+L4 ECMP z entropią portu źródłowego UDP VXLAN',
          'Przetestować `show routing hash` na uplinkach Spine i dopasować `maximum-paths`'
        ],
        steps: [
          'Skonfiguruj `ip load-sharing address source-destination port` z różnymi `universal-id` na Spine i Leaf.',
          'Sprawdź, czy `show ip route 10.255.1.12/32` instaluje wszystkie równoważne next-hopy Spine do granicy `maximum-paths`.',
          'Wykonaj `show routing hash 10.255.1.11 10.255.1.12 ip-proto 17 src-port <50000..50010> dst-port 4789` i potwierdź rozkład po wszystkich uplinkach.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego ruch VXLAN nie utyka na jednym łączu Spine mimo identycznej pary adresów IP VTEP?',
          a: 'B1-B2: Nadawczy VTEP wpisuje hasz pakietu wewnętrznego w zewnętrzny port źródłowy UDP, dając Spine różne porty do haszowania. Szczegóły Senior: Zgodnie z RFC 7348 wejściowy VTEP haszuje wewnętrzną piątkę do zewnętrznego portu źródłowego UDP (`49152–65535`) przy stałym porcie docelowym `4789`. Gdy Spine haszują po L3+L4 (`source-destination port`), przepływy rozkładają się na wszystkie Spine.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czym jest polaryzacja hasza ECMP w fabryce Spine-Leaf i jak jej zapobiegać?',
          a: 'B1-B2: Polaryzacja zachodzi, gdy kolejne przełączniki liczą ten sam hasz, spychając cały ruch na podzbiór łącz. Szczegóły Senior: Jeśli Leaf ECMP oraz Spine ECMP lub LACP stosują identyczny wielomian i ziarno, przepływy wybrane do koszyka X na pierwszym skoku znów trafią do koszyka X na kolejnym — głodząc sąsiednie porty. Odrębne `universal-id` lub rotacja między warstwami usuwa korelację.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `ping` często przechodzi podczas częściowej asymetrycznej awarii ECMP w VXLAN?',
          a: 'B1-B2: Zwykły ping ICMP testuje tylko jedną ścieżkę spośród wielu równoległych łącz ECMP. Szczegóły Senior: ICMP ma stałe adresy IP i brak zmiennych portów L4, więc zawsze haszuje się na jeden wybrany Spine. Jeśli ten Spine jest zdrowy, a sąsiedni gubi ramki jumbo lub ma błędy CRC, ping daje 100% sukcesu, podczas gdy wybrane sesje TCP zamierają.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką korzyść operacyjną daje sprzętowe resilient ECMP hashing podczas niestabilności łącza?',
          a: 'B1-B2: Utrzymuje zdrowe przepływy na ich dotychczasowych łączach zamiast tasować cały ruch po utracie jednego kabla. Szczegóły Principal: Zwykłe haszowanie modulo-N przelicza niemal wszystkie przepływy przy zmianie N na N-1, wywołując zmianę kolejności pakietów w ruchu storage/RoCE i TCP. Resilient hashing przenosi tylko ułamek `1/N` należący do uszkodzonego łącza.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-ul-bfd-convergence
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-bfd-convergence',
    {
      title: 'Апаратний BFD на лінках Spine-Leaf у NX-OS: таймери, захист CoPP і демпфірування',
      designBrief:
        'Прискорте виявлення відмов у underlay Spine-Leaf за допомогою апаратного BFD на NX-OS, одночасно захищаючи CPU контролера через тюнінг CoPP, демпфірування та безпечні межі таймерів.',
      overview:
        'Хоча прямий обрив волокна миттєво сигналізує Link-Down, **тихі збої пересилання** — одностороннє падіння оптичного RX, зависання лінійної карти або проблема проміжного DWDM — залишають фізичний носій UP, але дропають пакети. Без **BFD** OSPF чекає 40 секунд, а BGP — 180 секунд перед вилученням мертвого шляху ECMP! На Nexus 9000 Cloud Scale BFD може **вивантажуватися в апаратну частину** або захищатися CoPP, однак надто агресивні таймери без CoPP-запасу спричиняють масові хибні розриви під час сплесків CPU.',
      keyConcepts: [
        {
          term: 'Апаратно вивантажений Async BFD проти CPU-обробки BFD',
          detail: 'Старі комутатори обробляють кожен 50-мс пакет BFD на CPU супервізора. Nexus 9000 Cloud Scale підтримують **hardware-offloaded BFD** для однохопових P2P-лінків (`eth`), тримаючи keepalive поза основним CPU і сигналізуючи переходи стану через переривання.'
        },
        {
          term: 'Бюджетування таймерів (`50ms x 3` проти `100ms/300ms x 3`)',
          detail: 'У прямій оптичній фабриці ЦОД з апаратним BFD `interval 50 min_rx 50 multiplier 3` дає 150 мс реакції — або `100 min_rx 100 multiplier 3` (300 мс) із запасом. Багатохоповий CPU BFD вимагає мʼякших таймерів (`300ms x 3` або `500ms x 3`).'
        },
        {
          term: 'Захист CoPP (`copp-system-p-class-critical`)',
          detail: 'Коли пакети BFD проходять повільний шлях супервізора (або під час підняття сесій/багатохопового BFD), вони конкурують у критичній черзі CoPP (`UDP 3784/3785`). Занижений CoPP CIR/BC дропає keepalive BFD при сплесках BGP/ARP, хибно кладучи здорові сусідства!'
        },
        {
          term: 'Carrier Delay та демпфірування подій інтерфейсу',
          detail: 'Мерехтливий трансивер (`up/down/up`) провокує постійні перерахунки SPF і BGP. Поєднання BFD із **`dampening`** (експоненційним штрафом) або `carrier-delay` утримує нестабільний SFP/QSFP28 у стані down до заміни.'
        }
      ],
      architectureDetails: [
        {
          title: 'Однохоповий P2P BFD проти багатохопового BFD',
          detail: 'Вмикайте однохоповий BFD безпосередньо на фізичних `/31` лінках (`ip ospf bfd`, `isis bfd`, eBGP `bfd`). Уникайте агресивного суб-100-мс багатохопового BFD між loopback: він перевіряє лише один шлях ECMP і навантажує CPU.'
        },
        {
          title: 'Застереження щодо BFD Echo (`no bfd echo`)',
          detail: 'Режим BFD Echo завертає пакети крізь data plane партнера без його CPU, що конфліктує зі суворим uRPF, окремими політиками CoPP та DWDM. У Spine-Leaf NX-OS вимикайте echo (`no bfd echo`), надаючи перевагу стандартному async/hardware-offload.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не переносьте таймери BFD 15–50 мс на віртуальні комутатори (NX-OSv / EVE-NG), старі CPU-залежні карти або довгі канали DCI із жорстким CoPP! Під час стороннього сплеску BGP чи CPU сесії BFD падають одночасно по всій фабриці.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Впроваджуйте BFD поступово на одному Spine за раз (`checkpoint pre-bfd-enable`), спостерігайте `show bfd neighbors` + `show policy-map interface control-plane` 24 години на нуль дропів CoPP і тримайте `no bfd` / `rollback running-config checkpoint pre-bfd-enable`.'
        }
      ],
      cliTitles: [
        'Глобальний, інтерфейсний BFD та інтеграція з OSPF/BGP у NX-OS (Simulated evidence)',
        'Перевірка стану сесій BFD, апаратного offload і дропів CoPP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bfd neighbors details` показує `State: Up`, `Tx/Rx: 100ms/100ms, Multiplier: 3`, `Registered protocols: OSPF` (або `BGP`), `Offload: Yes`, а `show policy-map interface control-plane` фіксує `0 dropped` у `copp-system-p-class-critical`.',
      troubleshooting: [
        {
          symptom: 'Сесії BFD хаотично рвуться на кількох лінках Spine-Leaf під час масових ARP/BGP подій або опитувань',
          causes: [
            'Пакети BFD потрапляють на CPU супервізора (echo/multihop або платформа без offload) і ріжуться класом `copp-system-p-class-critical`.',
            'Занадто жорсткі таймери `50ms` із `bfd echo` через проміжний оптичний мультиплексор.'
          ],
          resolution: [
            'Перегляньте `show policy-map interface control-plane` на дропи в критичних класах і перевірте `Offload` у `show bfd neighbors details`.',
            'Збільште таймери до `100–300 ms x 3`, вимкніть `bfd echo` (`no bfd echo`) та перевірте профіль CoPP.'
          ]
        },
        {
          symptom: 'Сесія OSPF/BGP падає через BFD, хоча фізичний лінк світиться зеленим',
          causes: [
            'Односторонній обрив оптичного волокна або забруднений конектор блокує трафік BFD в один бік (BFD спрацював штатно!).',
            'Невідповідний CoPP чи ACL блокує UDP `3784`/`3785` з одного боку.'
          ],
          resolution: [
            'Перевірте `show interface Ethernet1/49 transceiver details` на просідання рівня RX (`dBm`) на обох кінцях.',
            'Дренуйте деградований лінк, очистьте або замініть патчкорд/оптику та перевірте стабільність `show bfd neighbors`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Субсекундне виявлення BFD і безпека CoPP',
        objectives: [
          'Привʼязати однохоповий BFD до OSPFv2/eBGP на P2P-лінках Spine-Leaf',
          'Змоделювати односторонню втрату пакетів та оцінити перемикання без дропів CoPP'
        ],
        steps: [
          'Увімкніть `feature bfd`, задайте `bfd interval 100 min_rx 100 multiplier 3`, `no bfd echo` та додайте `ip ospf bfd` (або BGP `bfd`).',
          'Перевірте, що `show bfd neighbors details` звітує `Up` і реєстрацію протоколу.',
          'Заблокуйте вхідний UDP `3784` ACL-фільтром на резервному лінку й зафіксуйте розрив сусідства за ~300 мс.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо потрібен BFD на оптичних лінках Spine-Leaf, якщо Ethernet вже миттєво фіксує Loss of Signal (LOS)?',
          a: 'B1-B2: Фізичний індикатор лишається увімкненим при односторонніх збоях оптики чи проміжного транспорту, тому BFD ловить тихі blackhole за мілісекунди. Деталі Senior: Через пасивний сплітер, DWDM або однобічний збій TX/RX носій залишається UP. Без BFD OSPF чекає 40с, а BGP 180с; BFD виводить битий шлях ECMP за ~150–300 мс.',
          difficulty: 'Foundation'
        },
        {
          q: 'Який ризик несуть агресивні таймери BFD без урахування CoPP або апаратного offload?',
          a: 'B1-B2: Якщо CPU перевантажиться й загубить пакети BFD, протокол хибно покладе здорові лінки та обвалить фабрику. Деталі Senior: Невивантажений BFD ділить черги CoPP супервізора з іншим службовим трафіком. Під час шторму маршрутів дропи CoPP чи затримки CPU призводять до одночасного таймауту всіх BFD-сесій.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому BFD в underlay слід привʼязувати до однохопових фізичних P2P-лінків, а не до багатохопових loopback-сесій?',
          a: 'B1-B2: Однохоповий BFD перевіряє конкретний кабель і може виконуватися апаратно в ASIC. Деталі Senior: Багатохоповий BFD між `loopback0` проходить лише одним зі шляхів ECMP (не бачачи збоїв на інших Spine) і не підтримує однохоповий апаратний offload, навантажуючи CPU.',
          difficulty: 'Senior'
        },
        {
          q: 'Як інтерфейсне демпфірування (`dampening`) доповнює BFD на нестабільній оптиці?',
          a: 'B1-B2: Демпфірування не дає несправному модулю безперервно мигати вгору-вниз і розхитувати маршрутизацію. Деталі Intermediate: BFD миттєво реагує на перший збій, але розхитаний патчкорд може флапати щосекунди. Експоненційне `dampening` утримує порт вимкненим до стабілізації, захищаючи фабрику від шторму SPF/BGP.',
          difficulty: 'Intermediate'
        }
      ]
    },
    {
      title: 'Sprzętowy BFD na łączach Spine-Leaf w NX-OS: timery, ochrona CoPP i tłumienie niestabilności',
      designBrief:
        'Przyspiesz wykrywanie awarii w underlay Spine-Leaf za pomocą sprzętowego BFD w NX-OS, chroniąc jednocześnie CPU kontrolera poprzez strojenie CoPP, dampening oraz bezpieczne progi timerów.',
      overview:
        'Podczas gdy przerwanie włókna natychmiast wyzwala sprzętowy sygnał Link-Down, **ciche awarie przekazywania** — jednokierunkowa usterka optyki RX, zawieszenie karty liniowej czy awaria pośredniego DWDM — utrzymują nośnik fizyczny w stanie UP przy jednoczesnej utracie pakietów. Bez **BFD** OSPF czeka 40 s, a BGP aż 180 s na usunięcie martwej ścieżki ECMP! Na Nexus 9000 Cloud Scale BFD może być **odciążony sprzętowo** lub chroniony przez CoPP, ale zbyt agresywne timery bez zapasu CoPP wywołują kaskadowe rozłączenia przy skokach CPU.',
      keyConcepts: [
        {
          term: 'Sprzętowo odciążony Async BFD vs BFD na CPU',
          detail: 'Starsze przełączniki obsługują każdy 50-ms pakiet BFD na CPU nadzorcy. Nexus 9000 Cloud Scale wspierają **hardware-offloaded BFD** dla jednoskokowych łącz P2P (`eth`), utrzymując keepalive poza głównym CPU i sygnalizując zmiany stanu przerwaniem.'
        },
        {
          term: 'Dobór budżetu timerów (`50ms x 3` vs `100ms/300ms x 3`)',
          detail: 'W bezpośredniej fabryce światłowodowej DC ze sprzętowym BFD `interval 50 min_rx 50 multiplier 3` daje detekcję w 150 ms — lub `100 min_rx 100 multiplier 3` (300 ms) z dodatkowym zapasem. Wieloskokowy BFD na CPU wymaga łagodniejszych timerów (`300ms x 3` lub `500ms x 3`).'
        },
        {
          term: 'Ochrona CoPP (`copp-system-p-class-critical`)',
          detail: 'Gdy pakiety BFD trafiają na wolną ścieżkę nadzorcy (lub podczas zestawiania sesji i BFD multihop), konkurują w krytycznej kolejce CoPP (`UDP 3784/3785`). Zbyt niski CoPP CIR/BC odrzuca keepalive BFD podczas skoków BGP/ARP, fałszywie zrywając zdrowe sąsiedztwa!'
        },
        {
          term: 'Carrier Delay i tłumienie zdarzeń interfejsu (`dampening`)',
          detail: 'Niestabilny moduł optyczny (`up/down/up`) wywołuje ciągłe przeliczenia SPF i BGP. Połączenie BFD z **`dampening`** (kara wykładnicza) lub `carrier-delay` utrzymuje wadliwy SFP/QSFP28 wyłączony aż do wymiany.'
        }
      ],
      architectureDetails: [
        {
          title: 'Jednoskokowy P2P BFD vs wieloskokowy BFD',
          detail: 'Włączaj jednoskokowy BFD bezpośrednio na fizycznych łączach `/31` (`ip ospf bfd`, `isis bfd`, eBGP `bfd`). Unikaj agresywnego wieloskokowego BFD poniżej 100 ms między loopbackami: testuje on tylko jedną ścieżkę ECMP i obciąża CPU.'
        },
        {
          title: 'Zastrzeżenie dotyczące trybu BFD Echo (`no bfd echo`)',
          detail: 'Tryb BFD Echo zawraca pakiety przez płaszczyznę danych sąsiada z pominięciem jego CPU, co koliduje ze ścisłym uRPF, niektórymi politykami CoPP i urządzeniami DWDM. W Spine-Leaf NX-OS wyłącz echo (`no bfd echo`), preferując standardowy async lub offload sprzętowy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie kopiuj timerów BFD 15–50 ms na przełączniki wirtualne (NX-OSv / EVE-NG), starsze karty zależne od CPU ani długie łącza DCI z ograniczeniami CoPP! Podczas niezwiązanego skoku BGP lub CPU wszystkie sesje BFD potrafią upaść naraz.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wdrażaj BFD etapami po jednym Spine naraz (`checkpoint pre-bfd-enable`), obserwuj `show bfd neighbors` + `show policy-map interface control-plane` przez 24 godziny pod kątem zera odrzuceń CoPP i miej gotowe `no bfd` / `rollback running-config checkpoint pre-bfd-enable`.'
        }
      ],
      cliTitles: [
        'Globalny i interfejsowy BFD oraz integracja z OSPF/BGP w NX-OS (Simulated evidence)',
        'Weryfikacja stanu sesji BFD, odciążenia sprzętowego i odrzuceń CoPP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bfd neighbors details` pokazuje `State: Up`, `Tx/Rx: 100ms/100ms, Multiplier: 3`, `Registered protocols: OSPF` (lub `BGP`), `Offload: Yes`, a `show policy-map interface control-plane` potwierdza `0 dropped` w `copp-system-p-class-critical`.',
      troubleshooting: [
        {
          symptom: 'Sesje BFD zrywają się losowo na wielu łączach Spine-Leaf podczas wzmożonych zdarzeń ARP/BGP lub odpytań',
          causes: [
            'Pakiety BFD trafiają na CPU nadzorcy (echo/multihop lub platforma bez offloadu) i są wycinane przez `copp-system-p-class-critical`.',
            'Zbyt agresywne timery `50ms` z włączonym `bfd echo` przez pośredni multiplekser optyczny.'
          ],
          resolution: [
            'Sprawdź `show policy-map interface control-plane` pod kątem odrzuceń w klasach krytycznych oraz status `Offload` w `show bfd neighbors details`.',
            'Złagodź timery do `100–300 ms x 3`, wyłącz `bfd echo` (`no bfd echo`) i zweryfikuj profil CoPP.'
          ]
        },
        {
          symptom: 'Sesja OSPF/BGP upada przez BFD mimo zielonej diody fizycznego łącza',
          causes: [
            'Jednokierunkowe uszkodzenie światłowodu lub zabrudzone złącze blokuje ramki BFD w jedną stronę (BFD zadziałał prawidłowo!).',
            'Niespójny CoPP lub ACL blokuje UDP `3784`/`3785` po jednej stronie.'
          ],
          resolution: [
            'Sprawdź `show interface Ethernet1/49 transceiver details` pod kątem niskiego poziomu RX (`dBm`) na obu końcach.',
            'Zdrenuj uszkodzone łącze, wyczyść lub wymień patchcord/wkładkę i potwierdź stabilność w `show bfd neighbors`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Subsekundowa detekcja BFD i bezpieczeństwo CoPP',
        objectives: [
          'Powiązać jednoskokowy BFD z OSPFv2/eBGP na łączach P2P Spine-Leaf',
          'Zasymulować jednokierunkową utratę pakietów i zmierzyć przełączenie bez strat CoPP'
        ],
        steps: [
          'Włącz `feature bfd`, ustaw `bfd interval 100 min_rx 100 multiplier 3`, `no bfd echo` i dodaj `ip ospf bfd` (lub `bfd` w BGP).',
          'Potwierdź, że `show bfd neighbors details` raportuje `Up` oraz rejestrację protokołu underlay.',
          'Zablokuj przychodzący UDP `3784` listą ACL na zapasowym łączu i zweryfikuj zerwanie sąsiedztwa w ~300 ms.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego BFD jest potrzebny na światłowodach Spine-Leaf, skoro Ethernet sam wykrywa Loss of Signal (LOS)?',
          a: 'B1-B2: Fizyczna sygnalizacja pozostaje aktywna przy jednokierunkowych awariach światłowodu lub transportu pośredniego, więc BFD wykrywa ciche czarne dziury w milisekundy. Szczegóły Senior: Przy pasywnym spliterze, DWDM lub jednostronnym uszkodzeniu TX/RX nośnik jest UP. Bez BFD OSPF czeka 40 s, a BGP 180 s; BFD wycofuje uszkodzoną ścieżkę ECMP w ~150–300 ms.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie zagrożenie niosą agresywne timery BFD bez uwzględnienia CoPP lub odciążenia sprzętowego?',
          a: 'B1-B2: Jeśli CPU przełącznika zostanie obciążony i zgubi pakiety BFD, BFD fałszywie rozłączy zdrowe łącza i położy fabrykę. Szczegóły Senior: BFD bez offloadu współdzieli kolejki CoPP nadzorcy z innym ruchem sterującym. Podczas burzy routingu odrzucenia CoPP lub opóźnienia CPU powodują jednoczesny timeout wszystkich sesji BFD.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w underlay BFD powinien być wiązany z jednoskokowymi łączami fizycznymi P2P zamiast wieloskokowych sesji loopback?',
          a: 'B1-B2: Jednoskokowy BFD testuje dokładnie konkretny przewód i może zostać odciążony do sprzętu. Szczegóły Senior: Wieloskokowy BFD między `loopback0` biegnie tylko jedną ścieżką ECMP (nie wykrywając usterek na pozostałych Spine) i nie korzysta z jednoskokowego offloadu ASIC, zwiększając obciążenie CPU.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak funkcja `dampening` interfejsu uzupełnia BFD na niestabilnych łączach optycznych?',
          a: 'B1-B2: Dampening powstrzymuje wadliwy moduł przed ciągłym podnoszeniem się i opadaniem oraz destabilizacją routingu. Szczegóły Intermediate: BFD reaguje błyskawicznie na pierwszą awarię, ale luźny patchcord może przełączać się co sekundę. Wykładnicze tłumienie utrzymuje niestabilny port w stanie down do czasu naprawy.',
          difficulty: 'Intermediate'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-ul-mtu-consistency
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-mtu-consistency',
    {
      title: 'Наскрізна узгодженість Jumbo MTU: system jumbomtu 9216, MTU інтерфейсу та пастка OSPF mtu-ignore',
      designBrief:
        'Виключіть мовчазну фрагментацію й blackholing VXLAN, забезпечивши єдиний MTU 9216 байтів між системним буфером NX-OS, L3-аплінками та хостовими портами без використання OSPF mtu-ignore.',
      overview:
        'VXLAN додає **50 байтів** зовнішнього оверхеду інкапсуляції (або **54 байти** з 802.1Q і **70 байтів** поверх IPv6). Оскільки VXLAN ставить зовнішній біт **DF=1**, а ASIC Nexus не фрагментують інкапсульовані пакети в апаратному тракті, стандартний 1500-байтний кадр орендаря перетворюється на **1550-байтний** пакет underlay — і **тихо дропається**, якщо лінки Spine-Leaf лишилися на типовому MTU 1500! Наскрізний **9216-байтний** MTU на NX-OS вимагає розуміння різниці між `system jumbomtu` (L2) і `mtu` на L3-портах, а також небезпеки `ip ospf mtu-ignore`.',
      keyConcepts: [
        {
          term: 'Оверхед VXLAN 50–70 байтів і апаратний DF=1',
          detail: '1500-байтний пакет клієнта стає 1550-байтним (IPv4 underlay) або 1570-байтним (IPv6 underlay). Якщо гостьові хости працюють із 9000-байтними jumbo (vMotion, iSCSI/NFS), пакет досягає 9050–9070 байтів — тому стандартним запасом Cisco є **9216 байтів**.'
        },
        {
          term: '`system jumbomtu 9216` проти поінтерфейсного `mtu 9216`',
          detail: 'У Cisco NX-OS `system jumbomtu 9216` задає межу лише для **L2 `switchport`** (`mtu 9216` не вводиться під L2-портом). Натомість **L3 маршрутизовані порти** (`no switchport`) та **SVI** за замовчуванням мають **1500 байтів** і ігнорують `system jumbomtu` — на них обовʼязково ставити `mtu 9216` явно!'
        },
        {
          term: 'Антипатерн OSPF `ip ospf mtu-ignore`',
          detail: 'OSPF звіряє MTU інтерфейсу у пакетах DBD і зупиняється в **`EXSTART`/`EXCHANGE`** при розбіжності — це вбудований запобіжник. Заглушення тривоги через `ip ospf mtu-ignore` доводить OSPF до `FULL` поверх зламаного лінка, створюючи **частковий blackhole**, де ping іде, а великий TCP зависає.'
        },
        {
          term: 'Бюджет MTU від хоста до Leaf і до Spine',
          detail: 'Виставляйте хостові L2-порти/VLAN на 9000 (`system jumbomtu 9216`), а ВСІ L3 маршрутизовані порти underlay (`no switchport`), лінки NVE та шлюзи SVI — на `mtu 9216`, залишаючи щонайменше 216 байтів запасу понад 9000-байтний jumbo-кадр.'
        }
      ],
      architectureDetails: [
        {
          title: 'Сліпота Path MTU Discovery (PMTUD) у VXLAN',
          detail: 'Навіть якщо Spine дропне 1550-байтний пакет VXLAN і надішле ICMP Type 3 Code 4 (Fragmentation Needed), це повідомлення прийде на IP вхідного VTEP, а НЕ на віртуальну машину — тож ОС ВМ ніколи не зменшить TCP MSS.'
        },
        {
          title: 'Узгодження MTU на vPC Peer-Link і транзитах DCI',
          detail: 'Кожен порт-канал vPC peer-link, L3 SVI та канал DCI/міжподового транспорту для VXLAN мусить підтримувати `mtu 9216`. Особливо перевіряйте орендовані L2-канали операторів, які нерідко обмежені 1500 або 9100 байтами.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не додавайте `ip ospf mtu-ignore` у VXLAN underlay, щоб "полагодити" зависання в `EXSTART`! Також не підвищуйте `mtu 9216` на єдиному робочому OSPF-інтерфейсі без готовності до переузгодження DBD або поза дренажним вікном.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед стандартизацією `mtu 9216` у живій фабриці дренуйте по одному Spine (`ip ospf cost 65535` або BGP `graceful-shutdown`), створіть `checkpoint pre-mtu-9216`, задайте `mtu 9216` симетрично з обох боків, перевірте `ping <peer> df-bit packet-size 9188` і тримайте `rollback running-config checkpoint pre-mtu-9216`.'
        }
      ],
      cliTitles: [
        'Глобальний L2 Jumbo MTU NX-OS та явний MTU 9216 на L3-портах (Simulated evidence)',
        'Наскрізна перевірка Jumbo MTU та зондування DF-Bit (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 | include MTU` виводить `MTU 9216 bytes` з обох боків, OSPF доходить до `FULL` без `mtu-ignore`, а `ping 10.255.1.12 source 10.255.1.11 df-bit packet-size 9188` проходить без втрат.',
      troubleshooting: [
        {
          symptom: 'SSH та дрібні ICMP ping між ВМ у VXLAN працюють, але копіювання файлів, TLS-рукостискання чи iSCSI/vMotion зависають',
          causes: [
            'L3 маршрутизовані порти Spine-Leaf лишилися на типовому `mtu 1500`, дропаючи 1550-байтні пакети VXLAN.',
            'Хтось додав `ip ospf mtu-ignore` (або використовувався eBGP), замаскувавши невідповідність `1500` проти `9216` на одному лінку Spine.'
          ],
          resolution: [
            'Перевірте `show interface | include Ethernet|MTU` на всіх L3-інтерфейсах Spine і Leaf та приберіть будь-які `ip ospf mtu-ignore`.',
            'Задайте `mtu 9216` на всіх L3-портах underlay і SVI, після чого підтвердьте шлях тестом `ping <remote-vtep> df-bit packet-size 9188`.'
          ]
        },
        {
          symptom: 'Сусід OSPF застрягає у `EXSTART` / `EXCHANGE` між Leaf і Spine після підняття нового лінка',
          causes: [
            'Один бік має `mtu 9216`, а новий порт залишився на стандартному `mtu 1500`.',
            'Проміжний оптичний транспорт чи патч-панель дропає jumbo-пакети DBD.'
          ],
          resolution: [
            'Порівняйте `show interface <int> | include MTU` на обох кінцях і вирівняйте `mtu 9216`.',
            'Перевірте jumbo-транспорт командою `ping <peer-p2p> df-bit packet-size 9188` — ніколи не обходьте проблему через `ip ospf mtu-ignore`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит VXLAN Jumbo MTU та перевірка DF-Bit',
        objectives: [
          'Розрізнити `system jumbomtu 9216` і поінтерфейсний L3 `mtu 9216` в NX-OS',
          'Довести, чому `ip ospf mtu-ignore` породжує тихий blackholing у VXLAN'
        ],
        steps: [
          'Перевірте стандартний MTU L3-порту (`1500`) проти `system jumbomtu` (`9216`) через `show interface`.',
          'Встановіть `mtu 9216` на всіх L3-інтерфейсах Spine-Leaf і SVI без використання `ip ospf mtu-ignore`.',
          'Запустіть `ping <remote-vtep> source <local-vtep> df-bit packet-size 9188` та `1472`, підтвердивши наскрізні jumbo-кадри.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому самого лише `system jumbomtu 9216` НЕДОСТАТНЬО для роботи 9216-байтного MTU на маршрутизованих лінках Spine-Leaf у Nexus?',
          a: 'B1-B2: `system jumbomtu` керує лише L2-портами `switchport`, тоді як маршрутизовані L3-порти за замовчуванням мають 1500 байтів. Деталі Senior: На NX-OS L2-порти успадковують `system jumbomtu`, а L3 порти `no switchport` та SVI стартують із `mtu 1500`. Не вказавши явно `mtu 9216` на аплінках, інженер залишає лінки на 1500 байтах і дропає кожен 1550-байтний пакет VXLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `ip ospf mtu-ignore` вважається небезпечною пасткою в underlay VXLAN EVPN?',
          a: 'B1-B2: Вона приховує розбіжність MTU замість її виправлення, через що великі пакети мовчки зникають. Деталі Senior: Перевірка MTU в OSPF зупиняє несумісні лінки у `EXSTART`, попереджаючи до потрапляння трафіку. Примусове `FULL` через `mtu-ignore` додає битий лінк у ECMP, де ping проходить, а TLS і СХД зависають.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому VXLAN ламає стандартний механізм Path MTU Discovery (PMTUD) для віртуальних машин орендарів?',
          a: 'B1-B2: Помилки MTU з underlay повертаються на VTEP-адресу комутатора, а не до віртуальної машини. Деталі Principal: Оскільки VTEP ставить `DF=1` у зовнішньому IP-заголовку, дроп через MTU генерує ICMP Fragmentation Needed до `loopback1` вхідного VTEP, а не до внутрішнього IP ВМ, тому ВМ не знижує TCP MSS.',
          difficulty: 'Principal'
        },
        {
          q: 'Який точний мінімальний MTU в underlay потрібен для 1500- і 9000-байтних кадрів орендаря поверх IPv4 VXLAN?',
          a: 'B1-B2: Щонайменше 1550 байтів для звичайних кадрів і 9050+ для 9000-байтних jumbo, тому стандартом є 9216. Деталі Foundation: IPv4 VXLAN додає 50 байтів (54 із 802.1Q, 70 для IPv6 underlay). Наскрізний `9216` на лінках Spine-Leaf, peer-link і SVI дає чистий запас понад 9000 байтів.',
          difficulty: 'Foundation'
        }
      ]
    },
    {
      title: 'Spójność Jumbo MTU end-to-end: system jumbomtu 9216, MTU interfejsu i pułapka OSPF mtu-ignore',
      designBrief:
        'Wyeliminuj cichą fragmentację i czarne dziury VXLAN, wymuszając jednolite MTU 9216 bajtów w globalnym buforze NX-OS, na uplinkach L3 oraz portach hostów bez użycia OSPF mtu-ignore.',
      overview:
        'VXLAN dodaje **50 bajtów** narzutu enkapsulacji zewnętrznej (lub **54 bajty** z 802.1Q i **70 bajtów** nad IPv6). Ponieważ VXLAN ustawia zewnętrzny bit **DF=1**, a układy Nexus nie fragmentują enkapsulowanych pakietów sprzętowo, standardowa ramka 1500 bajtów staje się pakietem **1550 bajtów** w underlay — i jest **po cichu odrzucana**, jeśli łącza Spine-Leaf pozostają przy domyślnym MTU 1500! Wymuszenie **9216 bajtów** end-to-end w NX-OS wymaga rozróżnienia `system jumbomtu` (L2) od `mtu` per interfejs (L3) oraz unikania pułapki `ip ospf mtu-ignore`.',
      keyConcepts: [
        {
          term: 'Narzut VXLAN 50–70 bajtów i sprzętowy DF=1',
          detail: 'Standardowy pakiet klienta 1500 bajtów rośnie do 1550 bajtów (underlay IPv4) lub 1570 bajtów (underlay IPv6). Gdy hosty używają jumbo 9000 bajtów (vMotion, iSCSI/NFS), pakiet osiąga 9050–9070 bajtów — dlatego Cisco zaleca **9216 bajtów** w całym underlay.'
        },
        {
          term: '`system jumbomtu 9216` vs per-interfejsowe `mtu 9216`',
          detail: 'W Cisco NX-OS `system jumbomtu 9216` określa limit wyłącznie dla **portów L2 `switchport`** (`mtu 9216` nie istnieje pod portem L2). Natomiast **porty trasowane L3** (`no switchport`) i **SVI** mają domyślnie **1500 bajtów** i ignorują `system jumbomtu` — wymagają jawnego `mtu 9216`!'
        },
        {
          term: 'Antywzorzec OSPF `ip ospf mtu-ignore`',
          detail: 'OSPF porównuje MTU w pakietach DBD i zatrzymuje się w stanie **`EXSTART`/`EXCHANGE`** przy niezgodności — działając jako cenny bezpiecznik. Wyciszenie alarmu przez `ip ospf mtu-ignore` wymusza `FULL` na wadliwym łączu, tworząc **częściowy blackhole**, gdzie ping przechodzi, a większy ruch TCP zamiera.'
        },
        {
          term: 'Budżet MTU od hosta do Leaf i do Spine',
          detail: 'Ustaw porty dostępowe L2/VLAN na 9000 (`system jumbomtu 9216`), a WSZYSTKIE trasowane porty L3 underlay (`no switchport`), łącza NVE i bramy SVI na `mtu 9216`, zostawiając co najmniej 216 bajtów zapasu ponad ramki jumbo 9000.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ślepota Path MTU Discovery (PMTUD) w VXLAN',
          detail: 'Nawet jeśli Spine odrzuci pakiet VXLAN 1550 bajtów i wyśle ICMP Type 3 Code 4 (Fragmentation Needed), komunikat trafi do wejściowego IP VTEP, a NIE do maszyny wirtualnej — system VM nigdy więc nie zmniejszy TCP MSS.'
        },
        {
          title: 'Spójność MTU na vPC Peer-Link i tranzytach DCI',
          detail: 'Każdy port-channel vPC peer-link, SVI L3 oraz łącze transportowe DCI przenoszące VXLAN musi wspierać `mtu 9216`. Uważaj na operatorskie obwody L2 często limitowane do 1500 lub 9100 bajtów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dodawaj `ip ospf mtu-ignore` na łączach underlay VXLAN, aby „naprawić” zawieszone `EXSTART`! Nie podnoś też `mtu 9216` na jedynym aktywnym interfejsie OSPF poza oknem serwisowym, gdyż wymusza to renegocjację DBD.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed ujednoliceniem `mtu 9216` w działającej fabryce zdrenuj kolejno po jednym Spine (`ip ospf cost 65535` lub BGP `graceful-shutdown`), zapisz `checkpoint pre-mtu-9216`, ustaw `mtu 9216` symetrycznie po obu stronach, zweryfikuj `ping <peer> df-bit packet-size 9188` i zachowaj `rollback running-config checkpoint pre-mtu-9216`.'
        }
      ],
      cliTitles: [
        'Globalne L2 Jumbo MTU w NX-OS i jawne MTU 9216 na portach trasowanych L3 (Simulated evidence)',
        'Weryfikacja Jumbo MTU end-to-end i testowanie DF-Bit (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 | include MTU` zwraca `MTU 9216 bytes` po obu stronach, OSPF osiąga `FULL` bez `mtu-ignore`, a `ping 10.255.1.12 source 10.255.1.11 df-bit packet-size 9188` przechodzi z 0% strat.',
      troubleshooting: [
        {
          symptom: 'SSH i małe pakiety ICMP ping między VM w VXLAN działają, lecz transfery plików, TLS lub iSCSI/vMotion zamierają',
          causes: [
            'Porty trasowane L3 Spine-Leaf pozostały na domyślnym `mtu 1500`, gubiąc pakiety VXLAN o rozmiarze 1550+ bajtów.',
            'Ktoś dodał `ip ospf mtu-ignore` (lub użyto eBGP), maskując niezgodność `1500` vs `9216` na jednym z łącz Spine.'
          ],
          resolution: [
            'Sprawdź `show interface | include Ethernet|MTU` na wszystkich portach L3 Spine i Leaf oraz usuń wszelkie wpisy `ip ospf mtu-ignore`.',
            'Skonfiguruj `mtu 9216` na wszystkich portach L3 underlay i SVI, a następnie zweryfikuj ścieżkę testem `ping <remote-vtep> df-bit packet-size 9188`.'
          ]
        },
        {
          symptom: 'Sąsiad OSPF zatrzymuje się w stanie `EXSTART` / `EXCHANGE` między Leaf a Spine po podłączeniu nowego łącza',
          causes: [
            'Jedna strona ma `mtu 9216`, a nowy port pozostał na domyślnym `mtu 1500`.',
            'Operator lub panel pośredni odrzuca pakiety DBD jumbo.'
          ],
          resolution: [
            'Porównaj `show interface <int> | include MTU` po obu stronach i ustaw `mtu 9216` na niezgodnym porcie.',
            'Sprawdź transport jumbo przez `ping <peer-p2p> df-bit packet-size 9188` — nigdy nie obchodź błędu komendą `ip ospf mtu-ignore`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt VXLAN Jumbo MTU i testy DF-Bit',
        objectives: [
          'Odróżnić `system jumbomtu 9216` od per-interfejsowego L3 `mtu 9216` w NX-OS',
          'Wykazać, dlaczego `ip ospf mtu-ignore` tworzy ciche czarne dziury VXLAN'
        ],
        steps: [
          'Sprawdź domyślne MTU portu L3 (`1500`) względem `system jumbomtu` (`9216`) przez `show interface`.',
          'Ustaw `mtu 9216` na wszystkich interfejsach L3 Spine-Leaf oraz SVI, utrzymując `ip ospf mtu-ignore` wyłączone.',
          'Wykonaj `ping <remote-vtep> source <local-vtep> df-bit packet-size 9188` oraz `1472`, potwierdzając pełną obsługę ramek jumbo.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego samo `system jumbomtu 9216` NIE włącza MTU 9216 na trasowanych łączach Spine-Leaf w Nexus?',
          a: 'B1-B2: `system jumbomtu` dotyczy wyłącznie portów L2 `switchport`, natomiast porty trasowane L3 startują z 1500 bajtami. Szczegóły Senior: W NX-OS porty L2 dziedziczą `system jumbomtu`, lecz interfejsy L3 `no switchport` i SVI mają domyślnie `mtu 1500`. Bez jawnego `mtu 9216` na uplinkach łącza Spine-Leaf odrzucają każdy pakiet VXLAN o rozmiarze 1550 bajtów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `ip ospf mtu-ignore` jest niebezpieczną pułapką w underlay VXLAN EVPN?',
          a: 'B1-B2: Ukrywa niezgodność MTU zamiast ją rozwiązać, przez co duże pakiety znikają po cichu. Szczegóły Senior: Kontrola MTU w OSPF zatrzymuje niezgodne łącze w stanie `EXSTART` przed puszczeniem ruchu. Wymuszenie `FULL` przez `mtu-ignore` dodaje zepsute łącze do ECMP — ping przechodzi, lecz TLS i macierze dyskowe zamierają.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego VXLAN psuje standardowy mechanizm Path MTU Discovery (PMTUD) dla maszyn wirtualnych?',
          a: 'B1-B2: Błędy MTU z underlay trafiają do adresu IP VTEP przełącznika zamiast do maszyny wirtualnej. Szczegóły Principal: Ponieważ VTEP ustawia `DF=1` w zewnętrznym nagłówku IP, odrzucenie z powodu MTU wysyła ICMP Fragmentation Needed do `loopback1` wejściowego VTEP, a nie do IP VM, więc VM nie obniża TCP MSS.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie jest dokładne minimalne MTU w underlay dla ramek klienta 1500 i 9000 bajtów w IPv4 VXLAN?',
          a: 'B1-B2: Co najmniej 1550 bajtów dla zwykłych ramek i 9050+ dla jumbo 9000, dlatego standardem jest 9216. Szczegóły Foundation: IPv4 VXLAN dodaje 50 bajtów (54 z 802.1Q, 70 dla underlay IPv6). Spójne `9216` na łączach Spine-Leaf, peer-linkach i SVI zapewnia bezpieczny zapas ponad 9000 bajtów.',
          difficulty: 'Foundation'
        }
      ]
    }
  );

  // =========================================================================
  // 9. evpn5d2b-ul-convergence-drain
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-convergence-drain',
    {
      title: 'Плавний дренаж лінків і вузлів Underlay: OSPF Max-Metric, BGP Graceful-Shutdown і послідовність',
      designBrief:
        'Виконуйте безвтратні вікна обслуговування Spine і Leaf за допомогою OSPF max-metric 65535, IS-IS overload-bit, BGP graceful-shutdown (RFC 8326) і детермінованої послідовності збіжності.',
      overview:
        'Різке вимкнення комутатора Spine чи лінка Spine-Leaf (`shutdown` або `reload`) губить транзитні пакети до завершення перезбіжності BFD/IGP/BGP. У високонавантажених ЦОД EVPN **плавний дренаж make-before-break** завчасно переводить трафік на здорові сусідні шляхи ECMP. На NX-OS це виконується через **OSPF `ip ospf cost 65535`** (лінк) і **`max-metric router-lsa`** (Spine), **IS-IS `set-overload-bit`** та **BGP `graceful-shutdown` (RFC 8326)** із чітким порядком відносно overlay EVPN і vPC.',
      keyConcepts: [
        {
          term: 'Дренаж лінка (`cost 65535`) проти вузла (`max-metric router-lsa`) в OSPF',
          detail: 'Підняття `ip ospf cost 65535` з обох боків лінка вилучає його з ECMP, лишаючи резервом. Для оновлення Spine команда `max-metric router-lsa` під `router ospf UNDERLAY` одночасно виставляє `65535` на всі транзитні лінки в Type-1 LSA, дренуючи всі Leaf із цього Spine.'
        },
        {
          term: 'Дренаж вузла IS-IS через `set-overload-bit`',
          detail: 'Директива `set-overload-bit` під `router isis UNDERLAY` встановлює біт OL в LSP комутатора Spine, тож уся фабрика негайно обходить цей Spine для транзиту VXLAN, зберігаючи доступність безпосередньо приєднаних префіксів.'
        },
        {
          term: 'BGP `graceful-shutdown` (RFC 8326 `GSHUT`)',
          detail: 'Активація `graceful-shutdown` на сусіді або процесі BGP додає спільноту `65535:0` (`GRACEFUL_SHUTDOWN`) і знижує `LOCAL_PREF` (до `0`), щоб сусіди плавно перевели ECMP-потоки на інші Spine до розриву TCP-сесії BGP.'
        },
        {
          term: 'Чітка послідовність обслуговування Leaf проти Spine',
          detail: 'Дренаж **Spine** потребує лише виведення маршрутизації underlay (на ньому немає портів серверів і NVE). Дренаж **Leaf** (особливо vPC VTEP) вимагає порядку: дренаж хостів/N-S/vPC (`vpc orphan-port suspend`) -> дренаж underlay -> оновлення -> повернення underlay до відкриття портів серверів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Симетрична перевірка нульового трафіку перед перезавантаженням',
          detail: 'Ніколи не покладайтеся лише на введення команди дренажу — переконайтеся через `show interface counters`, що швидкість на всіх дренованих аплінках упала майже до нуля (`< 1 Mbps` фонового control plane) перед `reload` чи `install all`.'
        },
        {
          title: 'Пастка однобічного дренажу OSPF cost',
          detail: 'Встановлення `ip ospf cost 65535` *лише* з боку Leaf зупиняє трафік Leaf->Spine, але Spine продовжує балансувати зворотний трафік Spine->Leaf на цей лінк! Задавайте `cost 65535` з обох кінців або використовуйте `max-metric router-lsa` на Spine.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не дренуйте більше одного Spine одночасно, якщо решта Spine перевищать 100% ємності (перевірте запас oversubscription!). На Leaf ніколи не вмикайте `max-metric` / `overload-bit` *раніше* за дренаж серверних портів, щоб віддалені VTEP не втратили шлях до orphan-хостів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зафіксуйте `checkpoint pre-drain` перед початком робіт. Якщо телеметрія покаже перевантаження вцілілих Spine чи дропи, негайно скасуйте дренаж (`no max-metric router-lsa`, `no set-overload-bit`, `no graceful-shutdown`) або виконайте `rollback running-config checkpoint pre-drain`.'
        }
      ],
      cliTitles: [
        'Плавний дренаж Spine: OSPF Max-Metric, IS-IS Overload та BGP GSHUT (Simulated evidence)',
        'Перевірка нульового трафіку перед перезавантаженням і повернення в роботу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Після застосування `max-metric router-lsa` на Spine-1 віддалені Leaf вилучають Spine-1 із ECMP у `show ip route` (`10.255.1.12/32` іде лише через Spine-2..N), а 5-секундні лічильники на Spine-1 падають до фонових значень із мінімальною перехідною втратою під час дренажу потоків (ненульові втрати можливі за перевантаження лінків або спрацювання BFD).',
      troubleshooting: [
        {
          symptom: 'Після `ip ospf cost 65535` на Leaf-1 Eth1/49 вихідний трафік Leaf->Spine припинився, але вхідний Spine->Leaf досі йде через Eth1/49',
          causes: [
            'Вартість інтерфейсу OSPF діє односпрямовано (лише для вихідного SPF локального роутера); Spine-1 далі бачить свій Eth1/1 із вартістю `4`.',
            '`cost 65535` задали лише на одному кінці лінка.'
          ],
          resolution: [
            'Задайте `ip ospf cost 65535` симетрично на Leaf-1 `Eth1/49` та Spine-1 `Eth1/1` при дренажі одного лінка.',
            'Для дренажу всього вузла Spine використовуйте `max-metric router-lsa` на Spine або `set-overload-bit` в IS-IS.'
          ]
        },
        {
          symptom: 'На Spine-1 увімкнули BGP `graceful-shutdown`, але Leaf продовжують надсилати ECMP-трафік на Spine-1',
          causes: [
            'На Leaf не активовано `graceful-shutdown aware` або route-map для спільноти `65535:0`, що знижує `LOCAL_PREF` до `0`.',
            'Політику BGP не оновили командою `clear bgp ... soft`.'
          ],
          resolution: [
            'Переконайтеся, що політика на Leaf розпізнає `GRACEFUL_SHUTDOWN` (`65535:0`) і ставить `local-preference 0`.',
            'Перевірте `show bgp ipv4 unicast 10.255.1.12/32` на Leaf: шлях через Spine-1 має показувати `localpref 0` і зникнути з `multipath`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Безвтратний дренаж вузла Spine та послідовність повернення',
        objectives: [
          'Вивести Spine із транзиту через OSPF `max-metric router-lsa` і перевірити вилучення з ECMP на Leaf',
          'Відпрацювати безпечну стабілізацію `on-startup` та контрольоване зняття дренажу'
        ],
        steps: [
          'Запустіть безперервний двосторонній трафік між Leaf-1 і Leaf-2 через Spine-1 і Spine-2.',
          'Застосуйте `max-metric router-lsa` під `router ospf UNDERLAY` на Spine-1 і перевірте вилучення Spine-1 із `show ip route` та падіння лічильників до ~0.',
          'Змоделюйте перезапуск із `max-metric router-lsa on-startup 60`, дочекайтеся `FULL` на всіх сусідах і задокументуйте процедуру відкату.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому зміна `ip ospf cost 65535` лише з одного боку лінка Spine-Leaf не забезпечує повний дренаж трафіку?',
          a: 'B1-B2: Вартість інтерфейсу OSPF впливає лише на вихідний трафік із цього роутера, а зворотний іде по старій низькій вартості партнера. Деталі Senior: У розрахунку SPF кожен маршрутизатор оцінює вартість вихідних ребер від себе. Виставлення `65535` на Leaf-1 припиняє передачу Leaf->Spine, але Spine-1 досі бачить cost 4 до Leaf-1 і шле кадри VXLAN назад.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `max-metric router-lsa on-startup` запобігає blackhole одразу після перезавантаження Spine?',
          a: 'B1-B2: Він тримає трафік осторонь нового Spine, доки BGP та апаратні таблиці не завершать синхронізацію. Деталі Principal: Після старту OSPF піднімається на секунди раніше, ніж BGP EVPN або велика FIB програмуються в ASIC. Таймер `on-startup 60` (чи `wait-for bgp`) утримує режим overload, не пускаючи трафік на неготовий вузол.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перед дренажем Spine обовʼязково перевірити запас ємності решти Spine?',
          a: 'B1-B2: Виведення одного Spine перекидає все його навантаження на інші Spine, що загрожує переповненням і дропами. Деталі Intermediate: У фабриці з 2 Spine виведення одного забирає 50% смуги бісекції, із 4 — 25%. Піковий трафік має комфортно вміщатися у `(N-1)` Spine в межах 70–80% завантаження.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як BGP `graceful-shutdown` (RFC 8326) дренує eBGP Spine без розриву сесій?',
          a: 'B1-B2: Він позначає маршрути спеціальною спільнотою `GRACEFUL_SHUTDOWN`, наказуючи сусідам обрати інші шляхи завчасно. Деталі Senior: Додавання спільноти `65535:0` (і зниження local-preference на сусідах) змушує Leaf плавно перевести ECMP на альтернативні Spine, поки сесія BGP ще жива, забезпечуючи нульові втрати перед перезавантаженням.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Kontrolowany drenaż łącz i węzłów Underlay: OSPF Max-Metric, BGP Graceful-Shutdown i kolejność',
      designBrief:
        'Przeprowadzaj bezstratne okna serwisowe Spine i Leaf przy użyciu OSPF max-metric 65535, IS-IS overload-bit, BGP graceful-shutdown (RFC 8326) oraz deterministycznej kolejności zbieżności.',
      overview:
        'Nagłe wyłączenie przełącznika Spine lub łącza Spine-Leaf (`shutdown` albo `reload`) gubi pakiety w locie aż do ponownej zbieżności BFD/IGP/BGP. W wydajnych centrach danych EVPN **kontrolowany drenaż make-before-break** przenosi ruch na zdrowe ścieżki ECMP *zanim* węzeł zniknie z sieci. W NX-OS służą do tego **OSPF `ip ospf cost 65535`** (łącze) i **`max-metric router-lsa`** (Spine), **IS-IS `set-overload-bit`** oraz **BGP `graceful-shutdown` (RFC 8326)** z zachowaniem ścisłej kolejności wobec overlay EVPN i vPC.',
      keyConcepts: [
        {
          term: 'Drenaż łącza (`cost 65535`) vs węzła (`max-metric router-lsa`) w OSPF',
          detail: 'Podniesienie `ip ospf cost 65535` po obu stronach łącza usuwa je z ECMP, zostawiając jako rezerwę ostatniej szansy. Na aktualizowanym Spine `max-metric router-lsa` pod `router ospf UNDERLAY` ustawia `65535` na wszystkie łącza tranzytowe w LSA Type-1 jednocześnie.'
        },
        {
          term: 'Drenaż węzła IS-IS przez `set-overload-bit`',
          detail: 'Włączenie `set-overload-bit` w `router isis UNDERLAY` ustawia bit OL w LSP przełącznika Spine, dzięki czemu cała fabryka natychmiast omija go w ruchu tranzytowym VXLAN przy zachowaniu osiągalności prefiksów lokalnych.'
        },
        {
          term: 'BGP `graceful-shutdown` (RFC 8326 `GSHUT`)',
          detail: 'Użycie `graceful-shutdown` na sąsiedzie lub procesie BGP dołącza społeczność `65535:0` (`GRACEFUL_SHUTDOWN`) i obniża `LOCAL_PREF` (do `0`), aby sąsiedzi płynnie przenieśli ECMP na inne Spine przed zamknięciem sesji TCP BGP.'
        },
        {
          term: 'Ścisła kolejność prac serwisowych Leaf vs Spine',
          detail: 'Drenaż **Spine** wymaga wyłącznie drenażu routingu underlay (brak portów serwerowych i NVE). Drenaż **Leaf** (zwłaszcza vPC VTEP) wymaga sekwencji: drenaż portów hostów/vPC (`vpc orphan-port suspend`) -> drenaż underlay -> aktualizacja -> powrót underlay przed odblokowaniem portów serwerowych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Symetryczna weryfikacja zerowego ruchu przed restartem',
          detail: 'Nigdy nie polegaj wyłącznie na wydaniu komendy drenażu — sprawdź w `show interface counters`, czy przepływność na drenowanych uplinkach spadła niemal do zera (`< 1 Mbps` ruchu sterującego) przed `reload` lub `install all`.'
        },
        {
          title: 'Pułapka jednostronnego drenażu kosztem OSPF',
          detail: 'Ustawienie `ip ospf cost 65535` *tylko* po stronie Leaf zatrzymuje ruch Leaf->Spine, lecz Spine nadal rozkłada ruch powrotny Spine->Leaf na to łącze! Stosuj `cost 65535` po obu stronach albo `max-metric router-lsa` na przełączniku Spine.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie drenuj więcej niż jednego Spine jednocześnie, jeśli pozostałe przekroczą 100% pojemności (zweryfikuj zapas oversubscription!). Na Leaf nigdy nie włączaj `max-metric` / `overload-bit` *przed* drenażem portów serwerowych, aby zdalne VTEP nie utraciły trasy do hostów orphan.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz `checkpoint pre-drain` przed rozpoczęciem prac. Jeśli telemetria wykaże przeciążenie pozostałych Spine lub straty pakietów, natychmiast cofnij drenaż (`no max-metric router-lsa`, `no set-overload-bit`, `no graceful-shutdown`) albo użyj `rollback running-config checkpoint pre-drain`.'
        }
      ],
      cliTitles: [
        'Kontrolowany drenaż Spine: OSPF Max-Metric, IS-IS Overload oraz BGP GSHUT (Simulated evidence)',
        'Weryfikacja zerowego ruchu przed restartem i bezpieczne przywrócenie po aktualizacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Po zastosowaniu `max-metric router-lsa` na Spine-1 zdalne Leafy usuwają Spine-1 z list ECMP w `show ip route` (`10.255.1.12/32` używa tylko Spine-2..N), a liczniki 5-sekundowe na Spine-1 spadają do poziomu tła z minimalną przejściową utratą podczas opróżniania przepływów (niezerowe straty możliwe przy wysyceniu łączy lub BFD).',
      troubleshooting: [
        {
          symptom: 'Po ustawieniu `ip ospf cost 65535` na Leaf-1 Eth1/49 ruch wychodzący Leaf->Spine ustał, lecz powrotny Spine->Leaf wciąż płynie przez Eth1/49',
          causes: [
            'Koszt interfejsu OSPF działa jednokierunkowo (tylko dla wychodzącego SPF lokalnego routera); Spine-1 dalej widzi swój Eth1/1 z kosztem `4`.',
            '`cost 65535` ustawiono tylko po jednej stronie łącza.'
          ],
          resolution: [
            'Skonfiguruj `ip ospf cost 65535` symetrycznie na Leaf-1 `Eth1/49` i Spine-1 `Eth1/1` przy drenażu pojedynczego łącza.',
            'Do drenażu całego węzła Spine użyj `max-metric router-lsa` na Spine lub `set-overload-bit` w IS-IS.'
          ]
        },
        {
          symptom: 'Na Spine-1 włączono BGP `graceful-shutdown`, ale Leafy nadal kierują ruch ECMP przez Spine-1',
          causes: [
            'Na Leafach nie skonfigurowano `graceful-shutdown aware` lub route-map dopasowującej społeczność `65535:0` do obniżenia `LOCAL_PREF` na `0`.',
            'Polityka BGP nie została odświeżona przez `clear bgp ... soft`.'
          ],
          resolution: [
            'Sprawdź, czy route-map na Leafach dopasowuje `GRACEFUL_SHUTDOWN` (`65535:0`) i ustawia `local-preference 0`.',
            'Zweryfikuj `show bgp ipv4 unicast 10.255.1.12/32` na Leafach, czy ścieżka przez Spine-1 ma `localpref 0` i zniknęła z `multipath`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezstratny drenaż węzła Spine i procedura powrotu',
        objectives: [
          'Zdrenować Spine przez OSPF `max-metric router-lsa` i potwierdzić usunięcie z ECMP na Leafach',
          'Przećwiczyć bezpieczną stabilizację `on-startup` i kontrolowane zdjęcie drenażu'
        ],
        steps: [
          'Uruchom ciągły dwukierunkowy ruch między Leaf-1 i Leaf-2 przez Spine-1 oraz Spine-2.',
          'Zastosuj `max-metric router-lsa` pod `router ospf UNDERLAY` na Spine-1 i sprawdź usunięcie go z `show ip route` oraz spadek liczników do ~0.',
          'Zasymuluj restart z `max-metric router-lsa on-startup 60`, odczekaj do stanu `FULL` sąsiedztw przed powrotem ruchu i opisz ścieżkę wycofania.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego zmiana `ip ospf cost 65535` tylko po jednej stronie łącza Spine-Leaf nie drenuje ruchu w pełni?',
          a: 'B1-B2: Koszt interfejsu OSPF kontroluje tylko ruch wychodzący z tego routera, więc ruch powrotny dalej idzie niskim kosztem sąsiada. Szczegóły Senior: W obliczeniach SPF każdy router ocenia koszt krawędzi wychodzących od siebie. Ustawienie `65535` tylko na Leaf-1 zatrzymuje ruch Leaf->Spine, ale Spine-1 wciąż widzi koszt 4 do Leaf-1 i wysyła ramki powrotne.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `max-metric router-lsa on-startup` zapobiega blackholom tuż po restarcie Spine?',
          a: 'B1-B2: Utrzymuje ruch z dala od nowo uruchomionego Spine, dopóki BGP i tablice sprzętowe nie zakończą synchronizacji. Szczegóły Principal: Po restarcie OSPF osiąga `FULL` o kilka sekund szybciej niż BGP EVPN lub duży FIB zaprogramuje się w ASIC. Timer `on-startup 60` (lub `wait-for bgp`) podtrzymuje stan overload, chroniąc ruch przed niegotowym węzłem.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przed drenażem Spine trzeba sprawdzić zapas pojemności pozostałych Spine?',
          a: 'B1-B2: Usunięcie jednego Spine przerzuca cały jego ruch na pozostałe Spine, co może spowodować przeciążenie i straty. Szczegóły Intermediate: W fabryce z 2 Spine drenaż jednego tnie przepustowość bisekcyjną o 50%, w 4-Spine o 25%. Ruch szczytowy musi bezpiecznie mieścić się w `(N-1)` Spine w granicach 70–80% utylizacji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak BGP `graceful-shutdown` (RFC 8326) drenuje eBGP Spine bez zrywania sesji?',
          a: 'B1-B2: Oznacza trasy specjalną społecznością `GRACEFUL_SHUTDOWN`, sygnalizując sąsiadom wcześniejszy wybór innych ścieżek. Szczegóły Senior: Aktywacja `graceful-shutdown` dołącza społeczność `65535:0` (i obniża local-preference u sąsiadów), dzięki czemu Leafy płynnie przenoszą ECMP na alternatywne Spine przy wciąż działającej sesji BGP.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 10. evpn5d2b-ul-multicast-pim-rp
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-multicast-pim-rp',
    {
      title: 'Вимоги мультикастового Underlay: PIM-SM, NX-OS Anycast-RP (без MSDP), Phantom RP проти BiDir PIM та IGMP',
      designBrief:
        'Спроєктуйте масштабовану реплікацію BUM-трафіку VXLAN на Nexus 9000 із PIM Sparse Mode, нативним NX-OS Anycast-RP без MSDP, BiDir Phantom RP та правилами PIM для vPC.',
      overview:
        'Для ефективної реплікації широкомовного, невідомого юнікастового й мультикастового (**BUM**) трафіку у VXLAN без навантаження Ingress Replication Nexus 9000 підтримує **Multicast Underlay** на VNI (`mcast-group 239.x.x.x`). На відміну від кампусів, VXLAN на NX-OS потребує **PIM-SM (ASM)** або **BiDir PIM** — і ніколи не SSM (`232.0.0.0/8`), адже кожен VTEP одночасно є відправником і отримувачем! Резервування RP будується через нативний **RFC 4610 Anycast-RP без MSDP** або **BiDir PIM із Phantom RP**.',
      keyConcepts: [
        {
          term: 'PIM Sparse Mode (ASM) на лінках underlay і loopback',
          detail: 'Увімкніть `feature pim` і задайте `ip pim sparse-mode` на ВСІХ P2P `/31` лінках, `loopback0`, `loopback1` та RP loopback. Відсутність `ip pim sparse-mode` на `loopback1` (джерелі `nve1`) зриває PIM Register та перевірки RPF для VXLAN!'
        },
        {
          term: 'Нативний NX-OS Anycast-RP без MSDP (RFC 4610)',
          detail: 'У режимі ASM призначте однаковий `/32` RP loopback (`10.255.254.1/32`) на 2+ Spine і додайте `ip pim anycast-rp 10.255.254.1 <spine1-lo0>` та `<spine2-lo0>`. NX-OS пересилає PIM Register між RP напряму по unicast IP — без MSDP.'
        },
        {
          term: 'Архітектура BiDir PIM і Phantom RP',
          detail: 'ASM створює стан `(S, G)` на кожного VTEP і групу (`#VTEPs x #mcast_groups`), навантажуючи MFIB у гігантських фабриках. **BiDir PIM** тримає лише спільні дерева `(*, G)` та використовує **Phantom RP** (неіснуючий IP у перекритих масках `/29` і `/30` на двох Spine) без Register-повідомлень.'
        },
        {
          term: 'Чому мультикаст underlay VXLAN не може використовувати SSM (`232/8`)',
          detail: 'Source-Specific Multicast (SSM) вимагає заздалегідь знати IP кожного відправника (`(S, G)` join). Інтерфейс `nve1` підписується лише на `(*, G)` для групи VNI (`239.x.x.x`) без попередньої сигналізації кожного VTEP через IGMPv3, тому SSM не передає BUM VXLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Взаємодія мультикасту на vPC Leaf із PIM underlay',
          detail: 'У парі vPC VTEP обидва вузли ділять Anycast VIP на `loopback1` і шлють PIM-підписки до Spine. NX-OS використовує `ip pim pre-build-spt` і вибір пересилальника vPC NVE, щоб лише один вузол розсилав декапсульований BUM-трафік на дубльовані порти vPC без дублювання кадрів!'
        },
        {
          title: 'Привʼязка кількох VNI до пулу мультикаст-груп',
          detail: 'Виділяйте окремі групи `239.1.x.x` для активних L2 VNI або діліть обмежений пул груп (10–20 груп на 500 VNI), балансуючи витрати MFIB TCAM проти зайвої доставки BUM на VTEP без конкретного VNI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не призначайте `mcast-group` VXLAN із `224.0.0.0/24` (link-local), `232.0.0.0/8` (SSM) чи наявних потоків IPTV/біржі! Також гарантуйте `ip pim sparse-mode` на кожному ECMP-лінку — пропуск на одному порту ламає RPF при хешуванні на цей Spine.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною адрес RP або переходом з ASM на BiDir PIM врахуйте, що зміна RP перебудовує дерева `(*, G)` / `(S, G)` на всіх VTEP. Зафіксуйте `checkpoint pre-pim-rp`, додайте нові RP спершу на Spine, перевірте `show ip pim rp` і `show ip mroute` до видалення старих, та тримайте `rollback running-config checkpoint pre-pim-rp`.'
        }
      ],
      cliTitles: [
        'Нативний NX-OS Anycast-RP (без MSDP) та конфігурація PIM-SM на Spine (Simulated evidence)',
        'Перевірка PIM на Leaf VTEP, RPF і таблиці mroute (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip pim neighbor` показує всі `/31` сусідства Spine, `show ip pim rp` привʼязує `239.0.0.0/8` до `10.255.254.1`, `show ip rpf 10.255.254.1` дає ECMP-шляхи до Spine, а `show ip mroute 239.1.1.100` містить активні `(*, G)` і `(S, G)` стани.',
      comparisonTable: {
        title: 'Режими реплікації BUM у VXLAN Underlay на NX-OS',
        headers: ['Метод', 'Необхідний стан underlay', 'Механізм резервування RP', 'Масштабованість та компроміс'],
        rows: [
          ['PIM-SM (ASM) + Anycast-RP', 'PIM-SM + дерева `(*,G)` та `(S,G)`', 'Нативний NX-OS `anycast-rp` (без MSDP)', 'Висока ефективність; обмежена масштабом `(S,G)`'],
          ['BiDir PIM + Phantom RP', 'PIM-BiDir + лише `(*,G)` (без `(S,G)`)', 'Phantom RP (пріоритет масок /29 проти /30)', 'Максимальний масштаб; без Register і SPT'],
          ['Ingress Replication (BGP EVPN)', 'Лише IPv4/IPv6 unicast (без PIM)', 'Не потрібен', 'Найпростіший underlay; вищий трафік копій на Leaf'],
          ['PIM-SSM (`232.0.0.0/8`)', 'Несумісний із VXLAN NVE', 'Н/Д', 'Не підтримується для BUM-реплікації VXLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Юнікаст VXLAN працює, але ARP/broadcast/multicast BUM-кадри не доходять між VTEP із `mcast-group 239.1.1.100`',
          causes: [
            'Забули `ip pim sparse-mode` на `loopback1` (джерелі `nve1`) або на одному з `/31` аплінків Spine-Leaf, що зриває PIM RPF.',
            'На Leaf відсутня адреса RP `10.255.254.1` або в `anycast-rp` на Spine пропущено `loopback0` партнера.'
          ],
          resolution: [
            'Перевірте `show ip pim interface brief` — у списку мусять бути `loopback1` і ВСІ P2P-інтерфейси до Spine.',
            'Виконайте `show ip rpf 10.255.254.1` та `show ip mroute 239.1.1.100` на Spine і Leaf для перевірки дерев `(*, G)` і `(S, G)`.'
          ]
        },
        {
          symptom: 'Періодичні втрати BUM, коли один Spine Anycast-RP приймає джерело, а отримувач підключений до іншого RP Spine',
          causes: [
            '`ip pim anycast-rp 10.255.254.1 <spine-lo0>` відсутній або неповний на одному зі Spine, тож PIM Register не реплікуються між RP.',
            'У команді `anycast-rp` вказано сам VIP `loopback254` замість унікальних `loopback0` кожного Spine.'
          ],
          resolution: [
            'Переконайтеся, що обидва Spine містять однаковий RP VIP (`10.255.254.1`), привʼязаний до *обох* унікальних `loopback0` (`10.255.0.1` і `10.255.0.2`).',
            'Перевірте `show ip mroute` на обох Spine щодо синхронного стану `(S, G)`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Нативний NX-OS Anycast-RP (без MSDP) для VXLAN BUM',
        objectives: [
          'Налаштувати PIM-SM і RFC 4610 Anycast-RP на двох Spine без MSDP',
          'Перевірити RPF, mroute-дерева `(*,G)`/`(S,G)` та проходження ARP через VXLAN'
        ],
        steps: [
          'Увімкніть `feature pim` і додайте `ip pim sparse-mode` на `loopback0`, `loopback1`, `loopback254` та всі `/31` лінки.',
          'Налаштуйте `ip pim anycast-rp 10.255.254.1 <spine1-lo0>` і `<spine2-lo0>` на обох Spine із `group-list 239.0.0.0/8`.',
          'Перевірте `show ip pim rp`, `show ip rpf 10.255.254.1` та `show ip mroute 239.1.1.100` під час генерації ARP між Leaf-1 і Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому NX-OS VXLAN Anycast-RP НЕ потребує MSDP між Spine RP?',
          a: 'B1-B2: NX-OS використовує нативний PIM Anycast-RP (RFC 4610), де Spine самі пересилають PIM Register одне одному. Деталі Senior: Класичний IOS покладався на TCP-сесії MSDP для обміну станом `(S, G)`. У NX-OS RFC 4610 вбудовано в PIM: отримавши Register від Leaf, Spine-1 дублює його на унікальний `loopback0` Spine-2 без жодного MSDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `ip pim sparse-mode` обовʼязково вмикати на `loopback1` (NVE VTEP), а не лише на P2P-аплінках?',
          a: 'B1-B2: VTEP використовує `loopback1` як джерело мультикаст-пакетів BUM, тож PIM має працювати на ньому для Register і RPF. Деталі Senior: Коли Leaf інкапсулює широкомовний ARP у `239.1.1.100`, зовнішнім IP джерела є `loopback1`. Без `ip pim sparse-mode` на `loopback1` NX-OS не реєструє джерело на RP, і BUM не доставляється.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли головний архітектор обирає BiDir PIM із Phantom RP замість PIM-SM ASM?',
          a: 'B1-B2: BiDir PIM виключає індивідуальний стан для кожного джерела, масштабуючись на значно більше VTEP і VNI. Деталі Principal: У PIM-SM ASM 200 VTEP із 50 групами створюють до 10 000 записів `(S, G)` у MFIB. BiDir PIM тримає лише `(*, G)` (усього 50 записів) і застосовує Phantom RP (перекриття `/29` та `/30`) для безшовного резервування.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому PIM-SSM (`232.0.0.0/8`) не підтримується для мультикаст-реплікації VXLAN BUM?',
          a: 'B1-B2: SSM вимагає заздалегідь знати IP кожного відправника, а VXLAN VTEP підписуються лише на спільну групу. Деталі Intermediate: Інтерфейс NVE видає `(*, G)` підписки на групу VNI (`239.x.x.x`), оскільки нові VTEP зʼявляються динамічно через BGP EVPN без попереднього переліку джерел `(S, G)`.',
          difficulty: 'Intermediate'
        }
      ]
    },
    {
      title: 'Wymagania multicastowego Underlay: PIM-SM, NX-OS Anycast-RP (bez MSDP), Phantom RP vs BiDir PIM i IGMP',
      designBrief:
        'Zaprojektuj skalowalną replikację ruchu BUM w VXLAN na Nexus 9000 przy użyciu PIM Sparse Mode, natywnego NX-OS Anycast-RP bez MSDP, BiDir Phantom RP oraz reguł PIM dla vPC.',
      overview:
        'Aby wydajnie replikować ruch Broadcast, Unknown Unicast i Multicast (**BUM**) w VXLAN bez narzutu Ingress Replication, Nexus 9000 obsługuje **Multicast Underlay** per VNI (`mcast-group 239.x.x.x`). W odróżnieniu od sieci kampusowych VXLAN w NX-OS wymaga **PIM-SM (ASM)** lub **BiDir PIM** — nigdy SSM (`232.0.0.0/8`), ponieważ każdy VTEP jest jednocześnie nadawcą i odbiorcą! Redundancja RP opiera się na natywnym **RFC 4610 Anycast-RP bez MSDP** lub **BiDir PIM z Phantom RP**.',
      keyConcepts: [
        {
          term: 'PIM Sparse Mode (ASM) na łączach underlay i loopbackach',
          detail: 'Włącz `feature pim` i skonfiguruj `ip pim sparse-mode` na WSZYSTKICH łączach P2P `/31`, `loopback0`, `loopback1` oraz loopbacku RP. Brak `ip pim sparse-mode` na `loopback1` (źródle `nve1`) przerywa PIM Register i kontrole RPF dla VXLAN!'
        },
        {
          term: 'Natywny NX-OS Anycast-RP bez MSDP (RFC 4610)',
          detail: 'W trybie ASM skonfiguruj identyczny `/32` RP loopback (`10.255.254.1/32`) na 2+ Spine oraz `ip pim anycast-rp 10.255.254.1 <spine1-lo0>` i `<spine2-lo0>`. NX-OS przekazuje komunikaty PIM Register między RP bezpośrednio przez unicast IP — całkowicie bez MSDP.'
        },
        {
          term: 'Architektura BiDir PIM i Phantom RP',
          detail: 'ASM tworzy wpisy `(S, G)` per VTEP i grupa (`#VTEP x #mcast_groups`), obciążając sprzętowy MFIB w dużych fabrykach. **BiDir PIM** utrzymuje wyłącznie współdzielone drzewa `(*, G)` oraz używa **Phantom RP** (nieistniejącego IP w nakładających się maskach `/29` i `/30` na dwóch Spine) bez komunikatów Register.'
        },
        {
          term: 'Dlaczego multicast underlay VXLAN nie może używać SSM (`232/8`)',
          detail: 'Source-Specific Multicast (SSM) wymaga wcześniejszej znajomości IP każdego nadawcy (`(S, G)` join). Interfejs `nve1` wysyła wyłącznie zgłoszenia `(*, G)` dla grupy VNI (`239.x.x.x`) bez sygnalizowania listy nadawców VTEP w IGMPv3, więc SSM nie przekaże ruchu BUM VXLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Interakcja multicastu na vPC Leaf z PIM underlay',
          detail: 'W parze vPC VTEP oba węzły współdzielą Anycast VIP na `loopback1` i wysyłają PIM join do Spine. NX-OS używa `ip pim pre-build-spt` oraz elekcji forwardera vPC NVE, aby tylko jeden węzeł przekazywał zdekapsulowany ruch BUM na porty vPC bez duplikatów!'
        },
        {
          title: 'Mapowanie wielu VNI do puli grup multicastowych',
          detail: 'Przypisz dedykowane grupy `239.1.x.x` dla intensywnych L2 VNI lub współdziel ograniczoną pulę (10–20 grup na 500 VNI), równoważąc zajętość MFIB TCAM względem dostarczania ruchu BUM do VTEP nieobsługujących danego VNI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przydzielaj `mcast-group` VXLAN z zakresu `224.0.0.0/24` (link-local), `232.0.0.0/8` (SSM) ani nakładającego się na istniejący ruch IPTV/giełdowy! Zapewnij też `ip pim sparse-mode` na każdym łączu ECMP — brak na jednym porcie zrywa RPF po zahaszowaniu na ten Spine.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą adresów RP lub migracją z ASM na BiDir PIM pamiętaj, że zmiana RP przebudowuje drzewa `(*, G)` / `(S, G)` na wszystkich VTEP. Zapisz `checkpoint pre-pim-rp`, dodaj nowe RP najpierw na Spine, zweryfikuj `show ip pim rp` oraz `show ip mroute` przed usunięciem starych i zachowaj `rollback running-config checkpoint pre-pim-rp`.'
        }
      ],
      cliTitles: [
        'Natywny NX-OS Anycast-RP (bez MSDP) i konfiguracja PIM-SM na Spine (Simulated evidence)',
        'Weryfikacja PIM na Leaf VTEP, RPF i tablicy mroute (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip pim neighbor` wymienia wszystkie sąsiedztwa `/31` Spine, `show ip pim rp` mapuje `239.0.0.0/8` na `10.255.254.1`, `show ip rpf 10.255.254.1` zwraca ścieżki ECMP przez Spine, a `show ip mroute 239.1.1.100` wykazuje aktywne wpisy `(*, G)` i `(S, G)`.',
      comparisonTable: {
        title: 'Tryby replikacji BUM w VXLAN Underlay na NX-OS',
        headers: ['Metoda', 'Wymagany stan underlay', 'Mechanizm redundancji RP', 'Skalowalność i kompromis'],
        rows: [
          ['PIM-SM (ASM) + Anycast-RP', 'PIM-SM + drzewa `(*,G)` oraz `(S,G)`', 'Natywny NX-OS `anycast-rp` (bez MSDP)', 'Wysoka wydajność; ograniczona skalą `(S,G)`'],
          ['BiDir PIM + Phantom RP', 'PIM-BiDir + wyłącznie `(*,G)` (bez `(S,G)`)', 'Phantom RP (priorytet masek /29 vs /30)', 'Najwyższa skala; brak Register i przełączania SPT'],
          ['Ingress Replication (BGP EVPN)', 'Wyłącznie unicast IPv4/IPv6 (bez PIM)', 'Nie jest wymagany', 'Najprostszy underlay; większe pasmo kopii na Leaf'],
          ['PIM-SSM (`232.0.0.0/8`)', 'Niezgodny z VXLAN NVE', 'Nd.', 'Nieobsługiwany do replikacji BUM w VXLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Unicast VXLAN działa, ale ramki ARP/broadcast/multicast BUM giną między VTEP z `mcast-group 239.1.1.100`',
          causes: [
            'Pominięto `ip pim sparse-mode` na `loopback1` (źródle `nve1`) lub na jednym z uplinków `/31` Spine-Leaf, zrywając kontrolę RPF.',
            'Na Leaf brakuje adresu RP `10.255.254.1` lub lista `anycast-rp` na Spine pomija `loopback0` partnera.'
          ],
          resolution: [
            'Sprawdź `show ip pim interface brief` — musi zawierać `loopback1` i WSZYSTKIE interfejsy P2P do Spine.',
            'Wykonaj `show ip rpf 10.255.254.1` oraz `show ip mroute 239.1.1.100` na Spine i Leaf, potwierdzając spójne drzewa `(*, G)` i `(S, G)`.'
          ]
        },
        {
          symptom: 'Chwilowe straty BUM, gdy jeden Spine Anycast-RP obsługuje nadawcę, a odbiorca korzysta z drugiego RP Spine',
          causes: [
            'Brak lub błąd `ip pim anycast-rp 10.255.254.1 <spine-lo0>` na jednym Spine uniemożliwia wymianę PIM Register między RP.',
            'W komendzie `anycast-rp` wskazano sam VIP `loopback254` zamiast unikalnych `loopback0` każdego Spine.'
          ],
          resolution: [
            'Potwierdź, że oba Spine mają identyczny RP VIP (`10.255.254.1`) powiązany z *oboma* unikalnymi `loopback0` (`10.255.0.1` i `10.255.0.2`).',
            'Zweryfikuj w `show ip mroute` na obu Spine spójność wpisów `(S, G)`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Natywny NX-OS Anycast-RP (bez MSDP) dla VXLAN BUM',
        objectives: [
          'Skonfigurować PIM-SM i RFC 4610 Anycast-RP na dwóch Spine bez MSDP',
          'Zweryfikować RPF, drzewa mroute `(*,G)`/`(S,G)` i rozwiązywanie ARP przez VXLAN'
        ],
        steps: [
          'Włącz `feature pim` i dodaj `ip pim sparse-mode` na `loopback0`, `loopback1`, `loopback254` oraz wszystkich łączach `/31`.',
          'Skonfiguruj `ip pim anycast-rp 10.255.254.1 <spine1-lo0>` i `<spine2-lo0>` na obu Spine z `group-list 239.0.0.0/8`.',
          'Zweryfikuj `show ip pim rp`, `show ip rpf 10.255.254.1` i `show ip mroute 239.1.1.100` podczas wymiany ARP między Leaf-1 a Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego NX-OS VXLAN Anycast-RP NIE wymaga MSDP między przełącznikami Spine RP?',
          a: 'B1-B2: NX-OS stosuje natywny PIM Anycast-RP (RFC 4610), w którym Spine same przekazują komunikaty PIM Register do siebie nawzajem. Szczegóły Senior: Klasyczny IOS wymagał sesji TCP MSDP do wymiany stanu `(S, G)`. NX-OS implementuje RFC 4610 wewnątrz PIM: po odebraniu Register od Leaf, Spine-1 kopiuje go na unikalny `loopback0` Spine-2 bez żadnego MSDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `ip pim sparse-mode` musi być skonfigurowane na `loopback1` (NVE VTEP), a nie tylko na uplinkach P2P?',
          a: 'B1-B2: VTEP używa `loopback1` jako źródłowego IP multicast dla pakietów BUM, więc PIM musi tam działać dla Register i RPF. Szczegóły Senior: Gdy Leaf enkapsuluje broadcast ARP w grupę `239.1.1.100`, zewnętrznym IP źródłowym jest `loopback1`. Bez `ip pim sparse-mode` na `loopback1` NX-OS nie rejestruje źródła w RP i ruch BUM nie dociera.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy główny architekt powinien wybrać BiDir PIM z Phantom RP zamiast PIM-SM ASM?',
          a: 'B1-B2: BiDir PIM eliminuje osobne wpisy per źródło, skalując się na znacznie większą liczbę VTEP i VNI. Szczegóły Principal: W PIM-SM ASM 200 VTEP dzielących 50 grup generuje do 10 000 wpisów `(S, G)` w sprzętowym MFIB. BiDir PIM utrzymuje tylko `(*, G)` (łącznie 50 wpisów) i używa Phantom RP (nakładające się maski `/29` i `/30`) do przełączania bez komunikatów Register.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego PIM-SSM (`232.0.0.0/8`) nie jest wspierany do replikacji multicastowej BUM w VXLAN?',
          a: 'B1-B2: SSM wymaga wcześniejszej znajomości IP każdego nadawcy, podczas gdy VXLAN VTEP dołączają jedynie do wspólnej grupy. Szczegóły Intermediate: Interfejs NVE wysyła zgłoszenia `(*, G)` dla grupy przypisanej do VNI (`239.x.x.x`), ponieważ nowe VTEP pojawiają się dynamicznie przez BGP EVPN bez sygnalizowania list źródeł `(S, G)`.',
          difficulty: 'Intermediate'
        }
      ]
    }
  );

  // =========================================================================
  // 11. evpn5d2b-ul-design-selection
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-design-selection',
    {
      title: 'Вибір OSPF проти IS-IS проти eBGP Underlay за масштабом підприємства, досвідом команди та інструментами',
      designBrief:
        'Побудуйте архітектурну матрицю рішень для вибору OSPFv2, IS-IS Level-2 або RFC 7938 eBGP underlay залежно від досвіду команд Catalyst, автоматизації NDFC та масштабу фабрики.',
      overview:
        'Будь-який протокол underlay для VXLAN BGP EVPN — **OSPFv2/v3**, **IS-IS Level-2** чи **eBGP (Two-AS / Multi-AS)** — виконує те саме завдання: забезпечує досяжність `/32` VTEP та ECMP-шляхи Spine-Leaf. Проте невідповідний до операційної реальності вибір породжує роки тертя в експлуатації. Головні архітектори оцінюють **масштаб фабрики**, **підготовку команди (Catalyst чи SP)**, **інтеграцію контролерів** (Cisco NDFC, Ansible, Terraform) і потребу в **мультикасті або Ingress Replication** перед фіксацією стандарту.',
      keyConcepts: [
        {
          term: 'Корпоративний вибір за замовчуванням: OSPFv2 (Area 0) + NDFC / команди Catalyst',
          detail: 'Для малих і великих ЦОД (4–200 Leaf), де працюють інженери Catalyst IOS-XE і використовується **Cisco NDFC** або Ansible, єдина Area 0 OSPFv2 (`point-to-point`) дає мінімальний поріг входу та нативну сумісність із PIM-SM / Anycast-RP.'
        },
        {
          term: 'Масштаб і чистота Dual-Stack: IS-IS Level-2',
          detail: 'Для великих багатоподових ЦОД, операторів або dual-stack IPv4/IPv6 (100–500+ комутаторів) плаский **IS-IS Level-2** знімає обмеження Area 0, автоматично перевіряє MTU через IIH-padding, тримає IPv4+IPv6 в одному демоні та прискорює оновлення через PRC.'
        },
        {
          term: 'Єдиний протокол автоматизації: Multi-AS / Two-AS eBGP',
          detail: 'Для DevOps-орієнтованих команд і гіперскейл-фабрик, які хочуть **одне сімейство протоколів (BGP)** для underlay та EVPN overlay (особливо з **Ingress Replication** без PIM), eBGP (RFC 7938) прибирає стан IGP і дає гнучкі спільноти (`GRACEFUL_SHUTDOWN`).'
        },
        {
          term: 'Матриця сумісності з мультикастом underlay',
          detail: 'PIM-SM/BiDir усе одно вимагає IPv4 unicast RIB для перевірок RPF. Хоча PIM працює поверх OSPF, IS-IS і eBGP, шаблони NDFC Easy_Fabric історично найщільніше оптимізовані під **OSPF або IS-IS** для PIM-underlay та **BGP** для Ingress Replication.'
        }
      ],
      architectureDetails: [
        {
          title: 'Когнітивний радіус ураження під час нічних інцидентів',
          detail: 'Навіть архітектурно "елегантний" Two-AS eBGP із `allowas-in` чи IS-IS із wide-metrics провалюється в експлуатації, якщо чергова зміна NOC знає лише Catalyst OSPF. Швидкість відновлення (MTTR) напряму залежить від упевненості команди під тиском.'
        },
        {
          title: 'Автоматизований Greenfield проти ручного Brownfield CLI',
          detail: 'Multi-AS eBGP потребує унікальних ASN на кожен Leaf (`65101..65999`), що тривіально генерується через NDFC/Ansible/NetBox, але легко плутається при ручному введенні. OSPF Area 0 лишається прозорим навіть за ручного CLI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не виконуйте міграцію протоколу underlay "на живому" (наприклад, заміну OSPF на eBGP на робочих Leaf) без паралельного підняття другого протоколу з обережно рознесеною адміністративною відстанню (`AD`) — раптова зміна AD спричиняє петлі або масовий розрив NVE!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час паралельної міграції тримайте старий IGP на стандартній AD (`110` OSPF / `115` IS-IS), перевірте повну таблицю `/32` у `show bgp ipv4 unicast` за підвищеної AD (наприклад, `150`) перед її зниженням та зберігайте однокроковий відкат `checkpoint pre-igp-cutover`.'
        }
      ],
      cliTitles: [
        'Аудит вибору underlay: адміністративна відстань і активні процеси (Simulated evidence)',
        'Запобіжник паралельної міграції underlay (eBGP позаду OSPF AD 110) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature` підтверджує один чистий протокол underlay (`ospf`, `isis` або `bgp`) відповідно до стандартів команди, а під час поетапної міграції `distance 150 200 200` утримує маршрути eBGP позаду OSPF `AD 110` до повної перевірки.',
      comparisonTable: {
        title: 'Матриця вибору Underlay: OSPF проти IS-IS проти eBGP',
        headers: ['Критерій вибору', 'OSPFv2 (Area 0)', 'IS-IS (Плаский Level-2)', 'eBGP (Multi-AS / Two-AS)'],
        rows: [
          ['Цільовий масштаб фабрики', 'Малий і великий enterprise (4–200 Leaf)', 'Великий enterprise та SP (50–500+ Leaf)', 'DevOps / Hyperscale Clos (10–1000+ Leaf)'],
          ['Адаптація команди Catalyst', 'Найшвидша (загальне знання)', 'Помірна (формат NET/NSAP і TLV)', 'Середня-висока (ASN, next-hop, політики)'],
          ['Сумісність з NDFC / автоматизацією', 'Нативний вибір за замовчуванням у NDFC', 'Нативна опція у NDFC', 'Найкраще з GitOps/Ansible/NetBox ASN'],
          ['Dual-Stack IPv4 + IPv6', 'Потребує OSPFv2 + OSPFv3', 'Один протокол (`ipv4` + `ipv6` AF)', 'Один демон BGP (MP-BGP AF)'],
          ['Звʼязок із площиною EVPN', 'Відокремлений від overlay BGP EVPN', 'Відокремлений від overlay BGP EVPN', 'Може обʼєднувати underlay+overlay або розділяти']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Поетапна міграція з OSPF на eBGP underlay спричиняє асиметричну маршрутизацію або дропи VXLAN посеред вікна',
          causes: [
            'Стандартна AD eBGP (`20`) миттєво витісняє OSPF (`110`) на першому перенесеному Leaf ще до підняття eBGP на Spine та інших Leaf.',
            'Prefix-list eBGP пропустив `/32` VIP `loopback1`, тоді як OSPF уже вимкнули.'
          ],
          resolution: [
            'Утримуйте eBGP на `distance 150 200 200` на всіх комутаторах, доки кожен `/32` VTEP не зʼявиться в `show bgp ipv4 unicast`, і лише потім знижуйте AD.',
            'Перевірте симетрію `show ip route 10.255.1.0/24 longer-prefixes` перед видаленням OSPF.'
          ]
        },
        {
          symptom: 'Команда експлуатації затягує MTTR під час збоїв underlay у фабриці Multi-AS eBGP чи IS-IS',
          causes: [
            'Брак чітких довідників відповідності IS-IS NET (`49.0001...`) або індивідуальних ASN (`42000001xx`) конкретним стійкам та іменам комутаторів.',
            'Переускладнені політики (route-map/community) без автоматизованих перевірок після змін.'
          ],
          resolution: [
            'Кодуйте IP `loopback0` прямо у System ID IS-IS та номери ASN Leaf (`65100 + leaf_id`) і створіть односторінкові runbook-и для NOC.',
            'Запровадьте автоматичну перевірку після змін (кількість `/32` у BGP/IGP == очікувана кількість Leaf) у CI/CD чи NDFC.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір архітектури Underlay та безпечний план міграції через AD',
        objectives: [
          'Обґрунтувати вибір OSPF, IS-IS або eBGP для трьох різних профілів підприємства',
          'Скласти покроковий план паралельної міграції через `distance` без blackholing'
        ],
        steps: [
          'Порівняйте 16-Leaf фабрику з командою Catalyst і PIM-мультикастом проти 120-Leaf автоматизованого dual-stack поду з Ingress Replication і оберіть underlay.',
          'Складіть чеклист перевірки `distance 150 200 200` для 100% збігу `/32` VTEP у eBGP перед перемиканням із OSPF.',
          'Визначте чіткі критерії зупинки робіт та послідовність відкату через `checkpoint`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому для команди з досвідом Catalyst на першій фабриці з 12–100 Leaf зазвичай найкраще обрати OSPFv2 Area 0?',
          a: 'B1-B2: OSPF дає команді звичні команди й швидку діагностику, повністю закриваючи потреби VXLAN underlay. Деталі Senior: На масштабі 12–100 Leaf OSPF Area 0 із `point-to-point`, опорною смугою `400 gbps` і BFD забезпечує таку ж субсекундну збіжність, як IS-IS чи eBGP, нативно інтегрується з PIM Anycast-RP та NDFC і мінімізує помилки під час інцидентів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що робить IS-IS Level-2 привабливішим за OSPFv2 для великих dual-stack (IPv4 + IPv6) фабрик?',
          a: 'B1-B2: IS-IS веде IPv4 і IPv6 в одному протоколі та автоматично блокує лінки з битим MTU. Деталі Senior: Замість двох окремих процесів OSPFv2 та OSPFv3, IS-IS передає IPv4 і IPv6 TLV поверх єдиного L2-сусідства, доповнює Hello до повного MTU і використовує PRC для швидких оновлень `/32` без повного перерахунку SPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому гіперскейл- і GitOps-автоматизовані фабрики часто віддають перевагу Multi-AS eBGP замість IGP?',
          a: 'B1-B2: Використання BGP усюди прибирає другий протокол маршрутизації й дає точний контроль політик. Деталі Senior: RFC 7938 Multi-AS eBGP дає змогу автоматично генерувати ASN Leaf, керувати трафіком через спільноти (`graceful-shutdown`), усуває домени флудингу IGP і залишає інженерам єдину машину станів BGP для underlay і EVPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Як перевести живу фабрику з OSPF на eBGP underlay без переривання сервісу посеред міграції?',
          a: 'B1-B2: Розгорніть новий eBGP із гіршою адміністративною відстанню, ніж OSPF, до повної перевірки всіх маршрутів. Деталі Principal: Типова AD eBGP (`20`) одразу перехоплює трафік у OSPF (`110`) на першому ж налаштованому вузлі, ламаючи звʼязок із немігрованими. Задавши `distance 150 200 200` для eBGP, ви спочатку збираєте й звіряєте весь `/32` BGP RIB перед перемиканням AD на `20`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Wybór OSPF vs IS-IS vs eBGP Underlay względem skali firmy, doświadczenia zespołu i narzędzi',
      designBrief:
        'Zbuduj architektoniczną matrycę decyzyjną wyboru OSPFv2, IS-IS Level-2 lub RFC 7938 eBGP underlay dla zespołów z doświadczeniem Catalyst, automatyzacji NDFC oraz fabryk wielkoskalowych.',
      overview:
        'Każdy protokół underlay dla VXLAN BGP EVPN — **OSPFv2/v3**, **IS-IS Level-2** czy **eBGP (Two-AS / Multi-AS)** — realizuje ten sam cel: osiągalność `/32` VTEP i ścieżki ECMP Spine-Leaf. Jednak wybór niedopasowany do realiów operacyjnych tworzy lata tarć utrzymaniowych. Główni architekci ważą **skalę fabryki**, **kompetencje zespołu (Catalyst vs SP)**, **automatyzację** (Cisco NDFC, Ansible, Terraform) oraz zależność od **multicastu lub Ingress Replication** przed zatwierdzeniem standardu.',
      keyConcepts: [
        {
          term: 'Domyślny wybór korporacyjny: OSPFv2 (Area 0) + NDFC / zespoły Catalyst',
          detail: 'Dla małych i dużych centrów danych (4–200 Leaf) obsługiwanych przez inżynierów Catalyst IOS-XE oraz **Cisco NDFC** lub Ansible, pojedyncza Area 0 OSPFv2 (`point-to-point`) zapewnia najniższy próg wejścia i natywną zgodność z PIM-SM / Anycast-RP.'
        },
        {
          term: 'Skala i czystość Dual-Stack: IS-IS Level-2',
          detail: 'W dużych środowiskach wielopodowych, u operatorów i w dual-stack IPv4/IPv6 (100–500+ przełączników) płaski **IS-IS Level-2** omija limity Area 0, wymusza spójne MTU przez padding IIH, obsługuje IPv4+IPv6 w jednym demonie i przyspiesza zmiany przez PRC.'
        },
        {
          term: 'Jeden protokół dla automatyzacji: Multi-AS / Two-AS eBGP',
          detail: 'Dla zespołów DevOps i fabryk hyperscale preferujących **jedną rodzinę protokołów (BGP)** dla underlay i EVPN overlay (zwłaszcza z **Ingress Replication** bez PIM), eBGP (RFC 7938) usuwa stan IGP i udostępnia bogate polityki (`GRACEFUL_SHUTDOWN`).'
        },
        {
          term: 'Matryca zgodności z multicastem underlay',
          detail: 'Multicast PIM-SM/BiDir nadal wymaga tablicy unicast IPv4 RIB do kontroli RPF. Choć PIM działa nad OSPF, IS-IS i eBGP, szablony NDFC Easy_Fabric są najściślej zoptymalizowane pod **OSPF lub IS-IS** dla PIM oraz **BGP** dla Ingress Replication.'
        }
      ],
      architectureDetails: [
        {
          title: 'Poznawczy promień rażenia podczas nocnych awarii',
          detail: 'Nawet architektonicznie „błyskotliwy” Two-AS eBGP z `allowas-in` czy IS-IS z wide-metrics zawiedzie operacyjnie, jeśli dyżurny NOC zna wyłącznie OSPF z Catalystów. Czas przywracania usługi (MTTR) zależy od biegłości zespołu pod presją.'
        },
        {
          title: 'Zautomatyzowany Greenfield vs ręczne CLI w Brownfield',
          detail: 'Multi-AS eBGP wymaga unikalnych ASN na każdy Leaf (`65101..65999`), co jest banalne przy szablonach NDFC/Ansible/NetBox, ale podatne na pomyłki przy ręcznym wpisywaniu. OSPF Area 0 pozostaje przejrzysty nawet przy ręcznym CLI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przeprowadzaj migracji protokołu underlay „na żywo” (np. zamiany OSPF na eBGP na produkcyjnych Leafach) bez równoległego uruchomienia drugiego protokołu ze starannie stopniowanym dystansem administracyjnym (`AD`) — nagła zmiana AD wywołuje pętle lub masowe rozłączenie NVE!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Podczas równoległej migracji utrzymuj dotychczasowy IGP na domyślnym AD (`110` OSPF / `115` IS-IS), potwierdź kompletność tablicy `/32` w `show bgp ipv4 unicast` przy podniesionym AD (np. `150`) przed obniżeniem i zachowaj jednokomendowe wycofanie `checkpoint pre-igp-cutover`.'
        }
      ],
      cliTitles: [
        'Audyt wyboru underlay: dystans administracyjny i aktywne procesy (Simulated evidence)',
        'Bezpiecznik równoległej migracji underlay (eBGP za OSPF AD 110) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature` potwierdza jeden czysty protokół underlay (`ospf`, `isis` lub `bgp`) dopasowany do narzędzi zespołu, a podczas etapowej migracji `distance 150 200 200` utrzymuje trasy eBGP za OSPF `AD 110` do czasu pełnej weryfikacji.',
      comparisonTable: {
        title: 'Matryca wyboru Underlay: OSPF vs IS-IS vs eBGP',
        headers: ['Kryterium wyboru', 'OSPFv2 (Area 0)', 'IS-IS (Płaski Level-2)', 'eBGP (Multi-AS / Two-AS)'],
        rows: [
          ['Docelowa skala fabryki', 'Małe i duże enterprise (4–200 Leaf)', 'Duże enterprise i SP (50–500+ Leaf)', 'DevOps / Hyperscale Clos (10–1000+ Leaf)'],
          ['Krzywa nauki zespołu Catalyst', 'Najszybsza (powszechna znajomość)', 'Umiarkowana (zapis NET/NSAP i TLV)', 'Średnio-wysoka (ASN, next-hop, polityki)'],
          ['Dopasowanie do NDFC / automatyzacji', 'Natywny domyślny wybór w NDFC', 'Natywna opcja w NDFC', 'Najlepszy z GitOps/Ansible/NetBox ASN'],
          ['Dual-Stack IPv4 + IPv6', 'Wymaga OSPFv2 + OSPFv3', 'Jeden protokół (`ipv4` + `ipv6` AF)', 'Jeden demon BGP (MP-BGP AF)'],
          ['Sprzężenie z warstwą EVPN', 'Rozdzielony od overlay BGP EVPN', 'Rozdzielony od overlay BGP EVPN', 'Może łączyć underlay+overlay lub rozdzielać']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Etapowa migracja z OSPF na eBGP underlay wywołuje asymetrię routingu lub straty VXLAN w trakcie okna',
          causes: [
            'Domyślny AD eBGP (`20`) natychmiast nadpisuje OSPF (`110`) na pierwszym zmigrowanym Leafie, zanim Spine i reszta Leafów nawiążą sesje eBGP.',
            'Prefix-list eBGP pominął `/32` VIP `loopback1`, podczas gdy OSPF został już wyłączony.'
          ],
          resolution: [
            'Utrzymuj eBGP na `distance 150 200 200` na wszystkich przełącznikach aż każdy `/32` VTEP pojawi się w `show bgp ipv4 unicast`, a dopiero potem obniżaj AD.',
            'Potwierdź symetrię `show ip route 10.255.1.0/24 longer-prefixes` przed usunięciem OSPF.'
          ]
        },
        {
          symptom: 'Zespół operacyjny ma wysoki MTTR przy awariach underlay w fabryce Multi-AS eBGP lub IS-IS',
          causes: [
            'Brak przejrzystych procedur mapujących IS-IS NET (`49.0001...`) lub per-Leaf ASN (`42000001xx`) na konkretne nazwy przełączników i szafy.',
            'Nadmiernie złożone polityki (route-map/community) bez zautomatyzowanej walidacji po zmianach.'
          ],
          resolution: [
            'Koduj IP `loopback0` bezpośrednio w System ID IS-IS i ASN Leaf (`65100 + leaf_id`) oraz przygotuj jednostronicowe runbooki dla NOC.',
            'Wymuś automatyczne testy po zmianie (liczba `/32` w BGP/IGP == oczekiwana liczba Leaf) w CI/CD lub NDFC.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór architektury Underlay i bezpieczny plan migracji przez AD',
        objectives: [
          'Uzasadnić wybór OSPF, IS-IS lub eBGP dla trzech różnych profili przedsiębiorstwa',
          'Opracować plan równoległego przełączenia opartego na `distance` bez czarnych dziur'
        ],
        steps: [
          'Porównaj 16-Leaf fabrykę zespołu Catalyst z multicastem PIM oraz 120-Leaf zautomatyzowany pod dual-stack z Ingress Replication i wskaż optymalny underlay.',
          'Przygotuj listę kontrolną weryfikacji `distance 150 200 200` potwierdzającą 100% zgodności `/32` VTEP w eBGP przed przełączeniem z OSPF.',
          'Określ precyzyjne kryteria przerwania prac oraz sekwencję wycofania przez `checkpoint`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego dla zespołu wywodzącego się z Catalyst przy pierwszej fabryce 12–100 Leaf OSPFv2 Area 0 jest zazwyczaj najlepszym wyborem?',
          a: 'B1-B2: OSPF daje zespołowi znane komendy i szybką diagnostykę, spełniając wszystkie wymagania underlay VXLAN. Szczegóły Senior: W skali 12–100 Leaf OSPF Area 0 z `point-to-point`, pasmem `400 gbps` i BFD zapewnia identyczną subsekundową zbieżność jak IS-IS czy eBGP, integruje się natywnie z PIM Anycast-RP i NDFC oraz ogranicza błędy podczas awarii.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co sprawia, że IS-IS Level-2 jest atrakcyjniejszy od OSPFv2 w dużych fabrykach dual-stack (IPv4 + IPv6)?',
          a: 'B1-B2: IS-IS obsługuje IPv4 i IPv6 w jednym protokole oraz automatycznie blokuje łącza z uszkodzonym MTU. Szczegóły Senior: Zamiast utrzymywać osobne procesy OSPFv2 i OSPFv3, IS-IS przenosi TLV IPv4 i IPv6 nad jednym sąsiedztwem L2, dopełnia Hello do pełnego MTU i stosuje PRC dla aktualizacji `/32` bez pełnego przeliczenia SPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego fabryki hyperscale i zautomatyzowane przez GitOps często wybierają Multi-AS eBGP zamiast IGP?',
          a: 'B1-B2: Użycie BGP wszędzie eliminuje drugi protokół routingu i daje precyzyjną kontrolę politykami. Szczegóły Senior: RFC 7938 Multi-AS eBGP pozwala automatycznie generować ASN Leafów, sterować ruchem przez społeczności (`graceful-shutdown`), usuwa domeny zalewania IGP i pozostawia operatorom jedną maszynę stanów BGP dla underlay i EVPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zmigrować działającą fabrykę z OSPF na eBGP underlay bez przerwy w ruchu w trakcie migracji?',
          a: 'B1-B2: Uruchom nowy eBGP z gorszym dystansem administracyjnym niż OSPF aż do pełnej weryfikacji wszystkich tras. Szczegóły Principal: Domyślny AD eBGP (`20`) od razu przejmuje ruch od OSPF (`110`) na pierwszym skonfigurowanym węźle, psując trasy do niezmigrowanych przełączników. Ustawienie `distance 150 200 200` pozwala najpierw zbudować i zweryfikować kompletną tablicę `/32` w BGP przed przełączeniem AD na `20`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 12. evpn5d2b-ul-tshoot-partial
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-ul-tshoot-partial',
    {
      title: 'Діагностика Underlay: зниклі /32 VTEP, помилки фільтрації, збій рекурсивного Next-Hop і чому ping != здорова фабрика',
      designBrief:
        'Виявляйте підступні часткові збої underlay VXLAN — відсутні маршрути /32 VTEP, помилкову сумаризацію чи фільтрацію, зламану рекурсію EVPN next-hop і вибіркові втрати ECMP/MTU, які не помічає базовий ping.',
      overview:
        'Повний обвал фабрики помітити легко; найважчі аварії VXLAN EVPN — це **часткові збої underlay**, коли `ping` між loopback чи management проходить, але робочі сервіси підвисають або вибірково втрачають трафік. Чому? Звичайний `ping` шле крихітний пакет одним потоком, минаючи поріг jumbo MTU, перевіряючи лише **1 із N шляхів ECMP** і не тестуючи **рекурсивне розвʼязання EVPN** на `loopback1`! Ефективна діагностика поєднує аудит `/32` VTEP, рекурсії в RIB/FIB, дропів CoPP/BFD і тестування `df-bit` jumbo.',
      keyConcepts: [
        {
          term: 'Чому `ping` != здорова фабрика VXLAN',
          detail: 'Типовий `ping 10.255.1.12` шле 100-байтні пакети одним детермінованим хешем без перевірки `9216`-байтного MTU, без обходу сусідніх Spine ECMP, без інкапсуляції UDP `4789` на `loopback1` і без перевірки RPF мультикасту `(*, G)`.'
        },
        {
          term: 'Відсутній `/32` VTEP та помилкова фільтрація маршрутів',
          detail: 'Коли жорсткий `prefix-list` чи `distribute-list` блокує `/32` `loopback1` (або сумаризує в `/24`), `show bgp l2vpn evpn` може й далі показувати маршрути Type-2/Type-5 (бо `loopback0` BGP працює!), але апаратна FIB позначає next-hop EVPN як **нерозвʼязаний**.'
        },
        {
          term: 'Збій рекурсивного розвʼязання Next-Hop',
          detail: 'BGP EVPN встановлює маршрути MAC/IP із рекурсивним посиланням на `/32` віддаленого VTEP (`loopback1`). Якщо `loopback1` відсутній у default-VRF RIB, падає на маршрут за замовчуванням `0.0.0.0/0` чи йде через vPC peer-link, апаратна інкапсуляція VXLAN ламається.'
        },
        {
          term: 'Тихі часткові втрати ECMP і MTU',
          detail: 'Один лінк Spine із `mtu 1500` або оптичними помилками CRC/FCS непомітно губить `1/N` потоків VXLAN jumbo. Лише **ECMP-свідома перевірка** (`show interface counters errors`, тести `df-bit packet-size 9188` і `show forwarding ipv4 route`) викриває проблемний шлях.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кореляція Control Plane і Data Plane знизу вгору',
          detail: 'Завжди проходьте стек залежностей NX-OS EVPN знизу вгору: (1) Оптика/CRC і `mtu 9216` -> (2) `/31` P2P і BFD -> (3) Underlay RIB `/32` `loopback0` і `loopback1` ECMP -> (4) `show nve peers` та апаратна суміжність `show forwarding route` -> (5) `show ip mroute` BUM / EVPN Type-2/5.'
        },
        {
          title: 'Пастка маршруту за замовчуванням (`0.0.0.0/0`) для розвʼязання VTEP',
          detail: 'Ніколи не дозволяйте розвʼязувати віддалені VTEP через `0.0.0.0/0` у default VRF! При втраті точного `/32` VTEP Leaf почне відправляти інкапсульований VXLAN-трафік у бік фаєрвола чи WAN-шлюзу замість коректного зняття тунелю.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте `clear ip route *` або `clear bgp *` (жорстке скидання) під час пошуку часткового збою! Жорстке скидання покладе всі живі здорові шляхи ECMP по всій фабриці. Ізолюйте збій лише read-only командами `show` і прицільно дренуйте один проблемний лінк чи Spine.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед внесенням аварійних правок фільтрів, MTU чи route-map зафіксуйте `checkpoint pre-tshoot-fix`. Якщо правка спричинить неочікувану перезбіжність, миттєво поверніть стан командою `rollback running-config checkpoint pre-tshoot-fix`.'
        }
      ],
      cliTitles: [
        'Покрокова діагностика underlay та рекурсивного розвʼязання VTEP знизу вгору (Simulated evidence)',
        'Перевірка пірів NVE, тестування Jumbo DF-Bit та аудит дропів CoPP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.255.1.0/24 longer-prefixes` підтверджує точні `/32` (без `/24` агрегатів чи `0.0.0.0/0`), `show forwarding ipv4 route 10.255.1.12/32` показує всі ECMP-суміжності, `show nve peers` звітує `Up`, а `df-bit packet-size 9188` проходить без дропів CoPP/CRC.',
      troubleshooting: [
        {
          symptom: 'Таблиця BGP EVPN містить MAC/IP віддалених ВМ і `ping` на `loopback0` проходить, але `show nve peers` порожній і трафік клієнтів зникає',
          causes: [
            'Prefix-list або фільтр OSPF заблокував `loopback1` (`10.255.1.12/32`), пропустивши `loopback0` (`10.255.0.12/32`) — піринг BGP EVPN живий, але рекурсія VTEP зірвалася.',
            'Віддалений VTEP `/32` помилково сумаризовано в `/24` або він розвʼязується через `0.0.0.0/0`.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn <prefix>` для визначення `Next Hop` VTEP, а потім `show ip route <vtep-ip>` для підтвердження точного `/32` через Spine.',
            'Виправте route-map або анонс IGP underlay, щоб `loopback1` `/32` поширювався без фільтрації та сумаризації.'
          ]
        },
        {
          symptom: 'Випадкова частина ВМ між Leaf-1 і Leaf-2 страждає від зависання SMB/HTTPS, тоді як базовий ping до VTEP показує 0% втрат',
          causes: [
            'Один лінк Spine-Leaf у групі ECMP має `mtu 1500` (прихований за `mtu-ignore` чи eBGP) або зростаючі фізичні помилки оптики FCS/CRC.',
            'Стандартний `ping` хешувався на здоровий Spine, а проблемні TCP-потоки — на деградований Spine.'
          ],
          resolution: [
            'Перегляньте `show interface counters errors` та `show interface | include MTU` на всіх аплінках Spine і Leaf.',
            'Ізолюйте й дренуйте пошкоджений лінк/Spine (`ip ospf cost 65535` або `max-metric router-lsa`), перевірте `ping df-bit packet-size 9188` на вцілілих шляхах і замініть оптику.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція часткових збоїв Underlay',
        objectives: [
          'Розрізнити зламану рекурсію `loopback1` за живої доступності `loopback0` BGP',
          'Виявити єдиний деградований ECMP-лінк Spine, непомітний для звичайного `ping`'
        ],
        steps: [
          'Заблокуйте `10.255.1.12/32` у вхідній route-map на Spine, залишивши `10.255.0.12/32` дозволеним; порівняйте `show bgp l2vpn evpn`, `show nve peers` та `show forwarding ipv4 route`.',
          'Відновіть `10.255.1.12/32` і знизьте MTU до `1500` на одному лінку Spine; переконайтеся, що 100-байтний `ping` проходить, а `df-bit packet-size 9188` чи потоки ECMP зриваються.',
          'Виконайте 5-кроковий алгоритм діагностики знизу вгору для ізоляції та дренажу битого лінка.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому успішний `ping` між двома Leaf НЕ доводить справність VXLAN underlay?',
          a: 'B1-B2: Звичайний ping малий за розміром і перевіряє лише один шлях, пропускаючи проблеми MTU, биті лінки ECMP та рекурсію VTEP. Деталі Senior: Типовий ICMP шле 100 байтів (минаючи пастку MTU 1500), хешується на 1 із N шляхів Spine, не тестує інкапсуляцію UDP `4789` на `loopback1` та ігнорує RPF мультикасту `(*, G)`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як `show bgp l2vpn evpn` може показувати коректні маршрути ВМ, коли `show nve peers` порожній?',
          a: 'B1-B2: Площина керування (`loopback0`) бачить віддалений комутатор, але IP тунелю data plane (`loopback1`) відфільтрований або відсутній. Деталі Senior: Коли `loopback0` доступний, сесія BGP EVPN лишається Established і отримує Type-2/Type-5. Якщо ж `loopback1` `/32` відсутній в underlay RIB, рекурсія next-hop зривається, і `nve1` не піднімає піра та апаратну суміжність.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому небезпечно розвʼязувати `/32` next-hop VTEP через маршрут за замовчуванням `0.0.0.0/0` в underlay?',
          a: 'B1-B2: Якщо Leaf втратить точний `/32`, він пошле VXLAN-пакети на інтернет-шлюз чи фаєрвол замість коректного перемикання. Деталі Principal: BGP вважає next-hop досяжним за наявності будь-якого покриваючого префікса в RIB — включно з `0.0.0.0/0`. Замість відкликання мертвого VTEP і переходу на здорового партнера Leaf зливає трафік на шлюз за замовчуванням.',
          difficulty: 'Principal'
        },
        {
          q: 'У якому порядку слід діагностувати підозру на збій VXLAN underlay у NX-OS?',
          a: 'B1-B2: Рухайтеся знизу вгору: фізичні лінки й MTU, далі таблиця маршрутизації `/32`, потім NVE та EVPN. Деталі Intermediate: Почніть із `show interface counters errors` та `MTU 9216`, перевірте `/31` P2P і BFD, звірте точні `/32` `loopback0`/`loopback1` у `show ip route` та `show forwarding ipv4 route`, протестуйте `show nve peers` і `df-bit packet-size 9188` і наостанок перевірте CoPP та `show ip mroute`.',
          difficulty: 'Intermediate'
        }
      ]
    },
    {
      title: 'Diagnostyka Underlay: brakujące /32 VTEP, błędy filtrowania, awaria rekurencyjnego Next-Hop i dlaczego ping != zdrowa fabryka',
      designBrief:
        'Diagnozuj podstępne częściowe awarie underlay VXLAN — brakujące trasy /32 VTEP, błędną sumaryzację lub filtrowanie, uszkodzoną rekurencję EVPN next-hop oraz selektywne straty ECMP/MTU pomijane przez zwykły ping.',
      overview:
        'Całkowity pad fabryki jest oczywisty; najtrudniejsze awarie VXLAN EVPN to **częściowe usterki underlay**, gdy `ping` między adresami loopback czy management działa, ale aplikacje produkcyjne zawieszają się lub gubią wybrane sesje. Dlaczego? Zwykły `ping` wysyła mały pakiet jednym przepływem, omija próg jumbo MTU, testuje tylko **1 z N ścieżek ECMP** i pomija **rekurencyjne rozwiązywanie EVPN** na `loopback1`! Skuteczna diagnostyka łączy audyt `/32` VTEP, rekurencji w RIB/FIB, odrzuceń CoPP/BFD oraz próbkowanie jumbo `df-bit`.',
      keyConcepts: [
        {
          term: 'Dlaczego `ping` != zdrowa fabryka VXLAN',
          detail: 'Domyślny `ping 10.255.1.12` wysyła 100-bajtowe pakiety jedną ścieżką hasza bez testu MTU `9216`, bez sprawdzenia sąsiednich Spine ECMP, bez enkapsulacji UDP `4789` na `loopback1` oraz bez weryfikacji drzew RPF multicastu `(*, G)`.'
        },
        {
          term: 'Brakujący `/32` VTEP i błędne filtrowanie tras',
          detail: 'Gdy nadgorliwa `prefix-list` lub `distribute-list` odfiltruje `/32` `loopback1` (albo zsumaryzuje go do `/24`), `show bgp l2vpn evpn` nadal pokazuje trasy Type-2/Type-5 (bo sesja BGP na `loopback0` działa!), lecz sprzętowy FIB oznacza next-hop EVPN jako **nierozwiązany**.'
        },
        {
          term: 'Awaria rekurencyjnego rozwiązywania Next-Hop',
          detail: 'BGP EVPN instaluje trasy MAC/IP wskazujące rekurencyjnie na `/32` zdalnego VTEP (`loopback1`). Jeśli `loopback1` brakuje w default-VRF RIB, wpada on w trasę domyślną `0.0.0.0/0` albo idzie przez vPC peer-link, sprzętowa enkapsulacja VXLAN zawodzi.'
        },
        {
          term: 'Ciche częściowe straty ECMP i MTU',
          detail: 'Pojedyncze łącze Spine z `mtu 1500` lub błędami optycznymi CRC/FCS po cichu gubi `1/N` przepływów VXLAN jumbo. Tylko **weryfikacja świadoma ECMP** (`show interface counters errors`, testy `df-bit packet-size 9188` oraz `show forwarding ipv4 route`) ujawnia wadliwą ścieżkę.'
        }
      ],
      architectureDetails: [
        {
          title: 'Korelacja Control Plane i Data Plane od dołu do góry',
          detail: 'Zawsze przechodź stos zależności NX-OS EVPN od dołu ku górze: (1) Optyka/CRC i `mtu 9216` -> (2) `/31` P2P i BFD -> (3) Underlay RIB `/32` `loopback0` i `loopback1` ECMP -> (4) `show nve peers` oraz sprzętowy wpis `show forwarding route` -> (5) `show ip mroute` BUM / EVPN Type-2/5.'
        },
        {
          title: 'Pułapka trasy domyślnej (`0.0.0.0/0`) przy rozwiązywaniu VTEP',
          detail: 'Nigdy nie pozwalaj na rozwiązywanie zdalnych VTEP przez `0.0.0.0/0` w domyślnym VRF! Po utracie dokładnego `/32` VTEP Leaf zacznie wysyłać enkapsulowany ruch VXLAN w stronę firewalla lub bramy WAN zamiast czystego wycofania tunelu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wykonuj `clear ip route *` ani `clear bgp *` (twardego resetu) podczas diagnostyki częściowej awarii! Twardy reset zrywa wszystkie pozostałe zdrowe ścieżki ECMP w fabryce. Izoluj usterkę komendami `show` wyłącznie do odczytu i zdrenuj tylko wadliwe łącze lub Spine.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed wprowadzeniem awaryjnych poprawek filtrów, MTU lub route-map zapisz `checkpoint pre-tshoot-fix`. Jeśli zmiana wywoła nieoczekiwaną destabilizację, natychmiast przywróć stan przez `rollback running-config checkpoint pre-tshoot-fix`.'
        }
      ],
      cliTitles: [
        'Diagnostyka warstwa po warstwie underlay i rekurencyjnego VTEP (Simulated evidence)',
        'Sprawdzenie peerów NVE, próbkowanie Jumbo DF-Bit oraz kontrola odrzuceń CoPP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.255.1.0/24 longer-prefixes` potwierdza dokładne `/32` (bez agregatów `/24` ani `0.0.0.0/0`), `show forwarding ipv4 route 10.255.1.12/32` mapuje wszystkie sąsiedztwa ECMP, `show nve peers` raportuje `Up`, a `df-bit packet-size 9188` przechodzi bez strat CoPP/CRC.',
      troubleshooting: [
        {
          symptom: 'Tablica BGP EVPN zawiera trasy MAC/IP zdalnych VM i `ping` do `loopback0` działa, ale `show nve peers` jest puste i ruch klientów zamiera',
          causes: [
            'Prefix-list lub filtr OSPF zablokował `loopback1` (`10.255.1.12/32`), przepuszczając `loopback0` (`10.255.0.12/32`) — sesja BGP EVPN działa, ale rekurencja VTEP zawodzi.',
            'Zdalny VTEP `/32` został błędnie zsumaryzowany do `/24` lub rozwiązuje się przez `0.0.0.0/0`.'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn <prefix>`, odczytaj `Next Hop` VTEP, a następnie wykonaj `show ip route <vtep-ip>`, potwierdzając dokładne `/32` przez Spine.',
            'Popraw route-map lub ogłoszenia IGP underlay tak, aby `loopback1` `/32` rozchodził się bez filtrowania i sumaryzacji.'
          ]
        },
        {
          symptom: 'Losowy podzbiór VM między Leaf-1 i Leaf-2 doświadcza zawieszeń SMB/HTTPS przy 0% strat zwykłego pingu do VTEP',
          causes: [
            'Jedno łącze Spine-Leaf w grupie ECMP ma `mtu 1500` (zamaskowane przez `mtu-ignore` lub eBGP) albo rosnące błędy optyczne FCS/CRC.',
            'Domyślny `ping` trafił na zdrowy Spine, a wadliwe sesje TCP zostały zahaszowane na uszkodzony Spine.'
          ],
          resolution: [
            'Sprawdź `show interface counters errors` i `show interface | include MTU` na wszystkich uplinkach Spine oraz Leaf.',
            'Wyizoluj i zdrenuj uszkodzone łącze/Spine (`ip ospf cost 65535` lub `max-metric router-lsa`), potwierdź `ping df-bit packet-size 9188` na pozostałych ścieżkach i wymień optykę.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja częściowych awarii Underlay',
        objectives: [
          'Odróżnić uszkodzoną rekurencję `loopback1` przy działającej osiągalności `loopback0` BGP',
          'Wykryć pojedyncze zdegradowane łącze ECMP Spine niewidoczne dla zwykłego `ping`'
        ],
        steps: [
          'Zablokuj `10.255.1.12/32` w przychodzącej route-map na Spine, zostawiając `10.255.0.12/32` przepuszczony; porównaj `show bgp l2vpn evpn`, `show nve peers` i `show forwarding ipv4 route`.',
          'Przywróć `10.255.1.12/32`, po czym obniż MTU do `1500` na jednym łączu Spine; potwierdź, że 100-bajtowy `ping` przechodzi, a `df-bit packet-size 9188` lub ruch ECMP zawodzi.',
          'Wykonaj 5-etapową procedurę diagnostyczną od dołu do góry, aby wskazać i zdrenować uszkodzone łącze.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego udany `ping` między dwoma Leafami NIE dowodzi zdrowia underlay VXLAN?',
          a: 'B1-B2: Zwykły ping jest mały i testuje tylko jedną ścieżkę, pomijając błędy MTU, zepsute łącza ECMP i rekurencję VTEP. Szczegóły Senior: Domyślny ICMP wysyła 100 bajtów (omijając pułapkę MTU 1500), haszuje się na 1 z N ścieżek Spine, nie sprawdza enkapsulacji UDP `4789` na `loopback1` i ignoruje drzewa RPF multicastu `(*, G)`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak to możliwe, że `show bgp l2vpn evpn` pokazuje poprawne trasy VM, gdy `show nve peers` jest puste?',
          a: 'B1-B2: Płaszczyzna sterowania (`loopback0`) widzi zdalny przełącznik, ale adres IP tunelu data plane (`loopback1`) został odfiltrowany lub zniknął. Szczegóły Senior: Gdy `loopback0` jest osiągalny, sesja BGP EVPN pozostaje Established i odbiera trasy Type-2/Type-5. Jeśli jednak brakuje `loopback1` `/32` w tablicy RIB underlay, rekurencja next-hop zawodzi i `nve1` nie zestawia peera ani wpisu sprzętowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego rozwiązywanie next-hopów `/32` VTEP przez trasę domyślną `0.0.0.0/0` w underlay jest niebezpieczne?',
          a: 'B1-B2: Po utracie dokładnego `/32` Leaf wyśle pakiety VXLAN do bramy internetowej lub firewalla zamiast poprawnie się przełączyć. Szczegóły Principal: BGP uznaje next-hop za osiągalny, gdy istnieje dowolny prefiks pokrywający w RIB — w tym `0.0.0.0/0`. Zamiast wycofać martwy VTEP i przełączyć ruch na zdrowego partnera, Leaf kieruje ruch tunelowy na bramę domyślną.',
          difficulty: 'Principal'
        },
        {
          q: 'W jakiej kolejności należy diagnozować podejrzaną awarię underlay VXLAN w NX-OS?',
          a: 'B1-B2: Idź od dołu do góry: najpierw łącza fizyczne i MTU, potem trasy `/32`, a następnie NVE i EVPN. Szczegóły Intermediate: Zacznij od `show interface counters errors` i `MTU 9216`, sprawdź `/31` P2P oraz BFD, zweryfikuj dokładne `/32` `loopback0`/`loopback1` w `show ip route` i `show forwarding ipv4 route`, przetestuj `show nve peers` i `df-bit packet-size 9188`, a na końcu sprawdź CoPP i `show ip mroute`.',
          difficulty: 'Intermediate'
        }
      ]
    }
  );
})();
