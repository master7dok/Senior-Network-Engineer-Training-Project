// Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Masterclass — Career Capstones Localization
// Subcategory: wifi-interview-leadership-defense (14 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, JSON keys, API paths, protocol names, RF units, RFC/ETSI/NIST citations & technical acronyms in English.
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
    'wifi-interview-leadership-defense',
    {
      name: 'Співбесіда Senior/Principal Wireless, лідерство та захист архітектури',
      summary:
        'Структуровані відповіді формату B1-B2 + Senior, антипатерни, уточнювальні виклики, керування підрядниками, командування інцидентами та захист архітектурних рішень.'
    },
    {
      name: 'Rozmowa Senior/Principal Wireless, przywództwo i obrona architektury',
      summary:
        'Ustrukturyzowane odpowiedzi B1-B2 + Senior, antywzorce, pytania pogłębiające, nadzór nad integratorami, dowodzenie incydentami oraz obrona decyzji architektonicznych.'
    }
  );

  // =========================================================================
  // 1. wifi-int-rf-fundamentals-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-rf-fundamentals-defense',
    {
      title: 'Захист біля дошки: арифметика dB/dBm, SNR, EIRP, FSPL та бюджету каналу під тиском',
      designBrief:
        'Відпрацюйте стислий захист RF-арифметики (правило 10 і 3, обмеження EIRP, дельти FSPL у діапазонах 2.4/5/6 GHz, припущення щодо SNR і MCS) біля дошки без опори на ПЗ для планування.',
      overview:
        'Співбесіди рівня Principal із бездротових мереж перевіряють, чи здатні ви міркувати про фізику з базових принципів ще до відкриття Ekahau або Hamina. Інтерв’юери навмисно прибирають скриншоти з програм і просять виконати **розрахунок бюджету каналу (link budget) в умі**, пояснити **регуляторні компроміси EIRP** та показати, **чому асиметричний канал AP→клієнт ламає роумінг**. Завжди явно озвучуйте припущення: цільові значення RSSI/SNR залежать від чипсета виробника, рівня шуму (noise floor), підсилення антени клієнта та SLA застосунку — універсального порога в dBm, який гарантує роботу, не існує.',
      keyConcepts: [
        {
          term: 'Правило 10 і 3 (dB проти dBm)',
          detail:
            'dBm — абсолютна потужність відносно 1 mW; dB — відносне співвідношення. +3 dB подвоює mW (+10 dB = 10× mW), а -3 dB зменшує mW удвічі (-10 dB = 0.1× mW). Ніколи не додавайте два значення в dBm напряму (20 dBm + 20 dBm — це НЕ 40 dBm; переведіть у 100 mW + 100 mW = 200 mW = 23 dBm).'
        },
        {
          term: 'EIRP та асиметричний бюджет каналу',
          detail:
            'EIRP = Tx Power (dBm) - Cable/Connector Loss (dB) + Antenna Gain (dBi). Підвищення потужності передавача AP до максимуму покращує низхідний RSSI на клієнті, але не підсилює слабший передавач портативного пристрою (часто 10–14 dBm) у висхідному каналі (uplink), що спричиняє односторонній звук або «липких» клієнтів.'
        },
        {
          term: 'FSPL та інтуїція різниць між діапазонами',
          detail:
            'FSPL (dB) = 20·log10(d_m) + 20·log10(f_MHz) - 27.55. На однаковій відстані (за припущення ідентичних ізотропних антен) 5.5 GHz зазнає приблизно на ~7 dB більших втрат FSPL, ніж 2.4 GHz, а 6.2 GHz — лише приблизно на ~1–2 dB більших, ніж 5.2–5.5 GHz; реальне покриття в приміщенні додатково визначається загасанням у стінах і регуляторними лімітами PSD/EIRP.'
        }
      ],
      architectureDetails: [
        'Темп роботи біля дошки: переводьте dBm у mW в умі лише під час сумування некогерентних джерел потужності; для послідовних підсилень і втрат (Tx power - втрати в джампері + підсилення антени - FSPL - втрати у стіні) залишайтеся в чистій арифметиці dB/dBm, щоб інтерв’юери могли легко перевірити кожен крок.',
        'Чесність щодо noise floor і SNR: спершу озвучте припущення рівня шуму (наприклад, -92 dBm у тихому офісі проти -82 dBm на шумному складі), перш ніж називати потрібний SNR для певного індексу MCS; пам’ятайте, що подвоєння ширини каналу (20 MHz -> 40 MHz -> 80 MHz) підіймає тепловий рівень шуму на ~3 dB за кожне подвоєння, обмінюючи дальність і запас SNR на пікову пропускну здатність.',
        'Передумова та ризик: ніколи сліпо не збільшуйте потужність Tx точок доступу для ліквідації «мертвих зон» у продакшені; збільшення радіуса комірки розширює міжканальні завади (CCI), притягує віддалених «липких» клієнтів і приховує проблеми uplink, доки не зростуть повтори TCP для голосу чи сканерів.',
        'Детермінований відкат: перед зміною потужності AP або параметрів підсилення зовнішніх антен у RF-профілі Catalyst 9800 зафіксуйте базові `power-min`/`power-max` і метадані антени; якщо кількість повторів uplink або збоїв роумінгу на межі комірки зросте, поверніть початкові параметри RF-профілю та запустіть контрольовану переоцінку TPC.'
      ],
      cliTitles: [
        'Скрипт Python для перевірки бюджету каналу та FSPL біля дошки (Simulated)',
        'Команди аудиту EIRP та рівня шуму RF-профілю Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: модель бюджету каналу обчислює EIRP (17 dBm), точні дельти FSPL (~6.5 dB між 2.4 і 5 GHz, ~1.5 dB між 5 і 6 GHz на відстані 15 m) та результуючі RSSI/SNR за явно озвучених припущень щодо перешкод і шуму; CLI C9800 перевіряє налаштовані межі без виконання на живому обладнанні.',
      comparisonTable: {
        title: 'Типові RF-пастки біля дошки проти формулювань рівня Principal',
        headers: ['Пастка на співбесіді', 'Антипатерн відповіді', 'Формулювання захисту Principal'],
        rows: [
          ['Додавання двох радіо по 20 dBm', '«Сумарна потужність — 40 dBm»', 'Переведіть у mW: 100 mW + 100 mW = 200 mW = ~23 dBm (некогерентна сума)'],
          ['«Просто поставте AP на максимум»', '«Більша потужність Tx завжди покращує покриття»', 'Ламає симетрію каналу проти сканерів 12 dBm, підсилює CCI, створює sticky clients'],
          ['«Гарантоване правило RSSI»', '«Кожен дизайн Wi-Fi вимагає -65 dBm всюди»', 'Залежить від чипсета клієнта, noise floor, підсилення антени й SLA застосунку'],
          ['Ширший канал = завжди краще', '«Використовуйте 80/160 MHz у кожному офісі для швидкості»', 'Кожне подвоєння каналу піднімає noise floor на ~3 dB і зменшує повторне використання частот']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Уточнення на співбесіді: «Ваша формула дає -62 dBm Rx, але польове обстеження показує -74 dBm. Що ви пропустили?»',
          causes: [
            'Незамодельоване загасання (металізоване енергоощадне скло low-E, бетонне ядро, стелажі/товар, поглинання тілом людини ~3–6 dB) або неузгоджена поляризація орієнтації AP і клієнта.',
            'Деструктивне завмирання через багатопроменевість (multipath fading) або регуляторне зниження потужності PSD/TPC нижче припущеного Tx.'
          ],
          resolution: [
            'Послідовно розберіть різницю: перевірте фактичну потужність Tx AP та параметр підсилення антени, виміряйте реальні матеріали проти припущень, перевірте орієнтацію тестового клієнта й зазначте, що FSPL — це нижня межа у вільному просторі, а не гарантія для приміщення.'
          ]
        },
        {
          symptom: 'Виклик від комісії: «Якщо в 6 GHz вищі втрати FSPL, ніж у 5 GHz, чому комірки 6 GHz не вдвічі менші?»',
          causes: [
            'Інтерв’юер перевіряє, чи не плутає кандидат стрибок 2.4→5 GHz (~7 dB) зі стрибком 5→6 GHz (~1.5 dB) і чи враховує правила LPI PSD.'
          ],
          resolution: [
            'Покажіть точне логарифмічне співвідношення `20·log10(6135/5180) ≈ 1.47 dB` — незначну різницю у вільному просторі — і поясніть, що реальну відмінність розміру комірок 6 GHz більше визначають ліміти EU LPI PSD/EIRP та загасання у стінах, ніж сам FSPL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть біля дошки різницю між dB і dBm одночасно джуніор-інженеру та директору з експлуатації будівлі.',
          a: 'B1-B2: dBm показує реальну силу сигналу відносно 1 мілівата. dB показує лише, у скільки разів щось стало сильнішим або слабшим — наприклад, +3 dB означає подвоєння, а -3 dB означає зменшення вдвічі. Senior Detail: У бюджеті каналу dBm фіксує абсолютні кінцеві точки (Tx power AP, Rx RSSI клієнта, noise floor), тоді як dB описує відносні підсилення та втрати (dBi антени, втрати коаксіального кабелю, FSPL, загасання у стіні). Для керівника будівлі перекладайте втрати в dB безпосередньо в наслідки для покриття: енергоощадне скло low-E із загасанням ~15–25 dB зменшує потужність сигналу більш ніж на 97%, що й пояснює «мертві зони» біля скляних фасадів. Компроміс: усні розрахунки зручно округлювати до кроків 0/3/7/10 dB, але реальні проєкти завжди підтверджують складне загасання матеріалів емпіричними вимірюваннями AP-on-a-stick.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер пропонує виправити слабкий сигнал у проходах складу, піднявши Tx усіх AP з 14 dBm до 23 dBm. Розберіть ваше заперечення.',
          a: 'B1-B2: Підвищення потужності AP змушує точку доступу кричати голосніше, але маленький сканер усе одно відповідає пошепки тією ж слабкою потужністю. Senior Detail: Типові ручні сканери штрих-кодів передають із потужністю приблизно 10–14 dBm (обмеження батареї та компактної антени). Підйом downlink AP до 23 dBm створює асиметрію ~9–13 dB: сканер бачить «повні поділки» від далекої AP і не перемикається на ближчу, тоді як його uplink-кадри доходять слабкими з високими CRC/повторами, зриваючи TCP ACK і голос. Це також розширює домен міжканальної конкуренції на сусідні проходи. Компроміс: висока потужність AP може тимчасово замаскувати недостатню щільність AP під час пасивного тесту завантаження, але ламається під двостороннім навантаженням — правильне рішення вимагає збалансованого Tx і/або спрямованих патч-антен разом із належною щільністю AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо перевести офісну WLAN із каналів 20 MHz на 80 MHz, що станеться з бюджетом каналу та SNR?',
          a: 'B1-B2: Ширші канали дають вищу пікову швидкість одному користувачу, але додають більше фонового шуму та залишають менше окремих каналів для сусідніх AP. Senior Detail: Тепловий шум масштабується зі смугою як `10·log10(BW_new/BW_old)`. Перехід із 20 MHz на 80 MHz (4×) підвищує шумову полицю приймача на ~6 dB (по 3 dB на кожне подвоєння), зменшуючи SNR на ~6 dB за незмінної повної потужності — якщо тільки регуляторні правила PSD не дозволяють зберігати сталу потужність на MHz (зверніть увагу на різницю між діапазонами з лімітом загального EIRP і PSD-лімітованим 6 GHz LPI!). Компроміс: у щільних офісах 80 MHz у 5 GHz прискорює CCI й часто знижує сумарну пропускну здатність поверху порівняно з повторним використанням 20/40 MHz; 80 MHz значно доцільніший у 6 GHz за наявності більшого спектра та з урахуванням регіональних лімітів.',
          difficulty: 'Principal'
        },
        {
          q: 'Виконайте в умі розрахунок FSPL для відкритої зали 20 м на частоті 5.5 GHz та назвіть припущення, які можуть зробити його хибним.',
          a: 'B1-B2: На відстані 20 метрів у діапазоні 5 GHz самий лише вільний простір забирає приблизно 73 dB сигналу ще до будь-якої стіни чи стелажа. Senior Detail: За формулою `FSPL ≈ 20·log10(d_m) + 20·log10(f_MHz) - 27.55`: `20·log10(20) ≈ 26 dB`, `20·log10(5500) ≈ 74.8 dB`, мінус `27.55` ≈ `73.3 dB`. Віднімання від EIRP 17 dBm дає близько `-56.3 dBm` у чистому вільному просторі для ізотропних антен. Реальні застереження: затінення тілом людини, сталеві ферми стелі, перекриття зони Френеля, нулі діаграми спрямованості антени (прямо під AP підсилення може бути нижчим залежно від патерна) та багатопроменеве завмирання можуть змінити реальний RSSI на 5–20 dB. Захист на уточнення: ніколи не обіцяйте конкретний Rx dBm лише за FSPL; використовуйте його як перевірку адекватності моделі в ПЗ (наприклад, чи не переплутано підсилення антени або масштаб стін).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 5-хвилинний тренінг розрахунку бюджету каналу біля дошки (3 сценарії)',
        objectives: [
          'Обчислювати EIRP, FSPL, Rx RSSI та SNR без калькулятора за правилом 10 і 3',
          'Виявляти пастки асиметричного uplink для ручних сканерів і VoIP-телефонів'
        ],
        steps: [
          'Запустіть змодельований скрипт Python для FSPL, щоб сформувати довідкову таблицю для 10 m, 20 m і 40 m у діапазонах 2.4/5/6 GHz.',
          'Потренуйтеся вголос менш ніж за 60 секунд пояснювати, чому 20 dBm + 20 dBm = 23 dBm (некогерентно) і чому подвоєння смуги зміщує рівень шуму на ~3 dB.',
          'Перевірте один змодельований RF-профіль і переконайтеся, що межі Tx потужності AP узгоджені з можливостями Tx клієнта (явно зазначте припущену потужність сканера).'
        ]
      }
    },
    {
      title: 'Obrona przy tablicy: arytmetyka dB/dBm, SNR, EIRP, FSPL i budżetu łącza pod presją',
      designBrief:
        'Przećwicz zwięzłą obronę rachunków RF (reguła 10 i 3, limity EIRP, delty FSPL dla 2.4/5/6 GHz, założenia SNR i MCS) przy tablicy bez zasłaniania się oprogramowaniem do planowania.',
      overview:
        'Rozmowy poziomu Principal z sieci bezprzewodowych sprawdzają, czy rozumujesz z podstaw fizyki jeszcze przed otwarciem Ekahau lub Hamina. Prowadzący celowo pomijają zrzuty ekranu z narzędzi i proszą o **liczenie budżetu łącza w pamięci**, **kompromisy regulacyjne EIRP** oraz wyjaśnienie, **dlaczego asymetryczne łącze AP→klient psuje roaming**. Zawsze jawnie podawaj założenia: cele RSSI/SNR zależą od chipsetu, poziomu szumu (noise floor), zysku anteny klienta oraz SLA aplikacji — nie istnieje uniwersalny próg dBm gwarantujący wydajność.',
      keyConcepts: [
        {
          term: 'Reguła 10 i 3 (dB vs dBm)',
          detail:
            'dBm oznacza bezwzględną moc odniesioną do 1 mW; dB to stosunek względny. +3 dB podwaja mW (+10 dB = 10× mW), natomiast -3 dB dzieli mW na pół (-10 dB = 0.1× mW). Nigdy nie dodawaj dwóch wartości w dBm wprost (20 dBm + 20 dBm to NIE 40 dBm — przelicz na 100 mW + 100 mW = 200 mW = 23 dBm).'
        },
        {
          term: 'EIRP i asymetryczny budżet łącza',
          detail:
            'EIRP = Tx Power (dBm) - Cable/Connector Loss (dB) + Antenna Gain (dBi). Maksymalne podniesienie mocy nadawczej AP poprawia RSSI w kierunku downlink na kliencie, ale nie wzmacnia słabszego nadajnika urządzenia ręcznego (często 10–14 dBm) w uplinku, powodując jednostronny dźwięk lub „klejących się” klientów (sticky clients).'
        },
        {
          term: 'FSPL i intuicja różnic między pasmami',
          detail:
            'FSPL (dB) = 20·log10(d_m) + 20·log10(f_MHz) - 27.55. Na tej samej odległości (przy identycznych antenach izotropowych) 5.5 GHz ma około ~7 dB większe tłumienie FSPL niż 2.4 GHz, a 6.2 GHz tylko ~1–2 dB większe niż 5.2–5.5 GHz; realny zasięg wewnątrz budynku zależy ponadto od tłumienia ścian oraz limitów regulacyjnych PSD/EIRP.'
        }
      ],
      architectureDetails: [
        'Tempo przy tablicy: przeliczaj dBm na mW w pamięci wyłącznie podczas sumowania źródeł niekoherentnych; przy szeregowych zyskach i stratach (moc Tx - strata kabla + zysk anteny - FSPL - strata ściany) trzymaj się czystej arytmetyki dB/dBm, aby rekruterzy mogli prześledzić każdy krok.',
        'Uczciwość wobec noise floor i SNR: najpierw podaj założony poziom szumu (np. -92 dBm w cichym biurze vs -82 dBm w głośnym magazynie), zanim określisz wymagany SNR dla danego MCS; pamiętaj, że podwojenie szerokości kanału (20 MHz -> 40 MHz -> 80 MHz) podnosi szum termiczny o ~3 dB na każde podwojenie, wymieniając zasięg i margines SNR na szczytową przepustowość.',
        'Warunek wstępny i ryzyko: nigdy nie zwiększaj na ślepo mocy Tx AP, aby łatać martwe strefy na produkcji; większy promień komórki powiększa zakłócenia współkanałowe (CCI), przyciąga odległych klientów sticky i ukrywa niedostatki uplinku, dopóki nie wzrosną retransmisje TCP głosu lub skanerów.',
        'Deterministyczne wycofanie: przed zmianą mocy AP lub zysku anteny zewnętrznej w profilu RF Catalyst 9800 zapisz bazowe `power-min`/`power-max` oraz metadane anteny; jeśli retransmisje uplinku lub błędy roamingu na krawędzi komórki się pogorszą, przywróć poprzednie parametry profilu RF i uruchom kontrolowaną ewaluację TPC.'
      ],
      cliTitles: [
        'Skrypt Python do weryfikacji budżetu łącza i FSPL przy tablicy (Simulated)',
        'Polecenia audytu EIRP i poziomu szumu profilu RF Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: model budżetu łącza wylicza EIRP (17 dBm), dokładne delty FSPL (~6.5 dB z 2.4 do 5 GHz, ~1.5 dB z 5 do 6 GHz na 15 m) oraz wynikowe RSSI/SNR przy jawnie podanych założeniach przeszkód i szumu; CLI C9800 weryfikuje skonfigurowane granice bez uruchamiania na żywym sprzęcie.',
      comparisonTable: {
        title: 'Typowe pułapki RF przy tablicy vs ujęcie poziomu Principal',
        headers: ['Pułapka na rozmowie', 'Antywzorzec odpowiedzi', 'Obrona na poziomie Principal'],
        rows: [
          ['Dodawanie dwóch radii po 20 dBm', '„Łączna moc to 40 dBm”', 'Przelicz na mW: 100 mW + 100 mW = 200 mW = ~23 dBm (suma niekoherentna)'],
          ['„Ustawmy AP na pełną moc”', '„Wyższa moc Tx zawsze poprawia zasięg”', 'Łamie symetrię względem skanerów 12 dBm, zwiększa CCI, tworzy sticky clients'],
          ['„Gwarantowana zasada RSSI”', '„Każdy projekt Wi-Fi wymaga -65 dBm wszędzie”', 'Zależy od chipsetu klienta, noise floor, zysku anteny i SLA aplikacji'],
          ['Szerszy kanał = zawsze lepiej', '„Użyj 80/160 MHz w każdym biurze dla prędkości”', 'Każde podwojenie kanału podnosi noise floor o ~3 dB i ogranicza ponowne użycie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dopytanie na rozmowie: „Twój wzór daje -62 dBm Rx, ale pomiar w terenie pokazuje -74 dBm. Co pominąłeś?”',
          causes: [
            'Niezamodelowane tłumienie (metalizowane szkło low-E, rdzeń betonowy, regały/towar, tłumienie ciała ludzkiego ~3–6 dB) albo niedopasowanie polaryzacji ustawienia AP i klienta.',
            'Zaniki destrukcyjne (multipath fading) albo regulacyjna redukcja mocy PSD/TPC poniżej założonego Tx.'
          ],
          resolution: [
            'Metodycznie przejdź różnicę: sprawdź rzeczywistą moc Tx AP i zysk anteny, porównaj faktyczne materiały z założeniami, zweryfikuj orientację klienta pomiarowego i podkreśl, że FSPL to dolna granica w wolnej przestrzeni — nigdy gwarancja w budynku.'
          ]
        },
        {
          symptom: 'Wyzwanie panelu: „Jeśli 6 GHz ma wyższe FSPL niż 5 GHz, dlaczego komórki 6 GHz nie są o połowę mniejsze?”',
          causes: [
            'Prowadzący sprawdza, czy kandydat nie myli skoku 2.4→5 GHz (~7 dB) ze skokiem 5→6 GHz (~1.5 dB) oraz czy pamięta o regułach LPI PSD.'
          ],
          resolution: [
            'Pokaż dokładny logarytm `20·log10(6135/5180) ≈ 1.47 dB` — pomijalną różnicę w wolnej przestrzeni — a następnie wyjaśnij, że limity EU LPI PSD/EIRP oraz tłumienie ścian mocniej kształtują realne komórki 6 GHz niż samo FSPL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij przy tablicy różnicę między dB a dBm jednocześnie młodszemu inżynierowi oraz dyrektorowi technicznemu obiektu.',
          a: 'B1-B2: dBm mówi, jak silny jest sygnał w porównaniu do 1 miliwata. dB mówi tylko, ile razy coś się wzmocniło albo osłabiło — na przykład +3 dB to dwa razy więcej, a -3 dB to połowa. Senior Detail: W budżecie łącza dBm opisuje punkty bezwzględne (moc Tx AP, Rx RSSI klienta, noise floor), natomiast dB ujmuje względne zyski i straty (dBi anteny, tłumienie kabla, FSPL, straty na ścianach). Dla zarządcy obiektu przelicz tłumienie dB wprost na zasięg — okno energooszczędne low-E (~15–25 dB) ucina moc sygnału poniżej 3%, co tłumaczy martwe strefy przy przeszkleniach. Kompromis: obliczenia w pamięci dobrze zaokrąglają się do kroków 0/3/7/10 dB, ale realne projekty zawsze potwierdzamy empirycznymi pomiarami AP-on-a-stick.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier proponuje naprawić słaby sygnał w alejkach magazynu, podnosząc moc każdego AP z 14 dBm do 23 dBm. Przedstaw swój sprzeciw.',
          a: 'B1-B2: Podniesienie mocy AP pozwala tylko AP krzyczeć głośniej; mały skaner nadal odpowiada szeptem z tą samą niską mocą. Senior Detail: Typowe ręczne skanery kodów kreskowych nadają z mocą ok. 10–14 dBm (ograniczenia baterii i miniaturowej anteny). Podniesienie downlinku AP do 23 dBm tworzy ~9–13 dB asymetrii: skaner widzi „mocne kreski” z dalekiego AP i nie chce przejść dalej, podczas gdy jego ramki uplink docierają słabe z wysokim poziomem CRC/retransmisji, niszcząc TCP ACK i głos. Rośnie też domena kolizyjna w sąsiednich alejkach. Kompromis: większa moc może chwilowo zamaskować zbyt małą liczbę AP przy pasywnym teście pobierania, ale upada pod obciążeniem dwukierunkowym — właściwym rozwiązaniem jest zbalansowana moc Tx i/lub anteny kierunkowe patch z odpowiednią gęstością AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli przeniesiesz biurową sieć WLAN z kanałów 20 MHz na 80 MHz, co stanie się z budżetem łącza RF i SNR?',
          a: 'B1-B2: Szersze kanały dają większą maksymalną prędkość jednemu użytkownikowi, ale dodają więcej szumu tła i zostawiają mniej osobnych kanałów dla sąsiednich AP. Senior Detail: Szum termiczny rośnie z szerokością pasma jak `10·log10(BW_new/BW_old)`. Przejście z 20 MHz na 80 MHz (4×) podnosi poziom szumu odbiornika o ~6 dB (po 3 dB na podwojenie), redukując SNR o ~6 dB przy stałej mocy całkowitej — o ile reguły PSD nie pozwalają na stałą moc na MHz (odróżnij pasma limitowane całkowitym EIRP od 6 GHz LPI limitowanego przez PSD!). Kompromis: w gęstych biurach kanały 80 MHz na 5 GHz nasilają CCI i często obniżają zagregowaną przepustowość piętra w porównaniu do 20/40 MHz; 80 MHz ma dużo więcej sensu na 6 GHz dzięki szerszemu widmu i dostępności regionalnej.',
          difficulty: 'Principal'
        },
        {
          q: 'Przeprowadź w pamięci obliczenie FSPL dla otwartej hali 20 m w paśmie 5.5 GHz i wskaż założenia, które mogą być błędne.',
          a: 'B1-B2: Na 20 metrach w paśmie 5 GHz sama wolna przestrzeń pochłania mniej więcej 73 dB sygnału jeszcze przed jakąkolwiek ścianą czy regałem. Senior Detail: Ze wzoru `FSPL ≈ 20·log10(d_m) + 20·log10(f_MHz) - 27.55`: `20·log10(20) ≈ 26 dB`, `20·log10(5500) ≈ 74.8 dB`, minus `27.55` ≈ `73.3 dB`. Odjęcie od 17 dBm EIRP daje około `-56.3 dBm` w czystej wolnej przestrzeni dla anten izotropowych. Zastrzeżenia z praktyki: przesłanianie ciałem, stalowe dźwigary stropu, przeszkody w strefie Fresnela, martwe strefy charakterystyki anteny bezpośrednio pod AP oraz zaniki wielodrogowe potrafią zmienić rzeczywisty RSSI o 5–20 dB. Obrona uzupełniająca: nigdy nie obiecuj jednego Rx dBm wyłącznie z FSPL — używaj go jako testu poprawności dla oprogramowania surveyowego (np. błędu zysku anteny lub skali).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 5-minutowy trening budżetu łącza przy tablicy (3 scenariusze)',
        objectives: [
          'Obliczaj EIRP, FSPL, Rx RSSI i SNR bez kalkulatora, stosując regułę 10 i 3',
          'Wychwytuj pułapki asymetrycznego uplinku dla skanerów ręcznych i telefonów VoIP'
        ],
        steps: [
          'Uruchom symulowany skrypt Python dla FSPL, aby stworzyć tabelę odniesienia dla 10 m, 20 m i 40 m na 2.4/5/6 GHz.',
          'Poćwicz na głos w mniej niż 60 sekund wyjaśnienie, dlaczego 20 dBm + 20 dBm = 23 dBm (niekoherentnie) oraz dlaczego podwojenie pasma podnosi noise floor o ~3 dB.',
          'Przejrzyj jeden symulowany profil RF i sprawdź, czy limity mocy Tx AP odpowiadają możliwościom Tx klienta (podaj założoną moc skanera).'
        ]
      }
    }
  );

  // =========================================================================
  // 2. wifi-int-c9800-tags-ha-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-c9800-tags-ha-defense',
    {
      title: 'Захист архітектури Catalyst 9800: теги й профілі, FlexConnect проти Local, HA SSO та AP Predownload',
      designBrief:
        'Обґрунтуйте модульну модель тегів Policy/Site/RF, захистіть вибір центрального чи FlexConnect-перемикання за топологією WAN, поясніть захист від split-brain в HA SSO (RP+RMI) та мінімізуйте простої оновлень завдяки попередньому завантаженню образів AP і хвилям.',
      overview:
        'Перехід від застарілих AP Groups в AireOS до **архітектури тегів Catalyst 9800 IOS-XE** підводить інженерів, які сліпо клонують по одному Policy Tag на поверх або залишають FlexConnect Site Tags більшими за ліміти AP на майданчик. Інтерв’юери перевіряють, чи будуєте ви **повторно використовувані теги з мінімальним радіусом ураження**, чи обираєте **Local проти FlexConnect** на основі фактів затримки/надійності WAN (а не звички) і чи точно знаєте, що переживає перемикання **HA SSO**, а що — **dual-active split-brain**.',
      keyConcepts: [
        {
          term: 'Розділення на три теги (Policy, Site, RF)',
          detail:
            'Policy Tag пов’язує WLAN Profiles із Policy Profiles (VLAN/QoS/Flex/ACL/таймери). Site Tag прив’язує AP Join Profile + режим Local або Flex Profile (і задає домен відмови Flex). RF Tag прив’язує RF Profiles для 2.4/5/6 GHz. Розділення цих трьох осей усуває комбінаторний вибух, коли офіси мають спільні SSID, але різну щільність RF або режим WAN філії.'
        },
        {
          term: 'Local Switching проти FlexConnect Local Switching',
          detail:
            'Центральний режим (Local Mode) тунелює весь контроль CAPWAP і дані клієнтів назад на WLC — спрощуючи фаєрволінг і анкоринг, коли WAN високошвидкісний, із малою затримкою та резервуванням. FlexConnect лишає дані клієнтів локально на комутаторі філії та надсилає на WLC лише керування CAPWAP — запобігаючи простоям філії під час обриву WAN (Standalone Mode) і усуваючи зайву затримку hairpin.'
        },
        {
          term: 'HA SSO (RP + RMI) та AP Predownload',
          detail:
            'RP переносить синхронізацію станів БД (CAPWAP AP і клієнтів у стані RUN); RMI моніторить досяжність шлюзу для запобігання dual-active split-brain. Попереднє завантаження цільового образу на AP до перезавантаження/перемикання контролера виносить передачу великих файлів у flash за межі вікна простою, різко скорочуючи час перезавантаження AP.'
        }
      ],
      architectureDetails: [
        'Антипатерн масштабування тегів: ніколи не створюйте унікальний Policy Tag на кожну будівлю лише для зміни локального VLAN ID, коли достатньо Dynamic VLAN (AAA override з ISE) або спільних Policy Profiles — надлишкова кількість унікальних Policy Tags збільшує споживання пам’яті, змінює конфіг і породжує дрейф аудитів на 2 000+ AP.',
        'Дисципліна FlexConnect Site Tag: обмежуйте кожен Flex Site Tag логічно одним широкомовним доменом / однією фізичною будівлею філії (перевіряйте ліміти max AP на Flex-сайт для конкретної версії — Cisco радить обмежувати розмір Flex-сайтів для ефективного локального роумінгу й розподілу ключів та уникати розтягування L2 між майданчиками).',
        'Передумова та ризик: зміна Policy Tag, Site Tag або RF Tag, призначеного активній AP, викликає короткий CAPWAP rejoin/reset (відключення клієнтів) на цій AP. Ніколи не змінюйте спільні продакшн Site Tags або Policy Profiles, що обслуговують 500 AP, у робочі години без канарейкового тегу та вікна змін.',
        'Детермінований відкат: зберігайте точні знімки активної конфігурації перед зміною (`show run | section wireless`) і перевіряйте резервний розділ образу AP перед ISSU/reload; якщо KPI після оновлення погіршаться, відкотіть образ standby/active контролера або поверніть групу канарейкових AP на початковий тег.'
      ],
      cliTitles: [
        'Перевірка мінімальної повторно використовуваної моделі тегів Catalyst 9800 (Simulated)',
        'Перевірка попереднього завантаження образів AP та статусу хвилі (Simulated)'
      ],
      expected:
        'Simulated evidence: зведення тегів відображає розділену таксономію Policy/Site/RF; `show redundancy states` і `show chassis rmi` показують SSO Active/Standby HOT зі справним моніторингом шлюзу RMI; `show ap image summary` відстежує завершення predownload перед контрольованим хвильовим перезавантаженням.',
      comparisonTable: {
        title: 'Local Mode (Central) проти FlexConnect Local Switching — захист архітектури',
        headers: ['Критерій', 'Local Mode (Central CAPWAP)', 'FlexConnect (Local Switching)'],
        rows: [
          ['Найкраще підходить', 'HQ / великий кампус із резервованою LAN/WAN малої затримки до WLC', 'Віддалені заводи/склади/філії через WAN або інтернет'],
          ['Вплив збою WAN', 'Трафік клієнтів зупиняється при втраті шляху CAPWAP/WLC', 'Наявні клієнти працюють у Standalone mode (локальна комутація + кеш автентифікації / локальний PSK)'],
          ['Порт комутатора доступу', 'Один untagged/access порт до AP (простіший конфіг комутатора)', 'Trunk порт із VLAN керування AP та усіма локальними клієнтськими VLAN'],
          ['Ризик hairpin / затримки', 'Увесь трафік клієнтів повертається через WLC (може стати вузьким місцем)', 'Нульовий hairpin площини даних через WLC; локальний вихід на маршрутизатор/FW філії'],
          ['Фокус діагностики', 'Пересилання на WLC, MTU на SVI/port-channel, пропускна здатність DTLS', 'Дозволені VLAN на trunk, Flex ACL, локальний DHCP, MTU WAN філії']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Питання інтерв’юера: «Інженер відредагував спільний `CORP-POLICY-TAG`, щоб перейменувати VLAN-мапінг, і 600 AP одночасно скинули клієнтів. Чому?»',
          causes: [
            'Зміна прив’язок тег→профіль на живому Policy Tag змушує залучені AP переініціалізувати конфігурацію CAPWAP/радіо для синхронізації.',
            'Був відсутній канарейковий тег або стратегія поетапної міграції AP.'
          ],
          resolution: [
            'Поясніть безпечний патерн: клонуйте у версійований тег (наприклад, `PT-OFFICE-V2`), перевірте на 2–5 канарейкових AP, підтвердіть DHCP/ISE/роумінг клієнтів, потім переводьте будівлі контрольованими партіями у вікна змін; збережіть `V1` для миттєвого відкату.'
          ]
        },
        {
          symptom: 'Після обриву оптики RP між Active та Standby контролерами C9800 обидва вузли ненадовго вважають себе Active (split-brain)',
          causes: [
            'Розгортання лише з RP без увімкненого RMI або недосяжність вищого шлюзу L2/L3 обома контролерами під час інциденту з лінком.'
          ],
          resolution: [
            'Увімкніть RP + RMI (`Redundancy Management Interface`) у стабільній VLAN із досяжністю L3 та перевіркою шлюзу; переконайтеся, що standby коректно переходить під час тестових перемикань (лише у вікні обслуговування), та перевірте NTP і паритет версій образів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco розділила AireOS AP Groups на Policy, Site та RF Tags у Catalyst 9800, і як зупинити розростання тегів?',
          a: 'B1-B2: Catalyst 9800 розділяє SSID, параметри локації та радіоналаштування на три незалежні теги, щоб їх можна було перевикористовувати, а не копіювати все підряд. Senior Detail: В AireOS одна AP Group об’єднувала WLAN, VLAN і RF-тюнінг, що породжувало десятки дубльованих груп. У C9800 Policy Tag керує прив’язкою SSID/політик, Site Tag задає AP Join і домен відмови Local/Flex, а RF Tag керує профілями 2.4/5/6 GHz. Щоб уникнути хаосу на 50 майданчиках, стандартизуйте матрицю іменування (наприклад, `PT-CORP-STD`, `ST-DE-BLDG01-FLEX`, `RF-WAREHOUSE-HIGH`) і реалізуйте відмінності VLAN через AAA override/ISE замість клонування Policy Tags на поверх. Компроміс: дуже гранульовані Policy Tags дають явну статичну ізоляцію VLAN без залежності від ISE, але підвищують вартість аудитів і тиск на масштабування.',
          difficulty: 'Senior'
        },
        {
          q: 'У вас 40 виробничих філій із двома ISP-каналами по 200 Mbps і центральною парою HQ C9800 із затримкою 45 ms RTT. Ви обираєте Local Mode чи FlexConnect?',
          a: 'B1-B2: Я обираю локальну комутацію FlexConnect, бо в разі обриву WAN місцеві складські сканери та виробництво продовжать працювати замість повної зупинки. Senior Detail: Local Mode тунелює кожен байт через CAPWAP, додаючи 45 ms RTT hairpin до локальних файл-серверів/принтерів і зупиняючи WLAN під час падіння WAN. FlexConnect комутує VLAN локально на комутаторі філії та підтримує Standalone Mode (відповідно до налаштованого локального резервування автентифікації / PSK / кешованих даних). Застереження: FlexConnect вимагає trunk-портів доступу з точним списком дозволених VLAN, узгодженим MTU та контролем Flex ACL/WLAN на майданчик. Компроміс: гостьовий трафік усе одно можна вибірково централізувати (на DMZ anchor/локальний VRF), якщо безпека забороняє локальний вихід.',
          difficulty: 'Senior'
        },
        {
          q: 'Що насправді відбувається з трафіком клієнтів під час перемикання HA SSO на Catalyst 9800 і які сесії все ж таки обриваються?',
          a: 'B1-B2: Клієнти, які вже повністю підключилися, залишаються онлайн безшовно під час чистого перемикання SSO, а клієнти посеред входу в мережу мають повторити спробу. Senior Detail: Активний C9800 безперервно синхронізує стани CAPWAP AP і клієнтів у стані `RUN` через RP на вузол Standby Hot. Під час перемикання AP не втрачають CAPWAP, а `RUN`-клієнти зберігають сесії з мінімальним коротким збоєм (залежно від відновлення лінку та збіжності GARP). Клієнти в перехідних станах (`Authenticating`, `IP Learn`, `Webauth Pending`) мають перезапустити асоціацію/EAP. Компроміс: HA SSO захищає від збою заліза/ОС контролера, але НЕ від помилкових змін конфігурації чи глобальних збоїв PKI/RADIUS — вони миттєво реплікуються на standby.',
          difficulty: 'Principal'
        },
        {
          q: 'Як ви захистите вікно оновлення Catalyst 9800 IOS-XE на 2 000 AP, якщо виробництво дозволяє простій не більше 20 хвилин?',
          a: 'B1-B2: Завантажте нове ПЗ на AP за кілька днів до ночі оновлення, а потім перезавантажуйте AP невеликими безпечними хвилями — ніколи не всі 2 000 одразу. Senior Detail: Спочатку перевірте рекомендовані релізи IOS-XE, SMU та матрицю підтримки HA/ISSU. Виконайте `ap image predownload` заздалегідь (із обмеженням смуги/поза піками, щоб не перевантажити WAN) і переконайтеся у 99%+ завершенні. На підтримуваних платформах і релізах оцініть ISSU проти поетапних хвиль перезавантаження AP (через Site Tags / фільтр-списки AP), щоб сусідні проходи ніколи не гасли одночасно. Компроміс: predownload займає flash AP і потребує ретельного планування WAN, а ISSU має жорсткі обмеження матриці переходів — завжди перевіряйте відкат і резервний шлях завантаження N-1 перед запуском.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: рефакторинг таксономії тегів і таблиця режимів відмови FlexConnect',
        objectives: [
          'Звести 18 гіпотетичних дубльованих AP Groups у чисту матрицю тегів Policy/Site/RF',
          'Задокументувати точний вплив на клієнтів під час втрати WAN проти перемикання WLC HA SSO'
        ],
        steps: [
          'Складіть таблицю зіставлення 3 архетипів майданчиків (HQ Office, Remote Plant, Cold-Storage Warehouse) із мінімальними тегами Policy, Site та RF.',
          'Позначте, які SSID використовують Central Switching, FlexConnect Local Switching чи Central WebAuth/Anchor.',
          'Пройдіть змодельований чеклист predownload C9800, вказавши pre-check, канарейкову хвилю, поріг скасування та відкат N-1.'
        ]
      }
    },
    {
      title: 'Obrona architektury Catalyst 9800: tagi i profile, FlexConnect vs Local, HA SSO i AP Predownload',
      designBrief:
        'Uzasadnij modułowy model tagów Policy/Site/RF, obronę wyboru przełączania centralnego vs FlexConnect dla danej topologii WAN, mechanizm zapobiegania split-brain w HA SSO (RP+RMI) oraz minimalizację przestojów aktualizacji przez AP predownload i fale wdrożeniowe.',
      overview:
        'Przejście ze starych AP Groups w AireOS do **architektury tagów Catalyst 9800 IOS-XE** sprawia trudność inżynierom, którzy ślepo klonują jeden Policy Tag na piętro albo przekraczają limity liczby AP w FlexConnect Site Tag. Prowadzący sprawdzają, czy projektujesz **wielokrotnie używalne tagi o małym promieniu rażenia**, wybierasz **Local vs FlexConnect** na podstawie opóźnień/dostępności WAN (a nie przyzwyczajenia) i dokładnie wiesz, co przetrwa **przełączenie HA SSO**, a co **dual-active split-brain**.',
      keyConcepts: [
        {
          term: 'Rozdzielenie na trzy tagi (Policy, Site, RF)',
          detail:
            'Policy Tag mapuje WLAN Profiles na Policy Profiles (VLAN/QoS/Flex/ACL/timery). Site Tag łączy AP Join Profile + tryb Local lub Flex Profile (oraz definiuje domenę awarii Flex). RF Tag wiąże profile RF dla 2.4/5/6 GHz. Rozdzielenie tych trzech osi zapobiega eksplozji kombinatorycznej, gdy biura współdzielą SSID, ale różnią się gęstością RF lub trybem WAN oddziału.'
        },
        {
          term: 'Local Switching vs FlexConnect Local Switching',
          detail:
            'Tryb centralny (Local Mode) tuneluje sterowanie CAPWAP i dane klientów do WLC — upraszczając firewalling i kotwiczenie przy szybkim, redundantnym WAN o niskim opóźnieniu. FlexConnect przełącza dane klientów lokalnie na przełączniku oddziału i wysyła do WLC wyłącznie kontrolę CAPWAP — chroniąc oddział przy utracie WAN (Standalone Mode) oraz eliminując opóźnienie hairpin.'
        },
        {
          term: 'HA SSO (RP + RMI) i AP Predownload',
          detail:
            'RP przenosi stanową synchronizację bazy (AP CAPWAP i klientów w stanie RUN); RMI monitoruje osiągalność bramy, aby zapobiec split-brain dual-active. Wcześniejsze pobranie obrazu docelowego na AP przed restartem/przełączeniem kontrolera usuwa ciężki transfer do flasha poza okno przestoju, drastycznie skracając czas restartu AP.'
        }
      ],
      architectureDetails: [
        'Antywzorzec skalowania tagów: nigdy nie twórz unikalnego Policy Tagu na budynek tylko po to, aby zmienić lokalne VLAN ID, gdy wystarczy Dynamic VLAN (AAA override z ISE) lub współdzielone Policy Profiles — nadmiar unikalnych tagów zwiększa zużycie pamięci, zmienność konfiguracji i dryf audytów na 2 000+ AP.',
        'Dyscyplina FlexConnect Site Tag: utrzymuj Flex Site Tagi logicznie w obrębie jednej domeny rozgłoszeniowej / jednego fizycznego budynku oddziału (sprawdzaj limity max AP na Flex site dla konkretnego wydania — Cisco zaleca ograniczanie rozmiaru stref Flex dla sprawnego lokalnego roamingu i dystrybucji kluczy oraz unikanie rozciągania L2).',
        'Warunek wstępny i ryzyko: zmiana Policy Tagu, Site Tagu lub RF Tagu przypisanego do aktywnego AP wywołuje krótki CAPWAP rejoin/reset (rozłączenie klientów). Nigdy nie modyfikuj współdzielonych produkcyjnych Site Tagów czy Policy Profiles obsługujących 500 AP w godzinach pracy bez tagu kanarkowego i okna zmian.',
        'Deterministyczne wycofanie: zachowaj dokładne zrzuty działającej konfiguracji przed zmianą (`show run | section wireless`) i zweryfikuj zapasową partycję obrazu AP przed ISSU/reload; jeśli wskaźniki KPI po aktualizacji się pogorszą, cofnij obraz kontrolera standby/active lub przywróć grupę kanarkową do oryginalnego tagu.'
      ],
      cliTitles: [
        'Weryfikacja minimalnej, wielokrotnego użytku taksonomii tagów Catalyst 9800 (Simulated)',
        'Kontrola predownloadu obrazów AP oraz postępu fali (Simulated)'
      ],
      expected:
        'Simulated evidence: podsumowanie tagów potwierdza rozdzieloną taksonomię Policy/Site/RF; `show redundancy states` i `show chassis rmi` wskazują SSO Active/Standby HOT ze sprawnym śledzeniem bramy RMI; `show ap image summary` raportuje ukończenie predownloadu przed kontrolowanym restartem falowym.',
      comparisonTable: {
        title: 'Local Mode (Central) vs FlexConnect Local Switching — obrona architektury',
        headers: ['Wymiar', 'Local Mode (Central CAPWAP)', 'FlexConnect (Local Switching)'],
        rows: [
          ['Najlepsze dopasowanie', 'HQ / duży kampus z redundantną LAN/WAN o małym opóźnieniu do WLC', 'Zdalne fabryki/magazyny/oddziały przez WAN lub internet'],
          ['Skutek awarii WAN', 'Ruch klientów staje po utracie ścieżki CAPWAP/WLC', 'Obecni klienci działają w Standalone mode (lokalne przełączanie + cache auth / lokalny PSK)'],
          ['Port przełącznika dostępowego', 'Pojedynczy port untagged/access do AP (prostsza konfiguracja)', 'Port trunk niosący VLAN zarządzania AP oraz wszystkie lokalne VLAN-y klientów'],
          ['Ryzyko hairpin / opóźnień', 'Cały ruch wraca przez WLC (potencjalne wąskie gardło)', 'Zero hairpin w płaszczyźnie danych WLC; lokalne wyjście do routera/FW oddziału'],
          ['Kierunek diagnostyki', 'Przekazywanie WLC, MTU na SVI/port-channel, przepustowość DTLS', 'Dozwolone VLAN-y na trunku, Flex ACL, lokalny DHCP, MTU WAN oddziału']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pytanie rekrutera: „Inżynier zmodyfikował współdzielony `CORP-POLICY-TAG`, aby zmienić nazwę mapowania VLAN, i 600 AP jednocześnie rozłączyło klientów. Dlaczego?”',
          causes: [
            'Modyfikacja powiązań tag→profil na działającym Policy Tagu wymusza ponowną inicjalizację CAPWAP/radia na dotkniętych AP w celu synchronizacji.',
            'Brakowało tagu kanarkowego oraz etapowej strategii migracji AP.'
          ],
          resolution: [
            'Przedstaw bezpieczny wzorzec: sklonuj do tagu wersjonowanego (np. `PT-OFFICE-V2`), przetestuj na 2–5 AP kanarkowych, sprawdź DHCP/ISE/roaming, następnie przenoś budynki kontrolowanymi partiami w oknach zmian; zachowaj `V1` do natychmiastowego rollbacku.'
          ]
        },
        {
          symptom: 'Po przecięciu światłowodu RP między Active i Standby C9800 oba kontrolery przez chwilę uznają się za Active (split-brain)',
          causes: [
            'Wdrożenie wyłącznie z RP bez włączonego RMI lub brak osiągalności bramy L2/L3 przez oba kontrolery w trakcie awarii łącza.'
          ],
          resolution: [
            'Włącz RP + RMI (`Redundancy Management Interface`) na stabilnym VLAN-ie L3 ze sprawdzaniem osiągalności bramy; przetestuj poprawne przejście standby podczas ćwiczeń failover (wyłącznie w oknie serwisowym) oraz zweryfikuj NTP i zgodność obrazów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco rozdzieliło AireOS AP Groups na Policy, Site i RF Tags w Catalyst 9800 i jak powstrzymać niekontrolowany rozrost tagów?',
          a: 'B1-B2: Catalyst 9800 rozdziela SSID, zachowanie lokalizacji i ustawienia radiowe na trzy osobne tagi, dzięki czemu można je wielokrotnie wykorzystywać zamiast duplikować. Senior Detail: W AireOS jedna AP Group łączyła WLAN, VLAN i RF, co powodowało dziesiątki kopii. W C9800 Policy Tag definiuje SSID/polityki, Site Tag kontroluje AP Join i domenę awarii Local/Flex, a RF Tag przypisuje profile 2.4/5/6 GHz. Aby uniknąć chaosu w 50 lokalizacjach, wprowadź standard nazewnictwa (np. `PT-CORP-STD`, `ST-DE-BLDG01-FLEX`, `RF-WAREHOUSE-HIGH`) i zmieniaj VLAN-y poprzez AAA override/ISE zamiast klonować Policy Tagi na piętro. Kompromis: drobiazgowe Policy Tagi dają jawną statyczną izolację bez zależności od ISE, ale podnoszą koszt audytu i skalowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Masz 40 oddziałów produkcyjnych z dwoma łączami ISP po 200 Mbps i centralną parę HQ C9800 oddaloną o 45 ms RTT. Wybierasz Local Mode czy FlexConnect?',
          a: 'B1-B2: Wybieram lokalne przełączanie FlexConnect, ponieważ przy awarii WAN lokalne skanery magazynowe i produkcja dalej działają zamiast się zatrzymać. Senior Detail: Local Mode tuneluje każdy bajt przez CAPWAP, dodając 45 ms RTT hairpin do lokalnych serwerów/drukarek i odcinając WLAN przy zaniku WAN. FlexConnect przełącza VLAN-y lokalnie i wspiera Standalone Mode (zależnie od skonfigurowanego lokalnego fallbacku / PSK / pamięci podręcznej uwierzytelniania). Zastrzeżenie: wymaga portów trunk z precyzyjną listą VLAN-ów, spójnym MTU oraz lokalną kontrolą Flex ACL/WLAN. Kompromis: ruch gościnny można nadal selektywnie centralizować (DMZ anchor/lokalny VRF), jeśli bezpieczeństwo zakazuje lokalnego wyjścia.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dokładnie dzieje się z ruchem klientów podczas przełączenia HA SSO na Catalyst 9800, a które sesje mimo wszystko zostają zerwane?',
          a: 'B1-B2: Klienci w pełni połączeni pozostają online bez przerw podczas czystego failoveru SSO, natomiast ci w trakcie logowania muszą powtórzyć próbę. Senior Detail: Aktywny C9800 stale synchronizuje stany CAPWAP AP i klientów `RUN` po łączu RP do jednostki Standby Hot. Przy failoverze AP nie zrywają CAPWAP, a klienci `RUN` utrzymują sesje z minimalnym zakłóceniem (zależnie od zbieżności łącza i GARP). Klienci w stanach przejściowych (`Authenticating`, `IP Learn`, `Webauth Pending`) muszą odnowić asocjację/EAP. Kompromis: HA SSO chroni przed awarią sprzętu/OS kontrolera, ale NIE przed błędną konfiguracją czy awarią PKI/RADIUS — te replikują się natychmiast na standby.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak obronisz okno aktualizacji Catalyst 9800 IOS-XE dla 2 000 AP, gdy produkcja dopuszcza maksymalnie 20-minutowe zakłócenie?',
          a: 'B1-B2: Pobierz nowe oprogramowanie na AP kilka dni przed nocą zmiany, a następnie restartuj AP małymi bezpiecznymi falami — nigdy wszystkich 2 000 naraz. Senior Detail: Najpierw zweryfikuj zalecane wydania IOS-XE, SMU oraz macierz wsparcia HA/ISSU. Uruchom `ap image predownload` z wyprzedzeniem (z limitem pasma/poza szczytem) i potwierdź >99% ukończenia. Tam, gdzie platforma i wydanie pozwalają, porównaj ISSU z krokowym restartem AP falami (przez Site Tagi / filtry AP), tak aby sąsiednie alejki nie gasły jednocześnie. Kompromis: predownload zużywa flash AP i wymaga planowania WAN, a ISSU ma ścisłe ograniczenia macierzy przejść — przed startem zawsze sprawdź procedurę rollbacku i zapasowy obraz N-1.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: refaktoryzacja taksonomii tagów i tabela trybów awarii FlexConnect',
        objectives: [
          'Zredukuj 18 hipotetycznych zduplikowanych AP Groups do czystej macierzy tagów Policy/Site/RF',
          'Udokumentuj dokładny wpływ na klientów podczas zaniku WAN vs przełączenia WLC HA SSO'
        ],
        steps: [
          'Przygotuj tabelę mapującą 3 archetypy lokalizacji (HQ Office, Remote Plant, Cold-Storage Warehouse) na minimalne tagi Policy, Site i RF.',
          'Zaznacz, które SSID korzystają z Central Switching, FlexConnect Local Switching lub Central WebAuth/Anchor.',
          'Przeanalizuj symulowaną checklistę predownloadu C9800 z pre-checkiem, falą kanarkową, progiem przerwania i wycofaniem N-1.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. wifi-int-enterprise-auth-eaptls-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-enterprise-auth-eaptls-defense',
    {
      title: 'Захист корпоративної безпеки Wi-Fi: WPA3-Ent, EAP-TLS, TEAP (RFC 9930/7170), відмовостійкість ISE і 6 GHz PMF',
      designBrief:
        'Захистіть безпарольний EAP-TLS проти TEAP (враховуючи, що RFC 9930 замінює RFC 7170), поясніть переваги приватності TLS 1.3 (RFC 9190), обґрунтуйте таймери відмовостійкості ISE/RADIUS для роумінгу та розв’яжіть конфлікт обов’язкового WPA3/PMF у 6 GHz.',
      overview:
        'Інтерв’юери з акцентом на безпеку не зупиняються на фразі «у нас 802.1X з ISE» — вони шукають слабкі внутрішні методи (збої через закінчення строку паролів чи ретрансляцію PEAP-MSCHAPv2), нерозуміння **еволюції стандартів TEAP (RFC 9930 скасовує чинність RFC 7170)**, прихований вплив **налаштування RADIUS dead-time**, який заморожує роумінг під час перезавантаження PSN, та **обов’язкові правила PMF/WPA3 у 6 GHz**, які залишають поза мережею старі сканери.',
      keyConcepts: [
        {
          term: 'EAP-TLS (RFC 5216 / RFC 9190 TLS 1.3)',
          detail:
            'Взаємна сертифікатна автентифікація усуває фішинг паролів, блокування акаунтів і збої Wi-Fi через завершення строку паролів AD. EAP-TLS 1.3 (RFC 9190) додатково захищає приватність ідентичності та спрощує гнучкість шифрів порівняно з давнішими узгодженнями TLS 1.2 — за умови підтримки з боку суплікантів ОС клієнтів і серверів RADIUS (наприклад, ISE).'
        },
        {
          term: 'TEAP Version 1 (RFC 9930 замінює RFC 7170)',
          detail:
            'Tunnel Extensible Authentication Protocol будує взаємно автентифікований тунель TLS, який може об’єднувати автентифікацію машини та користувача в одному обміні (замінюючи крихкий EAP-Chaining). RFC 9930 офіційно замінює RFC 7170 із виправленнями errata, видаленням невикористовуваної термінології PAC та уточненням криптографічного виведення ключів.'
        },
        {
          term: 'Базовий рівень безпеки 6 GHz (обов’язкові WPA3 + PMF)',
          detail:
            'На відміну від 2.4/5 GHz, у 6 GHz заборонені WEP, WPA, WPA2-PSK і окремий WPA2-Enterprise; WPA3-Enterprise (або WPA3-SAE / Enhanced Open OWE) з обов’язковим PMF Required є безумовною вимогою. У перехідних двох-/тридіапазонних проєктах потрібно ретельно відділяти старі клієнти без підтримки PMF від SSID із підтримкою 6 GHz.'
        }
      ],
      architectureDetails: [
        'Життєвий цикл сертифікатів — справжній операційний ризик EAP-TLS: автоматичний випуск (SCEP/EST/Intune/GPO), чіткі шаблони SAN/EKU, закріплення довіри до кореневого/проміжного CA (перевірка сертифіката сервера на КОЖНОМУ клієнті!) та моніторинг оновлення за 60/30 днів важливіші за початковий конфіг WLC.',
        'Тюнінг RADIUS dead-time і server-group: стандартні довгі тайм-аути/повтори здатні загальмувати автентифікацію EAP на кілька секунд по всьому майданчику, якщо один ISE PSN мовчки завис. Налаштуйте резервні PSN у різних ЦОД із явними `timeout`, `retransmit`, `deadtime` та автоматичними перевірками probe keepalive під ваш WAN RTT.',
        'Передумова та ризик: пряме переведення чинного продакшн 802.1X SSID із WPA2-Ent / PMF-Optional у суворий WPA3-Ent / PMF-Required миттєво відключить застарілі IoT/сканери та драйвери без оновлень. Завжди проводьте інвентаризацію можливостей драйверів клієнтів і спершу пілотуйте на окремому SSID або канарейковій будівлі.',
        'Детермінований відкат: залиште чинний профіль SSID WPA2-Enterprise недоторканим під час тестування WPA3-Enterprise + PMF Required на паралельному пілотному SSID чи канарейковому Policy Profile; тримайте офлайн-інструкцію для аварійних сертифікатів/PSK, обмежену фізичними OT-шафами на випадок недоступності PKI/ISE.'
      ],
      cliTitles: [
        'Базовий профіль Catalyst 9800: WPA3-Enterprise + PMF + балансування/відмовостійкість RADIUS (Simulated)',
        'Змодельовані команди оперативної діагностики збоїв EAP/PMF/RADIUS'
      ],
      expected:
        'Simulated evidence: `ISE-GRP-EU` використовує 2 s тайм-аут / 2 повтори та 5 хв deadtime з автоматичним зондуванням на резервні лабораторні адреси RFC 5737; `CORP-6G-ENT` примусово вмикає WPA3-Enterprise (`akm dot1x`, `wpa3`) і обов’язковий PMF; точні живі обміни пакетами потребують окремого авторизованого захоплення у стенді.',
      comparisonTable: {
        title: 'Матриця захисту корпоративних методів автентифікації Wi-Fi',
        headers: ['Метод', 'Тип облікових даних', 'Головна перевага', 'Операційне застереження рівня Principal'],
        rows: [
          ['PEAP-MSCHAPv2', 'Логін/пароль AD', 'Широка підтримка для спадку', 'Ризик закінчення паролів, фішингу та блокувань; слабший за взаємні сертифікати; уникайте для greenfield'],
          ['EAP-TLS (RFC 5216 / 9190)', 'Сертифікати X.509 клієнта і сервера', 'Найсильніша стійка до фішингу база', 'Потребує зрілого автооновлення MDM/PKI та жорсткої перевірки сертифіката сервера на пристроях'],
          ['TEAP v1 (RFC 9930)', 'Тунель TLS + внутрішні методи', 'Чисто об’єднує Machine + User auth', 'Перевіряйте баги суплікантів ОС; пам’ятайте, що RFC 9930 замінює RFC 7170 (PAC видалено)'],
          ['WPA3-SAE / OWE', 'Пароль SAE / неавтентифіковане шифрування', 'Безпечно замінює PSK/Open на 6 GHz', 'Немає персональної відповідальності для корпоративного трафіку; краще для гостей/обраного IoT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти без проблем автентифікуються в 5 GHz, але не можуть підключитися або взагалі не бачать SSID у 6 GHz після ввімкнення тридіапазонного SSID',
          causes: [
            'SSID лишився в режимі WPA2-Enterprise або PMF Optional/Disabled, що приглушує трансляцію 6 GHz згідно з політикою Wi-Fi Alliance / регулятора.',
            'Суплікант або драйвер клієнта не підтримує виявлення 6 GHz (RNR) або WPA3-Ent.'
          ],
          resolution: [
            'Перевірте `security pmf mandatory`, сумісність із WPA3/SAE/OWE та наявність RNR (Reduced Neighbor Report) на суміщених радіо 2.4/5 GHz; звірте матрицю драйверів Wi-Fi 6E/7 клієнтів.'
          ]
        },
        {
          symptom: 'Щопонеділка о 09:00 завод втрачає Wi-Fi на 15 секунд під час патчингу ISE PSN-01',
          causes: [
            'Тихе зависання PSN (без ICMP unreachable) у поєднанні з довгими типовими тайм-аутами RADIUS (наприклад, 5 s × 3 повтори = 15 s чорна діра на кожну спробу) та відсутнім `deadtime` / автоматичним пробником.'
          ],
          resolution: [
            'Налаштуйте `timeout` (2–3 s), `retransmit` (2), `deadtime` (3–5 хв), увімкніть `automate-tester` та перевірте ємність/затримку PSN-02 і процедуру виведення PSN-01 перед патчингом.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ви обрали б EAP-TLS замість PEAP-MSCHAPv2 для 15 000 корпоративних ноутбуків — і коли замість нього виправданий TEAP?',
          a: 'B1-B2: EAP-TLS використовує цифрові сертифікати замість паролів, тому користувачів не викидає з Wi-Fi, коли закінчується строк дії пароля або його хтось підбирає. Senior Detail: PEAP-MSCHAPv2 наражає організацію на тікети через завершення паролів, несумісність із MFA та ризик ретрансляції/крадіжки облікових даних, коли кінцеві точки не фіксують сертифікат сервера. EAP-TLS (особливо з TLS 1.3 за RFC 9190) дає стійку до фішингу взаємну автентифікацію. Обирайте TEAP v1 (RFC 9930, який замінює RFC 7170), коли автентифікація машини до входу користувача ПОВИННА об’єднуватися з інтерактивним входом користувача в одному тунелі TLS (наприклад, доменні ноутбуки Windows для політик BitLocker/GPO/Intune до входу). Компроміс: EAP-TLS падає масово, якщо непомітно зламається оновлення PKI, тоді як TEAP вимагає суворішого контролю версій суплікантів Windows/ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час рев’ю дизайну TEAP інженер запитує про «файли PAC за RFC 7170». Як точно відповісти?',
          a: 'B1-B2: Ми не використовуємо файли PAC у сучасному TEAP, а новіший стандарт RFC 9930 замінив RFC 7170 і прибрав цю плутанину. Senior Detail: RFC 7170 спочатку містив згадки про Protected Access Credential (PAC), успадковані від EAP-FAST, хоча реальні корпоративні впровадження стандартизувалися на сертифікатах X.509 усередині тунелю TEAP TLS. RFC 9930 (TEAP Version 1) офіційно скасовує RFC 7170, повністю видаляє згадки PAC, враховує errata та уточнює виведення ключів IMSK/S-IMCK. Така точність переконує рецензентів із безпеки, що проєкт спирається на актуальні стандарти, а не на застарілі слайди.',
          difficulty: 'Principal'
        },
        {
          q: 'Як мігрувати 500 старих складських сканерів без підтримки WPA3 чи PMF, не блокуючи запуск ноутбуків на 6 GHz?',
          a: 'B1-B2: Не змушуйте старі сканери дотримуватися правил 6 GHz — розділіть SSID або зробіть окремий перехідний план, щоб старі пристрої працювали, а нові ноутбуки отримали суворий WPA3 у 6 GHz. Senior Detail: Примусово увімкніть WPA3-Enterprise + PMF Mandatory на тридіапазонному/оптимізованому для 6 GHz корпоративному SSID (наприклад, `CORP-WIFI`), і запустіть окремий жорстко сегментований, обмежений ACL SSID у 5 GHz (або 2.4/5 GHz) для застарілих сканерів без PMF (уникаючи зайвої кількості SSID понад 3–4 на радіо для контролю ефіру маяків). Явно зафіксуйте дати списання сканерів в ADR, щоб виняток мав строк дії, а не став вічним боргом. Компроміс: додаткові SSID забирають ефірний час beacon-кадрів, тому підвищте мінімальні базові швидкості, де це дозволяють клієнти.',
          difficulty: 'Senior'
        },
        {
          q: 'На захисті архітектури CISO запитує: «Якщо хтось підніме фальшиву AP із назвою нашого SSID — чи зупинить це сам лише EAP-TLS?»',
          a: 'B1-B2: EAP-TLS зупинить фальшиву AP лише тоді, коли кожен ноутбук перевіряє та довіряє нашому справжньому сертифікату сервера; якщо користувачі натискають «Усе одно прийняти», захист не спрацює. Senior Detail: AP «злий двійник» (evil twin) може скопіювати назву SSID, але не здатна завершити EAP-TLS без приватного ключа сервера RADIUS — ЗА ВИНЯТКОМ випадків, коли клієнти вимкнули перевірку сертифіката або довіряють надто широкому списку публічних CA. Поєднуйте EAP-TLS із примусовим закріпленням сертифіката через MDM (FQDN + лише приватний Root/Sub CA), обов’язковим PMF (блокує підроблені deauth/disassoc), Beacon Protection за підтримки та сповіщеннями WIPS. Компроміс: суворий pinning спричиняє збій, якщо FQDN/корінь сертифіката RADIUS змінити несподівано без поетапного оновлення через MDM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: аудит сценаріїв відмови RADIUS та оновлення PKI',
        objectives: [
          'Обчислити найгірший час затримки автентифікації для різних комбінацій timeout/retransmit',
          'Перевірити вимоги WPA3 + PMF для 6 GHz до старту пілоту'
        ],
        steps: [
          'Порівняйте `timeout 5 / retransmit 3` проти `timeout 2 / retransmit 2` + `automate-tester` для майданчика з двома PSN під час мовчазного зависання основного.',
          'Складіть 5-пунктовий чеклист політики супліканта EAP-TLS (Root CA, Sub CA, збіг FQDN, заборона підказки користувачу, формат SAN).',
          'Визначте критерії завершення міграції для тимчасового винятку SSID під застарілі сканери.'
        ]
      }
    },
    {
      title: 'Obrona bezpieczeństwa Wi-Fi Enterprise: WPA3-Ent, EAP-TLS, TEAP (RFC 9930/7170), failover ISE i 6 GHz PMF',
      designBrief:
        'Obroń bezhasłowy EAP-TLS vs TEAP (z uwagą, że RFC 9930 unieważnia RFC 7170), wyjaśnij zyski prywatności TLS 1.3 (RFC 9190), uzasadnij timery failover ISE/RADIUS pod kątem roamingu oraz rozwiąż tarcia przy obowiązkowym WPA3/PMF w 6 GHz.',
      overview:
        'Rekruterzy skupieni na bezpieczeństwie drążą głębiej niż „używamy 802.1X z ISE”, aby ujawnić słabe metody wewnętrzne (awarie przez wygasanie haseł i przejęcia PEAP-MSCHAPv2), niezrozumienie **ewolucji standardów TEAP (RFC 9930 zastępuje RFC 7170)**, ciche **strojenie RADIUS dead-time** zamrażające roaming podczas restartu PSN oraz **obowiązkowe reguły PMF/WPA3 na 6 GHz**, które odcinają starsze skanery.',
      keyConcepts: [
        {
          term: 'EAP-TLS (RFC 5216 / RFC 9190 TLS 1.3)',
          detail:
            'Wzajemne uwierzytelnianie certyfikatami eliminuje phishing haseł, blokady kont i przestoje Wi-Fi po wygaśnięciu hasła AD. EAP-TLS 1.3 (RFC 9190) dodatkowo chroni prywatność tożsamości i upraszcza dobór szyfrów względem starszego TLS 1.2 — pod warunkiem wsparcia zarówno przez suplikanty OS klientów, jak i serwery RADIUS (np. ISE).'
        },
        {
          term: 'TEAP Version 1 (RFC 9930 zastępuje RFC 7170)',
          detail:
            'Tunnel Extensible Authentication Protocol zestawia wzajemnie uwierzytelniony tunel TLS pozwalający połączyć autoryzację maszyny i użytkownika w jednej wymianie (zastępując kruchy EAP-Chaining). RFC 9930 oficjalnie unieważnia RFC 7170: wprowadza poprawki errata, usuwa nieużywaną terminologię PAC i precyzuje wyprowadzanie kluczy kryptograficznych.'
        },
        {
          term: 'Standard bezpieczeństwa 6 GHz (obowiązkowe WPA3 + PMF)',
          detail:
            'W przeciwieństwie do 2.4/5 GHz pasmo 6 GHz zabrania WEP, WPA, WPA2-PSK i samego WPA2-Enterprise; obowiązkowe jest WPA3-Enterprise (lub WPA3-SAE / Enhanced Open OWE) z PMF Required. W projektach przejściowych dwu-/trójzakresowych należy starannie oddzielać starszych klientów bez PMF od SSID z obsługą 6 GHz.'
        }
      ],
      architectureDetails: [
        'Cykl życia certyfikatów to realne ryzyko operacyjne EAP-TLS: automatyczne wydawanie (SCEP/EST/Intune/GPO), czytelne szablony SAN/EKU, przypięcie zaufania do Root/Sub CA (walidacja certyfikatu serwera na KAŻDYM kliencie!) oraz alerty odnowienia na 60/30 dni ważą więcej niż początkowa konfiguracja WLC.',
        'Strojenie RADIUS dead-time i server-group: domyślne długie timeouty/retransmisje potrafią zablokować EAP na sekundy w całej lokalizacji, gdy jeden ISE PSN cicho zawiesi się. Skonfiguruj redundantne PSN w różnych DC z jawnymi `timeout`, `retransmit`, `deadtime` oraz automatycznym probingiem dopasowanym do RTT WAN.',
        'Warunek wstępny i ryzyko: bezpośrednia zmiana produkcyjnego SSID 802.1X z WPA2-Ent / PMF-Optional na rygorystyczne WPA3-Ent / PMF-Required natychmiast odłącza starsze urządzenia IoT/skanery oraz nieaktualne sterowniki. Zawsze zinwentaryzuj sterowniki klientów i uruchom najpierw pilotaż na dedykowanym SSID lub budynku kanarkowym.',
        'Deterministyczne wycofanie: zostaw istniejący profil SSID WPA2-Enterprise nietknięty podczas testowania WPA3-Enterprise + PMF Required na równoległym pilotażowym SSID lub kanarkowym Policy Profile; zachowaj procedurę awaryjną (certyfikaty offline/PSK) ograniczoną fizycznie do szaf OT na wypadek awarii PKI/ISE.'
      ],
      cliTitles: [
        'Bazowy profil Catalyst 9800: WPA3-Enterprise + PMF + równoważenie/failover RADIUS (Simulated)',
        'Symulowane komendy szybkiej diagnostyki awarii EAP/PMF/RADIUS'
      ],
      expected:
        'Simulated evidence: `ISE-GRP-EU` stosuje timeout 2 s / 2 retransmisje i deadtime 5 min z automatycznym sondowaniem redundantnych adresów laboratoryjnych RFC 5737; `CORP-6G-ENT` wymusza WPA3-Enterprise (`akm dot1x`, `wpa3`) oraz obowiązkowe PMF; dokładne wymiany pakietów wymagają osobnego przechwycenia w autoryzowanym laboratorium.',
      comparisonTable: {
        title: 'Macierz obrony metod uwierzytelniania Wi-Fi Enterprise',
        headers: ['Metoda', 'Typ poświadczeń', 'Główna zaleta', 'Zastrzeżenie operacyjne Principal'],
        rows: [
          ['PEAP-MSCHAPv2', 'Login/hasło AD', 'Szerokie wsparcie jako legacy', 'Ryzyko wygasania haseł, phishingu i blokad; słabsza od wzajemnych certyfikatów; unikaj w greenfield'],
          ['EAP-TLS (RFC 5216 / 9190)', 'Certyfikaty X.509 klienta i serwera', 'Najmocniejsza odporna na phishing baza', 'Wymaga dojrzałej automatyki MDM/PKI i ścisłej weryfikacji certyfikatu serwera na końcówkach'],
          ['TEAP v1 (RFC 9930)', 'Tunel TLS + metody wewnętrzne', 'Czysto łączy auth maszyny i użytkownika', 'Sprawdzaj błędy suplikantów OS; RFC 9930 unieważnia RFC 7170 (usunięto PAC)'],
          ['WPA3-SAE / OWE', 'Hasło SAE / szyfrowanie oportunistyczne', 'Bezpiecznie zastępuje PSK/Open w 6 GHz', 'Brak rozliczalności per użytkownik w sieci firmowej; najlepsze dla gości/wybranego IoT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci uwierzytelniają się poprawnie w 5 GHz, lecz nie łączą się albo w ogóle nie widzą SSID w 6 GHz po włączeniu trójzakresowego SSID',
          causes: [
            'SSID pozostał na WPA2-Enterprise lub PMF Optional/Disabled, co blokuje rozgłaszanie w 6 GHz zgodnie z wymogami Wi-Fi Alliance / regulatora.',
            'Suplikant lub sterownik klienta nie obsługuje odkrywania 6 GHz (RNR) albo WPA3-Ent.'
          ],
          resolution: [
            'Zweryfikuj `security pmf mandatory`, zgodność z WPA3/SAE/OWE oraz obecność RNR (Reduced Neighbor Report) na współlokowanych radiach 2.4/5 GHz; sprawdź macierz sterowników klientów Wi-Fi 6E/7.'
          ]
        },
        {
          symptom: 'W każdy poniedziałek o 09:00 fabryka traci Wi-Fi na 15 sekund podczas aktualizacji ISE PSN-01',
          causes: [
            'Ciche zawieszenie PSN (brak ICMP unreachable) połączone z długimi domyślnymi timeoutami RADIUS (np. 5 s × 3 próby = 15 s czarnej dziury na uwierzytelnienie) oraz brakiem `deadtime` / sondy automatycznej.'
          ],
          resolution: [
            'Dostrój `timeout` (2–3 s), `retransmit` (2), `deadtime` (3–5 min), włącz `automate-tester` oraz zweryfikuj zapas wydajności/opóźnień na PSN-02 i procedurę opróżniania ruchu przed łataniem PSN-01.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wybrałbyś EAP-TLS zamiast PEAP-MSCHAPv2 dla 15 000 laptopów korporacyjnych — i kiedy uzasadniony byłby TEAP?',
          a: 'B1-B2: EAP-TLS używa certyfikatów cyfrowych zamiast haseł, więc użytkownicy nie tracą Wi-Fi, gdy hasło wygaśnie lub zostanie odgadnięte. Senior Detail: PEAP-MSCHAPv2 naraża firmę na zgłoszenia po zmianie hasła, brak kompatybilności z MFA oraz ryzyko przejęcia poświadczeń przy wyłączonej weryfikacji certyfikatu serwera. EAP-TLS (szczególnie z TLS 1.3 wg RFC 9190) zapewnia odporne na phishing wzajemne uwierzytelnianie. Wybierz TEAP v1 (RFC 9930, zastępujący RFC 7170), gdy autoryzacja maszyny przed logowaniem MUSI połączyć się z logowaniem użytkownika w jednym tunelu TLS (np. laptopy Windows w domenie pobierające polityki BitLocker/GPO/Intune). Kompromis: EAP-TLS pada masowo przy cichej awarii odnawiania PKI, a TEAP jest wrażliwszy na wersje suplikantów Windows/ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas przeglądu projektu TEAP inżynier pyta o „pliki PAC z RFC 7170”. Jak odpowiesz precyzyjnie?',
          a: 'B1-B2: Nie używamy plików PAC w nowoczesnym TEAP, a nowszy standard RFC 9930 zastąpił RFC 7170 i uporządkował ten temat. Senior Detail: RFC 7170 pierwotnie zawierał odniesienia do Protected Access Credential (PAC) odziedziczone z EAP-FAST, choć realne wdrożenia Enterprise oparto na certyfikatach X.509 w tunelu TEAP TLS. RFC 9930 (TEAP Version 1) oficjalnie unieważnia RFC 7170, usuwa wzmianki o PAC, uwzględnia errata i doprecyzowuje wyprowadzanie kluczy IMSK/S-IMCK. Taka precyzja daje zespołowi bezpieczeństwa pewność, że projekt bazuje na aktualnych standardach, a nie starych slajdach.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zmigrujesz 500 starszych skanerów magazynowych bez obsługi WPA3 ani PMF, nie blokując wdrożenia 6 GHz dla laptopów?',
          a: 'B1-B2: Nie zmuszaj starych skanerów do reguł 6 GHz — rozdziel SSID albo wprowadź osobny plan przejściowy, aby starsze urządzenia działały dalej, a nowe laptopy dostały ścisły WPA3 na 6 GHz. Senior Detail: Wymuś WPA3-Enterprise + PMF Mandatory na trójzakresowym firmowym SSID pod 6 GHz (np. `CORP-WIFI`), a dla starszych skanerów bez PMF utrzymaj wydzielony, mocno ograniczony ACL-ami SSID na 5 GHz (lub 2.4/5 GHz), pilnując nieprzekraczania 3–4 SSID na radio ze względu na narzut beaconów. Zapisz daty wycofania skanerów w ADR, aby wyjątek wygasł zamiast zostać stałym długiem. Kompromis: dodatkowe SSID zabierają czas antenowy na beacony, dlatego podnieś minimalne prędkości bazowe tam, gdzie klienci na to pozwalają.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas przeglądu projektu CISO pyta: „Co jeśli ktoś uruchomi fałszywy AP z nazwą naszego SSID — czy sam EAP-TLS to zatrzyma?”',
          a: 'B1-B2: EAP-TLS powstrzyma fałszywy AP tylko wtedy, gdy każdy laptop sprawdza i ufa naszemu prawdziwemu certyfikatowi serwera; jeśli użytkownicy klikną „Akceptuj mimo to”, zabezpieczenie zawiedzie. Senior Detail: AP typu evil twin skopiuje nazwę SSID, lecz nie ukończy EAP-TLS bez klucza prywatnego serwera RADIUS — CHYBA ŻE klienci pomijają walidację certyfikatu albo ufają zbyt szerokiej liście publicznych CA. Połącz EAP-TLS z przypięciem certyfikatu przez MDM (FQDN + wyłącznie prywatny Root/Sub CA), obowiązkowym PMF (blokuje fałszywe deauth/disassoc), Beacon Protection gdzie wspierany oraz alertowaniem WIPS. Kompromis: ścisły pinning wywoła awarię, gdy FQDN/root certyfikatu RADIUS zmieni się bez etapowej aktualizacji w MDM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt scenariuszy failover RADIUS i odnawiania PKI',
        objectives: [
          'Oblicz najgorszy czas zawieszenia uwierzytelniania dla różnych par timeout/retransmit',
          'Zweryfikuj wymogi bramek WPA3 + PMF dla 6 GHz przed startem pilotażu'
        ],
        steps: [
          'Porównaj `timeout 5 / retransmit 3` z `timeout 2 / retransmit 2` + `automate-tester` dla lokalizacji z dwoma PSN przy cichym zawieszeniu pierwszego.',
          'Przygotuj 5-punktową listę kontrolną polityki suplikanta EAP-TLS (Root CA, Sub CA, zgodność FQDN, wyłączenie monitu, format SAN).',
          'Zdefiniuj kryteria wyjścia dla tymczasowego wyjątku SSID dla starszych skanerów.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. wifi-int-roaming-voip-scanners-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-roaming-voip-scanners-defense',
    {
      title: 'Захист дизайну роумінгу: вибір 802.11k/v/r, сканери без 11r, «липкі» клієнти та затримка роумінгу',
      designBrief:
        'Доведіть, що рішення про роумінг приймає КЛІЄНТ, обґрунтуйте Adaptive 11r проти обов’язкового 11r чи OKC для змішаних парків пристроїв, діагностуйте скарги на односторонній звук / «липкі» сканери та чесно озвучте припущення щодо затримки.',
      overview:
        'Класична пастка на співбесіді — дозволити кандидату сказати: «ми ввімкнули 802.11r і виправили липких клієнтів». **802.11r прискорює автентифікацію під час роумінгу — він НЕ запускає сам роумінг!** Клієнт самостійно вирішує, коли сканувати ефір і переходити, за власними алгоритмами виробника. Архітектори рівня Principal захищають збалансовану комбінацію **перекриття/розміру комірок RF**, **звітів сусідів 802.11k Neighbor Reports**, **802.11v BSS Transition Management**, **PMKID/OKC** та **зваженого вибору 802.11r FT / Adaptive FT**, перевірену на реальних моделях сканерів і VoIP.',
      keyConcepts: [
        {
          term: 'Роумінг за рішенням клієнта проти допомоги інфраструктури',
          detail:
            '802.11k надає Neighbor Report, щоб клієнт сканував менше каналів. 802.11v (BTM) ввічливо пропонує кращу AP. Жоден із них не змусить незговірливого клієнта (якщо не застосовано disassociation imminent, що загрожує жорсткими обривами). Справжня стабільність роумінгу починається зі збалансованого перекриття комірок, узгодженої потужності Tx та відсікання низьких застарілих швидкостей.'
        },
        {
          term: '802.11r (FT) проти Adaptive 11r проти OKC',
          detail:
            'Повна автентифікація EAP-TLS на кожному роумінгу може тривати сотні мілісекунд (шкодить VoIP/RDP); 802.11r Fast BSS Transition скорочує обмін ключами (часто до <50 ms за наскрізної підтримки, залежно від часу RF-сканування і клієнта). Adaptive 11r не транслює FT AKM у beacon-кадрах для клієнтів без 11r, водночас обслуговуючи Apple/сумісні пристрої. OKC кешує PMK між AP без зміни наборів AKM у маяках.'
        },
        {
          term: 'Чому з’являються «липкі» клієнти (Sticky Clients)',
          detail:
            'Завищена потужність Tx AP відносно клієнта, слабке перекриття AP, невідсічені низькі швидкості (наприклад, 1/2/5.5/11 Mbps на 2.4 GHz) або агресивні драйвери енергоощадження / пригнічення сканування на клієнті (дуже типово для складських Android/WinCE сканерів). Завжди тестуйте на реальних моделях і прошивках!'
        }
      ],
      architectureDetails: [
        'Біль роумінгу визначають два окремі таймери: (1) **час тригера та сканування** (скільки клієнт тримається за слабку AP до початку сканування + тривалість самого сканування) і (2) **час Auth/Reassoc** (4-way + EAP проти FT/OKC). Увімкнення 11r оптимізує лише фазу 2 — якщо сканер чекає повного розпаду лінку перед скануванням, 11r його не врятує.',
        'Обмеження Adaptive 11r: пам’ятайте, що Adaptive 11r орієнтований на сумісні клієнти (наприклад, iOS/macOS) в умовах WPA2-Ent; він НЕ є універсально чинним для WPA3-Enterprise чи 6 GHz, де набори FT-over-DS / FT-802.1X AKM потрібно ретельно перевіряти за релізом IOS-XE і матрицею клієнтів.',
        'Передумова та ризик: жорстке обов’язкове ввімкнення `Fast Transition` (лише 802.11r без сумісності Mixed/Over-the-Air + legacy AKM) або агресивні таймери `disassociation-imminent` в 802.11v миттєво ламають старі промислові сканери штрих-кодів і медичні/OT візки, спричиняючи тихі відключення замість швидшого роумінгу.',
        'Детермінований відкат: зафіксуйте базові таймінги пакетів роумінгу (мітки часу ефірних кадрів в авторизованому стендовому/польовому захопленні) та версії драйверів клієнтів до зміни FT/802.11k/802.11v; якщо відмови асоціації зростуть, поверніть попередні прапорці WLAN AKM (`no ft`) на канарейковому Policy Profile.'
      ],
      cliTitles: [
        'Перевірка функцій допомоги роумінгу та режиму FT на Catalyst 9800 (Simulated)',
        'Змодельований шаблон декомпозиції затримки роумінгу (Python)'
      ],
      expected:
        'Simulated evidence: CLI перевіряє стан FT/802.11k/v і мінімальні швидкості передачі даних; концептуальна модель показує, чому `scan_ms` часто домінує в загальній паузі роумінгу, навіть коли `auth_ms` знижується завдяки 11r/OKC. Реальний час роумінгу залежить від заліза, драйвера та умов RF (Device tested: 0).',
      comparisonTable: {
        title: 'Матриця компромісів технологій швидкого роумінгу',
        headers: ['Механізм', 'Яку проблему вирішує', 'Ризик підтримки клієнтів', 'Ключове обмеження'],
        rows: [
          ['802.11k Neighbor Report', 'Скорочує фазу сканування каналів', 'Загалом безпечно; перевіряйте найстаріший IoT', 'Лише довідковий список; клієнт усе одно може сканувати всі канали'],
          ['802.11v BSS Transition (BTM)', 'Пропонує кращу AP / балансування', 'Добре працює на сучасних ноутбуках і телефонах', 'Рекомендаційний характер, доки `disassoc-imminent` не викличе жорсткий скид'],
          ['802.11r Fast Transition (FT)', 'Скорочує затримку EAP/рукостискання ключів', 'Старі сканери можуть відхилити FT AKM', 'НЕ лікує sticky clients або повільний поріг запуску роумінгу'],
          ['OKC / PMKID Caching', 'Пропускає повний EAP між AP', 'Висока на корпоративних Windows/Android', 'Не універсальна на всіх IoT/версіях Apple; 4-way handshake усе одно виконується']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Складські сканери завмирають на 2–4 секунди на перехрестях проходів, хоча 802.11r увімкнено',
          causes: [
            'Драйвер сканера ігнорує 11k/v і тримає занадто низький поріг RSSI для запуску роумінгу (чекає майже повного зникнення сигналу).',
            'Або сканер не підтримує 11r і відкочується на повільний повний EAP + повне сканування разом із каналами DFS.'
          ],
          resolution: [
            'Проаналізуйте авторизоване захоплення OTA (мітки часу `Reassoc Req` проти `Auth`), щоб відділити затримку тригера/сканування від EAP; підкрутіть агресивність тригера роумінгу сканера в MDM (залежно від виробника), скоротіть зайві канали DFS лише якщо дозволяє ємність, і збалансуйте потужність/перекриття AP.'
          ]
        },
        {
          symptom: 'Після ввімкнення обов’язкового 802.11r на складському SSID 15% старих RF-сканерів одразу перестали асоціюватися',
          causes: [
            'Старі чипсети/прошивки Wi-Fi не розпізнають інформаційні елементи FT або відкидають незнайомі набори AKM у кадрах Beacon/Probe Response.'
          ],
          resolution: [
            'Негайно відкотіть обов’язковий FT; перейдіть на Adaptive 11r (якщо підтримує платформа/режим безпеки) або винесіть старі сканери на окремий сегментований SSID без FT з OKC та налаштованими швидкостями, паралельно плануючи оновлення заліза.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Правда чи хиба: «Увімкнення 802.11r виправляє липких клієнтів на складських сканерах». Захистіть відповідь за 90 секунд.',
          a: 'B1-B2: Хиба. 802.11r пришвидшує вхід ПІСЛЯ того, як пристрій вирішив перейти на іншу AP, а не ДО того, як він вирішив рухатися. Senior Detail: Роумінг — рішення клієнта за пропрієтарними порогами виробника (дельта RSSI, SNR, повтори пакетів, стан екрана). «Липкий» клієнт тримається за слабку AP до спрацювання власного тригера — 802.11r у цій фазі не робить нічого. Щоб зменшити «липкість»: (1) збалансуйте потужність Tx AP під Tx клієнта, (2) вимкніть зайві низькі базові швидкості відповідно до середовища, (3) увімкніть 802.11k + неруйнівний 802.11v BTM і (4) налаштуйте власні параметри роумінгу сканера через MDM. Компроміс: занадто агресивне відсікання низьких швидкостей зменшує корисний радіус комірки і може оголити прогалини по кутах — обов’язково перевірте тестом ходіння з реальним сканером.',
          difficulty: 'Senior'
        },
        {
          q: 'Як обслуговувати змішаний парк сучасних iPhone (VoIP), ноутбуків Windows та 6-річних Android-сканерів штрих-кодів на одній WLAN?',
          a: 'B1-B2: Спершу протестуйте найстаріші сканери, залиште безпечні помічники на кшталт 802.11k та відокремте застарілі пристрої, які ламаються від сучасного 802.11r. Senior Detail: Групуйте пристрої за можливостями, а не змушуйте всіх працювати за найслабшим спільним знаменником. Сучасні VoIP/ноутбуки працюють на WPA3-Ent + 11k/11v + 11r (або перевіреному Adaptive FT на перехідних діапазонах WPA2); старі сканери без 11r отримують спеціалізований VLAN/ACL-обмежений SSID з OKC/PMKID кешуванням і перевіреною прошивкою драйвера. Ніколи не вмикайте `force disassociation` для VoIP чи складських процесів — різкий скид дає чутний обрив дзвінка або тайм-аут ERP. Компроміс: додаткові SSID витрачають ефір маяків, тож тримайте максимум 3–4 SSID на радіо.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте 802.11r Over-the-Air проти Over-the-DS — що ви захистите на кампусі з Catalyst 9800?',
          a: 'B1-B2: Over-the-Air зазвичай працює надійніше на корпоративних ноутбуках і телефонах; Over-the-DS намагається підготувати перехід через стару AP, що може впасти, якщо старий лінк уже поганий. Senior Detail: В Over-the-Air FT клієнт надсилає FT Authentication напряму на цільову AP через ефір RF (добре, коли клієнт активно чує сусіда, а старий лінк слабшає). Over-the-DS ретранслює кадри FT Action через поточну AP/розподільчу систему WLC — чудово в теорії при ідеальному RF, але схильно до тайм-аутів, коли клієнт затягує роумінг до високих повторів на поточному uplink, та й деякі старі драйвери погано це підтримують. Компроміс: перед увімкненням Over-the-DS звірте точну матрицю IOS-XE і клієнтських ОС; стандарт Cisco зазвичай віддає перевагу Over-the-Air заради ширшої сумісності.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому під час ходіння коридором VoIP-дзвінок чутно лише в один бік («я їх чую, а вони мене ні»)?',
          a: 'B1-B2: Зазвичай це означає, що телефон чує сильну AP, а AP не чує чисто слабший телефон — або є одностороння проблема фаєрвола/QoS/NAT. Senior Detail: Відділіть асиметрію RF від проблем L3/медіа-шляху: (1) перевірте uplink проти downlink RSSI, SNR та повторів (асиметричний Tx або екранування антени тілом користувача); (2) перевірте межі довіри QoS (відображення EF/DSCP 46 у WMM `AC_VO` в обох напрямках чи зрізання міток на WLC); (3) перевірте stateful шляхи RTP/SIP під час міжконтролерних/L3 роумінгів і асиметричної маршрутизації через фаєрволи. Захист на уточнення: ніколи не звинувачуйте Wi-Fi в односторонньому звуці, доки двосторонні лічильники RTP/DSCP та uplink SNR це не підтвердять.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: картка вибору стратегії роумінгу для змішаного корпоративного парку',
        objectives: [
          'Зіставити 4 класи пристроїв з оптимальними профілями 11k/v/r/OKC',
          'Визначити поля кадрів OTA, які доводять затримку тригера проти затримки auth'
        ],
        steps: [
          'Запустіть змодельовану модель затримки роумінгу Python і поясніть, чому зменшення `scan_ms` зі 180 ms до 40 ms так само важливе, як `auth_ms`.',
          'Задокументуйте точну послідовність ефірних кадрів 802.11 для здорового роумінгу 802.11r Over-the-Air (`Auth FT -> Auth Resp -> Reassoc Req -> Reassoc Resp`).',
          'Складіть чеклист тригерів відкату для пілотного ввімкнення 11r в одній складській будівлі.'
        ]
      }
    },
    {
      title: 'Obrona projektu roamingu: wybór 802.11k/v/r, skanery bez 11r, sticky clients i opóźnienie roamingu',
      designBrief:
        'Udowodnij, że decyzję o roamingu podejmuje KLIENT, uzasadnij Adaptive 11r vs obowiązkowy 11r vs OKC w środowisku mieszanym, zdiagnozuj jednostronny dźwięk / sticky scanners i uczciwie określ założenia opóźnienia.',
      overview:
        'Klasyczną pułapką na rozmowie jest pozwolenie kandydatowi stwierdzić: „włączyliśmy 802.11r i naprawiliśmy klejących się klientów”. **802.11r przyspiesza uwierzytelnianie podczas roamingu — NIE wywołuje samego roamingu!** To klient decyduje, kiedy skanować i się przenieść według własnych algorytmów producenta. Architekci Principal bronią zbalansowanej kombinacji **nakładania/rozmiaru komórek RF**, **802.11k Neighbor Reports**, **802.11v BSS Transition Management**, **PMKID/OKC** oraz **świadomego wyboru 802.11r FT / Adaptive FT** potwierdzonego na realnych skanerach i telefonach VoIP.',
      keyConcepts: [
        {
          term: 'Roaming kontrolowany przez klienta vs wsparcie infrastruktury',
          detail:
            '802.11k dostarcza Neighbor Report, dzięki czemu klient skanuje mniej kanałów. 802.11v (BTM) uprzejmie sugeruje lepszy AP. Żaden z nich nie zmusi opornego klienta (chyba że użyto disassociation imminent, co grozi twardym zerwaniem). Stabilny roaming zaczyna się od równego pokrycia komórek, spójnej mocy Tx i wycięcia starych niskich prędkości.'
        },
        {
          term: '802.11r (FT) vs Adaptive 11r vs OKC',
          detail:
            'Pełny EAP-TLS podczas każdego przejścia potrafi trwać setki milisekund (szkodzi VoIP/RDP); 802.11r Fast BSS Transition skraca wymianę kluczy (często poniżej 50 ms przy pełnym wsparciu end-to-end, zależnie od czasu skanowania RF i klienta). Adaptive 11r nie rozgłasza FT AKM w beaconach dla klientów bez 11r, obsługując jednocześnie Apple/zgodne urządzenia. OKC buforuje PMK między AP bez zmiany zestawów AKM w beaconach.'
        },
        {
          term: 'Dlaczego powstają sticky clients',
          detail:
            'Zbyt wysoka moc Tx AP względem klienta, rzadkie nakładanie komórek AP, pozostawione niskie prędkości bazowe (np. 1/2/5.5/11 Mbps na 2.4 GHz) lub agresywne oszczędzanie energii / tłumienie skanowania w sterowniku klienta (częste w magazynowych skanerach Android/WinCE). Zawsze testuj na docelowym sprzęcie i firmware!'
        }
      ],
      architectureDetails: [
        'Ból roamingu kształtują dwa oddzielne timery: (1) **czas wyzwalacza i skanowania** (jak długo klient wisi na słabym AP przed skanowaniem + czas skanowania) oraz (2) **czas Auth/Reassoc** (4-way + EAP vs FT/OKC). Włączenie 11r optymalizuje tylko fazę 2 — jeśli skaner czeka na upadek łącza przed skanem, 11r go nie uratuje.',
        'Ograniczenie Adaptive 11r: pamiętaj, że Adaptive 11r dotyczy zgodnych klientów (np. iOS/macOS) w trybie WPA2-Ent; NIE jest uniwersalnie ważny w WPA3-Enterprise ani 6 GHz, gdzie zestawy FT-over-DS / FT-802.1X AKM wymagają weryfikacji per wydanie IOS-XE i macierz klientów.',
        'Warunek wstępny i ryzyko: włączenie sztywnego, obowiązkowego `Fast Transition` (wyłącznie 802.11r bez zgodności Mixed/Over-the-Air + legacy AKM) lub agresywnych timerów `disassociation-imminent` w 802.11v natychmiast odcina starsze przemysłowe skanery i wózki medyczne/OT, powodując ciche rozłączenia zamiast szybszego roamingu.',
        'Deterministyczne wycofanie: zapisz bazowe czasy pakietów roamingu (znaczniki czasu ramek OTA w autoryzowanym laboratorium/pomiarze) oraz wersje sterowników przed zmianą FT/802.11k/802.11v; jeśli wzrosną odrzucenia asocjacji, przywróć poprzednie flagi AKM (`no ft`) w kanarkowym Policy Profile.'
      ],
      cliTitles: [
        'Weryfikacja wspomagania roamingu i trybu FT na Catalyst 9800 (Simulated)',
        'Symulowany szablon dekompozycji opóźnienia roamingu (Python)'
      ],
      expected:
        'Simulated evidence: CLI sprawdza status FT/802.11k/v i minimalne prędkości bazowe; model koncepcyjny pokazuje, dlaczego `scan_ms` często dominuje w całkowitej przerwie roamingu nawet po obniżeniu `auth_ms` przez 11r/OKC. Rzeczywiste czasy zależą od sprzętu, sterownika i RF (Device tested: 0).',
      comparisonTable: {
        title: 'Macierz kompromisów technologii szybkiego roamingu',
        headers: ['Mechanizm', 'Rozwiązywany problem', 'Ryzyko kompatybilności', 'Kluczowe ograniczenie'],
        rows: [
          ['802.11k Neighbor Report', 'Skraca fazę skanowania kanałów', 'Zasadniczo bezpieczny; sprawdź najstarszy IoT', 'Lista doradcza; klient nadal może skanować wszystkie kanały'],
          ['802.11v BSS Transition (BTM)', 'Sugeruje lepszy AP / równoważy ruch', 'Dobry na nowych laptopach i telefonach', 'Tylko sugestia, dopóki `disassoc-imminent` nie wymusi twardego zerwania'],
          ['802.11r Fast Transition (FT)', 'Skraca opóźnienie EAP/uzgodnienia kluczy', 'Starsze skanery mogą odrzucić FT AKM', 'NIE naprawia sticky clients ani wolnych progów wyzwalania roamingu'],
          ['OKC / PMKID Caching', 'Pomija pełny EAP między AP', 'Wysoka obsługa w Windows/Android Ent', 'Nieuniwersalne w IoT/części Apple; nadal wykonuje 4-way handshake']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skanery magazynowe zamierają na 2–4 sekundy na skrzyżowaniach alejek, mimo włączonego 802.11r',
          causes: [
            'Sterownik skanera ignoruje 11k/v i stosuje zbyt niski próg RSSI do wywołania roamingu (czeka, aż sygnał niemal zniknie).',
            'Albo skaner nie wspiera 11r i wraca do wolnego pełnego EAP + pełnego skanowania z kanałami DFS.'
          ],
          resolution: [
            'Przeanalizuj autoryzowany zrzut OTA (znaczniki czasu `Reassoc Req` vs `Auth`), aby rozdzielić opóźnienie wyzwalacza/skanowania od EAP; dostrój agresywność roamingu skanera w MDM (zależnie od producenta), ogranicz zbędne kanały DFS jeśli pozwala pojemność i zbalansuj moc/nakładanie AP.'
          ]
        },
        {
          symptom: 'Po włączeniu obowiązkowego 802.11r na SSID magazynowym 15% starszych skanerów RF od razu przestało się łączyć',
          causes: [
            'Starsze chipsety/firmware Wi-Fi nie rozumieją elementów informacyjnych FT lub odrzucają nieznane zestawy AKM w ramkach Beacon/Probe Response.'
          ],
          resolution: [
            'Natychmiast cofnij obowiązkowy FT; przełącz na Adaptive 11r (jeśli wspiera platforma i tryb bezpieczeństwa) lub przenieś stare skanery na dedykowany segmentowany SSID bez FT z OKC i dostrojonymi prędkościami, planując wymianę sprzętu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prawda czy fałsz: „Włączenie 802.11r naprawia sticky clients na skanerach magazynowych”. Obroń odpowiedź w 90 sekund.',
          a: 'B1-B2: Fałsz. 802.11r przyspiesza logowanie PO tym, jak urządzenie zdecyduje się przenieść, a nie ZANIM podejmie decyzję. Senior Detail: Roaming to decyzja klienta oparta na własnościowych progach (delta RSSI, SNR, retransmisje, stan ekranu). Sticky client trzyma się słabego AP aż do odpalenia wyzwalacza — 802.11r nie robi nic w tej fazie. Aby ograniczyć klejenie się: (1) wyrównaj moc Tx AP do możliwości Tx klienta, (2) wyłącz zbędne niskie prędkości bazowe, (3) włącz 802.11k + niedestrukcyjny 802.11v BTM oraz (4) dostrój parametry roamingu samego skanera w MDM. Kompromis: zbyt agresywne cięcie niskich prędkości zmniejsza użyteczny promień komórki i odsłania dziury w narożnikach — potwierdź spacerem z realnym skanerem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak obsłużyć mieszaną flotę nowoczesnych iPhone’ów (VoIP), laptopów Windows oraz 6-letnich skanerów Android na jednej sieci WLAN?',
          a: 'B1-B2: Najpierw przetestuj najstarsze skanery, zostaw bezpieczne mechanizmy jak 802.11k i odizoluj starsze urządzenia, które psują się przy 802.11r. Senior Detail: Grupuj urządzenia według możliwości zamiast wymuszać jeden najniższy wspólny mianownik. Nowe VoIP/laptopy działają na WPA3-Ent + 11k/11v + 11r (lub sprawdzonym Adaptive FT na przejściowym WPA2); starsze skanery bez 11r trafiają na dedykowany SSID z restrykcyjnym VLAN/ACL, OKC/PMKID oraz zweryfikowanym sterownikiem. Nigdy nie włączaj `force disassociation` dla VoIP ani magazynu — nagłe zerwanie powoduje słyszalny drop lub timeout ERP. Kompromis: dodatkowe SSID zużywają pasmo na beacony, trzymaj maksymalnie 3–4 SSID na radio.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj 802.11r Over-the-Air vs Over-the-DS — którego bronisz na kampusie Catalyst 9800?',
          a: 'B1-B2: Over-the-Air zwykle działa pewniej na firmowych laptopach i telefonach; Over-the-DS próbuje przygotować przejście przez stary AP, co zawodzi, gdy stare łącze jest już słabe. Senior Detail: W Over-the-Air FT klient wysyła FT Authentication wprost do docelowego AP przez RF (skuteczne, gdy stary sygnał słabnie, a sąsiad jest już widoczny). Over-the-DS przekazuje ramki FT Action przez bieżący AP/system dystrybucji WLC — świetne w teorii przy idealnym RF, ale podatne na timeouty przy późnym roamingu oraz błędy w starszych sterownikach. Kompromis: sprawdź dokładną macierz IOS-XE i klientów przed włączeniem Over-the-DS; ustawienia Cisco zwykle preferują Over-the-Air dla szerszej zgodności.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego podczas spaceru korytarzem rozmowy VoIP działają tylko w jedną stronę („słyszę ich, oni mnie nie słyszą”)?',
          a: 'B1-B2: Zwykle oznacza to, że telefon słyszy mocny AP, ale AP nie słyszy wyraźnie słabszego telefonu — albo występuje jednostronny błąd firewalla/QoS/NAT. Senior Detail: Rozdziel asymetrię RF od ścieżki L3/media: (1) porównaj uplink i downlink RSSI, SNR i retransmisje (asymetria mocy Tx lub przesłanianie anteny ciałem użytkownika); (2) zweryfikuj granice zaufania QoS (mapowanie EF/DSCP 46 do WMM `AC_VO` w obie strony lub gubienie oznaczeń na WLC); (3) sprawdź stanowe ścieżki RTP/SIP podczas roamingu między kontrolerami / L3 i routing asymetryczny na firewallach. Obrona: nie zakładaj winy Wi-Fi, dopóki dwukierunkowe liczniki RTP/DSCP i SNR uplinku tego nie potwierdzą.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: karta decyzji strategii roamingu dla mieszanej floty Enterprise',
        objectives: [
          'Przypisz 4 klasy urządzeń do optymalnych profili 11k/v/r/OKC',
          'Wskaż pola ramek OTA dowodzące opóźnienia wyzwalacza vs opóźnienia auth'
        ],
        steps: [
          'Uruchom symulowany model opóźnienia roamingu w Pythonie i wyjaśnij, czemu redukcja `scan_ms` ze 180 ms do 40 ms ma taką samą wagę jak `auth_ms`.',
          'Opisz dokładną sekwencję ramek OTA 802.11 dla poprawnego roamingu 802.11r Over-the-Air (`Auth FT -> Auth Resp -> Reassoc Req -> Reassoc Resp`).',
          'Napisz listę wyzwalaczy rollbacku dla pilotażu włączającego 11r w jednym budynku magazynowym.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. wifi-int-tshoot-methodology-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-tshoot-methodology-defense',
    {
      title: 'Структурований тріаж Wi-Fi L1–L7: як довести, що «повільний Wi-Fi» — це НЕ проблема бездротової мережі',
      designBrief:
        'Сформулюйте дисциплінований, заснований на доказах процес ізоляції L1–L7, який за хвилини без вгадувань відділяє RF/ефір, CAPWAP/комутатор/PoE, DHCP/DNS/AAA та затримку застосунку чи WAN.',
      overview:
        'Кожного Senior/Principal бездротового інженера звинувачують у лагах DNS, вичерпаних пулах DHCP, блокуваннях фаєрвола, флапі PoE-комутаторів і повільних базах ERP, бо користувачі бачать лише іконку Wi-Fi. Інтерв’юери оцінюють, **наскільки системно ви звужуєте радіус ураження** — переходячи від оцінки масштабу (1 користувач проти 1 AP проти 1 VLAN проти 1 майданчика проти глобального збою) до **паралельного контрольного тесту по кабелю** і **пошарових доказів пакетів/лічильників**, перш ніж змінити хоч одну настройку.',
      keyConcepts: [
        {
          term: 'Матриця тріажу радіуса ураження (Blast-Radius Matrix)',
          detail:
            'Перед глибоким захопленням пакетів класифікуйте масштаб за 60 секунд: один клієнт (драйвер/сертифікат/залізо), одна AP/прохід (RF/PoE/порт/кабель), одна VLAN/підмережа (DHCP/шлюз/ACL/фаєрвол), один майданчик (WAN/FlexConnect/локальна досяжність ISE) або глобально (центральний WLC/DNS/ERP/IdP).'
        },
        {
          term: 'Контрольний тест по кабелю (Wired-Baseline Control)',
          detail:
            'Підключіть ідентичний тестовий ноутбук до порту комутатора доступу в тій самій VLAN (або сусідній тестовий порт) і запустіть той самий тест застосунку/DNS/HTTP. Якщо по кабелю спостерігається ідентична повільність, RF миттєво виключається як головне вузьке місце — фокус переходить на комутацію, DHCP/DNS, фаєрвол, WAN або сервери застосунків.'
        },
        {
          term: 'Ізоляція на основі гіпотез (жодних хаотичних змін)',
          detail:
            'Формулюйте спростовні гіпотези («вичерпання DHCP спричиняє зависання IP-Learn на VLAN 120») та запускайте read-only перевірки до будь-якої зміни конфігурації. Одночасна зміна каналів AP, перезавантаження WLC та перемикання 11r знищує докази першопричини й часто створює вторинні аварії.'
        }
      ],
      architectureDetails: [
        'Розмежування Air проти Wire на Catalyst 9800: спершу перевірте `state` клієнта (`Authenticating`, `IP Learn`, `Webauth`, `RUN`), `policy profile`, `VLAN` і лічильники радіо (повтори, завантаженість каналу, noise floor); якщо клієнт у `RUN` із чистим SNR/MCS та низькими повторами, негайно переходьте до таймінгів DHCP/ARP/DNS/TCP/сервера.',
        'Докази TCP/HTTP/DNS проти тестів швидкості: споживчі speed test рідко ізолюють затримку корпоративного ERP; перевіряйте RTT DNS-запитів, RTT 3-стороннього рукостискання TCP, затримки TLS, ретрансмісії та серверний TTFB (Time To First Byte) поруч із метриками ефіру Wi-Fi.',
        'Передумова та ризик: глобальне ввімкнення необмежених команд `debug` на навантаженому Catalyst 9800, що керує 2 000 AP, може різко підняти CPU або переповнити буфери. Завжди використовуйте точкове умовне трасування пакетів/RA (`debug wireless mac <addr>`) і вимикайте одразу після захоплення.',
        'Детермінований відкат: під час тріажу працюйте в режимі лише читання (`show`, RA-trace, пасивний SPAN/OTA capture). Якщо довелося виконати екстрену мітигацію (наприклад, перезапустити проблемний порт комутатора чи змінити один канал), зафіксуйте точну мітку часу та попередній стан, щоб чисто повернути налаштування, якщо метрика не покращиться.'
      ],
      cliTitles: [
        'Пошарова read-only послідовність тріажу Catalyst 9800 (Simulated)',
        'Перевірка розмежування PoE / CRC / uplink на комутаторі доступу (Simulated)'
      ],
      expected:
        'Simulated evidence: пошарова послідовність ізолює, чи проблема клієнта лежить у RF/ефірі, PoE/CRC порту AP, DHCP/DNS/VLAN trunking або затримці вищого застосунку; точкове трасування за MAC захищає CPU навантаженого WLC від збоїв (Device tested: 0).',
      comparisonTable: {
        title: 'Швидке зіставлення симптомів із рівнями («Wi-Fi не працює»)',
        headers: ['Скарга користувача', 'Частий не-Wi-Fi винуватець', 'Перевірка-доказ'],
        rows: [
          ['«Підключено, без інтернету»', 'Вичерпано пул DHCP, хибна VLAN на trunk, збій DNS', 'IP клієнта = `169.254.x.x` або `ping 192.0.2.1` працює, поки DNS падає'],
          ['«Wi-Fi зависає щогодини»', 'Переузгодження PoE, поганий кабель Cat6, тайм-аут сесії FW', 'Флапи порту комутатора, лічильники CRC, скидання uptime AP або логи FW'],
          ['«ERP зберігається 10 секунд»', 'Перевантаження WAN, лок БД, TLS-проксі, чорна діра MTU', 'Кабельний ноутбук у тій самій VLAN показує ідентичні TTFB / TCP retransmits'],
          ['«Випадкові обриви лише в 1 проході»', 'Радарна подія DFS, RF-заглушка, зниження PoE AP', 'Журнал зміни каналу однієї AP, сплеск шуму спектра, `show power inline`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі ноутбуки в будівлі B мають сильний SNR на 5 GHz, але застрягли в стані `IP Learn` з адресами `169.254.x.x`',
          causes: [
            'Відсутня VLAN на trunk/uplink комутатора доступу, неправильний DHCP relay (`ip helper-address`) або вичерпаний пул DHCP.',
            'Заблокований UDP 67/68 занадто суворим Flex ACL або правилом фаєрвола.'
          ],
          resolution: [
            'Підтвердіть, що клієнт у `RUN`/`IP Learn` (а не відпадає через RF/auth), перевірте кабельний порт у тій самій VLAN, перегляньте дозволені VLAN на trunk + статистику DHCP relay/завантаженість пулу та зробіть точкове захоплення DHCP DORA на вищому інтерфейсі.'
          ]
        },
        {
          symptom: 'Керівник наполягає, що «Wi-Fi у переговорці жахливий» під час Zoom, поки WLC показує низьке навантаження та чистий SNR',
          causes: [
            'Енергоощадження NIC / застарілий драйвер ноутбука, повний тунель VPN через перевантажений концентратор для UDP-відео або джитер/втрати пакетів на WAN.'
          ],
          resolution: [
            'Порівняйте телеметрію Zoom (локальний RTT проти джитеру та втрати серверних пакетів), одночасно протестуйте другий ноутбук і кабельний еталон у тій самій кімнаті та перевірте черги QoS DSCP на VPN/WAN перед зміною RF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Начальник заводу телефонує зі словами «Wi-Fi ліг усюди». Покроково опишіть ваші перші 5 хвилин.',
          a: 'B1-B2: Спочатку я перевіряю реальний масштаб проблеми, а потім тестую знизу вгору — живлення, кабелі, вхід у мережу, IP-адресу і нарешті сам застосунок. Senior Detail: Хвилина 1: масштаб — 1 сканер, 1 AP, 1 VLAN, 1 завод чи всі 50 майданчиків? Перевірте досяжність WLC/AP, останні зміни та стан PoE-комутаторів. Хвилини 2–3: перевірте розподіл станів клієнтів (`Auth` проти `IP Learn` проти `RUN`) у WLC/Assurance — сплески в `Auth` вказують на ISE/PKI; сплески в `IP Learn` — на DHCP/trunk/ACL; здорові `RUN`-клієнти — на DNS/WAN/застосунок. Хвилини 4–5: проведіть паралельний кабельний тест у тій самій VLAN та перевірте помилки портів/PoE/затримку WAN. Компроміс: стрибок одразу до захоплення пакетів марнує дорогоцінні хвилини P1, коли 10-секундний `show wireless summary` уже виявляє вмерлий RADIUS або повний пул DHCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як дипломатично й із даними довести команді застосунків, що тайм-аут ERP спричинений НЕ Wi-Fi?',
          a: 'B1-B2: Я проводжу точно такий самий тест через кабель прямо поруч із користувачем і показую обидва набори цифр поряд без жодних звинувачень. Senior Detail: Підготуйте 1-сторінкове порівняння пакетів/телеметрії з мітками часу: (1) здоров’я фізичного рівня Wi-Fi (RSSI, SNR, MCS, утилізація каналу, повтори — з урахуванням клієнта й середовища), (2) кабельний базовий тест у тій самій VLAN, що показує ідентичну затримку DNS/TCP handshake або серверного TTFB, та (3) мітки часу пакетів, які визначають, чи повтори відбуваються до чи після ядра/фаєрвола кампусу. Уникайте фрази «це ваш застосунок»; кажіть «ефір і доставка L2/L3 завершилися за X ms, а відповідь сервера зайняла Y s — давайте разом протрасуємо рівень застосунку/БД». Компроміс: якщо одночасно трапляється періодичний RF-джитер, зробіть серію вимірювань замість одного вдалого скриншоту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому один несправний патч-корд Cat6 може маскуватися під «загадкову радіозаваду Wi-Fi»?',
          a: 'B1-B2: Поганий кабель змушує AP непомітно губити пакети, переходити на повільну швидкість або випадково перезавантажуватися через нестабільне живлення. Senior Detail: Граничне каблювання викликає помилки Ethernet CRC/FCS, переузгодження швидкості (наприклад, 2.5G/1G -> 100 Mbps half/full) або зниження класу PoE+ (802.3at/bt), через що AP вимикає радіо 6 GHz або ріже просторові потоки (наприклад, з 4×4 до 2×2) для економії живлення! Користувачі бачать чудові поділки RF поруч з AP, але ловлять джитер, низьку швидкість або раптові відключення. Завжди рано перевіряйте `show power inline`, причину завантаження AP і лічильники CRC в заявках по одній AP.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому небезпека «хаотичного тріажу» (shotgun troubleshooting) під час періодичного тікета P1/P2?',
          a: 'B1-B2: Якщо ви зміните п’ять речей одразу, ви ніколи не дізнаєтеся, що саме допомогло — і можете випадково зламати щось інше. Senior Detail: Одночасне перезавантаження AP, зміна глобальних параметрів RRM, перемикання 802.11r та очищення CAM-таблиць комутаторів стирає тимчасові стани (витоки пам’яті, завислі сесії RADIUS, сигнатури завад) і унеможливлює аналіз першопричини — гарантуючи повторення аварії наступного тижня. Дисципліна вимагає спершу зняти мінімальний криміналістичний знімок (`RA trace`, розподіл станів клієнтів, лічильники комутатора, логи), а потім тестувати ОДНУ оборотну гіпотезу за раз. Компроміс: під час активної критичної зупинки заводу пріоритетом є негайне відновлення сервісу (відкат до відомого робочого стану), а не затяжне дослідження — зберігайте логи паралельно, якщо це швидко.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: створіть 1-сторінковий плейбук розмежування Wi-Fi L1–L7',
        objectives: [
          'Зіставити 6 реалістичних скарг «Wi-Fi зламався» із найшвидшою вирішальною перевіркою',
          'Не допустити небезпечного глобального debug на високонавантажених WLC'
        ],
        steps: [
          'Складіть порівняльну таблицю: `Client State` -> `Top 3 Root Causes` -> `First Read-Only CLI Check` -> `Wired Control Test`.',
          'Виділіть точну різницю між умовним `debug wireless mac <mac>` і небезпечним глобальним debug.',
          'Напишіть дипломатичне повідомлення з 3 речень у Slack/email, яке коректно передає проблему TTFB ERP команді застосунків із прикріпленими доказами.'
        ]
      }
    },
    {
      title: 'Ustrukturyzowany triaż Wi-Fi L1–L7: udowadnianie, kiedy „wolne Wi-Fi” NIE jest winą sieci bezprzewodowej',
      designBrief:
        'Przedstaw zdyscyplinowany, oparty na dowodach proces izolacji L1–L7, który w kilka minut bez zgadywania rozdziela RF/czas antenowy, CAPWAP/przełącznik/PoE, DHCP/DNS/AAA oraz opóźnienia aplikacji lub WAN.',
      overview:
        'Każdy inżynier Wi-Fi poziomu Senior/Principal jest obwiniany za lagi DNS, wyczerpane pule DHCP, dropy firewalla, flapujące przełączniki PoE i wolne bazy ERP, bo użytkownicy widzą tylko ikonę Wi-Fi. Rekruterzy oceniają, **jak systematycznie zawężasz promień awarii** — od określenia skali (1 użytkownik vs 1 AP vs 1 VLAN vs 1 oddział vs globalnie), przez **równoległy test kontrolny po kablu**, aż po **warstwowe dowody z pakietów i liczników**, zanim zmienisz pojedynczy parametr.',
      keyConcepts: [
        {
          term: 'Macierz triażu promienia awarii (Blast-Radius Matrix)',
          detail:
            'Przed głębokimi zrzutami pakietów określ skalę w 60 sekund: jeden klient (sterownik/certyfikat/sprzęt), jeden AP/alejka (RF/PoE/port/kabel), jeden VLAN/podsieć (DHCP/brama/ACL/firewall), jedna lokalizacja (WAN/FlexConnect/lokalna osiągalność ISE) lub globalnie (centralny WLC/DNS/ERP/IdP).'
        },
        {
          term: 'Test kontrolny na kablu (Wired-Baseline Control)',
          detail:
            'Podepnij identyczny laptop testowy do portu przełącznika dostępowego w tym samym VLAN-ie (lub sąsiedniego portu testowego) i uruchom dokładnie ten sam test aplikacji/DNS/HTTP. Jeśli na kablu jest tak samo wolno, RF zostaje natychmiast wykluczony jako główna przyczyna — uwaga przesuwa się na switching, DHCP/DNS, firewall, WAN lub serwery aplikacji.'
        },
        {
          term: 'Izolacja oparta na hipotezach (zero strzałów na oślep)',
          detail:
            'Formułuj falsyfikowalne hipotezy („wyczerpanie DHCP blokuje IP-Learn na VLAN 120”) i wykonuj testy read-only przed modyfikacją konfiguracji. Jednoczesna zmiana kanałów AP, restart WLC i przełączanie 11r niszczy dowody przyczyny źródłowej i często wywołuje wtórne awarie.'
        }
      ],
      architectureDetails: [
        'Rozgraniczenie Air vs Wire na Catalyst 9800: najpierw sprawdź `state` klienta (`Authenticating`, `IP Learn`, `Webauth`, `RUN`), `policy profile`, `VLAN` oraz liczniki radiowe (retransmisje, zajętość kanału, noise floor); jeśli klient jest w `RUN` z dobrym SNR/MCS i niskimi retransmisjami, od razu przejdź do czasów DHCP/ARP/DNS/TCP/serwera.',
        'Dowody TCP/HTTP/DNS vs testy prędkości: konsumenckie speed testy rzadko wykrywają opóźnienia korporacyjnego ERP; badaj RTT zapytań DNS, RTT 3-way handshake TCP, przestoje TLS, retransmisje oraz serwerowy TTFB (Time To First Byte) razem z metrykami czasu antenowego.',
        'Warunek wstępny i ryzyko: nieograniczone włączenie `debug` globalnie na obciążonym Catalyst 9800 obsługującym 2 000 AP grozi skokiem CPU i przepełnieniem buforów. Zawsze korzystaj z celowanego śledzenia warunkowego/RA (`debug wireless mac <addr>`) i wyłączaj je natychmiast po zebraniu danych.',
        'Deterministyczne wycofanie: podczas triażu pracuj wyłącznie w trybie odczytu (`show`, RA-trace, pasywny SPAN/OTA capture). Przy awaryjnej mitigacji (np. restart wadliwego portu lub zmiana jednego kanału) zapisz dokładny czas i poprzedni stan, aby czysto cofnąć zmianę, jeśli metryki nie ulegną poprawie.'
      ],
      cliTitles: [
        'Warstwowa sekwencja triażu read-only na Catalyst 9800 (Simulated)',
        'Sprawdzenie demarkacji PoE / CRC / uplinku na przełączniku dostępowym (Simulated)'
      ],
      expected:
        'Simulated evidence: warstwowa sekwencja izoluje, czy błąd klienta leży w RF/czasie antenowym, porcie PoE/CRC dla AP, trunkingu DHCP/DNS/VLAN czy opóźnieniu aplikacji nadrzędnej; celowane śledzenie po MAC chroni CPU obciążonego WLC (Device tested: 0).',
      comparisonTable: {
        title: 'Szybkie mapowanie objawu na warstwę („Wi-Fi nie działa”)',
        headers: ['Skarga użytkownika', 'Częsty sprawca spoza Wi-Fi', 'Test rozstrzygający'],
        rows: [
          ['„Połączono, brak internetu”', 'Brak adresów DHCP, zły VLAN na trunku, awaria DNS', 'IP klienta = `169.254.x.x` lub `ping 192.0.2.1` działa przy błędzie DNS'],
          ['„Wi-Fi zamarza co godzinę”', 'Renegocjacja PoE, wadliwy kabel Cat6, timeout sesji FW', 'Flapy portu, błędy CRC, restart uptime AP lub logi stanowe FW'],
          ['„ERP zapisuje się 10 sekund”', 'Przeciążenie WAN, blokada DB, inspekcja TLS, czarna dziura MTU', 'Laptop na kablu w tym samym VLAN-ie ma identyczny TTFB / TCP retransmits'],
          ['„Losowe dropy tylko w 1 alejce”', 'Zdarzenie radarowe DFS, zagłuszacz RF, obniżenie PoE AP', 'Log zmiany kanału pojedynczego AP, skok szumu w widmie, `show power inline`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie laptopy w budynku B mają wysoki SNR na 5 GHz, lecz utknęły w stanie `IP Learn` z adresami `169.254.x.x`',
          causes: [
            'Brakujący VLAN na trunku/uplinku przełącznika dostępowego, błędny DHCP relay (`ip helper-address`) lub wyczerpana pula DHCP.',
            'Zablokowane UDP 67/68 przez zbyt restrykcyjny Flex ACL lub regułę firewalla.'
          ],
          resolution: [
            'Potwierdź, że klient jest w `RUN`/`IP Learn` (nie odpada z RF/auth), przetestuj port kablowy w tym samym VLAN-ie, sprawdź dozwolone VLAN-y na trunku + statystyki DHCP relay/wykorzystanie puli i przechwyć DHCP DORA na interfejsie wyżej.'
          ]
        },
        {
          symptom: 'Członek zarządu twierdzi, że „Wi-Fi w sali konferencyjnej jest fatalne” na Zoomie, choć WLC pokazuje niską utylizację i czysty SNR',
          causes: [
            'Oszczędzanie energii karty NIC / stary sterownik laptopa, pełny tunel VPN kierujący ruch UDP wideo przez przeciążony koncentrator albo jitter/straty na WAN.'
          ],
          resolution: [
            'Porównaj telemetrię Zoom (lokalny RTT vs jitter vs straty po stronie serwera), sprawdź jednocześnie drugi laptop oraz test kablowy w tej samej sali i przejrzyj kolejkowanie QoS DSCP na VPN/WAN przed modyfikacją RF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kierownik zakładu dzwoni, że „Wi-Fi padło wszędzie”. Opisz krok po kroku swoje pierwsze 5 minut.',
          a: 'B1-B2: Najpierw sprawdzam rzeczywistą skalę problemu, potem testuję od dołu do góry — zasilanie, kable, logowanie, adres IP i na końcu samą aplikację. Senior Detail: Minuta 1: zakres — 1 skaner, 1 AP, 1 VLAN, 1 zakład czy wszystkie 50 lokalizacji? Sprawdź dostępność WLC/AP, ostatnie zmiany i stan przełączników PoE. Minuty 2–3: sprawdź stany klientów (`Auth` vs `IP Learn` vs `RUN`) w WLC/Assurance — skoki `Auth` wskazują na ISE/PKI; skoki `IP Learn` na DHCP/trunk/ACL; zdrowe `RUN` na DNS/WAN/aplikację. Minuty 4–5: uruchom test bazowy na kablu w tym samym VLAN-ie i przejrzyj błędy portów/PoE/opóźnienie WAN. Kompromis: natychmiastowe rzucanie się na packet capture marnuje cenne minuty P1, kiedy 10-sekundowy `show wireless summary` od razu ujawnia martwy RADIUS lub pełną pulę DHCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak dyplomatycznie i z twardymi danymi udowodnisz zespołowi aplikacji, że timeout ERP NIE jest winą Wi-Fi?',
          a: 'B1-B2: Robię dokładnie ten sam test na kablu tuż obok użytkownika i pokazuję oba zestawy liczb obok siebie bez obwiniania kogokolwiek. Senior Detail: Przygotuj jednostronicowe porównanie pakietów/telemetrii ze znacznikami czasu: (1) kondycja fizyczna Wi-Fi (RSSI, SNR, MCS, utylizacja kanału, retransmisje — z uwzględnieniem klienta/środowiska), (2) test kablowy w tym samym VLAN-ie pokazujący identyczne opóźnienie DNS/TCP handshake lub TTFB serwera oraz (3) znaczniki czasu wskazujące, czy retransmisje zachodzą przed czy za rdzeniem/firewallem kampusu. Unikaj zwrotu „to wasza aplikacja”; powiedz: „warstwa radiowa i dostarczenie L2/L3 zajęły X ms, natomiast odpowiedź serwera trwała Y s — prześledźmy wspólnie warstwę aplikacji/DB”. Kompromis: przy okresowym jitterze RF zbierz serię prób zamiast jednego zrzutu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego jeden wadliwy patchcord Cat6 potrafi udawać „tajemnicze zakłócenie sieci bezprzewodowej”?',
          a: 'B1-B2: Uszkodzony kabel sprawia, że AP po cichu gubi pakiety, spada na niską prędkość lub losowo się restartuje od niestabilnego zasilania. Senior Detail: Graniczne okablowanie generuje błędy Ethernet CRC/FCS, renegocjację linku (np. 2.5G/1G -> 100 Mbps half/full) albo obniżenie klasy PoE+ (802.3at/bt), co wyłącza radio 6 GHz lub obcina strumienie przestrzenne (np. z 4×4 do 2×2), aby oszczędzić moc! Użytkownik widzi dobre kreski RF przy AP, doświadczając jednocześnie jittera, niskiej prędkości i nagłych rozłączeń. W zgłoszeniach jednego AP zawsze wcześnie sprawdzaj `show power inline`, powód restartu AP i liczniki CRC.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie jest zagrożenie płynące z chaotycznego diagnozowania (shotgun troubleshooting) przy okresowym bilecie P1/P2?',
          a: 'B1-B2: Jeśli zmienisz pięć rzeczy naraz, nigdy nie dowiesz się, co pomogło — i możesz niechcący zepsuć coś innego. Senior Detail: Jednoczesny restart AP, zmiana globalnego RRM, przełączanie 802.11r i czyszczenie tablic CAM niszczą ulotne stany (wycieki pamięci, zawieszone sesje RADIUS, sygnatury zakłóceń) i uniemożliwiają RCA — gwarantując powtórkę awarii w kolejnym tygodniu. Dyscyplina wymaga najpierw zebrania minimalnej migawki diagnostycznej (`RA trace`, stany klientów, liczniki przełączników, logi), a potem testowania JEDNEJ odwracalnej hipotezy naraz. Kompromis: przy krytycznym zatrzymaniu zakładu priorytetem jest szybkie przywrócenie pracy (rollback do znanego dobrego stanu), nie długie śledztwo — zgraj logi równolegle, jeśli nie opóźnia to naprawy.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: zbuduj 1-stronicowy playbook demarkacji Wi-Fi L1–L7',
        objectives: [
          'Zmapuj 6 realistycznych zgłoszeń „Wi-Fi padło” na najszybszy rozstrzygający test',
          'Zapobiegaj niebezpiecznym globalnym debugom na obciążonych WLC'
        ],
        steps: [
          'Stwórz tabelę zestawiającą: `Client State` -> `Top 3 Root Causes` -> `First Read-Only CLI Check` -> `Wired Control Test`.',
          'Wskaż dokładną różnicę między warunkowym `debug wireless mac <mac>` a niebezpiecznym globalnym debugiem.',
          'Napisz dyplomatyczną 3-zdaniową wiadomość na Slack/email przekazującą problem TTFB ERP do zespołu aplikacji wraz z załączonymi dowodami.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. wifi-int-industrial-warehouse-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-industrial-warehouse-defense',
    {
      title: 'Захист промислового та складського Wi-Fi: спрямовані проходи, холодильні камери, безпека AGV та бюджети обстежень',
      designBrief:
        'Обґрунтуйте спрямовані патч-антени у високих стелажних рядах проти помилкового монтажу всеспрямованих AP на стелі, спроєктуйте фізику конденсату та батарей для -25 °C, окресліть межі безпеки AGV/AMR (Wi-Fi ≠ безпечна кнопка E-stop) та захистіть бюджет APoS-обстеження.',
      overview:
        'Високостелажні склади жорстоко карають офісні інстинкти Wi-Fi. Монтаж внутрішніх всеспрямованих AP на висоті 12 метрів над сталевими стелажами з рідинами або металевими палетами розпорошує енергію в дах, залишає навантажувачі на підлозі без сигналу й перетворює кожен прохід на каньйон багатопроменевості та динамічного загасання (порожній прохід у понеділок проти повністю заповненого у вівторок). Інтерв’юери перевіряють, чи можете ви захистити **фізику спрямованих антен**, **термо/NEMA-корпуси**, **межі безпечної відмови AGV** та пояснити, **чому економія на AP-on-a-Stick (APoS) обходиться в 3× дорожче згодом**.',
      keyConcepts: [
        {
          term: 'Спрямовані проходи високого складу проти стельових omni AP',
          detail:
            'У проходах заввишки 8–14 m внутрішні всеспрямовані AP витрачають енергію вгору та пробивають сигнали крізь металеві стелажі, створюючи поганий SNR на підлозі й сильний CCI. Спрямовані патч-антени на торцях проходів (уздовж коридору) фокусують промінь усередині ряду, зменшують міжрядові завади та спрощують обслуговування без блокування навантажувачів — перевіряйте точну ширину діаграми й ліміти EIRP.'
        },
        {
          term: 'Інженерія холодильних камер (-20 °C до -30 °C)',
          detail:
            'Стандартні офісні AP виходять із ладу через конденсат, крихкість пластику й температурні обмеження. Холодні зони потребують сертифікованих промислових AP або обігріваних корпусів IP66/IP67 (ніколи не запечатуйте вологу всередині!), зовнішніх морозостійких антен за потреби, розміщення поза потоками відтайки випарників та урахування швидкої деградації батарей сканерів на морозі.'
        },
        {
          term: 'Мобільність AGV/AMR та межа систем безпеки',
          detail:
            'Wi-Fi — неліцензоване спільне середовище з конкуренцією за доступ — НІКОЛИ не позиціонуйте корпоративний Wi-Fi як сертифікований канал аварійної зупинки (SIL/PL). AGV/AMR мають спиратися на локальні LiDAR/бампери/PLC для безпечної зупинки при втраті зв’язку, тоді як Wi-Fi оптимізує передбачуваний роумінг із низьким джитером (стабільне перекриття, чистий спектр 5/6 GHz, без несподіваних викидів DFS).'
        }
      ],
      architectureDetails: [
        'Пастка динамічного загасання товаром: склад, обстежений порожнім, може втратити 10–20+ dB на поперечному проникненні між рядами після заповнення щільним картоном, палетами з водою або фольгованим пакуванням. Завжди моделюйте найгірший випадок завантажених стелажів (і підтверджуйте APoS на заповнених рядах, а не на голому бетоні).',
        'Виживання кріплень і вібрація: щогли навантажувачів збивають низько підвішені AP; рейки кранів розхитують жорсткі кронштейни. Закладайте кутові захисні кожухи, сталеві короби/армоване кріплення за потреби та доступ підйомників (scissor-lift) для RMA (настінний монтаж на торці ряду часто дозволяє міняти AP без перекриття робочого проходу!).',
        'Передумова та ризик: сліпе переведення складських AP на канали DFS поблизу аеропортів, портів або метеорадарів викликає 30-хвилинну перевірку Channel Availability Check / раптові радарні евікції, які зупиняють роумінг AGV і комплектування замовлень. Перевіряйте місцеву радарну історію та поведінку DFS під час обстеження.',
        'Детермінований відкат: спершу запустіть пілот в одному типовому проході (або на одному доці/морозильній камері) з точною моделлю AP, корпусу й орієнтації антени перед погодженням кабелювання всього складу; збережіть базовий план каналів/потужності й фото азимутів монтажу, щоб повернути зміщені кронштейни точно в початковий стан.'
      ],
      cliTitles: [
        'Аудит RF-профілю складу та зовнішніх антен (Simulated)',
        'Скрипт Python для порівняння бюджету APoS-обстеження та вартості переробок (Simulated)'
      ],
      expected:
        'Simulated evidence: команди CLI підтверджують коректне декларування підсилення зовнішніх антен, відповідність EIRP та історію радарних подій DFS; ілюстративна фінансова модель показує, що вартість обстеження APoS є часткою витрат на повторну оренду підйомників, перепрокладання кабелів і простій складу (Device tested: 0).',
      comparisonTable: {
        title: 'Захист архітектури складських антен і монтажу',
        headers: ['Тип зони', 'Рекомендований підхід', 'Уникайте антипатерна', 'Основний ризик'],
        rows: [
          ['Високостелажні вузькі проходи (8–14 m)', 'Спрямовані патч-антени на торцях рядів / у шаховому порядку', 'Звичайні omni на стелі 12 m над металевими стелажами', 'Пробиття/CCI, слабкий SNR на підлозі, складний доступ'],
          ['Відкрита комплектація / доки відвантаження', 'Напівспрямовані або стельові omni з перевіркою межі воріт', 'Ігнорування металевих ролетів і загасання від причепів', 'Завмирання RF, коли фури перекривають ворота'],
          ['Холодильні камери (-25 °C)', 'Обігріваний корпус IP66/67 або промислова AP + клапан відведення', 'Офісна пластикова AP у герметичній необігріваній коробці', 'Короткі замикання від конденсату, крихкість, втрата гарантії'],
          ['Траси AGV / AMR', 'Чисте стабільне перекриття, перевірка non-DFS, локальний fail-safe LiDAR', 'Обіцянка безвтратної аварійної зупинки E-stop через Wi-Fi', 'Неліцензовані завади та евікції DFS зупиняють парк']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Складський Wi-Fi бездоганно працював після запуску в липні, але в жовтні посипався без жодних змін конфігурації',
          causes: [
            'Стелажі заповнилися до пікової щільності Q4 (картон/палети з рідинами поглинають RF уздовж рядів) або біля доків поставили нове обладнання під AP.',
            'Сезонні підрядники принесли MiFi-хотспоти/джерела завад або оновилася прошивка на сканерах.'
          ],
          resolution: [
            'Порівняйте післямонтажний тест ходіння із завантаженими рядами проти липневої базової теплової карти, перевірте аналізатор спектра на нові не-Wi-Fi завади та переконайтеся, що AP лишилися на очікуваній потужності/каналах, а не з’їхали на перевантажені чи DFS частоти.'
          ]
        },
        {
          symptom: 'Кожні кілька днів 12 сканерів на навантажувачах завмирають посеред проходу морозильної камери, поки AP показуються Online на WLC',
          causes: [
            'Намерзання інею/льоду на радіопрозорому ковпаку або відмова термостата обігріву в корпусі.',
            'Потрапляння конденсату в коаксіальний роз’єм N-type (відсутня гідроізоляція/крапельна петля), що поступово псує VSWR, або просідання напруги батареї сканера на морозі.'
          ],
          resolution: [
            'Фізично огляньте обігрівач/дренаж корпусу та гідроізоляцію коаксіального кабелю, виміряйте зворотний RSSI відносно базового рівня по кожній AP та перевірте стан батарей сканерів і процедуру їх ротації на прогрів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ви відмовитеся вішати 60 стандартних офісних omni AP на стелю складу заввишки 12 метрів, навіть якщо це на 30% дешевше?',
          a: 'B1-B2: Стельові omni світять у дах і перекриваються високими металевими стелажами, залишаючи мертві зони внизу, де реально працюють навантажувачі. Senior Detail: У високих стелажах (8–14 m) верхні omni мають більші втрати за похилою дальністю до сканерів, розсіюють сигнал поперек рядів у сусідні комірки (підсилюючи CCI) та вимагають перекриття робочих проходів із високим підйомником для кожної заміни RMA. Торцеві спрямовані патч-антени формують енергію вздовж коридору, дають рівний SNR на висоті навантажувача, спрощують чергування каналів і дають сервісний доступ зі стін/колон. Компроміс: спрямований дизайн дорожчий на старті (кронштейни, антени, наведення) — якщо склад часто змінює напрямки проходів, безпечнішими можуть бути спрямовані антени з нахилом униз зверху.',
          difficulty: 'Senior'
        },
        {
          q: 'Відділ закупівель хоче пропустити обстеження AP-on-a-Stick (APoS) за €8 000 і «просто покластися на предиктивну модель Ekahau». Як ви аргументуєте проти?',
          a: 'B1-B2: Комп’ютерна модель лише вгадує щільність ваших стелажів і товару; один живий тест на штативі рятує від неправильних кабелів і подвійної оплати кранів. Senior Detail: Предиктивні інструменти не здатні точно передбачити реальний вміст палет (бочки з рідиною проти сталевих котушок чи піни), відбиття всередині гофрованого металу, зовнішню активність радарів або реальні обмеження кронштейнів. Виправлення 15 помилково змонтованих точок згодом вимагає нових ліній Cat6, повторної мобілізації підйомників, нічних змін і втрати продуктивності комплектування — це легко у 4–10× дорожче за APoS. Позиціонуйте APoS як страхування ризику з конкретним ROI від уникнення одних вихідних переробки.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи можете ви гарантувати «99.999% бездротової безпеки в реальному часі» для автономних роботів (AMR) через Wi-Fi 6E?',
          a: 'B1-B2: Ні. Wi-Fi ділить відкритий ефір і юридично не може замінити власні датчики аварійної зупинки робота. Senior Detail: Корпоративний Wi-Fi (навіть Wi-Fi 6E/7) працює в неліцензованому спектрі з конкуренцією CSMA/CA — зовнішні завади, баги клієнтів або події DFS/живлення здатні створювати стрибки затримки від мілісекунд до секунд. Тому функціональна безпека (зупинка перед людиною) ПОВИННА залишатися на борту через локальні fail-safe LiDAR/PLC. Роль Wi-Fi — телеметрія парку, завдання WMS та висока доступність із перекриттям комірок, чистим спектром, резервуванням WLC/комутаторів і перевіреною реакцією на 3-секундну втрату зв’язку. Компроміс: наддетерміновані контури безпеки належать ліцензованим приватним 5G / промисловим детермінованим мережам або дротовим шинам.',
          difficulty: 'Principal'
        },
        {
          q: 'Які непомітні помилки з залізом чи RF знищують інсталяцію Wi-Fi у холодильній камері протягом 6 місяців?',
          a: 'B1-B2: Запечатане вологе повітря всередині коробки замерзає і закорочує AP, а мороз набагато швидше вбиває батареї сканерів. Senior Detail: Чотири головні помилки: (1) необігрівані споживчі корпуси, які накопичують конденсат при відкритті дверей із теплого приміщення (завжди замовляйте обігрівані корпуси з правильним клапаном/дренажем і термоконтролем); (2) монтаж AP прямо під струменем відтайки випарника, що призводить до товстого льоду; (3) відсутність гідроізоляції та крапельних петель на зовнішніх коаксіальних роз’ємах; (4) ігнорування повітряних завіс і товстих ізольованих стін на дверях камери, які ріжуть роумінг на порозі (ставте перехідні AP по обидва боки!).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: захист завдання на складське APoS та BoM спрямованих антен',
        objectives: [
          'Обґрунтувати бюджет APoS проти ризику переробок на конкретних статтях витрат',
          'Виявити 3 приховані точки відмови для холодильних камер / AGV у чорновому дизайні'
        ],
        steps: [
          'Запустіть змодельований калькулятор Python «обстеження проти переробки» з реалістичними місцевими ставками праці й підйомника.',
          'Намалюйте одну зону складу на 6 проходів, показавши шахове торцеве розміщення спрямованих патчів проти перехідних AP біля доків.',
          'Складіть 4-пунктове застереження «Припущення та безпека AGV у Wi-Fi» для підписання керівництвом.'
        ]
      }
    },
    {
      title: 'Obrona przemysłowego i magazynowego Wi-Fi: alejki kierunkowe, chłodnie, bezpieczeństwo AGV i budżety surveyów',
      designBrief:
        'Uzasadnij anteny kierunkowe patch w wysokim składowaniu vs błędy sufitowych omni, zaprojektuj fizykę kondensacji i baterii w -25 °C, wyznacz granice bezpieczeństwa AGV/AMR (Wi-Fi ≠ przycisk E-stop) oraz obronę budżetu na APoS.',
      overview:
        'Magazyny wysokiego składowania bezlitośnie weryfikują biurowe nawyki Wi-Fi. Montaż wewnętrznych anten omni na wysokości 12 metrów nad stalowymi regałami pełnymi płynów czy metalowych palet marnuje energię w dach, głodzi wózki na podłodze i zamienia każdą alejkę w kanion wielodrogowości oraz dynamicznego tłumienia (pusta alejka w poniedziałek vs pełna we wtorek). Rekruterzy sprawdzają, czy potrafisz obronić **fizykę anten kierunkowych**, **obudowy termiczne/NEMA**, **granice bezpiecznego zatrzymania AGV** i wyjaśnić, **dlaczego pominięcie AP-on-a-Stick (APoS) kosztuje później 3× więcej**.',
      keyConcepts: [
        {
          term: 'Kierunkowe alejki wysokiego składowania vs sufitowe omni AP',
          detail:
            'W alejkach o wysokości 8–14 m wewnętrzne omni wysyłają energię w górę i przenikają przez metalowe regały, dając słaby SNR na podłodze i duży CCI. Kierunkowe anteny patch na końcach alejek (skierowane wzdłuż korytarza) skupiają wiązkę w środku, ograniczają zakłócenia międzyalejkowe i ułatwiają serwis bez blokowania wózków — zweryfikuj dokładną szerokość wiązki i limity EIRP.'
        },
        {
          term: 'Inżynieria chłodni (-20 °C do -30 °C)',
          detail:
            'Standardowe biurowe AP ulegają awariom przez kondensację, kruche tworzywa i przekroczone normy temperatur. Chłodnie wymagają certyfikowanych przemysłowych AP lub ogrzewanych obudów IP66/IP67 (nigdy nie zamykaj wilgoci w środku!), zewnętrznych anten mrozoodpornych, montażu poza strefą nadmuchu odszraniania parowników oraz świadomości szybkiej utraty pojemności baterii skanerów.'
        },
        {
          term: 'Mobilność AGV/AMR i granica systemów bezpieczeństwa',
          detail:
            'Wi-Fi jest współdzielonym, nielicencjonowanym medium kolizyjnym — NIGDY nie traktuj go jako łącza bezpieczeństwa funkcjonalnego (SIL/PL E-stop). Roboty AGV/AMR muszą polegać na lokalnym LiDAR/zderzakach/PLC do bezpiecznego zatrzymania przy zaniku sieci, podczas gdy Wi-Fi zapewnia przewidywalny roaming o niskim jitterze (równe nakładanie, czyste pasmo 5/6 GHz, brak niespodziewanych skoków DFS).'
        }
      ],
      architectureDetails: [
        'Pułapka dynamicznego tłumienia towarem: magazyn zbadany na pusto może stracić 10–20+ dB przy przenikaniu między alejkami po zapełnieniu kartonami, paletami z wodą lub folią metalizowaną. Zawsze modeluj najgorszy wariant pełnego obłożenia (i weryfikuj APoS na wypełnionych regałach, nie gołym betonie).',
        'Trwałość mocowań i wibracje: maszty wózków widłowych uszkadzają nisko zawieszone AP; szyny suwnic luzują sztywne uchwyty. Określ osłony kątowe, stalowe prowadzenie przewodów oraz logistykę podnośnika nożycowego do RMA (montaż na ścianie na końcu alejki pozwala wymieniać AP bez zamykania roboczej alejki!).',
        'Warunek wstępny i ryzyko: ślepe włączenie kanałów DFS w magazynie blisko lotnisk, portów lub radarów pogodowych wywołuje 30-minutowe Channel Availability Check i nagłe ewakuacje radarowe zatrzymujące AGV oraz kompletację. Zawsze sprawdzaj lokalną historię radarów i zachowanie DFS podczas surveyu.',
        'Deterministyczne wycofanie: przetestuj najpierw jedną reprezentatywną alejkę (lub jeden dok/mroźnię) z docelowym AP, obudową i ustawieniem anten przed zatwierdzeniem okablowania całego obiektu; zachowaj bazowy plan kanałów/mocy i zdjęcia azymutów montażu, aby przywrócić przesunięte uchwyty dokładnie do pierwotnej pozycji.'
      ],
      cliTitles: [
        'Audyt profilu RF magazynu i anten zewnętrznych (Simulated)',
        'Porównanie budżetu APoS vs kosztu poprawek w Pythonie (Simulated)'
      ],
      expected:
        'Simulated evidence: CLI potwierdza prawidłowo zadeklarowany zysk anten zewnętrznych, zgodność z EIRP i historię ewakuacji DFS; przykładowy model budżetowy pokazuje, że koszt APoS stanowi ułamek ponownej mobilizacji podnośników, okablowania i przestojów kompletacji (Device tested: 0).',
      comparisonTable: {
        title: 'Obrona architektury anten i montażu w magazynie',
        headers: ['Typ strefy', 'Zalecane podejście', 'Unikaj antywzorca', 'Główne ryzyko'],
        rows: [
          ['Wąskie alejki wysokie (8–14 m)', 'Anteny kierunkowe patch na końcach alejek / naprzemiennie', 'Standardowe omni na suficie 12 m nad stalowymi regałami', 'Wyciek RF/CCI, słaby SNR na podłodze, trudny dostęp'],
          ['Otwarta strefa załadunku / doki', 'Półkierunkowe lub sufitowe omni z walidacją przy bramach', 'Ignorowanie metalowych bram i tłumienia naczep', 'Zaniki RF po podjechaniu ciężarówek pod rampy'],
          ['Chłodnia (-25 °C)', 'Ogrzewana obudowa IP66/67 lub przemysłowy AP + zawór odwadniający', 'Biurowy plastikowy AP w nieogrzewanej szczelnej skrzynce', 'Zwarcia od kondensacji, pęknięcia, utrata gwarancji'],
          ['Korytarze AGV / AMR', 'Czyste stałe nakładanie, analiza non-DFS, lokalny fail-safe LiDAR', 'Obietnica bezstratnego E-stop przez Wi-Fi', 'Nielicencjonowane zakłócenia i DFS zatrzymują flotę']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wi-Fi w magazynie działało bez zarzutu po starcie w lipcu, a w październiku się załamało bez zmian konfiguracji',
          causes: [
            'Regały zapełniły się do szczytu Q4 (kartony/płyny pochłaniające RF wzdłuż alejek) albo pod AP ustawiono nowe wyposażenie strefy doków.',
            'Tymczasowi podwykonawcy wnieśli hot-spoty MiFi/zakłócenia albo zmienił się firmware skanerów.'
          ],
          resolution: [
            'Porównaj powdrożeniowy spacer na pełnym obłożeniu z lipcową mapą bazową, przejrzyj analizator widma pod kątem zakłóceń spoza Wi-Fi i potwierdź, czy AP pozostały na oczekiwanej mocy/kanałach zamiast przejść na przeciążone lub DFS.'
          ]
        },
        {
          symptom: 'Co kilka dni 12 skanerów wózkowych zatrzymuje się w środku alejki mroźni, choć AP są Online na WLC',
          causes: [
            'Szron/lód na osłonie anteny albo awaria termostatu grzałki w obudowie chłodniczej.',
            'Wniknięcie wilgoci do złącza koncentrycznego N-type (brak uszczelnienia/pętli ociekowej) psujące VSWR albo spadek napięcia baterii skanera na mrozie.'
          ],
          resolution: [
            'Sprawdź fizycznie grzałkę/dren obudowy oraz uszczelnienie kabli koncentrycznych, zmierz RSSI zwrotny względem bazy dla każdego AP i zweryfikuj kondycję oraz procedurę rotacji/ogrzewania baterii skanerów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego odmówiłbyś powieszenia 60 standardowych biurowych omni AP na 12-metrowym suficie magazynu, nawet jeśli to o 30% tańsze?',
          a: 'B1-B2: Sufitowe omni sieją sygnałem pod dach i są zasłaniane przez wysokie metalowe regały, zostawiając martwe strefy na dole, gdzie pracują wózki. Senior Detail: W wysokim składowaniu (8–14 m) górne omni mają większe tłumienie skośne do skanerów, rozlewają energię między alejkami (podnosząc CCI) i zmuszają do zamykania roboczych alejek dla wysokich podnośników przy każdym RMA. Kierunkowe anteny patch na końcach alejek skupiają energię w korytarzu, dają stabilny SNR na poziomie wózka, ułatwiają naprzemienne użycie kanałów i serwis ze ścian/słupów. Kompromis: projekt kierunkowy jest droższy na starcie (uchwyty, anteny, strojenie) — przy częstej zmianie układu alejek bezpieczniejsze mogą być skierowane w dół anteny sufitowe.',
          difficulty: 'Senior'
        },
        {
          q: 'Dział zakupów chce pominąć AP-on-a-Stick (APoS) za 8 000 EUR i „zaufać predykcyjnemu modelowi Ekahau”. Jak odpowiesz?',
          a: 'B1-B2: Model komputerowy tylko zgaduje gęstość regałów i towarów; jeden żywy test na tyczce zapobiega kupieniu złych kabli i podwójnemu wynajmowi dźwigów. Senior Detail: Narzędzia predykcyjne nie przewidzą precyzyjnie zawartości palet (beczki z płynami vs zwoje stali vs pianka), odbić w blasze falistej, aktywności radarów ani ograniczeń montażu. Poprawka 15 źle umieszczonych punktów później oznacza nowe trasy Cat6, kolejną mobilizację podnośników, zmiany nocne i straty w kompletacji — łatwo 4–10× drożej niż APoS. Przedstaw APoS jako ubezpieczenie ryzyka z jasnym ROI uniknięcia jednego weekendu poprawek.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy możesz zagwarantować „99.999% bezpieczeństwa bezprzewodowego w czasie rzeczywistym” dla robotów AMR po Wi-Fi 6E?',
          a: 'B1-B2: Nie. Wi-Fi dzieli otwarte pasmo i prawnie nie może zastąpić wbudowanych czujników zatrzymania awaryjnego robota. Senior Detail: Firmowe Wi-Fi (nawet 6E/7) działa w widmie nielicencjonowanym w modelu rywalizacji CSMA/CA — zakłócenia zewnętrzne, błędy klientów czy zdarzenia DFS/zasilania wprowadzają skoki opóźnień od milisekund do sekund. Bezpieczeństwo funkcjonalne (hamowanie przed człowiekiem) MUSI zostać lokalnie na robocie poprzez fail-safe LiDAR/PLC. Rolą Wi-Fi jest telemetria floty, zlecenia WMS i wysoka dostępność — z równym nakładaniem, czystym pasmem, redundancją WLC/przełączników i przetestowaną reakcją na 3-sekundową przerwę. Kompromis: deterministyczne pętle bezpieczeństwa wymagają prywatnego 5G, sieci przemysłowych lub przewodowych magistrali.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie niepozorne błędy sprzętowe i RF niszczą instalację Wi-Fi w chłodni w ciągu 6 miesięcy?',
          a: 'B1-B2: Zamknięcie wilgotnego powietrza w skrzynce powoduje zamarzanie wody i zwarcie AP, a mróz niszczy baterie skanerów szybciej niż zakładano. Senior Detail: Cztery najczęstsze błędy: (1) nieogrzewane obudowy konsumenckie łapiące kondensat przy otwieraniu drzwi (zawsze ogrzewane obudowy z zaworem/drenem i termostatem); (2) montaż AP w strumieniu odszraniania parownika powodujący oblodzenie; (3) brak uszczelnienia i pętli ociekowych na złączach koncentrycznych; (4) zignorowanie kurtyn powietrznych i grubych izolowanych ścian w drzwiach chłodni, które ucinają roaming na progu (umieść przejściowe AP po obu stronach!).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: obrona planu APoS oraz BoM anten kierunkowych dla magazynu',
        objectives: [
          'Uzasadnij budżet APoS wobec ryzyka poprawek na konkretnych kosztach',
          'Wychwyć 3 ukryte punkty awarii chłodni/AGV w projekcie roboczym'
        ],
        steps: [
          'Uruchom symulowany kalkulator Python „survey vs poprawki” z lokalnymi stawkami dziennymi i kosztami podnośnika.',
          'Naszkicuj strefę magazynu z 6 alejkami pokazującą naprzemienne anteny patch na końcach vs przejściowe AP przy dokach.',
          'Napisz 4-punktową sekcję „Założenia i ograniczenia bezpieczeństwa AGV w Wi-Fi” do podpisu zarządu.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. wifi-int-wifi6e-7-business-case
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-wifi6e-7-business-case',
    {
      title: 'Захист бізнес-кейсу Wi-Fi 6E/7: ROI оновлення, ліміти EU 6 GHz LPI та витрати на комутатори mGig/PoE',
      designBrief:
        'Представте чесний, готовий для CFO бізнес-кейс порівняння Wi-Fi 6E та Wi-Fi 7 з урахуванням ліміту EU 480 MHz LPI (ETSI EN 303 687), відставання оновлення клієнтських пристроїв, обов’язкового WPA3/PMF та прихованих витрат на комутатори доступу mGig + PoE++ (802.3bt) + кабель Cat6A.',
      overview:
        'Вендори продають «мультигігабітні 320 MHz швидкості Wi-Fi 7», які рідко з’являються в європейському офісі, обмеженому **480 MHz нижнього діапазону 6 GHz LPI (5945–6425 MHz — лише один неперекривний канал 320 MHz!)** із переважно ноутбуками Wi-Fi 6 і портами 1G PoE+. Архітектори рівня Principal завойовують довіру керівництва, відділяючи **реальні операційні переваги (чистий спектр 6 GHz, меншу затримку, стійкість MLO, 7–10-річний цикл заліза)** від маркетингового шуму — і заздалегідь показуючи **прихований CapEx комутаторів, PoE++ та кабелювання**.',
      keyConcepts: [
        {
          term: 'Реалії спектра 6 GHz у ЄС проти США (ETSI EN 303 687)',
          detail:
            'У Європі за ETSI EN 303 687 / EU 2021/1067 неліцензований 6 GHz охоплює 5945–6425 MHz (~480 MHz: до 24×20, 12×40, 6×80, 3×160 або лише 1×320 MHz канал) за правилами LPI/VLP (заборона LPI на вулиці, без американського AFC Standard Power наразі). Проєктування під 320 MHz у щільних кампусах ЄС знищує повторне використання каналів.'
        },
        {
          term: 'Практична різниця Wi-Fi 6E проти Wi-Fi 7 в Enterprise',
          detail:
            'Wi-Fi 7 (802.11be) додає 320 MHz, 4096-QAM (потребує дуже високого SNR, здебільшого біля самої AP), Preamble Puncturing та Multi-Link Operation (MLO). Корпоративна цінність іде насамперед від **затримки й надійності MLO**, **puncturing**, **довшого горизонту підтримки нових AP** і **запасу на майбутнє** — а НЕ пікових маркетингових цифр.'
        },
        {
          term: 'Прихований дротовий CapEx оновлення (mGig + PoE++ + кабель)',
          detail:
            'Тридіапазонні AP Wi-Fi 6E/7 часто споживають >30 W (802.3bt Class 5/6) для повних радіоланцюгів/USB/IoT і видають >1 Gbps на uplink. Якщо в комутаційних шафах лише світчі 1G 802.3at або старий Cat5e, головну частку бюджету оновлення становлять комутатори, ДБЖ і кабелювання — а не самі SKU точок доступу!'
        }
      ],
      architectureDetails: [
        'Обмеження екосистемою клієнтів: заміна AP НЕ оновлює ноутбуки чи складські сканери за одну ніч. Порахуйте, який % пристроїв реально підтримує 6 GHz (Wi-Fi 6E/7) сьогодні проти наступних 3–5 років, перш ніж обіцяти миттєве розвантаження ефіру.',
        'Поетапна стратегія бюджету комутаторів: коли бюджет не дозволяє замінити всі світчі кампусу одразу, віддайте пріоритет mGig/802.3bt у шафах для щільних аудиторій/офісів/R&D-лабів, і перевірте, чи працюють цільові Wi-Fi 7 AP на наявних портах 1G 802.3at у **режимі зниженої потужності** (звіряйте даташит — можливе зменшення ланцюгів, вимкнення USB або навіть 6 GHz!).',
        'Передумова та ризик: глобальне ввімкнення функцій 802.11be / 6 GHz на Catalyst 9800 (IOS-XE 17.15/17.18+) викликає скидання радіо на сумісних AP та вимагає відповідності WPA3/PMF; перевірте сумісність суплікантів ОС клієнтів (старі драйвери Windows/macOS/Android можуть погано шукати 6 GHz або падати з MLO).',
        'Детермінований відкат: розгорніть AP Wi-Fi 7 спочатку на одному пілотному поверсі з 6 GHz + MLO, ізольованими на тестовому SSID/Policy Profile; збережіть можливість вимкнути 802.11be/MLO на рівні RF/Policy профілю без фізичної заміни AP у разі багів прошивки клієнтів.'
      ],
      cliTitles: [
        'Калькулятор Python для повторного використання каналів EU 6 GHz і бюджету живлення світчів (Simulated)',
        'Аудит зниження потужності PoE та статусу 6 GHz на Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: розрахунок EU 6 GHz показує, чому 320 MHz залишає лише 1 канал (проти 6×80 MHz чи 12×40 MHz); ілюстративний BoM демонструє, що світчі mGig/PoE++ і кабель часто складають 30–50% повного CapEx оновлення; CLI C9800 виявляє деградовані режими PoE (Device tested: 0).',
      comparisonTable: {
        title: 'Wi-Fi 6 проти Wi-Fi 6E проти Wi-Fi 7 — таблиця рішень для керівництва',
        headers: ['Критерій', 'Wi-Fi 6 (5 GHz)', 'Wi-Fi 6E (6 GHz LPI)', 'Wi-Fi 7 (802.11be)'],
        rows: [
          ['Доданий спектр', 'Лише 2.4 + 5 GHz', 'Додає чистий 6 GHz (EU: 480 MHz LPI)', 'Той самий спектр + 320 MHz / Puncturing / MLO'],
          ['Реалістична ширина в ЄС', '20 / 40 MHz (щільно)', 'Практично 40 / 80 MHz', '40 / 80 MHz (320 MHz лише ізольовані лаби)'],
          ['Вимога безпеки', 'WPA2 або WPA3', 'Обов’язкові WPA3 + PMF у 6 GHz', 'Обов’язкові WPA3 + PMF у 6 GHz'],
          ['Тиск на PoE / Uplink', 'Зазвичай 802.3at / 1G', 'Часто 802.3bt + 2.5/5G mGig', 'Типово 802.3bt + 2.5/5/10G mGig'],
          ['Найкращий вибір сьогодні', 'Бюджетні склади/IoT зі старим парком', 'Економія, якщо розрив ціни з Wi-Fi 7 великий', 'Стандарт на 7–10 років для нового greenfield / HQ']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівник запитує: «Ми купили 100 AP Wi-Fi 7, чому користувачі досі сидять на 5 GHz із 400 Mbps замість мультигігабітного 6 GHz?»',
          causes: [
            '80% корпоративних ноутбуків досі старі моделі Wi-Fi 5/6 без радіо 6 GHz.',
            'Порти комутаторів залишилися 1G 802.3at, що душить uplink або вимикає радіоланцюги, або на SSID немає обов’язкового WPA3/PMF.'
          ],
          resolution: [
            'Виміряйте реальний розподіл можливостей клієнтів (% `802.11ax 6E` / `be`), перевірте узгоджений клас PoE на кожному порту світча, підтвердіть анонси 6 GHz RNR + налаштування WPA3/PMF і перегляньте очікування ROI під графік оновлення клієнтів.'
          ]
        },
        {
          symptom: 'Кілька ноутбуків непередбачувано відпадають після ввімкнення Wi-Fi 7 / MLO на пілотному поверсі',
          causes: [
            'Ранні баги драйверів Wi-Fi 7 NIC під час переходів між лінками MLO або узгодження WPA3/GCMP-256.'
          ],
          resolution: [
            'Вимкніть MLO на ураженому Policy/SSID профілі (або локалізуйте на канарейковому SSID), зафіксуйте версію драйвера NIC і збірку прошивки та розгорніть перевірені драйвери через MDM перед розширенням пілоту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Ваш CFO запитує: «Навіщо платити на 40% більше за Wi-Fi 7 замість Wi-Fi 6E, якщо наш інтернет-канал лише 1 Gbps?»',
          a: 'B1-B2: Wi-Fi 7 — це не лише швидше завантаження з інтернету; він дає чистіший ефір, менші затримки для відеодзвінків і довше служить до наступної заміни. Senior Detail: Прив’яжіть ROI до життєвого циклу й реалій LAN, а не швидкості WAN: (1) AP працюють 7–10 років, тому старіше покоління раніше потрапить під EoS/припинення підтримки ПЗ; (2) MLO та preamble puncturing у Wi-Fi 7 орієнтовані на стабільність затримки й стійкість у щільних залах, а не просто пікові мегабіти; (3) чесно визнайте, що пікових 320 MHz НЕ буде в офісах ЄС (480 MHz LPI = 1 канал) і поверх 1G світчів. Компроміс: якщо склад наступні 5 років ганяє лише 5 GHz сканери, а бюджет обмежений, Wi-Fi 6/6E може перемогти за TCO — обирайте під архетип майданчика!',
          difficulty: 'Senior'
        },
        {
          q: 'Які приховані інфраструктурні витрати регулярно руйнують бюджет оновлення Wi-Fi, погоджений лише під SKU точок доступу?',
          a: 'B1-B2: Нові AP потребують більше електрики й швидших портів комутаторів — часто доводиться міняти самі світчі, батареї ДБЖ і кабелі у стінах. Senior Detail: Чотири забуті рядки бюджету: (1) комутатори доступу mGig (2.5/5G) + PoE++ (802.3bt) і потужніші блоки живлення; (2) автономність і охолодження ДБЖ у шафах IDF зі зростанням навантаження PoE; (3) перепрокладання старого Cat5e/трас >90 m для надійного mGig; (4) оренда підйомників, нічні зміни, дозволи на роботу за фальшстелею та предиктивні + післямонтажні обстеження. Показати це на Фазі 0 означає зберегти довіру керівництва.',
          difficulty: 'Senior'
        },
        {
          q: 'Як регулювання EU 6 GHz LPI (ETSI EN 303 687) змінює ваш вибір ширини каналу порівняно з кампусом у США?',
          a: 'B1-B2: Європа дає менше половини тих каналів 6 GHz, що мають США, і дозволяє їх лише в приміщеннях із нижчою потужністю. Senior Detail: Американський FCC відкриває 1 200 MHz (5925–7125 MHz), включно зі Standard Power на вулиці через AFC; європейський ETSI EN 303 687 охоплює 5945–6425 MHz (~480 MHz) суворо як LPI усередині / VLP (без вуличних LPI AP). Тому в щільних кампусах ЄС 320 MHz лишає ОДИН канал — непридатний для багаторазового використання. Навіть 160 MHz дає лише 3 канали. Стандартизуйте щільні офіси ЄС на 40 MHz або 80 MHz (6 каналів) залежно від щільності AP і шуму, резервуючи 160 MHz для ізольованих лабораторій. Компроміс: вуличні доки в ЄС лишаються на 5 GHz (за вуличними правилами) до оновлення регулювання верхніх 6 GHz.',
          difficulty: 'Principal'
        },
        {
          q: 'Наявні світчі 1G PoE+ (802.3at) не можна замінити до наступного фінансового року. Ви призупините впровадження AP Wi-Fi 7 чи продовжите?',
          a: 'B1-B2: Ми можемо ставити AP уже зараз ЛИШЕ якщо офіційний даташит виробника доводить, що вони стабільно працюють на меншій потужності без шкоди для покриття — інакше чекаємо або спершу міняємо світчі. Senior Detail: Перевірте точну матрицю живлення виробника (наприклад, Cisco Catalyst CW917x / Aruba 730 Series) під 802.3at проти одного/подвійного 802.3bt: деякі AP ріжуть потоки (4×4 -> 2×2), вимикають USB/IoT або повністю деактивують 6 GHz на 802.3af/at! Якщо 802.3at зберігає всі потрібні радіо на нижчій піковій швидкості, розгортайте поетапно зараз і міняйте світчі наступного року; якщо 6 GHz вимикається, спершу замініть mGig-комутатори у критичних IDF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 1-сторінковий бриф для CFO про оновлення Wi-Fi 6E проти Wi-Fi 7 у ЄС',
        objectives: [
          'Показати повний BoM разом зі світчами mGig/PoE++ і роботами обстеження',
          'Обґрунтувати план каналів 40/80 MHz для EU 6 GHz LPI'
        ],
        steps: [
          'Запустіть змодельований скрипт розподілу каналів ЄС і CapEx та обчисліть % бюджету, що припадає на не-AP інфраструктуру.',
          'Розподіліть 3 типи майданчиків (щільний HQ, регіональна філія продажів, сталевий склад) між Wi-Fi 7, Wi-Fi 6E або відкладенням.',
          'Перелічіть 3 передумови перед глобальним увімкненням 802.11be (прошивки, WPA3/PMF, пілот драйверів клієнтів).'
        ]
      }
    },
    {
      title: 'Obrona uzasadnienia biznesowego Wi-Fi 6E/7: ROI wymiany, limity EU 6 GHz LPI i koszty switchy mGig/PoE',
      designBrief:
        'Przedstaw uczciwy, gotowy dla CFO przypadek biznesowy Wi-Fi 6E vs Wi-Fi 7 uwzględniający limit EU 480 MHz LPI (ETSI EN 303 687), opóźnioną wymianę urządzeń końcowych, obowiązkowe WPA3/PMF oraz ukryte koszty switchy dostępowych mGig + PoE++ (802.3bt) + okablowania Cat6A.',
      overview:
        'Producenci zachwalają „wielogigabitowe prędkości 320 MHz w Wi-Fi 7”, które rzadko materializują się w europejskim biurze ograniczonym do **480 MHz dolnego pasma 6 GHz LPI (5945–6425 MHz — tylko jeden nienakładający się kanał 320 MHz!)** z laptopami Wi-Fi 6 i portami 1G PoE+. Architekci Principal zdobywają zaufanie zarządu, oddzielając **realne korzyści operacyjne (czyste 6 GHz, niższe opóźnienie, odporność MLO, 7–10-letni cykl życia sprzętu)** od marketingu — oraz z góry pokazując **ukryty CapEx switchy, PoE++ i okablowania**.',
      keyConcepts: [
        {
          term: 'Rzeczywistość widma 6 GHz w UE vs USA (ETSI EN 303 687)',
          detail:
            'W Europie zgodnie z ETSI EN 303 687 / EU 2021/1067 nielicencjonowane 6 GHz obejmuje 5945–6425 MHz (~480 MHz: do 24×20, 12×40, 6×80, 3×160 albo zaledwie 1×320 MHz) w reżimie LPI/VLP (bez LPI na zewnątrz i bez amerykańskiego AFC Standard Power). Planowanie pod 320 MHz w gęstych kampusach UE niszczy ponowne użycie kanałów.'
        },
        {
          term: 'Praktyczna różnica Wi-Fi 6E vs Wi-Fi 7 w Enterprise',
          detail:
            'Wi-Fi 7 (802.11be) wprowadza 320 MHz, 4096-QAM (wymaga bardzo wysokiego SNR blisko AP), Preamble Puncturing i Multi-Link Operation (MLO). Realna wartość biznesowa wynika głównie z **opóźnień i niezawodności MLO**, **puncturing**, **dłuższego horyzontu wsparcia** oraz **zapasu na przyszłość** — NIE ze szczytowych slajdów marketingowych.'
        },
        {
          term: 'Ukryty przewodowy CapEx wymiany (mGig + PoE++ + okablowanie)',
          detail:
            'Trójzakresowe AP Wi-Fi 6E/7 często pobierają >30 W (802.3bt Class 5/6) dla pełnych łańcuchów radiowych/USB/IoT i generują >1 Gbps na uplinku. Jeśli w szafach IDF są tylko switche 1G 802.3at albo stare Cat5e, całkowity CapEx wymiany dominują switche, UPS i okablowanie — a nie same SKU punktów dostępowych!'
        }
      ],
      architectureDetails: [
        'Bariera ekosystemu klientów: wymiana AP NIE wymienia z dnia na dzień laptopów ani skanerów magazynowych. Policz, jaki % urządzeń rzeczywiście wspiera 6 GHz (Wi-Fi 6E/7) dziś vs w perspektywie 3–5 lat, zanim obiecasz natychmiastowe odciążenie sieci.',
        'Etapowa strategia budżetu switchy: jeśli budżet nie pozwala od razu wymienić wszystkich przełączników, priorytetyzuj mGig/802.3bt dla sal konferencyjnych/biur o dużej gęstości/labów R&D i sprawdź w karcie katalogowej, czy docelowe AP Wi-Fi 7 działają na 1G 802.3at w **trybie ograniczonej mocy** (możliwa redukcja strumieni, brak USB lub wyłączenie 6 GHz!).',
        'Warunek wstępny i ryzyko: globalne włączenie 802.11be / 6 GHz na Catalyst 9800 (IOS-XE 17.15/17.18+) resetuje radia na obsługiwanych AP i wymusza WPA3/PMF; zweryfikuj sterowniki klientów (starsze Windows/macOS/Android mogą źle skanować 6 GHz lub zawieszać się przy MLO).',
        'Deterministyczne wycofanie: wdróż AP Wi-Fi 7 najpierw na jednym piętrze pilotażowym z 6 GHz + MLO wydzielonym na testowym SSID/Policy Profile; zachowaj możliwość wyłączenia 802.11be/MLO w profilu bez wymiany fizycznej AP, gdyby pojawiły się błędy sterowników.'
      ],
      cliTitles: [
        'Estymator Python dla ponownego użycia kanałów EU 6 GHz i budżetu switchy (Simulated)',
        'Audyt ograniczonego PoE i statusu 6 GHz na Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: obliczenia EU 6 GHz pokazują, dlaczego 320 MHz zostawia zaledwie 1 kanał (vs 6×80 MHz lub 12×40 MHz); przykładowy BoM ujawnia, że switche mGig/PoE++ i okablowanie często stanowią 30–50% całego CapEx; CLI C9800 wykrywa zdegradowane tryby zasilania PoE (Device tested: 0).',
      comparisonTable: {
        title: 'Wi-Fi 6 vs Wi-Fi 6E vs Wi-Fi 7 — tabela decyzyjna dla zarządu',
        headers: ['Kryterium', 'Wi-Fi 6 (5 GHz)', 'Wi-Fi 6E (6 GHz LPI)', 'Wi-Fi 7 (802.11be)'],
        rows: [
          ['Dodane pasmo', 'Tylko 2.4 + 5 GHz', 'Dodaje czyste 6 GHz (EU: 480 MHz LPI)', 'To samo widmo + 320 MHz / Puncturing / MLO'],
          ['Realna szerokość w UE', '20 / 40 MHz (gęsto)', 'Praktycznie 40 / 80 MHz', '40 / 80 MHz (320 MHz tylko izolowane laby)'],
          ['Wymóg bezpieczeństwa', 'WPA2 lub WPA3', 'Obowiązkowe WPA3 + PMF na 6 GHz', 'Obowiązkowe WPA3 + PMF na 6 GHz'],
          ['Nacisk na PoE / Uplink', 'Zwykle 802.3at / 1G', 'Często 802.3bt + 2.5/5G mGig', 'Typowo 802.3bt + 2.5/5/10G mGig'],
          ['Najlepszy wybór dziś', 'Budżetowe magazyny/IoT legacy', 'Opłacalny wybór przy dużej różnicy ceny do 7', 'Domyślny na 7–10 lat dla nowych biur / HQ']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Członek zarządu pyta: „Kupiliśmy 100 AP Wi-Fi 7, czemu użytkownicy dalej siedzą na 5 GHz przy 400 Mbps zamiast wielogigabitowego 6 GHz?”',
          causes: [
            '80% firmowych laptopów to wciąż starsze modele Wi-Fi 5/6 bez radia 6 GHz.',
            'Porty switchy zostały na 1G 802.3at, ograniczając uplink lub wyłączając łańcuchy radiowe, albo SSID nie ma obowiązkowego WPA3/PMF.'
          ],
          resolution: [
            'Zmierz realny udział możliwości klientów (% `802.11ax 6E` / `be`), sprawdź wynegocjowaną klasę PoE na portach switchy, potwierdź rozgłaszanie RNR + WPA3/PMF i dostosuj oczekiwania ROI do harmonogramu wymiany laptopów.'
          ]
        },
        {
          symptom: 'Część laptopów rozłącza się losowo po włączeniu Wi-Fi 7 / MLO na piętrze pilotażowym',
          causes: [
            'Wczesne błędy sterowników kart Wi-Fi 7 podczas przełączania łączy MLO lub negocjacji WPA3/GCMP-256.'
          ],
          resolution: [
            'Wyłącz MLO w dotkniętym profilu Policy/SSID (lub ogranicz do kanarkowego SSID), zapisz wersję sterownika NIC i firmware oraz wdróż zweryfikowane sterowniki przez MDM przed rozszerzeniem rolloutu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Twój CFO pyta: „Dlaczego płacić 40% więcej za Wi-Fi 7 zamiast Wi-Fi 6E, skoro nasze łącze internetowe ma tylko 1 Gbps?”',
          a: 'B1-B2: Wi-Fi 7 to nie tylko szybsze pobieranie z internetu — daje czystsze powietrze, mniejsze opóźnienia na wideokonferencjach i dłużej służy przed kolejną wymianą. Senior Detail: Oprzyj ROI na cyklu życia i sieci LAN zamiast przepustowości WAN: (1) AP wiszą 7–10 lat, więc starsza generacja szybciej osiągnie EoS; (2) MLO i preamble puncturing w Wi-Fi 7 celują w stabilność opóźnień i odporność w gęstych salach; (3) uczciwie powiedz, że szczytowe 320 MHz NIE wystąpią w biurach UE (480 MHz LPI = 1 kanał) ani na switchach 1G. Kompromis: jeśli magazyn przez kolejne 5 lat używa wyłącznie skanerów 5 GHz przy ciasnym budżecie, Wi-Fi 6/6E może wygrać pod względem TCO — dobieraj per archetyp obiektu!',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ukryte koszty infrastruktury rutynowo rozwalają budżet wymiany Wi-Fi zatwierdzony wyłącznie pod SKU punktów dostępowych?',
          a: 'B1-B2: Nowe AP wymagają więcej prądu i szybszych portów — często trzeba wymienić też switche, baterie UPS i kable w ścianach. Senior Detail: Cztery zapomniane pozycje: (1) switche dostępowe mGig (2.5/5G) + PoE++ (802.3bt) oraz mocniejsze zasilacze; (2) czas podtrzymania i chłodzenie UPS w szafach IDF po wzroście poboru PoE; (3) wymiana starego Cat5e / tras >90 m pod stabilny mGig; (4) wynajem podnośników, praca nocna, pozwolenia na sufit podwieszany oraz surveye predykcyjne i powdrożeniowe. Ujawnienie ich w Fazie 0 buduje wiarygodność.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak regulacja EU 6 GHz LPI (ETSI EN 303 687) zmienia Twój plan szerokości kanałów względem kampusu w USA?',
          a: 'B1-B2: Europa daje mniej niż połowę kanałów 6 GHz dostępnych w USA i ogranicza je do wnętrz budynków z niższą mocą. Senior Detail: Amerykański FCC otwiera 1 200 MHz (5925–7125 MHz) wraz z zewnętrznym Standard Power przez AFC; europejski ETSI EN 303 687 obejmuje 5945–6425 MHz (~480 MHz) wyłącznie jako LPI wewnątrz / VLP (brak zewnętrznych LPI AP). Dlatego w gęstych biurach UE 320 MHz zostawia JEDEN kanał — bezużyteczny do wielokrotnego użycia. Nawet 160 MHz daje tylko 3 kanały. Standaryzuj gęste kampusy UE na 40 MHz lub 80 MHz (6 kanałów), zostawiając 160 MHz dla izolowanych laboratoriów. Kompromis: zewnętrzne doki w UE zostają na 5 GHz do czasu zmian regulacyjnych dla górnego 6 GHz.',
          difficulty: 'Principal'
        },
        {
          q: 'Istniejące switche 1G PoE+ (802.3at) można wymienić dopiero w przyszłym roku budżetowym. Wstrzymujesz rollout AP Wi-Fi 7 czy idziesz dalej?',
          a: 'B1-B2: Możemy wdrożyć AP teraz TYLKO jeśli oficjalna karta katalogowa potwierdzi stabilną pracę na niższej mocy bez utraty zasięgu — inaczej czekamy albo najpierw wymieniamy switche. Senior Detail: Sprawdź dokładną macierz zasilania producenta (np. Cisco Catalyst CW917x / Aruba 730 Series) dla 802.3at vs pojedynczego/podwójnego 802.3bt: niektóre AP obniżają strumienie (4×4 -> 2×2), wyłączają USB/IoT albo całkowicie deaktywują 6 GHz na 802.3af/at! Jeśli 802.3at zachowuje wszystkie potrzebne radia przy niższej prędkości szczytowej, wdrażaj etapami; jeśli ucina 6 GHz, wymień najpierw switche mGig w krytycznych IDF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 1-stronicowy brief dla CFO porównujący wymianę Wi-Fi 6E vs Wi-Fi 7 w UE',
        objectives: [
          'Ujawnij pełny BoM wraz ze switchami mGig/PoE++ i kosztem surveyów',
          'Uzasadnij plan kanałów 40/80 MHz dla EU 6 GHz LPI'
        ],
        steps: [
          'Uruchom symulowany skrypt kanałów UE i CapEx oraz oblicz % budżetu przypadający na infrastrukturę poza AP.',
          'Przypisz 3 typy obiektów (gęste HQ, regionalny oddział handlowy, stalowy magazyn) do Wi-Fi 7, Wi-Fi 6E lub odłożenia w czasie.',
          'Wypisz 3 warunki wstępne przed globalnym włączeniem 802.11be (firmware, WPA3/PMF, pilotaż sterowników klientów).'
        ]
      }
    }
  );

  // =========================================================================
  // 8. wifi-int-cisco-aruba-migration-defense
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-cisco-aruba-migration-defense',
    {
      title: 'Захист міграції Cisco → Aruba на 2 000 AP: співіснування, відсутність безшовного роумінгу та тригери відкату',
      designBrief:
        'Захистіть поетапну міграцію 2 000 AP із Cisco Catalyst 9800 на HPE Aruba Networking AOS-10/Central: поясніть, чому міжвендорний безшовний роумінг 11r/OKC НЕ існує, керуйте співіснуванням RF/WIPS і задайте жорсткі тригери відкату go/no-go.',
      overview:
        'Керівники часто припускають, що можна міняти AP «по одному проходу без жодних обривів зі збереженням того самого SSID». Архітектор Principal одразу заперечує фактами протоколу: **між Cisco Catalyst 9800 та Aruba AOS-10 НЕ існує безшовного міжвендорного роумінгу L2/L3** (окремі кеші PMK, площини тунелювання, домени RRM/AirMatch та ієрархії ключів FT). Чиста міграція 2 000 AP ізолює **хвилі перемикання за RF-межами (будівля/поверх/зона фаєрвола)**, вимикає хибні тривоги стримування rogue під час співіснування та застосовує **об’єктивні тригери відкату до 05:00 перед початком ранкової зміни**.',
      keyConcepts: [
        {
          term: 'Реальність відсутності міжвендорного швидкого роумінгу',
          detail:
            'Навіть за ідентичних назви SSID, VLAN і сервера RADIUS/ISE клієнт, переходячи між AP Cisco та AP Aruba, виконує повне відключення/переасоціацію + нове рукостискання EAP/4-way (або оновлення IP L3 за іншого анкорингу). Ніколи не діліть один суцільний відкритий поверх чи VoIP-коридор навпіл між Cisco й Aruba, якщо цього можна уникнути.'
        },
        {
          term: 'Дисципліна співіснування RF і WIPS',
          detail:
            'Робота старих Cisco AP поруч із новими Aruba AP подвоює кількість beacon-кадрів, службовий трафік і CCI — а **взаємне Rogue Containment (підроблені deauth) здатне випадково покласти AP нового вендора!** На перехідний період переведіть обидва вендори в режим лише сповіщень/білих списків і розведіть плани каналів там, де паралельний запуск неминучий.'
        },
        {
          term: 'Жорстка хвиля перемикання та підготовка портів комутатора',
          detail:
            'Заздалегідь підготуйте Aruba AP, групи AOS-10/Central, VLAN trunk, записи ISE NAD і пули DHCP. Перемикайте всю RF-ізольовану межу (цілу будівлю, крило або незалежний поверх) за одне нічне вікно, чисто вимикайте старі Cisco AP, щоб ефір був чистим, і залишайте старі кабелі/бірки на місці до завершення гіперопіки.'
        }
      ],
      architectureDetails: [
        'Паритет політик ISE / RADIUS: переконайтеся, що атрибути вендорів (VSA) чітко розділені — Cisco використовує `Cisco-AVPair` / назви ACL AireOS-C9800, а Aruba — `Aruba-User-Role` / Downloadable User Roles (DUR). Побудуйте паралельні правила авторизації за групами NAD, щоб старі хвилі Cisco залишалися недоторканими, а мігровані хвилі Aruba отримували точний паритет ролей.',
        'Двовендорне розділення спектра: під час коротких вікон перекриття в межах одного заводу (наприклад, Корпус A = Aruba, Корпус B = Cisco, з’єднані коридором) зафіксуйте Cisco RRM/DCA і Aruba AirMatch на різних тимчасових підмножинах каналів або зменште перекриття в коридорі, вимкнувши автоматичне Rogue Containment (`auto-contain` OFF!) проти корпоративних SSID/BSSID.',
        'Передумова та ризик: НІКОЛИ не міняйте одночасно ядро комутації/фаєрволи ТА вендора Wi-Fi в одну ніч на критичному заводі. Тримайте L2/L3 VLAN, DHCP, DNS і політики фаєрвола незмінними під час перемикання AP, щоб будь-яка регресія однозначно ізолювалася до міграції WLAN.',
        'Детермінований відкат: визначте кількісні критерії скасування ДО початку нічного вікна (наприклад, збої auth >2%, тайм-аути сканерів ERP >3× від бази, збої DHCP >1% або критична зупинка лінії без рішення за T-60 хв до ранкової зміни). Тримайте старі Cisco AP промаркованими, прив’язаними до ID портів і готовими на тегах C9800 для швидкого повернення PoE/фізичного патчингу.'
      ],
      cliTitles: [
        'Перевірка готовності мультисайтової хвилі до перемикання (Python Audit — Simulated)',
        'Знімок стримування rogue та базової лінії відкату старого Cisco C9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: скрипт гейтів міграції автоматично блокує старт (`NO-GO`), якщо `pilot_scanner_walk_passed` дорівнює false; знімок C9800 зберігає прив’язки AP→тег/CDP і підтверджує вимкнене автоматичне стримування rogue перед двовендорним співіснуванням (Device tested: 0).',
      comparisonTable: {
        title: 'Порівняння стратегій перемикання Cisco → Aruba (2 000 AP)',
        headers: ['Стратегія', 'Міжвендорний роумінг', 'Ризик RF / WIPS', 'Вердикт Principal'],
        rows: [
          ['Заміна 1-в-1 посеред живого коридору', 'Зламаний (повний drop переавтентифікації)', 'Високий (подвійний CCI + тригери rogue)', 'Відхилити, крім ізольованих аварійних лабів'],
          ['Паралельна робота обох на одній стелі', 'Зламаний (клієнти стрибають туди-сюди)', 'Дуже високий (подвійні beacons + боротьба потужностей)', 'Відхилити, хіба що тимчасовий прихований тест-SSID'],
          ['RF-ізольований поверх / будівля', 'Обмежений сходами/дверним прорізом', 'Низький (чиста моновендорна зона)', 'Рекомендований стандарт для 2 000 AP'],
          ['Big-Bang за одну ніч (усі 2 000 AP)', 'Відсутній (усе замінено)', 'Низьке співіснування, екстремальний радіус ураження', 'Відхилити — невідновний ризик відкату']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час пілоту в будівлі A нові AP Aruba періодично скидають клієнтів підробленими кадрами деавтентифікації',
          causes: [
            'Сусідній WLC Cisco в будівлі B усе ще має ввімкнений агресивний Rogue Auto-Containment і позначає нові BSSID Aruba з корпоративним SSID як «злих двійників».'
          ],
          resolution: [
            'Негайно перевірте класифікацію rogue і вимкніть auto-contain (або додайте виняток для BSSID/OUI/SSID нового вендора) на старих WLC Cisco ДО монтажу хвилі AP; перевірте законність активного стримування у вашій країні!'
          ]
        },
        {
          symptom: 'Корпоративні ноутбуки підключаються до мігрованих AP Aruba, але потрапляють у Guest VLAN або втрачають доступ до внутрішніх ERP-серверів',
          causes: [
            'Профіль авторизації ISE досі повертає `Cisco-AVPair` / назви ACL Airespace замість `Aruba-User-Role` / DUR, падаючи на резервну/типову роль.'
          ],
          resolution: [
            'Перегляньте ISE Live Logs на точний збіг профілю NAD та атрибутів RADIUS Access-Accept, повернутих AP/шлюзу Aruba; виправте прив’язку групи NAD і переконайтеся, що синтаксис ролі/ACL Aruba відповідає початковій політиці.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Спонсор програми каже: «Замініть половину Cisco AP у будівлі 1 на вихідних і залиште той самий SSID — хай користувачі безшовно переходять між Cisco та Aruba». Що ви відповісте?',
          a: 'B1-B2: Я маю чесно сказати на старті: два різні вендори Wi-Fi не можуть безшовно передати живий дзвінок або сесію сканера, навіть за однакової назви мережі. Senior Detail: Безшовний швидкий роумінг вимагає спільних ієрархій ключів PMK/FT, синхронізованих списків сусідів і єдиного домену керування/тунелювання — нічого з цього не існує між Catalyst 9800 і Aruba AOS-10. Клієнти на межі вендорів проходять повне відключення/переавтентифікацію (ризикуючи обривом VoIP/ERP). Два вендори поруч також подвоюють накладні витрати beacon і провокують rogue containment. Замість цього перемикайте **RF-ізольовану межу** (весь поверх або будівлю) за хвилю та одразу вимикайте старі AP. Компроміс: ніч цілої будівлі потребує більше монтажників, зате рятує від тижнів скарг на «загадкові обриви роумінгу».',
          difficulty: 'Senior'
        },
        {
          q: 'Які точні перевірки паритету в Cisco ISE мають пройти ДО міграції першої хвилі з 50 майданчиків із Cisco на Aruba?',
          a: 'B1-B2: І старе обладнання Cisco, і нове Aruba мають автоматично видавати користувачам ті самі права доступу й VLAN — інакше люди підключаться і впруться в стіну. Senior Detail: Перевірте п’ять рівнів паритету: (1) профіль пристрою NAD і спільні секрети RADIUS для кожної підмережі Aruba Gateway/AP; (2) переклад атрибутів авторизації (`Airespace-ACL`/`Cisco-AVPair` -> `Aruba-User-Role`/DUR/VLAN); (3) роботу CoA (Change of Authorization, UDP 3799); (4) accounting і проміжні оновлення для видимості posture/ліцензій; (5) сумісність гостьового CWA/redirect ACL. Перевірте всі 5 на непродакшн-хвилі з реальними типами клієнтів (ноутбук, VoIP-телефон, складський сканер).',
          difficulty: 'Senior'
        },
        {
          q: 'Спроєктуйте критерії відкату Go/No-Go для міграції заводу на 120 AP із суботи 22:00 до неділі 05:00 перед зміною в понеділок о 06:00.',
          a: 'B1-B2: Ми ставимо чіткі числа «пройшло/не пройшло» і жорсткий будильник ще до початку робіт — якщо о 03:30 не зелено, відкочуємось, щоб ранкова зміна почалася вчасно. Senior Detail: Кількісні гейти: ≥99% AP Online із правильними каналами/потужністю; успішність 802.1X ≥98% на ноутбуках, сканерах і VoIP; нуль недозволених падінь у резервні VLAN/ролі; підтверджений обхід залу із чистими транзакціями ERP/WMS у кожному проході та доці. Жорстка **точка неповернення / тригер відкату**: T-2.5 год до початку зміни (або критичний блокер без ETA за 30 хв) запускає повернення PoE/патчингу до промаркованих Cisco AP, збережених на початкових тегах C9800. Компроміс: запасні старі AP/кріплення вночі ускладнюють логістику, але рятують мільйони від простою виробництва.',
          difficulty: 'Principal'
        },
        {
          q: 'Як керувати очікуваннями стейкхолдерів під час 12-місячної міграції 2 000 AP, коли операційна команда скаржиться на вивчення двох інструментів одразу?',
          a: 'B1-B2: Дайте службі підтримки одну зрозумілу карту, яка будівля на якій системі, короткі шпаргалки та якомога швидше безпечно вимкніть стару систему. Senior Detail: Втома від двох вендорів сягає піку на 4–8 місяцях (співвідношення 50/50). Пом’якшіть її через: (1) єдиний живий трекер статусу майданчиків (тег у CMDB/NetBox: `Legacy-Cisco`, `Migrating`, `Live-Aruba`); (2) паралельний довідник L1, що перекладає топ-10 команд C9800 на еквіваленти Aruba Central/AOS-10; (3) уніфіковані алерти в ту саму чергу ITSM із тегом вендора; (4) дисциплінований вихід із гіперопіки (через 14 днів після хвилі — демонтаж старих Cisco AP і повернення ліцензій C9800 для наступних хвиль).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: написати runbook перемикання та відкату Wave-1 Cisco → Aruba',
        objectives: [
          'Чисто розділити вендор-специфічні атрибути ISE, не зачіпаючи старі хвилі',
          'Встановити кількісні дедлайни відкату Go/No-Go'
        ],
        steps: [
          'Запустіть змодельований скрипт гейтів міграції Python і перемикайте кожен прапорець, перевіряючи блокування NO-GO.',
          'Складіть 3-колонкову таблицю зіставлення: `C9800 Concept` -> `Aruba AOS-10/Central Equivalent` -> `Migration Risk`.',
          'Напишіть 60-секундне пояснення для керівництва, чому схема «один прохід Cisco, сусідній Aruba» не працює.'
        ]
      }
    },
    {
      title: 'Obrona migracji Cisco → Aruba dla 2 000 AP: współistnienie, brak bezszwowego roamingu i wyzwalacze rollbacku',
      designBrief:
        'Obroń etapową migrację 2 000 AP z Cisco Catalyst 9800 na HPE Aruba Networking AOS-10/Central: wyjaśnij, czemu międzywendorowy roaming 11r/OKC NIE istnieje, zarządzaj współistnieniem RF/WIPS i zdefiniuj twarde progi go/no-go.',
      overview:
        'Dyrektorzy rutynowo zakładają, że AP można wymieniać „po jednej alejce bez przerw z tym samym SSID”. Architekt Principal natychmiast prostuje to faktami protokołowymi: **NIE istnieje bezszwowy roaming L2/L3 między Cisco Catalyst 9800 a Aruba AOS-10** (osobne bufory PMK, tunele danych, domeny RRM/AirMatch i hierarchie kluczy FT). Czysta migracja 2 000 AP wyznacza **fale przełączenia po granicach RF (budynek/piętro/strefa firewalla)**, wyłącza fałszywe kontrolowanie rogue w czasie współistnienia i egzekwuje **obiektywne wyzwalacze rollbacku przed 05:00 rano**.',
      keyConcepts: [
        {
          term: 'Brak międzywendorowego szybkiego roamingu',
          detail:
            'Nawet przy identycznej nazwie SSID, VLAN-ie i serwerze RADIUS/ISE klient przechodzący między AP Cisco a AP Aruba wykonuje pełne rozłączenie/ponowną asocjację + nowe EAP/4-way (albo odnowienie IP L3 przy innym kotwiczeniu). Nigdy nie dziel jednego ciągłego otwartego piętra lub korytarza VoIP na pół między Cisco i Arubę.'
        },
        {
          term: 'Dyscyplina współistnienia RF i WIPS',
          detail:
            'Praca starych AP Cisco obok nowych AP Aruba podwaja liczbę beaconów, narzut i CCI — a **wzajemne Rogue Containment (spoofowane deauth) potrafi wyłączyć AP nowego producenta!** Na czas przejściowy przełącz oba systemy w tryb alert-only/białych list i rozdziel kanały tam, gdzie krótkie nakładanie jest nieuniknione.'
        },
        {
          term: 'Twarda fala przełączenia i przygotowanie portów',
          detail:
            'Wcześniej przygotuj AP Aruba, grupy AOS-10/Central, trunki VLAN, wpisy ISE NAD i pule DHCP. Przełączaj całą odizolowaną radiowo strefę (budynek, skrzydło lub niezależne piętro) w jednym nocnym oknie, wyłącz stare AP Cisco dla czystego widma i zostaw stare kable/etykiety do zamknięcia hypercare.'
        }
      ],
      architectureDetails: [
        'Parytet polityk ISE / RADIUS: upewnij się, że atrybuty VSA są rozdzielone — Cisco używa `Cisco-AVPair` / nazw ACL AireOS-C9800, a Aruba — `Aruba-User-Role` / Downloadable User Roles (DUR). Utwórz równoległe reguły autoryzacji po grupach NAD, aby stare fale Cisco pozostały nietknięte, a zmigrowane fale Aruba otrzymały identyczne uprawnienia.',
        'Dwuwendorowy podział widma: podczas krótkich okien przejściowych w jednym zakładzie (np. Budynek A = Aruba, Budynek B = Cisco połączone korytarzem) zablokuj Cisco RRM/DCA i Aruba AirMatch na rozłącznych zestawach kanałów oraz wyłącz automatyczne Rogue Containment (`auto-contain` OFF!) wobec firmowych SSID/BSSID.',
        'Warunek wstępny i ryzyko: NIGDY nie wymieniaj rdzenia sieci/firewalli ORAZ producenta Wi-Fi tej samej nocy w krytycznej fabryce. Utrzymuj VLAN-y L2/L3, DHCP, DNS i polityki firewalla bez zmian podczas przełączania AP, aby każda regresja jednoznacznie wskazywała na migrację WLAN.',
        'Deterministyczne wycofanie: określ liczbowe kryteria przerwania PRZED startem okna nocnego (np. błędy auth >2%, timeouty skanerów ERP >3× bazy, błędy DHCP >1% lub nierozwiązany stop linii na T-60 min przed zmianą poranną). Zostaw stare AP Cisco opisane, przypisane do portów i gotowe na tagach C9800 do szybkiego przywrócenia PoE.'
      ],
      cliTitles: [
        'Bramka gotowości migracji wielooddziałowej (Python Audit — Simulated)',
        'Migawka containmentu rogue i linii bazowej rollbacku Cisco C9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: skrypt bramki migracji automatycznie blokuje start (`NO-GO`), gdy `pilot_scanner_walk_passed` ma wartość false; migawka C9800 zapisuje mapowania AP→tag/CDP i potwierdza wyłączenie auto-containmentu przed współistnieniem (Device tested: 0).',
      comparisonTable: {
        title: 'Porównanie strategii migracji Cisco → Aruba (2 000 AP)',
        headers: ['Strategia', 'Roaming międzywendorowy', 'Ryzyko RF / WIPS', 'Werdykt Principal'],
        rows: [
          ['Wymiana 1-na-1 na żywym korytarzu', 'Zepsuty (pełne rozłączenie/re-auth)', 'Wysokie (podwójny CCI + alarmy rogue)', 'Odrzuć poza izolowanymi labami awaryjnymi'],
          ['Równolegle oba systemy na jednym suficie', 'Zepsuty (ping-pong klientów)', 'Bardzo wysokie (podwójne beacony + walka mocy)', 'Odrzuć poza ukrytym tymczasowym SSID testowym'],
          ['Odizolowane radiowo piętro/budynek', 'Ograniczony do klatki schodowej/drzwi', 'Niskie (czysta strefa jednego vendora)', 'Zalecany standard dla 2 000 AP'],
          ['Big-Bang 2 000 AP w jedną noc', 'Brak (wszystko wymienione)', 'Niskie współistnienie, ekstremalny promień awarii', 'Odrzuć — nieodwracalne ryzyko rollbacku']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas pilotażu w budynku A nowe AP Aruba okresowo rozłączają klientów podrobionymi ramkami deauth',
          causes: [
            'Sąsiedni WLC Cisco w budynku B nadal ma włączony agresywny Rogue Auto-Containment i uznaje nowe BSSID Aruba z firmowym SSID za „złych bliźniaków”.'
          ],
          resolution: [
            'Natychmiast sprawdź klasyfikację rogue i wyłącz auto-contain (lub dopisz wyjątki dla BSSID/OUI/SSID nowego vendora) na starych WLC Cisco PRZED montażem fali AP; sprawdź legalność aktywnego blokowania w lokalnym prawie!'
          ]
        },
        {
          symptom: 'Laptopy firmowe łączą się do zmigrowanych AP Aruba, ale trafiają do Guest VLAN albo tracą dostęp do ERP',
          causes: [
            'Profil autoryzacji ISE wciąż zwraca `Cisco-AVPair` / nazwy ACL Airespace zamiast `Aruba-User-Role` / DUR, wpadając w rolę domyślną.'
          ],
          resolution: [
            'Przejrzyj ISE Live Logs pod kątem dopasowania profilu NAD i atrybutów RADIUS Access-Accept wysłanych do Aruba AP/Gateway; popraw przypisanie grupy NAD i zgodność składni roli/ACL Aruba.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Sponsor programu mówi: „Wymień połowę AP Cisco w budynku 1 w weekend i zostaw ten sam SSID — użytkownicy mają płynnie przechodzić między Cisco a Arubą”. Jak odpowiesz?',
          a: 'B1-B2: Muszę być szczery od początku: dwaj różni producenci Wi-Fi nie przekażą płynnie trwającej rozmowy ani sesji skanera, nawet przy identycznej nazwie sieci. Senior Detail: Bezszwowy szybki roaming wymaga wspólnych hierarchii kluczy PMK/FT, zsynchronizowanych list sąsiadów i jednej domeny sterowania/tunelowania — nic z tego nie istnieje między Catalyst 9800 i Aruba AOS-10. Na styku vendorów następuje pełne rozłączenie/re-auth (ryzyko dropu VoIP/ERP). Dwa systemy obok siebie podwajają też narzut beaconów i wywołują rogue containment. Przełączaj całą **odizolowaną radiowo strefę** (piętro/budynek) na falę i od razu wyłączaj stare AP. Kompromis: większe zapotrzebowanie na ekipę montażową w nocy, ale zero tygodni walki z „tajemniczymi zerwaniami”.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie dokładne pozycje parytetu w Cisco ISE muszą przejść PRZED migracją Fali 1 z 50 lokalizacji z Cisco na Arubę?',
          a: 'B1-B2: Stary sprzęt Cisco i nowy Aruba muszą dawać użytkownikom dokładnie te same uprawnienia i VLAN-y — inaczej ludzie się połączą, ale nic nie zadziała. Senior Detail: Sprawdź pięć warstw: (1) profil NAD i sekrety RADIUS dla podsieci Aruba Gateway/AP; (2) tłumaczenie atrybutów autoryzacji (`Airespace-ACL`/`Cisco-AVPair` -> `Aruba-User-Role`/DUR/VLAN); (3) obsługę CoA (UDP 3799); (4) accounting i aktualizacje pośrednie pod posture/licencje; (5) zgodność gościnnego CWA/redirect ACL. Przetestuj wszystkie 5 poza produkcją na realnych klasach urządzeń (laptop, telefon VoIP, skaner).',
          difficulty: 'Senior'
        },
        {
          q: 'Zaprojektuj kryteria rollbacku Go/No-Go dla migracji zakładu ze 120 AP od soboty 22:00 do niedzieli 05:00 przed zmianą w poniedziałek o 06:00.',
          a: 'B1-B2: Ustalamy jasne progi pass/fail i twardy budzik przed ruszeniem pierwszego sufitu — jeśli o 03:30 nie jest zielono, cofamy zmianę, żeby poranna zmiana ruszyła na czas. Senior Detail: Bramki liczbowe: ≥99% AP Online z poprawnym kanałem/mocą; skuteczność 802.1X ≥98% na laptopach, skanerach i VoIP; zero niechcianych fallbacków VLAN/ról; potwierdzony spacer po hali z transakcjami ERP/WMS w każdej alejce i doku. Twardy **wyzwalacz rollbacku**: T-2.5 h przed startem zmiany (lub krytyczny bloker bez ETA w 30 min) uruchamia przełączenie PoE/patchy z powrotem na opisane AP Cisco na oryginalnych tagach C9800. Kompromis: zapasowe stare AP/uchwyty w nocy komplikują logistykę, ale chronią miliony strat na produkcji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zarządzasz oczekiwaniami interesariuszy podczas 12-miesięcznej migracji 2 000 AP, gdy zespół ops narzeka na naukę dwóch narzędzi naraz?',
          a: 'B1-B2: Daj wsparciu jedną jasną mapę, który budynek jest na którym systemie, krótkie ściągawki i jak najszybciej bezpiecznie wyłącz stary system. Senior Detail: Zmęczenie dwoma systemami osiąga szczyt w 4–8 miesiącu (podział 50/50). Łagodzimy je przez: (1) jedno źródło prawdy o statusie lokalizacji (tag w CMDB/NetBox: `Legacy-Cisco`, `Migrating`, `Live-Aruba`); (2) zwięzłą ściągawkę L1 mapującą top-10 komend C9800 na odpowiedniki Aruba Central/AOS-10; (3) ujednolicone alerty w jednej kolejce ITSM z tagiem vendora; (4) zdyscyplinowane zamknięcie hypercare (14 dni po fali — demontaż starych Cisco i odzyskanie licencji C9800).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: opracuj runbook przełączenia i rollbacku Wave-1 Cisco → Aruba',
        objectives: [
          'Czysto rozdziel atrybuty ISE specyficzne dla producentów bez wpływu na stare fale',
          'Wprowadź liczbowe terminy decyzyjne rollbacku Go/No-Go'
        ],
        steps: [
          'Uruchom symulowany skrypt bramek migracji Python i przetestuj blokowanie NO-GO po zmianie każdego warunku.',
          'Przygotuj 3-kolumnową tabelę: `C9800 Concept` -> `Aruba AOS-10/Central Equivalent` -> `Migration Risk`.',
          'Napisz 60-sekundowe wyjaśnienie dla zarządu, dlaczego „jedna alejka Cisco, druga Aruba” kończy się niepowodzeniem.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. wifi-int-incident-commander-p1-wlan
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-incident-commander-p1-wlan',
    {
      title: 'Плейбук Incident Commander: керування мостом аварії P1 заводського Wi-Fi та комунікацією з керівництвом',
      designBrief:
        'Продемонструйте спокійне командування інцидентом P1 (розділення ролей, оновлення кожні 15 хв для стейкхолдерів, судження rollback проти fix-forward, нуль звинувачень та дієвий розбір без пошуку винних відповідно до NIST SP 800-61 Rev. 3).',
      overview:
        'На рівні Principal найрозумніший інженер, який сам вводить CLI-команди на мосту P1, може насправді **уповільнити відновлення**, якщо ніхто не керує кімнатою. Коли завод зупиняє відвантаження через те, що 300 сканерів втратили зв’язок, Incident Commander (IC) відокремлює **керування та комунікацію** від **роботи руками на клавіатурі**, встановлює **ритм оновлень для керівництва кожні 15–30 хвилин**, зупиняє хаотичні конкуруючі зміни й ухвалює чітке рішення **rollback проти fix-forward** на основі впливу на бізнес та ETA відновлення.',
      keyConcepts: [
        {
          term: 'Розділення ролей: IC, Technical Lead і Scribe',
          detail:
            'Одна людина НЕ МОЖЕ одночасно знімати CLI-захоплення, відповідати віцепрезиденту з логістики, вести хронологію та затверджувати відкати конфігурацій. Призначте IC (ухвалює рішення та тримає темп), Tech Lead(ів) (виконують ізольовані треки) і Scribe (фіксує точні UTC-мітки часу, дії та гіпотези).'
        },
        {
          term: 'Правило рішення: Rollback проти Fix-Forward',
          detail:
            'Якщо нещодавня зміна збігається з початком аварії І відкат безпечний/швидший за пошук першопричини — **негайно відкотіться, щоб відновити виробництво**, а причину досліджуйте потім у лабораторії. Рухайтеся вперед (fix-forward) лише тоді, коли відкат неможливий (наприклад, незворотна міграція БД) або несе більший ризик.'
        },
        {
          term: 'Постінцидентний огляд без звинувачень (Blameless PIR)',
          detail:
            'Відповідно до циклу безперервного вдосконалення NIST SP 800-61 Rev. 3: фокусуйтеся на системних прогалинах (відсутня канарейка, алерт чи гейт відкату), а не на звинуваченні інженера — призначте відповідальних, дедлайни та перевірювані запобіжні заходи.'
        }
      ],
      architectureDetails: [
        'Дисципліна комунікацій: говоріть із керівництвом мовою бізнесу (уражений завод/лінії, % впливу, статус обхідного шляху, час наступного оновлення — НІКОЛИ неперевірені здогадки про причину!). Надсилайте оновлення кожні 15–20 хвилин на P1, навіть якщо статус «досі ізолюємо; наступне оновлення о 14:30 UTC».',
        'Паралельні безпечні обхідні шляхи: поки відновлюється корпоративна WLAN, одразу перевірте, чи може завод безпечно використати тимчасові дротові док-станції, резервні мобільні хотспоти для ПК відвантаження або ручний/офлайн пакетний облік згідно з BCP (Business Continuity Plan).',
        'Передумова та ризик: ніколи не накатуйте неперевірений патч або глобальне перезавантаження контролера, поки міст P1 панікує і хоче «щось спробувати». Вимагайте перевірки в чотири очі (four-eyes check) + чіткий крок відкату для КОЖНОЇ продакшн-зміни під час інциденту.',
        'Детермінований відкат: ведіть точний журнал змін у UTC із кожною виконаною на мосту командою, щоб невдалі мітигації можна було чисто відкотити у зворотному порядку, не залишаючи загадкового дрейфу конфігурації після відновлення.'
      ],
      cliTitles: [
        'Змодельований шаблон оновлення для керівництва на мосту P1 (Markdown / Chat)',
        'Змодельований логер хронології та кореляції змін для PIR (Python)'
      ],
      expected:
        'Simulated evidence: структуроване оновлення P1 прибирає спекуляції та дає чіткий вплив, ETA і обхідний шлях; UTC-логер хронології дає рецензентам PIR об’єктивну реконструкцію MTTD (3 хв), часу на рішення (5 хв) та MTTR (17 хв) без звинувачень.',
      comparisonTable: {
        title: 'Хаотичний міст P1 проти командування рівня Principal IC',
        headers: ['Момент', 'Антипатерн мосту', 'Міст Principal IC'],
        rows: [
          ['Перші 3 хвилини', '15 людей вигукують здогадки, всі лізуть по SSH', 'Призначити IC/Tech Lead/Scribe; зняти read-only знімок'],
          ['Керівник питає «Що зламалося?»', '«Мабуть погана AP, DNS або баг фаєрвола»', '«Причина ще не підтверджена; ізолюємо Auth vs DHCP; апдейт +15 хв»'],
          ['Підозра на свіжу зміну', 'Продовжувати дебаг уперед 90 хв для певності', 'Одразу відкотити свіжу зміну (four-eyes), причину шукати потім'],
          ['Після відновлення', 'Тікет закрито: «помилку користувача виправлено»', 'Blameless PIR із системним фіксом (канарейка, алерт, гейт змін)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два старші інженери на мосту P1 одночасно виконують суперечливі зміни на Active C9800 і ISE',
          causes: [
            'Відсутній єдиний Incident Commander або блокування змін на мосту.'
          ],
          resolution: [
            'IC негайно оголошує 60-секундну паузу («руки з клавіатури»), призначає єдиного оператора змін, фіксує поточний стан у журналі Scribe і відновлює роботу лише з перевіркою four-eyes перед наступною єдиною дією.'
          ]
        },
        {
          symptom: 'Керівник вимагає постійно тримати техкоманду на зв’язку та перериває роботу кожні 3 хвилини заради оцінок ETA',
          causes: [
            'Немає виділеного каналу комунікації зі стейкхолдерами або погодженого ритму оновлень.'
          ],
          resolution: [
            'Створіть окремий канал для керівництва (або призначте Comms Lead), твердо пообіцяйте оновлення кожні 15 хвилин (ніколи не мовчіть!) і спокійно поясніть, що постійні переривання подвоюють час відновлення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Розкажіть, як ви керуєте мостом аварії P1 заводського Wi-Fi, коли зупинилися 300 сканерів і керівництво панікує.',
          a: 'B1-B2: Я зберігаю спокій, призначаю одну людину відповідати за рішення, одну — вводити виправлення, і одну — вести нотатки, а потім оновлюю менеджерів кожні 15 хвилин, щоб інженери могли зосередитися. Senior Detail: Перші 3 хвилини: підтвердити радіус ураження, призначити ролі IC / Tech Lead / Scribe, заморозити непов’язані зміни та відкрити паралельну перевірку BCP із цехом (дротові резервні ПК/ручний процес). Далі: зіставити останні зміни за 24 год; якщо є зв’язок — виконати перевірений four-eyes відкат до глибокої криміналістики. Знімайте тривогу керівництва чіткими фактичними оновленнями з міткою часу: Вплив, Поточна дія, Обхідний шлях, Наступний апдейт — нуль звинувачень і здогадок. Компроміс: прибрати себе з клавіатури в ролі IC незвично для практика, але це кратно прискорює відновлення всієї команди.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви вирішуєте негайно відкотитися проти руху вперед (fix-forward) під час живого інциденту P1?',
          a: 'B1-B2: Якщо нещодавня зміна це зламала, а повернутися назад швидко й безпечно — повертайтеся одразу, щоб знову запустити завод. Senior Detail: Матриця рішень порівнює (a) час і надійність відкату проти (b) ETA і радіуса ураження fix-forward. Відкочуйтеся, коли висока кореляція зі свіжою зміною, є попередній робочий знімок і стан оборотний (правка WLAN-політики, правила RADIUS, профілю RRM). Робіть fix-forward ЛИШЕ коли відкат неможливий (руйнівна міграція БД, прострочений CA-сертифікат, який не «розпрострочиш») або коли відкат викликає рівний чи гірший простій (перепрошивка 2 000 AP посеред зміни проти виправлення одного порту фаєрвола). Якщо це займає <2 хв, спершу збережіть мінімальні логи.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер випадково накотив неперевірену зміну, яка спричинила 40-хвилинну аварію P1. Як ви проведете постінцидентний розбір?',
          a: 'B1-B2: Я не караю інженера перед усіма — я питаю, що саме дозволило одній помилці покласти весь завод, і закриваю цю діру в безпеці. Senior Detail: Blameless PIR (відповідно до NIST SP 800-61 Rev. 3) визнає, що інженери працюють усередині систем. Питайте: «Чому наш процес дозволив пряме редагування спільного продакшн Policy Profile без рев’ю колеги, канарейкового тегу чи авто-відкату?» Сформуйте конкретні задачі з трекінгом: (1) запобіжники RBAC/погодження змін, (2) вимога канарейкового Site Tag, (3) моніторинг синтетичними пробами auth для скорочення MTTD та (4) задокументований тест відкату. Звинувачення лише вчать людей приховувати помилки наступного разу, збільшуючи MTTR.',
          difficulty: 'Principal'
        },
        {
          q: 'Які метрики відрізняють зрілу реакцію команди бездротових мереж від реактивного «гасіння пожеж»?',
          a: 'B1-B2: Сильні команди помічають проблеми раніше за дзвінки користувачів, швидше відновлюють роботу й не дають тій самій проблемі повторитися двічі. Senior Detail: Відстежуйте чотири конкретні KPI в динаміці замість поодиноких історій: (1) **MTTD** (спіймано синтетичними пробами EAP/DHCP проти дзвінків у helpdesk), (2) **MTTR** (час до безпечного відновлення, окремо від пошуку причини), (3) **Change Failure Rate** (% змін WLAN, що призвели до відкатів P1/P2) та (4) **Repeat Incident Ratio** (доказ, що пункти PIR реально впроваджуються і ліквідують класи аварій). Застереження: остерігайтеся маніпуляцій метриками (наприклад, розбиття P1 на P2 чи приховування відкатів) — щокварталу проводьте аудит якості алертів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: командно-штабна симуляція аварії P1 заводської WLAN (15 хв)',
        objectives: [
          'Відпрацювати розділення ролей (IC vs Tech Lead vs Scribe)',
          'Написати 3 послідовні оновлення для керівництва без спекуляцій про причину'
        ],
        steps: [
          'Запустіть змодельований форматер хронології й порахуйте MTTD, час на рішення та MTTR із наведених міток часу.',
          'Підготуйте Update #1 (первинний тріаж, причина невідома), Update #2 (іде відкат) та Update #3 (відновлено + гіперопіка).',
          'Запишіть 3 системні пункти blameless PIR із чіткою роллю власника, цільовою датою та доказом перевірки.'
        ]
      }
    },
    {
      title: 'Playbook Incident Commandera: prowadzenie mostka awarii P1 fabrycznego Wi-Fi i komunikacja z zarządem',
      designBrief:
        'Pokaż spokojne dowodzenie incydentem P1 (podział ról, 15-minutowa kadencja dla zarządu, ocena rollback vs fix-forward, brak szukania winnych i konstruktywne przeglądy PIR zgodne z NIST SP 800-61 Rev. 3).',
      overview:
        'Na poziomie Principal najmądrzejszy inżynier wpisujący komendy CLI na mostku P1 może wręcz **spowolnić przywracanie usługi**, jeśli nikt nie panuje nad spotkaniem. Gdy fabryka wstrzymuje wysyłkę, bo 300 skanerów straciło sieć, Incident Commander (IC) oddziela **dowodzenie i komunikację** od **pracy przy klawiaturze**, ustala **aktualizacje dla zarządu co 15–30 minut**, ucina chaotyczne sprzeczne zmiany i podejmuje klarowną decyzję **rollback vs fix-forward** opartą na wpływie biznesowym i ETA.',
      keyConcepts: [
        {
          term: 'Podział ról: IC, Technical Lead i Scribe',
          detail:
            'Jedna osoba NIE MOŻE naraz zbierać zrzutów CLI, odpowiadać VP ds. łańcucha dostaw, notować osi czasu i zatwierdzać rollbacków. Wyznacz IC (decyzje i tempo), Tech Leadów (izolowane ścieżki techniczne) oraz Scribe (dokładne czasy UTC, działania i hipotezy).'
        },
        {
          term: 'Zasada decyzji: Rollback vs Fix-Forward',
          detail:
            'Jeśli niedawna zmiana zbiega się z początkiem awarii I wycofanie jest bezpieczne/szybsze niż szukanie przyczyny — **natychmiast wycofaj zmianę, by przywrócić produkcję**, a RCA rób później w labie. Naprawiaj do przodu (fix-forward) wyłącznie, gdy rollback jest niemożliwy (np. nieodwracalna migracja DB) lub bardziej ryzykowny.'
        },
        {
          term: 'Przegląd poincydentowy bez obwiniania (Blameless PIR)',
          detail:
            'Zgodnie z NIST SP 800-61 Rev. 3 skup się na lukach systemowych (brak kanarka, brak alertu, brak bramki rollbacku) zamiast obwiniać inżyniera — przypisz właścicieli, terminy i mierzalne zabezpieczenia.'
        }
      ],
      architectureDetails: [
        'Dyscyplina komunikacji: mów do zarządu językiem biznesu (dotknięty zakład/linie, % wpływu, status obejścia, czas następnej wiadomości — NIGDY niepotwierdzone zgadywanie przyczyny!). Wysyłaj update co 15–20 minut na P1, nawet jeśli treść brzmi „wciąż izolujemy; kolejny update o 14:30 UTC”.',
        'Równoległe bezpieczne obejścia: przywracając WLAN, sprawdź od razu, czy zakład może użyć tymczasowych stacji dokujących na kablu, awaryjnego modemu komórkowego dla PC wysyłkowych albo papierowej/offline procedury BCP (Business Continuity Plan).',
        'Warunek wstępny i ryzyko: nigdy nie wdrażaj nietestowanej poprawki ani globalnego restartu kontrolera pod presją paniki na moście, by „czegoś spróbować”. Wymagaj kontroli na cztery oczy (four-eyes) i podanego kroku rollbacku przed KAŻDĄ zmianą na produkcji w trakcie awarii.',
        'Deterministyczne wycofanie: utrzymuj dokładny rejestr zmian w UTC pokazujący każde wykonane polecenie, aby nieudane działania można było czysto odwrócić w odwrotnej kolejności bez pozostawienia dryfu konfiguracji.'
      ],
      cliTitles: [
        'Symulowany szablon aktualizacji dla zarządu na mostku P1 (Markdown / Chat)',
        'Symulowany rejestrator osi czasu i korelacji zmian do PIR (Python)'
      ],
      expected:
        'Simulated evidence: ustrukturyzowany update P1 eliminuje spekulacje i jasno komunikuje wpływ, ETA oraz obejście; rejestrator UTC zapewnia recenzentom PIR obiektywną rekonstrukcję MTTD (3 min), czasu decyzji (5 min) i MTTR (17 min) bez obwiniania.',
      comparisonTable: {
        title: 'Chaotyczny mostek P1 vs dowodzenie Principal IC',
        headers: ['Moment', 'Antywzorzec mostka', 'Mostek Principal IC'],
        rows: [
          ['Pierwsze 3 minuty', '15 osób krzyczy domysły, wszyscy wchodzą przez SSH', 'Wyznacz IC/Tech Lead/Scribe; zrób migawkę read-only'],
          ['Zarząd pyta „Co padło?”', '„Pewnie zły AP, DNS albo błąd firewalla”', '„Przyczyna niepotwierdzona; izolujemy Auth vs DHCP; update +15 min”'],
          ['Podejrzenie świeżej zmiany', 'Debuguj do przodu przez 90 min dla pewności', 'Cofnij świeżą zmianę od razu (four-eyes), RCA potem'],
          ['Po przywróceniu', 'Zamknięcie: „naprawiono błąd użytkownika”', 'Blameless PIR z poprawką systemową (kanarek, alert, bramka)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwaj starsi inżynierowie na mostku P1 wykonują jednocześnie sprzeczne zmiany na Active C9800 i ISE',
          causes: [
            'Brak jednego Incident Commandera lub blokady zmian na mostku.'
          ],
          resolution: [
            'IC natychmiast zarządza 60-sekundową pauzę („ręce z klawiatury”), wskazuje jednego operatora zmian, zapisuje stan w logu Scribe i wraca do działania dopiero po weryfikacji four-eyes kolejnego pojedynczego kroku.'
          ]
        },
        {
          symptom: 'Członek zarządu przerywa zespołowi technicznemu pracę co 3 minuty z pytaniem o ETA',
          causes: [
            'Brak dedykowanego kanału komunikacji z interesariuszami lub obiecanej kadencji aktualizacji.'
          ],
          resolution: [
            'Utwórz osobny kanał dla zarządu (lub wyznacz Comms Leada), zobowiąż się do aktualizacji dokładnie co 15 minut (nigdy cisza!) i spokojnie wyjaśnij, że ciągłe przerywanie podwaja czas naprawy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opowiedz, jak prowadzisz mostek awarii P1 fabrycznego Wi-Fi, gdy stanęło 300 skanerów, a zarząd panikuje.',
          a: 'B1-B2: Zachowuję spokój, wyznaczam jedną osobę do decyzji, jedną do wpisywania poprawek i jedną do notatek — a potem co 15 minut informuję menedżerów, aby inżynierowie mogli się skupić. Senior Detail: Pierwsze 3 minuty: określ promień awarii, przypisz role IC / Tech Lead / Scribe, zamroź niepowiązane zmiany i sprawdź BCP z zakładem (kablowe PC/tryb ręczny). Następnie sprawdź zmiany z ostatnich 24 h; przy korelacji wykonaj rollback four-eyes przed głęboką diagnostyką. Ogranicz stres zarządu zwięzłymi, opartymi na faktach update’ami ze znacznikiem czasu: Wpływ, Bieżące działanie, Obejście, Kolejny update — zero obwiniania i domysłów. Kompromis: odejście od klawiatury jako IC bywa nienaturalne dla inżyniera, lecz wielokrotnie przyspiesza odzyskanie sprawności.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy decydujesz się na natychmiastowy rollback vs fix-forward podczas żywego incydentu P1?',
          a: 'B1-B2: Jeśli niedawna zmiana to zepsuła, a powrót jest szybki i bezpieczny, wracaj od razu, aby zakład znów działał. Senior Detail: Macierz porównuje (a) czas i pewność rollbacku vs (b) ETA i promień rażenia fix-forward. Cofaj, gdy korelacja ze świeżą zmianą jest wysoka, istnieje dobra migawka i stan jest odwracalny (edycja polityki WLAN, reguły RADIUS, profilu RRM). Rób fix-forward TYLKO, gdy rollback jest niemożliwy (destrukcyjna migracja DB, wygasły certyfikat CA) lub powoduje równe/gorsze przestoje (re-flash 2 000 AP w środku zmiany vs poprawa jednego portu firewalla). Jeśli trwa <2 min, zbierz wcześniej podstawowe logi.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier przypadkowo wypchnął nieprzejrzaną zmianę, która wywołała 40-minutową awarię P1. Jak przeprowadzisz przegląd poincydentowy?',
          a: 'B1-B2: Nie karzę inżyniera publicznie — pytam, co pozwoliło jednemu błędowi zatrzymać całą fabrykę, i naprawiam tę lukę w zabezpieczeniach. Senior Detail: Blameless PIR (zgodnie z NIST SP 800-61 Rev. 3) uznaje, że inżynierowie działają w ramach systemów. Pytaj: „Dlaczego nasz proces pozwolił na bezpośrednią edycję produkcyjnego Policy Profile bez recenzji, tagu kanarkowego i automatycznego rollbacku?” Przełóż to na śledzone działania: (1) zabezpieczenia RBAC/zatwierdzania zmian, (2) wymóg tagu kanarkowego, (3) sondy syntetyczne auth skracające MTTD oraz (4) przetestowany rollback. Obwinianie uczy ludzi ukrywać błędy, wydłużając MTTR.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie metryki odróżniają dojrzałą reakcję zespołu Wi-Fi od chaotycznego gaszenia pożarów?',
          a: 'B1-B2: Dobre zespoły wykrywają problemy przed telefonem użytkowników, szybciej wracają do normy i nie pozwalają, by ta sama awaria wróciła. Senior Detail: Śledź cztery KPI w czasie zamiast pojedynczych anegdot: (1) **MTTD** (wykrycie syntetycznymi sondami EAP/DHCP vs zgłoszenia z helpdesku), (2) **MTTR** (czas bezpiecznego przywrócenia oddzielony od RCA), (3) **Change Failure Rate** (% zmian WLAN kończących się rollbackiem P1/P2) oraz (4) **Repeat Incident Ratio** (dowód, że działania z PIR realnie działają). Zastrzeżenie: pilnuj manipulacji metrykami (dzielenie P1 na P2, ukrywanie nieudanych zmian) — co kwartał sprawdzaj trafność alertów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: ćwiczenie stolikowe awarii P1 fabrycznego WLAN (15 min)',
        objectives: [
          'Przećwicz rozdział ról (IC vs Tech Lead vs Scribe)',
          'Przygotuj 3 kolejne komunikaty dla zarządu bez spekulowania o przyczynie'
        ],
        steps: [
          'Uruchom symulowany formater osi czasu i policz MTTD, czas decyzji i MTTR na podstawie podanych czasów.',
          'Napisz Update #1 (wstępny triaż, nieznana przyczyna), Update #2 (trwa rollback) i Update #3 (przywrócono + hypercare).',
          'Zapisz 3 systemowe działania blameless PIR z rolą właściciela, terminem i dowodem weryfikacji.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. wifi-int-vendor-contractor-audit
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-vendor-contractor-audit',
    {
      title: 'Аудит зовнішніх інтеграторів Wi-Fi: викриття слабких обстежень, роздутого BoM та приймальні тести',
      designBrief:
        'Виявляйте класичні зрізання кутів інтеграторами (хибне загасання стін, фальшиві теплові карти «валідації», завищена кількість AP або зайві рівні ліцензій, відсутні тести приймання) через контрактні технічні гейти до підписання актів.',
      overview:
        'Зовнішні інтегратори Wi-Fi заробляють із кожної проданої AP, кожного прокладеного кабелю та кожного ліцензійного SKU — що створює структурний стимул до **роздутих BoM**, **шаблонних предиктивних обстежень** і **розмитих звітів «усе зелене»**. Архітектори рівня Principal захищають капітал і операційну роботу компанії, перевіряючи сирі файли `.esx`/проєктів (а не PDF!), ставлячи під сумнів припущення щодо антен/потужності/відступів та фіксуючи **об’єктивні, вимірювані критерії тесту приймання в SOW ДО підписання PO**.',
      keyConcepts: [
        {
          term: 'Аудит сирого проєкту обстеження проти PDF-скриншотів',
          detail:
            'Ніколи не погоджуйте дизайн за обрізаними зеленими картинками у PDF. Вимагайте нативний файл проєкту (наприклад, Ekahau `.esx` / Hamina), щоб перевірити: калібрування масштабу плану поверху, точні значення dB стін, висоту стелі/монтажу, припущений Tx потужності AP (шукайте незаконні чи викручені на максимум значення!), відступ клієнта та чи справді точки проходили ногами, а не інтерполювали.'
        },
        {
          term: 'Виявлення роздутого BoM та зайвих лінійок SKU',
          detail:
            'Шукайте флагманські топові AP у тихих підсобках/кухнях, непотрібні 5-річні преміум-ліцензії безпеки, уже перекриті іншими продуктами, завищені відсотки резерву або продаж omni AP + зовнішніх антен окремо, коли краще підходить інтегрована модель.'
        },
        {
          term: 'Об’єктивний план приймальних тестів (ATP)',
          detail:
            'Закріпіть у контракті гейти pass/fail: післямонтажне **активне + пасивне** обстеження пішки (із зазначенням точного адаптера клієнта, стану заповнення, ліміту Tx, ширини каналу), тест роумінгу/VoIP у русі, перевірку класу PoE, сертифікацію кабелів Fluke з маркуванням, фотофіксацію висот/азимутів монтажу та повну передачу as-built (MAC/серійні номери/порти комутаторів).'
        }
      ],
      architectureDetails: [
        'Класичні хитрощі інтеграторів, які варто перевіряти одразу: (1) закручена на максимум потужність Tx AP, що маскує дірки покриття (ламає асиметричний uplink!); (2) масштаб єдиного плану поверху з похибкою 20% (перетворює залу 100 m на 80 m, спотворюючи FSPL); (3) відсутні припущення щодо вторинного покриття / SNR або вимірювання «на 500 mW» замість можливостей сканера; (4) позначення бетонних/протипожежних стін як тонкого гіпсокартону.',
        'Важіль відкладеного платежу: структуруйте контракти з утриманням 20–30% фінального платежу, прив’язаним суворо до проходження ATP + передачі сирих `.esx` as-built + звітів Fluke + бекапів контролера/ISE. Щойно фінальний інвойс оплачено, пріоритет виправлень у підрядника падає майже до нуля.',
        'Передумова та ризик: ніколи не дозволяйте інтегратору закривати акт словами «усе пройшло» з некаліброваним USB-донглом або ноутбуком у руках посеред порожнього складу у вихідний, коли ваші реальні пристрої — це Android-сканери всередині сталевих стелажів у пікові зміни.',
        'Детермінований відкат: чітко пропишіть у додатках SOW SLA виправлення дефектів (неправильно наведені патчі, брак термінації Cat6A, відсутні захисні кожухи усуваються коштом підрядника до підписання Final Acceptance Certificate).'
      ],
      cliTitles: [
        'Перевірка адекватності BoM та припущень обстеження інтегратора (Python — Simulated)',
        'Чеклист перевірки передачі As-Built (комутатор і WLC — Simulated)'
      ],
      expected:
        'Simulated evidence: скрипт аудиту сигналізує про неперевірений масштаб і завищену потужність AP (`HOLD_INVOICE`) ще до приймання дизайну; CLI перевірки as-built звіряє фізичні серійні номери, сусідів CDP, налаштування підсилення антен і гігієну безпеки (Device tested: 0).',
      comparisonTable: {
        title: 'Типові скорочення кутів інтеграторами проти захисту аудитом',
        headers: ['Хитрість у пропозиціях', 'Чим це шкодить вам', 'Обов’язкова відповідь аудиту'],
        rows: [
          ['Лише PDF «усе зелене»', 'Ховає максимум Tx, хибний масштаб, невиміряні стіни', 'Вимагати нативний файл проєкту + лазерну перевірку масштабу за 2 точками'],
          ['Однакова флагманська AP усюди', 'Роздуває CapEx та витрати на світчі PoE++', 'Сегментувати моделі AP за архетипом зони (щільна / стандартна / допоміжна)'],
          ['«Після монтажу: пінги ходять»', 'Нуль доказів SNR, CCI, роумінгу чи швидкості під навантаженням', 'Контрактний ATP з активним/пасивним обходом і моделлю цільового сканера'],
          ['Немає карти портів / звітів Fluke', 'Ops не зможуть знайти AP чи ізолювати CRC/PoE пізніше', 'Прив’язати 25% фінального платежу до повного пакета as-built']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтегратор здає новий склад із зеленими тепловими картами на 23 dBm Tx, але одразу після запуску сканери страждають',
          causes: [
            'Обстеження моделювало нереалістично високу потужність Tx AP без перевірки симетрії проти ручних сканерів 12 dBm, приховавши ~10–15 відсутніх AP або хибний вибір антен.'
          ],
          resolution: [
            'Отримайте нативний файл проєкту, перерахуйте предиктивний вигляд на збалансованому Tx під клієнта (наприклад, 11–14 dBm за припущенням), зафіксуйте точний дефіцит відносно SLA SOW і домовтеся про виправлення коштом підрядника до фінального приймання.'
          ]
        },
        {
          symptom: 'Підрядник запевняє, що 100% ліній Cat6A пройшли тест, але 8 AP узгоджуються на 100 Mbps або втрачають PoE під навантаженням',
          causes: [
            'Перевірка пропустила справжню сертифікацію кабелю (використано простий тестер цілісності замість рівня Fluke DSX) або патч-корди пошкоджено над підвісною стелею.'
          ],
          resolution: [
            'Вимагайте окремі PDF-звіти сертифікації Fluke для кожної лінії, зіставлені з маркуванням розеток, перевірте логи CRC/PoE портів і вимагайте перетермінації проблемних ліній до оплати інвойсу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Зовнішній інтегратор надсилає вам 30-сторінковий PDF-дизайн із яскраво-зеленими тепловими картами. Які перші 5 речей ви перевірите до погодження PO?',
          a: 'B1-B2: Я ніколи не довіряю самим лише гарним зеленим картинкам — прошу сирий файл проєкту й перевіряю, чи чесні вимірювання, потужності й розміри будівлі. Senior Detail: (1) нативний файл (`.esx`/тощо) замість плаского PDF; (2) масштаб плану поверху, звірений реальним лазером/кресленням; (3) налаштування Tx потужності AP (відхиляйте максимум Tx, який ховає брак AP!) і припущений відступ/підсилення клієнта; (4) матеріали стін і значення втрат у dB (протипожежні двері, бетон, low-E скло, завантажені стелажі); (5) точний регуляторний домен і план каналів (наприклад, EU ETSI 6 GHz LPI — без американських 1 200 MHz чи незаконного вуличного LPI!).',
          difficulty: 'Senior'
        },
        {
          q: 'Як виявити та оскаржити роздуття BoM у глобальному RFP на €400k, не зіпсувавши стосунки з вендором?',
          a: 'B1-B2: Я прошу пояснити, навіщо кожна дорога коробка або ліцензія потрібна для кожного типу кімнати, використовуючи чесні нейтральні цифри замість нападок. Senior Detail: Нормалізуйте конкуруючі пропозиції в єдину матрицю BoM: кількість AP на архетип зони, обґрунтування класу SKU (не платіть за флагманський 4×4 Tri-Band у комірчині на 2 людей!), термін ліцензій і дубльовані функції безпеки (наприклад, перетин WIPS/аналітики), ставки підйомників/каблювання та склад звітів. Ставте конструктивні питання («Покажіть припущення щодо одночасних клієнтів, яке вимагає 40 флагманських AP у складі B») — прозорий бенчмаркінг знижує пропозиції на 15–30%, зберігаючи сильних партнерів.',
          difficulty: 'Senior'
        },
        {
          q: 'Які непорушні пункти плану приймальних тестів (ATP) мають бути в кожному SOW на монтаж корпоративного Wi-Fi?',
          a: 'B1-B2: Пропишіть точні тести pass/fail і притримайте частину оплати, доки кожен тест і документ не будуть здані повністю. Senior Detail: П’ять обов’язкових пунктів SOW: (1) післямонтажне пасивне + активне валідаційне обстеження в завантаженому/репрезентативному стані з погодженим профілем клієнта; (2) тест ходіння з роумінгом і реальними транзакціями на робочих сканерах/VoIP; (3) докази якості монтажу (фото висот/нахилу/захисних кожухів, збіг бірок, звіти сертифікації кабелю); (4) гігієна безпеки/конфігу (жодних забутих акаунтів монтажників чи типових PSK, коректно заданий коефіцієнт зовнішніх антен); (5) нативний `.esx` as-built + інвентар портів/MAC/серійних номерів із прив’язкою до 20–30% фінального утримання платежу.',
          difficulty: 'Principal'
        },
        {
          q: 'Підрядник звинувачує «дивну заваду будівлі» після провалу SLA на зданому об’єкті та виставляє додатковий рахунок на €25 000 за зайві AP. Як вирішите, хто платить?',
          a: 'B1-B2: Перевірте, що реально було обіцяно в контракті, що змінилося фізично в будівлі та чи не пропустило їхнє ж попереднє обстеження щось очевидне. Senior Detail: Об’єктивно порівняйте три артефакти: (1) передпроєктний APoS/спектр (вони його зробили чи пропустили заради перемоги в тендері?); (2) фізична дельта (чи додав бізнес новий сталевий мезонін або RF-обладнання вже після підписання дизайну?); (3) помилки припущень проєкту (хибний масштаб, хибні dB стін, завищений Tx). Зміни обсягу з боку бізнесу виправдовують чесний change order; прорахунки інженерів інтегратора, виявлені аудитом, мають усуватися за гарантією основного SOW.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Red-Team перевірка навчального звіту та BoM інтегратора',
        objectives: [
          'Швидко виявляти 5 прихованих пасток в обстеженні/BoM',
          'Скласти контрактні формулювання ATP із прив’язкою до етапів оплати'
        ],
        steps: [
          'Запустіть змодельований Python-скрипт аудиту й розширте його 3 специфічними для ЄС/складу гейтами (наприклад, `eu_6ghz_lpi_only`, `loaded_rack_check`, `cold_room_enclosure_rated`).',
          'Напишіть чіткий 1-абзацний дипломатичний фідбек підряднику з вимогою сирого файлу замість PDF-карти.',
          'Перелічіть рівно 6 артефактів, обов’язкових у пакеті As-Built Handover до погодження фінального інвойсу.'
        ]
      }
    },
    {
      title: 'Audyt zewnętrznych integratorów Wi-Fi: podważanie błędnych surveyów, zawyżonego BoM i testy odbiorowe',
      designBrief:
        'Wychwytuj klasyczne skróty integratorów (błędne tłumienie ścian, fałszywe mapy „walidacyjne”, zawyżoną liczbę AP lub zbędne licencje, brak testów odbiorowych) poprzez kontraktowe bramki techniczne przed akceptacją faktur.',
      overview:
        'Zewnętrzni integratorzy Wi-Fi zarabiają na każdym sprzedanym AP, każdym kablu i każdej licencji SKU — co tworzy strukturalną pokusę **zawyżonego BoM**, **szablonowych surveyów predykcyjnych** i **ogólnikowych raportów „jest zielono”**. Architekci Principal chronią kapitał i operacje firmy, audytując surowe pliki `.esx`/projektów (nie PDF-y!), podważając założenia anten/mocy/offsetu oraz wpisując **obiektywne, mierzalne kryteria odbioru do SOW PRZED podpisaniem PO**.',
      keyConcepts: [
        {
          term: 'Audyt surowego pliku projektu vs zrzuty PDF',
          detail:
            'Nigdy nie odbieraj projektu po przyciętych zielonych obrazkach z PDF. Zażądaj natywnego pliku projektu (np. Ekahau `.esx` / Hamina), aby sprawdzić: kalibrację skali rzutu, dokładne wartości dB ścian, wysokość stropu/montażu, założoną moc Tx AP (szukaj nielegalnych lub maksymalnych mocy!), offset klienta oraz czy pomiary wykonano fizycznie, a nie interpolacją.'
        },
        {
          term: 'Wykrywanie zawyżonego BoM i złych tierów SKU',
          detail:
            'Wypatruj flagowych AP w cichych pomieszczeniach gospodarczych, zbędnych 5-letnich licencji premium dublujących inne narzędzia, zawyżonych zapasów lub sprzedaży omni AP + anten zewnętrznych oddzielnie tam, gdzie wystarczy model zintegrowany.'
        },
        {
          term: 'Obiektywny plan testów odbiorowych (ATP)',
          detail:
            'Zdefiniuj kontraktowo bramki pass/fail: powdrożeniowy **aktywny + pasywny** survey pieszy (z podaniem adaptera klienta, stanu wypełnienia, limitu Tx, szerokości kanału), test roamingu/VoIP w ruchu, weryfikację klasy PoE, certyfikację okablowania Fluke z opisem, zdjęcia wysokości/azymutów oraz kompletny przekaz as-built (MAC/numery seryjne/porty switchy).'
        }
      ],
      architectureDetails: [
        'Klasyczne sztuczki w surveyach do natychmiastowego sprawdzenia: (1) podbita na maksimum moc Tx AP maskująca braki AP (łamie asymetryczny uplink!); (2) skala rzutu błędna o 20% (zmienia halę 100 m w 80 m i zniekształca FSPL); (3) brak pokrycia wtórnego / założeń SNR albo pomiar „na 500 mW” zamiast mocy skanera; (4) oznaczanie ścian betonowych/ppoż jako cienkiego karton-gipsu.',
        'Dźwignia wstrzymanej płatności: zapisz w umowie zatrzymanie 20–30% faktury końcowej ściśle do czasu zaliczenia ATP + oddania natywnych `.esx` as-built + certyfikatów Fluke + kopii zapasowych kontrolera/ISE. Po zapłacie ostatniej faktury priorytet poprawek u wykonawcy drastycznie spada.',
        'Warunek wstępny i ryzyko: nigdy nie pozwól integratorowi zamknąć odbioru twierdzeniem „działa” z nieskalibrowanym kluczem USB lub laptopem trzymanym w pustym weekendowym magazynie, skoro docelowo pracują tam skanery Android między stalowymi regałami na pełnej zmianie.',
        'Deterministyczne wycofanie: wpisz w SOW klarowny SLA na usuwanie wad (źle ustawione patche, wadliwa terminacja Cat6A, brak osłon usuwane na koszt wykonawcy przed podpisaniem Final Acceptance Certificate).'
      ],
      cliTitles: [
        'Weryfikator poprawności BoM i założeń surveyu integratora (Python — Simulated)',
        'Checklista odbioru przekazania As-Built (switch i WLC — Simulated)'
      ],
      expected:
        'Simulated evidence: skrypt audytu wykrywa niezweryfikowaną skalę oraz zawyżoną moc AP (`HOLD_INVOICE`) przed odbiorem projektu; CLI weryfikacji as-built krzyżowo sprawdza numery seryjne, sąsiedztwo CDP, zysk anten i higienę bezpieczeństwa (Device tested: 0).',
      comparisonTable: {
        title: 'Typowe skróty integratorów zewnętrznych vs obrona audytem',
        headers: ['Skrót w ofertach', 'Dlaczego Ci szkodzi', 'Obowiązkowa kontra audytu'],
        rows: [
          ['Wyłącznie PDF „wszystko zielone”', 'Ukrywa max Tx, złą skalę i niezmierzone ściany', 'Wymagaj pliku natywnego + laserowej weryfikacji skali w 2 punktach'],
          ['Flagowy SKU AP wszędzie', 'Zawyża CapEx oraz koszt switchy PoE++', 'Dobierz modele AP per archetyp strefy (gęsta / standard / zaplecze)'],
          ['„Po montażu: pingi przeszły”', 'Zero dowodu SNR, CCI, roamingu czy wydajności pod obciążeniem', 'Kontraktowy ATP: aktywny/pasywny spacer z docelowym modelem skanera'],
          ['Brak mapy portów / certów Fluke', 'Ops nie zlokalizuje AP ani błędów CRC/PoE później', 'Zwiąż 25% końcowej płatności z kompletną paczką as-built']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Integrator oddaje nowy magazyn z zielonymi mapami przy 23 dBm Tx, a skanery od razu mają problemy po starcie',
          causes: [
            'Survey zamodelował nierealistycznie wysoką moc Tx AP bez sprawdzenia symetrii względem skanerów 12 dBm, ukrywając brak ~10–15 AP lub złe anteny.'
          ],
          resolution: [
            'Pobierz plik natywny, przelicz widok predykcyjny ze zbalansowaną mocą Tx pod klienta (np. 11–14 dBm), udokumentuj dokładny deficyt wobec SLA z SOW i wynegocjuj poprawki na koszt wykonawcy przed odbiorem końcowym.'
          ]
        },
        {
          symptom: 'Wykonawca zapewnia, że 100% linii Cat6A przeszło test, lecz 8 AP negocjuje 100 Mbps lub traci PoE pod obciążeniem',
          causes: [
            'Pominięto właściwą certyfikację okablowania (użyto testera ciągłości zamiast klasy Fluke DSX) lub uszkodzono patchcordy nad sufitem podwieszanym.'
          ],
          resolution: [
            'Zażądaj pojedynczych raportów PDF Fluke przypisanych do wydrukowanych numerów gniazd, sprawdź logi CRC/PoE na switchach i wymuś poprawkę wadliwych tras przed zwolnieniem płatności.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Zewnętrzny integrator wysyła 30-stronicowy PDF pełen jasnozielonych map cieplnych. Jakie 5 rzeczy audytujesz przed podpisaniem PO?',
          a: 'B1-B2: Nigdy nie ufam samym ładnym zielonym obrazkom — proszę o surowy plik projektu i sprawdzam, czy pomiary, moce i rozmiary budynku są uczciwe. Senior Detail: (1) plik natywny (`.esx`/itp.) zamiast spłaszczonego PDF; (2) skala rzutu skalibrowana laserem/projektem; (3) ustawienia mocy Tx AP (odrzuć zawyżony Tx ukrywający brak AP!) oraz założony offset/zysk klienta; (4) rodzaje ścian i wartości dB (drzwi ppoż, beton, szkło low-E, pełne regały); (5) domena regulacyjna i plan kanałów (np. EU ETSI 6 GHz LPI — żadnych amerykańskich 1 200 MHz ani nielegalnego LPI na zewnątrz!).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak wykryć i zakwestionować zawyżony BoM w globalnym RFP za 400 tys. EUR bez psucia relacji z dostawcą?',
          a: 'B1-B2: Proszę ich o wyjaśnienie, czemu każda droga skrzynka czy licencja jest potrzebna dla danego typu pokoju, opierając się na uczciwych liczbach zamiast ataku. Senior Detail: Znormalizuj oferty konkurentów do jednej macierzy BoM: liczba AP per strefa, uzasadnienie klasy SKU (nie płać za flagowy 4×4 Tri-Band w schowku dla 2 osób!), okres licencji i dublujące się moduły bezpieczeństwa (np. nakładające się WIPS/analityki), stawki podnośników/kabli i zakres raportów. Zadawaj konstruktywne pytania („Pokażcie założoną liczbę jednoczesnych klientów wymagającą 40 flagowych AP w magazynie B”) — przejrzysty benchmark obniża ceny o 15–30% bez utraty dobrych partnerów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie nienegocjowalne zapisy planu testów odbiorowych (ATP) muszą znaleźć się w każdym SOW na instalację Wi-Fi Enterprise?',
          a: 'B1-B2: Dokładnie opisz testy pass/fail i wstrzymaj część zapłaty, dopóki każdy test i dokument nie zostanie dostarczony w całości. Senior Detail: Pięć obowiązkowych klauzul SOW: (1) powdrożeniowy pasywny + aktywny survey walidacyjny w stanie obciążenia z uzgodnionym profilem klienta; (2) spacer testowy roamingu i transakcji na produkcyjnych skanerach/VoIP; (3) dowody jakości wykonania (zdjęcia wysokości/pochylenia/osłon, zgodność etykiet, certyfikaty kabli); (4) higiena bezpieczeństwa/konfiguracji (zero kont instalatora i domyślnych PSK, poprawny zysk anten zewnętrznych); (5) natywny `.esx` as-built + inwentarz portów/MAC/SN powiązany z zatrzymaniem 20–30% końcowej płatności.',
          difficulty: 'Principal'
        },
        {
          q: 'Wykonawca zrzuca winę na „dziwne zakłócenia w budynku” po niespełnieniu SLA i wysyła aneks na 25 000 EUR za dodatkowe AP. Jak oceniasz, kto płaci?',
          a: 'B1-B2: Sprawdź, co było obiecane w kontrakcie, co zmieniło się fizycznie w budynku i czy ich własny wcześniejszy survey czegoś oczywistego nie pominął. Senior Detail: Obiektywnie porównaj trzy artefakty: (1) bazowy APoS/widmo sprzed projektu (czy w ogóle je zrobili, czy pominęli, żeby wygrać przetarg?); (2) różnicę fizyczną (czy biznes dołożył stalową antresolę lub maszyny RF po zatwierdzeniu projektu?); (3) błędy założeń projektowych (zła skala, złe dB ścian, zawyżony Tx). Zmiany zakresu biznesowego uzasadniają uczciwy aneks; braki inżynierskie integratora wykryte w audycie powinny być usunięte w ramach gwarancji bazowego SOW.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Red-Team dla przykładowego surveyu i oferty BoM integratora',
        objectives: [
          'Szybko zidentyfikuj 5 ukrytych pułapek w surveyu/BoM',
          'Przygotuj zapisy kontraktowe ATP powiązane z kamieniami milowymi płatności'
        ],
        steps: [
          'Uruchom symulowany skrypt audytu Python i rozbuduj go o 3 bramki specyficzne dla UE/magazynu (np. `eu_6ghz_lpi_only`, `loaded_rack_check`, `cold_room_enclosure_rated`).',
          'Napisz zwięzłą, dyplomatyczną 1-akapitową odpowiedź do dostawcy kwestionującą samą zieloną mapę PDF.',
          'Wypisz dokładnie 6 artefaktów wymaganych w paczce As-Built Handover przed zatwierdzeniem faktury końcowej.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. wifi-int-design-authority-adr-review
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-design-authority-adr-review',
    {
      title: 'Лідерство у Design Authority: написання чітких бездротових Architecture Decision Records (ADR)',
      designBrief:
        'Структуруйте стислі, захищені 1–2-сторінкові бездротові ADR із Контекстом, Драйверами рішень, Оціненими варіантами, Явними компромісами, Передумовами/Відкатом, Впливом на безпеку/регулювання та Тригерами перегляду/строку дії.',
      overview:
        'Джуніор-інженери пишуть 60-сторінкові шаблонні HLD, які ніхто не читає; архітектори Principal пишуть гострі **1–2-сторінкові Architecture Decision Records (ADR)**, які роблять незворотні рішення простежуваними, чесно показують відхилені альтернативи й не дозволяють тим самим релігійним суперечкам («FlexConnect vs Local», «EAP-TLS vs TEAP», «Cisco vs Aruba») перезапускатися кожні 6 місяців. Якісний ADR прямо фіксує, **від чого ми відмовилися** та **які умови змусять нас переглянути рішення**.',
      keyConcepts: [
        {
          term: 'Анатомія захищеного ADR',
          detail:
            'Кожен ADR вміщується на 1–2 сторінки: (1) Назва + Статус (`Proposed` / `Accepted` / `Superseded`) + Дата; (2) Контекст і обмеження; (3) Драйвери (SLA, бюджет, регулювання, навички Ops); (4) Розглянуті варіанти (мін. 3 разом із Do Nothing); (5) Рішення + явні компроміси/ризики; (6) Перевірка й тригер перегляду.'
        },
        {
          term: 'Винятки обов’язково мають строк дії',
          detail:
            'Тимчасові компроміси (наприклад, збереження старого SSID для сканерів без PMF у 5 GHz або відкладення mGig-комутаторів на Заводі 3) ПОВИННІ мати власника, компенсуючий контроль і обов’язкову дату перегляду/завершення — інакше «тимчасове» стає вічним технічним боргом.'
        },
        {
          term: 'Відділення рішення від реалізації',
          detail:
            'ADR фіксує *чому* ми обрали FlexConnect Local Switching для віддалених виробничих майданчиків — а НЕ кожен окремий рядок CLI. Детальні шаблони IOS-XE/AOS-10 живуть у версійованих репозиторіях Git/LLD із посиланням, залишаючи ADR зрозумілим і для керівництва, і для аудиторів.'
        }
      ],
      architectureDetails: [
        'Явно фіксуйте відхилені альтернативи: опис того, чому програли «Варіант A: Central Local Mode» та «Варіант C: хмарні SMB AP» (наприклад, RTT/ризик зупинки через WAN проти браку масштабу ISE/Enterprise), не дає новим працівникам знову відкривати закриті дискусії без нових фактів.',
        'Міждоменне погодження Design Authority: розсилайте бездротові ADR до Security (WPA3/PMF/гостьовий DMZ/WIPS), Facilities/OT (кріплення в холоді/fail-safe AGV), Network Core (mGig/PoE/VLAN/DHCP) та Ops (моніторинг/runbooks) ДО того, як закупівлі зафіксують CapEx.',
        'Передумова та ризик: ніколи не ставте ADR статус `Accepted` без доказу операційної готовності (результат пілоту, шлях відкату та план закриття прогалин у навичках підтримки). Схвалені «на папері» теоретичні ADR розпадаються на першому реальному розгортанні.',
        'Детермінований відкат: зберігайте ADR у Git поруч із мережевими шаблонами; коли припущення змінюються (наприклад, ЄС відкриває верхній 6 GHz або списується парк сканерів), позначайте старий ADR `Superseded by ADR-XXXX` замість перезапису історії — зберігаючи чистоту аудиту.'
      ],
      cliTitles: [
        'Приклад шаблону бездротового ADR у Markdown (Simulated Artifact)',
        'Валідатор метаданих керування ADR на Python (Simulated)'
      ],
      expected:
        'Simulated evidence: шаблон ADR фіксує контекст, 3 варіанти, явні мінуси, компенсуючі контролі та тригери перегляду на <1 сторінці; скрипт CI lint перевіряє обов’язкові розділи керування до розгляду Design Authority (Device tested: 0).',
      comparisonTable: {
        title: '60-сторінковий дамп HLD проти гострого 1–2-сторінкового ADR Principal',
        headers: ['Атрибут', 'Роздутий вендорський HLD', '1–2-сторінковий ADR Principal'],
        rows: [
          ['Читабельність', 'Керівники прогортають маркетингову воду', 'Повністю читається за 5 хв до CAB'],
          ['Компроміси', 'Ховає мінуси; удає, що вендор ідеальний', 'Прямо перелічує недоліки та компенсуючі заходи'],
          ['Простежуваність', 'Перезаписані файли (`final_v7_NEW.docx`)', 'Незмінна історія Git (`Superseded by ADR-XXXX`)'],
          ['Контроль винятків', 'Похована виноска, про яку всі забули', 'Жорстка дата завершення + власник + тригер списання']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий менеджер просить розвернути затверджену бездротову архітектуру через 4 місяці після підписання без жодних нових технічних фактів',
          causes: [
            'Початкове рішення жило лише в листах/усних зустрічах без письмового ADR, який фіксує, чому альтернативи відхилили.'
          ],
          resolution: [
            'Спокійно поділіться затвердженим ADR; запитайте, яке саме обмеження, ціна чи припущення змінилися з моменту погодження — підтримайте новий ADR *лише за умови*, що нові факти спростовують старі драйвери.'
          ]
        },
        {
          symptom: 'Засідання Design Authority застрягають на тижні, бо Security, Ops і Finance сперечаються про сторонні деталі на одній зустрічі',
          causes: [
            'ADR змішує стратегічне рішення з низькорівневим синтаксисом CLI або не має заздалегідь розісланих варіантів і відповідального за фінальне слово.'
          ],
          resolution: [
            'Розішліть 1-сторінковий ADR за 48 год для асинхронних коментарів, відокремте «Рішення» від «LLD реалізації», призначте єдиного власника фінального рішення (DACI/RACI) і обмежте зустріч 30 хвилинами.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ви пишете 1-сторінкові Architecture Decision Records (ADR) замість традиційних 80-сторінкових HLD?',
          a: 'B1-B2: Ніхто уважно не читає 80-сторінковий документ, тому погані рішення проходять непоміченими. 1-сторінковий запис рішення ясно показує вибір, відхилені варіанти та ризики, щоб усі дійшли згоди. Senior Detail: Традиційні HLD ховають критичні рішення всередині шаблонних підручникових схем. ADR ізолює ОДНЕ вагоме рішення (наприклад, FlexConnect vs Local, EAP-TLS vs TEAP, EU 40 vs 80 MHz 6 GHz) із контекстом, 3 варіантами, явними мінусами, компенсуючими контролями та тригерами перегляду — усе зберігається в Git, щоб майбутні команди розуміли, *чому* зроблено саме так. Компроміс: вам усе одно потрібні окремі LLD, карти кабелювання й runbooks для виконання — ADR доповнюють, а не замінюють робочі документи.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ви оформляєте «тимчасовий» виняток із безпеки Wi-Fi на прохання бізнесу — наприклад, WPA2-PSK для 40 старих складських принтерів?',
          a: 'B1-B2: Я схвалюю його лише як задокументований ізольований виняток із кінцевою датою та жорсткими лімітами фаєрвола, щоб він не залишився назавжди. Senior Detail: Випустіть Exception ADR із трьома елементами: (1) бізнес-власник, який приймає залишковий ризик (погоджено SecOps), (2) суворі компенсуючі контролі (окрема VLAN, MAC/ACL лише до print-сервера TCP/9100, жодного руху east-west, сильний унікальний PSK зі зміною при вибутті), та (3) жорстка дата завершення (наприклад, 12 місяців), прив’язана до бюджету заміни принтерів. Щоквартально відстежуйте винятки, щоб технічний борг лишався видимим для керівництва.',
          difficulty: 'Senior'
        },
        {
          q: 'На комітеті Design Authority VP of Engineering просуває дешевше рішення, яке, на вашу думку, провалить продакшн SLA. Як ви захищаєте свою позицію?',
          a: 'B1-B2: Я ніколи не кажу «це погана ідея» — я ставлю обидва варіанти поруч із реальними ризиками, ціною простою та грошима, які знадобляться на виправлення пізніше. Senior Detail: Перекладіть технічний ризик у бізнес-експозицію всередині ADR: Варіант A економить €80k CapEx сьогодні, але несе ризик аварій/переробок на €250k/рік у простоях складу та тікетах; Варіант B коштує на €80k дорожче одразу з чіткою мітигацією. Прямо запитайте бізнес-власника: «Якщо ми обираємо Варіант A, чи готові ви підписати прийняття залишкового ризику та нижчого SLA?» Це переводить дискусію з площини его у прозору відповідальність за ризики.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли архітектору Principal варто сказати: «Для цього ADR НЕ потрібен — просто стандартизуйте й рухайтеся далі»?',
          a: 'B1-B2: Бережіть записи рішень для великих, дорогих або важких для скасування виборів — не топіть команду в паперах через дрібниці. Senior Detail: Пишіть ADR, коли вибір дорого відкотити, він зачіпає кілька команд/майданчиків, несе ризик безпеки/регулятора або задає глобальний стандарт (режим комутації, протокол auth, вендор WLC, політика каналів 6 GHz, гостьовий DMZ). Пропускайте ADR для дрібних локальних операційних правок (наприклад, формат опису AP) — вирішуйте їх легким PR-рев’ю в репозиторії стандартів. Надмірна бюрократія гальмує доставку й породжує тіньове IT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: напишіть один реальний бездротовий ADR (ліміт — 1 сторінка)',
        objectives: [
          'Чітко сформулювати варіанти, компроміси, компенсуючі контролі та тригери строку дії',
          'Пройти автоматичну перевірку розділів CI lint'
        ],
        steps: [
          'Оберіть одну тему: (a) 40 MHz vs 80 MHz EU 6 GHz, (b) EAP-TLS vs TEAP v1 або (c) перемикання Cisco→Aruba цілою будівлею vs поверхом.',
          'Складіть усі 6 обов’язкових розділів у межах 400 слів — обов’язково прописавши мінуси ВАШОГО власного переможного варіанта.',
          'Запустіть змодельований Python-скрипт ADR lint проти вашої чернетки.'
        ]
      }
    },
    {
      title: 'Przywództwo w Design Authority: pisanie zwięzłych bezprzewodowych Architecture Decision Records (ADR)',
      designBrief:
        'Ustrukturyzuj zwięzłe, łatwe do obrony 1–2-stronicowe bezprzewodowe ADR obejmujące Kontekst, Czynniki decyzyjne, Oceniane opcje, Jawne kompromisy, Warunki/Rollback, Wpływ na bezpieczeństwo/regulacje i Wyzwalacze przeglądu/wygaśnięcia.',
      overview:
        'Młodsi inżynierowie tworzą 60-stronicowe kopiowane HLD, których nikt nie czyta; architekci Principal piszą ostre **1–2-stronicowe Architecture Decision Records (ADR)**, które czynią nieodwracalne decyzje identyfikowalnymi, uczciwie pokazują odrzucone opcje i zapobiegają powtarzaniu tych samych sporów („FlexConnect vs Local”, „EAP-TLS vs TEAP”, „Cisco vs Aruba”) co 6 miesięcy. Dobry ADR wprost zapisuje, **z czego zrezygnowaliśmy** i **jakie przesłanki zmuszą nas do powrotu do tematu**.',
      keyConcepts: [
        {
          term: 'Anatomia możliwego do obrony ADR',
          detail:
            'Każdy ADR mieści się na 1–2 stronach: (1) Tytuł + Status (`Proposed` / `Accepted` / `Superseded`) + Data; (2) Kontekst i ograniczenia; (3) Drivery (SLA, budżet, regulacje, kompetencje Ops); (4) Rozważane opcje (min. 3 wraz z Do Nothing); (5) Decyzja + jawne kompromisy/ryzyka; (6) Weryfikacja i wyzwalacz rewizji.'
        },
        {
          term: 'Wyjątki wymagają daty wygaśnięcia',
          detail:
            'Tymczasowe ustępstwa (np. utrzymanie starego SSID dla skanerów bez PMF w 5 GHz lub odłożenie switchy mGig w Zakładzie 3) MUSZĄ mieć właściciela, kontrolę kompensacyjną oraz twardą datę wygaśnięcia/przeglądu — inaczej „tymczasowe” staje się stałym długiem technicznym.'
        },
        {
          term: 'Rozdzielenie decyzji od implementacji',
          detail:
            'ADR zapisuje *dlaczego* wybraliśmy FlexConnect Local Switching dla zdalnych fabryk — a NIE każdą linijkę CLI. Szczegółowe szablony IOS-XE/AOS-10 mieszkają w wersjonowanych repozytoriach Git/LLD podlinkowanych z ADR, dzięki czemu dokument jest czytelny dla zarządu i audytorów.'
        }
      ],
      architectureDetails: [
        'Jawnie zapisuj odrzucone alternatywy: wskazanie, czemu odpadły „Opcja A: Central Local Mode” i „Opcja C: chmurowe SMB AP” (np. RTT/ryzyko przestoju WAN vs brak skali ISE/Enterprise), hamuje nowych członków zespołu przed otwieraniem zamkniętych dyskusji bez nowych faktów.',
        'Przegląd międzydomenowy Design Authority: rozsyłaj bezprzewodowe ADR do Security (WPA3/PMF/DMZ gości/WIPS), Facilities/OT (montaż w chłodni/fail-safe AGV), Network Core (mGig/PoE/VLAN/DHCP) oraz Ops (monitoring/runbooks) ZANIM zakupy zablokują CapEx.',
        'Warunek wstępny i ryzyko: nigdy nie oznaczaj ADR jako `Accepted` bez dowodu gotowości operacyjnej (wynik pilotażu, ścieżka rollbacku, plan luki kompetencyjnej wsparcia). Papierowe ADR przybijane pieczątką upadają przy pierwszym wdrożeniu.',
        'Deterministyczne wycofanie: trzymaj ADR w Git razem z szablonami; gdy zmienią się założenia (np. UE otworzy górne 6 GHz lub znikną stare skanery), oznacz stary ADR jako `Superseded by ADR-XXXX` zamiast nadpisywać historię — zachowując przejrzystość audytu.'
      ],
      cliTitles: [
        'Przykładowy szablon bezprzewodowego ADR w Markdown (Simulated Artifact)',
        'Walidator metadanych ładu ADR w Pythonie (Simulated)'
      ],
      expected:
        'Simulated evidence: szablon ADR mieści kontekst, 3 opcje, jawne wady, kontrole kompensacyjne i wyzwalacze rewizji na <1 stronie; skrypt CI lint weryfikuje wymagane sekcje przed przeglądem Design Authority (Device tested: 0).',
      comparisonTable: {
        title: '60-stronicowy zrzut HLD vs zwięzły 1–2-stronicowy ADR Principal',
        headers: ['Atrybut', 'Rozdmuchany HLD vendora', '1–2-stronicowy ADR Principal'],
        rows: [
          ['Czytelność', 'Dyrektorzy pomijają marketingowe lanie wody', 'W pełni przeczytany w 5 min przed CAB'],
          ['Kompromisy', 'Ukrywa wady; udaje, że vendor jest idealny', 'Wprost wskazuje minusy i kontrole kompensacyjne'],
          ['Śledzenie zmian', 'Nadpisane pliki (`final_v7_NEW.docx`)', 'Niezmienna historia Git (`Superseded by ADR-XXXX`)'],
          ['Kontrola wyjątków', 'Zakopany przypis, o którym wszyscy zapomnieli', 'Twarda data wygaśnięcia + właściciel + cel wymiany']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy menedżer prosi o odwrócenie zatwierdzonej architektury Wi-Fi 4 miesiące po podpisaniu bez żadnych nowych dowodów technicznych',
          causes: [
            'Pierwotna decyzja istniała tylko w mailach/rozmowach bez pisemnego ADR opisującego, czemu odrzucono inne opcje.'
          ],
          resolution: [
            'Spokojnie udostępnij zatwierdzony ADR; zapytaj, które konkretne ograniczenie, koszt lub założenie uległo zmianie — otwórz nowy ADR *wyłącznie wtedy*, gdy nowe fakty unieważniają stare przesłanki.'
          ]
        },
        {
          symptom: 'Spotkania Design Authority przeciągają się tygodniami, bo Security, Ops i Finance spierają się o niezwiązane detale na jednym spotkaniu',
          causes: [
            'ADR miesza decyzję strategiczną ze składnią CLI albo brakuje wcześniejszej dystrybucji opcji i jednej osoby podejmującej decyzję.'
          ],
          resolution: [
            'Roześlij 1-stronicowy ADR 48 h wcześniej pod komentarze asynchroniczne, oddziel „Decyzję” od „LLD wdrożenia”, wskaż jednego właściciela decyzji (DACI/RACI) i ogranicz przegląd do 30 minut.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego piszesz 1-stronicowe Architecture Decision Records (ADR) zamiast tradycyjnych 80-stronicowych HLD?',
          a: 'B1-B2: Nikt nie czyta uważnie 80-stronicowego dokumentu, więc złe decyzje przemykają niezauważone. 1-stronicowy zapis jasno pokazuje wybór, odrzucone opcje i ryzyka, dzięki czemu wszyscy się zgadzają. Senior Detail: Tradycyjne HLD chowają kluczowe wybory pod ogólnikowymi schematami z szablonów. ADR wyodrębnia JEDNĄ istotną decyzję (np. FlexConnect vs Local, EAP-TLS vs TEAP, EU 40 vs 80 MHz 6 GHz) wraz z kontekstem, 3 opcjami, jawnymi wadami, kontrolami kompensacyjnymi i wyzwalaczami rewizji — przechowywaną w Git dla przyszłych zespołów. Kompromis: nadal potrzebne są osobne LLD, mapy okablowania i runbooki wykonawcze — ADR uzupełniają, a nie zastępują dokumentację techniczną.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak podchodzisz do „tymczasowego” wyjątku bezpieczeństwa Wi-Fi żądanego przez biznes — np. WPA2-PSK dla 40 starych drukarek magazynowych?',
          a: 'B1-B2: Zatwierdzam go wyłącznie jako udokumentowany, odizolowany wyjątek z datą końca i ścisłym firewallem, żeby nie został na stałe. Senior Detail: Wystaw Exception ADR zawierający: (1) właściciela biznesowego akceptującego ryzyko szczątkowe (z podpisem SecOps), (2) ścisłe kontrole kompensacyjne (dedykowany VLAN, MAC/ACL ograniczony do serwera druku TCP/9100, brak ruchu east-west, silny unikalny PSK rotowany przy odejściu) oraz (3) twardą datę wygaśnięcia (np. 12 miesięcy) powiązaną z budżetem wymiany drukarek. Przeglądaj wyjątki co kwartał, utrzymując dług techniczny na widoku zarządu.',
          difficulty: 'Senior'
        },
        {
          q: 'Na posiedzeniu Design Authority VP of Engineering forsuje tańsze rozwiązanie, które Twoim zdaniem nie spełni SLA produkcji. Jak bronisz swojego stanowiska?',
          a: 'B1-B2: Nigdy nie mówię „to zły pomysł” — kładę obie opcje obok siebie z realnymi ryzykami, kosztem przestoju i pieniędzmi potrzebnymi później na naprawę. Senior Detail: Przełóż ryzyko techniczne na ekspozycję biznesową w ADR: Opcja A oszczędza 80 tys. EUR CapEx dziś, ale niesie ryzyko awarii/poprawek rzędu 250 tys. EUR/rok w przestojach magazynu i zgłoszeniach; Opcja B kosztuje 80 tys. EUR więcej na starcie z jasną mitigacją. Zapytaj wprost właściciela biznesowego: „Jeśli wybierzemy Opcję A, czy akceptuje Pan/Pani formalnie ryzyko szczątkowe i wolniejsze SLA?” To przenosi debatę z ego na odpowiedzialne zarządzanie ryzykiem.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy architekt Principal powinien powiedzieć: „Ten ADR NIE jest potrzebny — po prostu ustandaryzujmy i idźmy dalej”?',
          a: 'B1-B2: Oszczędzaj dokumenty decyzyjne na duże, drogie albo trudne do cofnięcia wybory — nie zalewaj zespołu papierologią przy drobiazgach. Senior Detail: Twórz ADR, gdy decyzja jest kosztowna do odwrócenia, obejmuje wiele zespołów/lokalizacji, dotyka bezpieczeństwa/regulacji albo tworzy globalny standard (tryb przełączania, protokół auth, producent WLC, polityka kanałów 6 GHz, gościnny DMZ). Pomiń ADR dla błahych usprawnień operacyjnych (np. zmiana konwencji opisu AP) — załatwiaj je lekkim PR w repozytorium standardów. Nadmiar biurokracji spowalnia zespół i napędza shadow IT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: napisz jeden realistyczny bezprzewodowy ADR (limit 1 strony)',
        objectives: [
          'Zwięźle opisz opcje, kompromisy, kontrole kompensacyjne i daty wygaśnięcia',
          'Przejdź automatyczną kontrolę sekcji CI lint'
        ],
        steps: [
          'Wybierz jeden temat: (a) 40 MHz vs 80 MHz EU 6 GHz, (b) EAP-TLS vs TEAP v1 lub (c) przełączenie Cisco→Aruba całym budynkiem vs piętrem.',
          'Napisz wszystkie 6 obowiązkowych sekcji w limicie 400 słów — wymuszając podanie wad TWOJEJ zwycięskiej opcji.',
          'Uruchom symulowany skrypt Python ADR lint na swoim szkicu.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. wifi-int-automation-api-ops-story
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-automation-api-ops-story',
    {
      title: 'Презентація історії автоматизації Wi-Fi: Python/API-аудити, дашборди телеметрії та перемоги в MTTR',
      designBrief:
        'Оформіть практичну, підтримувану автоматизацію бездротових мереж (RESTCONF/NETCONF на C9800, read-only API-аудити Catalyst Center/Aruba Central, перевірки дрейфу/PoE/сертифікатів) навколо вимірюваної економії часу/MTTR без перебільшень і крихких скриптів.',
      overview:
        'Інтерв’юери люблять історії про автоматизацію — і миттєво викривають фальшиві заяви «я все автоматизував» запитаннями про **ліміти запитів (rate limits), пагінацію, dry-run запобіжники, ідемпотентність, керування секретами та що відбулося, коли API повернув HTTP 429 або частково впав**. Будуйте розповідь навколо **високорентабельних read-only аудитів на старті** (виявлення зниження PoE, хибних тегів, нестандартних RF-профілів, прострочених сертифікатів RADIUS на 2 000 AP) і лише потім переходьте до контрольованих змін із погодженням людиною та відкатом.',
      keyConcepts: [
        {
          term: 'Read-only аудити перед авто-виправленням',
          detail:
            'Найвищий ROI і найменший радіус ураження дає щоденне виявлення дрейфу: пошук AP на хибних Policy Tags, портів зі зниженим PoE, несподіваних відкритих/старих SSID, невідповідних прошивок або проходів із високими повторами на 50 майданчиках — формування одного конкретного тікета замість тихої зміни продакшену.'
        },
        {
          term: 'Промислова гігієна API',
          detail:
            'Справжні скрипти обробляють пагінацію, закінчення/оновлення токенів, експоненційний backoff із джитером на HTTP `429`/`5xx`, сувору перевірку TLS-сертифікатів (`verify=True`, ніколи не вимикайте в проді!), змінні оточення/сховище секретів (нуль зашитих паролів!), read-only акаунти RBAC і детерміновані прапорці `--dry-run`.'
        },
        {
          term: 'Чесні метрики до/після (без вигаданого ROI)',
          detail:
            'Подавайте виміряний операційний ефект — або чітко позначені ілюстративні оцінки під час тренувань: наприклад, «Скоротили щотижневий аудит PoE/тегів на 50 майданчиках із ~4 годин ручного CLI до ~2 хвилин JSON-звіту, ловлячи дрейф до понеділкових змін». Ніколи не вигадуйте статистику роботодавця.'
        }
      ],
      architectureDetails: [
        'Вибір транспорту: на Catalyst 9800 (IOS-XE) використовуйте RESTCONF/NETCONF (моделі `YANG`) або потокову телеметрію (MDT) для структурованого стану/конфігу; для інвентарю парку й контексту Assurance використовуйте REST API Catalyst Center (`/dna/intent/api/v1/*`) замість крихкого парсингу SSH-таблиць там, де є структуровані API.',
        'Безпечний запобіжник радіуса ураження для запису: увімкніть `--dry-run` за замовчуванням, явний білий список канарейки (`--max-changes 5`), JSON-знімок до зміни, ідемпотентний diff (НЕ шліть незмінний стан!) та автоматичну зупинку при перевищенні порога помилок.',
        'Передумова та ризик: ніколи не комітьте паролі контролерів, bearer-токени або приватні ключі API у Git і не вимикайте перевірку TLS (`verify=False`) назавжди в продакшн-пайплайнах; зберігайте секрети у vault / CI secret store і видавайте мінімальний RBAC (`Observer`/read-only для колекторів).',
        'Детермінований відкат: тримайте пайплайни read-only аудиту відокремленими від скриптів виправлення; для кожного погодженого write-плейбука зберігайте точний JSON payload до зміни у сховищі з міткою часу, щоб автоматично повернути попередні теги/профілі, якщо KPI після перевірки впадуть.'
      ],
      cliTitles: [
        'Безпечний read-only аудитор дрейфу тегів AP та PoE на C9800 (Python — Simulated Data)',
        'Шаблон read-only ендпоінта RESTCONF / YANG на C9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: офлайн-аудитор дрейфу детерміновано виявляє як повернення на `default-policy-tag`, так і статус живлення `POE_DERATED`, не торкаючись живих контролерів; шаблон RESTCONF використовує read-only облікові дані зі змінних оточення + закріплений корпоративний Root CA до лабораторної адреси RFC 5737 (Device tested: 0).',
      comparisonTable: {
        title: 'Крихкий скрипт проти промислової історії автоматизації Wi-Fi',
        headers: ['Критерій', 'Хобі-скрипт (червоний прапорець)', 'Промислова інженерія (зелений прапорець)'],
        rows: [
          ['Охоплення', 'Сам усе виправляє наживо за cron', 'Спершу read-only аудит дрейфу; запис лише з канарейкою + dry-run'],
          ['Auth і TLS', 'Зашитий пароль admin + `verify=False`', 'Токен read-only RBAC із vault + перевірка CA-сертифіката'],
          ['Режим відмови', 'Тихо падає або зациклюється на HTTP 429', 'Пагінація, тайм-аут, backoff, алерт на порожні запуски'],
          ['Подача на інтерв’ю', '«Я написав скрипт, щоб було простіше»', '«Прибрав ручні щотижневі звірки; нуль випадкових пушів; рев’ю в Git»']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дашборд планової автоматизації раптово показує «0 AP із дрейфом на 50 майданчиках» (фальшивий зелений!)',
          causes: [
            'Термін дії API-токена минув або повернуто HTTP 401/403, а скрипт мовчки проковтнув виняток і видав порожній список.',
            'Обмеження пагінації повернуло лише першу сторінку (наприклад, 500 із 2 000 AP).'
          ],
          resolution: [
            'Падайте голосно на відповідях не-200, перевіряйте очікуваний мінімум інвентарю (наприклад, `assert len(aps) >= 1800`), моніторте свіжість останнього успішного запуску та явно логуйте кількість сторінок пагінації.'
          ]
        },
        {
          symptom: 'Плейбук запису падає посеред оновлення 40 AP під час вікна rate-limit (`HTTP 429`)',
          causes: [
            'Необмежений паралельний цикл POST/PUT перевантажив API-шлюз контролера або ліміти Catalyst Center.'
          ],
          resolution: [
            'Поважайте заголовки `Retry-After` з експоненційним backoff, обмежуйте паралельність, робіть ідемпотентні перевірки (щоб повторний запуск пропускав уже відповідні AP) і виводьте точний частковий результат для людини.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть проєкт автоматизації Wi-Fi, який ви б збудували найпершим для компанії на 50 майданчиків і 2 000 AP — і чому НЕ авто-виправлення в перший день?',
          a: 'B1-B2: Почніть з автоматичної *перевірки* помилок на всіх майданчиках щоранку, перш ніж дозволити скрипту *змінювати* живий Wi-Fi самому. Senior Detail: Read-only скрипти аудиту дають 80% операційної користі з 0% ризику аварії: витягають інвентар AP через API RESTCONF / Catalyst Center / Aruba Central, звіряють очікувані Policy/Site/RF теги, ловлять сиріт на `default-policy-tag`, позначають `Degraded` PoE, знаходять старі базові швидкості чи сертифікати, строк яких спливає, і публікують diff-звіт / тікет ITSM. Лише після 90 днів чистих запусків без хибних спрацьовувань пропонуйте погоджені людиною PR-зміни під `--dry-run`. Компроміс: авто-виправлення економить більше рутини, але один неперевірений баг миттєво масштабується на 2 000 AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Що найчастіше ламається, коли джуніори переносять Python-скрипт для Wi-Fi із лабу на 2 AP у продакшн на 2 000 AP?',
          a: 'B1-B2: Скрипти, які працюють на 2 AP, стикаються з повільними відповідями, лімітами сторінок, простроченими логінами й частковими помилками на 2 000 AP. Senior Detail: П’ять класичних провалів продакшену: (1) відсутня пагінація (тихий аудит лише перших 100–500 AP); (2) завершення токена посеред довгого прогону; (3) HTTP 429 rate-limit / тайм-аути без retry backoff; (4) `except Exception: pass`, який малює фальшиво-зелений «0 проблем» дашборд; (5) крихкий парсинг екранів SSH, що ламається після мінорних змін форматування IOS-XE замість використання моделей YANG/RESTCONF JSON. Завжди перевіряйте поведінку на масштабі й ставте перевірку мінімуму записів (`len(aps)` > порога).',
          difficulty: 'Senior'
        },
        {
          q: 'Як ви керуєте обліковими даними та перевіркою TLS у корпоративному пайплайні аудиту Wi-Fi на рев’ю в InfoSec?',
          a: 'B1-B2: Ніколи не кладіть паролі в код і ніколи не вимикайте перевірку сертифікатів просто щоб зникла помилка. Senior Detail: Використовуйте окремі сервісні акаунти з мінімальним RBAC лише на читання (`Observer`/телеметрія), зберігайте й ротуйте секрети у vault або захищених змінних CI (ніколи не коміти в Git чи текстові бекапи `.env`), та підключайте внутрішній корпоративний Root/Intermediate CA (`verify="/path/ca.pem"`) замість `verify=False`. Логуйте ідентичність скрипта й correlation ID для SIEM без друку bearer-токенів у stdout.',
          difficulty: 'Principal'
        },
        {
          q: 'Яких пасток варто уникати, презентуючи перемоги в MTTR чи заощадженому часі на співбесіді рівня Principal?',
          a: 'B1-B2: Ніколи не вигадуйте фальшиві відсотки — чесно поясніть, як ви міряли час до і після, і поділіться тим, що пішло не так по дорозі. Senior Detail: Сильні історії прив’язують інженерні рішення до реалістичних метрик (наприклад, графік ручної звірки проти часу авто-запуску, які класи дрейфу спіймали до аварій, як команда NOC перейняла інструмент) і відверто згадують один складний урок (наприклад, додавання assert проти фальшивих зелених запусків після простроченого токена або свідома відмова від авто-виправлення ризикованого параметра RF). Чесність під уточнювальними запитаннями дає набагато більше довіри, ніж дуті заяви «зекономив 99% усіх аварій».',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: загартуйте read-only скрипт аудиту Wi-Fi для безпеки продакшену',
        objectives: [
          'Реалізувати логіку дрейфу, перевірку мінімальної кількості рядків і структурований JSON-вивід',
          'Задокументувати контролі гігієни API для перевірки SecOps'
        ],
        steps: [
          'Запустіть змодельований Python-скрипт аудиту дрейфу й додайте assert `len(ap_records) > 0` (захист від фальшивих зелених порожніх прогонів).',
          'Концептуально додайте запобіжник `MAX_FAILURES` circuit breaker і банер `--dry-run`.',
          'Складіть 60-секундну презентацію для співбесіди: Проблема -> Безпечний дизайн -> Запобіжники -> Вимірюваний результат -> Винесений урок.'
        ]
      }
    },
    {
      title: 'Prezentacja Twojej historii automatyzacji Wi-Fi: audyty Python/API, dashboardy telemetrii i zyski MTTR',
      designBrief:
        'Przedstaw praktyczną, łatwą w utrzymaniu automatyzację Wi-Fi (RESTCONF/NETCONF na C9800, audyty read-only API Catalyst Center/Aruba Central, sprawdzanie dryfu/PoE/certyfikatów) wokół mierzalnych oszczędności czasu/MTTR bez przesady i kruchych skryptów.',
      overview:
        'Rekruterzy uwielbiają historie automatyzacji — i błyskawicznie demaskują hasła „wszystko zautomatyzowałem” pytaniami o **limity zapytań (rate limits), paginację, strażniki dry-run, idempotentność, zarządzanie sekretami oraz zachowanie przy HTTP 429 lub częściowej awarii**. Oprzyj narrację na **audytach read-only o wysokim ROI** (wyłapywanie obniżonego PoE, złych tagów, niestandardowych profili RF, wygasających certyfikatów RADIUS na 2 000 AP) zanim przejdziesz do kontrolowanych poprawek z akceptacją człowieka i rollbackiem.',
      keyConcepts: [
        {
          term: 'Audyty read-only przed auto-naprawą',
          detail:
            'Najwyższy zwrot przy zerowym ryzyku przestoju daje codzienna detekcja dryfu: wyłapywanie AP ze złymi Policy Tagami, portów z obniżonym PoE, nieoczekiwanych otwartych/starych SSID, niezgodnego firmware lub alejek z wysokimi retransmisjami w 50 obiektach — tworzenie jednego konkretnego biletu zamiast cichej modyfikacji produkcji.'
        },
        {
          term: 'Produkcyjna higiena API',
          detail:
            'Prawdziwe skrypty obsługują paginację, wygasanie/odświeżanie tokenów, wykładniczy backoff z jitterem dla HTTP `429`/`5xx`, ścisłą walidację certyfikatów TLS (`verify=True`, nigdy nie wyłączane na produkcji!), zmienne środowiskowe/vault (zero zahardkodowanych haseł!), konta RBAC read-only i deterministyczne flagi `--dry-run`.'
        },
        {
          term: 'Uczciwe metryki przed/po (bez zmyślonego ROI)',
          detail:
            'Przedstawiaj realnie zmierzony wpływ — albo jawnie oznaczone przykłady ćwiczeniowe: np. „Skróciliśmy cotygodniowy audyt PoE/tagów w 50 zakładach z ~4 h ręcznego CLI do ~2 min raportu JSON, wykrywając dryf przed poniedziałkową zmianą”. Nigdy nie wymyślaj statystyk pracodawcy.'
        }
      ],
      architectureDetails: [
        'Dobór transportu: na Catalyst 9800 (IOS-XE) stosuj RESTCONF/NETCONF (modele `YANG`) lub telemetrię strumieniową (MDT) dla ustrukturyzowanych danych; do inwentarza i kontekstu Assurance używaj REST API Catalyst Center (`/dna/intent/api/v1/*`) zamiast kruchego scrapowania tabel SSH.',
        'Bezpiecznik promienia rażenia dla zapisu: domyślny `--dry-run`, jawna biała lista kanarków (`--max-changes 5`), migawka JSON przed zmianą, idempotentny diff (NIE wypychaj niezmienionego stanu!) i automatyczne przerwanie po przekroczeniu progu błędów.',
        'Warunek wstępny i ryzyko: nigdy nie commituj haseł kontrolerów, tokenów bearer ani kluczy API do Git i nie wyłączaj na stałe sprawdzania TLS (`verify=False`) na produkcji; trzymaj sekrety w vault / zmiennych chronionych CI i stosuj najmniejsze uprawnienia RBAC (`Observer`/read-only dla kolektorów).',
        'Deterministyczne wycofanie: oddziel pipeline’y audytu read-only od skryptów naprawczych; dla każdego zatwierdzonego playbooka zapisu przechowuj dokładny JSON sprzed zmiany ze znacznikiem czasu, aby automatycznie przywrócić poprzednie tagi/profile przy spadku KPI.'
      ],
      cliTitles: [
        'Bezpieczny audytor read-only dryfu tagów AP i PoE na C9800 (Python — Simulated Data)',
        'Wzorzec read-only endpointu RESTCONF / YANG na C9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: audytor offline deterministycznie wykrywa zarówno powrót do `default-policy-tag`, jak i stan `POE_DERATED` bez dotykania żywych kontrolerów; wzorzec RESTCONF używa konta read-only ze zmiennych środowiskowych + przypiętego firmowego Root CA na adresie labowym RFC 5737 (Device tested: 0).',
      comparisonTable: {
        title: 'Kruchy skrypt vs produkcyjna historia automatyzacji Wi-Fi',
        headers: ['Wymiar', 'Skrypt hobbystyczny (czerwona flaga)', 'Inżynieria produkcyjna (zielona flaga)'],
        rows: [
          ['Zakres', 'Sam naprawia wszystko na żywo z crona', 'Najpierw audyt read-only; zapis tylko z kanarkiem + dry-run'],
          ['Auth i TLS', 'Zahardkodowane hasło admin + `verify=False`', 'Token read-only RBAC z vault + walidacja CA'],
          ['Tryb awarii', 'Umiera po cichu lub zapętla się na HTTP 429', 'Paginacja, timeout, backoff, alert na puste przebiegi'],
          ['Ujęcie na rozmowie', '„Napisałem skrypt, żeby było łatwiej”', '„Zlikwidowałem ręczne audyty; zero przypadkowych pushy; PR w Git”']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dashboard zaplanowanej automatyzacji nagle pokazuje „0 AP z dryfem w 50 zakładach” (fałszywa zieleń!)',
          causes: [
            'Token API wygasł lub zwrócił HTTP 401/403, a skrypt po cichu przechwycił wyjątek i wyemitował pustą listę.',
            'Limit paginacji zwrócił tylko pierwszą stronę (np. 500 z 2 000 AP).'
          ],
          resolution: [
            'Zgłaszaj głośny błąd dla odpowiedzi innych niż 200, sprawdzaj minimalną liczność inwentarza (np. `assert len(aps) >= 1800`), monitoruj świeżość ostatniego udanego uruchomienia i loguj liczbę stron paginacji.'
          ]
        },
        {
          symptom: 'Playbook zapisu pada w połowie aktualizacji 40 AP w oknie limitu zapytań (`HTTP 429`)',
          causes: [
            'Nielimitowana równoległa pętla POST/PUT przeciążyła bramkę API kontrolera lub limity Catalyst Center.'
          ],
          resolution: [
            'Respektuj nagłówek `Retry-After` z wykładniczym backoffem, ogranicz współbieżność, stosuj idempotentne porównanie stanu (by ponowne uruchomienie pominęło poprawne AP) i wypisz dokładny stan częściowego sukcesu do przeglądu człowieka.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz projekt automatyzacji Wi-Fi, który zbudowałbyś najpierw dla firmy z 50 oddziałami i 2 000 AP — i czemu NIE auto-naprawa od pierwszego dnia?',
          a: 'B1-B2: Zacznij od automatycznego *sprawdzania* błędów we wszystkich obiektach każdego ranka, zanim pozwolisz skryptowi *zmieniać* żywe Wi-Fi. Senior Detail: Audyty read-only dają 80% wartości operacyjnej przy 0% ryzyka awarii: pobierają inwentarz AP przez API RESTCONF / Catalyst Center / Aruba Central, weryfikują tagi Policy/Site/RF, wyłapują `default-policy-tag`, oznaczają `Degraded` PoE, wykrywają stare prędkości bazowe czy wygasające certyfikaty i tworzą diff-raport / bilet ITSM. Dopiero po 90 dniach bezbłędnych audytów proponuj zatwierdzane przez człowieka zmiany PR z `--dry-run`. Kompromis: auto-naprawa bardziej tnie ręczną pracę, lecz jeden błąd natychmiast skaluje się na 2 000 AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Co najczęściej psuje się, gdy młodsi inżynierowie przenoszą skrypt Python dla Wi-Fi z labu na 2 AP do produkcji z 2 000 AP?',
          a: 'B1-B2: Skrypty działające na 2 AP wpadają na wolne odpowiedzi, limity stron, wygasłe loginy i częściowe błędy przy 2 000 AP. Senior Detail: Pięć klasycznych wpadek: (1) brak paginacji (audyt tylko pierwszych 100–500 AP); (2) wygaśnięcie tokenu w połowie długiego przebiegu; (3) HTTP 429 rate-limit / timeouty bez retry backoff; (4) `except Exception: pass` generujący fałszywie zielone „0 problemów”; (5) kruche parsowanie SSH psujące się po drobnej zmianie formatu IOS-XE zamiast modeli YANG/RESTCONF JSON. Zawsze testuj zachowanie w skali i dodawaj asercję minimum rekordów (`len(aps)` > próg).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zarządzasz poświadczeniami i walidacją TLS w firmowym pipeline’ie audytu Wi-Fi przeglądanym przez InfoSec?',
          a: 'B1-B2: Nigdy nie wpisuj haseł w kodzie i nigdy nie wyłączaj sprawdzania certyfikatów tylko po to, aby zniknął błąd. Senior Detail: Używaj dedykowanych kont serwisowych z rolą RBAC wyłącznie do odczytu (`Observer`/telemetria), przechowuj/rotuj sekrety w vault lub chronionych zmiennych CI (nigdy w Git ani jawnych `.env`) i ładuj wewnętrzny pakiet Root/Intermediate CA (`verify="/path/ca.pem"`) zamiast `verify=False`. Loguj identyfikator skryptu i correlation ID do SIEM bez wypisywania tokenów bearer na stdout.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakich pułapek należy unikać podczas prezentowania zysków MTTR lub zaoszczędzonego czasu na rozmowie Principal?',
          a: 'B1-B2: Nigdy nie wymyślaj fałszywych procentów — wyjaśnij jasno, jak mierzyłeś czas przed i po, i powiedz, co poszło nie tak po drodze. Senior Detail: Dobre historie łączą decyzje z realistycznymi metrykami (np. harmonogram ręcznych sprawdzeń vs czas automatu, klasy dryfu wyłapane przed awariami, adopcja przez NOC) i szczerze podają jedną trudną lekcję (np. dodanie asercji przeciw fałszywej zieleni po wygaśnięciu tokenu albo świadomą rezygnację z auto-naprawy ryzykownego parametru RF). Uczciwość pod pytaniami pogłębiającymi buduje znacznie większe zaufanie niż przesadzone „uratowałem 99% awarii”.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: utwardź skrypt audytu Wi-Fi read-only pod bezpieczeństwo produkcji',
        objectives: [
          'Zaimplementuj logikę dryfu, asercję minimum wierszy i ustrukturyzowany JSON',
          'Udokumentuj mechanizmy higieny API do przeglądu SecOps'
        ],
        steps: [
          'Uruchom symulowany skrypt Python audytora dryfu i dodaj asercję `len(ap_records) > 0` (ochrona przed fałszywie zielonymi pustymi przebiegami).',
          'Zaprojektuj koncepcyjnie wyłącznik `MAX_FAILURES` oraz baner `--dry-run`.',
          'Przygotuj 60-sekundową prezentację na rozmowę: Problem -> Bezpieczny projekt -> Zabezpieczenia -> Mierzalny wynik -> Wyciągnięta lekcja.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. wifi-int-security-zero-trust-wlan
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-security-zero-trust-wlan',
    {
      title: 'Узгодження Wi-Fi із Zero Trust та ризиками CISO: SGT/DUR, Rogue/WIPS і сегментація Guest DMZ',
      designBrief:
        'Пов’яжіть контролі бездротової мережі безпосередньо з принципами Zero Trust за NIST SP 800-207: динамічна сегментація на основі ідентичності (Cisco SGT / Aruba DUR), законне виявлення rogue/WIPS проти ризикованого авто-стримування та справжня DMZ-ізоляція гостьового Wi-Fi.',
      overview:
        'CISO не цікавиться, яке підсилення патч-антени ви обрали — його цікавить **стримування радіуса ураження**, коли ноутбук, OT-принтер або телефон підрядника компрометується у Wi-Fi. Перекласти корпоративну WLAN на мову **Zero Trust (NIST SP 800-207: перевіряй явно, найменші привілеї, припускай злом)** означає піти від «однієї гігантської пласкої корпоративної VLAN» до **SGT / Downloadable User Roles (DUR) за ідентичністю**, **жорсткої ізоляції гостей (без досяжності RFC 1918)**, **законної видимості WIPS** та **шифрованих площин керування й контролю**.',
      keyConcepts: [
        {
          term: 'Мікросегментація: SGT (Cisco) і DUR (Aruba)',
          detail:
            'Статичні VLAN на відділ ламаються, коли користувачі мандрують між 50 майданчиками. Cisco TrustSec SGT (Security Group Tags через ISE) і Aruba User Roles / DUR (Downloadable User Roles) динамічно призначають політику найменших привілеїв під час автентифікації — блокуючи горизонтальне переміщення east-west (наприклад, доступ принтерів до ERP/контролерів домену) без розростання IP ACL.'
        },
        {
          term: 'Гостьовий Wi-Fi DMZ та ізоляція Peer-to-Peer',
          detail:
            'Гостьовий Wi-Fi НІКОЛИ не повинен бачити внутрішні мережі RFC 1918, інтерфейси керування чи інших гостей. Примусово ввімкніть клієнтську ізоляцію (блокування P2P), окремий гостьовий VRF / DMZ anchor або прямий локальний NAT-вихід в інтернет за фаєрволом, фільтрацію DNS та законний captive-portal/журналювання відповідно до локального законодавства (наприклад, GDPR).'
        },
        {
          term: 'Виявлення Rogue / WIPS проти юридичного ризику авто-стримування',
          detail:
            'Активне стримування передає підроблені кадри деавтентифікації в неліцензованому ефірі — що може випадково покласти мережі сусідніх компаній, екстрених служб чи медичних приладів і порушувати телеком-регулювання (наприклад, правила FCC або національні норми ЄС). За замовчуванням обирайте **пасивне виявлення + фізичний пошук/сповіщення**, якщо юристи прямо не погодили вузьке стримування!'
        }
      ],
      architectureDetails: [
        'Загартування площини керування: вимкніть Management-over-Wireless (MoW) на WLC, ізолюйте VLAN керування AP від користувацьких/гостьових підмереж, примусово використовуйте SNMPv3 AuthPriv + SSHv2 + RADIUS/TACACS+ RBAC та приберіть секрети з особистих людських акаунтів.',
        'Стримування пристроїв OT / IoT: headless-пристрої, не здатні запускати EAP-TLS (старі ваги, PLC, принтери, камери), належать до вузько обмежених MAC-auth/MAB + профайлінг VLAN/SGT/DUR політик, які дозволяють ЛИШЕ явні цільові IP/порти (за замовчуванням deny east-west!) — трактуйте MAC-адресу як слабкий ідентифікатор, ніколи не як автентифікацію.',
        'Передумова та ризик: глобальне ввімкнення жорстких правил SGACL/DUR або WIPS auto-contain без **етапу Monitor/Log-Only** може тихо заблокувати недокументований трафік OT/друку або створити юридичну відповідальність за глушіння ефіру сусідніх орендарів у бізнес-центрах.',
        'Детермінований відкат: упроваджуйте кожну нову політику SGT/DUR спершу в режимі `Monitor` / `Permit-and-Log`, переглядайте лічильники збігів 7–14 днів із власниками застосунків, і лише потім вмикайте `Deny` хвилями по майданчиках; тримайте в ISE однорядкову групову політику винятку/відкату для термінових бізнес-випадків.'
      ],
      cliTitles: [
        'Аудит загартування бездротової безпеки Catalyst 9800 (Simulated)',
        'Шаблон перевірки ACL гостьового DMZ Zero Trust (Simulated)'
      ],
      expected:
        'Simulated evidence: аудит підтверджує вимкнений MoW, активну ізоляцію P2P для гостей, вимкнений за замовчуванням rogue auto-contain та вихідний гостьовий ACL, що блокує RFC 1918 до дозволу DNS/HTTPS; точне розміщення живого ACL залежить від дизайну Central чи FlexConnect anchor (Device tested: 0).',
      comparisonTable: {
        title: 'Зіставлення контролів Wi-Fi із результатами CISO / Zero Trust',
        headers: ['Турбота CISO', 'Бездротовий контроль', 'Залишковий ризик / застереження'],
        rows: [
          ['Скомпрометовані паролі', 'EAP-TLS / TEAP v1 + жорсткий pinning сертифіката сервера через MDM', 'Потрібно захищати оновлення PKI/CA та CRL/OCSP'],
          ['Горизонтальний рух з ноутбука', 'Динамічний SGT (Cisco) / DUR (Aruba) + ізоляція P2P', 'Потрібен аудит у Monitor-mode, щоб не зламати легітимні програми'],
          ['Фальшива / evil-twin AP поруч', 'Пасивні сповіщення WIPS + перевірка сертифіката EAP-TLS + PMF', 'Авто-стримування несе юридичний ризик та побічні збої'],
          ['Перехід гостя/підрядника до ERP', 'Окремий Guest DMZ/VRF anchor + ACL заборони RFC 1918', 'Перевіряйте, що split-tunnel/Flex локальний вихід не протікає'],
          ['Підміна MAC чужим IoT', 'MAB + профайлінг + суворий whitelist ACL (default deny)', 'MAC легко підробити — обмежуйте доступні призначення!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сканер безпеки позначає сусідній офісний Wi-Fi роутер як «Critical Rogue», і NOC думає ввімкнути Auto-Contain',
          causes: [
            'Перекриття поверхів у мультиорендарському офісі — легітимна сусідня AP добиває по радіо, але НЕ підключена до вашої дротової LAN.'
          ],
          resolution: [
            'Ретельно класифікуйте (`On-Network Rogue` через перевірку порту/RLDP/MAC проти `External Neighbor`). НІКОЛИ не стримуйте автоматично чужу позамережеву AP; зосереджуйте реакцію виключно на неавторизованих пристроях, фізично підключених до корпоративних портів (вимикайте порт комутатора через 802.1X/NAC!).'
          ]
        },
        {
          symptom: 'Після впровадження суворої політики SGT/DUR для принтерів заводські принтери етикеток перестали отримувати завдання з ERP',
          causes: [
            'Примусове блокування `Deny` ввімкнули одразу без фази `Monitor`/логів, пропустивши недокументовану стару IP-адресу print-spooler або порт статусу SNMP.'
          ],
          resolution: [
            'Негайно поверніть правило в `Monitor/Permit-Log` для відновлення друку, зберіть точні логи пропущених потоків (`src/dst/port`), підтвердьте власника з командою застосунку, додайте мінімальний явний permit і лише потім знову вмикайте enforce.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Ваш CISO каже: «Хочемо Zero Trust Wi-Fi до Q4». Як ви перекладете це модне слово в 4 конкретні інженерні результати?',
          a: 'B1-B2: Zero Trust у Wi-Fi означає щоразу перевіряти, хто ви, давати лише точно потрібний доступ і блокувати поширення гостей чи заражених пристроїв убік. Senior Detail: Пряма прив’язка до NIST SP 800-207: (1) **Сильна ідентичність**: замініть паролі/PSK на взаємно-сертифікатний EAP-TLS (або TEAP v1 RFC 9930) + обов’язкові WPA3/PMF на 6 GHz; (2) **Мікросегментація найменших привілеїв**: динамічні політики Cisco SGT / Aruba DUR, що ріжуть рух east-west; (3) **Жорстка ізоляція меж**: блокування P2P + виділений Guest DMZ/VRF із нульовою досяжністю RFC 1918; (4) **Безперервний моніторинг**: сповіщення WIPS, телеметрія SIEM/ISE та автоматична перевірка posture (MDM compliance -> карантинна роль при застарілості). Компроміс: рухайтеся етапами Ідентичність -> Monitor-Mode -> Enforce; різке ввімкнення Zero Trust за ніч зупинить заводи.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ввімкнення автоматичного стримування WIPS Rogue («deauth-атаки») є небезпечною пасткою у бізнес-центрах і лікарнях?',
          a: 'B1-B2: Надсилання фальшивих сигналів відключення для глушіння сусіднього Wi-Fi здатне покласти чужі компанії — і в багатьох країнах це взагалі незаконно. Senior Detail: Автоматичне стримування активно інжектує підроблені кадри deauth/disassoc у неліцензованому RF. Це несе ризик порушення телеком-законодавства (штрафи FCC / національні норми спектра в ЄС), спричиняє побічний збій для медичних/платіжних/офісних мереж поруч і все одно не працює проти rogue із WPA3/PMF! Найкраща практика: знаходьте *On-Network* rogue, фізично підключені до ваших портів, і вимикайте **порт Ethernet** через NAC/port-security замість атак по ефіру.',
          difficulty: 'Principal'
        },
        {
          q: 'Керівник заводу стверджує, що фільтрації MAC (MAB) «достатньо безпечно» для 100 промислових IoT-планшетів. Як ви чисто відпрацюєте цей ризик?',
          a: 'B1-B2: MAC-адреса — це як ім’я на наліпці: будь-хто поруч може скопіювати її за секунди, тому це не справжній пароль. Senior Detail: MAB ідентифікує пристрої слабко й не дає криптографічного доказу автентичності. Для справді старого заліза без можливості 802.1X/EAP-TLS приймайте MAB ЛИШЕ як прагматичний компенсуючий контроль у парі з: (1) алертами аномалій профайлінгу ISE (різка зміна відбитка ОС/DHCP), (2) суворим найменшим SGT/DUR/ACL, що дозволяє доступ лише до точного IP/порту сервера (нуль інтернету/AD/east-west!), (3) окремою VLAN та (4) обов’язковим Exception ADR із вимогою підтримки EAP-TLS при заміні.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ви захистите архітектуру гостьового Wi-Fi, яка балансує вимоги DMZ від безпеки з ціною трафіку на віддалених заводах?',
          a: 'B1-B2: Повністю відріжте гостей від корпоративної мережі — або тунелюйте їх у центральну DMZ, або виводьте одразу в інтернет на місці, ніколи не змішуючи з офісним трафіком. Senior Detail: Порівняйте два перевірені патерни: (a) **Central Anchor/Tunnel у корпоративну DMZ**: максимізує єдину точку інспекції фаєрвола/логів/DLP, ідеально при дешевій смузі WAN і центральному виході в HQ; (b) **Локальний вихід на майданчику (Guest VRF + Branch FW NAT)**: економить WAN-смугу та затримку, жорстко ізолюючи гостей в окремому VRF/VLAN із забороною всіх RFC 1918 + ізоляцією P2P + хмарним DNS-фільтром + журналюванням за вимогами GDPR. Вибір залежить від пропускної здатності WAN, можливостей локального FW та місцевого законодавства.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 1-слайдова матриця ризиків Zero Trust Wi-Fi для умовного CISO',
        objectives: [
          'Перекласти 4 бездротові контролі у вимірюване зменшення радіуса ураження',
          'Обґрунтувати вимкнення порту комутатора замість RF auto-containment'
        ],
        steps: [
          'Перевірте змодельований ACL гостьового DMZ на прогалини (наприклад, витік IPv6 ULA/link-local або підміну локального DNS!).',
          'Опишіть 3-етапний графік впровадження `Monitor -> App Verify -> Enforce` для політики SGT або DUR принтерів/IoT.',
          'Сформулюйте у 2 реченнях, чому MAB — це класифікація, а НЕ автентифікація.'
        ]
      }
    },
    {
      title: 'Powiązanie Wi-Fi z Zero Trust i ryzykiem CISO: SGT/DUR, Rogue/WIPS i segmentacja Guest DMZ',
      designBrief:
        'Połącz mechanizmy sieci bezprzewodowej bezpośrednio z filarami Zero Trust wg NIST SP 800-207: dynamiczną segmentacją tożsamościową (Cisco SGT / Aruba DUR), legalnym wykrywaniem rogue/WIPS vs ryzykownym auto-containmentem oraz prawdziwą izolacją gościnnego DMZ.',
      overview:
        'CISO nie interesuje się zyskiem anteny patch — interesuje się **ograniczeniem promienia rażenia**, gdy laptop, drukarka OT albo telefon podwykonawcy zostanie przejęty w Wi-Fi. Przełożenie firmowej WLAN na **Zero Trust (NIST SP 800-207: weryfikuj jawnie, najmniejsze uprawnienia, zakładaj włamanie)** oznacza odejście od „jednego wielkiego płaskiego VLAN-u firmowego” w stronę **opartych na tożsamości SGT / Downloadable User Roles (DUR)**, **twardej izolacji gości (zero osiągalności RFC 1918)**, **legalnej widoczności WIPS** oraz **szyfrowanych płaszczyzn zarządzania i sterowania**.',
      keyConcepts: [
        {
          term: 'Mikrosegmentacja: SGT (Cisco) i DUR (Aruba)',
          detail:
            'Statyczne VLAN-y na dział zawodzą, gdy użytkownicy przemieszczają się między 50 lokalizacjami. Cisco TrustSec SGT (Security Group Tags przez ISE) i Aruba User Roles / DUR (Downloadable User Roles) dynamicznie nadają politykę najmniejszych uprawnień przy autoryzacji — blokując ruch boczny east-west (np. drukarki sięgające do ERP/DC) bez rozrostu list IP ACL.'
        },
        {
          term: 'Gościnny Wi-Fi DMZ i izolacja Peer-to-Peer',
          detail:
            'Gościnne Wi-Fi NIGDY nie może dotykać wewnętrznych sieci RFC 1918, interfejsów zarządzania ani innych gości. Wymuś izolację klientów (blokada P2P), dedykowany gościnny VRF / DMZ anchor albo lokalny breakout NAT za firewallem, filtrowanie DNS i zgodne z prawem (np. GDPR) logowanie portalu captive.'
        },
        {
          term: 'Wykrywanie Rogue / WIPS vs ryzyko prawne auto-containmentu',
          detail:
            'Aktywne blokowanie wysyła podrobione ramki deauth w nielicencjonowanym paśmie — może przypadkowo zakłócić sąsiednie firmy, służby ratunkowe lub sprzęt medyczny i naruszać przepisy telekomunikacyjne (np. FCC / krajowe normy w UE). Domyślnie stosuj **wykrywanie pasywne + fizyczne namierzanie/alert**, chyba że dział prawny wprost zatwierdzi wąskie blokowanie!'
        }
      ],
      architectureDetails: [
        'Utwardzenie płaszczyzny zarządzania: wyłącz Management-over-Wireless (MoW) na WLC, odizoluj VLAN zarządzania AP od sieci użytkowników/gości, wymuś SNMPv3 AuthPriv + SSHv2 + RADIUS/TACACS+ RBAC oraz usuń sekrety z prywatnych kont ludzkich.',
        'Izolacja urządzeń OT / IoT: urządzenia bez głowy niezdolne do EAP-TLS (stare wagi, PLC, drukarki, kamery) umieszczaj w wąsko ograniczonych politykach MAC-auth/MAB + profilowanie VLAN/SGT/DUR zezwalających WYŁĄCZNIE na jawne docelowe IP/porty (domyślnie deny east-west!) — traktuj MAC jako słaby identyfikator, nigdy uwierzytelnianie.',
        'Warunek wstępny i ryzyko: globalne włączenie restrykcyjnego SGACL/DUR lub WIPS auto-contain bez **etapu Monitor/Log-Only** potrafi po cichu wyciąć nieudokumentowany ruch OT/druku albo narazić firmę na odpowiedzialność za zagłuszanie sąsiednich najemców w biurowcach.',
        'Deterministyczne wycofanie: każdą nową politykę SGT/DUR uruchamiaj najpierw w trybie `Monitor` / `Permit-and-Log`, przeglądaj liczniki przez 7–14 dni z właścicielami aplikacji, a potem włączaj `Deny` falami po obiektach; utrzymuj w ISE jednoliniową politykę wyjątku/obejścia na pilne przypadki biznesowe.'
      ],
      cliTitles: [
        'Audyt utwardzenia bezpieczeństwa Wi-Fi na Catalyst 9800 (Simulated)',
        'Wzorzec weryfikacji ACL gościnnego DMZ Zero Trust (Simulated)'
      ],
      expected:
        'Simulated evidence: audyt potwierdza wyłączony MoW, aktywną izolację P2P gości, domyślnie wyłączony rogue auto-contain i wychodzący ACL blokujący RFC 1918 przed zezwoleniem na DNS/HTTPS; docelowe umieszczenie ACL zależy od architektury Central vs FlexConnect anchor (Device tested: 0).',
      comparisonTable: {
        title: 'Mapowanie kontroli Wi-Fi na cele CISO / Zero Trust',
        headers: ['Obawa CISO', 'Kontrola bezprzewodowa', 'Ryzyko szczątkowe / zastrzeżenie'],
        rows: [
          ['Wyłudzone hasła firmowe', 'EAP-TLS / TEAP v1 + ścisły pinning certyfikatu serwera w MDM', 'Należy chronić odnawianie PKI/CA oraz CRL/OCSP'],
          ['Ruch boczny przejętego laptopa', 'Dynamiczny SGT (Cisco) / DUR (Aruba) + izolacja P2P', 'Wymaga audytu Monitor-mode, by nie zepsuć legalnych aplikacji'],
          ['Fałszywy / evil-twin AP obok', 'Pasywne alerty WIPS + walidacja certyfikatu EAP-TLS + PMF', 'Auto-containment niesie ryzyko prawne i uboczne awarie'],
          ['Przeskok gościa do ERP', 'Dedykowany Guest DMZ/VRF anchor + ACL blokujący RFC 1918', 'Sprawdzaj brak wycieków na split-tunnel/lokalnym Flex breakout'],
          ['Podszycie MAC przez obce IoT', 'MAB + profilowanie + ścisła biała lista ACL (default deny)', 'MAC łatwo sfałszować — ograniczaj osiągalne cele!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skaner bezpieczeństwa oznacza sąsiedni biurowy router Wi-Fi jako „Critical Rogue” i NOC rozważa włączenie Auto-Contain',
          causes: [
            'Nakładanie się pięter w budynku wielonajemcowym — legalny AP sąsiada jest w zasięgu radia, ale NIE jest wpięty do Twojej sieci kablowej.'
          ],
          resolution: [
            'Klasyfikuj precyzyjnie (`On-Network Rogue` po porcie/RLDP/MAC vs `External Neighbor`). NIGDY nie blokuj automatycznie obcego AP spoza sieci; reaguj wyłącznie na nieautoryzowane urządzenia fizycznie podpięte do firmowych portów (wyłączaj port przez 802.1X/NAC!).'
          ]
        },
        {
          symptom: 'Po wdrożeniu restrykcyjnej polityki SGT/DUR dla drukarek fabryczne drukarki etykiet przestały dostawać zlecenia z ERP',
          causes: [
            'Przełączono od razu w `Deny` bez etapu `Monitor`/logów, pomijając nieudokumentowany adres print-spoolera albo port SNMP.'
          ],
          resolution: [
            'Natychmiast cofnij regułę do `Monitor/Permit-Log`, by przywrócić druk, zbierz brakujące przepływy (`src/dst/port`), potwierdź właściciela z zespołem aplikacji, dodaj minimalny jawny permit i dopiero ponownie egzekwuj.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Twój CISO mówi: „Chcemy Zero Trust Wi-Fi do Q4”. Jak przełożysz to hasło na 4 konkretne zadania inżynierskie?',
          a: 'B1-B2: Zero Trust w Wi-Fi oznacza każdorazowe sprawdzenie tożsamości, nadanie tylko niezbędnego dostępu i blokowanie gości oraz uszkodzonych urządzeń przed ruchem w bok. Senior Detail: Bezpośrednie mapowanie do NIST SP 800-207: (1) **Silna tożsamość**: zastąp hasła/PSK wzajemnymi certyfikatami EAP-TLS (lub TEAP v1 RFC 9930) + obowiązkowym WPA3/PMF na 6 GHz; (2) **Mikrosegmentacja najmniejszych uprawnień**: dynamiczne polityki Cisco SGT / Aruba DUR tnące ruch east-west; (3) **Twarda izolacja granic**: blokada P2P + dedykowany Guest DMZ/VRF bez dostępu do RFC 1918; (4) **Ciągły monitoring**: alerty WIPS, telemetria SIEM/ISE i automatyczny posture check (MDM -> kwarantanna przy braku zgodności). Kompromis: wdrażaj fazami Tożsamość -> Monitor-Mode -> Enforce; nagłe włączenie Zero Trust w jedną noc zatrzyma fabryki.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego włączenie automatycznego WIPS Rogue Containment („ataki deauth”) to niebezpieczna pułapka w biurowcach i szpitalach?',
          a: 'B1-B2: Wysyłanie fałszywych sygnałów rozłączenia do wyłączenia sąsiedniego Wi-Fi potrafi odciąć niewinne firmy — i bywa nielegalne w wielu krajach. Senior Detail: Auto-containment aktywnie wstrzykuje podrobione ramki deauth/disassoc w nielicencjonowanym widmie. Grozi naruszeniem prawa telekomunikacyjnego (kary FCC / krajowe reguły widma UE), ubocznym wyłączeniem sprzętu medycznego/płatniczego/biurowego, a i tak nie działa przeciwko rogue z WPA3/PMF! Dobra praktyka: koreluj rogue *On-Network* fizycznie wpięte do Twoich portów i wyłączaj **port Ethernet** przez NAC/port-security zamiast atakować eter.',
          difficulty: 'Principal'
        },
        {
          q: 'Kierownik zakładu przekonuje, że filtrowanie MAC (MAB) jest „wystarczająco bezpieczne” dla 100 przemysłowych tabletów IoT. Jak czysto adresujesz to ryzyko?',
          a: 'B1-B2: Adres MAC jest jak imię na naklejce — każdy obok może je skopiować w kilka sekund, więc nie jest to prawdziwe hasło. Senior Detail: MAB słabo identyfikuje urządzenia i nie daje żadnego dowodu kryptograficznego. Dla starego sprzętu bez wsparcia 802.1X/EAP-TLS akceptuj MAB WYŁĄCZNIE jako kontrolę kompensacyjną połączoną z: (1) alertami anomalii profilowania ISE (nagła zmiana odcisku OS/DHCP), (2) ścisłym SGT/DUR/ACL pozwalającym wyłącznie na wymagany IP/port serwera (zero internetu/AD/east-west!), (3) izolacją w osobnym VLAN-ie oraz (4) Exception ADR wymuszającym sprzęt z EAP-TLS przy wymianie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak obronisz architekturę gościnnego Wi-Fi równoważącą wymogi DMZ bezpieczeństwa z kosztami ruchu ze zdalnych zakładów?',
          a: 'B1-B2: Całkowicie odetnij gości od sieci firmowej — albo tuneluj ich do centralnego DMZ, albo wypuszczaj wprost do internetu na miejscu, nigdy nie mieszając z ruchem biurowym. Senior Detail: Porównaj dwa sprawdzone wzorce: (a) **Central Anchor/Tunnel do firmowego DMZ**: maksymalizuje pojedynczy punkt inspekcji firewalla/logowania/DLP, świetne przy tanim WAN i centralnym wyjściu z HQ; (b) **Lokalny breakout w oddziale (Guest VRF + Branch FW NAT)**: oszczędza pasmo WAN i opóźnienie, izolując gości w osobnym VRF/VLAN z blokadą RFC 1918 + izolacją P2P + chmurowym DNS + logowaniem zgodnym z GDPR. Wybór zależy od pojemności WAN, możliwości lokalnego FW i prawa krajowego.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 1-slajdowa macierz ryzyka Zero Trust Wi-Fi dla przykładowego CISO',
        objectives: [
          'Przełóż 4 kontrole Wi-Fi na mierzalną redukcję promienia rażenia',
          'Uzasadnij wyłączanie portu switcha zamiast RF auto-containmentu'
        ],
        steps: [
          'Przejrzyj symulowany ACL gościnnego DMZ pod kątem luk (np. wyciek IPv6 ULA/link-local lub przejęcie lokalnego DNS!).',
          'Rozpisz 3-etapowy harmonogram `Monitor -> App Verify -> Enforce` dla polityki SGT lub DUR drukarek/IoT.',
          'Wyjaśnij w 2 zdaniach, czemu MAB to klasyfikacja, a NIE uwierzytelnianie.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. wifi-int-star-worksheets-global-wlan
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-int-star-worksheets-global-wlan',
    {
      title: 'Робочі аркуші STAR: захист глобальних інцидентів та модернізацій Wi-Fi на 50 майданчиках',
      designBrief:
        'Підготуйте стислі, чесні історії формату B1-B2 + Principal STAR (Situation, Task, Action, Result) про глобальні бездротові інциденти, міжкомандні конфлікти, відсіч вендорам та мультисайтові модернізації — нуль вигаданих метрик!',
      overview:
        'Технічна майстерність проводить вас через перший раунд; **чіткі, чесні поведінкові історії лідерства** приносять офери Senior/Principal. Найманці миттєво карають розтягнуті відповіді «ми зробили X», які ховають ваші особисті рішення, пропускають компроміси або звучать перебільшено. Використовуйте структуровані шаблони **STAR + Lesson Learned** для шести базових архетипів на 50 майданчиках — заповнюючи їх **власними перевіреними реальними фактами** (ніколи не видавайте синтетичні плейсхолдери шаблону за вашу реальну біографію!).',
      keyConcepts: [
        {
          term: 'Структура STAR + L (стеля — 2 хвилини)',
          detail:
            'Виділіть ~15% на **S**ituation (масштаб/ризик), ~10% на **T**ask (ваша явна відповідальність), ~55% на **A**ction (говоріть «Я», конкретні вибори, компроміси, відпрацьовані заперечення), ~15% на **R**esult (підтверджений якісний або виміряний результат) та ~5% на **L**esson Learned (що покращили б наступного разу).'
        },
        {
          term: '«Я» проти «Ми»: відповідальність Principal',
          detail:
            'Справедливо відзначайте колег, але однозначно називайте те, чим *ви особисто* володіли: написання ADR, керування мостом IC, відсіч BoM вендора, валідація пілотного OTA-захоплення чи проєктування критеріїв відкату. Уникайте і зарозумілого «я все зробив сам», і розмитого «ми полагодили».'
        },
        {
          term: 'Правило проти фабрикації під час підготовки',
          detail:
            'Використовуйте робочі аркуші нижче лише як **структурний каркас** — замінюйте кожну дужку `[YOUR SITE/METRIC]` на власний реальний досвід, який можна перевірити! Інтерв’юери копають на 3 рівні вглиб («яка точна команда / скільки AP / хто погодив?»); вигадані цифри сиплються миттєво.'
        }
      ],
      architectureDetails: [
        '6 обов’язкових слотів STAR рівня Principal Wireless: (1) серйозна аварія P1 під тиском; (2) масштабна модернізація/міграція (двовендорне співіснування або оновлення C9800); (3) вплив без повноважень / аргументована відмова керівнику чи вендору; (4) розв’язання неочевидної міждоменної загадки (довести, що Wi-Fi не винен); (5) автоматизація/керованість, що підняла якість парку; (6) реальна помилка + системний фікс.',
        'Підказка ясності English B1-B2 для міжнародних співбесід: віддавайте перевагу коротким активним реченням замість нагромаджених підрядних («First I isolated the site. Next I checked RADIUS logs. Then I rolled back the profile.») — чітка дикція і структура («There were three reasons...») завжди перемагають складний словник під стресом.',
        'Передумова та ризик: ніколи не розголошуйте конфіденційні IP-адреси роботодавця, реальні внутрішні імена хостів, незакриті вразливості чи ціни вендорів під NDA. Завжди анонімізуйте чисто («європейський виробничий майданчик на ~120 AP», «внутрішній лабораторний діапазон»), зберігаючи інженерну точність.',
        'Детермінований відкат: тримайте 1-сторінковий друкований «якірний аркуш STAR» (5 булітів на історію, НЕ завчений слово в слово сценарій!) і репетируйте кожну історію вголос із таймером на 2 хвилини; якщо посеред розповіді вас переб’ють глибоким технічним питанням, зробіть паузу, дайте відповідь і спокійно поверніться до Result/Lesson.'
      ],
      cliTitles: [
        'Шаблон робочого аркуша STAR+L для заповнення (тренувальний каркас — анонімізовано)',
        'Перевірка таймінгу та балансу 2-хвилинної розповіді STAR (Python)'
      ],
      expected:
        'Simulated evidence: робочий аркуш нав’язує анонімізоване NDA-безпечне формулювання та явні перевірені результати; помічник темпу відводить ~55% часу мовлення на особисті інженерні дії й компроміси замість розтягнутого вступу (Device tested: 0).',
      comparisonTable: {
        title: '6 ключових слотів STAR для глобальної WLAN (матриця підготовки)',
        headers: ['Слот STAR', 'Який сигнал перевіряється', 'Типова пастка', 'Сильна фінішна лінія'],
        rows: [
          ['1. IC на аварії P1', 'Спокійне командування й комунікація', 'Лише перелік CLI-команд', 'Відновлено + системний контроль blameless PIR'],
          ['2. Мультисайтове впровадження', 'Дизайн хвиль і відкату', 'Пропуск співіснування/пілоту', 'Передача без сюрпризів і runbook'],
          ['3. Конфлікт / відсіч', 'Вплив без повноважень', 'Захисний чи зарозумілий тон', 'Варіанти через ризик; керівник прийняв ризик'],
          ['4. Загадка «не Wi-Fi»', 'Міжшаровий тріаж', 'Різке звинувачення команди app', 'Дипломатичний доказ кабель проти Wi-Fi'],
          ['5. Автоматизація / Ops', 'Мислення масштабом і безпекою', 'Перебільшення ризикованих авто-фіксів', 'Раннє виявлення дрейфу; чисті запобіжники'],
          ['6. Реальна помилка', 'Скромність і зрілість', 'Фальшиве «я працював надто старанно»', 'Визнана помилка + постійний запобіжник']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ваша відповідь STAR триває понад 5 хвилин, інтерв’юери втрачають фокус або нетерпляче перебивають',
          causes: [
            'Ви витрачаєте 3 хвилини на історію компанії, плани поверхів і кожен дрібний крок тікета замість переходу до дій і компромісів.'
          ],
          resolution: [
            'Скоротіть Situation + Task максимум до 25–30 секунд («50-сайтовий парк ЄС, ~2 000 AP, зупинилося відвантаження на Заводі B через...»). Після Result + Lesson зробіть паузу й запитайте: «Чи хочете, щоб я заглибився в RF-частину або в комунікацію зі стейкхолдерами?»'
          ]
        },
        {
          symptom: 'Інтерв’юер копає на 3 рівні вглиб («Чому ви обрали саме ту команду/метрику?»), і відповідь стає нечіткою',
          causes: [
            'Ви репетирували історію колеги замість власного досвіду або забули підготувати безпечні для NDA числа.'
          ],
          resolution: [
            'Репетируйте лише історії, які виконували особисто; чесно визнавайте межу відповідальності команди-партнера («Лід із Storage/ISE налаштовував БД; я відповідав за перевірку failover WLC і тест ходіння клієнтів»). Чесність посилює довіру.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Розкажіть про випадок, коли ви припустилися помилки в продакшн-середовищі Wi-Fi, і що назавжди змінилося після цього.',
          a: 'B1-B2: Наведіть реальний чесний приклад помилки, яку ви швидко визнали, безпечно виправили та перетворили на постійну перевірку безпеки, щоб ніхто її не повторив. Senior Detail: Уникайте фальшивих кліше («я надто перфекціоніст»). Оберіть реальний обмежений прорахунок — наприклад, недооцінили поведінку драйверів при зміні 11r/PMF, забули VLAN FlexConnect на trunk або довірилися PDF вендора без сирого файлу. Пройдіть чисто по трьох пунктах: (1) раннє виявлення та швидке відкрите визнання (без приховування!), (2) детермінований відкат/відновлення та (3) точний системний запобіжник (CI lint, канарейковий тег, pre-change гейт). Компроміс: справжня відповідальність доводить, що вам можна довіряти Principal-власність у продакшені.',
          difficulty: 'Senior'
        },
        {
          q: 'Як відповісти на питання «Розкажіть про технічну незгоду зі старшим стейкхолдером», не звучачи ні зарозуміло, ні слабо?',
          a: 'B1-B2: Покажіть, що ви спершу почули їхню бізнес-мету, ясно пояснили свої технічні ризики простими варіантами та поважали остаточне узгоджене рішення. Senior Detail: Подавайте це як **спільна мета проти різних компромісів**, ніколи не через его («я мав рацію, вони помилялися»). Шаблон: стейкхолдер хотів зекономити, пропустивши APoS / роблячи змішані заміни в коридорі / відкладаючи світчі mGig. Ви визнали тиск бюджету й графіка, представили 2–3 конкретні варіанти з оцінкою ризику переробок/простою в ADR, погодили прийнятні компенсуючі контролі (або отримали схвалення безпечнішого поетапного шляху) і чітко виконали ухвалене рішення.',
          difficulty: 'Senior'
        },
        {
          q: 'Як на міжнародній співбесіді, де англійська — ваша друга мова, ясно захистити складну архітектуру Principal на 50 майданчиків?',
          a: 'B1-B2: Використовуйте короткі чіткі речення, рахуйте свої пункти вголос («three reasons»), робіть паузу після кожного пункту й пропонуйте намалювати схему біля дошки. Senior Detail: Ясність завжди перемагає швидкість і складні ідіоми. Будуйте відповіді згори донизу (спочатку відповідь / BLUF: «I recommend FlexConnect for three reasons...»), точно називайте технічні терміни (`EAP-TLS`, `PMF`, `EIRP`, `HA SSO`, `DUR`), коротко звіряйте глибину («Does that cover the level of detail you want?») і не вибачайтеся за свою англійську — компанії наймають тверезе інженерне судження і спокійну комунікацію, а не акцент носія.',
          difficulty: 'Principal'
        },
        {
          q: 'Як захистити конфіденційні дані компанії, водночас доводячи глибину рівня Principal на поведінковій співбесіді?',
          a: 'B1-B2: Говоріть про масштаби задач, дизайни й уроки округленими або анонімними числами — ніколи не називайте реальні паролі, IP-адреси чи секретні вразливості компанії. Senior Detail: Використовуйте чисте абстрагування: кажіть «міжнародна виробнича компанія приблизно на 50 майданчиків» (без внутрішніх кодів заводів), адреси RFC 5737 / умовні VLAN (`198.51.100.x`, `VLAN 120`) та анонімізовані умови контрактів («узгодили утримання частини платежу до приймання сирого файлу обстеження»). Проактивна згадка меж NDA насправді демонструє комісії зрілість і дисципліну безпеки.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: заповніть власний друкований якірний аркуш Principal STAR на 6 історій',
        objectives: [
          'Заповнити всі 6 слотів STAR+L виключно власним перевіреним анонімізованим досвідом',
          'Вкластися в цільовий темп ~2 хвилини без зазубрювання тексту'
        ],
        steps: [
          'Запустіть змодельований Python-помічник таймінгу STAR, щоб перевірити бюджет слів/часу на кожен розділ.',
          'Замініть плейсхолдери в робочому аркуші щонайменше для 3 історій: командування аварією P1, мультисайтова модернізація/міграція та відсіч/власна помилка.',
          'Запишіть себе, розповідаючи 1 історію вголос англійською короткими активними реченнями з 2-хвилинним таймером; скоротіть зайвий контекст Situation.'
        ]
      }
    },
    {
      title: 'Arkusze behawioralne STAR: obrona globalnych incydentów i modernizacji Wi-Fi w 50 lokalizacjach',
      designBrief:
        'Przygotuj zwięzłe, uczciwe historie w formacie B1-B2 + Principal STAR (Situation, Task, Action, Result) dotyczące globalnych awarii Wi-Fi, konfliktów między zespołami, sprzeciwu wobec vendorów i modernizacji wielooddziałowych — zero zmyślonych metryk!',
      overview:
        'Wiedza techniczna przepuszcza Cię przez 1. rundę; **zwięzłe, uczciwe historie przywództwa** wygrywają oferty Senior/Principal. Menedżerowie od razu karzą rozwlekłe opowieści „zrobiliśmy X”, które ukrywają Twoje własne decyzje, pomijają kompromisy albo brzmią przesadnie. Korzystaj ze struktury **STAR + Lesson Learned** dla sześciu kluczowych scenariuszy w firmie z 50 oddziałami — uzupełniając je **własnymi zweryfikowanymi faktami** (nigdy nie podawaj syntetycznych szablonów jako swojej prawdziwej historii!).',
      keyConcepts: [
        {
          term: 'Struktura STAR + L (limit 2 minut)',
          detail:
            'Przeznacz ~15% na **S**ituation (skala/ryzyko), ~10% na **T**ask (Twoja jawna odpowiedzialność), ~55% na **A**ction (mów „Ja”, konkretne wybory, kompromisy, odparte naciski), ~15% na **R**esult (zweryfikowany jakościowy lub zmierzony wynik) oraz ~5% na **L**esson Learned (co poprawiłbyś następnym razem).'
        },
        {
          term: '„Ja” vs „My”: odpowiedzialność Principal',
          detail:
            'Uczciwie doceniaj zespół, lecz jednoznacznie nazywaj, co *osobiście* dowiozłeś: napisanie ADR, prowadzenie mostka IC, zakwestionowanie BoM dostawcy, walidację zrzutu OTA w pilotażu albo projekt progów rollbacku. Unikaj zarówno aroganckiego „zrobiłem wszystko sam”, jak i rozmytego „naprawiliśmy to”.'
        },
        {
          term: 'Zasada anty-fabrykacji w przygotowaniach',
          detail:
            'Traktuj poniższe arkusze wyłącznie jako **szkielet strukturalny** — zastąp każdy nawias `[YOUR SITE/METRIC]` własnym realnym, sprawdzalnym doświadczeniem! Rekruterzy drążą 3 poziomy w głąb („jaka komenda / ile AP / kto zatwierdził?”); wymyślone liczby rozpadają się natychmiast.'
        }
      ],
      architectureDetails: [
        '6 obowiązkowych slotów STAR poziomu Principal Wireless: (1) poważna awaria P1 pod presją; (2) duża modernizacja/migracja (współistnienie dwóch producentów lub wymiana C9800); (3) wpływ bez władzy / sprzeciw wobec dyrektora lub dostawcy; (4) nieoczywista zagadka międzydomenowa (udowodnienie, że to nie wina Wi-Fi); (5) automatyzacja/ład podnoszący jakość floty; (6) prawdziwy błąd + trwałe zabezpieczenie systemowe.',
        'Wskazówka jasności English B1-B2 na rozmowy międzynarodowe: wybieraj krótkie zdania w stronie czynnej zamiast długich zdań podrzędnych („First I isolated the site. Next I checked RADIUS logs. Then I rolled back the profile.”) — czysta dykcja i wyraźna struktura („There were three reasons...”) wygrywają z wyszukanym słownictwem w stresie.',
        'Warunek wstępny i ryzyko: nigdy nie ujawniaj poufnych adresów IP pracodawcy, prawdziwych nazw hostów, niezałatanych podatności ani cen objętych NDA. Zawsze czysto anonimizuj („europejski zakład produkcyjny ~120 AP”, „wewnętrzna pula labowa”), zachowując precyzję inżynierską.',
        'Deterministyczne wycofanie: trzymaj 1-stronicową drukowaną „kartę kotwic STAR” (5 punktów na historię, NIE wyuczony na pamięć tekst!) i ćwicz każdą na głos z 2-minutowym stoperem; jeśli przerwą Ci pytaniem technicznym, zatrzymaj się spokojnie, odpowiedz i wróć do Result/Lesson.'
      ],
      cliTitles: [
        'Szablon arkusza STAR+L do uzupełnienia (szkielet ćwiczeniowy — zanonimizowany)',
        'Sprawdzacz tempa i proporcji 2-minutowej wypowiedzi STAR (Python)'
      ],
      expected:
        'Simulated evidence: arkusz wymusza zanonimizowane, bezpieczne pod kątem NDA ujęcie oraz jawne zweryfikowane wyniki; kalkulator tempa przeznacza ~55% czasu mówienia na osobiste działania inżynierskie i kompromisy zamiast rozwlekłego wstępu (Device tested: 0).',
      comparisonTable: {
        title: '6 kluczowych slotów STAR dla globalnego WLAN (macierz przygotowań)',
        headers: ['Slot STAR', 'Badany sygnał', 'Typowa pułapka', 'Mocne zakończenie'],
        rows: [
          ['1. IC na awarii P1', 'Spokojne dowodzenie i komunikacja', 'Samo cytowanie komend CLI', 'Przywrócenie + mechanizm z blameless PIR'],
          ['2. Rollout wielooddziałowy', 'Projekt fal i rollbacku', 'Pominięcie współistnienia/pilotażu', 'Przekazanie bez niespodzianek i runbook'],
          ['3. Sprzeciw / konflikt', 'Wpływ bez formalnej władzy', 'Ton defensywny lub arogancki', 'Opcje oparte na ryzyku; decyzja po stronie zarządu'],
          ['4. Zagadka „nie Wi-Fi”', 'Triaż międzywarstwowy', 'Ostre obwinianie zespołu aplikacji', 'Dyplomatyczny dowód kabel vs Wi-Fi'],
          ['5. Automatyzacja / Ops', 'Myślenie w skali i bezpieczeństwo', 'Przesadzanie z ryzykownym auto-fixem', 'Wczesna detekcja dryfu; jasne bezpieczniki'],
          ['6. Prawdziwy błąd', 'Pokora i dojrzałość', 'Fałszywe „pracowałem za ciężko”', 'Uznany błąd + trwałe zabezpieczenie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Twoja odpowiedź STAR przekracza 5 minut, a rekruterzy tracą uwagę lub niecierpliwie przerywają',
          causes: [
            'Spędzasz 3 minuty na opowieści o firmie, układzie pięter i drobnych krokach zgłoszenia zamiast przejść do działań i kompromisów.'
          ],
          resolution: [
            'Skróć Situation + Task do maksymalnie 25–30 sekund („50 oddziałów w UE, ~2 000 AP, stanęła wysyłka w Zakładzie B, ponieważ...”). Po Result + Lesson zatrzymaj się i zapytaj: „Czy chcą Państwo pogłębić część RF czy komunikację z interesariuszami?”'
          ]
        },
        {
          symptom: 'Rekruter pyta 3 poziomy głębiej („Dlaczego akurat ta komenda/metryka?”), a Twoja odpowiedź staje się mętna',
          causes: [
            'Ćwiczyłeś historię kolegi zamiast własnego doświadczenia albo zapomniałeś przygotować bezpieczne pod NDA liczby.'
          ],
          resolution: [
            'Ćwicz wyłącznie historie, które zrealizowałeś osobiście; uczciwie określ zakres zespołu partnerskiego („Lead Storage/ISE stroił bazę; ja prowadziłem test failover WLC i spacer testowy z klientami”). Szczerość wzmacnia wiarygodność.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opowiedz o sytuacji, gdy popełniłeś błąd w produkcyjnym środowisku Wi-Fi, i co zmieniło się na stałe później.',
          a: 'B1-B2: Podaj prawdziwy, uczciwy przykład błędu, do którego szybko się przyznałeś, bezpiecznie go naprawiłeś i zamieniłeś w stałą kontrolę, by nikt go nie powtórzył. Senior Detail: Unikaj sztucznych frazesów („jestem zbyt dużym perfekcjonistą”). Wybierz realny ograniczony błąd — np. niedoszacowanie sterownika przy zmianie 11r/PMF, pominięty VLAN FlexConnect na trunku lub zaufanie do PDF vendora bez pliku źródłowego. Opisz czysto: (1) wczesne wykrycie i szybkie otwarte przyznanie się (bez ukrywania!), (2) deterministyczny rollback/naprawa oraz (3) dokładne zabezpieczenie systemowe (CI lint, tag kanarkowy, bramka pre-change). Kompromis: realna odpowiedzialność dowodzi, że można Ci zaufać jako Principalowi na produkcji.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak odpowiedzieć na pytanie „Opowiedz o technicznym sporze ze starszym interesariuszem”, nie brzmiąc arogancko ani słabo?',
          a: 'B1-B2: Pokaż, że najpierw wysłuchałeś ich celu biznesowego, jasno przedstawiłeś ryzyka techniczne za pomocą prostych opcji i uszanowałeś ostateczną decyzję. Senior Detail: Ujmij to jako **wspólny cel vs różne kompromisy**, nigdy jako ego („miałem rację, oni się mylili”). Przykład: interesariusz chciał zaoszczędzić, pomijając APoS / wymieniając AP na pół w korytarzu / odkładając switche mGig. Uznałeś presję budżetu i czasu, przedstawiłeś 2–3 opcje z wycenionym ryzykiem poprawek/przestojów w ADR, uzgodniłeś kontrole kompensacyjne (lub uzyskałeś zgodę na bezpieczniejsze etapy) i rzetelnie zrealizowałeś decyzję.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak na międzynarodowej rozmowie, gdzie angielski to Twój drugi język, jasno obronisz złożoną architekturę Principal dla 50 lokalizacji?',
          a: 'B1-B2: Używaj krótkich prostych zdań, licz punkty na głos („three reasons”), rób krótkie pauzy po każdym punkcie i zaproponuj rysunek na tablicy. Senior Detail: Jasność zawsze wygrywa z tempem i wyszukanymi idiomami. Zaczynaj od wniosku (BLUF: „I recommend FlexConnect for three reasons...”), dokładnie nazywaj terminy techniczne (`EAP-TLS`, `PMF`, `EIRP`, `HA SSO`, `DUR`), krótko sprawdzaj dopasowanie poziomu szczegółu („Does that cover the level of detail you want?”) i nie przepraszaj za swój angielski — firmy zatrudniają trafny osąd inżynierski i spokojną komunikację, nie rodzimy akcent.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak chronisz poufne dane firmy, jednocześnie dowodząc głębi poziomu Principal na rozmowie behawioralnej?',
          a: 'B1-B2: Mów o rozmiarach problemów, projektach i lekcjach używając zaokrąglonych lub anonimowych liczb — nigdy prawdziwych haseł, adresów IP ani tajnych luk firmy. Senior Detail: Stosuj czystą abstrakcję: „międzynarodowa firma produkcyjna z około 50 zakładami” (bez wewnętrznych kodów zakładów), adresy RFC 5737 / ogólne VLAN-y (`198.51.100.x`, `VLAN 120`) i zanonimizowane warunki umów („wynegocjowaliśmy wstrzymanie części płatności do odbioru surowego pliku surveyu”). Samodzielne zaznaczenie granic NDA pokazuje dojrzałość i dyscyplinę bezpieczeństwa.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wypełnij swoją 6-historiową drukowaną kartę kotwic Principal STAR',
        objectives: [
          'Uzupełnij wszystkie 6 slotów STAR+L wyłącznie własnymi zweryfikowanymi, zanonimizowanymi doświadczeniami',
          'Osiągnij docelowe tempo ~2 minuty bez uczenia się tekstu na pamięć'
        ],
        steps: [
          'Uruchom symulowany pomocnik tempa STAR w Pythonie, aby sprawdzić budżet słów/czasu na sekcję.',
          'Zastąp symbole zastępcze w arkuszu dla co najmniej 3 historii: dowodzenie incydentem P1, modernizacja/migracja wielooddziałowa i sprzeciw/prawdziwy błąd.',
          'Nagraj 1 historię mówioną na głos po angielsku krótkimi zdaniami czynnymi ze stoperem na 2 minuty; przytnij nadmiarowy kontekst Situation.'
        ]
      }
    }
  );
})();
