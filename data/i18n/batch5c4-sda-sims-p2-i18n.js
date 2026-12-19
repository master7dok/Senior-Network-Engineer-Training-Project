// Batch 5C.4 Cisco SD-Access 4-Stage Troubleshooting Simulator Localization (Part 2: Scenarios 205–218)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and reg().
// Preserves CLI commands, error codes, IP addresses, VRFs, SGTs, VLANs, ports, protocol names, and Cisco/IEEE acronyms in English.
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

  // 205
  reg(
    'sda-sim-ise-pxgrid-sync-outage',
    {
      title: 'Нова політика TrustSec SGACL, розгорнута в ISE, ніколи не зʼявляється в Catalyst Center або на вузлах Fabric Edge',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Команда безпеки оновила матрицю TrustSec у Cisco ISE (`10.250.2.10`), додавши новий контракт, який забороняє доступ із `SGT 15 (Contractors)` до `SGT 20 (ERP_Servers)`. Через дві години Catalyst Center (`10.250.1.10`) усе ще показує стару матрицю, а `FE-B1-01` застосовує застарілі правила.',
        reportedTopology:
          '`ISE PAN/pxGrid (10.250.2.10)` <-> `TCP 8910 pxGrid` <-> `Catalyst Center (10.250.1.10)` -> `FE-B1-01 (CTS env-data)`.',
        initialConstraints:
          'Не вимикайте перевірку TLS-сертифікатів на pxGrid і не переходьте на ручні локальні SGACL на комутаторах; відновіть автентифіковану синхронізацію pxGrid.'
      },
      stage2Probes: {
        'sda205-probe-pxgrid-cert': {
          label: 'Перевірити статус клієнта ISE pxGrid та журнали інтеграції ISE у Catalyst Center',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): RADIUS/TACACS працює штатно, проте **сертифікат pxGrid на ISE прострочився вчора**, розірвавши mTLS-синхронізацію TCP `8910`, тому Catalyst Center узагалі не отримує оновлення матриці/SGACL TrustSec!'
        },
        'sda205-probe-cts-env': {
          label: 'Перевірити версію даних середовища TrustSec і час останнього завантаження на `FE-B1-01`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): `FE-B1-01` і далі безпомилково використовує кешовану матрицю дводенної давності — це доводить, що збій стався вище за ланцюгом у каналі синхронізації pxGrid між ISE і Catalyst Center (або під час push CoA), а не в TCAM комутатора.'
        },
        'sda205-probe-lisp-map': {
          label: 'Перевірити LISP Map-Cache на `FE-B1-01` для ERP-сервера `SGT 20`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрутизація LISP працює справно; нове правило TrustSec просто не поширилося з ISE.'
        }
      },
      stage3Hypotheses: {
        'sda205-hyp-1': {
          label: 'Сертифікат сервера ISE pxGrid прострочився, що порушило mTLS (`TCP 8910`) між ISE і Catalyst Center та зупинило синхронізацію матриці TrustSec на вузли Edge.',
          feedback:
            'Точний збіг: `PKIX path validation failed — cert expired` чітко пояснює, чому RADIUS лишився `ACTIVE`, тоді як pxGrid відвалився, а `FE-B1-01` застряг на матриці дводенної давності.'
        },
        'sda205-hyp-2': {
          label: '`FE-B1-01` втратив свої облікові дані `cts credentials` PAC із вузлом ISE PSN.',
          feedback:
            'Спростовано: збій синхронізації відбувається вище за потоком між ISE pxGrid і Catalyst Center, ще до того як комутатори отримують оновлену політику.'
        },
        'sda205-hyp-3': {
          label: 'VXLAN-GPO не може переносити `SGT 15`.',
          feedback:
            'Спростовано: VXLAN-GPO переносить 16-бітне поле SGT (0–65535); `SGT 15` повністю підтримується.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda205-act-safe': {
            label: 'Поновити й привʼязати підписаний корпоративним CA сертифікат ISE pxGrid (зі збереженням суворої перевірки mTLS), за потреби ротації імпортувати оновлений ланцюжок CA/root у Catalyst Center Trustpool, повторно схвалити клієнта pxGrid на ISE, запустити TrustSec Policy Resync і переконатися, що `FE-B1-01` завантажив нову версію матриці.',
            feedback:
              'Схвалене рішення: відновлює зашифровану двосторонньо автентифіковану синхронізацію pxGrid без послаблення безпеки PKI.'
          },
          'sda205-act-manual-sgacl': {
            label: 'Підключитися по SSH до всіх 85 комутаторів Edge і вручну прописати локально `cts role-based permissions from 15 to 20 deny`.',
            feedback:
              'Порушує обмеження та спричиняє серйозний дрейф конфігурації: під час наступної синхронізації ISE ручні записи на комутаторах буде перезаписано або вони непередбачувано розійдуться.'
          },
          'sda205-act-selfsigned-disable': {
            label: 'Назавжди вимкнути перевірку сертифікатів і ланцюжка довіри для pxGrid.',
            feedback:
              'Порушує обмеження та робить розповсюдження політик TrustSec уразливим до атак «людина посередині» (MitM).'
          }
        },
        preconditions: [
          'Перевірте синхронізацію NTP між ISE PAN/pxGrid (`10.250.2.10`), Catalyst Center (`10.250.1.10`) і сервером CA.',
          'Підтвердьте, що поновлений сертифікат ISE містить обидва EKU (`Server Auth` і `Client Auth`) та відповідні SAN (FQDN + IP).'
        ],
        riskWarning:
          'Заміна активного сертифіката ISE pxGrid короткочасно перезапускає службу pxGrid (~15–30 секунд), тимчасово відʼєднуючи активних підписників (Catalyst Center, FMC, Stealthwatch) до автоматичного перепідключення.',
        preventionSummary:
          'Відстежуйте термін дії сертифікатів (попередження `<30` днів) для ISE pxGrid/EAP, Catalyst Center і WLC через автоматизовані перевірки SIEM/Prometheus та автоматизуйте поновлення через ACME/SCEP.'
      }
    },
    {
      title: 'Nowa polityka TrustSec SGACL wdrożona w ISE nigdy nie pojawia się w Catalyst Center ani na węzłach Fabric Edge',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Zespół bezpieczeństwa zaktualizował macierz TrustSec w Cisco ISE (`10.250.2.10`), dodając nowy kontrakt blokujący ruch z `SGT 15 (Contractors)` do `SGT 20 (ERP_Servers)`. Dwie godziny później Catalyst Center (`10.250.1.10`) nadal wyświetla starą macierz, a `FE-B1-01` egzekwuje nieaktualne reguły.',
        reportedTopology:
          '`ISE PAN/pxGrid (10.250.2.10)` <-> `TCP 8910 pxGrid` <-> `Catalyst Center (10.250.1.10)` -> `FE-B1-01 (CTS env-data)`.',
        initialConstraints:
          'Nie wyłączaj weryfikacji certyfikatów TLS na pxGrid i nie przechodź na ręczne lokalne SGACL na przełącznikach; przywróć uwierzytelnioną synchronizację pxGrid.'
      },
      stage2Probes: {
        'sda205-probe-pxgrid-cert': {
          label: 'Sprawdź status klienta ISE pxGrid i logi integracji ISE w Catalyst Center',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): RADIUS/TACACS działa poprawnie, jednak **certyfikat pxGrid na ISE wygasł wczoraj**, zrywając synchronizację mTLS TCP `8910`, przez co Catalyst Center nie otrzymuje żadnych aktualizacji macierzy/SGACL TrustSec!'
        },
        'sda205-probe-cts-env': {
          label: 'Sprawdź wersję danych środowiska TrustSec i czas ostatniego pobrania na `FE-B1-01`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): `FE-B1-01` nadal bezbłędnie korzysta z pamięci podręcznej sprzed 2 dni — dowodzi to, że awaria leży wyżej w kanale synchronizacji pxGrid między ISE i Catalyst Center (lub wypychaniu CoA), a nie w pamięci TCAM przełącznika.'
        },
        'sda205-probe-lisp-map': {
          label: 'Sprawdź LISP Map-Cache na `FE-B1-01` dla serwera ERP `SGT 20`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): routing LISP działa poprawnie; nowa reguła TrustSec po prostu nie wydostała się z ISE.'
        }
      },
      stage3Hypotheses: {
        'sda205-hyp-1': {
          label: 'Certyfikat serwera ISE pxGrid wygasł, przerywając mTLS (`TCP 8910`) między ISE i Catalyst Center oraz wstrzymując synchronizację macierzy TrustSec do węzłów Edge.',
          feedback:
            'Dokładne dopasowanie: `PKIX path validation failed — cert expired` jasno wyjaśnia, dlaczego RADIUS pozostał `ACTIVE`, podczas gdy pxGrid padł, a `FE-B1-01` zatrzymał się na macierzy sprzed 2 dni.'
        },
        'sda205-hyp-2': {
          label: '`FE-B1-01` utracił swoje poświadczenia `cts credentials` PAC wobec węzła ISE PSN.',
          feedback:
            'Obalone: awaria synchronizacji występuje wyżej między ISE pxGrid i Catalyst Center, zanim przełączniki w ogóle otrzymają zaktualizowaną politykę.'
        },
        'sda205-hyp-3': {
          label: 'VXLAN-GPO nie obsługuje przenoszenia `SGT 15`.',
          feedback:
            'Obalone: VXLAN-GPO przenosi 16-bitowe pole SGT (0–65535); `SGT 15` jest w pełni wspierany.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda205-act-safe': {
            label: 'Odnów i podepnij certyfikat ISE pxGrid podpisany przez korporacyjne CA (zachowując ścisłą walidację mTLS), w razie rotacji zaimportuj zaktualizowany łańcuch CA/root do Catalyst Center Trustpool, ponownie zatwierdź klienta pxGrid w ISE, uruchom TrustSec Policy Resync i zweryfikuj, że `FE-B1-01` pobrał nową wersję macierzy.',
            feedback:
              'Zatwierdzona naprawa: przywraca szyfrowaną, wzajemnie uwierzytelnioną synchronizację pxGrid bez osłabiania bezpieczeństwa PKI.'
          },
          'sda205-act-manual-sgacl': {
            label: 'Zaloguj się przez SSH na wszystkie 85 przełączników Edge i ręcznie wpisz lokalnie `cts role-based permissions from 15 to 20 deny`.',
            feedback:
              'Narusza ograniczenie i powoduje poważny dryf konfiguracji: przy następnej synchronizacji ISE ręczne wpisy zostaną nadpisane lub rozjadą się nieprzewidywalnie.'
          },
          'sda205-act-selfsigned-disable': {
            label: 'Trwale wyłącz walidację certyfikatów i weryfikację łańcucha zaufania dla pxGrid.',
            feedback:
              'Narusza ograniczenie i naraża dystrybucję polityk TrustSec na ataki typu man-in-the-middle.'
          }
        },
        preconditions: [
          'Zweryfikuj synchronizację NTP pomiędzy ISE PAN/pxGrid (`10.250.2.10`), Catalyst Center (`10.250.1.10`) i serwerem CA.',
          'Potwierdź, że odnowiony certyfikat ISE zawiera oba EKU (`Server Auth` i `Client Auth`) oraz pasujące pola SAN (FQDN + IP).'
        ],
        riskWarning:
          'Podmiana aktywnego certyfikatu ISE pxGrid powoduje krótki restart usługi pxGrid (~15–30 sekund), chwilowo rozłączając aktywnych subskrybentów (Catalyst Center, FMC, Stealthwatch) do czasu automatycznego ponownego połączenia.',
        preventionSummary:
          'Monitoruj wygasanie certyfikatów (alert `<30` dni) dla ISE pxGrid/EAP, Catalyst Center oraz WLC poprzez zautomatyzowane testy SIEM/Prometheus i automatyzuj odnawianie za pomocą ACME/SCEP.'
      }
    }
  );

  // 206
  reg(
    'sda-sim-sgacl-deny-unknown-sgt-erp',
    {
      title: 'Користувачі філії мають доступ до ERP до ввімкнення примусового режиму TrustSec, а потім отримують блокування через Unknown SGT (0)',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після переведення матриці TrustSec із режиму Monitor у режим Enforce для `SGT 20 (ERP_Servers)` користувачі кампусної фабрики (`SGT 4 Employees`) продовжують нормально працювати з ERP, проте користувачі зі старої нефабричної філії (`10.251.80.0/24`) раптово заблоковані на 100%!',
        reportedTopology:
          '`Legacy Branch 10.251.80.0/24` -> `WAN Router` -> `BN-01` -> `FE-DC-01 (ERP 10.251.90.50, SGT 20)`.',
        initialConstraints:
          'Залиште режим TrustSec Enforcement активним для `SGT 20 (ERP_Servers)` і не відкривайте глобально `Permit IP` із `SGT 0 (Unknown)`.'
      },
      stage2Probes: {
        'sda206-probe-cts-counters': {
          label: 'Перевірити лічильники RBACL TrustSec і таблицю IP-to-SGT на `FE-DC-01` (комутатор ERP)',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): трафік нефабричної філії приходить на `FE-DC-01` із тегом **`SGT 0 (Unknown)`**, оскільки для `10.251.80.0/24` не існує привʼязки IP-to-SGT (статичного зіставлення підмережі до SGT або SXP), тому він миттєво потрапляє під `DENY_ALL_IP` для `0 -> 20`!'
        },
        'sda206-probe-sgt-emp': {
          label: 'Перевірити для порівняння лічильник кампусної групи `SGT 4 (Employees)` до `SGT 20`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): користувачі кампусної фабрики несуть `SGT 4` inline у VXLAN-GPO і потрапляють під явне правило дозволу, що доводить коректність самого контракту ERP для тегованого трафіку.'
        },
        'sda206-probe-bgp-branch': {
          label: 'Перевірити таблицю маршрутизації BGP на `BN-01` для `10.251.80.0/24`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрутизація L3 справна; трафік доходить до `FE-DC-01` і відкидається виключно вихідним SGACL `0 -> 20`.'
        }
      },
      stage3Hypotheses: {
        'sda206-hyp-1': {
          label: 'Застаріла підмережа філії `10.251.80.0/24` не має зіставлення класифікації IP-to-SGT (subnet-to-SGT або SXP), тому приходить на `FE-DC-01` з тегом `SGT 0 (Unknown)` і блокується активним SGACL `DENY_ALL_IP` до `SGT 20`.',
          feedback:
            'Точний збіг: `842,910` спрацювань `HW-Deny` на напрямку `From: 0 (Unknown) To: 20 (ERP_Servers)` за повної відсутності записів `sgt-map` для `10.251.80.0/24`.'
        },
        'sda206-hyp-2': {
          label: 'Маршрутизатор WAN зрізав заголовки VXLAN-GPO усередині кампусної фабрики.',
          feedback:
            'Спростовано: застаріла філія не входить до фабрики; вона взагалі не інкапсулювала трафік у VXLAN-GPO, тому класифікація має виконуватися через SXP або зіставлення IP-to-SGT на Border/ISE.'
        },
        'sda206-hyp-3': {
          label: 'Мережева карта ERP-сервера відкинула TCP-пакети через невідповідність VLAN.',
          feedback:
            'Спростовано: апаратні лічильники SGACL на `FE-DC-01` відкинули всі `842,910` пакетів ще до виходу в бік ERP-сервера.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda206-act-safe': {
            label: 'Додати авторитетне зіставлення підмережі до SGT (`10.251.80.0/24 -> SGT 4 Employees` або виділений `SGT 8 Legacy_Branch`) у ISE IP-SGT Static Mappings / розповсюдження SXP на `BN-01` і `FE-DC-01`, перевірити, що SGACL `SGT 4/8 -> 20` дозволяє ERP, та підтвердити припинення дропів `0 -> 20`.',
            feedback:
              'Схвалене рішення Zero-Trust: явно класифікує трафік застарілої філії без послаблення захисту за замовчуванням для `SGT 0 (Unknown)`.'
          },
          'sda206-act-permit-sgt0': {
            label: 'Назавжди змінити клітинку TrustSec `SGT 0 (Unknown) -> SGT 20 (ERP_Servers)` на `Permit IP`.',
            feedback:
              'Порушує обмеження та руйнує мікросегментацію: дозволяє будь-якому некласифікованому або підробленому вузлу обходити авторизацію ERP.'
          },
          'sda206-act-disable-cts': {
            label: 'Виконати глобально `no cts role-based enforcement` на `FE-DC-01`.',
            feedback:
              'Порушує обмеження: вимикає примусове застосування TrustSec для кожного сервера, підключеного до `FE-DC-01`.'
          }
        },
        preconditions: [
          'Переконайтеся, що `10.251.80.0/24` не перетинається з гостьовими чи недовіреними підмережами філії перед призначенням `SGT 4` (краще виділити окремий `SGT 8 Legacy_Branch`, якщо сегмент змішаний).',
          'Підтвердьте, що `FE-DC-01` і `BN-01` узгоджено отримують привʼязки SXP/ISE (`show cts role-based sgt-map all`).'
        ],
        riskWarning:
          'Перед переведенням БУДЬ-ЯКОЇ клітинки матриці TrustSec із Monitor у Enforce у продакшені завжди тримайте режим Monitor протягом 7–14 днів і перевіряйте спрацювання `From: 0 (Unknown)`, щоб виявити нетеговані застарілі підмережі.',
        preventionSummary:
          'Запровадьте обовʼязковий базовий аудит у режимі TrustSec Monitor з аналізом `show cts role-based counters from 0` та повною привʼязкою IPAM-to-SGT для всіх нефабричних філій перед увімкненням SGACL.'
      }
    },
    {
      title: 'Użytkownicy oddziału mają dostęp do ERP do momentu włączenia egzekwowania TrustSec, po czym są blokowani jako Unknown SGT (0)',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Natychmiast po przełączeniu macierzy TrustSec z trybu Monitor na Enforce dla `SGT 20 (ERP_Servers)` użytkownicy fabricu kampusowego (`SGT 4 Employees`) nadal bez problemu korzystają z ERP, ale użytkownicy ze starszego oddziału spoza fabricu (`10.251.80.0/24`) są nagle zablokowani w 100%!',
        reportedTopology:
          '`Legacy Branch 10.251.80.0/24` -> `WAN Router` -> `BN-01` -> `FE-DC-01 (ERP 10.251.90.50, SGT 20)`.',
        initialConstraints:
          'Utrzymaj aktywne egzekwowanie TrustSec dla `SGT 20 (ERP_Servers)` i nie otwieraj globalnie reguły `Permit IP` z `SGT 0 (Unknown)`.'
      },
      stage2Probes: {
        'sda206-probe-cts-counters': {
          label: 'Sprawdź liczniki RBACL TrustSec oraz tabelę IP-to-SGT na `FE-DC-01` (przełącznik ERP)',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): ruch ze starszego oddziału dociera do `FE-DC-01` ze znacznikiem **`SGT 0 (Unknown)`**, ponieważ dla `10.251.80.0/24` brakuje mapowania IP-to-SGT (statycznego przypisania podsieci do SGT lub SXP), przez co od razu trafia w `DENY_ALL_IP` dla `0 -> 20`!'
        },
        'sda206-probe-sgt-emp': {
          label: 'Dla porównania sprawdź licznik dla kampusowej grupy `SGT 4 (Employees)` do `SGT 20`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): użytkownicy fabricu kampusowego przenoszą `SGT 4` inline w VXLAN-GPO i pasują do jawnej reguły zezwalającej, co dowodzi poprawności samego kontraktu ERP dla ruchu oznaczonego tagiem.'
        },
        'sda206-probe-bgp-branch': {
          label: 'Sprawdź tablicę routingu BGP na `BN-01` dla `10.251.80.0/24`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): routing L3 działa poprawnie; ruch dociera do `FE-DC-01` i jest odrzucany wyłącznie przez wyjściowy SGACL `0 -> 20`.'
        }
      },
      stage3Hypotheses: {
        'sda206-hyp-1': {
          label: 'Starsza podsieć oddziału `10.251.80.0/24` nie posiada mapowania klasyfikacji IP-to-SGT (subnet-to-SGT lub SXP), trafia na `FE-DC-01` z tagiem `SGT 0 (Unknown)` i zostaje zablokowana przez aktywny SGACL `DENY_ALL_IP` do `SGT 20`.',
          feedback:
            'Dokładne dopasowanie: `842,910` trafień `HW-Deny` na parze `From: 0 (Unknown) To: 20 (ERP_Servers)` przy braku wpisów `sgt-map` dla `10.251.80.0/24`.'
        },
        'sda206-hyp-2': {
          label: 'Router WAN usunął nagłówki VXLAN-GPO wewnątrz fabricu kampusowego.',
          feedback:
            'Obalone: starszy oddział nie jest w fabricu; w ogóle nie enkapsulował ruchu w VXLAN-GPO, więc klasyfikacja musi odbywać się przez SXP lub mapowanie IP-to-SGT na Border/ISE.'
        },
        'sda206-hyp-3': {
          label: 'Karta sieciowa serwera ERP odrzuciła pakiety TCP z powodu niezgodności VLAN.',
          feedback:
            'Obalone: sprzętowe liczniki SGACL na `FE-DC-01` odrzuciły wszystkie `842,910` pakietów jeszcze przed wyjściem w stronę serwera ERP.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda206-act-safe': {
            label: 'Dodaj autorytatywne mapowanie podsieci do SGT (`10.251.80.0/24 -> SGT 4 Employees` lub dedykowany `SGT 8 Legacy_Branch`) w ISE IP-SGT Static Mappings / rozgłaszaniu SXP na `BN-01` i `FE-DC-01`, zweryfikuj, że SGACL `SGT 4/8 -> 20` zezwala na ERP i potwierdź zatrzymanie dropów `0 -> 20`.',
            feedback:
              'Zatwierdzona naprawa Zero-Trust: jawnie klasyfikuje ruch ze starszego oddziału bez osłabiania domyślnej blokady `SGT 0 (Unknown)`.'
          },
          'sda206-act-permit-sgt0': {
            label: 'Zmień na stałe komórkę TrustSec `SGT 0 (Unknown) -> SGT 20 (ERP_Servers)` na `Permit IP`.',
            feedback:
              'Narusza ograniczenie i niszczy mikrosegmentację: pozwala każdemu niesklasyfikowanemu lub podszytemu punktowi końcowemu ominąć autoryzację ERP.'
          },
          'sda206-act-disable-cts': {
            label: 'Uruchom globalnie `no cts role-based enforcement` na `FE-DC-01`.',
            feedback:
              'Narusza ograniczenie: wyłącza egzekwowanie TrustSec dla każdego serwera podłączonego do `FE-DC-01`.'
          }
        },
        preconditions: [
          'Sprawdź, czy `10.251.80.0/24` nie pokrywa się z podsieciami gościnnymi ani niezaufanymi przed przypisaniem `SGT 4` (dla ruchu mieszanego preferuj osobny `SGT 8 Legacy_Branch`).',
          'Potwierdź, że `FE-DC-01` i `BN-01` spójnie odbierają mapowania SXP/ISE (`show cts role-based sgt-map all`).'
        ],
        riskWarning:
          'Przed przełączeniem DOWOLNEJ komórki macierzy TrustSec z Monitor na Enforce na produkcji zawsze utrzymuj tryb Monitor przez 7–14 dni i przeglądaj trafienia `From: 0 (Unknown)`, aby wyłapać nieoznakowane starsze podsieci.',
        preventionSummary:
          'Wymagaj obowiązkowego pomiaru bazowego w trybie TrustSec Monitor z przeglądem `show cts role-based counters from 0` oraz pełnego mapowania IPAM-to-SGT oddziałów spoza fabricu przed włączeniem SGACL.'
      }
    }
  );

  // 207
  reg(
    'sda-sim-sxp-speaker-listener-down',
    {
      title: 'Міжмережевий екран Fusion бачить нуль динамічних привʼязок SGT після зміни піра SXP',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Кампусний вузол Border `BN-01` (`10.250.0.100`) бездоганно передає трафік користувачів на Fusion Firewall `FW-FUSION-01` (`10.250.5.10`), проте правила файрвола, які зіставляють динамічний SGT `Employees (4)`, раптово перестали спрацьовувати й трафік потрапляє в загальне недовірене правило.',
        reportedTopology:
          '`BN-01 (SXP Speaker 10.250.0.100)` <-> `TCP 64999` <-> `FW-FUSION-01 (SXP Listener 10.250.5.10)`.',
        initialConstraints:
          'Не замінюйте динамічні правила файрвола на базі SGT широкими IP-правилами `/16`; відновіть автентифікований канал SXP v4 speaker/listener.'
      },
      stage2Probes: {
        'sda207-probe-sxp-conn': {
          label: 'Перевірити `show cts sxp connections` і `show cts sxp summary` на `BN-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): зʼєднання SXP між `BN-01` і `FW-FUSION-01` застрягло у стані `Pending On` із помилкою `%CTS-3-SXP_CONN_ERROR: password mismatch (TCP-MD5 fail)` на TCP `64999`!'
        },
        'sda207-probe-fw-sxp': {
          label: 'Перевірити пароль SXP за замовчуванням і режим піра на `FW-FUSION-01`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): щоквартальна ротація паролів оновила секрет SXP MD5 на `FW-FUSION-01` без оновлення `BN-01`, що миттєво розірвало TCP `64999` і очистило вивчені привʼязки IP-to-SGT на файрволі.'
        },
        'sda207-probe-vxlan-sgt': {
          label: 'Перевірити інкапсуляцію VXLAN-GPO всередині фабрики на `FE-B1-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): VXLAN-GPO усередині фабрики працює нормально; зламався лише позасмуговий керуючий канал SXP у бік файрвола без CTS.'
        }
      },
      stage3Hypotheses: {
        'sda207-hyp-1': {
          label: 'Невідповідність пароля SXP TCP-MD5 після ротації секрету на `FW-FUSION-01` розірвала зʼєднання speaker/listener на `TCP 64999`, залишивши файрвол із нулем динамічних привʼязок IP-to-SGT.',
          feedback:
            'Підтверджено станом `Pending On`, повідомленням `%CTS-3-SXP_CONN_ERROR` та розбіжністю версії секрету між `BN-01` і `FW-FUSION-01`.'
        },
        'sda207-hyp-2': {
          label: 'Обидва пристрої були налаштовані як `Speaker` замість пари `Speaker`/`Listener`.',
          feedback:
            'Спростовано: `show cts sxp connections detail` явно підтверджує режим `Speaker/Listener`.'
        },
        'sda207-hyp-3': {
          label: 'SXP версії 4 не підтримує привʼязки IPv4.',
          feedback:
            'Спростовано: SXP v4 підтримує привʼязки IPv4, IPv6 та VRF/підмереж із keepalive-пакетами.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda207-act-safe': {
            label: 'Оновити пароль піра SXP на `BN-01` (краще використовувати секрет для конкретного піра зі сховища секретів / автоматизації Catalyst Center) відповідно до `FW-FUSION-01`, перевірити перехід зʼєднання у стан `On` (`v4`) і підтвердити відновлення кількості привʼязок IP-to-SGT на файрволі.',
            feedback:
              'Схвалене рішення: відновлює зашифроване/автентифіковане розповсюдження SXP по TCP `64999` без зниження гранулярності політик файрвола.'
          },
          'sda207-act-no-pass': {
            label: 'Прибрати паролі SXP (`password none`) одночасно на `BN-01` і `FW-FUSION-01`.',
            feedback:
              'Регресія безпеки: залишає TCP `64999` без автентифікації та відкриває можливість підробленої інʼєкції IP-to-SGT.'
          },
          'sda207-act-broad-fw': {
            label: 'Видалити умови SGT на `FW-FUSION-01` і дозволити необмежений доступ для `10.251.0.0/16`.',
            feedback:
              'Порушує обмеження та руйнує принцип найменших привілеїв на файрволі.'
          }
        },
        preconditions: [
          'Отримайте затверджений секрет SXP зі сховища паролів (ніколи не зберігайте відкритий текст у git або чаті).',
          'Переконайтеся, що обидва піри дозволяють TCP `64999` в обидва боки між `10.250.0.100` і `10.250.5.10`.'
        ],
        riskWarning:
          'Уникайте єдиного спільного глобального `cts sxp default password`, якщо виконуєте ротацію пірів по черзі; застосовуйте індивідуальні паролі на піра або синхронну автоматизацію, щоб запобігти простоям.',
        preventionSummary:
          'Керуйте обліковими даними пірів SXP через узгоджені процеси ротації IaC/Catalyst Center і негайно генеруйте алерт, якщо будь-яке зʼєднання SXP перебуває поза станом `On` довше 60 секунд.'
      }
    },
    {
      title: 'Zapora Fusion widzi zero dynamicznych powiązań SGT po zmianie peera SXP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Kampusowy węzeł Border `BN-01` (`10.250.0.100`) poprawnie przekazuje ruch użytkowników do Fusion Firewall `FW-FUSION-01` (`10.250.5.10`), jednak reguły zapory dopasowujące dynamiczny SGT `Employees (4)` nagle przestały pasować i ruch wpada do ogólnej reguły niezaufanej.',
        reportedTopology:
          '`BN-01 (SXP Speaker 10.250.0.100)` <-> `TCP 64999` <-> `FW-FUSION-01 (SXP Listener 10.250.5.10)`.',
        initialConstraints:
          'Nie zastępuj dynamicznych reguł zapory opartych na SGT szerokimi regułami IP `/16`; przywróć uwierzytelniony kanał SXP v4 speaker/listener.'
      },
      stage2Probes: {
        'sda207-probe-sxp-conn': {
          label: 'Sprawdź `show cts sxp connections` oraz `show cts sxp summary` na `BN-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): połączenie SXP między `BN-01` a `FW-FUSION-01` utknęło w stanie `Pending On` z błędem `%CTS-3-SXP_CONN_ERROR: password mismatch (TCP-MD5 fail)` na TCP `64999`!'
        },
        'sda207-probe-fw-sxp': {
          label: 'Zweryfikuj domyślne hasło SXP i tryb peera na `FW-FUSION-01`',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): kwartalna rotacja haseł zaktualizowała sekret SXP MD5 na `FW-FUSION-01` bez aktualizacji `BN-01`, natychmiast zrywając TCP `64999` i czyszcząc nauczone powiązania IP-to-SGT na zaporze.'
        },
        'sda207-probe-vxlan-sgt': {
          label: 'Sprawdź enkapsulację VXLAN-GPO wewnątrz fabricu na `FE-B1-01`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): VXLAN-GPO wewnątrz fabricu działa poprawnie; awarii uległ wyłącznie pozapasmowy kanał sterowania SXP w kierunku zapory bez CTS.'
        }
      },
      stage3Hypotheses: {
        'sda207-hyp-1': {
          label: 'Niezgodne hasło SXP TCP-MD5 po rotacji sekretu na `FW-FUSION-01` zerwało połączenie speaker/listener na `TCP 64999`, pozostawiając zaporę z zerową liczbą dynamicznych powiązań IP-to-SGT.',
          feedback:
            'Potwierdzone przez stan `Pending On`, log `%CTS-3-SXP_CONN_ERROR` oraz niezgodność wersji sekretu między `BN-01` i `FW-FUSION-01`.'
        },
        'sda207-hyp-2': {
          label: 'Oba urządzenia były skonfigurowane jako `Speaker` zamiast `Speaker`/`Listener`.',
          feedback:
            'Obalone: `show cts sxp connections detail` jednoznacznie potwierdza tryb `Speaker/Listener`.'
        },
        'sda207-hyp-3': {
          label: 'SXP w wersji 4 nie obsługuje powiązań IPv4.',
          feedback:
            'Obalone: SXP v4 obsługuje powiązania IPv4, IPv6 oraz VRF/podsieci z mechanizmem keepalive.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda207-act-safe': {
            label: 'Zaktualizuj hasło peera SXP na `BN-01` (preferując sekret dedykowany dla peera ze skarbca haseł / automatyzacji Catalyst Center), aby pasowało do `FW-FUSION-01`, zweryfikuj przejście połączenia w stan `On` (`v4`) i potwierdź ponowne zapełnienie licznika powiązań IP-to-SGT na zaporze.',
            feedback:
              'Zatwierdzona naprawa: przywraca szyfrowaną/uwierzytelnioną propagację SXP na TCP `64999` bez utraty szczegółowości polityk zapory.'
          },
          'sda207-act-no-pass': {
            label: 'Usuń hasła SXP (`password none`) zarówno na `BN-01`, jak i na `FW-FUSION-01`.',
            feedback:
              'Regresja bezpieczeństwa: pozostawia TCP `64999` bez uwierzytelnienia i podatnym na fałszywe wstrzykiwanie IP-to-SGT.'
          },
          'sda207-act-broad-fw': {
            label: 'Usuń warunki SGT na `FW-FUSION-01` i zezwól na nieograniczony dostęp dla `10.251.0.0/16`.',
            feedback:
              'Narusza ograniczenie i niszczy egzekwowanie zasady najmniejszych uprawnień na zaporze.'
          }
        },
        preconditions: [
          'Pobierz zatwierdzony sekret SXP ze skarbca haseł (nigdy nie wpisuj czystego tekstu w git ani na czacie).',
          'Potwierdź, że oba peery zezwalają na dwukierunkowy ruch TCP `64999` między `10.250.0.100` a `10.250.5.10`.'
        ],
        riskWarning:
          'Unikaj polegania na jednym wspólnym globalnym `cts sxp default password`, jeśli rotujesz peery pojedynczo; stosuj hasła specyficzne dla peera lub zsynchronizowaną automatyzację, aby zapobiegać przerwom.',
        preventionSummary:
          'Zarządzaj poświadczeniami peerów SXP przez skoordynowane procedury rotacji IaC/Catalyst Center i natychmiast alarmuj, gdy dowolne połączenie SXP wyjdzie ze stanu `On` na dłużej niż 60 sekund.'
      }
    }
  );

  // 208
  reg(
    'sda-sim-tcam-exhaustion-sgacl-c9300',
    {
      title: 'Комутатор Edge Catalyst 9300 не може запрограмувати нові SGACL і пише в лог помилки переповнення апаратного TCAM',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після того як команда безпеки розширила матрицю TrustSec до понад 900 мікросегментованих SGT і детальних ACE зі списками портів L4, `FE-B3-04` (`C9300-48U`) почав логувати `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` та не застосовувати щойно додані SGACL, непередбачувано пересилаючи потоки на CPU або блокуючи їх.',
        reportedTopology:
          '`FE-B3-04 (C9300-48U)` отримує повне завантаження TrustSec (`900+ SGTs`, `4800+ SGACL ACEs`) від `ISE (10.250.2.10)`.',
        initialConstraints:
          'Не вимикайте глобально примусове застосування TrustSec у всій будівлі; безпечно оптимізуйте споживання SGACL/TCAM та відновіть детерміновану апаратну фільтрацію.'
      },
      stage2Probes: {
        'sda208-probe-tcam-util': {
          label: 'Перевірити утилізацію апаратного TCAM і помилки завантаження FMFP/FED на `FE-B3-04`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): сегмент **`Security Access Control Output` TCAM на Catalyst 9300 заповнений на 100.0% (`2048/2048`)**! Оскільки SGACL розгортаються на кожну клітинку матриці `(Source SGT, Dest SGT, ACE line)`, яка пушиться на комутатор, апаратне програмування завершується помилкою.'
        },
        'sda208-probe-sgacl-cells': {
          label: 'Порахувати завантажені клітинки SGACL і перевірити, чи не запушив ISE зайві клітинки на `FE-B3-04`',
          analysis:
            'Допоміжне підтвердження (+3 хв MTTR): `FE-B3-04` обслуговує лише 4 SGT доступу (`Employees`, `Phones`, `Printers`, `Guests`), але завантажив `4,812` рядків RBACL, що охоплюють кожну пару SGT дата-центру та OT!'
        },
        'sda208-probe-isis-mem': {
          label: 'Перевірити використання пулу памʼяті IS-IS на `FE-B3-04`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): оперативної памʼяті control-plane достатньо; жорстким обмеженням є саме таблиця `Security Access Control Output` TCAM в ASIC UADP.'
        }
      },
      stage3Hypotheses: {
        'sda208-hyp-1': {
          label: 'Надмірно гранульовані клітинки матриці TrustSec у поєднанні з нефільтрованим завантаженням SGACL вичерпали `Security Access Control Output` TCAM на Catalyst 9300 (`2048/2048`, `100%`), викликавши `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`.',
          feedback:
            'Точний збіг: заповнення `100.0%` у таблиці `Security Access Control Output` напряму пояснює збій апаратного завантаження.'
        },
        'sda208-hyp-2': {
          label: 'Control Plane `CP-01` перестав анонсувати маршрути `/32` до `FE-B3-04`.',
          feedback:
            'Спростовано: збій локалізований виключно в таблиці ASIC TCAM для TrustSec.'
        },
        'sda208-hyp-3': {
          label: 'Витік оперативної памʼяті IOS-XE вичерпав системне ОЗП на `FE-B3-04`.',
          feedback:
            'Спростовано: `Processor Pool` має `68%` вільної DRAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda208-act-safe': {
            label: 'Прибрати надлишкові пари SGT / консолідувати однакові рядки ACE L4 у грубі рольові SGACL в ISE, увімкнути адресне завантаження політик за SGT (передавати лише SGACL для цільових SGT, реально підключених до `FE-B3-04`), за потреби перевірити оптимізацію ACL-сегмента через `sdm prefer` і переконатися, що TCAM впав нижче `70%` без помилок `OBJ_DWNLD`.',
            feedback:
              'Схвалене архітектурне рішення: масштабує TrustSec акуратно в межах апаратних лімітів Catalyst 9300 UADP зі збереженням повного примусового захисту.'
          },
          'sda208-act-disable-cts': {
            label: 'Назавжди виконати `no cts role-based enforcement` на всіх комутаторах Building 3.',
            feedback:
              'Порушує обмеження: знімає мікросегментацію замість оптимізації гігієни матриці SGACL.'
          },
          'sda208-act-reload-loop': {
            label: 'Багаторазово перезавантажувати `FE-B3-04` у надії, що TCAM розшириться після завантаження.',
            feedback:
              'Марно: та сама надто велика матриця одразу заповнить `2048/2048` записів після повторної синхронізації.'
          }
        },
        preconditions: [
          'Експортуйте резервну копію поточної матриці TrustSec з ISE перед консолідацією ACE в SGACL.',
          'Задокументуйте, які цільові SGT фактично присутні на кампусних комутаторах Edge, а які — у точках контролю Data Center / Firewall.'
        ],
        riskWarning:
          'Ніколи не видаляйте діючі контракти `Deny` всліпу; залишайте складні прикладні/L7/порт-лист правила на stateful-файрволах (Fusion/DC NGFW), а для кампусних ASIC SGACL резервуйте компактні високовартісні рольові контракти.',
        preventionSummary:
          'Відстежуйте `tcam utilization` (алерт при `>75%`) на кожному Catalyst 9300/9400/9500 у телеметрії та впровадьте бюджети проєктування SGACL (`<=20` ACE на один SGACL, складні правила L7 виносьте на NGFW).'
      }
    },
    {
      title: 'Przełącznik Edge Catalyst 9300 nie może zaprogramować nowych SGACL i loguje błędy zapełnienia sprzętowego TCAM',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po rozbudowaniu przez zespół bezpieczeństwa macierzy TrustSec o ponad 900 mikrosegmentowanych SGT oraz szczegółowe reguły ACE z listami portów L4, `FE-B3-04` (`C9300-48U`) zaczął logować `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` i przestał egzekwować nowe SGACL, nieprzewidywalnie przekierowując lub blokując przepływy.',
        reportedTopology:
          '`FE-B3-04 (C9300-48U)` odbiera pełne pobranie TrustSec (`900+ SGTs`, `4800+ SGACL ACEs`) z `ISE (10.250.2.10)`.',
        initialConstraints:
          'Nie wyłączaj globalnie egzekwowania TrustSec w całym budynku; bezpiecznie zoptymalizuj zużycie SGACL/TCAM i przywróć deterministyczne egzekwowanie sprzętowe.'
      },
      stage2Probes: {
        'sda208-probe-tcam-util': {
          label: 'Sprawdź utylizację sprzętowego TCAM oraz błędy pobierania FMFP/FED na `FE-B3-04`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): wycinek **`Security Access Control Output` TCAM na Catalyst 9300 jest pełny w 100.0% (`2048/2048`)**! Ponieważ SGACL rozwijają się dla każdej komórki macierzy `(Source SGT, Dest SGT, ACE line)` wysłanej na przełącznik, zapis sprzętowy kończy się błędem.'
        },
        'sda208-probe-sgacl-cells': {
          label: 'Policz pobrane komórki SGACL i sprawdź, czy ISE nie wysłał zbędnych komórek na `FE-B3-04`',
          analysis:
            'Potwierdzenie pomocnicze (+3 min MTTR): `FE-B3-04` obsługuje tylko 4 dostępowe SGT (`Employees`, `Phones`, `Printers`, `Guests`), a mimo to pobrał `4,812` wpisów RBACL obejmujących każdą parę SGT z Data Center i OT!'
        },
        'sda208-probe-isis-mem': {
          label: 'Sprawdź wykorzystanie puli pamięci IS-IS na `FE-B3-04`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): pamięci RAM dla control-plane jest pod dostatkiem; twardym limitem jest tabela `Security Access Control Output` TCAM w układzie ASIC UADP.'
        }
      },
      stage3Hypotheses: {
        'sda208-hyp-1': {
          label: 'Zbyt szczegółowe komórki macierzy TrustSec wraz z niefiltrowanym pobieraniem SGACL wyczerpały `Security Access Control Output` TCAM na Catalyst 9300 (`2048/2048`, `100%`), wywołując `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`.',
          feedback:
            'Dokładne dopasowanie: utylizacja `100.0%` w tabeli `Security Access Control Output` bezpośrednio wyjaśnia błąd zapisu sprzętowego.'
        },
        'sda208-hyp-2': {
          label: 'Control Plane `CP-01` przestał rozgłaszać trasy `/32` do `FE-B3-04`.',
          feedback:
            'Obalone: awaria dotyczy wyłącznie tabeli ASIC TCAM mechanizmu TrustSec.'
        },
        'sda208-hyp-3': {
          label: 'Wyciek pamięci RAM w IOS-XE wyczerpał pamięć systemową na `FE-B3-04`.',
          feedback:
            'Obalone: `Processor Pool` posiada `68%` wolnej pamięci DRAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda208-act-safe': {
            label: 'Usuń nadmiarowe pary SGT / skonsoliduj identyczne linie ACE L4 w bardziej ogólne role SGACL w ISE, włącz pobieranie polityk ograniczone do SGT (wypychaj tylko SGACL pasujące do docelowych SGT faktycznie obecnych na `FE-B3-04`), w razie potrzeby zweryfikuj optymalizację wycinka ACL przez `sdm prefer` i potwierdź spadek TCAM poniżej `70%` bez błędów `OBJ_DWNLD`.',
            feedback:
              'Zatwierdzona naprawa architektoniczna: czysto skaluje TrustSec w granicach sprzętowych Catalyst 9300 UADP przy pełnym zachowaniu egzekwowania polityki.'
          },
          'sda208-act-disable-cts': {
            label: 'Uruchom na stałe `no cts role-based enforcement` na wszystkich przełącznikach w Building 3.',
            feedback:
              'Narusza ograniczenie: usuwa mikrosegmentację zamiast poprawić higienę macierzy SGACL.'
          },
          'sda208-act-reload-loop': {
            label: 'Wielokrotnie restartuj `FE-B3-04`, licząc na powiększenie TCAM po starcie.',
            feedback:
              'Bezcelowe: dokładnie ta sama przerośnięta macierz natychmiast zapełni `2048/2048` wpisów po ponownej synchronizacji.'
          }
        },
        preconditions: [
          'Wyeksportuj kopię zapasową bieżącej macierzy TrustSec z ISE przed konsolidacją reguł ACE w SGACL.',
          'Udokumentuj, które docelowe SGT faktycznie występują na kampusowych przełącznikach Edge, a które w punktach egzekwowania Data Center / Firewall.'
        ],
        riskWarning:
          'Nigdy nie usuwaj aktywnych kontraktów `Deny` w ciemno; złożone reguły aplikacyjne/L7/listy portów utrzymuj na stanowych zaporach (Fusion/DC NGFW), a kampusowe ASIC SGACL rezerwuj dla zwięzłych, kluczowych kontraktów między rolami.',
        preventionSummary:
          'Śledź `tcam utilization` (alert przy `>75%`) na każdym Catalyst 9300/9400/9500 w telemetrii oraz egzekwuj budżety projektowe SGACL (`<=20` ACE na jeden SGACL, złożone reguły L7 przenoszone na NGFW).'
      }
    }
  );

  // 209
  reg(
    'sda-sim-border-ebgp-stuck-idle',
    {
      title: 'Сусід eBGP на IP-Transit handoff вузла Border застряг у Idle/Active — ціла VN втратила зовнішній доступ',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після розгортання нової віртуальної мережі `VN_GUEST` (`VRF VN_GUEST`) вузол `BN-01` (`10.250.0.100`) не може обмінюватися маршрутами з маршрутизатором Fusion `FUS-RTR-01` (`198.51.100.1`), а гостьові клієнти не мають доступу до Інтернету.',
        reportedTopology:
          '`BN-01 (VRF VN_GUEST, VLAN 3002, 198.51.100.2, AS 65100)` <-> `FUS-RTR-01 (VRF VN_GUEST, 198.51.100.1, AS 65200)`.',
        initialConstraints:
          'Не переносіть `VN_GUEST` у глобальну таблицю маршрутизації; відновіть ізольоване сусідство VRF eBGP на суб-інтерфейсі handoff рівня L3.'
      },
      stage2Probes: {
        'sda209-probe-bgp-sum': {
          label: 'Перевірити `show bgp ipv4 unicast vrf VN_GUEST summary` і логи BGP-сусіда на `BN-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `BN-01` налаштовано `remote-as 65201` (одруківка!) замість `65200`, що викликає BGP NOTIFICATION `2/2 (peer in wrong AS)` і блокує піра VRF `VN_GUEST` у стані `Idle`!'
        },
        'sda209-probe-ping-vrf': {
          label: 'Підтвердити IP-доступність транзитного VLAN `3002` L3 всередині `vrf VN_GUEST`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): фізичний порт, тег dot1q `3002` і L3-адресація VRF повністю справні; не збігається лише значення BGP `remote-as`.'
        },
        'sda209-probe-lisp-guest': {
          label: 'Перевірити реєстрації LISP для клієнтів `VN_GUEST` на `CP-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): реєстрація overlay EID працює штатно; зовнішня доступність заблокована виключно через неробочий handoff eBGP на `BN-01`.'
        }
      },
      stage3Hypotheses: {
        'sda209-hyp-1': {
          label: 'Одруківка у секції сусіда BGP VRF `VN_GUEST` на `BN-01` (`remote-as 65201` замість AS `65200` на `FUS-RTR-01`) спричинила `NOTIFICATION 2/2 (peer in wrong AS)`, утримуючи eBGP у `Idle`.',
          feedback:
            'Підтверджено напряму повідомленням `%BGP-3-NOTIFICATION: 2/2 (peer in wrong AS)` та `AS 65201` у виводі `show bgp summary`.'
        },
        'sda209-hyp-2': {
          label: 'Інкапсуляція dot1q транзитного VLAN `3002` не збігається між `BN-01` і `FUS-RTR-01`.',
          feedback:
            'Спростовано: `ping vrf VN_GUEST 198.51.100.1` пройшов 5/5 усередині VRF.'
        },
        'sda209-hyp-3': {
          label: 'Catalyst Center передав некоректний VXLAN VNI для `VN_GUEST`.',
          feedback:
            'Спростовано: гостьові кінцеві точки чисто зареєструвалися в LISP `IID 4105`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda209-act-safe': {
            label: 'Змінити `remote-as` із `65201` на `65200` у секції `address-family ipv4 vrf VN_GUEST` на `BN-01` (відповідно до шаблону автоматичного handoff Catalyst Center), переконатися, що eBGP перейшов у `Established`, а маршрут `0.0.0.0/0` отримано та агрегат `VN_GUEST` анонсовано.',
            feedback:
              'Схвалене рішення: відновлює ізольований піринг VRF eBGP без жодного впливу на `VN_CORP` чи інші віртуальні мережі.'
          },
          'sda209-act-change-fusion': {
            label: 'Змінити глобальний BGP AS на `FUS-RTR-01` із `65200` на `65201`.',
            feedback:
              'Катастрофічний радіус ураження: ламає всі інші справні сусідства VRF (`VN_CORP`, `VN_IOT`, `VN_VOICE`), терміновані на `FUS-RTR-01`.'
          },
          'sda209-act-global-leak': {
            label: 'Перенести `198.51.100.1` у глобальну таблицю маршрутизації та прибрати ізоляцію VRF `VN_GUEST`.',
            feedback:
              'Порушує обмеження: знищує сегментацію між гостьовою та корпоративною мережами.'
          }
        },
        preconditions: [
          'Підтвердьте авторитетний BGP ASN маршрутизатора Fusion (`65200`) за проєктною документацією та справним сусідом `VN_CORP`.',
          'Оновіть значення AS також у Catalyst Center Provisioning, щоб майбутнє повторне провізіонування не перезаписало виправлення назад на `65201`.'
        ],
        riskWarning:
          'Ніколи не змінюйте глобальний BGP AS маршрутизатора Fusion під один зламаний Border handoff; завжди виправляйте помилкову конфігурацію сусіда.',
        preventionSummary:
          'Використовуйте Catalyst Center Automated Border Handoff для всіх нових VN та запускайте автоматичні перевірки після розгортання, які підтверджують, що кожен VRF-сусід перебуває у стані `Established` із `PfxRcd >= 1`.'
      }
    },
    {
      title: 'Sąsiad eBGP na IP-Transit handoff węzła Border utknął w Idle/Active — cała VN traci dostęp zewnętrzny',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wdrożeniu nowej sieci wirtualnej `VN_GUEST` (`VRF VN_GUEST`) węzeł `BN-01` (`10.250.0.100`) nie może wymieniać tras z routerem Fusion `FUS-RTR-01` (`198.51.100.1`), a klienci gościnni nie mają dostępu do Internetu.',
        reportedTopology:
          '`BN-01 (VRF VN_GUEST, VLAN 3002, 198.51.100.2, AS 65100)` <-> `FUS-RTR-01 (VRF VN_GUEST, 198.51.100.1, AS 65200)`.',
        initialConstraints:
          'Nie przenoś `VN_GUEST` do globalnej tablicy routingu; przywróć odizolowany peering VRF eBGP na podinterfejsie handoff warstwy L3.'
      },
      stage2Probes: {
        'sda209-probe-bgp-sum': {
          label: 'Sprawdź `show bgp ipv4 unicast vrf VN_GUEST summary` oraz logi sąsiada BGP na `BN-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): na `BN-01` skonfigurowano `remote-as 65201` (literówka!) zamiast `65200`, co wywołuje BGP NOTIFICATION `2/2 (peer in wrong AS)` i blokuje peera VRF `VN_GUEST` w stanie `Idle`!'
        },
        'sda209-probe-ping-vrf': {
          label: 'Potwierdź osiągalność IP tranzytowego VLAN `3002` L3 wewnątrz `vrf VN_GUEST`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): port fizyczny, tag dot1q `3002` i adresacja L3 VRF działają poprawnie; niezgodna jest wyłącznie wartość BGP `remote-as`.'
        },
        'sda209-probe-lisp-guest': {
          label: 'Sprawdź rejestracje LISP dla klientów `VN_GUEST` na `CP-01`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): rejestracja overlay EID działa dobrze; ruch zewnętrzny blokuje wyłącznie niedziałający handoff eBGP na `BN-01`.'
        }
      },
      stage3Hypotheses: {
        'sda209-hyp-1': {
          label: 'Literówka w sekcji sąsiada BGP VRF `VN_GUEST` na `BN-01` (`remote-as 65201` zamiast AS `65200` na `FUS-RTR-01`) spowodowała `NOTIFICATION 2/2 (peer in wrong AS)`, zatrzymując eBGP w `Idle`.',
          feedback:
            'Potwierdzone bezpośrednio przez `%BGP-3-NOTIFICATION: 2/2 (peer in wrong AS)` oraz `AS 65201` w `show bgp summary`.'
        },
        'sda209-hyp-2': {
          label: 'Enkapsulacja dot1q tranzytowego VLAN `3002` nie zgadza się między `BN-01` i `FUS-RTR-01`.',
          feedback:
            'Obalone: `ping vrf VN_GUEST 198.51.100.1` powiódł się 5/5 wewnątrz VRF.'
        },
        'sda209-hyp-3': {
          label: 'Catalyst Center wypchnął niepoprawny VXLAN VNI dla `VN_GUEST`.',
          feedback:
            'Obalone: klienci gościnni poprawnie zarejestrowali się w LISP `IID 4105`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda209-act-safe': {
            label: 'Zmień `remote-as` z `65201` na `65200` w sekcji `address-family ipv4 vrf VN_GUEST` na `BN-01` (zgodnie z szablonem automatycznego handoff Catalyst Center), sprawdź przejście eBGP w stan `Established` oraz potwierdź odebranie `0.0.0.0/0` i rozgłoszenie agregatu `VN_GUEST`.',
            feedback:
              'Zatwierdzona naprawa: przywraca odizolowany peering VRF eBGP bez żadnego wpływu na `VN_CORP` ani inne sieci wirtualne.'
          },
          'sda209-act-change-fusion': {
            label: 'Zmień globalny BGP AS na `FUS-RTR-01` z `65200` na `65201`.',
            feedback:
              'Katastrofalny zasięg awarii: zrywa wszystkie pozostałe zdrowe peeringi VRF (`VN_CORP`, `VN_IOT`, `VN_VOICE`) zakończone na `FUS-RTR-01`.'
          },
          'sda209-act-global-leak': {
            label: 'Umieść `198.51.100.1` w globalnej tablicy routingu i usuń izolację VRF `VN_GUEST`.',
            feedback:
              'Narusza ograniczenie: likwiduje segmentację między siecią gościnną a korporacyjną.'
          }
        },
        preconditions: [
          'Potwierdź autorytatywny BGP ASN routera Fusion (`65200`) na podstawie dokumentacji projektowej i działającego sąsiada `VN_CORP`.',
          'Zaktualizuj wartość AS również w Catalyst Center Provisioning, aby przyszłe reprovisioning nie nadpisało poprawki z powrotem na `65201`.'
        ],
        riskWarning:
          'Nigdy nie edytuj globalnego BGP AS routera Fusion pod pojedynczy uszkodzony Border handoff; zawsze poprawiaj błędną sekcję sąsiada.',
        preventionSummary:
          'Stosuj Catalyst Center Automated Border Handoff dla wszystkich nowych VN i uruchamiaj automatyczne testy po wdrożeniu sprawdzające, czy każdy sąsiad VRF ma stan `Established` z `PfxRcd >= 1`.'
      }
    }
  );

  // 210
  reg(
    'sda-sim-border-missing-default-route',
    {
      title: 'Сесія eBGP на Border піднята, але зовнішній трафік не працює, бо маршрут за замовчуванням не потрапив у LISP',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після перетворення `BN-02` на **Internal Border** (замість **External / Anywhere Border**) сесія eBGP `VN_CORP` до `FUS-RTR-01` залишається `Established` та отримує `0.0.0.0/0`, проте комутатори Edge не можуть достукатися до інтернет-IP `203.0.113.50`, коли `BN-01` переходить на обслуговування.',
        reportedTopology:
          '`FE-B1-01` -> `CP-01` -> `BN-02 (Internal Border, Lo0 10.250.0.101)` -> `FUS-RTR-01` -> `Internet 203.0.113.50`.',
        initialConstraints:
          'Залиште `BN-01` на обслуговуванні; забезпечте, щоб `BN-02` коректно передавав зовнішній трафік за замовчуванням без сліпого експорту внутрішніх невідомих підмереж.'
      },
      stage2Probes: {
        'sda210-probe-bn2-role': {
          label: 'Перевірити таблицю маршрутизації VRF на `BN-02`, конфігурацію LISP `router lisp` і реєстрації `0.0.0.0/0` на `CP-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): **Internal Border** лише імпортує відомі корпоративні префікси в LISP — він **НЕ** експортує `0.0.0.0/0` і не працює як `Proxy-ETR` для невідомих призначень! Коли `BN-01` на обслуговуванні, жоден Border не реєструє `0.0.0.0/0` на `CP-01`.'
        },
        'sda210-probe-fe-mapcache': {
          label: 'Перевірити запис `0.0.0.0/0` у map-cache на `FE-B1-01`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): на `FE-B1-01` немає жодного резервного Border RLOC (`10.250.0.101`), зареєстрованого для `0.0.0.0/0`.'
        },
        'sda210-probe-dns': {
          label: 'Перевірити справність DNS-сервера всередині `VN_CORP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): DNS працює внутрішньо; зовнішня маршрутизація відмовляє виключно через відсутність експорту маршруту за замовчуванням External/Anywhere Border на `BN-02`.'
        }
      },
      stage3Hypotheses: {
        'sda210-hyp-1': {
          label: '`BN-02` було налаштовано як **Internal Border**, який не реєструє `0.0.0.0/0` і не експортує невідомі напрямки (`proxy-etr`), через що після виводу `BN-01` на обслуговування не залишилося жодного активного Border за замовчуванням.',
          feedback:
            'Точний збіг: `BN-02` отримує `0.0.0.0/0` через eBGP у `VN_CORP`, проте `CP-01` не має жодної реєстрації `0.0.0.0/0` від `10.250.0.101`.'
        },
        'sda210-hyp-2': {
          label: 'ISP припинив анонсувати маршрут за замовчуванням у бік `FUS-RTR-01`.',
          feedback:
            'Спростовано: `show ip route vrf VN_CORP 0.0.0.0` доводить, що `BN-02` отримав `0.0.0.0/0` через eBGP понад дві години тому.'
        },
        'sda210-hyp-3': {
          label: 'VXLAN UDP `4789` заблоковано між `FE-B1-01` і `BN-02`.',
          feedback:
            'Спростовано: `FE-B1-01` навіть не отримав `10.250.0.101` як валідний RLOC для `0.0.0.0/0` від `CP-01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda210-act-safe': {
            label: 'Переналаштувати `BN-02` у Catalyst Center як **External / Anywhere Border** (увімкнувши `import-external-route` / експорт за замовчуванням `0.0.0.0/0` і `proxy-etr` для `VN_CORP`), перевірити реєстрацію `0.0.0.0/0` від `10.250.0.101` на `CP-01` і підтвердити успішну роботу резервного трафіку Edge.',
            feedback:
              'Схвалений HA-дизайн: гарантує, що і `BN-01`, і `BN-02` працюють як резервні External/Anywhere Border, тож обслуговування одного вузла не перериває зовнішній трафік.'
          },
          'sda210-act-redist-full': {
            label: 'Перерозподілити всю інтернет-таблицю BGP в underlay IS-IS на `BN-02`.',
            feedback:
              'Катастрофічний збій: переповнює RIB/TCAM кожного комутатора Edge і порушує розділення underlay/overlay в SD-Access.'
          },
          'sda210-act-skip-maint': {
            label: 'Назавжди скасувати обслуговування `BN-01` і залишити `BN-02` нездатним до зовнішнього виходу за замовчуванням.',
            feedback:
              'Порушує вимоги відмовостійкості HA і залишає кампус уразливим до будь-якої позапланової апаратної відмови `BN-01`.'
          }
        },
        preconditions: [
          'Переконайтеся, що `BN-02` підключений до маршрутизатора Fusion, здатного пересилати як внутрішній корпоративний, так і зовнішній інтернет-трафік за замовчуванням.',
          'Перевірте симетричність зворотного шляху на Fusion Firewall (`FW-FUSION-01`) перед активацією подвійних External Border.'
        ],
        riskWarning:
          'Ніколи не розгортайте єдиний External Border у продакшені; завжди використовуйте пару симетричних External/Anywhere Border і тестуйте перемикання під час введення в експлуатацію.',
        preventionSummary:
          'Запровадьте подвійні **Anywhere (Internal + External) Borders** як стандартну корпоративну топологію та проводьте щоквартальні навчання з перемикання, вимикаючи по одному handoff Border за раз.'
      }
    },
    {
      title: 'Sesja eBGP na Border działa, ale ruch zewnętrzny nie przechodzi, bo trasa domyślna nigdy nie trafiła do LISP',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po przekształceniu `BN-02` w **Internal Border** (zamiast **External / Anywhere Border**) sesja eBGP `VN_CORP` do `FUS-RTR-01` pozostaje `Established` i odbiera `0.0.0.0/0`, ale przełączniki Edge nie mogą osiągnąć adresu internetowego `203.0.113.50`, gdy `BN-01` przechodzi w tryb serwisowy.',
        reportedTopology:
          '`FE-B1-01` -> `CP-01` -> `BN-02 (Internal Border, Lo0 10.250.0.101)` -> `FUS-RTR-01` -> `Internet 203.0.113.50`.',
        initialConstraints:
          'Utrzymaj `BN-01` w trybie serwisowym; spraw, aby `BN-02` czysto obsługiwał domyślny ruch zewnętrzny bez bezmyślnego eksportowania wewnętrznych nieznanych podsieci.'
      },
      stage2Probes: {
        'sda210-probe-bn2-role': {
          label: 'Sprawdź tablicę routingu VRF na `BN-02`, konfigurację LISP `router lisp` i rejestracje `0.0.0.0/0` na `CP-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): **Internal Border** wyłącznie importuje znane prefiksy firmowe do LISP — **NIE** eksportuje `0.0.0.0/0` i nie pełni roli `Proxy-ETR` dla nieznanych celów! Gdy `BN-01` jest w serwisie, żaden Border nie rejestruje `0.0.0.0/0` w `CP-01`.'
        },
        'sda210-probe-fe-mapcache': {
          label: 'Sprawdź wpis `0.0.0.0/0` w map-cache na `FE-B1-01`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): `FE-B1-01` nie ma żadnego zapasowego Border RLOC (`10.250.0.101`) zarejestrowanego dla `0.0.0.0/0`.'
        },
        'sda210-probe-dns': {
          label: 'Sprawdź działanie serwera DNS wewnątrz `VN_CORP`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): DNS działa wewnętrznie; ruch zewnętrzny nie działa wyłącznie dlatego, że `BN-02` nie ma eksportu trasy domyślnej External/Anywhere Border.'
        }
      },
      stage3Hypotheses: {
        'sda210-hyp-1': {
          label: '`BN-02` został skonfigurowany jako **Internal Border**, który nie rejestruje `0.0.0.0/0` ani nie eksportuje nieznanych celów (`proxy-etr`), przez co po przejściu `BN-01` w serwis brakuje aktywnego domyślnego Bordera.',
          feedback:
            'Dokładne dopasowanie: `BN-02` odbiera `0.0.0.0/0` przez eBGP w `VN_CORP`, ale `CP-01` nie ma żadnej rejestracji `0.0.0.0/0` z `10.250.0.101`.'
        },
        'sda210-hyp-2': {
          label: 'Operator ISP przestał rozgłaszać trasę domyślną do `FUS-RTR-01`.',
          feedback:
            'Obalone: `show ip route vrf VN_CORP 0.0.0.0` potwierdza, że `BN-02` otrzymał `0.0.0.0/0` przez eBGP ponad dwie godziny temu.'
        },
        'sda210-hyp-3': {
          label: 'VXLAN UDP `4789` jest blokowany między `FE-B1-01` a `BN-02`.',
          feedback:
            'Obalone: `FE-B1-01` nigdy nawet nie poznał `10.250.0.101` jako poprawnego RLOC dla `0.0.0.0/0` z `CP-01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda210-act-safe': {
            label: 'Przeprovisionuj `BN-02` w Catalyst Center jako **External / Anywhere Border** (włączając `import-external-route` / eksport domyślnej `0.0.0.0/0` oraz `proxy-etr` dla `VN_CORP`), sprawdź rejestrację `0.0.0.0/0` dla `10.250.0.101` na `CP-01` i potwierdź poprawne przejęcie ruchu Edge.',
            feedback:
              'Zatwierdzony projekt HA: zapewnia, że zarówno `BN-01`, jak i `BN-02` działają jako redundantne External/Anywhere Bordery, więc serwis jednego węzła nie zrywa ruchu zewnętrznego.'
          },
          'sda210-act-redist-full': {
            label: 'Zredystrybuuj całą internetową tablicę BGP do underlay IS-IS na `BN-02`.',
            feedback:
              'Katastrofalna awaria: przepełnia RIB/TCAM każdego przełącznika Edge i łamie separację underlay/overlay w SD-Access.'
          },
          'sda210-act-skip-maint': {
            label: 'Odwołaj na stałe serwis `BN-01` i pozostaw `BN-02` bez możliwości domyślnego wyjścia zewnętrznego.',
            feedback:
              'Narusza odporność HA i wystawia kampus na awarię przy dowolnym nieplanowanym uszkodzeniu sprzętu `BN-01`.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `BN-02` łączy się z routerem Fusion zdolnym przekazywać zarówno wewnętrzny ruch firmowy, jak i domyślny ruch internetowy.',
          'Sprawdź symetrię ścieżki powrotnej na Fusion Firewall (`FW-FUSION-01`) przed aktywacją dwóch External Borderów.'
        ],
        riskWarning:
          'Nigdy nie wdrażaj pojedynczego External Bordera na produkcji; zawsze łącz parę symetrycznych External/Anywhere Borderów i testuj failover podczas odbioru.',
        preventionSummary:
          'Stosuj podwójne **Anywhere (Internal + External) Borders** jako standardową topologię korporacyjną i przeprowadzaj kwartalne testy przełączenia, wyłączając pojedynczy handoff Bordera.'
      }
    }
  );

  // 211
  reg(
    'sda-sim-shared-services-vrf-leak-loop',
    {
      title: 'VN_CORP доходить до DNS-сервера Shared Services, але зворотні пакети ніколи не повертаються',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після підключення нової VRF `VN_IOT` (`10.251.20.0/24`) пристрої успішно пінгують свій Anycast Gateway, проте DNS-запити та синхронізація NTP до Shared Services (`192.0.2.53` у `VRF INFRA_SHARED` на `FUS-RTR-01`) на 100% завершуються тайм-аутом. `VN_CORP` продовжує працювати.',
        reportedTopology:
          '`FE-B1-04 (VN_IOT 10.251.20.0/24)` -> `BN-01` -> `FUS-RTR-01 (VRF leaking: INFRA_SHARED <-> VN_IOT)` -> `DNS 192.0.2.53`.',
        initialConstraints:
          'Не переносіть IoT-пристрої у `VN_CORP` і не обʼєднуйте `INFRA_SHARED` із `VN_IOT`; акуратно виправте асиметричний leak route-target між VRF.'
      },
      stage2Probes: {
        'sda211-probe-fus-vrf-rt': {
          label: 'Перевірити таблиці маршрутизації та route-targets для `VRF VN_IOT` і `VRF INFRA_SHARED` на `FUS-RTR-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): класичний односторонній VRF leak! `VN_IOT` імпортує `65200:100` (`INFRA_SHARED`), тому DNS-запити доходять до `192.0.2.53`, проте в `INFRA_SHARED` забули `route-target import 65200:20` (`VN_IOT`), що відкидає кожну DNS-відповідь через відсутність зворотного маршруту!'
        },
        'sda211-probe-bn-export': {
          label: 'Підтвердити, що `BN-01` анонсує `10.251.20.0/24` у `VRF VN_IOT` на `FUS-RTR-01`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): `BN-01` коректно експортує `10.251.20.0/24`; асиметрично відсутній leak розташований виключно у `VRF INFRA_SHARED` на `FUS-RTR-01`.'
        },
        'sda211-probe-iot-sisf': {
          label: 'Перевірити таблицю SISF device-tracking на `FE-B1-04`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): відстеження хостів працює нормально; втрата пакетів відбувається на зворотному шляху всередині `FUS-RTR-01`.'
        }
      },
      stage3Hypotheses: {
        'sda211-hyp-1': {
          label: 'Односторонній VRF leak на `FUS-RTR-01`: `VN_IOT` імпортує `INFRA_SHARED` (`65200:100`), але `INFRA_SHARED` не містить `route-target import 65200:20`, залишаючи нуль зворотних маршрутів до `10.251.20.0/24`.',
          feedback:
            'Підтверджено: `show ip route vrf INFRA_SHARED 10.251.20.0` повернув `% Subnet not in table`, тоді як `VN_IOT` мав валідний шлях до `192.0.2.53`.'
        },
        'sda211-hyp-2': {
          label: 'DNS-сервер Shared Services `192.0.2.53` вичерпав ліміт UDP-сокетів.',
          feedback:
            'Спростовано: `VN_CORP` успішно розвʼязує DNS через той самий сервер.'
        },
        'sda211-hyp-3': {
          label: 'Петля маршрутизації між `BN-01` і `CP-01` перевищила TTL.',
          feedback:
            'Спростовано: петлі немає; зворотний префікс просто відсутній у `VRF INFRA_SHARED`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda211-act-safe': {
            label: 'Додати `route-target import 65200:20` (із import map, який фільтрує виключно валідні підмережі `VN_IOT` і НІКОЛИ не протікає `0.0.0.0/0` між VN) у `VRF INFRA_SHARED` на `FUS-RTR-01`, перевірити двосторонню доступність до `192.0.2.53` і підтвердити збереження ізоляції `VN_IOT` від `VN_CORP`.',
            feedback:
              'Схвалене рішення за принципом найменших привілеїв: завершує двосторонній leak Shared Services без між-VN експозиції чи петель маршруту за замовчуванням.'
          },
          'sda211-act-import-corp': {
            label: 'Імпортувати `VN_CORP` (`65200:10`) у `VN_IOT` (`65200:20`) і навпаки, щоб усе бачило все.',
            feedback:
              'Катастрофічне порушення безпеки: повністю знищує макросегментацію між IoT і корпоративною VN.'
          },
          'sda211-act-nat-all': {
            label: 'Назавжди перенести всі IoT-сенсори у `VN_CORP`.',
            feedback:
              'Порушує обмеження та руйнує ізоляцію радіуса ураження IoT.'
          }
        },
        preconditions: [
          'Перевірте, що `route-target export 65200:20` налаштовано у `VRF VN_IOT` на `FUS-RTR-01` і захищено явним prefix-list, який блокує витоки `0.0.0.0/0`.',
          'Переконайтеся, що ізоляція `VN_IOT` <-> `VN_CORP` залишається заблокованою після застосування правила імпорту.'
        ],
        riskWarning:
          'Завжди прикріплюйте політики `import map` / `export map` із фільтрацією за префіксами до VRF leaking Shared Services, щоб випадковий `0.0.0.0/0` чи пересічна підмережа ніколи не протекли між тенантами й не створили петлю маршрутизації.',
        preventionSummary:
          'Автоматизуйте VRF-leak Shared Services як парні двосторонні транзакції з явними фільтрами prefix-list, що відхиляють `0.0.0.0/0`, і перевіряйте як прямі, так і зворотні записи RIB для кожної нової VN.'
      }
    },
    {
      title: 'VN_CORP osiąga serwer DNS Shared Services, ale pakiety powrotne nigdy nie wracają',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wdrożeniu nowego VRF `VN_IOT` (`10.251.20.0/24`) urządzenia poprawnie pingują swoją bramę Anycast Gateway, lecz zapytania DNS i synchronizacja NTP do Shared Services (`192.0.2.53` w `VRF INFRA_SHARED` na `FUS-RTR-01`) kończą się w 100% przekroczeniem czasu. `VN_CORP` nadal działa.',
        reportedTopology:
          '`FE-B1-04 (VN_IOT 10.251.20.0/24)` -> `BN-01` -> `FUS-RTR-01 (VRF leaking: INFRA_SHARED <-> VN_IOT)` -> `DNS 192.0.2.53`.',
        initialConstraints:
          'Nie przenoś urządzeń IoT do `VN_CORP` ani nie łącz `INFRA_SHARED` z `VN_IOT`; napraw czysto asymetryczny leak route-target między VRF.'
      },
      stage2Probes: {
        'sda211-probe-fus-vrf-rt': {
          label: 'Sprawdź tablice routingu i route-targets dla `VRF VN_IOT` oraz `VRF INFRA_SHARED` na `FUS-RTR-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): klasyczny jednokierunkowy VRF leak! `VN_IOT` importuje `65200:100` (`INFRA_SHARED`), więc zapytania DNS docierają do `192.0.2.53`, ale w `INFRA_SHARED` pominięto `route-target import 65200:20` (`VN_IOT`), co odrzuca każdą odpowiedź DNS z braku trasy powrotnej!'
        },
        'sda211-probe-bn-export': {
          label: 'Potwierdź, że `BN-01` rozgłasza `10.251.20.0/24` do `VRF VN_IOT` na `FUS-RTR-01`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): `BN-01` poprawnie eksportuje `10.251.20.0/24`; asymetrycznie brakujący leak znajduje się wyłącznie w `VRF INFRA_SHARED` na `FUS-RTR-01`.'
        },
        'sda211-probe-iot-sisf': {
          label: 'Sprawdź tablicę SISF device-tracking na `FE-B1-04`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): śledzenie hostów działa poprawnie; pakiety giną na ścieżce powrotnej wewnątrz `FUS-RTR-01`.'
        }
      },
      stage3Hypotheses: {
        'sda211-hyp-1': {
          label: 'Jednokierunkowy VRF leak na `FUS-RTR-01`: `VN_IOT` importuje `INFRA_SHARED` (`65200:100`), ale `INFRA_SHARED` pomija `route-target import 65200:20`, pozostawiając zero tras powrotnych do `10.251.20.0/24`.',
          feedback:
            'Potwierdzone: `show ip route vrf INFRA_SHARED 10.251.20.0` zwróciło `% Subnet not in table`, podczas gdy `VN_IOT` posiadał poprawną ścieżkę do `192.0.2.53`.'
        },
        'sda211-hyp-2': {
          label: 'Serwer DNS Shared Services `192.0.2.53` wyczerpał limit gniazd UDP.',
          feedback:
            'Obalone: `VN_CORP` poprawnie rozwiązuje nazwy DNS na tym samym serwerze.'
        },
        'sda211-hyp-3': {
          label: 'Pętla routingu między `BN-01` i `CP-01` przekroczyła TTL.',
          feedback:
            'Obalone: nie ma pętli; prefiks powrotny po prostu nie istnieje w `VRF INFRA_SHARED`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda211-act-safe': {
            label: 'Dodaj `route-target import 65200:20` (z import map filtrującą wyłącznie poprawne podsieci `VN_IOT` i NIGDY nieprzepuszczającą `0.0.0.0/0` między VN) na `FUS-RTR-01` w `VRF INFRA_SHARED`, zweryfikuj dwukierunkową osiągalność do `192.0.2.53` i potwierdź, że `VN_IOT` pozostaje odizolowany od `VN_CORP`.',
            feedback:
              'Zatwierdzona naprawa najmniejszych uprawnień: uzupełnia dwukierunkowy leak Shared Services bez ekspozycji między VN ani pętli trasy domyślnej.'
          },
          'sda211-act-import-corp': {
            label: 'Zaimportuj `VN_CORP` (`65200:10`) do `VN_IOT` (`65200:20`) i odwrotnie, aby wszystko osiągało wszystko.',
            feedback:
              'Katastrofalne naruszenie bezpieczeństwa: całkowicie eliminuje makrosegmentację między sieciami IoT i korporacyjną.'
          },
          'sda211-act-nat-all': {
            label: 'Przenieś na stałe wszystkie czujniki IoT do `VN_CORP`.',
            feedback:
              'Narusza ograniczenie i niszczy ograniczanie promienia rażenia awarii IoT.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `route-target export 65200:20` jest ustawiony na `VRF VN_IOT` na `FUS-RTR-01` i używa jawnej listy prefix-list blokującej wycieki `0.0.0.0/0`.',
          'Sprawdź, czy izolacja `VN_IOT` <-> `VN_CORP` pozostaje zablokowana po zastosowaniu reguły importu.'
        ],
        riskWarning:
          'Zawsze dołączaj polityki `import map` / `export map` z filtrowaniem prefiksów do VRF leaking Shared Services, aby przypadkowy `0.0.0.0/0` lub nakładająca się podsieć nigdy nie przeciekły między tenantami i nie wywołały pętli.',
        preventionSummary:
          'Automatyzuj leaki VRF Shared Services jako sparowane transakcje dwukierunkowe z jawnymi strażnikami prefix-list odrzucającymi `0.0.0.0/0` i weryfikuj wpisy RIB w obu kierunkach dla każdej nowej VN.'
      }
    }
  );

  // 212
  reg(
    'sda-sim-dual-border-asymmetric-fw-drop',
    {
      title: 'TCP-сесії випадково скидаються після додавання другого External Border за stateful-файрволами Fusion',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після запуску резервного Border `BN-02` поруч із `BN-01` за active/active парою незалежних stateful-файрволів Fusion (`FW-A` і `FW-B` без синхронізації стану) ~50% вихідних TCP-зʼєднань зависають після `SYN` або скидаються посеред передачі.',
        reportedTopology:
          '`Edge` -> ECMP (`BN-01 -> FW-A` | `BN-02 -> FW-B`) -> `Core/DC (192.0.2.44)`.',
        initialConstraints:
          'Залиште обидва Border активними для високої доступності та збережіть stateful-інспекцію файрволів увімкненою; чисто усуньте дропи через асиметрію потоків.'
      },
      stage2Probes: {
        'sda212-probe-fw-drops': {
          label: 'Перевірити логи сесій і дропи стану TCP на `FW-A` і `FW-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): класична асиметрія ECMP між двома Border! Вихідний `SYN` іде через `BN-01 -> FW-A`, тоді як зворотний `SYN-ACK` обирає рівноцінний шлях `FW-B -> BN-02`, де немає запису сесії, і пакет відкидається (`First packet not SYN`)!'
        },
        'sda212-probe-bgp-med': {
          label: 'Перевірити BGP Local-Preference / AS-Path / MED на `BN-01`, `BN-02`, `FW-A` і `FW-B`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): однакові LISP Priority/Weight на вихід ТА однакові метрики BGP на вхід гарантують випадковий перехресний розподіл 50/50 між двома несинхронізованими stateful-файрволами.'
        },
        'sda212-probe-mtu': {
          label: 'Протестувати DF-bit MTU між `BN-01` і `BN-02`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): MTU в underlay в порядку; дропи виникають виключно всередині stateful TCP-інспекції `FW-A`/`FW-B`.'
        }
      },
      stage3Hypotheses: {
        'sda212-hyp-1': {
          label: 'Active/active звʼязки `BN-01 -> FW-A` і `BN-02 -> FW-B` працюють без синхронізації стану файрволів, тому вихідний `SYN` і зворотний `SYN-ACK` проходять через різні файрволи та відкидаються як out-of-state TCP-пакети.',
          feedback:
            'Точний збіг: `FW-A` побачив `SYN`, а `FW-B` відкинув `SYN-ACK (No matching session!)`.'
        },
        'sda212-hyp-2': {
          label: 'LISP Map-Server не може одночасно зареєструвати два вузли Border.',
          feedback:
            'Спростовано: подвійні Border — стандартний дизайн HA для SD-Access; проблема полягає в несинхронізованій асиметрії stateful-файрволів за ними.'
        },
        'sda212-hyp-3': {
          label: 'Дубльований IP Anycast Gateway спричинив скидання TCP.',
          feedback:
            'Спростовано: Anycast Gateway працює на рівні доступу Edge і не повʼязаний зі станом сесій Fusion Firewall.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda212-act-safe': {
            label: 'Детерміновано усунути асиметрію, розгорнувши `FW-A`/`FW-B` у кластері HA Active/Standby (із синхронізацією сесій) АБО налаштувавши узгоджений пріоритет active/backup (`BN-01` LISP Priority `1` + пріоритетний BGP AS-prepend/Local-Pref через `FW-A`, `BN-02` Priority `2` standby через `FW-B`), і перевірити 100% проходження двосторонніх потоків через один файрвол.',
            feedback:
              'Схвалене HA-рішення: зберігає миттєве резервування подвійного Border ТА повну stateful-інспекцію файрвола без жодних асиметричних дропів.'
          },
          'sda212-act-disable-state': {
            label: 'Вимкнути TCP stateful-інспекцію на обох `FW-A` і `FW-B`.',
            feedback:
              'Порушує обмеження та знищує stateful-контроль безпеки на периметрі кампусу.'
          },
          'sda212-act-unplug-bn2': {
            label: 'Назавжди вивести `BN-02` з експлуатації й повернутися до єдиної точки відмови (SPOF) з одним Border.',
            feedback:
              'Порушує вимогу HA: жертвує резервуванням Border замість виправлення симетрії маршрутів.'
          }
        },
        preconditions: [
          'Перевірте, чи апаратне забезпечення `FW-A`/`FW-B` підтримує повноцінну кластеризацію стану active/active або active/standby VIP failover.',
          'Підтвердьте, що ОБИДВА напрямки — вихідний (LISP Priority) ТА вхідний (BGP AS-Path prepend / MED / Local-Pref) — надають перевагу одній і тій самій парі Border/Firewall.'
        ],
        riskWarning:
          'Зміна лише вхідного пріоритету BGP без узгодження вихідного LISP Priority просто розвертає асиметрію у зворотний бік; завжди вирівнюйте обидва напрямки одночасно.',
        preventionSummary:
          'Поєднуйте подвійні active/active SD-Access Border виключно зі stateless-маршрутизаторами Fusion АБО синхронізованими HA-кластерами файрволів; якщо файрволи незалежні, задавайте узгоджені active/standby LISP Priority + пріоритети маршрутів BGP.'
      }
    },
    {
      title: 'Sesje TCP są losowo resetowane po dodaniu drugiego External Border za stanowymi zaporami Fusion',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zaraz po uruchomieniu zapasowego Bordera `BN-02` obok `BN-01` za parą active/active niezależnych stanowych zapór Fusion (`FW-A` i `FW-B` bez synchronizacji stanu) ~50% wychodzących połączeń TCP zawiesza się po `SYN` lub zostaje zresetowanych w trakcie transmisji.',
        reportedTopology:
          '`Edge` -> ECMP (`BN-01 -> FW-A` | `BN-02 -> FW-B`) -> `Core/DC (192.0.2.44)`.',
        initialConstraints:
          'Pozostaw oba Bordery aktywne dla wysokiej dostępności oraz utrzymaj włączoną inspekcję stanową zapór; czysto wyeliminuj dropy spowodowane asymetrią przepływów.'
      },
      stage2Probes: {
        'sda212-probe-fw-drops': {
          label: 'Sprawdź logi sesji i odrzucenia stanu TCP na `FW-A` i `FW-B`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): klasyczna asymetria ECMP między dwoma Borderami! Wychodzący `SYN` opuszcza sieć przez `BN-01 -> FW-A`, a powrotny `SYN-ACK` wybiera równokosztową ścieżkę `FW-B -> BN-02`, która nie posiada wpisu w tabeli sesji i go odrzuca (`First packet not SYN`)!'
        },
        'sda212-probe-bgp-med': {
          label: 'Sprawdź BGP Local-Preference / AS-Path / MED na `BN-01`, `BN-02`, `FW-A` i `FW-B`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): równe LISP Priority/Weight na wyjściu ORAZ równe metryki BGP na wejściu gwarantują losowy ruch krzyżowy 50/50 między dwiema niezsynchronizowanymi zaporami stanowymi.'
        },
        'sda212-probe-mtu': {
          label: 'Przetestuj DF-bit MTU między `BN-01` a `BN-02`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): MTU w underlay jest czyste; dropy występują wyłącznie w stanowej inspekcji TCP na `FW-A`/`FW-B`.'
        }
      },
      stage3Hypotheses: {
        'sda212-hyp-1': {
          label: 'Pary active/active `BN-01 -> FW-A` i `BN-02 -> FW-B` działają bez synchronizacji stanu zapór, powodując, że wychodzący `SYN` i powrotny `SYN-ACK` przechodzą przez różne zapory i są odrzucane jako pakiety TCP spoza stanu.',
          feedback:
            'Dokładne dopasowanie: `FW-A` odebrał `SYN`, a `FW-B` odrzucił `SYN-ACK (No matching session!)`.'
        },
        'sda212-hyp-2': {
          label: 'LISP Map-Server nie potrafi jednocześnie zarejestrować dwóch Borderów.',
          feedback:
            'Obalone: dwa Bordery to standardowe HA w SD-Access; błędem jest asymetria niezsynchronizowanych zapór stanowych za nimi.'
        },
        'sda212-hyp-3': {
          label: 'Zduplikowany adres IP Anycast Gateway wywołał resety TCP.',
          feedback:
            'Obalone: Anycast Gateway działa w warstwie dostępowej Edge i nie ma związku ze stanem sesji Fusion Firewall.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda212-act-safe': {
            label: 'Deterministycznie wyeliminuj asymetrię, wdrażając `FW-A`/`FW-B` w klastrze HA Active/Standby (z synchronizacją sesji) LUB ustawiając spójną preferencję active/backup (`BN-01` LISP Priority `1` + preferowany BGP AS-prepend/Local-Pref przez `FW-A`, `BN-02` Priority `2` standby przez `FW-B`), i zweryfikuj 100% przepływu dwukierunkowego przez tę samą zaporę.',
            feedback:
              'Zatwierdzona naprawa HA: zachowuje natychmiastowy failover dwóch Borderów ORAZ pełną stanową inspekcję zapory bez asymetrycznych dropów.'
          },
          'sda212-act-disable-state': {
            label: 'Wyłącz inspekcję stanową TCP na obu zaporach `FW-A` i `FW-B`.',
            feedback:
              'Narusza ograniczenie i likwiduje stanową ochronę bezpieczeństwa na obrzeżu kampusu.'
          },
          'sda212-act-unplug-bn2': {
            label: 'Trwale wycofaj `BN-02` z eksploatacji i wróć do pojedynczego Bordera (SPOF).',
            feedback:
              'Narusza wymaganie HA: poświęca redundancję Bordera zamiast naprawić symetrię ścieżek.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy sprzęt `FW-A`/`FW-B` wspiera pełny klaster stanu active/active lub failover VIP active/standby.',
          'Potwierdź, że ZARÓWNO kierunek wychodzący (LISP Priority), JAK I przychodzący (BGP AS-Path prepend / MED / Local-Pref) preferują dokładnie tę samą parę Border/Firewall.'
        ],
        riskWarning:
          'Zmiana wyłącznie przychodzącej preferencji BGP bez dopasowania wychodzącego LISP Priority jedynie odwróci kierunek asymetrii; zawsze wyrównuj oba kierunki jednocześnie.',
        preventionSummary:
          'Łącz podwójne active/active Bordery SD-Access wyłącznie z bezstanowymi routerami Fusion LUB zsynchronizowanymi klastrami HA zapór; jeśli zapory są niezależne, wymuszaj spójne active/standby LISP Priority + preferencje tras BGP.'
      }
    }
  );

  // 213
  reg(
    'sda-sim-sda-transit-cp-outage',
    {
      title: 'Користувачі фабрики Site A і Site B зберігають локальний доступ, але одночасно втрачають увесь міжмайданчиковий звʼязок',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'І головний офіс (`Site-A`, `10.251.10.0/24`), і регіональний кампус (`Site-B`, `10.251.120.0/24`) працюють справно всередині, проте між Site-A і Site-B не проходить жоден пакет після тестування живлення дата-центру. Обидва майданчики використовують **SD-Access Transit** із виділеним Transit Control Plane `TCP-01` (`10.250.255.10`).',
        reportedTopology:
          '`Site-A BN-A (10.250.0.100)` <-> `SD-Access Transit` (`TCP-01 10.250.255.10`) <-> `Site-B BN-B (10.250.1.100)`.',
        initialConstraints:
          'Збережіть наскрізну передачу SGT/VN через SD-Access Transit; не зводьте майданчики до плоскої IP-маршрутизації в обхід політик.'
      },
      stage2Probes: {
        'sda213-probe-tcp-session': {
          label: 'Перевірити транзитну сесію LISP Control Plane на `BN-A`, `BN-B` і `TCP-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва Border втратили доступність і сесії LISP до `TCP-01` (`10.250.255.10`) — **єдиного Transit Control Plane**, що розвʼязує RLOC міжмайданчикових Border! Без `TCP-01` (або резервного `TCP-02`) Site A і Site B не можуть знайти одне одного.'
        },
        'sda213-probe-oob-tcp': {
          label: 'Перевірити стан живлення/завантаження та WAN-лінк `TCP-01` через OOB-консоль',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): `TCP-01` успішно перезавантажився, але його транзитний аплінк `Te1/1/1` залишився у стані `administratively down` після тестування живлення (і резервний `TCP-02` відсутній!).'
        },
        'sda213-probe-local-sgt': {
          label: 'Перевірити локальні лічильники TrustSec SGACL усередині Site-A',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): внутрішньомайданчикова політика працює бездоганно; збій повністю зумовлений недоступністю Transit Control Plane `TCP-01`.'
        }
      },
      stage3Hypotheses: {
        'sda213-hyp-1': {
          label: 'Транзитний аплінк єдиного Transit Control Plane `TCP-01` (`10.250.255.10`) залишився у стані `administratively down` після тестування живлення в ЦОД, що розірвало міжмайданчикові сесії LISP від `BN-A` і `BN-B` та унеможливило визначення віддалених Border RLOC.',
          feedback:
            'Підтверджено: внутрішньомайданчикові control plane залишилися активними, тоді як `Te1/1/1` на `TCP-01` був у `administratively down`, перервавши всю міжмайданчикову резолюцію.'
        },
        'sda213-hyp-2': {
          label: 'Site-A і Site-B мають пересічні підмережі Edge Loopback0.',
          feedback:
            'Спростовано: Site-A коректно використовує `10.250.0.x`, а Site-B — `10.250.1.x`.'
        },
        'sda213-hyp-3': {
          label: 'ISE pxGrid відкликав міжмайданчикові ліцензії VXLAN-GPO.',
          feedback:
            'Спростовано: причина збою — вимкнений транзитний інтерфейс на `TCP-01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda213-act-safe': {
            label: 'Підняти `Te1/1/1` на `TCP-01` командою `no shutdown` після перевірки цілісності оптики/конфігурації, переконатися, що `BN-A` і `BN-B` відновили сесії LISP Transit (`Up`) і заповнили міжмайданчикові map-cache, та відкрити проєктну заявку на розгортання резервного `TCP-02` в окремому домені живлення.',
            feedback:
              'Схвалене рішення: відновлює роботу SD-Access Transit і наскрізне збереження VN/SGT та усуває SPOF на майбутнє.'
          },
          'sda213-act-ip-transit': {
            label: 'Знести SD-Access Transit і перевести Site-A/Site-B на просту нешифровану IP-маршрутизацію без SGT.',
            feedback:
              'Порушує обмеження: жертвує міжмайданчиковим збереженням VN/SGT замість відновлення одного вимкненого аплінка.'
          },
          'sda213-act-static-all': {
            label: 'Вручну прописати статичні міжмайданчикові LISP map-cache на кожному комутаторі Edge обох майданчиків.',
            feedback:
              'Немасштабований операційний кошмар, який ламає динамічне резервування Border.'
          }
        },
        preconditions: [
          'Переконайтеся, що робоча конфігурація `TCP-01` відповідає еталонній транзитній конфігурації перед увімкненням `Te1/1/1`.',
          'Підтвердьте, що команда тестування живлення зняла блокування зі стійки/лінії ЦОД, яка обслуговує `TCP-01`.'
        ],
        riskWarning:
          'Єдиний Transit Control Plane є міжмайданчиковою точкою відмови (SPOF); завжди розгортайте резервну пару (`TCP-01` + `TCP-02`) у різних зонах живлення / стійках.',
        preventionSummary:
          'Розгортайте два географічно або енергетично розділені вузли Transit Control Plane (`TCP-01`/`TCP-02`) і налаштуйте миттєві алерти на будь-яке падіння сесії LISP між Border і TCP.'
      }
    },
    {
      title: 'Użytkownicy fabricu Site A i Site B zachowują dostęp lokalny, lecz jednocześnie tracą całą łączność międzylokalizacyjną',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zarówno centrala (`Site-A`, `10.251.10.0/24`), jak i kampus regionalny (`Site-B`, `10.251.120.0/24`) działają poprawnie wewnętrznie, ale po teście zasilania w centrum danych żaden ruch nie przechodzi między Site-A i Site-B. Obie lokalizacje korzystają z **SD-Access Transit** z dedykowanym Transit Control Plane `TCP-01` (`10.250.255.10`).',
        reportedTopology:
          '`Site-A BN-A (10.250.0.100)` <-> `SD-Access Transit` (`TCP-01 10.250.255.10`) <-> `Site-B BN-B (10.250.1.100)`.',
        initialConstraints:
          'Zachowaj przenoszenie SGT/VN end-to-end przez SD-Access Transit; nie spłaszczaj połączenia między lokalizacjami do zwykłego routingu IP omijającego polityki.'
      },
      stage2Probes: {
        'sda213-probe-tcp-session': {
          label: 'Sprawdź sesję tranzytową LISP Control Plane na `BN-A`, `BN-B` i `TCP-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): oba Bordery utraciły osiągalność i sesje LISP do `TCP-01` (`10.250.255.10`) — **jedynego Transit Control Plane** rozwiązującego RLOC Borderów między lokalizacjami! Bez `TCP-01` (lub zapasowego `TCP-02`) lokalizacje A i B nie potrafią się wzajemnie odnaleźć.'
        },
        'sda213-probe-oob-tcp': {
          label: 'Sprawdź stan zasilania/startu i łącze WAN urządzenia `TCP-01` przez konsolę OOB',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): `TCP-01` uruchomił się ponownie bez błędów, jednak jego uplink tranzytowy `Te1/1/1` pozostał w stanie `administratively down` po teście zasilania (a zapasowy `TCP-02` nie istnieje!).'
        },
        'sda213-probe-local-sgt': {
          label: 'Sprawdź lokalne liczniki TrustSec SGACL wewnątrz Site-A',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): lokalna polityka działa bez zarzutu; awarię powoduje wyłącznie niedostępny Transit Control Plane `TCP-01`.'
        }
      },
      stage3Hypotheses: {
        'sda213-hyp-1': {
          label: 'Uplink tranzytowy jedynego Transit Control Plane `TCP-01` (`10.250.255.10`) pozostał w stanie `administratively down` po teście zasilania w DC, zrywając międzylokalizacyjne sesje LISP z `BN-A` i `BN-B`, przez co żadna lokalizacja nie może rozwiązać zdalnych Border RLOC.',
          feedback:
            'Potwierdzone: lokalne płaszczyzny sterowania pozostały aktywne, natomiast `Te1/1/1` na `TCP-01` był `administratively down`, odcinając całą rozdzielczość międzylokalizacyjną.'
        },
        'sda213-hyp-2': {
          label: 'Site-A i Site-B mają nakładające się podsieci Edge Loopback0.',
          feedback:
            'Obalone: Site-A poprawnie używa `10.250.0.x`, a Site-B — `10.250.1.x`.'
        },
        'sda213-hyp-3': {
          label: 'ISE pxGrid unieważnił międzylokalizacyjne licencje VXLAN-GPO.',
          feedback:
            'Obalone: przyczyną jest wyłączony interfejs tranzytowy na `TCP-01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda213-act-safe': {
            label: 'Przywróć `Te1/1/1` na `TCP-01` poleceniem `no shutdown` po sprawdzeniu łącza optycznego/konfiguracji, zweryfikuj odbudowę sesji LISP Transit (`Up`) na `BN-A` i `BN-B` oraz odświeżenie tablic map-cache i otwórz zgłoszenie projektowe wdrożenia redundantnego `TCP-02` w osobnej domenie zasilania.',
            feedback:
              'Zatwierdzona naprawa: przywraca działanie SD-Access Transit i zachowanie VN/SGT end-to-end, adresując jednocześnie ryzyko SPOF na stałe.'
          },
          'sda213-act-ip-transit': {
            label: 'Usuń SD-Access Transit i zamień połączenie Site-A/Site-B na zwykły nieszyfrowany routing IP bez SGT.',
            feedback:
              'Narusza ograniczenie: poświęca zachowanie VN/SGT między lokalizacjami zamiast podnieść jeden wyłączony uplink.'
          },
          'sda213-act-static-all': {
            label: 'Ręcznie wpisz statyczne międzylokalizacyjne map-cache LISP na każdym przełączniku Edge w obu lokalizacjach.',
            feedback:
              'Nieskalowalny koszmar operacyjny, który psuje dynamiczny failover Borderów.'
          }
        },
        preconditions: [
          'Zweryfikuj, że bieżąca konfiguracja `TCP-01` odpowiada wzorcowej konfiguracji tranzytu przed podniesieniem `Te1/1/1`.',
          'Potwierdź, że zespół testów zasilania zwolnił blokadę szafy/obwodu DC obsługującego `TCP-01`.'
        ],
        riskWarning:
          'Pojedynczy Transit Control Plane jest punktem SPOF dla wielu lokalizacji; zawsze wdrażaj parę redundantną (`TCP-01` + `TCP-02`) w oddzielnych strefach zasilania / szafach.',
        preventionSummary:
          'Wdrażaj dwa rozdzielone geograficznie lub energetycznie węzły Transit Control Plane (`TCP-01`/`TCP-02`) i alarmuj natychmiast po utracie dowolnej sesji LISP między Borderem a TCP.'
      }
    }
  );

  // 214
  reg(
    'sda-sim-fabric-wireless-rloc-mismatch',
    {
      title: 'Бездротові клієнти Fabric-Enabled Wireless проходять 802.1X і отримують IP, але не мають жодної передачі даних',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після заміни Fabric Edge `FE-B2-08` (`Lo0` змінився з `10.250.0.28` на `10.250.0.38`?!) Wi-Fi-клієнти на точках доступу, підключених до `FE-B2-08`, успішно проходять автентифікацію 802.1X в ISE та асоціюються з `CORP-SSID`, проте не передають жодного трафіку до корпоративних серверів.',
        reportedTopology:
          '`Wi-Fi Client` -> `C9130 AP` -> `FE-B2-08 (new Lo0 10.250.0.38)` <-> `C9800 WLC (Control Plane 10.250.0.50)`.',
        initialConstraints:
          'Не повертайте `CORP-SSID` у централізований або нефабричний режим FlexConnect; збережіть роботу Fabric-Enabled Wireless і виправте синхронізацію RLOC між Edge і WLC.'
      },
      stage2Probes: {
        'sda214-probe-wlc-fabric': {
          label: 'Перевірити зіставлення Fabric RLOC бездротового клієнта на `C9800-WLC` і `FE-B2-08`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): WLC реєструє бездротового клієнта `10.251.10.144` у `CP-01` зі **застарілим старим RLOC `10.250.0.28`**, тоді як новий комутатор Edge `FE-B2-08` фактично пересилає VXLAN через **`10.250.0.38`**! Віддалені Edge-вузли інкапсулюють зворотний трафік у «чорну діру» (`10.250.0.28`)!'
        },
        'sda214-probe-ap-rloc': {
          label: 'Перевірити IP комутатора / привʼязку Fabric Edge у зведенні AP на `C9800-WLC`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): сама AP і досі передає застарілий кешований Fabric Switch RLOC (`10.250.0.28`), вивчений ще до заміни `FE-B2-08`.'
        },
        'sda214-probe-ise-auth': {
          label: 'Перевірити ISE Live Logs для клієнта `aa11.bb22.cc33`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): автентифікація 802.1X/ISE пройшла повністю успішно; збій полягає виключно в невідповідності IP VXLAN RLOC між `FE-B2-08` і `C9800-WLC`.'
        }
      },
      stage3Hypotheses: {
        'sda214-hyp-1': {
          label: 'Після заміни `FE-B2-08` контролер C9800 WLC та AP продовжують публікувати застарілий Edge RLOC `10.250.0.28` замість нового `Loopback0` `10.250.0.38`, через що віддалені комутатори відправляють зворотний трафік VXLAN у «чорну діру».',
          feedback:
            'Точний збіг: `show wireless client detail` підтверджує `Fabric AP Switch RLOC: 10.250.0.28` проти справжнього `FE-B2-08 Loopback0 10.250.0.38`.'
        },
        'sda214-hyp-2': {
          label: 'Прострочився сертифікат 802.1X EAP-TLS на ноутбуці клієнта.',
          feedback:
            'Спростовано: стан клієнта — `Run`, а ISE повернув `Access-Accept` із `SGT 4`.'
        },
        'sda214-hyp-3': {
          label: 'Тунель керування CAPWAP між `AP-B2-08` і `C9800-WLC` не працює.',
          feedback:
            'Спростовано: у Fabric-Enabled Wireless тунель CAPWAP переносить лише керування, а користувацькі дані локально інкапсулюються у VXLAN на Fabric Edge; сам CAPWAP працює.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda214-act-safe': {
            label: 'Оновити Fabric-привʼязку порту AP на `FE-B2-08` (повторно налаштувати порт AP як `Access Point` через Catalyst Center Host Onboarding із коректним RLOC `10.250.0.38`) та оновити/перепідключити CAPWAP для `AP-B2-08`, щоб `C9800-WLC` вивчив `10.250.0.38`, потім перевірити реальний тракт даних клієнта.',
            feedback:
              'Схвалене рішення: узгоджує реєстрацію Fabric RLOC на AP/WLC із реальним Loopback0 заміненого комутатора Edge без порушення роботи Fabric-Enabled Wireless.'
          },
          'sda214-act-flexconnect': {
            label: 'Назавжди перемкнути `CORP-SSID` у локальну комутацію FlexConnect.',
            feedback:
              'Порушує обмеження: втрачає єдину політику дротового та бездротового доступу SD-Access і тегування SGT через VXLAN-GPO.'
          },
          'sda214-act-static-arp-cp': {
            label: 'Вручну створити другий дубльований інтерфейс `Loopback10` `10.250.0.28` без оновлення IS-IS/Catalyst Center.',
            feedback:
              'Створює небезпечний дрейф IPAM/RLOC і ламає автоматизацію Catalyst Center.'
          }
        },
        preconditions: [
          'Переконайтеся, що `Loopback0 10.250.0.38` на `FE-B2-08` коректно зареєстрований в інвентарі Catalyst Center і LISP `CP-01`.',
          'Підтвердьте, що порт комутатора для AP налаштований за шаблоном Fabric `Access Point` (анонс AP із LISP на WLC).'
        ],
        riskWarning:
          'Завжди повторно використовуйте оригінальний `Loopback0` під час планових замін RMA АБО явно запускайте повторний Host Onboarding у Catalyst Center + rejoin AP, щоб WLC миттєво оновив мапу Fabric Edge RLOC.',
        preventionSummary:
          'Використовуйте процеси заміни RMA у Catalyst Center (які зберігають `Loopback0`) та додайте автоматичну перевірку відповідності RLOC (`WLC Fabric AP RLOC == Edge Loopback0`) після кожної заміни комутатора.'
      }
    },
    {
      title: 'Klienci bezprzewodowi Fabric-Enabled Wireless przechodzą 802.1X i dostają IP, lecz nie przesyłają żadnych danych',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wymianie Fabric Edge `FE-B2-08` (`Lo0` zmienił się z `10.250.0.28` na `10.250.0.38`?!) klienci Wi-Fi na punktach dostępowych podłączonych do `FE-B2-08` pomyślnie przechodzą 802.1X w ISE i łączą się z `CORP-SSID`, ale nie przekazują żadnego ruchu do serwerów firmowych.',
        reportedTopology:
          '`Wi-Fi Client` -> `C9130 AP` -> `FE-B2-08 (new Lo0 10.250.0.38)` <-> `C9800 WLC (Control Plane 10.250.0.50)`.',
        initialConstraints:
          'Nie przywracaj `CORP-SSID` do trybu centralnego ani FlexConnect poza fabricem; utrzymaj działanie Fabric-Enabled Wireless i napraw synchronizację RLOC między Edge i WLC.'
      },
      stage2Probes: {
        'sda214-probe-wlc-fabric': {
          label: 'Sprawdź mapowanie Fabric RLOC klienta bezprzewodowego na `C9800-WLC` i `FE-B2-08`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): WLC rejestruje klienta bezprzewodowego `10.251.10.144` w `CP-01` ze **starym nieaktualnym RLOC `10.250.0.28`**, podczas gdy nowy przełącznik Edge `FE-B2-08` faktycznie przesyła VXLAN przez **`10.250.0.38`**! Zdalne węzły Edge enkapsulują ruch powrotny do czarnej dziury (`10.250.0.28`)!'
        },
        'sda214-probe-ap-rloc': {
          label: 'Zweryfikuj IP przełącznika / powiązanie Fabric Edge w podsumowaniu AP na `C9800-WLC`',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): sam AP wciąż raportuje nieaktualny zbuforowany Fabric Switch RLOC (`10.250.0.28`) poznany jeszcze przed wymianą `FE-B2-08`.'
        },
        'sda214-probe-ise-auth': {
          label: 'Sprawdź ISE Live Logs dla klienta `aa11.bb22.cc33`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): uwierzytelnianie 802.1X/ISE przebiegło w pełni pomyślnie; problemem jest wyłącznie niezgodność IP VXLAN RLOC między `FE-B2-08` a `C9800-WLC`.'
        }
      },
      stage3Hypotheses: {
        'sda214-hyp-1': {
          label: 'Po wymianie `FE-B2-08` kontroler C9800 WLC i AP nadal publikują stary Edge RLOC `10.250.0.28` zamiast nowego `Loopback0` `10.250.0.38`, przez co zdalne przełączniki kierują powrotny ruch VXLAN do czarnej dziury.',
          feedback:
            'Dokładne dopasowanie: `show wireless client detail` potwierdza `Fabric AP Switch RLOC: 10.250.0.28` względem rzeczywistego `FE-B2-08 Loopback0 10.250.0.38`.'
        },
        'sda214-hyp-2': {
          label: 'Certyfikat 802.1X EAP-TLS na laptopie klienta wygasł.',
          feedback:
            'Obalone: stan klienta to `Run`, a ISE zwrócił `Access-Accept` z `SGT 4`.'
        },
        'sda214-hyp-3': {
          label: 'Tunel sterujący CAPWAP między `AP-B2-08` a `C9800-WLC` nie działa.',
          feedback:
            'Obalone: w Fabric-Enabled Wireless tunel CAPWAP przenosi wyłącznie sterowanie, a dane użytkowników są lokalnie enkapsulowane w VXLAN na Fabric Edge; CAPWAP działa poprawnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda214-act-safe': {
            label: 'Zaktualizuj powiązanie Fabric portu AP na `FE-B2-08` (ponownie przypisz port AP jako `Access Point` w Catalyst Center Host Onboarding z poprawnym RLOC `10.250.0.38`) oraz odśwież/ponownie dołącz CAPWAP dla `AP-B2-08`, aby `C9800-WLC` poznał `10.250.0.38`, a następnie zweryfikuj ścieżkę danych klienta.',
            feedback:
              'Zatwierdzona naprawa: wyrównuje rejestrację Fabric RLOC na AP/WLC z rzeczywistym Loopback0 wymienionego przełącznika Edge bez zakłócania Fabric-Enabled Wireless.'
          },
          'sda214-act-flexconnect': {
            label: 'Przełącz na stałe `CORP-SSID` na lokalne przełączanie FlexConnect.',
            feedback:
              'Narusza ograniczenie: traci zunifikowaną politykę przewodową i bezprzewodową SD-Access oraz tagowanie SGT w VXLAN-GPO.'
          },
          'sda214-act-static-arp-cp': {
            label: 'Utwórz ręcznie drugi zduplikowany `Loopback10` `10.250.0.28` bez aktualizacji IS-IS/Catalyst Center.',
            feedback:
              'Tworzy niebezpieczny dryf IPAM/RLOC i psuje automatyzację Catalyst Center.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `Loopback0 10.250.0.38` na `FE-B2-08` jest poprawnie zarejestrowany w inwentarzu Catalyst Center oraz LISP `CP-01`.',
          'Potwierdź, że port przełącznika dla AP ma szablon Fabric `Access Point` (rozgłaszanie AP z LISP do WLC).'
        ],
        riskWarning:
          'Zawsze zachowuj pierwotny `Loopback0` podczas planowanych wymian RMA LUB jawnie uruchamiaj ponownie Host Onboarding w Catalyst Center + rejoin AP, aby WLC natychmiast odświeżył mapę Fabric Edge RLOC.',
        preventionSummary:
          'Korzystaj z procedur wymiany RMA w Catalyst Center (które zachowują `Loopback0`) oraz włącz automatyczne sprawdzanie zgodności RLOC (`WLC Fabric AP RLOC == Edge Loopback0`) po każdej wymianie przełącznika.'
      }
    }
  );

  // 215
  reg(
    'sda-sim-fabric-wireless-roam-delay',
    {
      title: 'Голосові дзвінки перериваються на 4–6 секунд під час переходу між AP, підключеними до різних комутаторів Fabric Edge',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Тестування дзвінків Teams/VoIP під час ходьби будівлею Building 3: роумінг між AP на **тому самому** комутаторі Fabric Edge відбувається безшовно (`<40 ms`), проте перехід на AP, підключений до **іншого** Fabric Edge (`FE-B3-01 -> FE-B3-02`), спричиняє 4–6 секунд тиші та повну повторну автентифікацію 802.1X.',
        reportedTopology:
          '`AP-B3-10 -> FE-B3-01 (10.250.0.31)` to `AP-B3-11 -> FE-B3-02 (10.250.0.32)` | `C9800-WLC (10.250.0.50)` | `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Збережіть корпоративну автентифікацію 802.1X на SSID `CORP-VOICE` (не знижуйте до open/PSK); усуньте багатосекундну затримку при переході між Edge.'
      },
      stage2Probes: {
        'sda215-probe-roam-trace': {
          label: 'Зафіксувати таймінги роумінгу клієнта та стан `802.11r` / `LISP` handoff на `C9800-WLC`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): перемикання Fabric LISP між `FE-B3-01` і `FE-B3-02` займає лише `85 ms`, а **не** 4–6 секунд! Затримка виникає тому, що на `CORP-VOICE` **вимкнені `802.11r` (Fast Transition) та `OKC`**, що змушує виконувати повні обміни EAP-TLS до ISE + затримує кешування PMK під час кожного роумінгу між AP!'
        },
        'sda215-probe-ise-latency': {
          label: 'Перевірити затримку обміну з ISE PSN у вікні роумінгу',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): підтверджує, що клієнти виконують повний EAP-TLS замість швидкого переходу PMK/FT.'
        },
        'sda215-probe-underlay-bfd': {
          label: 'Перевірити стан IS-IS BFD між `FE-B3-01` і `FE-B3-02`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрутизація underlay працює стабільно; затримка роумінгу зумовлена виключно відсутністю fast-roam (`802.11r` / `OKC`) на WLAN.'
        }
      },
      stage3Hypotheses: {
        'sda215-hyp-1': {
          label: 'На WLAN `CORP-VOICE` вимкнені `802.11r` Fast Transition та `OKC`, що змушує виконувати повну багатосекундну повторну автентифікацію EAP-TLS при кожному роумінгу, тоді як саме оновлення Fabric LISP RLOC завершується за ~85 ms.',
          feedback:
            'Підтверджено параметром `Fast Transition (802.11r): Disabled` та `14 RADIUS frames (~3.9s)` у логах ISE проти `85 ms` перемикання LISP.'
        },
        'sda215-hyp-2': {
          label: 'Fabric-Enabled Wireless принципово не підтримує роумінг між двома різними комутаторами Edge.',
          feedback:
            'Спростовано: безшовна між-Edge мобільність LISP + VXLAN є ключовою перевагою Fabric-Enabled Wireless.'
        },
        'sda215-hyp-3': {
          label: 'MTU `1500` на `FE-B3-02` відкинув голосові пакети, інкапсульовані у VXLAN.',
          feedback:
            'Спростовано: дзвінки працюють чисто одразу після завершення повторної автентифікації на `FE-B3-02`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda215-act-safe': {
            label: 'Увімкнути `Adaptive 802.11r` (`Over-the-DS` опційно, почати з `Over-the-Air` + `OKC` для застарілих клієнтів без 11r) на WLAN `CORP-VOICE` у Catalyst Center / `C9800-WLC` у коротке вікно робіт і перевірити швидкий FT-роумінг (`<100 ms` загалом) між `FE-B3-01 -> FE-B3-02` без перерв звуку.',
            feedback:
              'Схвалене рішення: зберігає повну корпоративну безпеку 802.1X та усуває багатосекундну затримку повторної автентифікації EAP-TLS між комутаторами Edge.'
          },
          'sda215-act-open-ssid': {
            label: 'Прибрати 802.1X і перевести `CORP-VOICE` на відкритий SSID із MAC-фільтрацією.',
            feedback:
              'Порушує обмеження та руйнує безпеку бездротової мережі.'
          },
          'sda215-act-disable-fabric-wl': {
            label: 'Назавжди перекомутувати всі AP Building 3 в один стек комутаторів.',
            feedback:
              'Немасштабований обхідний шлях, який не прибирає затримку повної повторної автентифікації EAP-TLS під час роумінгу.'
          }
        },
        preconditions: [
          'Протестуйте сумісність клієнтів (iOS, Windows, Android, VoIP-апаратів) з `Adaptive 11r` проти строгого `11r` перед розгортанням на всьому майданчику.',
          'Заплануйте сервісне вікно, оскільки зміна параметра безпеки WLAN `ft` короткочасно вимикає та знову вмикає WLAN.'
        ],
        riskWarning:
          'Деякі дуже старі Wi-Fi сканери штрих-кодів не можуть підключитися до строгого `802.11r`; використовуйте `Adaptive 11r` (який коректно відкочується на `OKC`/стандартний 802.1X) або винесіть старі сканери на окремий SSID.',
        preventionSummary:
          'Стандартизуйте `Adaptive 802.11r` + `802.11k/v` на всіх корпоративних голосових/мобільних WLAN і перевіряйте час між-Edge роумінгу (`<150 ms`) живими walk-тестами під час запуску будівель.'
      }
    },
    {
      title: 'Połączenia głosowe przerywają się na 4–6 sekund podczas przechodzenia między AP podłączonymi do różnych przełączników Fabric Edge',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Testy spacerowe połączeń Teams/VoIP w Building 3: roaming między AP na **tym samym** przełączniku Fabric Edge działa płynnie (`<40 ms`), jednak przejście na AP podłączony do **innego** Fabric Edge (`FE-B3-01 -> FE-B3-02`) powoduje 4–6 sekund ciszy i pełne ponowne uwierzytelnianie 802.1X.',
        reportedTopology:
          '`AP-B3-10 -> FE-B3-01 (10.250.0.31)` to `AP-B3-11 -> FE-B3-02 (10.250.0.32)` | `C9800-WLC (10.250.0.50)` | `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Utrzymaj uwierzytelnianie korporacyjne 802.1X na SSID `CORP-VOICE` (nie obniżaj do open/PSK); wyeliminuj wielosekundowe opóźnienie przy przejściu między Edge.'
      },
      stage2Probes: {
        'sda215-probe-roam-trace': {
          label: 'Przechwyć czasy roamingu klienta oraz stan `802.11r` / `LISP` handoff na `C9800-WLC`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): przełączenie Fabric LISP między `FE-B3-01` i `FE-B3-02` trwa tylko `85 ms`, a **nie** 4–6 sekund! Opóźnienie wynika z tego, że **`802.11r` (Fast Transition) oraz `OKC` są wyłączone** na `CORP-VOICE`, wymuszając pełną wymianę EAP-TLS do ISE + opóźnione buforowanie PMK przy każdym roamingu między AP!'
        },
        'sda215-probe-ise-latency': {
          label: 'Sprawdź czas odpowiedzi ISE PSN podczas okna roamingu',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): potwierdza, że klienci wykonują pełny EAP-TLS zamiast szybkiego przejścia PMK/FT.'
        },
        'sda215-probe-underlay-bfd': {
          label: 'Zweryfikuj stan IS-IS BFD między `FE-B3-01` i `FE-B3-02`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): routing underlay jest stabilny; opóźnienie roamingu wynika wyłącznie z braku fast-roam (`802.11r` / `OKC`) na WLAN.'
        }
      },
      stage3Hypotheses: {
        'sda215-hyp-1': {
          label: 'WLAN `CORP-VOICE` ma wyłączone `802.11r` Fast Transition oraz `OKC`, co wymusza pełną wielosekundową ponowną autentykację EAP-TLS przy każdym roamingu, podczas gdy sama aktualizacja Fabric LISP RLOC zajmuje ~85 ms.',
          feedback:
            'Potwierdzone przez `Fast Transition (802.11r): Disabled` i `14 RADIUS frames (~3.9s)` w logach ISE wobec `85 ms` przełączenia LISP.'
        },
        'sda215-hyp-2': {
          label: 'Fabric-Enabled Wireless zasadniczo nie potrafi realizować roamingu między dwoma różnymi przełącznikami Edge.',
          feedback:
            'Obalone: płynna mobilność LISP + VXLAN między węzłami Edge jest jedną z głównych zalet Fabric-Enabled Wireless.'
        },
        'sda215-hyp-3': {
          label: 'MTU `1500` na `FE-B3-02` odrzucił pakiety głosowe enkapsulowane w VXLAN.',
          feedback:
            'Obalone: połączenia działają czysto natychmiast po zakończeniu ponownego uwierzytelniania na `FE-B3-02`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda215-act-safe': {
            label: 'Włącz `Adaptive 802.11r` (`Over-the-DS` opcjonalnie, zacznij od `Over-the-Air` + `OKC` dla starszych klientów bez 11r) na WLAN `CORP-VOICE` w Catalyst Center / `C9800-WLC` podczas krótkiego okna i zweryfikuj szybki roaming FT (`<100 ms` łącznie) przez `FE-B3-01 -> FE-B3-02` bez zaników dźwięku.',
            feedback:
              'Zatwierdzona naprawa: zachowuje pełne bezpieczeństwo korporacyjne 802.1X i eliminuje wielosekundowe opóźnienie ponownego uwierzytelniania EAP-TLS między przełącznikami Edge.'
          },
          'sda215-act-open-ssid': {
            label: 'Usuń 802.1X i przekształć `CORP-VOICE` w otwarty SSID z filtrowaniem MAC.',
            feedback:
              'Narusza ograniczenie i niszczy bezpieczeństwo sieci bezprzewodowej.'
          },
          'sda215-act-disable-fabric-wl': {
            label: 'Przepnij na stałe wszystkie AP w Building 3 do jednego stosu przełączników.',
            feedback:
              'Nieskalowalne obejście, które nie zatrzymuje opóźnienia pełnego ponownego uwierzytelniania EAP-TLS podczas roamingu.'
          }
        },
        preconditions: [
          'Przetestuj zgodność klientów (iOS, Windows, Android, telefony VoIP) z `Adaptive 11r` względem ścisłego `11r` przed wdrożeniem w całej lokalizacji.',
          'Zaplanuj okno zmian, ponieważ przełączenie opcji bezpieczeństwa WLAN `ft` chwilowo wyłącza i ponownie włącza sieć WLAN.'
        ],
        riskWarning:
          'Niektóre bardzo stare skanery kodów kreskowych Wi-Fi nie łączą się ze ścisłym `802.11r`; stosuj `Adaptive 11r` (który płynnie cofa się do `OKC`/standardowego 802.1X) lub odizoluj stare skanery na osobnym SSID.',
        preventionSummary:
          'Ustandaryzuj `Adaptive 802.11r` + `802.11k/v` na wszystkich korporacyjnych sieciach WLAN głosowych/roamingowych i weryfikuj czasy roamingu między Edge (`<150 ms`) testami spacerowymi podczas odbioru budynków.'
      }
    }
  );

  // 216
  reg(
    'sda-sim-ie3400-rep-ring-vlan-mismatch',
    {
      title: 'Промисловий PLC виробничої лінії на Extended Node IE-3400 втрачає звʼязок після перемикання кільця REP',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У цеху Plant 1 чотири промислові Extended Node `IE-3400` утворюють кільце **REP (Resilient Ethernet Protocol)**, підключене до Fabric Edge `FE-PLANT-01`. Коли навантажувач перерізав оптику між `IE-02` і `IE-03`, кільце збіглося, проте **PLC-04** (`VLAN 1050`, `VN_OT`) на `IE-03` повністю зник із мережі!',
        reportedTopology:
          '`FE-PLANT-01` <-> `IE-01` <-> `IE-02` --(CUT)-- `IE-03 (PLC-04, VLAN 1050)` <-> `IE-04` <-> `FE-PLANT-01` (alternate port).',
        initialConstraints:
          'Залиште виробниче OT-кільце в роботі без вимкнення `IE-01`/`IE-02`; відновіть доступність `VLAN 1050` до `PLC-04` через резервний шлях REP.'
      },
      stage2Probes: {
        'sda216-probe-rep-trunk': {
          label: 'Перевірити топологію кільця REP і дозволені VLAN на транках `IE-04` та резервного порту `FE-PLANT-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): REP успішно збігся і розблокував резервний шлях через `IE-04`! Однак аплінк `Gi1/0/2` на `IE-04` (у бік `FE-PLANT-01`) **відфільтрував `VLAN 1050`**, непомітно відправляючи трафік `PLC-04` у «чорну діру» лише під час аварійного перемикання!'
        },
        'sda216-probe-fe-plant': {
          label: 'Підтвердити, що `VLAN 1050` дозволено на резервному інтерфейсі REP на `FE-PLANT-01`',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): `FE-PLANT-01` дозволяє `VLAN 1050` на обох плечах; єдина невідповідність фільтрації розташована на `IE-04 Gi1/0/2`.'
        },
        'sda216-probe-lisp-ot': {
          label: 'Перевірити map-cache LISP для `VN_OT` на `CP-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): overlay SD-Access справний; дефект є класичною невідповідністю VLAN на L2-транку неактивного резервного плеча REP.'
        }
      },
      stage3Hypotheses: {
        'sda216-hyp-1': {
          label: 'Резервний транк REP `Gi1/0/2` на `IE-04` не містив `VLAN 1050` (`switchport trunk allowed vlan 1,1051`), тому REP коректно збігся після обриву оптики, але ізолював `PLC-04`.',
          feedback:
            'Точний збіг: сплячі резервні транки приховують одруківки у фільтрації VLAN до справжнього розриву кільця.'
        },
        'sda216-hyp-2': {
          label: 'Extended Node IE-3400 не підтримують VLAN `VN_OT` в SD-Access.',
          feedback:
            'Спростовано: `IE-01` і `IE-02` чисто передавали `VLAN 1050` до обриву оптики.'
        },
        'sda216-hyp-3': {
          label: 'REP не зміг розблокувати альтернативний порт на `IE-04`.',
          feedback:
            'Спростовано: `show rep topology` явно підтверджує перехід альтернативного порту `IE-04` у розблокований стан пересилання.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda216-act-safe': {
            label: 'Безперервно додати `VLAN 1050` командою `switchport trunk allowed vlan add 1050` на `IE-04 Gi1/0/2` (НІКОЛИ не пропускайте `add`!), переконатися, що `PLC-04` миттєво повторно зареєструвався в SISF/LISP на `FE-PLANT-01`, та перевірити паритет усіх інших транків кільця.',
            feedback:
              'Схвалене хірургічне OT-рішення: миттєво відновлює `PLC-04` без жодної перерви для `VLAN 1051` або інших вузлів кільця.'
          },
          'sda216-act-replace-vlan': {
            label: 'Ввести `switchport trunk allowed vlan 1050` (забувши ключове слово `add`!) на `IE-04 Gi1/0/2`.',
            feedback:
              'Класична катастрофічна помилка рівня CCIE: стирає `VLAN 1` (REP/mgmt) і `VLAN 1051`, обвалюючи все резервне плече кільця!'
          },
          'sda216-act-shut-ie01': {
            label: 'Перезавантажити `FE-PLANT-01`, щоб примусити REP перерахувати кільце.',
            feedback:
              'Порушує обмеження: зупиняє виробничі лінії `IE-01`/`IE-02` і не додає відсутній VLAN на `IE-04`.'
          }
        },
        preconditions: [
          'Двічі перевірте, що точний синтаксис містить слово `add` (`switchport trunk allowed vlan add 1050`).',
          'Підтвердьте, що `VLAN 1050` існує в локальній базі VLAN на `IE-04` (`show vlan id 1050`).'
        ],
        riskWarning:
          'Завжди використовуйте `switchport trunk allowed vlan add <id>` на робочих промислових транках — пропуск `add` замінює весь список дозволених VLAN та ізолює VLAN керування/OT.',
        preventionSummary:
          'Запускайте періодичні автоматизовані аудити паритету trunk-VLAN на кожному сегменті кільця REP і плануйте контрольовані тести розриву кільця під час планових зупинок заводу.'
      }
    },
    {
      title: 'Sterownik PLC linii produkcyjnej podłączony do Extended Node IE-3400 traci łączność po przełączeniu pierścienia REP',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Na hali Plant 1 cztery przemysłowe Extended Node `IE-3400` tworzą pierścień **REP (Resilient Ethernet Protocol)** podłączony do Fabric Edge `FE-PLANT-01`. Gdy wózek widłowy przeciął światłowód między `IE-02` a `IE-03`, pierścień zbiegł się poprawnie, lecz **PLC-04** (`VLAN 1050`, `VN_OT`) na `IE-03` całkowicie wypadł z sieci!',
        reportedTopology:
          '`FE-PLANT-01` <-> `IE-01` <-> `IE-02` --(CUT)-- `IE-03 (PLC-04, VLAN 1050)` <-> `IE-04` <-> `FE-PLANT-01` (alternate port).',
        initialConstraints:
          'Utrzymaj działanie produkcyjnego pierścienia OT bez wyłączania `IE-01`/`IE-02`; przywróć osiągalność `VLAN 1050` do `PLC-04` przez zapasową ścieżkę REP.'
      },
      stage2Probes: {
        'sda216-probe-rep-trunk': {
          label: 'Sprawdź topologię pierścienia REP i dozwolone VLAN-y na trunkach `IE-04` oraz zapasowego portu `FE-PLANT-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): REP poprawnie zbiegł się i odblokował ścieżkę zapasową przez `IE-04`! Jednak uplink `Gi1/0/2` na `IE-04` (w stronę `FE-PLANT-01`) **odfiltrował `VLAN 1050`**, cicho kierując `PLC-04` w czarną dziurę wyłącznie podczas failoveru!'
        },
        'sda216-probe-fe-plant': {
          label: 'Potwierdź, że `VLAN 1050` jest dozwolony na zapasowym interfejsie REP przełącznika `FE-PLANT-01`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): `FE-PLANT-01` zezwala na `VLAN 1050` po obu stronach; jedyna rozbieżność filtrowania występuje na `IE-04 Gi1/0/2`.'
        },
        'sda216-probe-lisp-ot': {
          label: 'Sprawdź map-cache LISP dla `VN_OT` na `CP-01`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): overlay SD-Access działa dobrze; usterką jest klasyczna niezgodność VLAN na trunku L2 uśpionej zapasowej gałęzi REP.'
        }
      },
      stage3Hypotheses: {
        'sda216-hyp-1': {
          label: 'Zapasowy trunk REP `Gi1/0/2` na `IE-04` pominął `VLAN 1050` (`switchport trunk allowed vlan 1,1051`), przez co REP poprawnie zbiegł się po przecięciu światłowodu, ale odizolował `PLC-04`.',
          feedback:
            'Dokładne dopasowanie: uśpione trunki zapasowe ukrywają błędy filtrowania VLAN aż do prawdziwego przerwania pierścienia.'
        },
        'sda216-hyp-2': {
          label: 'Urządzenia Extended Node IE-3400 nie obsługują VLAN-ów `VN_OT` w SD-Access.',
          feedback:
            'Obalone: `IE-01` i `IE-02` poprawnie przenosiły `VLAN 1050` przed przecięciem światłowodu.'
        },
        'sda216-hyp-3': {
          label: 'REP nie odblokował portu zapasowego na `IE-04`.',
          feedback:
            'Obalone: `show rep topology` jednoznacznie potwierdza przejście portu zapasowego `IE-04` w odblokowany stan przekazywania.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda216-act-safe': {
            label: 'Dodaj bezprzerwowo `VLAN 1050` poleceniem `switchport trunk allowed vlan add 1050` na `IE-04 Gi1/0/2` (NIGDY nie pomijaj `add`!), zweryfikuj natychmiastową ponowną rejestrację `PLC-04` w SISF/LISP na `FE-PLANT-01` i sprawdź spójność wszystkich pozostałych trunków pierścienia.',
            feedback:
              'Zatwierdzona chirurgiczna naprawa OT: natychmiast przywraca `PLC-04` bez żadnej przerwy dla `VLAN 1051` ani pozostałych węzłów pierścienia.'
          },
          'sda216-act-replace-vlan': {
            label: 'Wpisz `switchport trunk allowed vlan 1050` (zapominając słowa kluczowego `add`!) na `IE-04 Gi1/0/2`.',
            feedback:
              'Klasyczna wpadka awaryjna CCIE: usuwa `VLAN 1` (REP/mgmt) i `VLAN 1051`, kładąc całe zapasowe ramię pierścienia!'
          },
          'sda216-act-shut-ie01': {
            label: 'Zrestartuj `FE-PLANT-01`, aby wymusić przeliczenie REP.',
            feedback:
              'Narusza ograniczenie: zatrzymuje linie produkcyjne `IE-01`/`IE-02` i nie dodaje brakującego VLAN-u na `IE-04`.'
          }
        },
        preconditions: [
          'Podwójnie sprawdź, czy dokładna składnia zawiera słowo `add` (`switchport trunk allowed vlan add 1050`).',
          'Potwierdź, że `VLAN 1050` istnieje w lokalnej bazie VLAN na `IE-04` (`show vlan id 1050`).'
        ],
        riskWarning:
          'Zawsze używaj `switchport trunk allowed vlan add <id>` na aktywnych trunkach przemysłowych — pominięcie `add` nadpisuje całą listę dozwolonych VLAN-ów i odcina VLAN-y zarządzania/OT.',
        preventionSummary:
          'Uruchamiaj okresowe automatyczne audyty spójności trunk-VLAN na każdym segmencie pierścienia REP i planuj kontrolowane testy przerwania pierścienia podczas postojów technologicznych zakładu.'
      }
    }
  );

  // 217
  reg(
    'sda-sim-brownfield-coexist-proxy-arp',
    {
      title: 'Мігровані користувачі фабрики не можуть пінгувати немігровані застарілі хости в тій самій підмережі /24',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час поетапної міграції `10.251.60.0/24` (старий `VLAN 60` -> фабрика `VN_CORP`) мігровані кінцеві точки на `FE-B8-01` без проблем отримують DHCP і виходять в Інтернет, проте не можуть звʼязатися з немігрованими старими принтерами/ПК, усе ще підключеними до старого комутатора розподілу `LEG-DIST-01`.',
        reportedTopology:
          '`Migrated Host 10.251.60.20 (FE-B8-01)` <-> `CP-01` <-> `L2-Border BN-MIG-01 (VLAN 60 trunk)` <-> `Legacy Host 10.251.60.200 (LEG-DIST-01)`.',
        initialConstraints:
          'Забезпечте плавне співіснування без примусового позапланового повного перемикання («big-bang») решти застарілих пристроїв на `LEG-DIST-01`.'
      },
      stage2Probes: {
        'sda217-probe-l2-border': {
          label: 'Перевірити SVI handoff на Layer 2 Border, Proxy-ARP та реєстрацію `10.251.60.200` на `BN-MIG-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): дві помилки співіснування brownfield! На `FE-B8-01` вимкнено `ip local-proxy-arp` (що заважає перехопленню ARP у межах однієї підмережі через Anycast Gateway), ТА на `BN-MIG-01` відсутній **Layer 2 Border handoff** для `10.251.60.0/24` (що блокує мостову передачу застарілих ARP/EID у LISP)!'
        },
        'sda217-probe-dhcp-relay': {
          label: 'Перевірити DHCP relay (`ip helper-address`) на старому шлюзі проти фабричного',
          analysis:
            'Допоміжне підтвердження (+2 хв MTTR): DHCP relay працює (мігровані хости отримують валідні IP); відмовляє виключно внутрішньопідмережеве співіснування L2/L3 між фабрикою та legacy.'
        },
        'sda217-probe-sgt-matrix': {
          label: 'Перевірити лічильники TrustSec SGACL між хостами `VN_CORP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): політика дозволяє внутрішньо-VN трафік; пакети просто не можуть знайти шлях ARP/LISP до немігрованих застарілих хостів.'
        }
      },
      stage3Hypotheses: {
        'sda217-hyp-1': {
          label: 'Відсутність **Layer 2 Border handoff** на `BN-MIG-01` для `VLAN 60` у поєднанні з вимкненим `ip local-proxy-arp` на `FE-B8-01` не дає мігрованим і застарілим хостам у `10.251.60.0/24` розвʼязувати адреси одне одного через межу.',
          feedback:
            'Точний збіг: brownfield-міграція в межах однієї підмережі вимагає Layer 2 Border handoff + Anycast Proxy-ARP (`ip local-proxy-arp` / L2 flooding), доки всі хости не зійдуть із `LEG-DIST-01`.'
        },
        'sda217-hyp-2': {
          label: 'SD-Access не може взаємодіяти з жодним застарілим комутатором, що використовує ту саму підмережу.',
          feedback:
            'Спростовано: Cisco SD-Access Layer 2 Border Handoff спеціально створений для поетапної міграції підмережа за підмережею.'
        },
        'sda217-hyp-3': {
          label: 'DNS-сервер перестав повертати PTR-записи для `10.251.60.200`.',
          feedback:
            'Спростовано: прямий пінг за IP не проходить ще на етапі ARP/LISP.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda217-act-safe': {
            label: 'Розгорнути **Layer 2 Border handoff** для `VLAN 60` (`10.251.60.0/24`) між `BN-MIG-01` і `LEG-DIST-01` через Catalyst Center, увімкнути `ip local-proxy-arp` (і `no ip redirects`) на `Vlan1060` на `FE-B8-01` та перевірити двосторонній ARP/пінг між мігрованими й застарілими хостами.',
            feedback:
              'Схвалене рішення для brownfield-співіснування: безшовно поєднує legacy і фабрику під час поетапної міграції, готове до вимкнення після звільнення `LEG-DIST-01`.'
          },
          'sda217-act-split-now': {
            label: 'Негайно переадресувати всі застарілі пристрої на `LEG-DIST-01` у нову підмережу посеред робочого дня.',
            feedback:
              'Порушує обмеження: створює зайвий виробничий простій на немігрованих пристроях зі статичними IP.'
          },
          'sda217-act-disable-anycast': {
            label: 'Видалити Anycast Gateway `10.251.60.1` на `FE-B8-01`.',
            feedback:
              'Ламає вихідну маршрутизацію для кожного мігрованого хоста на `FE-B8-01`.'
          }
        },
        preconditions: [
          'Переконайтеся, що старий `LEG-DIST-01` НЕ створює дубльовану активну петлю STP/VLAN назад у другий порт Fabric Edge (використовуйте єдиний активний L2 handoff або STP root-guard).',
          'Підтвердьте володіння шлюзом за замовчуванням `10.251.60.1` під час міграції (НЕ запускайте два конфліктні L3-шлюзи, які одночасно відповідають на один IP).'
        ],
        riskWarning:
          'Ніколи не підключайте brownfield L2-транк до кількох портів Fabric Edge одночасно без проєктування Layer 2 Border — петлі можуть спричинити широкомовний шторм у фабриці.',
        preventionSummary:
          'Завжди готуйте та тестуйте Layer 2 Border Handoff на пілотному VLAN перед міграцією робочих користувачів і плануйте демонтаж L2 handoff одразу після виведення останнього застарілого комутатора.'
      }
    },
    {
      title: 'Zmigrowani użytkownicy fabricu nie mogą pingować niezmigrowanych starszych hostów współdzielących tę samą podsieć /24',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas etapowej migracji `10.251.60.0/24` (starszy `VLAN 60` -> fabric `VN_CORP`) zmigrowane punkty końcowe na `FE-B8-01` poprawnie pobierają DHCP i docierają do Internetu, ale nie mogą komunikować się ze starszymi drukarkami/PC nadal podłączonymi do starego przełącznika dystrybucyjnego `LEG-DIST-01`.',
        reportedTopology:
          '`Migrated Host 10.251.60.20 (FE-B8-01)` <-> `CP-01` <-> `L2-Border BN-MIG-01 (VLAN 60 trunk)` <-> `Legacy Host 10.251.60.200 (LEG-DIST-01)`.',
        initialConstraints:
          'Zapewnij płynne współistnienie bez wymuszania nieplanowanego jednorazowego przełączenia («big-bang») pozostałych starszych urządzeń na `LEG-DIST-01`.'
      },
      stage2Probes: {
        'sda217-probe-l2-border': {
          label: 'Sprawdź SVI handoff na Layer 2 Border, Proxy-ARP oraz rejestrację `10.251.60.200` na `BN-MIG-01`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): dwa błędy współistnienia brownfield! Na `FE-B8-01` wyłączono `ip local-proxy-arp` (uniemożliwiając przechwytywanie ARP w tej samej podsieci przez Anycast Gateway) ORAZ na `BN-MIG-01` brakuje **Layer 2 Border handoff** dla `10.251.60.0/24` (blokując mostkowanie starszych ARP/EID do LISP)!'
        },
        'sda217-probe-dhcp-relay': {
          label: 'Zweryfikuj DHCP relay (`ip helper-address`) na starej bramie względem bramy fabricu',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): DHCP relay działa poprawnie (zmigrowane hosty dostają ważne adresy IP); nie działa wyłącznie współistnienie L2/L3 w ramach jednej podsieci między fabricem a legacy.'
        },
        'sda217-probe-sgt-matrix': {
          label: 'Sprawdź liczniki TrustSec SGACL między hostami `VN_CORP`',
          analysis:
            'Mało przydatne sprawdzenie (+5 min MTTR): polityka zezwala na ruch wewnątrz VN; pakiety nigdy nie znajdują ścieżki ARP/LISP do niezmigrowanych starszych hostów.'
        }
      },
      stage3Hypotheses: {
        'sda217-hyp-1': {
          label: 'Brak **Layer 2 Border handoff** na `BN-MIG-01` dla `VLAN 60` w połączeniu z wyłączonym `ip local-proxy-arp` na `FE-B8-01` uniemożliwia zmigrowanym i starszym hostom w `10.251.60.0/24` wzajemne rozwiązywanie adresów przez granicę.',
          feedback:
            'Dokładne dopasowanie: migracja brownfield w obrębie jednej podsieci wymaga Layer 2 Border handoff + Anycast Proxy-ARP (`ip local-proxy-arp` / L2 flooding) do czasu migracji wszystkich hostów z `LEG-DIST-01`.'
        },
        'sda217-hyp-2': {
          label: 'SD-Access nie potrafi współpracować z żadnym starszym przełącznikiem współdzielącym tę samą podsieć.',
          feedback:
            'Obalone: mechanizm Cisco SD-Access Layer 2 Border Handoff powstał właśnie po to, aby umożliwić etapowe migracje podsieć po podsieci.'
        },
        'sda217-hyp-3': {
          label: 'Serwer DNS przestał zwracać rekordy PTR dla `10.251.60.200`.',
          feedback:
            'Obalone: bezpośrednie pingi po IP zawodzą na etapie rozwiązywania ARP/LISP.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda217-act-safe': {
            label: 'Uruchom **Layer 2 Border handoff** dla `VLAN 60` (`10.251.60.0/24`) między `BN-MIG-01` i `LEG-DIST-01` przez Catalyst Center, włącz `ip local-proxy-arp` (oraz `no ip redirects`) na `Vlan1060` na `FE-B8-01` i zweryfikuj dwukierunkowy ARP/ping między hostami zmigrowanymi a starszymi.',
            feedback:
              'Zatwierdzona naprawa współistnienia brownfield: płynnie łączy środowisko legacy i fabric podczas etapowej migracji, gotowa do wyłączenia po opróżnieniu `LEG-DIST-01`.'
          },
          'sda217-act-split-now': {
            label: 'Natychmiast w godzinach pracy zmień adresację IP wszystkich starszych urządzeń na `LEG-DIST-01` na nową podsieć.',
            feedback:
              'Narusza ograniczenie: wywołuje niepotrzebną przerwę produkcyjną dla niezmigrowanych urządzeń ze statycznymi IP.'
          },
          'sda217-act-disable-anycast': {
            label: 'Usuń bramę Anycast Gateway `10.251.60.1` na `FE-B8-01`.',
            feedback:
              'Zrywa ruch wychodzący dla każdego zmigrowanego hosta na `FE-B8-01`.'
          }
        },
        preconditions: [
          'Upewnij się, że starszy `LEG-DIST-01` NIE wprowadza zduplikowanej aktywnej pętli STP/VLAN z powrotem do drugiego portu Fabric Edge (użyj pojedynczego aktywnego handoffu L2 lub STP root-guard).',
          'Potwierdź właściciela bramy domyślnej `10.251.60.1` podczas migracji (NIE uruchamiaj dwóch sprzecznych bram L3 aktywnie odpowiadających na ten sam IP).'
        ],
        riskWarning:
          'Nigdy nie podłączaj trunku brownfield L2 do wielu portów Fabric Edge jednocześnie bez kontroli projektowych Layer 2 Border — pętle mogą wywołać burze broadcastowe w całym fabricu.',
        preventionSummary:
          'Zawsze przygotuj i przetestuj Layer 2 Border Handoff na pilotażowym VLAN-ie przed migracją użytkowników produkcyjnych oraz zaplanuj wycofanie handoffu L2 natychmiast po opróżnieniu ostatniego starego przełącznika.'
      }
    }
  );

  // 218
  reg(
    'sda-sim-nonfabric-dns-acl-trap',
    {
      title: 'Help Desk звинувачує «зламану фабрику SD-Access», але внутрішні URL-адреси не відкриваються лише за іменем хоста',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після оновлення Catalyst Center на вихідних керівники Building 1 ескалують P1-інцидент «збій фабрики SD-Access», оскільки ноутбуки не відкривають `https://portal.corp.example` чи `https://erp.corp.example`. Менеджмент вимагає негайного повного відкочування фабрики!',
        reportedTopology:
          '`Laptop (10.251.10.55, SGT 4)` -> `FE-B1-01` -> `BN-01` -> `FUS-RTR-01` -> `DNS (192.0.2.53)` & `ERP (10.251.90.50)`.',
        initialConstraints:
          'Перевірте, чи справді зламана фабрика SD-Access, ДО того як погоджувати будь-який ризикований відкіт фабрики!'
      },
      stage2Probes: {
        'sda218-probe-ip-vs-dns': {
          label: 'Перевірити пряме IP-підключення (`https://10.251.90.50`) і `nslookup` із проблемного ноутбука',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): фабрика SD-Access, LISP, VXLAN-GPO, TrustSec і Border на **100% СПРАВНІ** — прямий HTTP/2 за IP до `10.251.90.50` проходить за `2 ms`! По тайм-ауту падає лише **DNS (`UDP/53` до `192.0.2.53`)**!'
        },
        'sda218-probe-dns-acl': {
          label: 'Перевірити лічильники файрвола / ACL Shared Services для `UDP 53` до `192.0.2.53`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): не повʼязано з Catalyst Center чи SD-Access! Серверна команда обмежила доступ до `192.0.2.53` під час перенесення DNS на `192.0.2.54`, не оновивши DHCP Option 6 та ACL файрвола `DC-INFRA-LOCKDOWN`.'
        },
        'sda218-probe-rollback-plan': {
          label: 'Підготувати негайне відкочування снапшоту Catalyst Center на всіх 85 комутаторах Edge',
          analysis:
            'Серйозна пастка (+8 хв MTTR): відкіт SD-Access через неповʼязаний збій DNS/ACL спричинив би справжню масштабну аварію кампусу, залишивши DNS повністю неробочим!'
        }
      },
      stage3Hypotheses: {
        'sda218-hyp-1': {
          label: 'Нефабрична першопричина: пересилання LISP/VXLAN/TrustSec/Border в SD-Access повністю справне (`HTTP 200` до `10.251.90.50` за `2 ms`); DNS-запити до `192.0.2.53:53` відкидаються ACL файрвола `DC-INFRA-LOCKDOWN` після неузгодженої зміни DNS-сервера.',
          feedback:
            'Еталонна діагностика principal-інженера: невинність фабрики доведено менш ніж за 4 хвилини та відвернено катастрофічний непотрібний відкіт.'
        },
        'sda218-hyp-2': {
          label: 'Оновлення Catalyst Center на вихідних пошкодило map-cache LISP по всьому Building 1.',
          feedback:
            'Спростовано: `ping 10.251.90.50` і `curl -I https://10.251.90.50` успішно проходять тим самим шляхом LISP/VXLAN.'
        },
        'sda218-hyp-3': {
          label: 'TrustSec SGACL відкинув HTTPS-трафік TCP `443` до ERP.',
          feedback:
            'Спростовано: відповідь `HTTP/2 200 OK` отримано по TCP `443` за IP-адресою.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda218-act-safe': {
            label: 'Негайно зупинити будь-який відкіт фабрики, узгодити із командами Server/Firewall дозвіл `UDP/TCP 53` до активного DNS VIP (`192.0.2.53` / `192.0.2.54`) у `DC-INFRA-LOCKDOWN`, оновити DHCP Option 6, якщо VIP остаточно переїхав, і підтвердити миттєве відновлення `nslookup` і URL у браузері.',
            feedback:
              'Схвалена відповідь principal-інженера: чисто усуває реальну проблему DNS/ACL за лічені хвилини та захищає здорову фабрику SD-Access від руйнівного відкоту.'
          },
          'sda218-act-rollback-dnac': {
            label: 'Виконати повне відновлення Catalyst Center і перезавантажити всі комутатори Edge, бо користувачі звинуватили SD-Access.',
            feedback:
              'Катастрофічна помилка: викликає реальну аварію всього майданчика та залишає зламаний ACL для DNS без змін.'
          },
          'sda218-act-hosts-file': {
            label: 'Розіслати всім працівникам інструкцію вручну відредагувати файл `C:\\Windows\\System32\\drivers\\etc\\hosts`.',
            feedback:
              'Немасштабований «костиль», який ламає SaaS, AD Kerberos і динамічне перемикання IP.'
          }
        },
        preconditions: [
          'Уточніть у серверної команди, чи відновлюється `192.0.2.53`, чи новим авторитетним DNS VIP є `192.0.2.54`.',
          'Перевірте, що в `DC-INFRA-LOCKDOWN` дозволено як `UDP 53`, так і `TCP 53` (великі відповіді DNSSEC/AD).'
        ],
        riskWarning:
          'Кореляція не дорівнює причинно-наслідковому звʼязку: ЗАВЖДИ обʼєктивно перевіряйте IP проти DNS, L3 проти L4 та лічильники фабрики перед відкотом великого оновлення платформи.',
        preventionSummary:
          'Тримайте під рукою 60-секундний чекліст тріажу L1–L7 (Ping IP -> Test TCP port -> Test DNS -> Check FW logs -> Check LISP/VXLAN/SGT), щоб сторонні збої ніколи не приписувалися SD-Access.'
      }
    },
    {
      title: 'Help Desk obwinia „zepsuty fabric SD-Access”, ale wewnętrzne adresy URL nie działają tylko po nazwie hosta',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po weekendowej aktualizacji Catalyst Center kierownicy z Building 1 eskalują awarię P1 „padł fabric SD-Access”, ponieważ laptopy nie otwierają `https://portal.corp.example` ani `https://erp.corp.example`. Zarząd żąda natychmiastowego pełnego rollbacku fabricu!',
        reportedTopology:
          '`Laptop (10.251.10.55, SGT 4)` -> `FE-B1-01` -> `BN-01` -> `FUS-RTR-01` -> `DNS (192.0.2.53)` & `ERP (10.251.90.50)`.',
        initialConstraints:
          'Zweryfikuj, czy fabric SD-Access faktycznie jest uszkodzony, ZANIM zatwierdzisz jakikolwiek ryzykowny rollback fabricu!'
      },
      stage2Probes: {
        'sda218-probe-ip-vs-dns': {
          label: 'Sprawdź bezpośrednią łączność IP (`https://10.251.90.50`) i `nslookup` z dotkniętego laptopa',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): fabric SD-Access, LISP, VXLAN-GPO, TrustSec i Border są w **100% ZDROWE** — bezpośredni HTTP/2 po IP do `10.251.90.50` odpowiada w `2 ms`! Przekroczenie czasu dotyczy wyłącznie **DNS (`UDP/53` do `192.0.2.53`)**!'
        },
        'sda218-probe-dns-acl': {
          label: 'Sprawdź liczniki zapory / ACL Shared Services dla `UDP 53` do `192.0.2.53`',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): brak związku z Catalyst Center ani SD-Access! Zespół serwerowy zablokował `192.0.2.53` podczas migracji DNS na `192.0.2.54` bez aktualizacji DHCP Option 6 i ACL zapory `DC-INFRA-LOCKDOWN`.'
        },
        'sda218-probe-rollback-plan': {
          label: 'Przygotuj natychmiastowy rollback migawki Catalyst Center na wszystkich 85 przełącznikach Edge',
          analysis:
            'Poważna pułapka (+8 min MTTR): cofanie SD-Access z powodu niepowiązanej awarii DNS/ACL wywołałoby prawdziwą masową awarię kampusu, pozostawiając DNS całkowicie zepsuty!'
        }
      },
      stage3Hypotheses: {
        'sda218-hyp-1': {
          label: 'Przyczyna poza fabricem: przekazywanie LISP/VXLAN/TrustSec/Border w SD-Access działa bezbłędnie (`HTTP 200` do `10.251.90.50` w `2 ms`); zapytania DNS do `192.0.2.53:53` są odrzucane przez ACL zapory `DC-INFRA-LOCKDOWN` po nieskoordynowanej zmianie serwera DNS.',
          feedback:
            'Wzorcowa diagnoza principal engineera: wykazano poprawność fabricu w mniej niż 4 minuty i powstrzymano katastrofalny niepotrzebny rollback.'
        },
        'sda218-hyp-2': {
          label: 'Weekendowa aktualizacja Catalyst Center uszkodziła map-cache LISP w całym Building 1.',
          feedback:
            'Obalone: zarówno `ping 10.251.90.50`, jak i `curl -I https://10.251.90.50` działają dokładnie tą samą ścieżką LISP/VXLAN.'
        },
        'sda218-hyp-3': {
          label: 'TrustSec SGACL odrzucił ruch HTTPS TCP `443` do ERP.',
          feedback:
            'Obalone: odpowiedź `HTTP/2 200 OK` powróciła po TCP `443` przy wywołaniu po adresie IP.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda218-act-safe': {
            label: 'Natychmiast wstrzymaj wszelki rollback fabricu, skoordynuj z zespołami Server/Firewall zezwolenie dla `UDP/TCP 53` do aktywnego VIP DNS (`192.0.2.53` / `192.0.2.54`) w `DC-INFRA-LOCKDOWN`, zaktualizuj DHCP Option 6, jeśli VIP został przeniesiony na stałe, i potwierdź natychmiastowe przywrócenie `nslookup` oraz URL-i w przeglądarce.',
            feedback:
              'Zatwierdzona reakcja principal engineera: czysto usuwa prawdziwą awarię DNS/ACL w kilka minut i chroni zdrowy fabric SD-Access przed niszczycielskim rollbackiem.'
          },
          'sda218-act-rollback-dnac': {
            label: 'Wykonaj pełne przywrócenie Catalyst Center i zrestartuj wszystkie przełączniki Edge, bo użytkownicy obwinili SD-Access.',
            feedback:
              'Katastrofalny błąd: powoduje rzeczywistą awarię całej lokalizacji i pozostawia uszkodzony ACL dla DNS nietknięty.'
          },
          'sda218-act-hosts-file': {
            label: 'Rozpowszechnij e-mailem ręczną instrukcję edycji pliku `C:\\Windows\\System32\\drivers\\etc\\hosts` dla każdego pracownika.',
            feedback:
              'Nieskalowalna prowizorka psująca SaaS, AD Kerberos i dynamiczny failover adresów IP.'
          }
        },
        preconditions: [
          'Potwierdź z zespołem serwerowym, czy przywracany jest `192.0.2.53`, czy `192.0.2.54` jest nowym autorytatywnym VIP-em DNS.',
          'Sprawdź, że w `DC-INFRA-LOCKDOWN` zezwolono zarówno na `UDP 53`, jak i `TCP 53` (duże odpowiedzi DNSSEC/AD).'
        ],
        riskWarning:
          'Korelacja nie oznacza przyczynowości: ZAWSZE obiektywnie testuj IP vs DNS, L3 vs L4 oraz liczniki fabricu przed wycofaniem dużej aktualizacji platformy.',
        preventionSummary:
          'Utrzymuj 60-sekundową listę kontrolną triażu L1–L7 (Ping IP -> Test TCP port -> Test DNS -> Check FW logs -> Check LISP/VXLAN/SGT), aby awarie spoza fabricu nigdy nie były przypisywane SD-Access.'
      }
    }
  );
})();
