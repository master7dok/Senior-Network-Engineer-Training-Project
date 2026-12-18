// Localized Batch 5A Cisco Catalyst 9000 Hardware, ASICs & Platform Internals (1 category, 2 subcategories, 10 topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, hardware SKUs, protocol names, and industry acronyms remain strictly in English.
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

  for (const vendorId of ['cisco']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // CATEGORY UNDER cisco (1)
  // =========================================================================
  regCat(
    'cisco',
    'cisco-hw-forwarding',
    {
      name: 'Апаратна архітектура Catalyst 9000, ASIC та внутрішні механізми платформи',
      summary:
        'Шасі та стекова апаратна архітектура Catalyst 9200/9300/9400/9500/9600, конвеєри пересилання UADP 2.0/3.0 проти Silicon One Q200, ізоляція памʼяті CAM/TCAM/FIB/SDM, перевантаження буферів/черг, CoPP/перенаправлення на CPU (punt) та розмежування апаратних і маршрутних збоїв.'
    },
    {
      name: 'Architektura sprzętowa Catalyst 9000, układy ASIC i mechanika platformy',
      summary:
        'Architektura sprzętowa obudów i stosów Catalyst 9200/9300/9400/9500/9600, potoki przekazywania UADP 2.0/3.0 vs Silicon One Q200, izolacja pamięci CAM/TCAM/FIB/SDM, przeciążenia buforów i kolejek, CoPP/przekierowania do CPU (punt) oraz rozdzielanie awarii sprzętowych od błędów routingu.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES UNDER cisco-hw-forwarding (2)
  // =========================================================================
  regSub(
    'cisco',
    'cat9k-hardware-models',
    {
      name: 'Апаратна архітектура Catalyst 9200–9600 та планування заміни',
      summary:
        'Ролі за SKU, модульні проти фіксованих аплінків, фабрики шасі/слотів/SUP, пропускна здатність стеків, ліміти StackPower проти PSU та межі міграції платформ.'
    },
    {
      name: 'Architektura sprzętowa Catalyst 9200–9600 i planowanie wymiany',
      summary:
        'Role poszczególnych SKU, uplink modułowy vs stały, magistrale obudów/slotów/SUP, przepustowości stosów, ograniczenia StackPower vs PSU oraz granice migracji platform.'
    }
  );

  regSub(
    'cisco',
    'cat9k-forwarding-cpu',
    {
      name: 'Конвеєри ASIC, TCAM, буфери, CoPP та апаратна ізоляція',
      summary:
        'Проходження пакета в кремнії, планування ємності CEF/CAM/TCAM/SDM, вихідні буфери VoQ та мікросплески, punt-потоки на площину керування й відокремлення помилок маршрутизації від несправностей Layer 1 або ASIC.'
    },
    {
      name: 'Potoki ASIC, TCAM, bufory, CoPP i izolacja sprzętowa',
      summary:
        'Ścieżka pakietu w układzie krzemowym, planowanie pojemności CEF/CAM/TCAM/SDM, kolejki wyjściowe VoQ i mikroimpulsy, mechanizmy punt do płaszczyzny sterowania oraz oddzielanie błędów routingu od usterek Layer 1 lub ASIC.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 1: CATALYST 9200-9600 HARDWARE ARCHITECTURE & REPLACEMENT PLANNING
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. c9k-hw-c9200-architecture
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-hw-c9200-architecture',
    {
      title: 'Архітектура Catalyst 9200 проти 9200L та 9200CX, межі стекування й планування заміни',
      designBrief:
        'Розрізняйте апаратні межі Catalyst 9200, 9200L і 9200CX на базі UADP 2.0 Mini — модульні проти фіксованих аплінків, заборону змішування StackWise-160 та StackWise-80, змінні FRU-вентилятори проти фіксованих, бюджети PoE+ і режим Install лише з холодним перезавантаженням.',
      overview:
        'Хоча комутатори Catalyst 9200, 9200L і компактні безвентиляторні 9200CX побудовані на єдиній SoC UADP 2.0 Mini та працюють під уніфікованими образами IOS-XE 17.x, ставлення до них як до взаємозамінного резерву для філій або шаф доступу призводить до дорогих затримок RMA та аварійних простоїв. Модульні моделі C9200 підтримують мережеві модулі C9200-NM, StackWise-160 і два змінні вентилятори FRU, тоді як C9200L обмежений фіксованими аплінками, StackWise-80 та незмінними внутрішніми вентиляторами, а C9200CX повністю позбавлений апаратного стекування й слотів C9200-NM. Архітектори також мають планувати межі PoE+ для одного чи двох PSU, дотримуватися сумісності сімейств PWR-C5 і PWR-C6 та закладати вікна повного холодного перезавантаження, оскільки xFSU й ISSU на UADP 2.0 Mini не підтримуються.',
      keyConcepts: [
        {
          term: 'Архітектура SoC UADP 2.0 Mini',
          detail:
            'Однокристальна UADP 2.0 Mini інтегрує програмований конвеєр пересилання та ARM CPU площини керування в одному корпусі, знижуючи вартість і енергоспоживання для філіальних і периферійних шаф, але обмежуючи обсяг TCAM, масштаб маршрутів і глибину буферів порівняно з повноцінною UADP 2.0/3.0 на Catalyst 9300/9500.'
        },
        {
          term: 'Модульні аплінки C9200-NM проти фіксованих C9200L / C9200CX',
          detail:
            'Стандартні комутатори C9200 приймають модулі гарячої заміни (`C9200-NM-4G`, `C9200-NM-4X` 4x10G, `C9200-NM-2Y` 2x25G, `C9200-NM-2Q` 2x40G). `C9200L` постачається з розпаяними фіксованими аплінками (4x1G, 4x10G або 2x25G/40G залежно від PID), а безвентиляторний компактний `C9200CX` має фіксовані фронтальні аплінки 1G/10G без жодного слота `C9200-NM`.'
        },
        {
          term: 'StackWise-160 проти StackWise-80 та заборона змішаних стеків',
          detail:
            '`C9200` використовує `C9200-STACK-KIT` для кільцевого стеку на 160 Gbps (`StackWise-160`, макс. 8 учасників), тоді як `C9200L` використовує `C9200L-STACK-KIT` на 80 Gbps (`StackWise-80`, макс. 8 учасників). Змішування `C9200` і `C9200L` в одному фізичному стеку суворо не підтримується, а `C9200CX` узагалі не має стекової шини.'
        },
        {
          term: 'FRU-вентилятори (`C9200`) проти фіксованих (`C9200L`) і сімейства PSU',
          detail:
            '`C9200` оснащується двома змінними в полі вентиляторами FRU (`C9200-FAN=`) та блоками живлення `PWR-C6` (`125W`/`600W`/`1000W` AC, `715W` DC), тоді як `C9200L` має два фіксовані внутрішні вентилятори (вихід вентилятора з ладу вимагає RMA всього шасі) і блоки живлення `PWR-C5`. Жодна з цих платформ не підтримує Cisco StackPower.'
        },
        {
          term: 'Масштабування бюджету PoE+ та режим Install лише з холодним перезавантаженням',
          detail:
            'Стандартні моделі PoE+ (`24P`/`48P`) масштабуються до `370W` або `740W` PoE+ (і до `1440W` на високощільних `48PXG` mGig SKU з двома PSU по 1KW) залежно від режиму резервування живлення (`combined` проти `redundant`). Усі варіанти 9200 працюють у режимі `Install` (`packages.conf`) для охайного життєвого циклу flash, але не підтримують ані `ISSU`, ані `xFSU` — кожне оновлення ОС виконує повне холодне перезавантаження.'
        }
      ],
      architectureDetails: [
        'Передумови: перед розгортанням шафи Catalyst 9200/9200L або заміною RMA перевірте точну відповідність PID (`C9200` проти `C9200L` проти `C9200CX`), збіг ліцензій Network Essentials/Advantage, однакове покоління адаптерів/кабелів `STACK-KIT` (`STACK-T4`) та ідентичність образу IOS-XE 17.x у режимі Install на всіх учасниках стеку.',
        'Обмеження платформи: максимум 8 комутаторів у стеку StackWise-160 або StackWise-80; нульовий розподіл живлення StackPower між учасниками; відсутність швидкого перезавантаження `xFSU`/`ISSU` на UADP 2.0 Mini; `C9200CX` працює виключно автономно (без стекової шини та слотів розширення `C9200-NM`). Повне навантаження 48P PoE+ потребує двох PSU по `1000W` або нерезервованої сумарної ємності для досягнення `740W`–`1440W` зі збереженням виживаності N+1.',
        'Попередження про операційний ризик: відправка запасного `C9200L` для заміни несправного учасника стеку `C9200` залишає шафу ізольованою, оскільки змішані стеки `C9200` + `C9200L` не обʼєднуються, а наявні модулі аплінку `C9200-NM` фізично не встановлюються в `C9200L`. Аналогічно, брак резерву N+1 за PSU призводить до миттєвого відключення точок доступу/камер у разі збою одного PSU.',
        'Детермінований відкат: зніміть базові копії `show running-config`, `show switch` і `flash:packages.conf` перед змінами. При збої оновлення в режимі Install виконайте відкат через `install rollback to committed` або завантажте попередній зафіксований знімок `packages.conf`; під час RMA учасника стеку попередньо підготуйте слот під точний PID (`switch <n> provision <PID>`) та за потреби встановіть назад справний оригінал або ідентичний резерв перед збереженням конфігурації.'
      ],
      cliTitles: [
        'Базове налаштування стеку Catalyst 9200, резервування PSU та режиму Install',
        'Апаратна інвентаризація, стан кільця стеку, охолодження FRU та змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show switch` підтверджує стан `Ready` усіх учасників `C9200-48P` із детермінованими пріоритетами `15/14/1`, `show switch stack-ports summary` підтверджує справність двонапрямного кільця `StackWise-160` (`OK`), `show platform` засвідчує `C9200-NM-4X`, пару `PWR-C6-1KWAC` і модуль FRU `C9200-FAN` у стані `ok`, а `show version` показує режим `INSTALL` із завантаженням `packages.conf`.',
      comparisonTable: {
        title: 'Апаратне порівняння Catalyst 9200, 9200L та 9200CX',
        headers: ['Апаратний атрибут', 'Catalyst 9200 (модульний)', 'Catalyst 9200L (фіксований)', 'Catalyst 9200CX (компактний)'],
        rows: [
          ['Кремній ASIC', 'UADP 2.0 Mini (інтегрований CPU)', 'UADP 2.0 Mini (інтегрований CPU)', 'UADP 2.0 Mini (інтегрований CPU)'],
          ['Архітектура аплінків', 'Модульний `C9200-NM-4G/4X/2Y/2Q`', 'Фіксований вбудований 1G/10G/25G/40G', 'Фіксований фронтальний 1G/10G (без слота NM)'],
          ['Апаратне стекування', 'StackWise-160 (160 Gbps, макс. 8)', 'StackWise-80 (80 Gbps, макс. 8)', 'Не підтримується (лише standalone)'],
          ['Архітектура вентиляторів', '2x змінні FRU вентилятори (`C9200-FAN`)', '2x фіксовані внутрішні вентилятори (не FRU)', 'Безвентиляторне конвекційне охолодження'],
          ['Сімейство PSU та StackPower', '`PWR-C6` подвійний FRU; без StackPower', '`PWR-C5` подвійний FRU; без StackPower', 'Внутрішній/зовнішній PSU за SKU; без StackPower'],
          ['Режим оновлення', 'Install mode (лише холодне перезавантаження)', 'Install mode (лише холодне перезавантаження)', 'Install mode (лише холодне перезавантаження)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Аварійний RMA `C9200L-48P-4X`, увімкнений із підключеним `C9200-STACK-KIT`, не приєднується до наявного стеку `C9200-48P` у шафі й завантажується ізольовано',
          causes: [
            'Catalyst 9200 (`StackWise-160`) і Catalyst 9200L (`StackWise-80`) використовують несумісні стекові адаптери та швидкості, і Cisco забороняє змішані стеки C9200 + C9200L.',
            'Зарезервований PID слота (`switch 3 provision C9200-48P`) не збігається з апаратним PID підключеного `C9200L`.'
          ],
          resolution: [
            'Перед відправкою резервного обладнання перевіряйте точні PID шасі через `show inventory` та `show switch`.',
            'Замініть пристрій на відповідний модульний `C9200-48P` (сумісний із `C9200-STACK-KIT` і модулем `C9200-NM-*`) або тимчасово розгорніть `C9200L` виключно як автономний комутатор з аплінком для екстреного відновлення.'
          ]
        },
        {
          symptom:
            '`show environment fan` на комутаторі шафи `C9200L-24P-4G` фіксує критичну тривогу `FAN FAULTY`, а потік повітря з одного боку слабкий',
          causes: [
            'Один із двох незмінних внутрішніх фіксованих вентиляторів шасі `C9200L` зазнав механічної несправності або заклинив від пилу.'
          ],
          resolution: [
            'Перевірте `show environment all` і `show logging | include FAN|TEMP`, щоб оцінити залишковий тепловий запас (один уцілілий внутрішній вентилятор запобігає миттєвому вимкненню за помірної температури приміщення).',
            'Оскільки вентилятори `C9200L` жорстко вбудовані в корпус (на відміну від FRU-модулів `C9200-FAN` у модульному `C9200`), заплануйте повну заміну шасі за RMA під час найближчого вікна обслуговування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst 9200L ніколи не може слугувати прямою RMA-заміною всередині стеку Catalyst 9200 StackWise-160, навіть якщо кількість портів і версія IOS-XE збігаються?',
          a: 'Модульні моделі Catalyst 9200 використовують StackWise-160 (`C9200-STACK-KIT`), тоді як моделі Catalyst 9200L із фіксованими аплінками працюють на StackWise-80 (`C9200L-STACK-KIT`). Апаратура Cisco та менеджер стеку IOS-XE суворо забороняють змішування C9200 + C9200L в одному стеку, а модулі аплінку `C9200-NM` не підходять до шасі C9200L.',
          difficulty: 'Senior'
        },
        {
          q: 'На які компроміси апаратної відмовостійкості ви погоджуєтеся, закуповуючи Catalyst 9200L замість модульного Catalyst 9200 для віддаленої шафи IDF?',
          a: 'Окрім зменшення пропускної здатності кільця стеку вдвічі (`80 Gbps` проти `160 Gbps`) і втрати гнучкості заміни модульних аплінків (`C9200-NM`), `C9200L` має фіксовані внутрішні вентилятори замість змінних у полі модулів `C9200-FAN`. Збій вентилятора на `C9200` усувається гарячою заміною за 2 хвилини, а на `C9200L` потребує повної заміни шасі за RMA та простою шафи.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому плани обслуговування Catalyst 9200/9200L/9200CX мають закладати повне вікно перезавантаження площини даних 5–10 хвилин замість очікування субсекундного оновлення xFSU?',
          a: 'Сімейство Catalyst 9200 працює на кристалі UADP 2.0 Mini SoC, який не підтримує Extended Fast Software Upgrade (`xFSU`) та `ISSU`. Навіть у режимі `Install` (`packages.conf`) кожне оновлення релізу IOS-XE виконує одночасне холодне перезавантаження всіх учасників стеку.',
          difficulty: 'Principal'
        },
        {
          q: 'Де Catalyst 9200CX органічно вписується в архітектуру кампусу й які два архітектурні припущення ламаються, якщо інженер поводиться з ним як із мініатюрним C9200?',
          a: 'Безвентиляторний `C9200CX` оптимальний для чутливих до шуму відкритих офісів, переговорних кімнат або лікарняних палат, де потрібні 8–12 мідних портів PoE+ без вентиляторів. Ставлення до нього як до міні-`C9200` одразу ламається на двох апаратних обмеженнях: `C9200CX` не має жодного апаратного стекового порту (кожен блок є окремою площиною керування) і не має жодного слота модульного аплінку `C9200-NM`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит сумісності стеку сімейства Catalyst 9200, інвентаризації FRU та запасу PoE',
        objectives: [
          'Перевірити готовність завантаження `packages.conf` у режимі `Install` і стан кільця стеку між учасниками C9200.',
          'Змоделювати втрату одного PSU проти навантаження PoE+ 740W/1440W для підтвердження виживаності N+1.'
        ],
        steps: [
          'Виконайте `show switch`, `show switch stack-ports summary` і `show platform` на стеку C9200, щоб звірити відповідність PID, стан кільця `StackWise-160` та FRU-компоненти `C9200-FAN`/`PWR-C6`.',
          'Перегляньте `show power inline` і `show environment power all`, розрахувавши доступну потужність PoE+ у разі відмови PSU `P1`.',
          'Перевірте, що `show version` звітує режим `INSTALL`, а `show boot` вказує на `flash:packages.conf` перед підготовкою оновлення до IOS-XE 17.15.'
        ]
      }
    },
    {
      title: 'Architektura Catalyst 9200 vs 9200L vs 9200CX, granice stosowania i planowanie wymiany',
      designBrief:
        'Rozróżniaj sprzętowe granice Catalyst 9200, 9200L i 9200CX opartych na UADP 2.0 Mini — uplinki modułowe vs stałe, zakaz mieszania StackWise-160 ze StackWise-80, wentylatory FRU vs niewymienne, budżety PoE+ oraz tryb Install wyłącznie z zimnym restartem.',
      overview:
        'Choć przełączniki Catalyst 9200, 9200L i kompaktowe bezwentylatorowe 9200CX dzielą układ SoC UADP 2.0 Mini i uruchamiają ujednolicone obrazy IOS-XE 17.x, traktowanie ich jako wymiennych zapasów dla oddziałów czy szaf dostępowych powoduje kosztowne opóźnienia RMA i przestoje awaryjne. Modułowe modele C9200 obsługują karty sieciowe C9200-NM, StackWise-160 i dwa wentylatory FRU, natomiast C9200L ma wlutowane stałe uplinki, StackWise-80 i niewymienne wentylatory wewnętrzne — a C9200CX całkowicie pomija sprzętowe stosowanie i zatokę C9200-NM. Architekci muszą też bilansować limity PoE+ dla jednego lub dwóch zasilaczy, pilnować zgodności rodzin PWR-C5 vs PWR-C6 i planować okna pełnego zimnego restartu, ponieważ xFSU i ISSU nie są obsługiwane na UADP 2.0 Mini.',
      keyConcepts: [
        {
          term: 'Architektura SoC UADP 2.0 Mini',
          detail:
            'Jednoukładowy SoC UADP 2.0 Mini integruje programowalny potok przekazywania oraz procesor ARM płaszczyzny sterowania w jednej obudowie, obniżając koszt i pobór mocy w szafach brzegowych i oddziałowych, przy jednoczesnym ograniczeniu TCAM, skali tras i głębokości buforów względem pełnego UADP 2.0/3.0 w Catalyst 9300/9500.'
        },
        {
          term: 'Modułowe uplinki C9200-NM vs stałe uplinki C9200L / C9200CX',
          detail:
            'Standardowe przełączniki C9200 przyjmują wymieniane na gorąco moduły uplink (`C9200-NM-4G`, `C9200-NM-4X` 4x10G, `C9200-NM-2Y` 2x25G, `C9200-NM-2Q` 2x40G). `C9200L` ma wlutowane stałe uplinki (4x1G, 4x10G lub 2x25G/40G zależnie od PID), a bezwentylatorowy kompaktowy `C9200CX` oferuje stałe porty przednie 1G/10G bez zatoki `C9200-NM`.'
        },
        {
          term: 'StackWise-160 vs StackWise-80 i zakaz stosów mieszanych',
          detail:
            '`C9200` wykorzystuje `C9200-STACK-KIT` dla pierścienia stosu 160 Gbps (`StackWise-160`, maks. 8 jednostek), natomiast `C9200L` korzysta z `C9200L-STACK-KIT` dla 80 Gbps (`StackWise-80`, maks. 8 jednostek). Mieszanie `C9200` i `C9200L` w jednym stosie fizycznym jest bezwzględnie nieobsługiwane, a `C9200CX` w ogóle nie posiada magistrali stosu.'
        },
        {
          term: 'Wentylatory FRU (`C9200`) vs stałe (`C9200L`) oraz rodziny PSU',
          detail:
            '`C9200` posiada dwa moduły wentylatorów FRU wymieniane na gorąco (`C9200-FAN=`) i zasilacze `PWR-C6` (`125W`/`600W`/`1000W` AC, `715W` DC), podczas gdy `C9200L` ma dwa stałe wentylatory wewnętrzne (awaria wentylatora wymaga RMA całej obudowy) oraz zasilacze `PWR-C5`. Żadna z tych platform nie obsługuje Cisco StackPower.'
        },
        {
          term: 'Skalowanie budżetu PoE+ i tryb Install wyłącznie z zimnym restartem',
          detail:
            'Standardowe modele PoE+ (`24P`/`48P`) skalują się do `370W` lub `740W` PoE+ (a w gęstych SKU `48PXG` mGig z dwoma PSU 1KW aż do `1440W`) zależnie od trybu redundancji zasilania (`combined` vs `redundant`). Wszystkie warianty 9200 działają w trybie `Install` (`packages.conf`) dla przejrzystego cyklu flash, lecz ani `ISSU`, ani `xFSU` nie są obsługiwane — każda aktualizacja OS wykonuje pełny zimny restart.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed uruchomieniem szafy Catalyst 9200/9200L lub wymianą RMA zweryfikuj dokładną zgodność PID (`C9200` vs `C9200L` vs `C9200CX`), identyczne licencje Network Essentials/Advantage, tę samą generację adapterów/kabli `STACK-KIT` (`STACK-T4`) oraz spójność obrazu IOS-XE 17.x w trybie Install na wszystkich członkach stosu.',
        'Ograniczenia platformy: maksymalnie 8 przełączników w stosie StackWise-160 lub StackWise-80; brak współdzielenia mocy StackPower między członkami; brak szybkiego przeładowania `xFSU`/`ISSU` na UADP 2.0 Mini; `C9200CX` działa wyłącznie autonomicznie (bez magistrali stosu i bez rozbudowy `C9200-NM`). Pełne zasilanie 48P PoE+ wymaga dwóch PSU `1000W` lub połączenia pojemności bez redundancji, aby osiągnąć `740W`–`1440W` przy zachowaniu przeżywalności N+1.',
        'Ostrzeżenie o ryzyku operacyjnym: wysłanie zapasowego `C9200L` na wymianę uszkodzonego członka stosu `C9200` izoluje szafę, ponieważ mieszane stosy `C9200` + `C9200L` nie nawiązują łączności, a posiadane moduły uplink `C9200-NM` nie pasują fizycznie do `C9200L`. Podobnie brak zapasu mocy N+1 powoduje natychmiastowe odłączenie punktów dostępowych lub kamer po awarii jednego PSU.',
        'Deterministyczny rollback: przed zmianami zapisz bazowe `show running-config`, `show switch` i `flash:packages.conf`. W razie niepowodzenia aktualizacji w trybie Install wycofaj zmiany przez `install rollback to committed` lub uruchom wcześniejszy zatwierdzony plik `packages.conf`; podczas RMA członka stosu przygotuj slot pod identyczny PID (`switch <n> provision <PID>`) i w razie potrzeby zamontuj z powrotem sprawny moduł oryginalny lub zapasowy przed zapisaniem konfiguracji startowej.'
      ],
      cliTitles: [
        'Konfiguracja bazowa stosu Catalyst 9200, redundancji PSU oraz trybu Install',
        'Inwentaryzacja sprzętu, stan pierścienia stosu, chłodzenie FRU i symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show switch` potwierdza stan `Ready` wszystkich jednostek `C9200-48P` z deterministycznymi priorytetami `15/14/1`, `show switch stack-ports summary` potwierdza pełną dwukierunkową pracę pierścienia `StackWise-160` (`OK`), `show platform` weryfikuje `C9200-NM-4X`, parę `PWR-C6-1KWAC` oraz wentylator FRU `C9200-FAN` jako `ok`, a `show version` potwierdza tryb `INSTALL` startujący z `packages.conf`.',
      comparisonTable: {
        title: 'Porównanie sprzętowe Catalyst 9200 vs 9200L vs 9200CX',
        headers: ['Cecha sprzętowa', 'Catalyst 9200 (modułowy)', 'Catalyst 9200L (stały)', 'Catalyst 9200CX (kompaktowy)'],
        rows: [
          ['Układ ASIC', 'UADP 2.0 Mini (zintegrowany CPU)', 'UADP 2.0 Mini (zintegrowany CPU)', 'UADP 2.0 Mini (zintegrowany CPU)'],
          ['Architektura uplinków', 'Modułowa `C9200-NM-4G/4X/2Y/2Q`', 'Stałe wbudowane 1G/10G/25G/40G', 'Stałe porty przednie 1G/10G (brak slotu NM)'],
          ['Sprzętowe stosowanie', 'StackWise-160 (160 Gbps, maks. 8)', 'StackWise-80 (80 Gbps, maks. 8)', 'Nieobsługiwane (tylko standalone)'],
          ['Chłodzenie wentylatorowe', '2x wentylatory FRU hot-swap (`C9200-FAN`)', '2x stałe wentylatory wewnętrzne (nie FRU)', 'Bezwentylatorowe chłodzenie konwekcyjne'],
          ['Rodzina PSU i StackPower', '`PWR-C6` podwójny FRU; brak StackPower', '`PWR-C5` podwójny FRU; brak StackPower', 'Zasilacz wewnętrzny/zewnętrzny wg SKU; brak StackPower'],
          ['Tryb aktualizacji', 'Tryb Install (wyłącznie zimny restart)', 'Tryb Install (wyłącznie zimny restart)', 'Tryb Install (wyłącznie zimny restart)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Awaryjny egzemplarz RMA `C9200L-48P-4X` uruchomiony z podłączonym `C9200-STACK-KIT` nie dołącza do istniejącego stosu `C9200-48P` w szafie i startuje w izolacji',
          causes: [
            'Catalyst 9200 (`StackWise-160`) i Catalyst 9200L (`StackWise-80`) używają niezgodnych adapterów i prędkości stosu, a Cisco zabrania mieszania C9200 z C9200L.',
            'Zaprojektowany PID slotu (`switch 3 provision C9200-48P`) nie zgadza się z fizycznym PID podłączonego `C9200L`.'
          ],
          resolution: [
            'Przed wysyłką zapasu weryfikuj dokładne PID obudów poleceniami `show inventory` oraz `show switch`.',
            'Wymień urządzenie na zgodną jednostkę modułową `C9200-48P` (pasującą do `C9200-STACK-KIT` oraz modułu `C9200-NM-*`) lub użyj `C9200L` wyłącznie jako tymczasowego przełącznika autonomicznego na osobnym uplinku.'
          ]
        },
        {
          symptom:
            '`show environment fan` na przełączniku dostępowym `C9200L-24P-4G` zgłasza krytyczny alarm `FAN FAULTY`, a nawiew z jednej strony jest wyraźnie osłabiony',
          causes: [
            'Jeden z dwóch niewymiennych wentylatorów wewnętrznych w obudowie `C9200L` uległ awarii mechanicznej lub zatarł się od kurzu.'
          ],
          resolution: [
            'Sprawdź `show environment all` i `show logging | include FAN|TEMP`, aby ocenić pozostały zapas termiczny (drugi sprawny wentylator zapobiega natychmiastowemu wyłączeniu przy umiarkowanej temperaturze otoczenia).',
            'Ponieważ wentylatory w `C9200L` są zamontowane na stałe wewnątrz obudowy (odwrotnie niż moduły FRU `C9200-FAN` w `C9200`), zaplanuj wymianę całej obudowy w procedurze RMA w najbliższym oknie serwisowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst 9200L nigdy nie może służyć jako bezpośredni zamiennik RMA w stosie Catalyst 9200 StackWise-160, nawet gdy zgadzają się liczba portów i wersja IOS-XE?',
          a: 'Modułowe modele Catalyst 9200 pracują w standardzie StackWise-160 (`C9200-STACK-KIT`), podczas gdy modele Catalyst 9200L ze stałymi uplinkami wykorzystują StackWise-80 (`C9200L-STACK-KIT`). Sprzęt Cisco i menedżer stosu IOS-XE bezwzględnie zabraniają mieszania C9200 i C9200L, a ponadto moduły `C9200-NM` nie mieszczą się w obudowie C9200L.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kompromisy odporności sprzętowej akceptujesz, zamawiając Catalyst 9200L zamiast modułowego Catalyst 9200 do zdalnej szafy IDF?',
          a: 'Poza dwukrotnie mniejszą przepustowością pierścienia stosu (`80 Gbps` vs `160 Gbps`) i utratą elastyczności wymiany modułów uplink (`C9200-NM`), `C9200L` posiada stałe wentylatory wewnętrzne zamiast wymiennych w terenie modułów `C9200-FAN`. Awaria wentylatora na `C9200` to 2-minutowa wymiana na gorąco, a na `C9200L` wymaga wymiany RMA całego przełącznika i przestoju szafy.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego plany serwisowe dla Catalyst 9200/9200L/9200CX muszą zakładać pełne 5–10-minutowe okno restartu płaszczyzny danych zamiast oczekiwać subsekundowego łatania xFSU?',
          a: 'Rodzina Catalyst 9200 bazuje na układzie UADP 2.0 Mini SoC, który nie obsługuje funkcji Extended Fast Software Upgrade (`xFSU`) ani `ISSU`. Nawet w trybie `Install` (`packages.conf`) każda aktualizacja wersji IOS-XE wykonuje równoczesny zimny restart wszystkich jednostek stosu.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdzie Catalyst 9200CX pasuje czysto w architekturze kampusu i jakie dwa założenia architektoniczne zawodzą, gdy inżynier traktuje go jak miniaturowego C9200?',
          a: 'Bezwentylatorowy `C9200CX` idealnie sprawdza się w cichych biurach otwartych, salach konferencyjnych lub salach szpitalnych potrzebujących 8–12 portów miedzianych PoE+ bez hałasu wentylatorów. Traktowanie go jak mini-`C9200` natychmiast zawodzi na dwóch ograniczeniach sprzętowych: `C9200CX` nie ma portów stosu (każde urządzenie ma oddzielną płaszczyznę sterowania) ani żadnego gniazda modułów uplink `C9200-NM`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt zgodności stosu rodziny Catalyst 9200, inwentaryzacji FRU i zapasu PoE',
        objectives: [
          'Zweryfikować gotowość rozruchu `packages.conf` w trybie `Install` oraz stan pierścienia stosu na jednostkach C9200.',
          'Zamodelować utratę pojedynczego PSU przy obciążeniu PoE+ 740W/1440W w celu potwierdzenia przeżywalności N+1.'
        ],
        steps: [
          'Uruchom `show switch`, `show switch stack-ports summary` i `show platform` na stosie C9200, sprawdzając zgodność PID, stan pierścienia `StackWise-160` oraz obecność FRU `C9200-FAN`/`PWR-C6`.',
          'Przeanalizuj `show power inline` i `show environment power all`, obliczając dostępny budżet PoE+ po awarii zasilacza `P1`.',
          'Sprawdź, czy `show version` zgłasza tryb `INSTALL`, a `show boot` wskazuje `flash:packages.conf` przed zaplanowaniem aktualizacji do IOS-XE 17.15.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. c9k-hw-c9300-family
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-hw-c9300-family',
    {
      title: 'Інженерне порівняння Catalyst 9300, 9300L, 9300X та 9300LM, StackPower і 100G-аплінки',
      designBrief:
        'Проєктуйте шафи доступу серії Catalyst 9300 на базі C9300 (UADP 2.0), C9300X (UADP 2.0sec із 100G IPsec), C9300L та C9300LM, уникаючи несумісності кілець StackWise, відсутності StackPower, пасток із PSU PWR-C6 у C9300LM і несумісних модулів аплінку.',
      overview:
        'Сімейство Catalyst 9300 охоплює чотири різні підархітектури, які виглядають подібно у стійці, але суттєво відрізняються можливостями ASIC, пропускною здатністю стекової шини, спільним живленням, типами PSU та сумісністю модулів аплінків. Базові комутатори C9300 працюють на UADP 2.0 зі StackWise-480 та StackPower, тоді як C9300X переходить на UADP 2.0sec з апаратним лінійним 100G IPsec + криптоприскоренням QAT, StackWise-1T і модулями `C9300X-NM` 100G/25G/mGig. Моделі з фіксованими аплінками `C9300L` і зменшеною глибиною `C9300LM` знижуються до StackWise-320, взагалі позбавлені StackPower і — що критично для складу запчастин — `C9300LM` використовує окремі блоки живлення `PWR-C6-600WAC`/`PWR-C6-1KWAC`, несумісні зі стандартними `PWR-C1`.',
      keyConcepts: [
        {
          term: 'UADP 2.0 (`C9300`/`C9300L`/`C9300LM`) проти UADP 2.0sec (`C9300X`)',
          detail:
            'Базові `C9300`, `C9300L` і `C9300LM` працюють на ASIC UADP 2.0 (28-нм програмований конвеєр із MACsec-256). `C9300X` впроваджує `UADP 2.0sec`, інтегруючи виділені апаратні рушії **100G line-rate IPsec** разом із розвантаженням Intel QAT у комплексі x86 CPU для високопродуктивних граничних вузлів SD-WAN/SIG/хмарних тунелів.'
        },
        {
          term: 'StackWise-480 проти StackWise-320 та StackWise-1T і правила змішування',
          detail:
            '`C9300` забезпечує `480 Gbps` (`StackWise-480`), `C9300X` — `1 Tbps` (`StackWise-1T`), а `C9300L`/`C9300LM` — `320 Gbps` (`StackWise-320`). `C9300` і `C9300X` МОЖУТЬ працювати разом в одному стеку (`STACK-T1`), автоматично знижуючи швидкість до `480 Gbps`; `C9300L` (`STACK-T3`) і `C9300LM` (`STACK-T3A`) НЕ МОЖНА змішувати з `C9300`/`C9300X`.'
        },
        {
          term: 'Cisco StackPower (`C9300`/`C9300X`) проти відсутності на `C9300L`/`C9300LM`',
          detail:
            'Модульні `C9300` і `C9300X` оснащені задніми портами StackPower (`CAB-SPWR-30CM`/`150CM`), що обʼєднують живлення до 4 комутаторів (`Power Sharing` або `Redundant`), даючи змогу ставити по одному PSU на комутатор зі спільним резервом N+1. `C9300L` і `C9300LM` взагалі не мають портів StackPower і покладаються лише на пару локальних PSU в кожному шасі.'
        },
        {
          term: 'Межа сімейств PSU: `PWR-C1` проти `PWR-C6` на `C9300LM`',
          detail:
            '`C9300`, `C9300L` і `C9300X` приймають блоки живлення серії `PWR-C1` (`350W`, `715W`, `1100W` та `1900W` на потужних SKU `C9300X` UPOE+ — враховуйте, що `1900W` знижує потужність до `1500W` при живленні `115V`). Натомість `C9300LM` використовує компактні PSU `PWR-C6-600WAC` і `PWR-C6-1KWAC`, які фізично й електрично НЕ взаємозамінні з `PWR-C1`.'
        },
        {
          term: 'Модулі аплінку 100G / 25G / mGig (`C9300X-NM` проти `C9300-NM`)',
          detail:
            '`C9300X` використовує `C9300X-NM-2C` (2x 40/100G QSFP28), `C9300X-NM-4C` (4x 40/100G на окремих високоємних SKU на кшталт `C9300X-48HX`/`24Y`), `C9300X-NM-8Y` (8x 1/10/25G SFP28) та `C9300X-NM-8M` (8x 1/2.5/5/10G mGig). Стандартний `C9300` приймає `C9300-NM-4M` (4x mGig), `C9300-NM-8X` або `C9300-NM-2Y` — і модулі `C9300-NM` та `C9300X-NM` НЕ є взаємосумісними.'
        }
      ],
      architectureDetails: [
        'Передумови: перед закупівлею або міграцією стеку Catalyst 9300 перевірте навантаження mGig (2.5G/5G/10G) + UPOE+ (60W/90W 802.3bt) від точок Wi-Fi 6E/7, глибину шафи (`C9300LM` вміщується в неглибокі 12-дюймові шафи), швидкість аплінку (`C9300X-NM-2C` 100G проти фіксованого `4x25G`) і необхідність обʼєднання живлення StackPower.',
        'Обмеження платформи: StackPower обʼєднує максимум 4 комутатори в одному силовому кільці (навіть у стеку даних із 8 комутаторів розділіть StackPower на два кільця по 4 комутатори); змішані стеки `C9300`+`C9300X` обмежують швидкість кільця до `480 Gbps` і вимагають однакового IOS-XE 17.6+/17.15; апаратний IPsec на `C9300X` `UADP 2.0sec` потребує Network Advantage + HSECK9/відповідної криптоліцензії; `C9300LM` вимагає `PWR-C6-600WAC`/`1KWAC` і `C9300L-STACK-KIT2` (`STACK-T3A`).',
        'Попередження про операційний ризик: розрахунок на те, що запасні `PWR-C1-1100WAC` підійдуть до шафи `C9300LM`, призводить до негайної неспроможності заміни при збої PSU; аналогічно, підключення `C9300L` до стеку `C9300` залишає `C9300L` ізольованим, оскільки `StackWise-320` не приєднується до `StackWise-480`/`1T`. На `C9300X` із `PWR-C1-1900WAC-P` живлення від `115V` AC непомітно знижує вихід до `1500W`, позбавляючи потужності щільні порти 90W UPOE+.',
        'Детермінований відкат: зафіксуйте `show switch`, `show stack-power`, `show inventory` і `show running-config` до зміни режимів StackPower чи додавання змішаних учасників `C9300X`. Якщо нововстановлений `C9300X` спричиняє конфлікт SDM/ліцензії/IOS у стеку `C9300`, коректно відʼєднайте нового учасника, завантажте його автономно для узгодження режиму `Install` та `sdm prefer` і поверніть попередній резервний режим `stack-power` до повторного кабелювання.'
      ],
      cliTitles: [
        'Кільце StackPower на Catalyst 9300/9300X, бюджетування UPOE+ та аплінки 100G/25G',
        'Телеметрія стеку Catalyst 9300, StackPower, PSU та мережевих модулів'
      ],
      expected:
        'Simulated evidence: `show switch stack-bandwidth` підтверджує `StackWise-1T` (`1T`) між однорідними учасниками `C9300X` (або `480G` у змішаному стеку з `C9300`), `show stack-power` відображає топологію `Ring` із зарезервованими `1100W` під відмову PSU N+1, а `show inventory` підтверджує наявність `C9300X-NM-2C`/`8Y` разом із блоками живлення `PWR-C1` (або `PWR-C6` на `C9300LM`).',
      comparisonTable: {
        title: 'Апаратна матриця підсімейств Catalyst 9300',
        headers: ['Характеристика', 'C9300', 'C9300X', 'C9300L', 'C9300LM'],
        rows: [
          ['ASIC', 'UADP 2.0', 'UADP 2.0sec (100G IPsec + QAT)', 'UADP 2.0', 'UADP 2.0 (зменшена глибина)'],
          ['Смуга стеку', 'StackWise-480 (480G)', 'StackWise-1T (1T; 480G у змішуванні з 9300)', 'StackWise-320 (`STACK-T3`)', 'StackWise-320 (`STACK-T3A`)'],
          ['StackPower', 'Так (макс. 4 на силове кільце)', 'Так (макс. 4 на силове кільце)', 'Ні', 'Ні'],
          ['Сімейство PSU', '`PWR-C1` (350/715/1100W)', '`PWR-C1` (715/1100/1900W)', '`PWR-C1` (350/715/1100W)', '`PWR-C6` (600W/1KW AC, 715W DC)'],
          ['Слот аплінків', 'Модульний `C9300-NM` (`4M`/`8X`/`2Y`)', 'Модульний `C9300X-NM` (`2C`/`4C`/`8Y`/`8M`)', 'Фіксований 1G/10G/25G/40G', 'Фіксований 4x10G або 4x25G (`-4Y`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Два `C9300X`, обʼєднані з двома наявними `C9300`, показують `StackBandwidth: 480G` замість `1T` і відхиляють щойно вставлений модуль `C9300-NM-4M` у слот `C9300X`',
          causes: [
            'Змішування `C9300` (`480G`) і `C9300X` (`1T`) автоматично знижує швидкість усього кільця стеку до `480 Gbps`.',
            '`C9300-NM-4M` призначений виключно для базових `C9300`; `C9300X` відхиляє карти `C9300-NM` і вимагає `C9300X-NM-8M` (8x mGig), `C9300X-NM-8Y` або `C9300X-NM-2C`/`4C`.'
          ],
          resolution: [
            'Перевірте `show switch stack-bandwidth` та врахуйте обмеження `480G` під час поетапної міграції або виділіть однорідні стеки `C9300X` для повної пропускної здатності `1T`.',
            'Встановіть автентичний модуль `C9300X-NM-*` у слоти `C9300X`, залишивши `C9300-NM-4M` суворо для базових шасі `C9300`.'
          ]
        },
        {
          symptom:
            'Польовий інженер намагається встановити запасний `PWR-C1-715WAC` із центрального складу в комутатор `C9300LM-48U-4Y`, але PSU фізично не фіксується в шасі',
          causes: [
            'Компактні шасі `C9300LM` використовують спеціалізований форм-фактор блоків живлення `PWR-C6-600WAC` / `PWR-C6-1KWAC` і не приймають стандартні модулі `PWR-C1`.'
          ],
          resolution: [
            'Звірте `show inventory` на розгорнутому парку `C9300LM` і тримайте на складі резерв `PWR-C6-600WAC` / `PWR-C6-1KWAC` окремо від запасів `PWR-C1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як StackPower зменшує капітальні витрати на блоки живлення у 4-комутаторній шафі Catalyst 9300X і чому цей проєкт повністю ламається при заміні закупівлі на C9300L чи C9300LM?',
          a: 'На `C9300`/`C9300X` StackPower обʼєднує до 4 комутаторів у спільну шину постійного струму (`CAB-SPWR`), даючи кожному комутатору працювати з 1 локальним PSU + 1 спільним резервом замість 2 локальних PSU на кожен пристрій (`4+1` проти `8` PSU). `C9300L` і `C9300LM` узагалі не мають апаратних портів StackPower, що змушує ставити по два локальні PSU в кожен комутатор для відмовостійкості N+1.',
          difficulty: 'Principal'
        },
        {
          q: 'Які саме апаратні можливості відрізняють `UADP 2.0sec` у Catalyst 9300X від стандартного `UADP 2.0` у Catalyst 9300?',
          a: '`UADP 2.0sec` додає виділене апаратне прискорення лінійного шифрування 100G IPsec (тунелі site-to-site IKEv2/AES-256 та хмарні SIG-тунелі без вузького місця CPU) поряд із розвантаженням Intel QAT на комплексі x86 та підтримкою шини `StackWise-1T` (1 Tbps).',
          difficulty: 'Senior'
        },
        {
          q: 'Команда хоче стандартизувати єдиний SKU модуля аплінку Catalyst 9300 (`C9300X-NM-4M`) та один запасний PSU (`PWR-C1-1100WAC`) для шаф C9300, C9300X і C9300LM. Знайдіть дві фатальні помилки у специфікації (BOM).',
          a: 'По-перше, SKU `C9300X-NM-4M` не існує — mGig-модуль для `C9300X` це `C9300X-NM-8M` (8x 10G/1G mGig), тоді як `C9300-NM-4M` (4x mGig) підходить лише до базового `C9300`, а `C9300-NM` і `C9300X-NM` не взаємозамінні. По-друге, `C9300LM` повністю відхиляє блоки `PWR-C1` і вимагає окремих PSU `PWR-C6-600WAC`/`1KWAC`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому розгортання блока живлення `PWR-C1-1900WAC-P` у старій північноамериканській філіальній шафі з живленням `115V` усе одно може призвести до нестачі бюджету для портів UPOE+?',
          a: 'Блок живлення `PWR-C1-1900WAC-P` видає повні `1900W` виключно при високовольтному вводі `230V`; на лінії `115V` він автоматично знижує номінал до `1500W`, а також вимагає силових кабелів високого струму `C20`/`C21` замість стандартних шнурів `C13`/`C15`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка резервування StackPower, смуги змішаного стеку та інвентаризації мережевих модулів',
        objectives: [
          'Перевірити режим `StackPower` strict redundant із резервуванням повної потужності одного PSU між учасниками стеку.',
          'Підтвердити розпізнавання апаратури `C9300X-NM` проти `C9300-NM` та узгодження кільця `StackWise`.'
        ],
        steps: [
          'Налаштуйте `stack-power stack` у `mode redundant strict` на 2-комутаторному стеку `C9300`/`C9300X` та перевірте `Rsvd Pwr` у `show stack-power`.',
          'Перевірте `show switch stack-bandwidth` і `show inventory`, щоб зафіксувати узгодження `1T` проти `480G` та точні PID `NM` і `PWR-C1`.',
          'Змоделюйте збій одного PSU, відключивши ввід живлення `B` на Switch 1 у лабораторії, і перевірте, що `show power inline` зберігає живлення пристроїв PoE+ із резерву StackPower.'
        ]
      }
    },
    {
      title: 'Porównanie inżynierskie Catalyst 9300, 9300L, 9300X i 9300LM, StackPower oraz uplinki 100G',
      designBrief:
        'Projektuj szafy dostępowe Catalyst 9300 w oparciu o C9300 (UADP 2.0), C9300X (UADP 2.0sec 100G IPsec), C9300L oraz C9300LM, unikając niezgodności pierścieni StackWise, braku StackPower, pułapek zasilaczy PWR-C6 w C9300LM oraz niekompatybilnych modułów uplink.',
      overview:
        'Rodzina Catalyst 9300 obejmuje cztery odrębne podarchitektury, które w szafie rack wyglądają podobnie, lecz różnią się zasadniczo możliwościami układów ASIC, przepustowością magistrali stosu, współdzieleniem zasilania, rodzinami PSU i zgodnością kart uplink. Standardowe C9300 działają na UADP 2.0 ze StackWise-480 i StackPower, podczas gdy C9300X wprowadza układ UADP 2.0sec ze sprzętowym szyfrowaniem 100G IPsec + akceleracją QAT, StackWise-1T oraz moduły `C9300X-NM` 100G/25G/mGig. Stałouplinkowe `C9300L` i płytkie `C9300LM` schodzą do StackWise-320, całkowicie pomijają StackPower i — co krytyczne dla magazynu części — `C9300LM` wymaga dedykowanych zasilaczy `PWR-C6-600WAC`/`PWR-C6-1KWAC` niezgodnych ze standardowymi `PWR-C1`.',
      keyConcepts: [
        {
          term: 'UADP 2.0 (`C9300`/`C9300L`/`C9300LM`) vs UADP 2.0sec (`C9300X`)',
          detail:
            'Bazowe `C9300`, `C9300L` i `C9300LM` korzystają z układów UADP 2.0 (programowalny potok 28nm z MACsec-256). `C9300X` wprowadza `UADP 2.0sec`, integrując dedykowane sprzętowe silniki szyfrowania **100G line-rate IPsec** wraz z odciążeniem Intel QAT w kompleksie x86 CPU dla wysokoprzepustowych szaf SD-WAN/SIG/tuneli chmurowych.'
        },
        {
          term: 'StackWise-480 vs StackWise-320 vs StackWise-1T i zasady mieszania',
          detail:
            '`C9300` zapewnia `480 Gbps` (`StackWise-480`), `C9300X` oferuje `1 Tbps` (`StackWise-1T`), a `C9300L`/`C9300LM` osiągają `320 Gbps` (`StackWise-320`). `C9300` i `C9300X` MOGĄ tworzyć wspólny stos (`STACK-T1`), negocjując prędkość w dół do `480 Gbps`; natomiast `C9300L` (`STACK-T3`) i `C9300LM` (`STACK-T3A`) NIE MOGĄ mieszać się z `C9300`/`C9300X`.'
        },
        {
          term: 'Cisco StackPower (`C9300`/`C9300X`) vs brak w `C9300L`/`C9300LM`',
          detail:
            'Modułowe `C9300` i `C9300X` wyposażono w tylne porty StackPower (`CAB-SPWR-30CM`/`150CM`) łączące moc maksymalnie 4 przełączników (tryb `Power Sharing` lub `Redundant`), co pozwala na pojedynczy PSU w przełączniku przy wspólnej przeżywalności N+1. `C9300L` i `C9300LM` są całkowicie pozbawione portów StackPower i wymagają lokalnych podwójnych zasilaczy w każdej obudowie.'
        },
        {
          term: 'Granica rodzin zasilaczy: `PWR-C1` vs `PWR-C6` w `C9300LM`',
          detail:
            '`C9300`, `C9300L` oraz `C9300X` akceptują zasilacze serii `PWR-C1` (`350W`, `715W`, `1100W` oraz `1900W` w modelach wysokiej mocy `C9300X` UPOE+ — uwaga: `1900W` spada do `1500W` przy napięciu `115V`). Natomiast `C9300LM` używa kompaktowych PSU `PWR-C6-600WAC` i `PWR-C6-1KWAC`, które fizycznie i elektrycznie NIE są zamienne z `PWR-C1`.'
        },
        {
          term: 'Moduły uplink 100G / 25G / mGig (`C9300X-NM` vs `C9300-NM`)',
          detail:
            '`C9300X` wykorzystuje `C9300X-NM-2C` (2x 40/100G QSFP28), `C9300X-NM-4C` (4x 40/100G na wybranych modelach o wysokiej pojemności jak `C9300X-48HX`/`24Y`), `C9300X-NM-8Y` (8x 1/10/25G SFP28) oraz `C9300X-NM-8M` (8x 1/2.5/5/10G mGig). Standardowy `C9300` obsługuje `C9300-NM-4M` (4x mGig), `C9300-NM-8X` lub `C9300-NM-2Y` — a karty `C9300-NM` i `C9300X-NM` NIE są wzajemnie zgodne.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed zakupem lub migracją stosu Catalyst 9300 zweryfikuj pobór mGig (2.5G/5G/10G) + UPOE+ (60W/90W 802.3bt) dla punktów Wi-Fi 6E/7, głębokość szafy (`C9300LM` mieści się w płytkich szafach 12-calowych), prędkość uplinku (`C9300X-NM-2C` 100G vs stałe `4x25G`) oraz zapotrzebowanie na wspólne zasilanie StackPower.',
        'Ograniczenia platformy: StackPower łączy maksymalnie 4 przełączniki w jednym pierścieniu zasilania (nawet w 8-elementowym stosie danych podziel StackPower na dwa 4-elementowe pierścienie); mieszane stosy `C9300`+`C9300X` ograniczają pierścień do `480 Gbps` i wymagają spójnego IOS-XE 17.6+/17.15; sprzętowy IPsec na `C9300X` `UADP 2.0sec` wymaga licencji Network Advantage + HSECK9/odpowiedniej licencji kryptograficznej; `C9300LM` wymusza `PWR-C6-600WAC`/`1KWAC` i `C9300L-STACK-KIT2` (`STACK-T3A`).',
        'Ostrzeżenie o ryzyku operacyjnym: założenie, że zapasowe `PWR-C1-1100WAC` będą pasować do szafy `C9300LM`, powoduje natychmiastową niemożność wymiany podczas awarii PSU; podobnie próba wpięcia pojedynczego `C9300L` do stosu `C9300` pozostawia `C9300L` odciętym, ponieważ `StackWise-320` nie może dołączyć do `StackWise-480`/`1T`. Na `C9300X` z `PWR-C1-1900WAC-P` zasilanie `115V` AC po cichu ogranicza moc do `1500W`, pozbawiając energii gęste porty 90W UPOE+.',
        'Deterministyczny rollback: zapisz `show switch`, `show stack-power`, `show inventory` oraz `show running-config` przed zmianą trybów StackPower lub dodaniem mieszanych członków `C9300X`. Jeśli nowo włożony `C9300X` wywoła niezgodność SDM/licencji/IOS w stosie `C9300`, bezpiecznie odłącz nowy przełącznik, uruchom go autonomicznie w celu uzgodnienia trybu `Install` oraz `sdm prefer` i przywróć poprzedni tryb redundantny `stack-power` przed ponownym okablowaniem.'
      ],
      cliTitles: [
        'Pierścień StackPower na Catalyst 9300/9300X, budżetowanie UPOE+ i uplinki 100G/25G',
        'Telemetria stosu Catalyst 9300, StackPower, zasilaczy PSU i modułów sieciowych'
      ],
      expected:
        'Simulated evidence: `show switch stack-bandwidth` potwierdza `StackWise-1T` (`1T`) na jednolitych członkach `C9300X` (lub `480G` przy mieszaniu z `C9300`), `show stack-power` pokazuje topologię `Ring` z rezerwą `1100W` pod awarię PSU N+1, a `show inventory` weryfikuje karty `C9300X-NM-2C`/`8Y` wraz z zasilaczami `PWR-C1` (lub `PWR-C6` na `C9300LM`).',
      comparisonTable: {
        title: 'Macierz sprzętowa podrodzin Catalyst 9300',
        headers: ['Cecha', 'C9300', 'C9300X', 'C9300L', 'C9300LM'],
        rows: [
          ['Układ ASIC', 'UADP 2.0', 'UADP 2.0sec (100G IPsec + QAT)', 'UADP 2.0', 'UADP 2.0 (kompaktowa głębokość)'],
          ['Pasmo stosu', 'StackWise-480 (480G)', 'StackWise-1T (1T; 480G przy mieszaniu z 9300)', 'StackWise-320 (`STACK-T3`)', 'StackWise-320 (`STACK-T3A`)'],
          ['StackPower', 'Tak (maks. 4 w pierścieniu mocy)', 'Tak (maks. 4 w pierścieniu mocy)', 'Nie', 'Nie'],
          ['Rodzina PSU', '`PWR-C1` (350/715/1100W)', '`PWR-C1` (715/1100/1900W)', '`PWR-C1` (350/715/1100W)', '`PWR-C6` (600W/1KW AC, 715W DC)'],
          ['Gniazdo uplink', 'Modułowe `C9300-NM` (`4M`/`8X`/`2Y`)', 'Modułowe `C9300X-NM` (`2C`/`4C`/`8Y`/`8M`)', 'Stałe 1G/10G/25G/40G', 'Stałe 4x10G lub 4x25G (`-4Y`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dwa przełączniki `C9300X` połączone z dwoma istniejącymi `C9300` raportują `StackBandwidth: 480G` zamiast `1T` i odrzucają nowo włożony moduł `C9300-NM-4M` w zatoce `C9300X`',
          causes: [
            'Mieszanie `C9300` (`480G`) i `C9300X` (`1T`) obniża pasmo całego pierścienia stosu do `480 Gbps`.',
            '`C9300-NM-4M` jest przeznaczony wyłącznie dla bazowych `C9300`; `C9300X` odrzuca karty `C9300-NM` i wymaga `C9300X-NM-8M` (8x mGig), `C9300X-NM-8Y` albo `C9300X-NM-2C`/`4C`.'
          ],
          resolution: [
            'Sprawdź `show switch stack-bandwidth` i zaakceptuj `480G` na czas etapowej migracji albo odseparuj jednorodne stosy `C9300X` dla pełnego pasma `1T`.',
            'Zainstaluj oryginalny moduł `C9300X-NM-*` w zatokach `C9300X`, rezerwując `C9300-NM-4M` wyłącznie dla bazowych obudów `C9300`.'
          ]
        },
        {
          symptom:
            'Inżynier terenowy próbuje zainstalować zapasowy `PWR-C1-715WAC` z magazynu centralnego w przełączniku `C9300LM-48U-4Y` i zasilacz nie daje się osadzić',
          causes: [
            'Kompaktowe obudowy `C9300LM` korzystają z dedykowanego formatu zasilaczy `PWR-C6-600WAC` / `PWR-C6-1KWAC` i nie obsługują standardowych modułów `PWR-C1`.'
          ],
          resolution: [
            'Sprawdź `show inventory` we wdrożonej flocie `C9300LM` i utrzymuj osobny zapas magazynowy `PWR-C6-600WAC` / `PWR-C6-1KWAC` niezależnie od zapasów `PWR-C1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób StackPower obniża nakłady inwestycyjne na zasilacze w 4-przełącznikowej szafie Catalyst 9300X i dlaczego ten projekt zawodzi całkowicie przy zamianie w zakupach na C9300L lub C9300LM?',
          a: 'W `C9300`/`C9300X` StackPower spina do 4 przełączników wspólną szyną zasilania DC (`CAB-SPWR`), dzięki czemu każdy przełącznik może pracować z 1 lokalnym PSU + 1 wspólnym zapasem zamiast 2 lokalnych PSU na urządzenie (`4+1` vs `8` zasilaczy). `C9300L` i `C9300LM` są całkowicie pozbawione portów StackPower, wymuszając montaż podwójnych zasilaczy lokalnych w każdym przełączniku dla odporności N+1.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie dokładnie możliwości sprzętowe odróżniają `UADP 2.0sec` w Catalyst 9300X od standardowego `UADP 2.0` w Catalyst 9300?',
          a: '`UADP 2.0sec` wprowadza dedykowane sprzętowe szyfrowanie 100G IPsec z pełną prędkością łącza (tunele site-to-site IKEv2/AES-256 i tunele chmurowe SIG bez wąskiego gardła CPU) wraz z odciążeniem Intel QAT w kompleksie x86 oraz obsługą magistrali `StackWise-1T` (1 Tbps).',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół chce ustandaryzować jeden SKU modułu uplink Catalyst 9300 (`C9300X-NM-4M`) i jeden zapasowy zasilacz (`PWR-C1-1100WAC`) dla szaf C9300, C9300X i C9300LM. Wskaż dwa krytyczne błędy w specyfikacji BOM.',
          a: 'Po pierwsze, moduł `C9300X-NM-4M` nie istnieje — karta mGig dla `C9300X` to `C9300X-NM-8M` (8x 10G/1G mGig), podczas gdy `C9300-NM-4M` (4x mGig) pasuje tylko do bazowego `C9300`, a karty `C9300-NM` i `C9300X-NM` nie są zamienne. Po drugie, `C9300LM` całkowicie odrzuca zasilacze `PWR-C1` i wymaga dedykowanych PSU `PWR-C6-600WAC`/`1KWAC`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego instalacja zasilacza `PWR-C1-1900WAC-P` w starszej północnoamerykańskiej szafie oddziałowej zasilanej z obwodów `115V` wciąż może spowodować niedobór mocy na portach UPOE+?',
          a: 'Zasilacz `PWR-C1-1900WAC-P` oddaje pełne `1900W` wyłącznie przy zasilaniu `230V`; na linii `115V` automatycznie obniża moc do `1500W`, a ponadto wymaga wysokoprądowych przewodów `C20`/`C21` zamiast standardowych kabli `C13`/`C15`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja redundancji StackPower, pasma stosu mieszanego i inwentaryzacji modułów sieciowych',
        objectives: [
          'Zweryfikować tryb `StackPower` strict redundant rezerwujący pełną moc jednego PSU między członkami stosu.',
          'Potwierdzić rozpoznawanie sprzętu `C9300X-NM` vs `C9300-NM` i negocjację pierścienia `StackWise`.'
        ],
        steps: [
          'Skonfiguruj `stack-power stack` w `mode redundant strict` w 2-elementowym stosie `C9300`/`C9300X` i sprawdź `Rsvd Pwr` w `show stack-power`.',
          'Zbadaj `show switch stack-bandwidth` oraz `show inventory`, potwierdzając negocjację `1T` vs `480G` oraz dokładne PID `NM` i `PWR-C1`.',
          'Zasymuluj awarię jednego zasilacza przez odłączenie toru `B` na Switch 1 w laboratorium i sprawdź, czy `show power inline` utrzymuje zasilanie PoE+ z rezerwy StackPower.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. c9k-hw-c9400-chassis
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-hw-c9400-chassis',
    {
      title: 'Модульні шасі Catalyst 9400, покоління Supervisor (від SUP-1 до SUP-2XL), бічний обдув і режими живлення',
      designBrief:
        'Проєктуйте високощільні модульні шафи кампусу Catalyst 9400 (C9404R/C9407R/C9410R), узгоджуючи пропускну здатність SerDes задньої шини на слот (`SUP-1` проти `SUP-1XL` проти `SUP-2` проти `SUP-2XL`), налаштовуючи резервування Dual-SUP NSF/SSO, плануючи бічне охолодження (side-to-side) у стійках і розраховуючи бюджети PSU N+1/N+N.',
      overview:
        'На відміну від фіксованих стекових комутаторів доступу, Catalyst 9400 централізує логіку пересилання на одному або двох гаряче-резервованих модулях Supervisor Engine (`SUP`), підключених до пасивних лінійних карт через зіркоподібну задню шину. Така централізована архітектура усуває міжстекові стрибки та спрощує керування шафою на 96–384 порти PoE+/UPOE+, але створює суворі пастки геометрії смуги на слот: `C9400-SUP-1XL` видає `240 Gbps/слот` у 4-слотовому шасі, падає до `120 Gbps/слот` у 7-слотовому й до `80 Gbps/слот` у 10-слотовому шасі, тоді як `C9400X-SUP-2XL` (UADP 3.0sec) відкриває `480 Gbps/слот` у кожному розмірі шасі. Архітектори також зобовʼязані дотримуватися зазорів бічного обдуву в закритих шафах і свідомо обирати режим живлення `N+1`, `N+N` чи `Combined`.',
      keyConcepts: [
        {
          term: 'Геометрія слотів C9404R / C9407R / C9410R та виділені відсіки SUP',
          detail:
            'Кожне шасі Catalyst 9400 виділяє два центральні слоти виключно під модулі Supervisor (`C9404R`: слоти 2–3 SUP, 1 та 4 LC; `C9407R`: слоти 3–4 SUP, 1–2 та 5–7 LC; `C9410R`: слоти 5–6 SUP, 1–4 та 7–10 LC). Лінійні карти не можна вставляти в слоти SUP, а Supervisor не можна встановлювати у слоти LC.'
        },
        {
          term: 'Масштабування задньої шини Supervisor (`SUP-1` / `SUP-1XL` проти `SUP-2` / `SUP-2XL`)',
          detail:
            '`C9400-SUP-1` надає `80 Gbps/слот` у всіх шасі. `C9400-SUP-1XL` / `-1XL-Y` розподіляє фіксовану ємність задньої шини між слотами (`240 Gbps/слот` на C9404R, `120 Gbps/слот` на C9407R, `80 Gbps/слот` на C9410R). Нове покоління `C9400X-SUP-2` (`240 Gbps/слот`) і `C9400X-SUP-2XL` (`480 Gbps/слот` у ВСІХ шасі) переходить на кремній **UADP 3.0sec** із нативним 100G IPsec.'
        },
        {
          term: 'Dual-SUP Stateful Switchover (SSO) та NSF',
          detail:
            'Встановлення двох ідентичних Supervisor вмикає гарячий режим Active/Standby Hot `SSO`, безперервно синхронізуючи стан L2/MAC/інтерфейсів/ACL/CEF/сесій, тож перемикання площини керування зберігає апаратне пересилання, а `NSF` (Non-Stop Forwarding) утримує сусідства OSPF/BGP/EIGRP під час передачі ролі RP. Змішувати `SUP-1` і `SUP-2` в одному шасі заборонено.'
        },
        {
          term: 'Бічний повітряний потік (Side-to-Side) та обмеження напрямних у стійці',
          detail:
            'Шасі C9400 забирають холодне повітря з правого боку (якщо дивитися спереду) і викидають гаряче повітря ліворуч через єдиний вентиляторний блок із заднім обслуговуванням (`C9404-FAN`, `C9407-FAN`, `C9410-FAN`). Невелика глибина ~16 дюймів підходить для старих 2-стійкових/кросових шаф, але перекриття бічного забору чи вихлопу стінками закритої шафи викликає аварійне теплове вимкнення.'
        },
        {
          term: 'Відсіки PSU (`4x` / `8x`) та резервування `Combined` проти `N+1` / `N+N`',
          detail:
            '`C9404R` вміщує до 4 відсіків PSU, а `C9407R`/`C9410R` — до 8 відсіків (`2100W` або `3200W` AC/DC). `power redundancy-mode redundant n+1` резервує 1 PSU для відмовостійкості; `n+n` резервує половину блоків живлення на випадок відмови всієї шини живлення A/B PDU; `combined` сумує 100% потужності без жодного захисту від збою PSU.'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте ідентичність PID обох Supervisor (`SUP-1` + `SUP-1` або `SUP-2XL` + `SUP-2XL`), однаковий реліз IOS-XE у режимі `Install` (`issu`/`xfsu` підтримуються на Dual-SUP), мінімум 6 дюймів вільного бічного простору для обдуву (або фірмові дефлектори side-to-front у 4-стійкових шафах) та подвійні вводи живлення A/B, розраховані під навантаження PoE у режимі `N+1` або `N+N`.',
        'Обмеження платформи: змішані покоління Supervisor (`SUP-1` + `SUP-2`) суворо не підтримуються в одному шасі; `C9400-SUP-1XL` падає до `80 Gbps/слот` у `C9410R`, створюючи перепідписку для лінійних карт `48UX`/`48H` mGig/UPOE+ під піковими сплесками без переходу на `C9400X-SUP-2XL` (`480 Gbps/слот`); блоки `3200W` AC PSU вимагають високовольтної мережі `200–240V` для повної потужності `3200W` (різко знижуючи потужність на `110V`).',
        'Попередження про операційний ризик: експлуатація 384-портового шасі `C9410R` UPOE+ у режимі `power redundancy-mode combined` створює прихований обрив на відмову одного PSU — втрата єдиного блока живлення миттєво знеструмлює десятки точок Wi-Fi або IP-камер. Крім того, монтаж C9400 у глухій серверній шафі без повітряних дефлекторів повертає гарячий лівобічний вихлоп просто у правобічний забір.',
        'Детермінований відкат: збережіть базові дані `show running-config`, `show redundancy` та `show power`. Якщо оновлення ПЗ Dual-SUP SSO або встановлення лінійної карти дестабілізує резервний RP, скасуйте зміну до `install commit` командою `install rollback to committed`, або вимкніть/вийміть лише нову лінійну карту, поки чинний Active Supervisor безперервно пересилає трафік.'
      ],
      cliTitles: [
        'Налаштування Dual-SUP SSO, NSF та резервування живлення N+N на Catalyst 9400',
        'Перевірка стану Supervisor, смуги слотів, температурного режиму та живлення Catalyst 9400'
      ],
      expected:
        'Simulated evidence: `show module` відображає пару `C9400X-SUP-2XL` у слотах 5 та 6 зі статусом `Active` / `Standby Hot` (`sso`), `show power` підтверджує `Redundant (N+N)` із захистом `6400W` від втрати всього вводу PDU A або B, а `show environment fan` засвідчує нормальний тепловий запас бічного охолодження.',
      comparisonTable: {
        title: 'Покоління Supervisor Catalyst 9400 та масштабування за шасі',
        headers: ['Модель Supervisor', 'Покоління ASIC', 'Смуга на слот C9404R / C9407R / C9410R', 'Вбудовані аплінки та ключові можливості'],
        rows: [
          ['`C9400-SUP-1`', 'UADP 2.0', '80G / 80G / 80G', '2x 40G + 8x 10G; початкова модульна шафа'],
          ['`C9400-SUP-1XL` / `-1XL-Y`', 'UADP 2.0', '240G / 120G / 80G', '2x 40G + 8x 10G (`-1XL-Y` додає 2x 25G); 10-слотова перепідписана на mGig'],
          ['`C9400X-SUP-2`', 'UADP 3.0sec', '240G / 240G / 240G', '2x 100G/40G + 4x 25G/10G; 100G IPsec + стабільні 240G/слот'],
          ['`C9400X-SUP-2XL`', 'UADP 3.0sec', '480G / 480G / 480G', '2x 100G/40G + 4x 25G/10G; неблокувальні 480G/слот під щільний 10G mGig/UPOE+']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Модернізація шафи `C9410R` з 1G на `C9400-LC-48HN` (mGig) обмежує пропускну здатність лінійної карти під інтенсивним трафіком Wi-Fi 7 попри 2x 100G аплінки',
          causes: [
            'Шасі досі працює на `C9400-SUP-1XL`, який виділяє лише `80 Gbps/слот` на 10-слотовій задній шині `C9410R`, хоча 48-портова карта mGig може вимагати `> 240 Gbps`.'
          ],
          resolution: [
            'Перевірте `show module` та пропускну здатність на слот; замініть обидва модулі Supervisor у скоординоване вікно на `C9400X-SUP-2` (`240G/слот`) або `C9400X-SUP-2XL` (`480G/слот`).'
          ]
        },
        {
          symptom:
            'Резервний Supervisor у слоті 4 шасі Dual-SUP `C9407R` застрягає у стані `Standby Cold` або `Disabled` після встановлення заміни за RMA',
          causes: [
            'Невідповідність між активним (`C9400-SUP-1XL`) і заміненим резервним (`C9400X-SUP-2`) модулями Supervisor або розбіжність версій IOS-XE у режимі `Install`, що блокує синхронізацію SSO.'
          ],
          resolution: [
            'Виконайте `show redundancy` та `show version` на консолі; переконайтеся в ідентичності PID обох Supervisor і збігу версій `packages.conf` (увімкнувши `software auto-upgrade enable`, якщо PID збігаються).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `C9400-SUP-1XL` забезпечує 240 Gbps/слот у C9404R, але падає до 80 Gbps/слот у C9410R, і як `C9400X-SUP-2XL` усуває це обмеження?',
          a: '`SUP-1XL` має фіксовану сукупну смугу ASIC задньої шини, рівномірно поділену між слотами лінійних карт: поділ `480 Gbps` повнодуплексної фабрики LC на 2 слоти LC у `C9404R` дає `240G/слот`, на 4/5 слотів LC у `C9407R` — `120G/слот`, а на 8 слотів LC у `C9410R` знижується до `80G/слот`. `C9400X-SUP-2XL` використовує потужніший кристал UADP 3.0sec, видаючи повні `480 Gbps/слот` на всі 8 слотів LC у `C9410R`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому під час проєктування живлення для Catalyst 9410R із 300+ пристроями PoE+ варто обрати резервування `N+N` замість `N+1` або `Combined`?',
          a: '`Combined` не забезпечує жодної відмовостійкості, а `N+1` рятує лише від збою одного PSU на тій самій шині живлення. Якщо виходить з ладу цілий ДБЖ будівлі чи шина PDU A, лише `N+N` гарантує, що вцілілі блоки живлення вводу B утримають 100% навантаження шасі + PoE без відключення камер, зчитувачів СКУД і точок доступу.',
          difficulty: 'Principal'
        },
        {
          q: 'Яким чином бічний обдув Catalyst 9400 створює прихований тепловий ризик, коли інженери монтують C9407R у закритих серверних шафах під передньо-задній потік ЦОД?',
          a: 'Catalyst 9400 забирає повітря з правої бічної панелі та викидає гаряче повітря через ліву панель. У вузькій серверній шафі з суцільними бічними стінками або вертикальними органайзерами кабелю гарячий вихлоп рециркулює просто назад у впуск — тому обовʼязкові бічно-фронтальні повітроводи/дефлектори або мінімум 6 дюймів вільного зазору з боків.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому неможливо оновити Catalyst 9400 із `SUP-1XL` до `SUP-2XL` без простою, замінюючи по одному слоту в продакшені?',
          a: 'Механізм Dual-SUP SSO на Catalyst 9400 суворо вимагає ідентичних моделей Supervisor в обох слотах SUP; `SUP-1` і `SUP-2` не можуть утворювати пару Active/Standby Hot, тому перехід на нове покоління Supervisor потребує єдиного вікна обслуговування всього шасі для одночасної заміни обох карт.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка стану Dual-SUP SSO на Catalyst 9400, смуги слотів і відмови живлення N+N',
        objectives: [
          'Перевірити синхронізацію Active/Standby Hot `SSO` і стан non-stop forwarding у виділених слотах SUP.',
          'Підтвердити запас потужності `N+N` шляхом моделювання повної втрати вводу живлення A.'
        ],
        steps: [
          'Виконайте `show redundancy`, `show module` і `show power` на Dual-SUP Catalyst 9400 для перевірки ідентичності PID SUP та режиму живлення `N+N`.',
          'Налаштуйте `redundancy mode sso` та `nsf cisco` в OSPF, а потім ініціюйте контрольоване перемикання `redundancy force-switchover` у лабораторії.',
          'Переконайтеся, що активний трафік і сусідство OSPF переживають перемикання, переглядаючи `show redundancy history`.'
        ]
      }
    },
    {
      title: 'Obudowy modułowe Catalyst 9400, generacje Supervisor (SUP-1 do SUP-2XL), obieg boczny i tryby zasilania',
      designBrief:
        'Projektuj gęste szafy kampusowe Catalyst 9400 (C9404R/C9407R/C9410R), dobierając przepustowość SerDes magistrali na slot (`SUP-1` vs `SUP-1XL` vs `SUP-2` vs `SUP-2XL`), konfigurując redundancję Dual-SUP NSF/SSO, planując chłodzenie boczne (side-to-side) oraz budżety PSU N+1/N+N.',
      overview:
        'W przeciwieństwie do stałych przełączników stosowych, Catalyst 9400 centralizuje logikę przekazywania na jednym lub dwóch modułach Supervisor Engine (`SUP`) w trybie hot-standby, połączonych z pasywnymi kartami liniowymi przez gwiaździstą magistralę tylną. Centralizacja eliminuje przeskoki w pierścieniu stosu i upraszcza szafy z 96–384 portami PoE+/UPOE+, ale wprowadza surowe pułapki geometrii pasma na slot: `C9400-SUP-1XL` dostarcza `240 Gbps/slot` w obudowie 4-slotowej, spada do `120 Gbps/slot` w 7-slotowej i `80 Gbps/slot` w 10-slotowej, podczas gdy `C9400X-SUP-2XL` (UADP 3.0sec) udostępnia `480 Gbps/slot` w każdym rozmiarze obudowy. Architekci muszą też zapewnić odstępy dla bocznego przepływu powietrza w zamkniętych szafach i świadomie wybrać tryb mocy `N+1`, `N+N` lub `Combined`.',
      keyConcepts: [
        {
          term: 'Geometria slotów C9404R / C9407R / C9410R i dedykowane zatoki SUP',
          detail:
            'Każda obudowa Catalyst 9400 rezerwuje dwa środkowe sloty wyłącznie dla kart Supervisor (`C9404R`: sloty 2–3 SUP, 1 i 4 LC; `C9407R`: sloty 3–4 SUP, 1–2 i 5–7 LC; `C9410R`: sloty 5–6 SUP, 1–4 i 7–10 LC). Kart liniowych nie można włożyć do slotów SUP, a kart Supervisor nie można zamontować w slotach LC.'
        },
        {
          term: 'Skalowanie magistrali Supervisor (`SUP-1` / `SUP-1XL` vs `SUP-2` / `SUP-2XL`)',
          detail:
            '`C9400-SUP-1` zapewnia `80 Gbps/slot` w każdej obudowie. `C9400-SUP-1XL` / `-1XL-Y` dzieli stałą pojemność magistrali pomiędzy sloty (`240 Gbps/slot` w C9404R, `120 Gbps/slot` w C9407R, `80 Gbps/slot` w C9410R). Nowa generacja `C9400X-SUP-2` (`240 Gbps/slot`) i `C9400X-SUP-2XL` (`480 Gbps/slot` we WSZYSTKICH obudowach) przechodzi na układ **UADP 3.0sec** z natywnym szyfrowaniem 100G IPsec.'
        },
        {
          term: 'Dual-SUP Stateful Switchover (SSO) i NSF',
          detail:
            'Montaż dwóch identycznych modułów Supervisor włącza tryb Active/Standby Hot `SSO`, na bieżąco replikując stan L2/MAC/interfejsów/ACL/CEF/sesji, dzięki czemu przełączenie płaszczyzny sterowania zachowuje sprzętowe przekazywanie, a `NSF` (Non-Stop Forwarding) podtrzymuje sąsiedztwa OSPF/BGP/EIGRP podczas przejęcia roli RP. Mieszanie `SUP-1` i `SUP-2` w jednej obudowie jest nieobsługiwane.'
        },
        {
          term: 'Boczny przepływ powietrza (Side-to-Side) i wymogi kierownic w szafach',
          detail:
            'Obudowy C9400 zasysają chłodne powietrze z prawej strony (patrząc od przodu) i wyrzucają gorące z lewej strony przez pojedynczy moduł wentylatorów serwisowany z tyłu (`C9404-FAN`, `C9407-FAN`, `C9410-FAN`). Płytka głębokość ok. 16 cali pasuje do starych szaf 2-słupkowych, ale zablokowanie bocznych wlotów lub wylotów ściankami zamkniętej szafy powoduje przegrzanie i wyłączenie termiczne.'
        },
        {
          term: 'Zatoki PSU (`4x` / `8x`) oraz redundancja `Combined` vs `N+1` / `N+N`',
          detail:
            '`C9404R` mieści do 4 zatok PSU, a `C9407R`/`C9410R` do 8 zatok (`2100W` lub `3200W` AC/DC). `power redundancy-mode redundant n+1` rezerwuje 1 PSU na wypadek awarii; `n+n` rezerwuje połowę zasilaczy przed awarią całej linii zasilającej A/B PDU; `combined` sumuje 100% mocy bez żadnej ochrony przed utratą PSU.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zweryfikuj identyczne PID obu kart Supervisor (`SUP-1` + `SUP-1` albo `SUP-2XL` + `SUP-2XL`), spójną wersję IOS-XE w trybie `Install` (`issu`/`xfsu` są dostępne na Dual-SUP), minimum 6 cali wolnej przestrzeni z boku (lub zestawy kierownic side-to-front w szafach 4-słupkowych) oraz podwójne tory zasilania A/B zwymiarowane pod obciążenie PoE w trybie `N+1` lub `N+N`.',
        'Ograniczenia platformy: mieszanie generacji Supervisor (`SUP-1` + `SUP-2`) w jednej obudowie jest surowo zabronione; `C9400-SUP-1XL` spada do `80 Gbps/slot` w `C9410R`, tworząc nadsubskrypcję dla kart `48UX`/`48H` mGig/UPOE+ przy szczytach ruchu bez aktualizacji do `C9400X-SUP-2XL` (`480 Gbps/slot`); zasilacze `3200W` AC wymagają obwodów `200–240V` do osiągnięcia pełnych `3200W` (znacznie redukując moc przy `110V`).',
        'Ostrzeżenie o ryzyku operacyjnym: praca 384-portowego `C9410R` UPOE+ w trybie `power redundancy-mode combined` stwarza ukryty punkt załamania przy awarii pojedynczego PSU — utrata jednego zasilacza natychmiast odcina zasilanie PoE dziesiątek punktów Wi-Fi lub kamer IP. Ponadto montaż C9400 w zamkniętej szafie serwerowej bez kanałów powietrznych zawraca gorący wylot z lewej strony prosto do prawego wlotu.',
        'Deterministyczny rollback: zapisz bazowe `show running-config`, `show redundancy` i `show power`. Jeśli aktualizacja Dual-SUP SSO lub dołożenie karty liniowej zdestabilizuje rezerwowy RP, wycofaj zmianę przed `install commit` komendą `install rollback to committed` albo wyłącz/wysuń wyłącznie nową kartę liniową, podczas gdy czynny Active Supervisor utrzymuje ciągłość przekazywania.'
      ],
      cliTitles: [
        'Konfiguracja Dual-SUP SSO, NSF i redundancji zasilania N+N na Catalyst 9400',
        'Weryfikacja stanu Supervisor, pasma slotów, termiki i zasilania Catalyst 9400'
      ],
      expected:
        'Simulated evidence: `show module` wyświetla parę `C9400X-SUP-2XL` w slotach 5 i 6 ze statusem `Active` / `Standby Hot` (`sso`), `show power` potwierdza `Redundant (N+N)` chroniące `6400W` przed utratą całego toru PDU A lub B, a `show environment fan` potwierdza bezpieczny zapas termiczny bocznego chłodzenia.',
      comparisonTable: {
        title: 'Generacje Supervisor Catalyst 9400 i skalowanie w obudowach',
        headers: ['Model Supervisor', 'Generacja ASIC', 'Pasmo na slot C9404R / C9407R / C9410R', 'Zintegrowane uplinki i kluczowe możliwości'],
        rows: [
          ['`C9400-SUP-1`', 'UADP 2.0', '80G / 80G / 80G', '2x 40G + 8x 10G; podstawowa obudowa modułowa'],
          ['`C9400-SUP-1XL` / `-1XL-Y`', 'UADP 2.0', '240G / 120G / 80G', '2x 40G + 8x 10G (`-1XL-Y` dodaje 2x 25G); 10-slotowa obudowa nadsubskrybowana na mGig'],
          ['`C9400X-SUP-2`', 'UADP 3.0sec', '240G / 240G / 240G', '2x 100G/40G + 4x 25G/10G; 100G IPsec + równe 240G/slot'],
          ['`C9400X-SUP-2XL`', 'UADP 3.0sec', '480G / 480G / 480G', '2x 100G/40G + 4x 25G/10G; nieblokujące 480G/slot dla gęstego 10G mGig/UPOE+']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Rozbudowa szafy `C9410R` z 1G do kart `C9400-LC-48HN` (mGig) ogranicza przepustowość karty przy dużym ruchu Wi-Fi 7 mimo obecności 2x uplinków 100G',
          causes: [
            'Obudowa nadal korzysta z `C9400-SUP-1XL`, który przydziela jedynie `80 Gbps/slot` na 10-slotowej magistrali `C9410R`, mimo że 48-portowa karta mGig potrafi wymagać `> 240 Gbps`.'
          ],
          resolution: [
            'Sprawdź `show module` i przepustowość slotów; zmigruj oba moduły Supervisor w skoordynowanym oknie do `C9400X-SUP-2` (`240G/slot`) lub `C9400X-SUP-2XL` (`480G/slot`).'
          ]
        },
        {
          symptom:
            'Zapasowy Supervisor w slocie 4 obudowy Dual-SUP `C9407R` zatrzymuje się w stanie `Standby Cold` lub `Disabled` po włożeniu części RMA',
          causes: [
            'Niezgodność modeli między aktywnym (`C9400-SUP-1XL`) a nowym rezerwowym (`C9400X-SUP-2`) albo rozbieżność wersji IOS-XE w trybie `Install` blokująca synchronizację SSO.'
          ],
          resolution: [
            'Uruchom `show redundancy` i `show version` przez konsolę; zweryfikuj identyczne PID obu Supervisorów oraz zgodne wersje `packages.conf` (włączając `software auto-upgrade enable`, gdy PID są zgodne).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `C9400-SUP-1XL` oferuje 240 Gbps/slot w C9404R, lecz spada do 80 Gbps/slot w C9410R, i jak `C9400X-SUP-2XL` likwiduje to ograniczenie?',
          a: '`SUP-1XL` posiada stałą sumaryczną przepustowość magistrali ASIC dzieloną równo pomiędzy sloty kart liniowych: podział `480 Gbps` dupleksowej magistrali LC na 2 sloty LC w `C9404R` daje `240G/slot`, na 4/5 slotów LC w `C9407R` daje `120G/slot`, a na 8 slotów LC w `C9410R` spada do `80G/slot`. `C9400X-SUP-2XL` wykorzystuje wydajniejszy układ UADP 3.0sec, zapewniając pełne `480 Gbps/slot` dla wszystkich 8 slotów LC w `C9410R`.',
          difficulty: 'Principal'
        },
        {
          q: 'Projektując zasilanie dla Catalyst 9410R obsługującego ponad 300 urządzeń PoE+, dlaczego wybierzesz tryb `N+N` zamiast `N+1` lub `Combined`?',
          a: '`Combined` nie daje żadnej tolerancji awarii, a `N+1` chroni wyłącznie przed utratą pojedynczego PSU na tej samej szynie. Jeśli wyłączy się cały UPS budynku lub szyna PDU A, tryb `N+N` gwarantuje, że sprawne zasilacze na torze B utrzymają 100% zapotrzebowania obudowy i PoE bez odcinania kamer, czytników kontroli dostępu ani punktów AP.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób boczny obieg powietrza Catalyst 9400 stwarza ciche zagrożenie termiczne, gdy inżynierowie montują C9407R w zamkniętych szafach serwerowych przeznaczonych do przepływu przód-tył?',
          a: 'Catalyst 9400 zasysa powietrze prawym bokiem i wyrzuca gorące lewym bokiem. W wąskiej szafie serwerowej z pełnymi ściankami bocznymi lub pionowymi organizerami kabli gorący wywiew zawraca wprost do wlotu — co wymaga zestawów kierownic boczno-przednich lub co najmniej 6 cali prześwitu z obu stron.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nie można zaktualizować Catalyst 9400 z `SUP-1XL` do `SUP-2XL` bezprzerwowo, podmieniając karty po jednym slocie na produkcji?',
          a: 'Architektura Dual-SUP SSO w Catalyst 9400 wymaga ściśle identycznych modeli Supervisor w obu slotach SUP; `SUP-1` i `SUP-2` nie mogą tworzyć pary Active/Standby Hot, więc zmiana generacji Supervisorów wymaga pełnego okna serwisowego całej obudowy i równoczesnej wymiany obu modułów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja stanu Dual-SUP SSO w Catalyst 9400, pasma slotów oraz awarii toru zasilania N+N',
        objectives: [
          'Zweryfikować synchronizację Active/Standby Hot `SSO` i stan non-stop forwarding na dedykowanych slotach SUP.',
          'Potwierdzić zapas mocy `N+N` poprzez zasymulowanie zaniku całego toru zasilającego A.'
        ],
        steps: [
          'Wykonaj `show redundancy`, `show module` oraz `show power` na Dual-SUP Catalyst 9400, potwierdzając zgodne PID kart SUP oraz tryb zasilania `N+N`.',
          'Skonfiguruj `redundancy mode sso` oraz `nsf cisco` pod OSPF, a następnie wywołaj kontrolowane przełączenie `redundancy force-switchover` w laboratorium.',
          'Sprawdź w `show redundancy history`, czy ruch produkcyjny i sąsiedztwo OSPF przetrwały przełączenie bez zerwania sesji.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. c9k-hw-c9500-vs-9500x
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-hw-c9500-vs-9500x',
    {
      title: 'Проєктування розподілу та ядра кампусу: Catalyst 9500 (UADP 3.0) проти Catalyst 9500X (Silicon One Q200)',
      designBrief:
        'Проєктуйте рівні розподілу та ядра кампусу 10G/25G/50G/100G/400G, зіставляючи Catalyst 9500 High-Performance (`UADP 3.0`: `48Y4C`/`24Y4C`/`32C`/`32QC`) із Catalyst 9500X (`Silicon One Q200`: `28C8D`/`60L4D`), буферизацію на вбудованому HBM, програмованість P4, масштаб SDM/FIB і межі з Nexus 9000.',
      overview:
        'Лінійка Catalyst 9500 поєднує в однакових 1RU-корпусах дві принципово різні епохи кремнію. Серія High-Performance на базі UADP 3.0 (`C9500-48Y4C`, `C9500-24Y4C`, `C9500-32QC` та двочиповий `C9500-32C`) видає `3.2`–`6.4 Tbps` зі спільним буфером `36 MB` на ASIC і внутрішніми/дискретними таблицями EM/LPM + TCAM під кампусний розподіл. Натомість `Catalyst 9500X` (`C9500X-28C8D` і `C9500X-60L4D`) переходить на P4-програмований ASIC **Cisco Silicon One Q200** (`12.8 Tbps` односпрямовано / `6.4 Tbps` у повному дуплексі, до `80 MB` SMS + **8 GB вбудованого глибокого буфера HBM** і відсутність зовнішніх мікросхем TCAM/SRAM), відкриваючи порти 400G QSFP-DD, 50G SFP56 і масштаб 2M маршрутів при збереженні звичної операційної моделі IOS-XE.',
      keyConcepts: [
        {
          term: 'SKU UADP 3.0 (`48Y4C`/`24Y4C`/`32QC`/`32C`) проти Silicon One Q200 (`28C8D`/`60L4D`)',
          detail:
            '`C9500-48Y4C` (48x 25G + 4x 100G), `24Y4C` (24x 25G + 4x 100G) і `32QC` (32x 40G / 16x 100G) містять 1x UADP 3.0 (`3.2 Tbps`), тоді як `C9500-32C` (32x 100G) використовує 2x UADP 3.0 (`6.4 Tbps`). `C9500X-28C8D` (28x 100G QSFP28 + 8x 400G QSFP-DD) і `C9500X-60L4D` (60x 50G SFP56 + 4x 400G QSFP-DD) працюють на єдиному 7-нм кристалі `Silicon One Q200`.'
        },
        {
          term: 'UADP 3.0 (`36 MB`) проти вбудованого HBM у Silicon One Q200 (`8 GB`) без зовнішньої памʼяті',
          detail:
            'UADP 3.0 покладається на `36 MB` уніфікованого буфера пакетів на ASIC і розділені таблиці EM/LPM + TCAM (~416K записів FIB, ~54K записів ACL TCAM). Silicon One Q200 обʼєднує `80 MB` низькозатримкового буфера SMS І **8 GB вбудованої памʼяті High Bandwidth Memory (HBM)** прямо на підкладці пакета — повністю усуваючи зовнішні мікросхеми TCAM/SRAM і поглинаючи масивні мікросплески 400G-до-25G.'
        },
        {
          term: 'Програмованість P4 та підтримка оптики 10G/25G/50G/100G/400G',
          detail:
            '`C9500X` виконує P4-програмований конвеєр пересилання всередині IOS-XE, підтримуючи порти `50G SFP56` (`C9500X-60L4D`) і `400G QSFP-DD` (`DR4`/`FR4`/`ZR`) зі зворотною сумісністю 10G/25G/100G — напряму зʼєднуючи аплінки кампусного розподілу з 400G-ядром без громіздких модульних шасі.'
        },
        {
          term: 'Масштабування FIB / SDM та нюанси паритету функцій',
          detail:
            '`C9500` на UADP 3.0 використовує `sdm prefer` (`core`, `distribution`, `nat` або налаштовуваний SDM) із перезавантаженням для перерозподілу EM/LPM/TCAM (~32K–416K профілів маршрутів). `C9500X` Q200 масштабується до `2M маршрутів IPv4` і `256K MAC` у таблицях на базі HBM — водночас інженери мають звіряти release notes IOS-XE 17.15 щодо відмінностей Q200 у SVL/SDA/NAT/MACsec.'
        },
        {
          term: 'Ядро кампусу (`C9500X` IOS-XE) проти Leaf/Spine ЦОД (`Nexus 9000` NX-OS)',
          detail:
            'Обирайте `C9500X`, коли ядро/розподіл кампусу потребують щільності 100G/400G, глибоких буферів HBM, SD-Access/TrustSec/SVL і єдиної автоматизації IOS-XE / Catalyst Center. Обирайте `Nexus 9000` (ASIC Cloud-Scale під `NX-OS`) для фабрик Top-of-Rack/Spine у ЦОД із vPC, масштабом DC VXLAN BGP EVPN або lossless RDMA RoCEv2.'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте сумісність StackWise Virtual (`SVL`) — ніколи не змішуйте `C9500-48Y4C` (UADP 3.0) і `C9500X-28C8D` (Silicon One Q200) в одному домені SVL! Також перевірте напрямок обдуву front-to-back проти port-side intake (PID `C9500-FAN-1` / `C9500X-FAN`) та теплові/енергетичні бюджети 400G QSFP-DD (рекомендовано PDU `240V` для навантаженого `C9500X` із когерентною оптикою `400G-ZR`).',
        'Обмеження платформи: `C9500-48Y4C`/`24Y4C`/`32QC` обмежені `3.2 Tbps` (`1x UADP 3.0`) і `36 MB` буфера; `C9500-32C` досягає `6.4 Tbps` (`2x UADP 3.0`) із міжчиповою затримкою SIF для портів між ASIC 0 і ASIC 1; `C9500X` Q200 підтримує `12.8 Tbps` односпрямовано (`6.4 Tbps` у повному дуплексі) та до `2M` маршрутів, але НЕ стекується фізично з `C9300` і не обʼєднується у SVL зі звичайним `C9500`.',
        'Попередження про операційний ризик: хибне припущення, що `C9500X` успадковує ідентичні команди TCAM або профілі `sdm prefer` від UADP 3.0, ламає скрипти валідації під час міграції ядра, а встановлення енергоємної оптики `400G-ZR` QSFP-DD на слабкі лінії `110V` або у стійки зі зворотним потоком повітря спричиняє тепловий тротлінг трансиверів.',
        'Детермінований відкат: під час поетапної міграції тримайте як наявну пару розподілу UADP `C9500`, так і нові вузли ядра `C9500X` підключеними через маршрутизовані лінки `/31` OSPF/BGP замість спроб змішаного SVL. Поверніть метрику маршрутизації або BGP local-pref на початкову пару `C9500` (`max-metric router-lsa` / AS-path prepend), якщо телеметрія Q200 чи поведінка LACP/SVL не пройде приймальні тести.'
      ],
      cliTitles: [
        'Базова конфігурація інтерфейсів 400G/50G ядра Catalyst 9500X, масштабу та breakout',
        'Порівняння апаратних ресурсів UADP 3.0 проти Silicon One Q200 і масштабу SDM'
      ],
      expected:
        'Simulated evidence: `show platform resources` підтверджує здоровий стан `32 GB` DRAM і `8192 MB` (`8 GB`) буфера Q200 HBM на `C9500X-28C8D`, а `show interfaces FourHundredGigE1/0/29 transceiver detail` засвідчує коректну оптичну потужність по лініях `400G-FR4` і температуру в допустимих межах.',
      comparisonTable: {
        title: 'Catalyst 9500 (UADP 3.0) проти Catalyst 9500X (Silicon One Q200) проти Nexus 9000',
        headers: ['Архітектурний вимір', 'C9500 High-Perf (`48Y4C`/`32C`)', 'C9500X (`28C8D`/`60L4D`)', 'Nexus 9300-GX2 (роль у ЦОД)'],
        rows: [
          ['Кремній ASIC', '1x або 2x `UADP 3.0` (16nm)', '1x `Silicon One Q200` (7nm P4)', 'Cloud-Scale NX-OS ASIC'],
          ['Макс. повнодуплексна ємність', '`3.2 Tbps` (`48Y4C`) / `6.4 Tbps` (`32C`)', '`6.4 Tbps` full-duplex (`12.8 Tbps` загалом)', 'До `12.8 Tbps`+ фабрики ЦОД'],
          ['Памʼять пакетного буфера', '`36 MB` уніфікована на ASIC', '`80 MB` SMS + `8 GB` вбудований HBM', '40–100 MB спільного буфера ЦОД'],
          ['Архітектура таблиць / маршрутів', 'EM/LPM + TCAM (~416K FIB через SDM)', 'Вбудована на базі HBM (~2M маршрутів IPv4)', 'Масштаб UFT hash/LPM для ЦОД'],
          ['ОС та архітектурна роль', 'IOS-XE; ядро/розподіл кампусу + SVL', 'IOS-XE; 100G/400G ядро кампусу + SDA/SVL', 'NX-OS; Spine/Leaf ЦОД + vPC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Спроба обʼєднати наявний `C9500-48Y4C` із новим `C9500X-28C8D` у StackWise Virtual (`SVL`) залишає Switch 2 ізольованим із помилками апаратної невідповідності',
          causes: [
            'SVL на Catalyst 9500 суворо вимагає однакових сімейств обладнання та поколінь ASIC (`UADP 3.0` не може сформувати спільну площину керування/даних SVL із `Silicon One Q200`).'
          ],
          resolution: [
            'Перевіряйте ідентичність PID перед налаштуванням SVL (`C9500X-28C8D` + `C9500X-28C8D`), або зʼєднайте пару `C9500` і пару `C9500X` через чисті Layer 3 ECMP лінки BGP/OSPF на час кампусної міграції.'
          ]
        },
        {
          symptom:
            'Розгалуження (breakout) `400G-FR4` QSFP-DD на `C9500X-28C8D` не піднімає чотири лінки `100G` у бік старих комутаторів `100G-SR4` попри наявність світлового сигналу',
          causes: [
            '`400G-DR4` розгалужується по одномодовому волокну на `4x 100G-DR` (паралельні 100G лямбди), тоді як `100G-SR4` працює на `4x 25G` NRZ по багатомодовому MPO (а `400G-FR4` використовує дуплексний CWDM4 SMF і взагалі не розгалужується на `4x 100G`).'
          ],
          resolution: [
            'Перевірте оптику breakout через `show interfaces transceiver detail` і зʼєднуйте `400G-DR4` SMF суворо з аналогами `100G-DR` (або дотримуйтеся правил `400G-SR4.2`/`SR8` для багатомоду згідно з матрицею сумісності трансиверів Cisco).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому заміна зовнішніх дискретних мікросхем TCAM/SRAM на вбудований HBM у Silicon One Q200 (`C9500X`) кардинально змінює поведінку мікросплесків і масштабу маршрутизації ядра кампусу порівняно з UADP 3.0 (`C9500`)?',
          a: 'UADP 3.0 обмежений `36 MB` буфера пакетів і ~416K записами FIB, поділеними між дискретними структурами EM/LPM і TCAM (`sdm prefer`). Silicon One Q200 інтегрує `80 MB` швидкого SMS разом із `8 GB` вбудованої памʼяті High Bandwidth Memory (`HBM`), масштабуючись до 2M маршрутів IPv4 і поглинаючи багато-мілісекундні мікросплески зниження швидкості 400G-до-25G без затримок зовнішньої памʼяті та вузьких місць плати.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли Principal-архітектор має розгортати `Catalyst 9500X` (`IOS-XE`) у кампусному ядрі замість `Nexus 9000` (`NX-OS`), а коли Nexus 9000 лишається обовʼязковим?',
          a: 'Розгортайте `C9500X` у кампусному ядрі/розподілі, де потрібні IOS-XE SVL, SD-Access Border/Control-Plane, політики TrustSec SGT, телеметрія Catalyst Center і щільність `50G SFP56`/`400G QSFP-DD`. Залишайте `Nexus 9000` усередині ЦОД для серверного vPC, високонавантаженого DC VXLAN BGP EVPN і наднизькозатримкових фабрик RoCEv2/RDMA для AI або систем зберігання даних.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `C9500-32C` (2x UADP 3.0 ASIC) внутрішньо відрізняється від `C9500-48Y4C` (1x UADP 3.0 ASIC) при проєктуванні наднизькозатримкових потоків схід-захід?',
          a: '`C9500-48Y4C` комутує кожен порт 25G/100G локально через єдиний ASIC UADP 3.0 (`3.2 Tbps`), тоді як `C9500-32C` ділить свої 32x порти 100G між двома ASIC UADP 3.0 (`6.4 Tbps`) — отже, пакети, що надходять на ASIC 0 і виходять через ASIC 1, мусять проходити внутрішні міжчипові зʼєднання й не ділять локальний буфер одного ASIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Що зламається, якщо інженер встановить оптику 10G у порти `C9500X-60L4D` (`50G SFP56`), не перевіривши обмеження груп портів або сумісність SVL?',
          a: 'Хоча посадкові місця SFP56 зворотно сумісні з трансиверами 25G/10G SFP28/SFP+, змішування швидкостей у спільних групах портів (`hw-module` speed groups) або спроба обʼєднати `C9500X` зі старішим UADP `C9500` у SVL призведе до помилки ініціалізації порту або відхилення створення SVL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння розділення SDM на UADP 3.0 та діагностики ядра Silicon One Q200',
        objectives: [
          'Порівняти розподіл `sdm prefer` на UADP 3.0 із телеметрією HBM і ресурсів платформи на `C9500X`.',
          'Перевірити поведінку груп портів breakout 400G/100G і показники DOM по лініях трансивера.'
        ],
        steps: [
          'На `C9500` із UADP 3.0 виконайте `show sdm prefer` та `show platform hardware fed switch active fwd-asic resource tcam utilization`, щоб зафіксувати межі FIB і ACL.',
          'На `C9500X` виконайте `show platform resources` та `show interfaces transceiver detail`, підтвердивши статус буфера `8 GB` HBM і оптичне здоровʼя багатолінійних QSFP-DD.',
          'Задокументуйте шлях міграції L3 ECMP від SVL `C9500` до SVL `C9500X` без змішаного міжчипового пірингу SVL.'
        ]
      }
    },
    {
      title: 'Projektowanie dystrybucji i rdzenia kampusu: Catalyst 9500 (UADP 3.0) vs Catalyst 9500X (Silicon One Q200)',
      designBrief:
        'Projektuj warstwy dystrybucji i rdzenia kampusu 10G/25G/50G/100G/400G, zestawiając Catalyst 9500 High-Performance (`UADP 3.0`: `48Y4C`/`24Y4C`/`32C`/`32QC`) z Catalyst 9500X (`Silicon One Q200`: `28C8D`/`60L4D`), buforowanie HBM w układzie, programowalność P4, skalowanie SDM/FIB oraz granice z Nexus 9000.',
      overview:
        'Rodzina Catalyst 9500 kryje w identycznych obudowach 1RU dwie fundamentalnie różne epoki układów krzemowych. Linia High-Performance oparta na UADP 3.0 (`C9500-48Y4C`, `C9500-24Y4C`, `C9500-32QC` i dwuukładowy `C9500-32C`) oferuje `3.2` do `6.4 Tbps` z buforem współdzielonym `36 MB` na ASIC oraz tablicami EM/LPM + TCAM dla dystrybucji kampusowej. Natomiast `Catalyst 9500X` (`C9500X-28C8D` i `C9500X-60L4D`) wprowadza programowalny w P4 układ **Cisco Silicon One Q200** (`12.8 Tbps` jednokierunkowo / `6.4 Tbps` full-duplex, do `80 MB` SMS + **8 GB głębokiego bufora HBM w układzie** i zero zewnętrznych kości TCAM/SRAM), udostępniając porty 400G QSFP-DD, 50G SFP56 i skalę 2M tras przy zachowaniu jednolitego modelu operacyjnego IOS-XE.',
      keyConcepts: [
        {
          term: 'Modele UADP 3.0 (`48Y4C`/`24Y4C`/`32QC`/`32C`) vs Silicon One Q200 (`28C8D`/`60L4D`)',
          detail:
            '`C9500-48Y4C` (48x 25G + 4x 100G), `24Y4C` (24x 25G + 4x 100G) oraz `32QC` (32x 40G / 16x 100G) używają 1x UADP 3.0 (`3.2 Tbps`), podczas gdy `C9500-32C` (32x 100G) ma 2x UADP 3.0 (`6.4 Tbps`). `C9500X-28C8D` (28x 100G QSFP28 + 8x 400G QSFP-DD) i `C9500X-60L4D` (60x 50G SFP56 + 4x 400G QSFP-DD) działają na pojedynczym układzie 7nm `Silicon One Q200`.'
        },
        {
          term: 'UADP 3.0 (`36 MB`) vs zintegrowany HBM w Silicon One Q200 (`8 GB`) i brak pamięci zewnętrznej',
          detail:
            'UADP 3.0 korzysta z `36 MB` zunifikowanego bufora pakietów na ASIC oraz wydzielonych partycji EM/LPM + TCAM (~416K wpisów FIB, ~54K wpisów ACL TCAM). Silicon One Q200 integruje `80 MB` szybkiego bufora SMS ORAZ **8 GB pamięci High Bandwidth Memory (HBM)** bezpośrednio w obudowie układu — eliminując zewnętrzne układy TCAM/SRAM i pochłaniając potężne mikroimpulsy 400G-do-25G.'
        },
        {
          term: 'Programowalność P4 i obsługa optyki 10G/25G/50G/100G/400G',
          detail:
            '`C9500X` uruchamia potok przekazywania programowalny w P4 wewnątrz IOS-XE, wspierając porty `50G SFP56` (`C9500X-60L4D`) i `400G QSFP-DD` (`DR4`/`FR4`/`ZR`) wraz ze wsteczną kompatybilnością 10G/25G/100G — łącząc dystrybucję kampusową bezpośrednio z rdzeniem 400G bez rozmiaru obudów modularnych.'
        },
        {
          term: 'Skalowanie FIB / SDM oraz różnice funkcjonalne',
          detail:
            '`C9500` na UADP 3.0 wykorzystuje `sdm prefer` (`core`, `distribution`, `nat` lub definiowany SDM) z wymogiem restartu do przydziału tablic EM/LPM/TCAM (~32K–416K profili tras). `C9500X` Q200 skaluje się do `2M tras IPv4` i `256K MAC` dzięki tablicom opartym na HBM — inżynierowie muszą jednak sprawdzać noty wydania IOS-XE 17.15 pod kątem różnic Q200 w SVL/SDA/NAT/MACsec.'
        },
        {
          term: 'Rdzeń kampusu (`C9500X` IOS-XE) vs Leaf/Spine Data Center (`Nexus 9000` NX-OS)',
          detail:
            'Wybieraj `C9500X`, gdy rdzeń lub dystrybucja kampusu wymaga gęstości 100G/400G, głębokich buforów HBM, SD-Access/TrustSec/SVL oraz spójnej automatyzacji IOS-XE / Catalyst Center. Wybieraj `Nexus 9000` (układy Cloud-Scale na `NX-OS`) w fabrykach Top-of-Rack/Spine Data Center wymagających vPC, skali DC VXLAN BGP EVPN czy bezstratnego RoCEv2 RDMA.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: potwierdź zgodność StackWise Virtual (`SVL`) — nigdy nie łącz `C9500-48Y4C` (UADP 3.0) z `C9500X-28C8D` (Silicon One Q200) w jednej domenie SVL! Sprawdź też kierunek chłodzenia front-to-back vs port-side intake (PID `C9500-FAN-1` / `C9500X-FAN`) oraz budżet termiczny i mocowy 400G QSFP-DD (zalecane PDU `240V` dla obciążonych `C9500X` z koherentną optyką `400G-ZR`).',
        'Ograniczenia platformy: `C9500-48Y4C`/`24Y4C`/`32QC` osiągają maks. `3.2 Tbps` (`1x UADP 3.0`) i `36 MB` bufora; `C9500-32C` osiąga `6.4 Tbps` (`2x UADP 3.0`) z opóźnieniem przejścia między ASIC SIF między ASIC 0 a ASIC 1; `C9500X` Q200 oferuje `12.8 Tbps` jednokierunkowo (`6.4 Tbps` full-duplex) i do `2M` tras, lecz NIE łączy się w stos fizyczny z `C9300` ani w SVL z modelami non-X `C9500`.',
        'Ostrzeżenie o ryzyku operacyjnym: założenie, że `C9500X` dziedziczy identyczne polecenia TCAM lub profile `sdm prefer` z UADP 3.0, powoduje błędne działanie skryptów walidacyjnych w trakcie migracji rdzenia, a montaż prądożernej optyki `400G-ZR` QSFP-DD na niedowymiarowanych obwodach `110V` lub w szafach o odwróconym przepływie powietrza wywołuje dławienie termiczne wkładek.',
        'Deterministyczny rollback: podczas etapowej migracji utrzymuj zarówno dotychczasową parę dystrybucyjną UADP `C9500`, jak i nowe węzły rdzenia `C9500X` połączone trasowanymi łączami `/31` OSPF/BGP zamiast ryzykować mieszany SVL. Wycofaj koszt routingu lub BGP local-pref z powrotem na parę `C9500` (`max-metric router-lsa` / AS-path prepend), jeśli telemetria Q200 lub zachowanie LACP/SVL nie przejdzie odbioru.'
      ],
      cliTitles: [
        'Konfiguracja bazowa interfejsów rdzeniowych 400G/50G Catalyst 9500X, skali i breakout',
        'Porównanie sprzętu UADP 3.0 vs Silicon One Q200 oraz skali SDM'
      ],
      expected:
        'Simulated evidence: `show platform resources` potwierdza zdrowy stan `32 GB` DRAM i `8192 MB` (`8 GB`) bufora Q200 HBM na `C9500X-28C8D`, a `show interfaces FourHundredGigE1/0/29 transceiver detail` potwierdza prawidłową moc optyczną torów `400G-FR4` i temperaturę w normie.',
      comparisonTable: {
        title: 'Catalyst 9500 (UADP 3.0) vs Catalyst 9500X (Silicon One Q200) vs Nexus 9000',
        headers: ['Wymiar architektoniczny', 'C9500 High-Perf (`48Y4C`/`32C`)', 'C9500X (`28C8D`/`60L4D`)', 'Nexus 9300-GX2 (rola DC)'],
        rows: [
          ['Układ ASIC', '1x lub 2x `UADP 3.0` (16nm)', '1x `Silicon One Q200` (7nm P4)', 'Cloud-Scale NX-OS ASIC'],
          ['Maks. przepustowość full-duplex', '`3.2 Tbps` (`48Y4C`) / `6.4 Tbps` (`32C`)', '`6.4 Tbps` full-duplex (`12.8 Tbps` łącznie)', 'Do `12.8 Tbps`+ fabryki DC'],
          ['Pamięć bufora pakietów', '`36 MB` zunifikowane na ASIC', '`80 MB` SMS + `8 GB` HBM w układzie', '40–100 MB współdzielony bufor DC'],
          ['Architektura tablic / tras', 'EM/LPM + TCAM (~416K FIB przez SDM)', 'Oparte na HBM w układzie (~2M tras IPv4)', 'Skala haszująca UFT/LPM dla DC'],
          ['System i rola', 'IOS-XE; rdzeń/dystrybucja kampusu + SVL', 'IOS-XE; rdzeń kampusu 100G/400G + SDA/SVL', 'NX-OS; Spine/Leaf Data Center + vPC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Próba połączenia istniejącego `C9500-48Y4C` z nowo zakupionym `C9500X-28C8D` w StackWise Virtual (`SVL`) pozostawia Switch 2 odizolowany z błędami niezgodności sprzętowej',
          causes: [
            'SVL w Catalyst 9500 bezwzględnie wymaga zgodnych rodzin sprzętowych i generacji ASIC (`UADP 3.0` nie utworzy wspólnej płaszczyzny sterowania/danych SVL z `Silicon One Q200`).'
          ],
          resolution: [
            'Weryfikuj zgodność PID przed wdrożeniem SVL (`C9500X-28C8D` + `C9500X-28C8D`), albo połącz parę `C9500` i parę `C9500X` czystymi łączami warstwy L3 ECMP BGP/OSPF podczas migracji kampusu.'
          ]
        },
        {
          symptom:
            'Rozbicie (breakout) `400G-FR4` QSFP-DD na `C9500X-28C8D` nie podnosi czterech łączy `100G` do starszych przełączników `100G-SR4` mimo poprawnego poziomu mocy optycznej',
          causes: [
            '`400G-DR4` rozdziela się po światłowodzie jednomodowym na `4x 100G-DR` (równoległe długości fal 100G), podczas gdy `100G-SR4` pracuje na `4x 25G` NRZ po wielomodowym MPO (`400G-FR4` używa dupleksowego CWDM4 SMF i w ogóle nie obsługuje podziału na `4x 100G`).'
          ],
          resolution: [
            'Zweryfikuj optykę breakout poleceniem `show interfaces transceiver detail` i łącz `400G-DR4` SMF wyłącznie z partnerami `100G-DR` (lub stosuj reguły wielomodowe `400G-SR4.2`/`SR8` wg macierzy zgodności Cisco).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zastąpienie zewnętrznych układów TCAM/SRAM zintegrowaną pamięcią HBM w Silicon One Q200 (`C9500X`) zasadniczo zmienia zachowanie mikroimpulsów i skalowanie routingu w rdzeniu kampusu względem UADP 3.0 (`C9500`)?',
          a: 'UADP 3.0 ma limit `36 MB` bufora pakietów oraz ok. 416K wpisów FIB rozdzielonych na dyskretne struktury EM/LPM i TCAM (`sdm prefer`). Silicon One Q200 integruje `80 MB` szybkiego SMS oraz `8 GB` pamięci High Bandwidth Memory (`HBM`) bezpośrednio w układzie, skalując się do 2M tras IPv4 i pochłaniając wielomilisekundowe mikroimpulsy redukcji prędkości 400G-do-25G bez opóźnień pamięci zewnętrznej ani wąskich gardeł PCB.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy główny architekt powinien wdrożyć `Catalyst 9500X` (`IOS-XE`) w rdzeniu kampusu zamiast `Nexus 9000` (`NX-OS`), a kiedy Nexus 9000 pozostaje obowiązkowy?',
          a: 'Wdrażaj `C9500X` w rdzeniu/dystrybucji kampusu wymagającej IOS-XE SVL, SD-Access Border/Control-Plane, egzekwowania TrustSec SGT, telemetrii Catalyst Center oraz gęstości `50G SFP56`/`400G QSFP-DD`. Pozostaw `Nexus 9000` w Data Center dla serwerowego vPC, wysokoskalowego DC VXLAN BGP EVPN oraz ultraniskoopóźnieniowych fabryk RoCEv2/RDMA dla AI lub macierzy pamięci masowych.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `C9500-32C` (2x UADP 3.0 ASIC) różni się wewnętrznie od `C9500-48Y4C` (1x UADP 3.0 ASIC) przy projektowaniu ultraniskoopóźnieniowego ruchu wschód-zachód?',
          a: '`C9500-48Y4C` przełącza każdy port 25G/100G lokalnie przez pojedynczy układ UADP 3.0 (`3.2 Tbps`), natomiast `C9500-32C` dzieli 32 porty 100G na dwa układy UADP 3.0 (`6.4 Tbps`) — co oznacza, że pakiety wchodzące na ASIC 0 i wychodzące na ASIC 1 muszą pokonać wewnętrzne łącza międzyukładowe i nie współdzielą lokalnej puli bufora jednego ASIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Co zawiedzie, jeśli inżynier zamontuje wkładki 10G w portach `C9500X-60L4D` (`50G SFP56`) bez sprawdzenia ograniczeń grup portów lub zgodności SVL?',
          a: 'Mimo że klatki SFP56 są wstecznie kompatybilne z optyką 25G/10G SFP28/SFP+, mieszanie prędkości we współdzielonych grupach portów (`hw-module` speed groups) lub próba spięcia `C9500X` ze starszym UADP `C9500` w SVL zakończy się błędem inicjalizacji portów albo odrzuceniem zestawienia SVL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie podziału SDM w UADP 3.0 oraz diagnostyki rdzenia Silicon One Q200',
        objectives: [
          'Porównać alokację `sdm prefer` na UADP 3.0 z telemetrią HBM i zasobów platformy na `C9500X`.',
          'Zweryfikować zachowanie grup portów breakout 400G/100G i odczyty DOM per tor optyczny.'
        ],
        steps: [
          'Na `C9500` z UADP 3.0 uruchom `show sdm prefer` oraz `show platform hardware fed switch active fwd-asic resource tcam utilization`, aby odnotować limity FIB i ACL.',
          'Na `C9500X` uruchom `show platform resources` oraz `show interfaces transceiver detail`, potwierdzając stan bufora `8 GB` HBM oraz parametry optyczne wielotorowych QSFP-DD.',
          'Udokumentuj ścieżkę migracji L3 ECMP z SVL `C9500` do SVL `C9500X` bez mieszanego parowania SVL między różnymi ASIC.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. c9k-hw-c9600-chassis-core
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-hw-c9600-chassis-core',
    {
      title: 'Архітектура ядра Catalyst 9600 (C9606R): SUP-1 проти C9600X-SUP-2, лінійні карти, живлення та барометричне охолодження',
      designBrief:
        'Проєктуйте високодоступні модульні кампусні ядра Catalyst C9606R, порівнюючи `C9600-SUP-1` (UADP 3.0) і `C9600X-SUP-2` (Silicon One Q200), бюджети задньої шини по слотах, сумісність лінійних карт `40YL4CD`, правило мінімум 3 PSU при `110V` та барометричне 9-вентиляторне охолодження.',
      overview:
        'Catalyst 9600 (`C9606R`) — це модульне шасі кампусного ядра Cisco, яке замінює застарілі ядра Catalyst 4500/6500/6800 6-слотовою пасивною задньою шиною, де вся логіка пересилання розміщена на модулях Supervisor у слотах 3 і 4, що обслуговують чотири лінійні карти у слотах 1, 2, 5 та 6. Перехід із `C9600-SUP-1` (`UADP 3.0`, `2.4 Tbps/слот`, `9.6 Tbps` на систему) на `C9600X-SUP-2` (`Silicon One Q200`, `6.4 Tbps/слот`, `25.6 Tbps` на систему) кратно збільшує ємність шасі та відкриває карти `C9600-LC-40YL4CD` 400G/200G/50G. Не менш критичними в інженерії обʼєкта є 4 відсіки живлення (`2kW`/`3kW`), які вимагають 3 PSU при живленні `110V` проти 2 при `220V`, а також задній лоток `C9606-FAN` із 9 вентиляторами та барометричним датчиком тиску для адаптації охолодження до висоти над рівнем моря.',
      keyConcepts: [
        {
          term: 'Фізична геометрія 6 слотів C9606R (слоти 3–4 SUP, слоти 1–2 та 5–6 LC)',
          detail:
            'Шасі `C9606R` надає 6 горизонтальних слотів: слоти 3 та 4 виділені виключно для резервованих Dual-SUP Active/Standby Hot (`SSO` / `NSF`), а слоти 1, 2, 5 та 6 приймають пасивні мідні або оптичні лінійні карти (`LC`), що містять лише PHY/гірбокси — усе пересилання пакетів виконується на модулях Supervisor.'
        },
        {
          term: 'C9600-SUP-1 (`2.4T/слот`, `9.6T`) проти C9600X-SUP-2 (`6.4T/слот`, `25.6T`)',
          detail:
            '`C9600-SUP-1` (кілька ASIC `UADP 3.0`, 16 GB DRAM) видає `2.4 Tbps` (`1.2 Tbps` у повному дуплексі) на слот LC та `9.6 Tbps` системної ємності (`~4.8 Tbps` full-duplex). `C9600X-SUP-2` (`Silicon One Q200`, 32 GB DDR4, `8 GB` HBM) піднімає планку до `6.4 Tbps` (`3.2 Tbps` full-duplex) на слот і `25.6 Tbps` на систему (`12.8 Tbps` full-duplex).'
        },
        {
          term: 'Сумісність лінійних карт (`48YL`, `24C`, `40YL4CD`)',
          detail:
            '`C9600-LC-48YL` (48x 1/10/25G SFP28) та `C9600-LC-24C` (24x 40G / 12x 100G QSFP28) працюють під ОБОМА `SUP-1` і `SUP-2` (при цьому `SUP-2` розширює щільність/масштаб `24C` на 100G). Натомість 400G-карта `C9600-LC-40YL4CD` (40x 10/25/50G SFP56 + 2x 40/100/200G QSFP56 + 2x 40/100/200/400G QSFP-DD) суворо вимагає `C9600X-SUP-2`.'
        },
        {
          term: '4 відсіки PSU та обовʼязкове правило 3 PSU для `110V`',
          detail:
            '`C9606R` підтримує до 4 гаряче-замінних PSU (`C9600-PWR-2KWAC` або `C9600-PWR-3KWAC`, плюс `2KWDC`). За живлення `110V` AC кожен PSU знижує потужність приблизно вдвічі (наприклад, `2KWAC` видає лише `1050W`), вимагаючи **мінімум 3 PSU** для безпечного живлення навантаженого шасі (`N+1` або надійний запас) проти 2 PSU при `220V` — при цьому змішування вводів `110V` і `220V` в одному шасі заборонене.'
        },
        {
          term: 'Барометричний 9-вентиляторний блок C9606-FAN і передньо-задній обдув',
          detail:
            'На відміну від бічного обдуву шаф C9400, `C9606R` використовує дата-центровий передньо-задній потік повітря, що створюється єдиним гаряче-замінним модулем `C9606-FAN` із 9 індивідуально керованими вентиляторами та вбудованим **барометричним датчиком тиску**, який динамічно коригує криві обертів під висоту/щільність повітря, оптимізуючи акустику й енергоефективність.'
        }
      ],
      architectureDetails: [
        'Передумови: перед розгортанням ядра `C9606R` або оновленням із `SUP-1` на `C9600X-SUP-2` забезпечте лінії живлення PDU `220V` (або встановіть щонайменше 3 PSU за обмеження до `110V`), зазори стійки під передньо-задній гарячий/холодний коридор (включно з глибиною вигину кабелів для оптики `40YL4CD` QSFP-DD) і перевірте збіг моделей `SUP`, оскільки `SUP-1` і `SUP-2` не можуть працювати разом в одному шасі.',
        'Обмеження платформи: `C9600-LC-40YL4CD` НЕ ініціалізується під `C9600-SUP-1`; `C9606R` приймає лише 2 модулі Supervisor (без міжшасійного стекування по задній шині — обʼєднуйте два шасі `C9606R` через **StackWise Virtual** поверх аплінків 100G/400G з Fast Hello + ePAgP DAD); ніколи не змішуйте вводи `110V` і `220V` або `2KWAC`/`3KWAC` без перерахунку зниженої резервованої потужності.',
        'Попередження про операційний ризик: запуск навантаженого `C9606R` (`SUP-2` + 4x лінійні карти + оптика `400G`) лише на 2 PSU, підключених до розеток `110V`, залишає нульове резервування живлення та загрожує миттєвим знеструмленням у разі збою одного PSU або температурного зниження номіналу. Крім того, заміна блока `C9606-FAN` має відбуватися швидко (типово менш як за 90 секунд згідно з настановою з монтажу), щоб уникнути теплового вимкнення Supervisor.',
        'Детермінований відкат: при міграції ядра SVL із `C9600-SUP-1` на `C9600X-SUP-2` оновлюйте шасі почергово за маршрутизованими L3-інтерфейсами замість спроб поєднати `SUP-1` і `SUP-2` через лінки SVL. Зберігайте зняті модулі `SUP-1`, флеш-конфігурації та карти портів лінійних карт напоготові до успішного проходження приймальних перевірок `show redundancy`, `show power` і перемикання `SVL`.'
      ],
      cliTitles: [
        'Конфігурація Dual-SUP SSO, 400G SVL ядра та резервування живлення на Catalyst 9606R',
        'Аудит Supervisor, лінійних карт, напруги PSU та барометричного вентилятора Catalyst 9606R'
      ],
      expected:
        'Simulated evidence: `show module` підтверджує наявність пари `C9600X-SUP-2` у слотах 3–4, що керує лінійними картами `40YL4CD`, `24C` і `48YL` у слотах 1, 2 і 5; `show redundancy states` підтверджує `Active` / `Standby Hot`; `show environment fan` показує `9/9` вентиляторів `OK` на `C9606-FAN` із активним барометричним калібруванням.',
      comparisonTable: {
        title: 'Архітектурна матриця Supervisor та лінійних карт Catalyst 9600',
        headers: ['Компонент / метрика', 'C9600-SUP-1', 'C9600X-SUP-2'],
        rows: [
          ['Кремній пересилання', 'Кілька ASIC `UADP 3.0`', '`Silicon One Q200` (7nm P4 + `8 GB` HBM)'],
          ['Ємність на слот / систему', '`2.4 Tbps`/слот (`9.6 Tbps` система)', '`6.4 Tbps`/слот (`25.6 Tbps` система)'],
          ['CPU / RAM площини керування', '2.0 GHz 8-ядерний / 16 GB DRAM', '2.7 GHz 8-ядерний / 32 GB DDR4'],
          ['Масштаб MAC / маршрутів IPv4', 'До ~82K MAC / ~256K–416K FIB', 'До `256K` MAC / `2M` маршрутів IPv4'],
          ['Сумісні лінійні карти', '`C9600-LC-48YL`, `C9600-LC-24C`', '`48YL`, `24C`, ПЛЮС `C9600-LC-40YL4CD` (400G)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Щойно встановлена `C9600-LC-40YL4CD` у слоті 1 залишається у стані `PwrdDn` або `Incompatible` у наявному ядрі `C9606R`',
          causes: [
            'Шасі досі працює на модулях Supervisor `C9600-SUP-1`, яким бракує ліній фабрики SerDes та підтримки Silicon One Q200, необхідних для `C9600-LC-40YL4CD`.',
            'Або бюджет живлення шасі (`110V` вхід лише з 2 PSU) не має достатнього запасу потужності для запуску високощільної карти 400G.'
          ],
          resolution: [
            'Виконайте `show module` і `show power` для перевірки покоління Supervisor та доступної потужності PSU.',
            'Оновіть обидва Supervisor (слоти 3 і 4) до `C9600X-SUP-2` на підтримуваному IOS-XE 17.x і забезпечте вводи `220V` або >= 3 PSU при роботі від `110V`.'
          ]
        },
        {
          symptom:
            'C9606R реєструє `%PLATFORM_ENV-3-PSU_INSUFFICIENT` і відмовляється вмикати лінійну карту слота 5 одразу після монтажу стендової стійки на розетках `110V`',
          causes: [
            'На вході `110V` AC встановлено лише два блоки `C9600-PWR-2KWAC`, що знизило номінал кожного PSU з `2000W` до `1050W` — цього недостатньо в режимі `N+1` для багатокартового шасі.'
          ],
          resolution: [
            'Встановіть 3-й (а в ідеалі 4-й для `N+N`) PSU при живленні від `110V` AC або переведіть PDU стійки на лінії `200–240V`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Де фізично виконується пошук у таблицях і буферизація всередині шасі Catalyst C9606R, коли пакет входить у слот 1 і виходить через слот 5?',
          a: 'Усі лінійні карти `C9600-LC-*` є пасивними картами PHY/гірбоксів без локальних комутуючих ASIC; кадри зі слота 1 проходять пасивною задньою шиною просто до активного Supervisor у слоті 3 або 4 (`UADP 3.0` на `SUP-1` або `Silicon One Q200` на `SUP-2`), проходять пошук/буферизацію на Supervisor і повертаються шиною до слота 5.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Catalyst C9606R вимагає мінімум три PSU в мережах `110V`, тоді як при `220V` вистачає двох, і чому змішування `110V` та `220V` заборонене?',
          a: 'Кожен AC PSU приблизно вдвічі знижує вихідну потужність на `110V` порівняно з `220V` (наприклад, `C9600-PWR-2KWAC` падає з `2000W` до `1050W`), тож заповненому C9606R потрібно щонайменше 3 PSU на `110V` для покриття навантаження та резервування. Cisco суворо забороняє змішувати вводи `110V` і `220V` у 4 відсіках PSU через асиметричний розподіл струму та ризик просідання напруги.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому барометричний датчик лотка `C9606-FAN` має практичне експлуатаційне значення в корпоративних інсталяціях на різних висотах над рівнем моря?',
          a: 'На рівні моря щільніше повітря відводить тепло ефективніше, ніж розріджене повітря високогірʼя (наприклад, понад 2 000 метрів). Вбудований барометричний датчик тиску дозволяє `C9606R` працювати з нижчими, тихішими й економічнішими обертами на низьких висотах, автоматично підвищуючи RPM для захисту `C9600X-SUP-2` та оптики `400G` на високогірних майданчиках.',
          difficulty: 'Senior'
        },
        {
          q: 'Як архітектор має модернізувати резервовану SVL-пару ядер `C9606R` із `C9600-SUP-1` до `C9600X-SUP-2`, не змішуючи несумісні Supervisor?',
          a: 'Оскільки `SUP-1` і `SUP-2` не можуть ані ділити одне шасі, ані утворювати змішану пару StackWise Virtual, архітектор відводить трафік на Шасі A через L3 IGP/BGP кости, оновлює Шасі B офлайн парою `C9600X-SUP-2`, вводить Шасі B як незалежне маршрутизоване ядро, повторює процедуру на Шасі A і зрештою знову обʼєднує ідентичні шасі `SUP-2` у SVL.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання ємності слотів C9606R, бюджетів живлення 110V проти 220V і готовності SUP-2',
        objectives: [
          'Перевірити розподіл слотів C9606R, сумісність лінійних карт/SUP і запас потужності `N+N` проти `N+1`.',
          'Перевірити барометричний стан вентиляторів і фізичне рознесення лінків SVL по різних слотах.'
        ],
        steps: [
          'Перевірте `show module` на C9606R, щоб переконатися, що у слотах 3–4 встановлені однакові `C9600X-SUP-2`, а в слотах 1–2/5–6 — підтримувані лінійні карти.',
          'Виконайте `show power` і розрахуйте доступну потужність як для `220V` (2+2 PSU), так і для змодельованого зниження `110V` (`1050W`/PSU для 2KWAC).',
          'Перевірте `show environment fan` і `show stackwise-virtual link`, підтвердивши `9/9` справних вентиляторів `OK` та привʼязку лінків SVL до різних слотів лінійних карт.'
        ]
      }
    },
    {
      title: 'Architektura rdzenia Catalyst 9600 (C9606R): SUP-1 vs C9600X-SUP-2, karty liniowe, zasilanie i chłodzenie barometryczne',
      designBrief:
        'Projektuj wysokodostępne modułowe rdzenie kampusowe Catalyst C9606R, porównując `C9600-SUP-1` (UADP 3.0) z `C9600X-SUP-2` (Silicon One Q200), budżety magistrali na slot, zgodność kart `40YL4CD`, zasadę min. 3 PSU dla `110V` oraz barometryczne chłodzenie 9-wentylatorowe.',
      overview:
        'Catalyst 9600 (`C9606R`) to modułowa obudowa rdzenia kampusowego Cisco zastępująca starsze rdzenie Catalyst 4500/6500/6800 6-slotową pasywną magistralą tylną, gdzie cały krzem przekazywania znajduje się na modułach Supervisor w slotach 3 i 4, obsługując cztery zatoki kart liniowych w slotach 1, 2, 5 i 6. Przejście z `C9600-SUP-1` (`UADP 3.0`, `2.4 Tbps/slot`, `9.6 Tbps` systemowo) na `C9600X-SUP-2` (`Silicon One Q200`, `6.4 Tbps/slot`, `25.6 Tbps` systemowo) wielokrotnie zwiększa wydajność obudowy i odblokowuje karty 400G/200G/50G `C9600-LC-40YL4CD`. Równie krytyczne w inżynierii obiektowej są 4 zatoki PSU (`2kW`/`3kW`) wymagające 3 PSU przy zasilaniu `110V` zamiast 2 przy `220V`, oraz tylna taca `C9606-FAN` z 9 wentylatorami i czujnikiem barometrycznym dopasowującym krzywe chłodzenia do wysokości n.p.m.',
      keyConcepts: [
        {
          term: 'Fizyczna geometria 6 slotów C9606R (sloty 3–4 SUP, sloty 1–2 oraz 5–6 LC)',
          detail:
            'Obudowa `C9606R` posiada 6 poziomych slotów: sloty 3 i 4 są zarezerwowane wyłącznie dla pary kart Supervisor Active/Standby Hot (`SSO` / `NSF`), podczas gdy sloty 1, 2, 5 i 6 mieszczą pasywne miedziane lub optyczne karty liniowe (`LC`) zawierające jedynie układy PHY/gearbox — całe przekazywanie pakietów odbywa się na kartach Supervisor.'
        },
        {
          term: 'C9600-SUP-1 (`2.4T/slot`, `9.6T`) vs C9600X-SUP-2 (`6.4T/slot`, `25.6T`)',
          detail:
            '`C9600-SUP-1` (wiele układów `UADP 3.0`, 16 GB DRAM) dostarcza `2.4 Tbps` (`1.2 Tbps` full-duplex) na slot LC oraz `9.6 Tbps` pojemności systemu (`~4.8 Tbps` full-duplex). `C9600X-SUP-2` (`Silicon One Q200`, 32 GB DDR4, `8 GB` HBM) podnosi wynik do `6.4 Tbps` (`3.2 Tbps` full-duplex) na slot i `25.6 Tbps` systemowo (`12.8 Tbps` full-duplex).'
        },
        {
          term: 'Kompatybilność kart liniowych (`48YL`, `24C`, `40YL4CD`)',
          detail:
            '`C9600-LC-48YL` (48x 1/10/25G SFP28) oraz `C9600-LC-24C` (24x 40G / 12x 100G QSFP28) działają zarówno z `SUP-1`, jak i `SUP-2` (przy czym `SUP-2` podnosi gęstość i skalę 100G na `24C`). Natomiast karta `C9600-LC-40YL4CD` (40x 10/25/50G SFP56 + 2x 40/100/200G QSFP56 + 2x 40/100/200/400G QSFP-DD) bezwzględnie wymaga `C9600X-SUP-2`.'
        },
        {
          term: '4 zatoki PSU i obowiązkowa zasada 3 PSU przy `110V`',
          detail:
            '`C9606R` obsługuje do 4 wymiennych na gorąco zasilaczy (`C9600-PWR-2KWAC` lub `C9600-PWR-3KWAC`, oraz `2KWDC`). Przy `110V` AC każdy PSU traci około połowy mocy (np. `2KWAC` dostarcza zaledwie `1050W`), wymagając **minimum 3 zasilaczy** do bezpiecznego zasilania obciążonej obudowy (`N+1` lub bufor bezpieczeństwa) wobec 2 PSU przy `220V` — a mieszanie zasilań `110V` i `220V` w jednej obudowie jest zabronione.'
        },
        {
          term: 'Taca 9 wentylatorów barometrycznych C9606-FAN i obieg przód-tył',
          detail:
            'W przeciwieństwie do bocznego obiegu C9400, `C9606R` używa chłodzenia przód-tył jak w centrach danych, napędzanego przez pojedynczą wymienną na gorąco tacę `C9606-FAN` z 9 niezależnie zarządzanymi wentylatorami oraz wbudowanym **czujnikiem ciśnienia barometrycznego**, który dynamicznie koryguje krzywe obrotów pod kątem wysokości i gęstości powietrza.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed uruchomieniem rdzenia `C9606R` lub migracją z `SUP-1` na `C9600X-SUP-2` zapewnij obwody PDU `220V` (lub zamontuj min. 3 PSU w przypadku `110V`), prześwit szafy dla zimnego/gorącego korytarza przód-tył (z uwzględnieniem głębokości kabli optyki `40YL4CD` QSFP-DD) oraz upewnij się, że oba moduły `SUP` są identyczne, ponieważ `SUP-1` i `SUP-2` nie mogą współistnieć w jednej obudowie.',
        'Ograniczenia platformy: `C9600-LC-40YL4CD` NIE uruchomi się pod kontrolą `C9600-SUP-1`; `C9606R` obsługuje tylko 2 karty Supervisor (brak sprzętowego stosowania między obudowami — łącz dwie obudowy `C9606R` poprzez **StackWise Virtual** na łączach 100G/400G z Fast Hello + ePAgP DAD); nigdy nie mieszaj obwodów `110V` i `220V` ani `2KWAC`/`3KWAC` bez przeliczenia obniżonej mocy redundantnej.',
        'Ostrzeżenie o ryzyku operacyjnym: praca obciążonego `C9606R` (`SUP-2` + 4x karty liniowe + optyka `400G`) na zaledwie 2 PSU podpiętych do gniazd `110V` oznacza zero redundancji zasilania i ryzyko natychmiastowego wyłączenia obudowy przy usterce jednego PSU lub obniżeniu mocy termicznej. Ponadto wymiana tacy `C9606-FAN` musi zakończyć się sprawnie (zwykle poniżej 90 sekund zgodnie z dokumentacją instalacyjną), aby nie wyzwolić termicznego wyłączenia kart Supervisor.',
        'Deterministyczny rollback: migrując rdzeń SVL z `C9600-SUP-1` do `C9600X-SUP-2`, przeprowadzaj migrację obudowa po obudowie za trasowanymi łączami L3 zamiast mieszać `SUP-1` i `SUP-2` po łączach SVL. Zachowaj zdjęte moduły `SUP-1`, pliki konfiguracji na flash oraz mapy portów kart liniowych w gotowości do czasu pomyślnego zaliczenia testów `show redundancy`, `show power` i przełączenia `SVL`.'
      ],
      cliTitles: [
        'Konfiguracja Dual-SUP SSO, rdzenia 400G SVL i redundancji zasilania na Catalyst 9606R',
        'Audyt kart Supervisor, kart liniowych, napięcia PSU i barometrycznych wentylatorów Catalyst 9606R'
      ],
      expected:
        'Simulated evidence: `show module` potwierdza parę `C9600X-SUP-2` w slotach 3–4 obsługującą karty `40YL4CD`, `24C` i `48YL` w slotach 1, 2 i 5; `show redundancy states` potwierdza `Active` / `Standby Hot`; `show environment fan` potwierdza `9/9` wentylatorów `OK` w `C9606-FAN` z aktywną kalibracją barometryczną.',
      comparisonTable: {
        title: 'Macierz architektury Supervisor i kart liniowych Catalyst 9600',
        headers: ['Komponent / metryka', 'C9600-SUP-1', 'C9600X-SUP-2'],
        rows: [
          ['Krzem przekazywania', 'Wiele układów `UADP 3.0`', '`Silicon One Q200` (7nm P4 + `8 GB` HBM)'],
          ['Przepustowość na slot / system', '`2.4 Tbps`/slot (`9.6 Tbps` systemowo)', '`6.4 Tbps`/slot (`25.6 Tbps` systemowo)'],
          ['CPU / RAM płaszczyzny sterowania', '2.0 GHz 8-rdzeniowy / 16 GB DRAM', '2.7 GHz 8-rdzeniowy / 32 GB DDR4'],
          ['Skala MAC / tras IPv4', 'Do ~82K MAC / ~256K–416K FIB', 'Do `256K` MAC / `2M` tras IPv4'],
          ['Zgodne karty liniowe', '`C9600-LC-48YL`, `C9600-LC-24C`', '`48YL`, `24C` ORAZ `C9600-LC-40YL4CD` (400G)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Nowo zainstalowana karta `C9600-LC-40YL4CD` w slocie 1 pozostaje w stanie `PwrdDn` lub `Incompatible` w istniejącym rdzeniu `C9606R`',
          causes: [
            'Obudowa nadal działa na modułach `C9600-SUP-1`, którym brakuje linii SerDes oraz wsparcia Silicon One Q200 wymaganego przez `C9600-LC-40YL4CD`.',
            'Lub budżet zasilania obudowy (`110V` na wejściu przy zaledwie 2 PSU) nie ma wystarczającej rezerwy mocy do uruchomienia gęstej karty 400G.'
          ],
          resolution: [
            'Sprawdź `show module` oraz `show power`, aby zweryfikować generację Supervisor i dostępny budżet PSU.',
            'Zaktualizuj oba moduły Supervisor (sloty 3 i 4) do `C9600X-SUP-2` na wspieranym IOS-XE 17.x i zapewnij zasilanie `220V` lub >= 3 PSU przy zasilaniu `110V`.'
          ]
        },
        {
          symptom:
            'C9606R loguje `%PLATFORM_ENV-3-PSU_INSUFFICIENT` i odmawia włączenia karty liniowej w slocie 5 tuż po złożeniu szafy laboratoryjnej na gniazdach `110V`',
          causes: [
            'Zainstalowano tylko dwa zasilacze `C9600-PWR-2KWAC` na wejściu `110V` AC, co obniżyło moc każdego PSU z `2000W` do `1050W` — pozostawiając niewystarczającą moc w trybie `N+1` dla wielokartowej obudowy.'
          ],
          resolution: [
            'Zamontuj 3. (a najlepiej 4. dla `N+N`) zasilacz przy zasilaniu `110V` AC lub przepnij listwy PDU w szafie na obwody `200–240V`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdzie fizycznie odbywa się przeszukiwanie tablic i buforowanie pakietów wewnątrz obudowy Catalyst C9606R, gdy pakiet wchodzi do slotu 1 i wychodzi slotem 5?',
          a: 'Wszystkie karty liniowe `C9600-LC-*` są pasywnymi kartami PHY/gearbox bez lokalnych układów przełączających ASIC; ramki przychodzące na slot 1 przechodzą pasywną magistralą prosto do aktywnego modułu Supervisor w slocie 3 lub 4 (`UADP 3.0` w `SUP-1` lub `Silicon One Q200` w `SUP-2`), przechodzą lookup/buforowanie na Supervisorze i wracają magistralą do slotu 5.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Catalyst C9606R wymaga minimum trzech zasilaczy na obwodach `110V`, podczas gdy na `220V` wystarczą dwa, i czemu mieszanie `110V` z `220V` jest zabronione?',
          a: 'Każdy zasilacz AC traci mniej więcej połowę mocy znamionowej na `110V` względem `220V` (np. `C9600-PWR-2KWAC` spada z `2000W` do `1050W`), dlatego obsadzony C9606R potrzebuje co najmniej 3 PSU na `110V`, aby pokryć obciążenie i redundancję. Cisco surowo zabrania mieszania wejść `110V` i `220V` w 4 zatokach z uwagi na asymetryczny podział obciążenia i ryzyko spadków napięcia.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego czujnik barometryczny tacy `C9606-FAN` ma istotne znaczenie operacyjne we wdrożeniach korporacyjnych na różnych wysokościach n.p.m.?',
          a: 'Na poziomie morza gęstsze powietrze odbiera ciepło sprawniej niż rozrzedzone powietrze na dużych wysokościach (np. powyżej 2000 m). Zintegrowany czujnik ciśnienia barometrycznego pozwala `C9606R` utrzymywać niższe, cichsze i oszczędniejsze obroty na nizinach, automatycznie zwiększając RPM dla ochrony `C9600X-SUP-2` i optyki `400G` w lokalizacjach wysokogórskich.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób architekt powinien zaktualizować redundantną parę SVL rdzeni `C9606R` z `C9600-SUP-1` do `C9600X-SUP-2`, nie mieszając niezgodnych kart Supervisor?',
          a: 'Ponieważ `SUP-1` i `SUP-2` nie mogą ani współistnieć w jednej obudowie, ani tworzyć mieszanej pary StackWise Virtual, architekt zdejmuje ruch na Obudowę A przez metryki L3 IGP/BGP, modernizuje Obudowę B offline do pary `C9600X-SUP-2`, uruchamia Obudowę B jako niezależny rdzeń trasowany, powtarza proces na Obudowie A i na końcu zestawia SVL między identycznymi obudowami `SUP-2`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modelowanie wydajności slotów C9606R, budżetów mocy 110V vs 220V i gotowości SUP-2',
        objectives: [
          'Zweryfikować przydział slotów C9606R, zgodność kart liniowych/SUP oraz marginesy mocy `N+N` vs `N+1`.',
          'Potwierdzić stan wentylatorów barometrycznych oraz rozłożenie łączy SVL między różnymi slotami.'
        ],
        steps: [
          'Przeanalizuj `show module` na C9606R, sprawdzając, czy sloty 3–4 zawierają identyczne moduły `C9600X-SUP-2`, a sloty 1–2/5–6 obsługiwane karty liniowe.',
          'Wykonaj `show power` i oblicz dostępną moc zarówno przy `220V` (2+2 PSU), jak i przy symulowanym spadku `110V` (`1050W`/PSU dla 2KWAC).',
          'Sprawdź `show environment fan` i `show stackwise-virtual link`, potwierdzając `9/9` sprawnych wentylatorów `OK` oraz przypięcie łączy SVL do odrębnych slotów kart liniowych.'
        ]
      }
    }
  );

  // =========================================================================
  // SUBCATEGORY 2: ASIC PIPELINES, TCAM, BUFFERS, COPP & HARDWARE ISOLATION
  // =========================================================================

  // -------------------------------------------------------------------------
  // 6. c9k-fwd-uadp-q200-pipeline
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-fwd-uadp-q200-pipeline',
    {
      title: 'Конвеєр пересилання Catalyst UADP 2.0/3.0 проти Silicon One Q200, стекові кільця (SIF) і діагностика FED',
      designBrief:
        'Відстежуйте проходження пакетів кремнієм крізь вхідні/вихідні зрізи UADP 2.0/3.0 Doppler, переходи кільця Stack Interface (SIF), етапи store-and-forward проти cut-through і вбудовані конвеєри HBM Silicon One Q200 за допомогою команд `show platform software fed`.',
      overview:
        'Розуміння того, чому два порти на одному комутаторі поводяться по-різному — або чому стек насичує своє кільце навіть при завантаженні аплінків на 30% — вимагає простежити шлях пакета всередині кремнію. Комутатори Catalyst 9200/9300/9400/9500 на базі UADP (Doppler) поділяють пересилання на вхідні та вихідні зрізи ASIC, зʼєднані високошвидкісними кільцями SerDes Stack Interface (`SIF`), де Forwarding Engine Driver (`FED`) програмує апаратні таблиці від площини керування IOS-XE. Натомість `Silicon One Q200` (`C9500X`/`C9600X`) обʼєднує вхід і вихід в єдиний P4-програмований конвеєр із вбудованою буферизацією `HBM`.',
      keyConcepts: [
        {
          term: 'Вхідні/вихідні зрізи конвеєра UADP (Doppler)',
          detail:
            'Усередині ASIC UADP 2.0/3.0 кадри надходять на Ingress MAC/PHY, проходять Parser/Lookup (L2 MAC, VXLAN/SGT, L3 LPM/FIB, Ingress Security ACL, класифікацію QoS), отримують внутрішній `forwarding descriptor` (`DI` / destination index), проходять крізь спільний буфер пакетів/рушій реплікації та виходять через етап Egress Rewrite/Scheduler.'
        },
        {
          term: 'Локальна комутація в ASIC проти проходження кільця Stack Interface (`SIF`)',
          detail:
            'Коли вхідний і вихідний порти належать одному ASIC UADP (наприклад, локальний комутатор `C9300` або одне ядро `C9500`), пакети пересилаються локально із субмікросекундною затримкою. Перехід від Switch 1 до Switch 3 у стеку — або між двома ASIC на `C9500-32C` — серіалізує дескриптор через стекове кільце `SIF` (`StackWise-480`/`1T`), споживаючи смугу кільця та додаючи проходження хопа.'
        },
        {
          term: 'Семантика комутації Store-and-Forward проти Cut-Through',
          detail:
            'Комутатори Catalyst 9000 UADP працюють принципово в режимі **store-and-forward** на межі буфера пакетів (перевіряючи FCS/CRC до планування виходу й коректно обслуговуючи переходи швидкостей `100G -> 10G -> 1G`), гарантуючи, що пошкоджені кадри ніколи не поширюються далі мережею — на відміну від низькозатримкових режимів cut-through на Nexus, які можуть пропускати неповні кадри runt/CRC.'
        },
        {
          term: 'Внутрішній буфер UADP проти уніфікованого конвеєра HBM Silicon One Q200',
          detail:
            'UADP 2.0 (`16–32 MB` залежно від моделі) та UADP 3.0 (`36 MB`) буферизують у вбудованій SRAM. `Silicon One Q200` поєднує швидкий рівень SRAM (`SMS`) на `80 MB` для неперевантажених потоків із **8 GB вбудованого HBM** переповнення, яким керує P4-програмований парсер/депарсер — забезпечуючи одночасно швидке пересилання та поглинання багато-мілісекундних сплесків.'
        },
        {
          term: 'Синхронізація площина керування IOS-XE -> `FED` -> апаратура ASIC',
          detail:
            '`IOSd` володіє протоколами маршрутизації/STP, `FMAN-RP`/`FMAN-FP` розповсюджують обʼєкти пересилання (`AOM` / Forwarding Object Manager), а `FED` (`fed_main_event`) програмує точні двійкові таблиці в кожен ASIC UADP/Q200. Перевірка `show platform software fed switch active ...` доводить, чи стан програмного забезпечення IOS-XE справді потрапив у кремній.'
        }
      ],
      architectureDetails: [
        'Передумови: перш ніж діагностувати підозрювані збої пересилання в кремнії, перевірте здоровʼя кільця стеку/SVL (`show switch stack-ports summary` / `show stackwise-virtual link`), звірте привʼязку портів до ASIC (`show platform software fed switch active ifm mappings`) та переконайтеся в паритеті режиму `Install` IOS-XE між учасниками.',
        'Обмеження платформи: багаточипові платформи (`C9500-32C` 2x UADP 3.0, багатоблочні стеки `C9300` або пари `SVL`) підтримують окремі буфери та окрему апаратну статистику на кожен ASIC; індекси інтерфейсів `FED` (`IIF_ID` / `DI`) є локальними ідентифікаторами комутатора, а не іменами інтерфейсів для людини; переходи кільцем `SIF` можуть скидати реплікацію multicast/broadcast швидше за unicast у разі деградації стекових кабелів.',
        'Попередження про операційний ризик: запуск трасування `debug platform` без фільтрів `active` або залишені цикли `packet-capture` під навантаженням 100 Gbps здатні вичерпати ресурси CPU процесу `FED` і загальмувати програмування нових записів ARP/маршрутів. Завжди спочатку перевіряйте лічильники стану `show platform software fed` у режимі лише для читання перед увімкненням будь-якого захоплення FED.',
        'Детермінований відкат: перед тестуванням локальної привʼязки `port-channel` до ASIC чи змін локального пересилання `stack-mac` / `svl` зніміть знімки `show platform software fed switch active ifm mappings` та `show etherchannel load-balance`; поверніть будь-яке перебалансування port-channel або stack-port у зворотному порядку й підтвердьте відсутність завислих обʼєктів AOM у `FED`.'
      ],
      cliTitles: [
        'Трасування інтерфейсів, привʼязки ядер ASIC та дескрипторів L2/L3 через FED',
        'Змодельований вивід FED: привʼязка інтерфейсу до ASIC та перевірка програмування FIB'
      ],
      expected:
        'Simulated evidence: `show platform software fed switch active ifm mappings` чітко зіставляє `TwentyFiveGigE1/0/1` з `Asic 0 Core 0`, а `TwentyFiveGigE1/0/25` з `Asic 0 Core 1`, тоді як `show platform software fed switch active aom summary` звітує `Pending Download: 0` та `Failed Download: 0` — доводячи відсутність затримок програмування між RIB і ASIC.',
      comparisonTable: {
        title: 'Порівняння конвеєрів пересилання в кремнії Catalyst 9000',
        headers: ['Етап конвеєра', 'UADP 2.0 / 2.0 Mini (`C9200`/`C9300`)', 'UADP 3.0 (`C9500`/`C9600 SUP-1`)', 'Silicon One Q200 (`C9500X`/`C9600X`)'],
        rows: [
          ['Пошук і парсер', 'Програмований мікрорушій (фіксовані зрізи Doppler)', 'Двоядерний 16-нм програмований конвеєр', 'Єдиний P4-програмований парсер/депарсер'],
          ['Шлях між портами / шасі', 'Кільце стеку `SIF` між учасниками', 'Двоядерний внутрішній / міжчиповий `SIF`', 'Єдиний кристал `12.8T` (`C9500X`) / SerDes `400G`'],
          ['Рівень пакетного буфера', 'Вбудована SRAM (`~16–32 MB`)', '`36 MB` уніфікований спільний буфер/ASIC', '`80 MB` швидкий рівень SMS + `8 GB` HBM у чипі'],
          ['Перевірка помилок пересилання', 'Store-and-forward (скидає битий FCS на вході)', 'Store-and-forward (скидає битий FCS на вході)', 'Store-and-forward із глибоким буфером HBM'],
          ['Інтерфейс програмування FED', '`FED` -> Doppler SDK -> UADP', '`FED` -> UADP 3.0 SDK', '`FED` -> Silicon One SDK (єдиний CLI IOS-XE)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Реплікація схід-захід між серверами на Switch 1 і Switch 4 у 4-комутаторному стеку `C9300` зазнає мікровтрат, хоча кожен фізичний аплінк і порт доступу завантажений менше ніж на `35%`',
          causes: [
            'Інтенсивні внутрішньостекові потоки проходять спільною шиною стекового кільця `SIF` (`StackWise-480`), або один стековий кабель перейшов у напівкільце (`StackPort` `Down`) — удвічі зменшивши смугу стеку до `240 Gbps`.'
          ],
          resolution: [
            'Виконайте `show switch stack-ports summary` і `show platform hardware fed switch active fwd-asic counters`, щоб перевірити двонапрямний стан кільця та скиди на SIF.',
            'Замініть пошкоджений стековий кабель і розміщуйте навантажені вузли схід-захід на одному комутаторі/ASIC або використовуйте привʼязку MEC LACP.'
          ]
        },
        {
          symptom:
            'Щойно доданий статичний маршрут або префікс BGP відображається в `show ip route` та `show ip cef`, але транзитні пакети й далі потрапляють на старий next-hop або відкидаються в апаратурі',
          causes: [
            'Компонент `AOM` (Forwarding Object Manager) усередині `FED` зазнав затримки або збою завантаження обʼєкта в апаратуру (`Failed Download > 0`) через вичерпання TCAM/FIB чи завислу залежність суміжності.'
          ],
          resolution: [
            'Перегляньте `show platform software fed switch active aom summary` та `show platform software fed switch active ip route <prefix> detail`, щоб перевірити, чи `FED` справді запрограмував апаратний індекс `DI`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому буферизація store-and-forward у Catalyst 9000 UADP та Silicon One Q200 запобігає забрудненню сусідніх комутаторів пошкодженими кадрами Ethernet порівняно з cut-through?',
          a: 'Режим store-and-forward буферизує весь кадр перед плануванням відправки, перевіряючи 32-бітну контрольну суму Ethernet FCS/CRC на вході та миттєво відкидаючи биті кадри — тоді як комутатори cut-through починають передачу заголовка кадру ще до перевірки кінцевого FCS, пропускаючи огризки runt і пошкоджені кадри з брудного волокна далі по кампусу й провокуючи хибні лічильники CRC нижче за течією.',
          difficulty: 'Principal'
        },
        {
          q: 'Як довести через CLI IOS-XE, чи два порти (`Te1/0/1` і `Te1/0/25`) належать одному ядру ASIC UADP, чи потребують переходу між ядрами / через SIF?',
          a: 'Виконайте `show platform software fed switch active ifm mappings` і порівняйте стовпці `Asic` і `Core` для обох інтерфейсів. Однакові номери `Asic` і `Core` підтверджують локальну комутацію в межах одного ядра, а різні ID `Asic` (наприклад, на `C9500-32C` або між учасниками стеку `C9300`) вказують на міжчиповий перехід або кільце стеку `SIF`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Silicon One Q200 поєднує `80 MB` SRAM (`SMS`) і `8 GB` вбудованого `HBM`, замість того щоб тримати кожен пакет виключно в `8 GB` HBM?',
          a: 'Вбудована SRAM (`SMS`) дає однотактову наднизькозатримкову буферизацію для неперевантаженого лінійного трафіку, тоді як `HBM` забезпечує колосальну пропускну здатність і глибокі черги в гігабайти щоразу, коли звуження швидкостей (`400G -> 25G`) або синхронні сплески переповнюють швидкий рівень SRAM — зберігаючи низьку затримку в нормі й усуваючи втрати хвостів під час піків.',
          difficulty: 'Principal'
        },
        {
          q: 'Про що миттєво свідчить поява `Pending Download > 0` або `Failed Download > 0` у виводі `show platform software fed switch active aom summary` для Principal-інженера?',
          a: 'Це доводить розсинхронізацію між площиною керування та площиною даних усередині `FED`: ПЗ IOS-XE (`IOSd`/`FMAN`) створило або оновило обʼєкт пересилання (маршрут, суміжність, ACL або тунель), але `FED` не зміг записати його в кремній ASIC — отже, `show ip route` вводитиме в оману щодо реальної поведінки ASIC, доки не буде усунено брак ресурсів або завислий обʼєкт.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення фізичних портів із ядрами ASIC та аудит синхронізації FED AOM',
        objectives: [
          'Співвіднести фронтальні інтерфейси зі значеннями `Asic`/`Core`/`IIF_ID` через таблиці FED IFM mappings.',
          'Підтвердити нульову чергу очікування апаратного програмування `AOM` для записів L2 MAC і L3 FIB.'
        ],
        steps: [
          'Виконайте `show platform software fed switch active ifm mappings` і згрупуйте порти за індексами `Asic` та `Core`.',
          'Перевірте дескриптори пересилання L2/L3 командами `show platform software fed switch active matm macTable` та `show platform software fed switch active ip route <subnet> detail`.',
          'Переконайтеся, що `show platform software fed switch active aom summary` показує `0` очікуваних і `0` збійних апаратних обʼєктів.'
        ]
      }
    },
    {
      title: 'Potok przekazywania Catalyst UADP 2.0/3.0 vs Silicon One Q200, pierścienie stosu (SIF) i diagnostyka FED',
      designBrief:
        'Śledź drogę pakietu w układach krzemowych przez segmenty wejściowe/wyjściowe UADP 2.0/3.0 Doppler, przeskoki pierścienia Stack Interface (SIF), tryb store-and-forward vs cut-through oraz potok HBM w Silicon One Q200 poleceniami `show platform software fed`.',
      overview:
        'Zrozumienie, dlaczego dwa porty na tym samym przełączniku zachowują się inaczej — lub czemu stos nasyca swój pierścień mimo 30% obciążenia uplinków — wymaga prześledzenia pakietu wewnątrz krzemu. Przełączniki Catalyst 9200/9300/9400/9500 oparte na układach UADP (Doppler) dzielą przekazywanie na segmenty wejściowe i wyjściowe ASIC spięte szybkimi pierścieniami SerDes Stack Interface (`SIF`), gdzie sterownik Forwarding Engine Driver (`FED`) programuje tablice sprzętowe z płaszczyzny sterowania IOS-XE. Natomiast `Silicon One Q200` (`C9500X`/`C9600X`) scala wejście i wyjście w jednolity potok programowalny w P4, wsparty zintegrowanym buforowaniem `HBM`.',
      keyConcepts: [
        {
          term: 'Segmenty potoku wejściowego/wyjściowego UADP (Doppler)',
          detail:
            'Wewnątrz ASIC UADP 2.0/3.0 ramki trafiają do Ingress MAC/PHY, przechodzą przez Parser/Lookup (L2 MAC, VXLAN/SGT, L3 LPM/FIB, Ingress Security ACL, klasyfikację QoS), otrzymują wewnętrzny `forwarding descriptor` (`DI` / destination index), przechodzą przez współdzielony bufor pakietów/silnik replikacji i opuszczają układ przez etap Egress Rewrite/Scheduler.'
        },
        {
          term: 'Przełączanie lokalne w ASIC vs przejście pierścieniem Stack Interface (`SIF`)',
          detail:
            'Gdy port wejściowy i wyjściowy leżą na tym samym układzie UADP (np. lokalny przełącznik `C9300` lub pojedynczy rdzeń `C9500`), pakiety są przekazywane lokalnie z submikrosekundowym opóźnieniem. Przejście między Switch 1 a Switch 3 w stosie — lub między dwoma ASIC w `C9500-32C` — serializuje deskryptor przez pierścień stosu `SIF` (`StackWise-480`/`1T`), zużywając pasmo pierścienia i dodając przeskok.'
        },
        {
          term: 'Semantyka przełączania Store-and-Forward vs Cut-Through',
          detail:
            'Przełączniki Catalyst 9000 UADP działają zasadniczo w trybie **store-and-forward** na granicy bufora pakietów (walidując FCS/CRC przed harmonogramowaniem wyjścia i czysto obsługując zmiany prędkości `100G -> 10G -> 1G`), dzięki czemu uszkodzone ramki nigdy nie przenoszą się w głąb sieci — inaczej niż w niskoopóźnieniowych trybach cut-through Nexus mogących przepuszczać fragmenty runt/CRC.'
        },
        {
          term: 'Wewnętrzny bufor UADP vs zunifikowany potok HBM Silicon One Q200',
          detail:
            'UADP 2.0 (`16–32 MB` zależnie od wersji) i UADP 3.0 (`36 MB`) buforują we wbudowanej pamięci SRAM. `Silicon One Q200` łączy szybką warstwę SRAM (`SMS`) o pojemności `80 MB` dla nieprzeciążonych przepływów z **8 GB zintegrowanego HBM** na przepełnienia, zarządzanego przez programowalny w P4 parser/deparser — zapewniając jednocześnie szybkie przekazywanie i pochłanianie wielomilisekundowych pików.'
        },
        {
          term: 'Synchronizacja płaszczyzna sterowania IOS-XE -> `FED` -> sprzęt ASIC',
          detail:
            '`IOSd` obsługuje protokoły routingu/STP, `FMAN-RP`/`FMAN-FP` rozsyłają obiekty przekazywania (`AOM` / Forwarding Object Manager), a `FED` (`fed_main_event`) programuje dokładne tablice binarne w każdym układzie UADP/Q200. Polecenia `show platform software fed switch active ...` dowodzą, czy stan z IOS-XE faktycznie trafił do krzemu.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed diagnozowaniem podejrzewanych błędów przekazywania w krzemie potwierdź stan pierścienia stosu/SVL (`show switch stack-ports summary` / `show stackwise-virtual link`), sprawdź mapowanie portów na ASIC (`show platform software fed switch active ifm mappings`) oraz spójność trybu `Install` IOS-XE na wszystkich członkach.',
        'Ograniczenia platformy: platformy wieloukładowe (`C9500-32C` 2x UADP 3.0, wieloelementowe stosy `C9300` lub pary `SVL`) utrzymują oddzielne bufory i liczniki sprzętowe per ASIC; indeksy interfejsów `FED` (`IIF_ID` / `DI`) są identyfikatorami lokalnymi przełącznika zamiast nazw ludzkich; przeskoki pierścienia `SIF` mogą zrzucać replikację multicast/broadcast szybciej niż unicast przy degradacji kabli stosu.',
        'Ostrzeżenie o ryzyku operacyjnym: uruchamianie śledzenia `debug platform` bez filtrów `active` albo pozostawienie pętli `packet-capture` pod obciążeniem 100 Gbps może wysycić CPU procesu `FED` i zablokować programowanie nowych wpisów ARP/tras. Zawsze najpierw sprawdzaj liczniki stanu `show platform software fed` w trybie tylko do odczytu przed włączeniem jakiegokolwiek przechwytywania FED.',
        'Deterministyczny rollback: testując przypięcie `port-channel` lokalnie do ASIC albo zmiany lokalnego przekazywania `stack-mac` / `svl`, wykonaj wcześniej zrzut `show platform software fed switch active ifm mappings` i `show etherchannel load-balance`; wycofaj rebalansowanie port-channel lub stack-port w odwrotnej kolejności i potwierdź brak oczekujących obiektów AOM w `FED`.'
      ],
      cliTitles: [
        'Śledzenie interfejsów, mapowania rdzeni ASIC i deskryptorów L2/L3 przez FED',
        'Symulowany wynik FED: mapowanie interfejsu na ASIC i weryfikacja programowania FIB'
      ],
      expected:
        'Simulated evidence: `show platform software fed switch active ifm mappings` precyzyjnie przypisuje `TwentyFiveGigE1/0/1` do `Asic 0 Core 0` i `TwentyFiveGigE1/0/25` do `Asic 0 Core 1`, podczas gdy `show platform software fed switch active aom summary` raportuje `Pending Download: 0` oraz `Failed Download: 0` — dowodząc braku zatorów programowania z RIB do ASIC.',
      comparisonTable: {
        title: 'Porównanie krzemowych potoków przekazywania w Catalyst 9000',
        headers: ['Etap potoku', 'UADP 2.0 / 2.0 Mini (`C9200`/`C9300`)', 'UADP 3.0 (`C9500`/`C9600 SUP-1`)', 'Silicon One Q200 (`C9500X`/`C9600X`)'],
        rows: [
          ['Lookup i parser', 'Programowalny mikrosilnik (stałe segmenty Doppler)', 'Dwurdzeniowy programowalny potok 16nm', 'Zunifikowany parser/deparser programowalny w P4'],
          ['Ścieżka między portami / obudowami', 'Pierścień stosu `SIF` między członkami', 'Wewnętrzny dwurdzeniowy / wielo-ASIC `SIF`', 'Pojedyncza matryca `12.8T` (`C9500X`) / SerDes `400G`'],
          ['Warstwa bufora pakietów', 'Wewnętrzna SRAM (`~16–32 MB`)', '`36 MB` zunifikowany bufor współdzielony/ASIC', '`80 MB` szybki poziom SMS + `8 GB` HBM w układzie'],
          ['Kontrola błędów przekazywania', 'Store-and-forward (odrzuca zły FCS na wejściu)', 'Store-and-forward (odrzuca zły FCS na wejściu)', 'Store-and-forward z głębokim pochłanianiem HBM'],
          ['Interfejs programowania FED', '`FED` -> Doppler SDK -> UADP', '`FED` -> UADP 3.0 SDK', '`FED` -> Silicon One SDK (jednolite CLI IOS-XE)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Replikacja wschód-zachód między serwerami na Switch 1 i Switch 4 w 4-elementowym stosie `C9300` doznaje mikrostrat, mimo że każdy fizyczny uplink i port dostępowy wskazuje `< 35%` obciążenia',
          causes: [
            'Ciężkie przepływy wewnątrz stosu wypychają ruch przez współdzieloną magistralę pierścienia `SIF` (`StackWise-480`) lub jeden kabel stosu spadł do trybu pół-pierścienia (`StackPort` `Down`) — redukując pasmo stosu o połowę do `240 Gbps`.'
          ],
          resolution: [
            'Uruchom `show switch stack-ports summary` oraz `show platform hardware fed switch active fwd-asic counters`, aby sprawdzić stan dwukierunkowy pierścienia i odrzucenia na SIF.',
            'Wymień zdegradowane okablowanie stosu i kolokuj obciążonych partnerów wschód-zachód na tym samym przełączniku/ASIC lub zastosuj przypięcie MEC LACP.'
          ]
        },
        {
          symptom:
            'Nowo dodana trasa statyczna lub prefiks BGP widnieje w `show ip route` oraz `show ip cef`, jednak ruch tranzytowy nadal trafia w stary next-hop lub ginie w sprzęcie',
          causes: [
            'Moduł `AOM` (Forwarding Object Manager) wewnątrz `FED` napotkał oczekujące lub nieudane pobranie obiektu do sprzętu (`Failed Download > 0`) przez wyczerpanie TCAM/FIB lub zablokowaną zależność sąsiedztwa.'
          ],
          resolution: [
            'Zbadaj `show platform software fed switch active aom summary` oraz `show platform software fed switch active ip route <prefix> detail`, aby potwierdzić, czy `FED` faktycznie zaprogramował sprzętowy indeks `DI`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego buforowanie store-and-forward w Catalyst 9000 UADP i Silicon One Q200 zapobiega zaśmiecaniu kolejnych przełączników uszkodzonymi ramkami Ethernet względem trybu cut-through?',
          a: 'Store-and-forward buforuje całą ramkę przed wysłaniem na wyjście, weryfikując 32-bitowy FCS/CRC na wejściu i natychmiast odrzucając błędne ramki — podczas gdy przełączniki cut-through zaczynają transmisję nagłówka przed sprawdzeniem końcowego FCS, przepuszczając ramki runt i uszkodzone pakiety z brudnego światłowodu w głąb kampusu oraz wywołując mylące błędy CRC dalej w sieci.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak udowodnić z poziomu CLI IOS-XE, czy dwa porty (`Te1/0/1` i `Te1/0/25`) dzielą dokładnie ten sam rdzeń ASIC UADP, czy wymagają przejścia między rdzeniami / przez SIF?',
          a: 'Wykonaj `show platform software fed switch active ifm mappings` i porównaj kolumny `Asic` oraz `Core` dla obu interfejsów. Identyczne numery `Asic` i `Core` potwierdzają lokalne przełączanie w jednym rdzeniu, natomiast różne identyfikatory `Asic` (np. w `C9500-32C` lub między jednostkami stosu `C9300`) ujawniają przejście między układami lub pierścieniem stosu `SIF`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Silicon One Q200 posiada zarówno `80 MB` SRAM (`SMS`), jak i `8 GB` zintegrowanego `HBM`, zamiast opierać każdy pakiet wyłącznie na `8 GB` HBM?',
          a: 'Wbudowana pamięć SRAM (`SMS`) oferuje jednocyklowe, ultraniskoopóźnieniowe buforowanie dla nieprzeciążonego ruchu z prędkością łącza, natomiast `HBM` zapewnia ogromną przepustowość i wielogigabajtowe kolejki zawsze wtedy, gdy redukcja prędkości (`400G -> 25G`) lub zsynchronizowane piki przepełniają szybką warstwę SRAM — zachowując niskie opóźnienia w stanie ustalonym i eliminując zrzuty podczas pików.',
          difficulty: 'Principal'
        },
        {
          q: 'Co natychmiast mówi głównemu inżynierowi wynik `Pending Download > 0` lub `Failed Download > 0` w poleceniu `show platform software fed switch active aom summary`?',
          a: 'Dowodzi to rozsynchronizowania płaszczyzny sterowania z płaszczyzną danych wewnątrz `FED`: oprogramowanie IOS-XE (`IOSd`/`FMAN`) utworzyło lub zmieniło obiekt przekazywania (trasę, sąsiedztwo, ACL lub tunel), lecz `FED` nie zdołał zapisać go w krzemie ASIC — co oznacza, że `show ip route` mija się z rzeczywistym przekazywaniem w sprzęcie aż do usunięcia zatoru zasobów lub zablokowanego obiektu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie portów fizycznych do rdzeni ASIC i audyt synchronizacji FED AOM',
        objectives: [
          'Powiązać przednie interfejsy z wartościami `Asic`/`Core`/`IIF_ID` przy użyciu mapowań FED IFM.',
          'Zweryfikować zerową kolejkę zaległych pobrań `AOM` dla wpisów L2 MAC oraz L3 FIB.'
        ],
        steps: [
          'Uruchom `show platform software fed switch active ifm mappings` i pogrupuj porty według indeksów `Asic` oraz `Core`.',
          'Sprawdź deskryptory przekazywania L2/L3 poleceniami `show platform software fed switch active matm macTable` i `show platform software fed switch active ip route <subnet> detail`.',
          'Potwierdź, że `show platform software fed switch active aom summary` wykazuje `0` obiektów oczekujących i `0` nieudanych w sprzęcie.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. c9k-fwd-cam-tcam-sdm
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-fwd-cam-tcam-sdm',
    {
      title: 'Колізії хешування CAM, стиснення масок TCAM, суміжності CEF і розрахунок шаблонів SDM',
      designBrief:
        'Запобігайте вичерпанню апаратних таблиць на платформах Catalyst 9000, діагностуючи колізії хеш-бакетів CAM, розширення масок Security/QoS TCAM (вибух `ACE`), типи суміжностей CEF і межі обовʼязкового перезавантаження `sdm prefer`.',
      overview:
        'Апаратні таблиці пересилання рідко відмовляють плавно при лінійному заповненні на 100%: хеш-таблиці точного збігу CAM/EM можуть відхиляти нові MAC або маршрути хостів уже близько 70% зайнятості через колізії хеш-бакетів, тоді як Security ACL із діапазонами портів TCP/UDP (`gt`, `lt`, `range`) або великими перехресними добутками `object-group` здатні непомітно роздути 50 рядків CLI у 5 000 записів Security TCAM. Володіння командою `show platform hardware fed switch active fwd-asic resource tcam utilization`, стисненням префіксів LPM, спеціальними суміжностями CEF (`glean`/`drop`/`receive`/`punt`) і плануванням шаблонів `sdm prefer` рятує від катастрофічного переходу на програмне пересилання.',
      keyConcepts: [
        {
          term: 'Таблиці точного збігу CAM / хеш-колізії проти масок із джокерами TCAM',
          detail:
            'UADP використовує багатоканальні асоціативні хеш-таблиці (`CAM` / `EM`) для точних MAC та `/32` маршрутів хостів. Навіть коли загальне заповнення таблиці показує 65%, кілька адрес, що хешуються в один обмежений бакет (`hash collision`), переповнюють цей бакет і спричиняють невивчений флудинг MAC або punt на CPU — тоді як `TCAM` детерміновано зіставляє трійкові маски `0/1/X` за один такт.'
        },
        {
          term: 'Стиснення префіксів LPM проти розростання Security TCAM для ACL/QoS',
          detail:
            'Маршрути IPv4/IPv6 розміщуються в алгоритмічній памʼяті Longest Prefix Match (`LPM`), заощаджуючи дорогий Security TCAM під Security ACL, QoS MQC, PBR і NetFlow. Проте розгорнуті ACL (поєднання `object-group` джерела x призначення x `range 1024-65535`) експоненційно множать `L4Ops` і рядки TCAM, вичерпуючи Security ACL TCAM.'
        },
        {
          term: 'Спеціальні суміжності CEF (`Glean`, `Drop`, `Receive`, `Punt`)',
          detail:
            '`show ip cef` зіставляє префікси зі станами апаратної перезапису: `Valid` (встановлений L2 MAC rewrite), `Glean` (підключена підмережа без ARP — перший пакет іде на CPU для ARP), `Receive` (локальний IP SVI/Loopback — punt на CPU), `Drop`/`Discard` (`Null0` чи blackhole) і `Punt` (потребує обробки CPU, як-от IP options або непідтримуваний тунель).'
        },
        {
          term: 'Розподіл шаблонів `sdm prefer` та межа обовʼязкового перезавантаження',
          detail:
            '`sdm prefer` (`default`, `access`, `core`, `distribution`, `nat` або custom SDM на UADP 3.0) перерозподіляє банки апаратної памʼяті між MAC, маршрутами IPv4/IPv6 LPM, Security ACL TCAM, QoS TCAM і SGT. Оскільки нарізка памʼяті відбувається під час ініціалізації ASIC, зміна `sdm prefer` **суворо вимагає збереження конфігурації та перезавантаження** комутатора/стеку.'
        },
        {
          term: 'Штраф подвійної ширини TCAM для IPv6',
          detail:
            'Оскільки адреси IPv6 мають 128 біт (у 4 рази більше за 32-бітний IPv4), правила IPv6 ACL, QoS та префікси LPM зазвичай споживають **2x** апаратних слотів TCAM (`double-width entries`) порівняно з IPv4 на UADP 2.0/3.0 — удвічі скорочуючи ефективну ємність dual-stack Security ACL, якщо це не закладено в планування SDM.'
        }
      ],
      architectureDetails: [
        'Передумови: перед розгортанням великих ISE dACL, TrustSec SGACL, route-map PBR або dual-stack IPv6 ACL на Catalyst 9200/9300/9500 зніміть базові показники Security/QoS TCAM і EM/LPM (`show platform hardware fed switch active fwd-asic resource tcam utilization`) та переконайтеся в однакових шаблонах `sdm prefer` на кожному учаснику стеку чи SVL.',
        'Обмеження платформи: `C9200`/`C9200L` (UADP 2.0 Mini) мають значно менші пули TCAM/FIB (~1.5K–3K Security ACL, ~16K–32K MAC, ~11K–14K маршрутів залежно від PID/ліцензії), ніж `C9300` (~5K–18K ACL), `C9500` (~54K ACL, ~416K FIB) або `C9500X` Q200 (~2M маршрутів); зміна `sdm prefer` ніколи не набуває чинності наживо без повного `reload`; учасники стеку чи SVL відхиляються або некоректно програмуються, якщо завантажуються з різними шаблонами SDM.',
        'Попередження про операційний ризик: застосування неоптимізованого ACL з діапазонами портів `object-group` (`range` / `neq`) на `C9200`/`C9300` може миттєво переповнити Security ACL TCAM — змушуючи IOS-XE відхиляти ACL (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`), блокувати авторизації ISE dACL або скидати незіставлені потоки на CPU (`Sw-Forward`) із завантаженням CPU 99%.',
        'Детермінований відкат: зафіксуйте `show sdm prefer` та експортуйте наявні ACL до застосування нових політик. Якщо Security TCAM перевищує критичний поріг (`> 90%`) або зʼявляються помилки завантаження `FMFP`, негайно зніміть щойно застосований `ip access-group` / `service-policy` з інтерфейсу або поверніть `sdm prefer` до попереднього шаблону (`write memory` + заплановане перезавантаження).'
      ],
      cliTitles: [
        'Посилення шаблону SDM, проєктування TCAM-ощадних ACL і підготовка перезавантаження',
        'Аудит заповнення FED TCAM, використання LPM/EM і станів суміжностей CEF'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active fwd-asic resource tcam utilization` показує `Security ACL Ipv4 Ingress` на `35.9%` (`1840/5120`), `Security ACL Ipv6 Ingress` на `16.4%` (пул подвійної ширини), `LPM IPv4 Routes` на `19.6%` і `MAC Addresses (EM)` на `12.5%` — тоді як `show sdm prefer` підтверджує однаковий шаблон `distribution` на всіх учасниках.',
      comparisonTable: {
        title: 'Типи апаратних таблиць Catalyst 9000 та ознаки їх вичерпання',
        headers: ['Таблиця / ресурс', 'Тип пошуку', 'Основні споживачі', 'Симптом при вичерпанні / колізії'],
        rows: [
          ['Таблиця MAC (`CAM` / `EM`)', 'Точний двійковий хеш-збіг', 'L2 комутація (`VLAN + MAC`)', 'Невивчені MAC затоплюють VLAN як у концентраторі'],
          ['Таблиця LPM FIB', 'Алгоритмічний пошук найдовшого префікса', 'Unicast і multicast маршрути IPv4/IPv6', 'Помилки завантаження `%FMFP`; відсутні маршрути в HW'],
          ['Security ACL TCAM', 'Трійковий (`0/1/X`) паралельний пошук', 'PACL, RACL, VACL, ISE dACL, SGACL', 'Помилка запису ACL або punt трафіку на CPU'],
          ['QoS / PBR TCAM', 'Трійковий (`0/1/X`) паралельний пошук', 'MQC `class-map`, PBR, NBAR/NetFlow', 'Пропуск маркування QoS або перехід PBR на CPU'],
          ['Таблиця суміжності (Adjacency)', 'Індексована памʼять L2-перезапису', 'Заголовки MAC next-hop ARP/ND, `Glean`/`Drop`', 'Завислі punt `Glean` або чорна діра на виході']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Комутатор логує `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`, і нові завантажувані ACL від ISE (`dACL`) не застосовуються на щойно авторизованих портах доступу попри скромну кількість рядків ACE',
          causes: [
            'Унікальні комбінації `dACL` на кожен порт у поєднанні з діапазонами портів (`gt 1023`) `L4Ops` вичерпали зріз `Security ACL` TCAM (`5120` записів у базовому шаблоні `C9300`).',
            'Або правила IPv6 ACL у режимі dual-stack неочікувано спожили подвійну (2x) ширину рядків TCAM.'
          ],
          resolution: [
            'Виконайте `show platform hardware fed switch active fwd-asic resource tcam utilization`, щоб підтвердити насичення `Security ACL`.',
            'Перейдіть із розгорнутих індивідуальних `dACL` на матриці `TrustSec SGT`/`SGACL` або спільні іменовані ACL без діапазонів портів і заплануйте коригування `sdm prefer` із перезавантаженням у вікно обслуговування.'
          ]
        },
        {
          symptom:
            'Після зміни на `sdm prefer core` на Catalyst 9500 команда `show platform hardware fed ... tcam utilization` досі відображає старі максимуми FIB та ACL',
          causes: [
            '`sdm prefer` оновлює лише стартову директиву розбиття ASIC; апаратні розділи памʼяті нарізаються виключно під час завантаження та залишаються незмінними до виконання `write memory` і `reload`.'
          ],
          resolution: [
            'Перевірте `show sdm prefer` (порівняйте рядки шаблонів `Current` і `Next Reboot`), збережіть конфігурацію через `write memory` та виконайте планове перезавантаження.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst 9300 може відхиляти вивчення нових MAC-адрес або записів хостів `/32`, коли `show mac address-table count` показує лише 70% загального заповнення CAM?',
          a: 'Таблиці точного збігу `CAM`/`EM` використовують алгоритми хешування, що відображають адреси у бакети фіксованої глибини. Коли кілька кінцевих точок випадково хешуються в один бакет (`hash collision`) і переповнюють його асоціативність, нові записи не можуть встановитися, навіть якщо інші бакети порожні.',
          difficulty: 'Principal'
        },
        {
          q: 'Як перехресні добутки `object-group` та оператори `range` в ACL непомітно вичерпують Security ACL TCAM на комутаторах Catalyst 9200/9300?',
          a: 'Кожен рядок CLI, що посилається на `object-group` із `M` джерелами, `N` призначеннями та не-степеневими діапазонами портів, розгортається всередині `FED` у `M x N x P` окремих записів TCAM `Value-Mask-Result` (плюс дефіцитні компаратори `L4Op`) — перетворюючи 10-рядковий ACL на тисячі апаратних рядків TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому зміна `sdm prefer` на комутаторі Catalyst 9000 завжди потребує перезавантаження і що станеться, якщо один учасник стеку завантажиться з іншим шаблоном?',
          a: 'ASIC UADP розбивають фізичні банки вбудованої SRAM і TCAM один раз на ранній стадії ініціалізації апаратури (під час старту `FED`), тому динамічна перенарізка наживо не підтримується. Якщо учасник стеку чи SVL завантажується з іншим шаблоном SDM, ємності таблиць розходяться — спричиняючи або відхилення учасника, або часткові збої програмування `FMFP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як міграція кампусу з чистого IPv4 на dual-stack IPv4+IPv6 впливає на планування Security ACL TCAM на UADP 2.0/3.0?',
          a: '128-бітні префікси й заголовки IPv6 займають записи TCAM подвійної ширини (2x слоти на один ACE порівняно з IPv4), тому розгортання однакових політик Security/QoS ACL для обох стеків IPv4 та IPv6 скорочує ефективну ємність ACL удвічі без консолідації правил або перерозподілу шаблонів SDM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вимірювання розростання TCAM від ACL із діапазонами портів і перевірка стану SDM наступного завантаження',
        objectives: [
          'Кількісно оцінити споживання Security ACL TCAM до та після застосування ACL із багатьма діапазонами.',
          'Спостерігати стани `Current` і `Next Reboot` SDM без передчасного перезавантаження.'
        ],
        steps: [
          'Зафіксуйте базові лічильники `Security ACL` через `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
          'Застосуйте тестовий ACL із несуміжними масками та `range 10000 10100` на тестовий loopback/SVI й повторно виміряйте приріст TCAM.',
          'Перевірте `show sdm prefer` до та після задання `sdm prefer distribution` (`Next Reboot` проти `Current`), після чого скасуйте зміну через `no sdm prefer`, якщо залишаєтеся на базовому профілі.'
        ]
      }
    },
    {
      title: 'Kolizje haszowania CAM, kompresja masek TCAM, przyległości CEF i wymiarowanie szablonów SDM',
      designBrief:
        'Zapobiegaj wyczerpaniu tablic sprzętowych na platformach Catalyst 9000, diagnozując kolizje kubełków haszujących CAM, ekspansję masek Security/QoS TCAM (eksplozję `ACE`), typy przyległości CEF oraz granice obowiązkowego restartu `sdm prefer`.',
      overview:
        'Sprzętowe tablice przekazywania rzadko załamują się łagodnie przy 100% liniowego zapełnienia — tablice dokładnego dopasowania CAM/EM potrafią odrzucać nowe adresy MAC lub trasy hostów już około 70% zajętości przez kolizje kubełków haszujących, podczas gdy Security ACL używające zakresów portów TCP/UDP (`gt`, `lt`, `range`) lub dużych iloczynów kartezjańskich `object-group` potrafią po cichu rozdmuchać 50 linii CLI do 5000 wpisów Security TCAM. Opanowanie `show platform hardware fed switch active fwd-asic resource tcam utilization`, kompresji prefiksów LPM, specjalnych przyległości CEF (`glean`/`drop`/`receive`/`punt`) i planowania szablonów `sdm prefer` chroni przed katastrofalnym spadkiem do przekazywania programowego.',
      keyConcepts: [
        {
          term: 'Tablice dokładnego dopasowania CAM / kolizje haszy vs maski wieloznaczne TCAM',
          detail:
            'UADP wykorzystuje wielodrożne asocjacyjne tablice haszujące (`CAM` / `EM`) dla dokładnych adresów MAC oraz tras hostów `/32`. Nawet przy ogólnym zapełnieniu tablicy na poziomie 65% kilka adresów trafiających do tego samego ograniczonego kubełka (`hash collision`) przepełnia go, wymuszając zalewanie nieznanych MAC lub punt do CPU — podczas gdy `TCAM` dopasowuje trójstanowe maski `0/1/X` deterministycznie w jednym cyklu zegara.'
        },
        {
          term: 'Kompresja prefiksów LPM vs rozrost Security TCAM dla ACL/QoS',
          detail:
            'Trasy IPv4/IPv6 korzystają z algorytmicznej pamięci Longest Prefix Match (`LPM`) zamiast kosztownego Security TCAM, oszczędzając TCAM na Security ACL, QoS MQC, PBR oraz NetFlow. Jednak rozwinięte listy ACL (mieszające `object-group` źródło x cel x `range 1024-65535`) mnożą wykładniczo `L4Ops` i wpisy TCAM, wyczerpując Security ACL TCAM.'
        },
        {
          term: 'Specjalne przyległości CEF (`Glean`, `Drop`, `Receive`, `Punt`)',
          detail:
            '`show ip cef` mapuje prefiksy na stany sprzętowego przepisywania: `Valid` (zainstalowany wpis L2 MAC rewrite), `Glean` (podsieć bezpośrednia bez wpisu ARP — pierwszy pakiet idzie na CPU po ARP), `Receive` (lokalny adres IP SVI/Loopback — punt do CPU), `Drop`/`Discard` (`Null0` lub blackhole) oraz `Punt` (wymaga obsługi CPU, np. opcje IP lub nieobsługiwany tunel).'
        },
        {
          term: 'Alokacja szablonów `sdm prefer` i granica obowiązkowego restartu',
          detail:
            '`sdm prefer` (`default`, `access`, `core`, `distribution`, `nat` lub niestandardowy SDM w UADP 3.0) rekonfiguruje banki pamięci sprzętowej pomiędzy MAC, trasy IPv4/IPv6 LPM, Security ACL TCAM, QoS TCAM i SGT. Ponieważ podział pamięci odbywa się podczas inicjalizacji ASIC, zmiana `sdm prefer` **bezwzględnie wymaga zapisu konfiguracji i restartu** przełącznika/stosu.'
        },
        {
          term: 'Kary podwójnej szerokości TCAM dla IPv6',
          detail:
            'Ponieważ adresy IPv6 mają 128 bitów (4x więcej niż 32-bitowe IPv4), reguły IPv6 ACL, QoS i prefiksy LPM zazwyczaj zużywają **2x** sprzętowych slotów TCAM (`double-width entries`) względem IPv4 w UADP 2.0/3.0 — zmniejszając efektywną pojemność dual-stack Security ACL o połowę, jeśli nie uwzględniono tego w planowaniu SDM.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed wdrożeniem rozbudowanych ISE dACL, TrustSec SGACL, map tras PBR czy list IPv6 ACL dual-stack na Catalyst 9200/9300/9500 wykonaj pomiar bazowy Security/QoS TCAM i EM/LPM (`show platform hardware fed switch active fwd-asic resource tcam utilization`) i zweryfikuj identyczne szablony `sdm prefer` na każdym członku stosu lub pary SVL.',
        'Ograniczenia platformy: `C9200`/`C9200L` (UADP 2.0 Mini) mają znacznie mniejsze pule TCAM/FIB (~1.5K–3K Security ACL, ~16K–32K MAC, ~11K–14K tras zależnie od PID/licencji) niż `C9300` (~5K–18K ACL), `C9500` (~54K ACL, ~416K FIB) czy `C9500X` Q200 (~2M tras); zmiana `sdm prefer` nigdy nie działa na żywo bez pełnego `reload`; przełączniki stosu lub SVL odmawiają dołączenia lub błędnie programują sprzęt przy rozbieżnych szablonach SDM.',
        'Ostrzeżenie o ryzyku operacyjnym: nałożenie niezoptymalizowanej listy ACL z zakresami portów `object-group` (`range` / `neq`) na `C9200`/`C9300` może natychmiast przepełnić Security ACL TCAM — zmuszając IOS-XE do odrzucenia ACL (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`), zerwania nowych autoryzacji ISE dACL albo kierowania niedopasowanych przepływów do CPU (`Sw-Forward`) przy 99% obciążenia CPU.',
        'Deterministyczny rollback: zapisz `show sdm prefer` i wyeksportuj dotychczasowe listy ACL przed wdrożeniem nowych polityk. Gdy Security TCAM przekroczy próg krytyczny (`> 90%`) lub pojawią się błędy pobierania `FMFP`, natychmiast usuń nowo dodaną dyrektywę `ip access-group` / `service-policy` z interfejsu albo przywróć poprzedni szablon `sdm prefer` (`write memory` + zaplanowany restart).'
      ],
      cliTitles: [
        'Utwardzanie szablonu SDM, projektowanie ACL oszczędzających TCAM i planowanie restartu',
        'Audyt zajętości FED TCAM, wykorzystania LPM/EM oraz stanów przyległości CEF'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active fwd-asic resource tcam utilization` raportuje `Security ACL Ipv4 Ingress` na poziomie `35.9%` (`1840/5120`), `Security ACL Ipv6 Ingress` na `16.4%` (pula podwójnej szerokości), `LPM IPv4 Routes` na `19.6%` i `MAC Addresses (EM)` na `12.5%` — podczas gdy `show sdm prefer` potwierdza zgodny szablon `distribution` na wszystkich członkach.',
      comparisonTable: {
        title: 'Typy tablic sprzętowych Catalyst 9000 i objawy ich wyczerpania',
        headers: ['Tablica / zasób', 'Typ przeszukiwania', 'Główni konsumenci', 'Objaw wyczerpania / kolizji'],
        rows: [
          ['Tablica MAC (`CAM` / `EM`)', 'Dokładne dopasowanie binarne przez hasz', 'Przełączanie L2 (`VLAN + MAC`)', 'Nienauczone MAC zalewają VLAN jak koncentrator'],
          ['Tablica LPM FIB', 'Algorytmiczne dopasowanie najdłuższego prefiksu', 'Trasy unicast i multicast IPv4/IPv6', 'Błędy pobierania `%FMFP`; brak tras w sprzęcie'],
          ['Security ACL TCAM', 'Równoległe dopasowanie trójstanowe (`0/1/X`)', 'PACL, RACL, VACL, ISE dACL, SGACL', 'Błąd zapisu ACL lub punt ruchu do CPU'],
          ['QoS / PBR TCAM', 'Równoległe dopasowanie trójstanowe (`0/1/X`)', 'MQC `class-map`, PBR, NBAR/NetFlow', 'Pomijanie znaczników QoS lub spadek PBR na CPU'],
          ['Tablica przyległości (Adjacency)', 'Indeksowana pamięć przepisywania L2', 'Nagłówki MAC next-hop ARP/ND, `Glean`/`Drop`', 'Zablokowane punty `Glean` lub czarna dziura na wyjściu']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Przełącznik loguje `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`, a nowe pobierane listy ACL z ISE (`dACL`) nie nakładają się na świeżo uwierzytelnione porty dostępowe mimo skromnej liczby reguł ACE',
          causes: [
            'Unikalne warianty `dACL` na port w połączeniu z zakresami portów (`gt 1023`) `L4Ops` wyczerpały partycję `Security ACL` TCAM (`5120` wpisów w domyślnym szablonie `C9300`).',
            'Lub reguły IPv6 ACL w trybie dual-stack niespodziewanie zużyły podwójną szerokość (2x) wierszy TCAM.'
          ],
          resolution: [
            'Uruchom `show platform hardware fed switch active fwd-asic resource tcam utilization`, aby potwierdzić nasycenie `Security ACL`.',
            'Przejdź z indywidualnych rozbudowanych `dACL` na macierze `TrustSec SGT`/`SGACL` lub wspólne nazwane listy ACL bez zakresów portów i zaplanuj korektę `sdm prefer` z restartem w oknie serwisowym.'
          ]
        },
        {
          symptom:
            'Po zmianie na `sdm prefer core` na Catalyst 9500 polecenie `show platform hardware fed ... tcam utilization` nadal wyświetla stare limity maksymalne FIB i ACL',
          causes: [
            '`sdm prefer` aktualizuje jedynie startową dyrektywę podziału ASIC; sprzętowe partycje pamięci są alokowane wyłącznie przy starcie systemu i nie zmieniają się do czasu `write memory` oraz `reload`.'
          ],
          resolution: [
            'Sprawdź `show sdm prefer` (porównaj linie szablonu `Current` i `Next Reboot`), zapisz konfigurację przez `write memory` i wykonaj zaplanowany restart.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst 9300 może odrzucać naukę nowych adresów MAC lub wpisów hostów `/32`, skoro `show mac address-table count` pokazuje zaledwie 70% całkowitej pojemności CAM?',
          a: 'Tablice dokładnego dopasowania `CAM`/`EM` stosują funkcje haszujące kierujące adresy do kubełków o stałej głębokości. Gdy wiele adresów trafi przez przypadek do tego samego kubełka (`hash collision`) i przepełni jego asocjatywność, nowe wpisy nie mogą zostać zapisane nawet wtedy, gdy pozostałe kubełki są puste.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób iloczyny kartezjańskie `object-group` i operatory `range` w ACL po cichu wyczerpują Security ACL TCAM na przełącznikach Catalyst 9200/9300?',
          a: 'Każda reguła CLI odwołująca się do `object-group` z `M` źródłami, `N` celami i zakresami portów niebędącymi potęgą dwójki rozwija się w `FED` do `M x N x P` pojedynczych wpisów TCAM `Value-Mask-Result` (plus deficytowych komparatorów `L4Op`) — zamieniając 10-linijkowy ACL w tysiące wierszy sprzętowego TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zmiana `sdm prefer` na przełączniku Catalyst 9000 zawsze wymaga restartu i co się dzieje, gdy jeden członek stosu uruchomi się z innym szablonem?',
          a: 'Układy UADP dzielą fizyczne banki wbudowanej pamięci SRAM i TCAM jednorazowo podczas wczesnej inicjalizacji sprzętu (start `FED`), więc zmiana podziału na żywo jest niemożliwa. Gdy członek stosu lub SVL wystartuje z innym szablonem SDM, rozmiary tablic rozjeżdżają się — powodując odrzucenie członka lub częściowe błędy programowania `FMFP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak migracja kampusu z samego IPv4 na dual-stack IPv4+IPv6 wpływa na planowanie Security ACL TCAM w układach UADP 2.0/3.0?',
          a: '128-bitowe prefiksy i nagłówki IPv6 zajmują wpisy TCAM o podwójnej szerokości (2x sloty na ACE względem IPv4), więc wdrożenie identycznych polityk Security/QoS ACL dla obu stosów IPv4 i IPv6 zmniejsza efektywną pojemność ACL o połowę bez konsolidacji reguł lub zmiany rozmiaru szablonu SDM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Pomiar ekspansji TCAM wywołanej przez listy ACL z zakresami portów i weryfikacja stanu SDM po restarcie',
        objectives: [
          'Zmierzyć zużycie sprzętowego Security ACL TCAM przed i po nałożeniu list ACL z wieloma zakresami portów.',
          'Zaobserwować stany `Current` vs `Next Reboot` SDM bez przedwczesnego restartu.'
        ],
        steps: [
          'Zapisz bazowe liczniki `Security ACL` przez `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
          'Nałóż testowy ACL z nieciągłymi maskami oraz `range 10000 10100` na testowy loopback/SVI i ponownie zmierz przyrost zajętości TCAM.',
          'Sprawdź `show sdm prefer` przed i po ustawieniu `sdm prefer distribution` (`Next Reboot` vs `Current`), a następnie wycofaj przez `no sdm prefer`, pozostając na profilu bazowym.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. c9k-fwd-buffers-microbursts
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-fwd-buffers-microbursts',
    {
      title: 'Спільні пакетні буфери, порогові скидання в чергах і дослідження мікросплесків на Catalyst 9000',
      designBrief:
        'Діагностуйте мікросплески зниження швидкості `100G -> 10G/1G` і непомітні tail-drops у TCP, коли графіки SNMP показують менше 20%, досліджуючи пули спільного буфера UADP/Q200, апаратні скидання черг (`show platform hardware fed qos queue stats`) і налаштування `queue-buffers ratio` / `qos queue-softmax-multiplier`.',
      overview:
        'Одна з найпідступніших проблем продуктивності в кампусі й ЦОД виникає, коли користувачі скаржаться на періодичні повторні передачі TCP та зависання відео, тоді як 5-хвилинне завантаження інтерфейсу за SNMP тримається нижче 20%, а лічильники `CRC`/`input error` дорівнюють нулю. Майже завжди причина полягає в субмілісекундному вичерпанні вихідної черги: коли ядро чи аплінк `100G`/`400G` сходиться в порт сервера/AP `10G` чи `1G` — або кілька відправників одночасно бʼють в одного приймача (incast) — сплески на лінійній швидкості переповнюють типові ліміти черги за мікросекунди. Уміння відрізняти `output drops` від помилок L1, зчитувати апаратні лічильники черг ASIC через `FED` і безпечно підлаштовувати `qos queue-softmax-multiplier` чи `queue-buffers ratio` усуває втрати на мікросплесках.',
      keyConcepts: [
        {
          term: 'Зниження швидкості (`100G -> 10G/1G`) і мікросплески fan-in incast',
          detail:
            'Один аплінк `100G`, що безперервно передає сплеск тривалістю лише 1 мілісекунду, впорскує `12.5 MB` даних — цього досить, щоб забити вихідний кабель порту `1G` на 100 мілісекунд або за мікросекунди переповнити малу чергу. Навіть без пониження швидкості 10 серверів, що одночасно шлють в один порт NAS/аплінк `10G`, створюють миттєву конкуренцію 10:1 на виході.'
        },
        {
          term: 'Виділені гарантовані та динамічні спільні пули пакетного буфера',
          detail:
            'UADP 2.0/3.0 ділить буферну памʼять ASIC (`~16–36 MB`) на невеликі виділені мінімальні гарантії на порт/чергу та великий динамічний спільний пул під управлінням Dynamic Threshold Scaling (`DTS`) — надаючи додатковий буфер активним чергам ЛИШЕ доки глобальне заповнення пулу ASIC лишається низьким.'
        },
        {
          term: 'Інтерфейсні `Output Drops` проти фізичних помилок `Input/CRC`',
          detail:
            '`show interfaces` `output drops` (або `Total output drops`) доводить, що пакет чисто зайшов у комутатор і був навмисно відкинутий планувальником вихідного QoS/буфера через заповнення черги — тоді як `CRC`, `input errors` або `runts` вказують на оптику/кабелі Layer 1. Ніколи не міняйте справну оптику для лікування чистих `output drops`.'
        },
        {
          term: 'Апаратні скидання по портах і чергах (`show platform hardware fed ... qos queue stats`)',
          detail:
            'Звичайна `show policy-map interface` може показувати нульові втрати, якщо не привʼязана власна вихідна політика MQC, адже Catalyst 9000 усе одно застосовує типове апаратне чергування 2P6Q3T! Команда `show platform hardware fed switch active qos queue stats interface <intf>` виводить точні `Enqueued` та `Dropped` кадри й байти по кожній апаратній черзі (`Q0`–`Q7`) і порогу (`T0`–`T2`).'
        },
        {
          term: 'Безпечне налаштування буферів (`qos queue-softmax-multiplier` та `queue-buffers ratio`)',
          detail:
            'На Catalyst 9000 глобальний параметр `qos queue-softmax-multiplier <100-1200>` (наприклад, `400` або `600`) масштабує, наскільки активно окремі завантажені вихідні черги можуть позичати памʼять зі спільного пулу ASIC до настання tail-drop — тоді як MQC `queue-buffers ratio` перерозподіляє гарантовані відсотки буфера з неактивних черг на користь черг із інтенсивними сплесками даних.'
        }
      ],
      architectureDetails: [
        'Передумови: перед зміною множників буфера на Catalyst 9200/9300/9500 переконайтеся у відсутності фізичних помилок L1 (`show interfaces counters errors`), перевірте, що трафік справді потрапляє в очікувану вихідну чергу за DSCP (`show policy-map interface` / `table-map`), і уточніть, чи втрати відбуваються на UADP (`16–36 MB` SRAM), чи на Silicon One Q200 (`8 GB` глибокого буфера HBM).',
        'Обмеження платформи: `qos queue-softmax-multiplier` діє глобально на весь спільний пул буфера ASIC і не здатен створити фізичної памʼяті понад `16–36 MB` на UADP 2.0/3.0; надмірне завищення множника softmax (`1200`) дозволяє одному постійно перевантаженому повільному порту (`1G` принтер чи несправний приймач) монополізувати спільний буфер ASIC і спричинити голодування сусідніх портів або стрибки затримки (`bufferbloat`); `C9200` підтримує менші максимальні множники й буфери, ніж `C9300`/`C9500`.',
        'Попередження про операційний ризик: збільшення глибини буфера допомагає ВИКЛЮЧНО проти короткочасних субмілісекундних **мікросплесків**, де середнє навантаження за 1 секунду суттєво нижче за швидкість порту. Якщо порт стабільно перевантажений понад 100% у середньому (наприклад, тривалий потік 15 Gbps на лінк 10G), розширення буферів лише додає сотні мілісекунд затримки черги перед тим самим tail-drop TCP! Ніколи не роздувайте ліміти буфера для черг реального часу Voice (`EF` LLQ).',
        'Детермінований відкат: зафіксуйте базовий вивід `show platform hardware fed switch active qos queue stats interface <intf>` і поточну конфігурацію. Якщо підвищення `qos queue-softmax-multiplier` викликає bufferbloat або переносить втрати на сусідні порти, негайно виконайте `no qos queue-softmax-multiplier` (повертаючи заводський динамічний поріг `100%`) і `no service-policy output` на тестовому порту.'
      ],
      cliTitles: [
        'Тюнінг буфера мікросплесків на Catalyst 9300/9500 та MQC queue-buffers ratio',
        'Перевірка апаратних скидань вихідних черг, зайнятості буфера та лічильників інтерфейсу'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active qos queue stats interface Te1/0/12` локалізує втрати виключно в `Q2` (`14820` відкинутих кадрів під час мікросплесків `100G -> 10G`), тоді як пріоритетний голос `Q0` тримається на `0` скидань і `show interfaces ... counters errors` показує `0` помилок CRC/входу; після застосування `qos queue-softmax-multiplier 400` і `queue-buffers ratio 50` приріст втрат у `Q2` припиняється під ідентичним профілем сплеску.',
      comparisonTable: {
        title: 'Вичерпання буфера проти тривалого перепідписання та фізичних несправностей',
        headers: ['Діагностична метрика', 'Тимчасовий мікросплеск (`100G->10G`)', 'Тривале насичення лінку (`>100%` сер.)', 'Дефект оптики / волокна Layer 1'],
        rows: [
          ['5-хв утилізація SNMP', 'Низька (`10%–35%`)', 'Стійка (`95%–100%`)', 'Будь-який рівень утилізації'],
          ['`show int` `output drops`', 'Спорадично зростає під час сплесків', 'Стрімко зростає щосекунди', 'Нуль (якщо немає супутнього перевантаження)'],
          ['`show int counters errors`', '`0` помилок `CRC`/`FCS`/`Align`', '`0` помилок `CRC`/`FCS`', 'Зростання `CRC`/`FCS`/`Input errors`'],
          ['Ефективне виправлення', '`qos queue-softmax-multiplier`, `Q200` HBM, pacing', 'Збільшення швидкості лінку / додавання LACP ECMP', 'Чистка волокна, заміна SFP/LC-корду, перевірка DOM']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Сервери зберігання даних на `10G` `Te1/0/12` фіксують таймаути TCP iSCSI/SMB під час знімків БД, хоча 5-хвилинне завантаження показує `22%` і не налаштована жодна політика MQC',
          causes: [
            'Типові апаратні вихідні черги 2P6Q3T (`Q2`/`Q3`) на UADP переповнюються під час субмілісекундних мікросплесків `100G -> 10G` — непомітно нарощуючи `Total output drops` навіть без користувацького `service-policy`.'
          ],
          resolution: [
            'Виконайте `show platform hardware fed switch active qos queue stats interface Te1/0/12` і `show interfaces Te1/0/12`, щоб підтвердити `Dropped-Frames` у конкретній черзі.',
            'Увімкніть `qos queue-softmax-multiplier 400` (та MQC `queue-buffers ratio` для класу сховища) або переведіть сплескові вузли зберігання/серверів на `25G` чи `C9500X` (`8 GB` HBM).'
          ]
        },
        {
          symptom:
            'Після підняття `qos queue-softmax-multiplier` до `1200` для захисту старого порту `1G` сусідні порти `10G` на тому самому ASIC UADP починають скидати сплески, а інтерактивний SSH гальмує',
          causes: [
            'Надмірно агресивне позичання softmax дозволило повільному перевантаженому порту `1G` монополізувати спільний пул буфера ASIC, позбавивши здорові порти динамічного запасу під сплески.'
          ],
          resolution: [
            'Поверніть `qos queue-softmax-multiplier` до помірних значень (`200–400`) або `no qos queue-softmax-multiplier` і ввімкніть `random-detect dscp-based` (WRED) чи апгрейд до `10G` на вузькому місці.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst 9300/9500 може показувати зростання `output drops` у `show interfaces`, навіть коли адміністратор НЕ налаштовував жодного `service-policy output`?',
          a: 'Кожен порт Catalyst 9000 постійно працює під базовою апаратною структурою черг (`2P6Q3T`: 2 пріоритетні + 6 звичайних черг в ASIC UADP) із фіксованими порогами буфера на чергу. Навіть без власних політик MQC субмілісекундні сплески `100G -> 10G` переповнюють апаратні пороги `Q2`/`Q3` й фіксують `Dropped-Frames` у `show platform hardware fed switch active qos queue stats`.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому принципова різниця між усуненням мікросплесків через `qos queue-softmax-multiplier` та розширенням перепідписаного аплінку `10G` до `2x 25G`?',
          a: '`qos queue-softmax-multiplier` розширює динамічне позичання зі спільного буфера, аби короткі субмілісекундні піки ставали в чергу без tail-drop — за умови, що середнє навантаження за секунди нижче `10G`. Якщо стійкий потік перевищує `10G` (`persistent oversubscription`), більший буфер лише створює величезну затримку (`bufferbloat`) перед неминучим скиданням; тривале насичення лікується лише ширшими лінками або ECMP/LACP.',
          difficulty: 'Principal'
        },
        {
          q: 'Як за 30 секунд довести, що повторні передачі TCP на серверному порту спричинені брудним волокном, а не мікросплесками вихідного буфера?',
          a: 'Зіставте `show interfaces <intf> counters errors` із `show platform hardware fed switch active qos queue stats interface <intf>`. Брудний оптичний тракт піднімає дельту вхідних помилок `CRC`/`FCS`/`Symbol`, тоді як мікросплески залишають `CRC` на `0`, нарощуючи `Total output drops` і апаратні `Dropped-Frames` у конкретній вихідній черзі (`Q2`/`Q3`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому перенесення сплескового вузла агрегації кампусу `100G -> 25G` з `UADP 3.0` (`36 MB`) на `Silicon One Q200` (`8 GB HBM`) практично ліквідує tail-drops на мікросплесках навіть без тонкого налаштування `softmax`?',
          a: 'UADP 3.0 мусить ділити `36 MB` між усіма активними портами — тож сплеск `100G` тривалістю лише `3 мілісекунди` здатен вичерпати зріз. Silicon One Q200 підпирає швидкий рівень SRAM на `80 MB` глибинною памʼяттю переповнення `8 GB` вбудованого `HBM`, забезпечуючи понад у 200 разів глибше поглинання сплесків на порт.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція скидань типової вихідної черги через FED і тестування тюнінгу буфера Softmax',
        objectives: [
          'Зняти базові лічильники апаратних скидань черги на інтерфейсі без користувацької політики MQC output.',
          'Оцінити зменшення втрат і вплив на затримку після застосування `qos queue-softmax-multiplier 400`.'
        ],
        steps: [
          'Перед запуском тестів сплесків перевірте `show platform hardware fed switch active qos queue stats interface <intf>` та `show interfaces <intf> counters errors`.',
          'Надішліть синхронізований сплеск UDP/TCP від кількох джерел `10G`/`25G` на тестовий порт `1G` і зафіксуйте зростання `Dropped-Frames` у `Q2` при `0` помилок CRC.',
          'Застосуйте `qos queue-softmax-multiplier 400` (та опційний `queue-buffers ratio`), повторіть той самий профіль сплеску й підтвердьте зменшення скидань перед чистим відкатом.'
        ]
      }
    },
    {
      title: 'Współdzielone bufory pakietów, zrzuty progowe kolejek i badanie mikroimpulsów na Catalyst 9000',
      designBrief:
        'Diagnozuj mikroimpulsy redukcji prędkości `100G -> 10G/1G` oraz ciche tail-dropy TCP przy wykresach SNMP poniżej 20%, analizując pule buforów współdzielonych UADP/Q200, sprzętowe zrzuty kolejek (`show platform hardware fed qos queue stats`) i strojenie `queue-buffers ratio` / `qos queue-softmax-multiplier`.',
      overview:
        'Jedną z najtrudniejszych zagadek wydajnościowych w kampusach i centrach danych są okresowe retransmisje TCP i zacięcia wideo zgłaszane przez użytkowników, gdy 5-minutowe wykresy SNMP pokazują poniżej 20% obciążenia, a liczniki `CRC`/`input error` wynoszą zero. Winowajcą niemal zawsze jest submilisekundowe wyczerpanie kolejki wyjściowej: gdy rdzeń lub uplink `100G`/`400G` schodzi do portu serwera/AP `10G` albo `1G` — lub wielu nadawców zsynchronizuje ruch do jednego odbiornika (incast) — piki z pełną prędkością łącza przepełniają domyślne limity kolejek w mikrosekundy. Umiejętność odróżnienia `output drops` od błędów L1, odczytu liczników kolejek ASIC przez `FED` oraz bezpiecznego strojenia `qos queue-softmax-multiplier` i `queue-buffers ratio` eliminuje straty na mikroimpulsach.',
      keyConcepts: [
        {
          term: 'Redukcja prędkości (`100G -> 10G/1G`) i mikroimpulsy fan-in incast',
          detail:
            'Pojedynczy uplink `100G` wysyłający ciągły impuls o czasie zaledwie 1 milisekundy wprowadza `12.5 MB` danych — dość, aby wysycić przewód wyjściowy portu `1G` na 100 milisekund albo przepełnić małą kolejkę w mikrosekundy. Nawet bez redukcji prędkości 10 serwerów wysyłających równocześnie na jeden port NAS/uplink `10G` tworzy chwilową rywalizację 10:1 na wyjściu.'
        },
        {
          term: 'Pule bufora gwarantowanego vs dynamicznego współdzielonego',
          detail:
            'UADP 2.0/3.0 dzieli pamięć bufora ASIC (`~16–36 MB`) na niewielkie gwarantowane minima na port/kolejkę oraz dużą dynamiczną pulę współdzieloną sterowaną przez Dynamic Threshold Scaling (`DTS`) — przydzielając dodatkowy bufor zajętym kolejkom WYŁĄCZNIE wtedy, gdy globalne zajęcie puli ASIC pozostaje niskie.'
        },
        {
          term: 'Interfejsowe `Output Drops` vs fizyczne błędy `Input/CRC`',
          detail:
            '`show interfaces` `output drops` (lub `Total output drops`) dowodzi, że pakiet wszedł do przełącznika bezbłędnie i został celowo odrzucony przez wyjściowy harmonogram QoS/bufora z powodu przepełnienia kolejki — natomiast `CRC`, `input errors` czy `runts` wskazują na optykę/kable Layer 1. Nigdy nie wymieniaj sprawnej optyki z powodu czystych `output drops`.'
        },
        {
          term: 'Sprzętowe zrzuty per port i per kolejka (`show platform hardware fed ... qos queue stats`)',
          detail:
            'Zwykłe `show policy-map interface` może wykazywać zero zrzutów przy braku własnej wyjściowej polityki MQC, ponieważ Catalyst 9000 nadal wymusza domyślne sprzętowe kolejkowanie wyjściowe 2P6Q3T! Polecenie `show platform hardware fed switch active qos queue stats interface <intf>` ujawnia dokładne ramki i bajty `Enqueued` vs `Dropped` per kolejka sprzętowa (`Q0`–`Q7`) i próg (`T0`–`T2`).'
        },
        {
          term: 'Bezpieczne strojenie buforów (`qos queue-softmax-multiplier` i `queue-buffers ratio`)',
          detail:
            'Na Catalyst 9000 globalne `qos queue-softmax-multiplier <100-1200>` (np. `400` lub `600`) skaluje, jak agresywnie zajęte kolejki wyjściowe mogą pożyczać ze współdzielonej puli bufora ASIC przed tail-dropem — podczas gdy MQC `queue-buffers ratio` przesuwa procenty dedykowanych buforów z bezczynnych kolejek na klasy danych narażone na piki.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed strojeniem mnożników bufora na Catalyst 9200/9300/9500 potwierdź brak błędów fizycznych L1 (`show interfaces counters errors`), sprawdź, czy ruch trafia do właściwej kolejki wyjściowej DSCP (`show policy-map interface` / `table-map`), oraz ustal, czy zrzuty dotyczą UADP (`16–36 MB` SRAM) czy głębokiego bufora Silicon One Q200 (`8 GB` HBM).',
        'Ograniczenia platformy: `qos queue-softmax-multiplier` działa globalnie dla współdzielonej puli bufora ASIC i nie utworzy fizycznej pamięci ponad `16–36 MB` na UADP 2.0/3.0; zbyt agresywne podniesienie mnożnika softmax (`1200`) pozwala jednemu stale przeciążonemu wolnemu portowi (`1G` drukarka lub wolny odbiornik) zagarnąć bufor ASIC i wywołać głodzenie sąsiednich portów lub wzrost opóźnień (`bufferbloat`); `C9200` obsługuje mniejsze mnożniki maksymalne i bufory niż `C9300`/`C9500`.',
        'Ostrzeżenie o ryzyku operacyjnym: zwiększenie głębokości bufora pomaga WYŁĄCZNIE na krótkotrwałe submilisekundowe **mikroimpulsy**, gdy średnie obciążenie w oknie 1 sekundy pozostaje poniżej przepustowości łącza. Jeśli port jest stale nasycony powyżej 100% średniej (np. stały przepływ 15 Gbps pchany na łącze 10G), powiększanie buforów dokłada tylko setki milisekund opóźnienia przed nieuchronnym tail-dropem TCP! Nigdy nie powiększaj limitów bufora dla kolejek czasu rzeczywistego Voice (`EF` LLQ).',
        'Deterministyczny rollback: zapisz bazowe `show platform hardware fed switch active qos queue stats interface <intf>` i konfigurację bieżącą. Jeśli podniesienie `qos queue-softmax-multiplier` wywoła bufferbloat lub przeniesie zrzuty na sąsiednie porty, natychmiast wykonaj `no qos queue-softmax-multiplier` (przywracając fabryczny próg dynamiczny `100%`) i `no service-policy output` na testowanym porcie.'
      ],
      cliTitles: [
        'Strojenie buforów pod mikroimpulsy na Catalyst 9300/9500 oraz MQC queue-buffers ratio',
        'Weryfikacja sprzętowych zrzutów kolejek wyjściowych, zajętości buforów i liczników interfejsu'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active qos queue stats interface Te1/0/12` izoluje zrzuty konkretnie do `Q2` (`14820` odrzuconych ramek podczas mikroimpulsów `100G -> 10G`), podczas gdy priorytetowy głos `Q0` utrzymuje `0` zrzutów, a `show interfaces ... counters errors` wykazuje `0` błędów CRC/wejścia; po wdrożeniu `qos queue-softmax-multiplier 400` i `queue-buffers ratio 50` przyrost zrzutów na `Q2` ustaje przy tym samym profilu impulsów.',
      comparisonTable: {
        title: 'Wyczerpanie bufora vs trwałe przeciążenie vs usterki fizyczne',
        headers: ['Metryka diagnostyczna', 'Przejściowy mikroimpuls (`100G->10G`)', 'Trwałe nasycenie łącza (`>100%` śr.)', 'Defekt światłowodu / optyki Layer 1'],
        rows: [
          ['5-min utylizacja SNMP', 'Niska (`10%–35%`)', 'Utrzymana (`95%–100%`)', 'Dowolny poziom obciążenia'],
          ['`show int` `output drops`', 'Rośnie skokowo w trakcie impulsów', 'Rośnie gwałtownie co sekundę', 'Zero (o ile nie współwystępuje zator)'],
          ['`show int counters errors`', '`0` błędów `CRC`/`FCS`/`Align`', '`0` błędów `CRC`/`FCS`', 'Rosnące `CRC`/`FCS`/`Input errors`'],
          ['Skuteczne usunięcie', '`qos queue-softmax-multiplier`, `Q200` HBM, pacing', 'Zwiększenie prędkości łącza / dodanie LACP ECMP', 'Czyszczenie włókna, wymiana SFP/patchcordu, kontrola DOM']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Serwery pamięci masowej na `10G` `Te1/0/12` logują przekroczenia czasu TCP iSCSI/SMB podczas migawek baz danych, gdy 5-minutowa utylizacja wynosi `22%` i nie ma skonfigurowanej żadnej polityki MQC',
          causes: [
            'Domyślne sprzętowe kolejki wyjściowe 2P6Q3T (`Q2`/`Q3`) na układzie UADP przepełniają się w trakcie submilisekundowych mikroimpulsów `100G -> 10G` — po cichu zwiększając `Total output drops` nawet bez własnego `service-policy`.'
          ],
          resolution: [
            'Uruchom `show platform hardware fed switch active qos queue stats interface Te1/0/12` i `show interfaces Te1/0/12`, potwierdzając `Dropped-Frames` w konkretnej kolejce.',
            'Włącz `qos queue-softmax-multiplier 400` (oraz MQC `queue-buffers ratio` dla klasy storage) albo zmigruj serwery/macierze o wysokich pikach do `25G` lub `C9500X` (`8 GB` HBM).'
          ]
        },
        {
          symptom:
            'Po podniesieniu `qos queue-softmax-multiplier` do `1200` dla ochrony starszego portu `1G` sąsiednie porty `10G` na tym samym układzie UADP zaczynają zrzucać piki, a interaktywny SSH zacina się',
          causes: [
            'Zbyt agresywne pożyczanie softmax pozwoliło wolnemu przeciążonemu portowi `1G` zagarnąć współdzieloną pulę bufora ASIC, odbierając zdrowym portom dynamiczny zapas pod piki.'
          ],
          resolution: [
            'Cofnij `qos queue-softmax-multiplier` do umiarkowanych wartości (`200–400`) lub `no qos queue-softmax-multiplier` i włącz `random-detect dscp-based` (WRED) lub przyspiesz wąskie gardło do `10G`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst 9300/9500 może wykazywać rosnące `output drops` w `show interfaces` nawet wtedy, gdy administrator NIE skonfigurował żadnego `service-policy output`?',
          a: 'Każdy port Catalyst 9000 nieprzerwanie korzysta z domyślnej sprzętowej struktury kolejek (`2P6Q3T`: 2 priorytetowe + 6 standardowych kolejek w układzie UADP) ze stałymi progami bufora na kolejkę. Nawet bez własnych polityk MQC submilisekundowe piki `100G -> 10G` przepełniają progi sprzętowe `Q2`/`Q3` i odkładają `Dropped-Frames` w `show platform hardware fed switch active qos queue stats`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest zasadnicza różnica między zwalczaniem mikroimpulsów za pomocą `qos queue-softmax-multiplier` a rozbudową wysyconego uplinku `10G` do `2x 25G`?',
          a: '`qos queue-softmax-multiplier` poszerza dynamiczne pożyczanie z bufora współdzielonego, by krótkie submilisekundowe piki kolejkowały się czysto zamiast wpadać w tail-drop — pod warunkiem, że średnia wielosekundowa pozostaje poniżej `10G`. Jeśli ciągły ruch przekracza `10G` (`persistent oversubscription`), większy bufor tworzy tylko gigantyczne opóźnienia (`bufferbloat`) przed tym samym odrzuceniem; trwałe nasycenie rozwiązują wyłącznie szybsze łącza lub ECMP/LACP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak w 30 sekund udowodnić, czy retransmisje TCP na porcie serwerowym wynikają z zabrudzonego światłowodu czy z mikroimpulsów bufora wyjściowego?',
          a: 'Zestaw `show interfaces <intf> counters errors` z `show platform hardware fed switch active qos queue stats interface <intf>`. Brudny światłowód podnosi przyrosty wejściowych błędów `CRC`/`FCS`/`Symbol`, podczas gdy mikroimpulsy pozostawiają `CRC` równe `0`, zwiększając jednocześnie `Total output drops` oraz sprzętowe `Dropped-Frames` w konkretnej kolejce wyjściowej (`Q2`/`Q3`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przeniesienie skokowego węzła agregacyjnego `100G -> 25G` z `UADP 3.0` (`36 MB`) na `Silicon One Q200` (`8 GB HBM`) praktycznie eliminuje tail-dropy na mikroimpulsach bez agresywnego strojenia `softmax`?',
          a: 'UADP 3.0 musi dzielić `36 MB` pomiędzy wszystkie aktywne porty — więc pik `100G` trwający zaledwie `3 milisekundy` potrafi wyczerpać segment. Silicon One Q200 wspiera swoją szybką warstwę `80 MB` SRAM zintegrowaną pamięcią przepełnienia `8 GB` `HBM`, zapewniając ponad 200 razy głębsze pochłanianie impulsów na port.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja zrzutów domyślnej kolejki wyjściowej przez FED i testy strojenia bufora Softmax',
        objectives: [
          'Zebrać bazowe liczniki zrzutów kolejek sprzętowych na interfejsie pozbawionym własnej polityki wyjściowej MQC.',
          'Zmierzyć spadek odrzuceń i wpływ na opóźnienia po zastosowaniu `qos queue-softmax-multiplier 400`.'
        ],
        steps: [
          'Przed uruchomieniem testów impulsowych sprawdź `show platform hardware fed switch active qos queue stats interface <intf>` oraz `show interfaces <intf> counters errors`.',
          'Wygeneruj zsynchronizowany impuls UDP/TCP z wielu nadajników `10G`/`25G` w stronę portu testowego `1G` i zaobserwuj przyrost `Dropped-Frames` w `Q2` przy `0` błędów CRC.',
          'Zastosuj `qos queue-softmax-multiplier 400` (oraz opcjonalnie `queue-buffers ratio`), powtórz identyczny profil impulsu i potwierdź redukcję zrzutów przed czystym wycofaniem zmian.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. c9k-fwd-cpu-copp-env
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-fwd-cpu-copp-env',
    {
      title: 'CPU площини керування Catalyst, архітектура punt, стан черг CoPP і діагностика середовища/DOM',
      designBrief:
        'Розділяйте навантаження CPU між IOSd і Linux/FED, відстежуйте черги punt від ASIC до CPU через `show platform software fed switch active cpu-interface` і `show processes cpu platform sorted`, безпечно налаштовуйте черги полісера CoPP і діагностуйте температурні, силові та оптичні аномалії DOM.',
      overview:
        'Оскільки платформи Catalyst 9000 запускають IOS-XE як демон (`linux_iosd-image`) поверх ядра Linux на x86/ARM поруч із `fed_main_event`, класична `show processes cpu` приховує половину картини під час деградації площини керування. Транзитні пакети, що комутуються в апаратурі, ніколи не торкаються CPU, тоді як службові та виняткові потоки — ARP, BGP, BFD, перенаправлення ICMP, закінчення TTL і невідомі опції IP — перенаправляються (punt) через 32 апаратні черги CPU під контролем політики `system-cpp-policy`. Володіння `show platform software fed switch active cpu-interface`, `show processes cpu platform sorted`, обережним тюнінгом CoPP і телеметрією DOM/живлення/температури утримує маршрутизацію та апаратуру в здоровому стані.',
      keyConcepts: [
        {
          term: 'Обхід CPU транзитним трафіком проти обовʼязкових punt керування/винятків',
          detail:
            'Коректні транзитні потоки L2/L3 залишаються на 100% усередині кремнію UADP/Q200 (`0%` CPU). Пакети потрапляють на CPU (punt) ЛИШЕ для протоколів керування (OSPF, BGP, BFD, STP, LACP, ARP) або апаратних винятків (TTL=1/0 для `traceroute`, фрагментація MTU, опції IP, трафік управління `For-us` SSH/SNMP і тригери ARP `Glean`).'
        },
        {
          term: 'Видимість CPU кількох демонів IOS-XE (`show processes cpu platform sorted`)',
          detail:
            '`show processes cpu sorted` вимірює лише віртуальні потоки `IOSd`, тоді як `show processes cpu platform sorted` розкриває ВСІ процеси Linux: `linux_iosd-image` (маршрутизація/CLI), `fed_main_event` (програмування ASIC і punt-обробка), `fman_fp_image` (менеджер пересилання) та `ngiolite`/агенти телеметрії.'
        },
        {
          term: 'Лічильники черги `cpu-interface` і `HOL-Block`',
          detail:
            '`show platform software fed switch active cpu-interface` показує точні лічильники `Retrieved`, `Dropped`, `Invalid` та `HOL-Block` для кожної внутрішньої черги DMA від ASIC до CPU. Зростання `Dropped` або `HOL-Block` на `cpu-interface` означає, що CPU Linux/IOSd не встигає розбирати кільце punt — що часто передує розривам BFD/BGP/OSPF.'
        },
        {
          term: 'Апаратний тюнінг черг CoPP (`system-cpp-policy`) проти `cpp system-default`',
          detail:
            'IOS-XE привʼязує `system-cpp-policy` безпосередньо до апаратних черг полісера CPU в ASIC. Будь-які правки мають бути хірургічними (наприклад, обмеження `sw-forward` чи помірне підняття `routing-control` лише після підтвердження легітимного масштабу протоколів), і ніколи не можна видаляти `service-policy input system-cpp-policy`.'
        },
        {
          term: 'Пороги оптики DOM, температурні датчики та лінії напруги',
          detail:
            '`show interfaces transceiver detail` показує в реальному часі параметри Digital Optical Monitoring (`DOM`) для SFP+/SFP28/QSFP28 — температуру, струм зсуву, вихідну TX і вхідну RX потужність разом із порогами тривог (`High/Low Alarm & Warn`), тоді як `show environment all` відстежує шини живлення PSU, температуру кристалів ASIC та оберти вентиляторів — виявляючи деградацію оптики чи забиті впускні отвори ще до падіння лінків.'
        }
      ],
      architectureDetails: [
        'Передумови: перш ніж коригувати швидкість `system-cpp-policy` або звинувачувати CPU площини керування IOS-XE у втратах прикладного трафіку, зніміть `show processes cpu platform sorted`, `show platform software fed switch active cpu-interface` і `show environment all`, щоб перевірити, чи навантаження спричинене тепловим тротлінгом, чи реальним штормом punt.',
        'Обмеження платформи: ARM/SoC-процесори `C9200` мають суттєво нижчу швидкість розбирання punt-черг площини керування, ніж багатоядерні x86 CPU у `C9300`/`C9500`/`C9600`; апаратне розвантаження `BFD` залежить від платформи й інкапсуляції (нерозвантажений BFD іде через punt на CPU і конкурує в CoPP під навантаженням); не всі сторонні трансивери віддають відкалібровані таблиці датчиків `DOM`.',
        'Попередження про операційний ризик: вимкнення `system-cpp-policy` або надмірне збільшення `police rate` на чергах винятків (`icmp`/`sw-forward`/`forus`) позбавляє комутатор єдиного апаратного запобіжника від голодування CPU. Аналогічно, ігнорування попереджень `DOM` `High Temp` (`>70°C`) або `Low RX` призводить до періодичного миготіння оптичних лінків щоразу, коли денна температура в приміщенні досягає піку.',
        'Детермінований відкат: експортуйте `show policy-map control-plane` перед редагуванням CoPP. Для миттєвого відновлення валідованих Cisco заводських налаштувань полісерів CPU в ASIC після небажаної правки CoPP виконайте `cpp system-default` у режимі глобальної конфігурації; при оптичних чи теплових збоях вимкніть лише проблемний порт трансивера (`shutdown`), якщо перегрітий модуль підігріває сусідні порти.'
      ],
      cliTitles: [
        'Аудит процесів CPU площини керування, FED CPU-Interface і датчиків DOM/середовища',
        'Усунення зайвих punt TTL/IP-Options та змодельований діагностичний вивід'
      ],
      expected:
        'Simulated evidence: `show processes cpu platform sorted` виокремлює `fed_main_event` (`18%`) і `linux_iosd-image` (`7%`), `show platform software fed switch active cpu-interface` показує `0` скидань і `0` `hol-block` на `Routing Control` та `L2 Control` із помірними `1240` скиданнями на `ICMP/TTL/Redirect`, а `show interfaces ... transceiver detail` підтверджує здорові пороги температури та вхідного рівня RX DOM.',
      comparisonTable: {
        title: 'Індикатори сортування процесів площини керування, CPU-Interface та середовища',
        headers: ['Команда телеметрії', 'Ключовий аномальний сигнал', 'Корінний домен збою', 'Першочергова дія'],
        rows: [
          ['`show processes cpu platform sorted`', '`fed_main_event` > 60% (`IOSd` низький)', 'Шквал програмування ASIC / шторм punt', 'Перевірити `cpu-interface`, `punt cause`, флапи STP/MAC'],
          ['`show processes cpu platform sorted`', '`linux_iosd-image` > 60%', 'Нестабільність BGP/OSPF, масові опитування CLI/SNMP MIB', 'Перевірити флапи маршрутів, SNMPv3 walk, `no ip options`'],
          ['`show platform software fed ... cpu-interface`', '`hol-block > 0` або `dropped > 0`', 'Зворотний тиск DMA-кільця CPU', 'Скинути зайві punt (`ip options drop`); налаштувати CoPP'],
          ['`show interfaces ... transceiver detail`', 'RX `< -14 dBm` / Temp `> 70°C`', 'Фізична несправність оптики/волокна/обдуву L1', 'Почистити волокно, перевірити лоток вентиляторів, замінити оптику']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'На ядрі Catalyst 9500 спостерігається млявість CLI по SSH та епізодичні сплески CPU процесу `fed_main_event` (`65%`), тоді як `show processes cpu sorted` (`IOSd`) показує лише `9%`',
          causes: [
            'Високошвидкісний потік пакетів з IP-опціями, `TTL=1` (`traceroute`) або не-IP кадрів керування потрапляє через punt у `FED` (`fed_main_event`) і відкидається ще до потрапляння в `IOSd` — через що класична `show processes cpu` не бачить реального споживача.'
          ],
          resolution: [
            'Виконайте `show processes cpu platform sorted` та `show platform software fed switch active cpu-interface`, щоб виявити `fed_main_event` і активну чергу punt.',
            'Налаштуйте глобально `ip options drop`, щоб ASIC відкидали пакети з IP-опціями в кремнії без punt на `FED`, і відфільтруйте зовнішні потоки `TTL=1`.'
          ]
        },
        {
          symptom:
            'Кілька портів `25G-LR` на модулі аплінку Catalyst 9300X періодично втрачають BGP/BFD щодня між 14:00 і 17:00 без жодних скидань у полісері CoPP',
          causes: [
            'Денний нагрів шафи IDF призвів до перетину температурної тривоги DOM трансивера (`> 75°C`) на тлі граничної потужності RX (`-13.5 dBm`), викликаючи періодичні обриви лінку / збої FEC, а не вичерпання CPU.'
          ],
          resolution: [
            'Виконайте `show environment temperature` і `show interfaces ... transceiver detail` у пік денної температури для ізоляції перегрітих трансиверів чи забитих вентиляторів.',
            'Усуньте перешкоди повітряному потоку в шафі, замініть підозрілі трансивери/брудні патч-корди та налаштуйте моніторинг тривог DOM через потокову телеметрію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show processes cpu sorted` може показувати спокійні `8%` під час деградації площини керування на Catalyst 9500, тоді як `show processes cpu platform sorted` виявляє `75%` CPU?',
          a: '`show processes cpu sorted` виводить лише потоки всередині процесу `IOSd` (`linux_iosd-image`). В IOS-XE обробка апаратних punt і програмування таблиць ASIC виконуються в окремих процесах Linux — передусім `fed_main_event` і `fman_fp_image`, які видно лише через `show processes cpu platform sorted`.',
          difficulty: 'Principal'
        },
        {
          q: 'Яким чином налаштування `ip options drop` захищає комутатор Catalyst 9000 від цілеспрямованої атаки на CPU площини керування?',
          a: 'Звичайні пакети з опціями заголовка IPv4 (`IP options`, як-от Loose/Strict Source Routing чи Router Alert) не можуть пересилатися звичайним швидким шляхом CEF у кремнії UADP і автоматично йдуть через punt на CPU. Команда `ip options drop` наказує ASIC відкидати пакети з IP-опціями на лінійній швидкості в апаратурі, не пропускаючи їх до `FED` чи `IOSd`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що операційно означає зростання лічильника `hol-block` (Head-of-Line Block) у виводі `show platform software fed switch active cpu-interface`?',
          a: 'Зростання `hol-block` свідчить про те, що пакети певної черги punt до CPU заповнюють внутрішнє кільце дескрипторів DMA від ASIC до CPU швидше, ніж Linux/IOSd встигає його спустошувати, що загрожує заблокувати буферні дескриптори, якщо CoPP не обмежить або не відкине надлишковий punt-трафік.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому сенсори DOM у `show interfaces transceiver detail` дозволяють виявити наближення збою лінку за кілька днів до зростання лічильників у `show interfaces counters errors`?',
          a: 'Оптична корекція помилок `FEC` (`Forward Error Correction`) маскує поступове згасання у волокні або деградацію лазера на рівні кадрів Ethernet, доки бітові помилки не перевищать межу корекції FEC. Телеметрія DOM заздалегідь показує падіння потужності TX/RX (`dBm`), зростання струму лазера (`mA`) та перегрів SFP задовго до появи помилок `CRC`/`FCS`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кореляція CPU платформи Linux, лічильників FED CPU-Interface та порогів DOM',
        objectives: [
          'Розмежувати навантаження CPU процесів `IOSd` і `fed_main_event` за допомогою `show processes cpu platform sorted`.',
          'Провести аудит скидань черг `cpu-interface` та оптичних запасів DOM на активних аплінках.'
        ],
        steps: [
          'Виконайте `show processes cpu sorted 5sec` разом із `show processes cpu platform sorted | exclude 0%`, порівнявши частку `IOSd` і `FED`.',
          'Запустіть `show platform software fed switch active cpu-interface` та `show platform hardware fed switch active qos queue stats internal cpu policer`, підтвердивши `0` скидань у `Routing Control`.',
          'Перевірте `show environment temperature` і `show interfaces <uplink> transceiver detail`, задокументувавши запас потужності TX/RX відносно порогів тривог і попереджень Cisco.'
        ]
      }
    },
    {
      title: 'CPU płaszczyzny sterowania Catalyst, architektura punt, stan kolejek CoPP i diagnostyka środowiska/DOM',
      designBrief:
        'Rozdzielaj obciążenie CPU między IOSd a Linux/FED, śledź kolejki punt z ASIC do CPU poleceniami `show platform software fed switch active cpu-interface` i `show processes cpu platform sorted`, bezpiecznie stroić kolejki policera CoPP oraz diagnozuj anomalie termiczne, zasilania i optyki DOM.',
      overview:
        'Ponieważ platformy Catalyst 9000 uruchamiają IOS-XE jako demon (`linux_iosd-image`) na jądrze Linux x86/ARM obok `fed_main_event`, klasyczne `show processes cpu` ukrywa połowę obrazu podczas degradacji płaszczyzny sterowania. Pakiety tranzytowe przełączane sprzętowo nigdy nie dotykają CPU, natomiast ruch sterujący i wyjątki — ARP, BGP, BFD, przekierowania ICMP, wygaśnięcie TTL i nieznane opcje IP — trafiają (punt) przez 32 kolejki sprzętowe CPU nadzorowane przez `system-cpp-policy`. Opanowanie `show platform software fed switch active cpu-interface`, `show processes cpu platform sorted`, ostrożnych korekt CoPP oraz telemetrii DOM/termiki/zasilania utrzymuje routing i czujniki sprzętowe w pełnej sprawności.',
      keyConcepts: [
        {
          term: 'Omijanie CPU w ruchu tranzytowym vs obowiązkowe punty sterujące i wyjątków',
          detail:
            'Prawidłowe przepływy tranzytowe L2/L3 pozostają w 100% wewnątrz krzemu UADP/Q200 (`0%` CPU). Pakiety trafiają na CPU (punt) WYŁĄCZNIE dla protokołów sterujących (OSPF, BGP, BFD, STP, LACP, ARP) lub wyjątków sprzętowych (TTL=1/0 dla `traceroute`, fragmentacja MTU, opcje IP, ruch zarządzający `For-us` SSH/SNMP oraz wyzwalacze ARP `Glean`).'
        },
        {
          term: 'Widoczność CPU wielu demonów IOS-XE (`show processes cpu platform sorted`)',
          detail:
            '`show processes cpu sorted` mierzy jedynie wirtualne wątki `IOSd`, natomiast `show processes cpu platform sorted` ujawnia WSZYSTKIE procesy Linuxa: `linux_iosd-image` (routing/CLI), `fed_main_event` (programowanie ASIC i obsługa punt), `fman_fp_image` (menedżer przekazywania) oraz `ngiolite`/kolektory telemetrii.'
        },
        {
          term: 'Liczniki kolejki `cpu-interface` oraz `HOL-Block`',
          detail:
            '`show platform software fed switch active cpu-interface` raportuje dokładne liczniki `Retrieved`, `Dropped`, `Invalid` i `HOL-Block` dla każdej wewnętrznej kolejki DMA od ASIC do CPU. Rosnące `Dropped` lub `HOL-Block` na `cpu-interface` oznacza, że CPU Linux/IOSd nie nadąża z opróżnianiem pierścienia punt — co często wyprzedza utraty sesji BFD/BGP/OSPF.'
        },
        {
          term: 'Sprzętowe strojenie kolejek CoPP (`system-cpp-policy`) vs `cpp system-default`',
          detail:
            'IOS-XE wiąże `system-cpp-policy` bezpośrednio ze sprzętowymi kolejkami policera CPU w ASIC. Korekty muszą pozostać chirurgiczne (np. przycięcie `sw-forward` lub lekkie podniesienie `routing-control` dopiero po potwierdzeniu uzasadnionej skali protokołów), nigdy zaś nie wolno usuwać `service-policy input system-cpp-policy`.'
        },
        {
          term: 'Progi optyczne DOM, czujniki temperatury i szyny napięcia',
          detail:
            '`show interfaces transceiver detail` udostępnia w czasie rzeczywistym parametry Digital Optical Monitoring (`DOM`) dla SFP+/SFP28/QSFP28 — temperaturę, prąd polaryzacji lasera, moc nadawczą TX i odbiorczą RX wraz z alarmami (`High/Low Alarm & Warn`), podczas gdy `show environment all` monitoruje szyny PSU, temperatury układów ASIC i obroty wentylatorów — wykrywając starzenie się optyki lub zatkane wloty przed zerwaniem łączy.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed korektą stawek `system-cpp-policy` lub obwinianiem CPU płaszczyzny sterowania IOS-XE za straty aplikacji zapisz `show processes cpu platform sorted`, `show platform software fed switch active cpu-interface` oraz `show environment all`, aby ustalić, czy obciążenie wynika z dławienia termicznego, czy faktycznej burzy punt.',
        'Ograniczenia platformy: procesory ARM/SoC w `C9200` mają znacznie niższą przepustowość opróżniania kolejek punt niż wielordzeniowe CPU x86 w `C9300`/`C9500`/`C9600`; sprzętowe odciążenie `BFD` zależy od platformy i enkapsulacji (nieodciążone sesje BFD przechodzą przez punt do CPU i konkurują w CoPP pod obciążeniem); nie wszystkie wkładki firm trzecich udostępniają skalibrowane tablice czujników `DOM`.',
        'Ostrzeżenie o ryzyku operacyjnym: wyłączenie `system-cpp-policy` lub nadmierne podniesienie `police rate` dla kolejek wyjątków (`icmp`/`sw-forward`/`forus`) pozbawia przełącznik jedynego sprzętowego bezpiecznika przed zagłodzeniem CPU. Podobnie ignorowanie ostrzeżeń `DOM` `High Temp` (`>70°C`) lub `Low RX` prowadzi do niestabilnego zestawiania łączy optycznych w godzinach szczytu popołudniowej temperatury.',
        'Deterministyczny rollback: wyeksportuj `show policy-map control-plane` przed edycją CoPP. Aby natychmiast przywrócić zatwierdzone przez Cisco domyślne wartości policerów CPU w ASIC po niepożądanej zmianie CoPP, wykonaj `cpp system-default` w trybie konfiguracji globalnej; przy usterkach optycznych/środowiskowych wyłącz wyłącznie uszkodzony port transiwera (`shutdown`), jeśli przegrzana wkładka podnosi temperaturę sąsiednich klatek.'
      ],
      cliTitles: [
        'Audyt procesów CPU płaszczyzny sterowania, FED CPU-Interface oraz czujników DOM/środowiska',
        'Eliminacja zbędnych puntów TTL/IP-Options i symulowany wynik diagnostyczny'
      ],
      expected:
        'Simulated evidence: `show processes cpu platform sorted` wskazuje `fed_main_event` (`18%`) vs `linux_iosd-image` (`7%`), `show platform software fed switch active cpu-interface` pokazuje `0` zrzutów i `0` `hol-block` dla `Routing Control` oraz `L2 Control` przy niewielkich `1240` zrzutach na `ICMP/TTL/Redirect`, a `show interfaces ... transceiver detail` potwierdza prawidłową temperaturę DOM i zapas mocy RX.',
      comparisonTable: {
        title: 'Sygnały triażowe procesów płaszczyzny sterowania, CPU-Interface i środowiska',
        headers: ['Polecenie telemetrii', 'Kluczowy sygnał anomalii', 'Źródłowa domena awarii', 'Natychmiastowe działanie'],
        rows: [
          ['`show processes cpu platform sorted`', '`fed_main_event` > 60% (`IOSd` niski)', 'Nawał programowania ASIC / burza punt', 'Zbadaj `cpu-interface`, `punt cause`, flapy STP/MAC'],
          ['`show processes cpu platform sorted`', '`linux_iosd-image` > 60%', 'Niestabilność BGP/OSPF, ciężkie odpytywanie CLI/SNMP MIB', 'Sprawdź flapy tras, SNMPv3 walk, `no ip options`'],
          ['`show platform software fed ... cpu-interface`', '`hol-block > 0` lub `dropped > 0`', 'Przeciążenie pierścienia DMA do CPU', 'Odrzuć zbędne punty (`ip options drop`); dostrój CoPP'],
          ['`show interfaces ... transceiver detail`', 'RX `< -14 dBm` / Temp `> 70°C`', 'Usterka fizyczna optyki/włókna/chłodzenia L1', 'Wyczyść włókno, sprawdź wentylatory, wymień optykę']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Rdzeń Catalyst 9500 wykazuje powolne działanie CLI przez SSH oraz sporadyczne skoki CPU `fed_main_event` (`65%`), podczas gdy `show processes cpu sorted` (`IOSd`) raportuje zaledwie `9%`',
          causes: [
            'Szybki napływ pakietów z opcjami IP, `TTL=1` (`traceroute`) lub ramek sterujących non-IP jest kierowany (punt) do `FED` (`fed_main_event`) i odrzucany jeszcze przed dotarciem do `IOSd` — przez co klasyczne `show processes cpu` nie widzi rzeczywistego winowajcy.'
          ],
          resolution: [
            'Uruchom `show processes cpu platform sorted` oraz `show platform software fed switch active cpu-interface`, aby ujawnić obciążenie `fed_main_event` i aktywną kolejkę punt.',
            'Skonfiguruj globalnie `ip options drop`, aby układy ASIC odrzucały pakiety z opcjami IP w krzemie bez puntowania do `FED`, oraz odfiltruj zewnętrzny ruch `TTL=1`.'
          ]
        },
        {
          symptom:
            'Wiele portów `25G-LR` na module uplinkowym Catalyst 9300X gubi sesje BGP/BFD przerywanie codziennie między 14:00 a 17:00 bez żadnych zrzutów policera CoPP',
          causes: [
            'Popołudniowy wzrost temperatury w szafie IDF spowodował przekroczenie alarmu wysokiej temperatury DOM wkładki (`> 75°C`) przy granicznej mocy odbiorczej RX (`-13.5 dBm`), wywołując przerywane spadki łącza i błędy FEC zamiast wyczerpania CPU.'
          ],
          resolution: [
            'Uruchom `show environment temperature` oraz `show interfaces ... transceiver detail` w szczycie temperatury otoczenia, aby odizolować przegrzewające się wkładki lub zablokowane wentylatory.',
            'Usuń przeszkody przepływu powietrza w szafie, wymień podejrzane wkładki/brudne patchcordy i monitoruj alarmy DOM przez telemetrykę strumieniową.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show processes cpu sorted` potrafi wskazywać spokojne `8%` podczas degradacji płaszczyzny sterowania na Catalyst 9500, podczas gdy `show processes cpu platform sorted` pokazuje `75%` CPU?',
          a: '`show processes cpu sorted` raportuje wyłącznie wątki wewnątrz procesu `IOSd` (`linux_iosd-image`). W systemie IOS-XE obsługa sprzętowych puntów i programowanie tablic ASIC działają w osobnych procesach Linuxa — przede wszystkim `fed_main_event` oraz `fman_fp_image`, które są widoczne dopiero w `show processes cpu platform sorted`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób konfiguracja `ip options drop` chroni przełącznik Catalyst 9000 przed celowanym atakiem na CPU płaszczyzny sterowania?',
          a: 'Standardowe pakiety z opcjami nagłówka IPv4 (`IP options`, jak Loose/Strict Source Routing czy Router Alert) nie mogą iść zwykłą szybką ścieżką CEF w układzie UADP i automatycznie trafiają przez punt do CPU. Włączenie `ip options drop` nakazuje układowi ASIC odrzucać pakiety z opcjami IP sprzętowo z pełną prędkością łącza, nie dopuszczając ich nigdy do `FED` ani `IOSd`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co operacyjnie oznacza rosnący licznik `hol-block` (Head-of-Line Block) w wyniku polecenia `show platform software fed switch active cpu-interface`?',
          a: 'Rosnący `hol-block` oznacza, że pakiety napływające do konkretnej kolejki punt CPU zapełniły wewnętrzny pierścień deskryptorów DMA od ASIC do CPU szybciej, niż Linux/IOSd zdołał go opróżnić — grożąc zablokowaniem deskryptorów bufora, jeśli CoPP nie odrzuci nadmiarowego ruchu punt.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego odczyty DOM w `show interfaces transceiver detail` wychwytują nadchodzącą awarię łącza na kilka dni przed wzrostem liczników w `show interfaces counters errors`?',
          a: 'Optyczna korekcja błędów `FEC` (`Forward Error Correction`) maskuje stopniowe tłumienie światłowodu lub degradację lasera na poziomie ramek Ethernet aż do przekroczenia zdolności korekcyjnej FEC. Telemetria DOM znacznie wcześniej ujawnia spadek mocy TX/RX (`dBm`), wzrost prądu lasera (`mA`) oraz rosnącą temperaturę SFP, zanim pojawią się błędy `CRC`/`FCS`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Korelacja CPU platformy Linux, liczników FED CPU-Interface oraz progów DOM',
        objectives: [
          'Rozróżnić obciążenie CPU procesów `IOSd` i `fed_main_event` poleceniem `show processes cpu platform sorted`.',
          'Przeprowadzić audyt zrzutów kolejek `cpu-interface` i zapasów mocy optycznej DOM na aktywnych uplinkach.'
        ],
        steps: [
          'Wykonaj `show processes cpu sorted 5sec` obok `show processes cpu platform sorted | exclude 0%`, porównując udziały `IOSd` i `FED`.',
          'Uruchom `show platform software fed switch active cpu-interface` oraz `show platform hardware fed switch active qos queue stats internal cpu policer`, potwierdzając `0` zrzutów dla `Routing Control`.',
          'Sprawdź `show environment temperature` i `show interfaces <uplink> transceiver detail`, dokumentując zapas mocy TX/RX względem progów alarmowych i ostrzegawczych Cisco.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. c9k-fwd-isolation-matrix
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'c9k-fwd-isolation-matrix',
    {
      title: 'Матриця ізоляції Catalyst 9000: відокремлення помилок маршрутизації від петель L2, оптики L1 та збоїв ASIC',
      designBrief:
        'Виконуйте детерміноване дерево ізоляції несправностей на комутаторах Catalyst 9000 за допомогою перевірок узгодженості CEF/FIB, пасток drop-capture FED (`show platform software fed active drop-capture`), перевірок CRC/DOM оптики, а також розмежування tail-drop, CoPP і розсинхронізації RIB-до-FIB.',
      overview:
        'Під час критичних кампусних збоїв інженери нерідко втрачають години, замінюючи справні трансивери через QoS tail-drops — або перебудовуючи політики BGP, коли насправді UADP ASIC запрограмував застарілу суміжність `Null`/`Drop`. Principal-архітектор Catalyst 9000 систематично ізолює несправності за чотирма чіткими доменами: фізичний шар Layer 1 / оптика (`DOM` + `CRC`), петлі L2 / флапи MAC (`STP` + `MAC move`), розходження площини керування та даних (`RIB` проти `CEF` проти перевірок узгодженості `FED`) і пастки апаратних скидань ASIC (`show platform hardware fed ... drops exceptions` та `drop-capture`).',
      keyConcepts: [
        {
          term: 'Чотиридоменне розмежування тріажу (L1 фізичний vs L2 петля vs розсинхронізація керування vs скидання ASIC)',
          detail:
            'Кожен збій пересилання чітко потрапляє в один із чотирьох кошиків: (1) `L1 Physical` (слабкий сигнал `DOM` / помилки `CRC` / `PCS` / `FEC`), (2) `L2 Loop/Broadcast` (шторми `STP TCN` / швидкі переміщення MAC / скидання хешу port-channel), (3) `RIB-to-FIB Skew` (маршрут є в ПЗ `IOSd`, але у `FED` бракує апаратного `DI`), або (4) `ASIC Drop/Policer` (відкидання ACL/uRPF/Null0/QoS tail-drop/CoPP).'
        },
        {
          term: 'Перевірки узгодженості CEF і пересилання (`show consistency-checker`)',
          detail:
            'IOS-XE надає автоматичні перевірки узгодженості (`show consistency-checker l3 ipv4`, `l2`, `mcast`) та `show ip cef inconsistency`, щоб напряму зіставити таблиці RIB/MAC у `IOSd` зі станом апаратури `FMAN-FP` та `FED` ASIC — виявляючи приховані розсинхронізації без сліпого перезавантаження комутатора.'
        },
        {
          term: 'Винятки скидань ASIC у FED та розширене захоплення скидань (`drop-capture`)',
          detail:
            'Коли `show interfaces` показує чисті лічильники L1, а `show ip cef` виглядає коректно, `show platform hardware fed active fwd-asic drops exceptions` розкриває точні кремнієві причини скидань (наприклад, `l3-null-adj`, `ingress-acl`, `urpf`, `vlan-not-mapped`), а `debug platform software fed active drop-capture` захоплює живі відкинуті пакети просто в `show platform software fed active drop packet-capture`.'
        },
        {
          term: 'Розрізнення оптичного CRC, переповнення черги (Tail-Drop) і скидання CoPP',
          detail:
            'Збої оптики/волокна нарощують вхідні помилки `CRC`/`FCS`/`Symbol`; перевантаження вихідної черги нарощує `output drops` і `FED qos queue stats` `Dropped-Frames`; насичення CoPP відкидає ВИКЛЮЧНО службовий/винятковий трафік в `internal cpu policer`, залишаючи транзитний трафік площини даних недоторканим.'
        },
        {
          term: 'Доведення справжньої апаратної несправності ASIC перед поданням на RMA',
          detail:
            'Справжній дефект ASIC/апаратури проявляється як детерміновані помилки, обмежені конкретними групами портів одного `Asic`/`Core` UADP (за `ifm mappings`), стійкі помилки парності/ECC апаратних регістрів `FED` (`show platform hardware fed ...`), або провал тестів `diagnostic start switch ... test` — а не асиметрія маршрутизації одного VLAN чи брудний патч-корд.'
        }
      ],
      architectureDetails: [
        'Передумови: перед запуском активних пасток `FED` drop-capture або портових тестів `diagnostic` під час живого інциденту зберіть пасивні (read-only) зрізи Layer 1 (`counters errors`, `transceiver detail`), Layer 2 (`spanning-tree detail`, `mac address-table notification`) і підсумки винятків `FED` (`fwd-asic drops exceptions`), аби зберегти миттєві лічильники.',
        'Обмеження платформи: `debug platform software fed ... drop-capture` використовує обмежені буфери пасток CPU і дещо відрізняється підключовими словами синтаксису (`switch active` проти `active`) між стековими `C9300` і автономними `C9500`/`C9600`; інвазивні петльові тести `GOLD` (`Generic Online Diagnostics`: `diagnostic start ... test`) переривають живий трафік на тестованих портах, якщо не вказано неруйнівний режим.',
        'Попередження про операційний ризик: запуск широких фільтрів `drop-capture` під безперервними скиданнями атаки на 100 Gbps (`l3-acl-drop`) без обмеження інтенсивності або тривалості здатен різко підняти CPU процесу `fed_main_event`. Завжди обмежуйте `drop-capture` конкретною категорією `npu-traps`, вмикайте не довше ніж на `< 5` секунд і негайно після цього виконуйте `debug platform software fed active drop-capture stop`.',
        'Детермінований відкат: якщо `drop-capture` чи `consistency-checker` доводить застарілу апаратну суміжність між RIB і FIB (розходження `FED`), скиньте лише проблемну суміжність або маршрут BGP/OSPF (`clear ip route <prefix>` або `clear ip arp <ip>`) замість перезавантаження всього ядра; завжди переконуйтеся до закриття інциденту, що `drop-capture` зупинено й усі тимчасові захоплення (`no monitor capture`) видалені.'
      ],
      cliTitles: [
        'Систематичний чотиридоменний тріаж і перевірка узгодженості CEF/FED',
        'Обмежений робочий процес FED Drop-Capture та змодельовані докази тріажу'
      ],
      expected:
        'Simulated evidence: `show interfaces ... counters errors` показує `0` помилок CRC рівня L1, а `spanning-tree` підтверджує стабільну топологію, тоді як `show platform hardware fed active fwd-asic drops exceptions` виокремлює приріст `+4810` на `l3-null-adj`, а `drop packet-capture brief` доводить, що потік `10.10.5.42 -> 10.40.20.15` влучив у застарілу/сумарну суміжність `Null0` в ASIC 0, а не у збій волокна чи буфера.',
      comparisonTable: {
        title: 'Матриця ізоляції несправностей Catalyst 9000',
        headers: ['Домен несправності', 'Первинний видимий симптом', 'Вирішальний доказ у CLI', 'Перша коригувальна дія'],
        rows: [
          ['Оптика / волокно Layer 1', 'Флап лінків, падіння швидкості, високий BER', 'Помилки `CRC`/`Input` + низький `DOM` RX/перегрів', 'Почистити/замінити патч-корд, замінити SFP28/QSFP28'],
          ['Петля Layer 2 / флап MAC', 'Високий CPU, джиттер по всьому VLAN, шторм STP TCN', 'Лічильник змін топології `STP` + `%SW_MATM-4-MACFLAP`', 'Вимкнути проблемний крайній порт, увімкнути BPDU Guard/UDLD'],
          ['Мікросплеск вихідного буфера', 'Зриви TCP при низькому 5-хв середньому навантаженні', '`0` CRC, зростання `output drops` і `FED qos queue stats`', 'Підлаштувати `softmax-multiplier` / WRED / прискорити лінк'],
          ['CoPP / шторм punt на CPU', 'Падіння OSPF/BGP та повільний SSH; трафік даних іде чисто', 'Скидання у `cpu-interface` / `internal cpu policer`', 'Відкинути шкідливі punt (`ip options drop`), знайти джерело Glean'],
          ['Розходження RIB-до-FIB / збій ASIC', '`show ip route` коректний, але пакети безслідно зникають', 'Розбіжність у `consistency-checker` / `fwd-asic drops exceptions`', 'Скинути завислий маршрут/ARP; при помилці GOLD/ECC подати на RMA']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Трафік до `10.40.20.15` зникає в чорній дірі на ядрі Catalyst 9500, хоча `show ip route 10.40.20.15` показує коректний OSPF `/24` next-hop через `Hu1/0/49`, а всі лічильники оптики та черг дорівнюють нулю',
          causes: [
            'Застаріла або перекрита суміжність зведення `Null0` у `FED` (`l3-null-adj`) не оновилася в ASIC 0 після попереднього переходу маршруту BGP/OSPF, створивши розсинхронізацію апаратури між RIB і FIB.'
          ],
          resolution: [
            'Підтвердьте через `show platform software fed active ip route 10.40.20.0/24 detail`, `show consistency-checker l3 ipv4` і `show platform hardware fed active fwd-asic drops exceptions`.',
            'Виконайте точковий `clear ip route 10.40.20.0 255.255.255.0` (або контрольовано перевстановіть сусідство OSPF/BGP у вікні відновлення), щоб змусити `FED` AOM перепрограмувати таблицю, і переконайтеся, що дельта `l3-null-adj` зупинилася.'
          ]
        },
        {
          symptom:
            'Вісім суміжних портів `25G` (`Te1/0/1–8`) одночасно реєструють втрати пакетів і попередження парності ASIC у `FED`, тоді як `Te1/0/25–48` лишаються на 100% чистими',
          causes: [
            'На відміну від одного брудного волокна, одночасні збої, чітко обмежені портами одного блоку `Asic`/`Core` за `ifm mappings` у поєднанні з тривогами ECC/парності `FED`, вказують на справжню апаратну деградацію кремнію UADP або SerDes.'
          ],
          resolution: [
            'Зіставте межі відмов портів через `show platform software fed switch active ifm mappings` і перевірте `show logging | include ECC|PARITY|GOLD|DIAG`.',
            'Запустіть неруйнівну перевірку GOLD (`show diagnostic result switch 1`), відведіть трафік із пошкоджених портів ASIC через LACP/метрику IGP та ініціюйте RMA через Cisco TAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як менш ніж за дві хвилини остаточно довести, що тиха втрата пакетів на Catalyst 9500 викликана скиданням в апаратурі ASIC, а не брудною оптикою чи перевантаженням вихідного буфера?',
          a: 'Перевірте три незалежні лічильники послідовно: (1) `show interfaces counters errors` + `transceiver detail` ізолює брудну оптику L1 (`CRC`/низький DOM); (2) `show platform hardware fed active qos queue stats interface <intf>` ізолює вихідні мікросплески (`Dropped-Frames` при `0` CRC); і (3) `show platform hardware fed active fwd-asic drops exceptions` виявляє скидання пошуку ASIC (`l3-null-adj`, `ingress-acl`, `urpf`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `show ip route` та `show ip cef` можуть обидва виглядати на 100% правильними, тоді як `show platform software fed active ip route` або `show consistency-checker l3 ipv4` викриває робочу чорну діру?',
          a: '`show ip route` перевіряє програмну таблицю RIB у `IOSd`, а `show ip cef` — програмну FIB у `IOSd`/`FMAN-RP`, але жодна з них не опитує реальний кремній! Лише `show platform software fed` і `show consistency-checker l3 ipv4` звіряють програмний стан із живими таблицями пересилання в ASIC UADP/Q200, які запрограмував `FED`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому варто співвідносити діапазони проблемних портів із `show platform software fed switch active ifm mappings`, перш ніж замовляти RMA комутатора?',
          a: 'Справжні несправності ASIC UADP, SerDes чи друкованої плати повторюють фізичні межі `Asic` і `Core`, видимі в `ifm mappings` (часто разом із логами `GOLD`/ECC). Натомість хаотичні втрати по різних ASIC на окремих VLAN майже завжди спричинені петлями L2, невідповідністю MTU або помилками політик маршрутизації, а не бракованим кремнієм.',
          difficulty: 'Senior'
        },
        {
          q: 'Якого правила операційної безпеки слід дотримуватися при використанні `debug platform software fed active drop-capture` на живому кампусному ядрі?',
          a: 'Оскільки `drop-capture` наказує ASIC копіювати апаратно відкинуті пакети на CPU комутатора, запуск необмежених пасток під інтенсивним потоком скидань ACL/DDoS може перевантажити `fed_main_event`. Завжди націлюйтеся на одну конкретну причину `npu-traps`, вмикайте захоплення лише на 3–5 секунд і переконуйтеся, що `drop-capture stop` виконано чисто.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання чотиридоменного тріажу з перевірками узгодженості та обмеженим Drop-Capture',
        objectives: [
          'Відокремити змодельовані пастки скидання `Null0` в ASIC від ознак CRC на L1 та tail-drop у QoS.',
          'Перевірити синхронізацію ПЗ з апаратурою командою `show consistency-checker l3 ipv4`.'
        ],
        steps: [
          'Додайте у лабораторії ізольований відкидний маршрут `/32` `Null0` (`ip route 192.0.2.99 255.255.255.255 Null0`) і підтвердьте, що `show interfaces counters errors` лишається на `0` під тестовим трафіком.',
          'Виконайте `show platform hardware fed switch active fwd-asic drops exceptions`, зафіксуйте приріст `l3-null-adj` і перехопіть 5 пакетів обмеженим `drop-capture`.',
          'Видаліть тестовий маршрут `Null0`, зупиніть `drop-capture` і переконайтеся, що `show consistency-checker l3 ipv4` не знаходить розбіжностей між RIB та FED.'
        ]
      }
    },
    {
      title: 'Macierz izolacji Catalyst 9000: rozdzielanie błędów routingu od pętli L2, optyki L1 i usterek ASIC',
      designBrief:
        'Przeprowadzaj deterministyczne drzewo izolacji usterek na przełącznikach Catalyst 9000 za pomocą kontrolerów spójności CEF/FIB, pułapek FED drop-capture (`show platform software fed active drop-capture`), testów CRC/DOM optyki oraz rozróżnienia tail-drop vs CoPP vs rozjazd RIB-do-FIB.',
      overview:
        'Podczas poważnych awarii kampusowych inżynierowie często tracą godziny na wymianę sprawnych wkładek z powodu tail-dropów QoS — albo przebudowują polityki BGP, gdy w rzeczywistości układ UADP ASIC zaprogramował przestarzałą przyległość `Null`/`Drop`. Główny architekt Catalyst 9000 izoluje awarie metodycznie w czterech odrębnych domenach: warstwa fizyczna Layer 1 / optyka (`DOM` + `CRC`), pętle L2 / flapy MAC (`STP` + `MAC move`), rozjazd płaszczyzny sterowania względem danych (`RIB` vs `CEF` vs kontrolery spójności `FED`) oraz pułapki sprzętowych zrzutów ASIC (`show platform hardware fed ... drops exceptions` i `drop-capture`).',
      keyConcepts: [
        {
          term: 'Czterodomenowy podział triażu (fizyczne L1 vs pętla L2 vs rozjazd sterowania vs zrzut ASIC)',
          detail:
            'Każda usterka przekazywania wpada czysto do jednego z czterech koszyków: (1) `L1 Physical` (słaby sygnał `DOM` / błędy `CRC` / `PCS` / `FEC`), (2) `L2 Loop/Broadcast` (burze `STP TCN` / szybkie migracje MAC / zrzuty haszowania port-channel), (3) `RIB-to-FIB Skew` (trasa istnieje w oprogramowaniu `IOSd`, lecz w `FED` brakuje sprzętowego `DI`) lub (4) `ASIC Drop/Policer` (odrzucenia ACL/uRPF/Null0/QoS tail-drop/CoPP).'
        },
        {
          term: 'Kontrolery spójności CEF i przekazywania (`show consistency-checker`)',
          detail:
            'IOS-XE udostępnia zautomatyzowane kontrolery spójności (`show consistency-checker l3 ipv4`, `l2`, `mcast`) oraz `show ip cef inconsistency` do bezpośredniego porównywania tablic RIB/MAC w `IOSd` ze stanem sprzętu `FMAN-FP` i `FED` ASIC — wykrywając ciche rozsynchronizowania bez ślepego restartowania przełącznika.'
        },
        {
          term: 'Wyjątki zrzutów ASIC w FED i rozszerzone przechwytywanie zrzutów (`drop-capture`)',
          detail:
            'Gdy `show interfaces` wykazuje czyste liczniki L1, a `show ip cef` wygląda poprawnie, `show platform hardware fed active fwd-asic drops exceptions` ujawnia dokładne krzemowe przyczyny odrzuceń (np. `l3-null-adj`, `ingress-acl`, `urpf`, `vlan-not-mapped`), a `debug platform software fed active drop-capture` przechwytuje odrzucone pakiety na żywo wprost do `show platform software fed active drop packet-capture`.'
        },
        {
          term: 'Rozróżnianie optycznego CRC, przepełnienia kolejki (Tail-Drop) i zrzutu CoPP',
          detail:
            'Usterki optyki/włókna podbijają wejściowe błędy `CRC`/`FCS`/`Symbol`; zator kolejki wyjściowej podbija `output drops` oraz `FED qos queue stats` `Dropped-Frames`; wysycenie CoPP zrzuca WYŁĄCZNIE ruch sterujący/wyjątków w `internal cpu policer`, pozostawiając tranzytową płaszczyznę danych nietkniętą.'
        },
        {
          term: 'Udowodnienie rzeczywistego uszkodzenia sprzętu ASIC przed zgłoszeniem RMA',
          detail:
            'Rzeczywista wada krzemu ASIC/sprzętu objawia się jako deterministyczne błędy ograniczone do konkretnych grup portów należących do jednego `Asic`/`Core` UADP (według `ifm mappings`), stałe błędy parzystości/ECC rejestrów sprzętowych `FED` (`show platform hardware fed ...`) albo niepowodzenie testów `diagnostic start switch ... test` — nigdy jako asymetria routingu pojedynczego VLAN-u czy brudny patchcord.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed uruchomieniem aktywnych pułapek `FED` drop-capture lub testów portów `diagnostic` podczas żywego incydentu zbierz pasywne zrzuty Layer 1 (`counters errors`, `transceiver detail`), Layer 2 (`spanning-tree detail`, `mac address-table notification`) i podsumowania wyjątków `FED` (`fwd-asic drops exceptions`), aby zachować bieżące liczniki.',
        'Ograniczenia platformy: `debug platform software fed ... drop-capture` korzysta z ograniczonych buforów pułapek CPU i różni się drobno składnią podsłów (`switch active` vs `active`) między stosowymi `C9300` a samodzielnymi `C9500`/`C9600`; inwazyjne testy pętlowe `GOLD` (`Generic Online Diagnostics`: `diagnostic start ... test`) przerywają ruch produkcyjny na badanych portach, jeśli nie użyto trybu niezakłócającego.',
        'Ostrzeżenie o ryzyku operacyjnym: uruchomienie szerokich filtrów `drop-capture` w trakcie ciągłych zrzutów ataku 100 Gbps (`l3-acl-drop`) bez ograniczenia szybkości lub czasu trwania potrafi wysycić CPU procesu `fed_main_event`. Zawsze zawężaj `drop-capture` do konkretnej kategorii `npu-traps`, uruchamiaj na `< 5` sekund i natychmiast po teście wykonuj `debug platform software fed active drop-capture stop`.',
        'Deterministyczny rollback: jeśli `drop-capture` lub `consistency-checker` dowodzi nieaktualnej przyległości sprzętowej między RIB a FIB (rozjazd `FED`), wyczyść wyłącznie dotkniętą przyległość lub trasę BGP/OSPF (`clear ip route <prefix>` albo `clear ip arp <ip>`) zamiast restartować cały rdzeń; przed zamknięciem incydentu zawsze upewnij się, że `drop-capture` jest zatrzymane, a wszystkie tymczasowe przechwytywania (`no monitor capture`) usunięte.'
      ],
      cliTitles: [
        'Systematyczny czterodomenowy triaż oraz weryfikacja spójności CEF/FED',
        'Ograniczony proces FED Drop-Capture i symulowane dowody triażu'
      ],
      expected:
        'Simulated evidence: `show interfaces ... counters errors` wykazuje `0` błędów CRC w L1, a `spanning-tree` potwierdza stabilną topologię, podczas gdy `show platform hardware fed active fwd-asic drops exceptions` izoluje przyrost `+4810` dla `l3-null-adj`, a `drop packet-capture brief` dowodzi, że przepływ `10.10.5.42 -> 10.40.20.15` trafił na przestarzałą/sumaryczną przyległość `Null0` w ASIC 0 zamiast usterki włókna czy bufora.',
      comparisonTable: {
        title: 'Macierz izolacji usterek Catalyst 9000',
        headers: ['Domena usterki', 'Podstawowy widoczny objaw', 'Rozstrzygający dowód w CLI', 'Pierwsze działanie naprawcze'],
        rows: [
          ['Optyka / światłowód Layer 1', 'Flapowanie łączy, niska wydajność, wysoki BER', 'Błędy `CRC`/`Input` + niski `DOM` RX/alarm temp.', 'Wyczyść/wymień patchcord, podmień SFP28/QSFP28'],
          ['Pętla Layer 2 / flap MAC', 'Wysokie CPU, jitter w całym VLAN-ie, burza STP TCN', 'Licznik zmian topologii `STP` + `%SW_MATM-4-MACFLAP`', 'Wyłącz wadliwy port brzegowy, włącz BPDU Guard/UDLD'],
          ['Mikroimpuls bufora wyjściowego', 'Przestoje TCP przy niskim 5-min obciążeniu średnim', '`0` CRC, rosnące `output drops` i `FED qos queue stats`', 'Dostrój `softmax-multiplier` / WRED / zwiększ pasmo łącza'],
          ['CoPP / burza punt do CPU', 'Zrywanie OSPF/BGP i wolny SSH; płaszczyzna danych działa', 'Zrzuty w `cpu-interface` / `internal cpu policer`', 'Odrzuć zbędne punty (`ip options drop`), usuń źródło Glean'],
          ['Rozjazd RIB-do-FIB / awaria ASIC', 'Poprawne `show ip route`, a pakiety znikają bez śladu', 'Niezgodność w `consistency-checker` / `fwd-asic drops exceptions`', 'Wyczyść starą trasę/ARP; przy błędzie GOLD/ECC zgłoś RMA']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ruch do `10.40.20.15` wpada w czarną dziurę w rdzeniu Catalyst 9500, mimo że `show ip route 10.40.20.15` pokazuje poprawny next-hop OSPF `/24` przez `Hu1/0/49`, a wszystkie liczniki optyki i kolejek wynoszą zero',
          causes: [
            'Przestarzała lub nakładająca się przyległość podsumowująca `Null0` w `FED` (`l3-null-adj`) nie zaktualizowała się w ASIC 0 po wcześniejszym przejściu trasy BGP/OSPF, powodując rozjazd sprzętowy RIB-do-FIB.'
          ],
          resolution: [
            'Potwierdź za pomocą `show platform software fed active ip route 10.40.20.0/24 detail`, `show consistency-checker l3 ipv4` oraz `show platform hardware fed active fwd-asic drops exceptions`.',
            'Wykonaj celowane `clear ip route 10.40.20.0 255.255.255.0` (lub kontrolowanie zrestartuj sąsiedztwo OSPF/BGP w oknie naprawczym), aby wymusić przeprogramowanie `FED` AOM i sprawdź ustanie przyrostów `l3-null-adj`.'
          ]
        },
        {
          symptom:
            'Osiem sąsiednich portów `25G` (`Te1/0/1–8`) jednocześnie loguje straty pakietów i alerty parzystości ASIC w `FED`, podczas gdy `Te1/0/25–48` pozostają w 100% czyste',
          causes: [
            'W przeciwieństwie do pojedynczego brudnego włókna, jednoczesne błędy ograniczone ściśle do portów jednego bloku `Asic`/`Core` wg `ifm mappings` w połączeniu z alarmami ECC/parzystości `FED` wskazują na prawdziwą sprzętową degradację krzemu UADP lub SerDes.'
          ],
          resolution: [
            'Skoreluj granice awarii portów przez `show platform software fed switch active ifm mappings` i sprawdź `show logging | include ECC|PARITY|GOLD|DIAG`.',
            'Uruchom nieinwazyjne testy GOLD (`show diagnostic result switch 1`), zsuń ruch z uszkodzonych portów ASIC przez LACP/koszt IGP i zgłoś RMA do Cisco TAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak w mniej niż dwie minuty definitywnie udowodnić, czy cicha utrata pakietów na Catalyst 9500 wynika ze sprzętowego zrzutu ASIC, brudnej optyki czy przeciążenia bufora wyjściowego?',
          a: 'Sprawdź kolejno trzy niezależne zestawy liczników: (1) `show interfaces counters errors` + `transceiver detail` izoluje brudną optykę L1 (`CRC`/niski DOM); (2) `show platform hardware fed active qos queue stats interface <intf>` izoluje mikroimpulsy wyjściowe (`Dropped-Frames` przy `0` CRC); a (3) `show platform hardware fed active fwd-asic drops exceptions` ujawnia zrzuty wyszukiwania ASIC (`l3-null-adj`, `ingress-acl`, `urpf`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zarówno `show ip route`, jak i `show ip cef` mogą wyglądać w 100% poprawnie, gdy `show platform software fed active ip route` lub `show consistency-checker l3 ipv4` wykrywa produkcyjną czarną dziurę?',
          a: '`show ip route` odczytuje programowy RIB w `IOSd`, a `show ip cef` odczytuje programowy FIB w `IOSd`/`FMAN-RP` — żadne z nich nie odpytuje rzeczywistego krzemu! Dopiero `show platform software fed` i `show consistency-checker l3 ipv4` porównują stan oprogramowania z żywymi tablicami przekazywania w ASIC UADP/Q200 zaprogramowanymi przez `FED`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przed zgłoszeniem RMA przełącznika należy skorelować zakresy wadliwych portów z wynikiem `show platform software fed switch active ifm mappings`?',
          a: 'Prawdziwe usterki układu UADP ASIC, SerDes lub laminatu PCB podążają za fizycznymi granicami `Asic` i `Core` widocznymi w `ifm mappings` (często z towarzyszącymi logami `GOLD`/ECC). Natomiast losowe straty rozrzucone po różnych układach ASIC na wybranych VLAN-ach niemal zawsze oznaczają pętle L2, niezgodność MTU albo błędy polityk routingu zamiast wadliwego krzemu.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakiej zasady bezpieczeństwa operacyjnego trzeba przestrzegać przy użyciu `debug platform software fed active drop-capture` na działającym rdzeniu kampusu?',
          a: 'Ponieważ `drop-capture` nakazuje układowi ASIC kierować kopie sprzętowo odrzuconych pakietów do CPU przełącznika, włączenie nieograniczonych pułapek przy dużym natężeniu zrzutów ACL/DDoS może przeciążyć `fed_main_event`. Zawsze celuj w jedną konkretną przyczynę `npu-traps`, uruchamiaj przechwytywanie tylko na 3–5 sekund i upewnij się, że `drop-capture stop` zakończyło działanie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie czterodomenowego triażu z kontrolerami spójności i ograniczonym Drop-Capture',
        objectives: [
          'Odróżnić symulowane pułapki zrzutów `Null0` w ASIC od sygnatur CRC w L1 i tail-dropów QoS.',
          'Potwierdzić synchronizację oprogramowania ze sprzętem za pomocą `show consistency-checker l3 ipv4`.'
        ],
        steps: [
          'Dodaj w laboratorium odizolowaną trasę odrzucającą `/32` `Null0` (`ip route 192.0.2.99 255.255.255.255 Null0`) i potwierdź, że `show interfaces counters errors` pozostaje na `0` podczas ruchu testowego.',
          'Uruchom `show platform hardware fed switch active fwd-asic drops exceptions`, aby zaobserwować przyrost `l3-null-adj`, a następnie przechwyć 5 pakietów ograniczonym `drop-capture`.',
          'Usuń testową trasę `Null0`, zatrzymaj `drop-capture` i potwierdź, że `show consistency-checker l3 ipv4` zgłasza zero rozbieżności między RIB a FED.'
        ]
      }
    }
  );
})();
