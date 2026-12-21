// Batch 5D.2A Cisco Nexus & Data Center NX-OS Masterclass — Module G Localization (9 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, Cisco transceiver PIDs, protocol names, IEEE clauses, and acronyms in English.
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
    'nexus-dc-masterclass',
    {
      name: 'Cisco Nexus та Data Center NX-OS: майстер-клас',
      summary:
        'Інженерія ЦОД рівня Senior/Principal на базі Cisco Nexus 9000/9500/9800: архітектура Cloud Scale ASIC, фіксовані й модульні шасі, TCAM і буферизація, NX-OS, vPC, фабрики VXLAN EVPN та операційний життєвий цикл.'
    },
    {
      name: 'Cisco Nexus i Data Center NX-OS: kurs mistrzowski',
      summary:
        'Inżynieria centrów danych poziomu Senior/Principal na platformach Cisco Nexus 9000/9500/9800: architektura Cloud Scale ASIC, przełączniki stałe i modularne, TCAM i buforowanie, NX-OS, vPC, fabryki VXLAN EVPN oraz cykl życia.'
    }
  );

  regSub(
    'cisco',
    'nexus-optics-physical',
    {
      name: 'Фізичне підключення у ЦОД, трансивери та оптика',
      summary:
        'Фізика одномодового (OS2) і багатомодового (OM3/OM4/OM5) волокна, форм-фактори SFP/SFP+/SFP28/QSFP+/QSFP28/QSFP-DD, DAC проти AOC проти дискретної оптики, полярність LC і MPO/MTP, оптичні бюджети у dBm/dB, телеметрія DOM/DDM, корекція помилок RS-FEC/FC-FEC, breakout-інтерфейси та пошук несправностей рівня L1.'
    },
    {
      name: 'Łączność fizyczna Data Center, transceivery i optyka',
      summary:
        'Fizyka włókien jednomodowych (OS2) i wielomodowych (OM3/OM4/OM5), formaty SFP/SFP+/SFP28/QSFP+/QSFP28/QSFP-DD, DAC vs AOC vs optyka dyskretna, polaryzacja LC i MPO/MTP, budżety mocy optycznej w dBm/dB, telemetria DOM/DDM, korekcja RS-FEC/FC-FEC, interfejsy breakout i diagnostyka warstwy L1.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-opt-smf-vs-mmf
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-smf-vs-mmf',
    {
      title: 'Одномодове (OS2) проти багатомодового (OM3/OM4/OM5) волокна: фізика та межі дальності',
      designBrief:
        'Порівняйте фізику одномодового волокна OS2 і багатомодового OM3/OM4/OM5, модову та хроматичну дисперсію, вікна 850/1310/1550 nm, SWDM на OM5 та граничні дистанції 10G/25G/100G/400G у структурованій кабелізації ЦОД.',
      overview:
        'Вибір між **одномодовим волокном (OS2, серцевина 9/125 um)** та **багатомодовим волокном (OM3/OM4/OM5, серцевина 50/125 um)** — це рішення на 10–15 років, яке переживає кілька поколінь комутаторів Nexus 9000. Багатомодове волокно знижує стартову вартість коротких трансиверів завдяки лазерам **VCSEL** 850 nm, але **модова дисперсія** — прибуття різних світлових мод із різним запізненням — різко скорочує дальність при зростанні швидкості на лінію від 10G (`300–400 m`) до 25G/100G (`70–100 m`). Одномодове OS2 усуває міжмодову дисперсію, поширюючи одну фундаментальну моду на 1310 nm або 1550 nm і підтримуючи `2 km`, `10 km`, `40 km` та `80 km` для 10G, 25G, 100G (`DR/FR1/LR4`) і 400G (`DR4/FR4/LR4`) без заміни магістралей.',
      keyConcepts: [
        {
          term: 'Діаметр серцевини та фізика поширення (9 um проти 50 um)',
          detail: 'Одномодове OS2 має серцевину ~9 um в оболонці 125 um, змушуючи когерентне лазерне випромінювання 1310/1550 nm рухатися однією осьовою модою на кілометри. OM3, OM4 і OM5 мають градієнтну серцевину 50 um із сотнями мод; ефективна модова смуга (`EMB`: 2000 MHz·km для OM3, 4700 MHz·km для OM4/OM5 на 850 nm) обмежує дальність до виникнення міжсимвольної інтерференції.'
        },
        {
          term: 'Реальна різниця між OM3, OM4 та OM5 (SWDM)',
          detail: 'OM4 подвоює `EMB` на 850 nm порівняно з OM3 (`4700` проти `2000 MHz·km`), подовжуючи `10GBASE-SR` з 300 m до 400 m, а `25GBASE-SR` / `100GBASE-SR4` — з 70 m до 100 m згідно з datasheet Cisco. OM5 додає широкосмугову оптимізацію (`850–953 nm`) саме для **SWDM4** (`40G/100G-SWDM4` по дуплексному LC), тоді як для стандартної 850 nm оптики `SR`/`SR4` OM5 не дає жодної переваги у дальності над OM4.'
        },
        {
          term: 'Хроматична дисперсія та стійкі до згинів магістралі',
          detail: 'Хоча одномод не має модової дисперсії, довгі траси 40 km (`ER`) та 80 km (`ZR`) на 1550 nm зазнають **хроматичної дисперсії** (різні спектральні складові рухаються з різною груповою швидкістю у кварці), що потребує вузькосмугових DFB/EML лазерів. У тісних лотках Nexus волокна `G.657.A1/A2` (OS2) та bend-insensitive OM4 зменшують втрати на макрозгинах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Довговічність кабельної системи ЦОД (економіка MMF проти SMF)',
          detail: 'На рівні 10G та 25G трансивери `SFP-10G-SR` / `SFP-25G-SR-S` значно дешевші за `LR`, що робить OM4 вигідним для невеликих серверних залів до 100 m. У сучасних фабриках leaf-spine, що переходять до 100G/400G (`100G-DR`, `100G-FR`, `400G-DR4`), магістралі OS2 часто забезпечують нижчий 10-річний TCO, оскільки ті самі дуплексні LC або MPO-12 SMF-траси працюють для 10G, 25G, 100G і 400G без перекладання кабелю.'
        },
        {
          title: 'Кольорове маркування оболонок і типи полірування (UPC проти APC)',
          detail: 'За стандартом TIA-598 **жовтий** колір позначає OS2 SMF, **бірюзовий (Aqua)** — OM3/OM4 MMF, **бузковий** — часто OM4, а **лаймово-зелений** — OM5 MMF. Критично, що одномодові конектори OS2 бувають **UPC** (синій корпус, плоске/сферичне полірування) та **APC** (зелений корпус, скіс 8°); стикування APC з UPC створює повітряний зазор, високе зворотне відбиття та багатодецибельні втрати.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не підключайте багатомодове волокно `850 nm` безпосередньо до одномодового трансивера `1310 nm` або патч-корд `9 um` OS2 до магістралі `50 um` MMF без затвердженого рішення — невідповідність діаметра серцевини викликає значне загасання, модовий шум і хаотичні помилки CRC. Завжди перевіряйте клас волокна (OM3/OM4/OS2) і полірування (UPC/APC) перед встановленням оптики Nexus.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час модернізації трас OM3 до 25G/100G або міграції з MMF на OS2 тримайте чинні лінки 10G/40G активними на паралельних трасах у port-channel чи ECMP. Якщо нова траса 25G/100G перевищує межу OM3 (70 m) і накопичує помилки PCS/CRC, поверніть членство порту на перевірений трансивер 10G/OM3 або заздалегідь підготовлену трасу OS2 та відновіть `checkpoint pre-optics-cutover`.'
        }
      ],
      cliTitles: [
        'Аудит типу медіа та підтримуваних швидкостей на Nexus 93180YC-FX3 (Simulated evidence)',
        'Перевірка стабільності лінка після міграції оптичної кабельної системи (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 transceiver` показує точний Cisco PID (`SFP-25G-SR-S` на `850 nm` або `SFP-10/25G-LR-S` на `1310 nm`), а `show interface ethernet 1/1 counters errors` залишається на `0` для `CRC`, `InErrors` і `Stomped-CRC` під час перевірки.',
      comparisonTable: {
        title: 'Матриця стандартів оптичного волокна та дальності Cisco Nexus (OM3 / OM4 / OM5 / OS2)',
        headers: ['Клас волокна', 'Серцевина / Оболонка', 'Номінальна довжина хвилі', 'Дальність 25GBASE-SR / 100GBASE-SR4', 'Дальність 10GBASE-LR / 100GBASE-LR4'],
        rows: [
          ['**OM3** (Aqua)', '50 / 125 um MMF', '850 nm (VCSEL)', 'До 70 m (за datasheet Cisco)', 'Не підтримується (модова дисперсія / серцевина)'],
          ['**OM4** (Aqua / Violet)', '50 / 125 um MMF', '850 nm (VCSEL)', 'До 100 m (за datasheet Cisco)', 'Не підтримується'],
          ['**OM5** (Lime Green)', '50 / 125 um WBMMF', '850–953 nm (SWDM)', 'До 100 m (`SR`/`SR4`); 100–150 m (`SWDM4`)', 'Не підтримується'],
          ['**OS2** (Yellow)', '9 / 125 um SMF', '1310 nm / 1550 nm', 'Не застосовується (потрібно `25G-LR` / `100G-DR/LR4`)', 'До 10 km (`LR`/`LR4`), 40 km (`ER`), 80 km (`ZR`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий аплінк 25GBASE-SR по наявному міжповерховому волокну OM3 флапує або накопичує помилки CRC/symbol на відстані 85 метрів',
          causes: [
            'Наявна магістраль має клас OM3 (`2000 MHz·km`), для якого гранична дальність `SFP-25G-SR-S` та `QSFP-100G-SR4-S` за datasheet Cisco становить **70 m** — траса 85 m перевищує ліміт.',
            'Додаткові проміжні патч-панелі збільшують внесені втрати понад жорсткий бюджет `1.9 dB` для 25G-SR.'
          ],
          resolution: [
            'Перевірте маркування оболонки / звіт OTDR (`OM3` чи `OM4`) та точну довжину; перейдіть на `SFP-10/25G-LR-S` по одномоду OS2 або скоротіть трасу до `< 70 m`.',
            'За потреби тимчасово знизьте швидкість до `10GBASE-SR` (`300 m` на OM3), якщо пропускна здатність і трансивер підтримують 10G.'
          ]
        },
        {
          symptom: 'Одномодовий лінк `QSFP-100G-LR4-S` показує `-18 dBm` Rx втрат через новий крос-конект OS2 довжиною 20 m',
          causes: [
            'Патч-корд **APC (зелений, скіс 8°)** під’єднано до порту чи адаптера **UPC (синій, плоский)**, утворивши клиноподібний повітряний зазор.',
            'Помилково вставлено багатомодовий патч-корд `50 um` у одномодову трасу.'
          ],
          resolution: [
            'Візуально перевірте колір корпусів на обох кінцях: **синій UPC** має стикуватися лише з UPC (та жовтою оболонкою OS2 по всій довжині).',
            'Очистьте ферули клінером IBC, замініть несумісний шнур на перевірений OS2 LC-UPC та повторно перевірте `show interface transceiver details`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому дальність багатомодового волокна зменшується з 300 метрів на 10G (`10GBASE-SR`) до 70 метрів на 25G (`25GBASE-SR`) по тому самому кабелю OM3?',
          a: 'B1-B2: За вищої швидкості кожен оптичний імпульс стає коротшим, тому світлові моди, що приходять із запізненням, перекривають сусідні біти. Детальніше рівня Senior: У 50 um MMF модова дисперсія розтягує імпульс пропорційно довжині траси. На 10 Gbps (тривалість біта 100 ps) OM3 із `EMB 2000 MHz·km` витримує 300 m, а на 25 Gbps NRZ (40 ps) значно тісніша діаграма ока та ліміт втрат 1.9 dB обмежують дальність OM3 до 70 m навіть із RS-FEC.'
        },
        {
          q: 'Чи подовжує лаймово-зелене волокно OM5 дальність стандартних трансиверів `SFP-25G-SR-S` або `QSFP-100G-SR4-S` порівняно з OM4?',
          a: 'B1-B2: Ні — стандартна 850 nm оптика SR/SR4 має на OM5 точно таку саму дальність, як на OM4. Детальніше рівня Senior: На довжині хвилі 850 nm OM5 має ту саму ефективну модову смугу `4700 MHz·km`, що й OM4. Перевага OM5 полягає в широкосмуговій підтримці 850–953 nm для мультиплексованих трансиверів SWDM4 (`40G/100G-SWDM4`), а не для однохвильових `SR`/`SR4`.'
        },
        {
          q: 'Чому одномодове волокно OS2 дедалі частіше переважає над OM4 навіть на коротких трасах Spine-Leaf до 100 m у сучасних ЦОД 100G/400G?',
          a: 'B1-B2: OS2 дозволяє переходити на 100G та 400G без прокладання нових магістралей у кабельних лотках. Детальніше рівня Senior: Паралельна багатомодова оптика (`SR4`/`SR8`) потребує 8 або 16 волокон через MPO і втрачає запас понад ~100 m. Натомість дуплексне OS2 з однолямбдовою PAM4-оптикою (`100G-DR`/`FR1`) або 4-лямбдовою `400G-FR4` передає до 400G по двох волокнах (`LC`) на 500 m–2 km, захищаючи інвестиції в кабельну систему.'
        },
        {
          q: 'Що фізично відбувається, якщо технік підключить зелений одномодовий патч-корд APC до синього трансивера UPC?',
          a: 'B1-B2: Скошений конектор не прилягає щільно до плоского скла, що спричиняє велике загасання та відбиття світла. Детальніше рівня Senior: Ферули APC поліруються під кутом 8°, тоді як UPC мають плоске/сферичне торцеве полірування. Стикувати APC і UPC не можна через повітряний зазор, що додає 3–6+ dB втрат, високе зворотне відбиття (яке дестабілізує лазер) та ризик сколу керамічної ферули.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит структурованої кабелізації та підбір оптики для 2-зального ЦОД',
        objectives: [
          'Класифікувати траси ToR-to-Leaf (15 m), Leaf-to-Spine (85 m) і Hall-to-Hall (450 m) за межами дальності з datasheet Cisco',
          'Виявляти невідповідність полірування (UPC проти APC) та класу волокна на аплінках Nexus 9300'
        ],
        steps: [
          'Для траси Leaf-to-Spine 85 m на OM3 поясніть, чому `10GBASE-SR` (`300 m`) працює, а `25GBASE-SR` / `100GBASE-SR4` (`70 m`) порушує специфікацію.',
          'Підберіть одномодову оптику OS2 (`100G-DR` або `100G-LR4`) для міжзального з’єднання 450 m і зафіксуйте вимоги до полірування `LC/UPC`.',
          'Зніміть `show interface ethernet 1/49 transceiver` і `counters errors` на NX-OS для підтвердження нульових помилок L1.'
        ]
      }
    },
    {
      title: 'Włókno jednomodowe (OS2) vs wielomodowe (OM3/OM4/OM5): fizyka i limity zasięgu',
      designBrief:
        'Porównaj fizykę włókna jednomodowego OS2 oraz wielomodowego OM3/OM4/OM5, dyspersję modową i chromatyczną, okna 850/1310/1550 nm, technologię SWDM na OM5 oraz limity zasięgu 10G/25G/100G/400G w okablowaniu strukturalnym DC.',
      overview:
        'Wybór między **włóknem jednomodowym (OS2, rdzeń 9/125 um)** a **włóknem wielomodowym (OM3/OM4/OM5, rdzeń 50/125 um)** to decyzja infrastrukturalna na 10–15 lat, która przeżywa kilka generacji przełączników Nexus 9000. Włókno wielomodowe obniża początkowy koszt krótkich transceiverów dzięki laserom **VCSEL** 850 nm, jednak **dyspersja modowa** — różne ścieżki światła docierające z różnym opóźnieniem — gwałtownie skraca zasięg przy wzroście przepływności linii z 10G (`300–400 m`) do 25G/100G (`70–100 m`). Jednomodowe OS2 eliminuje dyspersję między-modową, prowadząc jeden mod podstawowy na 1310 nm lub 1550 nm i obsługując `2 km`, `10 km`, `40 km` oraz `80 km` dla 10G, 25G, 100G (`DR/FR1/LR4`) i 400G (`DR4/FR4/LR4`) bez wymiany magistral.',
      keyConcepts: [
        {
          term: 'Średnica rdzenia i fizyka propagacji (9 um vs 50 um)',
          detail: 'Jednomodowe OS2 ma rdzeń ~9 um w płaszczu 125 um, wymuszając propagację spójnego światła laserowego 1310/1550 nm w jednym modzie osiowym na kilometry. OM3, OM4 i OM5 mają gradientowy rdzeń 50 um z setkami modów; efektywne pasmo modowe (`EMB`: 2000 MHz·km dla OM3, 4700 MHz·km dla OM4/OM5 przy 850 nm) ogranicza zasięg przed pojawieniem się interferencji międzysymbolowej.'
        },
        {
          term: 'Rzeczywiste różnice między OM3, OM4 i OM5 (SWDM)',
          detail: 'OM4 podwaja `EMB` przy 850 nm względem OM3 (`4700` vs `2000 MHz·km`), wydłużając `10GBASE-SR` z 300 m do 400 m oraz `25GBASE-SR` / `100GBASE-SR4` z 70 m do 100 m według kart katalogowych Cisco. OM5 dodaje optymalizację szerokopasmową (`850–953 nm`) wyłącznie dla **SWDM4** (`40G/100G-SWDM4` na dupleksie LC), natomiast dla standardowej optyki 850 nm `SR`/`SR4` nie daje żadnego dodatkowego zasięgu ponad OM4.'
        },
        {
          term: 'Dyspersja chromatyczna i kable odporne na zginanie',
          detail: 'Choć włókno jednomodowe nie ma dyspersji modowej, długie łącza 40 km (`ER`) i 80 km (`ZR`) na 1550 nm podlegają **dyspersji chromatycznej** (różne składowe widmowe poruszają się z różną prędkością grupową w szkle), co wymaga precyzyjnych laserów DFB/EML. W ciasnych korytach Nexus włókna `G.657.A1/A2` (OS2) oraz bend-insensitive OM4 ograniczają tłumienie makrozgięć.'
        }
      ],
      architectureDetails: [
        {
          title: 'Długowieczność okablowania DC (ekonomia MMF vs SMF)',
          detail: 'Przy 10G i 25G transceivery `SFP-10G-SR` / `SFP-25G-SR-S` są wyraźnie tańsze niż `LR`, dlatego OM4 bywa korzystne w małych serwerowniach do 100 m. W nowoczesnych fabrykach leaf-spine migrujących do 100G/400G (`100G-DR`, `100G-FR`, `400G-DR4`) magistrale OS2 zapewniają często niższe 10-letnie TCO, gdyż ten sam kabel dupleks LC lub MPO-12 SMF obsługuje 10G, 25G, 100G i 400G bez wymiany okablowania.'
        },
        {
          title: 'Kodowanie kolorów powłok i polerowanie (UPC vs APC)',
          detail: 'Standard TIA-598 przypisuje **żółty** dla OS2 SMF, **turkusowy (Aqua)** dla OM3/OM4 MMF, **wrzosowy** często dla OM4 oraz **limonkowy** dla OM5 MMF. Co kluczowe, złącza jednomodowe OS2 występują jako **UPC** (niebieska obudowa, płaskie/kopułowe) oraz **APC** (zielona obudowa, skośne 8°); połączenie APC z UPC tworzy szczelinę powietrzną, silne odbicia wsteczne i wielodecybelową stratę.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie łącz włókna wielomodowego `850 nm` bezpośrednio z transceiverem jednomodowym `1310 nm` ani patchcordu `9 um` OS2 z magistralą `50 um` MMF bez zatwierdzonego projektu — niedopasowanie średnic rdzenia powoduje wysoką tłumienność, szum modowy i błędy CRC. Zawsze zweryfikuj klasę włókna (OM3/OM4/OS2) i typ polerowania (UPC/APC) przed montażem optyki Nexus.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Podczas modernizacji traktów OM3 do 25G/100G lub migracji z MMF na OS2 utrzymuj aktywne stare łącza 10G/40G na równoległych ścieżkach port-channel lub ECMP. Jeśli nowy link 25G/100G przekracza limit OM3 (70 m) i generuje błędy PCS/CRC, przywróć port do zweryfikowanej optyki 10G/OM3 lub zapasowej magistrali OS2 oraz odtwórz `checkpoint pre-optics-cutover`.'
        }
      ],
      cliTitles: [
        'Audyt typu medium i obsługiwanych prędkości na Nexus 93180YC-FX3 (Simulated evidence)',
        'Weryfikacja stabilności łącza po migracji okablowania światłowodowego (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 transceiver` raportuje dokładny PID Cisco (`SFP-25G-SR-S` dla `850 nm` lub `SFP-10/25G-LR-S` dla `1310 nm`), a `show interface ethernet 1/1 counters errors` utrzymuje `0` dla `CRC`, `InErrors` oraz `Stomped-CRC` podczas testu stabilności.',
      comparisonTable: {
        title: 'Macierz standardów włókien optycznych i zasięgów Cisco Nexus (OM3 / OM4 / OM5 / OS2)',
        headers: ['Klasa włókna', 'Rdzeń / Płaszcz', 'Długość fali', 'Zasięg 25GBASE-SR / 100GBASE-SR4', 'Zasięg 10GBASE-LR / 100GBASE-LR4'],
        rows: [
          ['**OM3** (Aqua)', '50 / 125 um MMF', '850 nm (VCSEL)', 'Do 70 m (wg kart Cisco)', 'Nieobsługiwane (dyspersja modowa / rdzeń)'],
          ['**OM4** (Aqua / Violet)', '50 / 125 um MMF', '850 nm (VCSEL)', 'Do 100 m (wg kart Cisco)', 'Nieobsługiwane'],
          ['**OM5** (Lime Green)', '50 / 125 um WBMMF', '850–953 nm (SWDM)', 'Do 100 m (`SR`/`SR4`); 100–150 m (`SWDM4`)', 'Nieobsługiwane'],
          ['**OS2** (Yellow)', '9 / 125 um SMF', '1310 nm / 1550 nm', 'Nie dotyczy (wymaga `25G-LR` / `100G-DR/LR4`)', 'Do 10 km (`LR`/`LR4`), 40 km (`ER`), 80 km (`ZR`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy uplink 25GBASE-SR na istniejącym okablowaniu OM3 flapuje lub nalicza ciągłe błędy CRC/symbol na długości 85 metrów',
          causes: [
            'Istniejąca magistrala to OM3 (`2000 MHz·km`), dla którego limit zasięgu Cisco dla `SFP-25G-SR-S` i `QSFP-100G-SR4-S` wynosi **70 m** — odcinek 85 m go przekracza.',
            'Dodatkowe panele krosowe podnoszą tłumienność wtrąceniową ponad ciasny budżet `1.9 dB` dla 25G-SR.'
          ],
          resolution: [
            'Potwierdź klasę kabla i pomiar OTDR (`OM3` vs `OM4`) oraz dokładną długość; przejdź na `SFP-10/25G-LR-S` na włóknie OS2 lub skróć tor poniżej 70 m.',
            'Tymczasowo zejdź do `10GBASE-SR` (`300 m` na OM3), jeśli pasmo i moduł optyczny wspierają pracę 10G.'
          ]
        },
        {
          symptom: 'Jednomodowy link `QSFP-100G-LR4-S` wykazuje `-18 dBm` straty Rx na nowym krosie OS2 o długości 20 m',
          causes: [
            'Patchcord **APC (zielony, szlif 8°)** został wpięty w port lub adapter **UPC (niebieski, płaski)**, tworząc szczelinę powietrzną.',
            'W torze jednomodowym omyłkowo użyto patchcordu wielomodowego `50 um`.'
          ],
          resolution: [
            'Sprawdź wizualnie kolory złączy po obu stronach: **niebieskie UPC** musi łączyć się wyłącznie z UPC (oraz żółtym OS2 na całej długości).',
            'Wyczyść ferrulę czyścikiem IBC, wymień błędny kabel na zweryfikowany OS2 LC-UPC i ponownie sprawdź `show interface transceiver details`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zasięg włókna wielomodowego spada z 300 metrów przy 10G (`10GBASE-SR`) do 70 metrów przy 25G (`25GBASE-SR`) na tym samym kablu OM3?',
          a: 'B1-B2: Przy wyższych przepływnościach każdy impuls świetlny jest krótszy, więc spóźnione mody nakładają się i rozmazują sąsiednie bity. Szczegóły poziomu Senior: W 50 um MMF dyspersja modowa rozciąga impuls proporcjonalnie do długości kabla. Przy 10 Gbps (okres bitu 100 ps) OM3 (`2000 MHz·km` EMB) osiąga 300 m; przy 25 Gbps NRZ (40 ps) węższe oko i limit tłumienności 1.9 dB ograniczają zasięg OM3 do 70 m nawet przy włączonym RS-FEC.'
        },
        {
          q: 'Czy limonkowe włókno OM5 zwiększa zasięg standardowych modułów `SFP-25G-SR-S` lub `QSFP-100G-SR4-S` względem OM4?',
          a: 'B1-B2: Nie — standardowa optyka 850 nm SR/SR4 ma na OM5 dokładnie taki sam zasięg jak na OM4. Szczegóły poziomu Senior: Przy długości fali 850 nm OM5 ma identyczne pasmo modowe `4700 MHz·km` jak OM4. Zaletą OM5 jest wsparcie szerokiego zakresu 850–953 nm dla transceiverów SWDM4 (`40G/100G-SWDM4`), a nie klasycznych modułów jednofalowych `SR`/`SR4`.'
        },
        {
          q: 'Dlaczego włókno jednomodowe OS2 wypiera OM4 nawet na dystansach poniżej 100 m w nowoczesnych centrach danych 100G/400G?',
          a: 'B1-B2: OS2 pozwala przejść na 100G i 400G bez wymiany okablowania magistralnego w korytach. Szczegóły poziomu Senior: Równoległe MMF (`SR4`/`SR8`) zużywa 8 lub 16 włókien przez MPO i słabnie powyżej ~100 m. Dupleksowe OS2 z pojedynczą falą PAM4 (`100G-DR`/`FR1`) lub 4-falowym `400G-FR4` przenosi do 400G po 2 włóknach (`LC`) na 500 m–2 km, chroniąc CAPEX okablowania przy kolejnych generacjach switchy.'
        },
        {
          q: 'Co dzieje się fizycznie, gdy technik wepnie zielony patchcord jednomodowy APC do niebieskiego portu UPC?',
          a: 'B1-B2: Skośnie ścięte złącze nie styka się płasko ze szkłem, powodując ogromną stratę sygnału i odbicia. Szczegóły poziomu Senior: Ferrula APC ma szlif 8°, a UPC płaski/lekko wypukły. Ich połączenie tworzy klinową szczelinę powietrzną dającą 3–6+ dB tłumienia, wysokie odbicia wsteczne zakłócające laser oraz ryzyko ukruszenia ceramicznej ferruli.'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt okablowania strukturalnego i dobór zasięgów dla 2-halowego Data Center',
        objectives: [
          'Sklasyfikować magistrale ToR-to-Leaf (15 m), Leaf-to-Spine (85 m) i Hall-to-Hall (450 m) zgodnie z limitami kart katalogowych Cisco',
          'Wykryć niezgodności polerowania (UPC vs APC) oraz klasy włókna na uplinkach Nexus 9300'
        ],
        steps: [
          'Dla traktu Leaf-to-Spine 85 m na OM3 uzasadnij, dlaczego `10GBASE-SR` (`300 m`) mieści się w normie, a `25GBASE-SR` / `100GBASE-SR4` (`70 m`) narusza specyfikację.',
          'Dobierz optykę jednomodową OS2 (`100G-DR` lub `100G-LR4`) dla połączenia międzyhalowego 450 m i udokumentuj wymóg polerowania `LC/UPC`.',
          'Pobierz `show interface ethernet 1/49 transceiver` oraz `counters errors` w NX-OS, potwierdzając zero błędów warstwy fizycznej.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. nx5d2a-opt-form-factors
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-form-factors',
    {
      title: 'Форм-фактори SFP, SFP+, SFP28, QSFP+, QSFP28 і QSFP-DD та еволюція швидкостей',
      designBrief:
        'Зіставте електричні лінії SerDes, модуляцію NRZ проти PAM4, зворотну сумісність шахт, теплові й енергетичні бюджети та еволюцію портів Cisco Nexus 9300/9500/9800 від 1G SFP до 400G/800G QSFP-DD.',
      overview:
        'Щільність портів ЦОД зростає за двома осями: **кількість ліній** (1 лінія у шахтах SFP проти 4 у QSFP і 8 у QSFP-DD) та **сигналізація SerDes на лінію** (1G/10G/25G **NRZ** проти 50G/100G **PAM4**). На комутаторах Cisco Nexus 9000 шахта **QSFP28** (`4x 25G` NRZ = 100G) механічно збігається з **QSFP+** (`4x 10G` = 40G), а **QSFP-DD** (`Double Density`, `8x 50G` PAM4 = 400G або `8x 100G` PAM4 = 800G) поглиблює електричний роз’єм другим рядом контактів, завдяки чому модулі 100G QSFP28 і 40G QSFP+ зберігають зворотну сумісність у портах 400G.',
      keyConcepts: [
        {
          term: 'Однолінійна еволюція (SFP -> SFP+ -> SFP28 -> SFP56)',
          detail: '`SFP` (1G, 8b/10b), `SFP+` (10G, 10.3125 Gbps 64b/66b NRZ), `SFP28` (25G, 25.78 Gbps NRZ) та `SFP56` (50G, 26.56 GBd PAM4) мають ідентичний компактний форм-фактор. Вищі швидкості звужують бюджет втрат на PCB, потребують підтримки SerDes ASIC і вищого теплового бюджету (від 1.0 W до 1.5–2.0 W).'
        },
        {
          term: 'Чотири- та восьмилінійна еволюція (QSFP+ -> QSFP28 -> QSFP-DD)',
          detail: '`QSFP+` агрегує `4x 10G` (`40G`), а `QSFP28` — `4x 25G` (`100G`). `QSFP-DD` додає другий ряд контактів позаду основного ряду QSFP28 у тій самій ширині порту, подвоюючи кількість електричних ліній до **8**: `8x 50G PAM4` (`400G`) або `8x 100G PAM4` (`800G`), при цьому споживання зростає з ~3.5–5 W (`QSFP28`) до **12–20+ W** (`QSFP-DD` / когерентна `400G-ZR`).'
        },
        {
          term: 'Модуляція NRZ проти PAM4 та правила сумісності',
          detail: 'NRZ кодує 1 біт на символ (`0` або `1`), а **PAM4** — 2 біти (`00, 01, 10, 11`), подвоюючи швидкість на `26.56 GBd` (`50G`) чи `53.125 GBd` (`100G`) ціною зниження співвідношення сигнал/шум на ~9.5 dB, що робить RS-FEC обов’язковим. Шахта `QSFP-DD` приймає `QSFP28`/`QSFP+`, але `QSFP28` не може заживити або тактувати `QSFP-DD`, а робота `1G SFP` у порту `SFP28` залежить від підтримки ASIC і релізу NX-OS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Приклади поколінь портів Nexus 9300',
          detail: 'На **Nexus 93180YC-FX3** порти `1–48` — це шахти `1G/10G/25G` SFP28, а порти `49–54` — аплінки `40G/100G` QSFP28. На **Nexus 9332D-GX2B** (`400G` leaf/spine) порти `1–32` — це `400G QSFP-DD`, що дозволяє використовувати `100G QSFP28` сьогодні та переходити на `400G QSFP-DD` без заміни шасі.'
        },
        {
          title: 'Теплові й енергетичні бюджети (QSFP28 проти QSFP-DD / ZR)',
          detail: 'Типовий `QSFP-100G-SR4-S` споживає <=3.5 W, тоді як `400G-DR4` / `FR4` QSFP-DD — `8–12 W`, а когерентні `400G-ZR` / `OpenZR+` — `16–20+ W`. Високопотужні модулі потребують сертифікованого напрямку обдуву Nexus, підвищених обертів вентиляторів та інколи дотримання теплового інтервалу між сусідніми портами.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вважайте, що кожен порт `SFP28` підтримує мідний `1G SFP` (`GLC-TE`) чи `100M`, або що кожен `QSFP28` приймає `QSFP+` без обмежень port-group. Встановлення потужної когерентної оптики `QSFP-DD` у непідтримувані слоти чи за зворотного обдуву загрожує перегрівом (`Transceiver high temp alarm`) та вимкненням порту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед апгрейдом аплінків із `40G QSFP+` до `100G QSFP28` чи `400G QSFP-DD` звірте цільові PID у Cisco Nexus 9000 Transceiver Matrix і перевірте групові обмеження (`show interface capabilities`). Залишайте один резервний аплінк на попередньому поколінні оптики під час переключення, щоб відкат вимагав лише `shutdown`, повернення старого трансивера та відновлення `speed` / `checkpoint`.'
        }
      ],
      cliTitles: [
        'Перевірка можливостей SFP28 і QSFP-DD та EEPROM трансиверів (Simulated evidence)',
        'Явна фіксація швидкості та перевірка температури потужної оптики (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 capabilities` підтверджує підтримувані швидкості `1000,10000,25000` для SFP28, `show inventory` відображає сертифіковані Cisco PID (`SFP-25G-SR-S`, `QSFP-100G-FR-S`, `QDD-400G-FR4-S`), а `show environment temperature` показує робочі температури нижче порогів тривоги.',
      comparisonTable: {
        title: 'Форм-фактори трансиверів ЦОД та архітектура електричних ліній',
        headers: ['Форм-фактор', 'Електричні лінії', 'Модуляція / Швидкість', 'Макс. сумарна швидкість', 'Зворотна сумісність'],
        rows: [
          ['**SFP / SFP+**', '1x Tx/Rx лінія', '1G (8b/10b) / 10G NRZ', '1G / 10G', 'Шахта `SFP+` зазвичай приймає `1G SFP` (перевіряйте ASIC/OS)'],
          ['**SFP28**', '1x Tx/Rx лінія', '25G NRZ (~25.78 Gbps)', '25G', 'Приймає `SFP+` (`10G`) і часто `SFP` (`1G`) за правилами порту'],
          ['**QSFP+**', '4x Tx/Rx лінії', '4x 10G NRZ', '40G', 'Без `SFP+` напряму — потрібен адаптер `QSA` (`CVR-QSFP-SFP10G`)'],
          ['**QSFP28**', '4x Tx/Rx лінії', '4x 25G NRZ (або 1x100G PAM4 оптично)', '100G', 'Приймає `QSFP+` (`40G`) або `QSA` (`10G/25G` залежно від SKU)'],
          ['**QSFP-DD**', '8x Tx/Rx ліній (2 ряди)', '8x 50G PAM4 / 8x 100G PAM4', '400G / 800G', 'Приймає `QSFP28` (`100G`) та `QSFP+` (`40G`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Мідний `1G` `GLC-TE` або `SFP-10G-SR`, вставлений у `25G` SFP28 порт Nexus, залишається у стані `xcvrAbsen` чи `Speed mismatch` / `notconnect`',
          causes: [
            'Порт Nexus має жорстке `speed 25000` або входить до 4-портової групи тактування (`port-group`), що вимагає однакової швидкості.',
            'Конкретний порт або адаптер QSA не підтримує тактування `1G` SerDes у поточному релізі NX-OS.'
          ],
          resolution: [
            'Перевірте `show interface ethernet 1/X capabilities` та Release Notes Nexus 9000 щодо обмежень `1G` і port-group.',
            'Задайте `speed 1000` або `speed 10000` (де підтримується) чи використайте сертифікований адаптер `CVR-QSFP-SFP10G` / `CVR-QSFP28-SFP25G`.'
          ]
        },
        {
          symptom: 'Порт `400G QSFP-DD` вимикається або фіксує `High Temp Warning` під навантаженням, тоді як сусідні `100G` порти холодні',
          causes: [
            'Високопотужна оптика `400G-FR4`/`ZR` (10–20 W) виділяє значне тепло за недостатнього обдуву стійки.',
            'Профіль вентиляторів шасі або версія NX-OS не оптимізовані під високий тепловий клас модуля.'
          ],
          resolution: [
            'Перевірте температуру в `show interface transceiver details` і датчики `show environment fan` / `temperature`.',
            'Узгодьте напрямок потоку повітря з гарячим/холодним коридором і перевірте мінімальний реліз NX-OS для високопотужних `QSFP-DD`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як `QSFP-DD` подвоює пропускну здатність відносно `QSFP28` за точно такої самої ширини передньої панелі?',
          a: 'B1-B2: Він додає другий ряд електричних контактів усередині шахти й переходить із 25G NRZ на 50G або 100G PAM4. Детальніше рівня Senior: `QSFP-DD` (Double Density) подовжує плату модуля другим 38-піновим рядом контактів, збільшуючи кількість електричних ліній із 4 (`QSFP28`) до 8. У поєднанні з 50G PAM4 (`8x50G = 400G`) або 100G PAM4 (`8x100G = 800G`) це дає 4x–8x приріст при збереженні механічної сумісності з `QSFP28`/`QSFP+`.'
        },
        {
          q: 'Чому модуляція PAM4 на 50G/100G на лінію потребує значно сильнішої корекції FEC, ніж 10G/25G NRZ?',
          a: 'B1-B2: PAM4 кодує чотири рівні напруги замість двох у тій самій амплітуді сигналу, тому стає значно чутливішою до шуму. Детальніше рівня Senior: NRZ має 2 рівні (1 біт/символ), тоді як PAM4 ділить вертикальне вікно на 4 рівні (2 біти/символ), створюючи три вузькі суб-ока зі штрафом ~9.5 dB по SNR. Без потужного KP4 RS-FEC (`Clause 91`/`119`) сирий BER `1e-5`–`1e-4` руйнував би кадри.'
        },
        {
          q: 'Чи можна вставити модуль `100G QSFP28` у порт `400G QSFP-DD`, і чи працює це у зворотному напрямку?',
          a: 'B1-B2: `100G QSFP28` працює у шахті `400G QSFP-DD` (за підтримки NX-OS), але `QSFP-DD` не працюватиме в шахті `QSFP28`. Детальніше рівня Senior: Шахта `QSFP-DD` контактує лише переднім рядом із мілкішим модулем `QSFP28`/`QSFP+` і перемикає лінії SerDes (часто через `speed 100000` або `interface breakout`). У шахті `QSFP28` немає другого ряду контактів, 8 ліній SerDes і теплового запасу під `QSFP-DD`.'
        },
        {
          q: 'Коли на комутаторі Nexus виправдано використовувати адаптер `QSA` або `QSA28` (`CVR-QSFP-SFP10G` / `CVR-QSFP28-SFP25G`)?',
          a: 'B1-B2: Коли потрібно підключити один `10G SFP+` чи `25G SFP28` лінк у вільний `40G/100G` QSFP порт без breakout на 4 порти. Детальніше рівня Senior: Адаптер `QSA`/`QSA28` маршрутизує 1 із 4 ліній QSFP на слот SFP+/SFP28 і залишає інші 3 лінії неактивними (втрата 75% ємності порту) — це виправдано лише для поодиноких зовнішніх стиків.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План форм-факторів і зворотної сумісності для Nexus 93180YC-FX3 та 9332D-GX2B',
        objectives: [
          'Спланувати підключення серверів і spine 1G/10G/25G/100G/400G до шахт SFP28, QSFP28 та QSFP-DD',
          'Визначити випадки застосування адаптерів `QSA`/`QSA28` і фіксації `speed`'
        ],
        steps: [
          'Розподіліть змішану стійку з 1G OOB-пристроями, 25G серверами та 100G/400G аплінками.',
          'Перегляньте `show interface ethernet 1/1 capabilities` та `1/49 capabilities` у NX-OS для фіксації допустимих швидкостей.',
          'Опишіть сценарій підключення одного `25G SFP28` через `QSA28` у `QSFP-DD`, зафіксувавши втрату 7 із 8 ліній.'
        ]
      }
    },
    {
      title: 'Formaty SFP, SFP+, SFP28, QSFP+, QSFP28 i QSFP-DD oraz ewolucja prędkości',
      designBrief:
        'Powiąż linie elektryczne SerDes, modulację NRZ vs PAM4, kompatybilność wsteczną gniazd, budżety termiczne i zasilania oraz ewolucję portów Cisco Nexus 9300/9500/9800 od 1G SFP po 400G/800G QSFP-DD.',
      overview:
        'Gęstość portów w centrum danych rośnie w dwóch wymiarach: **liczba linii** (1 linia w SFP vs 4 w QSFP i 8 w QSFP-DD) oraz **sygnalizacja SerDes na linię** (1G/10G/25G **NRZ** vs 50G/100G **PAM4**). W przełącznikach Cisco Nexus 9000 gniazdo **QSFP28** (`4x 25G` NRZ = 100G) ma te same wymiary co **QSFP+** (`4x 10G` = 40G), natomiast **QSFP-DD** (`Double Density`, `8x 50G` PAM4 = 400G lub `8x 100G` PAM4 = 800G) pogłębia złącze elektryczne o drugi rząd styków, dzięki czemu starsze moduły 100G QSFP28 i 40G QSFP+ zachowują mechaniczną kompatybilność wsteczną w portach 400G.',
      keyConcepts: [
        {
          term: 'Ewolucja jednoliniowa (SFP -> SFP+ -> SFP28 -> SFP56)',
          detail: '`SFP` (1G, 8b/10b), `SFP+` (10G, 10.3125 Gbps 64b/66b NRZ), `SFP28` (25G, 25.78 Gbps NRZ) oraz `SFP56` (50G, 26.56 GBd PAM4) dzielą identyczny kompaktowy obrys mechaniczny. Wyższe prędkości zaostrzają budżet strat na PCB, wymagają odpowiedniego SerDes ASIC i większej mocy (od 1.0 W do 1.5–2.0 W).'
        },
        {
          term: 'Ewolucja 4- i 8-liniowa (QSFP+ -> QSFP28 -> QSFP-DD)',
          detail: '`QSFP+` agreguje `4x 10G` (`40G`), a `QSFP28` — `4x 25G` (`100G`). `QSFP-DD` dodaje drugi rząd styków za rzędem głównym QSFP28 przy tej samej szerokości klatki, podwajając liczbę linii elektrycznych do **8**: `8x 50G PAM4` (`400G`) lub `8x 100G PAM4` (`800G`), przy wzroście poboru mocy z ~3.5–5 W (`QSFP28`) do **12–20+ W** (`QSFP-DD` / koherentne `400G-ZR`).'
        },
        {
          term: 'Sygnalizacja NRZ vs PAM4 i reguły kompatybilności',
          detail: 'NRZ koduje 1 bit na symbol (`0` lub `1`); **PAM4** koduje 2 bity (`00, 01, 10, 11`), podwajając przepływność przy `26.56 GBd` (`50G`) lub `53.125 GBd` (`100G`) kosztem ~9.5 dB gorszego SNR, co wymusza silne RS-FEC. Klatka `QSFP-DD` przyjmie moduł `QSFP28`/`QSFP+`, lecz `QSFP28` nie zasili modułu `QSFP-DD`, a obsługa `1G SFP` w porcie `SFP28` zależy od konkretnego ASIC i wersji NX-OS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przykłady sprzętowe Nexus 9300 między generacjami',
          detail: 'W **Nexus 93180YC-FX3** porty `1–48` to gniazda `1G/10G/25G` SFP28, a porty `49–54` to uplinki `40G/100G` QSFP28. W **Nexus 9332D-GX2B** (`400G` leaf/spine) porty `1–32` to `400G QSFP-DD`, pozwalające używać modułów `100G QSFP28` dziś i migrować do `400G QSFP-DD` bez wymiany przełącznika.'
        },
        {
          title: 'Koperty termiczne i zasilania (QSFP28 vs QSFP-DD / ZR)',
          detail: 'Standardowy `QSFP-100G-SR4-S` pobiera <=3.5 W, moduły `400G-DR4` / `FR4` QSFP-DD `8–12 W`, a koherentne `400G-ZR` / `OpenZR+` `16–20+ W`. Optyka wysokiej mocy wymaga odpowiedniego kierunku przepływu powietrza, profilu wentylatorów i czasem odstępów termicznych między portami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że każdy port `SFP28` wspiera miedziany `1G SFP` (`GLC-TE`) lub `100M`, ani że każdy `QSFP28` obsługuje `QSFP+` bez ograniczeń grup portów. Włożenie modułu `QSFP-DD` wysokiej mocy (`ZR`) do niecertyfikowanego slotu lub przy odwróconym chłodzeniu grozi alarmem termicznym i wyłączeniem portu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed migracją uplinków z `40G QSFP+` na `100G QSFP28` lub `400G QSFP-DD` zweryfikuj docelowe PID w macierzy Cisco Nexus 9000 Transceiver Matrix i sprawdź ograniczenia `port-group` (`show interface capabilities`). Zachowaj jeden zapasowy uplink na poprzedniej generacji optyki podczas prac, aby wycofanie wymagało tylko `shutdown`, włożenia starego modułu i przywrócenia `speed` / `checkpoint`.'
        }
      ],
      cliTitles: [
        'Inspekcja możliwości portów SFP28 i QSFP-DD oraz EEPROM transceiverów (Simulated evidence)',
        'Jawne wymuszenie prędkości i kontrola temperatury optyki dużej mocy (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 capabilities` wyświetla obsługiwane prędkości `1000,10000,25000` dla SFP28, `show inventory` listuje zweryfikowane PID Cisco (`SFP-25G-SR-S`, `QSFP-100G-FR-S`, `QDD-400G-FR4-S`), a `show environment temperature` potwierdza temperatury znacznie poniżej progów alarmowych.',
      comparisonTable: {
        title: 'Formaty transceiverów Data Center i architektura linii elektrycznych',
        headers: ['Format', 'Linie elektryczne', 'Modulacja / Przepływność', 'Maks. prędkość łączna', 'Kompatybilność wsteczna'],
        rows: [
          ['**SFP / SFP+**', '1x linia Tx/Rx', '1G (8b/10b) / 10G NRZ', '1G / 10G', 'Gniazdo `SFP+` zwykle przyjmuje `1G SFP` (sprawdź ASIC/OS)'],
          ['**SFP28**', '1x linia Tx/Rx', '25G NRZ (~25.78 Gbps)', '25G', 'Przyjmuje `SFP+` (`10G`) i często `SFP` (`1G`) wg reguł portu'],
          ['**QSFP+**', '4x linie Tx/Rx', '4x 10G NRZ', '40G', 'Brak natywnego `SFP+` bez adaptera `QSA` (`CVR-QSFP-SFP10G`)'],
          ['**QSFP28**', '4x linie Tx/Rx', '4x 25G NRZ (lub 1x100G PAM4 optycznie)', '100G', 'Przyjmuje `QSFP+` (`40G`) lub `QSA` (`10G/25G` wg SKU)'],
          ['**QSFP-DD**', '8x linii Tx/Rx (2 rzędy)', '8x 50G PAM4 / 8x 100G PAM4', '400G / 800G', 'Przyjmuje `QSFP28` (`100G`) i `QSFP+` (`40G`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Miedziany `1G` `GLC-TE` lub `SFP-10G-SR` włożony do portu `25G` SFP28 Nexus pozostaje w stanie `xcvrAbsen` lub `Speed mismatch` / `notconnect`',
          causes: [
            'Port Nexus ma wymuszone `speed 25000` lub dzieli 4-portową grupę zegarową (`port-group`) wymagającą jednolitej prędkości.',
            'Dany port lub adapter QSA nie wspiera zegara `1G` SerDes w używanej wersji NX-OS/ASIC.'
          ],
          resolution: [
            'Sprawdź `show interface ethernet 1/X capabilities` oraz Release Notes Nexus 9000 pod kątem ograniczeń `1G` i port-group.',
            'Ustaw jawnie `speed 1000` lub `speed 10000` (tam gdzie wspierane) lub użyj zatwierdzonego adaptera `CVR-QSFP-SFP10G` / `CVR-QSFP28-SFP25G`.'
          ]
        },
        {
          symptom: 'Port `400G QSFP-DD` wyłącza się lub loguje `High Temp Warning` pod obciążeniem, podczas gdy sąsiednie porty `100G` są chłodne',
          causes: [
            'Moduły `400G-FR4`/`ZR` wysokiej mocy (10–20 W) generują gęste ciepło przy zablokowanym przepływie powietrza w szafie.',
            'Profil wentylatorów lub wersja NX-OS nie spełnia wymagań chłodzenia dla danej klasy termicznej optyki.'
          ],
          resolution: [
            'Zweryfikuj temperaturę w `show interface transceiver details` oraz czujniki `show environment fan` / `temperature`.',
            'Dopasuj kierunek przepływu powietrza do korytarzy szafy i potwierdź minimalną wersję NX-OS dla optyki `QSFP-DD` dużej mocy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `QSFP-DD` podwaja przepustowość względem `QSFP28` przy zachowaniu tej samej szerokości na panelu przednim?',
          a: 'B1-B2: Dodaje drugi rząd styków elektrycznych w gnieździe i przechodzi z 25G NRZ na 50G lub 100G PAM4. Szczegóły poziomu Senior: `QSFP-DD` (Double Density) wydłuża krawędź PCB o drugi 38-pinowy rząd styków, zwiększając liczbę linii elektrycznych z 4 (`QSFP28`) do 8. Z 50G PAM4 (`8x50G = 400G`) lub 100G PAM4 (`8x100G = 800G`) daje to 4x–8x większą przepustowość przy zachowaniu mechanicznej kompatybilności z `QSFP28` i `QSFP+`.'
        },
        {
          q: 'Dlaczego modulacja PAM4 przy 50G/100G na linię wymaga znacznie silniejszej korekcji FEC niż 10G/25G NRZ?',
          a: 'B1-B2: PAM4 upycha cztery poziomy napięcia zamiast dwóch w tej samej amplitudzie sygnału, przez co jest znacznie bardziej wrażliwa na szum. Szczegóły poziomu Senior: NRZ używa 2 poziomów (1 bit/symbol), a PAM4 dzieli otwarcie oka na 4 poziomy (2 bity/symbol), tworząc trzy węższe pod-oka i ~9.5 dB kary SNR. Surowy BER `1e-5`–`1e-4` powodowałby stałe straty ramek bez korekcji KP4 RS-FEC (`Clause 91`/`119`).'
        },
        {
          q: 'Czy można włożyć moduł `100G QSFP28` do portu `400G QSFP-DD`, i jak wygląda sytuacja odwrotna?',
          a: 'B1-B2: Moduł `100G QSFP28` zadziała w porcie `400G QSFP-DD` (jeśli NX-OS to wspiera), ale moduł `QSFP-DD` nie zadziała w gnieździe `QSFP28`. Szczegóły poziomu Senior: Gniazdo `QSFP-DD` styka się tylko pierwszym rzędem pinów z krótszym modułem `QSFP28`/`QSFP+` i konfiguruje linie SerDes (np. przez `speed 100000` lub `interface breakout`). Klatce `QSFP28` brakuje drugiego rzędu styków, 8 linii SerDes oraz budżetu mocy i chłodzenia.'
        },
        {
          q: 'Kiedy warto zastosować adapter `QSA` lub `QSA28` (`CVR-QSFP-SFP10G` / `CVR-QSFP28-SFP25G`) na przełączniku Nexus?',
          a: 'B1-B2: Gdy trzeba podłączyć pojedynczy link `10G SFP+` lub `25G SFP28` do gniazda `40G/100G` QSFP bez dzielenia go na 4 porty breakout. Szczegóły poziomu Senior: Adapter `QSA`/`QSA28` kieruje 1 z 4 linii QSFP do gniazda SFP+/SFP28 i marnuje pozostałe 3 linie (75% pojemności klatki), co jest uzasadnione tylko dla pojedynczych styków z urządzeniami legacy lub firewallem.'
        }
      ],
      labExercise: {
        title: 'Lab: Plan doboru formatów i kompatybilności wstecznej dla Nexus 93180YC-FX3 oraz 9332D-GX2B',
        objectives: [
          'Zmapować połączenia serwerowe i spine 1G/10G/25G/100G/400G na gniazda SFP28, QSFP28 i QSFP-DD',
          'Określić przypadki wymagające adapterów `QSA`/`QSA28` oraz wymuszenia `speed`'
        ],
        steps: [
          'Zinwentaryzuj szafę mieszaną zawierającą urządzenia 1G OOB, węzły 25G oraz uplinki 100G/400G.',
          'Sprawdź `show interface ethernet 1/1 capabilities` i `1/49 capabilities` w NX-OS, dokumentując wspierane prędkości.',
          'Uzasadnij użycie adaptera `QSA28` dla pojedynczego `25G SFP28` w klatce `QSFP-DD`, odnotowując niewykorzystane linie.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. nx5d2a-opt-dac-aoc-transceivers
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-dac-aoc-transceivers',
    {
      title: 'Пасивні/активні DAC проти AOC проти змінних оптичних трансиверів (ToR проти EoR)',
      designBrief:
        'Оцініть пасивні Twinax DAC, активну мідь ACC/AEC, активні оптичні кабелі AOC та дискретні оптичні трансивери за енергоспоживанням, дальністю, радіусом згину, опором обдуву й логікою обслуговування ToR проти MoR/EoR.',
      overview:
        'У високощільній стійці Nexus вибір між **пасивним Twinax DAC**, **активною міддю (ACC/AEC)**, **активним оптичним кабелем (AOC)** та **дискретними змінними трансиверами + патч-кордами** безпосередньо впливає на енергоспоживання, фронтально-тиловий потік повітря, радіус згину й ізоляцію відмов. **Пасивний DAC** передає сигнал по міді без лазерів (`~0.1 W`, субнаносекундна затримка PHY, мінімальна ціна) на `3–5 m` (`2–3 m` на `100G/400G`), тоді як **AOC** нероз’ємно поєднує оптичні модулі з тонким волокном (`1–30 m`). Дискретна оптика (`SFP28-SR`, `QSFP28-SR4/FR`, `QSFP-DD`) дорожча на старті, але відокремлює несправність кабелю від відмови трансивера у рядах **MoR/EoR**.',
      keyConcepts: [
        {
          term: 'Пасивний Twinax DAC проти активної міді (ACC / AEC)',
          detail: 'Пасивний DAC покладається лише на пасивну мідь та еквалізацію SerDes комутатора (`CTLE`/`DFE`), що обмежує дальність до `1–5 m` на `25G`, `1–3 m` на `100G` і `1–2.5 m` на `400G`. Активна мідь (`ACC` лінійний редрайвер або `AEC` ретаймер) вбудовує мікросхеми відновлення сигналу в роз’єми, подовжуючи тоншу мідь до `5–7 m` ціною `1.5–4 W` і невеликої затримки ретаймера.'
        },
        {
          term: 'Компроміси активного оптичного кабелю (AOC)',
          detail: 'AOC інтегрує лазери й фотодіоди назавжди в обидва кінці оптичного кабелю (`1–30 m`), забезпечуючи тонкий діаметр, малий радіус згину, імунітет до EMI та меншу вагу за товсті пучки Twinax. Проте AOC є **єдиним нерозбірним вузлом**: вихід з ладу одного лазера або затиск волокна вимагає повної заміни та перетягування всього кабелю між стійками.'
        },
        {
          term: 'ToR проти MoR/EoR та вплив на вентиляцію',
          detail: 'У **Top-of-Rack (ToR)** (`<= 2–3 m`) пасивний DAC домінує для підключення серверів до leaf завдяки ~`0.1 W` на порт. У **Middle-of-Row (MoR)** чи **End-of-Row (EoR)** (`5–50 m`) товсті пучки Twinax перекривають перфоровані двері та кабельні організатори Nexus, тому краще переходити на дискретну оптику `SR/SR4/DR` через верхні структуровані лотки.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відмінності DOM-телеметрії та ізоляції ЗІП',
          detail: 'Пасивні Twinax DAC мають EEPROM з PID/виробником (`show interface transceiver`), але **не мають оптичних лазерів чи фотодіодів**, тому рівні Tx/Rx dBm відсутні. Дискретні трансивери дозволяють замінити несправну оптику за 30 секунд без демонтажу міжстійкової траси, тоді як заміна AOC/DAC потребує повної перекладки кабелю.'
        },
        {
          title: 'Чутливість до FEC та взаємодії з NIC',
          detail: 'Довгі `3 m` / `5 m` пасивні `25G/100G` DAC працюють на межі мідного загасання (`~20–22 dB` на частоті Найквіста) і критично залежать від налаштування SerDes та збігу `CL74`/`CL108`/`CL91` FEC. Поєднання 5 m DAC із `no fec` на серверній NIC часто спричиняє періодичні сплески `CRC` при нагріві.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перевищуйте мінімальний радіус згину важких Twinax DAC (зазвичай 5x–10x діаметра кабелю) біля задніх дверей стійки: залом змінює хвильовий опір (`100 ohm`), викликаючи відбиття й втрати пакетів навіть без видимого пошкодження оболонки. Не використовуйте пасивні DAC довші `3 m` на `100G`/`400G` без звірки з матрицею сумісності Cisco Nexus.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тримайте у мобільному комплекті ЦОД щонайменше пару сертифікованих оптичних трансиверів (`SFP-25G-SR-S` / `QSFP-100G-SR4-S`) і патч-кордів OM4/OS2 перед роботами з DAC/AOC. Якщо нога серверного vPC port-channel дає помилки на довгому DAC, переведіть трафік на вцілілу ногу vPC, замініть DAC на AOC чи дискретну оптику та перевірте нульовий приріст `CRC` перед поверненням LACP.'
        }
      ],
      cliTitles: [
        'Ідентифікація пасивного DAC, AOC та змінної оптики у NX-OS (Simulated evidence)',
        'Перевірка стабільності мідного DAC та лічильників помилок/FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 transceiver` ідентифікує `SFP-H25G-CU2M` (Passive Copper) із валідним Cisco PID, а `show interface ethernet 1/1 counters errors` і `counters fec` підтверджують `0` невиправлених блоків FEC та `0` помилок FCS/CRC.',
      comparisonTable: {
        title: 'Компроміси з’єднань: Passive DAC проти Active Copper проти AOC проти дискретної оптики',
        headers: ['Параметр', 'Passive Twinax DAC', 'Active Copper (ACC/AEC)', 'Active Optical (AOC)', 'Дискретна оптика + патч-корд'],
        rows: [
          ['Типова дальність (`25G/100G/400G`)', '`1–5 m` (25G) / `1–3 m` (100G) / `<=2.5 m` (400G)', '`5–7 m`', '`1–30 m` (до `100 m` окремі)', '`70 m` (OM3) до `80 km` (OS2 ZR)'],
          ['Споживання (на бік)', '`~0.1 W` (наднизьке)', '`1.5–4 W`', '`1.5–5 W`', '`1 W` (SFP28) до `12–20 W` (400G QDD/ZR)'],
          ['Радіус згину й обдув', 'Товстий, жорсткий (`24–30 AWG`), заважає обдуву', 'Тонший за пасивний DAC', 'Тонка гнучка оптична оболонка', 'Тонкий патч-корд; структуровані лотки'],
          ['Оптична DOM-телеметрія', 'Ні (лише EEPROM ID)', 'Без оптичних dBm (темп./напруга)', 'Так (внутрішній лазер/темп.)', 'Так (поколінний Tx/Rx dBm, bias, темп.)'],
          ['Найкраща роль у ЦОД', 'Внутрішньостійкові ToR (`<=3 m`)', 'Короткі міжстійкові мідні', 'Сусідні стійки `5–20 m` точка-точка', 'MoR/EoR, Leaf-Spine, патч-панелі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пасивний `5 m` `SFP-H25G-CU5M` Twinax DAC фіксує періодичні флапи та зростання невиправлених помилок FEC щоразу після зачинення дверей стійки',
          causes: [
            'Зачинення перфорованих дверей стискає жорсткий `5 m` Twinax нижче допустимого радіуса згину, створюючи високочастотні відбиття сигналу.',
            'На довжині `5 m` (`25G`) пасивна мідь перебуває на межі бюджету загасання без запасу під нагрів.'
          ],
          resolution: [
            'Огляньте кабель за комутатором і монтажними планками на наявність перегинів чи перетискання стяжками.',
            'Замініть `5 m` пасивний DAC на `AOC` (`SFP-25G-AOC5M`) або дискретні `SFP-25G-SR-S` із гнучким патч-кордом OM4.'
          ]
        },
        {
          symptom: 'Міжстійковий кабель `AOC` остаточно впав після робіт у верхніх лотках, хоча обидва порти показують наявність трансивера',
          causes: [
            'У AOC волокно назавжди вклеєне в трансивери; роздавлена ділянка посередині обриває світло (`-40 dBm` Rx) без можливості замінити лише патч-корд.',
            'Будь-яка поломка одного кінця AOC вимагає повної заміни міжстійкового кабелю.'
          ],
          resolution: [
            'Перевірте `show interface transceiver details` на обох кінцях: нормальний `Tx Power` разом із `-40 dBm` `Rx Power` підтверджує обрив волокна всередині AOC.',
            'Замініть весь AOC або переведіть міжстійкові зв’язки на структуровані магістралі OS2/OM4 зі змінними трансиверами.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пасивні Twinax DAC споживають ~0.1 W і додають майже нульову затримку PHY порівняно з оптичними трансиверами?',
          a: 'B1-B2: У пасивному DAC немає лазерів, фотодіодів або мікросхем оптико-електричного перетворення. Детальніше рівня Senior: Пасивний DAC — це лише екранована мідна пара та мініатюрна EEPROM з даними Cisco PID і загасання. Електричний сигнал NRZ/PAM4 іде напряму з SerDes ASIC комутатора до NIC без O-E-O перетворення чи ретаймерів DSP, на відміну від AOC і змінної оптики.'
        },
        {
          q: 'Коли активний оптичний кабель (AOC) стає операційним тягарем порівняно з дискретними змінними трансиверами?',
          a: 'B1-B2: Коли траса проходить через кілька стійок чи підвісні лотки, заміна пошкодженого AOC вимагає перекладання всього кабелю. Детальніше рівня Senior: Через нероз’ємну конструкцію AOC неможливо ізолювати дефект волокна від дефекту лазера чи замінити трансивер за 30 секунд на лицьовій панелі. У MoR/EoR та Spine-Leaf дискретна оптика поверх патч-панелей відокремлює обслуговування модулів від стаціонарної кабелізації.'
        },
        {
          q: 'Чому максимальна довжина пасивних мідних DAC на `100G` і `400G` падає до `2–3 m`, тоді як на `10G` сягала `5–7 m`?',
          a: 'B1-B2: Вищі частоти сигналу зазнають значно сильнішого скін-ефекту та втрат у мідних провідниках. Детальніше рівня Senior: Перехід від `10G` (`5.15 GHz` Найквіста) до `25G/100G` (`12.89 GHz`) і `400G` (`26.56 GHz` PAM4) різко підсилює резистивний скін-ефект і діелектричні втрати у Twinax. Понад `2–3 m` на 100G/400G навіть товстий кабель 26 AWG перевищує межі еквалізації SerDes без активних ретаймерів (`AEC`) або оптики (`AOC`).'
        },
        {
          q: 'Як правильно інтерпретувати вивід `show interface transceiver details` при діагностиці пасивного Twinax DAC?',
          a: 'B1-B2: Не варто очікувати числових значень Tx/Rx у dBm, бо мідний кабель не випромінює світло. Детальніше рівня Senior: У NX-OS пасивні DAC віддають інвентарну EEPROM (`Type`, `Part Number`, `Nominal Bitrate`, `Length`) для перевірки сертифікації й довжини, тоді як оптичні поля DOM (`Tx Power`, `Rx Power`, `Laser Bias`) залишаються `N/A`. Стан лінка перевіряється через `counters errors`, `counters fec` та логи флапів.'
        }
      ],
      labExercise: {
        title: 'Lab: Вибір носіїв ToR проти EoR та ізоляція доменів відмов',
        objectives: [
          'Обрати оптимальний тип з’єднання (Passive DAC, AOC або дискретна оптика) для 40-стійкового розгортання Nexus 9300',
          'Порівняти EEPROM-телеметрію пасивного DAC та оптичного AOC у NX-OS'
        ],
        steps: [
          'Для стійки ToR із 24 серверами 25G (`1–2 m`) підрахуйте економію потужності при використанні Passive DAC (`~0.1 W`) проти `SFP-25G-SR-S` (`~1.0 W`).',
          'Для ряду MoR 15 m обґрунтуйте дискретну оптику `QSFP-100G-SR4-S` / `DR` замість товстих пучків Twinax.',
          'Порівняйте вивід `show interface transceiver details` NX-OS для мідного DAC і оптичного трансивера.'
        ]
      }
    },
    {
      title: 'Pasywne/aktywne DAC vs AOC vs wymienne transceivery optyczne (ToR vs EoR)',
      designBrief:
        'Oceń pasywne Twinax DAC, aktywną miedź ACC/AEC, aktywne kable optyczne AOC i dyskretne transceivery pod kątem poboru mocy, zasięgu, promienia gięcia, przepływu powietrza oraz serwisu w architekturze ToR vs MoR/EoR.',
      overview:
        'W gęstej szafie Nexus wybór między **pasywnym Twinax DAC**, **aktywną miedzią (ACC/AEC)**, **aktywnym kablem optycznym (AOC)** a **dyskretnymi transceiverami + patchcordami** bezpośrednio wpływa na zużycie energii, przepływ powietrza przód-tył, promień gięcia i izolację awarii. **Pasywny DAC** przesyła sygnał po miedzi bez laserów (`~0.1 W`, subnanosekundowe opóźnienie PHY, najniższy CAPEX) do `3–5 m` (`2–3 m` przy `100G/400G`), natomiast **AOC** trwale zespala układy optyczne z cienkim włóknem (`1–30 m`). Optyka dyskretna (`SFP28-SR`, `QSFP28-SR4/FR`, `QSFP-DD`) kosztuje więcej na starcie, ale oddziela awarie kabla od awarii modułu w rzędach **MoR/EoR**.',
      keyConcepts: [
        {
          term: 'Pasywny Twinax DAC vs aktywna miedź (ACC / AEC)',
          detail: 'Pasywny DAC opiera się wyłącznie na tłumieniu miedzi i korekcji SerDes przełącznika (`CTLE`/`DFE`), ograniczając zasięg do `1–5 m` przy `25G`, `1–3 m` przy `100G` i `1–2.5 m` przy `400G`. Aktywna miedź (`ACC` redriver lub `AEC` retimer) wbudowuje układy regeneracji we wtyki, wydłużając cieńszą miedź do `5–7 m` kosztem `1.5–4 W` i niewielkiego opóźnienia retimera.'
        },
        {
          term: 'Kompromisy aktywnego kabla optycznego (AOC)',
          detail: 'AOC trwale integruje lasery i fotodiody na obu końcach przewodu światłowodowego (`1–30 m`), oferując małą średnicę, ciasny promień gięcia, odporność na EMI i niską wagę względem ciężkich wiązek Twinax. Jednak AOC to **jedna część zamienna**: awaria jednego lasera lub przygniecenie włókna wymaga wymiany i ponownego przeciągnięcia całego kabla.'
        },
        {
          term: 'ToR vs MoR/EoR i wpływ na chłodzenie',
          detail: 'W **Top-of-Rack (ToR)** (`<= 2–3 m`) pasywny DAC dominuje dla serwerów dzięki `~0.1 W` na port. W **Middle-of-Row (MoR)** lub **End-of-Row (EoR)** (`5–50 m`) grube wiązki Twinax blokują perforowane drzwi i organizery kablowe Nexus, faworyzując dyskretną optykę `SR/SR4/DR` w górnych korytach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Różnice w telemetrii DOM i izolacji części zamiennych',
          detail: 'Pasywne Twinax DAC mają EEPROM z PID/producentem (`show interface transceiver`), ale **nie posiadają laserów ani fotodiod**, więc odczyty Tx/Rx dBm są nieobecne. Dyskretna optyka pozwala podmienić uszkodzony moduł w 30 sekund bez ruszania trasy między szafami, podczas gdy wymiana AOC/DAC wymaga pełnego przełożenia przewodu.'
        },
        {
          title: 'Wrażliwość na FEC i kompatybilność z kartami NIC',
          detail: 'Dłuższe `3 m` / `5 m` pasywne kable `25G/100G` DAC pracują na granicy tłumienności miedzi (`~20–22 dB` Nyquista) i mocno polegają na dopasowaniu SerDes oraz zgodnym `CL74`/`CL108`/`CL91` FEC. Połączenie 5 m DAC z ustawieniem `no fec` na karcie NIC często wywołuje okresowe błędy `CRC` pod obciążeniem cieplnym.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przekraczaj minimalnego promienia gięcia ciężkich kabli Twinax DAC (zwykle 5x–10x średnicy kabla) przy drzwiach szafy: zagięcie zmienia impedancję falową (`100 ohm`), powodując odbicia i utratę pakietów nawet bez widocznych pęknięć izolacji. Nie stosuj pasywnych DAC powyżej `3 m` przy `100G`/`400G` bez weryfikacji macierzy kompatybilności Cisco Nexus.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Miej przygotowane w wózku serwisowym co najmniej dwa certyfikowane moduły optyczne (`SFP-25G-SR-S` / `QSFP-100G-SR4-S`) i patchcordy OM4/OS2 przed wymianą DAC lub AOC. Gdy jedna noga serwerowego port-channelu vPC zgłasza błędy na długim DAC, przenieś ruch na sprawną nogę vPC, zamień DAC na AOC lub optykę dyskretną i zweryfikuj brak przyrostu `CRC` przed ponownym włączeniem LACP.'
        }
      ],
      cliTitles: [
        'Rozpoznawanie pasywnego DAC, AOC i optyki wymiennej w NX-OS (Simulated evidence)',
        'Weryfikacja stabilności łącza miedzianego DAC i liczników błędów/FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 transceiver` identyfikuje `SFP-H25G-CU2M` (Passive Copper) z prawidłowym PID Cisco, a `show interface ethernet 1/1 counters errors` oraz `counters fec` potwierdzają `0` nieskorygowanych bloków FEC i `0` błędów FCS/CRC.',
      comparisonTable: {
        title: 'Kompromisy połączeń: Passive DAC vs Active Copper vs AOC vs Optyka dyskretna',
        headers: ['Cecha', 'Passive Twinax DAC', 'Active Copper (ACC/AEC)', 'Active Optical (AOC)', 'Optyka dyskretna + patchcord'],
        rows: [
          ['Typowy zasięg (`25G/100G/400G`)', '`1–5 m` (25G) / `1–3 m` (100G) / `<=2.5 m` (400G)', '`5–7 m`', '`1–30 m` (do `100 m` wybrane)', '`70 m` (OM3) do `80 km` (OS2 ZR)'],
          ['Pobór mocy (na koniec)', '`~0.1 W` (ultraniski)', '`1.5–4 W`', '`1.5–5 W`', '`1 W` (SFP28) do `12–20 W` (400G QDD/ZR)'],
          ['Promień gięcia i chłodzenie', 'Gruby, sztywny (`24–30 AWG`), blokuje nawiew', 'Cieńszy od pasywnego DAC', 'Cienki, giętki płaszcz włókna', 'Cienki patchcord; izolacja w korytach'],
          ['Telemetria optyczna DOM', 'Nie (tylko ID EEPROM)', 'Brak optycznych dBm (temp./V)', 'Tak (wewnętrzny laser/temp.)', 'Tak (Tx/Rx dBm per linia, bias, temp.)'],
          ['Najlepsza rola w DC', 'Wewnątrz szafy ToR (`<=3 m`)', 'Krótkie między sąsiednimi szafami', 'Sąsiednie szafy `5–20 m` P2P', 'MoR/EoR, Leaf-Spine, panele krosowe']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pasywny `5 m` `SFP-H25G-CU5M` Twinax DAC loguje okresowe flapy i rosnące nieskorygowane błędy FEC po każdym zamknięciu drzwi szafy',
          causes: [
            'Zamykanie drzwi dociska sztywny `5 m` kabel Twinax poniżej minimalnego promienia gięcia, generując odbicia wysokiej częstotliwości.',
            'Przy `5 m` (`25G`) pasywna miedź pracuje na krawędzi budżetu tłumienności bez marginesu na wzrost temperatury.'
          ],
          resolution: [
            'Sprawdź przewód za przełącznikiem i listwami pod kątem załamań lub zbyt mocnych opasek kablowych.',
            'Zastąp `5 m` pasywny DAC kablem `AOC` (`SFP-25G-AOC5M`) lub dyskretnymi modułami `SFP-25G-SR-S` z giętkim patchcordem OM4.'
          ]
        },
        {
          symptom: 'Łącze `AOC` między dwoma szafami całkowicie padło po pracach w korytach nadstelażowych mimo wykrywania modułu w obu portach',
          causes: [
            'W kablu AOC włókno jest na stałe połączone z transceiverami; zgniecenie w połowie trasy przerywa światło (`-40 dBm` Rx) bez możliwości wymiany samego patchcordu.',
            'Każde uszkodzenie lasera na jednym końcu AOC wymusza wymianę całego przewodu między szafami.'
          ],
          resolution: [
            'Sprawdź `show interface transceiver details` po obu stronach: prawidłowe `Tx Power` przy `-40 dBm` `Rx Power` potwierdza przerwanie włókna wewnątrz AOC.',
            'Wymień cały przewód AOC lub zmigruj łącza międzyszafowe na magistrale OS2/OM4 z wymiennymi transceiverami.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pasywne kable Twinax DAC pobierają ~0.1 W i dodają niemal zerowe opóźnienie PHY względem optyki?',
          a: 'B1-B2: Pasywny DAC nie ma laserów, fotodiod ani układów konwersji optyczno-elektrycznej we wtyczkach. Szczegóły poziomu Senior: Pasywny DAC to ekranowane pary miedziane oraz mały układ EEPROM z danymi Cisco PID i tłumienności. Sygnał NRZ/PAM4 płynie bezpośrednio z SerDes ASIC przełącznika przez miedź do NIC bez konwersji O-E-O ani opóźnień retimera DSP.'
        },
        {
          q: 'Kiedy aktywny kabel optyczny (AOC) staje się kłopotem operacyjnym w porównaniu z dyskretnymi transceiverami?',
          a: 'B1-B2: Gdy kabel biegnie przez wiele szaf lub koryt nadstelażowych, wymiana uszkodzonego AOC oznacza przeciąganie całej trasy na nowo. Szczegóły poziomu Senior: Z uwagi na zintegrowaną konstrukcję AOC nie oddzielisz awarii kabla od awarii lasera ani nie wymienisz samej wkładki w 30 sekund. W architekturze MoR/EoR i Spine-Leaf dyskretna optyka na panelach krosowych izoluje wymianę modułów od stałego okablowania.'
        },
        {
          q: 'Dlaczego maksymalna długość pasywnego miedzianego DAC dla `100G` i `400G` spada do `2–3 m`, gdy dla `10G` sięgała `5–7 m`?',
          a: 'B1-B2: Wyższe częstotliwości sygnału ulegają znacznie silniejszemu tłumieniu naskórkowemu w miedzi. Szczegóły poziomu Senior: Przejście z `10G` (`5.15 GHz` Nyquista) na `25G/100G` (`12.89 GHz`) i `400G` (`26.56 GHz` PAM4) zwielokrotnia straty rezystancyjne i dielektryczne w Twinax. Powyżej `2–3 m` przy 100G/400G nawet grube żyły 26 AWG przekraczają możliwości korekcji SerDes bez aktywnych retimerów (`AEC`) lub optyki (`AOC`).'
        },
        {
          q: 'Jak interpretować `show interface transceiver details` podczas diagnostyki pasywnego kabla Twinax DAC?',
          a: 'B1-B2: Nie należy oczekiwać odczytów Tx/Rx w dBm, ponieważ kable miedziane nie emitują światła. Szczegóły poziomu Senior: W NX-OS pasywne DAC zwracają dane inwentarzowe EEPROM (`Type`, `Part Number`, `Nominal Bitrate`, `Length`) potwierdzające certyfikację Cisco i długość, podczas gdy optyczne pola DOM (`Tx Power`, `Rx Power`, `Laser Bias`) pozostają `N/A`. Stan łącza weryfikuje się przez `counters errors`, `counters fec` i logi flapów.'
        }
      ],
      labExercise: {
        title: 'Lab: Dobór mediów ToR vs EoR i projektowanie domen awarii dla 40 szaf Nexus 9300',
        objectives: [
          'Dobrać optymalne medium (Passive DAC, AOC lub optyka dyskretna) dla topologii ToR, MoR i EoR',
          'Zweryfikować różnice w telemetrii EEPROM między pasywnym DAC a optycznym AOC w NX-OS'
        ],
        steps: [
          'Dla szafy ToR z 24 serwerami 25G (`1–2 m`) oblicz oszczędność mocy przy użyciu Passive DAC (`~0.1 W`) vs `SFP-25G-SR-S` (`~1.0 W`).',
          'Dla 15 m rzędu MoR uzasadnij użycie dyskretnej optyki `QSFP-100G-SR4-S` / `DR` zamiast ciężkich wiązek Twinax.',
          'Porównaj wyniki `show interface transceiver details` w NX-OS dla miedzianego DAC i transceivera optycznego.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. nx5d2a-opt-lc-mpo-polarity
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-lc-mpo-polarity',
    {
      title: 'Конектори LC Duplex проти MPO/MTP-12/24, полярність Type A/B/C та мапінг волокон',
      designBrief:
        'Опануйте схеми полярності MPO-12 і MPO-24 за TIA-568 (Type A пряма, Type B інверсна, Type C попарна), розкладку паралельних ліній Base-8/12/16, кросування LC A-to-B та узгодження штифтів (pinned/unpinned) для оптики Nexus 40G/100G/400G.',
      overview:
        'Високошвидкісна оптика Nexus поділяється на **дуплексну LC** (`10G-SR/LR`, `25G-SR/LR`, `100G-FR/LR4`, `400G-FR4`) з одним волокном Tx і одним Rx, та **паралельну багатоволоконну MPO/MTP** (`40G-SR4`, `100G-SR4/PSM4`, `400G-DR4/SR8`) із 4 чи 8 просторовими лініями одночасно. На відміну від дуплексного LC, де переставлення кліпси A-to-B миттєво відновлює Tx-to-Rx, ферула MPO фіксує 12, 16 або 24 волокна в одному корпусі. Неправильний вибір **полярності MPO (Type A, B або C)**, змішування ключів **MPO-12/MPO-16** чи стикування двох **pinned (male)** ферул залишає лінії темними (`-40 dBm`) або фізично ламає напрямні штифти.',
      keyConcepts: [
        {
          term: 'Методи полярності TIA-568 (Type A, Type B та Type C)',
          detail: '**Type A** (Key-Up до Key-Down) веде волокна прямо `1->1 ... 12->12`, тому перекид Tx/Rx виконується одним інверсним шнуром чи касетою. **Type B** (Key-Up до Key-Up) дзеркалить увесь масив (`1<->12, 2<->11 ... 4<->9`), напряму поєднуючи Tx `1–4` `40G/100G-SR4` із Rx `9–12`. **Type C** (Key-Up до Key-Down) міняє сусідні пари (`1<->2, 3<->4`) і призначений лише для дуплексних касет LC, а **НЕ** для паралельних `SR4`/`DR4`!'
        },
        {
          term: 'MPO-12 проти MPO-24 та MPO-16 (400G-SR8 / DR4)',
          detail: 'Модулі `QSFP-100G-SR4-S` і `QDD-400G-DR4` (`4x 100G PAM4`) використовують **MPO-12** (`8` активних волокон: `1–4` і `9–12`; центр `5–8` темний). `400GBASE-SR8` (`8x 50G PAM4`) потребує **16 активних волокон** через **MPO-16** (зміщений ключ, один ряд 16 волокон) або **MPO-24** (`2x12` рядів). Через зміщений ключ MPO-12 фізично не сумісний із портом MPO-16 `SR8`.'
        },
        {
          term: 'Гендер конекторів MPO (Pinned Male проти Unpinned Female)',
          detail: 'Оптичні трансивери (`QSFP-100G-SR4-S`, `QDD-400G-DR4`) уже містять **чоловічі напрямні штифти (pinned male)** усередині порту. Тому патч-корди, що вставляються безпосередньо у трансивери Nexus, ОБОВ’ЯЗКОВО мають бути **жіночими (unpinned female)**! Вставлення кабелю зі штифтами у трансивер зі штифтами деформує MT-ферулу та коле торці волокон.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило непарної кількості інверсій (Odd Flip Principle)',
          detail: 'Кожен оптичний канал точка-точка вимагає **непарної сумарної кількості інверсій Tx/Rx** по всій трасі. Для прямого кабелю між двома `QSFP-100G-SR4` один шнур **Type-B** female-to-female дає `1` інверсію. У структурованій трасі (`Шнур 1 + Магістраль + Шнур 2`) використовуйте `Type-B + Type-A + Type-B` (`3` = непарне) або `Type-A + Type-B + Type-A` (`1` = непарне); два сегменти Type-B поспіль (`2` = парне) взаємно компенсуються, спрямовуючи `Tx` у `Tx`!'
        },
        {
          title: 'Ефективність структурованої кабелізації Base-8 проти Base-12',
          detail: 'Класичні магістралі MPO-12 залишають 4 центральні волокна (`33%`) темними на кожному лінку `100G-SR4` чи `400G-DR4` без конверсійних джгутів `2x12 -> 3x8`. Нові фабрики AI та leaf-spine на базі `100G-SR4/PSM4` і `400G-DR4` дедалі частіше стандартизують **Base-8** (`8` волокон на MPO) або **Base-16** (`400G-SR8`) для 100% утилізації скла.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вставляйте патч-корд male (зі штифтами) у трансивер Nexus `QSFP28`/`QSFP-DD` — завжди перевіряйте **unpinned female** перед підключенням. Так само ніколи не застосовуйте магістраль **Type-C** для паралельних `40G/100G-SR4` або `400G-DR4`: Type-C замикає `1<->2` і `3<->4`, тобто повертає Tx `1–4` у Tx `1–4` і залишає Rx `9–12` без світла.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тримайте на майданчику перевірені тестові шнури **MPO-12 Type-B** і **Type-A** female-to-female та реверсивний дуплекс LC під час вмикання магістралей. Якщо структурована траса через касету показує `-40 dBm` по всіх 4 каналах Rx (`show interface transceiver details`), обійдіть касетну трасу прямим шнуром Type-B (у межах досяжності) або поверніть трафік на резервний аплінк до зміни полярності касет.'
        }
      ],
      cliTitles: [
        'Перевірка 4-канальної полярності MPO через поколінний DOM Rx Power (Simulated evidence)',
        'Перевірка синхронізації ліній PCS та статусу порту 100G-SR4 / 400G-DR4 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` показує збалансовані `Tx Power` і `Rx Power` по всіх `Lane 0..3` (уникаючи `-40.00 dBm` через помилку Type-A/Type-C), а інтерфейс переходить у стан `connected`.',
      comparisonTable: {
        title: 'Матриця методів полярності MPO/MTP та розпіновки конекторів',
        headers: ['Метод / Конектор', 'Орієнтація ключа', 'Мапінг волокон', 'Сценарій застосування', 'Стать біля трансивера'],
        rows: [
          ['**MPO Type A**', 'Key-Up до Key-Down', '`1->1, 2->2 ... 12->12`', 'Пряма магістраль (разом з одним патчем Type-B)', 'Female (unpinned)'],
          ['**MPO Type B**', 'Key-Up до Key-Up', '`1<->12, 2<->11 ... 4<->9`', 'Пряме з’єднання `100G-SR4` / `400G-DR4` між комутаторами', 'Female (unpinned)'],
          ['**MPO Type C**', 'Key-Up до Key-Down', '`1<->2, 3<->4 ... 11<->12`', 'ЛИШЕ для дуплексних LC-касет (не працює на `SR4`/`DR4`!)', 'Female (unpinned) на касеті'],
          ['**LC Duplex (A-B)**', 'Кліпса A/B', '`Tx(A)<->Rx(B)`', '`10G/25G-SR/LR`, `100G-FR/LR4`, `400G-FR4`', 'Стандартний LC/UPC дуплекс'],
          ['**MPO-16 (Offset Key)**', 'Зміщений ключ (16 вол.)', '`1..8 Tx` <-> `9..16 Rx` (Type B)', '`400GBASE-SR8` (`8x 50G PAM4`)', 'Female MPO-16 (unpinned)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі 4 канали нового лінка `QSFP-100G-SR4-S` показують нормальний `Tx Power (-1.8 dBm)`, але `-40.00 dBm Rx Power` з обох боків',
          causes: [
            'Два шнури **Type-B** з’єднали через магістраль **Type-B** із неправильним підрахунком (парна кількість перекидів: 2 або 4, тому Tx б’є в Tx).',
            'На всю трасу встановлено прямий **Type-A** або попарний **Type-C** кабель.'
          ],
          resolution: [
            'Простежте кожен сегмент (`Патч A -> Магістраль -> Патч B`) та забезпечте **непарну** кількість інверсій (`Type-B + Type-A + Type-B` або `Type-A + Type-B + Type-A`).',
            'Замініть зайвий шнур Type-B на Type-A (чи навпаки) та переконайтеся, що всі 4 канали Rx вийшли з `-40 dBm`.'
          ]
        },
        {
          symptom: 'Інженер фіксує високе загасання (`-12 dBm` Rx) або фізичний опір при підключенні MPO до `QDD-400G-DR4`',
          causes: [
            'Шнур **male (зі штифтами)** уперся у внутрішні напрямні штифти трансивера `QSFP-DD`.',
            'Забруднена MT-ферула або спроба вставити інший ключ (MPO-16 проти MPO-12).'
          ],
          resolution: [
            'Негайно припиніть натиск та огляньте обидва торці мікроскопом на предмет зігнутих штифтів або тріщин.',
            'Після чищення клінером MPO встановіть кабель **unpinned female** MPO-12 Type-B.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому канал `QSFP-100G-SR4` між двома комутаторами через структуровану трасу не піднімається при використанні магістралі Type-B, одного патча Type-B та одного патча Type-A?',
          a: 'B1-B2: Два сегменти Type-B дають парну кількість інверсій (дві), тому передавачі Tx дивляться у передавачі Tx замість Rx. Детальніше рівня Senior: Потрібна непарна кількість перекидів полярності по всьому тракту. Схема `Type-B (1) + Type-B (1) + Type-A (0) = 2` інверсії скасовує розворот і залишає Rx на `-40 dBm`. За методом TIA-B магістраль Type-B (`1` перекид) поєднують із двома прямими шнурами Type-A (`0` перекидів).'
        },
        {
          q: 'Чому патч-корди MPO, які вставляються безпосередньо в оптику `QSFP28`/`QSFP-DD`, обов’язково мають бути female (без штифтів)?',
          a: 'B1-B2: Усередині самого трансивера вже є металеві напрямні штифти, тож конектор зі штифтами упреться в них і зламається. Детальніше рівня Senior: Паралельні оптичні трансивери (`SR4`, `PSM4`, `DR4`) оснащені двома прецизійними сталевими штифтами у гнізді для точного суміщення 12-волоконного масиву MT. Лише **female (unpinned)** ферула сідає на ці штифти без деформації.'
        },
        {
          q: 'Якщо кабель `Type-B` MPO-12 дзеркалить волокна `1<->12, 2<->11, 3<->10, 4<->9`, чому зворотний порядок ліній не ламає `100GBASE-SR4`?',
          a: 'B1-B2: Протокол `100GBASE-SR4` використовує маркери вирівнювання PCS, завдяки чому приймач сам перевпорядковує переставлені лінії. Детальніше рівня Senior: У `100GBASE-SR4` 20 віртуальних ліній PCS передають маркери `AM0..AM19`, що дозволяють ASIC на прийомі компенсувати перекіс часу (skew) та будь-яку перестановку фізичних ліній (`Lane 0..3` -> `3..0`) без втрати кадрів.'
        },
        {
          q: 'Чому кабель MPO-12 від `100GBASE-SR4` неможливо використати безпосередньо для `400GBASE-SR8` у порті `QSFP-DD`?',
          a: 'B1-B2: `400GBASE-SR8` потребує 16 активних волокон (8 Tx і 8 Rx), а в MPO-12 усього 12 волокон. Детальніше рівня Senior: `400GBASE-SR8` працює на `8x50G PAM4` по 16 багатомодових волокнах через **MPO-16** (зі зміщеним ключем) або **MPO-24**. Натомість одномодовий `400GBASE-DR4` (`4x100G PAM4`) потребує лише 8 волокон і працює на стандартному **MPO-12**.'
        }
      ],
      labExercise: {
        title: 'Lab: Верифікація наскрізної полярності MPO-12 та мапінгу волокон',
        objectives: [
          'Протрасувати волокна `1–12` через `Патч A -> Магістраль -> Патч B` для `100GBASE-SR4` і `400GBASE-DR4`',
          'Діагностувати парну (`Tx-to-Tx`) проти непарної (`Tx-to-Rx`) полярності за допомогою DOM у NX-OS'
        ],
        steps: [
          'Складіть таблицю пінів (`1–4` Tx, `9–12` Rx) для `QSFP-100G-SR4-S` у варіантах `Type-B + Type-B + Type-A` проти `Type-A + Type-B + Type-A`.',
          'Поясніть, чому магістраль `Type-C` блокує `SR4`, але працює за дуплексними LC-касетами.',
          'Перевірте `show interface ethernet 1/49 transceiver details` у NX-OS для балансу Rx dBm по `Lane 0..3`.'
        ]
      }
    },
    {
      title: 'Złącza LC Duplex vs MPO/MTP-12/24, polaryzacja Type A/B/C i mapowanie włókien',
      designBrief:
        'Opanuj schematy polaryzacji TIA-568 dla MPO-12 i MPO-24 (Type A prosty, Type B odwrócony, Type C odwrócony parami), układy Base-8/12/16, krzyżowanie LC A-B oraz płeć złączy (pinned vs unpinned) dla optyki Nexus 40G/100G/400G.',
      overview:
        'Szybka optyka Nexus dzieli się na moduły **dupleksowe LC** (`10G-SR/LR`, `25G-SR/LR`, `100G-FR/LR4`, `400G-FR4`) z jedną parą włókien Tx/Rx oraz moduły **równoległe MPO/MTP** (`40G-SR4`, `100G-SR4/PSM4`, `400G-DR4/SR8`) wysyłające 4 lub 8 torów równocześnie. W odróżnieniu od dupleksu LC — gdzie przełożenie zatrzasku A-B przywraca wyrównanie Tx-Rx w sekundę — ferrula MPO scala 12, 16 lub 24 włókna w jednym korpusie. Błędny dobór **polaryzacji MPO (Type A, B lub C)**, pomieszanie klucza **MPO-12/MPO-16** lub złączenie dwóch ferrul **pinned (male)** daje ciemne tory (`-40 dBm`) albo miażdży piny prowadzące.',
      keyConcepts: [
        {
          term: 'Metody polaryzacji TIA-568 (Type A, Type B i Type C)',
          detail: '**Type A** (Key-Up do Key-Down) prowadzi włókna prosto `1->1 ... 12->12`, więc odwrócenie Tx/Rx odbywa się jednym patchcordem odwróconym lub kasetą. **Type B** (Key-Up do Key-Up) odwraca całą wiązkę (`1<->12, 2<->11 ... 4<->9`), kierując Tx `1–4` z `40G/100G-SR4` wprost na Rx `9–12`. **Type C** (Key-Up do Key-Down) zamienia sąsiednie pary (`1<->2, 3<->4`) i służy wyłącznie do kaset dupleksowych LC, a **NIE** do równoległych `SR4`/`DR4`!'
        },
        {
          term: 'MPO-12 vs MPO-24 i MPO-16 (400G-SR8 / DR4)',
          detail: 'Moduły `QSFP-100G-SR4-S` oraz `QDD-400G-DR4` (`4x 100G PAM4`) używają **MPO-12** (`8` aktywnych włókien: `1–4` i `9–12`; środek `5–8` nieużywany). `400GBASE-SR8` (`8x 50G PAM4`) wymaga **16 aktywnych włókien** przez **MPO-16** (przesunięty klucz, 16 włókien w rzędzie) lub **MPO-24** (`2x12`). Z uwagi na przesunięty klucz wtyk MPO-12 nie pasuje mechanicznie do portu MPO-16 `SR8`.'
        },
        {
          term: 'Płeć złączy MPO (Pinned Male vs Unpinned Female)',
          detail: 'Transceivery optyczne (`QSFP-100G-SR4-S`, `QDD-400G-DR4`) mają wbudowane **męskie piny prowadzące (pinned male)** wewnątrz gniazda. Dlatego patchcordy wpinane bezpośrednio w transceivery Nexus MUSZĄ być **żeńskie (unpinned female)**! Wpięcie kabla z pinami w port z pinami uszkadza ferrulę MT i kruszy końce włókien.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada nieparzystej liczby odwróceń (Odd Flip Principle)',
          detail: 'Każde łącze optyczne P2P wymaga **nieparzystej łącznej liczby odwróceń Tx/Rx** na całej ścieżce. Dla bezpośredniego kabla między dwoma `QSFP-100G-SR4` jeden patchcord **Type-B** female-to-female daje `1` odwrócenie. W okablowaniu strukturalnym (`Patch 1 + Trunk + Patch 2`) stosuj `Type-B + Type-A + Type-B` (`3` = nieparzyste) lub `Type-A + Type-B + Type-A` (`1` = nieparzyste); dwa odcinki Type-B z rzędu (`2` = parzyste) znoszą się i kierują `Tx` w `Tx`!'
        },
        {
          title: 'Efektywność okablowania Base-8 vs Base-12',
          detail: 'Tradycyjne magistrale MPO-12 marnują 4 środkowe włókna (`33%` ciemnego szkła) na każdym łączu `100G-SR4` lub `400G-DR4` bez wiązek konwertujących `2x12 -> 3x8`. Nowe wdrożenia AI i leaf-spine dla `100G-SR4/PSM4` oraz `400G-DR4` standaryzują **Base-8** (`8` włókien na złącze) lub **Base-16** (`400G-SR8`) dla 100% wykorzystania włókien.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wpinaj patchcordu male (z pinami) w moduł Nexus `QSFP28`/`QSFP-DD` — zawsze sprawdź złącze **unpinned female** przy porcie. Nigdy też nie używaj magistrali **Type-C** w łączach równoległych `40G/100G-SR4` ani `400G-DR4`: Type-C krzyżuje `1<->2` i `3<->4`, zapętlając Tx `1–4` z powrotem w Tx `1–4` i zostawiając Rx `9–12` całkowicie ciemne.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Miej w rezerwie zweryfikowane testowe kable **MPO-12 Type-B** i **Type-A** female-to-female oraz patchcord dupleks LC z odwracalnym klipsem podczas odbioru tras. Jeśli ścieżka przez kasetę MPO pokazuje `-40 dBm` na wszystkich 4 torach Rx (`show interface transceiver details`), omiń kasetę bezpośrednim kablem Type-B (w obrębie zasięgu) lub przywróć ruch na zapasowy uplink przed ingerencją w kasety.'
        }
      ],
      cliTitles: [
        'Weryfikacja polaryzacji 4-torowej MPO poprzez odczyt Rx Power per linia w DOM (Simulated evidence)',
        'Sprawdzenie wyrównania linii PCS i statusu portu 100G-SR4 / 400G-DR4 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` wykazuje zrównoważone wartości `Tx Power` oraz `Rx Power` dla `Lane 0..3` (unikając `-40.00 dBm` typowego dla błędu Type-A/Type-C), a status portu przechodzi na `connected`.',
      comparisonTable: {
        title: 'Macierz metod polaryzacji MPO/MTP i mapowania styków',
        headers: ['Metoda / Złącze', 'Orientacja klucza', 'Mapowanie włókien', 'Zastosowanie', 'Płeć przy transceiverze'],
        rows: [
          ['**MPO Type A**', 'Key-Up do Key-Down', '`1->1, 2->2 ... 12->12`', 'Prosty trunk (parowany z jednym patchem Type-B)', 'Female (unpinned)'],
          ['**MPO Type B**', 'Key-Up do Key-Up', '`1<->12, 2<->11 ... 4<->9`', 'Bezpośrednie `100G-SR4` / `400G-DR4` switch-switch', 'Female (unpinned)'],
          ['**MPO Type C**', 'Key-Up do Key-Down', '`1<->2, 3<->4 ... 11<->12`', 'TYLKO kasety dupleksowe LC (nie działa na `SR4`/`DR4`!)', 'Female (unpinned) przy kasecie'],
          ['**LC Duplex (A-B)**', 'Klips A/B', '`Tx(A)<->Rx(B)`', '`10G/25G-SR/LR`, `100G-FR/LR4`, `400G-FR4`', 'Standardowy dupleks LC/UPC'],
          ['**MPO-16 (Offset Key)**', 'Przesunięty klucz (16 wł.)', '`1..8 Tx` <-> `9..16 Rx` (Type B)', '`400GBASE-SR8` (`8x 50G PAM4`)', 'Female MPO-16 (unpinned)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie 4 tory nowego linku `QSFP-100G-SR4-S` wykazują zdrowy `Tx Power (-1.8 dBm)`, lecz `-40.00 dBm Rx Power` na obu przełącznikach',
          causes: [
            'Połączono dwa odcinki **Type-B** w torze o parzystej liczbie odwróceń (2 lub 4), co kieruje Tx wprost na Tx partnera.',
            'Zastosowano tor prosty **Type-A** lub parowany **Type-C** na całej długości.'
          ],
          resolution: [
            'Prześledź każdy segment (`Patch A -> Trunk -> Patch B`) i zapewnij **nieparzystą** liczbę odwróceń (`Type-B + Type-A + Type-B` lub `Type-A + Type-B + Type-A`).',
            'Wymień nadmiarowy patchcord Type-B na Type-A (lub odwrotnie) i potwierdź powrót wszystkich 4 linii Rx z `-40 dBm`.'
          ]
        },
        {
          symptom: 'Technik zgłasza wysokie tłumienie (`-12 dBm` Rx) lub opór mechaniczny przy wpinaniu kabla MPO do modułu `QDD-400G-DR4`',
          causes: [
            'Kabel **male (z pinami)** został dociśnięty do wewnętrznych pinów prowadzących modułu `QSFP-DD`.',
            'Zabrudzona ferrula MT lub próba dopasowania niewłaściwego klucza MPO-16/MPO-12.'
          ],
          resolution: [
            'Natychmiast przerwij docisk i sprawdź mikroskopem oba złącza pod kątem wygiętych pinów lub pękniętego szkła MT.',
            'Po wyczyszczeniu czyścikiem MPO zainstaluj kabel **unpinned female** MPO-12 Type-B.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego link `QSFP-100G-SR4` między dwoma przełącznikami zestawiony przez trunk Type-B, jeden patchcord Type-B i jeden Type-A pozostaje martwy?',
          a: 'B1-B2: Dwa odcinki Type-B dają parzystą liczbę odwróceń (dwa), więc nadajniki Tx trafiają w nadajniki Tx zamiast w Rx. Szczegóły poziomu Senior: Cała ścieżka wymaga nieparzystej liczby zmian polaryzacji. Układ `Type-B (1) + Type-B (1) + Type-A (0) = 2` odwrócenia znosi zamianę par i zostawia `-40 dBm` na Rx. W metodzie TIA-B trunk Type-B (`1` odwrócenie) łączy się z dwoma patchcordami Type-A (`0` odwróceń).'
        },
        {
          q: 'Dlaczego patchcordy MPO podłączane bezpośrednio do modułów `QSFP28`/`QSFP-DD` muszą być żeńskie (unpinned)?',
          a: 'B1-B2: Transceiver ma już wbudowane metalowe piny prowadzące w swoim gnieździe, więc wtyk z pinami zderzy się z nimi i ulegnie zniszczeniu. Szczegóły poziomu Senior: Moduły równoległe (`SR4`, `PSM4`, `DR4`) mają dwa stalowe piny osiujące wewnątrz gniazda MT, które precyzyjnie ustawiają 12-włóknowy rząd. Tylko wtyk **female (unpinned)** wsuwa się bezpiecznie na te piny.'
        },
        {
          q: 'Skoro kabel `Type-B` MPO-12 odwraca kolejność włókien (`1<->12 ... 4<->9`), dlaczego odwrócenie numeracji linii nie psuje `100GBASE-SR4`?',
          a: 'B1-B2: Standard `100GBASE-SR4` wykorzystuje znaczniki wyrównania PCS, dzięki czemu odbiornik sam porządkuje zamienione tory. Szczegóły poziomu Senior: W `100GBASE-SR4` 20 wirtualnych linii PCS przenosi znaczniki `AM0..AM19`, pozwalające układowi ASIC na końcu odbiorczym skompensować skośność czasową (skew) i dowolną permutację fizycznych torów (`Lane 0..3` -> `3..0`).'
        },
        {
          q: 'Dlaczego kabla MPO-12 z łącza `100GBASE-SR4` nie można bezpośrednio użyć dla `400GBASE-SR8` w porcie `QSFP-DD`?',
          a: 'B1-B2: `400GBASE-SR8` potrzebuje 16 aktywnych włókien (8 Tx i 8 Rx), podczas gdy MPO-12 mieści tylko 12 włókien. Szczegóły poziomu Senior: `400GBASE-SR8` działa jako `8x50G PAM4` po 16 włóknach wielomodowych przez złącze **MPO-16** (z przesuniętym kluczem) lub dwurzędowe **MPO-24**. Z kolei jednomodowy `400GBASE-DR4` (`4x100G PAM4`) wykorzystuje 8 włókien i pasuje do standardowego **MPO-12**.'
        }
      ],
      labExercise: {
        title: 'Lab: Weryfikacja polaryzacji MPO-12 end-to-end i mapowania włókien breakout',
        objectives: [
          'Prześledzić numery włókien `1–12` przez `Patch A -> Trunk -> Patch B` dla `100GBASE-SR4` i `400GBASE-DR4`',
          'Rozróżnić awarię parzystych odwróceń (`Tx-to-Tx`) od poprawnej ścieżki (`Tx-to-Rx`) w DOM NX-OS'
        ],
        steps: [
          'Rozrysuj mapowanie pinów (`1–4` Tx, `9–12` Rx) dla `QSFP-100G-SR4-S` przy układach `Type-B + Type-B + Type-A` vs `Type-A + Type-B + Type-A`.',
          'Wyjaśnij, dlaczego trunk `Type-C` blokuje moduły `SR4`, lecz działa za kasetami dupleksowymi LC.',
          'Sprawdź `show interface ethernet 1/49 transceiver details` w NX-OS pod kątem równowagi Rx dBm na `Lane 0..3`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. nx5d2a-opt-power-budgets
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-power-budgets',
    {
      title: 'Оптичні бюджети потужності (математика dBm/dB, пороги Tx/Rx, загасання та запас)',
      designBrief:
        'Виконуйте детерміновані розрахунки оптичного бюджету у dBm/dB на основі datasheet трансиверів Cisco — з урахуванням найгіршого Tx min, чутливості Rx, перевантаження Rx, втрат у волокні/конекторах/зварюваннях та інженерного запасу.',
      overview:
        'Інженерія оптичних лінків спирається на **dBm** (абсолютну потужність відносно `1 mW`, де `0 dBm = 1 mW`, а `-10 dBm = 0.1 mW`) і **dB** (відносні втрати чи підсилення). Важливо: **єдиного універсального порога Tx/Rx для всіх оптичних модулів не існує** — `SFP-10G-SR` (макс. втрати каналу `2.6 dB` на OM3/OM4), `SFP-25G-SR-S` (макс. `1.9 dB`), `SFP-10G-ER` (`40 km` 1550 nm) та `QSFP-100G-LR4-S` (`6.3 dB`) мають окремі специфікації **Tx min/max**, **Rx sensitivity** і **Rx overload** у datasheet Cisco. Як нестача світла, так і його надлишок (на коротких петлях `ER`/`ZR`) призводять до бітових помилок або пошкодження фотодіода.',
      keyConcepts: [
        {
          term: 'Абсолютна потужність (dBm) проти відносних втрат (dB)',
          detail: 'Потужність у `dBm = 10 * log10(P_mW)`. Подвоєння потужності додає `+3 dB`, зменшення вдвічі забирає `-3 dB`, а втрата `90%` світла — `-10 dB`. Оптичний бюджет розраховують як `Tx_min (dBm) - Rx_sensitivity_min (dBm)` (з урахуванням штрафів дисперсії в datasheet), отримуючи відносний запас у `dB`.'
        },
        {
          term: 'Формула бюджету для найгіршого випадку за datasheet Cisco',
          detail: 'Порівнюйте **Доступний оптичний бюджет** (або `Max Channel Insertion Loss` із datasheet) із **Сумарними втратами лінка** = `(Length_km * Fiber_Atten) + (Connector_Pairs * Pair_Loss) + (Splices * Splice_Loss) + Safety_Margin`. Типові норми TIA-568: `0.35–0.40 dB/km` (`1310 nm` OS2), `0.22–0.25 dB/km` (`1550 nm` OS2), `3.0–3.5 dB/km` (`850 nm` MMF), `0.3–0.75 dB` на пару конекторів і `0.1–0.3 dB` на зварне з’єднання.'
        },
        {
          term: 'Захист від перевантаження Rx (небезпека коротких лінків `ER`/`ZR`)',
          detail: 'Згідно з datasheet Cisco (`data_sheet_c78-455693.html`), `SFP-10G-ER` випромінює до `+4.0 dBm` (`-4.7 .. +4.0 dBm`), тоді як його межа **Rx overload становить `-1.0 dBm`**. З’єднання двох `SFP-10G-ER` патч-кордом 2 m (~0.5 dB втрат) подає до `+3.5 dBm` у приймач із межею `-1.0 dBm` — це перенасичує фотодіод без вбудованих оптичних атенюаторів (наприклад, `5–10 dB`)!'
        }
      ],
      architectureDetails: [
        {
          title: 'Приклад розрахунку 1 — `SFP-25G-SR-S` на трасі 80 m OM4',
          detail: 'За Cisco `datasheet-c78-736950.html`, `SFP-25G-SR-S` має `Tx = -8.4 .. +2.4 dBm`, `Rx sensitivity = -10.3 dBm` і макс. втрати каналу **`1.9 dB`** (до 100 m OM4). На 80 m (`0.08 km * 3.5 dB/km = 0.28 dB`) із 2 парами low-loss LC (`2 * 0.30 dB = 0.60 dB`) сумарні втрати складають `0.88 dB` (запас `1.02 dB`). Додавання 2 брудних патч-панелей (`+1.5 dB`) піднімає втрати до `2.38 dB` і зриває бюджет `1.9 dB`, хоча довжина менша за 100 m!'
        },
        {
          title: 'Приклад розрахунку 2 — `QSFP-100G-LR4-S` на 8 km міського OS2',
          detail: 'За Cisco `datasheet-c78-736282.html`, `QSFP-100G-LR4-S` має `Tx = -4.3 .. +4.5 dBm` на лінію, `Rx sensitivity = -10.6 dBm` і ліміт втрат `6.3 dB` на 10 km OS2. На 8 km (`8 * 0.40 = 3.20 dB`) із 4 парами конекторів (`4 * 0.50 = 2.00 dB`) і 3 зварюваннями (`3 * 0.15 = 0.45 dB`) втрати дорівнюють `5.65 dB` — залишається лише `0.65 dB` запасу до `6.3 dB`, що замало для типового резерву старіння `2–3 dB`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вигадуйте універсальних правил на кшталт «усе вище `-12 dBm` завжди працює» або «усі 10G модулі тримають `-15 dBm` Rx»: приймач `10GBASE-SR` втрачає сигнал біля `-9.9 dBm`, а `10GBASE-ER` перевантажується вже вище `-1.0 dBm`! Завжди звіряйте точні табличні значення `Tx min/max`, `Rx sensitivity` і `Rx overload` у datasheet Cisco для конкретного PID перед прийманням темного волокна чи DCI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте темне волокно тестером OLTS або OTDR і встановлюйте фіксовані `dB` атенюатори **до** переключення DCI port-channel на Nexus. При тестуванні `ER`/`ZR` у лабораторії чи короткому кампусі ставте атенюатори `5 dB` / `10 dB` на бік Rx заздалегідь; якщо Rx наближається до порогів перевантаження або чутливості, вимкніть порт і поверніться на перевірені `LR`/`LR4` модулі.'
        }
      ],
      cliTitles: [
        'Аудит порогів тривог datasheet і запасу оптичного бюджету в NX-OS (Simulated evidence)',
        'Порівняння ризику перевантаження ER/ZR на короткій трасі з атенуйованим лінком (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` виводить точні пороги EEPROM High/Low Alarm поруч із живими `Tx/Rx dBm`, що дозволяє обчислити фактичні втрати траси (`Peer Tx dBm - Local Rx dBm`) та звірити запас із datasheet Cisco.',
      comparisonTable: {
        title: 'Оптичні бюджети трансиверів Cisco (перевірені базові дані datasheet)',
        headers: ['Cisco PID трансивера', 'Хвиля / Волокно', 'Потужність Tx (Min..Max)', 'Чутливість Rx / Перевантаження', 'Макс. дальність / Втрати'],
        rows: [
          ['`SFP-10G-SR`', '850 nm MMF', '`-7.3` .. `-1.0 dBm`', '`-9.9 dBm` / `-1.0 dBm`', '300 m OM3 / 400 m OM4 (`2.6 dB`)'],
          ['`SFP-10G-LR`', '1310 nm SMF', '`-8.2` .. `+0.5 dBm`', '`-14.4 dBm` / `+0.5 dBm`', '10 km OS2 (`6.2 dB` бюджет)'],
          ['`SFP-10G-ER`', '1550 nm SMF', '`-4.7` .. `+4.0 dBm`', '`-15.8 dBm` / **`-1.0 dBm`**', '40 km OS2 (потрібна атенюація на коротких трасах!)'],
          ['`SFP-25G-SR-S`', '850 nm MMF', '`-8.4` .. `+2.4 dBm`', '`-10.3 dBm` / `+2.4 dBm`', '70 m OM3 / 100 m OM4 (`1.9 dB`)'],
          ['`QSFP-100G-LR4-S`', '1295–1310 nm SMF', '`-4.3` .. `+4.5 dBm`/лінія', '`-10.6 dBm` / `+4.5 dBm`', '10 km OS2 (`6.3 dB` макс. втрати)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пара модулів `SFP-10G-ER` на стенді, з’єднана 3-метровим жовтим патч-кордом OS2, реєструє `RX_POWER_HIGH_ALARM` та періодично губить кадри',
          causes: [
            'Передавач `SFP-10G-ER` випромінює до `+4.0 dBm`, а межа перевантаження фотодіода становить `-1.0 dBm` (`data_sheet_c78-455693.html`), що спричиняє насичення на короткому шнурі.',
            'Насичення фотодіода спотворює фронти імпульсів і викликає пакетні помилки CRC попри «сильний» сигнал.'
          ],
          resolution: [
            'Перевірте `Rx Power` у `show interface transceiver details` відносно ліміту `-1.0 dBm`.',
            'Встановіть калібровані фіксовані атенюатори `10 dB` LC/UPC на обидва приймачі Rx (зводячи рівень у `-6..-10 dBm`) і підтвердіть зникнення тривоги.'
          ]
        },
        {
          symptom: 'Траса `SFP-25G-SR-S` довжиною 100 m OM4 через 4 патч-панелі показує `-10.8 dBm` Rx та зростання невиправлених помилок FEC',
          causes: [
            'Сумарні втрати каналу (`0.35 dB` волокно + `4 * 0.50 dB` конектори = `2.35 dB`) перевищують ліміт `1.9 dB` для `25GBASE-SR`.',
            'Забруднені адаптери на проміжних панелях додають ще `1–2 dB` зайвого загасання.'
          ],
          resolution: [
            'Виміряйте фактичні втрати (`Peer Tx - Local Rx`), очистьте всі проміжні роз’єми та приберіть зайві комутаційні перемички.',
            'Якщо `>3` проміжних з’єднань неминучі на ~100 m, перейдіть на `SFP-10/25G-LR-S` по одномоду OS2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому з’єднання двох трансиверів `10GBASE-ER` або `10GBASE-ZR` напряму 2-метровим патч-кордом викликає помилки або вихід приймача з ладу?',
          a: 'B1-B2: Далекобійні лазери передають надто потужне світло, що перевантажує чутливий приймач, розрахований на ослаблений сигнал. Детальніше рівня Senior: За Cisco `data_sheet_c78-455693.html`, `SFP-10G-ER` випромінює до `+4.0 dBm` за порога Rx overload `-1.0 dBm` (`ZR` ще нижче, біля `-7.0 dBm`). Без оптичних атенюаторів (`5–15 dB`) фотодіод входить у насичення, руйнуючи форму сигналу та ризикуючи незворотним пошкодженням.'
        },
        {
          q: 'Якщо на лінку `QSFP-100G-LR4-S` `Peer Tx` дорівнює `-2.0 dBm`, а `Local Rx` показує `-9.5 dBm`, чи можна вважати канал здоровим?',
          a: 'B1-B2: Сигнал ще вище порога `-10.6 dBm`, але різниця `7.5 dB` перевищує дозволений бюджет `6.3 dB` і майже не лишає запасу. Детальніше рівня Senior: Не оцінюйте оптику лише за фактом підняття порту. Різниця `Peer Tx - Local Rx = 7.5 dB` викриває перевищення максимальних втрат `6.3 dB` з datasheet `100G-LR4`; забруднення конектора чи температурний дрейф миттєво опустять Rx нижче `-10.6 dBm`.'
        },
        {
          q: 'Чому `SFP-25G-SR-S` обмежений `1.9 dB` максимального загасання каналу, тоді як `10GBASE-SR` допускав `2.6 dB`?',
          a: 'B1-B2: На вищій швидкості 25G оптичне «око» сигналу вужче, тому лінія витримує менше втрат на конекторах і волокні. Детальніше рівня Senior: На 25.78 Gbps по 850 nm MMF модова дисперсія й шумові штрафи поглинають більшу частину бюджету, тому `datasheet-c78-736950.html` звужує ліміт до `1.9 dB` (із RS-FEC) — зайві патч-панелі здатні зірвати 60 m трасу попри запас за метрами.'
        },
        {
          q: 'Як перевести `3 dB` та `10 dB` оптичного загасання у відсоток втраченого світла?',
          a: 'B1-B2: `-3 dB` означає втрату 50% потужності світла, а `-10 dB` — втрату 90% світла. Детальніше рівня Senior: Оскільки шкала децибелів логарифмічна (`10 * log10(P_out / P_in)`), кожні `3 dB` втрат ділять оптичну потужність навпіл, а `10 dB` зменшують її в `10` разів. Одне забруднене з’єднання з втратою `3 dB` знищує половину корисного сигналу.'
        }
      ],
      labExercise: {
        title: 'Lab: Робочий лист розрахунку оптичного бюджету в dBm для DCI та Spine-Leaf',
        objectives: [
          'Обчислити наскрізне загасання та інженерний запас на базі специфікацій Cisco datasheet',
          'Визначити точний номінал фіксованого атенюатора в dB для коротких тестів `ER`/`ZR`'
        ],
        steps: [
          'Порахуйте втрати для 7.5 km OS2 DCI (`0.38 dB/km` @ 1310 nm, 4 пари LC по `0.45 dB`, 2 зварювання по `0.15 dB`) та оцініть запас для `QSFP-100G-LR4-S` (`6.3 dB`).',
          'Визначте номінал Rx-атенюатора для стендової пари `SFP-10G-ER` (`Tx max +4.0 dBm`, `Rx overload -1.0 dBm`) на 2 m патч-корді (`0.5 dB`), щоб отримати цільові `-6 dBm` на Rx.',
          'Перевірте розрахунок за порогами `show interface transceiver details` у NX-OS.'
        ]
      }
    },
    {
      title: 'Budżety mocy optycznej (obliczenia dBm/dB, limity Tx/Rx, tłumienność i margines)',
      designBrief:
        'Wykonuj deterministyczne obliczenia budżetu łącza w dBm/dB na podstawie kart katalogowych Cisco — uwzględniając Tx min/max, czułość Rx, przeciążenie Rx, tłumienie włókna/złączy/spawów oraz margines starzeniowy.',
      overview:
        'Inżynieria łączy optycznych opiera się na **dBm** (moc bezwzględna względem `1 mW`, gdzie `0 dBm = 1 mW`, a `-10 dBm = 0.1 mW`) oraz **dB** (względna strata lub zysk). Kluczowa zasada: **nie istnieje jeden uniwersalny próg Tx/Rx dla wszystkich modułów optycznych** — `SFP-10G-SR` (maks. strata kanału `2.6 dB` na OM3/OM4), `SFP-25G-SR-S` (maks. `1.9 dB`), `SFP-10G-ER` (`40 km` 1550 nm) i `QSFP-100G-LR4-S` (`6.3 dB`) mają odrębne wartości **Tx min/max**, **Rx sensitivity** oraz **Rx overload** w kartach Cisco. Zarówno zbyt słabe światło, jak i zbyt silne (krótkie pętle `ER`/`ZR`) powodują błędy bitowe lub uszkodzenie fotodiody.',
      keyConcepts: [
        {
          term: 'Moc bezwzględna (dBm) vs strata względna (dB)',
          detail: 'Moc w `dBm = 10 * log10(P_mW)`. Podwojenie mocy dodaje `+3 dB`, spadek o połowę to `-3 dB`, a strata `90%` światła to `-10 dB`. Budżet łącza wylicza się jako `Tx_min (dBm) - Rx_sensitivity_min (dBm)` (z uwzględnieniem kar dyspersyjnych z karty katalogowej), otrzymując dostępny zapas w `dB`.'
        },
        {
          term: 'Wzór budżetu dla najgorszego przypadku wg kart Cisco',
          detail: 'Porównuj **Dostępny budżet optyczny** (lub `Max Channel Insertion Loss` z datasheet) z **Całkowitą stratą łącza** = `(Length_km * Fiber_Atten) + (Connector_Pairs * Pair_Loss) + (Splices * Splice_Loss) + Safety_Margin`. Standardowe wartości TIA-568: `0.35–0.40 dB/km` (`1310 nm` OS2), `0.22–0.25 dB/km` (`1550 nm` OS2), `3.0–3.5 dB/km` (`850 nm` MMF), `0.3–0.75 dB` na parę złączy i `0.1–0.3 dB` na spaw.'
        },
        {
          term: 'Ochrona przed przeciążeniem Rx (ryzyko krótkich pętli `ER`/`ZR`)',
          detail: 'Według karty Cisco (`data_sheet_c78-455693.html`) `SFP-10G-ER` nadaje do `+4.0 dBm` (`-4.7 .. +4.0 dBm`), podczas gdy jego próg **Rx overload wynosi `-1.0 dBm`**. Spięcie dwóch `SFP-10G-ER` 2-metrowym patchcordem (~0.5 dB straty) podaje do `+3.5 dBm` na odbiornik o limicie `-1.0 dBm` — przesterowując fotodiodę bez tłumików optycznych (np. `5–10 dB`)!'
        }
      ],
      architectureDetails: [
        {
          title: 'Przykład obliczeniowy 1 — `SFP-25G-SR-S` na 80 m OM4',
          detail: 'Wg Cisco `datasheet-c78-736950.html` `SFP-25G-SR-S` ma `Tx = -8.4 .. +2.4 dBm`, `Rx sensitivity = -10.3 dBm` oraz maks. stratę kanału **`1.9 dB`** (do 100 m OM4). Na 80 m (`0.08 km * 3.5 dB/km = 0.28 dB`) z 2 parami złączy low-loss LC (`2 * 0.30 dB = 0.60 dB`) suma strat wynosi `0.88 dB` (zapas `1.02 dB`). Dodanie 2 zabrudzonych paneli (`+1.5 dB`) podnosi stratę do `2.38 dB`, łamiąc budżet `1.9 dB` mimo długości poniżej 100 m!'
        },
        {
          title: 'Przykład obliczeniowy 2 — `QSFP-100G-LR4-S` na 8 km ciemnego włókna OS2',
          detail: 'Wg Cisco `datasheet-c78-736282.html` `QSFP-100G-LR4-S` ma `Tx = -4.3 .. +4.5 dBm` na tor, `Rx sensitivity = -10.6 dBm` i limit `6.3 dB` na 10 km OS2. Na 8 km (`8 * 0.40 = 3.20 dB`) z 4 parami złączy (`4 * 0.50 = 2.00 dB`) i 3 spawami (`3 * 0.15 = 0.45 dB`) strata wynosi `5.65 dB` — zostaje tylko `0.65 dB` marginesu wobec `6.3 dB`, co nie daje typowej rezerwy starzeniowej `2–3 dB`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wymyślaj uniwersalnych reguł w rodzaju „wszystko powyżej `-12 dBm` zawsze działa” lub „każda optyka 10G znosi `-15 dBm` Rx” — odbiornik `10GBASE-SR` traci sygnał przy `-9.9 dBm`, a `10GBASE-ER` przesterowuje się już powyżej `-1.0 dBm`! Zawsze sprawdzaj dokładne parametry `Tx min/max`, `Rx sensitivity` i `Rx overload` w karcie katalogowej Cisco dla konkretnego PID.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Mierz trasy dark-fiber miernikiem OLTS lub OTDR i dobieraj stałe tłumiki `dB` **przed** przełączeniem port-channeli DCI na Nexus. W testach laboratoryjnych `ER`/`ZR` montuj tłumiki `5 dB` / `10 dB` po stronie Rx przed podpięciem włókna; jeśli Rx zbliża się do przeciążenia lub progu czułości, wyłącz port i wróć na zweryfikowane moduły `LR`/`LR4`.'
        }
      ],
      cliTitles: [
        'Audyt progów alarmowych datasheet oraz marginesu optycznego w NX-OS (Simulated evidence)',
        'Porównanie ryzyka przeciążenia ER/ZR na krótkim torze z łączem tłumionym (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` prezentuje progi High/Low Alarm z EEPROM obok bieżących wartości `Tx/Rx dBm`, umożliwiając wyliczenie rzeczywistej tłumienności toru (`Peer Tx dBm - Local Rx dBm`) i weryfikację marginesu względem kart Cisco.',
      comparisonTable: {
        title: 'Budżety mocy optycznej transceiverów Cisco (zweryfikowane dane z kart katalogowych)',
        headers: ['PID modułu Cisco', 'Fala / Włókno', 'Moc Tx (Min..Max)', 'Czułość Rx / Przeciążenie', 'Maks. zasięg / Strata'],
        rows: [
          ['`SFP-10G-SR`', '850 nm MMF', '`-7.3` .. `-1.0 dBm`', '`-9.9 dBm` / `-1.0 dBm`', '300 m OM3 / 400 m OM4 (`2.6 dB`)'],
          ['`SFP-10G-LR`', '1310 nm SMF', '`-8.2` .. `+0.5 dBm`', '`-14.4 dBm` / `+0.5 dBm`', '10 km OS2 (`6.2 dB` budżet)'],
          ['`SFP-10G-ER`', '1550 nm SMF', '`-4.7` .. `+4.0 dBm`', '`-15.8 dBm` / **`-1.0 dBm`**', '40 km OS2 (wymaga tłumienia na krótkich torach!)'],
          ['`SFP-25G-SR-S`', '850 nm MMF', '`-8.4` .. `+2.4 dBm`', '`-10.3 dBm` / `+2.4 dBm`', '70 m OM3 / 100 m OM4 (`1.9 dB`)'],
          ['`QSFP-100G-LR4-S`', '1295–1310 nm SMF', '`-4.3` .. `+4.5 dBm`/tor', '`-10.6 dBm` / `+4.5 dBm`', '10 km OS2 (`6.3 dB` maks. strata)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Para modułów `SFP-10G-ER` w laboratorium połączona 3-metrowym żółtym patchcordem OS2 loguje `RX_POWER_HIGH_ALARM` i gubi ramki',
          causes: [
            'Nadajnik `SFP-10G-ER` generuje do `+4.0 dBm`, przy progu przeciążenia fotodiody `-1.0 dBm` (`data_sheet_c78-455693.html`), co przesterowuje odbiornik na krótkim kablu.',
            'Nasycenie fotodiody zniekształca zbocza impulsów i wywołuje błędy CRC pomimo „mocnego” sygnału.'
          ],
          resolution: [
            'Zweryfikuj `Rx Power` w `show interface transceiver details` względem limitu `-1.0 dBm`.',
            'Wstaw skalibrowane stałe tłumiki `10 dB` LC/UPC po obu stronach Rx (uzyskując `-6..-10 dBm`) i potwierdź wygaśnięcie alarmu.'
          ]
        },
        {
          symptom: 'Trakt `SFP-25G-SR-S` 100 m OM4 przez 4 panele krosowe wykazuje `-10.8 dBm` Rx i rosnące nieskorygowane błędy FEC',
          causes: [
            'Łączna strata kanału (`0.35 dB` włókno + `4 * 0.50 dB` złącza = `2.35 dB`) przekracza limit `1.9 dB` dla `25GBASE-SR`.',
            'Zabrudzone adaptery na panelach pośrednich dokładają kolejne `1–2 dB` zbędnego tłumienia.'
          ],
          resolution: [
            'Zmierz stratę ścieżki (`Peer Tx - Local Rx`), wyczyść wszystkie złącza pośrednie i usuń zbędne przeskoki krosowe.',
            'Jeśli `>3` panele pośrednie są nieuniknione na ~100 m, przejdź na `SFP-10/25G-LR-S` na włóknie OS2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego bezpośrednie spięcie dwóch modułów `10GBASE-ER` lub `10GBASE-ZR` 2-metrowym patchcordem wywołuje błędy lub uszkodzenie odbiornika?',
          a: 'B1-B2: Lasery dalekiego zasięgu nadają ze zbyt dużą mocą dla czułego odbiornika zaprojektowanego na mocno stłumiony sygnał. Szczegóły poziomu Senior: Wg Cisco `data_sheet_c78-455693.html` `SFP-10G-ER` emituje do `+4.0 dBm` przy limicie Rx overload `-1.0 dBm` (`ZR` jeszcze niżej, ok. `-7.0 dBm`). Bez tłumików optycznych (`5–15 dB`) fotodioda wchodzi w nasycenie, zniekształcając sygnał i ryzykując trwałe uszkodzenie.'
        },
        {
          q: 'Jeśli na łączu `QSFP-100G-LR4-S` `Peer Tx` wynosi `-2.0 dBm`, a `Local Rx` to `-9.5 dBm`, czy łącze można uznać za zdrowe?',
          a: 'B1-B2: Poziom jest jeszcze powyżej progu `-10.6 dBm`, ale strata `7.5 dB` przekracza budżet `6.3 dB` i nie zostawia bezpiecznego zapasu. Szczegóły poziomu Senior: Nie oceniaj toru wyłącznie po statusie link-up. Różnica `Peer Tx - Local Rx = 7.5 dB` przekracza maksymalne dopuszczalne tłumienie `6.3 dB` z karty `100G-LR4`; drobne zabrudzenie lub spadek temperatury zepchnie Rx poniżej `-10.6 dBm`.'
        },
        {
          q: 'Dlaczego `SFP-25G-SR-S` ma limit tłumienności kanału `1.9 dB`, podczas gdy `10GBASE-SR` dopuszczał `2.6 dB`?',
          a: 'B1-B2: Przy wyższej prędkości 25G okno sygnału jest węższe, więc tor toleruje mniejsze straty na złączach i włóknie. Szczegóły poziomu Senior: Przy 25.78 Gbps na 850 nm MMF dyspersja modowa i szum zużywają większą część budżetu mocy, więc `datasheet-c78-736950.html` zawęża limit do `1.9 dB` (z RS-FEC) — nadmiar paneli krosowych może zerwać nawet 60-metrowe łącze.'
        },
        {
          q: 'Jak przeliczyć `3 dB` i `10 dB` tłumienia optycznego na procent utraconego światła?',
          a: 'B1-B2: `-3 dB` oznacza utratę 50% mocy światła, a `-10 dB` oznacza utratę 90% światła. Szczegóły poziomu Senior: Ponieważ skala decybelowa jest logarytmiczna (`10 * log10(P_out / P_in)`), każde `3 dB` strat zmniejsza moc optyczną o połowę, a `10 dB` dzieli ją przez `10`. Jedno brudne złącze o stracie `3 dB` marnuje połowę całego sygnału.'
        }
      ],
      labExercise: {
        title: 'Lab: Arkusz obliczeń budżetu mocy optycznej w dBm dla DCI i Spine-Leaf',
        objectives: [
          'Obliczyć całkowite tłumienie toru i rezerwę inżynierską na podstawie kart katalogowych Cisco',
          'Wyznaczyć dokładną wartość tłumika w dB dla testów laboratoryjnych `ER`/`ZR`'
        ],
        steps: [
          'Policz straty dla 7.5 km OS2 DCI (`0.38 dB/km` @ 1310 nm, 4 pary LC po `0.45 dB`, 2 spawy po `0.15 dB`) i oceń margines dla `QSFP-100G-LR4-S` (`6.3 dB`).',
          'Dobierz wartość tłumika Rx dla pary testowej `SFP-10G-ER` (`Tx max +4.0 dBm`, `Rx overload -1.0 dBm`) na 2 m kablu (`0.5 dB`), celując w `-6 dBm` na Rx.',
          'Zweryfikuj obliczenia z progami alarmowymi `show interface transceiver details` w NX-OS.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. nx5d2a-opt-dom-ddm-monitoring
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-dom-ddm-monitoring',
    {
      title: 'Інтерпретація телеметрії DOM/DDM (Tx/Rx потужність, струм зміщення лазера, температура й тривоги)',
      designBrief:
        'Інтерпретуйте телеметрію DOM/DDM стандартів SFF-8472 і CMIS/SFF-8636 у Cisco NX-OS (`show interface transceiver details`), поєднуючи Tx/Rx dBm, струм зміщення лазера (mA), напругу й температуру для прогнозування деградації до аварії.',
      overview:
        'Сучасні модулі Cisco SFP+/SFP28 (`SFF-8472`), QSFP28 (`SFF-8636`) і QSFP-DD (`CMIS`) містять мікроконтролер діагностики **Digital Optical Monitoring (DOM / DDM)** по шині I2C. Команда `show interface ethernet X/Y transceiver details` у NX-OS розкриває п’ять ключових метрик — **Temperature**, **Supply Voltage**, **Laser Bias Current (mA)**, **Tx Power (dBm)** і **Rx Power (dBm)** — разом із прошитими порогами **Warning** та **Alarm**. Аналіз тренду струму зміщення (`Tx Bias`) поруч із дрейфом `Rx/Tx` дає змогу замінювати деградуючі лазери превентивно у вікно обслуговування.',
      keyConcepts: [
        {
          term: '5 основних метрик DOM і поколінна звітність',
          detail: 'Однолінійні `SFP28` показують один набір значень, тоді як `QSFP28` (`4`-лінійні) і `QSFP-DD` (`8`-лінійні) звітують **окремо по кожній лінії** `Tx Power`, `Rx Power` та `Laser Bias Current` (`Lane 0..3` або `0..7`), а також спільні `Temperature` і `Voltage`. Просідання одного каналу (`Lane 2` на `-14 dBm`, коли інші на `-2 dBm`) миттєво вказує на брудний пін MPO або один слабкий лазер.'
        },
        {
          term: 'Струм зміщення лазера (mA) як предиктивний індикатор зношення',
          detail: 'Лазерні діоди втрачають ефективність при старінні чи перегріві; контур APC усередині модуля компенсує це підвищенням **Tx Bias Current (mA)**, утримуючи вихідну потужність `Tx Power` стабільною. Через це **`Tx Power` виглядає ідеальним аж до моменту, коли `Tx Bias` впирається у поріг Alarm** і лазер раптово гасне — тому моніторинг трендів `Bias mA` через NX-API/gNMI критичний.'
        },
        {
          term: 'Пороги Warning проти Alarm та значення `-40.00 dBm` (`N/A`)',
          detail: 'Перетин **Warning** (`++`/`--`) сигналізує ранню деградацію ще без втрати кадрів, а **Alarm** (`+++`/`---`) означає вихід за межі оптичної специфікації. Якщо фотодіод практично не бачить світла (`<= 0.0001 mW`), логарифмічне перетворення фіксується на **`-40.00 dBm`** (`N/A`), вказуючи на обрив волокна, зворотну полярність або вимкнений передавач (`Tx_Disable`) на іншому боці.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кореляція Tx проти Rx для локалізації несправної сторони',
          detail: 'Завжди порівнюйте DOM на **обох кінцях** лінка: якщо у Switch A `Tx Power = -2.1 dBm` (норма), а у Switch B `Rx Power = -15.5 dBm` (Low Alarm), проблема сидить у тракті `A -> B` (волокно, панель, торець), а не в лазері Switch A. Навпаки, низький `Tx Power` із високим `Bias Current` на Switch A вказує на локальний трансивер.'
        },
        {
          title: 'Винятки підтримки DOM та навантаження опитування',
          detail: 'Пасивні Twinax DAC (`SFP-H25G-CU*`) та мідні `1000BASE-T` (`GLC-TE`) не мають оптичних вимірювань (`DOM is not supported`). Часте CLI/SNMP-опитування `transceiver details` щосекунди на 500+ портах створює навантаження на шину I2C лінійних карт; для потокової телеметрії флоту використовуйте інтервали `30–60 s`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не ігноруйте попередження `High Tx Bias` або `High Temperature` лише тому, що `Tx Power` і лічильники пакетів сьогодні чисті — високий струм зміщення передвіщає швидку смерть лазера. Також переконайтеся, що таблиці калібрування EEPROM увімкнені, перш ніж довіряти порогам DOM несертифікованої сторонньої оптики.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Фіксуйте базовий знімок DOM (`show interface transceiver details`) одразу після кожного монтажу чи заміни оптики для доказового порівняння дрейфу (`> 1.5 dB`). При заміні модуля з високим `Bias` у парі vPC/ECMP спочатку виведіть порт із роботи (`shutdown` або виведення LACP), замініть трансивер, перевірте чистий DOM і поверніть у трафік; за погіршення показників негайно поверніть резервний модуль.'
        }
      ],
      cliTitles: [
        'Повна інспекція DOM-телеметрії та порогів у NX-OS (Simulated evidence)',
        'Масова вибірка DOM по комутатору та фільтрація системного журналу тривог (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` чітко ізолює деградацію однієї лінії (`Lane 2 Rx -9.80 dBm` warning при `-2.45 dBm` на інших), дозволяючи очистити торець MPO до повної відмови `100G`.',
      comparisonTable: {
        title: 'Матриця сигнатур несправностей DOM/DDM у NX-OS',
        headers: ['Патерн у DOM', 'Найімовірніша причина', 'Дефект локальний чи тракту?', 'Першочергова дія'],
        rows: [
          ['Локальний `Tx` норма, віддалений `Rx` `-40 dBm`', 'Обрив волокна, відключений шнур або помилка полярності MPO', 'Дефект тракту / волокна', 'Протрасувати та перевірити цілісність і полярність'],
          ['Локальний `Tx` норма, віддалений `Rx` `-12 dBm` (1 лінія)', 'Брудний пін MPO або перетиснуте одне волокно', 'Дефект торця / тракту', 'Оглянути й очистити MPO клінером IBC'],
          ['Локальний `Tx` падає + **Високий Bias (mA)**', 'Старіння чи перегрів локального лазера', 'Локальний трансивер', 'Запланувати превентивну заміну оптики'],
          ['`Temp` модуля > High Warn (`>70°C`)', 'Забитий потік повітря, несправний вентилятор або гарячий слот', 'Охолодження / шасі', 'Перевірити `show environment fan` і обдув стійки'],
          ['Віддалений `Rx` > High Alarm (`>-1 dBm` на ER)', 'Відсутній атенюатор на короткій потужній трасі', 'Помилка бюджету лінка', 'Додати калібрований атенюатор `5–10 dB` на Rx']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Аплінк `100GBASE-SR4` залишається `up/up`, але накопичує `RS-FEC` виправлені/невиправлені блоки; DOM показує нормальний `Tx` на 4 лініях і `Rx -11.2 dBm` лише на `Lane 2`',
          causes: [
            'Пил, жир або мікроподряпина забруднили лише позицію 10/11 усередині ферули MPO-12.',
            'Частковий згин одного крайнього волокна всередині пігтейлу касети MPO.'
          ],
          resolution: [
            'Перевірте `Tx` сусіда на `Lane 2` через `show interface transceiver details` — якщо `Tx` нормальний (`-2 dBm`), винен пасивний тракт.',
            'Виведіть аплінк із LACP/BGP, очистьте обидва торці MPO сухим клінером IBC, перевірте відеомікроскопом і переконайтеся у відновленні `Lane 2 Rx` до `-2.5 dBm`.'
          ]
        },
        {
          symptom: 'Трансивер `25G` `SFP-25G-LR-S` раптово відмовив уночі, хоча вчора `Tx Power` був `-1.5 dBm`, а `Rx` на пірі — `-3.0 dBm`',
          causes: [
            'Лазер деградував кілька тижнів, а контур APC маскував падіння світла підвищенням **Laser Bias Current (mA)** аж до спрацювання High Alarm і відключення.',
            'Відсутність моніторингу трендів `Bias Current` приховала наближення аварії.'
          ],
          resolution: [
            'Перевірте архівні логи/телеметрію на наявність `Tx Bias Current` High Warning/Alarm перед падінням.',
            'Замініть `SFP-25G-LR-S` та додайте пороги `Tx Bias Current` і `Temperature` до правил моніторингу gNMI/SNMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженер має моніторити **Laser Bias Current (mA)**, навіть коли вихідна потужність `Tx Power (dBm)` виглядає стабільною?',
          a: 'B1-B2: Модуль автоматично підвищує струм зміщення для утримання незмінної оптичної потужності в міру старіння лазера, приховуючи зношення до самої відмови. Детальніше рівня Senior: Контур Automatic Power Control (APC) в оптиці `SFF-8472`/`SFF-8636` нарощує струм (`mA`) при зниженні ККД діода. Тому `Tx Power` здається рівним, поки струм не впреться в апаратну межу і лазер раптово не погасне.'
        },
        {
          q: 'Що фізично означає показник `-40.00 dBm` `Rx Power` у виводі `show interface transceiver details`?',
          a: 'B1-B2: На фотодіод приймача не надходить майже жодного світла — зазвичай через витягнуте, зламане або переплутане по полярності волокно. Детальніше рівня Senior: Логарифм `10 * log10(P_mW)` прямує до мінус нескінченності при наближенні потужності до нуля. Стандарти SFF/CMIS обмежують нульове світло (`<= 0.1 uW`) значенням `-40.00 dBm` (`N/A`).'
        },
        {
          q: 'Як на `QSFP-100G-SR4-S` відрізнити забруднений конектор MPO від несправного трансивера за даними DOM?',
          a: 'B1-B2: Перевірте, чи просідає `Tx Power` (трансивер), чи лише `Rx Power` на приймачі сусіда (волокно/роз’єм). Детальніше рівня Senior: Якщо Switch A має чистий `Tx` і нормальний `Bias Current` на `Lane 0..3`, а Switch B бачить `-10 dBm` `Rx` лише на `Lane 2`, бруд або згин сидить на волокні 2. Низький `Tx` разом із високим `Bias` на Switch A вказує на деградацію самого трансивера Switch A.'
        },
        {
          q: 'Чому пасивні кабелі Twinax DAC та мідні модулі `GLC-TE` не відображають оптичних значень Tx/Rx DOM у NX-OS?',
          a: 'B1-B2: Мідні кабелі та RJ-45 трансивери передають електричний сигнал по провідниках, а не світло лазером. Детальніше рівня Senior: Пасивні DAC містять лише EEPROM з інвентарними даними (PID, виробник, довжина кабелю) без оптичних сторінок DDM, тому діагностика міді спирається на `show interface counters errors`, `counters fec` та логи флапів.'
        }
      ],
      labExercise: {
        title: 'Lab: Зняття базової лінії DOM та тріаж багатоканальних аномалій',
        objectives: [
          'Зчитувати `show interface transceiver details` для однолінійних `SFP28` і 4-лінійних `QSFP28` модулів',
          'Відокремлювати старіння лазера (Bias) від брудного торця MPO за взаємним порівнянням Tx/Rx'
        ],
        steps: [
          'Зніміть Day-0 DOM-метрики (`Temp`, `Voltage`, `Bias mA`, `Tx dBm`, `Rx dBm`) для `Ethernet1/1` (`SFP28`) та `Ethernet1/49` (`QSFP28`).',
          'Порахуйте втрати кожної лінії (`Peer Tx - Local Rx`) і позначте будь-яку лінію з відхиленням `> 2.0 dB` від сусідніх.',
          'Сформуйте правила алертингу за `Bias Current` Warning для планової заміни оптики до відмови.'
        ]
      }
    },
    {
      title: 'Interpretacja telemetrii DOM/DDM (moc Tx/Rx, prąd polaryzacji lasera, temp. i alarmy)',
      designBrief:
        'Interpretuj telemetrię DOM/DDM (SFF-8472 i CMIS/SFF-8636) w Cisco NX-OS (`show interface transceiver details`), korelując moce Tx/Rx dBm, prąd lasera (mA), napięcie i temperaturę, aby wykrywać zużycie przed awarią.',
      overview:
        'Nowoczesne moduły Cisco SFP+/SFP28 (`SFF-8472`), QSFP28 (`SFF-8636`) i QSFP-DD (`CMIS`) integrują mikrokontroler diagnostyczny **Digital Optical Monitoring (DOM / DDM)** po magistrali I2C. Polecenie `show interface ethernet X/Y transceiver details` w NX-OS ujawnia pięć parametrów — **Temperature**, **Supply Voltage**, **Laser Bias Current (mA)**, **Tx Power (dBm)** oraz **Rx Power (dBm)** — wraz z zaprogramowanymi progami **Warning** i **Alarm**. Śledzenie trendu prądu lasera (`Tx Bias`) obok dryftu `Rx/Tx` pozwala wymieniać słabnące lasery planowo w oknie serwisowym zamiast reagować na nagłą awarię.',
      keyConcepts: [
        {
          term: '5 kluczowych metryk DOM i raportowanie per linia',
          detail: 'Jednoliniowe `SFP28` zwracają jeden zestaw pomiarów, natomiast `QSFP28` (`4` tory) i `QSFP-DD` (`8` torów) raportują **oddzielnie dla każdego toru** `Tx Power`, `Rx Power` oraz `Laser Bias Current` (`Lane 0..3` lub `0..7`), obok wspólnej temperatury i napięcia. Spadek jednego toru (`Lane 2` na `-14 dBm` przy reszcie na `-2 dBm`) natychmiast wskazuje na zabrudzony pin MPO lub pojedynczą diodę laserową.'
        },
        {
          term: 'Prąd polaryzacji lasera (mA) jako wskaźnik starzenia',
          detail: 'Sprawność diod laserowych spada z wiekiem i temperaturą; wewnętrzna pętla APC podnosi **Tx Bias Current (mA)**, utrzymując stałą moc wyjściową `Tx Power`. Dlatego **`Tx Power` wygląda wzorowo aż do momentu, gdy `Tx Bias` uderzy w próg Alarm** i laser nagle gaśnie — stąd śledzenie trendów `Bias mA` przez NX-API/gNMI jest kluczowe.'
        },
        {
          term: 'Progi Warning vs Alarm oraz znaczenie `-40.00 dBm` (`N/A`)',
          detail: 'Przekroczenie **Warning** (`++`/`--`) sygnalizuje wczesną degradację jeszcze bez utraty ramek, a **Alarm** (`+++`/`---`) oznacza pracę poza specyfikacją optyczną. Gdy fotodioda nie odbiera światła (`<= 0.0001 mW`), konwersja logarytmiczna blokuje się na **`-40.00 dBm`** (`N/A`), wskazując przerwane włókno, odwróconą polaryzację lub wyłączony laser po drugiej stronie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Korelacja Tx vs Rx w celu lokalizacji uszkodzonej strony',
          detail: 'Zawsze zestawiaj DOM z **obu końców** łącza: gdy Switch A ma `Tx Power = -2.1 dBm` (norma), a Switch B widzi `Rx Power = -15.5 dBm` (Low Alarm), problem leży w torze `A -> B` (włókno, krosownica, złącze), a nie w laserze Switcha A. Odwrotnie, niski `Tx Power` z wysokim `Bias Current` na Switchu A wskazuje na lokalny moduł.'
        },
        {
          title: 'Wyjątki obsługi DOM i obciążenie odpytywaniem',
          detail: 'Pasywne kable Twinax DAC (`SFP-H25G-CU*`) oraz miedziane wkładki `1000BASE-T` (`GLC-TE`) nie raportują optycznego DOM (`DOM is not supported`). Zbyt częste odpytywanie `transceiver details` co sekundę przez CLI/SNMP na 500+ portach obciąża magistralę I2C kart liniowych; do monitoringu floty stosuj interwały `30–60 s`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie lekceważ ostrzeżenia `High Tx Bias` ani `High Temperature` tylko dlatego, że `Tx Power` i liczniki ramek są dziś czyste — rosnący prąd polaryzacji zwiastuje szybką śmierć lasera. Upewnij się też, że progi DOM w EEPROM są prawidłowo skalibrowane, zanim zaufasz odczytom niecertyfikowanych zamienników.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zapisz bazowy odczyt DOM (`show interface transceiver details`) tuż po każdym wdrożeniu lub wymianie optyki, aby wykrywać dryft (`> 1.5 dB`). Wymieniając moduł z wysokim `Bias` w parze vPC/ECMP, najpierw odseparuj port (`shutdown` lub drenaż LACP), podmień wkładkę, potwierdź czysty DOM i przywróć ruch; w razie pogorszenia natychmiast włóż moduł zapasowy.'
        }
      ],
      cliTitles: [
        'Pełna inspekcja telemetrii DOM i progów alarmowych w NX-OS (Simulated evidence)',
        'Zbiorczy przegląd DOM na przełączniku i filtrowanie logów alarmów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` precyzyjnie izoluje degradację pojedynczej linii (`Lane 2 Rx -9.80 dBm` warning przy `-2.45 dBm` na pozostałych), pozwalając wyczyścić ferrulę MPO przed całkowitym zerwaniem łącza `100G`.',
      comparisonTable: {
        title: 'Macierz sygnatur usterek DOM/DDM w NX-OS',
        headers: ['Wzorzec w DOM', 'Najczęstsza przyczyna źródłowa', 'Usterka lokalna czy toru?', 'Natychmiastowe działanie'],
        rows: [
          ['Lokalny `Tx` w normie, zdalny `Rx` `-40 dBm`', 'Przerwane włókno, odpięty kabel lub zła polaryzacja MPO', 'Usterka toru / włókna', 'Sprawdź ciągłość i polaryzację toru'],
          ['Lokalny `Tx` w normie, zdalny `Rx` `-12 dBm` (1 tor)', 'Brudny pin MPO lub przygniecione jedno włókno', 'Usterka czoła złącza / toru', 'Skontroluj i wyczyść MPO czyścikiem IBC'],
          ['Spadek lokalnego `Tx` + **Wysoki Bias (mA)**', 'Zużywająca się lub przegrzana dioda laserowa', 'Lokalny transceiver', 'Zaplanuj prewencyjną wymianę modułu'],
          ['`Temp` modułu > High Warn (`>70°C`)', 'Zablokowany nawiew, awaria wentylatora lub gorący slot', 'Chłodzenie / sprzęt', 'Sprawdź `show environment fan` i chłodzenie szafy'],
          ['Zdalny `Rx` > High Alarm (`>-1 dBm` dla ER)', 'Brak tłumika na krótkim torze z optyką dużej mocy', 'Błąd budżetu łącza', 'Dodaj skalibrowany tłumik `5–10 dB` po stronie Rx']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Uplink `100GBASE-SR4` utrzymuje `up/up`, ale nalicza bloki `RS-FEC` korygowane i niekorygowane; DOM pokazuje zdrowy `Tx` na 4 liniach oraz `Rx -11.2 dBm` tylko na `Lane 2`',
          causes: [
            'Kurz, tłuszcz lub mikrorysa zanieczyściły wyłącznie pozycję 10/11 w ferruli MPO-12.',
            'Częściowe zagięcie jednego skrajnego włókna wewnątrz pigtaila kasety MPO.'
          ],
          resolution: [
            'Potwierdź przez `show interface transceiver details` po drugiej stronie, że `Tx` sąsiada na `Lane 2` jest prawidłowy (`-2 dBm`), co dowodzi usterki pasywnego toru.',
            'Odciąż uplink z LACP/BGP, wyczyść oba złącza MPO czyścikiem IBC, sprawdź wideoskopem i zweryfikuj powrót `Lane 2 Rx` w okolice `-2.5 dBm`.'
          ]
        },
        {
          symptom: 'Transceiver `25G` `SFP-25G-LR-S` padł nagle w nocy, choć dzień wcześniej `Tx Power` wynosił `-1.5 dBm`, a `Rx` u partnera `-3.0 dBm`',
          causes: [
            'Dioda laserowa starzała się od dłuższego czasu, a pętla APC maskowała spadek mocy poprzez podnoszenie **Laser Bias Current (mA)** aż do progu High Alarm i awarii.',
            'Brak alertów na trend `Bias Current` ukrył zbliżającą się usterkę.'
          ],
          resolution: [
            'Sprawdź historyczne logi/telemetrię pod kątem ostrzeżeń `Tx Bias Current` poprzedzających awarię.',
            'Wymień uszkodzony `SFP-25G-LR-S` i dodaj progi `Tx Bias Current` oraz `Temperature` do reguł gNMI/SNMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynier powinien monitorować **Laser Bias Current (mA)**, skoro moc wyjściowa `Tx Power (dBm)` wygląda stabilnie?',
          a: 'B1-B2: Transceiver automatycznie podnosi prąd polaryzacji, aby utrzymać stałą moc nadawania mimo starzenia się lasera, ukrywając zużycie aż do nagłej awarii. Szczegóły poziomu Senior: Wewnętrzna pętla APC w modułach `SFF-8472`/`SFF-8636` zwiększa prąd (`mA`) przy spadku wydajności diody, więc `Tx Power` pozostaje płaski do momentu osiągnięcia limitu sprzętowego prądu.'
        },
        {
          q: 'Co fizycznie oznacza wartość `-40.00 dBm` `Rx Power` w wynikach `show interface transceiver details`?',
          a: 'B1-B2: Do fotodiody odbiornika nie dociera praktycznie żadne światło — zwykle z powodu odpiętego, przerwanego lub błędnie spolaryzowanego włókna. Szczegóły poziomu Senior: Skala logarytmiczna `10 * log10(P_mW)` dąży do minus nieskończoności przy zaniku światła; normy SFF/CMIS obcinają odczyt (`<= 0.1 uW`) do `-40.00 dBm` (`N/A`).'
        },
        {
          q: 'Jak na module `QSFP-100G-SR4-S` odróżnić brudne złącze MPO od uszkodzonego transceivera za pomocą DOM?',
          a: 'B1-B2: Sprawdź, czy spadek widać już w `Tx Power` (transceiver), czy dopiero w `Rx Power` po drugiej stronie (włókno/złącze). Szczegóły poziomu Senior: Jeśli Switch A ma normalny `Tx` i `Bias` na `Lane 0..3`, a Switch B widzi `-10 dBm` `Rx` wyłącznie na `Lane 2`, usterka leży na włóknie nr 2. Niski `Tx` połączony z wysokim `Bias` na Switchu A obciąża sam transceiver Switcha A.'
        },
        {
          q: 'Dlaczego pasywne kable Twinax DAC i miedziane `GLC-TE` nie pokazują optycznych wartości Tx/Rx DOM w NX-OS?',
          a: 'B1-B2: Kable miedziane i moduły RJ-45 przesyłają sygnały elektryczne po przewodach, a nie światło z lasera. Szczegóły poziomu Senior: Pasywne DAC udostępniają jedynie EEPROM z danymi inwentarzowymi (PID, producent, długość kabla) bez stron optycznych DDM, dlatego ich diagnostyka opiera się na `show interface counters errors`, `counters fec` i logach flapów.'
        }
      ],
      labExercise: {
        title: 'Lab: Zbieranie linii bazowej DOM i triaż anomalii wieloliniowych',
        objectives: [
          'Analizować `show interface transceiver details` dla modułów jednoliniowych `SFP28` i 4-liniowych `QSFP28`',
          'Odróżniać zużycie lasera (Bias) od zabrudzonego toru MPO poprzez korelację Tx/Rx między urządzeniami'
        ],
        steps: [
          'Zapisz metryki bazowe DOM (`Temp`, `Voltage`, `Bias mA`, `Tx dBm`, `Rx dBm`) dla `Ethernet1/1` (`SFP28`) i `Ethernet1/49` (`QSFP28`).',
          'Wylicz stratę na każdym torze (`Peer Tx - Local Rx`) i oznacz dowolny tor odbiegający o `> 2.0 dB` od sąsiednich.',
          'Zdefiniuj progi alarmowe dla `Bias Current` Warning, umożliwiając wymianę laserów przed awarią.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. nx5d2a-opt-fec-rs-fc
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-fec-rs-fc',
    {
      title: 'Корекція помилок Forward Error Correction (RS-FEC Clause 91/108 проти FC-FEC Clause 74 та no fec)',
      designBrief:
        'Налаштовуйте та перевіряйте режими FEC у Cisco NX-OS (`fec rs-fec`, `fec fc-fec`, `fec off`, `fec auto`), розрізняючи Reed-Solomon Clause 108/91 та FireCode Clause 74 за затримкою, підсиленням кодування і лічильниками виправлених/невиправлених блоків.',
      overview:
        'На `10G` NRZ низький сирий BER (`<= 1e-12`) дозволяв працювати без корекції помилок. Починаючи з `25G` NRZ (`SFP28`), `100G` (`4x25G` `QSFP28`) та `400G` PAM4 (`QSFP-DD`), сирий пре-FEC BER зростає до `1e-5`–`1e-4`, вимагаючи апаратної **Forward Error Correction (FEC)** для досягнення пост-FEC `BER <= 1e-12`–`1e-15`. У Cisco NX-OS 10.4(x) точний збіг режиму FEC — **RS-FEC** (`Clause 108` на 25G, `Clause 91` на 100G), **FC-FEC** (`Clause 74` FireCode) чи **`fec off`** — обов’язковий для синхронізації PCS: за розбіжності порт залишається `down` (`Link not connected`) навіть при `-2 dBm` світла.',
      keyConcepts: [
        {
          term: 'RS-FEC (Clause 108 / 91 / 119) проти FC-FEC (Clause 74)',
          detail: '**RS-FEC (Reed-Solomon)** забезпечує ~`5–6 dB` чистого виграшу кодування й виправляє пакетні помилки (`RS(528,514)` для `25G` Clause 108 / `100G` Clause 91; `RS(544,514)` KP4 для `50G/100G/400G` PAM4), додаючи ~`100–250 ns` затримки. **FC-FEC (Clause 74 FireCode)** додає меншу затримку (~`50–100 ns`) зі слабшим виграшем (`~2–3 dB`) і застосовується переважно на коротких мідних `25GBASE-CR` DAC або низьколатентних фінансових трасах.'
        },
        {
          term: 'Інтерпретація лічильників FEC Corrected проти Uncorrected Blocks',
          detail: 'Повільне зростання **FEC Corrected Blocks** (`fec-corr`) є **нормальним** на здорових лінках 25G/100G/400G поблизу межі дальності — воно доводить, що FEC успішно виправляє пре-FEC збої до передачі кадру на MAC. Натомість **будь-яке зростання FEC Uncorrected Blocks** (`fec-uncorr > 0`) означає переповнення здатності корекції, що напряму породжує `CRC`/`FCS` помилки й тиху втрату пакетів!'
        },
        {
          term: 'Автоузгодження (`AN`) проти фіксованого `fec` на оптиці',
          detail: 'Мідні `25GBASE-CR` / `100GBASE-CR4` DAC виконують автоузгодження IEEE 802.3 Clause 73 для обміну режимами FEC (`CL74` / `CL108` / `CL91`), тоді як оптичні трансивери (`25GBASE-SR`, `100GBASE-SR4`, `100GBASE-LR4`) **не запускають** Clause 73 AN по волокну. Тому `fec auto` на NX-OS підставляє фіксовані профілі за типом медіа, які можуть конфліктувати з драйвером серверної NIC або іншим вендором.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка CLI FEC у NX-OS між поколіннями Nexus 9300/9500',
          detail: 'У режимі інтерфейсу NX-OS `fec auto` застосовує апаратний стандарт (`RS-FEC` для `25G-SR/LR` і `100G-SR4`, `off` для `10G` чи окремих `100G-LR4`, і обов’язковий `RS-FEC` для PAM4 `100G-DR/FR` та `400G`). Команди `fec rs-fec`, `fec fc-fec` чи `fec off` явно перевизначають автопрофіль для сумісності з NIC/іншими вендорами.'
        },
        {
          title: 'Чому `100GBASE-LR4` та `100GBASE-SR4` відрізняються за FEC',
          detail: 'IEEE 802.3bm вимагає `Clause 91 RS-FEC` для **`100GBASE-SR4`**, тоді як початковий IEEE 802.3ba **`100GBASE-LR4`** працював без обов’язкового FEC (`fec off` на ранніх платформах, опційний `RS-FEC` на новіших `-S` / `QSFP28`). Стикування нового Nexus з активним `RS-FEC` на `LR4` до старого маршрутизатора з `fec off` тримає лінк у `down` до явного узгодження.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вимикайте FEC (`fec off`) на `25GBASE-SR` (>30 m), `100GBASE-SR4` або будь-якому `PAM4` (`100G-DR/FR`, `400G`) лінку лише для стикування зі старим пристроєм чи економії ~150 нс: зняття RS-FEC забирає ~`5+ dB` кодового запасу й перетворює звичайний шум на масові `CRC` дропи. Перевіряйте FEC NIC (`ethtool --show-fec`) до змін.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `fec` на робочому vPC чи ECMP-аплінку виведіть лінк у технічне обслуговування (`shutdown`) і зафіксуйте вихідний стан `show interface ethernet X/Y`. Якщо явний `fec rs-fec` / `fec fc-fec` / `fec off` не піднімає `connected` або дає `fec-uncorr`, виконайте `default fec` (чи `fec auto`) для миттєвого повернення стандартної поведінки NX-OS.'
        }
      ],
      cliTitles: [
        'Налаштування та перевірка режимів NX-OS FEC (`rs-fec` / `fc-fec` / `auto`) (Simulated evidence)',
        'Моніторинг виправлених і невиправлених блоків FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1` підтверджує `FEC Mode: RS-FEC` (`connected`), а `show interface ethernet 1/49 counters fec` показує `Uncorrected Blocks: 0` разом із чистими лічильниками `CRC`/`InErrors`.',
      comparisonTable: {
        title: 'Режими IEEE 802.3 Forward Error Correction на Cisco Nexus 9000',
        headers: ['Режим FEC', 'IEEE Clause', 'Типове медіа / Швидкість', 'Додана затримка', 'Наслідок розбіжності'],
        rows: [
          ['`fec off` (`no fec`)', 'Немає', '`1G/10G`, короткі `<2m 25G-CR`, legacy `100G-LR4`', '0 ns', 'Лінк `down/notconnect` проти `RS/FC-FEC`'],
          ['`fec fc-fec` (`CL74`)', 'Clause 74 (FireCode)', '`25GBASE-CR` DAC (низька затримка)', '~50–100 ns', 'Лінк `down/notconnect` проти `RS-FEC` або `off`'],
          ['`fec rs-fec` (`CL108`)', 'Clause 108 (`RS(528,514)`)', '`25GBASE-SR/LR/CR` (`SFP28`)', '~100–200 ns', 'Лінк `down/notconnect` проти `FC-FEC` або `off`'],
          ['`fec rs-fec` (`CL91/119`)', 'Clause 91 / 119 (KP4)', '`100GBASE-SR4`, `100G-DR/FR`, `400G` PAM4', '~100–250 ns', 'Збій синхронізації PCS (`down`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Серверне підключення `25GBASE-SR` на Nexus `Ethernet1/1` стоїть у `notconnect`, хоча `show interface transceiver details` показує `-2.8 dBm` Rx на обох кінцях',
          causes: [
            'Nexus `Ethernet1/1` через `fec auto` увімкнув `fec rs-fec` (`Clause 108`), а драйвер Linux NIC примусово встановив `fec off` або `baser` (`Clause 74`).',
            'Через відсутність Clause 73 AN на оптичному волокні сторони не можуть узгодити FEC автоматично.'
          ],
          resolution: [
            'Звірте `show interface ethernet 1/1` (`FEC Mode`) на NX-OS із `ethtool --show-fec ethX` на сервері Linux.',
            'Вирівняйте обидва боки (`fec rs-fec` на NX-OS та `ethtool --set-fec ethX encoding rs` на NIC) і перевірте перехід у `connected`.'
          ]
        },
        {
          symptom: 'Аплінк `100GBASE-SR4` залишається `up/up`, але викликає флапи BGP/BFD і стрімке зростання `FEC Uncorrected Blocks` разом із `CRC`',
          causes: [
            'Оптичне співвідношення сигнал/шум впало нижче межі виправлення `Clause 91 RS-FEC` через брудні ферули MPO, втрати траси чи деградацію лазера.',
            'Після перевищення сирого BER ~`1e-4` блоки Reed-Solomon переповнюються (`Uncorrected Blocks > 0`) і пропускають биті кадри на MAC.'
          ],
          resolution: [
            'Зіставте `show interface ethernet 1/49 counters fec` (`Uncorrected Blocks`) із поколінним `Rx Power` у `transceiver details`.',
            'Виведіть лінк із трафіку, очистьте/замініть деградований MPO-кабель чи трансивер `QSFP28` і підтвердьте `Uncorrected Blocks = 0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому лінк `25G` або `100G` може мати чудові `-2.5 dBm` Rx на обох кінцях і все одно не піднімати Layer 1?',
          a: 'B1-B2: Обидва боки повинні використовувати однаковий режим Forward Error Correction, інакше приймач PHY не зможе декодувати бітовий потік. Детальніше рівня Senior: `25G` (`Clause 108 RS-FEC` проти `Clause 74 FC-FEC` проти `off`) і `100G` (`Clause 91 RS-FEC` проти `off`) по-різному формують блоки парності PCS. Оптичні модулі не виконують Clause 73 AN по склу, тому розбіжність FEC залишає PCS без синхронізації (`notconnect`).'
        },
        {
          q: 'Чи варто інженеру панікувати, якщо `show interface counters fec` показує повільне зростання `FEC Corrected Blocks` на лінку `100G`?',
          a: 'B1-B2: Ні — помірне зростання Corrected Blocks означає, що FEC штатно виправляє дрібні бітові помилки до потрапляння кадру в комутатор. Детальніше рівня Senior: Високошвидкісні лінки `25G`/`100G`/`400G` конструктивно розраховані на ~5–6 dB кодового виграшу `RS-FEC`. Справжньою аварією є **FEC Uncorrected Blocks** (`> 0`) або різкий стрибок Corrected Blocks на порядки.'
        },
        {
          q: 'У яких випадках на `25G` лінку Nexus обирають `Clause 74 FC-FEC` (`fec fc-fec`) замість `Clause 108 RS-FEC`?',
          a: 'B1-B2: У надчутливих до затримки середовищах, таких як високочастотний трейдинг, на коротких мідних кабелях DAC для економії ~100 наносекунд. Детальніше рівня Senior: `Clause 74` FireCode додає ~`50–100 ns` проти ~`100–200 ns` у `Clause 108`, але має менше кодове підсилення й підходить лише для коротких `<= 2–3 m` DAC, а не довгих оптичних `25G-SR/LR`.'
        },
        {
          q: 'Чому лінки `100GBASE-LR4` інколи стикаються з розбіжністю FEC між старими та новими комутаторами ЦОД?',
          a: 'B1-B2: Старі платформи на `100G-LR4` за замовчуванням працювали з `fec off`, тоді як новіші можуть активувати `RS-FEC`. Детальніше рівня Senior: Початковий стандарт IEEE `802.3ba` (`100GBASE-LR4`) досягав 10 km без обов’язкового FEC, а сучасні 100G ASIC та `CWDM4`/`DR`/`FR` використовують `Clause 91/119 RS-FEC`. Завжди звіряйте статус FEC при міжпоколінному стикуванні.'
        }
      ],
      labExercise: {
        title: 'Lab: Узгодження режимів FEC та аналіз лічильників Corrected/Uncorrected',
        objectives: [
          'Перевірити поведінку розбіжності `RS-FEC`, `FC-FEC` і `fec off` на портах NX-OS `25G`/`100G`',
          'Відрізнити штатні `FEC Corrected Blocks` від аварійних `FEC Uncorrected Blocks`'
        ],
        steps: [
          'Перевірте поточний `FEC Mode` на `SFP-25G-SR-S`, `2 m` пасивному DAC і `QSFP-100G-SR4-S` через `show interface ethernet X/Y`.',
          'Змоделюйте `fec off` з одного боку тестового `25G-SR` при `fec rs-fec` на іншому: переконайтеся, що DOM Rx чистий, а порт `notconnect`.',
          'Поверніть `fec rs-fec` (`fec auto`) та зніміть базові показники `show interface counters fec`.'
        ]
      }
    },
    {
      title: 'Korekcja błędów Forward Error Correction (RS-FEC Clause 91/108 vs FC-FEC Clause 74 i no fec)',
      designBrief:
        'Konfiguruj i weryfikuj tryby FEC w Cisco NX-OS (`fec rs-fec`, `fec fc-fec`, `fec off`, `fec auto`), rozróżniając Reed-Solomon Clause 108/91 i FireCode Clause 74 pod kątem opóźnień, zysku kodowego oraz liczników korygowanych/niekorygowanych bloków.',
      overview:
        'Przy `10G` NRZ niski surowy BER (`<= 1e-12`) pozwalał pracować bez korekcji błędów. Od `25G` NRZ (`SFP28`), `100G` (`4x25G` `QSFP28`) oraz `400G` PAM4 (`QSFP-DD`) surowy BER przed FEC rośnie do `1e-5`–`1e-4`, wymagając sprzętowej **Forward Error Correction (FEC)** do osiągnięcia po korekcji `BER <= 1e-12`–`1e-15`. W Cisco NX-OS 10.4(x) identyczny tryb FEC po obu stronach — **RS-FEC** (`Clause 108` przy 25G, `Clause 91` przy 100G), **FC-FEC** (`Clause 74` FireCode) lub **`fec off`** — jest niezbędny do synchronizacji PCS: niezgodność trzyma port trwale `down` (`Link not connected`) nawet przy `-2 dBm` światła.',
      keyConcepts: [
        {
          term: 'RS-FEC (Clause 108 / 91 / 119) vs FC-FEC (Clause 74)',
          detail: '**RS-FEC (Reed-Solomon)** daje ~`5–6 dB` zysku kodowego i koryguje paczki błędów (`RS(528,514)` dla `25G` Clause 108 / `100G` Clause 91; `RS(544,514)` KP4 dla `50G/100G/400G` PAM4), dodając ~`100–250 ns` opóźnienia. **FC-FEC (Clause 74 FireCode)** dodaje mniejsze opóźnienie (~`50–100 ns`) przy słabszym zysku (`~2–3 dB`), używane głównie na krótkich miedzianych `25GBASE-CR` DAC lub w środowiskach HFT.'
        },
        {
          term: 'Interpretacja liczników FEC Corrected vs Uncorrected Blocks',
          detail: 'Powolny przyrost **FEC Corrected Blocks** (`fec-corr`) jest **normalny** na zdrowych łączach 25G/100G/400G blisko limitu zasięgu — potwierdza, że FEC naprawia błędy bitowe zanim trafią do warstwy MAC. Natomiast **jakikolwiek wzrost FEC Uncorrected Blocks** (`fec-uncorr > 0`) oznacza przekroczenie zdolności korekcji, skutkując błędami `CRC`/`FCS` i cichą utratą pakietów!'
        },
        {
          term: 'Autonegocjacja (`AN`) vs wymuszone `fec` na optyce',
          detail: 'Miedziane kable `25GBASE-CR` / `100GBASE-CR4` DAC prowadzą negocjację IEEE 802.3 Clause 73 w celu uzgodnienia trybu FEC (`CL74` / `CL108` / `CL91`), natomiast moduły optyczne (`25GBASE-SR`, `100GBASE-SR4`, `100GBASE-LR4`) **nie uruchamiają** Clause 73 AN po światłowodzie. Dlatego `fec auto` w NX-OS stosuje profile domyślne dla medium, które mogą kolidować z kartą NIC lub innym dostawcą.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie CLI FEC w NX-OS między generacjami Nexus 9300/9500',
          detail: 'W konfiguracji interfejsu NX-OS `fec auto` ustawia domyślny profil sprzętowy (`RS-FEC` dla `25G-SR/LR` i `100G-SR4`, `off` dla `10G` i wybranych `100G-LR4`, oraz obowiązkowy `RS-FEC` dla PAM4 `100G-DR/FR` i `400G`). Polecenia `fec rs-fec`, `fec fc-fec` lub `fec off` jawnie nadpisują tryb auto przy integracji z serwerami NIC.'
        },
        {
          title: 'Dlaczego `100GBASE-LR4` i `100GBASE-SR4` różnią się w starszym FEC',
          detail: 'IEEE 802.3bm wymaga `Clause 91 RS-FEC` dla **`100GBASE-SR4`**, podczas gdy pierwotny IEEE 802.3ba **`100GBASE-LR4`** nie wymuszał FEC (`fec off` na wczesnych platformach, opcjonalny `RS-FEC` na nowszych `-S` / `QSFP28`). Połączenie nowego Nexusa z włączonym `RS-FEC` na `LR4` ze starszym routerem oczekującym `fec off` blokuje link w stanie `down`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wyłączaj FEC (`fec off`) na łączach `25GBASE-SR` (>30 m), `100GBASE-SR4` ani żadnych `PAM4` (`100G-DR/FR`, `400G`) tylko po to, by połączyć się ze starym sprzętem lub zaoszczędzić ~150 ns: wyłączenie RS-FEC odbiera ~`5+ dB` zysku kodowego i zamienia zwykły szum w ciągłe dropy `CRC`. Zawsze sprawdzaj FEC po stronie NIC (`ethtool --show-fec`).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `fec` na produkcyjnym łączu vPC lub ECMP przełącz port w serwis (`shutdown`) i zapisz bazowy `show interface ethernet X/Y`. Jeśli wymuszone `fec rs-fec` / `fec fc-fec` / `fec off` nie podnosi `connected` lub generuje `fec-uncorr`, wykonaj `default fec` (lub `fec auto`), przywracając natychmiast domyślne zachowanie NX-OS.'
        }
      ],
      cliTitles: [
        'Konfiguracja i weryfikacja trybów NX-OS FEC (`rs-fec` / `fc-fec` / `auto`) (Simulated evidence)',
        'Monitorowanie korygowanych i niekorygowanych bloków FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet 1/1` potwierdza `FEC Mode: RS-FEC` (`connected`), a `show interface ethernet 1/49 counters fec` raportuje `Uncorrected Blocks: 0` obok czystych liczników `CRC`/`InErrors`.',
      comparisonTable: {
        title: 'Tryby IEEE 802.3 Forward Error Correction na Cisco Nexus 9000',
        headers: ['Tryb FEC', 'Klauzula IEEE', 'Typowe medium / Prędkość', 'Dodatkowe opóźnienie', 'Skutek niezgodności'],
        rows: [
          ['`fec off` (`no fec`)', 'Brak', '`1G/10G`, krótkie `<2m 25G-CR`, legacy `100G-LR4`', '0 ns', 'Link `down/notconnect` przeciw `RS/FC-FEC`'],
          ['`fec fc-fec` (`CL74`)', 'Clause 74 (FireCode)', '`25GBASE-CR` DAC (niskie opóźnienie)', '~50–100 ns', 'Link `down/notconnect` przeciw `RS-FEC` lub `off`'],
          ['`fec rs-fec` (`CL108`)', 'Clause 108 (`RS(528,514)`)', '`25GBASE-SR/LR/CR` (`SFP28`)', '~100–200 ns', 'Link `down/notconnect` przeciw `FC-FEC` lub `off`'],
          ['`fec rs-fec` (`CL91/119`)', 'Clause 91 / 119 (KP4)', '`100GBASE-SR4`, `100G-DR/FR`, `400G` PAM4', '~100–250 ns', 'Brak synchronizacji PCS (`down`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połączenie serwerowe `25GBASE-SR` na porcie Nexus `Ethernet1/1` pozostaje `notconnect`, choć `show interface transceiver details` pokazuje `-2.8 dBm` Rx po obu stronach',
          causes: [
            'Port Nexus `Ethernet1/1` włączył `fec rs-fec` (`Clause 108`) przez `fec auto`, podczas gdy sterownik Linux NIC wymusił `fec off` lub `baser` (`Clause 74`).',
            'Brak negocjacji Clause 73 AN na światłowodzie uniemożliwia automatyczne uzgodnienie trybu FEC.'
          ],
          resolution: [
            'Porównaj `show interface ethernet 1/1` (`FEC Mode`) w NX-OS z `ethtool --show-fec ethX` na hoście Linux.',
            'Ustaw zgodny tryb po obu stronach (`fec rs-fec` w NX-OS oraz `ethtool --set-fec ethX encoding rs` na NIC) i potwierdź przejście na `connected`.'
          ]
        },
        {
          symptom: 'Uplink `100GBASE-SR4` utrzymuje stan `up/up`, lecz wywołuje flapy BGP/BFD i gwałtowny wzrost `FEC Uncorrected Blocks` wraz z błędami `CRC`',
          causes: [
            'Stosunek sygnału do szumu spadł poniżej progu korekcji `Clause 91 RS-FEC` przez brudne ferrulę MPO, nadmierną stratę toru lub słabnący laser.',
            'Po przekroczeniu surowego BER ~`1e-4` bloki Reed-Solomona przepełniają się (`Uncorrected Blocks > 0`), przepuszczając uszkodzone ramki do MAC.'
          ],
          resolution: [
            'Skoreluj `show interface ethernet 1/49 counters fec` (`Uncorrected Blocks`) z odczytami `Rx Power` per linia w `transceiver details`.',
            'Odciąż łącze, wyczyść lub wymień wadliwy kabel MPO / wkładkę `QSFP28` i potwierdź wyzerowanie `Uncorrected Blocks`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego łącze `25G` lub `100G` może mieć wzorowe `-2.5 dBm` Rx po obu stronach, a mimo to nie podnieść warstwy L1?',
          a: 'B1-B2: Obie strony muszą pracować w dokładnie tym samym trybie Forward Error Correction, inaczej odbiornik PHY nie zdekoduje strumienia bitów. Szczegóły poziomu Senior: `25G` (`Clause 108 RS-FEC` vs `Clause 74 FC-FEC` vs `off`) oraz `100G` (`Clause 91 RS-FEC` vs `off`) inaczej organizują bloki parzystości PCS. Moduły optyczne nie negocjują Clause 73 AN po szkle, więc niezgodność zatrzymuje PCS w `notconnect`.'
        },
        {
          q: 'Czy inżynier powinien reagować alarmem, jeśli `show interface counters fec` pokazuje powolny wzrost `FEC Corrected Blocks` na łączu `100G`?',
          a: 'B1-B2: Nie — umiarkowany wzrost Corrected Blocks dowodzi, że FEC prawidłowo naprawia pojedyncze błędy bitowe zanim trafią do przełącznika. Szczegóły poziomu Senior: Łącza `25G`/`100G`/`400G` projektuje się z wykorzystaniem ~5–6 dB zysku kodowego `RS-FEC`. Prawdziwym sygnałem awarii są **FEC Uncorrected Blocks** (`> 0`) lub nagły skok Corrected Blocks o rzędy wielkości.'
        },
        {
          q: 'Kiedy na łączu `25G` Nexus wybiera się `Clause 74 FC-FEC` (`fec fc-fec`) zamiast `Clause 108 RS-FEC`?',
          a: 'B1-B2: W środowiskach krytycznie wrażliwych na opóźnienia, takich jak handel algorytmiczny na krótkich kablach DAC, by zyskać ~100 nanosekund. Szczegóły poziomu Senior: `Clause 74` FireCode wnosi ~`50–100 ns` wobec ~`100–200 ns` w `Clause 108`, lecz ma niższy zysk kodowy i nadaje się tylko do krótkich `<= 2–3 m` DAC, a nie długich torów optycznych `25G-SR/LR`.'
        },
        {
          q: 'Dlaczego łącza `100GBASE-LR4` miewają niezgodności FEC pomiędzy starszymi a nowszymi przełącznikami Data Center?',
          a: 'B1-B2: Starsze platformy `100G-LR4` domyślnie używały `fec off`, podczas gdy nowsze mogą włączać `RS-FEC`. Szczegóły poziomu Senior: Pierwotny standard IEEE `802.3ba` (`100GBASE-LR4`) osiągał 10 km bez obowiązkowego FEC, natomiast współczesne układy 100G oraz `CWDM4`/`DR`/`FR` polegają na `Clause 91/119 RS-FEC`. Zawsze weryfikuj status FEC przy łączeniu różnych generacji sprzętu.'
        }
      ],
      labExercise: {
        title: 'Lab: Uzgadnianie trybów FEC i analiza liczników Corrected vs Uncorrected',
        objectives: [
          'Zaobserwować skutki niezgodności `RS-FEC`, `FC-FEC` i `fec off` na portach NX-OS `25G`/`100G`',
          'Odróżnić poprawne `FEC Corrected Blocks` od awaryjnych `FEC Uncorrected Blocks`'
        ],
        steps: [
          'Sprawdź domyślny `FEC Mode` dla `SFP-25G-SR-S`, `2 m` pasywnego DAC i `QSFP-100G-SR4-S` poleceniem `show interface ethernet X/Y`.',
          'Przetestuj ustawienie `fec off` po jednej stronie testowego `25G-SR` przy `fec rs-fec` po drugiej; potwierdź czyste DOM Rx przy stanie `notconnect`.',
          'Przywróć zgodne `fec rs-fec` (`fec auto`) i zbierz linię bazową `show interface counters fec`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. nx5d2a-opt-breakout-lane-mapping
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-breakout-lane-mapping',
    {
      title: 'Інтерфейси Breakout (`interface breakout`) та обмеження мапінгу ліній ASIC',
      designBrief:
        'Проєктуйте топології NX-OS `interface breakout module 1 port ... map 25g-4x` / `10g-4x` / `100g-4x` на платформах Nexus 9300/9500/9332D-GX2B з урахуванням меж port-group SerDes ASIC, правил перезавантаження та вимог паралельної оптики.',
      overview:
        'Високорадіусні комутатори Nexus часто розщеплюють один порт `40G`, `100G` або `400G` на чотири незалежні інтерфейси — наприклад, `100G` `QSFP28` на `4x 25G` (`Ethernet1/49/1..4`) або `400G` `QSFP-DD` на `4x 100G` (`Ethernet1/1/1..4`) командою `interface breakout module 1 port ... map ...`. На відміну від звичайної конфігурації порту, breakout перепрограмовує **мапінг ліній SerDes ASIC** і **блоки тактування port-group**. Окремі моделі Nexus дозволяють breakout лише на певних діапазонах портів, блокують сусідні порти (`buddy-port`) або забороняють змішування швидкостей у 4-портовому блоці — і фізично розщеплюється лише **паралельна просторова оптика/кабель** (`SR4`, `PSM4`, `DR4`, breakout DAC/AOC).',
      keyConcepts: [
        {
          term: 'Синтаксис NX-OS Breakout та іменування підінтерфейсів (`Eth1/P/1..4`)',
          detail: 'Глобальна команда `interface breakout module 1 port 49 map 25g-4x` (або `10g-4x` на `40G`/`100G`, `100g-4x` на `400G` `QSFP-DD`) перетворює `Ethernet1/49` на чотири незалежні L2/L3 порти `Ethernet1/49/1..4`, кожен із власними VLAN, VRF чи port-channel.'
        },
        {
          term: 'Паралельна оптика проти WDM (чому `SR4`/`DR4` діляться, а `LR4`/`FR4` — ні)',
          detail: 'Breakout потребує **окремої фізичної пари волокон (або мідної пари) на кожну лінію**: `QSFP-100G-SR4-S`, `QSFP-100G-PSM4-S`, `QDD-400G-DR4` та breakout DAC/AOC виводять 4 незалежні пари Tx/Rx через MPO-12 на джгут 4xLC. Натомість `100GBASE-LR4` і `400GBASE-FR4` мультиплексують 4 хвилі в **одну** пару LC і не розщеплюються на окремі порти `25G-LR` або `100G-FR`.'
        },
        {
          term: 'Обмеження ASIC Port-Group, Buddy-Port та перезавантаження',
          detail: 'Залежно від шасі Nexus 9300/9500 і версії NX-OS, команда `interface breakout` може: (1) застосовуватися динамічно без перезавантаження на сучасних Cloud Scale (`EX/FX/FX2/FX3/GX`) або вимагати релоуду на старішому залізі; (2) вимагати однакової швидкості у 4-портовому блоці PLL; або (3) **вимикати сусідній buddy-port**, коли режим 8 ліній позичає SerDes сусідньої шахти.'
        }
      ],
      architectureDetails: [
        {
          title: 'Приклади платформ (Nexus 93180YC-FX3 проти 9332D-GX2B)',
          detail: 'На **Nexus 93180YC-FX3** порти `49–54` (`100G`) підтримують динамічний breakout (`map 25g-4x` або `10g-4x`) із `QSFP-100G-SR4-S`, `PSM4` чи breakout DAC/AOC. На **Nexus 9332D-GX2B** (`32x 400G QSFP-DD`) підтримується `100g-4x` (`QDD-400G-DR4` -> 4x `100G-DR`) або `50g-8x`/`25g-4x` строго за матрицею портів у Release Notes Cisco.'
        },
        {
          title: 'Правила полярності розгалуження MPO-12 на 4xLC Duplex',
          detail: 'У джгуті MPO-12-на-4xLC для `100G-SR4 -> 4x 25G-SR` **Lane 1** відповідає волокнам `(1, 12)`, **Lane 2** — `(2, 11)`, **Lane 3** — `(3, 10)`, **Lane 4** — `(4, 9)`. Оскільки `Eth1/49/1..4` жорстко прив’язані до фізичних волокон усередині ферули MPO, переплутані хвости LC зміщують фізичні сусідства серверів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вводьте `interface breakout` на порту з робочим трафіком або у спільному ASIC port-group без перевірки Release Notes Cisco Nexus 9000 щодо **вимкнення buddy-port** чи скидання групи портів. Застосування breakout миттєво видаляє батьківський `Ethernet1/49` із конфігурації та розриває всі L2/L3/vPC-сесії на ньому.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Створіть `checkpoint pre-breakout` перед запуском `interface breakout`. Якщо режим breakout порушує сусідній порт або не дає синхронізації з серверами, виконайте `no interface breakout module 1 port 49 map 25g-4x` і `rollback running-config checkpoint pre-breakout`, після чого перевірте `show interface status`.'
        }
      ],
      cliTitles: [
        'Динамічна конфігурація 4x25G Breakout на Nexus 93180YC-FX3 (Simulated evidence)',
        'Розщеплення 400G-DR4 у 4x100G та перевірка статусу ліній на 9332D-GX2B (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface breakout` підтверджує режим `25g-4x` на `1/49` (або `100g-4x` на `1/1`), створюючи незалежні порти `Ethernet1/49/1..4` (`connected` на `25G`/`100G`) замість батьківського `Ethernet1/49`.',
      comparisonTable: {
        title: 'Режими NX-OS Breakout, сумісна оптика та обмеження ліній',
        headers: ['Команда Breakout Map', 'Батьківська оптика / Шахта', 'Створені порти NX-OS', 'Сумісні приклади медіа', 'Несумісна оптика (не ділиться)'],
        rows: [
          ['`map 10g-4x`', '`40G QSFP+` / `100G QSFP28`', '`Eth1/P/1..4` (`10G`)', '`QSFP-40G-SR4`, `QSFP-H40G-AOC*`, `4x10G` DAC', '`QSFP-40G-LR4` / `CSR4` WDM'],
          ['`map 25g-4x`', '`100G QSFP28`', '`Eth1/P/1..4` (`25G`)', '`QSFP-100G-SR4-S`, `PSM4`, `QSFP-4X25G-AOC/DAC`', '`QSFP-100G-LR4-S`, `CWDM4`, `FR-S`, `DR-S`'],
          ['`map 100g-4x`', '`400G QSFP-DD`', '`Eth1/P/1..4` (`100G`)', '`QDD-400G-DR4-S`, `QDD-400G-SR4.2` / `4x100G` AOC', '`QDD-400G-FR4-S`, `QDD-400G-LR4-S`'],
          ['`map 50g-8x`', '`400G QSFP-DD`', '`Eth1/P/1..8` (`50G`)', '`QDD-400G-SR8` (MPO-16/24) / `8x50G` DAC/AOC', '`400G-FR4` / `DR4` (лише 4 оптичні лінії)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда `interface breakout module 1 port 49 map 25g-4x` повертає помилку або блокує підняття `Ethernet1/49/1..4` поруч із портом `1/50`',
          causes: [
            'Апаратна платформа вимагає **єдиної швидкості port-group** або має **обмеження buddy-port**, коли порт `49` ділить лінії/PLL із сусіднім портом.',
            'На `Ethernet1/49` лишилася стара конфігурація або вставлено нерозщеплювану оптику WDM (`QSFP-100G-LR4-S`).'
          ],
          resolution: [
            'Виконайте `show interface breakout` і звірте матрицю breakout у Release Notes саме для вашого SKU (`FX3` проти `GX2B`).',
            'Скиньте конфігурацію порту/сусіда за потреби, вставте паралельну оптику (`SR4`/`PSM4`/`DR4`) та повторіть `interface breakout`.'
          ]
        },
        {
          symptom: 'На джгуті `25g-4x` піднімаються лише `Ethernet1/49/1` і `/3`, тоді як `/2` і `/4` залишаються `notconnect` попри правильні налаштування серверів',
          causes: [
            'Хвости LC на гілках `2` і `4` розгалужувача MPO-to-4xLC мають переплутану полярність Tx/Rx.',
            'На серверній NIC цих гілок не збігається режим `fec rs-fec` (`CL108`) або порти вимкнені.'
          ],
          resolution: [
            'Перевірте `show interface ethernet 1/49/1-4 transceiver details`: `-40 dBm` `Rx Power` на гілках 2 і 4 підтверджує перевернуту пару LC.',
            'Переставте кліпси полярності LC на хвостах `2` і `4` (або замініть на сертифікований джгут `MPO-12 to 4xLC`) та узгодьте `fec rs-fec`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `QDD-400G-DR4-S` розщеплюється на чотири окремі лінки `100G-DR` (`map 100g-4x`), тоді як `QDD-400G-FR4-S` не може?',
          a: 'B1-B2: `400G-DR4` використовує чотири окремі фізичні пари волокон по MPO-12, а `400G-FR4` об’єднує чотири довжини хвиль в одну дуплексну пару LC. Детальніше рівня Senior: `QDD-400G-DR4` передає 4 паралельні лінії `100G PAM4` на `1310 nm` по 8 волокнах OS2 (`MPO-12`), що точно відповідає чотирьом окремим однолямбдовим трансиверам `100GBASE-DR` (`QSFP-100G-DR-S`) через джгут MPO-to-4xLC. `400G-FR4` мультиплексує спектр усередині модуля на одне волокно.'
        },
        {
          q: 'Що відбувається з наявною конфігурацією `Ethernet1/49` у момент виконання `interface breakout module 1 port 49 map 25g-4x`?',
          a: 'B1-B2: Батьківський інтерфейс `Ethernet1/49` зникає і замінюється чотирма новими підінтерфейсами `Ethernet1/49/1`–`Ethernet1/49/4`. Детальніше рівня Senior: NX-OS видаляє логічний `100G` інтерфейс із робочої таблиці та створює чотири чисті порти `25G` із базовими налаштуваннями — будь-які IP, `channel-group` чи trunk-конфігурації на `Eth1/49` стираються, якщо не зберегти `checkpoint`.'
        },
        {
          q: 'Що означає обмеження «buddy-port» або «port-group» при плануванні `interface breakout` на Nexus?',
          a: 'B1-B2: Розщеплення одного порту на деяких моделях Nexus змушує сусідні порти працювати на тій самій швидкості або вимикає сусідній порт. Детальніше рівня Senior: ASIC групують SerDes у спільні 4/8-портові блоки PLL; зміна частоти тактування чи запозичення ліній сусідньої шахти (`8x` або `400G`) може вимагати однакової швидкості в групі чи блокувати парний порт.'
        },
        {
          q: 'Якщо не працює лише одна гілка (`Eth1/49/2`) джгута `4x25G`, як ізолювати несправний хвіст LC від поломки оптичної лінії всередині `QSFP28`?',
          a: 'B1-B2: Перевірте DOM `Rx Power` по конкретній лінії та переставте підозрілий хвіст LC на вільний порт або замініть місцями з сусіднім хвостом. Детальніше рівня Senior: Команда `show interface ethernet 1/49/2 transceiver details` показує Tx/Rx саме для другої лінії; якщо `-40 dBm` переходить разом із хвостом — винен кабель/полярність LC, якщо ж відсутній власний Tx на лінії 2 — вийшов з ладу один лазер у модулі `QSFP28`.'
        }
      ],
      labExercise: {
        title: 'Lab: Проєктування та перевірка breakout 100G->4x25G і 400G->4x100G',
        objectives: [
          'Налаштувати підінтерфейси `interface breakout` у NX-OS і перевірити `show interface breakout`',
          'Розрізняти оптику, сумісну з `25g-4x`/`100g-4x`, від WDM-модулів, які не розщеплюються'
        ],
        steps: [
          'Створіть атомарний `checkpoint pre-breakout` до змін на порту `1/49`.',
          'Виконайте `interface breakout module 1 port 49 map 25g-4x` і налаштуйте `Ethernet1/49/1-4` із `fec rs-fec`.',
          'Обґрунтуйте, чому `QSFP-100G-LR4-S` не працює для `25g-4x`, тоді як `QDD-400G-DR4-S` підтримує `4x 100G-DR`.'
        ]
      }
    },
    {
      title: 'Interfejsy Breakout (`interface breakout`) i ograniczenia mapowania linii ASIC',
      designBrief:
        'Projektuj topologie NX-OS `interface breakout module 1 port ... map 25g-4x` / `10g-4x` / `100g-4x` na platformach Nexus 9300/9500/9332D-GX2B, uwzględniając granice grup portów SerDes ASIC, zasady restartów oraz wymóg optyki równoległej.',
      overview:
        'Przełączniki Nexus o wysokiej gęstości często dzielą jeden port `40G`, `100G` lub `400G` na cztery niezależne interfejsy niższej prędkości — np. `100G` `QSFP28` na `4x 25G` (`Ethernet1/49/1..4`) albo `400G` `QSFP-DD` na `4x 100G` (`Ethernet1/1/1..4`) za pomocą `interface breakout module 1 port ... map ...`. W przeciwieństwie do zwykłej konfiguracji interfejsu, breakout przeprogramowuje **mapowanie linii SerDes ASIC** i **domeny zegarowe port-group**. Wybrane modele Nexus wspierają breakout tylko na określonych portach, wyłączają sąsiedni port (`buddy-port`) lub wymuszają jednolitą prędkość w kwadracie — a fizycznemu podziałowi podlega wyłącznie **optyka równoległa** (`SR4`, `PSM4`, `DR4`, kable breakout DAC/AOC).',
      keyConcepts: [
        {
          term: 'Składnia NX-OS Breakout i nazewnictwo podinterfejsów (`Eth1/P/1..4`)',
          detail: 'Globalne polecenie `interface breakout module 1 port 49 map 25g-4x` (lub `10g-4x` na `40G`/`100G`, `100g-4x` na `400G` `QSFP-DD`) zastępuje `Ethernet1/49` czterema niezależnymi portami L2/L3: `Ethernet1/49/1..4`, z których każdy może należeć do innego VLAN, VRF czy port-channelu.'
        },
        {
          term: 'Optyka równoległa vs WDM (dlaczego `SR4`/`DR4` dzielą się, a `LR4`/`FR4` nie)',
          detail: 'Breakout wymaga **jednej fizycznej pary włókien (lub par miedzi) na każdy tor**: `QSFP-100G-SR4-S`, `QSFP-100G-PSM4-S`, `QDD-400G-DR4` i kable breakout DAC/AOC wystawiają 4 niezależne pary Tx/Rx w złączu MPO-12 na wiązkę 4xLC. Natomiast `100GBASE-LR4` i `400GBASE-FR4` multipleksują 4 długości fali na **jedną** parę dupleks LC i nie mogą zasilić 4 osobnych portów `25G-LR` czy `100G-FR`.'
        },
        {
          term: 'Ograniczenia ASIC Port-Group, Buddy-Port i restartów',
          detail: 'Zależnie od modelu Nexus 9300/9500 i wydania NX-OS, polecenie `interface breakout` może: (1) działać dynamicznie bez przeładowania na nowoczesnych Cloud Scale (`EX/FX/FX2/FX3/GX`) lub wymagać reloadu na starszym sprzęcie; (2) wymuszać **jednolitą prędkość w 4-portowym bloku PLL**; lub (3) **wyłączać sąsiedni port buddy-port** przy pożyczaniu linii SerDes dla trybów `8x` / `400G`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przykłady platformowe (Nexus 93180YC-FX3 vs 9332D-GX2B)',
          detail: 'Na **Nexus 93180YC-FX3** porty uplink `49–54` (`100G`) obsługują dynamiczny breakout (`map 25g-4x` lub `10g-4x`) z `QSFP-100G-SR4-S`, `PSM4` lub kablami breakout DAC/AOC. Na **Nexus 9332D-GX2B** (`32x 400G QSFP-DD`) porty wspierają `100g-4x` (`QDD-400G-DR4` -> 4x `100G-DR`) lub `50g-8x`/`25g-4x` ściśle według macierzy portów w Release Notes Cisco.'
        },
        {
          title: 'Zasady polaryzacji wiązki MPO-12 na 4xLC Duplex',
          detail: 'W wiązce MPO-12-na-4xLC dla `100G-SR4 -> 4x 25G-SR` **Lane 1** mapuje włókna `(1, 12)` na parę LC 1, **Lane 2** `(2, 11)` na parę 2, **Lane 3** `(3, 10)` na parę 3, a **Lane 4** `(4, 9)` na parę 4. Ponieważ `Eth1/49/1..4` są przypisane na sztywno do torów w ferruli MPO, pomylenie ogonów LC zamienia podłączone serwery.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wykonuj `interface breakout` na porcie z produkcyjnym ruchem ani w obrębie grupy portów dzielonej z aktywnymi uplinkami bez sprawdzenia Release Notes Nexus 9000 pod kątem **wyłączenia buddy-port** lub resetu kwadratu portów. Włączenie breakout natychmiast usuwa konfigurację portu macierzystego `Ethernet1/49` i zrywa jego sesje L2/L3/vPC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wykonaj `checkpoint pre-breakout` przed wpisaniem `interface breakout`. Jeśli podział portu zakłóci sąsiedni port lub nie zsynchronizuje się z serwerami, wydaj `no interface breakout module 1 port 49 map 25g-4x` oraz `rollback running-config checkpoint pre-breakout`, po czym zweryfikuj `show interface status`.'
        }
      ],
      cliTitles: [
        'Dynamiczna konfiguracja 4x25G Breakout na Nexus 93180YC-FX3 (Simulated evidence)',
        'Podział 400G-DR4 na 4x100G i kontrola statusu linii na 9332D-GX2B (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface breakout` potwierdza mapowanie `25g-4x` dla portu `1/49` (lub `100g-4x` dla `1/1`), tworząc niezależne porty `Ethernet1/49/1..4` (`connected` przy `25G`/`100G`) w miejsce portu macierzystego `Ethernet1/49`.',
      comparisonTable: {
        title: 'Tryby NX-OS Breakout, zgodna optyka i ograniczenia torów',
        headers: ['Polecenie Breakout Map', 'Optyka / Gniazdo macierzyste', 'Utworzone porty NX-OS', 'Zgodne przykłady mediów', 'Optyka niezgodna (brak podziału)'],
        rows: [
          ['`map 10g-4x`', '`40G QSFP+` / `100G QSFP28`', '`Eth1/P/1..4` (`10G`)', '`QSFP-40G-SR4`, `QSFP-H40G-AOC*`, `4x10G` DAC', '`QSFP-40G-LR4` / `CSR4` WDM'],
          ['`map 25g-4x`', '`100G QSFP28`', '`Eth1/P/1..4` (`25G`)', '`QSFP-100G-SR4-S`, `PSM4`, `QSFP-4X25G-AOC/DAC`', '`QSFP-100G-LR4-S`, `CWDM4`, `FR-S`, `DR-S`'],
          ['`map 100g-4x`', '`400G QSFP-DD`', '`Eth1/P/1..4` (`100G`)', '`QDD-400G-DR4-S`, `QDD-400G-SR4.2` / `4x100G` AOC', '`QDD-400G-FR4-S`, `QDD-400G-LR4-S`'],
          ['`map 50g-8x`', '`400G QSFP-DD`', '`Eth1/P/1..8` (`50G`)', '`QDD-400G-SR8` (MPO-16/24) / `8x50G` DAC/AOC', '`400G-FR4` / `DR4` (tylko 4 tory optyczne)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Polecenie `interface breakout module 1 port 49 map 25g-4x` zwraca błąd lub blokuje podniesienie `Ethernet1/49/1..4` obok portu `1/50`',
          causes: [
            'Platforma sprzętowa wymusza **jednolitą prędkość port-group** lub nakłada **ograniczenie buddy-port**, gdzie port `49` dzieli zegar SerDes z sąsiednim portem.',
            'Na `Ethernet1/49` pozostała stara konfiguracja lub włożono niedzielącą się optykę WDM (`QSFP-100G-LR4-S`).'
          ],
          resolution: [
            'Uruchom `show interface breakout` i sprawdź tabelę breakout w Release Notes dla dokładnego SKU (`FX3` vs `GX2B`).',
            'Wyczyść konfigurację portu/portu sąsiedniego zgodnie z wytycznymi, włóż optykę równoległą (`SR4`/`PSM4`/`DR4`) i ponów `interface breakout`.'
          ]
        },
        {
          symptom: 'Na wiązce `25g-4x` podnoszą się tylko `Ethernet1/49/1` i `/3`, podczas gdy `/2` i `/4` pozostają `notconnect` mimo poprawnej konfiguracji serwerów',
          causes: [
            'Odgałęzienia LC nr `2` i `4` wiązki MPO-to-4xLC mają zamienioną polaryzację Tx/Rx.',
            'Karty NIC na tych gałęziach mają niezgodny tryb `fec rs-fec` (`CL108`) lub porty są wyłączone.'
          ],
          resolution: [
            'Sprawdź `show interface ethernet 1/49/1-4 transceiver details`: `-40 dBm` `Rx Power` na gałęziach 2 i 4 dowodzi odwróconej pary LC.',
            'Przełóż zatrzaski polaryzacji LC na ogonach `2` i `4` (lub podmień wiązkę na zweryfikowaną `MPO-12 to 4xLC`) i uzgodnij `fec rs-fec`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `QDD-400G-DR4-S` dzieli się czysto na cztery łącza `100G-DR` (`map 100g-4x`), podczas gdy `QDD-400G-FR4-S` nie potrafi?',
          a: 'B1-B2: `400G-DR4` używa czterech osobnych par włókien w MPO-12, a `400G-FR4` łączy cztery długości fali w jedną parę dupleksową LC. Szczegóły poziomu Senior: `QDD-400G-DR4` prowadzi 4 równoległe linie `100G PAM4` na `1310 nm` po 8 włóknach OS2 (`MPO-12`), co pasuje 1:1 do czterech jednofalowych modułów `100GBASE-DR` (`QSFP-100G-DR-S`) przez wiązkę MPO-to-4xLC. `400G-FR4` stosuje wewnętrzny CWDM na jednej parze LC.'
        },
        {
          q: 'Co dzieje się z istniejącą konfiguracją portu `Ethernet1/49`, gdy wykonasz `interface breakout module 1 port 49 map 25g-4x` w NX-OS?',
          a: 'B1-B2: Interfejs macierzysty `Ethernet1/49` znika i zostaje zastąpiony przez cztery nowe podinterfejsy `Ethernet1/49/1` do `Ethernet1/49/4`. Szczegóły poziomu Senior: NX-OS usuwa logiczny interfejs `100G` z aktywnej konfiguracji i tworzy cztery czyste porty `25G` o domyślnych ustawieniach — więc adresy IP, `channel-group` i trasy na `Eth1/49` przepadają bez wcześniejszego `checkpoint`.'
        },
        {
          q: 'Czym jest ograniczenie „buddy-port” lub „port-group” podczas planowania `interface breakout` w Nexusie?',
          a: 'B1-B2: Podział jednego portu na wybranych modelach Nexus może wymusić tę samą prędkość na sąsiednich portach albo wyłączyć sąsiedni port. Szczegóły poziomu Senior: Układy ASIC grupują linie SerDes we wspólne 4- lub 8-portowe bloki PLL; zmiana taktowania albo pożyczenie linii sąsiedniego gniazda (`8x` lub `400G`) wymusza spójność w kwadracie lub blokuje port parzysty/nieparzysty.'
        },
        {
          q: 'Gdy nie działa tylko jedna noga (`Eth1/49/2`) wiązki `4x25G`, jak odróżnić uszkodzony ogon LC od awarii toru w samym module `QSFP28`?',
          a: 'B1-B2: Sprawdź `Rx Power` w DOM dla tej linii i zamień podejrzany ogon LC z sąsiednim sprawnym torem lub zapasowym portem. Szczegóły poziomu Senior: `show interface ethernet 1/49/2 transceiver details` raportuje Tx/Rx wyłącznie dla linii nr 2; jeśli `-40 dBm` wędruje z ogonem LC — winny jest kabel/polaryzacja, a jeśli brakuje Tx na torze 2 wkładki — uszkodzony jest jeden laser w `QSFP28`.'
        }
      ],
      labExercise: {
        title: 'Lab: Projektowanie i weryfikacja breakout 100G->4x25G oraz 400G->4x100G',
        objectives: [
          'Skonfigurować podinterfejsy `interface breakout` w NX-OS i zweryfikować `show interface breakout`',
          'Rozróżnić optykę wspierającą `25g-4x`/`100g-4x` od modułów WDM bez możliwości podziału'
        ],
        steps: [
          'Utwórz atomowy `checkpoint pre-breakout` przed modyfikacją portu `1/49`.',
          'Zastosuj `interface breakout module 1 port 49 map 25g-4x` i skonfiguruj `Ethernet1/49/1-4` z `fec rs-fec`.',
          'Wyjaśnij, dlaczego `QSFP-100G-LR4-S` nie wspiera `25g-4x`, a `QDD-400G-DR4-S` obsługuje `4x 100G-DR`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. nx5d2a-opt-l1-troubleshooting
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-opt-l1-troubleshooting',
    {
      title: 'Діагностика фізичного рівня (чому `link up` != здоровий L1: CRC, PCS, брудний торець і непідтримувана оптика)',
      designBrief:
        'Побудуйте системний регламент тріажу Layer 1 для Nexus 9000, довівши, чому `up/up` не гарантує здоров’я каналу — ізолюйте CRC/Stomped-CRC/PCS помилки, односторонній обрив, забруднення ферули, розбіжності FEC/швидкості та err-disable трансивера.',
      overview:
        'Одна з найнебезпечніших пасток в експлуатації ЦОД — вважати, що статус **`connected` (`up/up`) означає здоровий фізичний канал**. На комутаторах Cisco Nexus 9000 із cut-through пересиланням брудна ферула LC, затиснутий OM4-шнур, граничний бюджет `25G` чи нещільно вставлений `QSFP28` можуть тримати `up/up`, псуючи 1 із 10 000 кадрів — що обвалює TCP, розхитує BGP і поширює **Stomped-CRC** далі по фабриці. І навпаки, лінк із чистими `-2.5 dBm` може лежати (`notconnect` або `err-disabled`) через односторонній обрив волокна, розбіжність `RS-FEC`, швидкості чи несертифікований EEPROM трансивера.',
      keyConcepts: [
        {
          term: 'Чому Cut-Through підсилює L1 CRC та діагностику `Stomped-CRC`',
          detail: 'Оскільки Cloud Scale ASIC у Nexus починають передачу в режимі **cut-through** одразу після заголовка MAC призначення, комутатор не може відкинути битий кадр, чий FCS перевіряється в кінці пакета! Замість цього вхідний порт лічить `InErrors`/`CRC` і **навмисно псує (stomps)** вихідний FCS (`Stomped-CRC`), щоб наступний вузол його відкинув. Отже, **`Stomped-CRC` на вихідному порту означає: шукайте справжній дефект на вхідному порту із сирими `CRC`!**'
        },
        {
          term: 'Односторонні обриви волокна та механізми виявлення',
          detail: 'Якщо зламане лише волокно Tx Switch A, а зворотне B -> A ціле, Switch A бачить `-2.5 dBm`, поки Switch B падає у `-40 dBm` (`Loss of Signal`). Сигнали Ethernet Remote Fault (`RFI` / `Local Fault`) мають опускати обидва боки, але асиметричні медіаконвертери, пасивні відгалужувачі чи завищений `link debounce` можуть приховувати односторонній блекаут без `BFD`/`UDLD` і звірки DOM.'
        },
        {
          term: 'Непідтримувані трансивери та фізика забруднення ферул',
          detail: 'Вставлення несертифікованої сторонньої оптики переводить порт NX-OS у `xcvrUnsupported` / `err-disabled` без `service unsupported-transceiver` (застереження: Cisco TAC не підтримує PHY/DOM сторонньої оптики, а EEPROM може спотворювати dBm). Тим часом **частинка пилу `1–5 um` чи жир на серцевині `9 um` SMF** розсіює світло й назавжди дряпає скло при сухому стикуванні без мікроскопа й клінера IBC.'
        }
      ],
      architectureDetails: [
        {
          title: '6-кроковий детермінований алгоритм тріажу L1 у NX-OS',
          detail: '1) Перевірте `show interface eth X/Y status` і `show interface status err-disabled`. 2) Звірте `Speed`, `FEC Mode` та `Link Flaps` у `show interface eth X/Y`. 3) Перевірте `counters errors` (`FCS-Err`, `Rcv-Err`, `Stomped-CRC`) та `counters fec` (`Uncorrected Blocks`). 4) Проаналізуйте `transceiver details` (`Tx`, `Rx`, `Bias`, `Temp`, `-40 dBm`). 5) Зіставте `Peer Tx - Local Rx` і `show logging logfile`. 6) Очистьте торці клінером + відеоскопом до заміни заліза.'
        },
        {
          title: 'Таймери Link Debounce та придушення мікрофлапів',
          detail: 'NX-OS підтримує `link debounce time <ms>` і `errdisable detect cause link-flap` для ізоляції кабелів, що постійно флапають. Ніколи не маскуйте брудне волокно чи граничний бюджет `1.9 dB` на `25G-SR`, підкручуючи `link debounce` до 5000 ms — це лише приховує несправне обладнання й гальмує збіжність LACP/BFD.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не протирайте оптичні конектори одягом, не дмухайте на них і не вставляйте неперевірений патч-корд у чистий трансивер Nexus — мікроскопічний пил під тиском пружини вдавлюється в керамічну ферулу, назавжди псуючи дорогий `QSFP-DD`/`QSFP28`. Також не вмикайте `service unsupported-transceiver` у продакшені без офіційного погодження через втрату підтримки Cisco TAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Спочатку виведіть підозрілу ногу port-channel (`shutdown`), щоб LACP/vPC переніс трафік на справні лінки без мікророзривів. Після чищення ферул і заміни патч-корду або трансивера виконайте `clear counters interface eth X/Y`, потримайте порт під трафіком 10–15 хвилин із контролем нульового приросту `CRC`, `Stomped-CRC` і `FEC Uncorrected`, тримаючи знятий модуль у резерві до завершення тесту.'
        }
      ],
      cliTitles: [
        'Повний пакет команд діагностики Layer 1 у NX-OS (Simulated evidence)',
        'Ізоляція джерела Stomped-CRC та безпечне відновлення err-disabled порту (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface counters errors` розмежовує вхідний порт із сирими `FCS-Err`/`CRC` та вихідні порти зі `Stomped-CRC`, `show interface status err-disabled` виявляє блокування оптики/флапів, а після усунення дефекту лічильники тримаються на `0` упродовж 15-хвилинного навантаження.',
      comparisonTable: {
        title: 'Діагностична таблиця симптомів та першопричин Layer 1 на Nexus 9000',
        headers: ['Симптом CLI / DOM', 'Головна першопричина', 'Команда перевірки', 'Правильне виправлення'],
        rows: [
          ['`up/up` + зростають `FCS-Err` і `FEC Uncorr`', 'Брудна ферула, малий радіус згину або замалий бюджет dB', '`counters errors`, `counters fec`, `transceiver details`', 'Очистити торці, замінити шнур/оптику, перевірити бюджет'],
          ['`up/up` + зростає `Stomped-CRC` на виході', 'Битий кадр пройшов cut-through з іншого вхідного порту', '`show interface counters errors` по всіх портах', 'Усунути проблему на вхідному порту із сирими `FCS-Err`'],
          ['`notconnect` + чисті `-3 dBm` Rx на обох боках', 'Розбіжність `RS-FEC` / `FC-FEC` / `off` або `speed`', '`show interface eth X/Y` (`FEC Mode`, `Speed`)', 'Вирівняти точний режим `fec` і `speed` з обох боків'],
          ['`notconnect` + `-40 dBm` Rx лише на одному кінці', 'Односторонній обрив волокна або недовставлена жила LC', '`transceiver details` на обох комутаторах A і B', 'Перевірити/перевставити/замінити зламану жилу волокна'],
          ['`err-disabled` (`xcvrUnsupported`)', 'Несертифікований EEPROM стороннього виробника або невірний SKU', '`show interface status err-disabled`, `show logging`', 'Встановити сертифікований Cisco PID (або погоджену політику)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери фіксують TCP-ретрансмісії та приріст `Stomped-CRC` на серверному порту Nexus `Eth1/10`, тоді як DOM Tx/Rx на `Eth1/10` ідеальні',
          causes: [
            'Через режим cut-through порт `Eth1/10` лише передає кадри, які вже прийшли пошкодженими з верхнього аплінка (напр., `Eth1/49`), позначаючи їхній FCS як `Stomped-CRC`.',
            'Заміна кабелю чи оптики на `Eth1/10` не дає ефекту, поки пошкоджений аплінк продовжує подавати биті кадри.'
          ],
          resolution: [
            'Виконайте `show interface counters errors` по всьому комутатору та знайдіть вхідний порт (`Eth1/49`) із сирими `FCS-Err` / `Rcv-Err` / `FEC Uncorrected`.',
            'Виведіть `Eth1/49` із пулу, очистьте/перевірте ферули або замініть пошкоджене волокно/оптику, скиньте лічильники й переконайтеся у зупинці `FCS-Err` та `Stomped-CRC`.'
          ]
        },
        {
          symptom: 'Щойно змонтований порт `Eth1/20` переходить у `err-disabled` (`Transceiver validation failed` / `Unsupported transceiver`) одразу після вставлення оптики',
          causes: [
            'Вставлено несертифікований сторонній трансивер або несумісний SKU для даної ревізії Nexus.',
            'Процес NX-OS `ethpm` заблокував підняття порту через перевірку EEPROM.'
          ],
          resolution: [
            'Перевірте `show interface ethernet 1/20 transceiver` і `show logging logfile | include XCVR|Unsupported` за матрицею сумісності Cisco Nexus 9000.',
            'Встановіть перевірений Cisco PID (`SFP-25G-SR-S`) і зробіть `shutdown` / `no shutdown`; `service unsupported-transceiver` допускається лише за затвердженою політикою винятків з урахуванням обмежень TAC/DOM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на порту комутатора Nexus з’являється лічильник `Stomped-CRC`, і чому НЕ слід одразу міняти оптику саме на цьому порту?',
          a: 'B1-B2: `Stomped-CRC` означає, що комутатор отримав уже битий кадр на іншому порту і навмисно зіпсував його контрольну суму перед видачею. Детальніше рівня Senior: У режимі cut-through ASIC Nexus починає передачу на вихідний порт до прибуття останніх 4 байтів FCS. Коли вхідний MAC фіксує помилку FCS, він «топче» (stomps) вихідний FCS, щоб кінцевий хост відкинув кадр — отже, пошкоджене волокно чи трансивер стоять на вхідному порту з `FCS-Err`, а не на порту зі `Stomped-CRC`.'
        },
        {
          q: 'Чому небезпечно вставляти новий волоконний патч-корд прямо з пакета у порт `QSFP28` Nexus без попереднього чищення та огляду?',
          a: 'B1-B2: Заводський пил або сліди жиру на торці розсіюють світло й здатні назавжди подряпати скло трансивера при стикуванні. Детальніше рівня Senior: На серцевині `9 um` SMF чи `50 um` MMF пилинка `2–5 um` створює втрати `1–5 dB` і зворотні відбиття, а стискання під пружиною вдавлює абразив у внутрішню ферулу дорогого `QSFP-DD`/`QSFP28`, безповоротно псуючи модуль.'
        },
        {
          q: 'Як лінк може показувати `connected` (`up/up`) у `show interface status`, але втрачати 5% прикладного трафіку?',
          a: 'B1-B2: Стан `up/up` означає лише наявність фізичної синхронізації сигналу, тому періодичні бітові помилки від бруду чи слабкого світла не завжди рвуть лінк. Детальніше рівня Senior: Якщо `Rx Power` балансує на порозі чутливості або є мікрозгин, PCS утримує синхронізацію між сплесками `FEC Uncorrected` і `FCS-Err`. Без політики `link-flap` або L1-моніторингу порт лишається `up/up` і тихо руйнує TCP-продуктивність.'
        },
        {
          q: 'Які інженерні ризики несе бездумне ввімкнення `service unsupported-transceiver` на бойових комутаторах Nexus?',
          a: 'B1-B2: Це знімає підтримку фізичного рівня з боку Cisco TAC і може спричинити неточні пороги DOM або проблеми з живленням/нагріванням. Детальніше рівня Senior: Хоча команда обходить перевірку вендорного EEPROM, неперевірені модулі нерідко хибно калібрують `Bias`/`Rx Power`, порушують теплові/окові маски `100G/400G` PAM4 і змусять Cisco TAC вимагати заміни на сертифіковану оптику перед розбором інцидентів.'
        }
      ],
      labExercise: {
        title: 'Lab: Наскрізна ізоляція несправностей L1 (Stomped-CRC, FEC mismatch та забруднення ферули)',
        objectives: [
          'Відстежити лічильник `Stomped-CRC` на вихідному порту Nexus назад до істинного вхідного оптичного дефекту',
          'Пройти 6-кроковий чекліст тріажу L1 у NX-OS через `status`, `errors`, `fec` і `transceiver details`'
        ],
        steps: [
          'Виконайте `show interface counters errors` по всьому комутатору та розділіть порти з сирими `FCS-Err` і порти зі `Stomped-CRC`.',
          'Перегляньте `show interface ethernet 1/49 transceiver details` і `counters fec`, щоб зіставити оптичне загасання з вхідними `FCS-Err`.',
          'Задокументуйте процедуру безпечної ізоляції ноги port-channel, чищення ферули, очищення лічильників та 15-хвилинного навантажувального тесту.'
        ]
      }
    },
    {
      title: 'Diagnostyka warstwy fizycznej (dlaczego `link up` != zdrowe L1: CRC, PCS, brudna ferrula i niewspierana optyka)',
      designBrief:
        'Zbuduj usystematyzowany runbook triażu Layer 1 dla Nexus 9000 dowodzący, dlaczego `up/up` nie gwarantuje zdrowego łącza — izoluj błędy CRC/Stomped-CRC/PCS, jednostronne przerwanie włókna, zabrudzenie ferruli, niezgodność FEC/prędkości i blokady err-disable.',
      overview:
        'Jedną z najgroźniejszych pułapek w utrzymaniu Data Center jest założenie, że **`connected` (`up/up`) oznacza zdrową warstwę fizyczną**. Na przełącznikach Cisco Nexus 9000 pracujących w trybie cut-through brudna ferrula LC, zagięty patchcord OM4, graniczny budżet `25G` czy niedociśnięty `QSFP28` mogą utrzymywać `up/up`, uszkadzając 1 na 10 000 ramek — co załamuje ruch TCP, destabilizuje BGP i rozsyła **Stomped-CRC** po fabryce. Odwrotnie, łącze z idealnym światłem `-2.5 dBm` może pozostać `down` (`notconnect` lub `err-disabled`) przez jednostronne przerwanie włókna, niezgodność `RS-FEC`, prędkości lub niecertyfikowany EEPROM transceivera.',
      keyConcepts: [
        {
          term: 'Dlaczego Cut-Through wzmacnia L1 CRC i diagnostykę `Stomped-CRC`',
          detail: 'Ponieważ układy Cloud Scale ASIC w Nexusie zaczynają nadawanie **cut-through** tuż po odczytaniu nagłówka docelowego MAC, przełącznik nie może już wycofać uszkodzonej ramki, której FCS weryfikuje się na końcu! Zamiast tego port wejściowy zlicza `InErrors`/`CRC` i **celowo psuje (stomps)** wychodzący FCS (`Stomped-CRC`), aby kolejny węzeł odrzucił ramkę. Stąd **`Stomped-CRC` na porcie wyjściowym oznacza: szukaj usterki na porcie wejściowym z surowym `CRC`!**'
        },
        {
          term: 'Jednostronne przerwanie włókna i mechanizmy detekcji',
          detail: 'Gdy pęknie tylko włókno Tx Switcha A, a tor zwrotny B -> A jest cały, Switch A widzi `-2.5 dBm`, podczas gdy Switch B spada do `-40 dBm` (`Loss of Signal`). Sygnalizacja Ethernet Remote Fault (`RFI` / `Local Fault`) powinna zgasić obie strony, lecz asymetryczne konwertery, pasywne tapy lub zbyt długi `link debounce` mogą zamaskować jednostronną czarną dziurę bez `BFD`/`UDLD` i porównania DOM.'
        },
        {
          term: 'Niewspierane transceivery i fizyka zabrudzeń ferruli',
          detail: 'Włożenie niecertyfikowanej optyki firm trzecich wprowadza port NX-OS w `xcvrUnsupported` / `err-disabled` bez `service unsupported-transceiver` (uwaga: Cisco TAC nie wspiera problemów PHY/DOM na optyce obcej, a EEPROM może fałszować dBm). Tymczasem **ziarno kurzu `1–5 um` lub tłuszcz na rdzeniu `9 um` SMF** rozprasza światło i trwale rysuje szkło przy wpięciu na sucho bez wideoskopu i czyścika IBC.'
        }
      ],
      architectureDetails: [
        {
          title: '6-krokowy deterministyczny schemat triażu L1 w NX-OS',
          detail: '1) Sprawdź `show interface eth X/Y status` oraz `show interface status err-disabled`. 2) Zweryfikuj `Speed`, `FEC Mode` i `Link Flaps` w `show interface eth X/Y`. 3) Skontroluj `counters errors` (`FCS-Err`, `Rcv-Err`, `Stomped-CRC`) i `counters fec` (`Uncorrected Blocks`). 4) Przeanalizuj `transceiver details` (`Tx`, `Rx`, `Bias`, `Temp`, `-40 dBm`). 5) Wylicz `Peer Tx - Local Rx` i sprawdź `show logging logfile`. 6) Wyczyść i obejrzyj złącza przed wymianą sprzętu.'
        },
        {
          title: 'Timery Link Debounce i tłumienie mikroflapów',
          detail: 'NX-OS udostępnia `link debounce time <ms>` oraz `errdisable detect cause link-flap` do wygaszania niestabilnych kabli. Nigdy nie maskuj brudnego włókna ani granicznego budżetu `1.9 dB` na `25G-SR`, wydłużając `link debounce` do 5000 ms — to tylko ukrywa wadliwy tor kosztem zbieżności LACP i BFD.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wycieraj złączy światłowodowych o odzież, nie dmuchaj na ferrulę i nie wkładaj nieinspekcjonowanego patchcordu do czystego modułu Nexus — drobiny kurzu pod dociskiem sprężyny trwale wgniatają się w ceramiczną ferrulę, niszcząc drogi moduł `QSFP-DD`/`QSFP28`. Unikaj też włączania `service unsupported-transceiver` na produkcji bez formalnej zgody, gdyż odbiera to wsparcie Cisco TAC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Odseparuj najpierw podejrzaną nogę port-channelu (`shutdown`), aby LACP/vPC przeniosło ruch na sprawne tory bez mikroprzerw. Po wyczyszczeniu ferrul i wymianie patchcordu lub wkładki wykonaj `clear counters interface eth X/Y`, obserwuj link pod ruchem przez 10–15 minut bez przyrostu `CRC`, `Stomped-CRC` i `FEC Uncorrected`, odkładając zdemontowany moduł jako oznaczony aż do zakończenia testu.'
        }
      ],
      cliTitles: [
        'Kompletny zestaw poleceń diagnostyki warstwy L1 w NX-OS (Simulated evidence)',
        'Izolacja źródła Stomped-CRC i bezpieczne odblokowanie portu err-disabled (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface counters errors` oddziela port wejściowy generujący surowe `FCS-Err`/`CRC` od portów wyjściowych zliczających `Stomped-CRC`, `show interface status err-disabled` ujawnia blokady optyki/flapów, a po naprawie liczniki pozostają na `0` przez 15 minut testu.',
      comparisonTable: {
        title: 'Tabela diagnostyczna objawów i przyczyn źródłowych L1 na Nexus 9000',
        headers: ['Objaw CLI / DOM', 'Główna przyczyna źródłowa', 'Polecenie weryfikujące', 'Właściwa naprawa'],
        rows: [
          ['`up/up` + rosnące `FCS-Err` i `FEC Uncorr`', 'Brudna ferrula, za mały promień gięcia lub słaby budżet dB', '`counters errors`, `counters fec`, `transceiver details`', 'Wyczyść złącza, wymień kabel/optykę, sprawdź budżet'],
          ['`up/up` + rosnące `Stomped-CRC` na wyjściu', 'Uszkodzona ramka przeszła cut-through z innego portu wejściowego', '`show interface counters errors` na całym switchu', 'Napraw port wejściowy wykazujący surowe `FCS-Err`'],
          ['`notconnect` + zdrowe `-3 dBm` Rx po obu stronach', 'Niezgodność `RS-FEC` / `FC-FEC` / `off` lub `speed`', '`show interface eth X/Y` (`FEC Mode`, `Speed`)', 'Wyrównaj dokładny tryb `fec` i `speed` po obu stronach'],
          ['`notconnect` + `-40 dBm` Rx tylko po jednej stronie', 'Jednostronnie przerwane włókno lub niedociśnięta żyła LC', '`transceiver details` na przełącznikach A i B', 'Sprawdź/dociśnij/wymień uszkodzoną żyłę światłowodu'],
          ['`err-disabled` (`xcvrUnsupported`)', 'Niecertyfikowany EEPROM firmy trzeciej lub zły SKU', '`show interface status err-disabled`, `show logging`', 'Zainstaluj certyfikowany PID Cisco (lub zatwierdzony wyjątek)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery zgłaszają retransmisje TCP oraz przyrost `Stomped-CRC` na porcie serwerowym Nexus `Eth1/10`, mimo że DOM Tx/Rx na `Eth1/10` jest wzorowe',
          causes: [
            'Przez przełączanie cut-through port `Eth1/10` wyłącznie przekazuje dalej ramki uszkodzone już na uplinku wejściowym (np. `Eth1/49`), oznaczając ich FCS jako `Stomped-CRC`.',
            'Wymiana kabla lub wkładki na `Eth1/10` nic nie daje, dopóki uszkodzony uplink dostarcza błędne ramki.'
          ],
          resolution: [
            'Uruchom `show interface counters errors` na całym przełączniku i znajdź port wejściowy (`Eth1/49`) naliczający surowe `FCS-Err` / `Rcv-Err` / `FEC Uncorrected`.',
            'Odciąż `Eth1/49`, wyczyść/sprawdź ferrulę lub wymień wadliwe włókno/optykę, wyzeruj liczniki i potwierdź zatrzymanie `FCS-Err` oraz `Stomped-CRC`.'
          ]
        },
        {
          symptom: 'Nowo obsadzony port `Eth1/20` przechodzi w `err-disabled` (`Transceiver validation failed` / `Unsupported transceiver`) natychmiast po włożeniu wkładki',
          causes: [
            'Włożono niecertyfikowany moduł firmy trzeciej lub niekompatybilny SKU dla danej rewizji sprzętowej Nexus.',
            'Proces NX-OS `ethpm` zablokował podniesienie portu po nieudanej walidacji EEPROM.'
          ],
          resolution: [
            'Sprawdź `show interface ethernet 1/20 transceiver` i `show logging logfile | include XCVR|Unsupported` z macierzą zgodności Cisco Nexus 9000.',
            'Zastąp moduł zweryfikowanym PID Cisco (`SFP-25G-SR-S`) i wykonaj `shutdown` / `no shutdown`; `service unsupported-transceiver` dopuszczalne jest tylko w zatwierdzonej polityce wyjątków ze świadomością utraty wsparcia TAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego na porcie przełącznika Nexus pojawia się licznik `Stomped-CRC` i dlaczego NIE należy od razu wymieniać optyki na tym właśnie porcie?',
          a: 'B1-B2: `Stomped-CRC` oznacza, że przełącznik odebrał już uszkodzoną ramkę na innym porcie i celowo zepsuł jej sumę kontrolną przed wysłaniem. Szczegóły poziomu Senior: W trybie cut-through ASIC Nexusa zaczyna nadawanie na port wyjściowy przed nadejściem końcowych 4 bajtów FCS. Gdy wejściowy MAC wykryje zły FCS, „depcze” (stomps) wyjściowy FCS, by host docelowy odrzucił ramkę — więc faktyczna usterka L1 leży na porcie wejściowym z `FCS-Err`.'
        },
        {
          q: 'Dlaczego wkładanie nowego patchcordu światłowodowego prosto z woreczka do modułu `QSFP28` bez czyszczenia i inspekcji jest niebezpieczne?',
          a: 'B1-B2: Kurz fabryczny lub tłuszcz na czole złącza rozprasza światło i może trwale zarysować szkło transceivera przy docisku. Szczegóły poziomu Senior: Na rdzeniu `9 um` SMF czy `50 um` MMF pyłek `2–5 um` wprowadza `1–5 dB` strat i odbicia, a docisk sprężyny wciska zabrudzenie w wewnętrzną ferrulę drogiego modułu `QSFP-DD`/`QSFP28`, niszcząc go nieodwracalnie.'
        },
        {
          q: 'W jaki sposób łącze może pokazywać `connected` (`up/up`) w `show interface status`, a jednocześnie tracić 5% ruchu aplikacyjnego?',
          a: 'B1-B2: Stan `up/up` potwierdza jedynie fizyczną synchronizację sygnału, więc błędy bitowe z brudnego włókna lub słabego światła nie zawsze zrywają link. Szczegóły poziomu Senior: Gdy `Rx Power` balansuje na progu czułości albo włókno ma mikrozgięcie, PCS utrzymuje synchronizację między seriami `FEC Uncorrected` i `FCS-Err`. Bez polityki `link-flap` lub monitoringu L1 port pozostaje `up/up` i po cichu dławi ruch TCP.'
        },
        {
          q: 'Jakie ryzyko inżynieryjne niesie bezrefleksyjne włączenie `service unsupported-transceiver` na produkcyjnych przełącznikach Nexus?',
          a: 'B1-B2: Odbiera wsparcie warstwy fizycznej ze strony Cisco TAC i może skutkować błędnymi progami DOM albo problemami z zasilaniem i chłodzeniem. Szczegóły poziomu Senior: Choć polecenie omija kontrolę EEPROM dostawcy, niezweryfikowane wkładki często błędnie raportują `Bias`/`Rx Power`, przekraczają normy termiczne lub maski oka `100G/400G` PAM4, a Cisco TAC zażąda wymiany na certyfikowaną optykę przed analizą awarii.'
        }
      ],
      labExercise: {
        title: 'Lab: Kompleksowa izolacja awarii L1 (Stomped-CRC, niezgodność FEC i brudna ferrula)',
        objectives: [
          'Namierzyć źródło licznika `Stomped-CRC` z portu wyjściowego Nexusa z powrotem do wejściowej usterki optycznej',
          'Przejść 6-krokową listę kontrolną triażu L1 w NX-OS przez `status`, `errors`, `fec` i `transceiver details`'
        ],
        steps: [
          'Wykonaj `show interface counters errors` dla całego przełącznika i oddziel porty z surowym `FCS-Err` od portów ze `Stomped-CRC`.',
          'Sprawdź `show interface ethernet 1/49 transceiver details` i `counters fec`, korelując tłumienie optyczne z wejściowym `FCS-Err`.',
          'Udokumentuj procedurę bezpiecznej izolacji nogi port-channelu, czyszczenia ferruli, zerowania liczników i 15-minutowego testu obciążeniowego.'
        ]
      }
    }
  );
})();
