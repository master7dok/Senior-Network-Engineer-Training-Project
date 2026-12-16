// Localized incident walkthroughs. CLI bodies and synthetic counters remain canonical.
(()=>{
 function register(lang,id,title,overview,scope,flow,fault,cause,steps,expected,restore,qa){
  const pl=lang==='pl'
  const objectives=[fault,expected]
  const actions=[...steps,restore]
  LEARNING_I18N[lang].vendors.fortinet.topics[id]={
   title,overview,
   keyConcepts:[{term:pl?'Zakres':'Обсяг',detail:scope},{term:pl?'Przywrócenie działania':'Відновлення роботи',detail:restore}],
   architectureDetails:[flow],
   cliTitles:pl?['Symulacja do analizy','Weryfikacja w laboratorium']:['Модель для аналізу','Перевірка в лабораторії'],
   troubleshooting:[{symptom:fault,causes:[cause],resolution:[...steps,expected,restore]}],
   interviewQA:qa.map(([q,a])=>({q,a})),
   labExercise:{title,objectives,steps:actions}
  }
 }
 register('pl','ft-memory','Tryb conserve i histereza progów pamięci',
 'FortiOS reaguje na obciążenie przed wyczerpaniem pamięci. Próg czerwony uruchamia tryb conserve, a zielony odpowiada za powrót do normalnej pracy. Przy skrajnym obciążeniu urządzenie może ograniczyć nowe sesje. Sprawdź ustawienia profili oraz zachowanie w razie braku zasobów.',
 'FortiOS 7.6.3 · 30 min · analiza symulowanych danych. Użyj progów odczytanych z badanego urządzenia.',
 '10.7.0.0/24 → zapora oddziału → repozytorium kopii 198.51.100.19.',
 'Dostęp do aplikacji nadal nie działa poniżej czerwonego progu. Brak wpisów o awarii procesu w badanym okresie.',
 'Progi wejścia i wyjścia są różne. Porównaj liczbę równoległych transferów z zajętością pamięci. Historia awarii może zawierać dane poufne.',
 ['Zaznacz chwile wejścia i wyjścia. Po zakończeniu zadania porównaj próbki procesów przy takim samym obciążeniu.','Zaproponuj zmniejszenie liczby transferów u źródła. Przed przełączeniem sprawdź zapas zasobów drugiego węzła.'],
 'Przy 85% pamięci urządzenie pozostaje w trybie conserve. Po powrocie do 80% sprawdź nową sesję z inspekcją oraz dostarczanie logów.',
 'Przywracaj równoległość stopniowo. Nie wywołuj przeciążenia i nie podnoś progów na potrzeby ćwiczenia.',
 [['Czy wyjście z trybu conserve potwierdza ciągłość ochrony?','Porównaj decyzje inspekcji i odrzucenia z konfiguracją działania awaryjnego oraz logami z całego okresu.'],
 ['Jak odróżnić wzrost obciążenia od wycieku pamięci?','Porównaj kolejne cykle. Rosnący poziom minimalny po zakończeniu podobnych zadań wymaga analizy procesów.'],
 ['Dlaczego nie przełączać klastra od razu?','Drugi węzeł może przejąć ten sam ruch lub mieć za mało zasobów. Sprawdź zapas oraz synchronizację sesji.']])
 register('uk','ft-memory','Режим conserve і гістерезис порогів пам’яті',
 'FortiOS реагує на навантаження до вичерпання пам’яті. Червоний поріг вмикає режим conserve, зелений визначає момент відновлення. За критичного навантаження пристрій може обмежити нові сеанси. Перевірте профілі й налаштування дій при нестачі ресурсів.',
 'FortiOS 7.6.3 · 30 хв · аналіз змодельованих даних. Використовуйте фактичні пороги пристрою.',
 '10.7.0.0/24 → міжмережевий екран філії → сховище резервних копій 198.51.100.19.',
 'Застосунок недоступний навіть нижче червоного порога. У журналі немає запису про аварійне завершення процесу.',
 'Пороги входу і виходу різні. Зіставте кількість паралельних передавань із використанням пам’яті. Історія збоїв може містити конфіденційні дані.',
 ['Позначте час входу і виходу. Після завершення завдання порівняйте показники процесів за однакового навантаження.','Запропонуйте обмежити паралельність на джерелі. Перед перемиканням перевірте запас ресурсів другого вузла.'],
 'При 85% пристрій залишається в режимі conserve. Після зниження до 80% перевірте новий сеанс з інспекцією і доставку журналів.',
 'Поступово відновлюйте паралельність. Не створюйте дефіцит пам’яті й не підвищуйте пороги для цієї вправи.',
 [['Чи доводить вихід із conserve безперервність захисту?','Зіставте перевірені й відхилені сеанси з аварійними налаштуваннями та журналами за весь період.'],
 ['Як відрізнити навантаження від витоку пам’яті?','Порівняйте повторні цикли роботи. Зростання мінімального споживання після однакових завдань потребує перевірки процесів.'],
 ['Чому не варто одразу перемикати кластер?','Другий вузол може отримати те саме навантаження або мати замало ресурсів. Перевірте запас і синхронізацію сеансів.']])
 register('pl','ft-cpu','Obciążenie procesu inspekcji a przeciążenie łącza',
 'Średnia może ukryć przeciążenie jednego procesu. Porównaj tempo tworzenia sesji, liczbę pakietów i ilość skanowanych danych z okresem spokojnym.',
 'FortiOS 7.6.0 · 30 min · krótki odczyt w odizolowanym środowisku.',
 'Klient kompilacji 10.8.0.5 → reguła proxy 18 → serwer pakietów 198.51.100.40.',
 'Po zmianie sposobu pobierania pakietów rośnie opóźnienie. Jeden proces WAD jest zajęty, a łącze wykorzystane w 20%.',
 'Podejrzewaj serię krótkich sesji TLS. Sprawdź ponowne użycie połączeń i czas trafień w regułę. Nazwa procesu nie wskazuje klienta.',
 ['Wykonaj dwa krótkie odczyty. Zamknij widok top klawiszem q. Zapisz CPU, pamięć i tempo tworzenia sesji.','Porównaj tę samą ilość danych z ponownym użyciem połączeń i bez niego. Oblicz medianę oraz najdłuższy czas odpowiedzi.'],
 'Po przywróceniu ponownego użycia połączeń liczba nowych sesji spada poniżej 200/s przy podobnym transferze. Opóźnienia wracają do normy.',
 'Zakończ test i przywróć ustawienia klienta. Restart procesu zrywa sesje i usuwa część dowodów.',
 [['Dlaczego mierzyć tempo tworzenia sesji?','Zapotrzebowanie na operacje uzgadniania TLS zmienia się niezależnie od liczby bajtów.'],
 ['Jak sprawdzić regresję akceleracji NPU?','Porównaj kwalifikujące się przepływy z tymi samymi interfejsami i profilami. Ruch proxy jest słabym punktem odniesienia.'],
 ['Kiedy zgłosić problem producentowi?','Gdy problem powtarza się na określonej wersji przy obsługiwanym obciążeniu. Dołącz zanonimizowane próbki, czas i różnice konfiguracji.']])
 register('uk','ft-cpu','Навантаження процесу інспекції та перевантаження каналу',
 'Середні показники можуть приховувати перевантаження окремого процесу. Порівняйте темп створення сеансів, кількість пакетів і обсяг перевірених даних зі спокійним періодом.',
 'FortiOS 7.6.0 · 30 хв · коротке спостереження в ізольованому середовищі.',
 'Клієнт збірки 10.8.0.5 → правило проксі 18 → сервер пакетів 198.51.100.40.',
 'Після зміни завантаження пакетів затримка зростає. Один процес WAD завантажений, канал зайнятий на 20%.',
 'Перевірте гіпотезу про короткі сеанси TLS. Зіставте повторне використання з’єднань і час спрацювання правила. Назва процесу не вказує клієнта.',
 ['Зробіть два короткі вимірювання. Вийдіть із top клавішею q. Запишіть CPU, пам’ять і темп створення сеансів.','Передайте однаковий обсяг даних з повторним використанням з’єднань і без нього. Порівняйте медіану та найбільшу затримку.'],
 'Після відновлення повторного використання з’єднань кількість нових сеансів падає нижче 200/с за подібного трафіку. Затримка нормалізується.',
 'Завершіть тест і відновіть налаштування клієнта. Перезапуск процесу перериває сеанси і знищує частину доказів.',
 [['Навіщо вимірювати темп створення сеансів?','Кількість операцій узгодження TLS змінюється незалежно від обсягу даних.'],
 ['Як перевірити погіршення роботи NPU?','Порівняйте придатні для прискорення потоки на однакових інтерфейсах і профілях. Трафік проксі погано підходить для еталону.'],
 ['Коли звертатися до виробника?','Коли проблема відтворюється на конкретній версії за підтримуваного навантаження. Додайте знеособлені вимірювання, час і різницю конфігурацій.']])
})()
