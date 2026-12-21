// Batch 5D.2B Cisco EVPN-VXLAN Fabric Masterclass — Module C Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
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
    'evpn-vxlan-dataplane',
    {
      name: 'Площина даних VXLAN та інкапсуляція',
      summary:
        'Побітова анатомія 8-байтного заголовка RFC 7348 VXLAN, видалення 802.1Q на вході, ентропія UDP-порту джерела, перепис зовнішніх IP/Ethernet, конвеєр інкапсуляції/декапсуляції Cloud Scale ASIC, точні розрахунки MTU, розбір потоків L2/L3/BUM, синтетичні дампи Wireshark, чорні діри DF/PMTUD і діагностика NX-OS.'
    },
    {
      name: 'Płaszczyzna danych VXLAN i enkapsulacja',
      summary:
        'Bitowa anatomia 8-bajtowego nagłówka RFC 7348 VXLAN, usuwanie tagu 802.1Q na wejściu, entropia portu źródłowego UDP, nadpisywanie zewnętrznych nagłówków IP/Ethernet, potok enkapsulacji/dekapsulacji Cloud Scale ASIC, precyzyjne obliczenia MTU, analiza przepływów L2/L3/BUM, syntetyczne zrzuty Wireshark, czarne dziury DF/PMTUD oraz diagnostyka NX-OS.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-dp-vxlan-header-vni
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-vxlan-header-vni',
    {
      title: 'Анатомія заголовка RFC 7348 VXLAN: 8-байтна структура, біт I (0x08), 24-бітний VNI та GPO/GPE',
      designBrief:
        'Опануйте точну 64-бітну (8-байтну) структуру заголовка RFC 7348 VXLAN, семантику прапорців на рівні бітів, масштабування 24-бітного VNI, вимоги до зарезервованих бітів і відмінності розширень VXLAN-GPO/GPE від стандартної інкапсуляції MAC-in-UDP.',
      overview:
        'Virtual eXtensible Local Area Network (**VXLAN**, RFC 7348) інкапсулює повні кадри Ethernet Layer 2 усередину пакетів Layer 3 UDP/IP за допомогою **8-байтного (64-бітного) заголовка** одразу після 8-байтного UDP. На відміну від 12-бітних тегів 802.1Q VLAN (4094 ідентифікатори), VXLAN кодує **24-бітний VXLAN Network Identifier (VNI)**, здатний ізолювати до 16 777 216 логічних сегментів поверх спільного IP underlay. Кожен біт цього заголовка має суворі правила апаратної перевірки на Cisco Nexus 9000 Cloud Scale ASIC.',
      keyConcepts: [
        {
          term: '8-байтна (64-бітна) структура RFC 7348',
          detail: 'Слово 0 (байти 0–3): **Flags (8 біт)** `[R|R|R|R|I|R|R|R]` та **Reserved (24 біти)** у нулях. Слово 1 (байти 4–7): **24-бітний VNI** та **Reserved (8 біт)** у нулях. Стандартний VXLAN не має поля Next Protocol, оскільки внутрішнім корисним навантаженням завжди є кадр Ethernet.'
        },
        {
          term: 'Прапорець I-Flag (біт 3 = 0x08 / слово 0x08000000)',
          detail: 'У мережевій нумерації бітів (`0` = MSB, `7` = LSB байта 0) біт 3 (`0000 1000` = `0x08`) є прапорцем **I (VNI Valid)**. RFC 7348 вимагає `I = 1` для валідного VNI; усі сім бітів `R` та обидва резервні поля мають бути `0` при передачі й ігноруватися при прийомі — проте ASIC відкидають пакети з `I = 0`.'
        },
        {
          term: '24-бітний масштаб VNI та семантика L2VNI проти L3VNI',
          detail: '24-бітне число охоплює діапазон `0`–`16 777 215`. У фабриках BGP EVPN формат заголовка VXLAN абсолютно ідентичний для трафіку Layer 2 (**L2VNI**, наприклад `10010`) і маршрутизованого трафіку Layer 3 (**L3VNI**, наприклад `50001`); приймальний VTEP розрізняє бриджинг і маршрутизацію виключно за локальною таблицею `VNI -> BD/VRF`.'
        },
        {
          term: 'Порівняння з розширеннями VXLAN-GPO та VXLAN-GPE',
          detail: 'Стандартний RFC 7348 не може переносити не-Ethernet протоколи чи теги політик у заголовку. **VXLAN-GPE** повторно використовує біти прапорців (`Ver`, `P`, `B`, `O`) та перетворює останній байт на поле **Next Protocol** (`0x01` IPv4, `0x02` IPv6, `0x03` Ethernet, `0x04` NSH). **VXLAN-GPO** (Cisco ACI) вмикає біт `G` (`0x80`) і кодує 16-бітний **SGT/Policy ID** у зарезервованій зоні — сумісність працює лише за підтримки обома сторонами.'
        }
      ],
      architectureDetails: [
        {
          title: 'Побайтова розкладка у дроті (RFC 7348 Section 5)',
          detail: 'Байт 0: `0x08` (`I=1`). Байти 1–3: `0x000000`. Байти 4–6: 24-бітний VNI у big-endian (наприклад, VNI `10010` = `0x00271A`). Байт 7: `0x00`. Отже, 8-байтний заголовок для VNI `10010` завжди виглядає як `08 00 00 00 00 27 1a 00`, одразу за яким іде Inner DMAC.'
        },
        {
          title: 'Суворість ASIC проти принципу Postel RFC',
          detail: 'RFC 7348 вимагає нулі в резервних бітах на передачі й ігнорування на прийомі. Проте апаратні ASIC і дисектори Wireshark перевіряють `I=1`; за `I=0` комутатор відкидає кадр (`VXLAN_INVALID_FLAG`), а нестандартні біти `GPO`/`GPE` на вході стандартного NX-OS VTEP можуть спричинити відмови парсера.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте гіпервізори чи вузли ACI з VXLAN-GPE/GPO напряму зі стандартними NX-OS EVPN VTEP на одному VNI без перевірки прапорців. Зміна нумерації VNI в активному домені L2VNI/L3VNI миттєво створює blackholing до конвергенції всіх NVE-пірів і маршрутів EVPN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною привʼязок `vn-segment` або `member vni` на Nexus 9000 збережіть `checkpoint pre-vni-change`. Якщо інспекція пакетів виявить дропи через `I=0` чи незбіг VNI, поверніть профіль інкапсуляції або виконайте `rollback running-config checkpoint pre-vni-change`.'
        }
      ],
      cliTitles: [
        'Привʼязка сегментів L2VNI та L3VNI під NVE1 в NX-OS (Simulated evidence)',
        'Перевірка відображення VNI у VLAN/VRF у площині даних (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` показує VNI `10010` у стані `Up` (`L2`, BD `10`) і VNI `50001` у стані `Up` (`L3`, VRF `TENANT_PROD`), підтверджуючи програмування заголовків RFC 7348 `I=1` (`0x08`) із точними VNI `0x00271A` та `0x00C351`.',
      comparisonTable: {
        title: 'Стандартний RFC 7348 VXLAN проти VXLAN-GPE та VXLAN-GPO',
        headers: ['Поле заголовка / Можливість', 'RFC 7348 VXLAN', 'VXLAN-GPE (Draft)', 'VXLAN-GPO (Policy Ext.)'],
        rows: [
          ['Байт прапорців (Байт 0)', '0x08 (лише біт I = 1; біти R = 0)', 'Біти Ver, I, P (Next Proto), B, O', 'Біт G (0x80) + I (0x08) + політики'],
          ['Байти 1–3 (Зарезервовано)', '24 нульові біти (0x000000)', '16-біт резерву + 8-біт Next Protocol (Байт 7)', 'Кодує 16-бітний Source Policy / SGT ID'],
          ['Типи внутрішнього трафіку', 'Лише кадри Ethernet (неявно)', 'Ethernet, IPv4, IPv6, NSH, MPLS', 'Кадр Ethernet + метадані групи безпеки'],
          ['Сумісність з NX-OS EVPN', 'Апаратний стандарт за замовчуванням на Nexus 9000', 'Не використовується у стандартному NX-OS EVPN', 'Застосовується у Cisco ACI / спец. шлюзах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений VTEP нарощує лічильники пошкоджених пакетів VXLAN під час прийому від стороннього програмного VTEP',
          causes: [
            'Програмний VTEP передає кадри VXLAN-GPE (увімкнено біт `P`) або VXLAN-GPO (біт `G`) на інтерфейс NX-OS NVE, що очікує чистий RFC 7348.',
            'Кастомний код інкапсуляції eBPF/DPDK не виставив прапорець `I` (`0x08` залишився `0x00`), через що ASIC відкинув VNI.'
          ],
          resolution: [
            'Перехопіть кадри через `ethanalyzer` або SPAN і перевірте байт 0 заголовка VXLAN; переконайтеся, що там `0x08`.',
            'Вимкніть розширення GPE/GPO на програмному VTEP/гіпервізорі, щоб формувались сумісні заголовки RFC 7348 `0x08`.'
          ]
        },
        {
          symptom: 'Трафік хоста входить у Leaf 1 на VLAN 10, але тихо відкидається при декапсуляції на Leaf 2 попри валідні маршрути BGP EVPN',
          causes: [
            'Розбіжність `vn-segment` між Leaf 1 (`vlan 10 -> vn-segment 10010`) і Leaf 2 (`vlan 10 -> vn-segment 10020` або відсутній `member vni 10010`).',
            'VNI `10010` створено у `vlan 10`, але забуто додати в `interface nve1`.'
          ],
          resolution: [
            'Виконайте `show nve vni` і `show vlan vn-segment` на обох Leaf, щоб звірити ідентичність номерів VNI у сегменті L2.',
            'Переконайтеся, що `member vni 10010` налаштовано та перебуває у стані `Up` під `interface nve1` на обох VTEP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кодування 8-байтного заголовка RFC 7348 VXLAN та аудит VNI',
        objectives: [
          'Кодувати й декодувати 8-байтні заголовки VXLAN у hex для довільних L2VNI та L3VNI',
          'Перевіряти програмування VLAN-to-VNI та VRF-to-L3VNI в NX-OS'
        ],
        steps: [
          'Переведіть L2VNI `10010`, L2VNI `20480` і L3VNI `50001` у точні 8-байтні шістнадцяткові заголовки RFC 7348 (`08 00 00 00 <3B VNI> 00`).',
          'Поясніть, чому два Leaf у фабриці EVPN можуть використовувати різні локальні VLAN ID (`VLAN 10` на Leaf 1, `VLAN 110` на Leaf 2), доки обидва відображаються у `vn-segment 10010`.',
          'Перевірте через `show nve vni`, що обидва записи L2VNI та L3VNI показують стан `Up`.'
        ]
      },
      interviewQA: [
        {
          q: 'Який точний розмір заголовка VXLAN за RFC 7348 у байтах і який біт завжди має дорівнювати 1?',
          a: 'B1-B2: Заголовок VXLAN має довжину 8 байтів, а прапорець `I` завжди дорівнює 1, позначаючи дійсність VNI. Деталі Senior: RFC 7348 визначає 8-байтний (64-бітний) заголовок із 8-бітного поля Flags (`RRRRIRRR`, де біт 3 = `0x08` є прапорцем `I`), 24 резервних нульових бітів, 24-бітного VNI (`0`–`16 777 215`) та 8 кінцевих нульових бітів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чим 24-бітне поле VNI відрізняється від 12-бітного тега 802.1Q VLAN у мультитенантних дата-центрах?',
          a: 'B1-B2: Тег VLAN дозволяє лише 4094 ідентифікатори, тоді як 24-бітний VNI підтримує понад 16 мільйонів ізольованих сегментів. Деталі Senior: 802.1Q обмежений 12 бітами VID (`1`–`4094`), що впирається в межу масштабування та повʼязаність доменів STP. 24-бітний VNI відокремлює логічну ізоляцію тенантів від фізичних VLAN комутаторів, даючи ~16,7 млн сегментів поверх L3 Clos.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи може приймальний VTEP визначити лише з 8-байтного заголовка VXLAN, належить пакет до L2VNI чи до L3VNI?',
          a: 'B1-B2: Ні, формат заголовка VXLAN однаковий; приймальний комутатор звіряє VNI зі своєю таблицею, щоб зрозуміти, бриджити чи маршрутизувати. Деталі Senior: І L2VNI, і L3VNI мають ідентичний 8-байтний заголовок RFC 7348 (`0x08` + 24-бітний VNI). Апаратний VTEP шукає VNI у локальній таблиці: привʼязка до Bridge Domain (L2VNI) запускає L2-комутацію, а привʼязка до VRF (`associate-vrf`, L3VNI) разом із перевіркою RMAC запускає L3-маршрутизацію.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому VXLAN-GPE та VXLAN-GPO спричиняють збої сумісності зі стандартними VTEP Nexus 9000 EVPN?',
          a: 'B1-B2: Вони використовують зарезервовані біти заголовка для додаткових метаданих або типу протоколу, які стандартні VXLAN-комутатори не розуміють. Деталі Senior: RFC 7348 не має поля Next Protocol і вимагає нулів у зарезервованих бітах. VXLAN-GPE задіює біт `P` і байт 7 під Next Protocol, а VXLAN-GPO ставить `G=0x80` і кладе 16-бітний SGT у байти 1–3, що спричиняє дропи на ASIC, налаштованих на чистий RFC 7348.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Anatomia nagłówka RFC 7348 VXLAN: układ 8-bajtowy, bit I (0x08), 24-bitowy VNI i GPO/GPE',
      designBrief:
        'Opanuj dokładny 64-bitowy (8-bajtowy) układ nagłówka RFC 7348 VXLAN, bitową semantykę flag, skalę 24-bitowego VNI, higienę pól zarezerwowanych oraz różnice między rozszerzeniami VXLAN-GPO/GPE a standardową enkapsulacją MAC-in-UDP.',
      overview:
        'Virtual eXtensible Local Area Network (**VXLAN**, RFC 7348) kapsułkuje pełne ramki Ethernet Layer 2 wewnątrz pakietów Layer 3 UDP/IP za pomocą **8-bajtowego (64-bitowego) nagłówka** bezpośrednio po 8-bajtowym UDP. W przeciwieństwie do 12-bitowych tagów 802.1Q VLAN (4094 identyfikatory), VXLAN koduje **24-bitowy VXLAN Network Identifier (VNI)** zdolny izolować do 16 777 216 segmentów logicznych nad wspólnym underlayem IP. Każdy bit tego nagłówka podlega ścisłej walidacji sprzętowej na układach Cisco Nexus 9000 Cloud Scale ASIC.',
      keyConcepts: [
        {
          term: '8-bajtowa (64-bitowa) struktura RFC 7348',
          detail: 'Słowo 0 (bajty 0–3): **Flags (8 bitów)** `[R|R|R|R|I|R|R|R]` oraz wyzerowane **Reserved (24 bity)**. Słowo 1 (bajty 4–7): **24-bitowy VNI** oraz wyzerowane **Reserved (8 bitów)**. Standardowy VXLAN nie posiada pola Next Protocol, ponieważ ładunkiem wewnętrznym jest zawsze niejawnie ramka Ethernet.'
        },
        {
          term: 'Flaga I-Flag (bit 3 = 0x08 / słowo 0x08000000)',
          detail: 'W sieciowej numeracji bitów (`0` = MSB, `7` = LSB bajtu 0) bit 3 (`0000 1000` = `0x08`) to flaga **I (VNI Valid)**. RFC 7348 wymaga `I = 1` dla ważnego VNI; wszystkie siedem bitów `R` oraz oba pola zarezerwowane muszą mieć `0` przy nadawaniu i być ignorowane przy odbiorze — lecz układy ASIC odrzucają pakiety z `I = 0`.'
        },
        {
          term: 'Skala 24-bitowego VNI i semantyka L2VNI vs L3VNI',
          detail: 'Liczba 24-bitowa obejmuje zakres `0`–`16 777 215`. W fabrikach BGP EVPN format nagłówka VXLAN jest identyczny dla ruchu Layer 2 (**L2VNI**, np. `10010`) i routowanego ruchu Layer 3 (**L3VNI**, np. `50001`); odbierający VTEP odróżnia mostkowanie od routingu wyłącznie na podstawie lokalnej tablicy `VNI -> BD/VRF`.'
        },
        {
          term: 'Porównanie z rozszerzeniami VXLAN-GPO oraz VXLAN-GPE',
          detail: 'Standardowy RFC 7348 nie przenosi ładunków innych niż Ethernet ani tagów polityk w nagłówku. **VXLAN-GPE** wykorzystuje zarezerwowane bity flag (`Ver`, `P`, `B`, `O`) oraz ostatni bajt jako pole **Next Protocol** (`0x01` IPv4, `0x02` IPv6, `0x03` Ethernet, `0x04` NSH). **VXLAN-GPO** (Cisco ACI) ustawia bit `G` (`0x80`) i koduje 16-bitowy **SGT/Policy ID** — działa tylko przy wsparciu obu końców.'
        }
      ],
      architectureDetails: [
        {
          title: 'Układ bajt po bajcie w przewodzie (RFC 7348 Section 5)',
          detail: 'Bajt 0: `0x08` (`I=1`). Bajty 1–3: `0x000000`. Bajty 4–6: 24-bitowy VNI w kolejności big-endian (np. VNI `10010` = `0x00271A`). Bajt 7: `0x00`. W efekcie 8-bajtowy nagłówek dla VNI `10010` ma postać `08 00 00 00 00 27 1a 00`, a bezpośrednio po nim zaczyna się Inner DMAC.'
        },
        {
          title: 'Rygor ASIC vs zasada Postela w RFC',
          detail: 'RFC 7348 nakazuje zera w bitach zarezerwowanych przy nadawaniu i ich ignorowanie przy odbiorze. Jednak układy ASIC i analizatory Wireshark sprawdzają najpierw `I=1`; dla `I=0` sprzęt odrzuca ramkę (`VXLAN_INVALID_FLAG`), a niestandardowe bity `GPO`/`GPE` wysłane do standardowego NX-OS VTEP mogą wywołać błędy parsera.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie łącz hiperwizorów lub węzłów ACI wysyłających VXLAN-GPE/GPO bezpośrednio ze standardowymi VTEP NX-OS EVPN na tym samym VNI bez weryfikacji zgodności flag. Zmiana numeracji VNI w aktywnej domenie L2VNI/L3VNI powoduje natychmiastowy blackholing ruchu do czasu pełnej zbieżności NVE i tras EVPN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją mapowań `vn-segment` lub `member vni` na Nexus 9000 wykonaj `checkpoint pre-vni-change`. Jeśli inspekcja pakietów wykaże odrzucenia z powodu `I=0` lub niezgodności VNI, przywróć poprzedni profil enkapsulacji albo wykonaj `rollback running-config checkpoint pre-vni-change`.'
        }
      ],
      cliTitles: [
        'Powiązanie segmentów L2VNI oraz L3VNI pod NVE1 w NX-OS (Simulated evidence)',
        'Weryfikacja mapowania VNI na VLAN/VRF w płaszczyźnie danych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` pokazuje VNI `10010` w stanie `Up` (`L2`, BD `10`) oraz VNI `50001` w stanie `Up` (`L3`, VRF `TENANT_PROD`), potwierdzając programowanie nagłówków RFC 7348 `I=1` (`0x08`) z dokładnymi VNI `0x00271A` i `0x00C351`.',
      comparisonTable: {
        title: 'Standardowy RFC 7348 VXLAN vs VXLAN-GPE vs VXLAN-GPO',
        headers: ['Pole nagłówka / Cecha', 'RFC 7348 VXLAN', 'VXLAN-GPE (Draft)', 'VXLAN-GPO (Policy Ext.)'],
        rows: [
          ['Bajt flag (Bajt 0)', '0x08 (tylko bit I = 1; bity R = 0)', 'Bity Ver, I, P (Next Proto), B, O', 'Bit G (0x80) + I (0x08) + polityki'],
          ['Bajty 1–3 (Zarezerwowane)', '24 wyzerowane bity (0x000000)', '16 bitów rezerwy + 8-bit Next Protocol (Bajt 7)', 'Koduje 16-bitowy Source Policy / SGT ID'],
          ['Typy ładunku wewnętrznego', 'Tylko ramka Ethernet (niejawnie)', 'Ethernet, IPv4, IPv6, NSH, MPLS', 'Ramka Ethernet + metadane grup bezpieczeństwa'],
          ['Zgodność z NX-OS EVPN', 'Domyślny standard sprzętowy na Nexus 9000', 'Nie używany w standardowym NX-OS EVPN', 'Stosowany w Cisco ACI / specjalnych brzegach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny VTEP zlicza odrzucone uszkodzone pakiety VXLAN odbierane od zewnętrznego programowego VTEP',
          causes: [
            'Programowy VTEP wysyła ramki VXLAN-GPE (ustawiony bit `P`) lub VXLAN-GPO (bit `G`) do interfejsu NX-OS NVE oczekującego czystego RFC 7348.',
            'Własny kod enkapsulacji eBPF/DPDK pominął flagę `I` (`0x08` pozostało jako `0x00`), przez co ASIC odrzucił VNI.'
          ],
          resolution: [
            'Przechwyć ramki za pomocą `ethanalyzer` lub SPAN i sprawdź bajt 0 nagłówka VXLAN; potwierdź wartość `0x08`.',
            'Wyłącz rozszerzenia GPE/GPO na programowym VTEP/hiperwizorze, aby emitował zgodne nagłówki RFC 7348 `0x08`.'
          ]
        },
        {
          symptom: 'Ruch hosta wchodzi na Leaf 1 w VLAN 10, lecz jest po cichu odrzucany przy dekapsulacji na Leaf 2 mimo poprawnych tras BGP EVPN',
          causes: [
            'Niezgodność `vn-segment` między Leaf 1 (`vlan 10 -> vn-segment 10010`) a Leaf 2 (`vlan 10 -> vn-segment 10020` lub brak `member vni 10010`).',
            'VNI `10010` zdefiniowano w `vlan 10`, lecz pominięto w konfiguracji `interface nve1`.'
          ],
          resolution: [
            'Uruchom `show nve vni` oraz `show vlan vn-segment` na obu Leafach, aby zweryfikować identyczność numerów VNI w segmencie L2.',
            'Upewnij się, że `member vni 10010` jest skonfigurowane i w stanie `Up` pod `interface nve1` na obu VTEP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kodowanie 8-bajtowego nagłówka RFC 7348 VXLAN i audyt VNI',
        objectives: [
          'Kodować i dekodować 8-bajtowe nagłówki VXLAN w formacie hex dla dowolnych L2VNI i L3VNI',
          'Weryfikować programowanie VLAN-to-VNI oraz VRF-to-L3VNI w NX-OS'
        ],
        steps: [
          'Przelicz L2VNI `10010`, L2VNI `20480` i L3VNI `50001` na dokładne 8-bajtowe szesnastkowe nagłówki RFC 7348 (`08 00 00 00 <3B VNI> 00`).',
          'Wyjaśnij, dlaczego dwa Leafy w fabryce EVPN mogą używać różnych lokalnych VLAN ID (`VLAN 10` na Leaf 1, `VLAN 110` na Leaf 2), dopóki oba mapują się na `vn-segment 10010`.',
          'Potwierdź przez `show nve vni`, że wpisy L2VNI i L3VNI raportują status `Up`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki jest dokładny rozmiar nagłówka VXLAN według RFC 7348 w bajtach i który bit musi zawsze wynosić 1?',
          a: 'B1-B2: Nagłówek VXLAN ma 8 bajtów, a bit flagi `I` musi mieć wartość 1, aby oznaczyć poprawny VNI. Szczegóły Senior: RFC 7348 definiuje 8-bajtowy (64-bitowy) nagłówek złożony z 8-bitowego pola Flags (`RRRRIRRR`, gdzie bit 3 = `0x08` to flaga `I`), 24 wyzerowanych bitów rezerwy, 24-bitowego VNI (`0`–`16 777 215`) i 8 końcowych zerowych bitów.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czym 24-bitowe pole VNI różni się od 12-bitowego tagu 802.1Q VLAN w centrach danych multi-tenant?',
          a: 'B1-B2: Tag VLAN daje tylko 4094 identyfikatory, podczas gdy 24-bitowy VNI obsługuje ponad 16 milionów izolowanych segmentów. Szczegóły Senior: 802.1Q ma 12-bitowy VID (`1`–`4094`), co ogranicza skalę najemców i wiąże domeny STP. 24-bitowy VNI oddziela logiczną identyfikację najemcy od lokalnych VLAN-ów przełączników, dając ok. 16,7 mln segmentów nad L3 Clos.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy odbierający VTEP potrafi rozpoznać z samego 8-bajtowego nagłówka VXLAN, czy pakiet należy do L2VNI czy L3VNI?',
          a: 'B1-B2: Nie, format nagłówka VXLAN jest identyczny; przełącznik sprawdza własną tablicę VNI, aby zdecydować o mostkowaniu lub routingu. Szczegóły Senior: Zarówno L2VNI, jak i L3VNI przenoszą dokładnie taki sam 8-bajtowy nagłówek RFC 7348 (`0x08` + 24-bitowy VNI). Układ ASIC wyszukuje VNI w swojej tablicy: mapowanie na Bridge Domain (L2VNI) uruchamia mostkowanie L2, a mapowanie na VRF (`associate-vrf`, L3VNI) wraz ze sprawdzeniem RMAC uruchamia routing IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego rozszerzenia VXLAN-GPE i VXLAN-GPO powodują problemy ze zgodnością ze standardowymi VTEP Nexus 9000 EVPN?',
          a: 'B1-B2: Wykorzystują one zarezerwowane bity nagłówka na dodatkowe metadane lub ID protokołu, których standardowe przełączniki VXLAN nie rozumieją. Szczegóły Senior: RFC 7348 nie ma pola Next Protocol i wymaga zer we wszystkich bitach zarezerwowanych. VXLAN-GPE używa bitu `P` oraz bajtu 7 jako Next Protocol, a VXLAN-GPO ustawia `G=0x80` i umieszcza 16-bitowy tag SGT w bajtach 1–3, co powoduje odrzucenia w układach ASIC oczekujących czystego RFC 7348.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-dp-inner-frame-vlan
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-inner-frame-vlan',
    {
      title: 'Анатомія внутрішнього кадру Ethernet та чому вхідні VTEP за замовчуванням знімають теги 802.1Q VLAN',
      designBrief:
        'Розгляньте кожне поле інкапсульованого внутрішнього кадру Ethernet (DMAC, SMAC, EtherType, корисне навантаження, зняття FCS) і зрозумійте, чому тег 802.1Q видаляється на вході за замовчуванням — та коли режим `dot1q-tunnel` / Q-in-VNI його зберігає.',
      overview:
        'Усередині заголовка VXLAN міститься **внутрішній кадр Ethernet (Inner Ethernet Frame)** тенанта: Inner DMAC (6B), Inner SMAC (6B), Inner EtherType (2B, напр. `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP) і внутрішнє навантаження. Критично важливо, що за замовчуванням перед інкапсуляцією видаляються і **внутрішній 4-байтний FCS**, і **вхідний 4-байтний тег 802.1Q** — тобто сам VNI замінює VLAN-тег у межах фабрики.',
      keyConcepts: [
        {
          term: 'Стандартне зняття тега 802.1Q на вхідному VTEP',
          detail: 'Коли access- або trunk-порт отримує кадр у `VLAN 10`, вхідний Leaf Nexus класифікує кадр у Bridge Domain `10` (`vn-segment 10010`) і **видаляє 4-байтний заголовок 802.1Q** перед інкапсуляцією VXLAN. Чому? Тому що VLAN ID мають **локальну значущість** на кожному Leaf (`VLAN 10` на Leaf 1 може переходити у `VLAN 110` на Leaf 2 за спільного `VNI 10010`), а видалення економить 4 байти на пакет.'
        },
        {
          term: 'Повторне тегування на вихідному VTEP і попортова трансляція VLAN',
          detail: 'Коли віддалений VTEP декапсулює VNI `10010`, він відображає `VNI 10010 -> локальний BD` і надсилає нетегований внутрішній кадр на вихідні порти. Якщо вихідний порт є 802.1Q trunk (крім native VLAN), вихідний ASIC **вставляє новий 4-байтний тег 802.1Q** під локальний VLAN порту; на access-порті кадр виходить без тега.'
        },
        {
          term: 'Видалення внутрішнього FCS та регенерація зовнішнього FCS',
          detail: 'Вхідний PHY перевіряє оригінальну 4-байтну контрольну суму CRC32 FCS серверного кадру та знімає її. Внутрішній кадр усередині VXLAN **не містить внутрішнього FCS**; лише зовнішній кадр Ethernet на кожному фізичному хопі має обчислений 4-байтний FCS, а після декапсуляції вихідний PHY рахує новий FCS.'
        },
        {
          term: 'Виняток: Q-in-VNI / тунелювання 802.1Q (`dot1q-tunnel`)',
          detail: 'Коли оператор або мультитенантна фабрика повинні прозоро передавати клієнтські теги C-VLAN крізь фабрику (`switchport mode dot1q-tunnel`), вхідний VTEP зберігає клієнтський 4-байтний тег 802.1Q усередині VXLAN, привʼязуючи зовнішній S-VLAN до VNI. Це додає **+4 байти** до інкапсульованого кадру (`54B` оверхеду IPv4 замість `50B`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Відокремлення локальних VLAN від глобальних VNI',
          detail: 'Зняття тега 802.1Q на вході перетворює VLAN ID на суто локальний ідентифікатор інтерфейсу доступу (або попортової трансляції `switchport vlan mapping`), дозволяючи стійкам із конфліктними номерами VLAN працювати в єдиному EVPN L2VNI `10020` без переадресації серверів.'
        },
        {
          title: 'ARP, широкомовні та не-IP внутрішні EtherType',
          detail: 'Оскільки VXLAN інкапсулює кадри Ethernet Layer 2, а не лише IP-пакети, він прозоро переносить ARP (`0x0806`), IPv6 Neighbor Discovery (`0x86DD`), а також спеціалізовані протоколи L2 усередині внутрішнього навантаження.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Увімкнення `dot1q-tunnel` (Q-in-VNI) без збільшення MTU доступу та underlay щонайменше на +4 байти спричиняє тихі дропи 1500B клієнтських кадрів (`1554B` IPv4). Також не пропускайте клієнтські STP BPDU через Q-in-VNI без L2PT або фільтрації BPDU.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Фіксуйте конфігурацію перед зміною `vlan mapping` або `dot1q-tunnel` командою `checkpoint pre-dot1q-change`. При збоях MTU або навчання MAC приберіть `switchport mode dot1q-tunnel` чи виконайте `rollback running-config checkpoint pre-dot1q-change`.'
        }
      ],
      cliTitles: [
        'Стандартна модель VLAN-to-VNI проти попортової трансляції VLAN (Simulated evidence)',
        'Q-in-VNI (802.1Q Tunnel) зі збереженням внутрішнього тега клієнта (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на стандартних транках (`Ethernet1/10`) `show vlan id 10` підтверджує зняття вхідного тега 802.1Q при інкапсуляції у VNI `10010` та повторне тегування у `110` на виході; на `Ethernet1/12` `show interface Ethernet1/12 switchport` показує `Operational Mode: tunnel`, зберігаючи внутрішні C-VLAN у VNI `10999`.',
      comparisonTable: {
        title: 'Стандартний бриджинг VXLAN проти Q-in-VNI (тунелювання 802.1Q)',
        headers: ['Параметр', 'Стандартний VLAN-to-VNI (За замовч.)', 'Q-in-VNI (`dot1q-tunnel`)'],
        rows: [
          ['Внутрішній тег 802.1Q у дроті', 'Знімається на вхідному VTEP (14B Inner Eth)', 'Зберігається всередині VXLAN (18B Inner Eth)'],
          ['Внутрішній FCS у дроті', 'Знімається на вході; генерується на виході', 'Знімається на вході; генерується на виході'],
          ['Оверхед IPv4 (над 1500B IP)', '50 байтів (1550B Underlay IP MTU)', '54 байти (1554B Underlay IP MTU)'],
          ['Ізоляція MAC між VLAN', '1 VNI на кожен VLAN (S-VLAN)', 'Усі C-VLAN ділять 1 транспортний VNI'],
          ['Типовий сценарій', 'Корпоративна фабрика Spine-Leaf VXLAN EVPN', 'Операторський / мультитенантний L2VPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Теговані серверні кадри через Q-in-VNI пропускають малі пінги (`1400B`), але зависають на повних `1500B` HTTP/TLS передачах',
          causes: [
            'Збережений внутрішній тег 802.1Q збільшив інкапсульований пакет на +4B (`1554B` зовнішній IP / `1568B` L2), перевищивши `1550B` underlay або `1500B` MTU порту доступу.',
            'Порт доступу в режимі `dot1q-tunnel` залишився зі стандартним `mtu 1500` замість `mtu 9216`, відкидаючи `1518B` кадри.'
          ],
          resolution: [
            'Перевірте MTU портів доступу й аплінків underlay (`show interface`) та встановіть `mtu 9216` наскрізно.',
            'Перевірте `ping <dst> df-bit packet-size 1472` крізь тунель Q-in-VNI для підтвердження проходження повних 1500B без фрагментації.'
          ]
        },
        {
          symptom: 'Хости на двох Nexus Leaf у спільному VNI `10010` не бачать один одного після налаштування `switchport vlan mapping`',
          causes: [
            'У `switchport trunk allowed vlan` вказано зовнішній клієнтський VLAN (`110`) замість внутрішнього трансляційного VLAN (`10`) або навпаки.',
            'Розбіжність native VLAN на серверному транку спрямовує нетегований трафік у хибний VLAN.'
          ],
          resolution: [
            'Перевірте `show interface Ethernet1/10 vlan mapping` і переконайтеся, що `switchport trunk allowed vlan` містить внутрішній BD VLAN (`10`).',
            'Звірте `show mac address-table vlan 10` на обох Leaf для підтвердження навчання MAC на очікуваному порту та NVE-пірі.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розбір внутрішнього кадру — зняття VLAN проти Q-in-VNI',
        objectives: [
          'Простежити зміщення байтів внутрішнього кадру Ethernet зі зняттям і збереженням тега 802.1Q',
          'Перевірити локальну трансляцію VLAN-to-VNI без переадресації серверів'
        ],
        steps: [
          'Намалюйте байти внутрішнього заголовка Ethernet для `1500B` IPv4-пакета, що надійшов у `VLAN 10` (`vn-segment 10010`), і покажіть, чому тег `0x8100 0x000A` зникає в тунелі VXLAN.',
          'Повторіть схему для `switchport mode dot1q-tunnel` із C-VLAN `250` всередині VNI `10999` і порахуйте зсув Inner EtherType (`0x0800`).',
          'Перевірте через `show mac address-table` і `show system internal l2fm l2dbg macdb`, що MAC-таблиця відстежує внутрішній BD/VLAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому вхідний Nexus VTEP знімає тег 802.1Q VLAN із вхідного кадру перед інкапсуляцією VXLAN?',
          a: 'B1-B2: Тому що VNI вже ідентифікує сегмент Layer 2 по всій фабриці, і локальний тег VLAN стає зайвим. Деталі Senior: У стандартному VXLAN 802.1Q VLAN є лише локальним ідентифікатором інтерфейсу доступу. Видалення 4-байтного тега економить пропускну здатність, дозволяє різним Leaf привʼязувати різні локальні VLAN до одного VNI та залишає внутрішній заголовок 14-байтним.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається з оригінальною 4-байтною контрольною сумою FCS під час інкапсуляції та декапсуляції VXLAN?',
          a: 'B1-B2: Вхідний комутатор перевіряє та видаляє внутрішній FCS, а вихідний генерує новий FCS перед відправкою кадру хосту. Деталі Senior: Передача внутрішнього FCS через тунель витрачає 4 байти дарма, адже зовнішній кадр Ethernet на кожному хопі має власний CRC32 FCS. Вхідний PHY знімає внутрішній FCS після перевірки, а вихідний PHY обчислює новий після декапсуляції.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У якому сценарії тег 802.1Q зберігається всередині інкапсульованого кадру VXLAN і який побічний ефект це має для даних?',
          a: 'B1-B2: При використанні Q-in-VNI (`dot1q-tunnel`) для прозорого транспорту клієнтських VLAN через фабрику, що додає 4 байти до кожного пакета. Деталі Senior: Операторські межі або L2VPN із `switchport mode dot1q-tunnel` залишають клієнтський C-VLAN усередині корисного навантаження VXLAN, привʼязуючи S-VLAN до VNI. Внутрішній заголовок Ethernet зростає з 14B до 18B, вимагаючи +4B MTU на портах доступу й у underlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Як дві серверні стійки з конфліктними локальними VLAN (`VLAN 50` і `VLAN 150`) можуть працювати в одному L2-сегменті через VXLAN без переналаштування серверів?',
          a: 'B1-B2: Привʼязавши локальний або попортово трансльований VLAN кожної стійки до однакового VNI на комутаторах Nexus. Деталі Senior: Оскільки VXLAN знімає вхідний тег 802.1Q, Leaf у стійці A привʼязує `VLAN 50` (або `vlan mapping 50 150`) до `vn-segment 10050`, а Leaf у стійці B — `VLAN 150` до `vn-segment 10050`. Тунель переносить лише `VNI 10050`, а кожен вихідний Leaf тегує кадр згідно зі своїм локальним транком.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Anatomia ramki wewnętrznej Ethernet i dlaczego wejściowe VTEP domyślnie usuwają tagi 802.1Q VLAN',
      designBrief:
        'Przeanalizuj każde pole enkapsulowanej ramki wewnętrznej Ethernet (DMAC, SMAC, EtherType, ładunek, usunięcie FCS) oraz wyjaśnij, dlaczego tag 802.1Q jest domyślnie usuwany na wejściu — i kiedy `dot1q-tunnel` / Q-in-VNI go zachowuje.',
      overview:
        'Wewnątrz nagłówka VXLAN znajduje się **wewnętrzna ramka Ethernet (Inner Ethernet Frame)** najemcy: Inner DMAC (6B), Inner SMAC (6B), Inner EtherType (2B, np. `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP) oraz ładunek wewnętrzny. Kluczowe jest to, że przed enkapsulacją domyślnie usuwane są zarówno **wewnętrzny 4-bajtowy FCS**, jak i **wejściowy 4-bajtowy tag 802.1Q** — to VNI przejmuje identyfikację segmentu w obrębie fabryki.',
      keyConcepts: [
        {
          term: 'Domyślne usuwanie tagu 802.1Q na wejściowym VTEP',
          detail: 'Gdy port access lub trunk odbiera ramkę w `VLAN 10`, wejściowy Leaf Nexus klasyfikuje ją do Bridge Domain `10` (`vn-segment 10010`) i **usuwa 4-bajtowy nagłówek 802.1Q** przed enkapsulacją VXLAN. Dlaczego? Ponieważ VLAN ID mają znaczenie **lokalne** dla konkretnego przełącznika Leaf (`VLAN 10` na Leaf 1 może przejść w `VLAN 110` na Leaf 2 przy wspólnym `VNI 10010`), a usunięcie tagu oszczędza 4 bajty na pakiet.'
        },
        {
          term: 'Ponowne tagowanie na wyjściowym VTEP i translacja VLAN per port',
          detail: 'Gdy zdalny VTEP dekapsuluje VNI `10010`, mapuje `VNI 10010 -> lokalna BD` i kieruje nietagowaną ramkę wewnętrzną ku portom wyjściowym. Jeśli port wyjściowy jest trunkiem 802.1Q (poza native VLAN), wyjściowy ASIC **wstawia świeży 4-bajtowy tag 802.1Q** właściwy dla lokalnego VLAN portu; na porcie access wysyła ramkę bez tagu.'
        },
        {
          term: 'Usuwanie wewnętrznego FCS i regeneracja zewnętrznego FCS',
          detail: 'Wejściowy układ PHY sprawdza oryginalną 4-bajtową sumę kontrolną CRC32 FCS ramki serwera i ją usuwa. Ramka wewnętrzna w VXLAN **nie ma wewnętrznego FCS**; wyłącznie ramka zewnętrzna Ethernet na każdym skoku fizycznym niesie własny 4-bajtowy FCS, a po dekapsulacji wyjściowy PHY oblicza nowy FCS.'
        },
        {
          term: 'Wyjątek: Q-in-VNI / tunelowanie 802.1Q (`dot1q-tunnel`)',
          detail: 'Gdy operator lub środowisko multi-tenant musi przenosić tagi C-VLAN klientów przez całą fabrykę (`switchport mode dot1q-tunnel`), wejściowy VTEP zachowuje 4-bajtowy tag 802.1Q klienta wewnątrz VXLAN, wiążąc zewnętrzny S-VLAN z VNI. Zwiększa to rozmiar pakietu o **+4 bajty** (`54B` narzutu IPv4 zamiast `50B`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Oddzielenie lokalnych VLAN-ów od globalnych VNI',
          detail: 'Usunięcie tagu 802.1Q na wejściu czyni VLAN ID wyłącznie lokalnym identyfikatorem obwodu dostępowego (lub translacji `switchport vlan mapping`), pozwalając szafom z kolidującymi numerami VLAN dzielić wspólny EVPN L2VNI `10020` bez renumeracji hostów.'
        },
        {
          title: 'ARP, ruch rozgłoszeniowy i nie-IP wewnętrzne EtherType',
          detail: 'Ponieważ VXLAN kapsułkuje ramki Ethernet Layer 2, a nie tylko pakiety IP, przenosi w sposób przezroczysty ARP (`0x0806`), IPv6 Neighbor Discovery (`0x86DD`) oraz starsze protokoły nie-IP wewnątrz ładunku.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Włączenie `dot1q-tunnel` (Q-in-VNI) bez podniesienia MTU portów dostępu i underlay co najmniej o +4 bajty powoduje ciche odrzucanie pełnych ramek 1500B klienta (`1554B` IPv4). Nigdy też nie przepuszczaj ramek STP BPDU przez tunel Q-in-VNI bez jawnego L2PT lub filtrowania BPDU.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zabezpiecz konfigurację przed zmianą `vlan mapping` lub `dot1q-tunnel` poleceniem `checkpoint pre-dot1q-change`. W razie problemów z MTU lub uczeniem MAC usuń `switchport mode dot1q-tunnel` albo przywróć stan przez `rollback running-config checkpoint pre-dot1q-change`.'
        }
      ],
      cliTitles: [
        'Standardowe mapowanie VLAN-to-VNI vs translacja VLAN per port (Simulated evidence)',
        'Q-in-VNI (802.1Q Tunnel) zachowujący wewnętrzny tag klienta (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na standardowych trunkach (`Ethernet1/10`) `show vlan id 10` potwierdza usunięcie wejściowego tagu 802.1Q przy enkapsulacji w VNI `10010` oraz ponowne tagowanie na `110` na wyjściu; na `Ethernet1/12` `show interface Ethernet1/12 switchport` raportuje `Operational Mode: tunnel`, zachowując wewnętrzne C-VLAN wewnątrz VNI `10999`.',
      comparisonTable: {
        title: 'Standardowe mostkowanie VXLAN vs Q-in-VNI (tunelowanie 802.1Q)',
        headers: ['Atrybut', 'Standardowe VLAN-to-VNI (Domyślne)', 'Q-in-VNI (`dot1q-tunnel`)'],
        rows: [
          ['Wewnętrzny tag 802.1Q w sieci', 'Usuwany na wejściowym VTEP (14B Inner Eth)', 'Zachowany wewnątrz VXLAN (18B Inner Eth)'],
          ['Wewnętrzny FCS w sieci', 'Usuwany na wejściu; generowany na wyjściu', 'Usuwany na wejściu; generowany na wyjściu'],
          ['Narzut IPv4 (ponad 1500B IP)', '50 bajtów (1550B Underlay IP MTU)', '54 bajty (1554B Underlay IP MTU)'],
          ['Izolacja MAC per VLAN', '1 VNI na jeden VLAN (S-VLAN)', 'Wszystkie C-VLAN dzielą 1 transportowy VNI'],
          ['Typowe zastosowanie', 'Korporacyjne Spine-Leaf VXLAN EVPN', 'Operatorski / multi-tenant transport L2VPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Tagowane ramki serwerowe przez Q-in-VNI przepuszczają małe pingi (`1400B`), lecz zrywają pełne transfery `1500B` HTTP/TLS',
          causes: [
            'Zachowany wewnętrzny tag 802.1Q powiększył ramkę o +4B (`1554B` zewnętrzny IP / `1568B` L2), przekraczając niedostosowane `1550B` underlay lub `1500B` MTU portu dostępowego.',
            'Interfejs dostępowy w trybie `dot1q-tunnel` nadal ma domyślne `mtu 1500` zamiast `mtu 9216`, odrzucając ramki `1518B`.'
          ],
          resolution: [
            'Zweryfikuj MTU interfejsu oraz łączy underlay (`show interface`) i wymuś `mtu 9216` na całej ścieżce.',
            'Przetestuj obwód poleceniem `ping <dst> df-bit packet-size 1472`, aby potwierdzić bezfragmentacyjne przenoszenie 1500B.'
          ]
        },
        {
          symptom: 'Hosty na dwóch przełącznikach Nexus Leaf w tym samym VNI `10010` nie komunikują się po włączeniu `switchport vlan mapping`',
          causes: [
            'W `switchport trunk allowed vlan` podano zewnętrzny VLAN klienta (`110`) zamiast wewnętrznego przetłumaczonego VLAN (`10`) lub odwrotnie.',
            'Niezgodność native VLAN na trunku serwerowym kieruje nietagowany ruch do niewłaściwego VLAN.'
          ],
          resolution: [
            'Sprawdź `show interface Ethernet1/10 vlan mapping` i potwierdź, że `switchport trunk allowed vlan` zezwala na wewnętrzny BD VLAN (`10`).',
            'Zweryfikuj `show mac address-table vlan 10` na obu Leafach, sprawdzając uczenie MAC na lokalnym porcie i zdalnym NVE.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekonstrukcja ramki wewnętrznej — usuwanie VLAN vs Q-in-VNI',
        objectives: [
          'Prześledzić przesunięcia bajtów ramki wewnętrznej Ethernet z usunięciem i zachowaniem tagu 802.1Q',
          'Zweryfikować lokalną translację VLAN-to-VNI bez renumeracji hostów'
        ],
        steps: [
          'Rozrysuj bajty wewnętrznego nagłówka Ethernet dla pakietu `1500B` IPv4 wchodzącego w `VLAN 10` (`vn-segment 10010`) i pokaż, dlaczego tag `0x8100 0x000A` znika w tunelu VXLAN.',
          'Powtórz diagram dla `switchport mode dot1q-tunnel` przenoszącego C-VLAN `250` w VNI `10999` i oblicz przesunięcie Inner EtherType (`0x0800`).',
          'Zweryfikuj przez `show mac address-table` oraz `show system internal l2fm l2dbg macdb`, że uczenie MAC śledzi wewnętrzny BD/VLAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego wejściowy Nexus VTEP usuwa tag 802.1Q VLAN z przychodzącej ramki przed enkapsulacją VXLAN?',
          a: 'B1-B2: Ponieważ VNI już jednoznacznie identyfikuje segment Layer 2 w całej fabryce, więc lokalny tag VLAN jest zbędny. Szczegóły Senior: W standardowym VXLAN tag 802.1Q ma znaczenie wyłącznie lokalne na porcie dostępowym. Usunięcie 4-bajtowego tagu oszczędza pasmo, pozwala różnym Leafom mapować różne lokalne numery VLAN na ten sam globalny VNI i utrzymuje 14-bajtowy nagłówek wewnętrzny.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się z oryginalnym 4-bajtowym polem FCS podczas enkapsulacji i dekapsulacji VXLAN?',
          a: 'B1-B2: Przełącznik wejściowy sprawdza i usuwa wewnętrzny FCS, a wyjściowy generuje zupełnie nowy FCS przy wysyłaniu ramki do hosta. Szczegóły Senior: Przenoszenie wewnętrznego FCS przez tunel marnuje 4 bajty, ponieważ zewnętrzna ramka Ethernet na każdym skoku ma własny CRC32 FCS. Wejściowy PHY usuwa wewnętrzny FCS po walidacji, a wyjściowy PHY przelicza nowy po dekapsulacji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jakim scenariuszu tag 802.1Q pozostaje wewnątrz kapsułkowanej ramki VXLAN i jaki skutek uboczny wywołuje w warstwie danych?',
          a: 'B1-B2: Gdy stosuje się Q-in-VNI (`dot1q-tunnel`) do przezroczystego przenoszenia VLAN-ów klienta przez fabrykę, co dodaje 4 bajty do każdego pakietu. Szczegóły Senior: Brzegi operatorskie lub multi-tenant L2VPN z `switchport mode dot1q-tunnel` zachowują C-VLAN klienta wewnątrz ładunku VXLAN i mapują S-VLAN na VNI. Nagłówek wewnętrzny rośnie z 14B do 18B, wymagając +4B MTU na portach dostępu i w underlayu.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób dwie szafy z kolidującymi lokalnymi VLAN-ami (`VLAN 50` i `VLAN 150`) mogą współdzielić jeden segment L2 nad VXLAN bez renumeracji serwerów?',
          a: 'B1-B2: Poprzez zmapowanie lokalnego lub przetłumaczonego per port VLAN-u każdej szafy na ten sam VNI na przełącznikach Nexus. Szczegóły Senior: Ponieważ VXLAN usuwa wejściowy tag 802.1Q, Leaf w szafie A mapuje `VLAN 50` (lub `vlan mapping 50 150`) na `vn-segment 10050`, a Leaf w szafie B — `VLAN 150` na `vn-segment 10050`. Płaszczyzna danych przenosi wyłącznie `VNI 10050`, a każdy Leaf wyjściowy taguje ramki zgodnie z własnym portem trunk.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-dp-udp-entropy-port
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-udp-entropy-port',
    {
      title: 'Зовнішній заголовок UDP: порт 4789 проти застарілих портів та ентропія ECMP за 5-tuple',
      designBrief:
        'Проаналізуйте, як VXLAN використовує 8-байтний зовнішній заголовок UDP для балансування ECMP через Spine шляхом гешування внутрішніх потоків у порт джерела, чому UDP 4789 конфліктує з 8472 і чим відрізняються контрольні суми UDP в IPv4 та IPv6.',
      overview:
        'Кожен пакет VXLAN переноситься поверх **8-байтного зовнішнього заголовка UDP** (`Source Port`, `Destination Port`, `Length`, `Checksum`). Окрім мультиплексування транспорту, UDP вирішує критичну проблему Clos-фабрик: без ентропії в портах маршрутизатори Spine, гешуючи лише однакові зовнішні IP VTEP, спрямували б **100% трафіку між двома Leaf в один-єдиний аплінк Spine**. VXLAN долає це через **геш внутрішнього потоку у полі Outer UDP Source Port**.',
      keyConcepts: [
        {
          term: 'Стандартний порт IANA 4789 проти застарілого 8472',
          detail: 'RFC 7348 стандартизував **UDP Destination Port `4789`**. До затвердження стандарту у 2014 році ранні драйвери ядра Linux (`vxlan` без `dstport 4789`) та ранні версії VMware vCNS/NSX використовували **UDP `8472`**. Якщо хост Linux шле трафік на `8472`, а Nexus 9000 слухає `4789`, пакети мовчки відкидаються.'
        },
        {
          term: 'Outer UDP Source Port = ентропія ECMP внутрішнього потоку',
          detail: 'RFC 7348 Section 5 рекомендує задавати **Outer UDP Source Port** в ефемерному діапазоні **`49152–65535`** як апаратний геш полів L2/L3/L4 внутрішнього кадру (зазвичай внутрішній 5-tuple). Оскільки кожен TCP/UDP-мікропотік отримує сталий, але унікальний порт джерела, Spine розподіляє різні потоки між усіма ECMP-шляхами **без переплутування порядку пакетів у межах одного потоку**.'
        },
        {
          term: 'Поле Outer UDP Length',
          detail: '16-бітна довжина UDP охоплює 8B заголовка UDP + 8B VXLAN + увесь внутрішній кадр Ethernet (без внутрішнього FCS). Для `1500B` внутрішнього IPv4-пакета (`1514B` Inner Eth) UDP Length = `8 + 8 + 1514 = 1530` байтів.'
        },
        {
          term: 'Контрольна сума UDP: нуль в IPv4 (`0x0000`) проти IPv6 (`RFC 6936`)',
          detail: 'Для **зовнішнього IPv4** RFC 7348 рекомендує передавати контрольну суму UDP як **`0x0000`**, щоб ASIC не перераховував суму по всьому вкладеному кадру (цілісність вже гарантують зовнішній FCS та внутрішні суми). Для **зовнішнього IPv6** RFC 8200 зазвичай вимагає ненульової суми UDP або явного узгодження режиму zero-checksum за RFC 6935/6936.'
        }
      ],
      architectureDetails: [
        {
          title: 'Механіка балансування ECMP на рівні Spine',
          detail: 'На комутаторах Spine Cisco Nexus 9000 типова функція гешування IP L3 ECMP аналізує зовнішній 5-tuple. Оскільки `Outer SIP`, `Outer DIP`, `Proto=17` і `Dport=4789` однакові для всього трафіку між Leaf 1 і Leaf 2, **рівномірність завантаження Spine на 100% залежить від варіативності Outer UDP Source Port**.'
        },
        {
          title: 'Глобальне налаштування `vxlan udp port` у Nexus',
          detail: 'NX-OS за замовчуванням працює на `4789` і дозволяє глобально змінити порт через `vxlan udp port <port>` лише для сумісності зі старим обладнанням. Усі VTEP домену повинні мати ідентичний порт призначення.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змінюйте `vxlan udp port` на живій фабриці без узгодженого вікна робіт на всіх вузлах. Також не вимикайте гешування за L4-портами на Spine (`ip load-sharing address source-destination` без `port`), інакше весь VXLAN-трафік між парою Leaf впаде на один Spine-канал.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед тестуванням алгоритмів ECMP чи порту UDP зафіксуйте `show running-config all | include "vxlan udp|load-sharing"` і створіть `checkpoint pre-udp-ecmp`. Відкат миттєво повертає `4789` і 5-tuple гешування через `no vxlan udp port` або `rollback running-config checkpoint pre-udp-ecmp`.'
        }
      ],
      cliTitles: [
        'Перевірка гешування ECMP за L4-портами на Spine та порту VXLAN UDP (Simulated evidence)',
        'Перевірка вибору ECMP-шляху на Spine для двох мікропотоків VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show running-config all | include "vxlan udp port"` повертає `vxlan udp port 4789`, `show ip load-sharing` підтверджує режим `source-destination port`, а `show routing hash` спрямовує порти джерела UDP `51204` і `60419` у різні ECMP-аплінки Spine.',
      comparisonTable: {
        title: 'Зовнішній заголовок UDP: IPv4 Underlay проти IPv6 Underlay та старого Linux',
        headers: ['Параметр', 'RFC 7348 NX-OS (IPv4)', 'NX-OS (IPv6 Underlay)', 'Старий Linux / Pre-RFC VXLAN'],
        rows: [
          ['Порт призначення UDP', '4789 (стандарт IANA)', '4789 (стандарт IANA)', '8472 (якщо не задано dstport 4789)'],
          ['Порт джерела UDP', '49152–65535 (геш внутрішнього 5-tuple)', '49152–65535 (геш внутрішнього 5-tuple)', 'Ефемерний геш внутрішнього потоку'],
          ['Контрольна сума UDP', '0x0000 (опційна при TX за RFC 7348)', 'Обчислювана або zero-checksum RFC 6936', '0x0000 для IPv4; обчислювана для IPv6'],
          ['Поведінка ECMP на Spine', 'Геш за зовнішнім 5-tuple (різний sport)', 'Геш за зовнішнім 5-tuple / Flow Label', 'Деградація, якщо Spine гешує лише L3 IP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Весь East-West VXLAN-трафік між Leaf 1 і Leaf 2 перевантажує Spine 1, тоді як Spines 2–4 майже порожні',
          causes: [
            'На комутаторах Spine увімкнено лише L3 IP гешування (`ip load-sharing address source-destination` без `port`), що ігнорує Outer UDP Source Port.',
            'Трафік складається з одного «слонячого» TCP-потоку (наприклад, одна сесія реплікації), який навмисно привʼязаний до одного UDP Source Port.'
          ],
          resolution: [
            'Перевірте `show ip load-sharing` на всіх Spine та відновіть `ip load-sharing address source-destination port`.',
            'Перевірте кількість незалежних внутрішніх 5-tuple потоків; один TCP-потік не розбивається між Spine, щоб уникнути порушення порядку сегментів.'
          ]
        },
        {
          symptom: 'Гіпервізорні VTEP на Linux KVM не обмінюються трафіком VXLAN із Nexus 9000 попри підняті сесії BGP',
          causes: [
            'Модуль ядра Linux `vxlan` створено без `dstport 4789`, через що він шле пакети на застарілий порт `8472`.',
            'ACL або міжмережевий екран у underlay пропускає TCP/BGP, але блокує UDP `4789`.'
          ],
          resolution: [
            'Перевірте `ip -d link show vxlan0` на вузлі Linux та перестворіть інтерфейс із явним параметром `dstport 4789`.',
            'Перевірте лічильники ACL або `ethanalyzer` для `udp port 4789` в обох напрямках.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ентропія Spine ECMP та перевірка UDP-порту 4789',
        objectives: [
          'Продемонструвати, чому гешування Outer UDP Source Port запобігає поляризації лінків Spine',
          'Перевірити розподіл шляхів через `show routing hash` на комутаторі Spine'
        ],
        steps: [
          'Маючи Leaf 1 (`10.255.0.11`) і Leaf 2 (`10.255.0.12`) через 4 Spine, поясніть, чому гешування лише `(Outer SIP, Outer DIP)` обмежує швидкість одним аплінком Spine.',
          'Виконайте `show routing hash` на Spine для 5 різних Outer UDP source port (`49200`–`49204`) з портом призначення `4789` і перевірте розподіл по ECMP-інтерфейсах.',
          'Перевірте `show running-config all | include vxlan udp port` та задокументуйте збій при відправці з гіпервізора на порт `8472`.'
        ]
      },
      interviewQA: [
        {
          q: 'Який стандартизований IANA порт призначення UDP використовує VXLAN і який застарілий порт досі спричиняє проблеми сумісності?',
          a: 'B1-B2: Стандартний VXLAN використовує порт призначення UDP 4789, тоді як старі стеки Linux і VMware інколи застосовували порт 8472. Деталі Senior: RFC 7348 закріпив порт IANA UDP `4789`. До-стандартні реалізації (ранній драйвер Linux `vxlan` та VMware vCNS) використовували `8472`; розбіжність портів призводить до тихого відкидання пакетів без підняття площини даних.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як VXLAN досягає балансування ECMP через кілька комутаторів Spine, якщо всі пакети мають однакові IP-адреси двох VTEP?',
          a: 'B1-B2: Вхідний комутатор гешує внутрішні заголовки пакета у зовнішній порт джерела UDP, тому Spine бачить різні 5-tuple для різних потоків. Деталі Senior: Оскільки `Outer SIP`, `Outer DIP`, `Proto=17` і `Dport=4789` однакові між парою Leaf, VTEP кодує геш внутрішніх заголовків L2/L3/L4 у поле `Outer UDP Source Port` (`49152–65535`). Spine балансує мікропотоки за 5-tuple без перевпорядкування пакетів усередині одного потоку.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому RFC 7348 дозволяє обнуляти контрольну суму UDP (`0x0000`) для зовнішнього IPv4 і що змінюється в underlay IPv6?',
          a: 'B1-B2: Обнулення зовнішньої суми UDP в IPv4 економить ресурси ASIC, оскільки внутрішній кадр уже захищений, натомість IPv6 вимагає обробки суми. Деталі Senior: Обчислення зовнішньої суми UDP по всьому вкладеному кадру Ethernet потребує подвійного проходу буферів ASIC і дублює зовнішній FCS та внутрішні суми; RFC 7348 дозволяє `0x0000` для IPv4. В IPv6 немає L3 checksum, тому RFC 8200 вимагає UDP checksum, якщо обидва VTEP не підтримують RFC 6935/6936 zero-checksum.',
          difficulty: 'Senior'
        },
        {
          q: 'Застосунок відкриває одне постійне TCP-зʼєднання резервного копіювання на 40 Гбіт/с між Leaf 1 і Leaf 2 через 4x25G Spine; чи розподілить ентропія VXLAN його між усіма 4 Spine?',
          a: 'B1-B2: Ні — оскільки одне TCP-зʼєднання має єдиний 5-tuple, воно отримує один фіксований зовнішній порт джерела UDP і йде через один Spine. Деталі Senior: Ентропія VXLAN працює суворо на рівні мікропотоку для запобігання out-of-order TCP-пакетів. Потік на 40G упреться в межу одного 25G-лінка; для утилізації всіх Spine потрібні багатопотокові зʼєднання або адаптивне балансування на рівні flowlet.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Zewnętrzny nagłówek UDP: port 4789 vs starsze porty i entropia ECMP według 5-tuple',
      designBrief:
        'Przeanalizuj, jak VXLAN wykorzystuje 8-bajtowy zewnętrzny nagłówek UDP do równoważenia ECMP przez Spine dzięki haszowaniu przepływów wewnętrznych do portu źródłowego, dlaczego UDP 4789 koliduje z 8472 oraz jakie reguły dotyczą sum kontrolnych UDP w IPv4 i IPv6.',
      overview:
        'Każdy pakiet VXLAN podróżuje w **8-bajtowym zewnętrznym nagłówku UDP** (`Source Port`, `Destination Port`, `Length`, `Checksum`). Poza multipleksowaniem transportu UDP rozwiązuje krytyczny problem fabrik Clos: bez zmienności portów routery Spine haszujące wyłącznie stałe adresy IP par VTEP skierowałyby **100% ruchu między dwoma Leafami na jeden uplink Spine**. VXLAN rozwiązuje to, wpisując **hasz wewnętrznego przepływu w pole Outer UDP Source Port**.',
      keyConcepts: [
        {
          term: 'Standardowy port IANA 4789 vs starszy 8472',
          detail: 'RFC 7348 ustandaryzował **UDP Destination Port `4789`**. Przed finalizacją standardu w 2014 r. wczesne moduły jądra Linux (`vxlan` bez `dstport 4789`) oraz starsze wersje VMware vCNS/NSX domyślnie używały **UDP `8472`**. Jeśli host Linux wysyła na `8472`, a Nexus 9000 nasłuchuje na `4789`, pakiety są po cichu odrzucane.'
        },
        {
          term: 'Outer UDP Source Port = entropia ECMP dla wewnętrznych przepływów',
          detail: 'RFC 7348 Section 5 zaleca ustawianie **Outer UDP Source Port** w zakresie efemerycznym **`49152–65535`** na podstawie hasza nagłówków L2/L3/L4 ramki wewnętrznej (zwykle wewnętrzne 5-tuple). Ponieważ każdy mikroprzepływ TCP/UDP dostaje stały, lecz inny port źródłowy, Spine rozkłada ruch na wszystkie ścieżki ECMP **bez przestawiania kolejności pakietów w jednym połączeniu**.'
        },
        {
          term: 'Pole Outer UDP Length',
          detail: '16-bitowa długość UDP obejmuje 8B nagłówka UDP + 8B VXLAN + całą ramkę wewnętrzną Ethernet (bez wewnętrznego FCS). Dla `1500B` wewnętrznego pakietu IPv4 (`1514B` Inner Eth) długość UDP wynosi `8 + 8 + 1514 = 1530` bajtów.'
        },
        {
          term: 'Suma kontrolna UDP: zero w IPv4 (`0x0000`) vs IPv6 (`RFC 6936`)',
          detail: 'Dla **zewnętrznego IPv4** RFC 7348 zaleca nadawanie sumy kontrolnej UDP równej **`0x0000`**, oszczędzając obliczenia ASIC nad całą ramką (integralność zapewniają zewnętrzny FCS oraz sumy wewnętrzne). Dla **zewnętrznego IPv6** RFC 8200 wymaga niezerowej sumy UDP lub jawnie uzgodnionego trybu zero-checksum według RFC 6935/6936.'
        }
      ],
      architectureDetails: [
        {
          title: 'Mechanika równoważenia ECMP na warstwie Spine',
          detail: 'Na przełącznikach Spine Cisco Nexus 9000 domyślny algorytm haszujący IP L3 ECMP analizuje zewnętrzne 5-tuple. Ponieważ `Outer SIP`, `Outer DIP`, `Proto=17` i `Dport=4789` są identyczne dla całego ruchu między Leaf 1 i Leaf 2, **równomierność ECMP w 100% zależy od zmienności Outer UDP Source Port**.'
        },
        {
          title: 'Globalna opcja `vxlan udp port` w NX-OS',
          detail: 'NX-OS domyślnie korzysta z portu `4789` i umożliwia zmianę przez `vxlan udp port <port>` wyłącznie dla zgodności ze starszym sprzętem. Wszystkie VTEP w domenie VXLAN muszą używać tego samego portu docelowego.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zmieniaj `vxlan udp port` w produkcyjnej fabryce bez skoordynowanego okna serwisowego na wszystkich węzłach. Nie wyłączaj również haszowania portów L4 na Spine (`ip load-sharing address source-destination` bez `port`), gdyż cały ruch VXLAN między parą Leaf spadnie na pojedynczy link Spine.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed testami ECMP lub zmianą portu UDP zapisz `show running-config all | include "vxlan udp|load-sharing"` i wykonaj `checkpoint pre-udp-ecmp`. Wycofanie natychmiast przywraca `4789` i haszowanie 5-tuple przez `no vxlan udp port` lub `rollback running-config checkpoint pre-udp-ecmp`.'
        }
      ],
      cliTitles: [
        'Weryfikacja haszowania ECMP po portach L4 na Spine oraz portu VXLAN UDP (Simulated evidence)',
        'Weryfikacja wyboru ścieżki ECMP na Spine dla dwóch mikroprzepływów VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show running-config all | include "vxlan udp port"` zwraca `vxlan udp port 4789`, `show ip load-sharing` potwierdza tryb `source-destination port`, a `show routing hash` kieruje porty źródłowe UDP `51204` oraz `60419` na różne uplinki ECMP Spine.',
      comparisonTable: {
        title: 'Zewnętrzny nagłówek UDP: IPv4 Underlay vs IPv6 Underlay vs starszy Linux',
        headers: ['Parametr', 'RFC 7348 NX-OS (IPv4)', 'NX-OS (IPv6 Underlay)', 'Starszy Linux / Pre-RFC VXLAN'],
        rows: [
          ['Docelowy port UDP', '4789 (standard IANA)', '4789 (standard IANA)', '8472 (bez jawnego dstport 4789)'],
          ['Źródłowy port UDP', '49152–65535 (hasz wewnętrznego 5-tuple)', '49152–65535 (hasz wewnętrznego 5-tuple)', 'Efemeryczny hasz przepływu wewnętrznego'],
          ['Suma kontrolna UDP', '0x0000 (opcjonalna przy TX wg RFC 7348)', 'Obliczana lub zero-checksum RFC 6936', '0x0000 dla IPv4; obliczana dla IPv6'],
          ['Zachowanie ECMP na Spine', 'Hasz po zewnętrznym 5-tuple (różny sport)', 'Hasz po zewnętrznym 5-tuple / Flow Label', 'Błąd rozkładu, jeśli Spine haszuje tylko L3 IP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cały ruch East-West VXLAN między Leaf 1 a Leaf 2 wysyca Spine 1, podczas gdy Spine 2–4 pozostają niemal bezczynne',
          causes: [
            'Przełączniki Spine skonfigurowano tylko pod haszowanie L3 IP (`ip load-sharing address source-destination` bez `port`), ignorując Outer UDP Source Port.',
            'Ruch stanowi pojedynczy przepływ typu elephant (np. jedna sesja TCP replikacji), który celowo otrzymuje jeden stały UDP Source Port.'
          ],
          resolution: [
            'Sprawdź `show ip load-sharing` na każdym Spine i przywróć `ip load-sharing address source-destination port`.',
            'Zweryfikuj liczbę niezależnych wewnętrznych przepływów 5-tuple; pojedynczego strumienia TCP nie rozbija się między Spine, aby uniknąć zmiany kolejności pakietów.'
          ]
        },
        {
          symptom: 'VTEP na hiperwizorach Linux KVM nie zestawiają płaszczyzny danych VXLAN z Nexus 9000 mimo działającego BGP',
          causes: [
            'Interfejs jądra Linux `vxlan` utworzono bez `dstport 4789`, więc domyślnie wysyła na przestarzały port `8472`.',
            'Zapora lub ACL w underlayu przepuszcza TCP/BGP, lecz blokuje UDP `4789`.'
          ],
          resolution: [
            'Sprawdź `ip -d link show vxlan0` na hoście Linux i utwórz interfejs ponownie z parametrem `dstport 4789`.',
            'Zweryfikuj liczniki ACL lub `ethanalyzer` dla `udp port 4789` w obu kierunkach.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Entropia ECMP na Spine i weryfikacja portu UDP 4789',
        objectives: [
          'Wykazać, dlaczego haszowanie Outer UDP Source Port zapobiega polaryzacji łączy Spine',
          'Zweryfikować rozkład ścieżek przez `show routing hash` na przełączniku Spine'
        ],
        steps: [
          'Mając Leaf 1 (`10.255.0.11`) i Leaf 2 (`10.255.0.12`) przez 4 Spine, wyjaśnij, dlaczego haszowanie samego `(Outer SIP, Outer DIP)` ogranicza pasmo do jednego uplinka Spine.',
          'Uruchom `show routing hash` na Spine dla 5 różnych Outer UDP source port (`49200`–`49204`) z portem docelowym `4789` i zweryfikuj rozkład po łączach ECMP.',
          'Sprawdź `show running-config all | include vxlan udp port` i opisz awarię, gdy jeden hiperwizor wysyła na port `8472`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki jest standaryzowany przez IANA docelowy port UDP dla VXLAN i który starszy port nadal wywołuje błędy zgodności?',
          a: 'B1-B2: Standardowy VXLAN używa docelowego portu UDP 4789, natomiast starsze stosy Linux i VMware stosowały niekiedy port 8472. Szczegóły Senior: RFC 7348 przypisał port IANA UDP `4789`. Wczesne implementacje (stary moduł Linux `vxlan` oraz VMware vCNS) używały `8472`; rozbieżność portów skutkuje cichym odrzucaniem ramek na granicy VTEP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak VXLAN realizuje równoważenie ECMP przez wiele przełączników Spine, skoro wszystkie pakiety współdzielą te same dwa adresy IP VTEP?',
          a: 'B1-B2: Przełącznik wejściowy haszuje wewnętrzne nagłówki pakietu w zewnętrzny port źródłowy UDP, dzięki czemu Spine widzi różne 5-tuple dla różnych przepływów. Szczegóły Senior: Ponieważ `Outer SIP`, `Outer DIP`, `Proto=17` i `Dport=4789` są stałe dla pary Leaf, VTEP wpisuje hasz wewnętrznego L2/L3/L4 do `Outer UDP Source Port` (`49152–65535`). Spine wykonuje 5-tuple ECMP, rozkładając mikroprzepływy bez mieszania kolejności segmentów.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego RFC 7348 zaleca zerowanie sumy kontrolnej UDP (`0x0000`) dla zewnętrznego IPv4 i co się zmienia przy underlayu IPv6?',
          a: 'B1-B2: Wyzerowanie zewnętrznej sumy UDP w IPv4 odciąża sprzęt, gdyż pakiet wewnętrzny ma już własne sumy, natomiast IPv6 wymaga jej obsługi. Szczegóły Senior: Liczenie zewnętrznej sumy UDP po całej kapsułkowanej ramce wymaga podwójnego buforowania w ASIC i dubluje ochronę zewnętrznego FCS oraz sum wewnętrznych; RFC 7348 dopuszcza `0x0000` dla IPv4. IPv6 usunął sumę L3, więc RFC 8200 wymaga sumy UDP, chyba że oba końce wspierają tryb zero-checksum z RFC 6935/6936.',
          difficulty: 'Senior'
        },
        {
          q: 'Aplikacja utrzymuje pojedynczy stały strumień kopii zapasowej TCP 40 Gb/s między Leaf 1 a Leaf 2 przez 4x25G Spine; czy entropia UDP VXLAN rozłoży go na wszystkie 4 Spine?',
          a: 'B1-B2: Nie — ponieważ jedno połączenie TCP ma jedno 5-tuple, dostaje jeden stały zewnętrzny port źródłowy UDP i idzie przez jeden Spine. Szczegóły Senior: Entropia VXLAN działa ściśle per przepływ, aby uniknąć dostarczania segmentów TCP poza kolejnością. Pojedynczy strumień 40G wysyci pojedynczy uplink 25G; wykorzystanie wielu Spine wymaga wielu równoległych strumieni lub adaptacyjnego równoważenia flowlet.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-dp-outer-ip-eth-rewrites
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-outer-ip-eth-rewrites',
    {
      title: 'Зовнішній IP (IPv4 проти IPv6) та покроковий перепис зовнішнього Ethernet проти збереження внутрішнього пакета',
      designBrief:
        'Простежте, як комутатори Spine переписують зовнішні SMAC/DMAC і зменшують зовнішній IP TTL на кожному маршрутизованому кроці underlay, не торкаючись внутрішнього пакета — та порівняйте інкапсуляції IPv4 й IPv6.',
      overview:
        'Для кожного комутатора Spine у Clos underlay пакет VXLAN — це **звичайний маршрутизований пакет UDP/IP**. Spine не аналізують заголовок VXLAN, не вивчають MAC-адреси тенантів і не тримають їхніх VRF. Натомість кожен Spine виконує класичне пересилання Layer 3: переписує **зовнішні Ethernet SMAC/DMAC** і зменшує **зовнішній IP TTL** на кожному хопі, тоді як **зовнішні IP SIP/DIP** залишаються адресами VTEP, а **внутрішній кадр** подорожує без змін.',
      keyConcepts: [
        {
          term: 'Покроковий перепис зовнішнього Ethernet (Leaf -> Spine -> Leaf)',
          detail: 'Хід 1 (Leaf 1 -> Spine 1): Outer SMAC = MAC аплінку Leaf 1, Outer DMAC = MAC порту Spine 1. Хід 2 (Spine 1 -> Leaf 2): Spine 1 переписує Outer SMAC = MAC даунлінку Spine 1, Outer DMAC = MAC аплінку Leaf 2 та перераховує зовнішній FCS. Leaf 2 бачить власний MAC як Outer DMAC і локальний NVE IP як Outer DIP, що запускає декапсуляцію.'
        },
        {
          term: 'Ролі полів зовнішнього IPv4 (20B) проти IPv6 (40B)',
          detail: '**Outer SIP** = `loopback1` NVE IP вхідного VTEP (або Anycast VIP у парі vPC). **Outer DIP** = NVE IP вихідного VTEP (unicast) або мультикаст-група underlay `239.x.x.x` (BUM). Protocol = `17` (UDP). Зовнішній TTL починається з `255` (або `64`) і зменшується на `1` на кожному Spine (`255 -> 254`). Перехід на IPv6 подвоює зовнішній IP-заголовок із **20 до 40 байтів**.'
        },
        {
          term: 'Збереження зовнішнього DSCP / QoS (Uniform проти Pipe)',
          detail: 'На Nexus 9000 вхідний VTEP копіює внутрішній IP DSCP у **зовнішній IP DSCP / Traffic Class** (`qos copy`), завдяки чому черги Spine пріоритезують трафік зберігання чи голосу без інспекції всередині VXLAN.'
        },
        {
          term: 'Збережений внутрішній кадр (L2VNI) проти перепису RMAC (L3VNI)',
          detail: 'У дорозі крізь Spine **внутрішній пакет ніколи не змінюється**. Проте якщо вхідний VTEP виконав маршрутизацію **Symmetric IRB L3VNI** перед інкапсуляцією, він уже переписав **Inner SMAC = RMAC вхідного VTEP**, **Inner DMAC = RMAC вихідного VTEP** і зменшив **Inner IP TTL на 1**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому Spine не потребують жодного стану VXLAN',
          detail: 'Оскільки Outer SIP і Outer DIP належать лише loopback-інтерфейсам VTEP, маршрутизованим через underlay OSPF/IS-IS/eBGP, комутатори Spine зберігають лише маршрути `/32` (або `/128`) і фізичні лінки `/30`/`/31`. Додавання 10 000 тенантних MAC чи 500 VRF дає нульове навантаження на таблиці Spine.'
        },
        {
          title: 'Поведінка Outer SIP у парі vPC Anycast VTEP',
          detail: 'У парі Nexus vPC обидва вузли мають спільну вторинну IP-адресу на `loopback1` (**Anycast VTEP IP**). Трафік від двопідключених vPC-серверів використовує цей Anycast VIP як Outer SIP, щоб віддалені VTEP бачили єдину привʼязку MAC->VTEP без MAC-флапів між вузлами vPC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не пропускайте NVE loopback IP крізь асиметричний NAT чи міжмережевий екран, що змінює Outer SIP/DIP або ріже `UDP/4789`, і не зливайте адреси тенантів у таблицю underlay. За петлі маршрутизації в underlay вичерпається Outer TTL (`255 -> 0`), тоді як Inner TTL лишиться незмінним.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `source-interface` NVE, вторинних vPC VIP або політик копіювання DSCP створіть `checkpoint pre-outer-ip` і перевірте доступність `next-hop` BGP EVPN; відкат виконується через `rollback running-config checkpoint pre-outer-ip`.'
        }
      ],
      cliTitles: [
        'Джерело NVE loopback, vPC Anycast VIP та аудит underlay (Simulated evidence)',
        'Перевірка відображення QoS DSCP і MAC наступного кроку Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` показує Primary IP `10.255.0.11` та Secondary (vPC Anycast) IP `10.255.0.100` у стані `Up`, а `show ip route 10.255.0.12` і `show ip adjacency` відображають ECMP-шляхи через MAC-адреси інтерфейсів Spine.',
      comparisonTable: {
        title: 'Мутація заголовків на кожному кроці: Leaf-1 -> Spine-1 -> Leaf-2 (Unicast VXLAN)',
        headers: ['Поле заголовка', 'Передача вхідного Leaf-1', 'Передача Spine-1 (хоп underlay)', 'Прийом/декап вихідного Leaf-2'],
        rows: [
          ['Outer Eth SMAC / DMAC', 'Leaf-1 Uplink / Spine-1 Port', 'Spine-1 Downlink / Leaf-2 Port', 'Знімається при декапсуляції Leaf-2'],
          ['Outer IP SIP / DIP', '10.255.0.11 / 10.255.0.12', 'Незмінний (10.255.0.11 / .12)', 'Валідується як локальний NVE DIP'],
          ['Outer IP TTL', '255', 'Зменшується до 254', 'Знімається при декапсуляції Leaf-2'],
          ['Внутрішній кадр (L2VNI)', 'Host A MAC -> Host B MAC', 'Недоторканий усередині UDP/VXLAN', 'Комутується в BD до Host B'],
          ['Внутрішній кадр (L3VNI)', 'Leaf-1 RMAC -> Leaf-2 RMAC (TTL -1)', 'Недоторканий усередині UDP/VXLAN', 'Маршрутизується у VRF (TTL -1 ще раз)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Піри NVE видно у `show bgp l2vpn evpn`, але `show nve peers` порожній або трафік зникає на Spine',
          causes: [
            'Маршрут `/32` до `loopback1` віддаленого VTEP відсутній у таблиці маршрутизації underlay на Spine.',
            'Вторинний Anycast IP на вузлах vPC не збігається або не анонсується в underlay.'
          ],
          resolution: [
            'Виконайте `show ip route <remote-vtep-ip>` на вхідному Leaf і Spine для підтвердження чинного ECMP-шляху.',
            'Переконайтеся, що OSPF/IS-IS/eBGP анонсує як основну, так і вторинну (`Anycast VIP`) адреси на `loopback1`.'
          ]
        },
        {
          symptom: 'Чутливий до затримок трафік голосу/сховищ із DSCP EF втрачається під час перевантаження Spine попри політики QoS',
          causes: [
            'Політика QoS на Spine перевіряє лише Outer IP DSCP, тоді як програмний VTEP або хибна політика довіри ставить Outer DSCP `0` замість копіювання Inner DSCP.',
            'На вихідному порту Spine не застосована політика черг для відповідного класу трафіку.'
          ],
          resolution: [
            'Зробіть дамп транзитних пакетів VXLAN і порівняйте Inner IP DSCP із Outer IP DSCP.',
            'Перевірте налаштування довіри/копіювання DSCP на вхідному VTEP і лічильники `show policy-map interface` на Spine.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця покрокового перепису зовнішніх IP та Ethernet',
        objectives: [
          'Відстежити точні значення Outer MAC, Outer IP, Outer TTL та Inner MAC/TTL на 3-хоповому шляху Leaf-Spine-Leaf',
          'Оцінити зміни заголовків при переході з IPv4 underlay на IPv6 underlay'
        ],
        steps: [
          'Простежте пакет від Leaf-1 (`10.255.0.11`, MAC `0000.1111.0001`) через Spine-1 (аплінк `0000.9999.0001`, даунлінк `0000.9999.0002`) до Leaf-2 (`10.255.0.12`, MAC `0000.2222.0001`). Запишіть точні Outer SMAC, Outer DMAC, Outer SIP, Outer DIP і Outer TTL після Leaf-1 і після Spine-1.',
          'Повторіть трасування для IPv6 underlay (`2001:db8:255::11` -> `2001:db8:255::12`) і зафіксуйте заміну TTL на Hop Limit та приріст заголовка на 20 байтів.',
          'Поясніть, чому Spine-1 ніколи не вивчає MAC-адреси Host A і Host B у своїй апаратній таблиці MAC.'
        ]
      },
      interviewQA: [
        {
          q: 'Що відбувається із зовнішніми MAC-адресами та зовнішніми IP-адресами під час проходження пакета VXLAN через комутатор Spine?',
          a: 'B1-B2: Spine переписує зовнішні MAC-адреси джерела й призначення для наступного кроку, тоді як зовнішні IP-адреси VTEP залишаються незмінними. Деталі Senior: Spine обробляє VXLAN як звичайний L3 IP-трафік. На кожному кроці ASIC шукає `Outer DIP`, зменшує `Outer IP TTL`, оновлює `Outer SMAC/DMAC` під наступний хоп і не торкається `Outer SIP/DIP` чи вмісту VXLAN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо VTEP у парі Nexus vPC налаштовують вторинну Anycast IP-адресу на `loopback1`?',
          a: 'B1-B2: Щоб обидва комутатори пари vPC виглядали для решти фабрики як один єдиний VTEP IP. Деталі Senior: Двопідключені сервери розкидають LACP-кадри між Peer A і Peer B. Спільна вторинна Anycast VIP як `Outer SIP` гарантує, що віддалені VTEP вивчають кожен MAC за однією стабільною адресою VTEP без постійного перестрибування MAC між двома вузлами.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як QoS на Spine пріоритезує голос чи трафік сховищ тенанта, якщо Spine не заглядає всередину заголовка VXLAN?',
          a: 'B1-B2: Вхідний VTEP копіює мітку пріоритету DSCP із внутрішнього пакета у зовнішній IP-заголовок, щоб Spine ставив його в потрібні черги. Деталі Senior: Завдяки uniform DSCP copy при інкапсуляції вхідний Leaf переносить внутрішній `ToS/DSCP` у зовнішнє поле `DSCP`/`Traffic Class`, і Spine виконує стандартний DiffServ QoS без DPI.',
          difficulty: 'Senior'
        },
        {
          q: 'Які зміни у площині даних і MTU виникають при переході underlay VXLAN з IPv4 на IPv6 (`VXLAN over IPv6`)?',
          a: 'B1-B2: Зовнішній заголовок IP подвоюється з 20 до 40 байтів, збільшуючи накладні витрати та вимагаючи обробки контрольної суми UDP в IPv6. Деталі Senior: IPv6 додає +20 байтів (`70B` IP-оверхеду проти `50B` для IPv4), прибирає контрольну суму L3 і вмикає вимоги RFC 8200 щодо UDP checksum (обчислення в ASIC або RFC 6936 zero-checksum), а також потребує перевірки підтримки на всіх поколіннях ASIC.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Zewnętrzne IP (IPv4 vs IPv6) oraz nadpisywanie zewnętrznego Ethernetu skok po skoku vs zachowany pakiet wewnętrzny',
      designBrief:
        'Prześledź, jak przełączniki Spine nadpisują zewnętrzne SMAC/DMAC i dekrementują zewnętrzny IP TTL na każdym routowanym skoku underlay bez naruszania pakietu wewnętrznego — oraz porównaj enkapsulację IPv4 i IPv6.',
      overview:
        'Dla każdego przełącznika Spine w underlayu Clos pakiet VXLAN jest **zwykłym routowanym pakietem UDP/IP**. Spine nie zagląda do nagłówka VXLAN, nie uczy się adresów MAC najemców i nie utrzymuje ich VRF. Zamiast tego każdy Spine wykonuje standardowe przekazywanie Layer 3: nadpisuje **zewnętrzne Ethernet SMAC/DMAC** i zmniejsza **zewnętrzny IP TTL** na każdym skoku, podczas gdy **zewnętrzne IP SIP/DIP** pozostają przypisane do VTEP, a **ramka wewnętrzna** pozostaje nienaruszona.',
      keyConcepts: [
        {
          term: 'Nadpisywanie zewnętrznego Ethernetu skok po skoku (Leaf -> Spine -> Leaf)',
          detail: 'Skok 1 (Leaf 1 -> Spine 1): Outer SMAC = MAC uplinka Leaf 1, Outer DMAC = MAC portu Spine 1. Skok 2 (Spine 1 -> Leaf 2): Spine 1 nadpisuje Outer SMAC = MAC downlinka Spine 1, Outer DMAC = MAC uplinka Leaf 2 i przelicza zewnętrzny FCS. Leaf 2 widzi swój MAC jako Outer DMAC oraz lokalne NVE IP jako Outer DIP, wyzwalając dekapsulację.'
        },
        {
          term: 'Role pól zewnętrznego IPv4 (20B) vs IPv6 (40B)',
          detail: '**Outer SIP** = `loopback1` NVE IP wejściowego VTEP (lub Anycast VIP dla pary vPC). **Outer DIP** = NVE IP wyjściowego VTEP (unicast) albo grupa multicast underlay `239.x.x.x` (BUM). Protocol = `17` (UDP). Zewnętrzny TTL startuje od `255` (lub `64`) i spada o `1` na każdym Spine (`255 -> 254`). Przejście na IPv6 podwaja zewnętrzny nagłówek IP z **20 do 40 bajtów**.'
        },
        {
          term: 'Zachowanie zewnętrznego DSCP / QoS (Uniform vs Pipe)',
          detail: 'Domyślnie na Nexus 9000 wejściowy VTEP kopiuje wewnętrzną wartość IP DSCP do **zewnętrznego IP DSCP / Traffic Class** (`qos copy`), dzięki czemu kolejki Spine honorują priorytety QoS najemcy bez głębokiej inspekcji VXLAN.'
        },
        {
          term: 'Zachowana ramka wewnętrzna (L2VNI) vs nadpisanie RMAC (L3VNI)',
          detail: 'W tranzycie przez Spine **pakiet wewnętrzny nigdy nie ulega zmianie**. Jeśli jednak wejściowy VTEP wykonał wcześniej routing **Symmetric IRB L3VNI**, to przed dodaniem nagłówków zewnętrznych zdążył już nadpisać **Inner SMAC = RMAC wejściowego VTEP**, **Inner DMAC = RMAC wyjściowego VTEP** oraz zmniejszyć **Inner IP TTL o 1**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego Spine nie potrzebuje żadnego stanu VXLAN',
          detail: 'Ponieważ Outer SIP i Outer DIP należą wyłącznie do loopbacków VTEP rozgłaszanych w underlayu OSPF/IS-IS/eBGP, przełączniki Spine przechowują jedynie trasy `/32` (lub `/128`) oraz łącza fizyczne `/30`/`/31`. Dodanie 10 000 MAC-ów najemców lub 500 VRF nie obciąża tablic Spine.'
        },
        {
          title: 'Zachowanie Outer SIP w parze vPC Anycast VTEP',
          detail: 'W parze Nexus vPC oba węzły współdzielą adres wtórny na `loopback1` (**Anycast VTEP IP**). Ruch od serwerów podłączonych do vPC używa tego Anycast VIP jako Outer SIP, aby zdalne VTEP widziały jedno spójne powiązanie MAC->VTEP bez przeskakiwania MAC między partnerami vPC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie kieruj loopbacków NVE przez niesymetryczny NAT ani zaporę modyfikującą Outer SIP/DIP lub blokującą `UDP/4789`, ani nie wyciekaj tras najemców do underlayu. Pętla routingu w underlayu wyczerpie Outer TTL (`255 -> 0`), podczas gdy Inner TTL pozostanie nietknięty.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją `source-interface` NVE, wtórnych vPC VIP lub polityk kopiowania DSCP utwórz `checkpoint pre-outer-ip` i potwierdź osiągalność `next-hop` BGP EVPN; wycofanie wykonasz przez `rollback running-config checkpoint pre-outer-ip`.'
        }
      ],
      cliTitles: [
        'Źródło NVE loopback, vPC Anycast VIP oraz inspekcja underlay (Simulated evidence)',
        'Weryfikacja mapowania QoS DSCP oraz MAC następnego skoku Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` wyświetla Primary IP `10.255.0.11` i Secondary (vPC Anycast) IP `10.255.0.100` w stanie `Up`, a `show ip route 10.255.0.12` oraz `show ip adjacency` pokazują ścieżki ECMP przez adresy MAC interfejsów Spine.',
      comparisonTable: {
        title: 'Mutacja nagłówków na każdym skoku: Leaf-1 -> Spine-1 -> Leaf-2 (Unicast VXLAN)',
        headers: ['Pole nagłówka', 'Nadanie wejściowe Leaf-1', 'Nadanie Spine-1 (skok underlay)', 'Odbiór/dekap wyjściowy Leaf-2'],
        rows: [
          ['Outer Eth SMAC / DMAC', 'Leaf-1 Uplink / Spine-1 Port', 'Spine-1 Downlink / Leaf-2 Port', 'Usuwane przy dekapsulacji Leaf-2'],
          ['Outer IP SIP / DIP', '10.255.0.11 / 10.255.0.12', 'Bez zmian (10.255.0.11 / .12)', 'Walidowane jako lokalny NVE DIP'],
          ['Outer IP TTL', '255', 'Zmniejszone do 254', 'Usuwane przy dekapsulacji Leaf-2'],
          ['Ramka wewnętrzna (L2VNI)', 'Host A MAC -> Host B MAC', 'Nietknięta w UDP/VXLAN', 'Przełączona w BD do Host B'],
          ['Ramka wewnętrzna (L3VNI)', 'Leaf-1 RMAC -> Leaf-2 RMAC (TTL -1)', 'Nietknięta w UDP/VXLAN', 'Routowana w VRF (TTL -1 ponownie)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalne VTEP widać w `show bgp l2vpn evpn`, lecz `show nve peers` jest puste lub ruch znika na Spine',
          causes: [
            'Trasa `/32` do `loopback1` zdalnego VTEP brakuje w tablicy routingu underlay na przełącznikach Spine.',
            'Wtórny Anycast IP na parze vPC jest niezgodny albo pominięty w rozgłaszaniu underlay.'
          ],
          resolution: [
            'Uruchom `show ip route <remote-vtep-ip>` na Leafie wejściowym i Spine, aby potwierdzić aktywną ścieżkę ECMP.',
            'Sprawdź, czy OSPF/IS-IS/eBGP obejmuje zarówno podstawowy, jak i wtórny (`Anycast VIP`) adres na `loopback1`.'
          ]
        },
        {
          symptom: 'Ruch głosowy lub storage z DSCP EF jest odrzucany przy zatorze na Spine mimo polityk kolejkowania QoS',
          causes: [
            'Polityka QoS na Spine dopasowuje wyłącznie Outer IP DSCP, podczas gdy programowy VTEP lub błędna polityka trust ustawia Outer DSCP na `0` zamiast kopiować Inner DSCP.',
            'Na interfejsie wyjściowym Spine brakuje polityki kolejkowania dla zmapowanej klasy ruchu.'
          ],
          resolution: [
            'Przechwyć tranzytowe pakiety VXLAN i porównaj Inner IP DSCP z Outer IP DSCP.',
            'Zweryfikuj konfigurację kopiowania/zaufania DSCP na wejściowym VTEP oraz liczniki `show policy-map interface` na Spine.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz nadpisywania zewnętrznych nagłówków IP i Ethernet',
        objectives: [
          'Prześledzić dokładne wartości Outer MAC, Outer IP, Outer TTL oraz Inner MAC/TTL na 3-skokowej trasie Leaf-Spine-Leaf',
          'Ocenić wpływ migracji z underlayu IPv4 na underlay IPv6 na rozmiar nagłówków'
        ],
        steps: [
          'Prześledź pakiet z Leaf-1 (`10.255.0.11`, MAC `0000.1111.0001`) przez Spine-1 (uplink `0000.9999.0001`, downlink `0000.9999.0002`) do Leaf-2 (`10.255.0.12`, MAC `0000.2222.0001`). Zapisz dokładne Outer SMAC, Outer DMAC, Outer SIP, Outer DIP oraz Outer TTL za Leaf-1 i za Spine-1.',
          'Powtórz analizę dla underlayu IPv6 (`2001:db8:255::11` -> `2001:db8:255::12`), odnotowując zastąpienie TTL przez Hop Limit i wzrost nagłówka o 20 bajtów.',
          'Wyjaśnij, dlaczego Spine-1 nigdy nie uczy się adresów MAC Host A i Host B w swojej sprzętowej tablicy MAC.'
        ]
      },
      interviewQA: [
        {
          q: 'Co dzieje się z zewnętrznymi adresami MAC oraz zewnętrznymi adresami IP, gdy pakiet VXLAN przechodzi przez przełącznik Spine?',
          a: 'B1-B2: Spine nadpisuje zewnętrzne adresy MAC źródła i przeznaczenia na potrzeby kolejnego skoku, natomiast zewnętrzne adresy IP VTEP pozostają bez zmian. Szczegóły Senior: Spine traktuje VXLAN jako zwykły ruch L3 IP. Na każdym skoku układ ASIC wyszukuje `Outer DIP`, zmniejsza `Outer IP TTL`, przepisuje `Outer SMAC/DMAC` na kolejny skok i pozostawia `Outer SIP/DIP` oraz ładunek VXLAN nietknięte.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego pary VTEP Nexus vPC konfigurują wtórny adres Anycast IP na interfejsie `loopback1`?',
          a: 'B1-B2: Aby oba przełączniki pary vPC wyglądały dla reszty fabryki jak jeden wspólny adres VTEP IP. Szczegóły Senior: Serwery dual-homed rozkładają ramki LACP między Peer A i Peer B. Używanie wspólnego wtórnego Anycast VIP jako `Outer SIP` sprawia, że zdalne VTEP uczą się każdego MAC za jednym stabilnym IP zamiast ciągłego przeskakiwania MAC między dwoma węzłami.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób QoS na Spine priorytetyzuje głos lub ruch storage najemcy, skoro Spine nie zagląda do wnętrza nagłówka VXLAN?',
          a: 'B1-B2: Wejściowy VTEP kopiuje oznaczenie DSCP pakietu wewnętrznego do zewnętrznego nagłówka IP, aby Spine mógł go kolejkować normalnie. Szczegóły Senior: Dzięki uniform DSCP copy podczas enkapsulacji wejściowy Leaf przenosi wewnętrzne `ToS/DSCP` w zewnętrzne pole `DSCP`/`Traffic Class`, a Spine realizuje standardowy DiffServ QoS bez DPI.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kompromisy w płaszczyźnie danych i MTU pojawiają się przy migracji underlayu VXLAN z IPv4 na IPv6 (`VXLAN over IPv6`)?',
          a: 'B1-B2: Zewnętrzny nagłówek IP podwaja się z 20 do 40 bajtów, zwiększając narzut i wymagając obsługi sumy kontrolnej UDP w IPv6. Szczegóły Senior: IPv6 dodaje +20 bajtów (`70B` narzutu IP vs `50B` dla IPv4), usuwa sumę kontrolną L3 i uruchamia wymogi RFC 8200 dla sumy UDP (liczonej w ASIC lub trybu zero-checksum RFC 6936), a także wymaga weryfikacji wsparcia wszystkich generacji układów ASIC.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-dp-encap-decap-pipeline
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-encap-decap-pipeline',
    {
      title: 'Конвеєр інкапсуляції/декапсуляції Cloud Scale ASIC: таблиці пошуку, перевірка RMAC та апаратні дропи',
      designBrief:
        'Зазирніть усередину конвеєра пересилання Cisco Nexus 9000 Cloud Scale ASIC: точна послідовність таблиць вхідної інкапсуляції, демультиплексування `VNI -> BD/VRF` при декапсуляції, валідація RMAC та внутрішні причини апаратних дропів.',
      overview:
        'Комутатор Nexus 9300-FX3/GX2 **Cloud Scale ASIC** пересилає VXLAN на повній швидкості лінії без залучення CPU NX-OS. Розуміння точної послідовності **апаратних таблиць пошуку** під час інкапсуляції та декапсуляції перетворює діагностику VXLAN із здогадок на детерміновану ізоляцію етапу конвеєра.',
      keyConcepts: [
        {
          term: 'Конвеєр вхідної інкапсуляції (Access -> Underlay)',
          detail: '1) **Класифікація Port/VLAN**: відображає `(Port, 802.1Q VID)` у локальний BD і перевіряє ACL. 2) **Рішення L2/L3**: якщо `Inner DMAC != Anycast vMAC`, виконується **пошук L2 MAC** у `BD` -> віддалений `NVE Peer` + `L2VNI`; якщо `Inner DMAC == vMAC`, виконується **пошук L3 VRF** -> `NVE Peer` + `Egress RMAC` + `L3VNI` (перепис Inner SMAC/DMAC + TTL-1). 3) **Перепис тунелю й ECMP**: додаються VXLAN + UDP + Outer IP + Outer Eth.'
        },
        {
          term: 'Конвеєр вихідної декапсуляції (Underlay -> Access)',
          detail: '1) **Перевірка зовнішніх полів**: Outer DMAC == MAC Leaf; Outer DIP == локальний `loopback1` IP; UDP `4789`; `I`-біт == `1`. 2) **Термінація й перевірка піра**: перевіряє `Outer SIP` у таблиці NVE-пірів та знаходить **24-бітний VNI** -> `BD` (L2VNI) або `VRF` (L3VNI). 3) **Внутрішнє пересилання**: для **L2VNI** шукає Inner DMAC у `BD`; для **L3VNI** звіряє **`Inner DMAC == Local RMAC`**, шукає Inner DIP у `VRF`, зменшує TTL і переписує MAC на вихідний BD.'
        },
        {
          term: 'Чому перевірка RMAC критична при декапсуляції L3VNI',
          detail: 'Кожен VTEP анонсує **Router MAC (RMAC)** у розширених спільнотах BGP EVPN Type-2 і Type-5. При декапсуляції L3VNI ASIC перевіряє `Inner DMAC == Local RMAC` перед маршрутизацією у VRF, запобігаючи підміні чи витоку кадрів між VTEP.'
        },
        {
          term: 'Головні лічильники апаратних дропів Cloud Scale ASIC',
          detail: 'У регістрах Tahoe/Cloud Scale фіксуються дропи: **Unknown VNI** (VNI не налаштований на `nve1`), **Unknown NVE Peer / RPF Fail** (`Outer SIP` відсутній у таблиці пірів), **RMAC Mismatch** (`Inner DMAC != local RMAC` на L3VNI), **Invalid VXLAN Flag** (`I=0`), **Inner TTL <= 1** або **Split-Horizon**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Split-Horizon та запобігання петлям в апаратурі',
          detail: 'VXLAN застосовує суворе правило **data-plane split-horizon**: кадр, декапсульований із NVE-тунелю, НІКОЛИ не заливається назад до іншого віддаленого NVE-піра в тому самому L2VNI (за винятком виділених Multi-Site Border Gateway).'
        },
        {
          title: 'Взаємодія vPC Peer-Link та NVE-декапсуляції',
          detail: 'У парі vPC VTEP, якщо Peer A декапсулює unicast-пакет для orphan-хоста на Peer B, він пересилає його через **vPC Peer-Link**; BUM-пакети з NVE дотримуються vPC split-horizon, щоб не дублювати трафік двопідключеним хостам.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'На платформах Nexus 9300-EX/FX поєднання VXLAN із NAT/PBR або нетиповою нарізкою TCAM (`hardware access-list tcam region`) може вичерпати слайси `ing-racl` чи `nve`, спричиняючи тихі дропи. Завжди перевіряйте `show hardware access-list tcam region` перед увімкненням нових функцій.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть базовий `show system internal access-list globals` і `checkpoint pre-pipeline-tcam` перед зміною регіонів TCAM чи привʼязок `nve`. Перенарізка TCAM потребує перезавантаження, тому перед відкатом чи перезапуском переведіть трафік BGP на резервний вузол.'
        },
          'Відкат (rollback): поверніть параметри інкапсуляції VXLAN NVE чи UDP зі збереженого checkpoint NX-OS, контролюючи лічильники Giants і втрат на Spine.'
        ],
      cliTitles: [
        'Інспекція NVE VNI, пірів, RMAC та апаратних тунельних суміжностей (Simulated evidence)',
        'Перевірка лічильників VXLAN і регістрів дропів Cloud Scale ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve peers detail` показує кожного віддаленого VTEP у стані `Up` із вивченим `Router-MAC` (`00fe.c801.1234`), `show interface nve 1 counters` фіксує зростання RX/TX-лічильників, а `show hardware internal tah counters` показує нуль помилок `VXLAN_DROP` / `RMAC_MISMATCH`.',
      comparisonTable: {
        title: 'Конвеєр Cloud Scale ASIC: бриджинг L2VNI проти Symmetric IRB L3VNI',
        headers: ['Етап конвеєра', 'Інкап/Декап L2VNI', 'Інкап/Декап L3VNI'],
        rows: [
          ['Вхідний тригер', 'Inner DMAC != Anycast vMAC', 'Inner DMAC == Anycast vMAC'],
          ['Вхідна таблиця пошуку', 'BD + Inner DMAC -> віддалений VTEP', 'VRF + Inner DIP -> VTEP + RMAC'],
          ['Зміна внутрішнього заголовка', '802.1Q знято; MAC і TTL незмінні', 'Inner SMAC=Local RMAC, DMAC=Remote RMAC, TTL-1'],
          ['Вихідний пошук VNI', 'VNI -> Bridge Domain (BD)', 'VNI -> Tenant VRF (`associate-vrf`)'],
          ['Вихідна валідація і дія', 'Пошук MAC у BD -> порт / vPC', 'Перевірка Inner DMAC == Local RMAC -> VRF -> TTL-1']
        ]
      },
      troubleshooting: [
        {
          symptom: 'L2VNI-трафік між Leaf 1 і Leaf 2 працює, але міжпідмережевий L3VNI-трафік тихо зникає на Leaf 2',
          causes: [
            'Leaf 1 інкапсулює L3VNI-пакети із застарілим або хибним `Inner DMAC` (RMAC mismatch) після заміни Leaf 2 чи помилки vPC RMAC.',
            'Для L3VNI (`vlan 901` / `vn-segment 50001`) забули `member vni 50001 associate-vrf` під `interface nve1` або `vni 50001` у `vrf context` на Leaf 2.'
          ],
          resolution: [
            'Порівняйте `Router-MAC` у `show nve peers detail` на Leaf 1 із `show nve interface nve 1 detail` на Leaf 2.',
            'Перевірте `show bgp l2vpn evpn` на наявність extended community `Router MAC` і переконайтеся, що `member vni 50001 associate-vrf` у стані `Up` на обох Leaf.'
          ]
        },
        {
          symptom: 'Вихідний VTEP відкидає пакети VXLAN від нового Leaf із помилкою `NVE_PEER_NOT_FOUND`',
          causes: [
            'Приймальний Leaf не отримав або не інсталював маршрут EVPN Type-3/Type-2/Type-5, тому `Outer SIP` відсутній у таблиці NVE-пірів.',
            'Віддалений Leaf шле трафік з основного `loopback1` IP, тоді як EVPN анонсує вторинний vPC Anycast VIP.'
          ],
          resolution: [
            'Виконайте `show nve peers` на приймальному Leaf і перевірте наявність точного `Outer SIP` у стані `Up`.',
            'Звірте `interface loopback1` і атрибути `next-hop` в EVPN для узгодженості адреси VTEP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування конвеєра Cloud Scale ASIC та апаратних дропів',
        objectives: [
          'Зіставити всі апаратні таблиці пошуку під час пересилання L2VNI та L3VNI',
          'Повʼязати стан RMAC у `show nve peers detail` із лічильниками дропів ASIC'
        ],
        steps: [
          'Простежте пакет із Leaf-1 Ethernet1/1 (`VLAN 10`) до хоста на Leaf-2 (`VLAN 20`) крізь 5 апаратних етапів: класифікація, пошук у VRF, перепис RMAC, інкапсуляція NVE і декапсуляція на Leaf-2.',
          'Визначте, яка таблиця відмовить і який лічильник зросте для несправностей: (а) відсутній `member vni 50001 associate-vrf`, (б) хибний `Router-MAC` у Type-5, (в) прапорець `I=0`.',
          'Покажіть за допомогою `show interface nve 1 counters` і `show nve peers detail`, як оператор ізолює збій інкапсуляції від декапсуляції.'
        ]
      },
      interviewQA: [
        {
          q: 'Що на Cloud Scale ASIC комутатора Cisco Nexus 9000 запускає L3VNI-інкапсуляцію замість L2VNI-інкапсуляції?',
          a: 'B1-B2: Коли внутрішній MAC призначення збігається з Anycast Gateway MAC комутатора, ASIC маршрутизує пакет через L3VNI замість бриджингу через L2VNI. Деталі Senior: На етапі класифікації ASIC звіряє `DMAC` кадру з Anycast `vMAC` SVI. Промах запускає пошук у BD (`L2VNI`), а збіг активує L3-пошук у VRF тенанта з визначенням віддаленого VTEP, `RMAC` та `L3VNI`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо Cloud Scale ASIC під час декапсуляції VXLAN перевіряє `Outer SIP` пакета за таблицею вивчених NVE-пірів?',
          a: 'B1-B2: Щоб лише відомі VTEP фабрики могли передавати інкапсульований трафік у сегменти тенантів. Деталі Senior: Перевірка `Outer SIP` за апаратною таблицею NVE-пірів (заповненою BGP EVPN Type-2/3/5 або статично) блокує спуфінг та інʼєкцію довільних L2/L3 кадрів із underlay; невідомі джерела відкидаються апаратно.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яку роль виконує Router MAC (RMAC) під час декапсуляції L3VNI на вихідному VTEP?',
          a: 'B1-B2: Він підтверджує, що пакет був маршрутизований саме на цей VTEP для L3-пересилання у VRF тенанта. Деталі Senior: Leaf 1 ставить `Inner SMAC = Leaf 1 RMAC` і `Inner DMAC = Leaf 2 RMAC` з розширених спільнот EVPN. Декапсулювавши L3VNI, ASIC Leaf 2 перевіряє `Inner DMAC == Leaf 2 RMAC` перед пошуком у VRF; розбіжність призводить до апаратного дропу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому кадр, декапсульований із VXLAN, підпорядковується split-horizon і ніколи не інкапсулюється повторно до іншого NVE-піра у стандартній односайтовій фабриці EVPN?',
          a: 'B1-B2: Повторна інкапсуляція трафіку з overlay назад у overlay утворила б нескінченні петлі пересилання. Деталі Senior: VXLAN не запускає STP в overlay, а покладається на повну звʼязність VTEP та апаратний split-horizon: кадри з NVE-порту можуть вийти лише на локальні порти доступу чи vPC, за винятком спеціалізованих Multi-Site Border Gateway.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Potok enkapsulacji/dekapsulacji Cloud Scale ASIC: tablice wyszukiwania, walidacja RMAC i odrzucenia sprzętowe',
      designBrief:
        'Zajrzyj do wnętrza potoku przekazywania Cisco Nexus 9000 Cloud Scale ASIC: dokładna kolejność tablic wejściowej enkapsulacji, demultipleksowanie `VNI -> BD/VRF` przy dekapsulacji, weryfikacja RMAC oraz wewnętrzne przyczyny odrzuceń sprzętowych.',
      overview:
        'Układ **Cloud Scale ASIC** na Nexus 9300-FX3/GX2 przekazuje pakiety VXLAN z pełną prędkością łącza bez angażowania CPU NX-OS. Zrozumienie dokładnej sekwencji **sprzętowych tablic wyszukiwania** podczas enkapsulacji i dekapsulacji zamienia diagnostykę VXLAN ze zgadywania w deterministyczną izolację błędu w potoku.',
      keyConcepts: [
        {
          term: 'Potok wejściowej enkapsulacji (Access -> Underlay)',
          detail: '1) **Klasyfikacja Port/VLAN**: mapuje `(Port, 802.1Q VID)` na lokalną BD i sprawdza ACL. 2) **Decyzja L2/L3**: jeśli `Inner DMAC != Anycast vMAC`, wykonuje **wyszukanie MAC L2** w `BD` -> zdalny `NVE Peer` + `L2VNI`; jeśli `Inner DMAC == vMAC`, wykonuje **wyszukanie L3 VRF** -> `NVE Peer` + `Egress RMAC` + `L3VNI` (nadpisanie Inner SMAC/DMAC + TTL-1). 3) **Narzut tunelu i ECMP**: dodaje VXLAN + UDP + Outer IP + Outer Eth.'
        },
        {
          term: 'Potok wyjściowej dekapsulacji (Underlay -> Access)',
          detail: '1) **Walidacja zewnętrzna**: Outer DMAC == MAC Leaf; Outer DIP == lokalny `loopback1` IP; UDP `4789`; bit `I` == `1`. 2) **Zakończenie tunelu i weryfikacja peera**: sprawdza `Outer SIP` w tablicy NVE oraz mapuje **24-bitowy VNI** -> `BD` (L2VNI) lub `VRF` (L3VNI). 3) **Przekazanie wewnętrzne**: dla **L2VNI** szuka Inner DMAC w `BD`; dla **L3VNI** sprawdza **`Inner DMAC == Local RMAC`**, szuka Inner DIP w `VRF`, dekrementuje TTL i wysyła do docelowej BD.'
        },
        {
          term: 'Dlaczego weryfikacja RMAC ma kluczowe znaczenie przy dekapsulacji L3VNI',
          detail: 'Każdy VTEP rozgłasza swój **Router MAC (RMAC)** w atrybutach extended community BGP EVPN Type-2 i Type-5. Przy dekapsulacji L3VNI układ ASIC sprawdza `Inner DMAC == Local RMAC` przed routingiem w VRF, chroniąc przed spoofingiem między VTEP.'
        },
        {
          term: 'Główne liczniki odrzuceń sprzętowych Cloud Scale ASIC',
          detail: 'Rejestry Tahoe/Cloud Scale zliczają odrzucenia: **Unknown VNI** (VNI nieobecne pod `nve1`), **Unknown NVE Peer / RPF Fail** (`Outer SIP` brak w tablicy peerów), **RMAC Mismatch** (`Inner DMAC != local RMAC` na L3VNI), **Invalid VXLAN Flag** (`I=0`), **Inner TTL <= 1** oraz **Split-Horizon**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Split-Horizon i zapobieganie pętlom w sprzęcie',
          detail: 'VXLAN egzekwuje ścisłą regułę **data-plane split-horizon**: ramka zdekapsulowana z tunelu NVE NIGDY nie może zostać zalana ani ponownie przekazana do innego zdalnego peera NVE w tym samym L2VNI (poza dedykowanymi bramami Multi-Site Border Gateway).'
        },
        {
          title: 'Interakcje vPC Peer-Link i dekapsulacji NVE',
          detail: 'W parze vPC VTEP, jeśli Peer A zdekapsuluje ruch unicast dla hosta typu orphan podłączonego tylko do Peer B, przekazuje go przez **vPC Peer-Link**; ruch BUM z NVE respektuje vPC split-horizon, aby nie duplikować pakietów do hostów dual-homed.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Na platformach Nexus 9300-EX/FX łączenie VXLAN z NAT/PBR lub niestandardowym podziałem TCAM (`hardware access-list tcam region`) może wyczerpać zasoby `ing-racl` lub `nve`, powodując ciche odrzucenia. Zawsze weryfikuj `show hardware access-list tcam region` przed wdrożeniem nowych funkcji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz bazowy wynik `show system internal access-list globals` oraz `checkpoint pre-pipeline-tcam` przed zmianą regionów TCAM lub powiązań `nve`. Zmiana podziału TCAM wymaga restartu przełącznika, więc przed wycofaniem zdrenować należy ruch BGP na sąsiedni węzeł.'
        },
          'Wycofanie (rollback): przywróć parametry enkapsulacji VXLAN NVE lub portu UDP z zapisanego punktu kontrolnego NX-OS, monitorując liczniki Giants na Spine.'
        ],
      cliTitles: [
        'Inspekcja NVE VNI, peerów, RMAC i sprzętowych przyległości tunelowych (Simulated evidence)',
        'Sprawdzenie liczników VXLAN oraz rejestrów odrzuceń Cloud Scale ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve peers detail` wyświetla każdego zdalnego peera VTEP w stanie `Up` z wyuczonym `Router-MAC` (`00fe.c801.1234`), `show interface nve 1 counters` wykazuje przyrost pakietów RX/TX, a `show hardware internal tah counters` raportuje zero błędów `VXLAN_DROP` / `RMAC_MISMATCH`.',
      comparisonTable: {
        title: 'Potok Cloud Scale ASIC: mostkowanie L2VNI vs Symmetric IRB L3VNI',
        headers: ['Etap potoku', 'Enkap/Dekap L2VNI', 'Enkap/Dekap L3VNI'],
        rows: [
          ['Wyzwalacz wejściowy', 'Inner DMAC != Anycast vMAC', 'Inner DMAC == Anycast vMAC'],
          ['Tablica wyszukiwania wejściowa', 'BD + Inner DMAC -> zdalny VTEP', 'VRF + Inner DIP -> VTEP + RMAC'],
          ['Zmiana nagłówka wewnętrznego', 'Usunięto 802.1Q; MAC i TTL bez zmian', 'Inner SMAC=Local RMAC, DMAC=Remote RMAC, TTL-1'],
          ['Wyszukanie VNI na wyjściu', 'VNI -> Bridge Domain (BD)', 'VNI -> Tenant VRF (`associate-vrf`)'],
          ['Walidacja i akcja wyjściowa', 'Wyszukanie MAC w BD -> port / vPC', 'Sprawdzenie Inner DMAC == Local RMAC -> VRF -> TTL-1']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch L2VNI między Leaf 1 i Leaf 2 działa poprawnie, ale ruch między podsieciami L3VNI jest po cichu odrzucany na Leaf 2',
          causes: [
            'Leaf 1 kapsułkuje pakiety L3VNI ze starym lub błędnym `Inner DMAC` (RMAC mismatch) po wymianie Leaf 2 albo błędzie vPC RMAC.',
            'Dla L3VNI (`vlan 901` / `vn-segment 50001`) brakuje `member vni 50001 associate-vrf` pod `interface nve1` lub `vni 50001` w `vrf context` na Leaf 2.'
          ],
          resolution: [
            'Porównaj `Router-MAC` w `show nve peers detail` na Leaf 1 z `show nve interface nve 1 detail` na Leaf 2.',
            'Sprawdź `show bgp l2vpn evpn` pod kątem extended community `Router MAC` i potwierdź stan `Up` dla `member vni 50001 associate-vrf`.'
          ]
        },
        {
          symptom: 'Wyjściowy VTEP odrzuca pakiety VXLAN z nowego Leafa z błędem `NVE_PEER_NOT_FOUND`',
          causes: [
            'Leaf odbierający nie odebrał lub nie zainstalował trasy EVPN Type-3/Type-2/Type-5, przez co `Outer SIP` brakuje w tablicy peerów NVE.',
            'Zdalny Leaf wysyła ruch z podstawowego `loopback1` IP, podczas gdy EVPN ogłasza wtórny vPC Anycast VIP.'
          ],
          resolution: [
            'Uruchom `show nve peers` na Leafie odbierającym i potwierdź dokładny `Outer SIP` na liście `Up`.',
            'Zweryfikuj `interface loopback1` i atrybuty `next-hop` w EVPN, aby ujednolicić adres źródłowy VTEP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie potoku Cloud Scale ASIC i liczników odrzuceń',
        objectives: [
          'Zmapować wszystkie sprzętowe tablice wyszukiwania podczas przekazywania L2VNI i L3VNI',
          'Powiązać stan RMAC z `show nve peers detail` z licznikami odrzuceń ASIC'
        ],
        steps: [
          'Prześledź pakiet wchodzący na Leaf-1 Ethernet1/1 (`VLAN 10`) do hosta na Leaf-2 (`VLAN 20`) przez 5 etapów sprzętowych: klasyfikacja, wyszukanie w VRF, przepisanie RMAC, enkapsulacja NVE i dekapsulacja na Leaf-2.',
          'Wskaż, która tablica zawiedzie i który licznik wzrośnie dla błędów: (a) brak `member vni 50001 associate-vrf`, (b) błędny `Router-MAC` w EVPN Type-5, (c) flaga `I=0`.',
          'Pokaż za pomocą `show interface nve 1 counters` i `show nve peers detail`, jak operator rozdziela awarie enkapsulacji od dekapsulacji.'
        ]
      },
      interviewQA: [
        {
          q: 'Co w układzie Cloud Scale ASIC na Cisco Nexus 9000 wyzwala enkapsulację L3VNI zamiast L2VNI?',
          a: 'B1-B2: Gdy wewnętrzny docelowy MAC pakietu pasuje do adresu Anycast Gateway MAC przełącznika, ASIC wykonuje routing przez L3VNI zamiast mostkowania przez L2VNI. Szczegóły Senior: Podczas klasyfikacji wejściowej ASIC porównuje `DMAC` ramki z Anycast `vMAC` SVI. Brak dopasowania uruchamia wyszukanie w BD (`L2VNI`), a trafienie uruchamia routing L3 w VRF najemcy z wyborem zdalnego VTEP, `RMAC` i `L3VNI`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Cloud Scale ASIC podczas dekapsulacji VXLAN weryfikuje `Outer SIP` pakietu względem tablicy wyuczonych peerów NVE?',
          a: 'B1-B2: Aby wyłącznie znane VTEP fabryki mogły wprowadzać kapsułkowany ruch do segmentów najemców. Szczegóły Senior: Walidacja `Outer SIP` względem sprzętowej tablicy peerów NVE (zasilanej przez BGP EVPN Type-2/3/5 lub statycznie) blokuje spoofing i wstrzykiwanie ramek z underlayu; nierozpoznane źródła podbijają liczniki odrzuceń.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaką rolę pełni Router MAC (RMAC) przy dekapsulacji L3VNI na wyjściowym VTEP?',
          a: 'B1-B2: Potwierdza, że pakiet został zroutowany właśnie do tego VTEP w celu przekazania L3 w VRF najemcy. Szczegóły Senior: Leaf 1 ustawia `Inner SMAC = Leaf 1 RMAC` i `Inner DMAC = Leaf 2 RMAC` z extended community EVPN. Po dekapsulacji L3VNI układ ASIC Leaf 2 sprawdza `Inner DMAC == Leaf 2 RMAC` przed wyszukaniem w VRF; niezgodność powoduje odrzucenie w sprzęcie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ramka zdekapsulowana z VXLAN podlega regule split-horizon i nigdy nie może zostać ponownie skapsułkowana do innego peera NVE w standardowej fabryce EVPN?',
          a: 'B1-B2: Ponowna enkapsulacja ruchu z overlay z powrotem do overlay stworzyłaby nieskończone pętle przekazywania. Szczegóły Senior: VXLAN nie utrzymuje STP w warstwie overlay i polega na pełnej siatce VTEP oraz sprzętowym split-horizon: ramki z portu NVE mogą wyjść wyłącznie przez lokalne porty dostępu lub vPC, z wyjątkiem dedykowanych bram Multi-Site Border Gateway.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-dp-exact-mtu-overhead
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-exact-mtu-overhead',
    {
      title: 'Точні розрахунки оверхеду та MTU VXLAN: IPv4 проти IPv6, внутрішній/зовнішній 802.1Q, FCS і Ethernet проти IP MTU',
      designBrief:
        'Зруйнуйте небезпечний міф про єдину універсальну цифру оверхеду VXLAN. Порахуйте точні байтові бюджети для IPv4 проти IPv6 underlay, знятого проти збереженого 802.1Q, зовнішніх тегів 802.1Q, FCS, стекінгу IPsec/GRE та Ethernet L2 MTU проти IP MTU.',
      overview:
        'Твердження «оверхед VXLAN завжди дорівнює 50 байтам» — це небезпечне спрощення, що ламає продуктивні мережі. Точний розмір залежить від того, **які рівні інкапсуляції присутні у дроті** і **що ви вимірюєте: IP MTU чи розмір кадру Ethernet L2**. Тенантний `1500B` IP-пакет потребує **`1550B` IP MTU** на нетегованому IPv4 underlay, **`1554B`** зі збереженим внутрішнім 802.1Q, **`1570B`–`1574B`** на IPv6 underlay і ще більше при додаванні зовнішнього 802.1Q, FCS, GRE чи IPsec.',
      keyConcepts: [
        {
          term: 'Побайтова розбивка кожного заголовка',
          detail: 'Рахуйте кожен компонент окремо: **Outer Ethernet** = `14B` (або `18B` із зовнішнім 802.1Q тегом); **Outer IP** = `20B` (IPv4) проти `40B` (IPv6); **Outer UDP** = `8B`; **VXLAN** = `8B`; **Inner Ethernet** = `14B` (знятий 802.1Q) або `18B` (`dot1q-tunnel`); **Outer FCS** = `4B` (у дроті, поза IP MTU). Внутрішній 4B FCS знімається на вході.'
        },
        {
          term: 'Стандартний IPv4 Underlay: 50B оверхеду IP MTU (54B/68B у дроті L2)',
          detail: 'Для `1500B` IP-пакета хоста (стандартний VLAN-to-VNI, IPv4): Inner Frame (без FCS) = `14B + 1500B = 1514B`. Додаємо `8B` VXLAN + `8B` UDP + `20B` Outer IPv4 = **`1550B` Underlay IP MTU** (`+50B` до `1500B`). Додаємо `14B` Outer Eth = **`1564B` L2** (`1568B` із зовнішнім 802.1Q; **`1572B`** у дроті з `4B` FCS).'
        },
        {
          term: 'Варіації Outer IPv6 та внутрішнього/зовнішнього 802.1Q (54B, 70B, 74B+)',
          detail: '1) **IPv4 + збережений внутрішній 802.1Q (`dot1q-tunnel`)**: `20 + 8 + 8 + 18 = 54B` -> `1554B` IP MTU. 2) **IPv6 Underlay (знятий VLAN)**: `40 + 8 + 8 + 14 = 70B` -> `1570B` IP MTU (`1584B` L2 без FCS). 3) **IPv6 + внутрішній 802.1Q**: `40 + 8 + 8 + 18 = 74B` -> `1574B` IP MTU. 4) **Стекінг DCI (VXLAN поверх GRE/IPsec)**: додавайте `4B`–`8B` (GRE) та `~50B`–`73B` (IPsec ESP).'
        },
        {
          term: 'Ethernet L2 MTU проти IP MTU на Cisco Nexus 9000',
          detail: '**Ethernet L2 MTU** обмежує корисне навантаження кадру L2, тоді як **IP MTU** визначає максимальний L3-пакет. На Nexus 9000 `system jumbomtu 9216` вмикає jumbo-комутацію глобально, а `mtu 9216` на маршрутизованих інтерфейсах underlay встановлює IP та L2 MTU до `9216B` — комфортно вміщуючи `9000B` тенантні jumbo-кадри (`9050B` IPv4 / `9070B` IPv6).'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому Underlay IP MTU має перевищувати Tenant IP MTU + оверхед',
          detail: 'Оскільки пакети VXLAN НЕ МОЖНА фрагментувати (RFC 7348), кожен L3-інтерфейс underlay (аплінки Leaf/Spine, сабінтерфейси, DCI WAN) повинен мати IP MTU >= `Tenant_Max_IP_MTU + Encap_Overhead`. Для `1500B` безпечний мінімум `1600B` (або `9216B` у ЦОД), для `9000B` — `9216B`.'
        },
        {
          title: 'Пастки обліку MTU у різних вендорів (Cisco проти операторів/Linux)',
          detail: 'У NX-OS `mtu 9216` на L3-порту задає IP MTU `9216`. У Linux `mtu 1500` не включає 14B Ethernet, тоді як деякі WAN-оператори вказують ліміт L2 включно з FCS (`1518`/`1522`). Завжди тестуйте реальний L3-шлях командою `ping ... df-bit`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `9000B` jumbo на серверах і SVI, якщо аплінки Spine-Leaf чи DCI WAN залишились на `1500B` або `1550B`. Так само додавання 802.1Q чи IPsec поверх наявного `1550B` каналу DCI тихо відкидає 1500B пакети.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `system jumbomtu` чи інтерфейсного `mtu` збережіть `checkpoint pre-mtu-change`. Невідповідність MTU на лінку OSPF/IS-IS блокує суміжність, тому змінюйте обидва боки узгоджено або виконуйте `rollback running-config checkpoint pre-mtu-change`.'
        }
      ],
      cliTitles: [
        'Налаштування Jumbo MTU для underlay і тенантів на Nexus 9000 (Simulated evidence)',
        'Перевірка точного Path MTU у underlay за допомогою пінга з DF-бітом (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 | include MTU` звітує `MTU 9216 bytes`, а `ping 10.255.0.12 source 10.255.0.11 packet-size 9216 df-bit` повертає 5/5 відповідей, підтверджуючи безперешкодний транспорт `1500B` і `9000B` пакетів в IPv4 та IPv6 VXLAN.',
      comparisonTable: {
        title: 'Точна матриця оверхеду VXLAN для 1500B IP-пакета хоста (без єдиного універсального числа)',
        headers: ['Варіант інкапсуляції', 'Заголовки понад Inner IP', 'Мін. Underlay IP MTU', 'Мін. Outer L2 (без / з 4B FCS)'],
        rows: [
          ['IPv4 Underlay + без зовн. 802.1Q + знятий VLAN', '20 IP + 8 UDP + 8 VXLAN + 14 Inner Eth = +50B', '1550 B', '1564 B / 1568 B'],
          ['IPv4 Underlay + зовн. 802.1Q + знятий VLAN', '20 IP + 8 UDP + 8 VXLAN + 14 Inner Eth = +50B IP (+4B L2)', '1550 B', '1568 B / 1572 B'],
          ['IPv4 Underlay + збережений внутр. 802.1Q (`dot1q-tunnel`)', '20 IP + 8 UDP + 8 VXLAN + 18 Inner Eth = +54B', '1554 B', '1568 B (без зовн. 802.1Q) / 1576 B (з 802.1Q + FCS)'],
          ['IPv6 Underlay + без зовн. 802.1Q + знятий VLAN', '40 IPv6 + 8 UDP + 8 VXLAN + 14 Inner Eth = +70B', '1570 B', '1584 B / 1588 B'],
          ['IPv6 Underlay + збережений внутр. 802.1Q (`dot1q-tunnel`)', '40 IPv6 + 8 UDP + 8 VXLAN + 18 Inner Eth = +74B', '1574 B', '1588 B / 1592 B'],
          ['IPv4 Underlay + VXLAN + IPsec ESP (AES-GCM-256 Tunnel)', '+50B VXLAN + ~50–64B ESP/Outer IP', '~1600–1614 B', '~1614–1632 B']
        ]
      },
      troubleshooting: [
        {
          symptom: 'DCI-лінк із `ip mtu 1550` пропускає звичайний трафік, доки не вмикають `dot1q-tunnel` або IPv6 underlay — після чого великі пакети зникають',
          causes: [
            'Інженер вважав `50B` універсальною константою; збереження 802.1Q додало `+4B` (`1554B`), а перехід на IPv6 underlay додав `+20B` (`1570B`).',
            'Операторський канал Ethernet, обмежений `1564B` L2, відкидає `1568B` кадри після додавання зовнішнього 802.1Q тега.'
          ],
          resolution: [
            'Перерахуйте повний бюджет байтів із урахуванням версії Outer IP, внутрішніх/зовнішніх 802.1Q та IPsec/GRE.',
            'Підніміть MTU каналу DCI/underlay до `>= 1650` (або `9216` у ЦОД) чи обмежте TCP MSS (`ip tcp adjust-mss`) при жорсткому `1500B` WAN.'
          ]
        },
        {
          symptom: 'Суміжність OSPF між Leaf і Spine застрягає у стані `EXSTART` після встановлення `mtu 9216` лише на Leaf',
          causes: [
            'Пакети OSPF DBD звіряють MTU інтерфейсу; `9216` на Leaf не збігається з `1500` на Spine.',
            'Сабінтерфейс 802.1Q не успадкував `mtu 9216` від фізичного порту.'
          ],
          resolution: [
            'Задайте ідентичне `mtu 9216` на обох кінцях кожного P2P-інтерфейсу Spine-Leaf.',
            'Перевірте `show ip ospf neighbors detail` та `show interface | include MTU`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Калькулятор бюджету MTU VXLAN для різних стеків',
        objectives: [
          'Обчислити точний Underlay IP MTU та розмір L2-кадру у дроті для 4 стеків VXLAN',
          'Перевірити запас jumbo MTU пінгами з `df-bit`'
        ],
        steps: [
          'Порахуйте мінімальний Underlay IP MTU та повний розмір у дроті (включно з 4B FCS) для `9000B` jumbo IP-пакета у стеках: (а) IPv4 + знятий VLAN, (б) IPv4 + `dot1q-tunnel`, (в) IPv6 + знятий VLAN.',
          'Поясніть, чому сабінтерфейс `Ethernet1/49.10` із `mtu 1550` може втрачати трафік на каналі оператора з L2-лімітом `1564B` (порахуйте 4B зовнішній тег 802.1Q!).',
          'Виконайте `ping <remote-vtep> packet-size <size> df-bit` для `1550`, `1570` та `9216`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому хибно стверджувати, що «оверхед VXLAN завжди дорівнює 50 байтам»?',
          a: 'B1-B2: Тому що 50 байтів стосуються лише IPv4 зі знятим внутрішнім VLAN-тегом; IPv6, збережені теги 802.1Q, зовнішні теги та IPsec збільшують накладні витрати. Деталі Senior: `50B` = `20B Outer IPv4 + 8B UDP + 8B VXLAN + 14B Inner Eth`. Збереження внутрішнього 802.1Q дає `54B`; IPv6 underlay — `70B` (`74B` з 802.1Q); зовнішній 802.1Q додає `+4B` до кадру L2; а GRE/IPsec додають ще `50B–73B`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Які точні значення Underlay IP MTU та повного розміру L2-кадру у дроті (з FCS) потрібні для 1500-байтного IPv4-пакета хоста в стандартному VXLAN?',
          a: 'B1-B2: Underlay потребує щонайменше 1550 байтів IP MTU, а повний Ethernet-кадр у дроті з FCS становить 1568 байтів. Деталі Senior: Внутрішній кадр без FCS = `1500 + 14 = 1514B`. Додаємо `8B VXLAN + 8B UDP + 20B Outer IPv4` = `1550B` Underlay IP MTU. Додаємо `14B Outer Eth` = `1564B`, плюс `4B Outer FCS` = `1568B` у дроті.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У чому різниця між Ethernet L2 MTU та IP MTU під час проєктування VXLAN поверх 802.1Q WAN-каналу?',
          a: 'B1-B2: IP MTU обмежує лише L3 IP-пакет, тоді як Ethernet L2 MTU має вмістити ще й зовнішній заголовок Ethernet і теги 802.1Q. Деталі Senior: На L3-сабінтерфейсі 802.1Q пакет `1550B` вимагає `1550B` IP MTU, але `14B Outer Eth + 4B Outer 802.1Q` потребують `1568B` L2-прохідності (`1572B` із FCS). Якщо оператор обмежує L2 на `1564B`, пакети губитимуться.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому проєкти на Cisco Nexus 9000 Spine-Leaf стандартизують `mtu 9216`, а не ставлять рівно `mtu 1550` чи `1600`?',
          a: 'B1-B2: Єдине налаштування `mtu 9216` покриває і стандартні 1500B пакети, і 9000B jumbo-кадри із запасом під IPv6 та додаткові заголовки. Деталі Senior: Cloud Scale ASIC комутують 9216B без деградації. Стандартизація `9216` усуває крихкі перерахунки байтів, якщо згодом знадобляться `9000B` NFS/iSCSI/vMotion (`9050B` IPv4 / `9070B` IPv6), Q-in-VNI або IPv6 underlay.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Dokładne obliczenia narzutu i MTU VXLAN: IPv4 vs IPv6, wewnętrzny/zewnętrzny 802.1Q, FCS oraz Ethernet vs IP MTU',
      designBrief:
        'Obal niebezpieczny mit jednej uniwersalnej wartości narzutu VXLAN. Policz dokładne budżety bajtowe dla underlayu IPv4 vs IPv6, usuniętego vs zachowanego 802.1Q, zewnętrznych tagów 802.1Q, FCS, stosowania IPsec/GRE oraz Ethernet L2 MTU vs IP MTU.',
      overview:
        'Stwierdzenie „narzut VXLAN to zawsze 50 bajtów” jest skrótem myślowym, który psuje sieci produkcyjne. Dokładny narzut zależy od **warstw enkapsulacji obecnych na łączu** oraz od tego, **czy mierzysz IP MTU, czy rozmiar ramki Ethernet L2**. Pakiet najemcy `1500B` wymaga **`1550B` IP MTU** w nietagowanym underlayu IPv4, **`1554B`** przy zachowanym wewnętrznym 802.1Q, **`1570B`–`1574B`** w underlayu IPv6 i jeszcze więcej przy zewnętrznym 802.1Q, FCS, GRE lub IPsec.',
      keyConcepts: [
        {
          term: 'Rozbicie bajt po bajcie każdego nagłówka',
          detail: 'Licz każdy element osobno: **Outer Ethernet** = `14B` (lub `18B` z zewnętrznym tagiem 802.1Q); **Outer IP** = `20B` (IPv4) vs `40B` (IPv6); **Outer UDP** = `8B`; **VXLAN** = `8B`; **Inner Ethernet** = `14B` (usunięty 802.1Q) lub `18B` (`dot1q-tunnel`); **Outer FCS** = `4B` (na łączu, poza IP MTU). Wewnętrzny 4B FCS jest usuwany na wejściu.'
        },
        {
          term: 'Standardowy underlay IPv4: 50B narzutu IP MTU (54B/68B w L2)',
          detail: 'Dla pakietu IP `1500B` hosta (standard VLAN-to-VNI, IPv4): Inner Frame (bez FCS) = `14B + 1500B = 1514B`. Dodajemy `8B` VXLAN + `8B` UDP + `20B` Outer IPv4 = **`1550B` Underlay IP MTU** (`+50B` ponad `1500B`). Dodajemy `14B` Outer Eth = **`1564B` L2** (`1568B` z zewnętrznym 802.1Q; **`1572B`** w przewodzie z `4B` FCS).'
        },
        {
          term: 'Warianty Outer IPv6 oraz wewnętrznego/zewnętrznego 802.1Q (54B, 70B, 74B+)',
          detail: '1) **IPv4 + zachowany wewnętrzny 802.1Q (`dot1q-tunnel`)**: `20 + 8 + 8 + 18 = 54B` -> `1554B` IP MTU. 2) **IPv6 Underlay (usunięty VLAN)**: `40 + 8 + 8 + 14 = 70B` -> `1570B` IP MTU (`1584B` L2 bez FCS). 3) **IPv6 + wewnętrzny 802.1Q**: `40 + 8 + 8 + 18 = 74B` -> `1574B` IP MTU. 4) **Stos DCI (VXLAN nad GRE/IPsec)**: dodaj `4B`–`8B` (GRE) oraz `~50B`–`73B` (IPsec ESP).'
        },
        {
          term: 'Ethernet L2 MTU vs IP MTU na Cisco Nexus 9000',
          detail: '**Ethernet L2 MTU** określa maksymalny ładunek ramki L2, a **IP MTU** ogranicza pakiet L3 IP. Na Nexus 9000 `system jumbomtu 9216` włącza obsługę jumbo globalnie, a `mtu 9216` na routowanych interfejsach underlay ustawia IP oraz L2 MTU na `9216B` — swobodnie mieszcząc ramki jumbo `9000B` (`9050B` IPv4 / `9070B` IPv6).'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego Underlay IP MTU musi przewyższać Tenant IP MTU + narzut',
          detail: 'Ponieważ pakietów VXLAN NIE WOLNO fragmentować (RFC 7348), każdy interfejs L3 underlayu (uplinki Leaf/Spine, subinterfejsy, łącza DCI WAN) musi mieć IP MTU >= `Tenant_Max_IP_MTU + Encap_Overhead`. Dla `1500B` bezpieczne minimum to `1600B` (lub `9216B` w DC), a dla `9000B` — `9216B`.'
        },
        {
          title: 'Pułapki liczenia MTU u różnych dostawców (Cisco vs operatorzy/Linux)',
          detail: 'W NX-OS `mtu 9216` na porcie routowanym ustawia IP MTU `9216`. W Linuksie `mtu 1500` wyklucza 14B Ethernet, podczas gdy część operatorów WAN podaje limit ramki L2 wraz z FCS (`1518`/`1522`). Zawsze sprawdzaj realną ścieżkę L3 poleceniem `ping ... df-bit`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj jumbo `9000B` na serwerach i SVI, gdy łącza Spine-Leaf lub DCI WAN pozostają na `1500B` albo `1550B`. Również dodanie 802.1Q lub IPsec nad istniejącym łączem DCI `1550B` po cichu odrzuca pakiety 1500B.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `system jumbomtu` lub interfejsowego `mtu` zapisz `checkpoint pre-mtu-change`. Rozbieżność MTU na łączu OSPF/IS-IS blokuje sąsiedztwo, więc zmieniaj oba końce równolegle albo przywróć stan przez `rollback running-config checkpoint pre-mtu-change`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Jumbo MTU dla underlayu i najemców na Nexus 9000 (Simulated evidence)',
        'Weryfikacja dokładnego Path MTU w underlayu przez ping z bitem DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 | include MTU` raportuje `MTU 9216 bytes`, a `ping 10.255.0.12 source 10.255.0.11 packet-size 9216 df-bit` daje 5/5 odpowiedzi, potwierdzając bezfragmentacyjny transport ramek `1500B` i `9000B` w enkapsulacji IPv4 oraz IPv6 VXLAN.',
      comparisonTable: {
        title: 'Dokładna macierz narzutu VXLAN dla pakietu IP `1500B` hosta (brak jednej stałej wartości)',
        headers: ['Wariant enkapsulacji', 'Nagłówki ponad Inner IP', 'Min. Underlay IP MTU', 'Min. Outer L2 (bez / z 4B FCS)'],
        rows: [
          ['IPv4 Underlay + bez zewn. 802.1Q + usunięty VLAN', '20 IP + 8 UDP + 8 VXLAN + 14 Inner Eth = +50B', '1550 B', '1564 B / 1568 B'],
          ['IPv4 Underlay + zewn. 802.1Q + usunięty VLAN', '20 IP + 8 UDP + 8 VXLAN + 14 Inner Eth = +50B IP (+4B L2)', '1550 B', '1568 B / 1572 B'],
          ['IPv4 Underlay + zachowany wewn. 802.1Q (`dot1q-tunnel`)', '20 IP + 8 UDP + 8 VXLAN + 18 Inner Eth = +54B', '1554 B', '1568 B (bez zewn. 802.1Q) / 1576 B (z 802.1Q + FCS)'],
          ['IPv6 Underlay + bez zewn. 802.1Q + usunięty VLAN', '40 IPv6 + 8 UDP + 8 VXLAN + 14 Inner Eth = +70B', '1570 B', '1584 B / 1588 B'],
          ['IPv6 Underlay + zachowany wewn. 802.1Q (`dot1q-tunnel`)', '40 IPv6 + 8 UDP + 8 VXLAN + 18 Inner Eth = +74B', '1574 B', '1588 B / 1592 B'],
          ['IPv4 Underlay + VXLAN + IPsec ESP (AES-GCM-256 Tunnel)', '+50B VXLAN + ~50–64B ESP/Outer IP', '~1600–1614 B', '~1614–1632 B']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Łącze DCI z `ip mtu 1550` działa poprawnie, dopóki nie zostanie włączony `dot1q-tunnel` lub underlay IPv6 — wtedy duże pakiety znikają',
          causes: [
            'Inżynier traktował `50B` jako niezmienną stałą; zachowanie 802.1Q dodało `+4B` (`1554B`), a przejście na underlay IPv6 dodało `+20B` (`1570B`).',
            'Łącze Ethernet operatora z limitem `1564B` L2 odrzuca ramki `1568B` po dodaniu zewnętrznego tagu 802.1Q.'
          ],
          resolution: [
            'Przelicz pełny budżet bajtów z uwzględnieniem wersji Outer IP, wewnętrznych/zewnętrznych 802.1Q oraz IPsec/GRE.',
            'Podnieś MTU łącza DCI/underlay do `>= 1650` (lub `9216` w DC) albo ogranicz TCP MSS (`ip tcp adjust-mss`) przy twardym limicie `1500B` WAN.'
          ]
        },
        {
          symptom: 'Sąsiedztwo OSPF między Leaf a Spine zatrzymuje się w stanie `EXSTART` po podniesieniu `mtu 9216` wyłącznie po stronie Leaf',
          causes: [
            'Pakiety OSPF DBD wymieniają MTU interfejsu; `9216` na Leaf nie zgadza się z `1500` na Spine.',
            'Subinterfejs 802.1Q nie odziedziczył `mtu 9216` po interfejsie fizycznym.'
          ],
          resolution: [
            'Skonfiguruj identyczne `mtu 9216` po obu stronach każdego łącza P2P Spine-Leaf.',
            'Zweryfikuj `show ip ospf neighbors detail` oraz `show interface | include MTU`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalkulator budżetu MTU VXLAN dla różnych stosów',
        objectives: [
          'Obliczyć dokładne Underlay IP MTU i rozmiar ramki L2 w przewodzie dla 4 stosów VXLAN',
          'Zweryfikować zapas jumbo MTU za pomocą pingów z `df-bit`'
        ],
        steps: [
          'Oblicz minimalne Underlay IP MTU oraz całkowity rozmiar w przewodzie (wraz z 4B FCS) dla pakietu jumbo `9000B` w stosach: (a) IPv4 + usunięty VLAN, (b) IPv4 + `dot1q-tunnel`, (c) IPv6 + usunięty VLAN.',
          'Wyjaśnij, dlaczego subinterfejs `Ethernet1/49.10` z `mtu 1550` może gubić ruch na łączu operatorskim o limicie L2 `1564B` (policz 4B zewnętrzny tag 802.1Q!).',
          'Wykonaj `ping <remote-vtep> packet-size <size> df-bit` dla `1550`, `1570` i `9216`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego twierdzenie, że „narzut VXLAN to zawsze 50 bajtów”, jest nieprecyzyjne?',
          a: 'B1-B2: Ponieważ 50 bajtów dotyczy tylko IPv4 z usuniętym wewnętrznym tagiem VLAN; IPv6, zachowane tagi 802.1Q, tagi zewnętrzne oraz IPsec zwiększają narzut. Szczegóły Senior: `50B` = `20B Outer IPv4 + 8B UDP + 8B VXLAN + 14B Inner Eth`. Zachowanie wewnętrznego 802.1Q daje `54B`; underlay IPv6 — `70B` (`74B` z 802.1Q); zewnętrzny 802.1Q dodaje `+4B` do ramki L2; a GRE/IPsec kolejne `50B–73B`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie dokładne wartości Underlay IP MTU i rozmiaru ramki L2 w przewodzie (z FCS) są wymagane dla pakietu IPv4 1500B w standardowym VXLAN?',
          a: 'B1-B2: Underlay potrzebuje minimum 1550 bajtów IP MTU, a pełna ramka Ethernet z FCS na łączu ma 1568 bajtów. Szczegóły Senior: Ramka wewnętrzna bez FCS = `1500 + 14 = 1514B`. Dodanie `8B VXLAN + 8B UDP + 20B Outer IPv4` daje `1550B` Underlay IP MTU. Dodanie `14B Outer Eth` daje `1564B`, plus `4B Outer FCS` = `1568B` w przewodzie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest różnica między Ethernet L2 MTU a IP MTU podczas wymiarowania VXLAN nad łączem 802.1Q WAN?',
          a: 'B1-B2: IP MTU ogranicza pakiet L3 IP, natomiast Ethernet L2 MTU musi dodatkowo pomieścić zewnętrzny nagłówek Ethernet i tagi 802.1Q. Szczegóły Senior: Na subinterfejsie 802.1Q pakiet `1550B` wymaga `1550B` IP MTU, lecz `14B Outer Eth + 4B Outer 802.1Q` wymaga `1568B` przepustowości L2 (`1572B` z FCS). Jeśli łącze operatorskie tnie L2 na `1564B`, pakiety będą odrzucane.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego projekty Cisco Nexus 9000 Spine-Leaf standaryzują `mtu 9216`, zamiast ustawiać dokładnie `mtu 1550` lub `1600`?',
          a: 'B1-B2: Jednorazowe ustawienie `mtu 9216` obsługuje zarówno standardowe pakiety 1500B, jak i ramki jumbo 9000B z zapasem dla IPv6 i kolejnych tuneli. Szczegóły Senior: Układy Cloud Scale ASIC przełączają ramki 9216B z pełną prędkością bez spadku wydajności. Standaryzacja na `9216` eliminuje ryzyko przy późniejszym włączaniu `9000B` NFS/iSCSI/vMotion (`9050B` IPv4 / `9070B` IPv6), Q-in-VNI lub underlayu IPv6.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-dp-same-vni-flows
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-same-vni-flows',
    {
      title: 'Трасування потоків пакетів: локальна комутація на одному Leaf проти віддаленого L2VNI-бриджингу',
      designBrief:
        'Простежте точні заголовки пакетів «До», «У дорозі» та «Після» для трафіку в одній підмережі й одному VNI: як для локальної комутації на Leaf (без VXLAN), так і для віддаленого VXLAN L2VNI-бриджингу через Spine.',
      overview:
        'Коли Host A (`10.10.10.11/24`, `MAC-A`) надсилає трафік до Host B (`10.10.10.12/24`, `MAC-B`) у **тій самій підмережі та VLAN 10 (`L2VNI 10010`)**, площина даних виконує чистий **Layer 2 бриджинг**. Якщо обидва хости підключені до **одного Leaf**, інкапсуляція VXLAN узагалі не відбувається; якщо до **різних Leaf**, Leaf 1 інкапсулює незмінний внутрішній кадр Ethernet у `L2VNI 10010`, а Leaf 2 комутує його локально.',
      keyConcepts: [
        {
          term: 'Сценарій 1: Той самий VNI + той самий Leaf (локальна L2-комутація)',
          detail: 'Host A (`Eth1/1`, `VLAN 10`) -> Host B (`Eth1/2`, `VLAN 10`) на Leaf 1. **До (вхід)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `SIP=10.10.10.11`, `DIP=10.10.10.12`, `TTL=64`. **Конвеєр Leaf-1**: пошук MAC у локальному BD `10` знаходить `Eth1/2`. **Після (вихід)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64` (без змін!). Нуль VXLAN, нуль NVE, нуль хопів через Spine.'
        },
        {
          term: 'Сценарій 2: Той самий VNI + віддалений Leaf (L2VNI-бриджинг) — вхід',
          detail: 'Host A (Leaf 1, `10.255.0.11`) -> Host B (Leaf 2, `10.255.0.12`) у `L2VNI 10010`. **До**: `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64`. Leaf 1 знаходить `MAC-B` у BD `10` за NVE-піром `10.255.0.12` (з EVPN Type-2), знімає 802.1Q і внутрішній FCS та інкапсулює.'
        },
        {
          term: 'Сценарій 2: У дорозі через Spine (пакет VXLAN L2VNI)',
          detail: '**У дорозі (Leaf 1 -> Spine 1)**: `Outer Eth: Leaf1_MAC -> Spine1_MAC` | `Outer IP: 10.255.0.11 -> 10.255.0.12 (TTL 255, Proto 17)` | `Outer UDP: sport=53412, dport=4789` | `VXLAN: I=1 (0x08), VNI=10010` | `Inner Eth: MAC-A -> MAC-B` | `Inner IP: TTL 64`. Spine 1 переписує Outer Eth і зменшує **Outer TTL (`255 -> 254`)**; Inner MAC і **Inner TTL (`64`) залишаються незмінними**.'
        },
        {
          term: 'Сценарій 2: Вихідна декапсуляція та доставка на Leaf 2',
          detail: '**Після (вихід Leaf 2)**: Leaf 2 перевіряє Outer DMAC, Outer DIP == `10.255.0.12`, UDP `4789`, `I=1`, знаходить `VNI 10010 -> BD 10`, знімає зовнішні заголовки, знаходить `MAC-B -> Eth1/5`, за потреби додає 802.1Q, обчислює новий FCS і доставляє `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64` до Host B.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому Inner TTL ніколи не зменшується при L2VNI-бриджингу',
          detail: 'Хоча пакет фізично пройшов через два комутатори Leaf та один маршрутизатор Spine, з погляду ОС тенанта Host A і Host B перебувають в одному широкомовному домені L2. Зменшується лише **Outer IP TTL**, а **Inner IP TTL** лишається незмінним (`64 -> 64`).'
        },
        {
          title: 'Локальна оптимізація в межах однієї пари vPC',
          detail: 'Якщо Host A і Host B підключені до однієї **пари vPC** (Leaf 1A і Leaf 1B), трафік, що потрапив на Leaf 1A для двопідключеного Host B, виходить прямо з локального vPC-порту Leaf 1A без перетину peer-link і без VXLAN; через L2 peer-link ідуть лише orphan-порти.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перш ніж покладатися на unicast L2VNI, перевірте наявність `MAC-B` із правильним VTEP у `show l2route evpn mac all`; за відсутності MAC потік перетворюється на BUM-заливання. Не вмикайте випадково local proxy-arp на SVI без вимоги мікросегментації.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною параметрів `vn-segment` чи навчання MAC на активному L2VNI збережіть `checkpoint pre-l2vni-flow` і базовий `show mac address-table vlan 10`. При втраті звʼязності виконайте `rollback running-config checkpoint pre-l2vni-flow`.'
        }
      ],
      cliTitles: [
        'Перевірка локального та віддаленого стану пересилання MAC в одному VNI (Simulated evidence)',
        'Інспекція суміжності L2VNI та апаратного програмування MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 10` показує `MAC-A` на локальному `Eth1/1` та `MAC-B` через `nve1(10.255.0.12)`, а `show nve vni 10010 detail` підтверджує `Type: L2`, `State: Up`, `BD: 10`.',
      comparisonTable: {
        title: 'Розбір потоку одного VNI: локальний Leaf проти віддаленого L2VNI-бриджингу',
        headers: ['Поле пакета / метрика', 'Той самий VNI + той самий Leaf (локально)', 'Той самий VNI + віддалений Leaf (у дорозі -> вихід)'],
        rows: [
          ['Додаються VXLAN / UDP / Outer IP?', 'Ні (локальна L2-комутація ASIC)', 'Так (Outer Eth + IP + UDP 4789 + VNI 10010)'],
          ['Inner SMAC / DMAC', 'MAC-A -> MAC-B (без змін)', 'MAC-A -> MAC-B (без змін наскрізно)'],
          ['Inner IP TTL', '64 -> 64 (не зменшується)', '64 -> 64 (не зменшується)'],
          ['Outer IP TTL', 'Не застосовується', '255 (Leaf-1) -> 254 (Spine-1) -> знято (Leaf-2)'],
          ['Обробка тега 802.1Q', 'Комутується згідно з режимом порту', 'Знято на Leaf-1; повторне тегування на транку Leaf-2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host A на Leaf 1 пінгує Host C на Leaf 1 (VLAN 10), але не може пропінгувати Host B на Leaf 2 (VLAN 10)',
          causes: [
            'MAC-адреса Host B (`MAC-B`) відсутня в `show mac address-table vlan 10` на Leaf 1 (відфільтрований маршрут EVPN Type-2 або розбіжність RT).',
            'Обмеження underlay MTU чи блокування UDP `4789` ламає інкапсульовані потоки, тоді як локальна комутація оминає underlay.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn route-type 2` та `show l2route evpn mac evi 10` на Leaf 1 для `MAC-B`.',
            'Звірте `show nve peers` і виконайте `ping <leaf2-vtep> source <leaf1-vtep> df-bit packet-size 1550`.'
          ]
        },
        {
          symptom: 'Пінги між Host A і Host B проходять, але `traceroute` не показує жодного проміжного хопа, що дивує операторів',
          causes: [
            'Очікувана поведінка L2VNI-бриджингу: Spine зменшують лише Outer IP TTL, не торкаючись Inner IP TTL.',
            'Оператор помилково очікував L3-декременту TTL на віддаленому L2-сегменті.'
          ],
          resolution: [
            'Переконайтеся, що обидва хости належать до однієї підмережі (`10.10.10.0/24`) і спільного `L2VNI 10010`.',
            'Поясніть, що збереження Inner TTL підтверджує чистий Layer 2 VXLAN-бриджинг; перевіряйте трафік через `show interface nve 1 counters`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Покроковий розбір L2VNI-пакета (До / У дорозі / Після)',
        objectives: [
          'Побудувати повні таблиці заголовків «До / У дорозі / Після» для локального та віддаленого L2-трафіку',
          'Перевірити програмування MAC EVPN Type-2 в NX-OS'
        ],
        steps: [
          'Host A (`10.10.10.11`, `0050.5600.000a`) на Leaf-1 (`Eth1/1`, `VLAN 10`) шле ICMP Echo Request (`TTL=64`) до Host B (`10.10.10.12`, `0050.5600.000b`) на Leaf-2 (`Eth1/5`, `VLAN 10`). Запишіть усі поля заголовків у 4 точках: (1) TX Host A, (2) Leaf-1 -> Spine-1, (3) Spine-1 -> Leaf-2, (4) Leaf-2 -> Host B.',
          'Позначте, які поля змінюються на кожному етапі, а які лишаються інваріантними.',
          'Порівняйте вивід `show mac address-table vlan 10` для локального Host C (`Eth1/2`) та віддаленого Host B (`nve1 10.255.0.12`).'
        ]
      },
      interviewQA: [
        {
          q: 'Чи відбувається інкапсуляція VXLAN, коли два сервери в одному VLAN та одній підмережі спілкуються на одному комутаторі Leaf?',
          a: 'B1-B2: Ні — комутатор перемикає кадр локально в апаратурі без жодної інкапсуляції VXLAN. Деталі Senior: Коли `MAC-A` і `MAC-B` розташовані на локальних портах одного Leaf 1 у `VLAN 10`, Cloud Scale ASIC знаходить `DMAC=MAC-B` прямо в локальному Bridge Domain і виводить кадр без залучення інтерфейсу NVE.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається з Inner SMAC, Inner DMAC та Inner IP TTL під час віддаленого L2VNI-бриджингу між двома Leaf?',
          a: 'B1-B2: Усі три поля залишаються абсолютно незмінними від сервера-джерела до сервера-отримувача. Деталі Senior: У режимі L2VNI фабрика поводиться як віртуальний дріт Ethernet: Leaf 1 знімає локальний 802.1Q, зберігає `Inner SMAC=MAC-A`, `Inner DMAC=MAC-B` і `Inner TTL=64`, а Spine змінюють лише зовнішні MAC та Outer TTL.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Звідки Leaf 1 дізнається, яку IP-адресу віддаленого VTEP підставити в `Outer DIP` для внутрішньопідмережевого unicast-кадру?',
          a: 'B1-B2: Зі своєї таблиці MAC-адрес, яку BGP EVPN заповнив IP-адресою VTEP віддаленого Leaf. Деталі Senior: Leaf 2 вивчає `MAC-B` локально та анонсує EVPN Route Type 2 із `MAC-B`, L2VNI та Next-Hop = Leaf 2 VTEP IP (`10.255.0.12`). Leaf 1 імпортує маршрут у `L2RIB` і програмує `MAC-B -> nve1 (10.255.0.12)` в ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому трафік між двома хостами в межах однієї стійки vPC зрідка все ж перетинає vPC peer-link замість прямого локального виходу чи VXLAN?',
          a: 'B1-B2: Лише тоді, коли цільовий хост є одиночним (orphan) і підключений тільки до одного з двох комутаторів vPC. Деталі Senior: Якщо Host B двопідключений, обидва вузли vPC мають локальний порт і доставляють трафік напряму. Якщо ж Host B — orphan-порт на Leaf 1B, кадри, що прийшли на Leaf 1A, перетинають L2 vPC peer-link без інкапсуляції VXLAN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Analiza przepływów pakietów: lokalne przełączanie w tym samym VNI vs zdalne mostkowanie L2VNI',
      designBrief:
        'Prześledź dokładne nagłówki pakietów „Przed”, „W tranzycie” i „Po” dla ruchu w jednej podsieci i jednym VNI: zarówno przy lokalnym przełączaniu na Leaf (bez VXLAN), jak i zdalnym mostkowaniu L2VNI przez Spine.',
      overview:
        'Gdy Host A (`10.10.10.11/24`, `MAC-A`) wysyła ruch do Host B (`10.10.10.12/24`, `MAC-B`) w **tej samej podsieci i VLAN 10 (`L2VNI 10010`)**, płaszczyzna danych realizuje czyste **mostkowanie Layer 2**. Jeśli oba hosty stoją na **tym samym Leafie**, enkapsulacja VXLAN w ogóle nie zachodzi; jeśli na **różnych Leafach**, Leaf 1 kapsułkuje nietkniętą ramkę wewnętrzną Ethernet w `L2VNI 10010`, a Leaf 2 mostkuje ją lokalnie.',
      keyConcepts: [
        {
          term: 'Scenariusz 1: Ten sam VNI + ten sam Leaf (lokalne przełączanie L2)',
          detail: 'Host A (`Eth1/1`, `VLAN 10`) -> Host B (`Eth1/2`, `VLAN 10`) na Leaf 1. **Przed (wejście)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `SIP=10.10.10.11`, `DIP=10.10.10.12`, `TTL=64`. **Potok Leaf-1**: wyszukanie MAC w lokalnej BD `10` wskazuje `Eth1/2`. **Po (wyjście)**: `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64` (bez zmian!). Zero VXLAN, zero NVE, zero skoków przez Spine.'
        },
        {
          term: 'Scenariusz 2: Ten sam VNI + zdalny Leaf (mostkowanie L2VNI) — wejście',
          detail: 'Host A (Leaf 1, `10.255.0.11`) -> Host B (Leaf 2, `10.255.0.12`) w `L2VNI 10010`. **Przed**: `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64`. Leaf 1 znajduje `MAC-B` w BD `10` za peerem NVE `10.255.0.12` (z EVPN Type-2), usuwa 802.1Q i wewnętrzny FCS oraz kapsułkuje.'
        },
        {
          term: 'Scenariusz 2: W tranzycie przez Spine (pakiet VXLAN L2VNI)',
          detail: '**W tranzycie (Leaf 1 -> Spine 1)**: `Outer Eth: Leaf1_MAC -> Spine1_MAC` | `Outer IP: 10.255.0.11 -> 10.255.0.12 (TTL 255, Proto 17)` | `Outer UDP: sport=53412, dport=4789` | `VXLAN: I=1 (0x08), VNI=10010` | `Inner Eth: MAC-A -> MAC-B` | `Inner IP: TTL 64`. Spine 1 przepisuje Outer Eth i zmniejsza **Outer TTL (`255 -> 254`)**; Inner MAC oraz **Inner TTL (`64`) pozostają nietknięte**.'
        },
        {
          term: 'Scenariusz 2: Wyjściowa dekapsulacja i dostarczenie na Leaf 2',
          detail: '**Po (wyjście Leaf 2)**: Leaf 2 sprawdza Outer DMAC, Outer DIP == `10.255.0.12`, UDP `4789`, `I=1`, mapuje `VNI 10010 -> BD 10`, zdejmuje nagłówki zewnętrzne, odnajduje `MAC-B -> Eth1/5`, w razie potrzeby dodaje 802.1Q, wylicza nowy FCS i dostarcza `SMAC=MAC-A`, `DMAC=MAC-B`, `TTL=64` do Host B.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego Inner TTL nigdy nie maleje w mostkowaniu L2VNI',
          detail: 'Chociaż pakiet pokonał fizycznie dwa przełączniki Leaf i router Spine, z perspektywy systemu gościa Host A i Host B są w tej samej domenie rozgłoszeniowej L2. Zmniejsza się tylko **Outer IP TTL**, natomiast **Inner IP TTL** pozostaje identyczny (`64 -> 64`).'
        },
        {
          title: 'Lokalna optymalizacja w obrębie pary vPC',
          detail: 'Gdy Host A i Host B są podłączone do tej samej **pary vPC** (Leaf 1A i Leaf 1B), ruch zahaszowany na Leaf 1A do dual-homed Host B wychodzi bezpośrednio lokalnym portem vPC Leaf 1A bez przechodzenia przez peer-link ani VXLAN; przez L2 peer-link idą wyłącznie porty orphan.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przed założeniem działania unicast L2VNI sprawdź, czy `MAC-B` wskazuje właściwy VTEP w `show l2route evpn mac all`; brak wpisu MAC degradowałby ruch do zalewania BUM. Nie włączaj przypadkowo local proxy-arp na SVI bez wyraźnego wymogu mikrosegmentacji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed edycją parametrów `vn-segment` lub uczenia MAC na aktywnym L2VNI wykonaj `checkpoint pre-l2vni-flow` i zapisz `show mac address-table vlan 10`. W razie utraty komunikacji przywróć stan przez `rollback running-config checkpoint pre-l2vni-flow`.'
        }
      ],
      cliTitles: [
        'Weryfikacja lokalnego i zdalnego stanu przekazywania MAC w tym samym VNI (Simulated evidence)',
        'Inspekcja przyległości L2VNI oraz sprzętowego programowania MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 10` pokazuje `MAC-A` na lokalnym `Eth1/1` oraz `MAC-B` za `nve1(10.255.0.12)`, a `show nve vni 10010 detail` potwierdza `Type: L2`, `State: Up`, `BD: 10`.',
      comparisonTable: {
        title: 'Przepływ w tym samym VNI: lokalny Leaf vs zdalne mostkowanie L2VNI',
        headers: ['Pole pakietu / metryka', 'Ten sam VNI + ten sam Leaf (lokalnie)', 'Ten sam VNI + zdalny Leaf (w tranzycie -> wyjście)'],
        rows: [
          ['Dodane VXLAN / UDP / Outer IP?', 'Nie (natywne przełączanie L2 ASIC)', 'Tak (Outer Eth + IP + UDP 4789 + VNI 10010)'],
          ['Inner SMAC / DMAC', 'MAC-A -> MAC-B (bez zmian)', 'MAC-A -> MAC-B (bez zmian na całej trasie)'],
          ['Inner IP TTL', '64 -> 64 (bez dekrementacji)', '64 -> 64 (bez dekrementacji)'],
          ['Outer IP TTL', 'Nie dotyczy', '255 (Leaf-1) -> 254 (Spine-1) -> usunięto (Leaf-2)'],
          ['Obsługa tagu 802.1Q', 'Przełączane zgodnie z trybem portu', 'Usunięto na Leaf-1; ponowne tagowanie na trunku Leaf-2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host A na Leaf 1 pinguje Host C na Leaf 1 (VLAN 10), ale nie może spingować Host B na Leaf 2 (VLAN 10)',
          causes: [
            'Adres MAC Host B (`MAC-B`) nie występuje w `show mac address-table vlan 10` na Leaf 1 (odfiltrowana trasa EVPN Type-2 lub błąd RT).',
            'Ograniczenie MTU underlayu lub blokada UDP `4789` psuje przepływy VXLAN, podczas gdy ruch lokalny omija underlay.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn route-type 2` i `show l2route evpn mac evi 10` na Leaf 1 dla `MAC-B`.',
            'Zweryfikuj `show nve peers` i uruchom `ping <leaf2-vtep> source <leaf1-vtep> df-bit packet-size 1550`.'
          ]
        },
        {
          symptom: 'Pingi między Host A i Host B przechodzą, ale `traceroute` pokazuje zero skoków pośrednich, co myli operatorów',
          causes: [
            'Prawidłowe zachowanie mostkowania L2VNI: przełączniki Spine zmniejszają wyłącznie Outer IP TTL, nie dotykając Inner IP TTL.',
            'Operator błędnie oczekiwał dekrementacji TTL typowej dla routingu L3.'
          ],
          resolution: [
            'Potwierdź, że oba hosty są w tej samej podsieci (`10.10.10.0/24`) i tym samym `L2VNI 10010`.',
            'Wyjaśnij, że brak spadku Inner TTL dowodzi czystego mostkowania L2 VXLAN; ruch weryfikuj przez `show interface nve 1 counters`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie pakietu L2VNI pole po polu (Przed / W tranzycie / Po)',
        objectives: [
          'Zbudować kompletne tabele nagłówków „Przed / W tranzycie / Po” dla ruchu lokalnego i zdalnego L2',
          'Zweryfikować programowanie MAC EVPN Type-2 w NX-OS'
        ],
        steps: [
          'Host A (`10.10.10.11`, `0050.5600.000a`) na Leaf-1 (`Eth1/1`, `VLAN 10`) wysyła ICMP Echo Request (`TTL=64`) do Host B (`10.10.10.12`, `0050.5600.000b`) na Leaf-2 (`Eth1/5`, `VLAN 10`). Zapisz wszystkie pola nagłówków w 4 punktach: (1) TX Host A, (2) Leaf-1 -> Spine-1, (3) Spine-1 -> Leaf-2, (4) Leaf-2 -> Host B.',
          'Zaznacz, które pola zmieniają się na każdym etapie, a które pozostają niezmienne.',
          'Porównaj wynik `show mac address-table vlan 10` dla lokalnego Host C (`Eth1/2`) oraz zdalnego Host B (`nve1 10.255.0.12`).'
        ]
      },
      interviewQA: [
        {
          q: 'Czy enkapsulacja VXLAN zachodzi, gdy dwa serwery w tym samym VLAN i tej samej podsieci komunikują się na tym samym przełączniku Leaf?',
          a: 'B1-B2: Nie — przełącznik przekazuje ramkę lokalnie w sprzęcie bez jakiejkolwiek enkapsulacji VXLAN. Szczegóły Senior: Gdy `MAC-A` i `MAC-B` znajdują się na lokalnych portach jednego Leaf 1 w `VLAN 10`, układ Cloud Scale ASIC kieruje `DMAC=MAC-B` bezpośrednio w lokalnej Bridge Domain, pomijając interfejs NVE.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się z Inner SMAC, Inner DMAC i Inner IP TTL podczas zdalnego mostkowania L2VNI między dwoma Leafami?',
          a: 'B1-B2: Wszystkie trzy pola pozostają całkowicie niezmienione od serwera źródłowego do serwera docelowego. Szczegóły Senior: W trybie L2VNI fabryka działa jak wirtualny przewód Ethernet: Leaf 1 usuwa lokalny 802.1Q, zachowuje `Inner SMAC=MAC-A`, `Inner DMAC=MAC-B` oraz `Inner TTL=64`, a Spine modyfikuje wyłącznie zewnętrzne MAC i Outer TTL.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Skąd Leaf 1 wie, jaki adres IP zdalnego VTEP wpisać w `Outer DIP` dla wewnątrzpodsieciowej ramki unicast?',
          a: 'B1-B2: Ze swojej tablicy adresów MAC, którą BGP EVPN wypełnił adresem IP VTEP zdalnego Leafa. Szczegóły Senior: Leaf 2 uczy się lokalnie `MAC-B` i ogłasza EVPN Route Type 2 z `MAC-B`, L2VNI oraz Next-Hop = IP VTEP Leaf 2 (`10.255.0.12`). Leaf 1 importuje wpis do `L2RIB` i programuje `MAC-B -> nve1 (10.255.0.12)` w ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ruch między dwoma hostami w tej samej szafie vPC może wyjątkowo przejść przez vPC peer-link zamiast wyjść lokalnie lub przez VXLAN?',
          a: 'B1-B2: Wyłącznie wtedy, gdy host docelowy jest urządzeniem orphan podłączonym tylko do jednego z dwóch przełączników vPC. Szczegóły Senior: Jeśli Host B jest dual-homed, oba przełączniki vPC mają własny port lokalny i dostarczają ruch bezpośrednio. Gdy Host B jest portem orphan na Leaf 1B, ramki trafiające na Leaf 1A przechodzą przez L2 vPC peer-link bez enkapsulacji VXLAN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-dp-inter-vlan-flows
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-inter-vlan-flows',
    {
      title: 'Трасування потоків: локальний Anycast SVI IRB проти віддаленого Symmetric IRB (L3VNI)',
      designBrief:
        'Простежте точні зміни MAC, VNI та IP TTL на обох шляхах міжмережевої маршрутизації: локальному Anycast Gateway SVI на одному Leaf проти віддаленого Symmetric IRB через L3VNI (пояснюючи подвійне зменшення внутрішнього TTL).',
      overview:
        'Коли Host A (`10.10.10.11/24`, `VLAN 10`, `L2VNI 10010`) звертається до Host D (`10.10.20.21/24`, `VLAN 20`, `L2VNI 10020`) в **іншій підмережі**, Host A надсилає кадр на **Distributed Anycast Gateway MAC (`vMAC`)**. Подальший шлях у площині даних принципово залежить від того, чи перебуває Host D на **тому самому Leaf** (локальний SVI), чи на **віддаленому Leaf** (Symmetric IRB через `L3VNI`).',
      keyConcepts: [
        {
          term: 'Сценарій 1: Різні VLAN + той самий Leaf (локальний Anycast SVI IRB)',
          detail: 'Host A (`VLAN 10`) -> Host D (`VLAN 20`) на Leaf 1. **До**: `SMAC=MAC-A`, `DMAC=vMAC (0000.2222.3333)`, `TTL=64`. **Конвеєр Leaf-1**: `DMAC == vMAC` запускає пошук у VRF `PROD` -> `VLAN 20` / `MAC-D`. **Після**: `SMAC=vMAC`, `DMAC=MAC-D`, `TTL=63` (`-1`), вихід у `VLAN 20`. **Нуль інкапсуляції VXLAN**.'
        },
        {
          term: 'Сценарій 2: Різні VLAN + віддалений Leaf (Symmetric IRB) — вхідний Leaf 1',
          detail: 'Host A (`Leaf 1, VLAN 10`) -> Host D (`Leaf 2, VLAN 20`), VRF `PROD` (`L3VNI 50001`). **До**: `SMAC=MAC-A`, `DMAC=vMAC`, `TTL=64`. Leaf 1 маршрутизує у VRF `PROD` до `/32` Host D (`Next-Hop=10.255.0.12`, `RMAC=RMAC-L2`, `L3VNI=50001`), **зменшує Inner TTL (`64 -> 63`)**, переписує **Inner SMAC=`RMAC-L1`**, **Inner DMAC=`RMAC-L2`** та інкапсулює з **L3VNI `50001`**.'
        },
        {
          term: 'Сценарій 2: Через Spine та вихідний Leaf 2 (Symmetric IRB)',
          detail: '**У дорозі (Spine 1 TX)**: `Outer IP: 10.255.0.11 -> 10.255.0.12 (TTL 254)` | `VXLAN: I=1, VNI=50001` | `Inner Eth: RMAC-L1 -> RMAC-L2` | `Inner IP: TTL 63`. **Leaf 2**: декапсулює `VNI 50001` -> VRF `PROD`, звіряє `Inner DMAC == RMAC-L2`, знаходить `10.10.20.21` у VRF -> `SVI 20 / MAC-D`, **зменшує Inner TTL удруге (`63 -> 62`)**, ставить **Inner SMAC=`vMAC`**, **Inner DMAC=`MAC-D`** і виводить у `VLAN 20`.'
        },
        {
          term: 'Чому Symmetric IRB зменшує Inner TTL двічі (64 -> 63 -> 62)',
          detail: 'У **Symmetric IRB** маршрутизація відбувається **симетрично на обох Leaf**: вхідний Leaf 1 маршрутизує з `VLAN 10` в `L3VNI 50001` (`TTL -1`), а вихідний Leaf 2 — з `L3VNI 50001` у `VLAN 20` (`TTL -1`). У `traceroute` видно **2 overlay-хопи**, на відміну від Asymmetric IRB (де кожен Leaf мусить тримати всі VLAN/SVI фабрики).'
        }
      ],
      architectureDetails: [
        {
          title: 'Вибір L2VNI проти L3VNI залежно від підмережі',
          detail: 'Чітке правило Symmetric IRB: віддалений трафік в одній підмережі завжди йде в **L2VNI** (`10010`), тоді як міжпідмережевий віддалений трафік завжди йде в **L3VNI** (`50001`), навіть якщо `VLAN 20` теж існує на Leaf 1.'
        },
        {
          title: 'Вимога єдиного Distributed Anycast Gateway `vMAC`',
          detail: 'Усі Leaf із `SVI 10` та `SVI 20` повинні мати ідентичний `fabric forwarding anycast-gateway-mac` і спільну IP-адресу SVI, щоб vMotion між Leaf не вимагав очищення ARP-кешу на віртуальній машині.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Кожен Leaf у VRF `PROD` мусить мати однаковий `L3VNI` (`vlan 901 / vn-segment 50001`, `vrf context PROD -> vni 50001`, `interface vlan 901 -> ip forward`, `interface nve1 -> member vni 50001 associate-vrf`). Пропуск `ip forward` тихо ламає міжпідмережевий трафік.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `checkpoint pre-irb-change` перед зміною `anycast-gateway-mac` чи `vni <l3vni>` у робочому VRF. Зміна `anycast-gateway-mac` перериває всі активні SVI; відкат робиться через `rollback running-config checkpoint pre-irb-change`.'
        },
          'Передумова та ризик: перед увімкненням між-VLAN-трафіку VXLAN перевірте узгодженість Router-MAC, прив’язки L3VNI та MTU андерлею >=9216B на обох Leaf, щоб уникнути асиметричних втрат.'
        ],
      cliTitles: [
        'Конфігурація Symmetric IRB на Nexus 9000 (Anycast GW + L3VNI) (Simulated evidence)',
        'Перевірка маршрутизації L3VNI, RMAC та суміжності хоста `/32` у VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.10.20.21 vrf PROD` показує `10.10.20.21/32` через `10.255.0.12%default`, `segid: 50001`, `encap: VXLAN`, а `show forwarding ipv4 route` підтверджує апаратний перепис `RMAC` у `nve1`.',
      comparisonTable: {
        title: 'Міжмережева маршрутизація: локальний SVI проти віддаленого Symmetric IRB та Asymmetric IRB',
        headers: ['Заголовок / поведінка', 'Локальний SVI (один Leaf)', 'Symmetric IRB (NX-OS)', 'Asymmetric IRB (для порівняння)'],
        rows: [
          ['Використаний VNI VXLAN', 'Жодного (локальний VRF)', 'L3VNI тенантного VRF (50001)', 'Цільовий L2VNI (10020)'],
          ['Inner SMAC -> DMAC (транзит)', 'Немає транзиту', 'Ingress RMAC -> Egress RMAC', 'vMAC -> Host D MAC'],
          ['Inner SMAC -> DMAC (вихід)', 'vMAC -> Host D MAC', 'vMAC -> Host D MAC', 'vMAC -> Host D MAC'],
          ['Сумарний спад Inner TTL', '1 (64 -> 63)', '2 (64 -> 63 -> 62)', '1 (64 -> 63)'],
          ['Масштабування SVI на Leaf', 'Лише локальні VLAN', 'Лише локальні VLAN + L3VNI', 'Усі VLAN/SVI на ВСІХ Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host A (`VLAN 10`) бачить Host C (`VLAN 20`) на тому самому Leaf, але не бачить Host D (`VLAN 20`) на Leaf 2',
          causes: [
            'На SVI L3VNI (`interface vlan 901`) відсутній `ip forward`, інтерфейс вимкнений або не в `vrf member PROD`.',
            'У маршруті EVPN Type-2 `/32` для Host D відсутні `L3VNI 50001` чи `Router MAC` через помилку RT або `host-reachability protocol bgp`.'
          ],
          resolution: [
            'Перевірте `show ip interface vlan 901` (`ip forward` увімкнений) і `show nve vni 50001` (`State: Up, Type: L3`).',
            'Виконайте `show ip route 10.10.20.21 vrf PROD` і звірте `segid: 50001` та `route-target` у `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Міжпідмережевий трафік зникає одразу після живої міграції VM (vMotion) із Leaf 1 на Leaf 2',
          causes: [
            'На Leaf 2 заданий інший `fabric forwarding anycast-gateway-mac`, ніж на Leaf 1, тож кешований ARP шлюзу на VM стає невалідним.',
            'Anycast SVI (`10.10.10.1/24`) відсутній на Leaf 2 або без `fabric forwarding mode anycast-gateway`.'
          ],
          resolution: [
            'Виконайте `show running-config | include anycast-gateway-mac` на всіх Leaf та уніфікуйте `vMAC`.',
            'Перевірте `show ip interface vlan 10` на Leaf 2 на активний статус `Anycast Gateway`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування MAC і TTL у Symmetric IRB L3VNI',
        objectives: [
          'Простежити точні Inner/Outer MAC і Inner/Outer TTL на 2-хоповому маршруті Symmetric IRB',
          'Перевірити `ip forward` і програмування маршрутів `segid 50001`'
        ],
        steps: [
          'Простежте шлях від Host A (`10.10.10.11`, `MAC-A`, `TTL=64`) на Leaf-1 (`RMAC-1`) до Host D (`10.10.20.21`, `MAC-D`) на Leaf-2 (`RMAC-2`) із `vMAC = 0000.2222.3333` і `L3VNI 50001`. Запишіть усі MAC та обидва TTL у точках: (а) TX Host A, (б) Leaf-1 -> Spine-1, (в) Spine-1 -> Leaf-2, (г) Leaf-2 -> Host D.',
          'Поясніть, чому `Inner TTL` доходить до Host D як `62`, тоді як `Outer TTL` приходить на Leaf-2 як `254`.',
          'Перевірте в CLI NX-OS, навіщо `interface vlan 901` потребує `ip forward` без призначення IP-адреси.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому головна операційна перевага Symmetric IRB над Asymmetric IRB у великій фабриці Nexus 9000 Spine-Leaf?',
          a: 'B1-B2: Symmetric IRB дозволяє налаштовувати на кожному Leaf лише ті VLAN, які реально підключені до нього локально, замість розтягування всіх VLAN на кожен комутатор. Деталі Senior: Asymmetric IRB вимагає маршрутизації на вході одразу в цільовий L2VNI, змушуючи кожен Leaf тримати всі VLAN, SVI та ARP-таблиці фабрики. Symmetric IRB маршрутизує через єдиний на VRF `L3VNI`, обмежуючи локальні VLAN лише потрібними стійками.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому пакет, маршрутизований між двома Leaf через Symmetric IRB, зменшує свій Inner IP TTL двічі?',
          a: 'B1-B2: Тому що пакет маршрутизується в overlay двічі — спершу вхідним Leaf, а потім вихідним Leaf. Деталі Senior: Leaf 1 виконує L3-пошук у VRF із `VLAN 10 -> L3VNI 50001` (`TTL -1`) і ставить MAC-и `RMAC-L1 -> RMAC-L2`. Після декапсуляції `L3VNI 50001` Leaf 2 виконує другий L3-пошук у VRF (`TTL -1`) для доставки у `VLAN 20`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які точні значення Inner Source MAC та Inner Destination MAC містить пакет L3VNI VXLAN під час руху через Spine?',
          a: 'B1-B2: Inner Source MAC — це Router MAC (RMAC) вхідного Leaf, а Inner Destination MAC — RMAC вихідного Leaf. Деталі Senior: На відміну від L2VNI, де всередині лежать MAC-адреси хостів, у L3VNI записані `Inner SMAC = Ingress VTEP RMAC` і `Inner DMAC = Egress VTEP RMAC` (отриманий із BGP EVPN). Хостові MAC переписуються локально на вхідному та вихідному SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на `interface vlan 901` (SVI для L3VNI) в Cisco NX-OS обовʼязкова команда `ip forward` без IP-адреси?',
          a: 'B1-B2: Вона вмикає L3-конвеєр маршрутизації цього SVI всередині VRF, щоб ASIC міг маршрутизувати декапсульований L3VNI-трафік без витрачання IP-підмережі. Деталі Senior: У NX-OS SVI без IP-адреси лишається суто L2. Директива `ip forward` активує апаратні L3-прапорці VRF на SVI L3VNI (`vlan 901`), спрямовуючи декапсульовані кадри `VNI 50001` до таблиці маршрутизації VRF.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Analiza przepływów pakietów: lokalny Anycast SVI IRB vs zdalny Symmetric IRB (L3VNI)',
      designBrief:
        'Prześledź dokładne transformacje MAC, VNI oraz IP TTL na obu ścieżkach routingu między VLAN-ami: lokalnym Anycast Gateway SVI na jednym Leafie vs zdalnym Symmetric IRB przez L3VNI (wyjaśniając podwójną dekrementację wewnętrznego TTL).',
      overview:
        'Gdy Host A (`10.10.10.11/24`, `VLAN 10`, `L2VNI 10010`) komunikuje się z Host D (`10.10.20.21/24`, `VLAN 20`, `L2VNI 10020`) w **innej podsieci**, Host A wysyła ramkę na **Distributed Anycast Gateway MAC (`vMAC`)**. Dalsza ścieżka w płaszczyźnie danych zależy od tego, czy Host D stoi na **tym samym Leafie** (lokalny SVI), czy na **zdalnym Leafie** (Symmetric IRB przez `L3VNI`).',
      keyConcepts: [
        {
          term: 'Scenariusz 1: Różne VLAN-y + ten sam Leaf (lokalny Anycast SVI IRB)',
          detail: 'Host A (`VLAN 10`) -> Host D (`VLAN 20`) na Leaf 1. **Przed**: `SMAC=MAC-A`, `DMAC=vMAC (0000.2222.3333)`, `TTL=64`. **Potok Leaf-1**: `DMAC == vMAC` uruchamia wyszukanie w VRF `PROD` -> `VLAN 20` / `MAC-D`. **Po**: `SMAC=vMAC`, `DMAC=MAC-D`, `TTL=63` (`-1`), wyjście w `VLAN 20`. **Zero enkapsulacji VXLAN**.'
        },
        {
          term: 'Scenariusz 2: Różne VLAN-y + zdalny Leaf (Symmetric IRB) — wejściowy Leaf 1',
          detail: 'Host A (`Leaf 1, VLAN 10`) -> Host D (`Leaf 2, VLAN 20`), VRF `PROD` (`L3VNI 50001`). **Przed**: `SMAC=MAC-A`, `DMAC=vMAC`, `TTL=64`. Leaf 1 routuje w VRF `PROD` do `/32` Host D (`Next-Hop=10.255.0.12`, `RMAC=RMAC-L2`, `L3VNI=50001`), **zmniejsza Inner TTL (`64 -> 63`)**, przepisuje **Inner SMAC=`RMAC-L1`**, **Inner DMAC=`RMAC-L2`** i kapsułkuje z **L3VNI `50001`**.'
        },
        {
          term: 'Scenariusz 2: Przez Spine i wyjściowy Leaf 2 (Symmetric IRB)',
          detail: '**W tranzycie (Spine 1 TX)**: `Outer IP: 10.255.0.11 -> 10.255.0.12 (TTL 254)` | `VXLAN: I=1, VNI=50001` | `Inner Eth: RMAC-L1 -> RMAC-L2` | `Inner IP: TTL 63`. **Leaf 2**: dekapsuluje `VNI 50001` -> VRF `PROD`, sprawdza `Inner DMAC == RMAC-L2`, szuka `10.10.20.21` w VRF -> `SVI 20 / MAC-D`, **zmniejsza Inner TTL ponownie (`63 -> 62`)**, ustawia **Inner SMAC=`vMAC`**, **Inner DMAC=`MAC-D`** i wysyła w `VLAN 20`.'
        },
        {
          term: 'Dlaczego Symmetric IRB zmniejsza Inner TTL dwukrotnie (64 -> 63 -> 62)',
          detail: 'W **Symmetric IRB** routing zachodzi **symetrycznie na obu Leafach**: wejściowy Leaf 1 routuje z `VLAN 10` do `L3VNI 50001` (`TTL -1`), a wyjściowy Leaf 2 z `L3VNI 50001` do `VLAN 20` (`TTL -1`). W `traceroute` widać **2 skoki overlay**, w przeciwieństwie do Asymmetric IRB (wymuszającego obecność wszystkich VLAN/SVI na każdym Leafie).'
        }
      ],
      architectureDetails: [
        {
          title: 'Wybór L2VNI vs L3VNI w zależności od podsieci',
          detail: 'Prosta zasada Symmetric IRB: zdalny ruch w obrębie jednej podsieci zawsze płynie w **L2VNI** (`10010`), natomiast zdalny ruch między podsieciami zawsze płynie w **L3VNI** (`50001`), nawet jeśli `VLAN 20` również istnieje lokalnie na Leaf 1.'
        },
        {
          title: 'Wymóg spójnego Distributed Anycast Gateway `vMAC`',
          detail: 'Wszystkie Leafy obsługujące `SVI 10` i `SVI 20` muszą mieć identyczny `fabric forwarding anycast-gateway-mac` oraz ten sam adres IP SVI, aby migracja VM vMotion nie wymagała odświeżania ARP na maszynie wirtualnej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Każdy Leaf w VRF `PROD` musi mieć identyczny `L3VNI` (`vlan 901 / vn-segment 50001`, `vrf context PROD -> vni 50001`, `interface vlan 901 -> ip forward`, `interface nve1 -> member vni 50001 associate-vrf`). Brak `ip forward` po cichu przerywa routing między podsieciami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-irb-change` przed zmianą `anycast-gateway-mac` lub `vni <l3vni>` w produkcyjnym VRF. Zmiana `anycast-gateway-mac` zakłóca działanie wszystkich aktywnych SVI; przywracaj natychmiast przez `rollback running-config checkpoint pre-irb-change`.'
        },
          'Warunek wstępny i ryzyko: przed uruchomieniem ruchu między-VLAN VXLAN zweryfikuj spójność Router-MAC, powiązania L3VNI oraz MTU >=9216B na obu Leaf, aby uniknąć czarnych dziur.'
        ],
      cliTitles: [
        'Konfiguracja Symmetric IRB na Nexus 9000 (Anycast GW + L3VNI) (Simulated evidence)',
        'Weryfikacja routingu L3VNI, RMAC i przyległości hosta `/32` w VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.10.20.21 vrf PROD` pokazuje `10.10.20.21/32` przez `10.255.0.12%default`, `segid: 50001`, `encap: VXLAN`, a `show forwarding ipv4 route` potwierdza sprzętowe przepisanie `RMAC` na `nve1`.',
      comparisonTable: {
        title: 'Routing między VLAN-ami: lokalny SVI vs zdalny Symmetric IRB vs Asymmetric IRB',
        headers: ['Nagłówek / zachowanie', 'Lokalny SVI (jeden Leaf)', 'Symmetric IRB (NX-OS)', 'Asymmetric IRB (kontrast)'],
        rows: [
          ['Użyty VNI VXLAN', 'Brak (lokalny VRF)', 'L3VNI danego VRF (50001)', 'Docelowy L2VNI (10020)'],
          ['Inner SMAC -> DMAC (tranzyt)', 'Brak tranzytu', 'Ingress RMAC -> Egress RMAC', 'vMAC -> Host D MAC'],
          ['Inner SMAC -> DMAC (wyjście)', 'vMAC -> Host D MAC', 'vMAC -> Host D MAC', 'vMAC -> Host D MAC'],
          ['Łączny spadek Inner TTL', '1 (64 -> 63)', '2 (64 -> 63 -> 62)', '1 (64 -> 63)'],
          ['Skalowanie SVI na Leafie', 'Tylko lokalne VLAN-y', 'Tylko lokalne VLAN-y + L3VNI', 'Wszystkie VLAN/SVI na WSZYSTKICH Leafach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host A (`VLAN 10`) widzi Host C (`VLAN 20`) na tym samym Leafie, ale nie widzi Host D (`VLAN 20`) na Leaf 2',
          causes: [
            'Na SVI L3VNI (`interface vlan 901`) brakuje `ip forward`, interfejs jest wyłączony lub poza `vrf member PROD`.',
            'W trasie EVPN Type-2 `/32` dla Host D brakuje `L3VNI 50001` lub `Router MAC` z powodu błędu RT albo `host-reachability protocol bgp`.'
          ],
          resolution: [
            'Sprawdź `show ip interface vlan 901` (włączone `ip forward`) oraz `show nve vni 50001` (`State: Up, Type: L3`).',
            'Uruchom `show ip route 10.10.20.21 vrf PROD` i zweryfikuj `segid: 50001` oraz `route-target` w `show bgp l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Ruch między VLAN-ami zamiera natychmiast po migracji VM na żywo (vMotion) z Leaf 1 na Leaf 2',
          causes: [
            'Leaf 2 ma inny `fabric forwarding anycast-gateway-mac` niż Leaf 1, więc zapisany ARP bramy w VM przestaje pasować.',
            'Brak Anycast SVI (`10.10.10.1/24`) na Leaf 2 lub brak `fabric forwarding mode anycast-gateway`.'
          ],
          resolution: [
            'Uruchom `show running-config | include anycast-gateway-mac` na wszystkich Leafach i ujednolić `vMAC`.',
            'Sprawdź `show ip interface vlan 10` na Leaf 2 pod kątem aktywnego `Anycast Gateway`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie transformacji MAC i TTL w Symmetric IRB L3VNI',
        objectives: [
          'Prześledzić dokładne wartości Inner/Outer MAC i Inner/Outer TTL na 2-skokowej ścieżce Symmetric IRB',
          'Zweryfikować `ip forward` i programowanie tras `segid 50001`'
        ],
        steps: [
          'Prześledź drogę od Host A (`10.10.10.11`, `MAC-A`, `TTL=64`) na Leaf-1 (`RMAC-1`) do Host D (`10.10.20.21`, `MAC-D`) na Leaf-2 (`RMAC-2`) z `vMAC = 0000.2222.3333` i `L3VNI 50001`. Zapisz wszystkie MAC oraz oba TTL w punktach: (a) TX Host A, (b) Leaf-1 -> Spine-1, (c) Spine-1 -> Leaf-2, (d) Leaf-2 -> Host D.',
          'Wyjaśnij, dlaczego `Inner TTL` dociera do Host D jako `62`, podczas gdy `Outer TTL` dociera do Leaf-2 jako `254`.',
          'Sprawdź w CLI NX-OS, dlaczego `interface vlan 901` wymaga `ip forward` bez przypisania adresu IP.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest główna zaleta operacyjna Symmetric IRB nad Asymmetric IRB w dużej fabryce Nexus 9000 Spine-Leaf?',
          a: 'B1-B2: Symmetric IRB pozwala konfigurować na każdym Leafie wyłącznie lokalnie potrzebne VLAN-y, zamiast rozciągać wszystkie VLAN-y na każdy przełącznik. Szczegóły Senior: Asymmetric IRB wymaga routingu od razu na wejściu do docelowego L2VNI, wymuszając obecność każdego VLAN, SVI i pełnych tablic ARP na każdym Leafie. Symmetric IRB routuje przez jeden `L3VNI` per VRF, izolując lokalne VLAN-y tylko do właściwych szaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego pakiet zroutowany między dwoma Leafami w Symmetric IRB ma zmniejszony Inner IP TTL dwukrotnie?',
          a: 'B1-B2: Ponieważ pakiet jest routowany w warstwie overlay dwa razy — najpierw przez Leaf wejściowy, a potem przez Leaf wyjściowy. Szczegóły Senior: Leaf 1 wykonuje wyszukanie L3 w VRF z `VLAN 10 -> L3VNI 50001` (`TTL -1`) i wpisuje `RMAC-L1 -> RMAC-L2`. Po dekapsulacji `L3VNI 50001` Leaf 2 wykonuje drugie wyszukanie w VRF (`TTL -1`) przed dostarczeniem do `VLAN 20`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie dokładne adresy Inner Source MAC i Inner Destination MAC znajdują się wewnątrz pakietu L3VNI VXLAN podczas przejścia przez Spine?',
          a: 'B1-B2: Inner Source MAC to Router MAC (RMAC) wejściowego Leafa, a Inner Destination MAC to RMAC wyjściowego Leafa. Szczegóły Senior: W przeciwieństwie do L2VNI przenoszącego adresy MAC hostów, L3VNI przenosi `Inner SMAC = Ingress VTEP RMAC` oraz `Inner DMAC = Egress VTEP RMAC` (pobrane z atrybutów BGP EVPN). Adresy MAC hostów są przepisywane lokalnie na SVI wejściowym i wyjściowym.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `interface vlan 901` (SVI dla L3VNI) w Cisco NX-OS wymaga polecenia `ip forward` bez skonfigurowanego adresu IP?',
          a: 'B1-B2: Aktywuje ono potok routingu L3 dla tego SVI wewnątrz VRF, aby układ ASIC mógł routować zdekapsulowany ruch L3VNI bez zużywania podsieci IP. Szczegóły Senior: W NX-OS SVI bez adresu IP pozostaje interfejsem czysto L2. Polecenie `ip forward` włącza flagi routingu VRF dla L3VNI SVI (`vlan 901`) w sprzęcie, kierując zdekapsulowane ramki `VNI 50001` do tablicy routingu VRF.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 9. evpn5d2b-dp-external-unknown-flows
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-external-unknown-flows',
    {
      title: 'Потоки зовнішнього Border Leaf (вихід/вхід) та BUM для невідомих MAC проти ARP Gleaning для «тихих» хостів',
      designBrief:
        'Дослідіть, як Border Leaf знімає або додає VXLAN на зовнішніх межах L3Out / міжмережевих екранів, як BUM-трафік невідомих MAC та широкомовлення проходить через Ingress Replication або Underlay Multicast, і як «тихі» хости запускають ARP gleaning.',
      overview:
        'Не кожен пакет у фабриці VXLAN іде прямо між відомими серверами на Compute Leaf. Інженери ЦОД мають володіти трьома крайовими сценаріями: **зовнішній вихід/вхід на Border Leaf** (міст до WAN-маршрутизаторів або фаєрволів без VXLAN), **реплікація BUM** для невідомих MAC і широкомовлення (`ARP`, `DHCP`), та **ARP gleaning**, коли маршрутизований трафік іде до **«тихого» хоста**, відсутнього в `/32` таблиці.',
      keyConcepts: [
        {
          term: 'Потоки зовнішнього виходу та входу на Border Leaf',
          detail: '**Вихід** (Compute Leaf -> WAN/FW): Compute Leaf маршрутизує пакет в **L3VNI `50001`** на VTEP Border Leaf (`10.255.0.21`) за EVPN **Route Type 5**. Border Leaf декапсулює `50001`, перевіряє `RMAC`, шукає зовнішній DIP у VRF `PROD`, зменшує TTL (`-1`) і відправляє **звичайний неінкапсульований кадр Ethernet/802.1Q** через L3Out. **Вхід** (WAN -> Compute Leaf): Border Leaf отримує чистий IP на L3Out, знаходить `/32` (RT-2) чи `/24` (RT-5) у VRF, зменшує TTL (`-1`), ставить `RMAC-Border -> RMAC-Leaf1` та інкапсулює в `L3VNI 50001`.'
        },
        {
          term: 'Невідомий MAC та BUM: Multicast проти Ingress Replication',
          detail: 'Отримавши кадр на невідомий MAC чи broadcast (`ffff.ffff.ffff`), Leaf 1 мусить доставити його всім VTEP у `L2VNI 10010`: **1) Underlay Multicast**: Leaf 1 інкапсулює **один раз** із `Outer DIP = 239.1.1.10` та `Outer DMAC = 01:00:5e:01:01:0a`; Spine PIM розмножує копії. **2) Ingress Replication**: ASIC Leaf 1 у циклі створює **N unicast-копій VXLAN** (`Outer DIP = 10.255.0.12`, `.13`, ...).'
        },
        {
          term: 'Пригнічення ARP (`suppress-arp`) проти заливання невідомих MAC',
          detail: 'Із `suppress-arp` на `member vni 10010` Leaf 1 перехоплює локальний ARP Request, звіряє його з кешем **L2RIB/ARP** (заповненим маршрутами EVPN Type-2 MAC-IP) і сам відповідає **ARP Reply**, прибираючи BUM-заливання. Якщо цільовий IP відсутній у кеші, запит заливається по BUM-дереву L2VNI.'
        },
        {
          term: 'ARP Gleaning у площині даних для «тихих» хостів',
          detail: 'Якщо Host Z (`10.10.10.99/24`) ніколи не передає трафік (пасивний бекап/IPMI), у жодного Leaf немає `/32` EVPN Type-2 для нього. Зовнішній трафік на Border Leaf збігається з сумарним маршрутом `10.10.10.0/24` **EVPN Type-5** на Leaf із `SVI 10`. При промаху ARP/суміжності ASIC передає пакет на CPU (**ARP gleaning**), генеруючи широкомовний **ARP Request** у `L2VNI 10010`, щоб розбудити Host Z.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розміщення Border Leaf проти ARP Gleaning на Compute Leaf',
          detail: 'Для надійної досяжності «тихих» хостів ззовні або сам Border Leaf повинен мати `L2VNI + Anycast SVI` (щоб робити gleaning напряму в L2VNI), або Compute Leaf мають анонсувати `/24` Type-5 маршрути підмереж.'
        },
        {
          title: 'Межа масштабування Ingress Replication проти Multicast Underlay',
          detail: 'Ingress Replication не потребує PIM/RP у underlay, що спрощує експлуатацію, але змушує ASIC вхідного Leaf множити BUM-трафік на `(N - 1)` VTEP. Underlay PIM ASM/BiDir розвантажує реплікацію на рівень Spine.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `suppress-arp` на VNI без активного `host-reachability protocol bgp` на всіх Leaf цього VNI. Крім того, агресивне сканування невикористаних адрес `/24` може перевантажити чергу CoPP `arp`/`glean` CPU без чинного обмеження швидкості CoPP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `checkpoint pre-border-bum` перед перемиканням VNI між `mcast-group` та `ingress-replication` або зміною анонсів Type-5 на Border Leaf; невідповідний режим реплікації розриває BUM/ARP. Відкат виконується через `rollback running-config checkpoint pre-border-bum`.'
        }
      ],
      cliTitles: [
        'Режими реплікації BUM (Multicast проти Ingress Replication) та ARP Suppression (Simulated evidence)',
        'Border Leaf L3Out VRF-Lite і перевірка ARP Glean для «тихих» хостів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni 10010 detail` підтверджує `Mcast-group: 239.1.1.10`, `ARP-Suppression: Enabled`, `show ip arp suppression-cache detail` показує локально обслуговувані `/32` привʼязки, а `show bgp l2vpn evpn route-type 5` на Border Leaf містить зовнішні та внутрішні префікси.',
      comparisonTable: {
        title: 'Реплікація BUM невідомих MAC: Underlay Multicast проти Ingress Replication',
        headers: ['Критерій', 'Underlay Multicast (`mcast-group`)', 'Ingress Replication (`ingress-replication`)'],
        rows: [
          ['Кількість копій із вхідного Leaf', '1 мультикаст-копія VXLAN (`239.x.x.x`)', 'N-1 юнікаст-копій VXLAN (цикл на вході)'],
          ['Outer DMAC на аплінку Leaf', '01:00:5e:xx:xx:xx (мультикаст MAC)', 'Unicast MAC наступного хопа Spine'],
          ['Вимоги до протоколів underlay', 'PIM Sparse/BiDir + Anycast RP на Spine', 'Лише L3 unicast маршрутизація (без PIM)'],
          ['Профіль масштабування', 'Найкраще для великих фабрик (50–200+ Leaf)', 'Найкраще для малих/середніх фабрик і з ARP suppression'],
          ['Радіус відмови', 'Збій PIM/RP ламає ARP/BUM у VNI', 'Збій EVPN Type-3 відсікає BUM до конкретного Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: '«Тихий» хост (`10.10.10.99`) недосяжний із зовнішнього WAN через Border Leaf, доки його не пінгують зсередини VLAN 10',
          causes: [
            'На Border Leaf відсутні локальні `VLAN 10 / SVI 10`, і жоден Compute Leaf не анонсував сумарний `/24` Type-5 маршрут `10.10.10.0/24`, тож Border Leaf не має куди маршрутизувати пакет.',
            'Клас CoPP `copp-class-glean` жорстко відкидає glean-пакети під час сплеску.'
          ],
          resolution: [
            'Налаштуйте анонс підключених `/24` підмереж у EVPN Type-5 на Compute Leaf (або витягніть `L2VNI 10010` + `SVI 10` на Border Leaf), щоб спрацьовував ARP gleaning.',
            'Перевірте `show policy-map interface control-plane` на дропи `glean` і проходження широкомовного `ARP` до порту хоста.'
          ]
        },
        {
          symptom: 'ARP-запити перестали доходити до віддалених Leaf після переведення VNI з `ingress-replication` на `mcast-group 239.1.1.10`',
          causes: [
            'На інтерфейсах Spine або Leaf у underlay бракує `ip pim sparse-mode` чи недоступна RP (`ip pim rp-address`).',
            'Частина Leaf залишилась на `ingress-replication`, розділивши домен BUM.'
          ],
          resolution: [
            'Перевірте `show ip pim neighbor`, `show ip pim rp` та `show ip mroute 239.1.1.10` на Leaf і Spine.',
            'Уніфікуйте `mcast-group 239.1.1.10` на кожному VTEP, що обслуговує `VNI 10010`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Площина даних Border Leaf і ARP Gleaning для «тихого» хоста',
        objectives: [
          'Порівняти декапсуляцію/інкапсуляцію Border Leaf на межі L3Out із Compute Leaf',
          'Діагностувати відмову «тихих» хостів за відсутності Type-5 підмереж'
        ],
        steps: [
          'Простежте пакет із зовнішнього WAN-маршрутизатора (`203.0.113.2`), що входить на Border Leaf `Eth1/1.100` (`VRF PROD`) до «тихого» сервера (`10.10.10.99`) на Compute Leaf-3 (`VLAN 10`). Покажіть заголовки VXLAN Border -> Leaf-3, широкомовний ARP glean у `VNI 10010` та подальше оновлення `/32` Type-2.',
          'Порівняйте Outer DIP і Outer DMAC кадру BUM у `VNI 10010` для `mcast-group 239.1.1.10` та `ingress-replication protocol bgp`.',
          'Перевірте роботу пригнічення ARP командою `show ip arp suppression-cache detail`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи продовжується інкапсуляція VXLAN за межі Border Leaf на зовнішній фаєрвол або WAN-маршрутизатор через стандартний L3Out?',
          a: 'B1-B2: Ні — Border Leaf знімає VXLAN з вихідного трафіку і передає звичайні пакети IP/802.1Q до фаєрвола чи WAN. Деталі Senior: Border Leaf зʼєднує фабрику VXLAN EVPN із зовнішніми мережами через VRF-Lite або eBGP L3Out. Вихідні пакети L3VNI декапсулюються та маршрутизуються у VRF як чистий IP; зворотний трафік ззовні інкапсулюється в L3VNI до потрібного Compute Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому різниця площини даних між Underlay Multicast та Ingress Replication для невідомого MAC чи широкомовного трафіку?',
          a: 'B1-B2: Мультикаст надсилає одну копію з вхідного Leaf, а Spine розмножують її, тоді як Ingress Replication змушує Leaf штовхати окремі юнікаст-копії кожному VTEP. Деталі Senior: Underlay multicast (`Outer DIP = 239.x.x.x`, `Outer DMAC = 01:00:5e:...`) економить аплінки великих фабрик, але потребує PIM/RP. Ingress Replication прибирає PIM, проте генерує `N-1` юнікаст-копій VXLAN в ASIC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `suppress-arp` змінює площину даних, коли хост робить ARP-запит для віддаленої VM у тому самому L2VNI?',
          a: 'B1-B2: Локальний Leaf сам відповідає на ARP-запит зі свого кешу EVPN замість заливати його через всю фабрику. Деталі Senior: Із `suppress-arp` вхідний Leaf перехоплює широкомовний ARP Request, шукає цільовий IP у таблиці пригнічення ARP (побудованій з EVPN Type-2 `MAC-IP`) і миттєво генерує локальний юнікаст ARP Reply.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому «тихий» хост може втратити вхідну зовнішню звʼязність у EVPN-VXLAN і як ARP gleaning відновлює її?',
          a: 'B1-B2: «Тихий» хост не шле пакетів, тому жоден Leaf не знає його `/32` маршруту; трафік має прийти за `/24` маршрутом до SVI, який надішле ARP. Деталі Senior: Без Type-2 `/32` вхідні пакети на Border Leaf ідуть за `/24` Type-5 маршрутом до Leaf із локальним SVI. Промах ARP/суміжності викликає CPU-пант (`glean`), що запускає BUM ARP Request у L2VNI; відповідь хоста породжує `/32` EVPN Type-2.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Przepływy zewnętrzne Border Leaf (wyjście/wejście) oraz BUM dla nieznanych MAC vs ARP Gleaning dla „cichych” hostów',
      designBrief:
        'Zbadaj, jak Border Leaf zdejmuje lub nakłada VXLAN na zewnętrznych granicach L3Out / zapór sieciowych, jak ruch BUM dla nieznanych MAC i rozgłoszeń przechodzi przez Ingress Replication lub Underlay Multicast oraz jak „ciche” hosty wyzwalają ARP gleaning.',
      overview:
        'Nie każdy pakiet w fabryce VXLAN wędruje między znanymi serwerami na Compute Leafach. Inżynierowie Data Center muszą opanować trzy zachowania brzegowe: **wyjście/wejście przez Border Leaf** (most do routerów WAN lub firewalli bez VXLAN), **replikację BUM** dla nieznanych MAC i broadcastów (`ARP`, `DHCP`) oraz **ARP gleaning**, gdy ruch routowany trafia do **„cichego” hosta** nieobecnego w tablicy `/32`.',
      keyConcepts: [
        {
          term: 'Przepływy wyjściowe i wejściowe na Border Leaf',
          detail: '**Wyjście** (Compute Leaf -> WAN/FW): Compute Leaf routuje pakiet do **L3VNI `50001`** w kierunku VTEP Border Leaf (`10.255.0.21`) na podstawie EVPN **Route Type 5**. Border Leaf dekapsuluje `50001`, sprawdza `RMAC`, wyszukuje zewnętrzny DIP w VRF `PROD`, dekrementuje TTL (`-1`) i wysyła **zwykłą niekapsułkowaną ramkę Ethernet/802.1Q** przez L3Out. **Wejście** (WAN -> Compute Leaf): Border Leaf odbiera czysty IP na L3Out, dopasowuje `/32` (RT-2) lub `/24` (RT-5) w VRF, dekrementuje TTL (`-1`), wpisuje `RMAC-Border -> RMAC-Leaf1` i kapsułkuje w `L3VNI 50001`.'
        },
        {
          term: 'Nieznany MAC i BUM: Multicast vs Ingress Replication',
          detail: 'Gdy Leaf 1 odbierze ramkę dla nieznanego MAC lub broadcast (`ffff.ffff.ffff`), musi powielić ją do wszystkich VTEP w `L2VNI 10010`: **1) Underlay Multicast**: Leaf 1 kapsułkuje **raz** z `Outer DIP = 239.1.1.10` i `Outer DMAC = 01:00:5e:01:01:0a`; routery PIM Spine powielają kopie. **2) Ingress Replication**: układ ASIC Leaf 1 w pętli tworzy **N kopii unicast VXLAN** (`Outer DIP = 10.255.0.12`, `.13`, ...).'
        },
        {
          term: 'Tłumienie ARP (`suppress-arp`) vs zalewanie nieznanych MAC',
          detail: 'Z `suppress-arp` na `member vni 10010` Leaf 1 przechwytuje lokalne ARP Request, sprawdza cache **L2RIB/ARP** (zasilony przez EVPN Type-2 MAC-IP) i odpowiada lokalnie komunikatem **ARP Reply**, eliminując zalewanie BUM. Jeśli docelowego IP brak w cache, żądanie jest zalewane ścieżką BUM L2VNI.'
        },
        {
          term: 'ARP Gleaning w płaszczyźnie danych dla „cichych” hostów',
          detail: 'Jeśli Host Z (`10.10.10.99/24`) nigdy nie nadaje ruchu (pasywny backup/IPMI), żaden Leaf nie ma dla niego `/32` EVPN Type-2. Ruch zewnętrzny na Border Leaf trafia w trasę sumaryczną `10.10.10.0/24` **EVPN Type-5** prowadzącą do Leafa z `SVI 10`. Przy braku wpisu ARP/przyległości ASIC kieruje pakiet do CPU (**ARP gleaning**), wysyłając rozgłoszeniowy **ARP Request** w `L2VNI 10010`, aby wybudzić Host Z.'
        }
      ],
      architectureDetails: [
        {
          title: 'Umiejscowienie Border Leaf vs ARP Gleaning na Compute Leaf',
          detail: 'Aby zapewnić niezawodną osiągalność „cichych” hostów z zewnątrz, albo Border Leaf musi mieć `L2VNI + Anycast SVI` (by wykonywać gleaning bezpośrednio w L2VNI), albo Compute Leafy muszą rozgłaszać trasy podsieci `/24` jako EVPN Type-5.'
        },
        {
          title: 'Granica skali Ingress Replication vs Multicast Underlay',
          detail: 'Ingress Replication nie wymaga PIM/RP w underlayu, co upraszcza utrzymanie, ale zmusza ASIC wejściowego Leafa do mnożenia ruchu BUM przez `(N - 1)` VTEP. Underlay PIM ASM/BiDir przenosi replikację na warstwę Spine.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj `suppress-arp` na VNI bez aktywnego `host-reachability protocol bgp` na wszystkich Leafach w tym VNI. Ponadto intensywne skanowanie nieużywanych adresów `/24` potrafi obciążyć kolejkę CoPP `arp`/`glean` CPU bez ochrony limitami CoPP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-border-bum` przed zmianą trybu replikacji między `mcast-group` a `ingress-replication` lub modyfikacją rozgłoszeń Type-5 na Border Leaf; rozbieżność trybu psuje BUM/ARP. Przywrócenie stanu zapewnia `rollback running-config checkpoint pre-border-bum`.'
        }
      ],
      cliTitles: [
        'Tryby replikacji BUM (Multicast vs Ingress Replication) oraz ARP Suppression (Simulated evidence)',
        'Border Leaf L3Out VRF-Lite i weryfikacja ARP Glean dla „cichych” hostów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni 10010 detail` potwierdza `Mcast-group: 239.1.1.10`, `ARP-Suppression: Enabled`, `show ip arp suppression-cache detail` wyświetla obsługiwane lokalnie wpisy `/32`, a `show bgp l2vpn evpn route-type 5` na Border Leaf pokazuje zewnętrzne i wewnętrzne prefiksy.',
      comparisonTable: {
        title: 'Replikacja BUM dla nieznanych MAC: Underlay Multicast vs Ingress Replication',
        headers: ['Kryterium', 'Underlay Multicast (`mcast-group`)', 'Ingress Replication (`ingress-replication`)'],
        rows: [
          ['Kopie wysyłane przez wejściowy Leaf', '1 kopia multicast VXLAN (`239.x.x.x`)', 'N-1 kopii unicast VXLAN (pętla na wejściu)'],
          ['Outer DMAC na uplinku Leaf', '01:00:5e:xx:xx:xx (MAC multicast)', 'Unicast MAC kolejnego skoku Spine'],
          ['Wymagania protokołów underlay', 'PIM Sparse/BiDir + Anycast RP na Spine', 'Wyłącznie routing L3 unicast (bez PIM)'],
          ['Profil skalowania', 'Najlepszy dla dużych fabrik (50–200+ Leaf)', 'Najlepszy dla małych/średnich fabrik i z ARP suppression'],
          ['Zasięg awarii', 'Błąd PIM/RP psuje ARP/BUM w VNI', 'Błąd EVPN Type-3 odcina BUM do konkretnego Leafa']
        ]
      },
      troubleshooting: [
        {
          symptom: '„Cichy” host (`10.10.10.99`) jest nieosiągalny z zewnętrznego WAN przez Border Leaf, dopóki nie zostanie spingowany z wnętrza VLAN 10',
          causes: [
            'Border Leaf nie ma lokalnych `VLAN 10 / SVI 10`, a żaden Compute Leaf nie ogłosił sumarycznej trasy `/24` Type-5 `10.10.10.0/24`, więc Border Leaf nie ma trasy dla pakietu.',
            'Kolejka CoPP `copp-class-glean` agresywnie odrzuca pakiety glean podczas skoku ruchu.'
          ],
          resolution: [
            'Skonfiguruj rozgłaszanie podłączonych podsieci `/24` w EVPN Type-5 na Compute Leafach (lub rozciągnij `L2VNI 10010` + `SVI 10` na Border Leaf), aby zadziałał ARP gleaning.',
            'Sprawdź `show policy-map interface control-plane` pod kątem odrzuceń `glean` oraz dotarcie rozgłoszeń `ARP` do portu hosta.'
          ]
        },
        {
          symptom: 'Żądania ARP przestają docierać do zdalnych Leafów po przełączeniu VNI z `ingress-replication` na `mcast-group 239.1.1.10`',
          causes: [
            'Na interfejsach underlay Spine lub Leaf brakuje `ip pim sparse-mode` albo RP (`ip pim rp-address`) jest nieosiągalny.',
            'Część Leafów pozostała na `ingress-replication`, dzieląc domenę BUM.'
          ],
          resolution: [
            'Zweryfikuj `show ip pim neighbor`, `show ip pim rp` oraz `show ip mroute 239.1.1.10` na Leafach i Spine.',
            'Ujednolić `mcast-group 239.1.1.10` na każdym VTEP obsługującym `VNI 10010`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Płaszczyzna danych Border Leaf i ARP Gleaning dla „cichego” hosta',
        objectives: [
          'Porównać dekapsulację/enkapsulację Border Leaf na granicy L3Out z Compute Leaf',
          'Zdiagnozować awarie „cichych” hostów przy braku podsieci Type-5'
        ],
        steps: [
          'Prześledź pakiet z zewnętrznego routera WAN (`203.0.113.2`) wchodzący na Border Leaf `Eth1/1.100` (`VRF PROD`) do „cichego” serwera (`10.10.10.99`) na Compute Leaf-3 (`VLAN 10`). Pokaż nagłówki VXLAN Border -> Leaf-3, broadcast ARP glean w `VNI 10010` oraz wynikową aktualizację `/32` Type-2.',
          'Porównaj Outer DIP i Outer DMAC ramki BUM w `VNI 10010` dla `mcast-group 239.1.1.10` vs `ingress-replication protocol bgp`.',
          'Zweryfikuj działanie tłumienia ARP poleceniem `show ip arp suppression-cache detail`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy enkapsulacja VXLAN trwa dalej za Border Leafem na zewnętrzny firewall lub router WAN przez standardowe L3Out?',
          a: 'B1-B2: Nie — Border Leaf zdejmuje VXLAN z ruchu wychodzącego i wysyła zwykłe pakiety IP/802.1Q do firewalla lub WAN. Szczegóły Senior: Border Leaf łączy fabrykę VXLAN EVPN z sieciami zewnętrznymi przez VRF-Lite lub eBGP L3Out. Pakiety L3VNI wychodzące są dekapsulowane i routowane w VRF jako czyste IP, a ruch powrotny z zewnątrz jest kapsułkowany w L3VNI do właściwego Compute Leafa.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica w płaszczyźnie danych między Underlay Multicast a Ingress Replication dla nieznanego MAC lub ruchu rozgłoszeniowego?',
          a: 'B1-B2: Multicast wysyła jedną kopię z wejściowego Leafa, a Spine ją powiela, podczas gdy Ingress Replication zmusza Leaf do wysyłania osobnych kopii unicast do każdego VTEP. Szczegóły Senior: Underlay multicast (`Outer DIP = 239.x.x.x`, `Outer DMAC = 01:00:5e:...`) oszczędza pasmo uplinków w dużej skali, lecz wymaga PIM/RP. Ingress Replication eliminuje PIM, lecz generuje `N-1` kopii unicast w układzie ASIC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak `suppress-arp` zmienia płaszczyznę danych, gdy host wysyła zapytanie ARP o zdalną VM w tym samym L2VNI?',
          a: 'B1-B2: Lokalny Leaf sam odpowiada na żądanie ARP ze swojego cache EVPN zamiast zalewać je przez całą fabrykę. Szczegóły Senior: Z `suppress-arp` wejściowy Leaf przechwytuje rozgłoszeniowy ARP Request, dopasowuje docelowe IP w tablicy tłumienia ARP (zbudowanej z tras EVPN Type-2 `MAC-IP`) i natychmiast odsyła lokalny unicast ARP Reply.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego „cichy” host może utracić przychodzącą łączność z zewnątrz w EVPN-VXLAN i jak ARP gleaning ją przywraca?',
          a: 'B1-B2: „Cichy” host nie wysyła pakietów, więc żaden Leaf nie ma jego trasy `/32`; ruch musi trafić po trasie `/24` do SVI, który wyśle ARP. Szczegóły Senior: Bez trasy Type-2 `/32` ruch zewnętrzny na Border Leafie podąża trasą `/24` Type-5 do Leafa z lokalnym SVI. Brak wpisu ARP/przyległości powoduje przekierowanie do CPU (`glean`), emisję BUM ARP Request w L2VNI, a odpowiedź hosta tworzy `/32` EVPN Type-2.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. evpn5d2b-dp-wireshark-captures
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-wireshark-captures',
    {
      title: 'Анотовані синтетичні дампи Wireshark VXLAN: декодування кадрів L2VNI Type-2 проти L3VNI IRB',
      designBrief:
        'Відпрацюйте читання реального дерева пакетів Wireshark і hex-зміщень на анотованих синтетичних перехопленнях (`Simulated evidence`), щоб миттєво розрізняти кадри L2VNI і L3VNI Symmetric IRB, бачити RMAC та виявляти помилки прапорців або обрізання MTU.',
      overview:
        'Коли фабрика EVPN-VXLAN поводиться дивно, дамп трафіку зі SPAN-порту Spine або аплінку VTEP за секунди дає точну істину — якщо ви вмієте читати подвійні заголовки Ethernet/IP. За допомогою анотованих **синтетичних дампів Wireshark (`Simulated evidence`)** ви одразу відрізните **L2VNI-бриджинг** від **маршрутизації L3VNI Symmetric IRB**, перевірите прапорець `0x08`, ентропію UDP `4789` та виявите помилки RMAC або TTL.',
      keyConcepts: [
        {
          term: 'Візуальна сигнатура №1: кадр L2VNI-бриджингу у Wireshark',
          detail: 'Подивіться одночасно на два рівні: **1) Заголовок VXLAN**: `Flags: 0x0800 (VNI Flag: True)`, `VNI: 10010` (L2-сегмент). **2) Внутрішній Ethernet II**: `Source` і `Destination` — це **реальні MAC-адреси хостів**, а `Inner IP SIP/DIP` належать до **однієї підмережі** (`10.10.10.11 -> 10.10.10.12`) із незменшеним `Inner TTL = 64`.'
        },
        {
          term: 'Візуальна сигнатура №2: кадр L3VNI Symmetric IRB у Wireshark',
          detail: 'Безпомилковий відбиток: **1) Заголовок VXLAN**: `Flags: 0x0800`, `VNI: 50001` (L3VNI тенантного VRF). **2) Внутрішній Ethernet II**: `Source` і `Destination` — це **Router MAC (RMAC) комутаторів VTEP** (`00:fe:c8:01:11:11 -> 00:fe:c8:01:22:22`), а не MAC хостів чи Anycast `vMAC`! **3) Внутрішній IP**: `SIP/DIP` у **різних підмережах**, і `Inner TTL` уже `63` (`-1` від вхідного Leaf).'
        },
        {
          term: 'Швидке hex-декодування за зміщеннями (без GUI)',
          detail: 'У сирому hex від байта `0` Outer Eth: `[0..13]` Outer Eth (14B); `[14..33]` Outer IPv4 (20B, Proto `11` = `17` UDP на байті 23); `[34..41]` Outer UDP (8B, `dport` `12 b5` = `4789` на байтах 36–37, `csum` `00 00` на 40–41); `[42..49]` VXLAN (8B, `08 00 00 00` + 3B VNI + `00`); `[50..63]` Inner Eth (14B); `[64+]` Inner IP.'
        },
        {
          term: 'На які аномалії вказує дисектор Wireshark',
          detail: 'Типові дефекти у перехопленні: `VXLAN Flags: 0x00` (бракує біта `I` — ASIC дропає!), `Outer IP Flags: Don\'t fragment` разом із `More fragments` (заборонена зовнішня фрагментація!), `UDP dport != 4789` (потрібен `Decode As -> VXLAN`), або `Outer IP Length = 1500` при зависанні TCP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вибір точки перехоплення SPAN / ERSPAN',
          detail: 'Зняття дампа на **транзитному порту Spine** або **аплінку Leaf** показує повний інкапсульований пакет. Апаратний SPAN на Nexus 9000 дзеркалює транзитні пакети прозоро, тоді як `ethanalyzer` бачить лише те, що передано на CPU.'
        },
        {
          title: 'Декодування нестандартних портів (`8472`) у Wireshark/tshark',
          detail: 'Вбудований дисектор Wireshark автоматично розбирає UDP-порт `4789`. Для застарілих гіпервізорів на UDP `8472` передайте `-d udp.port==8472,vxlan` у `tshark` або використайте *Analyze -> Decode As* у GUI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте невідфільтрований високошвидкісний ERSPAN або CPU-дамп на завантажених 100G/400G аплінках. Завжди застосовуйте вузький фільтр ACL (`udp port 4789` і конкретні IP VTEP).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Видаляйте тимчасові сесії SPAN/ERSPAN одразу після зняття потрібного PCAP (`no monitor session 1`) і перевіряйте `show monitor session all` на відсутність активних сесій.'
        }
      ],
      cliTitles: [
        'Синтетичний розбір Wireshark: бриджований кадр L2VNI Type-2 (Simulated evidence)',
        'Синтетичний розбір Wireshark: маршрутизований кадр L3VNI Symmetric IRB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): порівняння Frame 1 (`VNI 10010`, Inner MAC `Host-A -> Host-B`, `Inner TTL=64`, одна підмережа) і Frame 2 (`VNI 50001`, Inner MAC `Leaf1-RMAC -> Leaf2-RMAC`, `Inner TTL=63`, різні підмережі) наочно демонструє різницю L2VNI та L3VNI у площині даних.',
      comparisonTable: {
        title: 'Візуальний чеклист Wireshark: Frame 1 (L2VNI) проти Frame 2 (L3VNI)',
        headers: ['Поле у Wireshark', 'Frame 1: L2VNI Type-2 Bridged', 'Frame 2: L3VNI Symmetric IRB'],
        rows: [
          ['Outer TTL (після 1 хопа Spine)', '254', '254'],
          ['Прапорці VXLAN / VNI', '0x0800 / VNI 10010 (L2VNI)', '0x0800 / VNI 50001 (L3VNI)'],
          ['Inner Ethernet Src -> Dst', 'Host-A MAC -> Host-B MAC', 'Leaf1-RMAC -> Leaf2-RMAC'],
          ['Підмережі Inner IP', 'Одна підмережа (10.10.10.11 -> 10.10.10.12)', 'Різні підмережі (10.10.10.11 -> 10.10.20.21)'],
          ['Inner IP TTL у транзиті', '64 (не зменшений)', '63 (уже зменшений на Leaf-1)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wireshark показує UDP destination port `8472` із нерозшифрованим `Data (114 bytes)` замість розбору VXLAN і Inner Ethernet',
          causes: [
            'Застарілий VTEP надсилає VXLAN на UDP `8472` замість стандарту IANA `4789`.',
            'Стандартна евристика Wireshark привʼязує дисектор `vxlan` лише до порту `4789`.'
          ],
          resolution: [
            'У Wireshark GUI натисніть правою кнопкою на UDP `8472` -> `Decode As...` -> вкажіть `VXLAN` (або `tshark -d udp.port==8472,vxlan`).',
            'Перевірте байт 0 на `0x08` і переведіть VTEP-відправник на `dstport 4789` при роботі з NX-OS.'
          ]
        },
        {
          symptom: 'Перехоплений пакет L3VNI має `Inner Eth Dst = 00:00:22:22:33:33` (Anycast `vMAC`) замість `Leaf2-RMAC`, і Leaf 2 його відкидає',
          causes: [
            'Вхідний VTEP не отримав RMAC віддаленого VTEP із EVPN Type-2/Type-5 та помилково передав локальний `vMAC`.',
            'Extended community `Router MAC` у BGP EVPN відфільтроване хибним route-map на Spine/RR.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn` на наявність extended community `Router MAC` та `send-community extended` на RR/Spine.',
            'Переконайтеся, що `show nve peers detail` на Leaf 1 показує справжній RMAC Leaf 2.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування сирого Hex і дампів Wireshark VXLAN',
        objectives: [
          'Декодувати сирі байти hex VXLAN у поля Outer Eth, Outer IP, UDP, VXLAN та Inner Eth',
          'Виявляти L2VNI проти L3VNI та помилки заголовків із перехоплень'
        ],
        steps: [
          'За даною 8-байтною hex-послідовністю VXLAN `08 00 00 00 00 c3 51 00`, за якою йде `00 fe c8 01 22 22 00 fe c8 01 11 11 08 00`, розшифруйте: (а) прапорець I, (б) десятковий VNI, (в) чи це L2VNI або L3VNI, якщо `00fe.c801.2222` є RMAC Leaf-2, та (г) Inner EtherType.',
          'Поясніть, чому у Frame 1 та Frame 2 вище `Outer TTL: 254`, тоді як `Inner TTL` дорівнює `64` у Frame 1 і `63` у Frame 2.',
          'Запишіть фільтр відображення `tshark` для виділення лише пакетів VXLAN `VNI 50001` із внутрішнім призначенням `10.10.20.21` (`vxlan.vni == 50001 && ip.dst == 10.10.20.21`).'
        ]
      },
      interviewQA: [
        {
          q: 'Дивлячись на дамп Wireshark пакета VXLAN на порту Spine, як найшвидше визначити, чи це L2VNI-бриджинг, чи L3VNI Symmetric IRB?',
          a: 'B1-B2: Перевірте значення VNI та внутрішні MAC-адреси — у L2VNI видно MAC хостів, а в L3VNI видно Router MAC (RMAC) комутаторів Leaf. Деталі Senior: У L2VNI VNI відповідає L2-сегменту, `Inner SMAC/DMAC` належать хостам, `Inner IP` у спільній підмережі, а `Inner TTL` не зменшений (`64`). У L3VNI VNI належить VRF, `Inner SMAC/DMAC` — це `Ingress RMAC -> Egress RMAC`, а `Inner TTL` уже зменшений на 1 (`63`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в розборі Wireshark для VXLAN на IPv4 underlay поле Outer UDP Checksum майже завжди дорівнює `0x0000`?',
          a: 'B1-B2: Тому що RFC 7348 дозволяє пропускати зовнішню контрольну суму UDP в IPv4, щоб не гальмувати комутатори. Деталі Senior: Підрахунок зовнішньої суми UDP по всьому вкладеному кадру Ethernet потребує додаткового буферного проходу в ASIC і дублює захист зовнішнього FCS та внутрішніх сум. `0x0000 (unverified)` у IPv4 VXLAN — це норма.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо перехоплення Wireshark на Spine-1 показує `Outer TTL = 254` і `Inner TTL = 63` для пакета L3VNI, яким буде Inner TTL на Host D?',
          a: 'B1-B2: `62`, тому що вихідний Leaf зменшить Inner TTL ще раз під час маршрутизації з L3VNI. Деталі Senior: Spine-1 уже зменшив `Outer TTL` (`255 -> 254`), а Leaf-1 зменшив `Inner TTL` (`64 -> 63`) при вході в L3VNI. При декапсуляції L3VNI і пошуку у VRF Leaf-2 зменшить `Inner TTL` удруге (`63 -> 62`).',
          difficulty: 'Senior'
        },
        {
          q: 'Який артефакт у дампі миттєво викриває несправний програмний VTEP або невірний гіпервізор замість апаратного Nexus 9000?',
          a: 'B1-B2: Порт призначення, відмінний від 4789 (наприклад, `8472`), відсутній прапорець I `0x08` (`Flags: 0x0000`), або ввімкнені біти GPE/GPO у заголовку VXLAN. Деталі Senior: Cloud Scale ASIC генерують чисті заголовки RFC 7348 (`dport 4789`, `Flags: 0x0800`, нулі в резервах, `DF=1`). Прапорці `0x0000`, порт `8472` чи фрагментація зовнішнього IP (`MF=1`) одразу вказують на помилку програмного VTEP або проміжного маршрутизатора.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Opisane syntetyczne zrzuty Wireshark VXLAN: dekodowanie ramek L2VNI Type-2 vs L3VNI IRB',
      designBrief:
        'Przećwicz czytanie drzewa pakietów Wireshark oraz przesunięć hex na opisanych zrzutach syntetycznych (`Simulated evidence`), aby błyskawicznie odróżniać ramki mostkowane L2VNI od routowanych L3VNI Symmetric IRB, rozpoznawać RMAC i wykrywać błędne flagi lub obcięcie MTU.',
      overview:
        'Gdy fabryka EVPN-VXLAN zachowuje się nieprawidłowo, zrzut pakietów z portu SPAN na Spine lub uplinku VTEP ujawnia prawdę w kilka sekund — pod warunkiem umiejętności czytania podwójnych nagłówków Ethernet/IP. Dzięki opisanym **syntetycznym zrzutom Wireshark (`Simulated evidence`)** od razu odróżnisz **mostkowanie L2VNI** od **routingu L3VNI Symmetric IRB**, zweryfikujesz bit `0x08`, entropię UDP `4789` oraz wykryjesz błędy RMAC lub TTL.',
      keyConcepts: [
        {
          term: 'Sygnatura wizualna #1: ramka mostkowana L2VNI w Wireshark',
          detail: 'Spójrz jednocześnie na dwie warstwy: **1) Nagłówek VXLAN**: `Flags: 0x0800 (VNI Flag: True)`, `VNI: 10010` (segment L2). **2) Wewnętrzny Ethernet II**: `Source` i `Destination` to **adresy MAC hostów końcowych**, a `Inner IP SIP/DIP` należą do **tej samej podsieci** (`10.10.10.11 -> 10.10.10.12`) z nienaruszonym `Inner TTL = 64`.'
        },
        {
          term: 'Sygnatura wizualna #2: ramka L3VNI Symmetric IRB w Wireshark',
          detail: 'Nieomylny odcisk palca: **1) Nagłówek VXLAN**: `Flags: 0x0800`, `VNI: 50001` (L3VNI danego VRF). **2) Wewnętrzny Ethernet II**: `Source` i `Destination` to **Router MAC (RMAC) przełączników VTEP** (`00:fe:c8:01:11:11 -> 00:fe:c8:01:22:22`), a nie MAC hostów czy Anycast `vMAC`! **3) Wewnętrzny IP**: `SIP/DIP` są w **różnych podsieciach**, a `Inner TTL` ma już wartość `63` (`-1` z wejściowego Leafa).'
        },
        {
          term: 'Szybkie dekodowanie hex według offsetów (bez GUI)',
          detail: 'W surowym hex od bajtu `0` Outer Eth: `[0..13]` Outer Eth (14B); `[14..33]` Outer IPv4 (20B, Proto `11` = `17` UDP na bajcie 23); `[34..41]` Outer UDP (8B, `dport` `12 b5` = `4789` na bajtach 36–37, `csum` `00 00` na 40–41); `[42..49]` VXLAN (8B, `08 00 00 00` + 3B VNI + `00`); `[50..63]` Inner Eth (14B); `[64+]` Inner IP.'
        },
        {
          term: 'Jakie anomalie sygnalizuje dekoder Wireshark',
          detail: 'Częste usterki widoczne na zrzucie: `VXLAN Flags: 0x00` (brak bitu `I` — ASIC odrzuca!), `Outer IP Flags: Don\'t fragment` wraz z `More fragments` (niedozwolona fragmentacja zewnętrzna!), `UDP dport != 4789` (wymagane `Decode As -> VXLAN`) lub `Outer IP Length = 1500` przy zawieszeniu sesji TCP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wybór punktu przechwytywania SPAN / ERSPAN',
          detail: 'Przechwytywanie na **tranzytowym porcie Spine** lub **uplinku Leaf** pokazuje pełny skapsułkowany pakiet. Sprzętowy SPAN na Nexus 9000 kopiuje ruch liniowy przezroczyście, podczas gdy `ethanalyzer` widzi wyłącznie pakiety kierowane do CPU.'
        },
        {
          title: 'Dekodowanie niestandardowych portów (`8472`) w Wireshark/tshark',
          detail: 'Wbudowany dekoder Wireshark automatycznie rozpoznaje port UDP `4789`. Przy starszych hiperwizorach na UDP `8472` użyj `-d udp.port==8472,vxlan` w `tshark` lub opcji *Analyze -> Decode As* w GUI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj niefiltrowanej sesji ERSPAN o wysokim natężeniu ani zrzutu CPU na wysyconych uplinkach 100G/400G. Zawsze stosuj precyzyjny filtr ACL (`udp port 4789` i docelowe IP VTEP).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Usuwaj tymczasowe sesje SPAN/ERSPAN natychmiast po zebraniu potrzebnego pliku PCAP (`no monitor session 1`) i sprawdzaj `show monitor session all`, aby nie zostawić aktywnych sesji.'
        }
      ],
      cliTitles: [
        'Syntetyczna analiza Wireshark: mostkowana ramka L2VNI Type-2 (Simulated evidence)',
        'Syntetyczna analiza Wireshark: routowana ramka L3VNI Symmetric IRB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): porównanie Frame 1 (`VNI 10010`, Inner MAC `Host-A -> Host-B`, `Inner TTL=64`, ta sama podsieć) z Frame 2 (`VNI 50001`, Inner MAC `Leaf1-RMAC -> Leaf2-RMAC`, `Inner TTL=63`, różne podsieci) jednoznacznie odróżnia mostkowanie L2VNI od Symmetric IRB L3VNI.',
      comparisonTable: {
        title: 'Wizualna lista kontrolna Wireshark: Frame 1 (L2VNI) vs Frame 2 (L3VNI)',
        headers: ['Pole w Wireshark', 'Frame 1: L2VNI Type-2 Bridged', 'Frame 2: L3VNI Symmetric IRB'],
        rows: [
          ['Outer TTL (po 1 skoku Spine)', '254', '254'],
          ['Flagi VXLAN / VNI', '0x0800 / VNI 10010 (L2VNI)', '0x0800 / VNI 50001 (L3VNI)'],
          ['Inner Ethernet Src -> Dst', 'Host-A MAC -> Host-B MAC', 'Leaf1-RMAC -> Leaf2-RMAC'],
          ['Podsieci Inner IP', 'Ta sama podsieć (10.10.10.11 -> 10.10.10.12)', 'Różne podsieci (10.10.10.11 -> 10.10.20.21)'],
          ['Inner IP TTL w tranzycie', '64 (bez dekrementacji)', '63 (już zmniejszony przez Leaf-1)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wireshark pokazuje docelowy port UDP `8472` z nieczytelnym `Data (114 bytes)` zamiast dekodowania VXLAN i Inner Ethernet',
          causes: [
            'Starszy VTEP wysyła VXLAN na UDP `8472` zamiast standardu IANA `4789`.',
            'Domyślna heurystyka Wireshark wiąże dekoder `vxlan` wyłącznie z portem `4789`.'
          ],
          resolution: [
            'W Wireshark GUI kliknij prawym przyciskiem pakiet UDP `8472` -> `Decode As...` -> ustaw `VXLAN` (lub `tshark -d udp.port==8472,vxlan`).',
            'Zweryfikuj bajt 0 jako `0x08` i przestaw nadający VTEP na `dstport 4789` przy współpracy z NX-OS.'
          ]
        },
        {
          symptom: 'Przechwycony pakiet L3VNI ma `Inner Eth Dst = 00:00:22:22:33:33` (Anycast `vMAC`) zamiast `Leaf2-RMAC`, i Leaf 2 go odrzuca',
          causes: [
            'Wejściowy VTEP nie uzyskał RMAC zdalnego VTEP z EVPN Type-2/Type-5 i błędnie wysłał lokalny `vMAC`.',
            'Extended community `Router MAC` w BGP EVPN zostało odfiltrowane przez błędną mapę tras na Spine/RR.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn` pod kątem extended community `Router MAC` oraz `send-community extended` na RR/Spine.',
            'Upewnij się, że `show nve peers detail` na Leaf 1 wyświetla właściwy RMAC Leaf 2.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie surowego Hex i zrzutów Wireshark VXLAN',
        objectives: [
          'Zdekodować surowe bajty hex VXLAN na pola Outer Eth, Outer IP, UDP, VXLAN i Inner Eth',
          'Rozpoznawać L2VNI vs L3VNI oraz błędy nagłówków z przechwyconych pakietów'
        ],
        steps: [
          'Mając 8-bajtową sekwencję hex VXLAN `08 00 00 00 00 c3 51 00`, po której następuje `00 fe c8 01 22 22 00 fe c8 01 11 11 08 00`, odkoduj: (a) flagę I, (b) dziesiętny VNI, (c) czy jest to L2VNI czy L3VNI, jeśli `00fe.c801.2222` to RMAC Leaf-2, oraz (d) Inner EtherType.',
          'Wyjaśnij, dlaczego w Frame 1 i Frame 2 powyżej `Outer TTL: 254`, podczas gdy `Inner TTL` wynosi `64` w Frame 1 i `63` w Frame 2.',
          'Napisz filtr wyświetlania `tshark` wyodrębniający wyłącznie pakiety VXLAN dla `VNI 50001` z wewnętrznym adresem docelowym `10.10.20.21` (`vxlan.vni == 50001 && ip.dst == 10.10.20.21`).'
        ]
      },
      interviewQA: [
        {
          q: 'Patrząc na zrzut Wireshark pakietu VXLAN na porcie Spine, jak najszybciej rozpoznać, czy to mostkowanie L2VNI czy routing L3VNI Symmetric IRB?',
          a: 'B1-B2: Sprawdź wartość VNI oraz wewnętrzne adresy MAC — L2VNI pokazuje MAC hostów, natomiast L3VNI pokazuje Router MAC (RMAC) przełączników Leaf. Szczegóły Senior: W L2VNI VNI odpowiada segmentowi L2, `Inner SMAC/DMAC` należą do hostów, `Inner IP` są w jednej podsieci, a `Inner TTL` jest nietknięty (`64`). W L3VNI VNI należy do VRF, `Inner SMAC/DMAC` to `Ingress RMAC -> Egress RMAC`, a `Inner TTL` spadł już o 1 (`63`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w dekodowaniu Wireshark dla VXLAN w underlayu IPv4 pole Outer UDP Checksum niemal zawsze wynosi `0x0000`?',
          a: 'B1-B2: Ponieważ RFC 7348 zezwala na pomijanie zewnętrznej sumy kontrolnej UDP w IPv4, aby nie spowalniać przełączników sprzętowych. Szczegóły Senior: Liczenie zewnętrznej sumy UDP po całej wewnętrznej ramce Ethernet wymaga dodatkowego buforowania w ASIC i dubluje ochronę zewnętrznego FCS oraz wewnętrznych sum. Wartość `0x0000 (unverified)` w IPv4 VXLAN jest całkowicie prawidłowa.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli zrzut Wireshark na Spine-1 pokazuje `Outer TTL = 254` i `Inner TTL = 63` dla pakietu L3VNI, jaka będzie wartość Inner TTL po dotarciu do Host D?',
          a: 'B1-B2: `62`, ponieważ wyjściowy Leaf zmniejszy Inner TTL jeszcze raz podczas routingu z L3VNI. Szczegóły Senior: Spine-1 zmniejszył już `Outer TTL` (`255 -> 254`), a Leaf-1 zmniejszył `Inner TTL` (`64 -> 63`) przy wejściu w L3VNI. Po dekapsulacji L3VNI i wyszukaniu w VRF Leaf-2 ponownie dekrementuje `Inner TTL` (`63 -> 62`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki artefakt w zrzucie pakietów natychmiast zdradza uszkodzony programowy VTEP lub błędny hiperwizor zamiast sprzętowego Nexus 9000?',
          a: 'B1-B2: Port docelowy inny niż 4789 (np. `8472`), brak bitu flagi I `0x08` (`Flags: 0x0000`) albo bity GPE/GPO ustawione w nagłówku VXLAN. Szczegóły Senior: Układy Cloud Scale ASIC emitują czyste nagłówki RFC 7348 (`dport 4789`, `Flags: 0x0800`, wyzerowane pola rezerwy, `DF=1`). Flagi `0x0000`, port `8472` czy fragmentacja zewnętrznego IP (`MF=1`) wskazują wprost na błąd programowego VTEP lub routera tranzytowego.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 11. evpn5d2b-dp-df-pmtud-blackholes
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-df-pmtud-blackholes',
    {
      title: 'Зовнішній біт DF, правило заборони фрагментації RFC 7348 та чорні діри PMTUD / TCP MSS',
      designBrief:
        'Діагностуйте тихі чорні діри для великих пакетів, спричинені правилом RFC 7348 «VXLAN НЕ МОЖНА фрагментувати», поведінкою `Outer DF=1`, сліпотою ICMP Fragmentation Needed на межі VTEP та вибором між TCP MSS clamping і jumbo MTU.',
      overview:
        'Один із найпідступніших збоїв у дата-центрі виглядає так: `ping` проходить, BGP і EVPN повністю `Up`, запрошення SSH зʼявляється — а потім **TLS handshake, копіювання SMB або реплікація БД намертво зависають**. Майже завжди причиною є **чорна діра MTU інкапсуляції**, посилена суворою забороною фрагментації в RFC 7348 та збоєм **Path MTU Discovery (PMTUD)** на межі VTEP.',
      keyConcepts: [
        {
          term: 'Правило RFC 7348: VTEP і маршрутизатори НЕ ПОВИННІ фрагментувати VXLAN',
          detail: 'RFC 7348 Section 4.3 прямо забороняє VTEP фрагментувати VXLAN-пакети, а транзитні маршрутизатори зобовʼязані відкидати пакети, що перевищують MTU (оскільки NX-OS ставить **`Outer DF=1` (`0x02`)** в IPv4, а IPv6 узагалі не фрагментує в дорозі). Складання мільйонів фрагментів перевантажило б ASIC.'
        },
        {
          term: 'Чому PMTUD ламається на межі VTEP (сліпота ICMP)',
          detail: 'Host A шле `1500B` TCP (`Inner DF=1`). Leaf 1 інкапсулює його в `1550B` Outer IPv4 (`Outer DF=1`). Проміжний WAN-маршрутизатор із `MTU 1500` відкидає пакет і шле **ICMP Type 3 Code 4 (Fragmentation Needed)** назад на **Outer SIP = Leaf 1 VTEP (`10.255.0.11`)**, а НЕ до Host A! Leaf 1 зазвичай не може транслювати цей зовнішній ICMP у внутрішній ICMP до Host A — виникає **тиха чорна діра**.'
        },
        {
          term: 'Поведінка зовнішнього біта DF: копіювання проти фіксованого `df-bit`',
          detail: 'На Cisco Nexus 9000 Cloud Scale ASIC інкапсуляція VXLAN виставляє `Outer DF=1` за замовчуванням. Навіть якщо хост усередині скинув `Inner DF=0`, VTEP однаково не фрагментує зовнішній пакет згідно з RFC 7348.'
        },
        {
          term: 'TCP MSS Clamping (`ip tcp adjust-mss`) проти наскрізного Jumbo MTU',
          detail: '**Найкраще рішення**: забезпечити у underlay IP MTU >= `Tenant_Max_IP_MTU + Encap` (`mtu 9216` у ЦОД; `>= 1600` через DCI). **Резервний обхід (обмежений WAN)**: якщо канал DCI жорстко обмежений `1500B`, увімкніть **`ip tcp adjust-mss 1360`** на Border SVI/L3Out — памʼятаючи, що **TCP MSS clamping ніколи не рятує великі пакети UDP** (QUIC, IPsec, NFS/UDP, DNSSEC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Діагностика класичного симптому «малі пінги йдуть, великі передачі висять»',
          detail: 'Звичайний `ping` (`64B`–`100B` -> `~150B` у VXLAN) і `TCP SYN` (`60B`) вільно проходять крізь `1500B` канал. Щойно сертифікат TLS чи блок даних `1500B` роздувається до `1550B+`, він гине на `1500B` пляшковому горлі без сповіщення хоста.'
        },
        {
          title: 'Вразливість QUIC / UDP / протоколів сховищ',
          detail: 'Сучасні застосунки на базі **HTTP/3 (QUIC)**, WireGuard/IPsec та UDP-реплікації обходять TCP MSS clamping. Лише реальний запас MTU в underlay (`>= 1600B` або `9216B`) остаточно лікує чорні діри.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не використовуйте `ip tcp adjust-mss` як ліниву заміну виправленню `1500B` порту всередині фабрики Spine-Leaf — це маскує проблему і залишає UDP/QUIC неробочими. Перевіряйте також навантаження CoPP від пантів TCP SYN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `checkpoint pre-mss-mtu` перед додаванням `ip tcp adjust-mss` на Border SVI/L3Out. Якщо перехоплення SYN навантажить CPU, приберіть `no ip tcp adjust-mss` або виконайте `rollback running-config checkpoint pre-mss-mtu`.'
        }
      ],
      cliTitles: [
        'Доведення чорної діри PMTUD за допомогою зондування underlay із DF-бітом (Simulated evidence)',
        'Аварійне обмеження TCP MSS на обмеженому WAN Border L3Out (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping 10.255.0.21 packet-size 1500 df-bit` проходить (`5/5`), тоді як `packet-size 1550 df-bit` падає (`100% packet loss`), точно ізолюючи вузьке місце MTU; `ip tcp adjust-mss 1360` на обмеженому WAN-краї відновлює TCP-передачі (`1360 + 40 + 50 = 1450B <= 1500B`).',
      comparisonTable: {
        title: 'Усунення вузьких місць MTU VXLAN: Jumbo MTU у underlay проти TCP MSS Clamping',
        headers: ['Критерій', 'Підняти MTU у underlay (>= 1600 / 9216)', 'TCP MSS Clamping (`ip tcp adjust-mss`)'],
        rows: [
          ['Лікує TCP (HTTPS, SMB, SSH, SQL)?', 'Так (проходять повні кадри 1500B/9000B)', 'Так (зменшує MSS у TCP SYN/SYN-ACK)'],
          ['Лікує UDP / QUIC / IPsec / vMotion?', 'Так (фрагментація не потрібна)', 'Ні (UDP/QUIC ігнорують TCP MSS)'],
          ['Вплив на ASIC', '100% апаратна швидкість лінії', 'Інспекція/перепис TCP SYN (ризик CPU/CoPP)'],
          ['Правильна сфера застосування', 'Обовʼязково в ЦОД Spine-Leaf та сучасному DCI', 'Тимчасовий обхід для жорсткого 1500B WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі підключаються по SSH через DCI VXLAN, але `scp`, `https` і `kubectl` зависають наглухо',
          causes: [
            'Проміжний операторський канал між Border Gateway DC1 і DC2 обмежує IP MTU на `1500B`, відкидаючи `1550B` VXLAN `DF=1` пакети.',
            'ICMP Type 3 Code 4 повертається на VTEP IP, де губиться чи не доходить до клієнта.'
          ],
          resolution: [
            'Виконайте `ping <remote-vtep> source <local-vtep> df-bit packet-size 1550` (та `1570` для IPv6), щоб точно підтвердити поріг дропу.',
            'Підніміть MTU DCI-каналу через оператора до `>= 1600` (бажано `9216`), а як тимчасовий захід для TCP додайте `ip tcp adjust-mss 1360` на Border L3Out.'
          ]
        },
        {
          symptom: 'IPv4 TCP запрацював із MSS clamping поверх вузького VXLAN-тунелю, але HTTP/3 (QUIC) і NFSv4/UDP досі висять',
          causes: [
            'QUIC та UDP не використовують TCP SYN handshake, тому `ip tcp adjust-mss` на них не діє.',
            'Обмеження `1500B` у underlay продовжує дропати `1550B` пакети UDP/QUIC.'
          ],
          resolution: [
            'Усуньте обмеження `1500B` у underlay, піднявши IP MTU щонайменше до `1550B` (IPv4) / `1570B` (IPv6).',
            'До розширення каналу знизьте MTU на кінцевих хостах або тимчасово вимкніть QUIC для переходу клієнтів на HTTPS/TCP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція та усунення чорної діри VXLAN PMTUD',
        objectives: [
          'Пояснити, чому зовнішні ICMP Fragmentation Needed не доходять до хостів тенанта',
          'Обчислити точний безпечний TCP MSS для обмеженого 1500B WAN-каналу'
        ],
        steps: [
          'Простежте ситуацію, коли Host A (`10.10.10.11`) шле `1500B` TCP (`DF=1`) через Leaf-1 (`10.255.0.11`) через `1500B` WAN-маршрутизатор до Leaf-2 (`10.255.0.12`). Назвіть точні IP-адреси відкинутого пакета та ICMP Type 3 Code 4.',
          'Обчисліть максимальний безпечний TCP MSS для IPv4 тенанта крізь `1500B` IPv4 VXLAN (`1500 - 50 VXLAN - 40 TCP/IP = 1410B`, або `1360B` із запасом на IPsec).',
          'Поясніть, чому `ip tcp adjust-mss 1360` відновлює HTTPS, залишаючи `1472B` UDP-пінги зламаними.'
        ]
      },
      interviewQA: [
        {
          q: 'Що приписує RFC 7348 щодо IP-фрагментації інкапсульованих пакетів VXLAN?',
          a: 'B1-B2: VTEP і маршрутизатори не повинні фрагментувати пакети VXLAN; завеликі пакети потрібно відкидати. Деталі Senior: RFC 7348 Section 4.3 забороняє VTEP фрагментувати VXLAN і рекомендує ставити `DF=1` у зовнішньому IPv4. Транзитні маршрутизатори відкидають пакети понад MTU, щоб уникнути катастрофічного перевантаження збіркою фрагментів на високошвидкісних ASIC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому малі `ping` та вхід по SSH працюють крізь проблемне MTU VXLAN, тоді як HTTPS і копіювання SMB зависають?',
          a: 'B1-B2: Малі пінги й ключі SSH вміщуються до 1500 байтів навіть після додавання заголовків VXLAN, а великі пакети даних перевищують MTU і губляться. Деталі Senior: `64B` ICMP перетворюється на `~150B` і проходить, тоді як `1500B` сертифікат TLS або блок SMB зростає до `1550B+` (`DF=1`) і тихо дропається на будь-якому `1500B` лінку underlay.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому стандартний Path MTU Discovery (PMTUD) зазвичай не інформує сервер тенанта про вузьке місце MTU в underlay VXLAN?',
          a: 'B1-B2: Маршрутизатор повертає ICMP-помилку «Fragmentation Needed» на IP комутатора VTEP, а не на IP сервера тенанта. Деталі Senior: Транзитний маршрутизатор бачить лише зовнішній заголовок і відповідає ICMP Type 3 Code 4 на `Outer SIP` (loopback VTEP). VTEP зазвичай не транслює зовнішній ICMP назад у внутрішній VRF до хоста, тому сервер продовжує слати завеликі кадри.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли `ip tcp adjust-mss` доречний у дизайні VXLAN і який трафік він усе одно не врятує?',
          a: 'B1-B2: Це виправданий тимчасовий обхід на жорстко обмежених 1500B WAN/DCI краях, але він не захищає UDP, QUIC та протоколи сховищ. Деталі Senior: Зменшення TCP MSS (напр., `1360B`) знижує розмір TCP-сегментів у `SYN`/`SYN-ACK`, однак HTTP/3 (QUIC), IPsec, DNSSEC і UDP-сховища ігнорують TCP MSS і далі падатимуть, доки фізичне MTU underlay не буде піднято до `>= 1550B`/`1570B`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Zewnętrzny bit DF, reguła zakazu fragmentacji RFC 7348 oraz czarne dziury PMTUD / TCP MSS',
      designBrief:
        'Diagnozuj ciche czarne dziury dużych pakietów wywołane zasadą RFC 7348 „VXLAN NIE WOLNO fragmentować”, zachowaniem `Outer DF=1`, ślepotą ICMP Fragmentation Needed na granicy VTEP oraz wyborem między TCP MSS clamping a jumbo MTU.',
      overview:
        'Jedna z najbardziej podstępnych awarii w centrum danych wygląda tak: `ping` działa, BGP i EVPN są w pełni `Up`, pojawia się ekran logowania SSH — a następnie **uzgadnianie TLS, kopiowanie SMB lub replikacja bazy danych całkowicie zamierają**. Prawie zawsze przyczyną jest **czarna dziura MTU enkapsulacji**, wzmocniona przez rygorystyczny zakaz fragmentacji z RFC 7348 oraz zawodzące **Path MTU Discovery (PMTUD)** na granicy VTEP.',
      keyConcepts: [
        {
          term: 'Zasada RFC 7348: VTEP i routery NIE MOGĄ fragmentować VXLAN',
          detail: 'RFC 7348 Section 4.3 wprost zabrania VTEP fragmentowania pakietów VXLAN, a routery tranzytowe muszą odrzucać pakiety przekraczające MTU (ponieważ NX-OS ustawia **`Outer DF=1` (`0x02`)** w IPv4, a IPv6 w ogóle nie fragmentuje w locie). Składanie milionów fragmentów przeciążyłoby układy ASIC.'
        },
        {
          term: 'Dlaczego PMTUD zawodzi na granicy VTEP (ślepota ICMP)',
          detail: 'Host A wysyła `1500B` TCP (`Inner DF=1`). Leaf 1 kapsułkuje go w `1550B` Outer IPv4 (`Outer DF=1`). Pośredni router WAN z `MTU 1500` odrzuca pakiet i odsyła **ICMP Type 3 Code 4 (Fragmentation Needed)** na **Outer SIP = Leaf 1 VTEP (`10.255.0.11`)**, a NIE do Host A! Leaf 1 zazwyczaj nie potrafi przełożyć tego zewnętrznego ICMP na wewnętrzny ICMP do Host A — powstaje **cicha czarna dziura**.'
        },
        {
          term: 'Zachowanie zewnętrznego bitu DF: kopiowanie vs stałe `df-bit`',
          detail: 'Na układach Cisco Nexus 9000 Cloud Scale ASIC enkapsulacja VXLAN domyślnie ustawia `Outer DF=1`. Nawet jeśli host wewnątrz wyzerował `Inner DF=0`, VTEP nadal nie powinien fragmentować zewnętrznego pakietu zgodnie z RFC 7348.'
        },
        {
          term: 'TCP MSS Clamping (`ip tcp adjust-mss`) vs pełne Jumbo MTU',
          detail: '**Najlepsze rozwiązanie**: zapewnić w underlayu IP MTU >= `Tenant_Max_IP_MTU + Encap` (`mtu 9216` w DC; `>= 1600` na DCI). **Obejście awaryjne (ograniczony WAN)**: gdy łącze DCI ma twardy limit `1500B`, włącz **`ip tcp adjust-mss 1360`** na Border SVI/L3Out — pamiętając, że **TCP MSS clamping nigdy nie naprawia dużych pakietów UDP** (QUIC, IPsec, NFS/UDP, DNSSEC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Diagnoza klasycznego objawu „małe pingi przechodzą, duże transfery wiszą”',
          detail: 'Zwykły `ping` (`64B`–`100B` -> `~150B` w VXLAN) oraz `TCP SYN` (`60B`) swobodnie mieszczą się w `1500B`. Gdy certyfikat TLS lub blok `1500B` urośnie do `1550B+`, ginie na wąskim gardle `1500B` bez powiadomienia hosta.'
        },
        {
          title: 'Podatność QUIC / UDP / protokołów storage',
          detail: 'Nowoczesne aplikacje oparte o **HTTP/3 (QUIC)**, WireGuard/IPsec oraz replikację UDP omijają TCP MSS clamping. Jedynie realny zapas MTU w underlayu (`>= 1600B` lub `9216B`) definitywnie usuwa czarne dziury.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie stosuj `ip tcp adjust-mss` jako leniwego zastępstwa za naprawę portu `1500B` wewnątrz fabryki Spine-Leaf — maskuje to problem i pozostawia UDP/QUIC zepsute. Sprawdź też wpływ przechwytywania TCP SYN na kolejkę CoPP CPU.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-mss-mtu` przed wdrożeniem `ip tcp adjust-mss` na Border SVI/L3Out. Jeśli obsługa SYN obciąży CPU, usuń `no ip tcp adjust-mss` lub przywróć stan przez `rollback running-config checkpoint pre-mss-mtu`.'
        }
      ],
      cliTitles: [
        'Udowodnienie czarnej dziury PMTUD przez sondowanie underlayu z bitem DF (Simulated evidence)',
        'Awaryjne ograniczenie TCP MSS na ograniczonym łączu WAN Border L3Out (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping 10.255.0.21 packet-size 1500 df-bit` kończy się sukcesem (`5/5`), podczas gdy `packet-size 1550 df-bit` zawodzi (`100% packet loss`), precyzyjnie wskazując wąskie gardło MTU; `ip tcp adjust-mss 1360` na ograniczonym brzegu WAN przywraca transfery TCP (`1360 + 40 + 50 = 1450B <= 1500B`).',
      comparisonTable: {
        title: 'Usuwanie wąskich gardeł MTU VXLAN: Jumbo MTU w underlayu vs TCP MSS Clamping',
        headers: ['Kryterium', 'Podniesienie MTU underlayu (>= 1600 / 9216)', 'TCP MSS Clamping (`ip tcp adjust-mss`)'],
        rows: [
          ['Naprawia TCP (HTTPS, SMB, SSH, SQL)?', 'Tak (pełne ramki 1500B/9000B przechodzą)', 'Tak (zmniejsza MSS w TCP SYN/SYN-ACK)'],
          ['Naprawia UDP / QUIC / IPsec / vMotion?', 'Tak (fragmentacja nie jest potrzebna)', 'Nie (UDP/QUIC ignorują TCP MSS)'],
          ['Wpływ na układ ASIC', '100% sprzętowa prędkość łącza', 'Inspekcja/przepisanie TCP SYN (ryzyko CPU/CoPP)'],
          ['Właściwe zastosowanie', 'Obowiązkowe w DC Spine-Leaf i skalowalnym DCI', 'Tymczasowe obejście dla twardego limitu 1500B WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy logują się przez SSH nad łączem DCI VXLAN, ale `scp`, `https` i `kubectl` zawieszają się bez końca',
          causes: [
            'Pośredni obwód operatorski między Border Gateway DC1 i DC2 tnie IP MTU na `1500B`, odrzucając pakiety `1550B` VXLAN `DF=1`.',
            'ICMP Type 3 Code 4 wraca na adres IP VTEP, gdzie ginie lub nie trafia do hosta.'
          ],
          resolution: [
            'Uruchom `ping <remote-vtep> source <local-vtep> df-bit packet-size 1550` (oraz `1570` dla IPv6), aby potwierdzić dokładny próg odrzucania.',
            'Podnieś MTU łącza DCI u operatora do `>= 1600` (docelowo `9216`), a tymczasowo dla TCP zastosuj `ip tcp adjust-mss 1360` na Border L3Out.'
          ]
        },
        {
          symptom: 'IPv4 TCP działa z MSS clamping nad wąskim tunelem VXLAN, lecz aplikacje HTTP/3 (QUIC) i NFSv4/UDP nadal stoją',
          causes: [
            'QUIC i UDP nie wykonują uzgadniania TCP SYN, więc `ip tcp adjust-mss` nie ma na nie żadnego wpływu.',
            'Limit `1500B` w underlayu dalej odrzuca pakiety `1550B` UDP/QUIC.'
          ],
          resolution: [
            'Usuń wąskie gardło `1500B` w underlayu, podnosząc IP MTU co najmniej do `1550B` (IPv4) / `1570B` (IPv6).',
            'Do czasu zwiększenia MTU zmniejsz MTU na hostach lub wyłącz tymczasowo QUIC, wymuszając powrót do HTTPS/TCP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja i rozwiązanie czarnej dziury VXLAN PMTUD',
        objectives: [
          'Wyjaśnić, dlaczego zewnętrzne ICMP Fragmentation Needed nie docierają do hostów najemcy',
          'Obliczyć dokładne bezpieczne TCP MSS dla ograniczonego łącza WAN 1500B'
        ],
        steps: [
          'Prześledź sytuację, gdy Host A (`10.10.10.11`) wysyła `1500B` TCP (`DF=1`) przez Leaf-1 (`10.255.0.11`) przez router WAN `1500B` do Leaf-2 (`10.255.0.12`). Podaj dokładne adresy IP odrzuconego pakietu oraz komunikatu ICMP Type 3 Code 4.',
          'Oblicz maksymalne bezpieczne TCP MSS dla najemcy IPv4 nad `1500B` IPv4 VXLAN (`1500 - 50 VXLAN - 40 TCP/IP = 1410B`, lub `1360B` z marginesem pod IPsec).',
          'Wyjaśnij, dlaczego `ip tcp adjust-mss 1360` przywraca HTTPS, pozostawiając pingi `1472B` UDP niesprawne.'
        ]
      },
      interviewQA: [
        {
          q: 'Co nakazuje RFC 7348 w kwestii fragmentacji IP kapsułkowanych pakietów VXLAN?',
          a: 'B1-B2: VTEP i routery nie mogą fragmentować pakietów VXLAN; zbyt duże pakiety należy odrzucać. Szczegóły Senior: RFC 7348 Section 4.3 zabrania VTEP fragmentowania VXLAN i zaleca ustawianie `DF=1` w zewnętrznym IPv4. Routery tranzytowe odrzucają pakiety powyżej MTU, aby nie przeciążać szybkich układów ASIC ponownym składaniem fragmentów UDP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego małe testy `ping` i logowanie SSH przechodzą przez uszkodzone MTU VXLAN, podczas gdy transfery HTTPS i SMB wiszą?',
          a: 'B1-B2: Małe pingi i klucze SSH mieszczą się poniżej 1500 bajtów nawet z nagłówkami VXLAN, natomiast pełnowymiarowe pakiety danych przekraczają MTU i są odrzucane. Szczegóły Senior: `64B` ICMP staje się `~150B` i przechodzi, podczas gdy `1500B` certyfikat TLS lub blok SMB rośnie do `1550B+` (`DF=1`) i ginie po cichu na dowolnym łączu `1500B` w underlayu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego standardowe Path MTU Discovery (PMTUD) zwykle nie informuje serwera najemcy o wąskim gardle MTU w underlayu VXLAN?',
          a: 'B1-B2: Router odsyła błąd ICMP „Fragmentation Needed” na adres IP przełącznika VTEP, a nie na adres IP serwera najemcy. Szczegóły Senior: Router tranzytowy widzi wyłącznie nagłówek zewnętrzny i odpowiada ICMP Type 3 Code 4 na `Outer SIP` (loopback VTEP). VTEP zazwyczaj nie tłumaczy zewnętrznego ICMP z powrotem do VRF najemcy, więc serwer dalej wysyła zbyt duże pakiety.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy `ip tcp adjust-mss` jest uzasadnione w projekcie VXLAN i jakiego ruchu nadal nie ochroni?',
          a: 'B1-B2: To akceptowalne obejście tymczasowe na twardo ograniczonych brzegach WAN/DCI 1500B, ale nie chroni ruchu UDP, QUIC ani protokołów storage. Szczegóły Senior: Obcięcie TCP MSS (np. `1360B`) zmniejsza segmenty TCP w `SYN`/`SYN-ACK`, lecz HTTP/3 (QUIC), IPsec, DNSSEC i UDP NFS ignorują MSS i nadal będą wpadać w czarną dziurę, dopóki MTU underlayu nie zostanie podniesione do `>= 1550B`/`1570B`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 12. evpn5d2b-dp-verification-diagnostics
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-dp-verification-diagnostics',
    {
      title: 'Верифікація та діагностика площини даних NX-OS: `ethanalyzer`, Cloud Scale ELAM і лічильники NVE',
      designBrief:
        'Перевіряйте пересилання даних VXLAN на Cisco Nexus 9000 за допомогою `show nve vni`, `show interface nve 1 counters`, `ethanalyzer` (з урахуванням обмеження CPU-punt) та концепцій/особливостей Cloud Scale ASIC ELAM (`tah elam`) для конкретних ASIC (`Simulated evidence`).',
      overview:
        'Діагностика живої фабрики Nexus 9000 EVPN-VXLAN вимагає чіткого розмежування **апаратного пересилання на швидкості лінії** та **трафіку керування, що пантиться на CPU**. Команди `show nve vni` і `show interface nve 1 counters` перевіряють стан тунелів і лічильники, `ethanalyzer` бачить кадри на CPU (ARP, BGP, glean), а **ELAM (Embedded Logic Analyzer Module)** захоплює один живий транзитний пакет *безпосередньо всередині конвеєра Cloud Scale ASIC*.',
      keyConcepts: [
        {
          term: '`show nve vni`, `show nve peers` та `show interface nve 1 counters`',
          detail: 'Завжди починайте тріаж площини даних із інтерфейсу NVE: `show nve vni` перевіряє статус `Up` для L2/L3 VNI та привʼязку BD/VRF; `show nve peers` підтверджує доступність віддалених VTEP і RMAC; `show interface nve 1 counters` відстежує `TX/RX Unicast` і `Multicast` пакети/байти на апаратному тунелі.'
        },
        {
          term: 'Критичне застереження `ethanalyzer`: лише CPU-пант трафік!',
          detail: '`ethanalyzer local interface inband` перехоплює пакети лише на **inband-шині CPU супервізора** (BGP, OSPF, пригнічення/gleaning ARP, ICMP до SVI, CoPP) — він **НЕ БАЧИТЬ транзитний трафік VXLAN**, що комутується в Cloud Scale ASIC порт-у-порт! Для апаратних потоків потрібні SPAN/ERSPAN або ELAM.'
        },
        {
          term: 'Концептуальна архітектура ELAM (Embedded Logic Analyzer Module)',
          detail: '**ELAM** робить миттєвий знімок одного живого пакета за апаратним тригером (`Outer` або `Inner` поля) прямо всередині ASIC без навантаження на CPU чи SPAN-портів, показуючи **точне рішення апаратури**: вхідний порт, VNI, влучання/промах таблиць MAC/L3, вихідний порт або **точний вектор дропу**.'
        },
        {
          term: 'Особливості синтаксису ELAM за платформами та ASIC',
          detail: 'ELAM **суворо залежить від ASIC** (`debug platform internal tah elam` на Nexus 9300-EX/FX/FX2/FX3/GX2 Cloud Scale «Tahoe/Homewood/Wolford» проти `ns` на старіших платформах). Багато-ASIC шасі потребують точного **`asic <0|1>`** і `slice`, що володіє вхідним портом (`show hardware internal tah interface`), а тригер може накладатися на `outer` або `inner` стадію.'
        }
      ],
      architectureDetails: [
        {
          title: 'Привʼязка фізичного порту до ASIC і Slice перед ELAM',
          detail: 'На багато-ASIC або багато-слайсових комутаторах Nexus 9000 запуск ELAM на `asic 0`, коли пакет входить через порт `asic 1`, дасть нуль спрацювань. Спочатку завжди перевіряйте `show hardware internal tah interface Ethernet1/49 | include "Asic|Slice"`.'
        },
        {
          title: 'Спочатку control/tunnel перевірка, потім ELAM',
          detail: 'ELAM — це точковий мікроскоп *після* перевірки `show nve vni`, `show nve peers`, `show ip route vrf`, `show mac address-table` та `show interface nve 1 counters`, бо за один запуск він ловить рівно **один пакет**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'ELAM використовує внутрішні команди `debug platform internal tah`. Ніколи не лишайте активні тригери ELAM після діагностики — завжди виконуйте `reset`. Так само завжди запускайте `ethanalyzer` із `limit-captured-frames` і вузьким `capture-filter`, щоб не перевантажити CPU.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Діагностика (`show`, обмежений `ethanalyzer`, одноразовий ELAM) не змінює конфігурацію за правильного очищення: завершіть `ethanalyzer` (`Ctrl+C`), виконайте `reset` у `debug platform internal tah elam` і видаліть тимчасові `monitor session`.'
        }
      ],
      cliTitles: [
        'Перевірка тунелю NVE, лічильників та CPU-пант `ethanalyzer` (Simulated evidence)',
        'Концептуальний робочий процес Cloud Scale ASIC ELAM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface nve 1 counters` фіксує зростання `TX/RX` VXLAN-пакетів; `ethanalyzer` декодує лише `ARP`/керування на CPU; а `ELAM report detail` показує точний результат пошуку в ASIC (`LU_VNI: 50001`, `RMAC match`, вихідний порт або `Drop Vector`).',
      comparisonTable: {
        title: 'Інструменти діагностики площини даних NX-OS: видимість та застереження',
        headers: ['Інструмент / команда', 'Який трафік видно', 'Вплив на продуктивність / ризик', 'Основне призначення'],
        rows: [
          ['`show nve vni` / `show interface nve 1 counters`', 'Стан тунелю й сумарні RX/TX лічильники', 'Нульовий (лише читання)', 'Перевірка Up VNI, пірів і наявності потоку'],
          ['`ethanalyzer local interface inband`', 'Тільки трафік на CPU (ARP, BGP, glean)', 'Низький за наявності ліміту і фільтра', 'Перевірка ARP suppression, gleaning і control plane'],
          ['SPAN / ERSPAN (`monitor session`)', 'Лінійний транзитний VXLAN у дроті', 'Може перевантажити порт призначення без фільтра', 'Повний аналіз кількох пакетів у Wireshark'],
          ['ELAM (`debug platform internal tah elam`)', '1 живий пакет всередині Cloud Scale ASIC', 'Нульовий вплив; синтаксис під конкретний ASIC', 'Точна причина влучання/промаху таблиць чи дропу ASIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оператор запускає `ethanalyzer local interface inband capture-filter "udp port 4789"` під час трафіку серверів і бачить 0 пакетів попри зростання лічильників `nve1`',
          causes: [
            'Нерозуміння меж `ethanalyzer`: транзитні пакети VXLAN пересилаються суто в Cloud Scale ASIC і не потрапляють на CPU inband.',
            'На CPU пантляться лише винятки (ARP glean або пошкоджені заголовки).'
          ],
          resolution: [
            'Використовуйте `show interface nve 1 counters` для перевірки апаратного трафіку тунелю.',
            'Застосуйте відфільтрований апаратний SPAN/ERSPAN або одноразовий тригер ELAM (`set outer ipv4 ...`) для інспекції транзитних пакетів VXLAN.'
          ]
        },
        {
          symptom: 'ELAM нескінченно висить у стані `Triggered: 0` (`Armed`) попри безперервний потік VXLAN на комутаторі',
          causes: [
            'ELAM ініціалізовано на хибному номері `asic` або `slice` відносно фізичного порту, куди приходить пакет.',
            'Тригер налаштований на `inner` поля замість `outer` на стадії інкапсуляції/декапсуляції.'
          ],
          resolution: [
            'Виконайте `show hardware internal tah interface <port>` для визначення точних `Asic` і `Slice` порту.',
            'Перезапустіть ELAM на потрібних `asic`/`slice` та перевірте `Outer SIP/DIP` поля тригера.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір правильного інструменту діагностики NX-OS на кожному рівні',
        objectives: [
          'Розрізняти видимість CPU-пант `ethanalyzer`, апаратного ELAM і SPAN',
          'Побудувати структурований 4-кроковий алгоритм тріажу площини даних VXLAN'
        ],
        steps: [
          'Для чотирьох симптомів — (а) збій ARP gleaning «тихого» хоста, (б) дроп пакета L3VNI всередині ASIC Leaf-2, (в) підозра на відсутній прапорець `I` від Linux, (г) інтерфейс `nve1` у down — оберіть найкращий інструмент (`show nve`, `ethanalyzer`, `SPAN/Wireshark` або `ELAM`) та обґрунтуйте.',
          'Запишіть обовʼязкову попередню команду на Nexus 9364C / 9300-FX3 перед `debug platform internal tah elam` (`show hardware internal tah interface`).',
          'Поясніть, чому всі приклади CLI в офлайн-перевірочних документах позначаються як `Simulated evidence (Device tested: 0)`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому `ethanalyzer local interface inband` не перехоплює звичайний серверний трафік VXLAN на комутаторі Nexus 9000?',
          a: 'B1-B2: Тому що `ethanalyzer` бачить лише пакети, надіслані на CPU комутатора, тоді як робочий трафік VXLAN комутується суто в апаратному ASIC. Деталі Senior: Cloud Scale ASIC пересилає потоки VXLAN на швидкості лінії без залучення процесора. `ethanalyzer` підключається до черги CPU inband і бачить лише протоколи керування, панти ARP suppression/gleaning та винятки CoPP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку задачу вирішує ELAM на Nexus 9000, яку не здатні вирішити `show nve` і `SPAN`?',
          a: 'B1-B2: ELAM захоплює один живий пакет безпосередньо всередині чипа ASIC, показуючи точну причину його апаратного дропу чи хибної маршрутизації. Деталі Senior: `show nve` дає лише загальну статистику, а SPAN не показує пакети, відкинуті всередині конвеєра. ELAM розкриває результати внутрішніх таблиць ASIC (`VNI -> BD/VRF`, `RMAC match`, `ACL` і точний `drop vector`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яку апаратну перевірку інженер обовʼязково виконує перед запуском Cloud Scale ELAM на багато-ASIC або слайсовому Nexus 9000?',
          a: 'B1-B2: Потрібно дізнатися, який саме екземпляр ASIC і slice обслуговує фізичний вхідний порт. Деталі Senior: Багато-ASIC платформи та багатослайсові чипи Cloud Scale ділять порти між незалежними блоками. Запуск ELAM на `asic 0 slice 0`, коли пакет іде через `asic 1`, ніколи не спрацює; спершу перевіряють `show hardware internal tah interface <intf>`.',
          difficulty: 'Senior'
        },
        {
          q: 'У якій послідовності Principal Engineer проводить діагностику площини даних VXLAN на NX-OS під час P1-інциденту?',
          a: 'B1-B2: Починайте з безпечних команд `show nve` і лічильників, далі за потреби перевіряйте CPU-панти, а SPAN і ELAM залишайте для ізоляції тихих апаратних дропів. Деталі Senior: 1) Стан тунелів (`show nve vni`, `show nve peers detail`, `show interface nve 1 counters`). 2) Перевірка IP-досяжності та MTU underlay (`ping df-bit`). 3) Обмежений `ethanalyzer` для ARP/glean/BGP. 4) Фільтрований SPAN або одноразовий ELAM на підтвердженому ASIC/slice із негайним `reset`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Weryfikacja i diagnostyka płaszczyzny danych NX-OS: `ethanalyzer`, Cloud Scale ELAM i liczniki NVE',
      designBrief:
        'Weryfikuj przekazywanie VXLAN na Cisco Nexus 9000 za pomocą `show nve vni`, `show interface nve 1 counters`, `ethanalyzer` (pamiętając o zakresie CPU-punt) oraz koncepcji i uwarunkowań Cloud Scale ASIC ELAM (`tah elam`) dla poszczególnych ASIC (`Simulated evidence`).',
      overview:
        'Diagnostyka działającej fabryki Nexus 9000 EVPN-VXLAN wymaga ścisłego rozdzielenia **sprzętowego przekazywania z prędkością łącza** od **ruchu sterującego kierowanego do CPU**. Polecenia `show nve vni` i `show interface nve 1 counters` weryfikują stan tuneli i liczniki, `ethanalyzer` bada ramki trafiające do CPU (ARP, BGP, glean), a **ELAM (Embedded Logic Analyzer Module)** przechwytuje pojedynczy pakiet tranzytowy *bezpośrednio wewnątrz potoku Cloud Scale ASIC*.',
      keyConcepts: [
        {
          term: '`show nve vni`, `show nve peers` oraz `show interface nve 1 counters`',
          detail: 'Zawsze zaczynaj analizę płaszczyzny danych od interfejsu NVE: `show nve vni` sprawdza stan `Up` dla L2/L3 VNI i powiązanie BD/VRF; `show nve peers` potwierdza osiągalność zdalnych VTEP oraz RMAC; `show interface nve 1 counters` śledzi liczniki pakietów/bajtów `TX/RX Unicast` i `Multicast`.'
        },
        {
          term: 'Krytyczne zastrzeżenie dla `ethanalyzer`: wyłącznie ruch CPU-punt!',
          detail: '`ethanalyzer local interface inband` przechwytuje wyłącznie pakiety przechodzące przez **magistralę CPU nadzorcy** (BGP, OSPF, tłumienie/gleaning ARP, ICMP do SVI, CoPP) — **NIE WIDZI tranzytowego ruchu danych VXLAN** przełączanego sprzętowo port-do-portu w Cloud Scale ASIC! Do przepływów sprzętowych służą SPAN/ERSPAN lub ELAM.'
        },
        {
          term: 'Koncepcyjna architektura ELAM (Embedded Logic Analyzer Module)',
          detail: '**ELAM** robi migawkę jednego żywego pakietu pasującego do wyzwalacza sprzętowego (`Outer` lub `Inner`) bezpośrednio wewnątrz układu ASIC bez obciążania CPU ani portów SPAN, pokazując **dokładną decyzję krzemu**: port wejściowy, VNI, trafienie/pudło w tablicach MAC/L3, port wyjściowy lub **dokładny wektor odrzucenia**.'
        },
        {
          term: 'Uwarunkowania składni ELAM zależne od platformy i ASIC',
          detail: 'ELAM jest **ściśle zależny od układu ASIC** (`debug platform internal tah elam` na Nexus 9300-EX/FX/FX2/FX3/GX2 Cloud Scale „Tahoe/Homewood/Wolford” vs `ns` na starszych platformach). Konstrukcje wielo-ASIC wymagają podania dokładnego **`asic <0|1>`** oraz `slice` obsługującego port wejściowy (`show hardware internal tah interface`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Mapowanie portu fizycznego na ASIC i Slice przed użyciem ELAM',
          detail: 'Na przełącznikach wielo-ASIC lub wielosliceowych Nexus 9000 uruchomienie ELAM na `asic 0`, gdy ruch wchodzi portem podłączonym do `asic 1`, zwróci zero wyzwoleń. Najpierw zawsze sprawdź `show hardware internal tah interface Ethernet1/49 | include "Asic|Slice"`.'
        },
        {
          title: 'Najpierw weryfikacja control/tunnel, potem ELAM',
          detail: 'ELAM to precyzyjny mikroskop używany *po* sprawdzeniu `show nve vni`, `show nve peers`, `show ip route vrf`, `show mac address-table` i `show interface nve 1 counters`, ponieważ pojedyncze wyzwolenie przechwytuje dokładnie **jeden pakiet**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'ELAM korzysta z wewnętrznych poleceń `debug platform internal tah`. Nigdy nie zostawiaj aktywnych wyzwalaczy ELAM po zakończeniu analizy — zawsze wykonaj `reset`. Również `ethanalyzer` uruchamiaj wyłącznie z `limit-captured-frames` oraz wąskim `capture-filter`, aby chronić CPU.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Narzędzia diagnostyczne (`show`, ograniczony `ethanalyzer`, jednorazowy ELAM) nie modyfikują konfiguracji przy właściwym sprzątaniu: przerwij `ethanalyzer` (`Ctrl+C`), wykonaj `reset` w `debug platform internal tah elam` i usuń tymczasowe `monitor session`.'
        }
      ],
      cliTitles: [
        'Stan tunelu NVE, liczniki oraz CPU-punt `ethanalyzer` (Simulated evidence)',
        'Koncepcyjny przebieg pracy Cloud Scale ASIC ELAM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface nve 1 counters` potwierdza przyrost pakietów `TX/RX` VXLAN; `ethanalyzer` dekoduje wyłącznie `ARP`/ruch sterujący na CPU; a `ELAM report detail` wyświetla dokładny wynik wyszukania w ASIC (`LU_VNI: 50001`, `RMAC match`, port wyjściowy lub `Drop Vector`).',
      comparisonTable: {
        title: 'Narzędzia diagnostyczne płaszczyzny danych NX-OS: widoczność i zastrzeżenia',
        headers: ['Narzędzie / polecenie', 'Widoczny ruch', 'Wpływ na wydajność / ryzyko', 'Główne zastosowanie'],
        rows: [
          ['`show nve vni` / `show interface nve 1 counters`', 'Stan tunelu i zbiorcze liczniki RX/TX', 'Zerowy (tylko odczyt)', 'Potwierdzenie stanu Up VNI, peerów i przepływu'],
          ['`ethanalyzer local interface inband`', 'Wyłącznie ruch do CPU (ARP, BGP, glean)', 'Niski przy limicie i filtrze', 'Weryfikacja ARP suppression, gleaning i control plane'],
          ['SPAN / ERSPAN (`monitor session`)', 'Liniowy ruch tranzytowy VXLAN na łączu', 'Może wysycić port docelowy bez filtra', 'Pełna analiza wielu pakietów w Wireshark'],
          ['ELAM (`debug platform internal tah elam`)', '1 żywy pakiet wewnątrz Cloud Scale ASIC', 'Zerowy wpływ; składnia zależna od ASIC', 'Dokładna przyczyna trafienia/pudła tablic lub odrzucenia ASIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Operator uruchamia `ethanalyzer local interface inband capture-filter "udp port 4789"` podczas ruchu serwerowego i widzi 0 pakietów mimo rosnących liczników `nve1`',
          causes: [
            'Błędne założenie co do zasięgu `ethanalyzer`: pakiety danych VXLAN przełączane sprzętowo w Cloud Scale ASIC nigdy nie trafiają na magistralę CPU inband.',
            'Do CPU trafiają wyłącznie wyjątki (ARP glean lub uszkodzone nagłówki).'
          ],
          resolution: [
            'Użyj `show interface nve 1 counters`, aby potwierdzić przyrost ruchu tunelowego w sprzęcie.',
            'Skonfiguruj filtrowany sprzętowy SPAN/ERSPAN lub jednorazowy wyzwalacz ELAM (`set outer ipv4 ...`) do inspekcji pakietów tranzytowych.'
          ]
        },
        {
          symptom: 'ELAM wisi bez końca w stanie `Triggered: 0` (`Armed`) mimo ciągłego ruchu VXLAN na przełączniku',
          causes: [
            'ELAM zainicjowano na niewłaściwym numerze `asic` lub `slice` względem fizycznego portu odbierającego pakiet.',
            'Wyzwalacz dopasowano do pól `inner` zamiast `outer` na etapie enkapsulacji/dekapsulacji.'
          ],
          resolution: [
            'Uruchom `show hardware internal tah interface <port>`, aby sprawdzić dokładne `Asic` i `Slice` portu.',
            'Uruchom ELAM ponownie na właściwym `asic`/`slice` i zweryfikuj pola wyzwalacza `Outer SIP/DIP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór właściwego narzędzia diagnostycznego NX-OS do warstwy awarii',
        objectives: [
          'Odróżnić widoczność CPU-punt `ethanalyzer` od sprzętowego ELAM i SPAN',
          'Zbudować ustrukturyzowaną 4-krokową procedurę diagnozy płaszczyzny danych VXLAN'
        ],
        steps: [
          'Dla czterech objawów — (a) awaria ARP gleaning „cichego” hosta, (b) odrzucenie pakietu L3VNI wewnątrz ASIC Leaf-2, (c) podejrzenie braku flagi `I` z Linuksa, (d) interfejs `nve1` w stanie down — wskaż najlepsze narzędzie (`show nve`, `ethanalyzer`, `SPAN/Wireshark` czy `ELAM`) i uzasadnij wybór.',
          'Zapisz obowiązkowe polecenie wstępne na Nexus 9364C / 9300-FX3 przed `debug platform internal tah elam` (`show hardware internal tah interface`).',
          'Wyjaśnij, dlaczego wszystkie przykłady CLI w dokumentacji offline noszą oznaczenie `Simulated evidence (Device tested: 0)`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego `ethanalyzer local interface inband` nie przechwytuje zwykłego ruchu serwerowego VXLAN na przełączniku Nexus 9000?',
          a: 'B1-B2: Ponieważ `ethanalyzer` rejestruje wyłącznie pakiety kierowane do CPU przełącznika, podczas gdy roboczy ruch VXLAN jest przekazywany czysto sprzętowo w układzie ASIC. Szczegóły Senior: Cloud Scale ASIC przełącza przepływy VXLAN z prędkością łącza bez angażowania procesora. `ethanalyzer` podsłuchuje kolejkę CPU inband, więc widzi tylko protokoły sterowania, pakiety ARP suppression/gleaning i wyjątki CoPP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaki problem rozwiązuje ELAM na Nexus 9000, którego nie potrafią rozwiązać `show nve` oraz `SPAN`?',
          a: 'B1-B2: ELAM przechwytuje pojedynczy pakiet bezpośrednio wewnątrz układu ASIC, ujawniając dokładnie, dlaczego sprzęt go odrzucił lub źle zroutował. Szczegóły Senior: `show nve` daje tylko zbiorcze statystyki, a SPAN nie pokazuje pakietów odrzuconych w środku potoku. ELAM odczytuje wewnętrzne wyniki tablic ASIC (`VNI -> BD/VRF`, `RMAC match`, `ACL` i dokładny `drop vector`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie sprawdzenie sprzętowe musi wykonać inżynier przed uzbrojeniem Cloud Scale ELAM na wielo-ASIC lub wielosliceowym Nexus 9000?',
          a: 'B1-B2: Należy ustalić, który dokładnie układ ASIC i slice obsługuje fizyczny port wejściowy. Szczegóły Senior: Platformy wielo-ASIC oraz wielosliceowe układy Cloud Scale dzielą porty między niezależne bloki. Uruchomienie ELAM na `asic 0 slice 0`, gdy pakiet wchodzi przez `asic 1`, nigdy nie wyzwoli przechwycenia; najpierw sprawdza się `show hardware internal tah interface <intf>`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej kolejności Principal Engineer powinien wykonywać diagnostykę płaszczyzny danych VXLAN w NX-OS podczas awarii P1?',
          a: 'B1-B2: Zacznij od bezpiecznych komend `show nve` i liczników, sprawdź ruch CPU przy podejrzeniu ARP/BGP, a SPAN lub ELAM zostaw na izolację cichych odrzuceń sprzętowych. Szczegóły Senior: 1) Stan tuneli (`show nve vni`, `show nve peers detail`, `show interface nve 1 counters`). 2) Test osiągalności IP i MTU underlayu (`ping df-bit`). 3) Ograniczony `ethanalyzer` dla ARP/glean/BGP. 4) Filtrowany SPAN lub jednorazowy ELAM na właściwym ASIC/slice z natychmiastowym `reset`.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
