// Batch 5D.3 Cisco ACI Expert Masterclass — Module E: Contracts and Microsegmentation Localization (15 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names (vzBrCP, vzSubj, vzFilter, vzEntry, fvRsProv, fvRsCons, vzTaboo, vzAny), protocol names, IP addresses, and identifiers in English.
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

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] ??= ukCat;
    ensureVendor('pl', vendorId).categories[id] ??= plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] ??= ukSub;
    ensureVendor('pl', vendorId).subcategories[id] ??= plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'aci-expert-masterclass',
    {
      name: 'Cisco ACI: майстер-клас рівня Expert',
      summary:
        'Професійна архітектура Cisco Application Centric Infrastructure (ACI), обʼєктна модель APIC 6.0(x), просування leaf-spine iVXLAN, control plane COOP/IS-IS/MP-BGP, мікросегментація тенантів, маршрутизація L3Out, інтеграція VMM, Multi-Pod/Multi-Site NDO та інженерія міграції з Catalyst на ACI.'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Produkcyjna architektura Cisco Application Centric Infrastructure (ACI), model obiektowy APIC 6.0(x), przekazywanie leaf-spine iVXLAN, płaszczyzna sterowania COOP/IS-IS/MP-BGP, mikrosegmentacja dzierżawców, trasowanie L3Out, integracja VMM, Multi-Pod/Multi-Site NDO oraz inżynieria migracji z Catalyst do ACI.'
    }
  );

  regSub(
    'cisco',
    'aci-contracts-microseg',
    {
      name: 'E. Контракти та мікросегментація (Contracts and Microsegmentation)',
      summary:
        'Білосписочна модель політик ACI (pcTag/sclass/dclass), семантика Provider/Consumer, ієрархія контрактів (vzBrCP/vzSubj/vzFilter/vzEntry), stateless-реальність TCP est, режими VRF і Preferred Groups, vzAny/scope/shared services, успадкування та vzTaboo, uSeg EPG і ESG, програмування TCAM zoning-rule, 25 практичних вправ (#01–#25), розділення наміру й форвардингу та діагностика тихих втрат.'
    },
    {
      name: 'E. Kontrakty i mikrosegmentacja (Contracts and Microsegmentation)',
      summary:
        'Model białej listy ACI (pcTag/sclass/dclass), semantyka Provider/Consumer, hierarchia kontraktów (vzBrCP/vzSubj/vzFilter/vzEntry), bezstanowa rzeczywistość flag TCP est, tryby VRF i Preferred Groups, vzAny/scope/shared services, dziedziczenie i vzTaboo, uSeg EPG i ESG, programowanie TCAM zoning-rule, 25 ćwiczeń polityk (#01–#25), rozdzielenie intencji od przekazywania oraz diagnostyka cichych odrzuceń.'
    }
  );

  // =========================================================================
  // 1. aci5d3-con-policy-enforcement-model
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-policy-enforcement-model',
    {
      title: 'Білосписочне застосування політик ACI (pcTag/sclass/dclass, правила TCAM Zoning та неявна заборона в Enforced VRF)',
      designBrief:
        'Поясніть, як Cisco ACI застосовує нульову довіру (zero-trust whitelist) між EPG в апаратному TCAM ASIC CloudScale за допомогою міток pcTag (sclass/dclass) у VRF-PROD замість інтерфейсних ACL на основі IP.',
      overview:
        'На відміну від традиційної маршрутизації VRF, де всі підмережі вільно спілкуються до налаштування локальних ACL, Cisco ACI використовує **білосписочну модель (whitelist)**, коли VRF працює в режимі **Enforced** (`pcEnfPref: enforced`). Кожній групі (`fvAEPg`, `l3extInstP`, `fvESg`) призначається числовий **Policy Control Tag (`pcTag`)** — у заголовках iVXLAN і апаратурі leaf він виступає як **source class (`sclass`)** і **destination class (`dclass`)**. Коли `EPG-WEB` (`pcTag 16386`) надсилає трафік до `EPG-APP` (`pcTag 16387`) у `VRF-PROD`, ASIC leaf перевіряє правила `zoning-rule` у TCAM за ключем `(VRF VNID scope, sclass, dclass, filter)`: за відсутності явного `permit` нижчопріоритетний `deny` відкидає кадр апаратно.',
      keyConcepts: [
        {
          term: 'Відокремлення ідентичності через pcTag / sclass / dclass',
          detail: 'Мітка `pcTag` є 16-бітним ідентифікатором групи безпеки. На вході до `ALPHA-LEAF-101` (`Node 111`) класифікація звʼязує MAC/IP/VLAN джерела зі значенням `sclass` (`16386` для `EPG-WEB`). Комутатор кодує `sclass` у заголовок iVXLAN (`Source Group`), тому віддалений leaf бачить ідентичність відправника без повторного вивчення IP.'
        },
        {
          term: 'Локальний, глобальний та системний діапазони pcTag',
          detail: 'ACI чітко ділить простір `pcTag`: `1–15` зарезервовано системою (`pcTag 15` типово позначає зовнішній префікс L3Out `0.0.0.0/0`), `16–16383` — **глобально унікальні** теги для постачальників спільних сервісів із `scope=global` (`EPG-SHARED-DNS-AD` `pcTag 16380`), а `16384–65535` — **локальні для VRF** теги (`EPG-WEB` `16386`, `EPG-APP` `16387`).'
        },
        {
          term: 'Вхідне (Ingress) та вихідне (Egress) застосування політики',
          detail: 'ACI прагне застосувати політику на **вхідному leaf**, коли той уже знає і `sclass`, і `dclass` (з локальної таблиці, кешу COOP або LPM-маршруту L3Out). Якщо `dclass` невідомий на вході (наприклад, трафік іде через spine proxy), вхідний leaf виставляє біт iVXLAN `DP=0` (`Policy Applied`), делегуючи перевірку TCAM **вихідному leaf**.'
        },
        {
          term: 'Базова неявна заборона (Implicit Deny) у Enforced VRF',
          detail: 'Режим `enforced` у `VRF-PROD` програмує низькопріоритетне правило заборони (`src-epg: any`, `dst-epg: any`, `action: deny`) в області `scope 2818049`. Лише явні контракти `permit` або правила `Preferred Group` з вищим пріоритетом перекривають цю неявну заборону.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр класифікації sclass/dclass в iVXLAN та пошуку в TCAM',
          detail:
            'Апаратне застосування політики в EuroForge `DC-ALPHA` (`VRF-PROD` VNID `2818049`):\n```\n[Web VM 10.101.1.10] --vlan-101--> [Node 113 Ingress Leaf]\n   1) Classify Port/VLAN -> sclass = 16386 (EPG-WEB)\n   2) Lookup Dst 10.102.1.20 -> Hit! dclass = 16387 (EPG-APP)\n   3) TCAM Zoning Lookup: (scope=2818049, src=16386, dst=16387, TCP dPort=8443)\n      -> Match Rule 4201: action=permit (DP=1, Policy Applied)\n   4) Encap iVXLAN (srcTEP=Node113, dstTEP=Node111, sclass=16386, DP=1)\n      ---> [ALPHA-SPINE-101] ---> [Node 111 Egress Leaf: DP=1 skip TCAM] ---> [App VM]\n```'
        },
        {
          title: 'Чому трафік усередині одного EPG оминає між-EPG контракти',
          detail: 'Коли джерело й призначення мають однаковий `pcTag` (`sclass == dclass`, наприклад два сервери в `EPG-WEB` `pcTag 16386`), leaf дозволяє обмін за замовчуванням без контракту — якщо не ввімкнено **Intra-EPG Isolation** (`pcEnfPref: isolated`), що встановлює пріоритетну заборону `16386 -> 16386 deny`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте `pcEnfPref` (`enforced` проти `unenforced`) у `VRF-PROD`, наявність призначених `pcTag` (`moquery -c fvAEPg`) і поведінку біта `DP`. Операційний ризик: залишення небажаного правила `any-to-any` або переведення `VRF-PROD` в `unenforced` непомітно вимикає білосписочний захист для всіх Bridge Domain цього VRF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зробіть знімок APIC (`configExportP`) і зафіксуйте `show zoning-rule scope <vrf-vnid>`. Якщо новий контракт викликає непередбачені втрати в продакшні, точково додайте потрібний фільтр або відкотіть привʼязку `vzBrCP` (`fvRsCons`/`fvRsProv`), не переводячи весь `VRF-PROD` у `unenforced`, окрім екстреного аварійного відновлення.'
        }
      ],
      cliTitles: [
        'Перевірка призначених pcTag для EPG та VRF Scope VNID на APIC (Simulated evidence)',
        'Перевірка апаратних правил TCAM zoning-rule та неявної заборони на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `VRF-PROD` (`scope: 2818049`, `pcEnfPref: enforced`) та унікальні `pcTag` (`16386` для `EPG-WEB`, `16387` для `EPG-APP`); `show zoning-rule scope 2818049` на `Node 111` показує явні правила `permit` разом із базовим правилом `any -> any implicit deny`.',
      comparisonTable: {
        title: 'Білосписочне застосування pcTag в ACI проти традиційних інтерфейсних ACL',
        headers: ['Вимір політики', 'Традиційний VRF + інтерфейсні ACL', 'Білий список Cisco ACI (`pcTag` + Zoning Rule)'],
        rows: [
          ['Базовий режим VRF', 'Дозволено все між SVI, доки ACL не обмежить', 'Неявна заборона між EPG у режимі `enforced`'],
          ['Ключ зіставлення правил', 'Підмережі IPv4/IPv6 на інтерфейсі маршрутизатора', '16-бітний `sclass`/`dclass` (`pcTag`) + VNID VRF'],
          ['Мобільність робочих навантажень', 'Зміна IP/VLAN вимагає редагування ACL', 'EPG `pcTag` слідує за сервером по всій фабриці'],
          ['Точка застосування', 'Ручне накладання на вхідний/вихідний SVI', 'Розподілений вхідний ASIC leaf (резерв — вихідний при невідомому `dclass`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кінцеві точки в EPG-WEB (10.101.1.10) і EPG-APP (10.102.1.20) мають валідний ARP і маршрути у VRF-PROD, але всі пакети тихо зникають',
          causes: [
            '`VRF-PROD` працює в режимі `enforced`, а між `EPG-WEB` (`16386`) та `EPG-APP` (`16387`) відсутній контракт, тому спрацьовує `any -> any implicit deny`.',
            'Вхідний leaf не має запису `dclass` для `10.102.1.20`, а вихідний leaf (`Node 111`) не отримав контракт через `On-Demand` або брак привʼязки домену.'
          ],
          resolution: [
            'Виконайте `show zoning-rule scope 2818049` на вхідному й вихідному leaf-комутаторах і перевірте наявність правил `permit` між `16386` та `16387` у стані `enabled`.',
            'Перегляньте `show system internal policy-mgr stats | grep -i drop` або запустіть ELAM, щоб підтвердити скидання за `implicit deny`.'
          ]
        },
        {
          symptom: 'Звʼязок між EPG-WEB та EPG-APP працює, коли обидві VM на Node 111, але обривається після перенесення EPG-WEB на Node 113',
          causes: [
            '`EPG-WEB` використовує режим `On-Demand` або не має активної привʼязки `fvRsPathAtt`/VMM на `Node 113`, через що `pcTag 16386` і правила не завантажились на `Node 113`.',
            'Віддалений хост `10.102.1.20` відомий лише локально на `Node 111` без належного розгортання BD/VRF на `Node 113`.'
          ],
          resolution: [
            'Перевірте `show zoning-rule scope 2818049` безпосередньо на `Node 113` і порівняйте з `Node 111`.',
            'Переведіть `instrImedcy` у `immediate` (де доречно) або перевірте розгортання `PHYS-DOM-PROD`/`VMM-DOM-VMWARE` на `Node 113`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як у Cisco ACI повʼязані `pcTag`, `sclass` та `dclass` у площині даних?',
          a: 'B1-B2: Усі три терміни стосуються одного ідентифікатора групи безпеки: APIC призначає `pcTag` для EPG, а leaf ASIC використовує його як `sclass` для джерела та `dclass` для призначення. Деталі Senior: У `TEN-PRODUCTION` група `EPG-WEB` отримує `pcTag 16386`. На вході в `Node 113` пакет маркується `sclass=16386` у заголовку iVXLAN і зіставляється з таблицею кінцевих точок для визначення `dclass=16387` (`EPG-APP`), після чого виконується пошук `(scope, sclass, dclass, filter)` у TCAM. Уточнення: Що відбувається при невідомому `dclass` на вході? Вхідний leaf встановлює біт `DP=0` і передає перевірку TCAM вихідному leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Cisco ACI поділяє числові діапазони `pcTag` на `1–15`, `16–16383` та `16384–65535` замість єдиного пулу?',
          a: 'B1-B2: ACI розмежовує системні теги, глобальних постачальників спільних сервісів і локальні EPG усередині VRF, щоб локальні `pcTag` можна було перевикористовувати між різними VRF без колізій. Деталі Senior: Діапазон `16384–65535` є локальним для VRF (`16386` може позначати різні EPG у `VRF-PROD` і `VRF-DEV`). Натомість `16–16383` глобально унікальні по всій фабриці, щоб постачальник `EPG-SHARED-DNS-AD` (`pcTag 16380`) однозначно розпізнавався між VRF, а `1–15` зарезервовані для системних значень, як-от `pcTag 15` для зовнішнього `0.0.0.0/0`. Уточнення: Коли EPG переходить із локального в глобальний `pcTag`? Коли надає контракт зі `scope=global`.',
          difficulty: 'Senior'
        },
        {
          q: 'За якої точної умови вхідний leaf встановлює біт Policy Applied (`DP`) в iVXLAN у `1` проти `0`?',
          a: 'B1-B2: Вхідний leaf виставляє `DP=1`, коли знає обидва теги (`sclass` і `dclass`) та вже застосував контракт локально; `DP=0` ставиться, якщо `dclass` невідомий на вході. Деталі Senior: Якщо `10.102.1.20` присутній у локальній таблиці чи кеші COOP на `Node 113` (або в LPM-таблиці L3Out із `dclass`), `Node 113` виконує пошук у TCAM і ставить `DP=1`, щоб `Node 111` пропустив повторну перевірку. Якщо трафік іде через spine proxy без `dclass`, `DP=0` зобовʼязує `Node 111` перевірити TCAM при виході. Уточнення: Чому `DP=1` розвантажує TCAM border leaf? Зворотний трафік до відомих хостів фільтрується ще на серверному leaf.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Чому Cisco ACI кодує `sclass` у зовнішньому заголовку iVXLAN замість покладатися лише на пошук IP-до-EPG на вихідному leaf?',
          a: 'B1-B2: Перенесення `sclass` у заголовку iVXLAN дає вихідному leaf змогу миттєво дізнатися групу безпеки відправника без збереження загальнофабричної таблиці вихідних IP усіх хостів. Деталі Senior: У `DC-ALPHA` комутатору `Node 111` не потрібні локальні записи для кожної VM на `Node 113` (`EPG-WEB`, `16386`), щоб застосувати вихідну політику при `DP=0`: він витягує `sclass=16386` з iVXLAN, знаходить локальний `dclass=16387` і перевіряє `(scope, 16386, 16387, filter)` у TCAM навіть за перетину RFC 1918 VRF. Уточнення: Що відбувається при проходженні через IPN/ISN? NDO транслює локальний `sclass` у глобальний `pcTag`, зберігаючи ідентичність між сайтами.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування класифікації pcTag і правил неявної заборони TCAM у VRF-PROD',
        objectives: [
          'Перевірити `scope` VNID для VRF та значення `pcTag` для EPG у `TEN-PRODUCTION` через `moquery`.',
          'Зіставити записи TCAM `show zoning-rule` із застосуванням `sclass`/`dclass` на `Node 111`.'
        ],
        steps: [
          'Виконайте запит `fvCtx` (`VRF-PROD`) і `fvAEPg` (`AP-ERP-3TIER`) на `APIC-ALPHA-01`, зафіксувавши `scope` (`2818049`) і `pcTag` (`16386`, `16387`, `16388`).',
          'Запустіть `show zoning-rule scope 2818049` на `Node 111` до привʼязки `CON-WEB-TO-APP` і простежте правило `any -> any implicit deny`.',
          'Привʼяжіть `CON-WEB-TO-APP` (`TCP/8443`) і повторно перевірте `show zoning-rule scope 2818049`, щоб підтвердити нові `Rule ID` зі статусом `enabled`.'
        ]
      }
    },
    {
      title: 'Egzekwowanie polityk białej listy w ACI (pcTag/sclass/dclass, reguły TCAM Zoning i niejawne odrzucenie w Enforced VRF)',
      designBrief:
        'Wyjaśnij, w jaki sposób Cisco ACI egzekwuje mikrosegmentację zero-trust (whitelist) między EPG w sprzętowym TCAM układów CloudScale za pomocą etykiet pcTag (sclass/dclass) w VRF-PROD zamiast list ACL opartych na adresach IP.',
      overview:
        'W przeciwieństwie do klasycznego routingu VRF, gdzie wszystkie podsieci komunikują się swobodnie do czasu ręcznego wdrożenia list ACL, Cisco ACI stosuje **model białej listy (whitelist)** zawsze wtedy, gdy VRF działa w trybie **Enforced** (`pcEnfPref: enforced`). Każdej grupie (`fvAEPg`, `l3extInstP`, `fvESg`) przypisywany jest liczbowy **Policy Control Tag (`pcTag`)** — przenoszony w sprzęcie leaf i nagłówkach iVXLAN jako **klasa źródłowa (`sclass`)** oraz **klasa docelowa (`dclass`)**. Gdy `EPG-WEB` (`pcTag 16386`) wysyła ruch do `EPG-APP` (`pcTag 16387`) w `VRF-PROD`, ASIC przełącznika leaf ocenia wpisy `zoning-rule` w TCAM według klucza `(VRF VNID scope, sclass, dclass, filter)`: brak jawnego `permit` powoduje sprzętowe odrzucenie przez regułę `deny`.',
      keyConcepts: [
        {
          term: 'Separacja tożsamości poprzez pcTag / sclass / dclass',
          detail: 'Znacznik `pcTag` to 16-bitowy identyfikator grupy bezpieczeństwa. Na wejściu do `ALPHA-LEAF-101` (`Node 111`) klasyfikacja przypisuje źródłowemu MAC/IP/VLAN wartość `sclass` (`16386` dla `EPG-WEB`). Przełącznik zapisuje `sclass` w nagłówku iVXLAN (`Source Group`), dzięki czemu zdalny leaf zna tożsamość nadawcy bez ponownego uczenia IP.'
        },
        {
          term: 'Zakresy lokalne, globalne i systemowe pcTag',
          detail: 'ACI dzieli pulę `pcTag` na trzy strefy: `1–15` to tagi systemowe (np. `pcTag 15` reprezentuje prefiks L3Out `0.0.0.0/0`), `16–16383` to tagi **globalnie unikalne** dla dostawców usług współdzielonych w zakresie `global` (`EPG-SHARED-DNS-AD` `pcTag 16380`), a `16384–65535` to tagi **lokalne dla VRF** (`EPG-WEB` `16386`, `EPG-APP` `16387`).'
        },
        {
          term: 'Egzekwowanie wejściowe (Ingress) vs wyjściowe (Egress)',
          detail: 'ACI dąży do egzekwowania polityki na **wejściowym przełączniku leaf**, gdy zna on zarówno `sclass`, jak i `dclass` (z tablicy lokalnej, pamięci podręcznej COOP lub trasy LPM L3Out). Jeśli `dclass` jest nieznany na wejściu (ruch kierowany przez proxy spine), wejściowy leaf ustawia bit iVXLAN `DP=0` (`Policy Applied`), zlecając sprawdzenie TCAM **wyjściowemu leafowi**.'
        },
        {
          term: 'Niejawne odrzucenie (Implicit Deny) w trybie Enforced VRF',
          detail: 'Ustawienie `VRF-PROD` w trybie `enforced` programuje regułę przechwytującą `any -> any deny` o niskim priorytecie w `scope 2818049`. Jedynie jawne wpisy kontraktów `permit` lub reguły `Preferred Group` o wyższym priorytecie nadpisują to domyślne odrzucenie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok klasyfikacji sclass/dclass w iVXLAN oraz wyszukiwanie TCAM',
          detail:
            'Przepływ sprzętowy w EuroForge `DC-ALPHA` (`VRF-PROD` VNID `2818049`):\n```\n[Web VM 10.101.1.10] --vlan-101--> [Node 113 Ingress Leaf]\n   1) Classify Port/VLAN -> sclass = 16386 (EPG-WEB)\n   2) Lookup Dst 10.102.1.20 -> Hit! dclass = 16387 (EPG-APP)\n   3) TCAM Zoning Lookup: (scope=2818049, src=16386, dst=16387, TCP dPort=8443)\n      -> Match Rule 4201: action=permit (DP=1, Policy Applied)\n   4) Encap iVXLAN (srcTEP=Node113, dstTEP=Node111, sclass=16386, DP=1)\n      ---> [ALPHA-SPINE-101] ---> [Node 111 Egress Leaf: DP=1 skip TCAM] ---> [App VM]\n```'
        },
        {
          title: 'Dlaczego ruch wewnątrz tego samego EPG omija kontrakty między-EPG',
          detail: 'Gdy nadawca i odbiorca posiadają ten sam `pcTag` (`sclass == dclass`, np. dwa serwery w `EPG-WEB` `pcTag 16386`), przełącznik leaf domyślnie przepuszcza ruch bez kontraktu — chyba że włączono **Intra-EPG Isolation** (`pcEnfPref: isolated`), instalujące regułę blokującą `16386 -> 16386 deny`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj `pcEnfPref` (`enforced` vs `unenforced`) na `VRF-PROD`, poprawne przypisanie `pcTag` (`moquery -c fvAEPg`) oraz zachowanie bitu `DP`. Ryzyko operacyjne: pozostawienie niepożądanej reguły `any-to-any` lub przełączenie `VRF-PROD` na `unenforced` po cichu wyłącza ochronę białej listy w całym VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed zmianą wykonaj migawkę APIC (`configExportP`) i zapisz wynik `show zoning-rule scope <vrf-vnid>`. Jeżeli nowy kontrakt wywoła nieoczekiwane dropy w produkcji, dodaj brakujący filtr lub wycofaj powiązanie `vzBrCP` (`fvRsCons`/`fvRsProv`), zamiast przełączać cały `VRF-PROD` w tryb `unenforced` (poza sytuacją awaryjnego przywracania usługi).'
        }
      ],
      cliTitles: [
        'Inspekcja przydzielonych pcTag dla EPG oraz VRF Scope VNID w APIC (Simulated evidence)',
        'Weryfikacja sprzętowych reguł TCAM zoning-rule i niejawnej blokady na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `VRF-PROD` (`scope: 2818049`, `pcEnfPref: enforced`) oraz rozłączne wartości `pcTag` (`16386` dla `EPG-WEB`, `16387` dla `EPG-APP`); `show zoning-rule scope 2818049` na `Node 111` wyświetla jawne reguły `permit` obok reguły `any -> any implicit deny`.',
      comparisonTable: {
        title: 'Biała lista pcTag w ACI vs tradycyjne bezstanowe listy ACL na interfejsach',
        headers: ['Wymiar polityki', 'Tradycyjny VRF + ACL na interfejsie', 'Biała lista Cisco ACI (`pcTag` + Zoning Rule)'],
        rows: [
          ['Domyślna postawa VRF', 'Zezwolenie na wszystko między SVI bez ACL', 'Niejawna blokada między EPG przy VRF `enforced`'],
          ['Klucz dopasowania reguł', 'Podsieci IPv4/IPv6 na interfejsie routera', '16-bitowy `sclass`/`dclass` (`pcTag`) + VNID VRF'],
          ['Mobilność obciążeń', 'Zmiana IP/VLAN wymusza edycję list ACL', 'EPG `pcTag` podąża za serwerem w całej fabryce'],
          ['Miejsce egzekwowania', 'Ręczne przypisanie do SVI ingress/egress', 'Rozproszony wejściowy ASIC leaf (fallback na wyjściowy przy nieznanym `dclass`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty w EPG-WEB (10.101.1.10) i EPG-APP (10.102.1.20) mają poprawny ARP oraz trasy w VRF-PROD, jednak pakiety giną bez komunikatu',
          causes: [
            '`VRF-PROD` pracuje w trybie `enforced`, a między `EPG-WEB` (`16386`) i `EPG-APP` (`16387`) brakuje kontraktu — ruch trafia na `any -> any implicit deny`.',
            'Wejściowy leaf nie zna `dclass` dla `10.102.1.20`, a wyjściowy leaf (`Node 111`) nie pobrał kontraktu z powodu trybu `On-Demand` lub braku domeny.'
          ],
          resolution: [
            'Wykonaj `show zoning-rule scope 2818049` na wejściowym oraz wyjściowym przełączniku leaf, sprawdzając stan `enabled` reguł `permit` między `16386` a `16387`.',
            'Uruchom `show system internal policy-mgr stats | grep -i drop` lub analizę ELAM, aby potwierdzić odrzucenie przez `implicit deny`.'
          ]
        },
        {
          symptom: 'Komunikacja między EPG-WEB i EPG-APP działa, gdy obie VM są na Node 111, ale zanika po przeniesieniu EPG-WEB na Node 113',
          causes: [
            '`EPG-WEB` ma ustawioną natychmiastowość `On-Demand` lub brakuje mu wiązania `fvRsPathAtt`/VMM na `Node 113`, więc `pcTag 16386` i reguły nie zostały wgrane na `Node 113`.',
            'Zdalny punkt końcowy `10.102.1.20` jest znany tylko lokalnie na `Node 111` bez prawidłowego wdrożenia BD/VRF na `Node 113`.'
          ],
          resolution: [
            'Sprawdź `show zoning-rule scope 2818049` bezpośrednio na `Node 113` i porównaj z `Node 111`.',
            'Zmień `instrImedcy` na `immediate` (gdzie to uzasadnione) lub zweryfikuj obecność `PHYS-DOM-PROD`/`VMM-DOM-VMWARE` na `Node 113`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak w Cisco ACI powiązane są pojęcia `pcTag`, `sclass` oraz `dclass` w płaszczyźnie danych?',
          a: 'B1-B2: Wszystkie trzy dotyczą tego samego identyfikatora grupy bezpieczeństwa: APIC przypisuje `pcTag` do EPG, a układ ASIC używa go jako `sclass` (źródło) i `dclass` (cel). Szczegóły Senior: W `TEN-PRODUCTION` grupa `EPG-WEB` otrzymuje `pcTag 16386`. Na wejściu do `Node 113` klasyfikacja zapisuje `sclass=16386` w nagłówku iVXLAN oraz sprawdza tablicę punktów końcowych dla celu, uzyskując `dclass=16387` (`EPG-APP`) i dopasowując regułę `(scope, sclass, dclass, filter)` w TCAM. Pytanie uzupełniające: Co się dzieje, gdy `dclass` jest nieznany na wejściu? Wejściowy leaf ustawia bit `DP=0` i przekazuje egzekwowanie do wyjściowego leafa.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Cisco ACI dzieli pulę `pcTag` na zakresy `1–15`, `16–16383` oraz `16384–65535` zamiast jednej płaskiej puli?',
          a: 'B1-B2: ACI rozdziela tagi systemowe, globalnych dostawców usług współdzielonych oraz lokalne EPG per VRF, aby lokalne numery `pcTag` mogły się powtarzać w różnych VRF bez kolizji. Szczegóły Senior: Tagi `16384–65535` są lokalne dla VRF (`16386` może oznaczać inny EPG w `VRF-PROD` i w `VRF-DEV`). Natomiast `16–16383` są globalnie unikalne w całej fabryce, dzięki czemu dostawca `EPG-SHARED-DNS-AD` (`pcTag 16380`) jest jednoznaczny między VRF, a `1–15` pełnią role systemowe (np. `pcTag 15` dla zewnętrznego `0.0.0.0/0`). Pytanie uzupełniające: Kiedy EPG przechodzi z lokalnego na globalny `pcTag`? Gdy udostępnia kontrakt o zakresie `global`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakich dokładnie warunkach wejściowy leaf ustawia bit Policy Applied (`DP`) w iVXLAN na `1` zamiast `0`?',
          a: 'B1-B2: Wejściowy leaf ustawia `DP=1`, gdy zna zarówno `sclass`, jak i `dclass` i zastosował kontrakt lokalnie; `DP=0` ustawia, gdy nie zna docelowego `pcTag`. Szczegóły Senior: Gdy `10.102.1.20` znajduje się w lokalnej tablicy lub pamięci COOP przełącznika `Node 113` (lub w trasie LPM L3Out z `dclass`), `Node 113` wykonuje sprawdzenie TCAM i ustawia `DP=1`, aby `Node 111` pominął ponowną kontrolę. Gdy ruch trafia przez proxy spine bez `dclass`, `DP=0` wymusza sprawdzenie TCAM na wyjściowym `Node 111`. Pytanie uzupełniające: Dlaczego `DP=1` oszczędza TCAM na border leafie? Ruch powrotny do znanych hostów jest filtrowany jeszcze przed spine.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Dlaczego Cisco ACI zapisuje `sclass` w zewnętrznym nagłówku iVXLAN zamiast polegać wyłącznie na mapowaniu IP-do-EPG na wyjściowym leafie?',
          a: 'B1-B2: Przenoszenie `sclass` w nagłówku iVXLAN pozwala wyjściowemu leafowi od razu poznać grupę bezpieczeństwa nadawcy bez utrzymywania w całej fabryce tablicy źródłowych IP dla każdego zdalnego hosta. Szczegóły Senior: W `DC-ALPHA` przełącznik `Node 111` nie potrzebuje lokalnych wpisów dla każdej VM na `Node 113` (`EPG-WEB`, `16386`), aby wyegzekwować politykę wyjściową przy `DP=0`: odczytuje `sclass=16386` z iVXLAN, ustala lokalny `dclass=16387` i dopasowuje `(scope, 16386, 16387, filter)` w TCAM nawet przy nakładających się VRF RFC 1918. Pytanie uzupełniające: Co dzieje się przy przejściu przez IPN/ISN? NDO tłumaczy lokalne `sclass` na globalne `pcTag`, zachowując tożsamość między lokalizacjami.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie klasyfikacji pcTag i reguł niejawnego odrzucenia TCAM w VRF-PROD',
        objectives: [
          'Zweryfikować `scope` VNID dla VRF oraz wartości `pcTag` EPG w `TEN-PRODUCTION` za pomocą `moquery`.',
          'Powiązać wpisy TCAM `show zoning-rule` z egzekwowaniem `sclass`/`dclass` na `Node 111`.'
        ],
        steps: [
          'Odpytaj `fvCtx` (`VRF-PROD`) oraz `fvAEPg` (`AP-ERP-3TIER`) na `APIC-ALPHA-01`, zapisując `scope` (`2818049`) i `pcTag` (`16386`, `16387`, `16388`).',
          'Uruchom `show zoning-rule scope 2818049` na `Node 111` przed podpięciem `CON-WEB-TO-APP`, obserwując regułę `any -> any implicit deny`.',
          'Podłącz `CON-WEB-TO-APP` (`TCP/8443`) i ponownie wykonaj `show zoning-rule scope 2818049`, aby potwierdzić nowe `Rule ID` w stanie `enabled`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-con-provider-consumer-semantics
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-provider-consumer-semantics',
    {
      title: 'Семантика Provider (fvRsProv) та Consumer (fvRsCons), порти джерела/призначення та інверсія клієнт-серверних потоків',
      designBrief:
        'Розкрийте напрямковість Consumer проти Provider у контрактах ACI, довівши, як порти клієнта й сервера привʼязуються до fvRsCons і fvRsProv та як помилкова інверсія ролей блокує 3-рівневі потоки.',
      overview:
        'Одне з найчастіших джерел аварій в ACI — плутанина між ролями **Provider (`fvRsProv`) / Consumer (`fvRsCons`)** та напрямом ініціації зʼєднання. У термінології ACI **Provider** — це EPG, який **слухає сервісний порт** (сервер, наприклад `EPG-APP` на `TCP/8443` або `EPG-DB` на `TCP/5432`), тоді як **Consumer** — **клієнт**, що ініціює зʼєднання до цього порту (наприклад, `EPG-WEB`). Коли фільтр задає `Destination Port = 8443` (`Source Port = unspecified`), ACI інтерпретує його в напрямі **Consumer -> Provider** (`EPG-WEB` -> `EPG-APP`) і автоматично генерує зворотне правило (`Provider -> Consumer` із `Source Port = 8443`), якщо ввімкнено `Reverse Filter Ports`.',
      keyConcepts: [
        {
          term: 'Consumer = Клієнт (динамічний sPort), Provider = Сервер (порт прослуховування dPort)',
          detail: 'У `AP-ERP-3TIER` група `EPG-WEB` виступає клієнтом (`fvRsCons`), відкриваючи випадкові високі порти (`49152–65535`) до `EPG-APP` (`fvRsProv`) на порт `TCP/8443`. Тому у фільтрі вказується `sPort=unspecified`, `dPort=8443`. Обмін ролями змушує ACI чекати ініціацію з `EPG-APP` на `EPG-WEB:8443`, блокуючи реальний трафік.'
        },
        {
          term: 'Чому один EPG може бути одночасно Consumer і Provider',
          detail: 'Проміжні рівні архітектури регулярно виконують обидві ролі. `EPG-APP` (`pcTag 16387`) є **Provider** (`fvRsProv`) для `CON-WEB-TO-APP` (`TCP/8443`) і одночасно **Consumer** (`fvRsCons`) для `CON-APP-TO-DB` (`TCP/5432`) та `CON-SHARED-DNS-AD` (`TCP/UDP 53`).'
        },
        {
          term: 'Інверсія клієнт-серверних потоків (Pull-моніторинг проти Push-бекапів)',
          detail: 'Перед привʼязкою `fvRsCons`/`fvRsProv` завжди визначайте ініціатора TCP `SYN` або UDP-запиту. Якщо `EPG-BACKUP` (`16391`) підключається до агента `TCP/9000` на `EPG-DB` (`16388`), то `EPG-BACKUP` — Consumer; якщо БД сама штовхає бекап на порт `TCP/9000` сховища `EPG-BACKUP`, ролі змінюються на протилежні.'
        },
        {
          term: 'Залежність прапорця Stateful та симетрії зворотного трафіку',
          detail: 'За увімкнених `Apply Both Directions` і `Reverse Filter Ports` (типово в APIC) прямий запис (`Consumer -> Provider`, `dPort=8443`) породжує дзеркальне апаратне правило (`Provider -> Consumer`, `sPort=8443`, `tcpRules=est`). Якщо `Provider` і `Consumer` переплутати, обидва напрямки очікуватимуть хибні порти.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ланцюжок Consumer/Provider у 3-рівневому ERP EuroForge та карта напряму портів',
          detail:
            'Топологія з подвійною роллю середнього рівня в `TEN-PRODUCTION / AP-ERP-3TIER`:\n```\n  [EPG-WEB: 16386]                                [EPG-APP: 16387]                                [EPG-DB: 16388]\n   fvRsCons: CON-WEB-TO-APP                        fvRsProv: CON-WEB-TO-APP                        fvRsProv: CON-APP-TO-DB\n       |                                               ^         |                                     ^\n       +--- SYN: sPort=ephemeral, dPort=8443 --------->+         +--- SYN: sPort=ephemeral, dPort=5432 + \n       +<-- SYN-ACK/ACK (est): sPort=8443, dPort=any --+         +<-- SYN-ACK/ACK (est): sPort=5432 ---+\n                                                       |\n                                             fvRsCons: CON-APP-TO-DB\n```'
        },
        {
          title: 'Інтерфейси контрактів (`vzCPIf`) для міжтенантного експорту',
          detail: 'Під час експорту контракту з `TEN-SHARED` (`EPG-SHARED-DNS-AD`) до `TEN-PRODUCTION` постачальник створює **Contract Interface (`vzCPIf`)** (`CON-SHARED-DNS-AD-IF`) у тенанті-споживачі, а EPG-споживач (`EPG-WEB`) привʼязує `fvRsConsIf`, зберігаючи точну семантику портів Consumer -> Provider.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед призначенням `fvRsCons` і `fvRsProv` підтвердьте напрямок `SYN` і порт прослуховування через `netstat`/захоплення пакетів. Операційний ризик: привʼязка `CON-WEB-TO-APP` із `EPG-WEB` як Provider і `EPG-APP` як Consumer із `dPort=8443` миттєво спричинить простій у продакшні (`implicit deny` для `16386 -> 16387 dPort=8443`).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед зміною ролей зафіксуйте `fvRsCons` і `fvRsProv` через `moquery`. Якщо зміна ролей зриває активні сесії, спершу додайте коректну пару `fvRsCons`/`fvRsProv` (або паралельний перехідний контракт), переконайтеся в появі правил у TCAM, і лише потім видаляйте хибні привʼязки.'
        }
      ],
      cliTitles: [
        'Аудит привʼязок Consumer (fvRsCons) та Provider (fvRsProv) в AP-ERP-3TIER (Simulated evidence)',
        'Перевірка прямих і зворотних правил TCAM zoning-rule на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` показує `EPG-WEB` (`fvRsCons`) -> `CON-WEB-TO-APP` -> `EPG-APP` (`fvRsProv`) та `EPG-APP` (`fvRsCons`) -> `CON-APP-TO-DB` -> `EPG-DB` (`fvRsProv`); на `Node 111` команди `show zoning-rule` і `show zoning-filter` підтверджують `16386 -> 16387` (`dstPort 8443`) і `16387 -> 16386` (`srcPort 8443`, `tcpFlags: est`).',
      comparisonTable: {
        title: 'Семантика Consumer (fvRsCons) проти Provider (fvRsProv) в ACI',
        headers: ['Атрибут', 'Consumer EPG (`fvRsCons`)', 'Provider EPG (`fvRsProv`)'],
        rows: [
          ['Роль у TCP/UDP-сесії', 'Клієнт-ініціатор (ефемерний `sPort`)', 'Сервер на сервісному порту (`dPort`)'],
          ['Оцінка фільтра (прямий напрямок)', 'Зіставляє `sPort` (зазвичай `unspecified`)', 'Зіставляє `dPort` (напр. `8443`, `5432`)'],
          ['Оцінка фільтра (зворотний напрямок)', 'Зіставляє `dPort` (зазвичай `unspecified`)', 'Зіставляє `sPort` (напр. `8443`, `5432`)'],
          ['Спільні сервіси / Між-VRF експорт', 'Споживає через `fvRsConsIf` -> `vzCPIf`', 'Експортує `vzBrCP` і отримує глобальний `pcTag` (`16–16383`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CON-WEB-TO-APP привʼязано між EPG-WEB та EPG-APP із фільтром dPort=8443, але Node 111 відкидає TCP SYN з 10.101.1.10 на 10.102.1.20:8443',
          causes: [
            'Інженер помилково призначив `CON-WEB-TO-APP` як `Provided` (`fvRsProv`) на `EPG-WEB` і `Consumed` (`fvRsCons`) на `EPG-APP`.',
            'Унаслідок цього `show zoning-rule` запрограмував `16387 -> 16386` для `dPort=8443` і `16386 -> 16387` для `sPort=8443`, залишивши `16386 -> 16387 dPort=8443` забороненим.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsCons` і `fvRsProv` на обох EPG для виявлення інверсії.',
            'Додайте `fvRsCons` на `EPG-WEB` і `fvRsProv` на `EPG-APP`, перевірте `16386 -> 16387 dstPort 8443` у `show zoning-rule` та видаліть хибні звʼязки.'
          ]
        },
        {
          symptom: 'Завдання бекапу між EPG-BACKUP та EPG-DB проходять контрольне керування, але потоки даних TCP/9000 обриваються',
          causes: [
            'Керуючі зʼєднання (`TCP/443`) ініціює `EPG-BACKUP`, тоді як потік даних (`TCP/9000`) ініціює `EPG-DB` у бік `EPG-BACKUP` (push-модель).',
            'Обʼєднання обох портів в один контракт із `EPG-BACKUP` як Consumer залишає `EPG-DB -> EPG-BACKUP dPort=9000` без дозволу.'
          ],
          resolution: [
            'Розділіть потоки на два контракти (`CON-BACKUP-CTRL` із Consumer `EPG-BACKUP` і `CON-BACKUP-DATA` із Consumer `EPG-DB` -> Provider `EPG-BACKUP` `TCP/9000`).',
            'Перевірте обидва напрямки через `show zoning-rule scope 2818049 | grep -E "16388|16391"`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ACI інтерпретує фільтр із `dPort=5432` і `sPort=unspecified` відносно Provider та Consumer EPG?',
          a: 'B1-B2: ACI завжди трактує порти призначення фільтра в напрямі від Consumer до Provider — тобто Consumer підключається до `dPort=5432` на Provider. Деталі Senior: У `CON-APP-TO-DB` група `EPG-APP` (`fvRsCons`) звертається до `EPG-DB` (`fvRsProv`) на `dPort=5432`. При увімкненому `Reverse Filter Ports` APIC створює зворотний фільтр `sPort=5432` (`dPort=unspecified`) для відповідей від `EPG-DB` до `EPG-APP`. Уточнення: Що робити для симетричних портів на кшталт NTP (`UDP/123`) або BGP (`TCP/179`)? Задавайте порти в обох термах або розділяйте напрямлені Subject.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи може один EPG одночасно споживати й надавати один і той самий контракт або різні контракти для сусідніх рівнів?',
          a: 'B1-B2: Так, EPG може бути Provider для одного рівня і Consumer для іншого, а також одночасно споживати й надавати той самий контракт для симетричної взаємодії між двома EPG. Деталі Senior: `EPG-APP` надає `CON-WEB-TO-APP` для `EPG-WEB` і споживає `CON-APP-TO-DB` від `EPG-DB`. Якщо два EPG одночасно мають `fvRsCons` і `fvRsProv` для одного контракту, ACI генерує правила для обох пар; натомість трафік усередині одного EPG контракту не потребує. Уточнення: Чи відкриває контракт трафік усередині ізольованого EPG? Ні, без спеціального внутрішнього винятку.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому інвертована привʼязка Provider/Consumer часто збиває з пантелику інженерів, які дивляться лише на APIC Faults?',
          a: 'B1-B2: APIC не підіймає жодних помилок (faults), коли Provider і Consumer переплутані, адже обʼєкти MIT розвʼязуються коректно — просто в TCAM програмується зворотний напрям портів. Деталі Senior: Оскільки `fvRsProv` на `EPG-WEB` і `fvRsCons` на `EPG-APP` є валідними обʼєктами, Health Score лишається 100%, а `show zoning-rule` показує `enabled`. Лише зіставлення `SrcEPG`, `DstEPG` та `FilterID` на leaf доводить інверсію. Уточнення: Як запобігти цьому в CI/CD? Дотримуватися іменування `CON-<CONSUMER>-TO-<PROVIDER>` і автотестів `zoning-rule`.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час міграції недокументованого застарілого застосунку до `VRF-PROD` як детерміновано відрізнити Consumer від Provider перед створенням контрактів?',
          a: 'B1-B2: Перевірте активні сокети прослуховування TCP/UDP (`ss -tulpn` або NetFlow/SPAN), щоб визначити хост із фіксованим портом — саме він належить до Provider EPG, а хости з ефемерними портами є Consumer. Деталі Senior: Орієнтація на назви на кшталт «сервер бекапу» призводить до інверсії ролей (`Exercise #05` проти `#04`). Зіставлення `SYN`-пакетів і портів `LISTEN` (`10.102.1.20:8443`, `10.103.1.10:5432`) під час тимчасового етапу в `Preferred Group` дає точні кортежі `(Consumer, Provider, dPort)` до ввімкнення білого списку. Уточнення: Що робити для RPC із зворотними викликами? Захопіть обидва напрямки і розділіть на два контракти.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка орієнтації портів Consumer/Provider та збою при інверсії ролей',
        objectives: [
          'Налаштувати `CON-WEB-TO-APP` (`TCP/8443`) із `EPG-WEB` як Consumer і `EPG-APP` як Provider.',
          'Спостерігати інверсію правил TCAM `zoning-rule` у разі заміни `fvRsProv` і `fvRsCons` місцями.'
        ],
        steps: [
          'Перегляньте `vzEntry` для `FIL-HTTPS-8443` (`prot=tcp`, `sFromPort=unspecified`, `dFromPort=8443`) через `moquery`.',
          'Підтвердьте у `show zoning-rule scope 2818049` на `Node 111`, що `16386 -> 16387` відповідає `dPort 8443`, а `16387 -> 16386` — `sPort 8443`.',
          'Протестуйте інвертований тестовий контракт у лабораторному VRF і зафіксуйте перевернуті фільтри `sPort`/`dPort`.'
        ]
      }
    },
    {
      title: 'Semantyka Provider (fvRsProv) vs Consumer (fvRsCons), porty źródłowe/docelowe i odwracanie przepływów klient-serwer',
      designBrief:
        'Wyjaśnij kierunkowość Consumer vs Provider w kontraktach ACI, dowodząc, jak definicje portów klienta i serwera wiążą się z fvRsCons/fvRsProv oraz jak zamiana ról przerywa przepływy 3-warstwowe.',
      overview:
        'Jedną z najczęstszych przyczyn awarii w ACI jest mylenie ról **Provider (`fvRsProv`) / Consumer (`fvRsCons`)** z kierunkiem inicjowania ruchu. W terminologii ACI **Provider** to EPG nasłuchujący na **porcie usługi** (serwer, np. `EPG-APP` na `TCP/8443` lub `EPG-DB` na `TCP/5432`), podczas gdy **Consumer** to **klient** inicjujący połączenia na ten port (np. `EPG-WEB`). Gdy filtr określa `Destination Port = 8443` (`Source Port = unspecified`), ACI interpretuje go w kierunku **Consumer -> Provider** (`EPG-WEB` -> `EPG-APP`) i automatycznie tworzy regułę powrotną (`Provider -> Consumer` z `Source Port = 8443`), gdy aktywna jest opcja `Reverse Filter Ports`.',
      keyConcepts: [
        {
          term: 'Consumer = Klient (losowy sPort), Provider = Serwer (port nasłuchu dPort)',
          detail: 'W `AP-ERP-3TIER` grupa `EPG-WEB` działa jako klient (`fvRsCons`), otwierając losowe porty wysokie (`49152–65535`) do `EPG-APP` (`fvRsProv`) nasłuchującego na `TCP/8443`. Dlatego filtr ma `sPort=unspecified`, `dPort=8443`. Zamiana `fvRsCons` i `fvRsProv` powoduje, że ACI oczekuje inicjacji z `EPG-APP` do `EPG-WEB:8443`.'
        },
        {
          term: 'Dlaczego jeden EPG może być jednocześnie Consumerem i Providerem',
          detail: 'Warstwy pośrednie regularnie pełnią obie role. `EPG-APP` (`pcTag 16387`) jest **Providerem** (`fvRsProv`) dla `CON-WEB-TO-APP` (`TCP/8443`) oraz jednocześnie **Consumerem** (`fvRsCons`) dla `CON-APP-TO-DB` (`TCP/5432`) i `CON-SHARED-DNS-AD` (`TCP/UDP 53`).'
        },
        {
          term: 'Odwrócone przepływy klient-serwer (Pull monitoringu vs Push kopii zapasowej)',
          detail: 'Przed przypisaniem `fvRsCons`/`fvRsProv` należy sprawdzić, która strona wysyła `SYN` lub żądanie UDP. Jeśli `EPG-BACKUP` (`16391`) łączy się z agentem `TCP/9000` na `EPG-DB` (`16388`), `EPG-BACKUP` jest Consumerem; jeśli baza wypycha dane do `TCP/9000` na `EPG-BACKUP`, role się odwracają.'
        },
        {
          term: 'Flaga Stateful i zależność od symetrii ruchu powrotnego',
          detail: 'Przy włączonych `Apply Both Directions` i `Reverse Filter Ports` (domyślnych w APIC) wpis prosty (`Consumer -> Provider`, `dPort=8443`) generuje regułę lustrzaną (`Provider -> Consumer`, `sPort=8443`, `tcpRules=est`). Odwrócenie ról psuje oczekiwane porty w obu kierunkach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Łańcuch Consumer/Provider w 3-warstwowym ERP EuroForge i mapa kierunków portów',
          detail:
            'Topologia dwurolnej warstwy pośredniej w `TEN-PRODUCTION / AP-ERP-3TIER`:\n```\n  [EPG-WEB: 16386]                                [EPG-APP: 16387]                                [EPG-DB: 16388]\n   fvRsCons: CON-WEB-TO-APP                        fvRsProv: CON-WEB-TO-APP                        fvRsProv: CON-APP-TO-DB\n       |                                               ^         |                                     ^\n       +--- SYN: sPort=ephemeral, dPort=8443 --------->+         +--- SYN: sPort=ephemeral, dPort=5432 + \n       +<-- SYN-ACK/ACK (est): sPort=8443, dPort=any --+         +<-- SYN-ACK/ACK (est): sPort=5432 ---+\n                                                       |\n                                             fvRsCons: CON-APP-TO-DB\n```'
        },
        {
          title: 'Interfejsy kontraktów (`vzCPIf`) w eksporcie międzydzierżawcowym',
          detail: 'Podczas eksportu kontraktu z `TEN-SHARED` (`EPG-SHARED-DNS-AD`) do `TEN-PRODUCTION` dostawca tworzy **Contract Interface (`vzCPIf`)** (`CON-SHARED-DNS-AD-IF`) w dzierżawcy konsumenta, a `EPG-WEB` dowiązuje `fvRsConsIf`, zachowując identyczną semantykę portów Consumer -> Provider.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed ustawieniem `fvRsCons` i `fvRsProv` zweryfikuj stronę wysyłającą `SYN` i port nasłuchujący przez `netstat`/tcpdump. Ryzyko operacyjne: zamiana ról w `CON-WEB-TO-APP` (`EPG-WEB` jako Provider, `EPG-APP` jako Consumer przy `dPort=8443`) natychmiast powoduje awarię produkcji (`implicit deny` dla `16386 -> 16387 dPort=8443`).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed modyfikacją zapisz bieżące `fvRsCons` i `fvRsProv` przez `moquery`. Jeśli zamiana ról zrywa aktywne sesje, najpierw dodaj poprawne powiązania `fvRsCons`/`fvRsProv` (lub tymczasowy kontrakt równoległy), sprawdź pojawienie się reguł w TCAM i dopiero potem usuń błędne powiązania.'
        }
      ],
      cliTitles: [
        'Audyt powiązań Consumer (fvRsCons) i Provider (fvRsProv) w AP-ERP-3TIER (Simulated evidence)',
        'Weryfikacja reguł TCAM zoning-rule w obu kierunkach na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `EPG-WEB` (`fvRsCons`) -> `CON-WEB-TO-APP` -> `EPG-APP` (`fvRsProv`) oraz `EPG-APP` (`fvRsCons`) -> `CON-APP-TO-DB` -> `EPG-DB` (`fvRsProv`); na `Node 111` polecenia `show zoning-rule` i `show zoning-filter` potwierdzają `16386 -> 16387` (`dstPort 8443`) oraz `16387 -> 16386` (`srcPort 8443`, `tcpFlags: est`).',
      comparisonTable: {
        title: 'Semantyka Consumer (fvRsCons) vs Provider (fvRsProv) w ACI',
        headers: ['Cecha', 'Consumer EPG (`fvRsCons`)', 'Provider EPG (`fvRsProv`)'],
        rows: [
          ['Rola w sesji TCP/UDP', 'Klient inicjujący ruch (efemeryczny `sPort`)', 'Serwer na porcie usługi (`dPort`)'],
          ['Dopasowanie filtra (w przód)', 'Sprawdza `sPort` (zwykle `unspecified`)', 'Sprawdza `dPort` (np. `8443`, `5432`)'],
          ['Dopasowanie filtra (powrót)', 'Sprawdza `dPort` (zwykle `unspecified`)', 'Sprawdza `sPort` (np. `8443`, `5432`)'],
          ['Usługi współdzielone / Inter-VRF', 'Konsumuje przez `fvRsConsIf` -> `vzCPIf`', 'Eksportuje `vzBrCP` i otrzymuje globalny `pcTag` (`16–16383`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CON-WEB-TO-APP łączy EPG-WEB i EPG-APP z filtrem dPort=8443, lecz Node 111 odrzuca pakiety TCP SYN z 10.101.1.10 do 10.102.1.20:8443',
          causes: [
            'Inżynier omyłkowo podpiął `CON-WEB-TO-APP` jako `Provided` (`fvRsProv`) na `EPG-WEB` oraz `Consumed` (`fvRsCons`) na `EPG-APP`.',
            'W rezultacie `show zoning-rule` zaprogramował `16387 -> 16386` dla `dPort=8443` oraz `16386 -> 16387` dla `sPort=8443`, blokując ruch klientów do `8443`.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvRsCons` i `fvRsProv` na obu EPG, aby wykryć odwrócenie ról.',
            'Dodaj `fvRsCons` na `EPG-WEB` oraz `fvRsProv` na `EPG-APP`, potwierdź `16386 -> 16387 dstPort 8443` w `show zoning-rule`, a następnie usuń błędne powiązania.'
          ]
        },
        {
          symptom: 'Zadania backupu między EPG-BACKUP i EPG-DB przechodzą warstwę sterującą, ale strumienie danych TCP/9000 są odrzucane',
          causes: [
            'Połączenia sterujące (`TCP/443`) inicjuje `EPG-BACKUP`, natomiast strumień danych (`TCP/9000`) inicjuje `EPG-DB` w kierunku `EPG-BACKUP` (model push).',
            'Umieszczenie obu portów w jednym kontrakcie z `EPG-BACKUP` jako Consumerem pozostawia `EPG-DB -> EPG-BACKUP dPort=9000` zablokowane.'
          ],
          resolution: [
            'Rozdziel ruch na dwa kontrakty (`CON-BACKUP-CTRL` z Consumerem `EPG-BACKUP` oraz `CON-BACKUP-DATA` z Consumerem `EPG-DB` -> Providerem `EPG-BACKUP` `TCP/9000`).',
            'Zweryfikuj oba kierunki w `show zoning-rule scope 2818049 | grep -E "16388|16391"`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak ACI interpretuje filtr z `dPort=5432` i `sPort=unspecified` względem grup Provider i Consumer EPG?',
          a: 'B1-B2: ACI zawsze ocenia porty docelowe filtra w kierunku od Consumera do Providera, czyli Consumer łączy się do `dPort=5432` na Providerze. Szczegóły Senior: W `CON-APP-TO-DB` grupa `EPG-APP` (`fvRsCons`) wysyła pakiety do `EPG-DB` (`fvRsProv`) na `dPort=5432`. Przy włączonym `Reverse Filter Ports` APIC automatycznie generuje regułę powrotną `sPort=5432` (`dPort=unspecified`) dla odpowiedzi z `EPG-DB` do `EPG-APP`. Pytanie uzupełniające: Co przy portach symetrycznych takich jak NTP (`UDP/123`) czy BGP (`TCP/179`)? Użyj osobnych kierunków lub jawnych portów w obu termach.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy jeden EPG może jednocześnie konsumować i dostarczać ten sam kontrakt lub pełnić obie role dla sąsiednich warstw?',
          a: 'B1-B2: Tak, EPG może być Providerem dla jednej warstwy i Consumerem dla drugiej, a także jednocześnie konsumować i dostarczać ten sam kontrakt przy symetrycznej komunikacji między dwoma EPG. Szczegóły Senior: `EPG-APP` dostarcza `CON-WEB-TO-APP` do `EPG-WEB` i konsumuje `CON-APP-TO-DB` z `EPG-DB`. Gdy dwa EPG jednocześnie posiadają `fvRsCons` i `fvRsProv` dla jednego kontraktu, ACI tworzy reguły dla obu kierunków, natomiast ruch wewnątrz jednego EPG nie wymaga kontraktu. Pytanie uzupełniające: Czy kontrakt otwiera ruch wewnątrz izolowanego EPG? Nie, wymaga to osobnej polityki izolacji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego zamiana ról Provider/Consumer często myli inżynierów sprawdzających wyłącznie zakładkę Faults w APIC?',
          a: 'B1-B2: APIC nie zgłasza żadnych błędów (faults) po zamianie ról Provider i Consumer, ponieważ obiekty MIT są składniowo poprawne — jedynie w TCAM programowany jest odwrotny kierunek portów. Szczegóły Senior: `fvRsProv` na `EPG-WEB` oraz `fvRsCons` na `EPG-APP` dają 100% Health Score i stan `enabled` w `show zoning-rule`. Dopiero kontrola kolumn `SrcEPG`, `DstEPG` oraz `FilterID` na przełączniku leaf ujawnia błąd kierunku. Pytanie uzupełniające: Jak zapobiegać takim pomyłkom w CI/CD? Stosować nazewnictwo `CON-<CONSUMER>-TO-<PROVIDER>` i asercje `zoning-rule`.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas migracji nieudokumentowanej starszej aplikacji do `VRF-PROD` jak deterministycznie odróżnić Consumera od Providera przed utworzeniem kontraktów?',
          a: 'B1-B2: Sprawdź aktywne gniazda nasłuchujące TCP/UDP (`ss -tulpn` lub NetFlow/SPAN), aby wskazać hosta ze stałym portem nasłuchu — ten host należy do Provider EPG, a hosty inicjujące z portów efemerycznych są Consumerem. Szczegóły Senior: Sugerowanie się nazwami typu „serwer backupu” powoduje awarie odwróconych ról (`Exercise #05` vs `#04`). Korelacja pakietów `SYN` i gniazd `LISTEN` (`10.102.1.20:8443`, `10.103.1.10:5432`) w trakcie etapu przejściowego w `Preferred Group` pozwala precyzyjnie ustalić krotki `(Consumer, Provider, dPort)` przed włączeniem białej listy. Pytanie uzupełniające: Co przy protokołach RPC ze zwrotnymi wywołaniami? Zarejestruj oba kierunki i zamodeluj dwa osobne kontrakty.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja orientacji portów Consumer/Provider i awarii przy zamianie ról',
        objectives: [
          'Skonfigurować `CON-WEB-TO-APP` (`TCP/8443`) z `EPG-WEB` jako Consumerem i `EPG-APP` jako Providerem.',
          'Zaobserwować odwrócenie reguł TCAM `zoning-rule` po zamianie `fvRsProv` i `fvRsCons`.'
        ],
        steps: [
          'Sprawdź `vzEntry` w `FIL-HTTPS-8443` (`prot=tcp`, `sFromPort=unspecified`, `dFromPort=8443`) przez `moquery`.',
          'Potwierdź w `show zoning-rule scope 2818049` na `Node 111`, że `16386 -> 16387` mapuje na `dPort 8443`, a `16387 -> 16386` na `sPort 8443`.',
          'Przetestuj odwrócony kontrakt testowy w VRF laboratoryjnym i zaobserwuj zamianę filtrów `sPort`/`dPort`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-con-contracts-subjects-filters-entries
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-contracts-subjects-filters-entries',
    {
      title: 'Ієрархія контрактів (vzBrCP -> vzSubj -> vzFilter -> vzEntry), двонаправленість Apply Both та Reverse Filter Ports',
      designBrief:
        'Розберіть дерево обʼєктів контракту APIC (vzBrCP, vzSubj, vzRsSubjFiltAtt, vzFilter, vzEntry) і доведіть, як прапорці Apply Both Directions та Reverse Filter Ports компілюються у два окремі правила TCAM.',
      overview:
        'Контракт Cisco ACI — це не плаский рядок фаєрвола, а чотирирівнева ієрархія обʼєктів у MIT: **Contract (`vzBrCP`)** -> **Subject (`vzSubj`)** -> **Filter (`vzFilter`)** -> **Filter Entry (`vzEntry`)**. Субʼєкти привʼязують фільтри через `vzRsSubjFiltAtt` (або окремі контейнери `vzInTerm` / `vzOutTerm`) та додають політики QoS або Service Graph (`vzRsSubjGraphAtt`). Два прапорці на `vzSubj` — **`Apply Both Directions`** та **`Reverse Filter Ports` (`revFltPorts: yes|no`)** — визначають, чи APIC згенерує одне односпрямоване правило TCAM, чи пару прямого та інвертованого за портами правил.',
      keyConcepts: [
        {
          term: 'Чотирирівнева модель MIT (`vzBrCP` -> `vzSubj` -> `vzFilter` -> `vzEntry`)',
          detail: '`vzBrCP` задає область видимості `scope` (`context`, `tenant`, `application-profile`, `global`). Дочірній `vzSubj` групує фільтри та дію (`permit`, `redirect`, `log`). `vzFilter` є багаторазовим контейнером із одним чи кількома `vzEntry` (`etherT`, `prot`, `sFromPort`/`sToPort`, `dFromPort`/`dToPort`, `tcpRules`, `stateful`).'
        },
        {
          term: 'Apply Both Directions (єдиний `vzSubj` проти `vzInTerm` / `vzOutTerm`)',
          detail: 'Коли `Apply Both Directions` увімкнено (типово), фільтри під `vzSubj` діють в обох напрямках. Якщо прапорець знято (`applyBoth=no`), `vzSubj` розпадається на `vzInTerm` (Consumer -> Provider) та `vzOutTerm` (Provider -> Consumer), вимагаючи окремого призначення фільтрів для зворотних пакетів.'
        },
        {
          term: 'Reverse Filter Ports (`revFltPorts: yes` проти `no`)',
          detail: 'Коли увімкнені обидва прапорці, запис `dPort=8443` компілюється у два фільтри: прямий (`dPort=8443`) і зворотний (`sPort=8443`). Якщо ж `revFltPorts=no` при увімкненому `Apply Both`, **обидва** напрямки перевіряють `dPort=8443` — що ламає зворотний клієнтський трафік на ефемерні порти!'
        },
        {
          term: 'Директиви (`log`, `no-stats`) та дисципліна `etherT`',
          detail: 'Запис `vzEntry` із `etherT=ip` охоплює IPv4/IPv6; `directives=log` на `vzRsSubjFiltAtt` копіює збіги до рушія журналювання `acllog` на leaf. Уникайте широкого `prot=unspecified`, якщо не потрібен повний дозвіл усього IP-трафіку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця компіляції контракту: комбінації Apply Both та Reverse Filter Ports',
          detail:
            'Підсумкові правила TCAM для `CON-WEB-TO-APP` (`vzEntry`: `prot=tcp, sPort=any, dPort=8443, stateful=yes`):\n```\n1) applyBoth=yes, revFltPorts=yes (STANDARD CLIENT-SERVER):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit\n   Rule B: 16387 (APP) -> 16386 (WEB) | tcp sPort=8443, flags=est    | permit\n\n2) applyBoth=yes, revFltPorts=no (BROKEN FOR NORMAL CLIENT-SERVER):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit\n   Rule B: 16387 (APP) -> 16386 (WEB) | tcp dPort=8443               | permit  <-- Return to ephemeral port DROPPED!\n\n3) applyBoth=no (vzInTerm only: dPort=8443, vzOutTerm empty):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit  <-- Return packets DROPPED!\n```'
        },
        {
          title: 'Перевикористання фільтрів через `common` проти локальних фільтрів тенанта',
          detail: 'Фільтри в `uni/tn-common` видно всім тенантам (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`), тоді як фільтри в `uni/tn-TEN-PRODUCTION` обмежені одним тенантом. Стандартизація спільних L4-фільтрів у `common` запобігає розбіжностям прапорців між командами.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед редагуванням живих контрактів перевіряйте `revFltPorts`, `applyBoth` і заповненість `vzInTerm`/`vzOutTerm`. Операційний ризик: зняття `Reverse Filter Ports` на активному `vzSubj` (або перехід на `vzInTerm` без зворотного запису у `vzOutTerm`) миттєво блокує весь зворотний трафік встановлених сесій у `VRF-PROD`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: експортуйте JSON `uni/tn-TEN-PRODUCTION/brc-CON-*` перед зміною прапорців `vzSubj`. У разі втрати зворотного трафіку поверніть `revFltPorts="yes"` або повторно завантажте збережений JSON `vzBrCP` і перевірте обидва `zoning-rule` на `Node 111`.'
        }
      ],
      cliTitles: [
        'Перевірка ієрархії vzBrCP, vzSubj, vzFilter та vzEntry на APIC (Simulated evidence)',
        'Перевірка скомпільованих записів у таблиці zoning-filter на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує наявність у `CON-WEB-TO-APP` обʼєкта `vzSubj` (`revFltPorts: yes`) із посиланням на `vzFilter`/`vzEntry` (`prot: tcp`, `dFromPort: 8443`); на `Node 111` команда `show zoning-filter` доводить компіляцію двох окремих фільтрів (`Filter 12` `dstPort=8443` і `Filter 13` `srcPort=8443`, `tcpFlags=est`).',
      comparisonTable: {
        title: 'Рівні обʼєктів контракту ACI та поведінка прапорців напряму',
        headers: ['Клас MIT', 'Роль в ієрархії контракту', 'Ключові операційні атрибути'],
        rows: [
          ['`vzBrCP`', 'Контейнер контракту верхнього рівня', '`scope` (`context`, `tenant`, `application-profile`, `global`), `prio`'],
          ['`vzSubj`', 'Субʼєкт, що обʼєднує фільтри, QoS і Service Graph', '`revFltPorts` (`yes`/`no`), `applyBoth` (`vzSubj` vs `vzInTerm`/`vzOutTerm`)'],
          ['`vzRsSubjFiltAtt`', 'Звʼязує Subject із Filter і дією', '`action` (`permit`/`deny`), `directives` (`log`, `no-stats`)'],
          ['`vzFilter` / `vzEntry`', 'Багаторазові критерії L2–L4', '`etherT`, `prot`, `sFromPort`/`sToPort`, `dFromPort`/`dToPort`, `stateful`, `tcpRules`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти EPG-WEB надсилають TCP SYN до EPG-APP:8443 і пакети доходять до EPG-APP, але відповіді SYN-ACK не повертаються до EPG-WEB',
          causes: [
            'На `vzSubj` вимкнено `Apply Both Directions` (`vzInTerm` містить `dPort=8443`, а `vzOutTerm` порожній).',
            '`Apply Both Directions` увімкнено, але `Reverse Filter Ports` (`revFltPorts`) має значення `no`, змушуючи зворотні пакети шукати `dPort=8443` замість `sPort=8443`.'
          ],
          resolution: [
            'Перевірте `moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree` щодо `revFltPorts` і наявності `vzInTerm`/`vzOutTerm`.',
            'Увімкніть `Apply Both Directions` + `Reverse Filter Ports` (або додайте `sPort=8443` до `vzOutTerm`) та підтвердьте обидва напрямки на `Node 111`.'
          ]
        },
        {
          symptom: 'Зміна спільного фільтра в тенанті common несподівано змінила правила портів у неповʼязаних контрактах TEN-PRODUCTION і TEN-DEVELOPMENT',
          causes: [
            'Фільтри (`vzFilter`) підключаються за посиланням (`vzRsSubjFiltAtt`), а не копіюються за значенням.',
            'Редагування спільного `vzFilter` у `common` одразу перекомпільовує `zoning-filter` для всіх контрактів, які на нього посилаються.'
          ],
          resolution: [
            'Перед редагуванням виконайте `moquery -c vzRsSubjFiltAtt -f \'vz.RsSubjFiltAtt.tDn*"<filter-name>"\'` для оцінки зони впливу.',
            'Для специфічних портів або прапорців `stateful` клонуйте окремий `vzFilter` усередині `TEN-PRODUCTION`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається в апаратному TCAM leaf, якщо на Subject увімкнено `Apply Both Directions`, але вимкнено `Reverse Filter Ports`?',
          a: 'B1-B2: Обидва напрямки використовують однаковий фільтр порту призначення, що блокує звичайну відповідь клієнту, оскільки зворотні пакети несуть сервісний порт у полі джерела. Деталі Senior: За `dPort=8443` і `revFltPorts=no` напрям `Consumer -> Provider` зіставляє `dPort=8443`, і `Provider -> Consumer` теж шукає `dPort=8443`. Відповіді з `EPG-APP:8443` на `EPG-WEB:51234` відкидаються неявною забороною, а `EPG-APP` натомість отримує дозвіл ініціювати до `EPG-WEB:8443`. Уточнення: Коли `revFltPorts=no` доречний? Лише для симетричних протоколів із фіксованими портами (IKE `UDP/500->500`) або ICMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Навіщо архітектору ACI навмисно вимикати `Apply Both Directions` і використовувати `vzInTerm` та `vzOutTerm` окремо?',
          a: 'B1-B2: Розділення на In/Out термини дає змогу задавати асиметричні правила портів, журналювання або QoS у кожному напрямку трафіку. Деталі Senior: Коли `Consumer -> Provider` потребує іншого набору прапорців, окремого `directives=log`, суворої фільтрації `syn` проти `est` чи асиметричного Service Graph порівняно зі зворотним напрямком, `vzInTerm` (`Cons -> Prov`) і `vzOutTerm` (`Prov -> Cons`) забезпечують точковий контроль над кожним записом TCAM. Уточнення: Який клас MIT містить посилання на фільтри в цьому режимі? `vzInTerm` та `vzOutTerm` як дочірні обʼєкти `vzSubj`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як атрибути `consMatchT` та `provMatchT` на `vzSubj` впливають на оцінку кількох фільтрів чи міток?',
          a: 'B1-B2: Вони визначають логіку збігу кількох міток або фільтрів (`AtleastOne`, `All`, `AtmostOne`, `None`) для споживача та постачальника. Деталі Senior: Типово використовується `AtleastOne` (логічне АБО); зміна `consMatchT` чи `provMatchT` на `All` вимагає одночасного збігу всіх міток перед генерацією правила — корисно для суворої комбінації тегів, але помилкове встановлення `All` без міток на EPG може заблокувати створення правил. Уточнення: Де зберігаються ці атрибути? Безпосередньо в `vzSubj`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому EuroForge варто уникати спільного змінюваного `vzFilter` між критичними продакшн-контрактами ERP та пісочницею розробки?',
          a: 'B1-B2: Бо субʼєкти посилаються на `vzFilter` за вказівником, тож будь-яка правка порту для тестової пісочниці миттєво перекомпільовує правила TCAM у продакшн-контрактах ERP. Деталі Senior: Якщо `CON-WEB-TO-APP` у `TEN-PRODUCTION` і тестовий контракт у `TEN-DEVELOPMENT` посилаються на один фільтр `FIL-APP-PORTS` у `common`, додавання `TCP/8080` чи зняття `stateful="yes"` під час тестування одразу відкриє `8080` у `VRF-PROD`. Тримайте в `common` лише незмінні базові примітиви (`FIL-DNS-53`, `FIL-HTTPS-443`), а прикладні фільтри — усередині власних тенантів. Уточнення: Як перевірити залежності фільтра? Через `moquery -c vzRsSubjFiltAtt`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння компіляції revFltPorts=yes та односпрямованого vzInTerm/vzOutTerm',
        objectives: [
          'Дослідити повне піддерево MIT `vzBrCP -> vzSubj -> vzFilter -> vzEntry` у `TEN-PRODUCTION`.',
          'Перевірити вплив `revFltPorts` та `vzInTerm`/`vzOutTerm` на вивід `show zoning-rule` і `show zoning-filter` на `Node 111`.'
        ],
        steps: [
          'Запитайте `moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree` і зафіксуйте прапорці `revFltPorts` та `stateful`.',
          'Виконайте `show zoning-filter` на `Node 111` для прямого та зворотного ID фільтра.',
          'Створіть тестовий контракт у `TEN-DEVELOPMENT` з `applyBoth=no` і заповненим лише `vzInTerm`, переконавшись у появі тільки одного односпрямованого правила в `show zoning-rule`.'
        ]
      }
    },
    {
      title: 'Hierarchia kontraktów (vzBrCP -> vzSubj -> vzFilter -> vzEntry), dwukierunkowe Apply Both i Reverse Filter Ports',
      designBrief:
        'Przeanalizuj drzewo obiektów kontraktu w APIC (vzBrCP, vzSubj, vzRsSubjFiltAtt, vzFilter, vzEntry) i udowodnij, jak flagi Apply Both Directions oraz Reverse Filter Ports kompilują się do dwóch odrębnych reguł TCAM.',
      overview:
        'Kontrakt Cisco ACI nie jest płaską regułą zapory, lecz czteropoziomową hierarchią obiektów wielokrotnego użytku w MIT: **Contract (`vzBrCP`)** -> **Subject (`vzSubj`)** -> **Filter (`vzFilter`)** -> **Filter Entry (`vzEntry`)**. Podmioty (`vzSubj`) dowiązują filtry przez `vzRsSubjFiltAtt` (lub rozdzielone kontenery `vzInTerm` / `vzOutTerm`) i podłączają opcjonalny QoS lub Service Graph (`vzRsSubjGraphAtt`). Dwie flagi logiczne na `vzSubj` — **`Apply Both Directions`** oraz **`Reverse Filter Ports` (`revFltPorts: yes|no`)** — decydują, czy APIC wygeneruje jedną regułę jednokierunkową, czy parę reguł z odwróceniem portów.',
      keyConcepts: [
        {
          term: 'Czteropoziomowy model MIT (`vzBrCP` -> `vzSubj` -> `vzFilter` -> `vzEntry`)',
          detail: '`vzBrCP` definiuje zasięg `scope` (`context`, `tenant`, `application-profile`, `global`). Potomny `vzSubj` grupuje kryteria oraz akcję (`permit`, `redirect`, `log`). `vzFilter` to współdzielony kontener z wpisami `vzEntry` określającymi `etherT`, `prot`, `sFromPort`/`sToPort`, `dFromPort`/`dToPort`, `tcpRules` oraz `stateful`.'
        },
        {
          term: 'Apply Both Directions (wspólny `vzSubj` vs `vzInTerm` / `vzOutTerm`)',
          detail: 'Gdy `Apply Both Directions` jest aktywne (domyślnie), filtry pod `vzSubj` działają w obu kierunkach. Po wyłączeniu (`applyBoth=no`) obiekt `vzSubj` rozdziela się na `vzInTerm` (Consumer -> Provider) i `vzOutTerm` (Provider -> Consumer), wymagając osobnych wpisów dla ruchu powrotnego.'
        },
        {
          term: 'Reverse Filter Ports (`revFltPorts: yes` vs `no`)',
          detail: 'Przy włączonych obu flagach wpis `dPort=8443` kompiluje się do dwóch filtrów: prostego (`dPort=8443`) i powrotnego (`sPort=8443`). Gdy `revFltPorts=no` przy włączonym `Apply Both`, **oba** kierunki sprawdzają `dPort=8443` — blokując normalne odpowiedzi TCP kierowane na porty efemeryczne klienta!'
        },
        {
          term: 'Dyrektywy (`log`, `no-stats`) oraz dyscyplina `etherT`',
          detail: 'Wpis `vzEntry` z `etherT=ip` dopasowuje IPv4/IPv6; atrybut `directives=log` na `vzRsSubjFiltAtt` kieruje kopie pakietów do mechanizmu `acllog` na przełączniku leaf. Unikaj szerokiego `prot=unspecified`, jeśli nie zamierzasz otworzyć całego ruchu IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz kompilacji kontraktu: kombinacje Apply Both oraz Reverse Filter Ports',
          detail:
            'Wynikowe reguły TCAM dla `CON-WEB-TO-APP` (`vzEntry`: `prot=tcp, sPort=any, dPort=8443, stateful=yes`):\n```\n1) applyBoth=yes, revFltPorts=yes (STANDARD CLIENT-SERVER):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit\n   Rule B: 16387 (APP) -> 16386 (WEB) | tcp sPort=8443, flags=est    | permit\n\n2) applyBoth=yes, revFltPorts=no (BROKEN FOR NORMAL CLIENT-SERVER):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit\n   Rule B: 16387 (APP) -> 16386 (WEB) | tcp dPort=8443               | permit  <-- Return to ephemeral port DROPPED!\n\n3) applyBoth=no (vzInTerm only: dPort=8443, vzOutTerm empty):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit  <-- Return packets DROPPED!\n```'
        },
        {
          title: 'Współdzielenie filtrów w `common` vs filtry lokalne dzierżawcy',
          detail: 'Filtry utworzone w `uni/tn-common` są widoczne dla wszystkich dzierżawców (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`), natomiast filtry w `uni/tn-TEN-PRODUCTION` ograniczają się do jednego dzierżawcy. Standaryzacja filtrów L4 w `common` zapobiega rozbieżnościom flag między zespołami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed edycją produkcyjnych kontraktów sprawdź `revFltPorts`, `applyBoth` oraz zawartość `vzInTerm`/`vzOutTerm`. Ryzyko operacyjne: odznaczenie `Reverse Filter Ports` na aktywnym `vzSubj` (lub przejście na `vzInTerm` bez reguł w `vzOutTerm`) natychmiast zrywa ruch powrotny aktywnych sesji w `VRF-PROD`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wyeksportuj JSON `uni/tn-TEN-PRODUCTION/brc-CON-*` przed zmianą flag `vzSubj`. W przypadku zablokowania ruchu powrotnego przywróć `revFltPorts="yes"` lub wgraj ponownie zapisany JSON `vzBrCP` i potwierdź obecność obu reguł `zoning-rule` na `Node 111`.'
        }
      ],
      cliTitles: [
        'Inspekcja hierarchii vzBrCP, vzSubj, vzFilter i vzEntry w APIC (Simulated evidence)',
        'Weryfikacja skompilowanych wpisów w tabeli zoning-filter na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza w `CON-WEB-TO-APP` obiekt `vzSubj` (`revFltPorts: yes`) wskazujący na `vzFilter`/`vzEntry` (`prot: tcp`, `dFromPort: 8443`); na `Node 111` polecenie `show zoning-filter` dowodzi wygenerowania dwóch osobnych filtrów sprzętowych (`Filter 12` `dstPort=8443` oraz `Filter 13` `srcPort=8443`, `tcpFlags=est`).',
      comparisonTable: {
        title: 'Warstwy obiektów kontraktu ACI i zachowanie flag kierunkowych',
        headers: ['Klasa MIT', 'Rola w hierarchii kontraktu', 'Kluczowe atrybuty operacyjne'],
        rows: [
          ['`vzBrCP`', 'Kontener kontraktu najwyższego poziomu', '`scope` (`context`, `tenant`, `application-profile`, `global`), `prio`'],
          ['`vzSubj`', 'Subject grupujący filtry, QoS i Service Graph', '`revFltPorts` (`yes`/`no`), `applyBoth` (`vzSubj` vs `vzInTerm`/`vzOutTerm`)'],
          ['`vzRsSubjFiltAtt`', 'Łączy Subject z Filter i akcją', '`action` (`permit`/`deny`), `directives` (`log`, `no-stats`)'],
          ['`vzFilter` / `vzEntry`', 'Wielokrotnego użytku kryteria L2–L4', '`etherT`, `prot`, `sFromPort`/`sToPort`, `dFromPort`/`dToPort`, `stateful`, `tcpRules`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci EPG-WEB wysyłają TCP SYN do EPG-APP:8443 i pakiety docierają do EPG-APP, lecz odpowiedzi SYN-ACK nie wracają do EPG-WEB',
          causes: [
            'Na `vzSubj` wyłączono `Apply Both Directions` (`vzInTerm` zawiera `dPort=8443`, a `vzOutTerm` jest pusty).',
            '`Apply Both Directions` jest aktywne, ale `Reverse Filter Ports` (`revFltPorts`) ustawiono na `no`, przez co ruch powrotny próbuje dopasować `dPort=8443` zamiast `sPort=8443`.'
          ],
          resolution: [
            'Sprawdź `moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree` pod kątem `revFltPorts` oraz `vzInTerm`/`vzOutTerm`.',
            'Włącz `Apply Both Directions` + `Reverse Filter Ports` (lub dodaj `sPort=8443` w `vzOutTerm`) i zweryfikuj oba kierunki na `Node 111`.'
          ]
        },
        {
          symptom: 'Modyfikacja współdzielonego filtra w dzierżawcy common nieoczekiwanie zmienia reguły portów w innych kontraktach TEN-PRODUCTION i TEN-DEVELOPMENT',
          causes: [
            'Filtry (`vzFilter`) podpięte są przez referencję (`vzRsSubjFiltAtt`), a nie kopiowane przez wartość.',
            'Edycja wspólnego `vzFilter` w `common` natychmiast rekompiluje wpisy `zoning-filter` wszystkich odwołujących się kontraktów.'
          ],
          resolution: [
            'Przed edycją wykonaj `moquery -c vzRsSubjFiltAtt -f \'vz.RsSubjFiltAtt.tDn*"<filter-name>"\'`, aby ocenić zasięg zmian.',
            'Gdy potrzebujesz niestandardowych portów lub flag `stateful`, utwórz dedykowany `vzFilter` wewnątrz `TEN-PRODUCTION`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się w sprzętowym TCAM leafa, jeśli `Apply Both Directions` jest włączone na Subject, ale `Reverse Filter Ports` wyłączone?',
          a: 'B1-B2: Oba kierunki używają dokładnie tego samego filtra portu docelowego, co przerywa odpowiedź klient-serwer, bo pakiety zwrotne niosą port usługi jako port źródłowy. Szczegóły Senior: Przy `dPort=8443` i `revFltPorts=no` kierunek `Consumer -> Provider` wymaga `dPort=8443`, a `Provider -> Consumer` również wymaga `dPort=8443`. Odpowiedzi z `EPG-APP:8443` do `EPG-WEB:51234` są odrzucane przez implicit deny, natomiast `EPG-APP` zyskuje możliwość inicjacji na `EPG-WEB:8443`. Pytanie uzupełniające: Kiedy `revFltPorts=no` jest poprawne? Tylko dla protokołów o stałych symetrycznych portach (np. IKE `UDP/500->500`) lub ICMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego architekt ACI miałby celowo wyłączyć `Apply Both Directions` i użyć osobno `vzInTerm` oraz `vzOutTerm`?',
          a: 'B1-B2: Osobne termy In/Out pozwalają na asymetryczne reguły portów, logowanie lub polityki QoS dla każdego kierunku osobno. Szczegóły Senior: Gdy `Consumer -> Provider` wymaga innych flag TCP, selektywnego `directives=log`, ścisłego dopasowania `syn` vs `est` lub asymetrycznego Service Graph w stosunku do powrotu, `vzInTerm` (`Cons -> Prov`) i `vzOutTerm` (`Prov -> Cons`) zapewniają pełną kontrolę nad każdą regułą TCAM. Pytanie uzupełniające: Jaka klasa MIT zastępuje bezpośrednie `vzRsSubjFiltAtt`? `vzInTerm` oraz `vzOutTerm` jako obiekty potomne `vzSubj`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak atrybuty `consMatchT` i `provMatchT` w `vzSubj` wpływają na ocenę wielu filtrów lub etykiet?',
          a: 'B1-B2: Określają one logikę dopasowania wielu etykiet lub filtrów (`AtleastOne`, `All`, `AtmostOne`, `None`) dla Consumera i Providera. Szczegóły Senior: Standardowo ustawione na `AtleastOne` (logiczne LUB); przestawienie na `All` wymaga jednoczesnego dopasowania wszystkich etykiet zanim powstanie reguła — przydatne przy ścisłym tagowaniu, lecz błędne ustawienie `All` na EPG bez etykiet blokuje wygenerowanie reguł. Pytanie uzupełniające: Gdzie zapisane są te atrybuty? Bezpośrednio w obiekcie `vzSubj`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego EuroForge powinno unikać współdzielenia pojedynczego edytowalnego `vzFilter` między produkcyjnymi kontraktami ERP a środowiskiem deweloperskim?',
          a: 'B1-B2: Ponieważ obiekty Subject wskazują na `vzFilter` przez referencję, każda szybka zmiana portu na potrzeby testów dev natychmiast rekompiluje reguły TCAM produkcyjnych kontraktów ERP. Szczegóły Senior: Jeśli `CON-WEB-TO-APP` w `TEN-PRODUCTION` i kontrakt sandboxa w `TEN-DEVELOPMENT` korzystają z tego samego filtru `FIL-APP-PORTS` w `common`, dopisanie `TCP/8080` lub wyłączenie `stateful="yes"` w testach natychmiast otworzy `8080` w `VRF-PROD`. W `common` przechowuj wyłącznie niezmienne prymitywy L4 (`FIL-DNS-53`, `FIL-HTTPS-443`), a filtry aplikacyjne trzymaj we własnych dzierżawcach. Pytanie uzupełniające: Jak sprawdzić wszystkie kontrakty zależne od filtru? Poleceniem `moquery -c vzRsSubjFiltAtt`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie kompilacji revFltPorts=yes oraz jednokierunkowego vzInTerm/vzOutTerm',
        objectives: [
          'Prześledzić pełne poddrzewo MIT `vzBrCP -> vzSubj -> vzFilter -> vzEntry` w `TEN-PRODUCTION`.',
          'Zweryfikować wpływ `revFltPorts` i `vzInTerm`/`vzOutTerm` na wyniki `show zoning-rule` oraz `show zoning-filter` na `Node 111`.'
        ],
        steps: [
          'Wykonaj `moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree`, zapisując flagi `revFltPorts` i `stateful`.',
          'Uruchom `show zoning-filter` na `Node 111` dla obu ID filtrów (prostego i odwróconego).',
          'Utwórz testowy kontrakt w `TEN-DEVELOPMENT` z `applyBoth=no` i samym `vzInTerm`, potwierdzając tylko jedną regułę jednokierunkową w `show zoning-rule`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-con-stateless-vs-stateful-reality
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-stateless-vs-stateful-reality',
    {
      title: 'Чому контракти ACI НЕ є stateful NGFW: трюки прапорця TCP est, безстанові записи UDP та винятки політик',
      designBrief:
        'Розкрийте апаратну реальність «stateful»-контрактів Cisco ACI на ASIC CloudScale, порівнявши безстанову перевірку бітів TCP ACK/RST і безстанові правила UDP зі справжньою 5-кортежною таблицею станів NGFW.',
      overview:
        'Небезпечна хибна думка інженерів, які переходять із Palo Alto або FortiGate, полягає в тому, що позначка **`Stateful`** у записі ACI `vzEntry` перетворює leaf-комутатори Nexus 9000 на stateful-фаєрволи з таблицею сесій. **ASIC leaf-комутаторів ACI не ведуть динамічну таблицю станів L4 TCP/UDP.** Натомість `stateful="yes"` у TCP-фільтрі лише додає прапорець **`tcpRules=est`** (наявність біта `ACK` або `RST` у заголовку TCP) до **зворотного** (`Provider -> Consumer`) правила `zoning-rule` у TCAM. Прямий напрямок досі приймає будь-які TCP-прапорці, фільтри UDP та ICMP лишаються повністю **безстановими**, а скомпрометований сервер Provider може обійти перевірку `est`, надіславши підроблений TCP `ACK` із сервісного порту.',
      keyConcepts: [
        {
          term: 'Що насправді програмує `stateful="yes"` в апаратному TCAM',
          detail: 'У `CON-WEB-TO-APP` (`TCP/8443`, `stateful="yes"`, `revFltPorts="yes"`) пряме правило (`16386 -> 16387 dPort=8443`) приймає `SYN`, `ACK` тощо. Зворотне правило (`16387 -> 16386 sPort=8443`) додає `tcpFlags: est` (`ACK=1` АБО `RST=1`). Отже, leaf відкине небажані `SYN` (`ACK=0, RST=0`) із `EPG-APP` (`sPort=8443`), **не відстежуючи**, чи взагалі відбувався 3-етапний handshake.'
        },
        {
          term: 'Чому UDP та ICMP мають нульовий стан сесії в ACI',
          detail: 'UDP не має бітів `ACK`/`RST`. Позначка `stateful="yes"` у `CON-SHARED-DNS-AD` (`UDP/53`) дає **нульовий ефект**: TCAM дозволяє `16386 -> 16380 dPort=53` і безстаново дозволяє `16380 -> 16386 sPort=53` для **будь-якої** дейтаграми UDP з порту `53` у будь-який момент.'
        },
        {
          term: 'Ризик обходу через підроблений TCP ACK (`est` Bypass)',
          detail: 'Оскільки `est` перевіряє лише безстанові біти TCP (`ACK` або `RST`), скомпрометований хост у `EPG-APP` (`16387`) може надсилати пакети TCP із `sPort=8443, flags=ACK` до `EPG-WEB` (`16386`) і вільно проходити крізь leaf TCAM без попереднього `SYN`.'
        },
        {
          term: 'Коли трафік потрібно спрямовувати через PBR на FW-ALPHA-HA',
          detail: 'Контракти ACI ідеально підходять для лінійної мікросегментації L2–L4 між стійками, тоді як зони комплаєнсу, що вимагають справжнього 5-кортежного відстеження TCP, таймерів UDP, ALG або L7 App-ID/IPS/TLS, повинні перенаправляти потоки через **Policy-Based Redirect (PBR)** на `FW-ALPHA-HA` (`10.10.250.10`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Безстановий біт `est` на leaf ACI проти справжньої таблиці станів NGFW',
          detail:
            'Порівняння поведінки пакета для `EPG-APP` (`16387`) -> `EPG-WEB` (`16386`) із `sPort=8443`:\n```\nPacket 1: EPG-APP -> EPG-WEB [sPort=8443, dPort=51000, Flags=SYN]\n  * ACI Leaf TCAM (est): DROPPED (ACK=0, RST=0 -> fails est match)\n  * FW-ALPHA-HA NGFW:    DROPPED (no active session)\n\nPacket 2: EPG-APP -> EPG-WEB [sPort=8443, dPort=51000, Flags=ACK] (NO prior SYN!)\n  * ACI Leaf TCAM (est): PERMITTED! (ACK=1 matches stateless est TCAM bit)\n  * FW-ALPHA-HA NGFW:    DROPPED!   (no matching 5-tuple session in state table)\n```'
        },
        {
          title: 'Вразливість прямого правила при невизначеному `tcpRules`',
          detail: 'Навіть для TCP-контрактів `stateful="yes"` додає `est` лише до **зворотного** фільтра; прямий фільтр (`Consumer -> Provider`) приймає будь-які комбінації прапорців TCP (`SYN`, `ACK`, `FIN`, `NULL`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: класифікуйте межі довіри (`EXTEPG-CORP-WAN` -> `EPG-WEB`, `TEN-PRODUCTION` -> `TEN-OT-MFG`) перед відмовою від PBR на `FW-ALPHA-HA`. Операційний ризик: сприйняття `stateful="yes"` в ACI як повноцінного фаєрвола залишає зворотні канали UDP (`sPort=53`, `sPort=161`) відкритими та допускає підроблені TCP `ACK` від скомпрометованих серверів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед увімкненням `stateful="yes"` на робочому `vzEntry` переконайтеся у відсутності асиметричних клієнт-серверних ініціацій; якщо `est` зриває застарілий кластерний heartbeat, точково поверніть `stateful="no"` для цього `vzEntry` без видалення контракту.'
        }
      ],
      cliTitles: [
        'Порівняння конфігурації stateful та stateless у vzEntry на APIC (Simulated evidence)',
        'Перевірка наявності tcpFlags: est виключно на зворотному TCP-фільтрі на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show zoning-filter` на `Node 111` доводить, що `stateful="yes"` додає `tcpFlags: est` лише до зворотного TCP-фільтра (`Filter 13`, `srcPort 8443`), тоді як прямий TCP-фільтр (`Filter 12`) і зворотний UDP-фільтр (`Filter 21`, `srcPort 53`) залишаються повністю безстановими.',
      comparisonTable: {
        title: 'Контракт Cisco ACI (`stateful="yes"`) проти справжнього Stateful NGFW (`FW-ALPHA-HA`)',
        headers: ['Можливість інспекції', 'ACI Leaf TCAM (`stateful="yes"`)', 'Stateful NGFW (`FW-ALPHA-HA` через PBR)'],
        rows: [
          ['Таблиця стану сесій', 'Відсутня (безстановий пошук TCAM на пакет)', 'Повна 5-кортежна динамічна таблиця станів'],
          ['Зворотна фільтрація TCP', 'Перевіряє лише біти `ACK` або `RST` (`est`)', 'Відстежує handshake, sequence numbers і вікна'],
          ['Незапитаний зворотний TCP `ACK`', 'Дозволено за збігом `sPort` сервісу', 'Заблоковано (немає активної сесії)'],
          ['Зворотний трафік UDP', 'Безстаново дозволяє будь-який `sPort=53`', 'Дозволяє лише відповідні 5-кортежі в межах таймауту'],
          ['L7 App-ID / IPS / TLS-інспекція', 'Не підтримується (лише заголовки L2–L4)', 'Повний L7 DPI, IPS і розшифрування TLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Тест на проникнення зі скомпрометованої VM в EPG-APP досягає EPG-WEB підробленими TCP ACK із порту 8443 попри увімкнений stateful=yes',
          causes: [
            'Прапорець `stateful="yes"` в ACI програмує лише перевірку біта `tcpRules=est` (`ACK`/`RST`) у безстановому TCAM замість відстеження TCP-сесій.',
            'Будь-який пакет з `EPG-APP` (`16387`) на `EPG-WEB` (`16386`) із `sPort=8443` та `ACK=1` збігається зі зворотним правилом.'
          ],
          resolution: [
            'Підтвердьте поведінку через `show zoning-filter` (`tcpFlags: est`).',
            'На межах недовірених зон (`EXTEPG-CORP-WAN` -> `EPG-WEB`) підключіть PBR Service Graph (`vzRsSubjGraphAtt`) для спрямування через `FW-ALPHA-HA`.'
          ]
        },
        {
          symptom: 'Увімкнення stateful=yes на застарілому контракті призводить до скидання легітимних зворотних ініціацій між вузлами кластера',
          causes: [
            'Обидва вузли кластера час від часу ініціюють нові TCP `SYN` у зворотному напрямку з відомим портом як джерелом.',
            'Зворотне правило `est` відкидає пакети `SYN` (`ACK=0, RST=0`).'
          ],
          resolution: [
            'Зафіксуйте зворотні `SYN` через `tcpdump` або ELAM (`SECURITY_GROUP_DENY`).',
            'Розділіть напрямки на два окремі контракти Consumer/Provider або встановіть `stateful="no"` для відповідного запису після погодження ризиків.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому називати контракт ACI із прапорцем `stateful="yes"` «stateful-фаєрволом» технічно некоректно?',
          a: 'B1-B2: Комутатори ACI leaf не зберігають таблицю активних зʼєднань TCP/UDP; `stateful="yes"` лише перевіряє біт `ACK` або `RST` у зворотних TCP-пакетах. Деталі Senior: В апаратному TCAM `stateful="yes"` компілюється в `tcpFlags: est` на зворотному фільтрі (`Provider -> Consumer`). Це блокує незапитаний `SYN` від Provider, але не зупиняє підроблені пакети `ACK`, спуфінг послідовностей або незапитаний UDP (`sPort=53`) і не робить інспекцію L7. Уточнення: Як додати справжню stateful-інспекцію? Через Service Graph із PBR на `FW-ALPHA-HA`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що робить прапорець `stateful="yes"`, якщо його ввімкнути на записі UDP або ICMP в APIC?',
          a: 'B1-B2: Нічого — UDP та ICMP не мають TCP-прапорців, тому апаратне правило лишається повністю безстановим в обох напрямках. Деталі Senior: Коли `CON-SHARED-DNS-AD` дозволяє `UDP/53` із `revFltPorts="yes"`, TCAM дозволяє `Consumer -> Provider dPort=53` і безумовно дозволяє `Provider -> Consumer sPort=53`. Будь-який хост у Provider EPG може слати незапитані датаграми з `sPort=53` до Consumer. Уточнення: Як захищати чутливі UDP-сервіси? Виділяти вузький Provider EPG (`10.90.0.53`) або перевіряти через NGFW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як обґрунтувати аудитору безпеки використання прямих контрактів ACI для `EPG-WEB -> EPG-APP` і PBR на `FW-ALPHA-HA` для `EXTEPG-CORP-WAN -> EPG-WEB`?',
          a: 'B1-B2: Внутрішня мікросегментація east-west працює на швидкості порту в TCAM, тоді як зовнішні межі довіри проходять через `FW-ALPHA-HA` для повноцінного stateful-трекінгу та L7 DPI/IPS. Деталі Senior: Прогін усього внутрішнього трафіку `TCP/8443` і `TCP/5432` через зовнішній кластер створює вузьке місце й ризики асиметрії, натомість ACI `pcTag` забезпечує ізоляцію 40/100G на кожному leaf, залишаючи `FW-ALPHA-HA` для периметра WAN/OT/PCI. Уточнення: Чи потрібен контракт для запуску PBR? Так, в ACI PBR ініціюється субʼєктом контракту.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Як інженер може перевірити, чи періодичні втрати на TCP-контракті спричинені зворотним прапорцем `est` (відхиленням позастанового `SYN`), а не маршрутизацією?',
          a: 'B1-B2: Перевірте `tcpFlags: est` у `show zoning-filter` на зворотному правилі та скористайтесь ELAM або дампом пакетів, щоб побачити, чи надсилає Provider пакети `SYN` (`ACK=0, RST=0`) у бік Consumer. Деталі Senior: Помилка маршрутизації однаково скидає і `SYN`, і `ACK`, тоді як блокування через `est` зрізає саме `SYN` від Provider (`16387 -> 16386 sPort=8443 Flags=S`), пропускаючи `ACK=1`. Зіставлення `show zoning-filter` і `tcpdump` швидко доводить, що застосунок ініціює зворотні сесії. Уточнення: Що буде, якщо просто зняти `Stateful`? Зворотні `SYN` пройдуть, але Provider зможе ініціювати будь-які TCP-зʼєднання з `sPort=8443`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка безстанових і встановлених (`est`) апаратних фільтрів',
        objectives: [
          'Довести, що `stateful="yes"` відображається в `tcpFlags: est` у `show zoning-filter`, а не в таблицю сесій.',
          'Переконатися у відсутності перевірки прапорців на зворотному фільтрі UDP `53`.'
        ],
        steps: [
          'Запитайте `vzEntry` для `TCP/8443` (`stateful="yes"`) і `UDP/53` (`stateful="yes"`) на `APIC-ALPHA-01`.',
          'Виконайте `show zoning-filter` на `Node 111` і порівняйте `tcpFlags` у прямому TCP, зворотному TCP та зворотному UDP фільтрах.',
          'Задокументуйте межі довіри EuroForge, що потребують PBR Service Graph на `FW-ALPHA-HA`.'
        ]
      }
    },
    {
      title: 'Dlaczego kontrakty ACI NIE są stanowymi NGFW: triki flag TCP est, bezstanowe wpisy UDP i wyjątki polityk',
      designBrief:
        'Obnaż sprzętową rzeczywistość „stanowych” kontraktów Cisco ACI w układach CloudScale, zestawiając bezstanowe dopasowanie bitów TCP ACK/RST i bezstanowe reguły UDP z pełną 5-krotkową tablicą sesji NGFW.',
      overview:
        'Groźnym mitem wśród inżynierów migrujących z zapór Palo Alto czy FortiGate jest przekonanie, że zaznaczenie pola **`Stateful`** w obiekcie ACI `vzEntry` zamienia przełączniki leaf Nexus 9000 w zapory stanowe. **Układy ASIC leafów ACI nie utrzymują dynamicznej tablicy stanów sesji L4 TCP/UDP.** Flaga `stateful="yes"` na filtrze TCP dopisuje wyłącznie atrybut **`tcpRules=est`** (obecność bitu `ACK` lub `RST` w nagłówku TCP) do **powrotnej** (`Provider -> Consumer`) reguły `zoning-rule` w TCAM. Ruch w przód nadal akceptuje dowolne flagi TCP, wpisy UDP i ICMP pozostają w pełni **bezstanowe**, a przejęty serwer Provider może ominąć kontrolę `est`, wysyłając sfałszowane pakiety TCP `ACK` z portu usługi.',
      keyConcepts: [
        {
          term: 'Co faktycznie programuje `stateful="yes"` w sprzętowym TCAM',
          detail: 'W `CON-WEB-TO-APP` (`TCP/8443`, `stateful="yes"`, `revFltPorts="yes"`) reguła prosta (`16386 -> 16387 dPort=8443`) akceptuje `SYN`, `ACK` itd. Reguła powrotna (`16387 -> 16386 sPort=8443`) dodaje `tcpFlags: est` (`ACK=1` LUB `RST=1`). Leaf odrzuci więc niechciane pakiety `SYN` (`ACK=0, RST=0`) z `EPG-APP` (`sPort=8443`), **nie śledząc** jednak samego uzgodnienia 3-way handshake.'
        },
        {
          term: 'Dlaczego UDP i ICMP mają zerowy stan sesji w ACI',
          detail: 'Protokół UDP nie posiada flag `ACK`/`RST`. Zaznaczenie `stateful="yes"` w `CON-SHARED-DNS-AD` (`UDP/53`) daje **zerowy efekt stanowy**: TCAM przepuszcza `16386 -> 16380 dPort=53` oraz bezstanowo przepuszcza `16380 -> 16386 sPort=53` dla **każdego** datagramu UDP z portu źródłowego `53` w dowolnym momencie.'
        },
        {
          term: 'Ryzyko obejścia przez sfałszowane TCP ACK (`est` Bypass)',
          detail: 'Ponieważ `est` sprawdza wyłącznie bezstanowe bity TCP (`ACK` lub `RST`), przejęty serwer w `EPG-APP` (`16387`) może wysyłać dowolne pakiety TCP z `sPort=8443, flags=ACK` do `EPG-WEB` (`16386`) i przejść przez TCAM leafa bez wcześniejszego `SYN`.'
        },
        {
          term: 'Kiedy ruch należy przekierować przez PBR do FW-ALPHA-HA',
          detail: 'Kontrakty ACI świetnie sprawdzają się w mikrosegmentacji L2–L4 z prędkością łącza między szafami, natomiast strefy zgodności wymagające prawdziwej 5-krotkowej tablicy sesji TCP, timerów UDP, ALG czy inspekcji L7 App-ID/IPS/TLS muszą kierować ruch przez **Policy-Based Redirect (PBR)** do `FW-ALPHA-HA` (`10.10.250.10`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezstanowa flaga `est` na leafie ACI vs prawdziwa tablica połączeń NGFW',
          detail:
            'Porównanie zachowania pakietów dla `EPG-APP` (`16387`) -> `EPG-WEB` (`16386`) z `sPort=8443`:\n```\nPacket 1: EPG-APP -> EPG-WEB [sPort=8443, dPort=51000, Flags=SYN]\n  * ACI Leaf TCAM (est): DROPPED (ACK=0, RST=0 -> fails est match)\n  * FW-ALPHA-HA NGFW:    DROPPED (no active session)\n\nPacket 2: EPG-APP -> EPG-WEB [sPort=8443, dPort=51000, Flags=ACK] (NO prior SYN!)\n  * ACI Leaf TCAM (est): PERMITTED! (ACK=1 matches stateless est TCAM bit)\n  * FW-ALPHA-HA NGFW:    DROPPED!   (no matching 5-tuple session in state table)\n```'
        },
        {
          title: 'Luka reguły prostej przy nieokreślonym `tcpRules`',
          detail: 'Nawet dla kontraktów TCP flaga `stateful="yes"` dodaje `est` wyłącznie do filtru **powrotnego**; filtr prosty (`Consumer -> Provider`) akceptuje dowolne flagi TCP (`SYN`, `ACK`, `FIN`, `NULL`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed rezygnacją z PBR do `FW-ALPHA-HA` sklasyfikuj granice zaufania (`EXTEPG-CORP-WAN` -> `EPG-WEB`, `TEN-PRODUCTION` -> `TEN-OT-MFG`). Ryzyko operacyjne: traktowanie `stateful="yes"` w ACI jako równoważnika zapory stanowej pozostawia kanały powrotne UDP (`sPort=53`, `sPort=161`) otwarte oraz umożliwia ruch `ACK` od przejętych serwerów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed włączeniem `stateful="yes"` na produkcyjnym `vzEntry` upewnij się, że aplikacje nie używają odwrotnej inicjacji `SYN`; jeśli `est` zrywa starszy heartbeat klastra, wycofaj `stateful="no"` punktowo na danym `vzEntry` bez usuwania całego kontraktu.'
        }
      ],
      cliTitles: [
        'Porównanie konfiguracji stateful i stateless na vzEntry w APIC (Simulated evidence)',
        'Weryfikacja obecności tcpFlags: est wyłącznie na powrotnym filtrze TCP na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show zoning-filter` na `Node 111` potwierdza, że `stateful="yes"` dopisuje `tcpFlags: est` wyłącznie do powrotnego filtru TCP (`Filter 13`, `srcPort 8443`), podczas gdy filtr prosty TCP (`Filter 12`) i powrotny filtr UDP (`Filter 21`, `srcPort 53`) pozostają całkowicie bezstanowe.',
      comparisonTable: {
        title: 'Kontrakt Cisco ACI (`stateful="yes"`) vs prawdziwy stanowy NGFW (`FW-ALPHA-HA`)',
        headers: ['Możliwość inspekcji', 'ACI Leaf TCAM (`stateful="yes"`)', 'Stanowy NGFW (`FW-ALPHA-HA` przez PBR)'],
        rows: [
          ['Tablica stanu sesji', 'Brak (bezstanowe dopasowanie TCAM per pakiet)', 'Pełna 5-krotkowa dynamiczna tablica połączeń'],
          ['Powrotne filtrowanie TCP', 'Sprawdza tylko bity `ACK` lub `RST` (`est`)', 'Śledzi 3-way handshake, sekwencje i okno TCP'],
          ['Niezamówiony powrotny TCP `ACK`', 'Przepuszczony przy zgodnym `sPort` usługi', 'Odrzucony (brak aktywnej sesji)'],
          ['Ruch powrotny UDP', 'Bezstanowo dopuszcza dowolny `sPort=53`', 'Przepuszcza tylko pasujące 5-krotki w czasie sesji'],
          ['L7 App-ID / IPS / deszyfrowanie TLS', 'Brak wsparcia (tylko nagłówki L2–L4)', 'Pełny L7 DPI, IPS oraz inspekcja TLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Test penetracyjny ze skompromitowanej VM w EPG-APP dociera do EPG-WEB sfałszowanymi pakietami TCP ACK z portu 8443 mimo stateful=yes',
          causes: [
            '`stateful="yes"` w ACI programuje jedynie dopasowanie bitów `tcpRules=est` (`ACK`/`RST`) w bezstanowym TCAM zamiast tablicy sesji TCP.',
            'Każdy pakiet z `EPG-APP` (`16387`) do `EPG-WEB` (`16386`) z `sPort=8443` i `ACK=1` pasuje do reguły powrotnej.'
          ],
          resolution: [
            'Potwierdź zachowanie przez `show zoning-filter` (`tcpFlags: est`).',
            'Na granicach stref niezaufanych (`EXTEPG-CORP-WAN` -> `EPG-WEB`) dodaj PBR Service Graph (`vzRsSubjGraphAtt`) kierujący ruch przez `FW-ALPHA-HA`.'
          ]
        },
        {
          symptom: 'Włączenie stateful=yes na starszym kontrakcie powoduje zrywanie legalnych połączeń inicjowanych zwrotnie między węzłami klastra',
          causes: [
            'Oba węzły klastra okresowo inicjują nowe pakiety `SYN` w kierunku odwrotnym, używając znanego portu jako źródłowego.',
            'Reguła powrotna `est` blokuje pakiety `SYN` (`ACK=0, RST=0`).'
          ],
          resolution: [
            'Zarejestruj zwrotne `SYN` przez `tcpdump` lub ELAM (`SECURITY_GROUP_DENY`).',
            'Rozdziel oba kierunki na osobne kontrakty Consumer/Provider lub ustaw `stateful="no"` dla tego wpisu po akceptacji ryzyka.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego określanie kontraktu ACI z flagą `stateful="yes"` jako „zapory stanowej” jest technicznie błędne?',
          a: 'B1-B2: Przełączniki leaf ACI nie śledzą aktywnych połączeń TCP ani UDP w tablicy sesji; `stateful="yes"` sprawdza jedynie obecność bitu `ACK` lub `RST` w ruchu powrotnym. Szczegóły Senior: W TCAM parametr `stateful="yes"` kompiluje się do `tcpFlags: est` w filtrze powrotnym (`Provider -> Consumer`). Blokuje to niezamówione `SYN` od Providera, ale nie zatrzymuje sfałszowanych pakietów `ACK`, spoofingu numerów sekwencyjnych ani niezamówionego UDP (`sPort=53`) i nie wykonuje inspekcji L7. Pytanie uzupełniające: Jak dodać prawdziwą kontrolę stanową? Poprzez Service Graph z PBR do `FW-ALPHA-HA`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co daje zaznaczenie `stateful="yes"` na wpisie UDP lub ICMP w APIC?',
          a: 'B1-B2: Nic — UDP i ICMP nie posiadają flag TCP, więc reguła sprzętowa pozostaje całkowicie bezstanowa w obu kierunkach. Szczegóły Senior: Gdy `CON-SHARED-DNS-AD` dopuszcza `UDP/53` z `revFltPorts="yes"`, TCAM przepuszcza `Consumer -> Provider dPort=53` oraz bezwarunkowo `Provider -> Consumer sPort=53`. Dowolny host w Provider EPG może wysyłać niezamówione datagramy z `sPort=53` do Consumera. Pytanie uzupełniające: Jak zabezpieczyć wrażliwe usługi UDP? Wąsko ograniczyć Provider EPG (`10.90.0.53`) lub skierować ruch przez NGFW.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak uzasadnisz audytorowi bezpieczeństwa użycie natywnych kontraktów ACI dla `EPG-WEB -> EPG-APP` oraz PBR do `FW-ALPHA-HA` dla `EXTEPG-CORP-WAN -> EPG-WEB`?',
          a: 'B1-B2: Wewnętrzna mikrosegmentacja east-west działa z pełną prędkością w TCAM, natomiast granice zaufania przechodzą przez `FW-ALPHA-HA` dla pełnego śledzenia sesji i L7 DPI/IPS. Szczegóły Senior: Kierowanie całego wewnętrznego ruchu `TCP/8443` i `TCP/5432` przez zewnętrzny klaster tworzyłoby wąskie gardło i złożoność hashowania, podczas gdy kontrakty `pcTag` zapewniają egzekwowanie 40/100G na każdym leafie, rezerwując `FW-ALPHA-HA` dla granic WAN/OT/PCI. Pytanie uzupełniające: Czy PBR nadal wymaga kontraktu? Tak — w ACI PBR jest wyzwalane przez Subject kontraktu.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'W jaki sposób inżynier może potwierdzić, że sporadyczne zrzuty na kontrakcie TCP wynikają ze wstecznej flagi `est` (odrzucającej `SYN`), a nie z błędu routingu?',
          a: 'B1-B2: Sprawdź `tcpFlags: est` w `show zoning-filter` dla reguły powrotnej oraz użyj ELAM lub przechwytywania pakietów, aby ustalić, czy Provider wysyła `SYN` (`ACK=0, RST=0`) w stronę Consumera. Szczegóły Senior: Awaria routingu zrzuca zarówno `SYN`, jak i `ACK`, natomiast blokada przez `est` odrzuca wyłącznie pakiety `SYN` inicjowane z Providera (`16387 -> 16386 sPort=8443 Flags=S`), przepuszczając `ACK=1`. Zestawienie `show zoning-filter` z `tcpdump` szybko pokazuje, że aplikacja otwiera sesje zwrotne wymagające osobnego kontraktu. Pytanie uzupełniające: Co się stanie po odznaczeniu `Stateful`? Zwrotne `SYN` przejdą, ale Provider zyska możliwość inicjacji dowolnych sesji z `sPort=8443`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Badanie bezstanowych i ustalonych (`est`) filtrów sprzętowych',
        objectives: [
          'Udowodnić, że `stateful="yes"` mapuje na `tcpFlags: est` w `show zoning-filter`, a nie na tablicę sesji.',
          'Zweryfikować brak sprawdzania flag w powrotnym filtrze UDP `53`.'
        ],
        steps: [
          'Odpytaj `vzEntry` dla `TCP/8443` (`stateful="yes"`) oraz `UDP/53` (`stateful="yes"`) na `APIC-ALPHA-01`.',
          'Uruchom `show zoning-filter` na `Node 111`, porównując `tcpFlags` między prostym TCP, powrotnym TCP i powrotnym UDP.',
          'Udokumentuj granice zaufania EuroForge wymagające Service Graph PBR do `FW-ALPHA-HA`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-con-vrf-enforced-unenforced-prefgrp
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-vrf-enforced-unenforced-prefgrp',
    {
      title: 'Режими VRF (Enforced проти Unenforced), Preferred Groups та ізоляція Intra-EPG (pcEnfPref)',
      designBrief:
        'Проаналізуйте режими застосування політик VRF (enforced проти unenforced), семантику міграції через Preferred Group (pcEnfPref) та Intra-EPG Isolation у EuroForge VRF-PROD.',
      overview:
        'Перед оцінкою окремих контрактів ACI перевіряє налаштування батьківського **VRF (`fvCtx`) — `pcEnfPref`** та **Preferred Group (`vzAny prefGrMemb`)**. У режимі **`Enforced`** (`VRF-PROD`) увесь між-EPG трафік за замовчуванням **неявно заборонений**, якщо його не дозволяє контракт або спільна участь у **Preferred Group**. У режимі **`Unenforced`** ACI програмує `any -> any permit` на весь VRF — зручно тимчасово під час міграції VLAN, але критично небезпечно в продакшні. Своєю чергою **Intra-EPG Isolation** (`pcEnfPref: isolated` на `fvAEPg`) блокує горизонтальний трафік *усередині* одного EPG.',
      keyConcepts: [
        {
          term: 'VRF `Enforced` проти `Unenforced` (`fvCtx.pcEnfPref`)',
          detail: 'У `Enforced` (`VRF-PROD`) leaf TCAM програмує `any -> any deny` і виконує явні контракти. В `Unenforced` APIC встановлює `any -> any permit` для всього VRF, оминаючи між-EPG контракти всередині VRF (проте контракти **Taboo**, **Intra-EPG Isolation** і між-VRF спільні сервіси все одно вимагають дотримання правил).'
        },
        {
          term: 'Preferred Group (`prefGrMemb: include` проти `exclude`)',
          detail: 'Увімкнена під `vzAny` у межах **Enforced** VRF група **Preferred Group** створює зону дозволу для вибраних EPG (`include`), залишаючи виключені EPG (`exclude`, наприклад `EPG-DB` або `uSeg-PCI`) під суворими контрактами. Важливо: `Include` спілкується вільно лише з іншим `Include`!'
        },
        {
          term: 'Напрям контролю політик VRF (`pcEnfDir`: `ingress` проти `egress`)',
          detail: 'Сучасні комутатори CloudScale (`N9K-C93180YC-FX3`) типово використовують `pcEnfDir: ingress`, дозволяючи вхідному leaf застосовувати контракти одразу для відомих і LPM-цілей, що знижує навантаження на TCAM вихідних border leaf.'
        },
        {
          term: 'Ізоляція всередині EPG (`fvAEPg.pcEnfPref: isolated`)',
          detail: 'Звичайні EPG пропускають трафік між хостами одного `pcTag` (`sclass == dclass`). Значення `pcEnfPref: isolated` на `uSeg-PCI` або `EPG-WEB` встановлює правило `deny` для `sclass == dclass` (`16393 -> 16393 deny`) та порт-ізоляцію / PVLAN на DVS, зберігаючи доступ до шлюзу BD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця рішень міграції EuroForge: Unenforced, Preferred Group та чистий Whitelist',
          detail:
            'Поетапний перехід до Zero-Trust у `TEN-PRODUCTION` (`VRF-PROD`):\n```\nPhase 1 (Brownfield Cutover):  VRF-PROD = unenforced  (All migrated EPGs talk freely)\nPhase 2 (Segmented Migration): VRF-PROD = enforced + Preferred Group ENABLED\n   - Included in PrefGrp: EPG-ERP-MFG, legacy migrated EPGs -> talk freely to each other\n   - Excluded (Zero-Trust): EPG-WEB, EPG-APP, EPG-DB -> explicit CON-WEB-TO-APP / CON-APP-TO-DB only!\nPhase 3 (Target End-State):    VRF-PROD = enforced + Preferred Group DISABLED (Pure Whitelist)\n   - Optional Intra-EPG Isolation on EPG-PCI-DB / EPG-WEB DMZ\n```'
        },
        {
          title: 'Пастка Preferred Group: виключені EPG не бачать включених без контракту',
          detail: 'Поширена помилка — думати, що `Included` EPG бачить *усі* EPG у VRF. Насправді APIC дозволяє обмін **лише між парами `Included`**. Якщо `EPG-MONITORING` лишився `Excluded`, а `EPG-ERP-MFG` — `Included`, трафік між ними все одно блокуватиметься без явного контракту!'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед вимкненням Preferred Group або переведенням `VRF-PROD` з `unenforced` у `enforced` інвентаризуйте всі `prefGrMemb` (`moquery -c fvAEPg`) і активні контракти. Операційний ризик: випадкове виключення `EPG-BASTION` або `EPG-MONITORING` із Preferred Group без контракту миттєво закриє доступ керування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: створіть `configExportP` перед зміною `fvCtx.pcEnfPref` або `vzAny.prefGrMemb`. Якщо виведення `EPG-DB` із Preferred Group зриває незадокументований потік, точково поверніть `prefGrMemb="include"` для `EPG-DB` (вужчий радіус впливу, ніж переведення всього VRF в `unenforced`).'
        }
      ],
      cliTitles: [
        'Перевірка VRF Enforcement, напряму, Preferred Group та Intra-EPG Isolation на APIC (Simulated evidence)',
        'Перевірка правил TCAM для Preferred Group та Intra-EPG Isolation на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `VRF-PROD` (`pcEnfPref: enforced`, `pcEnfDir: ingress`), статус Preferred Group у `vzAny` та `uSeg-PCI` (`pcEnfPref: isolated`); `show zoning-rule scope 2818049` на `Node 111` показує явне `16393 -> 16393 deny`.',
      comparisonTable: {
        title: 'Порівняння режимів застосування політик VRF та ізоляції в ACI',
        headers: ['Режим / Функція', 'Політика між EPG за замовчуванням', 'Політика всередині EPG', 'Типовий сценарій EuroForge'],
        rows: [
          ['`VRF Enforced` (без PrefGrp)', 'Неявна заборона (потрібні контракти)', 'Дозволено (якщо не `isolated`)', 'Промисловий zero-trust (`VRF-PROD`)'],
          ['`VRF Enforced` + `Preferred Group`', 'Дозволено між `Included`; заборона для `Excluded`', 'Дозволено (якщо не `isolated`)', 'Поетапна міграція з винятками'],
          ['`VRF Unenforced`', 'Дозволено все всередині VRF (`Taboo` блокує)', 'Дозволено (якщо не `isolated`)', 'Лише тимчасове вікно переключення (ризик аудиту)'],
          ['`Intra-EPG Isolation` (`isolated`)', 'За політикою VRF/контрактів', 'Заборона peer-to-peer усередині одного EPG', 'DMZ-веб, PCI БД, VDI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери EPG-WEB бачать шлюз 10.101.1.1 та EPG-APP, але 10.101.1.10 і 10.101.1.11 не пінгують одне одного',
          causes: [
            'На `EPG-WEB` увімкнено `Intra-EPG Isolation` (`pcEnfPref: isolated`), що програмує `16386 -> 16386 deny` у TCAM та ізоляцію портів.',
            'Режим `isolated` блокує як L2-комутацію, так і L3-маршрутизацію між вузлами одного EPG.'
          ],
          resolution: [
            'Перевірте `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\'` щодо `pcEnfPref: isolated` і перегляньте `show zoning-rule` для `16386 -> 16386 deny`.',
            'Якщо серверам потрібна кластерна синхронізація, вимкніть `isolated` або розділіть на під-EPG / uSeg із явним контрактом.'
          ]
        },
        {
          symptom: 'Трафік між EPG-DEV-APP та новим EPG-DEV-CACHE проходить у VRF-DEV попри нуль створених контрактів',
          causes: [
            '`VRF-DEV` (`fvCtx`) має `pcEnfPref: unenforced`, або обидва EPG входять до активної `Preferred Group` (`prefGrMemb: include`).',
            'Під час ручних перевірок адміністратори часто забувають перевірити прапорці `vzAny` Preferred Group.'
          ],
          resolution: [
            'Перевірте `fvCtx.pcEnfPref`, `vzAny.prefGrMemb` та `prefGrMemb` кожного EPG через `moquery`.',
            'Переведіть `VRF-DEV` у `enforced` або виключіть `EPG-DEV-CACHE` із Preferred Group після підготовки контрактів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Enforced VRF з увімкненою Preferred Group група `Included` усе одно не може звернутися до `Excluded` EPG?',
          a: 'B1-B2: Preferred Group дозволяє обмін лише між учасниками зі статусом `Included`; групи зі статусом `Excluded` залишаються під повним білосписочним контролем і вимагають явних контрактів. Деталі Senior: APIC створює правило дозволу виключно між парами `Included`. Будь-який `Excluded` EPG (`EPG-DB`, `uSeg-PCI`) зберігає `implicit deny` навіть до членів Preferred Group без окремого контракту. Уточнення: Чи діє `vzTaboo` на членів Preferred Group? Так, явна заборона Taboo переважає над Preferred Group.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У чому ключова різниця між `VRF Unenforced` та `Preferred Group` під час міграції застарілого ЦОД?',
          a: 'B1-B2: `Unenforced` вимикає контроль контрактів у всьому VRF, тоді як `Preferred Group` зберігає VRF у режимі `Enforced` і дає змогу ізолювати критичні EPG з першого дня. Деталі Senior: У `VRF Unenforced` перенесення `EPG-DB` одразу відкриває базу всім мігрованим VLAN. Із `Enforced + Preferred Group` старі EPG сидять в `Included` і вільно працюють, тоді як `EPG-DB` і `uSeg-PCI` одразу перебувають в `Excluded` під строгими контрактами. Уточнення: Чи перевантажує Preferred Group TCAM? Ні, сучасні CloudScale leaf використовують спеціальний біт групи.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи блокує `Intra-EPG Isolation` доступ хостів до їхнього Anycast Gateway Bridge Domain або до інших EPG за контрактами?',
          a: 'B1-B2: Ні — хости ізольованого EPG нормально звертаються до шлюзу за замовчуванням і контрактних зовнішніх EPG; блокується лише прямий обмін між сусідами всередині того ж EPG. Деталі Senior: `pcEnfPref: isolated` встановлює заборону `sclass == dclass` у TCAM та ізолює локальні порти (DVS PVLAN Isolated у VMM), не зачіпаючи контракти (`CON-WEB-TO-APP`) або шлюз `BD-WEB-101` (`10.101.1.1`). Уточнення: Який режим налаштовує VMM на VMware DVS? PVLAN Isolated.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому перемикання `VRF-PROD` з `enforced` на `unenforced` під час аварії може не відновити звʼязок між `EPG-WEB` і `EPG-SHARED-DNS-AD`?',
          a: 'B1-B2: Бо режим `Unenforced` обходить контракти лише *всередині* `VRF-PROD`; трафік, що перетинає межу до `VRF-SHARED`, усе одно потребує контракту зі `scope=global` і двостороннього витоку `shared`-підмереж. Деталі Senior: Під час інцидентів інженери іноді перемикають `fvCtx.pcEnfPref` у `unenforced`, очікуючи відновлення всіх потоків. Звʼязок `EPG-WEB <-> EPG-APP <-> EPG-DB` у `VRF-PROD` справді запрацює, проте доступ до `EPG-SHARED-DNS-AD` у `VRF-SHARED` лишиться заблокованим без `global`-контракту та `shared` на `10.101.1.1/24`. Уточнення: Що ще продовжує блокувати всередині `unenforced` VRF? `Intra-EPG Isolation` і правила `vzTaboo`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Поетапне посилення VRF через Preferred Groups та Intra-EPG Isolation',
        objectives: [
          'Порівняти генерацію правил TCAM у режимах `unenforced`, `enforced` і `Preferred Group`.',
          'Перевірити, як `Intra-EPG Isolation` (`pcEnfPref: isolated`) блокує горизонтальний трафік у межах однієї підмережі BD.'
        ],
        steps: [
          'Перегляньте `VRF-PROD` (`pcEnfPref: enforced`) і `vzAny` (`prefGrMemb`) через `moquery` на `APIC-ALPHA-01`.',
          'Увімкніть `Preferred Group` у тестовому VRF, включіть два EPG та залиште третій `excluded`, перевіривши `show zoning-rule` на `Node 111`.',
          'Увімкніть `pcEnfPref: isolated` на тестовому `uSeg-PCI` і підтвердьте правило `16393 -> 16393 deny` в апаратурі leaf.'
        ]
      }
    },
    {
      title: 'Tryby VRF (Enforced vs Unenforced), Preferred Groups oraz izolacja Intra-EPG (pcEnfPref)',
      designBrief:
        'Przeanalizuj tryby egzekwowania polityk VRF (enforced vs unenforced), semantykę migracji za pomocą Preferred Group (pcEnfPref) oraz Intra-EPG Isolation w EuroForge VRF-PROD.',
      overview:
        'Przed oceną pojedynczych kontraktów ACI sprawdza ustawienia nadrzędnego **VRF (`fvCtx`) — `pcEnfPref`** oraz **Preferred Group (`vzAny prefGrMemb`)**. W trybie **`Enforced`** (`VRF-PROD`) cały ruch między EPG podlega domyślnemu **niejawnemu odrzuceniu**, dopóki nie zezwoli na niego kontrakt lub wspólne członkostwo w **Preferred Group**. W trybie **`Unenforced`** ACI programuje regułę `any -> any permit` dla całego VRF — przydatną tymczasowo przy migracji VLAN-ów, lecz niebezpieczną w produkcji. Z kolei **Intra-EPG Isolation** (`pcEnfPref: isolated` na `fvAEPg`) blokuje ruch boczny *wewnątrz* tego samego EPG.',
      keyConcepts: [
        {
          term: 'VRF `Enforced` vs `Unenforced` (`fvCtx.pcEnfPref`)',
          detail: 'W trybie `Enforced` (`VRF-PROD`) TCAM leafa programuje `any -> any deny` i wymusza jawne kontrakty. W trybie `Unenforced` APIC instaluje `any -> any permit` w obrębie całego VRF, omijając kontrakty między EPG (jednak **Taboo**, **Intra-EPG Isolation** i usługi współdzielone między VRF nadal wymagają reguł).'
        },
        {
          term: 'Preferred Group (`prefGrMemb: include` vs `exclude`)',
          detail: 'Włączona pod `vzAny` w **Enforced** VRF grupa **Preferred Group** tworzy strefę domyślnego zezwolenia dla wybranych EPG (`include`), utrzymując wykluczone EPG (`exclude`, jak `EPG-DB` czy `uSeg-PCI`) w ścisłym reżimie kontraktów. Uwaga: `Include` komunikuje się swobodnie tylko z innym `Include`!'
        },
        {
          term: 'Kierunek kontroli polityki VRF (`pcEnfDir`: `ingress` vs `egress`)',
          detail: 'Nowoczesne przełączniki CloudScale (`N9K-C93180YC-FX3`) domyślnie stosują `pcEnfDir: ingress`, pozwalając wejściowemu leafowi egzekwować kontrakty od razu dla znanych celów i tras LPM, co zmniejsza presję na TCAM wyjściowych border leafów.'
        },
        {
          term: 'Izolacja wewnątrz EPG (`fvAEPg.pcEnfPref: isolated`)',
          detail: 'Zwykłe EPG zezwalają na komunikację między hostami o tym samym `pcTag` (`sclass == dclass`). Ustawienie `pcEnfPref: isolated` na `uSeg-PCI` lub `EPG-WEB` instaluje regułę `deny` dla `sclass == dclass` (`16393 -> 16393 deny`) oraz izolację portów / PVLAN na DVS, zachowując łączność z bramą BD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz decyzji migracyjnej EuroForge: Unenforced, Preferred Group i czysty Whitelist',
          detail:
            'Etapowe przejście do Zero-Trust w `TEN-PRODUCTION` (`VRF-PROD`):\n```\nPhase 1 (Brownfield Cutover):  VRF-PROD = unenforced  (All migrated EPGs talk freely)\nPhase 2 (Segmented Migration): VRF-PROD = enforced + Preferred Group ENABLED\n   - Included in PrefGrp: EPG-ERP-MFG, legacy migrated EPGs -> talk freely to each other\n   - Excluded (Zero-Trust): EPG-WEB, EPG-APP, EPG-DB -> explicit CON-WEB-TO-APP / CON-APP-TO-DB only!\nPhase 3 (Target End-State):    VRF-PROD = enforced + Preferred Group DISABLED (Pure Whitelist)\n   - Optional Intra-EPG Isolation on EPG-PCI-DB / EPG-WEB DMZ\n```'
        },
        {
          title: 'Pułapka Preferred Group: wykluczone EPG nie widzą włączonych bez kontraktu',
          detail: 'Częstym błędem jest założenie, że `Included` EPG może komunikować się z *każdym* EPG w VRF. W rzeczywistości APIC generuje zezwolenia **wyłącznie między parami `Included`**. Jeśli `EPG-MONITORING` pozostaje `Excluded`, a `EPG-ERP-MFG` jest `Included`, nadal wymagają jawnego kontraktu!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed wyłączeniem Preferred Group lub zmianą `VRF-PROD` z `unenforced` na `enforced` zinwentaryzuj wszystkie flagi `prefGrMemb` (`moquery -c fvAEPg`) i aktywne kontrakty. Ryzyko operacyjne: przypadkowe wykluczenie `EPG-BASTION` lub `EPG-MONITORING` z Preferred Group bez kontraktu natychmiast odcina zarządzanie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz `configExportP` przed zmianą `fvCtx.pcEnfPref` lub `vzAny.prefGrMemb`. Jeśli wyłączenie `EPG-DB` z Preferred Group zerwie nieudokumentowaną zależność, przywróć punktowo `prefGrMemb="include"` na `EPG-DB` (mniejszy promień rażenia niż przełączenie całego VRF na `unenforced`).'
        }
      ],
      cliTitles: [
        'Inspekcja VRF Enforcement, kierunku, Preferred Group i Intra-EPG Isolation w APIC (Simulated evidence)',
        'Weryfikacja reguł TCAM dla Preferred Group oraz Intra-EPG Isolation na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `VRF-PROD` (`pcEnfPref: enforced`, `pcEnfDir: ingress`), stan Preferred Group na `vzAny` oraz `uSeg-PCI` (`pcEnfPref: isolated`); `show zoning-rule scope 2818049` na `Node 111` wyświetla jawne `16393 -> 16393 deny`.',
      comparisonTable: {
        title: 'Porównanie trybów egzekwowania VRF i izolacji w ACI',
        headers: ['Tryb / Funkcja', 'Domyślny ruch między EPG', 'Domyślny ruch wewnątrz EPG', 'Typowe zastosowanie EuroForge'],
        rows: [
          ['`VRF Enforced` (bez PrefGrp)', 'Niejawne odrzucenie (wymagane kontrakty)', 'Zezwolenie (o ile nie `isolated`)', 'Produkcyjny zero-trust (`VRF-PROD`)'],
          ['`VRF Enforced` + `Preferred Group`', 'Zezwolenie między `Included`; blokada dla `Excluded`', 'Zezwolenie (o ile nie `isolated`)', 'Migracja etapowa z wyjątkami'],
          ['`VRF Unenforced`', 'Zezwolenie na wszystko w VRF (`Taboo` blokuje)', 'Zezwolenie (o ile nie `isolated`)', 'Wyłącznie krótkie okno migracyjne (ryzyko audytu)'],
          ['`Intra-EPG Isolation` (`isolated`)', 'Zgodnie z polityką VRF/kontraktów', 'Blokada peer-to-peer wewnątrz tego samego EPG', 'DMZ web, bazy PCI, VDI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty w EPG-WEB osiągają bramę 10.101.1.1 i EPG-APP, lecz 10.101.1.10 i 10.101.1.11 nie mogą się wzajemnie pingować',
          causes: [
            'Na `EPG-WEB` włączono `Intra-EPG Isolation` (`pcEnfPref: isolated`), co programuje `16386 -> 16386 deny` w TCAM oraz izolację portów.',
            'Tryb `isolated` blokuje zarówno ruch przełączany L2, jak i trasowany L3 między członkami tego samego EPG.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\'` pod kątem `pcEnfPref: isolated` oraz `show zoning-rule` dla `16386 -> 16386 deny`.',
            'Jeśli serwery wymagają synchronizacji klastra, wyłącz `isolated` lub podziel je na pod-EPG / uSeg z jawnym kontraktem.'
          ]
        },
        {
          symptom: 'Ruch między EPG-DEV-APP i nowym EPG-DEV-CACHE działa w VRF-DEV mimo zera skonfigurowanych kontraktów',
          causes: [
            '`VRF-DEV` (`fvCtx`) ma ustawione `pcEnfPref: unenforced` lub oba EPG należą do aktywnej `Preferred Group` (`prefGrMemb: include`).',
            'Podczas audytu łatwo pominąć flagi `vzAny` Preferred Group, sprawdzając jedynie `fvRsCons`/`fvRsProv`.'
          ],
          resolution: [
            'Zweryfikuj `fvCtx.pcEnfPref`, `vzAny.prefGrMemb` i `prefGrMemb` na każdym EPG przez `moquery`.',
            'Przełącz `VRF-DEV` na `enforced` lub wyklucz `EPG-DEV-CACHE` z Preferred Group po przygotowaniu kontraktów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Enforced VRF z włączoną Preferred Group grupa `Included` nadal nie może połączyć się z grupą `Excluded`?',
          a: 'B1-B2: Preferred Group dopuszcza ruch wyłącznie między EPG oznaczonymi jako `Included`; grupy `Excluded` podlegają pełnej białej liście i wymagają jawnych kontraktów. Szczegóły Senior: APIC generuje regułę zezwalającą tylko pomiędzy parami `Included`. Każdy `Excluded` EPG (`EPG-DB`, `uSeg-PCI`) zachowuje `implicit deny` nawet wobec członków Preferred Group, dopóki nie zostanie podpięty jawny kontrakt. Pytanie uzupełniające: Czy `vzTaboo` nadal działa na członkach Preferred Group? Tak — jawne odrzucenie Taboo ma wyższy priorytet niż Preferred Group.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest kluczowa różnica między `VRF Unenforced` a `Preferred Group` podczas migracji centrum danych?',
          a: 'B1-B2: `Unenforced` wyłącza egzekwowanie kontraktów w całym VRF, natomiast `Preferred Group` utrzymuje VRF w trybie `Enforced` i pozwala izolować wybrane EPG od pierwszej minuty. Szczegóły Senior: W `VRF Unenforced` zmigrowany `EPG-DB` od razu jest otwarty dla wszystkich starych sieci VLAN w VRF. Przy `Enforced + Preferred Group` starsze grupy siedzą w `Included` (komunikując się swobodnie), a `EPG-DB` i `uSeg-PCI` od razu trafiają do `Excluded` pod ścisłą ochroną kontraktów. Pytanie uzupełniające: Czy Preferred Group mocno zużywa TCAM? Minimalnie — nowoczesne leafy CloudScale używają dedykowanego bitu grupy.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy włączenie `Intra-EPG Isolation` blokuje hostom dostęp do bramy Anycast Gateway Bridge Domain lub innych kontraktowych EPG?',
          a: 'B1-B2: Nie — punkty końcowe izolowanego EPG nadal osiągają bramę domyślną i inne EPG objęte kontraktami; zablokowany jest wyłącznie ruch peer-to-peer wewnątrz tego samego EPG. Szczegóły Senior: `pcEnfPref: isolated` instaluje w TCAM zakaz `sclass == dclass` oraz izoluje lokalne porty (PVLAN Isolated na DVS w VMM), nie naruszając kontraktów między-EPG (`CON-WEB-TO-APP`) ani bramy `BD-WEB-101` (`10.101.1.1`). Pytanie uzupełniające: Jaką konfigurację wykonuje VMM na VMware DVS? Porty PVLAN Isolated.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przełączenie `VRF-PROD` z `enforced` na `unenforced` podczas awarii może nie przywrócić ruchu między `EPG-WEB` a `EPG-SHARED-DNS-AD`?',
          a: 'B1-B2: Ponieważ tryb `Unenforced` omija kontrakty wyłącznie *wewnątrz* `VRF-PROD`; ruch przekraczający granicę do `VRF-SHARED` nadal wymaga kontraktu `scope=global` oraz dwukierunkowego wycieku podsieci `shared`. Szczegóły Senior: W trakcie awarii inżynierowie czasem przełączają `fvCtx.pcEnfPref` na `unenforced`, oczekując powrotu całej łączności. Komunikacja `EPG-WEB <-> EPG-APP <-> EPG-DB` w `VRF-PROD` wróci natychmiast, jednak dostęp do `EPG-SHARED-DNS-AD` w `VRF-SHARED` pozostanie zablokowany bez kontraktu `global` i flagi `shared` na `10.101.1.1/24`. Pytanie uzupełniające: Co jeszcze nadal blokuje w `unenforced` VRF? `Intra-EPG Isolation` oraz reguły `vzTaboo`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Etapowe utwardzanie VRF przy użyciu Preferred Groups oraz Intra-EPG Isolation',
        objectives: [
          'Porównać generowanie reguł TCAM w trybach `unenforced`, `enforced` oraz `Preferred Group`.',
          'Potwierdzić blokowanie ruchu bocznego w obrębie jednej podsieci BD przez `Intra-EPG Isolation` (`pcEnfPref: isolated`).'
        ],
        steps: [
          'Sprawdź `VRF-PROD` (`pcEnfPref: enforced`) i `vzAny` (`prefGrMemb`) przez `moquery` na `APIC-ALPHA-01`.',
          'Włącz `Preferred Group` w testowym VRF, przypisz dwa EPG jako `included` i jeden jako `excluded`, obserwując `show zoning-rule` na `Node 111`.',
          'Włącz `pcEnfPref: isolated` na testowym `uSeg-PCI` i potwierdź wpis `16393 -> 16393 deny` w sprzęcie leafa.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-con-vzany-and-contract-scope
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-vzany-and-contract-scope',
    {
      title: 'Контракти VRF vzAny Any-to-Any проти області дії контракту (Application Profile, VRF, Tenant, Global)',
      designBrief:
        'Опануйте агрегацію контрактів через vzAny для безпечного зменшення кількості правил у TCAM та чітко визначте межі Contract Scope (application-profile, context/VRF, tenant, global) в APIC 6.0(x).',
      overview:
        'Окрема привʼязка спільних інфраструктурних контрактів (DNS, AD, NTP, SNMP, резервне копіювання) до десятків EPG породжує **зростання правил TCAM за O(N) або O(N²)**. Cisco ACI вирішує цю задачу через **`vzAny`** — обʼєкт рівня VRF (`uni/tn-.../ctx-.../any`), який представляє **усі EPG та L3Out External EPG усередині даного VRF**. Призначення `vzAny` **лише як Consumer** до спільного сервісу (`CON-SHARED-DNS-AD`) зберігає нульову довіру всередині `VRF-PROD`, тоді як привʼязка широкого контракту **і як Provider, і як Consumer на `vzAny`** відкриває всі EPG у VRF один одному. Поряд із `vzAny` кожен `vzBrCP` має атрибут **`scope`** (`application-profile`, `context`, `tenant`, `global`).',
      keyConcepts: [
        {
          term: '`vzAny` лише як Consumer (безпечне масштабування спільних сервісів)',
          detail: 'Коли `VRF-PROD/any` (`vzAny`) споживає `CON-SHARED-DNS-AD` від `EPG-SHARED-DNS-AD` (`pcTag 16380`), APIC генерує **одне** групове правило TCAM (`SrcEPG: any (0) -> DstEPG: 16380`) на фільтр замість N окремих правил. Між-EPG трафік усередині `VRF-PROD` (`EPG-WEB` -> `EPG-DB`) при цьому лишається **забороненим**.'
        },
        {
          term: '`vzAny` одночасно як Provider і Consumer (пастка відкритого VRF)',
          detail: 'Привʼязка `CON-ICMP-ALL` чи `default` одночасно до `vzRsAnyToCons` і `vzRsAnyToProv` на `vzAny` програмує `any -> any permit` для всіх EPG і навіть L3Out `EXTEPG` усередині `VRF-PROD`, руйнуючи ізоляцію.'
        },
        {
          term: 'Чотири рівні Contract Scope (`application-profile`, `context`, `tenant`, `global`)',
          detail: '`application-profile` обмежує звʼязок одним `fvAp`; `context` (типово) — межами одного `fvCtx` (VRF); `tenant` — між різними VRF одного тенанта (потрібен route-leaking); `global` — **між різними тенантами та VRF** (`TEN-SHARED` -> `TEN-PRODUCTION`).'
        },
        {
          term: 'Економія TCAM у `vzAny` та застереження щодо L3Out',
          detail: 'Оскільки `vzAny` охоплює **всі** EPG та `l3extInstP` (`EXTEPG-CORP-WAN`) усередині `VRF-PROD`, призначення `vzAny` як **Provider** випадково відкриває зовнішнім префіксам WAN доступ до внутрішніх портів. Перевіряйте наявність L3Out у VRF перед використанням `vzAny` як Provider.'
        }
      ],
      architectureDetails: [
        {
          title: 'Межі Contract Scope та архітектура групових правил vzAny у TCAM',
          detail:
            'Область дії контрактів і розвʼязання `vzAny` у EuroForge `DC-ALPHA`:\n```\n  [TEN-SHARED / VRF-SHARED]                           [TEN-PRODUCTION / VRF-PROD]\n  EPG-SHARED-DNS-AD (Global pcTag 16380)              vzAny (pcTag 0/any -> ALL EPGs + EXTEPG in VRF-PROD)\n        ^                                                    |\n        |  Provide: CON-SHARED-DNS-AD (scope=global)         | Consume: CON-SHARED-DNS-AD-IF\n        +----------------------------------------------------+\n\n  TCAM in VRF-PROD (scope 2818049): 1 wildcard rule per filter (any -> 16380 permit)!\n  * EPG-WEB (16386) -> EPG-DB (16388): STILL DENIED (no rule between 16386 and 16388)!\n\n  Contract Scope Ceiling:\n  [Application Profile] < [VRF / context (Default)] < [Tenant] < [Global (Inter-Tenant/VRF)]\n```'
        },
        {
          title: 'Чому занадто вузький Contract Scope блокує розгортання політики',
          detail: 'Якщо `CON-SHARED-DNS-AD` залишити зі значенням `scope=context` замість `global`, `TEN-PRODUCTION` (`VRF-PROD`) не зможе розвʼязати контракт до `TEN-SHARED` (`VRF-SHARED`) — APIC підніме помилку `F0467`/`F1124` або не створить `zoning-rule`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте всі обʼєкти `l3extInstP` (`EXTEPG-CORP-WAN`) у `VRF-PROD` перед привʼязкою `vzAny` як Provider і переконайтеся, що `scope` відповідає топології VRF. Операційний ризик: привʼязка `vzAny` як **Provider** для керування чи моніторингу ненавмисно відкриває внутрішні порти для `EXTEPG-CORP-WAN`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте `moquery -c vzAny` та експортуйте `uni/tn-TEN-PRODUCTION/ctx-VRF-PROD/any` до редагування `vzRsAnyToCons`/`vzRsAnyToProv`. Якщо `vzAny` Provider відкрив L3Out, негайно видаліть `vzRsAnyToProv` і поверніть точкові `fvRsProv` на цільові серверні EPG.'
        }
      ],
      cliTitles: [
        'Аудит привʼязок vzAny та Contract Scope між тенантами на APIC (Simulated evidence)',
        'Перевірка групових правил vzAny у TCAM на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує, що `vzAny` у `VRF-PROD` споживає `CON-SHARED-DNS-AD-IF` (`vzRsAnyToConsIf`) при порожньому `vzRsAnyToProv`, а `CON-SHARED-DNS-AD` має `scope: global`; `show zoning-rule scope 2818049` показує компактні правила `src=any -> dst=16380` без відкриття довільного обміну всередині VRF.',
      comparisonTable: {
        title: 'Рівні Contract Scope в ACI (`vzBrCP.scope`)',
        headers: ['Значення Scope', 'Дозволена межа взаємодії', 'Потрібен Route Leaking?', 'Приклад у EuroForge'],
        rows: [
          ['`application-profile`', 'Лише EPG у межах одного `fvAp`', 'Ні (той самий VRF)', 'Сувора ізоляція всередині `AP-ERP-3TIER`'],
          ['`context` (Типово)', 'Будь-які EPG одного `fvCtx` (VRF)', 'Ні (той самий VRF)', '`CON-WEB-TO-APP`, `CON-APP-TO-DB` у `VRF-PROD`'],
          ['`tenant`', 'Між різними VRF одного `fvTenant`', 'Так (`shared` підмережа BD)', 'Два VRF усередині одного тенанта'],
          ['`global`', 'Між різними `fvTenant` і `fvCtx`', 'Так (`shared` підмережа + `vzCPIf`)', '`CON-SHARED-DNS-AD` (`TEN-SHARED` -> `TEN-PRODUCTION`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Контракт між двома EPG у різних Application Profile одного VRF-PROD не програмується в апаратному zoning-rule',
          causes: [
            'Атрибут `scope` контракту було встановлено в `application-profile` замість `context` (VRF).',
            'Оскільки Consumer у `AP-INFRA-MGMT`, а Provider у `AP-ERP-3TIER`, область `application-profile` блокує розвʼязання.'
          ],
          resolution: [
            'Перевірте `scope` через `moquery -c vzBrCP`.',
            'Змініть `scope` на `context` (або `tenant`/`global` при перетині VRF) і переконайтеся в появі правил у `show zoning-rule scope 2818049`.'
          ]
        },
        {
          symptom: 'Зовнішні WAN-хости в EXTEPG-CORP-WAN несподівано отримують доступ SSH/SNMP до внутрішніх серверів VRF-PROD після додавання моніторингу через vzAny',
          causes: [
            'Інженер привʼязав `CON-MONITORING-SSH` як **Provider** (`vzRsAnyToProv`) на `VRF-PROD` `vzAny`, забувши, що `vzAny` включає `EXTEPG-CORP-WAN`.',
            'Тому будь-який споживач або парна привʼязка поширилась і на зовнішній L3Out.'
          ],
          resolution: [
            'Перевірте `moquery -c vzRsAnyToProv` і видаліть `vzAny` як Provider для керування/моніторингу.',
            'Привʼяжіть `CON-MONITORING-SSH` лише через `fvRsProv` на внутрішніх серверних EPG або винесіть L3Out у транзитний VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому призначення контракту як **Consumer** на `vzAny` безпечне для zero-trust, тоді як призначення його **Provider** (або обома ролями) на `vzAny` несе ризик?',
          a: 'B1-B2: `vzAny` як Consumer дозволяє всім EPG у VRF звертатися лише до одного спільного сервісу, а `vzAny` як Provider відкриває кожен EPG — включно з L3Out External EPG — для вхідних підключень. Деталі Senior: Коли `VRF-PROD/any` споживає `CON-SHARED-DNS-AD`, TCAM отримує лише `any -> 16380` (`UDP/TCP 53`), лишаючи заборону між `EPG-WEB`, `EPG-APP` і `EPG-DB`. Натомість `vzAny` як Provider відкриває всі кінцеві точки та `EXTEPG` у `VRF-PROD`. Уточнення: Чи виключає `vzAny` обʼєкти L3Out `l3extInstP`? Ні, він охоплює всі EPG та External EPG у межах VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбудеться, якщо контракт ACI має `scope=context`, а Consumer і Provider розміщені у `VRF-DEV` та `VRF-SHARED`?',
          a: 'B1-B2: Контракт не розгорнеться між VRF, бо `context` обмежує його одним VRF. Деталі Senior: Взаємодія між VRF в одному тенанті вимагає мінімум `scope=tenant`, а між різними тенантами (`TEN-DEVELOPMENT` -> `TEN-SHARED`) — `scope=global`, експорт через `vzCPIf` і двосторонній витік маршрутів `shared`. Уточнення: Який `pcTag` отримує постачальник при `global`? Глобальний тег із діапазону `16–16383`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `vzAny` оптимізує витрату TCAM на leaf-комутаторах у великих VRF EuroForge із понад 100 EPG?',
          a: 'B1-B2: Він згортає 100 окремих правил для кожного EPG в одне групове правило (`src=any`) на фільтр. Деталі Senior: Без `vzAny` 100 EPG, що споживають 4 записи DNS/AD (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`), займають `100 × 4 × 2 = 800` записів TCAM. Споживання через `vzAny` скорочує це до `4 × 2 = 8` записів незалежно від кількості EPG. Уточнення: Чи перекриває `vzTaboo` споживача `vzAny`? Так, правила Taboo мають вищий пріоритет у TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'У топології з багатьма L3Out усередині `VRF-PROD` яка регресія безпеки виникає, якщо привʼязати широкий контракт керування до `vzAny` як Provider?',
          a: 'B1-B2: Оскільки `vzAny` включає кожен L3Out External EPG (`EXTEPG-CORP-WAN`) у `VRF-PROD`, призначення `vzAny` як Provider ненавмисно відкриває зовнішні підмережі WAN до підключень або включає зовнішні хости в контракт. Деталі Senior: `vzAny` представляє всі `fvAEPg` і `l3extInstP` у `VRF-PROD`. Привʼязка `CON-BASTION-MGMT` (`TCP/22, 443`) через `vzRsAnyToProv` дозволяє споживачам досягати не лише серверів, а й префіксів `EXTEPG-CORP-WAN`, а за широкого споживача — відкриває сервери до WAN. Завжди привʼязуйте Provider-контракти точково до серверних EPG або виносьте L3Out в окремий VRF. Уточнення: Як перевірити ризик `vzAny`? Запитом `moquery -c vzRsAnyToProv`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Масштабування спільного DNS/AD через vzAny Consumer та перевірка Contract Scope',
        objectives: [
          'Порівняти економію TCAM при споживанні `CON-SHARED-DNS-AD` (`scope=global`) через `vzAny` проти індивідуальних EPG.',
          'Показати, як `scope=application-profile` блокує між-AP звʼязок.'
        ],
        steps: [
          'Перегляньте `CON-SHARED-DNS-AD` (`scope=global`) і `VRF-PROD/any` (`vzRsAnyToConsIf`) на `APIC-ALPHA-01`.',
          'Переконайтеся в `show zoning-rule scope 2818049` на `Node 111`, що існують правила `any -> 16380`, а `16386 -> 16388` досі заборонено.',
          'Змініть `scope` тестового контракту між двома AP з `context` на `application-profile` і зафіксуйте зникнення правила TCAM.'
        ]
      }
    },
    {
      title: 'Kontrakty VRF vzAny Any-to-Any vs zasięg kontraktu (Application Profile, VRF, Tenant, Global)',
      designBrief:
        'Opanuj agregację kontraktów przez vzAny, aby bezpiecznie ograniczyć eksplozję wpisów TCAM, oraz precyzyjnie zdefiniuj granice Contract Scope (application-profile, context/VRF, tenant, global) w APIC 6.0(x).',
      overview:
        'Podpinanie wspólnych kontraktów infrastrukturalnych (DNS, AD, NTP, SNMP, backup) osobno do dziesiątek EPG powoduje **wzrost reguł TCAM rzędu O(N) lub O(N²)**. Cisco ACI rozwiązuje ten problem przez **`vzAny`** — obiekt poziomu VRF (`uni/tn-.../ctx-.../any`) reprezentujący **wszystkie EPG oraz External EPG (L3Out) w tym VRF**. Ustawienie `vzAny` **wyłącznie jako Consumer** usługi współdzielonej (`CON-SHARED-DNS-AD`) utrzymuje izolację zero-trust wewnątrz `VRF-PROD`, podczas gdy podpięcie szerokiego kontraktu **zarówno jako Provider, jak i Consumer na `vzAny`** otwiera wszystkie EPG w VRF na siebie nawzajem. Dodatkowo każdy `vzBrCP` posiada atrybut **`scope`** (`application-profile`, `context`, `tenant`, `global`).',
      keyConcepts: [
        {
          term: '`vzAny` wyłącznie jako Consumer (bezpieczne skalowanie usług współdzielonych)',
          detail: 'Gdy `VRF-PROD/any` (`vzAny`) konsumuje `CON-SHARED-DNS-AD` dostarczany przez `EPG-SHARED-DNS-AD` (`pcTag 16380`), APIC generuje **jedną** regułę wieloznaczną TCAM (`SrcEPG: any (0) -> DstEPG: 16380`) na wpis filtru zamiast N osobnych reguł. Ruch między `EPG-WEB` a `EPG-DB` w `VRF-PROD` nadal pozostaje **zablokowany**.'
        },
        {
          term: '`vzAny` jednocześnie jako Provider i Consumer (pułapka otwartego VRF)',
          detail: 'Podpięcie `CON-ICMP-ALL` lub `default` zarówno pod `vzRsAnyToCons`, jak i `vzRsAnyToProv` na `vzAny` programuje `any -> any permit` dla wszystkich EPG oraz L3Out `EXTEPG` wewnątrz `VRF-PROD`, niszcząc segmentację.'
        },
        {
          term: 'Cztery poziomy Contract Scope (`application-profile`, `context`, `tenant`, `global`)',
          detail: '`application-profile` ogranicza ruch do jednego `fvAp`; `context` (domyślny) obejmuje jeden `fvCtx` (VRF); `tenant` przekracza VRF w obrębie jednego dzierżawcy (wymaga wycieku tras); `global` łączy **różnych dzierżawców i różne VRF** (`TEN-SHARED` -> `TEN-PRODUCTION`).'
        },
        {
          term: 'Oszczędność TCAM dzięki `vzAny` i zastrzeżenie dotyczące L3Out',
          detail: 'Ponieważ `vzAny` obejmuje **wszystkie** EPG i `l3extInstP` (`EXTEPG-CORP-WAN`) w `VRF-PROD`, użycie `vzAny` jako **Providera** przypadkowo wystawia wewnętrzne porty dla zewnętrznych podsieci WAN. Zawsze sprawdzaj obecność L3Out przed ustawieniem `vzAny` jako Providera.'
        }
      ],
      architectureDetails: [
        {
          title: 'Granice Contract Scope i architektura reguł wieloznacznych vzAny w TCAM',
          detail:
            'Zasięg kontraktów oraz rozwiązywanie `vzAny` w EuroForge `DC-ALPHA`:\n```\n  [TEN-SHARED / VRF-SHARED]                           [TEN-PRODUCTION / VRF-PROD]\n  EPG-SHARED-DNS-AD (Global pcTag 16380)              vzAny (pcTag 0/any -> ALL EPGs + EXTEPG in VRF-PROD)\n        ^                                                    |\n        |  Provide: CON-SHARED-DNS-AD (scope=global)         | Consume: CON-SHARED-DNS-AD-IF\n        +----------------------------------------------------+\n\n  TCAM in VRF-PROD (scope 2818049): 1 wildcard rule per filter (any -> 16380 permit)!\n  * EPG-WEB (16386) -> EPG-DB (16388): STILL DENIED (no rule between 16386 and 16388)!\n\n  Contract Scope Ceiling:\n  [Application Profile] < [VRF / context (Default)] < [Tenant] < [Global (Inter-Tenant/VRF)]\n```'
        },
        {
          title: 'Dlaczego zbyt wąski Contract Scope blokuje wdrożenie polityki',
          detail: 'Jeśli `CON-SHARED-DNS-AD` pozostawiono z domyślnym `scope=context` zamiast `global`, `TEN-PRODUCTION` (`VRF-PROD`) nie rozwiąże kontraktu do `TEN-SHARED` (`VRF-SHARED`) — APIC zgłosi błąd `F0467`/`F1124` lub pominie wpis `zoning-rule`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: sprawdź wszystkie obiekty `l3extInstP` (`EXTEPG-CORP-WAN`) w `VRF-PROD` przed użyciem `vzAny` jako Providera i potwierdź zgodność `scope` z topologią VRF. Ryzyko operacyjne: przypisanie `vzAny` jako **Providera** do zarządzania lub monitoringu nieumyślnie otwiera ruch przychodzący z `EXTEPG-CORP-WAN`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed edycją `vzRsAnyToCons`/`vzRsAnyToProv` wykonaj `moquery -c vzAny` i eksport `uni/tn-TEN-PRODUCTION/ctx-VRF-PROD/any`. Jeśli `vzAny` Provider wystawił L3Out, natychmiast usuń `vzRsAnyToProv` i przywróć celowane `fvRsProv` tylko na serwerowych EPG.'
        }
      ],
      cliTitles: [
        'Audyt powiązań vzAny oraz Contract Scope między dzierżawcami w APIC (Simulated evidence)',
        'Weryfikacja reguł wieloznacznych vzAny w TCAM na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza, że `vzAny` w `VRF-PROD` konsumuje `CON-SHARED-DNS-AD-IF` (`vzRsAnyToConsIf`) przy pustym `vzRsAnyToProv`, a `CON-SHARED-DNS-AD` ma `scope: global`; `show zoning-rule scope 2818049` wyświetla zwarte reguły `src=any -> dst=16380` bez otwierania ruchu wewnątrz VRF.',
      comparisonTable: {
        title: 'Poziomy Contract Scope w ACI (`vzBrCP.scope`)',
        headers: ['Wartość Scope', 'Dozwolona granica komunikacji', 'Wymagany Route Leaking?', 'Przykład w EuroForge'],
        rows: [
          ['`application-profile`', 'Wyłącznie EPG w tym samym `fvAp`', 'Nie (ten sam VRF)', 'Ścisła izolacja wewnątrz `AP-ERP-3TIER`'],
          ['`context` (Domyślny)', 'Dowolne EPG w jednym `fvCtx` (VRF)', 'Nie (ten sam VRF)', '`CON-WEB-TO-APP`, `CON-APP-TO-DB` w `VRF-PROD`'],
          ['`tenant`', 'Między różnymi VRF w jednym `fvTenant`', 'Tak (`shared` podsieć BD)', 'Dwa VRF u jednego dzierżawcy'],
          ['`global`', 'Między różnymi `fvTenant` i `fvCtx`', 'Tak (`shared` podsieć + `vzCPIf`)', '`CON-SHARED-DNS-AD` (`TEN-SHARED` -> `TEN-PRODUCTION`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kontrakt między dwoma EPG w różnych Application Profile wewnątrz VRF-PROD nie programuje sprzętowych zoning-rules',
          causes: [
            'Atrybut `scope` kontraktu ustawiono na `application-profile` zamiast `context` (VRF).',
            'Ponieważ Consumer jest w `AP-INFRA-MGMT`, a Provider w `AP-ERP-3TIER`, zasięg `application-profile` blokuje kompilację.'
          ],
          resolution: [
            'Sprawdź wartość `scope` poleceniem `moquery -c vzBrCP`.',
            'Zmień `scope` na `context` (lub `tenant`/`global` przy przekraczaniu VRF) i sprawdź wpis w `show zoning-rule scope 2818049`.'
          ]
        },
        {
          symptom: 'Zewnętrzne hosty WAN w EXTEPG-CORP-WAN nieoczekiwanie uzyskują dostęp SSH/SNMP do wewnętrznych serwerów VRF-PROD po dodaniu monitoringu na vzAny',
          causes: [
            'Inżynier podpiął `CON-MONITORING-SSH` jako **Provider** (`vzRsAnyToProv`) na `VRF-PROD` `vzAny`, zapominając, że `vzAny` zawiera `EXTEPG-CORP-WAN`.',
            'W rezultacie reguły objęły również zewnętrzny L3Out w tym samym VRF.'
          ],
          resolution: [
            'Sprawdź `moquery -c vzRsAnyToProv` i usuń `vzAny` z roli Providera dla kontraktów zarządzania.',
            'Podepnij `CON-MONITORING-SSH` przez `fvRsProv` wyłącznie do wewnętrznych serwerów lub przenieś L3Out do osobnego VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przypisanie kontraktu jako **Consumer** na `vzAny` jest bezpieczne dla zero-trust, podczas gdy rola **Provider** (lub obie) na `vzAny` jest ryzykowna?',
          a: 'B1-B2: `vzAny` jako Consumer pozwala wszystkim EPG w VRF łączyć się wyłącznie z jedną usługą współdzieloną, natomiast `vzAny` jako Provider wystawia każdy EPG — w tym L3Out External EPG — na ruch przychodzący. Szczegóły Senior: Gdy `VRF-PROD/any` konsumuje `CON-SHARED-DNS-AD`, w TCAM powstaje tylko `any -> 16380` (`UDP/TCP 53`), zachowując blokadę między `EPG-WEB`, `EPG-APP` i `EPG-DB`. `vzAny` jako Provider otwiera wszystkie punkty końcowe i `EXTEPG` w `VRF-PROD`. Pytanie uzupełniające: Czy `vzAny` pomija obiekty L3Out `l3extInstP`? Nie, obejmuje zarówno zwykłe EPG, jak i External EPG w VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli kontrakt ACI ma `scope=context`, a Consumer i Provider znajdują się w `VRF-DEV` oraz `VRF-SHARED`?',
          a: 'B1-B2: Kontrakt nie zadziała między tymi VRF, ponieważ `context` ogranicza widoczność do pojedynczego VRF. Szczegóły Senior: Ruch między VRF u jednego dzierżawcy wymaga co najmniej `scope=tenant`, a między różnymi dzierżawcami (`TEN-DEVELOPMENT` -> `TEN-SHARED`) — `scope=global`, eksportu `vzCPIf` oraz dwukierunkowego wycieku podsieci `shared`. Pytanie uzupełniające: Jaki `pcTag` otrzymuje dostawca przy `global`? Globalny identyfikator z zakresu `16–16383`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób `vzAny` poprawia wydajność sprzętowego TCAM w dużych VRF EuroForge z ponad 100 EPG?',
          a: 'B1-B2: Redukuje 100 osobnych reguł per EPG do jednej reguły wieloznacznej (`src=any`) na wpis filtru. Szczegóły Senior: Bez `vzAny` 100 grup EPG korzystających z 4 wpisów DNS/AD (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`) zajęłoby `100 × 4 × 2 = 800` wpisów TCAM. Konsumpcja przez `vzAny` ogranicza to do `4 × 2 = 8` wpisów niezależnie od przyrostu EPG. Pytanie uzupełniające: Czy `vzTaboo` nadal nadpisuje `vzAny`? Tak, reguły Taboo mają wyższy priorytet w TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'W topologii z wieloma L3Out wewnątrz `VRF-PROD` jaka regresja bezpieczeństwa wystąpi, jeśli inżynier podepnie szeroki kontrakt zarządzania do `vzAny` jako Provider?',
          a: 'B1-B2: Ponieważ `vzAny` obejmuje każdy L3Out External EPG (`EXTEPG-CORP-WAN`) w `VRF-PROD`, ustawienie `vzAny` jako Provider wystawia zewnętrzne podsieci WAN na połączenia lub włącza punkty zewnętrzne w kontrakt. Szczegóły Senior: `vzAny` reprezentuje wszystkie obiekty `fvAEPg` i `l3extInstP` w `VRF-PROD`. Podpięcie `CON-BASTION-MGMT` (`TCP/22, 443`) przez `vzRsAnyToProv` pozwala konsumentom sięgać nie tylko serwerów, lecz także prefiksów `EXTEPG-CORP-WAN`, a przy szerokim konsumencie wystawia serwery w stronę WAN. Zawsze przypinaj kontrakty Provider punktowo do serwerowych EPG lub izoluj L3Out w osobnym VRF. Pytanie uzupełniające: Jak audytować ekspozycję `vzAny`? Poleceniem `moquery -c vzRsAnyToProv`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Skalowanie współdzielonego DNS/AD przez vzAny Consumer i testowanie Contract Scope',
        objectives: [
          'Porównać redukcję reguł TCAM przy użyciu `vzAny` dla `CON-SHARED-DNS-AD` (`scope=global`) względem pojedynczych EPG.',
          'Zademonstrować, jak `scope=application-profile` uniemożliwia komunikację między różnymi AP.'
        ],
        steps: [
          'Sprawdź `CON-SHARED-DNS-AD` (`scope=global`) oraz `VRF-PROD/any` (`vzRsAnyToConsIf`) na `APIC-ALPHA-01`.',
          'Potwierdź w `show zoning-rule scope 2818049` na `Node 111` obecność `any -> 16380` przy jednoczesnym blokowaniu `16386 -> 16388`.',
          'Zmień `scope` testowego kontraktu między dwoma AP z `context` na `application-profile` i zaobserwuj zniknięcie reguł TCAM.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-con-shared-services-inter-vrf
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-shared-services-inter-vrf',
    {
      title: 'Між-VRF контракти та спільні сервіси (Global Scope, CON-SHARED-DNS-AD, правила витоку підмереж і маршрутна досяжність)',
      designBrief:
        'Побудуйте повноцінні спільні сервіси між VRF і тенантами TEN-SHARED (VRF-SHARED) та TEN-PRODUCTION/TEN-DEVELOPMENT, довівши, чому global-контракти не працюють без двостороннього route leaking підмереж.',
      overview:
        'У Cisco ACI для між-VRF звʼязності **політика (`vzBrCP`) і маршрутизація (`fvSubnet` / VRF RIB) нерозривно повʼязані**. Щоб `EPG-WEB` (`TEN-PRODUCTION / VRF-PROD`) або `EPG-DEV-APP` (`TEN-DEVELOPMENT / VRF-DEV`) досягали `EPG-SHARED-DNS-AD` (`TEN-SHARED / VRF-SHARED`, `10.90.0.53`/`.88`), необхідні **і** експортований контракт із `scope=global` (`CON-SHARED-DNS-AD`), **і** явний **витік маршрутів (route leaking)** через прапорець підмережі **`Shared between VRFs` (`shared`)**. Навіть якщо `show zoning-rule` показує `permit` в обох VRF, трафік упаде, якщо підмережа постачальника (`10.90.0.1/24`) **або** підмережа споживача (`10.101.1.1/24`, `10.201.1.1/24`) не має прапорця `shared`!',
      keyConcepts: [
        {
          term: 'Чотири обовʼязкові елементи міжтенантних спільних сервісів',
          detail: '1) **Global-контракт (`CON-SHARED-DNS-AD`)** зі `scope: global`, експортований як `vzCPIf`. 2) **Підмережа постачальника (`fvSubnet`)** на `BD-SHARED-DNS-AD` (`10.90.0.1/24`) із `scope: shared,public`. 3) **Підмережа споживача (`fvSubnet`)** на `BD-WEB-101` (або точково під `EPG-WEB`) також із `shared` для зворотного маршруту до `VRF-SHARED`. 4) **Привʼязки `fvRsConsIf` і `fvRsProv`**.'
        },
        {
          term: 'Чому підмережа споживача також мусить мати `shared` (зворотний маршрут)',
          detail: 'Прапорець `shared` на `10.90.0.1/24` передає маршрут `10.90.0.0/24` у `VRF-PROD`, але `VRF-SHARED` **не має маршруту назад** до `10.101.1.0/24`, доки `10.101.1.1/24` також не отримає `scope: shared` — без цього виникає асиметрична втрата відповідей на пошуку у `VRF-SHARED`.'
        },
        {
          term: 'Підмережа на рівні BD проти точкової `fvSubnet` на рівні EPG',
          detail: 'Постачальник зазвичай тримає `shared,public` підмережу на Bridge Domain (`BD-SHARED-DNS-AD`), а споживач може позначити `shared` на `BD-WEB-101` або точково під `EPG-WEB` (`fvSubnet`), коли в одному BD є кілька EPG і витік потрібен лише одному з них.'
        },
        {
          term: 'Глобальний `pcTag` та обмеження `vzAny` щодо маршрутів',
          detail: 'Постачальник `global`-контракту отримує глобальний `pcTag` (`16380` із `16–16383`). Важливо: **`vzAny` не робить автоматичний витік підмереж BD** — кожна підмережа споживача має явно містити `shared`, а підмережі різних споживачів, що зливаються у `VRF-SHARED`, не повинні перетинатися за IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура control plane і data plane міжтенантних спільних сервісів EuroForge',
          detail:
            'Витік маршрутів + глобальний контракт (`TEN-PRODUCTION` <-> `TEN-SHARED`):\n```\n[TEN-PRODUCTION / VRF-PROD (VNID 2818049)]          [TEN-SHARED / VRF-SHARED (VNID 2949120)]\nBD-WEB-101: 10.101.1.1/24 (scope: public,shared)     BD-SHARED-DNS-AD: 10.90.0.1/24 (scope: public,shared)\nEPG-WEB (pcTag 16386)                                EPG-SHARED-DNS-AD (Global pcTag 16380)\n  | fvRsConsIf: CON-SHARED-DNS-AD-IF                   | fvRsProv: CON-SHARED-DNS-AD (scope=global)\n  |                                                    |\n  +--> RIB VRF-PROD learns 10.90.0.0/24 (leaked) <-----+ (via MP-BGP / PolicyElem route leak)\n  +<-- RIB VRF-SHARED learns 10.101.1.0/24 (leaked) <--+ (ONLY if 10.101.1.1/24 has "shared" flag!)\n```'
        },
        {
          title: 'Обмеження неперетинності IP-адрес між спільними споживачами',
          detail: 'Оскільки `VRF-SHARED` імпортує префікси з `TEN-PRODUCTION` (`10.101.1.0/24`) та `TEN-DEVELOPMENT` (`10.201.1.0/24`) в одну таблицю маршрутизації `VRF-SHARED`, **підмережі споживачів не можуть перетинатися**; інакше доведеться застосовувати NAT за `FW-ALPHA-HA`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте відсутність перетину CIDR (`10.101.1.0/24` проти `10.201.1.0/24`), `scope="global"` на `CON-SHARED-DNS-AD` та прапорець `shared` на **обох** сторонах. Операційний ризик: додавання `shared` до підмережі споживача без аудиту інших глобальних контрактів цього BD може витікти маршрути в небажаний VRF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте `show ip route vrf TEN-SHARED:VRF-SHARED` і `TEN-PRODUCTION:VRF-PROD` перед зміною `fvSubnet.scope`. У разі небажаного витоку маршрутів зніміть `shared` із проблемного `fvSubnet` або відʼєднайте `fvRsConsIf`.'
        }
      ],
      cliTitles: [
        'Перевірка глобального експорту контракту, прапорця shared та витоку маршрутів (Simulated evidence)',
        'Перевірка витоку маршрутів і між-VRF zoning-rule на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` показує `CON-SHARED-DNS-AD` (`scope: global`), `vzCPIf` і `scope: shared` на обох підмережах (`10.90.0.1/24` та `10.101.1.1/24`); таблиці маршрутизації `Node 111` підтверджують взаємний витік маршрутів у `VRF-PROD` і `VRF-SHARED` разом із правилами `pcTag 16380`.',
      comparisonTable: {
        title: 'Контрольний перелік залежностей між-VRF спільних сервісів',
        headers: ['Компонент', 'Симптом у разі відсутності', 'Команда перевірки'],
        rows: [
          ['Контракт `scope=global`', 'Правила `zoning-rule` не створюються у VRF споживача', '`moquery -c vzBrCP` (`scope`)'],
          ['Експорт `vzCPIf` + `fvRsConsIf`', 'Тенант-споживач не бачить контракт `TEN-SHARED`', '`moquery -c vzCPIf` / `fvRsConsIf`'],
          ['`fvSubnet` постачальника `shared`', 'VRF споживача не має маршруту до `10.90.0.0/24`', '`show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD`'],
          ['`fvSubnet` споживача `shared`', 'Запити доходять до DNS/AD, відповіді падають у `VRF-SHARED`', '`show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-DEV-APP (10.201.1.20) надсилає DNS UDP/53 на 10.90.0.53 і сервер їх отримує, але відповіді ніколи не приходять до EPG-DEV-APP',
          causes: [
            'Підмережа постачальника `10.90.0.1/24` (`BD-SHARED-DNS-AD`) має `shared`, тому `VRF-DEV` знає маршрут туди.',
            'Підмережа споживача `10.201.1.1/24` (`BD-DEV-201`) не має прапорця `shared`, тому `VRF-SHARED` не має зворотного маршруту до `10.201.1.0/24`.'
          ],
          resolution: [
            'Виконайте `show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED` на leaf постачальника і зафіксуйте відсутній префікс.',
            'Додайте `shared` до `scope` на `10.201.1.1/24` (`BD-DEV-201` або `EPG-DEV-APP` `fvSubnet`) і підтвердьте появу маршруту в `VRF-SHARED`.'
          ]
        },
        {
          symptom: 'У VRF-PROD show zoning-rule не показує жодного правила для EPG-SHARED-DNS-AD попри привʼязку CON-SHARED-DNS-AD',
          causes: [
            '`CON-SHARED-DNS-AD` створено з `scope=context` або `scope=tenant` замість `scope=global`.',
            'Або на `BD-SHARED-DNS-AD` / споживачі відсутній `shared` `fvSubnet`, необхідний для синхронізації між VRF.'
          ],
          resolution: [
            'Перевірте `moquery -c vzBrCP` (`scope: global`) та `moquery -c fvRsConsIf` (привʼязка до експортованого `vzCPIf`).',
            'Виставте `scope: global` і перевірте прапорець `shared` на підмережах обох сторін.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в між-VRF спільних сервісах ACI недостатньо увімкнути `scope=shared` лише на підмережі Bridge Domain постачальника?',
          a: 'B1-B2: Прапорець `shared` лише на боці постачальника передає маршрут сервера у VRF споживача, але VRF постачальника досі не має зворотного маршруту до підмережі споживача. Деталі Senior: В EuroForge `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared`) дозволяє `VRF-PROD` досягти `10.90.0.53`, однак `VRF-SHARED` відкине DNS-відповіді, якщо `10.101.1.1/24` (`BD-WEB-101` або `fvSubnet` під `EPG-WEB`) також не позначено як `shared`. Уточнення: Що робити, коли у спільному BD лише один EPG потребує доступу до DNS? Винести `shared` `fvSubnet` точково під цей EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому між `TEN-SHARED` і `TEN-PRODUCTION` потрібні `Contract Scope = Global` та `vzCPIf`, тоді як `scope = Tenant` працює лише в межах одного тенанта?',
          a: 'B1-B2: Область `Tenant` зупиняється на межі тенанта, тоді як `Global` дозволяє експортованому через `vzCPIf` контракту працювати між різними тенантами. Деталі Senior: Навіть у межах одного тенанта між двома VRF (`scope=tenant`) потрібен двосторонній витік `shared` підмереж; перехід між `TEN-SHARED` і `TEN-PRODUCTION` додає барʼєр тенанта, який долається експортом `CON-SHARED-DNS-AD` у `vzCPIf` і виділенням глобального `pcTag` (`16380`). Уточнення: А якщо сервіси розміщені в `tenant common`? Контракти з `common` видно всім тенантам без `vzCPIf`, але `scope=global` і `shared` підмережі між VRF усе одно обовʼязкові.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо `VRF-PROD` `vzAny` споживає `CON-SHARED-DNS-AD-IF`, чи виконує `vzAny` автоматичний витік усіх підмереж `VRF-PROD` до `VRF-SHARED`?',
          a: 'B1-B2: Ні — `vzAny` агрегує лише привʼязки політики контрактів, а не маршрутизацію; кожна підмережа споживача в `VRF-PROD` мусить мати `shared` явно. Деталі Senior: Політика та маршрутизація лишаються незалежними: `vzAny` створює запис TCAM `any -> 16380`, тоді як `fvSubnet` `scope: shared` керує розповсюдженням префіксів між RIB різних VRF, запобігаючи випадковому витоку перетинних або приватних підмереж. Уточнення: Які підмережі ніколи не можна зливати в `VRF-SHARED`? Підмережі RFC 1918, що перетинаються між різними VRF-споживачами.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається у control plane, якщо `TEN-PRODUCTION` і `TEN-DEVELOPMENT` одночасно роблять витік перетинних підмереж `10.200.0.0/24` у `VRF-SHARED`?',
          a: 'B1-B2: APIC підіймає помилки колізії префіксів (`F1374`) або блокує детерміновану зворотну маршрутизацію у `VRF-SHARED`, спричиняючи асиметричну втрату відповідей DNS/AD. Деталі Senior: У `VRF-SHARED` існує лише одна таблиця L3 RIB (`show ip route vrf TEN-SHARED:VRF-SHARED`). Два різні VRF з однаковим `10.200.0.0/24` не можуть коректно співіснувати в одному спільному RIB — зворотний трафік із `10.90.0.53` піде лише в один VRF або валідація заблокує другий. Підтримуйте унікальність IPAM або ставте NAT на `FW-ALPHA-HA`. Уточнення: Чи можуть два ізольовані VRF без витоку використовувати `10.200.0.0/24`? Так, якщо жоден не зливає її в спільний VRF.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова міжтенантних спільних сервісів DNS/AD між TEN-SHARED і TEN-PRODUCTION',
        objectives: [
          'Налаштувати експорт `CON-SHARED-DNS-AD` (`scope=global`) через `vzCPIf` та `fvRsConsIf`.',
          'Продемонструвати асиметричний збій, коли `shared` увімкнено лише у постачальника без споживача.'
        ],
        steps: [
          'Експортуйте `CON-SHARED-DNS-AD` (`scope=global`) із `TEN-SHARED` у `TEN-PRODUCTION` і підключіть через `fvRsConsIf` на `EPG-WEB` (або `VRF-PROD/any`).',
          'Залиште `10.90.0.1/24` як `shared,public`, а `10.101.1.1/24` тимчасово без `shared`; переконайтеся у відсутності `10.101.1.0/24` в `show ip route vrf TEN-SHARED:VRF-SHARED`.',
          'Увімкніть `shared` на `10.101.1.1/24` і підтвердьте двосторонній витік маршрутів та правила глобального `pcTag 16380`.'
        ]
      }
    },
    {
      title: 'Kontrakty między-VRF i usługi współdzielone (Global Scope, CON-SHARED-DNS-AD, wyciek podsieci i osiągalność tras)',
      designBrief:
        'Zaprojektuj kompletne usługi współdzielone między VRF i dzierżawcami TEN-SHARED (VRF-SHARED) oraz TEN-PRODUCTION/TEN-DEVELOPMENT, udowadniając, dlaczego kontrakty global nie działają bez dwukierunkowego wycieku podsieci.',
      overview:
        'W Cisco ACI przy komunikacji między VRF **polityka (`vzBrCP`) i trasowanie (`fvSubnet` / VRF RIB) są ze sobą powiązane**. Aby `EPG-WEB` (`TEN-PRODUCTION / VRF-PROD`) lub `EPG-DEV-APP` (`TEN-DEVELOPMENT / VRF-DEV`) mogły łączyć się z `EPG-SHARED-DNS-AD` (`TEN-SHARED / VRF-SHARED`, `10.90.0.53`/`.88`), konieczne są **zarówno** wyeksportowany kontrakt `scope=global` (`CON-SHARED-DNS-AD`), **jak i** jawny **wyciek tras (route leaking)** poprzez flagę podsieci **`Shared between VRFs` (`shared`)**. Nawet jeśli `show zoning-rule` wyświetla `permit` w obu VRF, pakiety zginą, gdy podsieć dostawcy (`10.90.0.1/24`) **lub** konsumenta (`10.101.1.1/24`, `10.201.1.1/24`) nie posiada flagi `shared`!',
      keyConcepts: [
        {
          term: 'Cztery obowiązkowe elementy usług współdzielonych między dzierżawcami',
          detail: '1) **Globalny kontrakt (`CON-SHARED-DNS-AD`)** z `scope: global` wyeksportowany jako `vzCPIf`. 2) **Podsieć dostawcy (`fvSubnet`)** na `BD-SHARED-DNS-AD` (`10.90.0.1/24`) z `scope: shared,public`. 3) **Podsieć konsumenta (`fvSubnet`)** na `BD-WEB-101` (lub punktowo pod `EPG-WEB`) również ze `shared` dla trasy powrotnej w `VRF-SHARED`. 4) **Powiązania `fvRsConsIf` i `fvRsProv`**.'
        },
        {
          term: 'Dlaczego podsieć konsumenta też musi mieć `shared` (trasa powrotna)',
          detail: 'Flaga `shared` na `10.90.0.1/24` wstrzykuje trasę `10.90.0.0/24` do `VRF-PROD`, jednak `VRF-SHARED` **nie ma trasy powrotnej** do `10.101.1.0/24`, dopóki `10.101.1.1/24` również nie otrzyma `scope: shared` — powodując asymetryczne odrzucanie odpowiedzi w `VRF-SHARED`.'
        },
        {
          term: 'Podsieć na poziomie BD vs punktowa `fvSubnet` pod EPG',
          detail: 'Dostawca zazwyczaj konfiguruje `shared,public` na Bridge Domain (`BD-SHARED-DNS-AD`), natomiast konsument może włączyć `shared` na `BD-WEB-101` lub precyzyjnie pod `EPG-WEB` (`fvSubnet`), gdy jeden BD gości wiele EPG i tylko jeden ma wyciekać do `VRF-SHARED`.'
        },
        {
          term: 'Globalny `pcTag` oraz ograniczenie `vzAny` w zakresie tras',
          detail: 'Dostawca kontraktu `global` otrzymuje globalny `pcTag` (`16380` z `16–16383`). Uwaga: **`vzAny` nie powoduje automatycznego wycieku podsieci BD** — każda podsieć konsumenta musi mieć jawnie ustawione `shared`, a podsieci różnych konsumentów kierowane do `VRF-SHARED` nie mogą się pokrywać.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura płaszczyzny sterowania i danych usług współdzielonych w EuroForge',
          detail:
            'Wyciek tras + kontrakt globalny (`TEN-PRODUCTION` <-> `TEN-SHARED`):\n```\n[TEN-PRODUCTION / VRF-PROD (VNID 2818049)]          [TEN-SHARED / VRF-SHARED (VNID 2949120)]\nBD-WEB-101: 10.101.1.1/24 (scope: public,shared)     BD-SHARED-DNS-AD: 10.90.0.1/24 (scope: public,shared)\nEPG-WEB (pcTag 16386)                                EPG-SHARED-DNS-AD (Global pcTag 16380)\n  | fvRsConsIf: CON-SHARED-DNS-AD-IF                   | fvRsProv: CON-SHARED-DNS-AD (scope=global)\n  |                                                    |\n  +--> RIB VRF-PROD learns 10.90.0.0/24 (leaked) <-----+ (via MP-BGP / PolicyElem route leak)\n  +<-- RIB VRF-SHARED learns 10.101.1.0/24 (leaked) <--+ (ONLY if 10.101.1.1/24 has "shared" flag!)\n```'
        },
        {
          title: 'Wymóg rozłączności adresów IP wśród współdzielonych konsumentów',
          detail: 'Ponieważ `VRF-SHARED` importuje prefiksy z `TEN-PRODUCTION` (`10.101.1.0/24`) oraz `TEN-DEVELOPMENT` (`10.201.1.0/24`) do jednej tablicy `VRF-SHARED`, **podsieci konsumentów nie mogą się nakładać**; w przeciwnym razie konieczny jest NAT na `FW-ALPHA-HA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj brak nakładania CIDR (`10.101.1.0/24` vs `10.201.1.0/24`), `scope="global"` na `CON-SHARED-DNS-AD` oraz flagę `shared` po **obu** stronach. Ryzyko operacyjne: dodanie `shared` do podsieci konsumenta bez sprawdzenia innych globalnych kontraktów na tym BD może wyciec trasy do niepożądanego VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed zmianą `fvSubnet.scope` zapisz `show ip route vrf TEN-SHARED:VRF-SHARED` i `TEN-PRODUCTION:VRF-PROD`. W razie niezamierzonego wycieku tras usuń flagę `shared` z problematycznego `fvSubnet` lub odepnij `fvRsConsIf`.'
        }
      ],
      cliTitles: [
        'Weryfikacja globalnego eksportu kontraktu, flagi shared i wycieku tras (Simulated evidence)',
        'Inspekcja wyciekłych tras oraz między-VRF reguł zoning-rule na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `CON-SHARED-DNS-AD` (`scope: global`), `vzCPIf` oraz `scope: shared` na obu podsieciach (`10.90.0.1/24` i `10.101.1.1/24`); tablice tras `Node 111` potwierdzają wzajemny wyciek tras w `VRF-PROD` i `VRF-SHARED` obok reguł `pcTag 16380`.',
      comparisonTable: {
        title: 'Lista kontrolna zależności usług współdzielonych między VRF',
        headers: ['Składnik', 'Objaw braku konfiguracji', 'Polecenie weryfikacyjne'],
        rows: [
          ['Kontrakt `scope=global`', 'Brak reguł `zoning-rule` w VRF konsumenta', '`moquery -c vzBrCP` (`scope`)'],
          ['Eksport `vzCPIf` + `fvRsConsIf`', 'Dzierżawca konsumenta nie widzi kontraktu `TEN-SHARED`', '`moquery -c vzCPIf` / `fvRsConsIf`'],
          ['`fvSubnet` dostawcy `shared`', 'VRF konsumenta nie ma trasy do `10.90.0.0/24`', '`show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD`'],
          ['`fvSubnet` konsumenta `shared`', 'Zapytania docierają do DNS/AD, odpowiedzi giną w `VRF-SHARED`', '`show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-DEV-APP (10.201.1.20) wysyła zapytania DNS UDP/53 do 10.90.0.53 i serwer je odbiera, ale odpowiedzi nie wracają do EPG-DEV-APP',
          causes: [
            'Podsieć dostawcy `10.90.0.1/24` (`BD-SHARED-DNS-AD`) ma flagę `shared`, więc `VRF-DEV` zna trasę do niej.',
            'Podsieć konsumenta `10.201.1.1/24` (`BD-DEV-201`) nie ma flagi `shared`, przez co `VRF-SHARED` nie ma trasy powrotnej do `10.201.1.0/24`.'
          ],
          resolution: [
            'Uruchom `show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED` na leafie dostawcy i potwierdź brak prefiksu.',
            'Dodaj `shared` do `scope` na `10.201.1.1/24` (`BD-DEV-201` lub `EPG-DEV-APP` `fvSubnet`) i sprawdź pojawienie się trasy w `VRF-SHARED`.'
          ]
        },
        {
          symptom: 'W VRF-PROD polecenie show zoning-rule nie pokazuje żadnych reguł dla EPG-SHARED-DNS-AD mimo podpiętego CON-SHARED-DNS-AD',
          causes: [
            '`CON-SHARED-DNS-AD` utworzono z `scope=context` lub `scope=tenant` zamiast `scope=global`.',
            'Lub na `BD-SHARED-DNS-AD` / konsumencie brakuje podsieci `shared` wyzwalającej synchronizację między VRF.'
          ],
          resolution: [
            'Zweryfikuj `moquery -c vzBrCP` (`scope: global`) i `moquery -c fvRsConsIf` (powiązanie z wyeksportowanym `vzCPIf`).',
            'Ustaw `scope: global` oraz flagę `shared` na podsieciach obu stron.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w usługach współdzielonych między VRF samo włączenie `scope=shared` na podsieci Bridge Domain dostawcy nie wystarcza?',
          a: 'B1-B2: Oznaczenie `shared` tylko po stronie dostawcy wstrzykuje trasę serwera do VRF konsumenta, lecz VRF dostawcy nadal nie zna trasy powrotnej do podsieci konsumenta. Szczegóły Senior: W EuroForge `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared`) pozwala `VRF-PROD` wysłać DNS do `10.90.0.53`, ale `VRF-SHARED` odrzuci odpowiedzi, jeśli `10.101.1.1/24` (`BD-WEB-101` lub `fvSubnet` pod `EPG-WEB`) również nie ma ustawionego `shared`. Pytanie uzupełniające: Co zrobić, gdy we wspólnym BD tylko jeden EPG potrzebuje dostępu do DNS? Skonfigurować `shared` `fvSubnet` bezpośrednio pod tym EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego między `TEN-SHARED` i `TEN-PRODUCTION` wymagane są `Contract Scope = Global` oraz `vzCPIf`, podczas gdy `scope = Tenant` działa u jednego dzierżawcy?',
          a: 'B1-B2: Zasięg `Tenant` zatrzymuje się na granicy dzierżawcy, natomiast `Global` pozwala na konsumpcję kontraktu wyeksportowanego przez `vzCPIf` u innych dzierżawców. Szczegóły Senior: Nawet w obrębie jednego dzierżawcy między dwoma VRF (`scope=tenant`) konieczny jest dwukierunkowy wyciek podsieci `shared`; przejście między `TEN-SHARED` i `TEN-PRODUCTION` przekracza dodatkowo granicę dzierżawcy, co rozwiązuje eksport `CON-SHARED-DNS-AD` do `vzCPIf` i nadanie globalnego `pcTag` (`16380`). Pytanie uzupełniające: A gdyby zasoby były w `tenant common`? Kontrakty z `common` są widoczne bez `vzCPIf`, ale `scope=global` i podsieci `shared` między VRF są nadal obowiązkowe.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli `VRF-PROD` `vzAny` konsumuje `CON-SHARED-DNS-AD-IF`, czy `vzAny` automatycznie powoduje wyciek wszystkich podsieci `VRF-PROD` do `VRF-SHARED`?',
          a: 'B1-B2: Nie — `vzAny` agreguje wyłącznie dowiązania polityki kontraktów, a nie routing; każda podsieć konsumenta w `VRF-PROD` musi nadal jawnie włączyć `shared`. Szczegóły Senior: Polityka i trasowanie pozostają oddzielone: `vzAny` tworzy wpis TCAM `any -> 16380`, natomiast `fvSubnet` `scope: shared` steruje dystrybucją prefiksów między tablicami VRF, chroniąc przed przypadkowym wyciekiem nakładających się sieci. Pytanie uzupełniające: Jakich podsieci nie wolno wpuszczać do `VRF-SHARED`? Kolidujących adresacji RFC 1918 między różnymi VRF konsumentów.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się w płaszczyźnie sterowania, jeśli `TEN-PRODUCTION` i `TEN-DEVELOPMENT` jednocześnie wykonają wyciek nakładających się podsieci `10.200.0.0/24` do `VRF-SHARED`?',
          a: 'B1-B2: APIC zgłasza błędy kolizji prefiksów (`F1374`) lub blokuje deterministyczne trasowanie powrotne w `VRF-SHARED`, powodując asymetryczne czarne dziury dla odpowiedzi DNS/AD. Szczegóły Senior: W `VRF-SHARED` istnieje wyłącznie jedna tablica L3 RIB (`show ip route vrf TEN-SHARED:VRF-SHARED`). Dwa różne VRF wstrzykujące identyczne `10.200.0.0/24` nie mogą współistnieć w jednej tablicy — ruch powrotny z `10.90.0.53` trafi tylko do jednego lub walidacja odrzuci drugi. Zachowaj unikalność IPAM lub zastosuj NAT na `FW-ALPHA-HA`. Pytanie uzupełniające: Czy dwa nieprzeciekające VRF mogą bezpiecznie powtarzać `10.200.0.0/24`? Tak, o ile żaden nie wstrzykuje jej do wspólnego VRF.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie międzydzierżawcowych usług DNS/AD między TEN-SHARED i TEN-PRODUCTION',
        objectives: [
          'Skonfigurować eksport `CON-SHARED-DNS-AD` (`scope=global`) przez `vzCPIf` i `fvRsConsIf`.',
          'Zademonstrować awarię asymetryczną przy włączonym `shared` wyłącznie po stronie dostawcy.'
        ],
        steps: [
          'Wyeksportuj `CON-SHARED-DNS-AD` (`scope=global`) z `TEN-SHARED` do `TEN-PRODUCTION` i podepnij przez `fvRsConsIf` na `EPG-WEB` (lub `VRF-PROD/any`).',
          'Pozostaw `10.90.0.1/24` ze `shared,public`, a `10.101.1.1/24` tymczasowo bez `shared`; sprawdź brak `10.101.1.0/24` w `show ip route vrf TEN-SHARED:VRF-SHARED`.',
          'Włącz `shared` na `10.101.1.1/24` i potwierdź dwukierunkowy wyciek tras oraz reguły globalnego `pcTag 16380`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-con-contract-inheritance-and-taboo
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-contract-inheritance-and-taboo',
    {
      title: 'Успадкування контрактів (Master EPG / fvRsSecInherited), пріоритети та обмеження Taboo-контрактів (vzTaboo)',
      designBrief:
        'Оцініть успадкування контрактів (fvRsSecInherited), пріоритети Subject і контракти явної заборони Taboo (vzTaboo) включно з критичними обмеженнями їхньої привʼязки лише до постачальника.',
      overview:
        'Щоб зменшити дублювання контрактів між однотипними серверами та запроваджувати жорсткі заборони винятків, Cisco ACI надає **успадкування контрактів (`fvRsSecInherited`)**, **пріоритети Subject (`prio`)** та **Taboo-контракти (`vzTaboo`)**. Успадкування дає змогу дочірньому EPG перейняти всі привʼязки Consumer, Provider і Taboo від **Master EPG**. Контракти **Taboo (`vzTaboo`)** встановлюють високопріоритетні апаратні правила **`deny`** для вирізання небезпечних портів із ширших контрактів `permit` — однак мають суворі обмеження, які часто призводять до несподіваних збоїв.',
      keyConcepts: [
        {
          term: 'Успадкування контрактів EPG (`fvRsSecInherited` / Master EPG)',
          detail: 'Привʼязавши `EPG-ERP-MFG` (`fvRsSecInherited`) до шаблонного `EPG-BASE-LINUX` у межах одного тенанта, дочірній EPG автоматично успадковує всі його контракти, але програмує TCAM під власним `pcTag` (`16389`).'
        },
        {
          term: 'Механіка Taboo-контракту (`vzTaboo`) і перекриття пріоритетів',
          detail: 'Прикріплений через `fvRsProtBy` ("Protected By") обʼєкт `vzTaboo` компілюється у TCAM-записи **`deny`** вищого пріоритету (`taboo`), ніж звичайні контракти `permit` (наприклад, блокує `TCP/8080`, навіть якщо інший контракт дозволяє `8000–8999`).'
        },
        {
          term: 'Критичне обмеження `vzTaboo` №1: немає вибору джерела (`src=any`)!',
          detail: '`vzTaboo` привʼязується лише до **одного захищеного EPG** (`fvRsProtBy`) і не має пари Consumer/Provider! Отже, він блокує вказані порти **від УСІХ джерел (`src=any`, `dst=protected-EPG`)**. Неможливо за допомогою `vzTaboo` заборонити `TCP/8080` від `EPG-WEB`, залишивши `TCP/8080` відкритим для `EPG-BASTION`!'
        },
        {
          term: 'Критичне обмеження `vzTaboo` №2: пріоритети та відсутність PBR / intra-EPG',
          detail: '`vzTaboo` стоїть над звичайними контрактами й `Preferred Group`, але не підтримує винятків за джерелом, перенаправлення PBR Service Graph та не блокує обмін усередині неізольованого EPG (`sclass == dclass`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Пріоритетність у TCAM: Taboo Explicit Deny проти Standard Permit та Implicit Deny',
          detail:
            'Порядок обчислення `zoning-rule` у `VRF-PROD` (`scope 2818049`):\n```\n[HIGHEST TCAM PRIORITY]  1. Taboo Explicit Deny (vzTaboo via fvRsProtBy)\n                            e.g. src=any -> dst=16387 (EPG-APP) TCP dPort=8080 -> DENY\n                         2. Standard Contract Subject Permits (level1 > level2 > level3 > default)\n                            e.g. src=16386 (EPG-WEB) -> dst=16387 (EPG-APP) TCP 8443 -> PERMIT\n                            e.g. src=16386 (EPG-WEB) -> dst=16387 (EPG-APP) TCP 8000-8999 -> PERMIT (8080 still DENIED by #1!)\n                         3. Preferred Group Permit (Included <-> Included)\n[LOWEST TCAM PRIORITY]   4. VRF Enforced Implicit Deny (any -> any -> DENY)\n```'
        },
        {
          title: 'Радіус впливу успадкування та між-VRF нюанси',
          detail: 'Якщо 20 дочірніх EPG успадковують контракти від `EPG-BASE-LINUX` через `fvRsSecInherited`, будь-яка правка на Master EPG миттєво змінює TCAM усіх 20 EPG одночасно.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевіряйте залежності `fvRsSecInherited` перед зміною Master EPG і переконайтеся, що `vzTaboo` не зріже адмін-мости чи health-check. Операційний ризик: привʼязка `TABOO-DENY-8080` до `EPG-APP` блокує `TCP/8080` для **всіх** споживачів включно з `EPG-BASTION` і `EPG-MONITORING`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте `moquery -c fvRsSecInherited` і `fvRsProtBy` перед розгортанням. Якщо `vzTaboo` заблокував потрібного споживача на `EPG-APP`, зніміть `fvRsProtBy` і натомість звузьте діапазон портів у самому `vzFilter` (напр. `8000-8079` і `8081-8999`).'
        }
      ],
      cliTitles: [
        'Перевірка успадкування контрактів (fvRsSecInherited) та Taboo (vzTaboo / fvRsProtBy) на APIC (Simulated evidence)',
        'Перевірка пріоритету Taboo deny над правилами permit у TCAM на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `fvRsSecInherited` та `TABOO-DENY-8080` (`fvRsProtBy` на `EPG-APP`); `show zoning-rule scope 2818049` на `Node 111` показує `Rule 4150` (`any -> 16387`, `tcp/8080`, `action: deny`) з вищим пріоритетом TCAM над `Rule 4201` (`permit`).',
      comparisonTable: {
        title: 'Успадкування контрактів проти Taboo-контракту та вузького фільтра Whitelist',
        headers: ['Механізм', 'Основне призначення', 'Контроль джерела', 'Головне обмеження'],
        rows: [
          ['Успадкування (`fvRsSecInherited`)', 'Перевикористання базових контрактів із Master EPG', 'Успадковує всі Cons/Prov/Taboo', 'Правка Master EPG змінює всі дочірні EPG'],
          ['Taboo-контракт (`vzTaboo`)', 'Явний `deny` над правилами `permit`', 'Лише цільовий EPG (`src` завжди `any`)', 'Не може дозволити одному джерелу й заборонити іншому'],
          ['Вузький `vzFilter` + `vzEntry`', 'Точковий білий список портів', 'Повний контроль `(Consumer, Provider, Port)`', 'Вимагає дисципліни без широких діапазонів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-BASTION (16392) втрачає доступ до адмін-консолі TCP/8080 на EPG-APP (16387) одразу після додавання TABOO-DENY-8080 проти EPG-WEB',
          causes: [
            '`vzTaboo` (`fvRsProtBy` на `EPG-APP`) програмує правило з будь-яким джерелом (`src=any -> dst=16387 TCP/8080 deny`).',
            'Оскільки `vzTaboo` має вищий пріоритет у TCAM, ніж `CON-BASTION-MGMT`, `EPG-BASTION` також блокується.'
          ],
          resolution: [
            'Підтвердьте `Rule 4150` (`SrcEPG: any -> DstEPG: 16387 deny`) через `show zoning-rule scope 2818049`.',
            'Видаліть `TABOO-DENY-8080` із `EPG-APP` і звузьте фільтр `CON-WEB-TO-APP` лише до `TCP/8443`, залишивши `TCP/8080` у `CON-BASTION-MGMT`.'
          ]
        },
        {
          symptom: 'Дочірній EPG із fvRsSecInherited припинив успадковувати контракти після видалення або переміщення Master EPG в інший тенант',
          causes: [
            '`fvRsSecInherited` працює лише за посиланням `tDn` усередині того самого `fvTenant`.',
            'Видалення чи перейменування Master EPG викликає fault `F0467` (`missing-target`) і знімає успадковані правила.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsSecInherited` щодо стану `state` (`formed` проти `missing-target`).',
            'Зберігайте шаблонні Master EPG у заблокованому профілі `AP-TEMPLATES` того ж тенанта з обмеженим RBAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `vzTaboo` НЕ можна використати, щоб заблокувати `TCP/8080` від `EPG-WEB`, але залишити `TCP/8080` відкритим від `EPG-BASTION` до `EPG-APP`?',
          a: 'B1-B2: Бо `vzTaboo` прикріплюється лише до цільового EPG (`fvRsProtBy`) без вибору джерела — він блокує порт від *усіх* джерел (`any`). Деталі Senior: У TCAM `vzTaboo` формує `src=any -> dst=16387 TCP/8080 deny` вище за стандартні `permit`-контракти, тому `EPG-BASTION` потрапляє під заборону ще до перевірки `CON-BASTION-MGMT`. Уточнення: Який правильний підхід в ACI? Налаштувати вузькі білосписочні фільтри (`CON-WEB-TO-APP` на `8443`; `CON-BASTION-MGMT` на `8080`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чи блокує `vzTaboo` трафік між серверами всередині одного і того ж EPG (`sclass == dclass`)?',
          a: 'B1-B2: Ні — трафік усередині звичайного неізольованого EPG оминає між-EPG перевірку, доки не ввімкнено Intra-EPG Isolation. Деталі Senior: Taboo діє на між-EPG потоки (навіть у `Unenforced` VRF і `Preferred Groups`), тоді як два сервери в `EPG-APP` (`16387 -> 16387`) вільно спілкуються без ізоляції або `uSeg`/`ESG`. Уточнення: Чи переважає Taboo над `Preferred Group`? Так, Taboo стоїть вище в TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Який операційний ризик несе використання `fvRsSecInherited` (Master EPG) у продакшні?',
          a: 'B1-B2: Будь-яка зміна на Master EPG миттєво поширюється на всі залежні дочірні EPG, створюючи великий спільний радіус ураження. Деталі Senior: Якщо 30 EPG успадковують від `EPG-BASE-LINUX` і його видалити або зняти контракт моніторингу, усі 30 EPG втратять правила TCAM одночасно. Завжди розміщуйте Master EPG в окремому `AP-TEMPLATES` з суворим RBAC. Уточнення: Чи можна успадковувати з іншого тенанта? Ні, лише в межах одного `fvTenant`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як безпечно рефакторити Master EPG (`fvRsSecInherited`), що обслуговує 25 продакшн-EPG, без втрати правил TCAM у всій фабриці?',
          a: 'B1-B2: Спочатку клонуйте поточні привʼязки Master EPG на новий шаблон або додайте прямі контракти на дочірні EPG, і лише потім відʼєднуйте `fvRsSecInherited`, щоб правила `permit` перекривалися без простою. Деталі Senior: Видалення `fvRsSecInherited` до підготовки прямих `fvRsCons`/`fvRsProv` миттєво стирає успадковані записи TCAM на всіх 25 `pcTag`. Попереднє створення замінних контрактів (`show zoning-rule` підтверджує наявність дубльованих правил) з подальшим поетапним зняттям `fvRsSecInherited` гарантує безперервність. Уточнення: Чи економить `fvRsSecInherited` апаратний TCAM? Ні, кожен дочірній EPG програмує TCAM під власним `pcTag`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тестування пріоритету явної заборони Taboo та успадкування від Master EPG',
        objectives: [
          'Привʼязати `TABOO-DENY-8080` до `EPG-APP` (`fvRsProtBy`) і перевірити пріоритет у TCAM над широким `permit`.',
          'Підключити дочірній EPG до Master EPG через `fvRsSecInherited` і простежити успадковані `zoning-rule`.'
        ],
        steps: [
          'Налаштуйте тестовий `EPG-BASE-LINUX` із `CON-SHARED-DNS-AD-IF` та привʼяжіть дочірній EPG через `fvRsSecInherited`.',
          'Додайте широкий тестовий `permit` (`TCP/8000-8999`) до `EPG-APP`, потім прикріпіть `TABOO-DENY-8080` через `fvRsProtBy`.',
          'Виконайте `show zoning-rule scope 2818049` на `Node 111` і зафіксуйте `any -> 16387` (`tcp/8080 deny`) над правилами `permit`.'
        ]
      }
    },
    {
      title: 'Dziedziczenie kontraktów (Master EPG / fvRsSecInherited), priorytety i ograniczenia kontraktów Taboo (vzTaboo)',
      designBrief:
        'Oceń dziedziczenie kontraktów (fvRsSecInherited), priorytety Subject oraz kontrakty jawnego odrzucenia Taboo (vzTaboo) — w tym kluczowe ograniczenia wiązania wyłącznie po stronie chronionego EPG.',
      overview:
        'Aby ograniczyć powielanie kontraktów wśród jednorodnych serwerów oraz wymuszać wyjątki blokujące, Cisco ACI oferuje **dziedziczenie kontraktów (`fvRsSecInherited`)**, **priorytety Subject (`prio`)** oraz **kontrakty Taboo (`vzTaboo`)**. Dziedziczenie pozwala potomnym EPG przejąć wszystkie relacje Consumer, Provider i Taboo z **Master EPG**. Kontrakty **Taboo (`vzTaboo`)** instalują wysokopriorytetowe sprzętowe reguły **`deny`**, aby wycinać niebezpieczne porty z szerszych kontraktów `permit` — mają jednak ścisłe ograniczenia architektoniczne.',
      keyConcepts: [
        {
          term: 'Dziedziczenie kontraktów EPG (`fvRsSecInherited` / Master EPG)',
          detail: 'Wskazanie w `EPG-ERP-MFG` (`fvRsSecInherited`) szablonowego `EPG-BASE-LINUX` w tym samym dzierżawcy automatycznie dziedziczy wszystkie jego kontrakty, ale programuje TCAM pod własnym `pcTag` dziecka (`16389`).'
        },
        {
          term: 'Mechanizm kontraktu Taboo (`vzTaboo`) i nadpisanie priorytetu',
          detail: 'Podpięty przez `fvRsProtBy` ("Protected By") obiekt `vzTaboo` kompiluje się do wpisów TCAM **`deny`** o wyższym priorytecie (`taboo`) niż zwykłe kontrakty `permit` (np. blokuje `TCP/8080` mimo szerszego zezwolenia `8000–8999`).'
        },
        {
          term: 'Krytyczne ograniczenie `vzTaboo` #1: brak wyboru źródła (`src=any`)!',
          detail: '`vzTaboo` wiąże się wyłącznie z **jednym chronionym EPG** (`fvRsProtBy`) bez pary Consumer/Provider! Blokuje więc wskazane porty **ze WSZYSTKICH źródeł (`src=any`, `dst=protected-EPG`)**. Nie można przy użyciu `vzTaboo` zablokować `TCP/8080` z `EPG-WEB`, pozostawiając go otwartym dla `EPG-BASTION`!'
        },
        {
          term: 'Krytyczne ograniczenie `vzTaboo` #2: priorytety i brak PBR / intra-EPG',
          detail: '`vzTaboo` wyprzedza standardowe kontrakty i `Preferred Group`, lecz nie obsługuje wyjątków źródłowych, przekierowania PBR Service Graph ani nie blokuje ruchu wewnątrz nieizolowanego EPG (`sclass == dclass`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność priorytetów w TCAM: Taboo Explicit Deny vs Standard Permit vs Implicit Deny',
          detail:
            'Kolejność oceny `zoning-rule` w `VRF-PROD` (`scope 2818049`):\n```\n[HIGHEST TCAM PRIORITY]  1. Taboo Explicit Deny (vzTaboo via fvRsProtBy)\n                            e.g. src=any -> dst=16387 (EPG-APP) TCP dPort=8080 -> DENY\n                         2. Standard Contract Subject Permits (level1 > level2 > level3 > default)\n                            e.g. src=16386 (EPG-WEB) -> dst=16387 (EPG-APP) TCP 8443 -> PERMIT\n                            e.g. src=16386 (EPG-WEB) -> dst=16387 (EPG-APP) TCP 8000-8999 -> PERMIT (8080 still DENIED by #1!)\n                         3. Preferred Group Permit (Included <-> Included)\n[LOWEST TCAM PRIORITY]   4. VRF Enforced Implicit Deny (any -> any -> DENY)\n```'
        },
        {
          title: 'Promień rażenia dziedziczenia i niuanse między-VRF',
          detail: 'Gdy 20 potomnych EPG dziedziczy z `EPG-BASE-LINUX` przez `fvRsSecInherited`, każda edycja na Master EPG natychmiast modyfikuje TCAM wszystkich 20 EPG naraz.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj zależności `fvRsSecInherited` przed edycją Master EPG oraz sprawdź, czy `vzTaboo` nie wytnie administracji lub sond health-check. Ryzyko operacyjne: dodanie `TABOO-DENY-8080` na `EPG-APP` blokuje `TCP/8080` dla **wszystkich** konsumentów, włącznie z `EPG-BASTION` i `EPG-MONITORING`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz `moquery -c fvRsSecInherited` i `fvRsProtBy` przed zmianą. Jeśli `vzTaboo` zablokuje uprawnionego konsumenta na `EPG-APP`, usuń `fvRsProtBy` i zawęź zakres portów bezpośrednio w `vzFilter` (np. `8000-8079` oraz `8081-8999`).'
        }
      ],
      cliTitles: [
        'Inspekcja dziedziczenia kontraktów (fvRsSecInherited) i Taboo (vzTaboo / fvRsProtBy) w APIC (Simulated evidence)',
        'Weryfikacja pierwszeństwa Taboo deny przed regułami permit w TCAM na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `fvRsSecInherited` oraz `TABOO-DENY-8080` (`fvRsProtBy` na `EPG-APP`); `show zoning-rule scope 2818049` na `Node 111` pokazuje `Rule 4150` (`any -> 16387`, `tcp/8080`, `action: deny`) o wyższym priorytecie TCAM niż `Rule 4201` (`permit`).',
      comparisonTable: {
        title: 'Dziedziczenie kontraktów vs kontrakt Taboo vs wąski filtr białej listy',
        headers: ['Mechanizm', 'Główne zastosowanie', 'Kontrola źródła', 'Kluczowe ograniczenie'],
        rows: [
          ['Dziedziczenie (`fvRsSecInherited`)', 'Powielanie bazowych kontraktów z Master EPG', 'Dziedziczy wszystkie Cons/Prov/Taboo', 'Edycja Master EPG zmienia wszystkie dzieci'],
          ['Kontrakt Taboo (`vzTaboo`)', 'Jawny `deny` ponad regułami `permit`', 'Tylko docelowy EPG (`src` zawsze `any`)', 'Nie pozwala dopuścić jednego źródła i wyciąć innego'],
          ['Wąski `vzFilter` + `vzEntry`', 'Precyzyjna biała lista portów', 'Pełna kontrola `(Consumer, Provider, Port)`', 'Wymaga dyscypliny zamiast szerokich zakresów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EPG-BASTION (16392) traci dostęp do konsoli TCP/8080 na EPG-APP (16387) natychmiast po dodaniu TABOO-DENY-8080 przeciwko EPG-WEB',
          causes: [
            '`vzTaboo` (`fvRsProtBy` na `EPG-APP`) programuje regułę ze źródłem wieloznacznym (`src=any -> dst=16387 TCP/8080 deny`).',
            'Ponieważ `vzTaboo` ma wyższy priorytet TCAM niż `CON-BASTION-MGMT`, `EPG-BASTION` również zostaje zablokowany.'
          ],
          resolution: [
            'Potwierdź `Rule 4150` (`SrcEPG: any -> DstEPG: 16387 deny`) przez `show zoning-rule scope 2818049`.',
            'Usuń `TABOO-DENY-8080` z `EPG-APP` i zawęź filtr `CON-WEB-TO-APP` wyłącznie do `TCP/8443`, zachowując `TCP/8080` w `CON-BASTION-MGMT`.'
          ]
        },
        {
          symptom: 'Potomny EPG z fvRsSecInherited przestał dziedziczyć kontrakty po usunięciu lub przeniesieniu Master EPG do innego dzierżawcy',
          causes: [
            '`fvRsSecInherited` odwołuje się przez `tDn` wyłącznie w ramach tego samego `fvTenant`.',
            'Usunięcie lub zmiana nazwy Master EPG generuje fault `F0467` (`missing-target`) i usuwa odziedziczone reguły.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvRsSecInherited` pod kątem stanu `state` (`formed` vs `missing-target`).',
            'Przechowuj szablony Master EPG w zablokowanym profilu `AP-TEMPLATES` w tym samym dzierżawcy ze ścisłym RBAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `vzTaboo` NIE nadaje się do zablokowania `TCP/8080` z `EPG-WEB` przy jednoczesnym zachowaniu dostępu `TCP/8080` z `EPG-BASTION` do `EPG-APP`?',
          a: 'B1-B2: Ponieważ `vzTaboo` przypina się wyłącznie do docelowego EPG (`fvRsProtBy`) bez selektora źródła — blokuje ten port ze *wszystkich* źródeł (`any`). Szczegóły Senior: W TCAM `vzTaboo` tworzy `src=any -> dst=16387 TCP/8080 deny` nad standardowymi kontraktami `permit`, więc `EPG-BASTION` zostaje zablokowany przed oceną `CON-BASTION-MGMT`. Pytanie uzupełniające: Jakie jest właściwe rozwiązanie? Stosować wąskie filtry białej listy (`CON-WEB-TO-APP` na `8443`; `CON-BASTION-MGMT` na `8080`).',
          difficulty: 'Senior'
        },
        {
          q: 'Czy `vzTaboo` blokuje ruch między serwerami wewnątrz tego samego EPG (`sclass == dclass`)?',
          a: 'B1-B2: Nie — ruch wewnątrz nieizolowanego EPG omija weryfikację między-EPG, dopóki nie włączy się Intra-EPG Isolation. Szczegóły Senior: Taboo działa na przepływach między-EPG (nawet w `Unenforced` VRF i `Preferred Groups`), podczas gdy dwa serwery w `EPG-APP` (`16387 -> 16387`) komunikują się swobodnie bez izolacji lub `uSeg`/`ESG`. Pytanie uzupełniające: Czy Taboo wygrywa z `Preferred Group`? Tak, ma wyższy priorytet TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko operacyjne niesie użycie `fvRsSecInherited` (Master EPG) w produkcji?',
          a: 'B1-B2: Każda zmiana na Master EPG natychmiast propaguje się na wszystkie dziedziczące EPG, tworząc szeroki wspólny promień awarii. Szczegóły Senior: Gdy 30 EPG dziedziczy po `EPG-BASE-LINUX`, jego usunięcie lub odpięcie kontraktu monitoringu pozbawia reguł TCAM wszystkie 30 grup naraz. Zawsze izoluj Master EPG w `AP-TEMPLATES` pod ochroną RBAC. Pytanie uzupełniające: Czy można dziedziczyć z innego dzierżawcy? Nie, tylko wewnątrz tego samego `fvTenant`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak bezpiecznie zrefaktoryzować Master EPG (`fvRsSecInherited`) współdzielony przez 25 produkcyjnych EPG bez wywołania fluktuacji kontraktów w całej fabryce?',
          a: 'B1-B2: Najpierw sklonuj bieżące dowiązania Master EPG na nowy szablon lub przypnij bezpośrednie kontrakty do potomnych EPG, a dopiero potem odepnij `fvRsSecInherited`, aby wpisy `permit` zazębiały się bez zrywania ruchu. Szczegóły Senior: Usunięcie `fvRsSecInherited` przed przygotowaniem docelowych `fvRsCons`/`fvRsProv` natychmiast kasuje odziedziczone reguły TCAM dla wszystkich 25 `pcTag`. Wstępne wdrożenie docelowych kontraktów (`show zoning-rule` potwierdza nakładające się Rule ID) i stopniowe odpinanie `fvRsSecInherited` chroni ruch ciągły. Pytanie uzupełniające: Czy `fvRsSecInherited` oszczędza sprzętowy TCAM? Nie — każde potomne EPG programuje reguły pod własnym `pcTag`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Testowanie pierwszeństwa jawnej blokady Taboo i dziedziczenia z Master EPG',
        objectives: [
          'Podpiąć `TABOO-DENY-8080` do `EPG-APP` (`fvRsProtBy`) i potwierdzić pierwszeństwo w TCAM nad szerokim `permit`.',
          'Powiązać potomny EPG z Master EPG przez `fvRsSecInherited` i prześledzić dziedziczone `zoning-rule`.'
        ],
        steps: [
          'Skonfiguruj testowy `EPG-BASE-LINUX` z `CON-SHARED-DNS-AD-IF` oraz podepnij potomny EPG przez `fvRsSecInherited`.',
          'Dodaj szeroki testowy `permit` (`TCP/8000-8999`) do `EPG-APP`, a następnie przypnij `TABOO-DENY-8080` przez `fvRsProtBy`.',
          'Uruchom `show zoning-rule scope 2818049` na `Node 111` i zaobserwuj `any -> 16387` (`tcp/8080 deny`) ponad regułami `permit`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-con-microsegmentation-useg-and-esg
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-microsegmentation-useg-and-esg',
    {
      title: 'Мікросегментація всередині EPG (атрибути uSeg EPG: IP, MAC, VMware VM Name/Tag) та контракти/селектори ESG',
      designBrief:
        'Порівняйте атрибутивну мікросегментацію uSeg EPG у межах одного BD із сучасними Endpoint Security Groups (ESG) в APIC 6.0(x), включно з селекторами IP/MAC/VMware та апаратними застереженнями.',
      overview:
        'Звичайні EPG призначають `pcTag` лише за портом + інкапсуляцією VLAN (`vlan-101` -> `EPG-WEB`). Коли робочі навантаження в межах однієї підмережі Bridge Domain потребують дрібнішої сегментації без переадресації IP, Cisco ACI пропонує **Microsegmented (`uSeg`) EPG** (`isAttrBasedEPg: yes`) та **Endpoint Security Groups (`ESG`, `fvESg`)** в APIC `5.0+` / `6.0(x)`. `uSeg EPG` виділяє хости з базового EPG усередині **одного Bridge Domain** за IP, MAC або атрибутами VMware, тоді як **ESG повністю відокремлює безпеку (`pcTag`) від Bridge Domain** — обʼєднуючи хости з різних BD одного VRF за IP, MAC або тегами.',
      keyConcepts: [
        {
          term: 'Атрибути uSeg EPG (IP, MAC, VMware VM Name / Tag / OS)',
          detail: '`uSeg-PCI` (`pcTag 16393` у `BD-DB-103`) використовує `fvCrtrn` (`fvIpAttr`, `fvMacAttr`, `fvVmAttr`), щоб перекласифікувати хости з базового `EPG-DB` (`16388`) у `16393`. Мережеві атрибути (IP/MAC) працюють апаратно для фізичних серверів і VM, тоді як VM-атрибути (назва VM, тег vSphere, ОС) вимагають **VMM-інтеграції (`VCENTER-ALPHA-01`)**.'
        },
        {
          term: 'Передумова uSeg: базовий EPG та привʼязка до одного BD',
          detail: 'Кожен `uSeg EPG` залишається привʼязаним до одного Bridge Domain (`BD-DB-103`) і вимагає розгорнутого **Base EPG** на leaf/VMM-домені з інкапсуляцією VLAN, перш ніж `uSeg` перекласифікує пакет у `pcTag 16393`.'
        },
        {
          term: 'Endpoint Security Groups (`ESG`) — безпека незалежна від Bridge Domain',
          detail: '**`ESG` (`fvESg`)** (`ESG-RND` `pcTag 16394`) привʼязується напряму до **VRF (`VRF-PROD`)**, а не до одного BD. За допомогою **Tag Selectors** (`fvTagSelector`), **EPG Selectors** або **IP Selectors** ESG обʼєднує сервери з кількох Bridge Domain (`BD-APP-102` + `BD-ERP-104`) під єдиним `pcTag`.'
        },
        {
          term: 'Застереження щодо релізів та апаратури (`DOC_RELEASE_DEPENDENT`)',
          detail: 'В APIC `5.2(x)`/`6.0(x)` класифікація ESG має пріоритет над базовим EPG для відповідного хоста у VRF, а змішування контрактів EPG і ESG вимагає дотримання правил сумісності для платформ CloudScale FX3/GX. Атрибути VMware для `uSeg` працюють лише через VMM DVS.'
        }
      ],
      architectureDetails: [
        {
          title: 'uSeg EPG (перекласифікація в одному BD) проти ESG (класифікація між BD у межах VRF)',
          detail:
            'Моделі мікросегментації в EuroForge `TEN-PRODUCTION` (`VRF-PROD`):\n```\nMODEL A: uSeg EPG (Same BD-DB-103 10.103.1.0/24)\n  [Base EPG-DB: vlan-103 -> pcTag 16388] ---> Default DB hosts (10.103.1.10)\n     +-- fvIpAttr (10.103.1.50/32) ----------> [uSeg-PCI: pcTag 16393] (Isolated + CON-PCI-ONLY)\n     +-- fvVmAttr (vSphere Tag="PCI-DB") ----> [uSeg-PCI: pcTag 16393] (via VCENTER-ALPHA-01 DVS)\n\nMODEL B: ESG (Cross-BD inside VRF-PROD)\n  [BD-APP-102: 10.102.1.0/24]  +  [BD-ERP-104: 10.104.1.0/24]\n        |                                |\n        +---- IP/Tag Selector (env=rnd) -+---> [ESG-RND: pcTag 16394] ---> Contracts to/from ESG!\n```'
        },
        {
          title: 'Чому uSeg у VMM вимагає PVLAN на ESXi-хостах',
          detail: 'Якщо дві VM в `BD-DB-103` працюють на **одному** ESXi-хості `VCENTER-ALPHA-01`, vSwitch зазвичай комутує їх локально в обхід leaf! Тому VMM для `uSeg` автоматично переводить порт-групу DVS у режим **PVLAN Isolated**, спрямовуючи кадри вгору до `Node 111/112` для перевірки контрактів у TCAM.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: розгорніть Base `EPG-DB` на цільових вузлах до активації `uSeg-PCI` і перевірте пріоритет селекторів ESG (`IP` vs `EPG` vs `Tag`). Операційний ризик: занадто широкий `fvIpAttr` (`/24` замість `/32`) або селектор ESG, що захоплює робочі ERP-сервери без перенесених контрактів, миттєво змінює `pcTag` і блокує трафік.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте `moquery -c fvCrtrn` і `moquery -c fvESg` перед увімкненням правил. Якщо `uSeg` або `ESG` хибно перекласифікував хост, видаліть відповідний `fvIpAttr` / `fvTagSelector`, щоб хост миттєво повернувся до базового `pcTag` (`16388`).'
        }
      ],
      cliTitles: [
        'Перевірка критеріїв uSeg EPG (fvCrtrn) та селекторів ESG на APIC (Simulated evidence)',
        'Перевірка перекласифікованого pcTag хоста на ALPHA-LEAF-101 Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `uSeg-PCI` (`isAttrBasedEPg: yes`, `pcTag: 16393`) для `10.103.1.50/32` і `ESG-RND` (`pcTag: 16394`) у `VRF-PROD`; команда `show endpoint ip 10.103.1.50` на `Node 111` показує перехід у `sclass 16393`.',
      comparisonTable: {
        title: 'Порівняння Standard EPG, uSeg EPG та Endpoint Security Group (ESG)',
        headers: ['Критерій', 'Standard EPG (`fvAEPg`)', 'uSeg EPG (`isAttrBasedEPg=yes`)', 'Endpoint Security Group (`fvESg`)'],
        rows: [
          ['Опорний обʼєкт політики', '1 Bridge Domain (`fvRsBd`)', '1 Bridge Domain + Base EPG', '1 VRF (`fvRsScope`) — охоплює кілька BD'],
          ['Спосіб класифікації', 'Порт + інкапсуляція VLAN', 'IP, MAC або VMware Name/Tag/OS', 'IP-підмережа, MAC, EPG Selector або Policy Tag'],
          ['Трафік на одному ESXi-хості', 'Локальна комутація (без ізоляції)', 'Автоматичний PVLAN на DVS через VMM', 'Апаратна класифікація VRF/IP/Tag на leaf'],
          ['Найкращий сценарій EuroForge', 'Базові рівні (`WEB`/`APP`/`DB`)', 'Виділення PCI-хостів усередині існуючого BD', 'Крос-BD сегментація (`ESG-RND`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'uSeg-PCI (fvVmAttr із тегом vSphere "PCI-DB") не класифікує 10.103.1.50 на фізичному сервері зі статичним портом',
          causes: [
            'Селектори VM-атрибутів (`fvVmAttr`: VM Name, vSphere Tag, OS) оцінюються лише для точок, вивчених через VMM (`VCENTER-ALPHA-01`).',
            'Статичні порти `fvRsPathAtt` не передають метадані VMware до APIC.'
          ],
          resolution: [
            'Виконайте `show endpoint ip 10.103.1.50` і переконайтеся, що точка зберегла базовий `pcTag 16388`.',
            'Використайте мережевий `fvIpAttr` (`10.103.1.50/32`) або `fvMacAttr` для bare-metal серверів, або перенесіть навантаження в `VMM-DOM-VMWARE`.'
          ]
        },
        {
          symptom: 'Дві VM в одній підмережі на одному ESXi-хості все одно бачать одна одну після перенесення однієї з них у uSeg-PCI з Intra-EPG Isolation',
          causes: [
            'Синхронізація VMM/PVLAN між APIC і `VCENTER-ALPHA-01` не відбулася, і порт-група DVS лишилась у звичайному режимі.',
            'Або локальний vSwitch ESXi пропустив трафік напряму до завершення пушу PVLAN.'
          ],
          resolution: [
            'Перевірте на `VCENTER-ALPHA-01`, що порт-група DVS працює в режимі **PVLAN Isolated**, налаштованому APIC VMM.',
            'Перегляньте `moquery -c compVm` та `faultInst` під `uSeg-PCI` для усунення помилки VMM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `uSeg EPG` досі залежить від Base EPG в одному Bridge Domain і як Endpoint Security Groups (ESG) усувають це обмеження?',
          a: 'B1-B2: `uSeg EPG` не має власної інкапсуляції VLAN і спирається на Base EPG у межах одного BD, тоді як `ESG` привʼязується напряму до VRF і поєднує точки з багатьох BD. Деталі Senior: У `TEN-PRODUCTION` група `uSeg-PCI` поділяє `BD-DB-103` із `EPG-DB` (`vlan-103`) для перекласифікації `10.103.1.50` із `16388` у `16393`. Натомість `ESG-RND` (`fvESg`) живе у `VRF-PROD` і теговими або IP-селекторами обʼєднує хости `BD-APP-102` і `BD-ERP-104` під `pcTag 16394`. Уточнення: Що перемагає при збігу EPG та ESG? `pcTag` від ESG перекриває `pcTag` від EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ACI забезпечує `uSeg`-мікросегментацію між двома віртуальними машинами на одному й тому самому ESXi-хості?',
          a: 'B1-B2: APIC переводить порт-групу VMware DVS у `VCENTER-ALPHA-01` у режим Private VLAN (PVLAN), змушуючи всі кадри підійматися до leaf-комутатора ACI. Деталі Senior: Інакше DVS комутував би трафік в одному VLAN локально на ESXi без участі `Node 111`. За допомогою ізольованих пар PVLAN DVS відправляє кадри на `Node 111`, де CloudScale TCAM застосовує `sclass`/`dclass` правила. Уточнення: А якщо гіпервізор без VMM? Локальний обмін усередині одного порту `fvVmAttr` не перехоплює — потрібні `fvIpAttr` на окремих портах або хост-агенти.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Що станеться при налаштуванні `uSeg` з IP-атрибутом `fvIpAttr` на цілу підмережу `/24`, яку також використовує Base EPG?',
          a: 'B1-B2: Маска `/24` перетягне всі хости цієї підмережі з Base EPG до `uSeg EPG`, зламавши контракти, привʼязані до Base EPG. Деталі Senior: Листове обладнання обирає найспецифічніший збіг `uSeg`. Внесення `10.103.1.0/24` до `uSeg-PCI` захопить і `10.103.1.10` (`EPG-DB`), перевівши всі сервери БД у `pcTag 16393` і зупинивши `CON-APP-TO-DB` (`16387 -> 16388`). Завжди обмежуйте `fvIpAttr` адресами `/32` або чіткими вузькими діапазонами. Уточнення: Як перевірити реальний `pcTag` хоста? Командою `show endpoint ip <ip>` на leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час поетапної міграції з `uSeg EPG` на Endpoint Security Groups (`ESG`) у `VRF-PROD` якого правила пріоритету класифікації мають дотримуватися архітектори?',
          a: 'B1-B2: Щойно кінцева точка збігається із селектором `ESG` у `VRF-PROD`, `pcTag` від `ESG` перекриває її старий EPG або `uSeg` `pcTag`, тож усі контракти треба привʼязати до `ESG` до активації селектора. Деталі Senior: В APIC `5.2(x)`/`6.0(x)` (`DOC_RELEASE_DEPENDENT`) селектори `fvESg` перемарковують точки у `VRF-PROD` на `ESG-RND` `pcTag 16394`. Якщо `CON-APP-TO-DB` досі дивиться лише на `16387`, трафік `10.102.1.20` миттєво впаде. Попередньо налаштуйте контракти на `ESG-RND` і перевірте `sclass` через `show endpoint ip`. Уточнення: Чи може `ESG` охоплювати Bridge Domain із двох різних VRF? Ні, `ESG` обмежений одним `fvCtx`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Мікросегментація PCI-хостів у BD-DB-103 через uSeg EPG та крос-BD ESG',
        objectives: [
          'Перекласифікувати `10.103.1.50/32` з `EPG-DB` (`16388`) у `uSeg-PCI` (`16393`) без зміни VLAN або IP.',
          'Змоделювати `ESG-RND` (`16394`) поверх `BD-APP-102` і `BD-ERP-104` через `fvTagSelector`.'
        ],
        steps: [
          'Перевірте розгортання Base `EPG-DB` (`vlan-103`) на `Node 111/112` і створіть `uSeg-PCI` (`fvIpAttr: 10.103.1.50/32`).',
          'Виконайте `show endpoint ip 10.103.1.50` на `Node 111` і підтвердьте зміну `sclass` з `16388` на `16393`.',
          'Створіть `ESG-RND` у `VRF-PROD` (`fvTagSelector` `env=rnd`), привʼяжіть тестовий контракт і перевірте `show zoning-rule scope 2818049`.'
        ]
      }
    },
    {
      title: 'Mikrosegmentacja wewnątrz EPG (atrybuty uSeg EPG: IP, MAC, VMware VM Name/Tag) oraz kontrakty/selektory ESG',
      designBrief:
        'Porównaj atrybutową mikrosegmentację uSeg EPG w obrębie jednego BD z nowoczesnymi Endpoint Security Groups (ESG) w APIC 6.0(x), obejmując selektory IP/MAC/VMware oraz ograniczenia sprzętowe.',
      overview:
        'Zwykłe EPG przypisują `pcTag` wyłącznie na podstawie portu i enkapsulacji VLAN (`vlan-101` -> `EPG-WEB`). Gdy obciążenia współdzielące tę samą podsieć Bridge Domain wymagają drobniejszego podziału bez re-adresacji IP, Cisco ACI udostępnia **Microsegmented (`uSeg`) EPG** (`isAttrBasedEPg: yes`) oraz **Endpoint Security Groups (`ESG`, `fvESg`)** w APIC `5.0+` / `6.0(x)`. `uSeg EPG` wydziela hosty z bazowego EPG w ramach **jednego Bridge Domain** po IP, MAC lub atrybutach VMware, podczas gdy **ESG całkowicie oddziela bezpieczeństwo (`pcTag`) od Bridge Domain** — grupując hosty z różnych BD jednego VRF za pomocą selektorów IP, MAC lub tagów.',
      keyConcepts: [
        {
          term: 'Dopasowanie atrybutów uSeg EPG (IP, MAC, VMware VM Name / Tag / OS)',
          detail: '`uSeg-PCI` (`pcTag 16393` w `BD-DB-103`) wykorzystuje reguły `fvCrtrn` (`fvIpAttr`, `fvMacAttr`, `fvVmAttr`) do reklasyfikacji hostów z bazowego `EPG-DB` (`16388`) do `16393`. Atrybuty sieciowe (IP/MAC) działają sprzętowo dla bare-metal i VM, natomiast atrybuty VM (nazwa VM, tag vSphere, OS) wymagają **integracji VMM (`VCENTER-ALPHA-01`)**.'
        },
        {
          term: 'Wymóg wstępny uSeg: Base EPG oraz ograniczenie do jednego BD',
          detail: 'Każdy `uSeg EPG` pozostaje przypisany do pojedynczego Bridge Domain (`BD-DB-103`) i wymaga wdrożenia **Base EPG** z enkapsulacją VLAN na leafie/domenie VMM, aby pakiety mogły wejść do fabryki przed reklasyfikacją na `pcTag 16393`.'
        },
        {
          term: 'Endpoint Security Groups (`ESG`) — bezpieczeństwo niezależne od Bridge Domain',
          detail: '**`ESG` (`fvESg`)** (`ESG-RND` `pcTag 16394`) przypina się bezpośrednio do **VRF (`VRF-PROD`)**, a nie do jednego BD. Za pomocą **Tag Selectors** (`fvTagSelector`), **EPG Selectors** lub **IP Selectors** ESG łączy punkty końcowe z wielu Bridge Domain (`BD-APP-102` + `BD-ERP-104`) pod jednym `pcTag`.'
        },
        {
          term: 'Zastrzeżenia wydaniowe i sprzętowe (`DOC_RELEASE_DEPENDENT`)',
          detail: 'W APIC `5.2(x)`/`6.0(x)` klasyfikacja ESG ma pierwszeństwo nad bazowym EPG dla danego punktu w VRF, a mieszanie kontraktów EPG i ESG wymaga zachowania zasad zgodności na platformach CloudScale FX3/GX. Atrybuty VMware w `uSeg` działają wyłącznie przez VMM DVS.'
        }
      ],
      architectureDetails: [
        {
          title: 'uSeg EPG (reklasyfikacja w jednym BD) vs ESG (klasyfikacja między BD w VRF)',
          detail:
            'Modele mikrosegmentacji w EuroForge `TEN-PRODUCTION` (`VRF-PROD`):\n```\nMODEL A: uSeg EPG (Same BD-DB-103 10.103.1.0/24)\n  [Base EPG-DB: vlan-103 -> pcTag 16388] ---> Default DB hosts (10.103.1.10)\n     +-- fvIpAttr (10.103.1.50/32) ----------> [uSeg-PCI: pcTag 16393] (Isolated + CON-PCI-ONLY)\n     +-- fvVmAttr (vSphere Tag="PCI-DB") ----> [uSeg-PCI: pcTag 16393] (via VCENTER-ALPHA-01 DVS)\n\nMODEL B: ESG (Cross-BD inside VRF-PROD)\n  [BD-APP-102: 10.102.1.0/24]  +  [BD-ERP-104: 10.104.1.0/24]\n        |                                |\n        +---- IP/Tag Selector (env=rnd) -+---> [ESG-RND: pcTag 16394] ---> Contracts to/from ESG!\n```'
        },
        {
          title: 'Dlaczego uSeg w VMM wymaga PVLAN na hostach ESXi',
          detail: 'Gdy dwie VM w `BD-DB-103` działają na **tym samym** hoście ESXi pod `VCENTER-ALPHA-01`, vSwitch domyślnie przełącza je lokalnie z pominięciem leafa! Dlatego VMM `uSeg` automatycznie przestawia grupę portów DVS w tryb **PVLAN Isolated**, kierując ruch w górę do `Node 111/112` w celu egzekwowania TCAM.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: wdróż Base `EPG-DB` na docelowych leafach przed aktywacją `uSeg-PCI` i zweryfikuj kolejność selektorów ESG (`IP` vs `EPG` vs `Tag`). Ryzyko operacyjne: zbyt szeroki `fvIpAttr` (`/24` zamiast `/32`) lub selektor ESG przechwytujący aktywne hosty ERP bez migracji kontraktów natychmiast zmienia `pcTag` i odcina ruch.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed włączeniem dopasowania atrybutów zapisz `moquery -c fvCrtrn` i `moquery -c fvESg`. Jeśli selektor `uSeg` lub `ESG` błędnie zaklasyfikował hosta, usuń wadliwy `fvIpAttr` / `fvTagSelector`, aby host natychmiast powrócił do bazowego `pcTag` (`16388`).'
        }
      ],
      cliTitles: [
        'Inspekcja kryteriów uSeg EPG (fvCrtrn) oraz selektorów ESG w APIC (Simulated evidence)',
        'Weryfikacja reklasyfikowanego pcTag punktu końcowego na ALPHA-LEAF-101 Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `uSeg-PCI` (`isAttrBasedEPg: yes`, `pcTag: 16393`) dla `10.103.1.50/32` oraz `ESG-RND` (`pcTag: 16394`) w `VRF-PROD`; polecenie `show endpoint ip 10.103.1.50` na `Node 111` potwierdza zmianę klasyfikacji na `sclass 16393`.',
      comparisonTable: {
        title: 'Standard EPG vs uSeg EPG vs Endpoint Security Group (ESG)',
        headers: ['Wymiar', 'Standard EPG (`fvAEPg`)', 'uSeg EPG (`isAttrBasedEPg=yes`)', 'Endpoint Security Group (`fvESg`)'],
        rows: [
          ['Punkt zakotwiczenia polityki', '1 Bridge Domain (`fvRsBd`)', '1 Bridge Domain + Base EPG', '1 VRF (`fvRsScope`) — obejmuje wiele BD'],
          ['Mechanizm klasyfikacji', 'Port + enkapsulacja VLAN', 'IP, MAC lub VMware Name/Tag/OS', 'Podsieć IP, MAC, EPG Selector lub Policy Tag'],
          ['Ruch na tym samym ESXi', 'Lokalne przełączanie (bez izolacji)', 'Automatyczny PVLAN na DVS przez VMM', 'Sprzętowa klasyfikacja VRF/IP/Tag na leafie'],
          ['Najlepsze użycie w EuroForge', 'Warstwy bazowe (`WEB`/`APP`/`DB`)', 'Izolacja hostów PCI w istniejącym BD', 'Segmentacja między-BD (`ESG-RND`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'uSeg-PCI (fvVmAttr dopasowujący tag vSphere "PCI-DB") nie klasyfikuje 10.103.1.50 na serwerach bare-metal lub portach statycznych',
          causes: [
            'Selektory atrybutów VM (`fvVmAttr`: VM Name, vSphere Tag, OS) oceniają wyłącznie punkty końcowe poznane przez VMM (`VCENTER-ALPHA-01`).',
            'Porty statyczne `fvRsPathAtt` nie raportują metadanych VMware do APIC.'
          ],
          resolution: [
            'Wykonaj `show endpoint ip 10.103.1.50` i sprawdź, czy host zachował bazowy `pcTag 16388`.',
            'Dla portów bare-metal zastosuj sieciowy `fvIpAttr` (`10.103.1.50/32`) lub `fvMacAttr`, albo przenieś VM do `VMM-DOM-VMWARE`.'
          ]
        },
        {
          symptom: 'Dwie VM w tej samej podsieci na tym samym hoście ESXi nadal się komunikują mimo przypisania jednej do uSeg-PCI z Intra-EPG Isolation',
          causes: [
            'Synchronizacja VMM/PVLAN między APIC i `VCENTER-ALPHA-01` zawiodła, pozostawiając grupę portów DVS w zwykłym trybie przełączania.',
            'Lub lokalny vSwitch ESXi przepuścił ruch zanim wdrożono konfigurację PVLAN.'
          ],
          resolution: [
            'Zweryfikuj na `VCENTER-ALPHA-01`, że grupa portów DVS ma tryb **PVLAN Isolated** skonfigurowany przez APIC VMM.',
            'Sprawdź `moquery -c compVm` i `faultInst` pod `uSeg-PCI`, aby usunąć błąd synchronizacji VMM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `uSeg EPG` nadal zależy od Base EPG w tym samym Bridge Domain i jak Endpoint Security Groups (ESG) znoszą to ograniczenie?',
          a: 'B1-B2: `uSeg EPG` nie posiada własnego VLAN-u i opiera się na Base EPG w obrębie jednego BD, natomiast `ESG` przypina się bezpośrednio do VRF i grupuje punkty z wielu BD. Szczegóły Senior: W `TEN-PRODUCTION` grupa `uSeg-PCI` dzieli `BD-DB-103` z `EPG-DB` (`vlan-103`), reklasyfikując `10.103.1.50` z `16388` na `16393`. Z kolei `ESG-RND` (`fvESg`) wiąże się z `VRF-PROD` i poprzez selektory IP lub tagów skupia hosty z `BD-APP-102` oraz `BD-ERP-104` pod `pcTag 16394`. Pytanie uzupełniające: Co wygrywa przy dopasowaniu zarówno EPG, jak i ESG? `pcTag` z ESG nadpisuje `pcTag` z EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ACI wymusza mikrosegmentację `uSeg` pomiędzy dwiema maszynami wirtualnymi rezydującymi na tym samym hoście ESXi?',
          a: 'B1-B2: APIC przestawia grupę portów VMware DVS w `VCENTER-ALPHA-01` w tryb Private VLAN (PVLAN), wymuszając kierowanie wszystkich ramek w górę do przełącznika leaf ACI. Szczegóły Senior: Standardowo DVS przełącza ruch w jednym VLAN lokalnie na hoście ESXi bez udziału `Node 111`. Dzięki izolowanym parom PVLAN DVS wysyła każdą ramkę na `Node 111`, gdzie TCAM CloudScale egzekwuje kontrakty `sclass`/`dclass`. Pytanie uzupełniające: Co przy hiperwizorze bez integracji VMM? Lokalny ruch w tym samym porcie nie podlega `fvVmAttr` — stosuj `fvIpAttr` na osobnych portach lub agentów hostowych.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Co się stanie, jeśli w regule `uSeg` z atrybutem IP (`fvIpAttr`) dopasujesz całą podsieć `/24` współdzieloną z Base EPG?',
          a: 'B1-B2: Dopasowanie całego `/24` wyciągnie wszystkie hosty podsieci z Base EPG do `uSeg EPG`, potencjalnie zrywając kontrakty Base EPG. Szczegóły Senior: Sprzęt leafa wybiera najbardziej szczegółowe dopasowanie `uSeg`. Podanie `10.103.1.0/24` w `uSeg-PCI` przechwytuje także `10.103.1.10` (`EPG-DB`), zmieniając `pcTag` wszystkich serwerów baz danych na `16393` i blokując `CON-APP-TO-DB` (`16387 -> 16388`). Zawsze precyzyjnie ograniczaj `fvIpAttr` do `/32`. Pytanie uzupełniające: Jak sprawdzić rzeczywisty `pcTag` hosta? Poleceniem `show endpoint ip <ip>` na leafie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas etapowej migracji z `uSeg EPG` do Endpoint Security Groups (`ESG`) w `VRF-PROD` jakiej zasady pierwszeństwa klasyfikacji muszą pilnować architekci?',
          a: 'B1-B2: Gdy punkt końcowy dopasuje się do selektora `ESG` w `VRF-PROD`, `pcTag` z `ESG` nadpisuje jego dotychczasowy EPG lub `uSeg` `pcTag` — dlatego wszystkie kontrakty należy podpiąć do `ESG` przed włączeniem selektora. Szczegóły Senior: W APIC `5.2(x)`/`6.0(x)` (`DOC_RELEASE_DEPENDENT`) selektory `fvESg` oznaczają pasujące hosty w `VRF-PROD` jako `ESG-RND` `pcTag 16394`. Jeśli `CON-APP-TO-DB` nadal wskazuje tylko `16387`, ruch `10.102.1.20` natychmiast padnie. Wdróż kontrakty na `ESG-RND` z wyprzedzeniem i potwierdź `sclass` przez `show endpoint ip`. Pytanie uzupełniające: Czy `ESG` może spinać Bridge Domain z dwóch różnych VRF? Nie, `ESG` należy do pojedynczego `fvCtx`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mikrosegmentacja hostów PCI w BD-DB-103 przez uSeg EPG i między-BD ESG',
        objectives: [
          'Reklasyfikować `10.103.1.50/32` z `EPG-DB` (`16388`) do `uSeg-PCI` (`16393`) bez zmiany VLAN czy IP.',
          'Zamodelować `ESG-RND` (`16394`) nad `BD-APP-102` i `BD-ERP-104` za pomocą `fvTagSelector`.'
        ],
        steps: [
          'Sprawdź wdrożenie Base `EPG-DB` (`vlan-103`) na `Node 111/112` i utwórz `uSeg-PCI` (`fvIpAttr: 10.103.1.50/32`).',
          'Wykonaj `show endpoint ip 10.103.1.50` na `Node 111`, potwierdzając przejście `sclass` z `16388` na `16393`.',
          'Utwórz `ESG-RND` w `VRF-PROD` (`fvTagSelector` `env=rnd`), podepnij testowy kontrakt i sprawdź `show zoning-rule scope 2818049`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-con-hardware-zoning-tcam-programming
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-hardware-zoning-tcam-programming',
    {
      title: 'Апаратне програмування TCAM на leaf (show zoning-rule, ruleId, action permit, стиснення політик і вичерпання TCAM)',
      designBrief:
        'Дослідіть нутрощі Policy CAM на ASIC CloudScale (show zoning-rule, actrlRule, Policy Compression / Indirection) та діагностуйте вичерпання ємності TCAM до відмови програмування правил.',
      overview:
        'Кожен контракт APIC зрештою споживає скінченну памʼять **Policy CAM (TCAM)** всередині leaf-комутаторів, як-от `ALPHA-LEAF-101` (`N9K-C93180YC-FX3`). Кожна комбінація `(SrcEPG, DstEPG, FilterEntry, Scope)` множиться мультиплікативно: контракт із 10 записами (`applyBoth=yes, revFltPorts=yes`) між 5 Consumer та 4 Provider EPG створює `5 * 4 * 10 * 2 = 400` записів `zoning-rule`! Розуміння **`show zoning-rule`**, **Policy Compression (`Label` / Indirection)** і тривог **`F1507` / `eqptcapacityPolUsage5min`** запобігає переповненню TCAM.',
      keyConcepts: [
        {
          term: 'Формула мультиплікативного розширення TCAM (`C × P × E × Dir`)',
          detail: 'Апаратні правила масштабуються як `Consumers × Providers × Filter Entries × Directions` (2 при двонаправленості з `revFltPorts=yes`). Додавання 20×20 EPG на 15-записному контракті без `vzAny` чи стиснення миттєво зʼїдає `12,000` записів TCAM на кожному leaf!'
        },
        {
          term: 'Policy Compression / Indirection (групування міток CloudScale)',
          detail: 'В APIC `4.2+` / `6.0(x)` на CloudScale EX/FX/FX2/FX3/GX увімкнення **Policy Compression** (`indirection` на `vzSubj`) групує Consumer та Provider EPG під спільні **Policy Label ID** в ASIC — перетворюючи `O(C × P × E)` на `O((C + P) + E)`.'
        },
        {
          term: 'Точне читання колонок `show zoning-rule`',
          detail: 'Ключові поля `show zoning-rule scope <vnid>`: `Rule ID` (`ruleId` у `actrlRule`), `SrcEPG` (`sclass`), `DstEPG` (`dclass`), `FilterID`, `Dir` (`bi`/`uni`), `operSt` (`enabled` проти `hw_err`), `Scope`, `Action` (`permit`/`deny`/`redir`).'
        },
        {
          term: 'Симптоми вичерпання TCAM та помилки масштабу (`F1507`)',
          detail: 'При наближенні Policy CAM до 100% APIC генерує `F1507` / `eqptcapacityPolUsage`, а нові `actrlRule` не програмуються в ASIC (`operSt: hw_err`) — викликаючи тихі втрати нових EPG при «зеленому» APIC MIT.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вибухове зростання правил TCAM проти Policy Compression і vzAny',
          detail:
            'Масштабування Policy CAM у EuroForge `VRF-PROD` (`Node 111` `N9K-C93180YC-FX3`):\n```\nWITHOUT OPTIMIZATION (10 Consumers x 5 Providers x 10 Filters x 2 Directions):\n  -> 1,000 TCAM zoning-rules programmed per leaf!\n\nWITH vzAny CONSUMER (Shared DNS/AD/Monitoring):\n  -> (any -> Provider) collapses 10 Consumers to 1 wildcard: 1 x 5 x 10 x 2 = 100 rules!\n\nWITH POLICY COMPRESSION (Label/Indirection on Contract Subject):\n  -> Consumers mapped to Group Label C_GRP; Providers mapped to P_GRP\n  -> 10 Consumers + 5 Providers share 10 x 2 Filter rules in ASIC!\n```'
        },
        {
          title: 'Як `On-Demand` та `Immediate` впливають на заповнення leaf TCAM',
          detail: '`resImedcy="immediate"` штовхає контракти на leaf одразу при статичній привʼязці порту, тоді як `on-demand` чекає активної кінцевої точки. Режим `Pre-Provision` займає TCAM на **усіх** leaf у Switch Profile навіть без кабелів — уникайте його у великих фабриках.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевіряйте `eqptcapacityPolUsage5min` (`Node 111..116`) перед запуском великих контрактів `N × M`. Операційний ризик: фрагментовані діапазони портів (не кратні степені двійки) або масовий `Pre-Provision` вичерпують Policy CAM, спричиняючи тихі втрати для нових EPG.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте `eqptcapacityPolUsage` перед масовими контрактами. При перевищенні 85–90% TCAM або появі `hw_err` негайно зніміть зайві `vzRsSubjFiltAtt`, консолідуйте діапазони портів або увімкніть `vzAny` / Policy Compression.'
        }
      ],
      cliTitles: [
        'Аудит заповнення Policy CAM та кількості правил TCAM на Node 111 і APIC (Simulated evidence)',
        'Перевірка загальнофабричних метрик Policy CAM через APIC moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show zoning-rule` на `Node 111` підтверджує всі `actrlRule` у стані `operSt: enabled` значно нижче межі CloudScale Policy CAM, а `moquery -c eqptcapacityPolUsage5min` на `APIC-ALPHA-01` показує вільний запас TCAM без жодних помилок `F1507`.',
      comparisonTable: {
        title: 'Методи оптимізації TCAM в апаратурі ACI Leaf',
        headers: ['Техніка', 'Вплив на формулу', 'Ідеальне застосування', 'Ключове застереження'],
        rows: [
          ['`vzAny` Consumer', 'Згортає `C` споживачів до `1` (`any`)', 'Спільні DNS/AD/NTP/Backup у VRF', 'Включає L3Out `EXTEPG` у цьому ж VRF'],
          ['Policy Compression (Indirection)', 'Стискає `C × P` у групові мітки', 'Контракти many-to-many на CloudScale', 'Перевірте сумісність релізу/покоління ASIC (`EX`/`FX+`)'],
          ['Консолідація діапазонів (`8000–8010`)', 'Зменшує `E` до 1–2 масок TCAM', 'Послідовні діапазони портів', 'Уникайте надто широких діапазонів'],
          ['`On-Demand` Immediacy', 'Програмує TCAM лише за активних хостів', 'Розріджені VM у багатьох стійках', 'Мінімальна затримка на першому пакеті']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий контракт у APIC GUI виглядає справним, але Node 112 відкидає трафік і show zoning-rule показує operSt disabled або брак ruleId',
          causes: [
            'Памʼять Policy CAM (TCAM) на leaf заповнена на 100% (`F1507` / `polCum >= polCapCum`), і `policyelem` не може записати `actrlRule` в ASIC.',
            'Контракт `N × M` із багатьма окремими портами чи `Pre-Provision` вичерпав TCAM на `Node 112`.'
          ],
          resolution: [
            'Перевірте `moquery -c eqptcapacityPolUsage5min` і `show zoning-rule | wc -l` на `Node 112`.',
            'Консолідуйте порти, переведіть спільні сервіси на `vzAny` Consumer, увімкніть Policy Compression і замініть непотрібний `Pre-Provision` на `On-Demand`.'
          ]
        },
        {
          symptom: 'Один діапазон L4-портів (1024–65535) несподівано займає набагато більше одного запису TCAM на leaf CloudScale',
          causes: [
            'Апаратний TCAM кодує довільні діапазони портів бінарними масками степенів двійки.',
            'Невирівняні діапазони (як `1024–49999` чи `8001–8999`) розпадаються на десяток масок TCAM.'
          ],
          resolution: [
            'Перевірте `show zoning-filter` на leaf для виявлення розширення бітових масок.',
            'Уникайте гігантських довільних діапазонів і групуйте лише потрібні порти.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому додавання одного 10-записного контракту між 10 Consumer і 10 Provider EPG може швидко вичерпати Policy CAM на leaf?',
          a: 'B1-B2: Без оптимізації ACI розгортає кожну комбінацію Consumer-Provider-Filter окремо, множачи `10 × 10 × 10 × 2 = 2,000` записів TCAM з одного контракту. Деталі Senior: В ASIC CloudScale нестиснені правила масштабуються як `C × P × E × 2`. Повторення цього на десятках сервісів швидко досягає межі Policy CAM (`F1507`), зриваючи програмування нових контрактів. Уточнення: Які дві функції ACI ламають це множення? `vzAny` Consumer та CloudScale Policy Compression (Indirection).',
          difficulty: 'Senior'
        },
        {
          q: 'Чим `show zoning-rule` на leaf відрізняється від запиту `vzBrCP` на APIC?',
          a: 'B1-B2: `vzBrCP` показує задекларований намір на APIC, тоді як `show zoning-rule` показує фактично скомпільовані апаратні правила в TCAM комутатора. Деталі Senior: Контракт може бути ідеальним у `vzBrCP`, але не потрапити в `show zoning-rule` на `Node 111` (або мати статус `disabled`) через `On-Demand` без точок, вузький `scope` або вичерпання TCAM. Уточнення: Яка команда показує точні порти `FilterID`? `show zoning-filter filter <id>`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що таке Policy Compression (Indirection) в ACI і чому перед його впровадженням слід перевіряти покоління обладнання leaf?',
          a: 'B1-B2: Policy Compression обʼєднує багато EPG під спільні апаратні мітки для економії фільтрів у TCAM, проте старіші leaf першого покоління мають інші обмеження, ніж CloudScale EX/FX3/GX. Деталі Senior: За стиснення `C` споживачів і `P` постачальників ділять `E × 2` записів фільтрів замість `C × P × E × 2`. Потрібна однорідна підтримка CloudScale (`N9K-C93180YC-FX3` у `DC-ALPHA`) та сумісність релізу APIC (`DOC_RELEASE_DEPENDENT`). Уточнення: Як перевірити запас Policy CAM? Через `eqptcapacityPolUsage5min`.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Чому один довільний діапазон L4-портів (не кратний степені двійки) у `vzEntry` може зайняти десятки записів Policy CAM на leaf `N9K-C93180YC-FX3`?',
          a: 'B1-B2: Апаратний TCAM порівнює лише бінарні шаблони значення та маски, тому довільний діапазон на кшталт `1024–49999` розбивається на безліч підмасок, помножених на кожну пару Consumer-Provider. Деталі Senior: На відміну від програмних ACL із діапазонним порівнянням, ASIC CloudScale розкладає `1024–49999` у тернарні бітові маски — кожна породжує окремий запис у `zoning-filter`/`actrlRule` для прямого (`dPort`) та зворотного (`sPort`) напрямків. Використання точних сервісних портів береже ємність Policy CAM. Уточнення: Як перевірити фактичне розкладання на `Node 111`? Через `show zoning-filter` і `show zoning-rule | wc -l`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вимірювання споживання Policy CAM і перевірка програмування actrlRule',
        objectives: [
          'Оцінити заповнення Policy CAM на `Node 111..116` через `eqptcapacityPolUsage5min`.',
          'Порівняти мультиплікативне розширення правил і скорочення через `vzAny` у `show zoning-rule`.'
        ],
        steps: [
          'Виконайте `moquery -c eqptcapacityPolUsage5min` на `APIC-ALPHA-01`, зафіксувавши `polCum` і `polCapCum` по вузлах.',
          'Запустіть `show zoning-rule scope 2818049` на `Node 111` і зіставте `Rule ID` з `actrlRule` (`operSt: enabled`).',
          'Порівняйте кількість записів TCAM до й після заміни 5 індивідуальних DNS-привʼязок на один `vzAny` Consumer.'
        ]
      }
    },
    {
      title: 'Programowanie sprzętowego TCAM na leafach (show zoning-rule, ruleId, action permit, kompresja polityk i wyczerpanie TCAM)',
      designBrief:
        'Zbadaj działanie pamięci Policy CAM w układach CloudScale (show zoning-rule, actrlRule, Policy Compression / Indirection) oraz zdiagnozuj wyczerpanie pojemności TCAM przed awarią programowania reguł.',
      overview:
        'Każdy kontrakt APIC rywalizuje o ograniczoną pamięć **Policy CAM (TCAM)** w przełącznikach leaf, takich jak `ALPHA-LEAF-101` (`N9K-C93180YC-FX3`). Każda kombinacja `(SrcEPG, DstEPG, FilterEntry, Scope)` rośnie iloczynowo: kontrakt z 10 wpisami (`applyBoth=yes, revFltPorts=yes`) między 5 Consumerami i 4 Providerami generuje `5 * 4 * 10 * 2 = 400` wpisów `zoning-rule`! Zrozumienie **`show zoning-rule`**, **Policy Compression (`Label` / Indirection)** oraz alarmów **`F1507` / `eqptcapacityPolUsage5min`** chroni przed wyczerpaniem TCAM.',
      keyConcepts: [
        {
          term: 'Wzór iloczynowej ekspansji TCAM (`C × P × E × Dir`)',
          detail: 'Sprzętowe reguły skalują się jako `Consumers × Providers × Filter Entries × Directions` (2 przy dwukierunkowości z `revFltPorts=yes`). Podpięcie 20×20 EPG na 15-wpisowym kontrakcie bez `vzAny` lub kompresji błyskawicznie zużywa `12,000` wpisów TCAM na każdym leafie!'
        },
        {
          term: 'Policy Compression / Indirection (grupowanie etykiet CloudScale)',
          detail: 'W APIC `4.2+` / `6.0(x)` na leafach CloudScale EX/FX/FX2/FX3/GX włączenie **Policy Compression** (`indirection` na `vzSubj`) grupuje EPG Consumerów i Providerów we wspólne **Policy Label ID** w ASIC — zmieniając `O(C × P × E)` w `O((C + P) + E)`.'
        },
        {
          term: 'Dokładna interpretacja kolumn `show zoning-rule`',
          detail: 'Kluczowe kolumny `show zoning-rule scope <vnid>`: `Rule ID` (`ruleId` w `actrlRule`), `SrcEPG` (`sclass`), `DstEPG` (`dclass`), `FilterID`, `Dir` (`bi`/`uni`), `operSt` (`enabled` vs `hw_err`), `Scope`, `Action` (`permit`/`deny`/`redir`).'
        },
        {
          term: 'Objawy wyczerpania TCAM i błędy skalowania (`F1507`)',
          detail: 'Gdy Policy CAM zbliża się do 100%, APIC zgłasza błędy pojemności (`F1507` / `eqptcapacityPolUsage`), a nowe reguły `actrlRule` nie ładują się do ASIC (`operSt: hw_err`) — powodując ciche dropy nowych EPG mimo „zielonego” stanu w APIC MIT.'
        }
      ],
      architectureDetails: [
        {
          title: 'Eksplozja reguł TCAM vs Policy Compression i redukcja przez vzAny',
          detail:
            'Skalowanie Policy CAM w EuroForge `VRF-PROD` (`Node 111` `N9K-C93180YC-FX3`):\n```\nWITHOUT OPTIMIZATION (10 Consumers x 5 Providers x 10 Filters x 2 Directions):\n  -> 1,000 TCAM zoning-rules programmed per leaf!\n\nWITH vzAny CONSUMER (Shared DNS/AD/Monitoring):\n  -> (any -> Provider) collapses 10 Consumers to 1 wildcard: 1 x 5 x 10 x 2 = 100 rules!\n\nWITH POLICY COMPRESSION (Label/Indirection on Contract Subject):\n  -> Consumers mapped to Group Label C_GRP; Providers mapped to P_GRP\n  -> 10 Consumers + 5 Providers share 10 x 2 Filter rules in ASIC!\n```'
        },
        {
          title: 'Wpływ `On-Demand` vs `Immediate` na zajętość TCAM leafa',
          detail: '`resImedcy="immediate"` wgrywa kontrakty na leaf od razu po statycznym przypięciu portu, natomiast `on-demand` czeka na pojawienie się aktywnego punktu końcowego. Tryb `Pre-Provision` zajmuje TCAM na **wszystkich** leafach ze Switch Profile nawet bez kabli — należy go unikać w dużych fabrykach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: sprawdzaj `eqptcapacityPolUsage5min` (`Node 111..116`) przed wdrożeniem dużych kontraktów `N × M`. Ryzyko operacyjne: pofragmentowane zakresy portów (niebędące potęgą dwójki) lub szerokie użycie `Pre-Provision` mogą wyczerpać Policy CAM, blokując po cichu nowe EPG.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz bazowe `eqptcapacityPolUsage` przed masowym dodawaniem kontraktów. Po przekroczeniu 85–90% TCAM lub wystąpieniu `hw_err` usuń zbędne `vzRsSubjFiltAtt`, skonsoliduj zakresy portów lub włącz `vzAny` / Policy Compression.'
        }
      ],
      cliTitles: [
        'Audyt zajętości Policy CAM oraz liczby reguł TCAM na Node 111 i APIC (Simulated evidence)',
        'Sprawdzenie metryk Policy CAM w całej fabryce przez APIC moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show zoning-rule` na `Node 111` potwierdza wszystkie `actrlRule` w stanie `operSt: enabled` znacznie poniżej limitu CloudScale Policy CAM, a `moquery -c eqptcapacityPolUsage5min` na `APIC-ALPHA-01` wykazuje zdrowy zapas TCAM bez żadnych błędów `F1507`.',
      comparisonTable: {
        title: 'Techniki optymalizacji TCAM w sprzęcie ACI Leaf',
        headers: ['Technika', 'Wpływ na wzór', 'Idealne zastosowanie', 'Kluczowe zastrzeżenie'],
        rows: [
          ['`vzAny` Consumer', 'Redukuje `C` konsumentów do `1` (`any`)', 'Wspólne DNS/AD/NTP/Backup w VRF', 'Obejmuje także L3Out `EXTEPG` w tym samym VRF'],
          ['Policy Compression (Indirection)', 'Kompresuje `C × P` w etykiety grupowe', 'Kontrakty many-to-many na CloudScale', 'Sprawdź zgodność wersji APIC/ASIC (`EX`/`FX+`)'],
          ['Konsolidacja zakresów (`8000–8010`)', 'Redukuje `E` do 1–2 masek TCAM', 'Kolejne bloki portów aplikacji', 'Unikaj nadmiernie szerokich zakresów'],
          ['`On-Demand` Immediacy', 'Programuje TCAM tylko dla aktywnych hostów', 'Rozproszone VM w wielu szafach', 'Minimalne opóźnienie pierwszego pakietu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy kontrakt w APIC GUI wygląda poprawnie, ale Node 112 odrzuca ruch, a show zoning-rule wykazuje operSt disabled lub brak ruleId',
          causes: [
            'Pamięć Policy CAM (TCAM) na leafie jest w 100% zajęta (`F1507` / `polCum >= polCapCum`), co uniemożliwia wpisanie `actrlRule` do ASIC.',
            'Kontrakt `N × M` z wieloma wpisami portów lub `Pre-Provision` wyczerpał TCAM na `Node 112`.'
          ],
          resolution: [
            'Zweryfikuj `moquery -c eqptcapacityPolUsage5min` oraz `show zoning-rule | wc -l` na `Node 112`.',
            'Skonsoliduj zakresy portów, przenieś usługi wspólne na `vzAny` Consumer, włącz Policy Compression i zamień zbędny `Pre-Provision` na `On-Demand`.'
          ]
        },
        {
          symptom: 'Pojedynczy zakres portów L4 (1024–65535) nieoczekiwanie zużywa znacznie więcej niż 1 wpis TCAM na leafach CloudScale',
          causes: [
            'Sprzętowy TCAM reprezentuje dowolne przedziały portów jako maski binarne potęg dwójki.',
            'Niewyrównane przedziały (jak `1024–49999` czy `8001–8999`) rozpadają się na wiele masek TCAM.'
          ],
          resolution: [
            'Sprawdź `show zoning-filter` na leafie, aby zobaczyć rozwinięcie masek bitowych.',
            'Unikaj gigantycznych dowolnych przedziałów i grupuj wyłącznie wymagane porty.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dodanie pojedynczego 10-wpisowego kontraktu między 10 Consumer EPG i 10 Provider EPG potrafi szybko wyczerpać Policy CAM na leafie?',
          a: 'B1-B2: Bez optymalizacji ACI rozwija każdą kombinację Consumer-Provider-Filter osobno, mnożąc `10 × 10 × 10 × 2 = 2,000` wpisów TCAM z jednego kontraktu. Szczegóły Senior: W układach CloudScale nieskompresowane reguły skalują się jako `C × P × E × 2`. Powielenie tego przy kilkudziesięciu usługach szybko osiąga limit Policy CAM (`F1507`), blokując programowanie nowych kontraktów. Pytanie uzupełniające: Które dwie funkcje ACI eliminują to mnożenie? `vzAny` Consumer oraz CloudScale Policy Compression (Indirection).',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różni się `show zoning-rule` na leafie od odpytania `vzBrCP` na APIC?',
          a: 'B1-B2: `vzBrCP` pokazuje zadeklarowaną intencję na APIC, natomiast `show zoning-rule` pokazuje rzeczywiste skompilowane reguły sprzętowe w TCAM przełącznika. Szczegóły Senior: Kontrakt może być idealny w `vzBrCP`, ale nie pojawić się w `show zoning-rule` na `Node 111` (lub mieć stan `disabled`) przez `On-Demand` bez aktywnych hostów, zbyt wąski `scope` lub wyczerpanie TCAM. Pytanie uzupełniające: Które polecenie pokazuje dokładne porty dla `FilterID`? `show zoning-filter filter <id>`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym jest Policy Compression (Indirection) w ACI i dlaczego przed jego użyciem należy zweryfikować generację sprzętu leaf?',
          a: 'B1-B2: Policy Compression grupuje wiele EPG pod wspólnymi etykietami sprzętowymi w celu oszczędności TCAM, jednak starsze leafy pierwszej generacji mają inne ograniczenia niż CloudScale EX/FX3/GX. Szczegóły Senior: Przy kompresji `C` konsumentów i `P` dostawców współdzieli `E × 2` wpisów filtrów zamiast `C × P × E × 2`. Wymaga spójnej obsługi CloudScale (`N9K-C93180YC-FX3` w `DC-ALPHA`) oraz zgodnej wersji APIC (`DOC_RELEASE_DEPENDENT`). Pytanie uzupełniające: Jak sprawdzić zapas Policy CAM? Poprzez `eqptcapacityPolUsage5min`.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Dlaczego pojedynczy przedział portów L4 niebędący potęgą dwójki w `vzEntry` może zająć dziesiątki wpisów Policy CAM na leafach `N9K-C93180YC-FX3`?',
          a: 'B1-B2: Sprzętowy TCAM dopasowuje wyłącznie binarne pary wartość/maska, więc dowolny zakres typu `1024–49999` musi zostać rozbity na wiele masek będących potęgami dwójki, przemnożonych przez każdą parę Consumer-Provider. Szczegóły Senior: W odróżnieniu od programowych ACL porównujących zakresy, ASIC CloudScale rozkłada `1024–49999` na trójstanowe maski bitowe — każda tworzy osobny wpis `zoning-filter`/`actrlRule` w przód (`dPort`) i wstecz (`sPort`). Trzymanie się konkretnych portów usług oszczędza Policy CAM. Pytanie uzupełniające: Jak sprawdzić ekspansję na `Node 111`? Poleceniami `show zoning-filter` i `show zoning-rule | wc -l`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Pomiar zużycia Policy CAM i weryfikacja programowania actrlRule',
        objectives: [
          'Zmierzyć wykorzystanie Policy CAM na `Node 111..116` za pomocą `eqptcapacityPolUsage5min`.',
          'Porównać iloczynową ekspansję reguł z redukcją przez `vzAny` w `show zoning-rule`.'
        ],
        steps: [
          'Wykonaj `moquery -c eqptcapacityPolUsage5min` na `APIC-ALPHA-01`, zapisując `polCum` i `polCapCum` per węzeł.',
          'Uruchom `show zoning-rule scope 2818049` na `Node 111` i powiąż `Rule ID` z `actrlRule` (`operSt: enabled`).',
          'Policz różnicę reguł TCAM przed i po zastąpieniu 5 osobnych powiązań DNS jednym `vzAny` Consumer.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-con-exercises-01-to-08-3tier-infra
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-exercises-01-to-08-3tier-infra',
    {
      title: 'ACI Contract Policy Exercises #01–#08: 3-рівневий ERP, спільна інфраструктура та інверсія ролей',
      designBrief:
        'Пройдіть наскрізно ACI Contract Policy Exercises #01–#08 у EuroForge DC-ALPHA — перевіряючи пари pcTag, напрям портів і прапорців, scope, режим VRF, результат і команди підтвердження.',
      overview:
        'Професійне володіння контрактами ACI вимагає точного читання кортежу `(Consumer pcTag, Provider pcTag, Filter, Scope, VRF Enforcement)` замість здогадок за схемою GUI. Цей модуль детально розбирає **ACI Contract Policy Exercise #01** — **ACI Contract Policy Exercise #08** у топології `DC-ALPHA` (`VRF-PROD` VNID `2818049`, `VRF-SHARED` VNID `2949120`): 3-рівневий ERP (`Web -> App -> DB`), спільні DNS/AD (`10.90.0.53`/`.88`), моніторинг SNMP/Prometheus, потоки бекапу, адмін-бастіон та типову аварію при обміні ролей Provider/Consumer.',
      keyConcepts: [
        {
          term: 'Вправи #01–#02: Класичний 3-рівневий ERP (`Web -> App -> DB`)',
          detail: '`ACI Contract Policy Exercise #01` перевіряє `EPG-WEB` (`16386`) -> `EPG-APP` (`16387`) на `TCP/8443`; `ACI Contract Policy Exercise #02` — `EPG-APP` (`16387`) -> `EPG-DB` (`16388`) на `TCP/5432`, доводячи одночасні ролі `fvRsProv` і `fvRsCons` на `EPG-APP`.'
        },
        {
          term: 'Вправи #03 та #07: Міжтенантні спільні сервіси (`DNS` і `AD`)',
          detail: '`ACI Contract Policy Exercise #03` (`EPG-WEB` -> `EPG-SHARED-DNS-AD` `UDP/TCP 53`) і `#07` (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD` `TCP/389, 636`) демонструють `scope=global`, глобальний `pcTag 16380`, `vzCPIf` і двосторонній витік `shared` підмереж.'
        },
        {
          term: 'Вправи #04–#06: Операційна площина (`Monitoring`, `Backup`, `Bastion`)',
          detail: '`ACI Contract Policy Exercise #04` (`EPG-MONITORING` -> `EPG-DB` `UDP/161` + `TCP/9100`), `#05` (`EPG-DB` ініціює потік на `EPG-BACKUP` `TCP/9000`!) і `#06` (`EPG-BASTION` -> `EPG-APP` `TCP/22, 443`) показують важливість визначення реального ініціатора сесії.'
        },
        {
          term: 'Вправа #08: Пастка інверсії Provider/Consumer',
          detail: '`ACI Contract Policy Exercise #08` відтворює реальний збій, коли `EPG-WEB` (`16386`) помилково отримав `fvRsProv`, а `EPG-APP` (`16387`) — `fvRsCons` для `dPort=8443`, через що клієнтські `SYN` падають на `implicit deny`.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Contract Policy Exercises #01–#04 (3-рівневий ERP, DNS і моніторинг)',
          detail: [
            '**ACI Contract Policy Exercise #01 — Web -> App (TCP/8443):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful(est на зворотному) / bi (applyBoth=yes, revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** `EPG-WEB` ініціює `SYN` до `TCP/8443` за прямим правилом `16386 -> 16387 dPort=8443`; `EPG-APP` відповідає за зворотним правилом `16387 -> 16386 sPort=8443 est`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16386.*16387|16387.*16386"`',
            '',
            '**ACI Contract Policy Exercise #02 — App -> DB (TCP/5432):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / stateful(est на зворотному) / bi (applyBoth=yes, revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** `EPG-APP` виступає як `fvRsCons` для `CON-APP-TO-DB` і як `fvRsProv` для `CON-WEB-TO-APP`; прямий звʼязок `EPG-WEB` -> `EPG-DB` лишається `DENIED`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387.*16388|16388.*16387"`',
            '',
            '**ACI Contract Policy Exercise #03 — Clients -> Shared DNS (UDP/TCP 53):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, через `fvRsConsIf` -> `CON-SHARED-DNS-AD-IF`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380` у `TEN-SHARED`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / stateless(udp), est-rev(tcp) / bi (revFltPorts=yes)`',
            '- **Scope:** `global` (прапорець `shared` на `10.90.0.1/24` І `10.101.1.1/24`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Контракт `global` через `vzCPIf` виділяє глобальний `pcTag 16380`, а взаємні `shared`-підмережі забезпечують симетричну L3-маршрутизацію.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep 16380` та `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD`',
            '',
            '**ACI Contract Policy Exercise #04 — SNMP та телеметрія (`EPG-MONITORING` -> `EPG-DB`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-MONITORING` (`pcTag 16390`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp / dPort=161` і `tcp / dPort=9100 / sPort=any / stateless(udp), est-rev(tcp) / bi`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Збирач метрик (`EPG-MONITORING`) ініціює опитування на `UDP/161` і `TCP/9100`, що відповідає `dPort` Consumer -> Provider.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16390.*16388|16388.*16390"`'
          ].join('\n')
        },
        {
          title: 'ACI Contract Policy Exercises #05–#08 (Backup, Bastion, Shared AD та інверсія ролей)',
          detail: [
            '**ACI Contract Policy Exercise #05 — Потік бекапу (`EPG-DB` -> `EPG-BACKUP` TCP/9000):**',
            '- **Consumer EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`, ініціює потік резервування)',
            '- **Provider EPG (`pcTag`):** `EPG-BACKUP` (`pcTag 16391`, слухає порт `9000`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=9000 / stateful(est на зворотному) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Клієнт бекапу на БД сам відкриває TCP `SYN` до сховища на порт `9000`, тому `EPG-DB` мусить бути Consumer (`fvRsCons`), а `EPG-BACKUP` — Provider (`fvRsProv`).',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16388.*16391|16391.*16388"`',
            '',
            '**ACI Contract Policy Exercise #06 — Bastion SSH/HTTPS (`EPG-BASTION` -> `EPG-APP`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-BASTION` (`pcTag 16392`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=22,443 / stateful(est на зворотному) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Бастіонні хости (`16392`) споживають `CON-BASTION-MGMT`, обмежуючи адмін-SSH виключно до `EPG-BASTION` при забороні для `EPG-WEB`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16392.*16387|16387.*16392"`',
            '',
            '**ACI Contract Policy Exercise #07 — Спільна автентифікація AD (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.88`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=389,636 / stateful(est на зворотному) / bi (revFltPorts=yes)`',
            '- **Scope:** `global` (прапорець `shared` на `10.90.0.1/24` І `10.104.1.1/24`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** `EPG-ERP-MFG` споживає `CON-SHARED-DNS-AD-IF` між тенантами; витік `10.104.1.0/24` і `10.90.0.0/24` разом із `pcTag 16380` пропускають LDAP/LDAPS.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep 16380` та `show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED`',
            '',
            '**ACI Contract Policy Exercise #08 — Помилкова інверсія Provider/Consumer (`CON-WEB-TO-APP` переплутано):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, помилково привʼязано як `fvRsCons`!)',
            '- **Provider EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, помилково привʼязано як `fvRsProv`!)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful(est на зворотному) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED` (для реального клієнтського `SYN` від `EPG-WEB` на `EPG-APP:8443`)',
            '- **Technical Why:** Обмін ролей програмує `16387 -> 16386 dPort=8443` і `16386 -> 16387 sPort=8443 est`. Реальний пакет клієнта `EPG-WEB` (`sPort=ephemeral, dPort=8443`) не збігається з жодним правилом і падає на `implicit deny`.',
            '- **Evidence Command:** `moquery -c fvRsProv -f \'fv.RsProv.dn*"EPG-WEB"\'` і `show zoning-rule scope 2818049 | grep -E "16386|16387"`'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед привʼязкою `fvRsCons`/`fvRsProv` у вправах #01–#08 завжди перевіряйте ініціатора `SYN` і порт прослуховування (`dPort`). Операційний ризик: інверсія ролей у робочому контракті (`Exercise #08`) не створює fault на APIC, але миттєво блокує трафік у TCAM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед змінами зафіксуйте `moquery -c fvRsCons` та `fvRsProv`. У разі інверсії (`Exercise #08`) спочатку додайте правильні привʼязки, підтвердьте `16386 -> 16387 dPort=8443` у `show zoning-rule` і потім видаліть хибні.'
        }
      ],
      cliTitles: [
        'Перевірка апаратних правил і між-VRF маршрутів для вправ #01–#07 на Node 111 (Simulated evidence)',
        'Виявлення інверсії ролей у вправі #08 через APIC moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Вправи `#01`–`#07` мають результат `PERMITTED` із відповідними `show zoning-rule` та симетричними маршрутами `VRF-PROD`/`VRF-SHARED`, тоді як `#08` виявляє `EPG-WEB` у ролі `fvRsProv`, що призводить до `DENIED` для клієнтів на `TCP/8443`.',
      comparisonTable: {
        title: 'Зведена матриця ACI Contract Policy Exercises #01–#08',
        headers: ['Вправа', 'Consumer (`pcTag`) -> Provider (`pcTag`)', 'Фільтр / Scope / VRF', 'Результат і причина'],
        rows: [
          ['`#01` Web -> App', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', '`tcp/dPort=8443 est-rev`, `context`, `Enforced`', '`PERMITTED`: Прямий `dPort=8443`, зворотний `sPort=8443 est`'],
          ['`#02` App -> DB', '`EPG-APP (16387)` -> `EPG-DB (16388)`', '`tcp/dPort=5432 est-rev`, `context`, `Enforced`', '`PERMITTED`: Подвійна роль `EPG-APP` (Prov + Cons)'],
          ['`#03` Clients -> DNS', '`EPG-WEB (16386)` -> `EPG-SHARED-DNS-AD (16380)`', '`udp+tcp/dPort=53`, `global`, `Enforced`', '`PERMITTED`: `global` + `vzCPIf` + взаємні `shared` підмережі'],
          ['`#04` Monitoring', '`EPG-MONITORING (16390)` -> `EPG-DB (16388)`', '`udp/161, tcp/9100`, `context`, `Enforced`', '`PERMITTED`: Система моніторингу ініціює до портів БД'],
          ['`#05` Backup Push', '`EPG-DB (16388)` -> `EPG-BACKUP (16391)`', '`tcp/dPort=9000 est-rev`, `context`, `Enforced`', '`PERMITTED`: Клієнт на БД ініціює потік до сховища'],
          ['`#06` Bastion Mgmt', '`EPG-BASTION (16392)` -> `EPG-APP (16387)`', '`tcp/22,443 est-rev`, `context`, `Enforced`', '`PERMITTED`: Ізольований адмін-доступ із бастіону'],
          ['`#07` Shared AD Auth', '`EPG-ERP-MFG (16389)` -> `EPG-SHARED-DNS-AD (16380)`', '`tcp/389,636 est-rev`, `global`, `Enforced`', '`PERMITTED`: Глобальний `pcTag 16380` + витік `10.104.1.0/24`'],
          ['`#08` Swapped Roles', '`EPG-APP (16387)` -> `EPG-WEB (16386)` (інверсія!)', '`tcp/dPort=8443`, `context`, `Enforced`', '`DENIED`: Реальний `EPG-WEB -> EPG-APP:8443` падає на implicit deny']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У вправі #05 керування бекапом із EPG-BACKUP проходить, але потоки даних TCP/9000 від EPG-DB тихо зникають',
          causes: [
            'Інженер привʼязав `EPG-BACKUP` як Consumer і `EPG-DB` як Provider для `TCP/9000`.',
            'Оскільки `EPG-DB` відкриває TCP `SYN` до `EPG-BACKUP:9000`, у TCAM відсутній запис `16388 -> 16391 dPort=9000`.'
          ],
          resolution: [
            'Перевірте через `tcpdump`/`netstat` на сервері БД, яка сторона викликає `connect()` на `TCP/9000`.',
            'Перепривʼяжіть `CON-BACKUP-DATA` (`TCP/9000`) з `EPG-DB` як `fvRsCons` і `EPG-BACKUP` як `fvRsProv`.'
          ]
        },
        {
          symptom: 'У вправі #07 EPG-ERP-MFG розвʼязує DNS UDP/53 через vzAny, але LDAPS TCP/636 до 10.90.0.88 не працює',
          causes: [
            'У фільтрі `CON-SHARED-DNS-AD` були лише порти `53` без `389/636`, або `BD-ERP-104` (`10.104.1.1/24`) не мала `scope=shared`.',
            'Для крос-VRF роботи потрібні і відповідний `vzEntry`, і двосторонні `shared`-підмережі.'
          ],
          resolution: [
            'Перевірте `moquery -c vzEntry` у `CON-SHARED-DNS-AD` щодо `dFromPort=389` і `636`.',
            'Переконайтеся, що `show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED` повертає активний маршрут.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У вправах #01 та #02, якщо `EPG-WEB` досягає `EPG-APP` (`TCP/8443`), а `EPG-APP` досягає `EPG-DB` (`TCP/5432`), чи може `EPG-WEB` напряму звернутися до `EPG-DB`?',
          a: 'B1-B2: Ні — контракти ACI не є транзитивними; між `EPG-WEB` (`16386`) та `EPG-DB` (`16388`) немає прямих правил `zoning-rule`, тому трафік блокується неявною забороною. Деталі Senior: Транзитивність можлива лише на рівні L7, коли застосунок в `EPG-APP` термінує `8443` і відкриває нове зʼєднання `5432` до `EPG-DB`. На рівні TCAM `16386 -> 16388` заборонено. Уточнення: Коли це правило порушиться? Якщо перевести `VRF-PROD` у `unenforced`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому у вправі #05 (Backup Data Stream) `EPG-DB` має бути Consumer, хоча сам сервіс резервного копіювання належить `EPG-BACKUP`?',
          a: 'B1-B2: Ролі Consumer/Provider в ACI визначаються тим, хто ініціює зʼєднання та на якому порту слухає сервер, а не бізнес-роллю. Деталі Senior: Оскільки агент на БД ініціює сокет на порт `TCP/9000` сховища `EPG-BACKUP`, `EPG-DB` є Consumer (`fvRsCons`), а `EPG-BACKUP` — Provider (`fvRsProv`). Уточнення: Як бути, коли керування ініціює сервер бекапу (`443`), а дані — БД (`9000`)? Розділити на два окремі контракти з протилежними ролями.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як за 60 секунд довести вправу #08 (обмін ролей Consumer/Provider) під час розбору аварії?',
          a: 'B1-B2: Виконайте `show zoning-rule` на leaf і перевірте, який `pcTag` стоїть у `SrcEPG` проти `DstEPG` для `dPort=8443` — якщо `16387 -> 16386` містить `dPort=8443` замість `16386 -> 16387`, ролі переплутані. Деталі Senior: Поєднання `show zoning-rule scope 2818049` і `show zoning-filter filter <id>` миттєво показує `dstFromPort=8443` не на тому боці, а `moquery -c fvRsProv` на `EPG-WEB` підтверджує помилку в MIT. Уточнення: Чому Health Score APIC лишався 100%? Бо посилання MIT валідні.',
          difficulty: 'Senior'
        },
        {
          q: 'У вправах #01–#07 чому привʼязка `CON-SHARED-DNS-AD` до `EPG-WEB` і `EPG-ERP-MFG` (або `vzAny` Consumer) безпечніша за ввімкнення `Preferred Group` у `VRF-PROD`?',
          a: 'B1-B2: `Preferred Group` відкриває повний обмін усіма портами між усіма `Included` EPG у `VRF-PROD`, тоді як `CON-SHARED-DNS-AD` дозволяє лише `UDP/TCP 53` та `TCP/389, 636` виключно до `10.90.0.53`/`.88`. Деталі Senior: Вправи `#01`–`#07` тримають принцип найменших привілеїв (`EPG-WEB` -> `EPG-APP` лише `8443`, `EPG-BASTION` -> `EPG-APP` лише `22,443`). Використання `Preferred Group` для спрощення DNS відкрило б `EPG-WEB` прямий доступ до `EPG-DB` (`TCP/5432`) або `EPG-ERP-MFG`. Уточнення: Коли `Preferred Group` виправданий? Лише як тимчасовий міст міграції з ізольованими `EPG-DB` і `uSeg-PCI` в `Excluded`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит та відтворення вправ #01–#08 у VRF-PROD і VRF-SHARED',
        objectives: [
          'Підтвердити всі 7 робочих патернів (`#01`–`#07`) у `show zoning-rule` та `show ip route`.',
          'Діагностувати та виправити інверсію ролей `#08` без переривання сусідніх звʼязків.'
        ],
        steps: [
          'Виконайте `show zoning-rule scope 2818049` на `Node 111` і зіставте кожен `Rule ID` із вправами `#01`–`#07`.',
          'Перевірте наявність `10.101.1.0/24` і `10.104.1.0/24` у таблиці маршрутизації `VRF-SHARED` для `#03` та `#07`.',
          'Перегляньте `moquery -c fvRsProv` на `EPG-WEB`, щоб виявити інверсію `#08` у передаварійній перевірці.'
        ]
      }
    },
    {
      title: 'ACI Contract Policy Exercises #01–#08: 3-warstwowy ERP, infrastruktura współdzielona i zamiana ról',
      designBrief:
        'Przeanalizuj kompleksowo ACI Contract Policy Exercises #01–#08 w EuroForge DC-ALPHA — weryfikując pary pcTag, kierunek portów i flag, scope, tryb VRF, wynik oraz polecenia dowodowe.',
      overview:
        'Ekspercka biegłość w kontraktach ACI wymaga analizy dokładnej krotki `(Consumer pcTag, Provider pcTag, Filter, Scope, VRF Enforcement)` zamiast zgadywania z diagramu GUI. Moduł omawia **ACI Contract Policy Exercise #01** do **ACI Contract Policy Exercise #08** w topologii `DC-ALPHA` (`VRF-PROD` VNID `2818049`, `VRF-SHARED` VNID `2949120`): 3-warstwowy ERP (`Web -> App -> DB`), współdzielony DNS/AD (`10.90.0.53`/`.88`), monitoring SNMP/Prometheus, strumienie kopii zapasowych, bastion administracyjny oraz klasyczną awarię zamiany ról Provider/Consumer.',
      keyConcepts: [
        {
          term: 'Ćwiczenia #01–#02: Klasyczny 3-warstwowy ERP (`Web -> App -> DB`)',
          detail: '`ACI Contract Policy Exercise #01` weryfikuje `EPG-WEB` (`16386`) -> `EPG-APP` (`16387`) na `TCP/8443`; `ACI Contract Policy Exercise #02` — `EPG-APP` (`16387`) -> `EPG-DB` (`16388`) na `TCP/5432`, pokazując jednoczesne role `fvRsProv` i `fvRsCons` na `EPG-APP`.'
        },
        {
          term: 'Ćwiczenia #03 i #07: Międzydzierżawcowa infrastruktura współdzielona (`DNS` i `AD`)',
          detail: '`ACI Contract Policy Exercise #03` (`EPG-WEB` -> `EPG-SHARED-DNS-AD` `UDP/TCP 53`) i `#07` (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD` `TCP/389, 636`) demonstrują `scope=global`, globalny `pcTag 16380`, `vzCPIf` oraz dwukierunkowy wyciek podsieci `shared`.'
        },
        {
          term: 'Ćwiczenia #04–#06: Płaszczyzna operacyjna (`Monitoring`, `Backup`, `Bastion`)',
          detail: '`ACI Contract Policy Exercise #04` (`EPG-MONITORING` -> `EPG-DB` `UDP/161` + `TCP/9100`), `#05` (`EPG-DB` inicjujący połączenie do `EPG-BACKUP` `TCP/9000`!) oraz `#06` (`EPG-BASTION` -> `EPG-APP` `TCP/22, 443`) podkreślają wagę określenia rzeczywistego inicjatora sesji.'
        },
        {
          term: 'Ćwiczenie #08: Pułapka zamiany Provider/Consumer',
          detail: '`ACI Contract Policy Exercise #08` odtwarza typową awarię, gdy `EPG-WEB` (`16386`) omyłkowo otrzymuje `fvRsProv`, a `EPG-APP` (`16387`) `fvRsCons` dla `dPort=8443`, powodując odrzucanie klienckich `SYN` przez `implicit deny`.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Contract Policy Exercises #01–#04 (3-warstwowy ERP, DNS i monitoring)',
          detail: [
            '**ACI Contract Policy Exercise #01 — Web -> App (TCP/8443):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful(est na powrocie) / bi (applyBoth=yes, revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** `EPG-WEB` inicjuje `SYN` na `TCP/8443` zgodnie z regułą prostą `16386 -> 16387 dPort=8443`; `EPG-APP` odpowiada zgodnie z regułą powrotną `16387 -> 16386 sPort=8443 est`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16386.*16387|16387.*16386"`',
            '',
            '**ACI Contract Policy Exercise #02 — App -> DB (TCP/5432):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / stateful(est na powrocie) / bi (applyBoth=yes, revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** `EPG-APP` pełni rolę `fvRsCons` dla `CON-APP-TO-DB` i `fvRsProv` dla `CON-WEB-TO-APP`; bezpośredni ruch `EPG-WEB` -> `EPG-DB` pozostaje `DENIED`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387.*16388|16388.*16387"`',
            '',
            '**ACI Contract Policy Exercise #03 — Clients -> Shared DNS (UDP/TCP 53):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, przez `fvRsConsIf` -> `CON-SHARED-DNS-AD-IF`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380` w `TEN-SHARED`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / stateless(udp), est-rev(tcp) / bi (revFltPorts=yes)`',
            '- **Scope:** `global` (flaga `shared` na `10.90.0.1/24` ORAZ `10.101.1.1/24`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Kontrakt `global` przez `vzCPIf` nadaje globalny `pcTag 16380`, a dwukierunkowe podsieci `shared` zapewniają symetryczne trasowanie L3.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep 16380` oraz `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD`',
            '',
            '**ACI Contract Policy Exercise #04 — Monitoring SNMP i telemetrii (`EPG-MONITORING` -> `EPG-DB`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-MONITORING` (`pcTag 16390`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp / dPort=161` oraz `tcp / dPort=9100 / sPort=any / stateless(udp), est-rev(tcp) / bi`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** System monitoringu (`EPG-MONITORING`) inicjuje zapytania na `UDP/161` i `TCP/9100`, co odpowiada `dPort` w relacji Consumer -> Provider.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16390.*16388|16388.*16390"`'
          ].join('\n')
        },
        {
          title: 'ACI Contract Policy Exercises #05–#08 (Backup, Bastion, Shared AD i zamiana ról)',
          detail: [
            '**ACI Contract Policy Exercise #05 — Wypychanie kopii zapasowej (`EPG-DB` -> `EPG-BACKUP` TCP/9000):**',
            '- **Consumer EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`, inicjuje strumień backupu)',
            '- **Provider EPG (`pcTag`):** `EPG-BACKUP` (`pcTag 16391`, nasłuchuje na porcie `9000`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=9000 / stateful(est na powrocie) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Ponieważ agent na bazie otwiera TCP `SYN` do portu `9000` magazynu backupu, `EPG-DB` musi być Consumerem (`fvRsCons`), a `EPG-BACKUP` Providerem (`fvRsProv`).',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16388.*16391|16391.*16388"`',
            '',
            '**ACI Contract Policy Exercise #06 — Bastion SSH/HTTPS (`EPG-BASTION` -> `EPG-APP`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-BASTION` (`pcTag 16392`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=22,443 / stateful(est na powrocie) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** Hosty przesiadkowe (`16392`) konsumują `CON-BASTION-MGMT`, izolując administracyjny SSH wyłącznie do `EPG-BASTION` przy jednoczesnej blokadzie dla `EPG-WEB`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16392.*16387|16387.*16392"`',
            '',
            '**ACI Contract Policy Exercise #07 — Współdzielone uwierzytelnianie AD (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.88`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=389,636 / stateful(est na powrocie) / bi (revFltPorts=yes)`',
            '- **Scope:** `global` (flaga `shared` na `10.90.0.1/24` ORAZ `10.104.1.1/24`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `PERMITTED`',
            '- **Technical Why:** `EPG-ERP-MFG` konsumuje `CON-SHARED-DNS-AD-IF` międzydzierżawcowo; wyciek `10.104.1.0/24` i `10.90.0.0/24` wraz z `pcTag 16380` umożliwiają LDAP/LDAPS.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep 16380` oraz `show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED`',
            '',
            '**ACI Contract Policy Exercise #08 — Błędnie odwrócone Provider/Consumer (`CON-WEB-TO-APP` zamienione):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, błędnie przypisany jako `fvRsCons`!)',
            '- **Provider EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, błędnie przypisany jako `fvRsProv`!)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful(est na powrocie) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED` (dla rzeczywistych pakietów `SYN` z `EPG-WEB` do `EPG-APP:8443`)',
            '- **Technical Why:** Zamiana ról programuje `16387 -> 16386 dPort=8443` oraz `16386 -> 16387 sPort=8443 est`. Ruch klientów `EPG-WEB` (`sPort=ephemeral, dPort=8443`) nie pasuje do żadnej reguły i trafia na `implicit deny`.',
            '- **Evidence Command:** `moquery -c fvRsProv -f \'fv.RsProv.dn*"EPG-WEB"\'` i `show zoning-rule scope 2818049 | grep -E "16386|16387"`'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed podpięciem `fvRsCons`/`fvRsProv` w ćwiczeniach #01–#08 zweryfikuj stronę inicjującą `SYN` i port nasłuchujący (`dPort`). Ryzyko operacyjne: zamiana ról w działającym kontrakcie (`Exercise #08`) nie wywołuje błędów w APIC, lecz natychmiast przerywa produkcję w TCAM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed edycją zapisz stan `moquery -c fvRsCons` i `fvRsProv`. Przy zamianie ról (`Exercise #08`) najpierw dodaj poprawne powiązania, potwierdź `16386 -> 16387 dPort=8443` w `show zoning-rule`, a następnie usuń błędne.'
        }
      ],
      cliTitles: [
        'Weryfikacja sprzętowych reguł i tras między-VRF dla ćwiczeń #01–#07 na Node 111 (Simulated evidence)',
        'Wykrywanie zamiany ról w ćwiczeniu #08 przez APIC moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Ćwiczenia `#01`–`#07` kończą się wynikiem `PERMITTED` z odpowiadającymi wpisami `show zoning-rule` oraz symetrycznymi trasami `VRF-PROD`/`VRF-SHARED`, natomiast `#08` ujawnia `EPG-WEB` w roli `fvRsProv`, powodując `DENIED` dla klientów `TCP/8443`.',
      comparisonTable: {
        title: 'Macierz podsumowująca ACI Contract Policy Exercises #01–#08',
        headers: ['Ćwiczenie', 'Consumer (`pcTag`) -> Provider (`pcTag`)', 'Filtr / Scope / VRF', 'Wynik i przyczyna'],
        rows: [
          ['`#01` Web -> App', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', '`tcp/dPort=8443 est-rev`, `context`, `Enforced`', '`PERMITTED`: W przód `dPort=8443`, powrót `sPort=8443 est`'],
          ['`#02` App -> DB', '`EPG-APP (16387)` -> `EPG-DB (16388)`', '`tcp/dPort=5432 est-rev`, `context`, `Enforced`', '`PERMITTED`: Podwójna rola `EPG-APP` (Prov + Cons)'],
          ['`#03` Clients -> DNS', '`EPG-WEB (16386)` -> `EPG-SHARED-DNS-AD (16380)`', '`udp+tcp/dPort=53`, `global`, `Enforced`', '`PERMITTED`: `global` + `vzCPIf` + obustronne `shared`'],
          ['`#04` Monitoring', '`EPG-MONITORING (16390)` -> `EPG-DB (16388)`', '`udp/161, tcp/9100`, `context`, `Enforced`', '`PERMITTED`: Sonda inicjuje do portów metryk DB'],
          ['`#05` Backup Push', '`EPG-DB (16388)` -> `EPG-BACKUP (16391)`', '`tcp/dPort=9000 est-rev`, `context`, `Enforced`', '`PERMITTED`: Klient DB inicjuje strumień do magazynu'],
          ['`#06` Bastion Mgmt', '`EPG-BASTION (16392)` -> `EPG-APP (16387)`', '`tcp/22,443 est-rev`, `context`, `Enforced`', '`PERMITTED`: Izolowany dostęp SSH tylko z bastionu'],
          ['`#07` Shared AD Auth', '`EPG-ERP-MFG (16389)` -> `EPG-SHARED-DNS-AD (16380)`', '`tcp/389,636 est-rev`, `global`, `Enforced`', '`PERMITTED`: Globalny `pcTag 16380` + wyciek `10.104.1.0/24`'],
          ['`#08` Swapped Roles', '`EPG-APP (16387)` -> `EPG-WEB (16386)` (odwrócone!)', '`tcp/dPort=8443`, `context`, `Enforced`', '`DENIED`: Ruch `EPG-WEB -> EPG-APP:8443` trafia na implicit deny']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W ćwiczeniu #05 sterowanie backupem z EPG-BACKUP działa, lecz strumień danych TCP/9000 z EPG-DB znika bez komunikatu',
          causes: [
            'Inżynier podpiął `EPG-BACKUP` jako Consumera, a `EPG-DB` jako Providera dla `TCP/9000`.',
            'Ponieważ `EPG-DB` otwiera `SYN` do `EPG-BACKUP:9000`, w TCAM brakuje wpisu `16388 -> 16391 dPort=9000`.'
          ],
          resolution: [
            'Sprawdź przez `tcpdump`/`netstat` na serwerze DB, która strona wywołuje `connect()` na `TCP/9000`.',
            'Przepnij `CON-BACKUP-DATA` (`TCP/9000`) z `EPG-DB` jako `fvRsCons` i `EPG-BACKUP` jako `fvRsProv`.'
          ]
        },
        {
          symptom: 'W ćwiczeniu #07 EPG-ERP-MFG rozwiązuje DNS UDP/53 przez vzAny, ale LDAPS TCP/636 do 10.90.0.88 nie działa',
          causes: [
            'Filtr `CON-SHARED-DNS-AD` zawierał wyłącznie porty `53` bez `389/636`, albo `BD-ERP-104` (`10.104.1.1/24`) nie miało flagi `scope=shared`.',
            'Do pracy między VRF potrzebne są zarówno odpowiednie wpisy `vzEntry`, jak i obustronne podsieci `shared`.'
          ],
          resolution: [
            'Sprawdź `moquery -c vzEntry` w `CON-SHARED-DNS-AD` pod kątem `dFromPort=389` i `636`.',
            'Potwierdź, że `show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED` zwraca aktywną trasę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W ćwiczeniach #01 i #02, skoro `EPG-WEB` łączy się z `EPG-APP` (`TCP/8443`), a `EPG-APP` z `EPG-DB` (`TCP/5432`), czy `EPG-WEB` może połączyć się bezpośrednio z `EPG-DB`?',
          a: 'B1-B2: Nie — kontrakty ACI nie są przechodnie; między `EPG-WEB` (`16386`) a `EPG-DB` (`16388`) nie ma bezpośrednich reguł `zoning-rule`, więc ruch blokuje niejawne odrzucenie. Szczegóły Senior: Przechodniość występuje wyłącznie w warstwie L7, gdy aplikacja na `EPG-APP` kończy sesję `8443` i otwiera nowe gniazdo `5432` do `EPG-DB`. W TCAM `16386 -> 16388` jest zabronione. Pytanie uzupełniające: Kiedy ta izolacja by zniknęła? Gdyby `VRF-PROD` przestawiono na `unenforced`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w ćwiczeniu #05 (Backup Data Stream) `EPG-DB` musi być Consumerem, mimo że usługą backupu jest `EPG-BACKUP`?',
          a: 'B1-B2: Role Consumer/Provider w ACI wynikają z kierunku inicjowania połączeń TCP/UDP i portu nasłuchu, a nie z biznesowej nazwy usługi. Szczegóły Senior: Ponieważ agent bazy danych otwiera połączenie na port `TCP/9000` serwera `EPG-BACKUP`, `EPG-DB` jest Consumerem (`fvRsCons`), a `EPG-BACKUP` Providerem (`fvRsProv`). Pytanie uzupełniające: Co zrobić, gdy sterowanie inicjuje serwer backupu (`443`), a dane baza (`9000`)? Rozdzielić na dwa osobne kontrakty o przeciwnych rolach.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak w 60 sekund udowodnić przypadek #08 (zamiana ról Consumer/Provider) podczas rozmowy kryzysowej?',
          a: 'B1-B2: Uruchom `show zoning-rule` na leafie i sprawdź, który `pcTag` jest w `SrcEPG` vs `DstEPG` dla `dPort=8443` — jeśli `16387 -> 16386` ma `dPort=8443` zamiast `16386 -> 16387`, role są odwrócone. Szczegóły Senior: Zestawienie `show zoning-rule scope 2818049` oraz `show zoning-filter filter <id>` od razu pokazuje `dstFromPort=8443` po złej stronie, a `moquery -c fvRsProv` na `EPG-WEB` potwierdza błąd w MIT. Pytanie uzupełniające: Dlaczego Health Score APIC wynosił 100%? Bo referencje MIT były poprawne składniowo.',
          difficulty: 'Senior'
        },
        {
          q: 'W ćwiczeniach #01–#07 dlaczego jawne podpięcie `CON-SHARED-DNS-AD` do `EPG-WEB` i `EPG-ERP-MFG` (lub `vzAny` Consumer) jest bezpieczniejsze niż włączenie `Preferred Group` w `VRF-PROD`?',
          a: 'B1-B2: `Preferred Group` otwiera komunikację na wszystkich portach między wszystkimi EPG `Included` w `VRF-PROD`, podczas gdy `CON-SHARED-DNS-AD` zezwala wyłącznie na `UDP/TCP 53` oraz `TCP/389, 636` tylko do `10.90.0.53`/`.88`. Szczegóły Senior: Ćwiczenia `#01`–`#07` realizują zasadę najmniejszych uprawnień (`EPG-WEB` -> `EPG-APP` tylko `8443`, `EPG-BASTION` -> `EPG-APP` tylko `22,443`). Użycie `Preferred Group` dla wygody DNS otworzyłoby dla `EPG-WEB` bezpośredni dostęp do `EPG-DB` (`TCP/5432`) oraz `EPG-ERP-MFG`. Pytanie uzupełniające: Kiedy `Preferred Group` ma sens? Wyłącznie jako tymczasowy etap migracji z `EPG-DB` i `uSeg-PCI` w `Excluded`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt i odtwarzanie ćwiczeń #01–#08 w VRF-PROD i VRF-SHARED',
        objectives: [
          'Potwierdzić wszystkie 7 działających wzorców (`#01`–`#07`) w `show zoning-rule` i `show ip route`.',
          'Zdiagnozować i naprawić zamianę ról `#08` bez przerywania poprawnych powiązań.'
        ],
        steps: [
          'Uruchom `show zoning-rule scope 2818049` na `Node 111` i przypisz każdy `Rule ID` do ćwiczeń `#01`–`#07`.',
          'Zweryfikuj obecność `10.101.1.0/24` i `10.104.1.0/24` w tablicy tras `VRF-SHARED` dla `#03` oraz `#07`.',
          'Sprawdź `moquery -c fvRsProv` na `EPG-WEB`, aby wykryć odwrócenie `#08` w kontroli przedwdrożeniowej.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-con-exercises-09-to-17-policy-bugs
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-exercises-09-to-17-policy-bugs',
    {
      title: 'ACI Contract Policy Exercises #09–#17: Типові баги контрактів та збої політик у продакшні',
      designBrief:
        'Діагностуйте ACI Contract Policy Exercises #09–#17 — виявляючи хибні протоколи, перевернуті порти, вузький scope, відсутній apply-both, хибну класифікацію pcTag, пастки Preferred Group, unenforced VRF, брак route leak та обхід через TCP ACK.',
      overview:
        'Збої контрактів у продакшні ACI рідко виглядають як синтаксичні помилки — усі обʼєкти MIT можуть мати стан `formed` і 100% Health Score, поки реальний трафік падає або оминає захист. **ACI Contract Policy Exercise #09** — **ACI Contract Policy Exercise #17** розбирають девʼять найпідступніших дефектів: помилковий протокол (`#09`), інвертовані порти (`#10`), вузький `context` scope (`#11`), відсутній `apply-both` (`#12`), хибний `pcTag` (`#13`), виключення Preferred Group (`#14`), забутий `unenforced` VRF (`#15`), відсутній витік маршруту (`#16`) та безстановий обхід TCP `ACK` (`#17`).',
      keyConcepts: [
        {
          term: 'Вправи #09–#12: Баги компіляції фільтрів і Subject',
          detail: '`ACI Contract Policy Exercise #09` (`udp` замість `tcp` `5432`), `#10` (`sPort=8443` замість `dPort=8443`), `#11` (`scope=context` між `VRF-DEV` та `VRF-SHARED`) і `#12` (`applyBoth=no` без `vzOutTerm`) компілюються без fault, але блокують трафік у TCAM.'
        },
        {
          term: 'Вправи #13–#15: Класифікація та несподіванки режимів VRF',
          detail: '`ACI Contract Policy Exercise #13` показує падіння при справному контракті через хибний `pcTag` хоста; `#14` — чому `Excluded` EPG не бачить `Included` Preferred Group; `#15` — аудитне порушення, коли `VRF-DEV` у `unenforced` пропускає все без контрактів.'
        },
        {
          term: 'Вправи #16–#17: Розрив маршрутизації й політики та обхід безпеки',
          detail: '`ACI Contract Policy Exercise #16` доводить збій без `shared` на підмережі споживача попри наявний `zoning-rule`; `#17` демонструє, як підроблений TCP `ACK` із `EPG-APP:8443` проходить крізь `est` TCAM.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Contract Policy Exercises #09–#13 (Протокол, порти, scope, apply-both і класифікація)',
          detail: [
            '**ACI Contract Policy Exercise #09 — Хибний протокол (`UDP` замість `TCP` 5432):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp / sPort=any / dPort=5432 / stateless / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED` (для PostgreSQL `TCP/5432`)',
            '- **Technical Why:** Leaf TCAM шукає протокол `17 (UDP)`, тоді як PostgreSQL працює поверх `6 (TCP)` `dPort=5432`, падаючи на `implicit deny`.',
            '- **Evidence Command:** `show zoning-filter filter <id>` (`prot: udp` замість `tcp`)',
            '',
            '**ACI Contract Policy Exercise #10 — Інвертовані порти (`sPort=8443` замість `dPort=8443`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=8443 / dPort=any / stateful(est на зворотному) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** Інженер вказав `sFromPort=8443` замість `dFromPort=8443`, тому реальні запити клієнта (`sPort=ephemeral, dPort=8443`) відкидаються.',
            '- **Evidence Command:** `moquery -c vzEntry -f \'vz.Entry.dn*"CON-WEB-TO-APP"\'` та `show zoning-filter filter <id>`',
            '',
            '**ACI Contract Policy Exercise #11 — Вузький `context` Scope блокує між-VRF сервіс:**',
            '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395` у `VRF-DEV`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`pcTag 16380` у `VRF-SHARED`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (БАГ: має бути `global`!)',
            '- **VRF Enforcement:** `VRF-DEV` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** `scope=context` забороняє компіляцію `zoning-rule` між `VRF-DEV` і `VRF-SHARED`.',
            '- **Evidence Command:** `moquery -c vzBrCP -f \'vz.BrCP.name=="CON-SHARED-DNS-AD"\'` (`scope: context`)',
            '',
            '**ACI Contract Policy Exercise #12 — Відсутній `apply-both` (`vzInTerm` без `vzOutTerm`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / uni (applyBoth=no, лише vzInTerm)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED` (зворотний `SYN-ACK`/`ACK` від `EPG-APP` -> `EPG-WEB` скинуто!)',
            '- **Technical Why:** Прямий `SYN` проходить до `EPG-APP`, але порожній `vzOutTerm` залишає зворотний шлях `16387 -> 16386` без правила `permit`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16386|16387"` (лише `16386 -> 16387 uni`)',
            '',
            '**ACI Contract Policy Exercise #13 — Коректний контракт при хибній класифікації EPG:**',
            '- **Consumer EPG (`pcTag`):** Хост класифіковано в `EPG-WEB` (`pcTag 16386`) замість `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / bi` (лише для `16387 -> 16388`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** `CON-APP-TO-DB` справний, але сервер `10.102.1.20` на помилковому `vlan-101` отримав `sclass=16386` без контракту до `16388`.',
            '- **Evidence Command:** `show endpoint ip 10.102.1.20` (`sclass 16386` замість `16387`)'
          ].join('\n')
        },
        {
          title: 'ACI Contract Policy Exercises #14–#17 (PrefGrp, Unenforced, Route Leak та TCP ACK-Bypass)',
          detail: [
            '**ACI Contract Policy Exercise #14 — Сюрприз виключення з Preferred Group:**',
            '- **Consumer EPG (`pcTag`):** `EPG-MONITORING` (`pcTag 16390`, `prefGrMemb: exclude`)',
            '- **Provider EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389`, `prefGrMemb: include`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Відсутній (помилкова надія на `Preferred Group`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`, `Preferred Group: enabled`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** Preferred Group дозволяє обмін лише між двома `Included` EPG; `Excluded` EPG потребують явного контракту.',
            '- **Evidence Command:** `moquery -c fvAEPg -f \'fv.AEPg.dn*"TEN-PRODUCTION"\' | egrep "dn|prefGrMemb"`',
            '',
            '**ACI Contract Policy Exercise #15 — Знахідка аудиту Unenforced VRF:**',
            '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395`)',
            '- **Provider EPG (`pcTag`):** `EPG-DEV-DB` (`pcTag 16399`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Відсутній (`0` контрактів!)',
            '- **Scope:** `N/A`',
            '- **VRF Enforcement:** `VRF-DEV` (`pcEnfPref: unenforced` — забутий після міграції!)',
            '- **Outcome:** `PERMITTED` (Критичне порушення безпеки!)',
            '- **Technical Why:** `VRF-DEV` (`unenforced`) програмує `any -> any permit`, відкриваючи всі порти без жодних контрактів.',
            '- **Evidence Command:** `moquery -c fvCtx -f \'fv.Ctx.name=="VRF-DEV"\'` (`pcEnfPref: unenforced`)',
            '',
            '**ACI Contract Policy Exercise #16 — Політика є без маршрутизації (`shared` відсутній):**',
            '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395`, `BD-DEV-201` `10.201.1.1/24` без `shared`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.1/24` `shared,public`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / bi (revFltPorts=yes)`',
            '- **Scope:** `global`',
            '- **VRF Enforcement:** `VRF-DEV` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `DENIED` (помилка на зворотному L3-пошуку!)',
            '- **Technical Why:** `zoning-rule` дозволений, але `VRF-SHARED` не має зворотного маршруту до `10.201.1.0/24` без прапорця `shared` на споживачі.',
            '- **Evidence Command:** `show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED` (Route not found)',
            '',
            '**ACI Contract Policy Exercise #17 — Виняток обходу через безстановий TCP ACK (`est`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, ціль підробленого пакета)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, скомпрометований сервер шле `sPort=8443, Flags=ACK` без `SYN`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful=yes (зворотний: sPort=8443, tcpFlags=est) / bi`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED` (в leaf TCAM попри відсутність TCP handshake!)',
            '- **Technical Why:** Leaf TCAM перевіряє лише біт `ACK`/`RST` (`est`), а не таблицю сесій, пропускаючи підроблений `ACK` із `sPort=8443` без `FW-ALPHA-HA`.',
            '- **Evidence Command:** `show zoning-filter filter 13` (`tcpFlags: est`)'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевіряйте разом протокол, орієнтацію портів, `scope`, `applyBoth`, фактичний `pcTag` (`show endpoint`) і маршрути `VRF`. Операційний ризик: залишений `unenforced` VRF (`#15`) або хибна довіра до `stateful=yes` проти підроблених `ACK` (`#17`) створюють приховані канали обходу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед виправленням багів `#09`–`#16` (особливо перед переведенням `#15` у `enforced`) експортуйте JSON тенанта та підготуйте контракти і `shared`-підмережі; за потреби поверніть `prefGrMemb` або збережений JSON `vzBrCP`.'
        }
      ],
      cliTitles: [
        'Діагностичний скрипт аудиту вправ #09–#15 на APIC (Simulated evidence)',
        'Листова перевірка для вправ #12, #13, #16 та #17 на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): запити APIC `moquery` та команди на `Node 111` детерміновано викривають кожен із 9 дефектів (`prot: udp`, `sFromPort: 8443`, `scope: context`, `uni` без зворотного правила, `sclass 16386`, `prefGrMemb: exclude`, `pcEnfPref: unenforced`, відсутній `10.201.1.0/24` у `VRF-SHARED` та безстановий `tcpFlags: est`).',
      comparisonTable: {
        title: 'Матриця класифікації дефектів ACI Contract Policy Exercises #09–#17',
        headers: ['Вправа', 'Кореневий дефект', 'Результат', 'Головна команда перевірки'],
        rows: [
          ['`#09` Хибний протокол', '`prot: udp` замість `tcp` `5432`', '`DENIED`', '`show zoning-filter filter <id>`'],
          ['`#10` Перевернуті порти', '`sPort=8443` замість `dPort=8443`', '`DENIED`', '`moquery -c vzEntry` / `show zoning-filter`'],
          ['`#11` Вузький Scope', '`scope=context` між VRF', '`DENIED`', '`moquery -c vzBrCP` (`scope`)'],
          ['`#12` Немає `apply-both`', 'Лише `vzInTerm`; `vzOutTerm` порожній', '`DENIED` (зворотний)', '`show zoning-rule` (`Dir: uni`)'],
          ['`#13` Хибний `pcTag`', 'Хост App потрапив у `EPG-WEB` (`16386`)', '`DENIED`', '`show endpoint ip <host>`'],
          ['`#14` PrefGrp Exclude', '`Excluded` EPG -> `Included` EPG', '`DENIED`', '`moquery -c fvAEPg` (`prefGrMemb`)'],
          ['`#15` Unenforced VRF', '`VRF-DEV` `pcEnfPref: unenforced`', '`PERMITTED` (Порушення)', '`moquery -c fvCtx` (`pcEnfPref`)'],
          ['`#16` Немає Route Leak', 'Підмережа споживача без `shared`', '`DENIED` (L3 зворотний)', '`show ip route <cidr> vrf TEN-SHARED:VRF-SHARED`'],
          ['`#17` TCP ACK Bypass', 'Підроблений `sPort=8443 ACK` проходить `est`', '`PERMITTED` (Обхід)', '`show zoning-filter` (`tcpFlags: est`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери бачать прибуття TCP SYN на сервер БД (#09/#12) або DNS (#16) у tcpdump, але клієнтський застосунок зависає на зʼєднанні',
          causes: [
            'У `#12` `vzInTerm` пропустив прямий `SYN`, але порожній `vzOutTerm` зрізав `SYN-ACK` на leaf.',
            'У `#16` `VRF-DEV` доправив запит на `10.90.0.53`, але `VRF-SHARED` не мав `shared` маршруту назад до `10.201.1.0/24`.'
          ],
          resolution: [
            'Перевірте обидва напрямки в `show zoning-rule` (`16386->16387` І `16387->16386`) для `#12`.',
            'Виконайте `show ip route <consumer-cidr> vrf TEN-SHARED:VRF-SHARED` для `#16` і додайте `shared` до `fvSubnet` споживача.'
          ]
        },
        {
          symptom: 'Сканер безпеки виявляє несподіваний доступ TCP між EPG-DEV-APP та EPG-DEV-DB попри відсутність контрактів',
          causes: [
            '`VRF-DEV` залишили в `pcEnfPref: unenforced` (`#15`), або обидва EPG включені до `Preferred Group`.',
            'Або атакуючий на Provider використав підроблені пакети `sPort=<service> ACK` через правило `est` (`#17`).'
          ],
          resolution: [
            'Перевірте `fvCtx.pcEnfPref` і `vzAny.prefGrMemb` у всіх VRF через `moquery`.',
            'Переведіть `VRF-DEV` у `enforced` з явними контрактами та використовуйте PBR на `FW-ALPHA-HA` на критичних межах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У вправі #12 (`applyBoth=no` лише з `vzInTerm`) чому `tcpdump` на сервері Provider показує вхідний `SYN`, створюючи ілюзію справної мережі?',
          a: 'B1-B2: Пряме правило пропускає `SYN` до сервера, тож сервер відповідає `SYN-ACK`, але цей пакет одразу скидається на leaf через відсутність зворотного правила у `vzOutTerm`. Деталі Senior: `show zoning-rule` показує лише `uni` (`16386 -> 16387`) без `16387 -> 16386`. Поєднання `SYN` на сервері та відсутності `SYN-ACK` на клієнті миттєво вказує на `vzOutTerm` або `revFltPorts=no`. Уточнення: Як це виправити? Увімкнути `Apply Both Directions` + `Reverse Filter Ports`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У вправі #13 контракт між `EPG-APP` (`16387`) і `EPG-DB` (`16388`) на 100% правильний — чому сервер застосунку досі не дістається до БД?',
          a: 'B1-B2: Бо пакети сервера класифікувалися на вході в хибний EPG (`pcTag`), тому правило `16387 -> 16388` до них не застосовується. Деталі Senior: Помилковий VLAN (`vlan-101` замість `vlan-102`), застаріла порт-група VMM або надмірний `uSeg` маркують кадри як `sclass 16386` (`EPG-WEB`). Завжди звіряйте фактичний `sclass`/`dclass` командою `show endpoint ip`. Уточнення: Що ще зламається при `vlan-101`? Хост потрапить у чужий Bridge Domain.',
          difficulty: 'Senior'
        },
        {
          q: 'Як вправа #17 (TCP ACK-Bypass) ілюструє архітектурну межу між TCAM leaf ACI та `FW-ALPHA-HA`?',
          a: 'B1-B2: TCAM на leaf не перевіряє, чи відбувся реальний 3-етапний handshake TCP — він дивиться лише на біти `ACK`/`RST`, тоді як `FW-ALPHA-HA` веде таблицю сесій. Деталі Senior: Зворотне правило `16387 -> 16386` із `stateful=yes` вимагає лише `sPort=8443` і `tcpFlags=est`. Скомпрометований сервер у `EPG-APP` може слати підроблені `ACK` із `sPort=8443` прямо в `EPG-WEB`, доки потік не заведено через PBR на `FW-ALPHA-HA`. Уточнення: А як із UDP? У UDP немає прапорців, тож зворотний `sPort=53` повністю відкритий.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Порівнюючи вправи #11, #13 і #16, яка послідовність діагностики за дві хвилини розмежовує баг `scope`, хибну класифікацію `pcTag` і відсутній витік маршруту `shared`?',
          a: 'B1-B2: Спочатку перевірте `show endpoint ip` (`#13`), далі `show zoning-rule` (`#11`) і зрештою `show ip route vrf` в обох VRF (`#16`). Деталі Senior: У `#13` команда `show endpoint ip` одразу виявляє чужий `sclass` (`16386` замість `16387`). У `#11` у `show zoning-rule` відсутні правила `16380`, бо `scope=context` заблокував компіляцію. У `#16` і `show endpoint`, і `show zoning-rule` справні, але `show ip route vrf TEN-SHARED:VRF-SHARED` не має префікса споживача через пропущений прапорець `shared`. Уточнення: Яка команда показує атрибут `scope`? `moquery -c vzBrCP`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Пошук багів у вправах #09–#17 через moquery, show zoning-rule та show endpoint',
        objectives: [
          'Відділяти конфігураційні баги на APIC (`#09`–`#11`, `#14`–`#16`) від класифікації (`#13`) та апаратної безстановості (`#17`).',
          'Скласти відтворюваний чекліст аудиту для `fvCtx`, `vzBrCP`, `vzEntry`, `fvSubnet` і `show zoning-rule`.'
        ],
        steps: [
          'Виконайте скрипт `moquery` на APIC для перевірки `prot`, `sFromPort`/`dFromPort`, `scope`, `prefGrMemb` і `pcEnfPref`.',
          'На `Node 111` зіставте `show endpoint ip` (`sclass`) із `show zoning-rule` і `show zoning-filter` для `#12`, `#13` та `#17`.',
          'Перевірте симетричність витоку префіксів між `VRF-DEV` і `VRF-SHARED` через `show ip route vrf` (`#16`).'
        ]
      }
    },
    {
      title: 'ACI Contract Policy Exercises #09–#17: Rzeczywiste błędy kontraktów i awarie polityk',
      designBrief:
        'Zdiagnozuj ACI Contract Policy Exercises #09–#17 — wykrywając błędne protokoły, odwrócone zakresy portów, zbyt wąski scope, brak apply-both, złą klasyfikację pcTag, pułapki Preferred Group, unenforced VRF, brak wycieku tras oraz obejście przez TCP ACK.',
      overview:
        'Produkcyjne awarie kontraktów ACI rzadko wyglądają jak błędy składni — wszystkie obiekty MIT mogą mieć stan `formed` i 100% Health Score, gdy rzeczywisty ruch ginie lub omija zabezpieczenia. **ACI Contract Policy Exercise #09** do **ACI Contract Policy Exercise #17** badają dziewięć najbardziej podstępnych usterek: zły protokół (`#09`), zamienione porty (`#10`), wąski `context` scope (`#11`), brak `apply-both` (`#12`), błędny `pcTag` (`#13`), wykluczenie w Preferred Group (`#14`), zapomniany `unenforced` VRF (`#15`), brak wycieku tras (`#16`) oraz bezstanowe obejście TCP `ACK` (`#17`).',
      keyConcepts: [
        {
          term: 'Ćwiczenia #09–#12: Błędy kompilacji filtrów i Subject',
          detail: '`ACI Contract Policy Exercise #09` (`udp` zamiast `tcp` `5432`), `#10` (`sPort=8443` zamiast `dPort=8443`), `#11` (`scope=context` między `VRF-DEV` i `VRF-SHARED`) oraz `#12` (`applyBoth=no` bez `vzOutTerm`) kompilują się bez błędów w APIC, lecz zrzucają ruch w TCAM.'
        },
        {
          term: 'Ćwiczenia #13–#15: Klasyfikacja i niespodzianki trybów VRF',
          detail: '`ACI Contract Policy Exercise #13` pokazuje awarię mimo sprawnego kontraktu przez zły `pcTag` hosta; `#14` — dlaczego `Excluded` EPG nie sięga `Included` Preferred Group; `#15` — naruszenie audytowe, gdy `VRF-DEV` w `unenforced` przepuszcza wszystko bez kontraktów.'
        },
        {
          term: 'Ćwiczenia #16–#17: Rozdział routingu i polityki oraz luka bezpieczeństwa',
          detail: '`ACI Contract Policy Exercise #16` dowodzi awarii bez `shared` na podsieci konsumenta mimo aktywnego `zoning-rule`; `#17` pokazuje, jak sfałszowany TCP `ACK` z `EPG-APP:8443` przechodzi przez `est` TCAM.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Contract Policy Exercises #09–#13 (Protokół, porty, scope, apply-both i klasyfikacja)',
          detail: [
            '**ACI Contract Policy Exercise #09 — Błędny protokół (`UDP` zamiast `TCP` 5432):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp / sPort=any / dPort=5432 / stateless / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED` (dla ruchu PostgreSQL `TCP/5432`)',
            '- **Technical Why:** TCAM leafa dopasowuje protokół `17 (UDP)`, podczas gdy PostgreSQL używa `6 (TCP)` `dPort=5432`, trafiając na `implicit deny`.',
            '- **Evidence Command:** `show zoning-filter filter <id>` (`prot: udp` zamiast `tcp`)',
            '',
            '**ACI Contract Policy Exercise #10 — Odwrócone porty (`sPort=8443` zamiast `dPort=8443`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=8443 / dPort=any / stateful(est na powrocie) / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** Inżynier wpisał `sFromPort=8443` zamiast `dFromPort=8443`, więc zwykłe żądania klientów (`sPort=ephemeral, dPort=8443`) są odrzucane.',
            '- **Evidence Command:** `moquery -c vzEntry -f \'vz.Entry.dn*"CON-WEB-TO-APP"\'` oraz `show zoning-filter filter <id>`',
            '',
            '**ACI Contract Policy Exercise #11 — Zbyt wąski `context` Scope blokuje usługę między-VRF:**',
            '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395` w `VRF-DEV`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`pcTag 16380` w `VRF-SHARED`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / bi (revFltPorts=yes)`',
            '- **Scope:** `context` (BŁĄD: musi być `global`!)',
            '- **VRF Enforcement:** `VRF-DEV` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** `scope=context` blokuje kompilację `zoning-rule` między `VRF-DEV` a `VRF-SHARED`.',
            '- **Evidence Command:** `moquery -c vzBrCP -f \'vz.BrCP.name=="CON-SHARED-DNS-AD"\'` (`scope: context`)',
            '',
            '**ACI Contract Policy Exercise #12 — Brak `apply-both` (`vzInTerm` bez `vzOutTerm`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / uni (applyBoth=no, tylko vzInTerm)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED` (powrotne `SYN-ACK`/`ACK` z `EPG-APP` -> `EPG-WEB` odrzucone!)',
            '- **Technical Why:** Prosty `SYN` dociera do `EPG-APP`, ale pusty `vzOutTerm` pozostawia powrót `16387 -> 16386` bez reguły `permit`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16386|16387"` (tylko `16386 -> 16387 uni`)',
            '',
            '**ACI Contract Policy Exercise #13 — Poprawny kontrakt przy złej klasyfikacji EPG:**',
            '- **Consumer EPG (`pcTag`):** Host trafił do `EPG-WEB` (`pcTag 16386`) zamiast `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / bi` (tylko dla `16387 -> 16388`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** `CON-APP-TO-DB` jest poprawny, ale serwer `10.102.1.20` na błędnym `vlan-101` dostał `sclass=16386`, który nie ma kontraktu do `16388`.',
            '- **Evidence Command:** `show endpoint ip 10.102.1.20` (`sclass 16386` zamiast `16387`)'
          ].join('\n')
        },
        {
          title: 'ACI Contract Policy Exercises #14–#17 (PrefGrp, Unenforced, Route Leak i TCP ACK-Bypass)',
          detail: [
            '**ACI Contract Policy Exercise #14 — Niespodzianka wykluczenia z Preferred Group:**',
            '- **Consumer EPG (`pcTag`):** `EPG-MONITORING` (`pcTag 16390`, `prefGrMemb: exclude`)',
            '- **Provider EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389`, `prefGrMemb: include`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Brak (błędne poleganie na `Preferred Group`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`, `Preferred Group: enabled`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** Preferred Group dopuszcza ruch wyłącznie między dwiema grupami `Included`; `Excluded` wymagają jawnego kontraktu.',
            '- **Evidence Command:** `moquery -c fvAEPg -f \'fv.AEPg.dn*"TEN-PRODUCTION"\' | egrep "dn|prefGrMemb"`',
            '',
            '**ACI Contract Policy Exercise #15 — Wykrycie Unenforced VRF w audycie:**',
            '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395`)',
            '- **Provider EPG (`pcTag`):** `EPG-DEV-DB` (`pcTag 16399`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Brak (`0` kontraktów!)',
            '- **Scope:** `N/A`',
            '- **VRF Enforcement:** `VRF-DEV` (`pcEnfPref: unenforced` — pozostawione po migracji!)',
            '- **Outcome:** `PERMITTED` (Krytyczne naruszenie bezpieczeństwa!)',
            '- **Technical Why:** `VRF-DEV` (`unenforced`) instaluje `any -> any permit`, otwierając wszystkie porty mimo zera kontraktów.',
            '- **Evidence Command:** `moquery -c fvCtx -f \'fv.Ctx.name=="VRF-DEV"\'` (`pcEnfPref: unenforced`)',
            '',
            '**ACI Contract Policy Exercise #16 — Polityka obecna bez trasowania (`shared` pominięty):**',
            '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395`, `BD-DEV-201` `10.201.1.1/24` bez `shared`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.1/24` `shared,public`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / bi (revFltPorts=yes)`',
            '- **Scope:** `global`',
            '- **VRF Enforcement:** `VRF-DEV` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `DENIED` (awaria przy powrotnym wyszukiwaniu L3!)',
            '- **Technical Why:** `zoning-rule` przepuszcza ruch, lecz `VRF-SHARED` nie ma trasy powrotnej do `10.201.1.0/24` bez flagi `shared` po stronie konsumenta.',
            '- **Evidence Command:** `show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED` (Route not found)',
            '',
            '**ACI Contract Policy Exercise #17 — Wyjątek obejścia przez bezstanowy TCP ACK (`est`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, cel sfałszowanego pakietu)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, przejęty serwer wysyła `sPort=8443, Flags=ACK` bez `SYN`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful=yes (powrót: sPort=8443, tcpFlags=est) / bi`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
            '- **Outcome:** `PERMITTED` (w TCAM leafa mimo braku handshake TCP!)',
            '- **Technical Why:** TCAM leafa sprawdza jedynie bity `ACK`/`RST` (`est`) bez tablicy sesji, przepuszczając sfałszowany `ACK` z `sPort=8443` bez `FW-ALPHA-HA`.',
            '- **Evidence Command:** `show zoning-filter filter 13` (`tcpFlags: est`)'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: weryfikuj łącznie protokół, kierunek portów, `scope`, `applyBoth`, faktyczny `pcTag` (`show endpoint`) oraz trasy `VRF`. Ryzyko operacyjne: pozostawienie `unenforced` VRF (`#15`) lub wiara w ochronę `stateful=yes` przed sfałszowanym `ACK` (`#17`) otwiera ukryte ścieżki ataku.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed naprawą błędów `#09`–`#16` (zwłaszcza przed przełączeniem `#15` na `enforced`) wyeksportuj JSON dzierżawcy oraz przygotuj kontrakty i podsieci `shared`; w razie problemów przywróć `prefGrMemb` lub zapisany JSON `vzBrCP`.'
        }
      ],
      cliTitles: [
        'Skrypt diagnostyczny audytu ćwiczeń #09–#15 w APIC (Simulated evidence)',
        'Weryfikacja na przełączniku leaf dla ćwiczeń #12, #13, #16 i #17 na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zapytania APIC `moquery` i komendy na `Node 111` deterministycznie ujawniają każdą z 9 usterek (`prot: udp`, `sFromPort: 8443`, `scope: context`, `uni` bez powrotu, `sclass 16386`, `prefGrMemb: exclude`, `pcEnfPref: unenforced`, brak `10.201.1.0/24` w `VRF-SHARED` oraz bezstanowy `tcpFlags: est`).',
      comparisonTable: {
        title: 'Macierz klasyfikacji usterek ACI Contract Policy Exercises #09–#17',
        headers: ['Ćwiczenie', 'Przyczyna źródłowa', 'Wynik', 'Główne polecenie weryfikacyjne'],
        rows: [
          ['`#09` Zły protokół', '`prot: udp` zamiast `tcp` `5432`', '`DENIED`', '`show zoning-filter filter <id>`'],
          ['`#10` Zamienione porty', '`sPort=8443` zamiast `dPort=8443`', '`DENIED`', '`moquery -c vzEntry` / `show zoning-filter`'],
          ['`#11` Wąski Scope', '`scope=context` między VRF', '`DENIED`', '`moquery -c vzBrCP` (`scope`)'],
          ['`#12` Brak `apply-both`', 'Tylko `vzInTerm`; `vzOutTerm` pusty', '`DENIED` (powrót)', '`show zoning-rule` (`Dir: uni`)'],
          ['`#13` Błędny `pcTag`', 'Host App trafił do `EPG-WEB` (`16386`)', '`DENIED`', '`show endpoint ip <host>`'],
          ['`#14` PrefGrp Exclude', '`Excluded` EPG -> `Included` EPG', '`DENIED`', '`moquery -c fvAEPg` (`prefGrMemb`)'],
          ['`#15` Unenforced VRF', '`VRF-DEV` `pcEnfPref: unenforced`', '`PERMITTED` (Naruszenie)', '`moquery -c fvCtx` (`pcEnfPref`)'],
          ['`#16` Brak Route Leak', 'Podsieć konsumenta bez `shared`', '`DENIED` (powrót L3)', '`show ip route <cidr> vrf TEN-SHARED:VRF-SHARED`'],
          ['`#17` TCP ACK Bypass', 'Sfałszowany `sPort=8443 ACK` trafia w `est`', '`PERMITTED` (Obejście)', '`show zoning-filter` (`tcpFlags: est`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie widzą pakiety TCP SYN docierające do serwera DB (#09/#12) lub DNS (#16) w tcpdump, ale aplikacja klienta zawiesza się na połączeniu',
          causes: [
            'W `#12` `vzInTerm` przepuścił `SYN`, lecz pusty `vzOutTerm` odrzucił `SYN-ACK` na leafie.',
            'W `#16` `VRF-DEV` dostarczył pakiet do `10.90.0.53`, ale `VRF-SHARED` nie miał trasy `shared` z powrotem do `10.201.1.0/24`.'
          ],
          resolution: [
            'Sprawdź oba kierunki w `show zoning-rule` (`16386->16387` ORAZ `16387->16386`) dla `#12`.',
            'Wykonaj `show ip route <consumer-cidr> vrf TEN-SHARED:VRF-SHARED` dla `#16` i włącz `shared` na `fvSubnet` konsumenta.'
          ]
        },
        {
          symptom: 'Skaner bezpieczeństwa wykrywa nieoczekiwaną osiągalność TCP między EPG-DEV-APP i EPG-DEV-DB mimo zera kontraktów',
          causes: [
            '`VRF-DEV` pozostał w `pcEnfPref: unenforced` (`#15`), albo oba EPG należą do `Preferred Group`.',
            'Lub atakujący na Providerze użył sfałszowanych pakietów `sPort=<service> ACK` wykorzystujących regułę `est` (`#17`).'
          ],
          resolution: [
            'Sprawdź `fvCtx.pcEnfPref` i `vzAny.prefGrMemb` we wszystkich VRF przez `moquery`.',
            'Przełącz `VRF-DEV` na `enforced` z jawnymi kontraktami oraz stosuj PBR do `FW-ALPHA-HA` na krytycznych granicach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W ćwiczeniu #12 (`applyBoth=no` z samym `vzInTerm`) dlaczego `tcpdump` na serwerze Providera widzi przychodzący `SYN`, dając złudne wrażenie sprawnej sieci?',
          a: 'B1-B2: Reguła prosta przepuszcza `SYN` do serwera, więc serwer odpowiada `SYN-ACK`, który natychmiast ginie na leafie z powodu braku reguły powrotnej w `vzOutTerm`. Szczegóły Senior: `show zoning-rule` pokazuje tylko `uni` (`16386 -> 16387`) bez `16387 -> 16386`. Widoczny `SYN` na serwerze przy braku `SYN-ACK` na kliencie wskazuje na `vzOutTerm` lub `revFltPorts=no`. Pytanie uzupełniające: Jak to naprawić? Włączyć `Apply Both Directions` + `Reverse Filter Ports`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W ćwiczeniu #13 kontrakt między `EPG-APP` (`16387`) a `EPG-DB` (`16388`) jest w 100% poprawny — dlaczego serwer aplikacji nadal nie łączy się z bazą?',
          a: 'B1-B2: Ponieważ pakiety serwera zostały na wejściu sklasyfikowane do błędnego EPG (`pcTag`), więc reguła `16387 -> 16388` w ogóle do nich nie pasuje. Szczegóły Senior: Zły VLAN (`vlan-101` zamiast `vlan-102`), nieaktualna grupa portów VMM albo zbyt szeroki `uSeg` oznaczają ramki jako `sclass 16386` (`EPG-WEB`). Zawsze sprawdzaj faktyczne `sclass`/`dclass` przez `show endpoint ip`. Pytanie uzupełniające: Co jeszcze psuje błędny `vlan-101`? Host trafia do niewłaściwego Bridge Domain.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ćwiczenie #17 (TCP ACK-Bypass) pokazuje granicę architektoniczną między TCAM leafa ACI a `FW-ALPHA-HA`?',
          a: 'B1-B2: TCAM leafa nie weryfikuje, czy faktycznie zaszło uzgodnienie 3-way handshake TCP — sprawdza jedynie bity `ACK`/`RST`, podczas gdy `FW-ALPHA-HA` utrzymuje stan sesji. Szczegóły Senior: Reguła powrotna `16387 -> 16386` ze `stateful=yes` żąda tylko `sPort=8443` i `tcpFlags=est`. Przejęty serwer w `EPG-APP` może wysyłać sfałszowane `ACK` z `sPort=8443` wprost do `EPG-WEB`, dopóki ruch nie jest kierowany przez PBR do `FW-ALPHA-HA`. Pytanie uzupełniające: A co z UDP? UDP nie ma flag, więc powrotny `sPort=53` jest całkowicie otwarty.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Porównując ćwiczenia #11, #13 i #16, jaka sekwencja diagnostyczna w dwie minuty oddziela błąd `scope`, błąd klasyfikacji `pcTag` i brak wycieku tras `shared`?',
          a: 'B1-B2: Najpierw sprawdź `show endpoint ip` (`#13`), następnie `show zoning-rule` (`#11`), a na końcu `show ip route vrf` w obu VRF (`#16`). Szczegóły Senior: W `#13` polecenie `show endpoint ip` od razu ujawnia zły `sclass` (`16386` zamiast `16387`). W `#11` w `show zoning-rule` brakuje reguł `16380`, bo `scope=context` zablokował kompilację. W `#16` zarówno `show endpoint`, jak i `show zoning-rule` są poprawne, lecz `show ip route vrf TEN-SHARED:VRF-SHARED` nie zawiera prefiksu konsumenta przez brak flagi `shared`. Pytanie uzupełniające: Które polecenie potwierdza `scope` w APIC? `moquery -c vzBrCP`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Polowanie na błędy w ćwiczeniach #09–#17 przez moquery, show zoning-rule i show endpoint',
        objectives: [
          'Oddzielić błędy konfiguracyjne APIC (`#09`–`#11`, `#14`–`#16`) od błędnej klasyfikacji (`#13`) i bezstanowości sprzętu (`#17`).',
          'Zbudować powtarzalną listę kontrolną audytu dla `fvCtx`, `vzBrCP`, `vzEntry`, `fvSubnet` i `show zoning-rule`.'
        ],
        steps: [
          'Uruchom skrypt `moquery` na APIC, aby zweryfikować `prot`, `sFromPort`/`dFromPort`, `scope`, `prefGrMemb` i `pcEnfPref`.',
          'Na `Node 111` powiąż `show endpoint ip` (`sclass`) z `show zoning-rule` i `show zoning-filter` dla `#12`, `#13` oraz `#17`.',
          'Potwierdź symetryczny wyciek prefiksów między `VRF-DEV` a `VRF-SHARED` poleceniem `show ip route vrf` (`#16`).'
        ]
      }
    }
  );

  // =========================================================================
  // 13. aci5d3-con-exercises-18-to-25-defensive
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-exercises-18-to-25-defensive',
    {
      title: 'ACI Contract Policy Exercises #18–#25: Захисна мікросегментація, Taboo, L3Out та межі NGFW',
      designBrief:
        'Оцініть захисні та межові патерни у ACI Contract Policy Exercises #18–#25: ізоляція Production->OT, Intra-EPG для PCI/R&D, безпечний vzAny DNS, пріоритет Taboo, класифікація L3Out EXTEPG, асиметрія PBR і межа L7 NGFW.',
      overview:
        'На рівні архітектора валідація політик ACI переходить до **захисної сегментації та міжмежового контролю**: ізоляції `TEN-PRODUCTION` від `TEN-OT-MFG` (`#18`), блокування латерального руху всередині PCI/R&D (`#19`), безпечного `vzAny` для DNS (`#20`), пріоритетів `vzTaboo` (`#21`) і мульти-постачальників (`#22`), пасток класифікації L3Out `EXTEPG` (`pcTag 15` проти `16401`) (`#23`), асиметрії PBR Service Graph (`#24`) та межі інспекції L4 проти L7 NGFW на `FW-ALPHA-HA` (`#25`).',
      keyConcepts: [
        {
          term: 'Вправи #18–#20: Жорсткий периметр, латеральний блок і безпечний `vzAny`',
          detail: '`ACI Contract Policy Exercise #18` підтверджує повний барʼєр `EPG-ERP-MFG` -> `EPG-OT-PLC`; `#19` — блокування горизонтального трафіку всередині `uSeg-PCI` через `pcEnfPref=isolated`; `#20` — безпечний `vzAny` Consumer для `CON-SHARED-DNS-AD`.'
        },
        {
          term: 'Вправи #21–#23: Taboo, порядок мульти-постачальників і L3Out `EXTEPG`',
          detail: '`ACI Contract Policy Exercise #21` показує пріоритет `vzTaboo` над широким `permit` (`TCP/8080`); `#22` — детермінований порядок `prio` субʼєктів; `#23` — втрату на Border Leaf при падінні в `pcTag 15` замість `16401`.'
        },
        {
          term: 'Вправи #24–#25: Асиметрія PBR та межа інспекції L7 NGFW',
          detail: '`ACI Contract Policy Exercise #24` показує дроп на `FW-ALPHA-HA` при асиметричному зворотному PBR; `#25` порівнює `PERMITTED` на рівні L4 TCAM із `DENIED` на рівні L7 IPS/DPI фаєрвола.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Contract Policy Exercises #18–#21 (Ізоляція OT, PCI Intra-EPG, безпечний vzAny і Taboo)',
          detail: [
            '**ACI Contract Policy Exercise #18 — Production -> OT захисний базовий рівень:**',
            '- **Consumer EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389` у `VRF-PROD`)',
            '- **Provider EPG (`pcTag`):** `EPG-OT-PLC` (`pcTag 16396` у `VRF-OT`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Відсутній (нуль глобальних контрактів і нуль `shared` підмереж)',
            '- **Scope:** `N/A` (ізольовані `VRF-PROD` та `VRF-OT`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`) / `VRF-OT` (`enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** Окремі таблиці маршрутизації VRF не мають витоку між `10.104.1.0/24` і `10.30.1.0/24`, забезпечуючи повний IT/OT барʼєр.',
            '- **Evidence Command:** `show ip route 10.30.1.0/24 vrf TEN-PRODUCTION:VRF-PROD` та `show zoning-rule scope 2818049 | grep 16396`',
            '',
            '**ACI Contract Policy Exercise #19 — Intra-EPG Isolation для PCI/R&D (`uSeg-PCI`):**',
            '- **Consumer EPG (`pcTag`):** `uSeg-PCI` (`pcTag 16393`, `10.103.1.50`)',
            '- **Provider EPG (`pcTag`):** `uSeg-PCI` (`pcTag 16393`, `10.103.1.51`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `any / intra-EPG implicit (pcEnfPref: isolated)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`), `uSeg-PCI` (`pcEnfPref: isolated`)',
            '- **Outcome:** `DENIED` (горизонтальний трафік усередині `uSeg-PCI` заблоковано, шлюз `10.103.1.1` доступний)',
            '- **Technical Why:** `pcEnfPref: isolated` програмує `16393 -> 16393 deny` у TCAM та PVLAN Isolation на DVS `VCENTER-ALPHA-01`, зупиняючи латеральне поширення SMB/рансомвару.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16393.*16393"` і `moquery -c fvAEPg -f \'fv.AEPg.name=="uSeg-PCI"\'`',
            '',
            '**ACI Contract Policy Exercise #20 — Безпечне споживання спільного DNS через `vzAny`:**',
            '- **Consumer EPG (`pcTag`):** `VRF-PROD/vzAny` (`pcTag 0/any`, через `vzRsAnyToConsIf` -> `CON-SHARED-DNS-AD-IF`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.53`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / stateless(udp), est-rev(tcp) / bi (revFltPorts=yes)`',
            '- **Scope:** `global` (`shared` на `10.90.0.1/24` + підмережі споживачів)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`, `vzAny` лише Consumer) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `PERMITTED` (DNS до `16380`; обмін `EPG-WEB -> EPG-DB` лишається `DENIED`)',
            '- **Technical Why:** `vzAny` виключно як Consumer генерує одне правило `any -> 16380` на фільтр без створення `any -> any` дозволів усередині VRF.',
            '- **Evidence Command:** `moquery -c vzRsAnyToProv -f \'vz.RsAnyToProv.dn*"VRF-PROD"\'` (порожньо) і `show zoning-rule scope 2818049 | grep 16380`',
            '',
            '**ACI Contract Policy Exercise #21 — Взаємодія з явною забороною Taboo (`TABOO-DENY-HTTP-8080`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, `fvRsProtBy: TABOO-DENY-HTTP-8080`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Широкий `tcp / dPort=8000-8999` проти Taboo `tcp / dPort=8080 / deny`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `DENIED` для `TCP/8080` (`TCP/8443` лишається `PERMITTED`)',
            '- **Technical Why:** `vzTaboo` встановлює `src=any -> dst=16387 dPort=8080 action=deny` із вищим пріоритетом у TCAM над стандартними `permit`-контрактами.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387|taboo|deny"`'
          ].join('\n')
        },
        {
          title: 'ACI Contract Policy Exercises #22–#25 (Мульти-постачальники, L3Out EXTEPG, PBR і NGFW)',
          detail: [
            '**ACI Contract Policy Exercise #22 — Пріоритезація контрактів кількох постачальників (`CON` Ordering):**',
            '- **Consumer EPG (`pcTag`):** `EPG-BASTION` (`pcTag 16392`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`) і `EPG-DB` (`pcTag 16388`) із перекривними субʼєктами (`prio=level1` `TCP/22` проти `prio=level2`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=22 / stateful(est на зворотному) / bi` (`prio=level1`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `PERMITTED` (за найвищим пріоритетом `level1`; решта портів `DENIED`)',
            '- **Technical Why:** За збігу кількох контрактів leaf TCAM впорядковує правила детерміновано за `prio` (`level1` > `level2` > `level3` > `default`).',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16392.*16387"` і `moquery -c vzSubj | egrep "dn|prio"`',
            '',
            '**ACI Contract Policy Exercise #23 — Збій контракту споживача L3Out `EXTEPG` (`pcTag 15` проти `16401`):**',
            '- **Consumer EPG (`pcTag`):** Зовнішній клієнт `172.16.40.10` через `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN` `16401`, фактично класифіковано як `pcTag 15`!)',
            '- **Provider EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, `CON-WAN-TO-WEB`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=443 / stateful(est на зворотному) / bi` (на `16401 -> 16386`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** У `EXTEPG-CORP-WAN` підмережа `172.16.0.0/12` не мала прапорця `External Subnets for External EPG` (`import-security`), тож пакет отримав `sclass=15` (`0.0.0.0/0`), що не збігається з `16401 -> 16386`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16401|16386|15"` та `moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"L3OUT-WAN-BGP"\'`',
            '',
            '**ACI Contract Policy Exercise #24 — Асиметричне перенаправлення PBR (`FW-ALPHA-HA`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / dPort=8443 / action=redir (PBR на 10.10.250.10)` без симетричного PBR у зворотному напрямку',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `DENIED` (відкинуто stateful `FW-ALPHA-HA` попри `redir` у leaf TCAM!)',
            '- **Technical Why:** Прямий `SYN` іде на `FW-ALPHA-HA`, а зворотний `SYN-ACK` без PBR іде напряму в leaf-фабриці, через що фаєрвол блокує асиметричну TCP-сесію.',
            '- **Evidence Command:** `show service-graph-pbr-info` / `show zoning-rule scope 2818049 | grep redir` на `Node 111`',
            '',
            '**ACI Contract Policy Exercise #25 — Межа інспекції NGFW (`EPG-APP` -> `EPG-DB` L4 проти L7 SQLi):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / stateful(est на зворотному) / bi`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `PERMITTED` у leaf TCAM (L4 `TCP/5432`), `DENIED` на `FW-ALPHA-HA` NGFW при виявленні L7 SQLi/IPS',
            '- **Technical Why:** Leaf TCAM перевіряє лише L2–L4 заголовки й пропускає будь-який SQL-пейлоуд на `5432`; лише PBR до `FW-ALPHA-HA` забезпечує L7 DPI та захист від інʼєкцій.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387.*16388"` (`permit` vs `redir`)'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте `import-security` на всіх `l3extSubnet` (`#23`), `applyBoth=yes` + Symmetric PBR для `FW-ALPHA-HA` (`#24`) і зони з вимогою L7 IPS (`#25`). Операційний ризик: покладання на `0.0.0.0/0` External EPG (`pcTag 15`) чи асиметричний PBR призводять до тихих втрат на border leaf або фаєрволі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: експортуйте `l3extSubnet`, `vzBrCP` і `vnsSvcRedirectPol` до змін. Якщо асиметрія PBR (`#24`) зриває `EPG-WEB -> EPG-APP`, тимчасово зніміть `vzRsSubjGraphAtt` із `vzSubj` (повернувши прямий L4 `permit`), поки виправляєте симетрію.'
        }
      ],
      cliTitles: [
        'Перевірка захисної ізоляції, Intra-EPG та L3Out EXTEPG Security Subnets на APIC (Simulated evidence)',
        'Перевірка правил PBR redirect, Taboo та мульти-постачальників на Node 111/115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): запити APIC і leaf підтверджують ізоляцію `VRF-OT` (`#18`), `16393 -> 16393 deny` (`#19`), безпечний `vzAny` `any -> 16380` (`#20`), пріоритет `vzTaboo` (`#21`), порядок `prio` (`#22`), `import-security` `16401` проти `15` (`#23`), симетричний `redir` (`#24`) і межу L4 проти L7 (`#25`).',
      comparisonTable: {
        title: 'Захисна і межова матриця ACI Contract Policy Exercises #18–#25',
        headers: ['Вправа', 'Consumer (`pcTag`) -> Provider (`pcTag`)', 'Механізм / Scope / VRF', 'Результат і висновок'],
        rows: [
          ['`#18` Prod -> OT', '`EPG-ERP-MFG (16389)` -> `EPG-OT-PLC (16396)`', 'Без контракту, окремий VRF, `Enforced`', '`DENIED`: Повний L3 і політик-барʼєр IT/OT'],
          ['`#19` PCI Isolation', '`uSeg-PCI (16393)` -> `uSeg-PCI (16393)`', '`pcEnfPref=isolated`, `context`, `Enforced`', '`DENIED`: Зупиняє горизонтальний рух, лишає GW'],
          ['`#20` Safe `vzAny`', '`VRF-PROD/vzAny (0)` -> `EPG-SHARED-DNS-AD (16380)`', '`vzRsAnyToConsIf`, `global`, `Enforced`', '`PERMITTED`: Компактний DNS без відкриття east-west'],
          ['`#21` Taboo Override', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', '`vzTaboo TCP/8080 deny`, `context`, `Enforced`', '`DENIED` (`8080`): Taboo переважає над `8000–8999`'],
          ['`#22` Multi-Provider', '`EPG-BASTION (16392)` -> `EPG-APP (16387)`', 'Subject `prio=level1` vs `level2`, `context`', '`PERMITTED` (`22`): Вищий пріоритет перемагає'],
          ['`#23` L3Out `EXTEPG`', '`EXTEPG (15 vs 16401)` -> `EPG-WEB (16386)`', 'Брак `l3extSubnet` `import-security`, `context`', '`DENIED`: Класифіковано як `pcTag 15` замість `16401`'],
          ['`#24` PBR Asymmetry', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', 'Прямий `redir` без симетричного зворотного PBR', '`DENIED` (`FW-ALPHA-HA`): Асиметричний stateful-дроп'],
          ['`#25` NGFW Boundary', '`EPG-APP (16387)` -> `EPG-DB (16388)`', 'Leaf L4 `TCP/5432` vs NGFW L7 SQLi/IPS', '`PERMITTED` (Leaf L4) / `DENIED` (NGFW L7)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У вправі #23 Border Leaf Node 115 має BGP-маршрут до 172.16.40.0/24 і CON-WAN-TO-WEB привʼязано, але TCP/443 падає на Node 115',
          causes: [
            'Підмережа `172.16.0.0/12` під `EXTEPG-CORP-WAN` має `Export Route Control` без `External Subnets for External EPG` (`import-security`).',
            'Пакети з `172.16.40.10` отримують `sclass=15` (`0.0.0.0/0`) замість `16401`, не збігаючись із `16401 -> 16386`.'
          ],
          resolution: [
            'Перевірте `moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"\'` щодо `import-security` у `scope`.',
            'Переконайтеся, що `show zoning-rule scope 2818049` на `Node 115` містить `16401 -> 16386`.'
          ]
        },
        {
          symptom: 'У вправі #24 увімкнення PBR Service Graph на FW-ALPHA-HA спричиняє таймаут TCP після SYN між EPG-WEB та EPG-APP',
          causes: [
            'PBR `vzRsSubjGraphAtt` прикріпили лише до `vzInTerm`, залишивши зворотний трафік напряму в обхід `FW-ALPHA-HA`.',
            'Або проба доступності `FW-ALPHA-HA` (`10.10.250.10`) не проходить перевірку стану PBR.'
          ],
          resolution: [
            'Перевірте `show zoning-rule scope 2818049` на наявність `action: redir` в **обох** напрямках (`16386->16387` і `16387->16386`).',
            'Перевірте доступність PBR-вузла через `show service-graph-pbr-info` / `show endpoint ip 10.10.250.10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У вправі #23 чому наявність валідного BGP-маршруту на `L3OUT-WAN-BGP` не гарантує отримання `pcTag` для `EXTEPG-CORP-WAN`?',
          a: 'B1-B2: BGP встановлює префікси в RIB VRF для маршрутизації, тоді як класифікація зовнішніх пакетів у `pcTag` відбувається окремо через `External Subnets for External EPG` (`l3extSubnet` `import-security`). Деталі Senior: Без `import-security` на `172.16.0.0/12` border leaf (`Node 115`) класифікує трафік за `0.0.0.0/0` (`pcTag 15`) або відкидає його, навіть якщо `show ip route` зелений. Уточнення: Чи можуть два `EXTEPG` в одному VRF мати `0.0.0.0/0`? Ні, це спричиняє конфлікт валідації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому вправа #24 зазнає невдачі, якщо PBR спрямовує `EPG-WEB -> EPG-APP` на `FW-ALPHA-HA` лише в одному напрямку?',
          a: 'B1-B2: Stateful-фаєрвол `FW-ALPHA-HA` мусить бачити і прямий `SYN`, і зворотний `SYN-ACK/ACK` для відстеження сесії; інакше фаєрвол відкидає потік. Деталі Senior: Якщо PBR налаштований лише на `vzInTerm` (або вимкнений Symmetric PBR), зворотні кадри йдуть безпосередньо між `Node 111` і `Node 113` в обхід `10.10.250.10`, що зриває handshake на фаєрволі. Уточнення: Що забезпечує симетрію для кластера фаєрволів? Symmetric PBR із консистентним хешуванням.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Як архітекторам EuroForge обирати між чистими контрактами ACI (`#01`/`#02`) та PBR на `FW-ALPHA-HA` (`#25`)?',
          a: 'B1-B2: Використовуйте контракти ACI для швидкісної сегментації L2–L4 між довіреними рівнями застосунків, а PBR на `FW-ALPHA-HA` — скрізь, де обовʼязкові L7-інспекція, розшифрування TLS, IPS або справжній stateful-контроль. Деталі Senior: Leaf TCAM обробляє `TCP/8443` і `TCP/5432` на повній швидкості портів без вузького горла, тоді як вхід із WAN, межа OT та PCI-контури потребують `FW-ALPHA-HA` проти SQLi, підроблених `ACK` (`#17`) і неконтрольованого UDP. Уточнення: Чи можуть контракти ACI робити L7 App-ID? Ні, лише L2–L4 заголовки.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'У вправах #21 і #22 як leaf TCAM CloudScale розвʼязує конфлікти між забороною `vzTaboo`, дозволом Subject рівня `level1` та неявною забороною VRF?',
          a: 'B1-B2: Leaf TCAM оцінює правила суворо за апаратним пріоритетом: найвище стоїть `vzTaboo` deny, далі явні Subject контрактів (`level1` > `level2` > `level3` > `default`), і найнижче — неявна заборона VRF. Деталі Senior: Оскільки `vzTaboo` (`TABOO-DENY-HTTP-8080`, `Exercise #21`) займає найвищий рівень пріоритету Taboo (`src=any -> dst=16387 TCP/8080 deny`), навіть `level1` дозвіл на `8000–8999` не перекриє `8080`. Натомість коли два звичайні контракти змагаються за `TCP/22` без Taboo (`Exercise #22`), `prio=level1` перемагає `level2` та `default` до досягнення `implicit deny`. Уточнення: Чи може `level1` контракт перебити `vzTaboo`? Ні, Taboo завжди має вищий пріоритет.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка захисних меж #18–#25, L3Out pcTag та симетрії PBR',
        objectives: [
          'Провести аудит ізоляції `VRF-OT` (`#18`), локауту `uSeg-PCI` (`#19`) і безпеки `vzAny` DNS (`#20`).',
          'Перевірити класифікацію `l3extSubnet` `import-security` (`#23`) та двонаправлені правила `redir` PBR (`#24`).'
        ],
        steps: [
          'Переконайтеся, що `VRF-OT` і `VRF-PROD` не мають спільних маршрутів і глобальних контрактів (`#18`).',
          'Перевірте прапорець `import-security` на `172.16.0.0/12` у `EXTEPG-CORP-WAN` (`pcTag 16401` проти `15`, `#23`).',
          'Виконайте `show zoning-rule scope 2818049 | grep redir` на `Node 111` для перевірки симетричного перенаправлення до `FW-ALPHA-HA` (`#24`).'
        ]
      }
    },
    {
      title: 'ACI Contract Policy Exercises #18–#25: Mikrosegmentacja obronna, Taboo, L3Out i granice NGFW',
      designBrief:
        'Oceń obronne i graniczne wzorce w ACI Contract Policy Exercises #18–#25: izolacja Production->OT, Intra-EPG dla PCI/R&D, bezpieczny vzAny DNS, pierwszeństwo Taboo, klasyfikacja L3Out EXTEPG, asymetria PBR i granica L7 NGFW.',
      overview:
        'Na poziomie architekta walidacja polityk ACI obejmuje **segmentację obronną i kontrolę na granicach stref**: izolację `TEN-PRODUCTION` od `TEN-OT-MFG` (`#18`), blokadę ruchu bocznego w PCI/R&D (`#19`), bezpieczny `vzAny` dla DNS (`#20`), pierwszeństwo `vzTaboo` (`#21`) i wielu dostawców (`#22`), pułapki klasyfikacji L3Out `EXTEPG` (`pcTag 15` vs `16401`) (`#23`), asymetrię PBR Service Graph (`#24`) oraz granicę inspekcji L4 vs L7 NGFW na `FW-ALPHA-HA` (`#25`).',
      keyConcepts: [
        {
          term: 'Ćwiczenia #18–#20: Twardy obwód, blokada boczna i bezpieczny `vzAny`',
          detail: '`ACI Contract Policy Exercise #18` potwierdza pełną barierę `EPG-ERP-MFG` -> `EPG-OT-PLC`; `#19` — blokowanie ruchu peer-to-peer wewnątrz `uSeg-PCI` przez `pcEnfPref=isolated`; `#20` — bezpieczny `vzAny` Consumer dla `CON-SHARED-DNS-AD`.'
        },
        {
          term: 'Ćwiczenia #21–#23: Taboo, kolejność wielu dostawców i L3Out `EXTEPG`',
          detail: '`ACI Contract Policy Exercise #21` pokazuje wyższość `vzTaboo` nad szerokim `permit` (`TCP/8080`); `#22` — deterministyczną kolejność `prio` podmiotów; `#23` — odrzucenie na Border Leaf przy klasyfikacji jako `pcTag 15` zamiast `16401`.'
        },
        {
          term: 'Ćwiczenia #24–#25: Asymetria PBR i granica inspekcji L7 NGFW',
          detail: '`ACI Contract Policy Exercise #24` wskazuje odrzucenie na `FW-ALPHA-HA` przy asymetrycznym powrocie PBR; `#25` zestawia `PERMITTED` w L4 TCAM z `DENIED` w warstwie L7 IPS/DPI zapory.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Contract Policy Exercises #18–#21 (Izolacja OT, PCI Intra-EPG, bezpieczny vzAny i Taboo)',
          detail: [
            '**ACI Contract Policy Exercise #18 — Production -> OT obronna linia bazowa:**',
            '- **Consumer EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389` w `VRF-PROD`)',
            '- **Provider EPG (`pcTag`):** `EPG-OT-PLC` (`pcTag 16396` w `VRF-OT`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Brak (zero globalnych kontraktów i zero podsieci `shared`)',
            '- **Scope:** `N/A` (odizolowane `VRF-PROD` oraz `VRF-OT`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`) / `VRF-OT` (`enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** Osobne tablice routingu VRF nie mają wycieku tras między `10.104.1.0/24` a `10.30.1.0/24`, wymuszając pełną separację IT/OT.',
            '- **Evidence Command:** `show ip route 10.30.1.0/24 vrf TEN-PRODUCTION:VRF-PROD` oraz `show zoning-rule scope 2818049 | grep 16396`',
            '',
            '**ACI Contract Policy Exercise #19 — Intra-EPG Isolation dla PCI/R&D (`uSeg-PCI`):**',
            '- **Consumer EPG (`pcTag`):** `uSeg-PCI` (`pcTag 16393`, `10.103.1.50`)',
            '- **Provider EPG (`pcTag`):** `uSeg-PCI` (`pcTag 16393`, `10.103.1.51`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `any / intra-EPG implicit (pcEnfPref: isolated)`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`), `uSeg-PCI` (`pcEnfPref: isolated`)',
            '- **Outcome:** `DENIED` (ruch boczny w `uSeg-PCI` zablokowany, brama `10.103.1.1` osiągalna)',
            '- **Technical Why:** `pcEnfPref: isolated` instaluje `16393 -> 16393 deny` w TCAM oraz izolację PVLAN na DVS `VCENTER-ALPHA-01`, zatrzymując ruch SMB/ransomware między hostami PCI.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16393.*16393"` i `moquery -c fvAEPg -f \'fv.AEPg.name=="uSeg-PCI"\'`',
            '',
            '**ACI Contract Policy Exercise #20 — Bezpieczne użycie `vzAny` dla współdzielonego DNS:**',
            '- **Consumer EPG (`pcTag`):** `VRF-PROD/vzAny` (`pcTag 0/any`, przez `vzRsAnyToConsIf` -> `CON-SHARED-DNS-AD-IF`)',
            '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.53`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / stateless(udp), est-rev(tcp) / bi (revFltPorts=yes)`',
            '- **Scope:** `global` (`shared` na `10.90.0.1/24` + podsieci konsumentów)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`, `vzAny` wyłącznie Consumer) <-> `VRF-SHARED` (`enforced`)',
            '- **Outcome:** `PERMITTED` (DNS do `16380`; ruch `EPG-WEB -> EPG-DB` pozostaje `DENIED`)',
            '- **Technical Why:** `vzAny` wyłącznie jako Consumer generuje jedną regułę `any -> 16380` na wpis filtru bez tworzenia zezwoleń `any -> any` wewnątrz VRF.',
            '- **Evidence Command:** `moquery -c vzRsAnyToProv -f \'vz.RsAnyToProv.dn*"VRF-PROD"\'` (puste) i `show zoning-rule scope 2818049 | grep 16380`',
            '',
            '**ACI Contract Policy Exercise #21 — Interakcja z jawnym odrzuceniem Taboo (`TABOO-DENY-HTTP-8080`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, `fvRsProtBy: TABOO-DENY-HTTP-8080`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** Szeroki `tcp / dPort=8000-8999` vs Taboo `tcp / dPort=8080 / deny`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `DENIED` dla `TCP/8080` (`TCP/8443` pozostaje `PERMITTED`)',
            '- **Technical Why:** `vzTaboo` programuje `src=any -> dst=16387 dPort=8080 action=deny` z wyższym priorytetem TCAM niż standardowe kontrakty `permit`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387|taboo|deny"`'
          ].join('\n')
        },
        {
          title: 'ACI Contract Policy Exercises #22–#25 (Wielu dostawców, L3Out EXTEPG, PBR i NGFW)',
          detail: [
            '**ACI Contract Policy Exercise #22 — Kolejność priorytetów wielu dostawców (`CON` Ordering):**',
            '- **Consumer EPG (`pcTag`):** `EPG-BASTION` (`pcTag 16392`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`) i `EPG-DB` (`pcTag 16388`) z nakładającymi się podmiotami (`prio=level1` `TCP/22` vs `prio=level2`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=22 / stateful(est na powrocie) / bi` (`prio=level1`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `PERMITTED` (zgodnie z najwyższym priorytetem `level1`; pozostałe porty `DENIED`)',
            '- **Technical Why:** Przy dopasowaniu wielu kontraktów TCAM leafa szereguje reguły deterministycznie według `prio` (`level1` > `level2` > `level3` > `default`).',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16392.*16387"` i `moquery -c vzSubj | egrep "dn|prio"`',
            '',
            '**ACI Contract Policy Exercise #23 — Błąd kontraktu konsumenta L3Out `EXTEPG` (`pcTag 15` vs `16401`):**',
            '- **Consumer EPG (`pcTag`):** Zewnętrzny klient `172.16.40.10` przez `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN` `16401`, faktycznie sklasyfikowany jako `pcTag 15`!)',
            '- **Provider EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, `CON-WAN-TO-WEB`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=443 / stateful(est na powrocie) / bi` (na `16401 -> 16386`)',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `DENIED`',
            '- **Technical Why:** W `EXTEPG-CORP-WAN` podsieć `172.16.0.0/12` nie miała flagi `External Subnets for External EPG` (`import-security`), więc pakiety dostały `sclass=15` (`0.0.0.0/0`), co nie pasuje do `16401 -> 16386`.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16401|16386|15"` oraz `moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"L3OUT-WAN-BGP"\'`',
            '',
            '**ACI Contract Policy Exercise #24 — Asymetryczne przekierowanie PBR (`FW-ALPHA-HA`):**',
            '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
            '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / dPort=8443 / action=redir (PBR do 10.10.250.10)` bez symetrycznego PBR w powrocie',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `DENIED` (odrzucone przez stanowy `FW-ALPHA-HA` mimo `redir` w TCAM leafa!)',
            '- **Technical Why:** Prosty `SYN` trafia do `FW-ALPHA-HA`, a powrotny `SYN-ACK` bez PBR wraca bezpośrednio w fabryce, powodując odrzucenie asymetrycznej sesji przez zaporę.',
            '- **Evidence Command:** `show service-graph-pbr-info` / `show zoning-rule scope 2818049 | grep redir` na `Node 111`',
            '',
            '**ACI Contract Policy Exercise #25 — Granica inspekcji NGFW (`EPG-APP` -> `EPG-DB` L4 vs L7 SQLi):**',
            '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
            '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
            '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / stateful(est na powrocie) / bi`',
            '- **Scope:** `context` (`VRF-PROD`)',
            '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
            '- **Outcome:** `PERMITTED` w TCAM leafa (L4 `TCP/5432`), `DENIED` na `FW-ALPHA-HA` NGFW przy wykryciu L7 SQLi/IPS',
            '- **Technical Why:** TCAM leafa bada wyłącznie nagłówki L2–L4 i przepuszcza dowolny ładunek SQL na `5432`; dopiero PBR do `FW-ALPHA-HA` egzekwuje L7 DPI i ochronę przed atakami.',
            '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387.*16388"` (`permit` vs `redir`)'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj `import-security` na wszystkich `l3extSubnet` (`#23`), `applyBoth=yes` + Symmetric PBR dla `FW-ALPHA-HA` (`#24`) oraz strefy wymagające L7 IPS (`#25`). Ryzyko operacyjne: poleganie na `0.0.0.0/0` External EPG (`pcTag 15`) lub asymetryczny PBR prowadzi do cichych dropów na border leafie lub zaporze.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wyeksportuj `l3extSubnet`, `vzBrCP` oraz `vnsSvcRedirectPol` przed zmianami. Jeśli asymetria PBR (`#24`) zrywa `EPG-WEB -> EPG-APP`, odepnij tymczasowo `vzRsSubjGraphAtt` z `vzSubj` (przywracając bezpośredni L4 `permit`), aż przywrócisz symetrię.'
        }
      ],
      cliTitles: [
        'Weryfikacja izolacji obronnej, Intra-EPG oraz podsieci bezpieczeństwa L3Out EXTEPG w APIC (Simulated evidence)',
        'Sprawdzenie reguł PBR redirect, Taboo i wielu dostawców na Node 111/115 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zapytania APIC i leaf potwierdzają izolację `VRF-OT` (`#18`), `16393 -> 16393 deny` (`#19`), bezpieczny `vzAny` `any -> 16380` (`#20`), pierwszeństwo `vzTaboo` (`#21`), kolejność `prio` (`#22`), `import-security` `16401` vs `15` (`#23`), symetryczny `redir` (`#24`) oraz granicę L4 vs L7 (`#25`).',
      comparisonTable: {
        title: 'Macierz obronna i graniczna ACI Contract Policy Exercises #18–#25',
        headers: ['Ćwiczenie', 'Consumer (`pcTag`) -> Provider (`pcTag`)', 'Mechanizm / Scope / VRF', 'Wynik i lekcja architektoniczna'],
        rows: [
          ['`#18` Prod -> OT', '`EPG-ERP-MFG (16389)` -> `EPG-OT-PLC (16396)`', 'Brak kontraktu, osobny VRF, `Enforced`', '`DENIED`: Pełna separacja L3 i polityk IT/OT'],
          ['`#19` PCI Isolation', '`uSeg-PCI (16393)` -> `uSeg-PCI (16393)`', '`pcEnfPref=isolated`, `context`, `Enforced`', '`DENIED`: Zatrzymuje ruch boczny, zachowuje GW'],
          ['`#20` Safe `vzAny`', '`VRF-PROD/vzAny (0)` -> `EPG-SHARED-DNS-AD (16380)`', '`vzRsAnyToConsIf`, `global`, `Enforced`', '`PERMITTED`: Zwarty DNS bez otwierania east-west'],
          ['`#21` Taboo Override', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', '`vzTaboo TCP/8080 deny`, `context`, `Enforced`', '`DENIED` (`8080`): Taboo wygrywa z `8000–8999`'],
          ['`#22` Multi-Provider', '`EPG-BASTION (16392)` -> `EPG-APP (16387)`', 'Subject `prio=level1` vs `level2`, `context`', '`PERMITTED` (`22`): Wyższy priorytet wygrywa'],
          ['`#23` L3Out `EXTEPG`', '`EXTEPG (15 vs 16401)` -> `EPG-WEB (16386)`', 'Brak `l3extSubnet` `import-security`, `context`', '`DENIED`: Sklasyfikowano jako `pcTag 15` zamiast `16401`'],
          ['`#24` PBR Asymmetry', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', 'Prosty `redir` bez symetrycznego powrotnego PBR', '`DENIED` (`FW-ALPHA-HA`): Asymetryczny drop stanowy'],
          ['`#25` NGFW Boundary', '`EPG-APP (16387)` -> `EPG-DB (16388)`', 'Leaf L4 `TCP/5432` vs NGFW L7 SQLi/IPS', '`PERMITTED` (Leaf L4) / `DENIED` (NGFW L7)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W ćwiczeniu #23 Border Leaf Node 115 ma trasę BGP do 172.16.40.0/24 i podpięty CON-WAN-TO-WEB, lecz TCP/443 ginie na Node 115',
          causes: [
            'Podsieć `172.16.0.0/12` pod `EXTEPG-CORP-WAN` ma `Export Route Control` bez `External Subnets for External EPG` (`import-security`).',
            'Pakiety z `172.16.40.10` otrzymują `sclass=15` (`0.0.0.0/0`) zamiast `16401`, nie pasując do `16401 -> 16386`.'
          ],
          resolution: [
            'Sprawdź `moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"\'` pod kątem `import-security` w `scope`.',
            'Potwierdź, że `show zoning-rule scope 2818049` na `Node 115` zawiera `16401 -> 16386`.'
          ]
        },
        {
          symptom: 'W ćwiczeniu #24 włączenie PBR Service Graph do FW-ALPHA-HA powoduje timeout TCP po SYN między EPG-WEB i EPG-APP',
          causes: [
            'PBR `vzRsSubjGraphAtt` podpięto tylko do `vzInTerm`, przez co ruch powrotny omija `FW-ALPHA-HA` bezpośrednio w fabryce.',
            'Lub sonda dostępności `FW-ALPHA-HA` (`10.10.250.10`) nie przechodzi testu PBR.'
          ],
          resolution: [
            'Sprawdź `show zoning-rule scope 2818049`, potwierdzając `action: redir` w **obu** kierunkach (`16386->16387` i `16387->16386`).',
            'Zweryfikuj osiągalność węzła PBR przez `show service-graph-pbr-info` / `show endpoint ip 10.10.250.10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W ćwiczeniu #23 dlaczego obecność poprawnej trasy BGP na `L3OUT-WAN-BGP` nie gwarantuje nadania `pcTag` dla `EXTEPG-CORP-WAN`?',
          a: 'B1-B2: BGP instaluje prefiksy w RIB VRF dla routingu, podczas gdy klasyfikacja ruchu zewnętrznego do `pcTag` odbywa się osobno przez `External Subnets for External EPG` (`l3extSubnet` `import-security`). Szczegóły Senior: Bez `import-security` na `172.16.0.0/12` border leaf (`Node 115`) klasyfikuje ruch w `0.0.0.0/0` (`pcTag 15`) lub go zrzuca, mimo że `show ip route` jest poprawne. Pytanie uzupełniające: Czy dwa `EXTEPG` w tym samym VRF mogą mieć `0.0.0.0/0`? Nie, powoduje to konflikt walidacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ćwiczenie #24 kończy się niepowodzeniem, gdy PBR kieruje `EPG-WEB -> EPG-APP` do `FW-ALPHA-HA` tylko w jednym kierunku?',
          a: 'B1-B2: Stanowy firewall `FW-ALPHA-HA` musi widzieć zarówno `SYN`, jak i powrotny `SYN-ACK/ACK`, aby śledzić stan TCP; w przeciwnym razie odrzuci przepływ. Szczegóły Senior: Jeśli PBR działa wyłącznie w `vzInTerm` (lub wyłączono Symmetric PBR), ramki powrotne wracają bezpośrednio między `Node 111` i `Node 113` z pominięciem `10.10.250.10`, przerywając handshake na zaporze. Pytanie uzupełniające: Co zapewnia symetrię dla klastra zaporowego? Symmetric PBR ze spójnym hashowaniem.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Jak architekci EuroForge powinni wybierać między natywnymi kontraktami ACI (`#01`/`#02`) a PBR do `FW-ALPHA-HA` (`#25`)?',
          a: 'B1-B2: Stosuj natywne kontrakty ACI do szybkiej segmentacji L2–L4 między zaufanymi warstwami, a PBR do `FW-ALPHA-HA` wszędzie tam, gdzie konieczna jest inspekcja L7, deszyfrowanie TLS, IPS lub pełne śledzenie stanu. Szczegóły Senior: TCAM leafa obsługuje `TCP/8443` i `TCP/5432` z pełną prędkością portów bez wąskich gardeł, podczas gdy wejście z WAN, granice OT i strefy PCI wymagają `FW-ALPHA-HA` przeciwko SQLi, sfałszowanym `ACK` (`#17`) i niekontrolowanemu UDP. Pytanie uzupełniające: Czy kontrakty ACI realizują L7 App-ID? Nie, dopasowują wyłącznie nagłówki L2–L4.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'W ćwiczeniach #21 i #22 w jaki sposób TCAM przełącznika CloudScale rozstrzyga konflikty między blokadą `vzTaboo`, zezwoleniem Subject `level1` i niejawnym odrzuceniem VRF?',
          a: 'B1-B2: TCAM leafa ocenia reguły ściśle według priorytetu sprzętowego: najwyżej stoi `vzTaboo` deny, następnie jawne podmioty kontraktów (`level1` > `level2` > `level3` > `default`), a na samym dole niejawne odrzucenie VRF. Szczegóły Senior: Ponieważ `vzTaboo` (`TABOO-DENY-HTTP-8080`, `Exercise #21`) zajmuje najwyższy poziom priorytetu Taboo (`src=any -> dst=16387 TCP/8080 deny`), nawet zezwolenie `level1` na `8000–8999` nie nadpisze portu `8080`. Z kolei gdy dwa standardowe kontrakty rywalizują o `TCP/22` bez Taboo (`Exercise #22`), `prio=level1` wygrywa z `level2` i `default` zanim ruch dotrze do `implicit deny`. Pytanie uzupełniające: Czy kontrakt `level1` może nadpisać `vzTaboo`? Nie — Taboo zawsze ma pierwszeństwo.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja granic obronnych #18–#25, L3Out pcTag oraz symetrii PBR',
        objectives: [
          'Przeprowadzić audyt izolacji `VRF-OT` (`#18`), blokady `uSeg-PCI` (`#19`) i bezpieczeństwa `vzAny` DNS (`#20`).',
          'Zweryfikować klasyfikację `l3extSubnet` `import-security` (`#23`) oraz dwukierunkowe reguły `redir` PBR (`#24`).'
        ],
        steps: [
          'Potwierdź brak wspólnych tras i globalnych kontraktów między `VRF-OT` a `VRF-PROD` (`#18`).',
          'Sprawdź flagę `import-security` na `172.16.0.0/12` w `EXTEPG-CORP-WAN` (`pcTag 16401` vs `15`, `#23`).',
          'Uruchom `show zoning-rule scope 2818049 | grep redir` na `Node 111`, weryfikując symetryczne przekierowanie do `FW-ALPHA-HA` (`#24`).'
        ]
      }
    }
  );

  // =========================================================================
  // 14. aci5d3-con-intent-vs-deployment-vs-forwarding
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-intent-vs-deployment-vs-forwarding',
    {
      title: 'Розділення створення контракту (APIC MIT), розгортання (Concrete/Policy CAM), класифікації (pcTag) та реального форвардингу',
      designBrief:
        'Побудуйте чотирирівневу методику перевірки, яка розділяє логічний намір APIC (MIT), конкретне розгортання на leaf (actrlRule/Policy CAM), класифікацію pcTag та таблиці форвардингу L2/L3.',
      overview:
        'Коли звʼязок між двома точками в ACI пропадає, початківці багаторазово перевіряють вкладку контракту в GUI (`vzBrCP`), ігноруючи три інші незалежні площини. У Cisco ACI успішна між-EPG доставка пакетів вимагає збігу **чотирьох окремих шарів**: **1) Логічний намір контракту (`APIC MIT`: `vzBrCP`, `fvRsCons`, `fvRsProv`)**, **2) Конкретне розгортання на leaf (`policyelem` -> `actrlRule` / `show zoning-rule` у стані `enabled`)**, **3) Класифікація кінцевих точок (`show endpoint` для `sclass`/`dclass`)** та **4) Маршрутизація й L2/L3-форвардинг (`fvBD` ARP, `show ip route vrf`, iVXLAN TEP)**.',
      keyConcepts: [
        {
          term: 'Шар 1 — Створення контракту / Логічний намір (`APIC MIT`)',
          detail: 'Зберігається на `APIC-ALPHA-01/02/03`. Перевіряє існування `vzBrCP`, правильність `scope`, прапорці `applyBoth`/`revFltPorts`, `vzEntry` та привʼязки `fvRsCons`/`fvRsProv` без fault `F0467`/`F1124`.'
        },
        {
          term: 'Шар 2 — Конкретне розгортання (`policyelem` і Policy CAM)',
          detail: 'Живе на кожному leaf (`Node 111..116`). Навіть за бездоганного Шару 1 Шар 2 лишиться порожнім на `Node 111`, якщо `resImedcy` стоїть у `on-demand` без точок, відсутній `fvRsDomAtt` або вичерпано Policy CAM (`hw_err`).'
        },
        {
          term: 'Шар 3 — Класифікація кінцевих точок (`pcTag` / `sclass` / `dclass`)',
          detail: 'Перевіряється в `epm`/`coop`/`l3ext` (`show endpoint`, `l3extSubnet`). Помилковий VLAN, селектор `uSeg`/`ESG` або `pcTag 15` на L3Out роблять правила Шару 2 невидимими для трафіку!'
        },
        {
          term: 'Шар 4 — Реальне L2/L3 просування (`BD` ARP, VRF RIB та iVXLAN)',
          detail: 'Перевіряється в `arp`, `urib` та IS-IS TEP. Навіть за зелених Шарів 1–3 пакети впадуть, якщо `unicast routing=off`, відсутній `shared` route leak або застарів запис локації MAC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чотирирівневий конвеєр верифікації контрактів ACI',
          detail:
            'Детермінований стек діагностики (`EPG-WEB` -> `EPG-APP` на `Node 113` -> `Node 111`):\n```\n[Layer 1: APIC Logical Intent]       moquery -c vzBrCP / fvRsCons / fvRsProv / faultInst\n       |  (OpFlex push when Domain + Immediacy resolve)\n       v\n[Layer 2: Leaf Concrete CAM]         show zoning-rule scope <vnid> + show zoning-filter\n       |  (Requires valid ingress/egress pcTag match)\n       v\n[Layer 3: Endpoint Classification]   show endpoint ip <src> & <dst> -> verify sclass / dclass\n       |  (Requires valid ARP, BD subnet, VRF RIB, TEP path)\n       v\n[Layer 4: L2/L3 Forwarding Plane]    show ip route vrf <vrf> + show endpoint mac + iVXLAN TEP\n```'
        },
        {
          title: 'Чому «контракт у APIC виглядає правильно» ніколи не доводить проходження трафіку',
          detail: 'APIC GUI показує лише Шар 1 (`uni/...`). Він не доводить, що `Node 113` записав `actrlRule` у Policy CAM (Шар 2), що `10.101.1.10` отримав `sclass 16386` (Шар 3) або що `VRF-SHARED` має зворотний маршрут до `10.101.1.0/24` (Шар 4).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: зафіксуйте IP джерела/призначення, VRF VNID та Node ID вхідного/вихідного leaf до початку 4-шарової діагностики. Операційний ризик: додавання тимчасового `permit any` на Шарі 1 для «лікування» багу Шару 3 або Шару 4 не вирішує інцидент, але залишає критичну діру безпеки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: не залишайте діагностичних контрактів `permit-all` після локалізації дефекту Шару 3/4; експортуйте стан `moquery` до правок і негайно зніміть тимчасові правила після підтвердження всіх чотирьох шарів.'
        }
      ],
      cliTitles: [
        'Перевірка Шарів 1–2: намір на APIC проти конкретного розгортання на leaf (Simulated evidence)',
        'Перевірка Шарів 2–4 на Node 111: zoning-rule, pcTag хостів і маршрут VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Шар 1 підтверджує `CON-WEB-TO-APP` без fault; Шар 2 підтверджує `enabled` правила `zoning-rule` на `Node 111`; Шар 3 — `10.101.1.10` (`sclass 16386`) і `10.102.1.20` (`sclass 16387`); Шар 4 — активні SVI `BD-WEB-101`/`BD-APP-102` і маршрути VRF.',
      comparisonTable: {
        title: 'Чотирирівнева матриця верифікації ACI (Намір / Розгортання / Класифікація / Форвардинг)',
        headers: ['Шар', 'Область / Власник', 'Типовий збій', 'Головна команда доказу'],
        rows: [
          ['1. Намір контракту', 'APIC MIT (`uni/...`)', 'Хибний `scope`, обмін `Prov`/`Cons`, помилка `dPort`', '`moquery -c vzBrCP` / `vzEntry` / `fvRsCons`'],
          ['2. Розгортання на leaf', 'Leaf `policyelem` / TCAM', 'Не спрацював `On-Demand`, немає Domain, TCAM повний', '`show zoning-rule scope <vnid>`'],
          ['3. Класифікація `pcTag`', 'Leaf `epm` / `l3ext` / `uSeg`', 'Чужий VLAN, захоплення `uSeg`, L3Out `pcTag 15`', '`show endpoint ip <ip>` / `l3extSubnet`'],
          ['4. L2/L3 Форвардинг', 'Leaf `urib` / `arp` / iVXLAN', 'Немає `shared` route leak, `unicast routing=off`', '`show ip route vrf` / `show ip int brief`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Шар 1 у APIC на 100% чистий без жодного fault, але show zoning-rule scope 2818049 на Node 113 не містить правил для EPG-WEB (16386)',
          causes: [
            'Шар 2 не розгорнувся на `Node 113`, бо `EPG-WEB` використовує `on-demand` immediacy без активної точки/LLDP/статичного шляху на `Node 113`.',
            'Або в `EPG-WEB` відсутній звʼязок `fvRsDomAtt` із `PHYS-DOM-PROD`.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsDomAtt` і `fvRsPathAtt` під `EPG-WEB` щодо домену й `resImedcy`.',
            'Переведіть immediacy в `immediate` (де доречно) або перевірте `show endpoint vlan 101` на `Node 113`.'
          ]
        },
        {
          symptom: 'Шари 1, 2 і 3 зелені на Node 111 (правила enabled, sclass 16386 і 16387 підтверджено), але пакети між 10.101.1.10 і 10.102.1.20 не проходять',
          causes: [
            'Дефект Шару 4: на `BD-WEB-101` або `BD-APP-102` вимкнено `Unicast Routing` (`unicastRoute: no`), або видалено підмережу `fvSubnet`.',
            'Без `Unicast Routing` та `fvSubnet` leaf не створює SVI BD і підключений маршрут `/24` у `VRF-PROD`.'
          ],
          resolution: [
            'Виконайте `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` і `show ip route vrf TEN-PRODUCTION:VRF-PROD` на `Node 111`.',
            'Увімкніть `unicastRoute: yes` на Bridge Domain і підтвердьте появу SVI Anycast Gateway.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Інженер каже: «Я створив `CON-WEB-TO-APP` у APIC і там нуль fault, тож проблема точно не в політиці ACI». Як спростувати це за 30 секунд?',
          a: 'B1-B2: Відсутність fault у APIC доводить лише коректність Шару 1 (логічний намір), але не доводить програмування TCAM на leaf (Шар 2), правильний `pcTag` кінцевих точок (Шар 3) або маршрутизацію VRF (Шар 4). Деталі Senior: `on-demand` без точок залишає `show zoning-rule` порожнім без жодних fault; інверсія Provider/Consumer не підіймає fault; а `show endpoint` може виявити `sclass 16388` замість `16387`. Уточнення: Яка команда на leaf доводить Шар 2? `show zoning-rule scope <vrf-vnid>`.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між `Resolution Immediacy` та `Deployment Immediacy` під час розгортання політики Шару 2?',
          a: 'B1-B2: `Resolution Immediacy` визначає, коли APIC завантажує політику/VLAN до leaf (`Immediate`, `On-Demand`, `Pre-Provision`), а `Deployment Immediacy` — коли leaf записує їх в апаратний ASIC CAM. Деталі Senior: `resImedcy=on-demand` утримує `policyelem` від завантаження до виявлення хоста по CDP/LLDP/VMM; `instrImedcy=immediate` програмує CAM одразу після привʼязки, не чекаючи першого пакета даних. Для статичних серверів `Immediate`/`Immediate` усуває затримку першого кадра. Уточнення: Чому уникають `Pre-Provision` усюди? Він витрачає TCAM на кожному leaf навіть без кабелів.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому під час діагностики спільних сервісів між VRF потрібно перевіряти Шар 4 (`show ip route vrf`), навіть коли в `show zoning-rule` вже є `PERMIT`?',
          a: 'B1-B2: `zoning-rule` дозволяє лише політику безпеки, але пакетам між VRF досі потрібні маршрути в таблицях RIB обох VRF для пересилання. Деталі Senior: У `TEN-PRODUCTION` <-> `TEN-SHARED` глобальний контракт створює `16380` у TCAM, але якщо на `10.101.1.1/24` відсутній `scope=shared`, у `VRF-SHARED` не буде зворотного маршруту до `10.101.1.0/24`, і відповіді впадуть на Шарі 4. Уточнення: Що ще на Шарі 4 зупиняє звʼязок в одному BD? Вимкнений `unicast routing` або застаріла локація COOP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому регламент змін в ACI має вимагати перевірки Шарів 2–4 на leaf-комутаторах разом із Health Score APIC MIT перед закриттям робіт у продакшні?',
          a: 'B1-B2: Health Score APIC підтверджує лише синтаксис логічного MIT, тоді як реальна доставка залежить від запису Policy CAM, точного `pcTag` точок і збіжності RIB VRF на кожному залученому leaf. Деталі Senior: Під час робіт у `DC-ALPHA` тенант може мати 100% здоровʼя в APIC, поки `on-demand` лишає TCAM `Node 113` порожнім, хибний VLAN садить сервер у `sclass 16386` або брак `shared` рве зворотний маршрут із `VRF-SHARED`. Перевірка `show zoning-rule`, `show endpoint` і `show ip route vrf` ловить тихі чорні діри до запуску застосунків. Уточнення: Чим автоматизувати ці 4-шарові перевірки? Сценаріями Ansible або Python REST/NX-API.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання 4-шарової перевірки ACI від наміру до форвардингу',
        objectives: [
          'Відокремити перевірки APIC MIT від Policy CAM leaf, класифікації `pcTag` і VRF RIB.',
          'Швидко визначати, на якому з чотирьох шарів виникла модельована відмова.'
        ],
        steps: [
          'Виконайте перевірки Шару 1 `moquery` для `CON-WEB-TO-APP` і `fvRsDomAtt` на `APIC-ALPHA-01`.',
          'Виконайте перевірки Шару 2 `show zoning-rule scope 2818049` і `show zoning-filter` на `Node 111`.',
          'Перевірте Шар 3 (`show endpoint ip`) і Шар 4 (`show ip route vrf TEN-PRODUCTION:VRF-PROD`) для повного наскрізного доказу.'
        ]
      }
    },
    {
      title: 'Rozdzielenie tworzenia kontraktu (APIC MIT), wdrożenia (Concrete/Policy CAM), klasyfikacji (pcTag) i faktycznego przekazywania',
      designBrief:
        'Zbuduj czterowarstwową metodykę weryfikacji oddzielającą logiczną intencję APIC (MIT), konkretne wdrożenie na leafie (actrlRule/Policy CAM), klasyfikację pcTag oraz tablice przekazywania L2/L3.',
      overview:
        'Gdy ruch między dwoma punktami w ACI zawodzi, młodsi inżynierowie wielokrotnie sprawdzają zakładkę kontraktu w GUI (`vzBrCP`), ignorując trzy pozostałe niezależne warstwy. W Cisco ACI poprawne dostarczenie pakietów między EPG wymaga zgrania **czterech płaszczyzn**: **1) Logicznej intencji kontraktu (`APIC MIT`: `vzBrCP`, `fvRsCons`, `fvRsProv`)**, **2) Konkretnego wdrożenia na leafie (`policyelem` -> `actrlRule` / `show zoning-rule` w stanie `enabled`)**, **3) Klasyfikacji punktów końcowych (`show endpoint` dla `sclass`/`dclass`)** oraz **4) Osiągalności L2/L3 (`fvBD` ARP, `show ip route vrf`, iVXLAN TEP)**.',
      keyConcepts: [
        {
          term: 'Warstwa 1 — Tworzenie kontraktu / Logiczna intencja (`APIC MIT`)',
          detail: 'Znajduje się w `APIC-ALPHA-01/02/03`. Weryfikuje istnienie `vzBrCP`, poprawny `scope`, flagi `applyBoth`/`revFltPorts`, `vzEntry` oraz dowiązania `fvRsCons`/`fvRsProv` bez błędów `F0467`/`F1124`.'
        },
        {
          term: 'Warstwa 2 — Konkretne wdrożenie (`policyelem` i Policy CAM)',
          detail: 'Działa na każdym leafie (`Node 111..116`). Nawet przy idealnej Warstwie 1 Warstwa 2 pozostanie pusta na `Node 111`, gdy `resImedcy` ma tryb `on-demand` bez hostów, brakuje `fvRsDomAtt` lub wyczerpano Policy CAM (`hw_err`).'
        },
        {
          term: 'Warstwa 3 — Klasyfikacja punktów końcowych (`pcTag` / `sclass` / `dclass`)',
          detail: 'Sprawdzana w tabelach `epm`/`coop`/`l3ext` (`show endpoint`, `l3extSubnet`). Błędny VLAN, selektor `uSeg`/`ESG` lub `pcTag 15` w L3Out powodują, że reguły Warstwy 2 nigdy nie dopasują ruchu!'
        },
        {
          term: 'Warstwa 4 — Faktyczne przekazywanie L2/L3 (`BD` ARP, VRF RIB i iVXLAN)',
          detail: 'Weryfikowana w `arp`, `urib` oraz IS-IS TEP. Nawet przy zielonych Warstwach 1–3 pakiety zginą, gdy `unicast routing=off`, brakuje wycieku tras `shared` lub wpis lokalizacji MAC wygasł.'
        }
      ],
      architectureDetails: [
        {
          title: 'Czteropłaszczyznowy potok weryfikacji kontraktów ACI',
          detail:
            'Deterministyczny stos diagnostyczny (`EPG-WEB` -> `EPG-APP` na `Node 113` -> `Node 111`):\n```\n[Layer 1: APIC Logical Intent]       moquery -c vzBrCP / fvRsCons / fvRsProv / faultInst\n       |  (OpFlex push when Domain + Immediacy resolve)\n       v\n[Layer 2: Leaf Concrete CAM]         show zoning-rule scope <vnid> + show zoning-filter\n       |  (Requires valid ingress/egress pcTag match)\n       v\n[Layer 3: Endpoint Classification]   show endpoint ip <src> & <dst> -> verify sclass / dclass\n       |  (Requires valid ARP, BD subnet, VRF RIB, TEP path)\n       v\n[Layer 4: L2/L3 Forwarding Plane]    show ip route vrf <vrf> + show endpoint mac + iVXLAN TEP\n```'
        },
        {
          title: 'Dlaczego „kontrakt wygląda dobrze w APIC” nigdy nie dowodzi działania ruchu',
          detail: 'Interfejs APIC pokazuje wyłącznie Warstwę 1 (`uni/...`). Nie dowodzi, że `Node 113` wpisał `actrlRule` do Policy CAM (Warstwa 2), że `10.101.1.10` uzyskał `sclass 16386` (Warstwa 3), ani że `VRF-SHARED` posiada trasę powrotną do `10.101.1.0/24` (Warstwa 4).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zanotuj IP źródłowe/docelowe, VNID VRF oraz Node ID leafa wejściowego i wyjściowego przed diagnostyką 4-warstwową. Ryzyko operacyjne: wstawianie tymczasowego `permit any` na Warstwie 1 w celu „naprawy” błędu Warstwy 3 lub 4 nie usuwa awarii, lecz otwiera groźną lukę bezpieczeństwa.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nie pozostawiaj diagnostycznych kontraktów `permit-all` po zlokalizowaniu błędu Warstwy 3/4; zapisz stan `moquery` przed zmianą i natychmiast usuń reguły tymczasowe po potwierdzeniu wszystkich czterech warstw.'
        }
      ],
      cliTitles: [
        'Sprawdzenie Warstw 1–2: intencja w APIC vs konkretne wdrożenie na leafie (Simulated evidence)',
        'Sprawdzenie Warstw 2–4 na Node 111: zoning-rule, pcTag punktów końcowych i trasa VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Warstwa 1 potwierdza `CON-WEB-TO-APP` bez błędów; Warstwa 2 potwierdza `enabled` reguły `zoning-rule` na `Node 111`; Warstwa 3 — `10.101.1.10` (`sclass 16386`) i `10.102.1.20` (`sclass 16387`); Warstwa 4 — aktywne SVI `BD-WEB-101`/`BD-APP-102` oraz trasy VRF.',
      comparisonTable: {
        title: 'Czteropłaszczyznowa macierz weryfikacji ACI (Intencja / Wdrożenie / Klasyfikacja / Przekazywanie)',
        headers: ['Warstwa', 'Zakres / Właściciel', 'Typowa usterka', 'Główne polecenie dowodowe'],
        rows: [
          ['1. Intencja kontraktu', 'APIC MIT (`uni/...`)', 'Błędny `scope`, zamiana `Prov`/`Cons`, literówka `dPort`', '`moquery -c vzBrCP` / `vzEntry` / `fvRsCons`'],
          ['2. Wdrożenie na leafie', 'Leaf `policyelem` / TCAM', 'Brak wyzwalacza `On-Demand`, brak Domain, pełny TCAM', '`show zoning-rule scope <vnid>`'],
          ['3. Klasyfikacja `pcTag`', 'Leaf `epm` / `l3ext` / `uSeg`', 'Zły VLAN, przechwycenie `uSeg`, L3Out `pcTag 15`', '`show endpoint ip <ip>` / `l3extSubnet`'],
          ['4. Przekazywanie L2/L3', 'Leaf `urib` / `arp` / iVXLAN', 'Brak wycieku tras `shared`, `unicast routing=off`', '`show ip route vrf` / `show ip int brief`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Warstwa 1 w APIC jest w 100% czysta bez żadnego błędu, lecz show zoning-rule scope 2818049 na Node 113 nie ma żadnych reguł dla EPG-WEB (16386)',
          causes: [
            'Warstwa 2 nie została wdrożona na `Node 113`, ponieważ `EPG-WEB` korzysta z `on-demand` immediacy bez aktywnego hosta/LLDP/ścieżki statycznej na `Node 113`.',
            'Lub w `EPG-WEB` brakuje dowiązania `fvRsDomAtt` do `PHYS-DOM-PROD`.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvRsDomAtt` i `fvRsPathAtt` pod `EPG-WEB` pod kątem domeny i `resImedcy`.',
            'Przestaw immediacy na `immediate` (tam gdzie to zasadne) lub zweryfikuj uczenie punktów przez `show endpoint vlan 101` na `Node 113`.'
          ]
        },
        {
          symptom: 'Warstwy 1, 2 i 3 są poprawne na Node 111 (reguły enabled, sclass 16386 i 16387 potwierdzone), lecz pakiety między 10.101.1.10 i 10.102.1.20 nadal nie przechodzą',
          causes: [
            'Błąd Warstwy 4: `BD-WEB-101` lub `BD-APP-102` ma wyłączone `Unicast Routing` (`unicastRoute: no`) albo usunięto podsieć `fvSubnet`.',
            'Bez `Unicast Routing` i `fvSubnet` leaf nie instaluje SVI BD ani trasy podłączonej `/24` w `VRF-PROD`.'
          ],
          resolution: [
            'Uruchom `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` oraz `show ip route vrf TEN-PRODUCTION:VRF-PROD` na `Node 111`.',
            'Włącz ponownie `unicastRoute: yes` na Bridge Domain i potwierdź przywrócenie SVI Anycast Gateway.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Inżynier twierdzi: „Utworzyłem `CON-WEB-TO-APP` w APIC i nie ma żadnych błędów, więc to na pewno nie wina polityki ACI”. Jak obalić to w 30 sekund?',
          a: 'B1-B2: Brak błędów w APIC dowodzi wyłącznie poprawności składniowej Warstwy 1 (intencji logicznej), a nie zaprogramowania TCAM na leafie (Warstwa 2), właściwego `pcTag` punktów końcowych (Warstwa 3) ani trasowania VRF (Warstwa 4). Szczegóły Senior: `on-demand` bez hostów pozostawia `show zoning-rule` puste bez żadnego faultu; zamiana Provider/Consumer nie generuje faultu; a `show endpoint` może ujawnić `sclass 16388` zamiast `16387`. Pytanie uzupełniające: Jakie polecenie na leafie dowodzi Warstwy 2? `show zoning-rule scope <vrf-vnid>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `Resolution Immediacy` a `Deployment Immediacy` przy wdrażaniu polityki Warstwy 2?',
          a: 'B1-B2: `Resolution Immediacy` steruje momentem pobrania polityki/VLAN przez leaf z APIC (`Immediate`, `On-Demand`, `Pre-Provision`), natomiast `Deployment Immediacy` — momentem wpisania reguł do sprzętowego CAM w układzie ASIC. Szczegóły Senior: `resImedcy=on-demand` wstrzymuje pobieranie przez `policyelem` do wykrycia punktu przez CDP/LLDP/VMM; `instrImedcy=immediate` programuje CAM od razu po rozwiązaniu portu zamiast czekać na pierwszy pakiet danych. Dla serwerów statycznych `Immediate`/`Immediate` eliminuje opóźnienie pierwszego pakietu. Pytanie uzupełniające: Dlaczego nie używać wszędzie `Pre-Provision`? Zużywa TCAM na wszystkich leafach nawet bez okablowania.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego przy usługach współdzielonych między VRF należy sprawdzać Warstwę 4 (`show ip route vrf`) nawet po zobaczeniu `PERMIT` w `show zoning-rule`?',
          a: 'B1-B2: `zoning-rule` zatwierdza wyłącznie politykę bezpieczeństwa — ruch między VRF nadal wymaga wyciekłych tras w tablicach RIB obu VRF do faktycznego przekazania pakietów. Szczegóły Senior: W relacji `TEN-PRODUCTION` <-> `TEN-SHARED` globalny kontrakt programuje reguły `16380` w TCAM, lecz brak `scope=shared` na `10.101.1.1/24` pozostawia `VRF-SHARED` bez trasy powrotnej do `10.101.1.0/24`, powodując odrzucenie w Warstwie 4. Pytanie uzupełniające: Co jeszcze w Warstwie 4 blokuje ruch w jednym BD? Wyłączony `unicast routing` lub nieaktualna lokalizacja COOP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego bramki zarządzania zmianą w ACI powinny wymagać weryfikacji Warstw 2–4 na leafach obok wskaźników Health Score APIC MIT przed zamknięciem okna serwisowego?',
          a: 'B1-B2: Health Score APIC potwierdza wyłącznie składnię logicznego MIT, natomiast rzeczywiste przekazywanie zależy od wpisów Policy CAM, poprawnej klasyfikacji `pcTag` oraz zbieżności RIB VRF na każdym użytym leafie. Szczegóły Senior: Podczas wdrożeń w `DC-ALPHA` dzierżawca może świecić na 100% w APIC, podczas gdy `on-demand` pozostawia TCAM na `Node 113` pusty, zły VLAN wrzuca serwer do `sclass 16386`, a brak flagi `shared` zrywa trasę powrotną z `VRF-SHARED`. Odbiór przez `show zoning-rule`, `show endpoint` i `show ip route vrf` wykrywa ciche czarne dziury przed startem aplikacji. Pytanie uzupełniające: Czym zautomatyzować te kontrole? Zestawem testów Ansible lub Python REST/NX-API.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja 4-warstwowej procedury weryfikacji ACI od intencji do przekazywania',
        objectives: [
          'Oddzielić kontrolę APIC MIT od Policy CAM leafa, klasyfikacji `pcTag` i VRF RIB.',
          'Błyskawicznie izolować, na której z czterech warstw następuje symulowana usterka.'
        ],
        steps: [
          'Uruchom polecenia `moquery` Warstwy 1 dla `CON-WEB-TO-APP` i `fvRsDomAtt` na `APIC-ALPHA-01`.',
          'Wykonaj polecenia Warstwy 2 (`show zoning-rule scope 2818049` i `show zoning-filter`) na `Node 111`.',
          'Zweryfikuj Warstwę 3 (`show endpoint ip`) oraz Warstwę 4 (`show ip route vrf TEN-PRODUCTION:VRF-PROD`), zamykając pełny dowód end-to-end.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. aci5d3-con-troubleshooting-silent-drops
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-con-troubleshooting-silent-drops',
    {
      title: 'Діагностика тихих скидань контрактів (show zoning-rule, show zoning-filter, ELAM, лічильники drop та аудит небажаних обходів)',
      designBrief:
        'Виконуйте апаратну криміналістику втрат пакетів на leaf CloudScale за допомогою ELAM, лічильників відкидань контрактів, show zoning-rule/filter та аудиту небажаних обходів політик.',
      overview:
        'Комутатори ACI leaf відкидають заборонені пакети в ASIC Policy CAM безшумно, не пишучи syslog, якщо не активовано `log` або лічильники. Щоб остаточно довести, що пакет зрізано через **`SECURITY_GROUP_DENY` (контрактний TCAM)**, а не маршрутизацію чи MTU, інженери поєднують **лічильники `actrlRule` / `policy-mgr`**, **`show zoning-rule` / `show zoning-filter`** і **CloudScale ELAM (`elam` у `vsh_lc`)**. Не менш важливим є регулярний аудит зворотного ризику — **ненавмисних обходів контрактів** через `unenforced` VRF, зайві `Preferred Group`, `vzAny` Provider і `0.0.0.0/0` L3Out.',
      keyConcepts: [
        {
          term: 'Апаратні лічильники втрат (`actrlRule` Hits і `policy-mgr`)',
          detail: 'Кожен запис `zoning-rule` (разом із `any -> any implicit deny` `4098`) веде лічильник збігів ASIC, доступний через `moquery -c actrlRule`; тимчасова директива `directives=log` на тестовому фільтрі пише 5-кортежі в `acllog`.'
        },
        {
          term: 'CloudScale ELAM (`trigger init` -> `report`) для криміналістики контрактів',
          detail: 'Коли в активному VRF лічильники шумлять, **ELAM** у `vsh_lc` перехоплює конкретний пакет в ASIC і показує точні **`sclass`**, **`dclass`**, **VRF VNID**, біт **`DP`** і вектор втрати (`SECURITY_GROUP_DENY` проти `UC_L3_MISS`).'
        },
        {
          term: 'Вибір вхідного або вихідного leaf для ELAM (`DP=1` проти `DP=0`)',
          detail: 'Спершу запускайте ELAM на **вхідному leaf** (`Node 113`): якщо `DP=1` і `SECURITY_GROUP_DENY`, відкинув він. Якщо на `Node 113` `DP=0` (пакет пішов на spine proxy без `dclass`), запускайте ELAM на **вихідному leaf** (`Node 111`), де й спрацює TCAM!'
        },
        {
          term: 'Контрольний перелік аудиту небажаних обходів (Security Governance)',
          detail: 'Періодично перевіряйте: 1) `fvCtx.pcEnfPref == "unenforced"`, 2) зайві EPG у `Preferred Group`, 3) привʼязки `vzAny` Provider (`vzRsAnyToProv`), 4) фільтри `prot=unspecified` / `dFromPort=unspecified`, 5) широкі контракти на `0.0.0.0/0` (`pcTag 15`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Наскрізне дерево рішень для криміналістики тихих втрат і обходів',
          detail:
            'Тріаж на leaf CloudScale (`Node 113` Ingress -> `Node 111` Egress):\n```\n[Symptom: TCP SYN from 10.101.1.10 -> 10.102.1.20:8443 Fails]\n  1) Run show endpoint ip 10.101.1.10 & 10.102.1.20 -> Confirm sclass=16386, dclass=16387\n  2) Run show zoning-rule scope 2818049 | grep 16386 -> Confirm Rule ID & operSt=enabled\n  3) Run CloudScale ELAM on Ingress Leaf (Node 113, vsh_lc):\n     - Drop Vector = SECURITY_GROUP_DENY -> Check Rule ID / FilterID / flags (est/proto/port)!\n     - Drop Vector = NONE & DP=0 (to Spine) -> Run ELAM on Egress Leaf (Node 111)!\n     - Drop Vector = NONE & DP=1 -> Not a contract drop! Check egress port/MTU/OS firewall!\n```'
        },
        {
          title: 'Безпечне використання `directives=log` та лічильників `Contract Drop`',
          detail: 'Умикаючи `directives=log` для діагностичного фільтра, обмежуйте фільтр конкретним `/32` або тестовим портом і знімайте `log` одразу після захоплення, щоб не перевантажити черги CPU комутатора (`CoPP`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди звужуйте тригери ELAM (`src_ip`, `dst_ip`) у `vsh_lc` і вимикайте `directives=log` після збору доказів. Операційний ризик: запуск невідфільтрованого `permit ip any any log` на навантаженому продакшн-leaf перевантажить CPU супервізора та викличе втрати CoPP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зафіксуйте `moquery` для `vzRsSubjFiltAtt` перед увімкненням `directives=log`. Після завершення криміналістики очистьте `directives=""`, скиньте ELAM (`trigger reset`) і застосуйте чисте виправлення через APIC із попереднім `configSnapshot`.'
        }
      ],
      cliTitles: [
        'Захоплення CloudScale ELAM для тихої втрати контракту на Node 113 (Simulated evidence)',
        'Скрипт аудиту безпеки на виявлення небажаних обходів політик на APIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): звіт `vsh_lc` ELAM на `Node 113` показує точні `sclass`, `dclass`, `rw_vrf`, біт `DP` і вектор `SECURITY_GROUP_DENY` при відкиданні в TCAM; аудит APIC виявляє будь-які `unenforced` VRF, `vzRsAnyToProv` та `prot=="unspecified"`.',
      comparisonTable: {
        title: 'Порівняння інструментів криміналістики контрактів та аудиту в ACI',
        headers: ['Інструмент діагностики', 'Що саме доводить', 'Найкращий сценарій', 'Операційне застереження'],
        rows: [
          ['`show zoning-rule` / `zoning-filter`', 'Наявність правила TCAM і стан `operSt`', 'Первинний пошук відсутніх/інвертованих правил', 'Показує таблицю правил, а не конкретний пакет'],
          ['`actrlRule` / `acllog` (`directives=log`)', 'Живі лічильники збігів і 5-кортежі в логах', 'Перевірка спрацювання `4201` проти `implicit deny`', 'Вузько обмежуйте `log` для захисту CPU CoPP'],
          ['CloudScale `ELAM` (`vsh_lc`)', 'Точні `sclass`/`dclass`, біт `DP` і вектор дропу', 'Остаточний доказ на рівні одного пакета', 'Перевірте вихідний leaf, якщо на вході `DP=0`'],
          ['Аудит обходів APIC (`moquery`)', 'Виявляє `unenforced`, `vzRsAnyToProv`, `prot=unspecified`', 'Регулярний zero-trust аудит безпеки', 'Перевіряйте `Preferred Group` разом із `fvCtx`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ELAM на вхідному leaf Node 113 показує нуль втрат SECURITY_GROUP_DENY для 10.101.1.10 -> 10.102.1.20:8443, але пакет не доходить до VM на Node 111',
          causes: [
            'Вхідний ELAM показує `DP=0` (`Policy Applied = 0`), бо `Node 113` не знав `dclass` для `10.102.1.20` і відправив пакет через spine proxy на `Node 111`.',
            'Унаслідок цього `Node 111` (вихідний leaf) виконав пошук у Policy CAM і відкинув пакет за `SECURITY_GROUP_DENY`!'
          ],
          resolution: [
            'Перевірте біт `DP` (`pol_applied`) у звіті вхідного ELAM на `Node 113`.',
            'За `DP=0` запустіть ELAM на вихідному leaf `Node 111` (перевіряючи внутрішній заголовок iVXLAN) і `show zoning-rule` на `Node 111`.'
          ]
        },
        {
          symptom: 'Сканер комплаєнсу фіксує неавторизований TCP/22 від EXTEPG-CORP-WAN до EPG-DB попри контракт CON-WAN-TO-WEB лише на TCP/443 до EPG-WEB',
          causes: [
            'У `VRF-PROD` залишилась забута привʼязка `vzAny` Provider (`vzRsAnyToProv`), або активний `Preferred Group` / `unenforced` обхід.',
            'Або старий контракт із `prot=unspecified` (`default`) був прикріплений до `EPG-DB`.'
          ],
          resolution: [
            'Виконайте аудит APIC (`moquery -c fvCtx`, `vzRsAnyToProv`, `vzEntry prot=="unspecified"`) і `show zoning-rule scope 2818049 | grep 16388`.',
            'Відстежте проблемний `Rule ID` через `moquery -c actrlRule` на leaf і зніміть зайву привʼязку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому запуск ELAM лише на вхідному leaf може ввести в оману інженера під час пошуку тихого скидання контракту?',
          a: 'B1-B2: Коли вхідний leaf не знає `pcTag` отримувача (`dclass`), він виставляє `DP=0` і перекладає перевірку контракту на вихідний leaf — тож вхідний ELAM покаже чисте проходження перед самою втратою на виході. Деталі Senior: Якщо `10.102.1.20` відсутній у локальному кеші чи COOP на `Node 113`, пакет іде на spine proxy з `sclass=16386, DP=0`. Лише ELAM і `show zoning-rule` на вихідному `Node 111` зафіксують `SECURITY_GROUP_DENY`. Уточнення: Яке поле ELAM вказує на це? Біт iVXLAN `DP` / `Policy Applied`.',
          difficulty: 'Expert'
        },
        {
          q: 'Як відстежити несподіване правило `permit` у `show zoning-rule` на `Node 111` назад до конкретного контракту (`vzBrCP`) на APIC?',
          a: 'B1-B2: Запитайте `actrlRule` на leaf за його `Rule ID`, або зіставте `SrcEPG`, `DstEPG` та `FilterID` із привʼязками `fvRsCons`/`fvRsProv` на APIC. Деталі Senior: На leaf команда `moquery -c actrlRule -f \'actrl.Rule.id=="4201"\'` розкриває `ruleName`, `fltId`, `sPcTag`, `dPcTag` і батьківський контракт (`tn-TEN-PRODUCTION/brc-...`), дозволяючи хірургічно вилучити хибну привʼязку. Уточнення: Що перевіряти, якщо `SrcEPG` і `DstEPG` дорівнюють `any`? `vzAny` або `VRF unenforced`.',
          difficulty: 'Senior'
        },
        {
          q: 'Які пʼять перевірок мають входити до кожного автоматизованого аудиту контрактів ACI в EuroForge?',
          a: 'B1-B2: Пошук `unenforced` VRF, небажаних учасників `Preferred Group`, привʼязок `vzAny` Provider, фільтрів `prot=unspecified` та широкого `0.0.0.0/0` L3Out `pcTag 15`. Деталі Senior: Усі пʼять станів тихо руйнують zero-trust сегментацію без жодних APIC fault (`unenforced` відкриває весь VRF, `vzAny` Provider виставляє L3Out, `prot=unspecified` відкриває всі порти, `pcTag 15` поглинає зовнішні префікси). Регулярні `moquery`-асерти в CI/CD блокують дрейф конфігурації. Уточнення: Чи слід також позначати `stateful=yes` на UDP? Так, для оцінки PBR на межах довіри.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'При ввімкненні `directives=log` на діагностичному `vzRsSubjFiltAtt` для фіксації тихих втрат який запобіжник CoPP захищає control plane leaf від перевантаження?',
          a: 'B1-B2: Додавайте `directives=log` виключно до вузького тестового фільтра під конкретний `/32` IP або точний порт і знімайте `log` одразу після збору прикладу — ніколи не вмикайте `log` на широкі або високошвидкісні продакшн-правила. Деталі Senior: Пакети зі збігом `directives=log` копіюються в CPU супервізора leaf (процес `acllog`) під обмеженням `CoPP`. Логування масового трафіку `TCP/8443` чи `TCP/5432` переповнює черги `acllog` і маскує реальні втрати, тоді як точкові `/32` або `ELAM` дають точні `sclass`/`dclass` без навантаження на CPU. Уточнення: Де переглядати логи ACL на leaf? Через `show logging ip access-list internal` або Operational Logs у APIC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Апаратна криміналістика втрат через ELAM та аудит обходів Zero-Trust',
        objectives: [
          'Використовувати тригери CloudScale ELAM і `show zoning-rule` для розрізнення `SECURITY_GROUP_DENY` від неконтрактних втрат.',
          'Виконати аудит APIC на пошук `unenforced` VRF, `vzAny` Provider і фільтрів `prot=unspecified`.'
        ],
        steps: [
          'Зніміть базовий `show zoning-rule scope 2818049` та лічильники `actrlRule` на `Node 113`.',
          'Складіть точковий тригер ELAM у `vsh_lc` (`src_ip 10.101.1.10`, `dst_ip 10.102.1.20`) та знайдіть поля `sclass`, `dclass`, `DP` і вектор втрати.',
          'Запустіть 3-командний аудит обходів APIC по `TEN-PRODUCTION`, `TEN-DEVELOPMENT` і `TEN-SHARED` та усуньте знайдені ризики.'
        ]
      }
    },
    {
      title: 'Diagnostyka cichych odrzuceń kontraktów (show zoning-rule, show zoning-filter, ELAM, liczniki drop i audyt niezamierzonych obejść)',
      designBrief:
        'Przeprowadź sprzętową analizę śledczą odrzuceń pakietów na leafach CloudScale za pomocą ELAM, liczników odrzuceń kontraktów, show zoning-rule/filter oraz audytu niezamierzonych obejść polityk.',
      overview:
        'Przełączniki leaf ACI odrzucają niedozwolone pakiety w ASIC Policy CAM po cichu, bez komunikatów syslog, dopóki nie włączy się dyrektywy `log` lub nie sprawdzi liczników. Aby jednoznacznie udowodnić, czy pakiet został odrzucony przez **`SECURITY_GROUP_DENY` (TCAM kontraktu)**, czy przez routing lub MTU, inżynierowie łączą **liczniki `actrlRule` / `policy-mgr`**, **`show zoning-rule` / `show zoning-filter`** oraz **CloudScale ELAM (`elam` w `vsh_lc`)**. Równie ważny jest okresowy audyt odwrotnego zagrożenia — **niezamierzonych obejść kontraktów** przez `unenforced` VRF, nadmiarowe `Preferred Group`, `vzAny` Provider oraz `0.0.0.0/0` L3Out.',
      keyConcepts: [
        {
          term: 'Sprzętowe liczniki odrzuceń (`actrlRule` Hits i `policy-mgr`)',
          detail: 'Każdy wpis `zoning-rule` (łącznie z `any -> any implicit deny` `4098`) posiada licznik trafień w ASIC dostępny przez `moquery -c actrlRule`; tymczasowa dyrektywa `directives=log` na filtrze testowym zapisuje 5-krotki w `acllog`.'
        },
        {
          term: 'CloudScale ELAM (`trigger init` -> `report`) w śledztwie kontraktowym',
          detail: 'Gdy w ruchliwym VRF liczniki są zaszumione, **ELAM** w `vsh_lc` przechwytuje pojedynczy pakiet w układzie ASIC i raportuje dokładne **`sclass`**, **`dclass`**, **VRF VNID**, bit **`DP`** oraz wektor odrzucenia (`SECURITY_GROUP_DENY` vs `UC_L3_MISS`).'
        },
        {
          term: 'Wybór wejściowego lub wyjściowego leafa dla ELAM (`DP=1` vs `DP=0`)',
          detail: 'Zawsze uruchamiaj ELAM najpierw na **wejściowym leafie** (`Node 113`): jeśli raport wskazuje `DP=1` i `SECURITY_GROUP_DENY`, to on odrzucił ruch. Jeśli `Node 113` pokazuje `DP=0` (pakiet poszedł do proxy spine bez `dclass`), uruchom ELAM na **wyjściowym leafie** (`Node 111`), gdzie zadziała TCAM!'
        },
        {
          term: 'Lista kontrolna audytu niezamierzonych obejść (Security Governance)',
          detail: 'Okresowo sprawdzaj: 1) `fvCtx.pcEnfPref == "unenforced"`, 2) niechciane EPG w `Preferred Group`, 3) dowiązania `vzAny` Provider (`vzRsAnyToProv`), 4) filtry `prot=unspecified` / `dFromPort=unspecified`, 5) szerokie kontrakty na `0.0.0.0/0` (`pcTag 15`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompletne drzewo decyzyjne analizy śledczej cichych odrzuceń i obejść',
          detail:
            'Triaging na leafie CloudScale (`Node 113` Ingress -> `Node 111` Egress):\n```\n[Symptom: TCP SYN from 10.101.1.10 -> 10.102.1.20:8443 Fails]\n  1) Run show endpoint ip 10.101.1.10 & 10.102.1.20 -> Confirm sclass=16386, dclass=16387\n  2) Run show zoning-rule scope 2818049 | grep 16386 -> Confirm Rule ID & operSt=enabled\n  3) Run CloudScale ELAM on Ingress Leaf (Node 113, vsh_lc):\n     - Drop Vector = SECURITY_GROUP_DENY -> Check Rule ID / FilterID / flags (est/proto/port)!\n     - Drop Vector = NONE & DP=0 (to Spine) -> Run ELAM on Egress Leaf (Node 111)!\n     - Drop Vector = NONE & DP=1 -> Not a contract drop! Check egress port/MTU/OS firewall!\n```'
        },
        {
          title: 'Bezpieczne używanie `directives=log` i liczników `Contract Drop`',
          detail: 'Włączając `directives=log` na filtrze diagnostycznym, ograniczaj filtr do konkretnego `/32` lub portu testowego i wyłącz `log` natychmiast po przechwyceniu danych, aby nie przeciążyć kolejki CPU przełącznika (`CoPP`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze precyzyjnie zawężaj wyzwalacze ELAM (`src_ip`, `dst_ip`) w `vsh_lc` i wyłączaj `directives=log` po zebraniu dowodów. Ryzyko operacyjne: uruchomienie niefiltrowanego `permit ip any any log` na obciążonym leafie produkcyjnym zaleje CPU nadzorcy i wywoła odrzucenia CoPP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz stan `moquery` dla `vzRsSubjFiltAtt` przed włączeniem `directives=log`. Po zakończeniu diagnostyki wyczyść `directives=""`, zresetuj ELAM (`trigger reset`) i wdróż właściwą poprawkę przez APIC z wcześniejszym `configSnapshot`.'
        }
      ],
      cliTitles: [
        'Przechwytywanie CloudScale ELAM dla cichego odrzucenia kontraktu na Node 113 (Simulated evidence)',
        'Skrypt audytu bezpieczeństwa wykrywający niezamierzone obejścia polityk w APIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): raport `vsh_lc` ELAM na `Node 113` pokazuje dokładne `sclass`, `dclass`, `rw_vrf`, bit `DP` oraz wektor `SECURITY_GROUP_DENY` przy odrzuceniu w TCAM; skrypt audytu APIC wykrywa wszelkie `unenforced` VRF, `vzRsAnyToProv` oraz filtry `prot=="unspecified"`.',
      comparisonTable: {
        title: 'Porównanie narzędzi śledczych i audytowych kontraktów w ACI',
        headers: ['Narzędzie diagnostyczne', 'Co dokładnie dowodzi', 'Najlepszy scenariusz', 'Ostrzeżenie operacyjne'],
        rows: [
          ['`show zoning-rule` / `zoning-filter`', 'Obecność reguły TCAM i stan `operSt`', 'Pierwsza linia wykrywania brakujących/odwróconych reguł', 'Pokazuje tablicę reguł, a nie pojedynczy pakiet'],
          ['`actrlRule` / `acllog` (`directives=log`)', 'Liczniki trafień na żywo i 5-krotki w logach', 'Potwierdzenie trafienia `4201` vs `implicit deny`', 'Wąsko filtruj `log`, aby chronić CPU CoPP'],
          ['CloudScale `ELAM` (`vsh_lc`)', 'Dokładne `sclass`/`dclass`, bit `DP` i powód dropu', 'Ostateczny dowód na poziomie pojedynczego pakietu', 'Sprawdź wyjściowy leaf, gdy na wejściu `DP=0`'],
          ['Audyt obejść APIC (`moquery`)', 'Wykrywa `unenforced`, `vzRsAnyToProv`, `prot=unspecified`', 'Cykliczne audyty zgodności zero-trust', 'Sprawdzaj `Preferred Group` równolegle z `fvCtx`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ELAM na wejściowym leafie Node 113 nie wykazuje odrzuceń SECURITY_GROUP_DENY dla 10.101.1.10 -> 10.102.1.20:8443, mimo to pakiet nie dociera do VM na Node 111',
          causes: [
            'Wejściowy ELAM pokazuje `DP=0` (`Policy Applied = 0`), gdyż `Node 113` nie znał `dclass` dla `10.102.1.20` i wysłał pakiet przez proxy spine do `Node 111`.',
            'W konsekwencji `Node 111` (wyjściowy leaf) wykonał wyszukiwanie w Policy CAM i odrzucił pakiet z powodem `SECURITY_GROUP_DENY`!'
          ],
          resolution: [
            'Sprawdź bit `DP` (`pol_applied`) w raporcie ELAM na `Node 113`.',
            'Gdy `DP=0`, uruchom ELAM na wyjściowym leafie `Node 111` (dopasowując wewnętrzny nagłówek iVXLAN) oraz `show zoning-rule` na `Node 111`.'
          ]
        },
        {
          symptom: 'Skaner zgodności wykrywa nieautoryzowany ruch TCP/22 z EXTEPG-CORP-WAN do EPG-DB mimo kontraktu CON-WAN-TO-WEB wyłącznie na TCP/443 do EPG-WEB',
          causes: [
            'W `VRF-PROD` pozostało zapomniane dowiązanie `vzAny` Provider (`vzRsAnyToProv`) lub aktywne obejście `Preferred Group` / `unenforced`.',
            'Alternatywnie stary kontrakt z `prot=unspecified` (`default`) został przypisany do `EPG-DB`.'
          ],
          resolution: [
            'Uruchom audyt APIC (`moquery -c fvCtx`, `vzRsAnyToProv`, `vzEntry prot=="unspecified"`) oraz `show zoning-rule scope 2818049 | grep 16388`.',
            'Wyśledź wadliwy `Rule ID` przez `moquery -c actrlRule` na leafie i usuń nadmiarowe powiązanie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego uruchomienie ELAM wyłącznie na wejściowym leafie może zmylić inżyniera szukającego cichego odrzucenia kontraktu?',
          a: 'B1-B2: Ponieważ gdy wejściowy leaf nie zna `pcTag` odbiorcy (`dclass`), ustawia `DP=0` i przekazuje egzekwowanie kontraktu do wyjściowego leafa — więc wejściowy ELAM wykaże czyste przekazanie tuż przed odrzuceniem na wyjściu. Szczegóły Senior: Jeśli `10.102.1.20` nie ma w lokalnej tablicy ani pamięci COOP na `Node 113`, pakiet trafia do proxy spine z `sclass=16386, DP=0`. Dopiero ELAM i `show zoning-rule` na wyjściowym `Node 111` ujawnią `SECURITY_GROUP_DENY`. Pytanie uzupełniające: Które pole ELAM o tym informuje? Bit iVXLAN `DP` / `Policy Applied`.',
          difficulty: 'Expert'
        },
        {
          q: 'Jak powiązać nieoczekiwaną regułę `permit` z `show zoning-rule` na `Node 111` z konkretnym kontraktem (`vzBrCP`) w APIC?',
          a: 'B1-B2: Odpytaj `actrlRule` na leafie po jego `Rule ID` lub dopasuj `SrcEPG`, `DstEPG` i `FilterID` do dowiązań `fvRsCons`/`fvRsProv` w APIC. Szczegóły Senior: Na leafie `moquery -c actrlRule -f \'actrl.Rule.id=="4201"\'` ujawnia `ruleName`, `fltId`, `sPcTag`, `dPcTag` i nazwę kontraktu źródłowego (`tn-TEN-PRODUCTION/brc-...`), pozwalając precyzyjnie usunąć błędne dowiązanie. Pytanie uzupełniające: Co sprawdzić, gdy `SrcEPG` i `DstEPG` wynoszą `any`? `vzAny` lub `VRF unenforced`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie pięć kontroli powinno znaleźć się w każdym automatycznym audycie kontraktów ACI w EuroForge?',
          a: 'B1-B2: Wykrywanie `unenforced` VRF, niechcianych członków `Preferred Group`, dowiązań `vzAny` Provider, filtrów `prot=unspecified` oraz szerokich kontraktów na `0.0.0.0/0` L3Out `pcTag 15`. Szczegóły Senior: Wszystkie pięć konfiguracji po cichu rozszczelnia segmentację zero-trust bez generowania jakichkolwiek błędów APIC (`unenforced` otwiera cały VRF, `vzAny` Provider wystawia L3Out, `prot=unspecified` otwiera wszystkie porty, `pcTag 15` przejmuje ruch zewnętrzny). Cykliczne asercje `moquery` w CI/CD wychwytują dryf przed audytorami. Pytanie uzupełniające: Czy oznaczać też `stateful=yes` na UDP? Tak, do przeglądu PBR na granicach zaufania.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Po włączeniu `directives=log` na diagnostycznym `vzRsSubjFiltAtt` w celu uchwycenia cichych odrzuceń jakie zabezpieczenie CoPP chroni control plane leafa przed przeciążeniem?',
          a: 'B1-B2: Podpinaj `directives=log` wyłącznie do wąskiego filtra testowego dopasowującego konkretny adres `/32` lub dokładny port usługi i usuwaj dyrektywę `log` natychmiast po zebraniu próbki — nigdy nie włączaj `log` na regułach `any` ani w szybkim ruchu produkcyjnym. Szczegóły Senior: Pakiety pasujące do `directives=log` są kopiowane do CPU nadzorcy leafa (proces `acllog`) w ramach limitów `CoPP`. Logowanie masowego ruchu `TCP/8443` lub `TCP/5432` przepełnia kolejki `acllog`, natomiast zawężony `/32` albo `ELAM` ujawnia `sclass`/`dclass` bez obciążania CPU. Pytanie uzupełniające: Gdzie sprawdzić logi ACL na leafie? Poleceniem `show logging ip access-list internal` lub w Operational Logs w APIC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Sprzętowa analiza śledcza ELAM i audyt obejść Zero-Trust',
        objectives: [
          'Wykorzystać wyzwalacze CloudScale ELAM oraz `show zoning-rule` do odróżnienia `SECURITY_GROUP_DENY` od odrzuceń pozapolitykowych.',
          'Przeprowadzić audyt APIC wykrywający `unenforced` VRF, `vzAny` Provider i filtry `prot=unspecified`.'
        ],
        steps: [
          'Zapisz bazowe `show zoning-rule scope 2818049` oraz liczniki `actrlRule` na `Node 113`.',
          'Zbuduj zawężony wyzwalacz ELAM w `vsh_lc` (`src_ip 10.101.1.10`, `dst_ip 10.102.1.20`) i odszukaj pola `sclass`, `dclass`, `DP` oraz wektor odrzucenia.',
          'Wykonaj 3-poleceniowy audyt obejść APIC w `TEN-PRODUCTION`, `TEN-DEVELOPMENT` i `TEN-SHARED`, a następnie usuń wykryte ryzyka.'
        ]
      }
    }
  );
})();
