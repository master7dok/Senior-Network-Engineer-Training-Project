// Localized Batch 5C.1 Cisco ISE 3.3/3.4 Architecture, AAA, RADIUS/RadSec, TACACS+ & EAP Internals (Part 2: Topics 5-12)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE/ISE syntax, daemon names, protocol attributes, and acronyms remain strictly in English.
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

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // -------------------------------------------------------------------------
  // 5. ise34-patch-upgrade-split-vs-full
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise34-patch-upgrade-split-vs-full',
    {
      title: 'Оновлення життєвого циклу ISE 3.3 до 3.4: Split проти Full Upgrade, передпольотні перевірки URT та Hot Patches',
      designBrief:
        'Виконуйте низькоризикові оновлення та цикли патчингу Cisco ISE 3.3 до 3.4, опанувавши валідацію Upgrade Readiness Tool (URT), фазовану послідовність Split Upgrade, міграції Backup-Restore та Hot Patch / ZTP-патчинг у ISE 3.4.',
      overview:
        'Оновлення розподіленого розгортання Cisco ISE — це не просто перезавантаження ПЗ, а оркестрована міграція схеми бази даних та передача персон між вузлами PAN, MnT, pxGrid і PSN. Вибір між оновленням на місці **Full Upgrade**, двофазним **Split Upgrade** (спроєктованим для збереження доступності RADIUS шляхом утримання половини PSN у роботі, поки Secondary PAN оновлюється і підвищується в ролі) або міграцією **Backup-Restore Migration** на чисті ВМ 3.4 визначає як тривалість вікна обслуговування, так і реальну швидкість відкату.',
      keyConcepts: [
        {
          term: 'Передпольотна валідація Upgrade Readiness Tool (URT)',
          detail:
            'Обовʼязковий пакет попередньої перевірки, що запускається на Primary PAN (`application configure ise` / GUI), клонує й тестує оновлення схеми на вашій живій БД, перевіряє запас диска `/opt`, термін дії системних сертифікатів (`>= 90 days`), цілісність DNS/NTP, підключення до AD та некоректні користувацькі словники ще до втручання в продакшн.'
        },
        {
          term: 'Split Upgrade (поетапне переключення між двома розгортаннями)',
          detail:
            'Розділяє кластер на оновлене розгортання Deployment B (`Secondary PAN` -> оновлюється й підвищується до нового Primary PAN + виділені `MnT/pxGrid` + `PSN Wave 1`), поки `PSN Wave 2` залишається активною у старому Deployment A для обслуговування NAD. Після перевірки Wave 1 решта PSN і старий PAN оновлюються та приєднуються назад. Мінімізує простій, але забороняє зміни політик під час розділеного вікна.'
        },
        {
          term: 'Full Upgrade проти міграції Backup-Restore на чистих ВМ',
          detail:
            'Full Upgrade виконується послідовно на місці (`Secondary PAN` -> `PSNs` -> `Primary PAN`) із більшим сумарним вікном простою. Свіжа **Backup-Restore Migration** розгортає чисті ВМ ISE 3.4 паралельно з кластером 3.3, відновлює Configuration Backup на новий Primary PAN 3.4 і переводить NAD або замінює вузли — забезпечуючи миттєвий відкат на незачеплені ВМ 3.3.'
        },
        {
          term: 'Патчинг ISE 3.4, Hot Patches та попереднє завантаження (Pre-Staging)',
          detail:
            'ISE 3.4 розділяє кумулятивні номерні патчі (які потребують перезапуску застосунку/вузла) від точкових **Hot Patches** (вузьких виправлень безпеки/помилок із мінімальним перериванням сервісу) і підтримує автоматизований багато-вузловий pre-staging патчів із GUI/CLI (завантаження з `repository` -> перевірка контрольної суми -> поетапне встановлення).'
        },
        {
          term: 'Межі відкату: до підвищення ролі (Pre-Promotion) проти після підвищення',
          detail:
            'Під час Split Upgrade, доки не оновлено решту PSN старої версії, ви ще можете повернути пріоритет NAD на старі PSN або зняти реєстрацію оновлених вузлів. Щойно ВСІ вузли мігрували й стару схему виведено з експлуатації, відкат потребує відновлення передоновлювального Configuration Backup на цільовій базовій версії.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: у Split Upgrade **Secondary PAN** завжди оновлюється ПЕРШИМ та автоматично підвищується до Primary PAN нового розгортання цільової версії, тоді як старий Primary PAN тимчасово ізолюється до оновлення в останню чергу. Поясніть, що за правильного розподілу NAD між PSN Wave 1 і Wave 2 з коректними `automate-tester` / `deadtime` кінцеві пристрої плавно перемикаються між версіями без втрати доступу в кампусі.',
        'Передумови: запустіть `URT` у межах `48 hours` до вікна змін та усуньте кожен блокер (`Trust Certificates`, `Disk Space >= 200 GB free`, `Invalid AD Join`, `Replication Healthy`); зробіть ОБОХ — свіжий зашифрований Configuration Backup ТА Operational Backup поза вузлами на SFTP/S3; заморозьте всі зміни політик/ERS і вимкніть PAN Auto-Failover перед стартом.',
        'Обмеження платформи: прямі шляхи оновлення залежать від вихідної версії (`ISE 3.1/3.2/3.3 -> ISE 3.4` підтримуються напряму; `ISE 2.7/3.0` вимагають проміжних кроків або Backup-Restore); під час Split Upgrade зміни політик на оновленому PAN НЕ реплікуються назад на PSN старої версії, а тривалість split-режиму має залишатися короткою (години, ніколи не тижні).',
        'Попередження про операційний ризик: залишення **PAN Auto-Failover** увімкненим або зміна Authorization Policies посеред Split Upgrade породжує конфліктні бази політик або split-brain підвищення ролі; так само оновлення вузла ISE, чий `System Certificate` прострочений або не містить записів `SAN`, ламає міжвузлову реєстрацію TLS після оновлення.',
        'Детермінований відкат: для **Backup-Restore Migration** тримайте старий кластер 3.3 увімкненим (або акуратно ізольованим) до проходження 48-годинного спостереження — відкат просто повертає пріоритети RADIUS на NAD назад до IP PSN 3.3. Для **In-Place/Split Upgrade** виконайте відкат ВМ/вузла до стану перед оновленням (або чисту переінсталяцію базової версії + відновлення зашифрованого Configuration Backup та пакета `include-adeos`).'
      ],
      cliTitles: [
        'CLI-підготовка оновлення ISE 3.3/3.4, перевірка репозиторію та команди патчингу',
        'Послідовність Split Upgrade та контрольоване перемикання хвиль PSN на Catalyst NAD'
      ],
      expected:
        'Simulated evidence: `show version` підтверджує `3.4.0.608` із встановленим Patch `2`, `show disks` показує `72%` вільного простору на `/opt`, а під час Split Upgrade `show aaa servers` демонструє, як `ise-psn2 (3.4)` безшовно перебирає трафік автентифікації, поки `ise-psn1 (3.3)` оновлюється у Wave 2.',
      comparisonTable: {
        title: 'Порівняння методологій оновлення Cisco ISE',
        headers: ['Метод оновлення', 'Безперервність автентифікації', 'Швидкість і безпека відкату', 'Найкраща корпоративна відповідність'],
        rows: [
          ['Split Upgrade (GUI/CLI)', 'Висока (PSN Wave 2 залишається активною під час оновлення Wave 1)', 'Помірна (після завершення Wave 2 потрібне відновлення бекапу)', 'Великі розподілені кластери з потребою плавного переключення'],
          ['Full Upgrade (In-Place)', 'Низька / короткий простій під час послідовної міграції БД', 'При збої потрібна свіжа інсталяція + відновлення бекапу', 'Малі та середні інсталяції з погодженим вікном простою'],
          ['Backup-Restore на нових ВМ', 'Найвища (старий кластер працює паралельно без змін)', 'Миттєва (переведення NAD/VIP назад на старий кластер 3.3)', 'Оновлення апаратного забезпечення/ВМ або критичні ядра з нульовою толерантністю до ризику'],
          ['ISE 3.4 Hot Patching', 'Мінімальна область перезапуску на кожному вузлі', 'Швидкий (`patch remove` CLI)', 'Точкові виправлення PSIRT/CVE між кумулятивними патчами']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'URT або оновлення ISE 3.3->3.4 переривається під час попередніх перевірок із помилкою `Insufficient disk space on /opt` або `System Certificate validation error`',
          causes: [
            'Старі журнали MnT, залишкові пакети `.tar.gz` у `/opt/backup` / `localdisk` або core dumps вичерпали вільне місце.',
            'Сертифікат `Admin` або `EAP` вузла прострочився чи мав невідповідні записи FQDN/SAN.'
          ],
          resolution: [
            'Видаліть застарілі локальні пакети оновлення через `delete disk:/...`, очистьте старі операційні архіви MnT і переконайтеся, що `show disks` показує `>= 40%` / `200 GB+` вільного місця.',
            'Оновіть і привʼяжіть валідні системні сертифікати, підписані CA, на всіх вузлах перед повторним запуском URT.'
          ]
        },
        {
          symptom:
            'Після завершення Phase 1 Split Upgrade щойно оновлені PSN 3.4 відхиляють корпоративних користувачів 802.1X із помилкою `AD connection failed`',
          causes: [
            'Оновлений вузол 3.4 змінив обліковий запис машини / зсув часу Kerberos або вимагав вилучення `RC4` (типи шифрування Kerberos `AES`), що конфліктувало зі старою політикою домену AD.',
            'Або правила міжмережевого екрана заблокували порти AD/DNS під час перебудови нової ВМ/IP.'
          ],
          resolution: [
            'Відкрийте `Administration > Identity Management > Active Directory > Diagnostic Tool` на оновленому PSN, повторно перевірте статус домену (`Leave/Rejoin` у разі розсинхронізації пароля машини) та підтвердьте підтримку `AES128/AES256` Kerberos у домені.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому під час Cisco ISE Split Upgrade спершу оновлюють Secondary PAN, а не Primary PAN?',
          a: 'Першочергове оновлення Secondary PAN зберігає активний Primary PAN у стабільному/незмінному стані, поки Secondary PAN мігрує схему Oracle і підвищує себе до Primary PAN оновленого розгортання. Якщо на Wave 1 трапиться збій схеми чи сертифікатів, незачеплені оригінальний Primary PAN і PSN Wave 2 залишаються працездатними.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco наполегливо вимагає запускати Upgrade Readiness Tool (URT) перед кожним великим оновленням ISE, навіть коли місця на диску вдосталь?',
          a: 'URT виконує офлайнову симуляцію оновлення цільової схеми бази Oracle на клоні вашої реальної продакшн-БД, виявляючи приховані пошкоджені записи, конфліктні атрибути словників, прострочені сертифікати та зламані доменні підключення AD ще до модифікації жодного робочого вузла.',
          difficulty: 'Senior'
        },
        {
          q: 'У яких сценаріях головний архітектор обере міграцію Backup-Restore на чисті ВМ ISE 3.4 замість оновлення на місці Split Upgrade?',
          a: 'При переході через кілька мажорних версій (наприклад, `3.0 -> 3.4`), одночасній зміні профілів обчислювальних ресурсів/дисків ВМ, міграції зі старого обладнання SNS на нові гіпервізори чи хмару, або коли бізнес вимагає миттєвого відкату без переінсталяції шляхом утримання старого кластера увімкненим паралельно.',
          difficulty: 'Principal'
        },
        {
          q: 'Які два стани конфігурації НІКОЛИ не можна залишати увімкненими чи змінювати під час активного ISE Split Upgrade?',
          a: 'По-перше, перед розділенням потрібно вимкнути `PAN Auto-Failover`, щоб вузли не ініціювали несподівані перемикання ролей посеред оновлення. По-друге, адміністратори повинні заморозити всі зміни політик, NAD і записи ERS/OpenAPI, оскільки правки в оновленому розгортанні не синхронізуються назад на PSN старої версії, які ще обслуговують користувачів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проведення передпольотних перевірок URT та репетиція готовності Split проти Backup-Restore',
        objectives: [
          'Перевірити звʼязність із SFTP-репозиторієм, запас дискового простору та здоровʼя URT перед оновленням.',
          'Перевірити звітність про підготовлені патчі та версію через ADE-OS CLI.'
        ],
        steps: [
          'Налаштуйте SFTP-репозиторій (`SFTP_UPGRADES`) в ISE та переконайтеся, що `show repository SFTP_UPGRADES` коректно показує завантажені пакети.',
          'Виконайте `application upgrade prepare` із пакетом URT і проаналізуйте кожен рядок попереджень та помилок.',
          'Створіть повний зашифрований Configuration Backup, перевірте цілісність контрольної суми та відпрацюйте перевірку `show version` / `show application status ise` після патчингу.'
        ]
      }
    },
    {
      title: 'Aktualizacje cyklu życia ISE 3.3 do 3.4: Split vs Full Upgrade, testy wstępne URT oraz Hot Patches',
      designBrief:
        'Realizuj aktualizacje Cisco ISE 3.3 do 3.4 oraz cykle łatania o niskim ryzyku poprzez opanowanie walidacji Upgrade Readiness Tool (URT), sekwencjonowania faz Split Upgrade, migracji Backup-Restore i mechanizmu Hot Patch / ZTP w ISE 3.4.',
      overview:
        'Aktualizacja rozproszonego wdrożenia Cisco ISE to nie zwykły restart oprogramowania, lecz orkiestrowana migracja schematu bazy danych oraz przekazanie ról między węzłami PAN, MnT, pxGrid i PSN. Wybór między aktualizacją w miejscu **Full Upgrade**, dwufazowym **Split Upgrade** (zaprojektowanym w celu zachowania dostępności RADIUS dzięki utrzymaniu połowy węzłów PSN w trybie online podczas aktualizacji i promocji Secondary PAN) lub migracją **Backup-Restore Migration** na świeże maszyny VM 3.4 decyduje zarówno o czasie okna serwisowego, jak i rzeczywistej szybkości wycofania zmian.',
      keyConcepts: [
        {
          term: 'Walidacja wstępna Upgrade Readiness Tool (URT)',
          detail:
            'Obowiązkowy pakiet przedaktualizacyjny uruchamiany na Primary PAN (`application configure ise` / GUI), który klonuje i testuje aktualizację schematu na żywej bazie danych, sprawdza zapas przestrzeni na `/opt`, ważność certyfikatów systemowych (`>= 90 days`), spójność DNS/NTP, integrację AD oraz niepoprawne słowniki niestandardowe przed dotknięciem środowiska produkcyjnego.'
        },
        {
          term: 'Split Upgrade (krocząca migracja między dwoma wdrożeniami)',
          detail:
            'Dzieli klaster na zaktualizowane wdrożenie Deployment B (`Secondary PAN` -> zaktualizowany i promowany na nowy Primary PAN + dedykowane `MnT/pxGrid` + `PSN Wave 1`), podczas gdy `PSN Wave 2` pozostaje aktywna w starym Deployment A obsługując urządzenia NAD. Po weryfikacji Wave 1 pozostałe PSN i stary PAN są aktualizowane i dołączane z powrotem. Minimalizuje to przestój, lecz zabrania zapisu polityk w trakcie okna podziału.'
        },
        {
          term: 'Full Upgrade vs migracja Backup-Restore na czystych maszynach VM',
          detail:
            'Full Upgrade przebiega sekwencyjnie w miejscu (`Secondary PAN` -> `PSNs` -> `Primary PAN`) przy dłuższym łącznym przestoju serwisowym. Świeża **Backup-Restore Migration** stawia czyste maszyny VM ISE 3.4 równolegle z klastrem 3.3, odtwarza Configuration Backup na nowy Primary PAN 3.4 i przepina NAD lub podmienia węzły — zapewniając natychmiastowy powrót do nietkniętych maszyn VM 3.3.'
        },
        {
          term: 'Łatanie ISE 3.4, Hot Patches oraz Pre-Staging',
          detail:
            'ISE 3.4 oddziela kumulatywne patche numerowane (wymagające restartu aplikacji/węzła) od celowanych poprawek **Hot Patches** (wąskich łat bezpieczeństwa/błędów nakładanych z minimalną przerwą usług) oraz wspiera zautomatyzowane przygotowanie pakietów na wielu węzłach z GUI/CLI (pobranie z `repository` -> weryfikacja sumy kontrolnej -> instalacja etapowa).'
        },
        {
          term: 'Granice rollbacku: Pre-Promotion vs Post-Promotion',
          detail:
            'Podczas Split Upgrade, zanim zostaną zaktualizowane pozostałe PSN starej wersji, nadal można przywrócić priorytety NAD na stare PSN lub wyrejestrować zaktualizowane węzły. Po migracji WSZYSTKICH węzłów i wycofaniu starego schematu rollback wymaga odtworzenia Configuration Backup sprzed aktualizacji na docelowej wersji bazowej.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w scenariuszu Split Upgrade **Secondary PAN** jest zawsze aktualizowany jako PIERWSZY i automatycznie promowany na Primary PAN nowego wdrożenia w wersji docelowej, podczas gdy stary Primary PAN zostaje tymczasowo odizolowany i aktualizowany na końcu. Wyjaśnij, że gdy urządzenia NAD są rozłożone między PSN Wave 1 i Wave 2 z poprawnymi parametrami `automate-tester` / `deadtime`, punkty końcowe płynnie przełączają się między wersjami bez utraty dostępu w kampusie.',
        'Warunki wstępne: uruchom `URT` w ciągu `48 hours` przed oknem zmiany i usuń każdą blokadę (`Trust Certificates`, `Disk Space >= 200 GB free`, `Invalid AD Join`, `Replication Healthy`); zabezpiecz ZARÓWNO świeży zaszyfrowany Configuration Backup, jak i Operational Backup poza urządzeniami na SFTP/S3; zamroź wszelkie edycje polityk/ERS i wyłącz PAN Auto-Failover przed rozpoczęciem.',
        'Ograniczenia platformy: bezpośrednie ścieżki aktualizacji zależą od wersji źródłowej (`ISE 3.1/3.2/3.3 -> ISE 3.4` wspierane bezpośrednio; `ISE 2.7/3.0` wymagają kroków pośrednich lub Backup-Restore); w czasie Split Upgrade zmiany polityk na zaktualizowanym PAN NIE replikują się wstecz do PSN starej wersji, a czas trwania trybu split musi pozostać krótki (godziny, nigdy tygodnie).',
        'Ostrzeżenie o ryzyku operacyjnym: pozostawienie włączonego **PAN Auto-Failover** lub modyfikowanie Authorization Policies w połowie Split Upgrade tworzy sprzeczne bazy polityk albo promocję split-brain; podobnie aktualizacja węzła ISE z wygasłym certyfikatem `System Certificate` lub brakiem wpisów `SAN` zrywa po aktualizacji rejestrację TLS między węzłami.',
        'Deterministyczny rollback: przy **Backup-Restore Migration** utrzymuj stary klaster 3.3 włączony (lub bezpiecznie odizolowany) do zakończenia 48-godzinnej obserwacji — rollback polega na prostym przełączeniu priorytetów RADIUS w NAD z powrotem na adresy IP PSN 3.3. Przy **In-Place/Split Upgrade** wykonaj przywrócenie VM/węzła sprzed aktualizacji (albo czystą reinstalację wersji bazowej + odtworzenie zaszyfrowanego Configuration Backup wraz z pakietem `include-adeos`).'
      ],
      cliTitles: [
        'Przygotowanie aktualizacji ISE 3.3/3.4 z CLI, weryfikacja repozytorium oraz polecenia łatania',
        'Sekwencja Split Upgrade oraz kontrolowane przełączenie fal PSN na przełączniku Catalyst NAD'
      ],
      expected:
        'Simulated evidence: `show version` potwierdza wersję `3.4.0.608` z zainstalowanym Patch `2`, `show disks` potwierdza `72%` wolnej przestrzeni na `/opt`, a podczas Split Upgrade `show aaa servers` pokazuje, że `ise-psn2 (3.4)` płynnie przejmuje ruch uwierzytelniania, gdy `ise-psn1 (3.3)` aktualizuje się w Wave 2.',
      comparisonTable: {
        title: 'Porównanie metodologii aktualizacji Cisco ISE',
        headers: ['Metoda aktualizacji', 'Ciągłość uwierzytelniania', 'Szybkość i bezpieczeństwo rollbacku', 'Najlepsze dopasowanie w firmie'],
        rows: [
          ['Split Upgrade (GUI/CLI)', 'Wysoka (PSN Wave 2 pozostaje aktywna podczas aktualizacji Wave 1)', 'Umiarkowana (po zakończeniu Wave 2 wymaga odtworzenia kopii zapasowej)', 'Duże klastry rozproszone wymagające kroczącego przełączenia'],
          ['Full Upgrade (In-Place)', 'Niska / krótka przerwa podczas sekwencyjnej migracji DB', 'W razie awarii wymaga świeżej instalacji + odtworzenia backupu', 'Małe i średnie wdrożenia dysponujące oknem serwisowym'],
          ['Backup-Restore na nowych VM', 'Najwyższa (stary klaster pracuje równolegle bez zmian)', 'Natychmiastowa (przełączenie NAD/VIP z powrotem na stary klaster 3.3)', 'Wymiana sprzętu/VM lub rdzenie sieci o zerowej tolerancji na ryzyko'],
          ['ISE 3.4 Hot Patching', 'Minimalny zakres restartu na każdym węźle', 'Szybki (`patch remove` CLI)', 'Celowane poprawki PSIRT/CVE między łatami zbiorczymi']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'URT lub aktualizacja ISE 3.3->3.4 przerywa działanie na etapie testów wstępnych z komunikatem `Insufficient disk space on /opt` albo `System Certificate validation error`',
          causes: [
            'Stare logi MnT, zaległe paczki `.tar.gz` w `/opt/backup` / `localdisk` lub zrzuty pamięci wyczerpały wolną przestrzeń.',
            'Certyfikat `Admin` lub `EAP` węzła wygasł albo miał niezgodne wpisy FQDN/SAN.'
          ],
          resolution: [
            'Usuń niepotrzebne lokalne pakiety aktualizacji poleceniem `delete disk:/...`, wyczyść stare archiwa operacyjne MnT i potwierdź w `show disks` co najmniej `>= 40%` / `200 GB+` wolnego miejsca.',
            'Odnów i podepnij ważne certyfikaty systemowe podpisane przez CA na wszystkich węzłach przed ponownym uruchomieniem URT.'
          ]
        },
        {
          symptom:
            'Po zakończeniu Phase 1 Split Upgrade świeżo zaktualizowane węzły PSN 3.4 odrzucają korporacyjnych użytkowników 802.1X błędem `AD connection failed`',
          causes: [
            'Zaktualizowany węzeł 3.4 zmienił konto maszyny / rozjazd zegara Kerberos albo wymusił usunięcie `RC4` (typy szyfrowania Kerberos `AES`) niezgodne ze starszą polityką domeny AD.',
            'Lub reguły zapory wycięły porty AD/DNS podczas odbudowy nowej VM/adresu IP.'
          ],
          resolution: [
            'Otwórz `Administration > Identity Management > Active Directory > Diagnostic Tool` na zaktualizowanym PSN, zweryfikuj ponownie stan dołączenia do AD (`Leave/Rejoin`, jeśli hasło konta maszyny się rozjechało) i potwierdź obsługę `AES128/AES256` Kerberos w domenie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podczas Cisco ISE Split Upgrade w pierwszej kolejności aktualizowany jest Secondary PAN zamiast Primary PAN?',
          a: 'Aktualizacja Secondary PAN jako pierwszego utrzymuje aktywny Primary PAN w stabilnym stanie, podczas gdy Secondary PAN migruje schemat bazy Oracle i promuje się na Primary PAN zaktualizowanego wdrożenia. Dzięki temu w razie awarii schematu lub certyfikatów w Wave 1 nietknięty oryginalny Primary PAN oraz węzły PSN Wave 2 działają nadal bez zakłóceń.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco stanowczo wymaga uruchomienia Upgrade Readiness Tool (URT) przed każdą dużą aktualizacją ISE, nawet gdy wolne miejsce na dysku wygląda dobrze?',
          a: 'URT przeprowadza symulację offline docelowej aktualizacji schematu bazy Oracle na klonie rzeczywistej bazy produkcyjnej, ujawniając ukryte uszkodzone rekordy, sprzeczne atrybuty słowników, wygasłe certyfikaty oraz zepsute powiązania AD, zanim jakikolwiek węzeł produkcyjny zostanie zmodyfikowany.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy architekt klasy Principal wybierze migrację Backup-Restore na nowe maszyny VM ISE 3.4 zamiast aktualizacji w miejscu Split Upgrade?',
          a: 'Przy skoku przez kilka wersji głównych (np. `3.0 -> 3.4`), jednoczesnej zmianie wymiarowania CPU/RAM/dysków VM, migracji ze starego sprzętu SNS na nowsze hypervisory lub chmurę, albo gdy zarząd wymaga natychmiastowego rollbacku bez reinstalacji dzięki równoległej pracy dotychczasowego klastra.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakich dwóch stanów konfiguracji NIGDY nie wolno zostawiać włączonych ani modyfikować podczas trwającego ISE Split Upgrade?',
          a: 'Po pierwsze, przed podziałem należy wyłączyć `PAN Auto-Failover`, aby węzły nie wywołały niekontrolowanych promocji w połowie aktualizacji. Po drugie, administratorzy muszą zamrozić wszystkie zapisy polityk, NAD oraz API ERS/OpenAPI, ponieważ zmiany na zaktualizowanym wdrożeniu nie replikują się wstecz do PSN starszej wersji wciąż obsługujących użytkowników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie testów wstępnych URT oraz próba gotowości Split vs Backup-Restore',
        objectives: [
          'Zweryfikować łączność z repozytorium SFTP, zapas miejsca na dysku oraz poprawność testów wstępnych URT.',
          'Sprawdzić raportowanie przygotowanych łat oraz wersji w ADE-OS CLI.'
        ],
        steps: [
          'Skonfiguruj repozytorium SFTP (`SFTP_UPGRADES`) w ISE i potwierdź, że `show repository SFTP_UPGRADES` poprawnie wyświetla przygotowane pakiety.',
          'Uruchom `application upgrade prepare` z pakietem URT i przeanalizuj każdy wiersz ostrzeżeń oraz błędów.',
          'Wykonaj pełny zaszyfrowany Configuration Backup, zweryfikuj sumę kontrolną oraz przećwicz walidację `show version` / `show application status ise` po nałożeniu łatki.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. ise-backup-restore-cfg-operational-dr
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-backup-restore-cfg-operational-dr',
    {
      title: 'Архітектура Backup & Restore у Cisco ISE: Configuration проти Operational DB, системні сертифікати та відновлення DR',
      designBrief:
        'Проєктуйте відтворюване аварійне відновлення (DR) Cisco ISE з використанням резервних копій Configuration проти Operational, збереженням ключів ADE-OS і системних сертифікатів, зовнішніх репозиторіїв SFTP/NFS/AWS S3 та суворою послідовністю повторного приєднання вузлів.',
      overview:
        'Створення запланованих резервних копій Cisco ISE без розуміння межі між **Configuration Backup**, **Operational Backup**, **ADE-OS System Certificates** та **Active Directory Machine Accounts** породжує хибну впевненість, яка руйнується під час реальної аварії ЦОД. У ISE 3.3/3.4 Configuration Backup потрібно відновлювати на ідентичний за версією й назвою Primary PAN до перебудови чи повторної реєстрації вторинних вузлів — а втрата парольної фрази шифрування чи експортів `include-adeos` CLI/сертифікатів блокує ваше власне відновлення.',
      keyConcepts: [
        {
          term: 'Configuration Backup проти Operational Backup',
          detail:
            '`Configuration Backup` (знімається на Primary PAN) фіксує Policy Sets, NAD, Identity Stores, конфігурації ERS/OpenAPI, внутрішні кінцеві пристрої та ISE CA/System Certs (при шифруванні ключем). `Operational Backup` (знімається на MnT) зберігає історичні журнали RADIUS/TACACS+ і аналітичні звіти — ніколи не відновлюйте гігантські Operational DB лише для повернення доступності автентифікації.'
        },
        {
          term: 'Ключ шифрування, ADE-OS (`include-adeos`) та збереження ланцюжка сертифікатів',
          detail:
            'ISE вимагає ключ шифрування для кожного бекапу; втрата цієї парольної фрази робить архів `.tar.gpg` назавжди непридатним до відновлення! Крім того, відновлення на чистий пристрій вимагає збігу IP/hostname/DNS (або явного перевипуску сертифікатів після відновлення) та експорту мережевих налаштувань `ADE-OS` (`backup ... ade-os`) чи шаблонів Infrastructure-as-Code.'
        },
        {
          term: 'Зовнішні репозиторії: SFTP, NFS та AWS S3 (ISE 3.3/3.4)',
          detail:
            'Ніколи не зберігайте бекапи виключно на `localdisk` — втрата диска або гіпервізора знищить і ISE, і його резервні копії. Налаштовуйте шифровані зовнішні репозиторії `SFTP` або нативний `AWS S3` (`ISE 3.3/3.4`) та перевіряйте сповіщення про доступність сховища.'
        },
        {
          term: 'Обовʼязковий порядок відновлення DR між розподіленими персонами',
          detail:
            'Відновлюйте Configuration Backup ЛИШЕ на автономний/чистий **Primary PAN** із точно такою ж версією та рівнем патчів ISE. Щойно PAN чисто завантажиться, **зніміть реєстрацію** недоступних мертвих сусідніх вузлів (`Deployment > Nodes`), потім розгорніть свіжі вузли MnT/PSN/pxGrid, приєднайте їх до Primary PAN і повторно введіть кожен PSN в Active Directory.'
        },
        {
          term: 'Нюанси Active Directory та зовнішньої PKI після відновлення',
          detail:
            'Облікові дані приєднання до домену AD (паролі облікових записів компʼютерів) зберігаються повузлово та періодично ротуються; після відновлення бекапу віком понад 30 днів або розгортання свіжих ВМ PSN необхідно виконати `Leave/Rejoin` в Active Directory Identity Stores, перш ніж запрацюють запити EAP-TLS/TEAP/MSCHAPv2.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розділяйте RTO (виживання автентифікації) та RPO (збереження політик і журналів). PSN автономно переживають втрату PAN годинами й днями, тож відновлення DR пріоритезує підняття Primary PAN із найсвіжішого нічного Configuration Backup (`10–30 minutes` на restore), перевірку сертифікатів AD/PKI/System і синхронізацію справних PSN — тоді як MnT Operational Backups відновлюються асинхронно на MnT без затримки доступу до мережі.',
        'Передумови: документуйте точну збірку ISE + номери встановлених патчів поруч із кожним бекапом; тестуйте читання/запис репозиторію; депонуйте парольну фразу шифрування бекапів у корпоративному сховищі секретів (`HashiCorp Vault` / PAM); знімайте `show running-config` (`ADE-OS`) та експортуйте System Certificates із приватними ключами окремо як подвійну страховку.',
        'Обмеження платформи: відновлення Configuration Backup на **іншу базову версію ISE** або інший рівень патчів (де різняться схеми БД) не пройде валідацію; відновлення бекапу PAN на вузол з **іншим hostname/FQDN** ламає вбудовані системні сертифікати `Admin`/`EAP`, якщо їх не перегенерувати; запуск бекапів у піки штормів автентифікації конкурує за дисковий ввід-вивід, якщо не винесений у позапікові години.',
        'Попередження про операційний ризик: відновлення застарілого Configuration Backup на Primary PAN, поки існуючі Secondary PAN / PSN залишаються зареєстрованими зі свіжішими серійними номерами кінцевих пристроїв чи сертифікатів, спричиняє конфлікти реплікації або інвалідує нещодавно видані клієнтські сертифікати BYOD/ISE CA.',
        'Детермінований відкат: проводьте регулярні **щоквартальні навчання з відновлення DR** в ізольованій лабораторній підмережі (`ise.lab.internal`) для перевірки парольної фрази, збігу версій і часу відновлення; якщо продакшн-відновлення на замінному PAN перервалося на півдорозі, очистьте замінний вузол через `application reset-config ise`, перевірте точний збіг версії/патчу та перезапустіть `restore` із перевіреного архіву `.tar.gpg`.'
      ],
      cliTitles: [
        'CLI-резервування конфігурації ISE 3.4, резервування ADE-OS та перевірка відновлення',
        'Послідовність аварійного відновлення Primary PAN та пост-відновлювальної перевірки AD'
      ],
      expected:
        'Simulated evidence: `show backup history` фіксує успішне завантаження зашифрованих архівів `.tar.gpg` конфігурації (`CFG10`) та операційних даних (`OPS10`) до `SFTP_DR_VAULT`, а `restore` на узгодженому за патчем `ise-pan1-dr` чисто відновлює базу політик Oracle і внутрішнє сховище сертифікатів.',
      comparisonTable: {
        title: 'Порівняння типів та охоплення резервних копій Cisco ISE',
        headers: ['Артефакт резервування', 'Джерельна персона', 'Захоплений вміст', 'Роль у відновленні та таймінг'],
        rows: [
          ['Configuration Backup (`CFG`)', 'Лише Primary PAN', 'Policy sets, NADs, IDs, RBAC, ISE CA & System Certs', 'Обовʼязковий перший крок DR-відновлення (пріоритет RTO)'],
          ['Operational Backup (`OPS`)', 'Лише Primary MnT', 'Live Logs RADIUS/TACACS+, звіти, історична БД posture', 'Відновлення для аудиту/форензики після запуску PAN/PSN'],
          ['ADE-OS System Config (`show run`)', 'Кожен вузол ISE', 'Hostname, IP/підмережа, статичні маршрути, DNS, NTP, URL репозиторіїв', 'Відтворює мережевий шар ОС перед запуском `restore`'],
          ['Приватний експорт System Cert', 'PAN / Повузловий', 'PKCS#12 (`.pfx`) сертифікати Admin, EAP, pxGrid, SAML + ключі', 'Аварійна страховка за потреби перегенерації FQDN/сертифікатів вузла']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Команда відновлення DR `restore` миттєво аварійно завершується з помилкою `Backup file version/patch mismatch` або `Invalid decryption key`',
          causes: [
            'Свіжу відновлювальну ВМ було встановлено на `ISE 3.4 Patch 0`, тоді як архів `.tar.gpg` знято з `ISE 3.4 Patch 2`.',
            'Парольна фраза, введена під час `restore`, не збіглася із депонованим ключем шифрування (або кінцевий пробіл/екранування оболонки її спотворили).'
          ],
          resolution: [
            'Встановіть точно таку ж базову версію ISE ТА рівень патчів на цільовому вузлі (`show version` має збігатися з метаданими джерела), а потім повторно запустіть `restore` із точною депонованою парольною фразою.'
          ]
        },
        {
          symptom:
            'Після відновлення Primary PAN із бекапу в резервному ЦОД усі PSN провалюють TLS-реєстрацію (`Peer certificate verification failed`)',
          causes: [
            'Відновлений PAN успадкував сертифікати, підписані під старі IP/SAN або застарілий ланцюжок внутрішнього ISE CA, тоді як нові PSN мали невідповідні імена хостів чи недовірені проміжні CA.',
            'Або час NTP на свіжій ВМ відхилився більш ніж на `5 minutes` від дат чинності CA.'
          ],
          resolution: [
            'Перевірте, чи `show ntp` і `nslookup` (`A` + `PTR`) відповідають FQDN відновленого вузла, підтвердьте наявність довірених CA у `System Certificates` і випустіть нові System Certificates, підписані корпоративним Sub-CA, для всіх замінних вузлів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco ISE Configuration Backup НІКОЛИ не можна відновлювати напряму на Secondary PAN або PSN у живому розподіленому кластері?',
          a: 'ISE Configuration Backup захоплює авторитетну базу Oracle, якою володіє Primary PAN. Відновлення на автономний/чистий вузол у ролі Primary PAN формує чисте джерело істини; після відновлення вцілілі або заново розгорнуті Secondary PAN, MnT і PSN приєднуються й отримують репліку зверху вниз від цього Primary PAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Які критичні дані ВСЕ ЩЕ відсутні після відновлення Configuration Backup, якщо інженер забув експортувати конфіги ADE-OS і перевірити доменні підключення AD?',
          a: 'Configuration Backup відновлює політики застосунку ISE, однак щойно встановлені ВМ потребують конфігурації IP/маршрутизації/DNS/NTP на рівні ОС (`ADE-OS`), а паролі компʼютерних облікових записів у контролерах домену AD, ротовані з дати бекапу, провалюватимуть Kerberos-автентифікацію, доки оператори не виконають `Leave/Rejoin` на кожному PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому відокремлення `Configuration Backup` від `Operational Backup` кардинально скорочує Mean Time to Recovery (MTTR) під час великої аварії ЦОД?',
          a: 'Операційні бази MnT зазвичай розростаються до сотень гігабайтів історичних записів syslog і сесій, перенесення та переіндексація яких триває годинами. Конфігураційні бекапи порівняно невеликі (`1–10 GB`), що дає змогу Primary PAN і PSN швидко відновити повний контроль доступу до мережі, поки аналітика MnT відновлюється окремо згодом.',
          difficulty: 'Senior'
        },
        {
          q: 'Що трапиться, якщо організація шифрує бекапи ISE без депонування ключа шифрування та втрачає Primary PAN?',
          a: 'ISE симетрично шифрує всі архіви `.tar.gpg` цим ключем (включно з убудованими обліковими даними та приватними ключами внутрішнього CA). Без парольної фрази навіть Cisco TAC не зможе розшифрувати архів — це змусить повністю відбудовувати всі політики з нуля.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка зашифрованого бекапу ISE, зовнішнього сховища SFTP та відновлення в пісочниці',
        objectives: [
          'Налаштувати зовнішній репозиторій SFTP/S3 і перевірити успішність зашифрованих бекапів Configuration + Operational.',
          'Перевірити послідовність версійно-узгодженого `restore` в ізольованій пісочниці.'
        ],
        steps: [
          'Створіть `SFTP_DR_VAULT`, перевірте `show repository SFTP_DR_VAULT` та виконайте зашифрований бекап `ise-config`.',
          'Зафіксуйте `show running-config` (`ADE-OS`) і `show version` разом із метаданими файлу бекапу.',
          'На ізольованому лабораторному PAN тієї ж версії запустіть `restore` із `SFTP_DR_VAULT` і перевірте policy sets, сертифікати та діагностику AD.'
        ]
      }
    },
    {
      title: 'Architektura Backup & Restore w Cisco ISE: Configuration vs Operational DB, certyfikaty systemowe i odzyskiwanie DR',
      designBrief:
        'Projektuj powtarzalne odzyskiwanie po awarii (DR) w Cisco ISE, wykorzystując kopie Configuration vs Operational, ochronę kluczy ADE-OS i certyfikatów systemowych, zewnętrzne repozytoria SFTP/NFS/AWS S3 oraz rygorystyczną kolejność ponownego dołączania węzłów.',
      overview:
        'Wykonywanie cyklicznych kopii zapasowych Cisco ISE bez zrozumienia granicy między **Configuration Backup**, **Operational Backup**, **ADE-OS System Certificates** oraz **Active Directory Machine Accounts** buduje złudne poczucie bezpieczeństwa, które pęka przy realnej awarii Data Center. W ISE 3.3/3.4 Configuration Backup musi zostać odtworzony na identycznym pod względem wersji i nazwy Primary PAN przed odbudową lub ponowną rejestracją węzłów podrzędnych — a utrata hasła szyfrowania lub eksportów `include-adeos` CLI/certyfikatów blokuje własne odzyskiwanie.',
      keyConcepts: [
        {
          term: 'Configuration Backup vs Operational Backup',
          detail:
            '`Configuration Backup` (wykonywany na Primary PAN) zapisuje Policy Sets, urządzenia NAD, Identity Stores, konfiguracje ERS/OpenAPI, wewnętrzne punkty końcowe oraz certyfikaty ISE CA/System Certs (gdy szyfrowany kluczem). `Operational Backup` (wykonywany na MnT) obejmuje historyczne logi RADIUS/TACACS+ i raporty analityczne — nigdy nie odtwarzaj ogromnych baz Operational DB tylko po to, aby przywrócić dostępność uwierzytelniania.'
        },
        {
          term: 'Klucz szyfrowania, ADE-OS (`include-adeos`) i zachowanie łańcucha certyfikatów',
          detail:
            'ISE wymaga klucza szyfrowania dla każdej kopii zapasowej; utrata tego hasła sprawia, że archiwum `.tar.gpg` staje się trwale nieodzyskiwalne! Dodatkowo odtworzenie na świeżym urządzeniu wymaga zgodności IP/hostname/DNS (lub jawnego ponownego wydania certyfikatów po restore) oraz eksportu ustawień sieciowych `ADE-OS` (`backup ... ade-os`) albo szablonów Infrastructure-as-Code.'
        },
        {
          term: 'Zewnętrzne repozytoria: SFTP, NFS i AWS S3 (ISE 3.3/3.4)',
          detail:
            'Nigdy nie przechowuj kopii wyłącznie na `localdisk` — awaria dysku lub hypervisora niszczy zarówno ISE, jak i jego backupy. Konfiguruj szyfrowane zewnętrzne repozytoria `SFTP` lub natywne `AWS S3` (`ISE 3.3/3.4`) i monitoruj alerty osiągalności repozytorium.'
        },
        {
          term: 'Obowiązkowa kolejność odtwarzania DR w rozproszonych personach',
          detail:
            'Odtwarzaj Configuration Backup WYŁĄCZNIE na niezależnym/świeżym **Primary PAN** o identycznej wersji i poziomie łatek ISE. Gdy PAN uruchomi się czysto, **wyrejestruj** nieosiągalnych martwych sąsiadów (`Deployment > Nodes`), następnie postaw świeże węzły MnT/PSN/pxGrid, dołącz je do Primary PAN i ponownie dołącz każdy PSN do Active Directory.'
        },
        {
          term: 'Zastrzeżenia dotyczące Active Directory i zewnętrznego PKI po odtworzeniu',
          detail:
            'Poświadczenia dołączenia do domeny AD (hasła kont komputerów) istnieją osobno na każdym węźle i podlegają okresowej rotacji; po odtworzeniu kopii starszej niż 30 dni lub wdrożeniu świeżych VM PSN należy wykonać `Leave/Rejoin` w Active Directory Identity Stores, zanim zapytania EAP-TLS/TEAP/MSCHAPv2 zaczną działać.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: oddziel RTO (przeżywalność uwierzytelniania) od RPO (retencję polityk i logów). Węzły PSN autonomicznie przetrwają utratę PAN przez godziny i dni, więc przywracanie DR skupia się na podniesieniu Primary PAN z ostatniego nocnego Configuration Backup (`10–30 minutes` odtwarzania), weryfikacji AD/PKI/System certs oraz synchronizacji zdrowych PSN — podczas gdy MnT Operational Backups odtwarza się asynchronicznie na MnT bez opóźniania dostępu do sieci.',
        'Warunki wstępne: dokumentuj dokładny numer buildu ISE + zainstalowanych łatek obok każdej kopii zapasowej; testuj odczyt/zapis repozytorium; zdeponuj hasło szyfrowania backupów w firmowym skarbcu sekretów (`HashiCorp Vault` / PAM); zapisuj `show running-config` (`ADE-OS`) oraz eksportuj System Certificates wraz z kluczami prywatnymi osobno jako podwójne zabezpieczenie.',
        'Ograniczenia platformy: odtworzenie Configuration Backup na **inną bazową wersję ISE** lub inny poziom łatek (gdzie schematy DB odbiegają od siebie) kończy się błędem walidacji; odtworzenie backupu PAN z **innym hostname/FQDN** psuje osadzone certyfikaty systemowe `Admin`/`EAP` bez ich ponownego wystawienia; uruchamianie backupów w szczycie ruchu uwierzytelniania rywalizuje o I/O dysku, jeśli nie jest planowane poza godzinami szczytu.',
        'Ostrzeżenie o ryzyku operacyjnym: odtworzenie przestarzałego Configuration Backup na Primary PAN, gdy pozostałe Secondary PAN / PSN nadal pozostają zarejestrowane z nowszymi numerami seryjnymi punktów końcowych czy certyfikatów, wywołuje konflikty replikacji lub unieważnia niedawno wydane certyfikaty klienckie BYOD/ISE CA.',
        'Deterministyczny rollback: przeprowadzaj regularne **kwartalne ćwiczenia odtwarzania DR** w izolowanej podsieci laboratoryjnej (`ise.lab.internal`), aby potwierdzić poprawność hasła, zgodność wersji i czas przywrócenia; jeśli produkcyjny restore na zapasowym PAN zawiedzie w trakcie, wyczyść węzeł zastępczy poleceniem `application reset-config ise`, zweryfikuj dokładne dopasowanie wersji/łatki i ponów `restore` ze sprawdzonego archiwum `.tar.gpg`.'
      ],
      cliTitles: [
        'Kopia zapasowa konfiguracji ISE 3.4 w CLI, kopia ADE-OS oraz weryfikacja odtworzenia',
        'Sekwencja odtwarzania Primary PAN w DR i walidacji po odtworzeniu / AD'
      ],
      expected:
        'Simulated evidence: `show backup history` rejestruje pomyślnie zaszyfrowane wysyłki `.tar.gpg` konfiguracji (`CFG10`) i danych operacyjnych (`OPS10`) do `SFTP_DR_VAULT`, a polecenie `restore` na zgodnym pod względem łatki `ise-pan1-dr` czysto przywraca bazę polityk Oracle i wewnętrzny magazyn certyfikatów.',
      comparisonTable: {
        title: 'Porównanie typów i zakresu kopii zapasowych Cisco ISE',
        headers: ['Artefakt kopii', 'Persona źródłowa', 'Zakres przechwyconych danych', 'Rola i czas przy odtwarzaniu'],
        rows: [
          ['Configuration Backup (`CFG`)', 'Wyłącznie Primary PAN', 'Policy sets, NADs, IDs, RBAC, ISE CA & System Certs', 'Obowiązkowy pierwszy krok odtwarzania DR (priorytet RTO)'],
          ['Operational Backup (`OPS`)', 'Wyłącznie Primary MnT', 'Live Logs RADIUS/TACACS+, raporty, historyczna baza posture', 'Odtwarzanie dla zgodności/forensyki po uruchomieniu PAN/PSN'],
          ['ADE-OS System Config (`show run`)', 'Każdy węzeł ISE', 'Hostname, IP/podsieć, trasy statyczne, DNS, NTP, URL repozytoriów', 'Odtwarza konfigurację sieciową OS przed wykonaniem `restore`'],
          ['Eksport klucza prywatnego System Cert', 'PAN / Per węzeł', 'PKCS#12 (`.pfx`) certyfikaty Admin, EAP, pxGrid, SAML + klucze', 'Awaryjne ubezpieczenie w razie konieczności regeneracji FQDN/certyfikatu węzła']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Polecenie DR `restore` natychmiast przerywa pracę komunikatem `Backup file version/patch mismatch` lub `Invalid decryption key`',
          causes: [
            'Świeża maszyna VM do odzyskiwania została zainstalowana w wersji `ISE 3.4 Patch 0`, podczas gdy archiwum `.tar.gpg` wykonano na `ISE 3.4 Patch 2`.',
            'Hasło podane podczas `restore` nie zgadzało się ze zdeponowanym kluczem szyfrowania (lub dopisana spacja/znak ucieczki powłoki zmieniły ciąg).'
          ],
          resolution: [
            'Zainstaluj dokładnie tę samą bazową wersję ISE ORAZ poziom łatek na docelowym węźle (`show version` musi zgadzać się z metadanymi źródła), a następnie ponów `restore` przy użyciu dokładnego zdeponowanego hasła.'
          ]
        },
        {
          symptom:
            'Po odtworzeniu Primary PAN z kopii w zapasowym Data Center wszystkie węzły PSN odrzucają rejestrację TLS (`Peer certificate verification failed`)',
          causes: [
            'Odtworzony PAN odziedziczył certyfikaty wystawione pod stare adresy IP/SAN lub nieaktualny łańcuch wewnętrznego ISE CA, podczas gdy nowe PSN miały niezgodne nazwy hostów albo niezaufane pośrednie CA.',
            'Lub zegar NTP na świeżej VM rozjechał się o ponad `5 minutes` względem dat ważności CA.'
          ],
          resolution: [
            'Zweryfikuj, czy `show ntp` oraz `nslookup` (`A` + `PTR`) pasują do FQDN odtworzonego węzła, potwierdź certyfikaty Trusted CA w `System Certificates` i wystaw nowe System Certificates podpisane przez firmowe Sub-CA dla wszystkich zastępczych węzłów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco ISE Configuration Backup NIGDY nie może zostać odtworzony bezpośrednio na Secondary PAN lub PSN w działającym klastrze rozproszonym?',
          a: 'ISE Configuration Backup przechowuje autorytatywną bazę Oracle będącą własnością Primary PAN. Odtworzenie na niezależnym/świeżym węźle skonfigurowanym jako Primary PAN ustanawia czyste źródło prawdy; po zakończeniu odtwarzania ocalałe lub nowo zbudowane węzły Secondary PAN, MnT i PSN dołączają i replikują dane z tego Primary PAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakich krytycznych danych NADAL brakuje po odtworzeniu Configuration Backup, jeśli inżynier zapomniał wyeksportować konfigurację ADE-OS i zweryfikować powiązań Active Directory?',
          a: 'Configuration Backup odtwarza polityki aplikacji ISE, jednak świeżo zainstalowane VM wymagają konfiguracji IP/routingu/DNS/NTP w warstwie OS (`ADE-OS`), a hasła kont maszyn w kontrolerach domeny AD zrotowane od daty backupu będą odrzucać uwierzytelnianie Kerberos, dopóki operatorzy nie wykonają `Leave/Rejoin` na każdym PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego oddzielenie `Configuration Backup` od `Operational Backup` drastycznie skraca Mean Time to Recovery (MTTR) podczas dużej awarii Data Center?',
          a: 'Operacyjne bazy danych MnT rutynowo rosną do setek gigabajtów historycznych rekordów syslog/sesji, których transfer i reindeksacja trwają godzinami. Kopie konfiguracyjne są stosunkowo małe (`1–10 GB`), dzięki czemu Primary PAN i PSN mogą błyskawicznie przywrócić pełną kontrolę dostępu do sieci, podczas gdy analityka MnT jest odtwarzana osobno w dalszej kolejności.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli organizacja szyfruje backupy ISE bez zdeponowania klucza szyfrowania i utraci Primary PAN?',
          a: 'ISE szyfruje wszystkie archiwa `.tar.gpg` symetrycznie za pomocą tego klucza (łącznie z osadzonymi poświadczeniami i kluczami prywatnymi wewnętrznego CA). Bez hasła nawet Cisco TAC nie odszyfruje archiwum — wymusza to kompletną odbudowę polityk od zera.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja szyfrowanej kopii ISE, zewnętrznego skarbca SFTP i odtwarzania w piaskownicy',
        objectives: [
          'Skonfigurować zewnętrzne repozytorium SFTP/S3 i zweryfikować poprawne szyfrowane kopie Configuration + Operational.',
          'Przetestować sekwencję `restore` zgodną pod względem wersji w izolowanej piaskownicy.'
        ],
        steps: [
          'Utwórz `SFTP_DR_VAULT`, sprawdź `show repository SFTP_DR_VAULT` i wykonaj szyfrowaną kopię `ise-config`.',
          'Zapisz `show running-config` (`ADE-OS`) oraz `show version` obok metadanych pliku kopii zapasowej.',
          'Na izolowanym laboratoryjnym PAN tej samej wersji uruchom `restore` z `SFTP_DR_VAULT` i zweryfikuj policy sets, certyfikaty oraz diagnostykę AD.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. ise-ers-openapi-pxgrid-automation
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-ers-openapi-pxgrid-automation',
    {
      title: 'Автоматизація та обмін контекстом у ISE 3.4: ERS API, OpenAPI v1, pxGrid 2.0 та pxGrid Direct',
      designBrief:
        'Автоматизуйте Cisco ISE 3.4 бездоганно за допомогою сучасного REST OpenAPI (TCP/443), запобіжників лімітів застарілого ERS API (TCP/9060), моделі pub-sub pxGrid 2.0 WebSocket/STOMP та прийому CMDB через pxGrid Direct.',
      overview:
        'Корпоративна автоматизація NAC часто ламається, коли скрипти бомбардують Primary PAN неконтрольованими записами ERS або намагаються надсилати зміни конфігурації до PSN. Cisco ISE 3.4 відкриває чотири окремі площини інтеграції: застарілий **ERS** (`TCP/9060`) для CRUD-операцій із NAD/Endpoint/SGT, сучасний **ISE OpenAPI** (`TCP/443`) для розгортання, сертифікатів, наборів політик і ANC, **pxGrid 2.0** (`TCP/8910`) для потокової передачі сесій WebSocket/STOMP у реальному часі та SOAR-карантину, а також **pxGrid Direct** для нативного витягування CMDB без проміжного ПЗ.',
      keyConcepts: [
        {
          term: 'Застарілий ERS API (`TCP/9060`): ліміти швидкості та привʼязка до PAN',
          detail:
            'External RESTful Services (`ERS`) працює виключно на **Primary PAN** (вимкнений за замовчуванням; потрібно ввімкнути в `Admin > Settings > API Settings`) із жорсткими обмеженнями паралельності (`~5` одночасних викликів / низька стійкість до сплесків RPS) та пагінованими списками (`?size=100&page=1`). Перевищення паралельності повертає `HTTP 429` або підвищує затримку інтерфейсу PAN.'
        },
        {
          term: 'ISE 3.4 OpenAPI (`TCP/443`) — сучасна декларативна REST-поверхня',
          detail:
            'Замінює особливості XML/ERS нативними JSON-схемами OpenAPI 3.0 поверх стандартного `HTTPS/443` (`https://ise-pan1.ise.lab.internal/api/v1/...`), охоплюючи Policy Sets, Deployment/Upgrades, TrustSec, Certificates, масові/CRUD-операції з кінцевими пристроями та перевірки Active Directory/RADIUS із чистішою документацією Swagger і нативним RBAC.'
        },
        {
          term: 'pxGrid 2.0 (`TCP/8910` WebSockets + STOMP + mTLS)',
          detail:
            'Шина повідомлень publish-subscribe на виділених вузлах pxGrid, що дозволяє міжмережевим екранам (FMC/PAN-OS), SIEM/SOAR і платформам NDR підписуватися на `/topic/com.cisco.ise.session` (зіставлення IP-User-SGT) та `/topic/com.cisco.ise.radius.failure`, або виконувати REST-дії карантину ANC.'
        },
        {
          term: 'pxGrid Direct (отримання CMDB без проміжних агентів у ISE 3.3/3.4)',
          detail:
            'Вбудований конектор, який періодично витягує JSON-таблиці активів (власник активу, клас медичного пристрою, стан патчингу) із ServiceNow чи REST CMDB прямо в словники ISE Endpoint для безпосереднього використання в правилах Authorization Policy.'
        },
        {
          term: 'Тригери політик Adaptive Network Control (ANC) через API/pxGrid',
          detail:
            'Дозволяє платформам EDR/SOAR призначати `ANC Policy` (`Quarantine` / `ShutDown` / `PortBounce`) скомпрометованому MAC/IP, автоматично ініціюючи PSN CoA для переміщення кінцевого пристрою в ізольований карантинний VLAN/SGT без зміни статичної конфігурації комутаторів.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розрізняйте **мутації площини керування** (`ERS`/`OpenAPI`, спрямовані суворо на Primary PAN з експоненційним відступом на `429` і пагінацією) та **телеметрію контексту реального часу** (`pxGrid 2.0` WebSockets на виділених вузлах pxGrid). Ніколи не опитуйте `ERS` із міжмережевого екрана або циклу кожні 10 секунд для виявлення активних сесій IP-to-user — використовуйте `pxGrid 2.0` `SessionDirectory` або MnT API!',
        'Передумови: явно ввімкніть `ERS` і `OpenAPI` в `Administration > System > Settings > API Settings`, створіть виділені облікові записи API з мінімальними привілеями (`ERS Admin` / `ERS Operator` / `OpenAPI Role`) замість super-admin, перевірте клієнтські сертифікати mTLS (EKU `pxGrid`) для підписників pxGrid 2.0 та імпортуйте CA-сертифікати CMDB перед запуском `pxGrid Direct`.',
        'Обмеження платформи: ERS (`TCP/9060`) навʼязує низькі ліміти одночасних запитів (`~5` активних зʼєднань на PAN) і обмежує списки до `100` елементів на сторінку (`size=100`); OpenAPI (`TCP/443`) підтримує вищу пропускну здатність JSON, але записи все одно серіалізуються через базу Oracle на Primary PAN; кластери pxGrid 2.0 масштабуються до `4` вузлів pxGrid, підтримуючи десятки тисяч оновлень для споживачів за секунду.',
        'Попередження про операційний ризик: розгортання недросельованого playbook у SOAR, який масово надсилає оновлення MAC через `ERS` або стрімкі `ANC Quarantine` CoA одночасно для тисяч пристроїв, здатне перенаситити JVM-потоки PAN і викликати загальнокампусний шторм CoA; так само видалення активної `ANC Policy` без зняття призначень із хостів залишає завислий стан карантину.',
        'Детермінований відкат: обгортайте автоматизовані скрипти `ERS`/`OpenAPI` перевірками `--dry-run` diff і знімайте ISE Configuration Backup (або JSON-знімок обʼєктів) перед масовим API-імпортом; якщо помилковий SOAR `ANC Quarantine` ізолював справні підмережі, виконайте `clear` призначення ANC через `/api/v1/anc/clear` (або в GUI `Operations > Adaptive Network Control`) для миттєвого відновлення через CoA.'
      ],
      cliTitles: [
        'Запити автоматизації ISE 3.4 OpenAPI та ERS (читання, пагінація та керування ANC)',
        'Інтеграція сесій pxGrid 2.0 WebSocket/STOMP та верифікація через ISE CLI'
      ],
      expected:
        'Simulated evidence: OpenAPI `/api/v1/deployment/node` повертає чистий статус вузлів `Connected` через `TCP/443`, пагінований `ERS` повертає зрізи по 100 елементів через `TCP/9060`, а `show application status ise` підтверджує стан `running` усіх чотирьох демонів `pxGrid` (`Infrastructure`, `PubSub`, `Connection Manager`, `Controller`) на порту `TCP/8910`.',
      comparisonTable: {
        title: 'Програмні інтерфейси та канали обміну контекстом Cisco ISE 3.4',
        headers: ['Інтерфейс', 'Порт і протокол', 'Основний цільовий вузол', 'Оптимальний корпоративний сценарій'],
        rows: [
          ['ISE OpenAPI v1', '`TCP/443` HTTPS JSON', 'Primary PAN (деякі read API по всьому кластеру)', 'Сучасна автоматизація Policy Set, Deployment, Cert та Bulk API'],
          ['ERS REST API', '`TCP/9060` HTTPS JSON/XML', 'Виключно Primary PAN', 'Застарілий CRUD у Ansible/Terraform для NAD, SGT, Endpoint (`<= 5` паралельно)'],
          ['pxGrid 2.0', '`TCP/8910` WebSocket/STOMP (mTLS)', 'Виділені вузли pxGrid', 'Потокова передача IP/User/SGT у реальному часі до NGFW, SIEM, NDR і ANC'],
          ['pxGrid Direct', '`TCP/443` вихідний JSON Pull', 'Конектор PAN / PSN', 'Безагентна синхронізація атрибутів CMDB/ServiceNow у політики ISE']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Інвентаризаційний скрипт Ansible або Python, що синхронізує 4,000 комутаторів Catalyst в ISE, повертає `HTTP 429 Too Many Requests` або `504 Gateway Timeout` на `TCP/9060`',
          causes: [
            'Скрипт відкрив 20+ паралельних робочих потоків до `ERS` (`TCP/9060`), перевищивши ліміт Primary PAN у `~5` одночасних обробників ERS.',
            'Або скрипт пропустив пагінацію `size=100`, отримавши тайм-аут при спробі синхронно завантажити великі обʼєкти.'
          ],
          resolution: [
            'Обмежте паралельність до `<= 3–4` потоків із джитерним експоненційним відступом на `HTTP 429/503`, запровадьте пагінацію `size=100` або перенесіть підтримувані робочі процеси на bulk-ендпоінти `ISE 3.4 OpenAPI` на порту `TCP/443`.'
          ]
        },
        {
          symptom:
            'Інтеграція pxGrid 2.0 стороннього NGFW або SIEM зависає у статусі `Pending Approval` або розривається з `SSLHandshakeException` на `TCP/8910`',
          causes: [
            'Зовнішній клієнтський сертифікат не мав EKU `Client Authentication` + `Server Authentication` або його видавець CA був відсутній у ISE `Trusted Certificates`.',
            'Або було вимкнено `Automatic Approval` у `Administration > pxGrid Services > Settings`.'
          ],
          resolution: [
            'Імпортуйте ланцюжок клієнтського CA в `Trusted Certificates`, переконайтеся, що SAN/EKU сертифіката клієнта відповідають вимогам шаблону `pxGrid`, затвердьте клієнта в `pxGrid Services > Client Management` та перевірте `wss://ise-pxg1.ise.lab.internal:8910`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому конвеєр автоматизації Python, який записує NAD або Identity Groups в ISE, ЗАВЖДИ має звертатися до Primary PAN, а не балансувати API-виклики між PSN?',
          a: 'Primary PAN володіє авторитетною базою конфігурації Oracle, відкритою для запису; Secondary PAN і PSN зберігають репліковані копії лише для читання. Запити на запис, надіслані на PSN або Secondary PAN, зазнають невдачі або відхиляються, тоді як дросельовані виклики (`ERS` / `OpenAPI`) до Primary PAN гарантують чисту атомарну реплікацію по всьому кластеру.',
          difficulty: 'Senior'
        },
        {
          q: 'Що робить `pxGrid 2.0` (`TCP/8910`) фундаментально масштабованішим для передачі User-ID/SGT на NGFW, ніж періодичне опитування REST API `ERS` або `MnT`?',
          a: 'Періодичне опитування REST API змушує PAN/MnT ISE щокілька секунд серіалізувати десятки тисяч записів БД незалежно від того, чи відбулися зміни. `pxGrid 2.0` використовує постійний push-потік WebSocket/STOMP на виділених вузлах pxGrid, доставляючи в реальному часі лише інкрементальні дельти входу/виходу сесій та змін SGT.',
          difficulty: 'Principal'
        },
        {
          q: 'Як `pxGrid Direct` спрощує застосування політик для IoT/медичних/корпоративних активів у ISE 3.4 порівняно з розробкою власного клієнта pxGrid?',
          a: 'Замість створення й підтримки зовнішнього демона, що автентифікується через mTLS до pxGrid 2.0 та проштовхує атрибути всередину, `pxGrid Direct` дозволяє ISE нативно опитувати JSON-таблиці REST із ServiceNow чи внутрішніх CMDB за розкладом і напряму відкривати ці колонки CMDB як умови в Authorization Policy.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому клієнти автоматизації `ERS` повинні впроваджувати жорстке обмеження паралельності (`<= 4` потоків) та експоненційний відступ на `HTTP 429`?',
          a: 'Застарілий сервлет `ERS` на `TCP/9060` поділяє ресурси JVM Primary PAN і накладає жорстке обмеження паралельності на PAN (`~5` одночасних запитів). Запуск десятків одночасних потоків `POST`/`PUT` призводить до відмов `429 Too Many Requests` та ризикує сповільнити Admin UI і потоки реплікації політик.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Автоматизація запитів ISE 3.4 OpenAPI та перевірка стану pub-sub pxGrid 2.0',
        objectives: [
          'Перевірити доступ до `OpenAPI` та `ERS` API з RBAC-обмеженнями на Primary PAN.',
          'Підтвердити кінцеві точки WebSocket `pxGrid 2.0` і ланцюжки довіри сертифікатів.'
        ],
        steps: [
          'Увімкніть `ERS` та `OpenAPI` в `Administration > System > Settings > API Settings` і створіть обліковий запис API-адміністратора лише для читання.',
          'Виконайте виклик OpenAPI `GET /api/v1/deployment/node` через `TCP/443` і пагінований виклик `ERS` `GET /ers/config/endpoint?size=100&page=1` через `TCP/9060`.',
          'Перевірте `pxGrid Services > Client Management` і переконайтеся, що `show application status ise` підтверджує роботу всіх служб pxGrid на `TCP/8910`.'
        ]
      }
    },
    {
      title: 'Automatyzacja i wymiana kontekstu w ISE 3.4: ERS API, OpenAPI v1, pxGrid 2.0 oraz pxGrid Direct',
      designBrief:
        'Automatyzuj Cisco ISE 3.4 w sposób stabilny, wykorzystując nowoczesne REST OpenAPI (TCP/443), limity bezpieczeństwa starszego ERS API (TCP/9060), szynę pub-sub pxGrid 2.0 WebSocket/STOMP oraz pobieranie CMDB przez pxGrid Direct.',
      overview:
        'Korporacyjna automatyzacja NAC często zawodzi, gdy skrypty bombardują Primary PAN nielimitowanymi zapisami ERS albo próbują wypychać zmiany konfiguracji na węzły PSN. Cisco ISE 3.4 udostępnia cztery odrębne płaszczyzny integracji: starszy **ERS** (`TCP/9060`) do operacji CRUD na NAD/Endpoint/SGT, nowoczesne **ISE OpenAPI** (`TCP/443`) do wdrożeń, certyfikatów, zestawów polityk i ANC, **pxGrid 2.0** (`TCP/8910`) do strumieniowania sesji WebSocket/STOMP w czasie rzeczywistym i kwarantanny SOAR oraz **pxGrid Direct** do natywnego pobierania CMDB bez pośredniego middleware.',
      keyConcepts: [
        {
          term: 'Starsze ERS API (`TCP/9060`): limity współbieżności i powiązanie z PAN',
          detail:
            'External RESTful Services (`ERS`) działa wyłącznie na **Primary PAN** (domyślnie wyłączone; wymaga włączenia w `Admin > Settings > API Settings`) przy surowych limitach współbieżności (`~5` równoczesnych wywołań / niska tolerancja na skoki RPS) oraz stronicowanych listach (`?size=100&page=1`). Przekroczenie limitu zwraca `HTTP 429` lub pogarsza responsywność UI PAN.'
        },
        {
          term: 'ISE 3.4 OpenAPI (`TCP/443`) — nowoczesna deklaratywna warstwa REST',
          detail:
            'Zastępuje zawiłości XML/ERS natywnymi schematami JSON OpenAPI 3.0 przez standardowe `HTTPS/443` (`https://ise-pan1.ise.lab.internal/api/v1/...`), obejmując Policy Sets, Deployment/Upgrades, TrustSec, Certificates, operacje hurtowe/CRUD na punktach końcowych oraz testy Active Directory/RADIUS z przejrzystą dokumentacją Swagger i natywnym RBAC.'
        },
        {
          term: 'pxGrid 2.0 (`TCP/8910` WebSockets + STOMP + mTLS)',
          detail:
            'Magistrala publish-subscribe na dedykowanych węzłach pxGrid umożliwiająca zaporom (FMC/PAN-OS), systemom SIEM/SOAR i platformom NDR subskrypcję tematów `/topic/com.cisco.ise.session` (mapowania IP-User-SGT) oraz `/topic/com.cisco.ise.radius.failure` lub wywoływanie akcji kwarantanny ANC przez REST.'
        },
        {
          term: 'pxGrid Direct (pobieranie CMDB bez middleware w ISE 3.3/3.4)',
          detail:
            'Wbudowany konektor cyklicznie pobierający tabele zasobów JSON (właściciel zasobu, klasa urządzenia medycznego, stan łatek) z ServiceNow lub REST CMDB bezpośrednio do słowników ISE Endpoint w celu użycia wprost w regułach Authorization Policy.'
        },
        {
          term: 'Wyzwalacze polityk Adaptive Network Control (ANC) przez API/pxGrid',
          detail:
            'Pozwala platformom EDR/SOAR przypisać `ANC Policy` (`Quarantine` / `ShutDown` / `PortBounce`) do skompromitowanego adresu MAC/IP, automatycznie wywołując CoA z PSN w celu przeniesienia punktu końcowego do izolowanego VLAN/SGT kwarantanny bez modyfikacji statycznej konfiguracji przełączników.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: odróżnij **mutacje płaszczyzny sterowania** (`ERS`/`OpenAPI` kierowane ściśle na Primary PAN z wykładniczym wycofywaniem przy `429` i stronicowaniem) od **telemetrii kontekstu w czasie rzeczywistym** (`pxGrid 2.0` WebSockets kierowane do dedykowanych węzłów pxGrid). Nigdy nie odpytuj `ERS` z zapory lub pętli co 10 sekund, aby odkrywać aktywne sesje IP-to-user — użyj `pxGrid 2.0` `SessionDirectory` albo API MnT!',
        'Warunki wstępne: włącz jawnie `ERS` i `OpenAPI` w `Administration > System > Settings > API Settings`, utwórz dedykowane konta API o minimalnych uprawnieniach (`ERS Admin` / `ERS Operator` / `OpenAPI Role`) zamiast super-admin, zweryfikuj certyfikaty klienckie mTLS (`pxGrid` EKU) dla subskrybentów pxGrid 2.0 oraz zaimportuj certyfikaty CA baz CMDB przed uruchomieniem `pxGrid Direct`.',
        'Ograniczenia platformy: ERS (`TCP/9060`) narzuca niskie limity równoczesnych żądań (`~5` aktywnych połączeń na PAN) i ogranicza listy do `100` elementów na stronę (`size=100`); OpenAPI (`TCP/443`) zapewnia wyższą przepustowość JSON, lecz zapisy wciąż serializują się przez bazę Oracle Primary PAN; klastry pxGrid 2.0 skalują się do `4` węzłów pxGrid obsługujących dziesiątki tysięcy aktualizacji dla odbiorców na sekundę.',
        'Ostrzeżenie o ryzyku operacyjnym: wdrożenie nielimitowanego playbooka SOAR wysyłającego masowe aktualizacje MAC przez `ERS` lub gwałtowne żądania `ANC Quarantine` CoA jednocześnie dla tysięcy urządzeń może wysycić wątki JVM węzła PAN i wywołać kampusową burzę CoA; podobnie usunięcie aktywnej `ANC Policy` bez odpięcia punktów końcowych pozostawia nieaktualny stan kwarantanny.',
        'Deterministyczny rollback: otaczaj zautomatyzowane skrypty `ERS`/`OpenAPI` testami różnicowymi `--dry-run` i wykonuj ISE Configuration Backup (lub migawkę obiektów JSON) przed masowym importem API; jeśli błędna akcja SOAR `ANC Quarantine` odizoluje zdrowe podsieci, wywołaj `clear` przypisania ANC przez `/api/v1/anc/clear` (lub GUI `Operations > Adaptive Network Control`), aby wysłać natychmiastowy CoA przywracający dostęp.'
      ],
      cliTitles: [
        'Żądania automatyzacji ISE 3.4 OpenAPI i ERS (odczyt, stronicowanie oraz kontrola ANC)',
        'Integracja sesji pxGrid 2.0 WebSocket/STOMP i weryfikacja z poziomu ISE CLI'
      ],
      expected:
        'Simulated evidence: OpenAPI `/api/v1/deployment/node` zwraca czysty status węzłów `Connected` przez `TCP/443`, stronicowane `ERS` zwraca porcje po 100 obiektów przez `TCP/9060`, a `show application status ise` potwierdza status `running` wszystkich czterech demonów `pxGrid` (`Infrastructure`, `PubSub`, `Connection Manager`, `Controller`) na `TCP/8910`.',
      comparisonTable: {
        title: 'Interfejsy programistyczne i wymiany kontekstu Cisco ISE 3.4',
        headers: ['Interfejs', 'Port i protokół', 'Główny węzeł docelowy', 'Optymalne zastosowanie w firmie'],
        rows: [
          ['ISE OpenAPI v1', '`TCP/443` HTTPS JSON', 'Primary PAN (część API odczytu w całym klastrze)', 'Nowoczesna automatyzacja Policy Set, Deployment, Cert i Bulk API'],
          ['ERS REST API', '`TCP/9060` HTTPS JSON/XML', 'Wyłącznie Primary PAN', 'Starszy CRUD w Ansible/Terraform dla NAD, SGT, Endpoint (`<= 5` równocześnie)'],
          ['pxGrid 2.0', '`TCP/8910` WebSocket/STOMP (mTLS)', 'Dedykowane węzły pxGrid', 'Strumieniowanie IP/User/SGT w czasie rzeczywistym do NGFW, SIEM, NDR i ANC'],
          ['pxGrid Direct', '`TCP/443` wychodzący JSON Pull', 'Konektor PAN / PSN', 'Bezagentowa synchronizacja atrybutów CMDB/ServiceNow do polityk ISE']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Skrypt inwentaryzacyjny Ansible lub Python synchronizujący 4,000 przełączników Catalyst z ISE zwraca `HTTP 429 Too Many Requests` albo `504 Gateway Timeout` na `TCP/9060`',
          causes: [
            'Skrypt otworzył 20+ równoległych wątków roboczych do `ERS` (`TCP/9060`), przekraczając limit Primary PAN wynoszący `~5` równoczesnych wątków ERS.',
            'Lub skrypt pominął stronicowanie `size=100`, przekraczając limit czasu przy próbie synchronicznego pobrania dużych obiektów.'
          ],
          resolution: [
            'Ogranicz współbieżność do `<= 3–4` wątków z wykładniczym wycofywaniem i jitterem na `HTTP 429/503`, wymuś stronicowanie `size=100` lub zmigruj wspierane procesy na punkty końcowe bulk `ISE 3.4 OpenAPI` na `TCP/443`.'
          ]
        },
        {
          symptom:
            'Integracja pxGrid 2.0 zewnętrznego NGFW lub SIEM pozostaje w stanie `Pending Approval` albo rozłącza się z `SSLHandshakeException` na `TCP/8910`',
          causes: [
            'Zewnętrzny certyfikat klienta nie zawierał rozszerzeń EKU `Client Authentication` + `Server Authentication` albo jego wystawca CA nie istniał w ISE `Trusted Certificates`.',
            'Lub opcja `Automatic Approval` była wyłączona w `Administration > pxGrid Services > Settings`.'
          ],
          resolution: [
            'Zaimportuj łańcuch CA klienta do `Trusted Certificates`, upewnij się, że SAN/EKU certyfikatu klienta spełnia wymagania szablonu `pxGrid`, zatwierdź klienta w `pxGrid Services > Client Management` i przetestuj `wss://ise-pxg1.ise.lab.internal:8910`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego potok automatyzacji w Pythonie zapisujący NAD lub Identity Groups do ISE ZAWSZE musi kierować żądania do Primary PAN zamiast równoważyć wywołania API między węzłami PSN?',
          a: 'Primary PAN utrzymuje autorytatywną zapisywalną bazę konfiguracji Oracle; Secondary PAN i PSN przechowują replikowane kopie wyłącznie do odczytu. Żądania zapisu wysłane do PSN lub Secondary PAN kończą się błędem albo odrzuceniem, podczas gdy ograniczane wywołania (`ERS` / `OpenAPI`) do Primary PAN gwarantują spójną atomową replikację w całym klastrze.',
          difficulty: 'Senior'
        },
        {
          q: 'Co sprawia, że `pxGrid 2.0` (`TCP/8910`) jest fundamentalnie bardziej skalowalny dla zasilania NGFW mapowaniami User-ID/SGT niż odpytywanie REST API `ERS` czy `MnT`?',
          a: 'Cykliczne odpytywanie REST API zmusza PAN/MnT ISE do serializacji dziesiątek tysięcy rekordów bazy co kilka sekund niezależnie od tego, czy zaszły jakiekolwiek zmiany. `pxGrid 2.0` wykorzystuje stały strumień wypychany WebSocket/STOMP na dedykowanych węzłach pxGrid, dostarczając w czasie rzeczywistym wyłącznie przyrostowe delty logowań/wylogowań sesji oraz zmian SGT.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób `pxGrid Direct` upraszcza egzekwowanie polityk dla zasobów IoT/medycznych/korporacyjnych w ISE 3.4 w porównaniu z pisaniem własnego klienta pxGrid?',
          a: 'Zamiast budować i utrzymywać zewnętrznego demona uwierzytelnianego przez mTLS do pxGrid 2.0 i wpychającego atrybuty do środka, `pxGrid Direct` pozwala ISE natywnie odpytywać tabele JSON REST z ServiceNow lub wewnętrznych baz CMDB według harmonogramu i udostępniać te kolumny CMDB bezpośrednio jako warunki w Authorization Policy.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego klienci automatyzacji `ERS` muszą implementować rygorystyczne ograniczanie współbieżności (`<= 4` wątki) oraz wykładnicze wycofywanie przy `HTTP 429`?',
          a: 'Starszy serwlet `ERS` na `TCP/9060` współdzieli zasoby JVM Primary PAN i narzuca ciasne limity współbieżności na PAN (`~5` równoczesnych żądań). Odpalenie kilkudziesięciu równoległych wątków `POST`/`PUT` wyzwala odrzucenia `429 Too Many Requests` i grozi spowolnieniem Admin UI oraz wątków replikacji polityk.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Automatyzacja zapytań ISE 3.4 OpenAPI oraz weryfikacja stanu pub-sub pxGrid 2.0',
        objectives: [
          'Zweryfikować dostęp do `OpenAPI` i `ERS` API z uprawnieniami RBAC względem Primary PAN.',
          'Potwierdzić punkty końcowe WebSocket `pxGrid 2.0` oraz łańcuchy zaufania certyfikatów.'
        ],
        steps: [
          'Włącz `ERS` i `OpenAPI` w `Administration > System > Settings > API Settings` i utwórz konto administratora API tylko do odczytu.',
          'Wykonaj wywołanie OpenAPI `GET /api/v1/deployment/node` przez `TCP/443` oraz stronicowane wywołanie `ERS` `GET /ers/config/endpoint?size=100&page=1` przez `TCP/9060`.',
          'Sprawdź `pxGrid Services > Client Management` i zweryfikuj, że `show application status ise` potwierdza działanie wszystkich usług pxGrid na `TCP/8910`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. ise-telemetry-syslog-mnt-forensics
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-telemetry-syslog-mnt-forensics',
    {
      title: 'Спостережуваність та форензика в ISE: Messaging Service, Remote Syslog, TCP Dump і налагодження PrRT',
      designBrief:
        'Опануйте внутрішню механіку спостережуваності Cisco ISE 3.3/3.4 — транспорт ISE Messaging Service до MnT, пересилання Remote Syslog через TLS/TCP до SIEM, кільцеві буфери діагностичного TCP Dump та гігієну debug-логів PrRT/ISE-PSC.',
      overview:
        'Коли збій 802.1X зникає ще до потрапляння в MnT Live Logs — або коли панелі SIEM пропускають відмови автентифікації під час кампусного шторму — інженери мають заглядати глибше за зведену таблицю GUI. Cisco ISE 3.3/3.4 передає внутрішні події аудиту через шифровану службу **ISE Messaging Service** (`TCP/9093-9094`) на MnT, пересилає структуровані категорії CEF/Syslog через **TCP або TLS (`TCP/6514`)** на зовнішні SIEM та надає вбудовані засоби діагностики `TCP Dump` і `prrt-JNI` / `ise-psc.log` на кожному PSN.',
      keyConcepts: [
        {
          term: 'ISE Messaging Service (`TCP/9093-9094`) проти застарілого UDP/20514 Syslog',
          detail:
            'Сучасні кластери ISE 3.x доставляють журнали автентифікації, обліку та системи з PSN до колекторів MnT через надійний брокер `ISE Messaging Service` із TLS-захистом (`TCP/9093-9094`) замість ненадійного UDP — запобігаючи непомітним прогалинам у Live Logs під час короткочасних перевантажень WAN.'
        },
        {
          term: 'Цільові сервери Remote Syslog (UDP/TCP проти TLS `6514`) і фільтрація категорій',
          detail:
            'Налаштовуйте зовнішні приймачі SIEM (`siem.corp.example`) у `Administration > System > Logging > Remote Logging Targets` через `TCP` або `TLS (6514)` (ніколи не покладайтеся лише на небуферизований UDP через WAN) і привʼязуйте тільки потрібні `Logging Categories` (`Passed`, `Failed`, `AAA Audit`, `Accounting`, `Profiler`) для контролю вартості індексації в SIEM.'
        },
        {
          term: 'MnT Live Logs проти історичних звітів і локального придушення повторів (Suppressed-Repeated-Auth)',
          detail:
            'Live Logs транслюють недавні `24h` події, проіндексовані в памʼяті, тоді як `Reports` опитують БД MnT. Памʼятайте, що в ISE за замовчуванням увімкнені опції **Suppress Repeated Successful Authentications** або **Syslog Aggregation** у `Logging` — несподівано зниклий успішний запис може виявитися звичайним придушенням дублікатів!'
        },
        {
          term: 'Форензика на боці PSN: GUI TCP Dump та `ise-psc.log` / `prrt-JNI.log`',
          detail:
            'Кожен PSN надає захоплення пакетів у GUI/CLI (`Operations > Troubleshoot > Diagnostic Tools > General Tools > TCP Dump` з обмеженням розміру файлу й кільцевою ротацією) поряд із `prrt-JNI.log` (низькорівневий рушій RADIUS/EAP) та `ise-psc.log` (оцінка політик, AD, OCSP, призначення SGT).'
        },
        {
          term: 'Гігієна рівнів журналювання налагодження (`WARN` проти `DEBUG` на `runtime-AAA` / `prrt`)',
          detail:
            'Підвищення компонентів журналів PSN (`runtime-AAA`, `prrt-server`, `active-directory`) до `DEBUG` фіксує повні трасування атрибутів пакетів і деталі рукостискання TLS, проте залишення `DEBUG` під робочим навантаженням генерує гігабайти на годину, заповнює розділи `/opt` і ріже пропускну здатність автентифікації PSN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко простежуйте два незалежні шляхи телеметрії: (1) на PSN `prrt-server` / `ise-psc` записує локальні журнали ТА штовхає події через `ISE Messaging Service` (`TCP/9093-9094`) на ОБИДВА вузли Primary і Secondary MnT (які також пересилають налаштовані категорії `Remote Syslog` у корпоративний SIEM), а (2) самі NAD опційно дублюють комутаторний syslog (`%DOT1X-5-FAIL`, `%AUTHMGR-5-FAIL`) напряму в SIEM — тож якщо весь PSN стане недоступним, телеметрія комутатора доведе, що пакети навіть не діставалися до ISE.',
        'Передумови: синхронізуйте NTP в UTC на всіх вузлах ISE, NAD та колекторах SIEM; перевірте ланцюжки довіри CA перед ввімкненням `Secure Syslog (TLS 6514)` на `siem.corp.example`; перевірте розмір диска MnT (`>= 1.2–2.4 TB`) і пороги очищення зберігання (`Administration > System > Maintenance > Operational Data Purging`).',
        'Обмеження платформи: MnT Live Logs буферизують останні активні вікна (зазвичай `24 hours` / обмежену кількість рядків), тоді як довгострокове комплаєнс-зберігання належить зовнішнім SIEM; увімкнення `TCP Dump` на навантаженому 10G PSN без фільтрів захоплення (`host 10.200.10.55 and (port 1812 or port 2083)`) призводить до втрати кадрів або швидкого переповнення локального диска.',
        'Попередження про операційний ризик: ніколи не залишайте рівні логування `DEBUG` увімкненими на `prrt-server`, `runtime-AAA` або `PassiveID` після закриття інциденту — надмірний запис логів створює високий I/O wait, гальмує збирання MnT і загрожує падінням сервісів PSN при досягненні `100%` заповнення `/var` чи `/opt`.',
        'Детермінований відкат: після зняття форензичних трас (`Download Support Bundle` / `TCP Dump`) негайно натисніть `Reset to Default` у `Operations > Troubleshoot > Debug Wizard > Debug Log Configuration`, зупиніть будь-який активний GUI `TCP Dump` і переконайтеся, що `show disks` та `show logging system` повернулися до нормального базового рівня.'
      ],
      cliTitles: [
        'Інспекція форензичних логів ISE 3.4, перевірка диска та фільтроване захоплення пакетів',
        'Журналювання на боці NAD Catalyst 9300 та верифікація ISE Remote Syslog'
      ],
      expected:
        'Simulated evidence: `ise-psc.log` корелює `SessionID=0a0a320a000014226762e110` для `host/lt-0482.corp.example`, що повертає `Access-Accept` із `Corp-Workstation-SGT10` за `18 ms`, і це збігається зі станом `show access-session` на `C9300-ACC-04` (`Authc Success`, `SGT Value: 10`).',
      comparisonTable: {
        title: 'Рівні діагностичної та форензичної телеметрії Cisco ISE 3.4',
        headers: ['Рівень телеметрії', 'Де зберігається', 'Що доводить', 'Операційне застереження'],
        rows: [
          ['MnT Live Logs / Reports', 'Primary & Secondary MnT (`TCP/9093-9094`)', 'Повне спрацювання політики ISE, сховище ідентичності, затримка, результат CoA', 'Нічого не показує, якщо NAD не досяг PSN або зупинився messaging'],
          ['Remote Syslog (`TLS 6514`)', 'MnT -> Зовнішній SIEM (`siem.corp.example`)', 'Довгостроковий незмінний аудит і кореляція в SOC', 'Фільтри придушення можуть приховувати повторні успішні автентифікації'],
          ['`ise-psc.log` і `prrt-JNI.log`', 'Локальний диск PSN (`/opt/CSCOcpm/logs`)', 'Точна причина збою AD/OCSP/TLS-шифрів і трасування політик', 'Увімкнений `DEBUG` генерує величезний дисковий I/O, якщо його забути вимкнути'],
          ['PSN GUI `TCP Dump`', 'Локальний NIC PSN (`eth0`)', 'Доказ на дроті фрагментів RADIUS/EAP, пакетів CoA та AD/OCSP', 'Завжди задавайте BPF-фільтри за хостом/портом і зупиняйте після збору']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Пристрої провалюють 802.1X на `C9300-ACC-04`, проте в ISE MnT Live Logs НЕ зʼявляється ЖОДНОГО запису `Failed Attempts`',
          causes: [
            'Мережевий ACL, втрата маршрутизації або неправильний IP `radius server` завадили пакетам `Access-Request` UDP/1812 узагалі дістатися до PSN.',
            'Або вийшов із ладу `ISE Messaging Service` (`TCP/9093-9094`) між цим PSN та MnT, через що події стають у локальну чергу на PSN.'
          ],
          resolution: [
            'Виконайте `show access-session` + `show aaa servers` на комутаторі й запустіть фільтрований `TCP Dump` (`port 1812`) на цільовому PSN, щоб перевірити прибуття пакетів.',
            'Перевірте `show logging application prrt-JNI.log tail` безпосередньо на PSN і переконайтеся у справності `ISE Messaging Service` на MnT.'
          ]
        },
        {
          symptom:
            'PSN повідомляє про високий disk I/O wait і повільні відповіді RADIUS через кілька годин після попередньої сесії траблшутингу',
          causes: [
            'Оператор перевів рівень логування `runtime-AAA` або `prrt-server` у `DEBUG` через Debug Wizard і забув натиснути `Reset to Default`.',
            'Або активне необмежене захоплення `TCP Dump` продовжувало ротувати багатогігабайтні файли PCAP у `/opt`.'
          ],
          resolution: [
            'Відкрийте `Operations > Troubleshoot > Debug Wizard > Debug Log Configuration` -> натисніть `Reset to Default` на кожному вузлі.',
            'Зупиніть усі активні сесії `TCP Dump`, видаліть залишкові тимчасові PCAP-файли й переконайтеся, що `show disks` вийшов із зони попереджень.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо ноутбук провалює 802.1X на порту Catalyst 9300, а в ISE Live Logs нічого не зʼявляється, як ізолювати, чи сталася втрата на мережі, чи всередині ISE Messaging Service?',
          a: 'Перевірте `show aaa servers` на комутаторі (порівнявши `Authen Requests` із `Timeouts`) і запустіть фільтрований `TCP Dump` (`port 1812`) плюс `show logging application prrt-JNI.log tail` безпосередньо на цільовому PSN. Якщо PSN фіксує спробу локально в `prrt-JNI.log`, поки MnT Live Logs порожні, розрив знаходиться всередині `ISE Messaging Service` (`9093-9094`) між PSN і MnT, а не на шляху від комутатора до PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco рекомендує надсилати ISE Remote Syslog до корпоративного SIEM через `TCP` або `TLS (6514)` замість стандартного `UDP/514`?',
          a: 'Журнали автентифікації ISE часто перевищують `1,024–2,048` байтів на подію через повні AV-пари, SAN сертифікатів і результати posture, що призводить до обрізання UDP-пакетів syslog або тихої втрати на перевантажених каналах WAN. `TCP/TLS (6514)` зберігає повне корисне навантаження, запобігає обрізанню та шифрує чутливі метадані ідентичності під час передачі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому залишення режиму `DEBUG` увімкненим на `prrt-server` та `runtime-AAA` здатне спричинити повторний збій PSN уже після того, як інцидент здавався вирішеним?',
          a: 'Детальне логування `DEBUG` синхронно записує покрокові переходи станів і шістнадцяткові дампи кожного пакета в журнали `/opt` для кожної автентифікації тисяч пристроїв, перевантажуючи дисковий IOPS, роздуваючи збирання сміття JVM і зрештою заповнюючи `/opt` до аварійного падіння демонів ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `ISE Messaging Service` (`TCP/9093-9094`) підвищує надійність MnT у ISE 3.3/3.4 порівняно із застарілим збором syslog по UDP?',
          a: 'Застарілий UDP/20514 syslog втрачав записи Live Logs щоразу, коли MnT перезапускався або WAN-канали зазнавали мікроперевантажень. Побудований за принципом Kafka `ISE Messaging Service` буферизує та надійно передає телеметрію взаємно автентифікованими TLS-каналами (`TCP/9093-9094`), гарантуючи чисте відновлення логів після коротких перерв у роботі MnT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кореляція захоплення пакетів PSN, `ise-psc.log`, MnT Live Logs і стану сесії на комутаторі',
        objectives: [
          'Простежити одну наскрізну 802.1X-автентифікацію через CLI комутатора, PCAP на PSN та `ise-psc.log`.',
          'Відпрацювати безпечне ввімкнення Debug Wizard та обовʼязковий `Reset to Default` після зняття дампу.'
        ],
        steps: [
          'Запустіть фільтрований за хостом `TCP Dump` (`port 1812 or port 1813`) на тестовому PSN і автентифікуйте один дротовий пристрій.',
          'Зіставте комутаторний `Acct Session ID` / `Audit-Session-Id` із `ise-psc.log` та MnT Live Logs.',
          'Тимчасово підніміть `runtime-AAA` до `DEBUG` для одного відтворення збою, експортуйте Support Bundle і негайно виконайте `Reset to Default`.'
        ]
      }
    },
    {
      title: 'Obserwowalność i forensyka w ISE: Messaging Service, Remote Syslog, TCP Dump oraz debugowanie PrRT',
      designBrief:
        'Opanuj mechanikę obserwowalności Cisco ISE 3.3/3.4 — transport ISE Messaging Service do MnT, przekazywanie Remote Syslog po TLS/TCP do SIEM, bufory pierścieniowe diagnostycznego TCP Dump oraz higienę debugów PrRT/ISE-PSC.',
      overview:
        'Gdy awaria 802.1X znika zanim trafi do MnT Live Logs — albo gdy dashboardy SIEM gubią odrzucenia uwierzytelniania podczas burzy kampusowej — inżynierowie muszą zajrzeć głębiej niż tabela podsumowania w GUI. Cisco ISE 3.3/3.4 przesyła wewnętrzne zdarzenia audytowe szyfrowaną usługą **ISE Messaging Service** (`TCP/9093-9094`) do MnT, przekazuje ustrukturyzowane kategorie CEF/Syslog przez **TCP lub TLS (`TCP/6514`)** do zewnętrznych SIEM oraz udostępnia wbudowane narzędzia `TCP Dump` i logi `prrt-JNI` / `ise-psc.log` na każdym węźle PSN.',
      keyConcepts: [
        {
          term: 'ISE Messaging Service (`TCP/9093-9094`) vs starszy UDP/20514 Syslog',
          detail:
            'Nowoczesne klastry ISE 3.x przesyłają logi uwierzytelniania, rozliczania i systemowe z PSN do kolektorów MnT przez niezawodnego brokera `ISE Messaging Service` chronionego TLS (`TCP/9093-9094`) zamiast zawodnego UDP — eliminując ciche luki w Live Logs podczas chwilowych przeciążeń WAN.'
        },
        {
          term: 'Zdalne cele Remote Syslog (UDP/TCP vs TLS `6514`) i filtrowanie kategorii',
          detail:
            'Konfiguruj zewnętrzne serwery SIEM (`siem.corp.example`) w `Administration > System > Logging > Remote Logging Targets`, używając `TCP` lub `TLS (6514)` (nigdy nie polegaj wyłącznie na niebuforowanym UDP przez WAN), i mapuj wyłącznie potrzebne `Logging Categories` (`Passed`, `Failed`, `AAA Audit`, `Accounting`, `Profiler`), aby kontrolować koszty indeksacji SIEM.'
        },
        {
          term: 'MnT Live Logs vs raporty historyczne i lokalne tłumienie powtórzeń (Suppressed-Repeated-Auth)',
          detail:
            'Live Logs strumieniują ostatnie okno `24h` indeksowane w pamięci, podczas gdy `Reports` odpytują bazę MnT. Pamiętaj, że ISE włącza opcje **Suppress Repeated Successful Authentications** lub **Syslog Aggregation** w `Logging` — brakujący wpis o udanym logowaniu może być po prostu zamierzoną deduplikacją!'
        },
        {
          term: 'Forensyka po stronie PSN: GUI TCP Dump oraz `ise-psc.log` / `prrt-JNI.log`',
          detail:
            'Każdy PSN udostępnia przechwytywanie pakietów w GUI/CLI (`Operations > Troubleshoot > Diagnostic Tools > General Tools > TCP Dump` z limitem rozmiaru pliku i rotacją pierścieniową) obok plików `prrt-JNI.log` (niskopoziomowy silnik RADIUS/EAP) oraz `ise-psc.log` (ewaluacja polityk, AD, OCSP, przypisanie SGT).'
        },
        {
          term: 'Higiena poziomów logowania debug (`WARN` vs `DEBUG` na `runtime-AAA` / `prrt`)',
          detail:
            'Podniesienie komponentów logowania PSN (`runtime-AAA`, `prrt-server`, `active-directory`) do `DEBUG` rejestruje pełne ślady atrybutów pakietów i detale uścisku TLS, jednak pozostawienie `DEBUG` pod obciążeniem produkcyjnym generuje gigabajty na godzinę, zapełnia partycje `/opt` i obniża wydajność uwierzytelniania PSN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź dokładnie dwie niezależne ścieżki telemetrii: (1) na PSN `prrt-server` / `ise-psc` zapisuje logi lokalne ORAZ wypycha zdarzenia przez `ISE Messaging Service` (`TCP/9093-9094`) do OBU węzłów Primary i Secondary MnT (które także przekazują skonfigurowane kategorie `Remote Syslog` do korporacyjnego SIEM), oraz (2) same urządzenia NAD opcjonalnie wysyłają syslog przełącznika (`%DOT1X-5-FAIL`, `%AUTHMGR-5-FAIL`) bezpośrednio do SIEM — dzięki czemu w razie niedostępności całego PSN telemetria przełącznika udowadnia, że pakiety nigdy nie dotarły do ISE.',
        'Warunki wstępne: zsynchronizuj NTP w strefie UTC na wszystkich węzłach ISE, urządzeniach NAD i kolektorach SIEM; zweryfikuj łańcuchy zaufania CA przed włączeniem `Secure Syslog (TLS 6514)` do `siem.corp.example`; sprawdź rozmiar dysku MnT (`>= 1.2–2.4 TB`) oraz progi czyszczenia retencji (`Administration > System > Maintenance > Operational Data Purging`).',
        'Ograniczenia platformy: MnT Live Logs buforują ostatnie aktywne okna (zazwyczaj ostatnie `24 hours` / ograniczona liczba wierszy), podczas gdy długoterminowa retencja zgodności należy do zewnętrznych systemów SIEM; uruchomienie `TCP Dump` na obciążonym 10G PSN bez filtrów przechwytywania (`host 10.200.10.55 and (port 1812 or port 2083)`) gubi ramki lub błyskawicznie zapełnia lokalny dysk.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie pozostawiaj poziomów `DEBUG` włączonych na `prrt-server`, `runtime-AAA` lub `PassiveID` po zamknięciu incydentu — nadmierny zapis logów wywołuje wysokie opóźnienia I/O, blokuje kolekcję MnT i grozi awarią usług PSN, gdy `/var` lub `/opt` osiągną `100%` zajętości.',
        'Deterministyczny rollback: po zebraniu śladów forensycznych (`Download Support Bundle` / `TCP Dump`) natychmiast wykonaj `Reset to Default` w `Operations > Troubleshoot > Debug Wizard > Debug Log Configuration`, zatrzymaj każdą aktywną sesję GUI `TCP Dump` i potwierdź powrót `show disks` oraz `show logging system` do normy.'
      ],
      cliTitles: [
        'Inspekcja logów forensycznych ISE 3.4, kontrola dysku i filtrowane przechwytywanie pakietów',
        'Logowanie po stronie NAD Catalyst 9300 oraz weryfikacja ISE Remote Syslog'
      ],
      expected:
        'Simulated evidence: `ise-psc.log` koreluje `SessionID=0a0a320a000014226762e110` dla `host/lt-0482.corp.example`, zwracając `Access-Accept` z profilem `Corp-Workstation-SGT10` w `18 ms`, co odpowiada wynikowi `show access-session` na `C9300-ACC-04` (`Authc Success`, `SGT Value: 10`).',
      comparisonTable: {
        title: 'Warstwy telemetrii diagnostycznej i forensycznej Cisco ISE 3.4',
        headers: ['Warstwa telemetrii', 'Gdzie rezyduje', 'Co udowadnia', 'Zastrzeżenie operacyjne'],
        rows: [
          ['MnT Live Logs / Reports', 'Primary & Secondary MnT (`TCP/9093-9094`)', 'Pełne dopasowanie polityki ISE, magazyn tożsamości, opóźnienie, wynik CoA', 'Nic nie pokazuje, jeśli NAD nie dotarł do PSN lub stanął messaging'],
          ['Remote Syslog (`TLS 6514`)', 'MnT -> Zewnętrzny SIEM (`siem.corp.example`)', 'Długoterminowy niezmienny audyt i korelacja SOC', 'Filtry tłumienia mogą ukryć powtarzające się udane uwierzytelnienia'],
          ['`ise-psc.log` i `prrt-JNI.log`', 'Lokalny dysk PSN (`/opt/CSCOcpm/logs`)', 'Dokładny błąd AD/OCSP/szyfrów TLS i ślad ewaluacji polityki', 'Włączony `DEBUG` generuje ogromny I/O dysku, jeśli zostanie zapomniany'],
          ['PSN GUI `TCP Dump`', 'Lokalna karta NIC PSN (`eth0`)', 'Dowód na kablu fragmentów RADIUS/EAP, pakietów CoA i AD/OCSP', 'Zawsze stosuj filtry BPF host/port i wyłączaj po przechwyceniu']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Punkty końcowe nie przechodzą 802.1X na `C9300-ACC-04`, ale w ISE MnT Live Logs nie pojawia się ŻADEN wpis `Failed Attempts`',
          causes: [
            'Sieciowa lista ACL, brak trasy lub błędny adres IP `radius server` uniemożliwiły pakietom `Access-Request` UDP/1812 dotarcie do PSN.',
            'Lub zawiodła usługa `ISE Messaging Service` (`TCP/9093-9094`) między danym PSN a MnT, kolejkowując zdarzenia lokalnie na PSN.'
          ],
          resolution: [
            'Uruchom `show access-session` + `show aaa servers` na przełączniku oraz filtrowany `TCP Dump` (`port 1812`) na docelowym PSN, aby potwierdzić dotarcie pakietów.',
            'Sprawdź `show logging application prrt-JNI.log tail` bezpośrednio na PSN i zweryfikuj stan `ISE Messaging Service` na MnT.'
          ]
        },
        {
          symptom:
            'PSN zgłasza wysoki czas oczekiwania disk I/O oraz powolne odpowiedzi RADIUS na kilka godzin po poprzedniej sesji rozwiązywania problemów',
          causes: [
            'Operator przełączył poziom logowania `runtime-AAA` lub `prrt-server` na `DEBUG` przez Debug Wizard i zapomniał kliknąć `Reset to Default`.',
            'Lub aktywne nieograniczone przechwytywanie `TCP Dump` kontynuowało rotację wielogigabajtowych plików PCAP w `/opt`.'
          ],
          resolution: [
            'Otwórz `Operations > Troubleshoot > Debug Wizard > Debug Log Configuration` -> kliknij `Reset to Default` na każdym węźle.',
            'Zatrzymaj wszelkie aktywne sesje `TCP Dump`, usuń pozostałe tymczasowe pliki PCAP i potwierdź, że `show disks` wraca poniżej progów ostrzegawczych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli laptop nie przechodzi 802.1X na porcie Catalyst 9300 i nic nie pojawia się w ISE Live Logs, jak odizolować, czy utrata nastąpiła w sieci, czy wewnątrz ISE Messaging Service?',
          a: 'Sprawdź `show aaa servers` na przełączniku (porównując `Authen Requests` z `Timeouts`) oraz uruchom filtrowany `TCP Dump` (`port 1812`) i `show logging application prrt-JNI.log tail` bezpośrednio na docelowym PSN. Jeśli PSN rejestruje próbę lokalnie w `prrt-JNI.log`, gdy MnT Live Logs pozostają puste, usterka leży w `ISE Messaging Service` (`9093-9094`) między PSN a MnT, a nie na ścieżce przełącznik–PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco zaleca wysyłanie ISE Remote Syslog do firmowego SIEM po `TCP` lub `TLS (6514)` zamiast standardowego `UDP/514`?',
          a: 'Logi uwierzytelniania ISE często przekraczają `1,024–2,048` bajtów na zdarzenie przez pełne pary AV, wpisy SAN certyfikatów i wyniki posture, co powoduje ucinanie komunikatów UDP syslog lub ciche straty pakietów na obciążonych łączach WAN. `TCP/TLS (6514)` zachowuje pełne ładunki, zapobiega ucinaniu i szyfruje wrażliwe metadane tożsamości podczas transmisji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pozostawienie włączonego trybu `DEBUG` na `prrt-server` oraz `runtime-AAA` może wywołać wtórną awarię PSN już po pozornym rozwiązaniu incydentu?',
          a: 'Szczegółowe logowanie `DEBUG` zapisuje synchronicznie przejścia stanów każdego pakietu i zrzuty szesnastkowe do plików `/opt` dla każdego uwierzytelniania z tysięcy stacji roboczych, wysycając dyskowy IOPS, rozdymając garbage collection i ostatecznie zapełniając `/opt`, aż demony ISE ulegną awarii.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `ISE Messaging Service` (`TCP/9093-9094`) podnosi niezawodność MnT w ISE 3.3/3.4 względem starszego zbierania syslog po UDP?',
          a: 'Starszy syslog UDP/20514 tracił rekordy Live Logs za każdym razem, gdy MnT restartował się lub łącza WAN doświadczały mikroprzeciążeń. Oparty na wzorcu Kafka `ISE Messaging Service` buforuje i niezawodnie strumieniuje telemetrię przez wzajemnie uwierzytelnione kanały TLS (`TCP/9093-9094`), gwarantując czyste odzyskanie logów po krótkich przerwach MnT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Korelacja przechwytywania pakietów PSN, `ise-psc.log`, MnT Live Logs oraz stanu sesji przełącznika',
        objectives: [
          'Prześledzić jedno pełne uwierzytelnianie 802.1X przez CLI przełącznika, plik PCAP na PSN i `ise-psc.log`.',
          'Przećwiczyć bezpieczne uruchamianie Debug Wizard oraz obowiązkowy `Reset to Default` po zakończeniu zrzutu.'
        ],
        steps: [
          'Uruchom filtrowany po hoście `TCP Dump` (`port 1812 or port 1813`) na testowym PSN i uwierzytelnij jeden przewodowy punkt końcowy.',
          'Skoreluj identyfikator `Acct Session ID` / `Audit-Session-Id` przełącznika z `ise-psc.log` oraz MnT Live Logs.',
          'Tymczasowo podnieś `runtime-AAA` do `DEBUG` dla jednej reprodukcji błędu, wyeksportuj Support Bundle i natychmiast wykonaj `Reset to Default`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. nac-radius-udp-ports-avpairs
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-radius-udp-ports-avpairs',
    {
      title: 'Внутрішня будова протоколу RADIUS (RFC 2865/2866/3579): порти UDP, Blast-RADIUS та Cisco AV-Pairs',
      designBrief:
        'Розберіть анатомію дротового протоколу RADIUS — заголовки пакетів RFC 2865/2866/3579, захист HMAC-MD5 Message-Authenticator від Blast-RADIUS (CVE-2024-3596), стандартні атрибути IETF та Cisco VSA AV-пари.',
      overview:
        'Попри десятиліття експлуатації, класичний UDP RADIUS (`1812` Authentication / `1813` Accounting, що замінив застарілі `1645/1646`) часто неправильно розуміють на рівні кадрів у мережі. На відміну від TLS-тунелів, класичний UDP RADIUS приховує ЛИШЕ окремі поля — `User-Password` (`Attr 2`, RFC 2865 MD5 XOR) та `Tunnel-Password` (`Attr 69`, RFC 2868 MD5+Salt) — залишаючи імена користувачів, MAC-адреси, `NAS-IP-Address`, теги VLAN і Cisco VSA (`Vendor 9`) відкритими у перехопленнях пакетів (хоча тунельні методи EAP, як-от `EAP-TLS`/`PEAP`/`TEAP`, захищають внутрішні облікові дані у TLS на рівні EAP). Цілісність покладається на `Message-Authenticator` (`Attr 80`, RFC 3579) проти Blast-RADIUS (`CVE-2024-3596`), а повну конфіденційність дає **RadSec** (`RFC 6614` TLS / `RFC 7360` DTLS).',
      keyConcepts: [
        {
          term: 'Анатомія пакета RADIUS (`Code`, `Identifier`, `Length`, `16-Byte Authenticator`)',
          detail:
            'Кожне повідомлення RADIUS починається з 20-байтового заголовка: `Code` (`1=Access-Request`, `2=Access-Accept`, `3=Access-Reject`, `4=Accounting-Request`, `5=Accounting-Response`, `11=Access-Challenge`), 1-байтового `Identifier` для зіставлення запиту й відповіді, 2-байтової `Length` (макс. `4096`) та 16-байтового `Request/Response Authenticator`.'
        },
        {
          term: '`Message-Authenticator` (`Attr 80` / RFC 3579) та захист від Blast-RADIUS (`CVE-2024-3596`)',
          detail:
            'У класичному RFC 2865 без EAP пакет `Access-Request` містив лише випадковий 16-байтовий `Request Authenticator`, що дозволяло через колізію MD5 із вибраним префіксом Blast-RADIUS підмінити `Access-Reject` на `Access-Accept` поверх незашифрованого UDP! Примусове використання `Message-Authenticator` (HMAC-MD5 над усім пакетом, обовʼязковий у ВСІХ запитах і відповідях у патчах IOS-XE 17.15 + ISE 3.4) нейтралізує підробку, доки RadSec повністю не замінить UDP.'
        },
        {
          term: 'Стандартні номери портів (`1812/1813` проти `1645/1646`) та CoA `1700/3799`',
          detail:
            'IANA закріпила `UDP/1812` (Auth) і `UDP/1813` (Acct); застарілі типові значення Cisco IOS використовували `1645/1646`. Змішування `1812` на ISE з `1645` на комутаторі спричиняє мовчазні тайм-аути! Dynamic Authorization (`CoA/DM`) у Cisco IOS-XE/ISE за замовчуванням використовує `UDP/1700` (проти стандарту RFC 5176 `UDP/3799`).'
        },
        {
          term: 'Базові атрибути IETF у кампусному NAC',
          detail:
            'Ключові атрибути включають `User-Name (1)`, `NAS-IP-Address (4)`, `Service-Type (6)`, `Framed-IP-Address (8)`, `Filter-Id (11)`, `Class (25)`, `Called-Station-Id (30)`, `Calling-Station-Id (31)`, `Acct-Session-Id (44)`, `Tunnel-Type/Medium/Private-Group-ID (64/65/81)` для динамічного призначення VLAN та `EAP-Message (79)`.'
        },
        {
          term: 'Корисні навантаження примусу Cisco VSA (`Attr 26`, `Vendor-Id 9`) `cisco-av-pair`',
          detail:
            'Cisco IOS-XE застосовує гранулярні конструкції NAC через VSA `cisco-av-pair`: `ACS:CiscoSecure-Defined-ACL=<dACL>`, `cts:security-group-tag=<hex>-00`, `url-redirect=...`, `url-redirect-acl=...`, `device-traffic-class=voice`, `Audit-Session-Id=...` та `ip:inacl#1=...`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте, як атрибути `Access-Request` керують політикою ISE: `Service-Type = Framed` / `Call-Check` розрізняє `802.1X` і `MAB` (`Service-Type=Call-Check` або `Attr 6`), `Calling-Station-Id` несе MAC кінцевого пристрою, `NAS-IP-Address` + `NAS-Port-Id` ідентифікують комутатор і фізичний порт, `Class (25)` працює як непрозорий тег стану PSN, що повертається в `Accounting-Request`, а `EAP-Message (79)` інкапсулює кадри EAPoL усередині RADIUS.',
        'Передумови: уніфікуйте `auth-port 1812 acct-port 1813` на всіх шаблонах NAD; видаліть застарілі конфігурації `1645/1646`; увімкніть `radius-server attribute 6 on-for-login-auth`, `attribute 8 include-in-access-req`, `attribute 25 access-request include` та `attribute 31 mac format ietf upper-case`; встановіть патчі примусової перевірки `Message-Authenticator` проти `Blast-RADIUS` на ISE (`3.3/3.4`) та IOS-XE.',
        'Обмеження платформи: довжина корисного навантаження RADIUS жорстко обмежена `4096 bytes` на одну дейтаграму UDP (RFC 2865), а окремі рядкові атрибути — `253 bytes` (що змушує довгі TLS-пейлоади `EAP-Message` або великі ACL розбиватися на кілька TLV `Attr 79` чи `cisco-av-pair`). Залишення `UDP/1812` незашифрованим відкриває атрибути ідентичності пасивним сніферам у WAN.',
        'Попередження про операційний ризик: глобальне ввімкнення суворої вимоги `Require Message-Authenticator` на ISE PSN до оновлення застарілих бездротових контролерів, ДБЖ або сторонніх VPN-концентраторів, які не додають `Attr 80` у не-EAP `Access-Request`, тихо обірве автентифікацію цих застарілих пристроїв.',
        'Детермінований відкат: застосовуйте перемикач `Require Message-Authenticator` у межах групи NAD або поетапно в ISE (`Administration > System > Settings > Security Settings` / профіль NAD); якщо застарілий NAD втрачає не-EAP MAB/TACACS-резервну автентифікацію, тимчасово виключіть лише цей профіль застарілого NAD на час переходу на оновлену прошивку чи RadSec.'
      ],
      cliTitles: [
        'RFC-сумісні атрибути RADIUS на Catalyst 9300, порти та посилення Message-Authenticator',
        'Симульована інспекція дротових атрибутів RADIUS Access-Request і Access-Accept'
      ],
      expected:
        'Simulated evidence: `show radius server-group all` підтверджує `Message-Authenticator Required: TRUE` із `0` недійсних/відкинутих пакетів на `1812/1813`, а трасування на дроті чисто декодує `Calling-Station-Id`, `audit-session-id`, `Tunnel-Private-Group-ID=110`, `ACS:CiscoSecure-Defined-ACL` та `cts:security-group-tag=000a-00`.',
      comparisonTable: {
        title: 'Ключові атрибути RADIUS та Cisco VSA у корпоративному NAC',
        headers: ['Атрибут / ID', 'RFC / Вендор', 'Напрямок', 'Операційна роль'],
        rows: [
          ['`User-Name` (1) / `Calling-Station-Id` (31)', 'RFC 2865', 'NAD -> PSN', 'Ідентичність supplicant + MAC пристрою (`ietf upper-case`)'],
          ['`NAS-IP-Address` (4) / `NAS-Port-Id` (87)', 'RFC 2865/2869', 'NAD -> PSN', 'Ідентичність комутатора + фізичний порт для профілювання й логів'],
          ['`Message-Authenticator` (80)', 'RFC 3579', 'Двосторонній', 'Печатка цілісності HMAC-MD5, що блокує підробку Blast-RADIUS'],
          ['`Tunnel-Private-Group-ID` (81)', 'RFC 2868', 'PSN -> NAD', 'Динамічне призначення ID/назви VLAN (`64=13`, `65=6`, `81=110`)'],
          ['`Cisco-AVPair` (`26`, Vendor `9`)', 'Cisco VSA', 'Двосторонній', '`audit-session-id`, `ACS:CiscoSecure-Defined-ACL`, `cts:security-group-tag`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Застарілі пакети `Access-Request` від не-EAP філіального міжмережевого екрана чи принтера завершуються тайм-аутом після встановлення безпекових патчів ISE',
          causes: [
            'ISE глобально вимагає перевірку `Message-Authenticator (Attr 80)` для захисту від Blast-RADIUS (`CVE-2024-3596`), тоді як застаріла прошивка NAD не включає `Attr 80` у запити PAP/MAB.',
            'Або комутатор Catalyst досі використовував застарілі порти `1645/1646` замість `1812/1813`.'
          ],
          resolution: [
            'Перевірте наявність `Attr 80` у `TCP Dump` на PSN на порту `UDP/1812`; оновіть прошивку NAD або коректно налаштуйте `require-message-authenticator`, ізолюючи непатчені застарілі NAD лише тимчасово за потреби до міграції на RadSec.'
          ]
        },
        {
          symptom:
            'ISE повертає `Access-Accept` із `Corp_VLAN`, проте комутатор Catalyst не призначає динамічний VLAN або відкидає `SGT`',
          causes: [
            'ISE повернув `Tunnel-Private-Group-ID (81)` без обовʼязкових супутніх атрибутів `Tunnel-Type (64) = VLAN` та `Tunnel-Medium-Type (65) = 802`, або на комутаторі не було задано `radius-server vsa send authentication`.',
            'Або переданий VLAN ID не існував у локальній базі VLAN комутатора.'
          ],
          resolution: [
            'Включіть усі три атрибути VLAN за RFC 2868 (`64`, `65`, `81`), переконайтеся, що на IOS-XE налаштовано `radius-server vsa send authentication`, і перевірте існування цільового VLAN (`show vlan brief`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку вразливість безпеки у класичному UDP RADIUS експлуатує атака Blast-RADIUS (`CVE-2024-3596`), і як `Message-Authenticator (Attr 80)` її блокує?',
          a: 'Класичні не-EAP пакети `Access-Request` за RFC 2865 не мають автентифікованого MAC-підпису цілісності самого запиту, що дозволяє атакуючому на шляху трафіку використати колізію MD5 із вибраним префіксом у `Response Authenticator` для підробки `Access-Accept`. Примусова перевірка `Message-Authenticator` (`Attr 80`, HMAC-MD5 на спільному секреті) в ОБОХ — `Access-Request` і відповідях — унеможливлює підробку через колізію.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco рекомендує налаштовувати `radius-server attribute 31 mac format ietf upper-case` та `attribute 25 access-request include` на комутаторах Catalyst?',
          a: 'Стандартизація `Calling-Station-Id (31)` у форматі `IETF` із дефісами у верхньому регістрі зберігає однакову нормалізацію MAC у дротових, бездротових та різновендорних NAD у словниках ISE Endpoint, тоді як передача `Class (25)` забезпечує кореляцію стану сесії між повторними автентифікаціями та обліковими записами RADIUS accounting.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому класичний UDP RADIUS вважається незахищеним щодо метаданих (cleartext metadata), попри налаштування спільного ключа (pre-shared secret) між комутаторами Catalyst та ISE?',
          a: 'Спільний секрет RADIUS використовується для автентифікаторів пакетів, HMAC-MD5 цілісності `Message-Authenticator` (`Attr 80`, RFC 3579), MD5-XOR приховування `User-Password (2)` (`RFC 2865`) у PAP та MD5+Salt приховування `Tunnel-Password (69)` (`RFC 2868`). Усі зовнішні службові атрибути — `User-Name`, `Calling-Station-Id`, `Framed-IP-Address`, `Tunnel-Private-Group-ID` — передаються без шифрування (хоча внутрішні дані EAP захищаються власним TLS-тунелем), тому повна конфіденційність потребує **RadSec** (`RFC 6614` TLS або `RFC 7360` DTLS).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому RADIUS `Access-Accept`, який повертає динамічний VLAN через `Tunnel-Private-Group-ID (81)`, завжди повинен супроводжуватися `Tunnel-Type (64)` та `Tunnel-Medium-Type (65)`?',
          a: 'RFC 2868 визначає `Tunnel-Private-Group-ID (81)` універсально для тунелів L2TP/PPTP/VLAN; без `Tunnel-Type = VLAN (13)` і `Tunnel-Medium-Type = IEEE-802 (6)` IOS-XE не може інтерпретувати атрибут 81 як призначення кампусного Ethernet 802.1Q VLAN та ігнорує його.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інспекція атрибутів RADIUS, посилення захисту від Blast-RADIUS та Cisco VSA',
        objectives: [
          'Перевірити узгодження портів `1812/1813`, примусовий `Message-Authenticator` і доставлення `VSA`.',
          'Розшифрувати живі атрибути RADIUS (`Attr 31`, `Attr 64/65/81`, `Attr 80`, `Cisco-AVPair`) через захоплення трафіку.'
        ],
        steps: [
          'Налаштуйте `radius-server vsa send authentication`, `attribute 31 mac format ietf upper-case` та `require-message-authenticator` на Catalyst 9300.',
          'Захопіть живу 802.1X-автентифікацію на порту `1812` PSN і переконайтеся, що `Message-Authenticator (80)` присутній у `Access-Request`, `Access-Challenge` і `Access-Accept`.',
          'Перевірте, що `show access-session` підтверджує застосування dACL, VLAN і SGT відповідно до повернутих Cisco AV-Pairs.'
        ]
      }
    },
    {
      title: 'Wewnętrzna budowa protokołu RADIUS (RFC 2865/2866/3579): porty UDP, Blast-RADIUS i Cisco AV-Pairs',
      designBrief:
        'Przeanalizuj anatomię pakietów RADIUS — nagłówki RFC 2865/2866/3579, zabezpieczenie HMAC-MD5 Message-Authenticator przeciwko Blast-RADIUS (CVE-2024-3596), standardowe atrybuty IETF oraz Cisco VSA AV-Pairs.',
      overview:
        'Pomimo dziesięcioleci służby klasyczny UDP RADIUS (`1812` Authentication / `1813` Accounting, zastępujący starsze `1645/1646`) pozostaje powszechnie źle rozumiany na poziomie ramek sieciowych. W przeciwieństwie do tuneli TLS klasyczny UDP RADIUS ukrywa WYŁĄCZNIE wybrane atrybuty — `User-Password` (`Attr 2`, RFC 2865 MD5 XOR) oraz `Tunnel-Password` (`Attr 69`, RFC 2868 MD5+Salt) — pozostawiając nazwy użytkowników, adresy MAC, `NAS-IP-Address`, VLAN oraz Cisco VSA (`Vendor 9`) czytelne w zrzutach pakietów (podczas gdy tunelowane metody EAP takie jak `EAP-TLS`/`PEAP`/`TEAP` chronią poświadczenia wewnętrzne przez TLS na warstwie EAP). Integralność opiera się na `Message-Authenticator` (`Attr 80`, RFC 3579) przeciw Blast-RADIUS (`CVE-2024-3596`), a pełną poufność zapewnia **RadSec** (`RFC 6614` TLS / `RFC 7360` DTLS).',
      keyConcepts: [
        {
          term: 'Anatomia pakietu RADIUS (`Code`, `Identifier`, `Length`, `16-Byte Authenticator`)',
          detail:
            'Każdy komunikat RADIUS zaczyna się od 20-bajtowego nagłówka: `Code` (`1=Access-Request`, `2=Access-Accept`, `3=Access-Reject`, `4=Accounting-Request`, `5=Accounting-Response`, `11=Access-Challenge`), 1-bajtowego `Identifier` parującego żądanie z odpowiedzią, 2-bajtowej `Length` (maks. `4096`) oraz 16-bajtowego `Request/Response Authenticator`.'
        },
        {
          term: '`Message-Authenticator` (`Attr 80` / RFC 3579) i obrona przed Blast-RADIUS (`CVE-2024-3596`)',
          detail:
            'W klasycznym RFC 2865 bez EAP pakiet `Access-Request` przenosił jedynie losowy 16-bajtowy `Request Authenticator`, umożliwiając atakującemu wykorzystanie kolizji MD5 wybranego prefiksu Blast-RADIUS do podmiany `Access-Reject` na `Access-Accept` nad nieszyfrowanym UDP! Wymuszenie `Message-Authenticator` (HMAC-MD5 nad całym pakietem, obowiązkowe w KAŻDYM żądaniu i odpowiedzi w łatkach IOS-XE 17.15 + ISE 3.4) neutralizuje fałszowanie do czasu pełnego zastąpienia UDP przez RadSec.'
        },
        {
          term: 'Standardowe numery portów (`1812/1813` vs `1645/1646`) oraz CoA `1700/3799`',
          detail:
            'IANA przypisała `UDP/1812` (Auth) oraz `UDP/1813` (Acct); starsze domyślne ustawienia Cisco IOS używały `1645/1646`. Pomieszanie `1812` na ISE z `1645` na przełączniku wywołuje ciche przekroczenia czasu! Dynamic Authorization (`CoA/DM`) domyślnie używa `UDP/1700` w Cisco IOS-XE/ISE (wobec standardu RFC 5176 `UDP/3799`).'
        },
        {
          term: 'Podstawowe atrybuty IETF w kampusowym NAC',
          detail:
            'Kluczowe atrybuty obejmują `User-Name (1)`, `NAS-IP-Address (4)`, `Service-Type (6)`, `Framed-IP-Address (8)`, `Filter-Id (11)`, `Class (25)`, `Called-Station-Id (30)`, `Calling-Station-Id (31)`, `Acct-Session-Id (44)`, `Tunnel-Type/Medium/Private-Group-ID (64/65/81)` do dynamicznego przydziału VLAN oraz `EAP-Message (79)`.'
        },
        {
          term: 'Ładunki egzekwowania Cisco VSA (`Attr 26`, `Vendor-Id 9`) `cisco-av-pair`',
          detail:
            'Cisco IOS-XE egzekwuje szczegółowe reguły NAC przez atrybut VSA `cisco-av-pair`: `ACS:CiscoSecure-Defined-ACL=<dACL>`, `cts:security-group-tag=<hex>-00`, `url-redirect=...`, `url-redirect-acl=...`, `device-traffic-class=voice`, `Audit-Session-Id=...` oraz `ip:inacl#1=...`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź, jak atrybuty `Access-Request` sterują polityką ISE: `Service-Type = Framed` / `Call-Check` rozróżnia `802.1X` od `MAB` (`Service-Type=Call-Check` lub `Attr 6`), `Calling-Station-Id` przenosi adres MAC punktu końcowego, `NAS-IP-Address` + `NAS-Port-Id` identyfikują przełącznik i fizyczny port, `Class (25)` służy jako nieprzezroczysty znacznik stanu PSN odsyłany w `Accounting-Request`, a `EAP-Message (79)` kapsułkuje ramki EAPoL w pakiecie RADIUS.',
        'Warunki wstępne: ujednolić `auth-port 1812 acct-port 1813` we wszystkich szablonach NAD; usuń przestarzałe wpisy `1645/1646`; włącz `radius-server attribute 6 on-for-login-auth`, `attribute 8 include-in-access-req`, `attribute 25 access-request include` oraz `attribute 31 mac format ietf upper-case`; wdróż łatki wymuszające `Message-Authenticator` przeciwko `Blast-RADIUS` w ISE (`3.3/3.4`) i IOS-XE.',
        'Ograniczenia platformy: długość ładunku RADIUS jest rygorystycznie ograniczona do `4096 bytes` na datagram UDP (RFC 2865), a pojedyncze atrybuty tekstowe mieszczą maksymalnie `253 bytes` (co wymusza podział długich ładunków TLS `EAP-Message` czy rozbudowanych list ACL na wiele TLV `Attr 79` lub `cisco-av-pair`). Pozostawienie `UDP/1812` bez szyfrowania odsłania atrybuty tożsamości przed pasywnymi snifferami w sieci WAN.',
        'Ostrzeżenie o ryzyku operacyjnym: globalne włączenie rygorystycznego wymogu `Require Message-Authenticator` na węźle ISE PSN przed zaktualizowaniem starszych kontrolerów bezprzewodowych, zasilaczy UPS lub zewnętrznych koncentratorów VPN pomijających `Attr 80` w żądaniach non-EAP `Access-Request` spowoduje ciche odrzucanie uwierzytelnień tych urządzeń.',
        'Deterministyczny rollback: wprowadzaj wymóg Blast-RADIUS `Require Message-Authenticator` per grupa NAD lub w etapowym wdrożeniu w ISE (`Administration > System > Settings > Security Settings` / profil NAD); jeśli starsze urządzenie NAD przestanie przechodzić non-EAP MAB/TACACS-fallback, wyłącz ten wymóg tymczasowo wyłącznie dla jego profilu NAD do czasu aktualizacji firmware lub migracji na RadSec.'
      ],
      cliTitles: [
        'Zgodne z RFC atrybuty RADIUS na Catalyst 9300, porty oraz utwardzanie Message-Authenticator',
        'Symulowana inspekcja atrybutów RADIUS Access-Request i Access-Accept w ruchu sieciowym'
      ],
      expected:
        'Simulated evidence: `show radius server-group all` potwierdza `Message-Authenticator Required: TRUE` przy `0` odrzuconych/błędnych pakietów na portach `1812/1813`, a ślad pakietów czysto dekoduje `Calling-Station-Id`, `audit-session-id`, `Tunnel-Private-Group-ID=110`, `ACS:CiscoSecure-Defined-ACL` oraz `cts:security-group-tag=000a-00`.',
      comparisonTable: {
        title: 'Kluczowe atrybuty RADIUS i Cisco VSA w korporacyjnym NAC',
        headers: ['Atrybut / ID', 'RFC / Producent', 'Kierunek', 'Rola operacyjna'],
        rows: [
          ['`User-Name` (1) / `Calling-Station-Id` (31)', 'RFC 2865', 'NAD -> PSN', 'Tożsamość supplicanta + MAC punktu końcowego (`ietf upper-case`)'],
          ['`NAS-IP-Address` (4) / `NAS-Port-Id` (87)', 'RFC 2865/2869', 'NAD -> PSN', 'Tożsamość przełącznika + port fizyczny do profilowania i logów'],
          ['`Message-Authenticator` (80)', 'RFC 3579', 'Dwukierunkowy', 'Pieczęć integralności HMAC-MD5 blokująca fałszowanie Blast-RADIUS'],
          ['`Tunnel-Private-Group-ID` (81)', 'RFC 2868', 'PSN -> NAD', 'Dynamiczne wypychanie ID/nazwy VLAN (`64=13`, `65=6`, `81=110`)'],
          ['`Cisco-AVPair` (`26`, Vendor `9`)', 'Cisco VSA', 'Dwukierunkowy', '`audit-session-id`, `ACS:CiscoSecure-Defined-ACL`, `cts:security-group-tag`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Starsze pakiety `Access-Request` z oddziałowego firewalla bez EAP lub drukarki wygasają po zainstalowaniu łatek bezpieczeństwa ISE',
          causes: [
            'ISE wymusza globalnie weryfikację `Message-Authenticator (Attr 80)` w celu mitygacji Blast-RADIUS (`CVE-2024-3596`), podczas gdy starszy firmware NAD nie umieszczał `Attr 80` w żądaniach PAP/MAB.',
            'Lub przełącznik Catalyst nadal korzystał ze starszych portów `1645/1646` zamiast `1812/1813`.'
          ],
          resolution: [
            'Zweryfikuj obecność `Attr 80` w `TCP Dump` na PSN na porcie `UDP/1812`; zaktualizuj firmware NAD lub skonfiguruj `require-message-authenticator`, a niezałatane starsze urządzenia NAD odizoluj jedynie tymczasowo do czasu migracji na RadSec.'
          ]
        },
        {
          symptom:
            'ISE przyznaje `Access-Accept` z `Corp_VLAN`, lecz przełącznik Catalyst nie przypisuje dynamicznego VLAN lub obcina znacznik `SGT`',
          causes: [
            'ISE zwrócił `Tunnel-Private-Group-ID (81)` bez obowiązkowych atrybutów towarzyszących `Tunnel-Type (64) = VLAN` i `Tunnel-Medium-Type (65) = 802`, albo pominięto `radius-server vsa send authentication` na przełączniku.',
            'Lub przekazany identyfikator VLAN nie istniał w lokalnej bazie VLAN przełącznika.'
          ],
          resolution: [
            'Dołącz wszystkie trzy atrybuty VLAN z RFC 2868 (`64`, `65`, `81`), upewnij się, że na IOS-XE skonfigurowano `radius-server vsa send authentication` oraz potwierdź istnienie docelowego VLAN (`show vlan brief`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaką słabość bezpieczeństwa w klasycznym UDP RADIUS wykorzystuje podatność Blast-RADIUS (`CVE-2024-3596`) i w jaki sposób `Message-Authenticator (Attr 80)` ją blokuje?',
          a: 'Klasyczne pakiety `Access-Request` bez EAP według RFC 2865 nie posiadają uwierzytelnionego kodu MAC gwarantującego integralność samego żądania, co pozwala napastnikowi na ścieżce wykorzystać kolizję MD5 wybranego prefiksu w `Response Authenticator` do podrobienia pakietu `Access-Accept`. Wymuszenie `Message-Authenticator` (`Attr 80`, HMAC-MD5 z użyciem wspólnego klucza) w OBU kierunkach — w `Access-Request` i odpowiedziach — udaremnia fałszowanie oparte na kolizji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco zaleca konfigurację `radius-server attribute 31 mac format ietf upper-case` oraz `attribute 25 access-request include` na przełącznikach Catalyst?',
          a: 'Standaryzacja `Calling-Station-Id (31)` w formacie `IETF` z myślnikami i wielkimi literami ujednolica normalizację adresów MAC między urządzeniami przewodowymi, bezprzewodowymi oraz różnych producentów w słownikach ISE Endpoint, natomiast dołączanie `Class (25)` zapewnia spójną korelację stanu sesji między ponownymi uwierzytelnieniami a rekordami RADIUS accounting.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego klasyczny UDP RADIUS uznaje się za protokół z jawnymi metadanymi, mimo że inżynierowie konfigurują wspólny sekret między przełącznikami Catalyst a ISE?',
          a: 'Wspólny sekret RADIUS służy do obliczania autentykatorów pakietów, integralności HMAC-MD5 `Message-Authenticator` (`Attr 80`, RFC 3579), ukrywania `User-Password (2)` (`RFC 2865`) w PAP oraz `Tunnel-Password (69)` (`RFC 2868`). Zewnętrzne atrybuty kontrolne — `User-Name`, `Calling-Station-Id`, `Framed-IP-Address`, `Tunnel-Private-Group-ID` — wędrują bez szyfrowania (choć metody tunelowe EAP chronią dane wewnętrzne przez TLS), więc pełna poufność wymaga **RadSec** (`RFC 6614` TLS lub `RFC 7360` DTLS).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego odpowiedź RADIUS `Access-Accept` zwracająca dynamiczny VLAN przez `Tunnel-Private-Group-ID (81)` musi zawsze iść w parze z `Tunnel-Type (64)` oraz `Tunnel-Medium-Type (65)`?',
          a: 'RFC 2868 definiuje `Tunnel-Private-Group-ID (81)` ogólnie dla tunelowania L2TP/PPTP/VLAN; bez atrybutów `Tunnel-Type = VLAN (13)` oraz `Tunnel-Medium-Type = IEEE-802 (6)` IOS-XE nie potrafi zinterpretować atrybutu 81 jako kampusowego przypisania sieci Ethernet 802.1Q VLAN i go ignoruje.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inspekcja atrybutów RADIUS, zabezpieczenie przed Blast-RADIUS i Cisco VSA',
        objectives: [
          'Zweryfikować spójność portów `1812/1813`, wymuszenie `Message-Authenticator` oraz dostarczanie `VSA`.',
          'Zdekodować bieżące atrybuty RADIUS (`Attr 31`, `Attr 64/65/81`, `Attr 80`, `Cisco-AVPair`) z przechwyconego ruchu.'
        ],
        steps: [
          'Skonfiguruj `radius-server vsa send authentication`, `attribute 31 mac format ietf upper-case` oraz `require-message-authenticator` na przełączniku Catalyst 9300.',
          'Przechwyć sesję 802.1X na porcie `1812` węzła PSN i potwierdź obecność `Message-Authenticator (80)` w `Access-Request`, `Access-Challenge` oraz `Access-Accept`.',
          'Sprawdź, czy `show access-session` potwierdza nałożenie dACL, VLAN oraz SGT zgodnie ze zwróconymi Cisco AV-Pairs.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. nac-radsec-dtls-radius-tls2083
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-radsec-dtls-radius-tls2083',
    {
      title: 'RadSec (RADIUS поверх TLS RFC 6614 і DTLS RFC 7360): шифрування TCP/2083, PKI та механіка CoA',
      designBrief:
        'Замініть відкритий щодо метаданих UDP/MD5 RADIUS на RadSec TLS (RFC 6614, TCP/2083) або DTLS (RFC 7360, UDP/2083) на IOS-XE 17.15 і Cisco ISE 3.4 зі взаємною X.509-автентифікацією та CoA усередині спільного зʼєднання.',
      overview:
        'Коли підприємства розширюють NAC через недовірені канали SD-WAN, локальні виходи в Інтернет і хмарні ISE PSN, нешифрований UDP/1812 RADIUS стає неприйнятним — відкриваючи атрибути користувачів/MAC у відкритому вигляді, втрачаючи фрагментовані пакети UDP та спираючись на слабкі спільні секрети MD5, вразливі до Blast-RADIUS. **RadSec (`RFC 6614` TLS поверх `TCP/2083` / `RFC 7360` DTLS поверх `UDP/2083`)** інкапсулює повні RADIUS Authentication, Accounting і Dynamic Authorization (`CoA`) усередині взаємно автентифікованої сесії TLS/DTLS із фіксованим стандартизованим секретом `radsec`.',
      keyConcepts: [
        {
          term: 'Транспорт RadSec (`TCP/2083` TLS проти `UDP/2083` DTLS)',
          detail:
            'Стандартний RadSec (RFC 6614) встановлює постійний тунель `TCP/2083` TLS між Catalyst NAD та ISE PSN, усуваючи ліміти розміру UDP-пакетів і проблеми тайм-аутів NAT. IOS-XE 17.x та ISE також підтримують `DTLS` (`UDP/2083`), коли важливо уникнути блокування head-of-line у TCP за втрат пакетів у WAN.'
        },
        {
          term: 'Взаємна PKI-автентифікація X.509 (фіксований секрет `radsec`)',
          detail:
            'RFC 6614 замінює ручні спільні секрети на кожному комутаторі взаємною перевіркою TLS-сертифікатів (і PKI `trustpoint` комутатора Catalyst, і сертифікат `RADIUS DTLS/TLS` ISE PSN перевіряються через ланцюжки довірених корпоративних CA) та внутрішньо використовує стандартизований літеральний рядок `radsec` для автентифікаторів пакетів.'
        },
        {
          term: 'Двосторонній CoA в єдиному сокеті усередині RadSec',
          detail:
            'На відміну від класичного UDP RADIUS, де PSN ініціюють окремі зворотні зʼєднання `UDP/1700` назад до кожного комутатора (які часто блокують філіальні NAT/міжмережеві екрани!), RadSec дозволяє запитам CoA повертатися всередині вже встановленого вихідного зʼєднання `TCP/2083` TLS, ініційованого комутатором.'
        },
        {
          term: 'Позбавлення від фрагментації EAP-TLS поверх TCP/2083',
          detail:
            'Загортання обміну сертифікатами EAP-TLS у постійний тунель TCP/2083 TLS ліквідує втрати фрагментів IP/UDP на проміжних міжмережевих екранах — TLS автоматично й чисто сегментує великі корисні навантаження RADIUS під TCP MSS.'
        },
        {
          term: 'Масштабування зʼєднань RadSec та застереження щодо Head-of-Line Blocking',
          detail:
            'Оскільки кожен NAD підтримує довготривалий стан TLS на PSN, на PSN необхідно розраховувати ліміти файлових дескрипторів TCP/TLS-сесій (`до тисяч NAD на один PSN`), а втратні канали WAN можуть спричинити затримку head-of-line у TCP, якщо один комутатор тунелює сотні портів одним TCP-зʼєднанням без `DTLS` або подвійних сесій до PSN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: RadSec одночасно вирішує три критичні архітектурні проблеми: (1) повна конфіденційність і криптографічна цілісність проти Blast-RADIUS та прослуховування WAN, (2) відсутність хаосу з покомутаторними спільними секретами (ротація облікових даних NAD використовує автоматизоване поновлення EST/SCEP PKI замість редагування конфігів 2,000 комутаторів) та (3) прохідний для NAT філіальний CoA, що йде у зворотному напрямку через вихідний сокет `TCP/2083`, відкритий комутатором.',
        'Передумови: синхронізуйте NTP (`show ntp`) на кожному NAD та ISE PSN перед обміном сертифікатами; видайте кожному комутатору Catalyst сертифікат пристрою (`EST` або `SCEP` PKI trustpoint) із розширеннями EKU `Client Authentication` + `Server Authentication` і відповідним hostname/SAN; увімкніть `Enable RADIUS DTLS/TLS` у визначеннях NAD на ISE та привʼяжіть системний сертифікат `RADIUS DTLS` на PSN.',
        'Обмеження платформи: старіші комутатори Catalyst або сторонні IoT-комутатори можуть не підтримувати RFC 6614; якщо корпоративний CA-сертифікат прострочиться або на філіальному Catalyst 9300 зсунеться NTP, рукостискання TLS повністю впаде до виправлення (тому резервування `Critical Auth` є обовʼязковим!). У дуже великих інсталяціях `10,000+ NAD` розподіляйте зʼєднання RadSec рівномірно між кількома PSN, а не термінуйте всі комутатори на одному PSN.',
        'Попередження про операційний ризик: впровадження RadSec без автоматизованого протоколу випуску/поновлення (`EST` RFC 7030 або `SCEP`) закладає бомбу уповільненої дії, коли сертифікати trustpoint комутаторів прострочуються одночасно — викликаючи масовий збій і 802.1X, і CoA по цілих будівлях.',
        'Детермінований відкат: під час поетапного переходу на RadSec тримайте налаштованими класичні описи серверів `UDP/1812` (або резервні записи в `aaa group`); якщо невідповідність TLS trustpoint чи шифрів блокує автентифікацію на пілотному комутаторі, переключіть пріоритет `aaa group server radius` назад на запис сервера `UDP/1812` (`no protocol tls` або альтернативну групу серверів) і переконайтеся, що `show aaa servers` показує `UP`.'
      ],
      cliTitles: [
        'Конфігурація RadSec (TCP/2083 TLS) та PKI Trustpoint на Catalyst 9300/9500',
        'Привʼязка NAD RadSec у ISE 3.4 та діагностика сертифікатів DTLS/TLS'
      ],
      expected:
        'Simulated evidence: `show radius tls connections` на `C9300-BR1` показує `CONNECTED` (`TLSv1.3`) до `10.200.50.21:2083` із підтвердженою ідентичністю сервера `ise-psn1.ise.lab.internal` та `CoA-over-TLS: Enabled`, тоді як `show ports` на `ise-psn1` підтверджує прослуховування сокетів на порту `2083`.',
      comparisonTable: {
        title: 'Класичний UDP RADIUS проти RadSec TLS (`TCP/2083`) проти RadSec DTLS (`UDP/2083`)',
        headers: ['Вимір архітектури', 'Класичний UDP RADIUS (`1812/1813`)', 'RadSec TLS (`TCP/2083`)', 'RadSec DTLS (`UDP/2083`)'],
        rows: [
          ['Конфіденційність корисного навантаження', 'Приховано лише пароль/Tunnel-Pwd (метадані відкриті; TLS лише для внутрішнього EAP)', 'Повне шифрування TLS (RFC 6614)', 'Повне шифрування DTLS (RFC 7360)'],
          ['Захист від Blast-RADIUS', 'Потрібен `Message-Authenticator`', 'Криптографічно невразливий усередині TLS', 'Криптографічно невразливий усередині DTLS'],
          ['Поведінка CoA за NAT / Firewall', 'Потрібен окремий зворотний `UDP/1700`', 'Передається у вихідному сокеті `TCP/2083`', 'Використовує встановлену сесію DTLS / стан NAT'],
          ['Поведінка у втратному WAN', 'Таймери ретрансмісії для кожного запиту', 'Блокування head-of-line у TCP за втрати пакетів', 'Без TCP HoL-блокування; оптимально для шумних WAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show radius tls connections` безперервно циклічно переходить між `CONNECTING` і `DISCONNECTED` після ввімкнення RadSec на `C9300-BR1`',
          causes: [
            'Годинник комутатора не мав синхронізації NTP, що зірвало перевірку терміну дії сертифіката X.509, АБО `tls match-server-identity hostname` не збігався із SAN сертифіката ISE PSN.',
            'Або на ISE PSN не було привʼязано сертифікат до ролі використання `RADIUS DTLS` (`System Certificates`).'
          ],
          resolution: [
            'Перевірте `show clock` / `show ntp status` на комутаторі та ISE, інспектуйте `show crypto pki certificates` на комутаторі й переконайтеся, що в ISE `System Certificates` привʼязана роль `RADIUS DTLS` із відповідним FQDN у SAN.'
          ]
        },
        {
          symptom:
            'RadSec TCP/2083 чисто підключається й автентифікує пристрої, проте карантин/повторна автентифікація ISE CoA у філіях за NAT завершується невдачею',
          causes: [
            'У конфігурації NAD на ISE було вимкнено `Send CoA over RadSec`, або ISE надсилав CoA на не-NATований `NAS-IP-Address` через `UDP/1700` замість повторного використання активного зʼєднання `TCP/2083` RadSec.'
          ],
          resolution: [
            'Увімкніть CoA поверх RadSec/TLS у налаштуваннях RadSec мережевого пристрою в ISE (`Send CoA using TLS/DTLS connection`) і переконайтеся, що комутатор не навʼязує суперечливі очікування `dynamic-author` по UDP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому RadSec (`TCP/2083`) вирішує збої CoA за філіальними міжмережевими екранами NAT, які ламають традиційні схеми `UDP/1812` + `UDP/1700`?',
          a: 'У класичному RADIUS філіальний комутатор ініціює вихідний `UDP/1812` крізь міжмережевий екран NAT/PAT, проте ISE повинен ініціювати абсолютно нове вхідне зʼєднання `UDP/1700` CoA у бік філії — яке NAT і stateful-екрани блокують. У RadSec комутатор відкриває один постійний вихідний тунель `TCP/2083` TLS, і ISE надсилає повідомлення CoA назад по тому самому наявному автентифікованому TCP-потоку.',
          difficulty: 'Principal'
        },
        {
          q: 'Як RadSec автентифікує вузли замість налаштування унікальних 32-символьних спільних секретів RADIUS на 2,000 комутаторах?',
          a: 'RadSec (RFC 6614) використовує взаємну PKI-автентифікацію X.509 під час рукостискання TLS/DTLS — і trustpoint комутатора Catalyst, і сертифікат RADIUS DTLS/TLS на ISE PSN перевіряють одне одного через довірені корпоративні CA — тоді як на внутрішньому рівні пакета RADIUS застосовується стандартизований фіктивний секрет `radsec`.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли головний архітектор обере RadSec поверх `DTLS (UDP/2083)` замість `TLS (TCP/2083)` для віддалених бездротових або SD-WAN кампусів?',
          a: 'На втратних каналах WAN (LTE/широкосмуговий SD-WAN) один втрачений пакет усередині `TCP/2083` зупиняє кожну паралельну EAP-автентифікацію, мультиплексовану через єдиний TCP-потік цього комутатора (блокування head-of-line), доки TCP не виконає повторну передачу. `DTLS (UDP/2083)` зберігає повне шифрування й імунітет до Blast-RADIUS, дозволяючи окремим обмінам RADIUS повторюватися незалежно без затримки інших користувачів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `Critical Auth` (`AAA_DOWN`) разом із автоматизованим поновленням PKI (`EST`/`SCEP`) ще важливіші при використанні RadSec, ніж при UDP RADIUS?',
          a: 'Тому що RadSec цілком залежить від дійсних взаємних сертифікатів X.509 та точності часу NTP: якщо сертифікат trustpoint комутатора прострочиться або жорстко впаде перевірка CRL/OCSP без поновлення, 100% тунелів RadSec TLS одночасно впадуть по всьому обʼєкту — що робить автоматичне поновлення `EST` та IBNS 2.0 `Critical Auth` критичними шарами виживання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання RadSec (`TCP/2083`) зі взаємним TLS між Catalyst 9300 та ISE 3.4',
        objectives: [
          'Привʼязати PKI trustpoints на IOS-XE та роль сертифіката `RADIUS DTLS` на ISE 3.4.',
          'Перевірити шифровану автентифікацію `TCP/2083`, облік та доставлення CoA.'
        ],
        steps: [
          'Імпортуйте сертифікати Enterprise Root/Sub-CA як у `crypto pki trustpoint` комутатора Catalyst, так і в `Trusted Certificates` ISE та випустіть сертифікати ідентичності комутаторів.',
          'Налаштуйте `protocol tls` на порту `2083` у профілі `radius server` комутатора Catalyst та ввімкніть RadSec у записі Network Device в ISE.',
          'Переконайтеся, що `show radius tls connections` показує `CONNECTED`, і захопіть трафік на порту `2083`, щоб довести повне шифрування атрибутів і облікових даних.'
        ]
      }
    },
    {
      title: 'RadSec (RADIUS over TLS RFC 6614 i DTLS RFC 7360): szyfrowanie TCP/2083, PKI oraz mechanika CoA',
      designBrief:
        'Zastąp nieszyfrowany pod kątem metadanych UDP/MD5 RADIUS protokołem RadSec TLS (RFC 6614, TCP/2083) lub DTLS (RFC 7360, UDP/2083) na IOS-XE 17.15 i Cisco ISE 3.4 z wzajemnym uwierzytelnianiem certyfikatów X.509 oraz CoA we wspólnym połączeniu.',
      overview:
        'Gdy przedsiębiorstwa rozciągają NAC na niezaufane łącza SD-WAN, wyjścia do Internetu i chmurowe węzły ISE PSN, nieszyfrowany UDP/1812 RADIUS staje się nieakceptowalny — ujawnia atrybuty użytkowników/MAC jawnym tekstem, cierpi na gubienie pofragmentowanych pakietów UDP i polega na słabych kluczach współdzielonych MD5 podatnych na Blast-RADIUS. **RadSec (`RFC 6614` TLS przez `TCP/2083` / `RFC 7360` DTLS przez `UDP/2083`)** kapsułkuje cały ruch RADIUS Authentication, Accounting i Dynamic Authorization (`CoA`) wewnątrz wzajemnie uwierzytelnionej sesji TLS/DTLS ze stałym standardowym sekretem `radsec`.',
      keyConcepts: [
        {
          term: 'Transport RadSec (`TCP/2083` TLS vs `UDP/2083` DTLS)',
          detail:
            'Standardowy RadSec (RFC 6614) zestawia stały tunel `TCP/2083` TLS między przełącznikiem Catalyst NAD a ISE PSN, eliminując limity rozmiaru pakietu UDP i problemy wygasania sesji NAT. IOS-XE 17.x oraz ISE wspierają także `DTLS` (`UDP/2083`), gdy chcemy uniknąć blokowania head-of-line w TCP przy stratach w sieci WAN.'
        },
        {
          term: 'Wzajemne uwierzytelnianie PKI X.509 (stały sekret `radsec`)',
          detail:
            'RFC 6614 zastępuje ręczne sekrety współdzielone na każdym przełączniku wzajemną weryfikacją certyfikatów TLS (zarówno `trustpoint` PKI przełącznika Catalyst, jak i certyfikat `RADIUS DTLS/TLS` węzła ISE PSN są weryfikowane wobec zaufanych łańcuchów Enterprise CA) oraz używa wewnętrznie standardowego literalnego ciągu `radsec` do wyliczania autentykatorów pakietów.'
        },
        {
          term: 'Dwukierunkowe CoA na jednym gnieździe wewnątrz RadSec',
          detail:
            'W przeciwieństwie do klasycznego UDP RADIUS, gdzie PSN inicjują osobne zwrotne połączenia `UDP/1700` do każdego przełącznika (często blokowane przez oddziałowe NAT/zapory!), RadSec pozwala żądaniom CoA wracać wewnątrz już zestawionego wychodzącego tunelu `TCP/2083` TLS otwartego przez przełącznik.'
        },
        {
          term: 'Eliminacja fragmentacji EAP-TLS przez TCP/2083',
          detail:
            'Zamknięcie wymiany certyfikatów EAP-TLS wewnątrz stałego tunelu TCP/2083 TLS usuwa zrzuty pofragmentowanych datagramów UDP na pośrednich zaporach — TLS automatycznie i czysto segmentuje duże ładunki RADIUS zgodnie z TCP MSS.'
        },
        {
          term: 'Skalowanie połączeń RadSec oraz zastrzeżenia dotyczące Head-of-Line Blocking',
          detail:
            'Ponieważ każdy NAD utrzymuje długotrwały stan TLS na PSN, węzły PSN muszą mieć odpowiednio zwymiarowane limity deskryptorów TCP/sesji TLS (`do tysięcy NAD na jeden PSN`), a stratne łącza WAN mogą wywołać blokowanie head-of-line w TCP, gdy jeden przełącznik tuneluje setki portów jednym połączeniem TCP bez `DTLS` lub sesji do dwóch PSN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: RadSec rozwiązuje równocześnie trzy wielkie problemy architektoniczne: (1) pełną poufność i kryptograficzną integralność przeciwko Blast-RADIUS i podsłuchowi w WAN, (2) eliminację chaosu z ręcznymi kluczami współdzielonymi per przełącznik (rotacja poświadczeń NAD wykorzystuje zautomatyzowane odnawianie PKI przez EST/SCEP zamiast edycji 2,000 konfiguracji przełączników) oraz (3) przyjazne dla NAT oddziałowe CoA wracające w wychodzącym gnieździe `TCP/2083` otwartym przez przełącznik.',
        'Warunki wstępne: zsynchronizuj NTP (`show ntp`) na każdym NAD i ISE PSN przed wymianą certyfikatów; zarejestruj każdy przełącznik Catalyst w PKI z certyfikatem urządzenia (`EST` lub `SCEP` trustpoint) posiadającym EKU `Client Authentication` + `Server Authentication` oraz pasujący hostname/SAN; włącz `Enable RADIUS DTLS/TLS` w definicjach NAD w ISE i podepnij certyfikat systemowy `RADIUS DTLS` na PSN.',
        'Ograniczenia platformy: starsze przełączniki Catalyst lub przełączniki IoT firm trzecich mogą nie obsługiwać RFC 6614; jeśli firmowy certyfikat CA wygaśnie lub zegar NTP na oddziałowym Catalyst 9300 odpłynie, uzgadnianie TLS zawiedzie całkowicie do czasu naprawy (co czyni mechanizm fallback `Critical Auth` niezbędnym!). W bardzo dużych środowiskach `10,000+ NAD` rozkładaj połączenia RadSec równomiernie na wiele PSN zamiast terminować wszystkie przełączniki na jednym PSN.',
        'Ostrzeżenie o ryzyku operacyjnym: wdrożenie RadSec bez zautomatyzowanego protokołu wydawania/odnawiania (`EST` RFC 7030 lub `SCEP`) tyka jak bomba zegarowa, gdy certyfikaty trustpoint przełączników wygasną równocześnie — powodując masową awarię zarówno 802.1X, jak i CoA w całych budynkach.',
        'Deterministyczny rollback: utrzymuj skonfigurowane klasyczne serwery `UDP/1812` w pogotowiu (lub zapasowe wpisy `aaa group`) podczas etapowego przełączania na RadSec; jeśli niezgodność trustpoint TLS lub szyfrów zablokuje uwierzytelnianie na przełączniku pilotażowym, przełącz priorytet `aaa group server radius` z powrotem na wpis serwera `UDP/1812` (`no protocol tls` lub zapasową grupę serwerów) i potwierdź stan `UP` w `show aaa servers`.'
      ],
      cliTitles: [
        'Konfiguracja RadSec (TCP/2083 TLS) i PKI Trustpoint na Catalyst 9300/9500',
        'Powiązanie NAD RadSec w ISE 3.4 oraz diagnostyka certyfikatów DTLS/TLS'
      ],
      expected:
        'Simulated evidence: `show radius tls connections` na `C9300-BR1` wyświetla `CONNECTED` (`TLSv1.3`) z `10.200.50.21:2083` przy zweryfikowanej tożsamości serwera `ise-psn1.ise.lab.internal` i `CoA-over-TLS: Enabled`, a `show ports` na `ise-psn1` potwierdza nasłuchujące gniazda na porcie `2083`.',
      comparisonTable: {
        title: 'Klasyczny UDP RADIUS vs RadSec TLS (`TCP/2083`) vs RadSec DTLS (`UDP/2083`)',
        headers: ['Wymiar architektury', 'Klasyczny UDP RADIUS (`1812/1813`)', 'RadSec TLS (`TCP/2083`)', 'RadSec DTLS (`UDP/2083`)'],
        rows: [
          ['Poufność ładunku', 'Ukryte tylko hasło/Tunnel-Pwd (metadane jawne; TLS tylko dla wewnętrznego EAP)', 'Pełne szyfrowanie TLS (RFC 6614)', 'Pełne szyfrowanie DTLS (RFC 7360)'],
          ['Obrona przed Blast-RADIUS', 'Wymaga `Message-Authenticator`', 'Kryptograficznie odporny wewnątrz TLS', 'Kryptograficznie odporny wewnątrz DTLS'],
          ['Zachowanie CoA za NAT / Firewall', 'Wymaga osobnego zwrotnego `UDP/1700`', 'Podróżuje w wychodzącym gnieździe `TCP/2083`', 'Wykorzystuje zestawioną sesję DTLS / stan NAT'],
          ['Zachowanie na stratnym WAN', 'Timery retransmisji per żądanie', 'Blokowanie head-of-line w TCP przy stracie pakietów', 'Brak blokady TCP HoL; najlepsze na zaszumione łącza WAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show radius tls connections` przełącza się w pętli między `CONNECTING` a `DISCONNECTED` po włączeniu RadSec na `C9300-BR1`',
          causes: [
            'Zegar przełącznika nie był zsynchronizowany przez NTP, powodując błąd walidacji ważności certyfikatu X.509, LUB `tls match-server-identity hostname` nie pasował do pola SAN certyfikatu ISE PSN.',
            'Lub węzeł ISE PSN nie miał podpiętego certyfikatu do roli użycia `RADIUS DTLS` (`System Certificates`).'
          ],
          resolution: [
            'Sprawdź `show clock` / `show ntp status` na przełączniku i ISE, przejrzyj `show crypto pki certificates` na przełączniku i upewnij się, że w ISE `System Certificates` podpięto rolę `RADIUS DTLS` z pasującym FQDN w SAN.'
          ]
        },
        {
          symptom:
            'RadSec TCP/2083 łączy się poprawnie i uwierzytelnia urządzenia, ale kwarantanna/reautoryzacja ISE CoA zawodzi w oddziałach za NAT',
          causes: [
            'Konfiguracja NAD w ISE miała wyłączoną opcję `Send CoA over RadSec` albo wysyłała CoA na nieprzetłumaczony przez NAT adres `NAS-IP-Address` po `UDP/1700` zamiast ponownego użycia aktywnego połączenia `TCP/2083` RadSec.'
          ],
          resolution: [
            'Włącz CoA po RadSec/TLS w ustawieniach RadSec urządzenia sieciowego w ISE (`Send CoA using TLS/DTLS connection`) i upewnij się, że przełącznik nie wymusza sprzecznych oczekiwań `dynamic-author` po UDP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego RadSec (`TCP/2083`) rozwiązuje błędy CoA w oddziałach za zaporami NAT, które psują tradycyjne projekty `UDP/1812` + `UDP/1700`?',
          a: 'W klasycznym RADIUS przełącznik oddziałowy otwiera wychodzący ruch `UDP/1812` przez zaporę NAT/PAT, jednak ISE musi zainicjować zupełnie nowe przychodzące połączenie `UDP/1700` CoA w stronę oddziału — co NAT i zapory stanowe blokują. W RadSec przełącznik zestawia jeden stały wychodzący tunel `TCP/2083` TLS, a ISE odsyła komunikaty CoA z powrotem tym samym istniejącym uwierzytelnionym strumieniem TCP.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób RadSec uwierzytelnia strony zamiast konfiguracji unikatowych 32-znakowych sekretów współdzielonych RADIUS na 2,000 przełączników?',
          a: 'RadSec (RFC 6614) wykorzystuje wzajemne uwierzytelnianie PKI X.509 podczas uzgadniania TLS/DTLS — zarówno trustpoint przełącznika Catalyst, jak i certyfikat RADIUS DTLS/TLS węzła ISE PSN weryfikują się wzajemnie poprzez zaufane Enterprise CA — natomiast na wewnętrznej warstwie pakietu RADIUS używany jest ustandaryzowany umowny sekret `radsec`.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy architekt klasy Principal wybierze RadSec nad `DTLS (UDP/2083)` zamiast `TLS (TCP/2083)` dla zdalnych kampusów bezprzewodowych lub SD-WAN?',
          a: 'Na stratnych łączach WAN (LTE/szerokopasmowy SD-WAN) pojedynczy utracony pakiet wewnątrz `TCP/2083` zatrzymuje każdą równoległą wymianę EAP multipleksowaną w pojedynczym strumieniu TCP danego przełącznika (blokowanie head-of-line) do czasu retransmisji TCP. `DTLS (UDP/2083)` zachowuje pełne szyfrowanie i odporność na Blast-RADIUS, pozwalając jednocześnie niezależnie ponawiać pojedyncze wymiany RADIUS bez wstrzymywania innych użytkowników.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `Critical Auth` (`AAA_DOWN`) wraz z automatycznym odnawianiem PKI (`EST`/`SCEP`) są przy RadSec jeszcze bardziej krytyczne niż przy UDP RADIUS?',
          a: 'Ponieważ RadSec zależy całkowicie od ważnych wzajemnych certyfikatów X.509 i precyzyjnego czasu NTP: jeśli certyfikat trustpoint przełącznika wygaśnie lub sprawdzanie CRL/OCSP twardo zawiedzie bez odnowienia, 100% tuneli RadSec TLS pada jednocześnie w całej lokalizacji — co czyni automatyczne odnawianie `EST` oraz IBNS 2.0 `Critical Auth` kluczowymi warstwami przetrwania.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie RadSec (`TCP/2083`) ze wzajemnym TLS między Catalyst 9300 a ISE 3.4',
        objectives: [
          'Powiązać trustpointy PKI na IOS-XE oraz rolę certyfikatu `RADIUS DTLS` w ISE 3.4.',
          'Zweryfikować szyfrowane uwierzytelnianie `TCP/2083`, rozliczanie i dostarczanie CoA.'
        ],
        steps: [
          'Zaimportuj certyfikaty Enterprise Root/Sub-CA zarówno do `crypto pki trustpoint` na Catalyst, jak i `Trusted Certificates` w ISE oraz wystaw certyfikaty tożsamości przełączników.',
          'Skonfiguruj `protocol tls` na porcie `2083` w sekcji `radius server` przełącznika Catalyst oraz włącz RadSec we wpisie Network Device w ISE.',
          'Potwierdź, że `show radius tls connections` wyświetla `CONNECTED` oraz przechwyć ruch na porcie `2083`, aby udowodnić pełne zaszyfrowanie atrybutów i poświadczeń.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 11. nac-radius-loadbalance-coa-reauth
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-radius-loadbalance-coa-reauth',
    {
      title: 'Балансування навантаження RADIUS (`least-outstanding`), проміжний облік (Interim Accounting) і кореляція сесій CoA',
      designBrief:
        'Опануйте нативну привʼязку сесій IOS-XE RADIUS `least-outstanding`, проміжні оновлення обліку (`newinfo periodic`), кореляцію `Audit-Session-Id` та поведінку ACK/NAK у RFC 5176 CoA.',
      overview:
        'Динамічні робочі процеси NAC — портальна перевірка відповідності posture, зміна VLAN профайлером та SOAR ANC карантин — цілковито залежать від асинхронних пакетів **Change of Authorization (CoA, RFC 5176)**, що досягають точного запису сесії Catalyst через мілісекунди або години після входу. Коли на комутаторах бракує `aaa accounting update newinfo periodic`, не передається `Audit-Session-Id` або неправильно налаштована привʼязка балансування між PSN, CoA непомітно зазнає невдачі з кодом `404/503 Session Context Not Found`, навіть коли початкова 802.1X працює чисто.',
      keyConcepts: [
        {
          term: 'IOS-XE `load-balance method least-outstanding` та привʼязка EAP-сесій',
          detail:
            'Розподіляє нові діалоги EAP по PSN із найменшою кількістю активних транзакцій без відповіді (`batch-size 25` ротується після 25 сесій, а не по кожному пакету!), водночас автоматично привʼязуючи всі подальші раунди `Access-Challenge` активного діалогу EAP до ТОГО САМОГО PSN — без потреби у зовнішньому балансувальнику F5.'
        },
        {
          term: 'Облік `Start`, `Interim-Update` (`newinfo periodic`) і `Stop`',
          detail:
            '`aaa accounting dot1x default start-stop` надсилає `Acct-Status-Type=Start` під час авторизації, проте кінцевий пристрій часто отримує IP від DHCP (`Framed-IP-Address`) ПІСЛЯ завершення початкової 802.1X! Увімкнення `aaa accounting update newinfo periodic <minutes>` змушує комутатор надсилати оновлені пакети `Interim-Update`, щойно DHCP/IPDT дізнається IP клієнта, тож ISE MnT/pxGrid та CoA мають актуальні зіставлення IP-to-Session.'
        },
        {
          term: 'Механіка кореляції `Audit-Session-Id` та `Acct-Session-Id`',
          detail:
            'Кожна сесія IBNS 2.0 генерує глобально унікальний 24-символьний шістнадцятковий `cisco-av-pair="audit-session-id=..."`, що звʼязує IP комутатора, мітку часу й лічильник послідовності. ISE індексує живі сесії та формує пакети CoA (`CoA-Request` Port-Bounce, Reauth або Disconnect) за допомогою `Audit-Session-Id` + `Calling-Station-Id`, щоб порти `multi-auth` із 3 пристроями ніколи не скинули не той хост!'
        },
        {
          term: 'Типи дій RFC 5176 CoA та коди NAK (`402`, `503`, `504`)',
          detail:
            'ISE надсилає три основні типи CoA поверх `UDP/1700` (або RadSec): `Reauthenticate` (`subscriber:command=reauthenticate`, безрозривна переоцінка зі збереженням лінку), `Port-Bounce` (`bounce-host-port`, розриває лінк на 1–3с для примусового оновлення DHCP після зміни VLAN) та `Disconnect-Request` (`CoA-Terminate`). Комутатор відповідає `CoA-ACK (44)` або `CoA-NAK (45)` із `Error-Cause` за RFC 5176 (`402=Missing Attr`, `503=Session Context Not Found`, `504=Invalid Request`).'
        },
        {
          term: '`ignore-acct-port` / `ignore-auth-port` та ізоляція `non-responsive`',
          detail:
            'У `aaa group server radius` параметри `batch-size` та `deadtime` запобігають блокуванню черг обліку одним завислим PSN (`aaa accounting send stop-record authentication failure` гарантує чисте закриття відхилених/перерваних контекстів на MnT).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть, чому `aaa accounting update newinfo` (або `newinfo periodic 1440`) обовʼязковий у сучасному кампусному NAC: 802.1X автентифікує ДО того, як DHCP видає адресу IPv4/IPv6, тож початковий `Access-Request` не містить IP. Щойно `IP Device Tracking` (`device-tracking`) вивчає `10.30.14.88`, `newinfo` миттєво запускає `Accounting Interim-Update` із `Framed-IP-Address`, оновлюючи ISE MnT, міжмережеві екрани pxGrid і відкриваючи можливість IP-таргетованого ANC CoA.',
        'Передумови: увімкніть `device-tracking` (`ip device tracking` / `device-tracking policy`) на VLAN/портах доступу; налаштуйте `aaa accounting identity default start-stop group ISE_PROD_GRP` (облік `identity` в IBNS 2.0 однаково обробляє і dot1x, і MAB); налаштуйте `aaa server radius dynamic-author`, додавши довіру КОЖНОМУ IP PSN і вказавши `domain` / `auth-type any` (`all`).',
        'Обмеження платформи: занадто агресивний інтервал `aaa accounting update periodic` (наприклад, кожну `1 minute` на `100,000` пристроях) заливає PSN та MnT приблизно `~1,667` зайвими записами обліку за секунду! Найкраща практика Cisco використовує `newinfo` (тригер за подією зміни IP/атрибута) у парі з довгим страхувальним оновленням `periodic 1440` (`24h`).',
        'Попередження про операційний ризик: конфігурація `aaa server radius dynamic-author` із розбіжністю `auth-type session-key`, пропуском `ignore-server-key` проти явного по-PSN `server-key` або глобальний дозвіл `CoA` `Port-Bounce` у промислових VLAN для ПЛК/VoIP тихо зриває відновлення posture або обриває канали живого лікарняного/OT обладнання.',
        'Детермінований відкат: якщо надто частий облік `periodic` перенавантажує CPU MnT або новий профіль `CoA` викликає небажані пересмикування портів, поверніть `periodic` до `1440` (`aaa accounting update newinfo periodic 1440`), змініть прапорець CoA в ISE Authorization Profile із `Port-Bounce` на `Reauthenticate` та перевірте `show aaa dynamic-author statistics` на відсутність шторму NAK.'
      ],
      cliTitles: [
        'Нативне балансування навантаження Catalyst 9300, облік Newinfo та Dynamic-Author CoA',
        'Верифікація транзакцій CoA та Audit-Session-Id на комутаторі й ISE'
      ],
      expected:
        'Simulated evidence: `show aaa dynamic-author statistics` фіксує `1,281 CoA-ACK` відповідь на `1,284` запити, а `show access-session` підтверджує `Audit-Session-ID: 0A0A320A000014226762E110` плюс вивчений `IPv4 Address: 10.30.14.88`, переданий через проміжний облік `newinfo`.',
      comparisonTable: {
        title: 'Дії RADIUS CoA та сигнатури відмов RFC 5176 NAK',
        headers: ['Команда CoA / Відповідь', 'Корисне навантаження / Код на дроті', 'Поведінка комутатора щодо пристрою', 'Типовий інженерний сценарій'],
        rows: [
          ['`Reauthenticate`', '`subscriber:command=reauthenticate`', 'Утримує лінк UP; повторно запускає обмін auth/dACL/SGT', 'Підвищення posture (`Quarantine -> Permit`), зміна ролі'],
          ['`Port-Bounce`', '`bounce-host-port`', 'Опускає й підіймає фізичний лінк (`1-3s`)', 'Переміщення між VLAN із примусовим оновленням DHCP в ОС'],
          ['`Disconnect / Terminate`', '`Disconnect-Request` (Code 40)', 'Миттєво очищує сесію і скидає авторизацію порту', 'Відкликання скомпрометованого хоста / завершення гостьової сесії'],
          ['`CoA-NAK (Error 503)`', 'Code 45 + `Error-Cause=503`', 'Комутатор відхиляє CoA; сесія не змінюється', 'Пристрій відʼєднано, він перейшов у роумінг або застарів `Audit-Session-Id`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Профайлер ISE розпізнає принтер Canon і запускає CoA, проте ISE звітує `CoA Failed`, а `show aaa dynamic-author statistics` показує нуль отриманих пакетів CoA',
          causes: [
            'На комутаторі Catalyst був відсутній запис `aaa server radius dynamic-author` для конкретного IP PSN, що надіслав CoA (або не збігся спільний ключ).',
            'Або проміжний міжмережевий екран/ACL відкинув `UDP/1700` від підмережі ISE PSN до `Loopback0` комутатора.'
          ],
          resolution: [
            'Переконайтеся, що `aaa server radius dynamic-author` містить КОЖЕН IP PSN із відповідним секретом та `auth-type any`, перевірте дозвіл `UDP/1700` (`PSNs -> NAD Loopbacks`) на міжмережевому екрані та проінспектуйте `show aaa dynamic-author statistics`.'
          ]
        },
        {
          symptom:
            'Комутатор записує `CoA NAK 503 Session Context Not Found` щоразу, коли SOAR/ANC надсилає карантин за IP-адресою (`10.30.14.88`)',
          causes: [
            'Відсутність `device-tracking` або `aaa accounting update newinfo` призвела до того, що ISE ніколи не отримав Interim-Update із `Framed-IP-Address` після DHCP.',
            'Або пристрій перейшов на інший комутатор/точку доступу, чий `Accounting-Start` ще не перезаписав застаріле зіставлення на PSN.'
          ],
          resolution: [
            'Увімкніть `device-tracking` та `aaa accounting identity default start-stop` + `aaa accounting update newinfo periodic 1440`, а потім перевірте, що MnT Live Sessions показує коректні IPv4/IPv6-адреси пристроїв.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `aaa accounting update newinfo periodic 1440` значно переважає `aaa accounting update periodic 5` у кампусі на 50,000 портів?',
          a: 'Запуск 5-хвилинних періодичних оновлень на 50,000 активних сесій заливає PSN та MnT приблизно 167 надлишковими пакетами обліку щосекунди, навіть коли нічого не змінювалося. `newinfo` ініціює негайний `Interim-Update` ЛИШЕ за значущої зміни атрибута сесії (наприклад, коли `IP Device Tracking` дізнається IPv4/IPv6 після DHCP), тоді як `1440` додає мʼякий 24-годинний heartbeat.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку саме проблему вирішує `load-balance method least-outstanding batch-size 25` на комутаторах IOS-XE без потреби у зовнішньому балансувальнику F5?',
          a: 'Чистий по-пакетний round-robin розкидає багатоетапні обміни `Access-Request`/`Access-Challenge` EAP-TLS між різними PSN, ламаючи стан TLS. `least-outstanding batch-size 25` обирає PSN із найменшою чергою очікування для кожної нової партії сесій, утримуючи всі EAP-кадри окремої сесії привʼязаними до того ж самого PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому комутатори Catalyst під керуванням IBNS 2.0 віддають перевагу `aaa accounting identity default start-stop` над застарілим `aaa accounting dot1x default start-stop`?',
          a: 'Застарілий облік `dot1x` відстежує лише сесії 802.1X та пропускає події MAB або WebAuth, якщо не привʼязати окремі списки обліку. `aaa accounting identity` уніфіковано журналює записи `Start`, `Interim-Update` та `Stop` для `802.1X`, `MAB` і `WebAuth` під єдиним контекстом `Audit-Session-Id`.',
          difficulty: 'Senior'
        },
        {
          q: 'Які три найпоширеніші інженерні першопричини виникають під час розслідування `CoA-NAK Error-Cause 503 (Session Context Not Found)`?',
          a: '(1) Кінцевий пристрій фізично відʼєднався або перейшов у роумінг на інший комутатор/WLC, поки ISE ще утримував старий запис сесії, (2) `Audit-Session-Id` не був надісланий або різнився між автентифікацією та CoA (відсутнє `radius-server vsa send authentication`), або (3) раптове перезавантаження комутатора очистило локальні таблиці сесій без надходження `Accounting-Stop` на MnT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка `least-outstanding`, обліку `newinfo` та форензики CoA ACK/NAK',
        objectives: [
          'Простежити передачу IP клієнта в ISE через `newinfo` Interim-Update після завершення DHCP.',
          'Ініціювати CoA `Reauthenticate` проти `Port-Bounce` і перевірити `show aaa dynamic-author statistics`.'
        ],
        steps: [
          'Налаштуйте `aaa accounting identity default start-stop`, `aaa accounting update newinfo periodic 1440` та `load-balance method least-outstanding batch-size 25`.',
          'Автентифікуйте DHCP-клієнта на `Gi1/0/14` і переконайтеся, що MnT Live Sessions заповнює IPv4-адресу клієнта за лічені секунди після DHCP ACK.',
          'Запустіть CoA Reauthenticate із ISE MnT Live Logs і переконайтеся, що лічильник `CoA ACK responses sent` на комутаторі зріс.'
        ]
      }
    },
    {
      title: 'Równoważenie obciążenia RADIUS (`least-outstanding`), rozliczanie okresowe (Interim Accounting) i korelacja sesji CoA',
      designBrief:
        'Opanuj natywne przypinanie sesji IOS-XE RADIUS `least-outstanding`, aktualizacje rozliczania (`newinfo periodic`), korelację `Audit-Session-Id` oraz zachowanie odpowiedzi ACK/NAK dla RFC 5176 CoA.',
      overview:
        'Dynamiczne scenariusze NAC — portalowe sprawdzanie zgodności posture, zmiany VLAN przez profilowanie i kwarantanna SOAR ANC — zależą całkowicie od asynchronicznych pakietów **Change of Authorization (CoA, RFC 5176)** docierających do właściwego rekordu sesji Catalyst milisekundy lub godziny po zalogowaniu. Gdy na przełącznikach brakuje `aaa accounting update newinfo periodic`, nie jest wysyłany `Audit-Session-Id` lub błędnie skonfigurowano równoważenie między PSN, mechanizm CoA zawodzi po cichu z błędem `404/503 Session Context Not Found`, mimo że początkowy 802.1X działa poprawnie.',
      keyConcepts: [
        {
          term: 'IOS-XE `load-balance method least-outstanding` i przypinanie sesji EAP',
          detail:
            'Rozkłada nowe rozmowy EAP pomiędzy węzły PSN z najmniejszą liczbą aktywnych transakcji oczekujących na odpowiedź (`batch-size 25` rotuje co 25 sesji zamiast co pakiet!), jednocześnie automatycznie przypinając wszystkie kolejne rundy `Access-Challenge` trwającej wymiany EAP do TEGO SAMEGO PSN — bez konieczności użycia zewnętrznego load balancera F5.'
        },
        {
          term: 'Rozliczanie `Start`, `Interim-Update` (`newinfo periodic`) i `Stop`',
          detail:
            '`aaa accounting dot1x default start-stop` wysyła `Acct-Status-Type=Start` przy autoryzacji, lecz punkt końcowy często uzyskuje adres IP z DHCP (`Framed-IP-Address`) dopiero PO zakończeniu początkowego 802.1X! Włączenie `aaa accounting update newinfo periodic <minutes>` wymusza na przełączniku wysłanie zaktualizowanych pakietów `Interim-Update`, gdy tylko DHCP/IPDT pozna adres IP klienta, aby ISE MnT/pxGrid i CoA utrzymywały dokładne mapowania IP-to-Session.'
        },
        {
          term: 'Mechanika korelacji `Audit-Session-Id` oraz `Acct-Session-Id`',
          detail:
            'Każda sesja IBNS 2.0 generuje globalnie unikatowy 24-znakowy szesnastkowy identyfikator `cisco-av-pair="audit-session-id=..."` łączący IP przełącznika, znacznik czasu i licznik sekwencyjny. ISE indeksuje aktywne sesje oraz konstruuje pakiety CoA (`CoA-Request` Port-Bounce, Reauth lub Disconnect) na podstawie `Audit-Session-Id` + `Calling-Station-Id`, dzięki czemu porty `multi-auth` z 3 punktami końcowymi nigdy nie zresetują niewłaściwego urządzenia!'
        },
        {
          term: 'Typy akcji RFC 5176 CoA i kody NAK (`402`, `503`, `504`)',
          detail:
            'ISE wysyła trzy główne typy CoA przez `UDP/1700` (lub RadSec): `Reauthenticate` (`subscriber:command=reauthenticate`, bezprzerwowa reewaluacja z utrzymaniem łącza), `Port-Bounce` (`bounce-host-port`, rozłącza link na 1–3s w celu wymuszenia odnowienia DHCP po zmianie VLAN) oraz `Disconnect-Request` (`CoA-Terminate`). Przełącznik odsyła `CoA-ACK (44)` lub `CoA-NAK (45)` z kodem `Error-Cause` z RFC 5176 (`402=Missing Attr`, `503=Session Context Not Found`, `504=Invalid Request`).'
        },
        {
          term: '`ignore-acct-port` / `ignore-auth-port` i izolacja `non-responsive`',
          detail:
            'W `aaa group server radius` parametry `batch-size` i `deadtime` zapobiegają blokowaniu kolejek accounting przez jeden zawieszony PSN (`aaa accounting send stop-record authentication failure` zapewnia czyste zamykanie odrzuconych/przerwanych kontekstów w MnT).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź, dlaczego `aaa accounting update newinfo` (lub `newinfo periodic 1440`) jest obowiązkowe w nowoczesnym kampusowym NAC: 802.1X uwierzytelnia PRZED przydzieleniem adresu IPv4/IPv6 przez DHCP, więc początkowy `Access-Request` nie zawiera IP. Gdy `IP Device Tracking` (`device-tracking`) nauczy się `10.30.14.88`, `newinfo` natychmiast wyzwala `Accounting Interim-Update` z `Framed-IP-Address`, aktualizując ISE MnT, zapory pxGrid i umożliwiając kierowane po IP akcje ANC CoA.',
        'Warunki wstępne: włącz `device-tracking` (`ip device tracking` / `device-tracking policy`) na sieciach VLAN/portach dostępowych; skonfiguruj `aaa accounting identity default start-stop group ISE_PROD_GRP` (accounting `identity` w IBNS 2.0 obsługuje jednolicie zarówno dot1x, jak i MAB); skonfiguruj `aaa server radius dynamic-author` ufający KAŻDEMU IP węzłów PSN wraz z pasującym `domain` / `auth-type any` (`all`).',
        'Ograniczenia platformy: zbyt agresywne ustawienie `aaa accounting update periodic` (np. co `1 minute` przy `100,000` urządzeń) zalewa węzły PSN i MnT liczbą `~1,667` nadmiarowych zapisów rozliczania na sekundę! Dobra praktyka Cisco łączy `newinfo` (zdarzeniowy wyzwalacz przy zmianie IP/atrybutu) z długim odświeżaniem bezpieczeństwa `periodic 1440` (`24h`).',
        'Ostrzeżenie o ryzyku operacyjnym: konfiguracja `aaa server radius dynamic-author` z niezgodnością `auth-type session-key` lub pominięcie `ignore-server-key` vs jawnego `server-key` per PSN, albo globalne zezwolenie na `CoA` `Port-Bounce` w przemysłowych VLAN-ach PLC/VoIP po cichu psuje naprawę posture lub zrywa aktywne połączenia urządzeń szpitalnych/OT.',
        'Deterministyczny rollback: jeśli zbyt częste okresowe `accounting` wysyca CPU MnT lub nowy profil `CoA` wywołuje niepożądane resety portów, zwiększ `periodic` z powrotem do `1440` (`aaa accounting update newinfo periodic 1440`), zmień flagę CoA w profilu autoryzacji ISE z `Port-Bounce` na `Reauthenticate` oraz zweryfikuj `show aaa dynamic-author statistics`, potwierdzając brak burz NAK.'
      ],
      cliTitles: [
        'Natywne równoważenie obciążenia Catalyst 9300, rozliczanie Newinfo oraz Dynamic-Author CoA',
        'Weryfikacja transakcji CoA i Audit-Session-Id na przełączniku oraz ISE'
      ],
      expected:
        'Simulated evidence: `show aaa dynamic-author statistics` odnotowuje `1,281 CoA-ACK` odpowiedzi na `1,284` żądań, a `show access-session` potwierdza `Audit-Session-ID: 0A0A320A000014226762E110` oraz nauczony adres `IPv4 Address: 10.30.14.88` przekazany przez okresowe rozliczanie `newinfo`.',
      comparisonTable: {
        title: 'Akcje RADIUS CoA oraz sygnatury błędów RFC 5176 NAK',
        headers: ['Polecenie CoA / Odpowiedź', 'Ładunek / Kod w sieci', 'Zachowanie przełącznika na porcie', 'Typowe zastosowanie inżynierskie'],
        rows: [
          ['`Reauthenticate`', '`subscriber:command=reauthenticate`', 'Utrzymuje link UP; ponawia wymianę auth/dACL/SGT', 'Awans posture (`Quarantine -> Permit`), zmiana roli'],
          ['`Port-Bounce`', '`bounce-host-port`', 'Cykluje link fizyczny dół/góra (`1-3s`)', 'Przeniesienie między VLAN wymuszające odnowienie DHCP w OS'],
          ['`Disconnect / Terminate`', '`Disconnect-Request` (Code 40)', 'Natychmiast czyści sesję i zrywa autoryzację portu', 'Odebranie dostępu skompromitowanego hosta / wygaśnięcie gościa'],
          ['`CoA-NAK (Error 503)`', 'Code 45 + `Error-Cause=503`', 'Przełącznik odrzuca CoA; sesja bez zmian', 'Host odłączony, przeniósł się lub nieaktualny `Audit-Session-Id`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Profiler ISE wykrywa drukarkę Canon i wysyła CoA, lecz ISE raportuje `CoA Failed`, a `show aaa dynamic-author statistics` wykazuje zero odebranych pakietów CoA',
          causes: [
            'Przełącznik Catalyst nie miał wpisu `aaa server radius dynamic-author` dla konkretnego IP węzła PSN wysyłającego CoA (lub nie zgadzał się klucz współdzielony).',
            'Lub pośrednia zapora/ACL odrzucała ruch `UDP/1700` z podsieci ISE PSN do `Loopback0` przełącznika.'
          ],
          resolution: [
            'Upewnij się, że `aaa server radius dynamic-author` wymienia KAŻDY adres IP PSN z poprawnym sekretem i `auth-type any`, potwierdź reguły zapory dopuszczające `UDP/1700` (`PSNs -> NAD Loopbacks`) i sprawdź `show aaa dynamic-author statistics`.'
          ]
        },
        {
          symptom:
            'Przełącznik loguje `CoA NAK 503 Session Context Not Found` za każdym razem, gdy SOAR/ANC wysyła kwarantannę po adresie IP (`10.30.14.88`)',
          causes: [
            'Brak `device-tracking` lub `aaa accounting update newinfo` sprawił, że ISE nigdy nie otrzymał po DHCP pakietu Interim-Update z `Framed-IP-Address`.',
            'Lub punkt końcowy przełączył się do innego przełącznika/AP, którego `Accounting-Start` nie nadpisał jeszcze nieaktualnego mapowania na PSN.'
          ],
          resolution: [
            'Włącz `device-tracking` oraz `aaa accounting identity default start-stop` + `aaa accounting update newinfo periodic 1440`, a następnie potwierdź, że MnT Live Sessions wyświetla poprawne adresy IPv4/IPv6 punktów końcowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `aaa accounting update newinfo periodic 1440` przewyższa znacząco `aaa accounting update periodic 5` w kampusie na 50,000 portów?',
          a: 'Wysyłanie okresowych aktualizacji co 5 minut dla 50,000 aktywnych sesji zalewa węzły PSN i MnT liczbą ~167 zbędnych pakietów rozliczania na sekundę, nawet gdy nic się nie zmieniło. `newinfo` wyzwala natychmiastowy `Interim-Update` WYŁĄCZNIE przy istotnej zmianie atrybutu sesji (np. gdy `IP Device Tracking` pozna adres IPv4/IPv6 po DHCP), podczas gdy `1440` zapewnia łagodne 24-godzinne potwierdzenie żywotności.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki dokładnie problem rozwiązuje `load-balance method least-outstanding batch-size 25` na przełącznikach IOS-XE bez konieczności stosowania zewnętrznego load balancera F5?',
          a: 'Czysty round-robin per pakiet rozrzuca wieloetapową wymianę `Access-Request`/`Access-Challenge` EAP-TLS między różne PSN, zrywając stan TLS. `least-outstanding batch-size 25` wybiera PSN z najkrótszą kolejką oczekujących transakcji dla nowej partii sesji, utrzymując jednocześnie wszystkie ramki EAP pojedynczej sesji przypięte do tego samego PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przełączniki Catalyst z IBNS 2.0 preferują `aaa accounting identity default start-stop` zamiast starszego `aaa accounting dot1x default start-stop`?',
          a: 'Starsze rozliczanie `dot1x` śledzi wyłącznie sesje 802.1X i pomija zdarzenia MAB lub WebAuth, jeśli nie podepnie się osobnych list rozliczania. `aaa accounting identity` jednolicie rejestruje rekordy `Start`, `Interim-Update` i `Stop` dla `802.1X`, `MAB` oraz `WebAuth` w jednym kontekście `Audit-Session-Id`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie są trzy najczęstsze przyczyny inżynierskie podczas analizy błędu `CoA-NAK Error-Cause 503 (Session Context Not Found)`?',
          a: '(1) Punkt końcowy odłączył się fizycznie lub przełączył do innego przełącznika/WLC, gdy ISE nadal trzymał stary rekord sesji, (2) `Audit-Session-Id` nie był wysyłany lub różnił się między uwierzytelnianiem a CoA (brak `radius-server vsa send authentication`), lub (3) cichy restart przełącznika wyczyścił lokalne tabele sesji bez wysłania `Accounting-Stop` do MnT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja `least-outstanding`, rozliczania `newinfo` oraz forensyki CoA ACK/NAK',
        objectives: [
          'Zaobserwować wysłanie adresu IP klienta do ISE przez `newinfo` Interim-Update po zakończeniu DHCP.',
          'Wywołać CoA `Reauthenticate` vs `Port-Bounce` i zbadać `show aaa dynamic-author statistics`.'
        ],
        steps: [
          'Skonfiguruj `aaa accounting identity default start-stop`, `aaa accounting update newinfo periodic 1440` oraz `load-balance method least-outstanding batch-size 25`.',
          'Uwierzytelnij klienta DHCP na `Gi1/0/14` i potwierdź, że MnT Live Sessions uzupełnia adres IPv4 klienta w ciągu sekund od DHCP ACK.',
          'Wywołaj CoA Reauthenticate z poziomu ISE MnT Live Logs i potwierdź wzrost licznika `CoA ACK responses sent` na przełączniku.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 12. nac-tacacs-device-admin-command-sets
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-tacacs-device-admin-command-sets',
    {
      title: 'Внутрішня будова протоколу TACACS+ (RFC 8907): Single-Connect TCP/49, Shell Profiles і регулярні вирази Command Sets',
      designBrief:
        'Побудуйте безвідмовне адміністрування пристроїв TACACS+ (RFC 8907 та RFC 9887 over TLS 1.3) із повторним використанням єдиного зʼєднання TCP/49, точною механікою станів послідовності, Shell Profiles, пастками regex у Command Sets та аварійним локальним резервом (break-glass).',
      overview:
        'Тоді як RADIUS домінує в доступі кінцевих пристроїв, **TACACS+ (`RFC 8907` / сучасне TLS-розширення `RFC 9887`)** керує CLI/API адмініструванням інфраструктури, оскільки працює надійно поверх `TCP/49`, розділяє **Authentication**, **покомандну Authorization** та **Accounting** і приховує корпус пакета (через обфускацію MD5 XOR у `RFC 8907` або повне шифрування TLS 1.3 у `RFC 9887`), а не лише поле пароля. Проте дрібні помилки у порядку `method-list` в IOS-XE, пропуск `aaa authorization config-commands`, хибні regex у ISE `Command Set` або нерозуміння скидання сокета `single-connection` регулярно блокують інженерам доступ до комутаторів або залишають операторам першої лінії небажані права root-конфігурації.',
      keyConcepts: [
        {
          term: 'Дротова анатомія RFC 8907 (`12-байтовий відкритий заголовок` + `MD5-обфусковане тіло` проти `RFC 9887` TLS 1.3)',
          detail:
            'Класичний TACACS+ (`RFC 8907` розд. 4.5 та 10.1) використовує **нешифрований 12-байтовий відкритий заголовок** (`version=0xC0/0xC1`, `type=1/2/3`, `seq_no`, `flags`, `session_id`, `length`) і тіло з ітеративною MD5 XOR-обфускацією — це НЕ криптографічне шифрування, і воно не дає захисту цілісності чи повторів! Management VRF ізолює лише *маршрутизацію* (НЕ конфіденційність трафіку); загортайте RFC 8907 у IPsec або розгортайте **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)**.'
        },
        {
          term: 'Постійне повторне використання сокета `single-connection` проти розриву TCP на кожну надіслану команду',
          detail:
            'Без `single-connection` кожна надіслана CLI-команда (`show run`, `conf t`, `interface ...`) ініціює AAA-транзакцію, яка відкриває й закриває нове 3-крокове рукостискання `TCP/49` — створюючи шторм сокетів на ISE PSN під час запусків Ansible/Netmiko! (Окремі натискання клавіш рухаються всередині каналу SSH до комутатора.) `single-connection` мультиплексує AAA-транзакції через один постійний сокет `TCP/49` (із різними `session_id`).'
        },
        {
          term: 'Shell Profiles (`priv-lvl`, `custom attributes`) проти Command Sets (regex за першим збігом)',
          detail:
            '`Shell Profile` встановлює привілей сесії (`priv-lvl=15`, `autocommand` або NX-OS `shell:roles="network-operator"`). `Command Sets` оцінюють кожну виконану команду згори донизу за правилами `Permit` / `Deny` / `DenyAlways` щодо `command` + `arguments` (наприклад, дозволяючи `show` з будь-якими аргументами, але забороняючи `reload` чи `erase`).'
        },
        {
          term: '`aaa authorization config-commands` та семантика резервування IOS-XE',
          detail:
            'Без `aaa authorization config-commands` IOS-XE авторизує `configure terminal` (`exec` / рівень 15), а далі пропускає TACACS+-авторизацію для кожної підкоманди, введеної в режимі конфігурації (`router bgp`, `no vlan 10`)! Крім того, `if-authenticated` дозволяє вже авторизованим сесіям працювати ЛИШЕ тоді, коли сервери TACACS+ недосяжні (`ERROR`), а НЕ коли TACACS+ явно повертає `FAIL` (заборонена команда).'
        },
        {
          term: 'Аварійний локальний доступ Break-Glass та захист консолі',
          detail:
            'Продуктивні списки AAA завжди привʼязують `CONSOLE_AUTH local group TACACS_GRP` (на фізичній серійній консолі локальний метод іде першим!) і `VTY_AUTH group TACACS_GRP local` (локальний резерв ЛИШЕ тоді, коли всі сервери TACACS+ повертають `ERROR`/тайм-аут — ніколи при неправильному паролі) у парі з депонованим у сховищі локальним `username ... privilege 15 secret`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: пройдіть три незалежні фази TACACS+, коли інженер підключається через SSH до комутатора Catalyst: (1) `AuthN` перевіряє пароль AD/MFA через `VTY_AUTH`, (2) `AuthZ EXEC` перевіряє `Shell Profile`, призначаючи `priv-lvl=15` (або `priv-lvl=1`), (3) `AuthZ Commands 15` надсилає КОЖНУ команду + аргументи (включно з підкомандами конфігурації, якщо ввімкнено `config-commands`!) на оцінку Command Set в ISE, а (4) `Acct Commands 15` журналює як дозволені, так і відхилені спроби на MnT.',
        'Передумови: переконайтеся, що активна ліцензія `ISE Device Admin` та персона Device Admin увімкнена на цільових PSN; перевірте доступність `TCP/49` із `Loopback0`/менеджмент-VRF до PSN; заздалегідь створіть локального аварійного адміністратора (хеш scrypt/type-9 `secret 9`!) ДО ввімкнення `aaa authorization` на лініях VTY; тестуйте друге SSH-вікно, тримаючи початкову SSH-сесію відкритою!',
        'Обмеження платформи: класичний TACACS+ (`RFC 8907` розд. 4.5 та 10.1) має відкритий 12-байтовий заголовок і MD5 XOR-обфускацію тіла замість AES/TLS із перевіркою цілісності — Management VRF дає лише маршрутизаційну сегментацію, а не конфіденційність, тож вимоги NIST/FIPS потребують IPsec-транспорту або **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)**. `Command Sets` перевіряють regex суворо за розгорнутими токенами команд IOS/NX-OS (`configure terminal`, а НЕ `conf t` — комутатор розгортає скорочення перед надсиланням `TACACS+ AUTHOR REQUEST`).',
        'Попередження про операційний ризик: ніколи не застосовуйте `aaa authorization commands 15 default group TACACS_GRP` без резерву `local` чи `if-authenticated` і ніколи не закривайте активну SSH-сесію до перевірки авторизації `show` + `configure terminal` в окремій паралельній SSH-сесії — помилковий Command Set (у `Permit` забули `exit`/`show`) миттєво заблокує чинних адміністраторів.',
        'Детермінований відкат: тримайте активну SSH-сесію відкритою під час змін AAA (`configure terminal` -> `aaa ...`) або використовуйте `configure replace ... revert trigger timer 5` в IOS-XE! Якщо одрук у Command Set заблокував `conf t` через VTY, підключіться через позасмугову консоль (`CONSOLE_AUTH` спершу перевіряє `local`), видаліть або відкотіть рядок `aaa authorization` і відновіть чисту політику на ISE.'
      ],
      cliTitles: [
        'Посилення RFC 8907 TACACS+ на Catalyst 9300/9500, Single-Connect і Config-Command AuthZ',
        'Перевірка сокета TACACS+, модель ISE Command Set та симульоване трасування AuthZ'
      ],
      expected:
        'Simulated evidence: `show tacacs` підтверджує `Socket opens: 1 (single-connection active)` із `4,820` циклами читання/запису поверх єдиного постійного сокета `TCP/49` (`Server status: UP`), тоді як `Tier2_NetOps_CmdSet` в ISE явно блокує `reload`/`erase`/`aaa` і дозволяє розгорнуте `configure terminal` + обмежені за інтерфейсами команди.',
      comparisonTable: {
        title: 'Поведінка оцінювання TACACS+ RFC 8907 та крайні випадки Method-List',
        headers: ['Сценарій / Конфігурація', 'Поведінка комутатора та ISE', 'Вплив на безпеку / експлуатацію', 'Рекомендований стандарт'],
        rows: [
          ['Пропущено `aaa authorization config-commands`', 'Перевіряється лише EXEC (`conf t`); підкоманди не перевіряються', 'Оператор із правом `conf t` може виконати `router` або `no vlan`!', 'ЗАВЖДИ вмикайте `aaa authorization config-commands`'],
          ['Пропущено `single-connection`', 'Нове 3-крокове TCP-рукостискання на кожну введену команду CLI', 'Високе навантаження на сокети/CPU під час сесій Ansible/SSH', 'Увімкніть `single-connection` на IOS-XE + ISE'],
          ['`if-authenticated` у списку команд', 'Дозволяє команди ЛИШЕ якщо ВСІ сервери TACACS+ не відповідають', 'Явний `FAIL` (`Deny`) від ISE все одно чисто блокує команду', 'Додавайте `if-authenticated` до списків команд VTY'],
          ['`Permit` regex для скорочення (`conf t`)', 'Комутатор спершу розгортає `conf t` -> `configure terminal`', 'Короткий regex не збігається з розгорнутою командою й тихо провалюється', 'Завжди пишіть Command Sets із повними розгорнутими токенами IOS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Інженери NetOps рівня Tier-2, яким дозволено `configure terminal` в ISE Command Sets, також можуть виконувати `no router bgp 65100`, хоча `router` НЕ дозволено в Command Set',
          causes: [
            'У конфігурації Catalyst IOS-XE було пропущено `aaa authorization config-commands`, через що комутатор припиняв надсилати запити TACACS+, щойно користувач заходив у режим `(config)#`.'
          ],
          resolution: [
            'Додайте `aaa authorization config-commands` глобально та перевірте в ISE MnT TACACS+ Live Logs, що окремі підкоманди `(config)#` (`interface`, `vlan`, `router`) ініціюють запити `Author`.'
          ]
        },
        {
          symptom:
            'Плейбуки Ansible `cisco.ios`, що виконують 50 команд `show`, падають посеред запуску з `Authorization failed` або скиданнями TCP-зʼєднання на ISE PSN',
          causes: [
            'Застаріла несумісність `single-connection` або тайм-аут простою проміжного stateful-екрана розірвав тихий постійний сокет `TCP/49` без надсилання TCP RST до IOS-XE.',
            'Або в ISE Command Set бракувало явного `Permit` для команди `terminal length 0`, яку автоматично надсилає Netmiko/Ansible.'
          ],
          resolution: [
            'Перевірте ISE TACACS+ Live Logs на відмови `Command=terminal args=length 0`; дозвольте `terminal length 0` в Command Sets для автоматизації та переконайтеся, що тайм-аути простою TCP на міжмережевому екрані перевищують таймери SSH-сесій.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пропуск `aaa authorization config-commands` робить гранульовані обмеження ISE Command Set майже марними на комутаторі IOS-XE?',
          a: 'Без `aaa authorization config-commands` IOS-XE опитує TACACS+ лише для команд рівня Exec (наприклад, `show` чи `configure terminal`). Щойно `configure terminal` дозволено, інженер може виконати БУДЬ-ЯКУ підкоманду конфігурації (`no interface`, `no router ospf`, конфігураційні правки перед `reload`) цілковито без контролю з боку ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо ISE Command Set явно повертає `FAIL` (`Deny`) для `reload`, чи дозволить додавання `if-authenticated` до `aaa authorization commands 15` усе одно виконати `reload`?',
          a: 'Ні! У семантиці Cisco AAA `FAIL` є авторитетною відмовою від активного сервера TACACS+ і негайно блокує команду. `if-authenticated` (і `local`) спрацьовує ЛИШЕ тоді, коли група серверів TACACS+ повертає `ERROR` (усі сервери недосяжні/вийшов тайм-аут), а адміністратор уже пройшов початковий вхід.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому TACACS+ Command Sets в ISE завжди мають перевіряти повні розгорнуті ключові слова IOS (`configure` + `terminal`), а не скорочення CLI (`conf t`)?',
          a: 'IOS-XE локально розбирає й розгортає скорочення CLI перед формуванням пакета `Author Request` за RFC 8907. Навіть якщо інженер вводить `conf t`, комутатор надсилає до ISE `cmd=configure` та `cmd-arg=terminal` — тому регулярні вирази, написані під `conf`, не спрацюють.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке обмеження безпеки закладено нативно в самому дротовому протоколі TACACS+ RFC 8907 і як корпоративні архітектори його компенсують?',
          a: 'Згідно з RFC 8907 розд. 4.5 та 10.1 класичний TACACS+ залишає 12-байтовий заголовок відкритим і використовує ітеративну обфускацію MD5 XOR (що прямо НЕ є криптографічним шифруванням і позбавлена перевірки цілісності й захисту від повтору — а Management VRF ізолює лише маршрутизацію, а не дані в кабелі). Корпоративні проєкти загортають TACACS+ у IPsec/ізольовані OOB-мережі або впроваджують **`RFC 9887` TACACS+ поверх TLS 1.3 (`TCP/300`)** за наявності підтримки в релізах ПЗ.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Примусова покомандна авторизація TACACS+ і перевірка сокетів Single-Connection',
        objectives: [
          'Переконатися, що `aaa authorization config-commands` примусово перевіряє підкоманди в ISE Command Sets.',
          'Перевірити мультиплексування сокета `single-connection` та аварійний локальний резерв (break-glass).'
        ],
        steps: [
          'Налаштуйте `TACACS_GRP` із `single-connection`, `aaa authorization commands 15` та `aaa authorization config-commands`.',
          'Дозвольте `show`, `configure terminal` і `terminal length 0`, заборонивши `reload` в ISE; перевірте, що `show tacacs` утримує `Socket opens: 1`.',
          'Протестуйте тимчасове блокування `TCP/49` і переконайтеся, що `CON_AUTH` усе одно пропускає аварійний обліковий запис `local` на серійній консолі.'
        ]
      }
    },
    {
      title: 'Wewnętrzna budowa protokołu TACACS+ (RFC 8907): Single-Connect TCP/49, Shell Profiles i wyrażenia regularne Command Sets',
      designBrief:
        'Zaprojektuj niezawodną administrację urządzeniami przez TACACS+ (RFC 8907 oraz RFC 9887 over TLS 1.3) z ponownym użyciem pojedynczego połączenia TCP/49, precyzyjną mechaniką stanów sekwencji, Shell Profiles, pułapkami regex w Command Sets oraz awaryjnym lokalnym dostępem break-glass.',
      overview:
        'Podczas gdy RADIUS dominuje w dostępie punktów końcowych, **TACACS+ (`RFC 8907` / nowsze rozszerzenie TLS `RFC 9887`)** zarządza administracją CLI/API infrastruktury, ponieważ działa niezawodnie przez `TCP/49`, rozdziela **Authentication**, **autoryzację per polecenie** oraz **Accounting** i osłania ciało pakietu (obfuskacją MD5 XOR w `RFC 8907` lub pełnym szyfrowaniem TLS 1.3 w `RFC 9887`) zamiast samego hasła. Jednak drobne błędy w kolejności `method-list` w IOS-XE, pominięcie `aaa authorization config-commands`, błędne wyrażenia regularne w ISE `Command Set` lub niezrozumienie resetów gniazd `single-connection` rutynowo odcinają inżynierów od przełączników albo zostawiają operatorom pierwszej linii niepożądane uprawnienia pełnej konfiguracji.',
      keyConcepts: [
        {
          term: 'Anatomia pakietu RFC 8907 (`12-bajtowy nagłówek jawny` + `ciało zaciemnione MD5` vs `RFC 9887` TLS 1.3)',
          detail:
            'Klasyczny TACACS+ (`RFC 8907` sek. 4.5 i 10.1) używa **nieszyfrowanego 12-bajtowego jawnego nagłówka** (`version=0xC0/0xC1`, `type=1/2/3`, `seq_no`, `flags`, `session_id`, `length`) oraz ciała z iterowaną obfuskacją MD5 XOR — NIE jest to szyfrowanie kryptograficzne i nie zapewnia integralności ani ochrony przed powtórzeniem! Management VRF izoluje wyłącznie *routing* (NIE poufność na kablu); otocz RFC 8907 przez IPsec lub wdróż **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)**.'
        },
        {
          term: 'Stałe współdzielenie gniazda `single-connection` vs zrywanie TCP dla każdego wysłanego polecenia',
          detail:
            'Bez `single-connection` każde zatwierdzone polecenie CLI (`show run`, `conf t`, `interface ...`) wyzwala transakcję AAA otwierającą i zamykającą nowy 3-etapowy uścisk `TCP/49` — generując zużycie gniazd na węzłach ISE PSN przy skryptach Ansible/Netmiko! (Pojedyncze znaki wędrują wewnątrz sesji SSH do przełącznika.) `single-connection` multipleksuje transakcje AAA przez jedno stałe gniazdo `TCP/49` (używając osobnych `session_id`).'
        },
        {
          term: 'Shell Profiles (`priv-lvl`, `custom attributes`) vs Command Sets (regex pierwszego dopasowania)',
          detail:
            '`Shell Profile` ustala poziom uprawnień sesji (`priv-lvl=15`, `autocommand` lub NX-OS `shell:roles="network-operator"`). `Command Sets` oceniają pojedyncze wykonywane polecenia z góry na dół za pomocą reguł `Permit` / `Deny` / `DenyAlways` wobec `command` + `arguments` (np. zezwalając na `show` z dowolnymi argumentami przy blokowaniu `reload` czy `erase`).'
        },
        {
          term: '`aaa authorization config-commands` oraz semantyka trybu awaryjnego IOS-XE',
          detail:
            'Bez `aaa authorization config-commands` IOS-XE autoryzuje `configure terminal` (`exec` / poziom 15), a następnie pomija autoryzację TACACS+ dla każdego podpolecenia wpisanego w trybie konfiguracji (`router bgp`, `no vlan 10`)! Dodatkowo `if-authenticated` pozwala już zalogowanym sesjom pracować dalej WYŁĄCZNIE wtedy, gdy serwery TACACS+ są nieosiągalne (`ERROR`), a NIE gdy TACACS+ jawnie zwraca `FAIL` (odrzucone polecenie).'
        },
        {
          term: 'Awaryjny lokalny dostęp Break-Glass i ochrona konsoli',
          detail:
            'Produkcyjne listy AAA zawsze wiążą `CONSOLE_AUTH local group TACACS_GRP` (na fizycznej konsoli szeregowej metoda lokalna jest pierwsza!) oraz `VTY_AUTH group TACACS_GRP local` (lokalny fallback WYŁĄCZNIE wtedy, gdy wszystkie serwery TACACS+ zwrócą `ERROR`/timeout — nigdy przy błędnym haśle) w połączeniu ze zdeponowanym w skarbcu lokalnym kontem `username ... privilege 15 secret`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź trzy niezależne fazy TACACS+, gdy inżynier loguje się przez SSH na przełącznik Catalyst: (1) `AuthN` sprawdza hasło AD/MFA poprzez `VTY_AUTH`, (2) `AuthZ EXEC` weryfikuje `Shell Profile` przydzielający `priv-lvl=15` (lub `priv-lvl=1`), (3) `AuthZ Commands 15` wysyła KAŻDE polecenie + argumenty (w tym podpolecenia konfiguracji, jeśli włączono `config-commands`!) do ewaluacji Command Set w ISE, a (4) `Acct Commands 15` loguje zarówno udane, jak i odrzucone próby na MnT.',
        'Warunki wstępne: upewnij się, że aktywna jest licencja `ISE Device Admin` oraz persona Device Admin została włączona na docelowych PSN; zweryfikuj osiągalność `TCP/49` z `Loopback0`/Management VRF do PSN; przygotuj lokalnego użytkownika awaryjnego (`secret 9` hash scrypt/type-9!) PRZED włączeniem `aaa authorization` na liniach VTY; przetestuj drugie okno SSH, utrzymując oryginalną sesję SSH otwartą!',
        'Ograniczenia platformy: nieszyfrowany TACACS+ (`RFC 8907` sek. 4.5 i 10.1) zachowuje 12-bajtowy jawny nagłówek i stosuje obfuskację MD5 XOR zamiast AES/TLS z kontrolą integralności — Management VRF separuje jedynie routing, a nie poufność pakietu, więc standardy NIST/FIPS wymagają tunelu IPsec lub **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)**. `Command Sets` oceniają regex wyłącznie względem pełnych rozwiniętych tokenów poleceń IOS/NX-OS (`configure terminal`, a NIE `conf t` — przełącznik rozwija skróty przed wysłaniem `TACACS+ AUTHOR REQUEST`).',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie aplikuj `aaa authorization commands 15 default group TACACS_GRP` bez zabezpieczenia `local` lub `if-authenticated` i nigdy nie zamykaj otwartej sesji SSH przed sprawdzeniem autoryzacji `show` + `configure terminal` w osobnej równoległej sesji SSH — uszkodzony Command Set (pominięte `exit`/`show` w `Permit`) natychmiast odcina zalogowanych administratorów.',
        'Deterministyczny rollback: utrzymuj aktywną sesję SSH podczas zmian AAA (`configure terminal` -> `aaa ...`) lub użyj `configure replace ... revert trigger timer 5` w IOS-XE! Jeśli literówka w Command Set zablokuje `conf t` po VTY, połącz się przez konsolę OOB (`CONSOLE_AUTH` sprawdza najpierw `local`), usuń lub wycofaj linię `aaa authorization` i przywróć poprawną politykę w ISE.'
      ],
      cliTitles: [
        'Utwardzanie RFC 8907 TACACS+ na Catalyst 9300/9500, Single-Connect oraz Config-Command AuthZ',
        'Weryfikacja gniazda TACACS+, model ISE Command Set i symulowany ślad AuthZ'
      ],
      expected:
        'Simulated evidence: `show tacacs` potwierdza `Socket opens: 1 (single-connection active)` przy `4,820` cyklach odczytu/zapisu przez jedno trwałe gniazdo `TCP/49` (`Server status: UP`), natomiast `Tier2_NetOps_CmdSet` w ISE jawnie blokuje `reload`/`erase`/`aaa` oraz dopuszcza rozwinięte `configure terminal` + polecenia ograniczone do wskazanych interfejsów.',
      comparisonTable: {
        title: 'Zachowanie ewaluacji TACACS+ RFC 8907 oraz przypadki brzegowe Method-List',
        headers: ['Scenariusz / Konfiguracja', 'Zachowanie przełącznika i ISE', 'Wpływ na bezpieczeństwo / operacje', 'Zalecany standard'],
        rows: [
          ['Pominięto `aaa authorization config-commands`', 'Sprawdzany tylko EXEC (`conf t`); podpolecenia bez kontroli', 'Operator z prawem `conf t` może wykonać `router` lub `no vlan`!', 'ZAWSZE włączaj `aaa authorization config-commands`'],
          ['Pominięto `single-connection`', 'Nowe 3-etapowe uzgadnianie TCP dla każdej komendy CLI', 'Wysokie zużycie gniazd/CPU podczas sesji Ansible/SSH', 'Włącz `single-connection` na IOS-XE + ISE'],
          ['`if-authenticated` na liście poleceń', 'Dopuszcza komendy TYLKO gdy WSZYSTKIE serwery TACACS+ wygasną', 'Jawny `FAIL` (`Deny`) z ISE nadal czysto blokuje polecenie', 'Dodawaj `if-authenticated` na listach poleceń VTY'],
          ['`Permit` regex ze skrótem (`conf t`)', 'Przełącznik najpierw rozwija `conf t` -> `configure terminal`', 'Krótki regex nie pasuje do rozwiniętej komendy i zawodzi po cichu', 'Zawsze pisz Command Sets z pełnymi rozwiniętymi tokenami IOS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Inżynierowie NetOps Tier-2 z uprawnieniem `configure terminal` w ISE Command Sets mogą także wykonywać `no router bgp 65100`, mimo że `router` NIE jest dozwolony w Command Set',
          causes: [
            'W konfiguracji Catalyst IOS-XE pominięto `aaa authorization config-commands`, przez co przełącznik przestawał wysyłać zapytania TACACS+, gdy użytkownik wszedł w tryb `(config)#`.'
          ],
          resolution: [
            'Dodaj `aaa authorization config-commands` globalnie i sprawdź w ISE MnT TACACS+ Live Logs, czy poszczególne podpolecenia `(config)#` (`interface`, `vlan`, `router`) wywołują zapytania `Author`.'
          ]
        },
        {
          symptom:
            'Playbooki Ansible `cisco.ios` wykonujące 50 poleceń `show` przerywają działanie w połowie błędem `Authorization failed` lub resetami połączenia TCP na ISE PSN',
          causes: [
            'Niezgodność starszego `single-connection` lub limit czasu bezczynności pośredniej zapory stanowej rozłączył ciche stałe gniazdo `TCP/49` bez wysłania TCP RST do IOS-XE.',
            'Lub w ISE Command Set zabrakło jawnego `Permit` dla komendy `terminal length 0` wysyłanej automatycznie przez Netmiko/Ansible.'
          ],
          resolution: [
            'Sprawdź ISE TACACS+ Live Logs pod kątem odmów `Command=terminal args=length 0`; zezwól na `terminal length 0` w Command Sets dla automatyzacji i upewnij się, że czasy bezczynności TCP na zaporze przekraczają timery sesji SSH.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pominięcie `aaa authorization config-commands` czyni szczegółowe ograniczenia ISE Command Set niemal bezużytecznymi na przełączniku IOS-XE?',
          a: 'Bez `aaa authorization config-commands` IOS-XE odpytuje TACACS+ wyłącznie o polecenia poziomu Exec (takie jak `show` lub `configure terminal`). W momencie zezwolenia na `configure terminal` inżynier może wykonać DOWOLNE podpolecenie konfiguracji (`no interface`, `no router ospf`, zmiany konfiguracji przed `reload`) całkowicie bez kontroli ze strony ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli ISE Command Set jawnie zwraca `FAIL` (`Deny`) dla `reload`, czy dopisanie `if-authenticated` w `aaa authorization commands 15` pozwoli użytkownikowi mimo wszystko uruchomić `reload`?',
          a: 'Nie! W semantyce Cisco AAA `FAIL` jest autorytatywną odmową z aktywnego serwera TACACS+ i natychmiast blokuje polecenie. `if-authenticated` (oraz `local`) uruchamia się WYŁĄCZNIE wtedy, gdy grupa serwerów TACACS+ zwraca `ERROR` (wszystkie serwery nieosiągalne/przekroczony czas), a administrator przeszedł już logowanie początkowe.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego reguły TACACS+ Command Sets w ISE zawsze muszą dopasowywać pełne rozwinięte słowa kluczowe IOS (`configure` + `terminal`) zamiast skrótów CLI (`conf t`)?',
          a: 'IOS-XE parsuje i rozwija skróty CLI lokalnie przed zbudowaniem pakietu `Author Request` z RFC 8907. Nawet jeśli inżynier wpisze `conf t`, przełącznik wysyła do ISE `cmd=configure` oraz `cmd-arg=terminal` — dlatego wyrażenia regularne napisane pod `conf` nie dopasują polecenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ograniczenie bezpieczeństwa istnieje natywnie w samym protokole sieciowym TACACS+ RFC 8907 i jak architekci korporacyjni je mitygują?',
          a: 'Zgodnie z RFC 8907 sek. 4.5 i 10.1 klasyczny TACACS+ pozostawia 12-bajtowy nagłówek jawny i wykorzystuje iterowaną obfuskację MD5 XOR (która wprost NIE jest szyfrowaniem kryptograficznym i nie chroni integralności ani przed powtórzeniem — a Management VRF izoluje tylko routing, nie ruch w sieci). Projekty korporacyjne otaczają TACACS+ tunelami IPsec/wydzieloną siecią OOB lub przechodzą na **`RFC 9887` TACACS+ over TLS 1.3 (`TCP/300`)** zgodnie z obsługą wydań oprogramowania.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie autoryzacji per polecenie TACACS+ oraz walidacja gniazd Single-Connection',
        objectives: [
          'Zweryfikować, że `aaa authorization config-commands` wymusza kontrolę podpoleceń w ISE Command Sets.',
          'Sprawdzić multipleksowanie gniazda `single-connection` oraz awaryjny lokalny dostęp break-glass.'
        ],
        steps: [
          'Skonfiguruj `TACACS_GRP` z `single-connection`, `aaa authorization commands 15` oraz `aaa authorization config-commands`.',
          'Zezwól na `show`, `configure terminal` i `terminal length 0`, blokując jednocześnie `reload` w ISE; sprawdź, czy `show tacacs` utrzymuje `Socket opens: 1`.',
          'Przetestuj tymczasowe zablokowanie `TCP/49` i potwierdź, że `CON_AUTH` nadal wpuszcza awaryjne konto `local` na konsoli szeregowej.'
        ]
      }
    }
  );
})();
