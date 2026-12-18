// Complete UK / PL localization overlays for Batch 5C.1 Cisco ISE / NAC / 802.1X / TrustSec / MACsec Troubleshooting Simulator Scenarios 106-115.
// Preserves canonical CLI commands, simulated evidence outputs, protocol names, and Cisco IOS-XE / ISE terms in English.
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

  // 106. nac-sim-policy-set-miss
  reg(
    'nac-sim-policy-set-miss',
    {
      title: 'Помилкова умова входу в ISE Policy Set перекидає комутатори нової будівлі у фінальний Default Set',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 Policy Sets / Network Device Groups',
      stage1: {
        ticketSummary:
          'Десять щойно введених в експлуатацію комутаторів Catalyst 9300 у Будівлі 8 (`C9300-B8-SW01..10`) відхиляють кожен корпоративний ноутбук EAP-TLS і MAB-принтер із результатом `DenyAccess` (`Default` Policy Set), хоча Будівля 8 використовує ідентичну конфігурацію IBNS 2.0 і клієнтські сертифікати, як у Будівлі 7.',
        reportedTopology:
          'Пристрої Будівлі 8 -> `C9300-B8-SW01` (`10.20.8.11`, NDG `All Locations#Campus#Building8`, Device Type `All Device Types#Catalyst9300-Access`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Не змінюйте нижній `Default` Policy Set з `DenyAccess` на `PermitAccess` (це зламає безпечну відмову NAC за замовчуванням глобально).'
      },
      stage2Probes: {
        'nac106-probe-ise-livelogs': {
          label: 'Перевірити Cisco ISE RADIUS Live Logs (`Policy Set` і `Authorization Rule`) для Будівлі 8',
          analysis:
            'Високосигнальний доказ: автентифікація насправді **пройшла** (`Passed EAP-TLS`), але сесія проминула `Campus_Wired_8021X` і провалилася аж у нижній **`Default`** Policy Set (`DenyAccess`).'
        },
        'nac106-probe-policyset-cond': {
          label: 'Звірити умову входу Policy Set `Campus_Wired_8021X` з атрибутами NAD Будівлі 8',
          analysis:
            'Високосигнальне підтвердження: умова ISE `EQUALS` для Network Device Group (`All Device Types#Switch#Catalyst9K`) спрацьовує лише для точного шляху або дочірніх NDG під `#Switch#Catalyst9K`. Комутатори Будівлі 8 завели в сусідню групу `All Device Types#Catalyst9300-Access` поза `#Switch#Catalyst9K`, тому `Campus_Wired_8021X` повністю їх пропускає!'
        },
        'nac106-probe-c9300-dot1x': {
          label: 'Перевірити `show authentication sessions` і `policy-map` на `C9300-B8-SW01`',
          analysis:
            'Марна проба (+6 хв MTTR): конфігурація IBNS 2.0 комутатора коректно передала EAP-TLS на ISE; розбіжність сталася всередині вибору ISE Policy Set.'
        },
        'nac106-probe-ad-groups': {
          label: 'Перевірити членство компʼютерів/користувачів Будівлі 8 у групах AD',
          analysis:
            'Марна проба (+7 хв MTTR): правила Authorization Policy всередині `Campus_Wired_8021X`, що перевіряють групи AD, навіть не запускалися через промах умови входу в Policy Set.'
        }
      },
      stage3Hypotheses: {
        'nac106-hyp-1': {
          label: 'Комутатори Будівлі 8 додали в сусідню NDG `All Device Types#Catalyst9300-Access` замість `All Device Types#Switch#Catalyst9K`, через що вони не потрапляють у `Campus_Wired_8021X` і падають у `Default` (`DenyAccess`).',
          feedback:
            'Підтверджено доказами Етапу 2: Live Logs показують `Policy Set Matched: Default`, а поле `Device Type` у NAD Будівлі 8 розміщене поза `#Switch#Catalyst9K`.'
        },
        'nac106-hyp-2': {
          label: 'Робочі станції Будівлі 8 не мають дійсних сертифікатів Client Auth.',
          feedback:
            'Спростовано: Live Logs фіксують `Authentication Status: Passed (EAP-TLS)` перед потраплянням у `Default >> Default`.'
        },
        'nac106-hyp-3': {
          label: 'Реплікація ISE PAN-to-PSN не спрацювала для Будівлі 8.',
          feedback:
            'Спростовано: ISE PSN уже бачить новий запис NAD Будівлі 8 (`10.20.8.11`) — помилкове значення NDG збережене безпосередньо на самому обʼєкті NAD.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac106-act-safe': {
            label: 'Перемістити NAD Будівлі 8 (`C9300-B8-SW01..10`) у канонічну Network Device Group `All Device Types#Switch#Catalyst9K` (і узгодити умови Policy Set із ієрархією NDG / `Wired_802.1X` OR `Wired_MAB`), після чого переініціалізувати активні сесії Будівлі 8 через CoA/clear.',
            feedback:
              'Правильне детерміністичне рішення: вирівнює NAD Будівлі 8 за корпоративною таксономією NDG, тож `Campus_Wired_8021X` відпрацьовує коректно без послаблення захисної політики `Default`.'
          },
          'nac106-act-permit-default': {
            label: 'Змінити правило авторизації в нижньому `Default` Policy Set з `DenyAccess` на `PermitAccess`.',
            feedback:
              'Порушує обмеження та руйнує безпеку NAC: перетворює глобальне замикаюче правило заборони на відкритий дозвіл для будь-якого невідповідного пристрою чи некласифікованого NAS.'
          },
          'nac106-act-remove-ps-cond': {
            label: 'Видалити всі умови `DEVICE:Device Type` з `Campus_Wired_8021X`, щоб бездротові WLC і VPN-шлюзи також потрапляли в дротові політики.',
            feedback:
              'Спричиняє міждоменні колізії політик: RADIUS-трафік WLC і VPN може помилково отримати дротові комутаторні dACL/VLAN.'
          }
        },
        preconditions: [
          'Перевірте, чи `Catalyst9300-Access` була помилково створеною кореневою NDG (після міграції комутаторів Будівлі 8 видаліть/приберіть зайву NDG-помилку, щоб адміністратори не обирали її знову).',
          'Протестуйте спочатку на одному комутаторі Будівлі 8 (`C9300-B8-SW01`) і перевірте Live Logs перед масовим оновленням усіх 10 комутаторів через ISE REST API / CSV.'
        ],
        riskWarning:
          'Ніколи не видаляйте NDG, доки на неї посилається хоча б один NAD, і уникайте верхніх Policy Set із перехресними умовами `ANY`, що можуть перехопити Wireless/TACACS+ потоки.',
        preventionSummary:
          'Призначайте комутаторам Catalyst коректні групи мережевих пристроїв ISE (`Location` / `Device Type`) під час введення в експлуатацію, формулюйте детерміністичні умови входу в Policy Set і перевіряйте нові будівлі на пілотному порту.'
      }
    },
    {
      title: 'Błędny warunek wejścia ISE Policy Set kieruje przełączniki nowego budynku do domyślnego zestawu Default',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 Policy Sets / Network Device Groups',
      stage1: {
        ticketSummary:
          'Dziesięć nowo wdrożonych przełączników Catalyst 9300 w Budynku 8 (`C9300-B8-SW01..10`) zrzuca każdy korporacyjny laptop EAP-TLS i drukarkę MAB na wynik `DenyAccess` (`Default` Policy Set), mimo że Budynek 8 ma identyczną konfigurację IBNS 2.0 i certyfikaty klienckie jak Budynek 7.',
        reportedTopology:
          'Urządzenia Budynku 8 -> `C9300-B8-SW01` (`10.20.8.11`, NDG `All Locations#Campus#Building8`, Device Type `All Device Types#Catalyst9300-Access`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Nie zmieniaj dolnego `Default` Policy Set z `DenyAccess` na `PermitAccess` (zepsułoby to globalnie bezpieczną odmowę dostępu NAC).'
      },
      stage2Probes: {
        'nac106-probe-ise-livelogs': {
          label: 'Sprawdź Cisco ISE RADIUS Live Logs (`Policy Set` i `Authorization Rule`) dla Budynku 8',
          analysis:
            'Kluczowy dowód: uwierzytelnianie faktycznie **przeszło** (`Passed EAP-TLS`), jednak sesja ominęła `Campus_Wired_8021X` i wpadła aż do dolnego **`Default`** Policy Set (`DenyAccess`).'
        },
        'nac106-probe-policyset-cond': {
          label: 'Porównaj warunek wejścia Policy Set `Campus_Wired_8021X` z atrybutami NAD Budynku 8',
          analysis:
            'Kluczowe potwierdzenie: warunek ISE `EQUALS` dla Network Device Group (`All Device Types#Switch#Catalyst9K`) dopasowuje dokładną ścieżkę lub grupy podrzędne pod `#Switch#Catalyst9K`. Przełączniki Budynku 8 umieszczono w sąsiedniej NDG `All Device Types#Catalyst9300-Access` poza `#Switch#Catalyst9K`, przez co `Campus_Wired_8021X` całkowicie je pomija!'
        },
        'nac106-probe-c9300-dot1x': {
          label: 'Zweryfikuj `show authentication sessions` i `policy-map` na `C9300-B8-SW01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): konfiguracja IBNS 2.0 przełącznika poprawnie przekazała EAP-TLS do ISE; niezgodność wystąpiła wewnątrz wyboru ISE Policy Set.'
        },
        'nac106-probe-ad-groups': {
          label: 'Sprawdź członkostwo w grupach AD dla końcówek z Budynku 8',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): reguły autoryzacji w `Campus_Wired_8021X` sprawdzające grupy AD nigdy nawet nie wystartowały, bo sesja nie trafiła w warunek wejścia Policy Set.'
        }
      },
      stage3Hypotheses: {
        'nac106-hyp-1': {
          label: 'Przełączniki Budynku 8 przypisano do sąsiedniej NDG `All Device Types#Catalyst9300-Access` zamiast `All Device Types#Switch#Catalyst9K`, przez co omijają `Campus_Wired_8021X` i trafiają do `Default` (`DenyAccess`).',
          feedback:
            'Potwierdzone dowodami z Etapu 2: Live Logs wskazują `Policy Set Matched: Default`, a `Device Type` NAD Budynku 8 leży poza `#Switch#Catalyst9K`.'
        },
        'nac106-hyp-2': {
          label: 'Stacje robocze w Budynku 8 nie mają ważnych certyfikatów Client Auth.',
          feedback:
            'Obalone: Live Logs pokazują `Authentication Status: Passed (EAP-TLS)` przed trafieniem w `Default >> Default`.'
        },
        'nac106-hyp-3': {
          label: 'Replikacja ISE PAN-to-PSN zawiodła dla Budynku 8.',
          feedback:
            'Obalone: węzeł ISE PSN przetworzył nowy wpis NAD Budynku 8 (`10.20.8.11`) — błędna wartość NDG jest zapisana w samym obiekcie NAD.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac106-act-safe': {
            label: 'Przenieś urządzenia NAD Budynku 8 (`C9300-B8-SW01..10`) do kanonicznej grupy `All Device Types#Switch#Catalyst9K` (oraz ujednolić warunki Policy Set z hierarchią NDG / `Wired_802.1X` OR `Wired_MAB`), a następnie odśwież aktywne sesje w Budynku 8 przez CoA/clear.',
            feedback:
              'Poprawne rozwiązanie: dopasowuje urządzenia NAD Budynku 8 do firmowej taksonomii NDG, dzięki czemu `Campus_Wired_8021X` działa czysto bez osłabiania bezpiecznej reguły `Default`.'
          },
          'nac106-act-permit-default': {
            label: 'Zmień regułę autoryzacji w dolnym `Default` Policy Set z `DenyAccess` na `PermitAccess`.',
            feedback:
              'Narusza ograniczenie i niszczy bezpieczeństwo NAC: zamienia globalną regułę blokującą w otwarte zezwolenie dla każdego niedopasowanego lub nieautoryzowanego urządzenia.'
          },
          'nac106-act-remove-ps-cond': {
            label: 'Usuń wszystkie warunki `DEVICE:Device Type` z `Campus_Wired_8021X`, przez co kontrolery WLC i bramy VPN także będą trafiać do polityk przewodowych.',
            feedback:
              'Powoduje kolizje polityk międzydomenowych: ruch RADIUS z WLC i VPN może zostać błędnie skierowany do reguł dACL/VLAN przełączników przewodowych.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `Catalyst9300-Access` było błędnie utworzoną grupą nadrzędną NDG (po migracji przełączników Budynku 8 usuń zbędną grupę, aby kolejni administratorzy jej nie wybierali).',
          'Przetestuj zmianę najpierw na jednym przełączniku Budynku 8 (`C9300-B8-SW01`) i sprawdź Live Logs przed masową aktualizacją wszystkich 10 urządzeń przez ISE REST API / CSV.'
        ],
        riskWarning:
          'Nigdy nie usuwaj NDG, dopóki wskazuje na nią choćby jeden NAD, i unikaj nakładających się górnych Policy Set z warunkiem `ANY`, które mogłyby przechwycić ruch Wireless lub TACACS+.',
        preventionSummary:
          'Przypisuj przełącznikom Catalyst spójne grupy Network Device Groups w ISE (`Location` / `Device Type`) podczas uruchamiania, utrzymuj deterministyczne warunki wejścia Policy Set i testuj pilotażowe porty w `Monitor Mode`.'
      }
    }
  );

  // 107. nac-sim-rule-shadowing
  reg(
    'nac-sim-rule-shadowing',
    {
      title: 'Затінення правил ISE Authorization Policy: широке правило MAB перехоплює промислові ПЛК OT вище вузького правила OT',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ISE 3.4 Authorization Policy / OT NAC',
      stage1: {
        ticketSummary:
          'Під час аудиту мікросегментації OT на Заводі 3 інженери безпеки виявили, що ПЛК Siemens S7 (`10.33.40.0/24`) отримують широкий `Corp_IoT_General_dACL` (`Permit IP Any`) та `SGT 30 (IoT_Devices)` замість суворого `OT_PLC_Modbus_S7_Only` dACL і `SGT 80 (OT_Controllers)`.',
        reportedTopology:
          'ПЛК Siemens S7 -> `IE-3300-PLANT3` -> `ISE-PSN-01` (`Policy Set: Plant_OT_Wired`). Увімкнено і MAB, і Profiling.',
        initialConstraints:
          'Не порушуйте роботу наявних заводських камер і сканерів (не-ПЛК), які покладаються на `MAB-Default-IoT`, під час виправлення сегментації ПЛК.'
      },
      stage2Probes: {
        'nac107-probe-ise-authz-hit': {
          label: 'Перевірити ISE Live Logs (`Matched Authorization Rule` і групу Profiling) та порядок правил Policy Set',
          analysis:
            'Високосигнальний доказ: ISE Authorization Policy обчислюється **зверху вниз до першого збігу** (якщо не обрано `Multiple Matched Rules`). Оскільки `Rule #2 Broad_Wired_MAB_Permit` стоїть ВИЩЕ `Rule #5 OT_PLC_Strict_Isolation` і збігається з кожною сесією `Wired_MAB`, ПЛК Siemens зупиняються на Rule #2 і ніколи не доходять до Rule #5!'
        },
        'nac107-probe-endpoint-attrs': {
          label: 'Перевірити атрибути пристрою в Context Visibility для `28:63:36:11:4a:08`',
          analysis:
            'Високосигнальне підтвердження: пристрій уже має точний профіль `OT_PLCs` і статичну групу ідентичності, потрібну для Rule #5 — це доводить, що причиною хибних dACL/SGT є порядок правил (затінення), а не збій профайлінгу.'
        },
        'nac107-probe-ie3300-dacl': {
          label: 'Перевірити `show access-lists` та `show cts role-based sgt-map` на `IE-3300-PLANT3`',
          analysis:
            'Марна проба (+6 хв MTTR): комутатор сумлінно застосовує саме той Authorization Profile, який повернув ISE; затінення правил міститься всередині ISE Authorization Policy.'
        },
        'nac107-probe-mab-profiler': {
          label: 'Увімкнути зонди профайлінгу HTTP та SNMP на комутаторі Заводу 3',
          analysis:
            'Марна проба (+7 хв MTTR): профайлінг уже точно класифікував ПЛК ще до того, як Rule #2 затінило Rule #5.'
        }
      },
      stage3Hypotheses: {
        'nac107-hyp-1': {
          label: 'Затінення правил у порядку зверху вниз: `Rule #2 Broad_Wired_MAB_Permit` (`IF Wired_MAB`) перехоплює ПЛК вище `Rule #5 OT_PLC_Strict_Isolation`, повертаючи `Corp_IoT_General_dACL` замість `OT_PLC_Modbus_S7_Only`.',
          feedback:
            'Підтверджено доказами Етапу 2: Context Visibility доводить призначення `LogicalProfile == OT_PLCs`, тоді як Live Logs показують перехоплення запиту MAB правилом `Rule #2`.'
        },
        'nac107-hyp-2': {
          label: 'ПЛК Siemens S7 не пройшли профайлінг ISE і залишилися в групі `Unknown`.',
          feedback:
            'Спростовано: і Live Logs, і Context Visibility показують `Endpoint Profile: Siemens-PLC` та `LogicalProfile: OT_PLCs`.'
        },
        'nac107-hyp-3': {
          label: 'Комутатори IE-3300 не підтримують TrustSec SGT і відкотилися на SGT 30.',
          feedback:
            'Спростовано: сам ISE явно надіслав `SGT 30` і `Corp_IoT_General_dACL` з правила `Rule #2`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac107-act-safe': {
            label: 'Перемістити `OT_PLC_Strict_Isolation` ВИЩЕ `Broad_Wired_MAB_Permit` (суворо за порядком **Найвужче -> Найширше**), звузити `Broad_Wired_MAB_Permit` явними винятками/групами (`EndPoints:LogicalProfile NOT_EQUALS OT_PLCs`), перевірити, що `OT_PLC_Modbus_S7_Only` дозволяє потрібні потоки SCADA/Historian, і запустити CoA Reauth на портах ПЛК під час технологічного вікна OT.',
            feedback:
              'Правильне детерміністичне рішення: назавжди усуває затінення правил і зберігає загальний MAB-доступ для камер і сканерів.'
          },
          'nac107-act-delete-broad': {
            label: 'Негайно видалити `Broad_Wired_MAB_Permit` без аудиту всіх IoT-пристроїв Заводу 3.',
            feedback:
              'Порушує обмеження та викликає збій: відключає всі заводські камери та сканери штрихкодів (не-ПЛК) через `DenyAccess`.'
          },
          'nac107-act-multi-match': {
            label: 'Наосліп перемкнути режим оцінки ISE Authorization Policy з `First Match` на `Multiple Matched Rules`.',
            feedback:
              'Створює непередбачувані конфлікти dACL/VLAN: обʼєднання `Corp_IoT_General_dACL` (`Permit IP Any`) з `OT_PLC_Modbus_S7_Only` може або зламати компіляцію синтаксису, або мовчки залишити `Permit IP Any`!'
          }
        },
        preconditions: [
          'Перевірте, що dACL `OT_PLC_Modbus_S7_Only` явно дозволяє потрібні заводські порти SCADA (`TCP 102` S7comm, `TCP 502` Modbus, NTP, інженерну станцію) перед підняттям правила над `Broad_Wired_MAB_Permit`.',
          'Погодьте CoA Reauth на активних виробничих портах ПЛК з операторами OT (використовуйте `CoA Reauth`, НІКОЛИ `Port Bounce`, на промислових контурах керування).'
        ],
        riskWarning:
          'Ніколи не редагуйте бойові правила авторизації OT ПЛК без перевірки лічильників/портів dACL `OT_PLC_Modbus_S7_Only` у Monitor Mode — надто жорсткий dACL миттєво обірве телеметрію PLC-to-HMI після CoA.',
        preventionSummary:
          'Розташовуйте правила ISE Authorization Policy суворо від найвужчих (`Identity Group` / `Certificate` / `OT-PLC Profile`) до найширших (`MAB-Fallback`), ніколи не ставлячи загальні правила дозволу вище ізоляції OT.'
      }
    },
    {
      title: 'Przesłanianie reguł ISE Authorization Policy: szeroka reguła MAB przechwytuje przemysłowe PLC OT przed wąską regułą OT',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ISE 3.4 Authorization Policy / OT NAC',
      stage1: {
        ticketSummary:
          'Podczas audytu mikrosegmentacji OT w Zakładzie 3 inżynierowie bezpieczeństwa odkryli, że sterowniki Siemens S7 PLC (`10.33.40.0/24`) otrzymują szeroki `Corp_IoT_General_dACL` (`Permit IP Any`) i `SGT 30 (IoT_Devices)` zamiast restrykcyjnego dACL `OT_PLC_Modbus_S7_Only` i `SGT 80 (OT_Controllers)`.',
        reportedTopology:
          'Sterowniki Siemens S7 PLC -> `IE-3300-PLANT3` -> `ISE-PSN-01` (`Policy Set: Plant_OT_Wired`). Zarówno MAB, jak i Profiling są aktywne.',
        initialConstraints:
          'Podczas naprawy segmentacji PLC nie przerwij łączności działającym kamerom i skanerom zakładowym (niebędącym PLC), które polegają na `MAB-Default-IoT`.'
      },
      stage2Probes: {
        'nac107-probe-ise-authz-hit': {
          label: 'Sprawdź ISE Live Logs (`Matched Authorization Rule` i grupę Profiling) oraz kolejność reguł Policy Set',
          analysis:
            'Kluczowy dowód: Cisco ISE Authorization Policy ewaluuje reguły **z góry na dół do pierwszego dopasowania** (o ile nie włączono `Multiple Matched Rules`). Ponieważ `Rule #2 Broad_Wired_MAB_Permit` leży POWYŻEJ `Rule #5 OT_PLC_Strict_Isolation` i łapie każdą sesję `Wired_MAB`, sterowniki Siemens zatrzymują się na Rule #2 i nigdy nie docierają do Rule #5!'
        },
        'nac107-probe-endpoint-attrs': {
          label: 'Zweryfikuj atrybuty punktu końcowego w Context Visibility dla `28:63:36:11:4a:08`',
          analysis:
            'Kluczowe potwierdzenie: urządzenie ma już dokładny profil `OT_PLCs` oraz statyczną grupę tożsamości wymaganą przez Rule #5 — to dowodzi, że przyczyną błędnego dACL/SGT jest kolejność reguł (przesłanianie), a nie awaria profilowania.'
        },
        'nac107-probe-ie3300-dacl': {
          label: 'Sprawdź `show access-lists` i `show cts role-based sgt-map` na `IE-3300-PLANT3`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): przełącznik wiernie egzekwuje ten profil autoryzacji, który zwrócił ISE; przesłanianie reguł występuje wewnątrz ISE Authorization Policy.'
        },
        'nac107-probe-mab-profiler': {
          label: 'Włącz sondy profilowania HTTP i SNMP na przełączniku w Zakładzie 3',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): profilowanie już wcześniej trafnie sklasyfikowało PLC, zanim Rule #2 przesłoniła Rule #5.'
        }
      },
      stage3Hypotheses: {
        'nac107-hyp-1': {
          label: 'Przesłanianie reguł z góry na dół: `Rule #2 Broad_Wired_MAB_Permit` (`IF Wired_MAB`) przechwytuje sterowniki PLC powyżej `Rule #5 OT_PLC_Strict_Isolation`, zwracając `Corp_IoT_General_dACL` zamiast `OT_PLC_Modbus_S7_Only`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: Context Visibility dowodzi przypisania `LogicalProfile == OT_PLCs`, podczas gdy Live Logs pokazują przechwycenie żądania MAB przez `Rule #2`.'
        },
        'nac107-hyp-2': {
          label: 'Sterowniki Siemens S7 PLC nie przeszły profilowania ISE i pozostały w `Unknown`.',
          feedback:
            'Obalone: zarówno Live Logs, jak i Context Visibility pokazują `Endpoint Profile: Siemens-PLC` oraz `LogicalProfile: OT_PLCs`.'
        },
        'nac107-hyp-3': {
          label: 'Przełączniki IE-3300 nie obsługują TrustSec SGT i spadły do SGT 30.',
          feedback:
            'Obalone: sam ISE jawnie wysłał `SGT 30` i `Corp_IoT_General_dACL` z `Rule #2`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac107-act-safe': {
            label: 'Przenieś `OT_PLC_Strict_Isolation` POWYŻEJ `Broad_Wired_MAB_Permit` (ściśle według zasady **Najbardziej szczegółowa -> Najszersza**), zawęź `Broad_Wired_MAB_Permit` jawnymi wykluczeniami/grupami (`EndPoints:LogicalProfile NOT_EQUALS OT_PLCs`), potwierdź, że `OT_PLC_Modbus_S7_Only` przepuszcza wymagany ruch SCADA/Historian, i wywołaj CoA Reauth na portach PLC w oknie utrzymaniowym OT.',
            feedback:
              'Poprawne rozwiązanie: trwale eliminuje przesłanianie reguł, zachowując ogólny dostęp MAB dla kamer i skanerów.'
          },
          'nac107-act-delete-broad': {
            label: 'Usuń natychmiast `Broad_Wired_MAB_Permit` bez audytu urządzeń IoT w Zakładzie 3.',
            feedback:
              'Narusza ograniczenie i powoduje awarię: odcina od sieci wszystkie kamery i skanery kodów kreskowych (nie-PLC) na rzecz `DenyAccess`.'
          },
          'nac107-act-multi-match': {
            label: 'Przełącz na ślepo tryb ewaluacji ISE Authorization Policy z `First Match` na `Multiple Matched Rules`.',
            feedback:
              'Tworzy nieprzewidywalne konflikty dACL/VLAN: łączenie `Corp_IoT_General_dACL` (`Permit IP Any`) z `OT_PLC_Modbus_S7_Only` może zepsuć kompilację składni albo po cichu zachować `Permit IP Any`!'
          }
        },
        preconditions: [
          'Zweryfikuj, czy dACL `OT_PLC_Modbus_S7_Only` jawnie przepuszcza wymagane porty SCADA (`TCP 102` S7comm, `TCP 502` Modbus, NTP, stację inżynierską) przed przesunięciem reguły nad `Broad_Wired_MAB_Permit`.',
          'Uzgodnij CoA Reauth na produkcyjnych portach PLC z zespołem OT (stosuj `CoA Reauth`, NIGDY `Port Bounce`, na aktywnych pętlach sterowania przemysłowego).'
        ],
        riskWarning:
          'Nigdy nie edytuj produkcyjnych reguł autoryzacji OT PLC bez weryfikacji trafień i portów dACL `OT_PLC_Modbus_S7_Only` w trybie Monitor Mode — zbyt restrykcyjny dACL natychmiast zerwie telemetrię PLC-do-HMI po wykonaniu CoA.',
        preventionSummary:
          'Układaj reguły ISE Authorization Policy ściśle od najbardziej szczegółowych (`Identity Group` / `Certificate` / `OT-PLC Profile`) do najszerszych (`MAB-Fallback`), nigdy nie umieszczając szerokich reguł zezwalających nad izolacją OT.'
      }
    }
  );

  // 108. nac-sim-dacl-syntax-miss
  reg(
    'nac-sim-dacl-syntax-miss',
    {
      title: 'Некоректний синтаксис Downloadable ACL (`dACL`) у Cisco ISE спричиняє збій авторизації та блокування порту на Catalyst 9300',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 dACL',
      stage1: {
        ticketSummary:
          'Після редагування інженером списку `Contractor_Wired_dACL` у Cisco ISE для блокування внутрішніх HR-серверів кожен ноутбук підрядника, що автентифікується через `EAP-TLS`, миттєво втрачає доступ до мережі (`Status: Unauthorized`) одразу після запису ISE `Authentication Passed`.',
        reportedTopology:
          'Ноутбуки підрядників -> `C9300-FL1-SW02` (`10.20.1.12`) -> `ISE-PSN-01` (`Authorization Profile: Contractor_AuthZ` -> `dACL: Contractor_Wired_dACL`).',
        initialConstraints:
          'Не замінюйте доступ підрядників на відкритий `Permit IP Any` без блокування HR-серверів і не зачіпайте правила `EAP-TLS` штатних працівників.'
      },
      stage2Probes: {
        'nac108-probe-c9300-epm': {
          label: 'Перевірити деталі `show authentication sessions` та помилки системного журналу комутатора `%EPM` / `%AUTHMGR`',
          analysis:
            'Високосигнальний доказ: ISE повернув `Access-Accept` із атрибутом `ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-Contractor_Wired_dACL-67f2a101`, і комутатор завантажив його через RADIUS — але підсистема IOS-XE EPM (`Embedded Policy Manager`) відхилила 2-й рядок через помилковий синтаксис ACL (`%EPM-4-POLICY_DOWNLOAD_FAILED`), спричинивши `Authz Failed` і блокування порту!'
        },
        'nac108-probe-ise-dacl': {
          label: 'Перевірити вміст `Contractor_Wired_dACL`, кнопку `Check Syntax` в ISE та завантажений ACL на комутаторі',
          analysis:
            'Високосигнальне підтвердження: під час редагування порушено два базові правила Cisco IOS-XE **dACL**: (1) IOS-XE ACL вимагає **wildcard-маску** (`0.0.0.255`), а не маску підмережі `255.255.255.0`, і (2) оскільки dACL застосовується динамічно до окремого хоста на порту, **джерело ЗАВЖДИ має бути `any`** (`deny ip any 10.60.20.0 0.0.0.255`), а не явна підмережа джерела!'
        },
        'nac108-probe-ise-livelogs': {
          label: 'Перевірити ISE Live Logs для ноутбуків підрядників',
          analysis:
            'Марна проба (+6 хв MTTR): ISE Live Logs виглядають «зеленими» (`Access-Accept`), оскільки ISE лише передає імʼя dACL, і тільки комутатор NAD виявляє помилку синтаксису IOS-XE EPM під час завантаження та компіляції.'
        },
        'nac108-probe-radius-coa': {
          label: 'Перевірити `aaa server radius dynamic-author` на `C9300-FL1-SW02`',
          analysis:
            'Марна проба (+7 хв MTTR): ця відмова виникає на етапі первинної авторизації (`%EPM-4-POLICY_DOWNLOAD_FAILED`), а не під час CoA.'
        }
      },
      stage3Hypotheses: {
        'nac108-hyp-1': {
          label: '`Contractor_Wired_dACL` містить некоректний синтаксис IOS-XE dACL (маску підмережі `255.255.255.0` замість wildcard `0.0.0.255` та явну підмережу джерела замість `any`), що викликає `%EPM-4-POLICY_DOWNLOAD_FAILED` на Catalyst 9300.',
          feedback:
            'Підтверджено доказами Етапу 2: syslog комутатора повідомляє `%EPM-4-POLICY_DOWNLOAD_FAILED`, а перевірка dACL в ISE виявляє `255.255.255.0` та джерело відмінне від `any`.'
        },
        'nac108-hyp-2': {
          label: 'На `C9300-FL1-SW02` вимкнено `ip device tracking`, що унеможливлює роботу будь-яких dACL.',
          feedback:
            'Спростовано: dACL для штатних співробітників працюють на цьому ж комутаторі, а syslog прямо вказав на помилку синтаксису в рядку 2 `Contractor_Wired_dACL`.'
        },
        'nac108-hyp-3': {
          label: 'Таблиця UADP ACL TCAM комутатора заповнена на 100%.',
          feedback:
            'Спростовано: системний журнал чітко фіксує `syntax error: invalid wildcard mask / direction`, а не вичерпання TCAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac108-act-safe': {
            label: 'Переписати `Contractor_Wired_dACL` із коректним синтаксисом IOS-XE dACL (обовʼязкове джерело `any`, wildcard-маски `0.0.0.255`, валідні імена портів), запустити **Check Syntax** в ISE GUI перед збереженням, переконатися, що на комутаторі ввімкнено `ip device tracking` / `device-tracking` для чистої привʼязки dACL, і виконати `clear authentication sessions` на уражених портах підрядників.',
            feedback:
              'Правильне детерміністичне рішення: успішно проходить перевірку синтаксису ISE та компіляцію EPM на Catalyst 9300 із дотриманням ізоляції HR-серверів.'
          },
          'nac108-act-permit-any': {
            label: 'Замінити `Contractor_Wired_dACL` на постійний `permit ip any any`.',
            feedback:
              'Порушує обмеження: надає підрядникам необмежений доступ до внутрішніх серверів HR.'
          },
          'nac108-act-local-acl': {
            label: 'Перевести Authorization Profile підрядників на локальний ACL комутатора (`Filter-Id`), якого не існує в конфігурації всіх комутаторів.',
            feedback:
              'Спричиняє аналогічну або гіршу відмову: `Filter-Id` вимагає ручного попереднього створення іменованого ACL на кожному комутаторі парку; відсутній локальний ACL також блокує авторизацію.'
          }
        },
        preconditions: [
          'Завжди перевіряйте змінені dACL кнопкою `Check Syntax` в ISE GUI ТА на одному пілотному порту в Monitor Mode (`show access-lists`) перед масовим викатом.',
          'Переконайтеся, що політика `device-tracking attach-policy IPDT_POLICY` (IOS-XE 17.x) активна на портах/VLAN доступу для надійної підстановки IP хоста замість `any`.'
        ],
        riskWarning:
          'ISE Live Logs показують `Passed / Access-Accept` навіть тоді, коли комутатор не зміг розпарсити dACL у EPM — після будь-якої правки dACL завжди перевіряйте `show authentication sessions interface ... details` і логи `%EPM`.',
        preventionSummary:
          'Завжди перевіряйте кожен ISE Downloadable ACL через парсер `Check Syntax` у ISE GUI (тільки wildcard-маски та джерело `any`) на пілотному порту в Monitor Mode перед застосуванням до продукційних профілів.'
      }
    },
    {
      title: 'Błędna składnia Downloadable ACL (`dACL`) w Cisco ISE powoduje błąd autoryzacji i blokadę portu na Catalyst 9300',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 dACL',
      stage1: {
        ticketSummary:
          'Po edycji listy `Contractor_Wired_dACL` w Cisco ISE w celu zablokowania wewnętrznych serwerów HR każdy laptop kontrahenta uwierzytelniający się przez `EAP-TLS` natychmiast traci dostęp do sieci (`Status: Unauthorized`) tuż po zalogowaniu przez ISE `Authentication Passed`.',
        reportedTopology:
          'Laptopy kontrahentów -> `C9300-FL1-SW02` (`10.20.1.12`) -> `ISE-PSN-01` (`Authorization Profile: Contractor_AuthZ` -> `dACL: Contractor_Wired_dACL`).',
        initialConstraints:
          'Nie zmieniaj dostępu kontrahentów na otwarte `Permit IP Any` bez blokowania serwerów HR i zachowaj istniejące reguły `EAP-TLS` dla pracowników.'
      },
      stage2Probes: {
        'nac108-probe-c9300-epm': {
          label: 'Sprawdź szczegóły `show authentication sessions` oraz komunikaty sysloga przełącznika `%EPM` / `%AUTHMGR`',
          analysis:
            'Kluczowy dowód: ISE wysłał `Access-Accept` z `ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-Contractor_Wired_dACL-67f2a101` i przełącznik pobrał listę przez RADIUS, lecz moduł IOS-XE EPM (`Embedded Policy Manager`) odrzucił wiersz 2 z powodu błędnej składni IOS-XE ACL (`%EPM-4-POLICY_DOWNLOAD_FAILED`), wywołując `Authz Failed` i zablokowanie portu!'
        },
        'nac108-probe-ise-dacl': {
          label: 'Zweryfikuj zawartość `Contractor_Wired_dACL`, wynik `Check Syntax` w ISE oraz pobrany ACL na przełączniku',
          analysis:
            'Kluczowe potwierdzenie: podczas edycji złamano dwie podstawowe zasady Cisco IOS-XE **dACL**: (1) IOS-XE ACL wymaga **maski wildcard** (`0.0.0.255`), a nie maski podsieci `255.255.255.0`, oraz (2) ponieważ dACL jest nakładany dynamicznie per host na porcie, **źródłem ZAWSZE musi być `any`** (`deny ip any 10.60.20.0 0.0.0.255`), nigdy jawna podsieć źródłowa!'
        },
        'nac108-probe-ise-livelogs': {
          label: 'Sprawdź ISE Live Logs dla laptopów kontrahentów',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE Live Logs wyglądają „zielono” (`Access-Accept`), bo ISE wysyła tylko nazwę dACL, a dopiero przełącznik NAD wykrywa błąd składni IOS-XE EPM w trakcie pobierania i kompilacji.'
        },
        'nac108-probe-radius-coa': {
          label: 'Zweryfikuj `aaa server radius dynamic-author` na `C9300-FL1-SW02`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): awaria zachodzi podczas początkowej autoryzacji (`%EPM-4-POLICY_DOWNLOAD_FAILED`), a nie w trakcie CoA.'
        }
      },
      stage3Hypotheses: {
        'nac108-hyp-1': {
          label: '`Contractor_Wired_dACL` zawiera niepoprawną składnię IOS-XE dACL (maskę podsieci `255.255.255.0` zamiast wildcard `0.0.0.255` oraz jawną podsieć źródłową zamiast `any`), co wywołuje `%EPM-4-POLICY_DOWNLOAD_FAILED` na Catalyst 9300.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: syslog przełącznika zgłasza `%EPM-4-POLICY_DOWNLOAD_FAILED`, a inspekcja dACL w ISE wykazuje `255.255.255.0` i źródło inne niż `any`.'
        },
        'nac108-hyp-2': {
          label: 'Na `C9300-FL1-SW02` wyłączono `ip device tracking`, co blokuje działanie wszystkich dACL.',
          feedback:
            'Obalone: listy dACL pracowników działają na tym samym przełączniku, a syslog wskazał konkretnie błąd składni w wierszu 2 `Contractor_Wired_dACL`.'
        },
        'nac108-hyp-3': {
          label: 'Pamięć UADP ACL TCAM przełącznika jest w 100% wyczerpana.',
          feedback:
            'Obalone: syslog wyraźnie podaje `syntax error: invalid wildcard mask / direction`, a nie błąd alokacji TCAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac108-act-safe': {
            label: 'Popraw `Contractor_Wired_dACL` zgodnie z prawidłową składnią IOS-XE dACL (obowiązkowe źródło `any`, maski wildcard `0.0.0.255`, poprawne słowa kluczowe portów), uruchom **Check Syntax** w ISE GUI przed zapisaniem, upewnij się, że `ip device tracking` / `device-tracking` działa na przełączniku, i wykonaj `clear authentication sessions` na dotkniętych portach kontrahentów.',
            feedback:
              'Poprawne rozwiązanie: przechodzi walidację składni ISE oraz kompilację EPM na Catalyst 9300 przy zachowaniu pełnej izolacji serwerów HR.'
          },
          'nac108-act-permit-any': {
            label: 'Zastąp na stałe `Contractor_Wired_dACL` regułą `permit ip any any`.',
            feedback:
              'Narusza ograniczenie: przyznaje kontrahentom pełny nieograniczony dostęp do wewnętrznych serwerów HR.'
          },
          'nac108-act-local-acl': {
            label: 'Przełącz profil autoryzacji kontrahentów na nieistniejącą lokalną nazwę ACL na przełączniku (`Filter-Id`) bez wcześniejszego wdrożenia jej na wszystkich urządzeniach.',
            feedback:
              'Powoduje taki sam lub gorszy błąd: `Filter-Id` wymaga wcześniejszego utworzenia nazwanej listy ACL na każdym przełączniku w flocie; brak lokalnej ACL również zrywa autoryzację.'
          }
        },
        preconditions: [
          'Zawsze sprawdzaj zmodyfikowane dACL przez `Check Syntax` w ISE GUI ORAZ na jednym porcie testowym Monitor Mode (`show access-lists`) przed wdrożeniem produkcyjnym.',
          'Upewnij się, że `device-tracking attach-policy IPDT_POLICY` (IOS-XE 17.x) jest aktywna na portach/VLAN-ach dostępowych, aby dynamiczne podstawianie źródła ACE (`any` -> IP hosta) działało niezawodnie.'
        ],
        riskWarning:
          'ISE Live Logs raportują `Passed / Access-Accept` nawet wtedy, gdy dACL nie przejdzie parsowania EPM na przełączniku — po każdej zmianie dACL sprawdzaj `show authentication sessions interface ... details` oraz logi `%EPM`.',
        preventionSummary:
          'Weryfikuj każdy Downloadable ACL przez walidator `Check Syntax` w ISE GUI (wyłącznie maski wildcard i źródło `any`) na porcie pilotażowym w Monitor Mode przed przypięciem do profili produkcyjnych.'
      }
    }
  );

  // 109. nac-sim-dyn-vlan-missing
  reg(
    'nac-sim-dyn-vlan-missing',
    {
      title: 'Відсутність динамічного VLAN із ISE Access-Accept у локальній базі VLAN Catalyst та на аплінк-транку ізолює автентифікованих клієнтів',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Dynamic VLAN',
      stage1: {
        ticketSummary:
          'Новий інженерний тестовий VLAN (`VLAN 140 - Lab_Test`) створили на комутаторі ядра/розподілу `C9500-DIST` і призначили як динамічний VLAN у профілі авторизації ISE `Eng_Lab_AuthZ`. Ноутбуки на комутаторі доступу `C9300-LAB-SW01` успішно отримують `Access-Accept` в ISE Live Logs, але не можуть отримати IP через DHCP (`169.254.x.x`) і показують `Authz Failed` або нульову L2-звʼязність.',
        reportedTopology:
          'Лабораторні ноутбуки -> `C9300-LAB-SW01` (`Gi1/0/10`) -> Trunk `Po1` -> `C9500-DIST` (`SVI Vlan140: 10.20.140.1/24`, DHCP Relay).',
        initialConstraints:
          'Не прописуйте статично `switchport access vlan 140` на всіх портах (порти повинні динамічно призначати Corp VLAN 110 або Lab VLAN 140 залежно від ідентичності користувача).'
      },
      stage2Probes: {
        'nac109-probe-vlan-trunk': {
          label: 'Перевірити `show vlan id 140`, `show interfaces Po1 trunk` і деталі сесії на порту `C9300-LAB-SW01`',
          analysis:
            'Високосигнальний доказ: атрибут RADIUS `Tunnel-Private-Group-ID = 140` лише **вказує** комутатору, у який наявний локальний VLAN перемкнути порт — IOS-XE НЕ створює VLAN динамічно за RADIUS! Оскільки `vlan 140` відсутній на `C9300-LAB-SW01` (а також не дозволений на транку `Po1`), авторизація впала!'
        },
        'nac109-probe-ise-result': {
          label: 'Перевірити атрибути RADIUS `Tunnel-*`, які повертає профіль ISE `Eng_Lab_AuthZ`',
          analysis:
            'Високосигнальне підтвердження: ISE чисто повертає стандартні атрибути VLAN RFC 2868/3580 (`Tunnel-Private-Group-ID = "140"`). Зауважте, що навіть після створення `vlan 140` на `C9300-LAB-SW01` DHCP усе одно не працюватиме, доки `140` не буде дозволено на транку `Po1` до `C9500-DIST`!'
        },
        'nac109-probe-dhcp-helper': {
          label: 'Перевірити `ip helper-address` на `interface Vlan140` комутатора `C9500-DIST`',
          analysis:
            'Марна проба (+6 хв MTTR): порт комутатора доступу навіть не зміг увійти у VLAN 140 (`VLAN id 140 not found locally`), щоб відправити DHCP Discover.'
        },
        'nac109-probe-dacl': {
          label: 'Провести аудит ISE Downloadable ACL у профілі `Eng_Lab_AuthZ`',
          analysis:
            'Марна проба (+7 хв MTTR): помилки dACL немає; причина в тому, що на `C9300-LAB-SW01` відсутні локальний VLAN 140 і дозвіл на транку.'
        }
      },
      stage3Hypotheses: {
        'nac109-hyp-1': {
          label: '`VLAN 140` забули додати до локальної бази VLAN на `C9300-LAB-SW01` та до списку `allowed vlan` аплінк-транку `Po1`, через що IOS-XE відхиляє динамічне призначення `Tunnel-Private-Group-ID = 140` від ISE.',
          feedback:
            'Підтверджено доказами Етапу 2: `show vlan id 140` повідомляє про відсутність VLAN, `Po1` не пропускає 140, а ISE вже передає валідні атрибути RFC 3580 (`13 / 6 / "140"`).'
        },
        'nac109-hyp-2': {
          label: 'ISE повинен надсилати назву VLAN (`Lab_Test`) замість числового ID `140` для Catalyst 9300.',
          feedback:
            'Спростовано: IOS-XE штатно приймає числові VLAN ID (`140`) (і навпаки відхилить назву VLAN у разі найменшої розбіжності регістру/пробілів із локальною базою `vlan`).'
        },
        'nac109-hyp-3': {
          label: 'Суплікант Windows 11 блокує динамічне перемикання VLAN через 802.1X.',
          feedback:
            'Спростовано: динамічне призначення VLAN є повністю прозорим для супліканта на порту доступу (порт залишається нетегованим access).'
        }
      },
      stage4Remediation: {
        actions: {
          'nac109-act-safe': {
            label: 'Створити `vlan 140` (`name Lab_Test`) у базі VLAN на `C9300-LAB-SW01` (і через стандартний шаблон Ansible/VTP-off на всіх лабораторних комутаторах доступу), додати `140` командою `switchport trunk allowed vlan add 140` на `Po1` з обох боків (`C9300-LAB-SW01` і `C9500-DIST`) та очистити завислі сесії автентифікації.',
            feedback:
              'Правильне детерміністичне рішення: виконує локальні передумови IOS-XE та відновлює наскрізний L2-транзит до SVI/DHCP на `C9500-DIST` без статичної привʼязки портів.'
          },
          'nac109-act-static-vlan': {
            label: 'Жорстко прописати `switchport access vlan 140` і прибрати 802.1X на `Gi1/0/1-48`.',
            feedback:
              'Порушує обмеження: вимикає перемикання VLAN за ідентичністю 802.1X між корпоративними та лабораторними користувачами.'
          },
          'nac109-act-vtp-client': {
            label: 'Увімкнути застарілий режим VTP Client/Server на продукційних комутаторах Catalyst без аудиту номерів ревізії VTP.',
            feedback:
              'Критичний ризик блекауту: підключення неперевіреного VTP Server із вищим номером ревізії може миттєво стерти бази VLAN усього кампусу.'
          }
        },
        preconditions: [
          'Переконайтеся, що `vlan 140` існує та активний (`active`) на `C9500-DIST` і дозволений з ОБОХ боків `Port-channel1` (`switchport trunk allowed vlan add 140`, НІКОЛИ не перезаписуючи чинний список дозволених VLAN!).',
          'Перевірте, що Rapid-PVST+ root bridge і DHCP snooping (`ip dhcp snooping vlan 110,120,130,140`) охоплюють VLAN 140.'
        ],
        riskWarning:
          'Завжди використовуйте `switchport trunk allowed vlan add 140` — пропуск ключового слова `add` замінює весь список дозволених VLAN на транку і миттєво обриває всі робочі кампусні VLAN на `Po1`!',
        preventionSummary:
          'Синхронізуйте локальні бази VLAN і списки `switchport trunk allowed vlan` через Ansible/Catalyst Center перед призначенням динамічних `Tunnel-Private-Group-ID` у профілях ISE Authorization.'
      }
    },
    {
      title: 'Brak dynamicznego VLAN z ISE Access-Accept w lokalnej bazie VLAN Catalyst i na trunku odcina uwierzytelnione końcówki',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Dynamic VLAN',
      stage1: {
        ticketSummary:
          'Nowy inżynieryjny VLAN testowy (`VLAN 140 - Lab_Test`) utworzono na rdzeniu dystrybucyjnym `C9500-DIST` i ustawiono jako dynamiczny VLAN w profilu autoryzacji ISE `Eng_Lab_AuthZ`. Laptopy na przełączniku dostępowym `C9300-LAB-SW01` dostają poprawne `Access-Accept` w ISE Live Logs, lecz nie pobierają IP przez DHCP (`169.254.x.x`) i zgłaszają `Authz Failed` lub brak łączności L2.',
        reportedTopology:
          'Laptopy Lab -> `C9300-LAB-SW01` (`Gi1/0/10`) -> Trunk `Po1` -> `C9500-DIST` (`SVI Vlan140: 10.20.140.1/24`, DHCP Relay).',
        initialConstraints:
          'Nie ustawiaj statycznie `switchport access vlan 140` na wszystkich portach (porty muszą dynamicznie przypisywać Corp VLAN 110 albo Lab VLAN 140 zależnie od tożsamości użytkownika).'
      },
      stage2Probes: {
        'nac109-probe-vlan-trunk': {
          label: 'Sprawdź `show vlan id 140`, `show interfaces Po1 trunk` i szczegóły sesji na `C9300-LAB-SW01`',
          analysis:
            'Kluczowy dowód: atrybut RADIUS `Tunnel-Private-Group-ID = 140` jedynie **wskazuje** przełącznikowi, do którego istniejącego lokalnego VLAN-u przypisać port — IOS-XE NIE tworzy VLAN-ów dynamicznie z RADIUS! Ponieważ `vlan 140` nie istniał na `C9300-LAB-SW01` (i był pominięty na trunku `Po1`), autoryzacja się nie powiodła!'
        },
        'nac109-probe-ise-result': {
          label: 'Zweryfikuj atrybuty RADIUS `Tunnel-*` zwracane przez profil ISE `Eng_Lab_AuthZ`',
          analysis:
            'Kluczowe potwierdzenie: ISE zwraca standardowe atrybuty VLAN RFC 2868/3580 bez błędów (`Tunnel-Private-Group-ID = "140"`). Pamiętaj, że nawet po utworzeniu `vlan 140` na `C9300-LAB-SW01` DHCP nadal nie zadziała, jeśli `140` nie zostanie dopuszczony na trunku `Po1` do `C9500-DIST`!'
        },
        'nac109-probe-dhcp-helper': {
          label: 'Sprawdź `ip helper-address` na `interface Vlan140` przełącznika `C9500-DIST`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): port przełącznika dostępowego nie mógł nawet wejść do VLAN 140 (`VLAN id 140 not found locally`), aby wysłać DHCP Discover.'
        },
        'nac109-probe-dacl': {
          label: 'Przeprowadź audyt ISE Downloadable ACL na profilu `Eng_Lab_AuthZ`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): nie ma błędu dACL; problemem jest brak lokalnego VLAN 140 oraz przycięcie trunku na `C9300-LAB-SW01`.'
        }
      },
      stage3Hypotheses: {
        'nac109-hyp-1': {
          label: '`VLAN 140` pominięto w lokalnej bazie VLAN przełącznika `C9300-LAB-SW01` i na liście `allowed vlan` trunku `Po1`, więc IOS-XE odrzuca dynamiczne przypisanie `Tunnel-Private-Group-ID = 140` z ISE.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `show vlan id 140` zwraca brak VLAN-u, `Po1` wyklucza 140, a ISE już wysyła poprawne atrybuty RFC 3580 (`13 / 6 / "140"`).'
        },
        'nac109-hyp-2': {
          label: 'ISE musi wysyłać nazwę VLAN (`Lab_Test`) zamiast numerycznego ID `140` dla Catalyst 9300.',
          feedback:
            'Obalone: IOS-XE akceptuje numeryczne VLAN ID (`140`) natywnie (a wręcz odrzuca nazwy VLAN przy dowolnej literówce wielkości liter/spacji względem lokalnej bazy `vlan`).'
        },
        'nac109-hyp-3': {
          label: 'Suplikant Windows 11 blokuje dynamiczne przełączanie VLAN przez 802.1X.',
          feedback:
            'Obalone: dynamiczne przypisanie VLAN jest całkowicie przezroczyste dla suplikanta na porcie dostępowym (port pozostaje nietagowanym portem access).'
        }
      },
      stage4Remediation: {
        actions: {
          'nac109-act-safe': {
            label: 'Utwórz `vlan 140` (`name Lab_Test`) w bazie VLAN na `C9300-LAB-SW01` (oraz przez szablon Ansible/VTP-off na wszystkich przełącznikach dostępowych Lab), dodaj `140` przez `switchport trunk allowed vlan add 140` na `Po1` po obu stronach (`C9300-LAB-SW01` i `C9500-DIST`) i wyczyść zablokowane sesje uwierzytelniania.',
            feedback:
              'Poprawne rozwiązanie: spełnia wymagania lokalnej bazy VLAN w IOS-XE i przywraca pełny tranzyt L2 do SVI/DHCP na `C9500-DIST` bez statycznego przypinania portów.'
          },
          'nac109-act-static-vlan': {
            label: 'Ustaw na sztywno `switchport access vlan 140` i usuń 802.1X na `Gi1/0/1-48`.',
            feedback:
              'Narusza ograniczenie: wyłącza dynamiczne przełączanie VLAN w oparciu o tożsamość 802.1X dla użytkowników korporacyjnych i laboratoryjnych.'
          },
          'nac109-act-vtp-client': {
            label: 'Włącz starszy tryb VTP Client/Server na produkcyjnych przełącznikach Catalyst bez audytu numerów rewizji VTP.',
            feedback:
              'Ekstremalne ryzyko awarii: podłączenie niezweryfikowanego serwera VTP z wyższym numerem rewizji potrafi natychmiast wykasować bazy VLAN całego kampusu.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `vlan 140` istnieje i jest `active` na `C9500-DIST` oraz dopuszczony po OBU stronach `Port-channel1` (`switchport trunk allowed vlan add 140`, NIGDY nie nadpisując obecnej listy dozwolonych VLAN-ów!).',
          'Potwierdź, że Rapid-PVST+ root bridge i DHCP snooping (`ip dhcp snooping vlan 110,120,130,140`) obejmują VLAN 140.'
        ],
        riskWarning:
          'Zawsze używaj `switchport trunk allowed vlan add 140` — pominięcie słowa kluczowego `add` zastępuje całą listę dozwolonych VLAN-ów na trunku i natychmiast odcina wszystkie istniejące VLAN-y kampusowe na `Po1`!',
        preventionSummary:
          'Synchronizuj lokalne bazy VLAN i listy `switchport trunk allowed vlan` przez Ansible/Catalyst Center przed przypisaniem dynamicznych `Tunnel-Private-Group-ID` w profilach ISE Authorization.'
      }
    }
  );

  // 110. nac-sim-mab-no-probe
  reg(
    'nac-sim-mab-no-probe',
    {
      title: 'Принтери та камери MAB застрягають у карантині через брак `ip helper-address` і `device-sensor` для профайлінгу ISE',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Profiling',
      stage1: {
        ticketSummary:
          'Двадцять щойно підключених термопринтерів Zebra та IP-камер Axis на 5-му поверсі (`VLAN 150` Staging/Quarantine) проходять первинну автентифікацію MAB (`Access-Accept`) і отримують IP через DHCP, проте назавжди застрягають у `Quarantine_Unknown_IoT` замість автоматичного профайлінгу й CoA-переходу в `Printers` / `Cameras`.',
        reportedTopology:
          'Принтери/камери -> `C9300-FL5-SW01` (`10.20.5.11`) -> SVI ядра `Vlan150` (`10.20.150.1/24` на `C9500-CORE`, `ip helper-address 10.50.20.50` лише на DHCP) -> `ISE-PSN-01` (`10.50.10.11`).',
        initialConstraints:
          'Не додавайте невідомі MAC-адреси статично в неконтрольовану групу обходу; збережіть автоматичну перевірку ISE Profiling + CoA.'
      },
      stage2Probes: {
        'nac110-probe-ise-context': {
          label: 'Перевірити атрибути пристрою в Context Visibility та логи зондів Profiler на `ISE-PSN-01`',
          analysis:
            'Високосигнальний доказ: ISE Profiler отримав НУЛЬ копій `DHCP` Discover/Request (бо на `C9500-CORE` `Vlan150` прописано лише `ip helper-address 10.50.20.50` до DHCP-сервера без другого `ip helper-address 10.50.10.11` до `ISE-PSN-01`!) І нуль TLV `CDP`/`LLDP`/`DHCP` від `device-sensor` у RADIUS accounting з `C9300-FL5-SW01`!'
        },
        'nac110-probe-switch-sensor': {
          label: 'Перевірити конфігурацію `device-sensor`, `radius-server vsa send accounting` та `ip helper-address` на `Vlan150`',
          analysis:
            'Високосигнальне підтвердження: без `ip helper-address <ISE-PSN>` на `Vlan150` (та/або IOS-XE `device-sensor` + `radius-server vsa send accounting`) ISE ніколи не дізнається `dhcp-class-identifier` (`Option 60`: `"Zebra"`), `dhcp-parameter-request-list` (`Option 55`) чи LLDP `system-description`, залишаючи профайл у статусі `Unknown`!'
        },
        'nac110-probe-coa-port': {
          label: 'Перевірити список клієнтів `aaa server radius dynamic-author` на `C9300-FL5-SW01`',
          analysis:
            'Марна проба (+6 хв MTTR): ISE жодного разу не ініціював CoA, оскільки пристрій не набрав поріг достовірності для виходу зі статусу `Unknown`.'
        },
        'nac110-probe-dot1x-timers': {
          label: 'Зменшити `dot1x timeout tx-period` на портах доступу 5-го поверху',
          analysis:
            'Марна проба (+7 хв MTTR): первинний перехід на MAB уже завершується швидко; бракує саме телеметрії профайлінгу до ISE.'
        }
      },
      stage3Hypotheses: {
        'nac110-hyp-1': {
          label: 'На `Vlan150` у ядрі відсутній `ip helper-address <ISE-PSN>` (позбавляючи DHCP Profiler ISE пакетів), а на `C9300-FL5-SW01` відсутні `device-sensor accounting` + `radius-server vsa send accounting`, через що пристрої застрягають у карантині `Unknown`.',
          feedback:
            'Підтверджено доказами Етапу 2: ISE Profiler реєструє 0 DHCP-хітів і 0 `device-sensor` VSA, що збігається з відсутніми рядками helper/device-sensor.'
        },
        'nac110-hyp-2': {
          label: 'Принтери Zebra повинні використовувати 802.1X PEAP замість MAB для профайлінгу.',
          feedback:
            'Спростовано: етикеткові принтери й IP-камери покладаються саме на MAB + ISE Profiling (`DHCP`/`LLDP`/`CDP`/`HTTP`).'
        },
        'nac110-hyp-3': {
          label: 'Механізм ISE PSN CoA не може надіслати CoA через VLAN 150.',
          feedback:
            'Спростовано: CoA прямує до IP-адреси керування комутатора (`10.20.5.11`), а не клієнтського VLAN 150, і ISE взагалі не формував CoA через профіль `Unknown`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac110-act-safe': {
            label: 'Додати `ip helper-address 10.50.10.11` (і `.12` / ISE PSN VIP) на `C9500-CORE` `Vlan150` (та цільові IoT SVI) з увімкненим ISE DHCP probe (та/або ввімкнути IOS-XE `device-sensor accounting` + `radius-server vsa send accounting` + фільтри DHCP/LLDP на `C9300-FL5-SW01`), переконатися, що в ISE Profiling увімкнено CoA (`Reauth`), і перевірити оновлення принтера.',
            feedback:
              'Правильне детерміністичне рішення: передає детальні атрибути DHCP Option 55/60/12 і LLDP TLV у ISE Profiling, піднімаючи певність вище порогу та запускаючи автоматичний CoA Reauth із карантину в `Printers`/`Cameras`.'
          },
          'nac110-act-static-all': {
            label: 'Вимкнути ISE Profiling і вручну додати всі MAC-адреси принтерів/камер до неперевірюваної групи `Permit_All_MAB`.',
            feedback:
              'Порушує обмеження: дає змогу будь-кому, хто підмінить MAC зареєстрованого принтера, обійти сегментацію IoT без поточного контролю аномалій профілю.'
          },
          'nac110-act-snmp-only': {
            label: 'Увімкнути відкрите опитування SNMPv2c `read-write` без DHCP helper або `device-sensor`.',
            feedback:
              'Небезпечно й неповно: сам лише `SNMP` пропускає відбитки ОС з DHCP Option 55/60 та відкриває порти комутатора через слабкі рядки community SNMPv2c.'
          }
        },
        preconditions: [
          'Перевірте, що в `Administration > System > Settings > Profiling` параметр `CoA Type` встановлено на `Reauth` (без руйнівного Port Bounce), а зонди DHCP і RADIUS увімкнені на ISE PSN.',
          'Переконайтеся, що `ip forward-protocol udp bootps` увімкнено на `C9500-CORE` (увімкнено за замовчуванням за наявності `ip helper-address`), а фаєрвол пропускає копії `UDP 67` на `10.50.10.11/12`.'
        ],
        riskWarning:
          'При налаштуванні `ip helper-address <ISE-PSN>` на високонавантажених SVI використовуйте зонди ISE Profiler `DHCP` + `RADIUS` замість засипання ISE застарілим `NetFlow` чи широкомовним трафіком; обмежуйте `device-sensor` лише потрібними DHCP/CDP/LLDP TLV.',
        preventionSummary:
          'Додавайте `ip helper-address <ISE-PSN-IP>` на клієнтські SVI, вмикайте `device-sensor accounting` + `radius-server vsa send accounting` на комутаторах доступу і перевіряйте профайлінг ISE + CoA під час приймання IoT.'
      }
    },
    {
      title: 'Drukarki i kamery MAB utknęły w kwarantannie przez brak `ip helper-address` oraz `device-sensor` zasilających profilowanie ISE',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Profiling',
      stage1: {
        ticketSummary:
          'Dwadzieścia nowo podłączonych drukarek etykiet Zebra i kamer IP Axis na 5. piętrze (`VLAN 150` Staging/Quarantine) przechodzi początkowe uwierzytelnianie MAB (`Access-Accept`) i pobiera IP z DHCP, lecz na stałe utyka w `Quarantine_Unknown_IoT` zamiast automatycznego profilowania i przejścia CoA do `Printers` / `Cameras`.',
        reportedTopology:
          'Drukarki/kamery -> `C9300-FL5-SW01` (`10.20.5.11`) -> SVI rdzenia `Vlan150` (`10.20.150.1/24` na `C9500-CORE`, `ip helper-address 10.50.20.50` tylko do DHCP) -> `ISE-PSN-01` (`10.50.10.11`).',
        initialConstraints:
          'Nie wpisuj statycznie nieznanych adresów MAC do niefiltrowanej grupy obejścia; zachowaj automatyczne profilowanie ISE + weryfikację CoA.'
      },
      stage2Probes: {
        'nac110-probe-ise-context': {
          label: 'Sprawdź atrybuty punktu końcowego w Context Visibility oraz logi sond Profilera na `ISE-PSN-01`',
          analysis:
            'Kluczowy dowód: ISE Profiler otrzymał ZERO kopii pakietów `DHCP` Discover/Request (ponieważ `C9500-CORE` `Vlan150` ma wyłącznie `ip helper-address 10.50.20.50` na serwer DHCP, bez drugiego `ip helper-address 10.50.10.11` do `ISE-PSN-01`!) ORAZ zero TLV `CDP`/`LLDP`/`DHCP` z `device-sensor` w RADIUS accounting z `C9300-FL5-SW01`!'
        },
        'nac110-probe-switch-sensor': {
          label: 'Zweryfikuj konfigurację `device-sensor`, `radius-server vsa send accounting` oraz `ip helper-address` na `Vlan150`',
          analysis:
            'Kluczowe potwierdzenie: bez `ip helper-address <ISE-PSN>` na `Vlan150` (i/lub IOS-XE `device-sensor` + `radius-server vsa send accounting`) ISE nigdy nie poznaje `dhcp-class-identifier` (`Option 60`: `"Zebra"`), `dhcp-parameter-request-list` (`Option 55`) ani LLDP `system-description`, przez co profilowanie utyka na `Unknown`!'
        },
        'nac110-probe-coa-port': {
          label: 'Sprawdź listę klientów `aaa server radius dynamic-author` na `C9300-FL5-SW01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE nigdy nie wygenerował żądania CoA, ponieważ urządzenie nie przekroczyło progu pewności, by opuścić status `Unknown`.'
        },
        'nac110-probe-dot1x-timers': {
          label: 'Obniż `dot1x timeout tx-period` na portach dostępowych 5. piętra',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): początkowe przejście do MAB zakończyło się już sprawnie; brakującym ogniwem jest telemetria profilowania docierająca do ISE.'
        }
      },
      stage3Hypotheses: {
        'nac110-hyp-1': {
          label: 'Rdzeniowy `Vlan150` nie ma `ip helper-address <ISE-PSN>` (odcinając sondę DHCP Profilera ISE), a `C9300-FL5-SW01` nie ma `device-sensor accounting` + `radius-server vsa send accounting`, co zatrzymuje urządzenia w kwarantannie `Unknown`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: ISE Profiler rejestruje 0 trafień DHCP i 0 VSA `device-sensor`, co pokrywa się z brakującymi wpisami helper/device-sensor.'
        },
        'nac110-hyp-2': {
          label: 'Drukarki Zebra muszą używać 802.1X PEAP zamiast MAB, aby mogły zostać sprofilowane.',
          feedback:
            'Obalone: drukarki etykiet i kamery IP polegają właśnie na MAB + ISE Profiling (`DHCP`/`LLDP`/`CDP`/`HTTP`).'
        },
        'nac110-hyp-3': {
          label: 'Silnik CoA na ISE PSN nie potrafi wysłać pakietu CoA przez VLAN 150.',
          feedback:
            'Obalone: ruch CoA kierowany jest na adres zarządzania przełącznika (`10.20.5.11`), a nie kliencki VLAN 150, i ISE w ogóle nie wygenerował CoA przy profilu `Unknown`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac110-act-safe': {
            label: 'Dodaj `ip helper-address 10.50.10.11` (oraz `.12` / ISE PSN VIP) na `C9500-CORE` `Vlan150` (i docelowych IoT SVI) z włączoną sondą DHCP w ISE (i/lub włącz IOS-XE `device-sensor accounting` + `radius-server vsa send accounting` + listy filtrów DHCP/LLDP na `C9300-FL5-SW01`), potwierdź CoA (`Reauth`) w ustawieniach ISE Profiling i przetestuj odnowienie sesji drukarki.',
            feedback:
              'Poprawne rozwiązanie: zasila ISE Profiling dokładnymi atrybutami DHCP Option 55/60/12 oraz LLDP TLV, podnosząc pewność ponad próg i wyzwalając automatyczny CoA Reauth z kwarantanny do `Printers`/`Cameras`.'
          },
          'nac110-act-static-all': {
            label: 'Wyłącz ISE Profiling i ręcznie dodaj każdy MAC drukarki/kamery do niezweryfikowanej grupy `Permit_All_MAB`.',
            feedback:
              'Narusza ograniczenie: pozwala każdemu, kto podszyje się pod MAC zarejestrowanej drukarki, ominąć segmentację IoT bez ciągłej kontroli anomalii profilu.'
          },
          'nac110-act-snmp-only': {
            label: 'Włącz publiczne odpytywanie SNMPv2c `read-write` bez DHCP helper lub `device-sensor`.',
            feedback:
              'Niebezpieczne i niepełne: samo `SNMP` pomija odciski OS z DHCP Option 55/60 i naraża porty przełącznika przez słabe ciągi community SNMPv2c.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy w `Administration > System > Settings > Profiling` ustawiono `CoA Type` na `Reauth` (unikając zrywającego sesje Port Bounce) oraz czy sondy DHCP i RADIUS są włączone na węzłach ISE PSN.',
          'Potwierdź włączenie `ip forward-protocol udp bootps` na `C9500-CORE` (domyślnie aktywne z `ip helper-address`) oraz przepuszczenie kopii `UDP 67` na zaporze do `10.50.10.11/12`.'
        ],
        riskWarning:
          'Wdrażając `ip helper-address <ISE-PSN>` na obciążonych interfejsach SVI, korzystaj z sond ISE Profiler `DHCP` + `RADIUS` zamiast zalewania ISE ruchem `NetFlow` czy broadcastem; ograniczaj `device-sensor` ściśle do potrzebnych DHCP/CDP/LLDP TLV.',
        preventionSummary:
          'Konfiguruj `ip helper-address <ISE-PSN-IP>` na interfejsach SVI klientów, włączaj `device-sensor accounting` + `radius-server vsa send accounting` na przełącznikach dostępowych i weryfikuj profilowanie ISE oraz CoA podczas wdrożeń IoT.'
      }
    }
  );

  // 111. nac-sim-cwa-acl-loop
  reg(
    'nac-sim-cwa-acl-loop',
    {
      title: 'Guest CWA Redirect ACL замикає браузери в петлю, перенаправляючи DNS, DHCP та порт порталу ISE TCP/8443',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Guest CWA',
      stage1: {
        ticketSummary:
          'Гостьові ноутбуки, підключені до портів конференц-залів (`C9300-CONF-SW01`), проходять MAB і отримують IP-адресу, проте браузери Chrome/Safari/Edge миттєво вилітають із `ERR_CONNECTION_TIMED_OUT` / `DNS_PROBE_FINISHED` і ніколи не відкривають Captive Portal Cisco ISE.',
        reportedTopology:
          'Гостьовий ноутбук -> `C9300-CONF-SW01` (`ACL-CWA-REDIRECT` + `url-redirect https://guest.corp.example:8443/...`) -> Ядро `C9500` (`DNS 10.50.0.53`, `DHCP 10.50.20.50`) -> `ISE-PSN-01` (`10.50.10.11`, Portal `TCP 8443`).',
        initialConstraints:
          'Гості не повинні отримувати необмежений доступ в Інтернет або корпоративну мережу до прийняття угоди AUP на порталі ISE CWA.'
      },
      stage2Probes: {
        'nac111-probe-c9300-acl': {
          label: 'Перевірити `ACL-CWA-REDIRECT` та атрибути перенаправлення активної гостьової сесії на `C9300-CONF-SW01`',
          analysis:
            'Високосигнальний доказ: у **WebAuth / CWA Redirect ACL** на Cisco IOS-XE **`permit` = ПЕРЕНАПРАВИТИ НА ПОРТАЛ**, а **`deny` = НЕ ПЕРЕНАПРАВЛЯТИ (ПРОПУСТИТИ БЕЗ ПЕРЕХОПЛЕННЯ)**! Оскільки `ACL-CWA-REDIRECT` починається з `10 permit ip any any`, навіть пакети до `guest.corp.example:8443` і DNS `UDP 53` перехоплюються самим комутатором!'
        },
        'nac111-probe-dacl-guest': {
          label: 'Перевірити супутній попередній dACL для гостей (`Guest_Redirect_dACL`), що повертається разом із `ACL-CWA-REDIRECT`',
          analysis:
            'Високосигнальне підтвердження: сам `Guest_Redirect_dACL` коректно дозволяє DHCP, DNS, `10.50.10.11:8443` і HTTP/HTTPS (`80`/`443`) для початкового перехоплення. Єдина проблема — у `ACL-CWA-REDIRECT` на комутаторі немає винятків `deny` перед `permit tcp ... eq www/443`!'
        },
        'nac111-probe-ise-cert': {
          label: 'Перевірити сертифікат порталу ISE на `TCP 8443`',
          analysis:
            'Марна проба (+6 хв MTTR): браузери гостей не можуть навіть розвʼязати DNS (`UDP 53`) або встановити TCP-зʼєднання з `10.50.10.11:8443`, бо `ACL-CWA-REDIRECT` перехоплює порти 53 і 8443.'
        },
        'nac111-probe-coa-port': {
          label: 'Перевірити `aaa server radius dynamic-author` на `C9300-CONF-SW01`',
          analysis:
            'Марна проба (+7 хв MTTR): CoA спрацьовує лише ПІСЛЯ того, як гість натисне прийняття AUP на самому порталі.'
        }
      },
      stage3Hypotheses: {
        'nac111-hyp-1': {
          label: '`ACL-CWA-REDIRECT` містить `10 permit ip any any`, що в семантиці IOS-XE CWA змушує комутатор перехоплювати DNS (`53`), DHCP та портал ISE (`8443`) замість їх виключення (`deny`) перед перенаправленням `80`/`443`.',
          feedback:
            'Підтверджено доказами Етапу 2: `ACL-CWA-REDIRECT` показує `10 permit ip any any (1482 matches)`, тоді як `Guest_Redirect_dACL` уже обмежує трафік до автентифікації.'
        },
        'nac111-hyp-2': {
          label: 'У `Guest_Redirect_dACL` бракує `permit tcp any any eq www`.',
          feedback:
            'Спростовано: на Етапі 2 видно, що `Guest_Redirect_dACL` включає `www` (`80`), `443`, `53`, `67/68` і `8443`.'
        },
        'nac111-hyp-3': {
          label: 'Сервіс гостьового порталу ISE впав на `ISE-PSN-01`.',
          feedback:
            'Спростовано: прямий `openssl s_client` до `10.50.10.11:8443` пройшов чисто.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac111-act-safe': {
            label: 'Оновити `ACL-CWA-REDIRECT` на `C9300-CONF-SW01` (і в шаблоні), поставивши на початку **`deny` (НЕ перенаправляти)** для DHCP (`UDP 67/68`), DNS (`UDP/TCP 53`), ICMP та VIP/вузлів ISE PSN `TCP 8443`/`8444`/`8905`, і далі `permit tcp any any eq www` та `permit tcp any any eq 443` (за активних `ip http server` / `ip http secure-server` для HTTP-перехоплення), залишаючи `Guest_Redirect_dACL` увімкненим.',
            feedback:
              'Правильне детерміністичне рішення: виключає DHCP, DNS і `guest.corp.example:8443` із перехоплення комутатором і водночас коректно спрямовує неавтентифіковані веб-запити гостей на портал ISE.'
          },
          'nac111-act-remove-redirect': {
            label: 'Прибрати `URL Redirect ACL` із профілю ISE `Guest_CWA_AuthZ` і змінити `Guest_Redirect_dACL` на `permit ip any any`.',
            feedback:
              'Порушує обмеження: миттєво надає неавтентифікований доступ до Інтернету й корпоративної мережі без підтвердження AUP на порталі.'
          },
          'nac111-act-deny-all-acl': {
            label: 'Змінити 10-й рядок `ACL-CWA-REDIRECT` з `permit ip any any` на `deny ip any any`.',
            feedback:
              'Повністю ламає перенаправлення: `deny` у Redirect ACL означає «ніколи нічого не перенаправляти», тому браузери просто натрапляють на скидання у `Guest_Redirect_dACL` без жодного порталу.'
          }
        },
        preconditions: [
          'Перевірте `ip http server` (і `ip http secure-server` для перехоплення HTTPS-запитів, а також `ip http active-session-modules none` для посилення керування комутатором) на `C9300-CONF-SW01` — IOS-XE потребує активного HTTP-сервера для видачі 302 redirect.',
          'Переконайтеся, що `Guest_Redirect_dACL` містить усі IP-адреси ISE PSN (`10.50.10.11`, `10.50.10.12`) на `TCP 8443`, щоб відмовостійкість PSN зберігала доступність порталу CWA.'
        ],
        riskWarning:
          'Памʼятайте золоте правило Cisco Redirect ACL: `deny` = ОБХІД перенаправлення (пропустити пакет напряму, як DNS і ISE `:8443`), `permit` = ПЕРЕХОПИТИ й перенаправити на портал! Ніколи не плутайте логіку Redirect ACL із захисним dACL.',
        preventionSummary:
          'Починайте кожен CWA `Redirect ACL` із явних правил `deny` для DHCP (`67/68`), DNS (`53`) та VIP порталу ISE (`8443`/`8444`) — памʼятаючи, що `deny` означає НЕ перенаправляти — і лише потім `permit tcp any any eq www 443`.'
      }
    },
    {
      title: 'Guest CWA Redirect ACL blokuje przeglądarki przez przekierowywanie DNS, DHCP oraz portu portalu ISE TCP/8443',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4 Guest CWA',
      stage1: {
        ticketSummary:
          'Laptopy gości podłączane do portów w salach konferencyjnych (`C9300-CONF-SW01`) przechodzą MAB i otrzymują adres IP, jednak Chrome/Safari/Edge natychmiast zwracają timeout `ERR_CONNECTION_TIMED_OUT` / `DNS_PROBE_FINISHED` i nigdy nie ładują portalu Captive Portal Cisco ISE.',
        reportedTopology:
          'Laptop gościa -> `C9300-CONF-SW01` (`ACL-CWA-REDIRECT` + `url-redirect https://guest.corp.example:8443/...`) -> Rdzeń `C9500` (`DNS 10.50.0.53`, `DHCP 10.50.20.50`) -> `ISE-PSN-01` (`10.50.10.11`, Portal `TCP 8443`).',
        initialConstraints:
          'Goście nie mogą uzyskać nieograniczonego dostępu do Internetu ani sieci korporacyjnej przed zaakceptowaniem regulaminu AUP na portalu ISE CWA.'
      },
      stage2Probes: {
        'nac111-probe-c9300-acl': {
          label: 'Sprawdź `ACL-CWA-REDIRECT` oraz atrybuty przekierowania aktywnej sesji gościa na `C9300-CONF-SW01`',
          analysis:
            'Kluczowy dowód: w listach **WebAuth / CWA Redirect ACL** w Cisco IOS-XE **`permit` = PRZEKIERUJ DO PORTALU**, a **`deny` = NIE PRZEKIEROWUJ (PRZEPUŚĆ BEZ PRZECHWYCENIA)**! Ponieważ `ACL-CWA-REDIRECT` zaczyna się od `10 permit ip any any`, nawet pakiety do `guest.corp.example:8443` i DNS `UDP 53` są przechwytywane przez przełącznik!'
        },
        'nac111-probe-dacl-guest': {
          label: 'Sprawdź towarzyszący dACL przed uwierzytelnieniem gościa (`Guest_Redirect_dACL`) zwracany obok `ACL-CWA-REDIRECT`',
          analysis:
            'Kluczowe potwierdzenie: sama lista `Guest_Redirect_dACL` poprawnie przepuszcza DHCP, DNS, `10.50.10.11:8443` oraz HTTP/HTTPS (`80`/`443`) dla początkowego przechwycenia. Jedynym błędem jest brak wyjątków `deny` w `ACL-CWA-REDIRECT` na przełączniku przed `permit tcp ... eq www/443`!'
        },
        'nac111-probe-ise-cert': {
          label: 'Sprawdź certyfikat portalu ISE na `TCP 8443`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): przeglądarki gości nie są w stanie nawet rozwiązać DNS (`UDP 53`) ani nawiązać połączenia TCP z `10.50.10.11:8443`, bo `ACL-CWA-REDIRECT` przechwytuje porty 53 i 8443.'
        },
        'nac111-probe-coa-port': {
          label: 'Zweryfikuj `aaa server radius dynamic-author` na `C9300-CONF-SW01`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): CoA jest wywoływane dopiero PO zatwierdzeniu przez gościa formularza AUP na portalu.'
        }
      },
      stage3Hypotheses: {
        'nac111-hyp-1': {
          label: '`ACL-CWA-REDIRECT` zawiera `10 permit ip any any`, co w semantyce IOS-XE CWA nakazuje przełącznikowi przechwytywać ruch DNS (`53`), DHCP i portalu ISE (`8443`) zamiast wyłączyć je (`deny`) przed przekierowaniem `80`/`443`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `ACL-CWA-REDIRECT` wykazuje `10 permit ip any any (1482 matches)`, podczas gdy `Guest_Redirect_dACL` już ogranicza ruch przed autoryzacją.'
        },
        'nac111-hyp-2': {
          label: 'W `Guest_Redirect_dACL` brakuje `permit tcp any any eq www`.',
          feedback:
            'Obalone: Etap 2 dowodzi, że `Guest_Redirect_dACL` zawiera `www` (`80`), `443`, `53`, `67/68` oraz `8443`.'
        },
        'nac111-hyp-3': {
          label: 'Usługa portalu gościnnego ISE uległa awarii na `ISE-PSN-01`.',
          feedback:
            'Obalone: bezpośredni test `openssl s_client` do `10.50.10.11:8443` przeszedł bez błędu.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac111-act-safe': {
            label: 'Zaktualizuj `ACL-CWA-REDIRECT` na `C9300-CONF-SW01` (i w szablonie), umieszczając najpierw **`deny` (NIE przekierowuj)** dla DHCP (`UDP 67/68`), DNS (`UDP/TCP 53`), ICMP oraz VIP/węzłów ISE PSN `TCP 8443`/`8444`/`8905`, a następnie `permit tcp any any eq www` i `permit tcp any any eq 443` (przy aktywnym `ip http server` / `ip http secure-server` dla przechwytywania HTTP), zachowując wymuszanie `Guest_Redirect_dACL`.',
            feedback:
              'Poprawne rozwiązanie: wyłącza DHCP, DNS oraz `guest.corp.example:8443` z przechwytywania HTTP przez przełącznik, jednocześnie czysto przekierowując nieuwierzytelnione żądania WWW gości na portal ISE.'
          },
          'nac111-act-remove-redirect': {
            label: 'Usuń `URL Redirect ACL` z profilu ISE `Guest_CWA_AuthZ` i zmień `Guest_Redirect_dACL` na `permit ip any any`.',
            feedback:
              'Narusza ograniczenie: zapewnia natychmiastowy nieuwierzytelniony dostęp do Internetu i sieci firmowej bez akceptacji regulaminu AUP na portalu.'
          },
          'nac111-act-deny-all-acl': {
            label: 'Zmień wiersz 10 `ACL-CWA-REDIRECT` z `permit ip any any` na `deny ip any any`.',
            feedback:
              'Całkowicie psuje przekierowanie: `deny` w Redirect ACL oznacza „nigdy niczego nie przekierowuj”, więc przeglądarki po prostu trafiają na blokady w `Guest_Redirect_dACL` bez żadnego przekierowania do portalu.'
          }
        },
        preconditions: [
          'Zweryfikuj włączenie `ip http server` (oraz `ip http secure-server` przy przekierowaniu żądań HTTPS i `ip http active-session-modules none` do utwardzenia zarządzania przełącznikiem) na `C9300-CONF-SW01` — IOS-XE wymaga aktywnego serwera HTTP do wysłania odpowiedzi 302 redirect.',
          'Potwierdź, że `Guest_Redirect_dACL` obejmuje wszystkie adresy IP węzłów ISE PSN (`10.50.10.11`, `10.50.10.12`) na `TCP 8443`, aby przełączenie awaryjne PSN zachowało dostępność portali CWA.'
        ],
        riskWarning:
          'Pamiętaj o złotej zasadzie Cisco Redirect ACL: `deny` = POMIŃ przekierowanie (puść pakiet bezpośrednio, np. DNS i ISE `:8443`), `permit` = PRZECHWYĆ i przekieruj do portalu! Nigdy nie myl semantyki Redirect ACL z zabezpieczającym dACL.',
        preventionSummary:
          'Rozpoczynaj każdy `Redirect ACL` dla CWA od jawnych reguł `deny` dla DHCP (`67/68`), DNS (`53`) oraz VIP portalu ISE (`8443`/`8444`) — pamiętając, że `deny` oznacza BRAK przekierowania — a dopiero potem `permit tcp any any eq www 443`.'
      }
    }
  );

  // 112. nac-sim-coa-snat-fail
  reg(
    'nac-sim-coa-snat-fail',
    {
      title: 'SNAT на VIP-балансувальнику перед ISE PSN ламає вхідний RFC 5176 CoA (`UDP 3799`) та ідентичність NAD',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / F5 LTM RADIUS LB / Catalyst 9300 CoA',
      stage1: {
        ticketSummary:
          'Після маршрутизації регіональних комутаторів через новий балансувальник навантаження F5 LTM RADIUS VIP (`10.50.100.10:1812`) із `SNAT Automap` (`10.50.100.25`) до `ISE-PSN-01`/`02` початкові 802.1X і Guest MAB проходять — проте кожен **CoA (`UDP 3799`)** (прийняття Guest AUP, зміна статусу Posture, карантин) падає по таймауту (`CoA Timeout`), залишаючи гостей на порталі назавжди.',
        reportedTopology:
          '`C9300-REG-SW01` (`10.20.14.10`) -> F5 LTM VIP (`10.50.100.10`, SNAT `10.50.100.25`) -> `ISE-PSN-01` (`10.50.10.11`) і `ISE-PSN-02` (`10.50.10.12`). У `dynamic-author` комутатора вказано лише VIP `10.50.100.10` `port 3799`.',
        initialConstraints:
          'Збережіть централізоване балансування навантаження RADIUS між `ISE-PSN-01` і `ISE-PSN-02`, не відмовляючись від переходів CoA `UDP 3799`.'
      },
      stage2Probes: {
        'nac112-probe-coa-debug': {
          label: 'Відстежити IP джерела/призначення CoA `UDP 3799` в ISE Live Logs, на F5 та `C9300-REG-SW01`',
          analysis:
            'Високосигнальний доказ: подвійна проблема LB-SNAT! Оскільки VIP F5 ввімкнув **SNAT Automap (`10.50.100.25`)**, ISE бачить NAD під IP `10.50.100.25` (і шле CoA `UDP 3799` на `10.50.100.25` замість `10.20.14.10`, де F5 відкидає неініційований вхідний UDP 3799!). Ба більше, навіть якщо ISE звернеться до `NAS-IP-Address` (`10.20.14.10`), пакет CoA вийде безпосередньо з реальної IP PSN `10.50.10.11`/`12`, яку `C9300-REG-SW01` дропне, бо `dynamic-author` довіряє лише VIP `10.50.100.10`!'
        },
        'nac112-probe-f5-vs': {
          label: 'Перевірити профіль persistence та SNAT на F5 LTM Virtual Server (`tmsh`)',
          analysis:
            'Високосигнальне підтвердження: директива F5 `source-address-translation { type automap }` приховує кожен комутатор за `10.50.100.25`, одночасно ламаючи індивідуальні політики/локації NAD в ISE ТА маршрутизацію CoA `UDP 3799`.'
        },
        'nac112-probe-ise-guest': {
          label: 'Перевірити налаштування потоку Guest Portal на `ISE-PSN-01`',
          analysis:
            'Марна проба (+6 хв MTTR): гостьовий портал відпрацьовує нормально; збій виникає саме на етапі доставки RADIUS CoA `UDP 3799` крізь SNAT VIP.'
        },
        'nac112-probe-radius-key': {
          label: 'Перевірити `test aaa group radius` до `10.50.100.10`',
          analysis:
            'Марна проба (+7 хв MTTR): вихідна автентифікація `UDP 1812` до VIP і так працює; ламається зворотний шлях CoA `UDP 3799`.'
        }
      },
      stage3Hypotheses: {
        'nac112-hyp-1': {
          label: 'F5 VIP `SNAT Automap` (`10.50.100.25`) маскує `10.20.14.10`, тож ISE надсилає CoA `UDP 3799` на `10.50.100.25` (який F5 відкидає), а `dynamic-author` на `C9300-REG-SW01` не містить реальних IP вузлів PSN `10.50.10.11`/`12`.',
          feedback:
            'Підтверджено доказами Етапу 2: `tmsh` F5 показує `type automap`, ISE шле CoA `10.50.10.11 -> 10.50.100.25:3799`, а `dynamic-author` довіряє лише VIP `10.50.100.10`.'
        },
        'nac112-hyp-2': {
          label: 'Catalyst 9300 не приймає CoA на `UDP 3799` і підтримує лише `UDP 1700`.',
          feedback:
            'Спростовано: `aaa server radius dynamic-author` прямо підтримує `port 3799` (RFC 5176), а пакет навіть не дійшов до `10.20.14.10`, оскільки ISE адресував його на `10.50.100.25`.'
        },
        'nac112-hyp-3': {
          label: 'Persistence F5 розкидав EAP-пакети між різними PSN посеред сесії.',
          feedback:
            'Спростовано: первинна автентифікація 802.1X/MAB завершилася успішно; не працює саме вхідний CoA.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac112-act-safe': {
            label: 'Вимкнути SNAT на RADIUS VIP у F5 (`source-address-translation { type none }` через inline default-gateway / nPath DSR маршрутизацію, щоб ISE бачив реальний IP NAD `10.20.14.10`), налаштувати F5 `RADIUS` / `Calling-Station-Id` persistence (або нативний **ISE Load Balancing** `radius server` per PSN за наявності прямого L3), І прописати **обидві реальні IP-адреси PSN** (`10.50.10.11` і `10.50.10.12`) у `aaa server radius dynamic-author` (`port 3799`) на кожному Catalyst NAD (та відкрити `UDP 3799` на фаєрволі).',
            feedback:
              'Правильне детерміністичне рішення: відповідає валідованому дизайну Cisco ISE + F5 Load Balancing — відсутність SNAT зберігає реальні локацію та IP NAD, а PSN доставляють CoA (`UDP 3799`) напряму на `10.20.14.10`.'
          },
          'nac112-act-keep-snat-add-vip': {
            label: 'Залишити `SNAT Automap` увімкненим на F5 і просто додати `10.50.100.25` як один спільний глобальний NAD в ISE.',
            feedback:
              'Все одно ламає CoA і знищує видимість NAC: F5 не може маршрутизувати неініційований з боку PSN `UDP 3799` CoA крізь вхідний Automap SNAT назад на потрібний філіальний комутатор, а всі комутатори зливаються в один NAD.'
          },
          'nac112-act-disable-coa': {
            label: 'Вимкнути CoA в ISE і скоротити `reauthentication-timer` до 30 секунд на всіх портах доступу.',
            feedback:
              'Провокує масивні шторми автентифікацій і руйнує UX: змушує тисячі клієнтів переавтентифіковуватися кожні 30 секунд і ламає миттєві переходи Guest CWA / Posture.'
          }
        },
        preconditions: [
          'Переконайтеся, що ISE PSN (`10.50.10.11/12`) маршрутизують зворотні відповіді для `10.20.14.10` через inline self-IP балансувальника F5 (для No-SNAT UDP `1812`) АБО використовуйте F5 Direct Server Return (`DSR`) / прямий L3 PSN `radius-server load-balance` без SNAT.',
          'Вкажіть однаковий порт CoA `UDP 3799` (`CoA Port: 3799` у ISE Network Device -> RADIUS Authentication Settings -> CoA) і `port 3799` у Catalyst `dynamic-author`.'
        ],
        riskWarning:
          'Вимкнення SNAT на F5 VIP в однорукій (one-arm) топології без вказання F5 як шлюзу за замовчуванням (або PBR) для ISE створить асиметричний дроп UDP `1812` — перевірте `F5 inline` або `nPath DSR` перед зміною `type automap` на `none`!',
        preventionSummary:
          'Зберігайте реальні IP-адреси NAD без SNAT крізь балансувальник RADIUS (DSR/nPath або inline-маршрутизація без SNAT) ТА перелічуйте кожну реальну IP-адресу вузлів ISE PSN у `aaa server radius dynamic-author` (`port 3799`).'
      }
    },
    {
      title: 'SNAT na VIP load balancera przed ISE PSN zrywa przychodzące RFC 5176 CoA (`UDP 3799`) oraz tożsamość NAD',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / F5 LTM RADIUS LB / Catalyst 9300 CoA',
      stage1: {
        ticketSummary:
          'Po skierowaniu przełączników regionalnych przez nowy load balancer F5 LTM RADIUS VIP (`10.50.100.10:1812`) z `SNAT Automap` (`10.50.100.25`) do `ISE-PSN-01`/`02` wstępne 802.1X i Guest MAB działają — jednak każde **CoA (`UDP 3799`)** (akceptacja Guest AUP, awans Posture, kwarantanna) kończy się przekroczeniem czasu (`CoA Timeout`), więżąc gości na portalu na stałe.',
        reportedTopology:
          '`C9300-REG-SW01` (`10.20.14.10`) -> F5 LTM VIP (`10.50.100.10`, SNAT `10.50.100.25`) -> `ISE-PSN-01` (`10.50.10.11`) i `ISE-PSN-02` (`10.50.10.12`). W `dynamic-author` przełącznika wpisano tylko VIP `10.50.100.10` `port 3799`.',
        initialConstraints:
          'Zachowaj scentralizowane równoważenie obciążenia RADIUS pomiędzy `ISE-PSN-01` i `ISE-PSN-02` bez rezygnacji z przejść CoA `UDP 3799`.'
      },
      stage2Probes: {
        'nac112-probe-coa-debug': {
          label: 'Prześledź adresy źródłowe/docelowe CoA `UDP 3799` w ISE Live Logs, F5 oraz `C9300-REG-SW01`',
          analysis:
            'Kluczowy dowód: podwójna awaria LB-SNAT! Ponieważ F5 VIP ma włączony **SNAT Automap (`10.50.100.25`)**, ISE widzi NAD jako `10.50.100.25` (i wysyła CoA `UDP 3799` na `10.50.100.25` zamiast `10.20.14.10`, gdzie F5 odrzuca niezamówiony ruch przychodzący UDP 3799!). Co więcej, nawet gdyby ISE użył `NAS-IP-Address` (`10.20.14.10`), pakiet CoA pochodzi bezpośrednio z prawdziwego IP PSN `10.50.10.11`/`12`, które `C9300-REG-SW01` odrzuca, bo `dynamic-author` ufa wyłącznie VIP `10.50.100.10`!'
        },
        'nac112-probe-f5-vs': {
          label: 'Sprawdź profil persistence i SNAT na F5 LTM Virtual Server (`tmsh`)',
          analysis:
            'Kluczowe potwierdzenie: dyrektywa F5 `source-address-translation { type automap }` ukrywa każdy przełącznik za `10.50.100.25`, psując jednocześnie polityki/lokalizacje poszczególnych NAD w ISE ORAZ trasowanie CoA `UDP 3799`.'
        },
        'nac112-probe-ise-guest': {
          label: 'Zweryfikuj ustawienia przepływu Guest Portal na `ISE-PSN-01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): portal gościnny kończy pracę poprawnie; przerwa występuje wyłącznie przy dostarczaniu RADIUS CoA `UDP 3799` przez VIP ze SNAT.'
        },
        'nac112-probe-radius-key': {
          label: 'Przetestuj `test aaa group radius` wobec `10.50.100.10`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): wychodzące uwierzytelnianie `UDP 1812` do VIP już działa; zawodzi ścieżka przychodząca CoA `UDP 3799`.'
        }
      },
      stage3Hypotheses: {
        'nac112-hyp-1': {
          label: 'F5 VIP `SNAT Automap` (`10.50.100.25`) maskuje `10.20.14.10`, przez co ISE wysyła CoA `UDP 3799` na `10.50.100.25` (porzucany przez F5), a `dynamic-author` na `C9300-REG-SW01` nie zawiera rzeczywistych adresów IP PSN `10.50.10.11`/`12`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: F5 `tmsh` wykazuje `type automap`, ISE śle CoA `10.50.10.11 -> 10.50.100.25:3799`, a `dynamic-author` ufa jedynie VIP `10.50.100.10`.'
        },
        'nac112-hyp-2': {
          label: 'Catalyst 9300 nie obsługuje CoA na `UDP 3799` i akceptuje wyłącznie `UDP 1700`.',
          feedback:
            'Obalone: `aaa server radius dynamic-author` jawnie wspiera `port 3799` (RFC 5176), a pakiet nigdy nie dotarł do `10.20.14.10`, ponieważ ISE skierował go na `10.50.100.25`.'
        },
        'nac112-hyp-3': {
          label: 'Persistence F5 rozrzuciło pakiety EAP pomiędzy różne PSN w połowie uzgadniania.',
          feedback:
            'Obalone: wstępne uwierzytelnianie 802.1X/MAB kończy się pomyślnie; zawodzi wyłącznie przychodzące CoA.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac112-act-safe': {
            label: 'Wyłącz SNAT na RADIUS VIP w F5 (`source-address-translation { type none }` przy trasowaniu inline default-gateway / nPath DSR, tak aby ISE widział prawdziwy IP NAD `10.20.14.10`), skonfiguruj persistence F5 `RADIUS` / `Calling-Station-Id` (lub natywny **ISE Load Balancing** `radius server` na każdy PSN przy bezpośrednim L3), ORAZ zarejestruj **oba rzeczywiste IP węzłów PSN** (`10.50.10.11` i `10.50.10.12`) w `aaa server radius dynamic-author` (`port 3799`) na każdym przełączniku Catalyst NAD (wraz z zezwoleniem `UDP 3799` na zaporze).',
            feedback:
              'Poprawne rozwiązanie: zgodne ze zweryfikowanym projektem Cisco ISE + F5 Load Balancing — brak SNAT zachowuje prawdziwą lokalizację/IP NAD i pozwala PSN dostarczać CoA (`UDP 3799`) bezpośrednio do `10.20.14.10`.'
          },
          'nac112-act-keep-snat-add-vip': {
            label: 'Pozostaw włączony `SNAT Automap` na F5 i po prostu dodaj `10.50.100.25` jako pojedynczy globalny NAD w ISE.',
            feedback:
              'Nadal zrywa CoA i niszczy widoczność NAC: F5 nadal nie przekaże niezamówionego CoA `UDP 3799` z PSN przez przychodzący Automap SNAT do właściwego przełącznika w oddziale, a wszystkie przełączniki zleją się w jeden NAD.'
          },
          'nac112-act-disable-coa': {
            label: 'Wyłącz CoA w ISE i skróć `reauthentication-timer` do 30 sekund na wszystkich portach dostępowych.',
            feedback:
              'Wywołuje potężne burze uwierzytelnień i psuje UX: wymusza lawiny ponownego logowania co 30s dla tysięcy urządzeń i niszczy natychmiastowe przejścia Guest CWA / Posture.'
          }
        },
        preconditions: [
          'Potwierdź, że węzły ISE PSN (`10.50.10.11/12`) kierują ruch zwrotny do `10.20.14.10` z powrotem przez inline self-IP F5 (dla odpowiedzi UDP `1812` bez SNAT) LUB wdróż F5 Direct Server Return (`DSR`) / bezpośrednie L3 PSN `radius-server load-balance` bez SNAT.',
          'Zarejestruj zgodny port CoA `UDP 3799` (`CoA Port: 3799` w ISE Network Device -> RADIUS Authentication Settings -> CoA) identycznie z `port 3799` w bloku `dynamic-author` przełącznika Catalyst.'
        ],
        riskWarning:
          'Wyłączenie SNAT na F5 VIP w topologii one-arm bez ustawienia F5 jako bramy domyślnej ISE (lub trasowania PBR) wywoła asymetryczne gubienie odpowiedzi UDP `1812` — zweryfikuj topologię `F5 inline` lub `nPath DSR` przed zmianą `type automap` na `none`!',
        preventionSummary:
          'Zachowuj oryginalne źródłowe adresy IP urządzeń NAD bez SNAT na load balancerze RADIUS (DSR/nPath lub routing inline bez SNAT) ORAZ wymieniaj każdy rzeczywisty adres IP węzłów ISE PSN w `aaa server radius dynamic-author` (`port 3799`).'
      }
    }
  );

  // 113. nac-sim-psn-closed-blackout
  reg(
    'nac-sim-psn-closed-blackout',
    {
      title: 'Обрив WAN перетворює порти Catalyst у режимі closed на тотальний блекаут філії через відсутність IBNS 2.0 Critical Auth',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IBNS 2.0 / Survivability',
      stage1: {
        ticketSummary:
          'Обрив оптоволокна пошкодив основний канал MPLS WAN на складі `WH-12`. Локальні складські сервери, VoIP-телефони та термінали Zebra на `C9300-WH12-SW01` розташовані прямо в будівлі — та кожен користувач або телефон, що переавтентифікується чи підключається під час зникнення WAN, повністю блокується (`Unauthorized`), зупиняючи відвантаження.',
        reportedTopology:
          'ПК + IP-телефони Cisco + принтери -> `C9300-WH12-SW01` (IBNS 2.0 `access-session` `closed`) -> WAN MPLS (DOWN) -> ЦОД `ISE-PSN-01`/`02` (`DEAD`). Локальні DHCP і складська система WMS (`10.88.5.0/24`) усередині `WH-12` справні.',
        initialConstraints:
          'Залишайте режим `access-session` `closed` активним, коли ISE PSN доступні, та забезпечте автоматичну повторну автентифікацію портів на повну політику ISE щойно канал WAN відновиться.'
      },
      stage2Probes: {
        'nac113-probe-c3pl-policy': {
          label: 'Перевірити `policy-map type control subscriber`, `aaa servers` та `service-template` на `C9300-WH12-SW01`',
          analysis:
            'Високосигнальний доказ: карта політик IBNS 2.0 `policy-map` виявляє `AAA_SVR_DOWN_UNAUTHD_HOST`, завершує `dot1x`/`mab` і **НЕ МАЄ дій `activate service-template CRITICAL_*` + `authorize`** (так само відсутні `event aaa-available` для відновлення й `dead-criteria` + `automate-tester`)! Через це порти в режимі `closed` падають у повний блекаут `Unauthorized` щоразу при втраті WAN!'
        },
        'nac113-probe-session-state': {
          label: 'Перевірити стан сесії проблемного порту доступу та прапорці `access-session` інтерфейсу',
          analysis:
            'Високосигнальне підтвердження: `access-session closed` блокує неавтентифіковані кадри доти, доки всередині класу `AAA_SVR_DOWN` не виконаються явні `authorize` + `service-template` (включаючи `voice` для IP-телефонів!).'
        },
        'nac113-probe-local-dhcp': {
          label: 'Перевірити доступність локального сервера складської WMS та пулу DHCP з `C9300-WH12-SW01`',
          analysis:
            'Марна проба (+6 хв MTTR): локальна WMS і DHCP абсолютно справні; трафік відкидається на рівні порту доступу в стані `Unauthorized`.'
        },
        'nac113-probe-ise-local': {
          label: 'Перевірити, чи існує локальна ВМ ISE PSN у філії `WH-12`',
          analysis:
            'Марна проба (+7 хв MTTR): підтвердження обриву WAN лише підкреслює, чому відмовостійкість Catalyst IBNS 2.0 `Critical Auth` є обовʼязковою для філій на WAN.'
        }
      },
      stage3Hypotheses: {
        'nac113-hyp-1': {
          label: '`ISE_CLOSED_POLICY` не містить `activate service-template` + `authorize` у класі `AAA_SVR_DOWN_UNAUTHD_HOST` (для доменів Data і Voice), обробника відновлення `event aaa-available` та `dead-criteria`/`automate-tester`, через що порти в режимі closed повністю блокуються під час втрати WAN.',
          feedback:
            'Підтверджено доказами Етапу 2: `show running-config` показує, що `AAA_SVR_DOWN_UNAUTHD_HOST` лише перериває dot1x/mab без жодного `service-template` чи `authorize`.'
        },
        'nac113-hyp-2': {
          label: 'Комутатори Catalyst 9300 не здатні пережити недоступність RADIUS без глобального переведення в `Monitor Mode` (`no access-session closed`).',
          feedback:
            'Спростовано: IOS-XE IBNS 2.0 `Critical Auth` (`service-template CRITICAL_DATA` + `CRITICAL_VOICE` + `authorize` + `event aaa-available`) зберігає режим `closed`, пропускаючи трафік лише коли всі RADIUS-сервери мають статус `DEAD`.'
        },
        'nac113-hyp-3': {
          label: 'Локальний DHCP snooping почав дропати пакети через обрив WAN.',
          feedback:
            'Спростовано: порти застрягли в стані `Unauthorized` (`802.1X`), блокуючи весь L2-трафік ще до DHCP.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac113-act-safe': {
            label: 'Налаштувати живучість IBNS 2.0 на `C9300-WH12-SW01`: створити `service-template CRITICAL_DATA_ACCESS` (`vlan 88` / локальний обмежений ACL) і `service-template CRITICAL_VOICE_ACCESS` (`voice`), додати `radius-server dead-criteria time 5 tries 3` + `automate-tester` + `deadtime 5`, активувати Critical Auth (`authorize`) у `AAA_SVR_DOWN_UNAUTHD_HOST` + `AAA_SVR_DOWN_AUTHD_HOST`, І додати `event aaa-available match-all` -> `clear-session`, щоб порти автоматично переавтентифіковувалися після відновлення WAN/ISE.',
            feedback:
              'Правильне детерміністичне рішення: негайно відновлює автономну роботу філії під час обриву WAN і зберігає суворий режим `closed` після повернення звʼязку з PSN.'
          },
          'nac113-act-remove-closed': {
            label: 'Назавжди видалити `access-session closed` і `service-policy` з усіх портів складського комутатора.',
            feedback:
              'Порушує обмеження: назавжди вимикає контроль доступу NAC навіть після відновлення WAN.'
          },
          'nac113-act-critical-no-aaa-avail': {
            label: 'Розгорнути `Critical Auth` `authorize` БЕЗ `event aaa-available` та `automate-tester`.',
            feedback:
              'Руйнує відновлення політик: пристрої, допущені через Critical Auth, залишаться неавтентифікованими на невизначений час після підняття WAN замість повернення під повну політику ISE.'
          }
        },
        preconditions: [
          'Перевірте, що `CRITICAL_DATA_ACCESS` призначає валідний локальний `vlan` (або локальний `access-group` ACL, що обмежує доступ до локальної WMS/Інтернету замість повного обходу), а `CRITICAL_VOICE_ACCESS` містить `voice`.',
          'Переконайтеся, що імʼя користувача `test-user` / `probe-ise`, яке використовує `automate-tester`, коректно очікується в ISE MnT або відповідає безпечному правилу зондування, щоб не створювати хибних тривог.'
        ],
        riskWarning:
          'Без `deadtime` + `automate-tester probe-on` комутатор Catalyst НІКОЛИ не дізнається, що `DEAD` PSN знову онлайн, доки хтось не спробує трафік, тож подія `event aaa-available` автоматично не спрацює!',
        preventionSummary:
          'Ніколи не впроваджуйте IBNS 2.0 `access-session closed` без `event server-unreachable` (`Critical Auth` Data/Voice `service-template`) ТА `event server-alive reinitialize` у парі з швидким `dead-criteria` та `automate-tester`.'
      }
    },
    {
      title: 'Awaria WAN zamienia porty Catalyst w trybie closed w całkowity paraliż oddziału z powodu braku IBNS 2.0 Critical Auth',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IBNS 2.0 / Survivability',
      stage1: {
        ticketSummary:
          'Przerwanie światłowodu odcięło główne łącze MPLS WAN w magazynie `WH-12`. Lokalne serwery magazynowe, telefony VoIP i terminale Zebra na `C9300-WH12-SW01` stoją na miejscu w budynku — mimo to każdy użytkownik lub telefon, który ponownie się uwierzytelnia albo zostaje podpięty w czasie awarii WAN, jest całkowicie blokowany (`Unauthorized`), wstrzymując wysyłki.',
        reportedTopology:
          'PC + telefony IP Cisco + drukarki -> `C9300-WH12-SW01` (IBNS 2.0 `access-session` `closed`) -> WAN MPLS (DOWN) -> DC `ISE-PSN-01`/`02` (`DEAD`). Lokalne DHCP i system WMS (`10.88.5.0/24`) wewnątrz `WH-12` działają poprawnie.',
        initialConstraints:
          'Utrzymaj tryb `access-session` `closed`, gdy węzły ISE PSN SĄ osiągalne, oraz zagwarantuj automatyczne ponowne uwierzytelnienie portów do pełnej polityki ISE po przywróceniu łącza WAN.'
      },
      stage2Probes: {
        'nac113-probe-c3pl-policy': {
          label: 'Sprawdź `policy-map type control subscriber`, `aaa servers` oraz `service-template` na `C9300-WH12-SW01`',
          analysis:
            'Kluczowy dowód: mapa polityk IBNS 2.0 `policy-map` wykrywa `AAA_SVR_DOWN_UNAUTHD_HOST`, zakańcza `dot1x`/`mab` i **NIE MA akcji `activate service-template CRITICAL_*` + `authorize`** (brak też `event aaa-available` do powrotu oraz `dead-criteria` + `automate-tester`)! W efekcie porty `closed` wpadają w całkowity blackout `Unauthorized` przy każdym zaniku WAN!'
        },
        'nac113-probe-session-state': {
          label: 'Sprawdź stan sesji zablokowanego portu dostępowego oraz flagi `access-session` na interfejsie',
          analysis:
            'Kluczowe potwierdzenie: `access-session closed` blokuje nieuwierzytelnione ramki, dopóki wewnątrz klasy `AAA_SVR_DOWN` nie wykona się jawne `authorize` + `service-template` (w tym `voice` dla telefonów IP!).'
        },
        'nac113-probe-local-dhcp': {
          label: 'Zweryfikuj lokalny serwer magazynowy WMS oraz zakres DHCP z `C9300-WH12-SW01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): lokalny WMS i DHCP są w pełni sprawne; ruch odpada na porcie dostępowym przełącznika w stanie `Unauthorized`.'
        },
        'nac113-probe-ise-local': {
          label: 'Sprawdź, czy w oddziale `WH-12` działa lokalna maszyna wirtualna ISE PSN',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): potwierdzenie awarii WAN podkreśla jedynie, dlaczego przeżywalność Catalyst IBNS 2.0 `Critical Auth` jest obowiązkowa dla oddziałów za WAN.'
        }
      },
      stage3Hypotheses: {
        'nac113-hyp-1': {
          label: '`ISE_CLOSED_POLICY` nie ma `activate service-template` + `authorize` w `AAA_SVR_DOWN_UNAUTHD_HOST` (dla domen Data i Voice), obsługi powrotu `event aaa-available` ani `dead-criteria`/`automate-tester`, co odcina porty closed podczas utraty WAN.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `show running-config` pokazuje, że `AAA_SVR_DOWN_UNAUTHD_HOST` kończy dot1x/mab bez żadnego `service-template` czy `authorize`.'
        },
        'nac113-hyp-2': {
          label: 'Przełączniki Catalyst 9300 nie przetrwają awarii RADIUS bez globalnego przejścia w `Monitor Mode` (`no access-session closed`).',
          feedback:
            'Obalone: IOS-XE IBNS 2.0 `Critical Auth` (`service-template CRITICAL_DATA` + `CRITICAL_VOICE` + `authorize` + `event aaa-available`) zachowuje aktywny tryb `closed`, wpuszczając ruch awaryjnie tylko wtedy, gdy wszystkie serwery RADIUS mają status `DEAD`.'
        },
        'nac113-hyp-3': {
          label: 'Lokalny DHCP snooping zaczął odrzucać pakiety z powodu przerwania WAN.',
          feedback:
            'Obalone: porty utknęły w stanie `Unauthorized` (`802.1X`), blokując cały ruch L2 jeszcze przed DHCP.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac113-act-safe': {
            label: 'Skonfiguruj przeżywalność IBNS 2.0 na `C9300-WH12-SW01`: zdefiniuj `service-template CRITICAL_DATA_ACCESS` (`vlan 88` / lokalny ograniczony ACL) oraz `service-template CRITICAL_VOICE_ACCESS` (`voice`), dodaj `radius-server dead-criteria time 5 tries 3` + `automate-tester` + `deadtime 5`, aktywuj Critical Auth (`authorize`) w `AAA_SVR_DOWN_UNAUTHD_HOST` + `AAA_SVR_DOWN_AUTHD_HOST` ORAZ dodaj `event aaa-available match-all` -> `clear-session`, aby porty samoczynnie powróciły do uwierzytelniania po powrocie WAN/ISE.',
            feedback:
              'Poprawne rozwiązanie: natychmiast przywraca działanie oddziału w trakcie awarii WAN, zachowując rygorystyczny tryb `closed` po powrocie serwerów PSN.'
          },
          'nac113-act-remove-closed': {
            label: 'Usuń na stałe `access-session closed` i `service-policy` ze wszystkich portów przełączników magazynowych.',
            feedback:
              'Narusza ograniczenie: trwale wyłącza kontrolę dostępu NAC nawet po odzyskaniu łącza WAN.'
          },
          'nac113-act-critical-no-aaa-avail': {
            label: 'Wdróż `Critical Auth` `authorize` BEZ `event aaa-available` ani `automate-tester`.',
            feedback:
              'Psuje powrót do pełnych zasad: końcówki wpuszczone w Critical Auth pozostaną nieuwierzytelnione w nieskończoność po przywróceniu WAN zamiast wrócić pod pełną kontrolę polityk ISE.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `CRITICAL_DATA_ACCESS` przypisuje poprawny lokalny `vlan` (lub lokalny `access-group` ACL zawężony do lokalnego WMS/Internetu zamiast pełnego obejścia), a `CRITICAL_VOICE_ACCESS` określa `voice`.',
          'Potwierdź, że konto `test-user` / `probe-ise` używane przez `automate-tester` jest oczekiwane w ISE MnT lub wpada w bezpieczną regułę sondy, aby nie wywoływać lawiny fałszywych alarmów.'
        ],
        riskWarning:
          'Bez `deadtime` + `automate-tester probe-on` przełącznik Catalyst NIGDY nie wykryje, że serwer PSN ze statusem `DEAD` wrócił online, dopóki użytkownik nie wyśle ruchu, przez co `event aaa-available` nie odpali się samoczynnie!',
        preventionSummary:
          'Nigdy nie wdrażaj trybu IBNS 2.0 `access-session closed` bez `event server-unreachable` (`Critical Auth` `service-template` dla Data/Voice) ORAZ `event server-alive reinitialize` w parze z szybkim `dead-criteria` i `automate-tester`.'
      }
    }
  );

  // 114. nac-sim-macsec-mka-mtu
  reg(
    'nac-sim-macsec-mka-mtu',
    {
      title: 'Міжкомутаторний 802.1AE MACsec: розбіжність ключів MKA CKN/CAK та чорна діра MTU через 32-байтний SecTAG+ICV',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 / 9500 IOS-XE 17.12 MACsec (802.1AE)',
      stage1: {
        ticketSummary:
          'Після ввімкнення міжкомутаторного `802.1AE` MACsec (`must-secure`) на 10G каналі темного волокна/EoMPLS між будівлями (`C9500-CORE` `Te1/0/10` <-> `C9300-BLDG6` `Te1/1/1`) лінк не переходить у стан `Secured` MKA (`Init`), ізолюючи Будівлю 6. Згодом у лабораторному тесті після вирівнювання ключів дрібні пінги проходили, але 1500B пакети даних і OSPF LSU мовчки зникали.',
        reportedTopology:
          '`C9500-CORE` (`Te1/0/10`, `mtu 1500`) <-> Операторський L2 Metro-канал (макс. кадр `1518B` untagged / `1522B` 802.1Q, або `9216B` за увімкненого jumbo) <-> `C9300-BLDG6` (`Te1/1/1`, `mtu 1500`), MKA PSK (`key-chain MACSEC_KC`).',
        initialConstraints:
          'Залишайте шифрування `must-secure` MACsec (`GCM-AES-256` або `GCM-AES-128`) обовʼязковим на міжбудівельному лінку; не повертайтеся до незашифрованого відкритого транзиту.'
      },
      stage2Probes: {
        'nac114-probe-mka-session': {
          label: 'Перевірити `show mka sessions`, `show key chain` і `show macsec interface` на обох комутаторах',
          analysis:
            'Високосигнальний доказ: першу несправність ізольовано — `CKN` (`key <id>`) і `cryptographic-algorithm` (`aes-256-cmac` проти `aes-128-cmac`) усередині `key chain MACSEC_KC` не збігаються на обох кінцях, утримуючи MKA в `INIT`, поки `must-secure` блокує 100% трафіку!'
        },
        'nac114-probe-mtu-overhead': {
          label: 'Перевірити накладні витрати MTU для 802.1AE SecTAG+ICV (`32B`) проти стелі L2-каналу оператора',
          analysis:
            'Високосигнальний доказ: пояснює другу відмову! MACsec додає **32 байти** (`16B SecTAG` + `16B ICV`) до кожного кадру Ethernet (`1518B + 32B = 1550B`). На стандартному L2-каналі Metro-E `1522B` звичайні `1500B` IP-пакети мовчки дропаються, доки L2-тракт не підтримуватиме `>= 1554B` (jumbo `9100B`) АБО на комутаторі не буде знижено L3 `ip mtu` (`1468B`)!'
        },
        'nac114-probe-dot1x-switch': {
          label: 'Перевірити `show dot1x all` на `C9500-CORE`',
          analysis:
            'Марна проба (+6 хв MTTR): міжкомутаторний транковий MACsec використовує MKA PSK (`key-chain`) незалежно від портового `dot1x`.'
        },
        'nac114-probe-stp-port': {
          label: 'Перевірити Spanning Tree `show spanning-tree interface Te1/0/10`',
          analysis:
            'Марна проба (+7 хв MTTR): кадри STP BPDU не можуть пройти, доки MKA не перейде у стан `Secured`.'
        }
      },
      stage3Hypotheses: {
        'nac114-hyp-1': {
          label: 'Подвійна несправність: розбіжність параметрів `key-chain` CKN/CAK/`aes-256-cmac` утримує MKA в `INIT` (блокуючи трафік під `must-secure`), А `32B` заголовок MACsec SecTAG+ICV перевищує ліміт L2-каналу `1522B` для 1500B IP-пакетів (`1550B` на дроті).',
          feedback:
            'Підтверджено доказами Етапу 2: `show mka sessions` показує розбіжність `CKN`/шифру в `INIT`, а інкапсуляція MACsec `32B` роздуває 1500B IP-пакети до `1550B` на каналі.'
        },
        'nac114-hyp-2': {
          label: 'ASIC UADP на Catalyst 9300 не підтримує апаратний MACsec на `Te1/1/1`.',
          feedback:
            'Спростовано: Catalyst 9300 нативно підтримує апаратний 256-бітний MACsec на лінійній швидкості на аплінках (`show macsec interface` підтверджує активність MACsec).'
        },
        'nac114-hyp-3': {
          label: 'Операторські L2-комутатори перехоплюють кадри MKA `01:80:c2:00:00:03`.',
          feedback:
            'Спростовано: якби оператор дропав кадри EAPOL, `C9500-CORE` бачив би 0 пірів, тоді як тут обидва кінці обмінюються MKA CKN і падають саме через невідповідність CKN/шифру.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac114-act-safe': {
            label: 'Уніфікувати ідентичний `key chain MACSEC_KC` (режим `macsec`, однаковий парної довжини hex `CKN` `key`, спільний `CAK` `key-string` і `cryptographic-algorithm aes-256-cmac`) та однаковий `mka policy MACSEC_POL` (`security-policy must-secure`, `macsec-cipher-suite gcm-aes-256`) на ОБОХ комутаторах `C9500-CORE` і `C9300-BLDG6`, І підняти L2 NNI MTU у оператора до `>= 1600B`/`9100B` (або тимчасово затиснути L3 `ip mtu 1468` + `ip tcp adjust-mss 1428`, якщо стеля оператора суворо 1522B).',
            feedback:
              'Правильне детерміністичне рішення: негайно переводить MKA у стан `Secured` (`GCM-AES-256`) та усуває приховані втрати через 32-байтний оверхед SecTAG+ICV.'
          },
          'nac114-act-should-secure': {
            label: 'Змінити `mka policy` на `should-secure` і видалити key-chain, щоб трафік пішов без шифрування.',
            feedback:
              'Порушує обмеження: відкочує канал до відкритого незашифрованого транзиту через зовнішнє метро-волокно.'
          },
          'nac114-act-raise-sw-only': {
            label: 'Виправити лише розбіжність CKN і встановити на комутаторі `system mtu 9198` без перевірки L2 MTU оператора чи обмеження IP MTU.',
            feedback:
              'Створює приховану jumbo чорну діру: MKA стає `Secured`, малі пінги проходять, але кожен IP-пакет `>1468B` (`1550B` із SecTAG+ICV) мовчки дропається всередині операторського комутатора `1522B`.'
          }
        },
        preconditions: [
          'Переконайтеся, що `key <CKN>` має парну кількість шістнадцяткових цифр (зазвичай 32 або 64 hex-символи), а `key-string` CAK складається з 64 hex-символів для `aes-256-cmac` (або 32 hex-символи для `aes-128-cmac`).',
          'Також перевірте, чи пропускає операторський канал EoMPLS/Metro-E локальні кадри `EAPOL` (`01:80:c2:00:00:03`), або чи потрібні налаштування L2CP-прозорості / `eapol destination-address`.'
        ],
        riskWarning:
          'Ніколи не змінюйте активний продукційний `key-chain` MACsec однією заміною ключа без перекриття інтервалів дії (`send-lifetime`/`accept-lifetime`), інакше робочий магістральний транк миттєво впаде до узгодження обох сторін.',
        preventionSummary:
          'Керуйте ключами MKA `key-chain` CKN/CAK між комутаторами через детерміністичні шаблони (парна довжина hex `key-id` і спільний шифр) та забезпечуйте MTU тракту >= `1532B` (`mtu 9100` на кампусних аплінках) під 32-байтний заголовок SecTAG+ICV.'
      }
    },
    {
      title: 'Międzyprzełącznikowy 802.1AE MACsec: niezgodność kluczy MKA CKN/CAK oraz czarna dziura MTU przez 32-bajtowy SecTAG+ICV',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 / 9500 IOS-XE 17.12 MACsec (802.1AE)',
      stage1: {
        ticketSummary:
          'Po włączeniu międzyprzełącznikowego `802.1AE` MACsec (`must-secure`) na łączu 10G dark-fiber/EoMPLS między budynkami (`C9500-CORE` `Te1/0/10` <-> `C9300-BLDG6` `Te1/1/1`) interfejs nigdy nie osiąga stanu `Secured` MKA (`Init`), izolując Budynek 6. Później w teście laboratoryjnym po zrównaniu kluczy małe pingi przechodziły, lecz pakiety 1500B i OSPF LSU ginęły bez śladu.',
        reportedTopology:
          '`C9500-CORE` (`Te1/0/10`, `mtu 1500`) <-> Operatorski obwód L2 Metro (maks. ramka `1518B` untagged / `1522B` 802.1Q lub `9216B` przy włączonym jumbo) <-> `C9300-BLDG6` (`Te1/1/1`, `mtu 1500`), MKA PSK (`key-chain MACSEC_KC`).',
        initialConstraints:
          'Utrzymaj szyfrowanie `must-secure` MACsec (`GCM-AES-256` lub `GCM-AES-128`) wymuszone na łączu między budynkami; nie wracaj do nieszyfrowanego ruchu otwartego.'
      },
      stage2Probes: {
        'nac114-probe-mka-session': {
          label: 'Sprawdź `show mka sessions`, `show key chain` oraz `show macsec interface` na obu przełącznikach',
          analysis:
            'Kluczowy dowód: wyizolowano pierwszą usterkę — `CKN` (`key <id>`) oraz `cryptographic-algorithm` (`aes-256-cmac` kontra `aes-128-cmac`) wewnątrz `key chain MACSEC_KC` nie są identyczne po obu stronach, co trzyma MKA w `INIT`, podczas gdy `must-secure` blokuje 100% ruchu!'
        },
        'nac114-probe-mtu-overhead': {
          label: 'Zweryfikuj narzut MTU dla 802.1AE SecTAG+ICV (`32B`) wobec limitu L2 obwodu operatorskiego',
          analysis:
            'Kluczowy dowód: wyjaśnia drugą awarię! MACsec dodaje **32 bajty** (`16B SecTAG` + `16B ICV`) do każdej ramki Ethernet (`1518B + 32B = 1550B`). Na standardowym obwodzie Metro-E `1522B` pakiety IP `1500B` są po cichu porzucane, dopóki ścieżka L2 nie obsłuży `>= 1554B` (jumbo `9100B`) LUB nie obniży się `ip mtu` warstwy L3 na przełączniku (`1468B`)!'
        },
        'nac114-probe-dot1x-switch': {
          label: 'Sprawdź `show dot1x all` na `C9500-CORE`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): trunkowy MACsec między przełącznikami używa klucza PSK MKA (`key-chain`), niezależnie od portowego `dot1x`.'
        },
        'nac114-probe-stp-port': {
          label: 'Sprawdź Spanning Tree `show spanning-tree interface Te1/0/10`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): ramki STP BPDU nie przejdą, dopóki MKA nie osiągnie stanu `Secured`.'
        }
      },
      stage3Hypotheses: {
        'nac114-hyp-1': {
          label: 'Podwójna usterka: niezgodność parametrów `key-chain` CKN/CAK/`aes-256-cmac` trzyma MKA w `INIT` (blokując ruch przy `must-secure`), ORAZ `32B` narzut MACsec SecTAG+ICV powoduje, że pakiety IP 1500B (`1550B` na kablu) przekraczają limit `1522B` łącza L2.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `show mka sessions` wykazuje niezgodny `CKN`/szyfr w `INIT`, a `32B` enkapsulacji MACsec powiększa pakiety IP 1500B do rozmiaru `1550B` w sieci.'
        },
        'nac114-hyp-2': {
          label: 'Układ ASIC UADP przełącznika Catalyst 9300 nie wspiera sprzętowego MACsec na `Te1/1/1`.',
          feedback:
            'Obalone: Catalyst 9300 natywnie obsługuje sprzętowe 256-bitowe szyfrowanie MACsec z pełną prędkością linii na uplinkach (`show macsec interface` potwierdza włączony MACsec).'
        },
        'nac114-hyp-3': {
          label: 'Przełączniki operatorskie L2 metro przechwytują ramki MKA `01:80:c2:00:00:03`.',
          feedback:
            'Obalone: gdyby operator odrzucał ramki EAPOL, `C9500-CORE` widziałby 0 peerów, podczas gdy tutaj obie strony wymieniły MKA CKN i rozbiły się na niezgodności CKN/szyfru.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac114-act-safe': {
            label: 'Ujednolić identyczny `key chain MACSEC_KC` (tryb `macsec`, parzysta długość hex `CKN` `key`, zgodny `CAK` `key-string` oraz `cryptographic-algorithm aes-256-cmac`) i pasującą `mka policy MACSEC_POL` (`security-policy must-secure`, `macsec-cipher-suite gcm-aes-256`) na OBU `C9500-CORE` i `C9300-BLDG6`, ORAZ podnieś MTU L2 NNI operatora do `>= 1600B`/`9100B` (lub tymczasowo zawęź L3 `ip mtu 1468` + `ip tcp adjust-mss 1428`, jeśli limit L2 operatora wynosi sztywno 1522B).',
            feedback:
              'Poprawne rozwiązanie: natychmiast wprowadza MKA w stan `Secured` (`GCM-AES-256`) i eliminuje ciche zrzucanie pakietów przez 32-bajtowy narzut SecTAG+ICV.'
          },
          'nac114-act-should-secure': {
            label: 'Zmień `mka policy` na `should-secure` i usuń key-chain, aby ruch płynął bez szyfrowania.',
            feedback:
              'Narusza ograniczenie: spada do jawnego, nieszyfrowanego tranzytu przez zewnętrzny obwód światłowodowy metro.'
          },
          'nac114-act-raise-sw-only': {
            label: 'Napraw wyłącznie niezgodność CKN i ustaw `system mtu 9198` na przełączniku bez weryfikacji MTU L2 operatora ani ograniczenia IP MTU.',
            feedback:
              'Tworzy ukrytą czarną dziurę jumbo: MKA osiąga `Secured`, małe pingi przechodzą, lecz każdy pakiet IP `>1468B` (`1550B` z SecTAG+ICV) ginie po cichu w przełączniku operatora `1522B`.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `key <CKN>` ma parzystą liczbę cyfr szesnastkowych (zwykle 32 lub 64 znaki hex), a `key-string` CAK ma 64 znaki hex dla `aes-256-cmac` (lub 32 znaki hex dla `aes-128-cmac`).',
          'Sprawdź też, czy łącze operatorskie EoMPLS/Metro-E przepuszcza ramki link-local `EAPOL` (`01:80:c2:00:00:03`) lub czy wymaga przezroczystości L2CP / strojenia `eapol destination-address`.'
        ],
        riskWarning:
          'Nigdy nie edytuj aktywnego produkcyjnego `key-chain` MACsec pojedynczą podmianą klucza bez nakładających się okien ważności (`send-lifetime`/`accept-lifetime`), inaczej działający trunk zerwie połączenie natychmiast do czasu uzgodnienia obu stron.',
        preventionSummary:
          'Zarządzaj kluczami MKA `key-chain` CKN/CAK między przełącznikami za pomocą deterministycznych szablonów (zgodna długość hex `key-id` i szyfr) oraz zapewnij MTU ścieżki >= `1532B` (`mtu 9100` na uplinkach kampusowych) dla 32-bajtowego narzutu SecTAG+ICV.'
      }
    }
  );

  // 115. nac-sim-host-macsec-hub
  reg(
    'nac-sim-host-macsec-hub',
    {
      title: 'Клієнтський 802.1AE MACsec відмовляє за несанкціонованим некерованим настільним міні-комутатором',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / AnyConnect Host MACsec',
      stage1: {
        ticketSummary:
          'Порти керівництва фінансового департаменту на `C9300-EXEC-SW01` вимагають клієнтського `802.1AE` MACsec (`EAP-TLS` + `MKA` через AnyConnect NAM, `must-secure`). Троє трейдерів підключили свої ноутбуки та настільний принтер в одну настінну розетку через некерований 5-портовий настільний міні-комутатор — усі три пристрої миттєво втратили мережу (`MKA Timeout`), хоча пряме підключення одного ноутбука в ту саму розетку працює бездоганно.',
        reportedTopology:
          'Ноутбуки трейдерів + принтер -> Некерований 5-портовий настільний світч -> Настінна розетка `Gi1/0/19` (`C9300-EXEC-SW01`, `macsec` + `mka policy HOST_MUST_SEC`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Залишайте клієнтський MACsec `must-secure` активним на портах Executive Finance; не допускайте нешифрованих пристроїв у торговельний VLAN Finance.'
      },
      stage2Probes: {
        'nac115-probe-mka-macs': {
          label: 'Перевірити `show mka sessions`, `show mac address-table` і `show authentication sessions` на `Gi1/0/19`',
          analysis:
            'Високосигнальний доказ: за стандартом IEEE 802.1D мости та некеровані комутатори **поглинають і відкидають link-local кадри `01:80:c2:00:00:03` (`EAPOL` / `MKA` MKPDU)** без пересилання далі! І навіть якби `EAPOL` проходив мостом, `802.1AE` MACsec працює суворо **hop-by-hop** (точка-точка L2 між одним хостом і одним портом MACsec) і не може шифрувати мультихостовий трафік за некерованим комутатором!'
        },
        'nac115-probe-anyconnect-nam': {
          label: 'Перевірити журнали MKA в AnyConnect Network Access Manager (NAM) на ноутбуці Trader-1',
          analysis:
            'Високосигнальне підтвердження: ноутбук бачить фізичний Link Up від настільного міні-комутатора, надсилає `EAPOL-Start` (`01:80:c2:00:00:03`), але некерований міні-світч мовчки його знищує.'
        },
        'nac115-probe-ise-cert': {
          label: 'Перевірити Live Logs `ISE-PSN-01` для MAC-адреси Trader-1 `3aa1.22b0.0011`',
          analysis:
            'Марна проба (+6 хв MTTR): ISE не може автентифікувати пристрій, чиї кадри EAPoL не виживають за некерованим настільним світчем.'
        },
        'nac115-probe-cable-tdr': {
          label: 'Запустити `test cable-diagnostics tdr interface Gi1/0/19`',
          analysis:
            'Марна проба (+7 хв MTTR): кабель рівня 1 справний; винуватцем є некерований L2 міні-комутатор, що поглинає кадри EAPOL/MKA.'
        }
      },
      stage3Hypotheses: {
        'nac115-hyp-1': {
          label: 'Несанкціонований некерований 5-портовий настільний міні-комутатор поглинає link-local кадри `01:80:c2:00:00:03` EAPOL/MKA згідно з IEEE 802.1D і порушує принцип точка-точка hop-by-hop для клієнтського `802.1AE` MACsec.',
          feedback:
            'Підтверджено доказами Етапу 2: на `Gi1/0/19` вивчено 3 MAC-адреси, `show mka sessions` показує 0 MKA-сесій, а NAM не отримує жодної відповіді EAPOL.'
        },
        'nac115-hyp-2': {
          label: 'В ISE `Allowed Protocols` вимкнено генерацію ключів MKA (експорт `MSK`).',
          feedback:
            'Спростовано: пряме підключення одного ноутбука трейдера до розетки працює чисто, а з-за міні-комутатора до ISE не дійшло жодного RADIUS-запиту.'
        },
        'nac115-hyp-3': {
          label: 'На порту Catalyst 9300 `Gi1/0/19` закінчилися апаратні слоти SA для MACsec.',
          feedback:
            'Спростовано: `show mka sessions` фіксує нуль кадрів MKA, що досягли `Gi1/0/19`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac115-act-safe': {
            label: 'Негайно прибрати несанкціонований некерований настільний міні-комутатор і підключити кожен ноутбук трейдера напряму в окрему розетку `Gi1/0/x` (або встановити керований компактний комутатор Catalyst `C9200CX` із підтримкою MACsec на аплінку й портовим host 802.1X/MACsec, якщо розетка лише одна), а також увімкнути `single-host` / `port-security` на портах MACsec `must-secure` для виявлення підкинутих хабів.',
            feedback:
              'Правильне детерміністичне рішення: відновлює пряму суміжність точка-точка `802.1AE` EAPOL/MKA між кожним фінансовим ноутбуком і керованим портом MACsec без послаблення шифрування.'
          },
          'nac115-act-mab-hub': {
            label: 'Вимкнути клієнтський MACsec (`no macsec`) і додати всі три MAC-адреси в MAB на `Gi1/0/19`.',
            feedback:
              'Порушує обмеження: пускає фінансовий торговельний трафік відкритим текстом по кабелю та залишає некерований несанкціонований хаб під столом.'
          },
          'nac115-act-should-sec': {
            label: 'Перевести `mka policy` на `Gi1/0/19` у режим `should-secure` з `multi-auth` у надії, що MKA пройде крізь некерований комутатор.',
            feedback:
              'Небезпечно й все одно не шифрує: некерований світч відкидає `01:80:c2:00:00:03`, змушуючи `should-secure` мовчки деградувати до відкритого нешифрованого трафіку.'
          }
        },
        preconditions: [
          'Переконайтеся, що додаткові розведені розетки на робочому столі керівництва напряму приходять на `C9300-EXEC-SW01` (або підготуйте керований компактний комутатор `C9200CX` із ліцензією MACsec).',
          'Для настільних принтерів без підтримки 802.1AE MKA скросуйте принтер в окремий ізольований порт IoT/Printer, а не спільно з портом робочої станції Finance `must-secure`.'
        ],
        riskWarning:
          'Ніколи не застосовуйте `should-secure` на фінансових портах із комплаєнс-вимогами — зловмисник або випадковий некерований міні-комутатор непомітно знизить режим до відкритого тексту без жодного аларму про збій.',
        preventionSummary:
          'Забезпечуйте пряме кабельне зʼєднання `1:1` порт-пристрій для клієнтського `802.1AE` MACsec (`must-secure`), контролюйте несанкціоновані міні-світчі через CDP/LLDP/лічильники MAC і використовуйте керовані MACsec-комутатори за браку розеток.'
      }
    },
    {
      title: 'Kliencki 802.1AE MACsec zawodzi za nieautoryzowanym niezarządzanym mini-switchem biurkowym',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / AnyConnect Host MACsec',
      stage1: {
        ticketSummary:
          'Porty działu Executive Finance na `C9300-EXEC-SW01` wymuszają kliencki `802.1AE` MACsec (`EAP-TLS` + `MKA` przez AnyConnect NAM, `must-secure`). Trzej traderzy podpięli swoje laptopy i drukarkę biurkową do jednego gniazda ściennego przez niezarządzany 5-portowy mini-switch biurkowy — wszystkie trzy urządzenia natychmiast wypadły z sieci (`MKA Timeout`), mimo że podłączenie jednego laptopa bezpośrednio do gniazda działa bezbłędnie.',
        reportedTopology:
          'Laptopy traderów + drukarka -> Niezarządzany 5-portowy switch biurkowy -> Gniazdo ścienne `Gi1/0/19` (`C9300-EXEC-SW01`, `macsec` + `mka policy HOST_MUST_SEC`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Zachowaj aktywny host MACsec `must-secure` na portach Executive Finance; nie dopuszczaj nieszyfrowanych urządzeń do handlowego VLAN-u Finance.'
      },
      stage2Probes: {
        'nac115-probe-mka-macs': {
          label: 'Sprawdź `show mka sessions`, `show mac address-table` oraz `show authentication sessions` na `Gi1/0/19`',
          analysis:
            'Kluczowy dowód: zgodnie ze standardem IEEE 802.1D mosty i niezarządzane przełączniki **pochłaniają i porzucają ramki link-local `01:80:c2:00:00:03` (`EAPOL` / `MKA` MKPDU)** bez przekazywania ich dalej! Nawet gdyby `EAPOL` przechodził przez most, `802.1AE` MACsec działa ściśle **hop-by-hop** (punkt-punkt L2 między jednym hostem a jednym portem MACsec) i nie szyfruje ruchu wielu hostów za niezarządzanym przełącznikiem!'
        },
        'nac115-probe-anyconnect-nam': {
          label: 'Sprawdź logi MKA w AnyConnect Network Access Manager (NAM) na laptopie Trader-1',
          analysis:
            'Kluczowe potwierdzenie: laptop widzi fizyczne podniesienie łącza (Link Up) z biurkowego mini-switcha, wysyła `EAPOL-Start` (`01:80:c2:00:00:03`), a głupi mini-switch po cichu je odrzuca.'
        },
        'nac115-probe-ise-cert': {
          label: 'Sprawdź Live Logs na `ISE-PSN-01` dla adresu MAC Trader-1 `3aa1.22b0.0011`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE nie może uwierzytelnić urządzenia, którego ramki EAPoL nigdy nie przetrwają przejścia przez niezarządzany switch biurkowy.'
        },
        'nac115-probe-cable-tdr': {
          label: 'Uruchom `test cable-diagnostics tdr interface Gi1/0/19`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): okablowanie warstwy 1 jest sprawne; winowajcą jest niezarządzany mini-switch L2 pochłaniający ramki EAPOL/MKA.'
        }
      },
      stage3Hypotheses: {
        'nac115-hyp-1': {
          label: 'Nieautoryzowany niezarządzany 5-portowy mini-switch biurkowy pochłania ramki link-local `01:80:c2:00:00:03` EAPOL/MKA zgodnie z IEEE 802.1D i łamie zasadę punkt-punkt hop-by-hop klienckiego `802.1AE` MACsec.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: na `Gi1/0/19` widać 3 adresy MAC, `show mka sessions` pokazuje 0 sesji MKA, a NAM nie otrzymuje żadnej odpowiedzi EAPOL.'
        },
        'nac115-hyp-2': {
          label: 'ISE `Allowed Protocols` wyłączył generowanie kluczy MKA (eksport `MSK`).',
          feedback:
            'Obalone: podpięcie jednego laptopa tradera bezpośrednio do gniazda ściennego działa czysto, a zza mini-switcha do ISE nie dotarło ani jedno żądanie RADIUS.'
        },
        'nac115-hyp-3': {
          label: 'Na porcie `Gi1/0/19` przełącznika Catalyst 9300 zabrakło sprzętowych slotów SA MACsec.',
          feedback:
            'Obalone: `show mka sessions` pokazuje zero ramek MKA, które w ogóle dotarły do `Gi1/0/19`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac115-act-safe': {
            label: 'Natychmiast usuń nieautoryzowany niezarządzany mini-switch biurkowy i podłącz każdy laptop tradera bezpośrednio do dedykowanego gniazda `Gi1/0/x` (lub zainstaluj zarządzany kompaktowy przełącznik Catalyst `C9200CX` z szyfrowanym uplinkiem MACsec oraz per-portowym host 802.1X/MACsec, jeśli dostępne jest tylko jedno gniazdo), a także wymuś `single-host` / `port-security` na portach MACsec `must-secure`, aby wykrywać nieautoryzowane huby.',
            feedback:
              'Poprawne rozwiązanie: przywraca bezpośrednią relację punkt-punkt `802.1AE` EAPOL/MKA pomiędzy każdym laptopem Finance a zarządzanym portem MACsec bez zrywania szyfrowania.'
          },
          'nac115-act-mab-hub': {
            label: 'Wyłącz host MACsec (`no macsec`) i dodaj wszystkie trzy adresy MAC do MAB na `Gi1/0/19`.',
            feedback:
              'Narusza ograniczenie: puszcza ruch handlowy Finance otwartym tekstem w sieci przewodowej i zostawia niezarządzany nieautoryzowany hub na biurku.'
          },
          'nac115-act-should-sec': {
            label: 'Zmień `mka policy` na `Gi1/0/19` na `should-secure` z `multi-auth`, licząc na przejście MKA przez niezarządzany switch.',
            feedback:
              'Niebezpieczne i nadal nie szyfruje: głupi switch porzuca `01:80:c2:00:00:03`, zmuszając `should-secure` do cichego zejścia w dół do nieszyfrowanego tekstu jawnego.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy dodatkowe okablowane gniazda na biurku Executive trafiają bezpośrednio do `C9300-EXEC-SW01` (lub przygotuj zarządzany kompaktowy przełącznik `C9200CX` z licencją MACsec).',
          'Dla drukarek biurkowych nieobsługujących 802.1AE MKA przełącz drukarkę na dedykowany odizolowany port IoT/Printer zamiast współdzielenia gniazda roboczego Finance `must-secure`.'
        ],
        riskWarning:
          'Nigdy nie wdrażaj `should-secure` na portach Finance objętych wymogami zgodności — atakujący lub przypadkowy niezarządzany hub po cichu zdegraduje szyfrowanie do tekstu jawnego bez wywołania alarmu awarii.',
        preventionSummary:
          'Wymuszaj bezpośrednie okablowanie `1:1` port-host dla klienckiego `802.1AE` MACsec (`must-secure`), audytuj nieautoryzowane mini-switche przez CDP/LLDP/liczniki MAC i wdrażaj zarządzane przełączniki MACsec tam, gdzie brakuje gniazd.'
      }
    }
  );
})();
