// Loaded after resume-cp.js. Localize GUI procedures without editing canonical CLI blocks.
(() => {
  function register(lang, id, title, overview, setup, flow, symptom, diagnosis, steps, result, restore, questions, design) {
    const pl = lang === 'pl'
    const scope = pl
      ? 'Check Point R82 · Użyj licencjonowanych środowisk Gaia i SmartConsole w odizolowanym laboratorium. Zapisz konfigurację początkową. '
      : 'Check Point R82 · Використовуйте ліцензовані Gaia та SmartConsole в ізольованій лабораторії. Збережіть початкову конфігурацію. '
    const expected = (pl ? 'Wynik symulacji — ' : 'Результат моделювання — ') + result
    const architectureDetails = [flow]
    if (design) architectureDetails.push(design, pl
      ? 'Przyznaj po jednym punkcie za określenie granic zaufania, wskazanie obu kierunków ruchu, ograniczenie zasięgu awarii i mierzalne kryterium wycofania zmiany.'
      : 'Нарахуйте по одному балу за визначення меж довіри, опис обох напрямків трафіку, обмеження наслідків відмови та вимірюваний критерій відкату змін.')
    window.LEARNING_I18N[lang].vendors.services.topics[id] = {
      title, overview, architectureDetails,
      keyConcepts: [
        { term: pl ? 'Przygotowanie laboratorium' : 'Підготовка лабораторії', detail: scope + setup },
        { term: pl ? 'Wycofanie zmian' : 'Відкат змін', detail: restore }
      ],
      cliTitles: pl ? ['Konfiguracja laboratoryjna', 'Weryfikacja w laboratorium'] : ['Лабораторна конфігурація', 'Перевірка в лабораторії'],
      troubleshooting: [{ symptom, causes: [diagnosis], resolution: [...steps, expected, restore] }],
      interviewQA: questions.map(([q, a]) => ({ q, a })),
      labExercise: { title, objectives: [symptom, expected], steps: [...steps, restore] }
    }
  }
  register('pl', 'cp-star-transit', 'Ruch między oddziałami przez centralną bramę VPN',
    'W społeczności VPN o topologii gwiazdy ruch między bramami satelitarnymi może przechodzić przez bramę centralną. Musi ona odszyfrować ruch, sprawdzić uprawnienia i ponownie zaszyfrować pakiety na drugim odcinku. Dla aplikacji oba odcinki stanowią jedną transakcję.',
    'W testowej społeczności trzech bram zdefiniuj rozłączne domeny szyfrowania. Wskaż bramę centralną i dwie satelitarne. W VPN Routing wybierz kierowanie ruchu między sieciami oddziałów przez centralę. Zainstaluj regułę zezwalającą wyłącznie na zatwierdzoną usługę z A do B i włącz rejestrowanie. Pozostaw ruch internetowy poza tą trasą.',
    'Oddział A 192.0.2.10 → brama centralna → oddział B 198.51.100.20',
    'Oba oddziały mają dostęp do usługi w centrali, ale A nie może połączyć się z B.',
    'Sprawdź opcję routingu społeczności, obie domeny szyfrowania i regułę na bramie centralnej. Porównaj wpisy dotyczące odszyfrowania ruchu przychodzącego i szyfrowania wychodzącego. Ustal, czy odpowiedź z B wraca przez właściwą bramę centralną.',
    ['Uruchom tymczasowe serwery HTTP w B i w centrali.', 'Porównaj żądania z A do centrali i do B. Zapisz decyzję bramy centralnej. Uruchom osobną usługę testową w A i potwierdź odrzucenie nowego połączenia inicjowanego z B.'],
    'Dozwolone żądanie zwraca kod 200. W centrali widać odszyfrowanie na wejściu i szyfrowanie na wyjściu. Zezwolenie nie obejmuje nowego połączenia z B do A.',
    'Przywróć poprzednie ustawienia VPN Routing i reguły dostępu. Zainstaluj politykę na odizolowanych bramach i zatrzymaj wszystkie tymczasowe usługi.',
    [['Dlaczego nie kierować domyślnie całego ruchu przez centralę?', 'Ruch internetowy zwiększa zapotrzebowanie na przepustowość i zmienia miejsce realizacji NAT oraz inspekcji. Przed dodaniem trasy domyślnej ustal, kto obsłuży te funkcje.'],
     ['Jak dobrać wydajność bramy centralnej?', 'Uwzględnij oba szyfrowane odcinki, szczyty obciążenia w obu kierunkach i wydajność po utracie jednej bramy. Zmierz przepustowość z włączonymi docelowymi usługami ochrony.']],
    'Porównaj centralną inspekcję z bezpośrednimi ścieżkami między dziesięcioma fabrykami. Określ wymagane reguły i przepustowość po awarii centrali.')
  register('uk', 'cp-star-transit', 'Трафік між філіями через центральний шлюз VPN',
    'У VPN-спільноті з топологією «зірка» трафік між периферійними шлюзами може проходити через центральний шлюз. Він має розшифрувати трафік, перевірити дозвіл і знову зашифрувати пакети на другій ділянці. Для застосунку обидві ділянки утворюють одну транзакцію.',
    'У тестовій спільноті з трьох шлюзів задайте домени шифрування без перетинів. Виберіть центральний шлюз і два периферійні. У VPN Routing налаштуйте пересилання трафіку між мережами філій через центр. Установіть правило з журналюванням, яке дозволяє лише погоджену службу з A до B. Не спрямовуйте інтернет-трафік через центр за замовчуванням.',
    'Філія A 192.0.2.10 → центральний шлюз → філія B 198.51.100.20',
    'Обидві філії мають доступ до служби в головному офісі, але A не може з’єднатися з B.',
    'Перевірте параметр маршрутизації спільноти, обидва домени шифрування та правило центрального шлюзу. Зіставте записи про розшифрування вхідного трафіку й шифрування вихідного. З’ясуйте, чи повертається відповідь із B через потрібний центральний шлюз.',
    ['Запустіть тимчасові HTTP-сервери у філії B та головному офісі.', 'Порівняйте запити з A до головного офісу й до B. Запишіть рішення центрального шлюзу. Запустіть окрему тестову службу в A та підтвердьте відхилення нового з’єднання, ініційованого з B.'],
    'Дозволений запит повертає код 200. На центральному шлюзі видно розшифрування на вході та шифрування на виході. Дозвіл не поширюється на нове з’єднання з B до A.',
    'Відновіть попередні параметри VPN Routing і правила доступу. Установіть політику на ізольованих шлюзах і зупиніть усі тимчасові служби.',
    [['Чому не варто за замовчуванням спрямовувати весь трафік через центр?', 'Інтернет-трафік підвищує вимоги до пропускної здатності та змінює місце виконання NAT й інспекції. Перш ніж додати маршрут за замовчуванням, визначте, хто забезпечить ці функції.'],
     ['Як оцінити потрібну продуктивність центрального шлюзу?', 'Врахуйте обидві зашифровані ділянки, пікові навантаження в обох напрямках і залишкову потужність після втрати одного шлюзу. Виміряйте пропускну здатність з увімкненими службами захисту.']],
    'Порівняйте централізовану інспекцію з прямими шляхами між десятьма заводами. Визначте потрібні правила та пропускну здатність у разі відмови центру.')
  register('pl', 'cp-vti', 'Tunel VTI ma adres, ale ruch do aplikacji wybiera inną trasę',
    'Interfejs tunelu VPN (VTI) pozwala wskazać następny skok w tunelu. Samo utworzenie interfejsu nie instaluje trasy do sieci aplikacji. O ścieżce decydują najdłuższy pasujący prefiks oraz trasa powrotna po stronie zdalnej.',
    'Przygotuj osobne środowisko VPN oparte na routingu, w którym bramy już sobie ufają. W Gaia utwórz po obu stronach interfejsy VTI z adresami IP i powiąż każdy z obiektem przeciwległej bramy. Skieruj ruch do zdalnej sieci /24 przez adres tunelowy drugiej strony. W SmartConsole sprawdź topologię interfejsów oraz uprawnienia w społeczności VPN.',
    'LAN oddziału → VTI 10.77.0.1/30 ↔ 10.77.0.2/30 → 198.51.100.0/24',
    'Po zmianie protokołu routingu ruch do zdalnej podsieci /25 wybiera inną sieć tranzytową, chociaż tunel nadal działa.',
    'Porównaj prefiks w tablicy routingu ze statyczną trasą sumaryczną. Sprawdź trasy po drugiej stronie i topologię wykorzystywaną przez Anti-Spoofing. Upewnij się, że zewnętrzny adres drugiej bramy jest nadal osiągalny przez sieć transportową poza tunelem.',
    ['Zapisz trasy do zewnętrznego adresu drugiej bramy i do sieci aplikacji.', 'Na papierowej kopii tablicy dodaj konkurencyjną trasę /25. Wyznacz zakres adresów, których dotyczy zmiana. Porównaj przewidywany wynik z dwiema próbami w sprawnym środowisku, po jednej dla każdej połowy /24.'],
    'Trasa do 198.51.100.0/24 prowadzi przez VTI. Obie lokalizacje obserwują chronione pakiety i odpowiedzi.',
    'Na kopii środowiska najpierw usuń trasy testowe, a potem VTI. Przywróć pierwotną topologię bram i politykę.',
    [['Dlaczego trasy do zewnętrznych adresów bram muszą być niezależne od tunelu?', 'Jeśli trasa do końca tunelu prowadzi przez ten sam tunel, powstaje zależność cykliczna. Bramy nie mogą wtedy zestawić tunelu przez niezależną sieć transportową.'],
     ['Czy nawiązanie sąsiedztwa routingu potwierdza dostęp do aplikacji?', 'Potwierdza wymianę ruchu sterującego między sąsiadami. Oddzielnie sprawdź rozgłaszane prefiksy, trasy zainstalowane w tablicy i właściwą regułę dostępu.']])
  register('uk', 'cp-vti', 'Інтерфейс VTI має адресу, але трафік застосунку йде іншим шляхом',
    'Інтерфейс VPN-тунелю (VTI) дає змогу вказати наступний вузол у тунелі. Створення інтерфейсу саме по собі не встановлює маршрут до мережі застосунку. Шлях визначають найдовший відповідний префікс і зворотний маршрут на віддаленому боці.',
    'Підготуйте окрему лабораторію з VPN на основі маршрутизації та вже встановленою довірою між шлюзами. У Gaia налаштуйте на обох кінцях VTI з IP-адресами та прив’яжіть кожен інтерфейс до об’єкта протилежного шлюзу. На кожному боці спрямуйте віддалену /24 через тунельну адресу іншого кінця. У SmartConsole перевірте топологію інтерфейсів і дозволи VPN-спільноти.',
    'LAN філії → VTI 10.77.0.1/30 ↔ 10.77.0.2/30 → 198.51.100.0/24',
    'Після зміни протоколу маршрутизації трафік до віддаленої /25 проходить через іншу транзитну мережу, хоча тунель і далі доступний.',
    'Порівняйте префікс у таблиці маршрутизації зі статичним агрегованим маршрутом. Перевірте віддалені маршрути й топологію для Anti-Spoofing. Переконайтеся, що зовнішня адреса іншого шлюзу досі доступна через транспортну мережу поза тунелем.',
    ['Запишіть маршрути до зовнішньої адреси іншого шлюзу й до мережі застосунку.', 'На паперовій копії таблиці додайте конкурентний маршрут /25. Визначте діапазон адрес, на які вплине зміна. Зіставте прогноз із двома перевірками в робочій лабораторії, по одній для кожної половини /24.'],
    'Маршрут до 198.51.100.0/24 проходить через VTI. На обох майданчиках видно захищені пакети й відповіді.',
    'На лабораторній копії спочатку видаліть тестові маршрути, а потім VTI. Відновіть початкову топологію шлюзів і політику.',
    [['Чому маршрути до зовнішніх адрес шлюзів мають бути незалежними від тунелю?', 'Якщо шлях до кінцевої точки тунелю проходить через той самий тунель, виникає циклічна залежність. Шлюзи не зможуть установити тунель через незалежну транспортну мережу.'],
     ['Чи підтверджує встановлене сусідство між маршрутизаторами доступ до застосунку?', 'Воно підтверджує обмін керівним трафіком між сусідами. Окремо перевірте анонсовані префікси, установлені маршрути та відповідне правило доступу.']])
  register('pl', 'cp-sync-window', 'Czy sesja przetrwała przełączenie ClusterXL, czy klient ponowił żądanie?',
    'Synchronizacja ClusterXL umożliwia węzłowi przejmującemu ruch kontynuowanie połączeń objętych replikacją stanu. Automatyczne ponowienie krótkiego żądania HTTP przez aplikację może ukryć utratę pierwotnej sesji TCP.',
    'Użyj odizolowanej pary HA z niezależnym zarządzaniem i wydzielonym łączem Sync. Na serwerze 198.51.100.20 osiągalnym przez VIP klastra udostępnij nieszkodliwy plik o rozmiarze 10 MB. Włącz usługę testową i zapisz jej ustawienia synchronizacji. Zapewnij równoważne ścieżki danych dla obu węzłów.',
    'Klient testowy → VIP klastra → węzeł aktywny → serwer źródłowy. Węzeł aktywny przesyła stan przez Sync do węzła zapasowego.',
    'Po dwóch sekundach nowe żądania znów działają, ale pierwotne pobieranie kończy się błędem niepełnego pliku.',
    'Sprawdź stan interfejsu synchronizacji. Porównaj opóźnienie synchronizacji ustawione dla usługi z wiekiem połączenia. Na podstawie dzienników klienta i serwera odróżnij zerwanie pierwotnej sesji TCP od ponowienia żądania przez klienta HTTP.',
    ['Rozpocznij długie pobieranie i równolegle wysyłaj krótkie żądania przez nowe połączenia w stałych odstępach.', 'Podczas zatwierdzonej próby przełączenia w laboratorium zapisz długość przerwy i liczbę połączeń widocznych na serwerze. Porównaj sesje dopiero zestawione z trwającymi dłużej. Nie odłączaj łącza Sync.'],
    'Udana próba potwierdza przesłanie całego pliku w pierwotnym połączeniu TCP. Oddzielnie zmierz przerwę między udanymi krótkimi żądaniami.',
    'Zakończ próby. Sprawdź skład klastra, sprawność łącza Sync i przywrócenie początkowych ról. Przywróć ustawienia obiektu usługi i usuń plik testowy.',
    [['Dlaczego ponowienie żądania może zafałszować wynik?', 'Aplikacja może otworzyć nowe połączenie i przesłać te same dane. Użytkownik widzi powodzenie operacji mimo utraty pierwotnej sesji.'],
     ['Jak określisz kryteria odbioru usługi transakcyjnej?', 'Zmierz przerwy w odpowiedziach, potwierdź zakończenie transakcji i sprawdź, czy nie powtarzają się ich identyfikatory. Dwukrotne wykonanie operacji może mieć poważniejsze skutki niż jawny błąd.']])
  register('uk', 'cp-sync-window', 'Сеанс пережив перемикання ClusterXL чи клієнт повторив запит?',
    'Завдяки синхронізації ClusterXL вузол, який перебирає трафік, може продовжувати з’єднання, для яких реплікується стан. Автоматичне повторення короткого HTTP-запиту застосунком може приховати втрату початкового TCP-сеансу.',
    'Використайте ізольовану пару HA з незалежним керуванням і виділеним каналом Sync. На сервері 198.51.100.20, доступному через VIP кластера, розмістіть безпечний файл розміром 10 МБ. Увімкніть тестову службу й запишіть параметри її синхронізації. Забезпечте рівноцінні шляхи передавання даних для обох вузлів.',
    'Тестовий клієнт → VIP кластера → активний вузол → сервер застосунку. Активний вузол передає стан через Sync резервному вузлу.',
    'Через дві секунди нові запити знову проходять, але початкове завантаження завершується помилкою неповного файлу.',
    'Перевірте стан інтерфейсу синхронізації. Порівняйте затримку синхронізації конкретної служби з тривалістю з’єднання. За журналами клієнта й сервера відрізніть розрив початкового TCP-сеансу від повторного запиту HTTP-клієнта.',
    ['Почніть тривале завантаження й паралельно надсилайте короткі запити через нові з’єднання з однаковими інтервалами.', 'Під час погодженого лабораторного перемикання ролей запишіть тривалість перерви й кількість з’єднань на сервері. Порівняйте щойно встановлені та тривалі сеанси. Не від’єднуйте канал Sync.'],
    'Успішна перевірка підтверджує передавання всього файлу через початкове TCP-з’єднання. Окремо виміряйте перерву між успішними короткими запитами.',
    'Зупиніть перевірки. Перевірте склад кластера, стан каналу Sync і відновлення початкових ролей. Відновіть параметри об’єкта служби та видаліть тестовий файл.',
    [['Чому повторний запит може спотворити результат?', 'Застосунок може відкрити нове з’єднання й передати ті самі дані. Користувач бачить успішне завершення операції попри втрату початкового сеансу.'],
     ['Як визначити критерії приймання транзакційної служби?', 'Виміряйте перерви у відповідях, підтвердьте завершення транзакцій і перевірте, чи не дублюються їхні ідентифікатори. Повторне виконання операції може зашкодити більше, ніж явна помилка.']])
  register('pl', 'cp-gaia-vlan', 'Migracja połączenia z bramą z portu access na łącze 802.1Q',
    'Podinterfejsy VLAN w Gaia odbierają ramki z odpowiednim znacznikiem. Wybór natywnego VLAN-u na przełączniku wpływa na to, które ramki dotrą bez znacznika. Aktywne łącze fizyczne i dostęp do adresu zarządzającego nie potwierdzają odbioru ramki przez właściwy interfejs logiczny.',
    'W Network Management > Network Interfaces na nieużywanym porcie danych Gaia utwórz podinterfejs VLAN 110 i przypisz mu 192.0.2.1/24. Na odizolowanym przełączniku przesyłaj VLAN 110 ze znacznikiem na łączu do bramy, a bez znacznika na porcie klienta. Sprawdź topologię bramy i zezwól tylko na testową usługę HTTP do 198.51.100.20.',
    'Linux .10 → port access w VLAN 110 → łącze 802.1Q → brama Gaia w VLAN 110 pod adresem 192.0.2.1',
    'Po przełączeniu łącze jest aktywne, ale wpis sąsiada dla bramy pozostaje w stanie INCOMPLETE.',
    'Porównaj natywny VLAN i listę dozwolonych znaczników po obu stronach. Przed analizą polityki IP sprawdź, na których portach przełącznik uczy się adresów MAC w VLAN 110. Jeśli ARP działa, sprawdź topologię i trasę powrotną.',
    ['W sprawnym środowisku zapisz stan wpisu sąsiada dla bramy.', 'Usuń VLAN 110 tylko z odizolowanego łącza do bramy. Poczekaj na wygaśnięcie wpisu sąsiada na kliencie i potwierdź utratę łączności. Ponownie dopuść VLAN 110 i powtórz test usługi.'],
    'Klient ustala adres MAC bramy, a żądanie pasuje do przewidzianej reguły. Nie trzeba przypisywać tego samego adresu IP do interfejsu nadrzędnego.',
    'Przez niezależny kanał zarządzania przywróć konfigurację portów testowych przełącznika i Gaia. Sprawdź, czy adres IP bramy nie został przypisany dwukrotnie.',
    [['Dlaczego nie zacząć od zmiany reguły zapory?', 'Jeśli klient nie ustala adresu MAC bramy, problem występuje przed zwykłym przekazywaniem ruchu IP. Najpierw potwierdź dostarczenie ramek w warstwie drugiej.'],
     ['Kiedy należy przerwać migrację?', 'Wstrzymaj zmianę routingu, jeśli klient nie ustala adresu MAC bramy lub przełącznik uczy się go w niewłaściwym VLAN-ie. Wznów pracę po uzgodnieniu konfiguracji obu końców.']])
  register('uk', 'cp-gaia-vlan', 'Переведення з’єднання зі шлюзом із порту доступу на канал 802.1Q',
    'Підінтерфейси VLAN у Gaia приймають кадри з відповідною міткою. Вибір нативної VLAN на комутаторі впливає на те, які кадри надійдуть без мітки. Активне фізичне з’єднання й доступ до адреси керування не доводять, що кадр потрапив на потрібний логічний інтерфейс.',
    'У Network Management > Network Interfaces створіть на вільному порту даних Gaia підінтерфейс VLAN 110 і призначте йому 192.0.2.1/24. На ізольованому комутаторі передавайте VLAN 110 з міткою на каналі до шлюзу й без мітки на порту клієнта. Перевірте топологію шлюзу та дозвольте лише тестову службу HTTP до 198.51.100.20.',
    'Linux .10 → порт доступу у VLAN 110 → канал 802.1Q → шлюз Gaia у VLAN 110 з адресою 192.0.2.1',
    'Після перемикання канал активний, але запис сусіда для шлюзу залишається в стані INCOMPLETE.',
    'Порівняйте нативну VLAN і список дозволених міток на обох кінцях. Перш ніж аналізувати політику IP, перевірте, на яких портах комутатор вивчає MAC-адреси у VLAN 110. Якщо ARP працює, перевірте топологію і зворотний маршрут.',
    ['У справній лабораторії запишіть стан запису сусіда для шлюзу.', 'Вилучіть VLAN 110 лише з ізольованого каналу до шлюзу. Дочекайтеся завершення строку дії запису сусіда на клієнті й підтвердьте втрату зв’язку. Знову дозвольте VLAN 110 і повторіть перевірку служби.'],
    'Клієнт визначає MAC-адресу шлюзу, а запит відповідає передбаченому правилу. Призначати ту саму IP-адресу батьківському інтерфейсу не потрібно.',
    'Через незалежний канал керування відновіть конфігурацію тестових портів комутатора та Gaia. Переконайтеся, що IP-адресу шлюзу не призначено двічі.',
    [['Чому не варто починати зі зміни правила міжмережевого екрана?', 'Якщо клієнт не визначає MAC-адресу шлюзу, проблема виникає ще до звичайного пересилання IP-трафіку. Спочатку підтвердьте доставку кадрів на другому рівні.'],
     ['Коли слід зупинити міграцію?', 'Призупиніть зміну маршрутизації, якщо клієнт не визначає MAC-адресу шлюзу або комутатор вивчає її в іншій VLAN. Продовжуйте після узгодження конфігурації обох кінців.']])
  for (const lang of ['pl', 'uk']) {
    window.LEARNING_I18N[lang].vendors.services.categories['practice-cp-gaia-route'].summary = lang === 'pl'
      ? 'Siedem ćwiczeń po polsku obejmuje routing Gaia, reguły dostępu, VPN, synchronizację ClusterXL i VLAN. Polecenia zachowują oryginalną składnię.'
      : 'Сім вправ українською охоплюють маршрутизацію Gaia, правила доступу, VPN, синхронізацію ClusterXL і VLAN. Синтаксис команд збережено.'
  }
})()
