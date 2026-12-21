// Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module E Localization (Part 2: Topics 14–25)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, and acronyms in English.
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

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // 14. nx5d2a-vpc-role-election
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-role-election',
    {
      title: 'Вибір ролей vPC: `role priority`, вирішення нічиї та непреемптивна механіка',
      designBrief:
        'Проаналізуйте механіку вибору ролей vPC під час холодного завантаження та відновлення Peer-Link: `role priority` (1–65535, типово 32667), тай-брейк за System MAC, непреемптивна стабілізація та операційні пастки ролей.',
      overview:
        '**Призначення й архітектура:** Кожен домен vPC детерміновано обирає один комутатор **Operational Primary** та один **Operational Secondary** через CFSoE під час ініціалізації суміжності Peer-Link. Вибір порівнює `role priority` (діапазон `1–65535`, типово `32667`, **перемагає менше значення**), а у разі рівності застосовує тай-брейк за **найменшим System MAC-адресом шасі** (`show vpc role`). Критично важливо, що після обрання роль Operational Primary є **непреемптивною**: якщо комутатор Primary перезавантажиться або тимчасово втратить Peer-Link, Secondary бере роль Operational Primary і зберігає її навіть після повернення налаштованого Primary в мережу.',
      keyConcepts: [
        {
          term: 'Залежності: порівняння пріоритетів і тай-брейк за System-MAC',
          detail:
            'Під час початкового формування домену vPC через CFSoE Peer-1 і Peer-2 обмінюються `role priority`. Менше числове значення перемагає (`role priority 100` виграє у `200`, а обидва виграють у типового `32667`). Якщо на обох комутаторах залишити типовий `role priority` `32667` (або налаштувати однакові числа), NX-OS розвʼязує нічию за найменшим локальним MAC-адресом шасі — через це заміна шасі за RMA може непередбачувано змінити власника Primary.'
        },
        {
          term: 'Непреемптивна стабілізація та поведінка при відновленні',
          detail:
            'Припустімо, `N9K-1` (`role priority 100`) є Operational Primary, а `N9K-2` (`role priority 200`) — Operational Secondary. Якщо `N9K-1` перезавантажується, `N9K-2` підвищується до `secondary, operational primary`. Коли `N9K-1` відновлюється, `N9K-1` приєднується як `primary, operational secondary` — це запобігає зайвій другій події збіжності. Примітка: `role priority` **не** перевіряється самим лише Peer-Keepalive до формування Peer-Link, якщо не спрацьовує `auto-recovery` під час подвійного завантаження.'
        },
        {
          term: 'Операційні ризики та зміна `role priority` наживо',
          detail:
            'Зміна `role priority` на вже збіжному vPC-парі **не** викликає миттєвої преемпції! Вона набуде чинності лише під час наступної перебудови Peer-Link або перезавантаження peer-комутатора. Більше того, операційне припущення, що `N9K-1` є Operational Primary, без перевірки `show vpc role` призводить до того, що інженери вимикають не ту гілку Peer-Link або неправильно оцінюють, який комутатор призупинить vPC під час збою.'
        }
      ],
      architectureDetails: [
        {
          title: 'Налаштування, верифікація та узгодження зі STP Root',
          detail:
            'Найкраща практика: явно задайте `role priority 100` на Peer-1 (також STP Root primary, якщо `peer-switch` вимкнено, хоча `peer-switch` наполегливо рекомендується) і `role priority 200` на Peer-2. Перевіряйте поточний операційний стан, налаштовані пріоритети та локальний/peer System MAC через `show vpc role` і `show vpc brief`.'
        },
        {
          title: 'Поведінка при збоях і платформні обмеження',
          detail:
            'На Nexus 9000 NX-OS немає ключового слова `preempt` усередині `vpc domain` (на відміну від HSRP/VRRP); зміна ролей відбувається лише тоді, коли поточний Operational Primary виходить з ладу, втрачає Peer-Link або на ньому пересмикують `vpc peer-link` (`shutdown`/`no shutdown` на Peer-Link поточного Operational Primary примусово передає роль peer-комутатору, але це спричиняє переривання). Завжди перевіряйте поведінку конкретного релізу NX-OS перед спробою навмисного перемикання ролей.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не примушуйте повторний вибір ролей вимиканням Peer-Link на живому продакшн-комутаторі в робочі години — пересмикування Peer-Link миттєво спричиняє короткочасне призупинення на Operational Secondary та коливання STP/LACP на кожному dual-homed vPC та orphan-порті.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед зміною значень `role priority` у домені з типовим збігом `32667` зафіксуйте `show vpc role` і `checkpoint pre-role-tune` на обох комутаторах; застосуйте явні пріоритети (`100` / `200`) без переривань (оскільки зміни пріоритету є непреемптивними) і дозвольте вирівнюванню ролей відбутися природно під час наступного планового вікна поетапного оновлення, або відкотіть рядки пріоритету командою `rollback running-config checkpoint pre-role-tune`.'
        }
      ],
      cliTitles: [
        'Детермінована асиметрична конфігурація Role Priority (Simulated evidence)',
        'Розбір виводу `show vpc role` після відмови проти початкового завантаження (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` явно показує `vPC local role-priority : 100`, `vPC peer role-priority : 200`, локальний і peer MAC-адреси шасі для тай-брейку та поточний стан `vPC role` (`primary` проти `primary, operational secondary`).',
      troubleshooting: [
        {
          symptom: 'Після заміни шасі Peer-1 за RMA володіння роллю Primary несподівано перейшло до Peer-2 під час холодного завантаження',
          causes: [
            'Обидва комутатори залишалися з типовим `role priority 32667`, тому вибір перейшов до порівняння найменшого MAC-адресу шасі.',
            'Нове шасі з RMA надійшло з більшим заводським MAC-адресом, ніж у Peer-2, програвши тай-брейк за MAC.'
          ],
          resolution: [
            'Завжди налаштовуйте явний асиметричний `role priority` (`100` на Peer-1, `200` на Peer-2) у базових шаблонах замість покладання на типовий `32667`.',
            'Застосуйте явні пріоритети вже зараз, щоб майбутні планові цикли обслуговування сходилися детерміновано.'
          ]
        },
        {
          symptom: 'Інженер оновив `role priority 50` на Peer-1 (`primary, operational secondary`), очікуючи, що він негайно поверне Operational Primary',
          causes: [
            'Вибір ролей vPC є суворо непреемптивним; редагування `role priority` у живому домені не перезапускає вибір.',
            'Operational Primary залишається на Peer-2, доки Peer-2 не перезавантажиться або не перебудується Peer-Link.'
          ],
          resolution: [
            'Залиште живий домен без втручання (`primary, operational secondary` пересилає трафік у data plane ідентично).',
            'Заплануйте контрольоване поетапне перезавантаження Peer-2 у наступне вікно обслуговування, якщо повернення Operational Primary на Peer-1 операційно необхідне.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Прогнозування вибору ролей і тай-брейку при холодному завантаженні та RMA',
        objectives: [
          'Точно застосовувати правила порівняння пріоритетів і тай-брейку за MAC',
          'Прогнозувати непреемптивні стани під час послідовних перезавантажень шасі'
        ],
        steps: [
          'Маючи `N9K-A` (`role priority 32667`, MAC `00:11:22:33:44:55`) та `N9K-B` (`role priority 32667`, MAC `00:11:22:33:44:10`), визначте, який комутатор виграє Operational Primary при одночасному завантаженні.',
          'Тепер задайте `role priority 100` на `N9K-A` і `200` на `N9K-B` без перезавантаження: визначте, чи стане `N9K-A` негайно Operational Primary.',
          'Простежте точний вивід `show vpc role` на обох комутаторах після того, як `N9K-B` перезавантажиться для оновлення NX-OS і повернеться в мережу.'
        ]
      },
      interviewQA: [
        {
          q: 'Як Nexus vPC розвʼязує нічию, якщо обидва комутатори залишено з типовим `role priority` `32667`?',
          a: 'B1-B2: Комутатор із найменшим локальним System MAC-адресом шасі виграє Operational Primary. Деталі Senior: Якщо залишити обидва peer-комутатори на `32667`, володіння роллю Primary залежатиме від прошитих на заводі апаратних MAC-адрес — отже, майбутня заміна шасі за RMA може непомітно перекинути роль Primary під час холодного перезавантаження. Явні пріоритети `100` проти `200` усувають лотерею апаратних MAC.'
        },
        {
          q: 'Якщо `N9K-1` перебуває у стані `primary, operational secondary` і ви знизите його `role priority` зі `100` до `10`, чи витіснить він `N9K-2` одразу?',
          a: 'B1-B2: Ні — зміна `role priority` у живому домені vPC ніколи не запускає автоматичну преемпцію. Деталі Senior: NX-OS оцінює `role priority` лише тоді, коли суміжність vPC peer встановлюється зі стану down/down або коли поточний Operational Primary відмовляє чи перезавантажується. Оскільки непреемптивність запобігає зайвому перериванню, зміна лишається неактивною до наступної перебудови Peer-Link або перезавантаження Peer-2.'
        },
        {
          q: 'Який напрямок перемагає у vPC `role priority` — більше число чи менше — і яке значення є типовим?',
          a: 'B1-B2: Перемагає менше число, а типове значення `role priority` дорівнює `32667`. Деталі Senior: Допустимий діапазон — від `1` до `65535`. Налаштування `role priority 100` на Peer-1 і `200` на Peer-2 інтуїтивно узгоджується з принципом «менше = краще» у STP (хоча памʼятайте, що в HSRP перемагає більше число — `110` проти `100`, тоді як у STP і vPC `role priority` перемагає менше!).'
        },
        {
          q: 'У щойно завантаженому домені, де `N9K-2` (`role priority 200`) увімкнувся на 3 хвилини раніше за `N9K-1` (`role priority 100`), що станеться, коли `N9K-1` завершить завантаження і підніме Peer-Link?',
          a: 'B1-B2: Оскільки `N9K-2` уже взяв роль Operational Primary через `auto-recovery`, перебуваючи на самоті, `N9K-1` приєднається непреемптивно як `primary, operational secondary`. Деталі Senior: Щойно `N9K-2` завершує таймер `auto-recovery reload-delay` і піднімає vPC наодинці, він утримує `operational primary`. Коли `N9K-1` приєднується до Peer-Link згодом, непреемптивний дизайн залишає `N9K-2` у ролі `operational primary`, щоб живі потоки не флапали.'
        }
      ]
    },
    {
      title: 'Elekcja ról vPC: `role priority`, rozstrzyganie remisów i mechanika bez wywłaszczania',
      designBrief:
        'Przeanalizuj mechanikę elekcji ról vPC podczas zimnego startu i przywracania Peer-Link: `role priority` (1–65535, domyślnie 32667), tie-breaker oparty na System MAC, stabilizację bez wywłaszczania oraz pułapki operacyjne ról.',
      overview:
        '**Przeznaczenie i architektura:** Każda domena vPC deterministycznie wybiera jeden przełącznik **Operational Primary** i jeden **Operational Secondary** przez CFSoE podczas inicjalizacji sąsiedztwa Peer-Link. Elekcja porównuje `role priority` (zakres `1–65535`, domyślnie `32667`, **wygrywa niższa wartość**), a remisy rozstrzyga przy użyciu **najniższego System MAC chassis** (`show vpc role`). Co kluczowe, po wyborze rola Operational Primary jest **bez wywłaszczania (non-preemptive)**: jeśli przełącznik Primary przeładuje się lub tymczasowo straci Peer-Link, Secondary przejmuje Operational Primary i zachowuje tę rolę nawet po powrocie skonfigurowanego Primary do sieci.',
      keyConcepts: [
        {
          term: 'Zależności: porównanie priorytetów i tie-breaker System-MAC',
          detail:
            'Podczas początkowego tworzenia domeny vPC przez CFSoE Peer-1 i Peer-2 wymieniają `role priority`. Niższa wartość liczbowa wygrywa (`role priority 100` pokonuje `200`, a oba pokonują domyślne `32667`). Jeśli oba przełączniki pozostają na domyślnym `role priority 32667` (lub mają identyczne liczby), NX-OS rozstrzyga remis najniższym lokalnym adresem MAC chassis — co sprawia, że wymiana chassis RMA potrafi nieprzewidywalnie odwrócić własność roli Primary.'
        },
        {
          term: 'Stabilizacja bez wywłaszczania i zachowanie podczas odzyskiwania',
          detail:
            'Załóżmy, że `N9K-1` (`role priority 100`) jest Operational Primary, a `N9K-2` (`role priority 200`) jest Operational Secondary. Jeśli `N9K-1` się zrestartuje, `N9K-2` awansuje do `secondary, operational primary`. Gdy `N9K-1` odzyska sprawność, dołącza jako `primary, operational secondary` — zapobiegając zbędnej drugiej konwergencji. Uwaga: `role priority` **nie** jest sprawdzany przez sam Peer-Keepalive przed utworzeniem Peer-Link, chyba że podczas podwójnego startu zadziała `auto-recovery`.'
        },
        {
          term: 'Ryzyka operacyjne i zmiana `role priority` na żywo',
          detail:
            'Modyfikacja `role priority` w już skonwergowanej parze vPC **nie** wywołuje natychmiastowego wywłaszczenia! Zaczyna działać dopiero przy kolejnej odbudowie Peer-Link lub restarcie peer-a. Co więcej, operacyjne zakładanie, że `N9K-1` jest Operational Primary bez sprawdzenia `show vpc role`, powoduje, że inżynierowie wyłączają niewłaściwą gałąź Peer-Link albo źle rozumieją, który przełącznik zawiesi porty vPC podczas awarii.'
        }
      ],
      architectureDetails: [
        {
          title: 'Konfiguracja, weryfikacja i wyrównanie z STP Root',
          detail:
            'Dobra praktyka: jawnie ustaw `role priority 100` na Peer-1 (oraz STP Root primary, jeśli `peer-switch` jest wyłączony, choć `peer-switch` jest zdecydowanie zalecany) i `role priority 200` na Peer-2. Weryfikuj bieżący stan operacyjny, skonfigurowane priorytety oraz lokalny/peer System MAC za pomocą `show vpc role` i `show vpc brief`.'
        },
        {
          title: 'Zachowanie przy awariach i ograniczenia platformowe',
          detail:
            'W Nexus 9000 NX-OS nie istnieje słowo kluczowe `preempt` wewnątrz `vpc domain` (w przeciwieństwie do HSRP/VRRP); zmiana roli zachodzi tylko wtedy, gdy obecny Operational Primary ulegnie awarii, utraci Peer-Link lub jego `vpc peer-link` zostanie zresetowany (`shutdown`/`no shutdown` na Peer-Link obecnego Operational Primary wymusza przełączenie na peer-a, choć jest zakłócające). Zawsze zweryfikuj zachowanie danej wersji NX-OS przed próbą celowego przerzucenia roli.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie wymuszaj ponownej elekcji ról poprzez wyłączenie Peer-Link na produkcyjnym przełączniku w godzinach pracy — zresetowanie Peer-Link natychmiast wywołuje przejściowe zawieszenia na Operational Secondary oraz wahania STP/LACP na każdym porcie dual-homed vPC i orphan.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: przed zmianą wartości `role priority` w domenie z domyślnym remisem `32667` zapisz `show vpc role` oraz `checkpoint pre-role-tune` na obu przełącznikach; zastosuj jawne priorytety (`100` / `200`) bez zakłóceń (ponieważ zmiany priorytetu nie wywłaszczają) i pozwól wyrównaniu ról zadziałać naturalnie w kolejnym oknie aktualizacji kroczącej lub wycofaj linie priorytetu poleceniem `rollback running-config checkpoint pre-role-tune`.'
        }
      ],
      cliTitles: [
        'Deterministyczna asymetryczna konfiguracja Role Priority (Simulated evidence)',
        'Dekodowanie wyniku `show vpc role` po awarii vs przy starcie początkowym (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` jawnie raportuje `vPC local role-priority : 100`, `vPC peer role-priority : 200`, lokalny oraz peer adres MAC chassis dla tie-breakera i bieżący stan `vPC role` (`primary` vs `primary, operational secondary`).',
      troubleshooting: [
        {
          symptom: 'Po wymianie RMA chassis Peer-1 własność Primary nieoczekiwanie przeszła na Peer-2 przy zimnym starcie',
          causes: [
            'Oba przełączniki pozostały na domyślnym `role priority 32667`, więc elekcja oparła się na najniższym adresie MAC chassis.',
            'Nowe chassis RMA przyszło z wyższym fabrycznym adresem MAC niż Peer-2, przegrywając tie-breaker MAC.'
          ],
          resolution: [
            'Zawsze konfiguruj jawny asymetryczny `role priority` (`100` na Peer-1, `200` na Peer-2) w szablonach bazowych zamiast polegać na domyślnym `32667`.',
            'Zastosuj jawne priorytety teraz, aby przyszłe planowe okna serwisowe zbiegały deterministycznie.'
          ]
        },
        {
          symptom: 'Inżynier zmienił `role priority 50` na Peer-1 (`primary, operational secondary`), oczekując natychmiastowego odzyskania Operational Primary',
          causes: [
            'Elekcja ról vPC jest ściśle pozbawiona wywłaszczania; edycja `role priority` na działającej domenie nie uruchamia ponownej elekcji.',
            'Operational Primary pozostaje na Peer-2 do momentu przeładowania Peer-2 lub odbudowy Peer-Link.'
          ],
          resolution: [
            'Pozostaw działającą domenę bez ingerencji (`primary, operational secondary` przekazuje ruch w data plane identycznie).',
            'Zaplanuj kontrolowany restart kroczący Peer-2 w kolejnym oknie serwisowym, jeśli odzyskanie Operational Primary na Peer-1 jest wymagane operacyjnie.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Przewidywanie elekcji ról i tie-breakera przy zimnym starcie oraz RMA',
        objectives: [
          'Precyzyjnie stosować reguły porównywania priorytetów i tie-breakera MAC',
          'Przewidywać stany bez wywłaszczania podczas sekwencyjnych restartów chassis'
        ],
        steps: [
          'Mając `N9K-A` (`role priority 32667`, MAC `00:11:22:33:44:55`) i `N9K-B` (`role priority 32667`, MAC `00:11:22:33:44:10`), wskaż przełącznik, który wygra Operational Primary przy jednoczesnym starcie.',
          'Następnie ustaw `role priority 100` na `N9K-A` i `200` na `N9K-B` bez restartu: określ, czy `N9K-A` natychmiast zostanie Operational Primary.',
          'Prześledź dokładny wynik `show vpc role` na obu przełącznikach po przeładowaniu `N9K-B` w celu aktualizacji NX-OS i jego powrocie do pracy.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak Nexus vPC rozstrzyga remisy, gdy oba przełączniki pozostawiono z domyślnym `role priority` równym `32667`?',
          a: 'B1-B2: Przełącznik z najniższym lokalnym adresem System MAC chassis wygrywa Operational Primary. Szczegóły Senior: Pozostawienie obu peerów na `32667` uzależnia własność roli Primary od fabrycznie wypalonych adresów MAC — co oznacza, że przyszła wymiana RMA chassis może po cichu odwrócić rolę Primary podczas zimnego restartu. Jawne priorytety `100` vs `200` eliminują loterię sprzętowych MAC.'
        },
        {
          q: 'Jeśli `N9K-1` ma status `primary, operational secondary` i obniżysz jego `role priority` ze `100` do `10`, czy natychmiast wywłaszczy `N9K-2`?',
          a: 'B1-B2: Nie — zmiana `role priority` w działającej domenie vPC nigdy nie wywołuje automatycznego wywłaszczenia. Szczegóły Senior: NX-OS ocenia `role priority` wyłącznie przy zestawianiu sąsiedztwa vPC ze stanu down/down albo gdy bieżący Operational Primary ulegnie awarii lub przeładowaniu. Ponieważ brak wywłaszczania zapobiega zbędnym przerwom, zmiana czeka uśpiona do kolejnej odbudowy Peer-Link lub restartu Peer-2.'
        },
        {
          q: 'Która wartość wygrywa w vPC `role priority` — wyższa czy niższa — i jaka jest wartość domyślna?',
          a: 'B1-B2: Wygrywa niższa wartość, a domyślny `role priority` to `32667`. Szczegóły Senior: Prawidłowy zakres to `1` do `65535`. Ustawienie `role priority 100` na Peer-1 i `200` na Peer-2 intuicyjnie pasuje do konwencji STP „niższy wygrywa” (pamiętaj jednak, że HSRP używa zasady „wyższy wygrywa”, np. `110` vs `100`, podczas gdy STP i vPC `role priority` używają „niższy wygrywa”!).'
        },
        {
          q: 'W świeżo uruchomionej domenie, w której `N9K-2` (`role priority 200`) włączył się 3 minuty przed `N9K-1` (`role priority 100`), co się stanie, gdy `N9K-1` zakończy bootowanie i podniesie Peer-Link?',
          a: 'B1-B2: Ponieważ `N9K-2` przejął już Operational Primary przez `auto-recovery`, działając w pojedynkę, `N9K-1` dołączy bez wywłaszczania jako `primary, operational secondary`. Szczegóły Senior: Gdy `N9K-2` zakończy timer `auto-recovery reload-delay` i podniesie vPC samodzielnie, utrzymuje `operational primary`. Gdy później `N9K-1` dołączy do Peer-Link, konstrukcja bez wywłaszczania pozostawia `N9K-2` jako `operational primary`, aby działające przepływy nie flappowały.'
        }
      ]
    }
  );

  // =========================================================================
  // 15. nx5d2a-vpc-peer-switch
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-peer-switch',
    {
      title: '`peer-switch`: синхронізація STP Root і запобігання стрибкам збіжності після перезавантаження',
      designBrief:
        'Дослідіть, як `peer-switch` синхронізує Spanning Tree Bridge ID між обома peer-комутаторами vPC за допомогою спільного `vPC system-mac`, усуваючи транзієнти повторної збіжності STP TCN/PVID/Root-Port під час перезавантаження Primary.',
      overview:
        '**Призначення й архітектура:** Без **`peer-switch`** кожен комутатор Nexus запускає STP із власним фізичним Bridge MAC шасі — це означає, що лише Operational Primary генерує BPDU на портах vPC, а Operational Secondary змушений підтримувати незалежне представлення моста з нижчим пріоритетом. Якщо Primary перезавантажиться, нижчі комутатори STP виявляють новий Root Bridge ID від Secondary, що запускає рукостискання STP proposal/agreement, скидання MAC через TCN і короткі затримки L2-збіжності. Увімкнення **`peer-switch`** усередині `vpc domain <id>` на обох peer-комутаторах налаштовує їх на оголошення **абсолютно однакового STP Bridge ID** (із використанням спільного `vPC system-mac`), щоб нижчі комутатори бачили єдиний незмінний STP Root Bridge навіть під час перезавантажень peer-ів.',
      keyConcepts: [
        {
          term: 'Залежності: ідентичний пріоритет STP та глобальний паритет Type-1',
          detail:
            '`peer-switch` є параметром **Global Type-1 consistency** — його НЕОБХІДНО налаштувати на ОБОХ peer-комутаторах одночасно разом з однаковими значеннями `spanning-tree vlan <range> priority` (наприклад, `4096` або `0` і на Peer-1, і на Peer-2!). Якщо увімкнути `peer-switch` лише на одному peer-комутаторі, глобальна перевірка узгодженості провалиться і vPC призупиняться.'
        },
        {
          term: 'Механіка пересилання пакетів і BPDU',
          detail:
            'Коли `peer-switch` активний і обидва комутатори Nexus є STP Root (`priority 4096`), І Primary, І Secondary генерують ідентичні Root BPDU на своїх локальних портах-учасниках vPC, використовуючи спільний `vPC system-mac` як Root ID і Bridge ID. Нижчі комутатори доступу отримують однакові Root BPDU на кожній гілці Port-Channel і взагалі не помічають перемикання, якщо один із peer-ів Nexus перезавантажується.'
        },
        {
          term: 'Поведінка при збоях, операційні ризики та платформні обмеження',
          detail:
            'Памʼятайте, що `peer-switch` уніфікує представлення STP Root лише на **портах-учасниках vPC**, коли пара vPC є STP Root (або верхня топологія STP узгоджена ідентично). На **не-vPC портах** (транках orphan-комутаторів), якщо `peer-switch` увімкнено й обидва peer-и діють як Root з однаковими Bridge ID, переконайтеся, що нижчі не-vPC комутатори не сприймуть хибно дубльовані Root Bridge ID через окремі кабелі поза Port-Channel — використовуйте стандартний `spanning-tree port type edge` на хостових портах і належне планування пріоритетів STP, якщо наявні нижчі не-vPC комутатори.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна налаштування та верифікації',
          detail:
            'Увімкніть `peer-switch` під `vpc domain <id>` на обох Peer-1 і Peer-2 та налаштуйте однаковий `spanning-tree vlan 1-3967 priority 4096` (нижчий за будь-який нижчий комутатор доступу) на обох комутаторах. Перевірте через `show spanning-tree vlan <id>` (підтвердіть, що `Root ID` і `Bridge ID` збігаються з `vPC system-mac` `00:23:04:ee:be:<id>` на ОБОХ peer-ах!) та `show vpc consistency-parameters global`.'
        },
        {
          title: 'Відновлення та взаємодія з `peer-gateway`',
          detail:
            'Коли Peer-1 перезавантажується і повертається в роботу з активним `peer-switch`, Peer-1 відновлює передачу ідентичного STP Root Bridge ID без примушування нижчих комутаторів перераховувати Root Port-и або очищати таблиці MAC (придушення `TCN`). Зауважте, що `peer-switch` розвʼязує переходи STP Root на Layer 2, тоді як `peer-gateway` розвʼязує асиметричні MAC-відповіді на Layer 3 — виробничі дизайни Nexus вмикають **обидва**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не вмикайте `peer-switch` лише на одному peer-комутаторі Nexus (це спричиняє збій Global Type-1) і ніколи не залишайте `spanning-tree vlan <range> priority` асиметричним (наприклад, `4096` на Peer-1 і `8192` на Peer-2) після увімкнення `peer-switch` — невідповідні пріоритети STP порушують синхронізацію `peer-switch` і викликають коливання STP Root під час відмови.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: увімкнення або видалення `peer-switch` змінює живі STP Bridge ID на портах vPC і може спричинити короткий цикл STP proposal/agreement. Завжди створюйте `checkpoint pre-peerswitch` на обох peer-ах і плануйте перемикання у вікні обслуговування; для відкату виконайте `no peer-switch` одночасно на обох комутаторах (або `rollback running-config checkpoint pre-peerswitch`) і повторно перевірте `show spanning-tree root`.'
        }
      ],
      cliTitles: [
        'Увімкнення `peer-switch` з однаковими пріоритетами STP Root на обох peer-ах (Simulated evidence)',
        'Перевірка спільного STP Root і Bridge ID на обох peer-ах (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree vlan 100` на ОБОХ Peer-1 і Peer-2 показує `This bridge is the root` з ідентичним віртуальним Bridge Address `0023.04ee.be64` (`vPC system-mac`), а `show vpc consistency-parameters global` підтверджує статус `Peer-switch` `success`.',
      troubleshooting: [
        {
          symptom: 'Нижчі комутатори доступу Catalyst фіксують зміни STP Root Bridge і скидання MAC через TCN щоразу, коли Peer-1 перезавантажується',
          causes: [
            '`peer-switch` відсутній у `vpc domain`, тому Peer-1 і Peer-2 оголошують різні фізичні Bridge MAC шасі.',
            'Або `peer-switch` увімкнено, але Peer-1 і Peer-2 мають різні значення `spanning-tree vlan priority` (`4096` проти `8192`).'
          ],
          resolution: [
            'Увімкніть `peer-switch` під `vpc domain` на обох peer-ах під час вікна обслуговування.',
            'Задайте однаковий `spanning-tree vlan <range> priority 4096` на обох Peer-1 і Peer-2 і переконайтеся, що `show spanning-tree root` показує спільний Bridge ID `0023.04ee.beXX` на обох комутаторах.'
          ]
        },
        {
          symptom: 'Усі порти vPC призупиняються миттєво після того, як інженер вводить `peer-switch` на Peer-1',
          causes: [
            '`peer-switch` є параметром узгодженості Global Type-1 і ще не був введений на Peer-2.',
            'CFSoE виявив невідповідність Global Type-1 (`Local: enabled` проти `Peer: disabled`).'
          ],
          resolution: [
            'Негайно введіть `peer-switch` усередині `vpc domain` також на Peer-2 (або відкотіть `no peer-switch` на Peer-1).',
            'Підтвердіть, що `show vpc consistency-parameters global` повертає `success` і всі порти vPC коректно відновлюються.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація уніфікації STP Bridge ID за допомогою `peer-switch`',
        objectives: [
          'Порівняти `Root ID` та `Bridge ID` до і після увімкнення `peer-switch`',
          'Пояснити, чому пріоритети STP мають бути абсолютно однаковими на обох peer-ах'
        ],
        steps: [
          'Порівняйте вивід `show spanning-tree vlan 100` на Peer-1 і Peer-2 без `peer-switch` (`priority 4096` проти `8192`) і з `peer-switch` (`priority 4096` на обох).',
          'Обчисліть результуючий `Root ID Priority` для VLAN 100 із використанням розширеного System ID (`4096 + 100 = 4196`).',
          'Поясніть, чому увімкнення `peer-switch` лише на Peer-1 запускає збій домену Global Type-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку саме проблему розвʼязує `peer-switch` у домені Cisco vPC?',
          a: 'B1-B2: Він змушує обидва комутатори Nexus виглядати як єдиний Spanning Tree Root Bridge, щоб нижчі комутатори не бачили зміни STP Root при перезавантаженні одного peer-а. Деталі Senior: Без `peer-switch` Peer-1 і Peer-2 оголошують різні фізичні MAC шасі як свій Bridge ID. Якщо Primary перезавантажиться, нижчі комутатори проходять перерахунок STP та очищення таблиць MAC через TCN. `peer-switch` синхронізує обидва peer-и на спільний Bridge ID `vPC system-mac`, щоб обидва надсилали ідентичні BPDU.'
        },
        {
          q: 'Коли `peer-switch` увімкнено, чи має Peer-1 все ще мати нижчий пріоритет STP (`4096`), ніж Peer-2 (`8192`)?',
          a: 'B1-B2: Ні! Із `peer-switch` і Peer-1, і Peer-2 ПОВИННІ бути налаштовані з абсолютно однаковим пріоритетом STP (наприклад, `4096`). Деталі Senior: Налаштування `4096` на Peer-1 і `8192` на Peer-2 знецінює `peer-switch`, оскільки два комутатори оголошуватимуть різні Root Priority, знову спричиняючи зміни STP Root під час відмови. Однакові пріоритети STP дозволяють обом оголошувати абсолютно однаковий Root Bridge ID.'
        },
        {
          q: 'Що станеться, якщо ви спершу увімкнете `peer-switch` на Peer-1 і зачекаєте 5 хвилин перед налаштуванням на Peer-2?',
          a: 'B1-B2: Усі порти vPC негайно не пройдуть перевірку узгодженості, оскільки `peer-switch` є параметром Global Type-1! Деталі Senior: CFSoE фіксує невідповідність Global Type-1 (`Local Value: enabled`, `Peer Value: disabled`) по всьому домену vPC. Завжди готуйте команди для Peer-1 і Peer-2 поруч і застосовуйте їх одну за одною у межах вікна обслуговування.'
        },
        {
          q: 'Чи усуває `peer-switch` потребу в `peer-gateway`?',
          a: 'B1-B2: Ні — `peer-switch` обробляє BPDU протоколу Spanning Tree на Layer 2, тоді як `peer-gateway` обробляє маршрутизацію Layer 3 на фізичний MAC-адрес peer-а. Деталі Senior: Вони розвʼязують абсолютно незалежні рівні: `peer-switch` запобігає подіям збіжності L2 STP TCN/Root при перезавантаженні peer-а, тоді як `peer-gateway` запобігає L3 blackholing та відкиданням на Peer-Link від пристроїв, які відповідають напряму на вбудований MAC маршрутизатора замість віртуального MAC HSRP/VRRP.'
        }
      ]
    },
    {
      title: '`peer-switch`: synchronizacja STP Root i zapobieganie wahaniom konwergencji po restarcie',
      designBrief:
        'Przeanalizuj, jak `peer-switch` synchronizuje Spanning Tree Bridge ID na obu peerach vPC przy użyciu współdzielonego `vPC system-mac`, eliminując przejściowe rekonwergencje STP TCN/PVID/Root-Port podczas przeładowania Primary.',
      overview:
        '**Przeznaczenie i architektura:** Bez **`peer-switch`** każdy przełącznik Nexus uruchamia STP z własnym fizycznym Bridge MAC chassis — co oznacza, że tylko Operational Primary generuje BPDU na portach vPC, a Operational Secondary musi utrzymywać niezależny widok mostu o niższym priorytecie. Jeśli Primary się przeładuje, przełączniki STP poniżej wykrywają nowy Root Bridge ID z Secondary, wywołując uzgodnienia STP proposal/agreement, czyszczenie tablic MAC przez TCN i krótkie przerwy konwergencji L2. Włączenie **`peer-switch`** wewnątrz `vpc domain <id>` na obu peerach konfiguruje oba przełączniki tak, aby prezentowały **dokładnie ten sam STP Bridge ID** (z użyciem współdzielonego `vPC system-mac`), dzięki czemu przełączniki poniżej widzą jeden niezmienny STP Root Bridge nawet podczas restartów peerów.',
      keyConcepts: [
        {
          term: 'Zależności: identyczny priorytet STP i globalna spójność Type-1',
          detail:
            '`peer-switch` jest parametrem **Global Type-1 consistency** — MUSI zostać skonfigurowany na OBU peerach jednocześnie wraz z identycznymi wartościami `spanning-tree vlan <range> priority` (np. `4096` lub `0` zarówno na Peer-1, jak i Peer-2!). Jeśli `peer-switch` zostanie włączony tylko na jednym peerze, globalne sprawdzanie spójności zawiedzie i porty vPC zostaną zawieszone.'
        },
        {
          term: 'Mechanika przekazywania pakietów i BPDU',
          detail:
            'Gdy `peer-switch` jest aktywny i oba przełączniki Nexus są STP Root (`priority 4096`), ZARÓWNO Primary, jak i Secondary generują identyczne Root BPDU na swoich lokalnych portach członkowskich vPC, używając współdzielonego `vPC system-mac` jako Root ID i Bridge ID. Przełączniki dostępowe poniżej otrzymują pasujące Root BPDU na każdej gałęzi Port-Channel i w ogóle nie zauważają przełączenia podczas restartu jednego peera Nexus.'
        },
        {
          term: 'Zachowanie przy awariach, ryzyka operacyjne i ograniczenia platformowe',
          detail:
            'Pamiętaj, że `peer-switch` ujednolica widok STP Root wyłącznie na **portach członkowskich vPC**, gdy para vPC pełni rolę STP Root (lub górna topologia STP jest wyrównana identycznie). Na **portach niebędących vPC** (trunki przełączników orphan), jeśli `peer-switch` jest włączony i oba peery działają jako Root z identycznymi Bridge ID, upewnij się, że przełączniki non-vPC poniżej nie zinterpretują błędnie zduplikowanych Root Bridge ID przez osobne kable spoza Port-Channel — zachowaj standardowe `spanning-tree port type edge` na portach hostów i odpowiednie planowanie priorytetów STP, jeśli istnieją przełączniki non-vPC poniżej.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina konfiguracji i weryfikacji',
          detail:
            'Włącz `peer-switch` pod `vpc domain <id>` na obu Peer-1 i Peer-2 oraz skonfiguruj dokładnie ten sam `spanning-tree vlan 1-3967 priority 4096` (niższy niż jakikolwiek przełącznik dostępowy poniżej) na obu przełącznikach. Zweryfikuj przez `show spanning-tree vlan <id>` (potwierdź, że `Root ID` i `Bridge ID` pasują do `vPC system-mac` `00:23:04:ee:be:<id>` na OBU peerach!) oraz `show vpc consistency-parameters global`.'
        },
        {
          title: 'Odzyskiwanie i interakcja z `peer-gateway`',
          detail:
            'Gdy Peer-1 przeładuje się i wróci do pracy z aktywnym `peer-switch`, Peer-1 wznawia nadawanie identycznego STP Root Bridge ID bez zmuszania przełączników poniżej do przeliczania Root Portów lub czyszczenia tablic MAC (tłumienie `TCN`). Zauważ, że `peer-switch` rozwiązuje przejścia STP Root w Layer 2, podczas gdy `peer-gateway` rozwiązuje asymetryczne odpowiedzi MAC w Layer 3 — produkcyjne projekty Nexus włączają **obie** funkcje.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie włączaj `peer-switch` tylko na jednym peerze Nexus (wywołuje błąd Global Type-1) i nigdy nie zostawiaj asymetrycznego `spanning-tree vlan <range> priority` (jak `4096` na Peer-1 i `8192` na Peer-2) po włączeniu `peer-switch` — niezgodne priorytety STP psują synchronizację `peer-switch` i powodują wahania STP Root podczas przełączenia awaryjnego.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: włączenie lub usunięcie `peer-switch` zmienia działające STP Bridge ID na portach vPC i może wywołać krótki cykl STP proposal/agreement. Zawsze zapisz `checkpoint pre-peerswitch` na obu peerach i zaplanuj przełączenie w oknie serwisowym; aby wycofać, wykonaj `no peer-switch` jednocześnie na obu przełącznikach (lub `rollback running-config checkpoint pre-peerswitch`) i ponownie sprawdź `show spanning-tree root`.'
        }
      ],
      cliTitles: [
        'Włączanie `peer-switch` ze zgodnymi priorytetami STP Root na obu peerach (Simulated evidence)',
        'Weryfikacja współdzielonego STP Root i Bridge ID na obu peerach (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree vlan 100` na OBU Peer-1 i Peer-2 wyświetla `This bridge is the root` z identycznym wirtualnym Bridge Address `0023.04ee.be64` (`vPC system-mac`), a `show vpc consistency-parameters global` potwierdza status `Peer-switch` `success`.',
      troubleshooting: [
        {
          symptom: 'Przełączniki dostępowe Catalyst poniżej rejestrują zmiany STP Root Bridge i czyszczenia MAC przez TCN za każdym razem, gdy Peer-1 się przeładowuje',
          causes: [
            'Brakuje `peer-switch` w `vpc domain`, więc Peer-1 i Peer-2 rozgłaszają różne fizyczne Bridge MAC chassis.',
            'Alternatywnie `peer-switch` jest włączony, ale Peer-1 i Peer-2 mają niezgodne wartości `spanning-tree vlan priority` (`4096` vs `8192`).'
          ],
          resolution: [
            'Włącz `peer-switch` pod `vpc domain` na obu peerach w trakcie okna serwisowego.',
            'Ustaw identyczny `spanning-tree vlan <range> priority 4096` na obu Peer-1 i Peer-2 oraz sprawdź, czy `show spanning-tree root` pokazuje wspólny Bridge ID `0023.04ee.beXX` na obu przełącznikach.'
          ]
        },
        {
          symptom: 'Wszystkie porty vPC zostają natychmiast zawieszone po wpisaniu przez inżyniera `peer-switch` na Peer-1',
          causes: [
            '`peer-switch` jest parametrem spójności Global Type-1 i nie został jeszcze wprowadzony na Peer-2.',
            'CFSoE wykrył niezgodność Global Type-1 (`Local: enabled` vs `Peer: disabled`).'
          ],
          resolution: [
            'Natychmiast wpisz `peer-switch` wewnątrz `vpc domain` także na Peer-2 (lub wycofaj `no peer-switch` na Peer-1).',
            'Potwierdź, że `show vpc consistency-parameters global` zwraca `success`, a wszystkie porty vPC wracają prawidłowo do pracy.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja ujednolicenia STP Bridge ID za pomocą `peer-switch`',
        objectives: [
          'Porównać `Root ID` i `Bridge ID` przed oraz po włączeniu `peer-switch`',
          'Wyjaśnić, dlaczego priorytety STP muszą być identyczne na obu peerach'
        ],
        steps: [
          'Porównaj wynik `show spanning-tree vlan 100` na Peer-1 i Peer-2 bez `peer-switch` (`priority 4096` vs `8192`) oraz z `peer-switch` (`priority 4096` na obu).',
          'Oblicz wynikowy `Root ID Priority` dla VLAN 100 przy użyciu rozszerzonego System ID (`4096 + 100 = 4196`).',
          'Wyjaśnij, dlaczego włączenie `peer-switch` tylko na Peer-1 wywołuje awarię domeny Global Type-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki dokładnie problem rozwiązuje `peer-switch` w domenie Cisco vPC?',
          a: 'B1-B2: Sprawia, że oba przełączniki Nexus wyglądają jak jeden Spanning Tree Root Bridge, dzięki czemu przełączniki poniżej nie widzą zmiany STP Root po restarcie jednego peera. Szczegóły Senior: Bez `peer-switch` Peer-1 i Peer-2 rozgłaszają różne fizyczne adresy MAC chassis jako swój Bridge ID. Jeśli Primary się przeładuje, przełączniki poniżej wykonują przeliczenie STP i czyszczenie tablic MAC przez TCN. `peer-switch` synchronizuje oba peery na wspólnym Bridge ID `vPC system-mac`, aby oba wysyłały identyczne BPDU.'
        },
        {
          q: 'Czy po włączeniu `peer-switch` Peer-1 nadal powinien mieć niższy priorytet STP (`4096`) niż Peer-2 (`8192`)?',
          a: 'B1-B2: Nie! Z `peer-switch` zarówno Peer-1, jak i Peer-2 MUSZĄ mieć skonfigurowany dokładnie ten sam priorytet STP (np. `4096`). Szczegóły Senior: Skonfigurowanie `4096` na Peer-1 i `8192` na Peer-2 niweczy działanie `peer-switch`, ponieważ dwa przełączniki ogłaszałyby różne Root Priority, przywracając zmiany STP Root podczas awarii. Zgodne priorytety STP pozwalają obu ogłaszać dokładnie ten sam Root Bridge ID.'
        },
        {
          q: 'Co się stanie, jeśli najpierw włączysz `peer-switch` na Peer-1 i odczekasz 5 minut przed konfiguracją na Peer-2?',
          a: 'B1-B2: Wszystkie porty vPC natychmiast nie przejdą sprawdzania spójności, ponieważ `peer-switch` jest parametrem Global Type-1! Szczegóły Senior: CFSoE zgłasza niezgodność Global Type-1 (`Local Value: enabled`, `Peer Value: disabled`) w całej domenie vPC. Zawsze przygotuj polecenia dla Peer-1 i Peer-2 obok siebie i zatwierdź je bezpośrednio po sobie w oknie serwisowym.'
        },
        {
          q: 'Czy `peer-switch` eliminuje potrzebę stosowania `peer-gateway`?',
          a: 'B1-B2: Nie — `peer-switch` obsługuje ramki BPDU Spanning Tree w Layer 2, natomiast `peer-gateway` obsługuje routing Layer 3 na fizyczny adres MAC peera. Szczegóły Senior: Rozwiązują całkowicie niezależne warstwy: `peer-switch` zapobiega zdarzeniom konwergencji L2 STP TCN/Root przy przeładowaniu peera, podczas gdy `peer-gateway` zapobiega czarnym dziurom L3 i odrzuceniom na Peer-Link dla urządzeń odpowiadających bezpośrednio na wbudowany MAC routera zamiast wirtualnego MAC HSRP/VRRP.'
        }
      ]
    }
  );

  // =========================================================================
  // 16. nx5d2a-vpc-peer-gateway
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-peer-gateway',
    {
      title: '`peer-gateway` і асиметричний зворотний трафік L3 (NAS, F5 та `peer-gateway exclude-vlan`)',
      designBrief:
        'Усуньте втрати L3 через асиметричний зворотний MAC у vPC за допомогою `peer-gateway`: простежте прямі MAC-відповіді NAS/NetApp/F5 крізь барʼєр Peer-Link Loop Avoidance і застосуйте `peer-gateway exclude-vlan` для бриджених винятків FHRP/firewall.',
      overview:
        '**Призначення й архітектура:** Навіть коли HSRP або VRRP працює в режимі active/active в апаратурі через пару vPC (надаючи єдиний спільний Virtual MAC `0000.0c9f.f00a`), деякі дискові масиви, файлові сервери NAS і балансувальники навантаження (як-от NetApp, EMC або F5 BIG-IP з оптимізаціями Auto-Lasthop / FastL4) оминають ARP для шлюзу за замовчуванням і відповідають **безпосередньо на фізичну MAC-адресу джерела вхідного пакета** (наприклад, на фізичний SVI MAC комутатора `Peer-1`!). Коли LACP хешує цей зворотний пакет на лінк **Peer-2**, Peer-2 бачить MAC призначення, що належить Peer-1, комутує L2-кадр через **vPC Peer-Link** на Peer-1, і якщо Peer-1 маршрутизує його назад у порт vPC, **правило vPC Loop Avoidance відкидає пакет**! **`peer-gateway`** розвʼязує це в апаратурі ASIC, дозволяючи кожному peer-у vPC локально перехоплювати й L3-маршрутизувати пакети, адресовані **фізичному router MAC іншого peer-а**.',
      keyConcepts: [
        {
          term: 'Пересилання пакетів без `peer-gateway` і з ним',
          detail:
            'Без `peer-gateway` Peer-2 трактує фізичний SVI MAC комутатора Peer-1 як віддалений L2-адресат через `Po10` (Peer-Link). Надсилання пакета через `Po10` додає затримку, марнує смугу Peer-Link І викликає **апаратне відкидання за правилом vPC Loop Avoidance**, якщо Peer-1 має переслати маршрутизовану/NAT-відповідь назад через інший порт vPC (або якщо спливає `TTL=1`). Із `peer-gateway` Peer-2 програмує router MAC комутатора Peer-1 у власну L3-таблицю станцій ASIC (`Router MAC`), маршрутизуючи пакет безпосередньо в один хоп.'
        },
        {
          term: 'Залежності та нюанс `peer-gateway exclude-vlan`',
          detail:
            '`peer-gateway` є глобальним параметром узгодженості Type-1 і практично обовʼязковим у виробничих доменах Nexus vPC (також є передумовою для `layer3 peer-router` і VXLAN vPC). Однак якщо бриджений VLAN проходить через пару vPC суто на Layer 2 для зовнішнього кластера (наприклад, зовнішня пара firewall/router із не-vPC HSRP/ARP або бриджингом, що вимагає повної прозорості MAC без локального L3-перехоплення на певних VLAN), налаштуйте `peer-gateway exclude-vlan <vlan-list>`.'
        },
        {
          term: 'Операційні ризики та поведінка TTL / платформи',
          detail:
            'Коли `peer-gateway` локально маршрутизує на Peer-2 пакет, адресований на MAC комутатора Peer-1, Peer-2 штатно зменшує IP TTL на 1 — тому протоколи з `TTL=1` (наприклад, single-hop eBGP або hello-пакети OSPF поверх vPC VLAN) усе одно потребують `layer3 peer-router` (або виділених маршрутизованих лінків L3), а не самого лише `peer-gateway`! Також переконайтеся, що `ip redirects` вимкнено (`no ip redirects`) на SVI за активного `peer-gateway`, щоб запобігти штормам хибних ICMP redirect.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна налаштування та верифікації',
          detail:
            'Налаштуйте `peer-gateway` усередині `vpc domain <id>` на ОБОХ peer-ах, вимкніть `no ip redirects` на SVI, звернених до vPC, і додайте `peer-gateway exclude-vlan <list>` лише для задокументованих VLAN виключно L2-транзиту за потреби. Перевірте через `show vpc brief | include Peer-Gateway` та огляньте локальне програмування router MAC в ASIC через `show system internal l2fm l2dbg macdb address <peer-svi-mac>` або `show vpc consistency-parameters global`.'
        },
        {
          title: 'Поведінка при збоях і взаємодія з HSRP/VRRP',
          detail:
            'Навіть коли HSRP/VRRP працює active/active у data plane vPC, ARP-запити, ініційовані *самим* SVI комутатора Peer-1 (наприклад, коли Peer-1 ініціює ping від SVI або маршрутизоване зʼєднання до сервера), несуть фізичний SVI MAC комутатора Peer-1 — через це `peer-gateway` критично важливий навіть для звичайних серверів Linux/Windows, які відповідають на трафік від SVI або асиметричні потоки NAS/F5.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: `peer-gateway` є параметром **Global Type-1** — вмикайте його на обох Peer-1 і Peer-2 один за одним у межах вікна обслуговування і завжди поєднуйте з `no ip redirects` та `no ipv6 redirects` на SVI, щоб Peer-2 не розсилав лавину ICMP redirect назад до серверів під час маршрутизації потоків, адресованих на MAC комутатора Peer-1.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зніміть `checkpoint pre-peergw` на обох комутаторах перед перемиканням `peer-gateway` або `peer-gateway exclude-vlan`. Якщо зовнішній пристрій із L2-бриджингом демонструє неочікуване перехоплення MAC у конкретному транзитному VLAN, спершу ізолюйте цей VLAN без переривань командою `peer-gateway exclude-vlan <id>` на обох peer-ах замість глобального вимкнення `peer-gateway`, або виконайте відкат через `rollback running-config checkpoint pre-peergw`.'
        }
      ],
      cliTitles: [
        'Виробничий `peer-gateway` з `no ip redirects` на SVI та вибірковим виключенням (Simulated evidence)',
        'Перевірка статусу `peer-gateway` та узгодженості Router MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` звітує `Peer-Gateway : Enabled`, `show vpc consistency-parameters global` підтверджує `Peer-Gateway` `success` на обох peer-ах, а `show interface vlan 100` підтверджує активний `no ip redirects` разом з HSRP v2.',
      troubleshooting: [
        {
          symptom: 'TCP-зʼєднання через F5 BIG-IP / NetApp NAS періодично (~50%) обриваються після перенесення на нову пару Nexus 9000 vPC',
          causes: [
            '`peer-gateway` вимкнено (`Disabled` у `show vpc brief`).',
            'NAS/F5 відповідає напряму на фізичний SVI MAC комутатора Peer-1 (наприклад, через source-MAC learning / Auto-Lasthop), хешується на LACP-лінк Peer-2, перетинає Peer-Link до Peer-1 і відкидається правилом vPC Loop Avoidance на виході назад через порт vPC.'
          ],
          resolution: [
            'Налаштуйте `peer-gateway` усередині `vpc domain <id>` на ОБОХ peer-ах Nexus і застосуйте `no ip redirects` на SVI.',
            'Переконайтеся, що `show vpc brief` звітує `Peer-Gateway : Enabled`, і повторно протестуйте двонапрямні TCP-потоки NAS/F5.'
          ]
        },
        {
          symptom: 'Високе навантаження CPU / генерація ICMP redirect на SVI Nexus 9000 після увімкнення `peer-gateway`',
          causes: [
            'Інтерфейси SVI досі мають типово увімкнений `ip redirects` під час маршрутизації зворотних пакетів, адресованих на MAC peer-комутатора, назад у ту саму підмережу SVI.',
            'Під час асиметричних потоків виникають зайві punt-и ICMP на control plane.'
          ],
          resolution: [
            'Застосуйте `no ip redirects` і `no ipv6 redirects` на кожному SVI, налаштованому на парі vPC.',
            'Перевірте, що `show policy-map interface control-plane` показує падіння punt-ів ICMP redirect до нуля.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування асиметричного зворотного трафіку NAS із `peer-gateway` та без нього',
        objectives: [
          'Простежити точні заголовки L2 MAC і точки відкидання Loop Avoidance для зворотних потоків на прямий MAC',
          'Пояснити, чому `no ip redirects` супроводжує `peer-gateway`'
        ],
        steps: [
          'Накресліть клієнта, змаршрутизованого через Peer-1 (`MAC_P1`) до dual-homed масиву NetApp (`vpc 30`, `10.100.0.50`), який вивчає `MAC_P1` із вхідного пакета замість віртуального MAC HSRP `0000.0c9f.f064`.',
          'Простежте відповідь NetApp (`dst MAC = MAC_P1`), що хешується на гілку Peer-2 у `Po30` БЕЗ `peer-gateway` — визначте точний комутатор і правило, що відкидає відповідь, якщо вона призначена іншому серверу на vPC.',
          'Увімкніть `peer-gateway` на обох комутаторах і простежте, як Peer-2 маршрутизує пакет безпосередньо в апаратурі, не перетинаючи `Po10`.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо HSRP уже надає обом комутаторам Nexus однаковий віртуальний MAC шлюзу, навіщо нам досі потрібен `peer-gateway`?',
          a: 'B1-B2: Тому що пристрої на кшталт сховищ NetApp, балансувальників F5 і навіть ARP-відповіді на трафік від SVI часто відповідають на фізичний MAC комутатора замість віртуального MAC HSRP. Деталі Senior: Коли NAS або F5 використовує оптимізацію Auto-Lasthop / відповідь на source-MAC, він надсилає зворотний трафік на прошитий фізичний router MAC комутатора Peer-1. Якщо LACP хешує цю відповідь на Peer-2, то Peer-2 без `peer-gateway` бриджить її через Peer-Link на Peer-1, де правило vPC Loop Avoidance може відкинути її при виході в інший порт vPC. `peer-gateway` дозволяє Peer-2 маршрутизувати MAC комутатора Peer-1 локально.'
        },
        {
          q: 'Чому на SVI Nexus потрібно налаштовувати `no ip redirects` щоразу, коли увімкнено `peer-gateway`?',
          a: 'B1-B2: Щоб зупинити розсилку пакетів ICMP Redirect хостам, коли комутатор маршрутизує трафік, що приходить у тому самому VLAN. Деталі Senior: За активного `peer-gateway` й асиметричних потоків L2/L3 Nexus може отримати кадр на SVI та маршрутизувати його назад або між підмережами через той самий вхідний контекст VLAN; активний `ip redirects` зайво відправляє повідомлення ICMP control plane на CPU.'
        },
        {
          q: 'Чи дозволяє увімкнення самого лише `peer-gateway` надійно встановлювати суміжності маршрутизації OSPF або eBGP поверх vPC VLAN?',
          a: 'B1-B2: Ні — пакети маршрутизації control plane часто використовують `TTL=1` або multicast/link-local обробку, що все ще потребує `layer3 peer-router` (або виділених маршрутизованих лінків поза vPC). Деталі Senior: `peer-gateway` виправляє пересилання даних L3 для асиметричних unicast MAC, але маршрутизація OSPF/BGP/EIGRP поверх SVI vPC додатково потребує `layer3 peer-router` для коректної обробки контрольних пакетів протоколів маршрутизації між обома peer-ами без втрат через TTL або Peer-Link.'
        },
        {
          q: 'Коли доцільно використовувати `peer-gateway exclude-vlan`?',
          a: 'B1-B2: Коли конкретний VLAN проходить через пару vPC суто на Layer 2 і потрібно, щоб комутатори НЕ перехоплювали router MAC peer-а всередині цього VLAN. Деталі Senior: Певні прозорі L2-кластери firewall/пристроїв або специфічні навантаження multicast/бриджингу вимагають суворої прозорості L2 MAC через пару vPC; `peer-gateway exclude-vlan <id>` зберігає `peer-gateway` глобально, роблячи виняток лише для цих VLAN.'
        }
      ]
    },
    {
      title: '`peer-gateway` i asymetryczny ruch powrotny L3 (NAS, F5 oraz `peer-gateway exclude-vlan`)',
      designBrief:
        'Rozwiąż odrzucenia asymetrycznych MAC powrotnych Layer 3 w vPC za pomocą `peer-gateway`: prześledź bezpośrednie odpowiedzi MAC z NAS/NetApp/F5 przez barierę Peer-Link Loop Avoidance oraz użyj `peer-gateway exclude-vlan` dla wyjątków mostkowanych FHRP/firewall.',
      overview:
        '**Przeznaczenie i architektura:** Nawet gdy HSRP lub VRRP działa w trybie active/active sprzętowo na parze vPC (zapewniając jeden wspólny Virtual MAC `0000.0c9f.f00a`), niektóre macierze dyskowe, serwery NAS i load balancery (takie jak NetApp, EMC czy F5 BIG-IP z optymalizacjami Auto-Lasthop / FastL4) omijają ARP dla bramy domyślnej i odpowiadają **bezpośrednio na fizyczny źródłowy adres MAC pakietu przychodzącego** (na przykład fizyczny SVI MAC przełącznika `Peer-1`!). Gdy LACP zhashuje ten pakiet powrotny na łącze **Peer-2**, Peer-2 widzi docelowy MAC należący do Peer-1, przełącza ramkę L2 przez **vPC Peer-Link** do Peer-1, a jeśli Peer-1 ma zroutować ją z powrotem przez port vPC, **reguła vPC Loop Avoidance odrzuca pakiet**! **`peer-gateway`** rozwiązuje to sprzętowo w układzie ASIC, pozwalając każdemu peerowi vPC lokalnie przechwytywać i routować w L3 pakiety zaadresowane do **fizycznego router MAC drugiego peera**.',
      keyConcepts: [
        {
          term: 'Przekazywanie pakietów bez `peer-gateway` vs z nim',
          detail:
            'Bez `peer-gateway` Peer-2 traktuje fizyczny SVI MAC przełącznika Peer-1 jako zdalny cel L2 przez `Po10` (Peer-Link). Wysłanie pakietu przez `Po10` zwiększa opóźnienie, marnuje pasmo Peer-Link ORAZ wywołuje **sprzętowe odrzucenie przez regułę vPC Loop Avoidance**, jeśli Peer-1 musi przekazać zroutowaną/NAT-owaną odpowiedź przez inny port vPC (lub gdy wygasa `TTL=1`). Z `peer-gateway` Peer-2 programuje router MAC przełącznika Peer-1 we własnej tablicy stacji L3 ASIC (`Router MAC`), routując pakiet bezpośrednio w jednym skoku.'
        },
        {
          term: 'Zależności i niuans `peer-gateway exclude-vlan`',
          detail:
            '`peer-gateway` jest globalnym ustawieniem spójności Type-1 i praktycznie obowiązkowym w produkcyjnych domenach Nexus vPC (jest też warunkiem wstępnym dla `layer3 peer-router` oraz VXLAN vPC). Jeśli jednak zmostkowany VLAN przechodzi przez parę vPC wyłącznie w Layer 2 dla klastra zewnętrznego (np. zewnętrzna para firewall/router używająca non-vPC HSRP/ARP lub mostkowania wymagającego pełnej przejrzystości MAC bez lokalnego przechwytywania L3 w konkretnych VLAN-ach), skonfiguruj `peer-gateway exclude-vlan <vlan-list>`.'
        },
        {
          term: 'Ryzyka operacyjne oraz zachowanie TTL / platformy',
          detail:
            'Gdy `peer-gateway` routuje na Peer-2 lokalnie pakiet zaadresowany do MAC przełącznika Peer-1, Peer-2 standardowo zmniejsza IP TTL o 1 — więc protokoły z `TTL=1` (takie jak single-hop eBGP czy pakiety hello OSPF przez VLAN-y vPC) nadal wymagają `layer3 peer-router` (lub dedykowanych łączy routowanych L3), a nie samego `peer-gateway`! Sprawdź też, czy `ip redirects` są wyłączone (`no ip redirects`) na SVI przy aktywnym `peer-gateway`, aby zapobiec burzom nadmiarowych ICMP redirect.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina konfiguracji i weryfikacji',
          detail:
            'Skonfiguruj `peer-gateway` wewnątrz `vpc domain <id>` na OBU peerach, wyłącz `no ip redirects` na SVI skierowanych ku vPC i dodaj `peer-gateway exclude-vlan <list>` wyłącznie dla udokumentowanych VLAN-ów czystego tranzytu L2, jeśli to potrzebne. Weryfikuj poleceniem `show vpc brief | include Peer-Gateway` oraz sprawdzaj lokalne programowanie router MAC w ASIC przez `show system internal l2fm l2dbg macdb address <peer-svi-mac>` lub `show vpc consistency-parameters global`.'
        },
        {
          title: 'Zachowanie przy awariach i interakcja z HSRP/VRRP',
          detail:
            'Nawet przy HSRP/VRRP działającym active/active w data plane vPC zapytania ARP wysłane *przez* SVI przełącznika Peer-1 (np. gdy Peer-1 inicjuje ping z SVI lub połączenie routowane do serwera) niosą fizyczny SVI MAC przełącznika Peer-1 — co sprawia, że `peer-gateway` jest niezbędny nawet dla zwykłych serwerów Linux/Windows odpowiadających na ruch z SVI lub asymetryczne przepływy NAS/F5.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: `peer-gateway` jest parametrem **Global Type-1** — włączaj go na obu Peer-1 i Peer-2 bezpośrednio po sobie w oknie serwisowym i zawsze łącz go z `no ip redirects` oraz `no ipv6 redirects` na SVI, aby Peer-2 nie zalewał serwerów komunikatami ICMP redirect przy routowaniu przepływów zaadresowanych do MAC przełącznika Peer-1.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: zapisz `checkpoint pre-peergw` na obu przełącznikach przed przełączeniem `peer-gateway` lub `peer-gateway exclude-vlan`. Jeśli zewnętrzne urządzenie mostkowane w L2 wykazuje nieoczekiwane przechwytywanie MAC w konkretnym VLAN-ie tranzytowym, najpierw odizoluj ten VLAN bez zakłóceń za pomocą `peer-gateway exclude-vlan <id>` na obu peerach zamiast wyłączać `peer-gateway` globalnie, albo wycofaj przez `rollback running-config checkpoint pre-peergw`.'
        }
      ],
      cliTitles: [
        'Produkcyjny `peer-gateway` z `no ip redirects` na SVI i selektywnym wykluczeniem (Simulated evidence)',
        'Weryfikacja statusu `peer-gateway` i spójności Router MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` raportuje `Peer-Gateway : Enabled`, `show vpc consistency-parameters global` potwierdza `Peer-Gateway` `success` na obu peerach, a `show interface vlan 100` potwierdza aktywne `no ip redirects` obok HSRP v2.',
      troubleshooting: [
        {
          symptom: 'Połączenia TCP przez F5 BIG-IP / NetApp NAS zrywają się okresowo (~50%) po migracji na nową parę Nexus 9000 vPC',
          causes: [
            '`peer-gateway` jest wyłączony (`Disabled` w `show vpc brief`).',
            'NAS/F5 odpowiada bezpośrednio na fizyczny SVI MAC przełącznika Peer-1 (np. przez uczenie source-MAC / Auto-Lasthop), trafia hashem na łącze LACP Peer-2, przechodzi przez Peer-Link do Peer-1 i zostaje odrzucony przez regułę vPC Loop Avoidance przy wyjściu z powrotem na port vPC.'
          ],
          resolution: [
            'Skonfiguruj `peer-gateway` wewnątrz `vpc domain <id>` na OBU peerach Nexus i zastosuj `no ip redirects` na SVI.',
            'Zweryfikuj, czy `show vpc brief` raportuje `Peer-Gateway : Enabled`, i ponownie przetestuj dwukierunkowe przepływy TCP NAS/F5.'
          ]
        },
        {
          symptom: 'Wysokie obciążenie CPU / generowanie ICMP redirect na SVI Nexus 9000 po włączeniu `peer-gateway`',
          causes: [
            'Interfejsy SVI nadal mają domyślnie włączone `ip redirects` podczas routowania pakietów powrotnych zaadresowanych do MAC peera z powrotem do tej samej podsieci SVI.',
            'W asymetrycznych przepływach występują zbędne punty ICMP do control plane.'
          ],
          resolution: [
            'Zastosuj `no ip redirects` i `no ipv6 redirects` na każdym SVI skonfigurowanym na parze vPC.',
            'Sprawdź, czy `show policy-map interface control-plane` pokazuje spadek puntów ICMP redirect do zera.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Śledzenie asymetrycznego ruchu powrotnego NAS z `peer-gateway` i bez niego',
        objectives: [
          'Prześledzić dokładne nagłówki L2 MAC i punkty odrzuceń Loop Avoidance dla przepływów powrotnych na bezpośredni MAC',
          'Wyjaśnić, dlaczego `no ip redirects` towarzyszy `peer-gateway`'
        ],
        steps: [
          'Narysuj klienta routowanego przez Peer-1 (`MAC_P1`) do dual-homed macierzy NetApp (`vpc 30`, `10.100.0.50`), która uczy się `MAC_P1` z pakietu przychodzącego zamiast wirtualnego MAC HSRP `0000.0c9f.f064`.',
          'Prześledź odpowiedź NetApp (`dst MAC = MAC_P1`) hashowaną na gałąź Peer-2 portu `Po30` BEZ `peer-gateway` — wskaż dokładny przełącznik i regułę odrzucającą odpowiedź, jeśli zmierza do innego serwera podłączonego do vPC.',
          'Włącz `peer-gateway` na obu przełącznikach i prześledź, jak Peer-2 routuje pakiet bezpośrednio sprzętowo bez przechodzenia przez `Po10`.'
        ]
      },
      interviewQA: [
        {
          q: 'Skoro HSRP zapewnia już obu przełącznikom Nexus ten sam wirtualny MAC bramy, dlaczego nadal potrzebujemy `peer-gateway`?',
          a: 'B1-B2: Ponieważ urządzenia takie jak pamięci masowe NetApp, load balancery F5, a nawet odpowiedzi ARP na ruch pochodzący z SVI często odpowiadają na fizyczny MAC przełącznika zamiast wirtualnego MAC HSRP. Szczegóły Senior: Gdy NAS lub F5 używa optymalizacji Auto-Lasthop / odpowiedzi na source-MAC, wysyła ruch powrotny na wypalony fizyczny router MAC przełącznika Peer-1. Jeśli LACP zhashuje tę odpowiedź na Peer-2, Peer-2 bez `peer-gateway` mostkuje ją przez Peer-Link do Peer-1, gdzie reguła vPC Loop Avoidance może ją odrzucić przy wyjściu przez inny port vPC. `peer-gateway` pozwala Peer-2 routować MAC przełącznika Peer-1 lokalnie.'
        },
        {
          q: 'Dlaczego na interfejsach SVI w Nexusie należy skonfigurować `no ip redirects` zawsze, gdy włączony jest `peer-gateway`?',
          a: 'B1-B2: Aby powstrzymać przełącznik przed zalewaniem hostów pakietami ICMP Redirect przy routowaniu ruchu przychodzącego w tym samym VLAN-ie. Szczegóły Senior: Przy włączonym `peer-gateway` i asymetrycznych przepływach L2/L3 Nexus może odebrać ramkę na SVI i zroutować ją z powrotem lub między podsieciami przez ten sam wejściowy kontekst VLAN; aktywne `ip redirects` niepotrzebnie kierują komunikaty ICMP control plane do CPU.'
        },
        {
          q: 'Czy włączenie samego `peer-gateway` pozwala niezawodnie zestawić sąsiedztwa routingu OSPF lub eBGP przez VLAN vPC?',
          a: 'B1-B2: Nie — pakiety sterujące protokołów routingu często używają `TTL=1` lub obsługi multicast/link-local, co nadal wymaga `layer3 peer-router` (lub dedykowanych łączy routowanych poza vPC). Szczegóły Senior: `peer-gateway` naprawia przekazywanie danych L3 dla asymetrycznych unicastowych MAC, ale routing OSPF/BGP/EIGRP przez SVI vPC dodatkowo wymaga `layer3 peer-router`, aby czysto obsłużyć pakiety sterujące protokołów routingu na obu peerach bez odrzuceń TTL czy Peer-Link.'
        },
        {
          q: 'Kiedy należy użyć `peer-gateway exclude-vlan`?',
          a: 'B1-B2: Gdy konkretny VLAN przechodzi przez parę vPC wyłącznie w Layer 2 i potrzebujesz, aby przełączniki NIE przechwytywały router MAC peera w tym VLAN-ie. Szczegóły Senior: Niektóre przezroczyste klastry firewall/urządzeń L2 lub specjalne obciążenia multicast/mostkowania polegają na ścisłej przezroczystości L2 MAC przez parę vPC; `peer-gateway exclude-vlan <id>` zachowuje `peer-gateway` globalnie, wyłączając jedynie te konkretne VLAN-y.'
        }
      ]
    }
  );

  // =========================================================================
  // 17. nx5d2a-vpc-arp-nd-sync
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-arp-nd-sync',
    {
      title: '`ip arp synchronize` та `ipv6 nd synchronize` через CFSoE: збіжність після перезавантаження',
      designBrief:
        'Усуньте blackholing першого хопа Layer 3 після перезавантаження у dual-homed фабриках vPC, синхронізувавши кеші IPv4 ARP та IPv6 Neighbor Discovery (ND) через CFSoE під час відновлення peer-а.',
      overview:
        '**Призначення й архітектура:** Навіть коли перезавантажений комутатор Nexus чисто піднімає свій Peer-Link, SVI та нижчі LACP Port-Channel-и, він повертається з **порожнім кешем IPv4 ARP і порожньою таблицею IPv6 Neighbor Discovery (ND)**. Поки L2-таблиці MAC швидко повторно синхронізуються через CFSoE, якщо верхній маршрутизований трафік (north-to-south) потрапить на щойно перезавантажений комутатор до того, як хост надішле пакет ARP/NS, перезавантажений peer змушений запускати повільний CPU ARP/ND gleaning — що спричиняє **багатосекундну втрату пакетів або blackholing** для сотень тихих серверів одночасно. Налаштування **`ip arp synchronize`** та **`ipv6 nd synchronize`** усередині `vpc domain <id>` змушує вцілілий peer масово реплікувати свої активні привʼязки ARP і IPv6 ND через **CFSoE** одразу після відновлення Peer-Link.',
      keyConcepts: [
        {
          term: 'Залежності: транспорт CFSoE та SVI (`feature interface-vlan`)',
          detail:
            '`ip arp synchronize` та `ipv6 nd synchronize` залежать від активної суміжності CFSoE поверх `vpc peer-link` і активних SVI (`feature interface-vlan`). Після увімкнення на обох peer-ах записи ARP/ND, вивчені на Peer-1 (у VLAN vPC), автоматично синхронізуються через CFSoE до таблиць ARP/ND на Peer-2 масово при перезавантаженні та інкрементально надалі.'
        },
        {
          term: 'Перевага при пересиланні пакетів під час відновлення після перезавантаження',
          detail:
            'Коли Peer-2 завершує завантаження після оновлення NX-OS і відновлює аплінки BGP/OSPF (керовані таймером `delay restore`), верхні маршрутизатори Spine негайно починають ECMP-хешувати зворотні потоки на Peer-2. З `ip arp synchronize` і `ipv6 nd synchronize` Peer-2 уже має точні зіставлення MAC-до-IP хостів в апаратних таблицях суміжності ще до прийому потоків north-south — запобігаючи штормам ARP gleaning і таймаутам тихих хостів.'
        },
        {
          term: 'Поведінка при збоях, операційні ризики та платформні обмеження',
          detail:
            'Синхронізація ARP/ND є **best-effort реплікацією таблиць control plane** і не обходить обмеження швидкості CoPP ARP/ND, якщо тисячі записів синхронізуються одночасно зі змінами хостів. Також зверніть увагу, що `ip arp synchronize` синхронізує IPv4 ARP, тоді як `ipv6 nd synchronize` є окремою командою, необхідною для dual-stack/IPv6 VLAN — пропуск `ipv6 nd synchronize` залишає навантаження IPv6 вразливими до glean blackholing після перезавантаження, поки IPv4 відновлюється швидко.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна налаштування та верифікації',
          detail:
            'Налаштуйте обидві команди `ip arp synchronize` та `ipv6 nd synchronize` під `vpc domain <id>` на Peer-1 і Peer-2. Перевіряйте готовність розповсюдження CFSoE ARP/ND і лічильники синхронізованих записів за допомогою `show cfs application` (`arp`, `nd`), `show ip arp summary`, `show ipv6 neighbor summary` та `show vpc brief`.'
        },
        {
          title: 'Узгодження послідовності з таймерами `delay restore`',
          detail:
            '`ip arp synchronize` працює в парі з `delay restore` та `delay restore interface-vlan`: поки `delay restore` утримує порти-учасники vPC вимкненими (типово `120–150s`) для збіжності маршрутизації, CFSoE реплікує таблиці MAC, ARP і ND на перезавантажений комутатор *до того*, як порти vPC та SVI розблокуються для прийому живого трафіку.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не плутайте `ip arp synchronize` із перевіркою ARP (`DAI`) або proxy-ARP — синхронізація записів ARP між peer-ами означає, що застарілі/несанкціоновані записи, вивчені на одному peer-і, поширюються й на інший. Забезпечте гігієну DHCP snooping / ARP security та відсутність дублікатів IP у VLAN доступу і завжди вмикайте ОБИДВІ команди синхронізації IPv4 та IPv6 у середовищах dual-stack.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: увімкнення або вимкнення `ip arp synchronize` / `ipv6 nd synchronize` не порушує наявні активні суміжності (`no ip arp synchronize` зупиняє майбутню реплікацію CFSoE без очищення наявних дійсних записів ARP). Зніміть `checkpoint pre-arp-sync` перед редагуванням `vpc domain`; якщо під час синхронізації на високонавантаженому leaf зʼявиться неочікуване навантаження CoPP ARP, негайно виконайте `no ip arp synchronize` / `no ipv6 nd synchronize` на обох peer-ах.'
        }
      ],
      cliTitles: [
        'Увімкнення синхронізації IPv4 ARP та IPv6 ND у домені vPC (Simulated evidence)',
        'Перевірка застосунку CFSoE ARP/ND Sync і паритету таблиць (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cfs application` підтверджує реєстрацію розповсюдження `arp` і `nd` через CFSoE, а `show ip arp summary` / `show ipv6 neighbor summary` показують узгоджену кількість синхронізованих хостів між Peer-1 і Peer-2 невдовзі після повернення Peer-2 у домен vPC.',
      troubleshooting: [
        {
          symptom: 'Тихі або малоактивні сервери втрачають звʼязність IPv4 на 10–30 секунд одразу після перезавантаження й повернення Peer-2 в мережу',
          causes: [
            '`ip arp synchronize` було пропущено в `vpc domain` на одному або обох peer-ах.',
            'Верхні маршрутизатори Spine почали ECMP-хешувати зворотний трафік на Peer-2, щойно піднялися SVI/BGP на Peer-2, натрапивши на порожній кеш ARP на Peer-2 і перевантаживши CoPP ARP gleaning.'
          ],
          resolution: [
            'Додайте `ip arp synchronize` та `ipv6 nd synchronize` під `vpc domain <id>` на обох peer-ах Nexus.',
            'Поєднайте з `delay restore` (`120–150s`) і `delay restore interface-vlan`, щоб синхронізація ARP/ND завершилася до перенесення виробничих потоків на Peer-2.'
          ]
        },
        {
          symptom: 'Трафік IPv4 відновлюється чисто після перезавантаження peer-а, але сесії IPv6 зависають після перезавантаження у dual-stack VLAN',
          causes: [
            'Інженер налаштував `ip arp synchronize`, але забув окрему команду `ipv6 nd synchronize`.',
            'Peer-2 повертається з порожнім кешем IPv6 Neighbor Discovery (`show ipv6 neighbor summary`).'
          ],
          resolution: [
            'Налаштуйте `ipv6 nd synchronize` під `vpc domain <id>` на обох Peer-1 і Peer-2.',
            'Переконайтеся, що `show cfs application` показує увімкнену синхронізацію IPv6 ND, і порівняйте паритет `show ipv6 neighbor summary` на обох peer-ах.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кількісна оцінка запобігання ARP/ND blackholing після перезавантаження',
        objectives: [
          'Провести аудит паритету синхронізації CFSoE ARP/ND між Peer-1 і Peer-2',
          'Узгодити синхронізацію ARP/ND із таймерами `delay restore`'
        ],
        steps: [
          'Поясніть, чому самої лише синхронізації MAC-адрес (типова поведінка CFSoE) НЕДОСТАТНЬО для запобігання north-south Layer 3 blackholing після перезавантаження комутатора Nexus.',
          'Порівняйте вивід `show ip arp summary` і `show ipv6 neighbor summary` на симульованому peer-і через 10 секунд після відновлення Peer-Link із `ip arp synchronize` / `ipv6 nd synchronize` та без них.',
          'Перевірте наявність обох команд у вашому еталонному шаблоні `vpc domain` для Nexus 9000.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо CFSoE вже автоматично синхронізує L2-таблиці MAC, навіщо нам усе одно потрібні `ip arp synchronize` та `ipv6 nd synchronize`?',
          a: 'B1-B2: Тому що перезавантаженому комутатору потрібні записи Layer 3 IP-to-MAC (ARP/ND) для маршрутизації вхідного трафіку, а не лише L2-привʼязки портів MAC. Деталі Senior: Коли Peer-2 перезавантажується, його L3-таблиця суміжності порожня. Щойно BGP/OSPF піднімає аплінки north-south, зворотний трафік із ядра потрапляє на SVI Peer-2; без `ip arp synchronize` та `ipv6 nd synchronize` Peer-2 змушений через CPU виконувати gleaning ARP/ND для тисяч хостів під обмеженнями CoPP, що спричиняє серйозний blackholing після перезавантаження.'
        },
        {
          q: 'Чи синхронізує `ip arp synchronize` автоматично також записи IPv6 Neighbor Discovery?',
          a: 'B1-B2: Ні — для IPv6 потрібна власна окрема команда `ipv6 nd synchronize` під `vpc domain`. Деталі Senior: Багато інженерів пропускають `ipv6 nd synchronize` у шаблонах dual-stack, отримуючи швидке відновлення IPv4 поруч із загадковими збоями IPv6 після кожного перезавантаження peer-а.'
        },
        {
          q: 'Яким транспортом `ip arp synchronize` і `ipv6 nd synchronize` реплікують записи між peer-ами?',
          a: 'B1-B2: Вони реплікуються через CFSoE поверх vPC Peer-Link, а не через лінк Peer-Keepalive. Деталі Senior: Оскільки Peer-Keepalive передає лише heartbeat-пакети UDP 3200, уся масова та інкрементальна синхронізація станів ARP/ND іде всередині повідомлень CFSoE через `vpc peer-link`.'
        },
        {
          q: 'Чому Cisco рекомендує поєднувати `ip arp synchronize` із `delay restore`?',
          a: 'B1-B2: `delay restore` дає CFSoE достатньо часу для завершення синхронізації таблиць MAC, ARP і ND та стабілізації протоколів маршрутизації перед тим, як перезавантажений комутатор почне пересилати трафік. Деталі Senior: Без `delay restore` порти vPC та SVI можуть почати притягувати або пересилати пакети тієї ж миті, коли підніметься Peer-Link — ще до завершення масової синхронізації ARP/ND.'
        }
      ]
    },
    {
      title: '`ip arp synchronize` i `ipv6 nd synchronize` przez CFSoE: konwergencja po restarcie',
      designBrief:
        'Wyeliminuj zjawisko blackholingu pierwszego skoku Layer 3 po przeładowaniu w fabrykach dual-homed vPC dzięki synchronizacji tablic IPv4 ARP oraz IPv6 Neighbor Discovery (ND) przez CFSoE podczas odzyskiwania peera.',
      overview:
        '**Przeznaczenie i architektura:** Nawet gdy przeładowany przełącznik Nexus czysto podniesie swój Peer-Link, SVI i dolne Port-Channele LACP, wraca z **pustą pamięcią podręczną IPv4 ARP i pustą tablicą IPv6 Neighbor Discovery (ND)**. Podczas gdy tablice MAC L2 resynchronizują się szybko przez CFSoE, jeśli ruch routowany z góry (north-to-south) trafi na świeżo zrestartowany przełącznik, zanim host wyśle pakiet ARP/NS, zrestartowany peer musi uruchomić wolny CPU ARP/ND gleaning — powodując **wielosekundową utratę pakietów lub blackholing** dla setek cichych serwerów jednocześnie. Konfiguracja **`ip arp synchronize`** i **`ipv6 nd synchronize`** wewnątrz `vpc domain <id>` wymusza na ocalałym peerze masową replikację aktywnych wpisów ARP oraz IPv6 ND przez **CFSoE** natychmiast po odzyskaniu Peer-Link.',
      keyConcepts: [
        {
          term: 'Zależności: transport CFSoE oraz SVI (`feature interface-vlan`)',
          detail:
            '`ip arp synchronize` i `ipv6 nd synchronize` zależą od aktywnego sąsiedztwa CFSoE przez `vpc peer-link` oraz aktywnych interfejsów SVI (`feature interface-vlan`). Po włączeniu na obu peerach wpisy ARP/ND nauczone na Peer-1 (w VLAN-ach vPC) są automatycznie synchronizowane przez CFSoE do tablic ARP/ND Peer-2 masowo po restarcie i przyrostowo później.'
        },
        {
          term: 'Korzyść dla przekazywania pakietów podczas odzyskiwania po restarcie',
          detail:
            'Gdy Peer-2 zakończy bootowanie po aktualizacji NX-OS i przywróci uplinki BGP/OSPF (sterowane przez `delay restore`), górne routery Spine natychmiast zaczynają hashować przez ECMP ruch powrotny na Peer-2. Dzięki `ip arp synchronize` i `ipv6 nd synchronize` Peer-2 posiada już dokładne mapowania MAC-do-IP hostów w sprzętowych tablicach sąsiedztwa przed przyjęciem przepływów north-south — zapobiegając burzom ARP gleaning i timeoutom cichych hostów.'
        },
        {
          term: 'Zachowanie przy awariach, ryzyka operacyjne i ograniczenia platformowe',
          detail:
            'Synchronizacja ARP/ND jest **replikacją tablic control plane typu best-effort** i nie omija limitów szybkości CoPP ARP/ND, jeśli tysiące wpisów synchronizują się jednocześnie ze zmianami hostów. Pamiętaj również, że `ip arp synchronize` synchronizuje IPv4 ARP, natomiast `ipv6 nd synchronize` to osobne polecenie wymagane dla VLAN-ów dual-stack/IPv6 — pominięcie `ipv6 nd synchronize` pozostawia obciążenia IPv6 narażone na blackholing gleaningu po restarcie, podczas gdy IPv4 odzyskuje sprawność szybko.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina konfiguracji i weryfikacji',
          detail:
            'Skonfiguruj oba polecenia `ip arp synchronize` oraz `ipv6 nd synchronize` pod `vpc domain <id>` na obu Peer-1 i Peer-2. Weryfikuj gotowość dystrybucji CFSoE ARP/ND oraz zsynchronizowane liczniki wpisów przez `show cfs application` (`arp`, `nd`), `show ip arp summary`, `show ipv6 neighbor summary` i `show vpc brief`.'
        },
        {
          title: 'Sekwencjonowanie z timerami `delay restore`',
          detail:
            '`ip arp synchronize` współpracuje z `delay restore` oraz `delay restore interface-vlan`: podczas gdy `delay restore` wstrzymuje porty członkowskie vPC (typowo `120–150s`) dla konwergencji routingu, CFSoE replikuje tablice MAC, ARP i ND na przeładowany przełącznik *zanim* porty vPC i SVI zostaną odblokowane do przyjmowania ruchu produkcyjnego.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie myl `ip arp synchronize` z inspekcją ARP (`DAI`) lub proxy-ARP — synchronizacja wpisów ARP między peerami oznacza, że nieaktualne/nieautoryzowane wpisy nauczone na jednym peerze propagują się także na drugi. Zadbaj o higienę DHCP snooping / bezpieczeństwa ARP oraz brak duplikatów IP w VLAN-ach dostępowych i zawsze włączaj OBIE komendy synchronizacji IPv4 i IPv6 w środowiskach dual-stack.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: włączenie lub usunięcie `ip arp synchronize` / `ipv6 nd synchronize` nie zakłóca istniejących aktywnych sąsiedztw (`no ip arp synchronize` zatrzymuje przyszłą replikację CFSoE bez czyszczenia bieżących poprawnych wpisów ARP). Zapisz `checkpoint pre-arp-sync` przed edycją `vpc domain`; jeśli podczas synchronizacji na mocno obciążonym leafie pojawi się nieoczekiwany ruch CoPP ARP, natychmiast wykonaj `no ip arp synchronize` / `no ipv6 nd synchronize` na obu peerach.'
        }
      ],
      cliTitles: [
        'Włączanie synchronizacji IPv4 ARP i IPv6 ND w domenie vPC (Simulated evidence)',
        'Weryfikacja aplikacji CFSoE ARP/ND Sync i spójności tablic (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cfs application` potwierdza rejestrację dystrybucji `arp` i `nd` przez CFSoE, a `show ip arp summary` / `show ipv6 neighbor summary` raportują zgodne liczby zsynchronizowanych hostów między Peer-1 a Peer-2 wkrótce po powrocie Peer-2 do domeny vPC.',
      troubleshooting: [
        {
          symptom: 'Ciche lub mało aktywne serwery tracą łączność IPv4 na 10–30 sekund natychmiast po restarcie i powrocie Peer-2 do sieci',
          causes: [
            'Pominięto `ip arp synchronize` w `vpc domain` na jednym lub obu peerach.',
            'Górne routery Spine zaczęły hashować ECMP ruch powrotny na Peer-2 natychmiast po podniesieniu SVI/BGP na Peer-2, trafiając na pusty cache ARP w Peer-2 i przeciążając CoPP ARP gleaning.'
          ],
          resolution: [
            'Dodaj `ip arp synchronize` oraz `ipv6 nd synchronize` pod `vpc domain <id>` na obu peerach Nexus.',
            'Połącz z `delay restore` (`120–150s`) i `delay restore interface-vlan`, aby synchronizacja ARP/ND zakończyła się przed przełączeniem przepływów produkcyjnych na Peer-2.'
          ]
        },
        {
          symptom: 'Ruch IPv4 odzyskuje sprawność czysto po restarcie peera, ale sesje IPv6 zacinają się po restarcie w VLAN-ach dual-stack',
          causes: [
            'Inżynier skonfigurował `ip arp synchronize`, ale zapomniał o osobnym poleceniu `ipv6 nd synchronize`.',
            'Peer-2 wraca z pustą pamięcią podręczną IPv6 Neighbor Discovery (`show ipv6 neighbor summary`).'
          ],
          resolution: [
            'Skonfiguruj `ipv6 nd synchronize` pod `vpc domain <id>` na obu Peer-1 i Peer-2.',
            'Zweryfikuj, czy `show cfs application` wymienia włączoną synchronizację IPv6 ND, i porównaj spójność `show ipv6 neighbor summary` na obu peerach.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Ilościowa ocena zapobiegania blackholingowi ARP/ND po restarcie',
        objectives: [
          'Przeprowadzić audyt spójności synchronizacji CFSoE ARP/ND między Peer-1 i Peer-2',
          'Zsekwencjonować synchronizację ARP/ND z timerami `delay restore`'
        ],
        steps: [
          'Wyjaśnij, dlaczego sama synchronizacja adresów MAC (domyślne zachowanie CFSoE) NIE zapobiega blackholingowi Layer 3 north-south po restarcie przełącznika Nexus.',
          'Porównaj wyniki `show ip arp summary` i `show ipv6 neighbor summary` na symulowanym peerze 10 sekund po przywróceniu Peer-Link z `ip arp synchronize` / `ipv6 nd synchronize` oraz bez nich.',
          'Zweryfikuj obecność obu poleceń w swoim wzorcowym szablonie `vpc domain` dla Nexus 9000.'
        ]
      },
      interviewQA: [
        {
          q: 'Skoro CFSoE już automatycznie synchronizuje tablice MAC Layer 2, dlaczego nadal potrzebujemy `ip arp synchronize` i `ipv6 nd synchronize`?',
          a: 'B1-B2: Ponieważ zrestartowany przełącznik potrzebuje wpisów Layer 3 IP-to-MAC (ARP/ND) do routowania ruchu przychodzącego, a nie tylko powiązań portów MAC Layer 2. Szczegóły Senior: Gdy Peer-2 się restartuje, jego tablica sąsiedztwa L3 jest pusta. Jak tylko BGP/OSPF podniesie uplinki north-south, ruch powrotny z rdzenia trafia na SVI Peer-2; bez `ip arp synchronize` i `ipv6 nd synchronize` Peer-2 musi wykonywać CPU gleaning ARP/ND dla tysięcy hostów w ramach limitów CoPP, powodując poważny blackholing po restarcie.'
        },
        {
          q: 'Czy `ip arp synchronize` automatycznie synchronizuje również wpisy IPv6 Neighbor Discovery?',
          a: 'B1-B2: Nie — IPv6 wymaga własnego osobnego polecenia `ipv6 nd synchronize` pod `vpc domain`. Szczegóły Senior: Wielu inżynierów pomija `ipv6 nd synchronize` w szablonach dual-stack, co skutkuje szybkim odzyskaniem IPv4 obok tajemniczych awarii IPv6 po restarcie za każdym razem, gdy przeładuje się peer.'
        },
        {
          q: 'Jakim transportem `ip arp synchronize` i `ipv6 nd synchronize` replikują wpisy między peerami?',
          a: 'B1-B2: Replikują się przez CFSoE nad vPC Peer-Link, a nie przez łącze Peer-Keepalive. Szczegóły Senior: Ponieważ Peer-Keepalive przenosi wyłącznie pakiety heartbeat UDP 3200, cała masowa i przyrostowa synchronizacja stanu ARP/ND odbywa się wewnątrz komunikatów CFSoE na `vpc peer-link`.'
        },
        {
          q: 'Dlaczego Cisco zaleca łączenie `ip arp synchronize` z `delay restore`?',
          a: 'B1-B2: `delay restore` daje CFSoE wystarczająco dużo czasu na dokończenie synchronizacji tablic MAC, ARP i ND oraz ustabilizowanie protokołów routingu, zanim zrestartowany przełącznik zacznie przekazywać ruch. Szczegóły Senior: Bez `delay restore` porty vPC i SVI mogą zacząć przyciągać lub przekazywać pakiety w tej samej chwili, gdy wstanie Peer-Link — zanim zakończy się masowa synchronizacja ARP/ND.'
        }
      ]
    }
  );

  // =========================================================================
  // 18. nx5d2a-vpc-l3-peer-router
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-l3-peer-router',
    {
      title: 'Layer 3 поверх vPC і `layer3 peer-router`: межі підтримки, застереження маршрутизації та практика P2P',
      designBrief:
        'Оцініть динамічну маршрутизацію (OSPF/BGP/EIGRP) через vPC VLAN із `layer3 peer-router`, пояснивши, чому виділені не-vPC маршрутизовані P2P-лінки (`no switchport`) залишаються найкращою практикою Cisco, і деталізувавши точні нюанси NX-OS.',
      overview:
        '**Призначення й архітектура:** Історично запуск суміжностей динамічної маршрутизації (OSPF, BGP, EIGRP) **поверх vPC** — наприклад, піринг зовнішнього маршрутизатора ядра або firewall з обома peer-ами Nexus через спільний SVI VLAN у vPC — не підтримувався або зазнавав втрат пакетів через TTL/Loop-Avoidance щоразу, коли пакети hello/update/дані проходили через Peer-Link. Cisco впровадила **`layer3 peer-router`** (разом із **`peer-gateway`**) у підтримуваних релізах Nexus 9000/7000 NX-OS, щоб зовнішні пристрої L3, підключені через dual-homed vPC, могли чисто формувати суміжності маршрутизації з обома peer-ами Nexus. Навіть там, де це підтримується, **виділені не-vPC маршрутизовані лінки point-to-point (`no switchport` або L3 Port-Channel-и без `vpc <id>`) залишаються найкращою практикою №1 Cisco** для маршрутизації Layer 3.',
      keyConcepts: [
        {
          term: 'Чому маршрутизація поверх vPC без `layer3 peer-router` ламається',
          detail:
            'Припустімо, зовнішній firewall (`Po30`, `vpc 30`) встановлює піринг OSPF/eBGP з SVI Peer-1 (`10.10.10.2`) та SVI Peer-2 (`10.10.10.3`). Коли firewall надсилає unicast BGP (`TTL=1`) або маршрутизований трафік на Peer-1 (`MAC_P1`), LACP може захешувати цей кадр на Peer-2! Без `layer3 peer-router` + `peer-gateway` Peer-2 або пересилає його через Peer-Link (`Po10`, натрапляючи на відкидання Loop Avoidance на виході чи вичерпання TTL), або відкидає контрольні кадри маршрутизації.'
        },
        {
          term: 'Залежності та платформні/релізні обмеження `layer3 peer-router`',
          detail:
            '`layer3 peer-router` **вимагає увімкненого `peer-gateway`** на обох peer-ах і підтримується лише на конкретних релізах та ASIC Nexus 9000/7000 NX-OS (наприклад, Nexus 9300-EX/FX/FX2/FX3/GX підтримують його в NX-OS 7.x/9.x/10.x; перевіряйте release notes щодо взаємодії з VXLAN/BFD/multicast-маршрутизацією). Критично важливо: **суміжності протоколів маршрутизації поверх SVI vPC усе одно створюють спільний радіус ураження широкомовного домену L2** і звʼязаність із Peer-Link!'
        },
        {
          term: 'Чому виділені маршрутизовані P2P-лінки (`no switchport`) лишаються кращими',
          detail:
            'Виділені не-vPC маршрутизовані P2P-лінки `/30` або `/31` (`no switchport` на кожному peer-і, наприклад `Eth1/47` до Firewall/Core-A та `Eth1/48` до Firewall/Core-B) повністю усувають перевірки узгодженості vPC, STP, залежність від відмов Peer-Link, ARP-шторми та обмеження `layer3 peer-router` — забезпечуючи детерміноване субсекундне перемикання BFD/ECMP незалежно від збоїв Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Налаштування та верифікація, коли `layer3 peer-router` неминучий',
          detail:
            'Лише коли зовнішній пристрій/firewall не може термінувати окремі маршрутизовані P2P-інтерфейси L3 і вимагає єдиний dual-homed vPC-транк для передачі протоколів маршрутизації: увімкніть `peer-gateway` І `layer3 peer-router` усередині `vpc domain <id>` на обох peer-ах, збережіть `no ip redirects` на SVI та перевіряйте через `show vpc brief | include layer3|Peer-Gateway`, `show ip ospf neighbors` і `show bgp ipv4 unicast summary`.'
        },
        {
          title: 'Поведінка при збоях та нюанси суміжності маршрутизації',
          detail:
            'Зважайте на два тонкі нюанси навіть із `layer3 peer-router`: (1) якщо Peer-Link відмовляє при живому Peer-Keepalive, Operational Secondary призупиняє ВСІ порти vPC ТА свої SVI, якщо `dual-active exclude interface-vlan` не налаштовано обережно — одночасно обриваючи суміжності маршрутизації на Secondary; (2) **не запускайте BFD поверх SVI vPC** між peer-ами, якщо це явно не задокументовано як підтримуване саме у ваших release notes NX-OS, оскільки хешування LACP + транзит через Peer-Link викликає хибні флапи BFD.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не вмикайте `layer3 peer-router` без також увімкненого `peer-gateway`, ніколи не очікуйте однакової роботи `layer3 peer-router` на застарілих моделях Nexus 5000/3000 без апаратної підтримки й ніколи не використовуйте SVI vPC для маршрутизації core/spine-leaf underlay там, де фізично доступні чисті P2P-інтерфейси `/31` із `no switchport`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед впровадженням `layer3 peer-router` на живій парі vPC для міграції суміжності маршрутизації пристрою зніміть `checkpoint pre-l3-peer-router` на обох комутаторах і тримайте резервні статичні/floating маршрути підготовленими на виділеному L3-транзитному лінку. Якщо суміжності BGP/OSPF флапають поверх SVI vPC, спершу вимкніть сусіда маршрутизації на SVI (`neighbor <ip> shutdown`) перед чистим виконанням `no layer3 peer-router` на обох peer-ах.'
        }
      ],
      cliTitles: [
        'Рекомендований шаблон: виділені маршрутизовані P2P-лінки поза vPC (Simulated evidence)',
        'Винятковий шаблон: `layer3 peer-router` для маршрутизації поверх SVI vPC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на рекомендованому не-vPC P2P-інтерфейсі (`Eth1/47`) `show ip ospf neighbors` досягає `FULL/ -` без жодної привʼязки до vPC; на винятковому SVI з `layer3 peer-router` (`Vlan900`) `show vpc brief` підтверджує увімкнені обидва `Peer-Gateway` і `Layer3 Peer-Router`, а `show ip ospf neighbors` стабілізується без втрат через TTL чи Loop-Avoidance.',
      comparisonTable: {
        title: 'Виділені маршрутизовані P2P-лінки проти Layer 3 поверх vPC (`layer3 peer-router`)',
        headers: ['Інженерний критерій', 'Виділений L3 P2P (`no switchport`)', 'L3 поверх SVI vPC (`layer3 peer-router`)'],
        rows: [
          ['Рейтинг дизайну Cisco', 'Рекомендована основна найкраща практика', 'Лише підтримуваний виняток (обмеження пристрою)'],
          ['Звʼязаність із відмовою Peer-Link', 'Відсутня (незалежний L3 ECMP)', 'Висока (SVI Secondary і гілка vPC призупиняються при втраті PL)'],
          ['Підтримка BFD', 'Чистий апаратний BFD на кожен лінк', 'Уникати / обмежено релізами поверх SVI vPC'],
          ['Вплив broadcast / STP', 'Нульовий домен L2/STP', 'Спільна площина broadcast VLAN L2 і STP'],
          ['Необхідні опції vPC', 'Жодних (`vpc` не використовується на маршрутизованому порту)', 'Обидва: `peer-gateway` ТА `layer3 peer-router`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Суміжність eBGP (`TTL=1`) або OSPF поверх vPC VLAN до зовнішнього firewall флапає чи втрачає пакети через Peer-2',
          causes: [
            '`layer3 peer-router` (або `peer-gateway`) відсутній у домені vPC.',
            'Unicast-пакети управління, адресовані на Peer-1, хешуються на гілку LACP Peer-2 і натрапляють на збій пересилання TTL/Peer-Link.'
          ],
          resolution: [
            'Бажане довгострокове виправлення: перенесіть піринг firewall на виділені не-vPC маршрутизовані P2P-інтерфейси (`no switchport`).',
            'Якщо піринг поверх SVI vPC вимушений, увімкніть обидва `peer-gateway` і `layer3 peer-router` на обох peer-ах Nexus та перевірте сумісність релізу NX-OS.'
          ]
        },
        {
          symptom: 'Обидві суміжності OSPF до Peer-2 падають одночасно під час тесту обслуговування Peer-Link, хоча фізичний лінк зовнішнього маршрутизатора до Peer-2 лишився UP',
          causes: [
            'Peer-2 (Operational Secondary) призупинив `Po30` (vPC, що передає `Vlan900`) і призупинив свої SVI, коли впав Peer-Link.',
            'Маршрутизація поверх vPC напряму привʼязує долю пірингу Layer 3 до стану Peer-Link Layer 2.'
          ],
          resolution: [
            'Перепроєктуйте аплінки ядра/firewall на виділені маршрутизовані P2P-лінки (`no switchport`) поза доменом vPC, щоб маршрутизація L3 переживала події Peer-Link незалежно.',
            'Переконайтеся, що `show ip route` ECMP збігається суворо через незалежні L3-інтерфейси.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння доменів відмов маршрутизованих P2P-аплінків проти `layer3 peer-router`',
        objectives: [
          'Протиставити BFD, TTL=1 і залежність від Peer-Link між P2P L3-портами та SVI vPC'
        ],
        steps: [
          'Накресліть пару листів Nexus 9300 vPC, підключену вгору до двох маршрутизаторів Spine і вниз до HA-пари firewall Palo Alto/FortiGate.',
          'Поясніть, чому аплінки Nexus-to-Spine ПОВИННІ використовувати маршрутизовані P2P-лінки `/31` із `no switchport` замість vPC-транка.',
          'Задокументуйте точні передумови (`peer-gateway` + `layer3 peer-router` + перевірка релізу), потрібні лише тоді, коли застарілий firewall змушує запускати OSPF/BGP поверх нижчого vPC-транка.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco наполегливо рекомендує виділені не-vPC маршрутизовані P2P-лінки (`no switchport`) замість запуску OSPF/BGP поверх vPC?',
          a: 'B1-B2: Тому що маршрутизовані P2P-порти повністю відокремлені від відмов vPC Peer-Link, STP та аномалій хешування LACP. Деталі Senior: Запуск протоколів маршрутизації поверх SVI vPC привʼязує виживання суміжності L3 до стану Peer-Link, обмежує підтримку BFD, наражає маршрутизацію на L2-шторми broadcast і вимагає `peer-gateway` + `layer3 peer-router`. Виділені P2P-лінки `/31` із `no switchport` дають чистий ECMP, BFD і субсекундну ізоляцію відмов.'
        },
        {
          q: 'Що насправді змінює `layer3 peer-router` на комутаторі Nexus 9000 порівняно з самим лише `peer-gateway`?',
          a: 'B1-B2: `layer3 peer-router` вмикає обробку control plane протоколів маршрутизації та пакетів із `TTL=1` між peer-ами vPC під час пірингу OSPF/BGP/EIGRP поверх спільного vPC VLAN. Деталі Senior: Тоді як `peer-gateway` дозволяє peer-у L3-пересилати unicast-кадри даних, адресовані на MAC іншого peer-а, протоколи маршрутизації також задіюють multicast/unicast суміжності управління та поведінку `TTL=1` на шляхах хешування vPC — що чисто обробляє `layer3 peer-router` на підтримуваних платформах NX-OS.'
        },
        {
          q: 'Чи можна увімкнути `layer3 peer-router` без налаштування `peer-gateway`?',
          a: 'B1-B2: Ні — `peer-gateway` є суворою передумовою для `layer3 peer-router`. Деталі Senior: `layer3 peer-router` безпосередньо спирається на апаратну механіку перехоплення MAC у `peer-gateway`; завжди налаштовуйте обидва параметри ідентично всередині `vpc domain <id>` на обох peer-ах, коли L3 поверх vPC неминучий.'
        },
        {
          q: 'Чи варто вмикати BFD поверх суміжності SVI vPC при використанні `layer3 peer-router`?',
          a: 'B1-B2: Загалом ні — використовуйте виділені не-vPC маршрутизовані P2P-інтерфейси щоразу, коли потрібне швидке субсекундне перемикання BFD. Деталі Senior: Пакети BFD поверх vPC Port-Channel можуть асиметрично хешуватися між учасниками LACP і проходити через Peer-Link, спричиняючи хибні спрацювання таймерів BFD або непідтримувану поведінку залежно від релізу NX-OS. Виділені L3-інтерфейси з `no switchport` підтримують чистий single-hop BFD.'
        }
      ]
    },
    {
      title: 'Layer 3 nad vPC i `layer3 peer-router`: granice wsparcia, zastrzeżenia routingu oraz praktyka P2P',
      designBrief:
        'Oceń routing dynamiczny (OSPF/BGP/EIGRP) przez VLAN-y vPC z `layer3 peer-router`, wyjaśniając, dlaczego dedykowane łącza routowane P2P spoza vPC (`no switchport`) pozostają najlepszą praktyką Cisco, oraz przedstawiając dokładne niuanse NX-OS.',
      overview:
        '**Przeznaczenie i architektura:** Historycznie uruchamianie sąsiedztw routingu dynamicznego (OSPF, BGP, EIGRP) **nad vPC** — na przykład zestawianie peerowania zewnętrznego routera rdzeniowego lub firewalla z obu peerami Nexus przez współdzielony VLAN SVI w vPC — było niewspierane lub podatne na odrzucenia pakietów przez TTL/Loop-Avoidance zawsze, gdy pakiety hello/update/danych przechodziły przez Peer-Link. Cisco wprowadziło **`layer3 peer-router`** (razem z **`peer-gateway`**) we wspieranych wydaniach Nexus 9000/7000 NX-OS, aby zewnętrzne urządzenia L3 podłączone przez dual-homed vPC mogły czysto tworzyć sąsiedztwa routingu z obu peerami Nexus. Nawet tam, gdzie jest to wspierane, **dedykowane łącza routowane point-to-point spoza vPC (`no switchport` lub Port-Channele L3 bez `vpc <id>`) pozostają najlepszą praktyką nr 1 Cisco** dla routingu Layer 3.',
      keyConcepts: [
        {
          term: 'Dlaczego routing nad vPC bez `layer3 peer-router` zawodzi',
          detail:
            'Załóżmy, że zewnętrzny firewall (`Po30`, `vpc 30`) zestawiany jest w OSPF/eBGP z SVI Peer-1 (`10.10.10.2`) i SVI Peer-2 (`10.10.10.3`). Gdy firewall wysyła unicast BGP (`TTL=1`) lub ruch routowany do Peer-1 (`MAC_P1`), LACP może zhashować tę ramkę na Peer-2! Bez `layer3 peer-router` + `peer-gateway` Peer-2 albo przekazuje ją przez Peer-Link (`Po10`, trafiając na odrzucenie Loop Avoidance na wyjściu lub wygaśnięcie TTL), albo odrzuca ramki sterujące routingu.'
        },
        {
          term: 'Zależności i ograniczenia platformowo-wydaniowe `layer3 peer-router`',
          detail:
            '`layer3 peer-router` **wymaga włączonego `peer-gateway`** na obu peerach i jest wspierany tylko w konkretnych wydaniach oraz układach ASIC Nexus 9000/7000 NX-OS (np. Nexus 9300-EX/FX/FX2/FX3/GX wspierają go w NX-OS 7.x/9.x/10.x; sprawdź release notes pod kątem interakcji z VXLAN/BFD/multicast routing). Krytycznie ważne: **sąsiedztwa protokołów routingu nad SVI vPC nadal wprowadzają wspólny promień rażenia domeny broadcast L2** oraz sprzężenie z Peer-Link!'
        },
        {
          term: 'Dlaczego dedykowane łącza routowane P2P (`no switchport`) pozostają lepsze',
          detail:
            'Dedykowane łącza routowane P2P `/30` lub `/31` spoza vPC (`no switchport` na każdym peerze, np. `Eth1/47` do Firewall/Core-A i `Eth1/48` do Firewall/Core-B) całkowicie eliminują sprawdzanie spójności vPC, STP, sprzężenie z awarią Peer-Link, burze ARP oraz zastrzeżenia `layer3 peer-router` — zapewniając deterministyczne subsekundowe przełączanie BFD/ECMP niezależnie od awarii Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Konfiguracja i weryfikacja, gdy `layer3 peer-router` jest nieunikniony',
          detail:
            'Wyłącznie wtedy, gdy zewnętrzne urządzenie/firewall nie potrafi terminować osobnych interfejsów routowanych P2P L3 i wymaga pojedynczego trunka dual-homed vPC przenoszącego protokoły routingu: włącz `peer-gateway` ORAZ `layer3 peer-router` wewnątrz `vpc domain <id>` na obu peerach, zachowaj `no ip redirects` na SVI i weryfikuj przez `show vpc brief | include layer3|Peer-Gateway`, `show ip ospf neighbors` oraz `show bgp ipv4 unicast summary`.'
        },
        {
          title: 'Zachowanie przy awariach i niuanse sąsiedztwa routingu',
          detail:
            'Uważaj na dwa subtelne niuanse nawet przy `layer3 peer-router`: (1) jeśli Peer-Link padnie przy działającym Peer-Keepalive, Operational Secondary zawiesza WSZYSTKIE porty vPC ORAZ swoje SVI, chyba że `dual-active exclude interface-vlan` jest starannie dostrojone — zrywając jednocześnie sąsiedztwa routingu na Secondary; (2) **nie uruchamiaj BFD przez SVI vPC** między peerami, chyba że zostało to jawnie udokumentowane jako wspierane w Twoich release notes NX-OS, ponieważ hashowanie LACP + tranzyt przez Peer-Link powoduje fałszywe flapy BFD.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie włączaj `layer3 peer-router` bez włączonego również `peer-gateway`, nigdy nie oczekuj identycznego działania `layer3 peer-router` na starszych modelach Nexus 5000/3000 pozbawionych wsparcia sprzętowego i nigdy nie używaj SVI vPC do routingu underlay core/spine-leaf tam, gdzie fizycznie dostępne są czyste interfejsy P2P `/31` z `no switchport`.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: przed wprowadzeniem `layer3 peer-router` na działającej parze vPC w celu migracji sąsiedztwa routingu urządzenia zapisz `checkpoint pre-l3-peer-router` na obu przełącznikach i przygotuj zapasowe trasy statyczne/floating na dedykowanym łączu tranzytowym L3. Jeśli sąsiedztwa BGP/OSPF flappują nad SVI vPC, najpierw wyłącz sąsiada routingu na SVI (`neighbor <ip> shutdown`) przed czystym wykonaniem `no layer3 peer-router` na obu peerach.'
        }
      ],
      cliTitles: [
        'Zalecany wzorzec: dedykowane łącza routowane P2P poza vPC (Simulated evidence)',
        'Wzorzec wyjątkowy: `layer3 peer-router` przy routingu nad SVI vPC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na zalecanym interfejsie P2P spoza vPC (`Eth1/47`) `show ip ospf neighbors` osiąga `FULL/ -` przy zerowym sprzężeniu z vPC; na wyjątkowym SVI z `layer3 peer-router` (`Vlan900`) `show vpc brief` potwierdza włączone zarówno `Peer-Gateway`, jak i `Layer3 Peer-Router`, a `show ip ospf neighbors` stabilizuje się bez odrzuceń TTL czy Loop-Avoidance.',
      comparisonTable: {
        title: 'Dedykowane łącza routowane P2P vs Layer 3 nad vPC (`layer3 peer-router`)',
        headers: ['Kryterium inżynierskie', 'Dedykowane L3 P2P (`no switchport`)', 'L3 nad SVI vPC (`layer3 peer-router`)'],
        rows: [
          ['Ocena projektowa Cisco', 'Zalecana główna najlepsza praktyka', 'Wyłącznie wspierany wyjątek (ograniczenie urządzenia)'],
          ['Sprzężenie z awarią Peer-Link', 'Brak (niezależny ECMP L3)', 'Wysokie (SVI Secondary i gałąź vPC zawieszają się przy utracie PL)'],
          ['Wsparcie BFD', 'Czysty sprzętowy BFD na każde łącze', 'Unikać / ograniczone wydaniami na SVI vPC'],
          ['Ekspozycja broadcast / STP', 'Zerowa domena L2/STP', 'Współdzieli płaszczyznę broadcast VLAN L2 i STP'],
          ['Wymagane opcje vPC', 'Brak (`vpc` nieużywane na porcie routowanym)', 'Zarówno `peer-gateway`, JAK I `layer3 peer-router`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo eBGP (`TTL=1`) lub OSPF nad VLAN-em vPC do zewnętrznego firewalla flappuje lub gubi pakiety przez Peer-2',
          causes: [
            'Brakuje `layer3 peer-router` (lub `peer-gateway`) w domenie vPC.',
            'Unicastowe pakiety sterujące zaadresowane do Peer-1 trafiają hashem na gałąź LACP Peer-2 i napotykają błąd przekazywania TTL/Peer-Link.'
          ],
          resolution: [
            'Preferowana poprawka długoterminowa: zmigruj peerowanie firewalla na dedykowane interfejsy routowane P2P spoza vPC (`no switchport`).',
            'Jeśli peerowanie nad SVI vPC jest wymuszone, włącz zarówno `peer-gateway`, jak i `layer3 peer-router` na obu peerach Nexus oraz potwierdź zgodność wydania NX-OS.'
          ]
        },
        {
          symptom: 'Oba sąsiedztwa OSPF do Peer-2 padają jednocześnie podczas testu serwisowego Peer-Link, mimo że fizyczne łącze zewnętrznego routera do Peer-2 pozostało UP',
          causes: [
            'Peer-2 (Operational Secondary) zawiesił `Po30` (vPC przenoszący `Vlan900`) i zawiesił swoje SVI po utracie Peer-Link.',
            'Routing nad vPC bezpośrednio wiąże los peerowania Layer 3 ze stanem Peer-Link Layer 2.'
          ],
          resolution: [
            'Przeprojektuj uplinki rdzenia/firewalla na dedykowane łącza routowane P2P (`no switchport`) poza domeną vPC, aby routing L3 przetrwał zdarzenia Peer-Link niezależnie.',
            'Zweryfikuj, czy `show ip route` ECMP zbiega ściśle przez niezależne interfejsy L3.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Porównanie domen awarii routowanych uplinków P2P vs `layer3 peer-router`',
        objectives: [
          'Zestawić BFD, TTL=1 i sprzężenie z Peer-Link między portami P2P L3 a SVI vPC'
        ],
        steps: [
          'Narysuj parę leafów Nexus 9300 vPC łączącą się w górę z dwoma routerami Spine i w dół z klastrem HA firewalla Palo Alto/FortiGate.',
          'Wyjaśnij, dlaczego uplinki Nexus-do-Spine MUSZĄ używać routowanych łączy P2P `/31` z `no switchport` zamiast trunka vPC.',
          'Udokumentuj dokładne warunki wstępne (`peer-gateway` + `layer3 peer-router` + sprawdzenie wydania) wymagane wyłącznie wtedy, gdy starszy firewall wymusza OSPF/BGP na swoim dolnym trunku vPC.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco zdecydowanie zaleca dedykowane łącza routowane P2P spoza vPC (`no switchport`) zamiast uruchamiania OSPF/BGP nad vPC?',
          a: 'B1-B2: Ponieważ routowane porty P2P są całkowicie odsprzężone od awarii vPC Peer-Link, STP i anomalii hashowania LACP. Szczegóły Senior: Uruchamianie protokołów routingu nad SVI vPC wiąże przetrwanie sąsiedztwa L3 ze stanem Peer-Link, ogranicza wsparcie BFD, wystawia routing na burze broadcast L2 i wymaga `peer-gateway` + `layer3 peer-router`. Dedykowane łącza P2P `/31` z `no switchport` zapewniają czysty ECMP, BFD i subsekundową izolację awarii.'
        },
        {
          q: 'Co dokładnie zmienia `layer3 peer-router` na przełączniku Nexus 9000 w porównaniu do samego `peer-gateway`?',
          a: 'B1-B2: `layer3 peer-router` umożliwia obsługę control plane protokołów routingu oraz pakietów z `TTL=1` między peerami vPC przy peerowaniu OSPF/BGP/EIGRP przez współdzielony VLAN vPC. Szczegóły Senior: Podczas gdy `peer-gateway` pozwala peerowi przekazywać w L3 ramki danych unicast zaadresowane do MAC drugiego peera, protokoły routingu obejmują też sąsiedztwa sterujące multicast/unicast i obsługę `TTL=1` na ścieżkach hashowania vPC — co czysto obsługuje `layer3 peer-router` na wspieranych platformach NX-OS.'
        },
        {
          q: 'Czy można włączyć `layer3 peer-router` bez skonfigurowania `peer-gateway`?',
          a: 'B1-B2: Nie — `peer-gateway` jest ścisłym warunkiem wstępnym dla `layer3 peer-router`. Szczegóły Senior: `layer3 peer-router` buduje bezpośrednio na mechanice sprzętowego przechwytywania MAC z `peer-gateway`; zawsze konfiguruj oba identycznie wewnątrz `vpc domain <id>` na obu peerach, gdy L3 nad vPC jest nieuniknione.'
        },
        {
          q: 'Czy należy włączać BFD na sąsiedztwie SVI vPC przy użyciu `layer3 peer-router`?',
          a: 'B1-B2: Zasadniczo nie — używaj dedykowanych interfejsów routowanych P2P spoza vPC zawsze, gdy wymagane jest szybkie subsekundowe przełączanie BFD. Szczegóły Senior: Pakiety BFD przez Port-Channel vPC mogą hashować się asymetrycznie między członkami LACP i przechodzić przez Peer-Link, powodując fałszywe wygaśnięcia timerów BFD lub zachowania niewspierane zależnie od wydania NX-OS. Dedykowane interfejsy L3 z `no switchport` obsługują czysty single-hop BFD.'
        }
      ]
    }
  );

  // =========================================================================
  // 19. nx5d2a-vpc-loop-avoidance
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-loop-avoidance',
    {
      title: 'Правила запобігання петлям vPC і динамічні винятки (Peer-Link -> відкидання на локальному vPC)',
      designBrief:
        'Опануйте фундаментальний апаратний закон пересилання Cisco vPC: чому кадри, що надходять через Peer-Link, не можуть виходити в локальний порт-учасник vPC, і точний динамічний виняток CFSoE `local vPC down`, який зберігає звʼязність під час відмов лінків.',
      overview:
        '**Призначення й архітектура:** Оскільки vPC утримує обидва аплінки до нижчого пристрою в стані STP `FWD` одночасно, традиційний STP більше не блокує L2-трикутник, утворений Peer-1, Peer-2 і dual-homed комутатором/сервером. Щоб зробити петлі пересилання структурно неможливими в апаратурі без втрати пропускної здатності active/active, ASIC комутаторів Nexus застосовують **правило запобігання петлям vPC (vPC Loop Avoidance Rule)**: **будь-який кадр (unicast, broadcast, unknown unicast або multicast), що прибуває на комутатор через `vpc peer-link`, НЕ МОЖЕ бути пересланий у локальний порт-учасник `vpc <id>`**. Критично важливо, що NX-OS поєднує цей суворий апаратний фільтр з одним **динамічним винятком**: якщо лінки-учасники vPC повністю перейшли в **down на віддаленому peer-і** (про що повідомлено через CFSoE), вцілілий peer тимчасово знімає блокування для цього конкретного `vpc <id>`, щоб orphan-порти та потоки з відмовленого peer-а все одно досягали хоста.',
      keyConcepts: [
        {
          term: 'Пересилання пакетів: запобігання дублюванню broadcast/multicast',
          detail:
            'Припустімо, orphan-хост на Peer-1 надсилає ARP broadcast у VLAN 100. Peer-1 розсилає ARP у свою локальну гілку `Po21` до Server-A ТА через Peer-Link (`Po10`) на Peer-2. Коли Peer-2 отримує цей broadcast із `Po10`, Peer-2 **повинен розіслати його в локальні orphan-порти на Peer-2**, але **ПОВИНЕН ВІДКИНУТИ вихід у локальний `Po21` на Peer-2** — інакше Server-A отримав би дублікати broadcast І міг би зациклити трафік назад у петлю.'
        },
        {
          term: 'Динамічний апаратний виняток: віддалений стан `local vPC down`',
          detail:
            'Що, якщо NIC сервера Server-A до Peer-1 відмовить (`Po21` переходить у down на Peer-1, тоді як `Po21` лишається UP на Peer-2)? Тепер, коли orphan-хост на Peer-1 надсилає трафік до Server-A, Peer-1 не має локального лінка `Po21` і надсилає кадр через `Po10` на Peer-2. Оскільки Peer-1 повідомив Peer-2 через CFSoE, що `vpc 21` перебуває в down на Peer-1, Peer-2 **динамічно вимикає бітову маску відкидання Loop Avoidance лише для `vpc 21`** — дозволяючи кадру вийти через `Po21` на Peer-2!'
        },
        {
          term: 'Залежності, поведінка при збоях та операційні ризики',
          detail:
            'Ця апаратна бітова маска покладається на здорову сигналізацію CFSoE через `Po10` і чисту узгодженість членства vPC. Зверніть увагу також, як `peer-gateway` взаємодіє з Loop Avoidance: маршрутизуючи асиметричні L3-кадри локально на Peer-2 замість їх бриджингу через `Po10` на Peer-1, `peer-gateway` уникає потрапляння під відкидання Loop Avoidance, коли виходом на Peer-1 виявляється інший порт vPC!'
        }
      ],
      architectureDetails: [
        {
          title: 'Команди верифікації та апаратної діагностики',
          detail:
            'Перевіряйте стан активних учасників vPC на обох peer-ах (`show vpc brief`), підтверджуйте оновлення стану CFSoE (`show vpc consistency-parameters vpc <id>`) та оглядайте апаратні/пересилальні стани винятків або відкидання на інтерфейсах за допомогою `show interface port-channel <N> counters errors` і `show system internal vpc info` (лише діагностичне читання).'
        },
        {
          title: 'Платформні обмеження та відмінність не-vPC Port-Channel',
          detail:
            'Відкидання Loop Avoidance застосовується ЛИШЕ до кадрів, що входять через `vpc peer-link` і намагаються вийти через Port-Channel `vpc <id>`, який ТАКОЖ перебуває у стані `UP` на віддаленому peer-і. Кадри, що приходять на `vpc peer-link`, МОЖУТЬ нормально виходити в не-vPC **orphan-порти**, а кадри, що приходять на локальний **orphan-порт** або **локальний порт vPC**, МОЖУТЬ виходити в будь-який локальний порт vPC безпосередньо, не торкаючись Peer-Link.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи фізично не підключайте два порти нижчого некерованого хаба/комутатора до Peer-1 і Peer-2 без LACP `vpc <id>` або повної видимості STP BPDU — якщо сторонній не-vPC міст зʼєднає два порти `vpc` або orphan-порти знизу, обходячи STP BPDU, сам лише апаратний vPC Loop Avoidance не зможе зупинити зовнішню петлю нижчого моста.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: Loop Avoidance є невідʼємною поведінкою ASIC в NX-OS і не може (та ніколи не повинен) вимикатися вручну. Якщо під час тестування відмови зʼявляються втрати легітимного трафіку (наприклад, асиметричні L3-відповіді потрапляють на відкидання `Po10` -> `Po21`), спершу зберіть `show vpc brief` і `show vpc consistency-parameters global` та усуньте відсутній `peer-gateway` або відсутню привʼязку `vpc <id>`, замість поспішної зміни режимів port-channel; поверніть будь-які тестові вимкнення інтерфейсів чисто через `no shutdown`.'
        }
      ],
      cliTitles: [
        'Перевірка стану гілки vPC та готовності винятку на обох peer-ах (Simulated evidence)',
        'Підтвердження, що Peer-Gateway запобігає зайвим відкиданням петлі на Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc 21` підтверджує `Port status : up` на обох peer-ах під час штатної роботи (Loop Avoidance активний на `Po10 -> Po21`), а коли `Po21` вимикається на Peer-1, `show vpc 21` на Peer-2 відображає down віддаленої гілки peer-а, поки Peer-2 безперебійно пересилає кадри `Po10 -> Po21` до вцілілого NIC сервера.',
      comparisonTable: {
        title: 'Апаратна матриця пересилання vPC Loop-Avoidance',
        headers: ['Вхідний інтерфейс', 'Цільовий вихідний інтерфейс', 'Стан віддаленої гілки vPC', 'Апаратна дія'],
        rows: [
          ['Локальний учасник vPC (`Po21`)', 'Локальний vPC / Orphan / Маршрутизований аплінк', 'UP або DOWN', 'Переслати локально (пріоритетно)'],
          ['`vpc peer-link` (`Po10`)', 'Локальний Orphan-порт (`Eth1/20`)', 'N/A (не vPC)', 'Переслати штатно'],
          ['`vpc peer-link` (`Po10`)', 'Локальний учасник vPC (`Po21`)', 'UP на віддаленому peer-і', 'DROP (правило vPC Loop Avoidance)'],
          ['`vpc peer-link` (`Po10`)', 'Локальний учасник vPC (`Po21`)', 'DOWN на віддаленому peer-і', 'FORWARD (динамічний виняток CFSoE)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dual-homed сервер `Po21` втрачає звʼязність від orphan-порту на Peer-1 ЛИШЕ тоді, коли відмовляє локальний лінк `Po21` на Peer-1',
          causes: [
            'Peer-Link `Po10` впав або не мав паритету VLAN для VLAN порта `Po21` (`switchport trunk allowed vlan`), заважаючи Peer-1 надіслати кадр через `Po10` на Peer-2.',
            'Статичний `mode on` або хибна невідповідність `vpc 21` завадила CFSoE розпізнати `vpc 21` на Peer-2 як той самий логічний vPC.'
          ],
          resolution: [
            'Перевірте, чи `Po10` (`vpc peer-link`) дозволяє всі VLAN, що передаються на `Po21`, на обох peer-ах.',
            'Перевірте, чи `vpc 21` налаштовано ідентично на `Po21` на обох Peer-1 і Peer-2 через `show vpc brief`.'
          ]
        },
        {
          symptom: 'Асиметричний L3-трафік через пристрій відкидається після проходження `Po10`, навіть коли `Po21` здоровий на обох peer-ах',
          causes: [
            'Трафік, адресований на фізичний MAC Peer-1, потрапив на Peer-2, перетнув `Po10` до Peer-1 і спробував вийти назад через порт vPC на Peer-1 — натрапивши на правило vPC Loop Avoidance!',
            '`peer-gateway` не було увімкнено всередині `vpc domain`.'
          ],
          resolution: [
            'Увімкніть `peer-gateway` під `vpc domain <id>` на обох комутаторах, щоб Peer-2 маршрутизував пакет локально без проходження `Po10`.',
            'Повторно протестуйте двонапрямні TCP-потоки та переконайтеся, що транзитні лічильники `Po10` падають.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування відкидань vPC Loop Avoidance та винятків `local vPC down`',
        objectives: [
          'Спрогнозувати пересилання проти відкидання для всіх 4 комбінацій вхід-вихід',
          'Довести, чому `peer-gateway` уникає потрапляння під відкидання Loop Avoidance'
        ],
        steps: [
          'Простежте широкомовний ARP від `Orphan-1` на Peer-1 (`VLAN 100`) до `Server-A` (`vpc 21`) і `Orphan-2` на Peer-2: позначте, які саме вихідні інтерфейси пересилають, а які відкидають на Peer-2.',
          'Тепер вимкніть `Po21` на Peer-1 (`Eth1/15` down) і повторно простежте unicast-пакет від `Orphan-1` на Peer-1 до `Server-A`: поясніть точну зміну стану CFSoE, що дозволяє Peer-2 переслати `Po10 -> Po21`.',
          'Насамкінець простежте, чому кадр, що входить у `Po10` від Peer-2 і призначений на `Po21`, поки `Po21` є UP на ОБОХ комутаторах, відкидається в апаратурі ASIC.'
        ]
      },
      interviewQA: [
        {
          q: 'Сформулюйте правило Cisco vPC Loop Avoidance одним чітким інженерним реченням.',
          a: 'B1-B2: Кадр, що потрапляє на комутатор Nexus через vPC Peer-Link, не може бути пересланий у локальний порт-учасник vPC на цьому ж комутаторі. Деталі Senior: Це апаратне обмеження вхід-вихід запобігає дублюванню broadcast та L2-петлям пересилання на dual-homed active/active Port-Channel-ах без потреби в блокуванні портів STP — за єдиним динамічним винятком, коли відповідна гілка vPC на віддаленому peer-і перебуває в стані down.'
        },
        {
          q: 'Якщо правило vPC Loop Avoidance блокує пересилання з Peer-Link у локальний vPC, як single-homed orphan-порт на Peer-1 усе одно досягає dual-homed сервера, чий лінк до Peer-1 щойно впав?',
          a: 'B1-B2: Peer-1 повідомляє Peer-2 через CFSoE, що його локальний лінк vPC упав, тож Peer-2 тимчасово знімає блокування Loop Avoidance лише для цього конкретного vPC. Деталі Senior: Щойно `Po21` падає на Peer-1, Peer-1 не має локального шляху й пересилає кадри для `Po21` через Peer-Link на Peer-2. CFSoE оновлює бітову маску ASIC на Peer-2 для `vpc 21`, дозволяючи вихід `Po10 -> Po21`, доки `Po21` на Peer-1 не відновиться.'
        },
        {
          q: 'Чи може кадр, що прибуває через vPC Peer-Link, легально вийти через single-homed orphan-порт на комутаторі-отримувачі?',
          a: 'B1-B2: Так! Відкидання Loop Avoidance стосується лише локальних портів-учасників vPC і ніколи не стосується не-vPC orphan-портів. Деталі Senior: Оскільки orphan-порт підключений виключно до одного комутатора (не dual-homed до peer-а), пересилання кадру з Peer-Link в orphan-порт не може утворити dual-homed петлю — фактично це єдиний спосіб, яким orphan-порти на Peer-2 отримують broadcast і трафік від Peer-1.'
        },
        {
          q: 'Як правило vPC Loop Avoidance пояснює, чому відсутність `peer-gateway` викликає втрату пакетів у трафіку NAS/F5?',
          a: 'B1-B2: Без `peer-gateway` відповідь, надіслана на фізичний MAC Peer-1, яка потрапляє на Peer-2, бриджиться через Peer-Link на Peer-1, де її пересилання назад у порт vPC натрапляє на відкидання Loop Avoidance! Деталі Senior: Навіть коли Peer-1 обробляє на L2/L3 кадр, що прибув із `Po10`, вихід назад через здоровий dual-homed порт `vpc` може активувати обмеження vPC Loop Avoidance — тоді як `peer-gateway` дозволяє Peer-2 маршрутизувати пакет напряму, взагалі не перетинаючи Peer-Link.'
        }
      ]
    },
    {
      title: 'Reguły zapobiegania pętlom vPC i wyjątki dynamiczne (Peer-Link -> odrzucenie na lokalnym vPC)',
      designBrief:
        'Opanuj fundamentalne sprzętowe prawo przekazywania Cisco vPC: dlaczego ramki wchodzące przez Peer-Link nie mogą opuścić lokalnego portu członkowskiego vPC oraz dokładny dynamiczny wyjątek CFSoE `local vPC down` zachowujący łączność podczas awarii łączy.',
      overview:
        '**Przeznaczenie i architektura:** Ponieważ vPC utrzymuje oba uplinki do dolnego urządzenia w stanie STP `FWD` jednocześnie, tradycyjny STP nie blokuje już trójkąta L2 tworzonego przez Peer-1, Peer-2 oraz dual-homed przełącznik/serwer. Aby uczynić pętle przekazywania strukturalnie niemożliwymi w sprzęcie bez utraty przepustowości active/active, układy ASIC przełączników Nexus egzekwują **regułę vPC Loop Avoidance**: **żadna ramka (unicast, broadcast, unknown unicast lub multicast) przychodząca do przełącznika przez `vpc peer-link` NIE MOŻE zostać przekazana na lokalny port członkowski `vpc <id>`**. Co kluczowe, NX-OS łączy ten ścisły filtr sprzętowy z jednym **wyjątkiem dynamicznym**: jeśli łącza członkowskie vPC całkowicie przejdą w **down na zdalnym peerze** (zgłoszone przez CFSoE), ocalały peer tymczasowo znosi blokadę dla tego konkretnego `vpc <id>`, dzięki czemu porty orphan oraz przepływy z uszkodzonego peera nadal docierają do hosta.',
      keyConcepts: [
        {
          term: 'Przekazywanie pakietów: zapobieganie duplikacji broadcast/multicast',
          detail:
            'Załóżmy, że host orphan na Peer-1 wysyła broadcast ARP w VLAN 100. Peer-1 rozsyła ARP lokalnym łączem `Po21` do Server-A ORAZ przez Peer-Link (`Po10`) do Peer-2. Gdy Peer-2 odbierze ten broadcast z `Po10`, Peer-2 **musi rozesłać go na lokalne porty orphan na Peer-2**, lecz **MUSI ODRZUCIĆ wyjście na lokalny `Po21` na Peer-2** — w przeciwnym razie Server-A otrzymałby zduplikowane broadcasty ORAZ mógłby zmostkować ruch z powrotem w pętlę.'
        },
        {
          term: 'Dynamiczny wyjątek sprzętowy: zdalny stan `local vPC down`',
          detail:
            'Co jeśli karta NIC serwera Server-A do Peer-1 ulegnie awarii (`Po21` spada na Peer-1, podczas gdy `Po21` pozostaje UP na Peer-2)? Teraz, gdy host orphan na Peer-1 wysyła ruch do Server-A, Peer-1 nie ma lokalnego łącza `Po21` i wysyła ramkę przez `Po10` do Peer-2. Ponieważ Peer-1 powiadomił Peer-2 przez CFSoE, że `vpc 21` jest down na Peer-1, Peer-2 **dynamicznie wyłącza maskę bitową odrzucania Loop Avoidance wyłącznie dla `vpc 21`** — pozwalając ramce wyjść przez `Po21` na Peer-2!'
        },
        {
          term: 'Zależności, zachowanie przy awariach i ryzyka operacyjne',
          detail:
            'Ta sprzętowa maska bitowa opiera się na zdrowej sygnalizacji CFSoE przez `Po10` i czystej spójności członkostwa vPC. Zwróć też uwagę, jak `peer-gateway` współdziała z Loop Avoidance: routując asymetryczne ramki L3 lokalnie na Peer-2 zamiast mostkować je przez `Po10` do Peer-1, `peer-gateway` unika trafienia w odrzucenia Loop Avoidance, gdy wyjściem na Peer-1 okazuje się inny port vPC!'
        }
      ],
      architectureDetails: [
        {
          title: 'Polecenia weryfikacji i diagnostyki sprzętowej',
          detail:
            'Weryfikuj stan aktywnych członków vPC na obu peerach (`show vpc brief`), potwierdzaj aktualizacje stanu CFSoE (`show vpc consistency-parameters vpc <id>`) oraz sprawdzaj sprzętowe stany wyjątków przekazywania lub odrzucenia na interfejsach poleceniami `show interface port-channel <N> counters errors` i `show system internal vpc info` (diagnostyczne tylko do odczytu).'
        },
        {
          title: 'Ograniczenia platformowe i rozróżnienie Port-Channeli non-vPC',
          detail:
            'Odrzucenie Loop Avoidance dotyczy WYŁĄCZNIE ramek wchodzących przez `vpc peer-link` i próbujących wyjść przez Port-Channel `vpc <id>`, który jest RÓWNIEŻ `UP` na zdalnym peerze. Ramki przychodzące na `vpc peer-link` MOGĄ normalnie wychodzić na niebędące vPC **porty orphan**, a ramki przychodzące na lokalny **port orphan** lub **lokalny port vPC** MOGĄ wychodzić na dowolny lokalny port vPC bezpośrednio bez dotykania Peer-Link.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy fizycznie nie łącz dwóch portów niezarządzanego huba/przełącznika w dół do Peer-1 i Peer-2 bez LACP `vpc <id>` albo pełnej widoczności STP BPDU — jeśli nieautoryzowany most non-vPC połączy ze sobą dwa porty `vpc` lub porty orphan w dół z pominięciem STP BPDU, sam sprzętowy vPC Loop Avoidance nie zatrzyma zewnętrznej pętli mostu poniżej.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: Loop Avoidance jest wbudowanym zachowaniem ASIC w NX-OS i nie może (ani nigdy nie powinno) być wyłączane ręcznie. Jeśli podczas testów awarii pojawią się odrzucenia legalnego ruchu (na przykład asymetryczne odpowiedzi L3 trafiające w odrzucenia `Po10` -> `Po21`), najpierw zbierz `show vpc brief` oraz `show vpc consistency-parameters global` i napraw brakujący `peer-gateway` lub brakujące powiązanie `vpc <id>` zamiast pochopnie zmieniać tryby port-channel; przywróć wszelkie testowe wyłączenia interfejsów czysto przez `no shutdown`.'
        }
      ],
      cliTitles: [
        'Weryfikacja stanu gałęzi vPC i gotowości wyjątku na obu peerach (Simulated evidence)',
        'Potwierdzanie, że Peer-Gateway zapobiega zbędnym odrzuceniom pętli na Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc 21` potwierdza `Port status : up` na obu peerach podczas normalnej pracy (Loop Avoidance aktywny na `Po10 -> Po21`), a gdy `Po21` zostanie wyłączony na Peer-1, `show vpc 21` na Peer-2 odzwierciedla awarię zdalnej gałęzi peera, podczas gdy Peer-2 płynnie przekazuje ramki `Po10 -> Po21` do ocalałego NIC serwera.',
      comparisonTable: {
        title: 'Sprzętowa macierz przekazywania vPC Loop-Avoidance',
        headers: ['Interfejs wejściowy', 'Docelowy interfejs wyjściowy', 'Stan zdalnej gałęzi vPC', 'Akcja sprzętowa'],
        rows: [
          ['Lokalny członek vPC (`Po21`)', 'Lokalny vPC / Orphan / Uplink routowany', 'UP lub DOWN', 'Przekaż lokalnie (preferowane)'],
          ['`vpc peer-link` (`Po10`)', 'Lokalny port Orphan (`Eth1/20`)', 'N/A (nie vPC)', 'Przekaż normalnie'],
          ['`vpc peer-link` (`Po10`)', 'Lokalny członek vPC (`Po21`)', 'UP na zdalnym peerze', 'DROP (reguła vPC Loop Avoidance)'],
          ['`vpc peer-link` (`Po10`)', 'Lokalny członek vPC (`Po21`)', 'DOWN na zdalnym peerze', 'FORWARD (dynamiczny wyjątek CFSoE)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dual-homed serwer `Po21` traci łączność z portu orphan na Peer-1 WYŁĄCZNIE wtedy, gdy zawiedzie lokalne łącze `Po21` na Peer-1',
          causes: [
            'Peer-Link `Po10` spadł lub nie miał zgodności VLAN dla VLAN-u portu `Po21` (`switchport trunk allowed vlan`), uniemożliwiając Peer-1 wysłanie ramki przez `Po10` do Peer-2.',
            'Statyczny `mode on` lub błędna niezgodność `vpc 21` uniemożliwiły CFSoE rozpoznanie `vpc 21` na Peer-2 jako tego samego logicznego vPC.'
          ],
          resolution: [
            'Sprawdź, czy `Po10` (`vpc peer-link`) zezwala na wszystkie VLAN-y przenoszone na `Po21` na obu peerach.',
            'Zweryfikuj, czy `vpc 21` jest skonfigurowane identycznie na `Po21` na obu Peer-1 i Peer-2 za pomocą `show vpc brief`.'
          ]
        },
        {
          symptom: 'Asymetryczny ruch L3 przez urządzenie jest odrzucany po przejściu przez `Po10`, nawet gdy `Po21` jest zdrowy na obu peerach',
          causes: [
            'Ruch zaadresowany do fizycznego MAC Peer-1 trafił na Peer-2, przeszedł przez `Po10` do Peer-1 i próbował wyjść z powrotem portem vPC na Peer-1 — trafiając w regułę vPC Loop Avoidance!',
            '`peer-gateway` nie był włączony wewnątrz `vpc domain`.'
          ],
          resolution: [
            'Włącz `peer-gateway` pod `vpc domain <id>` na obu przełącznikach, aby Peer-2 routował pakiet lokalnie bez dotykania `Po10`.',
            'Przetestuj ponownie dwukierunkowe przepływy TCP i potwierdź spadek liczników tranzytu na `Po10`.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Śledzenie odrzuceń vPC Loop Avoidance i wyjątków `local vPC down`',
        objectives: [
          'Przewidzieć przekazywanie vs odrzucenie dla wszystkich 4 kombinacji wejście-wyjście',
          'Udowodnić, dlaczego `peer-gateway` unika trafiania w odrzucenia Loop Avoidance'
        ],
        steps: [
          'Prześledź broadcast ARP z `Orphan-1` na Peer-1 (`VLAN 100`) do `Server-A` (`vpc 21`) i `Orphan-2` na Peer-2: zaznacz dokładnie, które interfejsy wyjściowe przekazują, a które odrzucają na Peer-2.',
          'Teraz wyłącz `Po21` na Peer-1 (`Eth1/15` down) i prześledź ponownie pakiet unicast z `Orphan-1` na Peer-1 do `Server-A`: wyjaśnij dokładną zmianę stanu CFSoE pozwalającą Peer-2 przekazać `Po10 -> Po21`.',
          'Na koniec prześledź, dlaczego ramka wchodząca na `Po10` z Peer-2 i zmierzająca do `Po21`, gdy `Po21` jest UP na OBU przełącznikach, zostaje odrzucona w sprzęcie ASIC.'
        ]
      },
      interviewQA: [
        {
          q: 'Sformułuj regułę Cisco vPC Loop Avoidance w jednym jasnym zdaniu inżynierskim.',
          a: 'B1-B2: Ramka wchodząca do przełącznika Nexus przez vPC Peer-Link nie może zostać przekazana na lokalny port członkowski vPC na tym samym przełączniku. Szczegóły Senior: To sprzętowe ograniczenie wejście-wyjście zapobiega duplikacji broadcastów oraz pętlom przekazywania L2 w dual-homed Port-Channelach active/active bez polegania na blokowaniu portów przez STP — z jedynym dynamicznym wyjątkiem, gdy odpowiadająca gałąź vPC na zdalnym peerze jest w stanie down.'
        },
        {
          q: 'Skoro reguła vPC Loop Avoidance blokuje przekazywanie z Peer-Link na lokalny vPC, jak single-homed port orphan na Peer-1 nadal dociera do dual-homed serwera, którego łącze do Peer-1 właśnie padło?',
          a: 'B1-B2: Peer-1 informuje Peer-2 przez CFSoE, że jego lokalne łącze vPC spadło, więc Peer-2 tymczasowo znosi blokadę Loop Avoidance wyłącznie dla tego konkretnego vPC. Szczegóły Senior: Gdy `Po21` spada na Peer-1, Peer-1 nie ma lokalnej ścieżki i wysyła ramki dla `Po21` przez Peer-Link do Peer-2. CFSoE aktualizuje maskę bitową ASIC na Peer-2 dla `vpc 21`, dopuszczając wyjście `Po10 -> Po21` do czasu odzyskania `Po21` na Peer-1.'
        },
        {
          q: 'Czy ramka przychodząca przez vPC Peer-Link może legalnie wyjść przez single-homed port orphan na przełączniku odbierającym?',
          a: 'B1-B2: Tak! Odrzucenie Loop Avoidance dotyczy wyłącznie lokalnych portów członkowskich vPC, nigdy portów orphan niebędących vPC. Szczegóły Senior: Ponieważ port orphan jest podłączony wyłącznie do jednego przełącznika (nie dual-homed do peera), przekazanie ramki z Peer-Link na port orphan nie może utworzyć pętli dual-homed — w rzeczywistości jest to jedyny sposób, w jaki porty orphan na Peer-2 odbierają broadcasty i ruch z Peer-1.'
        },
        {
          q: 'W jaki sposób reguła vPC Loop Avoidance wyjaśnia, dlaczego brak `peer-gateway` powoduje utratę pakietów w ruchu NAS/F5?',
          a: 'B1-B2: Bez `peer-gateway` odpowiedź wysłana na fizyczny MAC Peer-1, która trafia na Peer-2, jest mostkowana przez Peer-Link do Peer-1, gdzie przekazanie jej z powrotem na port vPC napotyka odrzucenie Loop Avoidance! Szczegóły Senior: Nawet gdy Peer-1 przetwarza w L2/L3 ramkę przychodzącą z `Po10`, wyjście z powrotem przez zdrowy dual-homed port `vpc` może uruchomić ograniczenie vPC Loop Avoidance — podczas gdy `peer-gateway` pozwala Peer-2 zroutować pakiet bezpośrednio bez przechodzenia przez Peer-Link.'
        }
      ]
    }
  );

  // =========================================================================
  // 20. nx5d2a-vpc-peer-link-failure
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-peer-link-failure',
    {
      title: 'Поведінка при відмові Peer-Link: призупинення на Secondary, `dual-active exclude` і радіус ураження orphan-портів',
      designBrief:
        'Простежте точні дії машини станів NX-OS, коли vPC Peer-Link падає за живого Peer-Keepalive: призупинення портів vPC на Operational Secondary, призупинення SVI проти `dual-active exclude interface-vlan` та ізоляція orphan-портів.',
      overview:
        '**Призначення й архітектура:** Коли всі фізичні учасники **vPC Peer-Link** виходять з ладу, а **Peer-Keepalive** залишається досяжним через свій out-of-band шлях, обидва комутатори миттєво підтверджують, що інше шасі досі живе — отже, виникнув би небезпечний split-brain, якби обидва продовжували пересилати трафік на спільних dual-homed vPC та SVI. Після короткої перевірки `hold-timeout` (типово `3` секунди) **Operational Primary** залишає всі свої порти vPC та SVI активними, тоді як **Operational Secondary** детерміновано **вимикає всі Port-Channel-и учасників vPC**, **вимикає свої Layer 3 SVI** (якщо вони не виключені через `dual-active exclude interface-vlan`) і призупиняє будь-які порти, налаштовані з `vpc orphan-port suspend`.',
      keyConcepts: [
        {
          term: 'Механіка призупинення vPC та SVI на Operational Secondary',
          detail:
            'У разі втрати Peer-Link за здорового Peer-Keepalive Operational Secondary вимикає кожен Port-Channel `vpc <id>`, щоб нижчі комутатори/сервери з LACP миттєво перевели всі потоки на Operational Primary. Secondary також переводить свої SVI (`interface Vlan<N>`) у стан `down` (dual-active suspended), щоб верхні маршрутизатори OSPF/BGP/Spine відкликали маршрути підмереж Secondary — запобігаючи потраплянню north-south трафіку на комутатор, який не може досягти хостів через Peer-Link.'
        },
        {
          term: 'Залежності: нюанс `dual-active exclude interface-vlan`',
          detail:
            'Що робити, якщо SVI (`Vlan999`) працює на **не-vPC** маршрутизованому транзитному або лише локальному VLAN на Secondary, який ПОВИНЕН залишатися UP навіть при відмові Peer-Link (наприклад, SVI для OOB/in-band керування або виділений не-vPC піринговий VLAN)? Налаштуйте `dual-active exclude interface-vlan <list>` усередині `vpc domain <id>` на обох peer-ах, щоб Secondary залишав UP лише ці виключені SVI під час призупинення Peer-Link, водночас вимикаючи всі SVI, звернені до vPC!'
        },
        {
          term: 'Радіус ураження orphan-портів та операційні ризики',
          detail:
            'Будь-який single-homed orphan-порт, підключений ЛИШЕ до Operational Secondary всередині vPC VLAN, втрачає звʼязність із Primary і з dual-homed хостами, щойно падає Peer-Link. Без `vpc orphan-port suspend` цей порт залишається фізично UP і створює blackhole для трафіку; із `vpc orphan-port suspend` Secondary примусово опускає порт, щоб HA-сервери/firewall переключилися на Primary.'
        }
      ],
      architectureDetails: [
        {
          title: 'Налаштування, верифікація та пересилання пакетів',
          detail:
            'Проактивно перевіряйте політики `dual-active exclude interface-vlan` і розміщення `vpc orphan-port suspend`. Під час активного збою Peer-Link Operational Primary пересилає 100% трафіку dual-homed vPC локально; на Operational Secondary `show vpc brief` звітує `Peer-link status: down`, `Peer-keepalive status: peer is alive` і порти vPC у стані `down (suspended due to peer-link down)`.'
        },
        {
          title: 'Послідовність відновлення після повернення Peer-Link',
          detail:
            'Коли принаймні один фізичний лінк Peer-Link відновлюється, CFSoE заново встановлює суміжність (`Peer adjacency formed ok`), виконує валідацію параметрів узгодженості, запускає `delay restore` / `delay restore interface-vlan`, якщо налаштовано (примітка: `delay restore` типово застосовується при перезавантаженні peer-а, тоді як відновлення Peer-Link повторно синхронізує узгодженість і плавно піднімає vPC/SVI на Secondary), і знімає призупинення з vPC Secondary та портів `orphan-port suspend`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не додавайте виробничі **користувацькі SVI VLAN vPC** до `dual-active exclude interface-vlan`! Якщо ви виключите SVI користувацького VLAN vPC (`Vlan100`) на Secondary, Secondary продовжить оголошувати `10.100.0.0/24` вгору до Spine, навіть коли його нижчі порти `Po21` призупинені, а Peer-Link упав — що призведе до blackholing 50% зворотного трафіку north-south!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед редагуванням списків `dual-active exclude interface-vlan` зафіксуйте `show vpc brief` і `show ip route summary` на обох комутаторах плюс `checkpoint pre-da-exclude`. Якщо виключення SVI спричиняє асиметричні втрати маршрутизації під час тесту Peer-Link, негайно видаліть його командою `no dual-active exclude interface-vlan <id>` на обох peer-ах (або `rollback running-config checkpoint pre-da-exclude`).'
        }
      ],
      cliTitles: [
        'Безпечне налаштування `dual-active exclude interface-vlan` для не-vPC транзитних SVI (Simulated evidence)',
        'Перевірка стану призупинення на Secondary під час симульованої втрати Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на Operational Secondary, коли `Po10` падає при живому `Peer-Keepalive` (`peer is alive`), `show vpc brief` показує призупинені порти vPC, SVI `Vlan100` призупинено (відкликаючи його маршрут угору), тоді як виключений не-vPC `Vlan999` залишається `up/up`, а Operational Primary обслуговує весь dual-homed трафік.',
      comparisonTable: {
        title: 'Стан портів і SVI під час відмови Peer-Link (здоровий Peer-Keepalive)',
        headers: ['Інтерфейс / Обʼєкт', 'Operational Primary', 'Operational Secondary'],
        rows: [
          ['Порти-учасники `vpc <id>`', 'UP (100% dual-homed пересилання)', 'SUSPENDED (`down` через vPC)'],
          ['SVI користувацьких VLAN vPC (`Vlan100`)', 'UP / Активне пересилання', 'SUSPENDED (маршрут відкликано)'],
          ['SVI `dual-active exclude` (`Vlan999`)', 'UP', 'UP (залишається маршрутизованим)'],
          ['Orphan-порт (типово)', 'UP', 'UP (ризик ізольованого blackhole!)'],
          ['Orphan-порт (`vpc orphan-port suspend`)', 'UP', 'SUSPENDED (запускає HA-перемикання)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зворотний трафік north-south втрачає 50% пакетів під час збою Peer-Link, попри те що Secondary призупинив усі свої порти-учасники vPC',
          causes: [
            'Інженер помилково додав виробничий користувацький VLAN `100` до `dual-active exclude interface-vlan 100`.',
            'Secondary продовжував оголошувати `10.100.0.0/24` в OSPF/BGP, не маючи жодного нижчого порту vPC чи шляху Peer-Link до хостів у VLAN 100.'
          ],
          resolution: [
            'Негайно видаліть усі користувацькі VLAN vPC із `dual-active exclude interface-vlan` (`no dual-active exclude interface-vlan 100`).',
            'Перевірте, що `show interface vlan 100` призупиняється на Secondary під час втрати Peer-Link, щоб Spine маршрутизували 100% трафіку VLAN 100 виключно через Primary.'
          ]
        },
        {
          symptom: 'Operational Secondary несподівано залишився активним замість призупинення vPC під час відмови Peer-Link',
          causes: [
            'Peer-Keepalive УЖЕ був мертвий (або маршрутизувався через сам Peer-Link!) до або під час відмови Peer-Link.',
            'Оскільки Peer-Keepalive не зміг підтвердити, що Primary живий, Secondary підвищився до Primary — створивши dual-active split-brain.'
          ],
          resolution: [
            'Негайно відновіть Peer-Link для усунення split-brain, потім перевірте `show vpc peer-keepalive` та фізичну проводку OOB.',
            'Перенесіть Peer-Keepalive в ізольований `vrf management` або виділений шлях `vrf VPC_PKL`, повністю відокремлений від Peer-Link.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит впливу відмови Peer-Link на vPC, SVI та orphan-порти',
        objectives: [
          'Спрогнозувати точні переходи станів портів і SVI на Primary та Secondary',
          'Визначити безпечних і небезпечних кандидатів для `dual-active exclude`'
        ],
        steps: [
          'Маючи Peer-1 (`Operational Primary`) і Peer-2 (`Operational Secondary`) з `Po21` (`vpc 21`, VLAN 100), SVI `Vlan100`, `Vlan999` (`dual-active exclude`, не-vPC) та `Eth1/20` (`vpc orphan-port suspend`), вимкніть `Po10`, поки Peer-Keepalive залишається UP.',
          'Заповніть точний стан після збою (`UP` проти `SUSPENDED`) для кожного обʼєкта на Peer-1 і Peer-2.',
          'Поясніть, чому залишення `Vlan100` у стані UP на Peer-2 ламає верхню маршрутизацію Spine-to-Host.'
        ]
      },
      interviewQA: [
        {
          q: 'Що саме відбувається на Operational Secondary, коли vPC Peer-Link падає, а Peer-Keepalive залишається UP?',
          a: 'B1-B2: Після `hold-timeout` Operational Secondary вимикає всі свої порти-учасники vPC, призупиняє свої SVI vPC і призупиняє інтерфейси `vpc orphan-port suspend`, тоді як Operational Primary продовжує пересилання. Деталі Senior: Вимкнення vPC на Secondary змушує весь dual-homed LACP-трафік перейти на Primary, а призупинення SVI на Secondary відкликає його connected/HSRP маршрути з OSPF/BGP, щоб верхні маршрутизатори Spine не створювали blackhole для зворотного трафіку через Secondary.'
        },
        {
          q: 'Чому NX-OS призупиняє SVI на Operational Secondary під час збою Peer-Link?',
          a: 'B1-B2: Тому що Secondary більше не має жодних нижчих портів vPC або Peer-Link для доставки пакетів хостам у цих VLAN. Деталі Senior: Якби Secondary залишив `interface Vlan100` у стані UP, його аплінки BGP/OSPF продовжували б оголошувати `10.100.0.0/24` як рівноцінний шлях зі Spine. Половина всього трафіку north-south прибувала б на Secondary і відкидалася, оскільки і `Po21`, і `Po10` вимкнені.'
        },
        {
          q: 'Коли безпечно налаштовувати `dual-active exclude interface-vlan`, а коли це спричиняє збій?',
          a: 'B1-B2: Це безпечно ЛИШЕ для не-vPC локальних/керувальних транзитних SVI й спричиняє blackholing при застосуванні до dual-homed користувацьких VLAN vPC. Деталі Senior: Використовуйте `dual-active exclude interface-vlan` суворо для SVI, чия досяжність не залежить від портів-учасників vPC або Peer-Link (наприклад, виділені локальні транзитні/OOB VLAN L3); ніколи не виключайте виробничі серверні/користувацькі VLAN vPC.'
        },
        {
          q: 'Який комутатор виграє та продовжує пересилання під час відмови лише Peer-Link, якщо `N9K-1` (`role priority 100`) зараз перебуває у стані `primary, operational secondary`?',
          a: 'B1-B2: `N9K-2` (`secondary, operational primary`) продовжує пересилання, тоді як `N9K-1` призупиняє свої порти vPC та SVI! Деталі Senior: NX-OS оцінює **операційну** роль (`operational primary` проти `operational secondary`), а не налаштований `role priority`, під час призупинення через Peer-Link — ще одна критична причина перевіряти `show vpc role` перед відключенням волокон Peer-Link.'
        }
      ]
    },
    {
      title: 'Zachowanie przy awarii Peer-Link: zawieszenie Secondary, `dual-active exclude` i promień rażenia portów orphan',
      designBrief:
        'Prześledź dokładne działania maszyny stanów NX-OS, gdy vPC Peer-Link ulega awarii przy działającym Peer-Keepalive: zawieszenie portów vPC na Operational Secondary, zawieszenie SVI vs `dual-active exclude interface-vlan` oraz izolacja portów orphan.',
      overview:
        '**Przeznaczenie i architektura:** Gdy wszyscy fizyczni członkowie **vPC Peer-Link** ulegną awarii, podczas gdy **Peer-Keepalive** pozostaje osiągalny swoją ścieżką out-of-band, oba przełączniki natychmiast potwierdzają, że drugie chassis nadal żyje — co oznacza, że wybuchłby groźny split-brain, gdyby oba nadal przekazywały ruch na współdzielonych dual-homed vPC i SVI. Po krótkim sprawdzeniu `hold-timeout` (domyślnie `3` sekundy) **Operational Primary** utrzymuje wszystkie swoje porty vPC i SVI aktywne, podczas gdy **Operational Secondary** deterministycznie **wyłącza wszystkie Port-Channele członkowskie vPC**, **wyłącza swoje interfejsy SVI Layer 3** (chyba że wyłączono je przez `dual-active exclude interface-vlan`) oraz zawiesza wszelkie porty skonfigurowane z `vpc orphan-port suspend`.',
      keyConcepts: [
        {
          term: 'Mechanika zawieszania vPC i SVI na Operational Secondary',
          detail:
            'Po utracie Peer-Link przy zdrowym Peer-Keepalive Operational Secondary wyłącza każdy Port-Channel `vpc <id>`, dzięki czemu dolne przełączniki/serwery LACP natychmiast kierują cały ruch na Operational Primary. Secondary przełącza także swoje SVI (`interface Vlan<N>`) w stan `down` (dual-active suspended), aby górne routery OSPF/BGP/Spine wycofały trasy podsieci Secondary — zapobiegając kierowaniu ruchu north-south na przełącznik, który nie ma ścieżki do hostów przez Peer-Link.'
        },
        {
          term: 'Zależności: niuans `dual-active exclude interface-vlan`',
          detail:
            'Co jeśli SVI (`Vlan999`) działa w **niebędącym vPC** routowanym VLAN-ie tranzytowym lub wyłącznie lokalnym na Secondary, który MUSI pozostać UP nawet po awarii Peer-Link (np. SVI zarządzania OOB/in-band lub dedykowany VLAN peerowania non-vPC)? Skonfiguruj `dual-active exclude interface-vlan <list>` wewnątrz `vpc domain <id>` na obu peerach, aby Secondary pozostawił UP wyłącznie te wyłączone SVI podczas zawieszenia Peer-Link, jednocześnie wyłączając wszystkie SVI skierowane ku vPC!'
        },
        {
          term: 'Promień rażenia portów orphan i ryzyka operacyjne',
          detail:
            'Każdy single-homed port orphan podłączony WYŁĄCZNIE do Operational Secondary w VLAN-ie vPC traci łączność z Primary i z hostami dual-homed w chwili upadku Peer-Link. Bez `vpc orphan-port suspend` port ten pozostaje fizycznie UP i tworzy czarną dziurę dla ruchu; z `vpc orphan-port suspend` Secondary wymusza wyłączenie portu, aby serwery/firewalle HA przełączyły się na Primary.'
        }
      ],
      architectureDetails: [
        {
          title: 'Konfiguracja, weryfikacja i przekazywanie pakietów',
          detail:
            'Proaktywnie weryfikuj polityki `dual-active exclude interface-vlan` i rozmieszczenie `vpc orphan-port suspend`. Podczas trwającej awarii Peer-Link Operational Primary przekazuje 100% ruchu dual-homed vPC lokalnie; na Operational Secondary `show vpc brief` raportuje `Peer-link status: down`, `Peer-keepalive status: peer is alive` oraz porty vPC w stanie `down (suspended due to peer-link down)`.'
        },
        {
          title: 'Sekwencja odzyskiwania po przywróceniu Peer-Link',
          detail:
            'Gdy odzyska sprawność co najmniej jedno fizyczne łącze Peer-Link, CFSoE odtwarza sąsiedztwo (`Peer adjacency formed ok`), przeprowadza walidację parametrów spójności, uruchamia `delay restore` / `delay restore interface-vlan`, jeśli są skonfigurowane (uwaga: `delay restore` działa typowo przy restarcie peera, natomiast przywrócenie Peer-Link resynchronizuje spójność i płynnie podnosi vPC/SVI Secondary), oraz odblokowuje porty vPC Secondary i porty `orphan-port suspend`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie umieszczaj produkcyjnych **użytkowych SVI VLAN-ów vPC** w `dual-active exclude interface-vlan`! Jeśli wyłączysz SVI użytkowego VLAN-u vPC (`Vlan100`) na Secondary, Secondary nadal będzie ogłaszał `10.100.0.0/24` w górę do Spine, mimo że jego dolne porty `Po21` są zawieszone, a Peer-Link leży — powodując blackholing 50% powrotnego ruchu north-south!'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: przed edycją list `dual-active exclude interface-vlan` zapisz `show vpc brief` i `show ip route summary` na obu przełącznikach oraz `checkpoint pre-da-exclude`. Jeśli wykluczenie SVI wywoła asymetryczne odrzucenia routingu podczas testu Peer-Link, natychmiast usuń je poleceniem `no dual-active exclude interface-vlan <id>` na obu peerach (lub `rollback running-config checkpoint pre-da-exclude`).'
        }
      ],
      cliTitles: [
        'Bezpieczna konfiguracja `dual-active exclude interface-vlan` dla tranzytowych SVI non-vPC (Simulated evidence)',
        'Inspekcja stanu zawieszenia Secondary podczas symulowanej utraty Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na Operational Secondary, gdy `Po10` spada przy działającym `Peer-Keepalive` (`peer is alive`), `show vpc brief` pokazuje zawieszone porty vPC, SVI `Vlan100` zawieszony (wycofujący trasę w górę), podczas gdy wyłączony non-vPC `Vlan999` pozostaje `up/up`, a Operational Primary obsługuje cały ruch dual-homed.',
      comparisonTable: {
        title: 'Stan portów i SVI podczas awarii Peer-Link (zdrowy Peer-Keepalive)',
        headers: ['Interfejs / Obiekt', 'Operational Primary', 'Operational Secondary'],
        rows: [
          ['Porty członkowskie `vpc <id>`', 'UP (100% przekazywania dual-homed)', 'SUSPENDED (`down` przez vPC)'],
          ['SVI użytkowych VLAN-ów vPC (`Vlan100`)', 'UP / Aktywne przekazywanie', 'SUSPENDED (trasa wycofana)'],
          ['SVI `dual-active exclude` (`Vlan999`)', 'UP', 'UP (pozostaje routowany)'],
          ['Port Orphan (domyślnie)', 'UP', 'UP (ryzyko izolowanej czarnej dziury!)'],
          ['Port Orphan (`vpc orphan-port suspend`)', 'UP', 'SUSPENDED (wywołuje przełączenie HA)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Powrotny ruch north-south gubi 50% pakietów podczas awarii Peer-Link, mimo że Secondary zawiesił wszystkie swoje porty członkowskie vPC',
          causes: [
            'Inżynier omyłkowo dodał produkcyjny użytkowy VLAN `100` do `dual-active exclude interface-vlan 100`.',
            'Secondary nadal rozgłaszał `10.100.0.0/24` w OSPF/BGP mimo braku jakichkolwiek dolnych portów vPC lub ścieżki Peer-Link do hostów w VLAN 100.'
          ],
          resolution: [
            'Natychmiast usuń wszystkie użytkowe VLAN-y vPC z `dual-active exclude interface-vlan` (`no dual-active exclude interface-vlan 100`).',
            'Zweryfikuj, czy `show interface vlan 100` zawiesza się na Secondary podczas utraty Peer-Link, aby Spine routowały 100% ruchu VLAN 100 wyłącznie przez Primary.'
          ]
        },
        {
          symptom: 'Operational Secondary nieoczekiwanie pozostał aktywny zamiast zawiesić vPC po awarii Peer-Link',
          causes: [
            'Peer-Keepalive był JUŻ martwy (lub routowany przez sam Peer-Link!) przed/w trakcie awarii Peer-Link.',
            'Ponieważ Peer-Keepalive nie potwierdził, że Primary żyje, Secondary awansował na Primary — tworząc dual-active split-brain.'
          ],
          resolution: [
            'Natychmiast przywróć Peer-Link, aby zakończyć split-brain, następnie sprawdź `show vpc peer-keepalive` i fizyczne okablowanie OOB.',
            'Przenieś Peer-Keepalive na odizolowany `vrf management` lub dedykowaną ścieżkę `vrf VPC_PKL` całkowicie oddzieloną od Peer-Link.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Audyt wpływu awarii Peer-Link na vPC, SVI i porty orphan',
        objectives: [
          'Przewidzieć dokładne przejścia stanów portów i SVI na Primary oraz Secondary',
          'Wskazać bezpiecznych vs niebezpiecznych kandydatów do `dual-active exclude`'
        ],
        steps: [
          'Mając Peer-1 (`Operational Primary`) i Peer-2 (`Operational Secondary`) z `Po21` (`vpc 21`, VLAN 100), SVI `Vlan100`, `Vlan999` (`dual-active exclude`, non-vPC) oraz `Eth1/20` (`vpc orphan-port suspend`), wyłącz `Po10`, gdy Peer-Keepalive pozostaje UP.',
          'Wpisz dokładny stan po awarii (`UP` vs `SUSPENDED`) dla każdego obiektu na Peer-1 i Peer-2.',
          'Wyjaśnij, dlaczego pozostawienie `Vlan100` w stanie UP na Peer-2 psuje górny routing Spine-do-Hosta.'
        ]
      },
      interviewQA: [
        {
          q: 'Co dokładnie dzieje się na Operational Secondary, gdy vPC Peer-Link spada, podczas gdy Peer-Keepalive pozostaje UP?',
          a: 'B1-B2: Po `hold-timeout` Operational Secondary wyłącza wszystkie swoje porty członkowskie vPC, zawiesza swoje SVI vPC oraz zawiesza interfejsy `vpc orphan-port suspend`, podczas gdy Operational Primary kontynuuje przekazywanie. Szczegóły Senior: Wyłączenie vPC na Secondary zmusza cały ruch dual-homed LACP do przejścia na Primary, a zawieszenie SVI na Secondary wycofuje jego trasy connected/HSRP z OSPF/BGP, aby górne routery Spine nie kierowały ruchu powrotnego w czarną dziurę przez Secondary.'
        },
        {
          q: 'Dlaczego NX-OS zawiesza SVI na Operational Secondary podczas awarii Peer-Link?',
          a: 'B1-B2: Ponieważ Secondary nie ma już żadnych dolnych portów vPC ani Peer-Link do dostarczania pakietów do hostów w tych VLAN-ach. Szczegóły Senior: Gdyby Secondary pozostawił `interface Vlan100` w stanie UP, jego uplinki BGP/OSPF nadal ogłaszałyby `10.100.0.0/24` jako równorzędną ścieżkę ze Spine. Połowa całego ruchu north-south trafiałaby na Secondary i była odrzucana, ponieważ zarówno `Po21`, jak i `Po10` są wyłączone.'
        },
        {
          q: 'Kiedy bezpiecznie jest skonfigurować `dual-active exclude interface-vlan`, a kiedy powoduje to awarię?',
          a: 'B1-B2: Jest to bezpieczne WYŁĄCZNIE dla lokalnych/zarządczych tranzytowych SVI non-vPC, a powoduje blackholing przy zastosowaniu do dual-homed użytkowych VLAN-ów vPC. Szczegóły Senior: Stosuj `dual-active exclude interface-vlan` wyłącznie dla SVI, których osiągalność nie zależy od portów członkowskich vPC ani Peer-Link (np. dedykowane lokalne VLAN-y tranzytowe/OOB L3); nigdy nie wyłączaj produkcyjnych serwerowych/użytkowych VLAN-ów vPC.'
        },
        {
          q: 'Który przełącznik wygrywa i dalej przekazuje ruch podczas awarii samego Peer-Link, jeśli `N9K-1` (`role priority 100`) ma obecnie status `primary, operational secondary`?',
          a: 'B1-B2: `N9K-2` (`secondary, operational primary`) nadal przekazuje ruch, natomiast `N9K-1` zawiesza swoje porty vPC i SVI! Szczegóły Senior: NX-OS ocenia rolę **operacyjną** (`operational primary` vs `operational secondary`), nigdy skonfigurowany `role priority`, przy wykonywaniu zawieszenia z powodu Peer-Link — to kolejny kluczowy powód, by sprawdzić `show vpc role` przed wypięciem włókien Peer-Link.'
        }
      ]
    }
  );

  // =========================================================================
  // 21. nx5d2a-vpc-peer-keepalive-failure
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-peer-keepalive-failure',
    {
      title: 'Поведінка при відмові Peer-Keepalive: нульовий миттєвий простій і чому порядок відмов має значення',
      designBrief:
        'Проаналізуйте, що відбувається, коли vPC Peer-Keepalive відмовляє за активного Peer-Link: нульовий миттєвий вплив на data plane, приховане зняття захисту від split-brain, сповіщення моніторингу та критичність послідовності відмов для виживання домену.',
      overview:
        '**Призначення й архітектура:** Оскільки **vPC Peer-Keepalive** не несе жодного користувацького трафіку і жодного стану CFSoE, втрата лінка Peer-Keepalive (таймаут UDP 3200 через `5` секунд), **поки vPC Peer-Link залишається UP**, спричиняє **нульове миттєве переривання пересилання**. Обидва — Operational Primary і Operational Secondary — продовжують штатно комутувати й маршрутизувати 100% виробничого трафіку через здоровий Peer-Link та активні гілки vPC. Проте домен тепер працює **без арбітражу split-brain** («наосліп»): якщо Peer-Link відмовить *після* того, як Peer-Keepalive уже вмер, жоден комутатор не зможе виявити виживання партнера, що спричинить повний dual-active split-brain.',
      keyConcepts: [
        {
          term: 'Чому Peer-Link UP захищає роботу під час втрати Keepalive',
          detail:
            'Доки hello-повідомлення CFSoE продовжують надходити через `vpc peer-link`, обидва комутатори з певністю знають, що peer живий і синхронізований. Отже, сама лише втрата Peer-Keepalive викликає тільки syslog/SNMP-сповіщення (`%VPC-2-PEER_KEEPALIVE_RECV_FAIL` / `peer is not reachable`) без призупинення портів vPC та без зміни ролей.'
        },
        {
          term: 'Чому послідовність відмов має критичне значення',
          detail:
            'Розглянемо два точні порядки відмов: **(A) Спершу відмовляє Peer-Link, а згодом відмовляє Peer-Keepalive**: Peer-Keepalive був живий у момент падіння Peer-Link, тому Secondary УЖЕ чисто призупинив свої vPC та SVI — однак якщо Keepalive згодом також пропадає за вимкненого Peer-Link і ввімкненого `auto-recovery`, після спливу таймера Secondary може розцінити подвійну втрату як смерть Primary і відновити vPC! **(B) Спершу відмовляє Peer-Keepalive, а потім відмовляє Peer-Link**: обидва комутатори не мають жодного heartbeat у момент падіння Peer-Link, тому Secondary **негайно вважає, що Primary помер**, і залишається активним як Operational Primary — миттєвий **Dual-Active Split-Brain**!'
        },
        {
          term: 'Операційні ризики та тиха сліпота',
          detail:
            'Оскільки мертвий Peer-Keepalive не викликає видимого користувачам збою в перший день, команди без syslog/gNMI-алертингу на `vPC keep-alive status != peer is alive` часто місяцями працюють із мертвим кабелем `mgmt0` або зламаним правилом OOB-firewall — виявляючи це катастрофічно лише під час пізнішого обслуговування Peer-Link чи відмови оптики.'
        }
      ],
      architectureDetails: [
        {
          title: 'Верифікація, алертинг і перевірки здоровʼя',
          detail:
            'Безперервно відстежуйте `show vpc peer-keepalive` і syslog `%VPC-2-PEER_KEEPALIVE_*` через телеметрію Syslog/SNMP/gNMI. Завжди включайте `show vpc peer-keepalive` (`peer is alive`, `Send: Success`, `Receive: Success`) як **жорсткий Go/No-Go gate** перед будь-яким втручанням у волокна Peer-Link або запуском оновлення NX-OS.'
        },
        {
          title: 'Нюанс порядку відмов (взаємодія з `auto-recovery`)',
          detail:
            'Ретельно розрізняйте порядки відмов: (1) **Спершу Keepalive down -> далі Peer-Link down**: миттєвий dual-active split-brain, оскільки Secondary не отримує keepalive протягом `hold-timeout` і вважає, що Primary впав. (2) **Спершу Peer-Link down (Keepalive UP) -> Secondary чисто призупиняється**; проте якщо увімкнено `auto-recovery` (`типово 240s`) і Keepalive *також* відмовляє згодом довше ніж на 240s, Secondary може інтерпретувати подвійну втрату як загибель Primary і знову підняти vPC — саме тому відновлення зламаного Peer-Keepalive є інцидентом **Urgent P2**, навіть коли трафік виглядає нормально!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не виконуйте очищення оптики Peer-Link, зміну розміру port-channel або обслуговування шасі, доки `show vpc peer-keepalive` показує `peer is not reachable` — це свідомо веде прямо в сценарій Order B (`Keepalive down -> Peer-Link down`) dual-active split-brain.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо міграція або патчінг OOB-комутатора керування порушують Peer-Keepalive (`peer is not reachable` за активного Peer-Link), негайно зупиніть усі зміни Peer-Link або фабрики; відкотіть зміну OOB ACL/VLAN/порту або прокладіть тимчасовий прямий патч-корд `mgmt0`-до-`mgmt0` / виділений лінк `vrf VPC_PKL` між двома комутаторами Nexus, щоб відновити `peer is alive` без впливу на пересилання в data plane.'
        }
      ],
      cliTitles: [
        'Передсервісна перевірка Go/No-Go для здоровʼя Peer-Keepalive (Simulated evidence)',
        'Аварійне тимчасове відновлення Keepalive через виділений VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): поки Peer-Link залишається `up`, втрата Peer-Keepalive фіксує `%VPC-2-PEER_KEEPALIVE_RECV_FAIL` у `show logging logfile` і позначає `vPC keep-alive status : peer is not reachable` без відкидання жодного активного порту-учасника vPC; відновлення OOB UDP 3200 або перемикання на `vrf VPC_KEEPALIVE` безшовно повертає `peer is alive`.',
      troubleshooting: [
        {
          symptom: 'Syslog звітує `PEER_KEEPALIVE_RECV_FAIL` після зміни в мережі керування OOB, але сервери не повідомляють про жодні втрати пакетів',
          causes: [
            'ACL на OOB-комутаторі, зміна VLAN або втрата лінка `mgmt0` заблокували `UDP 3200`, поки Peer-Link `Po10` залишався UP.',
            'vPC продовжує штатно пересилати через `Po10`, приховуючи тиху вразливість до split-brain.'
          ],
          resolution: [
            'Трактуйте це як терміновий ризик P2: негайно заморозьте будь-які роботи на Peer-Link / оновлення.',
            'Відновіть двонапрямну досяжність `mgmt0` та UDP 3200, переконавшись, що `show vpc peer-keepalive` повертає `peer is alive`.'
          ]
        },
        {
          symptom: 'Домен увійшов у split-brain під час планового обслуговування волокон Peer-Link, попри те що сам Peer-Link до того виглядав здоровим',
          causes: [
            'Peer-Keepalive був непомітно мертвим тижнями до вікна обслуговування, і ніхто не перевірив `show vpc peer-keepalive` перед відключенням Peer-Link.',
            'Порядок відмови був: спершу Keepalive-down, потім Peer-Link-down.'
          ],
          resolution: [
            'Запровадьте автоматичний алертинг на `vPC keep-alive status` і додайте `show vpc peer-keepalive` до кожного передпольотного чек-листа Change Advisory Board (CAB).',
            'Знову підключіть Peer-Link для згортання split-brain, потім полагодьте Peer-Keepalive.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симуляція порядку відмов — втрата Keepalive проти втрати Peer-Link',
        objectives: [
          'Перевірити нульовий простій data plane під час ізольованої відмови Keepalive',
          'Простежити, чому порядок відмов визначає split-brain проти безпечного призупинення Secondary'
        ],
        steps: [
          'Простежте стани портів на Peer-1 і Peer-2, якщо інженер відключає `mgmt0` (`vrf management`), поки `Po10` залишається UP.',
          'Далі припустіть, що `Po10` відключають через 10 хвилин, поки `mgmt0` досі відʼєднаний: поясніть, що робить Operational Secondary після завершення `hold-timeout` (`3s`).',
          'Протиставте це відключенню `Po10` СПЕРШУ за активного `mgmt0` і складіть передсервісний чек-лист Go/No-Go.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи втрачає пара vPC користувацький трафік одразу, якщо лінк Peer-Keepalive падає, поки Peer-Link залишається UP?',
          a: 'B1-B2: Ні — увесь трафік даних продовжує пересилатися штатно, оскільки Peer-Link досі піднятий і синхронізований. Деталі Senior: Peer-Keepalive не передає трафіку даних або CFSoE; його відмова лише прибирає арбітраж split-brain. Проте це залишає домен уразливим до split-brain у разі наступної відмови Peer-Link, тому це слід розглядати як пріоритетне сповіщення моніторингу й усувати до будь-якого обслуговування Peer-Link чи шасі.'
        },
        {
          q: 'Чому точний порядок відмови Peer-Keepalive проти Peer-Link настільки важливий у Nexus vPC?',
          a: 'B1-B2: Якщо Peer-Keepalive помирає ПЕРШИМ, а Peer-Link помирає ДРУГИМ, обидва комутатори залишаються активними і спричиняють dual-active split-brain. Деталі Senior: Коли Peer-Link падає першим за живого Keepalive, Secondary бачить, що Primary живий, і безпечно призупиняє свої vPC та SVI. Коли першим падає Keepalive, Secondary не бачить жодного heartbeat у момент падіння Peer-Link — вважаючи, що Primary впав, і залишаючи всі свої порти активними одночасно з Primary.'
        },
        {
          q: 'Якщо Peer-Link відмовляє першим (Secondary чисто призупиняється, бо Keepalive UP), а ПОТІМ через 5 хвилин падає ще й Keepalive за увімкненого `auto-recovery` (`240s`), що станеться?',
          a: 'B1-B2: Після спливу таймера `auto-recovery` без Keepalive та Peer-Link Secondary може припустити, що Primary помер, і знову активувати свої vPC — створюючи відкладений split-brain, якщо Primary насправді досі працює! Деталі Senior: Саме через цю взаємодію зламаний Peer-Keepalive потрібно завжди лагодити терміново і прокладати Keepalive фізично відокремленими від Peer-Link шляхами.'
        },
        {
          q: 'Яка одна команда має бути обовʼязковою точкою контролю Go/No-Go перед відключенням будь-якого волокна Peer-Link або перезавантаженням комутатора vPC?',
          a: 'B1-B2: `show vpc peer-keepalive` (перевірка `peer is alive` зі статусами `Send` і `Receive`, що обидва `Success`). Деталі Senior: Виконання `show vpc peer-keepalive` разом із `show vpc brief` і `show vpc role` гарантує, що ви знаєте і який комутатор є Operational Primary, і що захист від split-brain активно функціонує перед зміною фізичних лінків.'
        }
      ]
    },
    {
      title: 'Zachowanie przy awarii Peer-Keepalive: brak natychmiastowej przerwy i znaczenie kolejności awarii',
      designBrief:
        'Przeanalizuj, co się dzieje, gdy vPC Peer-Keepalive zawodzi przy działającym Peer-Link: zerowy natychmiastowy wpływ na data plane, ukryte uzbrojenie na split-brain, alerty monitoringu oraz dlaczego kolejność kolejnych awarii decyduje o przetrwaniu domeny.',
      overview:
        '**Przeznaczenie i architektura:** Ponieważ **vPC Peer-Keepalive** nie przenosi żadnego ruchu użytkowników ani stanu CFSoE, utrata łącza Peer-Keepalive (timeout UDP 3200 po `5` sekundach), **podczas gdy vPC Peer-Link pozostaje UP**, powoduje **zerową natychmiastową przerwę w przekazywaniu**. Zarówno Operational Primary, jak i Operational Secondary kontynuują normalne przełączanie i routowanie 100% ruchu produkcyjnego przez zdrowy Peer-Link i aktywne gałęzie vPC. Domena działa jednak teraz **bez arbitrażu split-brain** („lot na ślepo”): jeśli Peer-Link padnie *po tym*, jak Peer-Keepalive już umarł, żaden przełącznik nie wykryje przeżycia partnera, co wywoła pełny dual-active split-brain.',
      keyConcepts: [
        {
          term: 'Dlaczego Peer-Link UP chroni operacje podczas utraty Keepalive',
          detail:
            'Dopóki komunikaty hello CFSoE napływają przez `vpc peer-link`, oba przełączniki mają pewność, że peer żyje i jest zsynchronizowany. Dlatego sama utrata Peer-Keepalive wywołuje wyłącznie alerty syslog/SNMP (`%VPC-2-PEER_KEEPALIVE_RECV_FAIL` / `peer is not reachable`) bez zawieszania portów vPC i bez zmiany ról.'
        },
        {
          term: 'Dlaczego sekwencyjna kolejność awarii ma krytyczne znaczenie',
          detail:
            'Rozważ dwie dokładne kolejności awarii: **(A) Peer-Link pada PIERWSZY, a Peer-Keepalive pada później**: Peer-Keepalive żył w chwili upadku Peer-Link, więc Secondary JUŻ czysto zawiesił swoje vPC i SVI — jeśli jednak Keepalive również padnie później przy wyłączonym Peer-Link i włączonym `auto-recovery`, po wygaśnięciu timera Secondary może zinterpretować podwójną utratę jako śmierć Primary i reaktywować vPC! **(B) Peer-Keepalive pada PIERWSZY, a Peer-Link pada później**: oba przełączniki nie mają żadnego heartbeat w momencie upadku Peer-Link, więc Secondary **natychmiast zakłada, że Primary umarł**, i pozostaje aktywny jako Operational Primary — natychmiastowy **Dual-Active Split-Brain**!'
        },
        {
          term: 'Ryzyka operacyjne i cicha ślepota',
          detail:
            'Ponieważ martwy Peer-Keepalive nie powoduje widocznej dla użytkowników awarii pierwszego dnia, zespoły bez alertowania syslog/gNMI na `vPC keep-alive status != peer is alive` często działają przez *miesiące* z uszkodzonym kablem `mgmt0` lub regułą firewalla OOB — odkrywając to katastrofalnie dopiero podczas późniejszego serwisu Peer-Link lub awarii optyki.'
        }
      ],
      architectureDetails: [
        {
          title: 'Weryfikacja, alertowanie i kontrole kondycji',
          detail:
            'Monitoruj `show vpc peer-keepalive` oraz syslog `%VPC-2-PEER_KEEPALIVE_*` w sposób ciągły poprzez telemetrię Syslog/SNMP/gNMI. Zawsze traktuj `show vpc peer-keepalive` (`peer is alive`, `Send: Success`, `Receive: Success`) jako **twardą bramkę Go/No-Go** przed dotknięciem jakiegokolwiek włókna Peer-Link lub rozpoczęciem aktualizacji NX-OS.'
        },
        {
          title: 'Niuans kolejności awarii (interakcja z `auto-recovery`)',
          detail:
            'Starannie rozróżniaj kolejności awarii: (1) **Najpierw Keepalive down -> potem Peer-Link down**: natychmiastowy dual-active split-brain, ponieważ Secondary nie odbiera keepalive podczas `hold-timeout` i zakłada awarię Primary. (2) **Najpierw Peer-Link down (Keepalive UP) -> Secondary zawiesza się czysto**; jeśli jednak włączone jest `auto-recovery` (`domyślnie 240s`) i Keepalive *również* zawiedzie później na >240s, Secondary może zinterpretować podwójną utratę jako śmierć Primary i podnieść vPC z powrotem — dlatego naprawa zepsutego Peer-Keepalive jest incydentem **Urgent P2**, nawet gdy ruch wygląda dobrze!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie wykonuj czyszczenia optyki Peer-Link, zmiany rozmiaru port-channel ani prac na chassis, gdy `show vpc peer-keepalive` wskazuje `peer is not reachable` — takie działanie celowo wprowadza sieć w scenariusz Order B (`Keepalive down -> Peer-Link down`) dual-active split-brain.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: jeśli migracja lub łatanie przełącznika zarządzającego OOB zepsuje Peer-Keepalive (`peer is not reachable` przy działającym Peer-Link), natychmiast wstrzymaj wszystkie zmiany Peer-Link lub fabricu; wycofaj zmianę OOB ACL/VLAN/portu lub zepnij tymczasowy bezpośredni kabel `mgmt0`-do-`mgmt0` / dedykowane łącze `vrf VPC_PKL` między dwoma przełącznikami Nexus, aby przywrócić `peer is alive` bez wpływu na przekazywanie w data plane.'
        }
      ],
      cliTitles: [
        'Przedserwisowa bramka Go/No-Go dla kondycji Peer-Keepalive (Simulated evidence)',
        'Awaryjne tymczasowe przywrócenie Keepalive przez dedykowany VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): podczas gdy Peer-Link pozostaje `up`, utrata Peer-Keepalive zapisuje `%VPC-2-PEER_KEEPALIVE_RECV_FAIL` w `show logging logfile` i oznacza `vPC keep-alive status : peer is not reachable` bez zrzucania żadnych aktywnych portów członkowskich vPC; przywrócenie OOB UDP 3200 lub przełączenie na `vrf VPC_KEEPALIVE` płynnie przywraca `peer is alive`.',
      troubleshooting: [
        {
          symptom: 'Syslog zgłasza `PEER_KEEPALIVE_RECV_FAIL` po zmianie w sieci zarządzania OOB, jednak serwery nie notują żadnej utraty pakietów',
          causes: [
            'ACL na przełączniku OOB, zmiana VLAN-u lub utrata łącza `mgmt0` zablokowały `UDP 3200`, gdy Peer-Link `Po10` pozostał UP.',
            'vPC nadal przekazuje normalnie przez `Po10`, ukrywając ciche narażenie na split-brain.'
          ],
          resolution: [
            'Traktuj jako pilne ryzyko P2: natychmiast wstrzymaj wszelkie prace na Peer-Link / aktualizacje.',
            'Przywróć dwukierunkową osiągalność `mgmt0` i UDP 3200, potwierdzając, że `show vpc peer-keepalive` zwraca `peer is alive`.'
          ]
        },
        {
          symptom: 'Domena weszła w split-brain podczas planowego serwisu włókien Peer-Link, mimo że Peer-Link wyglądał wcześniej zdrowo',
          causes: [
            'Peer-Keepalive był po cichu martwy od tygodni przed oknem serwisowym i nikt nie sprawdził `show vpc peer-keepalive` przed wypięciem Peer-Link.',
            'Kolejność awarii była następująca: najpierw Keepalive-down, potem Peer-Link-down.'
          ],
          resolution: [
            'Wdróż automatyczne alertowanie na `vPC keep-alive status` i dodaj `show vpc peer-keepalive` do każdej listy kontrolnej Change Advisory Board (CAB).',
            'Ponownie podłącz Peer-Link, aby zwinąć split-brain, a następnie napraw Peer-Keepalive.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Symulacja kolejności awarii — utrata Keepalive vs utrata Peer-Link',
        objectives: [
          'Zweryfikować zerową przerwę data plane podczas izolowanej awarii Keepalive',
          'Prześledzić, dlaczego kolejność awarii decyduje o split-brain vs bezpiecznym zawieszeniu Secondary'
        ],
        steps: [
          'Prześledź stany portów na Peer-1 i Peer-2, jeśli inżynier odłączy `mgmt0` (`vrf management`), gdy `Po10` pozostaje UP.',
          'Następnie załóż, że `Po10` zostaje odłączony 10 minut później, gdy `mgmt0` jest nadal rozłączony: wyjaśnij, co robi Operational Secondary po wygaśnięciu `hold-timeout` (`3s`).',
          'Zestaw to z odłączeniem `Po10` NAJPIERW przy działającym `mgmt0` i napisz przedserwisową listę kontrolną Go/No-Go.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy para vPC natychmiast traci ruch użytkowników, jeśli łącze Peer-Keepalive padnie przy działającym Peer-Link?',
          a: 'B1-B2: Nie — cały ruch danych nadal przekazywany jest normalnie, ponieważ Peer-Link wciąż działa i jest zsynchronizowany. Szczegóły Senior: Peer-Keepalive nie przenosi ruchu danych ani CFSoE; jego awaria usuwa jedynie arbitraż split-brain. Pozostawia jednak domenę uzbrojoną na split-brain przy kolejnej awarii Peer-Link, dlatego musi być traktowana jako alert monitoringu o wysokim priorytecie i naprawiona przed jakimkolwiek serwisem Peer-Link lub chassis.'
        },
        {
          q: 'Dlaczego dokładna kolejność awarii Peer-Keepalive vs Peer-Link ma aż tak duże znaczenie w Nexus vPC?',
          a: 'B1-B2: Jeśli Peer-Keepalive umiera PIERWSZY, a Peer-Link umiera DRUGI, oba przełączniki pozostają aktywne i wywołują dual-active split-brain. Szczegóły Senior: Gdy Peer-Link spada pierwszy przy żywym Keepalive, Secondary widzi, że Primary żyje, i bezpiecznie zawiesza swoje vPC oraz SVI. Gdy pierwszy spada Keepalive, Secondary nie widzi żadnego heartbeat przy upadku Peer-Link — zakładając awarię Primary i utrzymując wszystkie swoje porty aktywne równocześnie z Primary.'
        },
        {
          q: 'Jeśli Peer-Link zawiedzie pierwszy (Secondary zawiesza się czysto, bo Keepalive jest UP), a NASTĘPNIE 5 minut później padnie też Keepalive przy włączonym `auto-recovery` (`240s`), co się stanie?',
          a: 'B1-B2: Po wygaśnięciu timera `auto-recovery` bez Keepalive i Peer-Link Secondary może założyć śmierć Primary i reaktywować swoje vPC — tworząc opóźniony split-brain, jeśli Primary w rzeczywistości nadal działa! Szczegóły Senior: Ta interakcja jest powodem, dla którego zepsuty Peer-Keepalive musi być zawsze naprawiany pilnie i dlaczego Keepalive powinien korzystać ze ścieżek fizycznie rozłącznych z Peer-Link.'
        },
        {
          q: 'Jakie jedno polecenie powinno stanowić obowiązkową bramkę Go/No-Go przed wypięciem jakiegokolwiek włókna Peer-Link lub restartem przełącznika vPC?',
          a: 'B1-B2: `show vpc peer-keepalive` (sprawdzenie `peer is alive` oraz czy `Send` i `Receive` mają oba `Success`). Szczegóły Senior: Uruchomienie `show vpc peer-keepalive` obok `show vpc brief` i `show vpc role` daje pewność zarówno co do tego, który przełącznik jest Operational Primary, jak i że ochrona przed split-brain aktywnie działa przed zmianą łączy fizycznych.'
        }
      ]
    }
  );

  // =========================================================================
  // 22. nx5d2a-vpc-dual-active-split-brain
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-dual-active-split-brain',
    {
      title: 'Стани Dual-Active та Split-Brain: послідовність відмови, дублікати IP/MAC і відновлення',
      designBrief:
        'Діагностуйте стани vPC Dual-Active (Split-Brain), спричинені відмовою Peer-Keepalive-потім-Peer-Link або хибною маршрутизацією Keepalive, простежуючи симптоми HSRP/SVI/L2 і детерміноване відновлення.',
      overview:
        '**Призначення й архітектура:** Стан **vPC Dual-Active (Split-Brain)** виникає тоді, коли Peer-1 і Peer-2 втрачають звʼязок Peer-Link **та** Peer-Keepalive одночасно (найчастіше коли Peer-Keepalive відмовив раніше або був помилково змаршрутизований поверх Peer-Link, а потім падає Peer-Link). Оскільки жоден комутатор не чує keepalive UDP 3200 від партнера, **обидва комутатори проголошують себе Operational Primary** одночасно (`Dual Active Detection Status : 1` або подвійний `operational primary` на обох шасі). Обидва продовжують пересилати на всіх портах-учасниках `vpc <id>`, обидва запускають незалежні маршрутизатори HSRP Active з дубльованими віртуальними IP/MAC (`0000.0c9f.f0XX`), а навчання MAC/ARP повністю розходиться між розділеними островами.',
      keyConcepts: [
        {
          term: 'Коренева послідовність запуску: Keepalive-потім-Peer-Link проти спільної точки відмови',
          detail:
            'Split-brain виникає щоразу, коли падає Peer-Link І Peer-Keepalive уже не працює (або вмирає в межах `hold-timeout`, бо проходив через Peer-Link!). Зверніть увагу, що **обидва** комутатори зберігають однаковий `vPC system-mac` (`00:23:04:ee:be:<id>`) на нижчих портах LACP, тож нижчі сервери продовжують хешувати потоки на обидва комутатори, хоча Peer-1 і Peer-2 більше не можуть досягти одне одного через Peer-Link!'
        },
        {
          term: 'Симптоми катастрофи в пересиланні пакетів та control plane',
          detail:
            'Під час split-brain: (1) **HSRP/VRRP переходить у Dual-Active** (`Active/Active` без обміну peer hello, випромінюючи ідентичні віртуальні MAC на обох островах); (2) **Orphan-порти**, підключені до Peer-1, не можуть досягти orphan-портів на Peer-2 (`Peer-Link` у down); (3) **Асиметричний L3/L2 blackholing**: маршрутизатори Spine через ECMP спрямовують зворотний трафік для orphan-порта на Peer-1 у бік Peer-2, який його відкидає, бо Peer-2 не може дістатися orphan-порта на Peer-1; (4) **Розходження таблиць MAC і тривоги ARP spoofing**: сервери/firewall бачать конфліктні ARP/ND або періодичні втрати пакетів, коли трафік має перетинати простір між комутаторами.'
        },
        {
          term: 'Поведінка при збоях та операційні ризики під час відновлення',
          detail:
            'Коли Peer-Link фізично зʼєднується назад, поки обидва комутатори перебувають у Dual-Active, CFSoE відновлює суміжність, виявляє два одночасні проголошення Primary (конфлікт `role`) та **переобирає одного Operational Primary** (`role priority` + тай-брейк за MAC), примусово переводячи переможеного в `operational secondary` та повторно синхронізуючи стан MAC/ARP/узгодженості — спричиняючи короткий **стрибок повторної збіжності** під час узгодження таблиць.'
        }
      ],
      architectureDetails: [
        {
          title: 'Сигнали виявлення та верифікації',
          detail:
            'Негайно підтвердьте split-brain, виконавши `show vpc brief` і `show vpc role` на ОБОХ комутаторах: якщо **обидва** комутатори показують `vPC role : primary` (або `secondary, operational primary`), тоді як `Peer-link status : down` і `keep-alive status : peer is not reachable`, ви перебуваєте в Dual-Active Split-Brain! Також огляньте `show hsrp brief` (обидва звітують `Active` із `Unknown` standby) та `show logging logfile | include DUAL_ACTIVE`.'
        },
        {
          title: 'Детермінована послідовність відновлення після Split-Brain',
          detail:
            'Якщо фізично можливо негайно відновити Peer-Link (`Po10`), **спершу відновіть Peer-Link** (якщо потрібне контрольоване узгодження, зауважте, що саме лише лагодження Peer-Keepalive, поки Peer-Link досі лежить, змушує Secondary миттєво виявити живого Primary і призупинити свої vPC!). Якщо обладнання Peer-Link незворотно пошкоджене й не може бути швидко відремонтоване, відновіть **Peer-Keepalive** (або чисто ізолюйте/дренуйте аплінки + vPC одного peer-а), щоб один комутатор чисто обслуговував активний трафік замість роботи в split-brain.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не залишайте пару vPC у стані split-brain працювати в продакшні в надії, що «більшість dual-homed серверів усе одно працюють» — orphan-порти, stateful-потоки firewall та асиметрична маршрутизація north-south від Spine тихо ламаються непередбачуваним чином, а відновлення Peer-Link під великим навантаженням викликає різке узгодження MAC/HSRP/STP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо сервісна зміна (наприклад, заміна оптики Peer-Link, коли Keepalive несподівано був мертвий) спричинила Dual-Active Split-Brain, спершу негайно поверніть на місце завідомо справну оптику/патч-корди Peer-Link або виконайте `no shutdown` на учасниках `Po10`, щоб чисто згорнути split-brain, а потім проведіть аудит `show vpc brief`, `show hsrp brief` та `show vpc consistency-parameters global` перед продовженням.'
        }
      ],
      cliTitles: [
        'Діагностика Dual-Active Split-Brain на Peer-1 і Peer-2 (Simulated evidence)',
        'Чек-лист валідації відновлення після Split-Brain (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): під час split-brain `show vpc role` показує `operational primary` на ОБОХ комутаторах, а `show hsrp brief` показує подвійні ізольовані стани `Active`; після відновлення Peer-Link та Peer-Keepalive `show vpc role` встановлюється рівно на один `operational primary` і один `operational secondary`, HSRP знову спарюється, а CFSoE повторно синхронізує кеші MAC/ARP.',
      comparisonTable: {
        title: 'Матриця порядку подвійної відмови vPC: Keepalive проти Peer-Link',
        headers: ['Послідовність відмов', 'Миттєвий операційний вплив', 'Ризик Control-Plane / Пересилання'],
        rows: [
          ['Лише Keepalive down (Peer-Link UP)', 'Нульовий простій; усі порти залишаються UP', 'Заряджено на split-brain, якщо Peer-Link впаде далі'],
          ['Peer-Link down ПЕРШИМ, Keepalive UP', 'Secondary чисто призупиняє vPC та SVI', 'Primary несе 100% vPC; orphan-порти Secondary ізольовані'],
          ['Keepalive down ПЕРШИМ, потім Peer-Link down', 'Dual-Active Split-Brain (обидва лишаються Primary)', 'Дублікат HSRP, ізоляція orphan, асиметричні втрати'],
          ['Одночасне повне знеструмлення, завантажується 1 вцілілий', 'Вцілілий чекає `auto-recovery reload-delay`', 'Підвищується до Primary через 240s, якщо `auto-recovery` увімкнено']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Orphan-сервери на стійці A не можуть досягти orphan-сховища на стійці B, поки dual-homed сервери бачать випадкові втрати north-south, а HSRP показує Active на обох peer-ах',
          causes: [
            'Домен перебуває в Dual-Active Split-Brain: і Peer-Link, і Peer-Keepalive лежать.',
            'Обидва комутатори залишаються активними як Operational Primary без жодного міжкомутаторного шляху між Peer-1 і Peer-2.'
          ],
          resolution: [
            'Негайно відновіть фізичний Peer-Link `Po10` (або відновіть `Peer-Keepalive`, якщо ремонт Peer-Link затримується, щоб Secondary чисто призупинився).',
            'Переконайтеся, що `show vpc brief` і `show hsrp brief` відновлюються до єдиного Operational Primary та синхронізованої пари HSRP Active/Standby.'
          ]
        },
        {
          symptom: 'Виправлення ЛИШЕ зламаного кабелю Peer-Keepalive під час тривалого збою Peer-Link раптово спричиняє падіння половини всіх портів vPC на Peer-2',
          causes: [
            'Peer-2 підвищився до Dual-Active Primary, поки Peer-Keepalive був у down.',
            'Щойно Peer-Keepalive повернувся в роботу, Peer-2 почув, що Primary (`Peer-1`) живий, поки Peer-Link досі лежить — тому Peer-2 негайно призупинив свої vPC та SVI, як і спроєктовано, щоб припинити split-brain!'
          ],
          resolution: [
            'Розпізнайте це як штатне завершення split-brain (`Peer-1` тепер чисто несе 100% dual-homed трафіку).',
            'Далі відремонтуйте Peer-Link `Po10`, щоб Peer-2 безпечно повернувся в домен vPC.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Форензика Split-Brain і дерево рішень відновлення',
        objectives: [
          'Розпізнавати ознаки Dual-Active у `show vpc role` і `show hsrp brief`',
          'Прогнозувати точну поведінку при лагодженні Peer-Keepalive першим проти Peer-Link першим'
        ],
        steps: [
          'Змоделюйте split-brain, де Peer-Keepalive було помилково налаштовано через `Vlan10` поверх `Po10`, а потім перерізано волокна `Po10`.',
          'Перелічіть 4 окремі симптоми control plane і data plane, які спостерігаються на серверах, orphan-портах, HSRP та верхніх маршрутизаторах Spine.',
          'Порівняйте відновлення Peer-Keepalive `mgmt0` ПЕРШИМ, поки `Po10` ще лежить, із відновленням `Po10` ПЕРШИМ, поки `mgmt0` ще лежить.'
        ]
      },
      interviewQA: [
        {
          q: 'Як за 10 секунд у CLI визначити, що пара Nexus vPC перебуває в Dual-Active Split-Brain?',
          a: 'B1-B2: Виконайте `show vpc role` та `show vpc brief` на обох комутаторах — обидва заявлятимуть `operational primary`, тоді як Peer-Link і Peer-Keepalive обидва в down. Деталі Senior: Ви також побачите, що `show hsrp brief` звітує `Active` зі `Standby: unknown` на обох комутаторах незалежно, а лічильники `Dual Active Detection` зростають — що доводить роботу двох peer-ів із повністю ізольованими control plane та однаковими vPC System MAC.'
        },
        {
          q: 'Чому сервер усе одно хешує LACP-пакети на ОБИДВА комутатори Nexus під час vPC Split-Brain?',
          a: 'B1-B2: Тому що обидва комутатори досі оголошують абсолютно однаковий `vPC system-mac` і тримають свої порти-учасники vPC у стані UP! Деталі Senior: Оскільки жоден peer не призупинив свої Port-Channel-и `vpc <id>`, нижчий сервер бачить два здорові лінки LACP, що ділять один Partner System ID, і продовжує надсилати ~50% кадрів на кожен комутатор — спричиняючи серйозні асиметричні втрати для orphan-портів і несинхронізованих потоків.'
        },
        {
          q: 'Якщо ви в Dual-Active Split-Brain і полагодите лінк Peer-Keepalive ДО лагодження Peer-Link, що станеться негайно?',
          a: 'B1-B2: Operational Secondary виявляє, що Primary живий, поки Peer-Link досі лежить, тому Secondary негайно призупиняє свої порти vPC та SVI — припиняючи split-brain! Деталі Senior: Хоча orphan-порти Secondary втрачають доступ до Primary, припинення split-brain негайно зупиняє чорні діри асиметричної маршрутизації та конфлікти HSRP, утримуючи 100% dual-homed хостів у безпеці на Primary до ремонту Peer-Link.'
        },
        {
          q: 'Що відбувається, коли розірваний Peer-Link підключають назад, поки обидва комутатори працюють у Dual-Active?',
          a: 'B1-B2: CFSoE відновлює суміжність peer-ів, розвʼязує конфлікт ролей Primary/Secondary за допомогою `role priority` (або тай-брейку за MAC) і переводить переможеного peer-а в Operational Secondary. Деталі Senior: Щойно CFSoE бачить два комутатори, що претендують на Primary, комутатор із гіршим `role priority` знижується до Operational Secondary, запускає перевірки узгодженості та повторно синхронізує таблиці MAC/ARP/HSRP — спричиняючи короткий перехідний момент повторної збіжності при згортанні стану dual-active.'
        }
      ]
    },
    {
      title: 'Stany Dual-Active i Split-Brain: sekwencja awarii, zduplikowane IP/MAC oraz odzyskiwanie',
      designBrief:
        'Diagnozuj stany vPC Dual-Active (Split-Brain) wywołane sekwencją awarii Peer-Keepalive-potem-Peer-Link lub błędnym routingiem Keepalive, śledząc objawy HSRP/SVI/L2 i deterministyczne odzyskiwanie.',
      overview:
        '**Przeznaczenie i architektura:** Stan **vPC Dual-Active (Split-Brain)** występuje wtedy, gdy Peer-1 i Peer-2 tracą komunikację Peer-Link **oraz** Peer-Keepalive jednocześnie (najczęściej gdy Peer-Keepalive zawiódł wcześniej lub był błędnie routowany przez Peer-Link, a następnie spada Peer-Link). Ponieważ żaden przełącznik nie słyszy komunikatów keepalive UDP 3200 od partnera, **oba przełączniki ogłaszają się jako Operational Primary** jednocześnie (`Dual Active Detection Status : 1` lub podwójny `operational primary` na obu chassis). Oba kontynuują przekazywanie na wszystkich portach członkowskich `vpc <id>`, oba uruchamiają niezależne routery HSRP Active ze zduplikowanymi wirtualnymi IP/MAC (`0000.0c9f.f0XX`), a uczenie MAC/ARP całkowicie się rozjeżdża między podzielonymi wyspami.',
      keyConcepts: [
        {
          term: 'Źródłowa sekwencja wyzwalająca: Keepalive-potem-Peer-Link vs wspólna ścieżka awarii',
          detail:
            'Split-brain występuje zawsze, gdy spada Peer-Link ORAZ Peer-Keepalive jest już martwy (lub umiera w granicach `hold-timeout`, bo biegł przez Peer-Link!). Zauważ, że **oba** przełączniki utrzymują identyczny `vPC system-mac` (`00:23:04:ee:be:<id>`) na dolnych portach LACP, więc serwery poniżej nadal hashują przepływy na oba przełączniki, mimo że Peer-1 i Peer-2 nie potrafią już sięgać do siebie przez Peer-Link!'
        },
        {
          term: 'Objawy katastrofy w przekazywaniu pakietów i control plane',
          detail:
            'Podczas split-brain: (1) **HSRP/VRRP przechodzi w Dual-Active** (`Active/Active` bez wymiany peer hello, emitując identyczne wirtualne MAC na obu wyspach); (2) **Porty orphan** podłączone do Peer-1 nie osiągają portów orphan na Peer-2 (`Peer-Link` down); (3) **Asymetryczny blackholing L3/L2**: routery Spine kierują przez ECMP ruch powrotny do portu orphan na Peer-1 w stronę Peer-2, który go odrzuca, bo Peer-2 nie ma ścieżki do orphan na Peer-1; (4) **Rozjazd tablic MAC i alarmy ARP spoofing**: serwery/firewalle widzą sprzeczne ARP/ND lub okresowe gubienie pakietów, gdy ruch musi przejść między przełącznikami.'
        },
        {
          term: 'Zachowanie przy awariach i ryzyka operacyjne podczas odzyskiwania',
          detail:
            'Gdy Peer-Link zostaje fizycznie ponownie podłączony podczas pracy obu przełączników w Dual-Active, CFSoE odtwarza sąsiedztwo, wykrywa dwa jednoczesne roszczenia Primary (konflikt `role`) i **ponownie wybiera jednego Operational Primary** (`role priority` + tie-breaker MAC), zmuszając przegranego do przejścia w `operational secondary` oraz resynchronizując stan MAC/ARP/spójności — powodując krótkie **wahnięcie rekonwergencji** podczas uzgadniania tablic.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sygnały wykrywania i weryfikacji',
          detail:
            'Natychmiast potwierdź split-brain, uruchamiając `show vpc brief` i `show vpc role` na OBU przełącznikach: jeśli **oba** przełączniki wyświetlają `vPC role : primary` (lub `secondary, operational primary`), gdy `Peer-link status : down` i `keep-alive status : peer is not reachable`, jesteś w Dual-Active Split-Brain! Sprawdź też `show hsrp brief` (oba raportują `Active` ze `Unknown` standby) oraz `show logging logfile | include DUAL_ACTIVE`.'
        },
        {
          title: 'Deterministyczna sekwencja odzyskiwania ze Split-Brain',
          detail:
            'Jeśli natychmiastowe przywrócenie Peer-Link (`Po10`) jest fizycznie możliwe, **przywróć Peer-Link jako pierwszy** (jeśli potrzebujesz kontrolowanego uzgodnienia, pamiętaj, że samo naprawienie Peer-Keepalive, gdy Peer-Link nadal leży, powoduje, iż Secondary natychmiast wykrywa żywego Primary i zawiesza swoje vPC!). Jeśli sprzęt Peer-Link jest trwale uszkodzony i nie da się go szybko naprawić, przywróć **Peer-Keepalive** (lub czysto odizoluj/zdrenuj uplinki + vPC jednego peera), aby jeden przełącznik czysto obsługiwał ruch zamiast działania w split-brain.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie zostawiaj pary vPC w stanie split-brain działającej produkcyjnie w nadziei, że „większość serwerów dual-homed nadal działa” — porty orphan, stanowe przepływy firewalli i asymetryczny routing north-south ze Spine cicho zawodzą w nieprzewidywalny sposób, a przywracanie Peer-Link pod dużym obciążeniem wywołuje gwałtowną rekoncyliację MAC/HSRP/STP.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: jeśli zmiana serwisowa (np. wymiana optyki Peer-Link, gdy Keepalive był niespodziewanie martwy) wywoła Dual-Active Split-Brain, najpierw natychmiast włóż z powrotem sprawdzone wkładki/patchcordy Peer-Link lub wykonaj `no shutdown` na członkach `Po10`, aby czysto zamknąć split-brain, a następnie sprawdź `show vpc brief`, `show hsrp brief` oraz `show vpc consistency-parameters global` przed dalszymi krokami.'
        }
      ],
      cliTitles: [
        'Diagnozowanie Dual-Active Split-Brain na Peer-1 i Peer-2 (Simulated evidence)',
        'Lista kontrolna walidacji po odzyskaniu ze Split-Brain (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): podczas split-brain `show vpc role` pokazuje `operational primary` na OBU przełącznikach, a `show hsrp brief` pokazuje podwójne izolowane stany `Active`; po przywróceniu Peer-Link i Peer-Keepalive `show vpc role` ustala dokładnie jeden `operational primary` i jeden `operational secondary`, HSRP ponownie się paruje, a CFSoE resynchronizuje tablice MAC/ARP.',
      comparisonTable: {
        title: 'Macierz kolejności podwójnych awarii vPC: Keepalive vs Peer-Link',
        headers: ['Sekwencja awarii', 'Natychmiastowy wpływ operacyjny', 'Ryzyko Control-Plane / Przekazywania'],
        rows: [
          ['Tylko Keepalive down (Peer-Link UP)', 'Zerowa przerwa; wszystkie porty pozostają UP', 'Uzbrojone na split-brain, jeśli Peer-Link padnie dalej'],
          ['Peer-Link down PIERWSZY, Keepalive UP', 'Secondary czysto zawiesza vPC i SVI', 'Primary przenosi 100% vPC; porty orphan Secondary odizolowane'],
          ['Keepalive down PIERWSZY, potem Peer-Link down', 'Dual-Active Split-Brain (oba zostają Primary)', 'Zduplikowany HSRP, izolacja orphan, asymetryczne odrzucenia'],
          ['Jednoczesne odcięcie zasilania, startuje 1 ocalały', 'Ocalały czeka `auto-recovery reload-delay`', 'Awansuje na Primary po 240s, jeśli `auto-recovery` włączone']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery orphan w szafie A nie osiągają pamięci orphan w szafie B, podczas gdy serwery dual-homed widzą losowe spadki north-south, a HSRP pokazuje Active na obu peerach',
          causes: [
            'Domena znajduje się w Dual-Active Split-Brain: zarówno Peer-Link, jak i Peer-Keepalive leżą.',
            'Oba przełączniki pozostają aktywne jako Operational Primary bez żadnej ścieżki międzyprzełącznikowej między Peer-1 a Peer-2.'
          ],
          resolution: [
            'Natychmiast przywróć fizyczny Peer-Link `Po10` (lub przywróć `Peer-Keepalive`, jeśli naprawa Peer-Link się opóźnia, aby Secondary czysto się zawiesił).',
            'Zweryfikuj, czy `show vpc brief` i `show hsrp brief` odzyskują jednego Operational Primary i zsynchronizowaną parę HSRP Active/Standby.'
          ]
        },
        {
          symptom: 'Naprawa WYŁĄCZNIE uszkodzonego kabla Peer-Keepalive podczas trwającej awarii Peer-Link nagle powoduje zrzucenie połowy portów vPC na Peer-2',
          causes: [
            'Peer-2 awansował na Dual-Active Primary, gdy Peer-Keepalive był w stanie down.',
            'Gdy Peer-Keepalive wrócił do pracy, Peer-2 usłyszał, że Primary (`Peer-1`) żyje, podczas gdy Peer-Link nadal leży — więc Peer-2 natychmiast zawiesił swoje vPC i SVI zgodnie z projektem, kończąc split-brain!'
          ],
          resolution: [
            'Rozpoznaj to jako zamierzone zakończenie split-brain (`Peer-1` przenosi teraz czysto 100% ruchu dual-homed).',
            'Następnie napraw Peer-Link `Po10`, aby Peer-2 bezpiecznie wrócił do domeny vPC.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Kryminalistyka Split-Brain i drzewo decyzyjne odzyskiwania',
        objectives: [
          'Rozpoznawać odciski Dual-Active w `show vpc role` i `show hsrp brief`',
          'Przewidzieć dokładne zachowanie przy naprawie Peer-Keepalive jako pierwszego vs Peer-Link jako pierwszego'
        ],
        steps: [
          'Zasymuluj split-brain, w którym Peer-Keepalive został błędnie skonfigurowany przez `Vlan10` nad `Po10`, a następnie przecięto włókna `Po10`.',
          'Wymień 4 odrębne objawy control plane i data plane obserwowane na serwerach, portach orphan, HSRP i górnych routerach Spine.',
          'Porównaj przywrócenie Peer-Keepalive `mgmt0` JAKO PIERWSZEGO, gdy `Po10` nadal leży, vs przywrócenie `Po10` JAKO PIERWSZEGO, gdy `mgmt0` nadal leży.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak w 10 sekund w CLI rozpoznać, że para Nexus vPC znajduje się w Dual-Active Split-Brain?',
          a: 'B1-B2: Uruchom `show vpc role` i `show vpc brief` na obu przełącznikach — oba będą zgłaszać `operational primary`, podczas gdy Peer-Link i Peer-Keepalive są oba w stanie down. Szczegóły Senior: Zobaczysz też `show hsrp brief` raportujący `Active` ze `Standby: unknown` na obu przełącznikach niezależnie oraz rosnące liczniki `Dual Active Detection` — co dowodzi, że oba peery prowadzą całkowicie odizolowane control plane z identycznymi vPC System MAC.'
        },
        {
          q: 'Dlaczego serwer nadal hashuje pakiety LACP na OBA przełączniki Nexus podczas vPC Split-Brain?',
          a: 'B1-B2: Ponieważ oba przełączniki nadal rozgłaszają dokładnie ten sam `vPC system-mac` i utrzymują swoje porty członkowskie vPC w stanie UP! Szczegóły Senior: Skoro żaden peer nie zawiesił swoich Port-Channeli `vpc <id>`, dolny serwer widzi dwa zdrowe łącza LACP dzielące jeden Partner System ID i kontynuuje wysyłanie ~50% ramek na każdy przełącznik — powodując poważne asymetryczne odrzucenia dla portów orphan i niezsynchronizowanych przepływów.'
        },
        {
          q: 'Jeśli jesteś w Dual-Active Split-Brain i naprawisz łącze Peer-Keepalive PRZED naprawą Peer-Link, co stanie się natychmiast?',
          a: 'B1-B2: Operational Secondary wykrywa, że Primary żyje, gdy Peer-Link nadal leży, więc Secondary natychmiast zawiesza swoje porty vPC i SVI — kończąc split-brain! Szczegóły Senior: Chociaż porty orphan Secondary tracą dostęp do Primary, zakończenie split-brain natychmiast zatrzymuje czarne dziury asymetrycznego routingu i konflikty HSRP, utrzymując 100% hostów dual-homed bezpiecznie na Primary do czasu naprawy Peer-Link.'
        },
        {
          q: 'Co się dzieje, gdy przerwany Peer-Link zostanie podłączony z powrotem podczas pracy obu przełączników w Dual-Active?',
          a: 'B1-B2: CFSoE odtwarza sąsiedztwo peerów, rozstrzyga konflikt ról Primary/Secondary za pomocą `role priority` (lub tie-breakera MAC) i wymusza na przegranym przejście do Operational Secondary. Szczegóły Senior: Gdy CFSoE zobaczy dwa przełączniki roszczące sobie prawo do Primary, przełącznik z gorszym `role priority` degraduje się do Operational Secondary, uruchamia sprawdzanie spójności i resynchronizuje tablice MAC/ARP/HSRP — wywołując krótkie wahnięcie rekonwergencji przy zwijaniu stanu dual-active.'
        }
      ]
    }
  );

  // =========================================================================
  // 23. nx5d2a-vpc-auto-recovery
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-auto-recovery',
    {
      title: '`auto-recovery` та `auto-recovery reload-delay`: підняття вцілілого вузла при холодному завантаженні',
      designBrief:
        'Налаштуйте `auto-recovery` і `auto-recovery reload-delay` (типово 240s), щоб єдиний вцілілий peer Nexus піднімав порти-учасники vPC після одночасного знеструмлення стійки/ЦОД, коли його партнер не завантажується.',
      overview:
        '**Призначення й архітектура:** Розглянемо катастрофічне знеструмлення стійки чи дата-центру, коли **обидва Peer-1 і Peer-2 одночасно втрачають живлення**, а після повернення живлення **завантажується лише Peer-2** (Peer-1 зазнав відмови PSU або пошкодження flash і залишається мертвим). Без **`auto-recovery`** Peer-2 завантажується з обома Peer-Link (`down`) і Peer-Keepalive (`peer is not reachable`): оскільки Peer-2 не може перевірити, живий Peer-1 чи мертвий, NX-OS **тримає ВСІ порти-учасники vPC на Peer-2 постійно DOWN (`suspended`)**, щоб запобігти можливому split-brain — залишаючи dual-homed сервери на 100% офлайн, навіть попри те що Peer-2 повністю справний! Увімкнення **`auto-recovery`** (увімкнено типово в новіших релізах NX-OS, перевіряйте явно!) запускає таймер **`auto-recovery reload-delay`** (типово `240` секунд, діапазон `240–3600` s): якщо ні Peer-Link, ні Peer-Keepalive не відновляться протягом `240` секунд, Peer-2 вважає Peer-1 мертвим, підвищує себе до **Operational Primary** і піднімає всі порти vPC.',
      keyConcepts: [
        {
          term: 'Залежності: умова подвійного падіння при старті проти втрати живого Peer-Link',
          detail:
            '`auto-recovery` насамперед захищає **сценарії одночасного завантаження / холодного старту**, де Peer-Link НІКОЛИ не піднімався з моменту завантаження, а Peer-Keepalive недосяжний протягом `reload-delay` секунд (а в новіших релізах NX-OS також обробляє втрату keepalive після втрати Peer-Link через `reload-delay`, якщо peer справді помер — перевіряйте поведінку у ваших release notes NX-OS!). На Nexus 9000 NX-OS 9.3+/10.x `auto-recovery` зазвичай увімкнений типово, тоді як у старіших релізах Nexus 5K/7K/9K він був типово вимкнений.'
        },
        {
          term: 'Чому `auto-recovery reload-delay` типово дорівнює 240 секунд (а не 10s)',
          detail:
            'Навіщо чекати **240 секунд (4 хвилини)** замість 15 секунд? Тому що двом комутаторам Nexus потрібно 2–4 хвилини для завершення POST, BIOS, завантаження Linux/NX-OS та ініціалізації апаратних ASIC після знеструмлення! Якби `reload-delay` був надто коротким, трохи повільніший Peer-1 ще завантажувався б у той момент, коли Peer-2 уже визнав би Peer-1 мертвим — спричиняючи тимчасову інверсію ролей або збурення split-brain.'
        },
        {
          term: 'Поведінка при збоях, операційні ризики та платформні обмеження',
          detail:
            'У новіших релізах NX-OS `auto-recovery` також активується, якщо Peer-Link падає І Peer-Keepalive згодом припиняє відповідати (наприклад, Peer-1 зазнав подвійного збою/краху після обслуговування Peer-Link). Проте якщо Peer-Keepalive падає *просто через смерть OOB-комутатора*, поки Peer-1 досі працює, а Peer-Link лежить, спрацювання `auto-recovery` через `240s` може повторно активувати Secondary та створити split-brain — що ще раз підкреслює важливість надійності OOB Keepalive.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна налаштування та верифікації',
          detail:
            'Явно налаштуйте `auto-recovery` та `auto-recovery reload-delay 240` (або `300` на повільніших модульних шасі Nexus 9500!) усередині `vpc domain <id>` на обох peer-ах. Перевіряйте через `show vpc brief | include Auto-recovery` і `show running-config vpc all | include auto-recovery` (щоб явно переконатися в рядках, увімкнених типово).'
        },
        {
          title: 'Послідовність відновлення, коли мертвий peer нарешті відремонтують',
          detail:
            'Коли Peer-1 нарешті завантажується після RMA/ремонту через кілька годин, Peer-2 уже є Operational Primary і пересилає трафік через свої vPC. Peer-1 встановлює суміжність Peer-Keepalive та Peer-Link через CFSoE, приєднується непреемптивно як **Operational Secondary**, синхронізує перевірки узгодженості + ARP/ND (`delay restore`) і плавно входить у пересилання active/active LACP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: на модульних шасі **Nexus 9500** або великих масштабних конфігураціях, яким для завантаження потрібно понад 4 хвилини (`show system uptime` / бенчмарк завантаження), ніколи не залишайте `auto-recovery reload-delay` коротшим за реальний час завантаження шасі — налаштуйте `auto-recovery reload-delay 300` або `360`, щоб повільніше парне шасі не було передчасно оголошене мертвим під час одночасного відновлення живлення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зніміть `checkpoint pre-autorecovery` перед коригуванням таймерів `reload-delay`. Перемикання `auto-recovery` або `auto-recovery reload-delay` не має жодного миттєвого впливу на вже збіжну пару vPC у стані UP; для відкату чисто застосуйте `no auto-recovery` або `auto-recovery reload-delay 240` на обох peer-ах без переривання інтерфейсів.'
        }
      ],
      cliTitles: [
        'Явне налаштування `auto-recovery` і відповідного шасі `reload-delay` (Simulated evidence)',
        'Перевірка стану таймера Auto-Recovery та ефективних типових значень (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` підтверджує `Auto-recovery status : Enabled` із затримкою `240` секунд; у симульованому сценарії подвійної втрати живлення, де повертається лише Peer-2, Peer-2 чекає `240` секунд на Peer-Link/Keepalive від Peer-1, перш ніж підвищити себе до Operational Primary та підняти всі порти `vpc <id>`.',
      troubleshooting: [
        {
          symptom: 'Після знеструмлення всієї будівлі Peer-2 увімкнувся чисто, тоді як Peer-1 не пройшов PSU POST — проте всі dual-homed сервери на Peer-2 залишаються відʼєднаними нескінченно довго',
          causes: [
            '`auto-recovery` був явно вимкнений (`no auto-recovery`) або працює старіший реліз NX-OS, де `auto-recovery` був вимкнений типово.',
            'Peer-2 тримав усі порти vPC призупиненими нескінченно в очікуванні Peer-Link або Keepalive від Peer-1.'
          ],
          resolution: [
            'Аварійне негайне відновлення: переконайтеся, що Peer-1 справді вимкнений, потім увімкніть `auto-recovery` під `vpc domain` (або тимчасово зніміть `vpc <id>` лише за крайньої потреби, хоча `auto-recovery` чистіший), щоб Peer-2 підняв vPC після `reload-delay`.',
            'Стандартизуйте `auto-recovery` в усіх шаблонах vPC та переконайтеся, що `show vpc brief` показує `Enabled`.'
          ]
        },
        {
          symptom: 'Під час одночасного відновлення живлення Peer-2 піднімається як `secondary, operational primary` раніше, ніж Peer-1 завершує завантаження, спричиняючи неочікувану інверсію ролей',
          causes: [
            '`auto-recovery reload-delay` було виставлено нижче часу апаратного завантаження Peer-1 (або Peer-1 мав повільну ініціалізацію лінійної карти/модуля > 240s).',
            'У Peer-2 таймер reload-delay сплив першим, і він захопив Operational Primary до підняття Peer-Link на Peer-1.'
          ],
          resolution: [
            'Збільште `auto-recovery reload-delay 300` або `360` на модульних або повільніших шасі Nexus.',
            'Забезпечте ідентичне апаратне забезпечення / прошивки EPLD та надійне живлення UPS на обох peer-ах.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Таймінг відновлення після знеструмлення та валідація `auto-recovery`',
        objectives: [
          'Змоделювати виживання при холодному завантаженні з увімкненим і вимкненим `auto-recovery`',
          'Підібрати `reload-delay` для фіксованого шасі N9300 проти модульного N9500'
        ],
        steps: [
          'Простежте стан портів Peer-2 у моменти `t = 0s`, `t = 120s` і `t = 245s` після того, як обидва peer-и втратили живлення й перезавантажився лише Peer-2 (a) без `auto-recovery` та (b) з `auto-recovery reload-delay 240`.',
          'Поясніть, чому встановлення `auto-recovery reload-delay` на `240s` (мінімум) захищає від передчасного split-brain, коли обидва peer-и перезавантажуються разом після стрибка PDU.',
          'Поясніть сенс команди `show running-config all | section "vpc domain"`: навіщо перевіряти `all`, коли типові налаштування змінюються між NX-OS 7.x, 9.x та 10.x?'
        ]
      },
      interviewQA: [
        {
          q: 'Який саме аварійний сценарій покликана розвʼязувати функція vPC `auto-recovery`?',
          a: 'B1-B2: Коли обидва комутатори Nexus втрачають живлення і завантажується лише один комутатор, `auto-recovery` дозволяє вцілілому комутатору підняти свої порти vPC після таймера очікування замість того, щоб залишатися офлайн назавжди. Деталі Senior: При холодному завантаженні з вимкненими одночасно Peer-Link та Peer-Keepalive комутатор Nexus зазвичай відмовляється вмикати порти vPC, оскільки не може перевірити, чи партнер мертвий. `auto-recovery` запускає `reload-delay` (типово `240s`); після завершення вцілілий вважає партнера мертвим, стає Primary і знімає призупинення з vPC.'
        },
        {
          q: 'Чому мінімальний/типовий `auto-recovery reload-delay` становить 240 секунд замість 5 або 10 секунд?',
          a: 'B1-B2: Тому що комутатору Nexus потрібно 2–4 хвилини для завантаження NX-OS і підняття інтерфейсів після збою живлення. Деталі Senior: Якби `reload-delay` становив лише 10 секунд, трохи швидший комутатор оголосив би свого партнера мертвим, поки той ще перебував у BIOS/завантаженні NX-OS — спричиняючи передчасний автономний старт та інверсію ролей після завершення завантаження другого комутатора.'
        },
        {
          q: 'Чому слід завжди запускати `show vpc brief` або `show running-config all`, а не припускати, що `auto-recovery` увімкнений?',
          a: 'B1-B2: Тому що типова поведінка `auto-recovery` змінювалася між релізами та платформами NX-OS (вимкнено типово у старіших релізах, увімкнено типово в новіших релізах Nexus 9000). Деталі Senior: Інженери, які переносять шаблони зі старих Nexus 5K/7K або NX-OS 7.x, часто пропускають `auto-recovery` або випадково залишають `no auto-recovery`, роблячи стійки вразливими під час повного знеструмлення ЦОД.'
        },
        {
          q: 'Якщо `Peer-2` (`role priority 200`) підняв vPC наодинці через `auto-recovery` після збою живлення, а `Peer-1` (`role priority 100`) відремонтували через 3 години, чи вибʼє `Peer-1` комутатор `Peer-2` з роботи при поверненні?',
          a: 'B1-B2: Ні — `Peer-1` плавно приєднується як `primary, operational secondary` без преемпції `Peer-2`. Деталі Senior: Оскільки вибір ролей vPC є непреемптивним, `Peer-2` зберігає `operational primary`, поки `Peer-1` синхронізує перевірки узгодженості й чисто повертає свої локальні гілки vPC в активні бандли LACP.'
        }
      ]
    },
    {
      title: '`auto-recovery` i `auto-recovery reload-delay`: podnoszenie ocalałego węzła po zimnym starcie',
      designBrief:
        'Skonfiguruj `auto-recovery` oraz `auto-recovery reload-delay` (domyślnie 240s), aby pojedynczy ocalały peer Nexus podniósł porty członkowskie vPC po jednoczesnej awarii zasilania szafy/centrum danych, gdy partner nie wstaje.',
      overview:
        '**Przeznaczenie i architektura:** Rozważ katastrofalną awarię zasilania w szafie lub centrum danych, w której **zarówno Peer-1, jak i Peer-2 tracą zasilanie jednocześnie**, a po powrocie zasilania **uruchamia się wyłącznie Peer-2** (Peer-1 doznał awarii PSU lub uszkodzenia pamięci flash i pozostaje martwy). Bez **`auto-recovery`** Peer-2 uruchamia się z oboma Peer-Link (`down`) i Peer-Keepalive (`peer is not reachable`): ponieważ Peer-2 nie potrafi zweryfikować, czy Peer-1 żyje czy nie, NX-OS **utrzymuje WSZYSTKIE porty członkowskie vPC na Peer-2 trwale DOWN (`suspended`)**, aby zapobiec potencjalnemu split-brain — pozostawiając serwery dual-homed w 100% offline, mimo że Peer-2 jest w pełni sprawny! Włączenie **`auto-recovery`** (domyślnie włączone w nowszych wydaniach NX-OS, sprawdzaj jawnie!) uruchamia timer **`auto-recovery reload-delay`** (domyślnie `240` sekund, zakres `240–3600` s): jeśli ani Peer-Link, ani Peer-Keepalive nie wrócą w ciągu `240` sekund, Peer-2 zakłada śmierć Peer-1, awansuje na **Operational Primary** i podnosi wszystkie porty vPC.',
      keyConcepts: [
        {
          term: 'Zależności: warunek podwójnego down przy starcie vs utrata działającego Peer-Link',
          detail:
            '`auto-recovery` chroni przede wszystkim **scenariusze jednoczesnego bootowania / zimnego startu**, gdy Peer-Link NIGDY nie wstał od uruchomienia, a Peer-Keepalive jest nieosiągalny przez `reload-delay` sekund (a w nowszych wydaniach NX-OS obsługuje też utratę keepalive po utracie Peer-Link po upływie `reload-delay`, jeśli peer faktycznie umarł — sprawdź zachowanie w swoich release notes NX-OS!). Na Nexus 9000 NX-OS 9.3+/10.x `auto-recovery` jest zazwyczaj domyślnie włączone, podczas gdy w starszych wydaniach Nexus 5K/7K/9K było domyślnie wyłączone.'
        },
        {
          term: 'Dlaczego `auto-recovery reload-delay` ma domyślnie 240 sekund (a nie 10s)',
          detail:
            'Dlaczego czekać **240 sekund (4 minuty)** zamiast 15 sekund? Ponieważ dwa przełączniki Nexus potrzebują 2–4 minut na ukończenie POST, BIOS, startu Linux/NX-OS i uruchomienia sprzętowych układów ASIC po zaniku zasilania! Gdyby `reload-delay` był zbyt krótki, nieco wolniej wstający Peer-1 nadal by bootował, gdy Peer-2 już uznałby Peer-1 za martwego — powodując przejściowe odwrócenie ról lub wahania split-brain.'
        },
        {
          term: 'Zachowanie przy awariach, ryzyka operacyjne i ograniczenia platformowe',
          detail:
            'W nowszych wydaniach NX-OS `auto-recovery` aktywuje się także wtedy, gdy Peer-Link spada ORAZ Peer-Keepalive przestaje później odpowiadać (np. Peer-1 doznał podwójnej awarii/crashu po serwisie Peer-Link). Jeśli jednak Peer-Keepalive padnie *wyłącznie dlatego, że padł przełącznik OOB*, podczas gdy Peer-1 nadal działa i Peer-Link leży, wygaśnięcie `auto-recovery` po `240s` mogłoby reaktywować Secondary i wywołać split-brain — co podkreśla znaczenie niezawodności OOB Keepalive.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina konfiguracji i weryfikacji',
          detail:
            'Jawnie skonfiguruj `auto-recovery` oraz `auto-recovery reload-delay 240` (lub `300` na wolniejszych modularnych chassis Nexus 9500!) wewnątrz `vpc domain <id>` na obu peerach. Weryfikuj przez `show vpc brief | include Auto-recovery` i `show running-config vpc all | include auto-recovery` (aby linie włączone domyślnie były jawnie potwierdzone).'
        },
        {
          title: 'Sekwencja odzyskiwania, gdy martwy peer zostanie w końcu naprawiony',
          detail:
            'Gdy Peer-1 w końcu wystartuje po RMA/naprawie kilka godzin później, Peer-2 jest już Operational Primary i przekazuje ruch na swoich vPC. Peer-1 zestawia sąsiedztwo Peer-Keepalive i Peer-Link przez CFSoE, dołącza bez wywłaszczania jako **Operational Secondary**, synchronizuje sprawdzenia spójności + ARP/ND (`delay restore`) i płynnie włącza się do przekazywania active/active LACP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: na modularnych chassis **Nexus 9500** lub przy bardzo dużych konfiguracjach wymagających ponad 4 minut na start (`show system uptime` / benchmark bootowania) nigdy nie zostawiaj `auto-recovery reload-delay` krótszego niż rzeczywisty czas startu chassis — ustaw `auto-recovery reload-delay 300` lub `360`, aby wolniejsze bliźniacze chassis nie zostało przedwcześnie uznane za martwe przy jednoczesnym powrocie zasilania.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: zapisz `checkpoint pre-autorecovery` przed regulacją timerów `reload-delay`. Przełączenie `auto-recovery` lub `auto-recovery reload-delay` ma zerowy natychmiastowy wpływ na już skonwergowaną parę vPC w stanie UP; aby wycofać, zastosuj `no auto-recovery` lub `auto-recovery reload-delay 240` czysto na obu peerach bez resetowania interfejsów.'
        }
      ],
      cliTitles: [
        'Jawne `auto-recovery` i `reload-delay` dopasowane do chassis (Simulated evidence)',
        'Weryfikacja stanu timera Auto-Recovery i efektywnych ustawień domyślnych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` potwierdza `Auto-recovery status : Enabled` z opóźnieniem `240` sekund; w symulowanym scenariuszu podwójnej utraty zasilania, gdzie wstaje tylko Peer-2, Peer-2 czeka `240` sekund na Peer-Link/Keepalive od Peer-1, zanim awansuje na Operational Primary i podniesie wszystkie porty `vpc <id>`.',
      troubleshooting: [
        {
          symptom: 'Po awarii zasilania w całym budynku Peer-2 włączył się czysto, podczas gdy Peer-1 nie przeszedł PSU POST — jednak wszystkie serwery dual-homed na Peer-2 pozostają odłączone bez końca',
          causes: [
            '`auto-recovery` było jawnie wyłączone (`no auto-recovery`) lub działa starsze wydanie NX-OS, w którym `auto-recovery` było domyślnie wyłączone.',
            'Peer-2 utrzymywał wszystkie porty vPC zawieszone bez końca, czekając na Peer-Link lub Keepalive od Peer-1.'
          ],
          resolution: [
            'Awaryjne natychmiastowe odzyskanie: zweryfikuj, czy Peer-1 jest faktycznie wyłączony, a następnie włącz `auto-recovery` pod `vpc domain` (lub tymczasowo usuń `vpc <id>` tylko w ostateczności, choć `auto-recovery` jest czystsze), aby Peer-2 podniósł vPC po `reload-delay`.',
            'Ustandaryzuj `auto-recovery` we wszystkich szablonach vPC i sprawdź, czy `show vpc brief` pokazuje `Enabled`.'
          ]
        },
        {
          symptom: 'Podczas jednoczesnego powrotu zasilania Peer-2 wstaje jako `secondary, operational primary`, zanim Peer-1 skończy bootowanie, powodując nieoczekiwane odwrócenie ról',
          causes: [
            '`auto-recovery reload-delay` ustawiono poniżej czasu sprzętowego startu Peer-1 (lub Peer-1 miał wolną inicjalizację karty liniowej/modułu > 240s).',
            'Timer reload-delay Peer-2 wygasł pierwszy i przejął Operational Primary przed podniesieniem Peer-Link na Peer-1.'
          ],
          resolution: [
            'Zwiększ `auto-recovery reload-delay 300` lub `360` na modularnych lub wolniej startujących chassis Nexus.',
            'Zapewnij identyczny sprzęt / firmware EPLD oraz niezawodne tory zasilania UPS dla obu peerów.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Czasowanie odzyskiwania po zaniku zasilania i walidacja `auto-recovery`',
        objectives: [
          'Zasymulować przetrwanie zimnego startu z włączonym vs wyłączonym `auto-recovery`',
          'Dobrać `reload-delay` dla stałego chassis N9300 vs modularnego N9500'
        ],
        steps: [
          'Prześledź stan portów Peer-2 w chwilach `t = 0s`, `t = 120s` oraz `t = 245s` po utracie zasilania przez oba peery i restarcie wyłącznie Peer-2 (a) bez `auto-recovery` oraz (b) z `auto-recovery reload-delay 240`.',
          'Wyjaśnij, dlaczego ustawienie `auto-recovery reload-delay` na `240s` (minimum) chroni przed przedwczesnym split-brain, gdy oba peery restartują się razem po skoku PDU.',
          'Wyjaśnij sens polecenia `show running-config all | section "vpc domain"`: dlaczego sprawdzać `all`, gdy ustawienia domyślne zmieniają się między NX-OS 7.x vs 9.x vs 10.x?'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki dokładnie scenariusz awaryjny ma rozwiązywać funkcja vPC `auto-recovery`?',
          a: 'B1-B2: Gdy oba przełączniki Nexus tracą zasilanie i uruchamia się tylko jeden z nich, `auto-recovery` pozwala ocalałemu przełącznikowi podnieść porty vPC po upływie timera zamiast pozostawać offline na zawsze. Szczegóły Senior: Przy zimnym starcie z wyłączonymi jednocześnie Peer-Link i Peer-Keepalive przełącznik Nexus normalnie odmawia włączenia portów vPC, bo nie może zweryfikować śmierci peera. `auto-recovery` uruchamia `reload-delay` (domyślnie `240s`); po jego wygaśnięciu ocalały zakłada śmierć partnera, staje się Primary i odblokowuje vPC.'
        },
        {
          q: 'Dlaczego minimalny/domyślny `auto-recovery reload-delay` wynosi 240 sekund zamiast 5 lub 10 sekund?',
          a: 'B1-B2: Ponieważ przełącznik Nexus potrzebuje 2–4 minut na uruchomienie NX-OS i podniesienie interfejsów po zaniku zasilania. Szczegóły Senior: Gdyby `reload-delay` wynosił tylko 10 sekund, nieco szybciej startujący przełącznik ogłosiłby partnera martwym, gdy ten byłby jeszcze w BIOS/starcie NX-OS — wywołując przedwczesny start samodzielny i odwrócenie ról po zakończeniu bootowania drugiego przełącznika.'
        },
        {
          q: 'Dlaczego należy zawsze wykonywać `show vpc brief` lub `show running-config all` zamiast zakładać, że `auto-recovery` jest włączone?',
          a: 'B1-B2: Ponieważ domyślne zachowanie `auto-recovery` zmieniało się między wydaniami i platformami NX-OS (wyłączone domyślnie w starszych wydaniach, włączone domyślnie w nowszych wydaniach Nexus 9000). Szczegóły Senior: Inżynierowie przenoszący szablony ze starszych Nexus 5K/7K lub NX-OS 7.x często pomijają `auto-recovery` albo przypadkowo zostawiają `no auto-recovery`, narażając szafy podczas zimnej awarii zasilania w centrum danych.'
        },
        {
          q: 'Jeśli `Peer-2` (`role priority 200`) podniesie vPC samodzielnie przez `auto-recovery` po awarii zasilania, a `Peer-1` (`role priority 100`) zostanie naprawiony 3 godziny później, czy `Peer-1` zrzuci `Peer-2` z sieci po powrocie?',
          a: 'B1-B2: Nie — `Peer-1` dołącza płynnie jako `primary, operational secondary` bez wywłaszczania `Peer-2`. Szczegóły Senior: Ponieważ elekcja ról vPC nie wywłaszcza, `Peer-2` zachowuje `operational primary`, podczas gdy `Peer-1` synchronizuje sprawdzenia spójności i czysto przywraca swoje lokalne gałęzie vPC do aktywnych wiązek LACP.'
        }
      ]
    }
  );

  // =========================================================================
  // 24. nx5d2a-vpc-delay-restore
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-delay-restore',
    {
      title: 'Послідовність `delay restore` та `delay restore interface-vlan`: запобігання blackholing після перезавантаження',
      designBrief:
        'Вибудуйте послідовність підняття vPC після перезавантаження peer-а за допомогою `delay restore` (порти vPC) та `delay restore interface-vlan` (SVI), щоб аплінки BGP/OSPF і таблиці CFSoE ARP/MAC встигли зійтися до прийому виробничого трафіку.',
      overview:
        '**Призначення й архітектура:** Коли перезавантажений комутатор Nexus повертається в мережу (`Peer-Link` стає UP, `L3`-аплінки стають UP), апаратне підняття інтерфейсів відбувається **значно швидше**, ніж збіжність маршрутизації та станів control plane (обмін маршрутами `BGP` / `OSPF`, синхронізація `HSRP` і масова реплікація MAC/ARP/ND через `CFSoE`). Якщо перезавантажений комутатор миттєво розблокує свої порти-учасники `vpc <id>` до того, як його аплінки BGP/OSPF пропишуть повні маршрути до spine/core, dual-homed сервери миттєво захешують **50% вихідного трафіку на перезавантажений комутатор — де пакети зникнуть у blackhole** через відсутність верхніх маршрутів! І навпаки, якщо SVI піднімуться надто рано або надто пізно відносно vPC, зворотний трафік north-south натрапить на непорожні/незаповнені таблиці ARP/L2. **`delay restore`** і **`delay restore interface-vlan`** оркеструють детерміновану послідовність підняття.',
      keyConcepts: [
        {
          term: '`delay restore <seconds>` (утримання портів-учасників vPC)',
          detail:
            'Після перезавантаження peer-а `delay restore <1-3600>` (типово `30` s у багатьох релізах NX-OS; **рекомендовано `120–150` s** для ЦОД із великим BGP!) тримає всі нижчі Port-Channel-и `vpc <id>` призупиненими **навіть після підняття Peer-Link**, доки не спливе таймер. Протягом цього тихого вікна комутатор піднімає не-vPC маршрутизовані аплінки, встановлює повні таблиці маршрутизації OSPF/BGP та отримує масовий стан CFSoE MAC/ARP/ND від справного партнера, поки сервери безпечно тримають 100% вихідних потоків на здоровому peer-і.'
        },
        {
          term: '`delay restore interface-vlan <seconds>` (утримання SVI)',
          detail:
            'Аналогічно `delay restore interface-vlan <1-3600>` (типово `10` s; **рекомендовано `10–30` s**, завжди перевіряється відносно `delay restore` та збіжності BGP/OSPF!) затримує підняття Layer 3 **SVI (`interface Vlan<N>`)** після відновлення Peer-Link. Коротке утримання SVI вимкненими не дає перезавантаженому peer-у передчасно оголосити підмережі SVI вгору в OSPF/BGP (притягуючи зворотний трафік north-south!) до готовності його L2-портів vPC, MAC і кешів ARP.'
        },
        {
          term: 'Залежності, поведінка при збоях і платформні обмеження',
          detail:
            'Перевірте свій точний час збіжності маршрутизації (`show bgp all summary`, `show ip ospf neighbors`) плюс будь-які таймери `graceful-restart` / `max-metric router-lsa on-startup`, щоб `delay restore` був **довшим за** найгірший час встановлення таблиць IGP/BGP! Також зауважте, що у вибраних версіях NX-OS існує `delay restore orphan-port`, якщо single-homed orphan-порти потребують узгодження утримання, і памʼятайте, що `delay restore` НЕ можна ставити абсурдно великим (наприклад, `1800s`), інакше резервний peer невиправдано довго працюватиме на одній нозі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовність налаштування та верифікації',
          detail:
            'Налаштуйте `delay restore 120` (або `150` у великих фабриках BGP/EVPN) та `delay restore interface-vlan 15` ідентично на обох peer-ах усередині `vpc domain <id>`. Спостерігайте за живим зворотним відліком під час перезавантаження peer-а через `show vpc brief` (`Delay restore timer` / `Operational status`) і переконайтеся, що кількість маршрутів BGP/OSPF збігається з peer-ом (`show ip route summary`) ДО того, як `delay restore` досягне нуля.'
        },
        {
          title: 'Захист пересилання пакетів під час відновлення після перезавантаження',
          detail:
            'Простежте точну часову шкалу відновлення з `delay restore 120` + `delay restore interface-vlan 15` + `ip arp synchronize`: `t=0s` піднімаються Peer-Link і маршрутизовані аплінки -> `t=15s` піднімаються SVI після старту синхронізації MAC/ARP (або в парі з BGP `graceful-restart` / `ospf max-metric on-startup`) -> `t=120s` повні RIB/FIB BGP/OSPF запрограмовані в апаратурі ASIC і таблиці CFSoE синхронізовані -> `t=120s` порти-учасники vPC розблоковуються, і LACP чисто перебалансовує 50% серверних потоків на повністю збіжний peer!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не встановлюйте `delay restore` меншим за ваше вікно збіжності BGP/OSPF (типові `30s` часто надто короткі, коли BGP тримає тисячі префіксів або має таймери hold/keepalive 10–30s!), і ніколи не ставте `delay restore interface-vlan` настільки малим на комутаторі без затримки анонсу BGP, щоб верхні маршрутизатори притягнули зворотний трафік до завершення синхронізації CFSoE MAC/ARP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зніміть `checkpoint pre-delay-tune` на обох комутаторах перед коригуванням таймерів. Зміна `delay restore` або `delay restore interface-vlan` впливає лише на майбутні події перезавантаження/відновлення й має нульовий вплив на активні лінки; для відкату застосуйте попередні перевірені значення (`delay restore 30` / `delay restore interface-vlan 10` або `rollback running-config checkpoint pre-delay-tune`).'
        }
      ],
      cliTitles: [
        'Узгоджені таймери збіжності після перезавантаження у `vpc domain` (Simulated evidence)',
        'Моніторинг зворотного відліку Delay Restore та збіжності таблиці маршрутизації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): після перезавантаження peer-а `show vpc brief` підтверджує, що порти-учасники vPC чисто утримуються в down протягом `120`-секундного зворотного відліку `delay restore`, поки `show bgp ipv4 unicast summary` і `show ip route summary` досягають повного паритету префіксів, а `ip arp synchronize` заповнює суміжності — усуваючи вихідний blackholing при розблокуванні портів vPC.',
      troubleshooting: [
        {
          symptom: 'Сервери зазнають 20–45-секундного блекауту вихідної звʼязності саме в ту мить, коли перезавантажений комутатор Nexus завершує старт після патчингу',
          causes: [
            '`delay restore` було залишено на типовому значенні `30` секунд (або `1` секунда), тоді як аплінкам BGP/OSPF знадобилося `60–90` секунд для встановлення повних маршрутів і програмування ASIC FIB.',
            'Нижчий LACP включив `Po21` на перезавантаженому комутаторі надто рано, захешувавши 50% серверного трафіку в порожню таблицю маршрутизації.'
          ],
          resolution: [
            'Виміряйте реальний час збіжності BGP/OSPF/FIB на перезавантаженому peer-і (`show ip route summary` проти peer-а) і встановіть `delay restore 120` (або `150`) вище цієї тривалості.',
            'Поєднайте з `ip arp synchronize` / `ipv6 nd synchronize` та OSPF `max-metric router-lsa on-startup`.'
          ]
        },
        {
          symptom: 'Зворотний трафік north-south від маршрутизаторів Spine короткочасно зникає одразу після відновлення Peer-Link, бо SVI на Peer-2 піднялися до завершення синхронізації таблиць L2/ARP',
          causes: [
            '`delay restore interface-vlan` було встановлено на `1` секунду (або нижче за вікно синхронізації CFSoE MAC/ARP + стабілізації SVI).',
            'Peer-2 негайно оголосив connected-підмережі SVI в OSPF/BGP ще до стабілізації стану нижніх vPC.'
          ],
          resolution: [
            'Збільште `delay restore interface-vlan` (наприклад, `15`–`30` секунд, узгоджено з `ip arp synchronize` і послідовністю `delay restore` згідно з вашим дизайном NX-OS/фабрики).',
            'Переконайтеся, що `show ip arp summary` заповнюється чисто до того, як SVI почнуть притягувати верхній ECMP зворотний трафік.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інженерія часової шкали збіжності після перезавантаження',
        objectives: [
          'Спроєктувати `delay restore` та `delay restore interface-vlan` навколо реальної збіжності BGP/OSPF',
          'Простежити точне вікно збою, коли `delay restore` надто короткий'
        ],
        steps: [
          'Маючи лист Nexus 93180YC-FX3, чий BGP-піринг зі Spine переходить у `Established` за 45 секунд і потребує ще 20 секунд для програмування 40 000 маршрутів EVPN/IPv4 в апаратний FIB, обчисліть мінімально безпечне значення `delay restore`.',
          'Простежте, що відбувається на `t = 35s`, якщо `delay restore` помилково залишено на `30` секундах.',
          'Поясніть взаємодоповнювальну роль `delay restore interface-vlan` для зворотного трафіку north-south проти `delay restore` для вихідного трафіку серверів south-north.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому залишення `delay restore` на типових 30 секундах часто спричиняє збій при перезавантаженні листа Nexus із маршрутизацією BGP?',
          a: 'B1-B2: Тому що нижчі порти LACP можуть піднятися раніше, ніж BGP завершить завантаження маршрутів зі spine, змушуючи комутатор відправляти в blackhole 50% трафіку серверів. Деталі Senior: Фізичні інтерфейси та Peer-Link відновлюються швидше, ніж збіжність BGP/OSPF та інсталяція ASIC FIB. Збільшення `delay restore` до `120–150` секунд утримує порти-учасники vPC вимкненими, залишаючи трафік безпечно на здоровому peer-і до готовності повних таблиць маршрутизації та кешів CFSoE ARP/MAC.'
        },
        {
          q: 'У чому різниця між `delay restore` і `delay restore interface-vlan`?',
          a: 'B1-B2: `delay restore` затримує нижчі порти-учасники vPC після перезавантаження, тоді як `delay restore interface-vlan` затримує Layer 3 SVI. Деталі Senior: Утримання портів-учасників vPC зупиняє хешування трафіку south-north (сервер-до-ядра) на незбіжний peer; утримання SVI не дає перезавантаженому peer-у передчасно оголосити підмережі SVI вгору в OSPF/BGP і притягнути зворотний трафік north-south до синхронізації таблиць L2/ARP.'
        },
        {
          q: 'Як `ip arp synchronize` і `delay restore` доповнюють одне одного під час відновлення peer-а?',
          a: 'B1-B2: `delay restore` виграє час, потрібний для `ip arp synchronize`, щоб скопіювати таблицю ARP/ND peer-а через CFSoE до приходу живого трафіку. Деталі Senior: Без `delay restore` трафік міг би потрапити на перезавантажений комутатор тієї ж миті, коли піднявся Peer-Link — посеред синхронізації. Разом CFSoE завершує масову реплікацію MAC/ARP/ND, поки трафік безпечно йде через вцілілий peer.'
        },
        {
          q: 'Чому не варто виставляти `delay restore` на надмірно велике число, як-от 1800 секунд (30 хвилин)?',
          a: 'B1-B2: Тому що це залишає мережу працювати на половині ємності аплінків на одному комутаторі протягом 30 хвилин, навіть коли маршрутизація вже давно зійшлася! Деталі Senior: Під час такого затяжного утримання, якщо єдиний активний peer зазнає будь-якої апаратної несправності, немає резервної гілки vPC, готової перехопити навантаження. Підбирайте `delay restore` суворо за виміряною збіжністю маршрутизації + FIB плюс помірний запас безпеки (`120–150s`).'
        }
      ]
    },
    {
      title: 'Sekwencjonowanie `delay restore` i `delay restore interface-vlan`: zapobieganie blackholingowi po restarcie',
      designBrief:
        'Zsekwencjonuj podnoszenie vPC po przeładowaniu peera za pomocą `delay restore` (porty członkowskie vPC) oraz `delay restore interface-vlan` (SVI), aby uplinki BGP/OSPF i tablice CFSoE ARP/MAC zdążyły się zbiec przed przyjęciem ruchu produkcyjnego.',
      overview:
        '**Przeznaczenie i architektura:** Gdy przeładowany przełącznik Nexus wraca do pracy (`Peer-Link` przechodzi w UP, uplinki `L3` przechodzą w UP), sprzętowe podniesienie interfejsów następuje **znacznie szybciej** niż konwergencja routingu i stanu control plane (wymiana tras `BGP` / `OSPF`, synchronizacja `HSRP` oraz masowa replikacja MAC/ARP/ND przez `CFSoE`). Jeśli zrestartowany przełącznik natychmiast odblokuje swoje porty członkowskie `vpc <id>`, zanim jego uplinki BGP/OSPF zainstalują pełne trasy do spine/rdzenia, serwery dual-homed natychmiast zhashują **50% ruchu wychodzącego na zrestartowany przełącznik — gdzie pakiety wpadną w czarną dziurę** z powodu braku tras w górę! Z kolei jeśli SVI wstaną za wcześnie lub za późno względem vPC, ruch powrotny north-south trafi na puste tablice ARP/L2. **`delay restore`** oraz **`delay restore interface-vlan`** orkiestrują deterministyczną kolejność podnoszenia.',
      keyConcepts: [
        {
          term: '`delay restore <seconds>` (wstrzymanie portów członkowskich vPC)',
          detail:
            'Po restarcie peera `delay restore <1-3600>` (domyślnie `30` s w wielu wydaniach NX-OS; **zalecane `120–150` s** w centrach danych z dużym BGP!) utrzymuje wszystkie dolne Port-Channele `vpc <id>` zawieszone **nawet po podniesieniu Peer-Link**, dopóki timer nie wygaśnie. W tym cichym oknie przełącznik podnosi nieroutowane w vPC uplinki, zestawia pełne tablice routingu OSPF/BGP i odbiera masowy stan CFSoE MAC/ARP/ND od zdrowego partnera, podczas gdy serwery bezpiecznie kierują 100% przepływów wychodzących przez sprawnego peera.'
        },
        {
          term: '`delay restore interface-vlan <seconds>` (wstrzymanie SVI)',
          detail:
            'Analogicznie `delay restore interface-vlan <1-3600>` (domyślnie `10` s; **zalecane `10–30` s**, zawsze weryfikowane względem `delay restore` i konwergencji BGP/OSPF!) opóźnia podniesienie **SVI Layer 3 (`interface Vlan<N>`)** po przywróceniu Peer-Link. Krótkie utrzymanie SVI w stanie down powstrzymuje zrestartowanego peera przed przedwczesnym ogłoszeniem podsieci SVI w górę do OSPF/BGP (przyciąganiem powrotnego ruchu north-south!), zanim jego porty vPC L2, MAC i pamięci ARP będą gotowe.'
        },
        {
          term: 'Zależności, zachowanie przy awariach i ograniczenia platformowe',
          detail:
            'Zweryfikuj swój dokładny czas konwergencji routingu (`show bgp all summary`, `show ip ospf neighbors`) plus wszelkie timery `graceful-restart` / `max-metric router-lsa on-startup`, aby `delay restore` był **dłuższy niż** najgorszy czas instalacji tablic IGP/BGP! Pamiętaj też, że w wybranych wersjach NX-OS istnieje `delay restore orphan-port`, jeśli single-homed porty orphan wymagają dopasowania wstrzymania, oraz że `delay restore` NIE wolno ustawiać absurdalnie wysoko (np. `1800s`), by nadmiarowy peer nie pracował na jednej nodze niepotrzebnie długo.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencjonowanie konfiguracji i weryfikacji',
          detail:
            'Skonfiguruj `delay restore 120` (lub `150` w dużych fabrykach BGP/EVPN) i `delay restore interface-vlan 15` identycznie na obu peerach wewnątrz `vpc domain <id>`. Obserwuj odliczanie na żywo podczas restartu peera przez `show vpc brief` (`Delay restore timer` / `Operational status`) i potwierdź zgodność liczby tras BGP/OSPF z peerem (`show ip route summary`), ZANIM `delay restore` dojdzie do zera.'
        },
        {
          title: 'Ochrona przekazywania pakietów podczas odzyskiwania po restarcie',
          detail:
            'Prześledź dokładną oś czasu odzyskiwania z `delay restore 120` + `delay restore interface-vlan 15` + `ip arp synchronize`: `t=0s` wstają Peer-Link i routowane uplinki -> `t=15s` wstają SVI po starcie synchronizacji MAC/ARP (lub w parze z BGP `graceful-restart` / `ospf max-metric on-startup`) -> `t=120s` pełne RIB/FIB BGP/OSPF są zaprogramowane w sprzęcie ASIC i tablice CFSoE zsynchronizowane -> `t=120s` porty członkowskie vPC odblokowują się, a LACP czysto równoważy 50% przepływów serwerowych na w pełni skonwergowanego peera!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie ustawiaj `delay restore` na wartość krótszą niż okno konwergencji BGP/OSPF (domyślne `30s` jest często zbyt krótkie, gdy BGP trzyma tysiące prefiksów lub używa timerów hold/keepalive 10–30s!), i nigdy nie ustawiaj `delay restore interface-vlan` tak nisko na przełączniku bez opóźniania rozgłaszania BGP, aby górne routery przyciągnęły ruch powrotny przed zakończeniem synchronizacji CFSoE MAC/ARP.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: zapisz `checkpoint pre-delay-tune` na obu przełącznikach przed regulacją timerów. Zmiana `delay restore` lub `delay restore interface-vlan` wpływa wyłącznie na przyszłe zdarzenia restartu/odzyskiwania i ma zerowy wpływ na aktywne łącza; aby wycofać, zastosuj poprzednie zwalidowane wartości (`delay restore 30` / `delay restore interface-vlan 10` lub `rollback running-config checkpoint pre-delay-tune`).'
        }
      ],
      cliTitles: [
        'Zsekwencjonowane timery konwergencji po restarcie w `vpc domain` (Simulated evidence)',
        'Monitorowanie odliczania Delay Restore i konwergencji tablicy routingu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): po restarcie peera `show vpc brief` potwierdza, że porty członkowskie vPC pozostają czysto wstrzymane podczas `120`-sekundowego odliczania `delay restore`, podczas gdy `show bgp ipv4 unicast summary` i `show ip route summary` osiągają pełną zgodność prefiksów, a `ip arp synchronize` zapełnia sąsiedztwa — eliminując wychodzący blackholing po odblokowaniu portów vPC.',
      troubleshooting: [
        {
          symptom: 'Serwery doświadczają 20–45-sekundowej przerwy w łączności wychodzącej dokładnie w momencie, gdy zrestartowany przełącznik Nexus kończy bootowanie po łataniu',
          causes: [
            '`delay restore` pozostawiono na domyślnym `30` sekund (lub `1` sekundzie), podczas gdy uplinki BGP/OSPF potrzebowały `60–90` sekund na zestawienie pełnych tras i zaprogramowanie ASIC FIB.',
            'Dolny LACP spiął `Po21` na zrestartowanym przełączniku zbyt wcześnie, hashując 50% ruchu serwerowego w pustą tablicę routingu.'
          ],
          resolution: [
            'Zmierz rzeczywisty czas konwergencji BGP/OSPF/FIB na przeładowanym peerze (`show ip route summary` vs peer) i ustaw `delay restore 120` (lub `150`) powyżej tego czasu.',
            'Połącz z `ip arp synchronize` / `ipv6 nd synchronize` oraz OSPF `max-metric router-lsa on-startup`.'
          ]
        },
        {
          symptom: 'Powrotny ruch north-south z routerów Spine urywa się krótko zaraz po przywróceniu Peer-Link, gdy SVI Peer-2 wstały przed zakończeniem synchronizacji tablic L2/ARP',
          causes: [
            '`delay restore interface-vlan` ustawiono na `1` sekundę (lub poniżej okna synchronizacji CFSoE MAC/ARP + stabilizacji SVI).',
            'Peer-2 natychmiast ogłosił podsieci connected SVI w OSPF/BGP przed ustabilizowaniem się dolnego stanu vPC.'
          ],
          resolution: [
            'Zwiększ `delay restore interface-vlan` (np. `15`–`30` sekund, dopasowane do `ip arp synchronize` i sekwencji `delay restore` zgodnie z projektem NX-OS/fabricu).',
            'Zweryfikuj, czy `show ip arp summary` zapełnia się czysto, zanim SVI przyciągną górny ruch powrotny ECMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Inżynieria osi czasu konwergencji po restarcie',
        objectives: [
          'Zaprojektować `delay restore` i `delay restore interface-vlan` wokół rzeczywistej konwergencji BGP/OSPF',
          'Prześledzić dokładne okno awarii, gdy `delay restore` jest za krótki'
        ],
        steps: [
          'Mając leaf Nexus 93180YC-FX3, którego peerowanie BGP ze Spine osiąga `Established` w 45 sekund i potrzebuje kolejnych 20 sekund na zaprogramowanie 40 000 tras EVPN/IPv4 w sprzętowym FIB, oblicz minimalną bezpieczną wartość `delay restore`.',
          'Prześledź, co dzieje się w chwili `t = 35s`, jeśli `delay restore` omyłkowo pozostawiono na `30` sekundach.',
          'Wyjaśnij uzupełniającą rolę `delay restore interface-vlan` dla powrotnego ruchu north-south vs `delay restore` dla wychodzącego ruchu serwerów south-north.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego pozostawienie `delay restore` na domyślnych 30 sekundach często wywołuje awarię po restarcie leafa Nexus z routingiem BGP?',
          a: 'B1-B2: Ponieważ dolne porty LACP mogą podnieść się, zanim BGP zakończy pobieranie tras ze spine, powodując kierowanie 50% ruchu serwerów w czarną dziurę. Szczegóły Senior: Interfejsy fizyczne i Peer-Link wstają szybciej niż konwergencja BGP/OSPF oraz instalacja ASIC FIB. Zwiększenie `delay restore` do `120–150` sekund utrzymuje porty członkowskie vPC wyłączone, kierując ruch bezpiecznie przez zdrowego peera do czasu gotowości pełnych tablic routingu i pamięci CFSoE ARP/MAC.'
        },
        {
          q: 'Jaka jest różnica między `delay restore` a `delay restore interface-vlan`?',
          a: 'B1-B2: `delay restore` wstrzymuje dolne porty członkowskie vPC po restarcie, natomiast `delay restore interface-vlan` wstrzymuje interfejsy SVI Layer 3. Szczegóły Senior: Wstrzymanie portów członkowskich vPC zapobiega hashowaniu ruchu south-north (serwer-do-rdzenia) na nieskonwergowanego peera; wstrzymanie SVI powstrzymuje zrestartowanego peera przed przedwczesnym rozgłaszaniem podsieci SVI w górę do OSPF/BGP i przyciąganiem ruchu powrotnego north-south przed synchronizacją tablic L2/ARP.'
        },
        {
          q: 'Jak `ip arp synchronize` i `delay restore` uzupełniają się podczas odzyskiwania peera?',
          a: 'B1-B2: `delay restore` daje czas potrzebny `ip arp synchronize` na skopiowanie tablicy ARP/ND peera przez CFSoE przed nadejściem żywego ruchu. Szczegóły Senior: Bez `delay restore` ruch mógłby trafić na zrestartowany przełącznik w tej samej chwili, gdy wstanie Peer-Link — w połowie synchronizacji. Razem pozwalają CFSoE dokończyć masową replikację MAC/ARP/ND, gdy ruch płynie bezpiecznie przez ocalałego peera.'
        },
        {
          q: 'Dlaczego nie należy ustawiać `delay restore` na przesadnie wielką wartość, np. 1800 sekund (30 minut)?',
          a: 'B1-B2: Ponieważ pozostawia to sieć działającą na połowie pojemności uplinków na jednym przełączniku przez 30 minut, nawet gdy routing już dawno zbiegł! Szczegóły Senior: Podczas tego wydłużonego wstrzymania, jeśli jedyny aktywny peer dozna jakiejkolwiek awarii sprzętowej, nie ma nadmiarowej gałęzi vPC gotowej przejąć ruch. Dobieraj `delay restore` ściśle wokół zmierzonej konwergencji routingu + FIB plus umiarkowany margines bezpieczeństwa (`120–150s`).'
        }
      ]
    }
  );

  // =========================================================================
  // 25. nx5d2a-vpc-maintenance-tshoot
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-maintenance-tshoot',
    {
      title: 'Виробниче обслуговування vPC, послідовність дренажу та посібник із системного пошуку несправностей',
      designBrief:
        'Проводьте низьковпливове обслуговування Nexus vPC за допомогою детермінованого дренажу трафіку (перевірки `bgp graceful-shutdown` / `vpc orphan-port` / послідовність `reload`) і системно діагностуйте збої за 9 базовими командами верифікації NX-OS.',
      overview:
        '**Призначення й архітектура:** Безпечне обслуговування Nexus vPC і швидкий тріаж інцидентів спираються на **відтворювану послідовність**, а не на здогадки. Перед перезавантаженням peer-а vPC для оновлення NX-OS або заміни обладнання інженери повинні перевірити стан Peer-Keepalive, оглянути `show vpc role` (памʼятаючи про непреемптивні ролі!), провести аудит single-homed `show vpc orphan-ports`, чисто дренувати маршрутизацію Layer 3 (`BGP` graceful shutdown / `OSPF` max-metric) **до** вимкнення vPC та провалідувати після перезавантаження `delay restore` + паритет узгодженості Type-1/Type-2. Під час живих збоїв структурована методологія команд згори донизу (`show vpc`, `show vpc brief`, `show vpc role`, `show vpc consistency-parameters global`, `show port-channel summary`, `show lacp neighbor`, `show spanning-tree`, `show mac address-table`, `show interface trunk`) за лічені хвилини ізолює збої фізичного рівня, LACP, узгодженості, STP або площини пересилання.',
      keyConcepts: [
        {
          term: 'Передсервісні барʼєри безпеки (до втручання в будь-який із peer-ів)',
          detail:
            'Ніколи не починайте обслуговування без проходження 5 перевірок на **обох** комутаторах: (1) `show vpc brief` -> `Peer adjacency formed ok` і нуль `Local Suspended VLANs`; (2) `show vpc peer-keepalive` -> `peer is alive` (ніколи не оновлюйтесь із мертвим Keepalive!); (3) `show vpc role` -> підтвердьте фактичного Operational Primary проти Operational Secondary (оновлюйте **Operational Secondary першим**); (4) `show vpc consistency-parameters global` -> усі рядки `success`; (5) `show vpc orphan-ports` -> повідомте/перемкніть будь-які single-homed хости на цільовому peer-і.'
        },
        {
          term: 'Послідовність плавного дренажу трафіку (спершу L3, потім L2)',
          detail:
            'Навіщо дренувати маршрутизацію L3 *до* опускання L2-портів vPC? Якщо ви перезавантажите або вимкнете vPC миттєво, поки BGP/OSPF усе ще притягує зворотний трафік north-south на цей комутатор, пакети в польоті губитимуться, доки не спливуть таймери утримання IGP/BGP! Спершу застосуйте `router bgp` `graceful-maintenance` / `shutdown` (або OSPF `max-metric router-lsa`), переконайтеся, що верхній трафік чисто перейшов на вцілілий peer (`show interface` швидкості падають майже до нуля), зробіть `checkpoint pre-maint` + `copy running-config startup-config`, і лише потім дренуйте/перезавантажуйте цільовий комутатор Nexus.'
        },
        {
          term: 'Системна методологія тріажу з 9 команд і платформні примітки',
          detail:
            'Швидко класифікуйте інциденти: **Domain/Role/Keepalive** (`show vpc`, `show vpc brief`, `show vpc role`), **Паритет** (`show vpc consistency-parameters global`), **LAG/LACP** (`show port-channel summary`, `show lacp neighbor`), **Петлі/Топологія** (`show spanning-tree`) і **Пересилання Data-Plane** (`show mac address-table`, `show interface trunk`). Завжди перевіряйте сумісність оновлення NX-OS для конкретної платформи (`show install all impact`) і заморозьте зміни конфігурації під час вікон поетапного оновлення N/N+1.'
        }
      ],
      architectureDetails: [
        {
          title: 'Контрольні точки верифікації та відновлення між Peer-2 і Peer-1',
          detail:
            'Ніколи не переходьте безпосередньо від оновлення Peer-2 до оновлення Peer-1! Після завантаження Peer-2 дочекайтеся завершення `delay restore` (`120–150s`), підтвердьте, що `show vpc brief` звітує всі vPC `up` на Peer-2, перевірте відсутність розбіжностей у `show vpc consistency-parameters global` + `vlans`, підтвердьте збіг `show bgp`/`show ip route summary` і `show ip arp summary` із Peer-1 та зніміть політики дренажу BGP/OSPF перед втручанням у Peer-1.'
        },
        {
          title: 'Поведінка при збоях, коли інженери пропускають кроки дренажу',
          detail:
            'Пропуск `show vpc orphan-ports` застає зненацька single-homed хости керування/сховищ; пропуск `show vpc peer-keepalive` створює ризик split-brain при флапі Peer-Link; пропуск L3-дренажу спричиняє короткі втрати north-south під час збіжності BGP/OSPF; а редагування конфігурації посеред оновлення породжує невідповідності Type-1/Type-2 між версіями NX-OS N та N+1.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не перезавантажуйте Peer-1, доки Peer-2 не пройде 100% післясервісних контрольних точок валідації L2/L3/vPC/узгодженості й не понесе живий виробничий трафік чисто, і ніколи не вносьте зміни в running-config на жодному комутаторі, поки пара тимчасово працює на різних версіях NX-OS.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зафіксуйте `checkpoint pre-maint` і `copy running-config startup-config` на обох комутаторах до початку дренажу. Якщо Peer-2 не проходить валідацію після оновлення NX-OS або сервісної зміни, залиште Peer-1 недоторканим для обслуговування 100% виробничого трафіку, тримайте Peer-2 дренованим (`graceful-maintenance` / вимкнені vPC, якщо нестабільний), відновіть конфігурацію через `rollback running-config checkpoint pre-maint` або поверніть `boot nxos` на попередній перевірений образ на Peer-2 перед повторним допуском трафіку.'
        }
      ],
      cliTitles: [
        'Виробничий передсервісний і системний пакет тріажу з 9 команд (Simulated evidence)',
        'Послідовність плавного дренажу перед перезавантаженням і створення знімка (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): усі 9 діагностичних команд чисто виконуються на обох peer-ах Nexus (`show vpc`, `show vpc brief`, `show vpc role`, `show vpc consistency-parameters global`, `show port-channel summary`, `show lacp neighbor`, `show spanning-tree`, `show mac address-table`, `show interface trunk`), а `graceful-maintenance activate` дренує потоки L3 north-south до перезавантаження peer-а без різких втрат пакетів.',
      comparisonTable: {
        title: 'Системна матриця ізоляції несправностей vPC за 9 командами',
        headers: ['Команда', 'Ізольований рівень відмови', 'Здоровий сигнал', 'Червоний прапорець'],
        rows: [
          ['`show vpc` / `show vpc brief`', 'Домен, Peer-Link, Keepalive, стан vPC', 'Суміжність `ok`, Keepalive `alive`, 0 призупинених VLAN', 'Peer-Link `down`, призупинені порти або VLAN'],
          ['`show vpc role`', 'Перевірка Primary/Secondary і Split-Brain', '1 `operational primary`, 1 `operational secondary`', 'Обидва заявляють `primary` або Dual-Active > 0'],
          ['`show vpc consistency-parameters global`', 'Глобальний паритет Type-1/Type-2', 'Усі рядки `success`, Local == Peer', 'Розбіжність STP/QoS/`peer-switch`'],
          ['`show port-channel summary`', 'Обʼєднання LAG і статус учасників', '`Po(SU)` та учасники `(P)`', '`(SD)`, `(I)` individual або `(s)` suspended'],
          ['`show lacp neighbor`', 'LACP partner Sys-ID і здоровʼя PDU', 'Partner Sys-ID збігається на обох peer-ах', 'Немає partner PDU або розбіжність Sys-ID'],
          ['`show spanning-tree`', 'STP Root, Bridge Assurance і петлі', '`FWD` на vPC, `Network` BA здоровий', '`BKN` (збій BA) або неочікуваний `BLK`'],
          ['`show mac address-table` / `show interface trunk`', 'L2-пересилання та фільтрація транка VLAN', 'MAC вивчені на `Po<N>`; VLAN пересилаються', 'Флапінг MAC або відсутній VLAN на одному транку']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після оновлення Peer-2 виходить онлайн, `show vpc brief` показує `up`, але половина продакшн VLAN 400 періодично відмовляє по стійці',
          causes: [
            'Інженер пропустив порівняння `show interface trunk` і `show vpc consistency-parameters interface port-channel <N>` під час післясервісної перевірки.',
            'Невідповідність Type-2 `Allowed VLANs` або відсутній VLAN на Peer-2 залишилися непоміченими, поки `show vpc brief` виглядав зеленим.'
          ],
          resolution: [
            'Виконайте `show interface trunk`, `show vpc consistency-parameters interface port-channel <N>` і `show vlan brief` на обох Peer-1 і Peer-2.',
            'Додайте відсутній VLAN 400 до дозволених списків транка Peer-2 (`switchport trunk allowed vlan add 400`), перш ніж переходити до Peer-1.'
          ]
        },
        {
          symptom: 'Першочергове оновлення Peer-2 спричинило неочікуваний простій критичного кластера баз даних, попри те що Peer-1 був повністю здоровий',
          causes: [
            'Інженер пропустив `show vpc orphan-ports` перед перезавантаженням Peer-2.',
            'Резервний NIC кластера БД був підключений як single-homed orphan-порт на Peer-2 (або помилково заведений лише в Peer-2 замість dual-homed LACP).'
          ],
          resolution: [
            'Проводьте аудит `show vpc orphan-ports` перед кожним вікном обслуговування й завчасно повідомляйте/перемикайте single-homed навантаження.',
            'Після інциденту переведіть single-homed NIC критичних баз даних на dual-homed LACP Port-Channel-и `vpc <id>`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Наскрізне поетапне оновлення vPC і тренування пошуку несправностей за 9 командами',
        objectives: [
          'Виконати повний 2-вузловий чек-лист поетапного обслуговування NX-OS',
          'Ізолювати 5 впроваджених несправностей, використовуючи лише 9 стандартних команд верифікації'
        ],
        steps: [
          'Напишіть точний впорядкований 10-кроковий чек-лист для патчингу NX-OS на живій парі Nexus 93180YC-FX3 vPC (включно з L3-дренажем, аудитом orphan, оновленням спершу Secondary та міжвузловою точкою валідації).',
          'Зіставте кожен із 5 сліпих симптомів — (1) `BKN` Bridge Assurance, (2) `(I)` individual port, (3) `peer is not reachable`, (4) Type-2 VLAN mismatch, (5) Split-Brain — із точною командою з пакета 9 команд, яка найшвидше доводить першопричину.',
          'Визначте точний тригер відкату, якщо Peer-2 не пройде післясервісну валідацію.'
        ]
      },
      interviewQA: [
        {
          q: 'Який peer vPC слід завжди дренувати й оновлювати першим під час планового вікна обслуговування NX-OS, і як перевірити, який саме це комутатор?',
          a: 'B1-B2: Завжди дренуйте й оновлюйте Operational Secondary першим — перевіряючи через `show vpc role`, а не припускаючи за іменем хоста чи пріоритетом у конфігу. Деталі Senior: Оскільки вибір ролей vPC є непреемптивним, `N9K-1` (`role priority 100`) насправді може бути `primary, operational secondary`. Попередній запуск `show vpc role` запобігає випадковому перезавантаженню Operational Primary і підтверджує, що Operational Secondary можна безпечно оновити, поки Operational Primary лишається стабільним.'
        },
        {
          q: 'Чому слід дренувати маршрутизацію Layer 3 (`BGP` graceful maintenance / `OSPF` max-metric) ДО вимкнення портів-учасників vPC або перезавантаження листа Nexus?',
          a: 'B1-B2: Щоб верхні маршрутизатори Spine/core припинили надсилати зворотний трафік north-south на цей комутатор до падіння його нижніх лінків vPC. Деталі Senior: Якщо вимкнути vPC або різко перезавантажитися, поки BGP/OSPF усе ще оголошує цей лист активним ECMP next-hop, зворотні пакети продовжуватимуть прибувати, доки не спливуть hold-таймери маршрутизації — спричиняючи зайві втрати пакетів. Плавний дренаж L3 спершу чисто переносить потоки на peer.'
        },
        {
          q: 'Якщо `show vpc brief` звітує всі Port-Channel-и `up` і `Consistency status: success`, які дві команди все одно виявлять тихий blackholing транка VLAN?',
          a: 'B1-B2: `show interface trunk` і `show vpc consistency-parameters interface port-channel <N>`! Деталі Senior: Памʼятайте, що параметр транка `Allowed VLANs` належить до Type-2 — тому `show vpc brief` лишається `up`, навіть якщо на одному peer-і бракує VLAN 400! Порівняння `show interface trunk` (`Vlans allowed and active in management domain` / `spanning tree forwarding state`) між Peer-1 і Peer-2 миттєво викриває тихе розходження VLAN.'
        },
        {
          q: 'Яка одна операційна помилка є найнебезпечнішою між оновленням Peer-2 і переходом до оновлення Peer-1?',
          a: 'B1-B2: Негайне перезавантаження Peer-1 без очікування завершення таймера `delay restore` на Peer-2, збіжності маршрутизації та перевірок узгодженості vPC. Деталі Senior: Якщо Peer-1 перезавантажиться, поки Peer-2 досі перебуває в `delay restore` або не має маршрутів BGP / VLAN, ви перетворите поетапне оновлення одного комутатора на повний блекаут стійки. Завжди перевіряйте `show vpc brief`, `show ip route summary` і `show vpc consistency-parameters global` на Peer-2 перед втручанням у Peer-1.'
        }
      ]
    },
    {
      title: 'Produkcyjne utrzymanie vPC, sekwencjonowanie drenażu i podręcznik systematycznej diagnostyki',
      designBrief:
        'Przeprowadzaj niskowpływowe prace serwisowe Nexus vPC z użyciem deterministycznego drenażu ruchu (sprawdzenia `bgp graceful-shutdown` / `vpc orphan-port` / sekwencjonowanie `reload`) oraz diagnozuj awarie systematycznie za pomocą 9 podstawowych poleceń weryfikacyjnych NX-OS.',
      overview:
        '**Przeznaczenie i architektura:** Bezpieczne utrzymanie Nexus vPC i szybki triaż incydentów opierają się na **powtarzalnej sekwencji**, a nie zgadywaniu. Przed przeładowaniem peera vPC w celu aktualizacji NX-OS lub wymiany sprzętu inżynierowie muszą sprawdzić kondycję Peer-Keepalive, zweryfikować `show vpc role` (pamiętając o rolach bez wywłaszczania!), przeprowadzić audyt single-homed `show vpc orphan-ports`, czysto zdrenować routing Layer 3 (`BGP` graceful shutdown / `OSPF` max-metric) **przed** wyłączeniem vPC oraz zwalidować po restarcie `delay restore` + spójność Type-1/Type-2. Podczas trwających awarii ustrukturyzowana metodologia poleceń z góry w dół (`show vpc`, `show vpc brief`, `show vpc role`, `show vpc consistency-parameters global`, `show port-channel summary`, `show lacp neighbor`, `show spanning-tree`, `show mac address-table`, `show interface trunk`) w kilka minut izoluje usterki warstwy fizycznej, LACP, spójności, STP lub płaszczyzny przekazywania.',
      keyConcepts: [
        {
          term: 'Przedserwisowe bramki bezpieczeństwa (zanim dotkniesz któregokolwiek peera)',
          detail:
            'Nigdy nie rozpoczynaj serwisu bez zaliczenia 5 kontroli na **obu** przełącznikach: (1) `show vpc brief` -> `Peer adjacency formed ok` i zero `Local Suspended VLANs`; (2) `show vpc peer-keepalive` -> `peer is alive` (nigdy nie aktualizuj z martwym Keepalive!); (3) `show vpc role` -> potwierdź faktycznego Operational Primary vs Operational Secondary (aktualizuj **Operational Secondary jako pierwszego**); (4) `show vpc consistency-parameters global` -> wszystkie wiersze `success`; (5) `show vpc orphan-ports` -> powiadom/przełącz wszelkie single-homed hosty na docelowym peerze.'
        },
        {
          term: 'Sekwencja płynnego drenażu ruchu (najpierw L3, potem L2)',
          detail:
            'Dlaczego drenować routing L3 *przed* zrzuceniem portów L2 vPC? Jeśli zrestartujesz lub wyłączysz vPC natychmiast, gdy BGP/OSPF nadal przyciąga powrotny ruch north-south do tego przełącznika, pakiety w locie będą ginąć aż do wygaśnięcia timerów hold IGP/BGP! Najpierw zastosuj `router bgp` `graceful-maintenance` / `shutdown` (lub OSPF `max-metric router-lsa`), potwierdź, że ruch z góry czysto przeszedł na ocalałego peera (liczniki `show interface` spadają niemal do zera), wykonaj `checkpoint pre-maint` + `copy running-config startup-config`, i dopiero wtedy zdrenuj/przeładuj docelowy przełącznik Nexus.'
        },
        {
          term: 'Systematyczna metodologia triażu 9 poleceń i uwagi platformowe',
          detail:
            'Szybko klasyfikuj incydenty: **Domain/Role/Keepalive** (`show vpc`, `show vpc brief`, `show vpc role`), **Spójność** (`show vpc consistency-parameters global`), **LAG/LACP** (`show port-channel summary`, `show lacp neighbor`), **Pętle/Topologia** (`show spanning-tree`) oraz **Przekazywanie Data-Plane** (`show mac address-table`, `show interface trunk`). Zawsze weryfikuj zgodność aktualizacji NX-OS dla konkretnej platformy (`show install all impact`) i zamroź zmiany konfiguracji w trakcie okien kroczącej aktualizacji N/N+1.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bramki weryfikacji i odzyskiwania między Peer-2 a Peer-1',
          detail:
            'Nigdy nie przechodź bezpośrednio od aktualizacji Peer-2 do aktualizacji Peer-1! Po powrocie Peer-2 zaczekaj na zakończenie `delay restore` (`120–150s`), potwierdź, że `show vpc brief` raportuje wszystkie vPC jako `up` na Peer-2, zweryfikuj brak niezgodności w `show vpc consistency-parameters global` + `vlans`, potwierdź zgodność `show bgp`/`show ip route summary` i `show ip arp summary` z Peer-1 oraz usuń polityki drenażu BGP/OSPF przed dotknięciem Peer-1.'
        },
        {
          title: 'Zachowanie przy awariach, gdy utrzymanie pomija kroki drenażu',
          detail:
            'Pominięcie `show vpc orphan-ports` zaskakuje single-homed hosty zarządzania/pamięci masowej; pominięcie `show vpc peer-keepalive` grozi split-brainem przy wahnięciu Peer-Link; pominięcie drenażu L3 powoduje krótkie straty north-south podczas konwergencji BGP/OSPF; a edycja konfiguracji w połowie aktualizacji tworzy niezgodności Type-1/Type-2 między wersjami NX-OS N i N+1.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie przeładowuj Peer-1, dopóki Peer-2 nie przejdzie w 100% poaktualizacyjnych bramek walidacji L2/L3/vPC/spójności i nie przeniesie czysto ruchu produkcyjnego, i nigdy nie wprowadzaj zmian w running-config na żadnym przełączniku, gdy para tymczasowo działa na różnych wersjach NX-OS.'
        },
        {
          title: 'Deterministyczna strategia wycofania (Rollback)',
          detail:
            'Rollback: zapisz `checkpoint pre-maint` oraz `copy running-config startup-config` na obu przełącznikach przed drenażem. Jeśli Peer-2 nie przejdzie walidacji po aktualizacji NX-OS lub zmianie serwisowej, pozostaw Peer-1 nietkniętego do obsługi 100% ruchu produkcyjnego, utrzymuj Peer-2 zdrenowanego (`graceful-maintenance` / wyłączone vPC, jeśli niestabilny), przywróć konfigurację przez `rollback running-config checkpoint pre-maint` lub cofnij `boot nxos` do poprzedniego sprawdzonego obrazu na Peer-2 przed ponownym dopuszczeniem ruchu.'
        }
      ],
      cliTitles: [
        'Produkcyjny pakiet przedserwisowy i systematycznego triażu 9 poleceń (Simulated evidence)',
        'Sekwencja płynnego drenażu przed restartem i tworzenia punktu kontrolnego (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wszystkie 9 poleceń diagnostycznych wykonuje się czysto na obu peerach Nexus (`show vpc`, `show vpc brief`, `show vpc role`, `show vpc consistency-parameters global`, `show port-channel summary`, `show lacp neighbor`, `show spanning-tree`, `show mac address-table`, `show interface trunk`), a `graceful-maintenance activate` drenuje przepływy L3 north-south przed restartem peera bez gwałtownych strat pakietów.',
      comparisonTable: {
        title: 'Systematyczna macierz izolacji usterek vPC za pomocą 9 poleceń',
        headers: ['Polecenie', 'Izolowana warstwa awarii', 'Zdrowy sygnał', 'Czerwona flaga'],
        rows: [
          ['`show vpc` / `show vpc brief`', 'Domena, Peer-Link, Keepalive, stan vPC', 'Sąsiedztwo `ok`, Keepalive `alive`, 0 zawieszonych VLAN-ów', 'Peer-Link `down`, zawieszone porty lub VLAN-y'],
          ['`show vpc role`', 'Sprawdzenie Primary/Secondary i Split-Brain', '1 `operational primary`, 1 `operational secondary`', 'Oba zgłaszają `primary` lub Dual-Active > 0'],
          ['`show vpc consistency-parameters global`', 'Globalna spójność Type-1/Type-2', 'Wszystkie wiersze `success`, Local == Peer', 'Niezgodność STP/QoS/`peer-switch`'],
          ['`show port-channel summary`', 'Agregacja LAG i status członków', '`Po(SU)` i członkowie `(P)`', '`(SD)`, `(I)` individual lub `(s)` suspended'],
          ['`show lacp neighbor`', 'LACP partner Sys-ID i kondycja PDU', 'Partner Sys-ID zgodny na obu peerach', 'Brak partner PDU lub niezgodny Sys-ID'],
          ['`show spanning-tree`', 'STP Root, Bridge Assurance i pętle', '`FWD` na vPC, `Network` BA zdrowy', '`BKN` (awaria BA) lub nieoczekiwane `BLK`'],
          ['`show mac address-table` / `show interface trunk`', 'Przekazywanie L2 i filtrowanie trunka VLAN', 'MAC nauczone na `Po<N>`; VLAN-y przekazują', 'Flapping MAC lub brakujący VLAN na jednym trunku']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po aktualizacji Peer-2 wraca online, `show vpc brief` pokazuje `up`, ale połowa produkcyjnego VLAN 400 okresowo zawodzi w szafie',
          causes: [
            'Inżynier pominął porównanie `show interface trunk` oraz `show vpc consistency-parameters interface port-channel <N>` w bramce poaktualizacyjnej.',
            'Niezgodność Type-2 `Allowed VLANs` lub brakujący VLAN na Peer-2 pozostały niezauważone, podczas gdy `show vpc brief` wyglądał zielono.'
          ],
          resolution: [
            'Uruchom `show interface trunk`, `show vpc consistency-parameters interface port-channel <N>` oraz `show vlan brief` na obu Peer-1 i Peer-2.',
            'Dodaj brakujący VLAN 400 do list dozwolonych trunka Peer-2 (`switchport trunk allowed vlan add 400`) przed przejściem do Peer-1.'
          ]
        },
        {
          symptom: 'Aktualizacja Peer-2 jako pierwszego spowodowała nieoczekiwaną awarię krytycznego klastra baz danych, mimo że Peer-1 był całkowicie zdrowy',
          causes: [
            'Inżynier pominął `show vpc orphan-ports` przed przeładowaniem Peer-2.',
            'Zapasowa karta NIC klastra DB była podłączona jako single-homed port orphan na Peer-2 (lub błędnie okablowana tylko do Peer-2 zamiast dual-homed LACP).'
          ],
          resolution: [
            'Przeprowadzaj audyt `show vpc orphan-ports` przed każdym oknem serwisowym i najpierw powiadamiaj/przełączaj obciążenia single-homed.',
            'Po incydencie zmigruj single-homed NIC krytycznych baz danych na dual-homed Port-Channele LACP `vpc <id>`.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Kompleksowa aktualizacja krocząca vPC i ćwiczenie usterek z 9 poleceń',
        objectives: [
          'Wykonać kompletną 2-węzłową listę kontrolną kroczącego serwisu NX-OS',
          'Odizolować 5 wstrzykniętych usterek przy użyciu wyłącznie 9 standardowych poleceń weryfikacji'
        ],
        steps: [
          'Napisz dokładną uporządkowaną 10-krokową listę kontrolną łatania NX-OS na żywej parze Nexus 93180YC-FX3 vPC (z uwzględnieniem drenażu L3, audytu orphan, aktualizacji Secondary jako pierwszego oraz międzywęzłowej bramki walidacji).',
          'Przyporządkuj każdy z 5 ślepych objawów — (1) `BKN` Bridge Assurance, (2) `(I)` individual port, (3) `peer is not reachable`, (4) Type-2 VLAN mismatch, (5) Split-Brain — do dokładnego polecenia z pakietu 9 poleceń, które najszybciej dowodzi przyczyny źródłowej.',
          'Określ dokładny wyzwalacz wycofania (rollback), jeśli Peer-2 nie przejdzie walidacji po aktualizacji.'
        ]
      },
      interviewQA: [
        {
          q: 'Którego peera vPC należy zawsze drenować i aktualizować jako pierwszego podczas planowego okna serwisowego NX-OS i jak sprawdzić, który to przełącznik?',
          a: 'B1-B2: Zawsze drenuj i aktualizuj Operational Secondary jako pierwszego — weryfikując przez `show vpc role` zamiast zgadywać z nazwy hosta czy priorytetu w konfiguracji. Szczegóły Senior: Ponieważ elekcja ról vPC nie wywłaszcza, `N9K-1` (`role priority 100`) może w rzeczywistości być `primary, operational secondary`. Uruchomienie najpierw `show vpc role` zapobiega przypadkowemu przeładowaniu Operational Primary i potwierdza, że Operational Secondary można bezpiecznie zaktualizować, gdy Operational Primary pozostaje stabilny.'
        },
        {
          q: 'Dlaczego należy drenować routing Layer 3 (`BGP` graceful maintenance / `OSPF` max-metric) PRZED wyłączeniem portów członkowskich vPC lub restartem leafa Nexus?',
          a: 'B1-B2: Aby górne routery Spine/rdzeniowe przestały wysyłać powrotny ruch north-south do tego przełącznika, zanim spadną jego dolne łącza vPC. Szczegóły Senior: Jeśli wyłączysz vPC lub zrestartujesz się gwałtownie, gdy BGP/OSPF nadal ogłasza ten leaf jako aktywny ECMP next-hop, pakiety powrotne nadal będą przybywać aż do wygaśnięcia timerów hold routingu — powodując możliwe do uniknięcia straty pakietów. Płynny drenaż L3 najpierw czysto przenosi przepływy na peera.'
        },
        {
          q: 'Jeśli `show vpc brief` raportuje wszystkie Port-Channele jako `up` i `Consistency status: success`, jakie dwa polecenia nadal wykryją cichy blackholing trunka VLAN?',
          a: 'B1-B2: `show interface trunk` oraz `show vpc consistency-parameters interface port-channel <N>`! Szczegóły Senior: Pamiętaj, że `Allowed VLANs` na trunku to parametr Type-2 — więc `show vpc brief` pozostaje `up`, nawet jeśli na jednym peerze brakuje VLAN 400! Porównanie `show interface trunk` (`Vlans allowed and active in management domain` / `spanning tree forwarding state`) między Peer-1 i Peer-2 natychmiast ujawnia cichy dryf VLAN-ów.'
        },
        {
          q: 'Jaki jest pojedynczy najgroźniejszy błąd operacyjny między aktualizacją Peer-2 a przejściem do aktualizacji Peer-1?',
          a: 'B1-B2: Natychmiastowe przeładowanie Peer-1 bez zaczekania na zakończenie timera `delay restore` na Peer-2, konwergencji routingu oraz sprawdzeń spójności vPC. Szczegóły Senior: Jeśli Peer-1 zrestartuje się, gdy Peer-2 wciąż jest w `delay restore` lub brakuje mu tras BGP/VLAN-ów, zamieniasz kroczącą aktualizację jednego przełącznika w całkowitą awarię szafy. Zawsze zweryfikuj `show vpc brief`, `show ip route summary` i `show vpc consistency-parameters global` na Peer-2, zanim dotkniesz Peer-1.'
        }
      ]
    }
  );
})();
