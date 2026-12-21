// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module D Localization (14 Topics)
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
    'evpn-bgp-controlplane',
    {
      name: 'Внутрішня будова Control Plane BGP EVPN',
      summary:
        'Узгодження MP-BGP AFI 25 / SAFI 70, структура EVPN NLRI, розмежування RD і RT, Extended Communities, політики імпорту/експорту L2VNI та L3VNI, дизайн iBGP Spine RR проти eBGP, розвʼязання Next-Hop, ланцюжок L2RIB-до-BGP, пастки route-map, інсталяція у FIB і діагностика збіжності.'
    },
    {
      name: 'Wewnętrzna architektura Control Plane BGP EVPN',
      summary:
        'Negocjacja MP-BGP AFI 25 / SAFI 70, struktura EVPN NLRI, rozdzielenie RD i RT, Extended Communities, polityki importu/eksportu L2VNI i L3VNI, projekty iBGP Spine RR vs eBGP, rozwiązywanie Next-Hop, łańcuch L2RIB-do-BGP, pułapki route-map, instalacja w FIB oraz diagnostyka zbieżności.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-cp-mpbgp-afi25-safi70
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-mpbgp-afi25-safi70',
    {
      title: 'Основи MP-BGP EVPN: можливості RFC 4760, AFI 25 / SAFI 70 і nv overlay evpn',
      designBrief:
        'Зрозумійте, як Multiprotocol BGP узгоджує сімейство адрес L2VPN EVPN (AFI 25 / SAFI 70) під час обміну BGP OPEN і що активує команда nv overlay evpn у control plane NX-OS.',
      overview:
        'BGP EVPN замінює класичний flood-and-learn VXLAN явною площиною керування поверх **Multiprotocol BGP (RFC 4760)**. Під час встановлення сесії BGP вузли обмінюються **Capability Code 1 (Multiprotocol Extensions)**, оголошуючи **AFI = 25 (L2VPN)** і **SAFI = 70 (EVPN)** у повідомленні BGP OPEN. У Cisco NX-OS `feature nv overlay` запускає підсистему тунелів NVE, `feature bgp` вмикає процес BGP, а глобальна команда `nv overlay evpn` відкриває `address-family l2vpn evpn` та звʼязує BGP із L2RIB (`l2route`). Якщо одна зі сторін пропустила `address-family l2vpn evpn` чи `send-community extended`, сесія може перейти в `Established` для IPv4 Unicast, але не обмінюватися EVPN NLRI.',
      keyConcepts: [
        {
          term: 'Узгодження можливостей Multiprotocol за RFC 4760',
          detail: 'Повідомлення BGP OPEN переносять Optional Parameter Type 2 (Capabilities). Capability Code 1 кодує 4-байтний кортеж `{AFI=25, Reserved=0, SAFI=70}`. Обидва сусіди мають оголосити й прийняти його, інакше `MP_REACH_NLRI` (Attr 14) і `MP_UNREACH_NLRI` (Attr 15) для EVPN відхиляються.'
        },
        {
          term: 'Ланцюжок активації функцій NX-OS',
          detail: 'NX-OS розділяє ініціалізацію control plane і data plane: `feature bgp` запускає демон BGP, `feature nv overlay` активує NVE VXLAN, `nv overlay evpn` відкриває L2VPN EVPN та інтеграцію з L2RIB, а `feature vn-segment-vlan-based` привʼязує 802.1Q VLAN до 24-бітних VNI.'
        },
        {
          term: 'Ізоляція сімейств адрес на рівні сусіда',
          detail: 'Для overlay-сусіда BGP зазвичай вимикають `address-family ipv4 unicast` і активують лише `address-family l2vpn evpn` із `send-community extended` (або `both`). Змішування underlay IPv4 і overlay EVPN в одній сесії створює ризик розриву тунелів під час змін політик.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка BGP OPEN і скидання можливостей',
          detail: 'Оскільки можливості BGP узгоджуються лише під час обміну OPEN, додавання `address-family l2vpn evpn` до вже активної сесії `Established` IPv4 змушує NX-OS розірвати й перевстановити сесію (якщо не узгоджено Dynamic Capability), щоб сторони погодили AFI 25 / SAFI 70.'
        },
        {
          title: 'Обовʼязковість Extended Community',
          detail: 'EVPN покладається на Extended Communities (Route Targets, VXLAN Encapsulation Type 8, Router MAC, MAC Mobility) у кожному UPDATE. Активація `address-family l2vpn evpn` без `send-community extended` обрізає RT і блокує імпорт маршрутів на віддалених Leaf.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не додавайте `address-family l2vpn evpn` на робочу продуктивну IPv4-сесію BGP у пікові години, розраховуючи на нульовий перерив: без Dynamic Capability BGP перезапустить сесію та скине всі IPv4-маршрути.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною шаблонів BGP зніміть `checkpoint pre-evpn-af`. Якщо узгодження можливостей зависло в `Active` або поклало сусідні IPv4-сесії, видаліть новий блок або виконайте `rollback running-config checkpoint pre-evpn-af`.'
        }
      ],
      cliTitles: [
        'Передумови функцій NX-OS 10.4(x) та активація AFI 25 / SAFI 70 на сусіді (Simulated evidence)',
        'Перевірка можливостей MP-BGP AFI 25 / SAFI 70 і стану сесії EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` показує сусіда `10.255.0.101` у стані `Established` (числовий лічильник `PfxRcd` замість `Idle`/`Active`), а `show bgp l2vpn evpn neighbors 10.255.0.101` підтверджує `L2VPN EVPN: advertised and received` та `Extended community attribute: advertised and received`.',
      comparisonTable: {
        title: 'Порівняння сімейств адрес BGP: IPv4 Unicast проти L2VPN EVPN',
        headers: ['Параметр', 'IPv4 Unicast (AFI 1 / SAFI 1)', 'L2VPN EVPN (AFI 25 / SAFI 70)'],
        rows: [
          ['Базовий RFC', 'RFC 4271 (RFC 4760 опційно)', 'RFC 4760 + RFC 7432 + RFC 8365'],
          ['Кодування NLRI', 'Довжина префікса IPv4 + байти префікса', 'Route Type (1B) + Length (1B) + специфічний EVPN NLRI'],
          ['Активація в NX-OS', 'feature bgp -> address-family ipv4 unicast', 'feature bgp + nv overlay evpn -> address-family l2vpn evpn'],
          ['Extended Communities', 'Опційно (політики / MPLS VPN)', 'Обовʼязково (Route Target, Encap=8, Router MAC, Mobility)'],
          ['Основна роль у фабриці', 'Звʼязність Loopback і лінків underlay', 'Оголошення MAC, MAC/IP, IMET BUM, ES та IP Prefix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CLI відхиляє `address-family l2vpn evpn` у `router bgp` як невідому команду',
          causes: [
            'Пропущено глобальну команду `nv overlay evpn`, навіть якщо `feature bgp` та `feature nv overlay` увімкнені.',
            'Відсутня `feature vn-segment-vlan-based` або образ/ліцензія NX-OS не підтримує EVPN.'
          ],
          resolution: [
            'Додайте `nv overlay evpn` у глобальній конфігурації та перевірте `show running-config | include "nv overlay evpn"`.',
            'Переконайтеся, що `feature bgp` і `feature nv overlay` активні у виводі `show feature`.'
          ]
        },
        {
          symptom: 'Сусід BGP перебуває в `Established` для IPv4 Unicast, але `show bgp l2vpn evpn summary` порожній або пише `No such neighbor`',
          causes: [
            'У налаштуваннях сусіда активовано лише `address-family ipv4 unicast`, без `address-family l2vpn evpn` з одного або обох боків.',
            'Невідповідність можливостей AFI/SAFI під час BGP OPEN обмежила сесію лише IPv4.'
          ],
          resolution: [
            'Додайте `address-family l2vpn evpn` та `send-community extended` під сусідом на обох вузлах (Leaf і Spine RR).',
            'Перевірте `show bgp neighbors <ip>` у секції `Neighbor capabilities`, щоб `L2VPN EVPN` мав статус `advertised and received`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які значення AFI та SAFI узгоджує MP-BGP для EVPN і як вони передаються під час запуску сесії?',
          a: 'B1-B2: BGP EVPN використовує AFI 25 і SAFI 70, які оголошуються під час відкриття сесії між двома сусідами BGP. Деталі Senior: За RFC 4760 і RFC 7432 вузли передають Capability Code 1 (Multiprotocol Extensions) у повідомленні BGP OPEN із AFI=25 (L2VPN) і SAFI=70 (EVPN). Обидві сторони мають оголосити й прийняти цю пару, інакше обмін EVPN NLRI неможливий навіть при відкритому TCP 179.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому конкретна різниця між `feature nv overlay` та `nv overlay evpn` у Cisco NX-OS?',
          a: 'B1-B2: `feature nv overlay` вмикає VXLAN-інтерфейси, а `nv overlay evpn` вмикає control plane BGP EVPN. Деталі Senior: `feature nv overlay` створює тунельну інфраструктуру data plane (NVE), здатну працювати й у режимі flood-and-learn multicast. Глобальна директива `nv overlay evpn` звʼязує BGP EVPN з L2RIB (`l2route`) та відкриває `address-family l2vpn evpn` у контекстах BGP і `evpn` VNI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому додавання `address-family l2vpn evpn` до наявного сусіда IPv4 Unicast часто перериває сесію BGP?',
          a: 'B1-B2: BGP узгоджує сімейства адрес лише при старті зʼєднання, тому додавання нового сімейства скидає сесію. Деталі Senior: Можливості передаються в початковому BGP OPEN. Динамічне додавання AFI 25 / SAFI 70 потребує підтримки Dynamic Capability на обох вузлах або жорсткого скидання сесії (`CEASE / Configuration Change`) для повторного OPEN—тому змішування underlay та overlay сесій небезпечне в проді.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `show bgp l2vpn evpn summary` показує `Established` із `PfxRcd = 0`, яку перевірку можливостей чи спільнот слід виконати першою?',
          a: 'B1-B2: Перевірте, чи обидві сторони узгодили можливості `L2VPN EVPN` та `Extended community`, і чи збігаються Route Targets. Деталі Senior: У `show bgp l2vpn evpn neighbors <ip>` переконайтеся, що `L2VPN EVPN` і `Extended community attribute` мають статус `advertised and received`. Далі перевірте `send-community extended` на сусідах і `retain route-target all` на Route Reflectors без локальних VRF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Активація та перевірка можливостей AFI 25 / SAFI 70 в NX-OS',
        objectives: [
          'Увімкнути точний ланцюжок функцій NX-OS для роботи control plane BGP EVPN',
          'Перевірити узгодження можливостей AFI 25 / SAFI 70 і Extended Communities у BGP OPEN'
        ],
        steps: [
          'Налаштуйте `feature bgp`, `feature nv overlay`, `feature vn-segment-vlan-based` і `nv overlay evpn` на Leaf і Spine.',
          'Підніміть iBGP-сесію між `10.255.0.11` (Leaf) і `10.255.0.101` (Spine) із `address-family l2vpn evpn` та `send-community extended`.',
          'Переконайтеся за `show bgp l2vpn evpn neighbors 10.255.0.101`, що і `L2VPN EVPN`, і `Extended community` показують `advertised and received`.'
        ]
      }
    },
    {
      title: 'Podstawy MP-BGP EVPN: możliwości RFC 4760, AFI 25 / SAFI 70 i nv overlay evpn',
      designBrief:
        'Zrozum, jak Multiprotocol BGP negocjuje rodzinę adresów L2VPN EVPN (AFI 25 / SAFI 70) podczas wymiany BGP OPEN oraz co uruchamia polecenie nv overlay evpn w control plane NX-OS.',
      overview:
        'BGP EVPN zastępuje klasyczny flood-and-learn VXLAN jawną płaszczyzną sterowania przenoszoną przez **Multiprotocol BGP (RFC 4760)**. Podczas zestawiania sesji BGP węzły wymieniają **Capability Code 1 (Multiprotocol Extensions)**, ogłaszając **AFI = 25 (L2VPN)** i **SAFI = 70 (EVPN)** w komunikacie BGP OPEN. W Cisco NX-OS `feature nv overlay` uruchamia warstwę danych NVE, `feature bgp` włącza proces BGP, a globalne `nv overlay evpn` odblokowuje `address-family l2vpn evpn` oraz integruje BGP z L2RIB (`l2route`). Pominięcie `address-family l2vpn evpn` lub `send-community extended` może dać sesję `Established` dla IPv4 Unicast bez żadnej wymiany EVPN NLRI.',
      keyConcepts: [
        {
          term: 'Negocjacja możliwości Multiprotocol według RFC 4760',
          detail: 'Komunikaty BGP OPEN przenoszą Optional Parameter Type 2 (Capabilities). Capability Code 1 koduje 4-bajtową krotkę `{AFI=25, Reserved=0, SAFI=70}`. Obaj sąsiedzi muszą ją ogłosić i zaakceptować; w przeciwnym razie `MP_REACH_NLRI` (Attr 14) i `MP_UNREACH_NLRI` (Attr 15) dla EVPN są odrzucane.'
        },
        {
          term: 'Łańcuch aktywacji funkcji NX-OS',
          detail: 'NX-OS rozdziela inicjalizację control plane i data plane: `feature bgp` startuje demona BGP, `feature nv overlay` włącza interfejsy NVE VXLAN, `nv overlay evpn` odblokowuje EVPN i L2RIB, a `feature vn-segment-vlan-based` mapuje VLAN-y 802.1Q na 24-bitowe VNI.'
        },
        {
          term: 'Separacja rodzin adresów na poziomie sąsiada',
          detail: 'Sąsiad BGP overlay zwykle wyłącza `address-family ipv4 unicast` i aktywuje wyłącznie `address-family l2vpn evpn` z `send-community extended` (lub `both`). Łączenie underlay IPv4 i overlay EVPN w jednej sesji grozi nieplanowanym zerwaniem tuneli podczas zmian polityk.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie BGP OPEN i reset przy zmianie możliwości',
          detail: 'Ponieważ możliwości BGP są negocjowane wyłącznie podczas wymiany OPEN, dodanie `address-family l2vpn evpn` do aktywnej sesji `Established` IPv4 wymusza restart sesji TCP/BGP w NX-OS (chyba że uzgodniono Dynamic Capability), aby obie strony zaakceptowały AFI 25 / SAFI 70.'
        },
        {
          title: 'Obowiązkowa obsługa Extended Community',
          detail: 'EVPN opiera się na Extended Communities (Route Targets, VXLAN Encapsulation Type 8, Router MAC, MAC Mobility) w każdym UPDATE. Brak `send-community extended` pod sąsiadem `l2vpn evpn` usuwa RT i uniemożliwia zdalnym Leafom import tras.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dodawaj `address-family l2vpn evpn` do produkcyjnej sesji IPv4 BGP w godzinach szczytu, licząc na brak przerwy: bez Dynamic Capability BGP zresetuje sąsiada i chwilowo wycofa wszystkie trasy IPv4.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją szablonów sąsiadów BGP utwórz `checkpoint pre-evpn-af`. Jeśli negocjacja możliwości utknie w stanie `Active` lub zakłóci sąsiednie sesje IPv4, usuń nowy wpis lub wykonaj `rollback running-config checkpoint pre-evpn-af`.'
        }
      ],
      cliTitles: [
        'Wymagania wstępne NX-OS 10.4(x) oraz aktywacja AFI 25 / SAFI 70 u sąsiada (Simulated evidence)',
        'Weryfikacja możliwości MP-BGP AFI 25 / SAFI 70 i stanu sesji EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` pokazuje sąsiada `10.255.0.101` w stanie `Established` (wartość liczbowa `PfxRcd` zamiast `Idle`/`Active`), a `show bgp l2vpn evpn neighbors 10.255.0.101` potwierdza `L2VPN EVPN: advertised and received` oraz `Extended community attribute: advertised and received`.',
      comparisonTable: {
        title: 'Porównanie rodzin adresów BGP: IPv4 Unicast vs L2VPN EVPN',
        headers: ['Atrybut', 'IPv4 Unicast (AFI 1 / SAFI 1)', 'L2VPN EVPN (AFI 25 / SAFI 70)'],
        rows: [
          ['Podstawowy RFC', 'RFC 4271 (RFC 4760 opcjonalnie)', 'RFC 4760 + RFC 7432 + RFC 8365'],
          ['Kodowanie NLRI', 'Długość prefiksu IPv4 + bajty prefiksu', 'Route Type (1B) + Length (1B) + właściwy EVPN NLRI'],
          ['Aktywacja w NX-OS', 'feature bgp -> address-family ipv4 unicast', 'feature bgp + nv overlay evpn -> address-family l2vpn evpn'],
          ['Extended Communities', 'Opcjonalne (polityki / MPLS VPN)', 'Obowiązkowe (Route Target, Encap=8, Router MAC, Mobility)'],
          ['Główna rola w fabricu', 'Osiągalność Loopback i łączy underlay', 'Ogłaszanie MAC, MAC/IP, IMET BUM, ES oraz IP Prefix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CLI odrzuca `address-family l2vpn evpn` w `router bgp` jako nieprawidłowe polecenie',
          causes: [
            'Pominięto globalną komendę `nv overlay evpn`, mimo że `feature bgp` i `feature nv overlay` są włączone.',
            'Brak `feature vn-segment-vlan-based` lub obraz/licencja NX-OS nie obsługuje EVPN.'
          ],
          resolution: [
            'Skonfiguruj `nv overlay evpn` w trybie globalnym i zweryfikuj przez `show running-config | include "nv overlay evpn"`.',
            'Potwierdź w `show feature`, że `feature bgp` oraz `feature nv overlay` są włączone.'
          ]
        },
        {
          symptom: 'Sąsiad BGP jest `Established` w IPv4 Unicast, ale `show bgp l2vpn evpn summary` nie pokazuje sąsiadów lub zwraca `No such neighbor`',
          causes: [
            'Konfiguracja sąsiada aktywuje tylko `address-family ipv4 unicast`, pomijając `address-family l2vpn evpn` po jednej lub obu stronach.',
            'Rozbieżne możliwości AFI/SAFI podczas BGP OPEN ograniczyły sesję do IPv4.'
          ],
          resolution: [
            'Dodaj `address-family l2vpn evpn` i `send-community extended` pod sąsiadem na obu przełącznikach (Leaf i Spine RR).',
            'Sprawdź w `show bgp neighbors <ip>` sekcję `Neighbor capabilities`, potwierdzając status `advertised and received` dla `L2VPN EVPN`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie wartości AFI i SAFI negocjuje MP-BGP dla EVPN i jak są one przekazywane przy starcie sesji?',
          a: 'B1-B2: BGP EVPN używa AFI 25 i SAFI 70, ogłaszanych podczas nawiązywania połączenia między dwoma sąsiadami BGP. Szczegóły Senior: Zgodnie z RFC 4760 i RFC 7432 routery przesyłają Capability Code 1 (Multiprotocol Extensions) w komunikacie BGP OPEN z AFI=25 (L2VPN) i SAFI=70 (EVPN). Obie strony muszą ogłosić i przyjąć tę parę, inaczej wymiana EVPN NLRI jest niemożliwa mimo otwartego TCP 179.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest dokładna różnica między `feature nv overlay` a `nv overlay evpn` w Cisco NX-OS?',
          a: 'B1-B2: `feature nv overlay` włącza interfejsy tunelowe VXLAN, a `nv overlay evpn` uruchamia płaszczyznę sterowania BGP EVPN. Szczegóły Senior: `feature nv overlay` tworzy infrastrukturę data plane NVE (mogącą działać nawet w trybie flood-and-learn multicast). Globalna komenda `nv overlay evpn` spina BGP EVPN z L2RIB (`l2route`) i odblokowuje `address-family l2vpn evpn` w BGP oraz kontekstach `evpn` VNI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego dodanie `address-family l2vpn evpn` do istniejącego sąsiada IPv4 Unicast często zrywa sesję BGP?',
          a: 'B1-B2: BGP negocjuje obsługiwane rodziny adresów tylko przy otwieraniu sesji, więc dodanie nowej resetuje połączenie. Szczegóły Senior: Możliwości są wymieniane w początkowym BGP OPEN. Dynamiczne dodanie AFI 25 / SAFI 70 wymaga wsparcia Dynamic Capability po obu stronach lub twardego resetu sesji (`CEASE / Configuration Change`) w celu ponownego OPEN — dlatego współdzielenie sesji underlay i overlay jest ryzykowne.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy `show bgp l2vpn evpn summary` pokazuje `Established` i `PfxRcd = 0`, które sprawdzenie możliwości lub społeczności wykonujesz jako pierwsze?',
          a: 'B1-B2: Sprawdź, czy obie strony wynegocjowały `L2VPN EVPN` i `Extended community`, oraz czy zgadzają się Route Targets. Szczegóły Senior: W `show bgp l2vpn evpn neighbors <ip>` zweryfikuj `L2VPN EVPN: advertised and received` oraz `Extended community attribute: advertised and received`. Następnie potwierdź `send-community extended` u sąsiadów oraz `retain route-target all` na Route Reflectorach bez lokalnych VRF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Aktywacja i weryfikacja możliwości AFI 25 / SAFI 70 w NX-OS',
        objectives: [
          'Włączyć dokładny łańcuch funkcji NX-OS wymagany do działania control plane BGP EVPN',
          'Zweryfikować negocjację możliwości AFI 25 / SAFI 70 oraz Extended Communities w BGP OPEN'
        ],
        steps: [
          'Skonfiguruj `feature bgp`, `feature nv overlay`, `feature vn-segment-vlan-based` i `nv overlay evpn` na Leaf i Spine.',
          'Uruchom sesję iBGP między `10.255.0.11` (Leaf) i `10.255.0.101` (Spine) z `address-family l2vpn evpn` i `send-community extended`.',
          'Potwierdź w `show bgp l2vpn evpn neighbors 10.255.0.101`, że zarówno `L2VPN EVPN`, jak i `Extended community` mają status `advertised and received`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. evpn5d2b-cp-evpn-nlri-structure
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-evpn-nlri-structure',
    {
      title: 'Структура EVPN NLRI: байт Route Type, байт Length, корисне навантаження і Path Attributes',
      designBrief:
        'Розберіть канальне форматування EVPN Network Layer Reachability Information всередині MP_REACH_NLRI та зрозумійте різницю між унікальністю NLRI і Path Attributes / Next-Hop.',
      overview:
        'На відміну від IPv4 Unicast, де NLRI є просто `{Prefix Length, Prefix}`, RFC 7432 визначає поліморфний **EVPN NLRI** всередині `MP_REACH_NLRI` (Path Attribute 14) і `MP_UNREACH_NLRI` (Path Attribute 15). Кожен запис EVPN NLRI починається з **1-октетного Route Type**, далі йде **1-октетне поле Length** (у байтах) і **специфічне навантаження для даного Route Type**. Чітке розуміння межі між тим, що лежить **усередині NLRI** (і визначає унікальність ключа таблиці BGP), та тим, що передається **зовні у Path Attributes** (Next-Hop, AS_PATH, MED, Local-Pref, Extended Communities), критично важливе для прогнозування вибору bestpath, ECMP та відкликання маршрутів.',
      keyConcepts: [
        {
          term: 'Поліморфне кадрування TLV (Type + Length + Value)',
          detail: 'Кожен запис EVPN NLRI починається з `Route Type` (1 байт: `1`=Ethernet Auto-Discovery, `2`=MAC/IP Advertisement, `3`=Inclusive Multicast Ethernet Tag, `4`=Ethernet Segment, `5`=IP Prefix) і `Length` (1 байт довжини в октетах). Невідомі типи коректно пропускаються за довжиною.'
        },
        {
          term: 'Унікальність ключа NLRI проти Path Attributes',
          detail: 'Два оновлення BGP позначають **один і той самий маршрут** (перезапис) лише тоді, коли збігається весь рядок байтів NLRI—включно з **Route Distinguisher (RD)**, Ethernet Tag, довжинами й адресами MAC/IP. Якщо два Leaf оголошують один MAC із **різними RD на кожен VTEP**, BGP вважає їх **різними NLRI**, а не конкуруючими шляхами bestpath.'
        },
        {
          term: 'Поле Next-Hop у MP_REACH_NLRI',
          detail: 'У `MP_REACH_NLRI` Next-Hop кодується окремо від списку NLRI (зазвичай `/32` IPv4-адреса NVE Loopback рекламного VTEP, довжина 4). В NX-OS EVPN інкапсуляція трафіку бере саме цей BGP Next-Hop як зовнішню адресу призначення VXLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поля NLRI у Route Type 2, Type 3 і Type 5',
          detail: 'Type 2 містить `[RD(8B), ESI(10B), EthTag(4B), MACLen(1B), MAC(6B), IPLen(1B), IP(0/4/16B), Label1(3B), Label2(0/3B)]`. Type 3 містить `[RD(8B), EthTag(4B), IPLen(1B), OriginatingRouterIP(4/16B)]`. Type 5 містить `[RD(8B), ESI(10B), EthTag(4B), IPLen(1B), IPPrefix, GWIP, Label(3B)]`.'
        },
        {
          title: 'Чому VNI розміщено в полі Label усередині NLRI',
          detail: 'RFC 7432 повторно використовує 3-октетне (24-бітне) поле Label у Type 2 і Type 5 NLRI (та PMSI Tunnel Attribute у Type 3). Для VXLAN (Encap=8) RFC 8365 записує 24-бітний VNI безпосередньо в ці 3 октети, що NX-OS відображає у дужках на кшталт `[2]:[0]:[0]:[48]:[aabb.cc00.0100]:[32]:[10.10.10.5]/216`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розраховуйте на BGP multipath для двох оновлень одного MAC або префікса під різними RD—або навпаки: однакові статичні RD на двох VTEP зливаються в один NLRI на RR, змушуючи RR відкидати резервний VTEP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною схеми RD або мапінгу VNI під час міграції перевірте кількість префіксів на Spine RR (`show bgp l2vpn evpn`) і збережіть `checkpoint`, щоб `rollback running-config checkpoint <name>` миттєво повернув початкові ключі NLRI.'
        }
      ],
      cliTitles: [
        'Перегляд декодованих ключів EVPN NLRI у таблиці BGP NX-OS (Simulated evidence)',
        'Аналіз повних Path Attributes та Extended Communities для EVPN NLRI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` виводить кортежі NLRI у дужках з префіксами `[2]:`, `[3]:` або `[5]:` під кожним `Route Distinguisher`, тоді як `detail` показує Path Attributes (`Origin`, `AS_PATH`, `Next-Hop`, `Extcommunity: RT:... ENCAP:8 Router MAC:...`) поза межами NLRI.',
      comparisonTable: {
        title: 'Розміщення даних EVPN Control Plane: усередині NLRI проти Path Attributes',
        headers: ['Компонент', 'Місце в BGP UPDATE', 'Ключова роль у Control Plane'],
        rows: [
          ['Route Type і Length (2B)', 'Заголовок MP_REACH_NLRI / MP_UNREACH_NLRI', 'Визначає формат маршруту EVPN (Types 1–5) і довжину'],
          ['Route Distinguisher (8B)', 'Усередині EVPN NLRI', 'Розрізняє однакові MAC/IP між орендарями та VTEP'],
          ['MAC / IP / ESI / EthTag / VNI Label', 'Усередині EVPN NLRI', 'Формує точний ключ маршруту та контекст VNI'],
          ['VTEP Next-Hop (4B/16B)', 'Поле Next-Hop у MP_REACH_NLRI', 'Вказує зовнішній IP призначення тунелю VXLAN в underlay'],
          ['RT, Encap=8, Router MAC, Mobility', 'BGP Extended Communities (Attr 16)', 'Керує імпортом VRF/VNI, інкапсуляцією VXLAN, IRB MAC і переміщенням']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC-адреса чи префікс оголошені двома Leaf-вузлами (vPC/anycast), але Spine RR відображає лише один маршрут',
          causes: [
            'На обох Leaf вручну задано однаковий статичний `rd` для того самого VNI або VRF, що звело два VTEP до одного ідентичного ключа NLRI на RR.',
            'Без `maximum-paths` чи унікальних RD на VTEP RR виконує bestpath і пригнічує альтернативний шлях.'
          ],
          resolution: [
            'Застосуйте `rd auto` (`RID:VNI`), щоб кожен VTEP формував глобально унікальний RD.',
            'Перевірте на Spine RR через `show bgp l2vpn evpn`, що оголошення кожного VTEP лежить під власним `Route Distinguisher`.'
          ]
        },
        {
          symptom: 'Наявний лише Type 2 MAC-only (`IPLen = 0`) без запису MAC/IP, що ламає розподілене придушення ARP',
          causes: [
            'Хост надіслав L2-кадри до генерації ARP/GARP, або на SVI вихідного Leaf не налаштовано придушення ARP.',
            'Фільтр перевіряв лише NLRI з довжиною IP 32, ігноруючи MAC-only Type 2 (`/216`).'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn route-type 2 mac <mac>` і перевірте наявність `/216` (MAC-only) та `/272` (MAC+IPv4).',
            'Перевірте `ip arp suppress-cache` під `interface vlan <id>` (і `member vni <l2vni> suppress-arp` під `nve1`) та ініціюйте ARP від хоста.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які перші два байти має кожен EVPN NLRI і чому це важливо для розширюваності BGP?',
          a: 'B1-B2: Кожен маршрут EVPN починається з 1-байтного Route Type і 1-байтної довжини, що дозволяє BGP переносити різні типи маршрутів в одному сімействі адрес. Деталі Senior: За RFC 7432 `MP_REACH_NLRI` кодує `{Route Type (1B), Length (1B), Type-Specific NLRI}`. Такий TLV-формат дозволяє AFI 25 / SAFI 70 одночасно переносити MAC/IP (Type 2), таблиці BUM (Type 3), IP-префікси (Type 5) і майбутні типи.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому NX-OS відображає `[2]:[0]:[0]:[48]:[...]:[32]:[...]/272` у команді `show bgp l2vpn evpn`?',
          a: 'B1-B2: Дужки показують розібрані поля всередині оголошення Route Type 2 MAC/IP, а `/272` — загальну бітову довжину ключа NLRI. Деталі Senior: Сегменти відповідають `[Route Type=2]:[EthTag]:[...]:[MACLen=48]:[MAC]:[IPLen=32]:[IPv4]`. В NX-OS RD виноситься в заголовок групи вище, а `/272` чи `/216` відображає довжину ключа NLRI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які поля містяться всередині EVPN NLRI, а які в Path Attributes, і як це впливає на BGP bestpath?',
          a: 'B1-B2: RD, MAC, IP і мітка VNI лежать всередині NLRI для ідентифікації маршруту, тоді як Next-Hop і Route Targets передаються в Path Attributes. Деталі Senior: BGP запускає bestpath лише між оновленнями з **ідентичними** байтами NLRI. Оскільки 8-байтний RD є частиною NLRI, два VTEP з унікальними RD створюють два окремі маршрути BGP, дозволяючи RR відбивати обидва VTEP без пригнічення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому у маршрутах Type 2 MAC/IP при Symmetric IRB усередині NLRI можуть бути присутні дві мітки VNI?',
          a: 'B1-B2: Перша мітка несе L2VNI для бриджингу до MAC, а друга — L3VNI для маршрутизації до цього IP. Деталі Senior: RFC 7432 визначає `MPLS Label1` (обовʼязкові 3 байти) і `MPLS Label2` (опційні 3 байти) у Type 2 NLRI. За RFC 8365 Symmetric IRB Label1 містить L2VNI для внутрішньопідмережевого L2, а Label2 — L3VNI орендаря для інсталяції хост-маршруту `/32` у VRF без окремого Type 5.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування EVPN Type 2, Type 3 і Type 5 NLRI проти Path Attributes',
        objectives: [
          'Розкласти нотацію дужок NX-OS EVPN NLRI на поля RFC 7432',
          'Перевірити, які поля визначають унікальність NLRI, а які — політики Path Attributes'
        ],
        steps: [
          'Виконайте `show bgp l2vpn evpn` на Leaf і зафіксуйте по одному NLRI Type 2 MAC-only, Type 2 MAC/IP, Type 3 IMET і Type 5 IP Prefix.',
          'Виконайте `detail` для Type 2 MAC/IP і співвіднесіть кожне поле з `MP_REACH_NLRI` (RD, ESI, EthTag, MAC, IP, L2VNI, L3VNI) або `Path Attributes` (Next-Hop, RT, ENCAP:8, Router MAC).',
          'Перевірте, чому пара vPC з `rd auto` створює два окремі NLRI на Spine RR для одного anycast VIP.'
        ]
      }
    },
    {
      title: 'Struktura EVPN NLRI: bajt Route Type, bajt Length, payload oraz Path Attributes',
      designBrief:
        'Rozbierz formatowanie przewodowe EVPN Network Layer Reachability Information wewnątrz MP_REACH_NLRI i zrozum granicę między unikalnością NLRI a Path Attributes oraz Next-Hop.',
      overview:
        'W przeciwieństwie do IPv4 Unicast, gdzie NLRI to jedynie `{Prefix Length, Prefix}`, RFC 7432 definiuje polimorficzny **EVPN NLRI** przenoszony w `MP_REACH_NLRI` (Path Attribute 14) oraz `MP_UNREACH_NLRI` (Path Attribute 15). Każdy rekord EVPN NLRI zaczyna się od **1-bajtowego Route Type**, po którym następuje **1-bajtowe pole Length** (w bajtach) oraz **payload właściwy dla typu trasy**. Zrozumienie, co leży **wewnątrz NLRI** (definiując klucz unikalności w tabeli BGP) względem tego, co znajduje się **na zewnątrz w Path Attributes** (Next-Hop, AS_PATH, MED, Local-Pref, Extended Communities), jest kluczowe dla przewidywania bestpath, ECMP i wycofywania tras.',
      keyConcepts: [
        {
          term: 'Polimorficzne ramkowanie TLV (Type + Length + Value)',
          detail: 'Każdy wpis EVPN NLRI zaczyna się od `Route Type` (1 bajt: `1`=Ethernet Auto-Discovery, `2`=MAC/IP Advertisement, `3`=Inclusive Multicast Ethernet Tag, `4`=Ethernet Segment, `5`=IP Prefix) i `Length` (1 bajt długości w oktetach). Nieznane typy mogą być bezpiecznie pomijane.'
        },
        {
          term: 'Unikalność klucza NLRI vs Path Attributes',
          detail: 'Dwie aktualizacje BGP oznaczają **tę samą trasę** (nadpisanie) tylko wtedy, gdy zgadza się cały ciąg bajtów NLRI — włącznie z **Route Distinguisher (RD)**, Ethernet Tag oraz adresami MAC/IP. Gdy dwa Leafy ogłaszają ten sam MAC z **różnymi RD per VTEP**, BGP traktuje je jako **dwa odrębne NLRI**, a nie konkurujące ścieżki do bestpath.'
        },
        {
          term: 'Pole Next-Hop w MP_REACH_NLRI',
          detail: 'Wewnątrz `MP_REACH_NLRI` Next-Hop kodowany jest oddzielnie od listy NLRI (zwykle `/32` IPv4 Loopback NVE ogłaszającego VTEP, długość 4). W NX-OS EVPN enkapsulacja VXLAN używa tego BGP Next-Hop jako zewnętrznego docelowego IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pola NLRI dla Route Type 2, Type 3 i Type 5',
          detail: 'Type 2 przenosi `[RD(8B), ESI(10B), EthTag(4B), MACLen(1B), MAC(6B), IPLen(1B), IP(0/4/16B), Label1(3B), Label2(0/3B)]`. Type 3 przenosi `[RD(8B), EthTag(4B), IPLen(1B), OriginatingRouterIP(4/16B)]`. Type 5 przenosi `[RD(8B), ESI(10B), EthTag(4B), IPLen(1B), IPPrefix, GWIP, Label(3B)]`.'
        },
        {
          title: 'Dlaczego VNI znajduje się w polu Label wewnątrz NLRI',
          detail: 'RFC 7432 wykorzystuje 3-oktetowe (24-bitowe) pole Label w Type 2 i Type 5 NLRI (oraz PMSI Tunnel Attribute dla Type 3). Dla VXLAN (Encap=8) RFC 8365 umieszcza 24-bitowy VNI bezpośrednio w tych 3 oktetach, co NX-OS prezentuje w nawiasach np. `[2]:[0]:[0]:[48]:[aabb.cc00.0100]:[32]:[10.10.10.5]/216`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że dwie aktualizacje EVPN dla tego samego MAC lub prefiksu uruchomią multipath BGP, jeśli mają różne RD — i odwrotnie, identyczne statyczne RD na dwóch VTEP zlewają się w jeden NLRI na RR, ukrywając zapasowy VTEP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Podczas zmiany schematu RD lub mapowań VNI sprawdź liczbę prefiksów na Spine RR (`show bgp l2vpn evpn`) przed i po zmianie oraz zachowaj `checkpoint`, aby `rollback running-config checkpoint <name>` natychmiast przywrócił pierwotne klucze NLRI.'
        }
      ],
      cliTitles: [
        'Inspekcja zdekodowanych kluczy EVPN NLRI w tabeli BGP NX-OS (Simulated evidence)',
        'Inspekcja pełnych Path Attributes i Extended Communities na EVPN NLRI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` wyświetla nawiasowe krotki NLRI z prefiksem `[2]:`, `[3]:` lub `[5]:` pogrupowane pod każdym `Route Distinguisher`, podczas gdy `detail` pokazuje Path Attributes (`Origin`, `AS_PATH`, `Next-Hop`, `Extcommunity: RT:... ENCAP:8 Router MAC:...`) poza NLRI.',
      comparisonTable: {
        title: 'Umiejscowienie danych EVPN Control Plane: wewnątrz NLRI vs Path Attributes',
        headers: ['Komponent', 'Położenie w BGP UPDATE', 'Główna rola w Control Plane'],
        rows: [
          ['Route Type i Length (2B)', 'Nagłówek MP_REACH_NLRI / MP_UNREACH_NLRI', 'Określa format trasy EVPN (Types 1–5) i jej długość'],
          ['Route Distinguisher (8B)', 'Wewnątrz EVPN NLRI', 'Rozróżnia nakładające się MAC/IP między tenantami i VTEP'],
          ['MAC / IP / ESI / EthTag / VNI Label', 'Wewnątrz EVPN NLRI', 'Definiuje dokładną tożsamość trasy i kontekst VNI'],
          ['VTEP Next-Hop (4B/16B)', 'Pole Next-Hop w MP_REACH_NLRI', 'Wskazuje zewnętrzny docelowy IP VTEP w underlay'],
          ['RT, Encap=8, Router MAC, Mobility', 'BGP Extended Communities (Attr 16)', 'Steruje importem VRF/VNI, enkapsulacją VXLAN, IRB MAC i ruchem VM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC hosta lub prefiks vPC/anycast jest ogłaszany przez dwa Leafy, ale Spine RR rozgłasza tylko jedną ścieżkę',
          causes: [
            'Oba Leafy zostały ręcznie skonfigurowane z identycznym statycznym `rd` dla tego samego VNI lub VRF, łącząc dwa VTEP w jeden klucz NLRI na RR.',
            'Bez `maximum-paths` lub unikalnych RD per VTEP RR wykonuje bestpath i tłumi drugą ścieżkę.'
          ],
          resolution: [
            'Użyj `rd auto` (`RID:VNI`), aby każdy VTEP generował globalnie unikalny RD.',
            'Zweryfikuj na Spine RR przez `show bgp l2vpn evpn`, że wpisy każdego VTEP figurują pod własnym `Route Distinguisher`.'
          ]
        },
        {
          symptom: 'Obecna jest wyłącznie trasa Type 2 MAC-only (`IPLen = 0`) bez wpisu MAC/IP, co psuje rozproszone tłumienie ARP',
          causes: [
            'Host wysłał ramki L2 przed wysłaniem ARP/GARP lub na SVI źródłowego Leafu nie włączono tłumienia ARP.',
            'Diagnostyka filtrowała tylko wpisy z IP długości 32, pomijając MAC-only Type 2 (`/216`).'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn route-type 2 mac <mac>` i sprawdź obecność zarówno `/216` (MAC-only), jak i `/272` (MAC+IPv4).',
            'Zweryfikuj `ip arp suppress-cache` pod `interface vlan <id>` (oraz `member vni <l2vni> suppress-arp` pod `nve1`) i wywołaj ARP hosta.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie są pierwsze dwa bajty każdego EVPN NLRI i dlaczego ma to znaczenie dla rozszerzalności BGP?',
          a: 'B1-B2: Każda trasa EVPN zaczyna się od 1-bajtowego Route Type i 1-bajtowego Length, dzięki czemu BGP może przenosić wiele formatów tras w jednej rodzinie adresów. Szczegóły Senior: Zgodnie z RFC 7432 `MP_REACH_NLRI` koduje `{Route Type (1B), Length (1B), Type-Specific NLRI}`. Taki format TLV pozwala AFI 25 / SAFI 70 przenosić reklamy MAC/IP (Type 2), tabele BUM (Type 3), prefiksy IP (Type 5) i przyszłe typy na jednej sesji.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego NX-OS wyświetla `[2]:[0]:[0]:[48]:[...]:[32]:[...]/272` w poleceniu `show bgp l2vpn evpn`?',
          a: 'B1-B2: Nawiasy pokazują zdekodowane pola wewnątrz ogłoszenia Route Type 2 MAC/IP, a `/272` to całkowita długość bitowa klucza NLRI. Szczegóły Senior: Segmenty odpowiadają `[Route Type=2]:[EthTag]:[...]:[MACLen=48]:[MAC]:[IPLen=32]:[IPv4]`. W widoku NX-OS RD jest wypisany jako nagłówek nad ścieżkami, a końcowe `/272` lub `/216` odzwierciedla długość bitową klucza NLRI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Które pola znajdują się wewnątrz EVPN NLRI, a które w Path Attributes, i jak wpływa to na bestpath BGP?',
          a: 'B1-B2: RD, MAC, IP i etykieta VNI leżą wewnątrz NLRI do identyfikacji trasy, podczas gdy Next-Hop i Route Targets siedzą w Path Attributes. Szczegóły Senior: BGP uruchamia bestpath wyłącznie dla aktualizacji o **identycznych** bajtach NLRI. Ponieważ 8-bajtowy RD należy do NLRI, dwa VTEP z unikalnymi RD tworzą dwie odrębne trasy BGP — dzięki czemu RR może odbijać oba VTEP bez tłumienia żadnego.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w trasach Type 2 MAC/IP przy Symmetric IRB wewnątrz NLRI mogą pojawić się dwie etykiety VNI?',
          a: 'B1-B2: Pierwsza etykieta przenosi L2VNI do bridge’owania do tego MAC, a druga L3VNI do routingu do tego IP. Szczegóły Senior: RFC 7432 definiuje `MPLS Label1` (obowiązkowe 3 bajty) oraz `MPLS Label2` (opcjonalne 3 bajty) w Type 2 NLRI. W Symmetric IRB według RFC 8365 Label1 przechowuje L2VNI dla ruchu L2 w podsieci, a Label2 zawiera L3VNI tenanta, pozwalając zdalnym Leafom zainstalować trasę `/32` w VRF bez osobnego Type 5.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dekodowanie EVPN Type 2, Type 3 i Type 5 NLRI vs Path Attributes',
        objectives: [
          'Przetłumaczyć nawiasową notację NX-OS EVPN NLRI na pola przewodowe RFC 7432',
          'Zweryfikować, które pola sterują unikalnością NLRI, a które polityką Path Attributes'
        ],
        steps: [
          'Wykonaj `show bgp l2vpn evpn` na Leafie i zapisz po jednym NLRI Type 2 MAC-only, Type 2 MAC/IP, Type 3 IMET i Type 5 IP Prefix.',
          'Uruchom `detail` na Type 2 MAC/IP i przyporządkuj każde pole do `MP_REACH_NLRI` (RD, ESI, EthTag, MAC, IP, L2VNI, L3VNI) lub `Path Attributes` (Next-Hop, RT, ENCAP:8, Router MAC).',
          'Zweryfikuj, dlaczego para vPC z `rd auto` generuje na Spine RR dwa oddzielne NLRI dla tego samego anycast VIP.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. evpn5d2b-cp-rd-vs-rt-separation
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-rd-vs-rt-separation',
    {
      title: 'Унікальність Route Distinguisher (RD) проти політики Route Target (RT)',
      designBrief:
        'Усуньте найпоширенішу помилку EVPN/MPLS: зрозумійте, чому RD лише гарантує унікальність NLRI в BGP, а імпорт і експорт до L2VNI чи VRF керуються виключно Extended Communities RT.',
      overview:
        'Одне з найстійкіших хибних уявлень інженерів під час вивчення BGP EVPN — переконання, що збіг **Route Distinguisher (RD)** дозволяє імпортувати маршрут у VLAN/VNI чи VRF, або що різні RD заважають звʼязності. Насправді **RD і RT виконують цілком ортогональні завдання**: 8-байтний **RD** додається всередині NLRI виключно для того, щоб однакові MAC або IP-префікси були глобально унікальними в таблиці BGP, тоді як 8-байтний **Route Target (RT)** — це BGP Extended Community поза NLRI, що визначає, **які локальні L2VNI або L3 VRF імпортують чи експортують маршрут**. Два Leaf **повинні** мати **різні RD** (`rd auto`) та **однакові RT** (`route-target both auto`).',
      keyConcepts: [
        {
          term: 'RD = унікалізатор NLRI (різний на кожен VTEP + VNI/VRF)',
          detail: '8-байтний Route Distinguisher (`Type 0`: ASN:число, `Type 1`: IPv4:число, `Type 2`: 4-байтний ASN:число) гарантує, що `10.10.10.0/24` у Tenant A та Tenant B—або той самий anycast MAC/VIP із VTEP-1 і VTEP-2—не зіткнуться в таблиці BGP Spine Route Reflector.'
        },
        {
          term: 'RT = фільтр політики імпорту/експорту (спільний у фабриці)',
          detail: 'Route Target (`Extcommunity Type 0x0002`) переноситься як BGP Extended Community. Під час експорту Leaf додає налаштований `route-target export`. Під час імпорту отримувачі порівнюють RT оновлення зі своїми `route-target import` у кожному L2VNI та VRF; RD не бере жодної участі в цьому збігу.'
        },
        {
          term: 'Механіка `auto` виведення в NX-OS',
          detail: 'Під `evpn -> vni <l2vni> l2` та `vrf context <name>` команда `rd auto` обчислює `BGP-Router-ID : (32767 + VLAN)` для L2VNI або `BGP-Router-ID : VRF-ID` для L3VNI (унікально для кожного комутатора). Натомість `route-target both auto` виводить `BGP-ASN : VNI` (ідентично на всіх Leaf в одній AS).'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому однакові RD ламають Route Reflection та ECMP',
          detail: 'Якщо Leaf-1 і Leaf-2 жорстко пропишуть однаковий `rd 65100:10010` для anycast gateway чи vPC-хоста, Spine RR побачить ідентичні NLRI, запустить bestpath і відібʼє лише **один Leaf**, тихо знищивши ECMP і затримавши failover до відкликання переможця.'
        },
        {
          title: 'Чому `route-target both auto` не працює в eBGP Multi-AS',
          detail: 'Оскільки `route-target auto` використовує `Local-ASN : VNI` (наприклад, `65101:10010` на Leaf-1 і `65102:10010` на Leaf-2), у дизайні eBGP з унікальними AS RT не збігаються між Leaf! Фабрики Multi-AS мають задавати явні спільні RT (наприклад, `route-target both 65000:10010`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не призначайте однаковий ручний RD кільком VTEP для одного VNI/VRF і не покладайтеся на `route-target both auto` між комутаторами з різними BGP ASN чи різних вендорів без перевірки точного кодування RT.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зміна RD або RT викликає відкликання й повторне оголошення маршрутів BGP для цього VNI/VRF. Перед уніфікацією RD/RT збережіть `checkpoint pre-rd-rt`, оновлюйте по одному орендарю у вікні змін і тримайте готовим `rollback running-config checkpoint pre-rd-rt`.'
        }
      ],
      cliTitles: [
        'iBGP Single-AS Auto RD (унікальний на Leaf) проти Auto RT (спільний у фабриці) (Simulated evidence)',
        'Перевірка виведеного RD проти імпортованого RT у NX-OS EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Leaf-1 і Leaf-2 показують різні `Route Distinguisher` (`10.255.0.11:...` проти `10.255.0.12:...`) у `show bgp l2vpn evpn`, маючи при цьому ідентичний Extended Community `RT:65100:10010`, завдяки чому маршрути обох Leaf імпортуються в локальний VNI `10010` і VRF `TENANT-PROD`.',
      comparisonTable: {
        title: 'Route Distinguisher (RD) проти Route Target (RT) у BGP EVPN',
        headers: ['Вимір', 'Route Distinguisher (RD)', 'Route Target (RT)'],
        rows: [
          ['Місце на канальному рівні', '8 байтів усередині EVPN NLRI', '8 байтів у BGP Extended Communities (Attr 16)'],
          ['Основна мета', 'Зробити однакові MAC/IP унікальними в BGP', 'Визначити, який VNI чи VRF імпортує/експортує маршрут'],
          ['Чи мають збігатися на Leaf?', 'НІ — має бути унікальним на VTEP (`rd auto`)', 'ТАК — має збігатися на всіх Leaf спільного L2VNI/L3VNI'],
          ['Формула NX-OS `auto`', '`BGP-RID : (32767+VLAN)` або `BGP-RID : VRF-ID`', '`Local-BGP-ASN : VNI`'],
          ['Симптом помилки', 'Приховані резервні шляхи на RR / втрата ECMP', 'Маршрут є в таблиці BGP, але не імпортований у VNI/VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалені маршрути Type 2 / Type 5 видно в `show bgp l2vpn evpn`, але їх немає в `show bgp vrf <vrf>` або `show l2route evpn mac all`',
          causes: [
            'Leaf працюють із різними BGP ASN (eBGP unique-AS) і використовують `route-target both auto`, що дає різні RT (`65101:50001` проти `65102:50001`).',
            'У `vrf context -> address-family ipv4 unicast` пропущено `route-target both auto evpn` (налаштовано лише не-EVPN RT).'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn <prefix>` на точне значення `Extcommunity: RT:...` від відправника.',
            'Налаштуйте явні спільні `route-target both 65000:<vni>` (для multi-AS) або додайте `route-target both auto evpn` на всіх Leaf.'
          ]
        },
        {
          symptom: 'Хост за парою vPC втрачає active-active ECMP або переживає >30с blackhole при перезавантаженні одного vPC Leaf',
          causes: [
            'Інженер прописав однаковий ручний `rd 65100:10010` на обох vPC Leaf замість `rd auto`.',
            'Spine RR злив обидва шляхи в один NLRI та оголосив віддаленим VTEP лише один найкращий Leaf.'
          ],
          resolution: [
            'Замініть однакові статичні RD на `rd auto` (або унікальні `<loopback-ip>:<vni>`) в `evpn -> vni` і `vrf context`.',
            'Переконайтеся на Spine RR, що `show bgp l2vpn evpn` показує два окремі записи RD для vPC-хоста.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо Leaf-1 має RD `10.255.0.11:32777`, а Leaf-2 — RD `10.255.0.12:32777` для VLAN 10, чи обмінюватимуться вони L2-трафіком?',
          a: 'B1-B2: Так—RD і повинні відрізнятися на кожному комутаторі; саме Route Targets мають збігатися для обміну маршрутами. Деталі Senior: RD усередині NLRI лише гарантує глобальну унікальність записів від кожного VTEP. Leaf-1 і Leaf-2 імпортують маршрути Type 2 і Type 3 одне одного виключно тому, що обидва несуть однаковий Route Target Extended Community (наприклад, `65100:10010`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `rd auto` використовує BGP Router-ID, а `route-target both auto` — BGP ASN в NX-OS?',
          a: 'B1-B2: `rd auto` потребує унікального числа для кожного комутатора, а `route-target auto` — спільного числа для всієї фабрики. Деталі Senior: Кожен VTEP має унікальний `router-id`, тому `<RID>:<32767+VLAN>` чи `<RID>:<VRF-ID>` робить NLRI унікальними, щоб RR відбивав усі шляхи. Натомість в iBGP-фабриці з однією AS `<ASN>:<VNI>` дає однакові RT усюди.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що зламається, якщо скопіювати `route-target both auto` з iBGP-фабрики в eBGP-фабрику, де кожен Leaf має власний ASN?',
          a: 'B1-B2: Кожен Leaf згенерує інший Route Target зі своїм ASN, і сусіди відхилять EVPN-маршрути одне одного. Деталі Senior: Leaf-1 (AS 65101) експортує `RT:65101:10010`, а Leaf-2 (AS 65102) імпортує лише `RT:65102:10010`. Маршрути потрапляють у `show bgp l2vpn evpn`, але не проходять імпорт RT до `l2route` чи VRF RIB—потрібні явні спільні RT на кшталт `65000:10010`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в `vrf context` у NX-OS існують і `route-target both auto`, і `route-target both auto evpn`?',
          a: 'B1-B2: Перша команда стосується класичного VPNv4/VPNv6, а суфікс `evpn` — саме сімейства L2VPN EVPN. Деталі Senior: Без `route-target both auto evpn` NX-OS генерує RT лише для сімейств IPv4/IPv6 VPN, залишаючи хостові маршрути `/32` Type 2 і префікси Type 5 без EVPN RT—що тихо блокує маршрутизацію L3VNI навіть при працюючому L2VNI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Доведення незалежності RD та RT в NX-OS',
        objectives: [
          'Спостерігати, як унікальні RD на VTEP зберігають подвійні шляхи на Spine RR',
          'Переконатися, що саме збіг RT, а не RD, керує імпортом у VRF і L2VNI'
        ],
        steps: [
          'Налаштуйте `rd auto` і `route-target both auto` на Leaf-1 (`RID 10.255.0.11`) і Leaf-2 (`RID 10.255.0.12`) в AS `65100` для VNI `10010`.',
          'Перевірте, що маршрут Type 2 з Leaf-1 має RD `10.255.0.11:32777` і RT `65100:10010`, і успішно імпортується у VNI `10010` на Leaf-2 попри інший RD.',
          'Тимчасово змініть RT експорту/імпорту на Leaf-2 на `65100:99999` і простежте, як маршрут лишається в `show bgp l2vpn evpn` на Leaf-1, але зникає з `l2route`.'
        ]
      }
    },
    {
      title: 'Unikalność Route Distinguisher (RD) vs polityka Route Target (RT)',
      designBrief:
        'Wyeliminuj najczęstszą pułapkę pojęciową EVPN/MPLS: zrozum, dlaczego RD gwarantuje wyłącznie unikalność NLRI w BGP, podczas gdy Extended Communities RT sterują importem i eksportem do L2VNI/VRF.',
      overview:
        'Jednym z najtrwalszych błędnych przekonań w BGP EVPN jest wiara, że zgodność **Route Distinguisher (RD)** umożliwia import trasy do VLAN/VNI lub VRF, albo że różne RD blokują komunikację. W rzeczywistości **RD i RT pełnią zupełnie rozdzielne funkcje**: 8-bajtowy **RD** jest dokładany wewnątrz NLRI wyłącznie po to, aby identyczne MAC lub prefiksy IP były globalnie unikalne w tabeli BGP, natomiast 8-bajtowy **Route Target (RT)** to BGP Extended Community poza NLRI decydujący, **które lokalne L2VNI lub L3 VRF importują i eksportują trasę**. Dwa Leafy **muszą** mieć **różne RD** (`rd auto`) i **zgodne RT** (`route-target both auto`).',
      keyConcepts: [
        {
          term: 'RD = rozróżniacz NLRI (unikalny na VTEP + VNI/VRF)',
          detail: '8-bajtowy Route Distinguisher (`Type 0`: ASN:liczba, `Type 1`: IPv4:liczba, `Type 2`: 4-bajtowy ASN:liczba) sprawia, że `10.10.10.0/24` w Tenant A i Tenant B — albo ten sam anycast MAC/VIP z VTEP-1 i VTEP-2 — nie kolidują w tabeli BGP Spine Route Reflectora.'
        },
        {
          term: 'RT = filtr polityki importu/eksportu (wspólny w fabricu)',
          detail: 'Route Target (`Extcommunity Type 0x0002`) przenoszony jest jako BGP Extended Community. Przy eksporcie Leaf dopina skonfigurowany `route-target export`. Przy imporcie odbiorcy porównują RT z własnymi `route-target import` w L2VNI i VRF; RD nie bierze w tym udziału.'
        },
        {
          term: 'Mechanizm wyliczania `auto` w NX-OS',
          detail: 'Pod `evpn -> vni <l2vni> l2` i `vrf context <name>` polecenie `rd auto` wylicza `BGP-Router-ID : (32767 + VLAN)` dla L2VNI lub `BGP-Router-ID : VRF-ID` dla L3VNI (unikalne per przełącznik). Natomiast `route-target both auto` daje `BGP-ASN : VNI` (identyczne na wszystkich Leafach w tym samym AS).'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego identyczne RD psują Route Reflection i ECMP',
          detail: 'Jeśli Leaf-1 i Leaf-2 wymuszą ten sam ręczny `rd 65100:10010` dla bramy anycast lub hosta vPC, Spine RR zobaczy identyczne NLRI, uruchomi bestpath i odbije tylko **jeden Leaf**, cicho zabijając ECMP i wydłużając failover do czasu wycofania zwycięzcy.'
        },
        {
          title: 'Dlaczego `route-target both auto` zawodzi w eBGP Multi-AS',
          detail: 'Ponieważ `route-target auto` używa `Local-ASN : VNI` (np. `65101:10010` na Leaf-1 i `65102:10010` na Leaf-2), w projekcie eBGP z unikalnymi AS wartości RT nie pasują do siebie! Fabriki Multi-AS muszą używać jawnych wspólnych RT (np. `route-target both 65000:10010`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przypisuj tego samego ręcznego RD wielu VTEP dla jednego VNI/VRF ani nie polegaj na `route-target both auto` pomiędzy różnymi ASN lub różnymi producentami bez weryfikacji dokładnego kodowania RT.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zmiana RD lub RT wywołuje wycofanie i ponowne ogłoszenie tras BGP dla danego VNI/VRF. Przed ujednoliceniem RD/RT utwórz `checkpoint pre-rd-rt`, wdrażaj zmianę per tenant w oknie serwisowym i miej gotowy `rollback running-config checkpoint pre-rd-rt`.'
        }
      ],
      cliTitles: [
        'iBGP Single-AS Auto RD (unikalny per Leaf) vs Auto RT (wspólny w fabricu) (Simulated evidence)',
        'Weryfikacja wyliczonego RD i zaimportowanego RT w NX-OS EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Leaf-1 i Leaf-2 wyświetlają różne `Route Distinguisher` (`10.255.0.11:...` vs `10.255.0.12:...`) w `show bgp l2vpn evpn`, współdzieląc identyczny Extended Community `RT:65100:10010`, dzięki czemu trasy z obu Leafów trafiają do lokalnego VNI `10010` i VRF `TENANT-PROD`.',
      comparisonTable: {
        title: 'Route Distinguisher (RD) vs Route Target (RT) w BGP EVPN',
        headers: ['Wymiar', 'Route Distinguisher (RD)', 'Route Target (RT)'],
        rows: [
          ['Położenie w pakiecie', '8 bajtów wewnątrz EVPN NLRI', '8 bajtów w BGP Extended Communities (Attr 16)'],
          ['Główne zadanie', 'Zapewnić unikalność nakładających się MAC/IP w BGP', 'Sterować tym, który VNI lub VRF importuje/eksportuje trasę'],
          ['Czy Leafy mają mieć taki sam?', 'NIE — musi być unikalny per VTEP (`rd auto`)', 'TAK — musi się zgadzać między Leafami w L2VNI/L3VNI'],
          ['Formuła `auto` w NX-OS', '`BGP-RID : (32767+VLAN)` lub `BGP-RID : VRF-ID`', '`Local-BGP-ASN : VNI`'],
          ['Objaw błędnej konfiguracji', 'Ukryte ścieżki zapasowe na RR / brak ECMP', 'Trasa obecna w BGP, ale nigdy nieimportowana do VNI/VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalne trasy Type 2 / Type 5 widać w `show bgp l2vpn evpn`, lecz brak ich w `show bgp vrf <vrf>` lub `show l2route evpn mac all`',
          causes: [
            'Leafy działają w różnych ASN (eBGP unique-AS) i używają `route-target both auto`, co daje rozbieżne RT (`65101:50001` vs `65102:50001`).',
            'Brak `route-target both auto evpn` pod `vrf context -> address-family ipv4 unicast` (skonfigurowano tylko RT dla VPNv4/v6).'
          ],
          resolution: [
            'Sprawdź w `show bgp l2vpn evpn <prefix>` dokładną wartość `Extcommunity: RT:...` nadawcy.',
            'Skonfiguruj jawne wspólne `route-target both 65000:<vni>` (dla multi-AS) lub dodaj `route-target both auto evpn` na wszystkich Leafach.'
          ]
        },
        {
          symptom: 'Host za parą vPC traci active-active ECMP lub doświadcza >30s blackhole podczas restartu jednego Leafu vPC',
          causes: [
            'Inżynier ustawił identyczny ręczny `rd 65100:10010` na obu Leafach vPC zamiast `rd auto`.',
            'Spine RR scalił obie ścieżki pod jednym NLRI i ogłosił zdalnym VTEP tylko jednego zwycięzcę.'
          ],
          resolution: [
            'Zamień statyczne wspólne RD na `rd auto` (lub unikalne `<loopback-ip>:<vni>`) w `evpn -> vni` i `vrf context`.',
            'Potwierdź na Spine RR przez `show bgp l2vpn evpn`, że widnieją dwa odrębne wpisy RD dla hosta vPC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli Leaf-1 ma RD `10.255.0.11:32777`, a Leaf-2 ma RD `10.255.0.12:32777` dla VLAN 10, czy nadal wymienią ruch L2?',
          a: 'B1-B2: Tak — RD powinny różnić się na każdym przełączniku; to Route Targets muszą się zgadzać, aby wymieniać trasy. Szczegóły Senior: RD w NLRI służy wyłącznie do globalnej unikalności wpisów per VTEP. Leaf-1 i Leaf-2 importują nawzajem swoje trasy Type 2 i Type 3 tylko dlatego, że obie niosą pasujący Route Target Extended Community (np. `65100:10010`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `rd auto` używa BGP Router-ID, a `route-target both auto` używa BGP ASN w NX-OS?',
          a: 'B1-B2: `rd auto` potrzebuje unikalnej wartości dla każdego przełącznika, podczas gdy `route-target auto` potrzebuje tej samej wartości w całym fabricu. Szczegóły Senior: Ponieważ każdy VTEP ma unikalny `router-id`, `<RID>:<32767+VLAN>` lub `<RID>:<VRF-ID>` gwarantuje unikalne NLRI, aby RR odbijał wszystkie ścieżki. Natomiast w jedno-AS-owym iBGP `<ASN>:<VNI>` daje identyczne RT wszędzie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co przestanie działać, jeśli skopiujesz `route-target both auto` z fabricu iBGP do fabricu eBGP, w którym każdy Leaf ma własny ASN?',
          a: 'B1-B2: Każdy Leaf wygeneruje inny Route Target ze swojego ASN, przez co Leafy odrzucą nawzajem swoje trasy EVPN. Szczegóły Senior: Leaf-1 (AS 65101) wyeksportuje `RT:65101:10010`, podczas gdy Leaf-2 (AS 65102) importuje tylko `RT:65102:10010`. Trasy trafią do `show bgp l2vpn evpn`, ale odpadną przy imporcie RT i nie wejdą do `l2route` ani VRF RIB — konieczne są jawne wspólne RT np. `65000:10010`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pod `vrf context` w NX-OS występują jednocześnie `route-target both auto` oraz `route-target both auto evpn`?',
          a: 'B1-B2: Pierwsza komenda dotyczy klasycznego VPNv4/VPNv6, a dopisek `evpn` odnosi się konkretnie do rodziny L2VPN EVPN. Szczegóły Senior: Bez `route-target both auto evpn` NX-OS generuje RT wyłącznie dla VPNv4/VPNv6, pozostawiając trasy hostów `/32` Type 2 oraz prefiksy Type 5 bez RT EVPN — co cicho blokuje routing L3VNI nawet przy działającym L2VNI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dowód niezależności RD oraz RT w NX-OS',
        objectives: [
          'Zaobserwować, jak unikalne RD per VTEP zachowują podwójne ścieżki na Spine RR',
          'Potwierdzić, że dopasowanie RT — a nie RD — steruje importem do VRF i L2VNI'
        ],
        steps: [
          'Skonfiguruj `rd auto` i `route-target both auto` na Leaf-1 (`RID 10.255.0.11`) i Leaf-2 (`RID 10.255.0.12`) w AS `65100` dla VNI `10010`.',
          'Sprawdź, że trasa Type 2 z Leaf-1 ma RD `10.255.0.11:32777` i RT `65100:10010`, oraz poprawnie importuje się do VNI `10010` na Leaf-2 mimo innego RD.',
          'Tymczasowo zmień RT eksportu/importu na Leaf-2 na `65100:99999` i zaobserwuj, jak trasa zostaje w `show bgp l2vpn evpn` na Leaf-1, lecz znika z `l2route`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. evpn5d2b-cp-extended-communities
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-extended-communities',
    {
      title: 'EVPN Extended Communities: RT, Encapsulation (0x030c=8), Router MAC, Mobility і ESI Label',
      designBrief:
        'Розберіть обовʼязкові BGP Extended Communities, що керують інкапсуляцією VXLAN, підміною внутрішнього MAC у Symmetric IRB, лічильниками переміщення VM та мітками split-horizon ESI.',
      overview:
        'У BGP EVPN **Path Attribute 16 (Extended Communities)** несе значно більше даних, ніж лише Route Targets—він передає метадані площини даних для інкапсуляції пакетів і вирішення топологічних подій. За **RFC 4360, RFC 7432, RFC 8365 і RFC 9012**, NX-OS додає **Route Target (`0x0002` / `0x0202`)**, **BGP Encapsulation (`0x030c` = `8` для VXLAN)**, **Router’s MAC (`0x0603`)** для L3-маршрутизації Symmetric IRB, **MAC Mobility (`0x0600`)** з прапорцем sticky і лічильником послідовності для VM vMotion, та **ESI Label (`0x0601`)** для split-horizon. Втрата Extended Communities на будь-якому вузлі миттєво ламає VXLAN.',
      keyConcepts: [
        {
          term: 'BGP Encapsulation Extended Community (`0x030c`, значення `8`)',
          detail: 'Повідомляє приймаючому VTEP спосіб інкапсуляції до BGP Next-Hop. Тип `0x03`, підтип `0x0c` зі значенням `8` позначає **VXLAN** (RFC 8365). Якщо спільноту обрізано або змінено, NX-OS не створить апаратну суміжність VXLAN NVE для цього маршруту.'
        },
        {
          term: 'Router’s MAC Extended Community (`0x0603`)',
          detail: 'Необхідна для **Symmetric IRB (Type 2 `/32` і префікси Type 5)**. Переносить 48-бітний Router MAC (`RMAC`) вихідного VTEP. Коли вхідний Leaf маршрутизує пакет через L3VNI, він підставляє **внутрішній DMAC** рівним RMAC віддаленого Leaf, щоб вихідний VTEP прийняв кадр у свій VRF.'
        },
        {
          term: 'MAC Mobility (`0x0600`) і ESI Label (`0x0601`)',
          detail: 'Коли VM мігрує з Leaf-1 на Leaf-2, Leaf-2 збільшує 32-бітний **номер послідовності MAC Mobility** (`Seq 1`, `Seq 2`...) або виставляє біт `S=1` для static/sticky MAC. Для multihoming Type 1/4 **ESI Label (`0x0601`)** розподіляє мітку split-horizon і прапорець Single-Active.'
        }
      ],
      architectureDetails: [
        {
          title: 'Залежність Symmetric IRB від перезапису внутрішнього MAC',
          detail: 'У Symmetric IRB VXLAN-пакет L3 несе зовнішній IP = loopback віддаленого VTEP, VNI = L3VNI, а **внутрішній DMAC = Router MAC віддаленого VTEP** (з `0x0603`). Якщо route-map скидає `0x0603` або eBGP змінює Next-Hop без збереження RMAC, вихідний VTEP відкидає пакет.'
        },
        {
          title: 'Демпфування переміщення MAC і виявлення дублікатів',
          detail: 'Якщо два Leaf постійно перехоплюють один MAC (фізична петля L2 або NIC-тімінг без LACP), лічильники зростають (`0 -> 1 -> 2 -> ...`). NX-OS активує **Duplicate MAC Detection** (типово 5 переміщень за 180 с) і заморожує MAC локально.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не застосовуйте `set extcommunity ...` у route-map **без** ключового слова `additive` на EVPN-сусіді—інакше ви затрете `ENCAP:8`, `Router MAC` і `MAC Mobility`, викликавши тихий blackhole L2/L3.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед впровадженням route-map зі спільнотами перевірте збереження всіх Extended Communities на тестовому префіксі (`show bgp l2vpn evpn <ip> detail`) і створіть `checkpoint pre-extcomm` для миттєвого `rollback running-config checkpoint pre-extcomm`.'
        }
      ],
      cliTitles: [
        'Перевірка EVPN Extended Communities (RT, ENCAP:8, Router MAC, Mobility) (Simulated evidence)',
        'Аудит Duplicate MAC Detection та апаратної таблиці Router MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.20.10` виводить `ENCAP:8`, `Router MAC:<mac>` і `RT:<asn>:<vni>` у секції `Extcommunity`, а `show l2route evpn mac-ip all detail` показує узгоджені номери `Seq` без прапорця `Duplicate`.',
      comparisonTable: {
        title: 'Ключові BGP EVPN Extended Communities (тип/підтип і дія в Data Plane)',
        headers: ['Extended Community', 'Тип / Підтип', 'Джерело RFC', 'Вплив на площину пересилання'],
        rows: [
          ['Route Target (RT)', '0x0002 / 0x0202', 'RFC 4360', 'Зіставляється з політикою імпорту L2VNI або VRF'],
          ['Encapsulation Type', '0x030c (значення 8)', 'RFC 9012 / 8365', 'Обирає інкапсуляцію VXLAN до BGP Next-Hop'],
          ['Router’s MAC (RMAC)', '0x0603', 'RFC 9135 / 8365', 'Надає внутрішній DMAC для маршрутизації L3VNI Symmetric IRB'],
          ['MAC Mobility', '0x0600 (прапорці + Seq)', 'RFC 7432', 'Вирішує міграцію VM і блокує петлі дублікатів MAC'],
          ['ESI Label', '0x0601', 'RFC 7432', 'Забезпечує split-horizon та Single-Active у multihoming']
        ]
      },
      troubleshooting: [
        {
          symptom: 'L2-трафік всередині підмережі працює через VXLAN, але міжпідмережева маршрутизація через L3VNI губиться на вихідному VTEP',
          causes: [
            'На маршрутах Type 2/Type 5 відсутня спільнота `Router MAC` (`0x0603`) через пропущений `send-community extended` або `set extcommunity` без `additive`.',
            'Route Reflector чи eBGP Spine підмінив `next-hop-self` без відповідного Router MAC.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn <remote-prefix>` і переконайтеся в наявності `ENCAP:8` і `Router MAC:<egress-rmac>`.',
            'Увімкніть `send-community extended`, `next-hop-unchanged` (для eBGP) і замініть перезапис спільнот на `additive`.'
          ]
        },
        {
          symptom: 'MAC-адреса хоста стає недосяжною або застрягає на старому Leaf із попередженнями `Duplicate` у syslog',
          causes: [
            'Два сервери мають однаковий MAC (або є L2-петля / server team без LACP стрибає між портами), що розганяє лічильник MAC Mobility вище порогу.',
            'NX-OS заморозив MAC локально для захисту control plane BGP.'
          ],
          resolution: [
            'Перевірте `show l2route evpn mac all` і `show system internal l2fm l2dbg` на стрімке зростання `Seq` і статус duplicate.',
            'Усуньте петлю або помилку тимінгу NIC, а потім очистьте заморожений MAC через `clear mac address-table dynamic`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка BGP Extended Community вказує Nexus VTEP використовувати інкапсуляцію VXLAN замість MPLS?',
          a: 'B1-B2: BGP Encapsulation Extended Community зі значенням `8` (`ENCAP:8`) задає VXLAN. Деталі Senior: За RFC 9012 і RFC 8365 підтип `0x030c` кодує тип тунелю, де значення `8` відповідає VXLAN. Якщо `ENCAP:8` відсутня чи обрізана політикою, NX-OS не зможе побудувати тунельну інкапсуляцію NVE для маршруту EVPN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Symmetric IRB вимагає Extended Community `Router MAC` (`0x0603`) на маршрутах Type 2 і Type 5?',
          a: 'B1-B2: Вхідному Leaf потрібен Router MAC вихідного Leaf, щоб сформувати внутрішній заголовок Ethernet для маршрутизованого пакета VXLAN. Деталі Senior: Коли Leaf-1 маршрутизує пакет через L3VNI до Leaf-2, заголовок VXLAN несе L3VNI, а внутрішній DMAC має дорівнювати RMAC інтерфейсу NVE/системи Leaf-2 (`0x0603`), інакше апаратний конвеєр Leaf-2 відкине кадр.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як MAC Mobility Extended Community (`0x0600`) запобігає петлям застарілих MAC під час VM vMotion?',
          a: 'B1-B2: Щоразу при переїзді VM на новий Leaf він збільшує номер послідовності, щоб старий Leaf відкликав застарілий маршрут. Деталі Senior: Якщо Leaf-2 локально вивчає MAC, відомий від Leaf-1 з `Seq=N`, він оголошує Type 2 із `Seq=N+1`. Leaf-1 бачить вище число, видаляє локальний/віддалений вказівник і відкликає старий NLRI, а біт `Sticky (S=1)` захищає статичні MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо інженер додасть `set extcommunity rt 65100:50001` (без `additive`) у вихідний EVPN route-map?',
          a: 'B1-B2: Команда зітре всі наявні Extended Communities—включно з `ENCAP:8`, `Router MAC` та `MAC Mobility`—і зламає пересилання VXLAN. Деталі Senior: У route-map BGP `set extcommunity` без `additive` повністю замінює Path Attribute 16. Хоча RT збіжиться, сусід отримає маршрут без `ENCAP:8` і `Router MAC`, що блокує програмування NVE та міграцію MAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит Extended Communities EVPN і лічильників міграції VM',
        objectives: [
          'Перевірити наявність RT, ENCAP:8 і Router MAC на робочих маршрутах Type 2 і Type 5',
          'Спостерігати зростання номера послідовності MAC Mobility під час імітації міграції VM'
        ],
        steps: [
          'Перегляньте маршрут Type 2 MAC/IP хоста у VRF `TENANT-PROD` і підтвердьте присутність обох RT (L2VNI і L3VNI), `ENCAP:8` та `Router MAC`.',
          'Перемістіть тестовий MAC хоста з Leaf-1 на Leaf-2 і перевірте появу `Seq: 1` (та `Seq: 2` при поверненні) у `show bgp l2vpn evpn route-type 2` і `show l2route evpn mac all`.',
          'Переконайтеся, що Leaf-1 відкликає свій застарілий маршрут Type 2 після отримання вищого `Seq` від Leaf-2.'
        ]
      }
    },
    {
      title: 'EVPN Extended Communities: RT, Encapsulation (0x030c=8), Router MAC, Mobility i ESI Label',
      designBrief:
        'Rozszyfruj obowiązkowe BGP Extended Communities sterujące enkapsulacją VXLAN, przepisywaniem wewnętrznego MAC w Symmetric IRB, sekwencją migracji VM oraz etykietami split-horizon ESI.',
      overview:
        'W BGP EVPN **Path Attribute 16 (Extended Communities)** przenosi znacznie więcej niż tylko Route Targets — dostarcza metadane data plane niezbędne do enkapsulacji pakietów i rozwiązywania zdarzeń w topologii. Według **RFC 4360, RFC 7432, RFC 8365 i RFC 9012**, NX-OS dołącza **Route Target (`0x0002` / `0x0202`)**, **BGP Encapsulation (`0x030c` = `8` dla VXLAN)**, **Router’s MAC (`0x0603`)** dla routingu Symmetric IRB, **MAC Mobility (`0x0600`)** z flagą sticky i numerem sekwencyjnym dla vMotion oraz **ESI Label (`0x0601`)** dla split-horizon. Usunięcie Extended Communities na dowolnym przeskoku natychmiast przerywa ruch VXLAN.',
      keyConcepts: [
        {
          term: 'BGP Encapsulation Extended Community (`0x030c`, wartość `8`)',
          detail: 'Informuje odbierający VTEP, jak enkapsulować pakiety w stronę BGP Next-Hop. Typ `0x03`, podtyp `0x0c` z wartością `8` oznacza **VXLAN** (RFC 8365). Usunięcie tej społeczności uniemożliwia NX-OS zaprogramowanie sąsiedztwa VXLAN NVE.'
        },
        {
          term: 'Router’s MAC Extended Community (`0x0603`)',
          detail: 'Niezbędna dla **Symmetric IRB (Type 2 `/32` oraz prefiksy Type 5)**. Przenosi 48-bitowy Router MAC (`RMAC`) wyjściowego VTEP. Gdy wejściowy Leaf routuje pakiet do L3VNI tenanta, ustawia **wewnętrzny DMAC** na RMAC zdalnego Leafu, aby ten przyjął pakiet do swojego VRF.'
        },
        {
          term: 'MAC Mobility (`0x0600`) i ESI Label (`0x0601`)',
          detail: 'Gdy VM przenosi się z Leaf-1 na Leaf-2, Leaf-2 inkrementuje 32-bitowy **numer sekwencyjny MAC Mobility** (`Seq 1`, `Seq 2`...) lub ustawia bit `S=1` dla MAC statycznych/sticky. Dla multihoming Type 1/4 **ESI Label (`0x0601`)** dystrybuuje etykietę split-horizon i flagę Single-Active.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zależność Symmetric IRB od przepisania wewnętrznego MAC',
          detail: 'W Symmetric IRB pakiet VXLAN L3 ma zewnętrzne IP = loopback zdalnego VTEP, VNI = L3VNI oraz **wewnętrzny DMAC = Router MAC zdalnego VTEP** (z `0x0603`). Jeśli route-map usunie `0x0603` lub eBGP zmieni Next-Hop bez zachowania RMAC, wyjściowy VTEP odrzuci ramkę.'
        },
        {
          title: 'Tłumienie migracji MAC i detekcja duplikatów',
          detail: 'Jeśli dwa Leafy naprzemiennie przejmują ten sam MAC (pętla L2 lub teaming NIC bez LACP), liczniki sekwencji rosną (`0 -> 1 -> 2 -> ...`). NX-OS uruchamia **Duplicate MAC Detection** (domyślnie 5 przeskoków w 180 s) i zamraża MAC lokalnie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie umieszczaj `set extcommunity ...` w route-mapie **bez** słowa kluczowego `additive` na sąsiedzie EVPN — nadpisze to `ENCAP:8`, `Router MAC` i `MAC Mobility`, powodując ciche blackholing ruchu L2/L3.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed wdrożeniem route-mapy modyfikującej społeczności sprawdź pełne zachowanie Extended Communities na testowym prefiksie (`show bgp l2vpn evpn <ip> detail`) i zachowaj `checkpoint pre-extcomm` dla szybkiego `rollback running-config checkpoint pre-extcomm`.'
        }
      ],
      cliTitles: [
        'Inspekcja EVPN Extended Communities (RT, ENCAP:8, Router MAC, Mobility) (Simulated evidence)',
        'Weryfikacja Duplicate MAC Detection oraz sprzętowej tabeli Router MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.20.10` pokazuje `ENCAP:8`, `Router MAC:<mac>` oraz `RT:<asn>:<vni>` w `Extcommunity`, a `show l2route evpn mac-ip all detail` wykazuje spójne numery `Seq` bez flagi `Duplicate`.',
      comparisonTable: {
        title: 'Kluczowe BGP EVPN Extended Communities (Typ/Podtyp i działanie w Data Plane)',
        headers: ['Extended Community', 'Typ / Podtyp', 'Źródło RFC', 'Wpływ na płaszczyznę przekazywania'],
        rows: [
          ['Route Target (RT)', '0x0002 / 0x0202', 'RFC 4360', 'Dopasowuje politykę importu L2VNI lub VRF'],
          ['Encapsulation Type', '0x030c (wartość 8)', 'RFC 9012 / 8365', 'Wybiera enkapsulację VXLAN do BGP Next-Hop'],
          ['Router’s MAC (RMAC)', '0x0603', 'RFC 9135 / 8365', 'Dostarcza wewnętrzny DMAC dla routingu L3VNI Symmetric IRB'],
          ['MAC Mobility', '0x0600 (flagi + Seq)', 'RFC 7432', 'Rozwiązuje migracje VM i zamraża pętle zduplikowanych MAC'],
          ['ESI Label', '0x0601', 'RFC 7432', 'Obsługuje split-horizon i tryb Single-Active w multihoming']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch L2 w obrębie podsieci działa przez VXLAN, ale routing między podsieciami przez L3VNI jest odrzucany na wyjściowym VTEP',
          causes: [
            'Brak społeczności `Router MAC` (`0x0603`) na trasach Type 2/Type 5 z powodu braku `send-community extended` lub `set extcommunity` bez `additive`.',
            'Route Reflector lub eBGP Spine nadpisał `next-hop-self` bez odpowiadającego Router MAC.'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn <remote-prefix>` i potwierdź obecność `ENCAP:8` oraz `Router MAC:<egress-rmac>`.',
            'Włącz `send-community extended`, `next-hop-unchanged` (dla eBGP) i zastąp nadpisujące `set extcommunity` wariantem z `additive`.'
          ]
        },
        {
          symptom: 'MAC hosta staje się nieosiągalny lub utyka na starym Leafie z komunikatami `Duplicate` w syslogu',
          causes: [
            'Dwa serwery mają identyczny MAC (lub pętla L2 / teaming NIC bez LACP skacze między portami), podbijając licznik MAC Mobility ponad próg.',
            'NX-OS zamroził MAC lokalnie w celu ochrony płaszczyzny sterowania BGP.'
          ],
          resolution: [
            'Sprawdź `show l2route evpn mac all` i `show system internal l2fm l2dbg` pod kątem szybko rosnących `Seq` i flag duplicate.',
            'Usuń pętlę L2 lub błąd teamingu NIC, a następnie wyczyść zamrożony MAC przez `clear mac address-table dynamic`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Która BGP Extended Community informuje Nexus VTEP, że ma użyć enkapsulacji VXLAN zamiast MPLS?',
          a: 'B1-B2: BGP Encapsulation Extended Community o wartości `8` (`ENCAP:8`) wskazuje VXLAN. Szczegóły Senior: Zdefiniowana w RFC 9012 i RFC 8365 podtypowa społeczność `0x030c` koduje typ tunelu, gdzie wartość `8` oznacza VXLAN. Jeśli `ENCAP:8` zostanie usunięta przez politykę BGP, NX-OS nie zbuduje tunelu NVE dla danej trasy EVPN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Symmetric IRB wymaga Extended Community `Router MAC` (`0x0603`) na trasach Type 2 i Type 5?',
          a: 'B1-B2: Wejściowy Leaf potrzebuje Router MAC wyjściowego Leafu, aby zbudować wewnętrzny nagłówek Ethernet dla routowanego pakietu VXLAN. Szczegóły Senior: Gdy Leaf-1 routuje pakiet przez L3VNI do Leaf-2, nagłówek VXLAN przenosi L3VNI, a wewnętrzny DMAC musi wskazywać RMAC systemu/NVE Leaf-2 (`0x0603`), inaczej sprzętowy parser L2 na Leaf-2 odrzuci ramkę.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak MAC Mobility Extended Community (`0x0600`) zapobiega pętlom nieaktualnych MAC podczas VM vMotion?',
          a: 'B1-B2: Po każdym przeniesieniu VM na nowy Leaf zwiększa on numer sekwencyjny, aby stary Leaf wycofał poprzednią trasę. Szczegóły Senior: Gdy Leaf-2 lokalnie nauczy się MAC znanego dotąd zdalnie z Leaf-1 przy `Seq=N`, ogłasza Type 2 z `Seq=N+1`. Leaf-1 widzi wyższy numer, usuwa stary wskaźnik i wycofuje swój starszy NLRI, a flaga `Sticky (S=1)` chroni statyczne MAC przed nadpisaniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli inżynier wpisze `set extcommunity rt 65100:50001` (bez `additive`) w wychodzącej route-mapie EVPN?',
          a: 'B1-B2: Polecenie wymaże wszystkie dotychczasowe Extended Communities — w tym `ENCAP:8`, `Router MAC` i `MAC Mobility` — psując przekazywanie VXLAN. Szczegóły Senior: W route-mapach BGP `set extcommunity` bez `additive` zastępuje cały Path Attribute 16. Mimo zgodnego RT sąsiad otrzyma trasę pozbawioną `ENCAP:8` i `Router MAC`, co blokuje programowanie NVE i obsługę migracji MAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt EVPN Extended Communities oraz liczników sekwencyjnych migracji VM',
        objectives: [
          'Zweryfikować obecność RT, ENCAP:8 i Router MAC na aktywnych trasach Type 2 oraz Type 5',
          'Zaobserwować wzrost numeru sekwencyjnego MAC Mobility podczas symulowanej migracji VM'
        ],
        steps: [
          'Sprawdź trasę Type 2 MAC/IP hosta w VRF `TENANT-PROD` i potwierdź obecność obu RT (L2VNI i L3VNI), `ENCAP:8` oraz `Router MAC`.',
          'Przenieś testowy MAC hosta z Leaf-1 na Leaf-2 i zweryfikuj `Seq: 1` (oraz `Seq: 2` po powrocie) w `show bgp l2vpn evpn route-type 2` i `show l2route evpn mac all`.',
          'Potwierdź, że Leaf-1 wycofuje swoją nieaktualną trasę Type 2 po otrzymaniu wyższego `Seq` z Leaf-2.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. evpn5d2b-cp-import-export-policy
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-import-export-policy',
    {
      title: 'Механіка імпорту та експорту EVPN: контекст Per-VNI L2 проти політики Per-VRF L3',
      designBrief:
        'Простежте, як NX-OS розділяє правила імпорту/експорту Layer 2 VNI (`evpn -> vni <id> l2`) і Layer 3 VRF (`vrf context`), і як безпечно виконувати route leaking через RT без витоку між орендарями.',
      overview:
        'На Leaf Cisco NX-OS EVPN процес BGP підтримує одну глобальну таблицю `l2vpn evpn` поруч із локальними таблицями кожного L2VNI та VRF. **Два окремі блоки політик** керують рухом маршрутів між BGP і таблицями пересилання: глобальна ієрархія `evpn` (`evpn -> vni <l2vni> l2`) керує імпортом/експортом **Type 2 MAC-only, Type 2 MAC/IP (L2-частина) і Type 3 IMET**, тоді як `vrf context <name> -> address-family ipv4/ipv6 unicast` керує **хостовими маршрутами Type 2 `/32` (з L3VNI RT) і префіксами Type 5**. Такий поділ пояснює, чому MAC хоста може бути в `show mac address-table`, коли його маршрут `/32` відсутній у `show ip route vrf <name>`—або навпаки.',
      keyConcepts: [
        {
          term: 'Політика L2VNI (`evpn -> vni <id> l2`)',
          detail: 'Кожен Layer 2 VNI на Leaf потребує блоку `evpn` з `rd` і `route-target import/export`. Ця політика визначає, які тунелі Type 3 IMET додаються до списку ingress replication NVE та які MAC Type 2 потрапляють до `l2route` і таблиці MAC.'
        },
        {
          term: 'Політика L3VNI (`vrf context <name>`)',
          detail: 'Кожен VRF орендаря привʼязується до одного L3VNI (`vni <l3vni>`). Усередині `address-family ipv4 unicast` (і `ipv6 unicast`) директива `route-target both <val> evpn` додає L3VNI RT до експортованих Type 2 `/32` і Type 5 та імпортує віддалені маршрути в таблицю BGP цього VRF.'
        },
        {
          term: 'Подвійний RT на маршрутах Type 2 MAC/IP',
          detail: 'Коли запис ARP зʼявляється на Anycast Gateway SVI у `vrf TENANT-A` з `L2VNI 10010` і `L3VNI 50001`, NX-OS експортує **обидва** `RT:65100:10010` (L2VNI) і `RT:65100:50001` (L3VNI) на тому самому Type 2 NLRI! Віддалений Leaf **без** VLAN 10 все одно імпортує `/32` через `RT:65100:50001`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Тиха асиметрія збоїв L2 і L3 імпорту',
          detail: 'Нехай Leaf-1 має VLAN 10 (`L2VNI 10010`), а Leaf-2 — VLAN 20 (`L2VNI 10020`) в одному `VRF TENANT-A` (`L3VNI 50001`). Leaf-2 ігнорує RT L2VNI `10010`, але **імпортує** `/32` IP хоста у `VRF TENANT-A` через `RT:65100:50001`—забезпечуючи чистий Symmetric IRB без розтягування всіх VLAN на всі Leaf.'
        },
        {
          title: 'Фільтрація маршрутів при імпорті у VRF (`import map`)',
          detail: 'При витоку маршрутів між VRF орендаря та VRF спільних сервісів завжди поєднуйте `route-target import <shared-rt> evpn` із явним `import map <prefix-filter>` під `vrf context`, щоб межу перетинали лише дозволені префікси чи VIP, а не вся таблиця іншого орендаря.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не призначайте однакові `route-target` різним орендарям (L2VNI або L3VRF) і не використовуйте один числовий ID одночасно як L2VNI і L3VNI—перетин RT призводить до тихого витоку MAC/IP між VRF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `route-target` або `import map` у `vrf context` чи `evpn -> vni` збережіть `checkpoint pre-rt-policy`, зафіксуйте лічильники `show bgp vrf <vrf> ipv4 unicast` і тримайте `rollback running-config checkpoint pre-rt-policy` напоготові.'
        }
      ],
      cliTitles: [
        'Подвійна політика NX-OS: Per-VRF L3VNI та Per-VNI L2VNI (Simulated evidence)',
        'Перевірка імпортованих маршрутів EVPN у L2RIB проти VRF BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Leaf-2 без L2VNI `10010` показує `10.10.10.5/32`, імпортований у `show bgp vrf TENANT-A ipv4 unicast` і `show ip route vrf TENANT-A` через `RT:65100:50001`, тоді як `l2route` ігнорує L2 MAC-запис для відсутнього локально VLAN 10.',
      comparisonTable: {
        title: 'Блоки політик NX-OS EVPN: `evpn -> vni <id> l2` проти `vrf context`',
        headers: ['Параметр політики', 'Контекст L2VNI (`evpn -> vni <id> l2`)', 'Контекст L3VNI (`vrf context <name>`)'],
        rows: [
          ['Керовані типи маршрутів', 'Type 2 (MAC і L2-частина MAC/IP), Type 3 (IMET)', 'Type 2 (хост `/32` IP), Type 5 (IP Prefix)'],
          ['Цільова таблиця', 'L2RIB (`l2route`) -> VLAN MAC / NVE IMET', 'Таблиця BGP VRF -> VRF RIB / FIB'],
          ['Обовʼязкове ключове слово', 'Немає (`route-target import/export auto`)', '`evpn` (`route-target both auto evpn`)'],
          ['Де має бути налаштовано', 'Лише на Leaf, де існує цей L2 VLAN', 'На всіх Leaf, що обслуговують цей VRF'],
          ['Симптом пропуску', 'Не працює BUM / не вивчаються віддалені MAC', 'Локальний L2 працює, міжпідмережевий L3 — ні']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хостові маршрути `/32` Symmetric IRB видно в `show bgp l2vpn evpn` із двома RT, але їх немає в `show ip route vrf <tenant>`',
          causes: [
            'У `vrf context <tenant> -> address-family ipv4 unicast` пропущено `route-target both auto evpn` (задано лише `route-target both auto`).',
            'L3VNI VRF (`vni 50001`) або `interface vlan 500` (`ip forward`) не активний на приймаючому Leaf.'
          ],
          resolution: [
            'Додайте `route-target both auto evpn` (або явні спільні EVPN RT) у `vrf context <tenant>` -> `address-family ipv4 unicast`.',
            'Переконайтеся, що `vni <l3vni>` привʼязано як у `vrf context`, так і в `interface nve1` через `associate-vrf`.'
          ]
        },
        {
          symptom: 'MAC хоста з Leaf-1 видно в `show bgp l2vpn evpn` на Leaf-2, але Leaf-2 не додає його в `show mac address-table`',
          causes: [
            'VLAN/L2VNI створено на Leaf-2, проте у `evpn -> vni <l2vni> l2` бракує `route-target import` (або всього блоку `evpn`).',
            'Розбіжність RT між експортом Leaf-1 та імпортом Leaf-2.'
          ],
          resolution: [
            'Перевірте `show running-config section evpn` на Leaf-2 і додайте `vni <l2vni> l2` із `rd auto` та `route-target import/export`.',
            'Переконайтеся за `show bgp l2vpn evpn vni-id <l2vni>`, що RT Extended Communities збігаються.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому NX-OS вимагає `evpn -> vni <id> l2` додатково до `vn-segment <id>` під VLAN?',
          a: 'B1-B2: `vn-segment` привʼязує VLAN до ідентифікатора VXLAN у data plane, а `evpn -> vni <id> l2` створює RD та Route Targets у control plane. Деталі Senior: Без секції `evpn` VNI у NX-OS немає RD і політики RT для цього L2VNI, тому маршрути Type 2 MAC і Type 3 IMET ані експортуються в BGP, ані імпортуються від сусідів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як один маршрут Type 2 MAC/IP одночасно обслуговує L2-бриджинг і L3-маршрутизацію у фабриці?',
          a: 'B1-B2: NX-OS прикріплює до маршруту Type 2 два Route Targets і дві мітки VNI—одну пару для L2, другу для L3. Деталі Senior: При появі ARP на SVI BGP експортує Type 2 із `[L2VNI, L3VNI]` та `RT:<asn>:<L2VNI>` + `RT:<asn>:<L3VNI>`. Leaf із VLAN 10 імпортує через L2VNI RT, а Leaf лише з іншими VLAN цього ж VRF імпортує `/32` IP хоста через L3VNI RT.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що станеться на Leaf, якщо налаштувати `route-target both auto` у VRF без суфікса `evpn`?',
          a: 'B1-B2: VRF проігнорує EVPN-маршрути, оскільки `route-target both auto` без `evpn` діє лише для VPNv4/VPNv6, а не L2VPN EVPN. Деталі Senior: У `vrf context` NX-OS відокремлює класичні MPLS VPN RT від EVPN RT. Пропуск `route-target both auto evpn` залишає Type 2 `/32` і префікси Type 5 неімпортованими в `show bgp l2vpn evpn` при порожньому `show ip route vrf`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно надати спільний доступ до підмережі firewall або DNS між двома VRF орендарів через EVPN RT без повного витоку всіх маршрутів?',
          a: 'B1-B2: Використовуйте явні Route Targets разом із вхідним `import map` на кожному VRF, щоб імпортувалися лише дозволені префікси. Деталі Senior: Задайте окремі RT для VRF спільних сервісів і привʼяжіть `import map` у `vrf context <tenant> -> address-family ipv4 unicast` із точним prefix-list (ніколи не залишайте голий `route-target import`), зберігаючи ізоляцію решти підмереж орендаря.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження подвійного імпорту RT на межах L2VNI і L3VNI',
        objectives: [
          'Побачити один маршрут Type 2 MAC/IP із двома Route Targets (L2VNI та L3VNI)',
          'Перевірити вибірковий імпорт на Leaf, де є VRF орендаря без вихідного VLAN'
        ],
        steps: [
          'Налаштуйте на Leaf-1 VLAN 10 (`L2VNI 10010`) і VRF `TENANT-A` (`L3VNI 50001`), а на Leaf-2 — VLAN 20 (`L2VNI 10020`) і VRF `TENANT-A` (`L3VNI 50001`) без VLAN 10.',
          'Ініціюйте ARP для хоста `10.10.10.5` на Leaf-1 і перевірте на Leaf-2 присутність і `RT:65100:10010`, і `RT:65100:50001` на експортованому Type 2.',
          'Підтвердьте, що `10.10.10.5/32` зʼявився в `show ip route vrf TENANT-A` на Leaf-2, тоді як `0050.5689.1101` відсутній у `show mac address-table` на Leaf-2.'
        ]
      }
    },
    {
      title: 'Mechanika importu i eksportu EVPN: kontekst Per-VNI L2 vs polityka Per-VRF L3',
      designBrief:
        'Prześledź, jak NX-OS rozdziela reguły importu/eksportu Layer 2 VNI (`evpn -> vni <id> l2`) od Layer 3 VRF (`vrf context`) oraz jak bezpiecznie realizować route leaking przez RT bez wycieku między tenantami.',
      overview:
        'Na przełączniku Leaf Cisco NX-OS EVPN proces BGP utrzymuje jedną globalną tablicę `l2vpn evpn` obok lokalnych tablic per L2VNI i per VRF. **Dwa odrębne bloki polityk** sterują przepływem tras między BGP a tablicami przekazywania: globalna hierarchia `evpn` (`evpn -> vni <l2vni> l2`) reguluje import/eksport **Type 2 MAC-only, Type 2 MAC/IP (część L2) i Type 3 IMET**, natomiast `vrf context <name> -> address-family ipv4/ipv6 unicast` reguluje **trasy hostów Type 2 `/32` (z L3VNI RT) oraz prefiksy Type 5**. Ten podział tłumaczy, dlaczego MAC hosta może być widoczny w `show mac address-table`, gdy jego trasa `/32` nie istnieje w `show ip route vrf <name>` — i odwrotnie.',
      keyConcepts: [
        {
          term: 'Polityka L2VNI (`evpn -> vni <id> l2`)',
          detail: 'Każdy Layer 2 VNI na Leafie wymaga bloku `evpn` definiującego `rd` oraz `route-target import/export`. Ta polityka decyduje, które tunele Type 3 IMET trafiają na listę ingress replication NVE oraz które MAC Type 2 wchodzą do `l2route` i tabeli MAC.'
        },
        {
          term: 'Polityka L3VNI (`vrf context <name>`)',
          detail: 'Każdy VRF tenanta mapuje się na jeden L3VNI (`vni <l3vni>`). Wewnątrz `address-family ipv4 unicast` (i `ipv6 unicast`) polecenie `route-target both <val> evpn` dopina L3VNI RT do eksportowanych tras Type 2 `/32` i Type 5 oraz importuje zdalne trasy do tabeli BGP danego VRF.'
        },
        {
          term: 'Podwójne RT na trasach Type 2 MAC/IP',
          detail: 'Gdy wpis ARP pojawi się na bramie Anycast Gateway SVI w `vrf TENANT-A` z `L2VNI 10010` i `L3VNI 50001`, NX-OS eksportuje **oba** `RT:65100:10010` (L2VNI) i `RT:65100:50001` (L3VNI) na tym samym Type 2 NLRI! Zdalny Leaf **bez** VLAN 10 nadal importuje `/32` przez `RT:65100:50001`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Cicha asymetria awarii importu L2 vs L3',
          detail: 'Załóżmy, że Leaf-1 ma VLAN 10 (`L2VNI 10010`), a Leaf-2 ma VLAN 20 (`L2VNI 10020`), oba w `VRF TENANT-A` (`L3VNI 50001`). Leaf-2 ignoruje RT L2VNI `10010`, lecz **importuje** `/32` IP hosta do `VRF TENANT-A` przez `RT:65100:50001` — umożliwiając czysty Symmetric IRB bez rozciągania wszystkich VLAN-ów wszędzie.'
        },
        {
          title: 'Filtrowanie tras przy imporcie do VRF (`import map`)',
          detail: 'Przy wycieku tras między VRF tenanta a VRF usług współdzielonych zawsze łącz `route-target import <shared-rt> evpn` z jawnym `import map <prefix-filter>` pod `vrf context`, aby granicę VRF przekraczały wyłącznie zatwierdzone prefiksy lub VIP-y, nigdy cała tabela tenanta.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przydzielaj nakładających się `route-target` dwóm różnym tenantom (L2VNI lub L3VRF) ani nie używaj tego samego ID jako L2VNI i L3VNI — kolizja RT powoduje cichy wyciek MAC/IP do niewłaściwego VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją `route-target` lub `import map` pod `vrf context` lub `evpn -> vni` utwórz `checkpoint pre-rt-policy`, zapisz liczbę tras w `show bgp vrf <vrf> ipv4 unicast` i miej pod ręką `rollback running-config checkpoint pre-rt-policy`.'
        }
      ],
      cliTitles: [
        'Podwójna polityka NX-OS: Per-VRF L3VNI oraz Per-VNI L2VNI (Simulated evidence)',
        'Weryfikacja zaimportowanych tras EVPN w L2RIB vs tabela BGP VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Leaf-2 nieposiadający L2VNI `10010` wyświetla `10.10.10.5/32` zaimportowane do `show bgp vrf TENANT-A ipv4 unicast` oraz `show ip route vrf TENANT-A` przez `RT:65100:50001`, podczas gdy `l2route` pomija wpis MAC L2 dla nieobecnego lokalnie VLAN 10.',
      comparisonTable: {
        title: 'Bloki polityk NX-OS EVPN: `evpn -> vni <id> l2` vs `vrf context`',
        headers: ['Parametr polityki', 'Kontekst L2VNI (`evpn -> vni <id> l2`)', 'Kontekst L3VNI (`vrf context <name>`)'],
        rows: [
          ['Obsługiwane typy tras', 'Type 2 (MAC i część L2 MAC/IP), Type 3 (IMET)', 'Type 2 (host `/32` IP), Type 5 (IP Prefix)'],
          ['Docelowa tabela', 'L2RIB (`l2route`) -> VLAN MAC / NVE IMET', 'Tabela BGP VRF -> VRF RIB / FIB'],
          ['Wymagane słowo kluczowe', 'Brak (`route-target import/export auto`)', '`evpn` (`route-target both auto evpn`)'],
          ['Wymóg obecności na Leafie', 'Tylko tam, gdzie istnieje dany VLAN L2', 'Na wszystkich Leafach obsługujących ten VRF'],
          ['Objaw braku konfiguracji', 'Brak BUM / zdalne MAC nie pojawiają się w tabeli', 'Lokalne L2 działa, routing między podsieciami zawodzi']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasy hostów `/32` Symmetric IRB są widoczne w `show bgp l2vpn evpn` z dwoma RT, lecz brak ich w `show ip route vrf <tenant>`',
          causes: [
            'Pod `vrf context <tenant> -> address-family ipv4 unicast` pominięto `route-target both auto evpn` (skonfigurowano tylko `route-target both auto`).',
            'L3VNI danego VRF (`vni 50001`) lub `interface vlan 500` (`ip forward`) nie jest aktywny na odbierającym Leafie.'
          ],
          resolution: [
            'Dodaj `route-target both auto evpn` (lub jawne pasujące EVPN RT) w `vrf context <tenant>` -> `address-family ipv4 unicast`.',
            'Potwierdź powiązanie `vni <l3vni>` zarówno w `vrf context`, jak i pod `interface nve1` z użyciem `associate-vrf`.'
          ]
        },
        {
          symptom: 'MAC hosta z Leaf-1 pojawia się w `show bgp l2vpn evpn` na Leaf-2, ale Leaf-2 nigdy nie wpisuje go do `show mac address-table`',
          causes: [
            'VLAN/L2VNI istnieje na Leaf-2, lecz sekcja `evpn -> vni <l2vni> l2` nie ma `route-target import` (lub brak całego bloku `evpn`).',
            'Niezgodność RT między eksportem Leaf-1 a importem Leaf-2.'
          ],
          resolution: [
            'Sprawdź `show running-config section evpn` na Leaf-2 i dodaj `vni <l2vni> l2` z `rd auto` oraz `route-target import/export`.',
            'Zweryfikuj przez `show bgp l2vpn evpn vni-id <l2vni>`, czy społeczności RT są identyczne.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NX-OS wymaga `evpn -> vni <id> l2` oprócz `vn-segment <id>` pod VLAN-em?',
          a: 'B1-B2: `vn-segment` mapuje VLAN na identyfikator VXLAN w płaszczyźnie danych, natomiast `evpn -> vni <id> l2` tworzy RD i Route Targets w płaszczyźnie sterowania. Szczegóły Senior: Bez bloku `evpn` VNI w NX-OS nie ma RD ani polityk importu/eksportu RT dla tego L2VNI, przez co trasy Type 2 MAC i Type 3 IMET nie są ani eksportowane do BGP, ani importowane od sąsiadów.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób pojedyncza trasa Type 2 MAC/IP obsługuje jednocześnie bridge’owanie L2 i routing L3 w całym fabricu?',
          a: 'B1-B2: NX-OS dołącza do trasy Type 2 dwa Route Targets i dwie etykiety VNI — jedną parę dla L2 i drugą dla L3. Szczegóły Senior: Gdy SVI utworzy wpis ARP, BGP eksportuje Type 2 z `[L2VNI, L3VNI]` oraz `RT:<asn>:<L2VNI>` i `RT:<asn>:<L3VNI>`. Leafy z rozciągniętym VLAN 10 importują po L2VNI RT, a Leafy mające tylko inne VLAN-y tego VRF importują `/32` IP hosta po L3VNI RT.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie na Leafie, jeśli skonfigurujesz `route-target both auto` w VRF bez dopisku `evpn`?',
          a: 'B1-B2: VRF zignoruje trasy EVPN, ponieważ `route-target both auto` bez `evpn` dotyczy tylko VPNv4/VPNv6, a nie L2VPN EVPN. Szczegóły Senior: Pod `vrf context` NX-OS rozdziela klasyczne RT MPLS VPN od EVPN RT. Pominięcie `route-target both auto evpn` sprawia, że trasy Type 2 `/32` i prefiksy Type 5 leżą niezaimportowane w `show bgp l2vpn evpn`, a `show ip route vrf` pozostaje puste.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie udostępnić wspólny firewall lub podsieć DNS dwóm VRF tenantów za pomocą EVPN RT bez wycieku wszystkich tras?',
          a: 'B1-B2: Użyj jawnych Route Targets połączonych z przychodzącą `import map` na każdym VRF, aby importować tylko dozwolone prefiksy. Szczegóły Senior: Zdefiniuj dedykowane RT dla VRF usług współdzielonych i podepnij `import map` pod `vrf context <tenant> -> address-family ipv4 unicast` dopasowującą wyłącznie dokładną prefix-listę usług współdzielonych (nigdy samego `route-target import`), utrzymując izolację pozostałych podsieci tenanta.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Śledzenie podwójnego importu RT na granicach L2VNI i L3VNI',
        objectives: [
          'Zaobserwować jedną trasę Type 2 MAC/IP niosącą oba Route Targets (L2VNI i L3VNI)',
          'Zweryfikować selektywny import na Leafie obsługującym VRF tenanta bez źródłowego VLAN-u'
        ],
        steps: [
          'Skonfiguruj na Leaf-1 VLAN 10 (`L2VNI 10010`) i VRF `TENANT-A` (`L3VNI 50001`), a na Leaf-2 VLAN 20 (`L2VNI 10020`) i VRF `TENANT-A` (`L3VNI 50001`), pomijając VLAN 10 na Leaf-2.',
          'Wywołaj ARP dla hosta `10.10.10.5` na Leaf-1 i sprawdź na Leaf-2, czy eksportowana trasa Type 2 przenosi zarówno `RT:65100:10010`, jak i `RT:65100:50001`.',
          'Potwierdź, że `10.10.10.5/32` pojawia się w `show ip route vrf TENANT-A` na Leaf-2, podczas gdy `0050.5689.1101` nie występuje w `show mac address-table` na Leaf-2.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. evpn5d2b-cp-ibgp-spine-rr
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-ibgp-spine-rr',
    {
      title: 'Spine Route Reflectors у iBGP EVPN: retain route-target all і send-community extended',
      designBrief:
        'Зʼясуйте, чому Spine-комутатори у ролі чистих iBGP EVPN Route Reflectors типово відкидають усі EVPN-маршрути без retain route-target all, і перевірте атрибути відбиття RR.',
      overview:
        'У фабриці Spine-Leaf на iBGP EVPN **комутатори Spine працюють виключно як безстанові IP-маршрутизатори underlay і BGP Route Reflectors (RR)**—вони **не** термінують тунелі VXLAN (`no interface nve1`) і **не** містять жодного VRF чи L2VNI орендаря. Оскільки механізм **Automatic Route Filtering (RFC 4684 / RFC 4364)** у BGP відкидає будь-яке оновлення VPN/EVPN, чий Route Target не збігається хоча б з одним локальним VRF або L2VNI імпорту, непідготовлений Spine RR тихо відхиляє **100% вхідних EVPN-маршрутів**! Директива `retain route-target all` під `address-family l2vpn evpn` вимикає цей фільтр на Spine, а `route-reflector-client` і `send-community extended` зберігають усі RT, Router MAC та ENCAP:8 при відбитті.',
      keyConcepts: [
        {
          term: 'Типова фільтрація RT на BGP-вузлах без локальних VRF',
          detail: 'Маршрутизатор BGP зберігає отримані EVPN/VPN-маршрути лише тоді, коли локальний VRF чи L2VNI явно імпортує відповідний RT—або якщо увімкнено `retain route-target all` (чи RT-Constraint AFI 1 / SAFI 132). Оскільки Spine не має VNI орендарів, `retain route-target all` обовʼязкова.'
        },
        {
          term: 'Spine RR: `route-reflector-client` і `send-community extended`',
          detail: 'У секції `router bgp <asn> -> neighbor <leaf> -> address-family l2vpn evpn` Spine налаштовує `route-reflector-client` і `send-community extended` (або `both`). Хоча iBGP зберігає Next-Hop, NX-OS вимагає явного `send-community extended` для передачі Extended Communities.'
        },
        {
          term: 'Чиста роль control plane для iBGP Spine',
          detail: 'В iBGP EVPN Spine RR ніколи не змінюють `NEXT_HOP`, `Router MAC` чи `ENCAP:8`. Вони лише додають `ORIGINATOR_ID` і власний `CLUSTER_ID` у `CLUSTER_LIST`, відбиваючи NLRI від Leaf-1 до Leaf-2..N для прямого VXLAN-трафіку Leaf-до-Leaf через ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Масштабування Spine RR через Peer-Template',
          detail: 'Продуктивні Spine використовують `template peer EVPN-LEAF-CLIENTS` із `remote-as <asn>`, `update-source loopback0` та `address-family l2vpn evpn` (`send-community extended`, `route-reflector-client`). Підключення нового Leaf вимагає одного рядка `inherit peer EVPN-LEAF-CLIENTS`, виключаючи ручні помилки.'
        },
        {
          title: 'Чому на Spine не можна вмикати `interface nve1` або `next-hop-self`',
          detail: 'Ніколи не вмикайте `next-hop-self` на Spine RR для `l2vpn evpn`. Перезапис Next-Hop на Loopback Spine змушує VTEP інкапсулювати VXLAN у бік Spine, який не має стану NVE/VNI (blackhole) або руйнує масштабованість.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Пропуск `retain route-target all` на Spine RR не видає жодної помилки в syslog, тоді як `show bgp l2vpn evpn summary` показує `Established` із `PfxRcd = 0`—уся фабрика перестає вивчати віддалені MAC і префікси.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед редагуванням шаблонів RR на робочому Spine переконайтеся у наявності другого Spine RR для неперервності EVPN на Leaf, зніміть `checkpoint pre-rr-edit` і перевірте відновлення кількості префіксів перед зміною Spine-2.'
        },
          'Відкат (rollback): відновіть попередній шаблон BGP L2VPN EVPN Route-Reflector через rollback-patch NX-OS без скидання непов’язаних сесій андерлею.'
        ],
      cliTitles: [
        'Конфігурація Spine iBGP EVPN Route Reflector із Peer Template (Simulated evidence)',
        'Перевірка утримання маршрутів на Spine RR, відбиття та атрибутів клієнта (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` на Spine RR показує ненульові лічильники `PfxRcd` для кожного підключеного клієнта Leaf, а `show bgp l2vpn evpn` містить усі фабричні NLRI Type 2/3/5 із незмінними Next-Hop VTEP та Extended Communities.',
      comparisonTable: {
        title: 'Обовʼязкові та заборонені параметри на Spine RR в iBGP EVPN',
        headers: ['Параметр конфігурації', 'Статус на Spine RR', 'Причина / вплив на поведінку'],
        rows: [
          ['`retain route-target all` (AF l2vpn evpn)', 'Обовʼязково', 'Не дає Spine без локальних VRF відкидати всі EVPN-оновлення'],
          ['`send-community extended` (per-neighbor AF)', 'Обовʼязково', 'Зберігає RT, ENCAP:8, Router MAC і MAC Mobility при відбитті'],
          ['`route-reflector-client` (per-neighbor AF)', 'Обовʼязково', 'Долає split-horizon iBGP, відбиваючи оновлення між Leaf'],
          ['`next-hop-self`', 'Заборонено', 'Помилково спрямує VXLAN-тунелі на Spine замість VTEP'],
          ['`interface nve1` / VRF орендарів', 'Не використовується', 'Мінімізує домен відмов і тримає Spine безстановим для overlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі iBGP EVPN-сесії Leaf-до-Spine у стані `Established`, але `show bgp l2vpn evpn` на Spine порожній (`PfxRcd = 0`)',
          causes: [
            'Пропущено `retain route-target all` під `router bgp <asn> -> address-family l2vpn evpn` на Spine RR.',
            'Усі Leaf забули `send-community extended`, через що вхідні оновлення приходять без Route Targets.'
          ],
          resolution: [
            'Додайте `retain route-target all` під `address-family l2vpn evpn` на кожному Spine RR і виконайте `clear bgp l2vpn evpn * soft in`.',
            'Переконайтеся, що `send-community extended` увімкнено і на Leaf, і в шаблонах Spine RR.'
          ]
        },
        {
          symptom: 'Spine RR приймає EVPN-маршрути від Leaf-1 (`PfxRcd > 0`), проте Leaf-2 нічого не отримує від Spine RR',
          causes: [
            'На Spine під `address-family l2vpn evpn` для Leaf-1 або Leaf-2 пропущено `route-reflector-client`.',
            'На вихідному сусіді/шаблоні Spine до Leaf-2 відсутній `send-community extended`.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn neighbors <leaf-ip>` на Spine, щоб `Route-Reflector Client` був активний для `L2VPN EVPN`.',
            'Застосуйте `route-reflector-client` і `send-community extended` однаково через спільний `template peer`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Spine iBGP Route Reflector відкидає всі EVPN-маршрути, якщо не налаштовано `retain route-target all`?',
          a: 'B1-B2: Оскільки на Spine немає VRF чи L2VNI орендарів, BGP вважає, що ці Route Targets йому не потрібні, й видаляє їх. Деталі Senior: За автоматичною фільтрацією маршрутів RFC 4364 вузол BGP відкидає вхідні VPN/EVPN-маршрути, якщо їхній RT не збігається з локальним імпортом. На безстановому Spine `retain route-target all` вимикає цей фільтр, щоб RR приймав і відбивав NLRI всіх орендарів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `send-community extended` потрібно вмикати І на Leaf, І на Spine RR для EVPN?',
          a: 'B1-B2: NX-OS не передає Extended Communities типово, а EVPN не працює, якщо RT або атрибути інкапсуляції втрачені на будь-якому етапі. Деталі Senior: Якщо Leaf пропустить `send-community extended`, Spine отримає маршрути без RT, ENCAP:8 і Router MAC. Якщо його пропустить Spine RR, він обріже ці спільноти при відбитті іншим Leaf—тому опція обовʼязкова з обох боків.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому на Spine Route Reflector ніколи не можна вмикати `next-hop-self` для `address-family l2vpn evpn`?',
          a: 'B1-B2: Перезапис Next-Hop на Spine змусить Leaf надсилати трафік VXLAN на Spine замість віддаленого VTEP. Деталі Senior: В EVPN BGP Next-Hop задає зовнішній IP призначення тунелю VXLAN. Чисті Spine не мають термінації VTEP NVE; `next-hop-self` скеровує трафік у неіснуючий тунель і повністю ламає пересилання.',
          difficulty: 'Senior'
        },
        {
          q: 'Як інженер може за секунди визначити на Spine RR, чи спричинено `PfxRcd = 0` пропуском `retain route-target all`, чи відсутністю `send-community extended` на Leaf?',
          a: 'B1-B2: Перевірте можливості сусіда в `show bgp l2vpn evpn neighbors <leaf>` і перегляньте вихідні маршрути Leaf (`show bgp l2vpn evpn neighbors <spine> advertised-routes`). Деталі Senior: Команда `advertised-routes` на Leaf показує, чи реально Leaf надсилає `RT`/`ENCAP:8`. Якщо Leaf оголошує повні Extended Communities, а на Spine без локальних VRF досі 0 префіксів, на Spine відсутня `retain route-target all`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика та відновлення Spine Route Reflector (retain route-target all)',
        objectives: [
          'Побачити тихе відкидання маршрутів на Spine RR без VRF за відсутності `retain route-target all`',
          'Перевірити коректні атрибути відбиття (`Originator`, `Cluster list`, збережений Next-Hop) після активації'
        ],
        steps: [
          'Налаштуйте Spine-1 як iBGP RR із `route-reflector-client` та `send-community extended`, навмисно пропустивши `retain route-target all`.',
          'Переконайтеся, що `show bgp l2vpn evpn summary` на Spine-1 показує `Established` із `0` отриманих префіксів.',
          'Додайте `retain route-target all` під `address-family l2vpn evpn`, виконайте `clear bgp l2vpn evpn * soft in` і перевірте відбиття маршрутів Leaf-1 до Leaf-2 з Loopback Leaf-1 як Next-Hop.'
        ]
      }
    },
    {
      title: 'Spine Route Reflectory w iBGP EVPN: retain route-target all oraz send-community extended',
      designBrief:
        'Wyjaśnij, dlaczego przełączniki Spine pełniące rolę czystych iBGP EVPN Route Reflectorów domyślnie odrzucają wszystkie trasy EVPN bez retain route-target all, oraz zweryfikuj atrybuty odbicia RR.',
      overview:
        'W fabricu Spine-Leaf opartym na iBGP EVPN **przełączniki Spine pełnią wyłącznie rolę bezstanowych routerów IP underlay oraz BGP Route Reflectorów (RR)** — **nie** zakańczają tuneli VXLAN (`no interface nve1`) i **nie** utrzymują żadnych VRF ani L2VNI tenantów. Ponieważ mechanizm **Automatic Route Filtering (RFC 4684 / RFC 4364)** w BGP odrzuca każdą aktualizację VPN/EVPN, której Route Target nie pasuje do co najmniej jednego lokalnego VRF lub L2VNI importu, nieskonfigurowany do końca Spine RR cicho wyrzuca **100% przychodzących tras EVPN**! Dyrektywa `retain route-target all` pod `address-family l2vpn evpn` wyłącza ten filtr, a `route-reflector-client` i `send-community extended` zachowują wszystkie RT, Router MAC oraz ENCAP:8.',
      keyConcepts: [
        {
          term: 'Domyślne filtrowanie RT na routerach BGP bez lokalnych VRF',
          detail: 'Speaker BGP zachowuje otrzymane trasy EVPN/VPN tylko wtedy, gdy lokalny VRF lub L2VNI jawnie importuje dany RT — albo gdy włączono `retain route-target all` (lub RT-Constraint AFI 1 / SAFI 132). Ponieważ Spine nie ma VNI tenantów, `retain route-target all` jest obowiązkowe.'
        },
        {
          term: 'Spine RR: `route-reflector-client` i `send-community extended`',
          detail: 'Pod `router bgp <asn> -> neighbor <leaf> -> address-family l2vpn evpn` Spine konfiguruje `route-reflector-client` oraz `send-community extended` (lub `both`). Choć iBGP zachowuje Next-Hop, NX-OS wymaga jawnego `send-community extended` do przekazywania Extended Communities.'
        },
        {
          term: 'Czysta rola control plane dla iBGP Spine',
          detail: 'W iBGP EVPN Spine RR nigdy nie modyfikują `NEXT_HOP`, `Router MAC` ani `ENCAP:8`. Dodają jedynie `ORIGINATOR_ID` oraz swój `CLUSTER_ID` do `CLUSTER_LIST`, odbijając NLRI od Leaf-1 do Leaf-2..N dla bezpośredniego ruchu VXLAN Leaf-do-Leaf po ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Skalowanie Spine RR przez Peer-Template',
          detail: 'Produkcyjne Spine używają `template peer EVPN-LEAF-CLIENTS` z `remote-as <asn>`, `update-source loopback0` i `address-family l2vpn evpn` (`send-community extended`, `route-reflector-client`). Dodanie nowego Leafu wymaga jednej linii `inherit peer EVPN-LEAF-CLIENTS`, eliminując pomyłki.'
        },
        {
          title: 'Dlaczego Spine NIE powinien mieć `interface nve1` ani `next-hop-self`',
          detail: 'Nigdy nie włączaj `next-hop-self` na Spine RR dla `l2vpn evpn`. Przepisanie Next-Hop na Loopback Spine zmusza VTEP do enkapsulacji VXLAN w stronę Spine, który nie ma stanu NVE/VNI (blackhole) i psuje skalowalność.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Pominięcie `retain route-target all` na Spine RR nie generuje żadnego błędu w syslogu, a `show bgp l2vpn evpn summary` pokazuje sesje `Established` z `PfxRcd = 0` — cały fabric przestaje uczyć się zdalnych MAC i prefiksów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją szablonów RR na produkcyjnym Spine potwierdź redundancję drugiego Spine RR dla ciągłości EVPN na Leafach, wykonaj `checkpoint pre-rr-edit` i zweryfikuj odbudowę liczby prefiksów przed zmianą na Spine-2.'
        },
          'Wycofanie (rollback): przywróć poprzedni szablon BGP L2VPN EVPN Route-Reflector za pomocą rollback-patch NX-OS bez resetowania niezwiązanych sesji podkładowych.'
        ],
      cliTitles: [
        'Konfiguracja Spine iBGP EVPN Route Reflectora z Peer Template (Simulated evidence)',
        'Weryfikacja retencji na Spine RR, odbicia oraz atrybutów klienta (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` na Spine RR pokazuje niezerowe liczniki `PfxRcd` dla każdego podłączonego klienta Leaf, a `show bgp l2vpn evpn` zawiera wszystkie fabryczne NLRI Type 2/3/5 z nienaruszonymi Next-Hopami VTEP i Extended Communities.',
      comparisonTable: {
        title: 'Obowiązkowe vs zabronione opcje na Spine RR w iBGP EVPN',
        headers: ['Opcja konfiguracji', 'Status na Spine RR', 'Powód / wpływ na działanie'],
        rows: [
          ['`retain route-target all` (AF l2vpn evpn)', 'Obowiązkowa', 'Zapobiega odrzucaniu wszystkich aktualizacji EVPN przez Spine bez VRF'],
          ['`send-community extended` (per-neighbor AF)', 'Obowiązkowa', 'Zachowuje RT, ENCAP:8, Router MAC i MAC Mobility podczas odbicia'],
          ['`route-reflector-client` (per-neighbor AF)', 'Obowiązkowa', 'Omija split-horizon iBGP, odbijając trasy między Leafami'],
          ['`next-hop-self`', 'Zabroniona', 'Błędnie kierowałaby tunele VXLAN na Spine zamiast na VTEP'],
          ['`interface nve1` / VRF tenantów', 'Nieużywane na Spine', 'Minimalizuje domenę awarii i utrzymuje bezstanowość Spine dla overlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie sesje iBGP EVPN Leaf-do-Spine są `Established`, lecz `show bgp l2vpn evpn` na Spine jest pusty (`PfxRcd = 0`)',
          causes: [
            'Brak `retain route-target all` pod `router bgp <asn> -> address-family l2vpn evpn` na Spine RR.',
            'Wszystkie Leafy pominęły `send-community extended`, więc przychodzące aktualizacje nie mają Route Targets.'
          ],
          resolution: [
            'Dodaj `retain route-target all` pod `address-family l2vpn evpn` na każdym Spine RR i uruchom `clear bgp l2vpn evpn * soft in`.',
            'Upewnij się, że `send-community extended` jest włączone zarówno na Leafach, jak i w szablonach Spine RR.'
          ]
        },
        {
          symptom: 'Spine RR odbiera trasy EVPN z Leaf-1 (`PfxRcd > 0`), ale Leaf-2 nic nie dostaje od Spine RR',
          causes: [
            'Brak `route-reflector-client` dla Leaf-1 lub Leaf-2 pod `address-family l2vpn evpn` na Spine.',
            'Pominięto `send-community extended` na wychodzącym sąsiedzie/szablonie Spine w stronę Leaf-2.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn neighbors <leaf-ip>` na Spine, czy `Route-Reflector Client` jest aktywny dla `L2VPN EVPN`.',
            'Zastosuj `route-reflector-client` oraz `send-community extended` jednolicie poprzez wspólny `template peer`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Spine iBGP Route Reflector odrzuca wszystkie trasy EVPN bez skonfigurowanego `retain route-target all`?',
          a: 'B1-B2: Ponieważ Spine nie ma skonfigurowanych VRF ani L2VNI tenantów, BGP zakłada, że te Route Targets nie są mu potrzebne i je odrzuca. Szczegóły Senior: Zgodnie z automatycznym filtrowaniem RFC 4364 router BGP wyrzuca przychodzące trasy VPN/EVPN, jeśli ich RT nie pasuje do lokalnego importu. Na bezstanowym Spine `retain route-target all` wyłącza ten filtr, aby RR przyjmował i odbijał NLRI każdego tenanta.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `send-community extended` musi być ustawione ZARÓWNO na Leafie, jak i na Spine RR w EVPN?',
          a: 'B1-B2: NX-OS nie wysyła Extended Communities domyślnie, a EVPN przestaje działać, gdy RT lub atrybuty enkapsulacji znikną po drodze. Szczegóły Senior: Jeśli Leaf pominie `send-community extended`, Spine otrzyma trasy bez RT, ENCAP:8 i Router MAC. Jeśli pominie je Spine RR, obetnie te społeczności przy odbiciu do zdalnych Leafów — dlatego wymagane jest po obu stronach.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Spine Route Reflector nigdy nie powinien używać `next-hop-self` w `address-family l2vpn evpn`?',
          a: 'B1-B2: Przepisanie Next-Hop na Spine zmusi Leafy do wysyłania ruchu VXLAN na Spine zamiast bezpośrednio do zdalnego VTEP. Szczegóły Senior: W EVPN BGP Next-Hop wyznacza zewnętrzny adres IP docelowego VTEP. Czyste Spine to bezstanowe routery underlay bez terminacji NVE; `next-hop-self` kieruje tunele do nieistniejącego VTEP i przerywa przekazywanie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak w kilka sekund sprawdzić na Spine RR, czy `PfxRcd = 0` wynika z braku `retain route-target all`, czy z braku `send-community extended` na Leafie?',
          a: 'B1-B2: Sprawdź możliwości w `show bgp l2vpn evpn neighbors <leaf>` oraz trasy wysyłane przez Leaf (`show bgp l2vpn evpn neighbors <spine> advertised-routes`). Szczegóły Senior: Polecenie `advertised-routes` na Leafie ujawnia, czy Leaf faktycznie wysyła `RT`/`ENCAP:8`. Jeśli Leaf ogłasza pełne Extended Communities, a Spine bez lokalnych VRF wciąż ma 0 prefiksów, na Spine brakuje `retain route-target all`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Awaria i naprawa Spine Route Reflectora (retain route-target all)',
        objectives: [
          'Zaobserwować ciche odrzucanie tras na Spine RR bez VRF przy braku `retain route-target all`',
          'Zweryfikować prawidłowe atrybuty odbicia (`Originator`, `Cluster list`, zachowany Next-Hop) po włączeniu'
        ],
        steps: [
          'Skonfiguruj Spine-1 jako iBGP RR z `route-reflector-client` oraz `send-community extended`, celowo pomijając `retain route-target all`.',
          'Potwierdź, że `show bgp l2vpn evpn summary` na Spine-1 pokazuje sesje `Established` z `0` odebranych prefiksów.',
          'Dodaj `retain route-target all` pod `address-family l2vpn evpn`, uruchom `clear bgp l2vpn evpn * soft in` i sprawdź, że trasy Leaf-1 odbijają się do Leaf-2 z Loopbackiem Leaf-1 jako Next-Hop.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. evpn5d2b-cp-rr-redundancy-cluster
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-rr-redundancy-cluster',
    {
      title: 'Резервування Route Reflector: кілька Spine RR, Cluster-ID і збереження ECMP',
      designBrief:
        'Спроєктуйте відмовостійку топологію з кількома Spine RR, розберіть вибір різних проти спільного Cluster-ID, запобігання петлям за RFC 4456 і збереження багатошляхового ECMP.',
      overview:
        'Єдиний Spine Route Reflector створює єдину точку відмови control plane; корпоративні фабрики Clos розгортають **2 або 4 Spine RR** паралельно, підключаючи кожен Leaf принаймні до двох (або всіх) Spine RR. За **RFC 4456** RR застосовують два нетранзитивні атрибути захисту від петель: `ORIGINATOR_ID` (BGP Router-ID початкового клієнта, наприклад Leaf-1) і `CLUSTER_LIST` (список пройдених `CLUSTER_ID`). Ключове архітектурне рішення — вибір між **різними Cluster-ID** (типово в NX-OS = `router-id` кожного Spine) та **спільним Cluster-ID**, і вплив цього вибору на піринг Spine-до-Spine, памʼять та ECMP.',
      keyConcepts: [
        {
          term: 'Захист від петель за RFC 4456 (`ORIGINATOR_ID` і `CLUSTER_LIST`)',
          detail: 'Коли Spine-1 відбиває маршрут від Leaf-1, він встановлює `ORIGINATOR_ID = Leaf-1 RID` і додає свій `CLUSTER_ID` до `CLUSTER_LIST`. Якщо Leaf-1 отримує маршрут із власним `ORIGINATOR_ID`, він його відкидає. Якщо Spine RR бачить свій `CLUSTER_ID` у `CLUSTER_LIST`, він теж відкидає оновлення.'
        },
        {
          term: 'Різні Cluster-ID (типово) проти спільного Cluster-ID',
          detail: 'У симетричній фабриці Spine-Leaf, де Spine **не** мають пірингу EVPN між собою, різні Cluster-ID дають кожному Leaf резервні копії від Spine-1 і Spine-2. Якщо Spine **піряться** між собою (ієрархічні або часткові RR), **спільний `bgp cluster-id`** економить памʼять, але **ніколи** не використовуйте спільний Cluster-ID, якщо якийсь Leaf підключений лише до Spine-1, а інший — лише до Spine-2!'
        },
        {
          term: 'Чому унікальні RD на VTEP зберігають ECMP через RR',
          detail: 'Оскільки Leaf-A і Leaf-B використовують `rd auto` (різні RD), Spine-1 і Spine-2 приймають і відбивають **обидва** ключі NLRI. Отримуючий Leaf-C бачить по 2 копії для кожного RD, обирає bestpath на кожен RD і встановлює обидва VTEP (Leaf-A і Leaf-B) у VRF/L2RIB ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Рішення про EVPN-піринг Spine-до-Spine',
          detail: 'У стандартній 2-рівневій фабриці Clos, де **кожен Leaf підключений до кожного Spine RR**, Spine **не** потребують iBGP-сітки між собою. Додавання пірингу Spine-до-Spine із різними Cluster-ID подвоює витрати памʼяті. Зʼєднуйте RR між собою лише у Pod-топологіях із частковим мешем—і обовʼязково з різними Cluster-ID.'
        },
        {
          title: 'iBGP `maximum-paths` і `bgp additional-paths`',
          detail: 'Для префіксів Type 5 з однаковим RD (рідкість поза статичним shared-RD) RR відібʼє лише один шлях без `additional-paths`. Із `rd auto` (унікальний RD на VTEP/Border) кожен Leaf/Border створює власний NLRI, і `maximum-paths ibgp <N>` на приймаючому Leaf одразу встановлює всі VTEP в апаратний ECMP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не призначайте **спільний `bgp cluster-id`** на Spine-1 і Spine-2, якщо вони піряться між собою для звʼязування Leaf-вузлів без подвійного підключення до обох RR—кожний Spine відкидатиме маршрути зі спільним Cluster-ID, розколюючи фабрику.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Змінюйте `bgp cluster-id` лише на одному Spine RR за раз, поки Leaf утримують звʼязність через резервний Spine RR; збережіть `checkpoint pre-cluster-id` і перевірте лічильники префіксів на всіх Leaf перед переходом до наступного Spine.'
        },
          'Відкат (rollback): скасуйте поетапну зміну cluster-id Route-Reflector і повторно перевірте таблиці віддзеркалення обох Spine перед продовженням робіт.'
        ],
      cliTitles: [
        'Резервований дизайн із кількома Spine RR, Cluster-ID і Multi-RR пірингом на Leaf (Simulated evidence)',
        'Перевірка Originator-ID, Cluster-List і кількох шляхів RR на Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.10.5` на Leaf-1 показує два резервні шляхи BGP для NLRI Leaf-2—один із `Cluster list: 10.255.0.101`, інший із `Cluster list: 10.255.0.102`, обидва з `Originator: 10.255.0.12`—тому втрата будь-якого Spine RR не зачіпає пересилання.',
      comparisonTable: {
        title: 'Топології Cluster-ID для Spine RR у NX-OS EVPN',
        headers: ['Варіант дизайну', 'EVPN-піринг Spine-Spine', 'Налаштування Cluster-ID', 'Компроміс / правило безпеки'],
        rows: [
          ['Повний меш Leaf-до-RR (стандарт)', 'Не потрібен', 'Різні (типово = RID)', 'Нуль петель між RR; по 1 копії від кожного RR на Leaf'],
          ['Повний меш + спільний Cluster', 'Опційно (між RR)', 'Спільний (`bgp cluster-id X`)', 'Небезпечно при втраті одного RR-лінку на Leaf; ріже крос-RR'],
          ['Поділ на Pod / ієрархічні RR', 'Обовʼязково між RR', 'Різні на кожному RR / Pod', 'Обовʼязково різні Cluster-ID для транзиту між RR'],
          ['4-Spine фабрика (2 RR + 2 без RR)', 'Немає', 'Різні на 2 активних RR', 'Зменшує кількість BGP-сесій і памʼять на Leaf удвічі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-3 втрачає всі маршрути від Leaf-1 під час обслуговування Spine-1, хоча Spine-2 справний і Leaf-3 має сесію зі Spine-2',
          causes: [
            'Leaf-1 мав піринг лише зі Spine-1 (не пірився зі Spine-2), а Spine-1 і Spine-2 мали спільний `bgp cluster-id` і були зʼєднані між собою.',
            'Через спільний Cluster-ID Spine-2 відхиляв маршрути Leaf-1, відбиті через Spine-1.'
          ],
          resolution: [
            'Видаліть спільний `bgp cluster-id` (поверніть унікальні типові `router-id`) і забезпечте піринг кожного Leaf з **усіма** Spine RR.',
            'Перевірте `show bgp l2vpn evpn summary` на всіх Leaf, щоб сесії з `10.255.0.101` і `10.255.0.102` були `Established`.'
          ]
        },
        {
          symptom: 'Стрибок памʼяті BGP на Spine RR і Leaf через надлишкові копії шляхів у фабриці з 4 Spine',
          causes: [
            'Усі 4 Spine налаштовані як RR **і** зʼєднані між собою з різними Cluster-ID, що множить кількість відбитих копій.',
            'Кожен Leaf отримує `4x` копії кожного префікса EVPN.'
          ],
          resolution: [
            'Приберіть зайві EVPN-піринги Spine-до-Spine, якщо кожен Leaf вже підключений до всіх Spine RR.',
            'У топологіях на 4 або 8 Spine призначте 2 (або 3) Spine роллю EVPN RR, а решту залиште лише для underlay.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як `ORIGINATOR_ID` і `CLUSTER_LIST` запобігають петлям маршрутизації BGP у фабриці з кількома Route Reflector?',
          a: 'B1-B2: Кожен RR записує Router-ID вихідного Leaf та власний Cluster-ID на відбиті маршрути, щоб будь-який вузол, побачивши свій ID, відкинув петлю. Деталі Senior: За RFC 4456 перший RR встановлює `ORIGINATOR_ID` рівним `router-id` клієнта та додає свій `CLUSTER_ID` у `CLUSTER_LIST`. Якщо Leaf бачить свій `ORIGINATOR_ID`, або RR знаходить свій `CLUSTER_ID` у `CLUSTER_LIST`, оновлення тихо відкидається.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи варто у 4-Spine фабриці Clos налаштовувати всі 4 Spine як BGP EVPN Route Reflectors?',
          a: 'B1-B2: Зазвичай ні—2 або 3 Spine RR дають повне резервування, зменшуючи споживання памʼяті й кількість сесій на кожному Leaf. Деталі Senior: Усі 4 Spine однаково беруть участь в underlay ECMP, адже сесії EVPN не передають трафік даних. Використання 2 (або 3 для N+2) EVPN RR скорочує кількість сесій BGP і дубльованих оновлень на Leaf удвічі порівняно з 4 RR.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли налаштування спільного `bgp cluster-id` на двох Spine RR стає небезпечним у фабриці EVPN?',
          a: 'B1-B2: Це небезпечно щоразу, коли хоча б один Leaf підключений лише до одного RR, бо другий RR відкине маршрути, передані між RR. Деталі Senior: Якщо Leaf-A піриться лише з RR1, а Leaf-B лише з RR2 (проєктно або через аварію), RR1 і RR2 змушені обмінюватися маршрутами по лінку RR-до-RR. При спільному Cluster-ID RR2 бачить спільний ID у `CLUSTER_LIST` і відкидає маршрути RR1.',
          difficulty: 'Senior'
        },
        {
          q: 'Як двопідключені vPC Leaf зберігають active-active ECMP через два Spine RR без `bgp additional-paths`?',
          a: 'B1-B2: Оскільки кожен vPC Leaf використовує `rd auto`, він генерує інший RD, тож Spine RR відбивають обидва маршрути як окремі записи. Деталі Senior: `bgp additional-paths` потрібен лише тоді, коли кілька шляхів мають **ідентичний NLRI** (однаковий RD). Із `rd auto` (`RID:VNI`) vPC Leaf-1 і Leaf-2 утворюють два різні NLRI на обох Spine RR, і приймаючі Leaf встановлюють обидва у VRF `maximum-paths` чи L2RIB ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка резервування Multi-RR і захисту від петель Cluster-ID',
        objectives: [
          'Перевірити `Originator-ID` і `Cluster list` на подвійних Spine RR',
          'Переконатися у відсутності перериву data/control plane при вимкненні одного Spine RR'
        ],
        steps: [
          'Налаштуйте піринг Leaf-1 і Leaf-2 одночасно зі Spine-1 (`RID 10.255.0.101`) і Spine-2 (`RID 10.255.0.102`) без EVPN-пірингу Spine-до-Spine.',
          'Перегляньте віддалений маршрут Type 2 на Leaf-1 (`show bgp l2vpn evpn <ip>`) і підтвердьте наявність двох шляхів із різними Cluster-ID.',
          'Вимкніть BGP на Spine-1 (`shutdown` у `router bgp`) і переконайтеся, що Leaf-1 миттєво продовжує роботу через Spine-2 без скидання L2RIB або VRF FIB.'
        ]
      }
    },
    {
      title: 'Redundancja Route Reflectorów: wiele Spine RR, Cluster-ID i zachowanie ECMP',
      designBrief:
        'Zaprojektuj odporne na awarie topologie z wieloma Spine RR, zrozum wybór między różnymi a wspólnym Cluster-ID, ochronę przed pętlami RFC 4456 i zachowanie wielościeżkowego ECMP.',
      overview:
        'Pojedynczy Spine Route Reflector stanowi pojedynczy punkt awarii control plane; produkcyjne fabriki Clos wdrażają **2 lub 4 Spine RR** równolegle, łącząc każdy Leaf z co najmniej dwoma (często wszystkimi) Spine RR. Zgodnie z **RFC 4456** RR wykorzystują dwa nietranzytywne atrybuty zapobiegania pętlom: `ORIGINATOR_ID` (BGP Router-ID źródłowego klienta, np. Leaf-1) oraz `CLUSTER_LIST` (lista przebytych `CLUSTER_ID`). Kluczową decyzją projektową jest wybór między **odrębnymi Cluster-ID** (domyślnie w NX-OS = `router-id` każdego Spine) a **wspólnym Cluster-ID** oraz wpływ tego wyboru na peering Spine-do-Spine, pamięć i ECMP.',
      keyConcepts: [
        {
          term: 'Zapobieganie pętlom według RFC 4456 (`ORIGINATOR_ID` i `CLUSTER_LIST`)',
          detail: 'Gdy Spine-1 odbija trasę od Leaf-1, ustawia `ORIGINATOR_ID = Leaf-1 RID` i dopisuje swój `CLUSTER_ID` do `CLUSTER_LIST`. Jeśli Leaf-1 odbierze trasę z własnym `ORIGINATOR_ID`, odrzuca ją. Jeśli Spine RR zobaczy swój `CLUSTER_ID` na liście `CLUSTER_LIST`, również odrzuca aktualizację.'
        },
        {
          term: 'Odrębne Cluster-ID (domyślnie) vs wspólny Cluster-ID',
          detail: 'W symetrycznym fabricu Spine-Leaf, gdzie Spine **nie** mają peeringu EVPN między sobą, odrębne Cluster-ID dają każdemu Leafowi redundantne kopie z Spine-1 i Spine-2. Jeśli Spine **mają** peering między sobą (RR hierarchiczne lub częściowe), **wspólny `bgp cluster-id`** oszczędza pamięć, ale **nigdy** nie stosuj wspólnego Cluster-ID, jeśli któryś Leaf łączy się tylko ze Spine-1, a inny tylko ze Spine-2!'
        },
        {
          term: 'Dlaczego unikalne RD per VTEP zachowują ECMP przez RR',
          detail: 'Ponieważ Leaf-A i Leaf-B używają `rd auto` (odrębne RD), Spine-1 i Spine-2 przyjmują oraz odbijają **oba** klucze NLRI. Odbierający Leaf-C otrzymuje po 2 kopie każdego RD, wylicza bestpath per RD i instaluje oba VTEP (Leaf-A i Leaf-B) do ECMP w VRF/L2RIB.'
        }
      ],
      architectureDetails: [
        {
          title: 'Decyzja o peeringu EVPN Spine-do-Spine',
          detail: 'W standardowym 2-warstwowym fabricu Clos, gdzie **każdy Leaf łączy się z każdym Spine RR**, Spine **nie** potrzebują siatki iBGP między sobą. Dodanie peeringu Spine-do-Spine przy różnych Cluster-ID podwaja zużycie pamięci na trasy. Łącz RR tylko w podach z niepełną siatką — zawsze z odrębnymi Cluster-ID.'
        },
        {
          title: 'iBGP `maximum-paths` oraz `bgp additional-paths`',
          detail: 'Dla prefiksów Type 5 z identycznym RD (rzadkie poza statycznym wspólnym RD) Spine RR odbije tylko jedną najlepszą ścieżkę bez `additional-paths`. Przy `rd auto` (unikalny RD per VTEP/Border) każdy VTEP generuje osobny NLRI, a `maximum-paths ibgp <N>` na Leafie instaluje wszystkie VTEP w sprzętowym ECMP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie ustawiaj **wspólnego `bgp cluster-id`** na Spine-1 i Spine-2, jeśli mają ze sobą peering do łączenia Leafów niepodłączonych do obu RR — każdy Spine odrzuci aktualizacje ze wspólnym Cluster-ID, rozbijając spójność fabricu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zmieniaj `bgp cluster-id` na jednym Spine RR naraz, gdy Leafy utrzymują pełną osiągalność przez zapasowy Spine RR; utwórz `checkpoint pre-cluster-id` i sprawdź liczbę prefiksów na Leafach przed przejściem do kolejnego Spine.'
        },
          'Wycofanie (rollback): wycofaj etapową zmianę cluster-id Route-Reflector i ponownie zweryfikuj tablice refleksji nadmiarowych Spine przed dalszymi pracami.'
        ],
      cliTitles: [
        'Redundantny projekt Multi-Spine RR z Cluster-ID i peeringiem Leaf Multi-RR (Simulated evidence)',
        'Inspekcja Originator-ID, Cluster-List i wielu ścieżek RR na Leafie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.10.5` na Leaf-1 pokazuje dwie redundantne ścieżki BGP dla NLRI Leaf-2 — jedną z `Cluster list: 10.255.0.101`, a drugą z `Cluster list: 10.255.0.102`, obie wskazujące `Originator: 10.255.0.12` — więc utrata dowolnego Spine RR nie przerywa ruchu.',
      comparisonTable: {
        title: 'Topologie Cluster-ID dla Spine RR w NX-OS EVPN',
        headers: ['Wariant projektu', 'Peering EVPN Spine-Spine', 'Ustawienie Cluster-ID', 'Kompromis / zasada bezpieczeństwa'],
        rows: [
          ['Pełna siatka Leaf-do-RR (standard)', 'Niewymagany', 'Odrębne (domyślnie = RID)', 'Zero pętli między RR; 1 kopia per RR na każdym Leafie'],
          ['Pełna siatka + wspólny Cluster', 'Opcjonalny (RR-do-RR)', 'Wspólny (`bgp cluster-id X`)', 'Ryzykowny przy utracie 1 łącza RR; odrzuca ruch między RR'],
          ['Podział na Pody / RR hierarchiczne', 'Wymagany między RR', 'Odrębne per RR / pod', 'Obowiązkowe odrębne Cluster-ID dla tranzytu między RR'],
          ['Fabrik 4-Spine (2 RR + 2 bez RR)', 'Brak', 'Odrębne na 2 aktywnych RR', 'Zmniejsza liczbę sesji BGP i pamięć na Leafach o 50%']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-3 traci wszystkie trasy z Leaf-1 podczas prac na Spine-1, mimo że Spine-2 działa, a Leaf-3 ma sesję ze Spine-2',
          causes: [
            'Leaf-1 miał peering wyłącznie ze Spine-1 (brak sesji do Spine-2), a Spine-1 i Spine-2 dzieliły ten sam `bgp cluster-id` przy aktywnym peeringu między sobą.',
            'Z powodu wspólnego Cluster-ID Spine-2 odrzucał trasy Leaf-1 odbite przez Spine-1.'
          ],
          resolution: [
            'Usuń wspólny `bgp cluster-id` (przywróć domyślne unikalne `router-id`) i zapewnij peering każdego Leafu ze **wszystkimi** Spine RR.',
            'Potwierdź w `show bgp l2vpn evpn summary` na wszystkich Leafach stan `Established` do `10.255.0.101` i `10.255.0.102`.'
          ]
        },
        {
          symptom: 'Skok zużycia pamięci BGP na Spine RR i Leafach przez nadmiarowe kopie ścieżek w fabricu 4-Spine',
          causes: [
            'Wszystkie 4 Spine skonfigurowano jako RR **oraz** połączono między sobą z odrębnymi Cluster-ID, mnożąc odbite ścieżki.',
            'Każdy Leaf otrzymuje `4x` kopie każdego prefiksu EVPN.'
          ],
          resolution: [
            'Usuń zbędne peeringi EVPN Spine-do-Spine, gdy każdy Leaf już łączy się bezpośrednio ze Spine RR.',
            'W topologiach 4-Spine lub 8-Spine wyznacz 2 (lub 3) Spine jako EVPN Route Reflectory, a pozostałe zostaw wyłącznie jako underlay.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `ORIGINATOR_ID` i `CLUSTER_LIST` zapobiegają pętlom routingu BGP w fabricu z wieloma Route Reflectorami?',
          a: 'B1-B2: Każdy RR dopisuje Router-ID źródłowego Leafu oraz swój Cluster-ID do odbitych tras, aby każdy router widzący własny ID odrzucił pętlę. Szczegóły Senior: Zgodnie z RFC 4456 pierwszy RR ustawia `ORIGINATOR_ID` na `router-id` klienta i dopisuje swój `CLUSTER_ID` do `CLUSTER_LIST`. Jeśli Leaf dostanie swój `ORIGINATOR_ID`, lub RR wykryje swój `CLUSTER_ID` w `CLUSTER_LIST`, aktualizacja jest po cichu odrzucana.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy w 4-Spine’owym fabricu Clos wszystkie 4 przełączniki Spine powinny być BGP EVPN Route Reflectorami?',
          a: 'B1-B2: Zazwyczaj nie — 2 lub 3 Spine RR zapewniają pełną redundancję przy niższym zużyciu pamięci i mniejszej liczbie sesji na Leafach. Szczegóły Senior: Wszystkie 4 Spine uczestniczą równo w ECMP warstwy underlay, ponieważ sesje control plane EVPN nie przenoszą ruchu danych. Uruchomienie EVPN RR na 2 (lub 3 dla N+2) Spine zmniejsza liczbę sesji BGP i duplikatów aktualizacji na Leafach o połowę względem 4 RR.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy ustawienie wspólnego `bgp cluster-id` na dwóch Spine RR staje się niebezpieczne w fabricu EVPN?',
          a: 'B1-B2: Jest niebezpieczne zawsze wtedy, gdy którykolwiek Leaf łączy się tylko z jednym RR, ponieważ drugi RR odrzuci trasy przesyłane między RR. Szczegóły Senior: Jeśli Leaf-A ma peering tylko z RR1, a Leaf-B tylko z RR2 (celowo lub w wyniku awarii), RR1 i RR2 muszą wymieniać trasy łączem RR-do-RR. Przy wspólnym Cluster-ID RR2 widzi ten sam ID w `CLUSTER_LIST` i odrzuca trasy RR1.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak Leafy w parze vPC utrzymują aktywne ECMP przez dwa Spine RR bez `bgp additional-paths`?',
          a: 'B1-B2: Ponieważ każdy Leaf vPC używa `rd auto`, generuje inny RD, dzięki czemu Spine RR odbijają obie trasy jako osobne wpisy. Szczegóły Senior: `bgp additional-paths` jest potrzebne tylko wtedy, gdy wiele ścieżek dzieli **dokładnie ten sam NLRI** (identyczny RD). Przy `rd auto` (`RID:VNI`) vPC Leaf-1 i Leaf-2 tworzą dwa odrębne NLRI na obu Spine RR; odbierające Leafy instalują oba w `maximum-paths` VRF lub ECMP L2RIB.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja redundancji Multi-RR oraz ochrony przed pętlami Cluster-ID',
        objectives: [
          'Zweryfikować `Originator-ID` i `Cluster list` pomiędzy dwoma Spine RR',
          'Potwierdzić brak przerwy w data/control plane po wyłączeniu jednego Spine RR'
        ],
        steps: [
          'Skonfiguruj peering Leaf-1 i Leaf-2 zarówno ze Spine-1 (`RID 10.255.0.101`), jak i Spine-2 (`RID 10.255.0.102`) bez peeringu EVPN Spine-do-Spine.',
          'Sprawdź zdalną trasę Type 2 na Leaf-1 (`show bgp l2vpn evpn <ip>`) i potwierdź dwie identyczne NLRI napływające z dwóch odrębnych Cluster-ID.',
          'Wyłącz BGP na Spine-1 (`shutdown` pod `router bgp`) i potwierdź, że Leaf-1 natychmiast korzysta ze ścieżki przez Spine-2 bez czyszczenia L2RIB czy VRF FIB.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. evpn5d2b-cp-ebgp-evpn-designs
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-ebgp-evpn-designs',
    {
      title: 'Проєктування eBGP EVPN: Shared-AS проти Unique-AS, next-hop-unchanged і петлі AS-Path',
      designBrief:
        'Порівняйте архітектури iBGP і eBGP EVPN на NX-OS, опануйте обовʼязкові опції eBGP Spine: retain route-target all, next-hop-unchanged та нюанси disable-peer-as-check / allowas-in.',
      overview:
        'Великі веб-масштабні та мультиподові фабрики часто будують і underlay, і overlay на **eBGP**—з **унікальними ASN на кожен Leaf** (і спільним ASN для Spine) або зі **спільним Leaf ASN** (наприклад, Leaf AS `65100`, Spine AS `65200`). На відміну від iBGP, eBGP **типово перезаписує Next-Hop на себе**, **додає власний ASN у `AS_PATH`** і **відкидає маршрути з власним ASN у `AS_PATH`**. Тому eBGP Spine у ролі транзитного EVPN-вузла ламає VXLAN без трьох критичних механізмів: `retain route-target all` на Spine, `next-hop-unchanged` для вихідної EVPN-політики Spine та явного оброблення петель AS-Path (`disable-peer-as-check` на Spine або `allowas-in` на Leaf при спільному ASN) плюс явних не-`auto` RT при унікальних Leaf ASN!',
      keyConcepts: [
        {
          term: 'Обовʼязковий `next-hop-unchanged` на eBGP Spine',
          detail: 'Стандартний eBGP підставляє власний IP Spine у `NEXT_HOP` кожного вихідного UPDATE. В EVPN VXLAN це спрямує всі тунелі VXLAN на Spine замість віддаленого Leaf VTEP (і не збіжиться з `Router MAC`!). Директива `next-hop-unchanged` під `address-family l2vpn evpn` зберігає Loopback вихідного Leaf.'
        },
        {
          term: 'Особливість Shared Leaf-AS (Leaves AS 65100 / Spines AS 65200)',
          detail: 'Коли всі Leaf мають `AS 65100`, оновлення з Leaf-1 проходить через Spine (`AS 65200`) до Leaf-2 з `AS_PATH = [65200, 65100]`. Спрацьовують два захисти: (1) Spine може не надіслати маршрут до `65100` без `disable-peer-as-check`, а (2) Leaf-2 **відкине** оновлення через власний AS у `AS_PATH`—тому на Leaf потрібне `allowas-in`!'
        },
        {
          term: 'Особливість Unique Leaf-AS (Leaf-1 AS 65101, Leaf-2 AS 65102)',
          detail: 'Унікальні Leaf ASN природно усувають самопетлі `AS_PATH` (`allowas-in` не потрібен), **проте** ламають `route-target both auto`, оскільки `auto` підставляє локальний ASN (`65101:10010` != `65102:10010`). Такі фабрики **змушені** задавати явні спільні RT (наприклад, `65000:10010`).'
        }
      ],
      architectureDetails: [
        {
          title: 'eBGP `ebgp-multihop` на сесіях Loopback overlay',
          detail: 'Коли underlay eBGP працює на фізичних `/30` або `/31`, а overlay eBGP EVPN — між Loopback0, сесія overlay вимагає `update-source loopback0` та `ebgp-multihop 2` (або більше для 5-рівневого Clos). Піринг EVPN поверх `/31` позбавляє від `ebgp-multihop`, але втрачає сесію при падінні одного лінку.'
        },
        {
          title: 'Пошук шляхів eBGP і захист від петель при `allowas-in`',
          detail: 'Активація `allowas-in` на Leaf послаблює базовий захист BGP від петель AS-Path. Ніколи не поєднуйте `allowas-in` із вільним пірингом Spine-до-Spine або DCI без чітких фільтрів AS-Path чи SoO/Route-Tag, інакше зовнішній маршрут може зациклитися.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Пропуск `next-hop-unchanged` на eBGP EVPN Spine ламає кожен VXLAN-тунель у фабриці, хоча `show bgp l2vpn evpn` виглядає заповненим—усі маршрути вказують на IP Spine без `interface nve1` і без `Router MAC`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тестуйте зміни політик eBGP EVPN спершу на одній парі Leaf/Spine, перевіряйте, що Next-Hop у `show bgp l2vpn evpn` дорівнює Loopback віддалених Leaf, і зберігайте `checkpoint pre-ebgp-evpn` для миттєвого `rollback running-config checkpoint pre-ebgp-evpn`.'
        }
      ],
      cliTitles: [
        'Конфігурація eBGP EVPN Spine (спільний Spine AS 65200, унікальні Leaf ASN) (Simulated evidence)',
        'Порівняння явних RT для Unique-AS Leaf та allowas-in для Shared-AS Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` на Leaf-2 (`AS 65102`) показує маршрути Leaf-1 (`AS 65101`) із `Next-Hop 10.255.0.11` (НЕ `10.255.0.101`) і `RT:65000:10010`, встановлюючи їх безпосередньо в `l2route` і VRF FIB.',
      comparisonTable: {
        title: 'Моделі Overlay Control Plane: iBGP RR проти eBGP Shared-AS проти eBGP Unique-AS',
        headers: ['Властивість дизайну', 'iBGP EVPN (Spine RR)', 'eBGP Shared-Leaf-AS', 'eBGP Unique-Leaf-AS'],
        rows: [
          ['Розподіл ASN на Leaf', 'Єдина AS фабрики (напр. 65100)', 'Leaves=65100, Spines=65200', 'Унікальний ASN на Leaf, Spines=65200'],
          ['Правило Next-Hop на Spine', 'Зберігається типово', 'Обовʼязково `next-hop-unchanged`', 'Обовʼязково `next-hop-unchanged`'],
          ['Утримання RT на Spine', '`retain route-target all`', '`retain route-target all`', '`retain route-target all`'],
          ['Обхід петлі AS-Path', 'Не застосовується (iBGP)', 'Обовʼязкові `allowas-in` + `disable-peer-as-check`', 'Не потрібно (унікальні ASN)'],
          ['Підтримка `route-target auto`', 'Працює нативно (`ASN:VNI`)', 'Працює між Leaf (спільний ASN)', 'Ламається! Потрібні явні спільні RT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Маршрути eBGP EVPN приходять на віддалений Leaf із Loopback Spine як BGP Next-Hop, викликаючи повний blackhole VXLAN',
          causes: [
            'На eBGP-сусіді Spine під `address-family l2vpn evpn` пропущено `next-hop-unchanged`.',
            'Вихідний route-map на Spine явно задав `ip next-hop self` або `peer-address`.'
          ],
          resolution: [
            'Додайте `next-hop-unchanged` під `address-family l2vpn evpn` на всіх eBGP-сусідах/шаблонах Spine.',
            'Виконайте `clear bgp l2vpn evpn * soft out` на Spine і переконайтеся, що `Next-Hop` повернувся до NVE Loopback Leaf.'
          ]
        },
        {
          symptom: 'У фабриці Shared-Leaf-AS eBGP Spine показує `PfxRcd > 0` від Leaf-1, проте Leaf-2 отримує 0 маршрутів від Spine',
          causes: [
            'Spine блокує відправку до `AS 65100` без `disable-peer-as-check`, або Leaf-2 відкидає оновлення через власний `AS 65100` в `AS_PATH`.',
            'Пропущено `send-community extended` на eBGP-сесії Spine-до-Leaf.'
          ],
          resolution: [
            'Налаштуйте `disable-peer-as-check` на Spine EVPN AF і `allowas-in 1` на Leaf EVPN AF.',
            'Переконайтеся в `show bgp l2vpn evpn neighbors <ip> advertised-routes` на Spine, що оновлення йдуть до Leaf-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартний eBGP ламає VXLAN EVPN на Spine, якщо не налаштувати `next-hop-unchanged`?',
          a: 'B1-B2: Стандартний eBGP змінює BGP Next-Hop на власну IP-адресу Spine, змушуючи Leaf слати VXLAN на Spine замість віддаленого VTEP. Деталі Senior: В EVPN BGP Next-Hop задає зовнішній IP призначення тунелю VXLAN, тоді як Extended Community `Router MAC` належить вихідному Leaf. Без `next-hop-unchanged` на eBGP Spine пакети летять до Spine, який не має ні `interface nve1`, ні цього Router MAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому фабрики eBGP з унікальними ASN на Leaf ламають `route-target both auto` у NX-OS?',
          a: 'B1-B2: `route-target auto` будує Route Target із локального BGP ASN комутатора, тому Leaf у різних AS отримують різні RT. Деталі Senior: Leaf-1 в AS `65101` виводить `RT:65101:10010`, а Leaf-2 в AS `65102` — `RT:65102:10010`. Оскільки для імпорту потрібен точний збіг RT, Leaf відхиляють оновлення одне одного—необхідні явні спільні RT на кшталт `65000:10010`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які дві опції BGP обовʼязкові, коли всі Leaf мають спільний eBGP ASN (`65100`), а Spine — інший (`65200`)?',
          a: 'B1-B2: На Spine потрібна `disable-peer-as-check`, а на Leaf — `allowas-in`, щоб приймати маршрути з власним ASN. Деталі Senior: Оскільки оновлення від Leaf-1 проходять `AS 65200` із `65100` в `AS_PATH`, Spine може пригнічувати відправку іншому сусіду `AS 65100` без `disable-peer-as-check`, а приймаючі Leaf відкидають власний ASN за замовчуванням без `allowas-in 1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівнюючи iBGP EVPN поверх OSPF/IS-IS та eBGP EVPN поверх eBGP underlay, який операційний компроміс схиляє підприємства до одного чи іншого?',
          a: 'B1-B2: iBGP EVPN зберігає прості `auto` RT без `allowas-in`, тоді як eBGP EVPN приваблює команди, що стандартизуються на єдиному протоколі (BGP). Деталі Senior: iBGP EVPN поверх IGP позбавляє ручного керування RT (`auto` працює нативно), усуває пастки `next-hop-unchanged` та `allowas-in` і відділяє швидке перемикання underlay від overlay. eBGP EVPN прибирає IGP, але вимагає шаблонів явних RT (unique-AS) або суворої дисципліни захисту від петель (shared-AS).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова eBGP EVPN Overlay і перевірка `next-hop-unchanged`',
        objectives: [
          'Порівняти Unique-AS eBGP (явні RT) із поведінкою iBGP RR',
          'Побачити й виправити типову підміну Next-Hop на комутаторі eBGP Spine'
        ],
        steps: [
          'Налаштуйте Spine-1 в AS `65200`, Leaf-1 в AS `65101` і Leaf-2 в AS `65102` із `ebgp-multihop 2` між Loopback0 та `retain route-target all` на Spine-1.',
          'Задайте явні `route-target both 65000:10010` на обох Leaf; перевірте Leaf-2 до додавання `next-hop-unchanged` і зафіксуйте неробочий Next-Hop `10.255.0.101`.',
          'Додайте `next-hop-unchanged` на Spine-1, оновіть BGP і підтвердьте інсталяцію MAC/IP Leaf-1 на Leaf-2 з Next-Hop `10.255.0.11`.'
        ]
      }
    },
    {
      title: 'Projekty eBGP EVPN: Shared-AS vs Unique-AS, next-hop-unchanged i pułapki pętli AS-Path',
      designBrief:
        'Porównaj architektury overlay iBGP i eBGP EVPN w NX-OS, opanowując obowiązkowe opcje na Spine eBGP: retain route-target all, next-hop-unchanged oraz zawiłości disable-peer-as-check / allowas-in.',
      overview:
        'Duże fabriki web-scale i wielopodowe często stosują **eBGP** zarówno w underlay, jak i w overlay — z **unikalnymi ASN na każdym Leafie** (i wspólnym ASN dla Spine) lub ze **wspólnym ASN dla Leafów** (np. Leaf AS `65100`, Spine AS `65200`). W przeciwieństwie do iBGP, eBGP **domyślnie przepisuje BGP Next-Hop na własny adres**, **dopisuje swój ASN do `AS_PATH`** i **odrzuca trasy zawierające własny ASN w `AS_PATH`**. Z tego powodu Spine eBGP pełniący rolę tranzytową dla EVPN psuje VXLAN bez **trzech kluczowych mechanizmów**: `retain route-target all` na Spine, `next-hop-unchanged` w wychodzącej polityce EVPN na Spine oraz jawnej obsługi pętli AS-Path (`disable-peer-as-check` na Spine lub `allowas-in` na Leafach przy wspólnym ASN) wraz z jawnymi RT (nie `auto`) przy unikalnych ASN Leafów!',
      keyConcepts: [
        {
          term: 'Obowiązkowe `next-hop-unchanged` na Spine eBGP',
          detail: 'Standardowy eBGP ustawia `NEXT_HOP` na adres peeringowy Spine w każdym wychodzącym UPDATE. W EVPN VXLAN kieruje to wszystkie tunele na Spine zamiast na zdalny Leaf VTEP (i nie zgadza się z `Router MAC`!). Dyrektywa `next-hop-unchanged` pod `address-family l2vpn evpn` zachowuje Loopback źródłowego Leafu.'
        },
        {
          term: 'Zawiłość Shared Leaf-AS (Leafy AS 65100 / Spine AS 65200)',
          detail: 'Gdy wszystkie Leafy dzielą `AS 65100`, aktualizacja z Leaf-1 przechodzi przez Spine (`AS 65200`) do Leaf-2 z `AS_PATH = [65200, 65100]`. Działają dwie blokady: (1) Spine może wstrzymać wysyłkę do `65100` bez `disable-peer-as-check`, a (2) Leaf-2 **odrzuca** aktualizację przez własny AS w `AS_PATH` — wymagając `allowas-in` na Leafach!'
        },
        {
          term: 'Zawiłość Unique Leaf-AS (Leaf-1 AS 65101, Leaf-2 AS 65102)',
          detail: 'Unikalne ASN Leafów naturalnie eliminują pętle `AS_PATH` (brak potrzeby `allowas-in`), **ale** psują `route-target both auto`, bo `auto` wstawia lokalny ASN (`65101:10010` != `65102:10010`). Fabriki Unique-AS **muszą** ręcznie podawać wspólne RT (np. `65000:10010`).'
        }
      ],
      architectureDetails: [
        {
          title: 'eBGP `ebgp-multihop` na sesjach Loopback overlay',
          detail: 'Gdy underlay eBGP działa na fizycznych `/30` lub `/31`, a overlay eBGP EVPN między Loopback0, sesja overlay wymaga `update-source loopback0` oraz `ebgp-multihop 2` (lub więcej w 5-stopniowym Clos). Peering na `/31` omija `ebgp-multihop`, lecz zrywa sesję przy awarii jednego łącza.'
        },
        {
          title: 'Path-hunting eBGP i ochrona przed pętlami przy `allowas-in`',
          detail: 'Włączenie `allowas-in` na Leafach osłabia podstawową ochronę BGP przed pętlami AS-Path. Nigdy nie łącz `allowas-in` z otwartym peeringiem Spine-do-Spine ani DCI bez jawnych filtrów AS-Path lub ochrony SoO/Route-Tag.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Pominięcie `next-hop-unchanged` na Spine eBGP EVPN psuje każdy tunel VXLAN w fabricu, mimo że `show bgp l2vpn evpn` wygląda na pełny — wszystkie trasy wskazują na IP Spine, który nie ma `interface nve1` ani właściwego `Router MAC`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Testuj zmiany polityk eBGP EVPN najpierw na jednej parze Leaf/Spine, potwierdź w `show bgp l2vpn evpn`, że Next-Hopy wskazują Loopbacki zdalnych Leafów, i zachowaj `checkpoint pre-ebgp-evpn` dla natychmiastowego `rollback running-config checkpoint pre-ebgp-evpn`.'
        }
      ],
      cliTitles: [
        'Konfiguracja eBGP EVPN Spine (wspólny Spine AS 65200, unikalne ASN Leafów) (Simulated evidence)',
        'Porównanie jawnego RT dla Unique-AS Leaf i allowas-in dla Shared-AS Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn` na Leaf-2 (`AS 65102`) wyświetla trasy Leaf-1 (`AS 65101`) z `Next-Hop 10.255.0.11` (NIE `10.255.0.101`) oraz `RT:65000:10010`, instalując je bezpośrednio do `l2route` i VRF FIB.',
      comparisonTable: {
        title: 'Modele Control Plane EVPN Overlay: iBGP RR vs eBGP Shared-AS vs eBGP Unique-AS',
        headers: ['Cecha projektu', 'iBGP EVPN (Spine RR)', 'eBGP Shared-Leaf-AS', 'eBGP Unique-Leaf-AS'],
        rows: [
          ['Układ ASN na Leafach', 'Jeden ASN fabricu (np. 65100)', 'Leafy=65100, Spine=65200', 'Unikalny ASN per Leaf, Spine=65200'],
          ['Reguła Next-Hop na Spine', 'Zachowany domyślnie', 'Wymaga `next-hop-unchanged`', 'Wymaga `next-hop-unchanged`'],
          ['Retencja RT na Spine', '`retain route-target all`', '`retain route-target all`', '`retain route-target all`'],
          ['Obejście pętli AS-Path', 'Nie dotyczy (iBGP)', 'Obowiązkowe `allowas-in` + `disable-peer-as-check`', 'Niepotrzebne (unikalne ASN)'],
          ['Wsparcie `route-target auto`', 'Działa natywnie (`ASN:VNI`)', 'Działa między Leafami (ten sam ASN)', 'Zawodzi! Wymaga jawnego wspólnego RT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasy eBGP EVPN docierają na zdalny Leaf z Loopbackiem Spine jako BGP Next-Hop, powodując całkowity blackhole VXLAN',
          causes: [
            'Sąsiad eBGP na Spine pod `address-family l2vpn evpn` nie ma `next-hop-unchanged`.',
            'Wychodząca route-mapa na Spine jawnie ustawiła `ip next-hop self` lub `peer-address`.'
          ],
          resolution: [
            'Skonfiguruj `next-hop-unchanged` pod `address-family l2vpn evpn` na wszystkich sąsiadach/szablonach eBGP Spine.',
            'Uruchom `clear bgp l2vpn evpn * soft out` na Spine i potwierdź powrót `Next-Hop` na NVE Loopbacki Leafów.'
          ]
        },
        {
          symptom: 'W fabricu Shared-Leaf-AS eBGP Spine ma `PfxRcd > 0` od Leaf-1, ale Leaf-2 otrzymuje 0 tras od Spine',
          causes: [
            'Spine tłumi wysyłkę do `AS 65100` bez `disable-peer-as-check`, albo Leaf-2 odrzuca aktualizację widząc własny `AS 65100` w `AS_PATH`.',
            'Pominięto `send-community extended` na sesji eBGP Spine-do-Leaf.'
          ],
          resolution: [
            'Włącz `disable-peer-as-check` w EVPN AF na Spine oraz `allowas-in 1` w EVPN AF na Leafach.',
            'Sprawdź w `show bgp l2vpn evpn neighbors <ip> advertised-routes` na Spine, czy aktualizacje wychodzą do Leaf-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego standardowy eBGP psuje VXLAN EVPN na Spine bez konfiguracji `next-hop-unchanged`?',
          a: 'B1-B2: Standardowy eBGP zmienia BGP Next-Hop na własny adres IP Spine, przez co Leafy wysyłają ruch VXLAN do Spine zamiast do zdalnego VTEP. Szczegóły Senior: W EVPN BGP Next-Hop wyznacza zewnętrzny adres IP docelowego VTEP, podczas gdy Extended Community `Router MAC` należy do źródłowego Leafu. Bez `next-hop-unchanged` na eBGP Spine Leafy kierują tunele na Spine, który nie ma ani `interface nve1`, ani tego Router MAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego fabriki eBGP z unikalnymi ASN per Leaf psują `route-target both auto` w NX-OS?',
          a: 'B1-B2: `route-target auto` buduje Route Target z lokalnego BGP ASN przełącznika, więc Leafy w różnych AS generują niezgodne RT. Szczegóły Senior: Leaf-1 w AS `65101` wylicza `RT:65101:10010`, a Leaf-2 w AS `65102` wylicza `RT:65102:10010`. Dopasowanie RT wymaga dokładnej równości, dlatego Leafy odrzucają nawzajem swoje trasy — wymagane są jawne wspólne RT np. `65000:10010`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie dwie opcje BGP są wymagane, gdy wszystkie Leafy dzielą jeden eBGP ASN (`65100`), a przełączniki Spine mają osobny (`65200`)?',
          a: 'B1-B2: Spine potrzebuje `disable-peer-as-check`, a Leafy potrzebują `allowas-in`, aby akceptować trasy zawierające ich własny ASN. Szczegóły Senior: Ponieważ każda aktualizacja z Leaf-1 przechodzi przez `AS 65200` z `65100` w `AS_PATH`, Spine może wstrzymać wysyłkę do kolejnego sąsiada `AS 65100` bez `disable-peer-as-check`, a odbierające Leafy odrzucają swój ASN domyślnie bez `allowas-in 1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównując iBGP EVPN na OSPF/IS-IS z eBGP EVPN na underlay eBGP, jaki kompromis operacyjny decyduje o wyborze w dużym przedsiębiorstwie?',
          a: 'B1-B2: iBGP EVPN zachowuje automatyczne RT i brak `allowas-in`, natomiast eBGP EVPN przyciąga zespoły standaryzujące cały fabric na jednym protokole (BGP). Szczegóły Senior: iBGP EVPN nad IGP eliminuje ręczne szablony RT (`auto` działa natywnie), pułapki `next-hop-unchanged` i `allowas-in` oraz oddziela szybką konwergencję underlay od overlay. eBGP EVPN usuwa IGP, kosztem jawnych RT (unique-AS) lub dyscypliny anty-pętlowej (shared-AS).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Budowa overlay eBGP EVPN oraz weryfikacja `next-hop-unchanged`',
        objectives: [
          'Porównać Unique-AS eBGP (jawne RT) z zachowaniem iBGP RR',
          'Zaobserwować i naprawić domyślne przepisywanie Next-Hop przez Spine eBGP'
        ],
        steps: [
          'Skonfiguruj Spine-1 w AS `65200`, Leaf-1 w AS `65101` oraz Leaf-2 w AS `65102` z `ebgp-multihop 2` na Loopback0 i `retain route-target all` na Spine-1.',
          'Ustaw jawne `route-target both 65000:10010` na obu Leafach; sprawdź Leaf-2 przed dodaniem `next-hop-unchanged` i potwierdź niedziałający Next-Hop `10.255.0.101`.',
          'Dodaj `next-hop-unchanged` na Spine-1, odśwież BGP i potwierdź, że Leaf-2 instaluje MAC/IP Leaf-1 z Next-Hop `10.255.0.11`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. evpn5d2b-cp-underlay-vs-overlay-bgp
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-underlay-vs-overlay-bgp',
    {
      title: 'Розділення Underlay та Overlay BGP: піринг Loopback0, стійкість до відмови лінку й ECMP',
      designBrief:
        'Зрозумійте, чому overlay-сесії EVPN ОБОВʼЯЗКОВО мають ініціюватися з Loopback0 замість фізичних лінків Spine-Leaf, і як декупінг запобігає скиданню тисяч маршрутів при флапі одного лінку.',
      overview:
        'Фундаментальне правило архітектури VXLAN BGP EVPN — **суворе розмежування IP underlay та MP-BGP EVPN overlay**. Underlay (OSPF, IS-IS або eBGP на `/31` point-to-point лінках) відповідає лише за звʼязність `/32` Loopback-адрес і симетричний **ECMP** по всіх аплінках до Spine. Сесія EVPN overlay **завжди** встановлюється між `Loopback0` на Leaf і `Loopback0` на Spine (`update-source loopback0` плюс `ebgp-multihop 2` для eBGP). При падінні фізичного лінку Leaf-до-Spine underlay виключає цей `/31` за мілісекунди, поки `Loopback0` залишається доступним через паралельні шляхи—і сесія EVPN узагалі не переривається.',
      keyConcepts: [
        {
          term: 'Чому сесії overlay ніколи не будують на фізичних інтерфейсах `/31`',
          detail: 'У фабриці з паралельними лінками Leaf-до-Spine (наприклад, 2x 100G або ECMP через кілька Spine) привʼязка EVPN до фізичного `/31` робить усю сесію залежною від одного трансивера. Флап волокна скидає EVPN і змушує перезавантажувати всі таблиці попри наявність робочих шляхів.'
        },
        {
          term: 'Розділення двох Loopback: Control-Plane (`lo0`) проти NVE VTEP (`lo1`)',
          detail: 'Найкраща практика використовує **Loopback0** (`/32`) для BGP Router-ID і EVPN-пірингу, а **Loopback1** (`/32`, плюс вторинний anycast VIP для vPC) як `source-interface` NVE. Це ізолює унікальну адресацію BGP від механізмів anycast VTEP у vPC.'
        },
        {
          term: 'Запобігання циклічним залежностям Underlay-Overlay',
          detail: 'Overlay BGP працює поверх досяжності Loopback0 з underlay (`OSPF`/`IS-IS` або `underlay eBGP IPv4`). Ніколи не оголошуйте Loopback0/Loopback1 в EVPN Type 5 і не робіть `redistribute` між EVPN та underlay IGP—це породжує рекурсивні петлі (`%BGP-4-RECURSION`)!'
        }
      ],
      architectureDetails: [
        {
          title: 'Underlay eBGP + Overlay eBGP проти Underlay IGP + Overlay iBGP',
          detail: 'У дизайні **Underlay eBGP** на `/31` + **Overlay eBGP** на Loopback0 один процес BGP веде `ipv4 unicast` на фізичних сусідах `/31` і `l2vpn evpn` на сусідах `Loopback0` (`ebgp-multihop 2`). Ізоляція двох груп сусідів гарантує, що флап `/31` не скидає EVPN за наявності альтернативного ECMP-шляху.'
        },
        {
          title: 'Налаштування BFD без розхитування overlay',
          detail: 'Запускайте швидкий **BFD** (наприклад, `50ms x 3`) на фізичних лінках underlay (або інтерфейсах IGP) для субсекундного обходу збоїв. Уникайте надто жорстких таймерів BFD на багатохопових Loopback-сесіях overlay, щоб коротке перемикання underlay не розірвало BGP EVPN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не допускайте витоку `Loopback0`/`Loopback1` у VRF орендаря чи EVPN Type 5 і не прописуйте статичні `/32` маршрути до Loopback всупереч IGP/eBGP—статична привʼязка ламає ECMP failover і створює blackhole.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Переводьте EVPN-сесії на `Loopback0` по одному Spine, поки резервний Spine тримає повний стан EVPN; збережіть `checkpoint pre-loopback-peering` перед зміною `update-source` чи `ebgp-multihop`.'
        },
          'Відкат (rollback): поверніть лише змінену політику або налаштування overlay L2VPN EVPN, щоб андерлейна зв’язність IPv4 залишалася стабільною.'
        ],
      cliTitles: [
        'Чисте розділення Underlay OSPF та Overlay iBGP на Loopback0 у NX-OS (Simulated evidence)',
        'Перевірка досяжності Underlay ECMP до Loopback сусіда та NVE VTEP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.255.0.101` і `show ip route 10.255.1.12` показують кілька рівноцінних шляхів underlay (`ubest/mbest`), а `show bgp l2vpn evpn summary` зберігає неперервний час сесії `Established` попри флапи окремих фізичних лінків.',
      comparisonTable: {
        title: 'Піринг EVPN на фізичних інтерфейсах проти розділеного пірингу на Loopback0',
        headers: ['Операційний сценарій', 'EVPN на фізичному `/31`', 'EVPN на Loopback0 (Рекомендовано)'],
        rows: [
          ['Паралельні лінки Leaf-Spine (2x100G)', 'Падіння одного лінку рве сесію BGP', 'Сесія безперервно працює по 2-му лінку'],
          ['Вимога `ebgp-multihop`', 'Не потрібно (`TTL=1`)', 'Потрібно для eBGP (`ebgp-multihop 2`)'],
          ['Окремий NVE VTEP (`lo1`)', 'Часто змішується з IP інтерфейсів', 'Чіткий поділ (`lo0` BGP проти `lo1` VTEP)'],
          ['Взаємодія з BFD', 'Флап лінку одразу скидає EVPN', 'Underlay BFD перемикає шлях без шторму EVPN'],
          ['Масштабованість і шаблонізація', 'Різні адреси на кожному порту', 'Єдиний уніфікований шаблон на всю фабрику']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія eBGP EVPN між `Loopback0` Leaf і Spine зависає в `Idle` або `Active`, хоча `ping` між Loopback проходить',
          causes: [
            'Пропущено `ebgp-multihop 2` (типовий eBGP TTL=1 або перевірка прямого підключення відкидають пакети до Loopback0).',
            'На одній стороні забуто `update-source loopback0`, тож TCP SYN іде з фізичного `/31` IP.'
          ],
          resolution: [
            'Налаштуйте і `update-source loopback0`, і `ebgp-multihop 2` на обох сторонах.',
            'Перевірте `ping 10.255.0.101 source-interface loopback0` та `show bgp l2vpn evpn neighbors`.'
          ]
        },
        {
          symptom: 'BGP-сесія EVPN переривається щоразу, коли падає один із двох паралельних 100G-лінків до Spine-1',
          causes: [
            'Сусід overlay BGP налаштований на фізичний `/31` IP замість `Loopback0`.',
            'У таблиці underlay бракувало ECMP-шляху до `Loopback0` через другий фізичний лінк.'
          ],
          resolution: [
            'Перенесіть EVPN-піринг виключно на адреси `Loopback0`, оголошені в underlay.',
            'Переконайтеся, що `show ip route <spine-lo0>` показує кілька ECMP next-hop.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому сесії BGP EVPN overlay мають будуватися між `Loopback0`, а не фізичними `/31` інтерфейсами Leaf-Spine?',
          a: 'B1-B2: Loopback лишається піднятим, доки існує хоча б один фізичний шлях до комутатора, тому падіння одного кабелю не скидає всю сесію EVPN. Деталі Senior: За наявності паралельних аплінків або альтернативних маршрутів ECMP `Loopback0` залишається досяжним в underlay при відмові порту чи оптики. Піринг на `/31` привʼязує тисячі маршрутів до одного лінку, провокуючи зайві розриви BGP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо у промислових дизайнах Nexus EVPN розділяють `Loopback0` (BGP RID/піринг) і `Loopback1` (джерело NVE VTEP)?',
          a: 'B1-B2: Розділення BGP і NVE на різні loopback не дає вимогам anycast VTEP для vPC заважати унікальним IP-адресам пірингу BGP. Деталі Senior: Кожен комутатор потребує унікального BGP `router-id` та адреси пірингу (`Loopback0`), тоді як пара vPC Leaf ділить спільний вторинний Anycast VTEP IP на `Loopback1` (`interface nve1 -> source-interface loopback1`). Розділення зберігає незалежну адресацію.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що зламається, якщо випадково редистрибувати `Loopback1` (NVE VTEP IP) у VRF орендаря або EVPN Type 5?',
          a: 'B1-B2: Виникне рекурсивна петля маршрутизації, бо VTEP намагатиметься дістатися власної кінцевої точки тунелю всередині самого тунелю. Деталі Senior: `/32` loopback-адреси VTEP мають бути **лише в глобальній/дефолтній таблиці underlay**. Поява IP віддаленого VTEP усередині оверлею змушує рекурсивний пошук зациклити інкапсуляцію й відкинути трафік.',
          difficulty: 'Senior'
        },
        {
          q: 'У фабриці з eBGP-underlay і eBGP-overlay, як не допустити, щоб спрацювання BFD на одному лінку розривало сесію overlay BGP?',
          a: 'B1-B2: Вмикайте швидкий BFD лише на фізичних `/31` сесіях underlay, а сесії overlay на `Loopback0` тримайте без агресивних таймерів BFD. Деталі Senior: Underlay BFD спрацює за ~150 мс і прибере впалий `/31` next-hop, поки багатогопова сесія `Loopback0` продовжить працювати через вцілілі ECMP-шляхи. Лише повна втрата всіх шляхів до Spine має завершувати overlay-сесію.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка виживання Overlay під час відмови одного лінку Underlay',
        objectives: [
          'Налаштувати розділені `Loopback0` (BGP) та `Loopback1` (NVE VTEP) в underlay',
          'Переконатися, що вимкнення одного з паралельних лінків Leaf-до-Spine залишає EVPN BGP у стані `Established`'
        ],
        steps: [
          'Налаштуйте на Leaf-1 два паралельні лінки (`Eth1/49`, `Eth1/50`) до Spine-1 в OSPF area 0, плюс `Loopback0` (`10.255.0.11/32`) і `Loopback1` (`10.255.1.11/32`).',
          'Підніміть iBGP EVPN між `Loopback0` Leaf-1 і Spine-1 та перевірте `show ip route 10.255.0.101` (2 шляхи ECMP).',
          'Вимкніть `Eth1/49`, простежте миттєве оновлення OSPF і підтвердьте в `show bgp l2vpn evpn summary`, що лічильник скидів сесії BGP не змінився.'
        ]
      }
    },
    {
      title: 'Rozdzielenie Underlay i Overlay BGP: peering Loopback0, odporność na awarię łącza i ECMP',
      designBrief:
        'Wyjaśnij, dlaczego sesje BGP EVPN overlay MUSZĄ startować z Loopback0 zamiast fizycznych łączy Spine-Leaf i jak separacja zapobiega resetowaniu tysięcy tras przy pojedynczym flapie.',
      overview:
        'Fundamentalną zasadą architektury VXLAN BGP EVPN jest **ścisłe rozdzielenie IP underlay oraz MP-BGP EVPN overlay**. Underlay (OSPF, IS-IS lub eBGP na łączach punkt-punkt `/31`) służy wyłącznie do ogłaszania osiągalności `/32` interfejsów Loopback oraz zapewnienia symetrycznego **ECMP** po wszystkich uplinkach do Spine. Sesja EVPN overlay **zawsze** zestawia się między `Loopback0` na Leafie i `Loopback0` na Spine (`update-source loopback0` plus `ebgp-multihop 2` w eBGP). Gdy fizyczne łącze Leaf-Spine ulegnie awarii, underlay usuwa `/31` w milisekundy, podczas gdy `Loopback0` pozostaje osiągalny przez równoległe ścieżki — a sesja EVPN nawet nie mrugnie.',
      keyConcepts: [
        {
          term: 'Dlaczego sesji overlay nigdy nie zestawia się na fizycznych `/31`',
          detail: 'W fabricu z równoległymi łączami Leaf-Spine (np. 2x 100G lub ECMP przez wiele Spine) peering EVPN po fizycznym `/31` uzależnia całą sesję od jednego modułu optycznego. Zanik sygnału zrywa EVPN i wymusza pełne wycofanie/przeliczenie tras mimo dostępnych ścieżek zapasowych.'
        },
        {
          term: 'Separacja dwóch Loopbacków: Control Plane (`lo0`) vs NVE VTEP (`lo1`)',
          detail: 'Najlepsza praktyka wykorzystuje **Loopback0** (`/32`) dla BGP Router-ID i peeringu EVPN oraz **Loopback1** (`/32`, plus dodatkowy anycast VIP dla vPC) jako `source-interface` NVE. Oddziela to unikalną adresację BGP od wymogów anycast VTEP w vPC.'
        },
        {
          term: 'Zapobieganie cyklicznym zależnościom Underlay-Overlay',
          detail: 'Overlay BGP działa w oparciu o osiągalność Loopback0 z underlay (`OSPF`/`IS-IS` lub `underlay eBGP IPv4`). Nigdy nie ogłaszaj Loopback0/Loopback1 w EVPN Type 5 ani nie stosuj `redistribute` między EVPN a IGP underlay — wywołuje to rekurencyjne pętle (`%BGP-4-RECURSION`)!'
        }
      ],
      architectureDetails: [
        {
          title: 'Underlay eBGP + Overlay eBGP vs Underlay IGP + Overlay iBGP',
          detail: 'W modelu **Underlay eBGP** na `/31` + **Overlay eBGP** na Loopback0 jeden proces BGP obsługuje `ipv4 unicast` na fizycznych sąsiadach `/31` oraz `l2vpn evpn` na sąsiadach `Loopback0` (`ebgp-multihop 2`). Rozdzielenie sąsiadów gwarantuje, że flap `/31` nie zerwie sesji EVPN, dopóki istnieje ścieżka ECMP.'
        },
        {
          title: 'Strojenie BFD bez oscylacji overlay',
          detail: 'Uruchamiaj agresywny **BFD** (np. `50ms x 3`) na fizycznych łączach underlay (lub interfejsach IGP) dla subsekundowej konwergencji ścieżki. Unikaj zbyt krótkich timerów BFD na wieloskokowych sesjach Loopback overlay, aby chwilowe przełączenie underlay nie zrywało BGP EVPN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dopuszczaj do wycieku `Loopback0`/`Loopback1` do VRF tenanta ani EVPN Type 5 i nie dodawaj statycznych tras `/32` nadpisujących IGP/eBGP dla Loopbacków — statyczne przypięcie niszczy ECMP failover i grozi blackholem.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przenoś sesje EVPN na `Loopback0` po jednym Spine naraz, gdy drugi Spine utrzymuje pełny stan EVPN; wykonaj `checkpoint pre-loopback-peering` przed zmianą `update-source` czy `ebgp-multihop`.'
        },
          'Wycofanie (rollback): cofnij wyłącznie zmienioną politykę lub konfigurację overlay L2VPN EVPN, zachowując ciągłość osiągalności warstwy podkładowej IPv4.'
        ],
      cliTitles: [
        'Czysta separacja Underlay OSPF oraz Overlay iBGP na Loopback0 w NX-OS (Simulated evidence)',
        'Weryfikacja osiągalności Underlay ECMP do Loopbacków sąsiada i NVE VTEP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.255.0.101` oraz `show ip route 10.255.1.12` pokazują wiele równokosztowych ścieżek underlay (`ubest/mbest`), podczas gdy `show bgp l2vpn evpn summary` zachowuje nieprzerwany stan `Established` mimo awarii pojedynczych łączy fizycznych.',
      comparisonTable: {
        title: 'Peering EVPN na interfejsach fizycznych vs odseparowany peering na Loopback0',
        headers: ['Scenariusz operacyjny', 'EVPN na fizycznym `/31`', 'EVPN na Loopback0 (Zalecane)'],
        rows: [
          ['Równoległe łącza Leaf-Spine (2x100G)', 'Awaria jednego łącza zrywa sesję BGP', 'Sesja działa nieprzerwanie po 2. łączu'],
          ['Wymóg `ebgp-multihop`', 'Niewymagany (`TTL=1`)', 'Wymagany dla eBGP (`ebgp-multihop 2`)'],
          ['Osobny NVE VTEP (`lo1`)', 'Często mieszany z IP interfejsów', 'Czysty podział (`lo0` BGP vs `lo1` VTEP)'],
          ['Interakcja z BFD', 'Flap łącza od razu resetuje EVPN', 'Underlay BFD przełącza trasę bez szumu EVPN'],
          ['Skala i spójność szablonów', 'Różne adresy na każdym porcie', 'Jednolity szablon na cały fabric']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja eBGP EVPN między `Loopback0` Leafu i Spine tkwi w `Idle` lub `Active`, mimo że ping między Loopbackami działa',
          causes: [
            'Brak `ebgp-multihop 2` (domyślne eBGP TTL=1 lub sprawdzenie połączenia bezpośredniego odrzuca pakiety do Loopback0).',
            'Po jednej stronie pominięto `update-source loopback0`, więc BGP TCP SYN wychodzi z fizycznego IP `/31`.'
          ],
          resolution: [
            'Skonfiguruj zarówno `update-source loopback0`, jak i `ebgp-multihop 2` po obu stronach.',
            'Zweryfikuj `ping 10.255.0.101 source-interface loopback0` i `show bgp l2vpn evpn neighbors`.'
          ]
        },
        {
          symptom: 'Sesja EVPN BGP resetuje się za każdym razem, gdy spada jedno z dwóch równoległych łączy 100G do Spine-1',
          causes: [
            'Sąsiad overlay BGP był skonfigurowany na fizycznym IP `/31` zamiast `Loopback0`.',
            'W tabeli underlay brakowało ścieżki ECMP do `Loopback0` przez drugie łącze fizyczne.'
          ],
          resolution: [
            'Przenieś peering EVPN wyłącznie na adresy `Loopback0` ogłaszane w underlay.',
            'Potwierdź, że `show ip route <spine-lo0>` pokazuje wiele next-hopów ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego sesje BGP EVPN overlay powinny zestawiać się z `Loopback0`, a nie z fizycznych interfejsów `/31` Leaf-Spine?',
          a: 'B1-B2: Loopback pozostaje aktywny tak długo, jak istnieje choć jedna fizyczna ścieżka do przełącznika, dzięki czemu awaria jednego kabla nie zrywa całej sesji EVPN. Szczegóły Senior: Przy równoległych uplinkach lub zapasowych trasach ECMP `Loopback0` pozostaje osiągalny w underlay podczas awarii portu czy optyki. Peering po `/31` wiąże wszystkie trasy EVPN z jednym łączem, wywołując zbędne flapy BGP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego produkcyjne projekty Nexus EVPN rozdzielają `Loopback0` (BGP RID/peering) od `Loopback1` (źródło NVE VTEP)?',
          a: 'B1-B2: Rozdzielenie BGP i NVE na osobne loopbacki sprawia, że wymogi anycast VTEP w vPC nie kolidują z unikalnymi adresami IP peeringu BGP. Szczegóły Senior: Każdy przełącznik potrzebuje unikalnego BGP `router-id` oraz IP peeringowego (`Loopback0`), podczas gdy para vPC Leaf współdzieli identyczny wtórny Anycast VTEP IP na `Loopback1` (`interface nve1 -> source-interface loopback1`). Separacja utrzymuje jednoznaczną adresację.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się zepsuje, jeśli przypadkowo zredystrybuujesz `Loopback1` (NVE VTEP IP) do VRF tenanta lub EVPN Type 5?',
          a: 'B1-B2: Powstanie rekurencyjna pętla routingu, ponieważ VTEP spróbuje osiągnąć własny punkt końcowy tunelu wewnątrz samego tunelu. Szczegóły Senior: Adresy `/32` VTEP muszą istnieć **wyłącznie w globalnej/domyślnej tablicy routingu underlay**. Nauka IP zdalnego VTEP wewnątrz overlay powoduje zapętlenie rekurencyjnego wyszukiwania i natychmiastowe odrzucanie pakietów.',
          difficulty: 'Senior'
        },
        {
          q: 'W fabricu eBGP-underlay + eBGP-overlay jak zapobiec temu, aby zadziałanie BFD na pojedynczym łączu nie zrywało sesji overlay BGP?',
          a: 'B1-B2: Uruchom BFD wyłącznie na sesjach underlay `/31`, a sesje overlay na `Loopback0` utrzymuj bez agresywnych timerów BFD. Szczegóły Senior: Underlay BFD reaguje w ~150 ms i usuwa uszkodzony next-hop `/31`, podczas gdy wieloskokowa sesja overlay `Loopback0` kontynuuje pracę po ocalałych ścieżkach ECMP. Dopiero utrata wszystkich ścieżek do Spine powinna zakończyć sesję overlay.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dowód przetrwania Overlay podczas awarii pojedynczego łącza Underlay',
        objectives: [
          'Skonfigurować osobne `Loopback0` (BGP) i `Loopback1` (NVE VTEP) w underlay',
          'Potwierdzić, że wyłączenie jednego z równoległych łączy Leaf-Spine utrzymuje EVPN BGP w stanie `Established`'
        ],
        steps: [
          'Skonfiguruj na Leaf-1 dwa równoległe łącza (`Eth1/49`, `Eth1/50`) do Spine-1 w OSPF area 0 oraz `Loopback0` (`10.255.0.11/32`) i `Loopback1` (`10.255.1.11/32`).',
          'Zestaw iBGP EVPN między `Loopback0` Leaf-1 i Spine-1 oraz potwierdź w `show ip route 10.255.0.101` 2 ścieżki ECMP.',
          'Wyłącz `Eth1/49`, zaobserwuj natychmiastowe usunięcie ścieżki przez OSPF i potwierdź w `show bgp l2vpn evpn summary`, że licznik resetów sesji BGP pozostał bez zmian.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. evpn5d2b-cp-nexthop-recursive
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-nexthop-recursive',
    {
      title: 'Поведінка BGP Next-Hop в EVPN, рекурсивний пошук VTEP і збої Adj-RIB-In проти Bestpath',
      designBrief:
        'Простежте, як NX-OS перевіряє EVPN BGP Next-Hop у таблиці маршрутизації underlay, чому недосяжний `/32` VTEP блокує bestpath в Adj-RIB-In і як рекурсія NVE формує апаратний ECMP.',
      overview:
        'Кожен маршрут EVPN (Types 1, 2, 3 і 5) несе BGP Next-Hop, що вказує на **NVE VTEP `/32` IP** вихідного Leaf (зазвичай `Loopback1`). Перш ніж BGP у NX-OS обере шлях як `best` (`*>`), імпортує його в `l2route` чи VRF, або створить тунельну суміжність NVE, він виконує **перевірку досяжності Next-Hop у глобальній таблиці underlay (`default` VRF RIB)**. Якщо `/32` віддаленого VTEP відсутній в OSPF, IS-IS чи underlay eBGP, маршрут тихо лежить у BGP `Adj-RIB-In` із позначкою **inaccessible** (без прапорця `>`) і **ніколи** не потрапляє до пересилання!',
      keyConcepts: [
        {
          term: 'Крок 1 вибору BGP Bestpath: досяжність Next-Hop',
          detail: 'Перше правило придатності в BGP bestpath вимагає, щоб `NEXT_HOP` був досяжним у `default` VRF RIB underlay. Маршрут EVPN, чий VTEP IP відсутній у `show ip route <vtep-ip>`, показується в `show bgp l2vpn evpn` без `>` (`inaccessible`) і не бере участі в імпорті або відбитті.'
        },
        {
          term: 'Рекурсивний пошук до Underlay ECMP',
          detail: 'Коли Leaf інсталює `10.10.20.0/24` (Type 5) через Next-Hop `10.255.1.12` (віддалений Loopback1), VRF FIB зберігає рекурсивне посилання на `10.255.1.12` у таблиці `default`. Апаратне забезпечення автоматично розкладає `10.255.1.12` по всіх активних ECMP-аплінках Spine.'
        },
        {
          term: 'Досяжність Control Plane проти досяжності VTEP Data Plane',
          detail: 'Оскільки `Loopback0` (BGP-піринг) і `Loopback1` (джерело NVE VTEP) — два окремі `/32` префікси, Leaf може мати цілком справну `Established` сесію BGP зі Spine (`Loopback0`), але не мати маршруту до `Loopback1` віддаленого Leaf—отримуючи маршрути, які всі провалюють перевірку Next-Hop!'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому недосяжний Next-Hop блокує й Route Reflection',
          detail: 'Навіть Spine Route Reflector перевіряє досяжність Next-Hop перед вибором `best` і відбиттям! Якщо Spine втрачає underlay-маршрут до `Loopback1` Leaf-1 (`10.255.1.11`)—наприклад, `Loopback1` забули додати в OSPF—Spine позначає маршрути Leaf-1 як `inaccessible` і **відмовляється відбивати** їх до Leaf-2!'
        },
        {
          title: 'Тригер створення сусіда NVE (`show nve peers`)',
          detail: 'NX-OS створює запис сусіда `nve1` для `10.255.1.12` лише після того, як маршрут EVPN Type 3 (IMET) або Type 2/5 із валідним `ENCAP:8` і досяжним Next-Hop `10.255.1.12` пройде імпорт. Недосяжний Next-Hop залишає `show nve peers` порожнім навіть при `Established` BGP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не фільтруйте `/32` Loopback-адреси надто вузькими prefix-list в underlay і не агрегуйте діапазон `Loopback1` у грубий `/24`—агрегація маскує асиметричні відмови VTEP і ламає маршрутизацію `/32` vPC anycast VIP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'При коригуванні prefix-list чи правил IGP `passive-interface` для `Loopback1` одразу перевіряйте `show ip route <vtep-ip>` на кожному Spine і Leaf; тримайте `checkpoint pre-underlay-lo1` для миттєвого `rollback running-config checkpoint pre-underlay-lo1`.'
        }
      ],
      cliTitles: [
        'Діагностика недосяжного Next-Hop у EVPN Adj-RIB-In (Simulated evidence)',
        'Виправлення відсутнього оголошення NVE Loopback1 в underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Щойно `10.255.1.12/32` оголошено в underlay, `show bgp l2vpn evpn 10.10.20.10` переходить із `(inaccessible)` у `*>i` із коректною метрикою IGP/underlay, а `show nve peers` піднімає сусіда `10.255.1.12` у стан `Up`.',
      troubleshooting: [
        {
          symptom: 'Маршрути EVPN присутні в `show bgp l2vpn evpn` без `>` (`*>i`) із позначкою `(inaccessible)` біля IP віддаленого VTEP',
          causes: [
            'NVE `Loopback1` `/32` віддаленого Leaf не був оголошений у процес underlay OSPF/IS-IS/eBGP.',
            'Prefix-list або `distribute-list` в underlay заблокував `/32` хостові маршрути між Pod.'
          ],
          resolution: [
            'Перевірте `show ip route <remote-vtep-ip>` у VRF `default` як на Spine RR, так і на приймаючому Leaf.',
            'Додайте `Loopback1` (і вторинний vPC Anycast VTEP IP) у протокол маршрутизації underlay та переконайтеся в поверненні `*>`.'
          ]
        },
        {
          symptom: 'Leaf-1 успішно передає маршрути на Spine RR, але Spine RR не відбиває жодного маршруту Leaf-1 до Leaf-2',
          causes: [
            'Сам Spine RR не має underlay-маршруту до `Loopback1` Leaf-1 (`NVE` Next-Hop), тому позначає його маршрути як `inaccessible` і не може обрати `best` для відбиття.',
            'Фільтр на Spine RR пропустив підмережу `Loopback0`, але заблокував підмережу `Loopback1`.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn` на Spine RR і перевірте наявність `(inaccessible)` та відсутність `>` на записах Leaf-1.',
            'Відновіть досяжність в underlay від Spine RR до всіх NVE IP `Loopback1` на Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому маршрут EVPN може відображатися в `show bgp l2vpn evpn`, але ніколи не потрапляти до VRF RIB чи `l2route`?',
          a: 'B1-B2: Якщо BGP не може досягти IP Next-Hop віддаленого VTEP у таблиці маршрутизації underlay, маршрут позначається як недосяжний і не виграє bestpath. Деталі Senior: BGP вимагає, щоб `MP_REACH_NLRI` Next-Hop (`Loopback1` NVE IP) розвʼязувався у VRF `default` до визнання шляху придатним (`>`). Навіть при здоровій сесії `Loopback0` брак `Loopback1` в OSPF/IS-IS/eBGP тримає маршрут у `Adj-RIB-In` зі статусом `(inaccessible)`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи відмовиться Spine Route Reflector відбивати EVPN-маршрути, якщо в нього самого немає маршруту underlay до `Loopback1` Leaf?',
          a: 'B1-B2: Так—Route Reflector відбиває лише власні найкращі шляхи (`best`), а недосяжний Next-Hop провалює bestpath і на Spine. Деталі Senior: Відбиття за RFC 4456 працює суворо з bestpath у таблиці RR. Якщо Spine RR не має маршруту в `default` RIB до NVE VTEP IP Leaf-1, він позначає ці записи `(inaccessible)` і не відбиває їх жодному іншому Leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як рекурсивний пошук Next-Hop забезпечує VXLAN ECMP без зміни маршрутів EVPN під час флапу лінку Spine?',
          a: 'B1-B2: EVPN спрямовує маршрути на `/32` Loopback віддаленого VTEP, а underlay динамічно балансує цей `/32` по всіх робочих лінках Spine. Деталі Senior: В NX-OS EVPN програмує рекурсивну суміжність (`Prefix -> VTEP /32 -> Underlay ECMP Group`). При втраті одного лінку Spine underlay за мілісекунди оновлює групу ECMP для `VTEP /32`, не чіпаючи control plane BGP EVPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться в парі vPC Anycast VTEP, якщо спільний вторинний IP на `Loopback1` зникне з OSPF за наявності основного IP `Loopback1`?',
          a: 'B1-B2: Маршрути для vPC-портів, оголошені зі спільним вторинним Anycast VTEP Next-Hop, стануть недосяжними по всій фабриці. Деталі Senior: У vPC EVPN маршрути Type 2/3/5 для vPC-хостів несуть як Next-Hop спільний вторинний Anycast VTEP `/32`. Якщо prefix-list пропускає основні `Loopback1` (`10.255.1.11/32`), але фільтрує спільний VIP (`10.255.1.99/32`), orphan-порти працюватимуть, а всі vPC-хости впадуть у blackhole.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика EVPN Inaccessible Next-Hop і рекурсивного ECMP',
        objectives: [
          'Побачити, як втрата `Loopback1` в underlay робить маршрути EVPN недійсними попри `Established` BGP',
          'Простежити рекурсію від VRF FIB -> NVE VTEP -> Underlay ECMP'
        ],
        steps: [
          'Приберіть `ip router ospf UNDERLAY area 0.0.0.0` з `Loopback1` (`10.255.1.12/32`) на Leaf-2, залишивши `Loopback0` в OSPF.',
          'Перевірте `show bgp l2vpn evpn` на Spine-1 і Leaf-1: підтвердьте, що BGP лишається `Established`, а маршрути Leaf-2 стають `(inaccessible)` без `>` і зникають з `l2route` та VRF RIB.',
          'Поверніть `Loopback1` в OSPF, перевірте ECMP у `show ip route 10.255.1.12` і стан `Up` у `show nve peers`.'
        ]
      }
    },
    {
      title: 'Zachowanie BGP Next-Hop w EVPN, rekurencyjne wyszukiwanie VTEP oraz awarie Adj-RIB-In vs Bestpath',
      designBrief:
        'Prześledź, jak NX-OS weryfikuje EVPN BGP Next-Hop w tablicy underlay, dlaczego nieosiągalne `/32` VTEP blokuje bestpath w Adj-RIB-In oraz jak rekurencja NVE tworzy sprzętowy ECMP.',
      overview:
        'Każda trasa EVPN (Types 1, 2, 3 i 5) przenosi BGP Next-Hop wskazujący na **NVE VTEP `/32` IP** źródłowego Leafu (zwykle `Loopback1`). Zanim BGP w NX-OS wybierze ścieżkę jako `best` (`*>`), zaimportuje ją do `l2route` lub VRF, albo utworzy tunel NVE, przeprowadza **test osiągalności Next-Hop w globalnej tablicy underlay (`default` VRF RIB)**. Jeśli `/32` zdalnego VTEP brakuje w OSPF, IS-IS lub underlay eBGP, trasa siedzi cicho w `Adj-RIB-In` oznaczona jako **inaccessible** (bez flagi `>`) i **nigdy** nie trafia do przekazywania!',
      keyConcepts: [
        {
          term: 'Krok 1 wyboru BGP Bestpath: osiągalność Next-Hop',
          detail: 'Pierwsza reguła kwalifikacji w BGP bestpath wymaga, aby `NEXT_HOP` był osiągalny w `default` VRF RIB underlay. Trasa EVPN bez wpisu w `show ip route <vtep-ip>` pojawia się w `show bgp l2vpn evpn` bez `>` (`inaccessible`) i jest całkowicie wykluczona z importu oraz odbicia.'
        },
        {
          term: 'Rekurencyjne wyszukiwanie do Underlay ECMP',
          detail: 'Gdy Leaf instaluje `10.10.20.0/24` (Type 5) przez Next-Hop `10.255.1.12` (zdalny Loopback1), VRF FIB zapisuje rekurencyjny wskaźnik do `10.255.1.12` w tablicy `default`. Sprzęt automatycznie rozkłada `10.255.1.12` na wszystkie aktywne uplinki ECMP do Spine.'
        },
        {
          term: 'Osiągalność Control Plane vs osiągalność VTEP Data Plane',
          detail: 'Ponieważ `Loopback0` (peering BGP) i `Loopback1` (źródło NVE VTEP) to dwa odrębne prefiksy `/32`, Leaf może mieć zdrową sesję `Established` ze Spine (`Loopback0`), nie mając trasy do `Loopback1` zdalnego Leafu — co daje odebrane trasy, z których każda odpada na teście Next-Hop!'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego nieosiągalny Next-Hop blokuje także Route Reflection',
          detail: 'Nawet Spine Route Reflector sprawdza osiągalność Next-Hop przed oznaczeniem ścieżki jako `best` i odbiciem! Jeśli Spine straci trasę underlay do `Loopback1` Leaf-1 (`10.255.1.11`) — np. `Loopback1` nie dodano do OSPF — Spine oznacza trasy Leaf-1 jako `inaccessible` i **odmawia ich odbicia** do Leaf-2!'
        },
        {
          title: 'Wyzwalacz utworzenia sąsiada NVE (`show nve peers`)',
          detail: 'NX-OS tworzy wpis sąsiada `nve1` dla `10.255.1.12` dopiero wtedy, gdy trasa EVPN Type 3 (IMET) lub Type 2/5 z poprawnym `ENCAP:8` i osiągalnym Next-Hop `10.255.1.12` przejdzie import. Nieosiągalny Next-Hop zostawia `show nve peers` puste mimo sesji `Established`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie filtruj `/32` Loopbacków zbyt restrykcyjnymi prefix-listami w underlay ani nie sumaryzuj zakresu `Loopback1` do `/24` — sumaryzacja maskuje asymetryczne awarie VTEP i psuje routing `/32` vPC anycast VIP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przy zmianie prefix-list lub reguł `passive-interface` w IGP dla `Loopback1` od razu weryfikuj `show ip route <vtep-ip>` na każdym Spine i Leafie; zachowaj `checkpoint pre-underlay-lo1` dla natychmiastowego `rollback running-config checkpoint pre-underlay-lo1`.'
        }
      ],
      cliTitles: [
        'Diagnostyka nieosiągalnego Next-Hop w EVPN Adj-RIB-In (Simulated evidence)',
        'Naprawa brakującego rozgłoszenia NVE Loopback1 w underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Po rozgłoszeniu `10.255.1.12/32` w underlay wpis `show bgp l2vpn evpn 10.10.20.10` zmienia stan z `(inaccessible)` na `*>i` z poprawną metryką IGP/underlay, a `show nve peers` podnosi sąsiada `10.255.1.12` do stanu `Up`.',
      troubleshooting: [
        {
          symptom: 'Trasy EVPN widnieją w `show bgp l2vpn evpn` bez `>` (`*>i`) z adnotacją `(inaccessible)` przy IP zdalnego VTEP',
          causes: [
            'NVE `Loopback1` `/32` zdalnego Leafu nigdy nie został ogłoszony w procesie underlay OSPF/IS-IS/eBGP.',
            'Prefix-list lub `distribute-list` w underlay zablokował trasy hostowe `/32` między podami.'
          ],
          resolution: [
            'Sprawdź `show ip route <remote-vtep-ip>` w VRF `default` zarówno na Spine RR, jak i na odbierającym Leafie.',
            'Dodaj `Loopback1` (oraz wtórny vPC Anycast VTEP IP) do protokołu routingu underlay i potwierdź powrót `*>`.'
          ]
        },
        {
          symptom: 'Leaf-1 poprawnie wysyła trasy do Spine RR, lecz Spine RR nie odbija żadnej trasy Leaf-1 do Leaf-2',
          causes: [
            'Sam Spine RR nie ma trasy underlay do `Loopback1` Leaf-1 (`NVE` Next-Hop), więc oznacza jego trasy jako `inaccessible` i nie wybiera bestpath do odbicia.',
            'Filtr na Spine RR przepuścił podsieć `Loopback0`, ale zablokował podsieć `Loopback1`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn` na Spine RR pod kątem wpisów `(inaccessible)` bez `>` dla Leaf-1.',
            'Przywróć osiągalność w underlay ze Spine RR do wszystkich NVE IP `Loopback1` Leafów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego trasa EVPN może pojawiać się w `show bgp l2vpn evpn`, ale nigdy nie trafić do VRF RIB ani `l2route`?',
          a: 'B1-B2: Jeśli BGP nie osiąga IP Next-Hop zdalnego VTEP w tablicy routingu underlay, trasa jest oznaczana jako nieosiągalna i nie wygrywa bestpath. Szczegóły Senior: BGP wymaga rozwiązania `MP_REACH_NLRI` Next-Hop (`Loopback1` NVE IP) w VRF `default`, zanim ścieżka zakwalifikuje się do bestpath (`>`). Nawet przy zdrowej sesji `Loopback0` brak `Loopback1` w OSPF/IS-IS/eBGP blokuje trasę w `Adj-RIB-In` jako `(inaccessible)`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy Spine Route Reflector również odmówi odbicia tras EVPN, jeśli sam nie ma trasy underlay do `Loopback1` Leafu?',
          a: 'B1-B2: Tak — Route Reflector odbija wyłącznie własne najlepsze ścieżki (`best`), a nieosiągalny Next-Hop przegrywa bestpath także na Spine. Szczegóły Senior: Odbijanie według RFC 4456 działa wyłącznie na wybranych trasach bestpath w tabeli RR. Jeśli Spine RR nie ma w `default` RIB wpisu do NVE VTEP IP Leafu, oznacza te trasy jako `(inaccessible)` i nie odbija ich dalej.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak rekurencyjne wyszukiwanie Next-Hop zapewnia ECMP w VXLAN bez zmian w trasach control plane EVPN podczas awarii łącza Spine?',
          a: 'B1-B2: EVPN kieruje trasy na `/32` Loopback zdalnego VTEP, a underlay dynamicznie rozkłada ten `/32` na działające łącza Spine. Szczegóły Senior: W NX-OS EVPN programuje rekurencyjne sąsiedztwo (`Prefix -> VTEP /32 -> Underlay ECMP Group`). Po awarii jednego łącza Spine underlay aktualizuje grupę ECMP dla `VTEP /32` w milisekundy, nie ruszając control plane BGP EVPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie w parze vPC Anycast VTEP, jeśli wspólny wtórny IP na `Loopback1` zniknie z OSPF przy obecnym głównym IP `Loopback1`?',
          a: 'B1-B2: Trasy dla portów vPC rozgłaszane ze wspólnym wtórnym Anycast VTEP Next-Hop staną się nieosiągalne w całym fabricu. Szczegóły Senior: W vPC EVPN trasy Type 2/3/5 dla hostów vPC używają wspólnego wtórnego Anycast VTEP `/32` jako BGP Next-Hop. Jeśli prefix-list przepuszcza główne `Loopback1` (`10.255.1.11/32`), ale filtruje wspólny VIP (`10.255.1.99/32`), porty orphan działają, a wszystkie hosty vPC wpadają w blackhole.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Śledzenie EVPN Inaccessible Next-Hop i rekurencyjnego ECMP',
        objectives: [
          'Zaobserwować, jak brak `Loopback1` w underlay unieważnia trasy EVPN mimo sesji `Established` BGP',
          'Prześledzić rekurencję sprzętową od VRF FIB -> NVE VTEP -> Underlay ECMP'
        ],
        steps: [
          'Usuń `ip router ospf UNDERLAY area 0.0.0.0` z `Loopback1` (`10.255.1.12/32`) na Leaf-2, zostawiając `Loopback0` w OSPF.',
          'Sprawdź `show bgp l2vpn evpn` na Spine-1 i Leaf-1: potwierdź, że BGP zostaje `Established`, a trasy Leaf-2 przechodzą w `(inaccessible)` bez `>` i znikają z `l2route` oraz VRF RIB.',
          'Przywróć `Loopback1` w OSPF, zweryfikuj ścieżki ECMP w `show ip route 10.255.1.12` oraz stan `Up` w `show nve peers`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. evpn5d2b-cp-local-learn-to-evpn
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-local-learn-to-evpn',
    {
      title: 'Ланцюжок поширення: Host MAC/ARP -> L2FM -> L2RIB -> BGP EVPN -> Віддалений FIB',
      designBrief:
        'Простежте точний міжпроцесний конвеєр NX-OS від первинного кадру чи ARP хоста через L2FM, ARP/HMM, L2RIB (l2route), BGP EVPN і до апаратних таблиць віддаленого VTEP.',
      overview:
        'Діагностика складних blackhole в EVPN вимагає знання, **який внутрішній процес NX-OS відповідає за кожен крок** поширення MAC/IP. На вихідному Leaf вхідний Ethernet-кадр або ARP запускає вивчення MAC у **L2FM (Layer 2 Forwarding Manager)** та привʼязку IP/ARP в **ARP / HMM (Host Mobility Manager)**. Обидва публікують записи L2/Host у **L2RIB (`l2route`)**—центрального брокера NX-OS між площиною даних і BGP. BGP EVPN забирає локальні записи з L2RIB, формує **Type 2 NLRI** з RD/RT/Extended Communities і передає через Spine RR на віддалені Leaf—де віддалений BGP записує їх у **віддалений L2RIB**, **L2FM/ARP** і таблиці **VRF URIB/FIB/NVE**.',
      keyConcepts: [
        {
          term: 'L2FM і HMM -> локальний експорт до L2RIB',
          detail: 'Коли сервер надсилає кадр у VLAN 10, `L2FM` вивчає `{MAC, Eth1/10, VLAN 10}` і записує MAC у `l2route` (`Prod: Local`). Коли сервер робить ARP до шлюзу, `ARP`/`HMM` звʼязує `{IP, MAC, SVI 10}` і передає запис MAC-IP (`Prod: HMM` або `Local`) до `l2route`.'
        },
        {
          term: 'L2RIB (`l2route`) як брокер control plane',
          detail: 'BGP ніколи не звертається напряму до апаратних таблиць MAC чи `L2FM`. `l2route` ізолює демони пересилання від BGP, відстежує номери послідовності (`Seq`), вирішує конфлікти local-проти-BGP (заморожуючи дублікати) і постачає BGP чисті події `{VNI, MAC, IP, Seq}`.'
        },
        {
          term: 'Зворотний конвеєр на віддаленому Leaf (BGP -> L2RIB / VRF RIB -> Hardware)',
          detail: 'На віддаленому Leaf BGP перевіряє Next-Hop і RT. При збігу L2VNI BGP передає `{MAC, Remote-VTEP-IP, L2VNI}` до `l2route` (`Prod: BGP`), програмуючи `L2FM` і `NVE`. При збігу L3VNI BGP записує `{IP/32, Remote-VTEP-IP, Router-MAC, L3VNI}` у **VRF BGP/URIB/FIB**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому MAC є в `show mac address-table`, але відсутній у `l2route`',
          detail: 'Якщо у VLAN відсутній `vn-segment <l2vni>`, в `interface nve1` немає `member vni <l2vni>`, або бракує `evpn -> vni <l2vni> l2`, `L2FM` вивчає MAC локально у VLAN, але `l2route` ніколи не реєструє його для експорту EVPN—ізолюючи хост на одному Leaf.'
        },
        {
          title: 'Host Mobility Manager (`HMM`) і `fabric forwarding` Anycast Gateway',
          detail: 'Під `interface vlan 10` директива `fabric forwarding mode anycast-gateway` реєструє SVI в `HMM`. Без неї (або без `feature fabric forwarding`) `HMM` не відстежує мобільність хостів `/32`, залишаючи застарілі записи після міграції VM.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не очищуйте `l2route` і не перезапускайте `l2fm`/`bgp` наосліп у проді для примусового перенавчання—це стирає активні привʼязки VM на Leaf і спричиняє масові відкликання Type 2 та лавину unknown-unicast.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Спершу локалізуйте зламаний етап (`L2FM` -> `HMM` -> `L2RIB` -> `BGP` -> `Remote L2RIB/FIB`) командами `show` лише для читання; зніміть `checkpoint pre-l2rib-fix` перед додаванням відсутніх директив `fabric forwarding` чи `member vni`.'
        },
          'Відкат (rollback): скасуйте зміни порту доступу чи приглушення на NVE й відновіть початковий checkpoint із перевіркою синхронізації L2RIB на сусідніх VTEP.'
        ],
      cliTitles: [
        'Трасування конвеєра на вихідному Leaf: L2FM -> ARP/HMM -> L2RIB -> BGP Advertised (Simulated evidence)',
        'Трасування конвеєра на віддаленому Leaf: BGP Received -> L2RIB / VRF RIB -> Hardware NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На вихідному Leaf `show l2route evpn mac-ip all` показує `Prod: HMM` (або `Local`), а `advertised-routes` містить Type 2 NLRI; на віддаленому Leaf `show l2route evpn mac all` показує `Prod: BGP` на `10.255.1.11`, а `show ip route vrf TENANT-A 10.10.10.5` вказує на `10.255.1.11` через `VNI 50001`.',
      comparisonTable: {
        title: 'Конвеєр поширення EVPN Control Plane у NX-OS (відповідальність за етапами)',
        headers: ['Етап', 'Підсистема / Таблиця NX-OS', 'Ключова команда діагностики', 'Типова причина збою'],
        rows: [
          ['1. Локальний L2', 'L2FM (`mac address-table`)', '`show mac address-table`', 'Порт down / хибний VLAN / блокування STP'],
          ['2. Локальний L3', 'ARP і HMM (`fabric forwarding`)', '`show ip arp` / `show hmm`', 'Пропущено `fabric forwarding mode anycast-gateway` або тихий хост'],
          ['3. Локальний брокер', 'L2RIB (`l2route`)', '`show l2route evpn mac-ip all`', 'Немає `vn-segment`, `member vni` або `evpn -> vni`'],
          ['4. Транзит фабрикою', 'BGP EVPN (`l2vpn evpn`)', '`show bgp l2vpn evpn`', 'Пропущено `send-community extended` або `retain route-target all`'],
          ['5. Віддалений інстал', 'Віддалений L2RIB / URIB / FIB', '`show ip route vrf` / `show forwarding`', 'Невідповідність RT, `(inaccessible)` Next-Hop або немає L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC хоста видно в `show mac address-table` на Leaf-1, але його немає в `show l2route evpn mac all`',
          causes: [
            'У VLAN 10 на Leaf-1 немає `vn-segment 10010`, або в `interface nve1` пропущено `member vni 10010` (чи `nve1` у `admin down`).',
            'На Leaf-1 відсутній блок `evpn -> vni 10010 l2`.'
          ],
          resolution: [
            'Перевірте `show nve vni 10010` (стан `Up`) і наявність `vn-segment 10010` під `vlan 10`.',
            'Додайте `evpn -> vni 10010 l2` із `rd auto` та `route-target export/import`, і перевірте появу запису в `show l2route evpn mac all`.'
          ]
        },
        {
          symptom: 'L2 MAC передається на віддалені Leaf, але маршрут `/32` MAC-IP не генерується в `l2route evpn mac-ip all`',
          causes: [
            'Хост передавав лише L2-кадри (без ARP/ND до SVI), або SVI `interface vlan 10` у стані `shutdown` / без `fabric forwarding mode anycast-gateway`.',
            'На SVI немає IP-адреси в підмережі хоста, тож ARP ігнорується.'
          ],
          resolution: [
            'Переконайтеся, що `show interface vlan 10` у стані `up/up` і містить `fabric forwarding mode anycast-gateway`.',
            'Перевірте `show ip arp vrf TENANT-A` або пропінгуйте хост із SVI Leaf для заповнення ARP/HMM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку роль виконує `L2RIB` (`l2route`) у Cisco NX-OS BGP EVPN?',
          a: 'B1-B2: `L2RIB` — це внутрішня таблиця NX-OS, що передає оновлення MAC та MAC/IP між процесами комутації (`L2FM`/`HMM`) і BGP EVPN. Деталі Senior: Замість прямого доступу BGP до таблиць ASIC, `L2FM` і `HMM` публікують локальні привʼязки у `l2route`. BGP читає їх для оголошення Type 2 і записує назад імпортовані віддалені Type 2 для програмування `L2FM`/`NVE`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо MAC хоста є в `show mac address-table` на Leaf-1, але відсутній у `show l2route evpn mac all`, де шукати несправність?',
          a: 'B1-B2: Помилка локальна на Leaf-1—зазвичай це брак `vn-segment` у VLAN, вимкнений/неповний `interface nve1` або відсутня секція `evpn -> vni`. Деталі Senior: `L2FM` передає в `l2route` лише MAC із VLAN, привʼязаних до активного VXLAN NVE і контексту EVPN VNI. Будь-яка прогалина в `vlan -> vn-segment`, `nve1 -> member vni` чи `evpn -> vni <id> l2` зупиняє ланцюжок до BGP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому «тихий» L2-хост може бути у `l2route evpn mac all` (Type 2 MAC-only), не генеруючи хостовий маршрут `/32` у віддалених VRF?',
          a: 'B1-B2: Поки хост не надішле ARP або IP-пакет до свого шлюзу SVI, `HMM` не має привʼязки IP-до-MAC для експорту. Деталі Senior: `L2FM` вивчає лише L2 MAC, створюючи Type 2 MAC-only (`IPLen=0`). Тільки після того, як `ARP`/`HMM` зафіксує IP хоста на активному Anycast Gateway SVI (`fabric forwarding mode anycast-gateway`), `l2route` формує MAC+IP Type 2 із RT для L2VNI та L3VNI.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час збою EVPN, коли Host-A не пінгує Host-B між різними Leaf, у якому точному порядку експерт перевіряє таблиці на Leaf-1, Spine і Leaf-2?',
          a: 'B1-B2: Перевіряйте послідовно вперед: локальний MAC/ARP Host-A -> `l2route` -> вихідний BGP Leaf-1 -> Spine BGP -> вхідний BGP Leaf-2 -> `l2route`/VRF RIB/FIB Leaf-2. Деталі Senior: Перехід `L2FM`/`ARP` -> `l2route` -> `advertised-routes` на джерелі, далі `show bgp l2vpn evpn` на Spine RR, а потім `show bgp l2vpn evpn` -> `show ip route vrf` / `show nve peers` на отримувачі за дві хвилини локалізує збій.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Покрокове трасування від ARP хоста до віддаленого VRF FIB',
        objectives: [
          'Простежити один MAC/IP хоста через усі 5 підсистем NX-OS',
          'Відпрацювати локалізацію зламаного етапу послідовною перевіркою таблиць'
        ],
        steps: [
          'Запустіть ping із Host-A (`10.10.10.5`) до його Anycast Gateway на Leaf-1 і перевірте `show mac address-table` та `show ip arp vrf TENANT-A`.',
          'Переконайтеся, що `show l2route evpn mac-ip all` на Leaf-1 показує `Prod: HMM`, і перевірте оголошення Type 2 до Spine-1.',
          'На Leaf-2 простежте маршрут через `show bgp l2vpn evpn 10.10.10.5` -> `show l2route evpn mac all` -> `show ip route vrf TENANT-A 10.10.10.5` -> `show forwarding ipv4 route 10.10.10.5 vrf TENANT-A`.'
        ]
      }
    },
    {
      title: 'Łańcuch propagacji: Host MAC/ARP -> L2FM -> L2RIB -> BGP EVPN -> Zdalny FIB',
      designBrief:
        'Prześledź dokładny rurociąg wewnętrznych procesów NX-OS od pierwszej ramki lub ARP hosta przez L2FM, ARP/HMM, L2RIB (l2route), BGP EVPN aż do tablic sprzętowych zdalnego VTEP.',
      overview:
        'Diagnostyka złożonych czarnych dziur w EVPN wymaga wiedzy, **który proces wewnętrzny NX-OS odpowiada za każdy etap** propagacji MAC/IP. Na źródłowym Leafie przychodząca ramka Ethernet lub ARP uruchamia naukę MAC w **L2FM (Layer 2 Forwarding Manager)** oraz powiązanie IP/ARP w **ARP / HMM (Host Mobility Manager)**. Oba publikują rekordy L2/Host do **L2RIB (`l2route`)** — centralnego brokera NX-OS między płaszczyzną danych a BGP. BGP EVPN pobiera wpisy lokalne z L2RIB, koduje je jako **Type 2 NLRI** z RD/RT/Extended Communities i rozsyła przez Spine RR do zdalnych Leafów — gdzie zdalny BGP wpisuje je do **zdalnego L2RIB**, **L2FM/ARP** oraz tablic **VRF URIB/FIB/NVE**.',
      keyConcepts: [
        {
          term: 'L2FM i HMM -> lokalny eksport do L2RIB',
          detail: 'Gdy serwer wysyła ramkę w VLAN 10, `L2FM` uczy się `{MAC, Eth1/10, VLAN 10}` i wstrzykuje wpis MAC do `l2route` (`Prod: Local`). Gdy serwer wysyła ARP do bramy, `ARP`/`HMM` wiąże `{IP, MAC, SVI 10}` i wysyła rekord MAC-IP (`Prod: HMM` lub `Local`) do `l2route`.'
        },
        {
          term: 'L2RIB (`l2route`) jako broker płaszczyzny sterowania',
          detail: 'BGP nigdy nie rozmawia bezpośrednio ze sprzętowymi tablicami MAC ani z `L2FM`. `l2route` oddziela demony przekazywania od BGP, śledzi numery sekwencyjne (`Seq`), rozstrzyga konflikty local-vs-BGP (zamrażając duplikaty) i dostarcza BGP czyste zdarzenia `{VNI, MAC, IP, Seq}`.'
        },
        {
          term: 'Odwrotny rurociąg na zdalnym Leafie (BGP -> L2RIB / VRF RIB -> Sprzęt)',
          detail: 'Na zdalnym Leafie BGP sprawdza Next-Hop i RT. Przy dopasowaniu L2VNI BGP wpisuje `{MAC, Remote-VTEP-IP, L2VNI}` do `l2route` (`Prod: BGP`), programując `L2FM` i `NVE`. Przy dopasowaniu L3VNI BGP wpisuje `{IP/32, Remote-VTEP-IP, Router-MAC, L3VNI}` do **VRF BGP/URIB/FIB**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego MAC istnieje w `show mac address-table`, ale brakuje go w `l2route`',
          detail: 'Jeśli VLAN nie ma `vn-segment <l2vni>`, `interface nve1` nie ma `member vni <l2vni>` lub brakuje `evpn -> vni <l2vni> l2`, `L2FM` uczy się MAC lokalnie w VLAN-ie, ale `l2route` nigdy nie rejestruje go do eksportu EVPN — izolując hosta na jednym Leafie.'
        },
        {
          title: 'Host Mobility Manager (`HMM`) i brama Anycast `fabric forwarding`',
          detail: 'Pod `interface vlan 10` opcja `fabric forwarding mode anycast-gateway` rejestruje SVI w `HMM`. Bez niej (lub bez `feature fabric forwarding`) `HMM` nie śledzi mobilności hostów `/32`, pozostawiając nieaktualne wpisy po migracji VM.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie czyść `l2route` ani nie restartuj `l2fm`/`bgp` na ślepo na produkcji, by wymusić ponowną naukę — usuwa to aktywne powiązania VM na Leafie i wyzwala masowe wycofania Type 2 oraz zalew ruchu unknown-unicast.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Najpierw zidentyfikuj uszkodzony etap (`L2FM` -> `HMM` -> `L2RIB` -> `BGP` -> `Remote L2RIB/FIB`) poleceniami `show` tylko do odczytu; przed dodaniem brakujących wpisów `fabric forwarding` lub `member vni` wykonaj `checkpoint pre-l2rib-fix`.'
        },
          'Wycofanie (rollback): cofnij zmiany portu dostępowego lub tłumienia NVE i przywróć bazowy checkpoint wraz z weryfikacją L2RIB na sąsiednich VTEP.'
        ],
      cliTitles: [
        'Śledzenie rurociągu na źródłowym Leafie: L2FM -> ARP/HMM -> L2RIB -> BGP Advertised (Simulated evidence)',
        'Śledzenie rurociągu na zdalnym Leafie: BGP Received -> L2RIB / VRF RIB -> Sprzęt NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Na źródłowym Leafie `show l2route evpn mac-ip all` pokazuje `Prod: HMM` (lub `Local`), a `advertised-routes` zawiera Type 2 NLRI; na zdalnym Leafie `show l2route evpn mac all` pokazuje `Prod: BGP` wskazujące `10.255.1.11`, a `show ip route vrf TENANT-A 10.10.10.5` wskazuje `10.255.1.11` przez `VNI 50001`.',
      comparisonTable: {
        title: 'Rurociąg propagacji EVPN Control Plane w NX-OS (odpowiedzialność etapów)',
        headers: ['Etap', 'Podsystem / Tablica NX-OS', 'Kluczowe polecenie diagnostyczne', 'Typowa przyczyna awarii'],
        rows: [
          ['1. Lokalny L2', 'L2FM (`mac address-table`)', '`show mac address-table`', 'Port down / zły VLAN / blokada STP'],
          ['2. Lokalny L3', 'ARP i HMM (`fabric forwarding`)', '`show ip arp` / `show hmm`', 'Brak `fabric forwarding mode anycast-gateway` lub cichy host'],
          ['3. Lokalny broker', 'L2RIB (`l2route`)', '`show l2route evpn mac-ip all`', 'Brak `vn-segment`, `member vni` lub `evpn -> vni`'],
          ['4. Tranzyt przez fabric', 'BGP EVPN (`l2vpn evpn`)', '`show bgp l2vpn evpn`', 'Brak `send-community extended` lub `retain route-target all`'],
          ['5. Zdalna instalacja', 'Zdalny L2RIB / URIB / FIB', '`show ip route vrf` / `show forwarding`', 'Niezgodne RT, `(inaccessible)` Next-Hop lub brak L3VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC hosta jest w `show mac address-table` na Leaf-1, lecz nigdy nie pojawia się w `show l2route evpn mac all`',
          causes: [
            'VLAN 10 na Leaf-1 nie ma `vn-segment 10010`, albo `interface nve1` nie ma `member vni 10010` (lub `nve1` jest `admin down`).',
            'Na Leaf-1 pominięto sekcję `evpn -> vni 10010 l2`.'
          ],
          resolution: [
            'Zweryfikuj, czy `show nve vni 10010` ma stan `Up`, a `vlan 10` ma `vn-segment 10010`.',
            'Skonfiguruj `evpn -> vni 10010 l2` z `rd auto` i `route-target export/import`, a następnie potwierdź pojawienie się wpisu w `show l2route evpn mac all`.'
          ]
        },
        {
          symptom: 'MAC L2 dociera do zdalnych Leafów, ale trasa hosta `/32` MAC-IP nie powstaje w `l2route evpn mac-ip all`',
          causes: [
            'Host wysyłał tylko ramki L2 (bez ARP/ND do SVI), albo SVI `interface vlan 10` jest `shutdown` / nie ma `fabric forwarding mode anycast-gateway`.',
            'SVI nie ma adresu IP w podsieci hosta, więc ARP jest ignorowane.'
          ],
          resolution: [
            'Potwierdź, że `show interface vlan 10` jest `up/up` i zawiera `fabric forwarding mode anycast-gateway`.',
            'Sprawdź `show ip arp vrf TENANT-A` lub spinguj hosta ze SVI Leafu, aby zasilić ARP/HMM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaką rolę pełni `L2RIB` (`l2route`) w Cisco NX-OS BGP EVPN?',
          a: 'B1-B2: `L2RIB` to wewnętrzna tablica NX-OS przekazująca aktualizacje MAC i MAC/IP między procesami przełączania (`L2FM`/`HMM`) a BGP EVPN. Szczegóły Senior: Zamiast bezpośredniego zaglądania przez BGP do tablic ASIC, `L2FM` i `HMM` publikują lokalne powiązania do `l2route`. BGP czyta je, by ogłaszać Type 2, oraz zapisuje z powrotem zaimportowane zdalne Type 2 dla programowania `L2FM`/`NVE`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli MAC hosta jest w `show mac address-table` na Leaf-1, ale brak go w `show l2route evpn mac all`, gdzie leży usterka?',
          a: 'B1-B2: Problem jest lokalny na Leaf-1 — zwykle brak `vn-segment` pod VLAN-em, wyłączony/niepełny `interface nve1` lub brakujący blok `evpn -> vni`. Szczegóły Senior: `L2FM` zasila `l2route` wyłącznie dla VLAN-ów VXLAN powiązanych z aktywnym interfejsem NVE i kontekstem EVPN VNI. Brak w `vlan -> vn-segment`, `nve1 -> member vni` lub `evpn -> vni <id> l2` zatrzymuje propagację przed BGP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego cichy host L2 może pojawić się w `l2route evpn mac all` (Type 2 MAC-only) bez generowania trasy `/32` w zdalnych VRF?',
          a: 'B1-B2: Dopóki host nie wyśle ARP ani pakietu IP do swojej bramy SVI, `HMM` nie ma powiązania IP-do-MAC do wyeksportowania. Szczegóły Senior: `L2FM` uczy się samego MAC L2, tworząc trasę Type 2 MAC-only (`IPLen=0`). Dopiero gdy `ARP`/`HMM` zarejestruje IP hosta na aktywnym SVI Anycast Gateway (`fabric forwarding mode anycast-gateway`), `l2route` emituje Type 2 MAC+IP z RT dla L2VNI i L3VNI.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas awarii EVPN, gdy Host-A nie może spingować Host-B między Leafami, w jakiej dokładnej kolejności ekspert sprawdza tablice na Leaf-1, Spine i Leaf-2?',
          a: 'B1-B2: Śledź kolejno do przodu: lokalny MAC/ARP Host-A -> `l2route` -> BGP wysłane z Leaf-1 -> BGP na Spine -> BGP odebrane na Leaf-2 -> `l2route`/VRF RIB/FIB na Leaf-2. Szczegóły Senior: Przejście `L2FM`/`ARP` -> `l2route` -> `advertised-routes` na źródle, potem `show bgp l2vpn evpn` na Spine RR, a następnie `show bgp l2vpn evpn` -> `show ip route vrf` / `show nve peers` u odbiorcy izoluje awarię w mniej niż dwie minuty.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Śledzenie krok po kroku od ARP hosta do zdalnego VRF FIB',
        objectives: [
          'Prześledzić pojedynczy MAC/IP hosta przez wszystkie 5 podsystemów NX-OS',
          'Przećwiczyć izolację uszkodzonego etapu przez sekwencyjne sprawdzanie tablic'
        ],
        steps: [
          'Wygeneruj ping z Host-A (`10.10.10.5`) do jego bramy Anycast Gateway na Leaf-1 i zweryfikuj `show mac address-table` oraz `show ip arp vrf TENANT-A`.',
          'Potwierdź, że `show l2route evpn mac-ip all` na Leaf-1 pokazuje `Prod: HMM` oraz sprawdź rozgłoszenie Type 2 do Spine-1.',
          'Na Leaf-2 prześledź trasę przez `show bgp l2vpn evpn 10.10.10.5` -> `show l2route evpn mac all` -> `show ip route vrf TENANT-A 10.10.10.5` -> `show forwarding ipv4 route 10.10.10.5 vrf TENANT-A`.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. evpn5d2b-cp-policy-filtering-traps
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-policy-filtering-traps',
    {
      title: 'Пастки BGP Route-Map і політик у NX-OS EVPN: Extcommunities, Next-Hop та ліміти префіксів',
      designBrief:
        'Розпізнайте типові помилки BGP-політик у NX-OS, що тихо паралізують EVPN: втрату extended communities, випадковий перезапис next-hop, роздування памʼяті soft-reconfiguration і розриви через maximum-prefix.',
      overview:
        'Звичні прийоми адміністрування IPv4 BGP часто призводять до прихованих аварій при перенесенні на `address-family l2vpn evpn` у NX-OS. Оскільки EVPN переносить різнорідні типи маршрутів (Type 2 MAC, Type 3 IMET, Type 5 IP Prefix) разом із метаданими пересилання в Extended Communities і `MP_REACH_NLRI` Next-Hop, типові `route-map`—зіставлення з IP prefix-list без обліку Type 2/3, забутий `additive` у `set extcommunity`, або `next-hop-self` на транзитних вузлах—тихо блокують L2 і BUM. Так само `soft-reconfiguration inbound` і занизькі `maximum-prefix` на Spine RR виснажують RAM або скидають цілі Leaf.',
      keyConcepts: [
        {
          term: 'Пастка зіставлення Prefix-List на поліморфних EVPN NLRI',
          detail: 'Застосування `route-map` із `match ip address prefix-list` безпосередньо під `address-family l2vpn evpn` небезпечне: NLRI Type 2 і Type 3 не є звичайними IP-префіксами! Наївний `route-map` із неявним кінцевим `deny` відкине **всі Type 2 MAC і Type 3 IMET**, пропускаючи лише Type 5.'
        },
        {
          term: 'Перезапис Extended Communities (`set extcommunity` без `additive`)',
          detail: 'В NX-OS `set extcommunity rt 65100:50001` без `additive` витирає наявні `ENCAP:8`, `Router MAC`, `MAC Mobility` та інші RT із маршруту EVPN—маршрут лишається в BGP, але VXLAN-пересилання повністю зупиняється.'
        },
        {
          term: '`soft-reconfiguration inbound` проти Route-Refresh (`RFC 2918`)',
          detail: 'Сучасні сусіди NX-OS BGP автоматично узгоджують **Route-Refresh** під час OPEN. Налаштування `soft-reconfiguration inbound` змушує BGP тримати другу нестиснену копію Adj-RIB-In кожного сусіда в RAM, подвоюючи витрати памʼяті Spine RR без жодної користі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Безпечна привʼязка політик EVPN (`route-type` і межі VRF)',
          detail: 'Фільтруйте IP-префікси орендарів через `import map` / `export map` у `vrf context` або `redistribute` route-map, а не на сусідах `address-family l2vpn evpn` усередині фабрики. Якщо політика необхідна на `l2vpn evpn` (наприклад, DCI), явно дозволяйте `match evpn route-type 1/2/3/4` перед фільтрацією Type 5.'
        },
        {
          title: 'Калібрування `maximum-prefix` під масштаб EVPN',
          detail: 'Кожна VM створює мінімум один Type 2 MAC/IP (помножений на кількість RR/vPC-пар) плюс Type 3 IMET на кожен `{Leaf, L2VNI}`. Низький поріг `maximum-prefix` із кампусного IPv4-шаблону розірве EVPN-сесію під час масового vMotion чи додавання VLAN. Спершу перевіряйте в режимі `warning-only` із запасом 2x.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вішайте неперевірений `route-map` на `address-family l2vpn evpn` у шаблоні Spine RR—неявний `deny` для маршрутів Type 2/Type 3 миттєво ізолює всіх орендарів у всьому дата-центрі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте кожен EVPN `route-map` спершу в лабораторії або на одному некритичному Leaf (порівнюючи лічильники `route-type 2` і `route-type 3`), створіть `checkpoint pre-evpn-pol` і тримайте готовим `rollback running-config checkpoint pre-evpn-pol`.'
        }
      ],
      cliTitles: [
        'Безпечні та небезпечні шаблони EVPN Route-Map у NX-OS 10.4(x) (Simulated evidence)',
        'Аудит Route-Refresh, памʼяті та Maximum-Prefix на сусідах EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn neighbors` підтверджує `Route refresh capability: advertised and received`, відсутність `soft-reconfiguration inbound`, а `SAFE-EVPN-OUT` зберігає маршрути Type 1/2/3 та спільноти `ENCAP:8`/`Router MAC` на маршрутах Type 5.',
      troubleshooting: [
        {
          symptom: 'Після додавання route-map із префікс-фільтром на `address-family l2vpn evpn` префікси Type 5 працюють, а L2-бриджинг і BUM-реплікація зникли',
          causes: [
            'Route-map перевіряв `ip address prefix-list` без дозволів для `evpn route-type 2` і `route-type 3`, тож неявний `deny` у кінці відкинув усі MAC та IMET.',
            'Вихідний route-map перезаписав `ENCAP:8` і `Router MAC` через `set extcommunity` без `additive`.'
          ],
          resolution: [
            'Перенесіть фільтрацію IP-префіксів у `vrf context` (`import map` / `export map`) або `redistribute` замість сусіда `l2vpn evpn`.',
            'Якщо фільтр потрібен на сесії (наприклад, DCI), додайте явні `permit` для `match evpn route-type 2` і `3` та завжди пишіть `additive` у `set extcommunity`.'
          ]
        },
        {
          symptom: 'EVPN-сесія Leaf несподівано падає з `%BGP-3-MAXPFXEXCEED` під час міграції VM чи розгортання нових VLAN',
          causes: [
            'Поріг `maximum-prefix` скопійовано з малої IPv4-сесії та не врахував масштабування Type 2 MAC/IP і Type 3 IMET.',
            'Кілька RR та подвійні RD у vPC помножили кількість NLRI порівняно з кількістю IP-підмереж.'
          ],
          resolution: [
            'Перегляньте `show bgp l2vpn evpn summary` і `show bgp l2vpn evpn neighbors`, порівнявши `PfxRcd` із лімітом `maximum-prefix`.',
            'Збільште `maximum-prefix` за формулою `(Max_MACs + Max_IPs + VNI*Leaves) * RR_Count * 2` та спочатку використовуйте `warning-only`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому застосування `route-map` з IP `prefix-list` безпосередньо до `address-family l2vpn evpn` є поширеною пасткою в NX-OS?',
          a: 'B1-B2: Маршрути Type 2 MAC і Type 3 IMET не є звичайними IP-префіксами, тому такий route-map випадково відкидає L2-комутацію та BUM-трафік. Деталі Senior: В одному сімействі EVPN співіснують Type 2 MAC/MAC-IP, Type 3 IMET і Type 5 IP Prefix. `route-map` із `match ip address prefix-list` не збігається з Type 2/3 і скидає їх неявним `deny`—якщо явно не вказано `match evpn route-type` або фільтрація не винесена у VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому у великих фабриках EVPN не варто вмикати `soft-reconfiguration inbound` на Spine Route Reflectors?',
          a: 'B1-B2: Це змушує комутатор тримати в памʼяті додаткову повну копію маршрутів кожного сусіда, хоча сучасний NX-OS уже підтримує Route Refresh. Деталі Senior: `soft-reconfiguration inbound` зберігає нефільтровану копію Adj-RIB-In на кожного сусіда в RAM процесу BGP, різко збільшуючи навантаження на памʼять RR. Оскільки NX-OS узгоджує Route Refresh (RFC 2918), `clear bgp l2vpn evpn * soft in` працює динамічно без витрат памʼяті.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому ліміти `maximum-prefix`, розраховані за IPv4-таблицями маршрутизації, часто спричиняють аварії в EVPN?',
          a: 'B1-B2: EVPN створює окремий маршрут для кожного MAC, кожного `/32` IP хоста та кожного VNI-тунелю через кілька RR, кратно збільшуючи кількість записів. Деталі Senior: Фабрика з 5000 хостів у 100 L2VNI на 20 Leaf із 2 RR генерує MAC-only Type 2, MAC+IP Type 2 і `100 * 20` записів Type 3 IMET на кожну копію RR—легко перевищуючи типові ліміти IPv4 і викликаючи розрив сесій.',
          difficulty: 'Senior'
        },
        {
          q: 'Де саме слід застосовувати фільтрацію IP-префіксів орендарів у фабриці EVPN—на сесіях Spine RR, Leaf `l2vpn evpn` чи всередині `vrf context`?',
          a: 'B1-B2: Фільтруйте префікси орендарів усередині `vrf context` (`import map`/`export map` або `redistribute`) чи на зовнішніх DCI border-вузлах—ніколи на внутрішніх лінках Spine RR. Деталі Senior: Фільтрація на межі VRF ізолює політику по орендарях, захищає Type 2/Type 3 L2 та BUM від випадкового блокування і залишає Spine RR повністю вільними від політик.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення та виправлення пасток фільтрації політик EVPN',
        objectives: [
          'Побачити, як наївний IP prefix-list у route-map відкидає EVPN Type 2/3, і як `additive` захищає Extended Communities',
          'Перевірити узгодження Route-Refresh проти `soft-reconfiguration inbound`'
        ],
        steps: [
          'Зафіксуйте базову кількість маршрутів Type 2, Type 3 і Type 5 на Leaf-1 через `show bgp l2vpn evpn`.',
          'Тимчасово додайте тестовий вихідний `route-map` із самим IP prefix-list (без дозволів `route-type`) на лабораторного сусіда й простежте зникнення Type 2/3.',
          'Замініть його політикою з явним `match evpn route-type` (або VRF `import map`) та `additive`, виконайте `clear bgp l2vpn evpn * soft` і підтвердьте повернення всіх маршрутів та Extended Communities.'
        ]
      }
    },
    {
      title: 'Pułapki Route-Map i polityk BGP w NX-OS EVPN: Extcommunities, Next-Hop i limity prefiksów',
      designBrief:
        'Rozpoznaj subtelne błędy polityk BGP w NX-OS, które po cichu paraliżują EVPN — wycinanie extended communities, przypadkowe przepisanie next-hop, rozrost pamięci przez soft-reconfiguration oraz zrywanie sesji przez maximum-prefix.',
      overview:
        'Standardowe nawyki z IPv4 BGP często powodują poważne ciche awarie po przeniesieniu na `address-family l2vpn evpn` w NX-OS. Ponieważ EVPN łączy różne typy tras (Type 2 MAC, Type 3 IMET, Type 5 IP Prefix) wraz z metadanymi przekazywania w Extended Communities i `MP_REACH_NLRI` Next-Hop, typowe `route-mapy` — np. dopasowanie po IP prefix-list bez uwzględnienia Type 2/3, pominięcie `additive` w `set extcommunity`, czy `next-hop-self` na węzłach tranzytowych — po cichu blokują L2 i BUM. Podobnie `soft-reconfiguration inbound` i zbyt niskie `maximum-prefix` na Spine RR potrafią wyczerpać RAM lub zerwać całe Leafy.',
      keyConcepts: [
        {
          term: 'Pułapka dopasowania Prefix-List na polimorficznych EVPN NLRI',
          detail: 'Podpinanie `route-map` z `match ip address prefix-list` bezpośrednio pod `address-family l2vpn evpn` jest niebezpieczne: NLRI Type 2 i Type 3 nie są prostymi prefiksami IP! Naiwna `route-map` z domyślnym końcowym `deny` wytnie **wszystkie trasy Type 2 MAC i Type 3 IMET**, przepuszczając tylko Type 5.'
        },
        {
          term: 'Nadpisanie Extended Communities (`set extcommunity` bez `additive`)',
          detail: 'W NX-OS `set extcommunity rt 65100:50001` bez `additive` kasuje istniejące `ENCAP:8`, `Router MAC`, `MAC Mobility` i pozostałe RT z trasy EVPN — trasa zostaje w BGP, ale przekazywanie VXLAN całkowicie zamiera.'
        },
        {
          term: '`soft-reconfiguration inbound` vs Route-Refresh (`RFC 2918`)',
          detail: 'Współczesne sąsiedztwa NX-OS BGP automatycznie negocjują **Route-Refresh** podczas OPEN. Włączenie `soft-reconfiguration inbound` zmusza BGP do trzymania drugiej nieskompresowanej kopii Adj-RIB-In w RAM dla każdego sąsiada — podwajając zużycie pamięci na Spine RR bez żadnej korzyści.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezpieczne kotwiczenie polityk EVPN (`route-type` i granice VRF)',
          detail: 'Filtruj prefiksy IP tenantów przez `import map` / `export map` w `vrf context` lub route-mapy `redistribute`, zamiast podpinać prefix-listy IP na wewnętrznych sesjach `address-family l2vpn evpn`. Jeśli polityka jest konieczna na `l2vpn evpn` (np. brama DCI), jawnie przepuść `match evpn route-type 1/2/3/4` przed filtrowaniem Type 5.'
        },
        {
          title: 'Kalibracja `maximum-prefix` pod skalę EVPN',
          detail: 'Każda VM generuje co najmniej jedną trasę Type 2 MAC/IP (razy liczba RR/par vPC) plus Type 3 IMET per `{Leaf, L2VNI}`. Zbyt niski próg `maximum-prefix` z kampusu IPv4 zerwie sesję Leafu podczas masowego vMotion lub dodawania VLAN-ów. Zacznij od `warning-only` z zapasem 2x.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie podpinaj nieprzetestowanej `route-map` pod `address-family l2vpn evpn` na szablonie Spine RR — niejawne `deny` na trasach Type 2/Type 3 natychmiast odcina wszystkich tenantów w całym centrum danych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Sprawdź każdą `route-map` EVPN najpierw w laboratorium lub na jednym niekrytycznym Leafie (porównując liczniki `route-type 2` i `route-type 3`), utwórz `checkpoint pre-evpn-pol` i miej gotowy `rollback running-config checkpoint pre-evpn-pol`.'
        }
      ],
      cliTitles: [
        'Bezpieczne vs niebezpieczne wzorce EVPN Route-Map w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt Route-Refresh, pamięci oraz Maximum-Prefix na sąsiadach EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn neighbors` potwierdza `Route refresh capability: advertised and received`, brak `soft-reconfiguration inbound`, a `SAFE-EVPN-OUT` zachowuje trasy Type 1/2/3 oraz społeczności `ENCAP:8`/`Router MAC` na trasach Type 5.',
      troubleshooting: [
        {
          symptom: 'Po dodaniu route-mapy filtrującej prefiksy pod `address-family l2vpn evpn` prefiksy Type 5 działają, ale bridge’owanie L2 i replikacja BUM przestały działać',
          causes: [
            'Route-map dopasowywała `ip address prefix-list` bez reguł dla `evpn route-type 2` i `route-type 3`, przez co domyślne końcowe `deny` wycięło wszystkie MAC i IMET.',
            'Wychodząca route-map usunęła `ENCAP:8` i `Router MAC` przez `set extcommunity` bez `additive`.'
          ],
          resolution: [
            'Przenieś filtrowanie prefiksów IP do `vrf context` (`import map` / `export map`) lub `redistribute` zamiast sąsiada `l2vpn evpn`.',
            'Jeśli filtracja na sesji jest wymagana (np. granica DCI), dodaj jawne `permit` dla `match evpn route-type 2` i `3` oraz zawsze używaj `additive` w `set extcommunity`.'
          ]
        },
        {
          symptom: 'Sesja EVPN Leafu niespodziewanie spada z `%BGP-3-MAXPFXEXCEED` podczas migracji VM lub wdrażania nowych VLAN-ów',
          causes: [
            'Limit `maximum-prefix` przeklejono z małej sesji IPv4, nie uwzględniając przyrostu Type 2 MAC/IP i Type 3 IMET.',
            'Wiele RR oraz podwójne RD w vPC zwielokrotniły liczbę NLRI względem liczby podsieci IP.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn summary` i `show bgp l2vpn evpn neighbors`, porównując `PfxRcd` z limitem `maximum-prefix`.',
            'Zwiększ `maximum-prefix` do `(Max_MACs + Max_IPs + VNI*Leaves) * RR_Count * 2` i zacznij walidację w trybie `warning-only`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego stosowanie `route-map` z IP `prefix-list` bezpośrednio w `address-family l2vpn evpn` jest częstą pułapką w NX-OS?',
          a: 'B1-B2: Trasy Type 2 MAC i Type 3 IMET nie są zwykłymi prefiksami IP, więc taka route-map przypadkowo wycina przekazywanie L2 oraz replikację BUM. Szczegóły Senior: EVPN miesza w jednej rodzinie adresów Type 2 MAC/MAC-IP, Type 3 IMET i Type 5 IP Prefix. `route-map` z `match ip address prefix-list` nie dopasowuje Type 2/3 i odrzuca je niejawnym `deny` — dopóki jawnie nie użyjesz `match evpn route-type` albo nie przeniesiesz filtra do VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w dużych fabrikach EVPN należy unikać `soft-reconfiguration inbound` na Spine Route Reflectorach?',
          a: 'B1-B2: Zmusza to przełącznik do trzymania w pamięci dodatkowej pełnej kopii tras każdego sąsiada, mimo że współczesny NX-OS wspiera już Route Refresh. Szczegóły Senior: `soft-reconfiguration inbound` utrzymuje niefiltrowaną kopię Adj-RIB-In per sąsiad w RAM procesu BGP, mnożąc obciążenie pamięci RR. Ponieważ NX-OS negocjuje Route Refresh (RFC 2918), `clear bgp l2vpn evpn * soft in` działa dynamicznie bez narzutu pamięci.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego progi `maximum-prefix` wyliczone z tablic IPv4 często wywołują awarie po przeniesieniu na EVPN?',
          a: 'B1-B2: EVPN przenosi osobną trasę dla każdego MAC, każdego `/32` IP hosta i każdego tunelu VNI przez wiele RR, zwielokrotniając liczbę wpisów. Szczegóły Senior: Fabrik z 5000 hostów w 100 L2VNI i 20 Leafach na 2 RR generuje Type 2 MAC-only, Type 2 MAC+IP oraz `100 * 20` wpisów Type 3 IMET na kopię RR — błyskawicznie przekraczając limity IPv4 i zrywając sesję.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie należy wymuszać filtrowanie prefiksów IP tenantów w fabricu EVPN — na sesjach Spine RR, Leaf `l2vpn evpn`, czy wewnątrz `vrf context`?',
          a: 'B1-B2: Egzekwuj filtrowanie IP tenantów wewnątrz `vrf context` (`import map`/`export map` lub `redistribute`) albo na brzegach DCI — nigdy na wewnętrznych sesjach Spine RR. Szczegóły Senior: Filtrowanie na granicy VRF izoluje polityki per tenant, chroni trasy Type 2/Type 3 L2 i BUM przed przypadkowym wycięciem oraz utrzymuje Spine RR w pełni bezstanowymi i wolnymi od polityk.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Wykrywanie i naprawa pułapek filtrowania polityk EVPN',
        objectives: [
          'Zweryfikować, jak naiwna IP prefix-list w route-mapie wycina EVPN Type 2/3 oraz jak `additive` chroni Extended Communities',
          'Sprawdzić negocjację Route-Refresh vs `soft-reconfiguration inbound`'
        ],
        steps: [
          'Zapisz bazowe liczniki tras Type 2, Type 3 i Type 5 na Leaf-1 za pomocą `show bgp l2vpn evpn`.',
          'Zastosuj testową wychodzącą `route-map` z samą IP prefix-list (bez zezwoleń `route-type`) na sąsiedzie w labie i zaobserwuj zniknięcie Type 2/3.',
          'Zastąp ją regułami z jawnym `match evpn route-type` (lub `import map` w VRF) i `additive`, uruchom `clear bgp l2vpn evpn * soft` i potwierdź powrót wszystkich tras oraz Extended Communities.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. evpn5d2b-cp-received-vs-forwarding
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-received-vs-forwarding',
    {
      title: 'Отримано != Імпортовано != Best != Інстальовано у FIB: розбір кейсів NX-OS',
      designBrief:
        'Опануйте чотири етапи життєвого циклу маршруту EVPN (Отримано в BGP EVPN -> Bestpath -> Імпортовано у VRF/L2RIB -> Інстальовано у RIB/FIB/ASIC) на реальних сценаріях відмов NX-OS.',
      overview:
        'Ключова навичка інженера рівня Principal — ніколи не припиняти діагностику, побачивши префікс у `show bgp l2vpn evpn`. В NX-OS EVPN маршрут повинен пройти **чотири окремі ворота**, перш ніж почнеться пересилання пакетів: **(1) Отримано** у BGP `l2vpn evpn` Adj-RIB-In, **(2) Обрано Bestpath (`*>`)** (досяжний Next-Hop, перевірки AS-Path і Originator/Cluster), **(3) Імпортовано** локальним L2VNI чи VRF за збігом RT (і `import map`), та **(4) Інстальовано** в `l2route` / VRF URIB / апаратний FIB (`show forwarding`) із активним сусідом NVE та L3VNI/Router-MAC. Збій на кожному етапі має власний чіткий відбиток у CLI.',
      keyConcepts: [
        {
          term: 'Ворота 1 -> 2: Отримано (`*`) проти Best (`*>`)',
          detail: 'Якщо префікс у `show bgp l2vpn evpn` не має `>` (часто з позначкою `(inaccessible)`), BGP прийняв його на Воротах 1, але відхилив на Воротах 2—зазвичай через відсутність `/32` віддаленого VTEP у `default` RIB або відхилення за `ORIGINATOR_ID`/`CLUSTER_LIST`/`AS_PATH`.'
        },
        {
          term: 'Ворота 2 -> 3: Best у `l2vpn evpn` проти Імпорту у `vrf` / `l2route`',
          detail: 'Маршрут зі статусом `*>` у `show bgp l2vpn evpn` усе одно може бути повністю відсутнім у `show bgp vrf <name>` та `show l2route evpn mac all`. Збій на Воротах 3 виникає через незбіг `route-target import`, пропуск `route-target both auto evpn` або відмову VRF `import map`.'
        },
        {
          term: 'Ворота 3 -> 4: Імпорт у VRF BGP проти Інсталяції в URIB / Апаратний FIB',
          detail: 'Навіть потрапивши до `show bgp vrf <name>`, префікс не інсталюється у FIB (`show forwarding ipv4 route`), якщо SVI для L3VNI (`interface vlan <l3vni>`) вимкнений або не має `ip forward`, в `nve1` бракує `member vni <l3vni> associate-vrf`, зник `Router MAC` або вичерпано TCAM/LPM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кейс А: Невідповідність RT (Best в EVPN, відсутній у VRF/L2RIB)',
          detail: '`show bgp l2vpn evpn` показує `*>i` із робочим Next-Hop `10.255.1.12`, але `show bgp vrf TENANT-A ipv4 unicast` порожній. Причина: відправник експортував `RT:65101:50001` (`auto` в eBGP), а отримувач імпортує `RT:65102:50001` (або забув `route-target both auto evpn`).'
        },
        {
          title: 'Кейс Б: Недосяжний Next-Hop (Отримано в EVPN, не Best)',
          detail: '`show bgp l2vpn evpn` показує `* i` (без `>`) і `10.255.1.12 (inaccessible)`. Причина: сесія BGP на `Loopback0` працює, але NVE `Loopback1` (`10.255.1.12/32`) відсутній у `show ip route 10.255.1.12`.'
        },
        {
          title: 'Кейс В: Зламана L3VNI SVI / привʼязка NVE (У VRF BGP, відсутній у FIB/дропи)',
          detail: 'У таблиці BGP VRF маршрут є, але `show ip route vrf TENANT-A` або `show forwarding ipv4 route` не має VXLAN-суміжності (або дропає пакети), бо `vlan 500 -> vn-segment 50001`, `interface vlan 500 -> ip forward` чи `nve1 -> member vni 50001 associate-vrf` відсутні або в `down`.'
        },
        {
          title: 'Передумова, ризик та детермінований відкат',
          detail: 'Ніколи не перезапускайте BGP чи комутатор лише тому, що маршрут видно в `show bgp l2vpn evpn`, а пінгу немає. Пройдіть 4 ворота командами читання; перед зміною L3VNI SVI або RT збережіть `checkpoint pre-gate-fix` для `rollback running-config checkpoint pre-gate-fix`.'
        }
      ],
      cliTitles: [
        'Чотириетапна діагностика NX-OS (Received -> Best -> Imported -> FIB) (Simulated evidence)',
        'Перевірка конфігурації L3VNI SVI та NVE associate-vrf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Усі 4 ворота узгоджені—`show bgp l2vpn evpn` показує `*>i`, `show bgp vrf TENANT-A` показує `*>`, `show ip route vrf TENANT-A` містить `segid: 50001 tunnelid: 0x0aff010c encap: VXLAN`, а `show forwarding ipv4 route` підтверджує запрограмовану апаратну суміжність VXLAN.',
      comparisonTable: {
        title: 'Матриця діагностики чотирьох воріт EVPN (Симптом -> Корінна причина)',
        headers: ['Статус воріт', 'Вивід NX-OS', 'Точна причина збою', 'Дія з усунення'],
        rows: [
          ['Провал Воріт 1', 'Немає в `show bgp l2vpn evpn`', 'Сесія down, відсутнє AF або `retain route-target all` на Spine', 'Налаштувати AF / утримання на RR / `send-community extended`'],
          ['Провал Воріт 2', 'Є в `l2vpn evpn` без `>` (`inaccessible`)', 'В underlay немає `/32` VTEP (`Loopback1`) або петля AS/Cluster', 'Оголосити `Loopback1` в underlay / перевірити `ebgp-multihop`'],
          ['Провал Воріт 3', '`*>` у `l2vpn evpn`, немає в `bgp vrf` / `l2route`', 'Різні RT, забуто `auto evpn` або відхилено в `import map`', 'Узгодити RT, додати `route-target both auto evpn`, перевірити `import map`'],
          ['Провал Воріт 4', 'Є в `bgp vrf`, немає в `ip route` / `forwarding`', 'L3VNI SVI down, немає `ip forward`, `associate-vrf` чи `Router MAC`', 'Увімкнути `vlan`/`svi` `ip forward`, `associate-vrf`, перевірити RMAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Маршрут Type 5 `10.10.20.0/24` має `*>i` у `show bgp l2vpn evpn` і є в `show bgp vrf TENANT-A`, але відсутній у `show ip route vrf TENANT-A`',
          causes: [
            'L3VNI SVI (`interface vlan 500`) у стані `shutdown`, не має `ip forward` або привʼязаний до іншого VRF.',
            'В `interface nve1` відсутній `member vni 50001 associate-vrf` (або втрачено `Router MAC` / `ENCAP:8`).'
          ],
          resolution: [
            'Перевірте `show nve vni 50001` і `show interface vlan 500`, щоб L3VNI був `Up` із `ip forward` та `vrf member TENANT-A`.',
            'У `show bgp l2vpn evpn 10.10.20.0/24` підтвердьте наявність `ENCAP:8` і `Router MAC`.'
          ]
        },
        {
          symptom: 'Маршрут є в `show ip route vrf TENANT-A` із `segid: 50001`, але трафік губиться, а `show forwarding ipv4 route` показує неповну/drop суміжність',
          causes: [
            'Вичерпано апаратні таблиці TCAM/LPM на платформі Nexus 9300-EX/FX (`%IPFIB-2-FIB_ADJ_CREATE_FAIL`) або сусід NVE `10.255.1.12` у стані `Down`.',
            'Бракує `Router MAC` у вихідному Type 5 або втрата пакетів через MTU в underlay до віддаленого VTEP.'
          ],
          resolution: [
            'Перевірте `show hardware capacity forwarding` і `show nve peers` на стан сусіда NVE і заповнення таблиць ASIC.',
            'Перевірте `show forwarding adjacency` і присутність `Router MAC` у `show bgp l2vpn evpn <prefix>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між наявністю маршруту в `show bgp l2vpn evpn` і в `show bgp vrf <name> ipv4 unicast`?',
          a: 'B1-B2: `show bgp l2vpn evpn` показує всі EVPN-маршрути, отримані від сусідів, а `show bgp vrf` — лише ті, чиї Route Targets збіглися та імпортувалися у цей VRF. Деталі Senior: Ворота 1/2 (`l2vpn evpn`) містять глобальну таблицю EVPN. Лише маршрути, які виграли bestpath (`*>`) і пройшли Ворота 3 імпорту RT (`vrf context` + `import map`), потрапляють до таблиці BGP конкретного VRF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо префікс має статус `*>` у `show bgp l2vpn evpn`, але відсутній у `show bgp vrf TENANT-A`, які дві речі ви перевіряєте негайно?',
          a: 'B1-B2: Перевірте Route Targets (`route-target import ... evpn`) та будь-який `import map` у `vrf TENANT-A`. Деталі Senior: Звірте `Extcommunity: RT:...` у `show bgp l2vpn evpn <prefix>` із `show running-config vrf TENANT-A`. Найчастіше пропущено `route-target both auto evpn`, різняться ASN в eBGP (`auto` не збігається) або `import map` відхилив префікс.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому маршрут може бути у `show bgp vrf TENANT-A`, але не створювати робочої суміжності VXLAN у `show ip route vrf TENANT-A` та `show forwarding`?',
          a: 'B1-B2: Інтерфейс L3VNI орендаря чи привʼязка VRF у `nve1` непрацездатні, або зникли Extended Communities (`ENCAP:8` / `Router MAC`). Деталі Senior: Інсталяція VXLAN-маршруту в URIB/FIB (Ворота 4) потребує активного L3VNI SVI (`ip forward`, `vrf member TENANT-A`), `member vni <l3vni> associate-vrf` на `nve1`, `ENCAP:8` та `Router MAC` вихідного вузла.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час інциденту, коли `show bgp l2vpn evpn` пише `(inaccessible)` біля всіх префіксів віддаленого Leaf, чому пінг до `Loopback0` збиває з пантелику молодших інженерів?',
          a: 'B1-B2: Тому що BGP працює на `Loopback0`, а EVPN Next-Hop вказують на `Loopback1` (`NVE`), тож `Loopback0` може пінгуватися при зламаному `Loopback1`. Деталі Senior: Інженери пінгують `10.255.0.12` (`Loopback0`), бачать 0% втрат і `Established` BGP, вважаючи underlay справним. Водночас `10.255.1.12` (`Loopback1` VTEP) відсутній в OSPF/eBGP і блокує кожен EVPN Next-Hop на Воротах 2.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інʼєкція збоїв і діагностика чотирьох воріт NX-OS EVPN',
        objectives: [
          'Розрізняти збої Воріт 2 (Next-Hop), Воріт 3 (імпорт RT) і Воріт 4 (L3VNI SVI) за точними командами NX-OS',
          'Скласти відтворюваний чекліст перевірки з 4 команд'
        ],
        steps: [
          'Зімітуйте збій Воріт 3: приберіть `route-target both auto evpn` у `vrf TENANT-A` на Leaf-2 і перевірте, що маршрут лишається `*>` у `show bgp l2vpn evpn`, зникаючи з `show bgp vrf TENANT-A`.',
          'Відновіть Ворота 3 і зімітуйте збій Воріт 4: вимкніть `interface vlan 500` (L3VNI SVI) на Leaf-2 та оцініть вивід `show nve vni 50001` і `show ip route vrf TENANT-A`.',
          'Поверніть `no shutdown` на `interface vlan 500` і перевірте готовність VXLAN усіма 4 командами.'
        ]
      }
    },
    {
      title: 'Odebrana != Zaimportowana != Best != Zainstalowana w FIB: przypadki awarii NX-OS',
      designBrief:
        'Opanuj cztery etapy cyklu życia trasy EVPN (Odebrana w BGP EVPN -> Bestpath -> Zaimportowana do VRF/L2RIB -> Zainstalowana w RIB/FIB/ASIC) na podstawie konkretnych awarii NX-OS.',
      overview:
        'Kluczową cechą inżyniera poziomu Principal jest nieprzestawanie diagnostyki po zobaczeniu prefiksu w `show bgp l2vpn evpn`. W NX-OS EVPN trasa musi przejść **cztery osobne bramki**, zanim ruszy przekazywanie pakietów: **(1) Odebrana** w BGP `l2vpn evpn` Adj-RIB-In, **(2) Wybrana jako Bestpath (`*>`)** (osiągalny Next-Hop, testy AS-Path i Originator/Cluster), **(3) Zaimportowana** przez lokalne L2VNI lub VRF według RT (oraz `import map`), oraz **(4) Zainstalowana** w `l2route` / VRF URIB / sprzętowym FIB (`show forwarding`) z aktywnym sąsiadem NVE i L3VNI/Router-MAC. Awaria każdej bramki daje inną sygnaturę CLI.',
      keyConcepts: [
        {
          term: 'Bramka 1 -> 2: Odebrana (`*`) vs Best (`*>`)',
          detail: 'Jeśli prefiks w `show bgp l2vpn evpn` nie ma `>` (często z etykietą `(inaccessible)`), BGP odebrał go na Bramce 1, ale odrzucił na Bramce 2 — zwykle przez brak `/32` zdalnego VTEP w `default` RIB lub odrzucenie przez `ORIGINATOR_ID`/`CLUSTER_LIST`/`AS_PATH`.'
        },
        {
          term: 'Bramka 2 -> 3: Best w `l2vpn evpn` vs Zaimportowana w `vrf` / `l2route`',
          detail: 'Trasa oznaczona `*>` w `show bgp l2vpn evpn` może nadal nie istnieć w `show bgp vrf <name>` oraz `show l2route evpn mac all`. Awaria Bramki 3 wynika z rozbieżnego `route-target import`, braku `route-target both auto evpn` lub odrzucenia w VRF `import map`.'
        },
        {
          term: 'Bramka 3 -> 4: Zaimportowana w VRF BGP vs Zainstalowana w URIB / Sprzętowym FIB',
          detail: 'Nawet po wejściu do `show bgp vrf <name>` prefiks nie trafi do FIB (`show forwarding ipv4 route`), jeśli SVI dla L3VNI (`interface vlan <l3vni>`) jest wyłączony lub bez `ip forward`, w `nve1` brakuje `member vni <l3vni> associate-vrf`, zniknął `Router MAC` albo wyczerpały się tablice TCAM/LPM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przypadek A: Niezgodność RT (Best w EVPN, brak w VRF/L2RIB)',
          detail: '`show bgp l2vpn evpn` pokazuje `*>i` z prawidłowym Next-Hop `10.255.1.12`, lecz `show bgp vrf TENANT-A ipv4 unicast` jest puste. Przyczyna: nadawca wyeksportował `RT:65101:50001` (`auto` w eBGP), a odbiorca importuje `RT:65102:50001` (albo pominął `route-target both auto evpn`).'
        },
        {
          title: 'Przypadek B: Nieosiągalny Next-Hop (Odebrana w EVPN, nie Best)',
          detail: '`show bgp l2vpn evpn` pokazuje `* i` (bez `>`) oraz `10.255.1.12 (inaccessible)`. Przyczyna: peering BGP na `Loopback0` działa, lecz NVE `Loopback1` (`10.255.1.12/32`) nie istnieje w `show ip route 10.255.1.12`.'
        },
        {
          title: 'Przypadek C: Brakujący L3VNI SVI / powiązanie NVE (W VRF BGP, brak w FIB/pakiety giną)',
          detail: 'Tabela BGP VRF zawiera trasę, jednak `show ip route vrf TENANT-A` lub `show forwarding ipv4 route` nie programuje sąsiedztwa VXLAN (albo odrzuca ruch), bo brak lub jest wyłączone `vlan 500 -> vn-segment 50001`, `interface vlan 500 -> ip forward` lub `nve1 -> member vni 50001 associate-vrf`.'
        },
        {
          title: 'Warunek wstępny, ryzyko i deterministyczne wycofanie',
          detail: 'Nigdy nie restartuj BGP ani przełącznika tylko dlatego, że trasa widnieje w `show bgp l2vpn evpn`, a ping nie działa. Przejdź 4 bramki poleceniami tylko do odczytu; przed zmianą L3VNI SVI lub RT wykonaj `checkpoint pre-gate-fix` pod `rollback running-config checkpoint pre-gate-fix`.'
        }
      ],
      cliTitles: [
        'Czteroetapowa drabinka diagnostyczna NX-OS (Received -> Best -> Imported -> FIB) (Simulated evidence)',
        'Weryfikacja brakującego L3VNI SVI i konfiguracji NVE associate-vrf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Wszystkie 4 bramki są spójne — `show bgp l2vpn evpn` pokazuje `*>i`, `show bgp vrf TENANT-A` pokazuje `*>`, `show ip route vrf TENANT-A` wypisuje `segid: 50001 tunnelid: 0x0aff010c encap: VXLAN`, a `show forwarding ipv4 route` potwierdza zaprogramowane sąsiedztwo VXLAN w sprzęcie.',
      comparisonTable: {
        title: 'Macierz diagnostyczna czterech bramek EVPN (Objaw -> Przyczyna źródłowa)',
        headers: ['Status bramki', 'Obserwowany wynik NX-OS', 'Dokładna przyczyna awarii', 'Działanie naprawcze'],
        rows: [
          ['Bramka 1 błąd', 'Brak w `show bgp l2vpn evpn`', 'Sesja down, brak AF lub `retain route-target all` na Spine', 'Naprawić AF / retencję RR / `send-community extended`'],
          ['Bramka 2 błąd', 'Jest w `l2vpn evpn` bez `>` (`inaccessible`)', 'Brak `/32` VTEP (`Loopback1`) w underlay lub pętla AS/Cluster', 'Rozgłosić `Loopback1` w underlay / sprawdzić `ebgp-multihop`'],
          ['Bramka 3 błąd', '`*>` w `l2vpn evpn`, brak w `bgp vrf` / `l2route`', 'Niezgodne RT, brak `auto evpn` lub odrzut w `import map`', 'Wyrównać RT, dodać `route-target both auto evpn`, sprawdzić `import map`'],
          ['Bramka 4 błąd', 'Jest w `bgp vrf`, brak w `ip route` / `forwarding`', 'L3VNI SVI down, brak `ip forward`, `associate-vrf` lub `Router MAC`', 'Włączyć `vlan`/`svi` `ip forward`, `associate-vrf`, sprawdzić RMAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasa Type 5 `10.10.20.0/24` jest `*>i` w `show bgp l2vpn evpn` i obecna w `show bgp vrf TENANT-A`, lecz brak jej w `show ip route vrf TENANT-A`',
          causes: [
            'L3VNI SVI (`interface vlan 500`) jest `shutdown`, nie ma `ip forward` albo należy do niewłaściwego VRF.',
            'W `interface nve1` brakuje `member vni 50001 associate-vrf` (lub usunięto `Router MAC` / `ENCAP:8`).'
          ],
          resolution: [
            'Sprawdź `show nve vni 50001` oraz `show interface vlan 500`, potwierdzając stan `Up`, `ip forward` i `vrf member TENANT-A`.',
            'Zweryfikuj w `show bgp l2vpn evpn 10.10.20.0/24` obecność `ENCAP:8` oraz `Router MAC`.'
          ]
        },
        {
          symptom: 'Trasa widnieje w `show ip route vrf TENANT-A` z `segid: 50001`, lecz ruch ginie, a `show forwarding ipv4 route` pokazuje niekompletne/drop sąsiedztwo',
          causes: [
            'Wyczerpanie sprzętowych tablic TCAM/LPM na platformie Nexus 9300-EX/FX (`%IPFIB-2-FIB_ADJ_CREATE_FAIL`) albo sąsiad NVE `10.255.1.12` jest `Down`.',
            'Brak `Router MAC` na wychodzącej trasie Type 5 lub problemy z MTU w underlay do zdalnego VTEP.'
          ],
          resolution: [
            'Sprawdź `show hardware capacity forwarding` i `show nve peers` pod kątem stanu NVE i zajętości tablic ASIC.',
            'Sprawdź `show forwarding adjacency` i obecność `Router MAC` w `show bgp l2vpn evpn <prefix>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między pojawieniem się trasy w `show bgp l2vpn evpn` a w `show bgp vrf <name> ipv4 unicast`?',
          a: 'B1-B2: `show bgp l2vpn evpn` pokazuje wszystkie trasy EVPN odebrane od sąsiadów, podczas gdy `show bgp vrf` pokazuje tylko te, których Route Targets dopasowały się i zaimportowały do danego VRF. Szczegóły Senior: Bramka 1/2 (`l2vpn evpn`) przechowuje globalną tablicę EVPN. Do tabeli BGP VRF trafiają wyłącznie trasy po przejściu bestpath (`*>`) oraz Bramki 3 importu RT (`vrf context` + `import map`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli prefiks ma status `*>` w `show bgp l2vpn evpn`, ale brakuje go w `show bgp vrf TENANT-A`, które dwa elementy sprawdzasz natychmiast?',
          a: 'B1-B2: Sprawdź Route Targets (`route-target import ... evpn`) oraz ewentualną `import map` w `vrf TENANT-A`. Szczegóły Senior: Porównaj `Extcommunity: RT:...` z `show bgp l2vpn evpn <prefix>` z `show running-config vrf TENANT-A`. Najczęściej brakuje `route-target both auto evpn`, różnią się ASN w eBGP (`auto` nie pasuje) lub `import map` odrzuciła prefiks.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego trasa może istnieć w `show bgp vrf TENANT-A`, lecz nie zainstalować działającego sąsiedztwa VXLAN w `show ip route vrf TENANT-A` i `show forwarding`?',
          a: 'B1-B2: Interfejs L3VNI tenanta lub powiązanie VRF w `nve1` jest uszkodzone, albo brakuje Extended Communities (`ENCAP:8` / `Router MAC`). Szczegóły Senior: Instalacja trasy VXLAN w URIB/FIB (Bramka 4) wymaga aktywnego L3VNI SVI (`ip forward`, `vrf member TENANT-A`), `member vni <l3vni> associate-vrf` na `nve1`, `ENCAP:8` oraz `Router MAC` węzła wyjściowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas awarii, gdy `show bgp l2vpn evpn` pokazuje `(inaccessible)` przy wszystkich prefiksach zdalnego Leafu, dlaczego ping na `Loopback0` myli młodszych inżynierów?',
          a: 'B1-B2: Ponieważ BGP działa na `Loopback0`, natomiast EVPN Next-Hop wskazują `Loopback1` (`NVE`), więc `Loopback0` może odpowiadać mimo awarii `Loopback1`. Szczegóły Senior: Inżynierowie pingują `10.255.0.12` (`Loopback0`), widzą 0% strat i `Established` BGP, zakładając zdrowy underlay. Tymczasem `10.255.1.12` (`Loopback1` VTEP) brakuje w OSPF/eBGP, co unieważnia każdy EVPN Next-Hop na Bramce 2.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Wstrzykiwanie błędów i diagnostyka czterech bramek NX-OS EVPN',
        objectives: [
          'Odróżniać awarie Bramki 2 (Next-Hop), Bramki 3 (import RT) i Bramki 4 (L3VNI SVI) za pomocą dokładnych poleceń NX-OS',
          'Zbudować powtarzalną 4-etapową listę kontrolną weryfikacji'
        ],
        steps: [
          'Zasymuluj awarię Bramki 3: usuń `route-target both auto evpn` z `vrf TENANT-A` na Leaf-2 i potwierdź, że trasa zostaje `*>` w `show bgp l2vpn evpn`, znikając z `show bgp vrf TENANT-A`.',
          'Przywróć Bramkę 3 i zasymuluj awarię Bramki 4: wyłącz `interface vlan 500` (L3VNI SVI) na Leaf-2 oraz zaobserwuj zachowanie `show nve vni 50001` i `show ip route vrf TENANT-A`.',
          'Przywróć `no shutdown` na `interface vlan 500` i potwierdź gotowość VXLAN wszystkimi 4 poleceniami.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. evpn5d2b-cp-convergence-session-triage
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-cp-convergence-session-triage',
    {
      title: 'Збіжність EVPN, масштабування Peer-Template і тріаж сесій Control Plane',
      designBrief:
        'Оптимізуйте збіжність великих фабрик NX-OS EVPN через шаблони peer-template, update-group, graceful restart і BGP PIC/NHT та відпрацюйте тріаж типових збоїв сесій і RR.',
      overview:
        'У великих масштабах (сотні Leaf, тисячі VNI, десятки тисяч Type 2 MAC/IP) швидкість збіжності control plane та стабільність CPU залежать від пакування **BGP Update-Group** і однорідності **Peer-Template**. В NX-OS сусіди з однаковою вихідною політикою EVPN через `template peer` обʼєднуються в одну **BGP Update-Group**, формуючи кожен NLRI один раз замість формування для кожного сусіда окремо. Поєднання шаблонів із **BGP Next-Hop Tracking (NHT)** та **Graceful Restart** запобігає штормам під час оновлення Spine RR і дає чіткий сценарій тріажу для трьох класичних збоїв: порожній RR, `Established` без префіксів та застряглий імпорт.',
      keyConcepts: [
        {
          term: 'Peer Templates і пакування BGP Update-Group',
          detail: 'Кожна унікальна вихідна `route-map`, `send-community` чи зміна `next-hop` виокремлює сусіда в окрему Update-Group, змушуючи CPU Spine RR заново серіалізувати тисячі оновлень. Уніфікація всіх Leaf під один `template peer EVPN-CLIENTS` максимізує ефективність пакування та прискорює збіжність.'
        },
        {
          term: 'Подієвий Next-Hop Tracking (NHT) і BGP PIC',
          detail: 'Замість очікування 60-секундного сканера BGP реєструє всі EVPN Next-Hop (`Loopback1` `/32`) у **URIB Next-Hop Tracking**. При повній втраті VTEP у underlay URIB миттєво сповіщає BGP, запускаючи субсекундне відкликання або перемикання на резервний шлях vPC/Border.'
        },
        {
          term: 'Graceful Restart і `graceful-shutdown` при обслуговуванні Spine',
          detail: 'Перед перезавантаженням або оновленням Spine RR активуйте `graceful-restart` (або покладайтеся на другий Spine RR без розриву сервісу). Для планового виводу Leaf використовуйте `graceful-shutdown` (RFC 8326, `GSHUT`) або `isolate` для дренажу трафіку до вимкнення `nve1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Плейбук тріажу 1: На RR бракує маршрутів',
          detail: 'Перевірте `show bgp l2vpn evpn summary` на Spine RR -> якщо `PfxRcd = 0`: перевірте `retain route-target all` на Spine, а потім `show bgp l2vpn evpn neighbors <rr> advertised-routes` на Leaf, щоб упевнитися, що Leaf експортував маршрути з `l2route` і `send-community extended`.'
        },
        {
          title: 'Плейбук тріажу 2: Сесія Established без префіксів',
          detail: 'Перевірте активацію `address-family l2vpn evpn` з **обох** боків (`show bgp l2vpn evpn neighbors <ip>` capabilities). Сесія лише IPv4 показує `Established` у `show bgp summary`, тоді як у `show bgp l2vpn evpn summary` сусіда немає або 0 префіксів!'
        },
        {
          title: 'Плейбук тріажу 3: Вузькі місця збіжності на масштабі',
          detail: 'Відстежуйте `show bgp l2vpn evpn update-group` і `show bgp process` на черги `InQ`/`OutQ` та роздроблені Update-Group через індивідуальні `route-map` винятки на сусідах Spine RR.'
        },
        {
          title: 'Передумова, ризик та детермінований відкат',
          detail: 'Ніколи не виконуйте `clear bgp *` (жорсткий скид) на Spine RR у проді—це одночасно розриває всі сесії Leaf. Застосовуйте `clear bgp l2vpn evpn <ip> soft` для конкретного сусіда та знімайте `checkpoint pre-bgp-scale` перед тюнінгом шаблонів чи таймерів.'
        }
      ],
      cliTitles: [
        'Масштабований Peer-Template Spine RR, оптимізація Update-Group і Graceful Restart (Simulated evidence)',
        'Набір команд перевірки збіжності та тріажу Control Plane (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn update-group` обʼєднує всіх клієнтів Leaf в одну спільну Update-Group, черги `InQ` і `OutQ` дорівнюють `0`, можливість `graceful-restart` має статус `advertised and received`, а CPU Spine RR лишається низьким при інтенсивному оновленні MAC.',
      troubleshooting: [
        {
          symptom: 'Після перезавантаження Spine RR або масового старту VM збіжність control plane триває хвилини, а CPU `bgpd` перевантажений',
          causes: [
            'Кожного сусіда Leaf на Spine RR налаштовано окремо з дрібними відмінностями політик, що розбило BGP на десятки одиночних Update-Group.',
            'На Spine RR залишилися увімкненими `soft-reconfiguration inbound` або надмірні `debug bgp`.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn update-group` і зведіть усіх Leaf на один ідентичний `template peer`.',
            'Приберіть `soft-reconfiguration inbound` і вимкніть усі активні сеанси `debug bgp`.'
          ]
        },
        {
          symptom: 'Сусід BGP перебуває в `Established`, але `show bgp l2vpn evpn summary` показує `0` префіксів або сусід відсутній у списку EVPN',
          causes: [
            'Сесія узгодила лише `ipv4 unicast` через пропуск `address-family l2vpn evpn` з одного боку, або на Spine RR немає `retain route-target all`.',
            'На всіх Leaf відсутні активні `evpn -> vni` чи EVPN RT експорту у VRF, тому `l2route` не передає маршрутів у BGP.'
          ],
          resolution: [
            'Перевірте можливості `L2VPN EVPN` та `Extended community` у `show bgp neighbors <ip>`.',
            'Виконайте 3-кроковий тріаж: `retain route-target all` на Spine -> `advertised-routes` на Leaf -> `show l2route evpn mac all` на Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як політики BGP `template peer` прискорюють збіжність EVPN на Spine Route Reflector?',
          a: 'B1-B2: Обʼєднання Leaf під один ідентичний шаблон дозволяє BGP сформувати кожне оновлення один раз і скопіювати його всім Leaf в одній Update-Group. Деталі Senior: BGP пакує сусідів із однаковими вихідними політиками в одну Update-Group (`show bgp l2vpn evpn update-group`). Замість окремої серіалізації 50 000 оновлень для 64 Leaf Spine RR кодує пакет один раз на групу, різко знижуючи CPU та час збіжності.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому під час діагностики EVPN на Spine RR НІКОЛИ не можна виконувати `clear bgp *` (hard reset)?',
          a: 'B1-B2: Жорсткий скид розриває сесії з усіма Leaf дата-центру одночасно і викликає шторм перепідключення в control plane. Деталі Senior: Використовуйте `clear bgp l2vpn evpn <specific-peer-ip> soft in` або `soft out` (через Route Refresh), щоб TCP 179 лишався `Established`, а перерахунок відбувся лише для цільового сусіда.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як BGP Next-Hop Tracking (NHT) покращує перемикання EVPN, коли віддалений Leaf VTEP повністю втрачає всі аплінки?',
          a: 'B1-B2: Замість очікування до 60 секунд періодичного сканера BGP, NHT миттєво повідомляє BGP про зникнення маршруту до VTEP в underlay. Деталі Senior: BGP реєструє кожен EVPN Next-Hop (`Loopback1` `/32`) у URIB. Щойно OSPF/IS-IS/underlay-eBGP видаляє `/32` маршрут загиблого Leaf чи Border VTEP, URIB одразу інформує BGP для субсекундного перемикання на резервний шлях vPC або Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть точну послідовність тріажу, коли щойно змонтований Leaf показує `Established` з обома Spine RR, але `PfxRcd = 0`.',
          a: 'B1-B2: Перевірте узгодження можливості `L2VPN EVPN` з обох боків, `retain route-target all` на Spine і наявність локальних VNI/VRF на Leaf. Деталі Senior: (1) У `show bgp l2vpn evpn neighbors <rr>` підтвердьте `advertised and received` для `L2VPN EVPN` і `Extended community`. (2) На Spine RR перевірте `retain route-target all` та `advertised-routes` до нового Leaf. (3) На Leaf переконайтеся, що налаштовані RT `evpn -> vni`/`vrf` і маршрути не відкидаються як `(inaccessible)` для `Loopback1`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оптимізація BGP Update-Group і тріаж сесій EVPN',
        objectives: [
          'Перевірити консолідацію Update-Group через `template peer` на Spine RR',
          'Відпрацювати структурований тріаж 3 сценаріїв (порожній RR, порожня сесія Established, застряглий імпорт)'
        ],
        steps: [
          'Налаштуйте Leaf-1 і Leaf-2 на Spine-1 через `template peer EVPN-LEAF-CLIENTS` і перевірте, що `show bgp l2vpn evpn update-group` обʼєднує їх в одну Update-Group.',
          'Тимчасово додайте тестовий вихідний `route-map` лише до Leaf-2 на Spine-1 і зафіксуйте розкол на дві Update-Group; приберіть його для відновлення пакування.',
          'Виконайте `show bgp l2vpn evpn summary`, `show bgp l2vpn evpn statistics` та `show bgp l2vpn evpn neighbors <ip>` як базовий чекліст здоровʼя.'
        ]
      }
    },
    {
      title: 'Konwergencja EVPN, skalowanie Peer-Template i triaż sesji Control Plane',
      designBrief:
        'Zoptymalizuj konwergencję dużych fabrików NX-OS EVPN za pomocą szablonów peer-template, update-group, graceful restart i BGP PIC/NHT oraz wykonuj deterministyczny triaż awarii RR i sesji.',
      overview:
        'W dużej skali (setki Leafów, tysiące VNI, dziesiątki tysięcy tras Type 2 MAC/IP) szybkość konwergencji control plane i stabilność CPU zależą od pakowania **BGP Update-Group** oraz jednolitości **Peer-Template**. W NX-OS sąsiedzi o identycznej polityce wychodzącej EVPN dzięki `template peer` trafiają do jednej **BGP Update-Group**, serializując każdy NLRI raz zamiast osobno per sąsiad. Połączenie szablonów z **BGP Next-Hop Tracking (NHT)** i **Graceful Restart** zapobiega burzom podczas aktualizacji Spine RR i daje jasny schemat triażu trzech klasycznych awarii: brak tras na RR, `Established` bez prefiksów oraz zablokowany import.',
      keyConcepts: [
        {
          term: 'Peer Templates i pakowanie BGP Update-Group',
          detail: 'Każda odrębna wychodząca `route-map`, `send-community` czy reguła `next-hop` wydziela sąsiada do osobnej Update-Group, zmuszając CPU Spine RR do wielokrotnej serializacji tysięcy aktualizacji. Standaryzacja wszystkich Leafów pod jednym `template peer EVPN-CLIENTS` maksymalizuje upakowanie i skraca konwergencję.'
        },
        {
          term: 'Sterowany zdarzeniami Next-Hop Tracking (NHT) i BGP PIC',
          detail: 'Zamiast czekać 60 sekund na okresowy skaner, BGP rejestruje wszystkie EVPN Next-Hop (`Loopback1` `/32`) w **URIB Next-Hop Tracking**. Po całkowitej utracie VTEP w underlay URIB natychmiast powiadamia BGP, uruchamiając subsekundowe wycofanie lub przełączenie na zapasową ścieżkę vPC/Border.'
        },
        {
          term: 'Graceful Restart i `graceful-shutdown` podczas prac na Spine',
          detail: 'Przed restartem lub aktualizacją Spine RR włącz `graceful-restart` (lub oprzyj się na drugim Spine RR bez przerwy w ruchu). Do planowego wycofania Leafu użyj `graceful-shutdown` (RFC 8326, `GSHUT`) albo `isolate` przed wyłączeniem `nve1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Scenariusz triażu 1: Brak tras na RR',
          detail: 'Sprawdź `show bgp l2vpn evpn summary` na Spine RR -> jeśli `PfxRcd = 0`: zweryfikuj `retain route-target all` na Spine, a następnie `show bgp l2vpn evpn neighbors <rr> advertised-routes` na Leafie, by sprawdzić, czy Leaf faktycznie eksportuje z `l2route` i `send-community extended`.'
        },
        {
          title: 'Scenariusz triażu 2: Sesja Established bez prefiksów',
          detail: 'Zweryfikuj aktywację `address-family l2vpn evpn` po **obu** stronach (`show bgp l2vpn evpn neighbors <ip>` capabilities). Sesja wyłącznie IPv4 pokazuje `Established` w `show bgp summary`, gdy w `show bgp l2vpn evpn summary` sąsiad nie istnieje lub ma 0 prefiksów!'
        },
        {
          title: 'Scenariusz triażu 3: Wąskie gardła konwergencji w skali',
          detail: 'Monitoruj `show bgp l2vpn evpn update-group` oraz `show bgp process` pod kątem kolejek `InQ`/`OutQ` i pofragmentowanych Update-Group wynikających z indywidualnych wyjątków `route-map` na sąsiadach Spine RR.'
        },
        {
          title: 'Warunek wstępny, ryzyko i deterministyczne wycofanie',
          detail: 'Nigdy nie wykonuj `clear bgp *` (twardego resetu) na Spine RR w produkcji — zrywa to wszystkie sesje Leafów naraz. Celuj zawsze w pojedynczego sąsiada (`clear bgp l2vpn evpn <ip> soft`) i utwórz `checkpoint pre-bgp-scale` przed strojeniem szablonów lub timerów.'
        }
      ],
      cliTitles: [
        'Skalowalny Peer-Template Spine RR, optymalizacja Update-Group i Graceful Restart (Simulated evidence)',
        'Zestaw poleceń weryfikacji konwergencji i triażu Control Plane (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn update-group` grupuje wszystkich klientów Leaf w jednej wspólnej Update-Group, kolejki `InQ` i `OutQ` wynoszą `0`, możliwość `graceful-restart` ma status `advertised and received`, a CPU Spine RR pozostaje niskie przy dużej rotacji MAC.',
      troubleshooting: [
        {
          symptom: 'Konwergencja control plane po restarcie Spine RR lub masowym starcie VM trwa minuty przy wysokim obciążeniu CPU `bgpd`',
          causes: [
            'Każdy sąsiad Leaf na Spine RR był konfigurowany osobno z drobnymi różnicami polityk, rozbijając BGP na dziesiątki jednoelementowych Update-Group.',
            'Na Spine RR pozostały włączone `soft-reconfiguration inbound` lub nadmiarowe sesje `debug bgp`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn update-group` i ujednolić wszystkie Leafy pod jednym identycznym `template peer`.',
            'Usuń `soft-reconfiguration inbound` i wyłącz wszelkie aktywne sesje `debug bgp`.'
          ]
        },
        {
          symptom: 'Sąsiad BGP jest `Established`, lecz `show bgp l2vpn evpn summary` pokazuje `0` wymienionych prefiksów lub brak sąsiada w zestawieniu EVPN',
          causes: [
            'Sesja wynegocjowała tylko `ipv4 unicast` z powodu braku `address-family l2vpn evpn` po jednej stronie, albo na Spine RR pominięto `retain route-target all`.',
            'Wszystkie Leafy nie mają aktywnego eksportu RT w `evpn -> vni` ani `vrf`, więc `l2route` nie przekazuje tras do BGP.'
          ],
          resolution: [
            'Sprawdź możliwości `L2VPN EVPN` i `Extended community` w `show bgp neighbors <ip>`.',
            'Przejdź 3-krokowy triaż: `retain route-target all` na Spine -> `advertised-routes` na Leafie -> `show l2route evpn mac all` na Leafie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób szablony BGP `template peer` przyspieszają konwergencję EVPN na Spine Route Reflectorze?',
          a: 'B1-B2: Grupowanie Leafów pod jednym identycznym szablonem pozwala BGP zbudować każdą aktualizację raz i skopiować ją do wszystkich Leafów w tej samej Update-Group. Szczegóły Senior: BGP pakuje sąsiadów o identycznych politykach wychodzących do jednej Update-Group (`show bgp l2vpn evpn update-group`). Zamiast formatować 50 000 wpisów osobno dla 64 Leafów, Spine RR serializuje aktualizację raz na grupę, drastycznie obniżając CPU i czas konwergencji.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego podczas diagnostyki EVPN na Spine RR NIGDY nie wolno uruchamiać `clear bgp *` (hard reset)?',
          a: 'B1-B2: Twardy reset rozłącza wszystkie Leafy w centrum danych naraz i wywołuje ogromną burzę ponownego zestawiania w control plane. Szczegóły Senior: Używaj `clear bgp l2vpn evpn <specific-peer-ip> soft in` lub `soft out` (wykorzystując Route Refresh), dzięki czemu sesja TCP 179 pozostaje `Established`, a przeliczenie dotyczy wyłącznie wskazanego sąsiada.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak BGP Next-Hop Tracking (NHT) przyspiesza przełączenie EVPN, gdy zdalny Leaf VTEP straci wszystkie uplinki?',
          a: 'B1-B2: Zamiast czekać nawet 60 sekund na okresowy skaner BGP, NHT natychmiast informuje BGP o zniknięciu trasy do tego VTEP w underlay. Szczegóły Senior: BGP rejestruje każdy EVPN Next-Hop (`Loopback1` `/32`) w URIB. W chwili gdy OSPF/IS-IS/underlay-eBGP usunie trasę `/32` utraconego Leafu lub Border VTEP, URIB natychmiast alarmuje BGP, wywołując subsekundowe przełączenie na zapasowy vPC lub Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Opisz dokładną procedurę triażu, gdy świeżo uruchomiony Leaf pokazuje `Established` do obu Spine RR przy `PfxRcd = 0`.',
          a: 'B1-B2: Potwierdź wynegocjowanie możliwości `L2VPN EVPN` po obu stronach, sprawdź `retain route-target all` na Spine oraz zweryfikuj obecność lokalnych VNI/VRF na Leafach. Szczegóły Senior: (1) W `show bgp l2vpn evpn neighbors <rr>` sprawdź `advertised and received` dla `L2VPN EVPN` i `Extended community`. (2) Na Spine RR zweryfikuj `retain route-target all` oraz `advertised-routes` w stronę nowego Leafu. (3) Na Leafie sprawdź RT `evpn -> vni`/`vrf` i brak statusu `(inaccessible)` dla `Loopback1`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Optymalizacja BGP Update-Group i triaż sesji EVPN',
        objectives: [
          'Zweryfikować konsolidację Update-Group przy użyciu `template peer` na Spine RR',
          'Przeprowadzić ustrukturyzowany triaż 3 scenariuszy (brak tras na RR, pusta sesja Established, zatrzymany import)'
        ],
        steps: [
          'Skonfiguruj Leaf-1 i Leaf-2 na Spine-1 przez `template peer EVPN-LEAF-CLIENTS` i sprawdź, że `show bgp l2vpn evpn update-group` łączy oba węzły w jedną Update-Group.',
          'Tymczasowo podepnij testową wychodzącą `route-map` wyłącznie pod Leaf-2 na Spine-1 i zaobserwuj rozpad na dwie Update-Group; usuń ją, aby przywrócić wspólne pakowanie.',
          'Wykonaj `show bgp l2vpn evpn summary`, `show bgp l2vpn evpn statistics` oraz `show bgp l2vpn evpn neighbors <ip>` jako bazową listę kontrolną.'
        ]
      }
    }
  );
})();
