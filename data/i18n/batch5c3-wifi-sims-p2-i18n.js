// Batch 5C.3 Cisco Enterprise Wireless & RF Engineering 4-Stage Troubleshooting Simulator Localization (Part 2: Scenarios 174–190)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and reg().
// Preserves CLI commands, API paths, protocol names, IP addresses, and Cisco/IEEE identifiers in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };
  root.uk.tshootSim ??= {};
  root.pl.tshootSim ??= {};

  const reg = (id, ukObj, plObj) => {
    root.uk.tshootSim[id] = ukObj;
    root.pl.tshootSim[id] = plObj;
  };

  // 174
  reg(
    'wifi-sim-rrm-tpc-oscillation',
    {
      title: 'Агресивна осциляція RRM DCA/TPC дестабілізує роумінг AGV та сканерів у цеху',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Автоматизовані складські AGV та сканери штрих-кодів у `DE-PLT01` втрачають сесії кожні 10–15 хвилин із короткими 4-секундними зависаннями. Перезавантажень AP чи флапів аплінків комутаторів не зафіксовано.',
        reportedTopology:
          '`DE-PLT01-C9800` (`10.241.10.10`), що керує 38x `Catalyst 9120AXE` AP із зовнішніми спрямованими патч-антенами серед високих металевих стелажів (RF Tag `PLANT-5G-RF`).',
        initialConstraints:
          'Не зупиняйте активні лінії комплектування; уникайте масового перезапуску радіо або жорсткого фіксування каналів без перевірки RF-припущень обʼєкта та регуляторного домену (`DE` / ETSI).'
      },
      stage2Probes: {
        'wifi174-probe-rrm': {
          label: 'Перевірити інтервал і чутливість DCA та межі TPC в RF-профілі на C9800',
          analysis:
            'Високий сигнал ізоляції RF (+2 хв MTTR): 10-хвилинний інтервал DCA із чутливістю `High` та необмеженим діапазоном TPC min/max створює класичний цикл зворотного звʼязку («пінг-понг») між металевими рядами, що відбивають сигнал.'
        },
        'wifi174-probe-logs': {
          label: 'Зіставити логи WLC RRM із мітками часу роумінгу та деавтентифікації клієнта AGV',
          analysis:
            'Високий сигнал підтвердження (+2 хв MTTR): кожне зависання AGV точно збігається зі зміною каналу/потужності сусідньої AP — особливо з різкими стрибками на канали DFS через короткочасні багатопроменеві відбиття від навантажувачів.'
        },
        'wifi174-probe-restart': {
          label: 'Запустити ручний глобальний рестарт RRM, щоб «одразу стабілізувати» ефір у цеху',
          analysis:
            'Деструктивний антипатерн (+14 хв MTTR): перезапуск RRM без виправлення надмірно агресивного інтервалу `10 min`, чутливості `High` і широких меж TPC миттєво спричиняє збій по всьому цеху й повторює осциляцію в наступному циклі.'
        }
      },
      stage3Hypotheses: {
        'wifi174-hyp-1': {
          label: 'Надмірно агресивні налаштування RRM (інтервал DCA `10 min`, чутливість `High`, необмежений діапазон TPC і ширина `40 MHz` серед металевих стелажів) спричиняють безперервну осциляцію каналів/потужності сусідів і примусові переасоціації AGV.',
          feedback:
            'Підтверджено: кореляція міток часу доводить, що зависання клієнтів викликані змінами каналів/TPC, а не збоєм заліза чи втратами в дротовій мережі.'
        },
        'wifi174-hyp-2': {
          label: 'Цехові комутатори відкидають BPDU spanning-tree, що спричиняє скидання CAPWAP на AP.',
          feedback:
            'Спростовано: у логах немає жодного обриву CAPWAP або перезавантаження AP; сесії переривалися виключно під час переходів каналів/потужності RF.'
        },
        'wifi174-hyp-3': {
          label: 'Мережеві адаптери AGV вичерпали пул оренд DHCP.',
          feedback:
            'Спростовано: клієнти залишалися асоційованими/повторно виконували роумінг із наявними IPv4-орендами під час 4-секундних пауз RRM.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi174-act-safe': {
            label: 'Стабілізувати `PLANT-5G-RF` довшим інтервалом DCA (наприклад, `6`–`12` годин або привʼязкою до вікна обслуговування), знизити чутливість DCA (`Low`/`Medium`), зафіксувати ширину `20 MHz` для високої щільності рядів і обмежити межі TPC min/max до значень, відкаліброваних за сайтом відповідно до ETSI.',
            feedback:
              'Коректна інженерія RF рівня Principal: усуває осциляцію, зберігаючи динамічний захист RRM на випадок реальних тривалих завад.'
          },
          'wifi174-act-maxpwr': {
            label: 'Повністю вимкнути TPC і зафіксувати всі 38 AP на максимальному дозволеному EIRP на каналах `40 MHz`.',
            feedback:
              'Створює сильну міжканальну інтерференцію (CCI) та проблему «липких» клієнтів (sticky clients) між металевими рядами!'
          },
          'wifi174-act-reboot': {
            label: 'Запланувати щонічне перезавантаження контролера C9800 для очищення лічильників RRM.',
            feedback:
              'Викликає зайвий простій і залишає агресивний RF-профіль без змін.'
          }
        },
        preconditions: [
          'Експортуйте поточний профіль `PLANT-5G-RF` і базовий стан каналів/потужності AP перед внесенням змін.',
          'Перевірте ліміти потужності для коду країни ETSI/DE та уточніть, чи коректно модулі AGV працюють із каналами DFS (політика non-DFS vs DFS залежить від сертифікації вендора сканерів).'
        ],
        riskWarning:
          'Зміна ширини каналу DCA або параметрів RF-профілю під час роботи виробництва короткочасно перериває клієнтів на радіо, що переналаштовуються. Виконуйте перемикання під час зміни змін.',
        preventionSummary:
          'Впровадьте моніторинг дрейфу RF-профілю в CI/автоматизації (сигналізуйте про інтервал DCA < 6h або необмежені межі TPC) і привʼязуйте базові рівні каналів/потужності до постінсталяційного обстеження Ekahau.'
      }
    },
    {
      title: 'Agresywna oscylacja RRM DCA/TPC destabilizuje roaming AGV i skanerów na hali',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Automatyczne wózki AGV i skanery kodów kreskowych w `DE-PLT01` tracą sesje co 10–15 minut z krótkimi 4-sekundowymi przestojami. Nie zgłoszono restartów AP ani flapów uplinków przełączników.',
        reportedTopology:
          '`DE-PLT01-C9800` (`10.241.10.10`) zarządzający 38 AP `Catalyst 9120AXE` z zewnętrznymi antenami kierunkowymi patch wśród wysokich metalowych regałów (RF Tag `PLANT-5G-RF`).',
        initialConstraints:
          'Utrzymaj ciągłość aktywnych linii kompletacji; unikaj masowego restartu radiów lub ręcznego blokowania kanałów bez weryfikacji założeń RF obiektu i domeny regulacyjnej (`DE` / ETSI).'
      },
      stage2Probes: {
        'wifi174-probe-rrm': {
          label: 'Sprawdź interwał i czułość DCA oraz granice TPC w profilu RF na C9800',
          analysis:
            'Wysoki sygnał izolacji RF (+2 min MTTR): 10-minutowy interwał DCA z czułością `High` i nieograniczonym zakresem TPC min/max tworzy klasyczną pętlę sprzężenia zwrotnego między odbijającymi sygnał metalowymi alejkami.'
        },
        'wifi174-probe-logs': {
          label: 'Skoreluj logi WLC RRM ze znacznikami czasu roamingu i deautentykacji klienta AGV',
          analysis:
            'Wysoki sygnał potwierdzenia (+2 min MTTR): każde zawieszenie AGV pokrywa się bezpośrednio ze zmianami kanału/mocy sąsiednich AP — zwłaszcza gwałtownymi skokami na kanały DFS wywołanymi chwilowymi odbiciami od wózków widłowych.'
        },
        'wifi174-probe-restart': {
          label: 'Uruchom ręczny globalny restart RRM, aby „natychmiast ustabilizować” halę',
          analysis:
            'Destrukcyjny antywzorzec (+14 min MTTR): restart RRM bez poprawy agresywnego interwału `10 min`, czułości `High` i szerokich limitów TPC natychmiast wywołuje awarię całej hali i ponawia oscylację w kolejnym cyklu.'
        }
      },
      stage3Hypotheses: {
        'wifi174-hyp-1': {
          label: 'Zbyt agresywne ustawienia RRM (interwał DCA `10 min`, czułość `High`, nieograniczony zakres TPC oraz szerokość `40 MHz` wśród metalowych regałów) wywołują ciągłą oscylację kanałów i mocy sąsiadów, zmuszając AGV do zakłócających reasocjacji.',
          feedback:
            'Potwierdzone: korelacja znaczników czasu dowodzi, że przestoje klientów wynikają ze zmian kanałów/TPC, a nie awarii sprzętu lub strat na kablu.'
        },
        'wifi174-hyp-2': {
          label: 'Przełączniki na hali gubią ramki BPDU spanning-tree, powodując resety CAPWAP na AP.',
          feedback:
            'Obalone: w logach nie odnotowano żadnych rozłączeń CAPWAP ani restartów AP; sesje zrywały się wyłącznie podczas przejść kanałów/mocy RF.'
        },
        'wifi174-hyp-3': {
          label: 'Karty Wi-Fi w wózkach AGV wyczerpały pulę dzierżaw DHCP.',
          feedback:
            'Obalone: klienci pozostawali skojarzeni lub wykonywali roaming z dotychczasowymi dzierżawami IPv4 podczas 4-sekundowych przerw RRM.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi174-act-safe': {
            label: 'Ustabilizuj `PLANT-5G-RF` dłuższym interwałem DCA (np. `6`–`12` godzin lub zakotwiczeniem w oknie serwisowym), obniż czułość DCA (`Low`/`Medium`), ustaw szerokość `20 MHz` dla gęstych alejek i ogranicz zakres TPC min/max do wartości skalibrowanych lokalnie zgodnie z ETSI.',
            feedback:
              'Poprawna inżynieria RF klasy Principal: eliminuje oscylację, zachowując dynamiczną ochronę RRM przed rzeczywistymi trwałymi zakłóceniami.'
          },
          'wifi174-act-maxpwr': {
            label: 'Wyłącz całkowicie TPC i zablokuj wszystkie 38 AP na maksymalnym regulacyjnym EIRP na kanałach `40 MHz`.',
            feedback:
              'Powoduje silną interferencję współkanałową (CCI) i zjawisko przyklejonych klientów (sticky clients) w metalowych alejkach!'
          },
          'wifi174-act-reboot': {
            label: 'Zaplanuj nocny restart kontrolera C9800 w celu wyczyszczenia liczników RRM.',
            feedback:
              'Wywołuje zbędny przestój i pozostawia błędnie skonfigurowany agresywny profil RF.'
          }
        },
        preconditions: [
          'Wyeksportuj bieżący profil `PLANT-5G-RF` oraz bazową mapę kanałów i mocy AP przed wprowadzeniem zmian.',
          'Zweryfikuj limity mocy dla kodu kraju ETSI/DE i sprawdź, czy karty AGV poprawnie obsługują kanały DFS (polityka non-DFS vs DFS zależy od kwalifikacji producenta skanerów).'
        ],
        riskWarning:
          'Zmiana szerokości kanału DCA lub parametrów profilu RF w trakcie produkcji chwilowo rozłącza klientów na rekonfigurowanych radiach. Przeprowadź przełączenie w przerwie zmianowej.',
        preventionSummary:
          'Wdróż monitorowanie dryfu profilu RF w CI/automatyzacji (alertuj przy interwale DCA < 6h lub nieograniczonych limitach TPC) i wiąż wartości bazowe z powdrożeniowym surveyem Ekahau.'
      }
    }
  );

  // 175
  reg(
    'wifi-sim-asymmetric-return-path',
    {
      title: 'HTTPS до ERP зависає лише по Wi-Fi — асиметричний зворотний шлях L3 оминає stateful firewall (НЕ проблема Wi-Fi)',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Співробітники HQ у корпоративному Wi-Fi (`VLAN 220`, `10.242.20.0/24`) повідомляють, що внутрішній ERP (`198.51.100.40:443`) зависає одразу після логіну, тоді як дротові робочі місця (`VLAN 110`, `10.241.10.0/24`) працюють нормально. Helpdesk ескалував P2-тікет зі скаргою на контролер C9800.',
        reportedTopology:
          '`Wi-Fi Client (10.242.20.55)` -> `C9800` -> `HQ-CORE` -> `Stateful FW (198.51.100.1)` -> `DC Core (10.240.0.254)` -> `ERP (198.51.100.40)`.',
        initialConstraints:
          'НЕ порушуйте роботу бездротових клієнтів глобально; спершу доведіть, чи відбуваються втрати на рівні RF/CAPWAP, чи далі на рівні L3-маршрутизації / стану firewall.'
      },
      stage2Probes: {
        'wifi175-probe-wlc': {
          label: 'Перевірити стан клієнта, лічильники радіо та шлях CAPWAP на C9800',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): рівень Wi-Fi/CAPWAP чистий! Нуль скидань клієнта, нормальний відсоток повторів, а локальний трафік HQ проходить — отже несправність нижче за WLC.'
        },
        'wifi175-probe-l3fw': {
          label: 'Перевірити прямий і зворотний маршрути для `10.242.20.0/24` та дропи на stateful FW',
          analysis:
            'Першопричину доведено (+3 хв MTTR): класична **не-Wi-Fi асиметрична маршрутизація**! Прямий трафік Wi-Fi заходить у stateful FW, `SYN-ACK` повертається застарілим статичним маршрутом в обхід FW, тому FW не завершує стан TCP handshake і відкидає клієнтський `ACK`.'
        },
        'wifi175-probe-wmm': {
          label: 'Вимкнути WMM і примусово знизити базові швидкості 5 GHz на корпоративному WLAN',
          analysis:
            'Шкідливий хибний слід (+11 хв MTTR): зміна параметрів Wi-Fi MAC/PHY не може виправити асиметричний статичний маршрут L3, що оминає stateful firewall у DC.'
        }
      },
      stage3Hypotheses: {
        'wifi175-hyp-1': {
          label: 'НЕ збій Wi-Fi: застарілий статичний маршрут на DC Core відправляє зворотний трафік підмережі Wi-Fi `10.242.20.0/24` в обхід stateful firewall, спричиняючи дропи `no connection` поза станом для TCP `ACK`.',
          feedback:
            'Підтверджено: і таблиця маршрутів DC Core, і syslog FW доводять асиметрію зворотного шляху L3 виключно для VLAN 220.'
        },
        'wifi175-hyp-2': {
          label: 'CAPWAP MTU на C9800 непомітно відкидав пакет ERP TLS Certificate.',
          feedback:
            'Спростовано: FW конкретно залогував `Deny TCP (no connection)` для `ACK` тристороннього handshake, а не помилки MTU.'
        },
        'wifi175-hyp-3': {
          label: 'WLC AVC/DPI хибно класифікував ERP HTTPS як трафік BitTorrent.',
          feedback:
            'Спростовано: на WLC немає жодних дропів policy/ACL; пакети чисто вийшли з CAPWAP у напрямку `HQ-CORE`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi175-act-safe': {
            label: 'Видалити застарілий прямий статичний маршрут для `10.242.20.0/24` на `DC Core` (переконавшись, що динамічний OSPF/BGP знає симетричний шлях через Stateful FW `198.51.100.1`), а потім перевірити двонаправлений стан сесії та вхід в ERP HTTPS.',
            feedback:
              'Точкове хірургічне виправлення: відновлює сувору симетрію L3 через stateful firewall без жодного втручання в конфігурацію Wi-Fi чи дротовий VLAN 110.'
          },
          'wifi175-act-bypass': {
            label: 'Налаштувати ACL на Stateful FW, що глобально дозволяє асиметричний обхід TCP `no-connection`.',
            feedback:
              'Зводить нанівець контроль безпеки stateful inspection і маскує дрейф маршрутизації в усій мережі!'
          },
          'wifi175-act-reip': {
            label: 'Негайно переадресувати всіх бездротових користувачів HQ у дротовий `VLAN 110`.',
            feedback:
              'Порушує сегментацію Wi-Fi/LAN, вичерпує DHCP і провокує несанкціонований збій усієї будівлі.'
          }
        },
        preconditions: [
          'Переконайтеся, що динамічний резервний маршрут `show ip route 10.242.20.0` через `198.51.100.1` присутній у базі/RIB OSPF або BGP перед видаленням статичного маршруту.',
          'Зафіксуйте базовий `show conn count` і отримайте схвалення CAB від команд Security/Routing для видалення маршруту на DC Core.'
        ],
        riskWarning:
          'Видалення статичного маршруту без перевірки наявності динамічного маршруту через firewall тимчасово створить чорну діру для трафіку `10.242.20.0/24` до DC.',
        preventionSummary:
          'Щокварталу перевіряйте статичні маршрути, що перетинають зони firewall, і запускайте автоматичні тести симетрії прямого/зворотного шляху перед запуском нових підмереж Wi-Fi.'
      }
    },
    {
      title: 'HTTPS do ERP zawiesza się tylko przez Wi-Fi — asymetryczna ścieżka powrotna L3 omija stateful firewall (NIE usterka Wi-Fi)',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Pracownicy HQ w firmowym Wi-Fi (`VLAN 220`, `10.242.20.0/24`) zgłaszają, że wewnętrzny ERP (`198.51.100.40:443`) zawiesza się tuż po zalogowaniu, natomiast stanowiska przewodowe (`VLAN 110`, `10.241.10.0/24`) działają poprawnie. Helpdesk eskalował zgłoszenie P2 na kontroler C9800.',
        reportedTopology:
          '`Wi-Fi Client (10.242.20.55)` -> `C9800` -> `HQ-CORE` -> `Stateful FW (198.51.100.1)` -> `DC Core (10.240.0.254)` -> `ERP (198.51.100.40)`.',
        initialConstraints:
          'NIE zakłócaj globalnie pracy klientów bezprzewodowych; udowodnij najpierw, czy pakiety giną na warstwie RF/CAPWAP, czy dalej na routingu L3 / stanie zapory.'
      },
      stage2Probes: {
        'wifi175-probe-wlc': {
          label: 'Sprawdź stan klienta, liczniki radiowe i ścieżkę CAPWAP na C9800',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): warstwa bezprzewodowa/CAPWAP jest czysta! Zero rozłączeń klienta, niski współczynnik retransmisji, a lokalny ruch HQ działa — problem leży za kontrolerem WLC.'
        },
        'wifi175-probe-l3fw': {
          label: 'Zweryfikuj trasę wychodzącą i powrotną dla `10.242.20.0/24` oraz odrzucenia na stateful FW',
          analysis:
            'Przyczyna główna udowodniona (+3 min MTTR): klasyczny **nie-Wi-Fi routing asymetryczny**! Ruch wychodzący Wi-Fi przechodzi przez stateful FW, lecz `SYN-ACK` wraca nieaktualną trasą statyczną z pominięciem FW, przez co zapora nie kończy stanu TCP handshake i odrzuca `ACK` klienta.'
        },
        'wifi175-probe-wmm': {
          label: 'Wyłącz WMM i wymuś niższe prędkości bazowe 5 GHz na firmowym WLAN',
          analysis:
            'Szkodliwy fałszywy trop (+11 min MTTR): strojenie parametrów MAC/PHY Wi-Fi nie naprawi asymetrycznej trasy statycznej L3 omijającej zaporę stanową DC.'
        }
      },
      stage3Hypotheses: {
        'wifi175-hyp-1': {
          label: 'NIE usterka Wi-Fi: stara trasa statyczna na DC Core kieruje ruch powrotny podsieci Wi-Fi `10.242.20.0/24` z pominięciem stateful firewall, powodując odrzucenia `no connection` dla TCP `ACK`.',
          feedback:
            'Potwierdzone: zarówno tablica routingu DC Core, jak i syslog FW dowodzą asymetrii ścieżki powrotnej L3 dotyczącej wyłącznie VLAN 220.'
        },
        'wifi175-hyp-2': {
          label: 'CAPWAP MTU na C9800 po cichu odrzucał pakiet ERP TLS Certificate.',
          feedback:
            'Obalone: zapora wyraźnie zalogowała `Deny TCP (no connection)` dla pakietu `ACK` z handshake, a nie problem MTU.'
        },
        'wifi175-hyp-3': {
          label: 'WLC AVC/DPI błędnie zaklasyfikował ruch ERP HTTPS jako BitTorrent.',
          feedback:
            'Obalone: zero odrzuceń policy/ACL na WLC; pakiety poprawnie opuściły CAPWAP w kierunku `HQ-CORE`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi175-act-safe': {
            label: 'Usuń nieaktualną bezpośrednią trasę statyczną dla `10.242.20.0/24` na `DC Core` (po potwierdzeniu, że dynamiczny OSPF/BGP uczy się symetrycznej ścieżki przez Stateful FW `198.51.100.1`), następnie zweryfikuj dwukierunkowy stan sesji i logowanie do ERP HTTPS.',
            feedback:
              'Precyzyjna naprawa: przywraca pełną symetrię L3 przez zaporę stanową bez dotykania konfiguracji Wi-Fi ani przewodowego VLAN 110.'
          },
          'wifi175-act-bypass': {
            label: 'Skonfiguruj ACL na Stateful FW globalnie zezwalającą na asymetryczne obejście TCP `no-connection`.',
            feedback:
              'Osłabia ochronę stateful inspection i ukrywa postępujący dryf routingu w sieci!'
          },
          'wifi175-act-reip': {
            label: 'Natychmiast przenieś adresację wszystkich użytkowników Wi-Fi HQ do przewodowego `VLAN 110`.',
            feedback:
              'Narusza segmentację Wi-Fi/LAN, wyczerpuje DHCP i wywołuje niezatwierdzony przestój budynku.'
          }
        },
        preconditions: [
          'Potwierdź istnienie dynamicznej trasy zapasowej `show ip route 10.242.20.0` przez `198.51.100.1` w bazie/RIB OSPF lub BGP przed usunięciem trasy statycznej.',
          'Zapisz bazowe `show conn count` i uzyskaj zgodę CAB zespołów Security/Routing na zmianę trasy na DC Core.'
        ],
        riskWarning:
          'Usunięcie trasy statycznej bez potwierdzenia trasy dynamicznej przez firewall tymczasowo odetnie ruch `10.242.20.0/24` do DC.',
        preventionSummary:
          'Raz na kwartał przeprowadzaj audyt tras statycznych przekraczających strefy zapór i uruchamiaj automatyczne testy symetrii ścieżek przed wdrożeniem nowych podsieci Wi-Fi.'
      }
    }
  );

  // 176
  reg(
    'wifi-sim-flex-wan-outage-local-auth',
    {
      title: 'Збій WAN на складі FlexConnect залишає активних клієнтів онлайн, але блокує нові входи 802.1X',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Віддалений склад `PL-WH04` втратив обидва канали MPLS/VPN до HQ DC (де розміщені C9800 та ISE). Уже підключені сканери штрих-кодів продовжують працювати з локальним сервером WMS (`10.244.40.20`), але перезавантажені сканери не можуть підключитися до корпоративного SSID `WH-8021X`.',
        reportedTopology:
          '`PL-WH04` (24x `C9120AXI` FlexConnect AP, `PL-WH04-FLEX`) -> `Local Switch (VLAN 40 -> WMS 10.244.40.20)` -> `WAN Outage` -> `HQ C9800 (192.0.2.10) + ISE (192.0.2.50)`.',
        initialConstraints:
          'КРИТИЧНО: НЕ перезавантажуйте складські AP — збереження активних локальних сесій підтримує роботу 60% ліній відвантаження до відновлення WAN.'
      },
      stage2Probes: {
        'wifi176-probe-policy': {
          label: 'Перевірити кешовані Policy Profile і Flex Profile (із бекапу/конфігу HQ C9800)',
          analysis:
            'Високий сигнал архітектурної причини (+2 хв MTTR): класична помилка «напів-Flex» — увімкнено **Local Switching** без **Local Auth** (або локальної відмовостійкості RADIUS / резервного WAN), через що будь-який збій WAN перетворюється на блекаут автентифікації для нових клієнтів.'
        },
        'wifi176-probe-ap': {
          label: 'Перевірити автономний стан AP через локальний SSH/консоль на `PL-WH04-AP02`',
          analysis:
            'Високий сигнал підтвердження (+2 хв MTTR): AP коректно перейшли в режим Standalone, зберігаючи вже автентифікованих локальних клієнтів онлайн; це підтверджує відсутність апаратної несправності AP.'
        },
        'wifi176-probe-reboot': {
          label: 'Перезавантажити по живленню складські PoE-комутатори, щоб змусити AP шукати CAPWAP',
          analysis:
            'Катастрофічна помилка (+18 хв MTTR): перезавантаження FlexConnect AP під час збою WAN назавжди відключає вцілілих локальних клієнтів до повернення CAPWAP або Local Auth.'
        }
      },
      stage3Hypotheses: {
        'wifi176-hyp-1': {
          label: 'AP працюють у режимі `Local Switching + Central Authentication` без FlexConnect Local Auth / локальної відмовостійкості RADIUS; активні клієнти бачать локальний WMS, але нові чи повторні підключення 802.1X падають під час збою WAN.',
          feedback:
            'Підтверджено: помилковий дизайн Policy Profile залишив автентифікацію централізовано привʼязаною до HQ C9800/ISE.'
        },
        'wifi176-hyp-2': {
          label: 'Локальний DHCP-сервер складу вичерпав IP-адреси після падіння MPLS.',
          feedback:
            'Спростовано: клієнти зазнають збою на етапі асоціації/автентифікації `802.1X` ще до запуску DHCP, а логи показують `Central Auth unavailable`.'
        },
        'wifi176-hyp-3': {
          label: 'Режим FlexConnect Standalone за задумом вимикає всі радіомодулі під час втрати WAN.',
          feedback:
            'Спростовано: активні клієнти залишилися підключеними й продовжили обмін даними локально в VLAN 40.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi176-act-safe': {
            label: 'Залишити наявні AP увімкненими; негайно відновити WAN через резервний стільниковий/ISP-канал. Після повернення CAPWAP виконати постійне виправлення у вікні CAB: увімкнути **FlexConnect Local Auth** (із локальним вузлом RADIUS/ISE PSN + задокументованою схемою локального EAP/PSK з урахуванням безпекових компромісів) і вимкнути `Central Authentication`.',
            feedback:
              'Правильна стратегія відмовостійкості: миттєво захищає роботу складу під час аварії та назавжди усуває архітектурну єдину точку відмови.'
          },
          'wifi176-act-open': {
            label: 'Постійно запустити відкритий SSID без автентифікації прямо в складський `VLAN 40`.',
            feedback:
              'Відкриває WMS і промисловий OT VLAN 40 для несанкціонованого бездротового доступу.'
          },
          'wifi176-act-central': {
            label: 'Після відновлення WAN перевести сайт із `Local Switching` на `Central Switching`.',
            feedback:
              'Робить майбутні збої WAN ЩЕ гіршими — миттєво обриває 100% активних локальних сесій WMS при будь-якому флапі каналу!'
          }
        },
        preconditions: [
          'Спершу перевірте доступність резервного LTE/broadband-тунелю до `192.0.2.10` / `192.0.2.50`, не перезавантажуючи AP.',
          'Узгодьте з Security Architecture вимоги до сертифікатів FlexConnect AP / EAP-TLS або локального вузла PSN перед увімкненням Local Auth.'
        ],
        riskWarning:
          'Зміна `central-auth` на `no central-auth` в активному Policy Profile викликає переасоціацію клієнтів; завжди виконуйте її в затвердженому вікні обслуговування.',
        preventionSummary:
          'Раз на півроку проводьте навчання/chaos-тести відмови WAN для FlexConnect на кожному критичному виробничому сайті, перевіряючи узгодженість Local Switching, Local Auth і Local DHCP.'
      }
    },
    {
      title: 'Awaria WAN w magazynie FlexConnect utrzymuje aktywnych klientów, lecz blokuje nowe logowania 802.1X',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zdalny magazyn `PL-WH04` stracił oba łącza MPLS/VPN do HQ DC (gdzie działają C9800 i ISE). Już podłączone skanery kodów kreskowych nadal pracują z lokalnym serwerem WMS (`10.244.40.20`), ale świeżo zrestartowane skanery nie mogą połączyć się z firmowym SSID `WH-8021X`.',
        reportedTopology:
          '`PL-WH04` (24 AP `C9120AXI` FlexConnect, `PL-WH04-FLEX`) -> `Local Switch (VLAN 40 -> WMS 10.244.40.20)` -> `WAN Outage` -> `HQ C9800 (192.0.2.10) + ISE (192.0.2.50)`.',
        initialConstraints:
          'KRYTYCZNE: NIE restartuj magazynowych AP — utrzymanie aktywnych sesji lokalnych pozwala zachować 60% pracy linii wysyłkowych do czasu naprawy WAN.'
      },
      stage2Probes: {
        'wifi176-probe-policy': {
          label: 'Sprawdź buforowaną konfigurację Policy Profile oraz Flex Profile (z kopii HQ C9800)',
          analysis:
            'Wysoki sygnał przyczyny projektowej (+2 min MTTR): klasyczny błąd pół-Flex — włączono **Local Switching** bez **Local Auth** (lub lokalnego RADIUS / zapasowego WAN), przez co każda awaria WAN odcina uwierzytelnianie nowych klientów.'
        },
        'wifi176-probe-ap': {
          label: 'Sprawdź stan Standalone na AP przez lokalny SSH/konsolę na `PL-WH04-AP02`',
          analysis:
            'Wysoki sygnał potwierdzenia (+2 min MTTR): AP poprawnie przeszły w tryb Standalone, aby utrzymać aktywnych klientów lokalnych, co wyklucza awarię sprzętową AP.'
        },
        'wifi176-probe-reboot': {
          label: 'Zrestartuj zasilanie przełączników PoE w magazynie, aby wymusić ponowne wyszukiwanie CAPWAP',
          analysis:
            'Katastrofalny błąd (+18 min MTTR): restart AP FlexConnect podczas awarii WAN trwale rozłącza ocalałych klientów lokalnych aż do powrotu CAPWAP lub Local Auth.'
        }
      },
      stage3Hypotheses: {
        'wifi176-hyp-1': {
          label: 'AP działają w trybie `Local Switching + Central Authentication` bez FlexConnect Local Auth / lokalnej przeżywalności RADIUS; aktywni klienci osiągają lokalny WMS, ale nowi/ponownie łączący się klienci 802.1X zawodzą przy awarii WAN.',
          feedback:
            'Potwierdzone: błędny projekt Policy Profile pozostawił uwierzytelnianie centralnie powiązane z HQ C9800/ISE.'
        },
        'wifi176-hyp-2': {
          label: 'Lokalny serwer DHCP w magazynie wyczerpał adresy IP po awarii MPLS.',
          feedback:
            'Obalone: klienci odpadają na etapie asocjacji/uwierzytelniania `802.1X` jeszcze przed DHCP, a logi raportują `Central Auth unavailable`.'
        },
        'wifi176-hyp-3': {
          label: 'Tryb FlexConnect Standalone z założenia wyłącza wszystkie radia podczas utraty WAN.',
          feedback:
            'Obalone: aktywni klienci pozostali podłączeni i przekazywali ruch lokalnie w VLAN 40.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi176-act-safe': {
            label: 'Pozostaw działające AP pod zasilaniem; natychmiast przywróć WAN przez zapasowe łącze LTE/ISP. Po powrocie CAPWAP wdróż trwałą poprawkę w oknie CAB: włącz **FlexConnect Local Auth** (z lokalnym węzłem RADIUS/ISE PSN i udokumentowanym mechanizmem lokalnym EAP/PSK) oraz wyłącz `Central Authentication`.',
            feedback:
              'Właściwa strategia odporności: chroni operacje magazynowe podczas awarii i trwale usuwa pojedynczy punkt awarii architektonicznej.'
          },
          'wifi176-act-open': {
            label: 'Wystaw na stałe otwarte SSID bez uwierzytelniania prosto do magazynowego `VLAN 40`.',
            feedback:
              'Wystawia system WMS i przemysłowy OT VLAN 40 na nieautoryzowany dostęp bezprzewodowy.'
          },
          'wifi176-act-central': {
            label: 'Po powrocie WAN przestaw obiekt z `Local Switching` na `Central Switching`.',
            feedback:
              'Pogarsza skutki przyszłych awarii WAN — natychmiast zrywa 100% aktywnych lokalnych sesji WMS przy każdym zaniku łącza!'
          }
        },
        preconditions: [
          'Najpierw sprawdź osiągalność zapasowego tunelu LTE/broadband do `192.0.2.10` / `192.0.2.50` bez restartowania AP.',
          'Uzgodnij z Security Architecture wymagania certyfikatów FlexConnect AP / EAP-TLS lub lokalnego węzła PSN przed włączeniem Local Auth.'
        ],
        riskWarning:
          'Zmiana `central-auth` na `no central-auth` w aktywnym Policy Profile wywołuje reasocjację klientów; wykonuj ją wyłącznie w zatwierdzonym oknie serwisowym.',
        preventionSummary:
          'Przeprowadzaj półroczne testy awarii WAN FlexConnect dla każdego krytycznego zakładu, weryfikując spójność Local Switching, Local Auth i Local DHCP.'
      }
    }
  );

  // 177
  reg(
    'wifi-sim-guest-anchor-eoudp-fail',
    {
      title: 'Гостьовий портал CWA зациклюється після входу — порт даних EoUDP 16667 заблоковано до DMZ Anchor',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Відвідувачі в `UK-HQ` підключаються до `CORP-GUEST`, отримують IP, відкривають гостьовий портал ISE, приймають умови й бачать «Success» — після чого втрачають весь доступ до Інтернету й потрапляють у цикл редиректу після CoA.',
        reportedTopology:
          '`Foreign C9800 (10.240.10.10)` -> `DMZ Firewall` -> `DMZ Anchor C9800 (198.51.100.20)` -> `Guest Internet NAT` (New Mobility / EoUDP).',
        initialConstraints:
          'НІКОЛИ не обходьте DMZ Anchor, направляючи неавтентифікованих гостей напряму у внутрішні корпоративні VLAN.'
      },
      stage2Probes: {
        'wifi177-probe-mob': {
          label: 'Перевірити стан площин керування/даних тунелю mobility на Foreign та Anchor C9800',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): **площина керування (`UDP 16666`) ПРАЦЮЄ**, що забезпечує відстеження асоціації, тоді як **площина даних (`UDP 16667`) НЕ ПРАЦЮЄ**, непомітно поглинаючи інкапсульовані кадри гостьового трафіку!'
        },
        'wifi177-probe-fw': {
          label: 'Перевірити лічильники та дропи на DMZ firewall між `10.240.10.10` і `198.51.100.20`',
          analysis:
            'Першопричину доведено (+2 хв MTTR): під час чищення правил firewall було видалено **UDP 16667** (площина даних EoUDP Mobility), тоді як **UDP 16666** залишився відкритим (і локальний редирект ACL тимчасово діставався до ISE).'
        },
        'wifi177-probe-deanchor': {
          label: 'Видалити привʼязку DMZ Anchor, щоб гостьовий трафік комутувався локально у внутрішнє ядро',
          analysis:
            'Грубе порушення безпеки (+15 хв MTTR): видалення DMZ Anchor знімає ізоляцію DMZ і порушує політику сегментації гостьової мережі.'
        }
      },
      stage3Hypotheses: {
        'wifi177-hyp-1': {
          label: 'DMZ firewall пропускає `UDP 16666` (Mobility Control = Up), але блокує `UDP 16667` (EoUDP Mobility Data = Down), створюючи чорну діру для гостьових пакетів даних після входу.',
          feedback:
            'Підтверджено: і звіт mobility summary на C9800 (`Data Path Down`), і логи дропів DMZ FW точно збігаються з блокуванням `UDP 16667`.'
        },
        'wifi177-hyp-2': {
          label: 'Прострочений сертифікат ISE заблокував HTTPS-редирект на гостьовому порталі.',
          feedback:
            'Спростовано: гості успішно відкривали портал і натискали Accept; збій стосується лише тунелювання площини даних до Anchor.'
        },
        'wifi177-hyp-3': {
          label: 'Замість UDP 16667 на C9800 потрібно відкрити застарілий AireOS IP Protocol 97 (EoIP).',
          feedback:
            'Спростовано: контролери Cisco IOS-XE C9800 використовують виключно New Mobility на базі CAPWAP поверх **UDP 16666/16667** (не застарілий EoIP proto 97).'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi177-act-safe': {
            label: 'Дозволити двонаправлений **UDP 16666 та UDP 16667** (без переписування портів PAT) між Foreign WMI (`10.240.10.10`) і DMZ Anchor WMI (`198.51.100.20`), підтвердити `Control and Data Path Up` і перевірити, що весь потік портал -> CoA -> Інтернет виходить лише через DMZ.',
            feedback:
              'Коректне виправлення: відновлює тунелювання даних EoUDP, утримуючи гостьовий трафік суворо ізольованим у DMZ Anchor.'
          },
          'wifi177-act-any': {
            label: 'Дозволити `ip any any` між внутрішньою корпоративною зоною та DMZ Anchor.',
            feedback:
              'Надмірно широке правило firewall, що відкриває корпоративне ядро для DMZ.'
          },
          'wifi177-act-reload': {
            label: 'Перезавантажити обидва контролери — Foreign і Anchor C9800.',
            feedback:
              'Викликає зайвий простій Wi-Fi без жодного впливу на ACL firewall, що блокує `UDP 16667`.'
          }
        },
        preconditions: [
          'Перевірте точні IP-адреси Wireless Management Interface (WMI) контролерів Foreign та Anchor (не Service Port IP).',
          'Переконайтеся, що PAT не змінює вихідний порт `16666/16667` при проходженні DMZ firewall.'
        ],
        riskWarning:
          'Тримайте правило суворо обмеженим конкретними IP WMI (host-to-host) і виключно портами UDP `16666/16667` — ніколи не відкривайте широкі підмережі до DMZ.',
        preventionSummary:
          'Позначайте правила FW для `UDP 16666/16667` метаданими власника сервісу й налаштуйте синтетичний моніторинг стану Control/Data path із `show wireless mobility summary`.'
      }
    },
    {
      title: 'Portal gościnny CWA zapętla się po zalogowaniu — port danych EoUDP 16667 zablokowany do DMZ Anchor',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Goście w `UK-HQ` łączą się z `CORP-GUEST`, dostają adres IP, otwierają portal gościnny ISE, akceptują regulamin i widzą „Success” — po czym tracą dostęp do Internetu i wpadają w pętlę przekierowań po CoA.',
        reportedTopology:
          '`Foreign C9800 (10.240.10.10)` -> `DMZ Firewall` -> `DMZ Anchor C9800 (198.51.100.20)` -> `Guest Internet NAT` (New Mobility / EoUDP).',
        initialConstraints:
          'NIGDY nie omijaj DMZ Anchor, kierując nieuwierzytelnionych gości bezpośrednio do wewnętrznych firmowych VLAN-ów.'
      },
      stage2Probes: {
        'wifi177-probe-mob': {
          label: 'Sprawdź stan płaszczyzny sterowania/danych tunelu mobility na Foreign i Anchor C9800',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): **płaszczyzna sterowania (`UDP 16666`) DZIAŁA**, umożliwiając śledzenie asocjacji, podczas gdy **płaszczyzna danych (`UDP 16667`) JEST WYŁĄCZONA**, po cichu pochłaniając tunelowany ruch gości!'
        },
        'wifi177-probe-fw': {
          label: 'Sprawdź liczniki trafień i odrzucenia na zaporze DMZ między `10.240.10.10` i `198.51.100.20`',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): czyszczenie polityk zapory usunęło **UDP 16667** (płaszczyzna danych EoUDP Mobility), pozostawiając otwarty **UDP 16666** (oraz lokalny ruch przekierowania ACL tymczasowo docierający do ISE).'
        },
        'wifi177-probe-deanchor': {
          label: 'Usuń mapowanie DMZ Anchor, aby ruch gości przełączał się lokalnie na wewnętrzny rdzeń',
          analysis:
            'Poważne naruszenie bezpieczeństwa (+15 min MTTR): usunięcie DMZ Anchor omija izolację DMZ i łamie politykę segmentacji sieci gościnnej.'
        }
      },
      stage3Hypotheses: {
        'wifi177-hyp-1': {
          label: 'Zapora DMZ zezwala na `UDP 16666` (Mobility Control = Up), ale blokuje `UDP 16667` (EoUDP Mobility Data = Down), tworząc czarną dziurę dla danych gości po zalogowaniu.',
          feedback:
            'Potwierdzone: zarówno podsumowanie mobility C9800 (`Data Path Down`), jak i logi odrzuceń DMZ FW dokładnie wskazują na `UDP 16667`.'
        },
        'wifi177-hyp-2': {
          label: 'Wygasł certyfikat ISE, uniemożliwiając przekierowanie HTTPS na portalu gościnnym.',
          feedback:
            'Obalone: goście poprawnie ładowali portal i klikali Accept; błąd dotyczy wyłącznie tunelowania danych do Anchor.'
        },
        'wifi177-hyp-3': {
          label: 'Zamiast UDP 16667 na C9800 należy otworzyć starszy AireOS IP Protocol 97 (EoIP).',
          feedback:
            'Obalone: kontrolery Cisco IOS-XE C9800 używają wyłącznie opartego na CAPWAP New Mobility na portach **UDP 16666/16667** (nie starszego EoIP proto 97).'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi177-act-safe': {
            label: 'Zezwól na dwukierunkowy ruch **UDP 16666 i UDP 16667** (bez przepisywania portów PAT) między Foreign WMI (`10.240.10.10`) a DMZ Anchor WMI (`198.51.100.20`), potwierdź `Control and Data Path Up` i sprawdź pełny przepływ portal -> CoA -> Internet wyłącznie przez DMZ.',
            feedback:
              'Poprawna naprawa: przywraca tunelowanie danych EoUDP przy pełnej kwarantannie ruchu gości w DMZ Anchor.'
          },
          'wifi177-act-any': {
            label: 'Zezwól na `ip any any` między strefą wewnętrzną firmy a DMZ Anchor.',
            feedback:
              'Zbyt szeroka reguła zapory wystawiająca wewnętrzny rdzeń firmy na strefę DMZ.'
          },
          'wifi177-act-reload': {
            label: 'Zrestartuj oba kontrolery Foreign i Anchor C9800.',
            feedback:
              'Wywołuje zbędną przerwę w Wi-Fi bez zmiany reguły ACL blokującej `UDP 16667`.'
          }
        },
        preconditions: [
          'Zweryfikuj dokładne adresy IP interfejsów WMI (Wireless Management Interface) na Foreign i Anchor (nie adresy Service Port).',
          'Potwierdź, że mechanizm PAT nie zmienia portu źródłowego `16666/16667` na zaporze DMZ.'
        ],
        riskWarning:
          'Ogranicz regułę ściśle do par host-to-host WMI i wyłącznie portów UDP `16666/16667` — nigdy nie otwieraj szerokich podsieci do DMZ.',
        preventionSummary:
          'Oznaczaj reguły FW dla `UDP 16666/16667` metadanymi właściciela usługi oraz uruchom syntetyczny monitoring stanu Control/Data path z `show wireless mobility summary`.'
      }
    }
  );

  // 178
  reg(
    'wifi-sim-mobility-tunnel-down-l3',
    {
      title: 'Міжбудівельний роумінг L3 обриває дзвінки VoIP — помилка в назві групи mobility та невідповідність NAT peer',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Користувачі під час переходу з Будівлі A (C9800-A) до Будівлі B (C9800-B) зберігають стару IPv4-адресу приблизно 2 секунди, після чого сесії VoIP/VDI зависають і клієнти змушені повторно отримувати DHCP. Роумінг усередині будівлі працює бездоганно.',
        reportedTopology:
          '`C9800-A (10.241.10.10, MAC f4bd.9e00.a001)` <-> `NAT Edge (203.0.113.20)` <-> `C9800-B (10.242.10.10, MAC f4bd.9e00.b002)`.',
        initialConstraints:
          'НЕ перепривʼязуйте AP Будівлі B до C9800-A (перевищує ліміти WAN RTT/HA); коректно відновіть піринговий тунель mobility.'
      },
      stage2Probes: {
        'wifi178-probe-mobsum': {
          label: 'Порівняти `show wireless mobility summary` на обох контролерах C9800-A і C9800-B',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): подвійний дефект mobility peer — помилка в назві групи (`EMEA_CAMPUS` замість `EMEA-CAMPUS`) ТА відсутній запис `public-ip 203.0.113.20` після перемикання NAT-периметра заважають підняттю тунелю.'
        },
        'wifi178-probe-logs': {
          label: 'Перевірити лічильники помилок mobility і логи трасування роумінгу клієнтів',
          analysis:
            'Високий сигнал підтвердження (+2 хв MTTR): пояснює, чому стаціонарні клієнти та клієнти всередині однієї будівлі ніколи не відключаються, а кожен перехід A <-> B обриває сесії.'
        },
        'wifi178-probe-reparent': {
          label: 'Перенаправити всі AP Будівлі B напряму на C9800-A, щоб позбутися пірингу mobility',
          analysis:
            'Архітектурна помилка (+16 хв MTTR): відмова від пірингу mobility замість виправлення запису peer руйнує ємність, ліцензування та ізоляцію локальних доменів відмов.'
        }
      },
      stage3Hypotheses: {
        'wifi178-hyp-1': {
          label: 'Помилка в конфігурації mobility peer (`EMEA_CAMPUS` vs `EMEA-CAMPUS`) разом із відсутнім відображенням NAT `public-ip` утримує `Control/Data Path Down`, ламаючи роумінг L3 Anchor/Foreign між будівлями.',
          feedback:
            'Підтверджено: обидва контролери мають розбіжності в назві групи та трансльованій через NAT IP-адресі джерела.'
        },
        'wifi178-hyp-2': {
          label: '802.11r Fast Transition (FT) несумісний із роумінгом L3 на Catalyst 9800.',
          feedback:
            'Спростовано: сам тунель mobility перебуває в стані `Down` ще до того, як може виконатися передача FT/PMK.'
        },
        'wifi178-hyp-3': {
          label: 'DHCP snooping блокує ARP-запити всередині будівлі.',
          feedback:
            'Спростовано: роумінг L2 усередині будівлі та стаціонарні клієнти працюють на 100% стабільно.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi178-act-safe': {
            label: 'Видалити помилковий запис peer і додати його повторно з точною регістрозалежною назвою групи (`EMEA-CAMPUS`), MAC-адресою peer, приватною IP та `public-ip` (якщо 1:1 NAT неможливо обійти) симетрично на обох контролерах; перевірити `Control and Data Path Up` і провести живий walk-тест L3.',
            feedback:
              'Коректне виправлення: піднімає зашифровані площини керування й даних EoUDP mobility без простою для стаціонарних клієнтів.'
          },
          'wifi178-act-samevlan': {
            label: 'Розтягнути користувацький VLAN Будівлі A через WAN-канали Будівлі B аварійним L2-тунелем.',
            feedback:
              'Розширює широкомовні домени відмов між будівлями й ігнорує зламаний піринг mobility.'
          },
          'wifi178-act-disable-mob': {
            label: 'Вимкнути пірів mobility group і порадити користувачам вмикати/вимикати Wi-Fi між будівлями.',
            feedback:
              'Порушує корпоративний SLA роумінгу й обриває активні дзвінки VoIP.'
          }
        },
        preconditions: [
          'Зафіксуйте точні MAC-адреси mobility (`show wireless mobility summary`) та IP WMI на обох C9800.',
          'Підтвердьте, що бажана архітектура уникає NAT між кампусними WLC всюди, де дозволяє маршрутизація; використовуйте `public-ip` лише із задокументованим 1:1 статичним NAT + `UDP 16666/16667`.'
        ],
        riskWarning:
          'Глобальна зміна назви mobility group короткочасно скидає активні тунелі mobility; оновлюйте спершу лише помилковий запис учасника, якщо Local Group уже відповідає стандарту.',
        preventionSummary:
          'Генеруйте конфігурації mobility peer через шаблони Infrastructure-as-Code (єдине джерело правди для назв груп, MAC і NAT-мапінгів) та налаштуйте алерти на SNMP-трапи `Peer Down`.'
      }
    },
    {
      title: 'Międzybudynkowy roaming L3 zrywa połączenia VoIP — literówka w nazwie grupy mobility i niezgodność NAT peer',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Użytkownicy przechodzący z Budynku A (C9800-A) do Budynku B (C9800-B) zachowują stary adres IPv4 przez ok. 2 sekundy, po czym sesje VoIP/VDI zamierają i następuje wymuszone ponowne DHCP. Roaming wewnątrz budynku działa bezbłędnie.',
        reportedTopology:
          '`C9800-A (10.241.10.10, MAC f4bd.9e00.a001)` <-> `NAT Edge (203.0.113.20)` <-> `C9800-B (10.242.10.10, MAC f4bd.9e00.b002)`.',
        initialConstraints:
          'NIE przypisuj AP Budynku B do C9800-A (przekracza limity WAN RTT/HA); napraw tunel peeringu mobility.'
      },
      stage2Probes: {
        'wifi178-probe-mobsum': {
          label: 'Porównaj `show wireless mobility summary` na obu kontrolerach C9800-A i C9800-B',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): podwójny błąd wpisu peer — literówka (`EMEA_CAMPUS` zamiast `EMEA-CAMPUS`) ORAZ brak wpisu `public-ip 203.0.113.20` po przełączeniu brzegu NAT uniemożliwiają zestawienie tunelu.'
        },
        'wifi178-probe-logs': {
          label: 'Sprawdź liczniki błędów mobility i logi śledzenia roamingu klientów',
          analysis:
            'Wysoki sygnał potwierdzenia (+2 min MTTR): wyjaśnia, dlaczego klienci stacjonarni i poruszający się w jednym budynku nie tracą sesji, a każde przejście między A i B kończy się zerwaniem.'
        },
        'wifi178-probe-reparent': {
          label: 'Skieruj wszystkie AP Budynku B bezpośrednio do C9800-A, aby wyeliminować peering mobility',
          analysis:
            'Błąd architektoniczny (+16 min MTTR): usunięcie peeringu mobility zamiast poprawy wpisu peer łamie limity pojemności, licencje i izolację domen awarii.'
        }
      },
      stage3Hypotheses: {
        'wifi178-hyp-1': {
          label: 'Literówka w konfiguracji peer (`EMEA_CAMPUS` vs `EMEA-CAMPUS`) w połączeniu z brakującym mapowaniem NAT `public-ip` utrzymuje stan `Control/Data Path Down`, zrywając roaming L3 Anchor/Foreign między budynkami.',
          feedback:
            'Potwierdzone: oba kontrolery nie zgadzają się co do nazwy grupy i źródłowego adresu IP po translacji NAT.'
        },
        'wifi178-hyp-2': {
          label: '802.11r Fast Transition (FT) nie jest kompatybilny z roamingiem L3 na Catalyst 9800.',
          feedback:
            'Obalone: sam tunel mobility jest `Down`, zanim proces FT/PMK zdąży się w ogóle uruchomić.'
        },
        'wifi178-hyp-3': {
          label: 'DHCP snooping blokuje zapytania ARP wewnątrz budynku.',
          feedback:
            'Obalone: roaming L2 wewnątrz budynku oraz klienci stacjonarni działają w 100% poprawnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi178-act-safe': {
            label: 'Usuń błędny wpis peer i dodaj go ponownie z dokładną, wrażliwą na wielkość liter nazwą grupy (`EMEA-CAMPUS`), MAC-em peer, prywatnym IP i `public-ip` (jeśli nie można ominąć 1:1 NAT), symetrycznie na obu kontrolerach; zweryfikuj `Control and Data Path Up` i wykonaj test spacerowy L3.',
            feedback:
              'Poprawna naprawa: podnosi zaszyfrowane płaszczyzny sterowania i danych EoUDP mobility bez przestoju dla klientów stacjonarnych.'
          },
          'wifi178-act-samevlan': {
            label: 'Rozciągnij VLAN użytkowników Budynku A przez łącza WAN do Budynku B za pomocą awaryjnego tunelu L2.',
            feedback:
              'Rozszerza domeny rozgłoszeniowe awarii między budynkami i nie naprawia zerwanego peeringu mobility.'
          },
          'wifi178-act-disable-mob': {
            label: 'Wyłącz peering mobility group i poleć użytkownikom wyłączanie/włączanie Wi-Fi między budynkami.',
            feedback:
              'Obniża SLA roamingu w przedsiębiorstwie i zrywa trwające połączenia VoIP.'
          }
        },
        preconditions: [
          'Zapisz dokładne adresy MAC mobility (`show wireless mobility summary`) oraz adresy IP WMI na obu C9800.',
          'Potwierdź, że docelowy projekt unika NAT między kampusowymi WLC wszędzie tam, gdzie pozwala routing; stosuj `public-ip` wyłącznie przy udokumentowanym statycznym 1:1 NAT + `UDP 16666/16667`.'
        ],
        riskWarning:
          'Globalna edycja nazwy mobility group chwilowo resetuje aktywne tunele mobility; najpierw poprawiaj wyłącznie błędny wpis członkowski, jeśli Local Group odpowiada standardowi.',
        preventionSummary:
          'Generuj konfiguracje mobility peer z szablonów Infrastructure-as-Code (jedno źródło prawdy dla nazw grup, MAC-ów i mapowań NAT) i alertuj o trapach SNMP `Peer Down`.'
      }
    }
  );

  // 179
  reg(
    'wifi-sim-ha-sso-switchover-rmi',
    {
      title: 'Перемикання C9800 HA SSO скидає 180 AP — відсутній VLAN на транку робить шлюз нового Active RMI недосяжним',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час планового перезавантаження Active C9800-40 резервний (`Chassis 2`) перейшов у роль Active, проте всі 180 кампусних AP відвалилися й увійшли в цикл `Discovery/Join`. Доступ до CLI працює лише через послідовну консоль / Service Port.',
        reportedTopology:
          '`C9800-40 HA Pair` (`WMI/VIP: 10.240.200.10`, `RMI-1: 10.240.200.11`, `RMI-2: 10.240.200.12`, `VLAN 200`) -> `Direct RP Link` + `Distribution Switch Po1/Po2`.',
        initialConstraints:
          'НІКОЛИ не вимикайте й не відключайте прямий лінк Redundancy Port (`RP`) під час діагностики — це загрожує split-brain (dual-active)!'
      },
      stage2Probes: {
        'wifi179-probe-rmi': {
          label: 'Перевірити стан резервування HA, досяжність шлюзу RMI та історію перемикань',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): автомат станів HA SSO успішно спрацював через прямий лінк RP, **але новий Active Chassis 2 не може досягнути свого шлюзу за замовчуванням у Wireless Management VLAN 200!**'
        },
        'wifi179-probe-trunk': {
          label: 'Перевірити список VLAN на транку комутатора розподілу до Chassis 2 (`Po2`) порівняно з Chassis 1 (`Po1`)',
          analysis:
            'Першопричину доведено (+2 хв MTTR): асиметрична конфігурація транку залишила `Chassis 2` без `VLAN 200` Wireless Management, що зламало приєднання CAPWAP AP і моніторинг шлюзу RMI під час фейловеру.'
        },
        'wifi179-probe-rp': {
          label: 'Відключити/погасити HA RP-лінк, щоб «змусити Chassis 2 скинути сам себе»',
          analysis:
            'Критична небезпека (+20 хв MTTR): відключення лінку RP під час несправності RMI/транку створює ризик split-brain і не відновлює відсутній `VLAN 200` на `Port-channel2`.'
        }
      },
      stage3Hypotheses: {
        'wifi179-hyp-1': {
          label: 'На транку `Port-channel2` комутатора розподілу до Chassis 2 відсутній `VLAN 200` (WMI/RMI), через що Active Chassis 2 не проходить перевірку досяжності шлюзу RMI й скидає всі CAPWAP-тунелі AP.',
          feedback:
            'Підтверджено: розбіжність паритету VLAN між `Po1` (`10,200,220`) і `Po2` (`10,220`) точно відповідає `UNREACHABLE` у `show chassis rmi`.'
        },
        'wifi179-hyp-2': {
          label: 'IOS-XE SSO не здатний зберігати сесії AP під час керованого перемикання.',
          feedback:
            'Спростовано: C9800 HA SSO нативно зберігає сесії AP, коли обидва шасі мають однаковий паритет L2/VLAN/MTU на аплінках.'
        },
        'wifi179-hyp-3': {
          label: 'IP-адреса Service Port (`VLAN 10`) конфліктувала зі шлюзом за замовчуванням.',
          feedback:
            'Спростовано: CLI-доступ через Service Port працював безперервно; на `Po2` бракувало лише `VLAN 200`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi179-act-safe': {
            label: 'Додати відсутній `VLAN 200` на `Port-channel2` (`switchport trunk allowed vlan add 200`, перевіривши збіг native VLAN/MTU/LACP із `Po1`), переконатися, що `show chassis rmi` показує `REACHABLE` для обох шасі, і перевірити повторне підключення AP перед тестовим перемиканням.',
            feedback:
              'Коректне хірургічне відновлення: повертає паритет аплінка без збоїв, миттєво піднімає Active RMI й дає змогу всім 180 AP відновити CAPWAP.'
          },
          'wifi179-act-disable-gw': {
            label: 'Виконати `no management gateway-failover enable` на постійній основі, щоб ігнорувати помилки RMI.',
            feedback:
              'Вимикає тривогу, залишаючи Chassis 2 повністю нездатним передавати трафік CAPWAP!'
          },
          'wifi179-act-overwrite': {
            label: 'Замінити `switchport trunk allowed vlan add 200` на `switchport trunk allowed vlan 200` (забувши ключове слово `add`).',
            feedback:
              'Перезаписує та вирізає `VLAN 10` і `VLAN 220` із транку, викликаючи ще ширший збій керування й даних!'
          }
        },
        preconditions: [
          'Завжди використовуйте ключове слово `add` (`switchport trunk allowed vlan add 200`) на робочих транках, щоб ніколи не перезаписати чинні VLAN.',
          'Збережіть running-config обох `Po1` і `Po2` для перевірки повного паритету VLAN, MTU та LACP.'
        ],
        riskWarning:
          'Ніколи не ініціюйте ручне HA-перемикання, доки `show chassis rmi` повідомляє `UNREACHABLE` для шлюзу будь-якого із шасі.',
        preventionSummary:
          'Додайте автоматичну перевірку паритету VLAN/MTU/LACP на аплінках HA та обовʼязковий гейт `show chassis rmi` до кожного квартального ранбуку DR-перемикання.'
      }
    },
    {
      title: 'Przełączenie C9800 HA SSO rozłącza 180 AP — brakujący VLAN na trunku odcina bramę nowego Active RMI',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas planowego restartu Active C9800-40 jednostka zapasowa (`Chassis 2`) przejęła rolę Active, jednak wszystkie 180 kampusowych AP rozłączyło się i wpadło w pętlę `Discovery/Join`. Dostęp do CLI działa wyłącznie przez konsolę szeregową / Service Port.',
        reportedTopology:
          '`C9800-40 HA Pair` (`WMI/VIP: 10.240.200.10`, `RMI-1: 10.240.200.11`, `RMI-2: 10.240.200.12`, `VLAN 200`) -> `Direct RP Link` + `Distribution Switch Po1/Po2`.',
        initialConstraints:
          'NIGDY nie wyciągaj ani nie wyłączaj bezpośredniego łącza Redundancy Port (`RP`) podczas diagnostyki — grozi to stanem split-brain (dual-active)!'
      },
      stage2Probes: {
        'wifi179-probe-rmi': {
          label: 'Sprawdź stan redundancji HA, osiągalność bramy RMI oraz historię przełączeń',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): maszyna stanów HA SSO poprawnie zadziałała przez bezpośrednie łącze RP, **ale nowy Active Chassis 2 nie może osiągnąć bramy domyślnej w Wireless Management VLAN 200!**'
        },
        'wifi179-probe-trunk': {
          label: 'Sprawdź listę VLAN-ów na trunku przełącznika dystrybucyjnego do Chassis 2 (`Po2`) względem Chassis 1 (`Po1`)',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): asymetryczna konfiguracja trunku pozostawiła `Chassis 2` bez `VLAN 200` Wireless Management, blokując dołączanie AP CAPWAP oraz monitorowanie bramy RMI przy failoverze.'
        },
        'wifi179-probe-rp': {
          label: 'Odłącz/wyłącz łącze HA RP, aby „zmusić Chassis 2 do samoresetu”',
          analysis:
            'Krytyczne zagrożenie (+20 min MTTR): odłączenie łącza RP podczas błędu RMI/trunku grozi split-brainem bez przywrócenia brakującego `VLAN 200` na `Port-channel2`.'
        }
      },
      stage3Hypotheses: {
        'wifi179-hyp-1': {
          label: 'Na porcie `Port-channel2` przełącznika dystrybucyjnego od strony Chassis 2 brakuje `VLAN 200` (WMI/RMI), przez co Active Chassis 2 nie przechodzi testu bramy RMI i zrywa wszystkie tunele CAPWAP.',
          feedback:
            'Potwierdzone: różnica listy VLAN między `Po1` (`10,200,220`) a `Po2` (`10,220`) dokładnie tłumaczy wynik `UNREACHABLE` w `show chassis rmi`.'
        },
        'wifi179-hyp-2': {
          label: 'IOS-XE SSO nie potrafi utrzymać sesji AP podczas kontrolowanego przełączenia.',
          feedback:
            'Obalone: C9800 HA SSO natywnie zachowuje sesje AP, gdy oba chassis mają identyczny parytet L2/VLAN/MTU na uplinkach.'
        },
        'wifi179-hyp-3': {
          label: 'Adres IP portu Service Port (`VLAN 10`) kolidował z bramą domyślną.',
          feedback:
            'Obalone: dostęp CLI przez Service Port działał bez przerwy; na `Po2` brakowało wyłącznie `VLAN 200`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi179-act-safe': {
            label: 'Dodaj brakujący `VLAN 200` do `Port-channel2` (`switchport trunk allowed vlan add 200`, sprawdzając zgodność native VLAN/MTU/LACP z `Po1`), potwierdź w `show chassis rmi` stan `REACHABLE` dla obu chassis i zweryfikuj powrót AP przed zaplanowaniem testowego przełączenia.',
            feedback:
              'Precyzyjne przywrócenie: bezprzerwowo wyrównuje uplinki, natychmiast przywraca Active RMI i pozwala wszystkim 180 AP odnowić CAPWAP.'
          },
          'wifi179-act-disable-gw': {
            label: 'Uruchom na stałe `no management gateway-failover enable`, aby ignorować błędy RMI.',
            feedback:
              'Ucisza alarm, pozostawiając Chassis 2 całkowicie niezdolnym do przesyłania ruchu CAPWAP!'
          },
          'wifi179-act-overwrite': {
            label: 'Zastąp `switchport trunk allowed vlan add 200` poleceniem `switchport trunk allowed vlan 200` (bez słowa kluczowego `add`).',
            feedback:
              'Nadpisuje i wycina `VLAN 10` oraz `VLAN 220` z trunku, wywołując szerszą awarię zarządzania i danych!'
          }
        },
        preconditions: [
          'Zawsze używaj słowa kluczowego `add` (`switchport trunk allowed vlan add 200`) na produkcyjnych trunkach, aby nie nadpisać istniejących VLAN-ów.',
          'Zrzutuj running-config dla `Po1` oraz `Po2`, aby potwierdzić pełną zgodność VLAN, MTU i LACP.'
        ],
        riskWarning:
          'Nigdy nie wymuszaj ręcznego przełączenia HA, dopóki `show chassis rmi` zgłasza `UNREACHABLE` dla bramy któregokolwiek chassis.',
        preventionSummary:
          'Włącz automatyczne porównywanie VLAN/MTU/LACP na uplinkach HA oraz kontrolę bramkową `show chassis rmi` do każdego kwartalnego runbooka DR.'
      }
    }
  );

  // 180
  reg(
    'wifi-sim-wifi6e-driver-wpa3-compat',
    {
      title: 'Нові ноутбуки Wi-Fi 6E підключаються лише на 5 GHz — застарілий OEM-драйвер і відсутній профіль WPA3/H2E/PMF',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Після розгортання точок `Catalyst 9136` Wi-Fi 6E нові корпоративні ноутбуки Windows 11 підключаються лише в діапазоні `5 GHz`, тоді як тестові MacBook та iPhone безперешкодно працюють на `6 GHz`. Desktop Support стверджує, що «радіомодулі 6 GHz на C9136 несправні».',
        reportedTopology:
          '`C9800-CL` (`IOS-XE 17.12.x`) + `C9136I` AP із трансляцією `CORP-WIFI6E` (`WPA3-SAE` H2E / `802.1X+PMF` + `RNR` на 2.4/5 GHz, канали PSC `37, 53, 69`).',
        initialConstraints:
          'IEEE 802.11ax 6 GHz ОБОВʼЯЗКОВО вимагає WPA3 + PMF; НЕ намагайтеся знизити рівень безпеки 6 GHz до WPA2.'
      },
      stage2Probes: {
        'wifi180-probe-wlc': {
          label: 'Перевірити робочий стан радіо 6 GHz, канали PSC, RNR і підключення тестових клієнтів',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): радіомодулі C9136 `6 GHz`, виявлення PSC, маяки RNR і політика WPA3/PMF на 100% справні — це доведено активним трафіком Mac/iOS на `6 GHz`.'
        },
        'wifi180-probe-win': {
          label: 'Перевірити версію драйвера NIC у Windows 11, підтримувані діапазони та GPO-профіль WLAN',
          analysis:
            'Першопричину доведено (+2 хв MTTR): класичний розрив готовності кінцевих точок — одночасно застарілий OEM-драйвер Wi-Fi 6E ТА старий GPO-профіль лише для `WPA2` заважають ноутбукам виявляти й підключатися до `6 GHz`.'
        },
        'wifi180-probe-downgrade': {
          label: 'Спробувати вимкнути WPA3 і PMF на 6 GHz WLAN, щоб він відповідав старим профілям',
          analysis:
            'Неприпустимий обхідний шлях (+10 хв MTTR): специфікація 6 GHz суворо забороняє роботу WPA2 / без PMF; оновлювати потрібно саме кінцеві точки.'
        }
      },
      stage3Hypotheses: {
        'wifi180-hyp-1': {
          label: 'Інфраструктура C9136 6 GHz працює коректно; ноутбуки Windows 11 не мають оновленого OEM-драйвера з підтримкою 6 GHz і використовують застарілий GPO-профіль `WPA2`, несумісний з обовʼязковим для 6 GHz `WPA3/PMF`.',
          feedback:
            'Підтверджено: клієнти інших ОС уже працюють на 6 GHz, тоді як `netsh` доводить проблему драйвера й профілю на ноутбуках.'
        },
        'wifi180-hyp-2': {
          label: 'Радіомодулі 6 GHz на Catalyst 9136 вимкнулися через нестачу живлення PoE++.',
          feedback:
            'Спростовано: `show ap dot11 6ghz summary` підтверджує `12/12 UP/Enabled` із 9 активними клієнтами.'
        },
        'wifi180-hyp-3': {
          label: 'Windows 11 узагалі не підтримує 6 GHz із жодною версією драйвера.',
          feedback:
            'Спростовано: оновлені OEM-драйвери з правильним регуляторним доменом і профілями сапліканта WPA3/PMF нативно підтримують 6 GHz.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi180-act-safe': {
            label: 'Провести пілот схваленого вендором OEM-драйвера Wi-Fi 6E та оновленого профілю сапліканта Intune/GPO (`WPA3` + `PMF Required` + `H2E` для PSK/SAE) на 5 ноутбуках, підтвердити підключення до 6 GHz і роумінг між `5/6 GHz`, після чого поетапно розгорнути на весь парк із резервним `5 GHz` SSID.',
            feedback:
              'Коректне впровадження: зберігає обовʼязкову відповідність безпеці 6 GHz і мінімізує ризик регресій через пілотну групу.'
          },
          'wifi180-act-disable-5g': {
            label: 'Вимкнути радіо `5 GHz` у всій будівлі, щоб примусово перевести ноутбуки на `6 GHz`.',
            feedback:
              'Повністю відключає кожен ноутбук без 6E або зі старим драйвером!'
          },
          'wifi180-act-rma': {
            label: 'Відкрити RMA-тікет на заміну всіх 12 точок Catalyst 9136.',
            feedback:
              'Непотрібна заміна справного обладнання; точки доступу працюють коректно.'
          }
        },
        preconditions: [
          'Перевірте відповідність коду країни (`GB`/`DE`/`US`) між групами AP на WLC і регуляторними таблицями OEM-драйвера Windows.',
          'Підтвердьте, що корпоративний PKI/ISE RADIUS чисто підтримує `WPA3-Enterprise` (`PMF Required`) або перехідний профіль до масового розгортання GPO.'
        ],
        riskWarning:
          'Ніколи не вмикайте глобально `PMF Required` на старих SSID, які досі обслуговують legacy IoT/сканери без підтримки 802.11w — використовуйте окремий або перевірений перехідний підхід.',
        preventionSummary:
          'Включіть перевірку базової версії драйвера Wi-Fi 6E, регуляторного домену та профілю WPA3/PMF у чеклист приймання кожної нової моделі ноутбуків.'
      }
    },
    {
      title: 'Nowe laptopy Wi-Fi 6E łączą się tylko na 5 GHz — przestarzały sterownik OEM i brak profilu WPA3/H2E/PMF',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Po wdrożeniu AP `Catalyst 9136` Wi-Fi 6E nowo wydane laptopy firmowe z Windows 11 łączą się wyłącznie na `5 GHz`, podczas gdy testowe MacBooki i iPhone’y bez problemu pracują na `6 GHz`. Desktop Support twierdzi, że „radia 6 GHz w C9136 są wadliwe”.',
        reportedTopology:
          '`C9800-CL` (`IOS-XE 17.12.x`) + `C9136I` AP rozgłaszające `CORP-WIFI6E` (`WPA3-SAE` H2E / `802.1X+PMF` + `RNR` na 2.4/5 GHz, kanały PSC `37, 53, 69`).',
        initialConstraints:
          'Standard IEEE 802.11ax 6 GHz WYMAGA WPA3 + PMF; NIE próbuj obniżać bezpieczeństwa 6 GHz do WPA2.'
      },
      stage2Probes: {
        'wifi180-probe-wlc': {
          label: 'Sprawdź stan operacyjny radiów 6 GHz, kanały PSC, RNR i podłączonych klientów testowych',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): radia `6 GHz` w C9136, rozgłaszanie PSC, beacony RNR i polityka WPA3/PMF są w 100% sprawne — co potwierdzają klienci Mac/iOS aktywnie przesyłający ruch na `6 GHz`.'
        },
        'wifi180-probe-win': {
          label: 'Sprawdź wersję sterownika NIC w Windows 11, obsługiwane pasma oraz profil GPO WLAN',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): klasyczna luka gotowości końcówek — jednocześnie nieaktualny sterownik OEM Wi-Fi 6E ORAZ stary profil GPO ograniczony do `WPA2` uniemożliwiają wykrycie i asocjację na `6 GHz`.'
        },
        'wifi180-probe-downgrade': {
          label: 'Spróbuj wyłączyć WPA3 i PMF na WLAN 6 GHz, aby dopasować go do starych profili',
          analysis:
            'Nieprawidłowe obejście (+10 min MTTR): specyfikacja 6 GHz surowo zabrania trybu WPA2 / bez PMF; należy zaktualizować urządzenia końcowe.'
        }
      },
      stage3Hypotheses: {
        'wifi180-hyp-1': {
          label: 'Infrastruktura C9136 6 GHz działa prawidłowo; laptopy Windows 11 nie mają zaktualizowanego sterownika OEM obsługującego 6 GHz i mają przypisany stary profil GPO `WPA2`, niezgodny z obowiązkowym w 6 GHz `WPA3/PMF`.',
          feedback:
            'Potwierdzone: urządzenia spoza Windows już pracują w 6 GHz, a `netsh` udowadnia braki sterownika i profilu na laptopach.'
        },
        'wifi180-hyp-2': {
          label: 'Radia 6 GHz w Catalyst 9136 wyłączyły się z powodu braku zasilania PoE++.',
          feedback:
            'Obalone: `show ap dot11 6ghz summary` potwierdza `12/12 UP/Enabled` z 9 aktywnymi klientami.'
        },
        'wifi180-hyp-3': {
          label: 'System Windows 11 nigdy nie obsługuje 6 GHz niezależnie od wersji sterownika.',
          feedback:
            'Obalone: zaktualizowane sterowniki OEM z odpowiednią domeną regulacyjną i profilami suplikanta WPA3/PMF natywnie obsługują 6 GHz.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi180-act-safe': {
            label: 'Przeprowadź pilotaż zweryfikowanego przez producenta sterownika OEM Wi-Fi 6E i zaktualizowanego profilu suplikanta Intune/GPO (`WPA3` + `PMF Required` + `H2E` tam, gdzie stosuje się PSK/SAE) na 5 laptopach, potwierdź asocjację 6 GHz i roaming `5/6 GHz`, a potem wdrażaj etapami z zachowaniem zapasowego SSID `5 GHz`.',
            feedback:
              'Właściwe wdrożenie: utrzymuje obowiązkową zgodność z bezpieczeństwem 6 GHz i minimalizuje ryzyko regresji poprzez pilotaż.'
          },
          'wifi180-act-disable-5g': {
            label: 'Wyłącz radia `5 GHz` w całym budynku, aby wymusić przejście laptopów na `6 GHz`.',
            feedback:
              'Całkowicie odcina od sieci każdy laptop bez 6E lub bez aktualizacji!'
          },
          'wifi180-act-rma': {
            label: 'Otwórz zgłoszenie RMA na wymianę wszystkich 12 punktów Catalyst 9136.',
            feedback:
              'Zbędna wymiana sprawnego sprzętu; AP działają prawidłowo.'
          }
        },
        preconditions: [
          'Zweryfikuj zgodność kodu kraju (`GB`/`DE`/`US`) między grupami AP w WLC a tabelami regulacyjnymi sterownika OEM Windows.',
          'Upewnij się, że firmowy PKI/ISE RADIUS poprawnie obsługuje `WPA3-Enterprise` (`PMF Required`) lub profil przejściowy przed masową dystrybucją GPO.'
        ],
        riskWarning:
          'Nigdy nie wymuszaj globalnie `PMF Required` na starszych SSID obsługujących urządzenia IoT/skanery bez 802.11w — stosuj dedykowane lub zweryfikowane podejście przejściowe.',
        preventionSummary:
          'Uwzględnij minimalną wersję sterownika Wi-Fi 6E, walidację domeny regulacyjnej i profil WPA3/PMF w liście odbiorczej każdego nowego modelu laptopów.'
      }
    }
  );

  // 181
  reg(
    'wifi-sim-switch-loop-stp-tcn-blame',
    {
      title: 'Два поверхи скаржаться, що «Wi-Fi помер» — петля STP TCN через некерований настільний світч (НЕ проблема Wi-Fi)',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Поверхи 2 і 3 ескалують збій P1: «Wi-Fi повністю вмер — колесо завантаження, немає шлюзу, обриваються дзвінки Teams». NOC одразу звинувачує бездротовий контролер C9800.',
        reportedTopology:
          '`IDF-2A (C9300-48P Stack)` -> AP (`Gi1/0/1–10`) + користувацькі розетки (`Gi1/0/11–48`) -> `CORE`.',
        initialConstraints:
          'НЕ перезавантажуйте контролер C9800 і не скидайте AP будівлі — спершу перевірте, чи постраждали дротові порти на тому ж IDF.'
      },
      stage2Probes: {
        'wifi181-probe-scope': {
          label: 'Порівняти зачеплені AP та дротових користувачів по всіх поверхах на C9800',
          analysis:
            'Високий сигнал локалізації (+2 хв MTTR): збій обмежено одним стеком комутатора доступу (`IDF-2A`), він зачіпає **як дротових, так і бездротових користувачів** — це одразу знімає підозру з контролера C9800!'
        },
        'wifi181-probe-stp': {
          label: 'Перевірити лічильники STP TCN, нестабільність таблиці MAC і CPU комутатора на `IDF-2A`',
          analysis:
            'Першопричину доведено (+2 хв MTTR): **НЕ збій Wi-Fi!** Некерований міні-світч із петлею патч-корду, підключений у розетку переговорної `Gi1/0/22`, заливає мережу STP TCN і виснажує CPU/площину пересилання стека.'
        },
        'wifi181-probe-wlc-reload': {
          label: 'Перезавантажити контролер C9800, щоб «скинути тунелі CAPWAP для поверхів 2 і 3»',
          analysis:
            'Значне розширення радіуса ураження (+18 хв MTTR): перезавантаження невинного WLC ніколи не зупиняє L2-петлю на стеку комутатора доступу.'
        }
      },
      stage3Hypotheses: {
        'wifi181-hyp-1': {
          label: 'НЕ збій Wi-Fi: L2-петля на рівні доступу через `IDF-2A Gi1/0/22` (відсутній BPDU Guard) генерує тисячі STP TCN, скидаючи таблиці MAC і перевантажуючи CPU як для дротових портів, так і для портів AP.',
          feedback:
            'Підтверджено: `show spanning-tree detail` прямо вказує на `Gi1/0/22`, а здорові поверхи доводять невинність C9800.'
        },
        'wifi181-hyp-2': {
          label: 'Радарні події DFS 5 GHz одночасно відключили всі AP на поверхах 2 і 3.',
          feedback:
            'Спростовано: радар DFS ніколи не виводить із ладу дротові телефони VoIP і не породжує 4 820 STP TCN на `Gi1/0/22`.'
        },
        'wifi181-hyp-3': {
          label: 'DHCP-сервер вичерпав оренди для всього кампусу.',
          feedback:
            'Спростовано: Поверх 1 залишився повністю неушкодженим, а MAC flapping простежується суворо до `Gi1/0/22`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi181-act-safe': {
            label: 'Переконатися, що `Gi1/0/22` є користувацьким портом переговорної (не аплінк/не AP), негайно виконати `shutdown` на `Gi1/0/22`, перевірити зупинку росту STP TCN і падіння CPU, відправити техніків прибрати закільцьований міні-світч, потім стандартизувати **BPDU Guard + Storm Control** на користувацьких портах.',
            feedback:
              'Коректна локалізація: зупиняє L2-петлю за секунди без жодного впливу на здорові поверхи.'
          },
          'wifi181-act-stp-off': {
            label: 'Вимкнути Spanning Tree (`no spanning-tree vlan 210`) на `IDF-2A`.',
            feedback:
              'Перетворює обмежений TCN-шторм на неконтрольований широкомовний шторм, який покладе все ядро мережі!'
          },
          'wifi181-act-ap-reset': {
            label: 'Скинути PoE на всіх портах AP (`Gi1/0/1–10`), залишивши `Gi1/0/22` увімкненим.',
            feedback:
              'Залишає закільцьовану розетку активною — вона продовжить руйнувати комутацію!'
          }
        },
        preconditions: [
          'Перевірте через опис інтерфейсу / CDP / LLDP, що `Gi1/0/22` НЕ є аплінком розподілу чи критичним сервером.',
          'Перевірте корінь `show spanning-tree vlan 210` перед подальшим повторним увімкненням портів.'
        ],
        riskWarning:
          'Ніколи не вимикайте порт, визначений як активний root port або аплінк EtherChannel — спершу двічі перевірте `show cdp neighbors` / `show interfaces status`.',
        preventionSummary:
          'Забезпечте `BPDU Guard`, `Root Guard` на даунлінках, `Storm Control` і політики портів 802.1X/MAB single-host/multi-auth через шаблони портів доступу Catalyst Center.'
      }
    },
    {
      title: 'Dwa piętra zgłaszają „Wi-Fi padło” — pętla STP TCN na niezarządzalnym biurkowym switchu (NIE usterka Wi-Fi)',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Piętra 2 i 3 eskalują awarię P1: „Wi-Fi całkowicie padło — kręci się kółko, brak bramy, rozmowy Teams się urywają”. NOC natychmiast obwinia kontroler bezprzewodowy C9800.',
        reportedTopology:
          '`IDF-2A (C9300-48P Stack)` -> AP (`Gi1/0/1–10`) + gniazda użytkowników (`Gi1/0/11–48`) -> `CORE`.',
        initialConstraints:
          'NIE restartuj kontrolera C9800 ani nie resetuj AP w budynku — najpierw sprawdź, czy porty przewodowe na tym samym IDF również są dotknięte.'
      },
      stage2Probes: {
        'wifi181-probe-scope': {
          label: 'Porównaj dotknięte AP i klientów przewodowych na wszystkich piętrach na C9800',
          analysis:
            'Wysoki sygnał zawężenia zakresu (+2 min MTTR): awaria ogranicza się do jednego stosu dostępowego (`IDF-2A`) i dotyka **równocześnie ruch przewodowy i bezprzewodowy** — natychmiast oczyszcza to kontroler C9800!'
        },
        'wifi181-probe-stp': {
          label: 'Sprawdź liczniki STP TCN, niestabilność tablicy MAC i obciążenie CPU na `IDF-2A`',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): **NIE usterka Wi-Fi!** Niezarządzalny mini-switch z pętlą wpięty do gniazdka sali konferencyjnej `Gi1/0/22` zalewa sieć ramkami STP TCN i wysyca CPU/płaszczyznę przełączania stosu.'
        },
        'wifi181-probe-wlc-reload': {
          label: 'Zrestartuj kontroler C9800, aby „zresetować tunele CAPWAP dla pięter 2 i 3”',
          analysis:
            'Znaczne poszerzenie awarii (+18 min MTTR): restart sprawnego WLC nigdy nie usunie pętli L2 na stosie dostępowym.'
        }
      },
      stage3Hypotheses: {
        'wifi181-hyp-1': {
          label: 'NIE usterka Wi-Fi: pętla L2 w warstwie dostępu na `IDF-2A Gi1/0/22` (brak BPDU Guard) generuje tysiące STP TCN, czyszcząc tablice MAC i wysycając CPU zarówno dla portów przewodowych, jak i portów AP.',
          feedback:
            'Potwierdzone: `show spanning-tree detail` jednoznacznie wskazuje na `Gi1/0/22`, a sprawne piętra wykluczają winę C9800.'
        },
        'wifi181-hyp-2': {
          label: 'Zdarzenia radarowe DFS 5 GHz jednocześnie rozłączyły wszystkie AP na piętrach 2 i 3.',
          feedback:
            'Obalone: radar DFS nigdy nie psuje przewodowych telefonów VoIP ani nie generuje 4 820 STP TCN na `Gi1/0/22`.'
        },
        'wifi181-hyp-3': {
          label: 'Serwer DHCP wyczerpał dzierżawy w całym kampusie.',
          feedback:
            'Obalone: Piętro 1 działa bez zakłóceń, a flapowanie adresów MAC prowadzi ściśle do `Gi1/0/22`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi181-act-safe': {
            label: 'Potwierdź, że `Gi1/0/22` to gniazdko dostępowe w sali konferencyjnej (nie uplink/AP), natychmiast wykonaj `shutdown` na `Gi1/0/22`, zweryfikuj zatrzymanie licznika STP TCN i spadek CPU, wyślij obsługę techniczną po zapętlony switch, następnie wdróż standard **BPDU Guard + Storm Control** na portach użytkowników.',
            feedback:
              'Precyzyjna izolacja: zatrzymuje pętlę L2 w kilka sekund bez wpływu na sprawne piętra.'
          },
          'wifi181-act-stp-off': {
            label: 'Wyłącz Spanning Tree (`no spanning-tree vlan 210`) na `IDF-2A`.',
            feedback:
              'Zamienia tłumioną burzę TCN w niekontrolowaną burzę rozgłoszeniową, która położy cały rdzeń sieci!'
          },
          'wifi181-act-ap-reset': {
            label: 'Zrestartuj PoE na wszystkich portach AP (`Gi1/0/1–10`), zostawiając `Gi1/0/22` włączony.',
            feedback:
              'Pozostawia zapętlone gniazdko aktywne, nadal paraliżując przełącznik!'
          }
        },
        preconditions: [
          'Zweryfikuj opis / sąsiada CDP / LLDP, aby upewnić się, że `Gi1/0/22` NIE jest uplinkiem dystrybucyjnym ani krytycznym serwerem.',
          'Sprawdź tożsamość root bridge w `show spanning-tree vlan 210` przed późniejszym przywracaniem portów.'
        ],
        riskWarning:
          'Nigdy nie wyłączaj portu pełniącego rolę aktywnego root port lub uplinku EtherChannel — zawsze najpierw sprawdź `show cdp neighbors` / `show interfaces status`.',
        preventionSummary:
          'Wymuszaj `BPDU Guard`, `Root Guard` na portach w dół, `Storm Control` i polityki portów 802.1X/MAB single-host/multi-auth przez szablony portów dostępowych Catalyst Center.'
      }
    }
  );

  // 182
  reg(
    'wifi-sim-fw-nat-pool-exhaust-blame',
    {
      title: '«Збої Wi-Fi» в години пік виявляються вичерпанням портів PAT на firewall (НЕ проблема Wi-Fi)',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щодня в будні з 09:00 до 10:30 близько 600 бездротових користувачів HQ повідомляють: «Wi-Fi випадково відвалюється — повний сигнал, вебсторінки висять, Slack падає, а за 30 секунд усе знову працює». Helpdesk звинувачує перевантаження AP.',
        reportedTopology:
          '`Corporate Wi-Fi (VLAN 220, 10.242.20.0/22)` -> `HQ-CORE` -> `Perimeter FW (Single Egress PAT IP: 203.0.113.10)` -> `Internet/SaaS`.',
        initialConstraints:
          'Уникайте ризикованих змін потужності/каналів RF у ранковий пік; перевірте, чи падають внутрішні корпоративні додатки разом із хмарними SaaS.'
      },
      stage2Probes: {
        'wifi182-probe-wlc': {
          label: 'Перевірити відтік клієнтів на WLC, утилізацію ефіру та різницю симптомів internal vs SaaS',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): повний сигнал RF, нуль розʼєднань, здоровий ефір І безперебійна робота внутрішнього трафіку RFC1918 чітко виключають Wi-Fi та вказують на вихід в Інтернет/проксі/NAT.'
        },
        'wifi182-probe-fw': {
          label: 'Перевірити кількість трансляцій PAT на периметральному firewall та логи вичерпання портів',
          analysis:
            'Першопричину доведено (+2 хв MTTR): **НЕ збій Wi-Fi!** Сучасні браузери, відкриваючи паралельні HTTP/2, QUIC (`UDP 443`) і вкладки телеметрії SaaS, споживають >100 ефемерних портів на користувача й заповнюють одну публічну IPv4-адресу PAT під час ранкового піку логінів.'
        },
        'wifi182-probe-txpwr': {
          label: 'Підвищити TX-потужність усіх AP 5 GHz до максимуму та скоротити idle timeout клієнта до 60 с',
          analysis:
            'Шкідливе відволікання (+12 хв MTTR): зміна радіотаймерів Wi-Fi ніколи не додає жодного ефемерного порту TCP/UDP на периметральному firewall.'
        }
      },
      stage3Hypotheses: {
        'wifi182-hyp-1': {
          label: 'НЕ збій Wi-Fi: корпоративний Wi-Fi VLAN відображається на одну вихідну IPv4-адресу PAT (`203.0.113.10`), вичерпуючи ефемерні порти в ранковий пік SaaS і блокуючи нові вихідні зʼєднання.',
          feedback:
            'Підтверджено: `show xlate count` (100%) на firewall та `%FTD-3-202010` пояснюють, чому зависає Інтернет, поки внутрішні сервіси RFC1918 працюють.'
        },
        'wifi182-hyp-2': {
          label: 'Утилізація каналів 5 GHz на AP досягла 100% через 600 клієнтів.',
          feedback:
            'Спростовано: виміряна утилізація ефіру трималася на рівні 18–31% без жодних розривів асоціації.'
        },
        'wifi182-hyp-3': {
          label: 'DHCP-сервер вичерпав приватні адреси в `10.242.20.0/22`.',
          feedback:
            'Спростовано: підмережа `/22` вміщує ~1 020 хостів (активних 602), і клієнти вже мали дійсні оренди з доступом до внутрішніх ресурсів.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi182-act-safe': {
            label: 'Розширити вихідний пул NAT/PAT для Wi-Fi за рахунок публічних IPv4-адрес, маршрутизованих ISP (наприклад, блок `/29` або `/28` із підтвердженим зворотним маршрутом), обережно переглянути таймери застарілих `UDP/TCP` і додати алерт при `70%` утилізації PAT.',
            feedback:
              'Правильне масштабоване виправлення: миттєво збільшує запас ефемерних портів без жодного збою Wi-Fi.'
          },
          'wifi182-act-kill-quic': {
            label: 'Періодично блокувати весь вихідний трафік `TCP 443`, щоб змусити браузери зменшити навантаження.',
            feedback:
              'Власноруч створений збій Інтернету, що блокує продуктивність користувачів.'
          },
          'wifi182-act-wifi-reboot': {
            label: 'Щодня о 09:30 виконувати почергове перезавантаження всіх AP на поверхах.',
            feedback:
              'Лише тимчасово відключає користувачів перед тим, як вони знову вдарять у ту саму єдину IP-адресу PAT!'
          }
        },
        preconditions: [
          'Підтвердьте, що ISP коректно маршрутизує/анонсує додатковий блок публічних IPv4 (`203.0.113.16/29` у лабораторному прикладі) до периметрального firewall.',
          'Перевірте білі списки партнерів/SaaS, якщо зовнішні сервіси дозволяють лише `203.0.113.10` (за потреби збережіть закріплений виняток!).'
        ],
        riskWarning:
          'Необережна зміна активних правил пулу NAT може короткочасно скинути чинні сесії — спершу перевірте залежності від allowlist партнерів.',
        preventionSummary:
          'Розраховуйте розмір пулів NAT/PAT із запасом під сучасну щільність портів SaaS/HTTP3/QUIC (щотижня відстежуйте пікову утилізацію xlate) та оцініть IPv6 dual-stack offload там, де це підтримують ISP і сервіси.'
      }
    },
    {
      title: 'Szczytowe „rozłączenia Wi-Fi” wynikają z wyczerpania portów PAT na zaporze (NIE usterka Wi-Fi)',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Każdego dnia roboczego między 09:00 a 10:30 ok. 600 bezprzewodowych użytkowników HQ zgłasza: „Wi-Fi losowo rozłącza — pełny zasięg, strony wiszą, Slack się urywa, a po 30 sekundach wraca”. Helpdesk obwinia przeciążenie AP.',
        reportedTopology:
          '`Corporate Wi-Fi (VLAN 220, 10.242.20.0/22)` -> `HQ-CORE` -> `Perimeter FW (Single Egress PAT IP: 203.0.113.10)` -> `Internet/SaaS`.',
        initialConstraints:
          'Unikaj ryzykownych zmian mocy/kanałów RF w porannym szczycie; zweryfikuj, czy aplikacje wewnętrzne również przerywają wraz z usługami SaaS.'
      },
      stage2Probes: {
        'wifi182-probe-wlc': {
          label: 'Sprawdź rotację klientów WLC, zajętość pasma oraz porównanie objawów internal vs SaaS',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): pełny sygnał RF, zero deautentykacji, zdrowe wykorzystanie pasma ORAZ działający ruch wewnętrzny RFC1918 jednoznacznie wykluczają Wi-Fi i wskazują na wyjście internetowe/proxy/NAT.'
        },
        'wifi182-probe-fw': {
          label: 'Sprawdź liczbę translacji PAT na zaporze brzegowej i logi wyczerpania portów',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): **NIE usterka Wi-Fi!** Nowoczesne przeglądarki otwierające równoległe połączenia HTTP/2, QUIC (`UDP 443`) i karty SaaS zużywają >100 portów efemerycznych na użytkownika, wysycając pojedynczy publiczny adres PAT w porannym szczycie.'
        },
        'wifi182-probe-txpwr': {
          label: 'Podnieś moc TX wszystkich AP 5 GHz do maksimum i skróć client idle timeout do 60 s',
          analysis:
            'Szkodliwa dywersja (+12 min MTTR): zmiana timerów radiowych Wi-Fi nigdy nie doda ani jednego portu efemerycznego TCP/UDP na zaporze brzegowej.'
        }
      },
      stage3Hypotheses: {
        'wifi182-hyp-1': {
          label: 'NIE usterka Wi-Fi: firmowy VLAN Wi-Fi jest mapowany do jednego wyjściowego adresu IPv4 PAT (`203.0.113.10`), co w porannym szczycie SaaS wyczerpuje porty efemeryczne i odrzuca nowe połączenia wychodzące.',
          feedback:
            'Potwierdzone: `show xlate count` (100%) na zaporze i `%FTD-3-202010` tłumaczą, dlaczego Internet zacina się przy sprawnych aplikacjach wewnętrznych RFC1918.'
        },
        'wifi182-hyp-2': {
          label: 'Zajętość kanałów 5 GHz osiągnęła 100% przy 600 klientach.',
          feedback:
            'Obalone: zmierzone wykorzystanie pasma wynosiło 18–31% przy zerowej liczbie rozłączeń.'
        },
        'wifi182-hyp-3': {
          label: 'Serwer DHCP wyczerpał prywatne adresy w `10.242.20.0/22`.',
          feedback:
            'Obalone: podsieć `/22` mieści ~1 020 hostów (602 aktywne), a klienci mieli ważne dzierżawy i łączność z zasobami wewnętrznymi.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi182-act-safe': {
            label: 'Rozszerz wyjściową pulę NAT/PAT dla Wi-Fi o publiczne adresy IPv4 trasowane przez ISP (np. blok `/29` lub `/28` z potwierdzoną trasą powrotną), ostrożnie przejrzyj czasy wygasania `UDP/TCP` i ustaw alert przy `70%` zajętości PAT.',
            feedback:
              'Właściwa, skalowalna naprawa: natychmiast zwiększa pulę portów efemerycznych bez zakłócania Wi-Fi.'
          },
          'wifi182-act-kill-quic': {
            label: 'Okresowo odrzucaj cały ruch wychodzący `TCP 443`, aby ograniczyć obciążenie przeglądarek.',
            feedback:
              'Samodzielnie wywołana awaria Internetu paraliżująca pracę użytkowników.'
          },
          'wifi182-act-wifi-reboot': {
            label: 'Codziennie o 09:30 wykonuj kaskadowy restart wszystkich AP na piętrach.',
            feedback:
              'Tylko chwilowo rozłącza użytkowników, zanim ponownie uderzą w ten sam pojedynczy adres PAT!'
          }
        },
        preconditions: [
          'Potwierdź, że ISP trasuje/rozgłasza dodatkowy publiczny blok IPv4 (`203.0.113.16/29` w przykładzie laboratoryjnym) do zapory brzegowej.',
          'Sprawdź listy dopuszczonych IP u partnerów/banków/SaaS, jeśli wymagają wyłącznie `203.0.113.10` (utrzymaj przypięty wyjątek, jeśli to konieczne!).'
        ],
        riskWarning:
          'Nieostrożna modyfikacja aktywnych reguł puli NAT może chwilowo zresetować istniejące sesje — przed zmianą zweryfikuj zależności od allowlist partnerów.',
        preventionSummary:
          'Dimensionuj pule NAT/PAT pod kątem gęstości portów nowoczesnych aplikacji SaaS/HTTP3/QUIC (monitoruj cotygodniowe szczyty xlate) i rozważ offload IPv6 dual-stack tam, gdzie wspiera go ISP.'
      }
    }
  );

  // 183
  reg(
    'wifi-sim-app-tls-mtu-drop-blame',
    {
      title: 'Зависання TLS-рукостискання ERP у філії — чорна діра IPsec Tunnel MSS/PMTUD (НЕ проблема Wi-Fi)',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Wi-Fi-користувачі філії `ES-BR02` повідомляють, що внутрішня хмарна ERP (`198.51.100.40:443`) зависає на `TLS handshake` / `ERR_CONNECTION_RESET` одразу після введення облікових даних. Малі 32-байтні ICMP ping проходять за `12 ms`! Helpdesk звинувачує «Wi-Fi у відкиданні великих кадрів».',
        reportedTopology:
          '`ES-BR02 FlexConnect AP` -> `Branch VLAN 50` -> `Branch Router (Tunnel10 IPsec, MTU 1400)` -> `DC Hub` -> `ERP (198.51.100.40)`.',
        initialConstraints:
          'Перевірте паритет із дротовим підключенням у Branch VLAN 50, перш ніж змінювати будь-які налаштування AP або CAPWAP MTU на C9800.'
      },
      stage2Probes: {
        'wifi183-probe-parity': {
          label: 'Перевірити стан радіо Wi-Fi ТА протестувати той самий HTTPS-потік ERP із дротового ноутбука в Branch VLAN 50',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): відтворення точно такого ж зависання TLS на **дротовому** порті у `VLAN 50` миттєво знімає підозру з рівня Wi-Fi RF/AP!'
        },
        'wifi183-probe-mtu': {
          label: 'Протестувати DF-bit Path MTU через `Tunnel10` і перевірити `adjust-mss` / ACL для ICMP Type 3 Code 4',
          analysis:
            'Першопричину доведено (+2 хв MTTR): **НЕ збій Wi-Fi!** Великі пакети сертифікатів TLS із `DF=1` впираються в 1400-байтний IPsec-тунель і безшумно зникають, оскільки не дозволені ні `TCP MSS clamping`, ні зворотний звʼязок `ICMP Type 3 Code 4`.'
        },
        'wifi183-probe-capwap': {
          label: 'Зменшити глобальний CAPWAP AP join MTU на C9800 до 1200 байт',
          analysis:
            'Неефективно й ризиковано (+11 хв MTTR): зміна керуючого MTU CAPWAP ніколи не виправляє чорну діру PMTUD на нижчому IPsec-тунелі для користувацького трафіку.'
        }
      },
      stage3Hypotheses: {
        'wifi183-hyp-1': {
          label: 'НЕ збій Wi-Fi: `Tunnel10` має IPsec MTU `1400` байт без `ip tcp adjust-mss`, а транзитний ACL блокує `ICMP Type 3 Code 4`, безшумно відкидаючи великі пакети `DF=1` під час TLS handshake.',
          feedback:
            'Підтверджено: дротовий паритет і тест DF-bit ping (`1472` не проходить, `1372` проходить) точно локалізують чорну діру IPsec PMTUD.'
        },
        'wifi183-hyp-2': {
          label: 'Бездротовий 802.11ax MU-MIMO пошкоджує кадри сертифікатів TLS.',
          feedback:
            'Спростовано: дротовий ноутбук у тому ж VLAN 50 відтворив ідентичний таймаут TLS.'
        },
        'wifi183-hyp-3': {
          label: 'DNS-запис ERP-сервера вказує на недоступну IPv6-адресу.',
          feedback:
            'Спростовано: малі ICMP ping і початковий TCP SYN успішно проходили напряму на `198.51.100.40`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi183-act-safe': {
            label: 'Налаштувати **`ip tcp adjust-mss 1360`** (обчислюється як ефективний MTU тунелю `1400` мінус `40` байт заголовків IP/TCP; перевірте менше значення при подвійній інкапсуляції!) на `Tunnel10` ТА дозволити **`ICMP Type 3 Code 4`** (`fragmentation-needed`, а також ICMPv6 `packet-too-big` для dual-stack) у транзитних ACL.',
            feedback:
              'Правильне подвійне виправлення: коректно обмежує розмір TCP-рукостискання для TLS і відновлює стандартний механізм PMTUD для всіх протоколів.'
          },
          'wifi183-act-icmp-all': {
            label: 'Залишити `adjust-mss` вимкненим і дозволити `ip any any` на firewall філії.',
            feedback:
              'Невиправдано порушує принцип найменших привілеїв безпеки та ризикує зайвою фрагментацією пакетів.'
          },
          'wifi183-act-tx': {
            label: 'Замінити апаратну модель FlexConnect AP у філії.',
            feedback:
              'Дротові клієнти все одно зазнають того ж збою; апаратне забезпечення AP ні при чому.'
          }
        },
        preconditions: [
          'Виміряйте фактичний найгірший path MTU через ISP + накладні витрати IPsec/NAT-T перед вибором точного значення `adjust-mss` (1360 розраховано для 1400 MTU IPv4 без додаткових опцій).',
          'Узгодьте аналогічну політику MSS на вузлі тунелю DC Hub, якщо можливий асиметричний трафік.'
        ],
        riskWarning:
          'Ніколи не знижуйте `adjust-mss` глобально на інтерфейсах ядра без потреби — застосовуйте виключно на обмежених межах тунелів.',
        preventionSummary:
          'Стандартизуйте розрахунок `ip mtu` + `ip tcp adjust-mss` і явний дозвіл `ICMP packet-too-big` у кожному шаблоні налаштування IPsec/SD-WAN для філій.'
      }
    },
    {
      title: 'Przekroczenie czasu TLS ERP w oddziale — czarna dziura IPsec Tunnel MSS/PMTUD (NIE usterka Wi-Fi)',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Użytkownicy Wi-Fi w oddziale `ES-BR02` zgłaszają, że wewnętrzna chmurowa ERP (`198.51.100.40:443`) zawiesza się na `TLS handshake` / `ERR_CONNECTION_RESET` tuż po wpisaniu poświadczeń. Małe 32-bajtowe pingi ICMP przechodzą w `12 ms`! Helpdesk obwinia „Wi-Fi o gubienie dużych ramek”.',
        reportedTopology:
          '`ES-BR02 FlexConnect AP` -> `Branch VLAN 50` -> `Branch Router (Tunnel10 IPsec, MTU 1400)` -> `DC Hub` -> `ERP (198.51.100.40)`.',
        initialConstraints:
          'Zweryfikuj parytet przewodowy w Branch VLAN 50 przed wprowadzeniem jakichkolwiek zmian w ustawieniach AP lub CAPWAP MTU na C9800.'
      },
      stage2Probes: {
        'wifi183-probe-parity': {
          label: 'Sprawdź stan radia Wi-Fi ORAZ przetestuj ten sam przepływ HTTPS ERP z przewodowego laptopa w Branch VLAN 50',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): odtworzenie dokładnie tego samego zawieszenia TLS na **przewodowym** porcie w `VLAN 50` natychmiast wyklucza warstwę Wi-Fi RF/AP!'
        },
        'wifi183-probe-mtu': {
          label: 'Przetestuj DF-bit Path MTU przez `Tunnel10` i sprawdź `adjust-mss` / ACL dla ICMP Type 3 Code 4',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): **NIE usterka Wi-Fi!** Duże pakiety certyfikatów TLS z `DF=1` uderzają w 1400-bajtowy tunel IPsec i po cichu znikają, ponieważ nie jest dozwolone ani `TCP MSS clamping`, ani sygnalizacja `ICMP Type 3 Code 4`.'
        },
        'wifi183-probe-capwap': {
          label: 'Zmniejsz globalne CAPWAP AP join MTU na C9800 do 1200 bajtów',
          analysis:
            'Nieskuteczne i ryzykowne (+11 min MTTR): zmiana MTU sterowania CAPWAP nigdy nie naprawia czarnej dziury PMTUD w niższym tunelu IPsec dla ruchu użytkowników.'
        }
      },
      stage3Hypotheses: {
        'wifi183-hyp-1': {
          label: 'NIE usterka Wi-Fi: `Tunnel10` ma IPsec MTU `1400` bajtów bez `ip tcp adjust-mss`, a tranzytowa lista ACL blokuje `ICMP Type 3 Code 4`, po cichu odrzucając duże pakiety `DF=1` podczas TLS handshake.',
          feedback:
            'Potwierdzone: parytet przewodowy i test DF-bit ping (`1472` nie przechodzi, `1372` przechodzi) precyzyjnie wskazują czarną dziurę IPsec PMTUD.'
        },
        'wifi183-hyp-2': {
          label: 'Bezprzewodowe 802.11ax MU-MIMO uszkadza ramki certyfikatów TLS.',
          feedback:
            'Obalone: przewodowy laptop w tym samym VLAN 50 doświadczył identycznego przekroczenia czasu TLS.'
        },
        'wifi183-hyp-3': {
          label: 'Rekord DNS serwera ERP wskazuje na nieosiągalny adres IPv6.',
          feedback:
            'Obalone: małe pingi ICMP oraz początkowy TCP SYN docierały bezpośrednio do `198.51.100.40`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi183-act-safe': {
            label: 'Skonfiguruj **`ip tcp adjust-mss 1360`** (wyliczane jako efektywne MTU tunelu `1400` minus `40` bajtów nagłówków IP/TCP; zweryfikuj niższą wartość przy podwójnej enkapsulacji!) na `Tunnel10` ORAZ zezwól na **`ICMP Type 3 Code 4`** (`fragmentation-needed`, plus ICMPv6 `packet-too-big` dla dual-stack) na listach tranzytowych ACL.',
            feedback:
              'Właściwa podwójna naprawa: czysto dopasowuje rozmiar uzgadniania TCP dla TLS i przywraca zgodne ze standardem PMTUD dla wszystkich protokołów.'
          },
          'wifi183-act-icmp-all': {
            label: 'Pozostaw `adjust-mss` wyłączone i zezwól na `ip any any` na zaporze oddziału.',
            feedback:
              'Niepotrzebnie łamie zasadę najmniejszych uprawnień i naraża ruch na narzut fragmentacji pakietów.'
          },
          'wifi183-act-tx': {
            label: 'Wymień model sprzętowy FlexConnect AP w oddziale.',
            feedback:
              'Klienci przewodowi nadal zawodzą identycznie; sprzęt AP jest niewinny.'
          }
        },
        preconditions: [
          'Zmierz rzeczywiste najgorsze path MTU przez ISP + narzut IPsec/NAT-T przed doborem dokładnej wartości `adjust-mss` (1360 zakłada 1400 MTU IPv4 bez dodatkowych opcji).',
          'Uzgodnij spójną politykę MSS na ruterze DC Hub, jeśli możliwy jest ruch asymetryczny.'
        ],
        riskWarning:
          'Nigdy nie obniżaj `adjust-mss` globalnie na interfejsach rdzenia bez potrzeby — stosuj wyłącznie na granicach ograniczonych tuneli.',
        preventionSummary:
          'Standaryzuj wyliczanie `ip mtu` + `ip tcp adjust-mss` oraz jawne zezwolenie na `ICMP packet-too-big` w każdym szablonie wdrożeniowym IPsec/SD-WAN dla oddziałów.'
      }
    }
  );

  // 184
  reg(
    'wifi-sim-poe-derate-radio-disable',
    {
      title: 'AP Catalyst 9136 вимикають 6 GHz і деградують до 2x2 — дефіцит бюджету PoE / LLDP на комутаторі',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щойно розгорнуті `Catalyst 9136I` AP в аудиторії коректно підʼєднуються до C9800, однак їхні радіомодулі `6 GHz` залишаються вимкненими (`Oper Down`), а `5 GHz` знижується з просторових потоків `4x4` до `2x2` (USB вимкнено).',
        reportedTopology:
          '`AUD-SW01 (Catalyst 9300-48P, single 715W PSU)` -> `Gi1/0/1–24` (мікс IP-телефонів, камер і 8x `C9136I` AP).',
        initialConstraints:
          'НІКОЛИ не форсуйте наосліп `power inline static max` на перепідписаному PSU комутатора — є ризик вимкнення живлених портів або перевантаження PSU!'
      },
      stage2Probes: {
        'wifi184-probe-ap': {
          label: 'Перевірити рівень живлення AP, стан MIMO та статус радіо на C9800',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): AP свідомо знижують режим радіо для самозахисту, оскільки отримують лише узгодження `802.3at` (або нижче) замість повного `802.3bt/UPOE`!'
        },
        'wifi184-probe-sw': {
          label: 'Перевірити статус LLDP на комутаторі, виділення PoE на порті та загальний бюджет PSU шасі',
          analysis:
            'Подвійну першопричину доведено (+2 хв MTTR): і відсутнє **узгодження LLDP**, і замалий **`PoE+` (802.3at) комутатор / бюджет одного PSU** заважають AP `C9136I` вийти на повний трьохдіапазонний режим `4x4`!'
        },
        'wifi184-probe-staticmax': {
          label: 'Виконати `power inline static max` на всіх 48 портах комутатора, щоб «розблокувати повну потужність»',
          analysis:
            'Операційний збій (+14 хв MTTR): статичні команди max не здатні вигадати потужність понад апаратний клас порту (`30W` макс. на `9300-48P`) або бюджет єдиного PSU `715W`!'
        }
      },
      stage3Hypotheses: {
        'wifi184-hyp-1': {
          label: 'AP `C9136I` обмежують `6 GHz` і `5 GHz`, оскільки `AUD-SW01` є лише комутатором `PoE+ (802.3at, 30W)` з одним PSU (залишилось `19W`) і вимкненим глобальним LLDP — він не може узгодити або видати `802.3bt/UPOE`.',
          feedback:
            'Підтверджено: і `show ap config general`, і `show power inline` / `show env power` вказують на апаратний дефіцит живлення.'
        },
        'wifi184-hyp-2': {
          label: 'Регіональне обмеження коду країни забороняє канали 6 GHz всередині аудиторій.',
          feedback:
            'Спростовано: AP явно логує `Disabled (Insufficient Power)`, а не регуляторне обмеження.'
        },
        'wifi184-hyp-3': {
          label: 'На C9800 спливла ліцензія для радіомодулів 6 GHz.',
          feedback:
            'Спростовано: ліцензії DNA Advantage/Essentials активні; обмеження радіо наклало саме узгодження живлення AP.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi184-act-safe': {
            label: 'Перенести 8x `C9136I` AP на комутатор із підтримкою **`802.3bt / UPOE`** (наприклад, `C9300-48U` / `C9300X` із двома резервованими PSU, розрахованими на піковий PoE + запас N+1, або сертифіковані midspan-інжектори `802.3bt`), увімкнути **`lldp run`** та переконатися, що AP узгодили повний режим живлення (`6 GHz` UP, `4x4` відновлено).',
            feedback:
              'Правильне апаратно обґрунтоване виправлення: безпечно забезпечує реальний бюджет `802.3bt` із резервуванням PSU N+1.'
          },
          'wifi184-act-force-at': {
            label: 'Уручну перевизначити профіль живлення AP на WLC, вказавши наявність `Power Injector`, поки AP залишається в порті `30W`.',
            feedback:
              'Змушує AP споживати понад ліміт `802.3at`, що викликає цикли вимкнення порту комутатора за перевантаженням струму!'
          },
          'wifi184-act-swap-cat5': {
            label: 'Замінити патч-корди Cat6A на коротші Cat6 у тому самому комутаторі `PoE+`.',
            feedback:
              'Не додає ні апаратної підтримки `802.3bt`, ні потужності PSU!'
          }
        },
        preconditions: [
          'Звірте точну таблицю живлення в datasheet `C9136I` для цільового режиму радіо/USB (точна потужність залежить від SKU AP і версії IOS-XE).',
          'Розрахуйте сумарне споживання PoE комутатора для ВСІХ телефонів, камер і AP із урахуванням резервування PSU (тест відмови `N+1`!).'
        ],
        riskWarning:
          'Ніколи не повідомляйте AP, що її живить потужний інжектор, якщо вона підключена до порту `30W` PoE+ — захист від перевантаження спричинить флапи або пошкодить стан живлення.',
        preventionSummary:
          'Запровадьте обовʼязковий аудит специфікації PoE/mGig (клас портів комутатора + бюджет PSU N+1 + увімкнений LLDP) перед закупівлею та доставкою будь-яких оновлень AP Wi-Fi 6E/7.'
      }
    },
    {
      title: 'AP Catalyst 9136 wyłączają 6 GHz i degradują do 2x2 — deficyt budżetu PoE / LLDP na przełączniku',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nowo wdrożone AP `Catalyst 9136I` w audytorium poprawnie rejestrują się w C9800, ale ich radia `6 GHz` pozostają wyłączone (`Oper Down`), a `5 GHz` spada ze strumieni przestrzennych `4x4` do `2x2` (USB wyłączone).',
        reportedTopology:
          '`AUD-SW01 (Catalyst 9300-48P, single 715W PSU)` -> `Gi1/0/1–24` (mieszanka telefonów IP, kamer i 8x `C9136I` AP).',
        initialConstraints:
          'NIGDY nie wymuszaj na ślepo `power inline static max` na przesubskrybowanym PSU przełącznika — grozi to wyłączeniem zasilanych portów lub przeciążeniem PSU!'
      },
      stage2Probes: {
        'wifi184-probe-ap': {
          label: 'Sprawdź poziom zasilania AP, stan MIMO i status radia na C9800',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): AP celowo ograniczają tryb radiowy dla ochrony, ponieważ otrzymują jedynie negocjację `802.3at` (lub niższą) zamiast pełnego `802.3bt/UPOE`!'
        },
        'wifi184-probe-sw': {
          label: 'Sprawdź status LLDP na przełączniku, przydział PoE na porcie oraz całkowity budżet PSU obudowy',
          analysis:
            'Podwójna przyczyna główna udowodniona (+2 min MTTR): zarówno brak **negocjacji LLDP**, jak i niewystarczający **przełącznik `PoE+` (802.3at) / budżet pojedynczego PSU** uniemożliwiają AP `C9136I` wejście w pełny tryb tri-band `4x4`!'
        },
        'wifi184-probe-staticmax': {
          label: 'Uruchom `power inline static max` na wszystkich 48 portach przełącznika, aby „odblokować pełną moc”',
          analysis:
            'Awaria operacyjna (+14 min MTTR): polecenia static max nie wyczarują mocy przekraczającej sprzętową klasę portu (`30W` maks. na `9300-48P`) ani budżet pojedynczego zasilacza `715W`!'
        }
      },
      stage3Hypotheses: {
        'wifi184-hyp-1': {
          label: 'AP `C9136I` ograniczają `6 GHz` i `5 GHz`, ponieważ `AUD-SW01` jest tylko przełącznikiem `PoE+ (802.3at, 30W)` z pojedynczym zasilaczem (`19W` wolne) i wyłączonym globalnie LLDP — nie potrafi wynegocjować/dostarczyć `802.3bt/UPOE`.',
          feedback:
            'Potwierdzone: zarówno `show ap config general`, jak i `show power inline` / `show env power` wskazują na sprzętowy deficyt zasilania.'
        },
        'wifi184-hyp-2': {
          label: 'Restrykcja kodu kraju zabrania używania kanałów 6 GHz w audytoriach.',
          feedback:
            'Obalone: AP wyraźnie loguje `Disabled (Insufficient Power)`, a nie ograniczenie regulacyjne.'
        },
        'wifi184-hyp-3': {
          label: 'Wygasła licencja C9800 na radia 6 GHz.',
          feedback:
            'Obalone: licencje DNA Advantage/Essentials są aktywne; ograniczenie radia narzuciła negocjacja zasilania AP.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi184-act-safe': {
            label: 'Przenieś 8x `C9136I` AP na przełącznik z obsługą **`802.3bt / UPOE`** (np. `C9300-48U` / `C9300X` z dwoma redundantnymi zasilaczami dobranymi do szczytowego PoE + zapas N+1, lub zatwierdzone iniektory midspan `802.3bt`), włącz **`lldp run`** i potwierdź wynegocjowanie pełnego trybu zasilania (`6 GHz` UP, `4x4` przywrócone).',
            feedback:
              'Właściwa, sprzętowo ugruntowana naprawa: bezpiecznie zapewnia realny budżet `802.3bt` z odpornością PSU N+1.'
          },
          'wifi184-act-force-at': {
            label: 'Ręcznie nadpisz profil zasilania AP na WLC jako `Power Injector`, gdy AP nadal jest podłączony do portu `30W`.',
            feedback:
              'Zmusza AP do poboru powyżej limitu `802.3at`, wywołując pętle wyłączania portu przez zabezpieczenie nadprądowe!'
          },
          'wifi184-act-swap-cat5': {
            label: 'Wymień patchcordy Cat6A na krótsze Cat6 w tym samym przełączniku `PoE+`.',
            feedback:
              'Nie dodaje ani obsługi sprzętowej `802.3bt`, ani mocy zasilacza!'
          }
        },
        preconditions: [
          'Sprawdź dokładną tabelę zasilania w datasheet `C9136I` dla docelowego trybu radia/USB (dokładna moc zależy od SKU AP i wersji IOS-XE).',
          'Oblicz łączny pobór PoE na przełączniku dla WSZYSTKICH telefonów, kamer i AP z uwzględnieniem redundancji PSU (test awarii `N+1`!).'
        ],
        riskWarning:
          'Nigdy nie wskazuj AP, że jest zasilany mocnym iniektorem, gdy jest podłączony do portu `30W` PoE+ — zabezpieczenie nadprądowe wywoła klapowanie lub uszkodzi stan zasilania.',
        preventionSummary:
          'Wprowadź obowiązkowy audyt BoM PoE/mGig (klasa portów przełącznika + budżet PSU N+1 + włączone LLDP) przed wysyłką jakichkolwiek aktualizacji AP Wi-Fi 6E/7.'
      }
    }
  );

  // 185
  reg(
    'wifi-sim-mcast-airtime-storm',
    {
      title: 'Відеодзвінки в переговорній зависають при 78% зайнятості ефіру — шторм mDNS/SSDP multicast на низькій обовʼязковій швидкості',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Конференц-зал керівництва (`50` місць) страждає від роботизованого звуку Teams і сильного джитера. Навіть коли стрімлять лише 3 ноутбуки, утилізація каналу `5 GHz` тримається близько `78%`.',
        reportedTopology:
          '`HQ-CONF-AP01/02` (C9130AXI) у спільному плоскому корпоративному **`VLAN 200` (`/21`, `~2,000` користувачів на 4 поверхах)** із multicast `mDNS` / `SSDP` та обовʼязковою базовою швидкістю `6 Mbps`.',
        initialConstraints:
          'Збережіть роботу виявлення AirPlay/Chromecast у конференц-залі через коректне обмеження області — не вимикайте трансляцію презентацій наосліп!'
      },
      stage2Probes: {
        'wifi185-probe-airtime': {
          label: 'Перевірити утилізацію каналу 5 GHz проти unicast-пропускної здатності та лічильників multicast-пакетів',
          analysis:
            'Високий сигнал RF/airtime (+2 хв MTTR): величезна утилізація каналу (`78%`) за мізерної unicast-пропускної здатності (`4.2 Mbps`) є класичною ознакою **податку ефірного часу від низькошвидкісного multicast/broadcast**.'
        },
        'wifi185-probe-rates': {
          label: 'Перевірити обовʼязкові/підтримувані швидкості даних 5 GHz та політику фільтрації mDNS/broadcast',
          analysis:
            'Першопричину доведено (+2 хв MTTR): плоский домен `/21` заливає Wi-Fi потоком 620 pps mDNS/SSDP, що критично помножується обовʼязковою швидкістю `6 Mbps` і зʼїдає ефір до того, як unicast-відеопакети встигнуть отримати доступ!'
        },
        'wifi185-probe-80mhz': {
          label: 'Розширити канал 5 GHz із `20 MHz` до `80 MHz` для вищої швидкості в переговорній',
          analysis:
            'Контрпродуктивно (+12 хв MTTR): ширші канали погіршують інтерференцію у щільних приміщеннях і ніяк не прискорюють multicast-потоки на базовій швидкості `6 Mbps`.'
        }
      },
      stage3Hypotheses: {
        'wifi185-hyp-1': {
          label: 'Надмірно великий плоский VLAN `/21` заливає Wi-Fi потоком ~620 pps широкомовного трафіку mDNS/SSDP/ARP, а обовʼязкова швидкість `6 Mbps` змушує передавати його ефіром на найповільнішій швидкості — вичерпуючи `78%` ефірного часу.',
          feedback:
            'Підтверджено: низький unicast-трафік + 78% TX util + 620 pps multicast + обовʼязкова швидкість `6 Mbps` доводять податок ефірного часу.'
        },
        'wifi185-hyp-2': {
          label: 'AP переговорної потребують оновлення до PoE++, щоб обслужити 14 клієнтів.',
          feedback:
            'Спростовано: радіомодулі повністю активні й передають кадри; ефір краде низькошвидкісний broadcast/multicast.'
        },
        'wifi185-hyp-3': {
          label: 'Хмарний ретранслятор Teams обмежує смугу виключно всередині конференц-залів.',
          feedback:
            'Спростовано: локальна RF-утилізація каналу зафіксована на 78% TX ще до того, як пакети залишають AP.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi185-act-safe': {
            label: 'Увімкнути **mDNS Service Routing / Gateway** (із політикою по кімнаті/локації для AirPlay/Chromecast), приглушити зайвий broadcast/multicast (`drop` / `ARP-proxy` / фільтрація SSDP у Wi-Fi), сегментувати плоский `/21` на менші VLAN по поверхах/зонах та підвищити мінімальну обовʼязкову швидкість (напр., вимкнути `6/9` лише після підтвердження відсутності застарілих клієнтів і перевірки перекриття стільників!).',
            feedback:
              'Правильна інженерія ефірного часу: різко скорочує широкомовні витрати, зберігаючи локальне виявлення для презентацій.'
          },
          'wifi185-act-drop-all': {
            label: 'Глобально відкинути весь multicast включно з IPv6 ND/RA та презентаційним кастингом без mDNS Gateway.',
            feedback:
              'Ламає адресацію IPv6/SLAAC і повністю вимикає трансляцію екрана в конференц-залі керівництва!'
          },
          'wifi185-act-more-aps': {
            label: 'Додати ще 4 AP у той самий конференц-зал на тому самому VLAN `/21`.',
            feedback:
              'Додає у 4 рази більше службових beacon-кадрів і повторює той самий multicast-шторм `/21`!'
          }
        },
        preconditions: [
          'Проведіть аудит можливостей найстаріших бездротових/IoT-клієнтів перед видаленням швидкостей `6`/`9` Mbps та перевірте покриття на межі стільників AP.',
          'Задокументуйте точні списки сервісів mDNS (AirPlay/Chromecast/принтери) для кожної групи локацій перед блокуванням L2 multicast.'
        ],
        riskWarning:
          'Зміна обовʼязкових швидкостей у робочий час короткочасно змушує клієнтів переасоціюватися; перевірте винятки для IPv6 Neighbor Discovery (`RA/NS/NA`) перед блокуванням multicast.',
        preventionSummary:
          'Обмежуйте розмір підмереж бездротових VLAN (зазвичай `/24`–`/23` на будівлю/поверх), типово впроваджуйте локаційний mDNS Gateway і щороку переглядайте базові швидкості під парк клієнтів.'
      }
    },
    {
      title: 'Wideorozmowy w sali konferencyjnej zacinają się przy 78% zajętości pasma — sztorm mDNS/SSDP multicast na niskiej prędkości obowiązkowej',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Sala konferencyjna zarządu (`50` miejsc) cierpi na robotyczny dźwięk Teams i silny jitter. Nawet gdy transmitują tylko 3 laptopy, wykorzystanie kanału `5 GHz` utrzymuje się w okolicach `78%`.',
        reportedTopology:
          '`HQ-CONF-AP01/02` (C9130AXI) we wspólnym płaskim firmowym **`VLAN 200` (`/21`, `~2,000` użytkowników na 4 piętrach)** z multicastem `mDNS` / `SSDP` oraz obowiązkową prędkością bazową `6 Mbps`.',
        initialConstraints:
          'Zachowaj działanie wykrywania AirPlay/Chromecast w sali przez odpowiednie zawężenie zasięgu — nie blokuj rzutowania obrazu na ślepo!'
      },
      stage2Probes: {
        'wifi185-probe-airtime': {
          label: 'Sprawdź zajętość kanału 5 GHz względem przepustowości unicast oraz liczników pakietów multicast',
          analysis:
            'Wysoki sygnał RF/airtime (+2 min MTTR): ogromna zajętość kanału (`78%`) przy śladowej przepustowości unicast (`4.2 Mbps`) to książkowy objaw **podatku czasu antenowego od niskoprędkościowego multicast/broadcast**.'
        },
        'wifi185-probe-rates': {
          label: 'Sprawdź obowiązkowe/obsługiwane prędkości transmisji 5 GHz i politykę filtrowania mDNS/broadcast',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): płaska domena `/21` zalewa Wi-Fi strumieniem 620 pps mDNS/SSDP, potęgowanym przez obowiązkową prędkość `6 Mbps`, która pożera pasmo, zanim pakiety wideo unicast zdążą zawalczyć o dostęp!'
        },
        'wifi185-probe-80mhz': {
          label: 'Poszerz kanał 5 GHz z `20 MHz` do `80 MHz`, aby przyspieszyć salę konferencyjną',
          analysis:
            'Przeciwskuteczne (+12 min MTTR): szersze kanały nasilają zakłócenia w gęstych salach i nigdy nie przyspieszają multicastu nadawanego z bazową prędkością `6 Mbps`.'
        }
      },
      stage3Hypotheses: {
        'wifi185-hyp-1': {
          label: 'Przewymiarowany płaski VLAN `/21` zalewa Wi-Fi ~620 pps ruchu mDNS/SSDP/ARP, a obowiązkowa prędkość `6 Mbps` zmusza do nadawania wszystkiego z najniższą szybkością — wyczerpując `78%` czasu antenowego.',
          feedback:
            'Potwierdzone: niski unicast + 78% TX util + 620 pps multicast + prędkość obowiązkowa `6 Mbps` dowodzą podatku czasu antenowego.'
        },
        'wifi185-hyp-2': {
          label: 'AP w sali konferencyjnej wymagają modernizacji do PoE++, aby obsłużyć 14 klientów.',
          feedback:
            'Obalone: radia działają w pełni poprawnie i przekazują ramki; czas antenowy kradnie wolny ruch broadcast/multicast.'
        },
        'wifi185-hyp-3': {
          label: 'Chmurowy przekaźnik Teams dławi pasmo wyłącznie w salach konferencyjnych.',
          feedback:
            'Obalone: lokalne wykorzystanie kanału RF wynosi 78% TX jeszcze przed opuszczeniem AP.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi185-act-safe': {
            label: 'Włącz **mDNS Service Routing / Gateway** (z polityką przypisaną do sali/lokalizacji dla AirPlay/Chromecast), ogranicz zbędny broadcast/multicast (`drop` / `ARP-proxy` / filtrowanie SSDP na Wi-Fi), podziel płaski `/21` na mniejsze VLAN-y piętrowe/strefowe i podnieś minimalną prędkość obowiązkową (np. wyłącz `6/9` dopiero po potwierdzeniu braku starszych klientów i sprawdzeniu pokrycia komórek!).',
            feedback:
              'Właściwa inżynieria czasu antenowego: drastycznie redukuje narzut rozgłoszeniowy przy zachowaniu lokalnego rzutowania obrazu.'
          },
          'wifi185-act-drop-all': {
            label: 'Zablokuj globalnie cały multicast łącznie z IPv6 ND/RA i rzutowaniem obrazu bez mDNS Gateway.',
            feedback:
              'Psuje adresację IPv6/SLAAC i całkowicie unieruchamia prezentacje w sali zarządu!'
          },
          'wifi185-act-more-aps': {
            label: 'Dodaj 4 kolejne AP w tej samej sali konferencyjnej na tym samym VLAN-ie `/21`.',
            feedback:
              'Dodaje 4x większy narzut beaconów i powiela ten sam sztorm multicastowy `/21`!'
          }
        },
        preconditions: [
          'Sprawdź możliwości najstarszych klientów bezprzewodowych/IoT przed wyłączeniem prędkości `6`/`9` Mbps i zweryfikuj pokrycie na brzegach komórek AP.',
          'Udokumentuj dokładne listy usług mDNS (AirPlay/Chromecast/drukarki) potrzebnych w każdej lokalizacji przed zablokowaniem multicastu L2.'
        ],
        riskWarning:
          'Zmiana obowiązkowych prędkości w godzinach pracy chwilowo wymusza ponowną asocjację klientów; zweryfikuj wyjątki dla IPv6 Neighbor Discovery (`RA/NS/NA`) przed blokadą multicastu.',
        preventionSummary:
          'Ograniczaj wielkość podsieci VLAN Wi-Fi (zwykle `/24`–`/23` na budynek/piętro), domyślnie wdrażaj mDNS Gateway z zakresem lokalizacyjnym i corocznie przeglądaj stawki bazowe względem floty klientów.'
      }
    }
  );

  // 186
  reg(
    'wifi-sim-cold-storage-condensation',
    {
      title: 'AP у холодильній камері (-20°C) втрачають 12 dB після відкриття дверей — конденсат і термічна відмова несертифікованого корпусу',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Автоматизовані сканери у морозильній камері `-20°C` періодично втрачають Wi-Fi під час ранкових змін завантаження одразу після багаторазового відкриття шлюзових дверей для навантажувачів. У логах WLC перезавантажень AP немає.',
        reportedTopology:
          '`FRZ-AP01–04` (стандартні **внутрішні** `C9120AXI` AP, змонтовані всередині непідігріваних негерметичних пластикових коробок NEMA-1 на стельових фермах усередині відсіку `-20°C`).',
        initialConstraints:
          'НЕ викручуйте TX-потужність наосліп для боротьби з ослабленням від води/інею; перевірте кліматичні допуски, температурні ліміти й пароізоляцію.'
      },
      stage2Probes: {
        'wifi186-probe-wlc': {
          label: 'Перевірити uptime AP, причини скидання та тренд SNR/retries у кореляції зі змінами навантаження',
          analysis:
            'Високий сигнал патерну (+2 хв MTTR): AP залишається в мережі з живленням, але RF-бюджет каналу обвалюється саме під час циклів потрапляння теплого вологого повітря!'
        },
        'wifi186-probe-env': {
          label: 'Перевірити температурний рейтинг за datasheet AP і звіт фізичного огляду корпусу',
          analysis:
            'Першопричину доведено (+2 хв MTTR): невідповідна внутрішня AP у негерметичному/непідігріваному корпусі зазнає регулярної конденсації/обмерзання точки роси на радіообтічнику й розʼємах — це руйнує RF-поширення та анулює надійність/гарантію.'
        },
        'wifi186-probe-pwr': {
          label: 'Виставити максимальну TX-потужність і обмотати коробку звичайним пластиковим пакетом усередині морозилки',
          analysis:
            'Погіршує збій (+12 хв MTTR): саморобна пластикова обгортка замикає вологу всередині холодного корпусу, прискорюючи замерзання та ризик короткого замикання.'
        }
      },
      stage3Hypotheses: {
        'wifi186-hyp-1': {
          label: 'Стандартні внутрішні AP (мінімум `0°C` за специфікацією) у негерметичних непідігріваних корпусах усередині морозилки `-20°C` накопичують конденсат/іній під час відкриття шлюзів, сильно послаблюючи RF і створюючи ризик корозії/відмови.',
          feedback:
            'Підтверджено: стабільний uptime + падіння SNR у цикли дверей + рейтинг `0°C` внутрішнього SKU + видимий конденсат у корпусі повністю збігаються.'
        },
        'wifi186-hyp-2': {
          label: 'Холодне повітря нижче `-10°C` фізично вимикає радіомодуляцію OFDM 5 GHz.',
          feedback:
            'Спростовано: сухе холодне повітря не блокує RF; ослаблення та збої спричиняють саме **конденсат/рідка вода/іній** і електроніка поза межами робочого діапазону.'
        },
        'wifi186-hyp-3': {
          label: 'Навантажувачі щоранку створюють Bluetooth-завади, ідентичні відключенням Wi-Fi.',
          feedback:
            'Спростовано: фізичний огляд виявив реальний конденсат/іній усередині несертифікованих корпусів із допуском `0°C`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi186-act-safe': {
            label: 'Замініть невідповідні пристрої за одним із варіантів: (a) **морозостійкі IP67/індустріальні AP**, сертифіковані на безперервну роботу від `-30°C` до `-40°C` із пароізольованими розʼємами/антенами, АБО (b) **винесіть внутрішні AP за межі морозилки** в кліматичну зону, проклавши герметичні RF-коаксіальні кабелі малих втрат (`LMR-400`/еквівалент) крізь теплоізольовані паронепроникні проходки до морозостійких внутрішніх антен із краплевідвідними петлями.',
            feedback:
              'Правильний індустріальний RF-дизайн: тримає активну електроніку в межах datasheet і усуває водяну плівку точки роси на шляху RF.'
          },
          'wifi186-act-rrm': {
            label: 'Знизити інтервал DCA до `10 min`, щоб AP постійно перестрибували на канали «далі від інею».',
            feedback:
              'Іній однаково послаблює всі канали 5 GHz; швидкий DCA лише додає хаосу роумінгу!'
          },
          'wifi186-act-poe': {
            label: 'Вимкнути PoE на морозильних AP на ніч і покластися на сусідні AP дока за сталевими стінами.',
            feedback:
              'Теплоізольовані сталеві стіни морозилки створюють екстремальне RF-екранування; сканери втратять покриття в глибині проходів.'
          }
        },
        preconditions: [
          'Перевірте точні діапазони робочої температури й вологості за datasheet індустріальних/зовнішніх AP Cisco (а також рейтинги зовнішніх антен і коаксіалу).',
          'Узгодьте дозвіл на роботи в холоді, герметизацію паробарʼєру та специфікації осушувачів/підігріваних боксів зі службою Facilities.'
        ],
        riskWarning:
          'Потрапляння вологи може спричинити незворотну корозію портів PoE та анулювати гарантію — ніколи не монтуйте внутрішні AP класу `0°C` у відʼємних температурах.',
        preventionSummary:
          'Зробіть підпис екологічної специфікації (`Temp / IP Rating / Vapor Sealing / Dew-Point`) обовʼязковим у кожному складському/вуличному BoM Wi-Fi до етапу закупівлі.'
      }
    },
    {
      title: 'AP w chłodni (-20°C) tracą 12 dB po cyklach drzwi — kondensacja i usterka termiczna nieprzystosowanej obudowy',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Automatyczne skanery w chłodni `-20°C` przerywają połączenie Wi-Fi podczas porannych zmian załadunkowych tuż po wielokrotnym otwieraniu drzwi śluzy dla wózków widłowych. AP nie rejestrują awarii sprzętowych w uptime WLC.',
        reportedTopology:
          '`FRZ-AP01–04` (standardowe **wewnętrzne** `C9120AXI` AP zamontowane w nieogrzewanych, nieszczelnych plastikowych puszkach NEMA-1 na kratownicach sufitowych w komorze `-20°C`).',
        initialConstraints:
          'NIE podkręcaj na ślepo mocy TX, by walczyć z tłumieniem przez wodę/szron; sprawdź klasy środowiskowe, limity termiczne i uszczelnienie paroszczelne.'
      },
      stage2Probes: {
        'wifi186-probe-wlc': {
          label: 'Sprawdź uptime AP, przyczyny resetu oraz trend SNR/retries skorelowany ze zmianami na rampie',
          analysis:
            'Wysoki sygnał wzorca (+2 min MTTR): AP pozostaje zasilany i online, lecz budżet łącza RF załamuje się dokładnie podczas cykli napływu ciepłego, wilgotnego powietrza!'
        },
        'wifi186-probe-env': {
          label: 'Zweryfikuj zakres temperatur w datasheet AP i raport z fizycznej inspekcji obudowy',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): wewnętrzny AP poza specyfikacją w nieszczelnej/nieogrzewanej obudowie doświadcza ciągłej kondensacji i szronienia punktu rosy na kopułce i złączach — niszczy to propagację RF oraz podważa niezawodność/gwarancję.'
        },
        'wifi186-probe-pwr': {
          label: 'Ustaw maksymalną moc TX i owiń puszkę zwykłym workiem foliowym wewnątrz chłodni',
          analysis:
            'Pogarsza awarię (+12 min MTTR): prowizoryczna folia więzi wilgoć w zimnej obudowie, przyspieszając oblodzenie i ryzyko zwarcia elektrycznego.'
        }
      },
      stage3Hypotheses: {
        'wifi186-hyp-1': {
          label: 'Standardowe wewnętrzne AP (minimum `0°C` wg specyfikacji) zamontowane w nieszczelnych nieogrzewanych puszkach w chłodni `-20°C` gromadzą kondensat/szron przy otwieraniu śluz, silnie tłumiąc RF i grożąc korozją/awarią.',
          feedback:
            'Potwierdzone: stabilny uptime + spadki SNR w cyklach drzwi + specyfikacja wewnętrzna `0°C` + widoczna kondensacja w obudowie w pełni się zgadzają.'
        },
        'wifi186-hyp-2': {
          label: 'Zimne powietrze poniżej `-10°C` fizycznie wyłącza modulację radiową OFDM 5 GHz.',
          feedback:
            'Obalone: suche zimne powietrze nie blokuje RF; tłumienie i usterki powoduje **kondensat/ciekła woda/szron** oraz praca elektroniki poza zakresem.'
        },
        'wifi186-hyp-3': {
          label: 'Wózki widłowe emitują co rano zakłócenia Bluetooth identyczne z rozłączeniami Wi-Fi.',
          feedback:
            'Obalone: oględziny fizyczne wykazały rzeczywistą kondensację i szron w obudowach klasy `0°C`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi186-act-safe': {
            label: 'Wymień nieprzystosowane jednostki, stosując ALBO (a) **przemysłowe AP klasy IP67 do mroźni** zweryfikowane dla ciągłej pracy `-30°C` do `-40°C` z paroszczelnymi złączami/antenami, ALBO (b) **przenieś wewnętrzne AP poza chłodnię** do strefy klimatyzowanej, prowadząc niskostratne przewody koncentryczne RF (`LMR-400`/odpowiednik) przez izolowane przepusty paroszczelne do mrozoodpornych anten z pętlami ociekowymi.',
            feedback:
              'Właściwy przemysłowy projekt RF: utrzymuje elektronikę w granicach datasheet i eliminuje film wodny punktu rosy na torze RF.'
          },
          'wifi186-act-rrm': {
            label: 'Obniż interwał DCA do `10 min`, aby AP nieustannie uciekały na inne kanały przed szronem.',
            feedback:
              'Szron tłumi wszystkie kanały 5 GHz tak samo; szybkie DCA tylko zwiększa chaos roamingu!'
          },
          'wifi186-act-poe': {
            label: 'Wyłącz PoE na AP w chłodni na noc i polegaj na sąsiednich AP z rampy za stalowymi ścianami.',
            feedback:
              'Izolowane stalowe ściany chłodni powodują skrajne ekranowanie RF; skanery stracą zasięg w głębi alejek.'
          }
        },
        preconditions: [
          'Sprawdź dokładne dopuszczalne temperatury i wilgotność w datasheet przemysłowych/zewnętrznych AP Cisco (oraz specyfikacje anten i kabli koncentrycznych).',
          'Uzgodnij z działem Facilities pozwolenia na pracę w chłodni, uszczelnienie bariery paroszczelnej i dobór osuszaczy/obudów grzanych.'
        ],
        riskWarning:
          'Wniknięcie wilgoci może wywołać trwałą korozję portów PoE i unieważnić gwarancję — nigdy nie instaluj wewnętrznych AP klasy `0°C` w temperaturach ujemnych.',
        preventionSummary:
          'Wymagaj zatwierdzenia specyfikacji środowiskowej (`Temp / IP Rating / Vapor Sealing / Dew-Point`) w każdym BoM Wi-Fi magazynowym i zewnętrznym przed zakupem.'
      }
    }
  );

  // 187
  reg(
    'wifi-sim-nonwifi-vfd-interference',
    {
      title: 'Сканери біля штампувального преса падають кожні 90 с — широкосмуговий шумовий імпульс промислового VFD',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Сканери штрих-кодів поруч зі штампувальним пресом №4 відвалюються від Wi-Fi на 5 секунд приблизно кожні 90 секунд у точній синхронізації з циклом розгону гідравліки/двигуна. Поблизу немає жодних сторонніх Wi-Fi SSID.',
        reportedTopology:
          '`PL-PRESS-AP02` (C9120AXE), змонтована безпосередньо над неекранованою шафою частотного перетворювача `Press #4 VFD` у цеху.',
        initialConstraints:
          'Додавання додаткових AP у тому самому заглушеному діапазоні не усуне широкосмугові EMI; корелюйте сплески RF-спектра безпосередньо з циклами преса.'
      },
      stage2Probes: {
        'wifi187-probe-cleanair': {
          label: 'Перевірити CleanAir / Non-802.11 duty cycle і стрибки рівня шуму на `PL-PRESS-AP02`',
          analysis:
            'Високий сигнал спектральної ізоляції (+2 хв MTTR): високий `Non-802.11 Duty Cycle` разом із широкосмуговими стрибками рівня шуму свідчать про сильну **зовнішню електромагнітну інтерференцію (EMI)** — не про перевантаження Wi-Fi.'
        },
        'wifi187-probe-corr': {
          label: 'Зіставити логи розгону двигуна PLC/Press #4 і виконати фізичний огляд кріплення AP та екранування кабелів',
          analysis:
            'Першопричину доведено (+2 хв MTTR): періодична гармонічна EMI від неекранованого/погано заземленого приводу VFD «оглушує» приймачі AP і сканерів під час кожного 90-секундного циклу преса.'
        },
        'wifi187-probe-addap': {
          label: 'Установити другу Wi-Fi AP просто поруч із першою на тій самій колоні над Press #4',
          analysis:
            'Змарновані інвестиції та гірший RF (+15 хв MTTR): розміщення ще однієї AP у тій самій неекранованій зоні EMI не усуває перевантаження входу приймача.'
        }
      },
      stage3Hypotheses: {
        'wifi187-hyp-1': {
          label: 'Періодична широкосмугова EMI від погано екранованого/заземленого інвертора VFD `Press #4` різко піднімає рівень шуму та duty cycle (`78%`) кожні 90 секунд, заглушуючи сусідню AP і сканери.',
          feedback:
            'Підтверджено: широкосмуговий шум CleanAir + збіг міток часу PLC ramp-up + фізична близькість до неекранованого VFD переконливо збігаються.'
        },
        'wifi187-hyp-2': {
          label: 'Лише Event-Driven RRM назавжди усуває широкосмугове глушіння EMI на всіх каналах.',
          feedback:
            'Спростовано: широкосмугова EMI охоплює безліч каналів і впливає на всі з них, доки фізичне екранування або відстань не послаблять джерело.'
        },
        'wifi187-hyp-3': {
          label: 'Сусідня стороння Wi-Fi AP виконує цільові deauth-атаки кожні 90 с.',
          feedback:
            'Спростовано: спектр показує не-802.11 широкосмугову енергію без жодних сторонніх BSSID або сигнатур deauth.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi187-act-safe': {
            label: 'Усувати проблему спершу на **фізичному/EMI-джерелі** разом з електриками/Facilities (екранувати й заземлити шафу/кабелі двигуна VFD, встановити феритові фільтри EMI, витримати дистанцію до екранованих трас Cat6A); перенести AP або спрямувати патч-антени вбік від інвертора; перевести критичні сканери на найчистіший перевірений канал/діапазон (напр., чистіший `5 GHz UNII-3` або `6 GHz`, якщо підтримується парком і дозволено регулятором).',
            feedback:
              'Правильна промислова інженерія: фізично лікує першоджерело EMI, а не ганяється за привидами програмними перемикачами Wi-Fi.'
          },
          'wifi187-act-maxpwr': {
            label: 'Вимкнути тривоги CleanAir і запустити AP на максимальній потужності просто над VFD.',
            feedback:
              'Не зупиняє EMI від VFD, яка засліплює вхідний *приймальний* тракт AP (сканери все одно передають зі значно меншою потужністю!).'
          },
          'wifi187-act-open-ssid': {
            label: 'Перевести сканери Press #4 на відкритий нешифрований SSID, щоб пропустити 4-way handshake.',
            feedback:
              'Підриває безпеку OT на заводі, не усуваючи широкосмугових стрибків RF-шуму.'
          }
        },
        preconditions: [
          'Зробіть замір ручним спектроаналізатором (напр., Sidekick/Spectrum Expert) у діапазонах 2.4/5/6 GHz під час активного циклу Press #4 перед перенесенням AP.',
          'Узгодьте правила електробезпеки Lockout/Tagout (LOTO) зі службою Facilities перед роботами з екрануванням або заземленням VFD.'
        ],
        riskWarning:
          'Ніколи не відкривайте високовольтні шафи активних промислових VFD без ліцензованого електротехнічного персоналу та дотримання LOTO.',
        preventionSummary:
          'Включайте спектральне EMI-обстеження біля потужних приводів, зварювальних апаратів і мікрохвильових джерел у передпроєктні індустріальні обстеження та дотримуйтеся стандартів розділення кабелів.'
      }
    },
    {
      title: 'Skanery przy prasie tłoczącej rozłączają się co 90 s — szerokopasmowy skok szumu przemysłowego VFD',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Skanery kodów kreskowych obok prasy tłoczącej #4 zrywają Wi-Fi na 5 sekund co ~90 sekund, dokładnie w rytmie rozruchu hydrauliki/silnika. W pobliżu nie widać żadnych obcych sieci Wi-Fi.',
        reportedTopology:
          '`PL-PRESS-AP02` (C9120AXE) zamontowany bezpośrednio nad nieekranowaną szafą przemiennika częstotliwości `Press #4 VFD` na hali produkcyjnej.',
        initialConstraints:
          'Dokładanie kolejnych AP na tym samym zagłuszonym paśmie nie wyleczy szerokopasmowego EMI; skoreluj piki widma RF bezpośrednio z cyklami prasy.'
      },
      stage2Probes: {
        'wifi187-probe-cleanair': {
          label: 'Sprawdź CleanAir / Non-802.11 duty cycle oraz skoki poziomu szumu na `PL-PRESS-AP02`',
          analysis:
            'Wysoki sygnał izolacji widma (+2 min MTTR): wysoki `Non-802.11 Duty Cycle` i szerokopasmowe skoki szumu wskazują na silną **zewnętrzną interferencję elektromagnetyczną (EMI)**, a nie przeciążenie Wi-Fi.'
        },
        'wifi187-probe-corr': {
          label: 'Skoreluj logi rozruchu silnika PLC/Press #4 oraz sprawdź w terenie montaż AP i ekranowanie kabli',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): okresowe zakłócenia harmoniczne EMI z nieekranowanego/źle uziemionego falownika VFD ogłuszają odbiorniki AP i skanerów w każdym 90-sekundowym cyklu prasy.'
        },
        'wifi187-probe-addap': {
          label: 'Zainstaluj drugi AP Wi-Fi tuż obok pierwszego na tym samym słupie nad Press #4',
          analysis:
            'Zmarnowany kapitał i gorszy RF (+15 min MTTR): umieszczenie kolejnego AP w tej samej nieekranowanej strefie EMI nie wyeliminuje przesterowania odbiornika.'
        }
      },
      stage3Hypotheses: {
        'wifi187-hyp-1': {
          label: 'Okresowe szerokopasmowe EMI z kiepsko ekranowanego/uziemionego falownika VFD `Press #4` podbija szum i duty cycle (`78%`) co 90 sekund, ogłuszając pobliski AP i skanery.',
          feedback:
            'Potwierdzone: szerokopasmowy szum CleanAir + zbieżność znaczników czasu rozruchu PLC + bliskość fizyczna do nieekranowanego VFD jednoznacznie się potwierdzają.'
        },
        'wifi187-hyp-2': {
          label: 'Samo Event-Driven RRM trwale eliminuje szerokopasmowe zagłuszanie EMI na wszystkich kanałach.',
          feedback:
            'Obalone: szerokopasmowe EMI obejmuje wiele kanałów i oddziałuje na wszystkie, dopóki fizyczne ekranowanie lub dystans nie stłumią źródła.'
        },
        'wifi187-hyp-3': {
          label: 'Sąsiedni obcy AP wykonuje celowe ataki deauth co 90 s.',
          feedback:
            'Obalone: widmo wykazuje energię szerokopasmową non-802.11, zero obcych BSSID czy sygnatur deauth.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi187-act-safe': {
            label: 'Napraw problem najpierw u **źródła fizycznego/EMI** z działem elektrycznym/Facilities (zaekranuj i uziem szafę/kable silnika VFD, załóż dławiki ferrytowe EMI, zachowaj separację od ekranowanych kabli Cat6A); przenieś AP lub skieruj anteny panelowe z dala od falownika; zmigruj krytyczne skanery do najczystszego sprawdzonego kanału/pasma (np. czystsze `5 GHz UNII-3` lub `6 GHz`, jeśli flota wspiera i prawo pozwala).',
            feedback:
              'Właściwa inżynieria przemysłowa: usuwa fizyczne źródło EMI zamiast walczyć z duchami przełącznikami programowymi Wi-Fi.'
          },
          'wifi187-act-maxpwr': {
            label: 'Wyłącz alarmy CleanAir i uruchom AP na maksymalnej mocy tuż nad VFD.',
            feedback:
              'Nie powstrzyma EMI z VFD przed przesterowaniem *odbiornika* AP (skanery i tak nadają ze znacznie mniejszą mocą!).'
          },
          'wifi187-act-open-ssid': {
            label: 'Przełącz skanery Press #4 na otwarty nieszyfrowany SSID, aby pominąć 4-way handshake.',
            feedback:
              'Naraża bezpieczeństwo OT zakładu bez usunięcia szerokopasmowych skoków szumu RF.'
          }
        },
        preconditions: [
          'Wykonaj pomiar ręcznym analizatorem widma (np. Sidekick/Spectrum Expert) w pasmach 2.4/5/6 GHz podczas aktywnego cyklu Press #4 przed przenoszeniem AP.',
          'Uzgodnij procedury bezpieczeństwa elektrycznego Lockout/Tagout (LOTO) z Facilities przed serwisem ekranowania lub uziemienia VFD.'
        ],
        riskWarning:
          'Nigdy nie otwieraj czynnych wysokonapięciowych szaf przemysłowych VFD bez uprawnionych elektryków i procedury LOTO.',
        preventionSummary:
          'Włącz pomiary widma EMI w pobliżu dużych napędów, spawarek i źródeł mikrofal do badań przedwdrożeniowych w przemyśle oraz przestrzegaj standardów separacji okablowania.'
      }
    }
  );

  // 188
  reg(
    'wifi-sim-cisco-aruba-coexist-cci',
    {
      title: 'Паралельний пілот Cisco + Aruba спричиняє стрибок retries до 42% — неузгоджена CCI RRM/AirMatch і збої роумінгу на спільному SSID',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час поетапної міграції складу старі AP Aruba та нові AP Cisco `C9130` одночасно ввімкнені пліч-о-пліч і транслюють той самий робочий SSID. `Tx Retries` клієнтів підскочили з `6%` до `42%`, а VoIP звучить роботизовано.',
        reportedTopology:
          '`Bay 1–4`: 16x застарілих Aruba AP (`AirMatch`, `40/80 MHz`), фізично перемішаних із 16x новими Cisco `C9130` AP (`RRM`, `40/80 MHz`), ідентичний SSID `WH-CORP`.',
        initialConstraints:
          'Ніколи не втягуйтеся в гонку потужності RF між двома неузгодженими контролерами різних вендорів.'
      },
      stage2Probes: {
        'wifi188-probe-rf': {
          label: 'Порівняти активні частотні плани 5 GHz, ширину каналів і RSSI сторонніх AP на Cisco C9800',
          analysis:
            'Високий сигнал ізоляції (+2 хв MTTR): перекриття `80 MHz` двох вендорів практично повністю зʼїдає весь доступний діапазон non-DFS/DFS одночасно, створюючи катастрофічну Co-Channel Interference (CCI) і дублювання beacons.'
        },
        'wifi188-probe-roam': {
          label: 'Перевірити логи роумінгу клієнтів і збої 802.11r/PMK на `WH-CORP`',
          analysis:
            'Високий сигнал підтвердження (+2 хв MTTR): спільне імʼя SSID на неузгоджених вендорах накладає на RF CCI ще й повні повторні автентифікації `802.1X` під час роумінгу.'
        },
        'wifi188-probe-armsrace': {
          label: 'Підвищити TX-потужність Cisco до максимального EIRP, щоб «заглушити старі AP Aruba»',
          analysis:
            'Класична гонка озброєнь RF (+12 хв MTTR): два незалежні алгоритми RRM, нарощуючи потужність один проти одного, знищують ефірний час для обох вендорів.'
        }
      },
      stage3Hypotheses: {
        'wifi188-hyp-1': {
          label: 'Розміщені поруч на повній потужності AP Cisco (`RRM`) та Aruba (`AirMatch`) на перекривних каналах `80 MHz` створюють важку CCI (`42%` retries), а однаковий SSID `WH-CORP` ламає роумінг FT/PMK.',
          feedback:
            'Підтверджено: колізії каналів Foreign AP + неузгоджені плани `80 MHz` + логи повної переавтентифікації між вендорами доводять помилку співіснування.'
        },
        'wifi188-hyp-2': {
          label: 'AP Aruba і Cisco автоматично обмінюються метриками сусідів RRM по LLDP.',
          feedback:
            'Спростовано: вендорні протоколи RRM (`Cisco RRM` проти `Aruba AirMatch`) є пропрієтарними й ніколи не координуються напряму.'
        },
        'wifi188-hyp-3': {
          label: 'Пропускна здатність аплінка комутатора Ethernet впала до 10 Mbps half-duplex.',
          feedback:
            'Спростовано: retries є суто колізіями рівня MAC 802.11 та збоями міжвендорного роумінгу у спільному ефірі.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi188-act-safe': {
            label: 'Негайно перейдіть на **жорстке фізичне перемикання секцій** (вимикайте старі радіо/SSID Aruba у переведених відсіках) — АБО для суворо тимчасового пілоту переведіть ОБИДВА вендори на **`20 MHz`**, вручну розділіть **неперетинні списки каналів**, безпечно знизьте TX-потужність і транслюйте **унікальний пілотний SSID** (`WH-PILOT-CISCO`), щоб клієнти не намагалися роумитися між вендорами!',
            feedback:
              'Правильна архітектура міграції: акуратно усуває як неузгоджену CCI, так і зриви міжвендорного роумінгу FT/PMK.'
          },
          'wifi188-act-disable-aruba-unplanned': {
            label: 'Вимкнути всі AP Aruba у ще не переведених відсіках до того, як там будуть заживлені й обстежені AP Cisco.',
            feedback:
              'Створює повні мертві зони покриття у непереведених секціях складу.'
          },
          'wifi188-act-open-ft': {
            label: 'Залишити однаковий `WH-CORP` на обох фабриках `80 MHz` і просто вимкнути `802.11r` глобально.',
            feedback:
              'Ніяк не зменшує шторм `42%` retries через перекриття `80 MHz` CCI!'
          }
        },
        preconditions: [
          'Звірте точний регуляторний список каналів коду країни (`FCC` проти `ETSI`), перш ніж розділяти неперетинні набори `20 MHz` між Cisco та Aruba.',
          'Узгодьте вікно фізичного посекційного переключення з керівниками WMS.'
        ],
        riskWarning:
          'Ніколи не запускайте паралельні міграції повної щільності з перекриттям та ідентичними SSID на двох контролерах у робочих середовищах VoIP/складу.',
        preventionSummary:
          'Використовуйте жорстке позонне переключення в усіх міграціях зміни вендора; забороняйте однакові перекривні робочі SSID у неузгоджених рушіях RRM.'
      }
    },
    {
      title: 'Równoległy pilotaż Cisco + Aruba wywołuje skok retries do 42% — nieskoordynowane CCI RRM/AirMatch i zrywanie roamingu na wspólnym SSID',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas etapowej migracji magazynu starsze AP Aruba i nowe AP Cisco `C9130` działają obok siebie, rozgłaszając ten sam produkcyjny SSID. `Tx Retries` klientów wzrosły z `6%` do `42%`, a VoIP brzmi robotycznie.',
        reportedTopology:
          '`Bay 1–4`: 16x starszych Aruba AP (`AirMatch`, `40/80 MHz`) fizycznie przeplatanych z 16x nowymi Cisco `C9130` AP (`RRM`, `40/80 MHz`), identyczny SSID `WH-CORP`.',
        initialConstraints:
          'Nigdy nie doprowadzaj do wyścigu zbrojeń mocy RF między dwoma nieskoordynowanymi kontrolerami różnych producentów.'
      },
      stage2Probes: {
        'wifi188-probe-rf': {
          label: 'Porównaj aktywne plany kanałów 5 GHz, szerokości oraz RSSI obcych AP na Cisco C9800',
          analysis:
            'Wysoki sygnał izolacji (+2 min MTTR): nakładanie się kanałów `80 MHz` obu vendorów pochłania praktycznie całe dostępne pasmo non-DFS/DFS jednocześnie, wywołując katastrofalne Co-Channel Interference (CCI) i duplikację beaconów.'
        },
        'wifi188-probe-roam': {
          label: 'Sprawdź logi roamingu klientów i błędy 802.11r/PMK dla `WH-CORP`',
          analysis:
            'Wysoki sygnał potwierdzenia (+2 min MTTR): współdzielenie tej samej nazwy SSID przez nieskoordynowanych dostawców dokłada do RF CCI pełne ponowne uwierzytelnianie `802.1X` podczas roamingu.'
        },
        'wifi188-probe-armsrace': {
          label: 'Podnieś moc TX Cisco do maksimum EIRP, aby „zagłuszyć starsze AP Aruba”',
          analysis:
            'Klasyczny wyścig zbrojeń RF (+12 min MTTR): dwa niezależne algorytmy RRM eskalujące moc przeciwko sobie niszczą czas antenowy obu dostawców.'
        }
      },
      stage3Hypotheses: {
        'wifi188-hyp-1': {
          label: 'Ustawione obok siebie na pełnej mocy AP Cisco (`RRM`) i Aruba (`AirMatch`) na nakładających się kanałach `80 MHz` generują ciężkie CCI (`42%` retries), a identyczny SSID `WH-CORP` łamie roaming FT/PMK.',
          feedback:
            'Potwierdzone: kolizje kanałów Foreign AP + nieskoordynowane plany `80 MHz` + logi pełnego re-auth między vendorami dowodzą błędu koegzystencji.'
        },
        'wifi188-hyp-2': {
          label: 'AP Aruba i Cisco automatycznie wymieniają metryki sąsiadów RRM przez LLDP.',
          feedback:
            'Obalone: autorskie protokoły RRM (`Cisco RRM` vs `Aruba AirMatch`) są własnościowe i nigdy nie koordynują się natywnie.'
        },
        'wifi188-hyp-3': {
          label: 'Przepustowość łącza uplink przełącznika Ethernet spadła do 10 Mbps half-duplex.',
          feedback:
            'Obalone: retransmisje wynikają wyłącznie z kolizji warstwy MAC 802.11 i błędów roamingu między vendorami w wspólnym eterze.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi188-act-safe': {
            label: 'Przejdź natychmiast na **twarde fizyczne przełączanie stref** (wyłącz stare radia/SSID Aruba w zmigrowanych sektorach) — LUB na potrzeby wyłącznie tymczasowego pilotażu obniż OBIE platformy do **`20 MHz`**, ręcznie rozdziel **rozłączne, nienakładające się listy kanałów**, bezpiecznie zredukuj moc TX i rozgłaszaj **unikalny pilotażowy SSID** (`WH-PILOT-CISCO`), aby klienci nie próbowali roamingu między vendorami!',
            feedback:
              'Właściwa architektura migracji: czysto eliminuje zarówno nieskoordynowane CCI, jak i zerwania roamingu FT/PMK między dostawcami.'
          },
          'wifi188-act-disable-aruba-unplanned': {
            label: 'Odłącz wszystkie AP Aruba w niezmigrowanych sektorach zanim AP Cisco zostaną tam zasilone i pomierzone.',
            feedback:
              'Tworzy całkowite martwe strefy zasięgu w niezmigrowanych częściach magazynu.'
          },
          'wifi188-act-open-ft': {
            label: 'Zachowaj identyczne `WH-CORP` na obu sieciach `80 MHz` i tylko wyłącz `802.11r` globalnie.',
            feedback:
              'Nie robi nic, by ograniczyć sztorm `42%` retransmisji od nakładających się kanałów `80 MHz` CCI!'
          }
        },
        preconditions: [
          'Zweryfikuj dokładną listę kanałów dla kodu kraju (`FCC` vs `ETSI`) przed rozdzieleniem rozłącznych zestawów `20 MHz` między Cisco i Aruba.',
          'Zaplanuj z kierownikami WMS okno fizycznego przełączania strefa po strefie.'
        ],
        riskWarning:
          'Nigdy nie prowadź równoległych migracji o pełnej gęstości z identycznymi SSID na dwóch kontrolerach w produkcyjnych środowiskach VoIP/magazynowych.',
        preventionSummary:
          'Stosuj twarde przełączanie strefowe we wszystkich wymianach dostawcy; zabroń nakładających się identycznych produkcyjnych SSID na nieskoordynowanych silnikach RRM.'
      }
    }
  );

  // 189
  reg(
    'wifi-sim-deauth-spoof-wips-alert',
    {
      title: 'Клієнтів у фоє викидає кожні 30 с — флуд підроблених deauth бʼє по WPA2 SSID без PMF (WPA3 не зачеплено)',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Користувачі у фоє аудиторії скаржаться, що їх викидає із застарілого SSID **`CORP-PSK-LEGACY`** приблизно кожні 30 секунд. Водночас користувачі в тому самому фоє на **`CORP-WIFI6E` (`WPA3`)** жодного разу не відключаються.',
        reportedTopology:
          '`Lobby C9136 APs`, які транслюють `CORP-PSK-LEGACY` (`WPA2-PSK`, `PMF Disabled`) та `CORP-WIFI6E` (`WPA3`, `PMF Required`). Сусідня будівля має спільний публічний атріум фоє.',
        initialConstraints:
          'НІКОЛИ не запускайте незаконне/несанкціоноване активне придушення (rogue containment) у повітряний простір сусідніх орендарів!'
      },
      stage2Probes: {
        'wifi189-probe-wips': {
          label: 'Перевірити тривоги WLC aWIPS / rogue / MFP щодо підроблених керуючих кадрів',
          analysis:
            'Високий сигнал ізоляції безпеки (+2 хв MTTR): класична атака підробленими керуючими кадрами Layer-2 (або помилково налаштоване придушення сусіднього орендаря!) проти незахищених кадрів 802.11.'
        },
        'wifi189-probe-sec': {
          label: 'Порівняти налаштування `PMF (802.11w)` на `CORP-PSK-LEGACY` та `CORP-WIFI6E`',
          analysis:
            'Першопричину доведено (+2 хв MTTR): відсутність **Protected Management Frames (`802.11w`)** на застарілому SSID залишає клієнтів беззахисними перед підробленими deauth-кадрами, що пояснює повний імунітет користувачів `WPA3`.'
        },
        'wifi189-probe-psk': {
          label: 'Змінити пароль `WPA2-PSK` і перезавантажити AP у фоє',
          analysis:
            'Неефективно (+12 хв MTTR): підроблені deauth-кадри НЕ потребують знання PSK — ротація парольної фрази не блокує неавтентифіковані керуючі кадри.'
        }
      },
      stage3Hypotheses: {
        'wifi189-hyp-1': {
          label: 'Підроблені неавтентифіковані кадри `Deauthentication` викидають клієнтів із `CORP-PSK-LEGACY`, оскільки `802.11w PMF` вимкнено, тоді як `CORP-WIFI6E` (`WPA3 + PMF Required`) безпечно їх відкидає.',
          feedback:
            'Підтверджено: логи флуду aWIPS та різкий контраст між WPA2 без PMF і WPA3 із захистом PMF доводять підробку керуючих кадрів.'
        },
        'wifi189-hyp-2': {
          label: 'На комутаторах у фоє виникла петля BPDU STP, що зачіпає лише `CORP-PSK-LEGACY`.',
          feedback:
            'Спростовано: ті самі AP стабільно обслуговують `CORP-WIFI6E` без жодних розривів.'
        },
        'wifi189-hyp-3': {
          label: 'Область DHCP для `CORP-PSK-LEGACY` скидає оренди кожні 30 секунд.',
          feedback:
            'Спростовано: логи чітко фіксують підроблений флуд 802.11 `Deauth` із кодом `Reason Code 7`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi189-act-safe': {
            label: 'Переведіть сумісні пристрої на **`WPA3` / `802.1X + PMF Required`**, увімкніть на `CORP-PSK-LEGACY` перехідний режим **`PMF Optional`** з аудитом старих IoT-пристроїв на виведення з експлуатації ТА скоординуйтеся з Безпекою/Facilities (тріангуляція `Cisco Spaces/aWIPS` + ручний спрямований пошук джерела), щоб виявити й зупинити джерело deauth або помилковий containment сусіда — без запуску незаконного зустрічного deauth.',
            feedback:
              'Правильна оборонна й законна відповідь: криптографічно захищає кінцеві пристрої через `802.11w` і вирішує проблему на фізичному/регуляторному рівні.'
          },
          'wifi189-act-counter': {
            label: 'Увімкнути агресивний активний `Rogue Containment` проти AP сусідніх орендарів.',
            feedback:
              'Незаконно / порушення регуляції в багатьох юрисдикціях і загострює RF-зриви проти непричетних орендарів!'
          },
          'wifi189-act-open': {
            label: 'Повністю вимкнути шифрування, щоб клієнти швидше перепідключалися після кожного deauth.',
            feedback:
              'Відкриває весь трафік користувачів у фоє у відкритому вигляді, не зупиняючи deauth-кадри!'
          }
        },
        preconditions: [
          'Проведіть інвентаризацію старих IoT/сканерів у `CORP-PSK-LEGACY` до примусового ввімкнення `PMF Required` (деякі дуже старі клієнти не працюють із `PMF Optional` або `Required`).',
          'Залучіть корпоративну безпеку та юридичний відділ, якщо несанкціоноване глушіння/containment перетинає межі приміщення.'
        ],
        riskWarning:
          'Ніколи не запускайте автоматизоване активне deauth-придушення поза межами суворо перевіреного та юридично власного простору.',
        preventionSummary:
          'Виводьте з експлуатації SSID `WPA2-PSK` без PMF на корпоративних майданчиках, упроваджуйте стандарти `802.11w PMF + WPA3` і постійно моніторте події aWIPS `DEAUTH_FLOOD`.'
      }
    },
    {
      title: 'Klienci w lobby są rozłączani co 30 s — flood sfałszowanych ramek deauth uderza w WPA2 SSID bez PMF (WPA3 działa)',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Użytkownicy w lobby audytorium zgłaszają wyrzucanie ze starszego SSID **`CORP-PSK-LEGACY`** co ~30 sekund. Co istotne, użytkownicy w tym samym lobby na **`CORP-WIFI6E` (`WPA3`)** nigdy się nie rozłączają.',
        reportedTopology:
          '`Lobby C9136 APs` rozgłaszające `CORP-PSK-LEGACY` (`WPA2-PSK`, `PMF Disabled`) i `CORP-WIFI6E` (`WPA3`, `PMF Required`). Sąsiedni budynek współdzieli publiczne atrium lobby.',
        initialConstraints:
          'NIGDY nie uruchamiaj nielegalnego/nieautoryzowanego aktywnego tłumienia (rogue containment) w przestrzeni radiowej sąsiednich najemców!'
      },
      stage2Probes: {
        'wifi189-probe-wips': {
          label: 'Sprawdź alerty WLC aWIPS / rogue / MFP dotyczące sfałszowanych ramek zarządzających',
          analysis:
            'Wysoki sygnał izolacji bezpieczeństwa (+2 min MTTR): klasyczny atak sfałszowanymi ramkami zarządzającymi warstwy 2 (lub błędnie skonfigurowane tłumienie u sąsiedniego najemcy!) wymierzony w niechronione ramki 802.11.'
        },
        'wifi189-probe-sec': {
          label: 'Porównaj ustawienia `PMF (802.11w)` na `CORP-PSK-LEGACY` vs `CORP-WIFI6E`',
          analysis:
            'Przyczyna główna udowodniona (+2 min MTTR): brak **Protected Management Frames (`802.11w`)** na starszym SSID pozostawia klientów bezbronnymi wobec sfałszowanych deauth, co tłumaczy odporność użytkowników `WPA3`.'
        },
        'wifi189-probe-psk': {
          label: 'Zmień hasło `WPA2-PSK` i zrestartuj AP w lobby',
          analysis:
            'Nieskuteczne (+12 min MTTR): sfałszowane ramki deauth NIE wymagają znajomości PSK — rotacja hasła nie zablokuje nieuwierzytelnionych ramek zarządzających.'
        }
      },
      stage3Hypotheses: {
        'wifi189-hyp-1': {
          label: 'Sfałszowane nieuwierzytelnione ramki `Deauthentication` wyrzucają klientów z `CORP-PSK-LEGACY`, ponieważ `802.11w PMF` jest wyłączone, podczas gdy `CORP-WIFI6E` (`WPA3 + PMF Required`) bezpiecznie je odrzuca.',
          feedback:
            'Potwierdzone: logi floodu aWIPS oraz wyraźny kontrast między WPA2 bez PMF a chronionym PMF WPA3 dowodzą podszywania się pod ramki zarządzające.'
        },
        'wifi189-hyp-2': {
          label: 'Przełączniki w lobby mają pętlę BPDU STP wpływającą wyłącznie na `CORP-PSK-LEGACY`.',
          feedback:
            'Obalone: te same AP obsługują `CORP-WIFI6E` stabilnie bez żadnych rozłączeń.'
        },
        'wifi189-hyp-3': {
          label: 'Zakres DHCP dla `CORP-PSK-LEGACY` zrywa dzierżawy co 30 sekund.',
          feedback:
            'Obalone: logi wyraźnie rejestrują flood sfałszowanych ramek 802.11 `Deauth` z `Reason Code 7`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi189-act-safe': {
            label: 'Przenieś kompatybilne urządzenia na **`WPA3` / `802.1X + PMF Required`**, przestaw `CORP-PSK-LEGACY` na przejściowe **`PMF Optional`** podczas audytu starych urządzeń IoT do wycofania ORAZ skoordynuj z Bezpieczeństwem/Facilities (triangulacja `Cisco Spaces/aWIPS` + ręczny namierzacz kierunkowy), aby zlokalizować i wyłączyć obcy nadajnik deauth lub containment sąsiada — bez wysyłania nielegalnych ramek odwetowych.',
            feedback:
              'Właściwa odpowiedź obronna i zgodna z prawem: kryptograficznie wzmacnia klientów przez `802.11w` i prowadzi do legalnego usunięcia źródła.'
          },
          'wifi189-act-counter': {
            label: 'Włącz agresywny aktywny `Rogue Containment` skierowany na AP sąsiednich najemców.',
            feedback:
              'Nielegalne / narusza regulacje w wielu jurysdykcjach i eskaluje zakłócenia RF wobec niewinnych najemców!'
          },
          'wifi189-act-open': {
            label: 'Całkowicie wyłącz szyfrowanie, aby klienci szybciej wracali po każdym deauth.',
            feedback:
              'Ujawnia cały ruch użytkowników w lobby otwartym tekstem, nie powstrzymując ramek deauth!'
          }
        },
        preconditions: [
          'Zinwentaryzuj stare urządzenia IoT/skanery w `CORP-PSK-LEGACY` przed wymuszeniem `PMF Required` (niektóre bardzo stare klienty nie działają z `PMF Optional` lub `Required`).',
          'Zaangażuj dział bezpieczeństwa i prawny, jeśli nieautoryzowane zagłuszanie/containment wykracza poza granice posesji.'
        ],
        riskWarning:
          'Nigdy nie uruchamiaj automatycznego aktywnego tłumienia deauth poza ściśle zweryfikowaną i prawnie kontrolowaną przestrzenią radiową.',
        preventionSummary:
          'Wycofuj SSID `WPA2-PSK` bez PMF w lokalizacjach korporacyjnych, egzekwuj standard `802.11w PMF + WPA3` i utrzymuj ciągłe alertowanie aWIPS `DEAUTH_FLOOD`.'
      }
    }
  );

  // 190
  reg(
    'wifi-sim-predownload-wan-saturation',
    {
      title: 'Попереднє завантаження образу AP насичує WAN 50 Mbps заводу — не увімкнено FlexConnect Efficient Upgrade',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Незапланований денний (під час зміни) predownload образу AP запустився на 65 FlexConnect AP віддаленого заводу `PL-PLT02` (`50 Mbps` MPLS WAN). За 3 хвилини затримка WMS ERP підскочила з `18 ms -> 420 ms`, а заводські дзвінки VoIP обірвалися (`100%` насичення WAN).',
        reportedTopology:
          '`HQ C9800` -> `50 Mbps MPLS WAN (no bulk CAPWAP QoS cap)` -> `PL-PLT02` (`65x` FlexConnect AP, лише **2 моделі**: `C9120AXI` & `C9136I`).',
        initialConstraints:
          'НІКОЛИ не запускайте `ap image swap` / `reload` посеред зміни! Акуратно зупиніть активне насичення, залишивши поточні робочі образи AP недоторканими.'
      },
      stage2Probes: {
        'wifi190-probe-img': {
          label: 'Перевірити статус predownload образів AP і налаштування `predownload` (Efficient Upgrade) у Flex Profile',
          analysis:
            'Високий сигнал першопричини (+2 хв MTTR): без FlexConnect **Efficient Upgrade (увімкненого `predownload` у Flex Profile)** кожна окрема AP навантажила канал 50 Mbps WAN напряму замість того, щоб обрати по 1 Primary AP на модель для реплікації через локальний Gigabit LAN!'
        },
        'wifi190-probe-qos': {
          label: 'Перевірити лічильники QoS вихідного WAN-маршрутизатора та підтвердити стрибок затримки',
          analysis:
            'Високий сигнал підтвердження (+2 хв MTTR): необмежена масова передача CAPWAP через канал `50 Mbps` без peer-реплікації `predownload` або bulk-шейпінгу QoS спричинила миттєве голодування VoIP/ERP по всьому заводу.'
        },
        'wifi190-probe-swap': {
          label: 'Виконати `ap image swap` і `reload` усіх AP, щоб «швидше очистити застряглу чергу завантажень»',
          analysis:
            'Катастрофічна помилка (+22 хв MTTR): swap/reload під час завантаження перетворює насичення смуги WAN на повний блекаут Wi-Fi на заводі.'
        }
      },
      stage3Hypotheses: {
        'wifi190-hyp-1': {
          label: 'FlexConnect Efficient Upgrade (`predownload` у Flex Profile) вимкнено, через що всі 65 AP (лише 2 моделі) качають образи одночасно через `50 Mbps` WAN без жодного ліміту QoS.',
          feedback:
            'Підтверджено: `show ap image` (65 одночасних завантажень через WAN), вимкнений Flex `predownload` і переповнена дефолтна черга WAN повністю пояснюють стрибок затримки.'
        },
        'wifi190-hyp-2': {
          label: 'Виконання `ap image predownload abort` миттєво перезавантажує кожну AP.',
          feedback:
            'Спростовано: `ap image predownload abort` безпечно скасовує активні передачі, не чіпаючи запущені образи й не перезавантажуючи AP.'
        },
        'wifi190-hyp-3': {
          label: 'Кожній моделі AP потрібен власний виділений канал 1 Gbps MPLS для безпечного predownload.',
          feedback:
            'Спростовано: Efficient Image Upgrade зменшує обсяг передачі через WAN із `65x` до **`2x`** (~280 MB загалом), що легко проходить каналом `50 Mbps` у позапіковий час із QoS!'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi190-act-safe': {
            label: 'Негайно виконайте **`ap image predownload abort`** на C9800 (зупиняє передачі з нулем перезавантажень AP!), перевірте повернення затримки WAN до `18 ms`. Потім назавжди увімкніть **`predownload`** (Efficient Image Upgrade) у `PL-PLT02-FLEX`, налаштуйте QoS-шейпінг bulk/scavenger на WAN і переплануйте predownload суворо за межами пікових змін (поетапно по майданчиках).',
            feedback:
              'Правильна екстрена зупинка + архітектурне виправлення: відновлює WMS/VoIP за секунди без відключення жодної AP та скорочує майбутнє навантаження WAN на ~97%!'
          },
          'wifi190-act-wait': {
            label: 'Чекати 45 хвилин у пікову зміну, поки всі 9.1 GB довантажаться.',
            feedback:
              'Залишає таймаути ERP і обірвані VoIP-транки бити по роботі заводу майже цілу годину.'
          },
          'wifi190-act-shutdown-wan': {
            label: 'Тимчасово вимкнути інтерфейс MPLS заводу, щоб зупинити AP.',
            feedback:
              'Відрізає УВЕСЬ трафік ERP, VoIP і керування для всього заводу!'
          }
        },
        preconditions: [
          'Перевірте, що віддалені AP привʼязані до явного не-дефолтного Site Tag (`PL-PLT02-SITE`, `no local-site`), який посилається на `PL-PLT02-FLEX` (Efficient Upgrade вимагає коректної структури Flex/Site Tag).',
          'Переконайтеся, що локальний комутатор L2 на заводі дозволяє внутрішньо-VLAN peer TFTP/реплікацію між AP однієї моделі.'
        ],
        riskWarning:
          'Ніколи не плануйте масовий predownload образів AP через вузькі канали WAN під час пікових виробничих змін — завжди перевіряйте, що `predownload` увімкнено і запуски рознесені в часі.',
        preventionSummary:
          'Запровадьте автоматизовані перевірки перед оновленням, що валідують увімкнений Flex `predownload`, активний WAN QoS shaping, поетапні хвилі по сайтах і позазмінні вікна CAB.'
      }
    },
    {
      title: 'Wstępne pobieranie obrazu AP wysyca WAN 50 Mbps fabryki — brak FlexConnect Efficient Upgrade',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Niezaplanowane dzienne (na zmianie) pobieranie wstępne obrazu AP ruszyło na 65 FlexConnect AP zdalnej fabryki `PL-PLT02` (`50 Mbps` MPLS WAN). W ciągu 3 minut opóźnienie WMS ERP wzrosło z `18 ms -> 420 ms`, a rozmowy VoIP zerwały się (`100%` wysycenia WAN).',
        reportedTopology:
          '`HQ C9800` -> `50 Mbps MPLS WAN (no bulk CAPWAP QoS cap)` -> `PL-PLT02` (`65x` FlexConnect AP, tylko **2 modele**: `C9120AXI` & `C9136I`).',
        initialConstraints:
          'NIGDY nie wywołuj `ap image swap` / `reload` w środku zmiany! Zatrzymaj aktywne wysycenie bezpiecznie, nie ruszając uruchomionych obrazów AP.'
      },
      stage2Probes: {
        'wifi190-probe-img': {
          label: 'Sprawdź status pobierania wstępnego obrazów AP oraz ustawienie `predownload` (Efficient Upgrade) w Flex Profile',
          analysis:
            'Wysoki sygnał przyczyny głównej (+2 min MTTR): bez FlexConnect **Efficient Upgrade (`predownload` włączonego w Flex Profile)** każdy AP pobierał obraz bezpośrednio przez 50 Mbps WAN zamiast wybrać po 1 Primary AP na model i replikować lokalnie przez Gigabit LAN!'
        },
        'wifi190-probe-qos': {
          label: 'Sprawdź liczniki QoS wyjściowego routera WAN i zweryfikuj skok opóźnień',
          analysis:
            'Wysoki sygnał potwierdzenia (+2 min MTTR): nieograniczony masowy transfer CAPWAP na łączu `50 Mbps` bez replikacji peer `predownload` ani kształtowania QoS bulk spowodował natychmiastowe zagłodzenie VoIP/ERP w całej fabryce.'
        },
        'wifi190-probe-swap': {
          label: 'Wykonaj `ap image swap` i `reload` AP, aby „szybciej opróżnić zablokowaną kolejkę pobierania”',
          analysis:
            'Katastrofalny błąd (+22 min MTTR): swap/reload w trakcie pobierania zmienia wysycenie pasma WAN w całkowity blackout Wi-Fi w fabryce.'
        }
      },
      stage3Hypotheses: {
        'wifi190-hyp-1': {
          label: 'FlexConnect Efficient Upgrade (`predownload` w Flex Profile) jest wyłączone, przez co wszystkie 65 AP (zaledwie 2 modele) jednocześnie pobierają obrazy przez `50 Mbps` WAN bez żadnego limitu QoS.',
          feedback:
            'Potwierdzone: `show ap image` (65 równoległych pobrań WAN), wyłączony Flex `predownload` oraz zapchana domyślna kolejka WAN w pełni wyjaśniają skok opóźnień.'
        },
        'wifi190-hyp-2': {
          label: 'Uruchomienie `ap image predownload abort` natychmiast restartuje każdy punkt dostępowy.',
          feedback:
            'Obalone: `ap image predownload abort` bezpiecznie anuluje aktywne transfery bez zmiany uruchomionych obrazów i bez restartu AP.'
        },
        'wifi190-hyp-3': {
          label: 'Każdy model AP wymaga osobnego łącza 1 Gbps MPLS do bezpiecznego pobierania wstępnego.',
          feedback:
            'Obalone: Efficient Image Upgrade redukuje ruch WAN z `65x` do **`2x`** (~280 MB łącznie), co bez problemu mieści się na `50 Mbps` poza zmianą z QoS!'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi190-act-safe': {
            label: 'Natychmiast uruchom **`ap image predownload abort`** na C9800 (zatrzymuje transfery bez żadnego restartu AP!), sprawdź powrót opóźnienia WAN do `18 ms`. Następnie na stałe włącz **`predownload`** (Efficient Image Upgrade) w `PL-PLT02-FLEX`, zastosuj kształtowanie QoS bulk/scavenger na WAN i zaplanuj pobieranie wstępne wyłącznie poza szczytem (falami na oddziały).',
            feedback:
              'Właściwe awaryjne zatrzymanie + naprawa architektoniczna: przywraca WMS/VoIP w sekundy bez rozłączenia ani jednego AP i zmniejsza przyszły ruch WAN o ~97%!'
          },
          'wifi190-act-wait': {
            label: 'Poczekaj 45 minut w szczycie zmiany, aż wszystkie 9.1 GB zakończą pobieranie.',
            feedback:
              'Zostawia przekroczenia czasu ERP i zerwane trunki VoIP niszczące produkcję przez niemal godzinę.'
          },
          'wifi190-act-shutdown-wan': {
            label: 'Tymczasowo wyłącz interfejs MPLS fabryki, aby zatrzymać AP.',
            feedback:
              'Odcina CAŁY ruch ERP, VoIP i zarządzania dla całej fabryki!'
          }
        },
        preconditions: [
          'Zweryfikuj, czy zdalne AP są przypięte do jawnego niedomyślnego Site Tag (`PL-PLT02-SITE`, `no local-site`) wskazującego `PL-PLT02-FLEX` (Efficient Upgrade wymaga poprawnej struktury Flex/Site Tag).',
          'Potwierdź, że lokalny przełącznik L2 w fabryce zezwala na lokalną replikację peer TFTP w tym samym VLAN-ie między AP tego samego modelu.'
        ],
        riskWarning:
          'Nigdy nie planuj masowego pobierania wstępnego obrazów AP na ograniczonych łączach WAN podczas szczytowych zmian produkcyjnych — zawsze upewnij się, że `predownload` jest aktywny i rozłożony w czasie.',
        preventionSummary:
          'Wymuszaj automatyczne testy przed aktualizacją sprawdzające włączony Flex `predownload`, aktywne kształtowanie WAN QoS, etapowe fale lokalizacji i okna CAB poza zmianami.'
      }
    }
  );
})();
