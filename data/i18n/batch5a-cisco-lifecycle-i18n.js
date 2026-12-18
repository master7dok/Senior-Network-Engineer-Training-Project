// Localized Batch 5A Cisco Enterprise Lifecycle, Firmware Campaigns & C9500 Capstone (10 topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, IOS-XE syntax, interface names, protocol names, and platform models remain strictly in English.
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
  // CATEGORY: cisco-lifecycle-capstone
  // =========================================================================
  regCat(
    'cisco',
    'cisco-lifecycle-capstone',
    {
      name: 'Життєвий цикл IOS-XE, кампанії прошивок та капстоун C9500',
      summary: 'Внутрішня будова образів, flash і FPGA в IOS-XE, чесна матриця методів оновлення по платформах, відновлення SMU та ROMMON, міжнародні кампанії оновлення на 50 майданчиків і 2 000 комутаторів, виробничі MOP, капстоун модернізації кампусу на C9500-48Y4C, межі реалістичності CML та автоматизація аудиту парку.'
    },
    {
      name: 'Cykl życia IOS-XE, kampanie firmware i projekt końcowy C9500',
      summary: 'Mechanika obrazów, pamięci flash i FPGA w IOS-XE, rzetelna macierz metod aktualizacji platform, odzyskiwanie przez SMU i ROMMON, międzynarodowe kampanie dla 50 lokalizacji i 2 000 przełączników, produkcyjne procedury MOP, projekt końcowy modernizacji kampusu na C9500-48Y4C, granice wierności CML oraz automatyzacja audytu floty.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (2)
  // =========================================================================
  regSub(
    'cisco',
    'iosxe-upgrade-recovery',
    {
      name: 'Внутрішня механіка IOS-XE, методи оновлення та відновлення',
      summary: 'Режим Install проти Bundle, гігієна flash, чесна матриця оновлення C9200/9300/9400/9500/9600, патчі SMU, відновлення завантаження через ROMMON та виконувані виробничі MOP.'
    },
    {
      name: 'Mechanika wewnętrzna IOS-XE, metody aktualizacji i odzyskiwanie',
      summary: 'Tryb Install kontra Bundle, higiena pamięci flash, rzetelna macierz aktualizacji C9200/9300/9400/9500/9600, łatanie SMU, odzyskiwanie rozruchu przez ROMMON oraz wykonalne produkcyjne procedury MOP.'
    }
  );

  regSub(
    'cisco',
    'enterprise-campaign-capstone',
    {
      name: 'Міжнародні кампанії парку, капстоун C9500 та автоматизація лабораторій',
      summary: 'Керування хвилями оновлення на 50 майданчиків і 2 000 комутаторів, наскрізний капстоун HLD/LLD для пари C9500-48Y4C SVL, межі точності CML/EVE-NG та аудит готовності парку на Python.'
    },
    {
      name: 'Międzynarodowe kampanie floty, projekt końcowy C9500 i automatyzacja labów',
      summary: 'Zarządzanie falami aktualizacji dla 50 lokalizacji i 2 000 przełączników, kompletny projekt HLD/LLD dla pary C9500-48Y4C SVL, ograniczenia wierności CML/EVE-NG oraz przedwdrożeniowy audyt floty w Pythonie.'
    }
  );

  // =========================================================================
  // 1. c9k-ops-install-bundle-flash-fpga
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-install-bundle-flash-fpga',
    {
      title: 'Режим IOS-XE Install (packages.conf) проти Bundle, простір Flash і оновлення мікрокоду/FPGA',
      designBrief: 'Стандартизуйте парк Catalyst 9000 на режимі IOS-XE Install, підтримуйте запас вільного місця flash на всіх членах стеку за допомогою детермінованого очищення та закладайте додатковий час у вікнах обслуговування на багатоетапні перезапуски під час оновлення мікрокоду ROMMON, CPLD або FPGA.',
      overview: 'Розуміння того, як Cisco IOS-XE завантажує та зберігає програмне забезпечення на апаратних платформах Catalyst 9200, 9300, 9400, 9500 і 9600, запобігає збоям оновлення, прихованому поверненню до старої версії після зникнення живлення та пошкодженню плат під час програмування мікрокоду. Режим Install розпаковує підписані підпакети (.pkg), індексовані файлом packages.conf, замість завантаження монолітного архіву .bin напряму в оперативну памʼять, що забезпечує швидше завантаження, гаряче патчування SMU, робочі процеси xFSU/ISSU та атомарний відкат — за умови наявності достатнього запасу flash на кожному члені стеку й чистих змінних BOOT.',
      keyConcepts: [
        {
          term: 'Режим Install (packages.conf + .pkg) проти режиму Bundle (.bin)',
          detail: 'Режим Bundle монтує та завантажує весь монолітний файл .SPA.bin безпосередньо в DRAM під час старту, збільшуючи витрату памʼяті й затримку завантаження та блокуючи xFSU, ISSU і гаряче патчування SMU. Режим Install розпаковує модульні підпакети .pkg (rpbase, espbase, sipbase, srdriver, webui) у flash: і завантажується через packages.conf, монтуючи лише потрібні пакети та підтримуючи поетапну активацію й відкат.'
        },
        {
          term: 'Гігієна змінної завантаження та MANUAL_BOOT',
          detail: 'Режим Install вимагає `boot system flash:packages.conf` як єдиного запису BOOT разом із `no boot manual` (`MANUAL_BOOT = no`). Залишений попереду `packages.conf` старий рядок `boot system flash:cat9k_iosxe.*.bin` призводить до того, що комутатор після `show version` одразу після `install activate` здається оновленим, але мовчки повертається в режим Bundle після наступного позапланового зникнення живлення.'
        },
        {
          term: 'Запас Flash по всьому стеку (мінімум 1.2–1.6 GB) та очищення безхазяйних файлів',
          detail: 'Кожен фізичний член стеку або шасі з двома супервізорами потребує 1.2–1.6 GB вільного flash (перевіряйте Release Notes конкретної гілки 17.15 для більших образів C9300/C9500) до виконання `install add`. Команда `install remove inactive` одночасно видаляє неактивні пакети, зареєстровані в базі встановлення на всіх членах стеку, тоді як некеровані файли — застарілі резервні `.bin`, дампи `crashinfo:`, `tracelogs` і захоплення Embedded Packet Capture `.pcap` — потрібно видаляти вручну з кожної файлової системи `flash-N:`.'
        },
        {
          term: 'Затримки оновлення мікрокоду ROMMON, CPLD, PoE Controller і FPGA',
          detail: 'Перехід між основними гілками IOS-XE або певними апаратними порогами може включати оновлення ROMMON/BIOS, CPLD, мікрокоду UADP або прошивки PoE всередині пакета `.pkg`. Під час перезавантаження комутатор прошиває бітстріми SPI/FPGA до запуску ядра IOS-XE, що додає 3–10 хвилин тиші або повільного виводу на консолі й інколи запускає автоматичний повторний холодний цикл живлення.'
        },
        {
          term: 'Відкладення `install remove inactive` до завершення періоду стабілізації (soak)',
          detail: 'Очищення неактивних пакетів до стейджингу безпечно звільняє простір від старого баласту, але виконання `install remove inactive` одразу після `install commit` знищує локальну точку відкату пакетів. Зберігайте попередній зафіксований набір `.pkg`, доки не мине період післяопераційного спостереження (або скопіюйте резервний `.bin` на регіональний сервер/USB), якщо дозволяє ємність flash.'
        }
      ],
      architectureDetails: [
        'Багатоелементна синхронізація Install і `software auto-upgrade`: на стеках Catalyst 9200/9300 StackWise команда `install add file ... activate commit` автоматично реплікує пакети в flash кожного доступного члена стеку (`flash-1:`, `flash-2:` тощо) та оновлює його `packages.conf`. Увімкнення `software auto-upgrade enable` дає змогу щойно підключеному RMA-комутатору автоматично завантажити активний образ Install — за умови достатнього вільного місця flash на замінному блоці.',
        'Платформні обмеження та межі сховища: моделі Catalyst 9200L/9200 оснащуються меншим вбудованим flash (зазвичай 4 GB проти 16 GB+ на C9300/C9500/C9600), залишаючи мінімальний запас для одночасного зберігання двох повних дерев `.pkg` і інсталятора `.bin` обсягом 1 GB. На моделях із компактним flash використовуйте `install add file http://...` або очищайте старі crash-файли й pcap на кожному члені стеку до стейджингу.',
        'Передумови та попередження про операційний ризик: перед початком оновлення переконайтеся, що `show boot` показує `BOOT variable = flash:packages.conf`, `MANUAL_BOOT = no`, а `dir flash-N:` підтверджує >= 1.6 GB вільного місця на кожному члені. Ніколи не вимикайте живлення комутатора, доки в консолі виводяться повідомлення `Programming FPGA`, `Upgrading ROMMON` або `Do not power off` — переривання запису мікрокоду/SPI може незворотно пошкодити прошивку плати.',
        'Детермінований відкат: експортуйте `running-config` і перевірте, що `show install rollback` містить активну базову точку перед змінами. Якщо нестача flash перерве `install add`, активні завантажувальні файли залишаться незмінними; якщо незафіксований образ зависне до `install commit`, виконайте `install abort` або завантажте збережений попередній `packages.conf` / точку відкату через консоль.'
      ],
      cliTitles: [
        'Передопераційна гігієна Flash, аудит змінних завантаження та перехід із Bundle на Install',
        'Післяопераційна перевірка Flash, версій прошивок/FPGA та стану Install'
      ],
      expected: 'Simulated evidence: `show version` повідомляє `Installation mode is INSTALL`; `show boot` відображає `BOOT variable = flash:packages.conf;` при `MANUAL_BOOT = no`; `show install summary` показує `IMG | C` (`Committed`) для цільових пакетів 17.15.02, а `show firmware version all` відображає узгоджені ревізії ROMMON/CPLD/FPGA.',
      comparisonTable: {
        title: 'Операційне порівняння режимів IOS-XE Install та Bundle',
        headers: ['Атрибут', 'Режим Install (packages.conf)', 'Режим Bundle (.bin)'],
        rows: [
          ['Механізм завантаження', 'Завантажує індексовані модульні підпакети .pkg із flash:', 'Завантажує монолітний архів .SPA.bin напряму в RAM'],
          ['Витрата DRAM і швидкість старту', 'Менше навантаження на RAM; швидші наступні перезавантаження', 'Вище споживання RAM; повільніша декомпресія при старті'],
          ['Гаряче патчування SMU та xFSU / ISSU', 'Підтримується (відповідно до матриці платформи/релізу)', 'Заблоковано на всіх платформах Catalyst 9000'],
          ['Відкат і Auto-Upgrade', 'Атомарний `install rollback` та `software auto-upgrade`', 'Лише ручне редагування змінної завантаження `.bin`'],
          ['Рекомендований виробничий стандарт', 'Обовʼязковий стандарт для всього парку Catalyst 9000', 'Лише для тимчасового аварійного відновлення']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор завантажується назад у старий режим IOS-XE 17.09 Bundle після вимкнення електроенергії у вихідні, хоча після попереднього оновлення `show version` показував нову версію',
          causes: [
            'Застарілий рядок `boot system flash:cat9k_iosxe.17.09.04a.SPA.bin` залишався попереду `packages.conf` у конфігурації `BOOT`, і `install activate` перезавантажив поточну сесію в памʼяті без виправлення `boot system` та збереження конфігурації адміністратором.'
          ],
          resolution: [
            'Виконайте `show boot` і `show run | include boot`, щоб виявити застарілі шляхи завантаження `.bin`.',
            'Виконайте `no boot system`, потім `boot system flash:packages.conf` і `no boot manual`, збережіть через `write memory`, після чого заплануйте чисте перезавантаження у вікні обслуговування або `install add ... activate commit`.'
          ]
        },
        {
          symptom: 'На стеку Catalyst 9300 команда `install add` завершується помилкою нестачі місця на `flash-2:` навіть одразу після виконання `install remove inactive`',
          causes: [
            'Безхазяйні файли `.bin`, аварійні дампи (`crashinfo:`) або забуті файли захоплення Embedded Packet Capture `.pcap` зберігаються на члені 2 поза базою встановлення IOS-XE, тому `install remove inactive` їх пропускає.'
          ],
          resolution: [
            'Перегляньте `dir flash-2:` та `dir crashinfo-2:` (або `dir crashinfo:`), щоб виявити великі файли `.bin`, `.tar`, `.core` чи `.pcap`, не повʼязані з інсталяцією.',
            'Видаліть підтверджені застарілі захоплення/резервні копії командою `delete /force flash-2:<filename>`, доки на кожному члені не звільниться щонайменше 1.6 GB, а потім повторіть `install add`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому команда `install remove inactive` інколи залишає члена стеку Catalyst 9300 без достатнього місця на flash перед оновленням IOS-XE 17.15?',
          a: '`install remove inactive` видаляє лише застарілі файли `.pkg` та `.bin`, зареєстровані в інвентарній базі встановлення IOS-XE (історія `packages.conf`). Вона не чіпає скопійовані вручну образи `.bin`, які ніколи не інсталювалися, архіви core/crashinfo, великі `tracelogs` або забуті файли Embedded Packet Capture `.pcap` на вторинних членах стеку (`flash-2:`, `flash-3:`). Перед стейджингом потрібно напряму перевіряти `dir flash-N:` кожного члена та прибирати некеровані файли.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому оновлення IOS-XE, яке зазвичай триває 6 хвилин, під час переходу між основними гілками релізів може раптово зайняти 15+ хвилин із додатковим холодним перезавантаженням?',
          a: 'Стрибки між основними релізами IOS-XE часто містять оновлені прошивки ROMMON/BIOS, CPLD, PoE controller або мікрокод UADP FPGA. Під час перезавантаження комутатор послідовно програмує апаратну памʼять SPI flash і бітстріми FPGA ще до завантаження ядра IOS-XE — це додає кілька хвилин темної або повільної консолі та інколи примусово запускає другий холодний цикл живлення для активації нової логіки FPGA.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає операційна небезпека виконання `install remove inactive` одразу після `install commit` наприкінці вікна обслуговування?',
          a: 'Виконання `install remove inactive` до `install add` безпечно очищає давні пакети, тоді як запуск цієї команди одразу після `install commit` стирає попередню робочу точку відкату `.pkg` із локального flash. Якщо через 4 години під ранковим виробничим навантаженням проявиться прихований дефект трафіку або витік памʼяті, ви втрачаєте швидкий локальний `install rollback` і змушені повторно передавати 1.2 GB `.bin` мережею чи через USB.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перехід із режиму Bundle на режим Install обовʼязковий навіть на бюджетних комутаторах доступу Catalyst 9200L, які не підтримують ISSU або xFSU?',
          a: 'Навіть без ISSU чи xFSU режим Bundle завантажує весь монолітний образ `.bin` у DRAM, подовжує час перезавантаження, блокує гарячі патчі Software Maintenance Upgrade (SMU) для PSIRT і унеможливлює роботу StackWise `software auto-upgrade` при підключенні RMA-заміни. Стандартизація 100% комутаторів C9200/9300/9500 на режимі Install `packages.conf` забезпечує єдиний інструментарій роботи з flash, патчування SMU та швидше відновлення після збоїв.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Аудит змінних завантаження, очищення безхазяйного Flash та перевірка режиму Install',
        objectives: [
          'Перевірити узгодженість режиму Install `packages.conf` на всіх членах стеку.',
          'Змоделювати усунення застарілої змінної завантаження `.bin` і некерованого заповнення flash перед стейджингом оновлення.'
        ],
        steps: [
          'Зберіть `show version`, `show boot` і `dir flash:` (а також `flash-2:` у разі стеку) у CML Cat9kv або фізичній лабораторії.',
          'Перевірте, чи не передує запису `packages.conf` якийсь рядок `.bin` у BOOT і чи не встановлено `MANUAL_BOOT` у значення `yes`.',
          'Виконайте `install remove inactive` і вручну огляньте залишкові артефакти `.pcap` або неінстальовані `.bin`.',
          'Налаштуйте `boot system flash:packages.conf` + `no boot manual`, збережіть конфігурацію та переконайтеся, що `show install summary` показує `Committed`.'
        ]
      }
    },
    {
      title: 'Tryb IOS-XE Install (packages.conf) kontra Bundle, miejsce Flash i aktualizacje mikrokodu/FPGA',
      designBrief: 'Ustandaryzuj flotę Catalyst 9000 na trybie IOS-XE Install, utrzymuj zapas pamięci flash na każdym członku stosu poprzez deterministyczne czyszczenie oraz rezerwuj dodatkowy czas w oknach serwisowych na wieloetapowe restarty przy aktualizacjach mikrokodu ROMMON, CPLD lub FPGA.',
      overview: 'Zrozumienie sposobu, w jaki Cisco IOS-XE ładuje i przechowuje oprogramowanie na platformach sprzętowych Catalyst 9200, 9300, 9400, 9500 i 9600, zapobiega nieudanym aktualizacjom, ukrytym powrotom do starszej wersji po zaniku zasilania oraz uszkodzeniu płyt podczas programowania mikrokodu. Tryb Install wypakowuje podpisane podpakiety (.pkg) indeksowane przez packages.conf zamiast ładować monolityczne archiwum .bin wprost do pamięci RAM, co przyspiesza rozruch, odblokowuje łatanie SMU, przepływy xFSU/ISSU i atomowy rollback — pod warunkiem zachowania zapasu flash na każdym członku stosu oraz czystych zmiennych BOOT.',
      keyConcepts: [
        {
          term: 'Tryb Install (packages.conf + .pkg) kontra tryb Bundle (.bin)',
          detail: 'Tryb Bundle montuje i ładuje cały monolityczny plik .SPA.bin bezpośrednio do DRAM podczas rozruchu, zwiększając zużycie pamięci oraz opóźnienie startu i blokując xFSU, ISSU oraz łatanie SMU. Tryb Install rozpakowuje modularne podpakiety .pkg (rpbase, espbase, sipbase, srdriver, webui) na flash: i uruchamia system przez packages.conf, montując tylko wymagane pakiety oraz wspierając etapową aktywację i wycofanie zmian.'
        },
        {
          term: 'Higiena zmiennej rozruchowej i MANUAL_BOOT',
          detail: 'Tryb Install wymaga wpisu `boot system flash:packages.conf` jako jedynej ścieżki BOOT wraz z `no boot manual` (`MANUAL_BOOT = no`). Pozostawienie starszego wpisu `boot system flash:cat9k_iosxe.*.bin` przed packages.conf sprawia, że przełącznik przechodzi `show version` tuż po `install activate`, lecz po kolejnym nieplanowanym zaniku zasilania po cichu wraca do trybu Bundle.'
        },
        {
          term: 'Zapas pamięci Flash na całym stosie (minimum 1.2–1.6 GB) i czyszczenie osieroconych plików',
          detail: 'Każdy fizyczny członek stosu lub obudowa z dwoma nadzorcami potrzebuje 1.2–1.6 GB wolnego flash (sprawdź Release Notes danej gałęzi 17.15 dla większych obrazów C9300/C9500) przed `install add`. `install remove inactive` usuwa nieaktywne pakiety śledzone w bazie instalacji na wszystkich członkach stosu jednocześnie, natomiast niezarządzane pliki — stare kopie `.bin`, zrzuty `crashinfo:`, `tracelogs` oraz przechwyty Embedded Packet Capture `.pcap` — trzeba usuwać jawnie na każdym systemie `flash-N:`.'
        },
        {
          term: 'Opóźnienia związane z mikrokodem ROMMON, CPLD, PoE Controller i FPGA',
          detail: 'Przejście między głównymi gałęziami IOS-XE lub określonymi progami sprzętowymi może zawierać aktualizacje ROMMON/BIOS, CPLD, mikrokodu UADP albo firmware PoE wewnątrz ładunku `.pkg`. Podczas restartu przełącznik programuje strumienie bitów SPI/FPGA przed załadowaniem IOS-XE, dokładając 3–10 minut braku lub spowolnienia komunikacji na konsoli oraz czasem wywołując automatyczny drugi zimny cykl zasilania.'
        },
        {
          term: 'Odraczanie `install remove inactive` do zakończenia okresu wygrzewania (soak)',
          detail: 'Usunięcie nieaktywnych pakietów przed stagingiem bezpiecznie usuwa stary balast, natomiast wykonanie `install remove inactive` tuż po `install commit` niszczy lokalny punkt wycofania pakietów. Zachowaj poprzedni zatwierdzony zestaw `.pkg` do czasu zakończenia okresu obserwacji powdrożeniowej (albo skopiuj zapasowy `.bin` na regionalny serwer/USB), jeśli pozwala na to rozmiar pamięci flash.'
        }
      ],
      architectureDetails: [
        'Wieloczłonowa synchronizacja Install i `software auto-upgrade`: na stosach Catalyst 9200/9300 StackWise polecenie `install add file ... activate commit` automatycznie replikuje pakiety na flash każdego osiągalnego członka (`flash-1:`, `flash-2:` itd.) oraz aktualizuje jego plik `packages.conf`. Włączenie `software auto-upgrade enable` pozwala nowo wstawionemu urządzeniu zastępczemu RMA automatycznie pobrać działający obraz Install — nadal z zastrzeżeniem dostępnej pamięci flash w jednostce zapasowej.',
        'Limity platformowe i granice pamięci masowej: modele Catalyst 9200L/9200 mają mniejszą wbudowaną pamięć flash (zwykle 4 GB wobec 16 GB+ w C9300/C9500/9600), co zostawia minimalny margines na jednoczesne trzymanie dwóch pełnych drzew `.pkg` oraz instalatora `.bin` o rozmiarze 1 GB. Na modelach z małym flash użyj `install add file http://...` lub oczyść stare pliki crash/pcap na każdym członku przed stagingiem.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed rozpoczęciem aktualizacji sprawdź, czy `show boot` pokazuje `BOOT variable = flash:packages.conf`, `MANUAL_BOOT = no`, a `dir flash-N:` potwierdza >= 1.6 GB wolnego miejsca na każdym członku. Nigdy nie wyłączaj zasilania przełącznika, gdy logi konsoli wyświetlają `Programming FPGA`, `Upgrading ROMMON` lub `Do not power off` — przerwanie zapisu mikrokodu/SPI może trwale uszkodzić firmware płyty.',
        'Deterministyczny rollback: wyeksportuj `running-config` i zweryfikuj, że `show install rollback` zawiera aktywny punkt bazowy przed zmianami. Jeśli wyczerpanie flash przerwie `install add`, aktywne pliki rozruchowe pozostają nietknięte; jeśli niezatwierdzony obraz zawiesi się przed `install commit`, wykonaj `install abort` lub uruchom zachowany wcześniejszy `packages.conf` / punkt rollback z poziomu konsoli.'
      ],
      cliTitles: [
        'Przedwdrożeniowa higiena Flash, audyt zmiennych rozruchowych i konwersja z Bundle na Install',
        'Powdrożeniowa weryfikacja Flash, wersji firmware/FPGA oraz stanu Install'
      ],
      expected: 'Simulated evidence: `show version` zgłasza `Installation mode is INSTALL`; `show boot` wskazuje `BOOT variable = flash:packages.conf;` przy `MANUAL_BOOT = no`; `show install summary` wypisuje `IMG | C` (`Committed`) dla docelowych pakietów 17.15.02, a `show firmware version all` odzwierciedla zgodne rewizje ROMMON/CPLD/FPGA.',
      comparisonTable: {
        title: 'Porównanie operacyjne trybów IOS-XE Install i Bundle',
        headers: ['Atrybut', 'Tryb Install (packages.conf)', 'Tryb Bundle (.bin)'],
        rows: [
          ['Mechanizm rozruchu', 'Uruchamia indeksowane modularne podpakiety .pkg z flash:', 'Ładuje monolityczne archiwum .SPA.bin bezpośrednio do RAM'],
          ['Zajętość DRAM i szybkość startu', 'Niższy narzut RAM; szybsze kolejne restarty', 'Wyższe zużycie RAM; wolniejsza dekompresja przy starcie'],
          ['Łatanie SMU oraz xFSU / ISSU', 'Wspierane (zależnie od macierzy platformy i wydania)', 'Zablokowane na wszystkich platformach Catalyst 9000'],
          ['Rollback i Auto-Upgrade', 'Atomowy `install rollback` oraz `software auto-upgrade`', 'Wyłącznie ręczna edycja zmiennej rozruchowej `.bin`'],
          ['Zalecany standard produkcyjny', 'Obowiązkowy standard dla całej floty Catalyst 9000', 'Wyłącznie tymczasowe odzyskiwanie awaryjne']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik wraca do starego trybu IOS-XE 17.09 Bundle po weekendowym zaniku zasilania, mimo że po wcześniejszej aktualizacji `show version` było poprawne',
          causes: [
            'Przestarzały wpis `boot system flash:cat9k_iosxe.17.09.04a.SPA.bin` pozostał przed `packages.conf` w konfiguracji `BOOT`, a `install activate` przeładowało aktywną sesję w pamięci bez poprawienia `boot system` i zapisania konfiguracji przez administratora.'
          ],
          resolution: [
            'Uruchom `show boot` oraz `show run | include boot`, aby wykryć nieaktualne ścieżki rozruchowe `.bin`.',
            'Wykonaj `no boot system`, a następnie `boot system flash:packages.conf` i `no boot manual`, zapisz przez `write memory` i zaplanuj czysty restart w oknie serwisowym lub `install add ... activate commit`.'
          ]
        },
        {
          symptom: 'Na stosie Catalyst 9300 polecenie `install add` kończy się błędem braku miejsca na `flash-2:` nawet bezpośrednio po wykonaniu `install remove inactive`',
          causes: [
            'Osierocone pliki `.bin`, zrzuty awarii (`crashinfo:`) lub stare przechwyty Embedded Packet Capture `.pcap` zajmują pamięć na członku 2 poza bazą instalacji IOS-XE, więc `install remove inactive` je pomija.'
          ],
          resolution: [
            'Sprawdź `dir flash-2:` oraz `dir crashinfo-2:` (lub `dir crashinfo:`), aby wskazać duże pliki `.bin`, `.tar`, `.core` lub `.pcap` nienależące do bazy pakietów.',
            'Usuń zweryfikowane zbędne przechwyty/kopie za pomocą `delete /force flash-2:<filename>`, aż na każdym członku pozostanie co najmniej 1.6 GB wolnego miejsca, a potem ponów `install add`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `install remove inactive` potrafi czasem pozostawić członka stosu Catalyst 9300 z niewystarczającą ilością miejsca flash przed aktualizacją do IOS-XE 17.15?',
          a: '`install remove inactive` usuwa wyłącznie przestarzałe pliki `.pkg` oraz `.bin` zarejestrowane w inwentarzu instalacji IOS-XE (historia `packages.conf`). Nie usuwa ręcznie skopiowanych obrazów `.bin`, które nigdy nie zostały zainstalowane, archiwów core/crashinfo, dużych `tracelogs` ani zapomnianych plików Embedded Packet Capture `.pcap` na zapasowych członkach stosu (`flash-2:`, `flash-3:`). Przed stagingiem należy przejrzeć `dir flash-N:` na każdym członku i usunąć niezarządzane pliki.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego aktualizacja IOS-XE, która zwykle zajmuje 6 minut, przy przejściu między głównymi gałęziami wydań może nagle zająć ponad 15 minut z dodatkowym zimnym restartem?',
          a: 'Przeskoki między głównymi liniami IOS-XE często zawierają zaktualizowany firmware ROMMON/BIOS, CPLD, kontrolera PoE lub mikrokod UADP FPGA. Podczas restartu przełącznik sekwencyjnie programuje pamięć SPI flash i strumienie FPGA przed załadowaniem jądra IOS-XE — dokładając wielominutowe opóźnienia z ciemną lub powolną konsolą, a niekiedy wymuszając automatyczny drugi zimny cykl zasilania w celu aktywacji nowej logiki FPGA.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie zagrożenie operacyjne wiąże się z uruchomieniem `install remove inactive` natychmiast po `install commit` na końcu okna serwisowego?',
          a: 'O ile wykonanie `install remove inactive` przed `install add` bezpiecznie czyści stare pakiety, o tyle wywołanie go bezpośrednio po `install commit` kasuje poprzedni działający punkt wycofania `.pkg` z lokalnego flash. Jeśli 4 godziny później pod porannym obciążeniem produkcyjnym ujawni się subtelny błąd ruchu lub wyciek pamięci, tracisz szybki lokalny `install rollback` i musisz ponownie przesłać cały plik 1.2 GB `.bin` przez sieć lub USB.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego konwersja z trybu Bundle na tryb Install jest obowiązkowa nawet na tańszych przełącznikach dostępowych Catalyst 9200L, które nie wspierają ISSU ani xFSU?',
          a: 'Nawet bez ISSU i xFSU tryb Bundle ładuje cały monolityczny obraz `.bin` do DRAM, wydłuża czas restartu, blokuje łatanie bezpieczeństwa Software Maintenance Upgrade (SMU) dla biuletynów PSIRT oraz uniemożliwia działanie StackWise `software auto-upgrade`, gdy do stosu dołącza zapasowy egzemplarz RMA. Ustandaryzowanie 100% przełączników C9200/9300/9500 na trybie Install `packages.conf` utrzymuje jednolite narzędzia flash, łatanie SMU i szybsze podnoszenie po awarii.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt zmiennych rozruchowych, czyszczenie osieroconego Flash i walidacja trybu Install',
        objectives: [
          'Zweryfikować spójność trybu Install `packages.conf` na wszystkich członkach stosu.',
          'Przećwiczyć usuwanie przestarzałej zmiennej `.bin` i niezarządzanego zapełnienia flash przed stagingiem aktualizacji.'
        ],
        steps: [
          'Pobierz `show version`, `show boot` oraz `dir flash:` (plus `flash-2:` w stosie) w laboratorium CML Cat9kv lub na sprzęcie fizycznym.',
          'Sprawdź, czy żaden wpis `.bin` nie wyprzedza `packages.conf` i czy `MANUAL_BOOT` nie jest ustawione na `yes`.',
          'Wykonaj `install remove inactive`, a następnie ręcznie przejrzyj pozostałe pliki `.pcap` lub niezainstalowane `.bin`.',
          'Skonfiguruj `boot system flash:packages.conf` + `no boot manual`, zapisz konfigurację i potwierdź, że `show install summary` zgłasza stan `Committed`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. c9k-ops-platform-upgrade-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-platform-upgrade-matrix',
    {
      title: 'Чесна матриця методів оновлення Catalyst 9000 (Cold Install, xFSU та Stateful ISSU)',
      designBrief: 'Обирайте точний підтримуваний механізм оновлення IOS-XE для кожної моделі й топології Catalyst 9000, застосовуючи жорсткі перевірки сумісності та формуючи реалістичні очікування щодо простою замість ілюзії всюдисущої безшовності.',
      overview: 'Ніщо так не зриває корпоративні вікна обслуговування, як хибне припущення, що «Catalyst 9000 підтримує ISSU» на кожній моделі. Насправді Cisco суворо розмежовує можливості оновлення за апаратною архітектурою: Catalyst 9200/9200L та одиночні Catalyst 9500/9600 виконують холодне перезавантаження у режимі Install; Catalyst 9300/9300L/9300X підтримують Extended Fast Software Upgrade (`activate xfsu`, що вимагає проходження `show xfsu eligibility` та RSTP/MSTP); і лише двосупервізорні шасі C9400/C9600 або пари C9400/C9500/C9600 StackWise Virtual (SVL) підтримують Stateful ISSU — та навіть тоді IOS-XE не гарантує нульової втрати пакетів під час фізичних переходів PHY чи FPGA.',
      keyConcepts: [
        {
          term: 'Catalyst 9200 / 9200L / 9200CX — лише холодне перезавантаження Install',
          detail: 'Усі варіанти Catalyst 9200 мають єдину активну площину керування без апаратної підтримки xFSU чи SSO ISSU. Оновлення виконується через `install add file ... activate commit` і призводить до повної 4–8-хвилинної перерви data plane, PoE та control plane (і довше у разі оновлення прошивки PoE/ROMMON).'
        },
        {
          term: 'Catalyst 9300 / 9300L / 9300X — xFSU (`activate xfsu`, 17.8+)',
          detail: 'xFSU (`install add file ... activate xfsu commit` у IOS-XE 17.8.1+, що замінив застарілий `reloadfast`) утримує форвардинг data plane в ASIC UADP активним, поки control plane швидко перезавантажується (~10–30 с паузи control plane із коротким утриманням поточного трафіку). Вимагає режиму Install, ліцензії Network Essentials+ для одиночних або Network Advantage для StackWise, сумісного шляху FPGA/релізів і RSTP/MSTP у напрямку Root Bridge (`802.1D` STP блокує xFSU).'
        },
        {
          term: 'Dual-SUP C9400/C9600 та C9500/C9600 SVL — Stateful ISSU',
          detail: 'Системи з двома площинами керування виконують `install add file ...` -> `install activate issu` -> перевірку -> `install commit`. IOS-XE спершу оновлює резервний Supervisor або вузол SVL Standby, виконує Stateful Switchover (SSO `<200ms` перемикання control plane за активних NSF/Graceful Restart helpers), а потім оновлює колишній Active-вузол. Одиночні C9500/9600 з одним супервізором НЕ МОЖУТЬ виконувати ані ISSU, ані xFSU.'
        },
        {
          term: '`show xfsu eligibility` і пастка автоматичного відкату в холодний перезапуск',
          detail: 'Завжди запускайте `show xfsu eligibility` на етапі підготовки зміни, а не в ніч робіт. Застарілий 802.1D PVST+, несумісний перехід версій IOS-XE, необхідність оновлення FPGA/ROMMON або несинхронізовані члени стеку позначають комутатор як несумісний — через що `activate xfsu` переривається або падає в багатохвилинний холодний перезапуск.'
        },
        {
          term: 'Чесні межі форвардингу (чому нульова втрата пакетів ніколи не гарантується)',
          detail: 'Навіть коли перемикання SSO control plane в ISSU триває `<200ms` або UADP утримує таблиці просування під час xFSU, повторне узгодження фізичних трансиверів PHY, скидання мікрокоду ASIC, таймаути BFD, коливання LACP min-link та невивчені MAC/ARP-призначення все одно спричиняють короткі субсекундні або кількасекундні втрати пакетів. Ніколи не обіцяйте бізнесу абсолютно нульові втрати пакетів.'
        }
      ],
      architectureDetails: [
        'Узгодження протоколів і таймерів для xFSU та ISSU: перед запуском ISSU на C9500/9600 SVL або xFSU на C9300 переконайтеся, що сусіди OSPF/BGP підтримують NSF/Graceful Restart (`nsf` / `bgp graceful-restart`), і уникайте надто агресивних таймерів BFD 50ms x 3 на комутаторах без апаратного втримання echo/control під час рестарту control plane. Для xFSU перевірте глобально `spanning-tree mode rapid-pvst` або `mst`, щоб лавина 802.1D TCN не спровокувала відкат до холодного перезавантаження.',
        'Обмеження платформ і ліцензування: стек C9300 StackWise вимагає ліцензії **Network Advantage** для xFSU (одиночний C9300 підтримує xFSU з Network Essentials або Advantage). Пари C9500/9600 SVL вимагають **Network Advantage** та ідентичних апаратних PID. Перевірте точний перехід із вихідної до цільової версії в матриці сумісності ISSU/xFSU у Release Notes IOS-XE 17.15 — перестрибування двох великих LTS-гілок часто потребує двоетапного оновлення або холодного перезапуску через зміни FPGA/ядра.',
        'Передумови та попередження про операційний ризик: ніколи не погоджуйте очікуваний 30-секундний простой без попереднього збору `show xfsu eligibility` (C9300) або `show issu state detail` + `show redundancy` (`STANDBY HOT` підтверджено на C9400/C9500 SVL / C9600). Якщо один вузол SVL або Supervisor деградований, ISSU небезпечний і або перерветься, або спричинить повний збій майданчика.',
        'Детермінований відкат: використовуйте поетапні 3 кроки `install add` -> `install activate issu` (або стандартний `install activate auto-abort-timer <min>`) і перевірте суміжності й трафік до виконання `install commit`. Якщо ISSU зависає посеред переходу або сусіди падають після SSO, негайно виконайте `install abort issu` для повернення до попереднього зафіксованого образу.'
      ],
      cliTitles: [
        'Виконання оновлення IOS-XE 17.15 залежно від платформи (C9200 / C9300 xFSU / C9500 SVL ISSU)',
        'Попередні перевірки та діагностика перебігу ISSU / xFSU у реальному часі'
      ],
      expected: 'Simulated evidence: на C9300 команда `show xfsu eligibility` виводить `Eligiblity Status: Eligible` (`Install mode`, `Rapid-PVST/MSTP`, `Compatible upgrade path`); на C9500 SVL `show issu state detail` проходить `INIT -> STANDBY UPGRADE -> SWITCHOVER -> ACTIVE UPGRADE -> COMMITTED` із перемиканням control plane SSO `<200ms` та `STANDBY HOT` у `show redundancy`.',
      comparisonTable: {
        title: 'Чесна матриця методів оновлення Catalyst 9000 (IOS-XE 17.15)',
        headers: ['Платформа і топологія', 'Підтримуваний метод', 'Типовий вплив на трафік', 'Обовʼязкові умови / блокувальники'],
        rows: [
          ['C9200 / C9200L (одиночний або стек)', 'Лише холодний Install Reload', 'Повна перерва просування та PoE на 4–8 хв', 'Апаратно відсутня підтримка xFSU та ISSU'],
          ['C9300 / C9300L / 9300X (одиночний)', 'xFSU (`activate xfsu`)', 'Пауза control plane ~10–30 с; швидке утримання UADP', 'Network Essentials+, Install mode, RSTP/MSTP, сумісна FPGA'],
          ['C9300 / C9300L / 9300X (StackWise)', 'xFSU (`activate xfsu`)', 'Пауза control plane ~15–45 с; короткі мікровтрати', 'Обовʼязково Network Advantage, усі члени Ready, RSTP/MSTP'],
          ['Одиночний C9500 / 9500X / Single-SUP C9600', 'Лише холодний Install Reload', 'Повний простой на 5–10 хв', 'Єдина площина керування; не підтримує ані xFSU, ані ISSU'],
          ['Dual-SUP C9400 / C9600 та C9500/9600 SVL', 'Stateful ISSU (`activate issu`)', '<200ms перемикання SSO (без гарантії нульової втрати)', 'Справний `STANDBY HOT`, NSF/GR helpers, підтримуваний шлях ISSU']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Стек Catalyst 9300 StackWise відхиляє `install add ... activate xfsu` з помилкою сумісності STP попри глобально увімкнений Rapid-PVST',
          causes: [
            'Старіший нижчестоящий комутатор доступу або успадкований порт усе ще працює в режимі 802.1D STP (`spanning-tree mode pvst`) на активному лінку в напрямку Root Bridge, або новий транк не узгоджує швидкий Proposal-Agreement RSTP/MSTP.',
            'Або стек StackWise має ліцензію Network Essentials замість необхідної Network Advantage.'
          ],
          resolution: [
            'Перегляньте `show xfsu eligibility` та `show spanning-tree detail`, щоб точно визначити, який VLAN або сусідній порт працює у статусі 802.1D/non-rapid.',
            'Переведіть застарілі нижчестоящі комутатори на `rapid-pvst` або `mst`, перевірте наявність ліцензії `Network Advantage` на стеку C9300 (`show license summary`) і повторно підтвердьте `show xfsu eligibility` до відкриття вікна.'
          ]
        },
        {
          symptom: 'На парі Catalyst 9500 SVL команда `install activate issu` переривається до перемикання Standby або попереджає, що ISSU не підтримується для цільової 17.15.02',
          causes: [
            'Цільовий шлях оновлення перетинає непідтримуваний перехід FPGA/ROMMON/ядра, що вимагає холодного перезапуску, або стан BFD/SSO не відповідає `STANDBY HOT`.',
            'Або лінки SVL чи лінки Fast Hello DAD перебували в деградованому стані ще до початку робіт.'
          ],
          resolution: [
            'Перевірте `show redundancy` (`STANDBY HOT`), `show stackwise-virtual link` і звірте точну пару вихідної та цільової версій у матриці сумісності ISSU для IOS-XE 17.15.',
            'Якщо прямий ISSU через цей стрибок релізів не підтримується, виконайте задокументований двоетапний ISSU-перехід або заплануйте повноцінне вікно холодного Install-перезавантаження.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `802.1D` STP блокує xFSU на Catalyst 9300, тоді як Rapid-PVST+ і MSTP його дозволяють?',
          a: 'Застарілий 802.1D STP покладається на повільні 30–50-секундні таймери Listening/Learning і програмну обробку BPDU, що конфліктує з утриманням таблиць просування в UADP ASIC під час швидкого перезавантаження control plane в xFSU. Rapid-PVST+ і MSTP використовують детерміновані автомати станів Proposal/Agreement і швидкі ролі портів, дозволяючи комутатору оперативно ресинхронізувати Spanning Tree без петель або багатосекундних чорних дір трафіку.',
          difficulty: 'Principal'
        },
        {
          q: 'Керівник проєкту вважає, що одиночний автономний Catalyst 9500-48Y4C оновлюється без переривання трафіку, адже «C9500 підтримує ISSU». Як ви виправите це припущення?',
          a: 'ISSU потребує двох незалежних площин керування — або двох супервізорів у шасі C9400/C9600, або двох комутаторів, обʼєднаних через StackWise Virtual (SVL). Одиночний C9500 має лише одну площину керування й також не підтримує xFSU, тому його оновлення завжди викликає холодний Install-перезапуск на 5–10 хвилин. Навіть у парі C9500 SVL при Stateful ISSU (<200ms SSO) IOS-XE не гарантує нульової втрати пакетів на фізичних переходах PHY/ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому агресивні таймери BFD 50ms x 3 на аплайнках BGP/OSPF можуть порушити безперебійну збіжність під час перемикання ISSU на парі C9500 SVL?',
          a: 'Хоча SSO передає control plane швидше ніж за 200 мс, короткі паузи планувальника CPU або апаратне переприкріплення сесій BFD під час перемикання Supervisor чи перезапуску xFSU здатні перевищити вікно виявлення 150 мс (50ms x 3). Якщо сусіди не виконують коректний BFD Echo/offload або Graceful Restart / Nonstop Forwarding, BFD миттєво розриває суміжність і спричиняє повний перерахунок маршрутизації.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим відрізняється ліцензування xFSU на Catalyst 9300 між одиночним комутатором і стеком StackWise?',
          a: 'У IOS-XE 17.8 і новіших версіях Cisco дозволяє xFSU (`activate xfsu`) на одиночних комутаторах Catalyst 9300/9300L/9300X із ліцензіями Network Essentials або Network Advantage, тоді як стекові інсталяції Catalyst 9300 суворо вимагають ліцензії **Network Advantage** для всього стеку (поряд із режимом Install і проходженням перевірок топології/FPGA).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Попередня оцінка сумісності xFSU та готовності ISSU',
        objectives: [
          'Порівняти вивід `show xfsu eligibility` при роботі Rapid-PVST+ та застарілого PVST+.',
          'Задокументувати точні бюджети простою для C9200, C9300 xFSU, одиночного C9500 та C9500 SVL ISSU.'
        ],
        steps: [
          'На лабораторній топології Catalyst 9300/Cat9kv увімкніть `spanning-tree mode pvst` і виконайте `show xfsu eligibility` (зафіксуйте блокувальник STP).',
          'Перейдіть на `spanning-tree mode rapid-pvst` і повторно виконайте `show xfsu eligibility` разом із `show version | include Installation`.',
          'На двовузловій парі Cat9kv SVL перевірте готовність через `show redundancy` (`STANDBY HOT`) і `show issu state detail`.',
          'Складіть односторінкову матрицю рішень оновлення, зіставивши кожен апаратний рівень майданчика з Cold Install, xFSU або ISSU.'
        ]
      }
    },
    {
      title: 'Rzetelna macierz metod aktualizacji Catalyst 9000 (Cold Install, xFSU i Stateful ISSU)',
      designBrief: 'Dobieraj dokładny wspierany mechanizm aktualizacji IOS-XE do każdego modelu i topologii Catalyst 9000, egzekwując twarde kontrole kwalifikacji oraz realistyczne okna przestoju zamiast zakładania bezprzerwowej aktualizacji wszędzie.',
      overview: 'Nic nie wykoleja firmowych okien serwisowych szybciej niż założenie, że „Catalyst 9000 wspiera ISSU” na każdym modelu. W praktyce Cisco ściśle rozgranicza możliwości aktualizacji według architektury sprzętowej: Catalyst 9200/9200L oraz pojedyncze Catalyst 9500/9600 wykonują zimny restart w trybie Install; Catalyst 9300/9300L/9300X wspierają Extended Fast Software Upgrade (`activate xfsu`, pod warunkiem zaliczenia `show xfsu eligibility` oraz RSTP/MSTP); a wyłącznie obudowy Dual-Supervisor C9400/C9600 lub pary C9400/C9500/C9600 StackWise Virtual (SVL) realizują Stateful ISSU — i nawet wtedy IOS-XE nie gwarantuje zerowej utraty pakietów podczas przełączeń fizycznych PHY lub FPGA.',
      keyConcepts: [
        {
          term: 'Catalyst 9200 / 9200L / 9200CX — wyłącznie zimny restart Install',
          detail: 'Wszystkie warianty Catalyst 9200 posiadają jedną aktywną płaszczyznę sterowania bez sprzętowego wsparcia xFSU ani SSO ISSU. Aktualizacje używają `install add file ... activate commit` i powodują pełną 4–8-minutową przerwę płaszczyzny danych, PoE i sterowania (dłuższą przy aktualizacji firmware PoE/ROMMON).'
        },
        {
          term: 'Catalyst 9300 / 9300L / 9300X — xFSU (`activate xfsu`, 17.8+)',
          detail: 'xFSU (`install add file ... activate xfsu commit` od IOS-XE 17.8.1+, zastępujące wycofane `reloadfast`) podtrzymuje przekazywanie ruchu w ASIC UADP podczas szybkiego restartu płaszczyzny sterowania (~10–30 s przerwy control plane z krótkim utrzymaniem aktywnych przepływów). Wymaga trybu Install, licencji Network Essentials+ dla pojedynczego lub Network Advantage dla StackWise, zgodnej ścieżki FPGA/wydań oraz RSTP/MSTP w stronę Root Bridge (`802.1D` STP blokuje xFSU).'
        },
        {
          term: 'Dual-SUP C9400/C9600 oraz C9500/C9600 SVL — Stateful ISSU',
          detail: 'Systemy z podwójną płaszczyzną sterowania realizują `install add file ...` -> `install activate issu` -> weryfikację -> `install commit`. IOS-XE aktualizuje najpierw nadzorcę lub węzeł SVL Standby, wykonuje Stateful Switchover (SSO `<200ms` przełączenia control plane przy aktywnych pomocnikach NSF/Graceful Restart), a następnie aktualizuje dawny węzeł Active. Pojedyncze C9500/9600 z jednym nadzorcą NIE potrafią uruchomić ani ISSU, ani xFSU.'
        },
        {
          term: '`show xfsu eligibility` i pułapka automatycznego powrotu do zimnego restartu',
          detail: 'Zawsze uruchamiaj `show xfsu eligibility` podczas przygotowywania zmiany, a nie dopiero w nocy wdrożenia. Starszy 802.1D PVST+, niezgodny przeskok wersji IOS-XE, konieczność aktualizacji FPGA/ROMMON albo niesynchronizowani członkowie stosu oznaczają urządzenie jako niezakwalifikowane — powodując przerwanie `activate xfsu` lub spadek do wielominutowego zimnego restartu.'
        },
        {
          term: 'Rzetelne granice przekazywania (dlaczego zero utraconych pakietów nigdy nie jest gwarantowane)',
          detail: 'Nawet gdy przełączenie SSO control plane w ISSU trwa `<200ms` albo UADP podtrzymuje tablice przekazywania w trakcie xFSU, ponowna synchronizacja PHY transceiverów, resety mikrokodu ASIC, wygaśnięcia BFD, wahnięcia LACP min-link oraz nieznane wpisy MAC/ARP nadal wywołują krótkie subsekundowe lub kilkusekundowe straty pakietów. Nigdy nie obiecuj biznesowi absolutnie zerowej utraty pakietów.'
        }
      ],
      architectureDetails: [
        'Dopasowanie protokołów i timerów dla xFSU i ISSU: przed wykonaniem ISSU na C9500/9600 SVL lub xFSU na C9300 upewnij się, że sąsiedzi OSPF/BGP używają NSF/Graceful Restart (`nsf` / `bgp graceful-restart`) i unikaj nadmiernie agresywnych timerów BFD 50ms x 3 na urządzeniach bez odciążenia echo/control podczas restartu control plane. Dla xFSU potwierdź globalnie `spanning-tree mode rapid-pvst` lub `mst`, aby burza 802.1D TCN nie wymusiła zimnego restartu.',
        'Granice platformowe i licencyjne: stos C9300 StackWise wymaga licencji **Network Advantage** do xFSU (pojedynczy C9300 wspiera xFSU z Network Essentials lub Advantage). Pary C9500/9600 SVL wymagają **Network Advantage** oraz identycznych sprzętowych PID. Zweryfikuj dokładny przeskok wersji w macierzy zgodności ISSU/xFSU w Release Notes IOS-XE 17.15 — przeskok dwóch dużych gałęzi LTS często wymaga aktualizacji dwuetapowej lub zimnego restartu przez zmiany FPGA/jądra.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie planuj 30-sekundowego okna utrzymaniowego bez wcześniejszego zebrania `show xfsu eligibility` (C9300) lub `show issu state detail` + `show redundancy` (`STANDBY HOT` potwierdzone na C9400/C9500 SVL / C9600). Gdy jeden węzeł SVL lub Supervisor jest zdegradowany, ISSU jest niebezpieczne i zostanie przerwane albo wywoła pełną awarię lokalizacji.',
        'Deterministyczny rollback: stosuj etapową procedurę 3-krokową `install add` -> `install activate issu` (lub standardowe `install activate auto-abort-timer <min>`) i zweryfikuj sąsiedztwa oraz przekazywanie ruchu przed wpisaniem `install commit`. Jeśli ISSU zatrzyma się w połowie przejścia lub sąsiedzi spadną po SSO, natychmiast wykonaj `install abort issu`, aby wrócić do poprzedniego zatwierdzonego obrazu.'
      ],
      cliTitles: [
        'Wykonanie aktualizacji IOS-XE 17.15 zależne od platformy (C9200 / C9300 xFSU / C9500 SVL ISSU)',
        'Kontrola wstępna oraz diagnostyka postępu ISSU / xFSU na żywo'
      ],
      expected: 'Simulated evidence: na C9300 polecenie `show xfsu eligibility` zwraca `Eligiblity Status: Eligible` (`Install mode`, `Rapid-PVST/MSTP`, `Compatible upgrade path`); na C9500 SVL `show issu state detail` przechodzi `INIT -> STANDBY UPGRADE -> SWITCHOVER -> ACTIVE UPGRADE -> COMMITTED` z przełączeniem SSO `<200ms` i stanem `STANDBY HOT` w `show redundancy`.',
      comparisonTable: {
        title: 'Rzetelna macierz metod aktualizacji Catalyst 9000 (IOS-XE 17.15)',
        headers: ['Platforma i topologia', 'Wspierana metoda', 'Typowy wpływ na ruch', 'Obowiązkowe wymagania / blokery'],
        rows: [
          ['C9200 / C9200L (pojedynczy lub stos)', 'Wyłącznie zimny Install Reload', 'Pełna 4–8 min przerwa przekazywania i PoE', 'Brak sprzętowego wsparcia xFSU i ISSU'],
          ['C9300 / C9300L / 9300X (pojedynczy)', 'xFSU (`activate xfsu`)', '~10–30s pauzy control plane; szybkie podtrzymanie UADP', 'Network Essentials+, tryb Install, RSTP/MSTP, zgodne FPGA'],
          ['C9300 / C9300L / 9300X (StackWise)', 'xFSU (`activate xfsu`)', '~15–45s pauzy control plane; krótkie mikrostraty', 'Wymagane Network Advantage, wszyscy członkowie Ready, RSTP/MSTP'],
          ['Pojedynczy C9500 / 9500X / Single-SUP C9600', 'Wyłącznie zimny Install Reload', 'Pełny przestój 5–10 min', 'Pojedyncza płaszczyzna sterowania; brak xFSU i ISSU'],
          ['Dual-SUP C9400 / C9600 i C9500/9600 SVL', 'Stateful ISSU (`activate issu`)', '<200ms przełączenia SSO (brak gwarancji zera strat)', 'Zdrowe `STANDBY HOT`, NSF/GR helpers, wspierany przeskok ISSU']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Stos Catalyst 9300 StackWise odrzuca `install add ... activate xfsu` błędem kwalifikacji STP mimo włączonego globalnie Rapid-PVST',
          causes: [
            'Starszy przełącznik dostępowy poniżej lub port odziedziczony nadal działa w 802.1D STP (`spanning-tree mode pvst`) na łączu w stronę Root Bridge albo nowy trunk nie negocjuje szybkiego Proposal-Agreement RSTP/MSTP.',
            'Ewentualnie stos StackWise ma licencję Network Essentials zamiast wymaganej Network Advantage.'
          ],
          resolution: [
            'Sprawdź `show xfsu eligibility` oraz `show spanning-tree detail`, aby wskazać dokładny VLAN lub port sąsiedni zgłaszający status 802.1D/non-rapid.',
            'Przełącz starsze przełączniki dostępowe na `rapid-pvst` lub `mst`, zweryfikuj licencję `Network Advantage` na stosie C9300 (`show license summary`) i ponownie potwierdź `show xfsu eligibility` przed oknem.'
          ]
        },
        {
          symptom: 'Na parze Catalyst 9500 SVL polecenie `install activate issu` przerywa przed przełączeniem Standby lub ostrzega, że ISSU nie jest wspierane do docelowej 17.15.02',
          causes: [
            'Docelowa ścieżka aktualizacji przechodzi przez niewspieraną zmianę FPGA/ROMMON/jądra wymagającą zimnego restartu albo stan BFD/SSO to nie `STANDBY HOT`.',
            'Łącza SVL lub Fast Hello DAD uległy degradacji jeszcze przed pracami.'
          ],
          resolution: [
            'Sprawdź `show redundancy` (`STANDBY HOT`), `show stackwise-virtual link` i zweryfikuj dokładną wersję źródłową oraz docelową w macierzy zgodności ISSU dla IOS-XE 17.15.',
            'Jeśli bezpośrednie ISSU dla tego przeskoku nie jest wspierane, wykonaj udokumentowane dwuetapowe ISSU albo zaplanuj pełne okno zimnego przeładowania Install.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `802.1D` STP blokuje xFSU na Catalyst 9300, podczas gdy Rapid-PVST+ i MSTP na nie zezwalają?',
          a: 'Przestarzały 802.1D STP polega na powolnych 30–50-sekundowych timerach Listening/Learning i programowym przetwarzaniu BPDU, co kłóci się z utrzymywaniem płaszczyzny przekazywania UADP ASIC podczas szybkiego restartu control plane w xFSU. Rapid-PVST+ i MSTP stosują deterministyczne maszyny stanów Proposal/Agreement i szybkie role portów, pozwalając przełącznikowi błyskawicznie zresynchronizować drzewo rozpinające bez pętli czy wielosekundowych czarnych dziur.',
          difficulty: 'Principal'
        },
        {
          q: 'Kierownik projektu zakłada, że pojedynczy wolnostojący Catalyst 9500-48Y4C zaktualizuje się bez przerwania ruchu, bo „C9500 wspiera ISSU”. Jak skorygujesz to założenie?',
          a: 'ISSU wymaga dwóch niezależnych płaszczyzn sterowania — albo dwóch nadzorców w obudowie C9400/C9600, albo dwóch przełączników spiętych przez StackWise Virtual (SVL). Pojedynczy C9500 ma tylko jedną płaszczyznę sterowania i nie obsługuje też xFSU, dlatego jego aktualizacja zawsze powoduje zimny restart w trybie Install trwający 5–10 minut. Nawet na parze C9500 SVL przy Stateful ISSU (<200ms SSO) IOS-XE nie gwarantuje zerowej utraty pakietów przy przejściach PHY/ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego włączenie agresywnych timerów BFD 50ms x 3 na uplinkach BGP/OSPF może zepsuć płynną konwergencję podczas przełączenia ISSU na parze C9500 SVL?',
          a: 'Mimo że SSO przekazuje płaszczyznę sterowania w mniej niż 200 ms, krótkie wstrzymania planisty CPU lub ponowne zakotwiczenie sprzętowych sesji BFD podczas przełączenia nadzorcy czy restartu xFSU mogą przekroczyć okno detekcji 150 ms (50ms x 3). Jeśli sąsiedzi nie realizują poprawnie BFD Echo/offload lub Graceful Restart / Nonstop Forwarding, BFD natychmiast zrywa sąsiedztwo i wymusza pełną rekonwergencję routingu.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak różni się licencjonowanie xFSU na Catalyst 9300 między pojedynczym przełącznikiem a stosem StackWise?',
          a: 'Od wersji IOS-XE 17.8 Cisco zezwala na xFSU (`activate xfsu`) na pojedynczych przełącznikach Catalyst 9300/9300L/9300X zarówno z licencją Network Essentials, jak i Network Advantage, podczas gdy wdrożenia stosowe Catalyst 9300 StackWise rygorystycznie wymagają licencji **Network Advantage** w całym stosie (obok trybu Install oraz spełnionych kontroli topologii i FPGA).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ocena kwalifikacji xFSU oraz gotowości ISSU przed wdrożeniem',
        objectives: [
          'Porównać wynik `show xfsu eligibility` w trybie Rapid-PVST+ względem starego PVST+.',
          'Udokumentować dokładne budżety przestojów dla C9200, C9300 xFSU, pojedynczego C9500 oraz C9500 SVL ISSU.'
        ],
        steps: [
          'W laboratoryjnej topologii Catalyst 9300/Cat9kv ustaw `spanning-tree mode pvst` i uruchom `show xfsu eligibility` (zaobserwuj bloker STP).',
          'Przełącz na `spanning-tree mode rapid-pvst` i ponownie uruchom `show xfsu eligibility` wraz z `show version | include Installation`.',
          'Na dwuwęzłowej parze Cat9kv SVL zweryfikuj gotowość przez `show redundancy` (`STANDBY HOT`) oraz `show issu state detail`.',
          'Przygotuj jednostronicową kartę decyzji aktualizacji przypisującą każdą warstwę sprzętu w lokalizacji do Cold Install, xFSU lub ISSU.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. c9k-ops-smu-rollback-abort
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-smu-rollback-abort',
    {
      title: 'Гаряче патчування SMU, поетапна активація та дисципліна авто-відкату',
      designBrief: 'Розгортайте точкові пакети безпеки PSIRT Software Maintenance Upgrades (SMU) та поетапні базові оновлення, захищені таймерами авто-відкату, командами `install rollback`, `install abort` і `configure replace ... revert trigger timer`.',
      overview: 'Коли виходить терміновий бюлетень безпеки Cisco PSIRT для 2 000 комутаторів, чекати місяцями на повторну кваліфікацію нового повного релізу IOS-XE неприпустимо — водночас відправка однокрокової команди `activate commit` на віддалені філії через WAN без автоматичної страховки ризикує залишити майданчики без звʼязку. Пакети IOS-XE Software Maintenance Upgrades (SMU) вносять хірургічні виправлення помилок і CVE через `.smu.bin`, а поетапний трикроковий процес `add -> activate -> verify -> commit` у поєднанні з таймерами авто-відкату та таймерами повернення `configure replace` автоматично рятує інженера у разі втрати доступу керування.',
      keyConcepts: [
        {
          term: 'Гарячі (без перезавантаження) проти холодних (із перезавантаженням) SMU',
          detail: 'Гарячий SMU (non-reload) патчить окремі демони або бібліотеки простору користувача безпосередньо в памʼяті без перезапуску комутатора (`install add` -> `install activate` -> `install commit`), тоді як холодний SMU змінює ядро, драйвер ASIC або спільні базові підсистеми та змушує виконати перезавантаження (або ISSU, де підтримується). Завжди перевіряйте README пакета SMU або метадані `show install package`, перш ніж обіцяти виконання без перезапуску.'
        },
        {
          term: 'Привʼязка SMU до базової версії та правила заміщення',
          detail: 'Кожен пакет `.smu.bin` компілюється суворо під точну базову версію та номер збірки IOS-XE (наприклад, `17.15.02`). Спроба встановити SMU від `17.15.01` на `17.15.02` не пройде перевірку активації, а оновлення до новішого повного базового релізу IOS-XE знімає попередні базово-залежні SMU, якщо виправлення вже інтегровано або випущено новий SMU.'
        },
        {
          term: 'Поетапний 3-кроковий Install (`add` -> `activate` -> `commit`) і таймер авто-відкату',
          detail: 'Розділення `install add file ...`, `install activate auto-abort-timer <minutes>` та `install commit` переводить комутатор у стан `Activated & Uncommitted` (`U`) з активним зворотним відліком. Якщо непередбачене блокування SSH, збій маршрутизації або розрив WAN заважає інженеру підтвердити `install commit`, IOS-XE автоматично перериває процес і повертається до попереднього зафіксованого пакета/образу.'
        },
        {
          term: 'Атомарні шляхи відкату: `install abort` проти `install rollback to id/base`',
          detail: 'Поки стан залишається незафіксованим (`U`), команда `install abort` (або `install abort issu` під час ISSU) зупиняє активацію та повертає попередню зафіксовану базу. Після виконання `install commit` — за умови, що попередні пакети не знищила `install remove inactive` — `install rollback to id <id>` або `install rollback to base` чисто повертає систему до збереженої точки зі списку `show install rollback`.'
        },
        {
          term: 'Супутній відкат конфігурації (`configure replace ... revert trigger timer`)',
          detail: 'Для ризикованих змін ACL, VRF або BGP, що виконуються поряд із кампаніями прошивок, `configure replace flash:baseline.cfg revert trigger timer <minutes>` готує повну атомарну заміну за diff, яка автоматично відкочується без введення `configure confirm` — усуваючи помилки часткових скриптів `no ...` та блокування SSH.'
        }
      ],
      architectureDetails: [
        'Дисципліна поетапного процесу у віддалених філіях: на віддалених обʼєктах за WAN-каналами без надійної стільникової консолі OOB ніколи не запускайте однорядковий `install add ... activate commit`. Завчасно виконайте `install add`, ініціюйте `install activate auto-abort-timer 30` (заклавши достатньо часу на перезавантаження + збіжність OSPF/BGP/SD-WAN та перевірку, зазвичай 20–45 хвилин), перевірте SSH і трафік, і лише потім вводьте `install commit`.',
        'Межі платформи й таймерів: коли SMU або базовий образ перебуває у стані `U`, команда `install auto-abort-timer stop` може вимкнути таймер авто-відкату для тривалої перевірки — робіть це ЛИШЕ за наявності підтвердженої консолі OOB, інакше ви знімаєте автоматичну страховку. Памʼятайте також, що холодні SMU і повний базовий відкат через `install rollback` потребують перезавантаження комутатора для зміни активних бінарних файлів.',
        'Передумови та попередження про операційний ризик: до застосування SMU перевірте режим Install (`packages.conf`), звірте контрольні суми SHA-512 (`verify /sha512 flash:<smu>`), вивчіть вимоги й заміщення SMU в бюлетені Cisco Software Download та переконайтеся, що налаштовано `archive` (`archive` -> `path flash:archive`) перед запуском таймерів повернення `configure replace` (журналювання `archive` є обовʼязковою вимогою для `configure replace`).',
        'Детермінований відкат: зафіксуйте ідентифікатори `show install summary` і `show install rollback` перед змінами та збережіть `copy running-config flash:baseline.cfg`. У незафіксованому стані (`U`) виконайте `install abort` (або дочекайтеся завершення `auto-abort-timer`). Після фіксації виконайте `install rollback to id <prior_id>` (або `to base`), перевірте `show install summary` і повторно протестуйте доступність площини керування.'
      ],
      cliTitles: [
        'Поетапна активація гарячого / холодного SMU із таймером авто-відкату та перевіркою',
        'Налаштування Archive та аварійний захист атомарного відкату конфігурації за таймером'
      ],
      expected: 'Simulated evidence: `show install summary` переводить запис SMU зі стану `A` (`Added`) -> `U` (`Activated & Uncommitted`, таймер авто-відкату рахує вниз) -> `C` (`Committed` після `install commit`), а `configure replace ... revert trigger timer 5` фіксує `%ARCHIVE_DIFF-5-ROLLBACK_CONFIRMED` після `configure confirm` (або відкочується автоматично на T+5:00 при втраті SSH).',
      comparisonTable: {
        title: 'Механізми відкату програмного забезпечення та конфігурації в IOS-XE',
        headers: ['Механізм', 'Охоплення', 'Умова спрацювання', 'Чи потрібне перезавантаження?'],
        rows: [
          ['`install activate auto-abort-timer`', 'SMU або повний образ IOS-XE', 'Спрацьовує автоматично, якщо не введено `install commit`', 'Так для Cold SMU/бази; Ні для Hot SMU'],
          ['`install abort` / `install abort issu`', 'Незафіксована активація (`U`)', 'Явне скасування до `install commit`', 'Так (крім скасування Hot SMU)'],
          ['`install rollback to id <n>` / `to base`', 'Зафіксований стан (`C`)', 'Повернення до збереженої локальної точки після commit', 'Так (якщо не відкочується Hot SMU)'],
          ['`configure replace ... revert trigger timer`', 'Поточна конфігурація (running-config)', 'Автоматично повертає повний diff, якщо пропущено `configure confirm`', 'Ні (атомарне застосування diff на льоту)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виконання `configure replace flash:baseline.cfg revert trigger timer 5` одразу відхиляється помилкою `%Config Rollback requires archive configuration`',
          causes: [
            'Глобально не увімкнено журналювання IOS-XE `archive` (`archive` -> `path flash:...`), через що підсистема відкату не може будувати різницю конфігурацій.',
            'Або файл `flash:baseline.cfg` містить непідтримувані рядки синтаксису чи інтерфейсні блокування.'
          ],
          resolution: [
            'Налаштуйте `archive` з `path flash:cfg-archive` перед запуском `configure replace` та спершу перевірте синтаксис через `configure replace flash:baseline.cfg list`.',
            'Переконайтеся, що `copy running-config flash:baseline.cfg` знято на точно тій самій версії IOS-XE та конфігурації слотів шасі.'
          ]
        },
        {
          symptom: 'Інженер запускає `install activate ... auto-abort-timer 15` на великому 6-елементному стеку C9300, і стек несподівано відкочується саме тоді, коли приєднуються члени 5 і 6',
          causes: [
            'Перезавантаження 6-елементного стеку разом з ініціалізацією PoE/FPGA і збіжністю маршрутизації перевищило занадто малий поріг 15-хвилинного `auto-abort-timer` ще до введення `install commit`.'
          ],
          resolution: [
            'Розраховуйте `auto-abort-timer` на основі виміряного часу старту стеку плюс 15 хвилин запасу (зазвичай `30–45` хвилин для великих стеків чи повільних WAN-майданчиків).',
            'Ніколи не задавайте 10-хвилинний таймер авто-відкату для холодного перезавантаження, де підняття VTY/SSH триває 8–12 хвилин.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим внутрішньо відрізняється гарячий (Hot) SMU без перезавантаження від холодного (Cold) SMU і чому не можна припускати відсутність ребута без читання Release Notes?',
          a: 'Гарячий SMU динамічно патчить конкретний демон або бібліотеку простору користувача в памʼяті без перезавантаження комутатора, тоді як холодний SMU зачіпає модулі ядра Linux, спільні базові бібліотеки або драйвери UADP ASIC, що вимагають повного перезавантаження площини керування/обладнання. Хибне припущення, що холодний PSIRT SMU не перезавантажує пристрій, спричиняє раптовий 5–10-хвилинний виробничий простой у момент `install activate`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому встановлення `auto-abort-timer 10` під час оновлення багатоелементного стеку Catalyst 9300 може призвести до подвійного простою?',
          a: 'Повне перезавантаження 8-елементного стеку Catalyst 9300 — особливо за одночасного оновлення мікрокоду ROMMON або PoE — легко триває 9–13 хвилин, перш ніж запрацює SSH/TACACS+. Якщо таймер авто-відкату встановлено на 10 хвилин, він може спрацювати саме в момент завершення завантаження стеку, спричинивши друге негайне перезавантаження з відкатом саме тоді, коли користувачі чекають відновлення звʼязку.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли інженер має застосовувати `install rollback to id <id>`, а коли `install abort`?',
          a: 'Застосовуйте `install abort` (або `install abort issu`) виключно під час поетапного вікна перевірки `Activated & Uncommitted` (`U`) до виконання `install commit`. Після того як `install commit` вже виконано — і за умови, що `install remove inactive` не видалила попередні контрольні пакети — використовуйте `install rollback to id <id>` (за виводом `show install rollback`) або `install rollback to base` для чистого повернення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `configure replace flash:baseline.cfg revert trigger timer 5` значно безпечніше, ніж ручний скрипт `no ...` для відкату змін BGP чи ACL?',
          a: 'Ручні скрипти `no ...` часто залишають неявні значення за замовчуванням, зупиняються посеред виконання через залежні привʼязки (наприклад, видалення ACL, що досі прикріплений до VTY чи route-map) і взагалі не виконуються при обриві сесії SSH. `configure replace` обчислює і застосовує точний атомарний diff до базового знімка, а `revert trigger timer` працює автономно на самому комутаторі без активного SSH-зʼєднання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Порятунок через поетапний `auto-abort-timer` і тренування відкату `configure replace`',
        objectives: [
          'Продемонструвати автоматичне повернення конфігурації за допомогою `configure replace ... revert trigger timer`.',
          'Відпрацювати переходи станів `install add` -> `install activate` -> `show install rollback` -> `install commit`.'
        ],
        steps: [
          'Налаштуйте `archive` з `path flash:cfg-archive` і збережіть `copy running-config flash:baseline.cfg`.',
          'Створіть кандидатську конфігурацію, що навмисно блокує SSH керування на VTY (`access-class`), застосуйте через `configure replace flash:candidate.cfg force revert trigger timer 2` та переконайтеся, що SSH зникає й автоматично відновлюється через 2 хвилини.',
          'Підготуйте SMU або лабораторний `.bin` у режимі Install через `install add` і `install activate ... auto-abort-timer 30` (проконтролюйте стан `U` у `show install summary`).',
          'Перевірте контрольні точки у `show install rollback` і завершіть життєвий цикл командою `install commit`.'
        ]
      }
    },
    {
      title: 'Łatanie SMU na gorąco, etapowa aktywacja i dyscyplina auto-wycofania',
      designBrief: 'Wdrażaj punktowe łaty bezpieczeństwa PSIRT Software Maintenance Upgrades (SMU) oraz etapowe aktualizacje bazowe zabezpieczone timerami auto-abort, `install rollback`, `install abort` oraz `configure replace ... revert trigger timer`.',
      overview: 'Gdy pojawia się pilny biuletyn bezpieczeństwa Cisco PSIRT obejmujący 2 000 przełączników, wielomiesięczne oczekiwanie na ponowną kwalifikację nowej pełnej wersji IOS-XE jest nie do przyjęcia — a wysłanie jednoetapowego polecenia `activate commit` na zdalne łącza WAN bez automatycznej siatki bezpieczeństwa grozi odcięciem oddziałów. Pakiety IOS-XE Software Maintenance Upgrades (SMU) dostarczają chirurgiczne poprawki błędów i CVE w plikach `.smu.bin`, natomiast etapowa procedura 3-krokowa `add -> activate -> verify -> commit` wsparta timerami auto-abort oraz timerem przywracania `configure replace` automatycznie ratuje inżyniera w razie utraty dostępu zarządzającego.',
      keyConcepts: [
        {
          term: 'SMU typu Hot (bez restartu) kontra Cold (z restartem)',
          detail: 'Gorące SMU (Hot / non-reload) łata konkretne demony lub biblioteki przestrzeni użytkownika bezpośrednio w pamięci bez restartu przełącznika (`install add` -> `install activate` -> `install commit`), natomiast zimne SMU (Cold) modyfikuje jądro, sterownik ASIC lub współdzielone podsystemy rdzeniowe i wymusza restart (lub ISSU tam, gdzie jest wspierane). Zawsze sprawdź plik README SMU lub metadane `show install package` przed obiecywaniem wykonania bez restartu.'
        },
        {
          term: 'Powiązanie SMU z wersją bazową i reguły zastępowania (supersession)',
          detail: 'Każdy pakiet `.smu.bin` jest kompilowany ściśle dla konkretnego wydania bazowego i ciągu kompilacji IOS-XE (np. `17.15.02`). Instalacja SMU z `17.15.01` na `17.15.02` nie przejdzie walidacji aktywacji, a aktualizacja do nowszego pełnego wydania IOS-XE usuwa wcześniejsze SMU powiązane z bazą, chyba że poprawka weszła już do nowego wydania lub wydano nowe SMU.'
        },
        {
          term: 'Etapowy 3-krokowy Install (`add` -> `activate` -> `commit`) i timer auto-abort',
          detail: 'Rozdzielenie `install add file ...`, `install activate auto-abort-timer <minutes>` oraz `install commit` umieszcza przełącznik w stanie `Activated & Uncommitted` (`U`) z aktywnym odliczaniem. Jeśli niespodziewana blokada SSH, awaria routingu lub zerwanie łącza WAN uniemożliwi inżynierowi wpisanie `install commit`, IOS-XE samoczynnie przerywa operację i wraca do poprzedniego zatwierdzonego pakietu/obrazu.'
        },
        {
          term: 'Atomowe ścieżki rollbacku: `install abort` kontra `install rollback to id/base`',
          detail: 'Dopóki stan pozostaje niezatwierdzony (`U`), `install abort` (lub `install abort issu` w trakcie ISSU) zatrzymuje aktywację i wraca do wcześniejszej zatwierdzonej bazy. Po wykonaniu `install commit` — o ile wcześniejszych pakietów nie usunięto przez `install remove inactive` — polecenie `install rollback to id <id>` lub `install rollback to base` czysto przywraca zapisany punkt kontrolny widoczny w `show install rollback`.'
        },
        {
          term: 'Towarzyszący rollback konfiguracji (`configure replace ... revert trigger timer`)',
          detail: 'Przy ryzykownych zmianach ACL, VRF lub BGP wykonywanych równolegle z kampaniami firmware polecenie `configure replace flash:baseline.cfg revert trigger timer <minutes>` przygotowuje pełną atomową podmianę różnicową, która cofa się automatycznie bez wpisania `configure confirm` — eliminując błędy częściowych skryptów `no ...` i odcięcia SSH.'
        }
      ],
      architectureDetails: [
        'Dyscyplina procedury etapowej w zdalnych lokalizacjach: w zdalnych oddziałach za łączami WAN bez niezawodnego dostępu konsoli komórkowej OOB nigdy nie wykonuj jednopoleceniowego `install add ... activate commit`. Wcześniej przeprowadź `install add`, uruchom `install activate auto-abort-timer 30` (zapewniając zapas na rozruch + zbieżność OSPF/BGP/SD-WAN oraz testy, zwykle 20–45 minut), zweryfikuj SSH i przekazywanie ruchu, a dopiero potem wykonaj `install commit`.',
        'Ograniczenia platform i timerów: gdy SMU lub obraz bazowy jest w stanie niezatwierdzonym (`U`), `install auto-abort-timer stop` potrafi zatrzymać timer auto-abort dla dłuższego wygrzewania — rób to WYŁĄCZNIE po potwierdzeniu dostępu konsolowego out-of-band, inaczej zdejmujesz automatyczną linię ratunkową. Pamiętaj też, że Cold SMU oraz pełny rollback bazowy przez `install rollback` wymagają restartu przełącznika do podmiany aktywnych binariów.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed nałożeniem SMU potwierdź tryb Install (`packages.conf`), sprawdź sumy kontrolne SHA-512 (`verify /sha512 flash:<smu>`), zweryfikuj wymagania wstępne/zastępowanie SMU w biuletynie Cisco Software Download oraz upewnij się, że skonfigurowano `archive` (`archive` -> `path flash:archive`) przy użyciu timerów `configure replace` (rejestrowanie `archive` jest obowiązkowe dla `configure replace`).',
        'Deterministyczny rollback: zapisz identyfikatory `show install summary` i `show install rollback` przed zmianą oraz wykonaj zrzut `copy running-config flash:baseline.cfg`. W oknie niezatwierdzonym (`U`) użyj `install abort` (lub poczekaj na wygaśnięcie `auto-abort-timer`). Po zatwierdzeniu wykonaj `install rollback to id <prior_id>` (albo `to base`), zweryfikuj `show install summary` i ponownie przetestuj osiągalność płaszczyzny sterowania.'
      ],
      cliTitles: [
        'Etapowa aktywacja Hot / Cold SMU z timerem auto-abort i weryfikacją',
        'Konfiguracja Archive oraz ratunkowy atomowy rollback konfiguracji na timerze'
      ],
      expected: 'Simulated evidence: `show install summary` przeprowadza wpis SMU ze stanu `A` (`Added`) -> `U` (`Activated & Uncommitted` z odliczającym timerem auto-abort) -> `C` (`Committed` po `install commit`), natomiast `configure replace ... revert trigger timer 5` rejestruje `%ARCHIVE_DIFF-5-ROLLBACK_CONFIRMED` po `configure confirm` (lub cofa zmiany samoczynnie w T+5:00 przy blokadzie SSH).',
      comparisonTable: {
        title: 'Mechanizmy wycofywania oprogramowania i konfiguracji w IOS-XE',
        headers: ['Mechanizm', 'Zakres', 'Warunek wyzwolenia', 'Czy wymaga restartu?'],
        rows: [
          ['`install activate auto-abort-timer`', 'SMU lub pełny obraz IOS-XE', 'Wygasa automatycznie przy braku `install commit`', 'Tak dla Cold SMU/bazy; Nie dla Hot SMU'],
          ['`install abort` / `install abort issu`', 'Niezaatwierdzona aktywacja (`U`)', 'Jawne przerwanie przed `install commit`', 'Tak (poza przerwaniem Hot SMU)'],
          ['`install rollback to id <n>` / `to base`', 'Zatwierdzony stan instalacji (`C`)', 'Powrót do zachowanego lokalnego punktu po commit', 'Tak (chyba że cofane jest Hot SMU)'],
          ['`configure replace ... revert trigger timer`', 'Konfiguracja bieżąca (running-config)', 'Automatycznie cofa pełny diff bez `configure confirm`', 'Nie (atomowy diff w pamięci na bieżąco)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wykonanie `configure replace flash:baseline.cfg revert trigger timer 5` natychmiast zwraca błąd `%Config Rollback requires archive configuration`',
          causes: [
            'Globalnie w IOS-XE nie włączono logowania `archive` (`archive` -> `path flash:...`), co uniemożliwia podsystemowi rollbacku generowanie różnic konfiguracji.',
            'Ewentualnie plik `flash:baseline.cfg` zawiera niewspierane linie składniowe lub blokady konkretnych interfejsów.'
          ],
          resolution: [
            'Skonfiguruj `archive` ze ścieżką `path flash:cfg-archive` przed uruchomieniem `configure replace`, a następnie zweryfikuj składnię przez `configure replace flash:baseline.cfg list`.',
            'Upewnij się, że plik `copy running-config flash:baseline.cfg` powstał dokładnie na tej samej wersji IOS-XE oraz układzie slotów obudowy.'
          ]
        },
        {
          symptom: 'Inżynier uruchamia `install activate ... auto-abort-timer 15` na dużym 6-członowym stosie C9300, a stos niespodziewanie cofa aktualizację dokładnie wtedy, gdy dołączają członkowie 5 i 6',
          causes: [
            'Restart 6-członowego stosu wraz z inicjalizacją PoE/FPGA oraz konwergencją routingu przekroczył zbyt krótki próg 15-minutowego `auto-abort-timer`, zanim wydano `install commit`.'
          ],
          resolution: [
            'Dobieraj `auto-abort-timer` jako zmierzony czas startu stosu plus 15 minut marginesu bezpieczeństwa (zwykle `30–45` minut dla dużych stosów lub wolnych lokalizacji WAN).',
            'Nigdy nie ustawiaj 10-minutowego timera auto-abort dla zimnego restartu, gdzie samo podniesienie VTY/SSH zajmuje 8–12 minut.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym wewnętrznie różni się SMU bez restartu (Hot) od Cold SMU i dlaczego nigdy nie wolno zakładać braku restartu bez przeczytania dokumentacji wydania?',
          a: 'Hot SMU (bez restartu) dynamicznie łata konkretnego demona lub bibliotekę przestrzeni użytkownika w pamięci bez przeładowania przełącznika, natomiast Cold SMU dotyka modułów jądra Linux, współdzielonych bibliotek bazowych lub sterowników UADP ASIC wymagających pełnego restartu płaszczyzny sterowania i sprzętu. Założenie, że Cold PSIRT SMU działa bez restartu, powoduje nagły 5–10-minutowy przestój produkcji w chwili wpisania `install activate`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ustawienie `auto-abort-timer 10` podczas aktualizacji wieloczłonowego stosu Catalyst 9300 potrafi wywołać niezamierzony podwójny przestój?',
          a: 'Pełny restart 8-członowego stosu Catalyst 9300 — zwłaszcza gdy aktualizuje się także mikrokod ROMMON lub PoE — może bez trudu zająć 9–13 minut zanim SSH/TACACS+ zacznie odpowiadać. Jeśli timer auto-abort ma 10 minut, może wygasnąć dokładnie w chwili kończenia rozruchu stosu, wymuszając drugi natychmiastowy restart z wycofaniem w momencie, gdy użytkownicy oczekują powrotu łączności.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy inżynier powinien zastosować `install rollback to id <id>`, a kiedy `install abort`?',
          a: 'Używaj `install abort` (lub `install abort issu`) wyłącznie w etapowym oknie weryfikacji `Activated & Uncommitted` (`U`) przed wywołaniem `install commit`. Gdy `install commit` zostało już wykonane — i o ile `install remove inactive` nie skasowało poprzednich pakietów kontrolnych — zastosuj `install rollback to id <id>` (na podstawie `show install rollback`) albo `install rollback to base`, aby czysto przywrócić poprzednią wersję.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `configure replace flash:baseline.cfg revert trigger timer 5` jest znacznie bezpieczniejsze niż pisanie ręcznego skryptu cofającego `no ...` dla zmian BGP lub ACL?',
          a: 'Ręczne skrypty `no ...` często pozostawiają ukryte wartości domyślne, wywracają się w połowie przez zależne odwołania (np. próba usunięcia ACL nadal podpiętej pod VTY lub route-map) i nie wykonają się po zerwaniu sesji SSH w trakcie zmiany. `configure replace` wylicza i nakłada dokładny atomowy diff względem pliku bazowego, a `revert trigger timer` działa lokalnie na przełączniku bez potrzeby utrzymania aktywnego połączenia SSH.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ratunek etapowym `auto-abort-timer` oraz ćwiczenie rollbacku `configure replace`',
        objectives: [
          'Zademonstrować automatyczne wycofanie konfiguracji przy pomocy `configure replace ... revert trigger timer`.',
          'Przećwiczyć przejścia stanów `install add` -> `install activate` -> `show install rollback` -> `install commit`.'
        ],
        steps: [
          'Skonfiguruj `archive` z `path flash:cfg-archive` i zapisz `copy running-config flash:baseline.cfg`.',
          'Utwórz konfigurację kandydującą celowo blokującą zarządzanie SSH na VTY (`access-class`), nałóż ją przez `configure replace flash:candidate.cfg force revert trigger timer 2` i sprawdź zerwanie SSH oraz samoczynne odzyskanie po 2 minutach.',
          'Przygotuj SMU lub laboratoryjny `.bin` w trybie Install przez `install add` oraz `install activate ... auto-abort-timer 30` (zaobserwuj stan `U` w `show install summary`).',
          'Sprawdź punkty kontrolne `show install rollback` i zamknij cykl poleceniem `install commit`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. c9k-ops-rommon-boot-rma-recovery
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-rommon-boot-rma-recovery',
    {
      title: 'Відновлення через ROMMON, блокування циклічних збоїв, втрата конфігурації та польовий RMA-процес',
      designBrief: 'Відновлюйте комутатори Catalyst 9000, що застрягли в режимі `switch:` ROMMON після блокування автозавантаження при циклічних збоях або пошкодження flash, безпечно виконуйте відновлення пароля без залишення активного `SWITCH_IGNORE_STARTUP_CFG=1` та завчасно готуйте підмінні шасі RMA.',
      overview: 'Коли комутатор IOS-XE багаторазово падає, втрачає `packages.conf` або адміністратори втрачають доступ під час інциденту, відновлення відбувається через серійну консоль у запрошенні `switch:` ROMMON, а не по SSH. Знання того, чому Catalyst 9000 автоматично вимикає автозавантаження після 5 збоїв за 15 хвилин, як швидко відновити образ 1.2 GB з `usbflash0:` проти TFTP через `mgmt`, як скинути `SWITCH_IGNORE_STARTUP_CFG=1` до збереження конфігурації та як попередньо підготувати RMA-резерви з точними PID, ліцензіями та перенесенням Smart Licensing, рятує від багатогодинних польових простоїв.',
      keyConcepts: [
        {
          term: 'Захист від циклу збоїв (5 аварій за 15 хвилин -> `switch:` ROMMON)',
          detail: 'Механізм Catalyst 9000 Boot Integrity відстежує несподівані аварійні перезавантаження. Якщо комутатор падає 5 разів протягом 15-хвилинного вікна, IOS-XE автоматично виставляє `MANUAL_BOOT=yes` і зупиняється на запрошенні `switch:` ROMMON, щоб нескінченний цикл перезапусків не виснажував апаратуру PoE/охолодження та не маскував критичний дефект ядра.'
        },
        {
          term: 'Відновлення через FAT32 USB (`usbflash0:`) проти Out-of-Band `mgmt` TFTP',
          detail: 'Копіювання образу `.SPA.bin` (~1.2–1.6 GB) з USB-накопичувача FAT32 у передньому/задньому порту USB (`copy usbflash0:<img.bin> flash:` -> `boot flash:<img.bin>`) триває ~2–5 хвилин повністю офлайн. Відновлення через `mgmt` TFTP (`IP_ADDRESS`, `SUBNET_MASK`, `DEFAULT_GATEWAY`, `TFTP_SERVER`, `boot tftp://...`) працює віддалено через сервер консолей OOB, коли на місці немає інженера, хоча UDP TFTP значно повільніший і чутливий до втрат у WAN.'
        },
        {
          term: 'Безпечне відновлення пароля (пастка очищення `SWITCH_IGNORE_STARTUP_CFG=1`)',
          detail: 'Встановлення `SWITCH_IGNORE_STARTUP_CFG=1` у ROMMON і запуск `boot` чисто обходить `startup-config`. Увійшовши в IOS-XE, скопіюйте `startup-config` у `running-config`, змініть ЛИШЕ локальні аварійні облікові дані, а потім негайно вимкніть режим ігнорування (`no system ignore startupconfig switch all` у глобальній конфігурації або `SWITCH_IGNORE_STARTUP_CFG=0` у ROMMON) ДО виконання `write memory` — інакше наступне перезавантаження знову підніме порожню конфігурацію.'
        },
        {
          term: 'Повернення з Bundle-режиму назад в Install після відновлення з ROMMON',
          detail: 'Аварійний старт через `boot flash:cat9k_iosxe.17.15.02.SPA.bin` або `boot usbflash0:...` завантажує комутатор у режимі Bundle. Відразу після відновлення звʼязку перевірте вільний flash і переведіть комутатор назад у режим Install (`install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate commit` + `boot system flash:packages.conf` + `no boot manual`).'
        },
        {
          term: 'Попередня підготовка апаратних RMA та перепривʼязка Smart Licensing',
          detail: 'Ніколи не відправляйте нерозпаковане шасі RMA одразу у віддалену шафу з надією, що PnP вирішить усе сам. Підготуйте заміну RMA на лабораторному столі: перевірте повний паритет PID (наприклад, `C9300-48UXM` проти `C9300-48U` і сумісність стеку/живлення), вирівняйте `license boot level` і шаблон SDM, розпакуйте ідентичний режим Install IOS-XE 17.15, налаштуйте номер/пріоритет комутатора та перенесіть серійне право володіння в CSSM/Catalyst Center.'
        }
      ],
      architectureDetails: [
        'Перевірка змінних ROMMON і відновлення багатоелементного стеку: у режимі `switch:` ROMMON команда `set` виводить `BOOT`, `MANUAL_BOOT`, `SWITCH_IGNORE_STARTUP_CFG` і `CRASH_CNT`. На стеку StackWise, де лише член 3 випав у `switch:`, не чіпайте решту стеку: завантажте член 3 локальним ідентичним образом або замініть член 3, зберігши `switch 3 provision <PID>` на Active-комутаторі.',
        'Обмеження обладнання та USB-носіїв: ROMMON Catalyst 9000 вимагає USB-накопичувачі у файловій системі FAT16/FAT32 (зазвичай `<= 32 GB` стандартний USB 2.0/3.0 FAT32 — розділи exFAT і NTFS для ROMMON нечитабельні!). Уникайте пробілів і не-ASCII символів у назвах файлів `.bin`, а після відновлення перевіряйте `show platform software boot-integrity`, щоб переконатися у проходженні апаратних вимірювань безпечного завантаження.',
        'Передумови та попередження про операційний ризик: перед очищенням `MANUAL_BOOT` після блокування через 5 аварій перевірте `dir crashinfo:` і `show logging onboard`, щоб зрозуміти ПРИЧИНУ цих 5 збоїв (пошкоджений `packages.conf`, несправний SFP-трансивер із панікою ядра, збій DRAM або просідання живлення PSU) — сліпе очищення `MANUAL_BOOT` без усунення причини в crashinfo лише запустить цикл аварій заново. Ніколи не прописуйте статичні відкриті паролі в інструкціях відновлення; вводьте згенеровані сховищем scrypt-секрети (`secret`).',
        'Детермінований відкат: тримайте в кожному регіональному комплекті ЗІП окремий FAT32 USB-накопичувач із підписаним золотим образом `.SPA.bin` і перевіреною контрольною сумою SHA-512 разом із зашифрованими зовнішніми копіями `startup-config`. Якщо RMA-заміна показує `V-Mismatch` або неправильний індекс члена після підключення, відʼєднайте стекові кабелі, виправте `switch <n> renumber` та версію IOS-XE Install автономно через консоль, і лише потім підʼєднуйте знову.'
      ],
      cliTitles: [
        'Процедура відновлення при блокуванні автозавантаження ROMMON, старті з USB та безпечному скиданні пароля',
        'Попередня підготовка апаратного RMA, перевірка Boot Integrity та провізіонінг члена стеку'
      ],
      expected: 'Simulated evidence: `switch: set` відображає `MANUAL_BOOT=no` і `SWITCH_IGNORE_STARTUP_CFG=0`; після завантаження й конвертації через `install add ... activate commit` команда `show romvar` підтверджує `SWITCH_IGNORE_STARTUP_CFG=0`, `show platform software boot-integrity` показує верифіковані підписи, а `show switch` звітує статус `Ready` для RMA-члена під його первинним номером у стеку.',
      comparisonTable: {
        title: 'Канали відновлення образу в ROMMON: USB проти TFTP та локального Flash',
        headers: ['Метод відновлення', 'Швидкість для образу ~1.3 GB', 'Залежність від мережі', 'Найкращий сценарій застосування'],
        rows: [
          ['Наявний Flash (`boot flash:packages.conf`)', '<5 хв завантаження', 'Нульова', 'Блокування автозавантаження (`MANUAL_BOOT=yes`) зі справними файлами на flash'],
          ['FAT32 USB (`usbflash0:`)', '2–5 хв копіювання + старт', 'Нульова (офлайн)', 'Пошкоджений flash за наявності локального інженера на майданчику'],
          ['OOB `mgmt` TFTP (`tftp://...`)', '20–45+ хв (чутливий до UDP)', 'Mgmt VLAN + сервер TFTP', 'Віддалена філія з OOB-сервером консолей без персоналу на місці'],
          ['Xmodem через серійну консоль', 'Години (непридатний для 1.3 GB)', 'Лише консольний кабель', 'Застарілий для Catalyst 9000; ніколи не покладайтеся на Xmodem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після відновлення пароля з режиму `switch:` ROMMON комутатор Catalyst 9300 знову втрачає всю конфігурацію після наступного планового перезавантаження',
          causes: [
            'Інженер виконав `copy startup-config running-config` і `write memory`, але забув виконати `no system ignore startupconfig switch all` (або скинути `SWITCH_IGNORE_STARTUP_CFG=1` у ROMMON), через що наступні старти ігнорують `nvram:startup-config`.'
          ],
          resolution: [
            'Перевірте через `show romvar`, чи досі присутній `SWITCH_IGNORE_STARTUP_CFG=1` на будь-якому члені стеку.',
            'Виконайте `no system ignore startupconfig switch all` у глобальній конфігурації, переконайтеся, що `show romvar` показує `0`, і перезбережіть конфігурацію через `write memory`.'
          ]
        },
        {
          symptom: 'ROMMON повертає `usbflash0: no such device` або не бачить золотий образ `.bin`, коли локальний фахівець вставляє флешку в збійний комутатор',
          causes: [
            'USB-накопичувач було відформатовано в exFAT або NTFS (чи з таблицею розділів GPT замість MBR FAT32), або його обсяг перевищує ліміт застарілого USB-контролера.'
          ],
          resolution: [
            'Переформатуйте стандартний USB 2.0/3.0 накопичувач обсягом `<= 32 GB` з розміткою MBR + FAT32 і чисто скопіюйте перевірений файл `.SPA.bin`.',
            'Перевірте, що `dir usbflash0:` відображає імʼя файлу `.bin`, перш ніж відпускати локального фахівця.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор Catalyst 9000 раптово припиняє автозавантаження і зупиняється в `switch:` ROMMON після серії швидких перезавантажень, і що треба перевірити перед повторним увімкненням автозавантаження?',
          a: 'Захист IOS-XE Boot Integrity автоматично вимикає автозавантаження (`MANUAL_BOOT=yes`), якщо комутатор зазнає 5 аварійних перезавантажень протягом 15 хвилин, запобігаючи нескінченним циклам збоїв, які можуть перегріти обладнання або затягнути нестабільність живлення. Перед виконанням `unset MANUAL_BOOT` та `boot` перевірте `dir crashinfo:` і `show logging onboard`, щоб зʼясувати причину збою (битий пакет, несправна оптика, збій живлення/DRAM).',
          difficulty: 'Senior'
        },
        {
          q: 'Який критичний крок під час відновлення пароля Catalyst 9000 не дає комутатору стерти свою конфігурацію при наступному перезавантаженні?',
          a: 'Після задання `SWITCH_IGNORE_STARTUP_CFG=1` у ROMMON, завантаження, обʼєднання `copy startup-config running-config` та оновлення облікових даних ви ОБОВʼЯЗКОВО маєте виконати `no system ignore startupconfig switch all` (скинувши `SWITCH_IGNORE_STARTUP_CFG` назад у `0` на всіх членах стеку з перевіркою через `show romvar`) ДО виконання `write memory`. Інакше комутатор ігноруватиме NVRAM на кожному наступному старті.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому попередня підготовка польового RMA-комутатора на робочому столі значно безпечніша, ніж відправка заводського обладнання напряму в шафу з надією на `software auto-upgrade`?',
          a: 'Заводські підмінні блоки часто надходять із невідповідними версіями IOS-XE (зокрема в режимі Bundle або старіших релізах 17.6/17.9), стандартною ліцензією Network Essentials, несумісними шаблонами SDM або неініціалізованим пріоритетом стеку. Попередня підготовка на стенді вирівнює точний PID, версію Install mode, `license boot level` і `switch <n> provision`, запобігаючи ізоляції `V-Mismatch`, тривалим зависанням auto-upgrade або випадковому перехопленню ролі Active.',
          difficulty: 'Principal'
        },
        {
          q: 'Під час віддаленого відновлення Catalyst 9500 із пошкодженим flash через OOB-консоль без локальних рук чому TFTP через `mgmt` може зависати на образі 1.3 GB і як це помʼякшити?',
          a: 'ROMMON TFTP використовує покроковий UDP-обмін (lock-step), який зависає або відвалюється по таймауту на каналах WAN із втратами чи високою затримкою під час передачі файлів `.SPA.bin` на ~1.3 GB. Помʼякшуйте ризик розгортанням локального регіонального TFTP-сервера в тій самій підмережі OOB філії/метро, коректним налаштуванням `TFTP_BLKSIZE`/MTU або зберіганням готової флешки FAT32 USB із золотим образом у замкненій кожній шафі IDF/MDF для миттєвого відновлення з `usbflash0:`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Моделювання відновлення в ROMMON та чекліст підготовки RMA на стенді',
        objectives: [
          'Дослідити `show romvar` та відпрацювати безпечне перемикання і перевірку `SWITCH_IGNORE_STARTUP_CFG`.',
          'Перевірити повний runbook підготовки RMA перед підключенням у стек.'
        ],
        steps: [
          'Перегляньте `show romvar` і `show platform software boot-integrity` на лабораторному комутаторі або консолі Cat9kv.',
          'Відпрацюйте точну послідовність: `SWITCH_IGNORE_STARTUP_CFG=1` -> boot -> `copy startup-config running-config` -> `no system ignore startupconfig switch all` -> перевірка `show romvar` -> `write memory`.',
          'Підготуйте USB-накопичувач FAT32 із золотим образом `.bin` та файлом хешу SHA-512 і задокументуйте команди відновлення `usbflash0:` для локального персоналу.',
          'Заповніть чекліст стендової підготовки RMA, перевіривши паритет PID, версію Install mode, `license boot level`, шаблон SDM та кроки перенесення серійного номера в CSSM Smart License.'
        ]
      }
    },
    {
      title: 'Odzyskiwanie przez ROMMON, blokada pętli awarii, utrata konfiguracji i terenowy workflow RMA',
      designBrief: 'Odzyskuj przełączniki Catalyst 9000 uwięzione w trybie `switch:` ROMMON po blokadach pętli awarii lub uszkodzeniu pamięci flash, bezpiecznie odzyskuj hasła bez pozostawiania aktywnego `SWITCH_IGNORE_STARTUP_CFG=1` i wstępnie przygotowuj jednostki zastępcze RMA.',
      overview: 'Gdy przełącznik IOS-XE wielokrotnie ulega awarii, traci plik `packages.conf` lub administratorzy tracą dostęp w sytuacji kryzysowej, odzyskiwanie odbywa się przez konsolę szeregową w trybie `switch:` ROMMON — nie przez SSH. Wiedza o tym, dlaczego Catalyst 9000 automatycznie wyłącza autoboot po 5 awariach w ciągu 15 minut, jak szybko przywrócić obraz 1.2 GB z `usbflash0:` względem TFTP przez `mgmt`, jak wyczyścić `SWITCH_IGNORE_STARTUP_CFG=1` przed zapisem konfiguracji oraz jak przygotować zapasy RMA pod kątem identycznych PID, licencji i transferów Smart Licensing, zapobiega wielogodzinnym przestojom w terenie.',
      keyConcepts: [
        {
          term: 'Ochrona przed pętlą autoboot (5 awarii w 15 minut -> `switch:` ROMMON)',
          detail: 'Mechanizm Catalyst 9000 Boot Integrity śledzi nieoczekiwane restarty powiązane z awarią. Jeśli przełącznik upadnie 5 razy w oknie 15 minut, IOS-XE automatycznie ustawia `MANUAL_BOOT=yes` i zatrzymuje się w trybie `switch:` ROMMON, aby nieskończona pętla restartów nie przeciążyła zasilania PoE/chłodzenia ani nie ukryła krytycznego błędu jądra.'
        },
        {
          term: 'Odzyskiwanie przez USB FAT32 (`usbflash0:`) kontra Out-of-Band `mgmt` TFTP',
          detail: 'Kopiowanie obrazu `.SPA.bin` (~1.2–1.6 GB) z pamięci USB FAT32 wpiętej w przedni lub tylny port USB (`copy usbflash0:<img.bin> flash:` -> `boot flash:<img.bin>`) trwa ~2–5 minut w pełni offline. Odzyskiwanie przez `mgmt` TFTP (`IP_ADDRESS`, `SUBNET_MASK`, `DEFAULT_GATEWAY`, `TFTP_SERVER`, `boot tftp://...`) działa zdalnie przez serwer konsol OOB przy braku rąk na miejscu, choć UDP TFTP jest znacznie wolniejsze i wrażliwe na straty w WAN.'
        },
        {
          term: 'Bezpieczne odzyskiwanie hasła (pułapka czyszczenia `SWITCH_IGNORE_STARTUP_CFG=1`)',
          detail: 'Ustawienie `SWITCH_IGNORE_STARTUP_CFG=1` w ROMMON i wywołanie `boot` czysto pomija `startup-config`. Po wejściu do IOS-XE skopiuj `startup-config` do `running-config`, popraw WYŁĄCZNIE lokalne poświadczenia awaryjne, a następnie natychmiast wyłącz tryb ignorowania (`no system ignore startupconfig switch all` w konfiguracji globalnej lub `SWITCH_IGNORE_STARTUP_CFG=0` w ROMMON) PRZED wykonaniem `write memory` — inaczej kolejny restart znów uruchomi czystą konfigurację.'
        },
        {
          term: 'Powrót z rozruchu Bundle z powrotem do trybu Install po odzyskaniu z ROMMON',
          detail: 'Awaryjny start za pomocą `boot flash:cat9k_iosxe.17.15.02.SPA.bin` lub `boot usbflash0:...` uruchamia przełącznik w trybie Bundle. Natychmiast po przywróceniu łączności sprawdź miejsce na flash i skonwertuj przełącznik z powrotem na tryb Install (`install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate commit` + `boot system flash:packages.conf` + `no boot manual`).'
        },
        {
          term: 'Wstępny staging sprzętowy RMA i przepisanie Smart Licensing',
          detail: 'Nigdy nie wysyłaj nierozpakowanego urządzenia RMA prosto do zdalnej szafy z nadzieją, że PnP załatwi wszystko sam. Przygotuj jednostkę RMA na stole serwisowym: sprawdź dokładną zgodność PID (np. `C9300-48UXM` kontra `C9300-48U` oraz zgodność stosu i zasilania), wyrównaj `license boot level` i szablon SDM, rozpakuj identyczny tryb Install IOS-XE 17.15, skonfiguruj numer/priorytet przełącznika i przenieś uprawnienie seryjne w CSSM/Catalyst Center.'
        }
      ],
      architectureDetails: [
        'Inspekcja zmiennych ROMMON i odzyskiwanie wieloczłonowego stosu: w trybie `switch:` ROMMON polecenie `set` wyświetla `BOOT`, `MANUAL_BOOT`, `SWITCH_IGNORE_STARTUP_CFG` i `CRASH_CNT`. Na stosie StackWise, gdzie tylko członek 3 spadł do `switch:`, nie czyść całego stosu: uruchom członka 3 z dokładnie dopasowanego lokalnego obrazu lub wymień członka 3, zachowując `switch 3 provision <PID>` na aktywnym przełączniku.',
        'Limity sprzętu i nośników USB: ROMMON w Catalyst 9000 wymaga pamięci USB sformatowanych w FAT16/FAT32 (zwykle `<= 32 GB` standardowy nośnik USB 2.0/3.0 FAT32 — partycje exFAT i NTFS są nieczytelne dla ROMMON!). Unikaj spacji i znaków spoza ASCII w nazwach plików `.bin`, a po odzyskaniu sprawdź `show platform software boot-integrity`, aby potwierdzić zaliczenie sprzętowych pomiarów bezpiecznego rozruchu.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wyczyszczeniem `MANUAL_BOOT` po blokadzie 5 awarii sprawdź `dir crashinfo:` oraz `show logging onboard`, aby ustalić DLACZEGO przełącznik upadł 5 razy (uszkodzony `packages.conf`, wadliwy transceiver SFP powodujący panikę jądra, awaria DRAM albo zaniki napięcia PSU) — bezmyślne wyczyszczenie `MANUAL_BOOT` bez usunięcia przyczyny z crashinfo po prostu uruchomi pętlę awarii od nowa. Nigdy nie wpisuj na sztywno haseł jawnych w instrukcjach odzyskiwania; wstrzykuj sekrety scrypt generowane z sejfu (`secret`).',
        'Deterministyczny rollback: utrzymuj w każdym regionalnym zestawie zapasowym dedykowany pendrive FAT32 oznaczony złotym obrazem `.SPA.bin` lokalizacji i zweryfikowaną sumą SHA-512 wraz z szyfrowanymi kopiami zapasowymi `startup-config` poza urządzeniem. Jeśli jednostka RMA po wpięciu zgłosi `V-Mismatch` lub błędny indeks członka, odepnij kable stosowe, popraw `switch <n> renumber` i wersję IOS-XE Install samodzielnie przez konsolę, a następnie podłącz ponownie.'
      ],
      cliTitles: [
        'Procedura blokady autoboot w ROMMON, rozruchu z obrazu USB i bezpiecznego odzyskania hasła',
        'Wstępny staging sprzętowy RMA, weryfikacja Boot Integrity i provisioning członka stosu'
      ],
      expected: 'Simulated evidence: `switch: set` wyświetla `MANUAL_BOOT=no` oraz `SWITCH_IGNORE_STARTUP_CFG=0`; po rozruchu i konwersji przez `install add ... activate commit` polecenie `show romvar` potwierdza `SWITCH_IGNORE_STARTUP_CFG=0`, `show platform software boot-integrity` wykazuje zweryfikowane podpisy, a `show switch` zgłasza członka RMA jako `Ready` pod jego pierwotnym numerem.',
      comparisonTable: {
        title: 'Kanały odzyskiwania obrazu w ROMMON: USB kontra TFTP i obecny Flash',
        headers: ['Metoda odzyskiwania', 'Prędkość dla obrazu ~1.3 GB', 'Zależność sieciowa', 'Najlepszy przypadek operacyjny'],
        rows: [
          ['Obecny Flash (`boot flash:packages.conf`)', '<5 min rozruchu', 'Zerowa', 'Blokada autoboot (`MANUAL_BOOT=yes`) przy nienaruszonych plikach flash'],
          ['FAT32 USB (`usbflash0:`)', '2–5 min kopiowania + rozruch', 'Zerowa (offline)', 'Uszkodzony flash z pomocą lokalnych smart-hands na miejscu'],
          ['OOB `mgmt` TFTP (`tftp://...`)', '20–45+ min (wrażliwe na UDP)', 'Mgmt VLAN + serwer TFTP', 'Zdalny oddział z konsolą OOB bez nikogo na miejscu'],
          ['Xmodem po konsoli szeregowej', 'Godziny (nieużyteczne dla 1.3 GB)', 'Tylko kabel konsolowy', 'Przestarzałe dla Catalyst 9000; nigdy nie planuj pod Xmodem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po odzyskaniu hasła z trybu `switch:` ROMMON przełącznik Catalyst 9300 znów traci całą konfigurację po kolejnym planowym restarcie serwisowym',
          causes: [
            'Inżynier uruchomił `copy startup-config running-config` oraz `write memory`, ale zapomniał wykonać `no system ignore startupconfig switch all` (albo wyzerować `SWITCH_IGNORE_STARTUP_CFG=1` w ROMMON), przez co kolejne rozruchy ignorują `nvram:startup-config`.'
          ],
          resolution: [
            'Sprawdź przez `show romvar`, czy `SWITCH_IGNORE_STARTUP_CFG=1` nadal widnieje na którymś z członków stosu.',
            'Wykonaj `no system ignore startupconfig switch all` w trybie konfiguracji globalnej, zweryfikuj `0` w `show romvar` i zapisz ponownie konfigurację poleceniem `write memory`.'
          ]
        },
        {
          symptom: 'ROMMON zwraca `usbflash0: no such device` lub nie odczytuje złotego obrazu `.bin`, gdy technik na miejscu podłącza pamięć USB do uszkodzonego przełącznika',
          causes: [
            'Nośnik USB został sformatowany w systemie exFAT lub NTFS (albo z układem partycji GPT zamiast MBR FAT32), bądź przekracza limity pojemności starszego kontrolera USB.'
          ],
          resolution: [
            'Przeformatuj standardowy pendrive USB 2.0/3.0 `<= 32 GB` na układ MBR + system plików FAT32 i ponownie skopiuj zweryfikowany plik `.SPA.bin`.',
            'Sprawdź, czy `dir usbflash0:` poprawnie wypisuje nazwę pliku `.bin`, zanim zakończysz sesję z technikiem na miejscu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik Catalyst 9000 nagle przerywa automatyczny rozruch i zatrzymuje się w trybie `switch:` ROMMON po kilku szybkich restartach, oraz co trzeba zbadać przed przywróceniem autoboot?',
          a: 'Ochrona IOS-XE Boot Integrity automatycznie wyłącza autoboot (`MANUAL_BOOT=yes`), gdy przełącznik zaliczy 5 awaryjnych restartów w ciągu 15 minut, zapobiegając nieskończonym pętlom rozruch-awaria, które grożą przegrzaniem sprzętu lub przedłużeniem niestabilności zasilania. Przed wpisaniem `unset MANUAL_BOOT` i `boot` przejrzyj `dir crashinfo:` oraz `show logging onboard`, aby ustalić przyczynę awarii (uszkodzony pakiet, wadliwa optyka, awaria zasilania/DRAM).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki krytyczny krok podczas odzyskiwania hasła na Catalyst 9000 chroni przełącznik przed wyczyszczeniem konfiguracji podczas następnego restartu?',
          a: 'Po ustawieniu `SWITCH_IGNORE_STARTUP_CFG=1` w ROMMON, uruchomieniu systemu, scaleniu `copy startup-config running-config` i zaktualizowaniu poświadczeń MUSISZ wykonać `no system ignore startupconfig switch all` (zerując `SWITCH_IGNORE_STARTUP_CFG` do `0` na wszystkich członkach stosu, co sprawdzisz przez `show romvar`) ZANIM uruchomisz `write memory`. W przeciwnym razie przełącznik zignoruje NVRAM przy każdym przyszłym rozruchu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wstępny staging przełącznika RMA na stole serwisowym jest znacznie bezpieczniejszy niż wysyłanie fabrycznie nowego sprzętu prosto do szafy w oddziale z włączonym `software auto-upgrade`?',
          a: 'Fabryczne jednostki zapasowe często trafiają z inną wersją IOS-XE (w tym w trybie Bundle lub ze starszymi wydaniami 17.6/17.9), domyślnym licencjonowaniem Network Essentials, niezgodnymi szablonami SDM lub nieustawionym priorytetem stosu. Staging na stole wyrównuje dokładny PID, wersję w trybie Install, poziom `license boot level` oraz `switch <n> provision`, unikając izolacji `V-Mismatch`, długiego zablokowania auto-upgrade czy przypadkowego przejęcia roli Active.',
          difficulty: 'Principal'
        },
        {
          q: 'Podczas zdalnego odzyskiwania Catalyst 9500 z uszkodzonym flash przez konsolę out-of-band bez wsparcia na miejscu dlaczego TFTP po `mgmt` potrafi zacinać się na obrazie 1.3 GB i jak temu zapobiec?',
          a: 'ROMMON TFTP wykorzystuje krokową transmisję UDP (lock-step), która zacina się lub przerywa przez timeout na stratnych albo opóźnionych łączach WAN przy przesyłaniu plików `.SPA.bin` rzędu ~1.3 GB. Ogranicz to ryzyko, utrzymując lokalny regionalny serwer TFTP w tej samej podsieci OOB oddziału/metropolii, poprawnie strojąc `TFTP_BLKSIZE`/MTU lub przechowując przygotowany pendrive FAT32 USB ze złotym obrazem w zamknięciu każdej szafy IDF/MDF do natychmiastowego odzyskania z `usbflash0:`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja odzyskiwania w ROMMON oraz checklista stagingu RMA na stole',
        objectives: [
          'Zbadać `show romvar` i przećwiczyć bezpieczne przełączanie oraz weryfikację `SWITCH_IGNORE_STARTUP_CFG`.',
          'Zweryfikować kompletną instrukcję przygotowania RMA przed wpięciem do stosu.'
        ],
        steps: [
          'Sprawdź `show romvar` oraz `show platform software boot-integrity` na przełączniku laboratoryjnym lub konsoli Cat9kv.',
          'Przećwicz dokładną sekwencję: `SWITCH_IGNORE_STARTUP_CFG=1` -> boot -> `copy startup-config running-config` -> `no system ignore startupconfig switch all` -> sprawdzenie `show romvar` -> `write memory`.',
          'Przygotuj nośnik USB FAT32 ze złotym obrazem `.bin` i plikiem sumy SHA-512 oraz udokumentuj polecenia odzyskiwania `usbflash0:` dla personelu na miejscu.',
          'Uzupełnij listę kontrolną stagingu RMA obejmującą zgodność PID, wersję w trybie Install, `license boot level`, szablon SDM oraz kroki przeniesienia numeru seryjnego w CSSM Smart License.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. c9k-ops-production-upgrade-mop
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-production-upgrade-mop',
    {
      title: 'Виробничий Method of Procedure (MOP) для оновлення Catalyst та детерміновані критерії зупинки',
      designBrief: 'Складайте виконуваний, придатний для аудиту Method of Procedure (MOP) для Catalyst 9000 із кількісними знімками стану до змін, перевіркою позасмугової консолі, жорсткими точками зупинки за Rehearsed Restoration Time Budget (RRTB) і валідацією дельти після змін.',
      overview: 'Різниця між ризикованим проливанням прошивок і виконанням змін рівня Principal полягає в Method of Procedure (MOP). Виробничий MOP для Catalyst розглядає кожне вікно обслуговування як інженерний контракт: збирає кількісні докази до змін (сусідства, учасники EtherChannel, корені STP, зведення маршрутів, лічильники MAC, стани інтерфейсів і бюджети живлення), підтверджує працездатність позасмугової консолі, задає однозначні пороги go/no-go із привʼязкою до Rehearsed Restoration Time Budget (RRTB) і забороняє `install commit` або закриття зміни, доки пост-перевірка не зійдеться з базовим знімком.',
      keyConcepts: [
        {
          term: 'Кількісний базовий знімок до змін',
          detail: 'Ніколи не покладайтеся на «пінги йдуть» як на базовий стан. Фіксуйте точні показники до змін (`show cdp neighbors`, `show lldp neighbors`, `show etherchannel summary`, `show spanning-tree root`, `show ip route summary`, `show mac address-table count`, `show interfaces status`, `show platform power` / `show power inline`) і перевіряйте `show archive config differences nvram:startup-config system:running-config` перед будь-яким перезавантаженням.'
        },
        {
          term: 'Контроль незбережених розбіжностей конфігурації (`running` проти `startup`)',
          detail: 'Перезавантаження комутатора з незбереженими змінами в running-config безслідно стирає оперативні правки, внесені тижнями раніше іншим інженером. Кожен MOP починається зі звірки running проти startup, зʼясування незрозумілих відмінностей із власником сервісу/зміни та збереження `copy running-config flash:pre-chg-baseline.cfg` + `write memory` ЛИШЕ за наявності підтвердження.'
        },
        {
          term: 'Перевірка готовності Out-of-Band (OOB) консолі та локальної підтримки',
          detail: 'Переконайтеся в наявності живої сесії серійної консолі (стільниковий OOB Opengear/Digi або термінальний сервер у `Mgmt-vrf`) і перевірте наявність Gold Image та резервного `.bin` на локальному flash перед викликом `install activate`. Ніколи не запускайте віддалене перезавантаження прошивки без жодного каналу відновлення OOB, якщо на мості немає фахівця з консольним кабелем і рятівним FAT32 USB.'
        },
        {
          term: 'Детермінований рубіж жорсткої зупинки (кінець вікна - RRTB)',
          detail: 'Визначте Rehearsed Restoration Time Budget (RRTB) — точну кількість хвилин реального часу, потрібну для запуску `install abort` / завантаження попереднього `packages.conf`, повторної збіжності маршрутизації та перевірки сервісів (наприклад, 45 хв). Коли залишок часу вікна дорівнює RRTB (`T-end - T-now <= RRTB`), усі подальші спроби НЕМОВЧАЗНО ЗУПИНЯЮТЬСЯ і безумовно починається відкат.'
        },
        {
          term: 'Перевірка дельти після змін і етап спостереження (Soak Gate)',
          detail: 'Після завершення перезавантаження або ISSU порівняйте кожен базовий показник (кількість учасників `Po`, STP Root ID, лічильники сусідів BGP/OSPF, загальну кількість маршрутів, заповнення MAC/ARP, видачу ват PoE, оптичні аварії DOM) перед виконанням `install commit`. Залишайте `write memory` та `install remove inactive` до успішного проходження періоду післяопераційного спостереження.'
        }
      ],
      architectureDetails: [
        'Структурування 4-фазного таймлайну MOP: (1) від T-60 до T-15 Підготовка та стейджинг образу (`install add`, перевірка SHA-512, тест OOB-консолі, аудит незбережених відмінностей, базовий знімок); (2) T-0 Go/No-Go Check (негайна відмова зміни при несправності PSU, відсутньому члені стеку або деградованому HA-вузлі); (3) Вікно виконання (поетапний `install activate` / `activate issu` з таймером авто-відкату); (4) Валідація та Soak (`install commit` + звірка дельти проти тригера відкату T-end мінус RRTB).',
        'Послідовність у багатокомутаторних парах і правила радіуса ураження: у будь-якій HA-парі кампусу (подвійний C9500 SVL, дубльовані аплайнки C9300 або подвійні маршрутизатори WAN) оновіть і проспостерігайте Switch A повністю — підтвердивши стабільність трафіку й маршрутизації через Switch A — перш ніж торкатися Switch B. Ніколи не перезавантажуйте обидва резервовані шляхи одночасно.',
        'Передумови та попередження про операційний ризик: зміна, де на T-0 уже зафіксована апаратна деградація (наприклад, `PS1 Fault`, високі помилки CRC на інтерфейсі, відсутній член стеку або активний шторм змін топології STP), є автоматичним NO-GO. Оновлення на тлі наявної апаратної несправності перетворює відмову одного БЖ на повне знеструмлення будівлі під час рестарту.',
        'Детермінований відкат: запускайте негайний відкат (`install abort issu` або `install abort` до фіксації, чи `install rollback to id <base>` / ROMMON `boot flash:<old.bin>` за нефіксованого або пошкодженого стану) щойно настає рубіж RRTB або будь-яка критична метрика приймання P1 (критичний BGP-сусід, живлення телефонів PoE, аварійний транк) не відновлюється протягом 10 хвилин після старту.'
      ],
      cliTitles: [
        'Набір команд зняття знімків Phase 1 та Phase 4 до й після зміни для MOP',
        'Команди контрольної точки виконання та відкату Phase 3 у MOP'
      ],
      expected: 'Simulated evidence: до змін `show archive config differences` повертає `!No changes`; післязмінний знімок збігається з базовим за кількістю сусідів BGP/OSPF, зібраними учасниками `EtherChannel` `(P)`, ідентичними Bridge ID у `show spanning-tree root`, кількістю `MAC` у межах `+/-5%`, а `show install summary` виводить `C` (`Committed`) у затвердженому вікні до межі RRTB.',
      comparisonTable: {
        title: 'Критерії проходження Go / No-Go та жорсткої зупинки у виробничому MOP',
        headers: ['Етап перевірки', 'Контрольована метрика', 'Умова проходження (Продовжувати)', 'Умова відмови (Зупинка / Відкат)'],
        rows: [
          ['T-15 Pre-Flight', 'Дрейф конфігу та живлення', 'Нуль небажаних розбіжностей running/startup; 2/2 БЖ OK', 'Незʼясована незбережена різниця або аварія PSU/вентилятора'],
          ['T-15 Pre-Flight', 'Консоль OOB та запас Flash', 'Жива консоль підтверджена; >= 1.6 GB вільно на всіх членах', 'Немає доступу OOB / інженера на місці або < 1.2 GB вільно'],
          ['T+20 Mid-Window', 'Час відносно RRTB (`T-end - RRTB`)', 'Залишок вікна перевищує RRTB (наприклад, > 45 хв)', 'Залишок часу <= RRTB -> Негайний відкат'],
          ['T+30 Validation', 'Звірка дельти протоколів і L2/L3', '100% учасників Po `(P)`, той самий STP root, OSPF/BGP Full/Estab', 'Зниклий учасник LACP, змінений STP root або впалий пір >10 хв']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Передзмінний аудит виявляє 45 рядків незбереженої конфігурації (`show archive config differences`) за лічені хвилини до планового оновлення',
          causes: [
            'Попередні оперативні правки (зміни ACL, додавання VLAN або коригування маршрутизації) вносилися в `configure terminal` тижнями раніше без виконання `write memory`.'
          ],
          resolution: [
            'Ретельно перевірте кожен рядок різниці за допомогою `show archive config differences nvram:startup-config system:running-config`.',
            'Узгодьте з власником сервісу/зміни, чи є ця різниця санкціонованою виробничою конфігурацією (якщо так — збережіть архів `flash:pre-upgrade.cfg` і `write memory` перед стартом; якщо несанкціонована або зламана — зупиніть роботи та узгодьте до перезавантаження).'
          ]
        },
        {
          symptom: 'Оновлення завершується на `T+210` у 240-хвилинному вікні (RRTB = 40 хв), але 20% портів доступу IDF лежать і OSPF на одному аплайнку застряг у стані `INIT`',
          causes: [
            'Після старту проявилася незадокументована несумісність оптики або часткове пошкодження конфігурації, а продовження діагностики після `T+200` уже порушило рубіж RRTB.'
          ],
          resolution: [
            'Негайно припиніть живу діагностику, щойно `T-now >= T-end - RRTB`: виконайте `install abort` (якщо не зафіксовано) або `install rollback to base`, щоб чисто повернути перевірений образ за решту 30–40 хвилин.',
            'Зберіть `show logging` і `show tech-support` на зовнішній сервер для аналізу першопричини в новому вікні замість ризику денного виробничого простою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому виробничий MOP для Catalyst повинен фіксувати `show etherchannel summary`, `show mac address-table count` та `show spanning-tree root` замість перевірок ICMP ping?',
          a: 'Базовий менеджмент-ping тестує лише шлях до SVI control plane і може успішно проходити навіть тоді, коли одне плече LACP випало в стан `(s)` suspended, володіння коренем STP змістилося в шафу доступу або половина клієнтських VLAN зникла. Кількісні лічильники стану L2/L3 миттєво виявляють приховану деградацію одного каналу та зсуви топології.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке Rehearsed Restoration Time Budget (RRTB) і чому Principal-інженер має суворо його дотримуватися, навіть коли здається, що виправлення «за пʼять хвилин»?',
          a: 'RRTB — це перевірений на практиці час на виконання детермінованого відкату (`install abort` або завантаження попереднього образу), відновлення збіжності L2/L3 і перевірку критичних сервісів. Щойно залишок вікна дорівнює RRTB, спокуса витратити «ще пʼять хвилин» математично гарантує, що будь-яка невдача виллється в активні робочі години без перевіреного плану порятунку.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо на T-20 перед оновленням прошивки ви виявили незбережені зміни в running-config, чому сліпе виконання `write memory` настільки ж небезпечне, як і їх ігнорування?',
          a: 'Сліпий `write memory` назавжди закріплює те, що хтось залишив неперевіреним — це може бути незавершений траблшутинг або несанкціонована правка — тоді як ігнорування стирає реальні робочі виправлення при перезавантаженні комутатора. Спершу треба перевірити `show archive config differences`, підтвердити виробничу легітимність змін, зберегти резервну копію та лише тоді вирішувати: зберігати чи зупиняти вікно.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер повинен відхилити старт оновлення прошивки, якщо комутатор із двома БЖ показує один несправний блок живлення на T-0?',
          a: 'Несправний PSU означає, що комутатор не має резервування живлення під час найбільшого електричного навантаження у своєму життєвому циклі (холодний перезапуск, розкручування вентиляторів і пусковий сплеск PoE-портів). Якщо єдиний робочий БЖ вибʼє під пусковим навантаженням або вийде з ладу у вікні робіт, уся шафа випаде з мережі до заміни обладнання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Розробка та сухий прогін придатного для аудиту MOP на Catalyst 9300/9500',
        objectives: [
          'Зібрати автоматизований скрипт порівняння базових показників до/після або чекліст CLI-знімків.',
          'Відпрацювати ухвалення рішення про відкат за RRTB до закриття вікна обслуговування.'
        ],
        steps: [
          'Підготуйте структурований документ MOP для лабораторної топології 2x C9500 + 2x C9300 із точними віхами від `T-60` до `T+60` і межею RRTB = 35 хвилин.',
          'Внесіть навмисний незбережений дрейф конфігурації (`vlan 399`) на лабораторному комутаторі та виявіть його через `show archive config differences`.',
          'Зберіть початкові лічильники (`etherchannel`, `spanning-tree root`, `ip route summary`, `mac count`), виконайте поетапне оновлення (`install activate ... auto-abort-timer 30`) і підтвердьте нульову дельту після змін.',
          'Змоделюйте зникнення сусіда OSPF після старту на рубежі `T-end - 35m` та чисто виконайте `install abort` у межах бюджету часу.'
        ]
      }
    },
    {
      title: 'Produkcyjny Method of Procedure (MOP) aktualizacji Catalyst i deterministyczne kryteria zatrzymania',
      designBrief: 'Twórz wykonalne, gotowe do audytu procedury Method of Procedure (MOP) dla Catalyst 9000 wymuszające ilościowe migawki przed zmianą, sprawdzenia konsoli out-of-band, twarde bramki zatrzymania według Rehearsed Restoration Time Budget (RRTB) oraz walidację delty po zmianie.',
      overview: 'Różnica między ryzykownym wypychaniem firmware a realizacją zmian na poziomie Principal tkwi w Method of Procedure (MOP). Produkcyjny MOP dla Catalyst traktuje każde okno serwisowe jak kontrakt inżynierski: zbiera twarde dowody ilościowe przed zmianą (sąsiedztwa, członkowie EtherChannel, korzenie STP, podsumowania tras, liczniki MAC, stany interfejsów i budżety mocy), potwierdza działanie konsoli out-of-band, wyznacza jednoznaczne bramki go/no-go oparte o Rehearsed Restoration Time Budget (RRTB) i zabrania wykonania `install commit` ani zamknięcia okna, dopóki po zmianie delty nie zgodzą się z bazą.',
      keyConcepts: [
        {
          term: 'Ilościowa migawka bazowa przed zmianą',
          detail: 'Nigdy nie polegaj na „ping działa” jako stanie bazowym. Zapisz dokładne liczniki przed zmianą (`show cdp neighbors`, `show lldp neighbors`, `show etherchannel summary`, `show spanning-tree root`, `show ip route summary`, `show mac address-table count`, `show interfaces status`, `show platform power` / `show power inline`) i porównaj `show archive config differences nvram:startup-config system:running-config` przed każdym restartem.'
        },
        {
          term: 'Bramka rozbieżności niezapisanej konfiguracji (`running` kontra `startup`)',
          detail: 'Restart przełącznika posiadającego niezapisane zmiany w running-config po cichu kasuje poprawki produkcyjne wdrożone tygodnie wcześniej przez innego inżyniera. Każdy MOP zaczyna się od sprawdzenia różnic między running a startup, wyjaśnienia nieoczekiwanych różnic z właścicielem zmiany oraz zapisania `copy running-config flash:pre-chg-baseline.cfg` + `write memory` WYŁĄCZNIE po uzyskaniu akceptacji.'
        },
        {
          term: 'Bramka gotowości konsoli Out-of-Band (OOB) i wsparcia smart-hands',
          detail: 'Potwierdź aktywną sesję konsoli szeregowej (komórkowy OOB Opengear/Digi lub serwer terminalowy w `Mgmt-vrf`) oraz zweryfikuj obecność Gold Image i zapasowego `.bin` lokalnie na flash przed uruchomieniem `install activate`. Nigdy nie wykonuj zdalnego restartu firmware bez żadnego kanału odzyskiwania OOB, chyba że na miejscu jest technik smart-hands z kablem konsolowym i ratunkowym pendrive FAT32 USB.'
        },
        {
          term: 'Deterministyczna twarda bramka zatrzymania (koniec okna - RRTB)',
          detail: 'Określ Rehearsed Restoration Time Budget (RRTB) — dokładny czas zegarowy w minutach wymagany do wykonania `install abort` / uruchomienia poprzedniego `packages.conf`, ponownej konwergencji routingu i weryfikacji usług (np. 45 min). Gdy pozostały czas okna zrówna się z RRTB (`T-end - T-now <= RRTB`), wszelkie dalsze próby naprawy ZATRZYMUJĄ SIĘ natychmiast i bezwarunkowo rusza rollback.'
        },
        {
          term: 'Walidacja delty po zmianie i bramka obserwacji (Soak Gate)',
          detail: 'Po zakończeniu restartu lub ISSU porównaj każdą metrykę bazową (liczbę członków `Po`, identyfikatory STP Root, liczbę sąsiadów BGP/OSPF, sumę tras, wpisy MAC/ARP, pobraną moc PoE, alarmy optyczne DOM) zanim wywołasz `install commit`. Odłóż `write memory` oraz `install remove inactive` do zakończenia powdrożeniowego okresu obserwacji (soak).'
        }
      ],
      architectureDetails: [
        'Struktura 4-fazowej osi czasu MOP: (1) od T-60 do T-15 Przygotowanie i staging obrazu (`install add`, weryfikacja SHA-512, test konsoli OOB, audyt niezapisanych różnic, migawka bazowa); (2) T-0 Kontrola Go/No-Go (natychmiastowe odrzucenie zmiany przy uszkodzonym PSU, brakującym członku stosu lub zdegradowanym węźle HA); (3) Okno wykonawcze (etapowy `install activate` / `activate issu` z timerem auto-abort); (4) Walidacja i Soak (`install commit` + kontrola delty wobec wyzwalacza wycofania T-end minus RRTB).',
        'Sekwencjonowanie wielu przełączników i zasady promienia rażenia: w dowolnej parze HA kampusu (podwójny C9500 SVL, podwójne uplinki C9300 lub podwójne routery WAN) zaktualizuj i obserwuj Switch A w pełni — potwierdzając stabilność ruchu i routingu przez Switch A — zanim dotkniesz Switch B. Nigdy nie restartuj obu nadmiarowych ścieżek jednocześnie.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana wykazująca degradację sprzętu już w momencie T-0 (np. `PS1 Fault`, wysoki licznik błędów CRC na interfejsie, brakujący członek stosu lub aktywna burza zmian topologii STP) oznacza automatyczne NO-GO. Aktualizacja mimo trwającej awarii sprzętowej zamienia uszkodzenie jednego zasilacza w całkowitą awarię budynku po restarcie.',
        'Deterministyczny rollback: uruchom natychmiastowe wycofanie (`install abort issu` lub `install abort` przed zatwierdzeniem, albo `install rollback to id <base>` / ROMMON `boot flash:<old.bin>` w stanie niezatwierdzonym lub uszkodzonym) w chwili osiągnięcia limitu RRTB lub gdy dowolna krytyczna metryka akceptacji P1 (krytyczny peer BGP, telefony PoE, główny trunk) nie wróci do normy w ciągu 10 minut po rozruchu.'
      ],
      cliTitles: [
        'Zestaw poleceń zbierania migawek przed/po zmianie w Fazie 1 i Fazie 4 MOP',
        'Polecenia bramek wykonania oraz wycofania zmian w Fazie 3 MOP'
      ],
      expected: 'Simulated evidence: przed zmianą `show archive config differences` zwraca `!No changes`; migawka powdrożeniowa zgadza się z bazową pod względem liczby sąsiadów BGP/OSPF, spiętych członków `EtherChannel` `(P)`, identycznych Bridge ID w `show spanning-tree root`, liczby `MAC` w granicach `+/-5%`, a `show install summary` wypisuje `C` (`Committed`) w zatwierdzonym oknie przed limitem RRTB.',
      comparisonTable: {
        title: 'Kryteria bramek Go / No-Go oraz twardego zatrzymania w produkcyjnym MOP',
        headers: ['Etap bramki', 'Badana metryka', 'Warunek zaliczenia (Kontynuuj)', 'Warunek odrzucenia (Zatrzymaj / Rollback)'],
        rows: [
          ['T-15 Pre-Flight', 'Dryf konfiguracji i zasilanie', 'Zero niezamierzonych różnic running/startup; 2/2 PSU OK', 'Niewyjaśniony niezapisany diff lub alarm PSU/wentylatora'],
          ['T-15 Pre-Flight', 'Konsola OOB i zapas Flash', 'Sprawna konsola potwierdzona; >= 1.6 GB wolne na wszystkich członkach', 'Brak dostępu OOB / smart-hands albo < 1.2 GB wolne'],
          ['T+20 Mid-Window', 'Czas względem RRTB (`T-end - RRTB`)', 'Pozostałe okno przekracza RRTB (np. > 45 min)', 'Pozostały czas <= RRTB -> Natychmiastowy rollback'],
          ['T+30 Validation', 'Kontrola delty protokołów i L2/L3', '100% członków Po `(P)`, ten sam STP root, OSPF/BGP Full/Estab', 'Brakujący członek LACP, zły STP root, zerwany peer >10m']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Audyt przed zmianą wykrywa 45 linii niezapisanej konfiguracji (`show archive config differences`) na chwilę przed planowaną aktualizacją',
          causes: [
            'Poprzednie poprawki operacyjne (edycje ACL, dodanie VLAN lub zmiany routingu) zostały wprowadzone w `configure terminal` tygodnie wcześniej bez wykonania `write memory`.'
          ],
          resolution: [
            'Sprawdź dokładnie każdą linię różnicy za pomocą `show archive config differences nvram:startup-config system:running-config`.',
            'Potwierdź z właścicielem usługi/zmiany, czy różnica jest celową konfiguracją produkcyjną (jeśli tak — zarchiwizuj `flash:pre-upgrade.cfg` i wykonaj `write memory` przed kontynuacją; jeśli jest nieautoryzowana lub błędna — wstrzymaj prace i wyjaśnij przed restartem).'
          ]
        },
        {
          symptom: 'Aktualizacja kończy się w `T+210` w 240-minutowym oknie (RRTB = 40 min), jednak 20% portów dostępowych IDF nie wstaje, a OSPF na jednym uplinku tkwi w stanie `INIT`',
          causes: [
            'Po restarcie wystąpiła nieudokumentowana niezgodność wkładki optycznej lub częściowe uszkodzenie konfiguracji, a kontynuowanie diagnostyki po `T+200` przekroczyło już granicę RRTB.'
          ],
          resolution: [
            'Natychmiast przerwij diagnostykę na żywo po przekroczeniu `T-now >= T-end - RRTB`: wykonaj `install abort` (jeśli niezatwierdzone) lub `install rollback to base`, aby czysto przywrócić działający obraz w pozostałych 30–40 minutach.',
            'Zgraj `show logging` oraz `show tech-support` poza przełącznik do analizy przyczyny źródłowej w kolejnym oknie, zamiast ryzykować przestój w godzinach pracy firmy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjny MOP dla Catalyst musi zbierać `show etherchannel summary`, `show mac address-table count` oraz `show spanning-tree root` zamiast polegać na testach ping ICMP?',
          a: 'Podstawowy ping zarządzający sprawdza wyłącznie ścieżkę do SVI płaszczyzny sterowania i może odpowiadać poprawnie nawet wtedy, gdy jedno ramię LACP spadło do stanu `(s)` suspended, własność STP Root przeniosła się do szafy dostępowej lub zniknęła połowa VLAN-u w budynku. Ilościowe liczniki stanu L2/L3 natychmiast ujawniają cichą degradację pojedynczej nogi łącza oraz przesunięcia topologii.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest Rehearsed Restoration Time Budget (RRTB) i dlaczego architekt Principal musi go egzekwować nawet wtedy, gdy poprawka wydaje się być „o pięć minut stąd”?',
          a: 'RRTB to zmierzony czas zegarowy potrzebny do wykonania deterministycznego wycofania zmian (`install abort` lub startu z poprzedniego obrazu), odzyskania zbieżności L2/L3 oraz walidacji kluczowych usług. Gdy pozostały czas okna zrówna się z RRTB, dalsze przeciąganie o „jeszcze pięć minut” matematycznie wymusza rozlanie się ewentualnej awarii na godziny pracy biznesu bez sprawdzonej ścieżki ratunkowej.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli w T-20 przed aktualizacją firmware wykryjesz niezapisane zmiany w running-config, dlaczego bezmyślne wpisanie `write memory` jest równie groźne jak ich zignorowanie?',
          a: 'Bezmyślne `write memory` trwale zapisuje wszystko, co ktoś pozostawił bez przeglądu — a może to być niedokończone diagnozowanie usterki lub nieautoryzowana zmiana — natomiast zignorowanie usuwa rzeczywiste działające poprawki przy restarcie przełącznika. Trzeba najpierw przejrzeć `show archive config differences`, ustalić status zmian w produkcji, zarchiwizować kopię i dopiero wtedy zdecydować o zapisie albo przerwaniu prac.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynier powinien odmówić rozpoczęcia aktualizacji firmware, gdy przełącznik z podwójnym zasilaniem zgłasza awarię jednego zasilacza w chwili T-0?',
          a: 'Uszkodzony PSU oznacza brak nadmiarowości zasilania podczas najbardziej obciążającego elektrycznie zdarzenia w cyklu życia urządzenia (zimny restart, rozruch wentylatorów i skok poboru mocy PoE na portach). Jeśli pozostały pojedynczy zasilacz wyłączy się pod prądem rozruchowym lub ulegnie awarii w oknie, cała szafa pozostanie martwa aż do wymiany sprzętu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przygotowanie i próba generalna gotowego do audytu MOP dla Catalyst 9300/9500',
        objectives: [
          'Zbudować automatyczny skrypt porównujący bazę przed/po lub listę kontrolną zrzutów CLI.',
          'Przećwiczyć podjęcie decyzji o przerwaniu według RRTB przed końcem okna serwisowego.'
        ],
        steps: [
          'Przygotuj ustrukturyzowany dokument MOP dla topologii labowej 2x C9500 + 2x C9300 z dokładnymi kamieniami milowymi `T-60` do `T+60` oraz bramką RRTB = 35 minut.',
          'Wprowadź celowy niezapisany dryf konfiguracji (`vlan 399`) na przełączniku w labie i wykryj go poleceniem `show archive config differences`.',
          'Zapisz liczniki bazowe (`etherchannel`, `spanning-tree root`, `ip route summary`, `mac count`), wykonaj etapową aktualizację (`install activate ... auto-abort-timer 30`) i potwierdź zerową deltę po zmianie.',
          'Zasymuluj brak sąsiada OSPF po rozruchu w chwili `T-end - 35m` i czysto wykonaj `install abort` mieszcząc się w budżecie czasu.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. c9k-ops-50site-2000switch-campaign
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-50site-2000switch-campaign',
    {
      title: 'Проведення міжнародної кампанії життєвого циклу прошивок на 50 майданчиках і 2 000 комутаторах',
      designBrief: 'Спроєктуйте та керуйте глобальною міжрегіональною кампанією оновлення прошивок Catalyst 9000 на 50 обʼєктах і 2 000 комутаторах за допомогою поетапних кілець розгортання, стандартизації Gold Star, регіональної дистрибуції образів, відповідності Smart Licensing та логістики резервів.',
      overview: 'Оновити 2 комутатори у вихідні — це CLI-задача; оновити 2 000 комутаторів Catalyst 9200, 9300 і 9500 на 50 обʼєктах (офісах, складах і цілодобових заводах 24/7) в EMEA, Americas та APAC — це операційна програма системної інженерії. Успішні Principal-архітектори усувають зоопарк версій єдиним рекомендованим Cisco TAC релізом Gold Star, розгортають хвилі через ризик-ранжовані кільця (Lab -> IT Canary -> Branch -> Core -> 24/7 Manufacturing), запобігають перевантаженню WAN через регіональні сервери дистрибуції, контролюють відповідність Smart Licensing/CSSM і заздалегідь розгортають OOB-підтримку й холодні ЗІП-комплекти.',
      keyConcepts: [
        {
          term: 'Ризик-ранжована модель хвиль / кілець розгортання',
          detail: 'Вибудовуйте розгортання у вигляді суворих хвиль із контролем стабілізації (soak): Ring 0 (апаратний стенд випробувань, 7 діб), Ring 1 (пілотні поверхи IT/HQ із присутністю інженерів, 5–7 діб), Ring 2 (стандартні офіси низького ризику, 5–10 майданчиків/ніч за місцевими часовими поясами), Ring 3 (регіональні ядра розподілу / SVL, один обʼєкт за ніч) та Ring 4 (цілодобові заводи 24/7 і клінічні обʼєкти лише у планові технологічні зупинки).'
        },
        {
          term: 'Стандартизація Gold Image та контроль контрольних сум',
          detail: 'Консолідуйте розрізнені версії по філіях на єдиний рекомендований Cisco TAC LTS-реліз Gold Star (наприклад, IOS-XE 17.12.x або 17.15.x MD), чітко привʼязаний до SKU (`cat9k_lite_iosxe` для C9200 проти `cat9k_iosxe` для C9300/9400/9500/9600), із публікованими хешами SHA-512, які перевіряються на кожному комутаторі перед активацією.'
        },
        {
          term: 'Регіональні сервери дистрибуції SCP/HTTPS та попередній стейджинг',
          detail: 'Передача 2 000 x 1.3 GB образів (~2.6 TB) із центрального сервера штаб-квартири насичує канали WAN філій і викликає таймаути вікон обслуговування. Розгортайте регіональні файлові сервери HTTP/HTTPS/SCP (або регіональні сервери дистрибуції Catalyst Center SWIM) на кожному континенті та виконуйте Distribution (`install add` / копіювання образу) за 24–72 години до вікна активації.'
        },
        {
          term: 'Готовність Smart Licensing (CSSM / CSLU / SLR)',
          detail: 'Перехід вище IOS-XE 17.3.2+ переводить класичне Smart Licensing у Smart Licensing Using Policy (SLP), що вимагає доступної синхронізації хмари CSSM, локального сервера Cisco Smart License Utility (CSLU) або Specific License Reservation (SLR) на ізольованих заводах OT. Неаудований дрейф ліцензій може спричинити порушення відповідності або заблокувати розширені функції після оновлення.'
        },
        {
          term: 'Регіональні холодні ЗІП-комплекти, USB-носії відновлення та runbook за часовими поясами',
          detail: 'Заздалегідь розмістіть принаймні одне попередньо прошите резервне шасі на кожну родину платформ (C9200L/C9300/C9500), запасні PSU/SFP, консольні адаптери та промарковані FAT32 USB-флешки з Gold Image у кожному регіональному хабі. Привʼязуйте вікна хвиль суворо до неробочих годин конкретного майданчика з локальними контактами та мостами OOB.'
        }
      ],
      architectureDetails: [
        'Розділення двох фаз (Distribute проти Activate): відокремлюйте масову передачу файлів (`copy https://...` + `verify /sha512` + `install add`) від вікна перезавантаження (`install activate` + `install commit`). Попередній стейджинг образів у неробочі години за кілька днів до робіт гарантує, що у вікні обслуговування 0 хвилин витрачається на завантаження через WAN, а нестача flash чи бита контрольна сума виявляються ще до переривання жодного клієнтського порту.',
        'Обмеження радіуса ураження та правила карантину збоїв: запровадьте жорсткий поріг зупинки кампанії (наприклад, якщо >2% комутаторів у хвилі потрапляють у ROMMON, стек `V-Mismatch` або аномальне зникнення PoE/оптики, наступні кільця автоматично заморожуються до висновку RCA від TAC). У HA-парах ніколи не додавайте Peer A і Peer B одного кампусного ядра в один паралельний скрипт виконання.',
        'Передумови та попередження про операційний ризик: ніколи не запускайте міжнародну кампанію без попереднього аудиту дат EOL/EoSWM обладнання, перевірки сумісності сторонніх оптичних трансиверів SFP щодо DOM/FEC у цільових Release Notes і графіків зупинки OT-цехів. Непогоджене оновлення комутатора розподілу цілодобового заводу під час зміни персоналу ризикує зупинити виробничі лінії навіть при використанні ISSU.',
        'Детермінований відкат: зберігайте попередній `.bin` Gold Image на кожному регіональному сервері дистрибуції та в регіональних комплектах USB ЗІП. Якщо після commit у Ring 1 або Ring 2 виявлено дефект прошивки, негайно заморозьте Wave N+1, розгорніть затверджений гарячий патч SMU за наявності або системно поверніть уражені майданчики за перевіреним SOP `install rollback` чи базовим Gold N-1.'
      ],
      cliTitles: [
        'Робочий процес регіонального попереднього стейджингу та перевірки SHA-512 образу (на комутатор)',
        'Керування хвилями кампанії та матриця попередньої пакетної перевірки Catalyst Center SWIM / автоматизації'
      ],
      expected: 'Simulated evidence: завантаження з регіональних серверів дистрибуції відбуваються на швидкості `>=50 Mbps` у межах регіонального WAN/LAN без впливу на користувачів за 48 год до перемикання; `verify /sha512` підтверджує точний дайджест Gold Image; `show license status` звітує сумісний стан `Smart Licensing Using Policy` (`CSSM`/`CSLU`/`SLR`); а метрики Ring 0/1 залишаються зеленими до відкриття Ring 2.',
      comparisonTable: {
        title: 'Архітектура хвиль розгортання для кампанії на 50 майданчиків / 2 000 комутаторів',
        headers: ['Кільце / Хвиля', 'Охоплення майданчиків', 'Темп виконання та Soak', 'Спеціальні запобіжники'],
        rows: [
          ['Ring 0: Hardware Lab', 'Фізична стійка випробувань C9200/9300/9500', '100% одразу; 7-денний soak', 'Тестує переходи ROMMON/FPGA, пусковий струм PoE та оптику'],
          ['Ring 1: IT Canary', 'Шафи доступу IT/Engineering у HQ', '1–2 шафи/ніч; 5–7-денний soak', 'Інженери на місці; перевірка ISE 802.1X і повернення Wi-Fi AP'],
          ['Ring 2: Standard Branches', 'Регіональні офіси та філії', '5–10 обʼєктів/ніч за місцевим TZ', 'Попередньо завантажені регіональні HTTPS-сервери; таймери auto-abort'],
          ['Ring 3: Regional Cores', 'Пари C9500 SVL / C9400 / C9600 у хабах', '1 обʼєкт/ніч; Peer A -> soak -> Peer B', 'Stateful ISSU/поетапний MOP; виділена консоль OOB + підтримка на місці'],
          ['Ring 4: 24/7 Plants / OT', 'Виробничі лінії та обʼєкти холодного ланцюга', 'Лише планові зупинки заводу', 'Перевірка офлайн-ліцензій SLR, локальні підмінні шасі та USB-набори']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нічна кампанія зупиняється на 12 європейських філіях через таймаути `copy` і значні втрати пакетів на каналах WAN о 01:00 UTC',
          causes: [
            'Усі 12 майданчиків намагалися одночасно викачувати образи по 1.3 GB з єдиного центрального репозиторію в Північній Америці через обмежені WAN-канали філій уже всередині вікна активації.'
          ],
          resolution: [
            'Розгорніть регіональні дзеркала HTTP/SCP (по одному на регіон: EMEA, AMER, APAC) і виконуйте попереднє копіювання образів за 48 годин до вікна з обмеженням смуги (`ip tcp window-size` / клас QoS scavenger).',
            'Ніколи не відкривайте вікно активації, доки `verify /sha512` не підтвердить, що образ уже лежить на локальному flash комутатора.'
          ]
        },
        {
          symptom: 'Оновлені ізольовані заводські комутатори фіксують помилки політики Smart Licensing або блокують вищі швидкості/функції Advantage після переходу з 16.12 на 17.15',
          causes: [
            'IOS-XE 17.3.2+ примусово застосовує Smart Licensing Using Policy (SLP), а ізольований від інтернету завод не мав інстальованого коду авторизації Specific License Reservation (SLR) або доступного ретранслятора CSLU.'
          ],
          resolution: [
            'Перевірте `show license status` на всіх обʼєктах під час підготовки Ring 0/1.',
            'Згенеруйте та встановіть коди авторизації SLR (`license smart reservation install`) на ізольованих обʼєктах OT або скеруйте підключені майданчики на регіональний шлюз CSLU/CSSM до старту оновлення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому кампанія оновлення на 50 майданчиків і 2 000 комутаторів має жорстко розділяти дистрибуцію образів та їх активацію?',
          a: 'Відокремлення дистрибуції (`copy` + `verify /sha512` + `install add`) від активації (`install activate`) прибирає непередбачувану тривалість передачі по WAN, зависання TFTP/HTTPS та збої нестачі flash із живого вікна простою. Якщо філія качає 1.3 GB 40 хвилин або не проходить перевірку flash у вівторок вдень, користувацький трафік не страждає взагалі, а проблему усувають до нічного вікна у пʼятницю.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ви вибудовуєте послідовність кілець розгортання на 50 різнорідних майданчиках, щоб прихований дефект IOS-XE ніколи не вдарив по критичних заводах?',
          a: 'Використовуються прогресивні кільця ризику з обовʼязковими інтервалами спостереження (soak): початок у фізичному стенді випробувань (Ring 0), перехід до внутрішніх пілотних шаф IT/інженерів із локальною підтримкою (Ring 1, 5–7 діб soak), розширення на стандартні регіональні офіси партіями за часовими поясами (Ring 2), потім регіональні ядра (Ring 3), а цілодобові заводи (Ring 4) оновлюються останніми лише під час планових зупинок після 3+ тижнів стабільної роботи парку.',
          difficulty: 'Principal'
        },
        {
          q: 'Які логістичні прорахунки зривають міжнародні кампанії оновлення навіть тоді, коли сама CLI-процедура IOS-XE бездоганна?',
          a: 'Типові не-CLI вбивці кампаній: перевантаження WAN через один центральний сервер образів, прострочені токени Smart Licensing/SLR на ізольованих заводах, несумісні сторонні модулі SFP при суворіших перевірках DOM/FEC, відсутність локальних FAT32 USB-наборів порятунку при потраплянні віддаленого комутатора в ROMMON та неузгоджені національні свята чи зміни персоналу в поясах EMEA/AMER/APAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому обовʼязкова криптографічна перевірка SHA-512 (`verify /sha512`) замість самої лише перевірки розміру файлу після копіювання образів на 2 000 комутаторів?',
          a: 'Обрізаний або пошкоджений на рівні бітів файл `.bin` інколи збігається з приблизним розміром у мегабайтах або зривається посеред розпакування на віддалених членах стеку. `verify /sha512` за секунди перевіряє точний офіційний дайджест Cisco до запуску `install add`, запобігаючи розпакуванню пошкоджених пакетів і блокуванню завантаження в ROMMON.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Проєктування графіка хвиль на 50 майданчиків і маніфесту попереднього стейджингу',
        objectives: [
          'Розподілити 50 майданчиків / 2 000 комутаторів між кільцями Ring 0–4 із реалістичними строками soak і порогами зупинки за радіусом ураження.',
          'Перевірити валідацію SHA-512 та розрахунки пропускної здатності для регіональної дистрибуції.'
        ],
        steps: [
          'Класифікуйте 2 000 комутаторів на 50 обʼєктах (доступ C9200L, стеки C9300, ядра C9500 і 4 ізольовані заводи 24/7) у кільця Ring 0–4.',
          'Розрахуйте сумарний трафік дистрибуції (2 000 x ~1.3 GB) і сплануйте регіональні HTTPS-сервери на континент із стейджингом за T-48h до активації.',
          'Задайте кількісні критерії паузи (зупинка кампанії, якщо >2% комутаторів не проходять перевірки boot/PoE/LACP) та готовність Smart Licensing (`CSSM`/`CSLU`/`SLR`).',
          'Складіть відомість регіонального холодного ЗІП-комплекту (попередньо прошиті C9200L/C9300/C9500, оптика, флешки FAT32 USB, консольні адаптери).'
        ]
      }
    },
    {
      title: 'Prowadzenie międzynarodowej kampanii cyklu życia firmware dla 50 lokalizacji i 2 000 przełączników',
      designBrief: 'Zaprojektuj i nadzoruj globalną wieloregionalną kampanię aktualizacji firmware Catalyst 9000 w 50 lokalizacjach na 2 000 przełącznikach przy użyciu etapowych pierścieni wdrożeniowych, standaryzacji Gold Star, regionalnej dystrybucji obrazów, zgodności Smart Licensing oraz logistyki części zapasowych.',
      overview: 'Aktualizacja 2 przełączników w weekend to zadanie CLI; aktualizacja 2 000 przełączników Catalyst 9200, 9300 i 9500 w 50 biurach, magazynach i fabrykach pracujących 24/7 w EMEA, Amerykach i APAC to program inżynierii systemów operacyjnych. Skuteczni architekci Principal eliminują rozproszenie wersji jednym wydaniem Gold Star rekomendowanym przez Cisco TAC, wdrażają zmiany przez pierścienie oparte na ryzyku (Lab -> IT Canary -> Branch -> Core -> 24/7 Manufacturing), unikają wysycenia łączy WAN dzięki regionalnym serwerom dystrybucji, walidują zgodność Smart Licensing/CSSM oraz przygotowują wsparcie OOB i zimne zestawy zapasowe.',
      keyConcepts: [
        {
          term: 'Model falowy / pierścieniowy oparty na ryzyku',
          detail: 'Podziel wdrożenie na ścisłe fale bramkowane okresem wygrzewania (soak): Ring 0 (sprzętowy lab burn-in, 7 dni), Ring 1 (pilotażowe piętra IT/HQ z obecnością inżynierów, 5–7 dni), Ring 2 (standardowe oddziały niskiego ryzyka, 5–10 lokalizacji/noc w lokalnych strefach czasowych), Ring 3 (regionalne rdzenie dystrybucyjne / SVL, jedna lokalizacja na noc) oraz Ring 4 (fabryki 24/7 i obiekty kliniczne wyłącznie w planowanych postojach zakładu).'
        },
        {
          term: 'Standaryzacja Gold Image i kontrola sum kontrolnych',
          detail: 'Skonsoliduj rozbieżne wersje w oddziałach do jednego rekomendowanego przez Cisco TAC wydania LTS Gold Star (np. IOS-XE 17.12.x lub 17.15.x MD) przypisanego czysto do SKU (`cat9k_lite_iosxe` dla C9200 wobec `cat9k_iosxe` dla C9300/9400/9500/9600), z opublikowanymi sumami SHA-512 weryfikowanymi na każdym przełączniku przed aktywacją.'
        },
        {
          term: 'Regionalne serwery dystrybucji SCP/HTTPS i wcześniejszy staging',
          detail: 'Przesyłanie 2 000 x 1.3 GB obrazów (~2.6 TB) z jednego centralnego serwera w HQ wysyca łącza WAN oddziałów i wywołuje timeouty okien serwisowych. Wdróż regionalne serwery plików HTTP/HTTPS/SCP (lub regionalne serwery dystrybucji Catalyst Center SWIM) na każdym kontynencie i wykonuj fazę Distribution (`install add` / kopiowanie obrazu) na 24–72 godziny przed oknem aktywacji.'
        },
        {
          term: 'Gotowość Smart Licensing (CSSM / CSLU / SLR)',
          detail: 'Przejście powyżej IOS-XE 17.3.2+ wprowadza Smart Licensing Using Policy (SLP), wymagając osiągalnej synchronizacji chmurowej CSSM, lokalnego narzędzia Cisco Smart License Utility (CSLU) albo rezerwacji Specific License Reservation (SLR) w izolowanych fabrykach OT. Nieskontrolowany dryf licencji grozi naruszeniami zgodności lub zablokowaniem zaawansowanych funkcji po aktualizacji.'
        },
        {
          term: 'Regionalne zimne zestawy zapasowe, nośniki ratunkowe USB i instrukcje stref czasowych',
          detail: 'Rozmieść z wyprzedzeniem co najmniej jedną wstępnie wgraną jednostkę zapasową na rodzinę platform (C9200L/C9300/C9500), zapasowe zasilacze PSU/wkładki SFP, adaptery konsolowe oraz opisane pendrive FAT32 z Gold Image w każdym regionalnym hubie. Planuj cięcia fal wyłącznie poza godzinami pracy każdej lokalizacji z lokalnymi kontaktami i mostkami OOB.'
        }
      ],
      architectureDetails: [
        'Rozdział dwóch faz (Distribute kontra Activate): oddziel masowy transfer plików (`copy https://...` + `verify /sha512` + `install add`) od okna restartowego (`install activate` + `install commit`). Wcześniejszy staging obrazów w noce robocze z kilkudniowym wyprzedzeniem sprawia, że w oknie serwisowym 0 minut schodzi na pobieranie przez WAN, a błędy braku pamięci flash lub uszkodzonej sumy wykrywane są zanim zgaśnie choć jeden port użytkownika.',
        'Limity promienia rażenia i reguły kwarantanny awarii: egzekwuj ścisły próg zatrzymania kampanii (przykładowo, jeśli >2% przełączników w fali wpadnie do ROMMON, zgłosi `V-Mismatch` na stosie albo utraci PoE/optykę, automatycznie wstrzymaj kolejne pierścienie do czasu analizy RCA przez TAC). W parach HA nigdy nie łącz Peer A i Peer B tego samego rdzenia kampusu w jednym równoległym wsadzie skryptu.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wypychaj międzynarodowej kampanii bez wcześniejszego audytu dat EOL/EoSWM sprzętu, sprawdzenia zgodności wkładek SFP innych firm dla DOM/FEC w docelowych Release Notes oraz harmonogramów przestojów OT fabryk. Niezapowiedziana aktualizacja przełącznika dystrybucyjnego fabryki 24/7 podczas zmiany załogi grozi zatrzymaniem linii produkcyjnych nawet przy ISSU.',
        'Deterministyczny rollback: utrzymuj poprzedni plik `.bin` Gold Image na każdym regionalnym serwerze dystrybucji oraz w regionalnych zestawach USB. Jeśli po zatwierdzeniu w Ring 1 lub Ring 2 ujawni się błąd oprogramowania, natychmiast zamroź Wave N+1, wdróż zatwierdzoną gorącą poprawkę SMU jeśli jest dostępna lub systematycznie wycofaj dotknięte lokalizacje zgodnie ze sprawdzoną procedurą `install rollback` bądź bazą Gold N-1.'
      ],
      cliTitles: [
        'Regionalny staging wstępny oraz weryfikacja integralności SHA-512 obrazu (na przełącznik)',
        'Zarządzanie falami i macierz wstępnych kontroli wsadowych Catalyst Center SWIM / automatyzacji'
      ],
      expected: 'Simulated evidence: pobieranie z regionalnych serwerów dystrybucji osiąga `>=50 Mbps` w regionalnym WAN/LAN przy zerowym wpływie na użytkowników 48h przed przełączeniem; `verify /sha512` potwierdza dokładny skrót Gold Image; `show license status` wykazuje zgodny stan `Smart Licensing Using Policy` (`CSSM`/`CSLU`/`SLR`); a metryki Ring 0/1 pozostają zielone przed odblokowaniem Ring 2.',
      comparisonTable: {
        title: 'Architektura fal wdrożeniowych dla kampanii 50 lokalizacji / 2 000 przełączników',
        headers: ['Pierścień / Fala', 'Zakres lokalizacji', 'Tempo wykonania i Soak', 'Specjalne zabezpieczenia'],
        rows: [
          ['Ring 0: Hardware Lab', 'Fizyczny stelaż testowy C9200/9300/9500', '100% od razu; 7 dni soak', 'Testuje przeskoki ROMMON/FPGA, udar prądowy PoE i optykę'],
          ['Ring 1: IT Canary', 'Szafy dostępowe IT/Engineering w HQ', '1–2 szafy/noc; 5–7 dni soak', 'Inżynierowie na miejscu; sprawdza ISE 802.1X i powrót Wi-Fi AP'],
          ['Ring 2: Standard Branches', 'Biura regionalne i oddziały', '5–10 lokalizacji/noc wg strefy czasowej', 'Wstępnie rozesłane obrazy z serwerów HTTPS; timery auto-abort'],
          ['Ring 3: Regional Cores', 'Pary C9500 SVL / C9400 / C9600 w hubach', '1 lokalizacja/noc; Peer A -> soak -> Peer B', 'Stateful ISSU/etapowy MOP; dedykowana konsola OOB + smart-hands'],
          ['Ring 4: 24/7 Plants / OT', 'Linie produkcyjne i obiekty łańcucha chłodniczego', 'Wyłącznie planowe postoje zakładu', 'Kontrola licencji offline SLR, lokalne zapasy na miejscu i zestawy USB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nocna kampania zacina się w 12 europejskich oddziałach z powodu timeoutów `copy` i dużych strat pakietów na łączach WAN o 01:00 UTC',
          causes: [
            'Wszystkie 12 lokalizacji próbowało jednocześnie pobierać obrazy po 1.3 GB z jednego centralnego repozytorium w Ameryce Północnej przez obciążone łącza WAN oddziałów już wewnątrz okna aktywacji.'
          ],
          resolution: [
            'Wdróż regionalne serwery lustrzane HTTP/SCP (po jednym na region: EMEA, AMER, APAC) i wykonuj kopiowanie obrazów 48 godzin przed oknem z ograniczeniem pasma (`ip tcp window-size` / klasa QoS scavenger).',
            'Nigdy nie otwieraj okna aktywacji, dopóki `verify /sha512` nie potwierdzi, że obraz znajduje się już w lokalnym flashu przełącznika.'
          ]
        },
        {
          symptom: 'Zaktualizowane odizolowane przełączniki fabryczne zgłaszają błędy polityki Smart Licensing lub blokują wyższą przepustowość i funkcje Advantage po przejściu z 16.12 na 17.15',
          causes: [
            'IOS-XE 17.3.2+ wymusza Smart Licensing Using Policy (SLP), a odcięty od internetu zakład nie posiadał zainstalowanego kodu autoryzacji Specific License Reservation (SLR) ani osiągalnego przekaźnika CSLU.'
          ],
          resolution: [
            'Zbadaj `show license status` we wszystkich lokalizacjach podczas przygotowań Ring 0/1.',
            'Wygeneruj i zainstaluj kody autoryzacyjne SLR (`license smart reservation install`) w izolowanych zakładach OT albo skieruj podłączone lokalizacje na regionalną bramkę CSLU/CSSM przed aktualizacją.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego kampania aktualizacji 50 lokalizacji i 2 000 przełączników musi rygorystycznie rozdzielać dystrybucję obrazów od ich aktywacji?',
          a: 'Oddzielenie dystrybucji (`copy` + `verify /sha512` + `install add`) od aktywacji (`install activate`) usuwa nieprzewidywalny czas przesyłu po WAN, zawieszenia TFTP/HTTPS i błędy braku miejsca flash z żywego okna przestoju. Jeśli oddział pobiera 1.3 GB przez 40 minut albo oblewa test flash we wtorek po południu, żaden ruch użytkowników nie cierpi, a usterkę usuwa się przed piątkową nocą serwisową.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak układasz kolejność pierścieni wdrożeniowych w 50 zróżnicowanych lokalizacjach, aby ukryta wada IOS-XE nigdy nie uderzyła w krytyczne zakłady produkcyjne?',
          a: 'Stosuje się progresywne pierścienie ryzyka z obowiązkowym czasem wygrzewania (soak): start na fizycznej ławie testowej (Ring 0), przejście do wewnętrznych szaf pilotażowych IT/inżynierii z pomocą na miejscu (Ring 1, 5–7 dni soak), rozszerzenie na biura niskiego ryzyka grupowane według stref czasowych (Ring 2), następnie rdzenie regionalne (Ring 3), a fabryki 24/7 (Ring 4) aktualizowane są na końcu wyłącznie w planowanych postojach po ponad 3 tygodniach stabilnej pracy floty.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie błędy logistyczne potrafią wykoleić międzynarodowe kampanie aktualizacji nawet wtedy, gdy sama procedura CLI IOS-XE jest bezbłędna?',
          a: 'Najczęstsze pułapki pozatechniczne to przeciążenie WAN z jednego centralnego serwera obrazów, wygasłe tokeny Smart Licensing/SLR w izolowanych fabrykach, niezgodne wkładki SFP firm trzecich przy ostrzejszej kontroli DOM/FEC, brak lokalnych zestawów ratunkowych FAT32 USB gdy zdalny przełącznik trafi do ROMMON oraz nieskoordynowane lokalne święta lub zmiany załóg w strefach EMEA/AMER/APAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego narzucasz kryptograficzną weryfikację SHA-512 (`verify /sha512`) zamiast polegać wyłącznie na sprawdzaniu rozmiaru pliku po skopiowaniu obrazów na 2 000 przełączników?',
          a: 'Urwany lub uszkodzony bitowo plik `.bin` może mieć przybliżony rozmiar w megabajtach albo zawieść dopiero w połowie rozpakowywania na zdalnych członkach stosu. `verify /sha512` w kilka sekund weryfikuje zgodność z oficjalnym skrótem Cisco przed `install add`, zapobiegając rozpakowaniu uszkodzonych pakietów i blokadom rozruchu w ROMMON.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zaprojektuj harmonogram fal dla 50 lokalizacji i manifest wstępnego stagingu',
        objectives: [
          'Przypisać 50 lokalizacji / 2 000 przełączników do pierścieni Ring 0–4 z realistycznymi czasami soak i progami zatrzymania.',
          'Zweryfikować walidację SHA-512 oraz kalkulacje przepustowości regionalnej dystrybucji.'
        ],
        steps: [
          'Rozdziel 2 000 przełączników w 50 lokalizacjach (dostęp C9200L, stosy C9300, rdzenie C9500 i 4 izolowane zakłady 24/7) pomiędzy Ring 0–4.',
          'Policz całkowity wolumen dystrybucji (2 000 x ~1.3 GB) i przypisz regionalne serwery HTTPS na kontynent ze stagingiem T-48h przed aktywacją.',
          'Określ ilościowe kryteria wstrzymania (przerwanie kampanii przy >2% przełączników oblewających kontrolę boot/PoE/LACP) oraz gotowość Smart Licensing (`CSSM`/`CSLU`/`SLR`).',
          'Przygotuj zestawienie materiałowe regionalnego zimnego zapasu (wstępnie wgrane C9200L/C9300/C9500, optyka, pendrive FAT32 USB, przejściówki konsolowe).'
        ]
      }
    }
  );

  // =========================================================================
  // 7. c9k-cap-c9500-modernization-hld
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-cap-c9500-modernization-hld',
    {
      title: 'Капстоун HLD: Міграція застарілого ядра на 2x C9500-48Y4C SVL проти незалежного маршрутизованого L3-ядра',
      designBrief: 'Оцініть і спроєктуйте оновлення корпоративного кампусного ядра зі старих шасійних комутаторів на пару Catalyst 9500-48Y4C StackWise Virtual (SVL) порівняно з парою незалежного маршрутизованого L3-ядра, збалансувавши простоту IDF MEC, інтеграцію VRF із міжмережевим екраном і WAN та радіус ураження спільної площини керування.',
      overview: 'Модернізація застарілого кампусного ядра класу 6500/4500/3850 на пару комутаторів Catalyst 9500-48Y4C ставить ключову архітектурну дилему High-Level Design (HLD): розгорнути StackWise Virtual (SVL), щоб надати єдину логічну площину керування розподілу з підтримкою active-active Multi-Chassis EtherChannel (MEC) для стеків IDF Catalyst 9300 і міжмережевих екранів Active/Passive, АБО запустити два повністю незалежні маршрутизатори/комутатори ядра L3 ECMP, повністю прибравши спільну долю площини керування. Principal-архітектори мають узгодити щільність портів і UADP 3.0 ASIC на C9500-48Y4C, сегментацію VRF, подвійне підключення NGFW та збіжність OSPF/BGP із реальними обмеженнями brownfield-інфраструктури, а не сліпою догмою.',
      keyConcepts: [
        {
          term: 'Апаратна архітектура Catalyst 9500-48Y4C та UADP 3.0',
          detail: 'Забезпечує 48 портів 1G/10G/25G SFP28 плюс 4 аплайнки 40G/100G QSFP28 (до 3.2 Tbps комутаційної ємності / 1.6 Tbps full-duplex) на базі двох ASIC UADP 3.0, резервовані гарячозамінні блоки живлення і вентилятори, підтримку Network Advantage для SVL/BGP/EVPN та уніфіковане централізоване просування L2/L3.'
        },
        {
          term: 'Варіант A: Єдине ядро 2x C9500-48Y4C StackWise Virtual (SVL)',
          detail: 'Обʼєднує обидва комутатори в одну логічну площину керування (`Active` + `Standby Hot`). Усуває заблоковані STP-аплайнки та таймери HSRP/VRRP шляхом термінування всіх стеків IDF C9300 через active-active LACP MEC (`Po`), безперешкодно працює з розтягнутими brownfield L2 VLAN під час поетапної міграції та підтримує Stateful ISSU між вузлами SVL.'
        },
        {
          term: 'Варіант B: Пара незалежного маршрутизованого L3-ядра (нуль спільної долі)',
          detail: 'Запускає два автономні комутатори C9500-48Y4C з окремими площинами керування, зʼєднаними маршрутизованими L3-лінками (`OSPF`/`BGP` ECMP + `BFD`). Повністю ізолює помилки control plane IOS-XE і дає змогу виконувати холодні оновлення Install-режиму на одному комутаторі без будь-якої SSO-залежності від сусіда — вимагаючи L3 Routed Access у IDF або EVPN/HSRP за потреби збереження старого L2.'
        },
        {
          term: 'Подвійне підключення Active/Passive NGFW та сегментація Multi-VRF',
          detail: 'Термінуйте кампусні зони VRF-lite або EVPN (`CORP_VRF`, `OT_VRF`, `GUEST_VRF`, `DMZ_VRF`) через виділені транки LACP 10G/25G до пари Active/Passive Enterprise NGFW HA. У SVL один рознесений Port-Channel LACP підключає обидва шасі C9500 до кожного брандмауера; у незалежному L3-ядрі на кожному комутаторі ядра використовують окремі маршрутизовані транзитні VLAN/лінки для пірингу OSPF/BGP з активним брандмауером.'
        },
        {
          term: 'Андерлей OSPF Area 0 і збіжність Dual-WAN BGP Edge',
          detail: 'Налаштуйте OSPF `auto-cost reference-bandwidth 100000` (база 100 Gbps), щоб лінки 100G, 25G і 10G отримували коректні метрики вартості, застосовуйте маршрутизовані `/31` point-to-point аплайнки (`ip ospf network point-to-point`) до прикордонних WAN-маршрутизаторів і чисто анонсуйте кампусні агрегати в eBGP/iBGP.'
        }
      ],
      architectureDetails: [
        'Виконавче обґрунтування компромісів (SVL проти Routed L3 Core): обирайте **2x C9500-48Y4C SVL**, коли 15–40 існуючих шаф IDF C9300 залежать від успадкованих L2 VLAN (принтери, будівельні системи BMS, голосові VLAN між поверхами), які неможливо переадресувати в routed access за одну ніч — SVL зберігає балансування L2 MEC без жодного заблокованого аплайнка. Обирайте **Independent Routed L3 Core** на нових обʼєктах або при EVPN/L3-доступі в IDF, де пріоритетом є максимальна ізоляція радіуса ураження без спільної площини керування.',
        'Бюджет портів і масштабування резервування на C9500-48Y4C: виділяйте `2x 100G` (`Hu1/0/49-50` та `Hu2/0/49-50`) виключно під крос-лінки SVL по різних темних волокнах, залишаючи `Hu1/0/51-52` і `Hu2/0/51-52` для 100G-аплайнків WAN/ЦОД і до 40 портів 25G SFP28 на комутатор під IDF MEC + NGFW + сервіси (`Twe1/0/47-48` під Fast Hello DAD). Увага: C9500-48Y4C має максимум 4 порти 100G QSFP28 на шасі — не перевантажуйте бюджет 100G, якщо потрібні також 4x 100G аплайнки до ЦОД (розглядайте C9500-32C або C9600, якщо потрібно >2x 100G не-SVL аплайнків на шасі).',
        'Передумови та попередження про операційний ризик: вибір SVL обмінює фізичну ізоляцію на єдину control plane — програмний збій Active IPC, помилка налаштування `stackwise-virtual` або одночасний обрив оптик SVL і DAD викликають split-brain ізоляцію. Обовʼязково вимагайте дубльованого живлення (незалежні вводи ДБЖ A+B на кожне шасі), однакових ліцензій Network Advantage і двох рознесених механізмів DAD до підписання проєкту.',
        'Детермінований відкат: проєктуйте HLD-міграцію з паралельним стендовим розгортанням (монтаж, burn-in, офлайн-перевірка SVL/OSPF/BGP поряд зі старим ядром) та тимчасовим L2/L3-мостом, щоб володіння шлюзами SVI могло чисто повернутися на застаріле ядро в межах вікна RRTB при збої критичного VRF або маршрутизації NGFW.'
      ],
      cliTitles: [
        'Еталон HLD Варіанту A: глобальний профіль VRF, OSPF і BGP на парі 2x C9500-48Y4C SVL',
        'Альтернатива HLD Варіанту B: лінк пірингу та профіль ECMP незалежного маршрутизованого L3-ядра'
      ],
      expected: 'Simulated evidence: Варіант A (`SVL`) консолідує C9500-A і C9500-B в єдиний домен SSO `Active`/`Standby`, термінуючи LACP MEC від IDF і NGFW на обох комутаторах; Варіант B (`Independent L3`) підтримує ізольовані домени маршрутизації з подвійними рівноцінними шляхами ECMP `100G/25G` (`auto-cost reference-bandwidth 100000`) без спільної залежності перезавантаження control plane.',
      comparisonTable: {
        title: 'Матриця архітектурних рішень HLD кампусного ядра: 2x C9500-48Y4C SVL проти незалежного L3-ядра',
        headers: ['Критерій оцінки', 'Варіант A: 2x C9500-48Y4C SVL', 'Варіант B: Незалежне маршрутизоване L3-ядро'],
        rows: [
          ['Радіус ураження площини керування', 'Спільна площина керування (SSO Active/Standby)', 'Повністю ізольовані площини керування (нуль спільної долі)'],
          ['Інтеграція з доступом IDF', 'L2/L3 MEC (`Po`) без заблокованих аплайнків STP', 'Вимагає L3 Routed Access або EVPN (або HSRP+STP)'],
          ['Подвійне підключення HA-брандмауера', 'Нативний міжшасійний LACP MEC до Active/Passive NGFW', 'Окремі маршрутизовані L3 транзитні лінки + OSPF/BGP на кожне ядро'],
          ['Профіль переривань при оновленні', 'Stateful ISSU (`<200ms` SSO з застереженнями)', 'Повний ізольований холодний Install-рестарт на Switch A, поки B тримає 100%'],
          ['Найкращий сценарій застосування', 'Модернізація brownfield L2-у-L3 кампусу з IDF на C9300', 'Новий кампус L3-доступу / EVPN із максимальним пріоритетом ізоляції']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після міграції кампусного ядра на C9500-48Y4C SVL протокол OSPF рівномірно балансує трафік між старим 10G WAN-лінком і новим 100G аплайнком ядра',
          causes: [
            'Стандартна базова пропускна здатність OSPF у Cisco IOS-XE `auto-cost reference-bandwidth` залишилася на значенні `100` (100 Mbps), призначаючи однакову вартість `1` для всіх інтерфейсів 1G, 10G, 25G та 100G.'
          ],
          resolution: [
            'Налаштуйте `auto-cost reference-bandwidth 100000` (база 100 Gbps) узгоджено в кожному процесі OSPF на обох ядрах, NGFW і прикордонних WAN-маршрутизаторах.',
            'Перевірте через `show ip ospf interface brief`, що вартість становить `1` на 100G, `4` на 25G і `10` на 10G лінках.'
          ]
        },
        {
          symptom: 'Керівництво замовника на фінальному ревʼю відхиляє Варіант B (незалежне L3-ядро), бо 12 складських поверхів використовують один старий L2 VLAN для принтерів і турнікетів',
          causes: [
            'Чистий L3 Routed Access ізолює кожну шафу IDF у власну L3-підмережу і не може розтягувати старий широкомовний L2 VLAN між будівлями без впровадження BGP EVPN VXLAN або повернення до SVL.'
          ],
          resolution: [
            'Чесно представте замовнику два життєздатні шляхи HLD: або обрати Варіант A (SVL) для чистої роботи розтягнутих L2 VLAN поверх L2 MEC до модернізації застосунків, або розгорнути BGP EVPN VXLAN поверх Варіанта B, якщо сувора ізоляція площин керування та мобільність L2 є одночасно обовʼязковими.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Principal-архітектор свідомо обере незалежне маршрутизоване L3-ядро замість 2x C9500-48Y4C StackWise Virtual, і коли SVL усе ж є кращим вибором?',
          a: 'Обирайте незалежне L3-ядро, коли найважливішою є ізоляція радіуса ураження — жоден баг спільної площини керування, ризик split-brain чи обмеження сумісності ISSU не покладе обидва комутатори ядра водночас, а кожен комутатор оновлюється холодним Install незалежно, поки другий обслуговує 100% трафіку. Обирайте SVL, коли існуючим IDF потрібні розтягнуті L2 VLAN або прості active-active MEC-аплайнки без складності кампусного EVPN.',
          difficulty: 'Principal'
        },
        {
          q: 'Під час проєктування ядра 2x C9500-48Y4C SVL яке фізичне портове вузьке місце одразу обмежує розширення 100G?',
          a: 'Кожен Catalyst 9500-48Y4C має лише 4 порти 40G/100G QSFP28 (`Hu1/0/49-52`). Виділення 2 портів 100G (`49-50`) під рознесені крос-лінки SVL залишає лише 2 аплайнки 100G на шасі (`51-52`). Якщо кампус вимагає одночасно дубльованих 100G підключень і до пари WAN-маршрутизаторів, і до багатоканального 100G спайну ЦОД, доведеться підніматися до C9500-32C або модульного C9600.',
          difficulty: 'Principal'
        },
        {
          q: 'Як підключити подвійно зарезервовані Active/Passive NGFW до ядра 2x C9500-48Y4C SVL для `CORP_VRF` та `OT_VRF`, не створивши петель маршрутизації?',
          a: 'Підʼєднайте кожен вузол HA NGFW до обох комутаторів C9500 SVL через міжшасійний LACP Port-Channel із тегованими 802.1Q суб-інтерфейсами для кожної зони безпеки (`CORP_TRANSIT`, `OT_TRANSIT`, `GUEST_TRANSIT`). Завершуйте кожну зону у відповідному VRF на C9500 (`CORP_VRF`, `OT_VRF`) та встановлюйте піринг OSPF або eBGP суворо в межах кожного VRF, щоб міжзоновий трафік схід-захід примусово проходив через політики NGFW.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому налаштування `auto-cost reference-bandwidth 100000` (або `1000000`) слід стандартизувати в усіх кампусах при переході на ядра Catalyst 9500 25G/100G?',
          a: 'За базової пропускної здатності 100 Mbps за замовчуванням усі канали — 1G, 10G, 25G і 100G — отримують однакову вартість OSPF, рівну `1`. Це змушує OSPF вважати резервний лінк 1G/10G рівноцінним магістралі 100G, породжуючи асиметричні перевантаження й втрати пакетів, доки reference bandwidth не перевищить найшвидший інтерфейс.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Порівняння архітектур HLD — C9500 SVL проти незалежного L3-ядра',
        objectives: [
          'Змоделювати топології SVL та незалежного L3-ядра із сегментацією `CORP_VRF`/`OT_VRF` і reference-bandwidth `100000` в OSPF.',
          'Кількісно оцінити бюджети портів 100G/25G та радіус впливу відмови при перезавантаженні одного шасі.'
        ],
        steps: [
          'Складіть таблицю розподілу портів C9500-48Y4C з урахуванням 2x 100G SVL, 2x 100G WAN/ЦОД, 24x IDF MEC, транків NGFW HA та портів DAD.',
          'Порівняйте поведінку при відмові в CML під час перезавантаження Core Switch 2 у режимі SVL ISSU проти незалежного L3 OSPF/BFD ECMP.',
          'Переконайтеся, що `auto-cost reference-bandwidth 100000` чітко розрізняє шляхи 100G (вартість 1), 25G (вартість 4) і 10G (вартість 10) у `show ip ospf route`.',
          'Підготуйте короткий виконавчий звіт HLD на затвердження, обґрунтувавши вибір SVL проти Independent L3 з огляду на обмеження L2 VLAN замовника.'
        ]
      }
    },
    {
      title: 'Projekt końcowy HLD: Migracja starego rdzenia na 2x C9500-48Y4C SVL kontra niezależny rdzeń L3',
      designBrief: 'Oceń i zaprojektuj modernizację korporacyjnego rdzenia kampusu ze starych przełączników modułowych na parę Catalyst 9500-48Y4C StackWise Virtual (SVL) wobec pary niezależnego trasowanego rdzenia L3, równoważąc prostotę IDF MEC, integrację VRF z zaporą NGFW/WAN oraz promień rażenia współdzielonej płaszczyzny sterowania.',
      overview: 'Modernizacja przestarzałego rdzenia kampusu klasy 6500/4500/3850 do pary przełączników Catalyst 9500-48Y4C stawia fundamentalny wybór High-Level Design (HLD): wdrożyć StackWise Virtual (SVL), aby zaprezentować jedną logiczną płaszczyznę sterowania dystrybucji wspierającą active-active Multi-Chassis EtherChannel (MEC) dla stosów IDF Catalyst 9300 i zapór Active/Passive, ALBO uruchomić dwa całkowicie niezależne przełączniki rdzeniowe L3 ECMP bez wspólnego losu płaszczyzny sterowania. Architekt Principal musi dopasować gęstość portów i ASIC UADP 3.0 w C9500-48Y4C, segmentację VRF, podwójne podłączenie NGFW oraz konwergencję OSPF/BGP do realnych uwarunkowań zastanej sieci, a nie sztywnych dogmatów.',
      keyConcepts: [
        {
          term: 'Architektura sprzętowa Catalyst 9500-48Y4C i UADP 3.0',
          detail: 'Oferuje 48 portów 1G/10G/25G SFP28 oraz 4 uplinki 40G/100G QSFP28 (do 3.2 Tbps wydajności przełączania / 1.6 Tbps full-duplex) napędzane dwoma układami ASIC UADP 3.0, nadmiarowe zasilacze i wentylatory hot-swap, licencję Network Advantage dla SVL/BGP/EVPN i ujednolicone scentralizowane przekazywanie L2/L3.'
        },
        {
          term: 'Opcja A: Zunifikowany rdzeń 2x C9500-48Y4C StackWise Virtual (SVL)',
          detail: 'Scala oba przełączniki w jedną logiczną płaszczyznę sterowania (`Active` + `Standby Hot`). Eliminuje zablokowane uplinki STP i timery HSRP/VRRP przez terminację wszystkich stosów IDF C9300 w active-active LACP MEC (`Po`), bezproblemowo obsługuje rozciągnięte zastane sieci L2 VLAN podczas etapowej migracji i umożliwia Stateful ISSU między węzłami SVL.'
        },
        {
          term: 'Opcja B: Para niezależnego trasowanego rdzenia L3 (zero wspólnego losu)',
          detail: 'Uruchamia dwa samodzielne przełączniki C9500-48Y4C z odrębnymi płaszczyznami sterowania spiętymi łączami trasowanymi L3 (`OSPF`/`BGP` ECMP + `BFD`). Całkowicie izoluje błędy control plane IOS-XE i pozwala na pełny zimny restart aktualizacyjny Install na jednym rdzeniu bez żadnej zależności SSO od drugiego — wymagając jednak L3 Routed Access w IDF albo EVPN/HSRP przy konieczności zachowania starego L2.'
        },
        {
          term: 'Podwójne podłączenie Active/Passive NGFW i segmentacja Multi-VRF',
          detail: 'Zakończ strefy VRF-lite lub EVPN kampusu (`CORP_VRF`, `OT_VRF`, `GUEST_VRF`, `DMZ_VRF`) dedykowanymi trunkami LACP 10G/25G do pary Active/Passive Enterprise NGFW HA. W SVL pojedynczy dzielony Port-Channel LACP łączy oba przełączniki C9500 z każdą zaporą; przy niezależnym rdzeniu L3 stosuje się osobne trasowane tranzytowe VLAN-y/łącza L3 na każdym rdzeniu do sąsiedztwa OSPF/BGP z aktywną zaporą.'
        },
        {
          term: 'Podkład OSPF Area 0 i konwergencja brzegu Dual-WAN BGP',
          detail: 'Skonfiguruj `auto-cost reference-bandwidth 100000` (baza 100 Gbps), aby łącza 100G, 25G i 10G otrzymywały spójne metryki kosztu, stosuj trasowane uplinki punkt-punkt `/31` (`ip ospf network point-to-point`) do routerów brzegowych WAN i czysto rozgłaszaj agregaty kampusu do eBGP/iBGP.'
        }
      ],
      architectureDetails: [
        'Uzasadnienie kompromisów dla zarządu (SVL kontra Routed L3 Core): wybierz **2x C9500-48Y4C SVL**, gdy 15–40 istniejących szaf IDF C9300 opiera się na starych sieciach L2 VLAN (drukarki, systemy BMS, głosowe VLAN między piętrami), których nie da się z dnia na dzień przeadresować na routed access — SVL zachowuje równoważenie L2 MEC bez zablokowanych uplinków. Wybierz **Independent Routed L3 Core**, gdy nowe obiekty lub dostępy EVPN/L3 w IDF pozwalają na pełną izolację promienia rażenia bez współdzielonej płaszczyzny sterowania.',
        'Budżet portów i skalowanie nadmiarowości na C9500-48Y4C: przypisz `2x 100G` (`Hu1/0/49-50` i `Hu2/0/49-50`) wyłącznie pod połączenia SVL poprowadzone osobnymi trasami ciemnego włókna, pozostawiając `Hu1/0/51-52` oraz `Hu2/0/51-52` dla uplinków 100G WAN/DC i do 40 portów 25G SFP28 na przełącznik pod IDF MEC + NGFW + usługi (`Twe1/0/47-48` dedykowane pod Fast Hello DAD). Uwaga: C9500-48Y4C ma maksymalnie 4 porty 100G QSFP28 na obudowę — nie przeciążaj budżetu 100G, jeśli potrzebujesz też 4x 100G uplinków do DC (rozważ C9500-32C lub modularny C9600 przy >2x 100G nie-SVL na obudowę).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wdrożenie SVL wymienia separację fizyczną na wspólną płaszczyznę sterowania — błąd oprogramowania w Active IPC, błędna konfiguracja `stackwise-virtual` albo jednoczesne przerwanie włókien SVL i DAD grozi izolacją split-brain. Zawsze wymuszaj nadmiarowe zasilanie (niezależne tory UPS A+B na każdą obudowę), jednolite licencje Network Advantage i dwa rozdzielone fizycznie mechanizmy DAD przed zatwierdzeniem projektu.',
        'Deterministyczny rollback: zaprojektuj migrację HLD z równoległą budową i wygrzewaniem na boku (montaż, burn-in, testy offline SVL/OSPF/BGP obok starego rdzenia) oraz tymczasowym mostkiem tranzytowym L2/L3, tak aby bramy SVI mogły wrócić czysto na stary rdzeń w budżecie RRTB przy awarii krytycznego VRF lub routingu NGFW.'
      ],
      cliTitles: [
        'Wzorzec HLD Opcja A: globalny profil VRF, OSPF i BGP rdzenia 2x C9500-48Y4C SVL',
        'Alternatywa HLD Opcja B: łącze partnerskie i profil ECMP niezależnego trasowanego rdzenia L3'
      ],
      expected: 'Simulated evidence: Opcja A (`SVL`) konsoliduje C9500-A i C9500-B w jedną domenę SSO `Active`/`Standby` kończącą MEC LACP z IDF i NGFW na obu przełącznikach; Opcja B (`Independent L3`) utrzymuje odizolowane domeny routingu z podwójnymi równokosztowymi ścieżkami ECMP `100G/25G` (`auto-cost reference-bandwidth 100000`) i zerową wspólną zależnością restartu control plane.',
      comparisonTable: {
        title: 'Macierz decyzji HLD rdzenia kampusu: 2x C9500-48Y4C SVL kontra niezależny rdzeń L3',
        headers: ['Kryterium oceny', 'Opcja A: 2x C9500-48Y4C SVL', 'Opcja B: Niezależny trasowany rdzeń L3'],
        rows: [
          ['Promień rażenia control plane', 'Współdzielona płaszczyzna sterowania (SSO Active/Standby)', 'W pełni odizolowane płaszczyzny sterowania (zero wspólnego losu)'],
          ['Integracja dostępu IDF', 'L2/L3 MEC (`Po`) z zerem zablokowanych uplinków STP', 'Wymaga L3 Routed Access lub EVPN (albo HSRP+STP)'],
          ['Podwójne podpięcie HA zapory NGFW', 'Natywny międzyobudowowy LACP MEC do Active/Passive NGFW', 'Oddzielne trasowane łącza tranzytowe L3 + OSPF/BGP na każdy rdzeń'],
          ['Profil zakłóceń przy aktualizacji', 'Stateful ISSU (`<200ms` SSO z zastrzeżeniami)', 'Pełny izolowany zimny restart Install na Switch A, gdy B obsługuje 100%'],
          ['Najlepsze dopasowanie korporacyjne', 'Modernizacja zastanej sieci L2-do-L3 z IDF na C9300', 'Nowy kampus L3 access / EVPN maksymalizujący izolację']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po migracji rdzenia kampusu na C9500-48Y4C SVL routing OSPF preferuje stare łącze WAN 10G na równi z nowym uplinkiem rdzenia 100G',
          causes: [
            'Domyślna wartość Cisco IOS-XE OSPF `auto-cost reference-bandwidth` pozostała na `100` (100 Mbps), przypisując identyczny koszt `1` wszystkim łączom 1G, 10G, 25G i 100G.'
          ],
          resolution: [
            'Skonfiguruj `auto-cost reference-bandwidth 100000` (baza 100 Gbps) spójnie wewnątrz każdego procesu OSPF na obu rdzeniach, zaporach NGFW i routerach brzegowych WAN.',
            'Sprawdź w `show ip ospf interface brief`, czy koszt wynosi `1` dla 100G, `4` dla 25G i `10` dla 10G.'
          ]
        },
        {
          symptom: 'Interesariusz po stronie biznesu odrzuca na późnym przeglądzie Opcję B (niezależny rdzeń L3), ponieważ 12 pięter magazynu współdzieli jeden stary L2 VLAN drukarek i bramek',
          causes: [
            'Czysty L3 Routed Access izoluje każdą szafę IDF w osobnych podsieciach L3 i nie potrafi rozciągać zastanego rozgłoszeniowego L2 VLAN między budynkami bez dodania BGP EVPN VXLAN lub powrotu do SVL.'
          ],
          resolution: [
            'Przedstaw uczciwie dwie realne ścieżki HLD: albo wybierz Opcję A (SVL), aby utrzymać rozciągnięte L2 VLAN czysto nad L2 MEC do czasu modernizacji aplikacji, albo wdróż BGP EVPN VXLAN nad Opcją B, jeśli zarówno ścisła izolacja płaszczyzny sterowania, jak i mobilność L2 są bezwzględnie wymagane.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekt Principal celowo wybierze niezależny trasowany rdzeń L3 zamiast 2x C9500-48Y4C StackWise Virtual, a kiedy SVL nadal pozostaje lepszą odpowiedzią?',
          a: 'Wybierz niezależny rdzeń L3, gdy priorytetem jest izolacja promienia rażenia — żaden błąd współdzielonej płaszczyzny sterowania, ryzyko split-brain czy ograniczenie ISSU nie wyłączy obu rdzeni naraz, a każdy przełącznik może przechodzić zimne aktualizacje Install osobno, gdy drugi routuje 100% ruchu. Wybierz SVL, gdy zastane IDF wymagają rozciągniętych L2 VLAN lub prostych uplinków active-active MEC bez złożoności kampusowego EVPN.',
          difficulty: 'Principal'
        },
        {
          q: 'Podczas projektowania rdzenia 2x C9500-48Y4C SVL jakie fizyczne wąskie gardło portowe natychmiast ogranicza rozbudowę 100G?',
          a: 'Każdy Catalyst 9500-48Y4C dostarcza zaledwie 4 porty 40G/100G QSFP28 (`Hu1/0/49-52`). Zużycie 2 portów 100G (`49-50`) na rozdzielone połączenia międzyobudowowe SVL zostawia zaledwie 2 uplinki 100G na przełącznik (`51-52`). Jeśli kampus wymaga równocześnie nadmiarowych łączy 100G zarówno do podwójnych routerów WAN, jak i do wielołączowego spine DC 100G, trzeba przejść na model C9500-32C lub modułowy C9600.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak podłączyć podwójnie wpięte zapory Active/Passive NGFW do rdzenia 2x C9500-48Y4C SVL w strefach `CORP_VRF` i `OT_VRF` bez tworzenia pętli routingu?',
          a: 'Połącz każdy węzeł HA NGFW z obydwoma przełącznikami C9500 SVL przez międzyobudowowy LACP Port-Channel przenoszący tagowane subinterfejsy 802.1Q dla każdej strefy bezpieczeństwa (`CORP_TRANSIT`, `OT_TRANSIT`, `GUEST_TRANSIT`). Zakończ każdą strefę w pasującym VRF na C9500 (`CORP_VRF`, `OT_VRF`) i zestaw sąsiedztwa OSPF lub eBGP ściśle wewnątrz każdego VRF, wymuszając przejście ruchu wschód-zachód między VRF przez polityki zapory NGFW.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `auto-cost reference-bandwidth 100000` (lub `1000000`) musi być ustandaryzowane w całych kampusach podczas przejścia na rdzenie 25G/100G Catalyst 9500?',
          a: 'Przy domyślnej szerokości odniesienia 100 Mbps łącza 1G, 10G, 25G i 100G wyliczają identyczny koszt OSPF równy `1`. Powoduje to, że OSPF traktuje zapasowe łącze 1G/10G jako ścieżkę równokosztową z rdzeniem światłowodowym 100G, prowadząc do asymetrycznych przeciążeń i strat pakietów aż do podniesienia pasma odniesienia ponad najszybszy interfejs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie architektury HLD — C9500 SVL kontra niezależny rdzeń L3',
        objectives: [
          'Zamodelować topologie SVL i niezależnego L3 z segmentacją `CORP_VRF`/`OT_VRF` oraz reference-bandwidth `100000` w OSPF.',
          'Oszacować budżety portów 100G/25G i promień rażenia podczas restartu jednej obudowy.'
        ],
        steps: [
          'Sporządź tabelę przydziału portów C9500-48Y4C uwzględniającą 2x 100G SVL, 2x 100G WAN/DC, 24x IDF MEC, trunki NGFW HA oraz porty DAD.',
          'Porównaj zachowanie przy przełączeniu w CML podczas restartu Core Switch 2 w SVL ISSU względem niezależnego L3 OSPF/BFD ECMP.',
          'Potwierdź, że `auto-cost reference-bandwidth 100000` czysto rozróżnia ścieżki 100G (koszt 1), 25G (koszt 4) i 10G (koszt 10) w `show ip ospf route`.',
          'Przygotuj krótkie podsumowanie zarządcze HLD do zatwierdzenia, broniąc wyboru SVL kontra Independent L3 w kontekście ograniczeń L2 VLAN klienta.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. c9k-cap-c9500-lld-cutover-runbook
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-cap-c9500-lld-cutover-runbook',
    {
      title: 'Капстоун LLD: Розподіл портів 2x C9500-48Y4C, рознесення волокон, DAD, MEC і поетапний cutover',
      designBrief: 'Складіть виробничий Low-Level Design (LLD) для 2x C9500-48Y4C SVL (`Hu1/0/49-50` рознесені лінки SVL, `Twe1/0/47-48` прямий Fast Hello DAD, `Twe1/0/1-40` IDF MEC + опційний довірений ePAgP) та виконайте безпетльовий runbook міграції зі старого ядра по мосту.',
      overview: 'На рівні HLD обирається StackWise Virtual; натомість Low-Level Design (LLD) і Cutover Runbook рятують від split-brain збоїв і штормів Spanning Tree у вихідні під час міграції. Цей капстоун фіксує точне фізичне резервування портів C9500-48Y4C (`Hu1/0/49-50` по різних кабельних лотках темного волокна, `Twe1/0/47-48` прямі лінки Fast Hello DAD за правилами Cisco без 1G/breakout/проміжних комутаторів, симетричні `Twe1/0/1-40` LACP MEC до IDF C9300 або ePAgP DAD trust), передачі VRF/OSPF/BGP і покрокову послідовність перемикання зі старого ядра на C9500 з жорсткими тригерами відкату.',
      keyConcepts: [
        {
          term: 'Точний симетричний контракт розподілу портів C9500-48Y4C',
          detail: 'Симетрично дублюйте призначення портів на Шасі 1 (`1/0/x`) і Шасі 2 (`2/0/x`): `Hu1/0/49-50` і `Hu2/0/49-50` під SVL (`stackwise-virtual link 1`), `Hu1/0/51-52` і `Hu2/0/51-52` під 100G-аплайнки WAN/ЦОД, `Twe1/0/47-48` і `Twe2/0/47-48` під прямий Fast Hello DAD, `Twe1/0/41-46` під NGFW/WAN/сервіси та `Twe1/0/1-40` під MEC до IDF C9300 (`Po11..Po50`).'
        },
        {
          term: 'Фізичне рознесення SVL і Fast Hello DAD та апаратні обмеження Cisco',
          detail: 'Прокладайте `Hu1/0/49` <-> `Hu2/0/49` через кабельну трасу/патч-панель A, а `Hu1/0/50` <-> `Hu2/0/50` через трасу/патч-панель B, щоб один обрив кабелю не розірвав увесь бандл SVL. Виділіть `Twe1/0/47-48` <-> `Twe2/0/47-48` виключно як прямі point-to-point L2 лінки Fast Hello DAD — ніколи не пускайте Fast Hello DAD через проміжні L2-комутатори, не використовуйте порти 1G або breakout для SVL і не кладіть обидва лінки DAD у спільний канал із SVL.'
        },
        {
          term: 'Нижчестоящий IDF MEC: стандартизація LACP проти додаткового захисту ePAgP DAD',
          detail: 'Стеки IDF C9300 підключаються подвійним лінком через `Twe1/0/n` + `Twe2/0/n` у `Po11+`. Стандартизація LACP (`mode active`) забезпечує вендоро-незалежне узгодження разом із двома рознесеними прямими портами Fast Hello DAD. Де потрібен ешелонований захист DAD через сумісні нижчестоящі шафи Cisco, застосовуйте PAgP (`mode desirable non-silent`) на виділених довірених IDF MEC (`dual-active detection pagp trust channel-group 11`).'
        },
        {
          term: 'Безпетльова архітектура міграції по мосту (Legacy Core -> C9500 SVL)',
          detail: 'До перенесення шлюзів зʼєднайте Legacy Core та C9500 SVL тимчасовим LACP L2 Transit Trunk для активних кампусних VLAN. Утримуйте нижчий STP Root на Legacy Core (`priority 4096`), а SVI на C9500 у стані `shutdown`, паралельно піднявши піринг OSPF/BGP на нових транзитних VLAN до WAN/NGFW — після чого в одну контрольовану фазу атомарно перемкніть STP Root (`priority 0`), шлюзи SVI та gratuitous ARP перед перенесенням патч-кордів IDF шафа за шафою.'
        },
        {
          term: 'Післяперемикальна міграція патч-кордів IDF і демонтаж мосту',
          detail: 'Щойно C9500 стабільно утримує STP Root і активні SVI, переносьте аплайнки IDF по одній шафі (вимкнення старого порту -> перемикання патч-корду -> перевірка зібраного `Po` `(P)` на C9500 -> очищення залишкових MAC-таблиць мосту). Лише після того як 100% IDF сядуть напряму на MEC комутаторів C9500, вимикайте та демонтуйте тимчасовий транзитний міст до Legacy Core.'
        }
      ],
      architectureDetails: [
        'Інженерія темного волокна та DOM-оптики: виміряйте загасання на рознесених трасах SVL (`Hu49/50`) і Fast Hello DAD (`Twe47/48`) оптичним вимірювачем потужності до введення в експлуатацію. Переконайтеся, що запас оптичного бюджету DOM трансиверів QSFP-100G-LR4/SR4 або SFP-25G-LR/SR перевищує пороги чутливості приймача мінімум на 3 dB (`show interfaces transceiver detail`), і вмикайте `udld aggressive` ЛИШЕ на не-SVL/не-DAD L2 транках після перевірки сумісності оптики (звірте взаємодію SVL/UDLD у Release Notes Cisco; лінки SVL і DAD уже працюють на власних субсекундних keepalive).',
        'Платформні й протокольні обмеження: C9500-48Y4C підтримує до 8 лінків у бандлі SVL (`stackwise-virtual link 1`) і до 4 прямих портів Fast Hello DAD (`stackwise-virtual dual-active-detection`). Ніколи не змішуйте різні швидкості в `stackwise-virtual link 1` (`100G` + `25G` неприпустимо), ніколи не призначайте порти `1G` або розгалужені `4x25G` breakout-інтерфейси в SVL, і памʼятайте, що SVL резервує `VLAN 4094` внутрішньо під IPC на не-9500X моделях — тримайте VLAN 4094 повністю вільним у кампусних базах VLAN.',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте SVI на C9500 (`no shutdown`), доки Legacy Core тримає активні ідентичні IP-адреси шлюзів на тому самому L2-мосту — це миттєво спричинить кампусний конфлікт IP/MAC та чорну діру трафіку. Перевірте узгодженість режиму STP (`rapid-pvst` або ідентичні регіон/ревізія/мапінг `mst`) між Legacy Core, C9500 SVL і кожним IDF C9300 ДО підключення тимчасового мостового транку.',
        'Детермінований відкат: визначте жорсткі тригери відкату перемикання: якщо >1 ключовий VRF втрачає зворотний трафік NGFW/WAN, шторм STP TCN триває >30 с або неперенесені шафи IDF втрачають шлюз за замовчуванням протягом 15 хвилин після перемикання SVI, негайно виконайте `shutdown` на SVI C9500, поверніть Legacy Core пріоритет STP (`4096` -> `0`) та SVI (`no shutdown`), і поверніть перенесені патч-корди IDF назад у промарковані порти Legacy Core.'
      ],
      cliTitles: [
        'Конфігурація ядра LLD: 2x C9500-48Y4C SVL, рознесений Fast Hello DAD та IDF MEC',
        'Команди поетапного безпетльового перемикання по мосту та післяопераційної валідації'
      ],
      expected: 'Simulated evidence: `show switch` підтверджує Switch 1 `Active` і Switch 2 `Standby Hot`; `show stackwise-virtual link` показує `Hu1/0/49–50` і `Hu2/0/49–50` у стані `Up/Up`; `show stackwise-virtual dual-active-detection` фіксує обидва лінки `Twe1/0/47–48` Fast Hello у стані `Up`; `show etherchannel summary` підтверджує `Po11(SU)` із чисто зібраними учасниками `Twe1/0/1(P)` та `Twe2/0/1(P)` після перенесення IDF.',
      comparisonTable: {
        title: 'Карта портів LLD капстоуну C9500-48Y4C та послідовність cutover',
        headers: ['Діапазон портів (Ch1 / Ch2)', 'Роль', 'Протокол / Швидкість', 'Рознесення та фаза міграції'],
        rows: [
          ['`Hu1/0/49-50` & `Hu2/0/49-50`', 'StackWise Virtual (SVL)', '100G QSFP28 (`link 1`)', 'Різні траси темного волокна A і B; Фаза 1 burn-in'],
          ['`Hu1/0/51-52` & `Hu2/0/51-52`', 'Аплайнки WAN Edge / DC Core', '100G L3 routed `/31`', 'Подвійні піри `/31` OSPF/BGP; Фаза 1 попередній піринг'],
          ['`Twe1/0/47-48` & `Twe2/0/47-48`', 'Fast Hello DAD', '25G/10G лише прямий L2', 'Окремі шляхи патчингу; нуль проміжних комутаторів'],
          ['`Twe1/0/41-46` & `Twe2/0/41-46`', 'NGFW HA + Core Services', '25G/10G LACP MEC', 'Транки зонних VLAN по VRF; Фаза 1/3 паралельно'],
          ['`Twe1/0/1-40` & `Twe2/0/1-40`', 'MEC доступу IDF C9300', '25G/10G LACP (або ePAgP)', 'Перенесення шафа за шафою після Фази 3 перемикання SVI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Аплайнки стеку IDF C9300 залишаються заблокованими (suspended) або коротко петляють одразу після перенесення першого з двох патч-кордів на `Twe1/0/1` (`Po11`), поки другий ще в Legacy Core',
          causes: [
            'Одне плече IDF не може одночасно входити в LACP Port-Channel на Legacy Core та в окремий LACP Port-Channel на новій парі C9500 SVL — їхні LACP System ID різні, що створює individual/suspended порт або конфлікт L2-мосту.'
          ],
          resolution: [
            'Мігруйте кожну шафу IDF чисто: заздалегідь налаштуйте новий `Port-channel` або перемкніть ОБИДВА аплайнки IDF послідовно в межах 30-секундного перемикання шафи (`shut` старе плече 1 -> переключення на C9500 `Po11` -> `no shut` -> перевірка `Po11` `(P)` -> перенесення плеча 2 зі старого на C9500 `Po11`).',
            'Ніколи не залишайте одне плече одного й того самого LACP `Po` у Legacy Core, а друге — у C9500 SVL.'
          ]
        },
        {
          symptom: 'C9500-48Y4C відхиляє `stackwise-virtual link 1` на `Twe1/0/47`, коли інженер намагається вставити 1G-оптику GLC-SX-MMD або вмикає DAD `Twe1/0/47` через транзитний комутатор IDF',
          causes: [
            'Catalyst 9500 SVL не приймає 1G SFP-трансивери та breakout-порти як лінки SVL, а Cisco Fast Hello DAD суворо вимагає прямих point-to-point Ethernet-лінків (проміжні L2-комутатори відкидають або затримують кадри керування Fast Hello й порушують вимоги підтримки Cisco).'
          ],
          resolution: [
            'Використовуйте виключно підтримувану оптику 10G/25G/100G з Cisco Transceiver Matrix на лінках SVL (`Hu1/0/49-50`) і зʼєднайте `Twe1/0/47-48` <-> `Twe2/0/47-48` напряму темним волокном або DAC-кабелями між Шасі 1 і Шасі 2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час поетапної міграції Legacy Core -> C9500 SVL чому `Port-channel99` (тимчасовий L2-міст) має залишатися активним при SVI C9500 у стані `shutdown` аж до моменту перемикання SVI?',
          a: 'Утримання SVI на C9500 у `shutdown` під час транзиту VLAN через `Po99` дає змогу заздалегідь налаштувати маршрутизацію, піринг NGFW і навіть тестувати нові порти доступу C9500 до основного перемикання без жодних колізій дубльованих IP/MAC шлюзів. У момент T-0 ви вимикаєте старі SVI та атомарно піднімаєте SVI C9500 одночасно зі зниженням пріоритету STP Root на C9500, переводячи трафік за лічені секунди.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому не можна мігрувати стек IDF C9300 по одному кабелю, залишивши Link A на Legacy Core і підключивши Link B у новий C9500 SVL у тому самому LACP Port-Channel?',
          a: 'Legacy Core і нова пара C9500 SVL оголошують зовсім різні LACP System ID. Стек C9300 вимикає або переводить невідповідний другий лінк у стан (`(s)` / `(I)`), створюючи ризик роботи на одному лінку або небажаного L2-бриджингу в режимі individual через транзитний міст. Обидва плеча однієї шафи IDF треба перемикати на новий MEC C9500 чисто в межах єдиного покрокового перенесення шафи.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому кампусні інженери мають перевірити та вилучити VLAN 4094 із користувацьких транків перед активацією StackWise Virtual на Catalyst 9500-48Y4C?',
          a: 'Не-X моделі Catalyst 9500 SVL внутрішньо резервують VLAN 4094 для службового IPC-обміну control plane по лінках SVL. Якщо стара кампусна мережа вже використовувала VLAN 4094 для менеджменту або гостьового транзиту, активація SVL спричинить конфлікт або поламає цей VLAN у всьому ядрі.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час налаштування ePAgP DAD поряд із Fast Hello DAD на `C9500-48Y4C` яке обмеження port-channel визначає можливість застосування ePAgP на аплайнку IDF?',
          a: 'ePAgP DAD інкапсулюється всередину кадрів PAgP (`channel-group ... mode desirable`), тому працює ЛИШЕ на комутаторах Cisco з PAgP MEC — і ніколи на бандлах LACP (`mode active`) чи обладнанні інших виробників. Якщо стандарт кампусу вимагає LACP на всіх аплайнках IDF, натомість використовуйте два фізично рознесені прямі порти Fast Hello DAD (`Twe1/0/47` + `Twe1/0/48`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Репетиція поетапного перемикання зі старого ядра по мосту на C9500 SVL',
        objectives: [
          'Чисто налаштувати тимчасовий L2-міст `Po99`, SVL `Hu49-50` і подвійний Fast Hello DAD `Twe47-48`.',
          'Виконати атомарний перехід SVI + STP Root із подальшою міграцією MEC по кожному IDF без утворення петель.'
        ],
        steps: [
          'Зберіть у CML/лабораторії топологію з Legacy Core (STP Root `4096`, активні SVI `Vlan10`/`20`), парою Cat9kv SVL (`Vlan10`/`20` у `shutdown`, STP `8192`) і 1x IDF-комутатором, зʼєднаним через транзит `Po99`.',
          'Перевірте неперервний ping від тестового хоста через Legacy Core крізь `Po99`, заздалегідь піднявши піринг OSPF на C9500.',
          'Виконайте Фазу 3: `shutdown` SVI на Legacy Core -> задайте на C9500 `spanning-tree vlan 10,20 priority 0` -> `no shutdown` SVI на C9500 -> підтвердіть збіжність за 1–3 пінги.',
          'Перенесіть аплайнки IDF на C9500 `Po11`, перевірте `show etherchannel summary` і виведіть з експлуатації `Po99`.'
        ]
      }
    },
    {
      title: 'Projekt końcowy LLD: Przydział portów 2x C9500-48Y4C, separacja włókien, DAD, MEC i etapowy cutover',
      designBrief: 'Określ produkcyjny Low-Level Design (LLD) dla pary 2x C9500-48Y4C SVL (`Hu1/0/49-50` rozseparowane SVL, `Twe1/0/47-48` bezpośredni Fast Hello DAD, `Twe1/0/1-40` IDF MEC + opcjonalny zaufany ePAgP) oraz wykonaj bezpętlowy runbook przełączenia mostkowego ze starego rdzenia.',
      overview: 'HLD wybiera architekturę StackWise Virtual; Low-Level Design (LLD) oraz Cutover Runbook zapobiegają awariom split-brain i burzom Spanning Tree podczas weekendowej migracji. Ten projekt końcowy precyzuje rezerwacje fizycznych portów C9500-48Y4C (`Hu1/0/49-50` w osobnych kanałach ciemnego włókna, `Twe1/0/47-48` jako bezpośredni Fast Hello DAD zgodny z regułami Cisco bez łączy 1G/breakout/przełączników pośrednich, symetryczne `Twe1/0/1-40` LACP MEC do IDF C9300 lub ePAgP DAD trust), styki VRF/OSPF/BGP oraz sekwencję krok po kroku przełączenia mostkowego ze starego rdzenia na C9500 z twardymi wyzwalaczami rollbacku.',
      keyConcepts: [
        {
          term: 'Dokładny symetryczny kontrakt przydziału portów C9500-48Y4C',
          detail: 'Odwzoruj porty identycznie na Obudowie 1 (`1/0/x`) i Obudowie 2 (`2/0/x`): `Hu1/0/49-50` oraz `Hu2/0/49-50` dla SVL (`stackwise-virtual link 1`), `Hu1/0/51-52` oraz `Hu2/0/51-52` dla uplinków 100G WAN/DC, `Twe1/0/47-48` i `Twe2/0/47-48` dla bezpośredniego Fast Hello DAD, `Twe1/0/41-46` dla NGFW/WAN/Usług oraz `Twe1/0/1-40` dla MEC do IDF C9300 (`Po11..Po50`).'
        },
        {
          term: 'Fizyczna dywersyfikacja SVL i Fast Hello DAD oraz ograniczenia sprzętowe Cisco',
          detail: 'Poprowadź `Hu1/0/49` <-> `Hu2/0/49` korytem/panelem A, a `Hu1/0/50` <-> `Hu2/0/50` korytem/panelem B, aby przerwanie jednego kabla nie zerwało całej wiązki SVL. Wydziel `Twe1/0/47-48` <-> `Twe2/0/47-48` jako bezpośrednie łącza punkt-punkt L2 Fast Hello DAD — nigdy nie prowadź Fast Hello DAD przez pośrednie przełączniki L2, nie stosuj portów 1G ani breakout dla SVL i nie umieszczaj obu łączy DAD w tym samym korycie co SVL.'
        },
        {
          term: 'MEC dla IDF poniżej: standaryzacja LACP kontra dodatkowa warstwa ePAgP DAD',
          detail: 'Stosy IDF C9300 łączą się podwójnie przez `Twe1/0/n` + `Twe2/0/n` do `Po11+`. Standaryzacja LACP (`mode active`) daje niezależną od producenta negocjację obok dwóch rozdzielonych bezpośrednich portów Fast Hello DAD. Tam, gdzie wymagana jest wielościeżkowa ochrona DAD przez sąsiednie szafy Cisco, uruchom PAgP (`mode desirable non-silent`) na wybranych zaufanych IDF MEC (`dual-active detection pagp trust channel-group 11`).'
        },
        {
          term: 'Bezpętlowa architektura cięcia mostkowego (Legacy Core -> C9500 SVL)',
          detail: 'Przed przeniesieniem bram domyślnych zepnij Legacy Core i C9500 SVL tymczasowym LACP L2 Transit Trunk przenoszącym aktywne VLAN-y kampusu. Utrzymuj niższy priorytet STP Root na Legacy Core (`priority 4096`) i interfejsy SVI na C9500 w stanie `shutdown`, zestawiając równolegle OSPF/BGP na nowych VLAN-ach tranzytowych WAN/NGFW — a następnie atomowo przełącz STP Root (`priority 0`), bramy SVI oraz gratuitous ARP w jednej fazie przed przenoszeniem kabli IDF szafa po szafie.'
        },
        {
          term: 'Powdrożeniowe przepięcie kabli IDF i likwidacja mostka',
          detail: 'Gdy C9500 pewnie utrzymuje STP Root oraz aktywne SVI, migruj uplinki IDF po jednej szafie (wyłączenie starego portu -> przepięcie patchcordu -> weryfikacja spiętego `Po` `(P)` na C9500 -> wyczyszczenie resztkowych wpisów MAC mostka). Dopiero gdy 100% szaf IDF wyląduje bezpośrednio na MEC C9500, wyłącz i zdemontuj tymczasowy trunk mostkowy do Legacy Core.'
        }
      ],
      architectureDetails: [
        'Inżynieria ciemnego włókna i optyki DOM: zmierz tłumienność na rozdzielonych trasach SVL (`Hu49/50`) i Fast Hello DAD (`Twe47/48`) miernikiem mocy optycznej przed uruchomieniem. Potwierdź, że zapas DOM dla QSFP-100G-LR4/SR4 lub SFP-25G-LR/SR wynosi >= 3 dB powyżej progów alarmu czułości odbiornika (`show interfaces transceiver detail`) i włącz `udld aggressive` WYŁĄCZNIE na trunkach L2 niebędących SVL ani DAD po sprawdzeniu zgodności wkładek (zweryfikuj współdziałanie SVL/UDLD w Release Notes Cisco; łącza SVL i DAD mają własne podsekundowe keepalive).',
        'Ograniczenia platformy i protokołów: C9500-48Y4C wspiera do 8 łączy w wiązce SVL (`stackwise-virtual link 1`) oraz do 4 bezpośrednich portów Fast Hello DAD (`stackwise-virtual dual-active-detection`). Nigdy nie mieszaj prędkości wewnątrz `stackwise-virtual link 1` (`100G` + `25G` jest niedozwolone), nigdy nie dodawaj portów `1G` ani interfejsów breakout `4x25G` do SVL i pamiętaj, że SVL rezerwuje wewnętrznie `VLAN 4094` dla komunikacji IPC na modelach innych niż 9500X — utrzymuj VLAN 4094 całkowicie wolny w bazach VLAN kampusu.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie podnoś SVI na C9500 (`no shutdown`), gdy Legacy Core wciąż utrzymuje aktywne identyczne adresy IP bram na tym samym moście L2 — wywoła to natychmiastowy konflikt IP/MAC w całym kampusie i czarną dziurę dla ruchu. Zweryfikuj spójność trybu STP (`rapid-pvst` lub identyczne region/rewizja/mapowanie `mst`) na Legacy Core, C9500 SVL i każdym IDF C9300 PRZED wpięciem tymczasowego trunku mostkowego.',
        'Deterministyczny rollback: zdefiniuj twarde wyzwalacze wycofania przełączenia: jeśli >1 kluczowy VRF traci ruch powrotny z NGFW/WAN, burza STP TCN przekracza 30s albo nieprzeniesione jeszcze szafy IDF tracą bramę domyślną w ciągu 15 minut od przełączenia SVI, natychmiast wyłącz (`shutdown`) SVI na C9500, przywróć priorytet STP na Legacy Core (`4096` -> `0`) oraz SVI (`no shutdown`) i przepnij przeniesione kable IDF z powrotem do oznaczonych portów Legacy Core.'
      ],
      cliTitles: [
        'Konfiguracja rdzenia LLD: 2x C9500-48Y4C SVL, rozseparowany Fast Hello DAD oraz IDF MEC',
        'Polecenia etapowego bezpętlowego cięcia mostkowego i walidacji po przełączeniu'
      ],
      expected: 'Simulated evidence: `show switch` potwierdza Switch 1 `Active` i Switch 2 `Standby Hot`; `show stackwise-virtual link` wykazuje `Hu1/0/49–50` oraz `Hu2/0/49–50` jako `Up/Up`; `show stackwise-virtual dual-active-detection` potwierdza oba łącza `Twe1/0/47–48` Fast Hello `Up`; `show etherchannel summary` weryfikuje `Po11(SU)` z poprawnie spiętymi `Twe1/0/1(P)` i `Twe2/0/1(P)` po przepięciu IDF.',
      comparisonTable: {
        title: 'Mapa portów LLD projektu C9500-48Y4C i kolejność przełączenia',
        headers: ['Zakres portów (Ch1 / Ch2)', 'Rola', 'Protokół / Prędkość', 'Dywersyfikacja i faza cięcia'],
        rows: [
          ['`Hu1/0/49-50` & `Hu2/0/49-50`', 'StackWise Virtual (SVL)', '100G QSFP28 (`link 1`)', 'Osobne koryta ciemnego włókna A i B; Faza 1 burn-in'],
          ['`Hu1/0/51-52` & `Hu2/0/51-52`', 'Uplinki WAN Edge / DC Core', '100G L3 routed `/31`', 'Podwójni sąsiedzi `/31` OSPF/BGP; Faza 1 wstępny peering'],
          ['`Twe1/0/47-48` & `Twe2/0/47-48`', 'Fast Hello DAD', '25G/10G wyłącznie bezpośredni L2', 'Oddzielne trasy krosowania; zero przełączników pośrednich'],
          ['`Twe1/0/41-46` & `Twe2/0/41-46`', 'NGFW HA + Core Services', '25G/10G LACP MEC', 'Trunki VLAN strefowych per VRF; Faza 1/3 równolegle'],
          ['`Twe1/0/1-40` & `Twe2/0/1-40`', 'MEC dostępowe IDF C9300', '25G/10G LACP (lub ePAgP)', 'Przepinane szafa po szafie po przełączeniu SVI w Fazie 3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Uplinki stosu IDF C9300 pozostają zawieszone (suspended) lub na chwilę zapętlają ruch zaraz po przepięciu pierwszego z dwóch kabli na `Twe1/0/1` (`Po11`), gdy drugi jest jeszcze na Legacy Core',
          causes: [
            'Jedno ramię IDF nie może jednocześnie należeć do Port-Channela LACP zakończonego na Legacy Core oraz osobnego Port-Channela LACP na nowej parze C9500 SVL — ich LACP System ID różnią się, co tworzy stan individual/suspended albo konflikt mostka L2.'
          ],
          resolution: [
            'Migruj każdą szafę IDF czysto: skonfiguruj wcześniej nowy `Port-channel` albo przełącz OBA uplinki IDF kolejno w 30-sekundowym oknie szafy (`shut` stare ramię 1 -> przepięcie na C9500 `Po11` -> `no shut` -> weryfikacja `Po11` `(P)` -> przeniesienie ramienia 2 ze starego na C9500 `Po11`).',
            'Nigdy nie zostawiaj jednego ramienia tego samego `Po` wpiętego do Legacy Core, a drugiego do C9500 SVL.'
          ]
        },
        {
          symptom: 'C9500-48Y4C odrzuca `stackwise-virtual link 1` na `Twe1/0/47`, gdy inżynier próbuje użyć wkładki 1G GLC-SX-MMD albo łączy DAD `Twe1/0/47` przez pośredni przełącznik szafy IDF',
          causes: [
            'Catalyst 9500 SVL odrzuca optykę 1G SFP oraz porty breakout jako łącza SVL, a Cisco Fast Hello DAD bezwzględnie wymaga bezpośrednich połączeń Ethernet punkt-punkt (pośrednie przełączniki L2 gubią lub opóźniają ramki kontrolne Fast Hello i łamią wsparcie Cisco).'
          ],
          resolution: [
            'Stosuj wyłącznie wspierane wkładki 10G/25G/100G z Cisco Transceiver Matrix na łączach SVL (`Hu1/0/49-50`), a `Twe1/0/47-48` <-> `Twe2/0/47-48` połącz bezpośrednio ciemnym włóknem lub kablami DAC między Obudową 1 i Obudową 2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podczas etapowej migracji Legacy Core -> C9500 SVL interfejs `Port-channel99` (tymczasowy mostek L2) musi działać przy SVI C9500 wyłączonych (`shutdown`) aż do dokładnej chwili cięcia SVI?',
          a: 'Utrzymywanie SVI na C9500 w stanie `shutdown` podczas mostkowania VLAN-ów przez `Po99` pozwala zawczasu przygotować routing, sąsiedztwa NGFW, a nawet przetestować nowe porty dostępowe C9500 przed przełączeniem bez żadnej kolizji zdublowanych adresów IP/MAC bram domyślnych. W chwili T-0 wyłączasz stare SVI i atomowo podnosisz SVI C9500, obniżając jednocześnie priorytet STP Root na C9500, dzięki czemu ruch przechodzi czysto w kilka sekund.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nie można zmigrować stosu IDF C9300 kabel po kablu, zostawiając Link A na Legacy Core i wpinając Link B w nowy C9500 SVL w obrębie tego samego Port-Channela LACP?',
          a: 'Legacy Core i nowa para C9500 SVL rozgłaszają zupełnie różne LACP System ID. Stos C9300 zrzuca lub zawiesza niezgodne drugie łącze (`(s)` / `(I)`), narażając sieć na pracę na jednym kablu albo pętle L2 w trybie individual przez trunk mostkowy. Trzeba zamknąć i przepiąć oba ramiona danej szafy IDF na nowy MEC C9500 jako spójny krok dla całej szafy.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowie kampusu muszą przejrzeć i usunąć VLAN 4094 z trunków użytkowników przed aktywacją StackWise Virtual na Catalyst 9500-48Y4C?',
          a: 'Modele Catalyst 9500 SVL inne niż seria X rezerwują wewnętrznie VLAN 4094 na potrzeby komunikacji IPC płaszczyzny sterowania po łączach SVL. Jeśli starszy projekt kampusu wykorzystywał już VLAN 4094 do zarządzania lub ruchu gościnnego, włączenie SVL wywoła konflikt lub zerwie działanie tego VLAN-u w rdzeniu.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas konfiguracji ePAgP DAD obok Fast Hello DAD na `C9500-48Y4C` jakie ograniczenie Port-Channela decyduje o tym, czy ePAgP może być użyte na uplinku IDF?',
          a: 'ePAgP DAD wykorzystuje ramki protokołu PAgP (`channel-group ... mode desirable`), dlatego działa WYŁĄCZNIE na przełącznikach Cisco w trybie PAgP MEC — nigdy na wiązkach LACP (`mode active`) ani urządzeniach firm trzecich. Jeśli standard kampusu narzuca LACP na wszystkich uplinkach IDF, polegaj zamiast tego na dwóch fizycznie rozdzielonych bezpośrednich portach Fast Hello DAD (`Twe1/0/47` + `Twe1/0/48`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Próba etapowego cięcia mostkowego ze starego rdzenia na C9500 SVL',
        objectives: [
          'Zestawić czysto tymczasowy mostek L2 `Po99`, SVL `Hu49-50` oraz podwójny Fast Hello DAD `Twe47-48`.',
          'Przeprowadzić atomowe przełączenie SVI + STP Root, a następnie migrację MEC dla każdego IDF bez pętli.'
        ],
        steps: [
          'Zbuduj topologię w CML/labie z Legacy Core (STP Root `4096`, aktywne SVI `Vlan10`/`20`), parą Cat9kv SVL (`Vlan10`/`20` w `shutdown`, STP `8192`) i 1x przełącznikiem IDF podłączonym przez tranzyt `Po99`.',
          'Zweryfikuj ciągły ping z hosta testowego przez Legacy Core przez `Po99`, zestawiając równolegle sąsiedztwo OSPF na C9500.',
          'Wykonaj Fazę 3: `shutdown` SVI na Legacy Core -> ustaw na C9500 `spanning-tree vlan 10,20 priority 0` -> `no shutdown` SVI na C9500 -> potwierdź konwergencję w 1–3 pingach.',
          'Przepnij uplinki IDF na `Po11` C9500, sprawdź `show etherchannel summary` i wyłącz mostek `Po99`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. c9k-ops-lab-emulation-vs-hardware
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-lab-emulation-vs-hardware',
    {
      title: 'Точність віртуальних лабораторій — CML, EVE-NG та Proxmox проти реального заліза Catalyst',
      designBrief: 'Проведіть чітку інженерну межу між тим, що достовірно підтверджують віртуальні комутатори в Cisco Modeling Labs (CML), EVE-NG і Proxmox, та апаратними обмеженнями ASIC, StackWise, FPGA, PoE й оптики, які перевіряються виключно на фізичних комутаторах Catalyst 9000.',
      overview: 'Віртуальна емуляція мереж у Cisco Modeling Labs (CML), EVE-NG та Proxmox прискорює проєктування протоколів і тестування автоматизації на десятках філій — але сліпа довіра до результатів віртуальної лабораторії як до остаточного приймання обладнання призводить до катастрофічних сюрпризів у продакшені. Хоча віртуальні вузли IOS-XE (`Cat9000v`, `Cat8000v`, `IOL`) виконують автентичні протоколи control plane, API YANG/NETCONF і CLI-сценарії, їхні програмні цикли форвардингу на x86 не можуть відтворити фізичні ліміти TCAM/SDM у UADP 2.0/3.0, розриви фізичного кільця StackWise, бюджети StackPower, апаратні скидання xFSU/ISSU FPGA або мікровсплески оптики FEC/DOM.',
      keyConcepts: [
        {
          term: 'Що CML / EVE-NG моделюють точно (Control Plane та API)',
          detail: 'IOL/IOSv/Cat8000v/Cat9000v достовірно перевіряють вибір маршрутів BGP/OSPF/IS-IS/EVPN, переходи станів портів RSTP/MSTP, узгодження LACP, витік маршрутів VRF-lite, таймери HSRP/VRRP, синтаксис CoPP/ACL, схеми YANG у NETCONF/RESTCONF/gNMI та скрипти перевірки на Python/Ansible/pyATS.'
        },
        {
          term: 'Точність емуляції Cat9000v (`Cat9kv`) і вимоги до ресурсів Proxmox',
          detail: 'Cat9000v запускає демони control plane IOS-XE 17.x (режим Install `packages.conf`, `l2vpn evpn`, логіку StackWise/SVL залежно від збірки) всередині QEMU/KVM — споживаючи близько 12–18 GB RAM і 4 vCPU на комутатор у Proxmox/CML — але замінює апаратні таблиці UADP ASIC віртуальним програмним просуванням на x86.'
        },
        {
          term: 'Лише на залізі: UADP TCAM, SDM та черги punt до CPU CoPP',
          detail: 'Віртуальні комутатори ігнорують фізичне вичерпання зрізів TCAM в UADP (масштаб ACL + QoS + TrustSec SGACL + PBR) і ніколи не насичують апаратні черги передачі на CPU (punt) при реальному ARP-штормі на 25G/100G або потоках glean (`show platform software fed switch active punt cause summary`).'
        },
        {
          term: 'Лише на залізі: магістраль StackWise, StackPower та пусковий струм PoE',
          detail: 'Фізичні помилки топології кільця StackWise-480/1T (відмова половини кільця), пулінг потужності StackPower між блоками живлення та просідання холодного запуску IEEE 802.3bt Class 8 PoE проявляються виключно на реальному кремнії Catalyst 9200/9300.'
        },
        {
          term: 'Лише на залізі: прошивка xFSU/ISSU FPGA та оптичний PHY/DOM/FEC',
          detail: 'Справжнє утримання data plane при `activate xfsu`, багатохвилинні скидання мікрокоду SPI/FPGA, виправлені/невиправлені кодові слова RS-FEC, придушення деренчання лінків QSFP28 та втрати через мікровсплески в малих буферах неможливо перевірити у віртуальних мостах (`veth`/`Linux bridge`). Фізичний стенд випробувань Ring 0 залишається обовʼязковим.'
        }
      ],
      architectureDetails: [
        'Гібридна методологія «Цифровий двійник + Фізичний Burn-In»: поєднуйте легкі вузли `IOL`/`Cat8000v`/`FRR` для тестів масштабування маршрутизації на 20 майданчиках із 2–4 екземплярами `Cat9000v` у Proxmox/CML для точної перевірки CLI/YANG/автоматизації IOS-XE 17.15 — а потім проводьте стрес-тести прошивок Ring 0, xFSU/ISSU, оптики SFP28/QSFP28 і перезавантаження PoE на виділеній фізичній лаві з 2x C9300 + 2x C9500.',
        'Межі продуктивності віртуальних лабораторій: запуск 10 вузлів `Cat9000v` на недостатньо потужному хості Proxmox (>85% перепідписки CPU) вносить штучний джиттер віртуального годинника, який викликає хибні зриви BFD/OSPF/LACP (`%BFD-6-BFD_SESS_DOWN`), штовхаючи інженерів на невиправдане послаблення виробничих таймерів.',
        'Передумови та попередження про операційний ризик: ніколи не вважайте успішний тест `show xfsu eligibility` або пропускної здатності на `Cat9kv` у CML доказом того, що фізичні стеки `C9300-48UXM` витримають лінійні мікровсплески, розмір TCAM для TrustSec SGACL або узгодження FEC на сторонніх SFP28 у продакшені. Завжди перевіряйте `show platform hardware fed switch active fwd-asic resource tcam` на реальному залізі.',
        'Детермінований відкат: версіонуйте топології віртуальних лабораторій і знімки Proxmox у Git разом із валідованими конфігураціями IOS-XE; якщо фізичний тест Ring 0 виявить неочікуваний ліміт TCAM, затримку перезавантаження FPGA або несумісність оптики, непомітну в CML, зупиняйте просування кампанії чисто на етапі Ring 0 із нульовим впливом на продакшен.'
      ],
      cliTitles: [
        'Апаратно-специфічна діагностика UADP TCAM, Punt Policer, StackPower та оптики',
        'Бюджет ресурсів гібридної топології Proxmox / CML та перевірки сухого прогону автоматизації'
      ],
      expected: 'Simulated evidence: `Cat9kv` у CML чисто перевіряє збіжність OSPF/BGP, ролі портів LACP/STP і payload NETCONF YANG, тоді як фізичні перевірки Ring 0 на C9300/C9500 виявляють реальну заповненість UADP TCAM у відсотках, бюджети резервування `show stack-power`, виправлені кодові слова RS-FEC та справжні таймінги оновлення SPI/FPGA.',
      comparisonTable: {
        title: 'Матриця валідації: Віртуальна лабораторія (CML / EVE-NG) проти фізичного Catalyst 9000',
        headers: ['Домен валідації', 'CML / EVE-NG (`IOL` / `Cat9kv`)', 'Фізичне обладнання Catalyst 9000', 'Обовʼязкова брама'],
        rows: [
          ['Control Plane OSPF / BGP / EVPN / VRF', 'Висока точність (автентична маршрутизація IOS-XE)', 'Ідентична виробнича поведінка', 'Цифровий двійник CML'],
          ['Синтаксис CLI, NETCONF/RESTCONF і Python-скрипти', 'Висока точність (безпечна пісочниця)', 'Ідентична виробнича схема', 'CML + CI-пайплайн'],
          ['Масштаб UADP TCAM / SDM і черги CPU Punt', 'Не моделюється (програмне просування x86)', 'Справжні дропи ASIC TCAM і FED punt', 'Тільки фізичний Ring 0'],
          ['Утримання xFSU та оновлення FPGA / ROMMON', 'Не відтворює реальні скидання ASIC/SPI', 'Справжні багатохвилинні таймінги SPI/FPGA', 'Тільки фізичний Ring 0'],
          ['Кільце StackWise, StackPower, PoE та оптичний FEC', 'Відсутні (немає фізичних SERDES / лазерів / БЖ)', 'Справжній оптичний DOM, FEC і навантаження PoE', 'Тільки фізичний Ring 0']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесії BGP/BFD та лінки LACP хаотично падають у 12-вузловій лабораторії CML `Cat9kv` на Proxmox попри бездоганну конфігурацію',
          causes: [
            'Сумарний запит RAM/vCPU вузлів `Cat9kv` перевищив фізичні ресурси хоста (`>2:1` перепідписки vCPU або свопінг памʼяті), позбавляючи потоки пакетів QEMU процесорного часу й затримуючи субсекундні привітання BFD/LACP.'
          ],
          resolution: [
            'Оптимізуйте топологію: залишайте важкі вузли `Cat9kv` (`12–18 GB` RAM / `4 vCPU` кожен) виключно там, де потрібна специфіка комутації IOS-XE 17.x, а ядро/WAN-сусідів замініть легкими вузлами `IOL` або `Cat8000v`.',
            'Вимкніть перепідписку памʼяті через swap KSM на Proxmox і тримайте завантаження CPU хоста нижче 70%, перш ніж звинувачувати таймери протоколів.'
          ]
        },
        {
          symptom: 'Кампусна політика TrustSec + QoS + ACL на 100% проходить у CML `Cat9kv`, але відкидає привʼязки нових хостів у продакшені на Catalyst 9300 (помилки `%FED_TCAM`)',
          causes: [
            'Програмне просування в CML `Cat9kv` ігнорує вичерпання фізичних банків TCAM на UADP 2.0, тоді як реальний C9300 перевищив ліміти ACL/MAC/маршрутів у своєму поточному шаблоні `sdm prefer`.'
          ],
          resolution: [
            'Перевіряйте `show platform hardware fed switch active fwd-asic resource tcam utilization` і `show sdm prefer` на фізичному стенді Ring 0 C9300 під виробничою кількістю записів ACL/SGACL перед розгортанням на обʼєктах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які саме ризики цифровий двійник CML `Cat9kv` надійно відсіює перед оновленням 2 000 комутаторів, а які збої все одно проскочать у продакшен без тесту на фізичному залізі Ring 0?',
          a: 'CML надійно ловить регресії синтаксису, збої політик BGP/OSPF/EVPN, інверсії ролей RSTP/MSTP, помилки витоку маршрутів VRF та злами парсерів Python/NETCONF. Натомість він не виявить вичерпання UADP TCAM, реального перевантаження черги punt до CPU FED, дефектів шини StackWise/StackPower, реальних затримок прошивки SPI/FPGA, просідання живлення при пуску PoE або несумісності оптичного RS-FEC/DOM — усе це вимагає фізичного заліза Ring 0.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому запуск агресивних 50ms таймерів BFD у перевантаженій віртуальній лабораторії Proxmox/CML може підштовхнути до хибних висновків під час траблшутингу?',
          a: 'Джиттер планування CPU гіпервізора на перепідписаних vCPU затримує доставку пакетів віртуальним мережевим картам на десятки або сотні мілісекунд, спричиняючи фіктивні зриви BFD/LACP, не повʼязані з конфігурацією комутатора. Послаблення ж виробничих таймерів BFD лише для маскування дефіциту CPU у віртуалізації погіршує реальні SLA перемикання на апаратурі.',
          difficulty: 'Senior'
        },
        {
          q: 'Як економічно доцільно спроєктувати корпоративну тестову лабораторію, коли один вузол `Cat9kv` споживає 12–18 GB RAM?',
          a: 'Побудуйте гібридну лабораторію: використовуйте легкі вузли `IOL`/`FRR`/`cEOS` (~512 MB RAM) для імітації 20-майданчикового ядра WAN/маршрутизації, розгорніть 2–4 вузли `Cat9kv` суто там, де критична поведінка Catalyst IOS-XE 17.15 або YANG API, та інвестуйте в компактну фізичну стійку Ring 0 (2x C9300 + 2x C9500 + 1x C9200L) для випробувань прошивок, xFSU/ISSU, оптики й PoE.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `show interfaces ... fec` та `show stack-power` дають інженеру на фізичному залізі інформацію, яку віртуальна телеметрія ніколи не покаже?',
          a: 'Віртуальні мости не мають ані фізичних ліній SERDES, ані оптичного загасання лазерів, ані реального розподілу потужності БЖ. Лише фізичні комутатори показують зростання виправлених кодових слів RS-FEC на забрудненому волокні 25G/100G (передбачаючи неминучий збій лінку ще до появи помилок CRC) та підтверджують виживання кільця StackPower при втраті одного PSU під повним навантаженням PoE++ точок доступу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Побудова гібридного чекліста валідації CML + фізичний Ring 0',
        objectives: [
          'Порівняти споживання ресурсів `IOL` проти `Cat9kv` на платформі Proxmox/CML.',
          'Сформувати двохетапну таблицю підписання, що відокремлює перевірки control plane у CML від апаратних/оптичних перевірок.'
        ],
        steps: [
          'Розгорніть 6-вузлову гібридну топологію (2x `Cat9kv` розподілу + 4x `IOL` доступу/WAN) у CML і перевірте збіжність OSPF/BGP/LACP та запуск Python-колектора.',
          'Проконтролюйте затримку планування CPU (steal/ready) гіпервізора під час збіжності, щоб унеможливити штучний джиттер таймерів.',
          'Виконайте апаратні команди TCAM, FED punt, StackPower, PoE і трансивера DOM/FEC на фізичному лабораторному комутаторі Catalyst.',
          'Задокументуйте чітку матрицю тестування, привʼязавши кожну перевірку кампанії до цифрового двійника CML або фізичного стенда Ring 0.'
        ]
      }
    },
    {
      title: 'Wierność wirtualnych labów — CML, EVE-NG i Proxmox kontra rzeczywistość sprzętu Catalyst',
      designBrief: 'Wyznacz dokładną granicę inżynierską pomiędzy tym, co wiernie potwierdzają wirtualne przełączniki w Cisco Modeling Labs (CML), EVE-NG i Proxmox, a sprzętowymi limitami ASIC, StackWise, FPGA, PoE i optyki, które weryfikują wyłącznie fizyczne przełączniki Catalyst 9000.',
      overview: 'Wirtualna emulacja sieci w Cisco Modeling Labs (CML), EVE-NG i Proxmox przyspiesza projektowanie protokołów oraz testowanie automatyzacji w dziesiątkach oddziałów — lecz bezkrytyczne traktowanie testów z labu wirtualnego jako odbioru sprzętowego prowadzi do kosztownych niespodzianek na produkcji. Chociaż wirtualne węzły IOS-XE (`Cat9000v`, `Cat8000v`, `IOL`) uruchamiają autentyczne protokoły płaszczyzny sterowania, interfejsy API YANG/NETCONF i scenariusze CLI, ich programowe pętle przekazywania na x86 nie odwzorują fizycznych limitów TCAM/SDM w układach UADP 2.0/3.0, pęknięć fizycznego pierścienia StackWise, budżetów StackPower, sprzętowych resetów xFSU/ISSU FPGA ani mikroszoków na optyce FEC/DOM.',
      keyConcepts: [
        {
          term: 'Co CML / EVE-NG modeluje wiernie (płaszczyzna sterowania i API)',
          detail: 'IOL/IOSv/Cat8000v/Cat9000v rzetelnie testują wybór tras BGP/OSPF/IS-IS/EVPN, przejścia ról portów RSTP/MSTP, negocjację LACP, wycieki tras VRF-lite, timery HSRP/VRRP, składnię CoPP/ACL, schematy YANG w NETCONF/RESTCONF/gNMI oraz skrypty walidacyjne Python/Ansible/pyATS.'
        },
        {
          term: 'Wierność emulacji Cat9000v (`Cat9kv`) i zapotrzebowanie na zasoby Proxmox',
          detail: 'Cat9000v uruchamia demony control plane IOS-XE 17.x (tryb Install `packages.conf`, `l2vpn evpn`, logikę StackWise/SVL zależnie od obrazu) wewnątrz QEMU/KVM — zużywając około 12–18 GB RAM i 4 vCPU na przełącznik w Proxmox/CML — lecz zastępuje sprzętowe tablice UADP ASIC wirtualnym przekazywaniem programowym na x86.'
        },
        {
          term: 'Rzeczywistość wyłącznie sprzętowa: UADP TCAM, SDM oraz kolejki punt do CPU CoPP',
          detail: 'Przełączniki wirtualne ignorują fizyczne wyczerpanie wycinków TCAM w UADP (skala ACL + QoS + TrustSec SGACL + PBR) i nigdy nie wysycą sprzętowych kolejek przekierowania do CPU (punt) podczas prawdziwej burzy ARP na 25G/100G lub zalań glean (`show platform software fed switch active punt cause summary`).'
        },
        {
          term: 'Rzeczywistość wyłącznie sprzętowa: magistrala StackWise, StackPower i udar PoE',
          detail: 'Fizyczne błędy topologii pierścienia StackWise-480/1T (awaria połówki pierścienia), sumowanie mocy StackPower między zasilaczami oraz spadki napięcia przy zimnym starcie IEEE 802.3bt Class 8 PoE ujawniają się wyłącznie na rzeczywistym krzemie Catalyst 9200/9300.'
        },
        {
          term: 'Rzeczywistość wyłącznie sprzętowa: programowanie xFSU/ISSU FPGA i optyczny PHY/DOM/FEC',
          detail: 'Prawdziwe podtrzymanie data plane podczas `activate xfsu`, wielominutowe resety mikrokodu SPI/FPGA, skorygowane/nieskorygowane słowa kodowe RS-FEC, tłumienie drgań łącza QSFP28 oraz straty przy mikro-udarowych zatorach płytkich buforów nie mogą zostać sprawdzone w mostkach wirtualnych (`veth`/`Linux bridge`). Fizyczne stanowisko Ring 0 pozostaje obowiązkowe.'
        }
      ],
      architectureDetails: [
        'Hybrydowa metodologia „Cyfrowy bliźniak + Fizyczny Burn-In”: łącz lekkie węzły `IOL`/`Cat8000v`/`FRR` do testów skali routingu z 20 lokalizacji wraz z 2–4 instancjami `Cat9000v` na Proxmox/CML do dokładnej walidacji CLI/YANG/automatyzacji IOS-XE 17.15 — a następnie przeprowadzaj testy obciążeniowe firmware Ring 0, xFSU/ISSU, optyki SFP28/QSFP28 oraz restartów PoE na dedykowanej fizycznej ławie 2x C9300 + 2x C9500.',
        'Granice wydajności labu wirtualnego: uruchomienie 10 węzłów `Cat9000v` na zbyt słabym hoście Proxmox (>85% nadsubskrypcji CPU) wprowadza sztuczny jitter zegara wirtualnego wywołujący fałszywe wahania BFD/OSPF/LACP (`%BFD-6-BFD_SESS_DOWN`), co błędnie skłania inżynierów do niepotrzebnego rozluźniania produkcyjnych timerów.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie traktuj czystego wyniku `show xfsu eligibility` ani testów przepustowości na `Cat9kv` w CML jako dowodu, że fizyczne stosy `C9300-48UXM` przetrwają mikro-zatory z pełną prędkością łącza, rozmiar TCAM dla TrustSec SGACL czy negocjację FEC na wkładkach SFP28 firm trzecich w produkcji. Zawsze sprawdzaj `show platform hardware fed switch active fwd-asic resource tcam` na prawdziwym sprzęcie.',
        'Deterministyczny rollback: taguj wirtualne topologie labowe oraz migawki Proxmox w repozytorium Git obok zwalidowanych konfiguracji IOS-XE; jeśli fizyczny test burn-in w Ring 0 ujawni nieoczekiwany limit TCAM, opóźnienie restartu FPGA lub niezgodność optyki niewidoczną w CML, zatrzymaj postęp kampanii czysto na Ring 0 przy zerowym wpływie na produkcję.'
      ],
      cliTitles: [
        'Diagnostyka wyłącznie sprzętowa dla UADP TCAM, Punt Policer, StackPower i optyki',
        'Budżetowanie zasobów hybrydowej topologii Proxmox / CML oraz kontrole próbne automatyzacji'
      ],
      expected: 'Simulated evidence: `Cat9kv` w CML czysto waliduje konwergencję OSPF/BGP, role portów LACP/STP i struktury NETCONF YANG, podczas gdy fizyczne kontrole Ring 0 na C9300/C9500 pokazują rzeczywiste procenty wykorzystania UADP TCAM, budżety nadmiarowości `show stack-power`, skorygowane słowa kodowe RS-FEC oraz prawdziwe czasy restartu aktualizacji SPI/FPGA.',
      comparisonTable: {
        title: 'Macierz walidacji: Lab wirtualny (CML / EVE-NG) kontra fizyczny sprzęt Catalyst 9000',
        headers: ['Obszar walidacji', 'CML / EVE-NG (`IOL` / `Cat9kv`)', 'Fizyczny sprzęt Catalyst 9000', 'Wymagana bramka'],
        rows: [
          ['Control Plane OSPF / BGP / EVPN / VRF', 'Wysoka wierność (autentyczny routing IOS-XE)', 'Identyczne zachowanie produkcyjne', 'Cyfrowy bliźniak CML'],
          ['Składnia CLI, NETCONF/RESTCONF i skrypty Python', 'Wysoka wierność (bezpieczna piaskownica)', 'Identyczny schemat produkcyjny', 'CML + potok CI'],
          ['Skala UADP TCAM / SDM i kolejki CPU Punt', 'Niemodelowane (przekazywanie programowe x86)', 'Autentyczne dropy ASIC TCAM i FED punt', 'Wyłącznie fizyczny Ring 0'],
          ['Podtrzymanie xFSU oraz aktualizacje FPGA / ROMMON', 'Niereprezentatywne dla realnych resetów ASIC/SPI', 'Autentyczne wielominutowe czasy SPI/FPGA', 'Wyłącznie fizyczny Ring 0'],
          ['Pierścień StackWise, StackPower, PoE i optyczny FEC', 'Brak (brak fizycznych SERDES / laserów / PSU)', 'Autentyczny optyczny DOM, FEC i pobór PoE', 'Wyłącznie fizyczny Ring 0']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesje BGP/BFD i łącza LACP losowo zrywają się wewnątrz 12-węzłowego labu CML `Cat9kv` na Proxmox mimo bezbłędnej konfiguracji',
          causes: [
            'Łączne zapotrzebowanie na RAM/vCPU węzłów `Cat9kv` przekroczyło fizyczne rdzenie hosta (`>2:1` nadsubskrypcji vCPU lub stronicowanie do swap), głodząc wątki pakietowe QEMU i opóźniając podsekundowe pakiety BFD/LACP.'
          ],
          resolution: [
            'Dopasuj rozmiar topologii: zostaw ciężkie węzły `Cat9kv` (`12–18 GB` RAM / `4 vCPU` każdy) ściśle tam, gdzie liczy się specyfika przełączania IOS-XE 17.x, a sąsiadów rdzenia/WAN zastąp lekkimi węzłami `IOL` lub `Cat8000v`.',
            'Wyłącz nadsubskrypcję swap/KSM w Proxmox i utrzymuj obciążenie CPU hosta poniżej 70% przed obwinianiem timerów protokołów.'
          ]
        },
        {
          symptom: 'Polityka kampusowa TrustSec + QoS + ACL przechodzi w 100% w CML `Cat9kv`, ale odrzuca powiązania nowych hostów na produkcji Catalyst 9300 (błędy `%FED_TCAM`)',
          causes: [
            'Programowe przekazywanie w CML `Cat9kv` pomija wyczerpanie fizycznych banków TCAM układu UADP 2.0, podczas gdy prawdziwy C9300 przekroczył limity ACL/MAC/tras dla swojej konfiguracji `sdm prefer`.'
          ],
          resolution: [
            'Zweryfikuj `show platform hardware fed switch active fwd-asic resource tcam utilization` oraz `show sdm prefer` na fizycznej ławie Ring 0 C9300 przy produkcyjnej skali wpisów ACL/SGACL przed wdrożeniem w oddziałach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dokładnie ryzyka niezawodnie eliminuje cyfrowy bliźniak CML `Cat9kv` przed aktualizacją 2 000 przełączników, a jakie usterki prześlizgną się na produkcję bez testów na fizycznym sprzęcie Ring 0?',
          a: 'CML niezawodnie wyłapuje regresje składni, błędy polityk BGP/OSPF/EVPN, odwrócenia ról RSTP/MSTP, błędy wycieku tras VRF oraz awarie parserów Python/NETCONF. Nie wychwyci natomiast wyczerpania UADP TCAM, realnego nasycenia kolejki punt do CPU FED, usterek magistrali StackWise/StackPower, rzeczywistych opóźnień programowania SPI/FPGA, zaników zasilania przy skoku PoE ani niezgodności optyki RS-FEC/DOM — te wymagają fizycznego sprzętu Ring 0.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego uruchamianie agresywnych timerów BFD 50ms w przeciążonym wirtualnym labie Proxmox/CML może prowadzić do błędnych wniosków diagnostycznych?',
          a: 'Jitter planisty CPU hiperwizora na nadsubskrybowanych vCPU opóźnia dostarczenie pakietów do wirtualnych kart NIC o dziesiątki lub setki milisekund, wywołując fałszywe zerwania BFD/LACP niezwiązane z konfiguracją przełącznika. Z kolei rozluźnienie produkcyjnych timerów BFD tylko po to, aby zamaskować rywalizację o CPU w wirtualizatorze, pogarsza realne SLA przełączania na sprzęcie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ekonomicznie zaprojektować firmowe laboratorium walidacyjne, gdy pojedynczy węzeł `Cat9kv` wymaga 12–18 GB RAM?',
          a: 'Zbuduj laboratorium hybrydowe: użyj lekkich węzłów `IOL`/`FRR`/`cEOS` (~512 MB RAM) do symulacji rdzeni WAN/routingu dla 20 lokalizacji, uruchom 2–4 węzły `Cat9kv` wyłącznie tam, gdzie liczy się zachowanie Catalyst IOS-XE 17.15 lub API YANG, i zainwestuj w kompaktowy fizyczny stelaż Ring 0 (2x C9300 + 2x C9500 + 1x C9200L) do wygrzewania firmware, xFSU/ISSU, optyki i PoE.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `show interfaces ... fec` i `show stack-power` dostarczają inżynierowi na fizycznym sprzęcie informacji, których telemetria labu wirtualnego nigdy nie odda?',
          a: 'Wirtualne mostki nie posiadają ani fizycznych linii SERDES, ani tłumienia laserów optycznych, ani fizycznego dzielenia watów między zasilaczami. Dopiero fizyczne przełączniki pokazują rosnącą liczbę korygowanych słów kodowych RS-FEC na zabrudzonym włóknie 25G/100G (zwiastując bliską awarię łącza przed pojawieniem się błędów CRC) oraz potwierdzają, czy pierścień StackPower przetrwa utratę jednego PSU pod pełnym obciążeniem PoE++ punktów dostępowych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbuduj hybrydową listę kontrolną walidacji CML + fizyczny Ring 0',
        objectives: [
          'Porównać zużycie zasobów `IOL` względem `Cat9kv` w środowisku Proxmox/CML.',
          'Zdefiniować dwuetapową tabelę odbioru rozdzielającą testy płaszczyzny sterowania w CML od testów ASIC i optyki na sprzęcie.'
        ],
        steps: [
          'Uruchom 6-węzłową topologię hybrydową (2x `Cat9kv` dystrybucji + 4x `IOL` dostępu/WAN) w CML i zweryfikuj konwergencję OSPF/BGP/LACP oraz uruchomienie kolektora w Pythonie.',
          'Monitoruj opóźnienia CPU hiperwizora (steal/ready) podczas konwergencji, aby wykluczyć sztuczny jitter timerów.',
          'Uruchom fizyczne polecenia TCAM, FED punt, StackPower, PoE oraz DOM/FEC transceiverów na fizycznym przełączniku laboratoryjnym Catalyst.',
          'Udokumentuj jawną macierz testów produkcyjnych przypisującą każdą kontrolę kampanii albo do Cyfrowego Bliźniaka CML, albo do fizycznego Ring 0.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. c9k-ops-python-fleet-audit
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ops-python-fleet-audit',
    {
      title: 'Автоматизований передопераційний та післяопераційний аудит парку за допомогою Python',
      designBrief: 'Створіть придатний для офлайн-тестування колектор на Python та контрольний фільтр готовності з обмеженим паралелізмом, структурованим парсингом CLI/RESTCONF, нормалізованим гешуванням стану SHA-256 і детермінованою перевіркою дельти до та після робіт на 2 000 комутаторах Catalyst.',
      overview: 'Ручне вставляння команд `show` на 2 000 комутаторах до й після вікна обслуговування гарантує втому оператора і пропущені збої — як-от один член StackWise із малим залишком flash або одне зникле плече LACP після перезавантаження. Промисловий аудит парку на Python відокремлює збір даних у режимі лише читання (через обмежені потоки Netmiko/NAPALM/TextFSM/Genie або IOS-XE RESTCONF) від детермінованої оцінки політик і порівняння нормалізованих зліпків SHA-256, автоматично блокуючи небезпечні комутатори на етапі pre-flight і провалюючи ворота приймання після змін за будь-якої регресії L2/L3/PoE.',
      keyConcepts: [
        {
          term: 'Обмежений паралелізм SSH/RESTCONF і захист AAA',
          detail: 'Запуск 500 одночасних SSH-потоків на 50 майданчиках блокує сервісні облікові записи автоматизації в ISE/AD і вичерпує лінії VTY комутаторів (`line vty 0 15`). Обмежуйте воркери через `ThreadPoolExecutor` / `asyncio.Semaphore` (наприклад, `max_workers=20`), підтягуйте облікові дані виключно зі змінних середовища або Vault (`os.environ`) і детерміновано закривайте сесії.'
        },
        {
          term: 'Структурований парсинг (TextFSM / Genie / RESTCONF YANG) замість крихких Regex',
          detail: 'Пробіли та форматування CLI IOS-XE дещо змінюються між релізами (`17.9` проти `17.15`). Парсіть `show version`, `show install summary`, `show switch`, `show etherchannel summary`, `show interfaces transceiver` та `show power inline` через `ntc-templates`/TextFSM, `pyATS Genie` або типізований JSON через RESTCONF (`/restconf/data/Cisco-IOS-XE-install-oper:install-oper-data`).'
        },
        {
          term: 'Детерміновані правила брами Pre-Flight (`GO` проти `NO-GO`)',
          detail: 'Оцінюйте кожен комутатор до вікна за чіткими умовами: `install_mode == "INSTALL"`, у кожного члена стеку `free_flash_mb >= 1600`, усі члени стеку `state == "Ready"`, `boot_var == "flash:packages.conf"` (`manual_boot == False`), `unsaved_config_diff == False`, `psu_faults == 0` і нуль інтерфейсів із тривогою низького сигналу оптики DOM.'
        },
        {
          term: 'Нормалізований дайджест стану SHA-256 проти порівняння сирого тексту',
          detail: 'Порівняння сирого виводу `show` дає нескінченні хибні спрацювання через uptime, лічильники пакетів і мітки часу логів. Витягайте канонічні структурні поля (стани сусідів OSPF/BGP, множини учасників `(P)` у EtherChannel, STP Root ID, операційні статуси портів, розподіл живлення PoE), детерміновано сортуйте та гешуйте через `hashlib.sha256` разом із читабельними списками дельт.'
        },
        {
          term: 'Контракт колектора без тихих збоїв (Zero-Silent-Failure)',
          detail: 'Ніколи не трактуйте цикл із `failed=0`, де 3 комутатори відвалилися по таймауту або не розпарсилися, як зелений прохід парку! Виводьте явні підсумки (`total_target`, `collected`, `unreachable`, `go`, `no_go`) та зупиняйте CI/CD чи закриття MOP, якщо `collected < total_target` або будь-який ключ дельти (`missing_peers`, `dropped_po_members`, `poe_drop_ports`) не порожній.'
        }
      ],
      architectureDetails: [
        'Офлайн-тестоване розділення збору даних та логіки: тримайте Python-оцінювач готовності та компаратор базового знімка (`evaluate_preflight`, `compare_pre_post`) як чисті функції над розпарсеними JSON-словниками — це дає змогу запускати 100% детерміновані модульні тести в CI без звернення до живих комутаторів, поки тонкі адаптери транспорту Netmiko або RESTCONF виконують ввід-вивід.',
        'Обмеження API та транспорту: на старіших прошивках Catalyst 9200/9300 або за жорстких політик авторизації команд TACACS+ команди лише для читання через SSH/Netmiko (`show ...`) не потребують змін YANG-конфігурації (увімкнення демона `restconf`). Де `restconf` уже стандартизовано в Golden Config, HTTPS GET-запити до `/restconf/data/Cisco-IOS-XE-native:native` і операційних моделей YANG усувають крихкість екранного парсингу.',
        'Передумови та попередження про операційний ризик: ніколи не зберігайте статичні паролі сервісних акаунтів у Git-репозиторіях чи скриптах (`os.environ["NET_USER"]` або інʼєкція токена Vault). Призначте обліковому запису аудиту суворі права TACACS+ RBAC лише на читання, щоб помилка в колекторі ніколи не змогла увійти в `configure terminal`, і ставте таймаут команд на пристрій (`read_timeout=30`), щоб завислі VTY-сесії не зупиняли всю нічну хвилю.',
        'Детермінований відкат: скрипти аудиту парку працюють суворо в режимі лише читання (`show` / HTTP `GET`) і не вносять жодних змін стану на комутатори. Якщо автоматизований пост-змінний фільтр повертає `NO-GO` (`missing_bgp_peers` або `dropped_lacp_members`), негайно зупиніть автоматизацію наступних обʼєктів і запускайте ручний або поетапний відкат `install abort`, визначений у MOP.'
      ],
      cliTitles: [
        'Придатний для офлайн-тестування Python-валідатор Pre-Flight і дельти SHA-256 після змін',
        'Шаблон обмеженого колектора парку лише для читання на Netmiko + TextFSM / RESTCONF'
      ],
      expected: 'Simulated evidence: `evaluate_preflight()` точно виявляє `["MEMBER_3_LOW_FLASH", "UNSAVED_CONFIG_DRIFT"]` на невідповідних JSON-фікстурах; `compare_pre_post()` обчислює ідентичні `pre_sha256` і `post_sha256` (`gate_pass: True`), коли сусіди/інтерфейси/PoE після оновлення збігаються з базою, та миттєво ізолює `missing_peers: ["10.255.1.1"]` (`gate_pass: False`) при регресії.',
      comparisonTable: {
        title: 'Компроміси транспорту та парсингу для аудиту парку IOS-XE',
        headers: ['Підхід', 'Надійність між релізами', 'Вимоги до комутатора', 'Найкраща роль у парку'],
        rows: [
          ['Netmiko + TextFSM (`ntc-templates`)', 'Висока (широка спільнотна база шаблонів)', 'Лише SSHv2 (працює на застарілому парку)', 'Змішаний парк 16.x/17.x для pre-flight і базових аудитів'],
          ['Парсери pyATS / Genie', 'Дуже висока (нативні парсери Cisco)', 'SSHv2 + Python Linux runner', 'Глибокі структурні дифи до/після та ворота CI'],
          ['RESTCONF / YANG (`Cisco-IOS-XE-*-oper`)', 'Найвища (строга типізована JSON-схема)', 'Потрібно увімкнути `restconf` + HTTPS', 'Модернізовані парки 17.15 і портали телеметрії'],
          ['Сирий Regex-парсинг по CLI', 'Крихкий (ламається на мінорних релізах)', 'Лише SSHv2', 'Уникати для контрольних точок на 2 000 комутаторах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Python-скрипт перевірки pre-flight бездоганно проходить у лабораторії з 5 комутаторів, але зависає або викликає блокування `Authentication failed` при запуску на 300 виробничих комутаторів',
          causes: [
            'Необмежений асинхронний чи багатопотоковий запуск (`300+` одночасних SSH-сесій) перевищив ліміти частоти RADIUS/TACACS+ в ISE/Active Directory і запустив захист від перебору паролів для сервісного облікового запису.'
          ],
          resolution: [
            'Суворо обмежуйте воркери через `ThreadPoolExecutor(max_workers=15..25)` і реалізуйте експоненційну затримку при тимчасових помилках AAA.',
            'Ніколи не зашивайте статичні паролі; узгодьте політику паралельних сесій сервісного акаунта з командою Identity/ISE перед стартом хвиль парку.'
          ]
        },
        {
          symptom: 'Автоматична брама звірки після змін відхиляє 100% оновлених комутаторів, хоча кожен сусід маршрутизації, EtherChannel і користувацький VLAN відновилися без втрат',
          causes: [
            'Скрипт аудиту гешував сирий текст CLI (`show version`, `show interfaces`), через що нешкідливі динамічні поля (новий uptime, рядок збірки IOS-XE, лічильники байтів на портах) ламали перевірку на рівність.'
          ],
          resolution: [
            'Гешуйте виключно нормалізовані структурні словники (`state_digest()`, що містить відсортовані IP сусідів, зібрані учасники `Po`, STP Root ID і операційні стани портів) замість сирого тексту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому гешування нормалізованих операційних полів JSON за допомогою SHA-256 значно переважає порівняння сирого тексту `show` під час автоматизованих перевірок після оновлення?',
          a: 'Сирий вивід CLI завжди змінюється після перезавантаження — обнуляється uptime системи, змінюються лічильники байтів на інтерфейсах, а `show version` виводить новий рядок цільового релізу. Обчислення SHA-256 по відсортованому нормалізованому словнику структурних інваріантів (ідентифікатори сусідів, склади бандлів LACP, корені STP, стани портів PoE) усуває хибні тривоги, водночас миттєво фіксуючи кожен зниклий лінк чи пір.',
          difficulty: 'Principal'
        },
        {
          q: 'Під час роботи Python-колектора на 2 000 комутаторах через SSH чому обовʼязковий явний підрахунок `status: "error"`, а не просто звіт «знайдено нуль перешкод pre-flight»?',
          a: 'Якщо 40 комутаторів не підключилися по SSH або відвалилися по таймауту всередині блока `try/except`, що повернув порожні списки блокувальників, наївний скрипт позначить ці 40 недоступних пристроїв як готові до оновлення. Завжди перевіряйте `collected == total_target` і трактуйте недосяжні або нерозпарсені пристрої як автоматичні блокувальники `NO-GO`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому парсери TextFSM / Genie або моделі RESTCONF YANG кращі за власні регулярні вирази Python у різнорідному парку Catalyst 9200/9300/9500?',
          a: 'Дрібне форматування виводу IOS-XE відрізняється між C9200L, стеками C9300, C9500 SVL та гілками 16.12 проти 17.15 (зокрема додаткові колонки заголовків або перенесення назв інтерфейсів). Підтримувані парсери TextFSM/Genie та типізовані JSON-схеми RESTCONF YANG ізолюють скрипти від змін пробілів і зменшують тихі помилки парсингу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому скрипти аудиту парку мають суворо дотримуватися прав TACACS+ лише на читання та отримувати облікові дані зі змінних середовища або Vault замість спільного адмінського пароля enable?',
          a: 'Скрипт аудиту, що обходить 2 000 виробничих комутаторів, є критичною ціллю компрометації облікових даних і множником радіуса ураження. Авторизація команд TACACS+ лише на читання гарантує, що жодна помилка парсингу чи випадкова вставка не зможе увійти в режим конфігурації пристрою, а інʼєкція секретів через Vault або змінні середовища повністю виключає паролі з історії Git.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Запуск офлайн-валідації Pre-Flight і пост-змінної перевірки SHA-256 на Python',
        objectives: [
          'Виконати `evaluate_preflight()` і `compare_pre_post()` локально на синтетичних JSON-зліпках комутаторів.',
          'Довести, що фільтр виявляє брак місця flash на члені 3, незбережений дрейф конфігурації та регресії LACP/OSPF після перезавантаження.'
        ],
        steps: [
          'Збережіть модуль з `evaluate_preflight` і `compare_pre_post` локально та створіть JSON-фікстури для справного стеку C9300 і деградованого стеку C9300 (мало місця на `flash-3:`, `MANUAL_BOOT=true`, незбережений diff).',
          'Запустіть модульні перевірки `python3`, підтвердивши, що справні комутатори проходять із нулем блокувальників, а деградовані фікстури повертають точні коди блокування (`MEMBER_3_LOW_FLASH`, `INVALID_BOOT_VARIABLE`).',
          'Порівняйте базовий JSON до оновлення з двома післяопераційними зліпками: одним з ідентичною структурою (`hash_match: True`) та одним із відсутнім сусідом OSPF `10.255.1.1` (`gate_pass: False`).',
          'Перегляньте згенерований JSON-звіт і розширте `evaluate_preflight()`, додавши власний поріг запасу потужності PoE у кампусі.'
        ]
      }
    },
    {
      title: 'Zautomatyzowany audyt floty przed zmianą i po zmianie w języku Python',
      designBrief: 'Zbuduj możliwy do testowania offline kolektor w Pythonie oraz bramkę gotowości wykorzystującą ograniczoną współbieżność, ustrukturyzowane parsowanie CLI/RESTCONF, znormalizowane skróty stanu SHA-256 i deterministyczną weryfikację delty przed oraz po pracach w całej flocie 2 000 przełączników Catalyst.',
      overview: 'Ręczne wklejanie poleceń `show` na 2 000 przełącznikach przed i po oknie serwisowym gwarantuje zmęczenie operatora oraz przeoczone usterki — takie jak pojedynczy członek StackWise ze zbyt małą ilością miejsca flash albo jedno brakujące ramię LACP po restarcie. Produkcyjny audyt floty w Pythonie oddziela zbieranie danych tylko do odczytu (przez ograniczone wątki Netmiko/NAPALM/TextFSM/Genie lub IOS-XE RESTCONF) od deterministycznej oceny polityk i porównywania znormalizowanych skrótów SHA-256, automatycznie blokując wadliwe przełączniki na etapie pre-flight oraz oblewając bramkę po zmianie przy każdej regresji L2/L3/PoE.',
      keyConcepts: [
        {
          term: 'Ograniczona współbieżność SSH/RESTCONF i ochrona AAA',
          detail: 'Uruchomienie 500 równoległych wątków SSH w 50 lokalizacjach blokuje konta usługowe automatyzacji w ISE/AD i wyczerpuje linie VTY przełączników (`line vty 0 15`). Ograniczaj liczbę wątków przez `ThreadPoolExecutor` / `asyncio.Semaphore` (np. `max_workers=20`), pobieraj poświadczenia wyłącznie ze zmiennych środowiskowych lub Vault (`os.environ`) i deterministycznie zamykaj sesje.'
        },
        {
          term: 'Ustrukturyzowane parsowanie (TextFSM / Genie / RESTCONF YANG) zamiast kruchych wyrażeń Regex',
          detail: 'Odstępy i układ CLI IOS-XE zmieniają się nieznacznie między wydaniami (`17.9` wobec `17.15`). Parsuj `show version`, `show install summary`, `show switch`, `show etherchannel summary`, `show interfaces transceiver` oraz `show power inline` przy użyciu `ntc-templates`/TextFSM, `pyATS Genie` lub typowanego JSON przez RESTCONF (`/restconf/data/Cisco-IOS-XE-install-oper:install-oper-data`).'
        },
        {
          term: 'Deterministyczne reguły bramki Pre-Flight (`GO` kontra `NO-GO`)',
          detail: 'Oceniaj każdy przełącznik przed pracami na podstawie twardych progów: `install_mode == "INSTALL"`, każdy członek stosu `free_flash_mb >= 1600`, wszyscy członkowie `state == "Ready"`, `boot_var == "flash:packages.conf"` (`manual_boot == False`), `unsaved_config_diff == False`, `psu_faults == 0` oraz zero łączy z alarmem niskiego poziomu optyki DOM.'
        },
        {
          term: 'Znormalizowany skrót stanu SHA-256 kontra porównywanie surowego tekstu',
          detail: 'Porównywanie surowego tekstu z `show` wywołuje niekończące się fałszywe alarmy z powodu czasu pracy (uptime), liczników pakietów i znaczników czasu logów. Wyodrębniaj kanoniczne pola strukturalne (stany sąsiadów OSPF/BGP, zbiory członków `(P)` w EtherChannel, identyfikatory STP Root, operacyjne statusy portów, przydziały portów PoE), sortuj je deterministycznie i obliczaj skrót przez `hashlib.sha256` wraz z czytelnymi listami różnic.'
        },
        {
          term: 'Kontrakt kolektora bez cichych błędów (Zero-Silent-Failure)',
          detail: 'Nigdy nie traktuj pętli z wynikiem `failed=0`, w której 3 przełączniki przekroczyły limit czasu lub nie zostały sparsowane, jako zielonego zaliczenia floty! Zwracaj jawne liczniki (`total_target`, `collected`, `unreachable`, `go`, `no_go`) i zatrzymuj CI/CD albo akceptację MOP, jeśli `collected < total_target` lub dowolny klucz delty (`missing_peers`, `dropped_po_members`, `poe_drop_ports`) nie jest pusty.'
        }
      ],
      architectureDetails: [
        'Testowalne offline rozdzielenie zbierania i logiki: utrzymuj ewaluator gotowości oraz komparator stanu bazowego w Pythonie (`evaluate_preflight`, `compare_pre_post`) jako czyste funkcje operujące na sparsowanych słownikach JSON — umożliwia to w 100% deterministyczne testy jednostkowe w CI bez dotykania żywych przełączników, podczas gdy lekkie adaptery Netmiko lub RESTCONF obsługują komunikację sieciową.',
        'Limity API i transportu: na starszym oprogramowaniu Catalyst 9200/9300 lub przy restrykcyjnych politykach autoryzacji poleceń TACACS+ komendy tylko do odczytu po SSH/Netmiko (`show ...`) nie wymagają zmian konfiguracji YANG (włączania demona `restconf`). Tam, gdzie `restconf` ustandaryzowano w Golden Config, zapytania HTTPS GET na `/restconf/data/Cisco-IOS-XE-native:native` i operacyjne modele YANG eliminują kruchość parsowania ekranowego.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zapisuj statycznych haseł kont usługowych w repozytoriach Git ani skryptach (wyłącznie `os.environ["NET_USER"]` / wstrzykiwanie tokena z Vault). Wymuszaj ścisłe uprawnienia TACACS+ RBAC tylko do odczytu na koncie audytowym, aby żaden błąd kolektora nie mógł wejść w `configure terminal`, oraz ustaw limity czasu na urządzenie (`read_timeout=30`), aby zawieszone sesje VTY nie blokowały całej nocnej fali.',
        'Deterministyczny rollback: skrypty audytu floty działają wyłącznie w trybie odczytu (`show` / HTTP `GET`) i nie wprowadzają żadnych zmian stanu konfiguracji przełączników. Jeśli zautomatyzowana bramka delty po zmianie zgłosi `NO-GO` (`missing_bgp_peers` lub `dropped_lacp_members`), natychmiast zatrzymaj automatyzację kolejnych lokalizacji i uruchom ręczne lub etapowe wycofanie `install abort` zapisane w MOP.'
      ],
      cliTitles: [
        'Testowalny offline walidator Pre-Flight oraz delty SHA-256 po zmianie w Pythonie',
        'Wzorzec ograniczonego kolektora floty tylko do odczytu w Netmiko + TextFSM / RESTCONF'
      ],
      expected: 'Simulated evidence: `evaluate_preflight()` precyzyjnie flaguje `["MEMBER_3_LOW_FLASH", "UNSAVED_CONFIG_DRIFT"]` na niezgodnych danych testowych JSON; `compare_pre_post()` wylicza identyczne `pre_sha256` i `post_sha256` (`gate_pass: True`), gdy sąsiedzi/interfejsy/PoE po aktualizacji zgadzają się z bazą, oraz natychmiast izoluje `missing_peers: ["10.255.1.1"]` (`gate_pass: False`) przy regresji.',
      comparisonTable: {
        title: 'Kompromisy warstwy transportu i parsowania w audycie floty IOS-XE',
        headers: ['Podejście', 'Niezawodność między wydaniami', 'Wymagania na przełączniku', 'Najlepsza rola we flocie'],
        rows: [
          ['Netmiko + TextFSM (`ntc-templates`)', 'Wysoka (szeroka baza szablonów społeczności)', 'Wyłącznie SSHv2 (działa w zastanych sieciach)', 'Mieszana flota 16.x/17.x do audytów pre-flight i zastanych'],
          ['Parsery pyATS / Genie', 'Bardzo wysoka (natywne parsery Cisco)', 'SSHv2 + środowisko Python na Linuksie', 'Głębokie porównania strukturalne przed/po i bramki CI'],
          ['RESTCONF / YANG (`Cisco-IOS-XE-*-oper`)', 'Najwyższa (ściśle typowany schemat JSON)', 'Wymaga włączonego `restconf` + HTTPS', 'Zmodernizowane floty 17.15 i portale telemetryczne'],
          ['Surowy scraping Regex po CLI', 'Kruchy (psuje się w wydaniach podrzędnych)', 'Wyłącznie SSHv2', 'Unikać w produkcyjnych bramkach na 2 000 przełączników']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt pre-flight w Pythonie przechodzi czysto w 5-przełącznikowym labie, po czym zawiesza się lub wywołuje blokady `Authentication failed` przy uruchomieniu na 300 przełącznikach produkcyjnych',
          causes: [
            'Nieograniczona współbieżność asynchroniczna lub wątkowa (`300+` jednoczesnych sesji SSH) przekroczyła limity zapytań RADIUS/TACACS+ w ISE/Active Directory i uruchomiła blokadę brute-force na koncie usługowym.'
          ],
          resolution: [
            'Ogranicz ściśle liczbę wątków przez `ThreadPoolExecutor(max_workers=15..25)` i zaimplementuj wykładniczy backoff przy przejściowych błędach AAA.',
            'Nigdy nie osadzaj statycznych haseł; uzgodnij politykę współbieżności konta usługowego z zespołem Identity/ISE przed uruchomieniem fal floty.'
          ]
        },
        {
          symptom: 'Automatyczna bramka porównania po zmianie odrzuca 100% zaktualizowanych przełączników, mimo że każdy sąsiad routingu, EtherChannel i VLAN użytkowników wstał bez zarzutu',
          causes: [
            'Skrypt audytujący obliczał skrót z surowego wyjścia CLI (`show version`, `show interfaces`), przez co nieszkodliwe pola dynamiczne (nowy uptime, ciąg kompilacji IOS-XE, liczniki bajtów na portach) psuły warunek równości.'
          ],
          resolution: [
            'Obliczaj skrót wyłącznie ze znormalizowanych słowników strukturalnych (`state_digest()` zawierającego posortowane adresy IP sąsiadów, spiętych członków `Po`, identyfikatory STP Root oraz stany operacyjne portów) zamiast surowego tekstu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego obliczanie skrótu SHA-256 ze znormalizowanych pól operacyjnych JSON jest znacznie lepsze niż diffowanie surowego tekstu `show` podczas automatycznych kontroli po aktualizacji?',
          a: 'Surowe wyjście CLI zawsze zmienia się po restarcie — zerują się liczniki uptime, przesuwają liczniki bajtów na interfejsach, a `show version` wypisuje nowy docelowy ciąg wydania. Obliczanie SHA-256 na posortowanym, znormalizowanym słowniku niezmienników strukturalnych (identyfikatory sąsiadów, zbiory członków LACP, korzenie STP, stany portów PoE) eliminuje fałszywe alarmy i natychmiast wyłapuje brakujące łącze lub sąsiada.',
          difficulty: 'Principal'
        },
        {
          q: 'Podczas uruchamiania kolektora w Pythonie dla 2 000 przełączników przez SSH dlaczego jawne zliczanie `status: "error"` jest obowiązkowe zamiast raportowania „zero wykrytych blokerów pre-flight”?',
          a: 'Jeśli 40 przełączników nie połączyło się po SSH lub przekroczyło timeout wewnątrz bloku `try/except`, który zwrócił puste listy blokerów, naiwny skrypt uznałby te 40 nieosiągalnych urządzeń za gotowe do aktualizacji. Zawsze sprawdzaj `collected == total_target` i traktuj nieosiągalne lub niesparsowane urządzenia jako automatyczne blokery `NO-GO`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co sprawia, że parsery TextFSM / Genie lub modele RESTCONF YANG przewyższają własne wyrażenia regularne w Pythonie w niejednorodnej flocie Catalyst 9200/9300/9500?',
          a: 'Drobne formatowanie wyjścia CLI IOS-XE różni się między C9200L, stosami C9300, C9500 SVL oraz wersjami 16.12 wobec 17.15 (np. dodatkowe kolumny nagłówków czy zawijane nazwy interfejsów). Utrzymywane parsery TextFSM/Genie i typowane schematy JSON RESTCONF YANG izolują skrypty od zmian białych znaków i ograniczają ciche błędy parsowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego skrypty audytu floty muszą wymuszać rygorystyczne uprawnienia TACACS+ tylko do odczytu oraz pobierać poświadczenia ze zmiennych środowiskowych lub Vault zamiast używać wspólnego konta admin enable?',
          a: 'Skrypt audytujący łączący się z 2 000 przełączników produkcyjnych stanowi wysokowartościowy cel ataku na poświadczenia oraz mnożnik promienia rażenia. Autoryzacja poleceń TACACS+ tylko do odczytu zapobiega zmianom konfiguracji przez błąd parsera lub pomyłkę w kodzie, a wstrzykiwanie sekretów z Vault lub zmiennych środowiskowych całkowicie eliminuje hasła z historii Git.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Uruchomienie walidacji offline Pre-Flight i powdrożeniowej kontroli SHA-256 w Pythonie',
        objectives: [
          'Wykonać lokalnie `evaluate_preflight()` oraz `compare_pre_post()` na syntetycznych migawkach JSON przełączników.',
          'Udowodnić, że bramka wyłapuje mało miejsca flash na członku 3, niezapisany dryf konfiguracji i regresje LACP/OSPF po restarcie.'
        ],
        steps: [
          'Zapisz lokalnie moduł z `evaluate_preflight` i `compare_pre_post` oraz utwórz pliki testowe JSON dla zdrowego stosu C9300 i zdegradowanego stosu C9300 (mało miejsca na `flash-3:`, `MANUAL_BOOT=true`, niezapisany diff).',
          'Uruchom asercje jednostkowe w `python3`, potwierdzając, że zdrowe przełączniki przechodzą z zerem blokerów, a wadliwe zwracają dokładne kody blokad (`MEMBER_3_LOW_FLASH`, `INVALID_BOOT_VARIABLE`).',
          'Porównaj bazowy plik JSON sprzed aktualizacji z dwiema migawkami powdrożeniowymi: jedną o identycznej strukturze (`hash_match: True`) i drugą z brakującym sąsiadem OSPF `10.255.1.1` (`gate_pass: False`).',
          'Przejrzyj wygenerowany raport JSON i rozbuduj funkcję `evaluate_preflight()` o własny próg zapasu mocy PoE w kampusie.'
        ]
      }
    }
  );
})();
