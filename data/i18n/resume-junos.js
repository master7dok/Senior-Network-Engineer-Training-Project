// Junos evidence reviews. Preserve the canonical configuration and show commands.
(()=>{
 const base=LEARNING_HUB.vendors.find(v=>v.id==='juniper').categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))
 function add(lang,id,title,overview,flow,fault,cause,steps,expected,restore,qa,design){
  const pl=lang==='pl'
  const platform=base.find(t=>t.id===id).tags[0]
  const architectureDetails=[flow]
  if(design)architectureDetails.push(design,pl?'Oceń granice zaufania, obie ścieżki, lokalizację awarii i warunek wycofania zmiany.':'Оцініть межі довіри, обидва напрямки, локалізацію відмови й умову відкату.')
  LEARNING_I18N[lang].vendors.juniper.topics[id]={
   title,overview,architectureDetails,
   keyConcepts:[{term:pl?'Zakres':'Обсяг',detail:platform+(pl?' · Użyj izolowanego środowiska z odpowiednią licencją i zapisz stan początkowy.':' · Використовуйте ізольоване ліцензоване середовище. Збережіть початковий стан.')},{term:pl?'Odtworzenie':'Відновлення',detail:restore}],
   cliTitles:pl?['Dane do ćwiczenia','Sprawdzenie stanu']:['Вхідні дані','Перевірка стану'],
   troubleshooting:[{symptom:fault,causes:[cause],resolution:[...steps,expected,restore]}],
   interviewQA:qa.map(([q,a])=>({q,a})),
   labExercise:{title,objectives:[fault,expected],steps:[...steps,restore]}
  }
 }
 add('pl','jn-sr-mpls','SR-MPLS · oblicz etykiety dla różnych bloków SRGB',
 'Segment prefiksowy może być ogłaszany jako indeks. Nadawca oblicza etykietę na podstawie bloku kolejnego węzła. Jej zmiana po drodze może być prawidłowa.',
 'A → B → C → D 192.0.2.44/32','Audyt zgłasza błąd po porównaniu samych numerów etykiet.',
 'Odtwórz SRGB każdego sąsiada. Sprawdź zakres i unikatowość indeksu w ramach właściwego algorytmu.',
 ['D ogłasza indeks 44. B ma blok 16000–16999, C ma 24000–24999. Porównaj wpis przychodzący B z lokalną etykietą C.','Rozważ zmianę bloku C na 32 wpisy. Wskaż prefiksy, dla których zabraknie indeksu.'],
 'Symulacja · A wysyła 16044 do B. B zamienia 16044 na 24044 w stronę C. Przed ostatnim węzłem etykieta może zostać zdjęta.',
 'Przywróć plan etykiet, sprawdź osiągalność adresów loopback oraz stan zaprogramowanych etykiet.',
 [['Po co ujednolicać SRGB?','Ułatwia to śledzenie ścieżek i ogranicza pomyłki. Różne bloki działają przy poprawnych ogłoszeniach i programowaniu.'],['Czy indeks wyznacza fizyczną ścieżkę?','Prefiks węzła podlega wybranemu algorytmowi. Wymuszenie konkretnego sąsiedztwa wymaga dodatkowego ograniczenia.']],
 'Zaprojektuj etapową migrację bloków w dwóch lokalizacjach. Sprawdź kolizje i niezależnie przetestuj transport.')
 add('uk','jn-sr-mpls','SR-MPLS · розрахунок міток для різних блоків SRGB',
 'Сегмент префікса можна оголосити як індекс. Відправник розраховує мітку на основі блоку наступного вузла. Зміна номера на шляху може бути правильною.',
 'A → B → C → D 192.0.2.44/32','Аудит помилково вважає заміну мітки збоєм через різні номери.',
 'Відновіть SRGB кожного наступного вузла. Перевірте межі блоку, унікальність індексу та алгоритм.',
 ['D оголошує індекс 44. Блок B — 16000–16999, C — 24000–24999. Порівняйте вхідний запис B з локальною міткою C.','На схемі зменште блок C до 32 записів. Визначте префікси, індекси яких не вміщуються.'],
 'Модель · A надсилає 16044 до B. B замінює 16044 на 24044 у напрямку C. Перед останнім вузлом мітку можна зняти.',
 'Відновіть план міток. Перевірте доступність адрес loopback і програмування міток.',
 [['Навіщо узгоджувати SRGB?','Це спрощує трасування і зменшує кількість помилок. Різні блоки працюють за умови правильного оголошення та програмування.'],['Чи визначає індекс точний фізичний шлях?','Префікс вузла використовує обраний алгоритм. Для проходження через конкретне сусідство потрібне додаткове обмеження.']],
 'Сплануйте поетапну міграцію блоків у двох центрах. Перевірте конфлікти й незалежно протестуйте транспорт.')
 add('pl','jn-rsvp-protection','RSVP-TE · potwierdź gotowość ścieżki zapasowej',
 'Stan Up na wejściu nie wskazuje aktywnej ścieżki ani dostępności rezerwy. Sprawdź osobno aktualny przebieg, ochronę i przepustowość.',
 'A → B → D, zapas przez C','Test IP przez C działa, lecz podczas prac ścieżka zapasowa jest niedostępna.',
 'Porównaj żądane pasmo z niezarezerwowanym dla właściwego priorytetu. Sprawdź wskazane przeskoki, atrybuty łączy i błędy sygnalizacji.',
 ['Na stanowisku RSVP zanotuj aktywną ścieżkę i rezerwację 200 Mb/s. Minimum przez B wynosi 500 Mb/s, a przez C tylko 150 Mb/s.','Zamodeluj 250 Mb/s przez C. Potwierdź sygnalizację rezerwy przed przerwaniem jednego łącza w laboratorium. Porównaj ruch i historię LSP.'],
 'Symulacja · początkowo brakuje 50 Mb/s. Prześledź przebieg trasy i historię sygnalizacji.',
 'Przywróć ścieżkę podstawową, sprawdź trasę i zwolnij tymczasową rezerwację.',
 [['Czy osiągalność IGP zapewnia ochronę?','Ograniczenia ścieżki i kontrola zasobów RSVP mogą odrzucić trasę osiągalną przez IP.'],['Dlaczego mierzyć opóźnienie po awarii?','Rezerwa może zapewnić pasmo, ale przekroczyć budżet opóźnienia aplikacji. Zmierz transakcję.']])
 add('uk','jn-rsvp-protection','RSVP-TE · перевірка готовності резервного шляху',
 'Вхідний LSP може залишатися в стані Up після переходу на резерв. Окремо перевірте активний маршрут, готовність захисту й пропускну здатність.',
 'A → B → D, резерв через C','IP через C працює, проте під час обслуговування резервний шлях недоступний.',
 'Зіставте запит зі смугою без резервування для відповідного пріоритету. Перевірте визначені переходи, атрибути каналів і помилки сигналізації.',
 ['На стенді RSVP зафіксуйте шлях і резервування 200 Мбіт/с. Мінімум через B становить 500 Мбіт/с, через C — 150 Мбіт/с.','Змоделюйте 250 Мбіт/с через C. Перевірте сигналізацію резерву перед відключенням одного лабораторного каналу. Зіставте трафік з історією LSP.'],
 'Модель · спочатку бракує 50 Мбіт/с. Перевірте фактичний маршрут та історію сигналізації.',
 'Відновіть основний шлях, перевірте маршрут і звільніть тимчасовий резерв.',
 [['Чи гарантує досяжність IGP готовність резерву?','Обмеження шляху та перевірка ресурсів RSVP можуть відхилити доступний IP-маршрут.'],['Навіщо вимірювати затримку після перемикання?','Резерв може відповідати вимогам до смуги, але порушувати бюджет затримки застосунку. Виміряйте транзакцію.']])
 add('pl','jn-forwarding-proof','Od aktywnej trasy do zaprogramowanych następnych skoków',
 'Junos rozdziela wybór trasy i przekazywanie. Rekurencja może prowadzić od odległego next hop do kilku lokalnych sąsiadów.',
 'Klient → MX → 192.0.2.9 → usługa 198.51.100.10','Widoczne są dwie trasy transportowe, ale klient zawsze używa jednego interfejsu.',
 'Sprawdź zestaw zaprogramowanych ścieżek i politykę eksportu do tablicy przekazywania. Jeden przepływ nie pozwala ocenić rozkładu ECMP.',
 ['Zbierz trzy odczyty na tym samym MX i w tej samej tablicy. Narysuj rekurencję przez .1 i .5.','Wyślij w izolacji niewielki ruch dla kilku par adresów. Porównaj przyrosty liczników z wynikiem jednego przepływu.'],
 'Symulacja · następny skok BGP może wskazywać wpis pośredni lub złożony. Sprawdź jego członków.',
 'Zatrzymaj ruch, usuń trasy testowe i potwierdź pierwotny zestaw ścieżek.',
 [['Dlaczego w przechwyconej ramce nie widać adresu next hop BGP?','Może to być zdalny loopback. Prześledź rekurencję do lokalnego sąsiada.'],['Czy tablica przekazywania potwierdza działanie ASIC?','Pokazuje zamiar przekazywania. Sprawdź liczniki sprzętowe i rzeczywisty ruch.']])
 add('uk','jn-forwarding-proof','Від активного маршруту до запрограмованих наступних переходів',
 'У Junos вибір маршруту й пересилання перевіряють окремо. Рекурсія може зіставити віддалений next hop із кількома локальними сусідами.',
 'Клієнт → MX → 192.0.2.9 → сервіс 198.51.100.10','Видно два транспортні шляхи, але клієнт завжди використовує один інтерфейс.',
 'Перевірте запрограмовані переходи та політику експорту до таблиці пересилання. Один потік не показує розподілу ECMP.',
 ['Зберіть три знімки стану на одному MX у тій самій таблиці. Накресліть рекурсію через .1 та .5.','Передайте невеликий обсяг тестових даних між кількома парами адрес. Порівняйте зміни лічильників із результатом для одного потоку.'],
 'Модель · наступний перехід BGP може посилатися на непрямий або складений запис. Перевірте його склад.',
 'Зупиніть трафік, приберіть тестові маршрути й підтвердьте початковий набір переходів.',
 [['Чому у фізичному захопленні не видно next hop BGP?','Це може бути віддалена адреса loopback. Відстежте рекурсію до локального сусіда.'],['Чи підтверджує таблиця пересилання роботу ASIC?','Вона відображає намір пересилання. Перевірте апаратні лічильники й фактичний трафік.']])
 add('pl','jn-hidden-path','Przywróć trasę iBGP z nieosiągalnym następnym skokiem',
 'Aktywna sesja BGP może dostarczyć nieużyteczne NLRI. Zewnętrzny następny skok musi być osiągalny we właściwym kontekście routingu.',
 'Brzeg zewnętrzny → graniczny MX → rdzeń iBGP → oddział','Po wymianie routera granicznego rdzeń traci prefiks 198.51.100.0/24. Brzeg nadal go osiąga.',
 'Sprawdź powód ukrycia trasy. Odróżnij odrzucenie przez import od braku trasy do 203.0.113.1. Loopback brzegu 192.0.2.1 jest osiągalny.',
 ['W izolowanej parze iBGP ogłoś jeden prefiks z zachowanym następnym skokiem. Sprawdź odbiór i rozwiązywanie adresu.','Zastosuj next-hop-self tylko dla trasy testowej lub przywróć ścieżkę transportową. Sprawdź ruch powrotny.'],
 'Symulacja · trasa ukryta ma nieosiągalny następny skok. Sesja może pozostać aktywna podczas naprawy.',
 'Przywróć politykę eksportu i poprzednie ogłoszenia. Sprawdź pozostałe prefiksy.',
 [['Dlaczego nie wprowadzać do IGP wszystkich zewnętrznych podsieci?','Zwiększa to zależność IGP od zmian zewnętrznych. Zapewnij tylko potrzebny transport.'],['Czy brak ukrytych tras potwierdza import?','Nie. Sprawdź, czy sąsiad ogłosił prefiks i czy polityka go przyjęła.']])
 add('uk','jn-hidden-path','Відновлення прихованого маршруту iBGP з недоступним наступним переходом',
 'Активна сесія BGP може передавати непридатні NLRI. Зовнішня адреса наступного переходу має бути доступна у відповідній таблиці маршрутизації.',
 'Зовнішній вузол → граничний MX → ядро iBGP → філія','Після заміни граничного маршрутизатора ядро втрачає 198.51.100.0/24. На межі префікс далі доступний.',
 'Перевірте причину приховування. Відрізніть відмову політики імпорту від відсутності маршруту до 203.0.113.1. Адреса loopback 192.0.2.1 доступна.',
 ['На ізольованій парі iBGP оголосіть один префікс зі збереженням наступного переходу. Окремо перевірте отримання і досяжність.','Застосуйте next-hop-self лише для тестового префікса або відновіть транспорт. Перевірте зворотний шлях.'],
 'Модель · прихований маршрут має недоступний наступний перехід. Сесія може залишатися активною під час виправлення.',
 'Відновіть політику експорту й початкові оголошення. Перевірте незмінність інших префіксів.',
 [['Чому небажано додавати в IGP усі зовнішні підмережі?','Це збільшує залежність від зовнішніх змін. Забезпечте лише потрібну транспортну досяжність.'],['Чи підтверджує відсутність прихованих маршрутів успішний імпорт?','Ні. Перевірте оголошення на сусідньому вузлі та рішення політики імпорту.']])
 add('pl','jn-ospf-forwarding','Zewnętrzne LSA z nieosiągalnym adresem przekazywania',
 'Gdy adres przekazywania w LSA jest różny od zera, sama osiągalność ASBR nie wystarcza do wyznaczenia trasy.',
 'Odbiorca w obszarze 0 → ASBR 192.0.2.1 → sieć zewnętrzna przez 192.0.2.9','Wszystkie routery widzą LSA, lecz jeden nie instaluje trasy do 198.51.100.0/24.',
 'Porównaj trasy obejmujące 192.0.2.9 na obu odbiorcach. Sprawdź, czy filtr lub agregacja na granicy obszaru ukrywa sieć tranzytową.',
 ['W laboratorium odczytaj adres przekazywania z LSA. Zapisz protokół i obszar trasy do tego adresu.','Przywróć wewnętrzne ogłoszenie sieci tranzytowej. Porównaj tablice tras bez zmiany metryki zewnętrznej.'],
 'Symulacja · trasa zewnętrzna do 192.0.2.9 nie wystarcza. Potrzebna jest trasa OSPF wewnątrzobszarowa lub międzyobszarowa.',
 'Przywróć politykę obszaru i usuń testową redystrybucję przed odłączeniem interfejsów.',
 [['Co oznacza adres 0.0.0.0 w tym polu?','Router oblicza ścieżkę przez ASBR, który ogłosił LSA.'],['Czy zmiana E2 na E1 pomoże?','Nie. Zmiana sposobu porównania metryk nie zapewni osiągalności adresu przekazywania.']])
 add('uk','jn-ospf-forwarding','Зовнішнє LSA з недосяжною адресою пересилання',
 'Якщо адреса пересилання в LSA ненульова, самої досяжності ASBR для обчислення маршруту недостатньо.',
 'Отримувач в області 0 → ASBR 192.0.2.1 → зовнішня мережа через 192.0.2.9','Усі маршрутизатори бачать LSA, але один не встановлює маршрут до 198.51.100.0/24.',
 'Порівняйте маршрути, що охоплюють 192.0.2.9, на обох отримувачах. Перевірте, чи фільтрація або агрегація на межі області приховує транзитну мережу.',
 ['На стенді прочитайте адресу пересилання в LSA. Запишіть протокол та область маршруту до цієї адреси.','Відновіть внутрішнє оголошення транзитної мережі. Порівняйте таблиці маршрутів без зміни зовнішньої метрики.'],
 'Модель · зовнішнього маршруту до 192.0.2.9 недостатньо. Потрібен внутрішньообласний або міжобласний маршрут OSPF.',
 'Відновіть політику області й приберіть тестовий перерозподіл маршрутів перед відключенням інтерфейсів.',
 [['Що означає 0.0.0.0 у цьому полі?','Маршрутизатор обчислює шлях через ASBR, який оголосив LSA.'],['Чи допоможе зміна E2 на E1?','Ні. Зміна способу порівняння метрик не забезпечить досяжності адреси пересилання.']])
})()
