// Batch 5C.3 Enterprise Wireless & RF Engineering Masterclass — Module 1 Localization (Subcategory wifi-rf-physics-planning, 16 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON keys, Python identifiers, RF units (dB, dBm, dBi, MHz, GHz, µs), ETSI/IEEE standards & acronyms in English.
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

  regCat(
    'cisco',
    'enterprise-wireless-rf-masterclass',
    {
      name: 'Корпоративні бездротові мережі та RF-інженерія (Wi-Fi 6E/7 і Catalyst 9800)',
      summary:
        'Інженерія бездротових мереж рівня Principal: фізика RF, стандарти IEEE 802.11a–be, експлуатація Catalyst 9800, аналіз пакетів, промисловий і складський Wi-Fi, міграція Cisco→Aruba на 2 000 AP та захист рішень на співбесідах.'
    },
    {
      name: 'Sieci bezprzewodowe Enterprise i inżynieria RF (Wi-Fi 6E/7 oraz Catalyst 9800)',
      summary:
        'Inżynieria sieci bezprzewodowych poziomu Principal: fizyka RF, IEEE 802.11a–be, operacje na Catalyst 9800, analiza pakietów, przemysłowe i magazynowe Wi-Fi, migracja Cisco→Aruba dla 2 000 AP oraz obrona projektów na rozmowach.'
    }
  );

  regSub(
    'cisco',
    'wifi-rf-physics-planning',
    {
      name: 'Фізика RF, бюджети ліній, ємність та регуляторні норми EU',
      summary:
        'dB/dBm, FSPL, Fresnel, антени, MIMO/OFDMA/MCS, ефірний час (airtime), інтерференція, DFS/TPC, ширина каналів 20–320 MHz і стандарти ETSI EN 300 328 / 301 893 / 303 687.'
    },
    {
      name: 'Fizyka RF, budżety łączy, pojemność i regulacje EU',
      summary:
        'dB/dBm, FSPL, Fresnel, anteny, MIMO/OFDMA/MCS, czas antenowy (airtime), interferencje, DFS/TPC, szerokości kanałów 20–320 MHz oraz normy ETSI EN 300 328 / 301 893 / 303 687.'
    }
  );

  // =========================================================================
  // 1. wifi-rf-db-dbm-mw-math
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-db-dbm-mw-math',
    {
      title: 'Арифметика потужності RF: dB проти dBm проти mW, правило 3 і 10 та відповідність EIRP',
      designBrief:
        'Опануйте логарифмічну арифметику потужності RF, щоб усно переводити mW у dBm і навпаки, точно розраховувати EIRP з урахуванням антен та не допускати незаконного перевищення потужності передавача в регуляторних доменах 2.4/5/6 GHz.',
      overview:
        'RF-інженерія охоплює **понад 10 порядків величин** — від передавача AP `100 mW` (`20 dBm`) до теплового шуму приймача `0.0000000001 mW` (`-100 dBm`). Логарифмічний запис стискає множення і ділення у просте додавання та віднімання. **dBm** — це *абсолютна* потужність відносно `1 milliwatt` (`P(dBm) = 10 × log10(P_mW)`), тоді як **dB** — це *відносне* співвідношення підсилення або втрат (ніколи не складайте напряму `dBm + dBm`!).',
      keyConcepts: [
        {
          term: 'dBm (абсолютне) проти dB (відносне) проти dBi/dBd (підсилення антени)',
          detail: '`0 dBm = 1 mW`. Додавання підсилювача `+6 dB` до радіомодуля `14 dBm` (`25 mW`) дає `20 dBm` (`100 mW`). Можна обчислювати `dBm + dB = dBm` або `dBm - dBm = dB` (SNR/затухання траси), але не можна додавати `dBm + dBm` для сумування потужності. Підсилення антени вказується в `dBi` (відносно ізотропного випромінювача) або `dBd` (відносно півхвильового диполя), де `0 dBd ≈ 2.15 dBi`.'
        },
        {
          term: 'Правило 3 та правило 10 (усна апроксимація)',
          detail: '`+3 dB ≈ ×2 mW`, `-3 dB ≈ ÷2 mW`, `+10 dB = ×10 mW`, `-10 dB = ÷10 mW`. Комбінування працює ланцюжком: `14 dBm` = `10 dBm (10 mW) + 3 dB (×2) + 3 dB (×2) - 2 dB` ≈ `25 mW` (точно: `25.12 mW`). Примітка: `+3 dB` насправді дорівнює `10^0.3 = 1.995` (трохи менше 2×), тому похибка накопичується (~0.02 dB на крок).'
        },
        {
          term: 'EIRP (Equivalent Isotropically Radiated Power)',
          detail: '`EIRP (dBm) = Radio_Tx (dBm) - Cable_and_Connector_Loss (dB) + Antenna_Gain (dBi)`. Регулятори (ETSI, FCC) обмежують саме EIRP, а не лише вихідну потужність радіомодуля. Заміна всенаправленої антени `3 dBi` на спрямований патч `13 dBi` без зниження Tx-потужності додає `+10 dB` (у 10× більшу випромінювану потужність) і може порушити законні ліміти.'
        }
      ],
      architectureDetails: [
        'Нелінійна помилка подвоєння у корпоративних проєктах: збільшення потужності двох радіомодулів AP із `14 dBm` (`25 mW`) до `17 dBm` (`50 mW`) НЕ подвоює радіус комірки; у вільному просторі (`20 × log10(d)`) для подвоєння відстані потрібно `+6 dB`, тому `+3 dB` збільшує дальність лише на ~41% (`10^(3/20) = 1.41`).',
        'Сумування некорельованих RF-сигналів: два рівні джерела завад по `10 dBm` (`10 mW`) дають `20 mW = 13 dBm` (а НЕ `20 dBm`!). Завжди переводьте значення в лінійні `mW`, підсумовуйте й переводьте назад через `10 × log10()`.',
        'Передумова та попередження про ризик: перед заміною зовнішніх антен або введенням користувацького `antenna-gain` у RF-профілі Catalyst 9800 чи на інтерфейсі AP перевірте фізичні втрати в кабелі/розʼємах і ліміти EIRP для коду країни. Завищення втрат кабелю або заниження підсилення антени може спричинити незаконні випромінювання EIRP за нормами ETSI EN 300 328 / 301 893 / 303 687.',
        'Детермінований відкат: зафіксуйте початковий рівень `tx-power`, параметр `antenna-gain` і код країни з `show ap config general` до внесення змін; у разі попереджень EIRP або DFS негайно поверніть налаштування командою `no ap dot11 5ghz txpower` або відновіть базовий RF tag.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка потужності Tx, EIRP та підсилення антени AP (Simulated)',
        'Офлайн-скрипт перевірки RF-арифметики — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Вивід CLI показує ефективну Tx-потужність AP, обмежену регуляторною стелею країни (наприклад, 23 dBm EIRP в EU 5 GHz UNII-1); фрагмент Python виводить `50 mW -> 16.99 dBm`, `EIRP -> 23.00 dBm (199.5 mW)` та `10 dBm + 10 dBm = 20.0 mW -> 13.01 dBm`.',
      comparisonTable: {
        title: 'Швидка таблиця перетворення dBm ↔ mW (точні значення проти правила 3 і 10)',
        headers: ['Потужність (dBm)', 'Точна потужність (mW)', 'Виведення за правилом', 'Типовий корпоративний контекст'],
        rows: [
          ['`0 dBm`', '`1.00 mW`', 'Опорний рівень', 'Надмалопотужний сенсор / лабораторний тест'],
          ['`3 dBm`', '`2.00 mW`', '`0 + 3` (`×2`)', 'Ультращільний IoT / мінімальний крок'],
          ['`10 dBm`', '`10.00 mW`', 'Опорна декада', 'Типова нижня межа смартфона / щільна AP'],
          ['`13 dBm`', '`19.95 mW`', '`10 + 3` (`×2`)', 'Типовий збалансований EIRP офісної AP 2.4/5 GHz'],
          ['`14 dBm`', '`25.12 mW`', '`20 - 6` (`÷4`)', 'Ліміт ETSI 6 GHz VLP / SRD 5.8 GHz'],
          ['`17 dBm`', '`50.12 mW`', '`20 - 3` (`÷2`)', 'Типова середня AP 5 GHz / потужний ноутбук'],
          ['`20 dBm`', '`100.00 mW`', '`10 + 10` (`×10`)', 'Макс. EIRP ETSI EN 300 328 для 2.4 GHz'],
          ['`23 dBm`', '`199.53 mW`', '`20 + 3` (`×2`)', 'Макс. EIRP ETSI 5 GHz UNII-1/2A та 6 GHz LPI'],
          ['`30 dBm`', '`1000.00 mW`', '`0 + 30` (`×1000`)', 'Макс. EIRP ETSI 5 GHz UNII-2C (5470–5725) з TPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP не піднімає Tx-потужність вище рівня 4 (~11 dBm) після заміни омні-диполів на складські патч-антени 13 dBi',
          causes: [
            'Регуляторний механізм Catalyst 9800 обмежив кондуктивну потужність радіо, щоб сума `Tx + 13 dBi` не перевищувала ліміт EIRP домену (наприклад, 23 dBm у UNII-1).',
            'Неправильно введено підсилення зовнішньої антени (наприклад, подвоєно, бо CLI на певних моделях AP очікує крок `0.5 dBi`).'
          ],
          resolution: [
            'Звірте реальний datasheet антени у `dBi` та задокументоване затухання коаксіалу/джамперів у `dB`.',
            'Перевірте шкалу одиниць у довідці IOS-XE CLI (`?`) і переконайтеся, що ефективний EIRP відповідає регуляторним обмеженням, перш ніж підвищувати потужність.'
          ]
        },
        {
          symptom: 'Молодший інженер прогнозує, що підвищення Tx на `+3 dB` подвоїть радіус покриття у складському проході',
          causes: [
            'Переплутано лінійне подвоєння потужності (`+3 dB = ×2 mW`) із законом обернених квадратів для відстані (`+6 dB = ×2` відстані у вільному просторі; у приміщеннях ще більше при `n > 2`).'
          ],
          resolution: [
            'Перерахуйте за моделлю FSPL/log-distance (`10 × n × log10(d)`): у типовому захаращеному приміщенні (`n = 3`) подвоєння відстані потребує ~`+9 dB` запасу, а не `+3 dB`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між dB та dBm, і чи можна скласти два радіомодулі AP по 20 dBm, щоб отримати 40 dBm?',
          a: 'B1-B2: dBm — це абсолютна потужність відносно 1 mW, а dB — відносне співвідношення. Ні, два передавачі по 20 dBm НЕ дають 40 dBm. Детальніше рівня Senior: спершу переведіть у лінійні мілівати: `20 dBm = 100 mW`. Два некорельовані джерела по 100 mW дають `200 mW`, що відповідає `23 dBm` (+3 dB), тоді як 40 dBm — це `10 000 mW` (10 Вт!).',
          difficulty: 'Senior'
        },
        {
          q: 'Без калькулятора переведіть 26 dBm у мілівати за правилом 3 та 10.',
          a: 'B1-B2: Розкладіть 26 на десятки й трійки: `26 = 10 + 10 + 3 + 3`. Детальніше рівня Senior: `0 dBm (1 mW) -> +10 (10 mW) -> +10 (100 mW) -> +3 (200 mW) -> +3 (~400 mW)`. Точне значення: `10^2.6 = 398.1 mW` (похибка менше 0.5%).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому додавання патч-антени 9 dBi з втратами в кабелі LMR-400 у 3 dB змінює і дальність, і регуляторну відповідність?',
          a: 'B1-B2: Чисте підсилення становить `9 - 3 = +6 dB`, що посилює сигнал у головній пелюстці. Детальніше рівня Senior: `EIRP = Tx - 3 + 9 = Tx + 6 dB`. AP має знизити кондуктивну потужність Tx, якщо `Tx + 6` перевищує ліміт ETSI/FCC. Важливо, що підсилення антени пасивне і взаємне: воно покращує і переданий EIRP, *і* прийом слабких віддалених клієнтів (навіть після регуляторного обмеження Tx).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `dBd` іноді збиває з пантелику у застарілих специфікаціях RF?',
          a: 'B1-B2: `dBi` порівнюється з теоретичною ізотропною сферою, а `dBd` — з півхвильовим диполем. Детальніше рівня Senior: півхвильовий диполь уже має підсилення `2.15 dBi`, тому `dBi = dBd + 2.15`. Якщо трактувати антену `6 dBd` як `6 dBi`, EIRP занижується на `2.15 dB`, що загрожує невідповідністю нормам.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Усний та Python-аудит бюджету EIRP для 3 антен',
        objectives: [
          'Перевірити точність усних оцінок за правилом 3 та 10 у межах ±0.3 dB',
          'Розрахувати максимальну законну кондуктивну потужність радіо AP за нормами ETSI для зовнішніх антен'
        ],
        steps: [
          'Без калькулятора переведіть `14 dBm`, `17 dBm`, `23 dBm` і `27 dBm` у mW та звірте з Python `10**(dbm/10)`.',
          'Розрахуйте максимальну легальну Tx-потужність радіо для EU UNII-1 (ліміт `23 dBm` EIRP) із патчем `6 dBi`, джампером `1.5 dB` і грозозахистом `0.5 dB`.',
          'Обчисліть сумарний рівень завад трьох некорельованих джерел по `-80 dBm` у лінійних mW і переведіть назад у dBm.'
        ]
      }
    },
    {
      title: 'Arytmetyka mocy RF: dB vs dBm vs mW, reguła 3 i 10 oraz zgodność EIRP',
      designBrief:
        'Opanuj logarytmiczną arytmetykę mocy RF, aby w pamięci przeliczać mW na dBm, dokładnie wyznaczać EIRP z uwzględnieniem anten oraz zapobiegać nielegalnemu przekraczaniu mocy nadajnika w domenach regulacyjnych 2.4/5/6 GHz.',
      overview:
        'Inżynieria RF obejmuje **ponad 10 rzędów wielkości** — od nadajnika AP `100 mW` (`20 dBm`) po szum termiczny odbiornika `0.0000000001 mW` (`-100 dBm`). Notacja logarytmiczna zamienia mnożenie i dzielenie na proste dodawanie oraz odejmowanie. **dBm** oznacza *bezwzględną* moc odniesioną do `1 milliwatt` (`P(dBm) = 10 × log10(P_mW)`), natomiast **dB** jest *względnym* stosunkiem wzmocnienia lub tłumienia (nigdy nie dodawaj bezpośrednio `dBm + dBm`!).',
      keyConcepts: [
        {
          term: 'dBm (bezwzględne) vs dB (względne) vs dBi/dBd (zysk anteny)',
          detail: '`0 dBm = 1 mW`. Dodanie wzmacniacza `+6 dB` do radia `14 dBm` (`25 mW`) daje `20 dBm` (`100 mW`). Można obliczać `dBm + dB = dBm` lub `dBm - dBm = dB` (SNR/tłumienie toru), lecz nie wolno dodawać `dBm + dBm` w celu sumowania mocy. Zysk anteny wyraża się w `dBi` (względem źródła izotropowego) lub `dBd` (względem dipola półfalowego), gdzie `0 dBd ≈ 2.15 dBi`.'
        },
        {
          term: 'Reguła 3 i reguła 10 (szybkie szacowanie w pamięci)',
          detail: '`+3 dB ≈ ×2 mW`, `-3 dB ≈ ÷2 mW`, `+10 dB = ×10 mW`, `-10 dB = ÷10 mW`. Wartości można łączyć łańcuchowo: `14 dBm` = `10 dBm (10 mW) + 3 dB (×2) + 3 dB (×2) - 2 dB` ≈ `25 mW` (dokładnie: `25.12 mW`). Uwaga: `+3 dB` wynosi dokładnie `10^0.3 = 1.995` (nieco poniżej 2×), więc w długich łańcuchach narasta drobny błąd (~0.02 dB na krok).'
        },
        {
          term: 'EIRP (Equivalent Isotropically Radiated Power)',
          detail: '`EIRP (dBm) = Radio_Tx (dBm) - Cable_and_Connector_Loss (dB) + Antenna_Gain (dBi)`. Regulatorzy (ETSI, FCC) limitują EIRP, a nie wyłącznie moc wyjściową radia. Zastąpienie anteny dookólnej `3 dBi` kierunkowym patchem `13 dBi` bez redukcji mocy Tx dodaje `+10 dB` (10× większa moc wypromieniowana) i grozi naruszeniem prawa.'
        }
      ],
      architectureDetails: [
        'Nieliniowy błąd podwajania w projektach enterprise: zwiększenie mocy dwóch radii AP z `14 dBm` (`25 mW`) do `17 dBm` (`50 mW`) NIE podwaja promienia komórki; w wolnej przestrzeni (`20 × log10(d)`) podwojenie zasięgu wymaga `+6 dB`, więc `+3 dB` zwiększa dystans tylko o ~41% (`10^(3/20) = 1.41`).',
        'Sumowanie nieskorelowanych sygnałów RF: dwa równe źródła zakłóceń po `10 dBm` (`10 mW`) dają `20 mW = 13 dBm` (a NIE `20 dBm`!). Zawsze przeliczaj na liniowe `mW`, zsumuj i przelicz z powrotem przez `10 × log10()`.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przed wymianą anten zewnętrznych lub wpisaniem niestandardowego `antenna-gain` w profilu RF Catalyst 9800 albo na interfejsie AP zweryfikuj fizyczne straty kabli/złączy i limity EIRP dla kodu kraju. Zawyżenie tłumienia kabla lub zaniżenie zysku anteny może wywołać nielegalne emisje EIRP względem ETSI EN 300 328 / 301 893 / 303 687.',
        'Deterministyczne wycofanie: zapisz początkowy poziom `tx-power`, ustawienie `antenna-gain` i kod kraju z `show ap config general` przed edycją; w razie ostrzeżeń EIRP lub DFS natychmiast przywróć ustawienia przez `no ap dot11 5ghz txpower` albo bazowy RF tag.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja mocy Tx, EIRP i zysku anteny AP (Simulated)',
        'Skrypt offline do weryfikacji arytmetyki RF — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. CLI pokazuje efektywną moc Tx AP ograniczoną limitem kraju (np. 23 dBm EIRP w EU 5 GHz UNII-1); skrypt Python wypisuje `50 mW -> 16.99 dBm`, `EIRP -> 23.00 dBm (199.5 mW)` oraz `10 dBm + 10 dBm = 20.0 mW -> 13.01 dBm`.',
      comparisonTable: {
        title: 'Szybka tabela przeliczeń dBm ↔ mW (dokładne wartości vs reguła 3 i 10)',
        headers: ['Moc (dBm)', 'Dokładna moc (mW)', 'Wyprowadzenie regułą', 'Typowy kontekst enterprise'],
        rows: [
          ['`0 dBm`', '`1.00 mW`', 'Poziom odniesienia', 'Czujnik bardzo małej mocy / test lab'],
          ['`3 dBm`', '`2.00 mW`', '`0 + 3` (`×2`)', 'Bardzo gęsty IoT / krok minimalny'],
          ['`10 dBm`', '`10.00 mW`', 'Dekada odniesienia', 'Typowy dolny poziom smartfona / gęsty AP'],
          ['`13 dBm`', '`19.95 mW`', '`10 + 3` (`×2`)', 'Zrównoważony biurowy EIRP AP 2.4/5 GHz'],
          ['`14 dBm`', '`25.12 mW`', '`20 - 6` (`÷4`)', 'Limit ETSI 6 GHz VLP / SRD 5.8 GHz'],
          ['`17 dBm`', '`50.12 mW`', '`20 - 3` (`÷2`)', 'Średnia moc AP 5 GHz / mocny laptop'],
          ['`20 dBm`', '`100.00 mW`', '`10 + 10` (`×10`)', 'Maks. EIRP ETSI EN 300 328 dla 2.4 GHz'],
          ['`23 dBm`', '`199.53 mW`', '`20 + 3` (`×2`)', 'Maks. EIRP ETSI 5 GHz UNII-1/2A oraz 6 GHz LPI'],
          ['`30 dBm`', '`1000.00 mW`', '`0 + 30` (`×1000`)', 'Maks. EIRP ETSI 5 GHz UNII-2C (5470–5725) z TPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP nie chce nadawać powyżej poziomu mocy Tx 4 (~11 dBm) po wymianie dipoli dookólnych na magazynowe anteny patch 13 dBi',
          causes: [
            'Silnik regulacyjny Catalyst 9800 ograniczył moc przewodzoną radia tak, aby `Tx + 13 dBi` nie przekroczyło limitu EIRP domeny (np. 23 dBm w UNII-1).',
            'Błędnie wpisany zysk anteny zewnętrznej (np. podwojony, ponieważ CLI w części modeli AP wymaga jednostek `0.5 dBi`).'
          ],
          resolution: [
            'Zweryfikuj rzeczywisty zysk z karty katalogowej anteny w `dBi` i udokumentowane tłumienie kabli/złączy w `dB`.',
            'Sprawdź skalę jednostek w pomocy IOS-XE CLI (`?`) i potwierdź zgodność efektywnego EIRP z normą przed podniesieniem mocy.'
          ]
        },
        {
          symptom: 'Młodszy inżynier zakłada, że wzrost mocy Tx o `+3 dB` podwoi promień zasięgu w alejce magazynowej',
          causes: [
            'Pomylenie liniowego podwojenia mocy (`+3 dB = ×2 mW`) z tłumieniem odległościowym (`+6 dB = ×2` zasięgu w wolnej przestrzeni; jeszcze więcej wewnątrz budynków przy `n > 2`).'
          ],
          resolution: [
            'Przelicz zasięg modelem FSPL/log-distance (`10 × n × log10(d)`): w typowym wnętrzu (`n = 3`) podwojenie odległości wymaga ~`+9 dB` zapasu, a nie `+3 dB`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym różni się dB od dBm i czy można zsumować dwa radia AP po 20 dBm, uzyskując 40 dBm?',
          a: 'B1-B2: dBm jest mocą bezwzględną odniesioną do 1 mW, a dB to względny stosunek. Nie — dwa nadajniki po 20 dBm NIE dają 40 dBm. Szczegół Senior: najpierw przelicz na liniowe miliwaty: `20 dBm = 100 mW`. Dwa nieskorelowane źródła po 100 mW sumują się do `200 mW`, czyli `23 dBm` (+3 dB), podczas gdy 40 dBm to aż `10 000 mW` (10 W!).',
          difficulty: 'Senior'
        },
        {
          q: 'Bez kalkulatora przelicz 26 dBm na miliwaty za pomocą reguły 3 i 10.',
          a: 'B1-B2: Rozbij 26 na dziesiątki i trójki: `26 = 10 + 10 + 3 + 3`. Szczegół Senior: `0 dBm (1 mW) -> +10 (10 mW) -> +10 (100 mW) -> +3 (200 mW) -> +3 (~400 mW)`. Dokładny wynik wynosi `10^2.6 = 398.1 mW` (błąd poniżej 0.5%).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dodanie anteny patch 9 dBi ze stratą 3 dB na kablu LMR-400 wpływa jednocześnie na zasięg i zgodność regulacyjną?',
          a: 'B1-B2: Zysk netto wynosi `9 - 3 = +6 dB`, wzmacniając wiązkę główną. Szczegół Senior: `EIRP = Tx - 3 + 9 = Tx + 6 dB`. AP musi zmniejszyć moc przewodzoną Tx, gdy `Tx + 6` przekroczy limit ETSI/FCC. Kluczowe jest to, że zysk anteny jest pasywny i wzajemny — poprawia zarówno nadawany EIRP, *jak i* odbiór słabych dalekich klientów (nawet po redukcji Tx).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego jednostka `dBd` bywa myląca w starszych kartach katalogowych RF?',
          a: 'B1-B2: `dBi` odnosi się do teoretycznej kuli izotropowej, a `dBd` do dipola półfalowego. Szczegół Senior: Dipol półfalowy ma już zysk `2.15 dBi`, więc `dBi = dBd + 2.15`. Traktowanie anteny `6 dBd` jako `6 dBi` zaniża EIRP o `2.15 dB` i grozi niezgodnością z przepisami.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt budżetu EIRP w pamięci i Pythonie dla 3 anten',
        objectives: [
          'Zweryfikować szacunki reguły 3 i 10 z dokładnością ±0.3 dB',
          'Wyznaczyć maksymalną legalną moc przewodzoną radia AP według ETSI dla anten zewnętrznych'
        ],
        steps: [
          'Bez kalkulatora przelicz `14 dBm`, `17 dBm`, `23 dBm` i `27 dBm` na mW oraz porównaj z Pythonem `10**(dbm/10)`.',
          'Oblicz maksymalną legalną moc Tx dla EU UNII-1 (limit `23 dBm` EIRP) przy antenie patch `6 dBi`, jumperze `1.5 dB` i odgromniku `0.5 dB`.',
          'Wyznacz łączny poziom zakłóceń trzech nieskorelowanych źródeł `-80 dBm` w liniowych mW i przelicz z powrotem na dBm.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. wifi-rf-rssi-snr-noisefloor
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-rssi-snr-noisefloor',
    {
      title: 'Розбіжність RSSI між вендорами, тепловий шум, SNR та чутливість приймача',
      designBrief:
        'Відділяйте рівень прийнятого сигналу (RSSI) від співвідношення сигнал/шум (SNR), враховуйте вендорозалежні шкали RSSI в IEEE 802.11 та виводьте практичні пороги чутливості приймача з явними припущеннями щодо Noise Figure.',
      overview:
        'Сам по собі рівень сигналу **ніколи** не гарантує якості Wi-Fi: `-65 dBm` над шумом `-95 dBm` дає `30 dB SNR` (відмінно), а `-65 dBm` над шумом `-78 dBm` — лише `13 dB SNR` (ледь стабільно для низьких MCS!). До того ж стандарт IEEE 802.11 навмисно залишає **RSSI** некаліброваним вендорним цілим числом (0–255), тож корпоративні інструменти нормалізують показники у `dBm` по-різному залежно від драйвера чипсета.',
      keyConcepts: [
        {
          term: 'Відсутність універсального калібрування RSSI в IEEE 802.11',
          detail: 'Один вендор (наприклад, старіші Atheros/Intel) може повідомляти RSSI `0–60`, Cisco історично `0–100`, а macOS/Ekahau відображають значення напряму у `dBm` через таблиці чипсета (розбіжність `±3 до ±6 dB` між двома клієнтами поруч — це норма). Ніколи не порівнюйте сирі цілі значення RSSI різних вендорів без каліброваних адаптерів.'
        },
        {
          term: 'Тепловий рівень шуму (kTB) та Noise Figure приймача',
          detail: 'За кімнатної температури (`290 K`) спектральна густина теплового шуму дорівнює **`-174 dBm/Hz`**. Проінтегрований у каналі `20 MHz`: `-174 + 10×log10(20,000,000) ≈ -101 dBm`. Реальний кремній додає `5–8 dB` власного Noise Figure (NF), формуючи тихий практичний рівень близько `-93 до -96 dBm` до впливу зовнішніх RF-завад.'
        },
        {
          term: 'SNR проти SINR і чутливість приймача',
          detail: 'SNR = `Signal (dBm) - Noise (dBm)`. У щільних корпоративних мережах демодуляцію визначає **SINR** (`Signal - (Noise + Co/Adjacent Interference)`). Чутливість приймача — це мінімальний рівень у `dBm` для утримання заданого відсотка помилок (зазвичай 10% PER для OFDM/HT/VHT/HE кадрів) на певному MCS: вищі порядки QAM вимагають помітно більшого запасу SINR.'
        }
      ],
      architectureDetails: [
        'Пастка рівня шуму під час розширення каналів: кожне подвоєння ширини каналу піднімає інтегрований тепловий шум на **`+3.01 dB`** (`-101 dBm` @ 20 MHz → `-98` @ 40 → `-95` @ 80 → `-92` @ 160 → `-89` @ 320 MHz) ще до врахування локальних завад.',
        'Застереження щодо припущень: орієнтири на кшталт «`-67 dBm` / `25 dB SNR` для голосу» передбачають конкретний NF чипсета, тихий шум (~`-92 dBm`), мінімальні завади multipath/CCI та прийнятні ретраї — це **проєктні цілі**, а НЕ універсальні фізичні гарантії.',
        'Передумова та попередження про ризик: не оцінюйте стан майданчика лише за шкалою RSSI одного ноутбука або показником uplink RSSI на AP; точки доступу мають іншу чутливість прийому та рознесення антен, ніж сканери чи смартфони.',
        'Детермінований відкат: перед налаштуванням порогів чутливості прийому AP (наприклад, RX-SOP на Catalyst 9800 для відсікання далеких клієнтів) зафіксуйте базові лічильники роумінгу й відключень; відкотіть командою `no rx-sop threshold` у RF-профілі, якщо IoT чи граничні пристрої втратять асоціацію.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка RSSI, SNR клієнта та шуму AP (Simulated)',
        'Перевірка теплового шуму залежно від ширини каналу — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show wireless client ... detail` показує uplink RSSI/SNR з боку AP (приклад: `-64 dBm` RSSI, `28 dB` SNR, що вказує на ~`-92 dBm` шум). Вивід Python підтверджує `-100.99 dBm` ідеально / `-93.99 dBm` практично на 20 MHz зі зростанням `+3.01 dB` на кожне подвоєння до `-88.95 dBm` ідеально / `-81.95 dBm` практично на 320 MHz.',
      comparisonTable: {
        title: 'Ілюстративний контекст чутливості приймача та SNR (20 MHz, припущення вказані)',
        headers: ['Метрика / Проєктна ціль', 'Орієнтовний діапазон*', 'Ключове припущення / Обмеження'],
        rows: [
          ['Тепловий шум (20 MHz)', '`-101 dBm` (ідеал) / `-92 до -95 dBm` (реал)', '290 K, `5–8 dB` RX noise figure, нульові зовнішні завади'],
          ['Базове виявлення / найнижча швидкість (6 Mbps)', '`-82 dBm` мін. чутливість (IEEE spec)', 'Реальні корпоративні чипсети часто досягають `-90 до -94 dBm`'],
          ['Голос / чутливий до затримки трафік', '`-65 до -67 dBm`, `≥25 dB` SNR', 'Орієнтир для типового шумного офісу; перевірте активним VoIP-тестом'],
          ['1024-QAM (HE MCS 10–11)', '`-52 до -58 dBm`, `≥32–37 dB` SNR', 'Потребує чистого SINR, низького EVM і помірного multipath'],
          ['4096-QAM (EHT MCS 12–13, Wi-Fi 7)', '`-45 до -52 dBm`, `≥40–45 dB` SNR', 'Мала дистанція біля AP; чутливо до фазового шуму та ACI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти бачать сильний сигнал `-62 dBm`, але мають великі втрати пакетів і падіння MCS до 6–12 Mbps',
          causes: [
            'Підвищений рівень шуму (`-78 dBm` або гірше від не-Wi-Fi завади), що стискає SNR до `~16 dB`.',
            'Висока міжканальна конкуренція або колізії прихованих вузлів, які знижують ефективний **SINR** без підняття теплового шуму.'
          ],
          resolution: [
            'Перевірте метрики шуму/інтерференції в `show ap ... auto-rf` та виконайте захоплення аналізатором спектра на проблемному каналі.',
            'Оцініть SINR активним тестом пропускної здатності та аналізом ретраїв (`dot11 retry`), а не лише за шкалою RSSI.'
          ]
        },
        {
          symptom: 'CLI контролера показує uplink клієнта `-63 dBm`, тоді як ноутбук користувача звітує `-74 dBm`',
          causes: [
            'Асиметрія Tx-потужності AP і клієнта (AP передає голосніше) або зміщення шкали RSSI вендора `±4–6 dB` плюс різна антенна диверсифікація.'
          ],
          resolution: [
            'Порівняйте Tx-потужність AP із типовим Tx клієнта (`11–15 dBm` у терміналів) і перевірте downlink каліброваним двомодульним адаптером обстеження.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два телефони на одному столі можуть показувати різницю рівня сигналу у 6 dB?',
          a: 'B1-B2: Різні антени та чипсети по-різному вимірюють RSSI. Детальніше рівня Senior: IEEE 802.11 не стандартизує жорстке перетворення `dBm` у RSSI (`0–255` шкала вендора). Різниця у внутрішньому підсиленні антен, компонуванні PCB, екрануванні тілом та алгоритмах усереднення драйвера зазвичай дає розкид `3–6 dB`.',
          difficulty: 'Senior'
        },
        {
          q: 'Обчисліть теоретичний тепловий шум каналу Wi-Fi шириною 20 MHz і поясніть, чому реальні AP вимірюють ~-92 dBm.',
          a: 'B1-B2: Тепловий шум зростає разом із шириною смуги та температурою. Детальніше рівня Senior: `kTB = -174 dBm/Hz + 10×log10(20×10^6 Hz) ≈ -101 dBm`. Реальні LNA, змішувачі та квантування АЦП додають `5–8 dB` Noise Figure плюс фонове RF-випромінювання, тому тихий практичний рівень становить `-92 до -95 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між SNR і SINR на переповненому стадіоні чи складі?',
          a: 'B1-B2: SNR порівнює сигнал із фоновим шумом, а SINR враховує також завади від інших пристроїв. Детальніше рівня Senior: на стадіоні без мікрохвильовок тепловий шум може бути тихим `-92 dBm` (чудовий SNR на папері), проте SINR жахливим через накладання сусідніх каналів і коканальні передачі, що погіршують EVM демодуляції.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому значення RSSI з `show wireless client detail` на AP недостатньо для сертифікації покриття VoWi-Fi?',
          a: 'B1-B2: Воно показує лише, наскільки добре AP чує клієнта, а не навпаки. Детальніше рівня Senior: двосторонню симетрію не гарантовано — якщо AP має вищу Tx-потужність або кращу чутливість прийому (`MRC`), uplink виглядає відмінно, тоді як телефон може потерпати на downlink (або навпаки в енергоощадних смартфонах).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрізнення шумообмежених та завадообмежених відмов комірки',
        objectives: [
          'Відокремити тепловий поріг kTB від реального рівня шуму',
          'Зафіксувати розкид RSSI між вендорами під час обходу'
        ],
        steps: [
          'Запустіть Python-скрипт `kTB` для 20/40/80/160/320 MHz і занотуйте крок `+3 dB` на кожне подвоєння.',
          'Порівняйте два клієнтські адаптери (наприклад, ноутбук і телефон) в одній кімнаті навпроти AP та задокументуйте різницю в dB.',
          'Складіть матрицю рішень, коли `-65 dBm` дає `27 dB` SNR (придатно для HE MCS 7–8) проти `14 dB` SNR (деградація).'
        ]
      }
    },
    {
      title: 'Różnice RSSI między dostawcami, szum termiczny, SNR i czułość odbiornika',
      designBrief:
        'Oddziel siłę odbieranego sygnału (RSSI) od stosunku sygnału do szumu (SNR), uwzględnij zależne od producenta skale RSSI w IEEE 802.11 oraz wyprowadź praktyczne progi czułości odbiornika z jawnymi założeniami Noise Figure.',
      overview:
        'Sama siła sygnału **nigdy** nie gwarantuje jakości Wi-Fi: `-65 dBm` przy szumie `-95 dBm` daje `30 dB SNR` (bardzo dobrze), podczas gdy `-65 dBm` przy szumie `-78 dBm` oznacza tylko `13 dB SNR` (ledwie stabilne dla niskich MCS!). Co więcej, standard IEEE 802.11 celowo pozostawia **RSSI** jako nieskalibrowaną liczbę całkowitą producenta (0–255), przez co narzędzia różnie przeliczają odczyty na `dBm`.',
      keyConcepts: [
        {
          term: 'Brak uniwersalnej kalibracji RSSI w IEEE 802.11',
          detail: 'Jeden producent (np. starsze układy Atheros/Intel) raportuje RSSI `0–60`, Cisco historycznie `0–100`, a macOS/Ekahau mapują bezpośrednio na `dBm` tabelami chipsetu (różnica `±3 do ±6 dB` między dwoma klientami obok siebie jest normalna). Nigdy nie porównuj surowych liczb RSSI różnych producentów bez kalibrowanych adapterów pomiarowych.'
        },
        {
          term: 'Poziom szumu termicznego (kTB) i Noise Figure odbiornika',
          detail: 'W temperaturze pokojowej (`290 K`) gęstość widmowa szumu termicznego wynosi **`-174 dBm/Hz`**. W kanale `20 MHz`: `-174 + 10×log10(20,000,000) ≈ -101 dBm`. Rzeczywiste układy radiowe dokładają `5–8 dB` Noise Figure (NF), dając cichy praktyczny poziom około `-93 do -96 dBm` przed uwzględnieniem zakłóceń zewnętrznych.'
        },
        {
          term: 'SNR vs SINR oraz czułość odbiornika',
          detail: 'SNR = `Signal (dBm) - Noise (dBm)`. W gęstych sieciach korporacyjnych o demodulacji decyduje **SINR** (`Signal - (Noise + Co/Adjacent Interference)`). Czułość odbiornika to minimalny poziom w `dBm` zapewniający określony współczynnik błędów (zwykle 10% PER dla ramek OFDM/HT/VHT/HE) przy danym MCS — wyższe QAM wymagają znacznie wyższego marginesu SINR.'
        }
      ],
      architectureDetails: [
        'Pułapka szumu przy poszerzaniu kanałów: każde podwojenie szerokości kanału podnosi zintegrowany szum termiczny o **`+3.01 dB`** (`-101 dBm` @ 20 MHz → `-98` @ 40 → `-95` @ 80 → `-92` @ 160 → `-89` @ 320 MHz) jeszcze przed dodaniem lokalnych interferencji.',
        'Zastrzeżenie dotyczące założeń: reguły w rodzaju „`-67 dBm` / `25 dB SNR` dla głosu” zakładają określony NF chipsetu, niski szum (~`-92 dBm`), minimalne multipath/CCI i akceptowalne retransmisje — to **cele projektowe**, a NIE uniwersalne gwarancje fizyczne.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nie oceniaj kondycji obiektu wyłącznie na podstawie wskaźnika RSSI jednego laptopa albo uplink RSSI widzianego przez AP; punkty dostępowe mają inną czułość odbioru i dywersyfikację anten niż skanery czy smartfony.',
        'Deterministyczne wycofanie: przed regulacją progów czułości odbioru AP (np. RX-SOP na Catalyst 9800 w celu odrzucania odległych klientów) zanotuj bazowe liczniki roamingu i rozłączeń; wycofaj przez `no rx-sop threshold` w profilu RF, jeśli urządzenia IoT lub brzegowe utracą asocjację.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja RSSI, SNR klienta i poziomu szumu AP (Simulated)',
        'Weryfikacja szumu termicznego względem szerokości kanału — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show wireless client ... detail` raportuje uplink RSSI/SNR po stronie AP (przykład: `-64 dBm` RSSI, `28 dB` SNR, czyli ~`-92 dBm` szumu). Python potwierdza `-100.99 dBm` idealnie / `-93.99 dBm` praktycznie dla 20 MHz oraz wzrost o `+3.01 dB` na podwojenie aż do `-88.95 dBm` idealnie / `-81.95 dBm` praktycznie dla 320 MHz.',
      comparisonTable: {
        title: 'Przykładowa czułość odbiornika i wymagania SNR (20 MHz, jawne założenia)',
        headers: ['Metryka / Cel projektowy', 'Orientacyjny zakres*', 'Kluczowe założenie / Ograniczenie'],
        rows: [
          ['Szum termiczny (20 MHz)', '`-101 dBm` (ideał) / `-92 do -95 dBm` (real)', '290 K, `5–8 dB` RX noise figure, brak zakłóceń zewnętrznych'],
          ['Wykrywanie / najniższa stawka (6 Mbps)', '`-82 dBm` min. czułość (IEEE spec)', 'Współczesne chipsety osiągają często `-90 do -94 dBm`'],
          ['Głos / ruch wrażliwy na opóźnienia', '`-65 do -67 dBm`, `≥25 dB` SNR', 'Wskazówka dla typowego biura; potwierdź testem VoIP'],
          ['1024-QAM (HE MCS 10–11)', '`-52 do -58 dBm`, `≥32–37 dB` SNR', 'Wymaga czystego SINR, niskiego EVM i łagodnego multipath'],
          ['4096-QAM (EHT MCS 12–13, Wi-Fi 7)', '`-45 do -52 dBm`, `≥40–45 dB` SNR', 'Krótki dystans przy AP; wrażliwe na szum fazowy i ACI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci widzą silny sygnał `-62 dBm`, lecz doświadczają dużych strat pakietów i spadku MCS do 6–12 Mbps',
          causes: [
            'Podwyższony poziom szumu (`-78 dBm` lub wyższy od zakłóceń spoza Wi-Fi), redukujący SNR do `~16 dB`.',
            'Wysoka rywalizacja wspólnokanałowa / kolizje ukrytych węzłów obniżające efektywny **SINR** bez podnoszenia szumu termicznego.'
          ],
          resolution: [
            'Sprawdź metryki szumu i zakłóceń w `show ap ... auto-rf` i wykonaj analizę widma na obciążonym kanale.',
            'Oceń SINR aktywnym testem przepustowości oraz licznikiem retransmisji (`dot11 retry`), zamiast ufać paskom RSSI.'
          ]
        },
        {
          symptom: 'CLI kontrolera pokazuje uplink klienta `-63 dBm`, a laptop użytkownika raportuje `-74 dBm`',
          causes: [
            'Asymetria mocy Tx między AP i klientem (AP nadaje głośniej) lub przesunięcie skali RSSI producenta `±4–6 dB` oraz różnica w dywersyfikacji anten.'
          ],
          resolution: [
            'Porównaj moc Tx AP z typowym nadajnikiem klienta (`11–15 dBm` dla terminali) i sprawdź downlink skalibrowanym adapterem pomiarowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa telefony leżące na tym samym biurku potrafią pokazywać sygnał różniący się o 6 dB?',
          a: 'B1-B2: Różne anteny i chipsety inaczej mierzą RSSI. Szczegół Senior: IEEE 802.11 nie narzuca skalibrowanego mapowania `dBm` na RSSI (skala producenta `0–255`). Różnice zysku anten wewnętrznych, układu PCB, tłumienia ciała i uśredniania w sterowniku regularnie dają `3–6 dB` rozbieżności.',
          difficulty: 'Senior'
        },
        {
          q: 'Oblicz teoretyczny szum termiczny kanału Wi-Fi 20 MHz i wyjaśnij, czemu rzeczywiste AP pokazują ~-92 dBm.',
          a: 'B1-B2: Szum termiczny rośnie wraz z pasmem i temperaturą. Szczegół Senior: `kTB = -174 dBm/Hz + 10×log10(20×10^6 Hz) ≈ -101 dBm`. Rzeczywiste stopnie wejściowe LNA, mieszacze i kwantyzacja ADC dodają `5–8 dB` Noise Figure oraz tło RF, dając praktyczne `~-92 do -95 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym różni się SNR od SINR na zatłoczonym stadionie lub w magazynie?',
          a: 'B1-B2: SNR porównuje sygnał do szumu tła, a SINR obejmuje też zakłócenia od innych urządzeń. Szczegół Senior: stadion bez kuchenek mikrofalowych może mieć cichy szum `-92 dBm` (świetny SNR na papierze), ale fatalny SINR przez przecieki z kanałów sąsiednich i transmisje wspólnokanałowe psujące EVM.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego samo `show wireless client detail` po stronie AP nie wystarcza do certyfikacji zasięgu VoWi-Fi?',
          a: 'B1-B2: Pokazuje tylko, jak dobrze AP słyszy klienta, a nie odwrotnie. Szczegół Senior: dwukierunkowa symetria łącza nie jest gwarantowana — przy wyższej mocy Tx AP lub lepszej czułości (`MRC`) uplink wygląda dobrze, podczas gdy telefon może mieć problem na downlinku (lub odwrotnie przy oszczędzaniu baterii smartfonów).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozróżnianie awarii ograniczonych szumem od ograniczonych zakłóceniami',
        objectives: [
          'Oddzielić teoretyczny próg kTB od rzeczywistego poziomu szumu',
          'Zidentyfikować różnice RSSI producentów podczas spaceru testowego'
        ],
        steps: [
          'Uruchom skrypt Pythona `kTB` dla 20/40/80/160/320 MHz i zapisz krok `+3 dB` na każde podwojenie.',
          'Porównaj dwa adaptery klienckie (np. laptop i telefon) w tym samym pomieszczeniu naprzeciwko AP i zapisz różnicę w dB.',
          'Zbuduj macierz decyzji pokazującą, kiedy `-65 dBm` daje `27 dB` SNR (dobre dla HE MCS 7–8) względem `14 dB` SNR (degradacja).'
        ]
      }
    }
  );

  // =========================================================================
  // 3. wifi-rf-fspl-link-budget
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-fspl-link-budget',
    {
      title: 'Втрати у вільному просторі (FSPL), пасивні втрати та двосторонній бюджет лінії',
      designBrief:
        'Обчислюйте точний FSPL для 2.4/5/6 GHz, віднімайте пасивні втрати в коаксіалі, розʼємах і грозозахисті та розвʼязуйте двосторонній бюджет AP↔клієнт, щоб виявляти проєкти з дефіцитом uplink ще до монтажу.',
      overview:
        'Кожна бездротова лінія підпорядковується **збереженню dB**: прийнята потужність дорівнює `Tx Power - Tx Losses + Tx Antenna Gain - Path Loss + Rx Antenna Gain - Rx Losses`. У вільному просторі (`FSPL`) затухання зростає з **відстанню** та **частотою** (`+6 dB` на подвоєння відстані, `+6.7 dB` при переході з `2.4 GHz` на `5.2 GHz` і ще `+1.4 dB` до `6.1 GHz`). Wi-Fi є **напівдуплексним і двостороннім** — якщо AP «кричить» на `23 dBm`, а сканер відповідає на `11 dBm`, лінія спершу рветься саме на uplink.',
      keyConcepts: [
        {
          term: 'Формула FSPL та штраф за частоту',
          detail: 'Метрична форма метри/MHz: **`FSPL (dB) = 20×log10(d_m) + 20×log10(f_MHz) - 27.55`**. Форма кілометри/MHz: `32.45 + 20×log10(d_km) + 20×log10(f_MHz)`. На відстані `10 m`: `2400 MHz = 60.05 dB`, `5200 MHz = 66.77 dB` (`+6.7 dB`), `6100 MHz = 68.16 dB` (`+8.1 dB` відносно 2.4 GHz).'
        },
        {
          term: 'Пасивні втрати тракту (коаксіал, джампери, конектори, грозозахист)',
          detail: 'На 5 GHz тонкий `RG-58` або `LMR-195` втрачає `~0.8–1.0 dB/m`, а `LMR-400` — `~0.3 dB/m`. Додайте `~0.25–0.5 dB` на кожен RF-розʼєм і `~0.5–1.0 dB` на грозозахист. Тримайте RF-джампери короткими — розміщуйте AP біля антени (тягніть Ethernet/PoE замість коаксіалу!).'
        },
        {
          term: 'Запас роботи системи (SOM / Fade Margin)',
          detail: '`SOM = Calculated_Rx (dBm) - Target_Rx_Sensitivity (dBm)`. Зовнішні PtP-лінки зазвичай закладають запас `15–20 dB` на дощ, листя та рефракцію; складські проєкти додають запас `3–10 dB` на навантажувачі, зміну товару та затінення тілом людини.'
        }
      ],
      architectureDetails: [
        'Нюанс взаємності: у системі з фіксованою зовнішньою антеною її підсилення допомагає **обидвом** напрямкам — downlink Tx (`EIRP`) та uplink Rx (зібрана енергія). Навіть коли регулятор змушує AP знизити Tx для соблюдения EIRP, AP зберігає повну перевагу підсилення на **прийомі** слабких сканерів!',
        'Математика двосторонньої асиметрії: нехай AP `EIRP = 20 dBm`, клієнт `Rx = 0 dBi`, клієнт `Tx = 11 dBm`, AP `Rx gain = 4 dBi` (без втрат). Downlink має сумарний запуск `20 + 0 = 20 dBm`, uplink — `11 + 4 = 15 dBm`: асиметрія **`5 dB`**. Завжди проєктуйте під **слабший** напрямок (майже завжди uplink).',
        'Передумова та попередження про ризик: ніколи не підставляйте чистий FSPL у специфікацію складу чи лікарні так, ніби стіни, стелажі й перекриття — вакуум. Використовуйте FSPL виключно як *нижню базову межу* перед додаванням затухання матеріалів і запасу на завмирання.',
        'Детермінований відкат: задокументуйте таблицю бюджету лінії (модель AP, SKU антени, довжина джампера, домен) до закупівлі кабелю; якщо реальний RSSI після монтажу нижчий більш ніж на 6 dB, перевірте момент затяжки розʼємів, вологу та втрати пігтейла перед заміною радіо.'
      ],
      cliTitles: [
        'Калькулятор двостороннього бюджету AP↔клієнт — Python 3.15 (Simulated)',
        'Catalyst 9800 IOS-XE 17.15 — Аудит односторонніх / асиметричних проблем потужності (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python виводить `FSPL(25m, 5.2GHz) = 74.73 dB`, `DL Rx=-55.73 dBm (Margin vs -67: +11.27 dB)` та `UL Rx=-58.73 dBm (Margin vs -67: +8.27 dB)` — uplink на `3 dB` слабший ще *до* додаткового затухання від стелажів.',
      comparisonTable: {
        title: 'Довідкові значення FSPL у корпоративних діапазонах Wi-Fi (лише вільний простір)',
        headers: ['Відстань', '2.4 GHz (2437 MHz)', '5 GHz (5200 MHz)', '6 GHz (6115 MHz)', 'Різниця (6 GHz vs 2.4 GHz)'],
        rows: [
          ['`1 m`', '`40.19 dB`', '`46.77 dB`', '`48.18 dB`', '`+7.99 dB`'],
          ['`5 m`', '`54.17 dB`', '`60.75 dB`', '`62.16 dB`', '`+7.99 dB`'],
          ['`10 m`', '`60.19 dB`', '`66.77 dB`', '`68.18 dB`', '`+7.99 dB`'],
          ['`25 m`', '`68.15 dB`', '`74.73 dB`', '`76.14 dB`', '`+7.99 dB`'],
          ['`50 m`', '`74.17 dB`', '`80.75 dB`', '`82.16 dB`', '`+7.99 dB`'],
          ['`100 m`', '`80.19 dB`', '`86.77 dB`', '`88.18 dB`', '`+7.99 dB`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішній міст PtP показує сигнал на 15 dB нижчий, ніж прогнозував калькулятор вендора',
          causes: [
            'Недооцінено затухання кабелю на 5 GHz (монтажник використав `RG-58` або додав невраховані 10 m коаксіалу).',
            'Волога в розʼємах, недотягнутий конектор N-type або перекриття зони Френеля, що додає дифракційні втрати.'
          ],
          resolution: [
            'Замініть коаксіал на короткий `LMR-400`/`600` (або змонтуйте AP просто за антеною), перевірте герметизацію та чистоту прямої видимості й зони Френеля.'
          ]
        },
        {
          symptom: 'Клієнти на відкритому майданчику за 25 m підключаються з 3 поділками Wi-Fi, але отримують таймаути DHCP/TCP',
          causes: [
            'Маяки AP на downlink (низька обовʼязкова швидкість + висока Tx-потужність) легко досягають клієнта, тоді як uplink ACK/DHCP пакети клієнта (`11 dBm`) падають нижче чутливості AP або потопають у ретраях.'
          ],
          resolution: [
            'Знизьте Tx-потужність AP для вирівнювання краю комірки з реальною потужністю клієнтів (`11–14 dBm`) і перевірте uplink SNR у `show wireless client detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 5 GHz «бʼє на меншу відстань» ніж 2.4 GHz навіть у порожньому вакуумі?',
          a: 'B1-B2: Вищі частоти мають меншу ефективну площу захоплення антени з одиничним підсиленням. Детальніше рівня Principal: у формулі FSPL (`20×log10(f)`) перехід із `2437 MHz` до `5200 MHz` додає `~6.6 dB` втрат не тому, що повітря сильніше поглинає хвилі, а тому, що ефективна апертура ізотропної антени пропорційна `λ²` (коротша довжина хвилі = менше захопленої енергії).',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо у бюджеті лінії окремо рахувати AP→Client і Client→AP?',
          a: 'B1-B2: Wi-Fi працює у два боки, і клієнти зазвичай слабші за AP. Детальніше рівня Senior: AP може випромінювати `17–23 dBm`, а смартфони чи сканери — `10–14 dBm` із малими антенами. Аналіз лише downlink приховує втрати кадрів uplink, збої TCP ACK та односторонній звук VoIP.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо антена висить за 15 метрів від шафи IDF, тягнути коаксіал чи Cat6A PoE?',
          a: 'B1-B2: Тягніть Cat6A PoE і ставте AP біля антени. Детальніше рівня Senior: навіть `LMR-400` втрачає `~4.5–5 dB` на `15 m` на 5 GHz (дві третини потужності Tx ідуть у тепло!) та погіршує чутливість Rx. Ethernet до `100 m` передає цифрові кадри з нульовими RF-втратами в dB.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому європейський 6 GHz LPI (~8 dB більше FSPL проти 2.4 GHz) часто розгортають 1:1 на сучасній сітці AP 5 GHz?',
          a: 'B1-B2: Різниця FSPL між 6 GHz і 5 GHz становить лише `~1.4 dB`. Детальніше рівня Principal: `20×log10(6115/5200) = +1.41 dB` у вільному просторі. У щільному проєкті 5 GHz (`-65 до -67 dBm`) запас дозволяє поглинути різницю `1.4–3 dB`, хоча сильніше затухання цегли/гіпсокартону (`+2 до +4 dB`) потрібно перевірити обстеженням перед обіцянкою паритету 1:1.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудувати двосторонню таблицю бюджету лінії 2.4 / 5 / 6 GHz',
        objectives: [
          'Точно оцінити пасивні втрати',
          'Знайти відстані асиметричної відмови'
        ],
        steps: [
          'Розширте Python-скрипт для порівняння `10 m` коаксіалу (`LMR-400`, `~0.3 dB/m @ 5 GHz`) із джампером `1 m` (`~0.5 dB`) та `2 × 0.3 dB` на конекторах.',
          'Знайдіть максимальну відстань у вільному просторі, де IoT-мітка `12 dBm` утримує `≥ -70 dBm` uplink на антені AP `4 dBi`, порівняно з downlink AP `17 dBm`.',
          'Додайте `+12 dB` затухання стін (2 гіпсокартонні перегородки + 1 low-E скло) та зафіксуйте, як падає максимальний радіус.'
        ]
      }
    },
    {
      title: 'Tłumienie w wolnej przestrzeni (FSPL), straty pasywne i dwukierunkowe budżety łączy',
      designBrief:
        'Obliczaj dokładny FSPL dla 2.4/5/6 GHz, odejmuj pasywne straty kabli, złączy i odgromników oraz rozwiązuj dwukierunkowe budżety AP↔klient, aby wychwycić projekty z głodnym uplinkiem przed montażem.',
      overview:
        'Każde łącze radiowe podlega **prawu zachowania dB**: moc odebrana wynosi `Tx Power - Tx Losses + Tx Antenna Gain - Path Loss + Rx Antenna Gain - Rx Losses`. W wolnej przestrzeni (`FSPL`) tłumienie rośnie wraz z **odległością** i **częstotliwością** (`+6 dB` na podwojenie dystansu, `+6.7 dB` między `2.4 GHz` a `5.2 GHz` oraz kolejne `+1.4 dB` do `6.1 GHz`). Wi-Fi jest **półdupleksowe i dwukierunkowe** — gdy AP „krzyczy” z mocą `23 dBm`, a skaner odpowiada `11 dBm`, łącze zrywa się najpierw w kierunku uplink.',
      keyConcepts: [
        {
          term: 'Wzór FSPL i kara częstotliwościowa',
          detail: 'Postać metryczna metry/MHz: **`FSPL (dB) = 20×log10(d_m) + 20×log10(f_MHz) - 27.55`**. Postać kilometry/MHz: `32.45 + 20×log10(d_km) + 20×log10(f_MHz)`. Na dystansie `10 m`: `2400 MHz = 60.05 dB`, `5200 MHz = 66.77 dB` (`+6.7 dB`), `6100 MHz = 68.16 dB` (`+8.1 dB` vs 2.4 GHz).'
        },
        {
          term: 'Straty toru pasywnego (kabel koncentryczny, jumpery, złącza, odgromniki)',
          detail: 'Na 5 GHz cienki `RG-58` lub `LMR-195` traci `~0.8–1.0 dB/m`, natomiast `LMR-400` traci `~0.3 dB/m`. Dolicz `~0.25–0.5 dB` na złącze RF i `~0.5–1.0 dB` na odgromnik. Trzymaj jumpery RF krótkie — montuj AP blisko anteny (prowadź Ethernet/PoE zamiast koncentryka!).'
        },
        {
          term: 'Margines pracy systemu (SOM / Fade Margin)',
          detail: '`SOM = Calculated_Rx (dBm) - Target_Rx_Sensitivity (dBm)`. Zewnętrzne mosty PtP zwykle przyjmują `15–20 dB` marginesu na deszcz, liście i ugięcia; projekty magazynowe dokładają `3–10 dB` na wózki widłowe, zmiany towaru i tłumienie ciałem człowieka.'
        }
      ],
      architectureDetails: [
        'Niuans wzajemności: w stałym systemie z anteną zewnętrzną jej zysk zwiększa **zarówno** downlink Tx (`EIRP`), jak i uplink Rx (zbieraną energię). Gdy przepisy wymuszają obniżenie Tx dla zachowania EIRP, AP nadal zachowuje pełną przewagę zysku w **odbiorze** słabych terminali!',
        'Matematyka asymetrii dwukierunkowej: przyjmijmy AP `EIRP = 20 dBm`, klient `Rx = 0 dBi`, klient `Tx = 11 dBm`, AP `Rx gain = 4 dBi` (bez strat). Downlink ma budżet startowy `20 + 0 = 20 dBm`, a uplink `11 + 4 = 15 dBm` — **`5 dB` asymetrii**. Zawsze projektuj pod **słabszy** kierunek (prawie zawsze uplink).',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie wstawiaj czystego FSPL do kosztorysu magazynu czy szpitala tak, jakby ściany, regały i stropy były próżnią. Traktuj FSPL wyłącznie jako *dolną granicę odniesienia* przed dodaniem tłumienia materiałów i marginesu na zaniki.',
        'Deterministyczne wycofanie: zapisz arkusz budżetu łącza (model AP, SKU anteny, długość jumpera, domena regulacyjna) przed zakupem kabli; jeśli rzeczywisty RSSI po instalacji jest słabszy o ponad 6 dB, sprawdź moment dokręcenia złączy, wilgoć i straty pigtaila przed wymianą radia.'
      ],
      cliTitles: [
        'Kalkulator dwukierunkowego budżetu łącza AP↔klient — Python 3.15 (Simulated)',
        'Catalyst 9800 IOS-XE 17.15 — Audyt jednokierunkowych / asymetrycznych problemów mocy (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python wypisuje `FSPL(25m, 5.2GHz) = 74.73 dB`, `DL Rx=-55.73 dBm (Margin vs -67: +11.27 dB)` oraz `UL Rx=-58.73 dBm (Margin vs -67: +8.27 dB)` — uplink jest o `3 dB` słabszy jeszcze *przed* dodatkowym tłumieniem regałów.',
      comparisonTable: {
        title: 'Wartości referencyjne FSPL dla pasm enterprise Wi-Fi (tylko wolna przestrzeń)',
        headers: ['Dystans', '2.4 GHz (2437 MHz)', '5 GHz (5200 MHz)', '6 GHz (6115 MHz)', 'Delta (6 GHz vs 2.4 GHz)'],
        rows: [
          ['`1 m`', '`40.19 dB`', '`46.77 dB`', '`48.18 dB`', '`+7.99 dB`'],
          ['`5 m`', '`54.17 dB`', '`60.75 dB`', '`62.16 dB`', '`+7.99 dB`'],
          ['`10 m`', '`60.19 dB`', '`66.77 dB`', '`68.18 dB`', '`+7.99 dB`'],
          ['`25 m`', '`68.15 dB`', '`74.73 dB`', '`76.14 dB`', '`+7.99 dB`'],
          ['`50 m`', '`74.17 dB`', '`80.75 dB`', '`82.16 dB`', '`+7.99 dB`'],
          ['`100 m`', '`80.19 dB`', '`86.77 dB`', '`88.18 dB`', '`+7.99 dB`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzny most PtP osiąga sygnał o 15 dB gorszy niż przewidywał kalkulator producenta',
          causes: [
            'Niedoszacowano tłumienia kabla na 5 GHz (instalator użył `RG-58` albo dołożył nieprzewidziane 10 m przewodu).',
            'Wilgoć w złączu, niedokręcone złącze typu N lub naruszenie strefy Fresnela powodujące straty dyfrakcyjne.'
          ],
          resolution: [
            'Wymień kabel na krótki `LMR-400`/`600` (lub zamontuj AP tuż przy antenie), sprawdź uszczelnienie oraz widoczność optyczną i prześwit strefy Fresnela.'
          ]
        },
        {
          symptom: 'Klienci na placu w odległości 25 m łączą się z 3 kreskami Wi-Fi, lecz mają timeouty DHCP/TCP',
          causes: [
            'Beacony AP w downlinku (niska stawka obowiązkowa + wysoka moc Tx) łatwo docierają do klienta, podczas gdy uplinkowe ramki ACK/DHCP klienta (`11 dBm`) spadają poniżej czułości AP lub giną w retransmisjach.'
          ],
          resolution: [
            'Obniż moc Tx AP, aby wyrównać krawędź komórki do typowej mocy klientów (`11–14 dBm`) i sprawdź uplink SNR przez `show wireless client detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 5 GHz „ma krótszy zasięg” niż 2.4 GHz nawet w idealnej próżni?',
          a: 'B1-B2: Wyższe częstotliwości dają mniejszą efektywną powierzchnię zbierania anteny odbiorczej. Szczegół Principal: w równaniu FSPL (`20×log10(f)`) skok z `2437 MHz` na `5200 MHz` dokłada `~6.6 dB` tłumienia nie przez pochłanianie powietrza, lecz dlatego, że efektywna apertura anteny izotropowej skaluje się jak `λ²` (krótsza fala = mniej przechwyconej energii).',
          difficulty: 'Principal'
        },
        {
          q: 'Po co w budżecie łącza liczyć osobno AP→Client i Client→AP?',
          a: 'B1-B2: Wi-Fi działa dwukierunkowo, a klienci są zwykle słabsi od AP. Szczegół Senior: AP nadaje `17–23 dBm`, a smartfony i skanery `10–14 dBm` przez małe anteny. Analiza samego downlinku ukrywa utratę ramek uplink, zerwane TCP ACK i jednokierunkowe audio VoIP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli antena jest 15 metrów od szafy IDF, lepiej położyć kabel koncentryczny czy Cat6A PoE?',
          a: 'B1-B2: Połóż Cat6A PoE i umieść AP blisko anteny. Szczegół Senior: nawet `LMR-400` traci `~4.5–5 dB` na `15 m` w paśmie 5 GHz (dwie trzecie mocy Tx zamienia się w ciepło!) i psuje czułość Rx. Ethernet do `100 m` przenosi ramki cyfrowe z zerową stratą RF w dB.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego europejskie 6 GHz LPI (~8 dB większy FSPL niż 2.4 GHz) często wdraża się 1:1 na nowoczesnej siatce 5 GHz?',
          a: 'B1-B2: Różnica FSPL względem 5 GHz to tylko `~1.4 dB`. Szczegół Principal: `20×log10(6115/5200) = +1.41 dB` w wolnej przestrzeni. Na gęstym projekcie 5 GHz (`-65 do -67 dBm`) margines `1.4–3 dB` zwykle działa — choć większe tłumienie ścian (`+2 do +4 dB`) wymaga potwierdzenia pomiarem przed obietnicą pokrycia 1:1.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbuduj dwukierunkową tabelę budżetu łącza 2.4 / 5 / 6 GHz',
        objectives: [
          'Dokładnie skwantyfikować straty pasywne',
          'Wskazać dystanse asymetrycznej awarii'
        ],
        steps: [
          'Rozbuduj skrypt Pythona, porównując `10 m` kabla (`LMR-400`, `~0.3 dB/m @ 5 GHz`) z jumperem `1 m` (`~0.5 dB`) plus `2 × 0.3 dB` straty na złączach.',
          'Wyznacz maksymalną odległość w wolnej przestrzeni, przy której tag IoT `12 dBm` utrzymuje `≥ -70 dBm` uplinku na antenie AP `4 dBi` względem downlinku AP `17 dBm`.',
          'Dodaj `+12 dB` tłumienia ścian (2 ściany gipsowo-kartonowe + 1 szkło low-E) i sprawdź spadek maksymalnego zasięgu.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. wifi-rf-indoor-attenuation-fresnel
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-indoor-attenuation-fresnel',
    {
      title: 'Затухання в будівельних матеріалах, зона Френеля та багатопроменеве поширення (Multipath)',
      designBrief:
        'Моделюйте реалістичні перешкоди всередині приміщень (гіпсокартон, бетон, low-E скло, стелажі, рідини, люди), обчислюйте просвіт першої зони Френеля у коридорах і PtP-лінках та пояснюйте конструктивну й деструктивну інтерференцію multipath.',
      overview:
        'Реальні будівлі зовсім не схожі на вільний простір. Електромагнітні хвилі зазнають **поглинання** (вода, люди, папір), **відбиття** (металеві стелажі, фольгована ізоляція, дзеркала), **заломлення**, **розсіювання** (цегла, листя) та **дифракції** на гострих краях. Навіть чиста оптична пряма видимість може мати величезні втрати, якщо перешкоди заходять у **першу зону Френеля**, а відбиті копії зі зміщеною фазою створюють **multipath fading** і міжсимвольну інтерференцію (ISI).',
      keyConcepts: [
        {
          term: 'Типове затухання матеріалів всередині приміщень (дуже варіативне!)',
          detail: 'Виміряне *на одну стіну* значення сильно залежить від товщини, вологості, арматури й частоти (5/6 GHz зазвичай втрачають більше за 2.4 GHz): гіпсокартон `~2–4 dB`, деревʼяні двері `~3–6 dB`, цегла `~6–10 dB`, армований бетон `~10–18+ dB`, металева шахта ліфта/протипожежні двері `~15–30+ dB`, енергоощадне low-E скло `~10–25+ dB`. **Завжди виконуйте польове калібрування втрат стін**, а не сліпо довіряйте табличним значенням!'
        },
        {
          term: 'Перша зона Френеля (правило 60% чистоти)',
          detail: 'Радіоенергія поширюється в еліпсоїдному обʼємі навколо прямої оптичної осі. Радіус посередині: **`r1 (m) = 8.66 × sqrt(d_km / f_GHz)`** (загальна формула: `17.32 × sqrt((d1×d2)/(f_GHz×d_total))`). Перешкоди, що входять у внутрішні **60% від r1**, викликають дифракційні втрати; тримайте ≥60% (краще 80%) вільними від дахів, дерев, балок і стелажів.'
        },
        {
          term: 'Multipath, Delay Spread і Rayleigh Fading',
          detail: 'Відбиті копії проходять трохи довший шлях і прибувають із затримкою в наносекундах (`delay spread`). Вузькосмугові/старі системи страждали від глибокого деструктивного завмирання (`до 20–30 dB`); сучасні OFDM/HE/EHT значно краще працюють із відбиттями завдяки **Guard Intervals** та **MIMO/MRC**, перетворюючи багатий multipath на просторове рознесення — доки delay spread лишається в межах GI!'
        }
      ],
      architectureDetails: [
        'Пастка скла Low-E (енергоощадне металізоване напилення): сучасні європейські офіси використовують покриття, яке послаблює 5/6 GHz на `15–25+ dB` — чудово проти витоку сигналу назовні, але погано, якщо ви планували покривати терасу точкою доступу з приміщення.',
        'Динамічне затухання на складі («порожній проти повного»): розподільчий центр, обстежений порожнім, може втратити **`10–20 dB`**, коли палети напоїв, консервів, фольгованого утеплювача чи автозапчастин заповнять стелажі. Завжди проєктуйте під найгірше заповнення проходів.',
        'Передумова та попередження про ризик: ніколи не монтуйте зовнішній міст або довгокоридорну спрямовану AP лише за оптичним лазером прямої видимості без перевірки зони Френеля відносно сталевих двотаврів, коробів вентиляції, кранів і літнього листя.',
        'Детермінований відкат: під час перенесення AP або зміни висоти кріплення для обходу повітропроводів чи балок використовуйте тимчасові затискачі й сервісні петлі кабелю під час пілотної валідації, перш ніж остаточно свердлити канали й герметизувати протипожежні проходки.'
      ],
      cliTitles: [
        'Калькулятор чистоти першої зони Френеля — Python 3.15 (Simulated)',
        'Catalyst 9800 IOS-XE 17.15 — Виявлення AP із високим multipath / ретраями (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python для мосту `150 m` на майданчику при `5.2 GHz` виводить: `r1 = 1.47 m`, `60% clear = 0.88 m`; для кампусного PtP `1000 m` при `5.2 GHz`: `r1 = 3.80 m`, `60% clear = 2.28 m`. Підвищені лічильники `retry`/FCS точно вказують на проходи з проблемами multipath або перешкод.',
      comparisonTable: {
        title: 'Орієнтовні діапазони затухання матеріалів (ілюстративні дані — вимірюйте на обʼєкті!)',
        headers: ['Будівельний / складський матеріал', 'Втрати 2.4 GHz (прибл.)', 'Втрати 5 GHz (прибл.)', 'Втрати 6 GHz (прибл.)', 'Основний фізичний ефект'],
        rows: [
          ['Гіпсокартонна перегородка', '`2–3 dB`', '`3–4 dB`', '`3–5 dB`', 'Поглинання / незначне відбиття'],
          ['Порожнисті/масивні деревʼяні двері', '`2–4 dB`', '`3–6 dB`', '`4–7 dB`', 'Поглинання (залежить від вологи)'],
          ['Прозоре одинарне вікно', '`1–2 dB`', '`2–3 dB`', '`2–4 dB`', 'Незначне відбиття / заломлення'],
          ['Скло Low-E з металевим напиленням', '`8–15 dB`', '`12–25+ dB`', '`15–25+ dB`', 'Сильне металеве відбиття'],
          ['Цегляна / шлакоблокова стіна', '`5–8 dB`', '`7–12 dB`', '`8–14 dB`', 'Поглинання та розсіювання'],
          ['Армована бетонна стіна/перекриття', '`10–15 dB`', '`12–20+ dB`', '`14–25+ dB`', 'Сильне поглинання + відбиття арматурою'],
          ['Металеві двері / ліфт / стелаж', '`15–30+ dB`', '`20–35+ dB`', '`20–35+ dB`', 'Майже повне відбиття / клітка Фарадея'],
          ['Тіло людини (безпосередньо на осі)', '`2–4 dB`', '`3–6 dB`', '`3–6 dB`', 'Поглинання водою (2.4–6 GHz)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішній міст 5 GHz між складами стабільно працює взимку, але різко втрачає швидкість влітку',
          causes: [
            'Крони листяних дерев виросли в першу зону Френеля (порушено правило 60%), додаючи змінне поглинання листям та розсіювання під час вітру/дощу.'
          ],
          resolution: [
            'Обчисліть необхідний радіус `0.6 × r1` посередині, виміряйте висоту перешкоди та підніміть щоглу вище максимальної літньої крони із запасом на вітер/сніг.'
          ]
        },
        {
          symptom: 'Переговорна кімната за сучасною скляною перегородкою втрачає 5/6 GHz Wi-Fi, хоча AP у коридорі видно за 4 m',
          causes: [
            'Невидиме металізоване напилення на теплозберігаючому low-E склі агресивно відбиває RF (прозоре для світла, дзеркало для хвиль GHz).'
          ],
          resolution: [
            'Проведіть 2-точкове вимірювання затухання (всередині й зовні скла на фіксованій відстані мінус FSPL) і розмістіть AP всередині кімнати замість надії на коридорний сигнал.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому за чистої прямої видимості на зовнішньому лінку 500 m сигнал усе одно може бути жахливим?',
          a: 'B1-B2: Радіохвилі поширюються ширшим обʼємом навколо оптичної лінії. Детальніше рівня Senior: цей еліпсоїд — перша зона Френеля (`r1 = 8.66 × sqrt(0.5 / 5.2) ≈ 2.69 m` посередині). Дахи, повітропроводи чи дерева, що перекривають понад 40% (залишаючи <60% чистого радіуса), спричиняють дифракційні втрати та фазове гасіння.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи завжди multipath псує продуктивність Wi-Fi?',
          a: 'B1-B2: Вже ні — сучасний Wi-Fi використовує multipath для прискорення. Детальніше рівня Principal: старі одночастотні системи страждали від глибоких завмирань та ISI. Сучасний MIMO (802.11n/ac/ax/be) перетворює некорельовані відбиття на окремі просторові потоки — *за умови*, що delay spread коротший за OFDM Guard Interval (`0.8 / 1.6 / 3.2 µs`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому складські інженери наполягають на вимірюванні стін замість стандартних цифр у софті?',
          a: 'B1-B2: Дві зовні однакові стіни можуть по-різному блокувати Wi-Fi. Детальніше рівня Senior: прихована фольгована ізоляція, металева сітка, вологий бетон або арматура всередині блоків можуть змінювати втрати на `8–15 dB` проти шаблонних пресетів CAD — повністю ламаючи прогноз кількості AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому монтаж AP прямо над підвісною металевою стелею або повітропроводом HVAC погіршує покриття?',
          a: 'B1-B2: Метал відбиває радіохвилі вбік від підлоги. Детальніше рівня Senior: монтаж за повітропроводом одразу блокує зону Френеля, спотворює вертикальну діаграму спрямованості та відбиває енергію вгору на сусідній поверх — створюючи міжповерховий CCI замість чистого покриття вниз.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Процедура вимірювання втрат стін та розмір зони Френеля',
        objectives: [
          'Виміряти реальні втрати у dB для 3 типів фізичних стін',
          'Оцінити ризик перекриття зони Френеля у складському проході'
        ],
        steps: [
          'Для доступної перегородки зафіксуйте усереднений сигнал на відстані 1 m з боку AP (`S1`) і прямо навпроти (`S2`), відніміть додатковий `FSPL` на товщину стіни та запишіть реальні втрати.',
          'Обчисліть `r1` та `60%` просвіт посередині складського проходу довжиною `100 m` на `5.2 GHz` і перевірте зазор до світильників і кабельних лотків.',
          'Занотуйте, чому палети з рідинами змінюють затухання між піковим прийманням товару та порожнім ранком понеділка.'
        ]
      }
    },
    {
      title: 'Tłumienie materiałów wewnętrznych, strefa Fresnela i zjawisko Multipath',
      designBrief:
        'Modeluj realistyczne przeszkody w budynkach (płyta gipsowo-kartonowa, beton, szkło low-E, regały, ciecze, ludzie), wyliczaj prześwit pierwszej strefy Fresnela na korytarzach i łączach PtP oraz wyjaśniaj konstruktywną i destruktywną interferencję multipath.',
      overview:
        'Rzeczywiste budynki w niczym nie przypominają wolnej przestrzeni. Fale elektromagnetyczne ulegają **pochłanianiu** (woda, ludzie, papier), **odbiciu** (metalowe regały, izolacja z folii, lustra), **załamaniu**, **rozpraszaniu** (cegła, liście) oraz **dyfrakcji** na ostrych krawędziach. Nawet czysta optyczna widoczność może generować duże straty, jeśli obiekty wchodzą w **pierwszą strefę Fresnela**, a opóźnione odbicia wywołują **multipath fading** i interferencję międzysymbolową (ISI).',
      keyConcepts: [
        {
          term: 'Typowe tłumienie materiałów budowlanych (bardzo zmienne!)',
          detail: 'Zmierzone *na jedną ścianę* wartości mocno zależą od grubości, wilgotności, zbrojenia i częstotliwości (5/6 GHz zwykle tłumi mocniej niż 2.4 GHz): płyta gipsowo-kartonowa `~2–4 dB`, drzwi drewniane `~3–6 dB`, cegła `~6–10 dB`, żelbet `~10–18+ dB`, metalowy szyb windy/drzwi ppoż. `~15–30+ dB`, szkło niskoemisyjne low-E `~10–25+ dB`. **Zawsze wykonuj pomiar kalibracyjny ścian** zamiast ślepo ufać gotowym tabelom!'
        },
        {
          term: 'Pierwsza strefa Fresnela (reguła 60% prześwitu)',
          detail: 'Energia radiowa propaguje się w elipsoidzie wokół linii widoczności. Promień w środku trasy: **`r1 (m) = 8.66 × sqrt(d_km / f_GHz)`** (postać ogólna: `17.32 × sqrt((d1×d2)/(f_GHz×d_total))`). Przeszkody wnikające do wewnętrznych **60% wartości r1** powodują straty dyfrakcyjne; utrzymuj ≥60% (najlepiej 80%) wolnych od dachów, drzew, dźwigarów i regałów.'
        },
        {
          term: 'Multipath, Delay Spread i Rayleigh Fading',
          detail: 'Odbite kopie fali pokonują nieco dłuższą drogę i docierają z opóźnieniem nanosekundowym (`delay spread`). Starsze systemy wąskopasmowe cierpiały na głębokie zaniki (`do 20–30 dB`); współczesne OFDM/HE/EHT dobrze wykorzystują odbicia dzięki **Guard Intervals** oraz **MIMO/MRC**, zamieniając bogaty multipath w różnorodność przestrzenną — dopóki delay spread mieści się w GI!'
        }
      ],
      architectureDetails: [
        'Pułapka szkła Low-E (metalizowana powłoka termoizolacyjna): nowoczesne europejskie biura stosują przeszklenia tłumiące 5/6 GHz o `15–25+ dB` — świetne do ograniczania wycieku sygnału na zewnątrz, ale fatalne, gdy planujesz objąć taras sygnałem z AP wewnątrz.',
        'Dynamiczne tłumienie w magazynie („pusty vs pełny”): centrum dystrybucji pomierzone na pusto może stracić **`10–20 dB`**, gdy regały wypełnią się paletami napojów, puszek, izolacji foliowej lub części metalowych. Zawsze projektuj pod najgorsze zapełnienie alejek.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie montuj zewnętrznego mostu ani kierunkowego AP na długim korytarzu wyłącznie na podstawie lasera linii widoczności bez sprawdzenia strefy Fresnela względem dźwigarów stalowych, kanałów wentylacyjnych, suwnic czy letnich liści.',
        'Deterministyczne wycofanie: przy zmianie lokalizacji AP lub wysokości montażu w celu ominięcia kanałów HVAC stosuj tymczasowe uchwyty i pętle zapasu kabla podczas walidacji pilotażowej przed trwałym wierceniem i uszczelnianiem przejść ppoż.'
      ],
      cliTitles: [
        'Kalkulator prześwitu pierwszej strefy Fresnela — Python 3.15 (Simulated)',
        'Catalyst 9800 IOS-XE 17.15 — Wykrywanie AP z wysokim multipath / retransmisjami (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python dla mostu `150 m` na placu przy `5.2 GHz` wylicza: `r1 = 1.47 m`, `60% clear = 0.88 m`; dla kampusu PtP `1000 m` przy `5.2 GHz`: `r1 = 3.80 m`, `60% clear = 2.28 m`. Podwyższone liczniki `retry`/FCS wskazują alejki narażone na multipath lub przesłonięcie.',
      comparisonTable: {
        title: 'Orientacyjne zakresy tłumienia materiałów (wartości poglądowe — mierz na obiekcie!)',
        headers: ['Materiał budowlany / magazynowy', 'Strata 2.4 GHz (ok.)', 'Strata 5 GHz (ok.)', 'Strata 6 GHz (ok.)', 'Główne zjawisko fizyczne'],
        rows: [
          ['Ściana z płyty gipsowo-kartonowej', '`2–3 dB`', '`3–4 dB`', '`3–5 dB`', 'Pochłanianie / drobne odbicia'],
          ['Drzwi drewniane puste/pełne', '`2–4 dB`', '`3–6 dB`', '`4–7 dB`', 'Pochłanianie (zależne od wilgoci)'],
          ['Zwykłe pojedyncze okno', '`1–2 dB`', '`2–3 dB`', '`2–4 dB`', 'Lekkie odbicie / załamanie'],
          ['Szkło Low-E z powłoką metaliczną', '`8–15 dB`', '`12–25+ dB`', '`15–25+ dB`', 'Silne odbicie metaliczne'],
          ['Ściana z cegły / pustaka', '`5–8 dB`', '`7–12 dB`', '`8–14 dB`', 'Pochłanianie i rozpraszanie'],
          ['Ściana/strop żelbetowy', '`10–15 dB`', '`12–20+ dB`', '`14–25+ dB`', 'Silne pochłanianie + odbicie zbrojenia'],
          ['Drzwi metalowe / winda / regały', '`15–30+ dB`', '`20–35+ dB`', '`20–35+ dB`', 'Prawie pełne odbicie / klatka Faradaya'],
          ['Ciało człowieka (w linii sygnału)', '`2–4 dB`', '`3–6 dB`', '`3–6 dB`', 'Pochłanianie przez wodę (2.4–6 GHz)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzny most 5 GHz między magazynami działa świetnie zimą, ale mocno traci przepustowość latem',
          causes: [
            'Korony drzew liściastych wrosły w pierwszą strefę Fresnela (naruszona reguła 60%), wprowadzając zmienne tłumienie liści i rozpraszanie podczas wiatru lub deszczu.'
          ],
          resolution: [
            'Oblicz wymagany promień `0.6 × r1` w połowie trasy, zmierz wysokość przeszkód i podnieś maszt ponad maksymalny letni pułap drzew z zapasem na wiatr i śnieg.'
          ]
        },
        {
          symptom: 'Sala konferencyjna za nowoczesną szklaną ścianką traci Wi-Fi 5/6 GHz, mimo że AP na korytarzu widać z 4 m',
          causes: [
            'Niewidoczna powłoka metaliczna na szkle termoizolacyjnym low-E odbija fale RF (przezroczysta dla światła widzialnego, działa jak lustro dla pasm GHz).'
          ],
          resolution: [
            'Wykonaj dwupunktowy pomiar tłumienia (wewnątrz i na zewnątrz szkła po odjęciu delty FSPL) i zamontuj AP wewnątrz sali zamiast polegać na przenikaniu z korytarza.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego mimo idealnej widoczności optycznej na dystansie 500 m na zewnątrz sygnał może być fatalny?',
          a: 'B1-B2: Fale radiowe biegną w szerszej bryle wokół linii wzroku. Szczegół Senior: ta elipsoida to pierwsza strefa Fresnela (`r1 = 8.66 × sqrt(0.5 / 5.2) ≈ 2.69 m` w połowie trasy). Dachy, kanały HVAC czy drzewa zasłaniające ponad 40% (zostawiając <60% prześwitu) wywołują dyfrakcję i znoszenie fazowe.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy multipath zawsze niszczy wydajność Wi-Fi?',
          a: 'B1-B2: Już nie — współczesne Wi-Fi wykorzystuje odbicia do zwiększania prędkości. Szczegół Principal: starsze systemy jednonóśne cierpiały na głębokie zaniki i ISI. Nowoczesne MIMO (802.11n/ac/ax/be) zamienia nieskorelowane odbicia w niezależne kanały przestrzenne — *o ile* delay spread mieści się w OFDM Guard Interval (`0.8 / 1.6 / 3.2 µs`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowie magazynowi mierzą tłumienie ścian zamiast ufać domyślnym parametrom oprogramowania?',
          a: 'B1-B2: Dwie identyczne z wyglądu ściany mogą inaczej blokować Wi-Fi. Szczegół Senior: ukryta izolacja z folii, siatka metalowa, wilgotny beton lub zbrojenie w pustaku zmieniają tłumienie o `8–15 dB` względem szablonów CAD — całkowicie psując szacunkową liczbę AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego montaż AP tuż nad metalowym sufitem podwieszanym lub kanałem HVAC pogarsza zasięg?',
          a: 'B1-B2: Metal odbija fale radiowe z dala od podłogi. Szczegół Senior: montaż za kanałem od razu blokuje strefę Fresnela, deformuje charakterystykę elewacji i kieruje odbicia w górę ku kolejnemu piętru — tworząc międzypiętrowy CCI zamiast czystego pokrycia w dół.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Procedura pomiaru tłumienia ścian i wymiarowania strefy Fresnela',
        objectives: [
          'Zmierzyć prawdziwe tłumienie w dB dla 3 typów przegród fizycznych',
          'Obliczyć ryzyko przesłonięcia strefy Fresnela w alejce magazynowej'
        ],
        steps: [
          'Dla wybranej ściany zmierz uśredniony sygnał 1 m od strony AP (`S1`) oraz dokładnie naprzeciwko (`S2`), odejmij dodatkowy `FSPL` za grubość ściany i zapisz wynik.',
          'Wyznacz `r1` oraz `60%` prześwitu w środku alejki magazynowej długości `100 m` na `5.2 GHz` i sprawdź kolizje z oświetleniem oraz korytkami kablowymi.',
          'Udokumentuj, dlaczego palety z cieczami zmieniają tłumienie między szczytem dostaw a pustym poniedziałkowym porankiem.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. wifi-rf-antennas-polarization-downtilt
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-antennas-polarization-downtilt',
    {
      title: 'Антени: Omni проти Patch і Yagi, діаграми азимута/елевації, поляризація та downtilt',
      designBrief:
        'Читайте полярні діаграми спрямованості антени за азимутом (H-plane) та елевацією (E-plane), правильно обирайте omni або спрямовані patch/Yagi, запобігайте втратам через крос-поляризацію та застосовуйте стельовий і настінний downtilt на високих складах.',
      overview:
        'Антена **ніколи не створює RF-енергію** — вона перерозподіляє наявну потужність у потрібну діаграму спрямованості, наче лінза ліхтарика. Підвищення коефіцієнта підсилення сплющує промінь в одній або обох площинах: високопідсилюючі **omni** стискають енергію в тонкий «млинець» (утворюючи «парасолькову» мертву зону прямо під собою при надмірній висоті монтажу!), **спрямовані patch** фокусують пелюстки вздовж вузьких складських проходів або секторів стадіону, а **Yagi/параболічні тарілки** формують вузький голкоподібний промінь для PtP-ліній.',
      keyConcepts: [
        {
          term: 'Полярні діаграми азимута (H-Plane) та елевації (E-Plane)',
          detail: '**Azimuth** = горизонтальний зріз на 360° зверху; **Elevation** = вертикальний зріз збоку. Завжди перевіряйте ширину променя по рівню половинної потужності **-3 dB Half-Power Beamwidth (HPBW)** в обох площинах. Типова внутрішня стельова omni має `360°` за азимутом і `60–90°` за елевацією; вузький складський patch — `30° × 70°` (або розвернутий `70° × 30°`!).'
        },
        {
          term: 'Лінійна поляризація (горизонтальна проти вертикальної) та втрати крос-поляризації',
          detail: 'Більшість корпоративних диполів і patch використовують лінійну поляризацію (вертикальну або подвійну похилу ±45° у масивах MIMO). Розбіжність поляризації передавача і приймача (`90°` крос-поляризація) спричиняє теоретичні втрати `15–20+ dB` на прямій видимості (частково пом’якшуються всередині приміщень відбиттями multipath, які змінюють поляризацію).'
        },
        {
          term: 'Орієнтація стельового монтажу та електричний/механічний downtilt',
          detail: 'Стандартні стельові AP випромінюють вниз у півсфері — монтаж їх боком на стіні спрямовує половину пелюстки в стелю та підлогу! На високих складах (`>8–12 m`) застосовують спрямовані patch із нахилом вниз (`15–30°` механічний downtilt) або вбудованим електричним downtilt, щоб направити енергію на рівень клієнтів замість нагрівання сталевих ферм даху.'
        }
      ],
      architectureDetails: [
        'Пастка високопідсилюючих omni на складах: стельова omni на `6–8 dBi`, змонтована на висоті `12 m`, випромінює горизонтально, залишаючи ручні сканери без сигналу прямо під AP («дірка від бублика») і водночас розкидаючи інтерференцію на 60 m через увесь склад.',
        'Перевага подвійно поляризованих (`±45°`) MIMO patch: об’єднання ортогонально поляризованих елементів в одному корпусі забезпечує незалежні просторові потоки (нижча кореляція) І захищає від довільної орієнтації ручних сканерів.',
        'Передумова та попередження про ризик: перед розгортанням зовнішніх спрямованих антен на Catalyst 9130/9136/9166E або промислових AP перевірте точну схему підключення роз’ємів Cisco/вендора (4-port DART проти RP-TNC), переконайтесь у мітках полярності (`UP`) і підтвердіть регуляторні налаштування `ext-ant-gain`.',
        'Детермінований відкат: зафіксуйте на фото кути азимута й downtilt (`компасний азимут` + `градуси інклінометра`) перед фіксацією кронштейнів; залишайте кронштейни регульованими під час післямонтажного активного обходу проходів.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Аудит підсилення зовнішніх антен та орієнтації променя (Simulated)',
        'Перевірка геометрії зони покриття за азимутом/елевацією — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python показує, що при висоті стелі `14.0 m` вузький промінь `30°` створює щільну пляму `-3 dB` завширшки `7.5 m` у проході, тоді як широкий промінь `100°` розповзається на `33.4 m` (збільшуючи співканальне перекриття між сусідніми проходами).',
      comparisonTable: {
        title: 'Корпоративні типи антен, типові діаграми та правильні сценарії застосування',
        headers: ['Тип антени', 'Типове підсилення (dBi)', 'Прибл. Azimuth × Elevation', 'Найкраще застосування / антипатерн'],
        rows: [
          ['Внутрішня стельова Omni (AP)', '`3–5 dBi`', '`360° × 60–90°` (півсфера)', 'Стандартні офіси (стеля `2.7–4 m`). *Уникайте* бокового монтажу на стіну'],
          ['Зовнішня дипольна Omni', '`2–6 dBi`', '`360° × 30–75°` (тор)', 'Низькі/середні відкриті стелі, гнучкий монтаж. Високий gain дає мертву зону внизу'],
          ['Середній Patch (внутрішній/настінний)', '`6–9 dBi`', '`~60–90° × 60–70°`', 'Конференц-зали, довгі коридори, спрямування зі стін усередину'],
          ['Вузький складський Patch для проходів', '`9–13 dBi`', '`~30° × 50–70°`', 'Дуже вузькі високі стелажі (`10–16 m`). Слідкуйте за стрілкою полярності'],
          ['Yagi / параболічна сітка чи тарілка', '`12–24+ dBi`', '`~10–35° × 10–30°`', 'Зовнішні PtP-мости (суворо перевіряйте EIRP і просвіт Френеля)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спрямований patch для проходу світить широко вбік у сусідні стелажі замість вузького променя вздовж 120-метрового проходу',
          causes: [
            'Монтажник закріпив прямокутний patch із поворотом на `90°`, помінявши місцями ширину променя азимута (`30°`) та елевації (`70°`) — і водночас перевернувши поляризацію відносно сусідів.'
          ],
          resolution: [
            'Перевірте заводську стрілку орієнтації (штамп `UP` / `TOP`), поверніть кронштейн антени на `90°` відповідно до планової діаграми азимута/елевації та повторно пройдіть сусідні проходи.'
          ]
        },
        {
          symptom: 'Ручні сканери штрих-кодів на підлозі падають нижче `-75 dBm` прямо під стельовою AP складу заввишки `12 m` із дипольними omni',
          causes: [
            'Вертикальні високопідсилюючі диполі змонтовано горизонтально/неправильно або тонкий тороїдальний промінь елевації проєктує енергію вище рівня клієнтів.'
          ],
          resolution: [
            'Перейдіть на спрямовані вниз внутрішні стельові omni (з валідованою висотою) або спрямовані patch під кутом вниз на підлогу проходу; уникайте високопідсилюючих вертикальних диполів вище `8 m`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому монтаж стандартної стельової omni AP пласко на цегляній стіні погіршує роумінг і покриття підлоги?',
          a: 'B1-B2: Вона спрямовує сигнал боком у стелю та підлогу замість кімнати. Детальніше рівня Senior: внутрішні стельові omni налаштовані як півсфера вниз. Поворот на 90° марнує до половини енергії вертикально у перекриття (створюючи міжповерховий CCI) і послаблює покриття вздовж периметра кімнати.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке ефект «парасольки» або «бублика» у високопідсилюючих всеспрямованих антен?',
          a: 'B1-B2: Omni з більшим підсиленням сплющують промінь назовні, мов млинець, залишаючи слабку зону прямо під собою. Детальніше рівня Principal: сумарна випромінювана енергія фіксована — стискання елевації з `75°` до `30°` збільшує горизонтальну дальність, але різко зменшує підсилення прямо вниз уздовж осі антени.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, що відбувається, коли одна антена PtP-мосту має вертикальну поляризацію, а протилежна розвернута на 90° горизонтально.',
          a: 'B1-B2: Їхні електричні поля не збігаються, тому сигнал різко падає. Детальніше рівня Senior: розв’язка крос-поляризації на зовнішніх спрямованих тарілках/Yagi зазвичай дає **`15–25 dB` непотрібних втрат**, обрушуючи MCS або повністю розриваючи лінк.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто обирати похилу поляризацію `±45°` всередині високого складу?',
          a: 'B1-B2: Ручні сканери постійно нахиляються й крутяться під час сканування коробок. Детальніше рівня Senior: масиви MIMO із подвійною похилою поляризацією `±45°` одночасно мінімізують найгірші втрати крос-поляризації як проти вертикальних, так і проти горизонтальних клієнтських антен і покращують декореляцію просторових потоків.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення полярних діаграм і вибір антен для високого складу',
        objectives: [
          'Прив’язати діаграми азимута/елевації `-3 dB` до фізичної геометрії проходу',
          'Виявити помилку монтажу з поворотом на 90° ще до розгортання'
        ],
        steps: [
          'Запустіть Python-калькулятор плями покриття для висот монтажу `3 m`, `9 m` і `14 m` та антен із HPBW `30°`, `60°` і `100°`.',
          'Накресліть складський прохід завширшки `4 m` і заввишки `14 m` та оберіть орієнтацію азимута й елевації (перевірте стрілку вендора `UP`).',
          'Перевірте відповідність нормам, підсумувавши потужність Tx AP + втрати джампера + підсилення patch проти ETSI EN 301 893 UNII-2C (`30 dBm` з TPC) і UNII-1 (`23 dBm`).'
        ]
      }
    },
    {
      title: 'Anteny: Omni vs Patch vs Yagi, charakterystyki azymut/elewacja, polaryzacja i downtilt',
      designBrief:
        'Czytaj biegunowe wykresy promieniowania anten w płaszczyźnie azymutu (H-plane) i elewacji (E-plane), właściwie dobieraj anteny omni lub kierunkowe patch/Yagi, unikaj strat polaryzacji krzyżowej oraz stosuj downtilt sufitowy i ścienny w wysokich magazynach.',
      overview:
        'Antena **nigdy nie tworzy energii RF** — kształtuje istniejącą moc w docelową charakterystykę promieniowania niczym soczewka latarki. Zwiększanie zysku spłaszcza wiązkę w jednej lub obu płaszczyznach: wysokozyskowe anteny **omni** ściskają energię w cienki „naleśnik” (tworząc strefę martwą pod sobą przy zbyt wysokim montażu!), **kierunkowe patch** skupiają wiązki na wąskich alejkach magazynowych lub trybunach, a **Yagi/czasze paraboliczne** wysyłają wąskie wiązki ołówkowe w łączach PtP.',
      keyConcepts: [
        {
          term: 'Wykresy biegunowe azymutu (H-Plane) i elewacji (E-Plane)',
          detail: '**Azimuth** = poziomy przekrój 360° z góry; **Elevation** = pionowy przekrój z boku. Zawsze sprawdzaj szerokość wiązki połowy mocy **-3 dB Half-Power Beamwidth (HPBW)** w obu płaszczyznach. Typowa wewnętrzna antena sufitowa omni ma `360°` w azymucie i `60–90°` w elewacji; wąski patch magazynowy może mieć `30° × 70°` (lub obrócony `70° × 30°`!).'
        },
        {
          term: 'Polaryzacja liniowa (pozioma vs pionowa) i strata krzyżowa',
          detail: 'Większość dipoli i anten patch klasy enterprise stosuje polaryzację liniową (pionową lub podwójną skośną ±45° w układach MIMO). Niedopasowanie polaryzacji nadajnika i odbiornika (`90°` polaryzacji krzyżowej) powoduje teoretyczną stratę `15–20+ dB` w bezpośredniej widoczności (częściowo łagodzoną wewnątrz przez odbicia multipath zmieniające polaryzację).'
        },
        {
          term: 'Orientacja montażu sufitowego oraz elektryczny/mechaniczny downtilt',
          detail: 'Standardowe AP sufitowe promieniują w dół w półsferze — montaż bokiem na ścianie wysyła połowę wiązki w sufit i strop! Wysokie magazyny (`>8–12 m`) stosują anteny kierunkowe patch skierowane w dół (`15–30°` downtilt mechaniczny) lub zintegrowany downtilt elektryczny, aby skupić energię na poziomie klientów zamiast ogrzewać stalowe kratownice dachu.'
        }
      ],
      architectureDetails: [
        'Pułapka wysokozyskowego omni w magazynach: sufitowa omni `6–8 dBi` zamontowana na wysokości `12 m` promieniuje poziomo, pozbawiając zasięgu skanery ręczne stojące bezpośrednio pod AP („dziura w obwarzanku”) i siejąc interferencje na 60 m przez cały magazyn.',
        'Przewaga podwójnie spolaryzowanego (`±45°`) MIMO patch: umieszczenie ortogonalnie spolaryzowanych elementów w jednej obudowie daje niezależne strumienie przestrzenne (mniejsza korelacja) ORAZ chroni przed losowym obracaniem skanerów ręcznych.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przed montażem zewnętrznych anten kierunkowych na Catalyst 9130/9136/9166E lub AP przemysłowych sprawdź dokładne mapowanie złączy Cisco/producenta (4-port DART vs RP-TNC), zweryfikuj oznaczenia polaryzacji (`UP`) oraz poprawność ustawień regulacyjnych `ext-ant-gain`.',
        'Deterministyczne wycofanie: udokumentuj fotograficznie kąty azymutu i downtilt (`azymut kompasowy` + `stopnie inklinometru`) przed zablokowaniem uchwytów; zostaw regulowane mocowania podczas aktywnego spaceru walidacyjnego po alejkach.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Audyt zysku anten zewnętrznych i orientacji wiązki (Simulated)',
        'Weryfikacja geometrii obszaru pokrycia azymut/elewacja — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python pokazuje, że na wysokości sufitu `14.0 m` wąska wiązka `30°` tworzy zwartą plamę `-3 dB` o szerokości `7.5 m` w alejce, podczas gdy szeroka wiązka `100°` rozchodzi się na `33.4 m` (zwiększając współkanałowe nakładanie na sąsiednie alejki).',
      comparisonTable: {
        title: 'Typy anten enterprise, typowe charakterystyki i właściwe zastosowania',
        headers: ['Typ anteny', 'Typowy zysk (dBi)', 'Ok. Azimuth × Elevation', 'Najlepsze dopasowanie / antywzorzec'],
        rows: [
          ['Wewnętrzna Omni sufitowa (AP)', '`3–5 dBi`', '`360° × 60–90°` (półsfera)', 'Standardowe biura (sufit `2.7–4 m`). *Unikaj* montażu bokiem na ścianie'],
          ['Zewnętrzna Omni dipolowa', '`2–6 dBi`', '`360° × 30–75°` (torus)', 'Niskie/średnie otwarte sufity, elastyczny montaż. Wysoki zysk daje martwą strefę pod AP'],
          ['Średni Patch (wewn./ścienny)', '`6–9 dBi`', '`~60–90° × 60–70°`', 'Sale konferencyjne, długie korytarze, kierowanie ze ścian do wnętrza'],
          ['Wąski Patch do alejek magazynowych', '`9–13 dBi`', '`~30° × 50–70°`', 'Bardzo wąskie wysokie regały (`10–16 m`). Pilnuj strzałki polaryzacji'],
          ['Yagi / siatka lub czasza paraboliczna', '`12–24+ dBi`', '`~10–35° × 10–30°`', 'Zewnętrzne mosty PtP (ściśle kontroluj EIRP i strefę Fresnela)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kierunkowy patch alejkowy promieniuje szeroko w boki na sąsiednie regały zamiast wzdłuż 120-metrowej alejki',
          causes: [
            'Instalator zamontował prostokątny patch obrócony o `90°`, zamieniając miejscami szerokość wiązki azymutu (`30°`) i elewacji (`70°`) — co odwróciło też polaryzację względem sąsiadów.'
          ],
          resolution: [
            'Sprawdź fabryczną strzałkę orientacji (znacznik `UP` / `TOP`), obróć uchwyt anteny o `90°` zgodnie z planowanym wykresem azymut/elewacja i ponownie przejdź sąsiednie alejki.'
          ]
        },
        {
          symptom: 'Skanery kodów kreskowych na poziomie podłogi spadają poniżej `-75 dBm` bezpośrednio pod sufitowym AP w magazynie o wysokości `12 m` z dipolami omni',
          causes: [
            'Wysokozyskowe dipole pionowe zamontowano poziomo/błędnie lub cienka charakterystyka torusowa elewacji wysyła energię ponad głowami klientów.'
          ],
          resolution: [
            'Zmień na wewnętrzne sufitowe omni skierowane w dół (o potwierdzonej wysokości) lub anteny kierunkowe patch pochylone w stronę podłogi alejki; unikaj wysokozyskowych dipoli pionowych powyżej `8 m`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego montaż standardowego sufitowego AP omni płasko na ceglanej ścianie psuje roaming i zasięg na podłodze?',
          a: 'B1-B2: Kieruje sygnał bokiem w sufit i podłogę zamiast w głąb pokoju. Szczegół Senior: wewnętrzne omni sufitowe są dostrojone jako półsfery skierowane w dół. Obrót o 90° marnuje do połowy energii pionowo w stropy (wywołując międzypiętrowy CCI) i osłabia zasięg na obrzeżach pomieszczenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Na czym polega efekt „parasola” lub „obwarzanka” w wysokozyskowych antenach dookólnych?',
          a: 'B1-B2: Anteny omni o wyższym zysku spłaszczają wiązkę na zewnątrz jak naleśnik, zostawiając słabą strefę bezpośrednio pod sobą. Szczegół Principal: całkowita moc promieniowana jest stała — ściśnięcie płaszczyzny elewacji z `75°` do `30°` wydłuża zasięg poziomy, ale drastycznie ogranicza zysk prosto w dół wzdłuż osi anteny.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, co się dzieje, gdy jedna czasza mostu PtP ma polaryzację pionową, a zdalna jest obrócona o 90° poziomo.',
          a: 'B1-B2: Ich pola elektryczne nie pokrywają się, więc sygnał drastycznie spada. Szczegół Senior: izolacja polaryzacji krzyżowej w zewnętrznych czaszach/Yagi wprowadza zazwyczaj **`15–25 dB` zbędnej straty**, obniżając MCS lub całkowicie zrywając łącze.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy warto wybrać skośną polaryzację `±45°` w magazynie wysokiego składowania?',
          a: 'B1-B2: Skanery ręczne ciągle się przechylają i obracają podczas pracy. Szczegół Senior: matryce MIMO z podwójną skośną polaryzacją `±45°` minimalizują najgorszą stratę krzyżową jednocześnie względem pionowych i poziomych anten klienckich oraz poprawiają dekorelację strumieni przestrzennych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dopasowanie wykresów biegunowych i dobór anten do magazynu wysokiego składowania',
        objectives: [
          'Powiązać charakterystyki azymut/elewacja `-3 dB` z geometrią alejki',
          'Wykryć błąd montażu obróconego o 90° jeszcze przed wdrożeniem'
        ],
        steps: [
          'Uruchom kalkulator zasięgu w Pythonie dla wysokości montażu `3 m`, `9 m` i `14 m` oraz anten HPBW `30°`, `60°` i `100°`.',
          'Naszkicuj alejkę magazynową szerokości `4 m` i wysokości `14 m` oraz dobierz orientację azymutu i elewacji (sprawdź strzałkę producenta `UP`).',
          'Zweryfikuj zgodność regulacyjną, sumując moc Tx AP + straty złącza/kabla + zysk patch względem ETSI EN 301 893 UNII-2C (`30 dBm` z TPC) vs UNII-1 (`23 dBm`).'
        ]
      }
    }
  );

  // =========================================================================
  // 6. wifi-rf-mimo-mumimo-streams-bf
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-mimo-mumimo-streams-bf',
    {
      title: 'Архітектура MIMO: просторові потоки, MRC, STBC, SU/MU-MIMO та накладні витрати TxBF Sounding',
      designBrief:
        'Розрізняйте радіотракти антен (`4×4:4` проти `4×4:2`), пояснюйте виграш MRC/STBC і просторового мультиплексування, оцінюйте реальні обмеження SU- та MU-MIMO з мобільними клієнтами й кількісно оцінюйте ефірні витрати явного TxBF NDP sounding.',
      overview:
        'Сучасні даташити AP гордо заявляють `4×4:4`, `8×8:8` або сумарні `11 Gbps` — проте **понад 90% корпоративних смартфонів і IoT-датчиків мають `1×1` або `2×2`!** Розуміння нотації `T×R:SS` пояснює, навіщо додаткові радіотракти AP УСЕ ОДНО потрібні (прийом MRC, рознесення STBC, формування променя TxBF), чому **DL/UL MU-MIMO** часто програє в рухомому офісному середовищі та як **явний sounding (`NDP/CBF`)** непомітно спалює ефірний час.',
      keyConcepts: [
        {
          term: 'Нотація MIMO `T × R : SS` (радіотракти проти просторових потоків)',
          detail: '`T` = тракти передавання, `R` = тракти приймання, `SS` = незалежні просторові потоки. AP `4×4:2` має 4 антени/тракти (підсилення/рознесення), але передає максимум 2 одночасні потоки одному клієнту. Ефективні потоки лінку = **`min(AP_SS, Client_SS)`** (ноутбук `2×2` на AP `4×4:4` завжди домовляється максимум на `2SS`!).'
        },
        {
          term: 'MRC (Maximal Ratio Combining) та STBC (Space-Time Block Coding)',
          detail: '**MRC** синфазно об’єднує копії сигналу, прийняті різними антенами AP, підвищуючи SNR (`~+3 dB` для 2 трактів, `~+6 dB` для 4 трактів в ідеальному некорельованому multipath). **STBC** передає надлишкові закодовані копії в просторі й часі (`наприклад, 2×1` або `4×2` тракти > потоки) для підвищення дальності й надійності, а не пікової швидкості.'
        },
        {
          term: 'SU-MIMO проти DL/UL MU-MIMO та накладні витрати TxBF Sounding',
          detail: '**SU-MIMO** відправляє кілька потоків *одному* клієнту; **MU-MIMO** ділить потоки між *кількома просторово розділеними* клієнтами (`наприклад, двома 2×2 на AP 4×4`). Обидва потребують **Explicit Transmit Beamforming (TxBF)**: AP надсилає `NDP Announcement + NDP`, і кожен клієнт повертає великий кадр **Compressed Beamforming Feedback (CBF)** — часте переміщення змушує постійно повторювати sounding, поїдаючи реальний airtime!'
        }
      ],
      architectureDetails: [
        'Чому MU-MIMO блищить на папері, але розчаровує в коридорах: MU-MIMO вимагає (a) просторово розділених клієнтів із низькою кореляцією каналу, (b) сумісних драйверів 802.11ac/ax/be MU grouping, (c) одночасного буферизованого трафіку та (d) мінімального руху, щоб CSI (Channel State Information) лишалась актуальною. Телефон у русі робить матрицю наведення застарілою за десятки мілісекунд.',
        'Ефірний податок TxBF у високій щільності: зондування 40+ клієнтів на низьких застарілих MCS через неагреговані кадри CBF здатне забрати відчутну частку канального часу (`5–15%+` у погано налаштованих щільних аудиторіях), тому OFDMA часто дає передбачуваніший реальний приріст для малих пакетів.',
        'Передумова та попередження про ризик: не розраховуйте щільність AP, вважаючи, що `4×4:4` AP дасть швидкість `4×` одному ноутбуку `2×2` чи сканеру `1×1`. Завжди рахуйте клієнтські MCS за кількістю потоків **клієнта** (`1SS` або `2SS`), а додаткові тракти AP закладайте на надійність uplink MRC.',
        'Детермінований відкат: залишайте стандартні налаштування sounding/MU-MIMO на Catalyst 9800 без змін, доки пакетні дамп-захоплення не доведуть надмірний airtime на `NDP/CBF`; тестуйте вимкнення DL MU-MIMO в ізольованому пілотному RF-профілі перед масовим упровадженням.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка клієнтських можливостей потоків та TxBF (Simulated)',
        'Еталонні фільтри Tshark — Виявлення накладних витрат TxBF NDP/CBF Sounding (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show wireless client ... detail` показує `Spatial Streams: 2`, навіть коли клієнт підключений до `4×4:4` AP (обмеження клієнта!). Лічильники `tshark` допомагають визначити, чи не зростає частка кадрів `NDPA` (`0x15`) і Action No-Ack `CBF` (`0x0e`) непропорційно до `QoS Data` (`0x28`).',
      comparisonTable: {
        title: 'Порівняння методів MIMO — мета, користь клієнту та реальні обмеження',
        headers: ['Техніка', 'Основна мета', 'Працює зі старими 1×1?', 'Корпоративна реальність / застереження'],
        rows: [
          ['**MRC (Receive)**', 'Вищий uplink SNR через синфазне додавання', 'Так (перевага на боці AP)', 'Завжди корисно — допомагає навіть слабким IoT-міткам на `4×4` AP'],
          ['**STBC**', 'Надійність лінку та дальність через надлишкове кодування', 'Так (для сумісних 802.11n+)', 'Обмінює пікову швидкість на стійкість на межі зони / multipath'],
          ['**TxBF (Explicit)**', 'Спрямування пелюсток енергії прямо на клієнта', 'Потрібен клієнт із підтримкою TxBF', 'Дає `~2–4 dB` SNR, але коштує ефірного часу `NDPA/NDP/CBF`'],
          ['**SU-MIMO**', 'Вища пропускна здатність одного клієнта (`2–4SS`)', 'Обмежено `min(AP, Client)`', 'Основний режим для ноутбуків (`2×2`) і настільних адаптерів'],
          ['**DL/UL MU-MIMO**', 'Паралельні потоки до просторово різних клієнтів', 'Ні (група клієнтів має підтримувати)', 'Найкраще для стаціонарних пристроїв із високим трафіком, а не пішоходів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Замовник придбав Wi-Fi 6E AP `4×4:4` із розрахунком на 4-потокові швидкості ноутбуків, але всі ноутбуки обмежуються PHY 2 потоків',
          causes: [
            'Карти Wi-Fi Intel/Qualcomm у ноутбуках мають `2×2:2` (`min(4, 2) = 2` просторові потоки).'
          ],
          resolution: [
            'Чітко поясніть обмеження клієнта `T×R:SS`; наголосіть, що два додаткові тракти AP усе одно дають виграш uplink MRC SNR, точність TxBF та потенціал MU-MIMO для двох ноутбуків `2×2`.'
          ]
        },
        {
          symptom: 'Висока утилізація каналу (`>65%`) при скромному TCP-трафіку користувачів у заповненій аудиторії з малоактивними пристроями',
          causes: [
            'Часте явне зондування beamforming (`NDPA/NDP/CBF`) + службові кадри спалюють ефірний час без передавання корисних даних.'
          ],
          resolution: [
            'Зробіть захоплення в monitor mode для підрахунку частки `CBF` проти `QoS Data`; перевірте налаштування інтервалів sounding TxBF або вимкнення MU-MIMO, якщо мобільні клієнти не отримують користі від групування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо 95% користувачів мають ноутбуки 2×2 або сканери 1×1, навіщо купувати AP 4×4:4 замість 2×2:2?',
          a: 'B1-B2: Додаткові антени допомагають AP краще чути слабкі пристрої й точніше спрямовувати сигнал. Детальніше рівня Senior: чотири тракти дають **`MRC` рознесений прийом uplink** (`~+3 dB` проти 2 трактів в ідеалі), точніше формування променя **explicit TxBF**, резервування **STBC** і запас для групування **DL/UL MU-MIMO** (наприклад, два `2×2` або чотири `1×1` одночасно).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому MU-MIMO часто дає менший реальний приріст в офісі, ніж обіцяють маркетингові слайди вендорів?',
          a: 'B1-B2: Люди рухаються, і більшість трафіку складається з маленьких пакетів. Детальніше рівня Principal: MU-MIMO вимагає просторово некорельованих стаціонарних клієнтів, одночасних великих черг даних і свіжої CSI. Мобільність змушує часто виконувати **NDPA/NDP/CBF sounding**, спалюючи airtime — тому **OFDMA** часто перевершує MU-MIMO для малих корпоративних пакетів.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між `4×4:2` та `4×4:4`?',
          a: 'B1-B2: Обидва варіанти мають 4 антени, але `:2` одночасно відправляє лише 2 незалежні потоки даних, а `:4` — усі 4. Детальніше рівня Senior: AP `4×4:2` отримує повну перевагу 4 трактів MRC/TxBF/STBC для клієнтів `1×1` і `2×2`, тоді як `4×4:4` подвоює максимальну сумарну ємність MU-MIMO або рідкісних клієнтів `4SS`.',
          difficulty: 'Senior'
        },
        {
          q: 'Які кадри створюють накладні витрати «sounding overhead» при явному beamforming?',
          a: 'B1-B2: AP запитує клієнтів, як виглядає радіоканал, а клієнти повертають звіти. Детальніше рівня Principal: AP передає **NDPA** (NDP Announcement) і слідом **NDP** (Null Data Packet); кожен опитаний клієнт відповідає кадром Action No-Ack **Compressed Beamforming Feedback (CBF)**, що містить матрицю наведення CSI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця клієнтських можливостей та аудит витрат на Sounding',
        objectives: [
          'Зіставити апаратні характеристики `T×R:SS` із реальною стелею PHY',
          'Порівняти практичну віддачу MRC проти MU-MIMO'
        ],
        steps: [
          'Проінвентаризуйте 5 реальних пристроїв (ноутбук, смартфон, IoT-датчик, ручний сканер, VR-гарнітура) за `T×R:SS` і поколінням Wi-Fi.',
          'Обчисліть максимум просторових потоків на лінк для AP `2×2:2` проти `4×4:4` та оцініть теоретичну перевагу MRC за SNR.',
          'Складіть чек-лист із 5 фільтрів Wireshark для виявлення надмірної кількості кадрів sounding `NDPA`/`CBF` у захопленні monitor mode.'
        ]
      }
    },
    {
      title: 'Architektura MIMO: strumienie przestrzenne, MRC, STBC, SU/MU-MIMO i narzut TxBF Sounding',
      designBrief:
        'Rozróżniaj tory radiowe anten (`4×4:4` vs `4×4:2`), wyjaśniaj zyski MRC/STBC i multipleksowania przestrzennego, oceniaj rzeczywiste ograniczenia SU- i MU-MIMO przy mobilnych klientach oraz mierz narzut czasu antenowego jawnego TxBF NDP sounding.',
      overview:
        'Nowoczesne karty katalogowe AP dumnie reklamują `4×4:4`, `8×8:8` czy łączne `11 Gbps` — tymczasem **ponad 90% firmowych smartfonów i czujników IoT to urządzenia `1×1` lub `2×2`!** Zrozumienie zapisu `T×R:SS` tłumaczy, dlaczego dodatkowe tory radiowe AP NADAL mają znaczenie (zysk odbiorczy MRC, dywersyfikacja STBC, sterowanie TxBF), czemu **DL/UL MU-MIMO** często rozczarowuje w mobilnych biurach i jak **jawny sounding (`NDP/CBF`)** po cichu spala airtime.',
      keyConcepts: [
        {
          term: 'Notacja MIMO `T × R : SS` (tory radiowe vs strumienie przestrzenne)',
          detail: '`T` = tory nadawcze, `R` = tory odbiorcze, `SS` = niezależne strumienie przestrzenne. AP `4×4:2` ma 4 anteny/tory (zysk/dywersyfikacja), ale osiąga maksymalnie 2 jednoczesne strumienie dla pojedynczego klienta. Efektywne strumienie łącza = **`min(AP_SS, Client_SS)`** (laptop `2×2` połączony z AP `4×4:4` zawsze negocjuje maks. `2SS`!).'
        },
        {
          term: 'MRC (Maximal Ratio Combining) oraz STBC (Space-Time Block Coding)',
          detail: '**MRC** łączy kopie sygnału odebrane przez wiele anten AP w zgodnej fazie, podnosząc SNR (`~+3 dB` dla 2 torów, `~+6 dB` dla 4 torów w idealnym nieskorelowanym multipath). **STBC** nadaje nadmiarowe zakodowane kopie w przestrzeni i czasie (`np. 2×1` lub `4×2` tory > strumienie), poprawiając zasięg i niezawodność zamiast szczytowej przepustowości.'
        },
        {
          term: 'SU-MIMO vs DL/UL MU-MIMO i narzut TxBF Sounding',
          detail: '**SU-MIMO** wysyła wiele strumieni do *jednego* klienta; **MU-MIMO** dzieli strumienie między *wielu rozdzielonych przestrzennie* klientów (`np. dwóch 2×2 na AP 4×4`). Oba wymagają **Explicit Transmit Beamforming (TxBF)**: AP wysyła `NDP Announcement + NDP`, a każdy klient odsyła dużą ramkę **Compressed Beamforming Feedback (CBF)** — częsty ruch wymusza ciągłe odświeżanie CSI i pochłania realny airtime!'
        }
      ],
      architectureDetails: [
        'Dlaczego MU-MIMO błyszczy na papierze, ale zawodzi na korytarzach: MU-MIMO wymaga (a) rozdzielonych przestrzennie klientów o niskiej korelacji kanału, (b) zgodnych sterowników 802.11ac/ax/be MU grouping, (c) jednoczesnego buforowanego ruchu i (d) minimalnego ruchu, by CSI (Channel State Information) pozostała świeża. Przemieszczające się telefony dezaktualizują macierze sterujące w dziesiątki milisekund.',
        'Podatek czasu antenowego TxBF przy dużej gęstości: sondowanie ponad 40 klientów na niskich starszych MCS przez niespójne ramki CBF może pochłonąć znaczną część kanału (`5–15%+` w źle dostrojonych gęstych salach), dlatego OFDMA często daje bardziej przewidywalne korzyści dla małych pakietów.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nie dobieraj gęstości AP, zakładając, że `4×4:4` zapewni `4×` prędkości pojedynczemu laptopowi `2×2` lub skanerowi `1×1`. Zawsze licz MCS klienta na podstawie liczby strumieni **klienta** (`1SS` lub `2SS`), a dodatkowe tory AP traktuj jako zapas niezawodności uplink MRC.',
        'Deterministyczne wycofanie: zostaw domyślne ustawienia sounding/MU-MIMO na Catalyst 9800, dopóki zrzuty pakietów nie udowodnią nadmiernego udziału `NDP/CBF`; wyłączenie DL MU-MIMO testuj w odizolowanym pilotażowym profilu RF przed wdrożeniem globalnym.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja możliwości strumieni klienta oraz TxBF (Simulated)',
        'Referencyjne filtry Tshark — Wykrywanie narzutu TxBF NDP/CBF Sounding (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show wireless client ... detail` zwraca `Spatial Streams: 2` nawet przy połączeniu z AP `4×4:4` (ograniczenie klienta!). Liczniki `tshark` pozwalają ocenić, czy ramki `NDPA` (`0x15`) i Action No-Ack `CBF` (`0x0e`) nie rosną nieproporcjonalnie względem `QoS Data` (`0x28`).',
      comparisonTable: {
        title: 'Porównanie technik MIMO — cel, korzyść dla klienta i realne ograniczenia',
        headers: ['Technika', 'Główny cel', 'Działa ze starszym 1×1?', 'Rzeczywistość enterprise / uwaga'],
        rows: [
          ['**MRC (Receive)**', 'Wyższy SNR w uplink dzięki fazowemu sumowaniu', 'Tak (zysk po stronie AP)', 'Zawsze cenne — pomaga nawet słabym tagom IoT na `4×4` AP'],
          ['**STBC**', 'Niezawodność łącza i zasięg przez kodowanie nadmiarowe', 'Tak (dla zgodnych 802.11n+)', 'Zamienia szczytową prędkość na odporność na skraju komórki'],
          ['**TxBF (Explicit)**', 'Kierowanie wiązek energii wprost na klienta', 'Wymaga klienta z obsługą TxBF', 'Daje `~2–4 dB` SNR, kosztuje airtime na `NDPA/NDP/CBF`'],
          ['**SU-MIMO**', 'Wyższa przepustowość jednego klienta (`2–4SS`)', 'Limit `min(AP, Client)`', 'Dominujący tryb dla laptopów (`2×2`) i kart biurkowych'],
          ['**DL/UL MU-MIMO**', 'Równoległe strumienie do różnych przestrzennie klientów', 'Nie (grupa musi obsługiwać)', 'Najlepiej sprawdza się przy stacjonarnych odbiornikach o dużym ruchu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klient kupił AP Wi-Fi 6E `4×4:4` licząc na 4-strumieniowe prędkości laptopów, ale każdy laptop zatrzymuje się na PHY dla 2 strumieni',
          causes: [
            'Karty Wi-Fi Intel/Qualcomm w laptopach są klasy `2×2:2` (`min(4, 2) = 2` strumienie przestrzenne).'
          ],
          resolution: [
            'Wyjaśnij ograniczenie klienckie `T×R:SS`; podkreśl, że dwa dodatkowe tory AP nadal zapewniają zysk uplink MRC SNR, precyzję TxBF i potencjał równoległości MU-MIMO dla dwóch laptopów `2×2`.'
          ]
        },
        {
          symptom: 'Wysoka utylizacja kanału (`>65%`) przy skromnej przepustowości TCP w pełnej sali wykładowej z urządzeniami o małym ruchu',
          causes: [
            'Częste jawne sondowanie beamforming (`NDPA/NDP/CBF`) plus ramki zarządzające zużywają airtime bez przenoszenia danych użytkowych.'
          ],
          resolution: [
            'Wykonaj zrzut w monitor mode, aby zmierzyć udział `CBF` względem `QoS Data`; rozważ strojenie interwałów TxBF lub wyłączenie MU-MIMO, jeśli mobilni klienci nie uzyskują zysku z grupowania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli 95% użytkowników ma laptopy 2×2 lub skanery 1×1, po co kupować AP 4×4:4 zamiast 2×2:2?',
          a: 'B1-B2: Dodatkowe anteny pomagają AP lepiej słyszeć słabe urządzenia i precyzyjniej kierować sygnał. Szczegół Senior: cztery tory dają **odbiorczą dywersyfikację uplink `MRC`** (`~+3 dB` względem 2 torów idealnie), dokładniejsze kształtowanie wiązki **explicit TxBF**, nadmiarowość **STBC** i zapas na grupowanie **DL/UL MU-MIMO** (np. dwóch klientów `2×2` lub czterech `1×1` naraz).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego MU-MIMO w realnym biurze daje mniejsze zyski, niż obiecują slajdy marketingowe?',
          a: 'B1-B2: Ludzie się przemieszczają, a większość ruchu to małe pakiety. Szczegół Principal: MU-MIMO wymaga nieskorelowanych przestrzennie stacjonarnych klientów, równoczesnych dużych kolejek danych i aktualnej CSI. Mobilność wymusza częsty **NDPA/NDP/CBF sounding**, zużywając airtime — dlatego **OFDMA** często wygrywa z MU-MIMO przy małych pakietach enterprise.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między `4×4:2` a `4×4:4`?',
          a: 'B1-B2: Oba mają 4 anteny, ale `:2` wysyła naraz tylko 2 niezależne strumienie danych, a `:4` może wysłać 4. Szczegół Senior: AP `4×4:2` zachowuje pełny zysk 4 torów MRC/TxBF/STBC dla klientów `1×1` i `2×2`, natomiast `4×4:4` podwaja maksymalną łączną pojemność MU-MIMO lub rzadkich klientów `4SS`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ramki generują narzut „sounding overhead” w jawnym beamforming?',
          a: 'B1-B2: AP pyta klientów, jak wygląda kanał radiowy, a klienci odsyłają raporty. Szczegół Principal: AP nadaje **NDPA** (NDP Announcement), następnie **NDP** (Null Data Packet); każdy wywołany odbiorca odsyła ramkę Action No-Ack **Compressed Beamforming Feedback (CBF)** zawierającą macierz sterowania CSI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz możliwości klientów i audyt narzutu Sounding',
        objectives: [
          'Dopasować specyfikację sprzętową `T×R:SS` do realnych limitów PHY',
          'Porównać opłacalność MRC względem MU-MIMO'
        ],
        steps: [
          'Zinwentaryzuj 5 rzeczywistych urządzeń (laptop, smartfon, czujnik IoT, skaner ręczny, gogle VR) według `T×R:SS` i generacji Wi-Fi.',
          'Oblicz maksymalną liczbę strumieni przestrzennych na łącze dla AP `2×2:2` vs `4×4:4` oraz oszacuj teoretyczną przewagę SNR z MRC.',
          'Przygotuj 5-punktową listę filtrów Wireshark do wykrywania nadmiernych ramek sounding `NDPA`/`CBF` w śladzie monitor mode.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. wifi-rf-ofdma-ru-mcs-gi
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-ofdma-ru-mcs-gi',
    {
      title: 'Ресурсні одиниці OFDMA (RU), модуляція QAM (64–4096-QAM), швидкості кодування, MCS та Guard Intervals',
      designBrief:
        'Зв’яжіть порядок модуляції (від BPSK до 4096-QAM), коефіцієнти завадостійкого кодування FEC (`1/2`–`5/6`), розбиття піднесучих на RU в OFDMA та Guard Intervals (`0.8 / 1.6 / 3.2 µs`) безпосередньо з вимогами SINR та ефективністю пакетів.',
      overview:
        'До появи Wi-Fi 6 (`802.11ax`) технологія OFDM віддавала **весь канал** одному клієнту за раз — тобто крихітний VoIP-кадр `64-byte` або TCP ACK марнував увесь слот airtime 20/40/80 MHz. **OFDMA** нарізає канал на **Resource Units (RUs)**, дозволяючи до `9` клієнтам (у 20 MHz) передавати паралельно за командою Trigger Frames. Водночас **індекс MCS** поєднує щільність модуляції (**біт на символ**: від 1 до 12) із **coding rate** FEC (`1/2`–`5/6`), обмінюючи стійкість до шуму на сиру швидкість PHY.',
      keyConcepts: [
        {
          term: 'OFDMA Resource Units (RUs) та Multi-RU (MRU)',
          detail: 'У `802.11ax` (`HE`) канал `20 MHz` ділиться до `9×26-tone`, `4×52-tone`, `2×106-tone` або `1×242-tone` RU (`80 MHz` додає `996-tone`, до `37×26-tone`). У `802.11be` (`EHT` / Wi-Fi 7) додано **Multi-RU (MRU)** і **preamble puncturing**, що дозволяє обходити вузькосмугову заваду й зберігати решту піднесучих активними.'
        },
        {
          term: 'Щільність модуляції (QAM) та коефіцієнт кодування FEC',
          detail: '`BPSK` = 1 біт/піднесуча, `QPSK` = 2, `16-QAM` = 4, `64-QAM` = 6, `256-QAM` = 8, `1024-QAM` (`HE`) = 10, **`4096-QAM` (`EHT`) = 12 біт**. Coding rate (`1/2`, `2/3`, `3/4`, `5/6`) визначає частку корисних даних відносно надлишковості. Вищий QAM щільніше пакує точки сузір’я — вимагаючи експоненційно кращого EVM/SINR!'
        },
        {
          term: 'Тривалість символу OFDM та Guard Interval (GI / Cyclic Prefix)',
          detail: '`802.11a/g/n/ac`: `3.2 µs` DFT + `0.8 µs` GI (`4.0 µs` разом) або `0.4 µs` Short GI (`3.6 µs`). `802.11ax/be` вчетверо збільшили щільність піднесучих (`4×` довший символ!): **`12.8 µs` DFT** + **`0.8 µs` / `1.6 µs` / `3.2 µs` GI** (`13.6 / 14.4 / 16.0 µs`), скоротивши втрати GI із `20%` (`0.8/4.0`) до `~5.9%` (`0.8/13.6`) та поліпшивши стійкість до зовнішнього multipath!'
        }
      ],
      architectureDetails: [
        'Чому 4096-QAM (Wi-Fi 7) рідко підвищує середню кампусну пропускну здатність: перехід із `1024-QAM` (10 біт) на `4096-QAM` (12 біт) дає лише **`+20%`** сирої бітової щільності (`12/10`), але вимагає на **`~5–6 dB` вищого SINR** — тож активується лише зовсім поруч із AP у чистих зонах прямої видимості 6 GHz.',
        'Накладні витрати Trigger Frame та Buffer Status Report (BSR): UL OFDMA працює лише тоді, коли AP опитує клієнтів (`BSRP`), планує RU через **Basic Trigger Frame** та отримує синхронні відповіді, вирівняні за часом і потужністю Tx. Для масового завантаження одного клієнта чистий SU-OFDM на повні `242/484/996` тонів кращий за роздроблені RU.',
        'Передумова та попередження про ризик: використання `0.4 µs` Short GI (старі `n/ac`) або `0.8 µs` GI (`ax/be`) у великих сталевих складах із довгими відбиттями (`delay spread > 0.8 µs`) збільшує міжсимвольну інтерференцію (ISI) та помилки CRC, змушуючи знижувати MCS.',
        'Детермінований відкат: залишайте GI в режимі адаптивного/auto у RF-профілях Catalyst 9800; якщо захоплення на відкритому повітрі чи в сталевому цеху показують високі помилки FCS за стабільного RSSI, оцініть збільшення GI (`1.6/3.2 µs` на `ax/be`) або вимкнення Short GI у пілотному профілі.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка налаштувань HE/EHT MCS та OFDMA (Simulated)',
        'Розрахунок точної сирої швидкості PHY HE/EHT для одного потоку — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python підтверджує точні IEEE PHY-швидкості `1SS` на `20 MHz` для HE/EHT: `MCS 0 = 8.60 / 7.31 Mbps`, `MCS 9 = 114.71 / 97.50 Mbps`, `MCS 11 = 143.38 / 121.88 Mbps`, а Wi-Fi 7 `MCS 13 (4096-QAM 5/6) = 172.06 / 146.25 Mbps`.',
      comparisonTable: {
        title: 'Вибрані індекси HE/EHT MCS (20 MHz, 1SS, GI = 0.8 µs та орієнтовна потреба в SNR)',
        headers: ['MCS', 'Модуляція (біт/тон)', 'Coding Rate', 'PHY 1SS 20 MHz', 'Орієнтовний потрібний SNR*'],
        rows: [
          ['`MCS 0`', 'BPSK (1)', '`1/2`', '`8.6 Mbps`', '`~4–6 dB` (стійкий край)'],
          ['`MCS 4`', '16-QAM (4)', '`3/4`', '`51.6 Mbps`', '`~13–16 dB`'],
          ['`MCS 7`', '64-QAM (6)', '`5/6`', '`86.0 Mbps`', '`~22–25 dB`'],
          ['`MCS 9`', '256-QAM (8)', '`5/6`', '`114.7 Mbps`', '`~28–31 dB`'],
          ['`MCS 11`', '1024-QAM (10)', '`5/6`', '`143.4 Mbps`', '`~34–38 dB`'],
          ['`MCS 13` (EHT)', '4096-QAM (12)', '`5/6`', '`172.1 Mbps`', '`~40–45 dB` (коротка LOS)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ноутбуки Wi-Fi 6E за 10 m від AP ніколи не піднімаються вище MCS 7–8, хоча сигнал становить `-58 dBm`',
          causes: [
            'Рівень шуму або просочування сусіднього каналу стискають SNR/SINR нижче `~28–36 dB`, необхідних для 256/1024-QAM.',
            'Клієнтський адаптер або радіо AP мають баг старого драйвера/прошивки, що обмежує MCS при зростанні ретраїв.'
          ],
          resolution: [
            'Виміряйте SINR та не-Wi-Fi/ACI утилізацію спектроаналізатором; переконайтеся, що ширина каналу не додає зайвого шуму (штраф `80/160 MHz`).'
          ]
        },
        {
          symptom: 'На Catalyst 9800 OFDMA ніби увімкнений, але в захопленнях пакетів переважають однокористувацькі кадри',
          causes: [
            'Слабке навантаження (немає одночасних пакетів у чергах для кількох клієнтів) або переважно старі клієнти `802.11n/ac`, несумісні з HE RU.'
          ],
          resolution: [
            'Пам’ятайте, що OFDMA активується за потреби при **конкуренції та мультиклієнтській черзі** — згенеруйте паралельний трафік малих пакетів на HE-клієнтах, щоб побачити Trigger Frames.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Wi-Fi 6 OFDMA допомагає щільному стадіону більше, ніж Wi-Fi 5 SU-OFDM, навіть за однакового індексу MCS?',
          a: 'B1-B2: Він дозволяє кільком клієнтам розділити одне вікно передавання замість очікування черги для крихітних пакетів. Детальніше рівня Senior: у CSMA/CA кожен маленький ACK чи VoIP-кадр платить накладні витрати DIFS/backoff/преамбули (`~100–200 µs`). OFDMA ділить канал на `26/52/106-tone` RU, розподіляючи ці витрати одразу на кількох клієнтів.',
          difficulty: 'Principal'
        },
        {
          q: 'Наскільки швидший Wi-Fi 7 `4096-QAM` за Wi-Fi 6 `1024-QAM` при однаковій ширині каналу й потоках?',
          a: 'B1-B2: Лише на 20%, і то прямо біля AP. Детальніше рівня Principal: `12 біт / 10 біт = 1.20×` (`+20%`). Оскільки відстань між точками сузір’я різко зменшується, `4096-QAM` потребує приблизно на `+5–6 dB` вищого SINR — тому головний приріст швидкості Wi-Fi 7 дають канали `160/320 MHz` і MLO, а не 4096-QAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому стандарт `802.11ax` зробив символи OFDM учетверо довшими (`12.8 µs` проти `3.2 µs`)?',
          a: 'B1-B2: Довші символи значно зменшують частку втрат на Guard Interval і краще борються з луною надворі. Детальніше рівня Principal: інтервал піднесучих звузили вчетверо (`312.5 kHz` → `78.125 kHz`), зберігши ширину каналу з 4× більшою кількістю тонів. `0.8 µs` GI дає лише `5.9%` накладних витрат (`проти 20%` у `802.11a/g/n`), а `3.2 µs` GI протистоїть сильному промисловому/вуличному multipath.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи усуває увімкнення `OFDMA` автоматично гальмування каналу одним повільним клієнтом `802.11b`?',
          a: 'B1-B2: Ні — старі клієнти не вміють користуватись OFDMA RU. Детальніше рівня Senior: OFDMA планує лише станції `802.11ax/be` (`HE`/`EHT`). Старі клієнти `802.11a/b/g/n/ac` усе одно змагаються через класичний CSMA/CA за весь канал — низькі застарілі швидкості треба вимикати окремо.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Калькулятор швидкостей MCS та аналіз ефективності Guard Interval',
        objectives: [
          'Відтворити швидкості IEEE 802.11ax/be з базових формул',
          'Обчислити точний відсоток накладних витрат GI у різних поколіннях'
        ],
        steps: [
          'Розширте Python-скрипт для `40 MHz` (`468` тонів даних), `80 MHz` (`980` тонів) і `2SS` (`×2`) та звірте результати з формулами `mcsindex.com`.',
          'Обчисліть частку витрат GI: `GI / (DFT + GI)` для `802.11ac` (`0.8/4.0`, `0.4/3.6`) проти `802.11ax` (`0.8/13.6`, `1.6/14.4`, `3.2/16.0`).',
          'Поясніть, чому `MCS 11` вимагає на `~10–12 dB` вищого SINR, ніж `MCS 7`, попри однакову ширину каналу.'
        ]
      }
    },
    {
      title: 'Jednostki zasobów OFDMA (RU), modulacja QAM (64–4096-QAM), sprawność kodowania, MCS i Guard Intervals',
      designBrief:
        'Powiąż rząd modulacji (od BPSK do 4096-QAM), sprawność kodowania korekcyjnego FEC (`1/2`–`5/6`), podział podnośnych na RU w OFDMA oraz Guard Intervals (`0.8 / 1.6 / 3.2 µs`) bezpośrednio z wymaganiami SINR i efektywnością pakietów.',
      overview:
        'Przed Wi-Fi 6 (`802.11ax`) OFDM oddawało **cały kanał** jednemu klientowi naraz — więc malutka ramka VoIP `64-byte` lub TCP ACK marnowała cały slot airtime 20/40/80 MHz. **OFDMA** dzieli kanał na **Resource Units (RUs)**, umożliwiając nawet `9` klientom (w 20 MHz) równoległe nadawanie z użyciem Trigger Frames. Tymczasem **indeks MCS** łączy gęstość modulacji (**bity na symbol**: 1 do 12) ze **sprawnością kodowania** FEC (`1/2`–`5/6`), wymieniając odporność na szum na surową prędkość PHY.',
      keyConcepts: [
        {
          term: 'Jednostki OFDMA Resource Units (RUs) i Multi-RU (MRU)',
          detail: 'W `802.11ax` (`HE`) kanał `20 MHz` dzieli się na maks. `9×26-tone`, `4×52-tone`, `2×106-tone` lub `1×242-tone` RU (`80 MHz` dodaje `996-tone`, do `37×26-tone`). `802.11be` (`EHT` / Wi-Fi 7) wprowadza **Multi-RU (MRU)** i **preamble puncturing**, omijając wąskopasmowe zakłócenia przy zachowaniu pozostałych podnośnych.'
        },
        {
          term: 'Gęstość modulacji (QAM) i sprawność kodowania FEC',
          detail: '`BPSK` = 1 bit/podnośna, `QPSK` = 2, `16-QAM` = 4, `64-QAM` = 6, `256-QAM` = 8, `1024-QAM` (`HE`) = 10, **`4096-QAM` (`EHT`) = 12 bitów**. Coding rate (`1/2`, `2/3`, `3/4`, `5/6`) określa stosunek danych użytkowych do nadmiarowości. Wyższy QAM upycha punkty konstelacji bliżej siebie — wymagając wykładniczo lepszego EVM/SINR!'
        },
        {
          term: 'Czas trwania symbolu OFDM i Guard Interval (GI / Cyclic Prefix)',
          detail: '`802.11a/g/n/ac`: `3.2 µs` DFT + `0.8 µs` GI (`4.0 µs` łącznie) lub `0.4 µs` Short GI (`3.6 µs`). `802.11ax/be` poczwórnie zagęściło podnośne (`4×` dłuższy symbol!): **`12.8 µs` DFT** + **`0.8 µs` / `1.6 µs` / `3.2 µs` GI** (`13.6 / 14.4 / 16.0 µs`), zbijając narzut GI z `20%` (`0.8/4.0`) do `~5.9%` (`0.8/13.6`) i poprawiając odporność na multipath na zewnątrz!'
        }
      ],
      architectureDetails: [
        'Dlaczego 4096-QAM (Wi-Fi 7) rzadko podnosi średnią przepustowość w kampusie: skok z `1024-QAM` (10 bitów) na `4096-QAM` (12 bitów) daje tylko **`+20%`** surowej gęstości bitów (`12/10`), lecz wymaga o **`~5–6 dB` wyższego SINR** — włącza się więc tylko bardzo blisko AP w czystych komórkach 6 GHz z widocznością LOS.',
        'Narzut Trigger Frame i Buffer Status Report (BSR): UL OFDMA działa dopiero wtedy, gdy AP odpytuje klientów (`BSRP`), przydziela RU przez **Basic Trigger Frame** i odbiera zsynchronizowane czasowo i mocowo odpowiedzi. Dla pojedynczego pobierania dużego pliku czysty SU-OFDM na pełnych `242/484/996` tonach pokonuje podzielone RU.',
        'Warunek wstępny i ostrzeżenie o ryzyku: stosowanie `0.4 µs` Short GI (starsze `n/ac`) lub `0.8 µs` GI (`ax/be`) w wielkich stalowych magazynach z długimi odbiciami (`delay spread > 0.8 µs`) nasila interferencję międzysymbolową (ISI) i błędy CRC, wymuszając spadek MCS.',
        'Deterministyczne wycofanie: zostaw GI jako adaptacyjne/auto w profilach RF Catalyst 9800; jeśli zrzuty z hal stalowych lub zewnątrz wykazują wysokie błędy FCS przy stałym RSSI, przetestuj wydłużenie GI (`1.6/3.2 µs` dla `ax/be`) lub wyłączenie Short GI w profilu pilotażowym.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja konfiguracji HE/EHT MCS oraz OFDMA (Simulated)',
        'Obliczanie dokładnej surowej prędkości PHY HE/EHT (1 strumień) — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python weryfikuje dokładne prędkości IEEE PHY `1SS` dla `20 MHz` w HE/EHT: `MCS 0 = 8.60 / 7.31 Mbps`, `MCS 9 = 114.71 / 97.50 Mbps`, `MCS 11 = 143.38 / 121.88 Mbps`, a Wi-Fi 7 `MCS 13 (4096-QAM 5/6) = 172.06 / 146.25 Mbps`.',
      comparisonTable: {
        title: 'Wybrane indeksy HE/EHT MCS (20 MHz, 1SS, GI = 0.8 µs vs orientacyjne wymaganie SNR)',
        headers: ['MCS', 'Modulacja (bity/ton)', 'Coding Rate', 'PHY 1SS 20 MHz', 'Orientacyjny wymagany SNR*'],
        rows: [
          ['`MCS 0`', 'BPSK (1)', '`1/2`', '`8.6 Mbps`', '`~4–6 dB` (odporny brzeg)'],
          ['`MCS 4`', '16-QAM (4)', '`3/4`', '`51.6 Mbps`', '`~13–16 dB`'],
          ['`MCS 7`', '64-QAM (6)', '`5/6`', '`86.0 Mbps`', '`~22–25 dB`'],
          ['`MCS 9`', '256-QAM (8)', '`5/6`', '`114.7 Mbps`', '`~28–31 dB`'],
          ['`MCS 11`', '1024-QAM (10)', '`5/6`', '`143.4 Mbps`', '`~34–38 dB`'],
          ['`MCS 13` (EHT)', '4096-QAM (12)', '`5/6`', '`172.1 Mbps`', '`~40–45 dB` (krótki LOS)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Laptopy Wi-Fi 6E stojące 10 m od AP nigdy nie przekraczają MCS 7–8, mimo sygnału `-58 dBm`',
          causes: [
            'Tło szumów lub przenikanie z kanału sąsiedniego zbijają SNR/SINR poniżej `~28–36 dB` potrzebnych dla 256/1024-QAM.',
            'Karta klienta lub radio AP działają ze starym błędem sterownika/firmware ograniczającym MCS przy wzroście retransmisji.'
          ],
          resolution: [
            'Zmierz SINR i utylizację non-Wi-Fi/ACI analizatorem widma; sprawdź, czy szerokość kanału nie wprowadza nadmiernego szumu (kara `80/160 MHz`).'
          ]
        },
        {
          symptom: 'OFDMA wygląda na włączone w Catalyst 9800, lecz zrzuty pakietów pokazują głównie ramki jednego użytkownika',
          causes: [
            'Lekkie obciążenie ruchem (brak równolegle kolejkowanych pakietów wielu klientów) lub przewaga starszych klientów `802.11n/ac` niekwalifikujących się do HE RU.'
          ],
          resolution: [
            'Pamiętaj, że OFDMA uruchamia się oportunistycznie przy **współzawodnictwie i kolejce wielu klientów** — wygeneruj równoległy ruch małych pakietów na klientach HE, aby zaobserwować Trigger Frames.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego OFDMA w Wi-Fi 6 pomaga na zatłoczonym stadionie bardziej niż SU-OFDM w Wi-Fi 5 nawet przy identycznym MCS?',
          a: 'B1-B2: Pozwala wielu klientom dzielić jedno okno transmisji zamiast czekać na kolej dla małych pakietów. Szczegół Senior: w CSMA/CA każda drobna ramka ACK czy VoIP generuje narzut DIFS/backoff/preambuły (`~100–200 µs`). OFDMA dzieli kanał na `26/52/106-tone` RU, rozkładając ten narzut równocześnie na kilku klientów.',
          difficulty: 'Principal'
        },
        {
          q: 'O ile szybsze jest `4096-QAM` w Wi-Fi 7 od `1024-QAM` w Wi-Fi 6 przy tej samej szerokości i liczbie strumieni?',
          a: 'B1-B2: Tylko o 20%, i to tuż obok AP. Szczegół Principal: `12 bitów / 10 bitów = 1.20×` (`+20%`). Ponieważ odstępy w konstelacji gwałtownie maleją, `4096-QAM` wymaga o ok. `+5–6 dB` wyższego SINR — dlatego największe skoki prędkości Wi-Fi 7 przynoszą pasma `160/320 MHz` oraz MLO, nie 4096-QAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `802.11ax` wydłużyło symbole OFDM czterokrotnie (`12.8 µs` vs `3.2 µs`)?',
          a: 'B1-B2: Dłuższe symbole drastycznie zmniejszają stratę na Guard Interval i lepiej radzą sobie z echem na zewnątrz. Szczegół Principal: odstęp podnośnych zwężono `4×` (`312.5 kHz` → `78.125 kHz`), utrzymując pasmo przy 4× większej liczbie tonów. `0.8 µs` GI to tylko `5.9%` narzutu (`vs 20%` w `802.11a/g/n`), a `3.2 µs` GI chroni przed silnym multipath przemysłowym/zewnętrznym.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy włączenie `OFDMA` automatycznie naprawi spowalnianie kanału przez jednego powolnego klienta `802.11b`?',
          a: 'B1-B2: Nie — starsi klienci nie potrafią korzystać z OFDMA RU. Szczegół Senior: OFDMA obsługuje wyłącznie stacje `802.11ax/be` (`HE`/`EHT`). Klienci `802.11a/b/g/n/ac` nadal walczą klasycznym CSMA/CA o cały kanał — wolne starsze prędkości trzeba wyłączyć oddzielnie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalkulator prędkości MCS i analiza efektywności Guard Interval',
        objectives: [
          'Odtworzyć prędkości IEEE 802.11ax/be z równań podstawowych',
          'Obliczyć dokładny udział procentowy narzutu GI między generacjami'
        ],
        steps: [
          'Rozbuduj skrypt Python o `40 MHz` (`468` tonów danych), `80 MHz` (`980` tonów) i `2SS` (`×2`) oraz zweryfikuj ze wzorami `mcsindex.com`.',
          'Policz narzut GI: `GI / (DFT + GI)` dla `802.11ac` (`0.8/4.0`, `0.4/3.6`) vs `802.11ax` (`0.8/13.6`, `1.6/14.4`, `3.2/16.0`).',
          'Wyjaśnij, czemu `MCS 11` wymaga o `~10–12 dB` wyższego SINR niż `MCS 7` przy tej samej szerokości kanału.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. wifi-rf-phy-vs-app-airtime
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-phy-vs-app-airtime',
    {
      title: 'Швидкість PHY проти реального TCP/App Throughput, накладні витрати CSMA/CA та математика Airtime',
      designBrief:
        'Зведіть розрив між рекламною швидкістю PHY (`1200 Mbps`) і реальним TCP goodput (`~50–65%` для одного клієнта в ідеалі, значно менше під навантаженням), покроково змоделюйте витрати CSMA/CA та обчисліть утилізацію airtime на клієнта.',
      overview:
        'Wi-Fi — це **напівдуплексне, спільне середовище на основі конкуренції** (`CSMA/CA`). Навіть один чистий ноутбук `2×2` Wi-Fi 6 зі швидкістю PHY `1201 Mbps` зазвичай досягає лише **`~600–750 Mbps` TCP goodput**, бо кожна транзакція сплачує фіксовані витрати: преамбула PHY, `SIFS`, `DIFS/AIFS`, випадкові слоти backoff, заголовки кадрів, `Block ACK`, ретраї та ефірний час beacon/probe. **Airtime**, а не кількість клієнтів, є справжньою валютою ємності Wi-Fi.',
      keyConcepts: [
        {
          term: 'Напівдуплексні витрати та типовий коефіцієнт ефективності',
          detail: 'В ідеальних чистих пакетах одного клієнта з агрегацією `A-MPDU` ефективність MAC/TCP досягає `~55–70%` від PHY. Без агрегації, на дрібних кадрах VoIP/IoT або повільних швидкостях (`6–12 Mbps`) ефективність падає нижче **`10–30%`**, оскільки фіксована тривалість преамбули/конкуренції переважає час корисних даних!'
        },
        {
          term: 'Бюджет таймінгів CSMA/CA (AIFS/DIFS, Slot, SIFS, ACK)',
          detail: 'Кожна серія кадрів витрачає: `DIFS/AIFS` (`34 µs` для BE у 5/6 GHz, слот `9 µs` × середній backoff `~67.5 µs` при CWmin=15) + `преамбула PHY (~40–52 µs)` + `дані` + `SIFS (16 µs)` + `ACK/Block ACK`. **Airtime визначає найповільніший відправник**, а не найшвидший!'
        },
        {
          term: 'Формула утилізації Airtime (на потік і сумарно)',
          detail: '`Airtime_Client = (Payload_Bits / Effective_PHY_bps) + Overhead_per_TXOP`. Загальна утилізація каналу = сума **Tx + Rx + Co-Channel Neighbor + Non-Wi-Fi Busy**. Важливо: **30 повільних кадрів `6 Mbps` здатні зайняти стільки ж ефірного часу, скільки 100 швидких пакетів `200+ Mbps`** — створюючи затори при малих Mbps!'
        }
      ],
      architectureDetails: [
        'Класична помилка планування ємності: ділення AP `1201 Mbps` PHY на `10 Mbps` на користувача для обіцянки «120 одночасних HD-користувачів» ігнорує напівдуплексний розподіл, реальну ефективність `50%` (`~600 Mbps`), співканальне повторне використання, службові витрати (`~10–15%`) і різнорідний набір клієнтських MCS.',
        'Airtime fairness проти пропускної здатності: один віддалений клієнт, що скотився до `6 Mbps` (без мінімальної обов’язкової швидкості або роумінгу), з’їдає у `20×` більше ефірного часу на кадр `1500-byte`, ніж близький клієнт на `120 Mbps` — гальмуючи *всіх* сусідів у каналі.',
        'Передумова та попередження про ризик: ніколи не оцінюйте насичення радіо виключно за графіками `Mbps` (лічильники байтів `SNMP`). Канал із трафіком лише `15 Mbps` може сягати **`>80%` утилізації airtime**, якщо він забитий повільними beacon, multicast, probe, ретраями або далекими IoT-датчиками.',
        'Детермінований відкат: зафіксуйте базову утилізацію airtime (`show ap auto-rf`, Ekahau/tshark) перед зміною EDCA/WMM, лімітів `A-MPDU` або порогів швидкості; негайно поверніть початковий профіль WMM/EDCA, якщо погіршаться MOS голосу або затримка.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Деталізація утилізації каналу (Simulated)',
        'Симулятор вартості Airtime (дрібні проти агрегованих кадрів) — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python ілюструє, чому агрегація визначає ефективність: `200 B @ 143.4 Mbps` дає лише **`9.35 Mbps` (`6.5%` ефективності)** через фіксовані витрати `160 µs`, тоді як `64 KB A-MPDU @ 143.4 Mbps` досягає **`137.39 Mbps` (`95.8%` сирого відношення L2 до врахування ретраїв і TCP ACK)**.',
      comparisonTable: {
        title: 'Ілюстративний реальний TCP Goodput проти заявленої PHY (один чистий клієнт, 1SS–2SS)',
        headers: ['Сценарій', 'Швидкість PHY', 'Орієнтовний TCP Goodput*', 'Головне вузьке місце'],
        rows: [
          ['`802.11ax` 20 MHz 2SS (MCS 11)', '`286.8 Mbps`', '`~170–210 Mbps`', 'Напівдуплексні витрати, TCP ACK, beacon'],
          ['`802.11ax` 40 MHz 2SS (MCS 11)', '`573.5 Mbps`', '`~340–420 Mbps`', 'Конкуренція CSMA/CA і розмір A-MPDU'],
          ['`802.11ax` 80 MHz 2SS (MCS 11)', '`1201 Mbps`', '`~650–800 Mbps`', 'CPU клієнта, SIFS/Block ACK, CCI'],
          ['`802.11be` 160 MHz 2SS (MCS 13)', '`2882 Mbps`', '`~1.5–2.1 Gbps`', 'Uplink 2.5G/5G mGig, чистий 6 GHz SNR'],
          ['25× VoIP/IoT телефонів (пакет `200B`)', '`54–144 Mbps`', '`~2–5 Mbps` сумарно!', 'Домінують фіксовані витрати преамбули/AIFS/backoff']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP показує `78%` утилізації каналу, хоча порт комутатора uplink передає лише `18 Mbps` сумарного трафіку',
          causes: [
            'Надмірний airtime на beacon/управління від 8+ SSID на низьких обов’язкових швидкостях, інтенсивний multicast/broadcast (`ARP`/`mDNS`), ретраї (`>25%`) або дрібні IoT-пакети з фіксованими преамбулами.'
          ],
          resolution: [
            'Скоротіть кількість SSID (оптимально `≤3–4`), підніміть мінімальну обов’язкову швидкість до `12/24 Mbps` (після аудиту старих пристроїв), оптимізуйте broadcast/multicast і перевірте % ретраїв.'
          ]
        },
        {
          symptom: 'Speedtest показує `110 Mbps` при PHY `286 Mbps` (20 MHz), і користувач скаржиться на несправну AP',
          causes: [
            'Очікування повнодуплексної ефективності Ethernet (~94%) замість напівдуплексної ефективності Wi-Fi (~55–65% у найкращому разі, нижче із сусідами).'
          ],
          resolution: [
            'Перевірте утилізацію каналу, RSSI/MCS і трафік сусідів; `~160–200 Mbps` фізично нормально для чистого PHY `286 Mbps` (а `110 Mbps` — при помірній конкуренції).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ноутбук із написом «1201 Mbps link speed» завантажує в iPerf3 лише ~650 Mbps?',
          a: 'B1-B2: Wi-Fi є напівдуплексним і витрачає чимало часу на очікування черги та підтвердження пакетів. Детальніше рівня Senior: `1201 Mbps` — односпрямована сира швидкість PHY. Відніміть `AIFS/DIFS`, випадковий backoff, преамбули PHY, `SIFS + Block ACK` (у зворотному напрямку), пакети TCP ACK, ретраї й beacon — реальний TCP goodput одного клієнта зазвичай становить `55–68%` від PHY у чистій комірці.',
          difficulty: 'Senior'
        },
        {
          q: 'Як AP може мати 80% утилізації ефіру, пропускаючи лише 15 Mbps користувацьких даних?',
          a: 'B1-B2: Велика кількість дрібних або повільних пакетів забирає час без перенесення багатьох байтів. Детальніше рівня Principal: фіксовані витрати (`~150+ µs` на TXOP) роблять малі кадри (IoT, VoIP, probe) надзвичайно дорогими за ефірним часом, що підсилюється повільними beacon (8 SSID на 6/1 Mbps), ретраями, multicast і передаваннями сусідніх AP на тому самому каналі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому агрегація кадрів `A-MPDU` критично важлива для гігабітних швидкостей сучасного Wi-Fi?',
          a: 'B1-B2: Вона об’єднує десятки пакетів за однією радіопреамбулою та одним підтвердженням. Детальніше рівня Principal: без агрегації кадр `1500-byte` на `1201 Mbps` займає лише `10 µs` корисних даних при `~150 µs` накладних витрат (`6%` ефективності!). Агрегація `64 KB–1 MB` зменшує частку втрат із `94%` до `<10–20%`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому архітектори ємності бездротових мереж рахують *airtime на клієнта* замість «50 користувачів на AP»?',
          a: 'B1-B2: Різні застосунки та рівні сигналу споживають зовсім різний обсяг ефірного часу. Детальніше рівня Senior: п’ять учасників відеоконференції на краю зони (`MCS 2`) можуть з’їсти більше ефірного часу, ніж п’ятдесят користувачів пошти на `MCS 9` біля AP. Моделювання airtime підсумовує `(bytes / PHY_rate) + fixed_overhead + retries` відносно безпечного бюджету каналу (часто ціляться у `≤50–70%` зайнятості для чутливих до затримки програм).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Таблиця бюджету ефірного часу (Airtime)',
        objectives: [
          'Перевести вимоги застосунків (Mbps + розмір пакета) у % airtime',
          'Довести вплив повільних старих клієнтів на межі зони'
        ],
        steps: [
          'Запустіть Python-скрипт airtime, порівнявши `200 B` проти `1500 B` і `64 KB A-MPDU` на `6 Mbps` і `143.4 Mbps`.',
          'Змоделюйте 30 складських сканерів (`50 kbps`, кадри `250 B`, сер. PHY `24 Mbps`) проти 15 ноутбуків Teams (`2 Mbps`, кадри `1200 B`, сер. PHY `143 Mbps`) на одному каналі `20 MHz`.',
          'Перевірте сумарний прогнозований airtime із урахуванням `12%` службових витрат beacon/probe та вирішіть, чи потрібна друга AP/канал.'
        ]
      }
    },
    {
      title: 'Prędkość PHY vs rzeczywisty throughput TCP/App, narzut CSMA/CA i matematyka utylizacji Airtime',
      designBrief:
        'Połącz reklamowaną prędkość PHY (`1200 Mbps`) z realnym goodputem TCP (`~50–65%` dla jednego klienta w idealnych warunkach, znacznie mniej przy współzawodnictwie), zamodeluj krok po kroku narzut CSMA/CA i oblicz utylizację airtime na klienta.',
      overview:
        'Wi-Fi jest **półdupleksowym, współdzielonym medium z rywalizacją o dostęp** (`CSMA/CA`). Nawet pojedynczy czysty laptop `2×2` Wi-Fi 6 z zestawionym PHY `1201 Mbps` osiąga zwykle jedynie **`~600–750 Mbps` TCP goodput**, ponieważ każda transakcja płaci stały narzut: preambuła PHY, `SIFS`, `DIFS/AIFS`, losowe szczeliny backoff, nagłówki ramek, `Block ACK`, retransmisje i czas antenowy beacon/probe. **Airtime**, a nie liczba klientów, jest prawdziwą walutą pojemności Wi-Fi.',
      keyConcepts: [
        {
          term: 'Narzut półdupleksu i typowy współczynnik sprawności',
          detail: 'W idealnych czystych seriach jednego klienta z agregacją `A-MPDU` sprawność MAC/TCP sięga `~55–70%` prędkości PHY. Bez agregacji, przy małych ramkach VoIP/IoT lub niskich prędkościach (`6–12 Mbps`), sprawność spada poniżej **`10–30%`**, bo stały czas preambuły/rywalizacji przytłacza właściwy ładunek!'
        },
        {
          term: 'Budżet czasowy CSMA/CA (AIFS/DIFS, Slot, SIFS, ACK)',
          detail: 'Każda wymiana ramek kosztuje: `DIFS/AIFS` (`34 µs` dla BE w 5/6 GHz, szczelina `9 µs` × średni backoff `~67.5 µs` przy CWmin=15) + `preambuła PHY (~40–52 µs)` + `dane` + `SIFS (16 µs)` + `ACK/Block ACK`. **Airtime jest zdominowany przez najwolniejszego nadawcę**, nie najszybszego!'
        },
        {
          term: 'Wzór na utylizację Airtime (na przepływ i łącznie)',
          detail: '`Airtime_Client = (Payload_Bits / Effective_PHY_bps) + Overhead_per_TXOP`. Całkowita utylizacja kanału = suma **Tx + Rx + Co-Channel Neighbor + Non-Wi-Fi Busy**. Uwaga: **30 wolnych ramek `6 Mbps` potrafi zająć dokładnie tyle samo czasu antenowego co 100 szybkich serii `200+ Mbps`** — powodując zator przy niskich Mbps!'
        }
      ],
      architectureDetails: [
        'Klasyczny błąd planowania pojemności: dzielenie `1201 Mbps` PHY przez `10 Mbps` na użytkownika, aby obiecać „120 równoczesnych użytkowników HD”, ignoruje półdupleks, realną sprawność `50%` (`~600 Mbps`), ponowne użycie kanałów, narzut zarządzania (`~10–15%`) i zróżnicowanie MCS klientów.',
        'Airtime fairness vs przepustowość: jeden odległy klient, który spadł na `6 Mbps` (bez minimalnej prędkości podstawowej lub roamingu), zużywa `20×` więcej czasu antenowego na ramkę `1500-byte` niż pobliski klient `120 Mbps` — spowalniając *każdego* sąsiada na kanale.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie oceniaj wysycenia radia wyłącznie po wykresach `Mbps` (liczniki bajtów `SNMP`). Kanał przesyłający zaledwie `15 Mbps` może przekraczać **`>80%` utylizacji airtime**, jeśli jest zatłoczony wolnymi beaconami, multicastem, probami, retransmisjami lub odległymi czujnikami IoT.',
        'Deterministyczne wycofanie: zapisz bazową utylizację airtime (`show ap auto-rf`, Ekahau/tshark) przed zmianą EDCA/WMM, limitów `A-MPDU` lub progów prędkości; natychmiast przywróć poprzedni profil WMM/EDCA przy pogorszeniu MOS głosu lub opóźnień.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Szczegółowy podział utylizacji kanału (Simulated)',
        'Symulator kosztu Airtime (małe vs agregowane ramki) — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python pokazuje, dlaczego agregacja decyduje o sprawności: `200 B @ 143.4 Mbps` daje jedynie **`9.35 Mbps` (`6.5%` sprawności)** z powodu stałego narzutu `160 µs`, natomiast `64 KB A-MPDU @ 143.4 Mbps` osiąga **`137.39 Mbps` (`95.8%` surowego stosunku L2 przed retransmisjami i TCP ACK)**.',
      comparisonTable: {
        title: 'Poglądowy realny TCP Goodput vs reklamowana prędkość PHY (1 czysty klient, 1SS–2SS)',
        headers: ['Scenariusz', 'Prędkość PHY', 'Orientacyjny TCP Goodput*', 'Główne wąskie gardło'],
        rows: [
          ['`802.11ax` 20 MHz 2SS (MCS 11)', '`286.8 Mbps`', '`~170–210 Mbps`', 'Narzut półdupleksu, TCP ACK, beacony'],
          ['`802.11ax` 40 MHz 2SS (MCS 11)', '`573.5 Mbps`', '`~340–420 Mbps`', 'Rywalizacja CSMA/CA i rozmiar A-MPDU'],
          ['`802.11ax` 80 MHz 2SS (MCS 11)', '`1201 Mbps`', '`~650–800 Mbps`', 'CPU klienta, SIFS/Block ACK, CCI'],
          ['`802.11be` 160 MHz 2SS (MCS 13)', '`2882 Mbps`', '`~1.5–2.1 Gbps`', 'Uplink 2.5G/5G mGig, czysty SNR 6 GHz'],
          ['25× telefonów VoIP/IoT (ramka `200B`)', '`54–144 Mbps`', '`~2–5 Mbps` łącznie!', 'Dominuje stały narzut preambuły/AIFS/backoff']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP zgłasza `78%` utylizacji kanału, mimo że port uplink przełącznika przesyła tylko `18 Mbps` ruchu łącznego',
          causes: [
            'Nadmierny czas antenowy na beacony/zarządzanie z ponad 8 SSID na niskich prędkościach podstawowych, duży ruch multicast/broadcast (`ARP`/`mDNS`), retransmisje (`>25%`) lub drobne pakiety IoT ze stałą preambułą.'
          ],
          resolution: [
            'Ogranicz liczbę SSID (optymalnie `≤3–4`), podnieś najniższą prędkość obowiązkową do `12/24 Mbps` (po audycie starszych urządzeń), ogranicz broadcast/multicast i zweryfikuj % retransmisji.'
          ]
        },
        {
          symptom: 'Test prędkości osiąga `110 Mbps` przy PHY `286 Mbps` (20 MHz), a użytkownik twierdzi, że AP jest uszkodzony',
          causes: [
            'Oczekiwanie pełnodupleksowej sprawności Ethernetu (~94%) zamiast półdupleksowej sprawności Wi-Fi (~55–65% w najlepszym wypadku, mniej z sąsiadami).'
          ],
          resolution: [
            'Sprawdź utylizację kanału, RSSI/MCS oraz ruch sąsiednich AP; `~160–200 Mbps` jest fizycznie normalne dla czystego PHY `286 Mbps` (a `110 Mbps` przy umiarkowanym współzawodnictwie).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego laptop pokazujący „1201 Mbps link speed” pobiera w iPerf3 tylko ok. 650 Mbps?',
          a: 'B1-B2: Wi-Fi działa w półdupleksie i poświęca dużo czasu na czekanie na kolej oraz potwierdzenia. Szczegół Senior: `1201 Mbps` to jednokierunkowa surowa prędkość PHY. Po odjęciu `AIFS/DIFS`, losowego backoff, preambuł PHY, `SIFS + Block ACK` (w drugą stronę), pakietów TCP ACK, retransmisji i beaconów realny jednokliencki goodput TCP ląduje zwykle w okolicy `55–68%` PHY w czystej komórce.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak AP może osiągnąć 80% utylizacji kanału przy zaledwie 15 Mbps danych użytkownika?',
          a: 'B1-B2: Dużo małych lub powolnych pakietów zjada czas, przenosząc niewiele bajtów. Szczegół Principal: stały narzut (`~150+ µs` na TXOP) sprawia, że małe ramki (IoT, VoIP, proby) są niezwykle kosztowne czasowo — dodatkowo pogarszają to wolne beacony (8 SSID @ 6/1 Mbps), retransmisje, multicast i nadawania współkanałowych sąsiadów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego agregacja ramek `A-MPDU` jest kluczowa dla gigabitowych prędkości nowoczesnego Wi-Fi?',
          a: 'B1-B2: Łączy dziesiątki pakietów pod jedną preambułą radiową i jednym potwierdzeniem. Szczegół Principal: bez agregacji ramka `1500-byte` przy `1201 Mbps` trwa tylko `10 µs` dla danych przy `~150 µs` narzutu (`6%` sprawności!). Agregacja `64 KB–1 MB` redukuje narzut z `94%` do `<10–20%`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci pojemności Wi-Fi liczą *airtime na klienta* zamiast zasady „50 użytkowników na AP”?',
          a: 'B1-B2: Różne aplikacje i poziomy sygnału zużywają skrajnie różne ilości czasu antenowego. Szczegół Senior: pięciu użytkowników wideokonferencji na brzegu komórki (`MCS 2`) może zająć więcej czasu niż pięćdziesięciu użytkowników poczty na `MCS 9` blisko AP. Modelowanie airtime sumuje `(bytes / PHY_rate) + fixed_overhead + retries` w bezpiecznym budżecie kanału (często celując w `≤50–70%` zajętości dla aplikacji wrażliwych na opóźnienia).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Arkusz budżetu czasu antenowego (Airtime)',
        objectives: [
          'Przeliczyć wymagania aplikacji (Mbps + rozmiar pakietu) na % airtime',
          'Wykazać wpływ wolnych starszych klientów na brzegu komórki'
        ],
        steps: [
          'Uruchom skrypt Python airtime porównujący `200 B` vs `1500 B` vs `64 KB A-MPDU` dla `6 Mbps` oraz `143.4 Mbps`.',
          'Zamodeluj 30 skanerów magazynowych (`50 kbps`, ramki `250 B`, śr. PHY `24 Mbps`) vs 15 laptopów Teams (`2 Mbps`, ramki `1200 B`, śr. PHY `143 Mbps`) współdzielących jeden kanał `20 MHz`.',
          'Sprawdź całkowity planowany airtime wraz z `12%` narzutu beacon/probe i zdecyduj, czy potrzebny jest drugi AP/kanał.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. wifi-rf-cci-aci-hidden-nearfar
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-cci-aci-hidden-nearfar',
    {
      title: 'CCI (співканальна конкуренція) проти ACI, прихований вузол (RTS/CTS) та ефект Near-Far',
      designBrief:
        'Розрізняйте ввічливу конкуренцію (`CCI`) та руйнівні спектральні колізії (`ACI`), оцінюйте, коли `RTS/CTS` допомагає або шкодить прихованим вузлам, і виявляйте заглушення приймача ефектом near-far у змішаних за потужністю розгортаннях.',
      overview:
        'Не кожна «інтерференція» Wi-Fi поводиться однаково! **Co-Channel Interference (CCI / точніше Co-Channel Contention)** змушує сусідні BSS ввічливо чекати черги через CSMA/CA — знижуючи швидкість, але без пошкодження кадрів. **Adjacent-Channel Interference (ACI)** частково перекриває спектр, *обминаючи* декодування преамбули, тож кадри зіштовхуються в ефірі як сміття! Додайте **приховані вузли** (два клієнти не чують один одного, але говорять до однієї AP) та **ефект near-far** (гучний клієнт біля AP заглушає тихого віддаленого клієнта), і ефективність каналу руйнується.',
      keyConcepts: [
        {
          term: 'CCI (ввічлива конкуренція) проти ACI (руйнівне перекриття)',
          detail: 'У **CCI** (однаковий канал) станції декодують преамбули 802.11 (`PD ≈ -82 dBm` для валідних Wi-Fi кадрів) та ввічливо поступаються — збільшуючи затримку airtime, але утримуючи низькі помилки CRC. В **ACI** (наприклад, 2.4 GHz ch 3 проти ch 1/6 або колізії вторинних каналів 5/6 GHz) станції сприймають перекриття як шум енергії (`ED ≈ -62 dBm`), передають одночасно і викликають **руйнівні колізії / сплески CRC**.'
        },
        {
          term: 'Проблема прихованого вузла та компроміс захисту RTS/CTS',
          detail: 'Клієнт A і клієнт B чують AP, але не чують один одного (цегляна колона або велика комірка). Обидва вважають ефір вільним і зіштовхуються на AP. **`RTS/CTS`** змушує AP повторити короткий кадр `CTS` із вектором тривалості `NAV`, який чують обидва клієнти. *Компроміс:* додає фіксовані витрати airtime на службові кадри перед **кожним** кадром, більшим за поріг (`dot11 rts-threshold`).'
        },
        {
          term: 'Ефект Near-Far та просторове повторне використання 802.11ax (BSS Coloring / OBSS-PD)',
          detail: 'Клієнт за 1 m від AP приходить із рівнем `-35 dBm`, тоді як далекий клієнт — із `-78 dBm` (`43 dB` розриву динамічного діапазону): гучний сигнал спричиняє десенсибілізацію AGC/приймача, маскуючи слабку станцію під час колізій. Водночас **`802.11ax` BSS Coloring + OBSS-PD** дає змогу AP обережно ігнорувати *слабких* віддалених співканальних сусідів (поріг від `-82` до `-62 dBm`) для кращого повторного використання ефіру.'
        }
      ],
      architectureDetails: [
        'Класичний гріх 2.4 GHz («1-3-5-7-9» або «2/4/8»): використання нестандартних перекритих каналів у 2.4 GHz перетворює нешкідливий ввічливий CCI на жорстокі колізії ACI, шкодячи **і** власним SSID, **і** сусіднім орендарям!',
        'Прихована пастка ACI для `40/80/160 MHz` у Wi-Fi 5/6/7: якщо AP1 працює на основному `ch 36` (`80 MHz = 36–48`), а AP2 випадково обрала основний `ch 44` (`20 MHz` чи `80 MHz`), їхні основні й вторинні підканали стикаються асиметрично — лише основні `20 MHz` мають повний захист CSMA/CA!',
        'Передумова та попередження про ризик: ніколи наосліп не знижуйте поріг `RTS/CTS` до `256 bytes` глобально у здоровому щільному офісі — додавання `RTS + SIFS + CTS + SIFS` перед кожним дрібним кадром відчутно знизить пропускну здатність каналу. Залишайте знижені пороги RTS лише для підтверджених зон прихованих вузлів (довгі проходи, розділені зали, високі `CRC/retry` тільки в uplink).',
        'Детермінований відкат: зафіксуйте базовий `RTS threshold` (за замовчуванням `2347 bytes` вимкнено) і налаштування `OBSS-PD` у RF-профілі Catalyst 9800; поверніть стандартні значення, якщо захоплення пакетів покажуть роздування частки RTS/CTS або зростання ретраїв після коригування.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка CCI/ACI та налаштування порогу RTS (Simulated)',
        'Еталонні фільтри Tshark — Виявлення ретраїв прихованих вузлів та співвідношення RTS/CTS (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Високе значення `wlan.fc.tods == 1 && wlan.fc.retry == 1` (ретраї uplink) за нормального RSSI downlink вказує на приховані вузли або завади в uplink. Увімкнення `rts-threshold 1000` викликає обмін керуючими кадрами `0x1b` (RTS) / `0x1c` (CTS) перед кадрами >1000 bytes.',
      comparisonTable: {
        title: 'Діагностична матриця: CCI проти ACI, прихованого вузла та ефекту Near-Far',
        headers: ['Явище', 'Першопричина', 'Патерн Retry / FCS', 'Основна протидія'],
        rows: [
          ['**CCI** (Co-Channel)', '2+ AP на одному каналі чують одна одну ≥`-82 dBm`', 'Висока затримка/зайнятість; **низькі** сплески CRC', 'Знизьте потужність Tx AP, оптимізуйте повторне використання каналів, спрямовані антени'],
          ['**ACI** (Adjacent-Ch)', 'Часткове перекриття спектральних масок (`ch 1 vs 3`)', '**Високі** ретраї та помилки CRC; непередбачувані розриви', 'Суворо дотримуйтесь `1/6/11` (2.4 GHz) і неперекритих планів 5/6 GHz'],
          ['**Hidden Node**', 'Два клієнти чують AP, але не чують один одного', 'Сильні колізії в **uplink** при нормальному downlink', 'Спершу виправте розміщення AP/LOS; потім точково `RTS/CTS`'],
          ['**Near-Far Effect**', 'Дуже близький потужний клієнт заглушає далекого слабкого', 'Далекі клієнти втрачають кадри під час активності близького', 'Вирівняйте розмір комірок AP, симетрію потужності Tx і щільність AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Двоє комплектувальників на протилежних кінцях стелажного проходу отримують 35% втрат пакетів, коли обидва одночасно завантажують дані, хоча поодинці працюють швидко',
          causes: [
            'Класична геометрія прихованого вузла: кути металевих стелажів або відстань не дають клієнтам A і B чути несучу один одного, тоді як обидва дістають центральної AP.'
          ],
          resolution: [
            'Перемістіть AP для взаємної видимості / менших комірок; якщо сталеві конструкції неминучі, проведіть пілот `rts-threshold` на відповідному RF-профілі та перевірте зниження ретраїв.'
          ]
        },
        {
          symptom: 'Сусідній орендар перейшов на 2.4 GHz `ch 4`, і ваші SSID на `ch 1` та `ch 6` раптом отримали шквал помилок CRC',
          causes: [
            'Інтерференція сусіднього каналу обминає ввічливе визначення преамбули CSMA/CA (розбіжність `ED` проти `PD`).'
          ],
          resolution: [
            'Узгодьте план `1/6/11` із сусідом по будівлі, якщо це можливо; інакше повністю переведіть корпоративні пристрої на 5 GHz / 6 GHz.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому досвідчені Wi-Fi інженери кажуть, що «CCI краще за ACI»?',
          a: 'B1-B2: На одному каналі AP ввічливо ходять по черзі; на перекритих каналах вони перебивають одна одну і псують дані. Детальніше рівня Senior: у **CCI** станції декодують преамбули IEEE 802.11 (`PD ≈ -82 dBm`) і чемно поступаються через CSMA/CA — втрачаючи пропускну здатність, але мінімізуючи ретраї. В **ACI** перекритий спектр не декодується чисто, викликаючи колізії аж до порога енергії (`ED ≈ -62 dBm`), що спричиняє шторми retry/FCS.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `RTS/CTS` пом’якшує проблему прихованого вузла і яка його прихована ціна?',
          a: 'B1-B2: Клієнт питає дозволу, а AP транслює таймер «тиші», який чують усі. Детальніше рівня Senior: клієнт A надсилає `RTS` → AP відповідає `CTS` із вектором тривалості `NAV`, який чує прихований клієнт B, змушуючи B мовчати до завершення Data + ACK. Ціна: кожен захищений кадр платить додатковий airtime на `RTS + SIFS + CTS + SIFS`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке `PD` (`-82 dBm`) проти `ED` (`-62 dBm`) у процедурі Clear Channel Assessment (CCA)?',
          a: 'B1-B2: Wi-Fi на 20 dB чутливіший до інших сигналів Wi-Fi, ніж до не-Wi-Fi шуму. Детальніше рівня Principal: **Preamble Detect (`PD`)** поступається на рівні ~`-82 dBm` для валідних кадрів 802.11 шириною 20 MHz. **Energy Detect (`ED`)** поступається лише на ~`-62 dBm` для нерозпізнаної RF-енергії (мікрохвильовки, радари, просочування ACI) — саме тому ACI і слабкі не-Wi-Fi джерела псують кадри замість ввічливого розподілу ефіру.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо надто агресивно підвищити поріг просторового повторного використання `OBSS-PD` в офісі?',
          a: 'B1-B2: AP занадто легко починають говорити одночасно із сусідами, спричиняючи колізії. Детальніше рівня Principal: підняття `OBSS-PD` від `-82 dBm` до `-62 dBm` збільшує кількість одночасних передавань, що корисно *лише* тоді, коли ваші клієнти зберігають великий запас SNR над ігнорованим співканальним сусідом — інакше кількість помилок кадрів різко зростає.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Класифікація CCI проти ACI та прихованого вузла за симптомами пакетів',
        objectives: [
          'Відрізняти ввічливе очікування від руйнівного пошкодження кадрів',
          'Кількісно оцінити накладні витрати RTS/CTS'
        ],
        steps: [
          'Обчисліть додатковий % airtime від `RTS/CTS` (`~110 µs` на службовій швидкості `6 Mbps`) для кадру `1500 B` на швидкості `143 Mbps` (`~84 µs` даних!).',
          'Складіть діагностичну таблицю на 3 рядки, що розрізняє CCI (низький CRC, висока зайнятість), ACI (високий CRC, нестандартний канал) і прихований вузол (`UL retries >> DL retries`).',
          'Перевірте межі неперекритих каналів 2.4 GHz (`ch 1: 2401–2423`, `ch 6: 2426–2448`, `ch 11: 2451–2473 MHz`).'
        ]
      }
    },
    {
      title: 'CCI (współzawodnictwo współkanałowe) vs ACI, ukryty węzeł (RTS/CTS) i efekt Near-Far',
      designBrief:
        'Diagnozuj uprzejme współzawodnictwo (`CCI`) w odróżnieniu od destrukcyjnych kolizji widmowych (`ACI`), oceniaj kiedy `RTS/CTS` pomaga lub szkodzi ukrytym węzłom oraz rozpoznawaj przesterowanie odbiornika efektem near-far przy zróżnicowanej mocy nadawania.',
      overview:
        'Nie każda „interferencja” Wi-Fi działa tak samo! **Co-Channel Interference (CCI / trafniej Co-Channel Contention)** zmusza sąsiednie BSS do grzecznego czekania w kolejce przez CSMA/CA — obniżając przepustowość bez uszkadzania ramek. **Adjacent-Channel Interference (ACI)** częściowo zachodzi widmowo, *omijając* dekodowanie preambuły, przez co ramki zderzają się w powietrzu jak szum! Dodaj **ukryte węzły** (dwaj klienci wzajemnie niewidoczni rozmawiający z jednym AP) oraz **efekt near-far** (głośny klient obok AP zagłuszający cichego klienta z daleka), a sprawność kanału się załamuje.',
      keyConcepts: [
        {
          term: 'CCI (uprzejme współzawodnictwo) vs ACI (destrukcyjne nakładanie)',
          detail: 'W **CCI** (ten sam kanał) stacje dekodują preambuły 802.11 (`PD ≈ -82 dBm` dla poprawnych ramek Wi-Fi) i grzecznie ustępują — wydłużając oczekiwanie airtime, ale trzymając niskie błędy CRC. W **ACI** (np. 2.4 GHz ch 3 vs ch 1/6 lub kolizje kanałów wtórnych 5/6 GHz) stacje traktują nakładanie jako szum energii (`ED ≈ -62 dBm`), nadają naraz i wywołują **destrukcyjne kolizje / skoki CRC**.'
        },
        {
          term: 'Problem ukrytego węzła i kompromis ochrony RTS/CTS',
          detail: 'Klient A i klient B słyszą AP, lecz nie słyszą siebie nawzajem (ceglany filar lub rozległa komórka). Obaj widzą wolne medium i zderzają się na AP. **`RTS/CTS`** wymusza na AP wysłanie krótkiej ramki `CTS` z wektorem czasu `NAV` słyszanym przez obu klientów. *Kompromis:* dodaje stały narzut airtime przed **każdą** ramką przekraczającą próg (`dot11 rts-threshold`).'
        },
        {
          term: 'Efekt Near-Far i ponowne użycie przestrzenne 802.11ax (BSS Coloring / OBSS-PD)',
          detail: 'Klient 1 m od AP dociera z mocą `-35 dBm`, a daleki klient z `-78 dBm` (`43 dB` różnicy dynamiki) — głośny sygnał przesterowuje AGC/odbiornik, maskując słabą stację przy kolizjach. Tymczasem **`802.11ax` BSS Coloring + OBSS-PD** pozwala AP ostrożnie ignorować *słabych* dalekich sąsiadów współkanałowych (próg od `-82` do `-62 dBm`) dla poprawy wykorzystania przestrzeni.'
        }
      ],
      architectureDetails: [
        'Klasyczny grzech 2.4 GHz („1-3-5-7-9” lub „2/4/8”): używanie niestandardowych nakładających się kanałów w 2.4 GHz zamienia niegroźne uprzejme CCI w brutalne kolizje ACI, szkodząc **zarówno** własnym SSID, **jak i** sąsiednim najemcom!',
        'Ukryta pułapka ACI dla `40/80/160 MHz` w Wi-Fi 5/6/7: gdy AP1 używa podstawowego `ch 36` (`80 MHz = 36–48`), a AP2 przypadkiem wybierze podstawowy `ch 44` (`20 MHz` lub `80 MHz`), ich podkanały kolidują asymetrycznie — tylko podstawowe `20 MHz` ma pełną ochronę CSMA/CA!',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie obniżaj na ślepo progu `RTS/CTS` do `256 bytes` globalnie w zdrowym gęstym biurze — dokładanie `RTS + SIFS + CTS + SIFS` przed każdą małą ramką wyraźnie obniży łączną przepustowość kanału. Ogranicz obniżony próg RTS do potwierdzonych stref ukrytych węzłów (długie alejki, podzielone sale, wysokie `CRC/retry` głównie w uplink).',
        'Deterministyczne wycofanie: zapisz bazowy `RTS threshold` (domyślnie `2347 bytes` wyłączony) oraz ustawienie `OBSS-PD` w profilu RF Catalyst 9800; wróć do wartości domyślnych, jeśli zrzuty pakietów pokażą nadmierną liczbę ramek RTS/CTS lub wzrost retransmisji po zmianie.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja CCI/ACI i strojenie progu RTS (Simulated)',
        'Referencyjne filtry Tshark — Wykrywanie retransmisji ukrytych węzłów i udziału RTS/CTS (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Wysokie `wlan.fc.tods == 1 && wlan.fc.retry == 1` (retransmisje uplink) przy prawidłowym RSSI downlink wskazują na ukryte węzły lub zakłócenia w uplink. Ustawienie `rts-threshold 1000` wyzwala wymianę ramek sterujących `0x1b` (RTS) / `0x1c` (CTS) przed ramkami >1000 bytes.',
      comparisonTable: {
        title: 'Macierz diagnostyczna: CCI vs ACI vs ukryty węzeł vs efekt Near-Far',
        headers: ['Zjawisko', 'Przyczyna źródłowa', 'Wzorzec Retry / FCS', 'Główne działanie zaradcze'],
        rows: [
          ['**CCI** (Co-Channel)', '2+ AP na tym samym kanale słyszą się ≥`-82 dBm`', 'Wysokie opóźnienie/zajętość; **niskie** skoki CRC', 'Obniż moc Tx AP, zacieśnij reużycie kanałów, anteny kierunkowe'],
          ['**ACI** (Adjacent-Ch)', 'Częściowe nakładanie masek widmowych (`ch 1 vs 3`)', '**Wysokie** retransmisje i błędy CRC; niestabilność', 'Wymuś ścisłe `1/6/11` (2.4 GHz) i rozłączne plany 5/6 GHz'],
          ['**Hidden Node**', 'Dwaj klienci słyszą AP, lecz nie słyszą siebie nawzajem', 'Ciężkie kolizje **uplink** przy poprawnym downlink', 'Najpierw popraw montaż AP/LOS; celowane `RTS/CTS` jako drugi krok'],
          ['**Near-Far Effect**', 'Bardzo bliski głośny klient zagłusza dalekiego słabego', 'Dalecy klienci gubią ramki podczas serii bliskiego', 'Wyrównaj rozmiar komórek AP, symetrię mocy Tx i gęstość AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwaj magazynierzy na przeciwnych końcach alejki mają 35% strat pakietów podczas jednoczesnego wysyłania, mimo że osobno działają szybko',
          causes: [
            'Klasyczna geometria ukrytego węzła: narożniki stalowych regałów lub dystans uniemożliwiają klientom A i B wyczucie nośnej drugiej strony, podczas gdy obaj docierają do środkowego AP.'
          ],
          resolution: [
            'Przestaw AP dla wzajemnej widoczności / mniejszych komórek; jeśli stalowe przeszkody są nieuniknione, przetestuj pilotażowo `rts-threshold` w danym profilu RF i potwierdź spadek retransmisji.'
          ]
        },
        {
          symptom: 'Sąsiedni najemca przeniósł się na 2.4 GHz `ch 4` i Twoje SSID na `ch 1` oraz `ch 6` nagle notują lawinę błędów CRC',
          causes: [
            'Interferencja sąsiedniego kanału omija uprzejmą detekcję preambuły CSMA/CA (rozbieżność `ED` vs `PD`).'
          ],
          resolution: [
            'Uzgodnij z sąsiadem plan `1/6/11`, jeśli to możliwe; w przeciwnym razie przenieś firmowe urządzenia całkowicie na 5 GHz / 6 GHz.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego doświadczeni inżynierowie Wi-Fi mówią, że „CCI jest lepsze od ACI”?',
          a: 'B1-B2: Na tym samym kanale AP grzecznie czekają na swoją kolej; na nakładających się kanałach przekrzykują się i psują dane. Szczegół Senior: w **CCI** stacje dekodują preambuły IEEE 802.11 (`PD ≈ -82 dBm`) i uprzejmie ustępują w CSMA/CA — tracąc przepustowość, ale minimalizując retransmisje. W **ACI** widmo się nie dekoduje czysto, więc kolizje wykrywa dopiero wyższy próg energii (`ED ≈ -62 dBm`), wywołując burze retry/FCS.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `RTS/CTS` łagodzi problem ukrytego węzła i jaki jest jego ukryty koszt?',
          a: 'B1-B2: Klient prosi o zgodę, a AP rozgłasza licznik „ciszy”, który słyszą wszyscy. Szczegół Senior: klient A wysyła `RTS` → AP odpowiada `CTS` z wektorem czasu `NAV` słyszanym przez ukrytego klienta B, uciszając go do końca Data + ACK. Koszt: każda chroniona ramka płaci dodatkowy airtime na `RTS + SIFS + CTS + SIFS`.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest `PD` (`-82 dBm`) vs `ED` (`-62 dBm`) w mechanizmie Clear Channel Assessment (CCA)?',
          a: 'B1-B2: Wi-Fi jest o 20 dB czulsze na inne sygnały Wi-Fi niż na szum niebędący Wi-Fi. Szczegół Principal: **Preamble Detect (`PD`)** wstrzymuje nadawanie przy ok. `-82 dBm` dla poprawnych ramek 802.11 szerokości 20 MHz. **Energy Detect (`ED`)** reaguje dopiero przy ok. `-62 dBm` na nierozpoznaną energię RF (mikrofalówki, radary, przeciek ACI) — stąd ACI i słabe źródła obce psują ramki zamiast grzecznie dzielić kanał.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy za bardzo zwiększymy agresywność ponownego użycia przestrzennego `OBSS-PD` w biurze?',
          a: 'B1-B2: AP zaczynają zbyt łatwo nadawać równocześnie z sąsiadami, powodując kolizje. Szczegół Principal: podnoszenie `OBSS-PD` z `-82 dBm` w stronę `-62 dBm` zwiększa liczbę równoległych transmisji, co pomaga *tylko wtedy*, gdy Twoi klienci utrzymują duży zapas SNR względem ignorowanego sąsiada współkanałowego — w przeciwnym razie błędy ramek rosną.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Klasyfikacja CCI vs ACI vs ukrytego węzła na podstawie objawów pakietów',
        objectives: [
          'Odróżniać uprzejme odraczanie od destrukcyjnego uszkodzenia ramek',
          'Oszacować narzut czasu antenowego RTS/CTS'
        ],
        steps: [
          'Oblicz dodatkowy % airtime wprowadzany przez `RTS/CTS` (`~110 µs` przy prędkości sterującej `6 Mbps`) dla ramki `1500 B` nadawanej z prędkością `143 Mbps` (`~84 µs` danych!).',
          'Stwórz 3-wierszową tabelę diagnostyczną rozróżniającą CCI (niskie CRC, wysoka zajętość), ACI (wysokie CRC, niestandardowy kanał) i ukryty węzeł (`UL retries >> DL retries`).',
          'Zweryfikuj krawędzie rozłącznych kanałów 2.4 GHz (`ch 1: 2401–2423`, `ch 6: 2426–2448`, `ch 11: 2451–2473 MHz`).'
        ]
      }
    }
  );

  // =========================================================================
  // 10. wifi-rf-cell-overlap-sticky-asymmetry
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-cell-overlap-sticky-asymmetry',
    {
      title: 'Проєктування перекриття комірок, sticky-клієнти, асиметрія потужності Tx і нюанси Band Steering',
      designBrief:
        'Проєктуйте передбачувані перемикання роумінгу без перевантаження поверху співканальним перекриттям, акуратно вирішуйте проблему «липких» клієнтів, балансуйте асиметрію потужності Tx AP і клієнта та уникайте крихких побічних ефектів band steering.',
      overview:
        'Роумінг — це **рішення на боці клієнта**: AP може радити (`802.11k/v`, `BSS Transition Management`), оптимізувати межі комірок (`TPC`/регулювання потужності) або неохоче виконувати deauth (крайній захід!), але **ніколи не може безпечно примусити** клієнта плавно перейти. Надто мале перекриття створює мертві зони між AP; надто велике (або AP на `23 dBm`, поки сканери шепочуть `11 dBm`) породжує **sticky-клієнтів**, що чіпляються за далеку AP на `6 Mbps` і руйнують голос/відео.',
      keyConcepts: [
        {
          term: 'Цілі перекриття комірок (орієнтир проєктування, а не абсолютний закон)',
          detail: 'Типові корпоративні евристики вказують **`~15–20%` крайового перекриття** для даних/мобільності та **`~20–30%`** для VoWi-Fi/швидких складських сканерів (вимірюється на цільовій межі хендовера на кшталт `-65 to -67 dBm`, а НЕ `-85 dBm`!). Пам’ятайте: видимість резервної AP (`2nd AP ≥ -67 to -72 dBm`) важливіша за точні кола, намальовані на плоскому плані CAD.'
        },
        {
          term: 'Sticky-клієнти та тригери роумінгу різних виробників',
          detail: 'Кожна ОС має власні пропрієтарні тригери: наприклад, Apple iOS історично сканує близько `-70 dBm` і перемикається, коли кандидат переважає поточну AP на `~8–12 dB`; деякі Windows/Android/IoT-сканери тримаються аж до `-80 dBm` до втрати кадрів! Надмірно потужні AP утримують клієнта вище його тригера довше потрібного — приковуючи до далекої повільної AP.'
        },
        {
          term: 'Асиметрія потужності Tx AP проти клієнта і застереження щодо Band Steering',
          detail: 'Якщо Tx AP = `20 dBm`, а Tx клієнта = `12 dBm`, клієнт бачить чудовий сигнал (`-65 dBm`) і сидить на місці, тоді як його слабкий `12 dBm` uplink падає! **Band Steering** (затримка/придушення відповідей probe на 2.4 GHz) здатен **зламати** повільні IoT-пристрої, затримати підключення/роумінг на секунди й узагалі не спрацювати для клієнтів із unicast/кешованим BSSID — натомість обирайте баланс потужності RF (`5/6 GHz` трохи вищі або рівні на межі комірки проти `2.4 GHz`) та `802.11v BTM`.'
        }
      ],
      architectureDetails: [
        'Чому потужність AP має відповідати потужності *клієнта*: налаштування 5 GHz AP у межах **`11–17 dBm`** у щільних офісах (при 2.4 GHz на **`~6–9 dB` нижче**, щоб компенсувати менші втрати FSPL і стін!) формує збалансовані двосторонні комірки та природну перевагу 5/6 GHz *без* хитрів із придушенням probe.',
        'Небезпечний антипатерн — агресивний `client kick / min-RSSI deauth`: примусові відключення за жорстким порогом RSSI часто спричиняють цикли пінг-понгу IoT/голосу або короткі розриви дзвінків, бо клієнт одразу перепідключається до тієї самої AP, якщо драйверу не подобаються альтернативи.',
        'Передумова та попередження про ризик: перед зміною `band-select` / `ClientLink` / `RX-SOP` або агресивних таймерів дисасоціації `802.11v` обов’язково протестуйте ваші найстаріші сканери штрих-кодів, медичні планшети та пристрої macOS/iOS у пілотній зоні.',
        'Детермінований відкат: експортуйте базовий RF-профіль і параметри `802.11k/v/r` WLAN перед тюнінгом; негайно вимкніть `band-select` або поверніть межі `tx-power` max/min у пілотному RF-тезі, якщо зростуть обриви під час роумінгу чи затримки приєднання.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Збалансована потужність RF 2.4 проти 5 GHz та перевірка 802.11k/v (Simulated)',
        'Аудит sticky-клієнтів нижче -75 dBm — CLI Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Зниження потужності AP на 2.4 GHz приблизно на `~6 dB` порівняно з 5 GHz вирівнює втрати поширення, тож дводіапазонні клієнти природно бачать сильніший або рівний RSSI на 5 GHz без ризику тайм-аутів придушення probe. Списки сусідів `802.11k/v` скорочують час активного сканування під час роумінгу.',
      comparisonTable: {
        title: 'Механізми керування діапазоном і оптимізації роумінгу — надійність проти ризику',
        headers: ['Механізм', 'Як працює', 'Сумісність / побічні ефекти', 'Рекомендація архітектора'],
        rows: [
          ['**Збалансована потужність Tx** (`2.4 < 5 ≤ 6 GHz`)', 'Компенсує різницю FSPL діапазонів `~6–8 dB`', '100% безпечно за стандартом; жодних трюків', '**Перший вибір** у кожному корпоративному проєкті'],
          ['**`802.11k` Neighbor Reports**', 'AP передає клієнту перелік каналів сусідніх AP', 'Широко підтримується; скорочує затримки сканування', '**Вмикати** на мобільних WLAN'],
          ['**`802.11v` BSS Transition (BTM)**', 'AP ввічливо радить кращий BSSID (`load/RSSI`)', 'Враховується сучасними iOS/Android/Windows; опційно', '**Вмикати** (тримайте disassoc timer консервативним!)'],
          ['**Band Steering придушенням Probe**', 'Затримує/відкидає Probe Responses на 2.4 GHz', 'Ламає IoT/повільні драйвери, сповільнює підключення', '**Обережно**; уникати на критичних SSID сканерів/OT'],
          ['**Жорсткий Min-RSSI Deauth / Kick**', 'AP примусово викидає слабкого клієнта', 'Викликає обриви VoIP і цикли пінг-понгу', '**Останній засіб** лише після фізичних/потужнісних правок']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач проходить 40 m коридором і лишається причепленим до AP-01 на `-81 dBm`, стоячи прямо під AP-03 на `-48 dBm`',
          causes: [
            'Агресивна «липкість» драйвера клієнта (`Windows Roaming Aggressiveness = Lowest` або багова прошивка) чи надмірна потужність Tx AP-01, що не дає спрацювати тригеру роумінгу.'
          ],
          resolution: [
            'Перевірте, чи ввімкнені `802.11k/v`, зменште потужність Tx AP під клас клієнта, оновіть драйвер WLAN або підвищте агресивність роумінгу Windows (лише для керованого парку).'
          ]
        },
        {
          symptom: 'Старі ручні сканери складу не підключаються або витрачають 10+ секунд після увімкнення band steering на дводіапазонному SSID',
          causes: [
            'AP придушувала probe-відповіді `2.4 GHz`, очікуючи probe на `5 GHz`, який однодіапазонний сканер `2.4 GHz` фізично не може надіслати (або спрацьовував тайм-аут).'
          ],
          resolution: [
            'Вимкніть band steering на WLAN для сканерів (або розділіть на окремі корпоративні/сканерні SSID тільки для 5 GHz там, де залізо чисто підтримує 5 GHz).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Хто ухвалює остаточне рішення про роумінг у Wi-Fi — AP, WLC чи клієнт?',
          a: 'B1-B2: Завжди клієнт. Детальніше рівня Senior: IEEE 802.11 залишає алгоритми роумінгу пропрієтарними для драйвера клієнта. Catalyst 9800 формує *RF-стимули* (баланс потужності Tx, перекриття комірок) і надсилає **підказки** (списки сусідів `802.11k`, запити BTM `802.11v`). Жорстке викидання (`deauth`) порушує зв’язок і є лише грубим останнім засобом.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в корпоративних проєктах радіо 2.4 GHz зазвичай ставлять на 6–9 dB слабше за 5 GHz?',
          a: 'B1-B2: Бо сигнал 2.4 GHz природно поширюється значно далі, ніж 5 GHz. Детальніше рівня Senior: лише втрати у вільному просторі (FSPL) на 2.4 GHz нижчі на `~6.6 dB` (`плюс` менше затухання стін). Однакова потужність Tx створює гігантські комірки 2.4 GHz, що заливають клієнтів CCI та переманюють дводіапазонні ноутбуки від швидших комірок 5 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому «100% перекриття AP на повній потужності» руйнує роумінг замість покращити його?',
          a: 'B1-B2: Якщо кожна AP кричить на весь поверх, клієнти чують усе голосно і не розуміють, що пора перемикатись — і всі стоять у черзі на одному каналі. Детальніше рівня Principal: роздуті комірки утримують клієнтів вище порогу роумінгу (`-68 dBm`) далеко від найближчої AP, збільшують конкуренцію CCI та підсилюють асиметрію потужності AP проти клієнта.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому агресивний band steering із придушенням probe підводить у реальних мережах?',
          a: 'B1-B2: Він тимчасово вдає, що AP на 2.4 GHz не існує, чим збиває примхливі пристрої. Детальніше рівня Senior: сучасні драйвери можуть кешувати BSSID, підключатись напряму або повністю завершуватися по тайм-ауту — особливо IoT чи старі VoIP-телефони — додаючи затримку при швидкому роумінгу і ускладнюючи діагностику.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит роумінгу та план балансування потужності',
        objectives: [
          'Відобразити асиметрію тригерів роумінгу клієнтів',
          'Спроєктувати безпечну різницю потужностей 2.4 / 5 / 6 GHz'
        ],
        steps: [
          'Порівняйте смартфон і ноутбук, відходячи від AP: занотуйте точний RSSI, при якому кожен ініціює роумінг, та дельту (`dB`) до цільової AP.',
          'Складіть таблицю профілів `transmit-power-min/max` Catalyst 9800 для `2.4 GHz`, `5 GHz` і `6 GHz` із збереженням різниці `~6 dB` між 2.4 і 5 GHz.',
          'Задокументуйте, чому `802.11k/v` + баланс потужності слід тестувати *до* розгляду `RX-SOP` або жорстких kick за RSSI.'
        ]
      }
    },
    {
      title: 'Projektowanie pokrycia komórek, klienci sticky, asymetria mocy Tx i pułapki Band Steering',
      designBrief:
        'Projektuj przewidywalne przełączenia roamingowe bez zalewania piętra współkanałowym nakładaniem, skutecznie rozwiązuj problem „przyklejonych” klientów, równoważ asymetrię mocy Tx AP vs klient i unikaj kruchych skutków ubocznych band steering.',
      overview:
        'Roaming to **decyzja po stronie klienta** — AP może doradzać (`802.11k/v`, `BSS Transition Management`), optymalizować krawędzie komórek (`TPC`/strojenie mocy) lub niechętnie wykonać deauth (ostateczność!), lecz **nigdy nie wymusi** bezpiecznie płynnego przejścia. Zbyt małe nakładanie tworzy martwe strefy między AP; zbyt duże (lub AP krzyczący `23 dBm`, gdy skanery szepczą `11 dBm`) powoduje powstawanie **klientów sticky**, trzymających się odległego AP przy `6 Mbps` i rujnujących głos/wideo.',
      keyConcepts: [
        {
          term: 'Cele nakładania komórek (heurystyka projektowa, nie prawo absolutne)',
          detail: 'Powszechne heurystyki enterprise podają **`~15–20%` nakładania krawędzi** dla danych/mobilności oraz **`~20–30%`** dla VoWi-Fi i szybkich skanerów magazynowych (mierzone na docelowej granicy przełączenia np. `-65 to -67 dBm`, NIE `-85 dBm`!). Pamiętaj: widoczność drugiego AP (`2nd AP ≥ -67 to -72 dBm`) jest ważniejsza niż równe kółka rysowane na płaskim planie CAD.'
        },
        {
          term: 'Klienci sticky i progi roamingu różnych producentów',
          detail: 'Każdy system operacyjny ma własne algorytmy roamingu: np. Apple iOS historycznie skanuje około `-70 dBm` i przełącza się, gdy kandydat bije bieżący AP o `~8–12 dB`; niektóre skanery Windows/Android/IoT trzymają się aż do `-80 dBm` do utraty ramek! Przewymiarowana moc AP utrzymuje klienta powyżej progu dłużej niż trzeba — blokując go przy odległym wolnym AP.'
        },
        {
          term: 'Asymetria mocy Tx AP vs klient i ostrzeżenia przed Band Steering',
          detail: 'Gdy Tx AP = `20 dBm`, a Tx klienta = `12 dBm`, klient widzi świetny sygnał (`-65 dBm`) i nie zmienia AP, podczas gdy jego słaby uplink `12 dBm` upada! **Band Steering** (opóźnianie/blokowanie odpowiedzi probe w 2.4 GHz) może **zepsuć** wolne urządzenia IoT, wydłużyć dołączanie/roaming o sekundy i zawodzić przy kierowanych/keszowanych BSSID — zamiast tego stosuj balans mocy RF (`5/6 GHz` nieco wyżej lub równo na skraju komórki vs `2.4 GHz`) oraz `802.11v BTM`.'
        }
      ],
      architectureDetails: [
        'Dlaczego moc AP powinna śledzić moc *klienta*: ustawienie AP 5 GHz wokół **`11–17 dBm`** w gęstych biurach (z 2.4 GHz o **`~6–9 dB` niżej**, uwzględniając mniejsze straty FSPL i ścian!) daje zrównoważone dwukierunkowe komórki i naturalną preferencję 5/6 GHz *bez* sztucznego tłumienia probe.',
        'Groźny antywzorzec — agresywny `client kick / min-RSSI deauth`: wymuszane rozłączenia przez twarde progi RSSI często kończą się pętlą ping-pong urządzeń IoT/VoIP lub krótkimi zerwaniami połączeń, bo klient od razu wraca do tego samego AP, jeśli sterownik odrzuca alternatywy.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przed zmianą `band-select` / `ClientLink` / `RX-SOP` lub agresywnych timerów rozłączania `802.11v` przetestuj najstarsze skanery kodów kreskowych, tablety medyczne oraz urządzenia macOS/iOS w strefie pilotażowej.',
        'Deterministyczne wycofanie: wyeksportuj bazowy profil RF i ustawienia WLAN `802.11k/v/r` przed strojeniem; natychmiast wyłącz `band-select` lub przywróć limity `tx-power` max/min w pilotażowym tagu RF przy wzroście zerwań roamingu lub opóźnień dołączania.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Zrównoważona moc RF 2.4 vs 5 GHz oraz test 802.11k/v (Simulated)',
        'Audyt klientów sticky poniżej -75 dBm — CLI Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Ustawienie mocy AP 2.4 GHz o ok. `~6 dB` niżej niż 5 GHz wyrównuje tłumienie trasy, dzięki czemu klienci dwuzakresowi naturalnie widzą silniejszy lub równy RSSI na 5 GHz bez ryzyka timeoutów tłumienia probe. Raporty sąsiadów `802.11k/v` skracają czas aktywnego skanowania podczas roamingu.',
      comparisonTable: {
        title: 'Mechanizmy sterowania pasmem i optymalizacji roamingu — niezawodność vs ryzyko',
        headers: ['Mechanizm', 'Jak działa', 'Kompatybilność / skutki uboczne', 'Rekomendacja architekta'],
        rows: [
          ['**Zrównoważona moc Tx** (`2.4 < 5 ≤ 6 GHz`)', 'Kompensuje różnicę FSPL pasm `~6–8 dB`', 'W 100% zgodne ze standardem; bez sztuczek', '**Pierwszy wybór** w każdym projekcie enterprise'],
          ['**`802.11k` Neighbor Reports**', 'AP przekazuje listę kanałów sąsiednich AP', 'Szeroko wspierane; skraca opóźnienie skanowania', '**Włączaj** na mobilnych WLAN'],
          ['**`802.11v` BSS Transition (BTM)**', 'AP uprzejmie sugeruje lepszy BSSID (`load/RSSI`)', 'Honorowane przez nowoczesne iOS/Android/Windows', '**Włączaj** (trzymaj disassoc timer konserwatywnie!)'],
          ['**Band Steering tłumieniem Probe**', 'Opóźnia/odrzuca Probe Responses w 2.4 GHz', 'Może psuć IoT/wolne sterowniki i dołączanie', '**Oszczędnie**; unikaj na krytycznych SSID skanerów/OT'],
          ['**Twardy Min-RSSI Deauth / Kick**', 'AP siłowo wyrzuca słabego klienta', 'Powoduje zerwania VoIP i pętle ping-pong', '**Ostateczność** po wyczerpaniu poprawek fizycznych/mocy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik idzie 40 m korytarzem i zostaje przypięty do AP-01 na `-81 dBm`, stojąc dokładnie pod AP-03 na `-48 dBm`',
          causes: [
            'Agresywna „kleistość” sterownika klienta (`Windows Roaming Aggressiveness = Lowest` lub błąd firmware) albo zawyżona moc Tx AP-01 powstrzymująca wyzwolenie roamingu.'
          ],
          resolution: [
            'Sprawdź włączenie `802.11k/v`, obniż moc Tx AP pod klasę klienta, zaktualizuj sterownik WLAN lub zwiększ agresywność roamingu Windows (wyłącznie w zarządzanej flocie).'
          ]
        },
        {
          symptom: 'Starsze magazynowe skanery ręczne nie mogą dołączyć lub łączą się ponad 10 sekund po włączeniu band steering na dwuzakresowym SSID',
          causes: [
            'AP tłumił odpowiedzi probe `2.4 GHz`, czekając na probe `5 GHz`, którego skaner `2.4 GHz-only` nie potrafi wysłać (lub następował timeout).'
          ],
          resolution: [
            'Wyłącz band steering na WLAN skanerów (albo rozdziel na dedykowane SSID wyłącznie 5 GHz dla urządzeń pewnie wspierających 5 GHz).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kto podejmuje ostateczną decyzję o roamingu w Wi-Fi — AP, WLC czy klient?',
          a: 'B1-B2: Zawsze klient. Szczegół Senior: IEEE 802.11 pozostawia algorytmy roamingu jako własnościowe w sterowniku klienta. Catalyst 9800 kształtuje *zachęty RF* (balans mocy Tx, nakładanie komórek) i wysyła **podpowiedzi** (listy sąsiadów `802.11k`, żądania BTM `802.11v`). Siłowe rozłączanie (`deauth`) jest zakłócające i stanowi prymitywną ostateczność.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego projekty enterprise zwykle ustawiają radia 2.4 GHz o 6–9 dB słabiej niż 5 GHz?',
          a: 'B1-B2: Ponieważ sygnał 2.4 GHz naturalnie niesie się znacznie dalej niż 5 GHz. Szczegół Senior: same straty w wolnej przestrzeni (FSPL) są mniejsze o `~6.6 dB` w 2.4 GHz (`plus` mniejsze tłumienie ścian). Równa moc Tx tworzy wielkie komórki 2.4 GHz zalewające klientów CCI i odciągające laptopy od szybszych komórek 5 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Czemu „100% nakładające się AP na pełnej mocy” niszczą roaming zamiast go poprawiać?',
          a: 'B1-B2: Jeśli każdy AP krzyczy na całe piętro, klienci słyszą wszystko głośno i nie wiedzą, kiedy się przełączyć — oraz wszyscy czekają w jednej kolejce na kanale. Szczegół Principal: przewymiarowane komórki utrzymują klientów ponad progiem roamingu (`-68 dBm`) daleko od najbliższego AP, wzmagają CCI i powiększają asymetrię mocy AP vs klient.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego agresywny band steering oparty na tłumieniu probe zawodzi w prawdziwych sieciach?',
          a: 'B1-B2: Chwilowo udaje, że AP 2.4 GHz nie istnieje, co myli wybredne urządzenia. Szczegół Senior: nowoczesne sterowniki mogą keszować BSSID, używać kierowanych prób lub wpadać w timeout — szczególnie IoT i starsze telefony VoIP — dodając opóźnienia przy szybkim roamingu i psując przewidywalność diagnostyki.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt spaceru roamingowego i plan równoważenia mocy',
        objectives: [
          'Zmapować asymetrię progów roamingowych klientów',
          'Zaprojektować bezpieczne różnice mocy dla 2.4 / 5 / 6 GHz'
        ],
        steps: [
          'Porównaj smartfon i laptop oddalając się od AP: zanotuj dokładny RSSI startu roamingu oraz deltę (`dB`) względem docelowego AP.',
          'Przygotuj tabelę profili `transmit-power-min/max` na Catalyst 9800 dla `2.4 GHz`, `5 GHz` i `6 GHz` z zachowaniem różnicy `~6 dB` między 2.4 a 5 GHz.',
          'Opisz, dlaczego `802.11k/v` + balans mocy należy wdrożyć *przed* rozważaniem `RX-SOP` lub twardego wyrzucania po RSSI.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. wifi-rf-min-basic-data-rates
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-min-basic-data-rates',
    {
      title: 'Обов’язкові (Basic) проти підтримуваних швидкостей, airtime beacon і вимкнення старих b/g',
      designBrief:
        'Обчислюйте точні витрати ефірного часу на beacon і службові кадри залежно від кількості SSID та базової швидкості (`1` проти `12` проти `24 Mbps`), безпечно вимикайте застарілі швидкості `802.11b` DSSS/CCK і охайно зменшуйте краї комірок.',
      overview:
        'Кожна AP транслює **кадр Beacon** кожні **`102.4 ms`** (`100 TU`, ~10 разів/секунду) **на кожен SSID і на кожне радіо** — на **найнижчій налаштованій обов’язковій/базовій швидкості!** Залиште `1 Mbps` (`802.11b` DSSS) увімкненою з 6 SSID на 3 співканальних AP — і самі лише beacon здатні проковтнути **`30–50%+` усього ефіру 2.4 GHz** ще до передавання першого байта користувача. Вилучення застарілих швидкостей зменшує роздуті комірки, прискорює роумінг і вивільняє величезний airtime.',
      keyConcepts: [
        {
          term: 'Обов’язкові (Basic/Mandatory) проти підтримуваних і вимкнених швидкостей',
          detail: 'Швидкості **Mandatory** *мусить* підтримувати клієнт для підключення — і саме вони визначають швидкість **beacon, multicast, broadcast і probe response** (перемагає найнижча обов’язкова!). **Supported** можна використовувати для unicast-даних за узгодженням. **Disabled** заборонені повністю.'
        },
        {
          term: 'Формула airtime Beacon (`SSIDs × Co-Ch APs × Frame Duration`)',
          detail: 'Кожен beacon розміром `~250–350 bytes` на `1 Mbps` (+`192 µs` преамбула DSSS!) забирає **`~2,500–3,000 µs` (`2.5–3 ms`)**. На `12 Mbps` OFDM (`~20 µs` преамбула) той самий beacon триває лише **`~250–300 µs`** — **`~10×` економії airtime!** Помножте на `10 beacon/с × кількість SSID × видимі співканальні AP`, щоб знайти приховану крадіжку ємності.'
        },
        {
          term: 'Штраф захисних механізмів застарілого `802.11b` (`ERP/CTS-to-Self`)',
          detail: 'Дозвіл навіть одному клієнту `802.11b` (або ввімкнення `1/2/5.5/11 Mbps`) переводить AP `802.11g/n/ax` у **режим захисту ERP** (`CTS-to-Self` або `RTS/CTS` перед кожним кадром OFDM), гальмуючи **кожного** сучасного клієнта в каналі, навіть коли старий пристрій майже мовчить!'
        }
      ],
      architectureDetails: [
        'Побічний ефект формування меж комірки: підняття найнижчої обов’язкової швидкості (наприклад, `12 Mbps` або `24 Mbps` у 5 GHz) фізично стискає корисний периметр комірки, бо віддалені слабкі клієнти (`SNR < ~10–15 dB`) більше не декодують beacon — природно зменшуючи кількість sticky-клієнтів!',
        'Дисципліна кількості SSID: найкраща практика — **`≤3–4` SSID** на радіо (використовуйте динамічне призначення VLAN/SGT через `802.1X` і ISE/RADIUS замість окремого SSID для кожного відділу!). Пам’ятайте, що радіо Catalyst 9800 Wi-Fi 6E/7 `6 GHz` також мають суворіші апаратні ліміти WLAN (`до 8` на 6 GHz за рекомендаціями Cisco).',
        'Передумова та попередження про ризик: перед вимкненням `1, 2, 5.5, 11 Mbps` на `2.4 GHz` або встановленням `24 Mbps` mandatory на `5 GHz` **перевірте старі клієнти** (старі медичні інфузомати, складські принтери, давні IoT-датчики, PLC-шлюзи) та звіряйтесь із застереженнями Cisco AP (деякі старіші релізи IOS-XE/ISSU вимагають перевірки мінімальних підтримуваних швидкостей перед вимкненням `6 Mbps` на 5 GHz!).',
        'Детермінований відкат: експортуйте `show running-config` бездротового RF-профілю перед зміною команд `rate`; якщо критичний OT-пристрій або принтер перестане приєднуватися під час вікна змін, поверніть `11 Mbps` (або `6 Mbps` mandatory на 5 GHz) у цільовому RF-профілі майданчика за лічені секунди.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Безпечне вилучення застарілих швидкостей (Simulated)',
        'Калькулятор airtime Beacon (1 проти 6 проти 12 проти 24 Mbps) — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python показує, що `6 SSIDs × 3 співканальні AP`: `@ 1 Mbps` спалює **`45.55%` усього ефіру каналу ЛИШЕ на beacon!** Підвищення мінімальної обов’язкової швидкості до `12 Mbps` зменшує це до **`4.29%`**, а до `24 Mbps` — до **`2.53%`**.',
      comparisonTable: {
        title: 'Вплив найнижчої обов’язкової швидкості та кількості SSID (3 співканальні AP, beacon 300 B)',
        headers: ['Найнижча Mandatory-швидкість', '3 SSID', '6 SSID', '10 SSID', 'Вплив на старі пристрої / ефір'],
        rows: [
          ['`1 Mbps` (DSSS `b`)', '`~22.8%`', '`~45.6%`', '`~75.9%`', 'Катастрофа; запускає захист ERP'],
          ['`6 Mbps` (OFDM `a/g`)', '`~3.9%`', '`~7.8%`', '`~13.0%`', 'Безпечна база; трохи великі комірки'],
          ['`12 Mbps` (OFDM)', '`~2.1%`', '`~4.3%`', '`~7.1%`', 'Типова корпоративна золота середина'],
          ['`24 Mbps` (OFDM)', '`~1.3%`', '`~2.5%`', '`~4.2%`', 'Щільні об’єкти; спершу перевірте краї комірок']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після вимкнення `1, 2, 5.5, 11 Mbps` на 2.4 GHz 12-річний термопринтер етикеток Zebra зник зі складської мережі',
          causes: [
            'Старий адаптер `802.11b`-only не вміє модулювати швидкості OFDM (`6/12+ Mbps`).'
          ],
          resolution: [
            'Краще перевести на дротовий Ethernet або сучасний адаптер; якщо тимчасово треба залишити старий пристрій, ізолюйте його на одному виділеному AP/зональному RF-профілі замість забруднення всіх 200 AP.'
          ]
        },
        {
          symptom: 'Підвищення обов’язкової швидкості 5 GHz до `24 Mbps` створило раптові мертві зони VoWi-Fi на сходових клітках',
          causes: [
            'Рідкісні периферійні коридори (`-75 dBm`, `~14 dB` SNR) тримали резервні лінки `6–12 Mbps`, але не дотягують до запасу SNR для `24 Mbps`.'
          ],
          resolution: [
            'Знизьте мінімальну обов’язкову швидкість назад до `12 Mbps` (залишивши `24 Mbps` як supported) або додайте компенсаційну AP у сходовій клітці.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 6–8 SSID на AP 2.4 GHz з увімкненою 1 Mbps паралізують мережу, навіть коли ніхто нічого не завантажує?',
          a: 'B1-B2: Кожен SSID транслює beacon 10 разів на секунду на найповільнішій обов’язковій швидкості. Детальніше рівня Senior: на `1 Mbps` (преамбула DSSS `192 µs`) один beacon `300 B` триває `~2.6 ms`. Для `6 SSIDs × 3 співканальні AP × ~9.77/s` самі лише beacon поїдають **`~45%` усього airtime**, не залишаючи простору для даних і ретраїв.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між `mandatory` (basic) та `supported` швидкістю передавання даних?',
          a: 'B1-B2: Mandatory потрібні для підключення і використовуються службовими/груповими кадрами; supported — необов’язкові швидші unicast-швидкості. Детальніше рівня Senior: якщо `12 Mbps` є mandatory, а `6 Mbps` вимкнена, кожен beacon, multicast/broadcast та probe response передається на `12 Mbps`, і клієнт без підтримки `12 Mbps` не приєднається.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи виправлення після вимкнення `802.11b` (`1, 2, 5.5, 11 Mbps`) стосується *лише* beacon?',
          a: 'B1-B2: Ні — воно також прибирає повільні витрати захисту і стискає завеликі комірки. Детальніше рівня Principal: вимкнення `b` усуває захисні кадри ERP `CTS-to-Self`/`RTS/CTS`, пришвидшує multicast/broadcast і не дає крайовим клієнтам зависати на `1–2 Mbps`, спалюючи у `20×+` більше airtime на пакет.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому підприємству краще мати 3–4 SSID із динамічними VLAN/ISE замість 10 SSID для відділів?',
          a: 'B1-B2: Кожен зайвий SSID додає службові beacon, які марнують ефірний час для всіх. Детальніше рівня Senior: ефірний час спільний для всіх SSID на одному каналі — додаткові SSID *не* додають ємності! Об’єднуйте ролі на одному SSID `802.1X` із RADIUS Tunnel-Private-Group-ID / SGT (і тримайте 6 GHz значно нижче апаратної стелі у `8` WLAN).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит airtime Beacon і план винятків для старих пристроїв',
        objectives: [
          'Кількісно оцінити ціну розростання кількості SSID',
          'Побудувати безпечний чек-лист вилучення застарілих швидкостей'
        ],
        steps: [
          'Запустіть Python-калькулятор beacon для реальної кількості SSID у вашому офісі (`наприклад, 3 проти 5 проти 8`) на `1, 6, 12, 24 Mbps`.',
          'Перевірте логіку `show wireless client summary` на Catalyst 9800 для виявлення клієнтів, підключених через `802.11b` (`CCK/DSSS`), перед днем змін.',
          'Зазначте один випадок винятку, коли перед вимкненням `6 Mbps` на 5 GHz слід перевірити документацію сумісності AP/контролера.'
        ]
      }
    },
    {
      title: 'Prędkości obowiązkowe (Basic) vs obsługiwane, narzut Beacon i wyłączanie starszych b/g',
      designBrief:
        'Obliczaj dokładny czas antenowy zajmowany przez beacony i ramki zarządzające w zależności od liczby SSID i prędkości podstawowej (`1` vs `12` vs `24 Mbps`), bezpiecznie usuwaj przestarzałe prędkości `802.11b` DSSS/CCK i porządkuj krawędzie komórek.',
      overview:
        'Każdy AP rozgłasza **ramkę Beacon** co **`102.4 ms`** (`100 TU`, ~10 razy/sekundę) **na każde SSID i każde radio** — z **najniższą skonfigurowaną prędkością obowiązkową/podstawową!** Zostaw `1 Mbps` (`802.11b` DSSS) włączone przy 6 SSID i 3 współkanałowych AP, a same beacony pochłoną **`30–50%+` całego czasu antenowego 2.4 GHz**, zanim użytkownik wyśle choć jeden bajt. Ograniczenie starych prędkości zmniejsza przerośnięte komórki, przyspiesza roaming i odzyskuje ogromny airtime.',
      keyConcepts: [
        {
          term: 'Prędkości obowiązkowe (Basic/Mandatory) vs obsługiwane vs wyłączone',
          detail: 'Prędkości **Mandatory** *muszą* być obsługiwane przez klienta, aby dołączyć — i narzucają prędkość **beaconów, multicastu, broadcastu i probe response** (decyduje najniższa obowiązkowa!). **Supported** służą do unicastu po negocjacji. **Disabled** są całkowicie niedozwolone.'
        },
        {
          term: 'Wzór na airtime Beacon (`SSIDs × Co-Ch APs × Frame Duration`)',
          detail: 'Każdy beacon `~250–350 bytes` przy `1 Mbps` (+`192 µs` preambuła DSSS!) zajmuje **`~2,500–3,000 µs` (`2.5–3 ms`)**. Przy `12 Mbps` OFDM (`~20 µs` preambuła) ten sam beacon trwa tylko **`~250–300 µs`** — **`~10×` oszczędności airtime!** Pomnóż przez `10 beaconów/s × liczbę SSID × widoczne AP współkanałowe`, aby ujawnić ukrytą utratę pojemności.'
        },
        {
          term: 'Kara mechanizmów ochronnych starszego `802.11b` (`ERP/CTS-to-Self`)',
          detail: 'Dopuszczenie choć jednego klienta `802.11b` (lub zostawienie `1/2/5.5/11 Mbps`) wymusza na AP `802.11g/n/ax` **tryb ochrony ERP** (`CTS-to-Self` lub `RTS/CTS` przed każdą ramką OFDM), spowalniając **każdego** nowoczesnego klienta na kanale nawet wtedy, gdy stary sprzęt prawie nic nie wysyła!'
        }
      ],
      architectureDetails: [
        'Efekt uboczny kształtowania granicy komórki: podniesienie najniższej prędkości obowiązkowej (np. `12 Mbps` lub `24 Mbps` na 5 GHz) fizycznie kurczy użyteczny obwód komórki, bo dalecy słabi klienci (`SNR < ~10–15 dB`) przestają dekodować beacony — naturalnie redukując klientów sticky!',
        'Dyscyplina liczby SSID: dobra praktyka to **`≤3–4` SSID** na radio (używaj dynamicznego VLAN/SGT przez `802.1X` i ISE/RADIUS zamiast tworzyć osobne SSID dla działów!). Pamiętaj, że radia Catalyst 9800 Wi-Fi 6E/7 `6 GHz` mają również ściślejsze limity sprzętowe WLAN (`do 8` na 6 GHz według wytycznych Cisco).',
        'Warunek wstępny i ostrzeżenie o ryzyku: przed wyłączeniem `1, 2, 5.5, 11 Mbps` w `2.4 GHz` lub ustawieniem `24 Mbps` mandatory w `5 GHz` **zinwentaryzuj stare urządzenia** (stare pompy medyczne, drukarki magazynowe, dawne czujniki IoT, bramy PLC) i sprawdź uwagi AP Cisco (niektóre starsze wersje IOS-XE/ISSU wymagają sprawdzenia minimalnych obsługiwanych prędkości przed wyłączeniem `6 Mbps` na 5 GHz!).',
        'Deterministyczne wycofanie: zapisz `show running-config` profilu RF przed zmianą poleceń `rate`; jeśli krytyczna drukarka lub urządzenie OT przestanie się łączyć w oknie zmian, przywróć `11 Mbps` (lub `6 Mbps` mandatory na 5 GHz) w tym konkretnym profilu lokalizacji w kilka sekund.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Bezpieczne usuwanie starszych prędkości (Simulated)',
        'Kalkulator airtime Beacon (1 vs 6 vs 12 vs 24 Mbps) — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python pokazuje, że `6 SSIDs × 3 współkanałowe AP`: `@ 1 Mbps` zużywa **`45.55%` całego czasu kanału WYŁĄCZNIE na beacony!** Podniesienie najniższej prędkości obowiązkowej do `12 Mbps` zbija to do **`4.29%`**, a do `24 Mbps` — do **`2.53%`**.',
      comparisonTable: {
        title: 'Wpływ najniższej prędkości obowiązkowej i liczby SSID (3 AP współkanałowe, beacon 300 B)',
        headers: ['Najniższa prędkość Mandatory', '3 SSID', '6 SSID', '10 SSID', 'Wpływ na starsze urządzenia / eter'],
        rows: [
          ['`1 Mbps` (DSSS `b`)', '`~22.8%`', '`~45.6%`', '`~75.9%`', 'Katastrofa; uruchamia ochronę ERP'],
          ['`6 Mbps` (OFDM `a/g`)', '`~3.9%`', '`~7.8%`', '`~13.0%`', 'Bezpieczna baza; nieco duże komórki'],
          ['`12 Mbps` (OFDM)', '`~2.1%`', '`~4.3%`', '`~7.1%`', 'Typowy złoty środek enterprise'],
          ['`24 Mbps` (OFDM)', '`~1.3%`', '`~2.5%`', '`~4.2%`', 'Gęste obiekty; najpierw sprawdź brzegi komórek']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wyłączeniu `1, 2, 5.5, 11 Mbps` na 2.4 GHz 12-letnia drukarka etykiet Zebra zniknęła z sieci magazynowej',
          causes: [
            'Przestarzała karta `802.11b`-only nie potrafi modulować prędkości OFDM (`6/12+ Mbps`).'
          ],
          resolution: [
            'Najlepiej podłączyć kablem Ethernet lub wymienić adapter; jeśli musi tymczasowo zostać, odizoluj ją na pojedynczym dedykowanym AP/profilu strefy zamiast degradować wszystkie 200 AP.'
          ]
        },
        {
          symptom: 'Podniesienie obowiązkowej prędkości 5 GHz do `24 Mbps` utworzyło nagłe martwe strefy VoWi-Fi na klatkach schodowych',
          causes: [
            'Boczne korytarze o małej gęstości (`-75 dBm`, `~14 dB` SNR) utrzymywały zapasowe łącza `6–12 Mbps`, ale nie spełniają marginesu SNR dla `24 Mbps`.'
          ],
          resolution: [
            'Cofnij minimalną prędkość obowiązkową do `12 Mbps` (zostawiając `24 Mbps` jako supported) albo dołóż uzupełniający AP na klatce schodowej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 6–8 SSID na AP 2.4 GHz z zostawionym 1 Mbps paraliżuje wydajność, nawet gdy nikt nic nie pobiera?',
          a: 'B1-B2: Każde SSID rozgłasza beacony 10 razy na sekundę z najwolniejszą prędkością obowiązkową. Szczegół Senior: przy `1 Mbps` (preambuła DSSS `192 µs`) jeden beacon `300 B` zajmuje `~2.6 ms`. Dla `6 SSIDs × 3 współkanałowe AP × ~9.77/s` same beacony zjadają **`~45%` całego airtime**, zostawiając minimum miejsca na dane i retransmisje.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różni się prędkość `mandatory` (basic) od `supported`?',
          a: 'B1-B2: Mandatory są wymagane do dołączenia i używane przez ramki grupowe/zarządzające; supported to opcjonalne szybsze prędkości unicast. Szczegół Senior: jeśli `12 Mbps` jest mandatory, a `6 Mbps` wyłączona, każdy beacon, multicast/broadcast i probe response leci z prędkością `12 Mbps`, a klient nieobsługujący `12 Mbps` nie dołączy.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy wyłączenie `802.11b` (`1, 2, 5.5, 11 Mbps`) naprawia *wyłącznie* narzut beaconów?',
          a: 'B1-B2: Nie — usuwa też powolny narzut ochronny i zmniejsza przerośnięte komórki. Szczegół Principal: wyłączenie `b` likwiduje ramki ochronne ERP `CTS-to-Self`/`RTS/CTS`, przyspiesza multicast/broadcast i uniemożliwia klientom brzegowym wiszenie na `1–2 Mbps`, pożerającym `20×+` więcej airtime na pakiet.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego firma powinna stosować 3–4 SSID z dynamicznym VLAN/ISE zamiast 10 SSID dla działów?',
          a: 'B1-B2: Każde dodatkowe SSID wysyła własne beacony marnujące czas antenowy dla wszystkich. Szczegół Senior: airtime jest współdzielony między wszystkimi SSID na tym samym kanale — wiele SSID *nie* tworzy nowej pojemności! Łącz role na jednym SSID `802.1X` z atrybutami RADIUS Tunnel-Private-Group-ID / SGT (trzymając 6 GHz wyraźnie poniżej limitu sprzętowego `8` WLAN).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt airtime Beacon i plan wyjątków dla starszych urządzeń',
        objectives: [
          'Policzalnie wykazać koszt mnożenia SSID',
          'Ułożyć bezpieczną listę kontrolną wyłączania starych prędkości'
        ],
        steps: [
          'Uruchom kalkulator beaconów w Pythonie dla rzeczywistej liczby SSID w biurze (`np. 3 vs 5 vs 8`) dla `1, 6, 12, 24 Mbps`.',
          'Przeanalizuj logikę `show wireless client summary` w Catalyst 9800 do wykrywania klientów pracujących na `802.11b` (`CCK/DSSS`) przed dniem zmiany.',
          'Zanotuj jeden przypadek wyjątkowy wymagający sprawdzenia dokumentacji zgodności AP/kontrolera przed wyłączeniem `6 Mbps` na 5 GHz.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. wifi-rf-dfs-tpc-channel-reuse
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-dfs-tpc-channel-reuse',
    {
      title: 'Події радарів DFS (CAC/NOP), TPC та плани повторного використання каналів (2.4/5/6 GHz)',
      designBrief:
        'Опануйте скінченні автомати DFS ETSI/FCC (CAC 60 s проти 10 min погодного радара TDWR, 30-хвилинний NOP, Channel Move Time), правила запасу потужності TPC і реальні плани неперекритого повторного використання каналів у 2.4, 5 і європейському 6 GHz.',
      overview:
        'У діапазоні **5 GHz** більшість чистого придатного спектра розташована в смугах **DFS (Dynamic Frequency Selection)** (`UNII-2A`: ch 52–64, `UNII-2C`: ch 100–140/144), спільних із військовими, авіаційними та метеорологічними радарами (**первинними користувачами**). Wi-Fi є **вторинним гостем**: якщо радіолокаційні імпульси вдаряють по AP, закон зобов’язує негайно звільнити канал! Розуміння `CAC`, `NOP`, `TPC` і хибних спрацьовувань радара відрізняє надійні плани каналів 5 GHz від загадкових обривів посеред дня.',
      keyConcepts: [
        {
          term: 'Таймери DFS: CAC, In-Service Monitoring, Move Time та NOP',
          detail: '**CAC (Channel Availability Check):** AP тихо слухає перед передаванням (`60 seconds` стандартно; **`10 minutes`** на європейському погодному радарі `5600–5650 MHz`, канали `120/124/128` за ETSI EN 301 893!). **Channel Move Time:** звільнити канал за `10 s` при виявленні радара. **NOP (Non-Occupancy Period):** канал блокується на **`30 minutes`** перед повторною перевіркою.'
        },
        {
          term: 'Регуляторний зв’язок із TPC (Transmit Power Control)',
          detail: 'За ETSI EN 301 893 увімкнення **TPC** (здатність знижувати потужність `≥3 dB` / динамічний контроль) відкриває повну стелю **+3 dB EIRP**: UNII-2A `200 mW (23 dBm)` проти `100 mW (20 dBm)` без TPC; UNII-2C `1 W (30 dBm)` проти `500 mW (27 dBm)` без TPC. У корпоративному RRM Catalyst 9800 механізм TPC також автоматично балансує перекриття комірок.'
        },
        {
          term: 'Плани повторного використання каналів у всіх трьох діапазонах',
          detail: '**2.4 GHz (EU):** тримайтесь **`1 / 6 / 11`** (3 канали — болюче перевикористання!). **5 GHz (EU 20 MHz):** `36–48` (4 не-DFS) + `52–64` (4 DFS) + `100–140` (11 DFS, пам’ятаючи про 10-хв погодний CAC на 120–128 і національні обмеження ch 144) = **`19` неперекритих каналів 20 MHz** (без SRD 149–165 у стандартній потужній інфраструктурі EU!). **6 GHz (EU LPI 5945–6425 MHz):** `24×20 MHz`, `12×40 MHz`, `6×80 MHz`, `3×160 MHz`, `1×320 MHz` — **нуль DFS**!'
        }
      ],
      architectureDetails: [
        'Уникайте помилки «вимкнути весь DFS»: відключення DFS залишає в Європі лише **4 канали** (`36, 40, 44, 48`) — гарантуючи паралізуючий CCI у будь-якому багатоповерховому офісі чи лікарні! Замість цього залишайте DFS увімкненим (виключаючи `120/124/128` *лише* біля аеропортів/метеостанцій, де реальні радари постійно спрацьовують).',
        'Zero-Wait DFS / CAC на вторинному радіо: сучасні корпоративні AP використовують окремі радіо сканування або позаканальний моніторинг (`Zero-Wait DFS`) для попереднього очищення резервних каналів DFS, мінімізуючи переривання клієнтів при справжньому радарі.',
        'Передумова та попередження про ризик: ніколи наосліп не використовуйте `ch 120–128` у критичних виробничих зонах, де AP після перезавантаження має відновити Wi-Fi за 2 хвилини — **10-хвилинний CAC** залишить AP мовчазними після збоїв живлення або оновлень прошивки, якщо немає валідованого резерву не-DFS / не-погодних каналів.',
        'Детермінований відкат: збережіть знімок списку дозволених каналів DCA Catalyst 9800 (`show wireless profile rf detailed` / `show ap dot11 5ghz summary`) перед додаванням чи вилученням каналів DFS; негайно поверніть список, якщо хибні спрацьовування зганяють AP лише на `36–48`.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка подій радарів DFS та списку каналів DCA (Simulated)',
        'Перевірка порога TPC і плану PSC у 6 GHz — Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show ap dot11 5ghz radar-history` фіксує точну AP, канал, час удару радара і 30-хвилинне блокування NOP. Вилучення `120/124/128` залишає `16` чистих каналів 20 MHz (`4` не-DFS + `12` стандартних DFS із 60-секундним CAC), уникаючи 10-хвилинних пауз завантаження через погодний радар.',
      comparisonTable: {
        title: 'Піддіапазони 5 GHz EU (ETSI) — правила DFS, CAC, TPC та EIRP',
        headers: ['Піддіапазон (канали)', 'Частота (MHz)', 'DFS / погодний CAC', 'Макс. EIRP (із TPC)', 'Нотатка планування'],
        rows: [
          ['**UNII-1** (`36–48`)', '`5150–5250`', 'Без DFS (лише всередині)', '`23 dBm` (200 mW)', 'Лише 4 канали; використовуйте разом із DFS'],
          ['**UNII-2A** (`52–64`)', '`5250–5350`', 'DFS, `60 s` CAC, `30 m` NOP', '`23 dBm` (20 dBm без TPC)', 'Чудовий чистий корпоративний внутрішній пул'],
          ['**UNII-2C** (`100–116, 132–140`)', '`5470–5725`', 'DFS, `60 s` CAC, `30 m` NOP', '`30 dBm` (27 dBm без TPC)', 'Перевірте підтримку ch 132–140 старими IoT-клієнтами'],
          ['**Погодний радар** (`120–128`)', '`5600–5650`', 'DFS, **`10 min` CAC**, `30 m` NOP', '`30 dBm` із TPC', 'Виключайте біля аеропортів/метеостанцій при частих подіях'],
          ['**SRD / UNII-3** (`149–165`)*', '`5725–5875`', 'EN 300 440 / ERC 70-03', 'Часто `14 dBm` (25 mW)', '*Перевірте національні правила країни EU перед увімкненням!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щодня о 14:10 половина AP уздовж південного скляного фасаду одночасно скидає клієнтів і стрибає на канал 36',
          causes: [
            'Справжній промінь найближчого аеропортового або метеорологічного радара б’є по каналах DFS (`52–64`, `100–140`), запускаючи звільнення за 10 s і 30-хвилинний NOP.'
          ],
          resolution: [
            'Перевірте мітки часу у `show ap dot11 5ghz radar-history`; вилучіть лише конкретні канали, що постійно спрацьовують (наприклад, `120–128`), перевірте фікси хибних радарів у прошивці AP і не зганяйте всі AP на 4 не-DFS канали.'
          ]
        },
        {
          symptom: 'Нові лікарняні AP перезавантажуються вночі під час патчингу й залишаються без 5 GHz SSID цілих 10 хвилин, поки клієнти збиваються на 2.4 GHz',
          causes: [
            'AP отримали канали погодного радара (`120/124/128`), що вимагають обов’язкового 10-хвилинного пасивного прослуховування CAC за ETSI EN 301 893.'
          ],
          resolution: [
            'Вилучіть `120–128` із DCA у критичних до доступності зонах АБО перевірте підтримку Zero-Wait DFS / швидкого старту на не-DFS каналах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому європейські інженери часто стикаються з 10-хвилинною затримкою старту на каналах 120, 124 і 128?',
          a: 'B1-B2: Ці канали перетинаються з європейським погодним радаром, тому AP має тихо слухати 10 хвилин перед роботою. Детальніше рівня Senior: ETSI EN 301 893 вимагає **`10-хвилинний CAC`** для `5600–5650 MHz` (`проти 60 seconds` на інших каналах DFS). При ударі радара AP повинна звільнити канал за `10 seconds` і накласти `30-хвилинний NOP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи варто вимикати ВСІ канали DFS в офісі на 200 AP, щоб уникнути радарних обривів?',
          a: 'B1-B2: Ні — це залишить лише 4 канали (`36–48`) і викличе жахливу перевантаженість. Детальніше рівня Principal: вимкнення DFS знищує ~75% європейського спектра 5 GHz, змушуючи 200 AP вести жорстку співканальну боротьбу. Залишайте DFS і вилучайте *лише* конкретні забруднені радарами канали з `radar-history` (і переконайтеся, що IoT-клієнти їх підтримують).',
          difficulty: 'Principal'
        },
        {
          q: 'Як TPC (Transmit Power Control) пов’язаний із лімітами EIRP у ETSI EN 301 893?',
          a: 'B1-B2: TPC дозволяє AP знижувати потужність, коли максимум не потрібен — і ETSI винагороджує це +3 dB дозволеної потужності. Детальніше рівня Principal: без TPC діапазон UNII-2A обмежений `20 dBm`, а UNII-2C — `27 dBm`. Сумісний TPC відкриває `23 dBm` (200 mW) та `30 dBm` (1 W) EIRP відповідно, захищаючи радари й знижуючи корпоративний CCI.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому 6 GHz (`5945–6425 MHz`) вважається величезним полегшенням для планування каналів у Європі?',
          a: 'B1-B2: Там немає радарних каналів DFS і додається 24 свіжих канали по 20 MHz. Детальніше рівня Senior: нижній європейський 6 GHz (`480 MHz`) має нуль затримок DFS/CAC і вимагає лише планування **PSC** (`Preferred Scanning Channels: 5, 21, 37, 53, 69, 85`) для каналів `80 MHz`, щоб прискорити виявлення клієнтами разом із позасмуговими маяками `RNR`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спроєктувати європейський неперекритий план каналів 5 GHz та 6 GHz',
        objectives: [
          'Оцінити ризики DFS/CAC поблизу аеропортів',
          'Уникнути пастки перевантаження 4 не-DFS каналів'
        ],
        steps: [
          'Випишіть усі європейські канали 5 GHz (20, 40 і 80 MHz), розділивши не-DFS, DFS із CAC `60 s` та погодний радар із CAC `10 min`.',
          'Розкладіть європейський 6 GHz (`5945–6425 MHz`) на `6 × 80 MHz` блоків із центрами на PSC `5, 21, 37, 53, 69, 85`.',
          'Напишіть план відкату Catalyst 9800 для повернення вилучених погодних каналів, якщо радарні спрацьовування припиняться.'
        ]
      }
    },
    {
      title: 'Zdarzenia radarowe DFS (CAC/NOP), TPC i plany ponownego użycia kanałów (2.4/5/6 GHz)',
      designBrief:
        'Opanuj maszyny stanowe DFS ETSI/FCC (CAC 60 s vs 10 min radaru pogodowego TDWR, 30-minutowy NOP, Channel Move Time), reguły marginesu mocy TPC oraz realne rozłączne plany kanałów dla 2.4, 5 i europejskiego 6 GHz.',
      overview:
        'W paśmie **5 GHz** większość czystego użytecznego widma leży w zakresach **DFS (Dynamic Frequency Selection)** (`UNII-2A`: ch 52–64, `UNII-2C`: ch 100–140/144), dzielonych z radarami wojskowymi, lotniczymi i pogodowymi (**użytkownikami pierwotnymi**). Wi-Fi jest tu **gościem wtórnym**: jeśli impuls radarowy trafi w AP, prawo wymusza natychmiastowe opuszczenie kanału! Zrozumienie `CAC`, `NOP`, `TPC` i fałszywych alarmów radarowych odróżnia odporne plany 5 GHz od tajemniczych rozłączeń w środku dnia.',
      keyConcepts: [
        {
          term: 'Timery DFS: CAC, In-Service Monitoring, Move Time i NOP',
          detail: '**CAC (Channel Availability Check):** AP nasłuchuje w ciszy przed nadawaniem (`60 seconds` standardowo; **`10 minutes`** na europejskim radarze pogodowym `5600–5650 MHz`, kanały `120/124/128` według ETSI EN 301 893!). **Channel Move Time:** opuszczenie kanału w `10 s` po wykryciu radaru. **NOP (Non-Occupancy Period):** kanał trafia na czarną listę na **`30 minutes`** przed ponowną próbą.'
        },
        {
          term: 'Powiązanie regulacyjne z TPC (Transmit Power Control)',
          detail: 'Zgodnie z ETSI EN 301 893 włączenie **TPC** (zdolność redukcji mocy `≥3 dB` / kontrola dynamiczna) odblokowuje pełny pułap **+3 dB EIRP**: UNII-2A `200 mW (23 dBm)` vs `100 mW (20 dBm)` bez TPC; UNII-2C `1 W (30 dBm)` vs `500 mW (27 dBm)` bez TPC. W mechanizmie RRM Catalyst 9800 TPC automatycznie równoważy też nakładanie komórek.'
        },
        {
          term: 'Plany ponownego użycia kanałów we wszystkich trzech pasmach',
          detail: '**2.4 GHz (EU):** trzymaj się **`1 / 6 / 11`** (3 kanały — bolesne reużycie!). **5 GHz (EU 20 MHz):** `36–48` (4 non-DFS) + `52–64` (4 DFS) + `100–140` (11 DFS, pamiętając o 10-min CAC na 120–128 i ograniczeniach krajowych ch 144) = **`19` rozłącznych kanałów 20 MHz** (bez SRD 149–165 w standardowym wysokomocowym EU!). **6 GHz (EU LPI 5945–6425 MHz):** `24×20 MHz`, `12×40 MHz`, `6×80 MHz`, `3×160 MHz`, `1×320 MHz` — **zero DFS**!'
        }
      ],
      architectureDetails: [
        'Unikaj błędu „wyłącz cały DFS”: wyłączenie DFS zostawia w Europie jedynie **4 kanały** (`36, 40, 44, 48`) — gwarantując paraliżujący CCI w każdym wielopiętrowym biurze czy szpitalu! Zamiast tego zostaw DFS włączony (wykluczając `120/124/128` *wyłącznie* blisko lotnisk/stacji meteo, gdzie radary faktycznie wyzwalają alarmy).',
        'Zero-Wait DFS / CAC na radiu wtórnym: nowoczesne AP enterprise wykorzystują dedykowane radia skanujące lub monitorowanie pozakanałowe (`Zero-Wait DFS`), aby z wyprzedzeniem oczyszczać zapasowe kanały DFS i minimalizować przerwy przy realnym radarze.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie używaj w ciemno `ch 120–128` w krytycznych strefach produkcyjnych, gdzie AP po restarcie musi odzyskać Wi-Fi w 2 minuty — **10-minutowy CAC** zostawi AP w ciszy po zaniku zasilania lub aktualizacji, jeśli nie zapewnisz sprawdzonych kanałów niepogodowych.',
        'Deterministyczne wycofanie: wykonaj migawkę listy kanałów DCA Catalyst 9800 (`show wireless profile rf detailed` / `show ap dot11 5ghz summary`) przed dodawaniem lub usuwaniem kanałów DFS; przywróć listę natychmiast, gdy fałszywe radary zepchną AP na samo `36–48`.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja zdarzeń radarowych DFS i listy kanałów DCA (Simulated)',
        'Weryfikacja progu mocy TPC i planu PSC 6 GHz — Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show ap dot11 5ghz radar-history` rejestruje dokładny AP, kanał, znacznik czasu radaru i 30-minutową blokadę NOP. Usunięcie `120/124/128` zachowuje `16` czystych kanałów 20 MHz (`4` non-DFS + `12` standardowych DFS z 60-sekundowym CAC), eliminując 10-minutowe przerwy rozruchu na radarze pogodowym.',
      comparisonTable: {
        title: 'Podpasma 5 GHz w EU (ETSI) — reguły DFS, CAC, TPC oraz EIRP',
        headers: ['Podpasmo (kanały)', 'Częstotliwość (MHz)', 'DFS / CAC pogodowy', 'Maks. EIRP (z TPC)', 'Uwaga projektowa'],
        rows: [
          ['**UNII-1** (`36–48`)', '`5150–5250`', 'Brak DFS (tylko wewnątrz)', '`23 dBm` (200 mW)', 'Tylko 4 kanały; stosuj razem z DFS'],
          ['**UNII-2A** (`52–64`)', '`5250–5350`', 'DFS, `60 s` CAC, `30 m` NOP', '`23 dBm` (20 dBm bez TPC)', 'Świetna czysta pula biurowa wewnątrz'],
          ['**UNII-2C** (`100–116, 132–140`)', '`5470–5725`', 'DFS, `60 s` CAC, `30 m` NOP', '`30 dBm` (27 dBm bez TPC)', 'Sprawdź obsługę ch 132–140 w starszym IoT'],
          ['**Radar pogodowy** (`120–128`)', '`5600–5650`', 'DFS, **`10 min` CAC**, `30 m` NOP', '`30 dBm` z TPC', 'Wyłącz blisko lotnisk/stacji meteo przy częstych alarmach'],
          ['**SRD / UNII-3** (`149–165`)*', '`5725–5875`', 'EN 300 440 / ERC 70-03', 'Często `14 dBm` (25 mW)', '*Sprawdź krajowe przepisy EU przed włączeniem!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Każdego popołudnia o 14:10 połowa AP przy południowej szklanej fasadzie rozłącza klientów i przeskakuje na kanał 36',
          causes: [
            'Rzeczywista wiązka pobliskiego radaru lotniskowego lub pogodowego trafia w kanały DFS (`52–64`, `100–140`), wymuszając ucieczkę w 10 s i 30-minutowy NOP.'
          ],
          resolution: [
            'Potwierdź znaczniki czasu w `show ap dot11 5ghz radar-history`; wyłącz jedynie konkretne wyzwalane kanały (np. `120–128`), zweryfikuj poprawki fałszywych radarów w firmware AP i nie spychaj wszystkich AP na 4 kanały non-DFS.'
          ]
        },
        {
          symptom: 'Nowe AP w szpitalu restartują się w nocy podczas aktualizacji i przez 10 minut nie rozgłaszają 5 GHz, a klienci tłoczą się na 2.4 GHz',
          causes: [
            'AP miały przydzielone kanały radaru pogodowego (`120/124/128`), co uruchomiło obowiązkowe 10-minutowe pasywne okno nasłuchu CAC według ETSI EN 301 893.'
          ],
          resolution: [
            'Usuń `120–128` z DCA w strefach krytycznych dla ciągłości pracy LUB sprawdź obsługę Zero-Wait DFS / szybkiego startu na kanałach non-DFS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie w Europie często trafiają na 10-minutowe opóźnienie startu na kanałach 120, 124 i 128?',
          a: 'B1-B2: Te kanały pokrywają się z europejskim radarem pogodowym, więc AP musi najpierw przez 10 minut milczeć i nasłuchiwać. Szczegół Senior: ETSI EN 301 893 nakazuje **`10-minutowy CAC`** dla `5600–5650 MHz` (`vs 60 seconds` na innych kanałach DFS). Przy wykryciu radaru AP musi zwolnić kanał w `10 seconds` i narzucić `30-minutowy NOP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy należy wyłączyć WSZYSTKIE kanały DFS w biurze na 200 AP, aby uniknąć rozłączeń radarowych?',
          a: 'B1-B2: Nie — zostaną wtedy tylko 4 kanały (`36–48`), co wywoła fatalne zatory. Szczegół Principal: wyłączenie DFS usuwa ~75% europejskiego widma 5 GHz, zmuszając 200 AP do ciężkiego współzawodnictwa współkanałowego. Zostaw DFS i usuwaj *wyłącznie* konkretne kanały dotknięte radarami z `radar-history` (upewniając się, że klienci IoT je obsługują).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak TPC (Transmit Power Control) wpływa na limity EIRP w normie ETSI EN 301 893?',
          a: 'B1-B2: TPC pozwala AP obniżać moc, gdy nie jest potrzebna — a ETSI nagradza to dodatkowymi +3 dB dozwolonej mocy. Szczegół Principal: bez TPC pasmo UNII-2A ma limit `20 dBm`, a UNII-2C `27 dBm`. Zgodny TPC odblokowuje `23 dBm` (200 mW) i `30 dBm` (1 W) EIRP, chroniąc radary i redukując CCI.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego 6 GHz (`5945–6425 MHz`) jest tak dużą ulgą przy planowaniu kanałów w Europie?',
          a: 'B1-B2: Nie ma tam kanałów radarowych DFS i dochodzą 24 świeże kanały po 20 MHz. Szczegół Senior: dolne europejskie 6 GHz (`480 MHz`) jest wolne od opóźnień DFS/CAC i wymaga jedynie planowania **PSC** (`Preferred Scanning Channels: 5, 21, 37, 53, 69, 85`) dla szerokości `80 MHz`, przyspieszającego wykrywanie przez klientów wraz z pozapasmowym `RNR`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zaprojektuj europejski rozłączny plan kanałów 5 GHz i 6 GHz',
        objectives: [
          'Zmapować ryzyko DFS/CAC w pobliżu lotnisk',
          'Uniknąć pułapki zatorów na 4 kanałach non-DFS'
        ],
        steps: [
          'Wypisz wszystkie europejskie kanały 5 GHz (20, 40 i 80 MHz) z podziałem na non-DFS, DFS z CAC `60 s` i radar pogodowy z CAC `10 min`.',
          'Rozpisz europejskie 6 GHz (`5945–6425 MHz`) na `6 × 80 MHz` bloków wyśrodkowanych na PSC `5, 21, 37, 53, 69, 85`.',
          'Przygotuj plan wycofania w Catalyst 9800, aby przywrócić wyłączone kanały pogodowe, jeśli zagrożenie radarowe ustąpi.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. wifi-rf-channel-widths-20-320mhz
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-channel-widths-20-320mhz',
    {
      title: 'Ширина каналів (20–320 MHz): штраф шумової полиці +3 dB, EU LPI PSD та корпоративні компроміси',
      designBrief:
        'Кількісно оцініть точний штраф `+3 dB` на шумовій полиці при кожному подвоєнні ширини каналу, порівняйте масштабування потужності LPI 6 GHz у США та ЄС і обґрунтуйте, чому `20/40 MHz` (5 GHz) і `80 MHz` (6 GHz) переважають `160/320 MHz` у багатоточкових корпоративних мережах.',
      overview:
        'Розширення каналу з `20 → 40 → 80 → 160 → 320 MHz` подвоює теоретичну пікову швидкість *на папері*, але в реальних корпоративних мережах із багатьма AP накладає **три суворі штрафи**: (1) **`+3.01 dB` вищу теплову шумову полицю** на кожне подвоєння (`+12 dB` від 20 до 320 MHz!), (2) **удвічі менше унікальних неперекритих каналів** (вибух CCI між поверхами!), і (3) в **європейському 6 GHz LPI (фіксована стеля EIRP `23 dBm`)** потужність на 1 MHz *падає* на `3 dB` при кожному подвоєнні — різко зменшуючи SNR!',
      keyConcepts: [
        {
          term: 'Штраф теплового шуму +3 dB на кожне подвоєння ширини',
          detail: 'Тепловий шум зростає лінійно зі смугою (`10×log10(BW)`). Перехід із `20 MHz` (`-101 dBm` ідеал) до `40 MHz` (`-98`), `80 MHz` (`-95`), `160 MHz` (`-92`) або `320 MHz` (`-89 dBm`) вводить **`+3 / +6 / +9 / +12 dB` додаткового шуму** прямо у вхідний каскад приймача, змушуючи віддалених клієнтів переходити на нижчі порядки MCS.'
        },
        {
          term: 'Колапс повторного використання каналів (математика європейського спектра)',
          detail: 'У європейському **5 GHz** (`~19` чистих каналів 20 MHz): `40 MHz` залишає `9` каналів, `80 MHz` залишає `4` канали (лише `1` не-DFS!), `160 MHz` залишає **`2` канали разом** (повністю непридатно для багатоточкового enterprise!). У європейському **6 GHz** (`480 MHz`, `5945–6425 MHz`): `20 MHz = 24 ch`, `40 = 12 ch`, `80 = 6 ch`, `160 = 3 ch`, **`320 MHz = 1 єдиний канал!`**'
        },
        {
          term: 'Пастка фіксованого EIRP у EU LPI проти масштабування PSD у FCC',
          detail: 'У **США (FCC LPI)** щільність становить `5 dBm/MHz` — подвоєння ширини *подвоює сумарний EIRP* (`+3 dB` Tx компенсує `+3 dB` шуму!). У **Європі (ETSI EN 303 687 LPI)** PSD = `10 dBm/MHz` **із жорсткою стелею `23 dBm` сумарного EIRP**: тож розширення понад `20 MHz` (`23 dBm`) **НЕ** додає потужності Tx! PSD падає на `-3 dB/MHz` за подвоєння (`20 MHz ≈ 10 dBm/MHz` → `320 MHz ≈ -2 dBm/MHz`), погіршуючи дальність/SNR на *кожному* кроці.'
        }
      ],
      architectureDetails: [
        'Чому Wi-Fi 7 `320 MHz` у Європі — переважно *лабораторна / домашня / однокімнатна* демонстрація: нижній 6 GHz у ЄС (`5945–6425 MHz`) вміщує лише **один** канал `320 MHz` — отже, кожна AP у кампусі зіштовхуватиметься на тому самому каналі, водночас втрачаючи `12 dB` SNR порівняно з `20 MHz`!',
        'Прагматичні корпоративні базові лінії (коригуйте за щільністю та стінами!): **2.4 GHz** = ЗАВЖДИ лише `20 MHz` (ніколи `40 MHz`!). **5 GHz** = `20 MHz` (щільні офіси, стадіони, лікарні, склади) або `40 MHz` (офіси низької/середньої щільності з повним пулом DFS). **6 GHz (EU)** = **максимум `80 MHz`** (6 неперекритих каналів на PSC, оптимальний баланс швидкості й повторного використання) або **`40 MHz`** (надвисока щільність на кшталт аудиторій).',
        'Передумова та попередження про ризик: перемикання активного поверху з `20 MHz` на `80/160 MHz` у 5 GHz обвалює кількість каналів із `16–19` до `2–4`, спричиняючи різкі сплески міжповерхового CCI та зниження сумарної ємності для багатьох користувачів, навіть якщо один ноутбук без навантаження покаже більший тест.',
        'Детермінований відкат: змінюйте ширину каналу через оновлення RF-профілів (`dca chan-width`) у вікна обслуговування; перевірте повторне використання сусідів у `show ap dot11 5ghz summary` і негайно поверніть `20 MHz`, якщо зросте утилізація airtime або % ретраїв.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Налаштування безпечної ширини каналів за діапазонами (Simulated)',
        'Калькулятор EU LPI PSD та штрафу SNR — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python підтверджує, що європейський 6 GHz LPI залишається притиснутим до **`23.00 dBm` EIRP** на всіх ширинах: `20 MHz` дає `24` канали і PSD `9.99 dBm/MHz` (`-100.99 dBm` kTB); `320 MHz` залишає **`1` єдиний канал**, обрушує PSD до **`-2.05 dBm/MHz`** (`-12 dB`!) і піднімає шум до **`-88.95 dBm`**.',
      comparisonTable: {
        title: 'Компроміси ширини каналів у європейських (ETSI) багатоточкових корпоративних мережах',
        headers: ['Ширина', 'Штраф шуму проти 20 MHz', 'Канали EU 5 GHz*', 'Канали EU 6 GHz', 'Корпоративна придатність'],
        rows: [
          ['**`20 MHz`**', '`0 dB` (база)', '`16–19`', '`24`', 'Обов’язково для 2.4 GHz; **найкраще** для щільного 5 GHz і складів'],
          ['**`40 MHz`**', '`+3.0 dB`', '`8–9`', '`12`', 'Помірна щільність 5 GHz (із DFS); надщільний 6 GHz'],
          ['**`80 MHz`**', '`+6.0 dB`', '`4` (`1` не-DFS)', '`6` (PSC)', 'Уникайте у багатоточковому 5 GHz; **золота середина EU 6 GHz**'],
          ['**`160 MHz`**', '`+9.0 dB`', '`2`', '`3`', 'Рідко придатна в багатоповерхових офісах ЄС; нішеві лабораторії/дім'],
          ['**`320 MHz`**', '`+12.0 dB`', 'N/A', '**лише `1`!**', 'У ЄС лише однокімнатні демо Wi-Fi 7 до відкриття верхнього 6 GHz']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівник скаржиться, що тест iPerf на одному ноутбуці впав після переведення офісу на 100 AP із 80 MHz на 20 MHz, хоча дзвінки Zoom раптом перестали підвисати',
          causes: [
            'Пікову швидкість одного клієнта обміняли на `4×` більше унікальних каналів, на `-6 dB` нижчу шумову полицю та кардинально менший CCI на 100 AP.'
          ],
          resolution: [
            'Оцінюйте **сумарну ємність поверху** та **затримку/джиттер p95** під час реальних нарад, а не один вільний спідтест о 7 ранку. Використовуйте `6 GHz` (`80 MHz`) для продуктивних ноутбуків, тримаючи 5 GHz чистим (`20/40 MHz`).'
          ]
        },
        {
          symptom: 'Клієнти EU 6 GHz на ширині `160 MHz` падають назад на 5 GHz на краю кімнат швидше, ніж очікувалось',
          causes: [
            'За фіксованої європейської стелі `23 dBm` EIRP канал `160 MHz` тонко розмазує енергію (`0.96 dBm/MHz`) і водночас піднімає шум на `+9 dB` проти `20 MHz` — скорочуючи запас SNR на межі.'
          ],
          resolution: [
            'Зменште ширину EU 6 GHz із `160 MHz` до `80 MHz` (або `40 MHz` у щільних залах), щоб повернути `+3 to +6 dB` ефективного SNR і подвоїти/почетверити кількість унікальних каналів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому розширення каналу Wi-Fi з 20 MHz до 80 MHz зменшує дальність і погіршує SNR на межі?',
          a: 'B1-B2: Ширші канали впускають більше фонового шуму і тонше розмазують ту саму потужність передавача. Детальніше рівня Principal: шум зростає на `10×log10(80/20) = +6.02 dB` (`kTB: -101 → -95 dBm`). Якщо регулятор не дозволяє підняти сумарну потужність Tx на `+6 dB` (як масштабування PSD у FCC LPI), SNR падає на `6 dB` по всій комірці, змушуючи раніше переходити на нижчий MCS.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть вирішальну різницю між US FCC та EU ETSI 6 GHz LPI при розширенні каналів із 20 до 160 MHz.',
          a: 'B1-B2: США дозволяють AP підвищувати сумарну потужність на ширших каналах; Європа жорстко обмежує сумарну потужність на 23 dBm. Детальніше рівня Principal: FCC LPI задає **`5 dBm/MHz`**, тож EIRP зростає (`18 → 21 → 24 → 27 → 30 dBm`). ETSI EN 303 687 задає **`10 dBm/MHz` зі стелею `23 dBm` сумарно** — тобто `20 MHz` уже впирається у стелю, і кожне розширення знижує PSD на `3 dB/подвоєння` (`+9 dB` шуму при НУЛЬОВІЙ прибавці Tx!).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `320 MHz` Wi-Fi 7 сьогодні непрактичний у європейській багатоточковій корпоративній мережі?',
          a: 'B1-B2: Європа відкрила лише нижню половину 6 GHz (`480 MHz`), куди вміщується лише один канал `320 MHz`. Детальніше рівня Principal: один канал означає нульове повторне використання частот між поверхами/AP (найгірший CCI), плюс стрибок шумової полиці `+12 dB` і стелю PSD `-2 dBm/MHz` — тож `80 MHz` (`6` каналів PSC) кардинально кращий для корпоративної ємності.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ніколи не можна вмикати `40 MHz` на 2.4 GHz в офісах або багатоквартирних будинках?',
          a: 'B1-B2: Він з’їдає дві третини всього діапазону та перекриває все навколо. Детальніше рівня Senior: 2.4 GHz охоплює лише `~83.5 MHz` (`2400–2483.5 MHz`), залишаючи місце для **одного** неперекритого каналу `40 MHz` і часткового перекриття кожного сусіда — це запускає безперервні колізії ACI і шкодить Bluetooth/Zigbee.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння SNR лінку FCC проти ETSI 6 GHz LPI для 20–320 MHz',
        objectives: [
          'Кількісно визначити точну розбіжність масштабування PSD/EIRP',
          'Обґрунтувати вибір ширини каналу нетехнічним керівникам'
        ],
        steps: [
          'Запустіть Python-скрипт EU LPI і додайте поруч стовпець для FCC LPI (`min(30.0, 5.0 + 10*log10(bw))`).',
          'Обчисліть результуючу дельту SNR (`dB`) між ЄС і США на `20 MHz`, `80 MHz`, `160 MHz` і `320 MHz`.',
          'Напишіть обґрунтування на 4 речення для керівництва, пояснюючи вибір `20 MHz` (2.4/щільний 5 GHz) + `80 MHz` (EU 6 GHz) замість `160/320 MHz`.'
        ]
      }
    },
    {
      title: 'Szerokości kanałów (20–320 MHz): kara tła szumów +3 dB, PSD w EU LPI i kompromisy enterprise',
      designBrief:
        'Wyznacz dokładnie karę `+3 dB` poziomu szumów przy każdym podwojeniu szerokości kanału, porównaj skalowanie mocy 6 GHz LPI w USA i Europie oraz obroń wybór `20/40 MHz` (5 GHz) i `80 MHz` (6 GHz) nad `160/320 MHz` w wielopunktowych sieciach enterprise.',
      overview:
        'Poszerzanie kanału z `20 → 40 → 80 → 160 → 320 MHz` podwaja teoretyczną prędkość szczytową *na papierze*, ale w rzeczywistych sieciach z wieloma AP nakłada **trzy dotkliwe kary**: (1) **`+3.01 dB` wyższe termiczne tło szumów** na każde podwojenie (`+12 dB` między 20 a 320 MHz!), (2) **o połowę mniej unikalnych rozłącznych kanałów** (eksplozja CCI między piętrami!) oraz (3) w **europejskim 6 GHz LPI (stały limit EIRP `23 dBm`)** moc na MHz *spada* o `3 dB` na podwojenie — gwałtownie tnąc SNR!',
      keyConcepts: [
        {
          term: 'Kara szumu termicznego +3 dB na każde podwojenie pasma',
          detail: 'Szum termiczny rośnie liniowo z szerokością pasma (`10×log10(BW)`). Przejście z `20 MHz` (`-101 dBm` idealnie) na `40 MHz` (`-98`), `80 MHz` (`-95`), `160 MHz` (`-92`) lub `320 MHz` (`-89 dBm`) wstrzykuje **`+3 / +6 / +9 / +12 dB` dodatkowego szumu** wprost do odbiornika, spychając dalszych klientów na niższe rzędy MCS.'
        },
        {
          term: 'Załamanie ponownego użycia kanałów (matematyka widma EU)',
          detail: 'W europejskim **5 GHz** (`~19` czystych kanałów 20 MHz): `40 MHz` zostawia `9` kanałów, `80 MHz` zostawia `4` kanały (tylko `1` non-DFS!), `160 MHz` zostawia **`2` kanały łącznie** (bezużyteczne w wielopunktowym enterprise!). W europejskim **6 GHz** (`480 MHz`, `5945–6425 MHz`): `20 MHz = 24 ch`, `40 = 12 ch`, `80 = 6 ch`, `160 = 3 ch`, **`320 MHz = 1 jedyny kanał!`**'
        },
        {
          term: 'Pułapka stałego EIRP w EU LPI vs skalowanie PSD w FCC',
          detail: 'W **USA (FCC LPI)** gęstość wynosi `5 dBm/MHz` — podwojenie szerokości *podwaja całkowity EIRP* (`+3 dB` Tx kompensuje `+3 dB` szumu!). W **Europie (ETSI EN 303 687 LPI)** PSD to `10 dBm/MHz` **z limitem całkowitym `23 dBm` EIRP**: więc poszerzanie ponad `20 MHz` (`23 dBm`) **NIE** dodaje mocy Tx! PSD spada o `-3 dB/MHz` przy podwojeniu (`20 MHz ≈ 10 dBm/MHz` → `320 MHz ≈ -2 dBm/MHz`), pogarszając zasięg/SNR na *każdym* kroku.'
        }
      ],
      architectureDetails: [
        'Dlaczego `320 MHz` Wi-Fi 7 w Europie to głównie pokaz *laboratoryjny / domowy / jednopokojowy*: dolne 6 GHz w EU (`5945–6425 MHz`) mieści tylko **jeden** kanał `320 MHz` — czyli każdy AP w kampusie kolidowałby na tym samym kanale, tracąc przy tym `12 dB` SNR względem `20 MHz`!',
        'Pragmatyczne standardy enterprise (dostosuj do gęstości i ścian!): **2.4 GHz** = ZAWSZE tylko `20 MHz` (nigdy `40 MHz`!). **5 GHz** = `20 MHz` (gęste biura, stadiony, szpitale, magazyny) lub `40 MHz` (niska/średnia gęstość biura z pełnym DFS). **6 GHz (EU)** = **maks. `80 MHz`** (6 rozłącznych kanałów na PSC — złoty środek) lub **`40 MHz`** (bardzo duża gęstość, np. aule).',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie aktywnego piętra z `20 MHz` na `80/160 MHz` w 5 GHz ścina liczbę kanałów z `16–19` do `2–4`, powodując skok międzypiętrowego CCI i niższą łączną pojemność dla wielu użytkowników, nawet jeśli jeden nieobciążony laptop pokaże szybszy test.',
        'Deterministyczne wycofanie: zmieniaj szerokości kanałów przez profile RF (`dca chan-width`) w oknie serwisowym; sprawdź podział kanałów w `show ap dot11 5ghz summary` i natychmiast wróć do `20 MHz` przy wzroście utylizacji airtime lub % retransmisji.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Bezpieczne szerokości kanałów dla poszczególnych pasm (Simulated)',
        'Kalkulator PSD EU LPI i kary SNR — Python 3.15 (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python potwierdza, że europejskie 6 GHz LPI stoi na sztywnym limicie **`23.00 dBm` EIRP** dla każdej szerokości: `20 MHz` daje `24` kanały i PSD `9.99 dBm/MHz` (`-100.99 dBm` kTB); `320 MHz` zostawia **`1` jedyny kanał**, zbija PSD do **`-2.05 dBm/MHz`** (`-12 dB`!) i podnosi szum do **`-88.95 dBm`**.',
      comparisonTable: {
        title: 'Kompromisy szerokości kanałów w europejskich (ETSI) wielopunktowych sieciach enterprise',
        headers: ['Szerokość', 'Kara szumu vs 20 MHz', 'Kanały EU 5 GHz*', 'Kanały EU 6 GHz', 'Dopasowanie enterprise'],
        rows: [
          ['**`20 MHz`**', '`0 dB` (baza)', '`16–19`', '`24`', 'Obowiązkowe dla 2.4 GHz; **najlepsze** dla gęstego 5 GHz i magazynów'],
          ['**`40 MHz`**', '`+3.0 dB`', '`8–9`', '`12`', 'Średnia gęstość 5 GHz (z DFS); bardzo gęste 6 GHz'],
          ['**`80 MHz`**', '`+6.0 dB`', '`4` (`1` non-DFS)', '`6` (PSC)', 'Unikaj w wielopunktowym 5 GHz; **złoty środek EU 6 GHz**'],
          ['**`160 MHz`**', '`+9.0 dB`', '`2`', '`3`', 'Rzadko sensowne w wielopiętrowych biurach EU; laboratoria/dom'],
          ['**`320 MHz`**', '`+12.0 dB`', 'N/A', '**tylko `1`!**', 'W EU tylko jednopokojowe demo Wi-Fi 7 do otwarcia górnego 6 GHz']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Prezes skarży się, że iPerf na jednym laptopie spadł po przełączeniu 100-AP biura z 80 MHz na 20 MHz, choć rozmowy Zoom przestały się zacinać',
          causes: [
            'Szczytową prędkość jednego klienta wymieniono na `4×` więcej unikalnych kanałów, o `-6 dB` niższe tło szumów i drastycznie mniejszy CCI na 100 AP.'
          ],
          resolution: [
            'Mierz **łączną pojemność piętra** oraz **opóźnienia/jitter p95** podczas realnych spotkań — nie jeden pusty speedtest o 7 rano. Użyj `6 GHz` (`80 MHz`) dla wydajnych laptopów, trzymając 5 GHz czystym (`20/40 MHz`).'
          ]
        },
        {
          symptom: 'Klienci EU 6 GHz na `160 MHz` spadają z powrotem na 5 GHz przy krawędziach pokoi szybciej niż oczekiwano',
          causes: [
            'Przy stałym europejskim limicie `23 dBm` EIRP pasmo `160 MHz` rozprasza energię (`0.96 dBm/MHz`) i podnosi szum o `+9 dB` względem `20 MHz` — tnąc margines SNR na krawędzi.'
          ],
          resolution: [
            'Obniż szerokość EU 6 GHz ze `160 MHz` do `80 MHz` (lub `40 MHz` w gęstych salach), aby odzyskać `+3 to +6 dB` efektywnego SNR i podwoić/poczworzyć liczbę kanałów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego poszerzanie kanału Wi-Fi z 20 MHz do 80 MHz zmniejsza zasięg i psuje SNR na brzegu?',
          a: 'B1-B2: Szersze kanały wpuszczają więcej szumu tła i cieniej rozkładają tę samą moc nadawania. Szczegół Principal: szum rośnie o `10×log10(80/20) = +6.02 dB` (`kTB: -101 → -95 dBm`). Jeśli regulator nie pozwala zwiększyć całkowitej mocy Tx o `+6 dB` (jak skalowanie PSD w FCC LPI), SNR spada o `6 dB` w całej komórce, wymuszając szybszy spadek MCS.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij kluczową różnicę między US FCC a EU ETSI 6 GHz LPI przy poszerzaniu kanałów z 20 do 160 MHz.',
          a: 'B1-B2: USA pozwalają zwiększać całkowitą moc na szerszych kanałach; Europa blokuje całkowitą moc na 23 dBm. Szczegół Principal: FCC LPI stosuje **`5 dBm/MHz`**, więc EIRP rośnie (`18 → 21 → 24 → 27 → 30 dBm`). ETSI EN 303 687 stosuje **`10 dBm/MHz` z sufitem `23 dBm` łącznie** — więc już `20 MHz` dobija do limitu, a poszerzanie obniża PSD o `3 dB/podwojenie` (`+9 dB` szumu przy ZERO zysku Tx!).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `320 MHz` Wi-Fi 7 jest dziś niepraktyczne w europejskiej sieci enterprise z wieloma AP?',
          a: 'B1-B2: Europa otworzyła tylko dolną połowę 6 GHz (`480 MHz`), w której mieści się jeden kanał `320 MHz`. Szczegół Principal: jeden kanał oznacza zerowe ponowne użycie częstotliwości między piętrami/AP (najgorszy CCI), plus skok szumu `+12 dB` i PSD `-2 dBm/MHz` — przez co `80 MHz` (`6` kanałów PSC) wygrywa zdecydowanie pod względem pojemności.',
          difficulty: 'Principal'
        },
        {
          q: 'Czemu nigdy nie wolno włączać `40 MHz` na 2.4 GHz w biurach ani blokach mieszkalnych?',
          a: 'B1-B2: Zajmuje dwie trzecie całego pasma i koliduje ze wszystkim w pobliżu. Szczegół Senior: 2.4 GHz ma tylko `~83.5 MHz` (`2400–2483.5 MHz`), co pozwala na **jeden** rozłączny kanał `40 MHz` i częściowe nakładanie z każdym sąsiadem — wywołując nieustanne kolizje ACI i zakłócając Bluetooth/Zigbee.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie SNR łącza FCC vs ETSI 6 GHz LPI dla 20–320 MHz',
        objectives: [
          'Policzalnie wykazać rozbieżność skalowania PSD/EIRP',
          'Uzasadnić wybór szerokości kanału odbiorcom nietechnicznym'
        ],
        steps: [
          'Uruchom skrypt Python EU LPI i dopisz kolumnę dla FCC LPI (`min(30.0, 5.0 + 10*log10(bw))`).',
          'Wyznacz wynikową deltę SNR (`dB`) między EU a US dla `20 MHz`, `80 MHz`, `160 MHz` i `320 MHz`.',
          'Napisz 4-zdaniowe uzasadnienie dla zarządu wyjaśniające wybór `20 MHz` (2.4/gęste 5 GHz) + `80 MHz` (EU 6 GHz) zamiast `160/320 MHz`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. wifi-rf-eu-etsi-regulatory-6ghz
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-eu-etsi-regulatory-6ghz',
    {
      title: 'Регуляторна архітектура EU/ETSI для Wi-Fi: EN 300 328, EN 301 893 та EN 303 687 (6 GHz)',
      designBrief:
        'Точно орієнтуйтеся у вимогах європейської директиви RED 2014/53/EU для `2.4 GHz` (EN 300 328), `5 GHz` (EN 301 893) і `6 GHz` (EN 303 687 / ECC Decision (20)01) — включно з LPI проти VLP, відсутністю AFC Standard Power сьогодні та пастками транскордонних кодів країн.',
      overview:
        'Використання закупленого у США обладнання або сліпе застосування дизайн-гайдів FCC у Європі призводить до **незаконного випромінювання, незавантажуваних зовнішніх радіо 6 GHz і провалів аудитів/митниці**. За директивою ЄС **Radio Equipment Directive (RED 2014/53/EU)** три гармонізовані стандарти ETSI регулюють корпоративний Wi-Fi: **`EN 300 328`** (`2.4 GHz`), **`EN 301 893`** (`5 GHz`) і **`EN 303 687`** (`6 GHz 5945–6425 MHz`).',
      keyConcepts: [
        {
          term: 'ETSI EN 300 328 (2.4 GHz) та EN 301 893 (5 GHz)',
          detail: '**EN 300 328** охоплює `2400–2483.5 MHz` (макс. EIRP `100 mW / 20 dBm`, канали 1–13; адаптивні правила LBT/CCA). **EN 301 893** регулює `5 GHz` WAS/RLAN: `5150–5250 MHz` (`23 dBm` всередині), `5250–5350 MHz` (`23 dBm` із TPC, DFS, всередині), `5470–5725 MHz` (`30 dBm` із TPC, DFS, `10-min` погодний CAC на `5600–5650`). Примітка: `5725–5875` (`SRD`) підпадає під EN 300 440 / національні рішення, а *не* під американські правила UNII-3 `36 dBm`!'
        },
        {
          term: 'ETSI EN 303 687 та ECC Decision (20)01 (EU 6 GHz: 5945–6425 MHz)',
          detail: 'Європа гармонізувала лише **нижні 480 MHz (`5945–6425 MHz`)** — **НЕ** американські `1200 MHz` (`5925–7125 MHz`). Існують два класи: **LPI (Low Power Indoor):** **`23 dBm (200 mW)` середній EIRP**, **`10 dBm/MHz` PSD**, *тільки всередині* (жодних вуличних/всепогодних/батарейних AP, вбудовані антени). **VLP (Very Low Power):** **`14 dBm (25 mW)` середній EIRP**, **`1 dBm/MHz` PSD** (дозволяє короткодистанційне вуличне/портативне використання).'
        },
        {
          term: 'У Європі поки НЕМАЄ Standard Power / AFC та статус верхнього 6 GHz',
          detail: 'На відміну від США/Канади (`FCC Standard Power 36 dBm` надворі/із зовнішніми антенами через **Automated Frequency Coordination / AFC**), **EU/CEPT ще НЕ дозволили Standard Power 6 GHz AFC**. Зовнішні розгортання Wi-Fi в ЄС мають покладатися на **`2.4 GHz` + `5 GHz` UNII-2C** (де дозволено надворі). Верхній 6 GHz (`6425–7125 MHz`) досі досліджується на європейському/WRC/RSPG рівні (співіснування мобільних IMT та WAS/RLAN).'
        }
      ],
      architectureDetails: [
        'Регіональна блокування апаратних SKU (`-E` проти `-B`): точки доступу Cisco, придбані з доменом США `-B`, не можуть законно програмно перейти на європейський домен `-E` (і навпаки). Перевіряйте точні SKU `-E` / `-Z` / `-ROW` у кожному замовленні для сайтів ЄС — особливо для 6 GHz і складів!',
        'Національні винятки всередині Європи: навіть у межах Європи перевіряйте локальні правила (наприклад, британський Ofcom має нюанси щодо верхнього SRD/6 GHz; окремі держави обмежують деякі канали `5 GHz` або вуличний UNII-2C). Ніколи не копіюйте один універсальний код країни на `DE`, `PL`, `UA`, `GB` і `US`!',
        'Передумова та попередження про ризик: ніколи не монтуйте внутрішню **LPI** AP 6 GHz (`23 dBm`, вбудовані антени) під навісом зовнішньої рампи, у відкритому паркінгу чи всередині всепогодного пластикового боксу NEMA — це порушує припущення **ECC Decision (20)01 / EN 303 687** щодо затухання стін будівлі та створює ризик завад радіорелейним/супутниковим лініям.',
        'Детермінований відкат: суворо розділяйте AP різних країн на окремі **Policy/Site Tags** із перевіреними ISO-кодами країн (`DE`, `PL`, `FR`, `NL` тощо); перевіряйте `show ap country` одразу після міграцій контролерів або замін RMA.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Аудит коду країни та регуляторного домену (Simulated)',
        'Чек-лист гейта проєктування зовнішнього майданчика / рампи (відповідність ЄС) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show wireless country configured` підтверджує точні коди ISO, що відповідають фізичним AP домену `-E` на кожному сайті; `show ap dot11 6ghz summary` підтверджує, що канали LPI суворо лежать у межах `5945–6425 MHz` (`ch 1–93`), а не `UNII-6/7/8`.',
      comparisonTable: {
        title: 'Порівняння регуляторних норм неліцензованого Wi-Fi: EU (ETSI) проти US (FCC)',
        headers: ['Діапазон / функція', 'EU / CEPT (ETSI)', 'US (FCC)', 'Критична пастка міграції'],
        rows: [
          ['**2.4 GHz**', '`EN 300 328`: ch `1–13`, **`20 dBm` (100 mW)** EIRP', 'ch `1–11`, `30 dBm` conducted (+gain)', 'Не вмикайте EU ch `12/13`, якщо є ноутбуки зі США'],
          ['**5 GHz UNII-1** (`36–48`)', '`EN 301 893`: **`23 dBm`**, **тільки всередині**', '`30 dBm` (правила всередині/надворі)', 'НЕ використовуйте UNII-1 на вулиці в ЄС!'],
          ['**5 GHz UNII-2C** (`100–140`)', '`EN 301 893`: **`30 dBm`** із TPC, CAC `10m` на `120–128`', '`24 dBm` conducted / `30 dBm` EIRP', 'Таймери старту погодного радара CAC у ЄС'],
          ['**5 GHz UNII-3** (`149–165`)', 'SRD `EN 300 440`: часто **`14 dBm`** (різниться)', '`30 dBm` conducted / `36 dBm` EIRP', 'Великий сюрприз при переносі зовнішніх PtP US→EU'],
          ['**Спектр 6 GHz**', '`EN 303 687`: **`5945–6425 MHz`** (`480 MHz`)', '`5925–7125 MHz` (`1200 MHz`)', 'У ЄС **нуль** каналів верхнього 6 GHz (`ch > 93`)'],
          ['**6 GHz LPI / VLP / SP**', 'LPI **`23 dBm`** (`10 dBm/MHz`), VLP `14 dBm`, **без AFC/SP**', 'LPI `5 dBm/MHz` (до `30 dBm`), **SP `36 dBm` з AFC**', 'Неможливо будувати вуличні 6 GHz склади в ЄС зараз']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нова Wi-Fi 6E AP 6 GHz, надіслана з головного офісу в США, відмовляється приєднуватися до європейського Catalyst 9800 із кодом Польщі (`PL`)',
          causes: [
            'Невідповідність регуляторного домену: AP `-B` (FCC) не може приєднатися до контролера/сайту з кодом `-E` (ETSI) без збігу апаратного домену.'
          ],
          resolution: [
            'Закуповуйте регіонально правильні SKU `-E` для офісів у ЄС; ніколи не обходьте блокування та не підставляйте чужі коди країн (`GB`/`US`), щоб змусити AP підключитись.'
          ]
        },
        {
          symptom: 'Міцні американські сканери штрих-кодів ніколи не бачать європейську офісну AP 2.4 GHz, що працює на каналі `13`',
          causes: [
            'Канали `12` і `13` незаконні в домені FCC (`US`); налаштовані під США клієнти сканують лише `1–11`!'
          ],
          resolution: [
            'Тримайте корпоративний DCA `2.4 GHz` суворо обмеженим **`1 / 6 / 11`** у всьому світі — навіть у Європі — заради повної сумісності клієнтів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які три гармонізовані стандарти ETSI регулюють Wi-Fi 2.4 GHz, 5 GHz і 6 GHz у Європі?',
          a: 'B1-B2: EN 300 328 для 2.4 GHz, EN 301 893 для 5 GHz і EN 303 687 для 6 GHz. Детальніше рівня Principal: усі три діють у межах директиви ЄС RED 2014/53/EU: **`EN 300 328`** (`2400–2483.5 MHz`, `20 dBm`), **`EN 301 893`** (`5150–5725 MHz`, правила DFS/TPC) і **`EN 303 687`** (`5945–6425 MHz`, LPI/VLP за ECC Decision (20)01).',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можна сьогодні розгорнути зовнішній вуличний mesh-майданчик 6 GHz Wi-Fi 6E/7 у європейському логістичному хабі через AFC Standard Power?',
          a: 'B1-B2: Ні — Standard Power AFC дозволено у США/Канаді, але ще не гармонізовано в Європі. Детальніше рівня Principal: за `ECC Decision (20)01` і `ETSI EN 303 687` у `5945–6425 MHz` дозволені лише **LPI (`23 dBm`, тільки всередині)** і **VLP (`14 dBm`, портативні на малу відстань)**. Зовнішні склади в ЄС мають лишатися на `2.4 GHz` (`20 dBm`) і `5 GHz UNII-2C` (`30 dBm` із TPC).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому європейські компанії все одно уникають каналу 13 на 2.4 GHz, хоча ETSI EN 300 328 його дозволяє?',
          a: 'B1-B2: Багато імпортних ноутбуків, телефонів і IoT ігнорують канали 12 і 13 — а план `1/5/9/13` трохи перекривається. Детальніше рівня Senior: канали OFDM шириною `20 MHz` мають спектральну маску `22 MHz`; крок у `4` канали (`1-5-9-13`) дає невелике сусіднє перекриття й відрізає залочені під FCC пристрої гостей/IoT. План **`1 / 6 / 11`** запобігає обом проблемам.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи законно помістити внутрішню Cisco 6 GHz LPI AP у всепогодний пластиковий бокс NEMA над зовнішньою рампою в Німеччині?',
          a: 'B1-B2: Ні — пластикові корпуси не вважаються внутрішніми будівлями! Детальніше рівня Principal: `LPI` покладається на затухання стін будівлі для захисту фіксованих мікрохвильових і супутникових ліній у `5945–6425 MHz`. Монтаж LPI надворі (навіть у склопластику/полікарбонаті) порушує `ECC Decision (20)01` і `RED 2014/53/EU`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця регуляторного аудиту для транскордонних сайтів ЄС проти США',
        objectives: [
          'Запобігти помилкам закупівлі SKU `-B` / `-E`',
          'Скласти карту законних зовнішніх діапазонів для кожної країни'
        ],
        steps: [
          'Побудуйте матрицю відповідності `2.4`, `5 UNII-1/2A/2C/SRD` і `6 GHz` для офісу всередині та зовнішнього майданчика в `DE` / `PL` проти `US`.',
          'Перевірте критерії аудиту `show wireless country configured` на Catalyst 9800 для міжнародної корпорації.',
          'Опишіть формальний порядок перевірки оновлень національних телеком-регуляторів перед розгортанням поза ЄС (наприклад, `UK`, `CH`, `UA`).'
        ]
      }
    },
    {
      title: 'Architektura regulacyjna Wi-Fi w EU/ETSI: EN 300 328, EN 301 893 i EN 303 687 (6 GHz)',
      designBrief:
        'Swobodnie poruszaj się po wymaganiach dyrektywy RED 2014/53/EU dla `2.4 GHz` (EN 300 328), `5 GHz` (EN 301 893) i `6 GHz` (EN 303 687 / ECC Decision (20)01) — w tym LPI vs VLP, brak AFC Standard Power obecnie oraz pułapki kodów krajów.',
      overview:
        'Wdrażanie sprzętu kupionego w USA lub ślepe kopiowanie poradników FCC w Europie prowadzi do **nielegalnych emisji widmowych, nieuruchamiających się zewnętrznych radiów 6 GHz i porażek podczas audytów/odprawy celnej**. W ramach unijnej **Radio Equipment Directive (RED 2014/53/EU)** trzy zharmonizowane normy ETSI regulują Wi-Fi enterprise: **`EN 300 328`** (`2.4 GHz`), **`EN 301 893`** (`5 GHz`) i **`EN 303 687`** (`6 GHz 5945–6425 MHz`).',
      keyConcepts: [
        {
          term: 'ETSI EN 300 328 (2.4 GHz) oraz EN 301 893 (5 GHz)',
          detail: '**EN 300 328** obejmuje `2400–2483.5 MHz` (`100 mW / 20 dBm` maks. EIRP, kanały 1–13; adaptacyjne reguły LBT/CCA). **EN 301 893** reguluje `5 GHz` WAS/RLAN: `5150–5250 MHz` (`23 dBm` wewnątrz), `5250–5350 MHz` (`23 dBm` z TPC, DFS, wewnątrz), `5470–5725 MHz` (`30 dBm` z TPC, DFS, `10-min` CAC pogodowy na `5600–5650`). Uwaga: `5725–5875` (`SRD`) podlega EN 300 440 / prawu krajowemu, *nie* amerykańskim regułom `36 dBm` UNII-3!'
        },
        {
          term: 'ETSI EN 303 687 i ECC Decision (20)01 (EU 6 GHz: 5945–6425 MHz)',
          detail: 'Europa zharmonizowała jedynie **dolne 480 MHz (`5945–6425 MHz`)** — **NIE** amerykańskie `1200 MHz` (`5925–7125 MHz`). Istnieją dwie klasy: **LPI (Low Power Indoor):** **`23 dBm (200 mW)` średni EIRP**, **`10 dBm/MHz` PSD**, *wyłącznie wewnątrz* (bez AP zewnętrznych/szczelnych/bateryjnych, anteny zintegrowane). **VLP (Very Low Power):** **`14 dBm (25 mW)` średni EIRP**, **`1 dBm/MHz` PSD** (krótkodystansowe użycie przenośne/zewnętrzne).'
        },
        {
          term: 'BRAK Standard Power / AFC w Europie obecnie oraz status górnego 6 GHz',
          detail: 'W odróżnieniu od USA/Kanady (`FCC Standard Power 36 dBm` na zewnątrz/z antenami zewnętrznymi przez **Automated Frequency Coordination / AFC**), **EU/CEPT NIE zatwierdziły jeszcze Standard Power 6 GHz AFC**. Zewnętrzne sieci Wi-Fi w EU muszą opierać się na **`2.4 GHz` + `5 GHz` UNII-2C** (tam, gdzie dozwolone na zewnątrz). Górne 6 GHz (`6425–7125 MHz`) nadal podlega europejskim badaniom współdzielenia WRC/RSPG (IMT vs WAS/RLAN).'
        }
      ],
      architectureDetails: [
        'Regionalna blokada sprzętowych SKU (`-E` vs `-B`): AP Cisco kupione z domeną USA `-B` nie mogą legalnie przełączyć się programowo na domenę EU `-E` (i odwrotnie). Sprawdzaj dokładne SKU `-E` / `-Z` / `-ROW` na każdym zamówieniu dla oddziałów EU — szczególnie przy projektach 6 GHz i magazynowych!',
        'Krajowe wyjątki wewnątrz Europy: nawet w Europie sprawdzaj przepisy krajowe (np. brytyjski Ofcom różni się detalami dla górnego SRD/6 GHz; niektóre państwa ograniczają wybrane kanały `5 GHz` lub zewnętrzne UNII-2C). Nigdy nie kopiuj jednego kodu kraju na `DE`, `PL`, `UA`, `GB` i `US`!',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie montuj wewnętrznego **LPI** AP 6 GHz (`23 dBm`, anteny wewnętrzne) pod wiatą rampy rozładunkowej, w otwartym garażu ani w zewnętrznej plastikowej obudowie NEMA — narusza to założenia tłumienia budynków **ECC Decision (20)01 / EN 303 687** i grozi zakłóceniem linii mikrofalowych/satelitarnych.',
        'Deterministyczne wycofanie: utrzymuj AP z różnych krajów ściśle rozdzielone na per-krajowe **Policy/Site Tags** z potwierdzonymi kodami ISO (`DE`, `PL`, `FR`, `NL` itd.); audytuj `show ap country` zaraz po migracjach kontrolerów lub wymianach RMA.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Audyt kodu kraju i domeny regulacyjnej (Simulated)',
        'Lista kontrolna bramki projektowej placu zewnętrznego / rampy (zgodność EU) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show wireless country configured` weryfikuje dokładne kody ISO pasujące do fizycznych AP domeny `-E` w każdej lokalizacji; `show ap dot11 6ghz summary` potwierdza, że kanały LPI mieszczą się ściśle w `5945–6425 MHz` (`ch 1–93`), nigdy w `UNII-6/7/8`.',
      comparisonTable: {
        title: 'Podsumowanie regulacji nielicencjonowanego Wi-Fi: EU (ETSI) vs US (FCC)',
        headers: ['Pasmo / funkcja', 'EU / CEPT (ETSI)', 'US (FCC)', 'Krytyczna pułapka migracyjna'],
        rows: [
          ['**2.4 GHz**', '`EN 300 328`: ch `1–13`, **`20 dBm` (100 mW)** EIRP', 'ch `1–11`, `30 dBm` conducted (+gain)', 'Nie włączaj EU ch `12/13`, gdy goszczą laptopy z USA'],
          ['**5 GHz UNII-1** (`36–48`)', '`EN 301 893`: **`23 dBm`**, **tylko wewnątrz**', '`30 dBm` (reguły wewn./zewn.)', 'NIE uruchamiaj UNII-1 na placu zewnętrznym w EU!'],
          ['**5 GHz UNII-2C** (`100–140`)', '`EN 301 893`: **`30 dBm`** z TPC, CAC `10m` dla `120–128`', '`24 dBm` conducted / `30 dBm` EIRP', 'Timery startowe radaru pogodowego CAC w EU'],
          ['**5 GHz UNII-3** (`149–165`)', 'SRD `EN 300 440`: często **`14 dBm`** (zmienne)', '`30 dBm` conducted / `36 dBm` EIRP', 'Wielkie zaskoczenie przy przenoszeniu PtP US→EU'],
          ['**Widmo 6 GHz**', '`EN 303 687`: **`5945–6425 MHz`** (`480 MHz`)', '`5925–7125 MHz` (`1200 MHz`)', 'EU ma **zero** kanałów górnego 6 GHz (`ch > 93`)'],
          ['**6 GHz LPI / VLP / SP**', 'LPI **`23 dBm`** (`10 dBm/MHz`), VLP `14 dBm`, **brak AFC/SP**', 'LPI `5 dBm/MHz` (do `30 dBm`), **SP `36 dBm` z AFC**', 'Brak legalnego zewnętrznego placu 6 GHz w EU obecnie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy AP Wi-Fi 6E 6 GHz wysłany z centrali w USA nie chce dołączyć do europejskiego Catalyst 9800 skonfigurowanego na Polskę (`PL`)',
          causes: [
            'Niezgodność domeny regulacyjnej: AP `-B` (FCC) nie może dołączyć do kontrolera/lokalizacji z kodem `-E` (ETSI) bez pasującej sprzętowej domeny.'
          ],
          resolution: [
            'Zamawiaj poprawne regionalnie SKU `-E` dla biur EU; nigdy nie omijaj blokad ani nie fałszuj kodów krajów (`GB`/`US`), aby wymusić połączenie.'
          ]
        },
        {
          symptom: 'Amerykańskie przemysłowe skanery kodów kreskowych nigdy nie widzą europejskiego biurowego AP 2.4 GHz nadającego na kanale `13`',
          causes: [
            'Kanały `12` i `13` są nielegalne w domenie FCC (`US`); klienci skonfigurowani na USA skanują wyłącznie `1–11`!'
          ],
          resolution: [
            'Ogranicz firmowy DCA `2.4 GHz` ściśle do **`1 / 6 / 11`** globalnie — również w Europie — dla uniwersalnej zgodności klientów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Które trzy zharmonizowane normy ETSI regulują Wi-Fi 2.4 GHz, 5 GHz i 6 GHz w Europie?',
          a: 'B1-B2: EN 300 328 dla 2.4 GHz, EN 301 893 dla 5 GHz i EN 303 687 dla 6 GHz. Szczegół Principal: wszystkie działają pod unijną dyrektywą RED 2014/53/EU: **`EN 300 328`** (`2400–2483.5 MHz`, `20 dBm`), **`EN 301 893`** (`5150–5725 MHz`, reguły DFS/TPC) oraz **`EN 303 687`** (`5945–6425 MHz`, LPI/VLP wg ECC Decision (20)01).',
          difficulty: 'Principal'
        },
        {
          q: 'Czy można dziś wdrożyć zewnętrzny plac mesh 6 GHz Wi-Fi 6E/7 w europejskim hubie logistycznym z użyciem AFC Standard Power?',
          a: 'B1-B2: Nie — Standard Power AFC jest dopuszczony w USA/Kanadzie, ale jeszcze nie w Europie. Szczegół Principal: zgodnie z `ECC Decision (20)01` i `ETSI EN 303 687` w `5945–6425 MHz` dozwolone są wyłącznie **LPI (`23 dBm`, tylko wewnątrz)** oraz **VLP (`14 dBm`, krótkodystansowe przenośne)**. Zewnętrzne place EU muszą pozostać na `2.4 GHz` (`20 dBm`) i `5 GHz UNII-2C` (`30 dBm` z TPC).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego europejskie firmy wciąż unikają kanału 13 w 2.4 GHz, mimo że ETSI EN 300 328 na niego pozwala?',
          a: 'B1-B2: Wiele importowanych laptopów, telefonów i IoT ignoruje kanały 12 i 13 — a `1/5/9/13` lekko się nakłada. Szczegół Senior: kanały OFDM `20 MHz` mają maskę widmową `22 MHz`; odstęp `4` kanałów (`1-5-9-13`) wprowadza drobne nakładanie sąsiednie i odcina klientów zablokowanych na FCC. Pozostanie przy **`1 / 6 / 11`** eliminuje oba problemy.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy legalne jest umieszczenie wewnętrznego AP Cisco 6 GHz LPI w plastikowej skrzynce NEMA na zewnątrz rampy w Niemczech?',
          a: 'B1-B2: Nie — plastikowa obudowa nie liczy się jako wnętrze budynku! Szczegół Principal: `LPI` opiera się na tłumieniu ścian budynku w celu ochrony stałych łączy mikrofalowych i satelitarnych w `5945–6425 MHz`. Montaż radia LPI na zewnątrz (nawet w poliwęglanie) łamie `ECC Decision (20)01` oraz `RED 2014/53/EU`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz audytu regulacyjnego dla oddziałów EU vs US',
        objectives: [
          'Zapobiec pomyłkom zakupowym SKU `-B` / `-E`',
          'Zmapować legalne pasma zewnętrzne dla każdego kraju'
        ],
        steps: [
          'Stwórz macierz zgodności porównującą `2.4`, `5 UNII-1/2A/2C/SRD` i `6 GHz` dla biura wewnątrz oraz placu zewnętrznego w `DE` / `PL` vs `US`.',
          'Zweryfikuj kryteria audytu `show wireless country configured` na Catalyst 9800 dla międzynarodowej organizacji.',
          'Opisz formalną ścieżkę sprawdzania zmian u krajowych regulatorów telekomunikacyjnych przed wdrożeniem poza EU (np. `UK`, `CH`, `UA`).'
        ]
      }
    }
  );

  // =========================================================================
  // 15. wifi-rf-spectrum-nonwifi-interference
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-spectrum-nonwifi-interference',
    {
      title: 'Сигнатури спектрального аналізу: не-Wi-Fi завади (мікрохвильовка, DECT, Zigbee, BT, промисловість)',
      designBrief:
        'Розпізнавайте класичні не-Wi-Fi RF-сигнатури на графіках FFT/waterfall/duty-cycle (мікрохвильові печі, DECT, Zigbee, Bluetooth, двигуни, зварювання, аналогове відео) і розумійте, чому звичайні захоплення пакетів Wi-Fi сліпі до них.',
      overview:
        'Звичайні **захоплення пакетів Wireshark абсолютно сліпі** до не-Wi-Fi передавачів! Дуговий зварювальний апарат, негерметична мікрохвильовка в кімнаті відпочинку, аналогова камера безпеки або промисловий частотний перетворювач (VFD) випромінюють сиру RF-енергію, що піднімає шумову полицю, викликає backoff `ED` (`-62 dBm`) і шматує кадри 802.11 без жодного декодованого пакета. Лише **спектроаналізатор** (Ekahau Sidekick 2, Cisco CleanAir, Aruba AirMatch/RFProtect) розкриває точну форму, смугу частот і шпаруватість (duty cycle).',
      keyConcepts: [
        {
          term: 'Duty Cycle проти пікової амплітуди (FFT / Density / Waterfall)',
          detail: '**FFT** показує миттєву потужність від частоти; **Density plot** показує, як часто енергія потрапляє в кожен піксель (відокремлюючи постійні завади від коротких сплесків); **Waterfall** будує залежність частоти від *часу* — ідеально для виявлення ритмічних імпульсів (напівперіоди змінного струму мікрохвильовки `50/60 Hz` = `~8–10 ms` кожні `16–20 ms`!).'
        },
        {
          term: 'Побутові та офісні не-Wi-Fi сигнатури',
          detail: '**Мікрохвильова піч:** широкий брудний горб у `~2430–2475 MHz` (`ch 6–11`), ритмічний `50%` duty cycle (пульсація `~50/60 Hz`). **Bluetooth (Classic/BLE):** вузькі стрибки `1–2 MHz` (`1600 hops/s`, AFH намагається обходити Wi-Fi). **Zigbee/Thread (`802.15.4`):** вузький плаский горб `2 MHz` (канали `11–26`; `15/20/25/26` втискаються між Wi-Fi `1/6/11`!). **DECT:** у ЄС зазвичай `1880–1900 MHz` (поза діапазоном, рідко зачіпає 2.4, хіба що дешеві не-DECT трубки!).'
        },
        {
          term: 'Промислові та зловмисні сигнатури',
          detail: '**Аналогова бездротова відеокамера:** безперервна FM-несуча `100%` duty cycle (дуже високий стабільний пік + бічні смуги), повністю вбиває `1–2` канали Wi-Fi (`2.4` або `5.8 GHz`). **Дугове зварювання / колекторні двигуни / несправні баласти:** зубчасті **широкосмугові імпульсні сплески**, що розбризкують шум по значній частині `2.4 GHz` (і подекуди нижнього `5 GHz`). **Глушилка (Jammer):** суцільна пласка цегляна стіна `100%` duty cycle на весь діапазон.'
        }
      ],
      architectureDetails: [
        'Чому показники `AQ` (Air Quality) Cisco CleanAir і `EDRRM` допомагають в експлуатації: AP із ASIC/можливістю спектрального аналізу CleanAir класифікують повторювані сигнатури (наприклад, `MW Oven`, `Bluetooth`, `Video Camera`) та передають серйозність і Duty Cycle у Catalyst 9800/Catalyst Center — дозволяючи RRM автоматично запускати втечу з каналу **Event-Driven RRM (EDRRM)** при перевищенні порогів.',
        'План співіснування Zigbee/IoT у розумних будівлях: впроваджуючи `802.15.4` Zigbee/BLE освітлення або датчики в офісі з Wi-Fi 2.4 GHz, закріпіть Wi-Fi на **`1 / 6 / 11`**, а Zigbee — на **`15, 20, 25, 26`** (особливо **`25/26`** чисто лежать вище каналу Wi-Fi `ch 11`!) для мінімізації взаємних колізій.',
        'Передумова та попередження про ризик: **не** звинувачуйте промисловий верстат або сусіднього орендаря у завадах Wi-Fi лише за високим % `retry` — завжди зніміть **спектрограму waterfall із мітками часу**, скорельовану з точним часом увімкнення/вимкнення обладнання (наприклад, обідня перерва або цикл зварювання), перш ніж вимагати зупинки цеху.',
        'Детермінований відкат: при агресивному налаштуванні Cisco CleanAir Persistent Device Avoidance або порогів EDRRM відстежуйте частоту зміни каналів (`show ap dot11 5ghz summary`); поверніть чутливість EDRRM до стандартної, якщо AP починають часто стрибати каналами через короткочасні сплески.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Перевірка джерел завад CleanAir / Spectrum (Simulated)',
        'Польовий плейбук спектральної діагностики (пошук фізичного джерела!) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show ap dot11 24ghz cleanair device type all` фіксує синтетичні записи завад (наприклад, `MW Oven` Duty Cycle `48%`, RSSI `-54 dBm`, уражені канали `6–11`) та падіння індексу `Air Quality` — спрямовуючи фізичне усунення або зміну каналу.',
      comparisonTable: {
        title: 'Довідкова таблиця розпізнавання не-Wi-Fi RF-сигнатур',
        headers: ['Джерело', 'Типовий діапазон / ширина', 'Duty Cycle / патерн', 'Дія з усунення'],
        rows: [
          ['**Мікрохвильова піч**', '`2.4 GHz` (`~2430–2475`, ch 6–11)', '`~50%` ритмічна пульсація (AC)', 'Замінити піч із негерметичними дверцятами; перевести клієнтів на 5/6 GHz'],
          ['**Bluetooth / BLE**', '`2.4 GHz` (стрибки `1–2 MHz`)', 'Швидке перескакування частот (`AFH`)', 'Зазвичай нешкідливо; висока щільність трохи піднімає шум'],
          ['**Zigbee / Thread**', '`2.4 GHz` (фіксовані `2 MHz`)', 'Пакетні сплески, фікс. канал (`11–26`)', 'Розмістіть Zigbee на `ch 15/20/25/26` між Wi-Fi `1/6/11`'],
          ['**DECT бездротовий (EU)**', '`1880–1900 MHz` (поза смугою)', 'Слоти TDMA (не в смузі Wi-Fi!)', 'Перевірте, чи це не старий не-DECT телефон 2.4/5.8 GHz'],
          ['**Аналогова відеокамера**', '`2.4` або `5.8 GHz` (`~6–16 MHz` FM)', '`~100%` безперервна суцільна несуча', 'Знайти й замінити на PoE/IP камеру; тимчасово виключити канал'],
          ['**Зварювання / двигуни**', 'Широкосмугові (`2.4 GHz`; гармоніки)', 'Випадкові гострі широкосмугові імпульси', 'Перевірити екранування/заземлення; віднести AP, перейти на 5/6 GHz'],
          ['**RF-глушилка (Jammer)**', 'Весь діапазон (`20–80+ MHz` стіна)', '`100%` пласка суцільна стіна', 'Фізична пеленгація + ескалація службі безпеки/регулятору']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Складський Wi-Fi 2.4 GHz різко помирає на 3 хвилини близько 12:15 та 12:40 кожного робочого дня',
          causes: [
            'Мікрохвильова піч у кімнаті відпочинку біля стіни/стелі IDF випромінює потужну енергію `2450 MHz` на канали `6–11`.'
          ],
          resolution: [
            'Підтвердьте ритмічні імпульси `~50%` на waterfall, вмикаючи/вимикаючи мікрохвильовку; замініть несправний прилад і переведіть корпоративні пристрої на 5/6 GHz.'
          ]
        },
        {
          symptom: 'Wireshark не показує жодних дивних SSID, але `show ap auto-rf` повідомляє про `92%` інтерференційної утилізації та бал `AQ` `15/100`',
          causes: [
            'Безперервна не-Wi-Fi несуча (наприклад, нелегальний аналоговий відеопередавач або несправне RF-обладнання), невидима для декодерів пакетів 802.11.'
          ],
          resolution: [
            'Проведіть FFT/waterfall сканування (`Sidekick` / `CleanAir`) зі спрямованою patch-антеною, щоб фізично знайти й вимкнути передавач.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Wireshark у monitor mode не здатен показати, що Wi-Fi вбиває мікрохвильова піч?',
          a: 'B1-B2: Wireshark розуміє лише пакети Wi-Fi — мікрохвильовка просто випромінює сиру енергію. Детальніше рівня Senior: радіокарта Wi-Fi мовчки відкидає нерозпізнані не-802.11 хвилі (реагуючи лише очікуванням `ED ≈ -62 dBm` або помилками CRC). Потрібен сирий **спектральний аналіз FFT / waterfall** (CleanAir або окремий аналізатор), щоб побачити потужність RF від частоти та часу.',
          difficulty: 'Senior'
        },
        {
          q: 'Як візуально відрізнити мікрохвильову піч від аналогової відеокамери на спектрограмі waterfall?',
          a: 'B1-B2: Мікрохвильовка пульсує на половині діапазону; відеокамера стоїть суцільно на 100%. Детальніше рівня Principal: магнетрон мікрохвильовки вмикається на напівперіодах мережі `50/60 Hz` AC — створюючи **пульсуючий шум із duty cycle `~50%`** на `~2430–2475 MHz`. Аналоговий FM-передавач відео випромінює **безперервну високу несучу `~100%`** зі стабільними бічними смугами, безперервно глушачи 1–2 канали.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо на об’єкті одночасно працюють EU `2.4 GHz` Wi-Fi та освітлення Zigbee, які канали Zigbee найменше заважають?',
          a: 'B1-B2: Ставте Zigbee у вузькі проміжки між каналами Wi-Fi `1, 6 і 11` — особливо на `25` і `26`. Детальніше рівня Principal: Wi-Fi `1/6/11` займають `2401–2423`, `2426–2448` і `2451–2473 MHz`. Zigbee `ch 15` (`2425 MHz`), `20` (`2450 MHz`), **`25` (`2475 MHz`)** і **`26` (`2480 MHz`)** оминають основні смуги Wi-Fi (проте при монтажі впритул усе одно потрібне фізичне рознесення).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому європейська бездротова телефонія DECT зазвичай не винна під час збоїв Wi-Fi 2.4/5 GHz?',
          a: 'B1-B2: Європейський DECT працює в зовсім окремій ліцензованій смузі (`1880–1900 MHz`). Детальніше рівня Senior: на відміну від старих американських/не-DECT телефонів `2.4 GHz` або `5.8 GHz`, сертифікований EU DECT лежить на `500 MHz` нижче `2.4 GHz` — проте погано екранований імпорт або гармоніки все одно варто перевіряти спектроаналізатором перед остаточним виключенням.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика не-Wi-Fi сигнатур і план пеленгації',
        objectives: [
          'Прив’язати симптоми до патернів waterfall',
          'Акуратно узгодити канали Zigbee та Wi-Fi'
        ],
        steps: [
          'Накресліть точне перекриття центральних частот Wi-Fi `1/6/11` (ширина `20 MHz`) та Zigbee `11, 15, 20, 25, 26` (ширина `2 MHz`) від `2400` до `2483.5 MHz`.',
          'Опишіть 3 кроки пеленгації прихованої аналогової камери з duty cycle `100%` за допомогою ручного аналізатора і спрямованої patch-антени `9 dBi`.',
          'Укажіть, коли слід вмикати Cisco CleanAir `EDRRM`, а коли фізично прибирати джерело RF-випромінювання.'
        ]
      }
    },
    {
      title: 'Sygnatury analizy widma: zakłócenia spoza Wi-Fi (mikrofalówka, DECT, Zigbee, BT, przemysł)',
      designBrief:
        'Rozpoznawaj klasyczne sygnatury RF spoza Wi-Fi na wykresach FFT/waterfall/duty-cycle (kuchenki mikrofalowe, DECT, Zigbee, Bluetooth, silniki, spawarki, wideo analogowe) i zrozum, dlaczego zwykłe zrzuty pakietów Wi-Fi są wobec nich ślepe.',
      overview:
        'Standardowe **zrzuty pakietów Wireshark są całkowicie ślepe** na nadajniki niebędące Wi-Fi! Spawarka łukowa, nieszczelna mikrofalówka w pokoju socjalnym, analogowa kamera monitoringu lub przemysłowy falownik VFD emitują surową energię RF, podnoszącą tło szumów, wymuszającą backoff `ED` (`-62 dBm`) i niszczącą ramki 802.11 bez tworzenia jakiegokolwiek dekodowalnego pakietu. Dopiero **analizator widma** (Ekahau Sidekick 2, Cisco CleanAir, Aruba AirMatch/RFProtect) ujawnia dokładny kształt, szerokość pasma i współczynnik wypełnienia (duty cycle).',
      keyConcepts: [
        {
          term: 'Duty Cycle vs amplituda szczytowa (FFT / Density / Waterfall)',
          detail: '**FFT** pokazuje chwilową moc w funkcji częstotliwości; **Density plot** pokazuje, jak często energia trafia w dany piksel (oddzielając stałe zakłócenia od krótkich impulsów); **Waterfall** rysuje częstotliwość w funkcji *czasu* — idealny do wykrywania rytmicznych serii (półokresy AC mikrofalówki `50/60 Hz` = `~8–10 ms` co `16–20 ms`!).'
        },
        {
          term: 'Konsumenckie i biurowe sygnatury spoza Wi-Fi',
          detail: '**Kuchenka mikrofalowa:** szeroki brudny garb w `~2430–2475 MHz` (`ch 6–11`), rytmiczny `50%` duty cycle (`~50/60 Hz`). **Bluetooth (Classic/BLE):** wąskie skoki `1–2 MHz` (`1600 hops/s`, AFH stara się omijać Wi-Fi). **Zigbee/Thread (`802.15.4`):** wąski płaski garb `2 MHz` (kanały `11–26`; `15/20/25/26` mieszczą się między Wi-Fi `1/6/11`!). **DECT:** w EU zwykle `1880–1900 MHz` (poza pasmem, rzadko zakłóca 2.4 poza tanimi telefonami non-DECT!).'
        },
        {
          term: 'Sygnatury przemysłowe i złośliwe',
          detail: '**Analogowa bezprzewodowa kamera wideo:** ciągła nośna FM `100%` duty cycle (bardzo wysoki stabilny pik + wstęgi boczne) wycinająca `1–2` kanały Wi-Fi (`2.4` lub `5.8 GHz`). **Spawarki łukowe / silniki szczotkowe / wadliwe stateczniki:** poszarpane **szerokopasmowe impulsy**, siejące szum na dużych połaciach `2.4 GHz` (i czasem dolnego `5 GHz`). **Zagłuszacz (Jammer):** płaska pełna ściana `100%` duty cycle w całym paśmie.'
        }
      ],
      architectureDetails: [
        'Dlaczego wskaźniki `AQ` (Air Quality) Cisco CleanAir i `EDRRM` pomagają operacyjnie: AP z ASIC/analizą widma CleanAir klasyfikują powtarzalne sygnatury (np. `MW Oven`, `Bluetooth`, `Video Camera`) i raportują poziom oraz Duty Cycle do Catalyst 9800/Catalyst Center — umożliwiając automatyczną ucieczkę kanału przez **Event-Driven RRM (EDRRM)** po przekroczeniu progów.',
        'Plan koegzystencji Zigbee/IoT w inteligentnych budynkach: instalując oświetlenie lub czujniki `802.15.4` Zigbee/BLE w biurze z Wi-Fi 2.4 GHz, przypnij Wi-Fi do **`1 / 6 / 11`**, a Zigbee do **`15, 20, 25, 26`** (szczególnie **`25/26`** leżą czysto nad kanałem Wi-Fi `ch 11`!), minimalizując wzajemne kolizje.',
        'Warunek wstępny i ostrzeżenie o ryzyku: **nie** oskarżaj maszyny przemysłowej ani sąsiedniego najemcy o zakłócanie Wi-Fi wyłącznie na podstawie wysokiego % `retry` — zawsze zbierz **wodospad widma z dokładnym znacznikiem czasu** skorelowany z momentem włączenia/wyłączenia sprzętu (np. przerwa obiadowa lub cykl spawania) przed żądaniem postoju hali.',
        'Deterministyczne wycofanie: przy agresywnym ustawieniu Cisco CleanAir Persistent Device Avoidance lub progów EDRRM obserwuj częstotliwość zmian kanałów (`show ap dot11 5ghz summary`); przywróć domyślną czułość EDRRM, jeśli AP zaczną skakać po kanałach od krótkich zakłóceń przejściowych.'
      ],
      cliTitles: [
        'Catalyst 9800 IOS-XE 17.15 — Inspekcja zakłócaczy CleanAir / Spectrum (Simulated)',
        'Terenowy playbook diagnostyki widma (lokalizacja fizycznego źródła!) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show ap dot11 24ghz cleanair device type all` oznacza syntetyczne wpisy zakłócaczy (np. `MW Oven` Duty Cycle `48%`, RSSI `-54 dBm`, zajęte kanały `6–11`) oraz spadek oceny `Air Quality` — wskazując kierunek fizycznego usunięcia lub zmiany kanału.',
      comparisonTable: {
        title: 'Karta identyfikacji sygnatur RF spoza Wi-Fi',
        headers: ['Źródło', 'Typowe pasmo / szerokość', 'Duty Cycle / wzorzec', 'Działanie zaradcze'],
        rows: [
          ['**Kuchenka mikrofalowa**', '`2.4 GHz` (`~2430–2475`, ch 6–11)', '`~50%` rytmiczne pulsowanie (AC)', 'Wymienić nieszczelny sprzęt; przenieść klientów na 5/6 GHz'],
          ['**Bluetooth / BLE**', '`2.4 GHz` (skoki `1–2 MHz`)', 'Szybkie przeskakiwanie częstotliwości (`AFH`)', 'Zwykle nieszkodliwe; duża gęstość lekko podnosi szum'],
          ['**Zigbee / Thread**', '`2.4 GHz` (stałe `2 MHz`)', 'Pakiety impulsowe, stały kanał (`11–26`)', 'Rozplanuj Zigbee na `ch 15/20/25/26` obok Wi-Fi `1/6/11`'],
          ['**DECT bezprzewodowy (EU)**', '`1880–1900 MHz` (poza pasmem)', 'Szczeliny TDMA (poza pasmem Wi-Fi!)', 'Sprawdź, czy to nie stary telefon 2.4/5.8 GHz non-DECT'],
          ['**Kamera analogowa wideo**', '`2.4` lub `5.8 GHz` (`~6–16 MHz` FM)', '`~100%` ciągła stabilna nośna', 'Zlokalizować i zastąpić kamerą PoE/IP; tymczasowo wykluczyć kanał'],
          ['**Spawarki / silniki**', 'Szerokopasmowe (`2.4 GHz`; harmoniczne)', 'Losowe ostre impulsy szerokopasmowe', 'Sprawdź ekranowanie/uziemienie; oddalić AP, użyć 5/6 GHz'],
          ['**Zagłuszacz RF (Jammer)**', 'Całe pasmo (`20–80+ MHz` ściana)', '`100%` płaska gęsta ściana', 'Fizyczna namierka + eskalacja do ochrony/regulatora']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Magazynowe Wi-Fi 2.4 GHz nagle zamiera na 3 minuty około 12:15 i 12:40 w każdy dzień roboczy',
          causes: [
            'Kuchenka mikrofalowa w pokoju socjalnym obok ściany/sufitu IDF emituje wysoką energię `2450 MHz` na kanały `6–11`.'
          ],
          resolution: [
            'Potwierdź rytmiczne impulsy `~50%` na wodospadzie przy włączaniu/wyłączaniu mikrofalówki; wymień nieszczelne urządzenie i przenieś flotę na 5/6 GHz.'
          ]
        },
        {
          symptom: 'Wireshark nie pokazuje żadnych obcych SSID, a `show ap auto-rf` raportuje `92%` utylizacji zakłóceń i wynik `AQ` `15/100`',
          causes: [
            'Ciągła nośna spoza Wi-Fi (np. nielegalny bezprzewodowy nadajnik wideo analogowego lub uszkodzony sprzęt RF), niewidoczna dla dekoderów ramek 802.11.'
          ],
          resolution: [
            'Wykonaj skan FFT/waterfall (`Sidekick` / `CleanAir`) z kierunkową anteną patch, aby fizycznie zlokalizować i wyłączyć nadajnik.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Wireshark w trybie monitor nie pokaże, że kuchenka mikrofalowa zabija Wi-Fi?',
          a: 'B1-B2: Wireshark rozumie tylko pakiety Wi-Fi — mikrofalówka po prostu sieje surową energię. Szczegół Senior: karta radiowa Wi-Fi po cichu odrzuca nierozpoznane fale niebędące 802.11 (reagując tylko odroczeniem `ED ≈ -62 dBm` lub błędem CRC). Potrzebna jest surowa **analiza widma FFT / waterfall** (CleanAir lub osobny analizator), aby zobaczyć moc RF względem częstotliwości i czasu.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak wizualnie odróżnić kuchenkę mikrofalową od analogowej kamery wideo na wykresie waterfall?',
          a: 'B1-B2: Mikrofalówka pulsuje przez pół pasma; kamera wideo świeci ciągle w 100%. Szczegół Principal: magnetron mikrofalówki uruchamia się na półokresach sieci `50/60 Hz` AC — dając **pulsujący szum o duty cycle `~50%`** w `~2430–2475 MHz`. Analogowy nadajnik wideo FM emituje **ciągłą wysoką nośną `~100%`** ze stabilnymi wstęgami bocznymi, bez przerwy blokując 1–2 kanały.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli obiekt używa jednocześnie EU `2.4 GHz` Wi-Fi i oświetlenia Zigbee, które kanały Zigbee powodują najmniej zakłóceń?',
          a: 'B1-B2: Umieść Zigbee w wąskich lukach między kanałami Wi-Fi `1, 6 i 11` — najlepiej `25` i `26`. Szczegół Principal: Wi-Fi `1/6/11` zajmują `2401–2423`, `2426–2448` i `2451–2473 MHz`. Kanały Zigbee `15` (`2425 MHz`), `20` (`2450 MHz`), **`25` (`2475 MHz`)** oraz **`26` (`2480 MHz`)** omijają główne pasma Wi-Fi (przy montażu obok siebie nadal wymagana jest separacja fizyczna).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego europejska telefonia bezprzewodowa DECT zazwyczaj nie jest winna awariom Wi-Fi 2.4/5 GHz?',
          a: 'B1-B2: Europejski DECT działa w całkowicie osobnym licencjonowanym paśmie (`1880–1900 MHz`). Szczegół Senior: w przeciwieństwie do starszych amerykańskich/non-DECT telefonów `2.4 GHz` lub `5.8 GHz`, zgodny EU DECT leży `500 MHz` poniżej `2.4 GHz` — choć źle ekranowany import lub harmoniczne warto jeszcze wykluczyć analizatorem widma.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Klasyfikacja sygnatur spoza Wi-Fi i plan namierzania',
        objectives: [
          'Powiązać objawy z wzorcami waterfall',
          'Czysto skoordynować kanały Zigbee względem Wi-Fi'
        ],
        steps: [
          'Narysuj dokładne położenie częstotliwości środkowych Wi-Fi `1/6/11` (szerokość `20 MHz`) vs Zigbee `11, 15, 20, 25, 26` (szerokość `2 MHz`) od `2400` do `2483.5 MHz`.',
          'Wymień 3 kroki namierzenia ukrytej analogowej kamery o duty cycle `100%` przy użyciu ręcznego analizatora i kierunkowej anteny patch `9 dBi`.',
          'Określ, kiedy uruchomić Cisco CleanAir `EDRRM`, a kiedy fizycznie usunąć źródło emisji RF.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. wifi-rf-calculation-assumptions-limits
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-rf-calculation-assumptions-limits',
    {
      title: 'Межі моделювання RF: чому таблиці ≠ Ekahau/активні обстеження і чому не буває універсальних правил',
      designBrief:
        'Чітко пояснюйте, де закінчується аналітична математика RF і починається відкаліброване предиктивне моделювання (Ekahau/Hamina) + пасивні й активні післямонтажні обстеження — і ніколи не продавайте універсальні числа RSSI/SNR як гарантовані SLA.',
      overview:
        'Оцінки «на серветці» (`FSPL`, `бюджети ліній`, `таблиці airtime`) — це **критично важливі перевірки здорового глузду рівня Principal**: вони за п’ять хвилин виявляють незаконний EIRP, неправильні антени та безнадійну математику ємності. Проте **жодна таблиця не спрогнозує 3D-multipath, приховану арматуру, динамічні стелажі з товаром, баги драйверів клієнтів чи завади сусідів!** Не менш небезпечно цитувати догми на кшталт *«-67 dBm гарантує VoIP!»* без явного зазначення шуму, ретраїв, чипсета клієнта та припущень щодо ємності.',
      keyConcepts: [
        {
          term: 'Аналітична математика проти 3D-моделювання та активного обстеження',
          detail: '**Рівень 1 — Математика RF (перевірка здорового глузду):** швидкі межі EIRP, FSPL, Fresnel, `kTB`, airtime. **Рівень 2 — Предиктивний дизайн (Ekahau/Hamina):** 3D-плани поверхів, відкаліброване затухання стін, діаграми антен вендорів, специфікація кількості AP. **Рівень 3 — AP-on-a-Stick (APoS) і післямонтажна валідація:** реальна AP на тимчасовому штативі, **пасивні** теплові карти + **спектральне** сканування + **активний** тест iPerf/роумінгу/VoIP на справжніх цільових клієнтах!'
        },
        {
          term: 'Чому універсальні числа RSSI/SNR ніколи не є абсолютними гарантіями',
          detail: 'Проєктний орієнтир на кшталт **`-67 dBm / 25 dB SNR`** безглуздий без контексту: виміряно на *якому* адаптері? При *якому* рівні шуму та ширині каналу? Із *скількома* співканальними AP та яким % ретраїв? Складський сканер із `50 kbps` telnet у тихому каналі при `-72 dBm / 20 dB SNR` часто працює бездоганно, тоді як відеодзвінок Teams при `-60 dBm` на каналі з `90%` утилізації airtime страшенно гальмує!'
        },
        {
          term: 'Чотири приховані режими відмови, які пропускають предиктивні інструменти',
          detail: '(1) **Непозначені будівельні матеріали** (фольгована ізоляція, свинцеві рентгенівські перегородки, low-E скло), (2) **Динамічний склад і заповненість людьми** (порожній склад проти повних палет; порожня зала проти 500 людей із водою всередині), (3) **Не-Wi-Fi випромінювачі** (зварювання, мікрохвильовки, сусіди) та (4) **Особливості драйверів/прошивок клієнтів** (зламаний 802.11r/FT, липкий роумінг, слабка антенна розв’язка).'
        }
      ],
      architectureDetails: [
        'Окупність попереднього **AP-on-a-Stick (APoS)**: витратьте 1–2 дні, встановивши одну представницьку AP на штатив у складному сталевому складі, крилі лікарні або історичній цегляній будівлі *до* прокладання 200 ліній Cat6A. Один реальний замір затухання позбавляє дорогих переробок кабелів після монтажу!',
        'Завжди фіксуйте **калібрований зсув клієнтського адаптера (offset)**: знайте різницю між вашим вимірювальним адаптером і реальним корпоративним смартфоном чи сканером (часто `3–8 dB`) і тестуйте приймання *найгіршим робочим клієнтом*.',
        'Передумова та попередження про ризик: ніколи не підписуйте SLA із фіксованою ціною, що гарантує «точну швидкість Mbps усюди» або «гарантовані -65 dBm на будь-якій клієнтській ОС» лише на основі невідкаліброваного PDF-рендера. Формулюйте контракти навколо відкаліброваних умов вимірювання, класу клієнтського обладнання, діапазону, ширини каналу та припущень про чистий спектр.',
        'Детермінований відкат: зберігайте кожен сирий файл обстеження (`.esx`/експорт), журнал вимірів APoS, таблицю втрат стін і післямонтажний звіт **as-built** під контролем версій разом із тікетом змін, щоб майбутні розширення або міграції вендорів мали беззаперечну емпіричну базу.'
      ],
      cliTitles: [
        'Шаблон критеріїв інженерного приймання (із явними припущеннями) (Simulated)',
        'Catalyst 9800 IOS-XE 17.15 — Експорт базових RF-доказів після обстеження (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Критерії приймання явно прив’язують показники RSSI/SNR/утилізації до діапазону, ширини, зсуву клієнта, шумової полиці та припущень динамічної заповненості — замінюючи розпливчасті недоказові фрази «-67 dBm гарантовано усюди» аргументованими інженерними доказами.',
      comparisonTable: {
        title: 'Методи валідації RF — що кожен доводить і чого НЕ може гарантувати',
        headers: ['Метод', 'Вартість / швидкість', 'Що точно виявляє', 'Чого НЕ гарантує'],
        rows: [
          ['**Аналітична математика RF** (FSPL, kTB, airtime)', 'Хвилини / Безкоштовно', 'Незаконний EIRP, втрати коаксіалу, неможливу ємність', '3D-стіни, multipath, приховані завади, драйвери клієнтів'],
          ['**Предиктивний софт** (Ekahau/Hamina)', 'Години / Помірна', 'Оцінка кількості AP, повторне використання каналів, типи антен', 'Прихована арматура/фольга, CCI сусідів, заповнення складу, баги'],
          ['**AP-on-a-Stick (APoS)**', '1–2 дні / Середня', 'Реальні втрати стін, глибина тіні стелажів, висота монтажу', 'Майбутня конкуренція багатьох AP і пікове навантаження'],
          ['**Післямонтажний пасив + актив**', '1–3 дні / Висока цінність', 'Фактичне покриття, не-Wi-Fi спектр, обриви роумінгу, реальний TCP/VoIP', 'Імунітет до майбутніх ремонтів, нових орендарів чи багів ОС']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Предиктивний рендер Ekahau показував соковито-зелені `-62 dBm` по всьому офісу, але після монтажу обхід вимірює `-78 dBm` за центральними коридорами',
          causes: [
            'Архітектор залишив стандартний гіпсокартон (`3 dB`) на стінах, які насправді виявилися подвійним шлакоблоком, сталевими протипожежними бар’єрами або шахтами з фольгованою ізоляцією.'
          ],
          resolution: [
            'Виконайте калібрувальні виміри втрат стін, оновіть перевизначення матеріалів у файлі проєкту, перерахуйте прогалини та додайте точкові AP там, де це підтверджено.'
          ]
        },
        {
          symptom: 'Замовник вимагає повернення грошей за контрактом, бо його старий ноутбук Windows показує `-71 dBm` у кімнаті, сертифікованій на `-66 dBm`',
          causes: [
            'Незафіксовані припущення вимірювання (`-66 dBm` підтверджено на відкаліброваному Sidekick/macOS адаптері проти розкиду RSSI `±5 dB` у різних вендорів на старому ноутбуці).'
          ],
          resolution: [
            'Завжди документуйте відкалібрований адаптер, висоту (`~1.2–1.5 m`), орієнтацію та таблицю зсуву цільового клієнта у технічному завданні та звіті приймання ще до монтажу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому бездротові архітектори рівня Principal відмовляються казати «-67 dBm гарантує чудовий Wi-Fi»?',
          a: 'B1-B2: Одна лише сила сигналу ігнорує шум, завантаженість і відмінності клієнтів. Детальніше рівня Principal: цифра `-67 dBm` без зазначення **шумової полиці/SINR**, **ширини каналу**, **утилізації airtime**, **відсотка ретраїв**, **похибки RSSI вендора (`±3–6 dB`)** та **класу клієнта** — неповне твердження. Тиха комірка `-70 dBm` щоразу перемагає перевантажену `-58 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли ви наполягатимете на попередньому обстеженні AP-on-a-Stick (APoS) перед затвердженням специфікації (BOM)?',
          a: 'B1-B2: Щоразу, коли стіни або стелажі незвичні чи перепрокладання кабелю потім дуже дороге. Детальніше рівня Senior: високі сталеві склади, холодильні камери, історичні цегляні/кам’яні будівлі, лікарні (рентген-кабінети зі свинцем) і промислові заводи — всюди, де типові таблиці CAD можуть схибити на `10–20+ dB`.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між пасивним, активним і спектральним післямонтажним обстеженням?',
          a: 'B1-B2: Пасивне слухає beacon, активне реально ганяє трафік і тестує роумінг, а спектральне шукає не-Wi-Fi шум. Детальніше рівня Senior: **пасивне** перевіряє покриття, перекриття й BSSID по каналах. **Активне** підключає реальні/цільові адаптери для перевірки DHCP, DNS, iPerf, втрат пакетів і живих переходів роумінгу. **Спектральне** знімає сиру FFT/waterfall не-Wi-Fi енергію, невидиму декодерам пакетів.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо RF-таблиці не замінюють Ekahau чи виїзні обстеження, навіщо ми взагалі вивчаємо математику dB/FSPL/kTB/airtime?',
          a: 'B1-B2: Щоб перевіряти інструменти здоровим глуздом і миттєво помічати неможливі проєкти! Детальніше рівня Principal: у предиктивних програмах працює принцип «сміття на вході = сміття на виході». Математика перших принципів дозволяє перевірити законність EIRP, зловити помилку втрат на `10 m` коаксіалу, спростувати хайп навколо `320 MHz` у ЄС і ставити під сумнів роздуті обіцянки вендорів на архітектурних рев’ю та співбесідах.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Скласти аргументовану специфікацію приймального тестування Wi-Fi',
        objectives: [
          'Замінити догми метриками з явними припущеннями',
          'Поєднати математику, предиктивне моделювання та активну валідацію'
        ],
        steps: [
          'Підготуйте 1-сторінковий документ критеріїв приймання для європейського офісу на 50 AP із зазначенням інструмента, зсуву адаптера, діапазону/ширини, активного тесту та явних винятків за межами відповідальності.',
          'Перелічіть 4 режими відмови, за яких невідкалібрована предиктивна теплова карта розходиться з фізичною реальністю більше ніж на `10 dB`.',
          'Визначте точний набір артефактів, що зберігається в Git/CMDB після здачі (файл обстеження, таблиця стін, знімок CLI C9800, історія радарів).'
        ]
      }
    },
    {
      title: 'Granice modelowania RF: dlaczego arkusze ≠ Ekahau/pomiary aktywne i unikanie uniwersalnych reguł',
      designBrief:
        'Jasno wskaż, gdzie kończy się analityczna matematyka RF, a zaczyna skalibrowane modelowanie predykcyjne (Ekahau/Hamina) oraz pasywne/aktywne pomiary powykonawcze — i nigdy nie sprzedawaj uniwersalnych reguł RSSI/SNR jako gwarantowanych SLA.',
      overview:
        'Szybkie rachunki `FSPL`, `budżetu łącza` i `arkuszy airtime` to **niezbędne kontrole zdroworozsądkowe poziomu Principal**: w pięć minut wyłapią nielegalny EIRP, złe anteny i nierealną pojemność. Jednak **żaden arkusz nie przewidzi trójwymiarowego multipath, ukrytego zbrojenia, dynamicznych regałów, błędów sterowników klientów ani zakłóceń od sąsiadów!** Równie groźne jest cytowanie dogmatów typu *„-67 dBm gwarantuje VoIP!”* bez podania szumu, retransmisji, chipsetu klienta i założeń obciążenia.',
      keyConcepts: [
        {
          term: 'Matematyka analityczna vs predykcja 3D ray-tracing vs pomiar aktywny',
          detail: '**Poziom 1 — Matematyka RF (test realności):** szybkie granice EIRP, FSPL, Fresnel, `kTB`, airtime. **Poziom 2 — Projekt predykcyjny (Ekahau/Hamina):** plany 3D, skalibrowane tłumienie ścian, charakterystyki anten, lista AP (BOM). **Poziom 3 — AP-on-a-Stick (APoS) i walidacja powykonawcza:** prawdziwy AP na statywie, mapy **pasywne** + skan **widma** + **aktywny** test iPerf/roamingu/VoIP na docelowych klientach!'
        },
        {
          term: 'Dlaczego uniwersalne liczby RSSI/SNR nigdy nie są absolutną gwarancją',
          detail: 'Wytyczna projektowa **`-67 dBm / 25 dB SNR`** nic nie znaczy bez kontekstu: zmierzona na *jakiej* karcie? Przy *jakim* szumie tła i szerokości kanału? Z *iloma* sąsiadami współkanałowymi i jakim % retransmisji? Skaner magazynowy wysyłający `50 kbps` telnetem na cichym kanale przy `-72 dBm / 20 dB SNR` działa świetnie, podczas gdy wideorozmowa Teams przy `-60 dBm` na kanale zajętym w `90%` airtime zacina się!'
        },
        {
          term: 'Cztery ukryte scenariusze błędów pomijane przez narzędzia predykcyjne',
          detail: '(1) **Nieoznaczone materiały budowlane** (izolacja foliowa, ściany ołowiowe RTG, szkło low-E), (2) **Zmienny towar i obecność ludzi** (pusty magazyn vs pełne palety; pusta aula vs 500 osób pochłaniających wodą), (3) **Nadajniki spoza Wi-Fi** (spawarki, mikrofalówki, sąsiedzi) oraz (4) **Dziwactwa sterowników/firmware klientów** (błędny 802.11r/FT, lepki roaming, słabe anteny).'
        }
      ],
      architectureDetails: [
        'Zwrot z inwestycji w **AP-on-a-Stick (APoS)**: poświęć 1–2 dni na postawienie jednego reprezentatywnego AP na statywie w trudnym stalowym magazynie, skrzydle szpitala czy zabytkowym ceglanym budynku *zanim* pociągniesz 200 kabli Cat6A. Jednorazowy pomiar tłumienia eliminuje drogie przeróbki okablowania po montażu!',
        'Zawsze notuj **skalibrowany offset karty pomiarowej**: znaj różnicę między adapterem pomiarowym a firmowym smartfonem/skanerem (często `3–8 dB`) i wykonuj odbiór *na najgorszym produkcyjnym kliencie*.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie podpisuj ryczałtowego SLA gwarantującego „dokładną przepustowość Mbps wszędzie” lub „gwarantowane -65 dBm na każdym OS” wyłącznie na bazie nieskalibrowanego renderu PDF. Formułuj umowy wokół skalibrowanych warunków pomiaru, klasy klienta, pasma, szerokości kanału i założenia czystego widma.',
        'Deterministyczne wycofanie: przechowuj każdy surowy plik pomiarowy (`.esx`/eksport), log APoS, tabelę strat ścian i raport powykonawczy **as-built** w systemie wersji razem ze zgłoszeniem zmiany, aby przyszłe rozbudowy lub migracje miały niepodważalną bazę empiryczną.'
      ],
      cliTitles: [
        'Szablon kryteriów akceptacji inżynierskiej (z jawnymi założeniami) (Simulated)',
        'Catalyst 9800 IOS-XE 17.15 — Eksport bazowych dowodów RF po pomiarach (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Kryteria odbioru jawnie łączą metryki RSSI/SNR/utylizacji z pasmem, szerokością, offsetem klienta, tłem szumów i założeniami zapełnienia — zastępując mgliste nieudowadnialne zapisy „-67 dBm gwarantowane wszędzie” mierzalnymi dowodami inżynierskimi.',
      comparisonTable: {
        title: 'Metody walidacji RF — co każda udowadnia, a czego NIE może zagwarantować',
        headers: ['Metoda', 'Koszt / szybkość', 'Co dokładnie wykrywa', 'Czego NIE gwarantuje'],
        rows: [
          ['**Matematyka analityczna RF** (FSPL, kTB, airtime)', 'Minuty / Zero $', 'Nielegalny EIRP, straty koncentryka, niemożliwą pojemność', 'Ścian 3D, multipath, ukrytych źródeł, sterowników'],
          ['**Oprogramowanie predykcyjne** (Ekahau/Hamina)', 'Godziny / Umiarkowany $', 'Szacunkową liczbę AP, reużycie kanałów, dobór anten', 'Ukrytego zbrojenia/folii, CCI sąsiadów, zmian towaru, błędów'],
          ['**AP-on-a-Stick (APoS)**', '1–2 dni / Średni $', 'Rzeczywiste straty ścian, głębokość cienia regałów, montaż', 'Przyszłej rywalizacji wielu AP i obciążenia w szczycie'],
          ['**Powykonawczy pomiar pasywny + aktywny**', '1–3 dni / Wysoka wartość', 'Realne pokrycie, zakłócenia widma, zerwania roamingu, TCP/VoIP', 'Odporności na przyszłe remonty, najemców czy błędy OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Render predykcyjny Ekahau pokazywał piękne zielone `-62 dBm` w całym biurze, a pomiar powykonawczy daje `-78 dBm` za głównymi korytarzami',
          causes: [
            'Projektant zostawił domyślną płytę g-k (`3 dB`) na ścianach, które faktycznie okazały się podwójnym pustakiem, stalową przegrodą ppoż. lub szybem z folią izolacyjną.'
          ],
          resolution: [
            'Wykonaj kalibrację tłumienia ścian, zaktualizuj parametry materiałów w pliku projektu, przelicz braki i dołóż celowane AP tam, gdzie potwierdził to pomiar.'
          ]
        },
        {
          symptom: 'Klient żąda zwrotu pieniędzy z umowy, bo stary laptop Windows pokazuje `-71 dBm` w pokoju certyfikowanym na `-66 dBm`',
          causes: [
            'Niezapisane założenia pomiaru (`-66 dBm` zmierzone na skalibrowanym Sidekick/macOS vs rozrzut RSSI `±5 dB` między producentami na starej karcie laptopa).'
          ],
          resolution: [
            'Zawsze wpisuj skalibrowany adapter, wysokość (`~1.2–1.5 m`), orientację oraz tabelę offsetu docelowego klienta do zakresu prac i raportu odbioru przed instalacją.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekci sieci bezprzewodowych poziomu Principal odmawiają mówienia „-67 dBm gwarantuje świetne Wi-Fi”?',
          a: 'B1-B2: Sama siła sygnału ignoruje szum, tłok i różnice między klientami. Szczegół Principal: `-67 dBm` bez podania **tła szumów/SINR**, **szerokości kanału**, **utylizacji airtime**, **odsetka retransmisji**, **offsetu RSSI producenta (`±3–6 dB`)** i **klasy klienta** jest zdaniem niekompletnym. Cicha komórka `-70 dBm` zawsze pokona zatłoczoną `-58 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy będziesz nalegać na wstępny pomiar AP-on-a-Stick (APoS) przed zatwierdzeniem listy sprzętu (BOM)?',
          a: 'B1-B2: Zawsze, gdy ściany lub regały są nietypowe albo późniejsze przerabianie kabli byłoby drogie. Szczegół Senior: wysokie stalowe magazyny, chłodnie, zabytkowe budynki z cegły/kamienia, szpitale (sale RTG z ołowiem) oraz zakłady przemysłowe — wszędzie tam, gdzie gotowe tabele CAD potrafią się pomylić o `10–20+ dB`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między pomiarem pasywnym, aktywnym i widmowym po instalacji?',
          a: 'B1-B2: Pasywny słucha beaconów, aktywny naprawdę przesyła ruch i sprawdza roaming, a widmowy szuka obcego szumu. Szczegół Senior: **pasywny** sprawdza pokrycie, nakładanie i BSSID na kanałach. **Aktywny** podłącza realne/docelowe karty sieciowe, aby testować DHCP, DNS, iPerf, straty pakietów i płynność roamingu. **Widmowy** rejestruje surową energię FFT/waterfall spoza Wi-Fi, niewidoczną dla dekoderów pakietów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli arkusze RF nie zastąpią Ekahau ani pomiarów terenowych, po co wciąż uczymy się matematyki dB/FSPL/kTB/airtime?',
          a: 'B1-B2: Aby sprawdzać narzędzia zdrowym rozsądkiem i od razu wyłapywać niemożliwe projekty! Szczegół Principal: w narzędziach predykcyjnych obowiązuje zasada „śmieci na wejściu = śmieci na wyjściu”. Matematyka od podstaw pozwala zweryfikować legalność EIRP, wychwycić błąd `10 m` kabla koncentrycznego, obalić marketing `320 MHz` w EU i podważać zawyżone obietnice z kart katalogowych na przeglądach architektury i rozmowach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Napisz rzetelną specyfikację testów akceptacyjnych sieci Wi-Fi enterprise',
        objectives: [
          'Zastąpić dogmaty metrykami o jawnych założeniach',
          'Połączyć matematykę, predykcję i aktywną walidację'
        ],
        steps: [
          'Przygotuj 1-stronicową specyfikację odbioru dla europejskiego biura na 50 AP określającą przyrząd pomiarowy, offset adaptera, pasmo/szerokość, ruch testowy oraz jawne wyłączenia spoza zakresu.',
          'Wymień 4 przypadki, w których nieskalibrowana mapa predykcyjna rozminie się z rzeczywistością o ponad `10 dB`.',
          'Zdefiniuj dokładny pakiet artefaktów zapisywanych w Git/CMDB po odbiorze (plik pomiaru, tabela ścian, zrzut CLI C9800, historia radarów).'
        ]
      }
    }
  );
})();
