// Batch 5C.2 Catalyst Center 4-Stage Troubleshooting Simulator Localization (Part 2: Scenarios 141–155)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and reg().
// Preserves CLI commands, API paths, JSON keys, Cisco IOS-XE & Catalyst Center identifiers in English.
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

  // 141
  reg(
    'catc-sim-health-score-degrade',
    {
      title: 'Різке падіння бала здоровʼя (`10 -> 4`) виявляє CRC на оптиці та втрачений блок живлення PSU',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Комутатор `BE-S03-ACC05` (`10.246.3.15`) впав із Health Score `10` до `4` в Assurance (`Critical Data Plane / Availability`). Ping рівний, тому NOC сумнівається, чи є загроза.',
        reportedTopology:
          '`BE-S03-ACC05` (`Catalyst 9300-48P` Stack) -> `Te1/1/1 & Te2/1/1 Port-Channel 1` -> `BE-S03-CORE01`.',
        initialConstraints:
          'Перевірте PSU, температуру й оптичний DOM ДО того, як відключати робочі порти.'
      },
      stage2Probes: {
        'catc141-probe-hw': {
          label: 'Дослідити Issue в Device 360 + CLI `show interfaces Te1/1/1 transceiver detail` і `show environment power all`',
          analysis:
            'Високий сигнал (+2 хв MTTR): ping приховував подвійну фізичну відмову — брудну/деградовану оптику `Te1/1/1` (`-16.8 dBm` Rx + шторм 450 CRC/хв) ТА збій PSU 1B (44 PoE+ AP висять без резервного живлення N+0)!'
        },
        'catc141-probe-reload': {
          label: 'Негайно перезавантажити `BE-S03-ACC05` із GUI',
          analysis:
            'Шкідливо (+12 хв MTTR): ребут створив 8-хвилинний простій і жодним чином не виправив брудний конектор LC чи згорілий блок PSU.'
        }
      },
      stage3Hypotheses: {
        'catc141-hyp-1': {
          label: 'Оптична деградація (`-16.8 dBm` Rx + CRC на `Te1/1/1`) разом із втратою блоку живлення `PSU 1B` опустили здоровʼя з `10` до `4`, поки жива гілка `Te2/1/1` маскувала збій від простого ICMP ping.',
          feedback:
            'Підтверджено метриками DOM і `show env power` у Device 360.'
        },
        'catc141-hyp-2': {
          label: 'Помилковий Dead-таймер OSPF викликав флуктуацію маршрутів.',
          feedback:
            'Спростовано: низька оптична потужність та помилка PSU є апаратними несправностями L1/Power.'
        },
        'catc141-hyp-3': {
          label: 'Алгоритм Assurance випадково знижує бали щопонеділка.',
          feedback:
            'Спростовано: індикатори реагують на реальні лічильники CRC і апаратні тривоги PSU.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc141-act-safe': {
            label: 'Спочатку перевірити, що `Te2/1/1` стабільно `(P)`, адміністративно вимкнути (`shutdown`) ЛИШЕ битий `Te1/1/1` всередині `Po1` (миттєво припинивши втрату 35% пакетів), замінити/почистити патч-корд/SFP+ і PSU 1B, переконатись у `0` CRC та повернути лінк.',
            feedback:
              'Точкове хірургічне втручання: усуває втрату кадрів на `Te2/1/1` миттєво до прибуття запчастин.'
          },
          'catc141-act-no-po': {
            label: 'Видалити `interface Port-channel 1` глобально.',
            feedback:
              'Миттєво рубає обидва аплінки й відрізає весь поверх!'
          },
          'catc141-act-ignore': {
            label: 'Ігнорувати бал `4`, доки користувачі масово не зателефонують у Helpdesk.',
            feedback:
              'Залишає шафу без резерву живлення і псує кожен третій кадр на активному каналі.'
          }
        },
        preconditions: [
          'Підтвердьте `Bundled (P)` та чисті лічильники на вцілілому `Te2/1/1` ДО вимкнення `Te1/1/1`.',
          'Візьміть сумісний запасний SFP-10G та блок PSU перед виїздом на обʼєкт.'
        ],
        riskWarning:
          'Ніколи не гасіть лінк EtherChannel, доки не перевірите здоровʼя та DOM іншого активного учасника `show etherchannel summary`!',
        preventionSummary:
          'Налаштуйте проактивні тривоги на падіння DOM (`Rx < -12 dBm`), зростання CRC і втрату резерву живлення PSU.'
      }
    },
    {
      title: 'Spadek wskaźnika zdrowia (`10 -> 4`) ujawnia błędy CRC na światłowodzie oraz awarię zasilacza PSU',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Przełącznik `BE-S03-ACC05` (`10.246.3.15`) spadł z oceny `10` na `4` w Assurance (`Critical Data Plane / Availability`). Ping odpowiada równo, więc NOC nie wie, czy to groźna usterka.',
        reportedTopology:
          '`BE-S03-ACC05` (`Catalyst 9300-48P` Stack) -> `Te1/1/1 & Te2/1/1 Port-Channel 1` -> `BE-S03-CORE01`.',
        initialConstraints:
          'Zweryfikuj warstwy zasilania, środowiska i optyki DOM przed wyłączaniem działających portów.'
      },
      stage2Probes: {
        'catc141-probe-hw': {
          label: 'Sprawdź szczegóły problemu w Device 360 oraz `show interfaces Te1/1/1 transceiver detail` i `show env power all`',
          analysis:
            'Wysoki sygnał (+2 min MTTR): ping maskował podwójną usterkę fizyczną — zabrudzone/uszkodzone łącze `Te1/1/1` (`-16.8 dBm` Rx + 450 CRC/min) ORAZ uszkodzony PSU 1B (44 AP PoE+ bez redundancji N+0)!'
        },
        'catc141-probe-reload': {
          label: 'Zrestartuj `BE-S03-ACC05` z poziomu GUI',
          analysis:
            'Szkodliwe i bezskuteczne (+12 min MTTR): restart wywołał 8-minutową przerwę, a nie naprawił brudnego złącza LC ani zepsutego zasilacza.'
        }
      },
      stage3Hypotheses: {
        'catc141-hyp-1': {
          label: 'Degradacja optyki (`-16.8 dBm` Rx + CRC na `Te1/1/1`) oraz awaria zasilacza `PSU 1B` obniżyły ocenę zdrowia (`10 -> 4`), podczas gdy żywy `Te2/1/1` ukrywał usterkę przed pingiem.',
          feedback:
            'Potwierdzone przez Device 360 oraz pomiary DOM i `show env power`.'
        },
        'catc141-hyp-2': {
          label: 'Błędny timer Dead OSPF wywołał niestabilność trasowania.',
          feedback:
            'Obalone: niska moc Rx i usterka PSU to konkretne awarie sprzętowe L1/Zasilania.'
        },
        'catc141-hyp-3': {
          label: 'Assurance losowo obniża oceny w poniedziałki.',
          feedback:
            'Obalone: spadek wynika bezpośrednio z rosnących liczników CRC i alarmu PSU.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc141-act-safe': {
            label: 'Najpierw sprawdź czystą pracę `Te2/1/1 (P)`, wyłącz (`shutdown`) WYŁĄCZNIE zdegradowany `Te1/1/1` w `Po1` (natychmiast kończąc gubienie ramek), wyczyść światłowód/wymień SFP+ i PSU 1B, sprawdź brak CRC i podnieś link.',
            feedback:
              'Precyzyjna naprawa operacyjna: eliminuje utratę pakietów od ręki przed wymianą sprzętu.'
          },
          'catc141-act-no-po': {
            label: 'Skasuj `interface Port-channel 1` globalnie.',
            feedback:
              'Odcina OBA uplinki i całe piętro!'
          },
          'catc141-act-ignore': {
            label: 'Zignoruj ocenę `4`, dopóki użytkownicy nie zgłoszą awarii.',
            feedback:
              'Zostawia szafę bez zapasowego zasilacza i gubi ruch w połowie hasha LACP.'
          }
        },
        preconditions: [
          'Potwierdź stan `Bundled (P)` i czyste liczniki na drugim łączu `Te2/1/1` PRZED wyłączeniem `Te1/1/1`.',
          'Przygotuj zapasowy moduł SFP-10G oraz zasilacz przed wysłaniem technika.'
        ],
        riskWarning:
          'Nigdy nie wyłączaj odnogi EtherChannel bez upewnienia się, że pozostały link ma status `(P)` i zdrowe parametry DOM!',
        preventionSummary:
          'Konfiguruj alerty progowe na moc DOM (`Rx < -12 dBm`), przyrost CRC i utratę redundancji PSU.'
      }
    }
  );

  // 142
  reg(
    'catc-sim-swim-dist-fail',
    {
      title: 'Збій SWIM Distribution до перезавантаження: нестача місця на `flash-2:` і блок на фаєрволі',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Денна фаза SWIM Distribution (`cat9k_iosxe.17.12.04.SPA.bin`, `1.24 GB`) впала на 14 комутаторах у `IT-S02` із статусом `Distribution Failed`. Команда побоюється, що світчі вже пішли в ребут.',
        reportedTopology:
          '`CatC SWIM Repo` -> `100 Mbps WAN + Firewall` -> `IT-S02` (`14` 3-членних стеків Catalyst 9300).',
        initialConstraints:
          'Жодного втручання в денну роботу заводу (`Distribution Failed` = 0% впливу на трафік); усуньте перешкоди до ночі.'
      },
      stage2Probes: {
        'catc142-probe-swim-error': {
          label: 'Перевірити помилку SWIM, `dir all-filesystems` по кожному члену стека й логи SCP/HTTPS на WAN-фаєрволі',
          analysis:
            'Високий сигнал (+3 хв MTTR): дві чисті передумови — (1) `flash-2:` мала лише 1.4 GB при вимозі `>= 3.1 GB` (`2.5x`), тоді як `flash-1:` мала 4.1 GB; і (2) фаєрвол `IT-S02-FW` різав канали передачі образу!'
        },
        'catc142-probe-activate': {
          label: 'Спробувати обійти Distribution і запустити SWIM Activation напряму',
          analysis:
            'Марна спроба (+6 хв MTTR): правила SWIM FSM блокують активацію пристроїв без перевіреного SHA-512 образу на флеші.'
        }
      },
      stage3Hypotheses: {
        'catc142-hyp-1': {
          label: 'Брак вільного простору на `flash-2:` (`< 2.5x`) і блокування SCP/HTTPS транспорту на WAN-фаєрволі зірвали етап Distribution без жодного впливу на поточний трафік.',
          feedback:
            'Підтверджено перевіркою `all-filesystems` і логами `IT-S02-FW`.'
        },
        'catc142-hyp-2': {
          label: 'Стеки Catalyst 9300 не підтримують SWIM у Catalyst Center.',
          feedback:
            'Спростовано: стеки підтримуються повністю після задоволення `>= 2.5x` flash на кожному юніті.'
        },
        'catc142-hyp-3': {
          label: 'Усі 14 світчів впали в ROMMON посеред дня.',
          feedback:
            'Спростовано: `Distribution Failed` не змінює `boot`-покажчики і не перезавантажує комутатор.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc142-act-safe': {
            label: 'Переконатися у `State == C` (`show install summary`), безпечно очистити неактивні пакети через `install remove inactive` (і старі `crashinfo:`) на всіх членах стека, відкрити SCP/HTTPS до `IT-S02` на фаєрволі, підтвердити `>=2.5x` на КОЖНОМУ флеші та повторити денний Distribution.',
            feedback:
              'Безпечне вирішення: звільняє гігабайти на `flash-1..N` без жодного розриву трафіку.'
          },
          'catc142-act-delete-boot': {
            label: 'Видалити `delete /force flash-2:packages.conf`, щоб миттєво звільнити місце.',
            feedback:
              'Критична диверсія: знищення робочого `packages.conf` покладе Switch #2 у ROMMON!'
          },
          'catc142-act-1000-parallel': {
            label: 'Запустити всі 14 одночасних SCP-копій через 100M WAN без QoS у пікову годину.',
            feedback:
              'Забиває WAN-канал і душить ERP/VoIP — обмежуйте потоки (`<=2`) з DSCP `CS1`.'
          }
        },
        preconditions: [
          'Підтвердіть відсутність `U` (`Uncommitted`) у `show install summary` ДО запуску `install remove inactive`.',
          'Перевірте `>= 2.5x` обʼєму образу на кожному члені стека.'
        ],
        riskWarning:
          'Ніколи вручну не запускайте `delete` щодо поточних `.pkg` або `packages.conf` зі списку `show install summary`!',
        preventionSummary:
          'Запускайте автоматизовану перед-SWIM перевірку (`labs/catc-swim-readiness-engine/`) по ВСІХ флешах (`flash-1..N`), ROMMON і транспортних портах за дні до вікна.'
      }
    },
    {
      title: 'Błąd SWIM Distribution przed restartem: brak miejsca na `flash-2:` i blokada zapory WAN',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Dzienna dystrybucja SWIM (`cat9k_iosxe.17.12.04.SPA.bin`, `1.24 GB`) zawiodła na 14 przełącznikach w `IT-S02` ze stanem `Distribution Failed`. Zespół obawia się, że przełączniki już się zrestartowały.',
        reportedTopology:
          '`CatC SWIM Repo` -> `100 Mbps WAN + Firewall` -> `IT-S02` (`14` 3-elementowych stosów Catalyst 9300).',
        initialConstraints:
          'Zero ingerencji w dzienną produkcję (`Distribution Failed` = brak wpływu na ruch); usuń blokady przed oknem nocnym.'
      },
      stage2Probes: {
        'catc142-probe-swim-error': {
          label: 'Sprawdź błąd zadania SWIM, `dir all-filesystems` na stosie i logi SCP/HTTPS zapory WAN',
          analysis:
            'Wysoki sygnał (+3 min MTTR): dwie przyczyny przed restartem — (1) `flash-2:` ma 1.4 GB wobec wymogu `>= 3.1 GB` (`2.5x`), mimo 4.1 GB na `flash-1:`, oraz (2) zapora `IT-S02-FW` blokuje transfer obrazu!'
        },
        'catc142-probe-activate': {
          label: 'Spróbuj ominąć Distribution i wymusić od razu SWIM Activation',
          analysis:
            'Bezcelowe (+6 min MTTR): reguły FSM blokują aktywację urządzeń bez zweryfikowanego SHA-512 obrazu na flash.'
        }
      },
      stage3Hypotheses: {
        'catc142-hyp-1': {
          label: 'Deficyt pamięci na `flash-2:` (`< 2.5x`) oraz zablokowany transport SCP/HTTPS przez zaporę WAN przerwały Distribution bez najmniejszego zakłócenia transmisji danych.',
          feedback:
            'Potwierdzone przez `all-filesystems` i logi zapory `IT-S02-FW`.'
        },
        'catc142-hyp-2': {
          label: 'Stosy Catalyst 9300 nie wspierają funkcji SWIM.',
          feedback:
            'Obalone: stosy działają poprawnie po spełnieniu `>= 2.5x` pamięci na każdej jednostce.'
        },
        'catc142-hyp-3': {
          label: 'Wszystkie 14 przełączników spadło w dzień do trybu ROMMON.',
          feedback:
            'Obalone: `Distribution Failed` nie zmienia wskaźników rozruchu ani nie wywołuje restartu.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc142-act-safe': {
            label: 'Potwierdź `State == C` w `show install summary`, bezpiecznie usuń stare paczki przez `install remove inactive` (i stare `crashinfo:`) na wszystkich jednostkach, otwórz kanał SCP/HTTPS na `IT-S02-FW`, zweryfikuj `>=2.5x` na każdym dysku i ponów dystrybucję w dzień.',
            feedback:
              'Bezpieczna naprawa: odzyskuje przestrzeń na `flash-1..N` bez żadnego przestoju produkcji.'
          },
          'catc142-act-delete-boot': {
            label: 'Wykonaj `delete /force flash-2:packages.conf`, by szybko odzyskać pamięć.',
            feedback:
              'Katastrofa: skasowanie aktywnego `packages.conf` zrzuci jednostkę #2 w ROMMON przy najbliższym rozruchu!'
          },
          'catc142-act-1000-parallel': {
            label: 'Puść 14 równoległych transferów po łączu 100M bez QoS w godzinach pracy.',
            feedback:
              'Wysyca łącze WAN i dusi ruch ERP/VoIP — ograniczaj transfery (`<=2`) klasą DSCP `CS1`.'
          }
        },
        preconditions: [
          'Sprawdź brak wpisów `U` (`Uncommitted`) w `show install summary` PRZED uruchomieniem `install remove inactive`.',
          'Wymagaj `>= 2.5x` rozmiaru obrazu na każdym członku stosu.'
        ],
        riskWarning:
          'Nigdy nie kasuj ręcznie plików `.pkg` ani `packages.conf` wskazanych w aktywnym `show install summary`!',
        preventionSummary:
          'Automatyzuj wstępny audyt SWIM (`labs/catc-swim-readiness-engine/`) sprawdzający każdy `flash-1..N`, ROMMON i drożność zapory dni przed wdrożeniem.'
      }
    }
  );

  // 143
  reg(
    'catc-sim-swim-activate-fail',
    {
      title: 'SWIM Activation переривається до перезавантаження через режим `BUNDLE` та незакомічений пакет',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'У суботнє вікно в `ES-S01` 6 комутаторів пройшли Distribution чисто, та SWIM Activation одразу видає `Activation Failed` на #4 і #5 до ребута.',
        reportedTopology:
          '`ES-S01-ACC04` & `ES-S01-ACC05` -> `CatC SWIM Activation Wave 1`.',
        initialConstraints:
          'Не пропускайте передумови: переведіть комутатори в чистий зафіксований `Install` режим.'
      },
      stage2Probes: {
        'catc143-probe-mode': {
          label: 'Перевірити `show version | i INSTALL|BUNDLE`, `show boot` та `show install summary`',
          analysis:
            'Високий сигнал (+2 хв MTTR): ACC04 завантажувався в застарілому монолітному режимі `BUNDLE` (`.bin`), а на ACC05 попереднє оновлення так і лишилося в `U` (`Uncommitted`)!'
        },
        'catc143-probe-mtu': {
          label: 'Перевірити OSPF MTU на інтерфейсі аплінка',
          analysis:
            'Низький сигнал (+5 хв MTTR): активація зупинилась локально на перевірці режиму завантаження IOS-XE.'
        }
      },
      stage3Hypotheses: {
        'catc143-hyp-1': {
          label: 'Завантаження у `BUNDLE` (`.SPA.bin`) на ACC04 та незакомічений попередній стан `U` на ACC05 порушили передумови Cisco IOS-XE `Install Mode` для SWIM.',
          feedback:
            'Підтверджено: SWIM вимагає зафіксованого `Install` режиму (`packages.conf`).'
        },
        'catc143-hyp-2': {
          label: 'У Catalyst 9300 скінчилися токени Smart Licensing.',
          feedback:
            'Спростовано: Smart Licensing не блокує `install add/activate`.'
        },
        'catc143-hyp-3': {
          label: 'Контрольна сума образу зіпсувалася в PostgreSQL.',
          feedback:
            'Спростовано: Distribution пройшла SHA-512; CLI прямо показало `BUNDLE` та `U`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc143-act-safe': {
            label: 'На ACC05 за повної справності виконати `install commit`; на ACC04 у схваленому вікні виконати перехід `BUNDLE -> INSTALL` (`boot system flash:packages.conf` + `wr mem` + `install add file ... activate commit`) і пересинхронізувати CatC.',
            feedback:
              'Правильна документаційна процедура переходу до `Install Mode` (`packages.conf` + `State C`).'
          },
          'catc143-act-erase-boot': {
            label: 'Виконати `no boot system` без `write memory`.',
            feedback:
              'Небезпека втрати завантажувача та потрапляння в ROMMON!'
          },
          'catc143-act-skip-commit': {
            label: 'Залишити ACC05 незакоміченим і пропустити оновлення безпеки.',
            feedback:
              'Залишає комутатор заблокованим для всіх подальших патчів.'
          }
        },
        preconditions: [
          'Перевірте `config-register 0x102` і `no boot manual` перед перезавантаженням після конвертації BUNDLE.',
          'Обовʼязково виконайте `write memory` до й після операції.'
        ],
        riskWarning:
          'Конвертація з `BUNDLE` в `Install` перезавантажує комутатор — виконуйте виключно у погодженому вікні обслуговування.',
        preventionSummary:
          'Перевіряйте `mode == INSTALL` і відсутність `Uncommitted` пакетів автоматизованим пре-чеком за тиждень до SWIM.'
      }
    },
    {
      title: 'SWIM Activation przerywa przed restartem przez tryb `BUNDLE` i niezatwierdzony pakiet',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas sobotniego okna w `ES-S01` 6 przełączników przeszło Distribution czysto, lecz Activation od razu zgłasza `Activation Failed` na #4 i #5 przed restartem.',
        reportedTopology:
          '`ES-S01-ACC04` i `ES-S01-ACC05` -> `CatC SWIM Activation Wave 1`.',
        initialConstraints:
          'Nie pomijaj warunków wstępnych — sprowadź oba przełączniki do spójnego trybu `Install`.'
      },
      stage2Probes: {
        'catc143-probe-mode': {
          label: 'Sprawdź `show version | i INSTALL|BUNDLE`, `show boot` i `show install summary`',
          analysis:
            'Wysoki sygnał (+2 min MTTR): ACC04 startował w przestarzałym monolitycznym trybie `BUNDLE` (`.bin`), a ACC05 miał poprzednią instalację pozostawioną jako `U` (`Uncommitted`)!'
        },
        'catc143-probe-mtu': {
          label: 'Sprawdź MTU OSPF na interfejsie uplink',
          analysis:
            'Niski sygnał (+5 min MTTR): aktywacja zatrzymała się na lokalnej weryfikacji stanu pakietów IOS-XE.'
        }
      },
      stage3Hypotheses: {
        'catc143-hyp-1': {
          label: 'Rozruch z pliku `BUNDLE` na ACC04 oraz niezatwierdzony stan `U` na ACC05 łamią wymogi trybu `Install Mode` dla operacji SWIM.',
          feedback:
            'Potwierdzone: SWIM wymaga zatwierdzonego trybu `Install` (`packages.conf`).'
        },
        'catc143-hyp-2': {
          label: 'W Catalyst 9300 wygasły tokeny Smart Licensing.',
          feedback:
            'Obalone: licencjonowanie nie blokuje operacji `install add/activate`.'
        },
        'catc143-hyp-3': {
          label: 'Suma kontrolna obrazu uszkodziła się w PostgreSQL.',
          feedback:
            'Obalone: Distribution przeszło SHA-512; CLI jednoznacznie wskazało `BUNDLE` i `U`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc143-act-safe': {
            label: 'Na ACC05 przy stabilnym ruchu wykonaj `install commit`; na ACC04 w zatwierdzonym oknie skonwertuj `BUNDLE -> INSTALL` (`boot system flash:packages.conf` + `wr mem` + `install add file ... activate commit`) i zsynchronizuj CatC.',
            feedback:
              'Właściwa procedura dokumentacyjna przejścia na `Install Mode` (`packages.conf` + `State C`).'
          },
          'catc143-act-erase-boot': {
            label: 'Wpisz `no boot system` bez zapisania `write memory`.',
            feedback:
              'Grozi utratą poprawnej ścieżki rozruchu i zatrzymaniem w ROMMON.'
          },
          'catc143-act-skip-commit': {
            label: 'Zostaw ACC05 w stanie `U` na stałe i pomiń łatki.',
            feedback:
              'Blokuje przełącznik przed przyszłymi aktualizacjami bezpieczeństwa!'
          }
        },
        preconditions: [
          'Zweryfikuj `config-register 0x102` i `no boot manual` przed restartem konwertowanym z BUNDLE.',
          'Zapisz konfigurację (`write memory`) przed i po operacji.'
        ],
        riskWarning:
          'Konwersja z trybu `BUNDLE` na `Install` wymaga kontrolowanego przeładowania — wykonuj ją wyłącznie w oknie zmian.',
        preventionSummary:
          'Automatycznie kontroluj `mode == INSTALL` oraz brak stanu `Uncommitted` na wiele dni przed kampanią SWIM.'
      }
    }
  );

  // 144
  reg(
    'catc-sim-incomplete-reconnect',
    {
      title: 'Зависання `Reconnection Pending` після SWIM (`Scenario A`: ОС завантажилась, відпав аплінк SFP)',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Комутатор `NL-S04-ACC03` (`10.247.4.13`) 22 хвилини тому пішов на активацію і застряг у `Reconnection Pending` (`Timeout`). Команда підозрює ROMMON-цеглину.',
        reportedTopology:
          '`NL-S04-ACC03` (25G SFP28 `Twe1/1/1 & Twe2/1/1 Po1` -> `C9500-Core`) + OOB стільникова консоль.',
        initialConstraints:
          'Підключіться до OOB-консолі ПЕРШ НІЖ просити ручне вимкнення живлення чи сліпий повтор SWIM!'
      },
      stage2Probes: {
        'catc144-probe-oob': {
          label: 'Перевірити через OOB-консоль `show version`, `show etherchannel`, `show int status` і `show logging`',
          analysis:
            'Вирішальне розрізнення (+3 хв MTTR): це `Scenario A` — світч успішно завантажився в `17.12.04` (ніякого ROMMON!), але посилена перевірка 25G `RS-FEC` на новій версії не підняла лінк `Twe1/1/1 notconnect`!'
        },
        'catc144-probe-powercycle': {
          label: 'Попросити охоронця на складі висмикнути шнури живлення з обох PSU',
          analysis:
            'Марні 15 хв простою та ризик пошкодження ФС: жорстке перевантаження лише знову запустить ту саму 25G FEC несумісність.'
        }
      },
      stage3Hypotheses: {
        'catc144-hyp-1': {
          label: 'Комутатор піднявся у `17.12.4` чисто (`Scenario A`), але неузгоджений режим 25G `FEC` поклав оптичні аплінки `Twe1/1/1` (`notconnect`), ізолювавши шлях повернення до Catalyst Center.',
          feedback:
            'Підтверджено через OOB: запрошення `#` працює на `17.12.4`, а `%TRANSCEIVER`/`notconnect` пояснює втрату звʼязку.'
        },
        'catc144-hyp-2': {
          label: 'Помилка `V-Mismatch` знищила конфігурацію запуску.',
          feedback:
            'Спростовано: на OOB консолі є повний конфіг і імʼя хоста `NL-S04-ACC03#`.'
        },
        'catc144-hyp-3': {
          label: 'Закінчився пул DHCP самого Catalyst Center.',
          feedback:
            'Спростовано: `Loopback0` має статичний IP; фізично не піднявся 25G трансивер.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc144-act-safe': {
            label: 'Негайно зупинити наступні хвилі SWIM (Stop Condition!), через OOB на `NL-S04-ACC03` узгодити `fec auto`/`cl108` відповідно до `C9500-Core` (або замінити/повернути, якщо трансивер несертифікований), підтвердити `Po1 (SU)` та запустити `Sync`.',
            feedback:
              'Швидке хірургічне OOB-відновлення: повертає шафу в роботу за лічені хвилини без повільного перепрошивання по консолі.'
          },
          'catc144-act-retry-swim': {
            label: 'Наосліп натиснути Retry Activation у GUI Catalyst Center.',
            feedback:
              'Неможливо: контролер не має IP-звʼязку з `10.247.4.13`!'
          },
          'catc144-act-switch-bin': {
            label: 'Зносити файли й заливати образ із ROMMON TFTP без огляду `Twe1/1/1`.',
            feedback:
              'Марнує `30–60+` хвилин через консоль, коли IOS-XE уже успішно працює!'
          }
        },
        preconditions: [
          'Перевіряйте доступність OOB-консолі на кожному майданчику ДО активації хвилі.',
          'Призупиніть решту 25G шаф із аналогічними SFP28 до підтвердження сумісності.'
        ],
        riskWarning:
          'Завжди тестуйте реальні партії SFP/SFP28 на цільовій IOS-XE у Canary-пілоті — свіжі релізи нерідко посилюють вимоги `RS-FEC` та DOM!',
        preventionSummary:
          'Перевіряйте оптику у пілоті, гарантуйте робочу OOB-консоль і чітко розділяйте Scenario A (ОС працює, збій мережі) vs Scenario B (`switch:` ROMMON).'
      }
    },
    {
      title: 'Zawieszenie `Reconnection Pending` po SWIM (`Scenario A`: OS wstał, zablokował się uplink SFP)',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Przełącznik `NL-S04-ACC03` (`10.247.4.13`) rozpoczął aktywację 22 minuty temu i tkwi w `Reconnection Pending`. Zespół obawia się zawieszenia w ROMMON.',
        reportedTopology:
          '`NL-S04-ACC03` (25G SFP28 `Twe1/1/1 & Twe2/1/1 Po1` -> `C9500-Core`) + konsola LTE OOB.',
        initialConstraints:
          'Zaloguj się na konsolę OOB PRZED proszeniem ochrony o odcięcie zasilania lub ponawianiem zadań w GUI!'
      },
      stage2Probes: {
        'catc144-probe-oob': {
          label: 'Sprawdź przez OOB: `show version`, `show etherchannel`, `show int status` oraz `show logging`',
          analysis:
            'Kluczowe rozróżnienie (+3 min MTTR): to `Scenario A` — przełącznik bezbłędnie uruchomił `17.12.04` (brak ROMMON!), ale surowsze sprawdzanie `25G RS-FEC` w nowym wydaniu zatrzymało porty `Twe1/1/1` jako `notconnect`!'
        },
        'catc144-probe-powercycle': {
          label: 'Poproś pracownika o wyciągnięcie obu kabli zasilania z zasilaczy',
          analysis:
            'Strata 15 min i ryzyko uszkodzenia flash: twardy restart powtórzy tę samą niezgodność 25G FEC.'
        }
      },
      stage3Hypotheses: {
        'catc144-hyp-1': {
          label: 'System `17.12.4` wystartował poprawnie (`Scenario A`), lecz niezgodność trybu 25G `FEC` zostawiła uplinki `Twe1/1/1` w stanie `notconnect`, zrywając łączność zwrotną z kontrolerem.',
          feedback:
            'Potwierdzone przez OOB: prompt `#` działa na `17.12.4`, a komunikaty `%TRANSCEIVER`/`notconnect` dokładnie wskazują przyczynę.'
        },
        'catc144-hyp-2': {
          label: 'Błąd `V-Mismatch` wymazał konfigurację startową.',
          feedback:
            'Obalone: konsola OOB pokazuje pełną nazwę hosta `NL-S04-ACC03#` i zachowane interfejsy.'
        },
        'catc144-hyp-3': {
          label: 'Wyczerpała się pula DHCP samego Catalyst Center.',
          feedback:
            'Obalone: `Loopback0` używa statycznego IP; problem leży w fizycznej negocjacji 25G.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc144-act-safe': {
            label: 'Natychmiast zatrzymaj kolejne fale SWIM (Stop Condition!), po OOB wyrównaj parametr `fec auto`/`cl108` do `C9500-Core` (lub cofnij przez `install rollback`, jeśli moduł jest nieobsługiwany), sprawdź `Po1 (SU)` i wykonaj `Sync`.',
            feedback:
              'Precyzyjne odzyskanie przez OOB: podnosi szafę w kilka minut bez czasochłonnego ratunku z ROMMON.'
          },
          'catc144-act-retry-swim': {
            label: 'Kliknij na ślepo Retry Activation w UI Catalyst Center.',
            feedback:
              'Niewykonalne: kontroler nie ma nawet łączności IP do `10.247.4.13`.'
          },
          'catc144-act-switch-bin': {
            label: 'Wymaż pamięć i ładuj stary plik przez TFTP w ROMMON bez sprawdzenia `Twe1/1/1`.',
            feedback:
              'Marnuje `30–60+` minut przy działającym już IOS-XE!'
          }
        },
        preconditions: [
          'Zweryfikuj łączność z terminalem OOB przed każdym oknem aktywacji.',
          'Wstrzymaj aktualizacje pozostałych przełączników korzystających z tych samych wkładek SFP28.'
        ],
        riskWarning:
          'Zawsze sprawdzaj posiadane partie wkładki SFP/SFP28 z docelowym IOS-XE w pilocie Canary — nowsze wersje zaostrzają wymogi RS-FEC i DOM!',
        preventionSummary:
          'Testuj kompatybilność optyki w Canary, utrzymuj OOB oraz rozróżniaj Scenario A (OS działa, padła ścieżka) od Scenario B (ROMMON `switch:`).'
      }
    }
  );

  // 145
  reg(
    'catc-sim-post-upgrade-routing-loss',
    {
      title: '`Post-check Failed` після апдейту: управління `Managed`, але відпав OSPF/BGP транзит',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Ядро `DE-S02-CORE01` (`10.242.2.1`) повернулося до статусу `Managed`, але Plant 2 відрізано від ЦОД (`10.250.0.0/16`), а авто-перевірка видала `Post-check Failed`.',
        reportedTopology:
          '`DE-S02-CORE01` (SVL Pair -> OOB Mgmt + WAN BGP/OSPF) -> `HQ DC`.',
        initialConstraints:
          'Швидко знайдіть розбіжність маршрутизації/MTU через pre/post diff без визнання апдейту успішним.'
      },
      stage2Probes: {
        'catc145-probe-routing': {
          label: 'Звірити `show ip ospf neighbor`, `show ip bgp summary`, `show etherchannel` з pre-upgrade базою',
          analysis:
            'Високий сигнал (+2 хв MTTR): керування йшло через резервний/OOB шлях (`Managed`), а основний WAN пір OSPF `Hu1/0/5` застряг в `EXSTART` через розбіжність L3 MTU!'
        },
        'catc145-probe-dhcp-helper': {
          label: 'Переввести `ip helper-address` на користувацьких SVI',
          analysis:
            'Низький сигнал (+6 хв MTTR): локальний DHCP справний; проблема виключно в OSPF сусідстві до ЦОД.'
        }
      },
      stage3Hypotheses: {
        'catc145-hyp-1': {
          label: 'Керування комутатором відновилось (`Managed`), та WAN OSPF застряг у `EXSTART` через розбіжність `ip mtu`, виявлену виключно автоматичною post-check звіркою (`Post-check Failed`).',
          feedback:
            'Підтверджено: диференційна перевірка OSPF миттєво вказала на `EXSTART`, поки `Managed` вводив в оману.'
        },
        'catc145-hyp-2': {
          label: 'Таймер SNMPv3 trap зламав передачу до HQ.',
          feedback:
            'Спростовано: маршрути `10.250.0.0/16` залежать від `FULL` OSPF сусідства.'
        },
        'catc145-hyp-3': {
          label: 'Одночасно трапився split-brain пари Catalyst 9500 SVL.',
          feedback:
            'Спростовано: SVL стабільний; збій точно на рівні OSPF MTU інтерфейсу `Hu1/0/5`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc145-act-safe': {
            label: 'Узгодити `ip mtu` на `Hu1/0/5` (`1500` чи `9000` відповідно до піра і pre-snapshot), перевірити перехід OSPF у `FULL` + `ping ... size 1500 df-bit` і повторно прогнати повний Post-check.',
            feedback:
              'Точне виправлення без зайвого відкату ядра: відновлює `FULL` сусідство за секунди.'
          },
          'catc145-act-mtu-ignore': {
            label: 'Прописати `ip ospf mtu-ignore` наосліп замість узгодження MTU.',
            feedback:
              'Приховує проблему, але породжує чорні діри для великих TLS/БД-пакетів!'
          },
          'catc145-act-signoff': {
            label: 'Закрити роботу, бо Catalyst Center показує `Managed`.',
            feedback:
              'Залишає Plant 2 відрізаним від корпоративного ЦОД!'
          }
        },
        preconditions: [
          'Завжди зберігайте знімки `show ip ospf`, `show bgp` та `show etherchannel` ДО оновлення.',
          'Підтвердьте MTU не лише прапором, а й реальним `df-bit` пінгом.'
        ],
        riskWarning:
          'Застосування `ip ospf mtu-ignore` замість вирівнювання MTU запускає маршрутизацію, але мовчки дропає великі робочі пакети!',
        preventionSummary:
          'Впровадьте автоматичне Pre/Post-порівняння OSPF, BGP, LACP і `df-bit` пінгів у кожному SWIM вікні.'
      }
    },
    {
      title: '`Post-check Failed` po aktualizacji: status `Managed`, lecz padło trasowanie OSPF/BGP do DC',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Rdzeń `DE-S02-CORE01` (`10.242.2.1`) wrócił jako `Managed` po SWIM, lecz Plant 2 nie osiąga podsieci DC (`10.250.0.0/16`), a kontroler zgłosił `Post-check Failed`.',
        reportedTopology:
          '`DE-S02-CORE01` (SVL Pair -> OOB Mgmt + WAN BGP/OSPF) -> `HQ DC`.',
        initialConstraints:
          'Szybko wyizoluj regresję routingu/MTU przez porównanie pre/post przed podpisaniem zakończenia prac.'
      },
      stage2Probes: {
        'catc145-probe-routing': {
          label: 'Porównaj `show ip ospf neighbor`, `show ip bgp summary`, `show etherchannel` z bazą przed zmianą',
          analysis:
            'Wysoki sygnał (+2 min MTTR): zarządzanie przeszło po łączu zapasowym (`Managed`), a główne sąsiedztwo WAN OSPF `Hu1/0/5` utknęło w stanie `EXSTART` z powodu rozbieżności MTU!'
        },
        'catc145-probe-dhcp-helper': {
          label: 'Przekonfiguruj `ip helper-address` na interfejsach użytkowników',
          analysis:
            'Niski sygnał (+6 min MTTR): lokalny DHCP działa; problem dotyczy relacji OSPF do WAN.'
        }
      },
      stage3Hypotheses: {
        'catc145-hyp-1': {
          label: 'Zarządzanie wstało (`Managed`), lecz relacja WAN OSPF ugrzęzła w `EXSTART` przez rozjechane `ip mtu`, wykryte dopiero kontrolą parzystości routingu (`Post-check Failed`).',
          feedback:
            'Potwierdzone: automatyczny diff wykrył brak jednego sąsiada `FULL` mimo statusu `Managed`.'
        },
        'catc145-hyp-2': {
          label: 'Timer pułapek SNMPv3 przerwał transmisję do HQ.',
          feedback:
            'Obalone: trasy `10.250.0.0/16` wymagają działającego stanu `FULL` OSPF.'
        },
        'catc145-hyp-3': {
          label: 'Doszło równocześnie do split-brain pary SVL.',
          feedback:
            'Obalone: para SVL działa poprawnie; awaria dotyczy konkretnie MTU na `Hu1/0/5`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc145-act-safe': {
            label: 'Dopasuj `ip mtu` na `Hu1/0/5` (`1500` lub `9000` zgodnie z peerem i kopią sprzed zmiany), potwierdź powrót OSPF `FULL` + `ping ... size 1500 df-bit` i powtórz cały Post-check.',
            feedback:
              'Precyzyjna naprawa: przywraca pełny routing bez konieczności wycofywania całej wersji IOS-XE.'
          },
          'catc145-act-mtu-ignore': {
            label: 'Wpisz na ślepo `ip ospf mtu-ignore` bez wyrównania MTU.',
            feedback:
              'Ukrywa niezgodność warstwy L3, powodując ciche czarne dziury dla większych ramek TLS/DB!'
          },
          'catc145-act-signoff': {
            label: 'Zamknij zmianę, skoro Catalyst Center pokazuje `Managed`.',
            feedback:
              'Zostawia zakład odcięty od centrali DC!'
          }
        },
        preconditions: [
          'Zapisz `show ip ospf neighbor`, `show bgp summary` oraz `show etherchannel` PRZED aktualizacją.',
          'Sprawdź przechodzenie dużych ramek testem `df-bit` po poprawce.'
        ],
        riskWarning:
          'Wpisanie `ip ospf mtu-ignore` podnosi sąsiedztwo mimo różnicy MTU, wywołując ciche gubienie większych pakietów TCP!',
        preventionSummary:
          'Egzekwuj automatyczne porównanie przed/po (OSPF, BGP, LACP, test `df-bit`) w każdym oknie SWIM.'
      }
    }
  );

  // 146
  reg(
    'catc-sim-template-mismatch',
    {
      title: 'Незахищений цикл Jinja2 поклав магістральний аплінк через BPDU Guard `err-disabled`',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Розгортання стандартного Jinja2-шаблону доступу (`switchport mode access` + `bpduguard enable`) на `UK-S03-ACC02` одразу поклало оптоволоконний аплінк `TenGigabitEthernet1/1/1` (`err-disabled`).',
        reportedTopology:
          '`UK-S03-ACC02` (`C9300-48P`) -> Uplink `Te1/1/1` Trunk -> `Core`.',
        initialConstraints:
          'Миттєво відновіть `Te1/1/1` і закріпіть у Jinja2 жорсткий фільтр проти аплінків.'
      },
      stage2Probes: {
        'catc146-probe-jinja-diff': {
          label: 'Перевірити згенерований Template Preview CLI, `show interfaces status` та архівні чекпоінти',
          analysis:
            'Високий сигнал (+2 хв MTTR): цикл `{% for port in __interface %}` без перевірки слоту чи опису прогнав `bpduguard` по магістралі `Te1/1/1`; збережений снапшот лежить на `flash:pre-tpl-push.cfg`!'
        },
        'catc146-probe-clear-cdp': {
          label: 'Видалити налаштування NetFlow на комутаторі',
          analysis:
            'Марна проба (+7 хв MTTR): збій спричинив бездумний шаблон інтерфейсів на аплінку.'
        }
      },
      stage3Hypotheses: {
        'catc146-hyp-1': {
          label: 'Відсутність фільтрів аплінків у циклі Jinja2 застосувала `switchport mode access` + `bpduguard enable` просто на транковий порт `Te1/1/1`, спрацювавши в `err-disable`.',
          feedback:
            'Підтверджено: невідфільтрований цикл зачепив модуль `1/1/*` без перегляду Preview Diff.'
        },
        'catc146-hyp-2': {
          label: 'Jinja2 ламає SSH RSA-ключі на C9300.',
          feedback:
            'Спростовано: SSH живий через OOB; випав лише `Te1/1/1` від BPDU Guard.'
        },
        'catc146-hyp-3': {
          label: 'Apache Velocity блокує шаблони Jinja2 на C9300.',
          feedback:
            'Спростовано: Catalyst Center коректно рендерить Jinja2 за обраної мови шаблону.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc146-act-safe': {
            label: 'По OOB відкотити світч за `<30 сек` через `configure replace flash:pre-tpl-push.cfg force`, перевести шаблон у Draft, додати жорстке виключення слотів аплінків (`"/0/"` і `!UPLINK/Port-Channel`), перевірити Template Preview на різних PID і спершу випробувати на лабораторії.',
            feedback:
              'Атомарний відкат + надійне виправлення логіки шаблону на майбутнє.'
          },
          'catc146-act-disable-bpdu': {
            label: 'Вимкнути `bpduguard` глобально по всій мережі.',
            feedback:
              'Руйнує захист від петель L2 і навіть не повертає `switchport mode trunk` на `Te1/1/1`!'
          },
          'catc146-act-push-again': {
            label: 'Викотити той самий шаблон на ще 20 комутаторів.',
            feedback:
              'Зупиняє ще 20 шаф по всьому заводу!'
          }
        },
        preconditions: [
          'Знімайте `archive` / `copy run flash:` перед тестом будь-яких нових Day-N шаблонів.',
          'Інспектуйте кожен рядок у **Template Preview** до натискання Deploy.'
        ],
        riskWarning:
          'Ніколи не запускайте інтерфейсні цикли без виключення аплінків (`Te1/1/*`, `Twe1/1/*`, `Port-Channel`) і попереднього Preview Diff!',
        preventionSummary:
          'Додайте явні фільтри аплінків, CI-лінтер шаблонів, обовʼязковий **Template Preview** та збережений `archive` снапшот.'
      }
    },
    {
      title: 'Niezabezpieczona pętla Jinja2 zrzuciła trunk uplinkowy przez BPDU Guard `err-disabled`',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Wdrożenie szablonu Jinja2 portów dostępowych (`switchport mode access` + `bpduguard enable`) na `UK-S03-ACC02` natychmiast odcięło uplink światłowodowy `TenGigabitEthernet1/1/1` (`err-disabled`).',
        reportedTopology:
          '`UK-S03-ACC02` (`C9300-48P`) -> Uplink `Te1/1/1` Trunk -> `Core`.',
        initialConstraints:
          'Natychmiast przywróć `Te1/1/1` i wprowadź w Jinja2 ścisłą ochronę interfejsów szkieletowych.'
      },
      stage2Probes: {
        'catc146-probe-jinja-diff': {
          label: 'Sprawdź wyrenderowany CLI w Template Preview, `show interfaces status` i archiwalne kopie',
          analysis:
            'Wysoki sygnał (+2 min MTTR): pętla `{% for port in __interface %}` bez warunku wykluczyła `Te1/1/1` z trunku i nałożyła `bpduguard`; czysta kopia leży na `flash:pre-tpl-push.cfg`!'
        },
        'catc146-probe-clear-cdp': {
          label: 'Usuń wpisy NetFlow na przełączniku',
          analysis:
            'Nieprzydatne (+7 min MTTR): awarię wywołała niefiltrowana pętla portów na uplinku.'
        }
      },
      stage3Hypotheses: {
        'catc146-hyp-1': {
          label: 'Brak filtrów uplinków w Jinja2 zastosował konfigurację dostępową (`bpduguard`) na trunku `Te1/1/1`, powodując natychmiastowy `err-disable`.',
          feedback:
            'Potwierdzone: pętla objęła moduł uplinkowy `1/1/*`, a wdrożenie pominięto bez weryfikacji Preview Diff.'
        },
        'catc146-hyp-2': {
          label: 'Jinja2 psuje klucze SSH RSA na C9300.',
          feedback:
            'Obalone: SSH działa przez OOB; spadł konkretnie `Te1/1/1` po odebraniu BPDU.'
        },
        'catc146-hyp-3': {
          label: 'Apache Velocity blokuje wykonanie Jinja2.',
          feedback:
            'Obalone: Catalyst Center renderuje Jinja2 poprawnie przy wybranym typie szablonu.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc146-act-safe': {
            label: 'Przez OOB cofnij konfigurację w `<30s` komendą `configure replace flash:pre-tpl-push.cfg force`, cofnij szablon do Draft, dodaj wyraźne filtry portów dostępowych (`"/0/"` + pominięcie `UPLINK/Port-Channel`), sprawdź Template Preview na różnych PID i przetestuj na laboratorium.',
            feedback:
              'Atomowy rollback oraz trwałe wyeliminowanie błędu w kodzie szablonu.'
          },
          'catc146-act-disable-bpdu': {
            label: 'Wyłącz globalnie `bpduguard` w całej sieci.',
            feedback:
              'Niszczy ochronę przed pętlami L2 i nawet nie odtwarza `switchport mode trunk` na `Te1/1/1`!'
          },
          'catc146-act-push-again': {
            label: 'Wdróż ten sam szablon na kolejnych 20 przełącznikach.',
            feedback:
              'Odłącza kolejne 20 szaf na produkcji!'
          }
        },
        preconditions: [
          'Wykonuj `archive` / `copy run flash:` przed testem każdego nowego szablonu Day-N.',
          'Sprawdzaj wygenerowany kod w **Template Preview** przed wdrożeniem.'
        ],
        riskWarning:
          'Nigdy nie puszczaj dynamicznych pętli portów bez wykluczeń uplinków (`Te1/1/*`, `Twe1/1/*`, `Port-Channel`) ani bez inspekcji Preview Diff!',
        preventionSummary:
          'Wymuszaj jawne wykluczenia uplinków w Jinja2, automatyczne linstery CI, podgląd **Template Preview** i kopie zapasowe `archive`.'
      }
    }
  );

  // 147
  reg(
    'catc-sim-pnp-onboarding-fail',
    {
      title: 'Zero-Touch PnP зависає через помилку DHCP Option 43 та довіри CA сертифіката',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          '6 нових заводських `C9300-48P` завантажуються в новому корпусі, отримують IP по DHCP, проте не зʼявляються в черзі PnP Catalyst Center.',
        reportedTopology:
          '`Factory-New C9300` -> `Staging VLAN 99 DHCP` -> `CatC Enterprise VIP 10.255.10.50:443`.',
        initialConstraints:
          'Підключіть через безпечний HTTPS PnP без відкриття незашифрованого HTTP чи постійного відключення перевірки CA.'
      },
      stage2Probes: {
        'catc147-probe-pnp-console': {
          label: 'Переглянути логи агента PnP (`show pnp trace`, `show pnp internal errors`) та рядок Option 43',
          analysis:
            'Високий сигнал (+3 хв MTTR): Option 43 мав опечатку порту/режиму (`5A1D;B2;K4;...;J80`), ПЛЮС комутатор не довіряв приватному CA контролера перед підключенням!'
        },
        'catc147-probe-ise-mab': {
          label: 'Перевірити Cisco ISE Live Logs щодо бездротового MAB',
          analysis:
            'Низький сигнал (+6 хв MTTR): мережевий порт працює й видав DHCP IP — PnP застрягло на Option 43 / TLS.'
        }
      },
      stage3Hypotheses: {
        'catc147-hyp-1': {
          label: 'Неправильний рядок DHCP `Option 43` (`J80` замість `K4;J443`) і брак довіри CA/попереднього PnP Claim заблокували call-home підключення до контролера.',
          feedback:
            'Підтверджено логами `show pnp trace`.'
        },
        'catc147-hyp-2': {
          label: 'Заводські Catalyst 9300 випускаються з вимкненим агентом PnP.',
          feedback:
            'Спростовано: чисті світчі без startup-config одразу запускають PnP Autoinstall.'
        },
        'catc147-hyp-3': {
          label: 'PnP не працює до запуску OSPF.',
          feedback:
            'Спростовано: PnP стартує по базовому DHCP IP і шлюзу за замовчуванням.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc147-act-safe': {
            label: 'Виправити DHCP Option 43 на `5A1N;B2;K4;I10.255.10.50;J443`, забезпечити валідний ланцюжок сертифікатів / довіру PnP, попередньо додати серійні номери у PnP Claims із мінімальним Day-0 шаблоном (`SSH + Loopback0`) та оновити DHCP-лізи.',
            feedback:
              'Правильний zero-touch запуск із безпечним TLS та мінімальним початковим Day-0 профілем.'
          },
          'catc147-act-telnet-pnp': {
            label: 'Перевести корпоративний PnP на незашифрований HTTP порт 80 назавжди.',
            feedback:
              'Критичний ризик перехоплення облікових даних Day-0 по відкритому каналу.'
          },
          'catc147-act-full-dayn': {
            label: 'Прикріпити весь 500-рядковий ACL/QoS Day-N конфіг одразу в Day-0 PnP Claim.',
            feedback:
              'Високий ризик заблокувати керування до завершення маршрутизації та приєднання до сайту.'
          }
        },
        preconditions: [
          'Протестуйте Option 43 спочатку на одному стендовому комутаторі перед виїздом.',
          'Переконайтеся, що серійники (`FOC...`) вірно занесено у PnP Claims.'
        ],
        riskWarning:
          'Тримайте Day-0 PnP шаблони мінімальними (Mgmt, Loopback0, SSH/TACACS, базовий маршрут); важкі Day-N шаблони накладайте окремо після переходу в `Managed`.',
        preventionSummary:
          'Стандартизуйте DHCP `Option 43` під усі регіональні staging-VLAN і розділяйте Day-0 проти Day-N.'
      }
    },
    {
      title: 'Zero-Touch PnP zatrzymuje się przez błędny DHCP Option 43 oraz brak zaufania CA',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          '6 fabrycznie nowych przełączników `C9300-48P` pobiera IP z DHCP, lecz nigdy nie pojawia się w kolejce PnP Catalyst Center.',
        reportedTopology:
          '`Factory-New C9300` -> `Staging VLAN 99 DHCP` -> `CatC Enterprise VIP 10.255.10.50:443`.',
        initialConstraints:
          'Uruchom bezpieczne wdrożenie HTTPS PnP bez otwierania nieszyfrowanego HTTP ani wyłączania weryfikacji CA na stałe.'
      },
      stage2Probes: {
        'catc147-probe-pnp-console': {
          label: 'Sprawdź logi agenta PnP (`show pnp trace`, `show pnp internal errors`) i zapis Option 43',
          analysis:
            'Wysoki sygnał (+3 min MTTR): Option 43 zawierał błędny tryb/port (`5A1D;B2;K4;...;J80`), ORAZ przełącznik nie ufał prywatnemu CA kontrolera przy uścisku TLS!'
        },
        'catc147-probe-ise-mab': {
          label: 'Szukaj logów Wi-Fi MAB w Cisco ISE Live Logs',
          analysis:
            'Niski sygnał (+6 min MTTR): port przydzielił DHCP poprawnie — problem leży w Option 43 oraz TLS PnP.'
        }
      },
      stage3Hypotheses: {
        'catc147-hyp-1': {
          label: 'Błędny ciąg DHCP `Option 43` (`J80` zamiast `K4;J443`) wraz z problemem zaufania CA/rejestracji zablokowały bezpieczne połączenie PnP.',
          feedback:
            'Potwierdzone przez ślad diagnostyczny `show pnp trace`.'
        },
        'catc147-hyp-2': {
          label: 'Fabryczne Catalyst 9300 mają domyślnie wyłączonego agenta PnP.',
          feedback:
            'Obalone: czyste przełączniki bez startup-config automatycznie startują PnP Autoinstall.'
        },
        'catc147-hyp-3': {
          label: 'PnP wymaga wcześniejszego uruchomienia OSPF.',
          feedback:
            'Obalone: PnP używa wyłącznie bazowego adresu DHCP i trasy domyślnej.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc147-act-safe': {
            label: 'Popraw DHCP Option 43 na `5A1N;B2;K4;I10.255.10.50;J443`, dopasuj zaufany łańcuch certyfikatów PnP, zarejestruj numery seryjne w PnP Claims z minimalnym szablonem Day-0 (`SSH + Loopback0`) i odśwież dzierżawę DHCP.',
            feedback:
              'Poprawne wdrożenie zero-touch z zachowaniem pełnego bezpieczeństwa TLS.'
          },
          'catc147-act-telnet-pnp': {
            label: 'Przełącz firmowe PnP na stałe na otwarty protokół HTTP (port 80).',
            feedback:
              'Poważna luka wystawiająca hasła i konfigurację Day-0 jawnym tekstem.'
          },
          'catc147-act-full-dayn': {
            label: 'Dołącz cały 500-liniowy szablon ACL/QoS Day-N bezpośrednio do Day-0 PnP Claim.',
            feedback:
              'Wysokie ryzyko utraty dostępu zarządzającego w trakcie początkowego uruchamiania.'
          }
        },
        preconditions: [
          'Zweryfikuj ciąg Option 43 najpierw na jednym przełączniku w pracowni.',
          'Upewnij się, że numery seryjne (`FOC...`) są poprawnie przypisane w PnP Claims.'
        ],
        riskWarning:
          'Utrzymuj szablony Day-0 PnP maksymalnie skromne (`Mgmt + SSH + Routing`); rozbudowane reguły Day-N wdrażaj później przez Provisioning!',
        preventionSummary:
          'Standaryzuj wpisy DHCP `Option 43` dla podsieci rozruchowych oraz rozdzielaj etapy Day-0 od Day-N.'
      }
    }
  );

  // 148
  reg(
    'catc-sim-stale-lldp-topology',
    {
      title: 'Топологія показує фантомний старий світч `OLD-SW99` і реальну деградацію `100M` на оптиці',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Візуалізація малює лінк до вже списаного `OLD-SW99`, А ТАКОЖ підсвічує падіння швидкості `100 Mbps / Half-Duplex` на оптоволоконному транку `Gi1/0/24`.',
        reportedTopology:
          '`PL-S05-ACC01` <-> `CORE01` (робочий лінк) проти кешу `OLD-SW99` + некерований медіаконвертер.',
        initialConstraints:
          'Відділіть справжню деградацію L1 від застарілого кешу графа перед фізичним втручанням.'
      },
      stage2Probes: {
        'catc148-probe-lldp': {
          label: 'Перевірити `show lldp neighbors detail`, `show interfaces Gi1/0/24` та API `/physical-topology`',
          analysis:
            'Дві незалежні знахідки (+2 хв MTTR): `OLD-SW99` справді є застарілим кешем (відсутній у живому LLDP!), АЛЕ `100Mb/s` на `Gi1/0/24` — ЦЕ РЕАЛЬНА L1-аномалія швидкості через автоузгодження з медіаконвертером!'
        },
        'catc148-probe-bgp': {
          label: 'Перевірити `show ip bgp neighbors` на маршрутизаторі WAN',
          analysis:
            'Низький сигнал (+5 хв MTTR): BGP не бере участі у L2 CDP/LLDP топології.'
        }
      },
      stage3Hypotheses: {
        'catc148-hyp-1': {
          label: 'Фантомне ребро `OLD-SW99` викликав застарілий кеш контролера, тоді як `100Mb/s` на `Gi1/0/24` — справжня фізична деградація L1 на стику з конвертером.',
          feedback:
            'Підтверджено: живий `show lldp` виключив `OLD-SW99`, а `show interfaces` підтвердив 100M.'
        },
        'catc148-hyp-2': {
          label: 'LLDP завжди менш точний за `traceroute` для комутаторів L2.',
          feedback:
            'Спростовано: комутатори L2 не зменшують TTL і не відображаються у `traceroute`.'
        },
        'catc148-hyp-3': {
          label: 'Catalyst 9300 урізав усі 1G порти до `100M`.',
          feedback:
            'Спростовано: проблема ізольована на одному порту `Gi1/0/24`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc148-act-safe': {
            label: 'Запустити Resync топології на `PL-S05-ACC01` (прибравши фантомний `OLD-SW99`), у короткому вікні синхронізувати `speed auto` симетрично з обох кінців/замінити конвертер до `1000Mb/s Full` та звірити в `catc-topology-graph-builder`.',
            feedback:
              'Грамотне розрізнення застарілого графа від реального вузького місця L1.'
          },
          'catc148-act-hardcode-half': {
            label: 'Примусово прописати `speed 100` і `duplex full`, щоб сховати тривогу.',
            feedback:
              'Залишає 10-кратне падіння швидкості й провокує дуплекс-конфлікт!'
          },
          'catc148-act-lldp-off': {
            label: 'Вимкнути `lldp run` та `cdp run` по всьому кампусу.',
            feedback:
              'Осліплює топологію та ламає `LLDP-MED` для телефонів PoE!'
          }
        },
        preconditions: [
          'Завжди перевіряйте `show cdp/lldp` напряму на портах ДО фізичного розʼєднання кабелів.',
          'Забезпечуйте симетричний `auto` на обох кінцях гігабітної оптики/міді.'
        ],
        riskWarning:
          'Фіксація `speed`/`duplex` лише з одного боку за ввімкненого `auto` на іншому кінці створює дуплексні колізії та втрату пакетів!',
        preventionSummary:
          'Запускайте аудит графа (`labs/catc-topology-graph-builder/`) для пошуку однобічних LLDP-сусідів і знижених швидкостей `<1G`.'
      }
    },
    {
      title: 'Topologia pokazuje widmowy stary switch `OLD-SW99` oraz realną degradację `100M` na łączu',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Graf sieci rysuje link do wycofanego `OLD-SW99`, ORAZ raportuje spadek prędkości do `100 Mbps / Half-Duplex` na łączu szkieletowym `Gi1/0/24`.',
        reportedTopology:
          '`PL-S05-ACC01` <-> `CORE01` (działający link) vs bufor `OLD-SW99` + konwerter mediów.',
        initialConstraints:
          'Odróżnij fizyczną usterkę L1 od nieświeżego bufora topologii przed ruszaniem okablowania.'
      },
      stage2Probes: {
        'catc148-probe-lldp': {
          label: 'Sprawdź `show lldp neighbors detail`, `show interfaces Gi1/0/24` i `/physical-topology` API',
          analysis:
            'Dwa różne wnioski (+2 min MTTR): `OLD-SW99` to rzeczywiście stary wpis z bufora (brak w żywym LLDP!), NATOMIAST `100Mb/s` na `Gi1/0/24` to PRAWDZIWA usterka negocjacji prędkości L1 z konwerterem!'
        },
        'catc148-probe-bgp': {
          label: 'Sprawdź `show ip bgp neighbors` na routerze WAN',
          analysis:
            'Niska wartość (+5 min MTTR): BGP nie odwzorowuje sąsiedztw L2 CDP/LLDP.'
        }
      },
      stage3Hypotheses: {
        'catc148-hyp-1': {
          label: 'Widmowy wpis `OLD-SW99` wynikał z nieodświeżonego bufora kontrolera, natomiast `100Mb/s` na `Gi1/0/24` jest prawdziwą fizyczną anomalią L1 przy konwerterze.',
          feedback:
            'Potwierdzone: żywe `show lldp` wykluczyło `OLD-SW99`, a `show interfaces` wykazało `100Mb/s`.'
        },
        'catc148-hyp-2': {
          label: 'LLDP jest mniej dokładne niż `traceroute` dla przełączników L2.',
          feedback:
            'Obalone: przełączniki L2 nie zmniejszają TTL i są niewidoczne w `traceroute`.'
        },
        'catc148-hyp-3': {
          label: 'Catalyst 9300 obciął wszystkie porty 1G do `100M`.',
          feedback:
            'Obalone: problem dotyczy tylko pojedynczego portu `Gi1/0/24`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc148-act-safe': {
            label: 'Wykonaj Resync na `PL-S05-ACC01` (usuwając widmowy `OLD-SW99`), w krótkim oknie ustaw symetrycznie `speed auto` / wymień konwerter do osiągnięcia `1000Mb/s Full` i zweryfikuj przez `catc-topology-graph-builder`.',
            feedback:
              'Właściwe rozdzielenie nieświeżych krawędzi grafu od prawdziwego wąskiego gardła L1.'
          },
          'catc148-act-hardcode-half': {
            label: 'Wpisz na stałe `speed 100` i `duplex full`, aby uciszyć ostrzeżenie.',
            feedback:
              'Zostawia 10-krotnie wolniejsze łącze i prowokuje błędy dupleksu!'
          },
          'catc148-act-lldp-off': {
            label: 'Wyłącz `lldp run` i `cdp run` globalnie.',
            feedback:
              'Ślepi mapę topologii i psuje negocjację PoE `LLDP-MED` dla telefonów.'
          }
        },
        preconditions: [
          'Zawsze sprawdzaj na żywo `show cdp/lldp` przed wypięciem jakiegokolwiek kabla wskazanego na grafie.',
          'Utrzymuj symetryczną autonegocjację po obu stronach łącza.'
        ],
        riskWarning:
          'Ręczne wymuszenie `speed`/`duplex` po jednej stronie łącza przy `auto` po drugiej skutkuje niezgodnością dupleksu i utratą pakietów!',
        preventionSummary:
          'Uruchamiaj audyty grafu (`labs/catc-topology-graph-builder/`) wychwytujące jednostronne sąsiedztwa LLDP i zaniżone prędkości `<1G`.'
      }
    }
  );

  // 149
  reg(
    'catc-sim-compliance-false-positive',
    {
      title: 'Дисбаланс правил комплаєнсу: 480 хибних порушень NTP та небезпечне `92% Ready` для зламаного стека',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Панель комплаєнсу оголосила `480` справних комутаторів порушниками через регіональні IP `ntp server 10.240.1.250`, але водночас пропустила 12 незібраних/битих стеків як `Compliant (92%)`!',
        reportedTopology:
          '`Educational Compliance Engine` для `4 000` комутаторів у 10 країнах.',
        initialConstraints:
          'Побудуйте прозорі, детерміновані ваги оцінювання й жорсткі стоп-блокери для критичних умов безпеки.'
      },
      stage2Probes: {
        'catc149-probe-rules': {
          label: 'Переглянути логіку правил, ваги балів і регіональний білий список NTP CIDR',
          analysis:
            'Високий сигнал (+2 хв MTTR): виявлено два баги — зашитий рядок одного NTP замість регіональних налаштувань та просте середнє без блокера `collectionStatus != Managed` / `<2.5x flash`!'
        },
        'catc149-probe-syslog': {
          label: 'Перезапустити демон Syslog у Splunk',
          analysis:
            'Низький сигнал (+6 хв MTTR): дефект криється виключно в правилах оцінювача комплаєнсу.'
        }
      },
      stage3Hypotheses: {
        'catc149-hyp-1': {
          label: 'Хардкодна перевірка єдиного NTP дала 480 хибних тривог, а усереднена формула без жорстких блокерів сховала 12 небезпечних стеків за `92% Ready`.',
          feedback:
            'Підтверджено: параметризація сайтів прибирає шум, а жорсткі блокери гарантують заборону SWIM на битих стеках.'
        },
        'catc149-hyp-2': {
          label: 'IOS-XE випадково прибирає рядки NTP.',
          feedback:
            'Спростовано: регіональний рядок `10.240.1.250` був на місці, але не збігся з єдиним зашитим IP.'
        },
        'catc149-hyp-3': {
          label: 'Браузерний JSON пошкодив відсотки.',
          feedback:
            'Спростовано: хибна формула самого рушія оцінювання дала `92% Ready`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc149-act-safe': {
            label: 'Параметризувати перевірки за успадкованими налаштуваннями країни/сайту (прибравши 480 хибних тривог) ТА додати **Hard Blocker Gates** (`collectionStatus != Managed`, `<2.5x flash`, деградований стек), які переводять оцінку у `Blocked` незалежно від відсотка.',
            feedback:
              'Еталонне інженерне врядування: прозорі бали без шуму й без сліпих зон безпеки.'
          },
          'catc149-act-remove-rules': {
            label: 'Опустити прохідний поріг з `90%` до `50%`.',
            feedback:
              'Зводить нанівець сенс комплаєнс-фільтра і пропускає зламані шафи на нічні роботи.'
          },
          'catc149-act-manual-waive': {
            label: 'Додати 480 світчів у постійний список винятків ignore-list.',
            feedback:
              'Накопичує технічний борг і приховує справжні відхилення.'
          }
        },
        preconditions: [
          'Відкрито документуйте ваги (`40%` збір + `30%` flash/SWIM + `15%` HA + `15%` гігієна) кожному оператору.',
          'Тестуйте винятки через `labs/catc-multisite-config-compliance/`.'
        ],
        riskWarning:
          'Ніколи не дозволяйте середньозваженій оцінці перекривати одиночну фатальну передумову (нестачу flash чи вимкнений член стека)!',
        preventionSummary:
          'Оцінюйте відповідність відносно намірів конкретного майданчика й поєднуйте прозорі бали з жорсткими блокерами в CI.'
      }
    },
    {
      title: 'Błędne reguły zgodności: 480 fałszywych alarmów NTP i groźne `92% Ready` dla zepsutego stosu',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Nowy panel zgodności oznaczył `480` zdrowych przełączników jako niezgodne przez lokalny `ntp server 10.240.1.250`, a jednocześnie przepuścił 12 niekompletnych stosów jako `Compliant (92%)`!',
        reportedTopology:
          '`Educational Compliance Engine` oceniający `4 000` przełączników w 10 krajach.',
        initialConstraints:
          'Zbuduj przejrzyste, sprawdzalne wagi punktacji wraz z twardymi blokerami dla krytycznych zagrożeń.'
      },
      stage2Probes: {
        'catc149-probe-rules': {
          label: 'Sprawdź logikę reguł, wagi oceny oraz białą listę regionalnych serwerów NTP',
          analysis:
            'Wysoki sygnał (+2 min MTTR): wykryto dwa błędy — sztywno wpisany jeden IP NTP zamiast parametrów regionu oraz zwykła średnia bez blokera dla `Partial Collection` / `<2.5x flash`!'
        },
        'catc149-probe-syslog': {
          label: 'Zrestartuj usługę Syslog na Splunk',
          analysis:
            'Niski sygnał (+6 min MTTR): wina leży wyłącznie w algorytmie oceny zgodności.'
        }
      },
      stage3Hypotheses: {
        'catc149-hyp-1': {
          label: 'Sztywny regex jednego NTP wygenerował 480 fałszywych błędów, a brak twardych blokerów zamaskował niesprawne stosy za średnią `92% Ready`.',
          feedback:
            'Potwierdzone: parametryzacja per lokalizacja usuwa szum, a twarde blokery blokują wadliwe stosy.'
        },
        'catc149-hyp-2': {
          label: 'IOS-XE losowo gubi konfigurację `ntp server`.',
          feedback:
            'Obalone: wpis `10.240.1.250` istniał poprawnie, lecz nie pasował do sztywnego wzorca jednego DC.'
        },
        'catc149-hyp-3': {
          label: 'Formatowanie JSON w przeglądarce zepsuło wartości procentowe.',
          feedback:
            'Obalone: sam silnik wyliczał `92%` przez brak reguł krytycznego zatrzymania.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc149-act-safe': {
            label: 'Sparametryzuj testy względem dziedziczonych ustawień regionu/kraju (zero fałszywych alarmów NTP) ORAZ wprowadź **Hard Blocker Gates** (`collectionStatus != Managed`, `<2.5x flash`, zdegradowany stos) wymuszające stan `Blocked` niezależnie od procentów.',
            feedback:
              'Wzorcowa kontrola zgodności: zero zbędnego szumu przy 100% ochronie przed ryzykownymi zmianami.'
          },
          'catc149-act-remove-rules': {
            label: 'Obniż próg akceptacji z `90%` do `50%`.',
            feedback:
              'Likwiduje ochronę zgodności i wpuszcza popsute przełączniki w okno serwisowe.'
          },
          'catc149-act-manual-waive': {
            label: 'Wpisz 480 przełączników na stałą listę ignorowanych wyjątków.',
            feedback:
              'Buduje niewidzialny dług techniczny ukrywający realny dryft.'
          }
        },
        preconditions: [
          'Publikuj otwarcie dokładne wagi (`40%` kolekcja + `30%` flash/SWIM + `15%` HA + `15%` higiena).',
          'Weryfikuj reguły na zestawach pozytywnych i negatywnych w `labs/catc-multisite-config-compliance/`.'
        ],
        riskWarning:
          'Punktacja procentowa NIGDY nie może przysłaniać pojedynczej krytycznej bariery (brak miejsca flash, brak członka stosu, niekompletna kolekcja)!',
        preventionSummary:
          'Oceniaj zgodność w odniesieniu do parametrów konkretnego kraju i łącz przejrzyste wagi z twardymi blokerami bezpieczeństwa.'
      }
    }
  );

  // 150
  reg(
    'catc-sim-external-ssot-failure',
    {
      title: 'Конфлікт інтеграції з NetBox: автовидалення загрожує 185 плановим і відключеним шафам',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Новий скрипт синхронізації з NetBox просканував 50 сайтів і поставив у чергу **185 `DELETE` запитів** проти планових ще не увімкнених шаф та `8` RMA-конфліктів серійників!',
        reportedTopology:
          '`NetBox v4 (Intent SSOT)` <-> `Python Reconciler` <-> `Catalyst Center` & `Aruba Central`.',
        initialConstraints:
          'Нуль автовидалень планових/тимчасово недоступних активів; лише недеструктивна диференціація (`--dry-run` + карантин).'
      },
      stage2Probes: {
        'catc150-probe-diff': {
          label: 'Інспектувати вивід `--dry-run`, статус NetBox (`planned` vs `active`) і шлюз `/count`',
          analysis:
            'Високий сигнал (+2 хв MTTR): 140 пристроїв мали статус `planned` (у дорозі для PnP!), 45 потрапили в тимчасовий збій збору, а 8 мали RMA-конфлікт серійника — сліпе правило "чого нема в CatC = видалити" знищило б базу!'
        },
        'catc150-probe-restart-netbox': {
          label: 'Перезавантажити воркери PostgreSQL на NetBox',
          analysis:
            'Низький сигнал (+5 хв MTTR): БД NetBox здорова; хибною була саме бізнес-логіка автовидалення.'
        }
      },
      stage3Hypotheses: {
        'catc150-hyp-1': {
          label: 'Ототожнення відсутності в API контролера з дозволом на видалення вдарило по `planned`-шафах і тимчасово відключених сайтах; недеструктивне узгодження вирішує проблему.',
          feedback:
            'Підтверджено: розділення Наміру (NetBox) і Спостереження (CatC) захищає зелені проєкти та перебої.'
        },
        'catc150-hyp-2': {
          label: 'NetBox не вміє зберігати серійники Catalyst 9300.',
          feedback:
            'Спростовано: NetBox зберігає шасі по одному рядку чудово при коректному розгортанні стеків.'
        },
        'catc150-hyp-3': {
          label: 'Aruba Central перезаписав записи Cisco.',
          feedback:
            'Спростовано: чергу DELETE створила небезпечна логіка очищення у новому скрипті.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc150-act-safe': {
            label: 'Закріпити `--dry-run` за замовчуванням і заборонити `DELETE` в автосинхронізації! Ігнорувати `status in ("planned", "staged", "decommissioning")`, зупинятися при невідповідності `/count`, виносити RMA-конфлікти на ручний тікет і збагачувати лише `Managed`-атрибути.',
            feedback:
              'Еталонна SSOT-архітектура: жодної випадкової втрати даних, чистий аудит винятків.'
          },
          'catc150-act-force-delete': {
            label: 'Запустити `DELETE` вночі о 03:00, щоб цифри зійшлися.',
            feedback:
              'Нищить інженерні IPAM/стійкові резерви зелених заводів і сліпить облік!'
          },
          'catc150-act-catc-intent': {
            label: 'Відмовитись від NetBox на користь самої таблиці контролера.',
            feedback:
              'Втрачається облік планових проєктів, пасивних патч-панелей, Aruba та WAN-каналів!'
          }
        },
        preconditions: [
          'Зробіть бекап NetBox перед запуском будь-якого записуючого пайплайна.',
          'Затвердьте контракт власників полів (Intended vs Observed).'
        ],
        riskWarning:
          'Збої `/count` або частковий збір мають миттєво зупиняти синхронізацію SSOT — ніколи не сприймайте відсутність відповіді як фізичне списання мережі!',
        preventionSummary:
          'Будуйте SSOT-інтеграції на `--dry-run`, нульовому авто-`DELETE`, звірянні `/count` і карантині RMA-конфліктів.'
      }
    },
    {
      title: 'Konflikt integracji z NetBox: automatyczny `DELETE` zagraża 185 szafom w trakcie uruchamiania',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Nowy skrypt synchronizacji z NetBox przeskanował 50 lokalizacji i zakolejkował **185 żądań `DELETE`** na szafy jeszcze nieuruchomione w PnP oraz `8` konfliktów RMA!',
        reportedTopology:
          '`NetBox v4 (Intent SSOT)` <-> `Python Reconciler` <-> `Catalyst Center` & `Aruba Central`.',
        initialConstraints:
          'Zero automatycznego kasowania planowanych lub chwilowo niedostępnych zasobów; wyłącznie niedestrukcyjny tryb `--dry-run` i kwarantanna.'
      },
      stage2Probes: {
        'catc150-probe-diff': {
          label: 'Sprawdź wynik `--dry-run`, statusy w NetBox (`planned` vs `active`) oraz bramkę `/count`',
          analysis:
            'Wysoki sygnał (+2 min MTTR): 140 obiektów miało w NetBox status `planned` (sprzęt w transporcie), 45 było w przejściowej awarii zbiórki, a 8 miało niezgodny S/N RMA — ślepe kasowanie zniszczyłoby bazę!'
        },
        'catc150-probe-restart-netbox': {
          label: 'Zrestartuj workery PostgreSQL w NetBox',
          analysis:
            'Niski sygnał (+5 min MTTR): silnik bazy działa bez zarzutu; wadliwa była wyłącznie reguła czyszczenia.'
        }
      },
      stage3Hypotheses: {
        'catc150-hyp-1': {
          label: 'Traktowanie braku wpisu w API kontrolera jako rozkazu usunięcia w NetBox uderzyło w szafy `planned` i awaryjne oddziały; bezpieczne uzgadnianie różnic chroni spójność.',
          feedback:
            'Potwierdzone: rozdział Stanu Zamierzonego (NetBox) od Obserwowanego (CatC) chroni nowe inwestycje.'
        },
        'catc150-hyp-2': {
          label: 'NetBox nie potrafi przechowywać numerów seryjnych Catalyst 9300.',
          feedback:
            'Obalone: po rozbiciu stosu na pojedyncze obudowy NetBox przechowuje każdy numer seryjny czysto.'
        },
        'catc150-hyp-3': {
          label: 'Aruba Central nadpisał wpisy Cisco.',
          feedback:
            'Obalone: kolejkę DELETE wyprodukowała błędna reguła w nowym skrypcie uzgadniającym.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc150-act-safe': {
            label: 'Ustaw domyślny `--dry-run` i zakaż `DELETE` w automacie! Wyklucz obiekty `status in ("planned", "staged", "decommissioning")`, zatrzymuj skrypt przy niezgodności `/count`, wysyłaj konflikty RMA na bilet przeglądu i aktualizuj tylko potwierdzone pola `Managed`.',
            feedback:
              'Wzorcowa architektura SSOT: zero utraty danych projektowych i pełna audytowalność konfliktów.'
          },
          'catc150-act-force-delete': {
            label: 'Wykonaj paczkę `DELETE` o 03:00 w nocy, aby liczby się zgadzały.',
            feedback:
              'Katastrofa dla IPAM i projektów greenfield w NetBox!'
          },
          'catc150-act-catc-intent': {
            label: 'Porzuć NetBox i korzystaj wyłącznie z tabeli Catalyst Center.',
            feedback:
              'Traci ewidencję szaf planowanych, okablowania pasywnego, sprzętu Aruba i łączy WAN!'
          }
        },
        preconditions: [
          'Wykonaj snapshot NetBox przed włączeniem zapisu dla nowego potoku.',
          'Zdefiniuj jawny podział własności atrybutów (Intended vs Observed).'
        ],
        riskWarning:
          'Błędy kompletności (`/count`) lub przejściowe przerwy w zbieraniu muszą przerywać integrację SSOT — nigdy nie traktuj ich jak fizycznej kasacji sprzętu!',
        preventionSummary:
          'Oprzyj integrację SSOT na domyślnym `--dry-run`, zakazie automatycznego `DELETE`, kontroli `/count` i kolejce audytu RMA.'
      }
    }
  );

  // 151
  reg(
    'catc-sim-backup-failure',
    {
      title: 'Нічний бекап Automation + Assurance зривається 6 діб поспіль перед оновленням кластера',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Перед суботнім апгрейдом Catalyst Center зʼясувалося, що планові бекапи не проходять увесь тиждень! Апгрейд без свіжого протестованого позавузлового бекапу заборонено.',
        reportedTopology:
          '`3-Node CatC Cluster (10.255.10.51-53)` -> `Backup Server (NFSv3/4 & SCP 10.255.11.20)`.',
        initialConstraints:
          'Не пропускайте обовʼязковий чеклист бекапу перед апгрейдом — усуньте причину на NFS/SCP.'
      },
      stage2Probes: {
        'catc151-probe-backup-logs': {
          label: 'Перевірити `magctl backup display`, NFS права (`root_squash`), місце й SSH fingerprint',
          analysis:
            'Високий сигнал (+3 хв MTTR): після патчингу ОС на `10.255.11.20` увімкнувся `root_squash` на експорті NFS і змінився SSH host key, заблокувавши запис резервної копії!'
        },
        'catc151-probe-switches': {
          label: 'Зробити `write memory` на 200 комутаторах доступу',
          analysis:
            'Низький сигнал (+6 хв MTTR): локальні конфіги світчів не зберігають БД Catalyst Center.'
        }
      },
      stage3Hypotheses: {
        'catc151-hyp-1': {
          label: 'Зміна політик сервера бекапів (`root_squash` + оновлений SSH host key) заблокувала позавузловий запис резервної копії Catalyst Center.',
          feedback:
            'Підтверджено статусом `magctl backup display` та правами `10.255.11.20`.'
        },
        'catc151-hyp-2': {
          label: 'Бекапи працюють лише при вимкнених комутаторах.',
          feedback:
            'Спростовано: бекапи штатно виконуються онлайн на живій мережі.'
        },
        'catc151-hyp-3': {
          label: 'Спершу треба вручну погасити шлюз `kong`.',
          feedback:
            'Спростовано: оркестратор бекапів сам знімає узгоджені снапшоти.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc151-act-safe': {
            label: 'Перенести суботній апгрейд до підтвердженого бекапу! Відновити вимоги NFS (`no_root_squash`) й довірений SSH fingerprint на `10.255.11.20`, безпечно прорідити застарілі архіви, виконати ручний `Automation + Assurance` бекап до `SUCCESS` і зберегти passphrase у Vault.',
            feedback:
              'Еталонна DR-дисципліна: забезпечує реальне відновлення перед змінами контролера.'
          },
          'catc151-act-vm-snap': {
            label: 'Зняти VMware снапшоти або покластися на 3-вузловий HA і запустити апгрейд без бекапу.',
            feedback:
              'Небезпечно й не підтримується: HA не рятує від битого апгрейду БД, а знімки ВМ псують розподілену синхронізацію Cassandra!'
          },
          'catc151-act-autom-only': {
            label: 'Тримати бекапи локально без ремонту NFS.',
            feedback:
              'Локальний диск згорить чи зітреться разом із вузлом при аварії!'
          }
        },
        preconditions: [
          'Звірте вимоги до NFS/SCP у Cisco Backup & Restore Guide (`no_root_squash`, пропускна здатність).',
          'Зберігайте пароль шифрування бекапу разом із точним номером версії ПЗ.'
        ],
        riskWarning:
          '3-вузловий HA НІКОЛИ не замінює позавузловий бекап, а відновлення вимагає ЗБІГУ точної версії програмного забезпечення!',
        preventionSummary:
          'Алертуйте з першого проваленого бекапу, перевіряйте NFS-експорт після патчів серверів і вимагайте `Backup < 24h` перед апгрейдами.'
      }
    },
    {
      title: 'Nocne kopie Automation + Assurance zawodzą od 6 dni tuż przed aktualizacją klastra',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Przed sobotnią aktualizacją Catalyst Center wykryto, że nocne kopie zawiodły przez cały tydzień! Aktualizacja bez sprawdzonego backupu poza klastrem jest zabroniona.',
        reportedTopology:
          '`3-Node CatC Cluster (10.255.10.51-53)` -> `Backup Server (NFSv3/4 & SCP 10.255.11.20)`.',
        initialConstraints:
          'Nie pomijaj bramki przed-aktualizacyjnej — usuń usterkę zapisu na serwerze NFS/SCP.'
      },
      stage2Probes: {
        'catc151-probe-backup-logs': {
          label: 'Sprawdź `magctl backup display`, uprawnienia NFS (`root_squash`), miejsce i klucz hosta SSH',
          analysis:
            'Wysoki sygnał (+3 min MTTR): po aktualizacji systemu na `10.255.11.20` włączono `root_squash` w NFS i zmieniono klucz hosta SSH, blokując zapis kopii!'
        },
        'catc151-probe-switches': {
          label: 'Wykonaj `write memory` na 200 przełącznikach dostępowych',
          analysis:
            'Niski sygnał (+6 min MTTR): lokalny zapis przełączników nie zabezpiecza baz Catalyst Center.'
        }
      },
      stage3Hypotheses: {
        'catc151-hyp-1': {
          label: 'Utwardzenie serwera kopii (`root_squash` + zmieniony klucz SSH) zablokowało zapis zewnętrznego backupu Catalyst Center.',
          feedback:
            'Potwierdzone przez `magctl backup display` oraz konfigurację `10.255.11.20`.'
        },
        'catc151-hyp-2': {
          label: 'Kopie zapasowe działają wyłącznie przy wyłączonych przełącznikach.',
          feedback:
            'Obalone: backupy są wykonywane online podczas normalnej pracy sieci.'
        },
        'catc151-hyp-3': {
          label: 'Przed kopią należy ręcznie zatrzymać bramkę `kong`.',
          feedback:
            'Obalone: mechanizm backupu Maglev sam tworzy spójne migawki danych.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc151-act-safe': {
            label: 'Przełóż sobotni upgrade do czasu udanego backupu! Przywróć `no_root_squash` w NFS oraz poprawny klucz SSH dla `10.255.11.20`, uprzątnij stare archiwa zgodnie z retencją, wykonaj pełny backup `Automation + Assurance` do `SUCCESS` i zabezpiecz hasło szyfrowania w Vault.',
            feedback:
              'Wzorcowa dyscyplina DR gwarantująca realną ścieżkę odtworzenia przed zmianą oprogramowania.'
          },
          'catc151-act-vm-snap': {
            label: 'Zrób migawki VMware lub zaufaj klastrowi 3-węzłowemu HA i aktualizuj bez backupu.',
            feedback:
              'Groźne i niewspierane: HA nie chroni przed zepsutą migracją bazy przy upgrade, a snapshoty VM niszczą replikację Cassandra!'
          },
          'catc151-act-autom-only': {
            label: 'Zostaw kopie na dysku lokalnym bez naprawy NFS.',
            feedback:
              'Lokalny dysk ginie razem z węzłem podczas poważnej awarii!'
          }
        },
        preconditions: [
          'Sprawdź wymagania serwera NFS/SCP w Cisco Backup & Restore Guide (`no_root_squash`).',
          'Zapisz hasło deszyfracji powiązane dokładnie z numerem wersji oprogramowania.'
        ],
        riskWarning:
          'Klaster HA NIGDY nie zastępuje kopii poza urządzeniem, a odtworzenie wymaga DOKŁADNIE tej samej wersji systemu!',
        preventionSummary:
          'Wysyłaj alert przy każdym nieudanym backupie, sprawdzaj montowania NFS po aktualizacjach OS i wymagaj `Backup < 24h` przed upgrade.'
      }
    }
  );

  // 152
  reg(
    'catc-sim-cert-expiration',
    {
      title: 'Прострочений TLS-сертифікат Catalyst Center паралізує REST API, ISE pxGrid та PnP одночасно',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'О `00:05 UTC` усі REST-скрипти падають із `SSL: CERTIFICATE_VERIFY_FAILED`, pxGrid у Cisco ISE обривається і зависає PnP по всіх країнах.',
        reportedTopology:
          '`CatC VIP 10.255.10.50` <-> `ISE 3.4 pxGrid`, `Python Clients`, `Telemetry Switches`.',
        initialConstraints:
          'Відновіть довіру через Enterprise CA без підміни скриптів на `verify=False`.'
      },
      stage2Probes: {
        'catc152-probe-openssl': {
          label: 'Перевірити ланцюжок, `NotAfter` та SAN через `openssl s_client -connect 10.255.10.50:443`',
          analysis:
            'Точна діагностика (+2 хв MTTR): системний сертифікат прострочився 4 хвилини тому, що миттєво зірвало суворий TLS клієнтів, PnP та mTLS pxGrid!'
        },
        'catc152-probe-port': {
          label: 'Перевірити доступність порту TCP 443 через `nc`',
          analysis:
            'Низький сигнал (+5 хв MTTR): TCP-сокет відкривається, але TLS рветься на перевірці дати X.509.'
        }
      },
      stage3Hypotheses: {
        'catc152-hyp-1': {
          label: 'Системний сертифікат Catalyst Center перетнув дату `notAfter`, обірвавши перевірку Corp CA у Python, довіру PnP та mTLS-канал із Cisco ISE pxGrid.',
          feedback:
            'Підтверджено виводом `openssl x509 -noout -dates`.'
        },
        'catc152-hyp-2': {
          label: 'Шлюз Kong упав через переповнення `/var`.',
          feedback:
            'Спростовано: 443 відповідає та віддає прострочений сертифікат.'
        },
        'catc152-hyp-3': {
          label: 'Комутатори стерли startup-config вночі.',
          feedback:
            'Спростовано: трафік кампусу працює нормально.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc152-act-safe': {
            label: 'Згенерувати CSR із усіма VIP/вузлами в SAN і потрібними EKU (`Server + Client`), підписати в Enterprise Sub-CA, завантажити повний ланцюжок PEM у CatC + Trustpool, оновити довіру / реінтегрувати ISE pxGrid та підтвердити відновлення через `openssl` і Python.',
            feedback:
              'Правильне PKI-відновлення з повним збереженням криптографічної верифікації.'
          },
          'catc152-act-verify-false': {
            label: 'Вписати `verify=False` у всі Python-скрипти назавжди.',
            feedback:
              'Не ремонтує pxGrid/PnP і підставляє всі токени під MitM-перехоплення!'
          },
          'catc152-act-clock-back': {
            label: 'Відмотати годинник серверів на 30 днів назад.',
            feedback:
              'Знищує кворум Cassandra, Kerberos/AD, JWT та узгодженість логів!'
          }
        },
        preconditions: [
          'Перевірте наявність УСІХ VIP і FQDN/IP вузлів у CSR SAN.',
          'Завантажуйте сертифікат разом із повним проміжним ланцюжком CA.'
        ],
        riskWarning:
          'Пропущені SAN або відсутній проміжний сертифікат Sub-CA залишають ISE pxGrid і Python неробочими навіть після заміни leaf-сертифіката!',
        preventionSummary:
          'Запускайте щотижневі `openssl` проби на `60 / 30 / 15` днів до закінчення строків по всьому стеку CatC/ISE.'
      }
    },
    {
      title: 'Wygasły certyfikat TLS Catalyst Center paraliżuje jednocześnie REST API, ISE pxGrid i PnP',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'O `00:05 UTC` wszystkie klienty REST zgłaszają `SSL: CERTIFICATE_VERIFY_FAILED`, pxGrid w Cisco ISE zrywa sesję, a PnP staje w każdym kraju.',
        reportedTopology:
          '`CatC VIP 10.255.10.50` <-> `ISE 3.4 pxGrid`, `Python Clients`, `Telemetry Switches`.',
        initialConstraints:
          'Przywróć zaufanie Enterprise CA w pełnym łańcuchu bez dodawania `verify=False` w automatyzacji.'
      },
      stage2Probes: {
        'catc152-probe-openssl': {
          label: 'Zweryfikuj łańcuch, `NotAfter` i SAN poleceniem `openssl s_client -connect 10.255.10.50:443`',
          analysis:
            'Precyzyjny strzał (+2 min MTTR): certyfikat systemowy wygasł 4 minuty temu, zrywając ścisłe sprawdzanie TLS w Pythonie, PnP oraz mTLS pxGrid!'
        },
        'catc152-probe-port': {
          label: 'Sprawdź połączenie TCP 443 poleceniem `nc`',
          analysis:
            'Niski sygnał (+5 min MTTR): gniazdo TCP 443 otwiera się normalnie, lecz negocjacja TLS odrzuca wygasły certyfikat.'
        }
      },
      stage3Hypotheses: {
        'catc152-hyp-1': {
          label: 'Certyfikat systemowy Catalyst Center przekroczył datę `notAfter`, przerywając walidację Corp CA w Pythonie, zaufanie PnP oraz połączenie mTLS z ISE pxGrid.',
          feedback:
            'Potwierdzone wydrukiem `openssl x509 -noout -dates`.'
        },
        'catc152-hyp-2': {
          label: 'Bramka Kong padła przez zapełnienie `/var`.',
          feedback:
            'Obalone: port 443 odpowiada, wystawiając wygasły certyfikat.'
        },
        'catc152-hyp-3': {
          label: 'Przełączniki wyczyściły w nocy konfiguracje startowe.',
          feedback:
            'Obalone: ruch danych w kampusie działa normalnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc152-act-safe': {
            label: 'Wygeneruj CSR zawierający wszystkie adresy VIP/węzłów w SAN i EKU `Server + Client`, podpisz w Enterprise Sub-CA, załaduj pełny łańcuch PEM do CatC + Trustpool, odnów zaufanie / zintegruj ISE pxGrid i potwierdź `openssl` + Python.',
            feedback:
              'Właściwe odtworzenie PKI z pełną weryfikacją kryptograficzną.'
          },
          'catc152-act-verify-false': {
            label: 'Wpisz `verify=False` do wszystkich skryptów Python na stałe.',
            feedback:
              'Nie naprawia pxGrid ani PnP oraz otwiera tokeny REST na podsłuch MitM!'
          },
          'catc152-act-clock-back': {
            label: 'Cofnij zegary serwerów o 30 dni wstecz.',
            feedback:
              'Psuje bazę Cassandra, Kerberos/AD, JWT oraz korelację logów!'
          }
        },
        preconditions: [
          'Sprawdź kompletność wszystkich VIP i FQDN/IP węzłów w polu SAN wniosku CSR.',
          'Wgrywaj certyfikat razem z pełnym łańcuchem pośrednim Sub-CA.'
        ],
        riskWarning:
          'Brakujące wpisy SAN lub pominięcie certyfikatu pośredniego Sub-CA pozostawia pxGrid i API niedziałające mimo wgrania nowego certyfikatu końcowego!',
        preventionSummary:
          'Uruchamiaj cotygodniowe testy `openssl` alarmujące na `60 / 30 / 15` dni przed wygaśnięciem certyfikatów CatC i ISE.'
      }
    }
  );

  // 153
  reg(
    'catc-sim-dns-dependency-outage',
    {
      title: 'Вимкнення старого внутрішнього DNS гальмує UI та зриває вебхуки ISE/ServiceNow',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після міграції DC DNS інтерфейс Catalyst Center повільно відкривається, вебхуки ServiceNow мовчать, а ISE показує `Connection Timeout`.',
        reportedTopology:
          '`CatC Cluster` -> DNS `10.255.1.53` (виведено з експлуатації без правки Maglev!), нові DNS `10.255.2.53 / 3.53`.',
        initialConstraints:
          'Оновіть резолвери штатно на рівні конфігурації кластера без ручних костилів у `/etc/hosts`.'
      },
      stage2Probes: {
        'catc153-probe-dns': {
          label: 'Перевірити `/etc/resolv.conf` / DNS кластера і `dig` A+PTR записів на `10.255.1.53` vs `10.255.2.53`',
          analysis:
            'Високий сигнал (+2 хв MTTR): кластер досі питав лише вимкнений `10.255.1.53`, тож кожен DNS-запит для `ISE`, `ITSM`, `NTP` зависав на багаторазових таймаутах по 5 секунд!'
        },
        'catc153-probe-vlan': {
          label: 'Перевірити `show vlan brief` на світчах доступу',
          analysis:
            'Низький сигнал (+6 хв MTTR): проблема сидить у конфігурації DNS резолвера контролера.'
        }
      },
      stage3Hypotheses: {
        'catc153-hyp-1': {
          label: 'Єдиний прописаний у Maglev DNS (`10.255.1.53`) виведено з роботи, через що будь-яке розвʼязання FQDN (`ISE`, `ServiceNow`, `NTP`) зависає за таймаутом.',
          feedback:
            'Підтверджено: `dig @10.255.1.53` не відповідає, а `10.255.2.53` віддає A+PTR за <1 ms.'
        },
        'catc153-hyp-2': {
          label: 'Одночасно пошкодились індекси PostgreSQL.',
          feedback:
            'Спростовано: затримки GUI строго дорівнюють блокуючим таймаутам DNS `getaddrinfo`.'
        },
        'catc153-hyp-3': {
          label: 'Після інсталяції Catalyst Center більше не користується DNS.',
          feedback:
            'Спростовано: інтеграції з ISE, вебхуками, Smart Licensing та зворотні PTR постійно залежать від DNS.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc153-act-safe': {
            label: 'Офіційною процедурою (`maglev-config update` / Admin Guide) прописати **мінімум два резервованих внутрішніх DNS** (`10.255.2.53`, `10.255.3.53`), перевірити записи `A` і `PTR` для всіх VIP/вузлів, ISE та ITSM і підтвердити відновлення сервісів.',
            feedback:
              'Штатне довготривале рішення з резервуванням обох DNS-серверів.'
          },
          'catc153-act-etc-hosts': {
            label: 'Вписати адреси вручну в `/etc/hosts` всередині Linux без зміни конфіга Maglev.',
            feedback:
              'Крихке тимчасове латання, яке перезатирається при апдейтах і не працює в CoreDNS/контейнерах.'
          },
          'catc153-act-public-dns': {
            label: 'Переключити корпоративний Catalyst Center на публічний `8.8.8.8`.',
            feedback:
              'Не бачить внутрішніх доменів `corp.example` та порушує безпеку мережі!'
          }
        },
        preconditions: [
          'Підтвердьте на нових DNS наявність як `A`, так і `PTR` записів для кластера й ISE.',
          'Узгодьте коротке сервісне вікно перед `maglev-config update`, оскільки зміна інфраструктурного DNS може перезапускати поди.'
        ],
        riskWarning:
          'Завжди задавайте щонайменше **два незалежних внутрішніх DNS-резолвери**, щоб плановий ребут одного DNS-сервера не зупиняв контролер!',
        preventionSummary:
          'Включайте Catalyst Center та ISE у перелік залежностей при будь-якому виведенні/міграції серверів IPAM/DNS і моніторте DNS синтетикою.'
      }
    },
    {
      title: 'Wyłączenie starego wewnętrznego DNS blokuje GUI, integrację z ISE oraz webhooki ServiceNow',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po migracji serwerów DNS w DC interfejs Catalyst Center ładuje się bardzo wolno, webhooki do ServiceNow milczą, a Cisco ISE zgłasza `Connection Timeout`.',
        reportedTopology:
          '`CatC Cluster` -> DNS `10.255.1.53` (wycofany bez aktualizacji Maglev!), nowe DNS `10.255.2.53 / 3.53`.',
        initialConstraints:
          'Zaktualizuj resolvery wspieraną metodą klastra bez ręcznego hakowania `/etc/hosts`.'
      },
      stage2Probes: {
        'catc153-probe-dns': {
          label: 'Sprawdź `/etc/resolv.conf` / DNS klastra oraz `dig` A+PTR na `10.255.1.53` vs `10.255.2.53`',
          analysis:
            'Wysoki sygnał (+2 min MTTR): klaster odpytywał wyłącznie wyłączony `10.255.1.53`, więc każde zapytanie FQDN (`ISE`, `ITSM`, `NTP`) wisiało na kolejnych 5-sekundowych timeoutach!'
        },
        'catc153-probe-vlan': {
          label: 'Sprawdź `show vlan brief` na przełącznikach dostępowych',
          analysis:
            'Niski sygnał (+6 min MTTR): awaria tkwi w ustawieniach DNS samego kontrolera.'
        }
      },
      stage3Hypotheses: {
        'catc153-hyp-1': {
          label: 'Jedyny skonfigurowany serwer DNS (`10.255.1.53`) został wyłączony bez aktualizacji Maglev, powodując timeouty rozwiązywania nazw dla `ISE`, `ServiceNow` i `NTP`.',
          feedback:
            'Potwierdzone: `dig @10.255.1.53` milczy, podczas gdy `10.255.2.53` odpowiada w <1 ms.'
        },
        'catc153-hyp-2': {
          label: 'Uszkodziły się indeksy PostgreSQL.',
          feedback:
            'Obalone: opóźnienia GUI wynikają wprost z blokujących timeoutów DNS `getaddrinfo`.'
        },
        'catc153-hyp-3': {
          label: 'Po instalacji Catalyst Center nie korzysta już z DNS.',
          feedback:
            'Obalone: integracja ISE, webhooki, Smart Licensing oraz wpisy PTR wymagają ciągłego dostępu do DNS.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc153-act-safe': {
            label: 'Wspieraną procedurą (`maglev-config update` / Admin Guide) skonfiguruj **co najmniej dwa redundantne wewnętrzne DNS** (`10.255.2.53`, `10.255.3.53`), zweryfikuj rekordy `A` + `PTR` dla węzłów/VIP/ISE/ITSM i potwierdź powrót usług.',
            feedback:
              'Trwała, wspierana naprawa z pełną redundancją DNS.'
          },
          'catc153-act-etc-hosts': {
            label: 'Dopisz adresy ręcznie do `/etc/hosts` w Linuksie bez zmiany ustawień Maglev.',
            feedback:
              'Kruche obejście nadpisywane przy aktualizacjach i niewspierane w kontenerach CoreDNS!'
          },
          'catc153-act-public-dns': {
            label: 'Skieruj prywatny klaster Catalyst Center na publiczny `8.8.8.8`.',
            feedback:
              'Nie rozwiązuje wewnętrznych domen `corp.example` i narusza politykę izolacji!'
          }
        },
        preconditions: [
          'Zweryfikuj poprawność stref `A` i `PTR` na nowych serwerach DNS przed przełączeniem.',
          'Zaplanuj krótkie okno przy uruchomieniu `maglev-config update`, gdyż zmiana sieci klastra może restartować pody.'
        ],
        riskWarning:
          'Zawsze konfiguruj **dwa redundantne wewnętrzne serwery DNS** w osobnych strefach awarii, aby pojedynczy restart IPAM nie paraliżował kontrolera!',
        preventionSummary:
          'Wpisz Catalyst Center i ISE na listę przeglądów wpływu przy każdym wygaszaniu serwerów DNS oraz monitoruj zapytania DNS testami syntetycznymi.'
      }
    }
  );

  // 154
  reg(
    'catc-sim-ntp-sync-drift',
    {
      title: 'Дрейф часу NTP (`+7 хв 40с`) зриває перевірку JWT, журнали Assurance й кворум Cassandra',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Таймлайни подій у Catalyst Center зміщені відносно логів ISE, Python-скрипти періодично отримують `"Token issued in the future"`, а Node #3 сипле попередженнями Cassandra.',
        reportedTopology:
          '`CatC Nodes 1–3` -> `Stratum 2 DC NTP` <-> `Cisco ISE`, `CI Runner`, `50 Plant Switches`.',
        initialConstraints:
          'Синхронізуйте час без небезпечного стрибка годинника назад посеред активного запису Cassandra.'
      },
      stage2Probes: {
        'catc154-probe-ntp': {
          label: 'Перевірити `chronyc tracking`/`ntpstat`, `date -u` та `show ntp` між вузлами, ISE і CI',
          analysis:
            'Високий сигнал (+2 хв MTTR): після правки фаєрвола зник `UDP/123` до Node 3 і PSN-2 — годинники розбіглися на `+7m 40s`, порушивши `LWW` мітки часу Cassandra та `iat`/`exp` токенів JWT!'
        },
        'catc154-probe-snmp': {
          label: 'Змінити пароль автентифікації SNMPv3 на комутаторах',
          analysis:
            'Низький сигнал (+6 хв MTTR): проблема полягає виключно в розсинхронізації годинника по `UDP/123`.'
        }
      },
      stage3Hypotheses: {
        'catc154-hyp-1': {
          label: 'Блок `UDP/123` викликав дрейф часу `>7 хв` на вузлах кластера й ISE, порушивши часову узгодженість Cassandra, кореляцію Assurance та перевірку токенів JWT.',
          feedback:
            'Підтверджено розбіжністю `7m 40s` в `chronyc` / `date -u`.'
        },
        'catc154-hyp-2': {
          label: 'Літній час (CEST) у браузері поламав UTC-токени JWT.',
          feedback:
            'Спростовано: JWT та Cassandra працюють у чистому UTC незалежно від локалі UI — рветься саме реальний дрейф годинника.'
        },
        'catc154-hyp-3': {
          label: 'ASIC Catalyst 9300 відфільтрували NTP.',
          feedback:
            'Спростовано: `UDP/123` зарізав фаєрвол.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc154-act-safe': {
            label: 'Відновити `UDP/123` до **мінімум двох резервованих Stratum 1/2 NTP-серверів** для CatC, ISE, CI та світчів; застосувати плавне зведення/процедуру усунення дрейфу Cisco у вікні обслуговування з контролем Cassandra/Maglev і перевірити `drift < 50 ms`.',
            feedback:
              'Грамотна інженерія розподілених БД: повертає точний UTC без пошкодження порядку транзакцій.'
          },
          'catc154-act-date-s': {
            label: 'Різко перевести час `date -s` назад на `-8 хвилин` посеред робочого дня на живій Cassandra.',
            feedback:
              'Небезпечно для БД: стрибок часу назад під активним записом здатен зламати `LWW`-перезаписи в Cassandra!'
          },
          'catc154-act-ignore-skew': {
            label: 'Вимкнути NTP і жити на системних батарейках CMOS.',
            feedback:
              'Гарантує розпад Kerberos/AD, сертифікатів і нечитабельні логи аварій!'
          }
        },
        preconditions: [
          'Перевірте доступність основного та резервного NTP (`UDP/123`) із керуючих підмереж.',
          'Контролюйте `magctl appstack status` після усунення великого дрейфу.'
        ],
        riskWarning:
          'Розподілені БД усередині Catalyst Center вимагають мінімального дрейфу (`< 1s`) — тримайте `UDP/123` відкритим до резервованих внутрішніх Stratum 1/2 джерел!',
        preventionSummary:
          'Впровадьте локальні пари NTP по регіонах, алерти на `abs(offset) > 1.0s` та перевірки часу в автоматичному моніторингу залежностей.'
      }
    },
    {
      title: 'Dryft zegara NTP (`+7 min 40s`) rozbija walidację JWT, oś czasu Assurance i spójność Cassandra',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Osie zdarzeń w Catalyst Center są przesunięte wobec logów ISE, skrypty Python losowo odrzucają tokeny `"issued in the future"`, a Węzeł #3 zgłasza błędy Cassandra.',
        reportedTopology:
          '`CatC Nodes 1–3` -> `Stratum 2 DC NTP` <-> `Cisco ISE`, `CI Runner`, `50 Plant Switches`.',
        initialConstraints:
          'Przywróć synchronizację czasu bezpiecznie bez gwałtownego cofania zegara na działającej bazie Cassandra.'
      },
      stage2Probes: {
        'catc154-probe-ntp': {
          label: 'Sprawdź `chronyc tracking`/`ntpstat`, `date -u` oraz `show ntp` między węzłami, ISE i CI',
          analysis:
            'Wysoki sygnał (+2 min MTTR): zmiana zapory zablokowała `UDP/123` do Node 3 oraz PSN-2 — zegary rozjechały się o `+7m 40s`, psując znaczniki czasu Cassandra `LWW` i czasy `iat`/`exp` JWT!'
        },
        'catc154-probe-snmp': {
          label: 'Zmień hasło uwierzytelniania SNMPv3 na przełącznikach',
          analysis:
            'Niski sygnał (+6 min MTTR): przyczyną jest wyłącznie rozjechany zegar i brak `UDP/123`.'
        }
      },
      stage3Hypotheses: {
        'catc154-hyp-1': {
          label: 'Zablokowanie `UDP/123` wywołało `>7 min` rozbieżności zegara na klastrze i ISE, rozbijając spójność Cassandra, korelację Assurance oraz weryfikację tokenów JWT.',
          feedback:
            'Potwierdzone różnicą `7m 40s` w `chronyc` / `date -u`.'
        },
        'catc154-hyp-2': {
          label: 'Zmiana czasu letniego (CEST) w przeglądarce popsuła tokeny UTC JWT.',
          feedback:
            'Obalone: JWT i Cassandra działają w czystym UTC niezależnie od strefy wyświetlania UI.'
        },
        'catc154-hyp-3': {
          label: 'Układ ASIC przełączników Catalyst 9300 wyciął pakiety NTP.',
          feedback:
            'Obalone: ruch `UDP/123` blokowała zapora sieciowa.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc154-act-safe': {
            label: 'Odblokuj `UDP/123` do **co najmniej dwóch redundantnych wewnętrznych serwerów Stratum 1/2 NTP** dla CatC, ISE, CI i przełączników; wyrównaj dryft zgodnie z procedurą Cisco w oknie serwisowym przy kontroli podów Cassandra/Maglev oraz sprawdź `drift < 50 ms`.',
            feedback:
              'Wzorcowa naprawa systemów rozproszonych przywracająca spójny czas UTC bez psucia zapisu Cassandra.'
          },
          'catc154-act-date-s': {
            label: 'Gwałtownie cofnij czas komendą `date -s` o `-8 minut` w dzień przy aktywnym zapisie do bazy.',
            feedback:
              'Ryzyko utraty spójności danych: nagły skok czasu wstecz grozi nadpisaniem znaczników `LWW` w Cassandra!'
          },
          'catc154-act-ignore-skew': {
            label: 'Wyłącz NTP na stałe i polegaj na bateriach płyt głównych.',
            feedback:
              'Powoduje narastający dryft, zrywanie Kerberos/AD, odrzucanie certyfikatów i bezużyteczne logi!'
          }
        },
        preconditions: [
          'Zweryfikuj odpowiedź `UDP/123` z dwóch niezależnych serwerów NTP przed wyrównaniem.',
          'Kontroluj `magctl appstack status` po korekcie dużego rozjazdu czasu.'
        ],
        riskWarning:
          'Bazy rozproszone w Catalyst Center wymagają minimalnego dryftu zegara (`< 1s`) — utrzymuj redundantne źródła NTP przed każdym oknem HA lub aktualizacji!',
        preventionSummary:
          'Stosuj redundantne lokalne serwery NTP, alerty `abs(offset) > 1.0s` i okresowe testy synchronizacji czasu.'
      }
    }
  );

  // 155
  reg(
    'catc-sim-multisite-collision',
    {
      title: 'Колізія мультисайтового обслуговування: ядро DC та залежні заводи в період комерційного freeze',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У четвер передполітний чекер повернув STOP (`EXIT 2`): команда EU-West запланувала ребут транзитного хабу `UK-HUB-CORE01` на `01:00 UTC`, поки `PL-S02` заплановано на `01:15 UTC` — ПЛЮС `PL-S02` перебуває у квартальному фінансовому freeze!',
        reportedTopology:
          '`UK-HUB-CORE01` (транзит + локальний DNS/ISE хаб) -> `PL-S02` та `CZ-S04` (`100` підлеглих комутаторів).',
        initialConstraints:
          'Запобігайте каскадним перебоям та порушенням freeze-календарів без скасування незалежних готових сайтів.'
      },
      stage2Probes: {
        'catc155-probe-schedule': {
          label: 'Запустити валідатор колізій ServiceNow CR, графу залежностей та freeze-календарів',
          analysis:
            'Високий сигнал (+2 хв MTTR): виявлено Колізію 1 (`UK-HUB-CORE01` перезавантажує транзит/DNS під час хвилі `PL-S02`!) та Колізію 2 (`PL-S02` у фінансовому замороженні!), тоді як `CZ-S04` повністю незалежний і чистий!'
        },
        'catc155-probe-flash': {
          label: 'Повторно перевірити вільний `flash:` на шафах `CZ-S04`',
          analysis:
            'Низький сигнал (+5 хв MTTR): flash в нормі — проблема в календарній і топологічній колізії вікон.'
        }
      },
      stage3Hypotheses: {
        'catc155-hyp-1': {
          label: 'Одночасний ребут батьківського хабу разом із дочірніми заводами + ігнорування комерційного freeze зірве Post-Check верифікацію та спричинить несанкціонований простій.',
          feedback:
            'Підтверджено автоматизованою перевіркою ServiceNow + графа залежностей.'
        },
        'catc155-hyp-2': {
          label: 'Catalyst Center забороняє оновлювати дві європейські країни одного дня.',
          feedback:
            'Спростовано: незалежні домени відмов (`CZ-S04`) можуть іти паралельно — конфліктують лише спільні батьківські хаби й freeze-вікна!'
        },
        'catc155-hyp-3': {
          label: 'SWIM сам переносить хвилі по часових поясах без UTC.',
          feedback:
            'Спростовано: без нормалізації часових поясів у UTC виникають небезпечні денні запуски!'
        }
      },
      stage4Remediation: {
        actions: {
          'catc155-act-safe': {
            label: 'Зафіксувати **Defer / Re-slot**: залишити `UK-HUB-CORE01` (і незалежний `CZ-S04`, якщо не живиться від UK-HUB) у затвердженому вікні без залежних перетинів, перенести `PL-S02` за межі квартального freeze з інтервалом `>= 48 год` після хабу та нормалізувати всі `CHG` у UTC.',
            feedback:
              'Еталонне управління змінами: зберігає темп на незалежних майданчиках і виключає каскадні накладання.'
          },
          'catc155-act-force-all': {
            label: 'Обійти чекер (`--force-ignore-freeze`) і перезавантажити хаб разом із заводами.',
            feedback:
              'Провокує багатосайтову P1-аварію та серйозне порушення регламенту заморожень бізнесу!'
          },
          'catc155-act-ad-hoc': {
            label: 'Припинити привʼязку вікон до номерів ServiceNow `CHG`.',
            feedback:
              'Руйнує аудит (`SOC2/ISO`) та керованість змін.'
          }
        },
        preconditions: [
          'Тримайте актуальну таблицю `Site -> Upstream Hub / ISE / DNS` у NetBox/ITSM.',
          'Зводьте всі вікна та freeze-періоди до єдиного формату UTC.'
        ],
        riskWarning:
          'Ніколи не перезавантажуйте батьківський регіональний хаб і залежні заводи однієї ночі — завжди розносьте домени відмов!',
        preventionSummary:
          'Вбудуйте передпольотний чекер freeze-календарів та міжсайтових залежностей (`labs/catc-change-report-generator/`) у процес затвердження SWIM.'
      }
    },
    {
      title: 'Kolizja prac w wielu lokalizacjach: rdzeń DC i zależne fabryki w oknie zamrożenia freeze',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'W czwartek bramka przed-zmianowa zwróciła STOP (`EXIT 2`): zespół EU-West zaplanował restart rdzenia `UK-HUB-CORE01` na `01:00 UTC`, podczas gdy `PL-S02` rusza o `01:15 UTC` — A `PL-S02` znajduje się w kwartalnym zamrożeniu biznesowym!',
        reportedTopology:
          '`UK-HUB-CORE01` (tranzyt + lokalny hub DNS/ISE) -> `PL-S02` oraz `CZ-S04` (`100` podrzędnych przełączników).',
        initialConstraints:
          'Zapobiegnij kaskadowym awariom i naruszeniom kalendarza freeze bez blokowania niezależnych czystych oddziałów.'
      },
      stage2Probes: {
        'catc155-probe-schedule': {
          label: 'Uruchom walidator kolizji ServiceNow CR, grafu zależności i kalendarzy freeze',
          analysis:
            'Wysoki sygnał (+2 min MTTR): wykryto Kolizję 1 (`UK-HUB-CORE01` odcina tranzyt/DNS podczas fali `PL-S02`!) i Kolizję 2 (`PL-S02` w zamrożeniu finansowym!), podczas gdy `CZ-S04` jest niezależny i gotowy!'
        },
        'catc155-probe-flash': {
          label: 'Sprawdź ponownie wolną pamięć `flash:` w `CZ-S04`',
          analysis:
            'Niski sygnał (+5 min MTTR): pamięć flash jest poprawna — blokadą jest konflikt harmonogramów oraz zależności.'
        }
      },
      stage3Hypotheses: {
        'catc155-hyp-1': {
          label: 'Równoczesny restart nadrzędnego huba z podrzędną fabryką oraz zignorowanie kwartalnego freeze rozbiją weryfikację Post-Check i wywołają niezatwierdzony przestój.',
          feedback:
            'Potwierdzone przez automatyczny audyt ServiceNow oraz grafu zależności.'
        },
        'catc155-hyp-2': {
          label: 'Catalyst Center zabrania aktualizacji w dwóch krajach europejskich tej samej nocy.',
          feedback:
            'Obalone: niezależne domeny awarii (`CZ-S04`) mogą iść równolegle — kolidują wyłącznie współdzielone huby oraz okresy zamrożenia!'
        },
        'catc155-hyp-3': {
          label: 'SWIM automatycznie przelicza strefy czasowe bez UTC.',
          feedback:
            'Obalone: brak normalizacji stref do UTC często wywołuje niezamierzone restarty w dzień!'
        }
      },
      stage4Remediation: {
        actions: {
          'catc155-act-safe': {
            label: 'Wymuś **Defer / Re-slot**: pozostaw `UK-HUB-CORE01` (oraz niezależny `CZ-S04`, jeśli nie korzysta z UK-HUB) w czystym oknie, przesuń `PL-S02` poza zamrożenie z co najmniej `48h` odstępu po restarcie huba i ujednolić wszystkie czasy `CHG` do UTC.',
            feedback:
              'Wzorcowe zarządzanie zmianami: utrzymuje tempo prac dla czystych lokalizacji i usuwa kaskadowe kolizje.'
          },
          'catc155-act-force-all': {
            label: 'Omiń kontroler (`--force-ignore-freeze`) i restartuj hub razem z fabryką.',
            feedback:
              'Wywołuje złożony incydent P1 oraz naruszenie kwartalnego freeze!'
          },
          'catc155-act-ad-hoc': {
            label: 'Przestań wiązać harmonogramy SWIM z numerami ServiceNow `CHG`.',
            feedback:
              'Łamie wymogi audytu (`SOC2/ISO`) i odpowiedzialność operacyjną.'
          }
        },
        preconditions: [
          'Utrzymuj aktualną mapę `Site -> Upstream Hub / ISE / DNS` w NetBox/ITSM.',
          'Konwertuj wszystkie okna serwisowe oraz okresy zamrożenia do UTC.'
        ],
        riskWarning:
          'Nigdy nie restartuj regionalnego węzła tranzytowego tej samej nocy co podległych mu zakładów — izoluj domeny awarii!',
        preventionSummary:
          'Wbuduj walidator zamrożeń i zależności międzyzakładowych (`labs/catc-change-report-generator/`) w bramkę zatwierdzania fal SWIM.'
      }
    }
  );
})();
