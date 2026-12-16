// Keep device commands in the canonical blocks. Translate the build instructions inside each lab.
(() => {
  function register(lang, id, title, overview, scope, flow, setup, symptom, cause, steps, result, restore, qa, design) {
    const pl = lang === 'pl'
    const expected = (pl ? 'Oczekiwany wynik symulacji · ' : 'Очікуваний результат моделювання · ') + result
    const architectureDetails = [flow]
    if (design) architectureDetails.push(design, pl
      ? 'Przyznaj po jednym punkcie za granice zaufania, ścieżki w obu kierunkach, ograniczenie skutków awarii i mierzalne kryterium wycofania zmiany.'
      : 'Нарахуйте по одному балу за межі довіри, шляхи в обох напрямках, обмеження наслідків відмови та вимірюваний критерій відкату.')
    const overlay = window.LEARNING_I18N[lang].vendors.cisco
    overlay.topics[id] = {
      title, overview, architectureDetails,
      keyConcepts: [
        {term: pl ? 'Zakres' : 'Обсяг', detail: scope + (pl
          ? ' Pracuj w izolowanym laboratorium z licencjonowanymi obrazami. Sprawdź obsługę funkcji w swojej wersji i zapisz stan wyjściowy.'
          : 'Працюйте в ізольованій лабораторії з ліцензованими образами. Перевірте підтримку функцій у своїй версії та збережіть початковий стан.')},
        {term: pl ? 'Wycofanie zmiany' : 'Відкат зміни', detail: restore}
      ],
      cliTitles: pl ? ['Konfiguracja laboratoryjna · opis po angielsku', 'Weryfikacja w laboratorium'] : ['Налаштування лабораторії · опис англійською', 'Перевірка в лабораторії'],
      troubleshooting: [{symptom, causes: [cause], resolution: [...steps, expected, restore]}],
      interviewQA: qa.map(([q, a]) => ({q, a})),
      labExercise: {title, objectives: [symptom, expected], steps: [setup, ...steps, restore]}
    }
  }

  register('pl', 'cat-udld', 'UDLD • Diagnoza jednokierunkowej awarii światłowodu',
    'Interfejs może nadal wykrywać sygnał optyczny, mimo że w jednym kierunku przestały docierać poprawne ramki. Sąsiedzi UDLD wymieniają identyfikatory i potwierdzają odebrane informacje. Gdy nie można już potwierdzić dwukierunkowej komunikacji, tryb aggressive może wyłączyć wcześniej sprawne łącze, zanim typowy test dostępności wykaże problem.',
    'Catalyst 9000 z IOS XE 17.x · obsługiwane porty Ethernet.',
    'Dystrybucja Te1/1/1 ⇄ dwa włókna optyczne ⇄ przełącznik dostępowy Te1/1/1',
    'Przygotuj dwa odizolowane przełączniki z dostępem przez konsolę i zgodnymi modułami optycznymi. Na obu końcach zastosuj podany fragment konfiguracji UDLD na właściwym porcie testowym.',
    'Po zmianie połączeń na przełącznicy jedna strona zgłasza wyłączenie portu przez UDLD. Drugi przełącznik nadal wykrywa sygnał optyczny.',
    'Porównaj oznaczenia przewodów z identyfikatorami sąsiadów i portów. Sprawdź ostatnie zdarzenia dotyczące modułów. Dla każdego kierunku zestaw poziom odbierany z mocą nadajnika po drugiej stronie. Rozróżnij uszkodzenie włókna, awarię procesora sąsiada i pomyłkę na przełącznicy. Obecność sygnału nie potwierdza wymiany komunikatów UDLD.',
    ['Potwierdź stabilne wykrywanie sąsiadów w obu kierunkach. Przeanalizuj przypadek, w którym A odbiera −4 dBm, a na B poziom jest poniżej progu czułości. Wskaż włókno biegnące od nadajnika A do odbiornika B.',
      'Użyj sprawdzonego laboratoryjnego przewodu połączeniowego i ponownie zweryfikuj tożsamość obu końców. Nigdy nie patrz bezpośrednio w czynne złącze optyczne.'],
    'Oba urządzenia potwierdzają komunikację dwukierunkową. Identyfikatory urządzeń i portów są zgodne z planem połączeń. Porównaj oba poziomy odbioru z mocą odpowiednich nadajników.',
    'Po usunięciu przyczyny przywróć tylko wyłączony port laboratoryjny zgodnie z procedurą danej platformy. Odtwórz poprzednie ustawienia UDLD. Sprawdź sąsiedztwo i przyrosty liczników błędów.',
    [['Po co dodatkowo stosować Loop Guard?', 'Loop Guard reaguje na brak oczekiwanych informacji STP na odpowiednich portach. UDLD sprawdza komunikację z bezpośrednim sąsiadem. Zakresy obu mechanizmów pokrywają się tylko częściowo.'],
      ['Czy automatyczne przywracanie portu rozwiąże problem okresowych awarii?', 'Może wielokrotnie włączać niesprawną ścieżkę. Przed włączeniem automatycznego przywracania potwierdź sprawność obu kierunków i skonfiguruj alarm ponownego wystąpienia usterki.']])

  register('uk', 'cat-udld', 'UDLD • Діагностика односторонньої відмови оптичного каналу',
    'Інтерфейс може й далі виявляти оптичний сигнал, хоча в одному напрямку вже не надходять коректні кадри. Сусіди UDLD обмінюються ідентифікаторами й підтверджують отримані відомості. Якщо двосторонній зв’язок більше не вдається підтвердити, режим aggressive може вимкнути раніше справний канал ще до того, як звичайна перевірка доступності виявить проблему.',
    'Catalyst 9000 з IOS XE 17.x · підтримувані порти Ethernet.',
    'Рівень розподілу Te1/1/1 ⇄ два оптичні волокна ⇄ комутатор доступу Te1/1/1',
    'Підготуйте два ізольовані комутатори з консольним доступом і сумісними оптичними модулями. Застосуйте наведений фрагмент конфігурації UDLD до відповідного тестового порту з обох боків.',
    'Після перекомутації на оптичній панелі один комутатор повідомляє про вимкнення порту через UDLD. Інший комутатор досі виявляє оптичний сигнал.',
    'Зіставте маркування кабелів з ідентифікаторами сусідів і портів. Перевірте останні події модулів. Для кожного напрямку порівняйте рівень прийнятого сигналу з потужністю передавача на протилежному боці. Розрізняйте пошкодження волокна, збій процесора сусіднього пристрою й помилку комутації. Наявність сигналу не підтверджує обміну повідомленнями UDLD.',
    ['Підтвердьте стабільне виявлення сусідів в обох напрямках. Розгляньте випадок, коли A приймає −4 dBm, а на B рівень нижчий за поріг чутливості. Визначте волокно від передавача A до приймача B.',
      'Використайте завідомо справний лабораторний патч-корд і повторно перевірте ідентифікатори на обох кінцях. Ніколи не дивіться безпосередньо в активний оптичний роз’єм.'],
    'Обидва пристрої підтверджують двосторонній зв’язок. Ідентифікатори пристроїв і портів відповідають схемі з’єднань. Зіставте обидва рівні прийому з потужністю відповідних передавачів.',
    'Усунувши причину, відновіть лише вимкнений лабораторний порт за процедурою для цієї платформи. Поверніть попередні параметри UDLD. Перевірте сусідство та приріст лічильників помилок.',
    [['Навіщо додатково застосовувати Loop Guard?', 'Loop Guard реагує на відсутність очікуваних повідомлень STP на відповідних портах. UDLD перевіряє зв’язок із безпосереднім сусідом. Функції цих механізмів збігаються лише частково.'],
      ['Чи усуне автоматичне відновлення періодичну несправність?', 'Воно може знову й знову повертати несправний шлях у роботу. Спершу підтвердьте справність обох напрямків і налаштуйте сповіщення про повторну відмову.']])

  register('pl', 'cat-ipsg', 'IP Source Guard • Przywróć dostęp urządzeniu ze statycznym adresem',
    'Na niezaufanym porcie kontrola adresu źródłowego może odrzucać ruch IP mimo prawidłowego VLAN-u i wpisu w tablicy MAC. Urządzenie ze statycznym adresem nie przechodzi wymiany DHCP. Trzeba jawnie powiązać jego adres z właściwym VLAN-em i portem.',
    'Catalyst 9000 z IOS XE 17.x · IPv4 i powiązania DHCP snooping.',
    'Terminal testowy 10.4.0.50 → Gi1/0/10 w VLAN 104 → 10.4.0.1',
    'Na zapasowym przełączniku sprawdź działanie DHCP snooping w VLAN 104. W podanej konfiguracji zastąp przykładowy MAC rzeczywistym adresem terminala. Dodaj powiązanie statyczne i włącz IP Source Guard na porcie testowym.',
    'Po przeniesieniu hosta na Gi1/0/11 łącze działa i przełącznik uczy się adresu MAC, ale powiązanie nadal wskazuje Gi1/0/10.',
    'Porównaj port fizyczny i przypisany VLAN z zainstalowanym filtrem adresów źródłowych oraz bazą DHCP snooping. Osobno sprawdź Dynamic ARP Inspection. Wpis MAC nie potwierdza, że filtr zezwala na źródłowy adres IPv4.',
    ['Na jednym odizolowanym hoście z Linuksem potwierdź dostęp przez port 10. Na nieużywanym porcie 11 w tym samym VLAN-ie włącz taką samą ochronę i przenieś host. Zapisz wyniki nieudanych prób połączenia z bramą.',
      'Przez konsolę zaktualizuj powiązanie i sprawdź dostęp z zatwierdzonego IP. Następnie na tym samym hoście przetestuj wolny adres spoza powiązania. Nie zmieniaj konfiguracji innych hostów.'],
    'Powiązanie statyczne wskazuje dokładny VLAN, adres IP i interfejs. Terminal dociera do bramy z zatwierdzonego adresu. Próba z innego, niepowiązanego adresu na tym porcie kończy się niepowodzeniem.',
    'Przenieś terminal i powiązanie z powrotem na port 10. Usuń pozostałe wpisy testowe i sprawdź DHCP snooping w pierwotnym VLAN-ie.',
    [['Czy filtr oparty wyłącznie na IP potwierdza adres MAC?', 'Nie. Sprawdź tryb filtra zastosowany w sprzęcie. Łączna kontrola IP i MAC wymaga dodatkowych ustawień i nie zastępuje uwierzytelniania podczas dostępu do sieci.'],
      ['Jak uniknąć przerwy przy wymianie urządzenia?', 'Zapisuj powiązanie portu i adresu w ewidencji urządzeń. W zgłoszeniu zmiany uwzględnij kontrolę filtra źródłowego przed pracami i po ich zakończeniu.']])

  register('uk', 'cat-ipsg', 'IP Source Guard • Відновіть доступ пристрою зі статичною адресою',
    'На недовіреному порту перевірка адреси джерела може відкидати IP-трафік попри правильну VLAN і запис у таблиці MAC. Пристрій зі статичною адресою не проходить обмін DHCP. Його адресу потрібно явно прив’язати до відповідної VLAN і порту.',
    'Catalyst 9000 з IOS XE 17.x · IPv4 і прив’язки DHCP snooping.',
    'Тестовий термінал 10.4.0.50 → Gi1/0/10 у VLAN 104 → 10.4.0.1',
    'На запасному комутаторі перевірте роботу DHCP snooping у VLAN 104. Замініть приклад MAC-адреси в конфігурації на фактичну адресу термінала. Створіть статичну прив’язку й увімкніть IP Source Guard на тестовому порту.',
    'Після перенесення хоста на Gi1/0/11 канал працює й комутатор вивчає MAC-адресу, але прив’язка досі вказує на Gi1/0/10.',
    'Зіставте фізичний порт і призначену VLAN зі встановленим фільтром адрес джерела та базою DHCP snooping. Окремо перевірте Dynamic ARP Inspection. Запис MAC не підтверджує, що фільтр дозволяє вихідну IPv4-адресу.',
    ['На одному ізольованому хості з Linux підтвердьте доступ через порт 10. На вільному порту 11 у тій самій VLAN увімкніть такий самий захист і перенесіть хост. Зафіксуйте невдалі спроби зв’язку зі шлюзом.',
      'Через консоль оновіть прив’язку та перевірте доступ із погодженої IP-адреси. Потім на тому самому хості перевірте вільну адресу без прив’язки. Не змінюйте налаштування інших хостів.'],
    'Статична прив’язка вказує точну VLAN, IP-адресу й інтерфейс. Термінал досягає шлюзу з дозволеної адреси. Перевірка з іншої, не прив’язаної до цього порту адреси завершується невдало.',
    'Поверніть термінал і прив’язку на порт 10. Видаліть залишкові тестові прив’язки та перевірте DHCP snooping у початковій VLAN.',
    [['Чи підтверджує фільтрація лише за IP ідентичність MAC-адреси?', 'Ні. Перевірте режим апаратного фільтра. Спільна перевірка IP і MAC потребує додаткових налаштувань і не замінює автентифікації під час доступу до мережі.'],
      ['Як уникнути перерви під час заміни пристрою?', 'Фіксуйте прив’язку порту й адреси в обліковому записі обладнання. Додайте до заявки на зміну перевірку фільтра джерела до та після робіт.']])

  register('pl', 'cat-poe', 'PoE • Sprawdź zasilanie punktów dostępowych po awarii zasilacza',
    'Nowy punkt dostępowy może uruchomić się z ograniczoną funkcjonalnością i negocjować większą moc przez protokoły wykrywania sąsiadów. Po utracie zasilacza sprawdź sumę przydziałów mocy i klasę zasilania obsługiwaną przez każdy port. Sprawna transmisja danych nie gwarantuje wystarczającej mocy.',
    'Catalyst 9300 z IOS XE 17.17.x · wymagany sprzęt obsługujący PoE.',
    'Budżet mocy przełącznika → kontroler portu → zasilany AP → uzgodniony profil pracy modułów radiowych',
    'Podłącz zgodny testowy AP do wolnego portu PoE i włącz automatyczny przydział mocy według podanego przykładu. W obliczeniach przyjmij 12 punktów dostępowych po 30 W i budżet 300 W po awarii.',
    'Po pracach serwisowych w dwóch punktach dostępowych wyłączają się moduły radiowe. Przepustowość uplinku jest prawidłowa, a łączny pobór mocy w spoczynku wynosi tylko 195 W.',
    'Porównaj moc dostępną, przydzieloną i pobieraną oraz stan operacyjny portów. Zestaw zdarzenia na AP z wynikami kontroli par przewodów i negocjacji LLDP lub CDP. Rozróżnij wyczerpanie całego budżetu od ograniczenia klasy zasilania pojedynczego portu.',
    ['Podłącz jeden laboratoryjny AP. Od rozruchu do osiągnięcia stanu spoczynku zapisuj zmiany mocy przydzielonej i zmierzonej.',
      'Powtórz obliczenia, uwzględniając telefon wymagający 15 W z tego samego budżetu. Zasymuluj awarię zasilacza na papierze. Wskaż lokalizacje krytycznych AP, które nie mogą utracić zasilania jednocześnie.'],
    'Dwanaście przydziałów po 30 W wymaga 360 W. Po awarii wystarczy mocy na dziesięć takich przydziałów, zanim uwzględnisz inne urządzenia. Sprawdź ograniczenia danego modelu oraz dostępny zapas.',
    'Przywróć zapisane ustawienia portu i podłącz tylko pierwotne urządzenie laboratoryjne. Potwierdź stan modułów radiowych oraz rezerwę mocy przełącznika.',
    [['Czy zwiększenie statycznej rezerwacji portu zwiększy dostępną moc?', 'Może zmienić sposób przydziału mocy, ale nie zwiększa wydajności zasilaczy. Najpierw sprawdź budżet całego systemu oraz możliwości fizycznego portu.'],
      ['Jak ocenić projekt stosu przełączników?', 'Przypisz każdy AP do rzeczywistej domeny zasilania i ustal zasady współdzielenia mocy. Oceń pokrycie po utracie każdej domeny osobno. Średnia dla stosu może ukryć lokalny niedobór.']],
    'Zaplanuj wymianę AP z redundancją pokrycia radiowego i 15% rezerwy przy awarii jednego zasilacza. Wyjaśnij, jak rozmieszczenie AP i przypisanie portów zapewni zasięg na hali produkcyjnej.')

  register('uk', 'cat-poe', 'PoE • Перевірте живлення точок доступу після відмови блока живлення',
    'Нова точка доступу може запуститися з обмеженими функціями й запитати більшу потужність через протоколи виявлення сусідів. Після втрати блока живлення перевірте суму виділеної потужності та клас живлення, який підтримує кожний порт. Справне передавання даних не гарантує достатнього живлення.',
    'Catalyst 9300 з IOS XE 17.17.x · потрібне обладнання з підтримкою PoE.',
    'Бюджет потужності комутатора → контролер порту → точка доступу з живленням PoE → узгоджений режим радіомодулів',
    'Підключіть сумісну тестову точку доступу до вільного порту PoE й увімкніть автоматичний розподіл потужності за наведеним прикладом. Для розрахунку візьміть 12 точок доступу по 30 Вт і бюджет 300 Вт після відмови.',
    'Після обслуговування на двох точках доступу вимикаються радіомодулі. Пропускна здатність висхідного каналу в нормі, а сумарне споживання в режимі очікування становить лише 195 Вт.',
    'Порівняйте доступну, виділену й споживану потужність та робочий стан портів. Зіставте події на точках доступу з результатами перевірки кабельних пар і узгодження LLDP або CDP. Відрізніть вичерпання загального бюджету від обмеження класу живлення окремого порту.',
    ['Підключіть одну лабораторну точку доступу. Від запуску до переходу в режим очікування записуйте зміни виділеної та виміряної потужності.',
      'Повторіть розрахунок з телефоном, який потребує 15 Вт із того самого бюджету. Змоделюйте відмову блока живлення на папері. Визначте критичні точки доступу, які не можуть одночасно втратити живлення.'],
    'Для дванадцяти резервувань по 30 Вт потрібно 360 Вт. Після відмови вистачить на десять таких резервувань без урахування інших споживачів. Перевірте обмеження конкретної моделі й доступний запас.',
    'Поверніть збережені параметри порту й підключіть лише початковий лабораторний пристрій. Підтвердьте стан радіомодулів і запас потужності комутатора.',
    [['Чи збільшить статичне резервування для порту доступну потужність?', 'Воно може змінити порядок розподілу потужності, але не збільшує потужності блоків живлення. Спочатку перевірте загальний бюджет і можливості фізичного порту.'],
      ['Як оцінити проєкт стека комутаторів?', 'Визначте домен живлення кожної точки доступу та правила спільного використання потужності. Оцініть покриття після втрати кожного домену окремо. Середнє значення для стека може приховати локальний дефіцит.']],
    'Сплануйте заміну точок доступу з резервним радіопокриттям і запасом 15% за відмови одного блока живлення. Поясніть, як розміщення точок і розподіл портів збережуть покриття виробничого цеху.')

  register('pl', 'xe-vrrp-families', 'VRRPv3 • Przywróć zgodność ról bramy IPv4 i IPv6',
    'VRRPv3 wybiera router aktywny osobno dla każdej rodziny adresów. Wirtualny adres IPv4 może przejść na drugi router, gdy brama IPv6 pozostaje na pierwszym. Taki podział może być zamierzony. Jeżeli jeden z routerów nie ma sprawnej ścieżki IPv6 do sieci nadrzędnej, podział ról może powodować utratę łączności.',
    'Routery IOS XE · wymagana obsługa VRRPv3 dla IPv4 i IPv6.',
    'Klient IPv4/IPv6 → wspólny VLAN 106 → routery A i B → dwie nadrzędne sieci testowe',
    'Na zgodnych routerach w izolowanym laboratorium włącz VRRPv3 poleceniem fhrp version vrrp v3. Dla grupy 6 skonfiguruj VIP IPv4 10.6.0.1 oraz wirtualny adres link-local IPv6 FE80::6. Użyj adresów fizycznych 10.6.0.2/24 i 10.6.0.3/24, odrębnych adresów link-local oraz prefiksu 2001:db8:6::/64. W obu rodzinach nadaj A priorytet 120, a B priorytet 100. Na kliencie jawnie wskaż wirtualne bramy.',
    'Po przywróceniu działania ruch IPv4 wychodzi przez A, ale IPv6 przez B. Routery zgłaszają różne priorytety dla poszczególnych rodzin adresów.',
    'Porównaj stan każdej rodziny, wirtualny adres link-local i ustawienia przejmowania roli przez router o wyższym priorytecie. Sprawdź, z której bramy IPv6 korzysta host i czy trasa pochodzi z Router Advertisement, czy z konfiguracji statycznej. Osobno przetestuj łączność z siecią nadrzędną.',
    ['Użyj dwóch licencjonowanych routerów wirtualnych i hosta z Linuksem. Uruchom równolegle ping dla IPv4 i IPv6 do zdalnych adresów loopback. Zmień tylko priorytet IPv6 na A i zapisz role oraz czas utraty odpowiedzi.',
      'Sprawdź na hoście wynik ip -6 route. Potwierdź przepływ w obu kierunkach, zanim ponownie ustawisz zgodne priorytety.'],
    'Początkowo A pełni obie role. Przy włączonym przejmowaniu roli obniżenie wyłącznie priorytetu IPv6 na A poniżej priorytetu B przenosi rolę IPv6 na B. Adresy bram na hoście nie zmieniają się.',
    'Przywróć pierwotne priorytety i trasy domyślne klienta. Potwierdź wybór routera dla każdej rodziny adresów i usuń laboratoryjne rozgłoszenia.',
    [['Czy jednakowy numer grupy wymusza wspólny wybór routera?', 'Każda rodzina adresów wymienia własne komunikaty sterujące. Dopasuj konfigurację i monitorowanie ścieżek nadrzędnych do zamierzonego podziału ról.'],
      ['Dlaczego host IPv6 może pomijać oczekiwaną bramę?', 'Komunikat Router Advertisement z innego routera może zainstalować dodatkową trasę domyślną. Na hoście sprawdź wybraną trasę i adres link-local następnego skoku.']])

  register('uk', 'xe-vrrp-families', 'VRRPv3 • Узгодьте ролі шлюзів IPv4 та IPv6 після відновлення',
    'VRRPv3 обирає активний маршрутизатор окремо для кожної родини адрес. Віртуальна IPv4-адреса може перейти на другий маршрутизатор, а шлюз IPv6 залишиться на першому. Такий розподіл навантаження може бути запланованим. Якщо один маршрутизатор не має справного шляху IPv6 до мережі вищого рівня, розподіл ролей може спричинити втрату зв’язку.',
    'Маршрутизатори IOS XE · потрібна підтримка VRRPv3 для IPv4 та IPv6.',
    'Клієнт IPv4/IPv6 → спільна VLAN 106 → маршрутизатори A і B → дві тестові мережі вищого рівня',
    'На сумісних маршрутизаторах в ізольованій лабораторії ввімкніть VRRPv3 командою fhrp version vrrp v3. Для групи 6 налаштуйте VIP IPv4 10.6.0.1 і віртуальну локальну адресу каналу IPv6 FE80::6. Призначте фізичні адреси 10.6.0.2/24 і 10.6.0.3/24, окремі адреси link-local та префікс 2001:db8:6::/64. Для обох родин надайте A пріоритет 120, а B пріоритет 100. На клієнті явно задайте віртуальні шлюзи.',
    'Після відновлення роботи трафік IPv4 проходить через A, а IPv6 через B. Маршрутизатори показують різні пріоритети для кожної родини адрес.',
    'Порівняйте стан кожної родини, віртуальну адресу link-local та параметри перехоплення ролі маршрутизатором із вищим пріоритетом. Перевірте фактичний шлюз IPv6 на хості та джерело маршруту — Router Advertisement або статичну конфігурацію. Окремо перевірте доступність мережі вищого рівня.',
    ['Використайте два ліцензовані віртуальні маршрутизатори та хост із Linux. Паралельно запустіть ping для IPv4 та IPv6 до віддалених адрес loopback. Змініть лише пріоритет IPv6 на A. Запишіть ролі й тривалість втрати відповідей.',
      'Перегляньте результат ip -6 route на хості. Перевірте передавання в обох напрямках, перш ніж знову узгодити пріоритети.'],
    'Спочатку A виконує обидві ролі. Якщо дозволено перехоплення ролі, зниження лише пріоритету IPv6 на A нижче за пріоритет B передає роль IPv6 маршрутизатору B. Адреси шлюзів на хості не змінюються.',
    'Відновіть попередні пріоритети й маршрути за замовчуванням на клієнті. Перевірте вибір маршрутизатора для кожної родини адрес і вимкніть тестові оголошення.',
    [['Чи однаковий номер групи примушує обидві родини обрати той самий маршрутизатор?', 'Кожна родина адрес обмінюється окремими керівними повідомленнями. Узгодьте конфігурацію та відстеження зовнішніх шляхів із запланованим розподілом ролей.'],
      ['Чому хост IPv6 може ігнорувати очікуваний шлюз?', 'Повідомлення Router Advertisement від іншого маршрутизатора може встановити додатковий маршрут за замовчуванням. На хості перевірте вибраний маршрут і адресу link-local наступного переходу.']])

  for (const lang of ['pl', 'uk']) {
    const overlay = window.LEARNING_I18N[lang].vendors.cisco
    const category = overlay.categories['practice-cat-udld'] ??= {}
    category.name ||= lang === 'pl' ? 'Odporność łączy i urządzeń końcowych w kampusie' : 'Стійкість каналів і кінцевих пристроїв у кампусі'
    category.summary = lang === 'pl'
      ? 'Przećwicz diagnozę awarii światłowodu, wymianę terminala z IP Source Guard, obliczanie budżetu PoE i wybór bramy VRRPv3.'
      : 'Відпрацюйте діагностику оптичного каналу, заміну термінала з IP Source Guard, розрахунок бюджету PoE та вибір шлюзу VRRPv3.'
  }
})()
