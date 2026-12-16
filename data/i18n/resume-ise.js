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

  register('pl', 'ise-psn-timeline', 'EAP-TLS • Ponowne uwierzytelnianie po awarii węzła PSN',
    'Awaria węzła PSN może przerwać wieloetapową wymianę EAP. Urządzenie dostępowe (NAD) decyduje o ponowieniu żądania lub wyborze innego serwera. Nowy węzeł może wymagać rozpoczęcia wymiany EAP od początku. Stan łącza klienta, bieżące uprawnienia i zapisy rozliczeniowe sesji mogą się różnić.',
    'ISE 3.2 i Catalyst IOS XE 17.x · rozproszone węzły PSN.',
    'Klient 802.1X → EAPOL → NAD 10.1.0.2 → RADIUS PSN-A .11 lub PSN-B .12 → decyzja o dostępie | dane rozliczeniowe → monitoring',
    'Zsynchronizuj polityki, zaufane urzędy certyfikacji i zegary dwóch testowych węzłów PSN. Zarejestruj NAD z rzeczywistym adresem źródłowym. Przypisz oba węzły do wydzielonej grupy AAA obsługującej uwierzytelnianie i rozliczanie sesji sieciowych. Włącz rekordy Start i Stop oraz obsługiwany interwał aktualizacji okresowych. Na porcie testowym włącz uwierzytelnianie certyfikatem. Zapisz sposób ponownego uwierzytelniania i warunki dostępu awaryjnego.',
    'Klient zgłasza przekroczenie czasu oczekiwania. Na NAD rośnie liczba żądań bez odpowiedzi od A. Na B brak nowej próby uwierzytelnienia, choć poprzednia sesja nadal ma stan Authorized.',
    'Uzgodnij czas zdarzeń na trzech urządzeniach. Na kliencie sprawdź ponowne rozpoczęcie EAP i zaufanie do certyfikatu. Na NAD porównaj grupę serwerów, zasady ponawiania, kryteria niedostępności i stan portu. Na każdym PSN sprawdź odebrane żądania i wysłane odpowiedzi. Access-Reject oznacza jawną odmowę dostępu.',
    ['Uwierzytelnij klienta testowego. Odłącz tylko ścieżkę laboratoryjną do A i wymuś ponowne uwierzytelnienie po stronie klienta. Zapisz czas ostatniej udanej próby oraz odzyskania dostępu.',
      'Na B odszukaj aktualizację Interim-Update lub nowy rekord Start, a po rozłączeniu rekord Stop. Przywróć A i powtórz próbę z tożsamością bez uprawnień. Odnotuj odmowę oddzielnie od przełączenia.'],
    'W chwili t0 klient rozpoczyna ponowne uwierzytelnianie. W t2 NAD ponawia żądanie do A. W t6 zaczyna się nowa wymiana z B, w t9 klient otrzymuje dostęp. Powiąż rekordy według NAS, klienta, identyfikatora sesji i czasu. Zapisz zmianę identyfikatora po restarcie.',
    'Przywróć łączność i usługi A, potwierdź replikację, przetestuj jedną nową dozwoloną sesję i sprawdź jej rekordy rozliczeniowe. Następnie przywróć preferencje serwerów i szablon portu.',
    [['Czy skrócić wszystkie czasy oczekiwania do sekundy?', 'Najpierw zmierz czas wymiany EAP, opóźnienie PKI i liczbę retransmisji. Zbyt szybkie przełączanie może przerywać poprawne negocjacje TLS i zwiększać obciążenie B.'],
      ['Czy autoryzowany port potwierdza ciągłość rozliczania?', 'Nie. Poprzednia autoryzacja może pozostać aktywna mimo awarii PSN. Sprawdź aktualizacje okresowe, rekordy Stop, luki i powtórzone rekordy Start.'],
      ['Dlaczego po Access-Reject nie próbować kolejnego PSN?', 'Serwer odpowiedział i podjął decyzję. Sprawdź tożsamość oraz reguły autoryzacji. Drugi dostępny węzeł powinien egzekwować tę samą politykę.']],
    'Określ dopuszczalny czas przerwy dla 200 równoczesnych ponownych uwierzytelnień. Rozróżnij czas ważności starej sesji, czas przywrócenia dostępu i maksymalną lukę w rozliczaniu.')

  register('uk', 'ise-psn-timeline', 'EAP-TLS • Повторна автентифікація після відмови вузла PSN',
    'Відмова вузла PSN може перервати багатоетапний обмін EAP. Пристрій мережевого доступу (NAD) вирішує, коли повторити запит або вибрати інший сервер. На новому вузлі може знадобитися почати обмін EAP заново. Стан каналу клієнта, чинна авторизація та записи обліку сеансу можуть не збігатися.',
    'ISE 3.2 і Catalyst IOS XE 17.x · розподілені вузли PSN.',
    'Клієнт 802.1X → EAPOL → NAD 10.1.0.2 → RADIUS PSN-A .11 або PSN-B .12 → рішення про доступ | дані обліку → моніторинг',
    'Синхронізуйте політики, довірені центри сертифікації та час на двох тестових PSN. Зареєструйте NAD за фактичною IP-адресою джерела. Додайте обидва вузли в окрему групу AAA для автентифікації та обліку мережевих сеансів. Увімкніть записи Start і Stop та підтримуваний інтервал проміжних оновлень. Увімкніть на тестовому порту автентифікацію за сертифікатом. Зафіксуйте умови повторної автентифікації й аварійного доступу.',
    'Клієнт повідомляє про перевищення часу очікування. На NAD зростає кількість запитів без відповіді від A. На B немає нової спроби автентифікації, хоча попередній сеанс досі має стан Authorized.',
    'Зіставте часові шкали трьох пристроїв. На клієнті перевірте повторний запуск EAP і довіру до сертифіката. На NAD перевірте групу серверів, правила повторів, критерії недоступності та стан порту. На кожному PSN звірте отримані запити й надіслані відповіді. Access-Reject означає явну відмову в доступі.',
    ['Автентифікуйте тестовий клієнт. Ізолюйте лише лабораторний шлях до A й запустіть повторну автентифікацію на клієнті. Запишіть час останньої успішної перевірки й відновлення доступу.',
      'На B знайдіть Interim-Update або новий запис Start, а після відключення запис Stop. Відновіть A та повторіть спробу з тестовим обліковим записом без дозволу. Окремо зафіксуйте відмову й перемикання.'],
    'У момент t0 клієнт починає повторну автентифікацію. У t2 NAD повторює запит до A. У t6 починається новий обмін із B, у t9 надано доступ. Зіставте записи за NAS, клієнтом, ідентифікатором сеансу й часом. Запишіть зміну ідентифікатора після перезапуску.',
    'Відновіть зв’язок і служби A, перевірте реплікацію, створіть один дозволений сеанс і перевірте його облік. Потім відновіть пріоритети серверів та шаблон порту.',
    [['Чи варто скоротити всі тайм-аути до секунди?', 'Спершу виміряйте тривалість обміну EAP, затримку PKI та кількість повторних передавань. Надто швидке перемикання може переривати коректне узгодження TLS і перевантажувати B.'],
      ['Чи авторизований порт доводить безперервність обліку?', 'Ні. Попередня авторизація може залишатися чинною під час відмови PSN. Перевірте проміжні оновлення, записи Stop, прогалини та дублікати Start.'],
      ['Чому після Access-Reject не звертатися до іншого PSN?', 'Сервер відповів і ухвалив рішення. Перевірте ідентичність та правила авторизації. Резервний вузол має застосовувати ту саму політику.']],
    'Визначте допустиму тривалість перерви для 200 одночасних повторних автентифікацій. Розмежуйте строк дії старого сеансу, час відновлення доступу та максимальну прогалину в обліку.')
  register('pl', 'ise-cert-identity', 'Certyfikat klienta • Oddziel zaufanie TLS od wyszukiwania konta',
    'Udana wymiana TLS potwierdza posiadanie klucza prywatnego odpowiadającego zaufanemu certyfikatowi. ISE musi jeszcze powiązać wybrany atrybut certyfikatu z właściwym kontem. Po zmianie szablonu wyszukiwanie tylko wśród użytkowników może spowodować odmowę dostępu wszystkim stacjom korzystającym z certyfikatów komputerów.',
    'Cisco ISE 3.x · EAP-TLS i testowa usługa katalogowa.',
    'Urządzenie zarządzane → łańcuch certyfikatów → profil uwierzytelniania certyfikatem w ISE → konto katalogowe → przyznana rola',
    'Wystaw dwa testowe certyfikaty klienta w tym samym laboratoryjnym CA. Ustaw jednakowy fikcyjny CN i różne wartości SAN UPN, test01@lab.example oraz test02@lab.example. W katalogu utwórz tylko test01. Dodaj CA jako zaufany do uwierzytelniania klientów. W Identity Management utwórz profil korzystający z SAN UPN i wybierz go w wydzielonej polityce EAP-TLS wymagającej wyszukiwania w katalogu.',
    'Po odnowieniu certyfikatu uwierzytelnianie kończy się błędem mimo tego samego wystawcy i podmiotu. Nowy certyfikat zawiera w SAN tylko nazwę DNS, a profil oczekuje UPN.',
    'Porównaj rozszerzenia obu certyfikatów, przeznaczenie do uwierzytelniania klienta i wyniki sprawdzania unieważnienia. Ustal, który profil wybrał ISE i jakiego klucza użył w katalogu. Zachowaj pełną weryfikację zaufania.',
    ['Na przełączniku laboratoryjnym z klientem 802.1X potwierdź sukces test01 i brak konta test02. Wystaw test01 certyfikat bez UPN. Powtórz próbę i wskaż pierwszy etap zakończony błędem.',
      'Wystaw certyfikat z prawidłowym SAN. Potwierdź dostęp przewidziany dla grupy i odmowę dostępu do chronionego zasobu spoza uprawnień.'],
    'Oba certyfikaty mają rozpoznawanego wystawcę i poprawne daty ważności. Tylko test01 odpowiada kontu w dozwolonym zakresie katalogu. Brak konta i błędny łańcuch zaufania ujawniają się na różnych etapach.',
    'Usuń testowe konta, unieważnij certyfikaty laboratoryjne i przywróć poprzedni wybór polityki. Zachowaj tylko zanonimizowane metadane.',
    [['Dlaczego sam CN może nie wystarczyć?', 'Szablon może nadać tę samą nazwę wyświetlaną różnym podmiotom. Wybierz atrybut kontrolowany podczas wystawiania certyfikatu i sprawdź jego unikatowość w katalogu.'],
      ['Co sprawdzić, jeśli walidacja serwera kończy się przed wyszukaniem klienta?', 'Sprawdź, czy klient ufa łańcuchowi PSN i akceptuje nazwę serwera. Może zakończyć TLS, zanim ISE rozpocznie wyszukiwanie w katalogu.']])

  register('uk', 'ise-cert-identity', 'Сертифікат клієнта • Розмежуйте довіру TLS і пошук облікового запису',
    'Успішний обмін TLS підтверджує володіння закритим ключем, що відповідає довіреному сертифікату. ISE ще має зіставити вибраний атрибут сертифіката з потрібним обліковим записом. Після зміни шаблону пошук лише серед користувачів може позбавити доступу всі станції із сертифікатами комп’ютерів.',
    'Cisco ISE 3.x · EAP-TLS і тестова служба каталогів.',
    'Керований пристрій → ланцюжок сертифікатів → профіль автентифікації за сертифікатом в ISE → обліковий запис у каталозі → призначена роль',
    'Випустіть два тестові клієнтські сертифікати в одному лабораторному CA. Задайте однаковий вигаданий CN і різні значення SAN UPN, test01@lab.example та test02@lab.example. У каталозі створіть лише test01. Додайте CA до довірених для автентифікації клієнтів. В Identity Management створіть профіль із SAN UPN і виберіть його в окремій політиці EAP-TLS, яка вимагає пошуку в каталозі.',
    'Після поновлення сертифіката автентифікація завершується помилкою, хоча видавець і суб’єкт не змінилися. Новий сертифікат містить у SAN лише ім’я DNS, а профіль очікує UPN.',
    'Порівняйте розширення обох сертифікатів, призначення для автентифікації клієнта й результати перевірки відкликання. Уточніть, який профіль вибрав ISE та за яким ключем виконує пошук у каталозі. Збережіть повну перевірку довіри.',
    ['На лабораторному комутаторі з клієнтом 802.1X підтвердьте успіх test01 і відсутність запису test02. Випустіть для test01 сертифікат без UPN. Повторіть спробу й визначте перший етап із помилкою.',
      'Випустіть сертифікат із правильним SAN. Перевірте доступ відповідно до групи й відмову для захищеного ресурсу поза межами дозволу.'],
    'Обидва сертифікати мають відомого видавця та коректні строки дії. Лише test01 відповідає запису в дозволеній області пошуку. Відсутність запису й помилка ланцюжка довіри виявляються на різних етапах.',
    'Видаліть тестові облікові записи, відкличте лабораторні сертифікати й відновіть попередній вибір політики. Залиште лише знеособлені метадані.',
    [['Чому самого CN може бути недостатньо?', 'Шаблон може призначати однакове відображуване ім’я різним суб’єктам. Виберіть атрибут, який контролюється під час видачі сертифіката, і перевірте його унікальність у каталозі.'],
      ['Що перевірити, якщо перевірка сервера завершується помилкою до пошуку клієнта?', 'Переконайтеся, що клієнт довіряє ланцюжку PSN і дозволяє ім’я сервера. Клієнт може перервати TLS ще до запиту ISE до каталогу.']])

  register('pl', 'ise-cwa-path', 'Dostęp gościnny • Usuń pętlę przekierowań do portalu',
    'Pierwsza autoryzacja MAB może nadać jedynie rolę wstępną. Przełącznik przekierowuje wybrany ruch przeglądarki, a zapytania DNS i ruch do portalu muszą dotrzeć bezpośrednio do celu. Ukończenie rejestracji w portalu i zmiana uprawnień sieciowych to osobne etapy.',
    'ISE 3.3 i Catalyst · centralne uwierzytelnianie WWW w sieci przewodowej.',
    'Gość 10.2.0.10 → port dostępowy → DNS .53 → portal PSN .11 → CoA → rola gościa',
    'W wydzielonym VLAN-ie gościnnym zapewnij DHCP, DNS i nazwę portalu objętą zaufanym certyfikatem. W ISE utwórz portal gościnny i profil CWA wskazujący lokalną listę ACL przekierowania na przełączniku. W przewodowej sieci IOS XE wyłącz z przekierowania DNS i ruch do portalu PSN przed dopasowaniem zwykłego HTTP. Ogranicz dozwolony ruch osobną polityką. Regułę dla zarejestrowanych gości umieść nad regułą początkowego przekierowania.',
    'Portal potwierdza powodzenie, lecz następne żądanie HTTP znów otwiera portal. W Live Logs widać jedynie pierwotną próbę MAB.',
    'Gdy brakuje ponownej autoryzacji, sprawdź dostarczenie CoA, identyfikację NAD i ustawienia zaufania dla autoryzacji dynamicznej. Jeśli pojawia się kolejna próba MAB, sprawdź kolejność reguł i status rejestracji gościa. Jeśli portal w ogóle się nie otwiera, zacznij od DNS i zaufania do certyfikatu.',
    ['Na nowym kliencie laboratoryjnym otwórz testową stronę HTTP. Zapisz nazwę początkowej ACL i zwrócony adres portalu. Ukończ rejestrację i porównaj szczegóły sesji.',
      'Zamień kolejność dwóch reguł laboratoryjnych, aby odtworzyć pętlę. Przywróć prawidłową kolejność i wykonaj test z nowym gościem.'],
    'Pierwsza sesja zawiera URL i ACL przekierowania. Po akceptacji gościa kolejna decyzja nadaje profil gościnny bez przekierowania. Zasoby firmowe w laboratorium pozostają niedostępne.',
    'Zakończ sesję gościa i wygaś konto testowe. Przywróć szablon portu gościnnego, usuń tymczasowe odwołania do ACL i sprawdź, czy urządzenie bez uwierzytelnienia nadal nie ma dostępu do zasobów firmowych.',
    [['Czy deny na przewodowej ACL przekierowania oznacza odrzucenie pakietu?', 'W tym kontekście deny wyłącza dopasowany ruch z przekierowania. Osobna polityka dostępu określa, który ruch wolno przekazać.'],
      ['Dlaczego nie zaczynać testu od przypadkowej strony HTTPS?', 'Weryfikacja nazwy hosta w TLS i mechanizmy bezpieczeństwa przeglądarki mogą przesłonić zachowanie przekierowania. Kontrolowany adres HTTP pozwala osobno zbadać przekierowanie i TLS portalu.']])

  register('uk', 'ise-cwa-path', 'Гостьовий доступ • Усуньте цикл переспрямувань на портал',
    'Початкова авторизація MAB може надати лише тимчасову роль. Комутатор переспрямовує вибраний трафік браузера, а запити DNS і трафік порталу мають надходити безпосередньо за призначенням. Завершення реєстрації на порталі та зміна мережевих дозволів є окремими етапами.',
    'ISE 3.3 і Catalyst · централізована вебавтентифікація в дротовій мережі.',
    'Гість 10.2.0.10 → порт доступу → DNS .53 → портал PSN .11 → CoA → гостьова роль',
    'В ізольованій гостьовій VLAN налаштуйте DHCP, DNS та ім’я порталу, яке покриває довірений сертифікат. В ISE створіть гостьовий портал і профіль CWA з посиланням на локальну ACL переспрямування на комутаторі. У дротовій мережі IOS XE виключіть із переспрямування DNS і трафік порталу PSN перед зіставленням звичайного HTTP. Окремою політикою обмежте дозволений доступ. Правило для зареєстрованих гостей розташуйте вище за правило початкового переспрямування.',
    'Портал підтверджує успішну реєстрацію, проте наступний HTTP-запит знову відкриває портал. У Live Logs видно лише початкову спробу MAB.',
    'Якщо повторної авторизації немає, перевірте доставку CoA, ідентифікацію NAD і налаштування довіри для динамічної авторизації. Якщо є нова спроба MAB, перевірте порядок правил і стан реєстрації гостя. Якщо портал взагалі не відкривається, почніть із DNS і довіри до сертифіката.',
    ['На новому лабораторному клієнті відкрийте тестову сторінку HTTP. Запишіть назву початкової ACL і отриману адресу порталу. Завершіть реєстрацію й порівняйте відомості про сеанс.',
      'Змініть порядок двох лабораторних правил, щоб відтворити цикл. Відновіть правильний порядок і повторіть перевірку з новим гостем.'],
    'Початковий сеанс містить URL та ACL переспрямування. Після підтвердження реєстрації нове рішення надає гостьовий профіль без переспрямування. Доступ до тестових корпоративних ресурсів залишається закритим.',
    'Завершіть гостьовий сеанс і припиніть дію тестового облікового запису. Відновіть шаблон гостьового порту, видаліть тимчасові посилання на ACL і переконайтеся, що пристрій без автентифікації досі не має доступу до корпоративних ресурсів.',
    [['Чи означає deny у дротовій ACL переспрямування відхилення пакета?', 'У цьому контексті deny виключає відповідний трафік із переспрямування. Окрема політика доступу визначає, який трафік дозволено передавати.'],
      ['Чому не варто починати перевірку з випадкового сайту HTTPS?', 'Перевірка імені хоста в TLS та механізми безпеки браузера можуть приховати поведінку переспрямування. Контрольований URL HTTP дає змогу перевірити початкове переспрямування окремо від TLS порталу.']])

  for (const lang of ['pl', 'uk']) {
    const overlay = window.LEARNING_I18N[lang].vendors.cisco
    const category = overlay.categories['practice-ise-psn-timeline'] ??= {}
    category.name ||= lang === 'pl' ? 'Usługi tożsamości i dostęp gościnny' : 'Служби ідентифікації та гостьовий доступ'
    category.summary = lang === 'pl'
      ? 'Przećwicz awarię PSN, wyszukiwanie konta według certyfikatu i autoryzację gościa po przekierowaniu do portalu.'
      : 'Відпрацюйте відмову PSN, пошук облікового запису за сертифікатом та авторизацію гостя після переспрямування на портал.'
  }
})()
