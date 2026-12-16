// Keep both command bodies canonical. The first concept also explains the GUI procedure.
(() => {
  function register(lang, id, title, overview, setup, flow, symptom, diagnosis, steps, result, restore, questions) {
    const pl = lang === 'pl'
    const scope = pl
      ? 'Check Point R82 · Użyj licencjonowanych środowisk Gaia i SmartConsole w odizolowanym laboratorium. Zapisz konfigurację początkową. '
      : 'Check Point R82 · Використовуйте ліцензовані Gaia та SmartConsole в ізольованій лабораторії. Збережіть початкову конфігурацію. '
    const expected = (pl ? 'Wynik symulacji — ' : 'Результат моделювання — ') + result
    window.LEARNING_I18N[lang].vendors.services.topics[id] = {
      title, overview,
      keyConcepts: [
        { term: pl ? 'Przygotowanie laboratorium' : 'Підготовка лабораторії', detail: scope + setup },
        { term: pl ? 'Wycofanie zmian' : 'Відкат змін', detail: restore }
      ],
      architectureDetails: [flow],
      cliTitles: pl ? ['Konfiguracja laboratoryjna', 'Weryfikacja w laboratorium'] : ['Лабораторна конфігурація', 'Перевірка в лабораторії'],
      troubleshooting: [{ symptom, causes: [diagnosis], resolution: [...steps, expected, restore] }],
      interviewQA: questions.map(([q, a]) => ({ q, a })),
      labExercise: { title, objectives: [symptom, expected], steps: [...steps, restore] }
    }
  }
  register('pl', 'cp-gaia-route', 'Bardziej szczegółowa trasa zmienia ścieżkę do jednego sterownika',
    'Gaia wybiera następny skok niezależnie od reguły dostępu w SmartConsole. Nieaktualna trasa do jednego hosta może odciąć sterownik, choć pozostałe urządzenia w tym samym rozgłaszanym prefiksie nadal działają.',
    'W Gaia Portal > Network Management > IPv4 Static Routes dodaj trasę do 198.51.100.0/24 przez 203.0.113.2. Zapewnij trasę powrotną do klienta. Zezwól na ICMP tylko między klientem a hostami testowymi. Na odizolowanej kopii dodaj trasę do 198.51.100.20/32 przez router 203.0.113.3, który nie ma trasy do zdalnej podsieci.',
    '192.0.2.10 → Gaia .1 → sieć tranzytowa 203.0.113.1/24 → routery .2 i .3 → 198.51.100.0/24',
    'Host .20 nie odpowiada, a .21 odpowiada. Oba adresy IP pasują do tej samej reguły zezwalającej na ruch.',
    'Porównaj trasy do obu adresów w Gaia. Sprawdź osiągalność wybranych następnych skoków i trasy powrotne. Tablica routingu klienta nie pokazuje, którą ścieżkę wybierze router pośredni.',
    ['Sprawdź odpowiedzi na ping z hostów .20 i .21 przed dodaniem trasy do hosta i po jej dodaniu.', 'Dla obu adresów zapisz wybraną bramę i wpis z dziennika dostępu. Usuń testową trasę /32 i potwierdź powrót łączności bez ponownej instalacji polityki.'],
    'Dla /24 Gaia wybiera router .2, a dla /32 router .3. Maszyna kliencka nadal kieruje ruch do obu hostów przez Gaia.',
    'Usuń tymczasową trasę /24 i testowe uprawnienie. Porównaj tablicę routingu z zapisaną konfiguracją początkową.',
    [['Czy niższa metryka trasy /24 zmieni ten wybór?', 'Jeśli trasa /32 jest aktywna i użyteczna, wygrywa dzięki dłuższemu prefiksowi. Preferencje tras porównuj dla tras o tej samej długości pasującego prefiksu.'],
     ['Jak sprawdzisz, czy problem leży na ścieżce powrotnej?', 'Potwierdź, że żądanie dociera do serwera. Sprawdź jego trasę do sieci źródłowej i ustal, czy wybrany następny skok prowadzi przez zaporę, która utworzyła sesję.']])
  register('uk', 'cp-gaia-route', 'Маршрут із довшим префіксом змінює шлях до одного контролера',
    'Gaia вибирає наступний вузол незалежно від правила доступу в SmartConsole. Застарілий маршрут до окремого хоста може перервати зв’язок із контролером, хоча інші пристрої в тому самому анонсованому префіксі працюють.',
    'У Gaia Portal > Network Management > IPv4 Static Routes додайте маршрут до 198.51.100.0/24 через 203.0.113.2. Забезпечте зворотний маршрут до клієнта. Дозвольте ICMP лише між клієнтом і тестовими хостами. На ізольованій копії додайте маршрут до 198.51.100.20/32 через маршрутизатор 203.0.113.3, який не має маршруту до віддаленої підмережі.',
    '192.0.2.10 → Gaia .1 → транзитна мережа 203.0.113.1/24 → маршрутизатори .2 і .3 → 198.51.100.0/24',
    'Хост .20 не відповідає, а .21 відповідає. Обидві IP-адреси відповідають тому самому правилу дозволу доступу.',
    'Порівняйте маршрути до обох адрес у Gaia. Перевірте доступність вибраних наступних вузлів і зворотні маршрути. Таблиця маршрутизації клієнта не показує, який шлях вибере проміжний маршрутизатор.',
    ['Перевірте відповіді на ping від .20 і .21 до та після додавання маршруту до окремого хоста.', 'Для обох адрес запишіть вибраний шлюз і запис із журналу доступу. Видаліть тестовий маршрут /32 і підтвердьте відновлення зв’язку без повторного встановлення політики.'],
    'Для /24 Gaia вибирає маршрутизатор .2, а для /32 — .3. Клієнтська машина й далі надсилає трафік до обох хостів через Gaia.',
    'Видаліть тимчасовий маршрут /24 і тестовий дозвіл. Порівняйте таблицю маршрутизації зі збереженою початковою конфігурацією.',
    [['Чи може нижча метрика маршруту /24 змінити цей вибір?', 'Якщо маршрут /32 активний і придатний для пересилання, він перемагає завдяки довшому префіксу. Пріоритети порівнюйте серед маршрутів з однаковою довжиною відповідного префікса.'],
     ['Як перевірити, чи проблема на зворотному шляху?', 'Переконайтеся, що запит доходить до сервера. Перевірте його маршрут до мережі джерела й з’ясуйте, чи веде вибраний шлях через міжмережевий екран, який створив сеанс.']])
  register('pl', 'cp-inline-layer', 'Dlaczego wyjątek HTTP poniżej warstwy zagnieżdżonej nie działa',
    'Reguła nadrzędna może przekazać pasujący ruch do warstwy zagnieżdżonej (Inline Layer). Podjęta tam decyzja może zakończyć ocenę w tej gałęzi, zanim ruch dotrze do kolejnej reguły na poziomie nadrzędnym. Osobno sprawdź kolejne warstwy typu Ordered Layer.',
    'Utwórz warstwę dostępu z regułą nadrzędną dla klienta 192.0.2.10 i serwera 198.51.100.20. W warstwie zagnieżdżonej zezwól na HTTPS, a na końcu dodaj regułę Drop z rejestrowaniem zdarzeń. W warstwie zewnętrznej poniżej reguły nadrzędnej zezwól na HTTP. Opublikuj zmiany i zainstaluj politykę tylko na bramie testowej.',
    'trust → grupa adresów docelowych reguły nadrzędnej → decyzja o usłudze w warstwie zagnieżdżonej → kolejne warstwy Ordered Layer → serwer źródłowy',
    'Wyjątek HTTP dodano poniżej reguły nadrzędnej, ale licznik dopasowań wyjątku wciąż wynosi zero.',
    'W Logs & Monitor prześledź dopasowanie reguły nadrzędnej oraz akcję w warstwie zagnieżdżonej. Sprawdź wpływ kolejnych warstw Ordered Layer. Potwierdź, na której bramie i w jakiej wersji zainstalowano politykę.',
    ['Narysuj gałęzie reguły nadrzędnej i warstwy zagnieżdżonej.', 'Z dozwolonej maszyny testowej wyślij oba żądania. Na kopii środowiska ogranicz regułę nadrzędną do HTTPS i ponownie sprawdź, czy żądanie HTTP trafia do reguły zewnętrznej.'],
    'Gdy obie usługi działają, a klient ufa certyfikatowi TLS, HTTPS zwraca kod 200. HTTP trafia do reguły Drop w warstwie zagnieżdżonej. Niższa reguła zezwalająca pozostaje nieużywana.',
    'W pakiecie laboratoryjnym usuń odwołania do warstwy testowej oraz tymczasowe reguły. Opublikuj zmiany i ponownie zainstaluj zapisaną politykę.',
    [['Po co rejestrować ruch trafiający do końcowej reguły warstwy zagnieżdżonej?', 'Dziennik pokazuje, które przypadki nie pasowały do wcześniejszych reguł tej warstwy. Niejawna decyzja bez wpisu utrudnia ustalenie miejsca odrzucenia.'],
     ['Jak przenieść taką strukturę na inną zaporę?', 'Rozpisz decyzje dla każdego warunku nadrzędnego i zachowaj działanie końcowej reguły warstwy zagnieżdżonej. Przeniesienie wszystkich zezwoleń nad wszystkie blokady może poszerzyć dostęp.']])
  register('uk', 'cp-inline-layer', 'Чому виняток HTTP нижче вкладеного рівня не спрацьовує',
    'Батьківське правило може передати відповідний трафік на вкладений рівень (Inline Layer). Ухвалене там рішення може завершити перевірку в цій гілці до переходу до наступного правила батьківського рівня. Окремо перевірте подальші рівні типу Ordered Layer.',
    'Створіть рівень доступу з батьківським правилом для клієнта 192.0.2.10 і сервера 198.51.100.20. На вкладеному рівні дозвольте HTTPS і додайте наприкінці правило Drop із журналюванням. На зовнішньому рівні нижче батьківського правила дозвольте HTTP. Опублікуйте зміни й установіть політику лише на тестовому шлюзі.',
    'trust → група адрес призначення батьківського правила → рішення щодо служби на вкладеному рівні → наступні рівні Ordered Layer → сервер застосунку',
    'Виняток HTTP додали нижче батьківського правила, але лічильник його спрацьовувань залишається нульовим.',
    'У Logs & Monitor простежте збіг із батьківським правилом і дію на вкладеному рівні. Перевірте вплив наступних рівнів Ordered Layer. З’ясуйте, на якому шлюзі й у якій версії встановлено політику.',
    ['Намалюйте гілки батьківського правила та вкладеного рівня.', 'Надішліть обидва запити з дозволеної тестової машини. На копії середовища обмежте батьківське правило протоколом HTTPS і повторно перевірте, чи потрапляє HTTP до зовнішнього правила.'],
    'Коли обидві служби працюють і клієнт довіряє сертифікату TLS, HTTPS повертає код 200. HTTP потрапляє до правила Drop на вкладеному рівні. Нижче правило дозволу залишається невикористаним.',
    'У лабораторному пакеті видаліть посилання на тестовий рівень і тимчасові правила. Опублікуйте зміни й повторно встановіть збережену політику.',
    [['Навіщо журналювати завершальне правило вкладеного рівня?', 'Журнал показує, які випадки не відповідали попереднім правилам саме цього рівня. Неявне рішення без запису ускладнює пошук місця відхилення.'],
     ['Як перенести цю структуру на інший міжмережевий екран?', 'Опишіть рішення для кожної батьківської умови й збережіть дію завершального правила вкладеного рівня. Переміщення всіх дозволів вище за всі заборони може розширити доступ.']])
  register('pl', 'cp-vpn-domain', 'Oddział dociera przez VPN tylko do jednej podsieci centrali',
    'W sieci VPN opartej na domenach domena szyfrowania określa chronione sieci za każdą bramą. Po rozbudowie LAN nowa podsieć może mieć poprawną trasę, lecz pozostawać poza domeną VPN lub zakresem reguły dostępu.',
    'W działającej społeczności VPN z dwiema bramami laboratoryjnymi utwórz obiekty sieci centrali 198.51.100.0/25 i 198.51.100.128/25. Na bramie centrali w Network Management > VPN Domain wskaż jawnie zdefiniowaną grupę. Na początek dodaj tylko 198.51.100.0/25. Zachowaj trasy do obu hostów i rejestruj ruch objęty testową regułą dostępu.',
    'Oddział 192.0.2.0/24 → brama satelitarna → szyfrowany tunel → brama centralna → podsieci centrali .0/25 i .128/25',
    'Tunel wygląda na sprawny, ale w dzienniku widać szyfrowanie wyłącznie dla hosta .20.',
    'Porównaj oba adresy z rzeczywistym zakresem domeny, konfiguracją drugiej bramy i kolumną VPN właściwej reguły. Po zmianie sprawdź akcje w dziennikach obu bram. Zablokuj możliwość przesłania ruchu testowego bez szyfrowania.',
    ['Użyj wydzielonych sieci testowych. Zezwól na ICMP tylko w ramach tej społeczności VPN.', 'Dodaj drugą podsieć do grupy laboratoryjnej, opublikuj zmiany i zainstaluj politykę na obu bramach. Wyślij nowe żądania do .20 i .200 i porównaj wyniki.'],
    'Początkowo tylko ruch do hosta w pierwszej podsieci powinien być chroniony. Po poprawieniu grupy potwierdź szyfrowanie dla obu adresów w dziennikach.',
    'Przywróć poprzedni skład grupy domeny i usuń testowe zezwolenia. Potwierdź, że zakres ochrony pozostałych członków społeczności nie uległ zmianie.',
    [['Dlaczego działające połączenie z drugą bramą może ukryć ten błąd?', 'Wcześniejsze uzgodnienia mogą nadal obsługiwać dotychczasowe podsieci. Sprawdź oddzielnie, czy ruch do nowego adresu jest szyfrowany.'],
     ['Kiedy warto jawnie zdefiniować domenę szyfrowania?', 'Gdy topologia obejmuje sieci tranzytowe lub zarządzające, które mają pozostać poza VPN. Wyznacz właściciela grupy i sprawdzaj jej skład po każdej rozbudowie adresacji.']])
  register('uk', 'cp-vpn-domain', 'Філія має доступ через VPN лише до однієї підмережі головного офісу',
    'У VPN на основі доменів домен шифрування визначає захищені мережі за кожним шлюзом. Після розширення LAN нова підмережа може мати правильний маршрут, але залишатися поза доменом VPN або межами правила доступу.',
    'У чинній лабораторній VPN-спільноті з двома шлюзами створіть об’єкти мереж головного офісу 198.51.100.0/25 та 198.51.100.128/25. На центральному шлюзі в Network Management > VPN Domain виберіть явно задану групу. Спочатку додайте лише 198.51.100.0/25. Збережіть маршрути до обох хостів та ввімкніть журналювання для тестового правила доступу.',
    'Філія 192.0.2.0/24 → периферійний шлюз → зашифрований тунель → центральний шлюз → підмережі офісу .0/25 і .128/25',
    'Тунель працює, проте запис про шифрування є лише для хоста .20.',
    'Зіставте обидві адреси з фактичними межами домену, налаштуваннями іншого шлюзу й колонкою VPN відповідного правила. Після зміни перевірте дії в журналах обох шлюзів. Унеможливте передавання тестового трафіку без шифрування.',
    ['Використайте окремі тестові мережі. Дозвольте ICMP лише в межах цієї VPN-спільноти.', 'Додайте другу підмережу до лабораторної групи, опублікуйте зміни й установіть політику на обох шлюзах. Надішліть нові запити до .20 та .200 і порівняйте результати.'],
    'Спочатку має бути захищений лише трафік до хоста в першій підмережі. Після виправлення складу групи підтвердьте шифрування для обох адрес за журналами.',
    'Відновіть попередній склад групи домену й видаліть тестові дозволи. Перевірте, чи збереглися початкові межі захисту інших учасників спільноти.',
    [['Чому справне з’єднання з іншим шлюзом може приховати цю проблему?', 'Попередні узгодження можуть і далі обслуговувати наявні підмережі. Окремо перевірте, чи шифрується трафік до нового вузла.'],
     ['Коли варто явно визначати домен шифрування?', 'Коли топологія охоплює транзитні або керівні мережі, які мають залишитися поза VPN. Призначте відповідального за групу й перевіряйте її склад після кожного розширення адресного простору.']])
  for (const lang of ['pl', 'uk']) {
    const vendor = window.LEARNING_I18N[lang].vendors.services
    vendor.categories['practice-cp-gaia-route'].summary = lang === 'pl'
      ? 'Ćwiczenia dotyczące routingu Gaia, warstwy Inline Layer i domen VPN są dostępne po polsku. Pozostałe ćwiczenia są po angielsku.'
      : 'Вправи з маршрутизації Gaia, вкладених рівнів Inline Layer і доменів VPN доступні українською. Решта вправ англійською.'
  }
})()
