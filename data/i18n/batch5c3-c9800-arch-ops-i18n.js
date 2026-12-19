// Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Masterclass — Module 3 Localization (Subcat c9800-ewlc-architecture-ops, 20 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, IOS-XE identifiers (wncd, CAPWAP, DTLS, ra-trace), bug IDs, API paths, protocol names & acronyms in English.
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
    'c9800-ewlc-architecture-ops',
    {
      name: 'Експертна експлуатація Cisco Catalyst 9800 (IOS-XE 17.15)',
      summary:
        'Апаратна та віртуальна архітектура C9800, CAPWAP/DTLS, FlexConnect, Tags/Profiles, AAA/ISE, Mobility, HA SSO, передзавантаження AP, обмеження ISSU, Catalyst Center Assurance і Radioactive Trace.'
    },
    {
      name: 'Ekspercka eksploatacja Cisco Catalyst 9800 (IOS-XE 17.15)',
      summary:
        'Architektura sprzętowa i wirtualna C9800, CAPWAP/DTLS, FlexConnect, Tags/Profiles, AAA/ISE, Mobility, HA SSO, wstępne pobieranie obrazów AP, ograniczenia ISSU, Catalyst Center Assurance oraz Radioactive Trace.'
    }
  );

  // =========================================================================
  // 1. c9800-ops-platform-models-arch
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-platform-models-arch',
    {
      title: 'Моделі платформ Catalyst 9800 (40/80/L/CL/EWC), кошики балансування IOS-XE wncd та розділення площин керування й даних',
      designBrief:
        'Спроєктувати апаратні та віртуальні розгортання Catalyst 9800 шляхом розподілу кількості процесів площини керування wncd, розділення площини даних QFP/DPDK та привʼязки Site Tag на платформах C9800-80, C9800-40, C9800-L, C9800-CL і EWC.',
      overview:
        'На відміну від монолітних контролерів AireOS, **Catalyst 9800** працює під керуванням **IOS-XE** із суворим розділенням між **площиною керування** (`IOSd` + кілька процесів демона **WNCd** + `WNCmgrd` + `smand`), **площиною даних** (апаратний процесор `QFP` / Cisco QuantumFlow Processor на фізичних аплаєнсах або віртуальна комутація `DPDK` на C9800-CL) та **площиною управління** (`pubd`, `confd`, `nginx`). Кожен **Site Tag** привʼязує всі свої AP до одного екземпляра `wncd`, тому збалансований розмір Site Tag критично важливий, щоб не перевантажити одне ядро CPU, поки сусідні ядра `wncd` простоюють.',
      keyConcepts: [
        {
          term: 'Багатопроцесна модель wncd',
          detail: 'Підтверджена кількість екземплярів `wncd` на платформу: `C9800-L` (1), `C9800-40` (5), `C9800-80` (8), `C9800-CL` Small (1), Medium (3), Large (7). `WNCmgrd` призначає кожну AP, що підключається, до процесу `wncd` на основі привʼязки Site Tag та евристик балансування навантаження.'
        },
        {
          term: 'Привʼязка Site Tag і кошики балансування навантаження',
          detail: 'Усі AP зі спільним Site Tag потрапляють на один і той самий екземпляр `wncd`, завдяки чому роумінг усередині майданчика лишається внутрішньопроцесним без затримок міжпроцесної взаємодії IPC. В IOS-XE 17.15.x команда `wireless tag site <name> load <ap-count>` (у підтримуваних збірках) або грамотний поділ Site Tag запобігають насиченню одного ядра `wncd` на C9800-80 великим майданчиком на 1 500 AP.'
        },
        {
          term: 'Розділення площин даних QFP проти DPDK',
          detail: 'Фізичні `C9800-40`/`C9800-80`/`C9800-L` пересилають пакети даних CAPWAP у спеціалізованому ASIC/QFP (CPP/DP), тоді як `C9800-CL` використовує poll-mode драйвери `vNIC` DPDK на ESXi/KVM/у хмарі. Шторми площини керування або перезавантаження GUI у `nginx`/`confd` не розривають активне пересилання трафіку клієнтів.'
        }
      ],
      architectureDetails: [
        'Базовий вибір моделі (завжди звіряйте ліміти даташиту для конкретної версії перед закупівлею): `C9800-L` підходить для малих кампусів/філій (до ~250 AP / 5 000 клієнтів, 10 Gbps); `C9800-40` — для середніх кампусів (~2 000 AP / 32 000 клієнтів, 40 Gbps); `C9800-80` — для великих кампусів (~6 000 AP / 64 000 клієнтів, 80 Gbps); `C9800-CL` масштабується у варіантах S/M/L (1 000 / 3 000 / 6 000 AP) залежно від vCPU/RAM/SR-IOV; `EWC` (Embedded Wireless Controller на AP Catalyst 91xx) — для мікрофілій (~100 AP / 2 000 клієнтів зі спрощеним набором функцій).',
        'Припущення щодо операційного масштабу: максимальні цифри AP і клієнтів передбачають стандартну інтенсивність телеметрії, обмежені списки ACL і рівномірний розподіл `wncd`. Розміщення >500–1 000 AP у `default-site-tag` руйнує горизонтальне масштабування `wncd`, бо всі AP потрапляють на один екземпляр `wncd`.',
        'Передумова та попередження про ризик: зміна призначень Site Tag для ребалансування CPU `wncd` змушує кожну зачеплену AP розірвати сесію CAPWAP, перезавантажити конфігурацію та короткочасно відʼєднати активних клієнтів. Ніколи не міняйте теги AP масово в пікові бізнес-години.',
        'Детермінований відкат: збережіть робочу конфігурацію (`show running-config`) і зафіксуйте `show ap tag summary` перед перенесенням AP між Site Tag; для відкату поверніть привʼязки policy/site tag через `ap <ethernet-mac>` і підтвердьте повернення AP на початковий екземпляр `wncd`.'
      ],
      cliTitles: [
        'Перевірка процесів wncd, розподілу Site Tag і стану площин керування/даних (Simulated)',
        'Попередній розрахунок Site Tag для збалансованого розподілу навантаження wncd (Simulated)'
      ],
      expected:
        'Simulated evidence: `show processes platform | include wncd` перелічує очікувану кількість екземплярів демона (наприклад, 8 на C9800-80, 5 на C9800-40, 1 на C9800-L, 3 на C9800-CL Medium), а `show wireless loadbalance ap affinity wncd <n>` підтверджує рівномірний розподіл AP за Site Tag замість привʼязки до одного ядра.',
      comparisonTable: {
        title: 'Порівняння платформ Catalyst 9800 (орієнтовний масштаб — звіряйте даташит для точної збірки)',
        headers: ['Платформа', 'Екземпляри wncd', 'Орієнтовний макс. AP / клієнтів', 'Рушій площини даних', 'Основний сценарій використання'],
        rows: [
          ['**C9800-L** (`-F` / `-C`)', '1', '250 AP / 5 000 клієнтів', 'Апаратний CPU/DP (10 Gbps)', 'Малий кампус, консолідація філій'],
          ['**C9800-40**', '5', '2 000 AP / 32 000 клієнтів', 'QFP / ASIC (40 Gbps)', 'Ядро середнього/великого кампусу'],
          ['**C9800-80**', '8', '6 000 AP / 64 000 клієнтів', 'QFP / ASIC (80 Gbps)', 'Велике підприємство / головний офіс'],
          ['**C9800-CL** (S / M / L)', '1 / 3 / 7', '1 000 / 3 000 / 6 000 AP', 'DPDK virtual NIC (ESXi/KVM/Cloud)', 'Приватний ЦОД, AWS/Azure/GCP, хаб Flex'],
          ['**EWC (на C91xx AP)**', '1 (вбудований)', 'До ~100 AP / 2 000 клієнтів', 'Локальний вбудований DP AP', 'Мікрофілія без окремого WLC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одне ядро `wncd` показує 85–95% CPU, поки сусідні ядра `wncd` залишаються нижче 15%, викликаючи повільне підключення AP і таймаути EAP',
          causes: [
            'Забагато AP (наприклад, >1 000) призначено до `default-site-tag` або єдиного монолітного кампусного Site Tag.',
            'Майданчик із високою плинністю клієнтів (гостьовий/стадіон) потрапив у той самий кошик `wncd`, що й інший навантажений майданчик під час поетапного старту.'
          ],
          resolution: [
            'Перевірте `show wireless loadbalance ap affinity wncd <id>` і `show ap tag summary`.',
            'Розділіть занадто великі Site Tag на теги будівель/зон під час вікна обслуговування, щоб `WNCmgrd` перерозподілив їх на вільні кошики `wncd`; відстежуйте CPU та роумінг усередині майданчика після зміни.'
          ]
        },
        {
          symptom: 'Віртуальний контролер C9800-CL зазнає втрат пакетів і високого джитера голосу попри низьке середнє завантаження vCPU',
          causes: [
            'Увімкнено енергозбереження CPU на ESXi/KVM, відсутнє резервування CPU/RAM або непідтримуваний адаптер vNIC без оптимізації DPDK.'
          ],
          resolution: [
            'Установіть 100% резервування CPU/RAM, вимкніть тротлінг живлення гіпервізора (режим High Performance), перевірте параметри `vmxnet3` / SR-IOV згідно з інструкцією розгортання C9800-CL та еквівалентну статистику `show platform hardware qfp`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco Catalyst 9800 розділяє керування AP між кількома процесами `wncd` замість одного процесу?',
          a: 'B1-B2: Це розподіляє роботу між кількома ядрами CPU, щоб один контролер надійно обслуговував тисячі AP. Детально (Senior): IOS-XE запускає від 1 до 8 екземплярів `wncd` залежно від заліза (`L`:1, `40`:5, `80`:8, `CL` S/M/L: 1/3/7). Привʼязка Site Tag до одного `wncd` усуває блокування IPC при внутрішньому роумінгу, ізолює радіус ураження при збої та забезпечує лінійне багатоядерне масштабування.',
          difficulty: 'Senior'
        },
        {
          q: 'Що трапиться на практиці, якщо інженер розмістить 2 000 кампусних AP у `default-site-tag` на C9800-80?',
          a: 'B1-B2: Усі 2 000 AP керуватимуться одним процесом CPU, марнуючи сім інших ядер. Детально (Senior): Оскільки Site Tag визначає привʼязку до `wncd`, усі 2 000 AP у `default-site-tag` закріпляться за одним із 8 ядер `wncd`, створюючи жорсткі черги для EAP, DHCP snooping, роумінгу й оновлень RRM, тоді як решта 7 екземплярів `wncd` майже не працюватимуть.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Catalyst 9800 запобігає розриву трафіку клієнтів у разі збою GUI площини управління або високого навантаження SNMP?',
          a: 'Площини керування (`IOSd`/`wncd`), даних (`QFP`/`DPDK`) та управління (`nginx`/`confd`/`pubd`) працюють в ізольованих підсистемах. Трафік даних CAPWAP пересилається безпосередньо апаратним QFP або потоками DPDK, не проходячи через вебінтерфейс чи демони RESTCONF.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли доцільно обрати `C9800-CL` Medium замість фізичного `C9800-40` для центрального хаба філій FlexConnect?',
          a: 'Центральні хаби FlexConnect здебільшого пропускають лише трафік керування CAPWAP (філії з локальною комутацією пересилають дані локально), тому пропускна здатність ASIC QFP 40 Gbps часто зайва. `C9800-CL` Medium (3 `wncd`, ~3 000 AP) добре підходить для віртуалізованих HA ЦОД із простішою хмарною портативністю за умови суворого резервування vCPU/RAM і тюнінгу NIC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування кошиків wncd на C9800 для кампусу на 1 800 AP',
        objectives: ['Розподілити цільові Site Tag між C9800-40 (5 wncd) та C9800-80 (8 wncd)', 'Задокументувати кроки відкату для міграцій Site Tag'],
        steps: [
          'Проінвентаризуйте умовні будівлі кампусу на загальну кількість 1 800 AP (не використовуючи `default-site-tag` у продакшені).',
          'Спроєктуйте Site Tag, утримуючи кожен тег у керованих межах RF/роумінгу (зазвичай <250–400 AP на Site Tag у режимі Local залежно від припущень щодо плинності).',
          'Складіть симульований чеклист перевірки `show processes platform | include wncd` і `show wireless loadbalance ap affinity`.'
        ]
      }
    },
    {
      title: 'Modele platform Catalyst 9800 (40/80/L/CL/EWC), koszyki równoważenia IOS-XE wncd oraz separacja płaszczyzn sterowania i danych',
      designBrief:
        'Zaprojektuj sprzętowe i wirtualne wdrożenia Catalyst 9800, mapując liczbę procesów sterujących wncd, separację płaszczyzny danych QFP/DPDK oraz powinowactwo Site Tag dla modeli C9800-80, C9800-40, C9800-L, C9800-CL i EWC.',
      overview:
        'W przeciwieństwie do monolitycznych kontrolerów AireOS, **Catalyst 9800** działa na **IOS-XE** z rygorystyczną separacją **płaszczyzny sterowania** (`IOSd` + wiele procesów demona **WNCd** + `WNCmgrd` + `smand`), **płaszczyzny danych** (`QFP` / Cisco QuantumFlow Processor na urządzeniach sprzętowych lub wirtualne przekazywanie `DPDK` na C9800-CL) i **płaszczyzny zarządzania** (`pubd`, `confd`, `nginx`). Każdy **Site Tag** wiąże wszystkie swoje AP z jedną instancją `wncd`, dlatego odpowiednie wymiarowanie Site Tag jest kluczowe, by nie przeciążyć jednego rdzenia CPU, gdy pozostałe `wncd` są bezczynne.',
      keyConcepts: [
        {
          term: 'Wieloinstancyjny model procesów wncd',
          detail: 'Zweryfikowana liczba instancji `wncd` na platformę: `C9800-L` (1), `C9800-40` (5), `C9800-80` (8), `C9800-CL` Small (1), Medium (3), Large (7). `WNCmgrd` przypisuje każdy dołączający AP do procesu `wncd` na podstawie powinowactwa Site Tag oraz heurystyk równoważenia.'
        },
        {
          term: 'Powinowactwo Site Tag i koszyki równoważenia obciążenia',
          detail: 'Wszystkie AP dzielące ten sam Site Tag trafiają na dokładnie tę samą instancję `wncd`, dzięki czemu roaming wewnątrz lokalizacji odbywa się wewnątrz procesu bez opóźnień IPC. W IOS-XE 17.15.x polecenie `wireless tag site <name> load <ap-count>` (w obsługiwanych wydaniach) lub właściwy podział Site Tag zapobiegają wysyceniu jednego rdzenia `wncd` na C9800-80 przez ogromny obiekt 1 500 AP.'
        },
        {
          term: 'Separacja płaszczyzny danych QFP vs DPDK',
          detail: 'Fizyczne `C9800-40`/`C9800-80`/`C9800-L` przekazują pakiety danych CAPWAP w dedykowanym ASIC/QFP (CPP/DP), natomiast `C9800-CL` wykorzystuje sterowniki poll-mode `vNIC` DPDK na ESXi/KVM/w chmurze. Burze sterowania czy przeładowania GUI w `nginx`/`confd` nie zrywają aktywnego ruchu klientów.'
        }
      ],
      architectureDetails: [
        'Bazowy dobór modelu (przed zakupem zawsze sprawdzaj limity w karcie katalogowej dla konkretnego wydania): `C9800-L` pasuje do małych kampusów/oddziałów (do ~250 AP / 5 000 klientów, 10 Gbps); `C9800-40` do średnich kampusów (~2 000 AP / 32 000 klientów, 40 Gbps); `C9800-80` do dużych kampusów (~6 000 AP / 64 000 klientów, 80 Gbps); `C9800-CL` skaluje się w wariantach S/M/L (1 000 / 3 000 / 6 000 AP) zależnie od vCPU/RAM/SR-IOV; `EWC` (Embedded Wireless Controller na AP Catalyst 91xx) do mikrooddziałów (~100 AP / 2 000 klientów z uproszczonymi funkcjami).',
        'Założenie skali operacyjnej: maksymalne liczby AP i klientów zakładają standardowy poziom telemetrii, ograniczone reguły ACL i równomierny rozkład `wncd`. Umieszczenie >500–1 000 AP w `default-site-tag` łamie skalowanie poziome `wncd`, bo wszystkie AP lądują na jednej instancji `wncd`.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana przypisań Site Tag w celu zrównoważenia CPU `wncd` wymusza zerwanie sesji CAPWAP każdego dotkniętego AP, przeładowanie konfiguracji i krótkie rozłączenie aktywnych klientów. Nigdy nie przepinaj tagów masowo w godzinach szczytu.',
        'Deterministyczny rollback: wyeksportuj aktywną konfigurację (`show running-config`) i zapisz `show ap tag summary` przed przenoszeniem AP między Site Tag; aby wycofać zmiany, przywróć mapowania policy/site tag przez `ap <ethernet-mac>` i potwierdź powrót AP do pierwotnej instancji `wncd`.'
      ],
      cliTitles: [
        'Inspekcja procesów wncd, rozkładu Site Tag i zdrowia płaszczyzn sterowania/danych (Simulated)',
        'Wstępne wymiarowanie Site Tag pod równomierne obciążenie wncd (Simulated)'
      ],
      expected:
        'Simulated evidence: `show processes platform | include wncd` wypisuje oczekiwaną liczbę instancji demona (np. 8 na C9800-80, 5 na C9800-40, 1 na C9800-L, 3 na C9800-CL Medium), a `show wireless loadbalance ap affinity wncd <n>` potwierdza równomierne rozłożenie AP według Site Tag zamiast przypięcia do jednego rdzenia.',
      comparisonTable: {
        title: 'Porównanie platform Catalyst 9800 (skala referencyjna — sprawdź kartę katalogową dla dokładnej wersji)',
        headers: ['Platforma', 'Instancje wncd', 'Referencyjne maks. AP / klientów', 'Silnik płaszczyzny danych', 'Główne zastosowanie'],
        rows: [
          ['**C9800-L** (`-F` / `-C`)', '1', '250 AP / 5 000 klientów', 'Sprzętowy CPU/DP (10 Gbps)', 'Mały kampus, konsolidacja oddziałów'],
          ['**C9800-40**', '5', '2 000 AP / 32 000 klientów', 'QFP / ASIC (40 Gbps)', 'Rdzeń średniego i dużego kampusu'],
          ['**C9800-80**', '8', '6 000 AP / 64 000 klientów', 'QFP / ASIC (80 Gbps)', 'Duże przedsiębiorstwo / centrala HQ'],
          ['**C9800-CL** (S / M / L)', '1 / 3 / 7', '1 000 / 3 000 / 6 000 AP', 'DPDK virtual NIC (ESXi/KVM/Cloud)', 'Prywatne DC, AWS/Azure/GCP, hub Flex'],
          ['**EWC (na C91xx AP)**', '1 (wbudowany)', 'Do ~100 AP / 2 000 klientów', 'Lokalny wbudowany DP AP', 'Mikrooddział bez dedykowanego WLC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jeden rdzeń `wncd` osiąga 85–95% CPU, podczas gdy sąsiednie rdzenie `wncd` pozostają poniżej 15%, powodując wolne dołączanie AP i przekroczenia czasu EAP',
          causes: [
            'Zbyt wiele AP (np. >1 000) przypisano do `default-site-tag` lub jednego monolitycznego kampusowego Site Tag.',
            'Lokalizacja o wysokiej rotacji klientów (goście/stadion) trafiła do tego samego koszyka `wncd` co inny obciążony obiekt podczas etapowego startu.'
          ],
          resolution: [
            'Sprawdź `show wireless loadbalance ap affinity wncd <id>` i `show ap tag summary`.',
            'Podziel przerośnięte Site Tag na tagi budynków/stref w oknie serwisowym, aby `WNCmgrd` rozłożył je na wolne koszyki `wncd`; monitoruj CPU i roaming wewnątrz lokalizacji po zmianie.'
          ]
        },
        {
          symptom: 'Wirtualny kontroler C9800-CL gubi pakiety i ma wysoki jitter głosu mimo niskiego średniego użycia vCPU',
          causes: [
            'Włączone oszczędzanie energii CPU na ESXi/KVM, brak rezerwacji CPU/RAM lub nieobsługiwany adapter vNIC bez optymalizacji DPDK.'
          ],
          resolution: [
            'Ustaw 100% rezerwacji CPU/RAM, wyłącz oszczędzanie energii hypervisora (profil High Performance), zweryfikuj `vmxnet3` / SR-IOV zgodnie z przewodnikiem C9800-CL i sprawdź odpowiednik statystyk `show platform hardware qfp`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco Catalyst 9800 dzieli obsługę AP między wiele procesów `wncd` zamiast jednego?',
          a: 'B1-B2: Rozkłada pracę na wiele rdzeni CPU, dzięki czemu jeden kontroler niezawodnie obsługuje tysiące AP. Szczegóły Senior: IOS-XE uruchamia od 1 do 8 instancji `wncd` zależnie od sprzętu (`L`:1, `40`:5, `80`:8, `CL` S/M/L: 1/3/7). Przypięcie Site Tag do jednego `wncd` eliminuje blokady IPC przy roamingu lokalnym, ogranicza zasięg awarii i umożliwia liniowe skalowanie wielordzeniowe.',
          difficulty: 'Senior'
        },
        {
          q: 'Co stanie się operacyjnie, jeśli inżynier wrzuci 2 000 kampusowych AP do `default-site-tag` na C9800-80?',
          a: 'B1-B2: Wszystkie 2 000 AP obsłuży jeden proces CPU, marnując siedem pozostałych rdzeni. Szczegóły Senior: Ponieważ Site Tag wyznacza powinowactwo `wncd`, 2 000 AP w `default-site-tag` przypnie się do jednego z 8 rdzeni `wncd` — tworząc kolejki dla EAP, DHCP snooping, roamingu i aktualizacji RRM, podczas gdy pozostałe 7 instancji `wncd` będzie prawie bezczynnych.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób Catalyst 9800 chroni ruch klientów przed awarią GUI płaszczyzny zarządzania lub intensywnym odpytywaniem SNMP?',
          a: 'Płaszczyzny sterowania (`IOSd`/`wncd`), danych (`QFP`/`DPDK`) i zarządzania (`nginx`/`confd`/`pubd`) działają w odizolowanych podsystemach. Ruch danych CAPWAP jest przekazywany bezpośrednio przez sprzętowy QFP lub wątki DPDK z pominięciem GUI i demonów RESTCONF.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy wybrać `C9800-CL` Medium zamiast fizycznego `C9800-40` jako centralny hub dla oddziałów FlexConnect?',
          a: 'Centralne huby FlexConnect przenoszą głównie ruch sterowania CAPWAP (oddziały z lokalnym przełączaniem przekazują dane lokalnie), więc 40 Gbps w ASIC QFP bywa zbędne. `C9800-CL` Medium (3 `wncd`, ~3 000 AP) świetnie pasuje do wirtualizowanych centrów danych HA z łatwiejszą przenośnością chmurową, pod warunkiem ścisłych rezerwacji vCPU/RAM i strojenia NIC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt koszyków wncd na C9800 dla kampusu 1 800 AP',
        objectives: ['Rozmapuj docelowe Site Tag na C9800-40 (5 wncd) vs C9800-80 (8 wncd)', 'Udokumentuj kroki rollbacku przy migracji Site Tag'],
        steps: [
          'Zinwentaryzuj hipotetyczne budynki kampusu liczące łącznie 1 800 AP (nigdy nie używając `default-site-tag` na produkcji).',
          'Zaprojektuj Site Tag, utrzymując każdy w rozsądnych granicach RF/roamingu (typowo <250–400 AP na lokalny Site Tag zależnie od założeń rotacji).',
          'Przygotuj symulowaną listę weryfikacji `show processes platform | include wncd` oraz `show wireless loadbalance ap affinity`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. c9800-ops-capwap-discovery-join
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-capwap-discovery-join',
    {
      title: 'Порядок виявлення CAPWAP, Hex DHCP Option 43, DNS CISCO-CAPWAP-CONTROLLER та послідовність підключення Join',
      designBrief:
        'Простежити точний пріоритет виявлення Catalyst AP, коректно закодувати hex-рядки TLV Option 43, налаштувати DNS-виявлення SRV/A та діагностувати збої підключення CAPWAP на портах UDP 5246/5247.',
      overview:
        'Перш ніж Catalyst AP почне транслювати бодай один SSID, вона виконує детерміновану процедуру **CAPWAP Discovery** (по **UDP 5246** для керування / **UDP 5247** для даних), щоб знайти WLC Catalyst 9800. Помилки в довжині hex-рядка **DHCP Option 43**, застарілі статичні записи **Primary/Secondary/Tertiary**, блокування UDP 5246/5247 на міжмережевому екрані або асиметричний MTU спричиняють більшість збоїв підключення нових AP.',
      keyConcepts: [
        {
          term: 'Пріоритет виявлення AP',
          detail: '1) Локальний L3 broadcast підмережі (`255.255.255.255` UDP 5246); 2) Статично задані / раніше підключені IP WLC (`Primary/Secondary/Tertiary`, збережені в NVRAM AP — до ~8 запамʼятованих IP); 3) Vendor-specific TLV **DHCP Option 43**; 4) DNS-запит `CISCO-CAPWAP-CONTROLLER.<local-domain>`. Примітка: усі механізми відпрацьовують перед вибором найкращої цілі (запрограмований HA/Primary перемагає неналаштований).'
        },
        {
          term: 'Кодування DHCP Option 43 Hex TLV',
          detail: 'Формат: `f1` (Type = Cisco AP) + `<Length in Hex>` (`04` на кожну IPv4-адресу: 1 WLC = `04`, 2 WLC = `08`, 3 WLC = `0c`) + `<IPv4 octets in Hex>`. Приклад: `192.0.2.10` (`c000020a`) + `198.51.100.10` (`c633640a`) => `f108.c000.020a.c633.640a`.'
        },
        {
          term: 'Фази рукостискання CAPWAP Join',
          detail: 'Discovery Request/Response -> рукостискання DTLS (UDP 5246) -> Join Request/Response -> опціональний Image Data State (завантаження при розбіжності версій) -> Configuration Status Request/Response -> Configuration Update -> Run State (активний тунель даних UDP 5247).'
        }
      ],
      architectureDetails: [
        'Найкраща практика enterprise: використовуйте **DNS (`CISCO-CAPWAP-CONTROLLER.<domain>`)** або **DHCP Option 43** для первинного онбордингу в парі з явним призначенням **AP High Availability Primary/Secondary/Tertiary** WLC, щоб AP детерміновано поверталися на свій контролер після відновлення WAN, а не дрейфували через broadcast чи кеш історії.',
        'Вимоги до міжмережевого екрана та ACL між підмережею управління AP і інтерфейсом Wireless Management Interface (WMI) WLC: дозвольте **UDP 5246** (CAPWAP Control & DTLS), **UDP 5247** (CAPWAP Data) та ICMP (для Path MTU Discovery). Блокування UDP 5247 дає змогу AP короткочасно показати Join, але відкидає дані клієнтів або шифрування DTLS.',
        'Передумова та попередження про ризик: глобальна зміна hex-рядка DHCP Option 43 без перевірки байта довжини TLV (`04` x кількість) може зламати підготовку нових AP на всіх майданчиках із цим пулом DHCP; спочатку протестуйте Option 43 на одному тестовому VLAN AP.',
        'Детермінований відкат: поверніть рядок `option 43 hex` у пулі DHCP або DNS A-запис на попередній IP Wireless Management WLC (`192.0.2.10`), за потреби очистіть кеш CAPWAP тестової AP та перевірте відповідність кількості активних AP базовому рівню.'
      ],
      cliTitles: [
        'Кодування Hex DHCP Option 43 у пулі IOS-XE (Simulated — лабораторні IP RFC 5737)',
        'Діагностика CAPWAP Join на C9800 і привʼязка Primary/Secondary для AP (Simulated)'
      ],
      expected:
        'Simulated evidence: DHCP Offer повертає Option 43 `f108c000020ac633640a`, AP надсилає CAPWAP Discovery Request по UDP 5246 на `192.0.2.10`, завершує DTLS + Join Request/Response і переходить у стан `Run`, видимий у `show ap summary`.',
      comparisonTable: {
        title: 'Порівняння механізмів виявлення CAPWAP',
        headers: ['Механізм', 'Залежність від DHCP/DNS', 'Стійкість для кількох WLC', 'Операційний ризик / примітка'],
        rows: [
          ['**Local Subnet Broadcast**', 'Немає (той самий L2)', 'Низька (лише один VLAN)', 'Не працює через маршрутизовані L3-кампуси'],
          ['**Primed / History NVRAM**', 'Немає після 1-го Join', 'Висока (Primary/Sec/Tert)', 'Застаріла привʼязка тримає AP на виведених WLC'],
          ['**DHCP Option 43 (Hex)**', 'Налаштування TLV на DHCP', 'Висока (упорядкований список)', 'Помилковий байт довжини (`04` проти `08`) мовчки ламає виявлення'],
          ['**DNS `CISCO-CAPWAP-CONTROLLER`**', 'DNS + домен Option 15', 'Висока (кілька записів A / RR)', 'Легка централізація; залежить від доступності DNS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нова AP отримує IP через DHCP, але ніколи не надсилає CAPWAP Discovery Request до WMI C9800',
          causes: [
            'Невірний байт довжини в hex DHCP Option 43 (наприклад, `f104` для двох IP замість `f108`) або невідповідність Option 60 (`Cisco AP c9166`) на Windows/ISC DHCP vendor class.',
            'Відсутній DNS-домен (`Option 15`), що блокує резолвінг `CISCO-CAPWAP-CONTROLLER.<domain>`.'
          ],
          resolution: [
            'Розкодуйте hex Option 43 побайтно: перевірте `f1` + `04*N` + точні 4-байтові hex-адреси IPv4.',
            'На консолі AP перевірте `show capwap client config` та `ping 192.0.2.10`, потім підтвердьте резолвінг DNS A-запису.'
          ]
        },
        {
          symptom: 'AP отримує Discovery Response, але зациклюється на `Join` / постійно відключається до переходу в `Run`',
          causes: [
            'Міжмережевий екран пропускає UDP 5246, але відкидає UDP 5247 (дані) або ламає фрагментацію DTLS.',
            'Перевищено ліцензію `ap-count`/масштаб платформи WLC або виникла невідповідність країни/сертифіката (див. теми 3 та 4).'
          ],
          resolution: [
            'Перевірте причину збою у `show wireless stats ap join summary` і запустіть умовне трасування AP (`debug wireless mac <ap-radio-or-eth-mac>`).',
            'Перевірте логи фаєрволу на двосторонній дозвіл UDP 5246/5247 та ICMP Type 3 Code 4 (fragmentation needed).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Закодуйте дві IP-адреси WMI C9800 (`192.0.2.10` та `198.51.100.10`) у hex-рядок Cisco DHCP Option 43.',
          a: 'B1-B2: Почніть із `f1`, додайте довжину `08` для двох IP, потім переведіть кожен октет IP у hex. Детально (Senior): `f1` (type) + `08` (8 байтів = 2 x 4-байтові IPv4) + `c000020a` (`192.0.2.10`) + `c633640a` (`198.51.100.10`) = `f108c000020ac633640a`. Помилкове використання `f104` обрізає другий WLC або ламає парсинг.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому раніше використана лабораторна AP ігнорує новий продакшн DHCP Option 43 і намагається підключитися до старого WLC?',
          a: 'AP зберігають налаштовані імена/IP Primary/Secondary/Tertiary контролерів та історію останнього підключення в NVRAM; запрограмовані цільові WLC мають пріоритет над незапрограмованими відповідями Option 43/DNS під час вибору цілі Join.',
          difficulty: 'Senior'
        },
        {
          q: 'Які UDP-порти мають бути відкриті між підмережею віддаленої FlexConnect AP і WMI C9800, та що зламається, якщо відкритий лише один?',
          a: 'UDP **5246** переносить керування CAPWAP і узгодження DTLS; UDP **5247** переносить дані CAPWAP (і keepalive/тунель даних для Central Switching). Блокування UDP 5247 дозволяє почати логи discovery/join, але ламає keepalive площини даних або пересилання центральних SSID.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому DNS-виявлення `CISCO-CAPWAP-CONTROLLER.<domain>` часто краще за статичний Option 43 у мультирегіональних компаніях?',
          a: 'DNS централізує зміни в одному записі без редагування десятків регіональних пулів DHCP, чисто обробляє dual-stack або перенумерацію IP і усуває специфічні для вендорів помилки hex-кодування Option 43 на платформах Windows/Infoblox/Kea.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кодувальник Hex Option 43 та чеклист пакетів CAPWAP Join',
        objectives: ['Закодувати одну й дві IPv4-адреси WLC у hex TLV Option 43', 'Перевірити лічильники збоїв виявлення в C9800 IOS-XE 17.15'],
        steps: [
          'Уручну переведіть `192.0.2.10` та `203.0.113.20` у hex-октети і перевірте заголовок TLV `f108`.',
          'Перевірте пріоритет Option 43 відносно `CISCO-CAPWAP-CONTROLLER.lab.example.invalid`.',
          'Простежте 7 станів CAPWAP від `Discovery` до `Run` та визначте, який порт UDP обслуговує кожну фазу.'
        ]
      }
    },
    {
      title: 'Kolejność odkrywania CAPWAP, Hex DHCP Option 43, DNS CISCO-CAPWAP-CONTROLLER i sekwencja Join',
      designBrief:
        'Prześledź dokładny priorytet odkrywania Catalyst AP, poprawnie zakoduj ciągi hex TLV Option 43, skonfiguruj odkrywanie DNS SRV/A oraz zdiagnozuj błędy dołączania CAPWAP na portach UDP 5246/5247.',
      overview:
        'Zanim Catalyst AP rozgłosi choćby jedno SSID, wykonuje deterministyczną procedurę **CAPWAP Discovery** (na **UDP 5246** dla sterowania / **UDP 5247** dla danych), aby znaleźć WLC Catalyst 9800. Błędy długości ciągu hex w **DHCP Option 43**, nieaktualne wpisy **Primary/Secondary/Tertiary**, blokady UDP 5246/5247 na zaporze lub asymetryczne MTU odpowiadają za większość niepowodzeń dołączania nowych AP.',
      keyConcepts: [
        {
          term: 'Priorytet odkrywania AP',
          detail: '1) Lokalny broadcast L3 podsieci (`255.255.255.255` UDP 5246); 2) Statycznie skonfigurowane / wcześniej używane IP WLC (`Primary/Secondary/Tertiary` zapisane w NVRAM AP, do ~8 zapamiętanych IP); 3) Vendor-specific TLV **DHCP Option 43**; 4) Rozwiązywanie DNS `CISCO-CAPWAP-CONTROLLER.<local-domain>`. Uwaga: wszystkie mechanizmy działają przed wyborem najlepszego celu (zaprogramowany HA/Primary wygrywa z niezaprogramowanym).'
        },
        {
          term: 'Kodowanie DHCP Option 43 Hex TLV',
          detail: 'Format: `f1` (Type = Cisco AP) + `<Length in Hex>` (`04` na każdy adres IPv4: 1 WLC = `04`, 2 WLC = `08`, 3 WLC = `0c`) + `<IPv4 octets in Hex>`. Przykład: `192.0.2.10` (`c000020a`) + `198.51.100.10` (`c633640a`) => `f108.c000.020a.c633.640a`.'
        },
        {
          term: 'Fazy uzgadniania CAPWAP Join',
          detail: 'Discovery Request/Response -> uzgodnienie DTLS (UDP 5246) -> Join Request/Response -> opcjonalny Image Data State (pobieranie przy niezgodności wersji) -> Configuration Status Request/Response -> Configuration Update -> Run State (aktywny tunel danych UDP 5247).'
        }
      ],
      architectureDetails: [
        'Najlepsza praktyka enterprise: stosuj **DNS (`CISCO-CAPWAP-CONTROLLER.<domain>`)** lub **DHCP Option 43** do wstępnego onboardingu wraz z jawnym ustawieniem **AP High Availability Primary/Secondary/Tertiary** WLC, aby AP deterministycznie wracały do przypisanego kontrolera po przywróceniu WAN zamiast dryfować przez broadcast lub pamięć historii.',
        'Wymagania zapory i ACL między podsiecią zarządzania AP a interfejsem Wireless Management Interface (WMI) WLC: przepuść **UDP 5246** (CAPWAP Control & DTLS), **UDP 5247** (CAPWAP Data) oraz ICMP (dla Path MTU Discovery). Blokada UDP 5247 pozwala AP na chwilowe pojawienie się w Join przy jednoczesnym zrywaniu danych klientów lub szyfrowania DTLS.',
        'Warunek wstępny i ostrzeżenie o ryzyku: globalna zmiana ciągu hex DHCP Option 43 bez weryfikacji bajtu długości TLV (`04` x liczba) może zablokować onboarding nowych AP we wszystkich lokalizacjach korzystających z tej puli DHCP; przetestuj Option 43 najpierw na jednym testowym VLAN AP.',
        'Deterministyczny rollback: przywróć wpis `option 43 hex` w puli DHCP lub rekord DNS A do poprzedniego IP Wireless Management WLC (`192.0.2.10`), w razie potrzeby wyczyść pamięć podręczną CAPWAP testowego AP i potwierdź powrót liczby aktywnych AP do poziomu bazowego.'
      ],
      cliTitles: [
        'Kodowanie Hex DHCP Option 43 w puli IOS-XE (Simulated — adresy laboratoryjne RFC 5737)',
        'Diagnostyka CAPWAP Join na C9800 i przypisanie Primary/Secondary dla AP (Simulated)'
      ],
      expected:
        'Simulated evidence: DHCP Offer zwraca Option 43 `f108c000020ac633640a`, AP wysyła CAPWAP Discovery Request po UDP 5246 na `192.0.2.10`, kończy DTLS + Join Request/Response i przechodzi w stan `Run` widoczny w `show ap summary`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów odkrywania CAPWAP',
        headers: ['Mechanizm', 'Zależność od DHCP/DNS', 'Odporność dla wielu WLC', 'Ryzyko operacyjne / uwaga'],
        rows: [
          ['**Local Subnet Broadcast**', 'Brak (ten sam L2)', 'Niska (tylko ten sam VLAN)', 'Nie działa w routowanych kampusach L3'],
          ['**Primed / History NVRAM**', 'Brak po 1. Join', 'Wysoka (Primary/Sec/Tert)', 'Nieaktualne wpisy blokują AP na wycofanych WLC'],
          ['**DHCP Option 43 (Hex)**', 'Konfiguracja TLV w DHCP', 'Wysoka (uporządkowana lista)', 'Zły bajt długości (`04` vs `08`) po cichu psuje odkrywanie'],
          ['**DNS `CISCO-CAPWAP-CONTROLLER`**', 'DNS + domena Option 15', 'Wysoka (wiele rekordów A / RR)', 'Łatwa centralizacja; zależy od dostępności DNS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy AP pobiera adres IP z DHCP, ale nigdy nie wysyła CAPWAP Discovery Request do WMI C9800',
          causes: [
            'Błędny bajt długości w hex DHCP Option 43 (np. `f104` użyte dla dwóch IP zamiast `f108`) lub niezgodność Option 60 (`Cisco AP c9166`) w klasach dostawcy Windows/ISC DHCP.',
            'Brak domeny DNS (`Option 15`) uniemożliwiający zapytanie `CISCO-CAPWAP-CONTROLLER.<domain>`.'
          ],
          resolution: [
            'Rozdekoduj hex Option 43 bajt po bajcie: sprawdź `f1` + `04*N` + dokładne 4-bajtowe adresy IPv4 w hex.',
            'Na konsoli AP sprawdź `show capwap client config` oraz `ping 192.0.2.10`, następnie potwierdź rozwiązywanie rekordu DNS A.'
          ]
        },
        {
          symptom: 'AP otrzymuje Discovery Response, ale zapętla się w `Join` / wielokrotnie rozłącza przed stanem `Run`',
          causes: [
            'Zapora przepuszcza UDP 5246, ale blokuje UDP 5247 (dane) lub psuje fragmentację DTLS.',
            'Przekroczony limit licencji `ap-count`/skali platformy WLC albo niezgodność kraju/certyfikatu (zobacz tematy 3 i 4).'
          ],
          resolution: [
            'Sprawdź powód odrzucenia w `show wireless stats ap join summary` i uruchom warunkowe śledzenie AP (`debug wireless mac <ap-radio-or-eth-mac>`).',
            'Zweryfikuj logi zapory pod kątem dwukierunkowego zezwolenia UDP 5246/5247 oraz ICMP Type 3 Code 4 (fragmentation needed).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Zakoduj dwa adresy IP WMI C9800 (`192.0.2.10` i `198.51.100.10`) jako ciąg hex Cisco DHCP Option 43.',
          a: 'B1-B2: Zacznij od `f1`, dodaj długość `08` dla dwóch IP, a następnie przelicz każdy oktet IP na hex. Szczegóły Senior: `f1` (type) + `08` (8 bajtów = 2 x 4-bajtowe IPv4) + `c000020a` (`192.0.2.10`) + `c633640a` (`198.51.100.10`) = `f108c000020ac633640a`. Pomyłka `f104` obcina drugi WLC lub psuje parsowanie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wcześniej używany laboratoryjny AP ignoruje nowy produkcyjny DHCP Option 43 i próbuje dołączyć do starego WLC?',
          a: 'AP zachowuje skonfigurowane nazwy/IP kontrolerów Primary/Secondary/Tertiary i historię ostatnio dołączonego WLC w NVRAM; zaprogramowane cele mają wyższy priorytet niż niezaprogramowane odpowiedzi Option 43/DNS podczas wyboru celu Join.',
          difficulty: 'Senior'
        },
        {
          q: 'Które porty UDP muszą być otwarte między podsiecią zdalnego AP FlexConnect a WMI C9800 i co przestaje działać, gdy otwarty jest tylko jeden?',
          a: 'UDP **5246** przenosi sterowanie CAPWAP i negocjację DTLS; UDP **5247** przenosi dane CAPWAP (oraz keepalive/tunel danych dla Central Switching). Blokada UDP 5247 pozwala zacząć logi discovery/join, lecz zrywa keepalive płaszczyzny danych lub ruch centralnych SSID.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego odkrywanie DNS `CISCO-CAPWAP-CONTROLLER.<domain>` bywa preferowane względem statycznego Option 43 w wieloregionalnych firmach?',
          a: 'DNS centralizuje zmiany w jednym rekordzie bez modyfikacji dziesiątek regionalnych zakresów DHCP, sprawnie obsługuje dual-stack lub renumerację IP i eliminuje błędy kodowania hex Option 43 na różnych platformach Windows/Infoblox/Kea.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Koder Hex Option 43 i lista kontrolna pakietów CAPWAP Join',
        objectives: ['Zakoduj pojedynczy i podwójny adres IPv4 WLC do hex TLV Option 43', 'Zweryfikuj liczniki błędów odkrywania na C9800 IOS-XE 17.15'],
        steps: [
          'Ręcznie zamień `192.0.2.10` i `203.0.113.20` na oktety hex i sprawdź nagłówek TLV `f108`.',
          'Porównaj priorytet Option 43 względem `CISCO-CAPWAP-CONTROLLER.lab.example.invalid`.',
          'Prześledź 7 stanów CAPWAP od `Discovery` do `Run` i określ port UDP dla każdej fazy.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. c9800-ops-dtls-ap-certs-auth
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-dtls-ap-certs-auth',
    {
      title: 'Шифрування керування/даних DTLS, сертифікати MIC проти SSC проти LSC, пастки протермінування NTP та авторизація AP',
      designBrief:
        'Захистити сесії DTLS керування/даних CAPWAP, керувати сертифікатами MIC (заводськими), SSC (самопідписаними) та LSC (локально значущими), усунути збої сертифікатів через розсинхронізацію NTP і запровадити авторизацію AP за MAC/серійним номером.',
      overview:
        'Кожна сучасна Catalyst AP шифрує свій **канал керування CAPWAP** за допомогою **DTLS** (UDP 5246), автентифікованого сертифікатами X.509 (**MIC**, записаним на заводі, **SSC** для застарілих/конвертованих AP або **LSC**, виданим корпоративним PKI/SCEP). **Розсинхронізація годинника контролера**, протермінований **кореневий/пристроєвий сертифікат MIC** або ненаповнений **список авторизації AP** здатні одночасно відхилити сотні AP після холодного перезавантаження або аварії живлення.',
      keyConcepts: [
        {
          term: 'Сертифікати MIC проти SSC проти LSC',
          detail: '**MIC** (Manufacture-Installed Certificate): прошитий на заводі в TPM/SUDI й підписаний Cisco Root/ACT2 CA — стандартний, zero-touch, без оновлення (Cisco публікує field notices, якщо старі ланцюги CA наближаються до завершення строку). **SSC** (Self-Signed Certificate): використовувався на старіших AP без MIC (рідкість на сучасних 91xx). **LSC** (Locally Significant Certificate): виданий корпоративним PKI через SCEP/EST для повного контролю CA та відкликання (CRL/OCSP).'
        },
        {
          term: 'Узгодження версії та шифрів DTLS',
          detail: 'IOS-XE 17.15 за замовчуванням використовує стійкі шифри **DTLS 1.2** (`TLS_RSA_WITH_AES_128_GCM_SHA256` / `AES_256` залежно від можливостей AP і політики). Шифрування **DTLS площини даних** CAPWAP є опціональним (додає накладні витрати для віддаленого WAN/центрального трафіку FlexConnect), потребує ввімкнення ліцензії/політики DTLS data та перевірки впливу на CPU/пропускну здатність.'
        },
        {
          term: 'Авторизація AP (MAC / серійний номер / сертифікат)',
          detail: 'Обмеження підключення неавторизованих AP до C9800 шляхом перевірки `authorize-mic-ap` / `authorize-lsc-ap` за локальним білим списком MAC/серійних номерів або зовнішнім RADIUS (ISE MAB/AuthZ). За замовчуванням C9800 довіряє дійсним MIC Cisco, якщо явно не привʼязано `ap authorization`.'
        }
      ],
      architectureDetails: [
        'Пастка NTP і строку дії сертифікатів: валідація X.509 перевіряє мітки часу `Not Before` і `Not After` на обох сторонах — AP та WLC. Якщо C9800 завантажиться без доступного NTP зі зміщеним чи до-2020 годинником, **кожен дійсний сертифікат AP виглядатиме «ще не дійсним» або «протермінованим»**, блокуючи весь кампус до синхронізації NTP.',
        'Урахування Field Notices: завжди відстежуйте повідомлення Cisco щодо завершення дії Root CA / SUDI (`CISCO_IDEVID_SUDI` / Cisco Manufacturing CA SHA-256). В IOS-XE 17.15 перевіряйте `show crypto pki trustpoints` та лічильники збоїв `capwap dtls` AP перед будь-яким великим оновленням OS чи міграцією сертифікатів.',
        'Передумова та попередження про ризик: увімкнення `ap auth-list authorize-mic-ap` у продакшені БЕЗ попереднього внесення всіх легітимних Ethernet MAC AP (або групи ISE endpoint identity group) негайно відключить неперелічені AP під час наступного перепідключення CAPWAP.',
        'Детермінований відкат: тримайте активною позасмугову сесію консолі/SSH і зніміть привʼязку списку методів `ap auth-list` (або виконайте `no ap auth-list authorize-mic-ap`) перед скиданням сесій; при збої впровадження LSC залишайте резервний `MIC` у політиці trustpoint CAPWAP.'
      ],
      cliTitles: [
        'Перевірка годинника C9800, NTP, PKI trustpoint і статусу DTLS (Simulated)',
        'Налаштування списку методів авторизації AP через ISE / локальну БД (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ntp status` підтверджує синхронізований час stratum-2, `show wireless management trustpoint` відображає дійсний сертифікат trustpoint, а AP встановлюють сесії `DTLS 1.2` на UDP 5246 без помилок `Certificate Expired` або `Bad Signature`.',
      comparisonTable: {
        title: 'Порівняння типів сертифікатів AP',
        headers: ['Тип сертифіката', 'Видавець / провізіонінг', 'Відкликання / контроль', 'Типове використання'],
        rows: [
          ['**MIC** (Manufacture-Installed)', 'Заводський TPM/SUDI CA Cisco', 'Довіра до CA вендора; для відкликання потрібен ACL MAC/serial', '95%+ стандарт enterprise, zero-touch підключення'],
          ['**SSC** (Self-Signed)', 'Згенерований локально на AP', 'Лише фіксація хешу/ключа (застарілі AP)', 'Міграція старого обладнання (рідкість на 91xx)'],
          ['**LSC** (Locally Significant)', 'Корпоративний PKI через SCEP/EST', 'Повний контроль корпоративного CRL/життєвого циклу', 'Оборона, банки, регульовані вимоги PKI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі AP раптово провалюють рукостискання DTLS після збою живлення ЦОД із помилкою `Certificate validation failed / not yet valid`',
          causes: [
            'C9800 завантажився без доступу до NTP і скинув системний годинник за межі вікна чинності сертифікатів AP/WLC.',
            'Протермінований сертифікат wireless management trustpoint.'
          ],
          resolution: [
            'Виконайте `show clock detail` та `show ntp associations`; відновіть доступність NTP (або тимчасово звірте час за авторитетним джерелом) і перевірте `show crypto pki certificates`.',
            'Після відновлення синхронізації часу AP підключаться автоматично; переконайтеся у відсутності протермінованих LSC/trustpoint сертифікатів.'
          ]
        },
        {
          symptom: 'Нова партія AP Wi-Fi 6E/7 підключається до лабораторного WLC, але відхиляється на продакшн C9800 із `AP authorization failure`',
          causes: [
            'У продакшені діє `authorize-mic-ap` через ISE/локальний список, а Ethernet MAC нових AP не внесені до групи ідентичності.'
          ],
          resolution: [
            'Перевірте Ethernet MAC AP (не базовий radio MAC — звірте наклейку/LLDP MAC на комутаторі). Додайте авторизовані записи MAC у групу ISE або локальний список, потім повторно запустіть Join.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому збій NTP може призвести до того, що кожна AP у компанії не зможе виконати CAPWAP Join після холодного перезавантаження C9800?',
          a: 'B1-B2: Сертифікати дійсні лише тоді, коли годинник контролера потрапляє між датами їх початку й завершення. Детально (Senior): Взаємна автентифікація DTLS перевіряє поля X.509 `Not Before`/`Not After`. Якщо WLC скидається на стару дату (наприклад, 2010 або 1970) без доступу до NTP, дійсні MIC Cisco та trustpoint WLC одночасно не проходять перевірку до відновлення точного часу.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте сертифікати MIC і LSC для мережі на 2 000 AP. Які приховані операційні витрати створює LSC?',
          a: 'B1-B2: MIC вшитий на заводі й працює одразу; LSC використовує ваш корпоративний CA і потребує додаткового налаштування. Детально (Senior): LSC дає контроль над CA та відкликанням сертифікатів, але додає залежність від SCEP/EST, вікна оновлення сертифікатів, ризик масового збою через протермінування та необхідність мережі підготовки для нових RMA AP до їх підключення у продакшн.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку MAC-адресу необхідно реєструвати для кожної Catalyst AP під час увімкнення `ap auth-list authorize-mic-ap`?',
          a: 'Під час перевірки облікових даних MIC зазвичай передається **Ethernet (дротова) MAC-адреса** AP (тоді як BSSID/базова radio MAC видно в ефірі). Реєстрація radio MAC замість Ethernet призведе до тихої відмови авторизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи шифрує ввімкнений DTLS **керування** CAPWAP користувацькі пакети даних у WAN?',
          a: 'Ні. DTLS керування (UDP 5246) увімкнений за замовчуванням для шифрування конфігурації та ключів. Користувацький трафік у тунелях Central Switching (UDP 5247) лишається нешифрованим, якщо явно не ввімкнути **DTLS data encryption** (з урахуванням впливу на CPU/пропускну здатність) або не захищати його наскрізно через L3 IPsec/MACsec/TLS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Криміналістика збоїв DTLS і поетапне впровадження авторизації MIC',
        objectives: ['Перевірити терміни дії trustpoint і синхронізацію NTP', 'Підготувати план впровадження авторизації AP без простоїв'],
        steps: [
          'Проаналізуйте симульовані виводи `show clock detail`, `show ntp associations` і `show wireless management trustpoint` на вікна чинності.',
          'Побудуйте поетапний план авторизації: режим Audit (лише логи ISE) -> пілотний майданчик -> глобальне застосування.',
          'Задокументуйте команду відкату, що знімає `ap auth-list authorize-mic-ap`, якщо легітимні RMA AP опиняться заблокованими.'
        ]
      }
    },
    {
      title: 'Szyfrowanie sterowania/danych DTLS, certyfikaty MIC vs SSC vs LSC, pułapki wygasania NTP i autoryzacja AP',
      designBrief:
        'Utwardź sesje DTLS sterowania/danych CAPWAP, zarządzaj certyfikatami MIC (fabrycznymi), SSC (samopodpisanymi) i LSC (lokalnie znaczącymi), wyeliminuj awarie certyfikatów przez rozjazd zegara NTP i wymuś autoryzację AP po MAC/numerze seryjnym.',
      overview:
        'Każdy nowoczesny Catalyst AP szyfruje swój **kanał sterowania CAPWAP** przez **DTLS** (UDP 5246), uwierzytelniany certyfikatami X.509 (**MIC** wypalony fabrycznie, **SSC** dla starszych/konwertowanych AP lub **LSC** wystawiony przez firmowe PKI/SCEP). **Rozjazd zegara kontrolera**, wygasły **certyfikat główny/urządzenia MIC** albo nieuzupełniona **lista autoryzacji AP** mogą jednocześnie odrzucić setki AP po zimnym restarcie lub zaniku zasilania.',
      keyConcepts: [
        {
          term: 'Certyfikaty MIC vs SSC vs LSC',
          detail: '**MIC** (Manufacture-Installed Certificate): zapisany fabrycznie w TPM/SUDI i podpisany przez Cisco Root/ACT2 CA — domyślny, zero-touch, nieodnawialny (Cisco publikuje field notices, gdy starsze łańcuchy CA zbliżają się do wygaśnięcia). **SSC** (Self-Signed Certificate): używany na starszych AP bez MIC (rzadki w nowoczesnych 91xx). **LSC** (Locally Significant Certificate): wydawany przez firmowe PKI przez SCEP/EST dla pełnej kontroli CA oraz unieważniania (CRL/OCSP).'
        },
        {
          term: 'Negocjacja wersji i szyfrów DTLS',
          detail: 'IOS-XE 17.15 domyślnie używa silnych szyfrów **DTLS 1.2** (`TLS_RSA_WITH_AES_128_GCM_SHA256` / `AES_256` zależnie od możliwości AP i polityki). Szyfrowanie **DTLS płaszczyzny danych** CAPWAP jest opcjonalne (zwiększa narzut dla zdalnego ruchu WAN/FlexConnect central) i wymaga włączenia licencji/polityki DTLS data oraz sprawdzenia wpływu na CPU/przepustowość.'
        },
        {
          term: 'Autoryzacja AP (MAC / numer seryjny / certyfikat)',
          detail: 'Ograniczanie dołączania nieautoryzowanych AP do C9800 poprzez dopasowanie `authorize-mic-ap` / `authorize-lsc-ap` do lokalnej białej listy MAC/serial lub zewnętrznego RADIUS (ISE MAB/AuthZ). Domyślnie C9800 ufa ważnym certyfikatom MIC Cisco, dopóki jawnie nie podepnie się `ap authorization`.'
        }
      ],
      architectureDetails: [
        'Pułapka NTP i ważności certyfikatów: walidacja X.509 sprawdza znaczniki `Not Before` i `Not After` po obu stronach — AP oraz WLC. Gdy C9800 uruchomi się bez dostępu do NTP z cofniętym zegarem sprzed 2020 r., **każdy poprawny certyfikat AP wygląda jak „jeszcze nieważny” lub „wygasły”**, blokując cały kampus do momentu synchronizacji NTP.',
        'Śledzenie komunikatów Field Notice: zawsze monitoruj powiadomienia Cisco o wygasaniu Root CA / SUDI (`CISCO_IDEVID_SUDI` / Cisco Manufacturing CA SHA-256). W IOS-XE 17.15 sprawdź `show crypto pki trustpoints` oraz liczniki błędów `capwap dtls` przed dużymi zmianami wersji OS lub migracją certyfikatów.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie `ap auth-list authorize-mic-ap` na produkcji BEZ wcześniejszego dodania wszystkich poprawnych adresów Ethernet MAC AP (lub grupy ISE endpoint identity group) natychmiast rozłączy niewymienione AP przy kolejnym dołączeniu CAPWAP.',
        'Deterministyczny rollback: utrzymuj aktywną sesję konsoli/SSH out-of-band i zdejmij powiązanie listy metod `ap auth-list` (lub wycofaj `no ap auth-list authorize-mic-ap`) przed czyszczeniem sesji; przy nieudanym wdrożeniu LSC zachowaj zapasowy `MIC` w polityce trustpoint CAPWAP.'
      ],
      cliTitles: [
        'Weryfikacja zegara C9800, NTP, PKI trustpoint i statusu DTLS (Simulated)',
        'Konfiguracja listy metod autoryzacji AP przez ISE / lokalną bazę (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ntp status` potwierdza zsynchronizowany czas stratum-2, `show wireless management trustpoint` pokazuje ważny certyfikat trustpoint, a dołączające AP zestawiają sesje `DTLS 1.2` na UDP 5246 bez błędów `Certificate Expired` ani `Bad Signature`.',
      comparisonTable: {
        title: 'Porównanie typów certyfikatów AP',
        headers: ['Typ certyfikatu', 'Wystawca / provisioning', 'Unieważnianie / kontrola', 'Typowe zastosowanie'],
        rows: [
          ['**MIC** (Manufacture-Installed)', 'Fabryczny TPM/SUDI CA Cisco', 'Zaufanie do CA producenta; ACL MAC/serial potrzebne do odwołania', '95%+ standard enterprise, zero-touch onboarding'],
          ['**SSC** (Self-Signed)', 'Generowany lokalnie na AP', 'Tylko przypinanie skrótu/klucza (starsze AP)', 'Migracje starszego sprzętu (rzadkość na 91xx)'],
          ['**LSC** (Locally Significant)', 'Firmowe PKI przez SCEP/EST', 'Pełna firmowa kontrola CRL/cyklu życia', 'Obronność, bankowość, regulowane wymagania PKI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie AP jednocześnie nie przechodzą uzgodnienia DTLS po zaniku zasilania DC z błędem `Certificate validation failed / not yet valid`',
          causes: [
            'C9800 uruchomił się bez dostępu do NTP i wrócił do błędnego czasu systemowego poza oknem ważności certyfikatów AP/WLC.',
            'Wygasły certyfikat wireless management trustpoint.'
          ],
          resolution: [
            'Wykonaj `show clock detail` i `show ntp associations`; przywróć zasięg NTP (lub tymczasowo sprawdź zegar wobec źródła referencyjnego) oraz zweryfikuj `show crypto pki certificates`.',
            'AP dołączą ponownie automatycznie po powrocie synchronizacji czasu; upewnij się, że nie pozostały wygasłe certyfikaty LSC/trustpoint.'
          ]
        },
        {
          symptom: 'Nowa partia AP Wi-Fi 6E/7 dołącza do laboratoryjnego WLC, ale na produkcyjnym C9800 otrzymuje `AP authorization failure`',
          causes: [
            'Produkcja wymusza `authorize-mic-ap` przez ISE/lokalną listę, a adresy Ethernet MAC nowych AP nie zostały dodane do grupy tożsamości.'
          ],
          resolution: [
            'Sprawdź Ethernet MAC AP (nie bazowy radio MAC — zweryfikuj etykietę/LLDP MAC na przełączniku). Dodaj autoryzowane wpisy MAC do grupy ISE lub lokalnej listy i ponów Join.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego awaria NTP może spowodować, że każdy AP w firmie przestanie przechodzić CAPWAP Join po zimnym restarcie C9800?',
          a: 'B1-B2: Certyfikaty działają tylko wtedy, gdy zegar kontrolera mieści się między datą ich wydania a wygaśnięcia. Szczegóły Senior: Wzajemne uwierzytelnianie DTLS sprawdza pola X.509 `Not Before`/`Not After`. Jeśli WLC zresetuje się do przestarzałego czasu (np. 2010 lub 1970) bez NTP, poprawne MIC Cisco i trustpointy WLC jednocześnie nie przejdą walidacji do czasu przywrócenia poprawnego zegara.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj certyfikaty MIC vs LSC dla sieci 2 000 AP. Jaki ukryty koszt operacyjny wprowadza LSC?',
          a: 'B1-B2: MIC jest wbudowany fabrycznie i działa od razu; LSC używa firmowego CA i wymaga dodatkowej konfiguracji. Szczegóły Senior: LSC daje kontrolę nad własnym CA i unieważnianiem, lecz wprowadza zależności SCEP/EST, okna odnawiania, ryzyko awarii po wygaśnięciu oraz potrzebę sieci stagingowej dla nowych AP RMA zanim dołączą do produkcji.',
          difficulty: 'Principal'
        },
        {
          q: 'Który adres MAC należy zarejestrować dla każdego Catalyst AP przy włączaniu `ap auth-list authorize-mic-ap`?',
          a: 'Podczas sprawdzania poświadczeń MIC zazwyczaj wysyłany jest **przewodowy (Ethernet) adres MAC** AP (podczas gdy BSSID/bazowy radio MAC widać w eterze). Wpisanie radio MAC powoduje ciche odrzucenia autoryzacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy włączenie DTLS **sterowania** CAPWAP szyfruje pakiety danych użytkowników przesyłane przez WAN?',
          a: 'Nie. DTLS sterowania (UDP 5246) jest domyślnie włączony dla szyfrowania zarządzania/konfiguracji/kluczy. Ruch użytkowników w tunelach Central Switching (UDP 5247) pozostaje nieszyfrowany, dopóki jawnie nie włączysz **DTLS data encryption** (uwzględniając narzut CPU/przepustowości) lub nie zastosujesz L3 IPsec/MACsec/TLS end-to-end.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza błędów DTLS i etapowe wdrożenie polityki autoryzacji MIC',
        objectives: ['Sprawdź daty ważności trustpoint i synchronizację NTP', 'Zaprojektuj wdrożenie autoryzacji AP bez przestoju'],
        steps: [
          'Przeanalizuj symulowane wyniki `show clock detail`, `show ntp associations` i `show wireless management trustpoint` pod kątem ważności.',
          'Zbuduj etapowe wdrożenie: tryb Audit (wyłącznie logi ISE) -> pilotażowa lokalizacja -> wymuszenie globalne.',
          'Udokumentuj polecenie rollbacku usuwające `ap auth-list authorize-mic-ap`, gdy zablokowane zostaną legalne AP RMA.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. c9800-ops-country-codes-image-dl
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-country-codes-image-dl',
    {
      title: 'Суфікси регуляторних доменів (-E/-B/-A), невідповідність кодів країн і завантаження образу CAPWAP / MTU',
      designBrief:
        'Запобігти глобальним збоям підключення AP у різних країнах через апаратну невідповідність регуляторних доменів, вимкнені коди `wireless country`, правила 6 GHz AFC/країн та «чорні діри» MTU при завантаженні образів CAPWAP.',
      overview:
        'Глобальні корпорації отримують зовні однакові AP з апаратно заблокованими **регуляторними доменами** (`-B` США/FCC, `-E` Європа/ETSI, `-A` Америки, `-Q` Японія, `-ROW` Rest-of-World на новіших універсальних моделях). Якщо SKU AP не підтримує жодну країну з `wireless country` на C9800 — або якщо **чорна діра MTU CAPWAP** фрагментує великі пакети образу/join — AP назавжди зависають у стані `Image Download` або відхиляються на етапі `Configuration`.',
      keyConcepts: [
        {
          term: 'Апаратний регуляторний домен проти програмного коду країни',
          detail: 'Класичні AP мають заблоковані на заводі RF-суфікси (наприклад, `-B` FCC, `-E` ETSI). Універсальні/ROW AP Wi-Fi 6E/7 (наприклад, CW9166/CW9176/CW9178) динамічно активують профілі регулювання країни відповідно до коду на WLC — у межах регіональної сертифікації та легальності діапазону 6 GHz.'
        },
        {
          term: 'Глобальний список країн і перевірка під час AP Join',
          detail: 'Один C9800 може обслуговувати кілька країн одночасно через `wireless country US PL UA DE ...` (точний список залежить від релізу/моделі). Кожна AP повинна підтримувати **щонайменше одну** країну на WLC, а її **AP Join Profile / Site** має відповідати фактичному фізичному розташуванню для законних каналів та EIRP.'
        },
        {
          term: 'Path MTU CAPWAP і вплив на передачу образу',
          detail: 'CAPWAP додає зовнішні заголовки UDP + IP + CAPWAP + опціональний DTLS (~50–90+ байтів накладних витрат). Через IPsec VPN або MPLS із `MTU < 1500` і заблокованим ICMP `Frag Needed` (Type 3 Code 4) завантаження образу AP по CAPWAP (UDP 5246) зависає або зациклюється мовчки.'
        }
      ],
      architectureDetails: [
        'Правило правової відповідності: ніколи не призначайте код країни `-B` (США/FCC) точці доступу, фізично розміщеній у ЄС/Великій Британії/Польщі чи Україні, щоб «відкрити додаткову потужність/канали». Це порушує місцеві закони щодо радіочастотного спектру (наприклад, ETSI EN 300 328 / 301 893 / 303 687) і спричиняє завади радарам/DFS.',
        'Припущення й обмеження щодо 6 GHz: доступність каналів 6 GHz суттєво відрізняється між країнами (США FCC дозволяє `5925–7125 MHz` LPI + SP/AFC, тоді як ЄС/ETSI авторизував нижній діапазон `5945–6425 MHz`). Завжди перевіряйте підтримку країни у Release Notes IOS-XE 17.15 перед глобальним розгортанням AP Wi-Fi 6E/7.',
        'Передумова та попередження про ризик: глобальна зміна `wireless country` на активному C9800 може короткочасно перезапустити радіомодулі або відʼєднати AP, чий домен більше не збігається зі списком контролера. У `17.15+` образи AP перевищують старі ліміти flash (контролерний пакет ~1,5 GB), тому перевірте вільну памʼять AP і потребу проміжних кроків (наприклад, із `17.9.x` через `17.12.x`, якщо це вказано в release notes).',
        'Детермінований відкат: зберігайте попередні коди `wireless country` активними, доки всі регіональні AP не підтвердять оновлену країну у `show ap summary`, і спершу протестуйте MTU завантаження образу (`capwap path-mtu`) на одній пілотній філії.'
      ],
      cliTitles: [
        'Увімкнення кількох країн і перевірка Path-MTU CAPWAP (Simulated)',
        'Діагностика зависань завантаження образу й обмеження MTU CAPWAP (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless country configured` показує `US`, `PL`, `DE`; `show ap summary` відображає AP із відповідними кодами `PL`/`US` без розривів `Country code mismatch`; `show ap image summary` показує `Predownload / Complete` без повторних таймаутів через обмежений VPN із MTU 1300 байтів.',
      comparisonTable: {
        title: 'Типові режими відмов регулювання та MTU',
        headers: ['Симптом', 'Першопричина', 'Правове / технічне виправлення'],
        rows: [
          ['AP ненадовго підключається й відпадає (`Invalid Country`)', 'Регуляторний домен AP (`-B`) не підтримується списком країн WLC (`PL`)', 'Закупіть легальний `-E`/`-ROW` SKU для регіону; задайте відповідний код країни'],
          ['AP зависає на `0%–10%` у `Image Downloading`', 'WAN/IPsec відкидає великі пакети UDP 5246 CAPWAP / ICMP Type 3 Code 4', 'Задайте `mtu 1300` у AP Join Profile (перевірте path MTU) та ввімкніть PMTUD'],
          ['Радіо 6 GHz залишається `Down` в офісі EMEA', 'Невірна країна або AP очікує синхронізації домену / політики LPI', 'Перевірте, чи підтримує країна 6 GHz (`5945–6425 MHz`) та IOS-XE 17.15']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одна AP, надіслана з офісу США (`-B`), відмовляється підключатися до C9800 в EMEA, налаштованого лише на `PL`/`DE`',
          causes: ['Апаратний домен `-B` (FCC) суворо відхиляється контролером, що оголошує лише коди країн ETSI.'],
          resolution: ['Замініть обладнання на законно сертифікований SKU `-E` / `-ROW` для Польщі/Німеччини; не обходьте комплаєнс додаванням `US` на майданчиках EMEA.']
        },
        {
          symptom: 'Віддалена AP філії зависає на `Image Download` одразу після оновлення WLC до IOS-XE 17.15.x',
          causes: [
            'Накладні витрати тунелю IPsec зменшують ефективний MTU нижче 1485 байтів, а фаєрвол блокує ICMP `Fragmentation Needed`.',
            'Або перехід AP із дуже старої версії (`17.9.x`) потребує проміжного образу згідно з release notes 17.15.'
          ],
          resolution: [
            'Виконайте нефрагментований DF ping із філії на WMI WLC (`ping <wlc> size 1350 df-bit`) для визначення реального path MTU; зменште `mtu` у профілі AP. Перевірте release notes 17.15 щодо проміжних релізів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AP із суфіксом `-B` не може підключитися до C9800 у Європі, де налаштовано лише `wireless country PL`?',
          a: 'B1-B2: Залізо AP дозволяє лише американські правила радіо, що не відповідають Польщі. Детально (Senior): Під час CAPWAP Join AP повідомляє заводський домен (`-B` = FCC). C9800 шукає перетин зі своїм списком `wireless country`; порожній перетин миттєво викликає відмову через код країни для дотримання законодавства про спектр.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, коли ICMP `Fragmentation Needed` заблоковано на IPsec WAN між FlexConnect AP та C9800?',
          a: 'B1-B2: Великі пакети налаштування мовчки губляться, тож AP не може завершити оновлення. Детально (Senior): CAPWAP + DTLS додає ~50–90+ байтів накладних витрат. Без PMTUD завеликі конфіги join або блоки образу перевищують MTU VPN і мовчки зникають — змушуючи AP нескінченно циклювати між `Join` та `Image Download`, доки не знизити `mtu` у профілі AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як сучасні універсальні / `-ROW` AP Cisco змінюють логістику глобального ЗІП порівняно зі старими SKU `-A/-B/-E`?',
          a: 'Вони консолідують регіональні апаратні SKU, підвантажуючи таблицю регулювання країни від підключеного WLC/хмари Meraki — за умови локальної сертифікації та недопущення несанкціонованого транскордонного використання.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка регуляторна різниця розділяє впровадження 6 GHz у США та ЄС в корпоративних мережах Wi-Fi 6E/7?',
          a: 'FCC у США відкрив повні 1 200 MHz (`5925–7125 MHz`) для Low Power Indoor (LPI) і Standard Power (AFC), тоді як ЄС/ETSI спочатку дозволив нижні 480 MHz (`5945–6425 MHz`) з іншими правилами EIRP/PSD — тож частотні плани не можна сліпо копіювати між континентами.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Глобальна матриця країн і аудит Path-MTU філії',
        objectives: ['Обчислити ефективний MTU через IPsec + CAPWAP + DTLS', 'Безпечно зіставити коди країн для US/PL/DE'],
        steps: [
          'Розрахуйте накладні витрати: 1500B Ethernet - 62B IPsec ESP/NAT-T - 80B CAPWAP/DTLS = ~1358B корисних (задайте консервативну базу тесту `mtu 1300`).',
          'Перевірте налаштування `wireless country` на регіон без змішування доменів FCC і ETSI на одному майданчику AP.',
          'Звірте release notes IOS-XE 17.15 щодо застережень оновлення AP зі старіших версій.'
        ]
      }
    },
    {
      title: 'Sufiksy domen regulacyjnych (-E/-B/-A), niezgodności kodów krajów oraz pobieranie obrazu CAPWAP / MTU',
      designBrief:
        'Zapobiegaj globalnym błędom dołączania AP wynikającym z niezgodności sprzętowych domen regulacyjnych, wyłączonych kodów `wireless country`, zasad 6 GHz AFC/krajów i czarnych dziur MTU przy pobieraniu obrazów CAPWAP.',
      overview:
        'Globalne przedsiębiorstwa zamawiają identycznie wyglądające AP z fabrycznie zablokowanymi **domenami regulacyjnymi** (`-B` USA/FCC, `-E` Europa/ETSI, `-A` Ameryki, `-Q` Japonia, `-ROW` Rest-of-World na nowszych modelach uniwersalnych). Gdy SKU AP nie wspiera żadnego kraju ustawionego w `wireless country` na C9800 — lub gdy **czarna dziura MTU CAPWAP** fragmentuje duże pakiety obrazu/join — AP tkwią w `Image Download` lub są odrzucane w `Configuration`.',
      keyConcepts: [
        {
          term: 'Sprzętowa domena regulacyjna vs programowy kod kraju',
          detail: 'Klasyczne AP mają fabrycznie zablokowane sufiksy RF (np. `-B` FCC, `-E` ETSI). Uniwersalne/ROW AP Wi-Fi 6E/7 (np. CW9166/CW9176/CW9178) dynamicznie odblokowują profile regulacyjne z kodu kraju pobranego z WLC — zgodnie z certyfikacją lokalną i legalnością pasma 6 GHz.'
        },
        {
          term: 'Globalna lista krajów i sprawdzenie przy AP Join',
          detail: 'Jeden C9800 może obsługiwać wiele krajów jednocześnie przez `wireless country US PL UA DE ...` (dokładna lista zależy od wersji/modelu). Każdy AP musi obsługiwać **co najmniej jeden** kraj na WLC, a jego **AP Join Profile / Site** musi odpowiadać rzeczywistej lokalizacji dla legalnych kanałów i EIRP.'
        },
        {
          term: 'Path MTU CAPWAP i wpływ na transfer obrazu',
          detail: 'CAPWAP dodaje zewnętrzne nagłówki UDP + IP + CAPWAP + opcjonalny DTLS (~50–90+ bajtów narzutu). Na łączach IPsec VPN lub MPLS z `MTU < 1500` i blokowanym ICMP `Frag Needed` (Type 3 Code 4) pobieranie obrazu AP po CAPWAP (UDP 5246) zawiesza się lub zapętla po cichu.'
        }
      ],
      architectureDetails: [
        'Zasada zgodności z prawem: nigdy nie ustawiaj kodu kraju `-B` (USA/FCC) na AP działającym fizycznie w UE/UK/Polsce czy Ukrainie, aby „odblokować większą moc/kanały”. Narusza to lokalne przepisy radiowe (np. ETSI EN 300 328 / 301 893 / 303 687) i zakłóca radary/DFS.',
        'Założenia i ograniczenia 6 GHz: dostępność kanałów 6 GHz różni się znacząco między regionami (USA FCC dopuszcza `5925–7125 MHz` LPI + SP/AFC, podczas gdy UE/ETSI dopuściła dolne `5945–6425 MHz`). Przed wdrożeniem Wi-Fi 6E/7 na świecie zawsze sprawdź obsługę kraju w Release Notes IOS-XE 17.15.',
        'Warunek wstępny i ostrzeżenie o ryzyku: globalna zmiana `wireless country` na aktywnym C9800 może na chwilę zrestartować radia lub rozłączyć AP, których domena przestaje pasować do listy kontrolera. W `17.15+` obrazy AP przekraczają starsze limity flash (pakiet kontrolera ~1,5 GB), więc zweryfikuj wolną pamięć AP i wymogi wersji pośrednich (np. z `17.9.x` przez `17.12.x`).',
        'Deterministyczny rollback: utrzymuj wcześniejsze kody `wireless country` do czasu potwierdzenia nowego kraju przez wszystkie regionalne AP w `show ap summary` oraz przetestuj MTU pobierania obrazu (`capwap path-mtu`) w jednym oddziale przed masowym wdrożeniem.'
      ],
      cliTitles: [
        'Włączenie wielu krajów oraz inspekcja Path-MTU CAPWAP (Simulated)',
        'Diagnostyka zacięć pobierania obrazu i ustawienie limitu MTU CAPWAP (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless country configured` pokazuje `US`, `PL`, `DE`; `show ap summary` prezentuje AP z dopasowanymi kodami `PL`/`US` bez rozłączeń `Country code mismatch`; `show ap image summary` pokazuje `Predownload / Complete` bez ponowień z powodu timeoutu na VPN z MTU 1300 bajtów.',
      comparisonTable: {
        title: 'Typowe awarie regulacyjne i MTU',
        headers: ['Objaw', 'Przyczyna źródłowa', 'Poprawka prawna / techniczna'],
        rows: [
          ['AP dołącza na chwilę i rozłącza się (`Invalid Country`)', 'Domena regulacyjna AP (`-B`) nie jest obsługiwana przez listę krajów WLC (`PL`)', 'Kup legalny SKU `-E`/`-ROW` dla regionu; ustaw zgodny kod kraju'],
          ['AP utknął na `0%–10%` w `Image Downloading`', 'WAN/IPsec odrzuca duże pakiety UDP 5246 CAPWAP / ICMP Type 3 Code 4', 'Ustaw `mtu 1300` w AP Join Profile (sprawdź path MTU) i włącz PMTUD'],
          ['Radio 6 GHz pozostaje `Down` w biurze EMEA', 'Zły kraj lub AP czeka na synchronizację domeny / polityki LPI', 'Zweryfikuj wsparcie 6 GHz (`5945–6425 MHz`) dla kraju oraz IOS-XE 17.15']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pojedynczy AP przysłany z biura w USA (`-B`) odmawia dołączenia do C9800 w EMEA skonfigurowanego wyłącznie dla `PL`/`DE`',
          causes: ['Domena sprzętowa `-B` (FCC) jest bezwzględnie odrzucana przez kontroler rozgłaszający tylko kody krajów ETSI.'],
          resolution: ['Wymień sprzęt na legalnie certyfikowany SKU `-E` / `-ROW` dla Polski/Niemiec; nie omijaj zgodności prawnej przez dopisywanie `US` na obiektach EMEA.']
        },
        {
          symptom: 'Zdalny AP oddziałowy wisi w `Image Download` tuż po aktualizacji WLC do IOS-XE 17.15.x',
          causes: [
            'Narzut tunelu IPsec zmniejsza efektywne MTU poniżej 1485 bajtów, a zapora blokuje ICMP `Fragmentation Needed`.',
            'Lub AP aktualizowany z bardzo starej wersji (`17.9.x`) wymaga obrazu pośredniego zgodnie z release notes 17.15.'
          ],
          resolution: [
            'Wykonaj test ping z flagą DF z oddziału do WMI WLC (`ping <wlc> size 1350 df-bit`), aby znaleźć rzeczywiste path MTU; obniż `mtu` w profilu AP. Sprawdź release notes 17.15 pod kątem skoków pośrednich.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AP z końcówką `-B` nie dołączy do C9800 w Europie skonfigurowanego wyłącznie jako `wireless country PL`?',
          a: 'B1-B2: Sprzęt AP obsługuje wyłącznie amerykańskie reguły radiowe, niezgodne z Polską. Szczegóły Senior: Podczas CAPWAP Join AP wysyła fabrycznie zablokowaną domenę (`-B` = FCC). C9800 sprawdza część wspólną z listą `wireless country`; brak dopasowania natychmiast odrzuca dołączenie dla zachowania zgodności z prawem.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się dzieje, gdy ICMP `Fragmentation Needed` jest zablokowany na łączu IPsec WAN łączącym AP FlexConnect z C9800?',
          a: 'B1-B2: Duże pakiety konfiguracyjne po cichu znikają i AP nie może dokończyć aktualizacji. Szczegóły Senior: CAPWAP + DTLS dodaje ~50–90+ bajtów narzutu. Bez PMTUD zbyt duże konfiguracje join lub fragmenty obrazu przekraczają MTU VPN i są po cichu gubione — AP zapętla się między `Join` i `Image Download`, dopóki nie obniży się `mtu` w profilu AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak nowoczesne uniwersalne AP Cisco / `-ROW` zmieniają logistykę globalnych części zapasowych wobec starszych SKU `-A/-B/-E`?',
          a: 'Konsolidują regionalne warianty sprzętowe, przyjmując tablicę regulacyjną kraju przekazaną przez dołączony WLC/chmurę Meraki — z poszanowaniem lokalnej certyfikacji i zakazu nieuprawnionego użycia transgranicznego.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka różnica regulacyjna dzieli wdrożenia 6 GHz w USA i UE dla korporacyjnego Wi-Fi 6E/7?',
          a: 'Amerykański FCC udostępnił pełne 1 200 MHz (`5925–7125 MHz`) dla Low Power Indoor (LPI) i Standard Power (AFC), podczas gdy UE/ETSI początkowo dopuściła dolne 480 MHz (`5945–6425 MHz`) z innymi zasadami EIRP/PSD — dlatego planów kanałów nie wolno ślepo kopiować między kontynentami.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Globalna macierz krajów i audyt Path-MTU oddziału',
        objectives: ['Oblicz efektywne MTU dla IPsec + CAPWAP + DTLS', 'Bezpiecznie przypisz kody krajów US/PL/DE'],
        steps: [
          'Policz narzut: 1500B Ethernet - 62B IPsec ESP/NAT-T - 80B CAPWAP/DTLS = ~1358B użyteczne (ustaw zachowawczą bazę testową `mtu 1300`).',
          'Zweryfikuj ustawienia `wireless country` per region bez mieszania domen FCC i ETSI na jednym obiekcie AP.',
          'Sprawdź release notes IOS-XE 17.15 pod kątem wymagań aktualizacji AP ze starszych wydań.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. c9800-ops-ap-modes-comparison
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-ap-modes-comparison',
    {
      title: 'Поглиблений розбір режимів AP: Local, FlexConnect, Monitor, Sniffer, Rogue Detector та Sensor',
      designBrief:
        'Вибрати оптимальний режим роботи Catalyst AP (Local, FlexConnect, Monitor, Sniffer, Rogue Detector, Bridge/Mesh, Sensor) залежно від потреб обслуговування клієнтів, топології WAN і задач безпеки чи діагностики.',
      overview:
        'Не кожна Catalyst AP обслуговує бездротових клієнтів. Вибір правильного **режиму AP** збалансовує **пересилання площини даних**, **виділене позаканальне сканування безпеки**, **дротову кореляцію rogue AP** та **віддалене захоплення пакетів**. На Catalyst 9800 режими AP здебільшого задаються через **Site Tag** (Local проти FlexConnect) або перевизначаються індивідуально (`ap <mac>` / `ap name <name> mode`).',
      keyConcepts: [
        {
          term: 'Клієнтські режими (Local проти FlexConnect проти Bridge/Mesh)',
          detail: '**Local**: тунелює 100% клієнтського трафіку через CAPWAP на WLC (найкраще для HQ/кампусу зі швидким ядром L2/L3). **FlexConnect**: комутує трафік користувачів локально на VLAN комутатора філії, залишаючи площину керування централізованою через WAN (переживає обрив WAN). **Bridge/Mesh**: бездротовий бекхол між RAP і MAP для відкритих майданчиків/складів без кабелю.'
        },
        {
          term: 'Діагностичні й охоронні режими без клієнтів (Monitor / Sniffer / Rogue Detector)',
          detail: '**Monitor**: повністю віддає радіомодулі під WIDS/WIPS, CleanAir, сканування rogue і локацію MSE/Spaces (без клієнтів). **Sniffer**: транслює живі RF-кадри 802.11 на одному обраному каналі у Wireshark/Omnipeek по UDP (зазвичай порт 5000/5555). **Rogue Detector**: радіомодулі ВИМКНЕНІ; пасивно слухає дротові trunk VLAN для зіставлення BSSID rogue AP із MAC-адресами на портах комутатора (RLDP/дротова кореляція).'
        },
        {
          term: 'Виділений радіомодуль сканування проти режиму Sensor',
          detail: 'Сучасні три-/чотирирадіо AP (наприклад, CW9166/CW9176/CW9178) мають допоміжне радіо сканування, тож клієнтські AP постійно виконують WIPS/RRM/CleanAir без переривання клієнтів — зменшуючи потребу в окремих Monitor AP, якщо не потрібна висока точність регулювання/локації. Режим **Sensor** перетворює AP на активного синтетичного клієнта для тестування SSID/auth/DHCP/доступності додатків.'
        }
      ],
      architectureDetails: [
        'Застереження щодо Wireshark Sniffer: AP у режимі **Sniffer** захоплює **лише один канал на радіо** одночасно (наприклад, канал 36 на 20/40/80 MHz) і НЕ обслуговує клієнтів під час перехоплення; переконайтеся у наявності перекриття від сусідніх AP перед переведенням продуктивної AP у Sniffer.',
        'Розміщення Rogue Detector: оскільки радіомодулі Rogue Detector **вимкнені**, він МУСИТЬ бути підключений до **дротового trunk-порту з усіма цільовими користувацькими VLAN**, щоб виявляти шкідливі домашні роутери, підключені до корпоративних Ethernet-розеток.',
        'Передумова та попередження про ризик: переведення клієнтської AP у режим `Monitor`, `Sniffer` або `Rogue Detector` негайно скидає всіх підключених клієнтів і викликає перезавантаження/зміну режиму AP.',
        'Детермінований відкат: зафіксуйте початковий режим AP (`show ap summary`) перед діагностичним захопленням; поверніть командою `ap name <name> mode local` (або `flexconnect`) і підтвердьте чисте повторне підключення клієнтів.'
      ],
      cliTitles: [
        'Переведення виділеної AP у режим Sniffer для захоплення ефіру (Simulated)',
        'Налаштування виділених AP Monitor і Rogue Detector (Simulated)'
      ],
      expected:
        'Simulated evidence: `AP-SPARE-SNIFF` переходить у режим `Sniffer` і транслює сирі кадри 802.11 із мітками Peek на каналі 36 до лабораторної станції `192.0.2.200` (Wireshark UDP 5000), тоді як `AP-ROGUE-DET-01` вимикає RF-радіо для кореляції дротових rogue MAC.',
      comparisonTable: {
        title: 'Матриця режимів роботи Catalyst AP',
        headers: ['Режим AP', 'Обслуговує клієнтів?', 'Тунель даних CAPWAP?', 'Вимога до порту', 'Основне операційне призначення'],
        rows: [
          ['**Local**', 'Так', 'Так (100% центрально)', 'Access (AP Mgmt)', 'Стандартне централізоване пересилання кампусу/HQ'],
          ['**FlexConnect**', 'Так', 'Опціонально (на WLAN)', 'Trunk (локальні VLAN)', 'Філії/склади, виживання при збої WAN'],
          ['**Monitor**', 'Ні', 'Лише керування', 'Access (AP Mgmt)', 'Виділений WIPS, CleanAir, RTLS/Spaces'],
          ['**Sniffer**', 'Ні', 'Потік на колектор', 'Access (AP Mgmt)', 'Віддалене живе захоплення кадрів 802.11'],
          ['**Rogue Detector**', 'Ні (радіо ВИМК)', 'Лише керування', 'Trunk (усі VLAN)', 'Кореляція бездротових rogue у дротовій LAN'],
          ['**Bridge / Mesh**', 'Опціонально', 'Бездротовий бекхол', 'Access (лише RAP)', 'Відкриті двори, складські прольоти без кабелю']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wireshark на `192.0.2.200` отримує нуль пакетів від AP у режимі `Sniffer`',
          causes: [
            'Локальний фаєрвол Windows/Linux блокує вхідний UDP 5000 (заголовок AirMagnet/OmniPeek/Airopeek) або обрано невірний канал.',
            'IP колектора недоступний із підмережі управління AP.'
          ],
          resolution: [
            'Дозвольте вхідний UDP 5000 на хості захоплення, перевірте інтерфейс Wireshark + дисектор `PeekRemote`, підтвердьте стан `Sniffer` через `show ap name <ap> config general`.'
          ]
        },
        {
          symptom: 'Rogue AP лишається зі статусом `Unknown / Uncontained` замість `On-Wire`, попри активний Rogue Detector AP',
          causes: [
            'Порт комутатора Rogue Detector налаштований як один `access` VLAN замість trunk із дротовим VLAN rogue AP.',
            'DHCP/ARP-трафік від rogue не видно на trunk.'
          ],
          resolution: [
            'Перетворіть порт Rogue Detector на тегований trunk із користувацькими VLAN (native VLAN лишіть на управлінні AP) і перевірте `show wireless wps rogue ap summary`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо Catalyst AP досі підтримують виділений режим **Sniffer**, якщо на C9800 можна запустити `debug wireless mac`?',
          a: 'B1-B2: Дебаги контролера не бачать проблем радіоефіру на кшталт повторів або пошкоджених сигналів. Детально (Senior): `ra-trace` бачить лише кадри керування/менеджменту, **успішно декодовані й передані на WLC**. Режим Sniffer перехоплює сирі RF-кадри 802.11 — включно з прапорцями retry, швидкостями MCS, NAV/RTS/CTS, інтервалами beacon і циклами probe від збійних драйверів.',
          difficulty: 'Senior'
        },
        {
          q: 'Що стається з радіомодулями AP у режимі **Rogue Detector**, і яка помилка конфігурації порту робить її марною?',
          a: 'Її RF-радіо повністю вимкнені; вона зіставляє BSSID rogue, почуті сусідніми AP, із кадрами ARP/MAC у дротовій LAN. Підключення до одного access VLAN замість trunk з усіма корпоративними VLAN робить її сліпою до rogue в інших VLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому сучасні три-/чотирирадіо AP (наприклад, CW9166/CW9176/CW9178) зменшують потребу у виділених Monitor AP?',
          a: 'Вони мають допоміжне радіо сканування, яке безперервно обстежує 2.4/5/6 GHz для CleanAir, WIPS, виявлення rogue і RRM без відходу клієнтських радіо з робочого каналу — скорочуючи кількість заліза й зберігаючи ефірний час клієнтів.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли великому кампусу слід перейти з режиму Local на FlexConnect?',
          a: 'Режим Local спрощує порти комутаторів (лише access) і централізує фаєрволінг/L2-роумінг у швидкому ядрі кампусу. FlexConnect стає кращим для віддалених філій/будівель за WAN, яким потрібні локальний вихід, мала затримка до принтерів/OT і виживання під час обривів WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір режимів AP і віддалене захоплення Sniffer',
        objectives: ['Обрати доречні режими AP для зон HQ, складу та філії', 'Підготувати безпечний runbook захоплення Sniffer'],
        steps: [
          'Призначте Local проти FlexConnect проти Monitor проти Rogue Detector для умовного кампусу з 3 будівель і 10 філій.',
          'Складіть перевірку перед захопленням (покриття сусідами, фаєрвол UDP 5000, точний цільовий канал/ширина) для режиму Sniffer.',
          'Задокументуйте команду відкату, що відновлює обслуговування клієнтів, та перевірку `show ap summary`.'
        ]
      }
    },
    {
      title: 'Głęboka analiza trybów AP: Local, FlexConnect, Monitor, Sniffer, Rogue Detector i Sensor',
      designBrief:
        'Dobierz właściwy tryb pracy Catalyst AP (Local, FlexConnect, Monitor, Sniffer, Rogue Detector, Bridge/Mesh, Sensor) w zależności od obsługi klientów, topologii WAN oraz potrzeb bezpieczeństwa i diagnostyki.',
      overview:
        'Nie każdy Catalyst AP obsługuje klientów bezprzewodowych. Wybór odpowiedniego **trybu AP** równoważy **przekazywanie płaszczyzny danych**, **dedykowane skanowanie bezpieczeństwa poza kanałem**, **korelację rogue AP po stronie przewodowej** oraz **zdalne przechwytywanie pakietów**. Na Catalyst 9800 tryby AP określa się głównie w **Site Tag** (Local vs FlexConnect) lub nadpisuje per AP (`ap <mac>` / `ap name <name> mode`).',
      keyConcepts: [
        {
          term: 'Tryby klienckie (Local vs FlexConnect vs Bridge/Mesh)',
          detail: '**Local**: tuneluje 100% ruchu klientów przez CAPWAP do WLC (najlepszy w HQ/kampusie z szybkim rdzeniem L2/L3). **FlexConnect**: przełącza ruch lokalnie na VLAN-y przełącznika oddziałowego przy centralnej płaszczyźnie sterowania przez WAN (przetrwa awarię WAN). **Bridge/Mesh**: bezprzewodowy backhaul między RAP i MAP dla placów zewnętrznych/magazynów bez okablowania.'
        },
        {
          term: 'Tryby diagnostyczne i bezpieczeństwa bez klientów (Monitor / Sniffer / Rogue Detector)',
          detail: '**Monitor**: dedykuje radia wyłącznie dla WIDS/WIPS, CleanAir, skanowania rogue i lokalizacji MSE/Spaces (brak klientów). **Sniffer**: strumieniuje surowe ramki RF 802.11 na jednym wybranym kanale do Wireshark/Omnipeek po UDP (zwykle port 5000/5555). **Rogue Detector**: radia WYŁĄCZONE; pasywnie nasłuchuje przewodowych trunków VLAN, by dopasować BSSID rogue AP do adresów MAC na portach przełączników (RLDP/korelacja przewodowa).'
        },
        {
          term: 'Dedykowane radio skanujące vs tryb Sensor',
          detail: 'Nowoczesne trój-/czteroradiowe AP (np. CW9166/CW9176/CW9178) posiadają pomocnicze radio skanujące, dzięki czemu AP klienckie stale wykonują WIPS/RRM/CleanAir bez zakłócania ruchu klientów — ograniczając potrzebę dedykowanych Monitor AP, chyba że wymagana jest wysoka dokładność regulacyjna/lokalizacyjna. Tryb **Sensor** zmienia AP w aktywnego syntetycznego klienta testującego SSID/auth/DHCP/dostępność aplikacji.'
        }
      ],
      architectureDetails: [
        'Zastrzeżenie dla Wireshark Sniffer: AP w trybie **Sniffer** przechwytuje **tylko jeden kanał na radio** jednocześnie (np. kanał 36 o szerokości 20/40/80 MHz) i NIE obsługuje klientów podczas przechwytywania; upewnij się, że masz pokrycie z sąsiednich AP przed przełączeniem produkcyjnego AP na Sniffer.',
        'Umieszczenie Rogue Detector: ponieważ radia Rogue Detector są **wyłączone**, MUSI być podłączony do **przewodowego portu trunk przenoszącego wszystkie docelowe VLAN-y użytkowników**, aby wykrywać nieautoryzowane routery wpięte w gniazda Ethernet.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie AP obsługującego klientów do trybu `Monitor`, `Sniffer` lub `Rogue Detector` natychmiast rozłącza wszystkich klientów i wymusza restart/zmianę trybu AP.',
        'Deterministyczny rollback: zapisz pierwotny tryb AP (`show ap summary`) przed zrzutem diagnostycznym; przywróć go poleceniem `ap name <name> mode local` (lub `flexconnect`) i potwierdź ponowne podłączenie klientów.'
      ],
      cliTitles: [
        'Przełączenie dedykowanego AP w tryb Sniffer do przechwytywania ruchu radiowego (Simulated)',
        'Konfiguracja dedykowanych AP Monitor i Rogue Detector (Simulated)'
      ],
      expected:
        'Simulated evidence: `AP-SPARE-SNIFF` przechodzi w tryb `Sniffer` i wysyła surowe ramki 802.11 z nagłówkiem Peek na kanale 36 do hosta `192.0.2.200` (Wireshark UDP 5000), a `AP-ROGUE-DET-01` wyłącza radia RF w celu korelacji przewodowych MAC rogue.',
      comparisonTable: {
        title: 'Macierz trybów pracy Catalyst AP',
        headers: ['Tryb AP', 'Obsługuje klientów?', 'Tunel danych CAPWAP?', 'Wymagany port', 'Główne przeznaczenie operacyjne'],
        rows: [
          ['**Local**', 'Tak', 'Tak (100% centralnie)', 'Access (AP Mgmt)', 'Standardowe centralne przekazywanie w kampusie/HQ'],
          ['**FlexConnect**', 'Tak', 'Opcjonalnie (per WLAN)', 'Trunk (lokalne VLAN-y)', 'Oddziały/magazyny, przetrwanie awarii WAN'],
          ['**Monitor**', 'Nie', 'Tylko sterowanie', 'Access (AP Mgmt)', 'Dedykowany WIPS, CleanAir, RTLS/Spaces'],
          ['**Sniffer**', 'Nie', 'Strumień do kolektora', 'Access (AP Mgmt)', 'Zdalne przechwytywanie ramek 802.11 na żywo'],
          ['**Rogue Detector**', 'Nie (radia WYŁ)', 'Tylko sterowanie', 'Trunk (wszystkie VLAN-y)', 'Korelacja bezprzewodowych rogue w przewodowej LAN'],
          ['**Bridge / Mesh**', 'Opcjonalnie', 'Bezprzewodowy backhaul', 'Access (tylko RAP)', 'Place zewnętrzne, hale bez okablowania']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wireshark na `192.0.2.200` nie otrzymuje żadnych pakietów od AP w trybie `Sniffer`',
          causes: [
            'Lokalna zapora Windows/Linux blokuje przychodzący UDP 5000 (nagłówek AirMagnet/OmniPeek/Airopeek) lub wybrano błędny kanał.',
            'IP kolektora jest nieosiągalne z podsieci zarządzania AP.'
          ],
          resolution: [
            'Zezwól na ruch przychodzący UDP 5000 na hoście przechwytującym, sprawdź interfejs Wireshark + dissector `PeekRemote`, potwierdź stan `Sniffer` w `show ap name <ap> config general`.'
          ]
        },
        {
          symptom: 'Rogue AP pozostaje jako `Unknown / Uncontained` zamiast `On-Wire` mimo działającego Rogue Detector AP',
          causes: [
            'Port przełącznika Rogue Detector skonfigurowany jako pojedynczy `access` VLAN zamiast trunku przenoszącego VLAN rogue AP.',
            'Ruch DHCP/ARP z rogue nie jest widoczny na trunku.'
          ],
          resolution: [
            'Zmień port Rogue Detector na tagowany trunk z VLAN-ami użytkowników (native VLAN na zarządzaniu AP) i sprawdź `show wireless wps rogue ap summary`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst AP nadal mają dedykowany tryb **Sniffer**, skoro na C9800 można uruchomić `debug wireless mac`?',
          a: 'B1-B2: Debugi kontrolera nie widzą problemów radiowych w powietrzu, takich jak retransmisje czy uszkodzone sygnały. Szczegóły Senior: `ra-trace` widzi tylko ramki sterujące/zarządzające **poprawnie zdekodowane i przekazane do WLC**. Sniffer przechwytuje surowe ramki 802.11 — w tym flagi retry, stawki MCS, NAV/RTS/CTS, interwały beacon oraz pętle probe wadliwych sterowników.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z radiami AP w trybie **Rogue Detector** i jaka zła konfiguracja portu czyni go bezużytecznym?',
          a: 'Jego radia RF są całkowicie wyłączone; zestawia on BSSID rogue słyszane przez sąsiednie AP z ramkami ARP/MAC w sieci przewodowej. Podpięcie go do pojedynczego VLAN access zamiast trunku ze wszystkimi firmowymi VLAN-ami oślepia go na rogue w pozostałych VLAN-ach.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nowoczesne trój-/czteroradiowe AP (np. CW9166/CW9176/CW9178) zmniejszają zapotrzebowanie na dedykowane Monitor AP?',
          a: 'Posiadają dedykowane pomocnicze radio skanujące, które ciągle przemiata 2.4/5/6 GHz dla CleanAir, WIPS, wykrywania rogue i RRM bez schodzenia głównych radiów z kanału klienckiego — ograniczając liczbę sprzętu i chroniąc czas antenowy.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy duży kampus powinien przejść z trybu Local na FlexConnect?',
          a: 'Tryb Local upraszcza porty przełączników (tylko access) i centralizuje zaporę/roaming L2 na szybkim rdzeniu. FlexConnect sprawdza się lepiej w zdalnych oddziałach/budynkach za WAN wymagających lokalnego wyjścia, niskiego opóźnienia do drukarek/OT oraz przetrwania awarii WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór trybów AP i procedura zdalnego zrzutu Sniffer',
        objectives: ['Dobierz tryby AP dla HQ, magazynu i oddziału', 'Przygotuj bezpieczny runbook przechwytywania Sniffer'],
        steps: [
          'Przypisz Local vs FlexConnect vs Monitor vs Rogue Detector dla przykładowego kampusu 3 budynków i 10 oddziałów.',
          'Przygotuj sprawdzenie przed zrzutem (pokrycie sąsiadów, zapora UDP 5000, dokładny kanał/szerokość) dla trybu Sniffer.',
          'Udokumentuj polecenie przywracające obsługę klientów i weryfikację `show ap summary`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. c9800-ops-flex-switching-auth-wan
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-flex-switching-auth-wan',
    {
      title: 'FlexConnect: Central проти Local Switching і Auth, Flex ACL та виживання Standalone при обриві WAN',
      designBrief:
        'Спроєктувати відмовостійкі розгортання FlexConnect у філіях і на складах, охоплюючи всі 4 комбінації Switching/Auth, Flex ACL, поведінку переходу Connected -> Standalone та виживання ISE/RADIUS під час обриву WAN.',
      overview:
        'У **FlexConnect** кожен WLAN Policy Profile незалежно обирає **Switching** (`Central` проти `Local`) і **Authentication** (`Central` проти `Local`). Коли канал WAN до центрального C9800 падає, FlexConnect AP переходять зі стану **Connected** у **Standalone** — тобто продовжують передавати трафік лише **Local Switching** SSID, а нові клієнти під час збою можуть автентифікуватися тільки на **Local Auth** (або за кешем CCKM/802.1X PMK / Pre-Auth / PSK / Open)!',
      keyConcepts: [
        {
          term: 'Матриця 4 квадрантів Switching x Authentication',
          detail: '1) **Central Switch + Central Auth**: гостьовий DMZ або сувора централізована інспекція (помирає при обриві WAN). 2) **Local Switch + Central Auth**: типовий корпоративний 802.1X у філії через центральний ISE — наявні клієнти виживають, нові чекають без резервного Local Auth/кешу. 3) **Local Switch + Local Auth**: повне виживання при збої WAN (AP використовує PSK або шле RADIUS напряму до локального PSN ISE у філії). 4) **Central Switch + Local Auth**: непідтримуваний/рідкісний антипатерн.'
        },
        {
          term: 'Застереження щодо FlexConnect ACL і WebAuth',
          detail: 'SSID із локальною комутацією не можуть напряму виконувати центральні WLC-only dACL без передачі **FlexConnect ACL**, визначених у Flex Profile (і попередньо встановлених на AP). В IOS-XE 17.15 перевіряйте специфічні застереження щодо FlexConnect local-switching + WebAuth/CWA у release notes (зокрема поведінку редиректу).'
        },
        {
          term: 'Відмовостійкість Connected проти Standalone і відновлення',
          detail: 'Коли спливають keepalive CAPWAP, AP переходить у режим **Standalone**: клієнти з Local Switching лишаються підключеними, SSID із Central Switching припиняють передачу (опціонально припиняють трансляцію beacon згідно з конфігом), а після відновлення WAN AP повертається у **Connected** без розриву локальних клієнтів за правильного налаштування (плавний відкат `capwap join`).'
        }
      ],
      architectureDetails: [
        'Критичне правило для складів/заводів 24x7: будь-який SSID для сканерів штрихкодів або OT, що МУСИТЬ пережити обрив WAN, **потребує `no central switching` (Local Switching)** плюс **PSK / WPA3-SAE**, **Local Auth на локальному ISE PSN** або **резервний локальний RADIUS FlexConnect** — ніколи не покладайтеся виключно на Central Auth для нових запусків під час збою!',
        'Вимога до порту комутатора: FlexConnect **Local Switching** вимагає **802.1Q trunk** на кожному порту AP із **Native VLAN управління AP** плюс **кожен зіставлений клієнтський VLAN** (`trunk allowed vlan`). Пропуск одного тегу VLAN мовчки ламає локальний DHCP клієнтів!',
        'Передумова та попередження про ризик: перемикання активного WLAN Policy Profile між `central switching` і `no central switching` (Local Switching) викликає короткий розрив клієнтів і вимагає заздалегідь підготовлених trunk VLAN + мапінгів VLAN у Flex Profile на всіх портах AP.',
        'Детермінований відкат: тримайте резервний знімок Policy Profile і Flex Profile перед правками; якщо клієнти філії втрачають звʼязок після ввімкнення Local Switching, спершу перевірте trunk VLAN на порту або негайно поверніть `central switching`.'
      ],
      cliTitles: [
        'FlexConnect Policy Profile Local Switching і Flex Profile з ACL/VLAN-мапою (Simulated)',
        'Перевірка стану FlexConnect, мапінгу VLAN і режиму Standalone (Simulated)'
      ],
      expected:
        'Simulated evidence: `AP-BR01-01` привʼязана до `ST-BRANCH-01` (`no local-site`, `FP-BRANCH-PROD`), завантажує `VLAN-CORP` (110), `VLAN-WAREHOUSE-OT` (120) і `ACL-FLEX-CORP-RESTRICT` у памʼять AP та комутує трафік локально на trunk VLAN комутатора філії.',
      comparisonTable: {
        title: 'Поведінка FlexConnect Switching x Authentication під час обриву WAN',
        headers: ['Комбінація режимів', 'Наявні клієнти при обриві WAN', 'Нові клієнти при обриві WAN', 'Потрібний порт / інфраструктура'],
        rows: [
          ['**Central Switch + Central Auth**', 'Відключені', 'Повна відмова', 'Access-порт (лише AP Mgmt)'],
          ['**Local Switch + Central Auth**', 'Виживають (локальний VLAN)', 'Чекають WAN без кешу PMK', '802.1Q trunk + локальний DHCP'],
          ['**Local Switch + Local Auth**', 'Виживають (локальний VLAN)', 'Успішно (PSK / локальний PSN)', '802.1Q trunk + локальний DHCP/PSN'],
          ['**Central Switch + Local Auth**', 'Не підтримується / антипатерн', 'Не підтримується', 'Н/Д — уникати']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти філії підключаються до FlexConnect Local-Switching SSID, але ніколи не отримують IP від DHCP',
          causes: [
            'На аплинк-порті AP відсутній цільовий клієнтський VLAN (`110`/`120`) у `switchport trunk allowed vlan`.',
            'Невідповідність між `native-vlan-id` у Flex Profile та native VLAN на порту комутатора.'
          ],
          resolution: [
            'Перевірте `show interfaces gigabitethernet1/0/x trunk` на комутаторі доступу на збіг із `vlan-id` та `native-vlan-id` у Flex Profile.',
            'Підтвердьте наявність локального DHCP relay (`ip helper-address`) на L3 SVI філії для клієнтського VLAN.'
          ]
        },
        {
          symptom: 'Імʼя центрального WLC ACL не застосовується до клієнтів FlexConnect Local Switching',
          causes: ['ACL створено лише як центральний policy ACL без явного прикріплення всередині **Flex Profile** (`acl-policy`) для завантаження на AP.'],
          resolution: ['Додайте ACL у `wireless profile flex <name>` (`acl-policy <acl-name>`), перевірте чисте завантаження на AP через `show ap name <ap> flexconnect acl` і статистику збігів.']
        }
      ],
      interviewQA: [
        {
          q: 'Якщо канал WAN філії впаде на 2 години, що трапиться з уже підключеним користувачем і новим користувачем на SSID **Local Switching + Central Auth** FlexConnect?',
          a: 'B1-B2: Уже підключений користувач продовжить працювати, а новий не зможе увійти. Детально (Senior): Оскільки комутація локальна, AP пересилає кадри наявних клієнтів на trunk VLAN філії без WLC. Проте через центральну автентифікацію нові обміни EAP 802.1X не досягають центрального C9800/ISE по мертвому WAN — хіба що налаштований кеш PMK/FT або резервний Local Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери випадково ламають **Local Switching** FlexConnect, залишаючи `local-site` увімкненим у Site Tag?',
          a: 'На Catalyst 9800 IOS-XE Site Tag за замовчуванням має `local-site`. Треба явно виконати `no local-site` усередині Site Tag перед привʼязкою `flex-profile` — інакше AP працюватимуть у режимі Local та ігноруватимуть налаштування FlexConnect.',
          difficulty: 'Senior'
        },
        {
          q: 'Як спроєктувати SSID для ручних сканерів на складі 24x7, щоб перезавантаження сканерів проходили успішно навіть під час обриву WAN?',
          a: 'Застосуйте **Local Switching** + **Local Auth** (або WPA2/WPA3-PSK/iPSK, збережений локально на AP, або прямий RADIUS від AP до локального ISE PSN) плюс локальний DHCP-сервер/relay на майданчику — усуваючи кожну єдину точку відмови на WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку додаткову конфігурацію порту комутатора вимагає FlexConnect Local Switching порівняно з режимом Local?',
          a: 'Кожен порт AP мусить бути **802.1Q trunk**, що переносить native VLAN управління AP плюс кожен локально комутований клієнтський VLAN ID із Flex Profile, тоді як Local Mode потребує лише access-порту для управління AP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця виживання FlexConnect при обриві WAN',
        objectives: ['Спроєктувати 3 SSID філії (Corp 802.1X, Warehouse OT, Guest CWA)', 'Перевірити trunk VLAN і Flex ACL'],
        steps: [
          'Зіставте Corp (`Local Switch + Central Auth`), Warehouse (`Local Switch + Local Auth`) та Guest (`Central Switch + Central Auth` у DMZ).',
          'Складіть шаблон trunk-порту з `native-vlan-id 20` і дозволеними VLAN `20,110,120`.',
          'Змоделюйте таблицю рішень при відключенні WAN: які SSID лишаються активними, які падають і як відновлення уникає флапів клієнтів.'
        ]
      }
    },
    {
      title: 'FlexConnect: Central vs Local Switching i Auth, Flex ACL oraz przetrwanie Standalone przy awarii WAN',
      designBrief:
        'Zaprojektuj odporne wdrożenia FlexConnect w oddziałach i magazynach obejmujące wszystkie 4 macierze Switching/Auth, Flex ACL, zachowanie Connected vs Standalone oraz przetrwanie ISE/RADIUS przy utracie WAN.',
      overview:
        'W **FlexConnect** każdy WLAN Policy Profile niezależnie wybiera **Switching** (`Central` vs `Local`) oraz **Authentication** (`Central` vs `Local`). Gdy łącze WAN do centralnego C9800 ulega awarii, AP FlexConnect przechodzą ze stanu **Connected** do **Standalone** — oznacza to, że ruch przekazują dalej wyłącznie SSID z **Local Switching**, a nowi klienci podczas awarii uwierzytelnią się tylko przy **Local Auth** (lub z pamięci CCKM/802.1X PMK / Pre-Auth / PSK / Open)!',
      keyConcepts: [
        {
          term: '4-kwadrantowa macierz Switching x Authentication',
          detail: '1) **Central Switch + Central Auth**: gościnny DMZ lub ścisła centralna inspekcja (pada przy awarii WAN). 2) **Local Switch + Central Auth**: typowe firmowe 802.1X w oddziale przez centralny ISE — istniejący klienci działają dalej, nowi czekają bez backupu Local Auth/cache. 3) **Local Switch + Local Auth**: pełne przetrwanie awarii WAN (AP używa PSK lub wysyła RADIUS wprost do lokalnego PSN ISE w oddziale). 4) **Central Switch + Local Auth**: nieobsługiwany/rzadki przypadek brzegowy.'
        },
        {
          term: 'Ograniczenia FlexConnect ACL i WebAuth',
          detail: 'SSID z lokalnym przełączaniem nie mogą bezpośrednio uruchamiać centralnych dACL z WLC, jeśli nie zostaną wypchnięte jako **FlexConnect ACL** zdefiniowane w Flex Profile (i preinstalowane na AP). W IOS-XE 17.15 sprawdź w release notes uwagi dla FlexConnect local-switching + WebAuth/CWA (np. zachowanie przekierowań).'
        },
        {
          term: 'Przełączenie Connected vs Standalone i powrót',
          detail: 'Po wygaśnięciu heartbeatów CAPWAP AP wchodzi w tryb **Standalone**: lokalnie przełączani klienci pozostają połączeni, SSID z Central Switching przestają przekazywać ruch (opcjonalnie przestają rozgłaszać beacon zależnie od konfiguracji), a po powrocie WAN AP wraca do stanu **Connected** bez zrywania lokalnych klientów przy poprawnym strojeniu (łagodny powrót `capwap join`).'
        }
      ],
      architectureDetails: [
        'Krytyczna zasada dla magazynów/fabryk 24x7: każde SSID skanerów lub OT, które MUSI przetrwać awarię WAN, **wymaga `no central switching` (Local Switching)** plus **PSK / WPA3-SAE**, **Local Auth do lokalnego ISE PSN** albo **lokalnego backupu RADIUS FlexConnect** — nigdy nie polegaj wyłącznie na Central Auth dla nowych urządzeń uruchamianych w trakcie awarii!',
        'Wymaganie portu przełącznika: FlexConnect **Local Switching** wymaga **trunku 802.1Q** na każdym porcie AP niosącego **Native VLAN zarządzania AP** plus **każdy zmapowany VLAN klientów** (`trunk allowed vlan`). Brak tagu VLAN po cichu zatrzymuje lokalne DHCP klientów!',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana działającego WLAN Policy Profile między `central switching` a `no central switching` (Local Switching) wywołuje krótkie rozłączenie klientów i wymaga wcześniejszego przygotowania trunków VLAN + mapowań we Flex Profile na wszystkich portach AP.',
        'Deterministyczny rollback: zachowaj kopię Policy Profile i Flex Profile przed zmianą; jeśli klienci oddziału tracą łączność po przełączeniu na Local Switching, najpierw sprawdź trunki VLAN lub natychmiast przywróć `central switching`.'
      ],
      cliTitles: [
        'Policy Profile Local-Switching FlexConnect i mapowanie ACL/VLAN w Flex Profile (Simulated)',
        'Weryfikacja stanu FlexConnect, mapowania VLAN i trybu Standalone (Simulated)'
      ],
      expected:
        'Simulated evidence: `AP-BR01-01` wiąże się z `ST-BRANCH-01` (`no local-site`, `FP-BRANCH-PROD`), wypycha `VLAN-CORP` (110), `VLAN-WAREHOUSE-OT` (120) oraz `ACL-FLEX-CORP-RESTRICT` do pamięci AP i przełącza ruch lokalnie na VLAN-y trunku oddziałowego przełącznika.',
      comparisonTable: {
        title: 'Zachowanie FlexConnect Switching x Authentication podczas awarii WAN',
        headers: ['Kombinacja trybów', 'Istniejący klienci przy awarii WAN', 'Nowi klienci przy awarii WAN', 'Wymagany port / infrastruktura'],
        rows: [
          ['**Central Switch + Central Auth**', 'Rozłączeni', 'Całkowita porażka', 'Port access (tylko AP Mgmt)'],
          ['**Local Switch + Central Auth**', 'Działają dalej (lokalny VLAN)', 'Czekają na WAN bez cache PMK', 'Trunk 802.1Q + lokalne DHCP'],
          ['**Local Switch + Local Auth**', 'Działają dalej (lokalny VLAN)', 'Powodzenie (PSK / lokalny PSN)', 'Trunk 802.1Q + lokalne DHCP/PSN'],
          ['**Central Switch + Local Auth**', 'Nieobsługiwane / antywzorzec', 'Nieobsługiwane', 'Nd. — unikać']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci oddziału łączą się do SSID FlexConnect Local-Switching, ale nigdy nie dostają IP z DHCP',
          causes: [
            'Port uplinkowy AP nie zawiera docelowego VLAN-u klienta (`110`/`120`) w `switchport trunk allowed vlan`.',
            'Niezgodność między `native-vlan-id` w Flex Profile a native VLAN portu przełącznika.'
          ],
          resolution: [
            'Sprawdź `show interfaces gigabitethernet1/0/x trunk` na przełączniku dostępowym pod kątem zgodności z `vlan-id` i `native-vlan-id` w Flex Profile.',
            'Potwierdź obecność lokalnego DHCP relay (`ip helper-address`) na oddziałowym SVI L3 dla VLAN-u klientów.'
          ]
        },
        {
          symptom: 'Nazwa centralnej ACL z WLC nie działa dla klientów FlexConnect Local Switching',
          causes: ['ACL utworzono wyłącznie jako centralną politykę bez jawnego przypięcia w **Flex Profile** (`acl-policy`) do wypchnięcia na AP.'],
          resolution: ['Dopisz ACL w `wireless profile flex <name>` (`acl-policy <acl-name>`), zweryfikuj pobranie na AP przez `show ap name <ap> flexconnect acl` i sprawdź liczniki trafień.']
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli łącze WAN oddziału padnie na 2 godziny, co stanie się z obecnym i zupełnie nowym użytkownikiem na SSID **Local Switching + Central Auth** FlexConnect?',
          a: 'B1-B2: Połączony już użytkownik działa dalej, a nowy nie może się zalogować. Szczegóły Senior: Dzięki lokalnemu przełączaniu AP mostkuje ramki obecnych klientów do VLAN-u trunku bez WLC. Jednak z powodu centralnego uwierzytelniania nowe wymiany EAP 802.1X nie dotrą do centralnego C9800/ISE przez martwy WAN — chyba że działa cache PMK/FT lub zapasowy Local Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynierowie przypadkowo psują **Local Switching** FlexConnect, zostawiając włączone `local-site` w Site Tag?',
          a: 'Na Catalyst 9800 IOS-XE Site Tag domyślnie ma ustawione `local-site`. Trzeba jawnie wykonać `no local-site` wewnątrz Site Tag przed podpięciem `flex-profile` — w przeciwnym razie AP działają w trybie Local i ignorują zachowanie FlexConnect.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zaprojektować SSID dla skanerów magazynowych 24x7, aby restarty skanerów udawały się nawet podczas awarii WAN?',
          a: 'Zastosuj **Local Switching** + **Local Auth** (WPA2/WPA3-PSK/iPSK zapisane lokalnie na AP albo bezpośredni RADIUS AP do lokalnego ISE PSN) plus lokalny serwer/relay DHCP w zakładzie — eliminując wszystkie pojedyncze punkty awarii na WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakiej dodatkowej konfiguracji portu przełącznika wymaga FlexConnect Local Switching względem trybu Local?',
          a: 'Każdy port AP musi być **trunkiem 802.1Q** niosącym native VLAN zarządzania AP oraz każdy lokalnie przełączany VLAN klientów zdefiniowany we Flex Profile, gdy tryb Local wymaga wyłącznie portu access dla zarządzania AP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz przetrwania FlexConnect przy awarii WAN',
        objectives: ['Zaprojektuj 3 SSID oddziału (Corp 802.1X, Warehouse OT, Guest CWA)', 'Zweryfikuj VLAN-y trunków i Flex ACL'],
        steps: [
          'Zmapuj Corp (`Local Switch + Central Auth`), Warehouse (`Local Switch + Local Auth`) oraz Guest (`Central Switch + Central Auth` do DMZ).',
          'Przygotuj szablon portu trunk zgodny z `native-vlan-id 20` i dozwolonymi VLAN-ami `20,110,120`.',
          'Przeprowadź symulację tabeli decyzji przy rozłączeniu WAN: które SSID działają dalej, które spadają i jak powrót unika niestabilności.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. c9800-ops-wlan-policy-tags-profiles
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-wlan-policy-tags-profiles',
    {
      title: 'WLAN Profile, Policy Profile, привʼязка Policy Tag і пастка default-policy-tag',
      designBrief:
        'Опанувати модульну обʼєктну модель Catalyst 9800, яка відокремлює L1/L2-безпеку SSID (**WLAN Profile**) від L2/L3-пересилання/QoS/AAA (**Policy Profile**) через **Policy Tags**, уникаючи пастки 16 WLAN у `default-policy-tag`.',
      overview:
        'Однією з найбільших змін парадигми при переході зі старого AireOS на **Catalyst 9800 IOS-XE** є **розділення** того, *як SSID виглядає в ефірі* (**WLAN Profile**: назва SSID, WPA2/WPA3, 802.11k/v/r, радіодіапазони), і того, *як комутується та контролюється трафік клієнта* (**Policy Profile**: VLAN, Central/Local switching, AAA Override, ACL, QoS, таймери). **Policy Tag** зшиває їх разом і призначає до **16 WLAN** на одну AP.',
      keyConcepts: [
        {
          term: 'WLAN Profile (рівень ефіру та безпеки)',
          detail: 'Визначає рядок SSID, WLAN ID (унікальне ціле 1–4096), безпеку (WPA2/WPA3-Enterprise, PSK, Open/OWE), швидкий роумінг 802.11k/v/r і діапазони (`radio policy dot11 24ghz/5ghz/6ghz`). Він містить **нуль** інформації про VLAN чи комутацію!'
        },
        {
          term: 'Policy Profile (рівень даних і політик)',
          detail: 'Визначає пересилання (`central switching` проти local), VLAN/групу VLAN, поведінку DHCP, таймери сесії/простою, AAA Override, профілі QoS, стан NAC і Flex/центральні ACL. Повторне використання одного **WLAN Profile** із різними **Policy Profile** дає змогу одному SSID (`CORP-WIFI`) поміщати користувачів HQ у VLAN 100, а склад — у VLAN 200.'
        },
        {
          term: 'Пастка `default-policy-tag`',
          detail: 'AP автоматично потрапляє в `default-policy-tag`, якщо не призначено інший тег. `default-policy-tag` **автоматично зіставляє лише WLAN ID 1–16**! Якщо ви створите WLAN ID `17` (або вище, наприклад `100` для Guest) і чекатимете автоматичної трансляції, AP у `default-policy-tag` **ніколи його не випромінюватимуть**. Завжди створюйте явні іменовані Policy Tags.'
        }
      ],
      architectureDetails: [
        'Дисципліна трансляції: один Policy Tag підтримує **максимум 16 пар WLAN-to-Policy** на AP; найкраща RF-практика радить тримати **3–4 активні SSID на радіо**, щоб мінімізувати накладні витрати службових кадрів beacon (кожен зайвий SSID споживає помітний ефірний час на низьких базових швидкостях).',
        'Вимога діапазону 6 GHz: будь-який WLAN Profile, що транслюється на **6 GHz**, вимагає **WPA3-SAE / WPA3-Enterprise / OWE** (**обовʼязковий** PMF) — застарілі лише WPA2 або Open SSID мовчки не транслюються на радіо 6 GHz.',
        'Передумова та попередження про ризик: зміна зіставлення у Policy Tag (наприклад, заміна VLAN або вимкнення/увімкнення WLAN) потребує `shutdown` -> правка -> `no shutdown` у WLAN/Policy Profile, що короткочасно відключає клієнтів на цьому SSID на всіх AP із цим тегом.',
        'Детермінований відкат: експортуйте `show wireless tag policy detailed <name>` перед правкою; поверніть привʼязку `wlan <name> policy <prev-policy>` та `no shutdown`, щоб чисто відновити початкове пересилання.'
      ],
      cliTitles: [
        'Створення розділених WLAN Profile, Policy Profile та іменованого Policy Tag (Simulated)',
        'Аудит привʼязок Policy Tag і виявлення пастки default-policy-tag (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless tag policy detailed PT-HQ-OFFICE` звʼязує `CORP-WIFI` (ID 10) із `PP-CORP-HQ`, а `show ap tag summary` підтверджує, що жодна продакшн AP не застрягла в `default-policy-tag`.',
      comparisonTable: {
        title: 'Відповідальність обʼєктів політик C9800',
        headers: ['Обʼєкт', 'Що визначає', 'Чого НЕ визначає', 'Приклад повторного використання'],
        rows: [
          ['**WLAN Profile**', 'Назва SSID, ID (1–4096), auth/PMF, 11k/v/r, діапазони', 'VLAN, ACL, режим комутації, таймери', 'Єдиний `CORP-WIFI` для 50 майданчиків'],
          ['**Policy Profile**', 'VLAN, Central/Local switch, QoS, AAA Override, ACL', 'Назва SSID або ключ/шифр WPA3', '`PP-CORP-HQ` проти `PP-CORP-BRANCH`'],
          ['**Policy Tag**', 'Привʼязка до 16 пар `WLAN -> Policy` на групу AP', 'Режим майданчика (`local`/`flex`) чи RF-потужність', '`PT-HQ-OFFICE` проти `PT-WAREHOUSE`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно створений SSID `IOT-PROD` (WLAN ID 20) має статус `UP/Enabled` у `show wlan summary`, але жодна AP його не транслює',
          causes: [
            'Цільові AP досі перебувають у `default-policy-tag`, який **ігнорує WLAN ID > 16**.',
            'Або WLAN Profile не відповідає вимогам WPA3/PMF для 6 GHz, тому радіо 6 GHz його пригнічує.'
          ],
          resolution: [
            'Призначте AP явний іменований **Policy Tag** (`PT-SITE-X`) зі звʼязкою `wlan IOT-PROD policy PP-IOT-PROD`.',
            'Перевірте через `show ap name <ap> wlan summary`, що SSID вивантажено на очікувані слоти радіо.'
          ]
        },
        {
          symptom: 'CLI повертає `Cannot modify active profile` при редагуванні Policy Profile або WLAN Profile',
          causes: ['IOS-XE блокує активні робочі профілі від потенційно деструктивних правок до адміністративного вимкнення.'],
          resolution: ['Заплануйте короткий вплив під час вікна змін: виконайте `shutdown` у цільовому профілі, внесіть правки, виконайте `no shutdown` або клонуйте Policy Profile v2 і переведіть пілотний Policy Tag.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco Catalyst 9800 розділяє **WLAN Profile** і **Policy Profile**, замість задавати VLAN прямо у WLAN, як у старому AireOS?',
          a: 'B1-B2: Це дозволяє повторно використовувати ту саму назву Wi-Fi із різними мережевими параметрами в кожній будівлі. Детально (Senior): Розділення дає змогу створити один глобальний WLAN Profile `CORP-WIFI` (єдина політика 802.1X/WPA3/11r) і через Policy Tags привʼязати його до `PP-HQ-CENTRAL` у HQ і `PP-BRANCH-FLEX` у філіях — без десятків дублікатів SSID.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає **пастка `default-policy-tag`** під час переходу інженера з AireOS на Catalyst 9800?',
          a: 'На Catalyst 9800 `default-policy-tag` автоматично привʼязує **лише WLAN ID від 1 до 16** (через `default-policy-profile` / VLAN 1). Будь-який WLAN ID `17+` просто не транслюється на AP із тегом за замовчуванням, що заплутує інженерів, які дивляться лише `show wlan summary`.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо треба змінити VLAN або ACL на живому Policy Profile для 500 AP, як уникнути миттєвого простою?',
          a: 'Не вимикайте спільний активний профіль «на місці». Склонуйте новий Policy Profile (`PP-CORP-V2`), перевірте його на пілотному Policy Tag і 1–2 тестових AP, після чого проведіть кероване оновлення Policy Tag у вікні змін.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому WLAN Profile для 6 GHz на Catalyst 9800 не може використовувати відкриту автентифікацію або WPA2-PSK?',
          a: 'IEEE 802.11ax/Wi-Fi 6E і Wi-Fi 7 обовʼязково вимагають Protected Management Frames (PMF) та виключно WPA3/OWE у діапазоні 6 GHz; застарілі Open або WPA2-only профілі автоматично блокуються на радіо 6 GHz.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Повторне використання модульних тегів без дублювання SSID',
        objectives: ['Створити 1 WLAN Profile для HQ та Branch Policy Profiles', 'Повністю відмовитися від default-policy-tag'],
        steps: [
          'Опишіть `CORP-WIFI` (ID 25 — навмисно >16 для перевірки пастки default-policy-tag!).',
          'Привʼяжіть `CORP-WIFI` до `PP-CORP-HQ` у `PT-HQ` та до `PP-CORP-FLEX` у `PT-BRANCH`.',
          'Перевірте на симульованому виводі `show wireless tag policy detailed`, що ID 25 коректно транслюється на обох іменованих тегах.'
        ]
      }
    },
    {
      title: 'WLAN Profile, Policy Profile, wiązanie Policy Tag oraz pułapka default-policy-tag',
      designBrief:
        'Opanuj modułowy model obiektów Catalyst 9800 oddzielający bezpieczeństwo L1/L2 SSID (**WLAN Profile**) od przekazywania L2/L3, QoS i AAA (**Policy Profile**) poprzez **Policy Tags**, unikając pułapki 16 WLAN w `default-policy-tag`.',
      overview:
        'Jedną z największych zmian paradygmatu względem starszego AireOS na **Catalyst 9800 IOS-XE** jest **rozdzielenie** *tego, jak SSID wygląda w powietrzu* (**WLAN Profile**: nazwa SSID, WPA2/WPA3, 802.11k/v/r, pasma radiowe), od *tego, jak ruch klienta jest przełączany i kontrolowany* (**Policy Profile**: VLAN, Central/Local switching, AAA Override, ACL, QoS, timery). **Policy Tag** łączy je ze sobą i przypisuje do **16 WLAN** na AP.',
      keyConcepts: [
        {
          term: 'WLAN Profile (warstwa radiowa / bezpieczeństwa)',
          detail: 'Definiuje ciąg SSID, WLAN ID (unikalna liczba 1–4096), bezpieczeństwo (WPA2/WPA3-Enterprise, PSK, Open/OWE), szybki roaming 802.11k/v/r oraz pasmo (`radio policy dot11 24ghz/5ghz/6ghz`). Nie zawiera **żadnych** informacji o VLAN ani przełączaniu!'
        },
        {
          term: 'Policy Profile (warstwa danych / polityk)',
          detail: 'Definiuje przekazywanie (`central switching` vs local), VLAN/grupę VLAN, zachowanie DHCP, timery sesji/bezczynności, AAA Override, profile QoS, stan NAC oraz Flex/centralne ACL. Ponowne użycie tego samego **WLAN Profile** z różnymi **Policy Profile** pozwala jednemu SSID (`CORP-WIFI`) wrzucać HQ do VLAN 100, a magazyn do VLAN 200.'
        },
        {
          term: 'Pułapka `default-policy-tag`',
          detail: 'AP trafia automatycznie do `default-policy-tag`, jeśli nie ma własnego mapowania. `default-policy-tag` **automatycznie mapuje wyłącznie WLAN ID 1–16**! Jeśli utworzysz WLAN ID `17` (lub wyżej, np. `100` dla gości), oczekując automatycznego rozgłaszania, AP z `default-policy-tag` **nigdy go nie nadadzą**. Zawsze twórz jawne nazwane Policy Tags.'
        }
      ],
      architectureDetails: [
        'Dyscyplina rozgłaszania: jeden Policy Tag obsługuje **maksymalnie 16 par WLAN-to-Policy** na AP; dobra praktyka RF zaleca **3–4 aktywne SSID na radio**, aby ograniczyć narzut ramek beacon (każde dodatkowe SSID zajmuje znaczną część czasu antenowego na niskich stawkach bazowych).',
        'Wymaganie pasma 6 GHz: każdy WLAN Profile rozgłaszany na **6 GHz** wymaga **WPA3-SAE / WPA3-Enterprise / OWE** (PMF **obowiązkowy**) — starsze SSID WPA2-only lub Open po cichu nie rozgłaszają się na radiu 6 GHz.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana mapowania w Policy Tag (np. podmiana VLAN lub wyłączenie/włączenie WLAN) wymaga `shutdown` -> edycja -> `no shutdown` w WLAN/Policy Profile, co chwilowo rozłącza klientów korzystających z tego SSID na wszystkich AP przypiętych do tagu.',
        'Deterministyczny rollback: wyeksportuj `show wireless tag policy detailed <name>` przed edycją; przywróć mapowanie `wlan <name> policy <prev-policy>` i `no shutdown`, aby czysto cofnąć zmiany przekazywania.'
      ],
      cliTitles: [
        'Budowa rozdzielonych WLAN Profile, Policy Profile i nazwanego Policy Tag (Simulated)',
        'Audyt mapowań Policy Tag i wykrywanie pułapki default-policy-tag (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless tag policy detailed PT-HQ-OFFICE` wiąże `CORP-WIFI` (ID 10) z `PP-CORP-HQ`, a `show ap tag summary` potwierdza, że żaden produkcyjny AP nie został na `default-policy-tag`.',
      comparisonTable: {
        title: 'Zakres odpowiedzialności obiektów polityk C9800',
        headers: ['Obiekt', 'Definiuje', 'NIE definiuje', 'Przykład wielokrotnego użycia'],
        rows: [
          ['**WLAN Profile**', 'Nazwa SSID, ID (1–4096), auth/PMF, 11k/v/r, pasma', 'VLAN, ACL, tryb przełączania, timery', 'Jeden `CORP-WIFI` współdzielony w 50 lokalizacjach'],
          ['**Policy Profile**', 'VLAN, Central/Local switch, QoS, AAA Override, ACL', 'Nazwa SSID ani klucz/szyfr WPA3', '`PP-CORP-HQ` vs `PP-CORP-BRANCH`'],
          ['**Policy Tag**', 'Mapuje do 16 par `WLAN -> Policy` na grupę AP', 'Tryb lokalizacji (`local`/`flex`) ani moc RF', '`PT-HQ-OFFICE` vs `PT-WAREHOUSE`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo utworzone SSID `IOT-PROD` (WLAN ID 20) ma status `UP/Enabled` w `show wlan summary`, ale żaden AP go nie rozgłasza',
          causes: [
            'Docelowe AP nadal korzystają z `default-policy-tag`, który **ignoruje WLAN ID > 16**.',
            'Lub WLAN Profile nie spełnia wymogu WPA3/PMF dla 6 GHz i radio 6 GHz go blokuje.'
          ],
          resolution: [
            'Przypisz AP do jawnego nazwanego **Policy Tag** (`PT-SITE-X`) mapującego `wlan IOT-PROD policy PP-IOT-PROD`.',
            'Zweryfikuj w `show ap name <ap> wlan summary`, czy SSID zostało wypchnięte na właściwe radia.'
          ]
        },
        {
          symptom: 'CLI zwraca `Cannot modify active profile` przy edycji Policy Profile lub WLAN Profile',
          causes: ['IOS-XE blokuje działające profile przed potencjalnie destrukcyjnymi zmianami do momentu administracyjnego wyłączenia.'],
          resolution: ['Zaplanuj krótką przerwę serwisową: wykonaj `shutdown` w docelowym profilu, wprowadź zmianę, wykonaj `no shutdown` lub sklonuj Policy Profile v2 i zmigruj pilotażowy Policy Tag.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco Catalyst 9800 rozdziela **WLAN Profile** i **Policy Profile**, zamiast wpisywać VLAN w WLAN jak w starym AireOS?',
          a: 'B1-B2: Pozwala to używać tej samej nazwy Wi-Fi z różnymi ustawieniami sieciowymi w każdym budynku. Szczegóły Senior: Rozdzielenie pozwala stworzyć jeden globalny WLAN Profile `CORP-WIFI` (spójne 802.1X/WPA3/11r) i zmapować go przez Policy Tags do `PP-HQ-CENTRAL` w HQ oraz `PP-BRANCH-FLEX` w oddziałach — bez dziesiątek duplikatów SSID.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest **pułapka `default-policy-tag`** przy migracji inżyniera z AireOS na Catalyst 9800?',
          a: 'Na Catalyst 9800 `default-policy-tag` automatycznie mapuje **wyłącznie WLAN ID od 1 do 16** (z `default-policy-profile` / VLAN 1). Dowolny WLAN ID `17+` po prostu nie jest rozgłaszany przez AP na domyślnym tagu, co myli osoby sprawdzające tylko `show wlan summary`.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy musisz zmienić VLAN lub ACL na działającym Policy Profile dla 500 AP, jak uniknąć natychmiastowej awarii?',
          a: 'Nie wyłączaj współdzielonego aktywnego profilu w miejscu. Sklonuj nowy Policy Profile (`PP-CORP-V2`), sprawdź go na pilotażowym Policy Tag z 1–2 testowymi AP, a następnie wykonaj kontrolowaną zmianę Policy Tag w oknie serwisowym.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego WLAN Profile dla 6 GHz na Catalyst 9800 nie dopuszcza otwartego dostępu ani WPA2-PSK?',
          a: 'IEEE 802.11ax/Wi-Fi 6E i Wi-Fi 7 wymuszają Protected Management Frames (PMF) oraz wyłącznie WPA3/OWE w paśmie 6 GHz; starsze profile Open lub WPA2-only są automatycznie blokowane przed nadawaniem na radiu 6 GHz.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ponowne użycie modułowych tagów bez duplikowania SSID',
        objectives: ['Utwórz 1 WLAN Profile używany w Policy Profile dla HQ i oddziału', 'Wyeliminuj użycie default-policy-tag'],
        steps: [
          'Zdefiniuj `CORP-WIFI` (ID 25 — celowo >16, by sprawdzić pułapkę default-policy-tag!).',
          'Powiąż `CORP-WIFI` z `PP-CORP-HQ` w `PT-HQ` oraz z `PP-CORP-FLEX` w `PT-BRANCH`.',
          'Sprawdź na symulowanych wynikach `show wireless tag policy detailed`, że ID 25 rozgłasza się poprawnie w obu nazwanych tagach.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. c9800-ops-site-join-flex-tags
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-site-join-flex-tags',
    {
      title: 'Site Tag (`local-site` проти `no local-site`), AP Join Profile, Flex Profile і масштаб wncd',
      designBrief:
        'Спроєктувати Site Tags, що визначають режим Local проти FlexConnect, AP Join Profiles (SSH, таймери CAPWAP, живлення, syslog), Flex Profiles та чисте горизонтальне масштабування між екземплярами `wncd` на C9800.',
      overview:
        'Тоді як **Policy Tag** задає SSID, а **RF Tag** — радіопрофілі, **Site Tag** керує тим, *де* AP перебуває архітектурно: режим **Local проти FlexConnect**, який **AP Join Profile** відповідає за залізо/SSH/syslog/таймери CAPWAP, який **Flex Profile** несе VLAN/ACL філії і — найголовніше — **який процес CPU `wncd`** обслуговує AP та її клієнтів.',
      keyConcepts: [
        {
          term: 'Перемикач режиму Site Tag (`local-site` проти `no local-site`)',
          detail: 'Кожен новий Site Tag за замовчуванням має `local-site` (режим Local). Для роботи FlexConnect **необхідно** виконати `no local-site`, а потім привʼязати `flex-profile <name>`. Кожна AP усередині цього Site Tag негайно успадковує режим Local або FlexConnect.'
        },
        {
          term: 'Область дії AP Join Profile',
          detail: 'Містить системні параметри AP незалежно від SSID: облікові дані управління (`mgmtuser` / SSH / console enable), адресу syslog-сервера, NTP/часовий пояс, discovery/heartbeat CAPWAP, параметри живлення PoE, стан LED, `mtu` та імена Primary/Secondary/Tertiary HA WLC.'
        },
        {
          term: 'Розмір Site Tag і привʼязка wncd',
          detail: 'Усі AP в одному Site Tag прикріплюються до **одного екземпляра `wncd`**, щоб внутрішній роумінг лишався швидким без накладних витрат IPC. Найкраща практика: узгоджуйте Site Tags із природними доменами роумінгу (одна будівля/поверх/філія), зазвичай обмежуючи великі кампуси ~300–500 AP на Site Tag на мульти-`wncd` аплаєнсах (припущення: стандартна інтенсивність роумінгу/автентифікації).'
        }
      ],
      architectureDetails: [
        'Компроміс меж роумінгу: поділ одного відкритого поверху на два Site Tag змушує виконувати міжпроцесний IPC-роумінг між `wncd` (він усе ще швидкий в IOS-XE 17.15, просто трохи вище навантаження керування), тож тримайте тісно повʼязані зони роумінгу в одному Site Tag, а ізольовані будівлі/філії виносьте в окремі.',
        'Посилення безпеки через AP Join Profile: завжди задавайте унікальні надійні облікові дані SSH/enable AP зі сховища паролів, вимикайте непотрібний Telnet, налаштовуйте експорт syslog AP у SIEM і явно тюньте таймери heartbeat/retransmit `capwap` для супутникових/WAN-майданчиків із великою затримкою, щоб AP не переходили зайвий раз у Standalone.',
        'Передумова та попередження про ризик: зміна **Site Tag** для AP (або перемикання `local-site` <-> `no local-site` усередині активного Site Tag) змушує **кожну AP у цьому Site Tag скинути CAPWAP, перезавантажитись/перепідключитись і відʼєднати всіх клієнтів**. Завжди тестуйте на пілотному Site Tag.',
        'Детермінований відкат: експортуйте `show ap tag summary` перед масовими змінами Site Tag; використайте скриптований відкат `ap <mac>`, щоб повернути зачеплені AP на попередній Site Tag у разі проблем зі звʼязком чи Flex VLAN.'
      ],
      cliTitles: [
        'Створення захищеного AP Join Profile + Local і Flex Site Tags (Simulated)',
        'Статична привʼязка всіх трьох тегів до AP за Ethernet MAC (Simulated)'
      ],
      expected:
        'Simulated evidence: `ST-HQ-BLDG-A` працює в режимі `Local`, тоді як `ST-BR-WAW-01` привʼязує `FP-BR-WAW-01` із `no local-site`; `AP aabb.cc10.2030` підключається з усіма трьома явними тегами й чисто отримує налаштування SSH/syslog/HA із `AP-PROF-ENTERPRISE`.',
      comparisonTable: {
        title: 'Тріада тегів Catalyst 9800',
        headers: ['Назва тегу', 'Дочірні профілі', 'Викликає rejoin AP при зміні?', 'Гранулярність проєктування'],
        rows: [
          ['**Policy Tag**', 'До 16 пар `WLAN -> Policy`', 'Коротке оновлення WLAN (без reboot)', 'На групу трансляції SSID'],
          ['**Site Tag**', 'AP Join Profile + опціональний Flex Profile', '**Так — скидання CAPWAP / rejoin**', 'На будівлю / філію / кошик `wncd`'],
          ['**RF Tag**', 'RF-профілі 2.4 GHz, 5 GHz і 6 GHz', 'Оновлення радіо (без повного reboot)', 'На фізичне RF-середовище (офіс/склад)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оператор налаштував `flex-profile FP-BR-01`, але `show ap summary` усе одно показує AP у режимі `Local`',
          causes: ['У Site Tag усе ще ввімкнено `local-site` (стан за замовчуванням), що пригнічує роботу FlexConnect.'],
          resolution: ['Виконайте `no local-site` усередині `wireless tag site ST-BR-01` у вікні змін; підтвердьте перепідключення AP у режимі `FlexConnect`.']
        },
        {
          symptom: 'Після привʼязки AP до нового Site Tag з `ap-profile AP-PROF-ENTERPRISE` адміністратори втратили доступ до консолі/SSH AP',
          causes: ['Користувацькі логін/пароль `mgmtuser` в AP Join Profile перезаписали старі облікові дані за замовчуванням.'],
          resolution: ['Отримайте оновлені облікові дані з PAM/сховища або оновіть `mgmtuser` в AP Join Profile; перевірте вхід SSH на одній тестовій AP.']
        }
      ],
      interviewQA: [
        {
          q: 'Який із трьох тегів Catalyst 9800 (**Policy**, **Site** чи **RF**) найболючіше змінювати на живій AP і чому?',
          a: 'B1-B2: Зміна **Site Tag** відключає користувачів, бо AP має наново підключитися до контролера. Детально (Senior): Зміна Site Tag може змінити режим AP (`Local` проти `FlexConnect`) і перемістити AP на **інший процес CPU `wncd`**, що вимагає розриву CAPWAP, rejoin і короткого простою клієнтів — тоді як зміни RF/Policy зазвичай застосовуються без повного скидання CAPWAP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як автоматизувати призначення тегів для 2 000 AP замість ручного введення `ap <mac>` 2 000 разів?',
          a: 'Використовуйте правила **AP Filter Priority** на Catalyst 9800 (regex за іменем хоста AP на кшталт `^AP-WAW-.*`), мапінги **AP Location**, **Catalyst Center Wireless Provisioning** або автоматизацію RESTCONF/Ansible/Python із CMDB/NetBox як джерела істини.',
          difficulty: 'Principal'
        },
        {
          q: 'Що належить до **AP Join Profile**, а що — до **Flex Profile**?',
          a: 'AP Join Profile зберігає апаратні/системні параметри, спільні для Local і Flex AP (SSH, syslog, LED, таймери CAPWAP, імена HA WLC, PoE, MTU). Flex Profile містить специфічні для філії параметри пересилання (мапінг VLAN-ID, native VLAN, Flex ACL, резерв локального RADIUS/auth, параметри Efficient Image Upgrade).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому для великого HQ на 2 000 AP уникають як сотень крихітних Site Tag на поверх, так і одного тегу на весь кампус?',
          a: 'Один Site Tag на 2 000 AP привʼязує все до одного ядра `wncd` (вузьке місце CPU). І навпаки, 200 дрібних тегів по 10 AP створюють хаос в управлінні та зайві міжпроцесні роумінги `wncd`. Привʼязка Site Tag до логічних будівель по ~150–400 AP балансує CPU і тримає внутрішній роумінг на одному `wncd`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Автоматизація призначення 3 тегів через regex AP Filter',
        objectives: ['Скласти чистий regex імен `AP-<SITE>-<TYPE>-<NUM>`', 'Задокументувати захист AP Join Profile'],
        steps: [
          'Визначте стандарт іменування AP (`AP-HQ-OFF-01`, `AP-BR1-WH-04`).',
          'Створіть окремі Site Tags для `HQ` (`local-site`) і `BR1` (`no local-site`) із захищеним `AP-PROF-ENTERPRISE`.',
          'Перевірте порядок пріоритетів фільтрів, щоб жодна AP не провалювалась у `default-site-tag`.'
        ]
      }
    },
    {
      title: 'Site Tag (`local-site` vs `no local-site`), AP Join Profile, Flex Profile i skala wncd',
      designBrief:
        'Zaprojektuj Site Tags zarządzające trybem Local vs FlexConnect, AP Join Profiles (SSH, timery CAPWAP, zasilanie, syslog), Flex Profiles oraz czyste skalowanie poziome między instancjami `wncd` na C9800.',
      overview:
        'Podczas gdy **Policy Tag** definiuje SSID, a **RF Tag** profile radiowe, **Site Tag** kontroluje *gdzie* AP funkcjonuje architektonicznie: tryb **Local vs FlexConnect**, który **AP Join Profile** zarządza sprzętem/SSH/syslog/timerami CAPWAP, który **Flex Profile** przenosi VLAN-y/ACL oddziału oraz — co najważniejsze — **który proces CPU `wncd`** obsługuje AP i jego klientów.',
      keyConcepts: [
        {
          term: 'Przełącznik trybu Site Tag (`local-site` vs `no local-site`)',
          detail: 'Każdy nowy Site Tag domyślnie ma ustawione `local-site` (tryb Local). Aby uruchomić FlexConnect, **musisz** wykonać `no local-site`, a następnie przypiąć `flex-profile <name>`. Każdy AP w tym Site Tag natychmiast dziedziczy tryb Local lub FlexConnect.'
        },
        {
          term: 'Zakres AP Join Profile',
          detail: 'Przechowuje ustawienia systemowe AP niezależne od SSID: poświadczenia zarządzania (`mgmtuser` / SSH / console enable), cel syslog, NTP/strefę czasową, discovery/heartbeat CAPWAP, ustawienia PoE, jasność LED, `mtu` oraz nazwy HA WLC Primary/Secondary/Tertiary.'
        },
        {
          term: 'Wymiarowanie Site Tag i powinowactwo wncd',
          detail: 'Wszystkie AP w jednym Site Tag przypinają się do **jednej instancji `wncd`**, aby roaming lokalny był szybki bez narzutu IPC. Dobra praktyka: dopasuj Site Tags do naturalnych domen roamingu (budynek/piętro/oddział), zwykle dzieląc wielkie kampusy do <300–500 AP na Site Tag na urządzeniach z wieloma `wncd` (założenie: standardowa rotacja roamingu/auth).'
        }
      ],
      architectureDetails: [
        'Kompromis granicy roamingu: podział jednego otwartego piętra między dwa Site Tags wymusza roaming IPC między `wncd` (nadal szybki w IOS-XE 17.15, lecz nieco wyższy narzut sterowania), więc ściśle powiązane strefy roamingu trzymaj w jednym Site Tag, a odizolowane budynki/oddziały rozdzielaj.',
        'Utwardzanie bezpieczeństwa w AP Join Profile: zawsze stosuj silne unikalne poświadczenia SSH/enable AP ze skarbca haseł, wyłącz zbędny Telnet, eksportuj syslog AP do SIEM i jawnie ustawiaj timery heartbeat/retransmit `capwap` dla łączy WAN/satelitarnych o dużym opóźnieniu, by AP nie wpadały niepotrzebnie w tryb Standalone.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana **Site Tag** dla AP (lub przełączanie `local-site` <-> `no local-site` wewnątrz aktywnego Site Tag) powoduje, że **każdy AP w tym Site Tag zrywa CAPWAP, restartuje się/dołącza ponownie i rozłącza klientów**. Zawsze testuj najpierw na pilotażowym Site Tag.',
        'Deterministyczny rollback: wyeksportuj `show ap tag summary` przed masowymi zmianami Site Tag; użyj skryptowego przywracania `ap <mac>`, aby cofnąć dotknięte AP do wcześniejszego Site Tag w razie problemów z łącznością lub Flex VLAN.'
      ],
      cliTitles: [
        'Budowa utwardzonego AP Join Profile + Local i Flex Site Tags (Simulated)',
        'Statyczne wiązanie wszystkich trzech tagów do AP po Ethernet MAC (Simulated)'
      ],
      expected:
        'Simulated evidence: `ST-HQ-BLDG-A` działa w trybie `Local`, natomiast `ST-BR-WAW-01` podpina `FP-BR-WAW-01` z `no local-site`; `AP aabb.cc10.2030` dołącza z trzema jawnymi tagami i poprawnie pobiera ustawienia SSH/syslog/HA z `AP-PROF-ENTERPRISE`.',
      comparisonTable: {
        title: 'Triada tagów Catalyst 9800',
        headers: ['Nazwa tagu', 'Wiązane profile podrzędne', 'Czy wywołuje rejoin AP przy zmianie?', 'Ziarnistość projektu'],
        rows: [
          ['**Policy Tag**', 'Do 16 par `WLAN -> Policy`', 'Krótka aktualizacja WLAN (bez rebootu)', 'Na grupę rozgłaszania SSID'],
          ['**Site Tag**', 'AP Join Profile + opcjonalny Flex Profile', '**Tak — reset CAPWAP / rejoin**', 'Na budynek / oddział / koszyk `wncd`'],
          ['**RF Tag**', 'Profile RF 2.4 GHz, 5 GHz i 6 GHz', 'Aktualizacja radia (bez pełnego rebootu)', 'Na fizyczne środowisko RF (biuro/magazyn)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Operator ustawił `flex-profile FP-BR-01`, ale `show ap summary` nadal pokazuje AP w trybie `Local`',
          causes: ['W Site Tag nadal włączone jest `local-site` (domyślny stan), co wyłącza działanie FlexConnect.'],
          resolution: ['Wykonaj `no local-site` wewnątrz `wireless tag site ST-BR-01` w oknie zmian; potwierdź ponowne dołączenie AP w trybie `FlexConnect`.']
        },
        {
          symptom: 'Po podpięciu AP do nowego Site Tag z `ap-profile AP-PROF-ENTERPRISE` administratorzy stracili dostęp konsoli/SSH do AP',
          causes: ['Własny użytkownik/hasło `mgmtuser` w AP Join Profile nadpisały dotychczasowe domyślne poświadczenia.'],
          resolution: ['Pobierz nowe dane logowania z PAM/skarbca lub zaktualizuj `mgmtuser` w AP Join Profile; zweryfikuj logowanie SSH na jednym testowym AP.']
        }
      ],
      interviewQA: [
        {
          q: 'Który z trzech tagów Catalyst 9800 (**Policy**, **Site**, czy **RF**) jest najbardziej inwazyjny w zmianie na żywym AP i dlaczego?',
          a: 'B1-B2: Zmiana **Site Tag** rozłącza użytkowników, bo AP musi na nowo połączyć się z kontrolerem. Szczegóły Senior: Zmiana Site Tag może zmienić tryb AP (`Local` vs `FlexConnect`) oraz przenieść AP na **inny proces CPU `wncd`**, co wymaga zerwania CAPWAP, rejoin i krótkiej przerwy klientów — zmiany RF/Policy zwykle działają bez pełnego resetu CAPWAP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zautomatyzować przypisywanie tagów dla 2 000 AP zamiast ręcznego wpisywania `ap <mac>` 2 000 razy?',
          a: 'Użyj reguł **AP Filter Priority** na Catalyst 9800 (regex dopasowujący nazwy hostów AP jak `^AP-WAW-.*`), mapowań **AP Location**, **Catalyst Center Wireless Provisioning** albo automatyzacji RESTCONF/Ansible/Python zasilanej z CMDB/NetBox.',
          difficulty: 'Principal'
        },
        {
          q: 'Co należy do **AP Join Profile**, a co do **Flex Profile**?',
          a: 'AP Join Profile zawiera ustawienia sprzętowe/systemowe wspólne dla Local i Flex AP (SSH, syslog, LED, timery CAPWAP, nazwy HA WLC, PoE, MTU). Flex Profile przechowuje ustawienia przekazywania typowe dla oddziału (mapowania VLAN-ID, native VLAN, Flex ACL, local auth/RADIUS fallback, Efficient Image Upgrade).',
          difficulty: 'Senior'
        },
        {
          q: 'Projektując Site Tags dla centrali HQ na 2 000 AP, dlaczego unika się zarówno 200 maleńkich tagów, jak i jednego tagu na cały kampus?',
          a: 'Jeden Site Tag dla 2 000 AP przypina wszystko do pojedynczego rdzenia `wncd` (wąskie gardło CPU). Z kolei 200 małych tagów po 10 AP tworzy bałagan zarządczy i wymusza roaming między `wncd`. Dopasowanie Site Tag do logicznych budynków ~150–400 AP równoważy CPU i utrzymuje roaming lokalny w jednym `wncd`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Automatyzacja mapowania 3 tagów za pomocą regex AP Filter',
        objectives: ['Zaprojektuj czysty regex dla nazw `AP-<SITE>-<TYPE>-<NUM>`', 'Udokumentuj utwardzanie AP Join Profile'],
        steps: [
          'Zdefiniuj standard nazewnictwa AP (`AP-HQ-OFF-01`, `AP-BR1-WH-04`).',
          'Utwórz osobne Site Tags dla `HQ` (`local-site`) i `BR1` (`no local-site`) odwołujące się do utwardzonego `AP-PROF-ENTERPRISE`.',
          'Zweryfikuj kolejność priorytetów filtrów, aby żaden AP nie wpadał do `default-site-tag`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. c9800-ops-rf-tags-rrm-dca-tpc-fra
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-rf-tags-rrm-dca-tpc-fra',
    {
      title: 'RF Tags, RF-профілі 2.4/5/6 GHz, DCA/TPC/FRA/CleanAir і приглушення нестабільності RRM',
      designBrief:
        'Налаштувати діапазонні RF Profiles всередині RF Tags (швидкості передачі даних, ширина каналів, межі потужності TPC min/max, інтервал/чутливість DCA, FRA dual-5GHz, CleanAir) і усунути коливання потужності/каналів RRM без віри в універсальні «магічні» числа RSSI.',
      overview:
        'Radio Resource Management (**RRM**) динамічно обчислює **DCA** (Dynamic Channel Assignment), **TPC** (Transmit Power Control), **CHD** (Coverage Hole Detection) і **FRA** (Flexible Radio Assignment) у RF-групах. Сліпе залишення значень за замовчуванням (`20/40/80 MHz`, широкий діапазон потужності `1–8`, швидкий 10-хвилинний DCA) породжує руйнівний **RRM churn** — ламаючи стабільність голосу/сканерів і створюючи співканальну інтерференцію. Рівень Principal обмежує RRM **відкаліброваними під майданчик межами потужності й ширини каналів** на основі реальних прогнозних/контрольних обстежень.',
      keyConcepts: [
        {
          term: 'RF Tag і діапазонні RF Profiles',
          detail: '**RF Tag** обʼєднує три окремі RF-профілі: `dot11a` (5 GHz), `dot11b` (2.4 GHz) і `dot11 6ghz` (6 GHz). Окремі профілі дають змогу офісам (`20/40 MHz` 5 GHz, підрізані швидкості 2.4 GHz), складам (спрямовані антени/вузькі проїзди, консервативний TPC) і аудиторіям ділити один Policy/Site Tag, але працювати за різною RF-фізикою.'
        },
        {
          term: 'DCA, TPC та припущення приглушення коливань',
          detail: '**DCA** обирає неперекривні канали (`1/6/11` у 2.4 GHz; `20` або `40 MHz` у 5 GHz залежно від щільності AP і бюджету SNR; `80 MHz` часто практичні в чистому 6 GHz). **TPC** задає потужність передачі в явних межах `tx-power-min`/`tx-power-max` (dBm), відкаліброваних до потужності клієнта — ніколи не припускайте, що одні універсальні числа dBm підійдуть і офісу з гіпсокартону, і металевим стелажам!'
        },
        {
          term: 'FRA та придушення не-Wi-Fi завад CleanAir',
          detail: '**FRA** автоматично переводить радіо XOR (наприклад, надлишкові слоти 2.4 GHz) у роль **Monitor** або вторинного **5 GHz**, коли коефіцієнт перекриття перевищує поріг. **CleanAir** класифікує не-802.11 завади (мікрохвильовки, відеокамери, промислові RF-зварки, DECT) і передає рівень тяжкості у DCA/EDRRM для обходу.'
        }
      ],
      architectureDetails: [
        'Правило підрізання швидкостей (data rate trimming): вимкнення низьких застарілих швидкостей (1/2/5.5/11 Mbps на 2.4 GHz і опціонально 6/9 Mbps на 5 GHz залежно від аудиту IoT/сканерів) зменшує витрати ефірного часу на beacon і підштовхує далеких «липких» клієнтів до більш раннього роумінгу — **Припущення**: переконайтеся у відсутності застарілих 802.11b-сенсорів перед вимкненням 1–11 Mbps!',
        'Компроміс ширини каналу: ширші канали (80 MHz у 5 GHz) різко зменшують кількість неперекривних каналів у щільних офісах, множачи співканальну інтерференцію (CCI) і знижуючи реальну пропускну здатність порівняно з чистим повторним використанням 20/40 MHz. Завжди перевіряйте ширину каналу відносно **щільності AP і регуляторного домену**.',
        'Передумова та попередження про ризик: зниження `tx-power-max` або вимкнення обовʼязкових швидкостей 2.4 GHz на складі/у лікарні без обстеження Ekahau/контрольного обходу може відсікти старі 2.4-only сканери або створити «дірки» покриття.',
        'Детермінований відкат: експортуйте наявні параметри `show ap dot11 5ghz rf-profile` і `24ghz` перед тюнінгом; відновіть попередні обовʼязкові/підтримувані швидкості, ширину каналу та межі `tx-power-min/max` в RF Profile у разі зростання скарг на роумінг чи SNR.'
      ],
      cliTitles: [
        'Створення відкаліброваних офісних RF Profiles та RF Tag (Simulated — перевірте обстеженням)',
        'Перевірка історії RRM DCA/TPC, CleanAir та стабілізація anchor-time (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 5ghz summary` показує, що AP зафіксувалися на неперекривних каналах 20 MHz у відкаліброваних межах `11–17 dBm`; DCA виконується чисто один раз на добу о `03:00`, а не перемикає канали під час активних голосових дзвінків.',
      comparisonTable: {
        title: 'Контури керування RRM і помʼякшення коливань',
        headers: ['Функція RRM', 'Що налаштовує', 'Типова помилка', 'Захід помʼякшення / запобіжник'],
        rows: [
          ['**DCA**', 'Призначення каналів і ширини', 'Інтервал 10 хв + 80 MHz у щільному 5 GHz', 'Повтор 20/40 MHz + цикл `anchor-time` 24h'],
          ['**TPC**', 'Потужність передачі (`dBm`)', 'Необмежені min/max (острови макс. потужності)', 'Симетричні межі під Tx-потужність клієнта'],
          ['**FRA**', 'Роль XOR-радіо (`2.4G`/`5G`/`Mon`)', 'Агресивні перемикання на граничних AP', 'Ручне блокування складських/IoT AP за потреби'],
          ['**CleanAir / EDRRM**', 'Обхід завад за подіями', 'Надмірна чутливість у промислових цехах', 'Спершу логуйте завади; тюньте поріг EDRRM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі голосу/Teams відчувають випадкові 2-секундні обриви щогодини по всьому поверху',
          causes: [
            'Агресивний інтервал **DCA** або чутливість **EDRRM**, що змінюють канали AP посеред робочого дня.',
            'Хибні спрацювання радару DFS, які змушують негайно покидати канали без плану резервування.'
          ],
          resolution: [
            'Перевірте `show ap dot11 5ghz rrm channel` / `show logging` на часті мітки зміни каналів.',
            'Задайте `interval 24` для DCA з позапіковим `anchor-time`, заморозьте шумні DFS-канали за підтверджених спектроаналізом завад і перевірте сповіщення CleanAir.'
          ]
        },
        {
          symptom: 'Старі складські сканери штрихкодів перестали бачити SSID після ввімкнення `RFP-24G-OFFICE`',
          causes: ['Обовʼязкову швидкість піднято до `12 Mbps` (`1–11 Mbps` вимкнено), тоді як старі сканери 802.11b потребують базових швидкостей `1–11 Mbps`.'],
          resolution: ['Ніколи не застосовуйте офісні профілі обрізання швидкостей на складах: призначте окремий тег `RF-WAREHOUSE-LEGACY` після аудиту точних характеристик радіо сканерів.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Principal-інженери обмежують `tx-power-min` і `tx-power-max` в RF Profiles замість дозволяти TPC працювати на повній потужності (`1–30 dBm`)?',
          a: 'B1-B2: AP на максимальній потужності добивають далі, ніж слабкі телефони й ноутбуки здатні відповісти, спричиняючи односторонні обриви. Детально (Senior): Корпоративні мобільні клієнти зазвичай передають із потужністю ~`10–15 dBm` EIRP. Необмежена потужність AP створює асиметричні лінки, «липких» клієнтів і CCI. Обмеження меж TPC (каліброваних обстеженням майданчика, а не одним «магічним» числом) узгоджує межі комірок із потужністю клієнта.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому обʼєднання каналів 80 MHz у діапазоні 5 GHz зазвичай шкодить у щільних корпоративних офісах?',
          a: 'Кожен канал 80 MHz поглинає чотири канали по 20 MHz, залишаючи дуже мало неперекривних каналів (особливо без DFS). Сусідні AP неминуче зіштовхуються на одному основному каналі — підвищуючи CCI, конкуренцію за ефірний час і відсоток повторів більше, ніж дає приріст швидкості PHY.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку проблему вирішує налаштування `dca anchor-time 3` та `dca interval 24`?',
          a: 'Замість перетасовування каналів посеред дня з розривом чутливих до затримки голосових/OT клієнтів, DCA перераховує оптимальний глобальний план каналів один раз на добу в позапікове вікно (03:00), залишаючи миттєві денні переходи виключно для критичних подій CleanAir/радарів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке припущення слід перевірити перед вимкненням 1, 2, 5.5 та 11 Mbps на 2.4 GHz для економії ефірного часу beacon?',
          a: 'Перевірте повну відсутність застарілих 802.11b-only клієнтів (старих сканерів штрихкодів, медичних насосів, принтерів чи промислових PLC) на цьому SSID/RF-тегу — інакше вимкнення цих обовʼязкових швидкостей миттєво їх відключить.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розділення RF-профілів (офіс проти складу)',
        objectives: ['Налаштувати два різні RF Tag без змін глобальних Policy/Site тегів', 'Перевірити політику приглушення DCA'],
        steps: [
          'Порівняйте накладні витрати ефіру beacon для мінімальної базової швидкості `1 Mbps` проти `12 Mbps` на 2.4 GHz із 4 SSID.',
          'Опишіть RF-профілі `RFP-5G-OFFICE` (20 MHz) і `RFP-5G-WH` (відкалібровані межі + перевірка старих клієнтів).',
          'Задокументуйте перевірку радарів DFS та кроки відкату, якщо виключення каналу забере забагато спектру.'
        ]
      }
    },
    {
      title: 'RF Tags, profile RF 2.4/5/6 GHz, DCA/TPC/FRA/CleanAir oraz tłumienie niestabilności RRM',
      designBrief:
        'Dostrój profile RF dla poszczególnych pasm w RF Tags (stawki danych, szerokości kanałów, limity mocy TPC min/max, interwał/czułość DCA, FRA dual-5GHz, CleanAir) i wyeliminuj oscylacje mocy/kanałów RRM bez zakładania uniwersalnych magicznych wartości RSSI.',
      overview:
        'Radio Resource Management (**RRM**) dynamicznie wylicza **DCA** (Dynamic Channel Assignment), **TPC** (Transmit Power Control), **CHD** (Coverage Hole Detection) i **FRA** (Flexible Radio Assignment) w grupach RF. Pozostawienie ustawień domyślnych (`20/40/80 MHz`, szeroki zakres mocy `1–8`, szybkie 10-minutowe DCA) powoduje destrukcyjny **RRM churn** — psując stabilność głosu/skanerów i wzmagając interferencje współkanałowe. Strojenie poziomu Principal zamyka RRM w **skalibrowanych pod obiekt widełkach mocy i szerokości** opartych na realnych pomiarach.',
      keyConcepts: [
        {
          term: 'RF Tag i profile RF przypisane do pasm',
          detail: '**RF Tag** łączy trzy osobne profile RF: `dot11a` (5 GHz), `dot11b` (2.4 GHz) i `dot11 6ghz` (6 GHz). Osobne profile pozwalają biurom (`20/40 MHz` 5 GHz, przycięte stawki 2.4 GHz), magazynom (wąskie alejki, zachowawcze TPC) oraz aulom współdzielić jeden Policy/Site Tag przy dopasowanej fizyce RF.'
        },
        {
          term: 'DCA, TPC i założenia tłumienia zmian',
          detail: '**DCA** wybiera nienachodzące kanały (`1/6/11` w 2.4 GHz; `20` lub `40 MHz` w 5 GHz zależnie od gęstości AP i budżetu SNR; `80 MHz` często praktyczne w czystym 6 GHz). **TPC** ustawia moc w jawnych granicach `tx-power-min`/`tx-power-max` (dBm) dopasowanych do możliwości nadawania klientów — nigdy nie zakładaj uniwersalnych liczb dBm pasujących naraz do biura z płyt g-k i metalowych regałów!'
        },
        {
          term: 'FRA i tłumienie zakłóceń nie-Wi-Fi CleanAir',
          detail: '**FRA** automatycznie przełącza radia XOR (np. nadmiarowe 2.4 GHz) w rolę **Monitor** lub drugiego **5 GHz**, gdy wskaźnik nakładania pokrycia przekroczy próg. **CleanAir** klasyfikuje źródła zakłóceń nie-802.11 (mikrofalówki, kamery wideo, spawarki RF, DECT) i przekazuje ich uciążliwość do DCA/EDRRM.'
        }
      ],
      architectureDetails: [
        'Zasada przycinania stawek (data rate trimming): wyłączenie niskich starszych stawek (1/2/5.5/11 Mbps na 2.4 GHz oraz opcjonalnie 6/9 Mbps na 5 GHz zależnie od audytu IoT/skanerów) zmniejsza narzut beaconów i skłania oddalonych „klejących się” klientów do wcześniejszego roamingu — **Założenie**: sprawdź brak starszych urządzeń 802.11b-only przed wyłączeniem 1–11 Mbps!',
        'Kompromis szerokości kanału: szersze kanały (80 MHz w 5 GHz) gwałtownie redukują liczbę nienachodzących kanałów w gęstych biurach, mnożąc interferencje współkanałowe (CCI) i obniżając realną przepustowość względem czystego ponownego użycia 20/40 MHz. Zawsze dobieraj szerokość do **gęstości AP i domeny regulacyjnej**.',
        'Warunek wstępny i ostrzeżenie o ryzyku: obniżenie `tx-power-max` lub wyłączenie obowiązkowych stawek 2.4 GHz w magazynie/szpitalu bez pomiarów Ekahau/testu przejściowego może odciąć starsze skanery 2.4-only lub utworzyć dziury pokrycia.',
        'Deterministyczny rollback: wyeksportuj obecne `show ap dot11 5ghz rf-profile` i `24ghz` przed strojeniem; przywróć poprzednie stawki obowiązkowe/obsługiwane, szerokość kanału oraz limity `tx-power-min/max` w profilu RF w razie skarg na roaming lub SNR.'
      ],
      cliTitles: [
        'Utworzenie skalibrowanych biurowych profili RF i RF Tag (Simulated — zweryfikuj pomiarem)',
        'Inspekcja historii RRM DCA/TPC, CleanAir i stabilizacja anchor-time (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 5ghz summary` pokazuje AP ustabilizowane na nienachodzących kanałach 20 MHz w skalibrowanym zakresie `11–17 dBm`; DCA uruchamia się czysto raz dziennie o `03:00` zamiast mieszać kanały podczas rozmów głosowych.',
      comparisonTable: {
        title: 'Pętle sterowania RRM i ograniczanie oscylacji',
        headers: ['Funkcja RRM', 'Co dostraja', 'Typowy błąd', 'Środek zaradczy / ogranicznik'],
        rows: [
          ['**DCA**', 'Przypisanie kanałów i szerokości', 'Interwał 10 min + 80 MHz w gęstym 5 GHz', 'Użycie 20/40 MHz + cykl `anchor-time` 24h'],
          ['**TPC**', 'Moc nadawania (`dBm`)', 'Nieograniczone min/max (wyspy maks. mocy)', 'Symetryczne granice pod moc Tx klientów'],
          ['**FRA**', 'Rola radia XOR (`2.4G`/`5G`/`Mon`)', 'Agresywne przełączenia na brzegowych AP', 'Ręczna blokada AP magazynowych/IoT w razie potrzeby'],
          ['**CleanAir / EDRRM**', 'Omijanie zakłóceń zdarzeniowych', 'Zbyt wysoka czułość w halach przemysłowych', 'Najpierw loguj zakłócenia; dostrój próg EDRRM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy głosu/Teams doświadczają losowych 2-sekundowych przerw co godzinę na całym piętrze',
          causes: [
            'Agresywny interwał **DCA** lub czułość **EDRRM** zmieniające kanały AP w środku dnia.',
            'Fałszywe alarmy radaru DFS wymuszające natychmiastowe opuszczenie kanałów bez planu zapasowego.'
          ],
          resolution: [
            'Sprawdź `show ap dot11 5ghz rrm channel` / `show logging` pod kątem częstych zmian kanałów.',
            'Ustaw `interval 24` dla DCA z pozaszczytowym `anchor-time`, zamroź hałaśliwe kanały DFS po potwierdzeniu analizatorem widma i zweryfikuj alerty CleanAir.'
          ]
        },
        {
          symptom: 'Starsze magazynowe skanery kodów kreskowych przestają widzieć SSID po włączeniu `RFP-24G-OFFICE`',
          causes: ['Stawka obowiązkowa została podniesiona do `12 Mbps` (`1–11 Mbps` wyłączone), a stare skanery 802.11b wymagają stawek bazowych `1–11 Mbps`.'],
          resolution: ['Nigdy nie stosuj biurowego przycinania stawek ślepo w magazynach: przypisz dedykowany tag `RF-WAREHOUSE-LEGACY` po audycie specyfikacji radiowych skanerów.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie Principal ograniczają `tx-power-min` i `tx-power-max` w profilach RF zamiast pozwolić TPC używać pełnej mocy (`1–30 dBm`)?',
          a: 'B1-B2: AP nadające z pełną mocą sięgają dalej, niż słabsze telefony i laptopy potrafią odpowiedzieć, powodując jednostronne zrywania. Szczegóły Senior: Urządzenia mobilne zwykle nadają około `10–15 dBm` EIRP. Nieograniczona moc AP tworzy asymetryczne łącza, „klejących się” klientów i CCI. Ograniczenie widełek TPC (skalibrowanych pomiarem lokalizacji, a nie jedną magiczną liczbą) dopasowuje krawędzie komórek do mocy zwrotnej klientów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego łączenie kanałów 80 MHz w paśmie 5 GHz zwykle szkodzi w gęstych biurach korporacyjnych?',
          a: 'Każdy kanał 80 MHz zajmuje cztery kanały 20 MHz, zostawiając bardzo mało nienachodzących kanałów (zwłaszcza bez DFS). Sąsiednie AP nieuchronnie kolidują na tym samym kanale podstawowym — zwiększając CCI, rywalizację o czas antenowy i retransmisje bardziej, niż wynosi zysk teoretyczny PHY.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki problem rozwiązuje ustawienie `dca anchor-time 3` i `dca interval 24`?',
          a: 'Zamiast mieszać kanały w środku dnia i zrywać wrażliwe na opóźnienia sesje głosowe/OT, DCA przelicza optymalny plan kanałów raz dziennie w nocnym oknie (03:00), rezerwując natychmiastowe ruchy dzienne wyłącznie dla poważnych zdarzeń CleanAir/radarowych.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie założenie musisz zweryfikować przed wyłączeniem 1, 2, 5.5 i 11 Mbps w paśmie 2.4 GHz, by odzyskać czas antenowy beaconów?',
          a: 'Zweryfikuj brak starszych klientów 802.11b-only (stare skanery kodów, pompy medyczne, drukarki, przemysłowe PLC) na danym SSID/tagu RF — inaczej wyłączenie tych stawek natychmiast je odłączy.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozdzielenie profili RF (biuro vs magazyn)',
        objectives: ['Dostrój dwa osobne RF Tags bez modyfikowania globalnych tagów Policy/Site', 'Zweryfikuj politykę tłumienia DCA'],
        steps: [
          'Porównaj narzut antenowy beaconów dla najniższej stawki bazowej `1 Mbps` vs `12 Mbps` w 2.4 GHz przy 4 SSID.',
          'Opracuj profile `RFP-5G-OFFICE` (20 MHz) i `RFP-5G-WH` (skalibrowane granice + kontrola starszych klientów).',
          'Udokumentuj inspekcję radarów DFS oraz kroki wycofania, gdyby wykluczenie kanału zabrało zbyt dużo pasma.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. c9800-ops-vlan-map-aaa-override
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-vlan-map-aaa-override',
    {
      title: 'Policy VLAN / VLAN Groups, AAA Override (`Tunnel-Private-Group-ID`) і пастки Flex VLAN Map',
      designBrief:
        'Побудувати динамічне призначення VLAN за ролями через атрибути RADIUS Cisco ISE (`Tunnel-Type`, `Tunnel-Medium-Type`, `Tunnel-Private-Group-ID`), масштабувати підмережі групами VLAN Groups та уникнути пасток невідповідності імен VLAN у FlexConnect.',
      overview:
        'Щоб не транслювати 10 окремих SSID для співробітників, підрядників, IoT і принтерів, сучасні дизайни Catalyst 9800 згортають їх у **1–2 SSID** за допомогою **AAA Override**. Cisco ISE повертає стандартні **атрибути IETF RADIUS** (`Tunnel-Type=13`, `Tunnel-Medium-Type=6`, `Tunnel-Private-Group-ID=<VLAN ID або Name>`), щоб динамічно перевизначити VLAN за замовчуванням у Policy Profile — що вимагає точного збігу визначень VLAN як на центральних SVI WLC, так і у Flex Profiles AP FlexConnect.',
      keyConcepts: [
        {
          term: 'Три обовʼязкові атрибути RADIUS для динамічного VLAN',
          detail: 'Кожне динамічне призначення VLAN від ISE/NPS/FreeRADIUS потребує: `Tunnel-Type = 13 (VLAN)`, `Tunnel-Medium-Type = 6 (IEEE-802)` та `Tunnel-Private-Group-ID = <VLAN ID або точна назва VLAN>`. Пропуск будь-якого з трьох змушує WLC мовчки проігнорувати перевизначення й перевести користувача в резервний VLAN Policy Profile (або відхилити вхід за суворою політикою).'
        },
        {
          term: 'VLAN Groups (уникнення гігантських широкомовних доменів)',
          detail: 'Єдині `/20` або `/19` бездротові VLAN заливають тисячі клієнтів трафіком ARP/mDNS/broadcast. **VLAN Group** детерміновано хешує MAC-адреси клієнтів між кількома `/24` або `/23` VLAN (наприклад, `VLAN-CORP-101, 102, 103`), зберігаючи привʼязку до підмережі під час роумінгу та обмежуючи радіус широкомовного трафіку.'
        },
        {
          term: 'Пастка зіставлення назви VLAN у FlexConnect',
          detail: 'Коли ISE повертає **назву VLAN** (`VLAN-IOT`) замість числового ID (`140`), кожен **Flex Profile** FlexConnect МУСИТЬ визначати це точне чутливе до регістру зіставлення `vlan-name VLAN-IOT -> vlan-id 140`, **і** порт trunk комутатора філії повинен пропускати VLAN `140` — інакше клієнти отримують `PASS` в ISE, але лишаються без IP або зависають у `IP_LEARN`!'
        }
      ],
      architectureDetails: [
        'Компроміс назва VLAN проти числового ID: повернення **назви VLAN** (`VLAN-CORP`) з ISE чисто працює на 50 філіях із *різними локальними числовими ID VLAN* (майданчик A зіставляє `VLAN-CORP` -> `110`; майданчик B -> `210`), але вимагає суворої дисципліни написання з урахуванням регістру у кожному Flex Profile.',
        'Передумова `aaa-override` у Policy Profile: якщо `aaa-override` НЕ ввімкнено всередині Policy Profile, Catalyst 9800 **мовчки ігнорує** всі повернені ISE перевизначення RADIUS `Tunnel-Private-Group-ID`, dACL та session-timeout!',
        'Передумова та попередження про ризик: зміна складу VLAN Group або видалення VLAN, задіяного на активних FlexConnect AP, різко обірве доступність DHCP/ARP для клієнтів, захешованих у видалений VLAN.',
        'Детермінований відкат: тримайте валідний резервний VLAN у Policy Profile (з обмежувальним ACL, якщо zero-trust вимагає карантин); знімайте `aaa-override` лише тоді, коли помилкові політики ISE направляють усіх у зламані VLAN, і перевіряйте відновлення DHCP.'
      ],
      cliTitles: [
        'Налаштування VLAN Group та ввімкнення AAA Override у Policy Profile (Simulated)',
        'Перевірка фактичного VLAN клієнта, джерела AAA Override і Flex Map (Simulated)'
      ],
      expected:
        'Simulated evidence: клієнт `aaaa.bbbb.0001` автентифікується через ISE з поверненням `Tunnel-Private-Group-ID=VLAN-IOT`; `show wireless client ... detail` підтверджує `AAA Override: Enabled`, `Assigned VLAN: 240 (VLAN-IOT)` замість типового `VG-CORP-HQ` у Policy Profile.',
      comparisonTable: {
        title: 'Порівняння статичного VLAN, VLAN Group і AAA Override',
        headers: ['Стратегія', 'Контроль broadcast клієнтів', 'Сегментація за ролями', 'Пастка / залежність FlexConnect'],
        rows: [
          ['**Один статичний VLAN**', 'Погано при >500–1 000 клієнтів', 'Потрібен 1 SSID на роль', 'Просто, але спалює ефірний час beacon на масштабі'],
          ['**VLAN Group**', 'Добре (хешування MAC по `/24`)', 'Одна роль на весь пул', 'Усі VLAN-учасники мусять бути на trunk/L3'],
          ['**AAA Override (VLAN ID)**', 'Залежить від цільового VLAN', 'Динамічно за групою AD/ISE', 'Усі філії мають стандартизувати однаковий VLAN ID'],
          ['**AAA Override (VLAN Name)**', 'Залежить від мапінгу майданчика', 'Динамічно + гнучко для сайтів', 'Чутливий до регістру `vlan-name` у Flex Profile']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Живі логи ISE показують `PASS (VLAN-IOT returned)`, але клієнт зависає в `IP_LEARN` з адресою APIPA `169.254.x.x`',
          causes: [
            'У Flex Profile філії відсутнє точне чутливе до регістру зіставлення `vlan-name VLAN-IOT` (наприклад, опечатка `vlan-iot`).',
            'На trunk-порті комутатора філії відсутній числовий VLAN `240` або на шлюзі SVI немає DHCP relay.'
          ],
          resolution: [
            'Виконайте `show wireless client mac-address <mac> detail`, щоб порівняти реально застосований VLAN із запитаним перевизначенням.',
            'Виправте регістр `vlan-name` у Flex Profile, перевірте дозволені VLAN на trunk і локальний DHCP helper на L3-шлюзі.'
          ]
        },
        {
          symptom: 'Кожен користувач потрапляє в типовий VLAN Policy Profile, хоча профіль авторизації ISE налаштовано на `VLAN 240`',
          causes: [
            'У Policy Profile не ввімкнено `aaa-override`.',
            'ISE не передав `Tunnel-Type=13 (VLAN)` або `Tunnel-Medium-Type=6 (IEEE-802)`.'
          ],
          resolution: [
            'Увімкніть `aaa-override` у Policy Profile (потрібно `shutdown` -> правка -> `no shutdown`) і перевірте наявність усіх 3 атрибутів IETF RADIUS у деталях Access-Accept ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які три стандартні атрибути RADIUS мусить надіслати Cisco ISE для динамічного призначення VLAN на Catalyst 9800?',
          a: 'B1-B2: Потрібен ID VLAN плюс два допоміжні атрибути, які вказують контролеру, що це LAN VLAN. Детально (Senior): `Tunnel-Type = 13` (VLAN), `Tunnel-Medium-Type = 6` (IEEE-802) і `Tunnel-Private-Group-ID = <VLAN ID або точна назва VLAN>`. Відсутність будь-якого з них спричиняє тихий відкат на VLAN Policy Profile.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому глобальні підприємства з 50 філіями часто повертають **назву VLAN** замість числового ID через AAA Override?',
          a: 'Історичні майданчики рідко мають однакову нумерацію. Повернення `VLAN-CORP` дає змогу майданчику A зіставити її з локальним VLAN `110` у Flex Profile, а майданчику B — із `210`, використовуючи єдиний глобальний профіль авторизації ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Як **VLAN Group** запобігає широкомовним штормам на SSID HQ для 2 000 користувачів без порушення роумінгу?',
          a: 'WLC детерміновано хешує MAC-адреси клієнтів у пулі менших L2 VLAN (наприклад, `101–104`), утримуючи кожен домен broadcast/ARP керованим і повертаючи той самий VLAN під час роумінгу користувача між кампусними AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому повернення `VLAN-IOT` від ISE працює в режимі HQ Local, але ламається в одній філії FlexConnect попри лог `PASS`?',
          a: 'HQ термінує VLAN централізовано на WLC/ядрі. Філії FlexConnect локально перекладають імена VLAN за допомогою **Flex Profile** (`vlan-name`). Відсутній запис, невідповідність регістру або відсутність VLAN на trunk-порті філії ламають локальний DHCP, поки ISE все одно пише `Access-Accept`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Динамічний вибір VLAN із чутливим до регістру Flex-мапінгом',
        objectives: ['Налаштувати `VG-CORP-HQ` + `aaa-override`', 'Діагностувати помилку регістру `vlan-iot` проти `VLAN-IOT`'],
        steps: [
          'Опишіть Policy Profile з `aaa-override` та резервним типовим VLAN.',
          'Складіть Flex Profile із мапінгом `VLAN-CORP -> 210` і `VLAN-IOT -> 240`.',
          'Перевірте точні 3 атрибути RADIUS, які мають зʼявитися у трасі ISE Access-Accept.'
        ]
      }
    },
    {
      title: 'Policy VLAN / VLAN Groups, AAA Override (`Tunnel-Private-Group-ID`) i pułapki Flex VLAN Map',
      designBrief:
        'Zaprojektuj dynamiczne przydzielanie VLAN według ról przez atrybuty RADIUS Cisco ISE (`Tunnel-Type`, `Tunnel-Medium-Type`, `Tunnel-Private-Group-ID`), skaluj podsieci przez VLAN Groups i unikaj pułapek niezgodności nazw VLAN w FlexConnect.',
      overview:
        'Aby nie rozgłaszać 10 osobnych SSID dla pracowników, podwykonawców, IoT i drukarek, nowoczesne projekty Catalyst 9800 łączą je w **1–2 SSID** dzięki **AAA Override**. Cisco ISE zwraca standardowe **atrybuty IETF RADIUS** (`Tunnel-Type=13`, `Tunnel-Medium-Type=6`, `Tunnel-Private-Group-ID=<VLAN ID lub Name>`), aby dynamicznie nadpisać domyślny VLAN profilu Policy — co wymaga zgodnych definicji VLAN zarówno na centralnych SVI WLC, jak i w Flex Profiles AP FlexConnect.',
      keyConcepts: [
        {
          term: 'Trzy obowiązkowe atrybuty RADIUS dla dynamicznego VLAN',
          detail: 'Każde dynamiczne przydzielenie VLAN z ISE/NPS/FreeRADIUS wymaga: `Tunnel-Type = 13 (VLAN)`, `Tunnel-Medium-Type = 6 (IEEE-802)` oraz `Tunnel-Private-Group-ID = <VLAN ID lub dokładna nazwa VLAN>`. Brak któregokolwiek z nich powoduje po cichu zignorowanie nadpisania i umieszczenie użytkownika w zapasowym VLAN z Policy Profile (lub odrzucenie przy restrykcyjnej polityce).'
        },
        {
          term: 'VLAN Groups (unikanie wielkich domen rozgłoszeniowych)',
          detail: 'Pojedyncze bezprzewodowe VLAN-y `/20` czy `/19` zalewają tysiące klientów ruchem ARP/mDNS/broadcast. **VLAN Group** deterministycznie haszuje adresy MAC klientów na kilka mniejszych VLAN-ów `/24` lub `/23` (np. `VLAN-CORP-101, 102, 103`), zachowując stałość podsieci podczas roamingu i ograniczając zasięg rozgłoszeń.'
        },
        {
          term: 'Pułapka mapowania nazwy VLAN w FlexConnect',
          detail: 'Gdy ISE zwraca **nazwę VLAN** (`VLAN-IOT`) zamiast numeru ID (`140`), każdy **Flex Profile** FlexConnect MUSI mieć dokładnie takie samo, wrażliwe na wielkość liter mapowanie `vlan-name VLAN-IOT -> vlan-id 140`, **oraz** trunk portu przełącznika oddziału musi przepuszczać VLAN `140` — inaczej klienci uzyskują `PASS` w ISE, lecz nie dostają IP lub wiszą w `IP_LEARN`!'
        }
      ],
      architectureDetails: [
        'Kompromis nazwa VLAN vs numeryczny ID: zwracanie **nazwy VLAN** (`VLAN-CORP`) z ISE działa spójnie w 50 oddziałach posiadających *różne lokalne numery VLAN* (lokalizacja A mapuje `VLAN-CORP` -> `110`; lokalizacja B -> `210`), ale wymaga ścisłej dyscypliny wielkości liter w każdym Flex Profile.',
        'Wymóg `aaa-override` w Policy Profile: bez włączonego `aaa-override` w Policy Profile Catalyst 9800 **po cichu ignoruje** wszystkie atrybuty RADIUS `Tunnel-Private-Group-ID`, dACL i session-timeout zwrócone przez ISE!',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana składu VLAN Group lub usunięcie VLAN-u używanego przez aktywne AP FlexConnect natychmiast zerwie DHCP/ARP klientom przypisanym do tego VLAN-u.',
        'Deterministyczny rollback: utrzymuj poprawny zapasowy VLAN w Policy Profile (z restrykcyjną ACL przy wymogu kwarantanny zero-trust); wyłączaj `aaa-override` tylko wtedy, gdy błędne polityki ISE kierują wszystkich do zepsutych VLAN-ów, i weryfikuj odzyskanie DHCP.'
      ],
      cliTitles: [
        'Konfiguracja VLAN Group i włączenie AAA Override w Policy Profile (Simulated)',
        'Weryfikacja efektywnego VLAN-u klienta, źródła AAA Override i Flex Map (Simulated)'
      ],
      expected:
        'Simulated evidence: klient `aaaa.bbbb.0001` uwierzytelnia się w ISE i otrzymuje `Tunnel-Private-Group-ID=VLAN-IOT`; `show wireless client ... detail` potwierdza `AAA Override: Enabled`, `Assigned VLAN: 240 (VLAN-IOT)` nadpisujące domyślne `VG-CORP-HQ` z Policy Profile.',
      comparisonTable: {
        title: 'Porównanie statycznego VLAN, VLAN Group i AAA Override',
        headers: ['Strategia', 'Kontrola rozgłoszeń klientów', 'Segmentacja według ról', 'Pułapka / zależność FlexConnect'],
        rows: [
          ['**Pojedynczy statyczny VLAN**', 'Słaba powyżej 500–1 000 klientów', 'Wymaga 1 SSID na rolę', 'Proste, ale pochłania czas antenowy beaconów w skali'],
          ['**VLAN Group**', 'Dobra (hash MAC po `/24`)', 'Jedna rola w całej puli', 'Wszystkie VLAN-y muszą istnieć na trunku/L3'],
          ['**AAA Override (VLAN ID)**', 'Zależy od docelowego VLAN', 'Dynamiczna per grupa AD/ISE', 'Wszystkie oddziały muszą mieć spójne numery VLAN'],
          ['**AAA Override (VLAN Name)**', 'Zależy od mapowania obiektu', 'Dynamiczna + elastyczna per oddział', 'Wrażliwa na wielkość liter `vlan-name` w Flex Profile']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Live Logs w ISE pokazują `PASS (VLAN-IOT returned)`, lecz klient utknął w `IP_LEARN` z adresem APIPA `169.254.x.x`',
          causes: [
            'W Flex Profile oddziału brakuje dokładnego, wrażliwego na wielkość liter mapowania `vlan-name VLAN-IOT` (np. literówka `vlan-iot`).',
            'Port trunk przełącznika oddziału nie przepuszcza numerycznego VLAN-u `240` albo brakuje DHCP relay na SVI.'
          ],
          resolution: [
            'Uruchom `show wireless client mac-address <mac> detail`, aby porównać faktycznie nadany VLAN z żądanym nadpisaniem.',
            'Popraw wielkość liter `vlan-name` w Flex Profile, sprawdź dozwolone VLAN-y na trunku oraz lokalny DHCP helper na bramie L3.'
          ]
        },
        {
          symptom: 'Wszyscy użytkownicy trafiają do domyślnego VLAN-u z Policy Profile, choć profil autoryzacji ISE ustawia `VLAN 240`',
          causes: [
            'Brak `aaa-override` w Policy Profile.',
            'ISE nie wysłał `Tunnel-Type=13 (VLAN)` lub `Tunnel-Medium-Type=6 (IEEE-802)`.'
          ],
          resolution: [
            'Włącz `aaa-override` w Policy Profile (`shutdown` -> edycja -> `no shutdown`) i sprawdź obecność wszystkich 3 atrybutów IETF RADIUS w szczegółach Access-Accept w ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Które trzy standardowe atrybuty RADIUS musi wysłać Cisco ISE dla dynamicznego przypisywania VLAN na Catalyst 9800?',
          a: 'B1-B2: Potrzebny jest numer VLAN oraz dwa pomocnicze atrybuty wskazujące kontrolerowi, że to VLAN sieci LAN. Szczegóły Senior: `Tunnel-Type = 13` (VLAN), `Tunnel-Medium-Type = 6` (IEEE-802) oraz `Tunnel-Private-Group-ID = <VLAN ID lub dokładna nazwa VLAN>`. Brak któregokolwiek powoduje cichy powrót do VLAN-u z Policy Profile.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego globalne firmy z 50 oddziałami często zwracają **nazwę VLAN** zamiast numerycznego ID w AAA Override?',
          a: 'Starsze oddziały rzadko mają jednolitą numerację. Zwrócenie `VLAN-CORP` pozwala oddziałowi A zmapować je w swoim Flex Profile na lokalny VLAN `110`, a oddziałowi B na `210` — przy użyciu jednego globalnego profilu autoryzacji ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak **VLAN Group** zapobiega burzom rozgłoszeniowym na SSID HQ dla 2 000 użytkowników bez zrywania roamingu?',
          a: 'WLC deterministycznie haszuje adresy MAC klientów do puli mniejszych VLAN-ów L2 (np. `101–104`), utrzymując każdą domenę broadcast/ARP w rozsądnych rozmiarach i zwracając ten sam zhashowany VLAN podczas roamingu między AP w kampusie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zwracanie `VLAN-IOT` z ISE działa w trybie HQ Local, a zawodzi w jednym oddziale FlexConnect mimo logu `PASS`?',
          a: 'HQ zakańcza VLAN-y centralnie na WLC/rdzeniu. Oddziały FlexConnect lokalnie tłumaczą nazwy VLAN przez **Flex Profile** (`vlan-name`). Brak wpisu, różnica wielkości liter lub brak VLAN-u na trunku oddziałowego przełącznika psuje lokalne DHCP, podczas gdy ISE nadal zapisuje `Access-Accept`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dynamiczne kierowanie VLAN z wrażliwym na wielkość liter mapowaniem Flex',
        objectives: ['Skonfiguruj `VG-CORP-HQ` + `aaa-override`', 'Zdiagnozuj błędną wielkość liter `vlan-iot` vs `VLAN-IOT`'],
        steps: [
          'Napisz Policy Profile z `aaa-override` oraz domyślnym zapasowym VLAN-em.',
          'Przygotuj Flex Profile mapujący `VLAN-CORP -> 210` i `VLAN-IOT -> 240`.',
          'Zweryfikuj dokładne 3 atrybuty RADIUS oczekiwane w śladzie ISE Access-Accept.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. c9800-ops-ise-radius-client-fsm
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-ise-radius-client-fsm',
    {
      title: 'Автентифікація/облік RADIUS і RadSec, скінченний автомат клієнта (`authenticating -> ip_learn -> run`) та CoA',
      designBrief:
        'Налаштувати відмовостійку автентифікацію, облік RADIUS/RadSec та RFC 5176 CoA (UDP 1700/3799) з Cisco ISE, опанувавши точні переходи Client State Machine (FSM) на Catalyst 9800 для швидкої діагностики підключень.',
      overview:
        'Кожен бездротовий клієнт на Catalyst 9800 проходить суворий **скінченний автомат станів клієнта (FSM)**: `Idle -> Assoc/Auth -> Authenticating -> L2 Auth Complete -> IP_LEARN -> WebAuth (якщо CWA) -> RUN`. Знання того, **на якому саме етапі FSM** клієнт застрягає, миттєво відрізняє **збій сертифіката 802.1X/ISE** (`Authenticating`) від **проблеми DHCP/VLAN/trunk** (`IP_LEARN`) чи **таймауту CoA/профілювання** (`WebAuth`). Захищені корпоративні канали переводять відкритий UDP 1812/1813 на **RadSec (TLS через TCP 2083)**.',
      keyConcepts: [
        {
          term: 'Етапи скінченного автомата клієнта (FSM)',
          detail: '`Idle` -> `Associating` -> `Authenticating` (EAP/MAB/PSK/4-way handshake) -> `IP_LEARN` (DHCP/ARP/IPv6 ND snooping) -> `WebAuth Pending` (опціональний редирект CWA) -> `RUN` (повне пересилання). `show wireless client summary` одразу показує, у якому кошику застрягли клієнти.'
        },
        {
          term: 'RADIUS проти RadSec (TLS TCP 2083)',
          detail: 'Класичний RADIUS працює по UDP `1812` (Auth) / `1813` (Acct) зі старою обфускацією спільним секретом MD5 (вразливий через WAN/Інтернет). **RadSec** загортає RADIUS у взаємний TLS по **TCP 2083** — вища конфіденційність, надійність TCP і автентифікація PKI (потрібен довірений сертифікат ISE/CA на C9800).'
        },
        {
          term: 'Динамічна авторизація (CoA — RFC 5176)',
          detail: 'Дає змогу Cisco ISE надсилати `CoA-Request` (Reauthenticate / Port Bounce / Terminate) назад до C9800 на **UDP 1700** (стандарт Cisco у багатьох конфігах) або **UDP 3799** (стандарт RFC). Необхідна для підвищення прав після входу **CWA**, зміни статусу posture compliance і карантину кінцевих точок (ANC).'
        }
      ],
      architectureDetails: [
        'Облік і видимість сесій ISE: завжди вмикайте **RADIUS Accounting** (проміжні оновлення зазвичай кожні 15–60 хв — баланс точності сесій і навантаження PSN) та `radius-server attribute 6 on-for-login-auth` / `attribute 31 mac format` / `attribute 32 nas-identifier`, щоб ISE стабільно отримував `Calling-Station-Id`, `Framed-IP-Address` і локацію AP.',
        'Передумова NAC / CoA: щоб ISE міг перемкнути клієнта з **гостьового CWA / карантину Posture** на **повний доступ**, Policy Profile МУСИТЬ мати увімкнені `aaa-override` і **NAC (`nac`)** (`network access control`), аби `aaa server radius dynamic-author` приймав повідомлення CoA для активної сесії клієнта.',
        'Передумова та попередження про ризик: переведення активної групи серверів ISE з UDP RADIUS на RadSec TLS без одночасної підготовки trustpoint сертифікатів і правил фаєрволу **TCP 2083** заблокує всі логіни 802.1X/MAB на всіх WLAN із цим списком методів AAA.',
        'Детермінований відкат: налаштуйте RadSec як паралельну вторинну групу AAA-серверів, протестуйте на пілотному Policy Profile + WLAN і збережіть робочу групу UDP 1812/1813, щоб відкат зводився до однієї заміни списку методів.'
      ],
      cliTitles: [
        'Налаштування групи серверів RADIUS ISE, CoA та списків методів AAA (Simulated)',
        'Перевірка стану FSM клієнта, лічильників RADIUS і відмов CoA (Simulated)'
      ],
      expected:
        'Simulated evidence: `show aaa servers` показує `ISE-PSN-1` та `ISE-PSN-2` у стані `ALIVE`; `show wireless client summary` відображає рух автентифікованих користувачів `Authenticating -> IP_LEARN -> Run`; події `CoA` мають `0` відкидань `NAK/Invalid-Secret`.',
      comparisonTable: {
        title: 'Діагностична матриця точок зупинки FSM клієнта',
        headers: ['Стан зупинки FSM', 'Проблемний рівень', 'Перша перевірка', 'Головні першопричини'],
        rows: [
          ['**Associating / Idle**', 'L1/L2 RF або 802.11', 'Sniffer / `ra-trace`', 'Невідповідність швидкостей, PMF/WPA3, низький SNR'],
          ['**Authenticating**', 'EAP / 802.1X / 4-way', 'ISE Live Logs + `show aaa servers`', 'Невірний сертифікат/ключ, таймаут RADIUS, інший секрет'],
          ['**IP_LEARN**', 'DHCP / VLAN / Trunk', 'Trunk комутатора + DHCP relay/scope', 'Відсутній Flex VLAN, повний пул DHCP, блок UDP 67/68'],
          ['**WebAuth Pending**', 'Портал CWA / CoA', 'Redirect ACL + лог ISE CoA', 'Блок DNS/HTTPS, немає `nac`/інший ключ CoA'],
          ['**RUN** (немає трафіку)', 'L3 Data / ACL / FW', 'Data ACL + `show wireless client`', 'Блокувальний dACL/Flex ACL, асиметрична маршрутизація']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти завершують вхід Guest CWA у браузері, але залишаються на порталі без доступу в Інтернет',
          causes: [
            'У `dynamic-author` на C9800 відсутній IP ISE PSN або не збігається спільний секрет, що спричиняє `NAK`/таймаут CoA.',
            'У Policy Profile не ввімкнено `nac` або `aaa-override`.'
          ],
          resolution: [
            'Перевірте лічильники CoA у `show aaa servers` і звірте `client <psn-ip> server-key` на C9800 із записом Network Device в ISE.',
            'Підтвердьте `nac` у Policy Profile та перевірте правила фаєрволу для UDP 1700/3799.'
          ]
        },
        {
          symptom: 'Усі логіни 802.1X падають за таймаутом одразу після міграції RADIUS на **RadSec (TCP 2083)**',
          causes: [
            'Міжмережевий екран пропускає UDP 1812/1813, але блокує TCP 2083.',
            'Протермінований або недовірений сертифікат CA RadSec ISE у trustpoint C9800.'
          ],
          resolution: [
            'Підтвердьте двосторонній доступ до TCP 2083 і перевірте `show crypto pki certificates` та помилки рукостискання TLS; поверніться на групу UDP 1812/1813, доки ланцюг довіри PKI не пройде перевірку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо 50 бездротових клієнтів застрягли в стані **`IP_LEARN`** у `show wireless client summary`, чи проблема в автентифікації 802.1X на Cisco ISE?',
          a: 'B1-B2: Ні — вони вже пройшли вхід і чекають на IP-адресу. Детально (Senior): `IP_LEARN` настає *після* успішної L2-автентифікації (`Authenticating`). Контролер чекає на перехоплення валідного пакета DHCP ACK/ARP. Перевірте trunk VLAN, мапінг `vlan-name` FlexConnect, `ip helper-address`, вичерпання пулу DHCP і rogue DHCP snooping, перш ніж чіпати ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку перевагу протоколу дає **RadSec** порівняно з традиційним RADIUS UDP 1812/1813 через недовірені канали WAN?',
          a: 'RadSec інкапсулює RADIUS у **взаємний TLS по TCP 2083**, усуваючи слабкість застарілого спільного секрету MD5, шифруючи всі облікові дані/атрибути при передачі та запобігаючи тихій втраті пакетів UDP у перевантажених WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому **ISE CoA** ламає портали Guest CWA навіть тоді, коли первинний вхід RADIUS проходить успішно?',
          a: 'Первинна автентифікація йде C9800->ISE (UDP 1812). CoA змінює напрямок: **ISE->C9800 (UDP 1700 або 3799)**. Якщо фаєрвол блокує вхідний CoA, `dynamic-author` не містить IP вторинного PSN або не збігається порт/секрет CoA, ISE не може наказати WLC зняти редирект і відкрити повний доступ.',
          difficulty: 'Senior'
        },
        {
          q: 'Від чого захищає `deadtime 15` усередині мульти-PSN групи `aaa group server radius`?',
          a: 'Коли `ISE-PSN-1` перестає відповідати, C9800 позначає його недоступним на 15 хвилин і миттєво скеровує наступні автентифікації клієнтів на `ISE-PSN-2`, замість марнувати секунди на таймаут кожного входу на непрацюючому вузлі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тріаж FSM клієнта та перевірка CoA',
        objectives: ['Зіставити 4 синтетичні тікети з точними станами FSM C9800', 'Перевірити конфіг dynamic-author CoA'],
        steps: [
          'Класифікуйте тікет A (невірний пароль EAP), тікет B (повний пул DHCP), тікет C (відсутній `vlan-name` Flex map) і тікет D (блок UDP 1700) у точні стани FSM.',
          'Складіть блок `ISE-GRP` із двома PSN, параметром `deadtime` і секцією `dynamic-author`.',
          'Задокументуйте процедуру відкату для тестування RadSec TLS на пілотному WLAN.'
        ]
      }
    },
    {
      title: 'Uwierzytelnianie/accounting RADIUS i RadSec, automat stanów klienta (`authenticating -> ip_learn -> run`) oraz CoA',
      designBrief:
        'Skonfiguruj odporne uwierzytelnianie, accounting RADIUS/RadSec i RFC 5176 CoA (UDP 1700/3799) z Cisco ISE, opanowując dokładne przejścia Client State Machine (FSM) na Catalyst 9800 do szybkiej diagnostyki.',
      overview:
        'Każdy klient bezprzewodowy dołączający do Catalyst 9800 przechodzi ścisły **automat stanów klienta (FSM)**: `Idle -> Assoc/Auth -> Authenticating -> L2 Auth Complete -> IP_LEARN -> WebAuth (gdy CWA) -> RUN`. Wiedza, **w którym dokładnie stanie FSM** utknął klient, natychmiast odróżnia **awarię certyfikatu 802.1X/ISE** (`Authenticating`) od **błędu DHCP/VLAN/trunku** (`IP_LEARN`) czy **timeoutu CoA/profilowania** (`WebAuth`). Bezpieczne łącza podnoszą jawny UDP 1812/1813 do **RadSec (TLS po TCP 2083)**.',
      keyConcepts: [
        {
          term: 'Etapy automatu stanów klienta (FSM)',
          detail: '`Idle` -> `Associating` -> `Authenticating` (EAP/MAB/PSK/4-way handshake) -> `IP_LEARN` (snooping DHCP/ARP/IPv6 ND) -> `WebAuth Pending` (opcjonalne przekierowanie CWA) -> `RUN` (pełne przekazywanie). `show wireless client summary` od razu pokazuje, gdzie utknęli klienci.'
        },
        {
          term: 'RADIUS vs RadSec (TLS TCP 2083)',
          detail: 'Klasyczny RADIUS używa UDP `1812` (Auth) / `1813` (Acct) ze starszym maskowaniem MD5 współdzielonym sekretem (kruchy przez WAN/Internet). **RadSec** owija RADIUS w obustronny TLS na **TCP 2083** — silniejsza poufność, niezawodność TCP i uwierzytelnianie PKI (wymaga zaufanego certyfikatu ISE/CA na C9800).'
        },
        {
          term: 'Dynamiczna autoryzacja (CoA — RFC 5176)',
          detail: 'Pozwala Cisco ISE wysłać `CoA-Request` (Reauthenticate / Port Bounce / Terminate) z powrotem do C9800 na **UDP 1700** (częsty domyślny port Cisco) lub **UDP 3799** (standard RFC). Niezbędna do podniesienia uprawnień po **CWA**, zmian zgodności posture i kwarantanny końcówek (ANC).'
        }
      ],
      architectureDetails: [
        'Accounting i widoczność sesji ISE: zawsze włączaj **RADIUS Accounting** (aktualizacje interim zwykle co 15–60 min — kompromis między dokładnością sesji a obciążeniem PSN) oraz `radius-server attribute 6 on-for-login-auth` / `attribute 31 mac format` / `attribute 32 nas-identifier`, aby ISE konsekwentnie otrzymywał `Calling-Station-Id`, `Framed-IP-Address` i lokalizację AP.',
        'Wymóg NAC / CoA: aby ISE mógł przełączyć klienta z **CWA Guest / kwarantanny Posture** na **pełny dostęp**, Policy Profile MUSI włączyć `aaa-override` oraz **NAC (`nac`)** (`network access control`), żeby `aaa server radius dynamic-author` przyjął CoA pasujący do aktywnej sesji.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie produkcyjnej grupy serwerów ISE z UDP RADIUS na RadSec TLS bez równoczesnego wdrożenia trustpointów certyfikatów i reguł zapory **TCP 2083** zablokuje wszystkie logowania 802.1X/MAB na WLAN-ach używających tej listy AAA.',
        'Deterministyczny rollback: skonfiguruj RadSec jako równoległą zapasową grupę serwerów AAA, przetestuj na pilotażowym Policy Profile + WLAN i zachowaj działającą grupę UDP 1812/1813, aby wycofanie sprowadzało się do podmiany listy metod.'
      ],
      cliTitles: [
        'Konfiguracja grupy serwerów RADIUS ISE, CoA i list metod AAA (Simulated)',
        'Inspekcja stanu FSM klienta, liczników RADIUS i odrzuceń CoA (Simulated)'
      ],
      expected:
        'Simulated evidence: `show aaa servers` pokazuje `ISE-PSN-1` i `ISE-PSN-2` w stanie `ALIVE`; `show wireless client summary` prezentuje użytkowników przechodzących `Authenticating -> IP_LEARN -> Run`; zdarzenia `CoA` mają `0` odrzuceń `NAK/Invalid-Secret`.',
      comparisonTable: {
        title: 'Macierz diagnostyczna punktów zatrzymania FSM klienta',
        headers: ['Stan utknięcia FSM', 'Zawodząca warstwa', 'Pierwsze sprawdzenie', 'Główne przyczyny źródłowe'],
        rows: [
          ['**Associating / Idle**', 'L1/L2 RF lub 802.11', 'Sniffer / `ra-trace`', 'Niezgodność stawek, PMF/WPA3, niski SNR'],
          ['**Authenticating**', 'EAP / 802.1X / 4-way', 'ISE Live Logs + `show aaa servers`', 'Zły certyfikat/klucz, timeout RADIUS, różny sekret'],
          ['**IP_LEARN**', 'DHCP / VLAN / Trunk', 'Trunk przełącznika + DHCP relay/scope', 'Brak Flex VLAN, pełna pula DHCP, blokada UDP 67/68'],
          ['**WebAuth Pending**', 'Portal CWA / CoA', 'Redirect ACL + log CoA w ISE', 'Blokada DNS/HTTPS, brak `nac`/błędny klucz CoA'],
          ['**RUN** (brak ruchu)', 'L3 Data / ACL / FW', 'Data ACL + `show wireless client`', 'Blokujący dACL/Flex ACL, asymetryczny routing']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci kończą logowanie Guest CWA w przeglądarce, lecz pozostają na portalu bez dostępu do Internetu',
          causes: [
            'W `dynamic-author` na C9800 brakuje IP ISE PSN lub różni się współdzielony klucz, co wywołuje `NAK`/timeout CoA.',
            'Policy Profile nie ma włączonego `nac` lub `aaa-override`.'
          ],
          resolution: [
            'Sprawdź liczniki CoA w `show aaa servers` i dopasuj `client <psn-ip> server-key` na C9800 do wpisu Network Device w ISE.',
            'Zweryfikuj włączenie `nac` w Policy Profile oraz reguły zapory dla UDP 1700/3799.'
          ]
        },
        {
          symptom: 'Wszystkie logowania 802.1X przekraczają czas zaraz po migracji RADIUS na **RadSec (TCP 2083)**',
          causes: [
            'Zapora przepuszcza UDP 1812/1813, ale blokuje TCP 2083.',
            'Wygasły lub niezaufany certyfikat CA RadSec ISE w trustpoincie C9800.'
          ],
          resolution: [
            'Potwierdź dwukierunkowy TCP 2083 oraz sprawdź `show crypto pki certificates` i alerty uzgodnienia TLS; wróć do grupy UDP 1812/1813 do czasu naprawy łańcucha zaufania PKI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli 50 klientów bezprzewodowych wisi w stanie **`IP_LEARN`** w `show wireless client summary`, czy problem leży po stronie uwierzytelniania 802.1X w Cisco ISE?',
          a: 'B1-B2: Nie — oni już się zalogowali i czekają na adres IP. Szczegóły Senior: `IP_LEARN` następuje *po* pomyślnym uwierzytelnieniu L2 (`Authenticating`). Kontroler czeka na podsłuchanie poprawnego pakietu DHCP ACK/ARP. Zanim ruszysz ISE, sprawdź trunki VLAN, mapowanie `vlan-name` FlexConnect, `ip helper-address`, wyczerpanie puli DHCP i rogue DHCP snooping.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką przewagę daje **RadSec** nad tradycyjnym RADIUS UDP 1812/1813 na niezaufanych łączach WAN?',
          a: 'RadSec enkapsuluje RADIUS w **obustronnym TLS po TCP 2083**, eliminując słabości starszego sekretu MD5, szyfrując wszystkie poświadczenia/atrybuty w locie i zapobiegając cichej utracie pakietów UDP na przeciążonych łączach WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego **ISE CoA** psuje portale Guest CWA nawet wtedy, gdy początkowe logowanie RADIUS kończy się sukcesem?',
          a: 'Początkowe uwierzytelnianie biegnie C9800->ISE (UDP 1812). CoA odwraca kierunek: **ISE->C9800 (UDP 1700 lub 3799)**. Gdy zapora blokuje przychodzący CoA, `dynamic-author` pomija zapasowy PSN lub port/klucz CoA nie pasuje, ISE nie może nakazać WLC zdjęcia przekierowania i nadania pełnego dostępu.',
          difficulty: 'Senior'
        },
        {
          q: 'Przed czym chroni `deadtime 15` w wielowęzłowej grupie `aaa group server radius`?',
          a: 'Gdy `ISE-PSN-1` przestaje odpowiadać, C9800 oznacza go jako martwy na 15 minut i natychmiast kieruje kolejne logowania do `ISE-PSN-2`, zamiast tracić sekundy na timeout przy każdym kliencie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Triaż FSM klienta i weryfikacja CoA',
        objectives: ['Przypisz 4 syntetyczne zgłoszenia bezpośrednio do stanów FSM C9800', 'Zweryfikuj konfigurację dynamic-author CoA'],
        steps: [
          'Sklasyfikuj zgłoszenie A (błędne hasło EAP), zgłoszenie B (pełna pula DHCP), zgłoszenie C (brak `vlan-name` Flex map) i zgłoszenie D (zablokowany UDP 1700) do dokładnych stanów FSM.',
          'Przygotuj grupę `ISE-GRP` z dwoma PSN, parametrem `deadtime` i sekcją `dynamic-author`.',
          'Udokumentuj procedurę rollbacku przy testowaniu RadSec TLS na pilotażowym WLAN.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. c9800-ops-exclusion-timeouts-dhcp
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-exclusion-timeouts-dhcp',
    {
      title: 'Причини виключення клієнтів (Client Exclusion), таймери Session/Idle/PMK та DHCP Required проти бриджингу',
      designBrief:
        'Діагностувати тихе тимчасове блокування клієнтів (список виключень), налаштовувати таймери Session/Idle/PMK/User-Idle для роумінгу проти статичних OT-пристроїв та зважити захист `dhcp-required` проти бриджингу зі статичним IP.',
      overview:
        'Поширений операційний тікет звучить так: *«мій ноутбук працював 10 хвилин тому, а зараз не може підключитися 1–3 хвилини, і в ISE нуль помилок!»* Зазвичай клієнт спрацював **Client Exclusion** (повторні збої 802.1X, PSK, WebAuth або крадіжки IP) або влучив у невдалий таймер **Session/Idle/PMK**. Не менш важливо: увімкнення **`dhcp-required`** блокує клієнтів зі статичним/підробленим IP — захищаючи офіси, але ламаючи складські принтери чи PLC зі статичним IP у разі помилкового застосування.',
      keyConcepts: [
        {
          term: 'Тригери та таймер Client Exclusion',
          detail: 'Типово C9800 тимчасово блокує проблемний MAC (часто **60 секунд**; налаштовується) після послідовних збоїв: **збій 802.1X Auth** (наприклад, 3x невірний пароль), **невірний ключ PSK/WPA**, **збій WebAuth**, **крадіжка/дублікат IP**, **збій DHCP** або **надмірна кількість спроб автентифікації**. Виключені клієнти мовчки ігноруються без звернення до ISE до завершення таймера або ручного очищення адміністратором.'
        },
        {
          term: 'Session Timeout проти Idle Timeout проти PMK Cache',
          detail: '**Session Timeout** примушує періодичну повторну автентифікацію (наприклад, 28 800с / 8 год Corp, 86 400с / 24 год IoT — уникайте агресивних 1 800с для голосу/сканерів!). **User Idle Timeout** очищає неактивних сплячих клієнтів (типово 300с). **PMK Cache** забезпечує швидкий роумінг 802.1X без повного обміну EAP до завершення PMK/сесії.'
        },
        {
          term: '`dhcp-required` проти бриджингу зі статичним IP',
          detail: 'З увімкненим **`dhcp-required`** у Policy Profile клієнт **мусить** отримати IP через DHCP (відстежений WLC), щоб покинути `IP_LEARN` і потрапити в `RUN` — блокуючи підміну IP та старі оренди з чужої підмережі. Із **вимкненим** параметром пристрої зі статичним IP (принтери, камери, AGV) потрапляють у `RUN` через ARP ціною слабшого захисту від спуфінгу.'
        }
      ],
      architectureDetails: [
        'Пастка сну пасивних/IoT-пристроїв: статичні IoT-сенсори, що надсилають UDP-телеметрію раз на 10 хвилин, мовчки відпадають при `idle-timeout 300s` (5 хв); налаштовуйте `idle-timeout` (або `session-timeout`) у виділеному **Policy Profile** для IoT, а не послаблюйте безпеку офісу глобально.',
        'Ризик хибних спрацювань IP Theft: ноутбуки з двома інтерфейсами, помилково налаштовані NAT-роутери або телефони з агресивним роумінгом, що оновлюють старі ARP-записи, можуть спровокувати виключення **`IP Theft`**; перевірте `show wireless exclusionlist` перед тим, як сліпо вимикати захист глобально.',
        'Передумова та попередження про ризик: увімкнення `dhcp-required` на чинному промисловому/принтерному WLAN миттєво відключить кожен пристрій зі статичною IP-адресою.',
        'Детермінований відкат: перемкніть `no dhcp-required` (або поверніть таймер `exclusionlist` у Policy Profile) через `shutdown` -> правка -> `no shutdown` і очистіть проблемні MAC командами `clear wireless client mac-address <mac>` або очищення списку виключень.'
      ],
      cliTitles: [
        'Налаштування виключень, таймерів і DHCP Required для окремих Policy Profile (Simulated)',
        'Аудит виключених клієнтів і точкове очищення заблокованих MAC (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless exclusionlist` показує `aaaa.bbbb.0003` у виключенні через `802.1X Authentication Failure` (`Remaining: 42s`); `PP-IOT-STATIC` пропускає принтер зі статичним IP за ARP до `RUN`, тоді як `PP-CORP-STRICT` вимагає оренду DHCP через snooping.',
      comparisonTable: {
        title: 'Вибір таймерів і політики DHCP: офіс проти промисловості/IoT',
        headers: ['Параметр', 'Корпоративний офіс (`PP-CORP`)', 'Статичний IoT / принтери (`PP-IOT`)', 'Побічний ефект помилки'],
        rows: [
          ['**`dhcp-required`**', 'Увімкнено (захист від спуфінгу)', 'Вимкнено (якщо є статичні IP)', 'Увімкнений ламає статичні OT/принтери'],
          ['**`session-timeout`**', '8–12 год (`28800–43200s`)', '24 год (`86400s`)', 'Закороткий зриває активні голосові дзвінки/сканери'],
          ['**`idle-timeout`**', '300с (5 хв)', '900–1800с (під цикл сну)', 'Закороткий відкидає сплячі сенсори телеметрії'],
          ['**`exclusion-timeout`**', '60с (180с при ризику брутфорсу)', '60с', 'Вимкнений відкриває DoS / шторм підбору паролів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач тричі ввів невірний пароль AD, одразу виправив його, але не може підключитися 60 секунд, а логи ISE порожні',
          causes: ['C9800 помістив MAC клієнта до **Client Exclusion** (`802.1X Auth Failure`), мовчки відкидаючи повторні спроби до завершення таймера.'],
          resolution: ['Виконайте `show wireless exclusionlist`, перевірте MAC клієнта та причину, за потреби виконайте `clear wireless exclusionlist mac-address <mac>` і попросіть перепідключитися.']
        },
        {
          symptom: 'Складський принтер Zebra підключається до SSID WPA2-PSK, але ніколи не пінгується навіть із коректними статичним IP і шлюзом',
          causes: ['У Policy Profile увімкнено `dhcp-required`, що блокує пристрої без DHCP на виході зі стану `IP_LEARN`.'],
          resolution: ['Призначте виділений `PP-IOT-STATIC` Policy Profile із `no dhcp-required` (де можливо, краще використовувати резервації DHCP для чистоти IPAM).']
        }
      ],
      interviewQA: [
        {
          q: 'Чому живі логи Cisco ISE мовчать, коли користувач знову пробує підключитися одразу після 3 невірних паролів?',
          a: 'B1-B2: Контролер тимчасово блокує пристрій на хвилину, щоб він не спамив сервер входу. Детально (Senior): **Client Exclusion** на Catalyst 9800 відловлює повторні збої `802.1X`/PSK/WebAuth/IP-theft і локально блокує MAC (зазвичай на 60с), відкидаючи probe/EAP-кадри ще до пересилання в ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку перевагу безпеки дає `dhcp-required`, і коли його ОБОВʼЯЗКОВО потрібно вимкнути?',
          a: 'Він змушує клієнтів отримати IP через відстежений DHCP перед входом у `RUN`, запобігаючи підміні статичного IP та витокам застарілих підмереж при зміні VLAN. Вимикайте його (або переводьте пристрої на резервації DHCP) лише на виділених IoT/принтерних профілях, де неможливо прибрати статичні IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `session-timeout 1800` (30 хвилин) зазвичай погана ідея для складських гарнітур чи сканерів штрихкодів?',
          a: 'Кожні 30 хвилин це запускає примусову повторну автентифікацію сотень активних пристроїв із ризиком коротких втрат пакетів під час збору замовлень/дзвінків і зайвим навантаженням EAP/CPU на ISE/WLC. Довші таймери (8–24 год) у парі з CoA/ANC коректно забезпечують відкликання без регулярного шторму.',
          difficulty: 'Principal'
        },
        {
          q: 'Що викликає виключення клієнта **`IP Theft`** на Catalyst 9800?',
          a: 'Два пристрої повідомляють/відповідають ARP за одну й ту саму IPv4-адресу (наприклад, несанкціонований статичний IP конфліктує з орендою DHCP, застарілий ARP клієнта між VLAN або підроблений шлюз/міст VM), поки активний захист від крадіжки IP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тріаж списку виключень і дизайн таймерів політик',
        objectives: ['Розрізнити виключення від збою ISE', 'Спроєктувати таймери Policy Profile для Corp проти IoT'],
        steps: [
          'Проаналізуйте симульований вивід `show wireless exclusionlist` із причинами `802.1X` проти `IP Theft`.',
          'Складіть `PP-CORP-STRICT` та `PP-IOT-STATIC`, порівнявши `dhcp-required`, `idle-timeout` і `session-timeout`.',
          'Задокументуйте, чому резервації DHCP кращі за вимкнення `dhcp-required` на спільних корпоративних SSID.'
        ]
      }
    },
    {
      title: 'Przyczyny wykluczania klientów (Client Exclusion), timery Session/Idle/PMK oraz DHCP Required vs mostkowanie',
      designBrief:
        'Diagnozuj ciche blokowanie klientów (lista wykluczeń), dobieraj timery Session/Idle/PMK/User-Idle dla roamingu vs statycznych urządzeń OT oraz oceń ochronę `dhcp-required` względem mostkowania statycznych IP.',
      overview:
        'Częste zgłoszenie operacyjne brzmi: *„laptop działał 10 minut temu, a teraz przez 1–3 minuty nie może się połączyć i w ISE nie ma żadnych błędów!”* Zwykle klient wywołał **Client Exclusion** (powtarzające się błędy 802.1X, PSK, WebAuth lub kradzieży IP) albo trafił na źle dobrany timer **Session/Idle/PMK**. Równie ważne jest **`dhcp-required`**, które blokuje statyczne/podrobione IP — chroniąc biura, lecz psując magazynowe drukarki czy PLC ze statycznym IP.',
      keyConcepts: [
        {
          term: 'Wyzwalacze i timer Client Exclusion',
          detail: 'Domyślnie C9800 tymczasowo blokuje MAC (często **60 sekund**; konfigurowalne) po serii niepowodzeń: **błąd 802.1X Auth** (np. 3x błędne hasło), **błędny klucz PSK/WPA**, **błąd WebAuth**, **kradzież/duplikat IP**, **błąd DHCP** lub **zbyt wiele prób auth**. Wykluczeni klienci są po cichu ignorowani bez wysyłania do ISE aż do wygaśnięcia timera lub ręcznego usunięcia.'
        },
        {
          term: 'Session Timeout vs Idle Timeout vs PMK Cache',
          detail: '**Session Timeout** wymusza okresowe ponowne uwierzytelnianie (np. 28 800s / 8h Corp, 86 400s / 24h IoT — unikaj agresywnego 1 800s na głosie/skanerach!). **User Idle Timeout** usuwa nieaktywnych uśpionych klientów (domyślnie 300s). **PMK Cache** przyspiesza roaming 802.1X bez pełnego EAP do wygaśnięcia PMK/sesji.'
        },
        {
          term: '`dhcp-required` vs mostkowanie statycznych IP',
          detail: 'Gdy **`dhcp-required`** jest włączone w Policy Profile, klient **musi** dostać IP przez DHCP (podsłuchany przez WLC), by opuścić `IP_LEARN` i przejść do `RUN` — blokując spoofing IP i stare dzierżawy z obcej podsieci. Po **wyłączeniu** urządzenia ze statycznym IP (drukarki, kamery, AGV) przechodzą do `RUN` przez ARP kosztem słabszej ochrony przed spoofingiem.'
        }
      ],
      architectureDetails: [
        'Pułapka uśpienia urządzeń pasywnych/IoT: statyczne czujniki IoT wysyłające telemetrię UDP raz na 10 minut są po cichu rozłączane przy `idle-timeout 300s` (5 min); ustaw `idle-timeout` (lub `session-timeout`) w dedykowanym **Policy Profile** dla IoT zamiast globalnie osłabiać biuro.',
        'Ryzyko fałszywych alarmów IP Theft: laptopy dual-homed, źle skonfigurowane routery NAT lub agresywnie roamingujące telefony odnawiające stare wpisy ARP mogą wyzwalać wykluczenie **`IP Theft`**; sprawdź `show wireless exclusionlist` przed wyłączeniem ochrony globalnie.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie `dhcp-required` na aktywnym przemysłowym/drukarkowym WLAN natychmiast odetnie każde urządzenie ze statycznym adresem IP.',
        'Deterministyczny rollback: przełącz `no dhcp-required` (lub cofnij timer `exclusionlist` w Policy Profile) poprzez `shutdown` -> edycja -> `no shutdown` i usuń zablokowane MAC poleceniem `clear wireless client mac-address <mac>` albo czyszczeniem listy wykluczeń.'
      ],
      cliTitles: [
        'Strojenie wykluczeń, timerów i DHCP Required per Policy Profile (Simulated)',
        'Audyt wykluczonych klientów i punktowe usuwanie zablokowanych MAC (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless exclusionlist` wskazuje `aaaa.bbbb.0003` jako wykluczony za `802.1X Authentication Failure` (`Remaining: 42s`); `PP-IOT-STATIC` przepuszcza drukarkę ze statycznym IP przez ARP do `RUN`, podczas gdy `PP-CORP-STRICT` wymusza podsłuchane dzierżawy DHCP.',
      comparisonTable: {
        title: 'Dobór timerów i polityki DHCP: biuro vs przemysł/IoT',
        headers: ['Ustawienie', 'Biuro korporacyjne (`PP-CORP`)', 'Statyczne IoT / drukarki (`PP-IOT`)', 'Skutek błędnej konfiguracji'],
        rows: [
          ['**`dhcp-required`**', 'Włączone (ochrona przed spoofingiem)', 'Wyłączone (jeśli są statyczne IP)', 'Włączone blokuje statyczne OT/drukarki'],
          ['**`session-timeout`**', '8–12 godz. (`28800–43200s`)', '24 godz. (`86400s`)', 'Zbyt krótki zrywa rozmowy głosowe/skanery'],
          ['**`idle-timeout`**', '300s (5 min)', '900–1800s (pod cykl snu)', 'Zbyt krótki rozłącza uśpione czujniki telemetrii'],
          ['**`exclusion-timeout`**', '60s (180s przy ryzyku brute-force)', '60s', 'Wyłączone otwiera DoS / burzę prób zgadywania haseł']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik 3 razy wpisał błędne hasło AD, poprawił je od razu, ale przez 60 sekund nie może się połączyć i w ISE nie ma nowych logów',
          causes: ['C9800 umieścił MAC klienta w **Client Exclusion** (`802.1X Auth Failure`), po cichu odrzucając kolejne próby aż do wygaśnięcia timera.'],
          resolution: ['Wykonaj `show wireless exclusionlist`, sprawdź MAC i powód, opcjonalnie wykonaj `clear wireless exclusionlist mac-address <mac>` i ponów połączenie.']
        },
        {
          symptom: 'Magazynowa drukarka Zebra łączy się do SSID WPA2-PSK, lecz nie odpowiada na ping mimo poprawnego statycznego IP i bramy',
          causes: ['Policy Profile ma włączone `dhcp-required`, co blokuje urządzenia bez DHCP przed opuszczeniem stanu `IP_LEARN`.'],
          resolution: ['Przypisz dedykowany profil `PP-IOT-STATIC` z `no dhcp-required` (gdy to możliwe, preferuj rezerwacje DHCP dla porządku w IPAM).']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Live Logs Cisco ISE milkną, gdy użytkownik próbuje się połączyć tuż po 3-krotnym wpisaniu złego hasła?',
          a: 'B1-B2: Kontroler tymczasowo blokuje urządzenie na minutę, by nie spamowało serwera logowania. Szczegóły Senior: **Client Exclusion** na Catalyst 9800 przechwytuje powtarzające się błędy `802.1X`/PSK/WebAuth/IP-theft i lokalnie blokuje MAC (zwykle na 60s), odrzucając ramki probe/EAP przed przesłaniem do ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką korzyść bezpieczeństwa daje `dhcp-required` i kiedy MUSISZ je wyłączyć?',
          a: 'Wymusza uzyskanie IP przez podsłuchany DHCP przed wejściem do `RUN`, chroniąc przed spoofingiem statycznych IP i wyciekami starych podsieci między VLAN-ami. Wyłączaj je (lub wprowadź rezerwacje DHCP) wyłącznie na dedykowanych profilach IoT/drukarek, gdzie nie da się usunąć statycznych IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ustawienie `session-timeout 1800` (30 minut) to zwykle zły pomysł dla magazynowych słuchawek głosowych i skanerów kodów?',
          a: 'Co 30 minut wywołuje wymuszone ponowne uwierzytelnianie setek aktywnych urządzeń, grożąc chwilowymi stratami pakietów w trakcie kompletacji/rozmów i obciążeniem EAP/CPU na ISE/WLC. Dłuższe timery (8–24h) w połączeniu z CoA/ANC zapewniają cofanie dostępu bez zbędnej rotacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Co wywołuje wykluczenie klienta **`IP Theft`** na Catalyst 9800?',
          a: 'Dwa urządzenia zgłaszają/odpowiadają ARP tym samym adresem IPv4 (np. obcy statyczny IP koliduje z dzierżawą DHCP, stary ARP klienta między VLAN-ami albo podrobiona brama/mostek VM), gdy aktywna jest ochrona przed kradzieżą IP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Triaż listy wykluczeń i projekt timerów polityk',
        objectives: ['Odróżnij wykluczenie od błędu ISE', 'Zaprojektuj timery Policy Profile dla Corp vs IoT'],
        steps: [
          'Przeanalizuj symulowany wynik `show wireless exclusionlist` obejmujący powody `802.1X` vs `IP Theft`.',
          'Napisz `PP-CORP-STRICT` i `PP-IOT-STATIC`, zestawiając `dhcp-required`, `idle-timeout` oraz `session-timeout`.',
          'Udokumentuj, dlaczego rezerwacje DHCP są lepsze niż wyłączanie `dhcp-required` na współdzielonych SSID Corp.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. c9800-ops-guest-cwa-anchor-export
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-guest-cwa-anchor-export',
    {
      title: 'Guest CWA Redirect ACL, Walled Garden і локальний вихід проти Mobility Anchor DMZ Export',
      designBrief:
        'Побудувати безпечний Guest Wi-Fi із Cisco ISE Central Web Authentication (CWA), точними інверсними Redirect ACL і URL Walled Garden, а також обрати між локальним виходом через фаєрвол і тунелюванням EoUDP/CAPWAP у Mobility Anchor DMZ.',
      overview:
        'Безпечний корпоративний **Guest Wi-Fi** гарантує повну ізоляцію від внутрішніх мереж RFC 1918 зі зручним входом через captive portal. **Central Web Auth (CWA)** спирається на **Redirect ACL зі зворотною логікою** (`DENY` = НЕ перенаправляти / пропускати напряму до DNS, DHCP і порталу ISE; `PERMIT` = **ПЕРЕНАПРАВЛЯТИ** на ISE!). Вихід трафіку поділяється на **тунелювання Mobility Anchor DMZ** (класичний внутрішньо-DMZ EoUDP-тунель) і **локальний вихід FlexConnect/VRF** прямо на гостьовий фаєрвол.',
      keyConcepts: [
        {
          term: 'Redirect ACL зі зворотною логікою (`DENY` = виняток, `PERMIT` = редирект)',
          detail: 'На відміну від звичайних ACL безпеки, у **CWA Redirect ACL**: **`deny` обходить перенаправлення** (наприклад, DHCP UDP 67/68, DNS UDP 53, портал ISE TCP `8443`/`8905`/HTTPS, CDN Walled Garden). **`permit` перехоплює/перенаправляє трафік** на URL ISE CWA (`tcp any any eq 80/443`). Інвертування `permit`/`deny` ламає браузер кожного гостя!'
        },
        {
          term: 'Walled Garden і перевірки captive portal OAuth/CNA',
          detail: 'Сучасні клієнти iOS/Android/Windows опитують URL виявлення порталу по HTTP/HTTPS перед відкриттям браузера. Якщо DNS, FQDN порталу ISE, перевірки OCSP/CRL або точки входу Apple/Google SSO недоступні у pre-auth ACL, гості бачать **порожні сторінки або попередження SSL-сертифіката**.'
        },
        {
          term: 'Mobility Anchor DMZ проти локального виходу',
          detail: '**Anchor-Foreign DMZ**: зовнішній HQ C9800 (Foreign) тунелює гостьовий трафік по Mobility EoUDP (`UDP 16666/16667`) напряму на **Anchor C9800-CL/L** у зовнішньому DMZ — жоден гостьовий пакет не торкається внутрішньої корпоративної маршрутизації! **Local Breakout**: локальний VLAN FlexConnect / виділений VRF спрямовує гостьовий трафік прямо на фаєрвол філії/тунель SASE (економія петлі через WAN).'
        }
      ],
      architectureDetails: [
        'Правило конфігурації Anchor: під час налаштування **Mobility Anchor Export** як **Foreign WLC** (кампус), так і **Anchor WLC** (DMZ) мусять мати **точно однакову назву/безпеку WLAN**, належати до однієї Mobility Group/Domain (або явно заданих пірів) і привʼязувати Policy Profile до **`export-anchor`** (на стороні Anchor) / IP Mobility Anchor (на стороні Foreign).',
        'Довіра до сертифіката HTTPS-редиректу: перенаправлення HTTPS викликає попередження браузера, якщо **віртуальний IP Anchor/C9800** не має публічно довіреного сертифіката TLS на відповідний FQDN (`virtual-ip` hostname) — ніколи не віддавайте публічним гостям самопідписаний лабораторний сертифікат.',
        'Передумова та попередження про ризик: залишення `permit ip any any` у кінці **Guest Post-Auth** ACL безпеки (замість явного блокування `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`!) відкриває внутрішні корпоративні сервери неавтентифікованим відвідувачам. Тримайте Pre-Auth Redirect ACL і Post-Auth Security ACL суворо розділеними.',
        'Детермінований відкат: тримайте гостьовий Policy Profile ізольованим на власному WLAN/Tag, щоб тестування нового Redirect ACL або Anchor-піра ніколи не зачіпало Corp/OT SSID; поверніть привʼязку `anchor` або ACL у гостьовому Policy Profile для миттєвого відновлення попередньої поведінки.'
      ],
      cliTitles: [
        'Інверсний CWA Redirect ACL і Post-Auth ACL блокування RFC1918 (Simulated)',
        'Anchor WLC Export-Anchor та лінк Mobility Anchor на Foreign WLC (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless mobility summary` відображає `DMZ-ANCHOR` (`203.0.113.50`) зі статусом `Control and Data Path: UP`; гостьові HTTP-запити потрапляють на рядки 50/60 `ACL-CWA-REDIRECT` (перенаправляються на ISE `192.0.2.181`), тоді як DHCP/DNS/ISE збігаються з рядками `deny` (виключені з перехоплення).',
      comparisonTable: {
        title: 'Архітектура виходу гостей: Mobility Anchor DMZ проти локального виходу',
        headers: ['Критерій', 'Mobility Anchor DMZ (EoUDP)', 'Локальний вихід у філії (Flex/VRF)'],
        rows: [
          ['**Експозиція внутрішньої LAN**', 'Нульова — L2/EoUDP прямо в DMZ', 'Потрібні суворі локальні VLAN + VRF + FW ACL'],
          ['**Смуга WAN / затримка**', 'Весь гостьовий трафік іде петлею у HQ DMZ', 'Оптимально — вихід прямо через ISP/SASE філії'],
          ['**Операційна простота**', '1 централізований DMZ DHCP/NAT/Firewall', 'Треба вести гостьовий ACL/FW на кожній філії'],
          ['**Найкраще підходить для**', 'Кампуси HQ, регульовані фінанси/медицина', 'Розподілені філії, ритейл, публічні хотспоти']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Гість підключається до SSID, не бачить портал CWA і навіть не може виконати DNS (`nslookup` падає)',
          causes: ['Інженер використав звичайну логіку ACL (`permit udp any any eq domain`) усередині **Redirect ACL**, через що пакети DNS перехоплювалися/перенаправлялися замість прямого проходження!'],
          resolution: ['Змініть DHCP (`bootps`/`bootpc`), DNS (`domain`) та IP порталу ISE PSN на **`deny`** всередині `ACL-CWA-REDIRECT`. Залиште `permit tcp any any eq www/443` лише для трафіку, що підлягає редиректу.']
        },
        {
          symptom: 'Клієнти Foreign WLC підключаються до `GUEST-WIFI`, але не отримують IP по DHCP від Anchor DMZ WLC',
          causes: [
            'Фаєрвол між кампусним Foreign WLC і DMZ Anchor WLC блокує **UDP 16666** (керування) чи **UDP 16667** (дані) / невідповідність DTLS.',
            'Незбіг назви Policy Profile між Foreign і Anchor WLC.'
          ],
          resolution: ['Перевірте, що `show wireless mobility summary` показує і Control, і Data path `UP` (UDP 16666 + 16667 відкриті двосторонньо). Зіставте точні імена WLAN/Policy Profile і пріоритет Anchor.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери постійно ламають портали Guest CWA, ставлячи **`permit udp any any eq domain`** на початку Redirect ACL?',
          a: 'B1-B2: Redirect ACL працює навпаки порівняно зі звичайними правилами фаєрволу. Детально (Senior): У Cisco **Redirect ACL** **`deny` означає НЕ перенаправляти (пропускати напряму)**, тоді як **`permit` означає ПЕРЕНАПРАВЛЯТИ на портал ISE**. Запис `permit` для DNS чи сервера ISE затягує DNS/портальні пакети в рушій редиректу і повністю вбиває підключення.',
          difficulty: 'Senior'
        },
        {
          q: 'Які порти фаєрволу зʼєднують кампусний Foreign C9800 із DMZ Anchor C9800 для тунелювання Guest Wi-Fi?',
          a: 'На Catalyst 9800 IOS-XE Mobility використовує **EoUDP**: **UDP 16666** для Mobility Control і **UDP 16667** для Mobility Data (інкапсульований гостьовий трафік). Зверніть увагу, що старий AireOS використовував IP Protocol 97 (EoIP); фаєрволи, що блокують UDP 16667, залишають Control `UP`, але відкидають усі гостьові пакети DHCP/web!',
          difficulty: 'Senior'
        },
        {
          q: 'Коли мультисайтовому підприємству слід замінити DMZ Mobility Anchoring локальним виходом для Guest Wi-Fi?',
          a: 'Коли гостьовий трафік філій (стрімінг/оновлення) витрачає дорогу смугу MPLS/SD-WAN петлею назад до центрального DMZ HQ. Виділений локальний VLAN FlexConnect -> гостьовий фаєрвол/NAT/тунель SASE дає прямий локальний вихід через ISP при збереженні ізоляції корпоративних мереж RFC 1918.',
          difficulty: 'Principal'
        },
        {
          q: 'Як не допустити доступ гостя на `GUEST-WIFI` до внутрішніх підмереж RFC 1918 *після* натискання Accept на порталі?',
          a: 'Забезпечте повернення **Post-Auth dACL** від ISE (або привʼяжіть Post-Auth Security ACL на Anchor/DMZ-фаєрволі), який явно забороняє `10.0.0.0/8`, `172.16.0.0/12` та `192.168.0.0/16` перед `permit ip any any` — ніколи не покладайтеся лише на Pre-Auth Redirect ACL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Створення та аудит CWA Redirect ACL + тунелю DMZ Anchor',
        objectives: ['Написати безпомилковий інверсний Redirect ACL', 'Підтвердити матрицю фаєрволу EoUDP Foreign->Anchor'],
        steps: [
          'Напишіть `ACL-CWA-REDIRECT`, що виключає DHCP, DNS і ISE PSN (`192.0.2.181`) та перенаправляє HTTP/HTTPS.',
          'Підготуйте пару Policy Profile для Foreign (`mobility anchor`) та Anchor (`export-anchor`).',
          'Перевірте, що таблиця фаєрволу дозволяє UDP `16666` (керування) і `16667` (дані) замість застарілого IP proto 97.'
        ]
      }
    },
    {
      title: 'Guest CWA Redirect ACL, Walled Garden i wyjście lokalne vs Mobility Anchor DMZ Export',
      designBrief:
        'Zbuduj bezpieczne Guest Wi-Fi z Cisco ISE Central Web Authentication (CWA), precyzyjnymi odwróconymi Redirect ACL i URL Walled Garden oraz wybierz między lokalnym wyjściem na zaporę a tunelowaniem EoUDP/CAPWAP do Mobility Anchor DMZ.',
      overview:
        'Bezpieczne firmowe **Guest Wi-Fi** gwarantuje pełną izolację od sieci wewnętrznych RFC 1918 przy wygodnym onboardingu przez portal. **Central Web Auth (CWA)** opiera się na **odwróconych Redirect ACL** (`DENY` = NIE przekierowuj / przepuść bezpośrednio do DNS, DHCP i portalu ISE; `PERMIT` = **PRZEKIERUJ** do ISE!). Wyjście ruchu dzieli się na **tunelowanie Mobility Anchor DMZ** (klasyczny tunel EoUDP do DMZ) oraz **lokalne wyjście FlexConnect/VRF** prosto na zaporę gościnną.',
      keyConcepts: [
        {
          term: 'Odwrócona logika Redirect ACL (`DENY` = wyjątek, `PERMIT` = przekierowanie)',
          detail: 'Inaczej niż w zwykłych ACL bezpieczeństwa, w **CWA Redirect ACL**: **`deny` omija przekierowanie** (np. DHCP UDP 67/68, DNS UDP 53, portal ISE TCP `8443`/`8905`/HTTPS, CDN Walled Garden). **`permit` przechwytuje/przekierowuje ruch** na URL ISE CWA (`tcp any any eq 80/443`). Zamiana `permit`/`deny` psuje przeglądarkę każdego gościa!'
        },
        {
          term: 'Walled Garden i sondy captive portal OAuth/CNA',
          detail: 'Nowoczesne urządzenia iOS/Android/Windows sondują adresy wykrywania portalu po HTTP/HTTPS przed otwarciem przeglądarki. Jeśli DNS, FQDN portalu ISE, sprawdzenia OCSP/CRL lub endpointy Apple/Google SSO nie przechodzą w pre-auth ACL, goście widzą **białe strony lub błędy certyfikatu SSL**.'
        },
        {
          term: 'Mobility Anchor DMZ vs wyjście lokalne',
          detail: '**Anchor-Foreign DMZ**: kampusowy HQ C9800 (Foreign) tuneluje ruch gościnny przez Mobility EoUDP (`UDP 16666/16667`) wprost do **Anchor C9800-CL/L** w zewnętrznym DMZ — żaden pakiet gościa nie dotyka wewnętrznego routingu! **Local Breakout**: lokalny VLAN FlexConnect / dedykowany VRF wypuszcza gości prosto przez zaporę oddziału/tunel SASE (oszczędza hairpinning WAN).'
        }
      ],
      architectureDetails: [
        'Zasada konfiguracji Anchor: przy **Mobility Anchor Export** zarówno **Foreign WLC** (kampus), jak i **Anchor WLC** (DMZ) muszą mieć **identyczną nazwę/bezpieczeństwo WLAN**, należeć do tej samej Mobility Group/Domain (lub jawnych peerów) i mapować Policy Profile na **`export-anchor`** (po stronie Anchor) / IP Mobility Anchor (po stronie Foreign).',
        'Zaufanie certyfikatu przekierowania HTTPS: przekierowanie HTTPS wywołuje ostrzeżenia w przeglądarce, jeżeli **wirtualny IP Anchor/C9800** nie posiada publicznie zaufanego certyfikatu TLS zgodnego z FQDN (`virtual-ip` hostname) — nigdy nie pokazuj publicznym gościom samopodpisanego certyfikatu labowego.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zostawienie `permit ip any any` na końcu **Guest Post-Auth** Security ACL (zamiast jawnego zablokowania `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`!) wystawia wewnętrzne serwery firmowe nieautoryzowanym gościom. Utrzymuj Pre-Auth Redirect ACL i Post-Auth Security ACL ściśle rozdzielone.',
        'Deterministyczny rollback: trzymaj gościnny Policy Profile odizolowany na osobnym WLAN/Tag, aby testy nowego Redirect ACL lub peera Anchor nigdy nie wpływały na SSID Corp/OT; przywróć powiązanie `anchor` lub ACL w profilu gościnnym, by natychmiast cofnąć zmianę.'
      ],
      cliTitles: [
        'Odwrócony CWA Redirect ACL oraz Post-Auth ACL blokujący RFC1918 (Simulated)',
        'Konfiguracja Export-Anchor na Anchor WLC i łącza Mobility Anchor na Foreign WLC (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless mobility summary` pokazuje `DMZ-ANCHOR` (`203.0.113.50`) jako `Control and Data Path: UP`; zapytania HTTP gości trafiają na linie 50/60 `ACL-CWA-REDIRECT` (przekierowanie na ISE `192.0.2.181`), natomiast DHCP/DNS/ISE trafiają na linie `deny` (wyłączone z przechwytywania).',
      comparisonTable: {
        title: 'Architektura wyjścia gości: Mobility Anchor DMZ vs wyjście lokalne',
        headers: ['Wymiar', 'Mobility Anchor DMZ (EoUDP)', 'Lokalne wyjście w oddziale (Flex/VRF)'],
        rows: [
          ['**Ekspozycja wewnętrznej LAN**', 'Zero — tunel L2/EoUDP prosto do DMZ', 'Wymaga ścisłych lokalnych VLAN + VRF + FW ACL'],
          ['**Pasmo WAN / opóźnienia**', 'Zawraca cały ruch gości do DMZ w HQ', 'Optymalne — wychodzi wprost do ISP/SASE oddziału'],
          ['**Prostota operacyjna**', '1 centralny DMZ DHCP/NAT/Firewall', 'Wymaga zarządzania ACL/FW gości w każdym oddziale'],
          ['**Najlepsze dopasowanie**', 'Kampusy HQ, regulowane finanse/ochrona zdrowia', 'Rozproszone oddziały, handel, hotspoty gościnne']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Gość łączy się do SSID, nie widzi portalu CWA i nie rozwiązuje nawet DNS (`nslookup` zawodzi)',
          causes: ['Inżynier zastosował zwykłą logikę ACL (`permit udp any any eq domain`) w **Redirect ACL**, przez co pakiety DNS zostały przechwycone i przekierowane zamiast przejść bezpośrednio!'],
          resolution: ['Zmień DHCP (`bootps`/`bootpc`), DNS (`domain`) oraz IP portalu ISE PSN na **`deny`** w `ACL-CWA-REDIRECT`. Zostaw `permit tcp any any eq www/443` wyłącznie dla ruchu do przekierowania.']
        },
        {
          symptom: 'Klienci Foreign WLC dołączają do `GUEST-WIFI`, lecz nie otrzymują IP z DHCP od Anchor DMZ WLC',
          causes: [
            'Zapora między kampusowym Foreign WLC a DMZ Anchor WLC blokuje **UDP 16666** (sterowanie) lub **UDP 16667** (dane) / niezgodność DTLS.',
            'Niezgodność nazwy Policy Profile między Foreign i Anchor WLC.'
          ],
          resolution: ['Sprawdź, czy `show wireless mobility summary` pokazuje zarówno Control jak i Data path `UP` (UDP 16666 + 16667 otwarte dwukierunkowo). Dopasuj dokładnie nazwy WLAN/Policy Profile i priorytet Anchor.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie ciągle psują portale Guest CWA, wpisując **`permit udp any any eq domain`** na górze Redirect ACL?',
          a: 'B1-B2: Redirect ACL działa odwrotnie niż zwykłe reguły zapory. Szczegóły Senior: W Cisco **Redirect ACL** **`deny` oznacza NIE przekierowuj (przepuść wprost)**, natomiast **`permit` oznacza PRZEKIERUJ na portal ISE**. Użycie `permit` dla DNS lub serwera ISE wrzuca ruch DNS/portalu w silnik przekierowania i całkowicie blokuje onboarding.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie porty zapory łączą kampusowy Foreign C9800 z DMZ Anchor C9800 dla tunelowania Guest Wi-Fi?',
          a: 'Na Catalyst 9800 IOS-XE Mobility używa **EoUDP**: **UDP 16666** dla Mobility Control i **UDP 16667** dla Mobility Data (enkapsulowany ruch gości). Starszy AireOS używał IP Protocol 97 (EoIP); zapory blokujące UDP 16667 utrzymają Control `UP`, ale zrzucą wszystkie pakiety DHCP/web gości!',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy wielooddziałowa firma powinna zastąpić DMZ Mobility Anchoring lokalnym wyjściem dla Guest Wi-Fi?',
          a: 'Gdy pasmo gości w oddziałach (streaming/aktualizacje) marnuje drogie łącza MPLS/SD-WAN na zawracanie ruchu do centralnego DMZ w HQ. Dedykowany lokalny VLAN FlexConnect -> zapora gości/NAT/tunel SASE daje lokalne wyjście ISP przy zachowaniu izolacji firmowych sieci RFC 1918.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zablokować gościowi w `GUEST-WIFI` dostęp do wewnętrznych podsieci RFC 1918 *po* kliknięciu Accept na portalu?',
          a: 'Zadbaj, aby ISE zwracał **Post-Auth dACL** (lub podepnij Post-Auth Security ACL na zaporze Anchor/DMZ) jawnie blokujący `10.0.0.0/8`, `172.16.0.0/12` i `192.168.0.0/16` przed `permit ip any any` — nigdy nie polegaj wyłącznie na Pre-Auth Redirect ACL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa i audyt CWA Redirect ACL + tunelu DMZ Anchor',
        objectives: ['Przygotuj bezbłędny odwrócony Redirect ACL', 'Potwierdź macierz portów zapory EoUDP Foreign->Anchor'],
        steps: [
          'Napisz `ACL-CWA-REDIRECT` wyłączający DHCP, DNS i ISE PSN (`192.0.2.181`) oraz przekierowujący HTTP/HTTPS.',
          'Przygotuj parę Policy Profile dla Foreign (`mobility anchor`) i Anchor (`export-anchor`).',
          'Zweryfikuj, że tabela zapory zezwala na UDP `16666` (sterowanie) i `16667` (dane) zamiast starszego IP proto 97.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. c9800-ops-mobility-groups-l2-l3-roam
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-mobility-groups-l2-l3-roam',
    {
      title: 'Групи/домени Mobility, EoUDP Control/Data (16666/16667) та симетричний L2 проти L3 Anchor-Foreign роумінг',
      designBrief:
        'Спроєктувати безшовний міжконтролерний роумінг у доменах Mobility C9800 із використанням EoUDP (UDP 16666/16667), розрізняючи швидкі переходи L2 в одній підмережі та симетричне L3-тунелювання Anchor-Foreign.',
      overview:
        'Коли користувач переходить із будівлі A (обслуговується **WLC-1**) до будівлі B (**WLC-2**), контролери Catalyst 9800 взаємодіють через тунелі **Mobility** по **EoUDP** (**UDP 16666** керування, **UDP 16667** дані). Якщо обидва контролери мають одну й ту саму підмережу/VLAN клієнта, виконується **Layer 2 Roam** (без тунельної петлі). Якщо підмережі різні — IP-адреса клієнта зберігається через **симетричне тунелювання Layer 3 Anchor-Foreign**.',
      keyConcepts: [
        {
          term: 'Mobility Group проти Mobility Domain',
          detail: 'Однакова **назва Mobility Group** (чутлива до регістру!) забезпечує швидкий безшовний піринг і автоматичні симетричні тунелі мобільності для переходів усередині кампусу. Різні назви груп у межах Mobility Domain (або міжгрупові піри) також підтримують роумінг через явні записи пірів — зазвичай міжбудівельний роумінг тримають в одній **Mobility Group**.'
        },
        {
          term: 'Протокол EoUDP і keepalive (16666 / 16667)',
          detail: 'На відміну від старого AireOS (який використовував IP Protocol 97 EoIP для даних), Catalyst 9800 **суворо використовує EoUDP**: **UDP 16666** для Mobility Control (виявлення, повідомлення handoff, keepalive) і **UDP 16667** для Mobility Data (інкапсульовані кадри клієнта при L3-роумінгу). Keepalive перевіряють обидва шляхи незалежно.'
        },
        {
          term: 'L2 Roam проти L3 Roam (Anchor-Foreign) та Export-Anchor',
          detail: '**L2 Roam**: ідентичний VLAN/підмережа клієнта на WLC-1 і WLC-2 -> контекст клієнта переїжджає на WLC-2 (`Local`), тунель даних не потрібен. **L3 Roam**: різні підмережі -> **WLC-1 стає Anchor**, **WLC-2 стає Foreign**; WLC-2 тунелює трафік клієнта назад по UDP 16667 до WLC-1, завдяки чому **IP-адреса й активні TCP/VoIP-сесії не розриваються**!'
        }
      ],
      architectureDetails: [
        'Mobility Oracle і симетричні тунелі: Catalyst 9800 автоматично будує **симетричні** тунелі EoUDP (`Anchor <-> Foreign`) між пірами; перевіряйте **MTU** на каналі між WLC (EoUDP додає накладні витрати IP/UDP, як і CAPWAP), щоб запобігти тихим втратам фрагментованих великих кадрів для клієнтів у L3-роумінгу.',
        'Сумісність версій ПЗ: завжди перевіряйте матрицю сумісності IOS-XE 17.15 перед пірингом C9800 на різних релізах (наприклад, `17.15.x` <-> `17.12.x` під час поетапних оновлень або міграції зі старого AireOS `8.10`). Кожен пір також повинен мати унікальний **Mobility MAC** (ніколи не клонуйте VM без зміни Mobility MAC!).',
        'Передумова та попередження про ризик: зміна `wireless mobility group name` або `wireless mobility domain` на живому продакшн C9800 скидає наявні тунелі мобільності й короткочасно перериває активні L3-роумінгові сесії.',
        'Детермінований відкат: зафіксуйте `show wireless mobility summary` (локальна група, домен, Mobility MAC і список пірів) перед правками; негайно поверніть попередній IP піра чи назву групи, якщо тунелі залишаються у стані `Control/Data Down`.'
      ],
      cliTitles: [
        'Налаштування Mobility Group і симетричного пірингу між двома C9800 (Simulated)',
        'Перевірка шляхів Mobility Control/Data та ролі клієнта Anchor/Foreign (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless mobility summary` показує `Control and Data Path: UP` між `192.0.2.10` і `198.51.100.10`; після роумінгу між підмережами WLC-2 відображає роль клієнта **`Foreign`** із якорем `192.0.2.10`, зберігаючи початковий IP і TCP-сесію.',
      comparisonTable: {
        title: 'Порівняння міжконтролерного роумінгу й інкапсуляції',
        headers: ['Тип роумінгу', 'Збіг підмережі?', 'Чи змінюється IP клієнта?', 'Шлях трафіку після переходу'],
        rows: [
          ['**Intra-WLC Roam**', 'Той самий VLAN', 'Ні', 'AP2 -> WLC-1 (швидкий шлях усередині `wncd`)'],
          ['**Inter-WLC L2 Roam**', 'Той самий VLAN/підмережа', 'Ні', 'AP2 -> WLC-2 (`Local`, без петлі EoUDP data)'],
          ['**Inter-WLC L3 Roam**', 'Різна підмережа', 'Ні (зберігається!)', 'AP2 -> WLC-2 (`Foreign`) ==UDP 16667==> WLC-1 (`Anchor`)'],
          ['**DMZ Guest Anchor**', 'Якір у DMZ', 'Ні', 'AP -> кампусний WLC (`Foreign`) ==UDP 16667==> DMZ (`Anchor`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зведення мобільності показує **`Control Path: UP`**, але **`Data Path: DOWN`** між WLC-1 і WLC-2',
          causes: [
            'Фаєрвол дозволяє **UDP 16666** (керування), але блокує **UDP 16667** (дані) або асиметричний зворотний маршрут відкидає keepalive.',
            'Дублікат/клонований Mobility MAC або незбіг MTU, що скидає великі тестові зонди даних.'
          ],
          resolution: ['Дозвольте **UDP 16666 і UDP 16667** двосторонньо між Wireless Management IP контролерів; перевірте наскрізний MTU >= 1500 та `show wireless mobility statistics`.']
        },
        {
          symptom: 'Клієнти скидають VoIP-дзвінки й отримують новий IP при переході з будівлі A (`WLC-1`) у будівлю B (`WLC-2`)',
          causes: ['На WLC-1 і WLC-2 відсутні записи Mobility peer або не збігається **чутлива до регістру** назва Mobility Group (`Campus` проти `CAMPUS`).'],
          resolution: ['Вирівняйте точні назви Mobility Group і Domain, додайте симетричні записи MAC/IP пірів на обох WLC і перевірте `Control/Data Path: UP` перед повторним тестом.']
        }
      ],
      interviewQA: [
        {
          q: 'Як міжконтролерний L3-роумінг утримує живим активний дзвінок Zoom/VoIP, якщо будівля B має зовсім іншу підмережу?',
          a: 'B1-B2: Новий контролер приватно тунелює трафік користувача назад до початкового контролера, тож його IP-адреса не змінюється. Детально (Senior): Коли клієнт підключається до WLC-2 (`Foreign`), керування Mobility EoUDP (UDP 16666) опитує WLC-1 (`Anchor`). Оскільки підмережі відрізняються, WLC-2 зберігає IP/PMK-контекст клієнта й інкапсулює всі кадри по **UDP 16667** назад до WLC-1 для виходу в мережу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому перенесення правил фаєрволу зі старого AireOS mobility на Catalyst 9800 спричиняє `Control UP / Data DOWN`?',
          a: 'Старий AireOS використовував **IP Protocol 97 (EoIP)** для Mobility Data, тоді як Catalyst 9800 IOS-XE використовує **EoUDP на UDP 16667** (із керуванням на UDP 16666). Фаєрволи, що пропускають лише IP proto 97, мовчки відкидають тунелі даних C9800.',
          difficulty: 'Principal'
        },
        {
          q: 'Що трапиться на практиці, якщо інженер склонує VM `C9800-CL` для другого майданчика без оновлення її ідентичності Mobility/System?',
          a: 'Дублікати Mobility MAC спричиняють колізії в таблиці пірів мобільності, ламають стан тунелів `Anchor-Foreign` і викликають хаотичні відключення клієнтів на обох контролерах.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо WLC-1 і WLC-2 ділять один клієнтський VLAN по кампусному оптичному кільцю, чи йтиме трафік після роумінгу по UDP 16667?',
          a: 'Ні. Оскільки обидва контролери мають одну підмережу/VLAN, виконується **L2 Roam**: запис клієнта переноситься на WLC-2 як `Local` без петлі EoUDP data (відбувається лише службовий обмін керування UDP 16666).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симетрична Mobility Group і перевірка L2/L3-роумінгу',
        objectives: ['Налаштувати двосторонні записи пірів C9800', 'Спрогнозувати стан Anchor/Foreign для 2 сценаріїв роумінгу'],
        steps: [
          'Напишіть симетричну конфігурацію `wireless mobility group member` між `192.0.2.10` та `198.51.100.10`.',
          'Перевірте, що правила фаєрволу пропускають UDP `16666` + `16667` в обидва боки.',
          'Простежте переходи станів клієнта для ідентичного VLAN (L2 roam) проти різних підмереж (L3 Anchor-Foreign roam).'
        ]
      }
    },
    {
      title: 'Grupy/domeny Mobility, EoUDP Control/Data (16666/16667) i symetryczny roaming L2 vs L3 Anchor-Foreign',
      designBrief:
        'Zaprojektuj bezszwowy roaming międzykontrolerowy w domenach Mobility C9800 przy użyciu EoUDP (UDP 16666/16667), odróżniając szybkie przełączenia L2 w jednej podsieci od symetrycznego tunelowania L3 Anchor-Foreign.',
      overview:
        'Gdy użytkownik przechodzi z budynku A (obsługiwanego przez **WLC-1**) do budynku B (**WLC-2**), kontrolery Catalyst 9800 współpracują przez tunele **Mobility** oparte na **EoUDP** (**UDP 16666** sterowanie, **UDP 16667** dane). Jeśli oba kontrolery współdzielą tę samą podsieć/VLAN klienta, następuje **Layer 2 Roam** (bez zawracania ruchu tunelem). Gdy podsieci są różne, adres IP klienta zostaje zachowany dzięki **symetrycznemu tunelowaniu Layer 3 Anchor-Foreign**.',
      keyConcepts: [
        {
          term: 'Mobility Group vs Mobility Domain',
          detail: 'Identyczna **nazwa Mobility Group** (wrażliwa na wielkość liter!) pozwala na szybki peering i automatyczne symetryczne tunele mobilności wewnątrz kampusu. Różne nazwy grup w jednej Mobility Domain (lub jawni peerowie międzygrupowi) także umożliwiają roaming — typowo roaming między budynkami trzyma się w jednej **Mobility Group**.'
        },
        {
          term: 'Protokół EoUDP i keepalive (16666 / 16667)',
          detail: 'W przeciwieństwie do starszego AireOS (który używał IP Protocol 97 EoIP dla danych), Catalyst 9800 **używa wyłącznie EoUDP**: **UDP 16666** dla Mobility Control (odkrywanie, wiadomości handoff, keepalive) i **UDP 16667** dla Mobility Data (enkapsulowane ramki klienta w roamingu L3). Keepalive osobno sprawdzają obie ścieżki.'
        },
        {
          term: 'L2 Roam vs L3 Roam (Anchor-Foreign) i Export-Anchor',
          detail: '**L2 Roam**: ten sam VLAN/podsieć klienta na WLC-1 i WLC-2 -> kontekst klienta przechodzi na WLC-2 (`Local`), bez tunelu danych. **L3 Roam**: różne podsieci -> **WLC-1 staje się Anchor**, **WLC-2 staje się Foreign**; WLC-2 tuneluje ruch klienta z powrotem po UDP 16667 do WLC-1, więc **adres IP i aktywne sesje TCP/VoIP nie zrywają się**!'
        }
      ],
      architectureDetails: [
        'Mobility Oracle i symetryczne tunele: Catalyst 9800 automatycznie tworzy **symetryczne** tunele EoUDP (`Anchor <-> Foreign`) między peerami; sprawdź **MTU** między WLC (EoUDP dodaje narzut IP/UDP podobnie jak CAPWAP), aby zapobiec cichej utracie pofragmentowanych dużych ramek dla klientów w roamingu L3.',
        'Zgodność wersji oprogramowania: zawsze sprawdzaj macierz zgodności IOS-XE 17.15 przed zestawieniem peeringu między C9800 na różnych wersjach (np. `17.15.x` <-> `17.12.x` przy etapowych aktualizacjach lub migracji ze starego AireOS `8.10`). Peerowie muszą mieć unikalny **Mobility MAC** (nigdy nie klonuj VM bez zmiany Mobility MAC!).',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana `wireless mobility group name` lub `wireless mobility domain` na działającym produkcyjnym C9800 resetuje istniejące tunele mobilności i chwilowo zakłóca aktywne sesje roamingu L3.',
        'Deterministyczny rollback: zapisz `show wireless mobility summary` (lokalna grupa, domena, Mobility MAC i lista peerów) przed zmianą; natychmiast przywróć poprzednie IP peera lub nazwę grupy, jeśli tunele pozostają `Control/Data Down`.'
      ],
      cliTitles: [
        'Konfiguracja Mobility Group i symetrycznego peera między dwoma C9800 (Simulated)',
        'Weryfikacja ścieżki Mobility Control/Data oraz roli klienta Anchor/Foreign (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless mobility summary` pokazuje `Control and Data Path: UP` między `192.0.2.10` i `198.51.100.10`; po roamingu między podsieciami WLC-2 raportuje rolę klienta **`Foreign`** zakotwiczoną na `192.0.2.10` z zachowanym IP i sesją TCP.',
      comparisonTable: {
        title: 'Porównanie roamingu międzykontrolerowego i enkapsulacji',
        headers: ['Typ roamingu', 'Zgodność podsieci?', 'Czy IP klienta się zmienia?', 'Ścieżka ruchu po przełączeniu'],
        rows: [
          ['**Intra-WLC Roam**', 'Ten sam VLAN', 'Nie', 'AP2 -> WLC-1 (szybka ścieżka wewnątrz `wncd`)'],
          ['**Inter-WLC L2 Roam**', 'Ten sam VLAN/podsieć', 'Nie', 'AP2 -> WLC-2 (`Local`, bez zawracania EoUDP data)'],
          ['**Inter-WLC L3 Roam**', 'Różna podsieć', 'Nie (zachowane!)', 'AP2 -> WLC-2 (`Foreign`) ==UDP 16667==> WLC-1 (`Anchor`)'],
          ['**DMZ Guest Anchor**', 'Kotwica w DMZ', 'Nie', 'AP -> kampusowy WLC (`Foreign`) ==UDP 16667==> DMZ (`Anchor`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podsumowanie mobilności pokazuje **`Control Path: UP`**, lecz **`Data Path: DOWN`** między WLC-1 i WLC-2',
          causes: [
            'Zapora przepuszcza **UDP 16666** (sterowanie), ale blokuje **UDP 16667** (dane) lub asymetryczny powrót odrzuca keepalive.',
            'Zduplikowany/sklonowany Mobility MAC lub niezgodne MTU odrzucające wypełnione sondy danych.'
          ],
          resolution: ['Zezwól dwukierunkowo na **UDP 16666 i UDP 16667** między Wireless Management IP kontrolerów; sprawdź MTU >= 1500 end-to-end i przejrzyj `show wireless mobility statistics`.']
        },
        {
          symptom: 'Klienci zrywają połączenia VoIP i pobierają nowe IP, przechodząc z budynku A (`WLC-1`) do budynku B (`WLC-2`)',
          causes: ['Brakuje wpisów Mobility peer na WLC-1/WLC-2 lub różni się **wrażliwa na wielkość liter** nazwa Mobility Group (`Campus` vs `CAMPUS`).'],
          resolution: ['Ujednolić dokładnie nazwy Mobility Group i Domain, dodaj symetryczne wpisy MAC/IP peerów na obu WLC i potwierdź `Control/Data Path: UP` przed ponownym testem przejścia.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak roaming L3 między kontrolerami utrzymuje żywą rozmowę Zoom/VoIP, gdy budynek B ma zupełnie inną podsieć?',
          a: 'B1-B2: Nowy kontroler prywatnie tuneluje ruch tego użytkownika z powrotem do pierwotnego kontrolera, dzięki czemu jego IP nigdy się nie zmienia. Szczegóły Senior: Gdy klient łączy się z WLC-2 (`Foreign`), sterowanie Mobility EoUDP (UDP 16666) odpytuje WLC-1 (`Anchor`). Z powodu różnych podsieci WLC-2 zachowuje kontekst IP/PMK i enkapsuluje wszystkie ramki po **UDP 16667** z powrotem do WLC-1.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przeniesienie reguł zapory ze starego AireOS mobility na Catalyst 9800 wywołuje `Control UP / Data DOWN`?',
          a: 'Starszy AireOS używał **IP Protocol 97 (EoIP)** dla Mobility Data, natomiast Catalyst 9800 IOS-XE stosuje **EoUDP na UDP 16667** (ze sterowaniem na UDP 16666). Zapory przepuszczające tylko IP proto 97 po cichu zrzucają tunele danych C9800.',
          difficulty: 'Principal'
        },
        {
          q: 'Co stanie się operacyjnie, gdy inżynier sklonuje VM `C9800-CL` dla drugiego oddziału bez zmiany tożsamości Mobility/System?',
          a: 'Zduplikowane adresy Mobility MAC powodują kolizje w tablicy peerów mobilności, zrywają stan tuneli `Anchor-Foreign` i wywołują chaotyczne rozłączenia klientów na obu kontrolerach.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli WLC-1 i WLC-2 współdzielą ten sam VLAN klienta w pierścieniu światłowodowym kampusu, czy roaming między nimi nadal wysyła ruch po UDP 16667?',
          a: 'Nie. Ponieważ oba kontrolery mają tę samą podsieć/VLAN, wykonywany jest **L2 Roam**: wpis klienta przechodzi na WLC-2 jako `Local`, całkowicie omijając tunelowanie danych EoUDP (działa tylko wymiana sterująca UDP 16666).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symetryczna Mobility Group i weryfikacja roamingu L2/L3',
        objectives: ['Skonfiguruj dwukierunkowe wpisy peerów C9800', 'Przewidź stan Anchor/Foreign dla 2 scenariuszy roamingu'],
        steps: [
          'Napisz symetryczną konfigurację `wireless mobility group member` między `192.0.2.10` i `198.51.100.10`.',
          'Zweryfikuj, że reguły zapory przepuszczają UDP `16666` + `16667` w obie strony.',
          'Prześledź przejścia stanów klienta dla identycznego VLAN (L2 roam) vs różnych podsieci (L3 Anchor-Foreign roam).'
        ]
      }
    }
  );

  // =========================================================================
  // 15. c9800-ops-ha-sso-rmi-nplus1
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-ha-sso-rmi-nplus1',
    {
      title: 'HA SSO (Active/Standby), RP проти доступності шлюзу RMI+RP, пріоритет AP HA і дизайн N+1',
      designBrief:
        'Спроєктувати захищену від split-brain відмовостійкість Catalyst 9800, порівнюючи Stateful Switchover (HA SSO) із RP проти RMI+RP та географічний резерв N+1 Secondary/Tertiary.',
      overview:
        'Catalyst 9800 **HA SSO** обʼєднує два ідентичні апаратні або віртуальні контролери через виділений порт **RP (Redundancy Port)**, щоб Standby у реальному часі синхронізував стан CAPWAP AP, клієнтські сесії та ключі DTLS — досягаючи **перемикання менш ніж за секунду** без розриву AP і клієнтів. Додавання **RMI (Redundancy Management Interface) + RP** вирішує виявлення split-brain шляхом незалежного пінгу **шлюзу за замовчуванням**. Для географічного DR між різними ЦОД поєднуйте локальний **HA SSO** із **N+1** Primary/Secondary/Tertiary.',
      keyConcepts: [
        {
          term: 'Пара RP-Only проти RMI + RP',
          detail: '**RP-Only**: heartbeat іде виключно по прямому кабелю Redundancy Port (якщо кабель RP обірветься при живих обох шасі, виникне **Split-Brain** — обидва стануть Active!). **RMI+RP** (рекомендований стандарт enterprise): призначає унікальні IP управління на Wireless Management VLAN для Active/Standby (`chassis 1` / `chassis 2`), забезпечуючи **перевірку пінгом шлюзу**, незалежний моніторинг SSH/SNMP та **запобігання split-brain**.'
        },
        {
          term: 'Суворі передумови HA SSO',
          detail: 'Обидва контролери МУСЯТЬ бути **абсолютно однієї апаратної моделі / розміру C9800-CL**, працювати на **ідентичній версії IOS-XE** (окрім підтримуваного ISSU), мати однаковий профіль ліцензій/функцій і дотримуватися **суворих лімітів RTT** на лінку RP (Cisco вимагає прямий низьколатентний L2 RP — зазвичай <80 мс / ідеально в одній стійці, ніколи не розтягнутий по нестабільному WAN!).'
        },
        {
          term: 'Відмова N+1 і пріоритет повернення AP HA Fallback',
          detail: '**N+1** розміщує резервний WLC в іншій будівлі/ЦОД. AP привʼязують `Primary` (`WLC-HQ-SSO`), `Secondary` (`WLC-DR`), `Tertiary`. **На відміну від HA SSO**, перехід N+1 є **без збереження стану (stateless AP rejoin)** (AP виявляють падіння Primary за heartbeat CAPWAP і перебудовують тунелі + клієнтів на Secondary). Вмикайте **AP Fallback** обережно, щоб AP чисто поверталися після стабілізації Primary.'
        }
      ],
      architectureDetails: [
        'Логіка виживання при split-brain (`RMI+RP`): якщо кабель RP обривається при обох увімкнених вузлах, обидва перевіряють **доступність шлюзу за замовчуванням через RMI** (та сусідній RMI). Лише сторона зі справним звʼязком утримує роль Active; ізольований пір перезавантажується/переходить у Standby — запобігаючи конфліктам дублікатів WMI IP.',
        'Дисципліна моніторингу й патчингу: на відміну від RP-only, де шасі Standby недоступне по IP, RMI дає змогу опитувати SNMP/MDT/SSH на обох шасі незалежно, щоб оператори помічали несправний БЖ Standby, знос flash або дрейф версій ПЗ до реальної аварії.',
        'Передумова та попередження про ризик: ніколи не обʼєднуйте два контролери HA SSO через розтягнутий L2 WAN із нестабільною затримкою і не задавайте однакові RMI IP для шасі 1 і шасі 2; помилкова підмережа RMI/WMI може загнати обидва пристрої в `Recovery` або збій дубліката IP `Active/Active`.',
        'Детермінований відкат: для планового розриву/обслуговування HA чисто вимикайте пару командою `no redundancy` лише на ізольованому вузлі Standby (ніколи на Active під навантаженням) після запису `show chassis` і `show redundancy`, та переконайтеся, що аплинк-комутатори бачать лише один Active MAC для WMI.'
      ],
      cliTitles: [
        'Налаштування HA SSO з RMI+RP і пріоритетом шасі (Simulated)',
        'Тест керованого перемикання HA і перевірка привʼязки N+1 AP (Simulated)'
      ],
      expected:
        'Simulated evidence: `show chassis` показує Chassis 1 `Active` і Chassis 2 `Standby Hot` з активним `RMI + RP`; після `redundancy force-switchover` Chassis 2 перебирає роль `Active`, тоді як кількість AP і клієнтів `RUN` лишається стабільною без шторму скидання CAPWAP.',
      comparisonTable: {
        title: 'Порівняння режимів високої доступності Catalyst 9800',
        headers: ['Дизайн HA', 'Швидкість перемикання', 'Втрата сесій AP/клієнтів?', 'Географічне рознесення', 'Вартість / збіг заліза'],
        rows: [
          ['**HA SSO (лише RP)**', 'Менш ніж секунда (Hot)', 'Мінімальна/немає', 'Одна стійка / лише ЦОД', 'Ідентична пара (ризик Split-Brain!)'],
          ['**HA SSO (RMI + RP)**', 'Менш ніж секунда (Hot)', 'Мінімальна/немає', 'Одна стійка / ЦОД із низьким RTT', 'Ідентична пара (стандарт Enterprise)'],
          ['**N+1 (Primary/Sec)**', 'Десятки секунд', 'Так (CAPWAP rejoin)', 'Між ЦОД / між регіонами', 'Гнучка модель/кількість (нижча ціна)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Резервний вузол HA застряг у **`Standby Cold`** або **`Recovery Mode`** після перезавантаження',
          causes: [
            'Незбіг версії IOS-XE або різний режим завантаження (`BUNDLE` проти `INSTALL`) між Chassis 1 і Chassis 2.',
            'RMI не може пропінгувати шлюз за замовчуванням або сусідній RMI (проблема trunk VLAN/ACL).'
          ],
          resolution: ['Перевірте `show version`, `show boot` і `show chassis rmi` на обох вузлах. Підтвердьте ідентичний пакет IOS-XE `INSTALL` і доступний шлюз перед повторним обʼєднанням.']
        },
        {
          symptom: 'AP перемкнулися на резервний WLC DR `N+1` під час збою HQ і не повертаються після відновлення HQ',
          causes: ['**AP Fallback** вимкнено глобально на WLC (`no ap fallback`) або не збігається імʼя/IP Primary WLC у AP Join Profile.'],
          resolution: ['Перевірте `show ap name <ap> config general | include Primary|Fallback`. Увімкніть керований AP fallback (або заплануйте повернення у вікні змін), щоб уникнути стрибка AP посеред дня.']
        }
      ],
      interviewQA: [
        {
          q: 'Яку точну проблему вирішує додавання **RMI (Redundancy Management Interface)** порівняно з HA SSO лише через RP?',
          a: 'B1-B2: Це не дає обом контролерам одночасно вважати себе головними при обриві кабелю звʼязку. Детально (Senior): У режимі **RMI+RP** Active і Standby мають унікальні IP у WMI VLAN (`192.0.2.11`/`.12`), активно пінгують шлюз для арбітражу split-brain і дозволяють прямий моніторинг Standby через SSH/SNMP — усуваючи сліпі збої дублікатів IP `Active/Active`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому не можна розтягнути одну пару Catalyst 9800 **HA SSO** між Варшавою та Нью-Йорком?',
          a: 'HA SSO вимагає наднизької стабільної затримки прямого/L2 RP і швидкої синхронізації стану. Джитер/втрати пакетів WAN викликають хронічні перезавантаження Standby або split-brain. Розміщуйте **пари HA SSO локально** у кожному ЦОД, а між майданчиками через WAN використовуйте **N+1** (Primary/Secondary/Tertiary).',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається з підключеними Wi-Fi клієнтами під час перемикання **HA SSO** порівняно з відмовою **N+1**?',
          a: 'У **HA SSO (`Standby Hot`)** тунелі CAPWAP AP, ключі DTLS і стани клієнтів уже синхронізовані, тож клієнти лишаються підключеними з непомітною затримкою. В **N+1** AP втрачають keepalive CAPWAP, знаходять/приєднуються до Secondary WLC і перебудовують тунелі/сесії — це займає десятки секунд із коротким відключенням.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи варто сліпо вмикати **AP Fallback** на головному WLC HQ у розпал робочого дня?',
          a: 'Не обовʼязково: якщо HQ підніметься об 11:00 ранку, автоматичний fallback спричинить шторм повторного підключення, скидаючи активні дзвінки/сканери на DR WLC. Багато компаній тримають fallback керованим через планове позапікове перенесення або задають довгі таймери утримання відновлення Primary.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План відмовостійкості HA SSO (RMI+RP) у двох ЦОД + N+1',
        objectives: ['Розподілити IP-адреси для WMI + RMI1 + RMI2', 'Скласти чеклист до і після перемикання'],
        steps: [
          'Виділіть IP управління у `/29` або `/24` для Active WMI (`192.0.2.10`), Chassis 1 RMI (`192.0.2.11`), Chassis 2 RMI (`192.0.2.12`) і DR N+1 (`198.51.100.10`).',
          'Задокументуйте 5 обовʼязкових перевірок перед перемиканням (`Standby Hot`, ідентичний IOS-XE, пінг шлюзу RMI, збережений конфіг, немає активного ISSU).',
          'Порівняйте очікуваний час простою для HA SSO проти відмови N+1.'
        ]
      }
    },
    {
      title: 'HA SSO (Active/Standby), RP vs osiągalność bramy RMI+RP, priorytet AP HA i projekt N+1',
      designBrief:
        'Zaprojektuj odporną na split-brain wysoką dostępność Catalyst 9800, porównując Stateful Switchover (HA SSO) z RP vs RMI+RP oraz geograficzny backup N+1 Secondary/Tertiary.',
      overview:
        'Catalyst 9800 **HA SSO** łączy dwa identyczne sprzętowe lub wirtualne kontrolery przez dedykowany **RP (Redundancy Port)**, aby Standby na gorąco synchronizował stan CAPWAP AP, sesje klientów i klucze DTLS — osiągając **przełączenie poniżej sekundy** bez rozłączania AP i klientów. Dodanie **RMI (Redundancy Management Interface) + RP** rozwiązuje detekcję split-brain przez niezależne pingowanie **bramy domyślnej**. Dla geograficznego DR między centrami danych łącz lokalny **HA SSO** z **N+1** Primary/Secondary/Tertiary.',
      keyConcepts: [
        {
          term: 'Para RP-Only vs RMI + RP',
          detail: '**RP-Only**: heartbeat wyłącznie po bezpośrednim kablu Redundancy Port (zerwanie kabla RP przy działających obu obudowach wywołuje **Split-Brain** — obie stają się Active!). **RMI+RP** (zalecany standard enterprise): przypisuje unikalne IP zarządzania w Wireless Management VLAN dla Active/Standby (`chassis 1` / `chassis 2`), umożliwiając **weryfikację bramy pingiem**, niezależny monitoring SSH/SNMP i **ochronę przed split-brain**.'
        },
        {
          term: 'Ścisłe wymagania wstępne HA SSO',
          detail: 'Oba kontrolery MUSZĄ być **identycznym modelem sprzętowym / rozmiarem C9800-CL**, mieć **identyczną wersję IOS-XE** (chyba że trwa wspierane ISSU), identyczne licencje/funkcje oraz mieścić się w **ścisłych limitach RTT** dla łącza RP (Cisco wymaga niskiego opóźnienia bezpośredniego L2 RP — typowo <80 ms / najlepiej ta sama szafa, nigdy rozciągnięte przez niestabilny WAN!).'
        },
        {
          term: 'Przełączenie N+1 i priorytet powrotu AP HA Fallback',
          detail: '**N+1** stawia zapasowy WLC w drugim budynku/DC. AP mają ustawione `Primary` (`WLC-HQ-SSO`), `Secondary` (`WLC-DR`), `Tertiary`. **W odróżnieniu od HA SSO** failover N+1 jest **bezstanowy (stateless AP rejoin)** (AP wykrywają awarię Primary po utracie heartbeatów CAPWAP i odtwarzają tunele + klientów na Secondary). Włączaj **AP Fallback** ostrożnie, by AP wracały czysto po ustabilizowaniu Primary.'
        }
      ],
      architectureDetails: [
        'Logika przetrwania split-brain (`RMI+RP`): gdy kabel RP zostanie przerwany przy działających obu węzłach, oba sprawdzają **osiągalność bramy domyślnej przez RMI** (oraz RMI peera). Tylko strona z działającą łącznością zachowuje rolę Active; odizolowany peer restartuje się/przechodzi do Standby — unikając kolizji zduplikowanego IP WMI.',
        'Dyscyplina monitorowania i łatek: inaczej niż w RP-only (gdzie Standby jest nieosiągalny po IP), RMI pozwala niezależnie odpytywać SNMP/MDT/SSH na obu urządzeniach, wychwytując awarie zasilacza Standby, zużycie flash czy dryf wersji przed realnym failoverem.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie paruj kontrolerów HA SSO przez rozciągnięty L2 WAN z niestabilnymi opóźnieniami ani nie nadawaj identycznych IP RMI dla chassis 1 i chassis 2; błędna podsieć RMI/WMI może uwięzić oba urządzenia w `Recovery` lub awarii duplikatu IP `Active/Active`.',
        'Deterministyczny rollback: przy planowanym rozłączeniu/serwisie HA wyłączaj parę poleceniem `no redundancy` wyłącznie na odizolowanym węźle Standby (nigdy na obciążonym Active) po zapisaniu `show chassis` i `show redundancy`, a następnie sprawdź, że przełączniki uczą się tylko jednego MAC dla WMI.'
      ],
      cliTitles: [
        'Konfiguracja HA SSO z RMI+RP oraz priorytetem obudów (Simulated)',
        'Test kontrolowanego przełączenia HA i weryfikacja przypisania N+1 AP (Simulated)'
      ],
      expected:
        'Simulated evidence: `show chassis` pokazuje Chassis 1 `Active` i Chassis 2 `Standby Hot` z aktywnym `RMI + RP`; po `redundancy force-switchover` Chassis 2 przejmuje rolę `Active`, a liczba AP i klientów `RUN` pozostaje stabilna bez burzy resetów CAPWAP.',
      comparisonTable: {
        title: 'Porównanie trybów wysokiej dostępności Catalyst 9800',
        headers: ['Projekt HA', 'Szybkość przełączenia', 'Utrata sesji AP/klientów?', 'Separacja geograficzna', 'Koszt / dopasowanie sprzętu'],
        rows: [
          ['**HA SSO (tylko RP)**', 'Poniżej sekundy (Hot)', 'Minimalna/brak', 'Ta sama szafa / tylko DC', 'Identyczna para (ryzyko Split-Brain!)'],
          ['**HA SSO (RMI + RP)**', 'Poniżej sekundy (Hot)', 'Minimalna/brak', 'Ta sama szafa / DC o niskim RTT', 'Identyczna para (standard Enterprise)'],
          ['**N+1 (Primary/Sec)**', 'Dziesiątki sekund', 'Tak (CAPWAP rejoin)', 'Między DC / między regionami', 'Elastyczny model/liczba (niższy koszt)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jednostka Standby HA utknęła w **`Standby Cold`** lub **`Recovery Mode`** po restarcie',
          causes: [
            'Niezgodność wersji IOS-XE lub różny tryb rozruchu (`BUNDLE` vs `INSTALL`) między Chassis 1 i Chassis 2.',
            'RMI nie może pingować bramy domyślnej ani RMI peera (problem trunk VLAN/ACL).'
          ],
          resolution: ['Sprawdź `show version`, `show boot` i `show chassis rmi` na obu węzłach. Potwierdź identyczny pakiet IOS-XE `INSTALL` oraz osiągalną bramę przed ponownym parowaniem.']
        },
        {
          symptom: 'AP przełączyły się na zapasowy WLC DR `N+1` podczas awarii HQ i nie wracają po przywróceniu HQ',
          causes: ['**AP Fallback** wyłączony globalnie na WLC (`no ap fallback`) lub niezgodna nazwa/IP Primary WLC w AP Join Profile.'],
          resolution: ['Sprawdź `show ap name <ap> config general | include Primary|Fallback`. Włącz kontrolowany AP fallback (lub zaplanuj przeniesienie serwisowe), by AP wracały poza godzinami szczytu.']
        }
      ],
      interviewQA: [
        {
          q: 'Jaki konkretny problem rozwiązuje dodanie **RMI (Redundancy Management Interface)** w porównaniu do HA SSO wyłącznie na RP?',
          a: 'B1-B2: Zapobiega sytuacji, w której oba kontrolery uważają się za główne po przerwaniu kabla łączącego. Szczegóły Senior: W trybie **RMI+RP** Active i Standby mają osobne IP w VLAN-ie WMI (`192.0.2.11`/`.12`), aktywnie pingują bramę domyślną do arbitrażu split-brain i umożliwiają bezpośredni monitoring SSH/SNMP węzła Standby — eliminując ślepe awarie duplikatów IP `Active/Active`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nie można rozciągnąć jednej pary Catalyst 9800 **HA SSO** między Warszawą a Nowym Jorkiem?',
          a: 'HA SSO wymaga ultraniskich, stabilnych opóźnień bezpośredniego/L2 RP oraz szybkiej replikacji stanu. Jitter/straty pakietów WAN powodują chroniczne restarty Standby lub split-brain. Stawiaj **pary HA SSO lokalnie** w każdym DC, a między lokalizacjami przez WAN używaj **N+1** (Primary/Secondary/Tertiary).',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się z podłączonymi klientami Wi-Fi podczas przełączenia **HA SSO** względem failoveru **N+1**?',
          a: 'W **HA SSO (`Standby Hot`)** tunele CAPWAP AP, klucze DTLS i stany klientów są już zsynchronizowane, więc klienci zostają połączeni z pomijalną przerwą. W **N+1** AP tracą heartbeaty CAPWAP, odkrywają/dołączają do Secondary WLC i odbudowują tunele/sesje — trwa to dziesiątki sekund z krótkim rozłączeniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy **AP Fallback** powinien być włączany bezwarunkowo na głównym WLC HQ w środku dnia roboczego?',
          a: 'Niekoniecznie: jeśli HQ wróci o 11:00, automatyczny fallback wywoła burzę ponownego dołączania, zrywając aktywne rozmowy/skanery na DR WLC. Wiele firm woli kontrolowany powrót w oknie pozaszczytowym lub długie timery stabilizacji Primary.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan HA SSO (RMI+RP) w dwóch DC + failover N+1',
        objectives: ['Zaplanuj adresację IP dla WMI + RMI1 + RMI2', 'Napisz listę kontrolną przed i po przełączeniu'],
        steps: [
          'Przydziel IP zarządzania w `/29` lub `/24` dla Active WMI (`192.0.2.10`), Chassis 1 RMI (`192.0.2.11`), Chassis 2 RMI (`192.0.2.12`) oraz DR N+1 (`198.51.100.10`).',
          'Udokumentuj 5 obowiązkowych sprawdzeń przed przełączeniem (`Standby Hot`, identyczny IOS-XE, ping bramy RMI, zapisana konfiguracja, brak aktywnego ISSU).',
          'Porównaj oczekiwany czas przestoju HA SSO vs failover N+1.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. c9800-ops-upgrades-issu-limits
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-upgrades-issu-limits',
    {
      title: 'Режим IOS-XE Install Mode, придатність до ISSU та обмеження 17.15 (дефекти й застереження Rolling AP Upgrade)',
      designBrief:
        'Спланувати безсюрпризне оновлення ПЗ Catalyst 9800 в режимі Install Mode (`install add/activate/commit`), оцінити обмеження шляхів ISSU (включно з задокументованими застереженнями ранньої 17.15) та уникнути підводних каменів Rolling AP Upgrade.',
      overview:
        'Життєвий цикл ПЗ Catalyst 9800 суворо віддає перевагу **Install Mode** (`packages.conf` + розпаковані `.pkg`-файли) перед застарілим Bundle Mode (`.bin`). На парах HA SSO **ISSU** обіцяє оновлення без простою — **ОДНАК** Cisco явно документує критичні **обмеження ISSU** (жодних стрибків між мажорними гілками, жодних даунгрейдів, жодних переходів LDPE↔NPE, жодних змін конфігурації під час ISSU) і застереження ранніх збірок **17.15.x** (дефекти `CSCws35670`, `CSCwr15775`, `CSCws19380`, виправлені у `17.15.5+`). Інженери Principal завжди перевіряють точні Release Notes і тримають напоготові безпечну альтернативу **N+1 Rolling Upgrade**.',
      keyConcepts: [
        {
          term: 'Install Mode (`add -> activate -> commit`) проти Bundle Mode',
          detail: '**Install Mode** розпаковує `.bin` у підпакети `.pkg`, керовані `bootflash:packages.conf`: швидше завантаження, менший обсяг RAM, **обовʼязковий для ISSU та SMU/APSP**. Обовʼязково виконуйте **`install commit`** після перевірки стабільності — інакше наступне перезавантаження автоматично відкотиться на стару версію!'
        },
        {
          term: 'Обмеження ISSU та застереження ранньої 17.15',
          detail: 'Вимагає HA SSO (`Standby Hot`) + Install Mode + **підтримуваної матриці шляхів** (немає `16.x -> 17.x`, **немає ISSU downgrade**, немає `.s` ES образів, немає LDPE↔NPE, **нуль змін конфігурації** під час ISSU). Критично: Cisco попередила про ранні збірки 17.15 у дефектах **CSCws35670 / CSCwr15775 / CSCws19380**, радячи уникати ISSU на уражених шляхах (виправлено в **17.15.5+**); завжди перевіряйте Release Notes цільової збірки!'
        },
        {
          term: 'Застереження Rolling AP Upgrade (`percentage` і RF-покриття)',
          detail: 'Поетапне оновлення AP (`ap image site-filter` / `ap image upgrade-percentage` 15–25%) перезавантажує групи AP послідовно. **Застереження**: AP не гарантують миттєвого ідеального підсилення потужності сусідами RRM — складські проїзди або одно-AP комірки філій УСЕ ОДНО отримують короткі локальні «мертві зони», коли їхня єдина AP перезавантажується.'
        }
      ],
      architectureDetails: [
        'Перевірка flash і проміжних кроків у 17.15+: починаючи з `17.15.1+`, контролерні пакети перевищують ~1,5 GB. Пряме оновлення з набагато старіших гілок (наприклад, `17.9.x` або `17.11.x`) може вимагати очищення старих пакетів `bootflash:` (`install remove inactive`) і проходження через проміжний реліз (наприклад, `17.12.x`) згідно з Cisco Release Notes.',
        'Перевірка сумісності й зовнішніх залежностей: перед плануванням оновлення звірте матрицю сумісності для Catalyst Center, Cisco ISE, моделей AP (особливо EoL AP, вилучених із нових гілок) та активних SMU/APSP — видаліть несумісні патчі до активації.',
        'Передумова та попередження про ризик: НІКОЛИ не виконуйте `write memory`, зміни тегів або пуш конфігурації з Catalyst Center, поки транзакція **ISSU** перебуває у стані `In Progress`. Завжди збирайте `show tech-support wireless`, зберігайте копію конфігурації поза пристроєм і перевіряйте `free bootflash:` (>3 GB безпечного запасу) на **ОБОХ** вузлах Active і Standby.',
        'Детермінований відкат: до `install commit` команди **`install abort issu`** / **`install rollback to committed`** чисто повертають до попереднього зафіксованого набору пакетів! Після commit відкат вимагає традиційного холодного вікна `install`-даунгрейду (даунгрейд через ISSU суворо не підтримується).'
      ],
      cliTitles: [
        'Стандартний чистий процес оновлення в режимі IOS-XE Install Mode (Simulated)',
        '3-кроковий процес ISSU та перевірки Abort/Status (спершу звірте Release Notes!)'
      ],
      expected:
        'Simulated evidence: `show install summary` підтверджує чистий перехід `C9800-80` на `packages.conf` `17.15.05` (`C` = Committed); `show redundancy states` підтверджує `Active`/`Standby Hot` після витримки без завислих незакомічених пакетів.',
      comparisonTable: {
        title: 'Порівняння методів оновлення Catalyst 9800',
        headers: ['Метод', 'Простій контролера', 'Підтримує даунгрейд?', 'Головна вимога / застереження'],
        rows: [
          ['**Install Mode холодне перезавантаження**', '5–15 хв WLC + AP', 'Так (холодний reload)', 'Найчистіший відкат; скидає AP без predownload'],
          ['**ISSU (HA SSO)**', 'Майже безпростійний WLC', '**НІ** (суворо не підтримується)', 'Матриця шляхів + оминати баги ранньої 17.15 (фікс `17.15.5+`)'],
          ['**N+1 Rolling Upgrade**', 'Мінімальний (похвильово)', 'Так (на резервний вузол)', 'Потрібен запасний/DR WLC + predownload AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після нічного перезавантаження слідом за оновленням C9800 знову завантажується на СТАРУ версію IOS-XE',
          causes: ['Оператор виконав `install add ... activate` (або `activate issu`) і забув запустити **`install commit`** до завершення таймера відкату чи наступного перезавантаження.'],
          resolution: ['Перевірте `show install summary` (`U` = Uncommitted проти `C` = Committed). Завжди завершуйте `install commit` після підтвердження підключення AP, SSID та стану клієнтів.']
        },
        {
          symptom: 'GUI не відповідає, зламаний NETCONF або зник 802.11be SSID одразу після ISSU на ранню збірку `17.15.x`',
          causes: ['Відоме сімейство дефектів ISSU ранньої `17.15` (`CSCws35670` / `CSCwr15775` / `CSCws19380` до `17.15.5`).'],
          resolution: ['Не виконуйте подальші кроки ISSU; зберіть `show tech-support wireless`, перевірте Cisco Bug Search Tool для вашої точної збірки, виконайте abort якщо незакомічено, або заплануйте холодне перезавантаження / виправлений реліз (`17.15.5+`).']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco радила уникати ISSU на окремих ранніх шляхах **IOS-XE 17.15**, і яка безпечніша альтернатива існує?',
          a: 'B1-B2: Баги в ранній 17.15 могли зламати GUI контролера або зупинити трансляцію Wi-Fi SSID після живого оновлення. Детально (Senior): Дефекти **`CSCws35670`, `CSCwr15775` та `CSCws19380`** впливали на ISSU у ранніх збірках 17.15 (виправлено починаючи з **`17.15.5`**). Завжди спершу перевіряйте матриці точних збірок — і за наявності застережень обирайте **N+1 Rolling Upgrade** або холодне вікно Install Mode.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можна виконати **ISSU downgrade** на парі Catalyst 9800 HA SSO, якщо нова функція зламала продакшн через 2 тижні?',
          a: 'Ні. Даунгрейди через ISSU **суворо не підтримуються**. Відкат через `install abort issu` працює лише поки оновлення **не закомічене**. Після виконання `install commit` повернення на старіший код потребує стандартного холодного вікна обслуговування.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Catalyst 9800 у корпоративній експлуатації мусить працювати в **Install Mode**, а не в **Bundle Mode**?',
          a: 'Install Mode (`packages.conf`) швидше завантажується, споживає менше RAM (вантажаться лише потрібні підпакети) і є **обовʼязковим** для ISSU, SMU (Software Maintenance Updates) та AP Service Packs (APSP).',
          difficulty: 'Senior'
        },
        {
          q: 'Яке поширене хибне уявлення ламає **Rolling AP Upgrades** у малих комірках філій або вузьких проїздах складу?',
          a: 'Адміністратори припускають, що 20% поетапного перезавантаження AP гарантує нульовий розрив клієнтів. У приміщеннях з однією AP або на краю RF-покриття без щільного перекриття сусідів перезавантаження цієї AP усе одно створює короткий простій для привʼязаних до неї клієнтів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Чеклист Go/No-Go перед оновленням до IOS-XE 17.15.5',
        objectives: ['Перевірити застереження Release Notes і бюджет flash', 'Відпрацювати переходи `install commit` проти `abort`'],
        steps: [
          'Складіть таблицю Go/No-Go із 10 пунктів: Install Mode, `free bootflash:`, MD5, HA `Standby Hot`, NTP, бекапи та точні перевірки Bug Search.',
          'Порівняйте профілі ризику ISSU проти N+1 Rolling Upgrade для заводу 24x7 на 2 000 AP.',
          'Задокументуйте дерево рішень відкату до та після `install commit`.'
        ]
      }
    },
    {
      title: 'Tryb IOS-XE Install Mode, kwalifikacja do ISSU i ograniczenia 17.15 (defekty oraz uwagi Rolling AP Upgrade)',
      designBrief:
        'Zaplanuj bezproblemowe aktualizacje oprogramowania Catalyst 9800 w trybie Install Mode (`install add/activate/commit`), oceń ograniczenia ścieżek ISSU (w tym udokumentowane uwagi wczesnego 17.15) i unikaj pułapek Rolling AP Upgrade.',
      overview:
        'Cykl życia oprogramowania Catalyst 9800 wymaga trybu **Install Mode** (`packages.conf` + rozpakowane pliki `.pkg`) zamiast starszego Bundle Mode (`.bin`). Na parach HA SSO **ISSU** obiecuje aktualizację bez przestoju — **JEDNAK** Cisco jawnie dokumentuje krytyczne **ograniczenia ISSU** (brak skoków między głównymi gałęziami, brak downgrade’u, brak zmian LDPE↔NPE, zakaz edycji konfiguracji w trakcie ISSU) oraz uwagi wczesnych wydań **17.15.x** (defekty `CSCws35670`, `CSCwr15775`, `CSCws19380`, rozwiązane od `17.15.5+`). Inżynierowie Principal zawsze sprawdzają dokładne Release Notes i mają gotową bezpieczną alternatywę **N+1 Rolling Upgrade**.',
      keyConcepts: [
        {
          term: 'Install Mode (`add -> activate -> commit`) vs Bundle Mode',
          detail: '**Install Mode** rozpakowuje `.bin` do podpakietów `.pkg` zarządzanych przez `bootflash:packages.conf`: szybszy rozruch, mniej RAM, **obowiązkowy dla ISSU i SMU/APSP**. Pamiętaj o wykonaniu **`install commit`** po walidacji — inaczej kolejny restart automatycznie wróci do starej wersji!'
        },
        {
          term: 'Ograniczenia ISSU i uwagi wczesnego 17.15',
          detail: 'Wymaga HA SSO (`Standby Hot`) + Install Mode + **obsługiwanej macierzy ścieżek** (brak `16.x -> 17.x`, **brak downgrade ISSU**, brak obrazów `.s` ES, brak LDPE↔NPE, **zero zmian konfiguracji** w trakcie ISSU). Krytycznie: Cisco ostrzegło przed wczesnymi wydaniami 17.15 z powodu defektów **CSCws35670 / CSCwr15775 / CSCws19380**, zalecając unikanie ISSU na objętych ścieżkach (naprawione w **17.15.5+**); zawsze weryfikuj Release Notes docelowej wersji!'
        },
        {
          term: 'Ograniczenie Rolling AP Upgrade (`percentage` i pokrycie RF)',
          detail: 'Etapowa aktualizacja AP (`ap image site-filter` / `ap image upgrade-percentage` 15–25%) restartuje grupy AP kolejno. **Uwaga**: AP nie gwarantują natychmiastowego idealnego podbicia mocy przez sąsiednie RRM — alejki magazynowe lub szafy oddziałowe z pojedynczym AP NADAL doświadczają krótkich lokalnych martwych stref podczas restartu jedynego AP.'
        }
      ],
      architectureDetails: [
        'Sprawdzenie flash i wersji pośrednich w 17.15+: od `17.15.1+` pakiety kontrolera przekraczają ~1,5 GB. Bezpośrednia aktualizacja ze znacznie starszych gałęzi (np. `17.9.x` lub `17.11.x`) może wymagać oczyszczenia starych pakietów `bootflash:` (`install remove inactive`) i przejścia przez wydanie pośrednie (np. `17.12.x`) zgodnie z Release Notes Cisco.',
        'Weryfikacja zgodności i zależności zewnętrznych: przed planowaniem aktualizacji sprawdź macierz zgodności dla Catalyst Center, Cisco ISE, modeli AP (zwłaszcza AP EoL usuniętych z nowszych gałęzi) i aktywnych SMU/APSP — usuń niezgodne łatki przed aktywacją.',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIGDY nie uruchamiaj `write memory`, zmian tagów ani wypchnięć z Catalyst Center podczas transakcji **ISSU** w stanie `In Progress`. Zawsze zbierz `show tech-support wireless`, zapisz backup konfiguracji poza urządzeniem i sprawdź `free bootflash:` (>3 GB zapasu) na **OBU** węzłach Active i Standby.',
        'Deterministyczny rollback: przed `install commit` polecenia **`install abort issu`** / **`install rollback to committed`** czysto cofają do poprzedniego zatwierdzonego zestawu pakietów! Po commit powrót wymaga tradycyjnego zimnego okna downgrade `install` (downgrade przez ISSU jest całkowicie nieobsługiwany).'
      ],
      cliTitles: [
        'Standardowy czysty proces aktualizacji w trybie IOS-XE Install Mode (Simulated)',
        '3-etapowy proces ISSU i kontrole Abort/Status (najpierw sprawdź Release Notes!)'
      ],
      expected:
        'Simulated evidence: `show install summary` potwierdza czyste przejście `C9800-80` na `packages.conf` `17.15.05` (`C` = Committed); `show redundancy states` potwierdza `Active`/`Standby Hot` po okresie obserwacji bez wiszących niezatwierdzonych pakietów.',
      comparisonTable: {
        title: 'Porównanie metod aktualizacji Catalyst 9800',
        headers: ['Metoda', 'Przerwa kontrolera', 'Obsługuje downgrade?', 'Kluczowe wymaganie / uwaga'],
        rows: [
          ['**Install Mode zimny restart**', '5–15 min WLC + AP', 'Tak (zimny reload)', 'Najczystszy fallback; resetuje AP bez predownloadu'],
          ['**ISSU (HA SSO)**', 'Prawie bezprzerwowy WLC', '**NIE** (nieobsługiwane)', 'Macierz ścieżek + unikać błędów wczesnego 17.15 (fix `17.15.5+`)'],
          ['**N+1 Rolling Upgrade**', 'Minimalna (falowo)', 'Tak (do zapasowego węzła)', 'Wymaga zapasowego/DR WLC + predownloadu AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po nocnym restarcie następującym po aktualizacji C9800 ponownie startuje na STAREJ wersji IOS-XE',
          causes: ['Operator uruchomił `install add ... activate` (lub `activate issu`) i zapomniał wykonać **`install commit`** przed upływem timera rollbacku lub następnym restartem.'],
          resolution: ['Sprawdź `show install summary` (`U` = Uncommitted vs `C` = Committed). Zawsze wykonuj `install commit` po potwierdzeniu dołączenia AP, SSID i stanu klientów.']
        },
        {
          symptom: 'GUI nie odpowiada, NETCONF jest zepsuty lub brakuje SSID 802.11be natychmiast po ISSU do wczesnego `17.15.x`',
          causes: ['Znana rodzina defektów ISSU wczesnego `17.15` (`CSCws35670` / `CSCwr15775` / `CSCws19380` przed `17.15.5`).'],
          resolution: ['Przerwij dalsze kroki ISSU; zbierz `show tech-support wireless`, sprawdź Cisco Bug Search Tool dla dokładnej wersji, wykonaj abort jeśli niezatwierdzone lub zaplanuj zimny restart / naprawione wydanie (`17.15.5+`).']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco odradzało ISSU na wybranych wczesnych ścieżkach **IOS-XE 17.15** i jaka bezpieczniejsza alternatywa istnieje?',
          a: 'B1-B2: Błędy we wczesnym 17.15 mogły zepsuć GUI kontrolera lub zatrzymać rozgłaszanie SSID po aktualizacji na żywo. Szczegóły Senior: Defekty **`CSCws35670`, `CSCwr15775` oraz `CSCws19380`** dotykały ISSU we wczesnych wydaniach 17.15 (naprawione od **`17.15.5`**). Zawsze sprawdzaj macierz dla dokładnej wersji — a gdy występują zastrzeżenia, wybieraj **N+1 Rolling Upgrade** lub zimne okno Install Mode.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy można wykonać **ISSU downgrade** na parze Catalyst 9800 HA SSO, jeśli nowa funkcja zepsuje produkcję po 2 tygodniach?',
          a: 'Nie. Downgrade przez ISSU jest **całkowicie nieobsługiwany**. Cofnięcie przez `install abort issu` działa tylko, dopóki aktualizacja jest **niezatwierdzona**. Po wykonaniu `install commit` powrót do starszego kodu wymaga standardowego zimnego okna serwisowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Catalyst 9800 w sieciach enterprise musi działać w **Install Mode**, a nie w **Bundle Mode**?',
          a: 'Install Mode (`packages.conf`) startuje szybciej, zużywa mniej RAM (ładuje tylko wymagane podpakiety) i jest **obowiązkowy** dla ISSU, SMU (Software Maintenance Updates) oraz AP Service Packs (APSP).',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie częste nieporozumienie psuje **Rolling AP Upgrades** w małych oddziałach lub wąskich alejkach magazynowych?',
          a: 'Administratorzy zakładają, że etapowy restart 20% AP oznacza zero rozłączeń. W pomieszczeniach z jednym AP lub na krawędzi pokrycia RF bez gęstego nakładania sąsiadów restart tego AP nadal powoduje krótką przerwę dla przypiętych do niego klientów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Lista kontrolna Go/No-Go przed aktualizacją do IOS-XE 17.15.5',
        objectives: ['Zweryfikuj uwagi Release Notes i budżet flash', 'Przećwicz przejścia stanów `install commit` vs `abort`'],
        steps: [
          'Przygotuj 10-punktową tabelę Go/No-Go: Install Mode, `free bootflash:`, MD5, HA `Standby Hot`, NTP, kopie zapasowe oraz dokładne sprawdzenia Bug Search.',
          'Porównaj profil ryzyka ISSU vs N+1 Rolling Upgrade dla fabryki 24x7 mającej 2 000 AP.',
          'Udokumentuj drzewo decyzji wycofania przed i po `install commit`.'
        ]
      }
    }
  );

  // =========================================================================
  // 17. c9800-ops-ap-predownload-flex-eff
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-ap-predownload-flex-eff',
    {
      title: 'Передзавантаження образу AP, FlexConnect Efficient Image Upgrade (Primary AP TFTP/HTTPS Relay) і тротлінг',
      designBrief:
        'Скоротити вікна обслуговування Wi-Fi з годин до хвилин за допомогою передзавантаження образів AP, FlexConnect Efficient Image Upgrade (1 Primary AP завантажує через WAN і роздає локально по LAN) та поетапної заміни AP.',
      overview:
        'Оновлення 200 AP через WAN філії 10 Mbps **без передзавантаження** тягне 200 повних копій образу одночасно під час вікна обслуговування — забиваючи WAN і спалюючи години! **AP Image Predownload** тихо доставляє новий код у фоні за кілька днів наперед. На майданчиках FlexConnect **Efficient Image Upgrade** обирає **1 Primary AP на кожну модель AP на Flex-майданчику**, щоб завантажити образ один раз через WAN і роздати його сусіднім AP на швидкості LAN.',
      keyConcepts: [
        {
          term: 'Передзавантаження образу AP (`ap image predownload`)',
          detail: 'Завантажує підготовлений цільовий образ IOS-XE AP у вторинний розділ flash кожної AP, поки точки доступу нормально обслуговують клієнтів. У вікні обслуговування AP просто виконують **`swap` + перезавантаження** (~3–5 хв) замість завантаження через WAN!'
        },
        {
          term: 'FlexConnect Efficient Image Upgrade',
          detail: 'Усередині **Flex Profile** увімкнення Efficient Image Upgrade обирає **одну Primary AP на апаратну модель AP** на майданчику (наприклад, одну `C9120AXI`, одну `CW9166I`). Лише Primary качає образ через WAN; решта AP завантажують його по локальній гігабітній/mGig LAN через TFTP/CAPWAP-ретрансляцію з Primary AP — скорочуючи трафік WAN на **80–95%** на багато-AP філіях.'
        },
        {
          term: 'Обмеження WAN і паралельності (`ap image site-filter` / `upgrade-limit`)',
          detail: 'Ніколи не запускайте 2 000 AP одночасно на центральному C9800. Таргетуйте хвилі через **Site Tags** (`site-filter`) і обмежуйте максимальну кількість одночасних завантажень / ітерацій swap, щоб CPU, потоки TFTP/CAPWAP і QoS WAN філій залишалися здоровими.'
        }
      ],
      architectureDetails: [
        'Вимога локальної LAN для Efficient Image Upgrade: сусідні FlexConnect AP мусять мати доступ до **IP-адреси Primary AP** у локальному VLAN управління AP філії (`TFTP UDP 69` / динамічні порти ретрансляції залежно від збірки IOS-XE) — остерігайтеся **Private VLAN / Port Isolation**, які блокують боковий трафік AP-to-AP!',
        'Хореографія поетапної заміни: поєднання Efficient Image Upgrade зі ступеневими ітераціями (наприклад, перезавантаження по 20–25% AP за раз на Flex-майданчику) зберігає перекриття сусідніх AP у багато-AP офісах — хоча комірки з однією AP усе одно відчують короткий перезапуск.',
        'Передумова та попередження про ризик: перевіряйте вільний обсяг flash на AP перед передзавантаженням на старіших моделях (образи `17.15+` стали більшими). Запуск predownload **без** достатнього запасу лишає AP зі статусом `Predownload Failed — Insufficient Memory`.',
        'Детермінований відкат: команда `ap image predownload abort` чисто зупиняє активні фонові передачі без впливу на запущену робочу прошивку; якщо переключена AP не завантажить новий розділ, аварійний механізм AP повернеться на попередній активний розділ образу.'
      ],
      cliTitles: [
        'Увімкнення FlexConnect Efficient Image Upgrade у Flex Profile (Simulated)',
        'Запуск і моніторинг поетапного передзавантаження та заміни образів AP (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap image summary` показує, що 1 Primary `CW9166I` у `ST-BR-WAW-01` завантажує образ із C9800 один раз (`100% Completed`), після чого 19 сусідніх AP отримують його локально на швидкості LAN зі статусом `Predownloaded`, готовим до 4-хвилинного вікна swap.',
      comparisonTable: {
        title: 'Порівняння трафіку WAN при оновленні AP (приклад: 20 однакових AP на 1 філії)',
        headers: ['Стратегія оновлення', 'Передачі образу через WAN', 'Вплив на вікно обслуговування', 'Ключова передумова'],
        rows: [
          ['**Без predownload (наосліп)**', '20x повних образів під час вікна', 'Важкий (завал WAN + довгий простій)', 'Немає (антипатерн!)'],
          ['**Стандартний predownload**', '20x у фоні поза піком', 'Низький (~4 хв swap/reboot)', 'Перевірка flash AP + QoS WAN'],
          ['**Flex Efficient Upgrade**', '**1x на модель AP** у фоні', 'Мінімальний (~4 хв swap + на 95% менше WAN)', 'L2-доступність AP-to-AP у Mgmt VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Primary AP завершує predownload, але 15 сусідніх FlexConnect AP падають із `Secondary Download Timeout`',
          causes: [
            '**Port Isolation / Private VLAN / ACL** на портах комутатора в AP Management VLAN блокує локальний боковий трафік UDP/TFTP між AP.',
            'На філії змішані моделі AP (кожна окрема модель потребує власної Primary AP).'
          ],
          resolution: ['Перевірте L2-звʼязність усередині Mgmt VLAN AP філії (тимчасово приберіть `switchport protected`, якщо він блокує ретрансляцію) та звірте вибір Primary по моделях у `show ap image summary`.']
        },
        {
          symptom: 'Predownload зависає або забиває канал WAN центрального офісу в робочі години',
          causes: ['Запущено глобальний `ap image predownload` на всі 50 майданчиків одразу замість таргетованих хвиль `site-filter`.'],
          resolution: ['Виконайте `ap image predownload abort`, сформуйте регіональні хвилі `site-filter` (5–10 майданчиків/ніч) і заплануйте поза робочим часом із QoS-обмеженням на масовий CAPWAP.']
        }
      ],
      interviewQA: [
        {
          q: 'Як **FlexConnect Efficient Image Upgrade** зменшує навантаження на WAN на ~90% на віддаленому заводі з 20 AP?',
          a: 'B1-B2: Лише одна AP завантажує оновлення з головного офісу й локально ділиться файлом з усіма іншими AP. Детально (Senior): Для кожної окремої апаратної моделі AP у Flex Site Tag одна **Primary AP** забирає образ по WAN; усі сусідні AP цієї ж моделі завантажують його по локальній гігабітній/mGig LAN прямо з Primary AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо на філії 10 AP `C9120AXI` і 10 AP `CW9166I`, скільки передач образу через WAN відбудеться за Efficient Image Upgrade?',
          a: '**Дві** — по одній Primary AP на кожну унікальну апаратну модель (`1 x C9120AXI` + `1 x CW9166I`) завантажить свій образ по WAN і роздасть його локально 9 однаковим сусідам.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка функція безпеки порту комутатора випадково ламає FlexConnect Efficient Image Upgrade між сусідніми AP?',
          a: '**Port Isolation (`switchport protected`)**, ізольовані порти Private VLAN або суворі L2 ACL, що блокують боковий трафік TFTP/ретрансляції між AP в AP Management VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому вікно обслуговування все одно потрібне *навіть після того*, як `show ap image summary` показує 100% `Predownloaded`?',
          a: 'Predownload записує образ у неактивний розділ flash без простою. Активація нової прошивки все одно потребує **swap образу + перезавантаження** AP (~3–5 хв на AP, якщо не застосовано поетапне чергування з перекриттям).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Бюджет смуги WAN для оновлення AP (20 майданчиків)',
        objectives: ['Обчислити економію трафіку WAN для Efficient Upgrade проти сліпого режиму', 'Спланувати хвилі `site-filter`'],
        steps: [
          'Порахуйте загальний обсяг WAN для 20 AP x 2 моделі на 10 філіях з Efficient Upgrade і без нього (вважаючи умовний розмір образу ~80–120 MB).',
          'Підготуйте фрагмент Flex Profile `FP-BRANCH-EFF` з `efficient-upgrade enable`.',
          'Напишіть крок відкату/зупинки в runbook на випадок насичення WAN.'
        ]
      }
    },
    {
      title: 'Predownload obrazu AP, FlexConnect Efficient Image Upgrade (Primary AP TFTP/HTTPS Relay) i ograniczanie pasma',
      designBrief:
        'Skróć okna serwisowe Wi-Fi z godzin do minut dzięki wstępnemu pobieraniu obrazów AP, FlexConnect Efficient Image Upgrade (1 Primary AP pobiera po WAN i dystrybuuje lokalnie po LAN) oraz etapowej podmianie AP.',
      overview:
        'Aktualizacja 200 AP przez łącze WAN oddziału 10 Mbps **bez predownloadu** pobiera jednocześnie 200 pełnych obrazów w oknie serwisowym — wysycając WAN i pochłaniając godziny! **AP Image Predownload** po cichu dostarcza nowy kod w tle kilka dni wcześniej. W lokalizacjach FlexConnect **Efficient Image Upgrade** wybiera **1 Primary AP na model AP w lokalizacji Flex**, który pobiera obraz raz przez WAN i przekazuje go z prędkością LAN do sąsiednich AP.',
      keyConcepts: [
        {
          term: 'Wstępne pobieranie obrazu AP (`ap image predownload`)',
          detail: 'Pobiera docelowy obraz IOS-XE AP na zapasową partycję flash każdego AP, gdy punkty dostępowe normalnie obsługują klientów. W oknie serwisowym AP wykonują jedynie **`swap` + restart** (~3–5 min) zamiast pobierania przez WAN!'
        },
        {
          term: 'FlexConnect Efficient Image Upgrade',
          detail: 'Wewnątrz **Flex Profile** funkcja Efficient Image Upgrade wybiera **jeden Primary AP na model sprzętowy** w danej lokalizacji (np. jeden `C9120AXI`, jeden `CW9166I`). Tylko Primary pobiera obraz przez WAN; pozostałe AP pobierają go po lokalnej sieci Gigabit/mGig LAN przez przekaźnik TFTP/CAPWAP z Primary AP — zmniejszając ruch WAN o **80–95%** w oddziałach z wieloma AP.'
        },
        {
          term: 'Ograniczanie WAN i równoległości (`ap image site-filter` / `upgrade-limit`)',
          detail: 'Nigdy nie aktualizuj 2 000 AP naraz na głównym C9800. Kieruj fale przez **Site Tags** (`site-filter`) i ograniczaj równoległe pobierania / iteracje swap, by CPU, wątki TFTP/CAPWAP oraz QoS łączy WAN oddziałów pozostały zdrowe.'
        }
      ],
      architectureDetails: [
        'Wymaganie lokalnej LAN dla Efficient Image Upgrade: sąsiednie AP FlexConnect muszą osiągać **IP Primary AP** w oddziałowym VLAN-ie zarządzania AP (`TFTP UDP 69` / dynamiczne porty przekaźnika zależnie od wydania IOS-XE) — uważaj na **Private VLAN / Port Isolation**, które blokują ruch boczny AP-to-AP!',
        'Choreografia etapowej podmiany: połączenie Efficient Image Upgrade z falami restartów (np. 20–25% AP naraz na lokalizację Flex) zachowuje sąsiednie pokrycie w biurach z wieloma AP — choć szafy z pojedynczym AP nadal odnotują krótki restart.',
        'Warunek wstępny i ostrzeżenie o ryzyku: sprawdź wolną pamięć flash AP przed uruchomieniem predownloadu na starszych modelach (obrazy `17.15+` są większe). Predownload **bez** zapasu miejsca zostawi AP z błędem `Predownload Failed — Insufficient Memory`.',
        'Deterministyczny rollback: `ap image predownload abort` czysto zatrzymuje aktywne transfery w tle bez naruszania działającego firmware; jeśli przełączony AP nie uruchomi nowej partycji, mechanizm awaryjny AP wróci na poprzednią aktywną partycję.'
      ],
      cliTitles: [
        'Włączenie FlexConnect Efficient Image Upgrade w Flex Profile (Simulated)',
        'Uruchomienie i monitoring etapowego predownloadu oraz podmiany obrazów AP (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap image summary` pokazuje 1 Primary `CW9166I` w `ST-BR-WAW-01` pobierający obraz z C9800 jednokrotnie (`100% Completed`), po czym 19 sąsiednich AP pobiera go lokalnie po LAN ze statusem `Predownloaded`, gotowym na 4-minutowy swap.',
      comparisonTable: {
        title: 'Porównanie pasma WAN przy aktualizacji AP (przykład: 20 identycznych AP w 1 oddziale)',
        headers: ['Strategia aktualizacji', 'Transfery obrazu przez WAN', 'Wpływ na okno serwisowe', 'Kluczowy warunek wstępny'],
        rows: [
          ['**Brak predownloadu (w ciemno)**', '20x pełnych obrazów w oknie', 'Ciężki (zapchany WAN + długa przerwa)', 'Brak (antywzorzec!)'],
          ['**Standardowy predownload**', '20x w tle poza szczytem', 'Niski (~4 min swap/reboot)', 'Kontrola flash AP + QoS WAN'],
          ['**Flex Efficient Upgrade**', '**1x na model AP** w tle', 'Najniższy (~4 min swap + 95% mniej WAN)', 'Łączność L2 AP-to-AP w Mgmt VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Primary AP kończy predownload, lecz 15 sąsiednich AP FlexConnect zgłasza `Secondary Download Timeout`',
          causes: [
            '**Port Isolation / Private VLAN / ACL** na portach przełącznika w AP Management VLAN blokuje lokalny ruch UDP/TFTP między AP.',
            'Oddział ma mieszane modele AP (każdy model wymaga własnego Primary AP).'
          ],
          resolution: ['Sprawdź łączność L2 między AP w Mgmt VLAN oddziału (tymczasowo wyłącz `switchport protected`, jeśli blokuje przekaźnik) i zweryfikuj wybór Primary per model w `show ap image summary`.']
        },
        {
          symptom: 'Predownload zacina się lub wysyca łącze WAN w centrali w godzinach pracy',
          causes: ['Uruchomiono globalny `ap image predownload` dla wszystkich 50 lokalizacji naraz zamiast fal `site-filter`.'],
          resolution: ['Wykonaj `ap image predownload abort`, utwórz regionalne fale `site-filter` (5–10 lokalizacji/noc) i zaplanuj je poza godzinami szczytu z QoS na masowy ruch CAPWAP.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak **FlexConnect Efficient Image Upgrade** ogranicza ruch WAN o ~90% w zdalnej fabryce z 20 AP?',
          a: 'B1-B2: Tylko jeden AP pobiera aktualizację z centrali, a następnie dzieli się plikiem lokalnie ze wszystkimi pozostałymi AP. Szczegóły Senior: Dla każdego odrębnego modelu sprzętowego AP w Flex Site Tag jeden **Primary AP** pobiera obraz przez WAN; wszystkie sąsiednie AP tego samego modelu ściągają go po lokalnej sieci Gigabit/mGig LAN wprost z Primary AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli w oddziale jest 10 AP `C9120AXI` i 10 AP `CW9166I`, ile transferów obrazu przez WAN wykona Efficient Image Upgrade?',
          a: '**Dwa** — po jednym Primary AP na każdy odrębny model sprzętowy (`1 x C9120AXI` + `1 x CW9166I`) pobierze swój obraz przez WAN i rozpropaguje go lokalnie do 9 identycznych sąsiadów.',
          difficulty: 'Senior'
        },
        {
          q: 'Która funkcja bezpieczeństwa portu przełącznika przypadkowo psuje FlexConnect Efficient Image Upgrade między sąsiednimi AP?',
          a: '**Port Isolation (`switchport protected`)**, izolowane porty Private VLAN lub ścisłe L2 ACL blokujące boczny ruch TFTP/przekaźnika między AP w AP Management VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nadal potrzebujesz okna serwisowego *nawet wtedy*, gdy `show ap image summary` raportuje 100% `Predownloaded`?',
          a: 'Predownload zapisuje obraz na nieaktywnej partycji flash bez przerwy. Aktywacja nowego firmware nadal wymaga **podmiany obrazu + restartu** AP (~3–5 min na AP, chyba że rozłożysz ją falami z zachowaniem pokrycia).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet pasma WAN na aktualizację AP (20 lokalizacji)',
        objectives: ['Policz oszczędność transferu WAN dla Efficient Upgrade vs tryb ślepy', 'Zaplanuj harmonogram fal `site-filter`'],
        steps: [
          'Oblicz całkowity wolumen WAN dla 20 AP x 2 modele w 10 oddziałach z Efficient Upgrade oraz bez niego (przykładowy obraz ~80–120 MB).',
          'Przygotuj fragment Flex Profile `FP-BRANCH-EFF` z `efficient-upgrade enable`.',
          'Zapisz procedurę przerwania/powrotu w runbooku na wypadek wysycenia WAN.'
        ]
      }
    }
  );

  // =========================================================================
  // 18. c9800-ops-backups-licensing-telemetry
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-backups-licensing-telemetry',
    {
      title: 'Архівування і дрейф конфігурації, Smart Licensing (DNA Advantage/AIR) та потокова телеметрія gNMI/MDT',
      designBrief:
        'Автоматизувати резервні копії та виявлення дрейфу конфігурацій Catalyst 9800, керувати Smart Licensing (CSLU/SSM/On-Prem рівні DNA/AIR) і передавати телеметрію з низьким навантаженням CPU через gNMI / Model-Driven Telemetry (MDT) замість важкого SNMP-опитування.',
      overview:
        'Операційна зрілість на Catalyst 9800 тримається на трьох стовпах: **незмінюваному зовнішньому архівуванні конфігурацій і перевірці змін/дрейфу** (`archive` / Git / Catalyst Center), контролі відповідності **Smart Licensing Using Policy (SLUP)** (`AIR Network Advantage + DNA Advantage` проти Essentials) і заміні дорогих піків CPU від SNMP `GETBULK` на потоки YANG **Model-Driven Telemetry (MDT) / gNMI** (`Cisco-IOS-XE-wireless-*`).',
      keyConcepts: [
        {
          term: 'Архівування конфігурацій і контроль дрейфу',
          detail: 'Увімкніть `archive` в IOS-XE для надсилання знімків із міткою часу на кожен `write memory` (і за розкладом) по SFTP/HTTPS у Git/захищене сховище — а також порівнюйте активний running config із золотими шаблонами (теги `WLAN`/`Policy`/`Site`/`RF`), щоб виявляти несанкціоновані ручні правки CLI.'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP)',
          detail: 'Сучасний IOS-XE 17.15 постійно звітує про кількість AP через **SSM (Direct/Proxy)**, **CSLU (Smart Software Manager satellite)** або **SSM On-Prem** (ізольовані мережі). Ліцензії **ніколи раптово не вимикають AP** при невеликому перевищенні — відповідність будується на довірі/аудиті й розділяє **Network** (безстрокова базова OS) і **DNA** (підписка Assurance/AI Analytics).'
        },
        {
          term: 'Потокова телеметрія gNMI / MDT проти SNMP',
          detail: 'Опитування 2 000 AP / 30 000 клієнтів старим SNMP навантажує CPU `snmpd` і пропускає субхвилинні сплески. **MDT** (`NETCONF` / **gRPC `dial-out`** або **gNMI `dial-in`**) штовхає структуровані оновлення YANG JSON/GPB (`wireless-client-oper`, `wireless-access-point-oper`) напряму до **Catalyst Center**, **Telegraf/Prometheus/Grafana** чи SIEM.'
        }
      ],
      architectureDetails: [
        'Ліцензування в ізольованих/закритих мережах (air-gapped): заводи без прямого доступу до хмари Cisco розгортають локальний **SSM On-Prem** або **CSLU** у VLAN управління й вручну експортують звіти RUM (Resource Utilization Measurement) за графіком (часто вікна звітування 90 днів — звіряйте актуальну політику ліцензування Cisco).',
        'Гігієна підписок телеметрії: **не** підписуйтеся на `on-change` або 1-секундний інтервал для величезних таблиць `wireless-client-oper` на 30 000 клієнтах без лабораторного навантажувального тесту! Почніть із точкових сенсорів (стан AP join — `on-change`, лічильники клієнтів/радіо KPI — періодично `30s–60s`) і стежте за CPU `pubd`.',
        'Передумова та попередження про ризик: одночасний запуск агресивних 5-секундних MDT-підписок на кілька колекторів може різко підняти памʼять `pubd`/`confd` і сповільнити реакцію CLI/GUI.',
        'Детермінований відкат: чисто видаліть перевантажувальну підписку телеметрії командою `no telemetry ietf subscription <id>` і перевірте в `show telemetry ietf subscription all`, що застарілі отримувачі TCP/gRPC очистилися без впливу на Wi-Fi трафік.'
      ],
      cliTitles: [
        'Архівування конфігурації та аудит статусу Smart Licensing (Simulated)',
        'Потік Model-Driven Telemetry (MDT) Dial-Out до колектора (Simulated)'
      ],
      expected:
        'Simulated evidence: `archive` записує знімки з мітками часу до `sftp://192.0.2.50/backups/c9800/`; `show license summary` показує `AIR-DNA-A` / `Network Advantage` зі статусом `Authorized/In Use`; `show telemetry ietf subscription 101 detail` показує `Valid / Active`, надсилаючи стан AP кожні 60 секунд на `192.0.2.210:57500`.',
      comparisonTable: {
        title: 'Моніторинг C9800: опитування SNMP проти потокової телеметрії MDT/gNMI',
        headers: ['Критерій', 'Старе опитування SNMPv3', 'Телеметрія YANG MDT / gNMI'],
        rows: [
          ['**Модель даних**', 'Плоскі MIB OID (обходи опитування)', 'Структуровані ієрархічні моделі YANG'],
          ['**Вплив на CPU на масштабі**', 'Високий (піки `snmpd` на масових обходах)', 'Низький (push-потік за подіями або інтервалом)'],
          ['**Затримка / точність**', 'Сліпі зони опитування 5–15 хв', 'Точність подій `on-change` або 30–60с'],
          ['**Сучасна інтеграція**', 'Старі системи NMS', 'Catalyst Center, Telegraf, Prometheus, Grafana']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Статус Smart Licensing показує `Report Overdue` або `Unidentified` на ізольованому заводському C9800',
          causes: [
            'Фаєрвол блокує вихідний HTTPS `443` до `smartreceiver.cisco.com`, а локальний CSLU / SSM On-Prem не налаштовано.',
            'Зсув годинника NTP зриває рукостискання реєстрації TLS.'
          ],
          resolution: ['Перевірте `show license status`, спрямуйте `license smart transport cslu` на внутрішній CSLU/SSM On-Prem (або виконайте офлайн-експорт/завантаження звіту RUM) і перевірте синхронізацію NTP.']
        },
        {
          symptom: 'Отримувач MDT `192.0.2.210:57500` показує `Connecting / Disconnected`, метрики JSON/GPB не надходять',
          causes: [
            'Порт слухача gRPC заблоковано або є незбіг (`grpc-tcp` проти сертифіката `grpc-tls`).',
            'Помилковий синтаксис YANG XPath для схеми IOS-XE 17.15.'
          ],
          resolution: ['Перевірте причину помилки у `show telemetry ietf subscription 101 detail`, доступність TCP `57500` і звірте YANG XPath `Cisco-IOS-XE-wireless-*` із каталогом Cisco DevNet YANG.']
        }
      ],
      interviewQA: [
        {
          q: 'Якщо Catalyst 9800 втратить доступ в Інтернет і Smart Licensing покаже `Overdue`, чи відключаться раптово всі 2 000 AP?',
          a: 'B1-B2: Ні — бездротові ліцензії Cisco не вимикають продуктивні AP через невдалу перевірку. Детально (Senior): Smart Licensing Using Policy (**SLUP**) працює на моделі довіри/звітності (прямий SSM, локальний CSLU або ізольований SSM On-Prem з обміном RUM). Прострочена звітність викликає попередження/аудити комплаєнсу, а не жорстке відключення сервісу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери Principal обирають **потоки MDT / gNMI YANG** замість опитування SNMPv3 на контролері на 4 000 AP?',
          a: 'Обходи SNMP `GETBULK` по гігантських таблицях MIB клієнтів/AP навантажують CPU контролера і пропускають короткочасні збої join/roam між 5-хвилинними опитуваннями. Push-телеметрія YANG (`on-change` або періодично 30–60с) чисто передає структурований стан зі значно меншими витратами CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка операційна небезпека виникає при підписці `on-change` на всю таблицю `wireless-client-oper` на переповненому стадіоні?',
          a: 'Постійні зміни RSSI/SNR/лічильників байтів клієнтів генерують тисячі серіалізованих подій щосекунди — перевантажуючи `pubd`/конвеєр колектора та піднімаючи CPU контролера. Залиште `on-change` для дискретних подій (AP join/down), а для масових лічильників використовуйте обмежені періодичні інтервали (30–60с).',
          difficulty: 'Principal'
        },
        {
          q: 'Як `archive` + `log config` в IOS-XE доповнюють резервні копії Catalyst Center?',
          a: 'Кожен локальний CLI `write memory` одразу експортує зовнішній знімок із міткою часу для diff у SFTP/Git і логує точні рядки конфігурації у SIEM — гарантуючи швидке розслідування й відновлення, навіть якщо сам Catalyst Center перебуває на обслуговуванні.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Бюджет сенсорів телеметрії та план резервування в ізольованій мережі',
        objectives: ['Налаштувати архівування SFTP + аудит конфігів у syslog', 'Обрати безпечні періодичні проти `on-change` фільтри YANG'],
        steps: [
          'Увімкніть `archive` із `write-memory` на лабораторний SFTP `192.0.2.50`.',
          'Класифікуйте 4 бездротові сенсори (`AP state`, `Client count`, `RF utilization`, `Client byte counters`) на `on-change` проти `60s periodic`.',
          'Визначте транспорт Smart Licensing для підключених та ізольованих заводських майданчиків.'
        ]
      }
    },
    {
      title: 'Archiwizacja i dryf konfiguracji, Smart Licensing (DNA Advantage/AIR) oraz telemetria strumieniowa gNMI/MDT',
      designBrief:
        'Zautomatyzuj kopie zapasowe i wykrywanie dryfu konfiguracji Catalyst 9800, zarządzaj Smart Licensing (CSLU/SSM/On-Prem poziomy DNA/AIR) oraz zbieraj telemetrię o niskim obciążeniu CPU przez gNMI / Model-Driven Telemetry (MDT) zamiast ciężkiego odpytywania SNMP.',
      overview:
        'Dojrzałość operacyjna na Catalyst 9800 opiera się na trzech filarach: **niezmiennej zewnętrznej archiwizacji konfiguracji i sprawdzaniu dryfu** (`archive` / Git / Catalyst Center), kontroli zgodności **Smart Licensing Using Policy (SLUP)** (`AIR Network Advantage + DNA Advantage` vs Essentials) oraz zastąpieniu kosztownych skoków CPU z SNMP `GETBULK` strumieniami YANG **Model-Driven Telemetry (MDT) / gNMI** (`Cisco-IOS-XE-wireless-*`).',
      keyConcepts: [
        {
          term: 'Archiwizacja konfiguracji i nadzór nad dryfem',
          detail: 'Włącz `archive` w IOS-XE, by wysyłać migawki z czasem przy każdym `write memory` (oraz cyklicznie) przez SFTP/HTTPS do Gita/skarbca — a także porównuj bieżący running config ze złotymi szablonami (tagi `WLAN`/`Policy`/`Site`/`RF`), aby wyłapywać nieautoryzowane ręczne zmiany CLI.'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP)',
          detail: 'Nowoczesny IOS-XE 17.15 stale raportuje liczbę AP przez **SSM (Direct/Proxy)**, **CSLU (Smart Software Manager satellite)** albo **SSM On-Prem** (sieci odizolowane). Licencje **nigdy nagle nie wyłączają AP** przy drobnym przekroczeniu — zgodność działa w modelu zaufania/audytu i rozdziela **Network** (wieczysty bazowy OS) od **DNA** (subskrypcja Assurance/AI Analytics).'
        },
        {
          term: 'Telemetria strumieniowa gNMI / MDT vs SNMP',
          detail: 'Odpytywanie 2 000 AP / 30 000 klientów starszym SNMP obciąża CPU `snmpd` i gubi krótkie skoki. **MDT** (`NETCONF` / **gRPC `dial-out`** lub **gNMI `dial-in`**) wypycha ustrukturyzowane aktualizacje YANG JSON/GPB (`wireless-client-oper`, `wireless-access-point-oper`) wprost do **Catalyst Center**, **Telegraf/Prometheus/Grafana** czy SIEM.'
        }
      ],
      architectureDetails: [
        'Licencjonowanie w sieciach odizolowanych (air-gapped): fabryki bez bezpośredniego wyjścia do chmury Cisco wdrażają lokalny **SSM On-Prem** lub **CSLU** w VLAN-ie zarządzania i ręcznie eksportują raporty RUM (Resource Utilization Measurement) według harmonogramu (często okna 90-dniowe — sprawdzaj aktualną politykę licencyjną Cisco).',
        'Higiena subskrypcji telemetrii: **nie** subskrybuj `on-change` ani 1-sekundowego interwału dla ogromnych tabel `wireless-client-oper` na 30 000 klientach bez testów obciążeniowych! Zacznij od punktowych sensorów (stan AP join — `on-change`, liczniki klientów/KPI radiowe — okresowo `30s–60s`) i obserwuj CPU `pubd`.',
        'Warunek wstępny i ostrzeżenie o ryzyku: jednoczesne uruchomienie agresywnych 5-sekundowych subskrypcji MDT do wielu kolektorów może podnieść zużycie pamięci `pubd`/`confd` i opóźnić responsywność CLI/GUI.',
        'Deterministyczny rollback: usuń nadmierną subskrypcję telemetrii poleceniem `no telemetry ietf subscription <id>` i upewnij się w `show telemetry ietf subscription all`, że stare połączenia TCP/gRPC zniknęły bez wpływu na ruch Wi-Fi.'
      ],
      cliTitles: [
        'Archiwizacja konfiguracji i audyt statusu Smart Licensing (Simulated)',
        'Strumień Model-Driven Telemetry (MDT) Dial-Out do kolektora (Simulated)'
      ],
      expected:
        'Simulated evidence: `archive` zapisuje migawki z czasem w `sftp://192.0.2.50/backups/c9800/`; `show license summary` pokazuje `AIR-DNA-A` / `Network Advantage` jako `Authorized/In Use`; `show telemetry ietf subscription 101 detail` raportuje `Valid / Active`, wysyłając stan AP co 60 sekund na `192.0.2.210:57500`.',
      comparisonTable: {
        title: 'Monitorowanie C9800: odpytywanie SNMP vs telemetria strumieniowa MDT/gNMI',
        headers: ['Wymiar', 'Starsze odpytywanie SNMPv3', 'Telemetria YANG MDT / gNMI'],
        rows: [
          ['**Model danych**', 'Płaskie MIB OID (pętle odpytywania)', 'Ustrukturyzowane hierarchiczne modele YANG'],
          ['**Wpływ na CPU w skali**', 'Wysoki (skoki `snmpd` przy masowych odczytach)', 'Niski (wypychanie zdarzeń lub okresowe)'],
          ['**Opóźnienie / wierność**', 'Ślepe punkty co 5–15 min', 'Dokładność zdarzeń `on-change` lub 30–60s'],
          ['**Nowoczesna integracja**', 'Starsze narzędzia NMS', 'Catalyst Center, Telegraf, Prometheus, Grafana']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Status Smart Licensing pokazuje `Report Overdue` lub `Unidentified` na odizolowanym fabrycznym C9800',
          causes: [
            'Zapora blokuje wychodzący HTTPS `443` do `smartreceiver.cisco.com`, a brakuje konfiguracji lokalnego CSLU / SSM On-Prem.',
            'Rozjazd zegara NTP psuje uzgodnienie rejestracji TLS.'
          ],
          resolution: ['Sprawdź `show license status`, wskaż `license smart transport cslu` na wewnętrzny CSLU/SSM On-Prem (lub wykonaj offline eksport/import raportu RUM) i zweryfikuj synchronizację NTP.']
        },
        {
          symptom: 'Odbiornik MDT `192.0.2.210:57500` pokazuje `Connecting / Disconnected` przy zerowym napływie metryk JSON/GPB',
          causes: [
            'Port nasłuchu gRPC zablokowany lub niezgodność (`grpc-tcp` vs certyfikat `grpc-tls`).',
            'Błędna ścieżka YANG XPath dla schematu IOS-XE 17.15.'
          ],
          resolution: ['Zweryfikuj powód błędu w `show telemetry ietf subscription 101 detail`, zasięg TCP `57500` i sprawdź YANG XPath `Cisco-IOS-XE-wireless-*` w katalogu Cisco DevNet YANG.']
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli Catalyst 9800 straci Internet i Smart Licensing zgłosi `Overdue`, czy wszystkie 2 000 AP nagle się rozłączy?',
          a: 'B1-B2: Nie — licencje bezprzewodowe Cisco nie wyłączają produkcyjnych AP po nieudanym sprawdzeniu. Szczegóły Senior: Smart Licensing Using Policy (**SLUP**) działa w oparciu o zaufanie i raportowanie (bezpośredni SSM, lokalny CSLU lub odizolowany SSM On-Prem z wymianą RUM). Zaległy raport wywołuje ostrzeżenia audytowe, a nie odcięcie usługi.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynierowie Principal wybierają **strumienie MDT / gNMI YANG** zamiast odpytywania SNMPv3 na kontrolerze 4 000 AP?',
          a: 'Odpytywania SNMP `GETBULK` na wielkich tabelach MIB klientów/AP obciążają CPU kontrolera i gubią krótkotrwałe błędy join/roam między 5-minutowymi cyklami. Wypychana telemetria YANG (`on-change` lub cykliczne 30–60s) przekazuje ustrukturyzowany stan znacznie niższym kosztem CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie zagrożenie operacyjne niesie subskrypcja `on-change` dla całej tabeli `wireless-client-oper` na pełnym stadionie?',
          a: 'Ciągłe zmiany RSSI/SNR/bajtów klientów wysyłają tysiące serializowanych zdarzeń na sekundę — zalewając `pubd`/kolektor i windując CPU kontrolera. Zarezerwuj `on-change` dla zdarzeń dyskretnych (AP join/down), a dla masowych liczników użyj ograniczonych interwałów okresowych (30–60s).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak `archive` + `log config` w IOS-XE uzupełniają kopie zapasowe z Catalyst Center?',
          a: 'Każde lokalne `write memory` natychmiast wysyła zewnętrzną migawkę z czasem do porównań w SFTP/Git oraz loguje dokładne linie konfiguracji do SIEM — gwarantując szybką analizę i odzyskanie nawet podczas prac na samym Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet sensorów telemetrii i plan kopii w sieci odizolowanej',
        objectives: ['Zaprojektuj archiwizację SFTP + audyt zmian w syslog', 'Wybierz bezpieczne filtry YANG okresowe vs `on-change`'],
        steps: [
          'Włącz `archive` z `write-memory` kierowanym na laboratoryjny SFTP `192.0.2.50`.',
          'Podziel 4 sensory bezprzewodowe (`AP state`, `Client count`, `RF utilization`, `Client byte counters`) na `on-change` vs `60s periodic`.',
          'Określ transport Smart Licensing dla lokalizacji podłączonych i odizolowanych (air-gapped).'
        ]
      }
    }
  );

  // =========================================================================
  // 19. c9800-ops-catc-assurance-wireless
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-catc-assurance-wireless',
    {
      title: 'Catalyst Center Assurance Wireless: Client 360, захоплення iCAP, RF Health і розбивка часу підключення',
      designBrief:
        'Працювати з конвеєрами телеметрії Cisco Catalyst Center Assurance для контролерів C9800 — використовуючи розбивку часу онбордингу Client 360, ліміти слотів Intelligent Capture (iCAP), оцінки RF Health і кореляцію ISE.',
      overview:
        'Ручні перевірки CLI показують лише *поточний* зріз, тоді як **Cisco Catalyst Center Assurance** безперервно споживає **потокову телеметрію C9800 + pxGrid/Syslog ISE + Intelligent Capture (iCAP)** для реконструкції *історичних* інцидентів (`Що / Коли / Чому / Вплив`). **Client 360** розкладає кожну спробу підключення на мілісекунди **Association -> AAA/EAP -> DHCP -> DNS** — виявляючи плаваючі збої роумінгу й онбордингу через дні після того, як користувач залишив офіс.',
      keyConcepts: [
        {
          term: 'Розбивка часу онбордингу Client 360',
          detail: 'Ділить загальну затримку підключення на точні етапи: **асоціація 802.11**, **автентифікація 802.1X/AAA** (напряму зіставлена з кодами відмов Cisco ISE за інтеграції), **оренда DHCP IP** та **резолвінг DNS**. Примітка: пороги оцінок здоровʼя різняться залежно від профілю майданчика — сприймайте їх як орієнтири тріажу, а не універсальні SLA!'
        },
        {
          term: 'Intelligent Capture (iCAP) і захоплення пакетів онбордингу',
          detail: 'Транслює **службові кадри 802.11 mgmt/auth/DHCP** плюс **5-секундні RF-знімки** прямо з C9800/AP у `Client 360 -> Intelligent Capture`. **Ліміти платформи**: контролери обмежують одночасний розподіл **часових слотів захоплення** (до ~16 слотів глобально залежно від релізу; охоплюючи до 3 WLC для трасування роумінгу).'
        },
        {
          term: 'RF Health і конвеєр телеметрії Assurance',
          detail: 'Агрегує по кожному радіо **Channel Utilization**, **Interference**, **Noise Floor**, **Retry/Error Rates** та **Client Coverage** по поверхах/будівлях за 14/30-денними вікнами — допомагаючи знаходити шумні події CleanAir або переповнені канали без ручного обходу кожного поверху.'
        }
      ],
      architectureDetails: [
        'Життєвий цикл iCAP: офіційна інструкція Cisco Assurance рекомендує **вимикати глобальні налаштування iCAP перед оновленням контролерів C9800 або перевстановленням Catalyst Center**, а потім вмикати їх знову після оновлення, щоб уникнути завислих підписок телеметрії чи зупинок захоплення.',
        'Чесність щодо оцінок здоровʼя та порогів: стандартні бали Catalyst Center Assurance (`Healthy 8–10`, `Fair 4–7`, `Poor 1–3`) спираються на загальні евристичні припущення. Промислові сканери на старому 2.4 GHz або періодичний IoT здатні спотворити середні показники поверху — завжди адаптуйте правила проблем/профілі клієнтів перед звітуванням SLA керівництву!',
        'Передумова та попередження про ризик: безперервне глобальне ввімкнення **повного/аномального захоплення iCAP** на десятках завантажених AP підвищує навантаження площини керування/телеметрії AP і швидше заповнює диск Assurance на Catalyst Center.',
        'Детермінований відкат: зупиняйте зайві сесії iCAP через `Assurance -> Intelligent Capture -> Settings` (вимкнення перемикача на клієнта/AP/глобально) і перевіряйте в `show telemetry ietf subscription all` на C9800, що завислі потоки Assurance зникли.'
      ],
      cliTitles: [
        'Перевірка потоків телеметрії C9800, що живлять Catalyst Center Assurance (Simulated)',
        'Аудит передумов Wireless Assurance: NTP, ISE pxGrid і trustpoint (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless icap subscription summary` підтверджує активне точкове захоплення онбордингу в межах бюджету 16 слотів, тоді як `Client 360` корелює Association (`28 ms`), ISE 802.1X (`140 ms`) і DHCP (`2,450 ms` сплеск -> позначено затримку DHCP relay!) без жодних вигаданих живих даних.',
      comparisonTable: {
        title: 'Інструменти видимості C9800: коли який застосовувати',
        headers: ['Інструмент', 'Найкраще для', 'Історичне вікно?', 'Обмеження'],
        rows: [
          ['**Catalyst Center Client 360**', 'Розбивка часу онбордингу, історичний тріаж скарг', 'Так (дні/тижні)', 'Потрібен справний конвеєр MDT/ISE/NTP'],
          ['**iCAP (Onboarding PCAP)**', 'Періодичні аномалії 802.11 mgmt / EAP / DHCP', 'Запланований/живий PCAP', 'Ліміт слотів (~16 глобально); вимикати до оновлення'],
          ['**C9800 `ra-trace` (Тема 20)**', 'Детальна криміналістика дебагів IOS-XE у реальному часі', 'Короткий буфер Always-On', 'Не бачить недекодовані фізичні повтори RF'],
          ['**Режим AP Sniffer (Тема 5)**', 'Справжній сирий RF-ефір, MCS, retry, колізії NAV', 'Лише живе захоплення', '1 канал/радіо; виводить AP з обслуговування клієнтів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Client 360 показує справні метрики RF/AP, але **порожні або відсутні причини відмов автентифікації ISE**',
          causes: [
            'Інтеграція Catalyst Center <-> Cisco ISE **pxGrid / ERS** упала або має протермінований сертифікат.',
            'Годинник NTP на C9800 розійшовся >5 секунд відносно ISE/Catalyst Center, зриваючи кореляцію часової шкали.'
          ],
          resolution: ['Перевірте в Catalyst Center `System -> Settings -> External Services -> Authentication and Policy Servers` (`Active`), перевірте `show ntp status` на C9800/ISE/CatC і сертифікати вузла pxGrid.']
        },
        {
          symptom: 'Заплановане **захоплення онбордингу iCAP** не стартує для VIP-користувача зі скаргами на ранкові обриви',
          causes: ['Контролер вичерпав ліміт одночасних часових слотів iCAP (~16 активних слотів) через забуті лабораторні/діагностичні захоплення.'],
          resolution: ['Перевірте активні задачі захоплення в Assurance `Intelligent Capture`, видаліть застарілі завершені/покинуті захоплення клієнтів, підтвердьте підтримку iCAP на AP в IOS-XE 17.15 і переплануйте суворо на цільовий MAC клієнта.']
        }
      ],
      interviewQA: [
        {
          q: 'Як **розбивка часу онбордингу Client 360** економить години, коли користувач каже «Wi-Fi гальмує щоранку»?',
          a: 'B1-B2: Вона ділить час входу на етапи, тож одразу видно, що саме гальмує — Wi-Fi, логін чи отримання IP. Детально (Senior): Замість звинувачувати RF, Client 360 окремо будує графіки затримок **Association -> AAA/EAP -> DHCP -> DNS**. Асоціація 40 ms у парі з кроком DHCP 4 000 ms миттєво вказує на комутатор/перевантаження DHCP relay, а не на розташування AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Cisco рекомендує **вимикати глобальний iCAP** перед оновленням контролерів Catalyst 9800?',
          a: 'Активні потоки телеметрії та підписки захоплення iCAP можуть залишитися завислими/осиротілими після перезавантажень контролера чи змін схем під час оновлень IOS-XE. Вимкнення глобального iCAP до оновлення та повторне ввімкнення після тримає конвеєри Assurance чистими.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому два поверхи можуть мати однакову проблему **RF Health Score**, але потребувати абсолютно різних інженерних рішень?',
          a: 'Оцінки Assurance спираються на евристичні бази. Оцінка `Poor`, викликана старими 2.4 GHz сканерами штрихкодів на низьких швидкостях на складі, є очікуваною фізикою обладнання — тоді як та сама низька оцінка в сучасному офісі з ноутбуками Wi-Fi 6E свідчить про реальні CCI, RRM churn чи поганий тюнінг потужності.',
          difficulty: 'Principal'
        },
        {
          q: 'Що обмежує максимальну кількість користувачів, яких можна одночасно захоплювати через **iCAP Onboarding Packet Capture**?',
          a: 'Бездротові контролери застосовують суворий **бюджет часових слотів** (зазвичай до 16 одночасних слотів глобально для активних/запланованих захоплень, охоплюючи до 3 WLC для роумінгу). Використовуйте точкові захоплення MAC замість цілих поверхів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Читання таймлайну Client 360 і політика гігієни iCAP',
        objectives: ['Визначити етап збою із синтетичного таймінгу онбордингу', 'Скласти чеклист iCAP перед оновленням'],
        steps: [
          'Проаналізуйте синтетичну розбивку Client 360: `Assoc=25ms | AAA=110ms | DHCP=6800ms | DNS=30ms` -> визначте відповідальну команду.',
          'Побудуйте SOP життєвого циклу iCAP (лише цільовий MAC, автозавершення, вимкнення перед оновленням C9800).',
          'Перевірте передумови синхронізації NTP, що повʼязують C9800, ISE та Catalyst Center.'
        ]
      }
    },
    {
      title: 'Catalyst Center Assurance Wireless: Client 360, zrzuty iCAP, RF Health i rozkład czasu onboardingu',
      designBrief:
        'Obsługuj potoki telemetrii Cisco Catalyst Center Assurance dla kontrolerów C9800 — wykorzystując rozkład czasu onboardingu Client 360, limity slotów Intelligent Capture (iCAP), oceny RF Health oraz korelację ISE.',
      overview:
        'Ręczne sprawdzenia CLI pokazują tylko *bieżący* stan, podczas gdy **Cisco Catalyst Center Assurance** ciągle przetwarza **telemetrię strumieniową C9800 + pxGrid/Syslog ISE + Intelligent Capture (iCAP)**, odtwarzając *historyczne* incydenty (`Co / Kiedy / Dlaczego / Wpływ`). **Client 360** rozbija każdą próbę połączenia na milisekundy **Association -> AAA/EAP -> DHCP -> DNS** — ujawniając sporadyczne błędy roamingu/onboardingu dni po zdarzeniu.',
      keyConcepts: [
        {
          term: 'Rozkład czasu onboardingu Client 360',
          detail: 'Rozdziela łączne opóźnienie połączenia na etapy: **asocjacja 802.11**, **uwierzytelnianie 802.1X/AAA** (bezpośrednio powiązane z kodami błędów Cisco ISE przy integracji), **dzierżawa DHCP IP** oraz **rozwiązywanie DNS**. Uwaga: progi ocen zdrowia zależą od profilu lokalizacji — traktuj je jako wskazówki do triażu, nie uniwersalne SLA!'
        },
        {
          term: 'Intelligent Capture (iCAP) i przechwytywanie pakietów onboardingu',
          detail: 'Przesyła **ramki 802.11 mgmt/auth/DHCP** oraz **5-sekundowe migawki RF** bezpośrednio z C9800/AP do `Client 360 -> Intelligent Capture`. **Limity platformy**: kontrolery ograniczają równoległe **sloty czasowe przechwytywania** (do ~16 slotów globalnie zależnie od wersji; zasięg do 3 WLC przy śledzeniu roamingu).'
        },
        {
          term: 'RF Health i potok telemetrii Assurance',
          detail: 'Agreguje dla każdego radia **Channel Utilization**, **Interference**, **Noise Floor**, **Retry/Error Rates** i **Client Coverage** w oknach 14/30-dniowych — pomagając wykrywać hałaśliwe zdarzenia CleanAir lub przeciążone kanały bez ręcznego obchodu każdego piętra.'
        }
      ],
      architectureDetails: [
        'Zalecenie cyklu życia iCAP: oficjalna dokumentacja Cisco Assurance zaleca **wyłączenie globalnego iCAP przed aktualizacją kontrolerów C9800 lub reinstalacją Catalyst Center**, a następnie ponowne włączenie po aktualizacji, aby uniknąć osieroconych subskrypcji telemetrii czy zacięć przechwytywania.',
        'Uczciwość w ocenach zdrowia i progach: domyślne oceny Catalyst Center Assurance (`Healthy 8–10`, `Fair 4–7`, `Poor 1–3`) opierają się na ogólnych heurystykach. Przemysłowe skanery na starszym 2.4 GHz lub okresowy IoT mogą zaniżać średnią piętra — zawsze dopasuj definicje problemów/profile klientów przed raportowaniem KPI SLA do zarządu!',
        'Warunek wstępny i ostrzeżenie o ryzyku: zostawienie włączonego globalnego **pełnego/anomalijnego przechwytywania iCAP** na dziesiątkach obciążonych AP zwiększa narzut sterowania/telemetrii AP i szybciej zapełnia dysk Assurance w Catalyst Center.',
        'Deterministyczny rollback: zatrzymuj niekontrolowane sesje iCAP przez `Assurance -> Intelligent Capture -> Settings` (wyłącz przełącznik per klient/AP/globalnie) i potwierdź w `show telemetry ietf subscription all` na C9800, że osierocone strumienie Assurance zniknęły.'
      ],
      cliTitles: [
        'Weryfikacja strumieni telemetrii C9800 zasilających Catalyst Center Assurance (Simulated)',
        'Audyt wymagań wstępnych Wireless Assurance: NTP, ISE pxGrid i trustpoint (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless icap subscription summary` potwierdza aktywne celowane przechwytywanie onboardingu w budżecie 16 slotów, a `Client 360` koreluje Association (`28 ms`), ISE 802.1X (`140 ms`) i skok DHCP (`2,450 ms` -> oznaczono opóźnienie DHCP relay!) bez fabrykowania wyników na żywo.',
      comparisonTable: {
        title: 'Narzędzia widoczności C9800: kiedy użyć którego',
        headers: ['Narzędzie', 'Najlepsze do', 'Okno historyczne?', 'Ograniczenia'],
        rows: [
          ['**Catalyst Center Client 360**', 'Rozkład czasu onboardingu, historyczny triaż zgłoszeń', 'Tak (dni/tygodnie)', 'Wymaga sprawnego potoku MDT/ISE/NTP'],
          ['**iCAP (Onboarding PCAP)**', 'Sporadyczne anomalie 802.11 mgmt / EAP / DHCP', 'Planowany/żywy PCAP', 'Limit slotów (~16 globalnie); wyłącz przed aktualizacją'],
          ['**C9800 `ra-trace` (Temat 20)**', 'Szczegółowe debugi IOS-XE w czasie rzeczywistym', 'Krótki bufor Always-On', 'Nie widzi niezdekodowanych fizycznych retransmisji RF'],
          ['**Tryb AP Sniffer (Temat 5)**', 'Prawdziwy surowy eter RF, MCS, retry, kolizje NAV', 'Tylko zrzut na żywo', '1 kanał/radio; odłącza AP od obsługi klientów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Client 360 pokazuje zdrowe metryki RF/AP, ale **puste lub brakujące powody odrzucenia uwierzytelniania ISE**',
          causes: [
            'Integracja Catalyst Center <-> Cisco ISE **pxGrid / ERS** nie działa lub ma wygasły certyfikat.',
            'Zegar NTP na C9800 różni się >5 sekund względem ISE/Catalyst Center, psując korelację osi czasu.'
          ],
          resolution: ['Sprawdź w Catalyst Center `System -> Settings -> External Services -> Authentication and Policy Servers` (`Active`), zweryfikuj `show ntp status` na C9800/ISE/CatC oraz certyfikaty węzła pxGrid.']
        },
        {
          symptom: 'Zaplanowane **przechwytywanie onboardingu iCAP** nie uruchamia się dla użytkownika VIP zgłaszającego poranne rozłączenia',
          causes: ['Kontroler wyczerpał limit równoległych slotów czasowych iCAP (~16 aktywnych slotów) przez zapomniane laboratoryjne/diagnostyczne zrzuty.'],
          resolution: ['Sprawdź aktywne zadania w Assurance `Intelligent Capture`, usuń stare/porzucone zrzuty klientów, zweryfikuj wsparcie iCAP na AP w IOS-XE 17.15 i zaplanuj ponownie ściśle na docelowy MAC klienta.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak **rozkład czasu onboardingu Client 360** oszczędza godziny, gdy użytkownik mówi „Wi-Fi działa wolno każdego ranka”?',
          a: 'B1-B2: Dzieli czas logowania na części, dzięki czemu od razu widać, czy wolne jest Wi-Fi, logowanie, czy uzyskanie IP. Szczegóły Senior: Zamiast od razu winić RF, Client 360 osobno wykreśla **Association -> AAA/EAP -> DHCP -> DNS**. Asocjacja 40 ms połączona z krokiem DHCP 4 000 ms natychmiast wskazuje na przełącznik/przeciążenie DHCP relay zamiast złego rozmieszczenia AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco zaleca **wyłączenie globalnego iCAP** przed aktualizacją kontrolerów Catalyst 9800?',
          a: 'Aktywne strumienie telemetrii i subskrypcje iCAP mogą zostać osierocone/zawieszone po restartach kontrolera lub zmianach schematu podczas aktualizacji IOS-XE. Wyłączenie globalnego iCAP przed aktualizacją i ponowne włączenie po niej utrzymuje potoki Assurance w czystości.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dwa piętra mogą mieć dokładnie taki sam problem **RF Health Score**, ale wymagać zupełnie różnych działań inżynierskich?',
          a: 'Oceny Assurance bazują na heurystykach. Wynik `Poor` spowodowany starszymi skanerami 2.4 GHz działającymi na niskich stawkach w magazynie jest oczekiwaną fizyką sprzętu — natomiast taki sam niski wynik w nowoczesnym biurze laptopów Wi-Fi 6E oznacza realne CCI, RRM churn lub złe ustawienie mocy.',
          difficulty: 'Principal'
        },
        {
          q: 'Co ogranicza liczbę użytkowników, których można jednocześnie przechwytywać przez **iCAP Onboarding Packet Capture**?',
          a: 'Kontrolery bezprzewodowe narzucają ścisły **budżet slotów czasowych** (typowo do 16 jednoczesnych slotów globalnie w aktywnych/zaplanowanych zrzutach, z zakresem do 3 WLC przy roamingu). Używaj celowanych zrzutów MAC zamiast całych pięter.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odczyt osi czasu Client 360 i polityka higieny iCAP',
        objectives: ['Wskaż etap awarii na podstawie syntetycznych czasów onboardingu', 'Przygotuj listę kontrolną iCAP przed aktualizacją'],
        steps: [
          'Przeanalizuj syntetyczny rozkład Client 360: `Assoc=25ms | AAA=110ms | DHCP=6800ms | DNS=30ms` -> wskaż odpowiedzialny zespół.',
          'Zbuduj procedurę cyklu życia iCAP (tylko docelowy MAC, automatyczne wygasanie, wyłączenie przed aktualizacją C9800).',
          'Zweryfikuj wymagania synchronizacji NTP łączące C9800, ISE i Catalyst Center.'
        ]
      }
    }
  );

  // =========================================================================
  // 20. c9800-ops-radioactive-trace-hw-poe
  // =========================================================================
  regTopic(
    'cisco',
    'c9800-ops-radioactive-trace-hw-poe',
    {
      title: 'Radioactive Trace (`debug wireless mac` / `ra-trace`) і обмеження живлення PoE+/802.3bt/mGig на CW9166/CW9176/CW9178',
      designBrief:
        'Виконувати безпечний умовний дебагінг через Catalyst 9800 Radioactive Trace та Always-On Tracing, і розраховувати бюджети живлення PoE+/802.3bt/mGig на комутаторах, щоб AP Wi-Fi 6E/7 (CW9166/CW9176/CW9178) не деградували радіомодулі мовчки.',
      overview:
        'Дві реальні навички рівня Principal завершують експлуатацію Catalyst 9800: **хірургічний умовний дебагінг** (`debug wireless mac`, що генерує ізольований **`ra_trace_*.log`** без засмічення SSH/CPU, плюс історичне витягання **`Always-On`**), і **фізична перевірка живлення PoE/mGig** — тому що підключення **Wi-Fi 7 CW9176 або CW9178** до слабкого порту **802.3af/802.3at** мовчки вимикає USB, душить швидкість лінку mGig, ріже просторові потоки або вимикає **всі радіомодулі повністю**!',
      keyConcepts: [
        {
          term: 'Radioactive Trace (`debug wireless mac`) і Always-On Tracing',
          detail: 'Старт: `debug wireless mac <mac> [monitor-time <sec>] [internal]`. Зупинка: `no debug wireless mac <mac>` -> автоматично створюється `bootflash:ra_trace_MAC_*.log`. Пропустили подію? Витягніть буферизовані історичні логи через **`show logging profile wireless filter mac <mac> to-file ...`** (**Always-On Tracing**)! Завжди завершуйте командою `clear platform condition all`.'
        },
        {
          term: 'Реальність деградації живлення CW9166 (Wi-Fi 6E)',
          detail: 'Згідно з даташитом Cisco CW9166: **`802.3bt` (UPOE/60W)** = повні 4x4 на всіх радіо + 5G mGig + USB + сенсори. **`802.3at` (PoE+/30W)** = **повні 4x4 радіо + 5G mGig** (USB вимкнено). **`802.3af` (15.4W)** = **УСІ радіо ВИМКНЕНО** (лише режим підготовки/конфігурації, лінк 1 GbE!).'
        },
        {
          term: 'Реальність живлення й mGig для CW9176 і CW9178 (Wi-Fi 7)',
          detail: '**CW9176** (макс. `39W`): вимагає **`802.3bt` Class 5** для повних 4x4 tri-band + 1x10G mGig + 9W USB; на **`802.3at` (25.5W)** падає до **лінку 2.5G, 2x2 на 2.4 GHz, USB ВИМК**; на **`802.3af`** усі радіо ВИМК. **CW9178** (макс. `47W`, quad-radio): вимагає **`802.3bt` Class 6** для повних quad-radio 4x4 + **подвійний 10G mGig** (резервування лінку/PoE!) + 9W USB.'
        }
      ],
      architectureDetails: [
        'Пастка узгодження живлення LLDP-MED: багато портів Catalyst 9300/9200 використовують узгодження **CDP/LLDP** для видачі понад 15.4W (`802.3at` / `802.3bt`). Якщо шаблон посилення безпеки вимикає **CDP/LLDP** глобально або на транках AP, новенькі CW9166/CW9176/CW9178 провалюють узгодження й завантажуються в режимі низького живлення **`802.3af` (радіо ВИМКНЕНО!)**!',
        'Бюджет mGig і кабелів: перевіряйте довжину кабелів Cat6/Cat6A і потужність блоків живлення комутатора (бюджет подвійного БЖ `C9300`!) — 48 x `47W` (`CW9178`) = **`2 256W`** бюджету PoE *без урахування теплових втрат у кабелі*, що перевищить одиночний БЖ 715W/1100W і мовчки залишить верхні порти без живлення!',
        'Передумова та попередження про ризик: ніколи не залишайте `debug wireless mac ... internal` або кілька відкритих фільтрів `platform condition` працювати постійно на завантажених контролерах; контролюйте місце на `bootflash:` при експорті великих файлів `ra_trace` / `Always-On`.',
        'Детермінований відкат: виконуйте `clear platform condition all` одразу після захоплення логу `ra_trace`, переконайтеся, що `show platform condition all` порожній, і видаліть тимчасові файли трасування з `bootflash:` після експорту на SFTP.'
      ],
      cliTitles: [
        'Захоплення Radioactive Trace та історичне витягання Always-On (Simulated)',
        'Перевірка класу живлення AP, деградованих радіо та PoE/mGig на комутаторі Catalyst (Simulated)'
      ],
      expected:
        'Simulated evidence: `ra_trace_MAC_aaaabbbb0005_lab.log` чисто фіксує ізольовані переходи FSM/EAP/RADIUS клієнта без засмічення терміналу; `show power inline` підтверджує, що `CW9176` узгодив `IEEE 802.3bt Class 5` (бюджет `39W`) на `10G` mGig — без тихого тротлінгу радіо під `802.3at`/`802.3af`.',
      comparisonTable: {
        title: 'Матриця деградації живлення PoE та mGig для AP Cisco Wi-Fi 6E / Wi-Fi 7 (перевірені даташити)',
        headers: ['Модель AP', '802.3bt (UPOE)', '802.3at (PoE+ / 25.5W PD)', '802.3af (PoE / 13.95W PD)'],
        rows: [
          ['**CW9166** (Wi-Fi 6E)', 'Повні 4x4 tri-band, 5G mGig, USB ON (4.5W)', 'Повні 4x4 tri-band, 5G mGig, **USB OFF**', '**Усі радіо OFF** (лише підготовка, 1G)'],
          ['**CW9176** (Wi-Fi 7, 39W)', 'Class 5: Повні 4x4 tri-band, 10G mGig, USB ON (9W)', '**Лінк 2.5G, 2.4G падає до 2x2**, USB OFF', '**Усі радіо OFF** (лише підготовка)'],
          ['**CW9178** (Wi-Fi 7, 47W)', 'Class 6: Повні quad-radio 4x4, **подвійний 10G mGig**, USB ON (9W)', 'Деградовано / обмежено — перевірте матрицю 17.15', '**Усі радіо OFF** (лише підготовка)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нова AP `CW9176` / `CW9166` чисто підключається до C9800 (`Registered`), але **не транслює жодного SSID** і показує всі радіо `Down`',
          causes: [
            'Порт комутатора видає лише `802.3af` (15.4W) АБО шаблон безпеки вимкнув **CDP/LLDP**, зірвавши узгодження `802.3at`/`802.3bt`.',
            'Бюджет PoE блоку живлення комутатора вичерпано, тому порт обмежено до 15.4W.'
          ],
          resolution: ['Виконайте `show power inline <int> detail` на комутаторі та `show ap name <ap> config general | include Power`. Увімкніть узгодження CDP/LLDP, підсильте БЖ комутатора або перенесіть AP на порт `802.3bt`/UPOE+.']
        },
        {
          symptom: 'Інженер C9800 запустив `debug wireless mac` і не побачив **жодного** рядка наживо у своїй SSH-консолі',
          causes: ['Хибне розуміння Radioactive Trace: `ra-trace` **навмисно пригнічує живий спам у консолі** та записує структуровані логи прямо у `bootflash:ra_trace_*.log` після `no debug wireless mac`.'],
          resolution: ['Зупиніть умову (`no debug wireless mac <mac>`), перевірте `dir bootflash: | include ra_trace`, прочитайте через `more bootflash:<file>` або експортуйте по SFTP і завершіть командою `clear platform condition all`.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери Catalyst 9800 використовують **`debug wireless mac`** (Radioactive Trace) замість старого AireOS `debug client`?',
          a: 'B1-B2: Він записує все для одного проблемного пристрою в окремий файл логу без засмічення екрана та уповільнення всього контролера. Детально (Senior): Умовний RA-Trace збирає синхронізовані логи дебагу з усіх багатопроцесних демонів IOS-XE (`wncd`, `smand`, `fman`, `aaa`) суворо за цільовим MAC у `bootflash:ra_trace_*.log` — а **Always-On Tracing** дає змогу витягати минулі події ретроспективно ще до запуску дебагу.',
          difficulty: 'Senior'
        },
        {
          q: 'Клієнт ставить нові AP Wi-Fi 7 **`CW9176`** у старі комутатори **`802.3at` (PoE+)**. Що деградує мовчки — і що станеться при вимкненому LLDP/CDP?',
          a: 'B1-B2: На PoE+ AP сповільнюється й вимикає USB; без узгодження LLDP/CDP їй бракує живлення, і вона вимикає всі радіо Wi-Fi. Детально (Senior): На `802.3at` `CW9176` обмежується **25.5W**: mGig падає до **2.5G**, 2.4 GHz падає до **2x2**, а USB вимикається (повна продуктивність потребує `802.3bt` Class 5 / **39W**). Без CDP/LLDP вона відкочується на `802.3af` (**13.95W**), залишаючи **нуль радіо** (лише режим підготовки).',
          difficulty: 'Principal'
        },
        {
          q: 'Який розрахунок бюджету БЖ застає архітекторів зненацька при заміні 40 AP на поверсі на **`CW9178`** quad-radio Wi-Fi 7?',
          a: 'Кожна `CW9178` може споживати до **47W** (`802.3bt` Class 6). 40 AP x 47W = **1 880W** споживання PD *до* врахування втрат тепла в кабелі Ethernet (~10–15%). Один БЖ комутатора на 1100W (або змішаний стек) швидко вичерпає бюджет PoE — мовчки переводячи решту AP у деградовані режими або відмовляючи в живленні.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку команду очищення ОБОВʼЯЗКОВО потрібно виконати після завершення сесії Radioactive Trace на продакшн C9800?',
          a: '`no debug wireless mac <mac>` (із тими самими параметрами), а потім **`clear platform condition all`** і перевірка, що `show platform condition all` повертає порожній результат — щоб жоден залишковий фільтр дебагу не витрачав CPU чи диск.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Runbook RA-Trace та аудит оновлення PoE/mGig комутаторів',
        objectives: ['Відпрацювати повний синтаксис запуску/зупинки/експорту/очищення RA-Trace', 'Порахувати бюджет PoE БЖ для 24x CW9176 проти 24x CW9178'],
        steps: [
          'Напишіть точний 5-кроковий сценарій команд RA-Trace плюс запасне історичне витягання Always-On.',
          'Обчисліть бюджет PoE комутатора (з припущенням +15% запасу на втрати в кабелі) для 24 x `CW9176` (39W PD) проти 24 x `CW9178` (47W PD).',
          'Перевірте, що узгодження LLDP/CDP лишається дозволеним у вашому шаблоні безпеки портів доступу.'
        ]
      }
    },
    {
      title: 'Radioactive Trace (`debug wireless mac` / `ra-trace`) oraz spadki zasilania PoE+/802.3bt/mGig w CW9166/CW9176/CW9178',
      designBrief:
        'Wykonuj bezinwazyjne debugowanie warunkowe przez Catalyst 9800 Radioactive Trace oraz Always-On Tracing i projektuj budżety zasilania PoE+/802.3bt/mGig na przełącznikach, aby AP Wi-Fi 6E/7 (CW9166/CW9176/CW9178) nie ograniczały radiów po cichu.',
      overview:
        'Dwie praktyczne umiejętności poziomu Principal zamykają eksploatację Catalyst 9800: **chirurgiczne debugowanie warunkowe** (`debug wireless mac` tworzące odizolowany **`ra_trace_*.log`** bez zalewania SSH/CPU plus historyczny odczyt **`Always-On`**) oraz **fizyczna weryfikacja zasilania PoE/mGig** — bo wpięcie **Wi-Fi 7 CW9176 lub CW9178** do zbyt słabego portu **802.3af/802.3at** po cichu wyłącza USB, obniża prędkość mGig, redukuje strumienie przestrzenne lub gasi **wszystkie radia całkowicie**!',
      keyConcepts: [
        {
          term: 'Radioactive Trace (`debug wireless mac`) i Always-On Tracing',
          detail: 'Start: `debug wireless mac <mac> [monitor-time <sec>] [internal]`. Stop: `no debug wireless mac <mac>` -> automatycznie tworzy `bootflash:ra_trace_MAC_*.log`. Przegapiłeś zdarzenie? Wyciągnij buforowane logi historyczne przez **`show logging profile wireless filter mac <mac> to-file ...`** (**Always-On Tracing**)! Zawsze kończ poleceniem `clear platform condition all`.'
        },
        {
          term: 'Rzeczywistość spadków zasilania CW9166 (Wi-Fi 6E)',
          detail: 'Według karty katalogowej Cisco CW9166: **`802.3bt` (UPOE/60W)** = pełne 4x4 na wszystkich radiach + 5G mGig + USB + sensory. **`802.3at` (PoE+/30W)** = **pełne 4x4 radia + 5G mGig** (USB WYŁ). **`802.3af` (15.4W)** = **WSZYSTKIE radia WYŁ** (wyłącznie tryb stagingu/konfiguracji, link 1 GbE!).'
        },
        {
          term: 'Rzeczywistość zasilania i mGig dla CW9176 oraz CW9178 (Wi-Fi 7)',
          detail: '**CW9176** (maks. `39W`): wymaga **`802.3bt` Class 5** dla pełnych 4x4 tri-band + 1x10G mGig + 9W USB; na **`802.3at` (25.5W)** ogranicza się do **2.5G link, 2x2 na 2.4 GHz, USB WYŁ**; na **`802.3af`** wszystkie radia WYŁ. **CW9178** (maks. `47W`, quad-radio): wymaga **`802.3bt` Class 6** dla pełnych quad-radio 4x4 + **podwójne 10G mGig** (redundancja linku/PoE!) + 9W USB.'
        }
      ],
      architectureDetails: [
        'Pułapka negocjacji zasilania LLDP-MED: wiele portów Catalyst 9300/9200 polega na negocjacji **CDP/LLDP**, aby przydzielić >15.4W (`802.3at` / `802.3bt`). Jeśli szablon utwardzania bezpieczeństwa wyłącza **CDP/LLDP** globalnie lub na trunkach AP, nowe CW9166/CW9176/CW9178 nie wynegocjują mocy i uruchomią się w trybie **`802.3af` (radia WYŁ!)**!',
        'Budżet mGig i okablowania: sprawdź długości kabli Cat6/Cat6A oraz moc zasilaczy przełącznika (budżet podwójnych PSU `C9300`!) — 48 x `47W` (`CW9178`) = **`2 256W`** budżetu PoE *bez strat cieplnych na kablu*, co przekracza pojedynczy zasilacz 715W/1100W i po cichu pozbawia wyższe porty pełnej mocy!',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie zostawiaj `debug wireless mac ... internal` ani wielu otwartych filtrów `platform condition` działających na stałe na obciążonych kontrolerach; kontroluj wolne miejsce na `bootflash:` przy eksporcie dużych plików `ra_trace` / `Always-On`.',
        'Deterministyczny rollback: wykonaj `clear platform condition all` zaraz po zapisaniu logu `ra_trace`, zweryfikuj że `show platform condition all` jest pusty, i usuń tymczasowe pliki śladów z `bootflash:` po eksporcie na SFTP.'
      ],
      cliTitles: [
        'Zrzut Radioactive Trace i historyczne wyciągnięcie Always-On (Simulated)',
        'Weryfikacja klasy zasilania AP, zdegradowanych radiów i PoE/mGig na przełączniku Catalyst (Simulated)'
      ],
      expected:
        'Simulated evidence: `ra_trace_MAC_aaaabbbb0005_lab.log` czysto zapisuje odizolowane przejścia FSM/EAP/RADIUS klienta bez spamowania terminala; `show power inline` potwierdza, że `CW9176` wynegocjował `IEEE 802.3bt Class 5` (budżet `39W`) na `10G` mGig — bez cichego przycięcia radiów przez `802.3at`/`802.3af`.',
      comparisonTable: {
        title: 'Macierz spadków zasilania PoE i mGig dla AP Cisco Wi-Fi 6E / Wi-Fi 7 (zweryfikowane datasheet)',
        headers: ['Model AP', '802.3bt (UPOE)', '802.3at (PoE+ / 25.5W PD)', '802.3af (PoE / 13.95W PD)'],
        rows: [
          ['**CW9166** (Wi-Fi 6E)', 'Pełne 4x4 tri-band, 5G mGig, USB ON (4.5W)', 'Pełne 4x4 tri-band, 5G mGig, **USB OFF**', '**Wszystkie radia OFF** (tylko staging, 1G)'],
          ['**CW9176** (Wi-Fi 7, 39W)', 'Class 5: Pełne 4x4 tri-band, 10G mGig, USB ON (9W)', '**Link 2.5G, 2.4G spada do 2x2**, USB OFF', '**Wszystkie radia OFF** (tylko staging)'],
          ['**CW9178** (Wi-Fi 7, 47W)', 'Class 6: Pełne quad-radio 4x4, **podwójne 10G mGig**, USB ON (9W)', 'Zdegradowane / ograniczone — sprawdź macierz 17.15', '**Wszystkie radia OFF** (tylko staging)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Fabrycznie nowy AP `CW9176` / `CW9166` dołącza czysto do C9800 (`Registered`), lecz **nie rozgłasza żadnego SSID** i wszystkie radia są `Down`',
          causes: [
            'Port przełącznika dostarcza wyłącznie `802.3af` (15.4W) LUB profil bezpieczeństwa wyłączył **CDP/LLDP**, blokując negocjację `802.3at`/`802.3bt`.',
            'Wyczerpany budżet PoE zasilacza przełącznika obniżył port do 15.4W.'
          ],
          resolution: ['Wykonaj `show power inline <int> detail` na przełączniku i `show ap name <ap> config general | include Power`. Włącz negocjację CDP/LLDP, rozbuduj PSU przełącznika albo przenieś AP na port `802.3bt`/UPOE+.']
        },
        {
          symptom: 'Inżynier C9800 uruchomił `debug wireless mac` i **nic** nie pojawiło się na żywo w sesji SSH',
          causes: ['Błędne rozumienie Radioactive Trace: `ra-trace` **celowo tłumi spam na konsoli** i zapisuje ustrukturyzowane logi wprost do `bootflash:ra_trace_*.log` po wykonaniu `no debug wireless mac`.'],
          resolution: ['Zatrzymaj warunek (`no debug wireless mac <mac>`), sprawdź `dir bootflash: | include ra_trace`, odczytaj przez `more bootflash:<file>` lub wyeksportuj przez SFTP i zakończ poleceniem `clear platform condition all`.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie Catalyst 9800 stosują **`debug wireless mac`** (Radioactive Trace) zamiast starszego AireOS `debug client`?',
          a: 'B1-B2: Zapisuje wszystko dla jednego problematycznego urządzenia w osobnym pliku logu bez zalewania ekranu i spowalniania całego kontrolera. Szczegóły Senior: Warunkowy RA-Trace zbiera zsynchronizowane logi debugowania ze wszystkich procesów IOS-XE (`wncd`, `smand`, `fman`, `aaa`) wyłącznie dla docelowego MAC do `bootflash:ra_trace_*.log` — a **Always-On Tracing** pozwala wydobyć wcześniejsze zdarzenia nawet przed włączeniem debugu.',
          difficulty: 'Senior'
        },
        {
          q: 'Klient podłącza nowe AP Wi-Fi 7 **`CW9176`** do starszych przełączników **`802.3at` (PoE+)**. Co ulega cichej degradacji — i co się stanie przy wyłączonym LLDP/CDP?',
          a: 'B1-B2: Na PoE+ AP zwalnia i wyłącza USB; bez negocjacji LLDP/CDP dostaje za mało prądu i wyłącza wszystkie radia Wi-Fi. Szczegóły Senior: Na `802.3at` `CW9176` jest ograniczony do **25.5W**: mGig spada do **2.5G**, 2.4 GHz spada do **2x2**, a USB się wyłącza (pełna wydajność wymaga `802.3bt` Class 5 / **39W**). Bez CDP/LLDP cofa się do `802.3af` (**13.95W**), uruchamiając **zero radiów** (tylko staging).',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka kalkulacja budżetu PSU zaskakuje architektów przy wymianie 40 AP na piętrze na czteroradiowe Wi-Fi 7 **`CW9178`**?',
          a: 'Każdy `CW9178` może pobierać do **47W** (`802.3bt` Class 6). 40 AP x 47W = **1 880W** poboru PD *przed* stratami cieplnymi kabli Ethernet (~10–15%). Pojedynczy zasilacz 1100W (lub mieszany stos) szybko wyczerpuje budżet PoE — po cichu degradując kolejne AP lub odmawiając zasilania.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie polecenie porządkujące MUSISZ uruchomić po zakończeniu sesji Radioactive Trace na produkcyjnym C9800?',
          a: '`no debug wireless mac <mac>` (z użytymi parametrami), a następnie **`clear platform condition all`** oraz sprawdzenie, czy `show platform condition all` zwraca pustą listę — aby żadne pozostawione filtry debugowania nie obciążały CPU ani dysku.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Runbook RA-Trace i audyt wymiany przełączników PoE/mGig',
        objectives: ['Przećwicz pełną składnię start/stop/export/cleanup RA-Trace', 'Policz budżet PoE zasilaczy dla 24x CW9176 vs 24x CW9178'],
        steps: [
          'Napisz dokładną 5-etapową procedurę poleceń RA-Trace plus zapasowe historyczne wydobycie Always-On.',
          'Oblicz budżet PoE przełącznika (dodając założenie 15% zapasu na straty kablowe) dla 24 x `CW9176` (39W PD) vs 24 x `CW9178` (47W PD).',
          'Zweryfikuj, że negocjacja LLDP/CDP pozostaje dozwolona w szablonie bezpieczeństwa portów dostępowych.'
        ]
      }
    }
  );
})();
