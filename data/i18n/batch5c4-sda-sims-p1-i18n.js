// Batch 5C.4 Cisco SD-Access 4-Stage Troubleshooting Simulator Localization (Part 1: Scenarios 191–204)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and reg().
// Preserves CLI commands, JSON keys, IP addresses, protocol names, RFCs, port numbers, and Cisco acronyms in English.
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

  // 191
  reg(
    'sda-sim-isis-underlay-mtu-mismatch',
    {
      title: 'Аплінк Fabric Edge фізично активний, але сусідство IS-IS в underlay залишається в стані INIT',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після заміни несправного аплінка SFP28 на `FE-B2-03` (`TenGigabitEthernet1/1/1`) канал показує `up/up`, але `FE-B2-03` не має звʼязку з Control Plane `CP-01` (`10.250.0.10`) через underlay, і жоден кінцевий пристрій на 3-му поверсі не реєструється в LISP.',
        reportedTopology:
          '`FE-B2-03 (Lo0 10.250.0.33, Te1/1/1)` <-> `10.250.10.12/30` <-> `INT-DIST-01 (Lo0 10.250.0.2, Te1/0/12)` -> `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Не знижуйте MTU underlay фабрики до `1500` і не вимикайте `hello padding` як постійний обхідний шлях; збережіть jumbo-кадри VXLAN-GPO (`9100` байт).'
      },
      stage2Probes: {
        'sda191-probe-isis-nbr': {
          label: 'Перевірити стан сусідства IS-IS і помилки hello padding на `FE-B2-03` та `INT-DIST-01`',
          analysis:
            'Високосигнальна ізоляція кореневої причини (+2 хв MTTR): IS-IS доповнює L2 IIH hello до розміру MTU інтерфейсу (`clns mtu`). `INT-DIST-01` надсилає hello з доповненням до 9100 байт, які `FE-B2-03` (`MTU 1500`) мовчки відкидає, утримуючи сусідство в `INIT`.'
        },
        'sda191-probe-system-mtu': {
          label: 'Перевірити глобальний `system mtu` і робочу конфігурацію на `FE-B2-03` на наявність ручного перевизначення',
          analysis:
            'Підтверджувальна перевірка (+3 хв MTTR): глобальний system MTU дорівнює `9100`, але під час заміни SFP на інтерфейсі було явно вставлено застарілі `mtu 1500` і `clns mtu 1500`.'
        },
        'sda191-probe-lisp-session': {
          label: 'Вивести `show lisp session` на `CP-01` до перевірки маршрутизації underlay',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): LISP не може піднятися без досяжності Loopback0 в underlay. Завжди спершу перевіряйте MTU L1/L2 і стан сусідства IS-IS, а потім досліджуйте control plane оверлею.'
        }
      },
      stage3Hypotheses: {
        'sda191-hyp-1': {
          label: 'Інтерфейсні команди `mtu 1500` / `clns mtu 1500` на `FE-B2-03` `Te1/1/1` не збігаються з `INT-DIST-01` (`9100`), через що доповнені IS-IS hello відкидаються і сусідство застрягає в `INIT`.',
          feedback:
            'Точний збіг: `show isis neighbors` у стані `INIT` за `MTU 1500` проти `MTU 9100` — це класична невідповідність IS-IS hello padding на P2P-лінках Catalyst 9300/9500 у SD-Access.'
        },
        'sda191-hyp-2': {
          label: 'Невідповідність зон IS-IS Level-1 проти Level-2 через помилкову адресу `net` на `INT-DIST-01`.',
          feedback:
            'Спростовано: `INT-DIST-01` уже формує сусідства `L2` з іншими вузлами Edge, а розбіжність MTU лінка напряму пояснює втрату пакетів IIH.'
        },
        'sda191-hyp-3': {
          label: 'Catalyst Center передав невалідний ключ автентифікації LISP на `FE-B2-03`.',
          feedback:
            'Спростовано: збій починається в underlay (`IS-IS INIT`), задовго до запуску автентифікації LISP Pub/Sub.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda191-act-safe': {
            label: 'Прибрати зайві перевизначення `mtu 1500` і `clns mtu 1500` на `FE-B2-03` `Te1/1/1`, щоб значення відповідало `9100` на `INT-DIST-01`, перевірити перехід IS-IS в `UP`, а потім підтвердити ping на Loopback0 (`size 8972 df-bit`) і стан LISP Pub/Sub `Up`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює симетричний MTU underlay `9100` байт, потрібний як для доповнених hello IS-IS, так і для інкапсуляції VXLAN-GPO.'
          },
          'sda191-act-no-pad': {
            label: 'Застосувати `no isis hello padding` з обох боків, щоб IS-IS піднявся, залишивши `FE-B2-03` із `MTU 1500`.',
            feedback:
              'Небезпечний антипатерн: приховує розбіжність MTU, тож IS-IS переходить у `UP`, але data plane мовчки створює blackhole для jumbo-пакетів VXLAN-GPO і сесій TLS.'
          },
          'sda191-act-lower-core': {
            label: 'Знизити MTU на `INT-DIST-01` `Te1/0/12` до `1500`, щоб узгодити з `FE-B2-03`.',
            feedback:
              'Порушує обмеження: спричиняє фрагментацію/DF-bit blackhole для оверлейних кадрів VXLAN-GPO (1500 байт корисного навантаження + 50–54 байти інкапсуляції).'
          }
        },
        preconditions: [
          'Переконайтеся, що глобальний `system mtu` дорівнює `9100` на обох вузлах `FE-B2-03` і `INT-DIST-01`.',
          'Перевірте, що оптичний транспорт/патч-лінія підтримує щонайменше `9100`–`9216` байт наскрізно.'
        ],
        riskWarning:
          'Зміна MTU інтерфейсу на активному аплінку Catalyst 9300/9500 може короткочасно скинути сусідство IS-IS і спричинити реконвергенцію трафіку ECMP (~1–2 секунди з BFD).',
        preventionSummary:
          'Закріплюйте `mtu 9100` / `clns mtu 9100` через шаблони underlay у Catalyst Center і передперемикальні аудити відповідності; ніколи не вимикайте IS-IS hello padding у фабриках SD-Access.'
      }
    },
    {
      title: 'Uplink Fabric Edge fizycznie podniesiony, lecz sąsiedztwo IS-IS w underlay utknęło w stanie INIT',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wymianie uszkodzonego uplinku SFP28 na `FE-B2-03` (`TenGigabitEthernet1/1/1`) łącze pokazuje `up/up`, ale `FE-B2-03` nie osiąga Control Plane `CP-01` (`10.250.0.10`) przez underlay i żadne urządzenie końcowe na 3. piętrze nie rejestruje się w LISP.',
        reportedTopology:
          '`FE-B2-03 (Lo0 10.250.0.33, Te1/1/1)` <-> `10.250.10.12/30` <-> `INT-DIST-01 (Lo0 10.250.0.2, Te1/0/12)` -> `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Nie obniżaj MTU underlay fabryki do `1500` ani nie wyłączaj `hello padding` jako stałego obejścia; zachowaj ramki jumbo VXLAN-GPO (`9100` bajtów).'
      },
      stage2Probes: {
        'sda191-probe-isis-nbr': {
          label: 'Sprawdź stan sąsiedztwa IS-IS oraz błędy hello padding na `FE-B2-03` i `INT-DIST-01`',
          analysis:
            'Izolacja przyczyny o wysokim sygnale (+2 min MTTR): IS-IS dopełnia pakiety L2 IIH hello do MTU interfejsu (`clns mtu`). `INT-DIST-01` wysyła hello dopełnione do 9100 bajtów, które `FE-B2-03` (`MTU 1500`) po cichu odrzuca, blokując sąsiedztwo w stanie `INIT`.'
        },
        'sda191-probe-system-mtu': {
          label: 'Sprawdź globalne `system mtu` oraz konfigurację bieżącą na `FE-B2-03` pod kątem ręcznego nadpisania',
          analysis:
            'Potwierdzenie pomocnicze (+3 min MTTR): globalne system MTU wynosi `9100`, lecz podczas wymiany SFP na interfejsie wklejono przestarzałe wpisy `mtu 1500` i `clns mtu 1500`.'
        },
        'sda191-probe-lisp-session': {
          label: 'Sprawdź `show lisp session` na `CP-01` przed weryfikacją routingu underlay',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): LISP nie wstanie bez osiągalności Loopback0 w underlay. Zawsze najpierw weryfikuj MTU warstwy 1/2 oraz stan sąsiedztwa IS-IS przed sprawdzaniem płaszczyzny sterowania overlay.'
        }
      },
      stage3Hypotheses: {
        'sda191-hyp-1': {
          label: 'Wpisy na poziomie interfejsu `mtu 1500` / `clns mtu 1500` na `FE-B2-03` `Te1/1/1` nie zgadzają się z `INT-DIST-01` (`9100`), powodując odrzucanie dopełnionych hello IS-IS i utrzymując sąsiedztwo w `INIT`.',
          feedback:
            'Dokładne dopasowanie: `show isis neighbors` zablokowane w stanie `INIT` przy `MTU 1500` kontra `MTU 9100` to klasyczna niezgodność IS-IS hello padding na łączach P2P Catalyst 9300/9500 w SD-Access.'
        },
        'sda191-hyp-2': {
          label: 'Niezgodność obszarów IS-IS Level-1 kontra Level-2 spowodowana błędnym adresem `net` na `INT-DIST-01`.',
          feedback:
            'Obalone: `INT-DIST-01` zestawia już sąsiedztwa `L2` z innymi węzłami Edge, a niezgodność MTU na łączu bezpośrednio wyjaśnia odrzucane pakiety IIH.'
        },
        'sda191-hyp-3': {
          label: 'Catalyst Center wypchnął nieprawidłowy klucz uwierzytelniania LISP do `FE-B2-03`.',
          feedback:
            'Obalone: awaria zaczyna się w underlay (`IS-IS INIT`), na długo przed uruchomieniem uwierzytelniania LISP Pub/Sub.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda191-act-safe': {
            label: 'Usuń błędne nadpisania `mtu 1500` i `clns mtu 1500` na `FE-B2-03` `Te1/1/1`, aby dopasować do `9100` na `INT-DIST-01`, zweryfikuj przejście IS-IS do `UP`, a następnie potwierdź ping do Loopback0 (`size 8972 df-bit`) i stan LISP Pub/Sub `Up`.',
            feedback:
              'Zatwierdzona deterministyczna poprawka: przywraca symetryczne MTU underlay `9100` bajtów wymagane zarówno dla dopełnionych hello IS-IS, jak i enkapsulacji VXLAN-GPO.'
          },
          'sda191-act-no-pad': {
            label: 'Zastosuj `no isis hello padding` po obu stronach, aby IS-IS wstał, pozostawiając `FE-B2-03` na `MTU 1500`.',
            feedback:
              'Niebezpieczny antywzorzec: ukrywa niezgodność MTU, więc IS-IS przechodzi w `UP`, ale data plane po cichu tworzy blackhole dla pakietów jumbo VXLAN-GPO i sesji TLS.'
          },
          'sda191-act-lower-core': {
            label: 'Obniż MTU na `INT-DIST-01` `Te1/0/12` do `1500`, aby dopasować do `FE-B2-03`.',
            feedback:
              'Narusza ograniczenie: wprowadza fragmentację/DF-bit blackhole dla ramek overlay VXLAN-GPO (1500 bajtów ładunku + 50–54 bajty enkapsulacji).'
          }
        },
        preconditions: [
          'Potwierdź, że globalne `system mtu` wynosi `9100` na obu węzłach `FE-B2-03` i `INT-DIST-01`.',
          'Sprawdź, czy tor optyczny/krosowanie wspiera co najmniej `9100`–`9216` bajtów end-to-end.'
        ],
        riskWarning:
          'Zmiana MTU interfejsu na aktywnym uplinku Catalyst 9300/9500 może krótko zrestartować sąsiedztwo IS-IS i spowodować rekonwergencję ruchu ECMP (~1–2 sekundy z BFD).',
        preventionSummary:
          'Wymuszaj `mtu 9100` / `clns mtu 9100` przez szablony underlay Catalyst Center i audyty zgodności przed przełączeniem; nigdy nie omijaj IS-IS hello padding w fabrykach SD-Access.'
      }
    }
  );

  // 192
  reg(
    'sda-sim-isis-duplicate-net-loopback',
    {
      title: 'Періодичні втрати пакетів і флапінг маршрутів між двома новими комутаторами Fabric Edge',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після ручної підготовки двох комутаторів Catalyst 9300 Edge (`FE-B4-01` і `FE-B4-02`) із клонованого фрагмента конфігурації обидва відпадають від `CP-01` кожні кілька секунд, а клієнти корпусу Building 4 зазнають випадкових обривів.',
        reportedTopology:
          '`FE-B4-01 (Lo0 10.250.0.41)` & `FE-B4-02 (Lo0 10.250.0.41)` -> `INT-DIST-02` -> `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Збережіть безперервну роботу кінцевих пристроїв Building 4 на `FE-B4-01`; змініть адресацію лише на помилково клонованому комутаторі `FE-B4-02` із затвердженого пулу IPAM.'
      },
      stage2Probes: {
        'sda192-probe-isis-log': {
          label: 'Перевірити syslog і базу даних IS-IS на `INT-DIST-02` та обох комутаторах Edge',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва комутатори `FE-B4-01` і `FE-B4-02` мають однаковий IP Loopback0 `10.250.0.41` І однаковий IS-IS NET `49.0001.0102.5000.0041.00`, що викликає безперервні війни LSP purge/sequence-number та blackhole для RLOC.'
        },
        'sda192-probe-lisp-rloc': {
          label: 'Перевірити реєстрації RLOC у LISP Map-Server із `10.250.0.41` на `CP-01`',
          analysis:
            'Підтверджувальні докази (+3 хв MTTR): обидва комутатори встановлюють сесії LISP Pub/Sub з абсолютно однакового RLOC (`10.250.0.41`), постійно скидаючи один одного.'
        },
        'sda192-probe-poe': {
          label: 'Перевірити бюджет PoE і стан блоків живлення на `FE-B4-02`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): апаратне живлення в нормі; швидкі скидання control plane через однакові IP/NET мають суто логічний характер.'
        }
      },
      stage3Hypotheses: {
        'sda192-hyp-1': {
          label: 'Ручне клонування конфігурації надало `FE-B4-02` абсолютно такі самі Loopback0 IP (`10.250.0.41`) та IS-IS NET (`49.0001.0102.5000.0041.00`), як у `FE-B4-01`, викликаючи конфлікти LSP і колізії сесій RLOC.',
          feedback:
            'Підтверджено повідомленням `%CLNS-4-SYSID_CONFLICT` на `INT-DIST-02` та ідентичними значеннями Loopback0/NET на обох комутаторах Edge.'
        },
        'sda192-hyp-2': {
          label: 'Дублікат MAC-адреси на трансиверах SFP аплінка спричинив флапінг CAM-таблиці.',
          feedback:
            'Спростовано: аплінки є маршрутизованими L3 P2P-інтерфейсами (`no switchport`), а syslog прямо повідомляє про колізію IS-IS system ID.'
        },
        'sda192-hyp-3': {
          label: 'На `INT-DIST-02` випадково виставили біт IS-IS overload-bit.',
          feedback:
            'Спростовано: overload-bit запобігає транзитній маршрутизації через вузол, але не викликає попереджень про дублікат system ID або флапінг сесій LISP.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda192-act-safe': {
            label: 'Призначити унікальний Loopback0 `10.250.0.42/32` і відповідний унікальний IS-IS NET `49.0001.0102.5000.0042.00` на `FE-B4-02`, очистити сусідів IS-IS на `FE-B4-02`, а потім повторно синхронізувати `FE-B4-02` в інвентарі Catalyst Center і перевірити незалежну реєстрацію обох RLOC.',
            feedback:
              'Правильне виправлення: відокремлює помилково клонований комутатор за допомогою унікальних Loopback0 RLOC і IS-IS System ID, не зачіпаючи `FE-B4-01`.'
          },
          'sda192-act-shutdown-b401': {
            label: 'Залишити `FE-B4-01` назавжди вимкненим і перенести його кабелі на `FE-B4-02`.',
            feedback:
              'Порушує операційне обмеження: створює зайвий простій на здоровому `FE-B4-01` замість виправлення клонованої ідентичності на `FE-B4-02`.'
          },
          'sda192-act-change-area': {
            label: 'Змінити лише префікс зони IS-IS на `FE-B4-02` із `49.0001` на `49.0002`, залишивши `10.250.0.41` і System ID `0102.5000.0041`.',
            feedback:
              'Некоректне виправлення: L2 IS-IS усе одно вимагає глобально унікальних System ID, а дубльований Loopback0 `10.250.0.41` і далі ламає унікальність RLOC для LISP/VXLAN.'
          }
        },
        preconditions: [
          'Зарезервуйте `10.250.0.42/32` в IPAM і переконайтеся, що в `10.250.0.0/24` немає жодних збігів ARP/маршрутів.',
          'Заплануйте коротке вікно робіт із консольним доступом для `FE-B4-02`, оскільки зміна Loopback0 обірве його SSH/керуючу сесію.'
        ],
        riskWarning:
          'Редагування NET у `router isis` на активному вузлі перезапускає процес IS-IS і скидає всі сусідства на `FE-B4-02`. Завжди виконуйте цю дію через консоль або out-of-band керування.',
        preventionSummary:
          'Завжди вводьте нові вузли фабрики через LAN Automation або параметризовані шаблони Jinja/Terraform, повʼязані з IPAM — ніколи не копіюйте вручну конфігурації зі строками Loopback0 чи IS-IS `net`.'
      }
    },
    {
      title: 'Okresowe straty pakietów i niestabilne trasy na dwóch nowych przełącznikach Fabric Edge',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po ręcznym przygotowaniu dwóch przełączników Catalyst 9300 Edge (`FE-B4-01` i `FE-B4-02`) ze sklonowanego fragmentu konfiguracji oba tracą połączenie z `CP-01` co kilka sekund, a klienci budynku Building 4 doświadczają losowych rozłączeń.',
        reportedTopology:
          '`FE-B4-01 (Lo0 10.250.0.41)` & `FE-B4-02 (Lo0 10.250.0.41)` -> `INT-DIST-02` -> `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Zachowaj ciągłość pracy hostów Building 4 na `FE-B4-01`; zmień adresację wyłącznie na błędnie sklonowanym przełączniku `FE-B4-02` z zatwierdzonej puli IPAM.'
      },
      stage2Probes: {
        'sda192-probe-isis-log': {
          label: 'Sprawdź syslog oraz bazę IS-IS na `INT-DIST-02` i obu przełącznikach Edge',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba przełączniki `FE-B4-01` i `FE-B4-02` mają ten sam adres IP Loopback0 `10.250.0.41` ORAZ ten sam IS-IS NET `49.0001.0102.5000.0041.00`, powodując ciągłe wojny LSP purge/sequence-number i blackhole dla RLOC.'
        },
        'sda192-probe-lisp-rloc': {
          label: 'Sprawdź rejestracje RLOC w LISP Map-Server z `10.250.0.41` na `CP-01`',
          analysis:
            'Dowód pomocniczy (+3 min MTTR): oba przełączniki nawiązują sesje LISP Pub/Sub z dokładnie tego samego RLOC (`10.250.0.41`), wzajemnie się wielokrotnie resetując.'
        },
        'sda192-probe-poe': {
          label: 'Sprawdź budżet PoE oraz stan zasilaczy na `FE-B4-02`',
          analysis:
            'Nieprzydatna sonda (+6 min MTTR): zasilanie sprzętowe jest sprawne; szybkie resety control plane wynikające z identycznego IP/NET mają charakter czysto logiczny.'
        }
      },
      stage3Hypotheses: {
        'sda192-hyp-1': {
          label: 'Ręczne klonowanie konfiguracji nadało `FE-B4-02` dokładnie ten sam adres IP Loopback0 (`10.250.0.41`) i IS-IS NET (`49.0001.0102.5000.0041.00`) co `FE-B4-01`, powodując konflikty LSP i kolizje sesji RLOC.',
          feedback:
            'Potwierdzone komunikatem `%CLNS-4-SYSID_CONFLICT` na `INT-DIST-02` oraz identycznymi wartościami Loopback0/NET na obu przełącznikach Edge.'
        },
        'sda192-hyp-2': {
          label: 'Duplikat adresu MAC na transceiverach SFP uplinku wywołał flapping tablicy CAM.',
          feedback:
            'Obalone: uplinki są routowanymi interfejsami L3 P2P (`no switchport`), a syslog wprost wskazuje na kolizję IS-IS system ID.'
        },
        'sda192-hyp-3': {
          label: 'Na `INT-DIST-02` przypadkowo ustawiono bit IS-IS overload-bit.',
          feedback:
            'Obalone: overload-bit zapobiega routingowi tranzytowemu przez węzeł, lecz nie powoduje ostrzeżeń o duplikacie system ID ani flappingu sesji LISP.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda192-act-safe': {
            label: 'Przydziel unikalny Loopback0 `10.250.0.42/32` i pasujący unikalny IS-IS NET `49.0001.0102.5000.0042.00` na `FE-B4-02`, wyczyść sąsiadów IS-IS na `FE-B4-02`, a następnie zsynchronizuj `FE-B4-02` w inwentarzu Catalyst Center i zweryfikuj niezależną rejestrację obu RLOC.',
            feedback:
              'Poprawna naprawa: rozdziela błędnie sklonowany przełącznik dzięki unikalnemu RLOC Loopback0 i IS-IS System ID bez ingerencji w `FE-B4-01`.'
          },
          'sda192-act-shutdown-b401': {
            label: 'Pozostaw `FE-B4-01` trwale wyłączony i przepnij jego kable do `FE-B4-02`.',
            feedback:
              'Narusza ograniczenie operacyjne: powoduje niepotrzebny przestój sprawnego `FE-B4-01` zamiast naprawy sklonowanej tożsamości na `FE-B4-02`.'
          },
          'sda192-act-change-area': {
            label: 'Zmień tylko prefiks obszaru IS-IS na `FE-B4-02` z `49.0001` na `49.0002`, pozostawiając `10.250.0.41` oraz System ID `0102.5000.0041`.',
            feedback:
              'Błędna poprawka: L2 IS-IS nadal wymaga globalnie unikalnych System ID, a zduplikowany Loopback0 `10.250.0.41` wciąż łamie unikalność RLOC dla LISP/VXLAN.'
          }
        },
        preconditions: [
          'Zarezerwuj `10.250.0.42/32` w IPAM i potwierdź brak wpisów ARP/tras w `10.250.0.0/24`.',
          'Zaplanuj krótkie okno serwisowe z dostępem konsolowym dla `FE-B4-02`, ponieważ zmiana Loopback0 zerwie sesję SSH/zarządzania.'
        ],
        riskWarning:
          'Edycja NET w `router isis` na żywym węźle restartuje proces IS-IS i zrywa wszystkie sąsiedztwa na `FE-B4-02`. Zawsze wykonuj przez konsolę lub zarządzanie out-of-band.',
        preventionSummary:
          'Zawsze wdrażaj nowe węzły fabryki przez LAN Automation lub parametryzowane szablony Jinja/Terraform powiązane z IPAM — nigdy nie kopiuj ręcznie konfiguracji z Loopback0 czy IS-IS `net`.'
      }
    }
  );

  // 193
  reg(
    'sda-sim-lan-auto-pnp-dhcp-stuck',
    {
      title: 'Сесія LAN Automation зависає в стані "In Progress" без виявлення жодного нового комутатора',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час розширення корпусу Building 5 два скинуті до заводських налаштувань комутатори Catalyst 9300, підключені до Seed-комутатора `SEED-CORE-01` (`Te1/0/10–11`), так і не зʼявляються в журналі виявлення LAN Automation у Catalyst Center (`10.250.1.10`) через 25 хвилин.',
        reportedTopology:
          '`New C9300 (factory default)` -> `SEED-CORE-01 (Lo0 10.250.0.1)` -> `Catalyst Center (10.250.1.10)`. Пул LAN Automation: `10.250.250.0/24`.',
        initialConstraints:
          'Не налаштовуйте IS-IS/Loopback0 на нових комутаторах вручну; усуньте збій автоматичного виявлення PnP без впливу на робочі VLAN на `SEED-CORE-01`.'
      },
      stage2Probes: {
        'sda193-probe-seed-dhcp': {
          label: 'Перевірити тимчасовий DHCP-пул LAN Automation, Option 43 і привʼязки на `SEED-CORE-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): seed-порти `Te1/0/10–11` перебувають у неробочому `VLAN 999`, а `Vlan1` вимкнено; окрім того, зверніть увагу, що Option 43 використовує `J80` (HTTP) замість HTTPS `J443` у разі примусового TLS PnP у Catalyst Center (`5A1D;B2;K4;I10.250.1.10;J443`). Зачекайте — перевірте також `show pnp` на новому комутаторі!'
        },
        'sda193-probe-pnp-client': {
          label: 'Перевірити журнал виявлення PnP і стан DHCP на консолі одного нового комутатора (`NEW-SW-01`)',
          analysis:
            'Високосигнальне підтвердження (+3 хв MTTR): новий комутатор коректно запускає PnP на `Vlan1` і запитує DHCP, що доводить відсутність `DHCPOFFER` із `SEED-CORE-01`, оскільки інтерфейси seed-лінка залишилися в паркувальному VLAN `999` і вимкненими (не відповідають обраним seed-портам LAN Automation).'
        },
        'sda193-probe-ise-pxgrid': {
          label: 'Перевірити статус вузла ISE pxGrid у веб-інтерфейсі Catalyst Center',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): виявлення underlay/PnP через LAN Automation не залежить від ISE pxGrid.'
        }
      },
      stage3Hypotheses: {
        'sda193-hyp-1': {
          label: 'Seed-порти `Te1/0/10–11` на `SEED-CORE-01` залишилися в невикористовуваному `VLAN 999` / `shutdown` при вимкненому `Vlan1`, блокуючи пакети виявлення DHCP/PnP на шляху до `pnp_device_pool` (`10.250.250.0/24`).',
          feedback:
            'Точний збіг: скинуті до заводських налаштувань Catalyst 9300 розсилають broadcast DHCP DISCOVER у нетегованому `VLAN 1`. Оскільки seed-порти опинилися в `VLAN 999` і були адміністративно вимкнені, жодної оренди DHCP чи зворотного виклику PnP не відбувається.'
        },
        'sda193-hyp-2': {
          label: 'Комутатори Catalyst 9300 із IOS-XE `17.9.x` не підтримують Cisco PnP.',
          feedback:
            'Спростовано: усі комутатори Catalyst 9300 постачаються з увімкненим PnP за замовчуванням після скидання до заводських налаштувань.'
        },
        'sda193-hyp-3': {
          label: 'LISP Map-Server відхилив пул `10.250.250.0/24` нового комутатора.',
          feedback:
            'Спростовано: LAN Automation спершу виділяє underlay IP/IS-IS через PnP/NETCONF; LISP не налаштовується, доки комутатор не додано до фабрики.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda193-act-safe': {
            label: 'Зупинити завислу сесію LAN Automation у Catalyst Center, переконатися, що порти `SEED-CORE-01` `Te1/0/10–11` увімкнені (`no shutdown`) у seed-VLAN (типовому `VLAN 1`, без конфліктної конфігурації/port-security), перевірити відсутність перетину маршрутів для пулу `10.250.250.0/24` і повторно запустити LAN Automation.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює чисту нетеговану досяжність DHCP/PnP на вибраних seed-портах, щоб Catalyst Center автоматично надав IS-IS, Loopback0 та облікові дані.'
          },
          'sda193-act-manual-cli': {
            label: 'Вручну призначити `10.250.250.2/24` і вставити жорсткий `pnp profile` на кожному новому комутаторі.',
            feedback:
              'Порушує обмеження та створює дрейф: обходить автоматизоване налаштування seed-to-PnP і ризикує конфліктами із шаблонами Day-0 у Catalyst Center.'
          },
          'sda193-act-disable-pnp-tls': {
            label: 'Видалити область DHCP `pnp_device_pool` і відкрити `permit ip any any` у всіх правилах міжмережевого екрана Catalyst Center.',
            feedback:
              'Небезпечно й контрпродуктивно: видалення пулу DHCP остаточно ламає виявлення PnP і послаблює захист площини керування.'
          }
        },
        preconditions: [
          'Переконайтеся, що цільовий комутатор дійсно скинуто до заводських налаштувань (`write erase` / `delete vlan.dat` / перезавантажено без startup-config).',
          'Підтвердьте, що пул LAN Automation `10.250.250.0/24` не використовується ніде інде в таблиці маршрутизації та має місткість щонайменше `/24` для P2P + Loopback.'
        ],
        riskWarning:
          'Не додавайте порти робочих користувачів до списку seed-інтерфейсів LAN Automation; Catalyst Center тимчасово налаштовує `Vlan1`/PnP DHCP і маршрутизовані `/30` P2P-лінки на вибраних seed-портах.',
        preventionSummary:
          'Ведіть передпусковий чекліст LAN Automation: перевірте заводське скидання, неперетинний пул `/24`, seed-порти у стані `no shutdown` в `VLAN 1` та чисту досяжність TCP `80`/`443` до Catalyst Center.'
      }
    },
    {
      title: 'Sesja LAN Automation zawiesza się w stanie "In Progress" bez wykrycia żadnego nowego przełącznika',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas rozbudowy budynku Building 5 dwa zresetowane fabrycznie przełączniki Catalyst 9300 podłączone do przełącznika Seed `SEED-CORE-01` (`Te1/0/10–11`) nie pojawiają się w logu wykrywania LAN Automation w Catalyst Center (`10.250.1.10`) po 25 minutach.',
        reportedTopology:
          '`New C9300 (factory default)` -> `SEED-CORE-01 (Lo0 10.250.0.1)` -> `Catalyst Center (10.250.1.10)`. Pula LAN Automation: `10.250.250.0/24`.',
        initialConstraints:
          'Nie konfiguruj ręcznie IS-IS/Loopback0 na nowych przełącznikach; rozwiąż awarię automatycznego wykrywania PnP bez zakłócania produkcyjnych VLAN-ów na `SEED-CORE-01`.'
      },
      stage2Probes: {
        'sda193-probe-seed-dhcp': {
          label: 'Sprawdź tymczasową pulę DHCP LAN Automation, Option 43 oraz dzierżawy na `SEED-CORE-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): porty seed `Te1/0/10–11` znajdują się w martwym `VLAN 999`, a `Vlan1` jest wyłączony; zauważ też, że Option 43 używa `J80` (HTTP) zamiast HTTPS `J443`, gdy Catalyst Center wymusza TLS PnP (`5A1D;B2;K4;I10.250.1.10;J443`). Chwileczkę — sprawdź także `show pnp` na nowym przełączniku!'
        },
        'sda193-probe-pnp-client': {
          label: 'Sprawdź log wykrywania PnP i stan DHCP na konsoli jednego z nowych przełączników (`NEW-SW-01`)',
          analysis:
            'Potwierdzenie o wysokim sygnale (+3 min MTTR): nowy przełącznik poprawnie uruchamia PnP na `Vlan1` i wysyła żądanie DHCP, dowodząc, że żaden `DHCPOFFER` nie opuszcza `SEED-CORE-01`, ponieważ interfejsy łącza seed pozostały w parkingowym VLAN `999` i wyłączone (niezgodnie z wybranymi portami seed LAN Automation).'
        },
        'sda193-probe-ise-pxgrid': {
          label: 'Zweryfikuj status węzła ISE pxGrid w GUI Catalyst Center',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): wykrywanie underlay/PnP w LAN Automation nie zależy od ISE pxGrid.'
        }
      },
      stage3Hypotheses: {
        'sda193-hyp-1': {
          label: 'Porty seed `Te1/0/10–11` na `SEED-CORE-01` pozostawiono w nieużywanym `VLAN 999` / `shutdown` przy wyłączonym `Vlan1`, co blokuje pakiety wykrywania DHCP/PnP do `pnp_device_pool` (`10.250.250.0/24`).',
          feedback:
            'Dokładne dopasowanie: zresetowane fabrycznie Catalyst 9300 rozgłaszają DHCP DISCOVER w nietagowanym `VLAN 1`. Ponieważ porty seed były zaparkowane w `VLAN 999` i administracyjnie wyłączone, nie powstają żadne dzierżawy DHCP ani połączenia zwrotne PnP.'
        },
        'sda193-hyp-2': {
          label: 'Przełączniki Catalyst 9300 dostarczane z IOS-XE `17.9.x` nie obsługują Cisco PnP.',
          feedback:
            'Obalone: wszystkie przełączniki Catalyst 9300 mają domyślnie włączony PnP po resecie fabrycznym.'
        },
        'sda193-hyp-3': {
          label: 'LISP Map-Server odrzucił pulę `10.250.250.0/24` nowego przełącznika.',
          feedback:
            'Obalone: LAN Automation najpierw przydziela adresację underlay IP/IS-IS przez PnP/NETCONF; LISP nie jest wdrażany, dopóki przełącznik nie zostanie dodany do fabryki.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda193-act-safe': {
            label: 'Zatrzymaj zablokowaną sesję LAN Automation w Catalyst Center, upewnij się, że porty `SEED-CORE-01` `Te1/0/10–11` są w stanie `no shutdown` w seed VLAN (domyślnym `VLAN 1`, bez konfliktowej konfiguracji/port-security), sprawdź brak nakładających się tras dla puli `10.250.250.0/24`, a następnie uruchom LAN Automation ponownie.',
            feedback:
              'Zatwierdzona deterministyczna poprawka: przywraca czystą nietagowaną osiągalność DHCP/PnP na wybranych portach seed, umożliwiając automatyczne wypchnięcie IS-IS, Loopback0 i poświadczeń przez Catalyst Center.'
          },
          'sda193-act-manual-cli': {
            label: 'Ręcznie przypisz `10.250.250.2/24` i wklej zahardkodowany `pnp profile` na każdym nowym przełączniku.',
            feedback:
              'Narusza ograniczenie i powoduje dryf: omija zautomatyzowany provisioning seed-to-PnP i grozi konfliktami z szablonami Day-0 Catalyst Center.'
          },
          'sda193-act-disable-pnp-tls': {
            label: 'Usuń zakres DHCP `pnp_device_pool` i otwórz `permit ip any any` na wszystkich regułach firewalla Catalyst Center.',
            feedback:
              'Niebezpieczne i przeciwskuteczne: usunięcie zakresu DHCP trwale psuje wykrywanie PnP i osłabia bezpieczeństwo płaszczyzny zarządzania.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy docelowy przełącznik jest faktycznie po resecie fabrycznym (`write erase` / `delete vlan.dat` / reload bez startup-config).',
          'Potwierdź, że pula LAN Automation `10.250.250.0/24` nie jest nigdzie indziej przydzielona w tablicy routingu i ma co najmniej pojemność `/24` dla P2P + Loopback.'
        ],
        riskWarning:
          'Nie umieszczaj produkcyjnych portów użytkowników na liście interfejsów seed LAN Automation; Catalyst Center tymczasowo konfiguruje `Vlan1`/PnP DHCP i routowane łącza `/30` P2P na wybranych portach seed.',
        preventionSummary:
          'Stosuj listę kontrolną przed startem LAN Automation: potwierdź stan fabryczny, niepokrywającą się pulę `/24`, porty seed `no shutdown` w `VLAN 1` i czystą osiągalność TCP `80`/`443` do Catalyst Center.'
      }
    }
  );

  // 194
  reg(
    'sda-sim-underlay-mtu-1500-vxlan-df',
    {
      title: 'Оверлейні клієнти пінгуються нормально, але завантаження HTTPS/TLS зависають через один шлях розподілу',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Користувачі в `VN_CORP` (`10.251.10.0/24`) у корпусі Building 6 проходять ICMP ping і запити DNS, але сесії TLS/HTTPS до сервера ERP (`10.251.90.50` за Border `BN-01`) зависають одразу після TCP `ClientHello` / `ServerHello`.',
        reportedTopology:
          '`FE-B6-01 (Lo0 10.250.0.61)` -> `WAN-INT-RTR` (орендоване темне волокно, `MTU 1500`?!) -> `BN-01 (Lo0 10.250.0.100)` -> `ERP 10.251.90.50`.',
        initialConstraints:
          'Не покладайтеся на постійне обмеження TCP MSS замість виправлення проблеми MTU на кампусному темному волокні, доки не підтверджено обмеження оператора; спершу визначте точну точку втрати.'
      },
      stage2Probes: {
        'sda194-probe-df-ping': {
          label: 'Виконати серію underlay ping із DF-бітом між Loopback0 `FE-B6-01` і Loopback0 `BN-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): повнорозмірне IP-навантаження `1500` байт (`1472` + 28 ICMP/IP) проходить, але `1550` байт (еквівалент внутрішнього кадру 1500 байт + 50 байт зовнішнього заголовка VXLAN-GPO/UDP/IP) мовчки відкидається з `DF=1`.'
        },
        'sda194-probe-rtr-mtu': {
          label: 'Перевірити IP MTU інтерфейсів і лічильники втрат на транзитних інтерфейсах `WAN-INT-RTR`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): інтерфейс `WAN-INT-RTR` `Te0/0/1` налаштований на `MTU 1500`, тому він відкидає зовнішні пакети VXLAN-GPO розміром 1550–1554 байт як giants без повернення ICMP Fragmentation Needed кінцевим вузлам.'
        },
        'sda194-probe-ise-sgt': {
          label: 'Перевірити лічильники TrustSec SGACL між `VN_CORP` і SGT сервера ERP',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): SGACL дозволяє всі кадри; зависання TLS спричинене виключно blackhole через розмір пакета на 1500-байтному хопі underlay.'
        }
      },
      stage3Hypotheses: {
        'sda194-hyp-1': {
          label: 'Інтерфейс `WAN-INT-RTR` `Te0/0/1` має `MTU 1500`, мовчки відкидаючи інкапсульовані кадри VXLAN-GPO розміром `1550`–`1554` байт (`DF=1`), тоді як малі ping/DNS проходять.',
          feedback:
            'Підтверджено як тестуванням DF-bit в underlay (`1472` проходить, `1550` втрачається), так і лічильником `184221 giants` на `WAN-INT-RTR`.'
        },
        'sda194-hyp-2': {
          label: 'LISP Map-Cache на `FE-B6-01` прострочився і відкидає весь трафік до `10.251.90.50`.',
          feedback:
            'Спростовано: ICMP ping і TCP SYN/SYN-ACK/ClientHello успішно проходять за тим самим записом LISP.'
        },
        'sda194-hyp-3': {
          label: 'Невідповідність шифрів TLS на сервері ERP викликала скидання після `ClientHello`.',
          feedback:
            'Спростовано: сертифікати сервера перевищують 1500 байт загального навантаження, потрапляючи рівно в blackhole MTU VXLAN-GPO.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda194-act-safe': {
            label: 'Підтвердити, що провайдер темного волокна підтримує jumbo-кадри (`>=9100`), підняти `MTU 9100` (а також `ip mtu 9100` / `clns mtu 9100`, де потрібно) на транзитних інтерфейсах `WAN-INT-RTR`, і перевірити `ping 10.250.0.100 size 8972 df-bit` разом із завершенням завантаження HTTPS.',
            feedback:
              'Затверджене постійне виправлення: усуває втрати інкапсуляції VXLAN-GPO в underlay кампусу без зниження пропускної здатності TCP чи фрагментації пакетів.'
          },
          'sda194-act-mss-only': {
            label: 'Застосувати `ip tcp adjust-mss 1300` на `FE-B6-01` і залишити `WAN-INT-RTR` на `MTU 1500`.',
            feedback:
              'Неповний обхідний шлях: маскує симптоми TCP/HTTPS, залишаючи UDP (QUIC, DTLS, великий DNS, IPSec, SMB/NFS) зламаним через 1500-байтний underlay.'
          },
          'sda194-act-clear-df': {
            label: 'Примусити маршрутизатори скидати DF-біт і фрагментувати кожен зовнішній пакет VXLAN на два кадри.',
            feedback:
              'Серйозний ризик продуктивності: перенаправляє високошвидкісну пересилку VXLAN на CPU/рушій фрагментації, руйнуючи лінійну комутацію ASIC.'
          }
        },
        preconditions: [
          'Перевірте, що SLA орендованого темного волокна або каналу DWDM підтримує наскрізні кадри Ethernet `9100` байт.',
          'Перевірте `show ip ospf neighbor` / `show isis neighbors` на `WAN-INT-RTR`, щоб MTU було узгоджено з обох боків одночасно.'
        ],
        riskWarning:
          'Зміна MTU на `WAN-INT-RTR` без узгодження із суміжним маршрутизатором обірве сусідство IS-IS/OSPF, якщо ввімкнено hello-padding або перевірку MTU в OSPF.',
        preventionSummary:
          'Зробіть обовʼязковим наскрізне приймальне тестування `ping size 8972 df-bit` між усіма парами Loopback0 RLOC перед введенням будь-якого нового кампусного чи темноволоконного транзиту в продакшн SD-Access.'
      }
    },
    {
      title: 'Klienci overlay mają normalny ping, lecz pobieranie HTTPS/TLS zawiesza się na jednej ścieżce dystrybucji',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Użytkownicy w `VN_CORP` (`10.251.10.0/24`) w budynku Building 6 przechodzą ICMP ping i zapytania DNS, lecz sesje TLS/HTTPS do serwera ERP (`10.251.90.50` za Borderem `BN-01`) zawieszają się tuż po TCP `ClientHello` / `ServerHello`.',
        reportedTopology:
          '`FE-B6-01 (Lo0 10.250.0.61)` -> `WAN-INT-RTR` (dzierżawione ciemne włókno, `MTU 1500`?!) -> `BN-01 (Lo0 10.250.0.100)` -> `ERP 10.251.90.50`.',
        initialConstraints:
          'Nie polegaj na stałym ograniczaniu TCP MSS zamiast naprawy błędu MTU na kampusowym ciemnym włóknie, chyba że potwierdzono limit operatora; najpierw ustal dokładny punkt odrzucania.'
      },
      stage2Probes: {
        'sda194-probe-df-ping': {
          label: 'Uruchom serię underlay ping z bitem DF między Loopback0 `FE-B6-01` i Loopback0 `BN-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): pełny ładunek IP `1500` bajtów (`1472` + 28 ICMP/IP) przechodzi, ale `1550` bajtów (odpowiednik ramki wewnętrznej 1500 bajtów + 50 bajtów nagłówka zewnętrznego VXLAN-GPO/UDP/IP) jest po cichu odrzucane z `DF=1`.'
        },
        'sda194-probe-rtr-mtu': {
          label: 'Sprawdź IP MTU interfejsów i liczniki odrzuceń na interfejsach tranzytowych `WAN-INT-RTR`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): `WAN-INT-RTR` `Te0/0/1` jest skonfigurowany na `MTU 1500`, odrzucając zewnętrzne pakiety VXLAN-GPO 1550–1554 bajtów jako giants bez odsyłania ICMP Fragmentation Needed do hostów.'
        },
        'sda194-probe-ise-sgt': {
          label: 'Sprawdź liczniki TrustSec SGACL między `VN_CORP` i SGT serwera ERP',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): SGACL przepuszcza wszystkie ramki; zawieszanie TLS wynika wyłącznie z blackhole rozmiaru pakietu na skoku underlay 1500 bajtów.'
        }
      },
      stage3Hypotheses: {
        'sda194-hyp-1': {
          label: 'Interfejs `WAN-INT-RTR` `Te0/0/1` ma `MTU 1500`, po cichu odrzucając enkapsulowane ramki VXLAN-GPO `1550`–`1554` bajtów (`DF=1`), podczas gdy małe pingi/DNS przechodzą.',
          feedback:
            'Potwierdzone zarówno przez test underlay DF-bit (`1472` przechodzi, `1550` nie), jak i licznik `184221 giants` na `WAN-INT-RTR`.'
        },
        'sda194-hyp-2': {
          label: 'Wygasł LISP Map-Cache na `FE-B6-01`, odrzucając cały ruch do `10.251.90.50`.',
          feedback:
            'Obalone: ICMP ping oraz TCP SYN/SYN-ACK/ClientHello działają przez ten sam wpis mapowania LISP.'
        },
        'sda194-hyp-3': {
          label: 'Niezgodność szyfrów TLS na serwerze ERP spowodowała resety po `ClientHello`.',
          feedback:
            'Obalone: certyfikaty serwera przekraczają 1500 bajtów łącznego ładunku, trafiając dokładnie w blackhole MTU VXLAN-GPO.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda194-act-safe': {
            label: 'Potwierdź, że operator ciemnego włókna wspiera ramki jumbo (`>=9100`), zwiększ `MTU 9100` (oraz `ip mtu 9100` / `clns mtu 9100`, gdzie ma zastosowanie) na interfejsach tranzytowych `WAN-INT-RTR`, a następnie zweryfikuj `ping 10.250.0.100 size 8972 df-bit` i pełne pobieranie HTTPS.',
            feedback:
              'Zatwierdzona trwała poprawka: eliminuje odrzucenia enkapsulacji VXLAN-GPO w underlay kampusu bez obniżania przepustowości TCP czy fragmentacji pakietów.'
          },
          'sda194-act-mss-only': {
            label: 'Zastosuj `ip tcp adjust-mss 1300` na `FE-B6-01` i pozostaw `WAN-INT-RTR` na `MTU 1500`.',
            feedback:
              'Niepełne obejście: maskuje objawy TCP/HTTPS, pozostawiając UDP (QUIC, DTLS, duży DNS, IPSec, SMB/NFS) uszkodzonym przez underlay 1500 bajtów.'
          },
          'sda194-act-clear-df': {
            label: 'Wymuś na routerach usuwanie bitu DF i fragmentację każdego zewnętrznego pakietu VXLAN na dwie ramki.',
            feedback:
              'Poważne ryzyko wydajnościowe: przekierowuje szybki forwarding VXLAN do CPU/silników fragmentacji, łamiąc sprzętowe przełączanie ASIC line-rate.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy SLA dzierżawionego ciemnego włókna lub łącza DWDM wspiera ramki Ethernet `9100` bajtów end-to-end.',
          'Sprawdź `show ip ospf neighbor` / `show isis neighbors` na `WAN-INT-RTR`, aby oba końce jednocześnie dopasowały MTU.'
        ],
        riskWarning:
          'Niezgodne MTU na `WAN-INT-RTR` bez dopasowania routera po drugiej stronie zerwie sąsiedztwo IS-IS/OSPF, gdy aktywne jest hello-padding lub sprawdzanie MTU w OSPF.',
        preventionSummary:
          'Wymagaj akceptacyjnych testów end-to-end `ping size 8972 df-bit` między wszystkimi parami Loopback0 RLOC przed dopuszczeniem jakiegokolwiek nowego łącza kampusowego lub ciemnego włókna do produkcji SD-Access.'
      }
    }
  );

  // 195
  reg(
    'sda-sim-lisp-pubsub-session-down',
    {
      title: 'Вузол Edge досягає Control Plane через underlay ping, але сесія LISP Pub/Sub залишається в стані Down',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після зміни посилення безпеки на ACL/міжмережевому екрані ядра вузол `FE-B3-02` (`10.250.0.32`) має повну звʼязність underlay IS-IS із `CP-01` (`10.250.0.10`), але нові підключені кінцеві пристрої не можуть зареєструвати EID чи вивчити віддалені префікси.',
        reportedTopology:
          '`FE-B3-02 (Lo0 10.250.0.32)` -> `CORE-ACL-SW` (маршрутизований транзит underlay) -> `CP-01 (Lo0 10.250.0.10)`. LISP Pub/Sub використовує TCP-порт `4342`.',
        initialConstraints:
          'Не повертайтеся до застарілого резервного механізму UDP Map-Request/Map-Register і не видаляйте весь ACL ядра; дозвольте лише необхідний трафік control plane LISP.'
      },
      stage2Probes: {
        'sda195-probe-lisp-session': {
          label: 'Перевірити `show lisp session` і `show lisp all instance-id 4099 ipv4 publisher` на `FE-B3-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): сесія LISP Pub/Sub застрягла на спробі відкрити TCP `4342` до `10.250.0.10` (`SYN_SENT timeout`), що доводить блокування пакетів TCP control plane попри робочий ICMP ping.'
        },
        'sda195-probe-acl-hits': {
          label: 'Перевірити лічильники збігів транзитного ACL на `CORE-ACL-SW` і протестувати досяжність TCP `4342`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): ACL посилення безпеки дозволив застарілий LISP **UDP** `4342` і VXLAN UDP `4789`, забувши, що **LISP Pub/Sub (RFC 9300/Reliable Transport)** вимагає **TCP** `4342`!'
        },
        'sda195-probe-cpu-cp': {
          label: 'Перевірити завантаження CPU на `CP-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `CP-01` повністю вільний; він навіть не отримував TCP SYN від `FE-B3-02`.'
        }
      },
      stage3Hypotheses: {
        'sda195-hyp-1': {
          label: 'Транзитний ACL `UNDERLAY-PROTECT` дозволяє лише `udp/4342` і пропускає `tcp/4342`, блокуючи надійну TCP-сесію LISP Pub/Sub між `FE-B3-02` і `CP-01`.',
          feedback:
            'Підтверджено `412 matches` на відкиданні `tcp 4342` у `UNDERLAY-PROTECT`, поки `FE-B3-02` зависає у `SYN_SENT timeout`.'
        },
        'sda195-hyp-2': {
          label: 'Змінилася метрика IS-IS і порушила досяжність Loopback0 до `10.250.0.10`.',
          feedback:
            'Спростовано: ICMP ping і трафік UDP `4789` без проблем проходять між `10.250.0.32` і `10.250.0.10`.'
        },
        'sda195-hyp-3': {
          label: 'Неправильний `authentication-key` на `CP-01` спричинив тихі втрати.',
          feedback:
            'Спростовано: 3-етапне рукостискання TCP взагалі не завершується, тому ключі автентифікації навіть не обмінюються.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda195-act-safe': {
            label: 'Вставити явне правило `permit tcp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 eq 4342` і зворотний `established` (плюс `udp/4342` для сумісності) у `UNDERLAY-PROTECT` на `CORE-ACL-SW`, а потім перевірити перехід `show lisp session` у `Up` і повторне заповнення EID.',
            feedback:
              'Затверджене виправлення з найменшими привілеями: відновлює транспорт TCP `4342` для LISP Pub/Sub, залишаючи захисний ACL underlay активним.'
          },
          'sda195-act-remove-acl': {
            label: 'Повністю видалити `UNDERLAY-PROTECT` з усіх інтерфейсів ядра.',
            feedback:
              'Порушує обмеження: відкриває control plane Loopback0 для неавторизованих кінцевих точок і порушує вимоги безпеки.'
          },
          'sda195-act-legacy-udp': {
            label: 'Вимкнути Pub/Sub на `FE-B3-02` і перевести фабрику на класичний pull-режим UDP Map-Request/Reply.',
            feedback:
              'Серйозна архітектурна регресія: сповільнює конвергенцію, втрачає проактивну публікацію віддалених префіксів і створює дрейф відносно задуму Catalyst Center.'
          }
        },
        preconditions: [
          'Переконайтеся, що двонапрямний зворотний трафік TCP `4342` (`eq 4342` призначення ТА зворотний `gt 1023` / `established`) дозволено у stateless ACL IOS-XE.',
          'Задокументуйте точні порядкові номери записів у `UNDERLAY-PROTECT` перед редагуванням.'
        ],
        riskWarning:
          'Уникайте повної заміни активного ACL; вставляйте лише відсутні ACE на позиції `25`/`26`, щоб наявний трафік VXLAN `udp/4789` не переривався.',
        preventionSummary:
          'Ведіть єдину матрицю портів underlay SD-Access для IS-IS, BFD (`udp/3784,4784`), VXLAN-GPO (`udp/4789`), LISP (`udp/4342` ТА `tcp/4342`) і автоматичні перевірки CoPP/ACL у CI.'
      }
    },
    {
      title: 'Węzeł Edge osiąga Control Plane przez underlay ping, lecz sesja LISP Pub/Sub pozostaje Down',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po zmianie utwardzającej na firewallu/ACL rdzenia węzeł `FE-B3-02` (`10.250.0.32`) ma pełną łączność underlay IS-IS do `CP-01` (`10.250.0.10`), jednak nowo podłączone urządzenia końcowe nie mogą rejestrować EID ani uczyć się zdalnych prefiksów.',
        reportedTopology:
          '`FE-B3-02 (Lo0 10.250.0.32)` -> `CORE-ACL-SW` (routowany tranzyt underlay) -> `CP-01 (Lo0 10.250.0.10)`. LISP Pub/Sub używa portu TCP `4342`.',
        initialConstraints:
          'Nie wracaj do starszego mechanizmu UDP Map-Request/Map-Register ani nie usuwaj całego ACL rdzenia; zezwól wyłącznie na wymagany ruch control plane LISP.'
      },
      stage2Probes: {
        'sda195-probe-lisp-session': {
          label: 'Sprawdź `show lisp session` oraz `show lisp all instance-id 4099 ipv4 publisher` na `FE-B3-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sesja LISP Pub/Sub utknęła przy próbie otwarcia TCP `4342` do `10.250.0.10` (`SYN_SENT timeout`), dowodząc, że pakiety TCP control plane są blokowane mimo działającego pinga ICMP.'
        },
        'sda195-probe-acl-hits': {
          label: 'Sprawdź liczniki trafień tranzytowego ACL na `CORE-ACL-SW` i przetestuj osiągalność TCP `4342`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): ACL utwardzający zezwolił na starszy LISP **UDP** `4342` i VXLAN UDP `4789`, pomijając fakt, że **LISP Pub/Sub (RFC 9300/Reliable Transport)** wymaga **TCP** `4342`!'
        },
        'sda195-probe-cpu-cp': {
          label: 'Sprawdź utylizację CPU na `CP-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `CP-01` jest całkowicie bezczynny; nie otrzymał nawet pakietów TCP SYN z `FE-B3-02`.'
        }
      },
      stage3Hypotheses: {
        'sda195-hyp-1': {
          label: 'Tranzytowy ACL `UNDERLAY-PROTECT` zezwala wyłącznie na `udp/4342` i pomija `tcp/4342`, blokując niezawodną sesję TCP LISP Pub/Sub między `FE-B3-02` i `CP-01`.',
          feedback:
            'Potwierdzone przez `412 matches` odrzucające `tcp 4342` w `UNDERLAY-PROTECT`, podczas gdy `FE-B3-02` wisi w `SYN_SENT timeout`.'
        },
        'sda195-hyp-2': {
          label: 'Zmieniła się metryka IS-IS i zepsuła osiągalność Loopback0 do `10.250.0.10`.',
          feedback:
            'Obalone: pingi ICMP oraz ruch UDP `4789` przechodzą bez problemu między `10.250.0.32` i `10.250.0.10`.'
        },
        'sda195-hyp-3': {
          label: 'Błędny `authentication-key` skonfigurowany na `CP-01` wywołał ciche odrzucenia.',
          feedback:
            'Obalone: trójstronne uzgadnianie TCP nigdy się nie kończy, więc klucze uwierzytelniania nie są w ogóle wymieniane.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda195-act-safe': {
            label: 'Wstaw jawny wpis `permit tcp 10.250.0.0 0.0.0.255 10.250.0.0 0.0.0.255 eq 4342` oraz powrotny `established` (plus `udp/4342` dla zgodności) w `UNDERLAY-PROTECT` na `CORE-ACL-SW`, a potem sprawdź przejście `show lisp session` do `Up` i odbudowę EID.',
            feedback:
              'Zatwierdzona poprawka najmniejszych uprawnień: przywraca transport TCP `4342` dla LISP Pub/Sub, zachowując utwardzający ACL underlay.'
          },
          'sda195-act-remove-acl': {
            label: 'Usuń całkowicie `UNDERLAY-PROTECT` ze wszystkich interfejsów rdzenia.',
            feedback:
              'Narusza ograniczenie: wystawia płaszczyznę sterowania Loopback0 na nieautoryzowane hosty i łamie zgodność bezpieczeństwa.'
          },
          'sda195-act-legacy-udp': {
            label: 'Wyłącz Pub/Sub na `FE-B3-02` i cofnij fabrykę do klasycznego trybu pull UDP Map-Request/Reply.',
            feedback:
              'Poważna regresja architektoniczna: spowalnia konwergencję, odbiera proaktywną publikację zdalnych prefiksów i tworzy dryf względem intencji Catalyst Center.'
          }
        },
        preconditions: [
          'Sprawdź, czy dwukierunkowy ruch zwrotny dla TCP `4342` (`eq 4342` docelowy ORAZ powrotny `gt 1023` / `established`) jest dozwolony w bezstanowych ACL IOS-XE.',
          'Zapisz dokładne numery sekwencji w `UNDERLAY-PROTECT` przed edycją.'
        ],
        riskWarning:
          'Unikaj podmiany całego aktywnego ACL; wstaw wyłącznie brakujące wpisy ACE na pozycjach `25`/`26`, aby istniejący ruch VXLAN `udp/4789` nie został przerwany.',
        preventionSummary:
          'Utrzymuj jedną macierz portów underlay SD-Access obejmującą IS-IS, BFD (`udp/3784,4784`), VXLAN-GPO (`udp/4789`), LISP (`udp/4342` ORAZ `tcp/4342`) oraz automatyczne testy CoPP/ACL w CI.'
      }
    }
  );

  // 196
  reg(
    'sda-sim-missing-eid-silent-host-sisf',
    {
      title: 'Принтер пропусків зі статичним IP підключається до порту Fabric Edge, але недоступний з інших комутаторів',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Принтер пропусків зі статичним IP (`10.251.20.77`, MAC `00aa.bb11.cc77`), підключений до `FE-B1-04` `Gi1/0/14`, має лінк `up/up` і спілкується з пристроями в тому самому VLAN/комутаторі, але віддалені хости та сервер друку (`10.251.90.20`) не можуть до нього достукатися.',
        reportedTopology:
          '`Printer 10.251.20.77` -> `FE-B1-04 Gi1/0/14 (IID 4100)` -> `CP-01 (10.250.0.10)` -> `BN-01` -> `Print Server 10.251.90.20`.',
        initialConstraints:
          'Не вимикайте SISF/device-tracking глобально на `FE-B1-04`; відновіть коректну реєстрацію `/32` EID, щоб зберегти точність мобільності хостів і привʼязки SGT.'
      },
      stage2Probes: {
        'sda196-probe-sisf-binding': {
          label: 'Перевірити таблицю SISF device-tracking і базу даних LISP dynamic-EID на `FE-B1-04`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): принтер не має жодного запису в SISF (`device-tracking`), а отже і жодного `/32` EID, зареєстрованого в LISP. Віддалені вузли Edge/Border ніколи не дізнаються, що `10.251.20.77` міститься за `FE-B1-04`.'
        },
        'sda196-probe-port-cfg': {
          label: 'Порівняти робочу конфігурацію `Gi1/0/14` і `show mac address-table` із робочим портом фабрики',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): MAC рівня L2 вивчено, але на `Gi1/0/14` відсутня команда `device-tracking attach-policy IPDT_POLICY` (принтер ніколи не використовує DHCP, тому сам лише `dhcp-snooping` ніколи його не зафіксує).'
        },
        'sda196-probe-bn-bgp': {
          label: 'Перевірити таблицю BGP на `BN-01` на наявність `10.251.20.77/32`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): вузли Border анонсують назовні агреговану підмережу `/24`, а не окремі хостові `/32` EID.'
        }
      },
      stage3Hypotheses: {
        'sda196-hyp-1': {
          label: 'На порту `Gi1/0/14` відсутня політика SISF `device-tracking attach-policy` (а статичний принтер не надсилає DHCP), що не дає `FE-B1-04` вивчити привʼязку IP-до-MAC і зареєструвати `10.251.20.77/32` у LISP.',
          feedback:
            'Підтверджено: `mac address-table` бачить `00aa.bb11.cc77`, але `show device-tracking database` і база даних LISP порожні, бо на порту бракує фабричної політики відстеження SISF.'
        },
        'sda196-hyp-2': {
          label: 'IP-адреса принтера конфліктує з Anycast Gateway SVI на `FE-B1-04`.',
          feedback:
            'Спростовано: Anycast Gateway має адресу `10.251.20.1`, а не `.77`.'
        },
        'sda196-hyp-3': {
          label: 'Control Plane `CP-01` вичерпав ліцензійний ліміт записів `/32` EID.',
          feedback:
            'Спростовано: `FE-B1-04` взагалі не вивчив хост локально, тож ніколи не надсилав Map-Register до `CP-01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda196-act-safe': {
            label: 'Прикріпити стандартну фабричну політику SISF (`device-tracking attach-policy IPDT_POLICY`, яка відстежує ARP/NDP + DHCP + data-glean) до `Gi1/0/14`, виконати ARP-опитування тихого принтера (`ping 10.251.20.77` із `FE-B1-04`) і перевірити реєстрацію `/32` EID у LISP і на `CP-01`.',
            feedback:
              'Затверджене виправлення: відновлює узгоджене відстеження SISF, щоб статичні та тихі хости коректно реєструвалися в LISP і підтримували роумінг/контроль SGT.'
          },
          'sda196-act-static-arp': {
            label: 'Жорстко прописати статичний запис ARP на `BN-01` із вказівкою на Loopback0 `FE-B1-04`.',
            feedback:
              'Непридатний дизайн: не реєструє `/32` EID у LISP `CP-01`, ламається при перенесенні принтера в інший порт і не масштабується.'
          },
          'sda196-act-flood-vlan': {
            label: 'Перевести `VLAN 1022` на чистий Layer 2 flooding і вимкнути пошук LISP dynamic-EID.',
            feedback:
              'Знищує переваги мікросегментації та хостової маршрутизації SD-Access у всій VN IoT.'
          }
        },
        preconditions: [
          'Перевірте назву політики, прикріпленої до робочих портів доступу фабрики (`show device-tracking policies` / `show run interface Gi1/0/1`).',
          'Підтвердьте, що `arp-glean` / `data-glean` і `tracking enable` включено до `IPDT_POLICY` для статичних пристроїв IoT.'
        ],
        riskWarning:
          'Уникайте сліпого призначення політик `security-level guard` без перевірки довіри DHCP snooping на аплінку; неавторизовані DHCP-сервери блокуються, тоді як статичні хости покладаються на ARP/NDP glean.',
        preventionSummary:
          'Налаштовуйте всі порти доступу фабрики виключно через шаблони Host Onboarding у Catalyst Center, щоб `IPDT_POLICY` / `device-tracking` ніколи не пропускалися; увімкніть ARP-опитування `silent host` для статичних пулів OT/принтерів.'
      }
    },
    {
      title: 'Drukarka identyfikatorów ze statycznym IP łączy się z portem Fabric Edge, lecz jest nieosiągalna z innych przełączników',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Drukarka identyfikatorów ze statycznym IP (`10.251.20.77`, MAC `00aa.bb11.cc77`) podłączona do `FE-B1-04` `Gi1/0/14` ma link `up/up` i komunikuje się w obrębie tego samego VLAN/przełącznika, lecz zdalne hosty i serwer wydruku (`10.251.90.20`) nie mogą jej osiągnąć.',
        reportedTopology:
          '`Printer 10.251.20.77` -> `FE-B1-04 Gi1/0/14 (IID 4100)` -> `CP-01 (10.250.0.10)` -> `BN-01` -> `Print Server 10.251.90.20`.',
        initialConstraints:
          'Nie wyłączaj SISF/device-tracking globalnie na `FE-B1-04`; przywróć poprawną rejestrację `/32` EID, aby zachować dokładność mobilności hostów i wiązań SGT.'
      },
      stage2Probes: {
        'sda196-probe-sisf-binding': {
          label: 'Sprawdź tablicę SISF device-tracking oraz bazę LISP dynamic-EID na `FE-B1-04`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): drukarka nie ma żadnego wpisu w SISF (`device-tracking`), a tym samym żadnego `/32` EID zarejestrowanego w LISP. Zdalne węzły Edge/Border nigdy nie dowiedzą się, że `10.251.20.77` znajduje się za `FE-B1-04`.'
        },
        'sda196-probe-port-cfg': {
          label: 'Porównaj bieżącą konfigurację `Gi1/0/14` i `show mac address-table` ze sprawnym portem fabryki',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): adres MAC warstwy 2 jest nauczony, lecz na `Gi1/0/14` brakuje `device-tracking attach-policy IPDT_POLICY` (drukarka nigdy nie uruchamia DHCP, więc samo `dhcp-snooping` nigdy by jej nie uchwyciło).'
        },
        'sda196-probe-bn-bgp': {
          label: 'Sprawdź tablicę BGP na `BN-01` dla `10.251.20.77/32`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): węzły Border rozgłaszają na zewnątrz zagregowaną podsieć `/24`, a nie pojedyncze hostowe `/32` EID.'
        }
      },
      stage3Hypotheses: {
        'sda196-hyp-1': {
          label: 'Na porcie `Gi1/0/14` brakuje polityki SISF `device-tracking attach-policy` (a statyczna drukarka nie wysyła DHCP), co uniemożliwia `FE-B1-04` nauczenie się powiązania IP-do-MAC i rejestrację `10.251.20.77/32` w LISP.',
          feedback:
            'Potwierdzone: `mac address-table` widzi `00aa.bb11.cc77`, jednak `show device-tracking database` i baza LISP są puste, ponieważ port nie ma fabrycznej polityki śledzenia SISF.'
        },
        'sda196-hyp-2': {
          label: 'Adres IP drukarki koliduje z Anycast Gateway SVI na `FE-B1-04`.',
          feedback:
            'Obalone: Anycast Gateway ma adres `10.251.20.1`, a nie `.77`.'
        },
        'sda196-hyp-3': {
          label: 'Control Plane `CP-01` osiągnął limit licencyjny dla wpisów `/32` EID.',
          feedback:
            'Obalone: `FE-B1-04` nigdy nie nauczył się hosta lokalnie, więc nie wysłał Map-Register do `CP-01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda196-act-safe': {
            label: 'Podepnij standardową fabryczną politykę SISF (`device-tracking attach-policy IPDT_POLICY`, śledzącą ARP/NDP + DHCP + data-glean) do `Gi1/0/14`, wyślij sondę ARP do cichej drukarki (`ping 10.251.20.77` z `FE-B1-04`) i zweryfikuj rejestrację `/32` EID w LISP oraz na `CP-01`.',
            feedback:
              'Zatwierdzona poprawka: przywraca spójne śledzenie SISF, dzięki czemu statyczne i ciche hosty rejestrują się poprawnie w LISP oraz obsługują roaming i egzekwowanie SGT.'
          },
          'sda196-act-static-arp': {
            label: 'Zahardkoduj statyczny wpis ARP na `BN-01` wskazujący na Loopback0 `FE-B1-04`.',
            feedback:
              'Błędny projekt: nie rejestruje `/32` EID w LISP `CP-01`, psuje się po przeniesieniu drukarki na inny port i nie skaluje się.'
          },
          'sda196-act-flood-vlan': {
            label: 'Przekształć `VLAN 1022` w czysty flooding warstwy 2 i wyłącz wyszukiwanie LISP dynamic-EID.',
            feedback:
              'Niszczy mikro-segmentację SD-Access i korzyści routingu hostowego w całej sieci VN IoT.'
          }
        },
        preconditions: [
          'Zweryfikuj nazwę polityki przypisanej do sprawnych portów dostępowych fabryki (`show device-tracking policies` / `show run interface Gi1/0/1`).',
          'Potwierdź, że `arp-glean` / `data-glean` oraz `tracking enable` znajdują się w `IPDT_POLICY` dla statycznych urządzeń IoT.'
        ],
        riskWarning:
          'Unikaj ślepego przypisywania polityk `security-level guard` bez weryfikacji zaufania DHCP snooping na uplinku; nieautoryzowane serwery DHCP są blokowane, podczas gdy hosty statyczne opierają się na ARP/NDP glean.',
        preventionSummary:
          'Konfiguruj wszystkie porty dostępowe fabryki wyłącznie przez szablony Host Onboarding w Catalyst Center, aby nigdy nie pominąć `IPDT_POLICY` / `device-tracking`; włącz sondowanie ARP `silent host` dla statycznych pul OT/drukarek.'
      }
    }
  );

  // 197
  reg(
    'sda-sim-host-mobility-stale-mapcache',
    {
      title: 'Ноутбук на док-станції втрачає зворотний трафік на 60 секунд після переходу з комутатора A на комутатор B',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Коли інженери відʼєднують USB-C док-станції від `FE-B2-01` і підʼєднують до `FE-B2-02` (та сама підмережа `10.251.10.0/24`), вихідний трафік працює короткий час, але вхідний трафік із `FE-B1-01` продовжує йти на `FE-B2-01` (`10.250.0.21`) до 60 секунд.',
        reportedTopology:
          '`Laptop 10.251.10.88` переміщується `FE-B2-01 (10.250.0.21)` -> `FE-B2-02 (10.250.0.22)`. Віддалений вузол: `FE-B1-01 (10.250.0.11)`. `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Не очищайте глобальний map-cache LISP вручну під час кожного роумінгу; виправте конфігурацію сповіщень/реєстрації мобільності хостів.'
      },
      stage2Probes: {
        'sda197-probe-lisp-db-both': {
          label: 'Порівняти належність EID `10.251.10.88/32` на `FE-B2-01`, `FE-B2-02` та `CP-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `FE-B2-02` і `CP-01` коректно оновилися на RLOC `10.250.0.22`, але віддалений вузол `FE-B1-01` усе ще утримує застарілий map-cache на `10.250.0.21`, оскільки не отримав оновлення Pub/Sub або SMR.'
        },
        'sda197-probe-smr-pubsub': {
          label: 'Перевірити стан `subscriber` LISP на `FE-B1-01` і таймери `away`/мобільності на `FE-B2-01`',
          analysis:
            'Високосигнальне підтвердження (+3 хв MTTR): на `FE-B1-01` була відсутня підписка `publish-subscribe` для `IID 4099`, а на `FE-B2-01` під час попереднього лабораторного тесту вимкнули SMR (`send-map-request-on-move` / `roam-notification`), через що віддалені кеші залишалися застарілими до закінчення TTL.'
        },
        'sda197-probe-stp': {
          label: 'Перевірити кореневий міст Spanning Tree на `FE-B2-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): порти доступу SD-Access не мостуються вгору через STP; оновлення мобільності передаються виключно через LISP Pub/Sub або SMR.'
        }
      },
      stage3Hypotheses: {
        'sda197-hyp-1': {
          label: 'Віддалений вузол `FE-B1-01` не має підписки LISP Pub/Sub для `IID 4099`, а `FE-B2-01` приглушив SMR-сповіщення про роумінг, що залишає застарілі записи map-cache зі старим RLOC `10.250.0.21`.',
          feedback:
            'Підтверджено: `CP-01` миттєво показує новий RLOC `10.250.0.22`, тоді як `FE-B1-01` далі пересилає трафік на `10.250.0.21`, доки не спливе час життя запису в кеші.'
        },
        'sda197-hyp-2': {
          label: 'Ноутбук не оновив оренду DHCP і залишив неавторизований статичний IP.',
          feedback:
            'Спростовано: однакова підмережа `10.251.10.0/24` по всій фабриці навмисно зберігає точну саму IP-адресу під час мобільності хостів LISP.'
        },
        'sda197-hyp-3': {
          label: 'Дублікат Anycast Gateway MAC на `FE-B2-01` і `FE-B2-02` порушив комутацію Ethernet.',
          feedback:
            'Спростовано: Anycast Gateway MAC ПОВИНЕН бути однаковим на всіх вузлах Edge у VN для безшовної мобільності.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda197-act-safe': {
            label: 'Повторно ввімкнути підписку LISP Pub/Sub (`publish-subscribe` / `map-notify`) на `FE-B1-01` і відновити типову поведінку мобільності/SMR на `FE-B2-01` через звірку в Catalyst Center (`Provision > Device`), потім протестувати затримку живого роумінгу (<2 секунд).',
            feedback:
              'Затверджене виправлення: відновлює миттєве поширення оновлень RLOC на всі вузли Edge при переміщенні кінцевої точки.'
          },
          'sda197-act-clear-cron': {
            label: 'Запланувати EEM-аплет для запуску `clear ip lisp map-cache *` кожні 15 секунд на всіх комутаторах Edge.',
            feedback:
              'Серйозна нестабільність: спричиняє постійні шторми на Control Plane, високий CPU і втрати пакетів для кожної активної сесії.'
          },
          'sda197-act-disable-sisf': {
            label: 'Вимкнути `device-tracking` на `FE-B2-01`, щоб він миттєво забував відʼєднані хости.',
            feedback:
              'Ламає `FE-B2-01`: не дає решті підключених хостів на `FE-B2-01` реєструвати `/32` EID у LISP.'
          }
        },
        preconditions: [
          'Перевірте, що `show lisp session` має стан `Up` на `FE-B1-01`, `FE-B2-01` та `FE-B2-02`.',
          'Переконайтеся, що всі три комутатори Edge мають узгоджену конфігурацію IOS-XE LISP Pub/Sub, передану Catalyst Center.'
        ],
        riskWarning:
          'Зміна секцій `router lisp` instance-id `map-cache`/`publish-subscribe` короткочасно скидає віддалені записи кешу для цієї VN (~1 секунда просадки трафіку під час повторного заповнення).',
        preventionSummary:
          'Стандартизуйте LISP Pub/Sub на всьому майданчику фабрики (уникайте змішування застарілих pull-only вузлів із вузлами Pub/Sub) і запускайте щонічну перевірку дрейфу відповідності конфігурації в Catalyst Center.'
      }
    },
    {
      title: 'Laptop w stacji dokującej traci ruch powrotny przez 60 sekund po przejściu z przełącznika A na B',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Gdy inżynierowie odłączają stacje dokujące USB-C z `FE-B2-01` i podłączają do `FE-B2-02` (ta sama podsieć `10.251.10.0/24`), ruch wychodzący działa krótko, lecz ruch przychodzący z `FE-B1-01` nadal trafia do `FE-B2-01` (`10.250.0.21`) nawet przez 60 sekund.',
        reportedTopology:
          '`Laptop 10.251.10.88` przenosi się `FE-B2-01 (10.250.0.21)` -> `FE-B2-02 (10.250.0.22)`. Zdalny węzeł: `FE-B1-01 (10.250.0.11)`. `CP-01 (10.250.0.10)`.',
        initialConstraints:
          'Nie czyść ręcznie globalnych pamięci map-cache LISP przy każdym roamingu; napraw konfigurację powiadomień/rejestracji mobilności hostów.'
      },
      stage2Probes: {
        'sda197-probe-lisp-db-both': {
          label: 'Porównaj własność EID `10.251.10.88/32` na `FE-B2-01`, `FE-B2-02` i `CP-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `FE-B2-02` i `CP-01` poprawnie zaktualizowały RLOC na `10.250.0.22`, jednak zdalny węzeł `FE-B1-01` wciąż utrzymuje nieaktualny map-cache wskazujący na `10.250.0.21`, ponieważ nie otrzymał aktualizacji Pub/Sub ani SMR.'
        },
        'sda197-probe-smr-pubsub': {
          label: 'Sprawdź stan `subscriber` LISP na `FE-B1-01` oraz timery `away`/mobilności na `FE-B2-01`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+3 min MTTR): na `FE-B1-01` brakowało subskrypcji `publish-subscribe` dla `IID 4099`, a na `FE-B2-01` wyłączono SMR (`send-map-request-on-move` / `roam-notification`) podczas wcześniejszego testu laboratoryjnego, pozostawiając zdalne cache nieaktualnymi do wygaśnięcia TTL.'
        },
        'sda197-probe-stp': {
          label: 'Sprawdź root bridge Spanning Tree na `FE-B2-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): porty dostępowe SD-Access nie są mostkowane w górę przez STP; aktualizacje mobilności przesyłane są wyłącznie przez LISP Pub/Sub lub SMR.'
        }
      },
      stage3Hypotheses: {
        'sda197-hyp-1': {
          label: 'Zdalnemu węzłowi `FE-B1-01` brakuje subskrypcji LISP Pub/Sub dla `IID 4099`, a `FE-B2-01` tłumi powiadomienia roamingowe SMR, co pozostawia nieaktualne wpisy map-cache wskazujące na stary RLOC `10.250.0.21`.',
          feedback:
            'Potwierdzone: `CP-01` natychmiast pokazuje nowy RLOC `10.250.0.22`, podczas gdy `FE-B1-01` nadal wysyła ruch na `10.250.0.21`, dopóki wpis w cache nie wygaśnie.'
        },
        'sda197-hyp-2': {
          label: 'Laptop nie odnowił dzierżawy DHCP i zachował nieautoryzowany statyczny IP.',
          feedback:
            'Obalone: ta sama podsieć `10.251.10.0/24` w całej fabryce celowo zachowuje dokładnie ten sam adres IP podczas mobilności hostów LISP.'
        },
        'sda197-hyp-3': {
          label: 'Zduplikowany Anycast Gateway MAC na `FE-B2-01` i `FE-B2-02` zepsuł przełączanie Ethernet.',
          feedback:
            'Obalone: Anycast Gateway MAC MUSI być identyczny na wszystkich węzłach Edge w ramach VN, aby zapewnić płynną mobilność.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda197-act-safe': {
            label: 'Ponownie włącz subskrypcję LISP Pub/Sub (`publish-subscribe` / `map-notify`) na `FE-B1-01` i przywróć domyślne działanie mobilności/SMR na `FE-B2-01` przez uzgodnienie w Catalyst Center (`Provision > Device`), następnie przetestuj opóźnienie roamingu na żywo (<2 sekundy).',
            feedback:
              'Zatwierdzona poprawka: przywraca natychmiastowe rozpropagowanie aktualizacji RLOC na wszystkich węzłach Edge po przeniesieniu hosta.'
          },
          'sda197-act-clear-cron': {
            label: 'Zaplanuj aplet EEM wykonujący `clear ip lisp map-cache *` co 15 sekund na wszystkich przełącznikach Edge.',
            feedback:
              'Poważna niestabilność: powoduje ciągłe burze w Control Plane, wysokie CPU i straty pakietów dla każdej aktywnej sesji.'
          },
          'sda197-act-disable-sisf': {
            label: 'Wyłącz `device-tracking` na `FE-B2-01`, aby natychmiast zapominał odłączone hosty.',
            feedback:
              'Uszkadza `FE-B2-01`: uniemożliwia pozostałym podłączonym hostom na `FE-B2-01` rejestrację `/32` EID w LISP.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `show lisp session` jest w stanie `Up` na `FE-B1-01`, `FE-B2-01` i `FE-B2-02`.',
          'Potwierdź, że wszystkie trzy przełączniki Edge współdzielą spójną konfigurację IOS-XE LISP Pub/Sub wypchniętą przez Catalyst Center.'
        ],
        riskWarning:
          'Modyfikacja sekcji `router lisp` instance-id `map-cache`/`publish-subscribe` krótko opróżnia zdalne wpisy cache dla tej VN (~1 sekunda spadku ruchu podczas odbudowy).',
        preventionSummary:
          'Standaryzuj LISP Pub/Sub w całej lokalizacji fabryki (unikaj mieszania starszych węzłów pull-only z węzłami Pub/Sub) i uruchamiaj nocne audyty dryfu zgodności konfiguracji w Catalyst Center.'
      }
    }
  );

  // 198
  reg(
    'sda-sim-anycast-gw-mac-mismatch',
    {
      title: 'Кінцеві пристрої після переходу на комутатор Edge FE-B1-05 втрачають шлюз за замовчуванням до закінчення ARP-кешу',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Будь-який ноутбук або бездротовий клієнт, який переходить у роумінг на `FE-B1-05` (`10.251.10.0/24`, `Vlan1021`), продовжує працювати локально на L2, але втрачає доступ до інших підмереж приблизно на 4 хвилини, поки користувачі не перепідключаться або не очистять ARP.',
        reportedTopology:
          '`FE-B1-01..04 (Vlan1021 GW 10.251.10.1, MAC 0000.0c9f.f401)` проти `FE-B1-05 (Vlan1021 GW 10.251.10.1)`.',
        initialConstraints:
          'Не просіть користувачів очищати таблиці ARP і не скорочуйте оренду DHCP; виправте неузгоджений розподілений шлюз на `FE-B1-05`.'
      },
      stage2Probes: {
        'sda198-probe-svi-mac': {
          label: 'Порівняти MAC-адресу `show interface Vlan1021` і `show run interface Vlan1021` на `FE-B1-01` проти `FE-B1-05`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `FE-B1-05` використовує заводський апаратний MAC (`54a2.7405.5555`) замість фабричного Anycast Gateway MAC (`0000.0c9f.f401`). Клієнти після роумінгу продовжують надсилати L3-кадри на `0000.0c9f.f401`, які `FE-B1-05` відкидає, бо не володіє цим MAC!'
        },
        'sda198-probe-proxy-arp': {
          label: 'Перевірити `show ip arp` на тестовому хості після переходу в роумінг на `FE-B1-05`',
          analysis:
            'Підтверджувальні докази (+2 хв MTTR): підтверджує, що клієнт утримує справжній Anycast Gateway MAC до тайм-ауту, а потім перемикається на BIA MAC `FE-B1-05` — це доводить, що L3-пересилка запрацювала лише після вивчення неправильного MAC.'
        },
        'sda198-probe-bgp-leak': {
          label: 'Перевірити фільтр експорту BGP на Border `BN-01` для `10.251.10.0/24`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): анонси маршрутизації здорові; неправильний лише локальний Anycast Gateway MAC на `FE-B1-05`.'
        }
      },
      stage3Hypotheses: {
        'sda198-hyp-1': {
          label: 'На `FE-B1-05` `Vlan1021` відсутній єдиний Anycast Gateway MAC `0000.0c9f.f401` (використовується BIA `54a2.7405.5555`), тому L3-трафік клієнтів після роумінгу на кешований MAC шлюзу відкидається.',
          feedback:
            'Точний збіг: SD-Access Anycast Gateway вимагає однакових IP ТА однакового `mac-address` на кожному вузлі Edge, який обслуговує ту саму підмережу.'
        },
        'sda198-hyp-2': {
          label: 'Дублювання IP-адреси SVI `10.251.10.1` між вузлами Edge заборонене в SD-Access.',
          feedback:
            'Спростовано: ідентичні IP та MAC інтерфейсу SVI на всіх вузлах Edge всередині VRF І Є базовим дизайном Anycast Gateway в SD-Access.'
        },
        'sda198-hyp-3': {
          label: 'DHCP Option 3 (`default-router`) спрямував клієнтів на неправильний IP.',
          feedback:
            'Спростовано: клієнти вже звертаються до `10.251.10.1`; не збігається лише L2 MAC-адреса на `FE-B1-05`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda198-act-safe': {
            label: 'Налаштувати `mac-address 0000.0c9f.f401` (і відповідні `ip dhcp relay` / `no ip redirects` / `lisp mobility`) на `FE-B1-05` `Vlan1021`, щоб узгодити з `FE-B1-01..04`, а потім перевірити безшовний роумінг без зміни ARP шлюзу.',
            feedback:
              'Затверджене виправлення: відновлює однаковий Anycast Gateway MAC на всіх комутаторах Edge, які обслуговують `VN_CORP` `10.251.10.0/24`.'
          },
          'sda198-act-unique-gw': {
            label: 'Призначити унікальний IP шлюзу `10.251.10.254` на `FE-B1-05` і змінити його область DHCP.',
            feedback:
              'Руйнує архітектуру SD-Access: усуває мобільність у межах однієї підмережі та створює недетермінований поділ шлюзів.'
          },
          'sda198-act-arp-timer': {
            label: 'Поширити GPO зі зменшенням тайм-ауту ARP-кешу клієнтів Windows до 5 секунд.',
            feedback:
              'Маскує дефект, водночас заливаючи фабрику безперервним broadcast-трафіком ARP.'
          }
        },
        preconditions: [
          'Зчитайте точний Anycast Gateway MAC та параметри SVI зі здорового вузла Edge `FE-B1-01`.',
          'Переконайтеся, що `FE-B1-05` синхронізовано в Catalyst Center, щоб майбутні повторні розгортання зберегли `0000.0c9f.f401`.'
        ],
        riskWarning:
          'Зміна `mac-address` на активному SVI спричиняє коротке оновлення MAC всередині `FE-B1-05`; клієнти, які зараз використовують помилковий BIA MAC `54a2.7405.5555`, виконають повторний ARP за кілька секунд.',
        preventionSummary:
          'Проводьте автоматизовані перевірки узгодженості MAC-адрес SVI Anycast Gateway на всіх вузлах Edge для кожного VLAN/VN після будь-якого ручного ремонту або імпорту brownfield.'
      }
    },
    {
      title: 'Hosty przenoszone na przełącznik Edge FE-B1-05 tracą bramę domyślną do wygaśnięcia cache ARP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Każdy laptop lub klient bezprzewodowy przechodzący w roamingu na `FE-B1-05` (`10.251.10.0/24`, `Vlan1021`) nadal działa lokalnie w warstwie L2, lecz traci dostęp poza podsieć na ~4 minuty, dopóki użytkownicy się nie rozłączą/połączą ponownie lub nie wyczyszczą ARP.',
        reportedTopology:
          '`FE-B1-01..04 (Vlan1021 GW 10.251.10.1, MAC 0000.0c9f.f401)` kontra `FE-B1-05 (Vlan1021 GW 10.251.10.1)`.',
        initialConstraints:
          'Nie każ użytkownikom czyścić tablic ARP ani nie skracaj dzierżaw DHCP; napraw niespójną rozproszoną bramę na `FE-B1-05`.'
      },
      stage2Probes: {
        'sda198-probe-svi-mac': {
          label: 'Porównaj adres MAC `show interface Vlan1021` i `show run interface Vlan1021` na `FE-B1-01` kontra `FE-B1-05`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `FE-B1-05` używa wypalonego sprzętowego MAC (`54a2.7405.5555`) zamiast fabrycznego Anycast Gateway MAC (`0000.0c9f.f401`). Klienci po roamingu nadal wysyłają ramki L3 na `0000.0c9f.f401`, które `FE-B1-05` odrzuca, ponieważ nie posiada tego MAC!'
        },
        'sda198-probe-proxy-arp': {
          label: 'Sprawdź `show ip arp` na hoście testowym po roamingu na `FE-B1-05`',
          analysis:
            'Dowód pomocniczy (+2 min MTTR): potwierdza, że klient zachowuje właściwy Anycast Gateway MAC do upłynięcia timeoutu, a następnie przełącza się na BIA MAC `FE-B1-05` — dowodząc, że forwarding L3 działa dopiero po nauczeniu się błędnego MAC.'
        },
        'sda198-probe-bgp-leak': {
          label: 'Sprawdź filtr eksportu BGP na Borderze `BN-01` dla `10.251.10.0/24`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): rozgłaszanie tras działa poprawnie; błędny jest jedynie lokalny Anycast Gateway MAC na `FE-B1-05`.'
        }
      },
      stage3Hypotheses: {
        'sda198-hyp-1': {
          label: 'Na `FE-B1-05` `Vlan1021` brakuje jednolitego Anycast Gateway MAC `0000.0c9f.f401` (używa BIA `54a2.7405.5555`), przez co ruch L3 hostów po roamingu na buforowany MAC bramy jest odrzucany.',
          feedback:
            'Dokładne dopasowanie: SD-Access Anycast Gateway wymaga identycznego IP ORAZ identycznego `mac-address` na każdym węźle Edge obsługującym tę samą podsieć.'
        },
        'sda198-hyp-2': {
          label: 'Duplikat adresu IP SVI `10.251.10.1` na węzłach Edge jest niedozwolony w SD-Access.',
          feedback:
            'Obalone: identyczny IP i MAC SVI na wszystkich węzłach Edge w obrębie VRF STANOWI podstawową architekturę Anycast Gateway w SD-Access.'
        },
        'sda198-hyp-3': {
          label: 'DHCP Option 3 (`default-router`) skierował klientów na błędny IP.',
          feedback:
            'Obalone: klienci już kierują się na `10.251.10.1`; niezgodny jest wyłącznie adres MAC warstwy 2 na `FE-B1-05`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda198-act-safe': {
            label: 'Skonfiguruj `mac-address 0000.0c9f.f401` (oraz pasujące `ip dhcp relay` / `no ip redirects` / `lisp mobility`) na `FE-B1-05` `Vlan1021`, aby dopasować do `FE-B1-01..04`, a potem zweryfikuj płynny roaming bez zmiany ARP bramy.',
            feedback:
              'Zatwierdzona poprawka: przywraca identyczny Anycast Gateway MAC na wszystkich przełącznikach Edge obsługujących `VN_CORP` `10.251.10.0/24`.'
          },
          'sda198-act-unique-gw': {
            label: 'Przypisz unikalny IP bramy `10.251.10.254` na `FE-B1-05` i zmień jego zakres DHCP.',
            feedback:
              'Łamie architekturę SD-Access: eliminuje mobilność w pojedynczej podsieci i wymusza niedeterministyczny podział bram.'
          },
          'sda198-act-arp-timer': {
            label: 'Wypchnij GPO skracające timeout cache ARP klientów Windows do 5 sekund.',
            feedback:
              'Maskuje usterkę, zalewając jednocześnie fabrykę ciągłym ruchem broadcast ARP.'
          }
        },
        preconditions: [
          'Odczytaj dokładny Anycast Gateway MAC oraz atrybuty SVI ze sprawnego węzła Edge `FE-B1-01`.',
          'Potwierdź, że `FE-B1-05` jest uzgodniony w Catalyst Center, aby przyszłe provisioningi zachowały `0000.0c9f.f401`.'
        ],
        riskWarning:
          'Zmiana `mac-address` na aktywnym SVI wysyła krótką aktualizację MAC wewnątrz `FE-B1-05`; klienci aktualnie korzystający z błędnego BIA MAC `54a2.7405.5555` odnowią ARP w ciągu kilku sekund.',
        preventionSummary:
          'Weryfikuj spójność MAC interfejsów SVI Anycast Gateway na wszystkich węzłach Edge dla każdego VLAN/VN za pomocą automatycznych audytów zgodności konfiguracji po każdej ręcznej naprawie lub imporcie brownfield.'
      }
    }
  );

  // 199
  reg(
    'sda-sim-lisp-negative-mapreply-action',
    {
      title: 'Комутатор Edge мовчки відкидає весь трафік до зовнішніх інтернет-призначень із "action=drop"',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Усі користувачі фабрики у `VN_CORP` (`10.251.10.0/24`) без проблем досягають внутрішніх кінцевих пристроїв фабрики, але трафік до будь-якої зовнішньої IP-адреси (`203.0.113.25`, `198.51.100.10`) повністю зупиняється на локальному комутаторі Edge `FE-B1-02`.',
        reportedTopology:
          '`FE-B1-02 (10.250.0.22)` -> `CP-01 (10.250.0.10)` -> `BN-01 (10.250.0.100)` -> `Internet / 203.0.113.25`.',
        initialConstraints:
          'Збережіть ізоляцію невідомих EID для нерозподілених внутрішніх підмереж фабрики; лише зовнішні/нефабричні призначення мають нативно пересилатися до Border (`PETR`).'
      },
      stage2Probes: {
        'sda199-probe-mapcache-neg': {
          label: 'Перевірити запис LISP map-cache для `203.0.113.25` і `0.0.0.0/0` на `FE-B1-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): негативний запис map-cache для `0.0.0.0/0` має `action: drop` замість `forward-native` / інкапсуляції до Border PETR `10.250.0.100`. Кожен зовнішній пакет локально відкидається на `FE-B1-02`.'
        },
        'sda199-probe-cp-site': {
          label: 'Перевірити реєстрацію `default-eid` / `use-petr` від `BN-01` на `CP-01`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): на `FE-B1-02` немає `use-petr 10.250.0.100` І `BN-01` не реєструє доступність за замовчуванням/зовнішні маршрути для `IID 4099`, через що негативні Map-Reply від `CP-01` перетворюються на `action: drop`.'
        },
        'sda199-probe-sgt-drop': {
          label: 'Перевірити лічильники відкидання SGACL на `FE-B1-02`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): нуль блокувань SGACL; пакети гинуть під час пошуку в таблиці пересилки LISP (`action: drop`) ще до вихідної оцінки SGACL.'
        }
      },
      stage3Hypotheses: {
        'sda199-hyp-1': {
          label: 'Відсутність `use-petr` / реєстрації маршруту за замовчуванням на Border змушує негативний map-cache `0.0.0.0/0` на `FE-B1-02` встановлювати `action: drop`, мовчки відкидаючи весь зовнішній нефабричний трафік локально.',
          feedback:
            'Точний збіг: `Negative cache entry, action: drop` у `show lisp instance-id 4099 ipv4 map-cache` доводить, що Edge не має цільового RLOC PETR/Border для не-EID призначень.'
        },
        'sda199-hyp-2': {
          label: 'Міжмережевий екран Fusion відкинув вихідні зворотні пакети HTTP/HTTPS.',
          feedback:
            'Спростовано: жоден пакет взагалі не залишив `FE-B1-02` у напрямку `BN-01` чи Fusion Firewall.'
        },
        'sda199-hyp-3': {
          label: 'Збій DNS завадив клієнтам розвʼязувати зовнішні імена.',
          feedback:
            'Спростовано: прямі ping на числову зовнішню IP-адресу `203.0.113.25` зазнають невдачі на тому самому записі `action: drop`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda199-act-safe': {
            label: 'Відновити `use-petr 10.250.0.100` (і перевірити `proxy-etr` та експорт маршруту за замовчуванням `0.0.0.0/0` на `BN-01` для `VN_CORP` `IID 4099`), очистити лише застарілий негативний запис map-cache `0.0.0.0/0` на `FE-B1-02` і перевірити поведінку `forward-native` / `encap -> 10.250.0.100`.',
            feedback:
              'Затверджене виправлення: спрямовує невідомі нефабричні призначення через вузол Border, залишаючи нерозподілений внутрішній простір фабрики ізольованим.'
          },
          'sda199-act-static-global': {
            label: 'Додати глобальний статичний маршрут `ip route vrf VN_CORP 0.0.0.0 0.0.0.0 10.250.0.100 global` на `FE-B1-02`.',
            feedback:
              'Непридатне рішення для SD-Access: обходить інкапсуляцію VXLAN-GPO і виводить оверлейний VRF-трафік напряму в таблицю маршрутизації underlay.'
          },
          'sda199-act-disable-lisp': {
            label: 'Повністю вимкнути LISP на `FE-B1-02` і зʼєднати `VN_CORP` напряму мостом до `BN-01`.',
            feedback:
              'Руйнує оверлейну архітектуру фабрики та ламає макро-/мікросегментацію в усьому кампусі.'
          }
        },
        preconditions: [
          'Перевірте, що `BN-01` (`10.250.0.100`) дійсно має валідний маршрут `0.0.0.0/0` усередині `vrf VN_CORP` і ввімкнений `ipv4 proxy-etr`.',
          'Підтвердьте, що `use-petr` вказує на Loopback0 Border, доступний через IS-IS.'
        ],
        riskWarning:
          'Не встановлюйте `action: natively-forward` на маршрутизатор underlay без підтримки VRF `VN_CORP`; завжди інкапсулюйте зовнішній трафік через PETR (`BN-01`), щоб зберегти контекст VRF і SGT.',
        preventionSummary:
          'Додайте перевірки дії негативного map-reply (`ніколи action: drop для 0.0.0.0/0 на активних VN із виходом в Інтернет`) до скриптів верифікації після змін.'
      }
    },
    {
      title: 'Przełącznik Edge po cichu odrzuca cały ruch do zewnętrznych celów internetowych z "action=drop"',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Wszyscy użytkownicy fabryki w `VN_CORP` (`10.251.10.0/24`) bez problemu osiągają wewnętrzne hosty fabryki, lecz ruch do dowolnego zewnętrznego IP (`203.0.113.25`, `198.51.100.10`) zatrzymuje się na lokalnym przełączniku Edge `FE-B1-02`.',
        reportedTopology:
          '`FE-B1-02 (10.250.0.22)` -> `CP-01 (10.250.0.10)` -> `BN-01 (10.250.0.100)` -> `Internet / 203.0.113.25`.',
        initialConstraints:
          'Zachowaj izolację nieznanych EID dla nieprzydzielonych wewnętrznych podsieci fabryki; tylko cele zewnętrzne/niefabryczne powinny natywnie kierować się do Bordera (`PETR`).'
      },
      stage2Probes: {
        'sda199-probe-mapcache-neg': {
          label: 'Sprawdź wpis LISP map-cache dla `203.0.113.25` i `0.0.0.0/0` na `FE-B1-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): negatywny wpis map-cache dla `0.0.0.0/0` ma `action: drop` zamiast `forward-native` / enkapsulacji do Border PETR `10.250.0.100`. Każdy pakiet zewnętrzny trafia w `drop` lokalnie na `FE-B1-02`.'
        },
        'sda199-probe-cp-site': {
          label: 'Sprawdź rejestrację `default-eid` / `use-petr` z `BN-01` na `CP-01`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): `FE-B1-02` nie ma `use-petr 10.250.0.100` ORAZ `BN-01` nie rejestruje osiągalności domyślnej/zewnętrznej dla `IID 4099`, przez co negatywne odpowiedzi Map-Reply z `CP-01` rozwiązują się do `action: drop`.'
        },
        'sda199-probe-sgt-drop': {
          label: 'Sprawdź liczniki odrzuceń SGACL na `FE-B1-02`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): zero odrzuceń SGACL; pakiety giną przy wyszukiwaniu w tablicy forwardingu LISP (`action: drop`) jeszcze przed wyjściową oceną SGACL.'
        }
      },
      stage3Hypotheses: {
        'sda199-hyp-1': {
          label: 'Brak `use-petr` / rejestracji trasy domyślnej na Borderze powoduje, że negatywny map-cache `0.0.0.0/0` na `FE-B1-02` instaluje `action: drop`, po cichu odrzucając lokalnie cały zewnętrzny ruch niefabryczny.',
          feedback:
            'Dokładne dopasowanie: `Negative cache entry, action: drop` w `show lisp instance-id 4099 ipv4 map-cache` dowodzi, że Edge nie ma docelowego RLOC PETR/Border dla celów spoza EID.'
        },
        'sda199-hyp-2': {
          label: 'Firewall Fusion odrzucił wychodzące pakiety zwrotne HTTP/HTTPS.',
          feedback:
            'Obalone: żaden pakiet nigdy nie opuścił `FE-B1-02` w kierunku `BN-01` ani Fusion Firewall.'
        },
        'sda199-hyp-3': {
          label: 'Awaria DNS uniemożliwiła klientom rozwiązywanie nazw zewnętrznych.',
          feedback:
            'Obalone: bezpośrednie pingi do liczbowego zewnętrznego IP `203.0.113.25` zawodzą na dokładnie tym samym wpisie `action: drop`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda199-act-safe': {
            label: 'Przywróć `use-petr 10.250.0.100` (oraz zweryfikuj `proxy-etr` + eksport domyślny `0.0.0.0/0` na `BN-01` dla `VN_CORP` `IID 4099`), wyczyść wyłącznie nieaktualny negatywny wpis map-cache `0.0.0.0/0` na `FE-B1-02` i potwierdź działanie `forward-native` / `encap -> 10.250.0.100`.',
            feedback:
              'Zatwierdzona poprawka: kieruje nieznane cele niefabryczne przez węzeł Border, zachowując izolację nieprzydzielonej przestrzeni wewnątrz fabryki.'
          },
          'sda199-act-static-global': {
            label: 'Dodaj globalną trasę statyczną `ip route vrf VN_CORP 0.0.0.0 0.0.0.0 10.250.0.100 global` na `FE-B1-02`.',
            feedback:
              'Niepoprawne w SD-Access: omija enkapsulację VXLAN-GPO i powoduje wyciek ruchu overlay VRF bezpośrednio do tablicy routingu underlay.'
          },
          'sda199-act-disable-lisp': {
            label: 'Wyłącz całkowicie LISP na `FE-B1-02` i zmostkuj `VN_CORP` bezpośrednio do `BN-01`.',
            feedback:
              'Niszczy architekturę overlay fabryki i łamie makro-/mikro-segmentację w całym kampusie.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `BN-01` (`10.250.0.100`) rzeczywiście posiada poprawną trasę `0.0.0.0/0` w `vrf VN_CORP` i ma włączony `ipv4 proxy-etr`.',
          'Potwierdź, że `use-petr` wskazuje na Loopback0 Bordera osiągalny przez IS-IS.'
        ],
        riskWarning:
          'Nie ustawiaj `action: natively-forward` do routera underlay nieświadomego VRF `VN_CORP`; zawsze enkapsuluj ruch zewnętrzny przez PETR (`BN-01`), aby zachować kontekst VRF i SGT.',
        preventionSummary:
          'Uwzględnij asercje akcji negatywnego map-reply (`nigdy action: drop dla 0.0.0.0/0 na aktywnych VN z dostępem do Internetu`) w skryptach weryfikacyjnych po zmianach.'
      }
    }
  );

  // 200
  reg(
    'sda-sim-cp-node-overload-churn',
    {
      title: 'Вузол Control Plane CP-01 підскакує до 98% CPU через шторм LISP Map-Register на майданчику',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Підключення кінцевих пристроїв по всій фабриці різко сповільнилося, і нові ноутбуки чекають 30+ секунд на звʼязність. `CP-01` (`10.250.0.10`) показує `98%` CPU, тоді як резервний `CP-02` (`10.250.0.11`) завантажений на `12%`.',
        reportedTopology:
          '`85 Edge switches` -> `CP-01 (10.250.0.10, primary)` & `CP-02 (10.250.0.11, backup)`.',
        initialConstraints:
          'Не перезавантажуйте `CP-01` наосліп до виявлення джерела шторму, інакше шторм просто виведе з ладу й `CP-02`.'
      },
      stage2Probes: {
        'sda200-probe-cp-cpu': {
          label: 'Перевірити `show processes cpu sorted` і статистику частоти повідомлень LISP на `CP-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): процес `LISP Control` споживає `74.2%` CPU майже повністю через один комутатор Edge (`FE-B4-07`, `10.250.0.47`), що генерує `4,490` пакетів Map-Register за секунду!'
        },
        'sda200-probe-fe47-flap': {
          label: 'Перевірити журнал подій `FE-B4-07` і сповіщення про дублікати IP/MAC flapping',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): хтось підключив некерований хаб/міні-комутатор із петлею в порти `Gi1/0/5` і `Gi1/0/6` на `FE-B4-07`, що спричиняє швидкий флапінг MAC/EID і заливає `CP-01` пакетами Map-Register.'
        },
        'sda200-probe-ise-load': {
          label: 'Перевірити панель затримки автентифікації ISE PSN',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): автентифікація ISE здорова; вузьким місцем є виключно насичення CPU процесу `LISP Control` на `CP-01` через флапінг портів доступу.'
        }
      },
      stage3Hypotheses: {
        'sda200-hyp-1': {
          label: 'Петля Layer 2 / хост із флапінгом на портах `Gi1/0/5–6` комутатора `FE-B4-07` згенерували `4,490` Map-Register/сек, перевантаживши CPU процесу `LISP Control` на основному Control Plane `CP-01`.',
          feedback:
            'Підтверджено: ізоляція `FE-B4-07` напряму усуває понад 93% шторму Map-Register на `CP-01`.'
        },
        'sda200-hyp-2': {
          label: 'Апаратне забезпечення Control Plane Catalyst 9500 вичерпало ресурс і потребує негайної заміни RMA.',
          feedback:
            'Спростовано: апаратне забезпечення справне; навантаження на CPU викликане суто зовнішнім сигнальним штормом.'
        },
        'sda200-hyp-3': {
          label: 'Витік повної інтернет-таблиці BGP заповнив RIB на `CP-01`.',
          feedback:
            'Спростовано: топ-процесом за CPU є `LISP Control`, а не `BGP Router`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda200-act-safe': {
            label: 'Помістити в карантин / вимкнути порти з петлею (`Gi1/0/5–6`) на `FE-B4-07`, переконатися, що частота Map-Register на `CP-01` падає нижче `100/sec`, а CPU нормалізується, потім застосувати `storm-control` / `bpduguard` і ліміти LISP dampening/CoPP.',
            feedback:
              'Затверджена точкова локалізація: зупиняє шторм рівно на вхідній межі без перезавантаження `CP-01` і без впливу на `CP-02`.'
          },
          'sda200-act-reload-cp': {
            label: 'Негайно виконати `reload` на `CP-01`, щоб очистити чергу CPU.',
            feedback:
              'Небезпечно: перекине той самий шторм `4,490` msg/sec на `CP-02`, перетворивши деградацію майданчика на повну відмову обох Control Plane.'
          },
          'sda200-act-shut-uplink': {
            label: 'Одночасно вимкнути аплінки всіх комутаторів Edge на `CP-01`.',
            feedback:
              'Величезний радіус ураження: зачепить 84 здорові комутатори Edge замість ізоляції двох портів із петлею на `FE-B4-07`.'
          }
        },
        preconditions: [
          'Переконайтеся, що `Gi1/0/5` і `Gi1/0/6` належать до користувацького access VLAN (а не до критичних OT/медичних аплінків) перед вимкненням.',
          'Підтвердьте, що `CP-02` залишається здоровим (`<20%` CPU) протягом локалізації.'
        ],
        riskWarning:
          'Ніколи не пропускайте ізоляцію кореневого джерела під час шторму CPU на Control Plane; перезапуск або перемикання вузлів Control Plane лише переносить шторм.',
        preventionSummary:
          'Закріплюйте `spanning-tree bpduguard enable`, `storm-control` і ліміти `max-mac` (`switchport port-security`) на всіх портах доступу фабрики; відстежуйте `Map-Registers rx/sec` на кожен RLOC на `CP-01/02` у дашбордах телеметрії.'
      }
    },
    {
      title: 'Węzeł Control Plane CP-01 osiąga 98% CPU wskutek burzy LISP Map-Register w lokalizacji',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Włączanie hostów w całej fabryce drastycznie spowolniło i nowe laptopy czekają 30+ sekund na łączność. `CP-01` (`10.250.0.10`) pokazuje `98%` CPU, podczas gdy zapasowy `CP-02` (`10.250.0.11`) utrzymuje `12%`.',
        reportedTopology:
          '`85 Edge switches` -> `CP-01 (10.250.0.10, primary)` & `CP-02 (10.250.0.11, backup)`.',
        initialConstraints:
          'Nie restartuj ślepo `CP-01` przed zidentyfikowaniem źródła burzy, w przeciwnym razie burza powali również `CP-02`.'
      },
      stage2Probes: {
        'sda200-probe-cp-cpu': {
          label: 'Sprawdź `show processes cpu sorted` i statystyki szybkości komunikatów LISP na `CP-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): proces `LISP Control` zużywa `74.2%` CPU niemal wyłącznie z powodu jednego przełącznika Edge (`FE-B4-07`, `10.250.0.47`), który wysyła `4,490` komunikatów Map-Register na sekundę!'
        },
        'sda200-probe-fe47-flap': {
          label: 'Sprawdź dziennik zdarzeń `FE-B4-07` i alerty duplikatów IP/flappingu MAC',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): ktoś podłączył niezarządzany hub/mini-switch w pętli do `Gi1/0/5` i `Gi1/0/6` na `FE-B4-07`, wywołując szybki flapping MAC/EID zalewający `CP-01` pakietami Map-Register.'
        },
        'sda200-probe-ise-load': {
          label: 'Sprawdź panel opóźnień uwierzytelniania ISE PSN',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): uwierzytelnianie ISE jest zdrowe; wąskim gardłem jest wyłącznie nasycenie CPU procesu `LISP Control` na `CP-01` spowodowane flappingiem portów dostępowych.'
        }
      },
      stage3Hypotheses: {
        'sda200-hyp-1': {
          label: 'Pętla warstwy 2 / niestabilny host na `FE-B4-07` `Gi1/0/5–6` wygenerował `4,490` Map-Register/sek, wysycając CPU `LISP Control` na głównym Control Plane `CP-01`.',
          feedback:
            'Potwierdzone: izolacja `FE-B4-07` bezpośrednio odpowiada za >93% burzy Map-Register uderzającej w `CP-01`.'
        },
        'sda200-hyp-2': {
          label: 'Sprzęt Control Plane Catalyst 9500 zużył się i wymaga natychmiastowej wymiany RMA.',
          feedback:
            'Obalone: sprzęt jest sprawny; obciążenie CPU wynika wyłącznie z zewnętrznej burzy sygnalizacyjnej.'
        },
        'sda200-hyp-3': {
          label: 'Wyciek pełnej tablicy internetowej BGP zapełnił RIB na `CP-01`.',
          feedback:
            'Obalone: głównym procesem obciążającym CPU jest `LISP Control`, a nie `BGP Router`.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda200-act-safe': {
            label: 'Odizoluj/wyłącz zapętlone porty dostępowe (`Gi1/0/5–6`) na `FE-B4-07`, zweryfikuj spadek Map-Register na `CP-01` poniżej `100/sec` i normalizację CPU, a następnie zastosuj `storm-control` / `bpduguard` oraz limity LISP dampening/CoPP.',
            feedback:
              'Zatwierdzone chirurgiczne powstrzymanie: zatrzymuje burzę na dokładnej krawędzi wejściowej bez restartu `CP-01` i bez wpływu na `CP-02`.'
          },
          'sda200-act-reload-cp': {
            label: 'Natychmiast wykonaj `reload` na `CP-01`, aby wyczyścić kolejkę CPU.',
            feedback:
              'Niebezpieczne: przerzuca dokładnie tę samą burzę `4,490` msg/sec na `CP-02`, zamieniając degradację w całkowitą awarię obu Control Plane.'
          },
          'sda200-act-shut-uplink': {
            label: 'Wyłącz jednocześnie uplinki wszystkich przełączników Edge na `CP-01`.',
            feedback:
              'Ogromny zasięg awarii: dotyka 84 zdrowe przełączniki Edge zamiast wyizolowania dwóch zapętlonych portów na `FE-B4-07`.'
          }
        },
        preconditions: [
          'Sprawdź, czy `Gi1/0/5` i `Gi1/0/6` należą do dostępowego VLAN użytkowników (nie do krytycznych uplinków OT/medycznych) przed ich wyłączeniem.',
          'Potwierdź, że `CP-02` pozostaje zdrowy (`<20%` CPU) podczas całej operacji.'
        ],
        riskWarning:
          'Nigdy nie pomijaj izolacji źródła podczas burzy CPU w Control Plane; restart lub failover węzłów Control Plane jedynie przenosi burzę.',
        preventionSummary:
          'Wymuszaj `spanning-tree bpduguard enable`, `storm-control` i limity `max-mac` (`switchport port-security`) na wszystkich portach dostępowych fabryki; monitoruj `Map-Registers rx/sec` per RLOC na `CP-01/02` w panelach telemetrycznych.'
      }
    }
  );

  // 201
  reg(
    'sda-sim-vxlan-gpo-asic-drop',
    {
      title: 'Клієнти на лінійній карті слота 3 шасі втрачають увесь міжкомутаторний трафік, тоді як слоти 1–2 працюють',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У головному розподільчому вузлі Building 1 (`FE-CORE-C9407`) кінцеві пристрої у слотах лінійних карт `1` і `2` нормально бачать увесь кампус, але після встановлення запасної лінійної карти у слот `3` (`C9400-LC-48TX` проти застарілого SKU без підтримки SD-Access) жоден пакет зі слота `3` не доходить до віддалених вузлів Edge.',
        reportedTopology:
          '`Clients` -> `FE-CORE-C9407 Slot 3` -> `SUP-1 (UADP 2.0)` -> `VXLAN-GPO udp/4789` -> `Remote Edge`.',
        initialConstraints:
          'Не вмикайте програмну комутацію VXLAN через CPU на робочому шасі; спершу перевірте точну матрицю сумісності ASIC/SDM/апаратного забезпечення.'
      },
      stage2Probes: {
        'sda201-probe-hw-fed': {
          label: 'Перевірити інвентаризацію лінійних карт, шаблон SDM і лічильники відкидання VXLAN у FED',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): дві критичні знахідки апаратного рівня! По-перше, `VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP` стрімко зростає виключно на слоті 3 (`492,811` втрат), бо старіша карта без підтримки VXLAN (або неправильно налаштований шаблон SDM без виділення `vxlan-gpo` після встановлення карти) не може апаратно інкапсулювати заголовки GPO/SGT.'
        },
        'sda201-probe-compat-matrix': {
          label: 'Перевірити журнал платформи IOS-XE `17.12.x` на попередження завантаження лінійної карти та прапорці ролі фабрики',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): платформа прямо записує в лог, що модуль слота 3 / шаблон SDM не може виконувати апаратну інкапсуляцію VXLAN-GPO, пояснюючи, чому слоти 1–2 працюють, а слот 3 мовчки відкидає міжфабричні потоки.'
        },
        'sda201-probe-lisp-eid': {
          label: 'Перевірити, чи зареєструвалися кінцеві пристрої слота 3 на `CP-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): реєстрація в control plane повністю здорова! Збій відбувається виключно в апаратному конвеєрі data plane VXLAN-GPO слота 3.'
        }
      },
      stage3Hypotheses: {
        'sda201-hyp-1': {
          label: 'Шасі `FE-CORE-C9407` працює з неправильним апаратним шаблоном SDM (`default`) разом із несумісною/непідтримуваною лінійною картою в слоті 3 без мікрокоду VXLAN-GPO, що спричиняє апаратні відкидання `VXLAN_ENCAP_UNSUPPORTED`.',
          feedback:
            'Підтверджено лічильниками `VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP` виключно на слоті 3 та журналом завантаження `%IOSXE-3-PLATFORM`.'
        },
        'sda201-hyp-2': {
          label: 'MTU underlay IS-IS встановлено в `1500` на аплінках `FE-CORE-C9407`.',
          feedback:
            'Спростовано: слоти 1 і 2 проходять тими самими аплінками без жодної втрати пакетів.'
        },
        'sda201-hyp-3': {
          label: 'ISE надіслав `Deny All` SGACL виключно користувачам слота 3.',
          feedback:
            'Спростовано: втрати відбуваються в апаратному лічильнику винятків `VXLAN_ENCAP_UNSUPPORTED`, а не в лічильниках SGACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda201-act-safe': {
            label: 'Запланувати вікно обслуговування для заміни несумісної лінійної карти слота 3 на підтримуваний SKU лінійної карти SD-Access за матрицею сумісності Catalyst Center, застосувати правильний шаблон SDM для SD-Access (`sdm prefer distribution` / ліцензія `network-advantage`), перезавантажити шасі та перевірити нуль втрат `VXLAN_ENCAP_UNSUPPORTED`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює повноцінну лінійну апаратну інкапсуляцію VXLAN-GPO на всіх слотах.'
          },
          'sda201-act-punt-cpu': {
            label: 'Примусити інкапсуляцію VXLAN переходити на програмний шлях CPU шасі для портів слота 3.',
            feedback:
              'Порушує обмеження і перевантажує шасі: програмна комутація гігабітів трафіку VXLAN-GPO вичерпає CPU супервізора.'
          },
          'sda201-act-disable-sgt': {
            label: 'Прибрати заголовки TrustSec SGT глобально по всьому кампусу, щоб спростити пакети.',
            feedback:
              'Серйозна регресія безпеки, яка не усуває базову проблему несумісної лінійної карти / шаблону SDM.'
          }
        },
        preconditions: [
          'Перевірте PID цільової лінійної карти, апаратну ревізію, рівень ліцензії (`Network Advantage` + `DNA Advantage`) та сумісність із супервізором в офіційній матриці підтримки обладнання Cisco SD-Access.',
          'Підтвердьте схвалення вікна обслуговування для перезавантаження шасі, необхідного після зміни шаблону SDM.'
        ],
        riskWarning:
          'Зміна `sdm prefer` вимагає повного перезавантаження шасі та тимчасово вимикає всі порти на слотах 1–3. Перевірте резервування стека/шасі перед виконанням.',
        preventionSummary:
          'Обмежте закупівлю запасного обладнання RMA суворо матрицею сумісності Cisco SD-Access і перевіряйте `show sdm prefer` + `show license` під час кожного стендового тестування шасі.'
      }
    },
    {
      title: 'Klienci na karcie liniowej slotu 3 tracą cały ruch międzyprzełącznikowy, podczas gdy sloty 1–2 działają',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'W głównym węźle MDF budynku Building 1 (`FE-CORE-C9407`) hosty w slotach kart liniowych `1` i `2` komunikują się poprawnie z całym kampusem, lecz po montażu zapasowej karty liniowej w slocie `3` (`C9400-LC-48TX` kontra starszy SKU bez SD-Access) żaden pakiet ze slotu `3` nie dociera do zdalnych węzłów Edge.',
        reportedTopology:
          '`Clients` -> `FE-CORE-C9407 Slot 3` -> `SUP-1 (UADP 2.0)` -> `VXLAN-GPO udp/4789` -> `Remote Edge`.',
        initialConstraints:
          'Nie wymuszaj programowego przekazywania VXLAN na CPU na produkcyjnym chassis; najpierw zweryfikuj dokładną macierz zgodności ASIC/SDM/sprzętu.'
      },
      stage2Probes: {
        'sda201-probe-hw-fed': {
          label: 'Sprawdź inwentarz kart liniowych, szablon SDM oraz liczniki odrzuceń VXLAN w FED',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): dwa krytyczne znaleziska sprzętowe! Po pierwsze, `VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP` rośnie wyłącznie w slocie 3 (`492,811` odrzuceń), ponieważ starsza karta bez wsparcia VXLAN (lub źle skonfigurowany szablon SDM bez alokacji `vxlan-gpo` po włożeniu karty) nie potrafi sprzętowo enkapsulować nagłówków GPO/SGT.'
        },
        'sda201-probe-compat-matrix': {
          label: 'Sprawdź log platformy IOS-XE `17.12.x` pod kątem ostrzeżeń startowych karty liniowej i flag roli fabryki',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): platforma wprost loguje, że moduł slotu 3 / szablon SDM nie obsługuje sprzętowej enkapsulacji VXLAN-GPO, wyjaśniając, dlaczego sloty 1–2 działają, a slot 3 po cichu odrzuca przepływy międzyfabryczne.'
        },
        'sda201-probe-lisp-eid': {
          label: 'Sprawdź, czy hosty ze slotu 3 zarejestrowały się na `CP-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): rejestracja w control plane jest w pełni zdrowa! Awaria leży wyłącznie w sprzętowym potoku data plane VXLAN-GPO slotu 3.'
        }
      },
      stage3Hypotheses: {
        'sda201-hyp-1': {
          label: 'Chassis `FE-CORE-C9407` działa na błędnym sprzętowym szablonie SDM (`default`) wraz z niekompatybilną/nieobsługiwaną kartą liniową w slocie 3 pozbawioną mikrokodu VXLAN-GPO, powodując sprzętowe odrzucenia `VXLAN_ENCAP_UNSUPPORTED`.',
          feedback:
            'Potwierdzone licznikami `VXLAN_ENCAP_UNSUPPORTED / LISP_GPO_DROP` wyłącznie na slocie 3 oraz logiem startowym `%IOSXE-3-PLATFORM`.'
        },
        'sda201-hyp-2': {
          label: 'MTU underlay IS-IS ustawiono na `1500` na uplinkach `FE-CORE-C9407`.',
          feedback:
            'Obalone: sloty 1 i 2 przechodzą przez dokładnie te same uplinki bez strat pakietów.'
        },
        'sda201-hyp-3': {
          label: 'ISE wypchnął `Deny All` SGACL wyłącznie do użytkowników slotu 3.',
          feedback:
            'Obalone: odrzucenia występują w sprzętowym liczniku wyjątków `VXLAN_ENCAP_UNSUPPORTED`, a nie w licznikach SGACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda201-act-safe': {
            label: 'Zaplanuj okno serwisowe w celu wymiany niekompatybilnej karty liniowej slotu 3 na obsługiwany SKU SD-Access zgodnie z macierzą zgodności Catalyst Center, ustaw poprawny szablon SDM SD-Access (`sdm prefer distribution` / licencja `network-advantage`), zrestartuj chassis i zweryfikuj zero odrzuceń `VXLAN_ENCAP_UNSUPPORTED`.',
            feedback:
              'Zatwierdzona deterministyczna poprawka: przywraca pełną sprzętową enkapsulację ASIC VXLAN-GPO line-rate we wszystkich slotach.'
          },
          'sda201-act-punt-cpu': {
            label: 'Wymuś kierowanie enkapsulacji VXLAN do programowej ścieżki CPU chassis dla portów slotu 3.',
            feedback:
              'Narusza ograniczenie i przeciąża chassis: programowe przełączanie gigabitów ruchu VXLAN-GPO wyczerpuje CPU nadzorcy (Supervisor).'
          },
          'sda201-act-disable-sgt': {
            label: 'Usuń nagłówki TrustSec SGT globalnie w całym kampusie, aby uprościć pakiety.',
            feedback:
              'Poważna regresja bezpieczeństwa i brak naprawy źródłowego problemu niezgodnej karty liniowej / szablonu SDM.'
          }
        },
        preconditions: [
          'Zweryfikuj PID docelowej karty liniowej, rewizję sprzętową, poziom licencji (`Network Advantage` + `DNA Advantage`) oraz zgodność z modułem Supervisor w oficjalnej macierzy wsparcia sprzętowego Cisco SD-Access.',
          'Potwierdź zgodę na okno serwisowe dla restartu chassis wymaganego przy zmianie szablonu SDM.'
        ],
        riskWarning:
          'Zmiana `sdm prefer` wymaga pełnego restartu chassis i chwilowo wyłącza wszystkie porty w slotach 1–3. Zweryfikuj redundancję stosu/chassis przed wykonaniem.',
        preventionSummary:
          'Ogranicz zakupy zapasowego sprzętu RMA wyłącznie do macierzy zgodności Cisco SD-Access i sprawdzaj `show sdm prefer` + `show license` podczas każdego testu stagingowego chassis.'
      }
    }
  );

  // 202
  reg(
    'sda-sim-bum-arp-flood-pim-ssm-broken',
    {
      title: 'Для застарілої автоматизації будівель увімкнено Layer 2 Flooding, але пристрої не проходять ARP між комутаторами Edge',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'VLAN системи автоматизації будівлі OT (`10.251.50.0/24`, `L2 Flooding` увімкнено в Catalyst Center) потребує broadcast/multicast виявлення між контролерами на `FE-B7-01` і `FE-B7-02`. Пристрої на одному комутаторі знаходять одне одного; міжкомутаторний ARP/mDNS зазнає 100% відмови.',
        reportedTopology:
          '`FE-B7-01 (Lo0 10.250.0.71)` <-> `INT-DIST-03 (PIM-SSM Core)` <-> `FE-B7-02 (Lo0 10.250.0.72)`. Мультикаст-група underlay: `232.0.10.1`.',
        initialConstraints:
          'Залиште `L2 Flooding` увімкненим для підмережі BMS; виправте шлях реплікації multicast в underlay замість перенесення всієї мережі OT на один комутатор.'
      },
      stage2Probes: {
        'sda202-probe-pim-nbr': {
          label: 'Перевірити сусідів PIM і `show ip mroute 232.0.10.1` на `FE-B7-01`, `INT-DIST-03` та `FE-B7-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `FE-B7-02` `Te1/1/1` відсутня команда `ip pim sparse-mode`, тому сусідство PIM з `INT-DIST-03` не формується і дерева `(S,G)` SSM join для `232.0.10.1` ніколи не доходять до `FE-B7-02`, повністю створюючи blackhole для міжкомутаторних BUM/ARP-розсилок!'
        },
        'sda202-probe-mroute-count': {
          label: 'Перевірити прапорці пересилки та список OIL для `232.0.10.1` на `INT-DIST-03`',
          analysis:
            'Підтверджувальні докази (+2 хв MTTR): `INT-DIST-03` отримує BUM-пакети від `FE-B7-01`, але його список вихідних інтерфейсів (`OIL`) дорівнює `Null`, бо `FE-B7-02` не може надсилати PIM-SSM Join без `ip pim sparse-mode`.'
        },
        'sda202-probe-cp-lisp': {
          label: 'Перевірити базу LISP на `CP-01` щодо unicast `/32` EID у `10.251.50.0/24`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): unicast-реєстрації LISP успішні; не працює лише BUM/ARP-флудинг із реплікацією multicast.'
        }
      },
      stage3Hypotheses: {
        'sda202-hyp-1': {
          label: 'На аплінку `Te1/1/1` комутатора `FE-B7-02` бракує `ip pim sparse-mode`, що заважає сусідству PIM і формуванню дерева SSM `(S,G)` для групи реплікації BUM `232.0.10.1` (`OIL: Null` на `INT-DIST-03`).',
          feedback:
            'Підтверджено відсутністю сусіда PIM на `INT-DIST-03 Te1/0/2`, відсутністю `ip pim sparse-mode` на `FE-B7-02` і станом `Outgoing interface list: Null`.'
        },
        'sda202-hyp-2': {
          label: 'Для `232.0.10.1` не налаштовано Rendezvous Point (RP).',
          feedback:
            'Спростовано: `232.0.0.0/8` використовує PIM Source-Specific Multicast (`SSM`), який будує дерева `(S,G)` напряму без RP.'
        },
        'sda202-hyp-3': {
          label: 'MTU `1500` на `FE-B7-02` відкинув усі 64-байтні пакети ARP.',
          feedback:
            'Спростовано: інкапсульовані у VXLAN кадри ARP значно менші за 1500 байт, а відсутнє сусідство PIM напряму ламає транспорт multicast.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda202-act-safe': {
            label: 'Увімкнути `ip multicast-routing` (якщо відсутній), глобальний `ip pim ssm default` та `ip pim sparse-mode` на `FE-B7-02` `Te1/1/1` (плюс перевірити `INT-DIST-03 Te1/0/2`), а потім підтвердити сусідство PIM `UP` і непорожній `OIL` для `232.0.10.1`.',
            feedback:
              'Затверджене виправлення: відновлює нативну реплікацію multicast PIM-SSM в underlay, потрібну для L2 Flooding у SD-Access.'
          },
          'sda202-act-rp-anycast': {
            label: 'Налаштувати Anycast RP і сітку MSDP виключно для групи `232.0.10.1`.',
            feedback:
              'Помилкове розуміння протоколу: `232.0.0.0/8` є SSM (`Source-Specific Multicast`), не використовує RP і все одно повністю не працює без `ip pim sparse-mode` на інтерфейсі.'
          },
          'sda202-act-dense-mode': {
            label: 'Перевести всі кампусні лінки underlay у `ip pim dense-mode`.',
            feedback:
              'Катастрофа flood-and-prune: погіршує ефективність multicast в underlay кампусу та порушує валідований дизайн Cisco SD-Access.'
          }
        },
        preconditions: [
          'Переконайтеся, що `ip multicast-routing` і `ip pim ssm default` присутні на `FE-B7-01`, `FE-B7-02` та `INT-DIST-03`.',
          'Підтвердьте, що `INT-DIST-03 Te1/0/2` у бік `FE-B7-02` уже має `ip pim sparse-mode`.'
        ],
        riskWarning:
          'Переконайтеся, що `ip pim sparse-mode` увімкнено узгоджено на кожному транзитному лінку вздовж шляху RPF від `FE-B7-01` до `FE-B7-02`.',
        preventionSummary:
          'Вмикайте нативний PIM-SSM (`ip pim sparse-mode` + `ip pim ssm default`) через шаблони underlay у Catalyst Center на кожному P2P-лінку фабрики, де розгорнуто L2 Flooding або multicast, і перевіряйте `OIL` під час приймальних тестів.'
      }
    },
    {
      title: 'Włączono Layer 2 Flooding dla starszej automatyki budynkowej, lecz urządzenia nie wymieniają ARP między przełącznikami Edge',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'VLAN automatyki budynkowej OT (`10.251.50.0/24`, `L2 Flooding` włączone w Catalyst Center) wymaga wykrywania broadcast/multicast między kontrolerami na `FE-B7-01` i `FE-B7-02`. Urządzenia na tym samym przełączniku wykrywają się wzajemnie; ARP/mDNS między przełącznikami zawodzi w 100%.',
        reportedTopology:
          '`FE-B7-01 (Lo0 10.250.0.71)` <-> `INT-DIST-03 (PIM-SSM Core)` <-> `FE-B7-02 (Lo0 10.250.0.72)`. Grupa multicast underlay: `232.0.10.1`.',
        initialConstraints:
          'Pozostaw włączone `L2 Flooding` dla podsieci BMS; napraw ścieżkę replikacji multicast w underlay zamiast przenosić sieć OT na jeden przełącznik.'
      },
      stage2Probes: {
        'sda202-probe-pim-nbr': {
          label: 'Sprawdź sąsiadów PIM i `show ip mroute 232.0.10.1` na `FE-B7-01`, `INT-DIST-03` oraz `FE-B7-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na `FE-B7-02` `Te1/1/1` brakuje `ip pim sparse-mode`, więc nie powstaje sąsiedztwo PIM z `INT-DIST-03`, a drzewa join `(S,G)` SSM dla `232.0.10.1` nigdy nie docierają do `FE-B7-02` — całkowicie blokując międzyprzełącznikowe zalewanie BUM/ARP!'
        },
        'sda202-probe-mroute-count': {
          label: 'Sprawdź flagi forwardingu i listę OIL dla `232.0.10.1` na `INT-DIST-03`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): `INT-DIST-03` odbiera pakiety BUM z `FE-B7-01`, ale jego lista interfejsów wyjściowych (`OIL`) wynosi `Null`, ponieważ `FE-B7-02` nie może wysyłać zapytań PIM-SSM Join bez `ip pim sparse-mode`.'
        },
        'sda202-probe-cp-lisp': {
          label: 'Sprawdź bazę LISP na `CP-01` dla unicastowych `/32` EID w `10.251.50.0/24`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): unicastowe rejestracje LISP działają poprawnie; uszkodzony jest wyłącznie flooding BUM/ARP replikowany przez multicast.'
        }
      },
      stage3Hypotheses: {
        'sda202-hyp-1': {
          label: 'Na uplinku `Te1/1/1` przełącznika `FE-B7-02` brakuje `ip pim sparse-mode`, co uniemożliwia sąsiedztwo PIM i tworzenie drzewa SSM `(S,G)` dla grupy replikacji BUM `232.0.10.1` (`OIL: Null` na `INT-DIST-03`).',
          feedback:
            'Potwierdzone brakiem sąsiada PIM na `INT-DIST-03 Te1/0/2`, brakiem `ip pim sparse-mode` na `FE-B7-02` oraz wpisem `Outgoing interface list: Null`.'
        },
        'sda202-hyp-2': {
          label: 'Nie skonfigurowano Rendezvous Point (RP) dla `232.0.10.1`.',
          feedback:
            'Obalone: `232.0.0.0/8` używa PIM Source-Specific Multicast (`SSM`), który buduje drzewa `(S,G)` bezpośrednio bez RP.'
        },
        'sda202-hyp-3': {
          label: 'MTU `1500` na `FE-B7-02` odrzuciło wszystkie 64-bajtowe pakiety ARP.',
          feedback:
            'Obalone: ramki ARP enkapsulowane w VXLAN są znacznie mniejsze niż 1500 bajtów, a brakujące sąsiedztwo PIM wprost psuje transport multicast.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda202-act-safe': {
            label: 'Włącz `ip multicast-routing` (jeśli brak), globalny `ip pim ssm default` i `ip pim sparse-mode` na `FE-B7-02` `Te1/1/1` (oraz zweryfikuj `INT-DIST-03 Te1/0/2`), a następnie potwierdź sąsiada PIM `UP` i niepustą listę `OIL` dla `232.0.10.1`.',
            feedback:
              'Zatwierdzona poprawka: przywraca natywną replikację multicast PIM-SSM w underlay wymaganą dla L2 Flooding w SD-Access.'
          },
          'sda202-act-rp-anycast': {
            label: 'Skonfiguruj Anycast RP i siatkę MSDP wyłącznie dla grupy `232.0.10.1`.',
            feedback:
              'Niezrozumienie protokołu: `232.0.0.0/8` to SSM (`Source-Specific Multicast`), nie używa RP i nadal całkowicie nie działa bez `ip pim sparse-mode` na interfejsie.'
          },
          'sda202-act-dense-mode': {
            label: 'Przełącz wszystkie łącza kampusowe underlay na `ip pim dense-mode`.',
            feedback:
              'Katastrofa flood-and-prune: degraduje wydajność multicast w underlay kampusu i łamie zweryfikowany projekt Cisco SD-Access.'
          }
        },
        preconditions: [
          'Sprawdź, czy `ip multicast-routing` i `ip pim ssm default` istnieją na `FE-B7-01`, `FE-B7-02` i `INT-DIST-03`.',
          'Potwierdź, że `INT-DIST-03 Te1/0/2` skierowany do `FE-B7-02` ma już `ip pim sparse-mode`.'
        ],
        riskWarning:
          'Upewnij się, że `ip pim sparse-mode` jest włączony spójnie na każdym łączu tranzytowym wzdłuż ścieżki RPF od `FE-B7-01` do `FE-B7-02`.',
        preventionSummary:
          'Włączaj natywny PIM-SSM (`ip pim sparse-mode` + `ip pim ssm default`) przez szablony underlay w Catalyst Center na każdym łączu P2P fabryki, gdzie wdrożono L2 Flooding lub multicast, i weryfikuj `OIL` podczas testów odbiorowych.'
      }
    }
  );

  // 203
  reg(
    'sda-sim-qos-dscp-lost-vxlan-outer',
    {
      title: 'Голосовий звʼязок VoIP тремтить під час резервного копіювання через скидання DSCP EF у Best-Effort на зовнішньому заголовку VXLAN',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'IP-телефони у `VN_VOICE` (`10.251.30.0/24`) маркують пакети RTP як `DSCP EF (46)`. Під час великих нічних резервних копіювань із Building 2 користувачі скаржаться на уривчастий звук у дзвінках, що проходять через `INT-DIST-01` до `BN-01`.',
        reportedTopology:
          '`IP Phone (DSCP EF 46)` -> `FE-B2-02` (VXLAN encap) -> `INT-DIST-01` (перевантажений аплінк) -> `BN-01` -> `CUCM / PSTN GW`.',
        initialConstraints:
          'Не виносьте голос в окремий обхідний VLAN поза фабрикою; збережіть наскрізну пріоритетну чергу DSCP `EF` усередині underlay VXLAN-GPO SD-Access.'
      },
      stage2Probes: {
        'sda203-probe-qos-policy': {
          label: 'Перевірити статистику черг QoS і вхідне/вихідне маркування DSCP на `FE-B2-02` та `INT-DIST-01`',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): на `INT-DIST-01` клас `VOICE-PRIORITY` (`match dscp ef`) має `0` збігів, тоді як `class-default` відкидає `412,008` пакетів. Застаріла вхідна політика `MARK-VOICE-RESET-BE` на порту доступу `FE-B2-02` перезаписує/обнуляє DSCP на `0` (`default`) ще до того, як інкапсуляція VXLAN копіює внутрішній DSCP у зовнішній.'
        },
        'sda203-probe-trust-check': {
          label: 'Перевірити значення зовнішнього DSCP пакета VXLAN через захоплення EPC на аплінку `FE-B2-02`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): як внутрішній, так і зовнішній DSCP дорівнюють `0` (`CS0`). Оскільки Catalyst 9300 копіює внутрішній DSCP у зовнішній під час інкапсуляції VXLAN-GPO, обнулення на вході доступу руйнує пріоритетні черги по всьому underlay.'
        },
        'sda203-probe-mtu-check': {
          label: 'Перевірити MTU інтерфейсу на `INT-DIST-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): MTU у нормі (`9100`); втрати відбуваються виключно в черзі tail-drop `class-default` (Best-Effort).'
        }
      },
      stage3Hypotheses: {
        'sda203-hyp-1': {
          label: 'Застаріла вхідна політика (`MARK-VOICE-RESET-BE`) на `FE-B2-02` скидає внутрішній DSCP `EF (46)` на `0` (`CS0`), тому VXLAN-GPO копіює `CS0` у зовнішній заголовок, а `INT-DIST-01` відкидає голос у `class-default`.',
          feedback:
            'Підтверджено захопленням EPC (`Outer-DSCP: CS0`, `Inner-RTP-DSCP: CS0`) і `0` пакетами у класі `VOICE-PRIORITY` на `INT-DIST-01`.'
        },
        'sda203-hyp-2': {
          label: 'Протокол VXLAN-GPO очищає біти DSCP і не може переносити маркування QoS.',
          feedback:
            'Спростовано: IOS-XE SD-Access нативно копіює внутрішній DSCP у DSCP зовнішнього IP-заголовка (RFC 7348 / конвеєр Catalyst 9k), щоб зберігати наскрізну пріоритезацію черг.'
        },
        'sda203-hyp-3': {
          label: 'LISP Control Plane надав резервному трафіку вищий пріоритет за VoIP.',
          feedback:
            'Спростовано: LISP працює лише в control plane; черги data plane обслуговуються інтерфейсними політиками MQC в underlay.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda203-act-safe': {
            label: 'Замінити `MARK-VOICE-RESET-BE` на `FE-B2-02` на вхідну політику довіри до голосу Catalyst Center Application Policy / AutoQoS, яка зберігає `DSCP EF (46)` для голосового RTP (і `CS3` для сигналізації), потім перевірити, що зовнішній UDP `4789` несе `EF (46)` і потрапляє в `VOICE-PRIORITY` на `INT-DIST-01`.',
            feedback:
              'Затверджене виправлення: відновлює наскрізну точність перенесення внутрішнього DSCP у зовнішній, щоб пріоритетні черги underlay захищали голос під час сплесків резервного копіювання.'
          },
          'sda203-act-prioritize-all-vxlan': {
            label: 'Помістити весь VXLAN-трафік `UDP 4789` до черги строгого пріоритету (`LLQ`) на `INT-DIST-01`.',
            feedback:
              'Катастрофічний дизайн QoS: ставить масові бекапи, відео й голос в одну чергу LLQ, виснажуючи протоколи маршрутизації та не даючи жодного захисту голосу.'
          },
          'sda203-act-bypass-fabric': {
            label: 'Вилучити `VN_VOICE` з SD-Access і побудувати паралельну фізичну мережу голосових комутаторів.',
            feedback:
              'Порушує обмеження та марнує бюджет: SD-Access нативно підтримує корпоративний QoS, якщо вхідні політики довіри/маркування налаштовані правильно.'
          }
        },
        preconditions: [
          'Переконайтеся, що вхідні class-map на `FE-B2-02` класифікують голосовий RTP (`dscp ef` / vendor OUI IP-телефона) без довіри до довільних позначок `EF`, підроблених ПК.',
          'Підтвердьте, що вихідна політика MQC на `INT-DIST-01` надає пріоритет `DSCP EF` з обмеженим полісінгом (`priority percent 15`).'
        ],
        riskWarning:
          'Ніколи не залишайте необмежену чергу строгого пріоритету без полісінгу; інакше некоректні застосунки з маркуванням `EF` можуть виснажити службовий трафік IS-IS/BFD.',
        preventionSummary:
          'Розгортайте політики QoS виключно через Catalyst Center Application Policy / еталонні шаблони доступу та перевіряйте біти DSCP зовнішнього `UDP 4789` за допомогою EPC під час приймального тестування голосу.'
      }
    },
    {
      title: 'Dźwięk VoIP rwie się podczas backupów, ponieważ DSCP EF jest zerowany do Best-Effort w zewnętrznym nagłówku VXLAN',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Telefony IP w `VN_VOICE` (`10.251.30.0/24`) oznaczają pakiety RTP jako `DSCP EF (46)`. Podczas dużych nocnych kopii zapasowych z Building 2 dzwoniący zgłaszają przerywany dźwięk w połączeniach przechodzących przez `INT-DIST-01` do `BN-01`.',
        reportedTopology:
          '`IP Phone (DSCP EF 46)` -> `FE-B2-02` (VXLAN encap) -> `INT-DIST-01` (przeciążony uplink) -> `BN-01` -> `CUCM / PSTN GW`.',
        initialConstraints:
          'Nie wydzielaj głosu do osobnego VLAN-u omijającego fabrykę; zachowaj kolejkę priorytetową DSCP `EF` end-to-end wewnątrz underlay VXLAN-GPO SD-Access.'
      },
      stage2Probes: {
        'sda203-probe-qos-policy': {
          label: 'Sprawdź statystyki kolejek QoS oraz oznaczenia wejściowe/wyjściowe DSCP na `FE-B2-02` i `INT-DIST-01`',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): na `INT-DIST-01` klasa `VOICE-PRIORITY` (`match dscp ef`) ma `0` pakietów, podczas gdy `class-default` odrzuca `412,008` pakietów. Przestarzała polityka wejściowa `MARK-VOICE-RESET-BE` na porcie dostępowym `FE-B2-02` nadpisuje/zeruje DSCP do `0` (`default`), zanim enkapsulacja VXLAN skopiuje wewnętrzny DSCP do zewnętrznego.'
        },
        'sda203-probe-trust-check': {
          label: 'Zweryfikuj wartość DSCP zewnętrznego pakietu VXLAN przechwyconego przez EPC na uplinku `FE-B2-02`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): zarówno wewnętrzny, jak i zewnętrzny DSCP wynoszą `0` (`CS0`). Ponieważ Catalyst 9300 kopiuje wewnętrzny DSCP do zewnętrznego podczas enkapsulacji VXLAN-GPO, zerowanie na wejściu dostępowym niszczy kolejkowanie priorytetowe w całym underlay.'
        },
        'sda203-probe-mtu-check': {
          label: 'Sprawdź MTU interfejsu na `INT-DIST-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): MTU jest poprawne (`9100`); odrzucenia następują wyłącznie w kolejce tail-drop `class-default` (Best-Effort).'
        }
      },
      stage3Hypotheses: {
        'sda203-hyp-1': {
          label: 'Starsza polityka wejściowa (`MARK-VOICE-RESET-BE`) na `FE-B2-02` resetuje wewnętrzny DSCP `EF (46)` do `0` (`CS0`), więc VXLAN-GPO kopiuje `CS0` do zewnętrznego nagłówka, a `INT-DIST-01` odrzuca głos w `class-default`.',
          feedback:
            'Potwierdzone przechwytem EPC (`Outer-DSCP: CS0`, `Inner-RTP-DSCP: CS0`) oraz `0` pakietów pasujących do `VOICE-PRIORITY` na `INT-DIST-01`.'
        },
        'sda203-hyp-2': {
          label: 'Protokół VXLAN-GPO usuwa bity DSCP i nie potrafi przenosić oznaczeń QoS.',
          feedback:
            'Obalone: IOS-XE SD-Access natywnie kopiuje wewnętrzny DSCP do DSCP zewnętrznego nagłówka IP (RFC 7348 / potok Catalyst 9k), aby zachować kolejkowanie end-to-end.'
        },
        'sda203-hyp-3': {
          label: 'LISP Control Plane nadał backupom wyższy priorytet niż VoIP.',
          feedback:
            'Obalone: LISP działa wyłącznie w control plane; kolejkowanie data plane obsługują interfejsowe polityki MQC w underlay.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda203-act-safe': {
            label: 'Zastąp `MARK-VOICE-RESET-BE` na `FE-B2-02` wejściową polityką zaufania głosowego Catalyst Center Application Policy / AutoQoS zachowującą `DSCP EF (46)` dla RTP głosu (i `CS3` dla sygnalizacji), następnie potwierdź, że zewnętrzny UDP `4789` niesie `EF (46)` i trafia do `VOICE-PRIORITY` na `INT-DIST-01`.',
            feedback:
              'Zatwierdzona poprawka: przywraca zgodność wewnętrznego i zewnętrznego DSCP end-to-end, aby kolejki priorytetowe underlay chroniły głos podczas skoków ruchu backupowego.'
          },
          'sda203-act-prioritize-all-vxlan': {
            label: 'Umieść cały ruch VXLAN `UDP 4789` w kolejce ścisłego priorytetu (`LLQ`) na `INT-DIST-01`.',
            feedback:
              'Katastrofalny projekt QoS: umieszcza masowe backupy, wideo i głos w jednej kolejce LLQ, zagładzając protokoły routingu i nie dając żadnej ochrony głosowi.'
          },
          'sda203-act-bypass-fabric': {
            label: 'Usuń `VN_VOICE` z SD-Access i zbuduj równoległą fizyczną sieć przełączników głosowych.',
            feedback:
              'Narusza ograniczenie i marnuje budżet: SD-Access natywnie obsługuje QoS klasy korporacyjnej przy poprawnych politykach zaufania/oznaczania na wejściu.'
          }
        },
        preconditions: [
          'Zweryfikuj, że wejściowe class-map na `FE-B2-02` klasyfikują RTP głosu (`dscp ef` / OUI producenta telefonu IP) bez ślepego zaufania do sfałszowanych oznaczeń `EF` z PC.',
          'Potwierdź, że wyjściowa polityka MQC na `INT-DIST-01` priorytetyzuje `DSCP EF` z ograniczonym policerem (`priority percent 15`).'
        ],
        riskWarning:
          'Nigdy nie zostawiaj nieograniczonej kolejki ścisłego priorytetu bez policing; w przeciwnym razie źle działające aplikacje oznaczone jako `EF` mogą zagłodzić ruch sterujący IS-IS/BFD.',
        preventionSummary:
          'Wdrażaj polityki QoS wyłącznie przez Catalyst Center Application Policy / wzorcowe szablony dostępowe i weryfikuj bity DSCP zewnętrznego `UDP 4789` za pomocą EPC podczas testów odbiorowych VoIP.'
      }
    }
  );

  // 204
  reg(
    'sda-sim-macsec-vxlan-mtu-overflow',
    {
      title: 'Увімкнення 802.1AE MACsec на кампусному оптичному аплінку спричиняє зависання великих передач SMB/HTTPS',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після ввімкнення `MACsec (GCM-AES-256)` на міжкорпусному оптичному лінку між `FE-B5-01` та `INT-DIST-02` (стеля оператора `MTU 1550`?) малі ping і SSH працюють, але копіювання файлів SMB і передачі TLS зависають посеред потоку.',
        reportedTopology:
          '`FE-B5-01 (Te1/1/1, MACsec + VXLAN-GPO)` <-> `Carrier Wave (L2 MTU 1560)` <-> `INT-DIST-02 (Te1/0/5)`.',
        initialConstraints:
          'НЕ вимикайте шифрування MACsec на цьому сегменті темного волокна (регуляторна вимога); безпечно усуньте конфлікт сумарного накладного MTU.'
      },
      stage2Probes: {
        'sda204-probe-overhead-calc': {
          label: 'Перевірити стан сесії MACsec, MTU інтерфейсу та прогін DF-bit корисного навантаження через лінк MACsec',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва комутатори вважають MTU рівним `9100`, але операторський L2-транспорт Ethernet обмежує кадр до `1560` байт. Додавання VXLAN-GPO (`50–54B`) **плюс** MACsec (`32B` SecTAG/ICV) роздуває 1500-байтний пакет користувача до `~1586` L3 / `1604` L2 байт — оператор мовчки його відкидає!'
        },
        'sda204-probe-mka': {
          label: 'Перевірити узгодження ключів MKA та помилки replay на `FE-B5-01`',
          analysis:
            'Підтверджувальні докази (+2 хв MTTR): саме шифрування MACsec здорове — нуль помилкових тегів і помилок розшифрування; пакети зникають виключно через перевищення розміру кадру відносно ліміту оператора L2.'
        },
        'sda204-probe-sxp': {
          label: 'Перевірити стан SXP speaker на `INT-DIST-02`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): SXP переносить метадані IP-to-SGT і не має жодного стосунку до накладних витрат кадру MACsec + VXLAN.'
        }
      },
      stage3Hypotheses: {
        'sda204-hyp-1': {
          label: 'Сумарні накладні витрати VXLAN-GPO (`50–54B`) + 802.1AE MACsec (`32B`) збільшують 1500-байтні внутрішні кадри до `~1586`–`1604` байт на лінії, перевищуючи стелю операторського Ethernet `1560` байт, поки комутатори помилково вважають MTU рівним `9100`.',
          feedback:
            'Підтверджено розрахунком накладних витрат (`1500 + 54 + 32 + 18 = 1604 > 1560`), чистим статусом сесії MKA та втратою DF-bit між `1500` і `1530` байтами.'
        },
        'sda204-hyp-2': {
          label: 'Вікно replay у MACsec відкинуло великі кадри SMB, що надійшли не по порядку.',
          feedback:
            'Спростовано: `show mka sessions detail` показує `0` помилок replay і `0` помилок розшифрування.'
        },
        'sda204-hyp-3': {
          label: 'Шифр AES-256 не підтримується ASIC на `INT-DIST-02`.',
          feedback:
            'Спростовано: MKA узгодив `GCM-AES-256` у стані `SECURED` і чисто пропускає малі кадри.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda204-act-safe': {
            label: 'Залишити MACsec увімкненим, підняти MTU операторського L2-сервісу Ethernet до `>=9100` (аварійний мінімум `1620`, стандарт `9100`–`9216`), а якщо модернізація каналу потребує часу — тимчасово обмежити TCP MSS (`1360`) на Edge/Border та явно знизити IP MTU лінка (`1460`) лише до моменту активації jumbo оператором.',
            feedback:
              'Затверджене виправлення зі збереженням відповідності вимогам: залишає MACsec активним і узгоджує сумарний бюджет накладних витрат VXLAN-GPO + MACsec + L2.'
          },
          'sda204-act-disable-macsec': {
            label: 'Назавжди вимкнути `macsec` на `Te1/1/1`, щоб пакети знову вмістилися в `1560` байт.',
            feedback:
              'Порушує регуляторне обмеження: знімає обовʼязкове шифрування канального рівня на міжкорпусному волокні.'
          },
          'sda204-act-ignore-carrier': {
            label: 'Підняти MTU інтерфейсу комутатора з `9100` до `9216` без звернення до оператора.',
            feedback:
              'Безрезультатна зміна: вузьким місцем є стеля операторського L2-сервісу (`1560`), а не налаштування MTU на комутаторі.'
          }
        },
        preconditions: [
          'Задокументуйте точний ідентифікатор каналу оператора і поточну стелю L2-кадру (`1560B`) перед подачею заявки на jumbo-кадри.',
          'Переконайтеся, що і `FE-B5-01`, і `INT-DIST-02` підтримують `9100`–`9216` байт із увімкненим `GCM-AES-256`.'
        ],
        riskWarning:
          'При плануванні бюджету MTU для SD-Access + MACsec ЗАВЖДИ додавайте L3-навантаження + VXLAN-GPO (`50B` IPv4 / `54B` + 802.1Q) + MACsec (`32B` SecTAG+ICV) + зовнішній Ethernet (`14–18B`). Ніколи не вважайте `1500` чи `1550` достатнім.',
        preventionSummary:
          'Додайте валідацію сумарного бюджету MTU VXLAN-GPO + MACsec (`ping size 8900 df-bit` ІЗ АКТИВНИМ MACsec) до кожного плану введення в експлуатацію каналів темного волокна та metro-E.'
      }
    },
    {
      title: 'Włączenie 802.1AE MACsec na kampusowym uplinku światłowodowym powoduje zawieszanie dużych transferów SMB/HTTPS',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Tuż po włączeniu `MACsec (GCM-AES-256)` na międzybudynkowym łączu światłowodowym między `FE-B5-01` a `INT-DIST-02` (limit operatora `MTU 1550`?) małe pingi i SSH działają, lecz kopiowanie plików SMB i transfery TLS zawieszają się w trakcie transmisji.',
        reportedTopology:
          '`FE-B5-01 (Te1/1/1, MACsec + VXLAN-GPO)` <-> `Carrier Wave (L2 MTU 1560)` <-> `INT-DIST-02 (Te1/0/5)`.',
        initialConstraints:
          'NIE wyłączaj szyfrowania MACsec na tym segmencie ciemnego włókna (wymóg regulacyjny); bezpiecznie rozwiąż konflikt łącznego narzutu MTU.'
      },
      stage2Probes: {
        'sda204-probe-overhead-calc': {
          label: 'Sprawdź stan sesji MACsec, MTU interfejsu oraz test DF-bit ładunku przez łącze MACsec',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba przełączniki zakładają MTU `9100`, lecz transport Ethernet L2 operatora wymusza limit `1560` bajtów. Dodanie VXLAN-GPO (`50–54B`) **oraz** MACsec (`32B` SecTAG/ICV) zwiększa 1500-bajtowy pakiet użytkownika do `~1586` L3 / `1604` L2 bajtów — operator po cichu go odrzuca!'
        },
        'sda204-probe-mka': {
          label: 'Zweryfikuj uzgadnianie kluczy MKA i błędy replay na `FE-B5-01`',
          analysis:
            'Potwierdzenie pomocnicze (+2 min MTTR): samo szyfrowanie MACsec działa poprawnie — zero błędnych tagów i błędów deszyfrowania; pakiety znikają wyłącznie z powodu przekroczenia limitu rozmiaru ramki L2 operatora.'
        },
        'sda204-probe-sxp': {
          label: 'Sprawdź stan SXP speaker na `INT-DIST-02`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): SXP przenosi metadane IP-do-SGT i nie ma żadnego wpływu na narzut ramki MACsec + VXLAN.'
        }
      },
      stage3Hypotheses: {
        'sda204-hyp-1': {
          label: 'Łączny narzut VXLAN-GPO (`50–54B`) + 802.1AE MACsec (`32B`) powiększa 1500-bajtowe ramki wewnętrzne do `~1586`–`1604` bajtów na łączu, przekraczając limit operatora Ethernet `1560` bajtów, podczas gdy przełączniki błędnie zakładają `9100`.',
          feedback:
            'Potwierdzone obliczeniem narzutu (`1500 + 54 + 32 + 18 = 1604 > 1560`), poprawnym statusem sesji MKA oraz odrzuceniem DF-bit między `1500` a `1530` bajtami.'
        },
        'sda204-hyp-2': {
          label: 'Okno replay MACsec odrzuciło duże ramki SMB dostarczone poza kolejnością.',
          feedback:
            'Obalone: `show mka sessions detail` zgłasza `0` błędów replay i `0` błędów deszyfrowania.'
        },
        'sda204-hyp-3': {
          label: 'Szyfr AES-256 nie jest wspierany przez ASIC na `INT-DIST-02`.',
          feedback:
            'Obalone: MKA wynegocjował `GCM-AES-256` w stanie `SECURED` i bez problemu przesyła małe ramki.'
        }
      },
      stage4Remediation: {
        actions: {
          'sda204-act-safe': {
            label: 'Pozostaw MACsec włączony, podnieś MTU usługi Ethernet L2 operatora do `>=9100` (awaryjne minimum `1620`, standard `9100`–`9216`), a jeśli modernizacja wymaga czasu, tymczasowo ogranicz TCP MSS (`1360`) na Edge/Border i jawnie obniż IP MTU łącza (`1460`) tylko do czasu włączenia jumbo przez operatora.',
            feedback:
              'Zatwierdzona poprawka zgodna z wymogami: utrzymuje aktywny MACsec i dopasowuje łączny budżet narzutu VXLAN-GPO + MACsec + L2.'
          },
          'sda204-act-disable-macsec': {
            label: 'Wyłącz `macsec` na `Te1/1/1` na stałe, aby pakiety znów mieściły się w `1560` bajtach.',
            feedback:
              'Narusza wymóg regulacyjny: usuwa wymagane szyfrowanie warstwy łącza na światłowodzie międzybudynkowym.'
          },
          'sda204-act-ignore-carrier': {
            label: 'Podnieś MTU interfejsu przełącznika z `9100` do `9216` bez kontaktu z operatorem.',
            feedback:
              'Bezużyteczna zmiana: wąskim gardłem jest limit usługi Ethernet L2 operatora (`1560`), a nie ustawienie MTU na przełączniku.'
          }
        },
        preconditions: [
          'Zapisz dokładny identyfikator łącza operatora oraz obecny limit ramki L2 (`1560B`) przed wysłaniem zlecenia jumbo-frame.',
          'Potwierdź, że zarówno `FE-B5-01`, jak i `INT-DIST-02` wspierają `9100`–`9216` bajtów z włączonym `GCM-AES-256`.'
        ],
        riskWarning:
          'Planując budżet MTU dla SD-Access + MACsec, ZAWSZE dodaj ładunek L3 + VXLAN-GPO (`50B` IPv4 / `54B` + 802.1Q) + MACsec (`32B` SecTAG+ICV) + zewnętrzny Ethernet (`14–18B`). Nigdy nie zakładaj, że `1500` lub `1550` wystarczy.',
        preventionSummary:
          'Dodaj walidację łącznego budżetu MTU VXLAN-GPO + MACsec (`ping size 8900 df-bit` Z AKTYWNYM MACsec) do każdego planu uruchomienia łączy ciemnego włókna i metro-E.'
      }
    }
  );
})();
