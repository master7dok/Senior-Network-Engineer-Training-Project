// Complete UK / PL localization overlays for the 20 Batch 5A Cisco Enterprise Troubleshooting Simulator scenarios (scenarios 51-70).
// Preserves canonical CLI commands, simulated evidence outputs, protocol names, and Cisco hardware/IOS-XE terms in English.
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

  const PREVENTION_I18N = {
    'c9k-sim-svl-single-member-vs-full-cut': {
      uk: 'Завжди розгортайте >=2 лінки StackWise Virtual у різних касетах QSFP і кабельних трасах разом із Fast Hello DAD та ePAgP DAD, навчайте NOC, що втрата одного лінка SVL не перемикає Standby, і залишайте типовий Recovery Reload без ручного `no shutdown` ізольованих портів.',
      pl: 'Zawsze wdrażaj >=2 łącza StackWise Virtual w odrębnych klatkach QSFP i trasach światłowodowych wraz z Fast Hello DAD i ePAgP DAD, przeszkol NOC, że utrata pojedynczego łącza SVL nie promuje Standby, oraz zachowuj domyślny Recovery Reload bez ręcznego `no shutdown` odizolowanych portów.'
    },
    'c9k-sim-svl-unsupported-dad-indirect': {
      uk: 'Термінуйте всі лінки SVL і Fast Hello DAD виключно прямим фізичним зʼєднанням точка-точка (ніколи через проміжний L2-комутатор), дублюйте їх через ePAgP DAD на нижчому MEC і перевіряйте `show cdp neighbors` + `show stackwise-virtual dual-active-detection` при здачі.',
      pl: 'Zakańczaj wszystkie łącza SVL i Fast Hello DAD wyłącznie bezpośrednim połączeniem fizycznym punkt-punkt (nigdy przez pośredni przełącznik L2), dubluj przez ePAgP DAD na dolnym MEC i weryfikuj `show cdp neighbors` + `show stackwise-virtual dual-active-detection` przy odbiorze.'
    },
    'c9k-sim-stackwise-split-no-priority': {
      uk: 'Стандартизуйте явні спадні пріоритети (`15, 14, 13...`), увімкніть `software auto-upgrade enable` та `boot system flash:packages.conf` і контролюйте `show switch stack-ports summary` на предмет `Half-Ring` / `V-Mismatch` перед будь-якими роботами.',
      pl: 'Standaryzuj jawne malejące priorytety (`15, 14, 13...`), włącz `software auto-upgrade enable` oraz `boot system flash:packages.conf` i monitoruj `show switch stack-ports summary` pod kątem `Half-Ring` / `V-Mismatch` przed każdym oknem prac.'
    },
    'c9k-sim-stackpower-pool-collapse': {
      uk: 'Розраховуйте N+1 бюджет StackPower суворо за зниженою потужністю при 115V (напр., `PWR-C1-1900WAC-P` = `1500W` при 115V проти `1900W` при 240V), розділяйте живлення між незалежними A/B PDU та щоквартально звіряйте `show stack-power`.',
      pl: 'Obliczaj budżet N+1 StackPower ściśle dla mocy obniżonej przy 115V (np. `PWR-C1-1900WAC-P` = `1500W` przy 115V wobec `1900W` przy 240V), rozdzielaj zasilanie między niezależne PDU A/B i kwartalnie weryfikuj `show stack-power`.'
    },
    'c9k-sim-lacp-static-mode-on-loop': {
      uk: 'Забороніть статичний `channel-group ... mode on` у шаблонах кампусної мережі; вимагайте `channel-group ... mode active` з обох боків (разом із `lacp rate fast` за підтримки) та налаштуйте алерти на стан `(I)` stand-alone.',
      pl: 'Zakaż statycznego `channel-group ... mode on` w szablonach sieci kampusowej; wymuszaj `channel-group ... mode active` po obu stronach (z `lacp rate fast`, jeśli obsługiwane) oraz ustaw alerty na stany `(I)` stand-alone.'
    },
    'c9k-sim-etherchannel-hash-polarization': {
      uk: 'Стандартизуйте L4-орієнтований `port-channel load-balance src-dst-mixed-ip-port` на рівнях розподілу/ядра Catalyst 9000, чергуйте алгоритми/зміщення між сусідніми ярусами та перевіряйте потоки через `test etherchannel load-balance`.',
      pl: 'Standaryzuj haszowanie L4 `port-channel load-balance src-dst-mixed-ip-port` na warstwach dystrybucji/rdzenia Catalyst 9000, różnicuj algorytmy między sąsiednimi warstwami i testuj rozkład poleceniem `test etherchannel load-balance`.'
    },
    'c9k-sim-mstp-region-digest-boundary': {
      uk: 'Керуйте параметрами MST-регіону (`name`, `revision`, таблиця VLAN-to-instance) виключно атомарним деплоєм IaC/Ansible одночасно на всіх комутаторах регіону, перевіряючи ідентичність `show spanning-tree mst configuration digest` і відсутність `Bound`.',
      pl: 'Zarządzaj parametrami regionu MST (`name`, `revision`, mapowania VLAN-to-instance) wyłącznie atomowo przez IaC/Ansible na wszystkich przełącznikach regionu naraz, weryfikując identyczny `show spanning-tree mst configuration digest` i brak portów `Bound`.'
    },
    'c9k-sim-unidirectional-fiber-udld': {
      uk: 'Увімкніть `udld aggressive` на оптичних лінках точка-точка ТА глобальний `spanning-tree loopguard default` на всіх комутаторах Catalyst 9000, щоб односпрямовані оптичні збої блокували порт до закінчення `MaxAge`.',
      pl: 'Włącz `udld aggressive` na łączach światłowodowych punkt-punkt ORAZ globalny `spanning-tree loopguard default` na wszystkich przełącznikach Catalyst 9000, aby jednokierunkowe awarie optyki blokowały port przed wygaśnięciem `MaxAge`.'
    },
    'c9k-sim-pvlan-isolated-gateway-leak': {
      uk: 'Обовʼязково включайте `private-vlan mapping` на основному SVI та `switchport mode private-vlan promiscuous` / `trunk promiscuous` на аплінках до фаєрволу/маршрутизатора у кожному шаблоні PVLAN і перевіряйте `show vlan private-vlan`.',
      pl: 'Uwzględniaj `private-vlan mapping` na głównym SVI oraz `switchport mode private-vlan promiscuous` / `trunk promiscuous` na uplinkach do firewalla/routera w każdym szablonie PVLAN i weryfikuj przez `show vlan private-vlan`.'
    },
    'c9k-sim-dai-static-plc-errdisable': {
      uk: 'Підтримуйте детерміністичні фільтри `arp access-list` (або статичні привʼязки) для кожного OT/PLC зі статичним IP поряд із налаштуванням `ip arp inspection limit rate` та `errdisable recovery cause arp-inspection` перед активацією DAI.',
      pl: 'Utrzymuj deterministyczne listy `arp access-list` (lub statyczne wpisy) dla każdego urządzenia OT/PLC ze statycznym IP wraz z dostrojeniem `ip arp inspection limit rate` i `errdisable recovery cause arp-inspection` przed włączeniem DAI.'
    },
    'c9k-sim-portsec-voip-dual-mac': {
      uk: 'Задавайте роздільні ліміти Port-Security за VLAN (`maximum 1 vlan voice` + `maximum 2 vlan access` / разом `3`) з `aging time 5`, `aging type inactivity` і `violation restrict` для робочих місць IP-телефон + USB-C док-станція.',
      pl: 'Ustawiaj limity Port-Security per VLAN (`maximum 1 vlan voice` + `maximum 2 vlan access` / łącznie `3`) z `aging time 5`, `aging type inactivity` i `violation restrict` dla stanowisk z telefonem IP i stacją dokującą USB-C.'
    },
    'c9k-sim-unknown-unicast-asymmetric': {
      uk: 'Зберігайте симетрію маршрутизації відносно активного шлюзу HSRP/VRRP або зменшіть `arp timeout` (`< 240s`) на `interface Vlan` нижче 300s таймера MAC, щоб тихі/асиметричні хости оновлювали CAM до початку флуду.',
      pl: 'Utrzymuj symetrię trasowania przez aktywną bramę HSRP/VRRP lub obniż `arp timeout` (`< 240s`) na `interface Vlan` poniżej 300s timera CAM, aby ciche/asymetryczne hosty odświeżały CAM przed zalaniem unknown-unicast.'
    },
    'c9k-sim-dirty-fiber-rsfec-25g': {
      uk: 'Залишайте `fec auto` (узгодження 25G RS-FEC `cl108` на відміну від 100G `cl91`) на всіх транках `SFP-25G-SR-S`/`LR-S`, чистьте кожен MPO-12/LC конектор під мікроскопом і фіксуйте базовий рівень Rx (`>= -8 dBm`).',
      pl: 'Pozostawiaj `fec auto` (negocjujące 25G RS-FEC `cl108` w odróżnieniu od 100G `cl91`) na wszystkich łączach `SFP-25G-SR-S`/`LR-S`, czyść każde złącze MPO-12/LC pod mikroskopem i weryfikuj poziom Rx (`>= -8 dBm`).'
    },
    'c9k-sim-er-optic-rx-overload': {
      uk: 'Перевіряйте оптичний бюджет перед монтажем: ставте `SFP-10G-SR`/`LR` на коротких внутрішніх патчах і обовʼязково встановлюйте калібровані оптичні атенюатори (`5–10 dB`) на прийом для `SFP-10G-ER` (`max Rx -1.0 dBm`).',
      pl: 'Weryfikuj budżet optyczny przed montażem: stosuj `SFP-10G-SR`/`LR` na krótkich połączeniach wewnątrzbudynkowych oraz obowiązkowe tłumiki optyczne (`5–10 dB`) po stronie RX, jeśli `SFP-10G-ER` (`max Rx -1.0 dBm`) pracuje na krótkim patchcordzie.'
    },
    'c9k-sim-poe-bt-ap-reduced-mode': {
      uk: 'Увімкніть глобальний `lldp run`, перевіряйте `hw-module switch <n> upoe-plus` на шасі UPOE для 802.3bt Type 3/4, прибирайте застарілі обмеження `power inline max 30000` і контролюйте статус `IEEE 802.3bt LLDP` після підключення AP.',
      pl: 'Włącz globalny `lldp run`, weryfikuj `hw-module switch <n> upoe-plus` na przełącznikach UPOE dla 802.3bt Type 3/4, usuwaj stare limity `power inline max 30000` i potwierdzaj stan `IEEE 802.3bt LLDP` po podłączeniu AP.'
    },
    'c9k-sim-copp-punt-high-cpu': {
      uk: 'Захищайте SVI (`no ip redirects`, `no ip unreachables`, `no ip proxy-arp`), відкидайте пакети з IP-опціями на межі в апаратурі (`ip options drop`), моніторте `show platform software fed ... punt cause summary` і ніколи не вимикайте `system-cpp-policy`.',
      pl: 'Utwardzaj interfejsy SVI (`no ip redirects`, `no ip unreachables`, `no ip proxy-arp`), odrzucaj pakiety z opcjami IP sprzętowo (`ip options drop`), monitoruj `show platform software fed ... punt cause summary` i nigdy nie wyłączaj ochrony `system-cpp-policy`.'
    },
    'c9k-sim-tcam-sdm-ipv4-acl-exhaustion': {
      uk: 'Перевіряйте ліміти Security ACL TCAM для UADP 2.0 Mini (`show platform hardware fed ... tcam utilization`) у CI/CD перед накатом ACL на Catalyst 9200L, агрегуючи правила через `object-group` або виносячи важкі ACL на C9300/NGFW.',
      pl: 'Audytuj limity Security ACL TCAM układu UADP 2.0 Mini (`show platform hardware fed ... tcam utilization`) w CI/CD przed wdrożeniem ACL na Catalyst 9200L, konsolidując reguły przez `object-group` lub przenosząc rozbudowane ACL na C9300/NGFW.'
    },
    'c9k-sim-microburst-speed-stepdown': {
      uk: 'Моніторте почергові апаратні скидання `Enqueue-TH2` через потокову телеметрію gNMI/FED на лінках зі зниженням швидкості `100G->10G`, налаштовуйте `qos queue-softmax-multiplier` / буфери черг або розширюйте пропускну здатність.',
      pl: 'Monitoruj sprzętowe odrzucenia kolejek `Enqueue-TH2` przez telemetrię strumieniową gNMI/FED na łączach ze skokiem prędkości `100G->10G`, dostrajaj `qos queue-softmax-multiplier` / proporcje buforów lub rozbuduj łącze.'
    },
    'c9k-sim-xfsu-blocked-8021d-stp': {
      uk: 'Запускайте `show xfsu eligibility` та `dir all-filesystems` за 48 годин до вікна робіт, переведіть мережу з застарілого 802.1D PVST на `rapid-pvst`/`mst` і плануйте стандартне оновлення Install Mode щоразу, коли потрібна прошивка FPGA.',
      pl: 'Uruchamiaj `show xfsu eligibility` oraz `dir all-filesystems` przed oknem serwisowym, zmigruj STP ze starszego 802.1D PVST na `rapid-pvst`/`mst` i planuj standardowy reload Install Mode zawsze, gdy wymagana jest aktualizacja FPGA.'
    },
    'c9k-sim-rommon-boot-loop-recovery': {
      uk: 'Використовуйте виключно Install Mode (`boot system flash:packages.conf`, `no boot manual`), видаляйте застарілі змінні `.bin` після оновлень і негайно перевіряйте `crashinfo:`, якщо комутатор наближається до 5 збоїв за 15 хвилин.',
      pl: 'Korzystaj wyłącznie z Install Mode (`boot system flash:packages.conf`, `no boot manual`), usuwaj stare zmienne `.bin` po aktualizacjach i natychmiast badaj `crashinfo:`, gdy przełącznik zbliża się do 5 restartów w ciągu 15 minut.'
    }
  };

  const reg = (id, ukObj, plObj) => {
    const p = PREVENTION_I18N[id];
    const injectPrev = (obj, langText) => {
      if (!obj || !obj.stage4Remediation || !langText) return obj;
      return {
        ...obj,
        stage4Remediation: {
          ...obj.stage4Remediation,
          preventionSummary: obj.stage4Remediation.preventionSummary || langText
        }
      };
    };
    root.uk.tshootSim[id] = injectPrev(ukObj, p && p.uk);
    root.pl.tshootSim[id] = injectPrev(plObj, p && p.pl);
  };

  // 51. c9k-sim-svl-single-member-vs-full-cut
  reg(
    'c9k-sim-svl-single-member-vs-full-cut',
    {
      title: 'Catalyst 9500 SVL: втрата одного лінка проти повного обриву SVL та DAD Recovery Reload',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 SVL',
      stage1: {
        ticketSummary:
          'О 09:10 UTC упало одне волокно 100G SVL (`Hu1/0/50`); NOC очікував переходу ролі на Standby Switch 2 або перезавантаження, але трафік ішов далі. Через 20 хвилин технік перевставляв оптику другого лінка (`Hu1/0/49`), що викликало збій: Switch 1 перевів усі порти в err-disable і раптово перезавантажився при поверненні `Hu1/0/49`.',
        reportedTopology:
          'Пара Catalyst 9500-48Y4C SVL Domain 10 (`SW1` Active Priority 15, `SW2` Standby Hot Priority 14), 2x 100G SVL (`Hu1/0/49-50` <-> `Hu2/0/49-50`), виділений Fast Hello DAD (`Te1/0/48` <-> `Te2/0/48`), MEC (`Po10`) на C9300.',
        initialConstraints:
          'Не виконуйте вручну `no shutdown` на портах у Recovery Mode під час розділення та збережіть робочий трафік на активному шасі (`SW2`).'
      },
      stage2Probes: {
        'c9k-svl-cut-probe-links': {
          label: 'Перевірити стан членів SVL, DAD і хронологію резервування у логах',
          analysis:
            'Високосигнальний доказ: втрата ОДНОГО лінка SVL (`Hu1/0/50`) залишає `Hu1/0/49` у робочому стані без жодного перемикання Standby. Лише коли обидва лінки SVL впали (`09:31:04`), `SW2` став Active, а Fast Hello DAD перевів раніше активний `SW1` у Dual-Active Recovery Mode з подальшим автоматичним **Recovery Reload** після повернення `Hu1/0/49`.'
        },
        'c9k-svl-cut-probe-optics': {
          label: 'Перевірити рівні оптичної потужності DOM та помилки CRC на `Hu1/0/49-50` / `Hu2/0/49-50`',
          analysis:
            'Підтвердження: `Hu1/0/50` мав ізольовану фізичну несправність Rx (`-34.2 dBm`), тоді як `Hu1/0/49` працював справно до витягування о 09:31 — саме втручання в єдиний живий лінк спричинило повний обрив SVL.'
        },
        'c9k-svl-cut-probe-stp': {
          label: 'Перевірити зміни топології Spanning Tree на нижчому C9300',
          analysis:
            'Марна проба (+7 хв MTTR): події TCN є очікуваним наслідком переходу `SW1` у Dual-Active Recovery Mode, а не першопричиною.'
        },
        'c9k-svl-cut-probe-cpu': {
          label: 'Перевірити завантаження CPU на Switch 2',
          analysis:
            'Марна проба (+6 хв MTTR): control plane `SW2` здоровий і штатно обслуговує роль Active.'
        }
      },
      stage3Hypotheses: {
        'c9k-svl-cut-hyp-1': {
          label: 'Одинична втрата лінка SVL (`Hu1/0/50`) штатно зберігає SVL/SSO без промоції Standby, тоді як витягування другого лінка (`Hu1/0/49`) спричинило повний розрив SVL, перевівши `SW1` у DAD Recovery Mode із подальшим авто-перезавантаженням (Recovery Reload).',
          feedback: 'Підтверджено системними логами та `show stackwise-virtual`: при живому хоча б одному лінку SVL ролі не змінюються, а при повному обриві DAD ізолює колишній Active (`SW1`) та перезавантажує його при відновленні лінка.'
        },
        'c9k-svl-cut-hyp-2': {
          label: 'Fast Hello DAD не виявив `SW2`, через що обидва шасі впали в split-brain.',
          feedback: 'Спростовано: `Te1/0/48 <-> Te2/0/48` залишався Up, DAD коректно ізолював `SW1` у `DUAL_ACTIVE_RECOVERY`, поки `SW2` працював Active.'
        },
        'c9k-svl-cut-hyp-3': {
          label: 'На `SW2` закінчилася ліцензія IOS-XE SSO, що заблокувало перемикання о 09:10.',
          feedback: 'Спростовано: Standby не промотується при втраті одного з двох лінків SVL, поки інший лінк підтримує SSO.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-svl-cut-act-safe': {
            label: 'Дати `SW1` завершити автоматичний Recovery Reload і штатно приєднатися до `SW2` як `STANDBY HOT` (не чіпаючи Active `SW2`), очистити/замінити несправну оптику або патч `Hu1/0/50` до відновлення обох SVL (`Up/Ready`) і перевірити відновлення `Po10`.',
            feedback: 'Правильна детерміністична дія: поважає механізм Recovery Reload, повертає повну надмірність 2x100G SVL без переривання `SW2` і усуває первинну оптичну проблему `Hu1/0/50`.'
          },
          'c9k-svl-cut-act-noshut': {
            label: 'Увімкнути `dual-active recovery-reload-disable` і вручну виконати `no shutdown` на портах `SW1` до відновлення SVL.',
            feedback: 'Критичний ризик split-brain: підняття портів на шасі в Recovery Mode без SVL створює миттєвий конфлікт SVI/MAC у кампусі.'
          },
          'c9k-svl-cut-act-reload-sw2': {
            label: 'Примусово виконати `redundancy force-switchover` або перезавантажити `SW2` посеред робочого дня для повернення Active на `SW1`.',
            feedback: 'Зайвий збій: `SW2` уже стабільно працює як Active; повернення ролі варто планувати лише в окреме сервісне вікно.'
          }
        },
        preconditions: [
          'Переконайтеся через `show switch` і `show redundancy`, що `SW1` завершив Recovery Reload і перейшов у `STANDBY HOT`.',
          'Підготуйте справний запасний модуль QSFP28-100G і набір очищення перед роботами на `Hu1/0/50`.'
        ],
        riskWarning: 'Ніколи не виймайте останній активний лінк SVL у робочий час! Доки працює хоча б 1 лінк SVL, стек зберігає цілісність; розрив останнього запускає негайну ізоляцію Active-шасі в Recovery Mode й авто-перезавантаження при підключенні.'
      }
    },
    {
      title: 'Catalyst 9500 SVL: utrata pojedynczego łącza vs pełne cięcie SVL i DAD Recovery Reload',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 SVL',
      stage1: {
        ticketSummary:
          'O 09:10 UTC padł jeden światłowód 100G SVL (`Hu1/0/50`); NOC oczekiwał promocji Standby Switch 2 lub restartu, lecz ruch działał bez przerw. 20 minut później technik wypiął optykę z drugiego łącza SVL (`Hu1/0/49`), powodując awarię: Switch 1 wyłączył porty w err-disable, a po wpięciu `Hu1/0/49` nagle się zrestartował.',
        reportedTopology:
          'Para Catalyst 9500-48Y4C SVL Domain 10 (`SW1` Active Priority 15, `SW2` Standby Hot Priority 14), 2x 100G SVL (`Hu1/0/49-50` <-> `Hu2/0/49-50`), dedykowany Fast Hello DAD (`Te1/0/48` <-> `Te2/0/48`), MEC (`Po10`) do C9300.',
        initialConstraints:
          'Nie wykonuj ręcznie `no shutdown` na portach w stanie Recovery podczas podziału i utrzymaj ciągłość ruchu na aktywnej jednostce (`SW2`).'
      },
      stage2Probes: {
        'c9k-svl-cut-probe-links': {
          label: 'Sprawdź stan członków SVL, status DAD i logi przełączeń redundancji',
          analysis:
            'Kluczowy dowód: utrata JEDNEGO łącza SVL (`Hu1/0/50`) utrzymuje `Hu1/0/49` i SSO w normie bez promocji Standby. Dopiero jednoczesny spadek obu łącz SVL (`09:31:04`) wypromował `SW2` na Active, a Fast Hello DAD wprowadził dotychczasowy Active (`SW1`) w Dual-Active Recovery Mode z automatycznym **Recovery Reload** po powrocie `Hu1/0/49`.'
        },
        'c9k-svl-cut-probe-optics': {
          label: 'Zweryfikuj poziomy optyczne DOM oraz błędy CRC na `Hu1/0/49-50` / `Hu2/0/49-50`',
          analysis:
            'Potwierdzenie: `Hu1/0/50` doznał fizycznej awarii Rx (`-34.2 dBm`), podczas gdy `Hu1/0/49` był całkowicie sprawny aż do wypięcia o 09:31 — to ręczne odpięcie drugiego łącza wywołało pełne rozcięcie SVL.'
        },
        'c9k-svl-cut-probe-stp': {
          label: 'Sprawdź zmiany topologii Spanning Tree na przełączniku dostępowym C9300',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): notyfikacje TCN są skutkiem ubocznym wejścia `SW1` w Dual-Active Recovery Mode.'
        },
        'c9k-svl-cut-probe-cpu': {
          label: 'Sprawdź użycie CPU na Switch 2',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): warstwa sterowania `SW2` działa stabilnie jako Active.'
        }
      },
      stage3Hypotheses: {
        'c9k-svl-cut-hyp-1': {
          label: 'Utrata jednego łącza SVL (`Hu1/0/50`) celowo utrzymuje SVL/SSO bez promocji Standby, natomiast odpięcie drugiego łącza (`Hu1/0/49`) spowodowało pełne cięcie SVL, uruchamiając DAD Recovery Mode na `SW1` oraz automatyczny Recovery Reload po ponownym wpięciu.',
          feedback: 'Potwierdzone logami i `show stackwise-virtual`: jedno sprawne łącze SVL wystarcza do pracy SSO; dopiero pełna utrata SVL uruchamia izolację Recovery na byłym Active (`SW1`) oraz auto-reload po powrocie fizycznym.'
        },
        'c9k-svl-cut-hyp-2': {
          label: 'Fast Hello DAD nie wykrył `SW2`, wywołując awarię split-brain obu jednostek.',
          feedback: 'Obalone: łącze `Te1/0/48 <-> Te2/0/48` pozostało Up i poprawnie uruchomiło `DUAL_ACTIVE_RECOVERY` na `SW1`, podczas gdy `SW2` pozostał Active.'
        },
        'c9k-svl-cut-hyp-3': {
          label: 'Wygasła licencja SSO na `SW2`, blokując przejęcie roli o 09:10.',
          feedback: 'Obalone: Standby nigdy nie przejmuje roli po utracie tylko jednego z dwóch łącz SVL.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-svl-cut-act-safe': {
            label: 'Pozwól `SW1` dokończyć automatyczny Recovery Reload i wrócić do `SW2` jako `STANDBY HOT` (bez przerywania aktywnego `SW2`), oczyść lub wymień wadliwy tor `Hu1/0/50` aż oba łącza SVL będą `Up/Ready` i potwierdź stan MEC `Po10`.',
            feedback: 'Poprawne rozwiązanie: szanuje mechanizm Recovery Reload w IOS-XE, przywraca pełną redundancję 2x100G SVL bez zakłóceń na `SW2` i usuwa źródłową usterkę optyczną `Hu1/0/50`.'
          },
          'c9k-svl-cut-act-noshut': {
            label: 'Włącz `dual-active recovery-reload-disable` i ręcznie wpisz `no shutdown` na odizolowanych portach `SW1` przed naprawą SVL.',
            feedback: 'Krytyczne ryzyko split-brain: podniesienie portów na jednostce Recovery przy zerwanym SVL wywołuje natychmiastowe kolizje adresów MAC i SVI.'
          },
          'c9k-svl-cut-act-reload-sw2': {
            label: 'Wymuś `redundancy force-switchover` lub przeładuj `SW2` w godzinach pracy, aby wrócić rolę Active na `SW1`.',
            feedback: 'Niepotrzebna przerwa: `SW2` obsługuje ruch czysto jako Active; ewentualne przełączenie z powrotem należy zaplanować w oknie serwisowym.'
          }
        },
        preconditions: [
          'Zweryfikuj przez `show switch` oraz `show redundancy`, że `SW1` zakończył Recovery Reload i osiągnął stan `STANDBY HOT`.',
          'Przygotuj zapasowy moduł QSFP28-100G oraz zestaw do czyszczenia złączy przed pracą na `Hu1/0/50`.'
        ],
        riskWarning: 'Nigdy nie wypinaj ostatniego działającego łącza SVL podczas pracy produkcyjnej! Dopóki działa choć jedno łącze SVL, SSO trwa bez zakłóceń; przerwanie ostatniego izoluje Active w tryb Recovery i powoduje automatyczny restart po ponownym podłączeniu.'
      }
    }
  );

  // 52. c9k-sim-svl-unsupported-dad-indirect
  reg(
    'c9k-sim-svl-unsupported-dad-indirect',
    {
      title: 'Split-Brain Catalyst 9500 SVL через непідтримуваний непрямий шлях Fast Hello DAD',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 SVL',
      stage1: {
        ticketSummary:
          'Після робіт у кабельній трасі між MDF-A та MDF-B стек доступу `C9300-ACC-02` фіксує флапи лінків `Po5` і втрату пакетів у VLAN 10–40. Обидва C9500 SVL доступні по OOB окремо, але жоден не перейшов у Dual-Active Recovery Mode.',
        reportedTopology:
          'C9500 SVL Domain 20 (`SW1` у MDF-A, `SW2` у MDF-B) з 1x 100G SVL (`Hu1/0/49` <-> `Hu2/0/49`). Fast Hello DAD (`Te1/0/48` і `Te2/0/48`) скоммутовано через проміжний L2-комутатор (`SW-TRANSIT-01`, VLAN 999) замість прямого волокна.',
        initialConstraints:
          'Відновіть єдину логічну пару Active/Standby SVL без зупинки виробничого трафіку MDF-A на `SW1`.'
      },
      stage2Probes: {
        'c9k-dad-ind-probe-svl': {
          label: 'Перевірити стан SVL, Fast Hello DAD і сусідів CDP на порту DAD `Te1/0/48`',
          analysis:
            'Високосигнальний доказ: кадри Fast Hello DAD є канальними L2-пакетами й НЕ проходять крізь проміжний L2-комутатор (`SW-TRANSIT-01`)! Через непідтримуваний непрямий лінк `DAD Link Status: Down`, і при обриві `Hu1/0/49` обидва C9500 стали Active одночасно (**split-brain**).'
        },
        'c9k-dad-ind-probe-lacp': {
          label: 'Перевірити LACP Partner System ID на нижчому `C9300-ACC-02` (`Po5`)',
          analysis:
            'Підтвердження: `C9300-ACC-02` отримує два різні LACP Partner System ID (`SW1` проти розділеного `SW2`) і блокує `Tw1/1/2(s)`.'
        },
        'c9k-dad-ind-probe-err': {
          label: 'Перевірити L1 лічильники CRC та помилок на `Te1/0/48`',
          analysis:
            'Уникнута пастка (+7 хв MTTR): фізично `Te1/0/48` має `0 CRC`, бо підключений до сусіднього `SW-TRANSIT-01` — це приховує непідтримувану L2-транзитну топологію.'
        },
        'c9k-dad-ind-probe-ospf': {
          label: 'Перевірити сусідства OSPF і вік LSA на `SW1`',
          analysis:
            'Марна проба (+8 хв MTTR): конфлікти Router-ID OSPF є лише наслідком split-brain через падіння SVL за відсутності прямого DAD.'
        }
      },
      stage3Hypotheses: {
        'c9k-dad-ind-hyp-1': {
          label: 'Fast Hello DAD було прокладено через проміжний L2-комутатор (`SW-TRANSIT-01`), що не підтримується й не дозволило виявити розрив `Hu1/0/49` — тож обидва C9500 працюють як Active із різними LACP Partner ID.',
          feedback: 'Підтверджено `show cdp neighbors` (`SW-TRANSIT-01` між портами DAD), статусом `DAD Link Status: Down` та конфліктом Partner System ID на `Po5`.'
        },
        'c9k-dad-ind-hyp-2': {
          label: 'На VLAN 999 комутатора `SW-TRANSIT-01` було вимкнено STP PortFast.',
          feedback: 'Спростовано архітектурою IOS-XE: Fast Hello DAD вимагає суто прямого фізичного L1/L2 зʼєднання точка-точка й не підтримується через проміжні комутатори за будь-яких таймерів STP.'
        },
        'c9k-dad-ind-hyp-3': {
          label: 'Стек `C9300-ACC-02` вичерпав діапазон пріоритетів LACP.',
          feedback: 'Спростовано: `C9300-ACC-02` коректно зупинив `Tw1/1/2` через два різні Partner System ID.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-dad-ind-act-safe': {
            label: 'Ізолювати порти доступу й аплінки на розділеному `SW2` через OOB, прокласти прямий фізичний оптичний лінк для SVL І окремий прямий фізичний лінк точка-точка для Fast Hello DAD (в обхід `SW-TRANSIT-01`, плюс опційно ePAgP DAD на Cisco MEC), і перезавантажити `SW2` (`redundancy reload peer`) у `STANDBY HOT`.',
            feedback: 'Правильне рішення: припиняє split-brain колізії, усуває непідтримуваний L2-хоп на Fast Hello DAD і чисто повертає `SW2` в резерв.'
          },
          'c9k-dad-ind-act-l2pt': {
            label: 'Увімкнути `l2protocol-tunnel` на `SW-TRANSIT-01` у VLAN 999, залишивши DAD через проміжний комутатор.',
            feedback: 'Непідтримувано й ненадійно: Cisco суворо вимагає прямих фізичних лінків точка-точка для Fast Hello DAD.'
          },
          'c9k-dad-ind-act-bfd': {
            label: 'Прибрати Fast Hello DAD і налаштувати BFD Dual-Active Detection поверх SVI VLAN 999.',
            feedback: 'Неіснуюча функція: Catalyst 9500 SVL НЕ підтримує BFD як механізм DAD (лише Fast Hello та ePAgP).'
          }
        },
        preconditions: [
          'Перевірте незалежний OOB-консольний доступ до обох шасі (`SW1` і `SW2`) перед блокуванням портів `SW2`.',
          'Забезпечте дві фізично рознесені прямі темні оптичні траси між MDF-A та MDF-B без жодної L2-комутації посередині.'
        ],
        riskWarning: 'Ніколи не пускайте Fast Hello DAD крізь проміжний L2-комутатор і не обʼєднуйте SVL та DAD в одному кабельному каналі. Завжди ізолюйте `SW2` перед відновленням фізичних лінків у стані split-brain.'
      }
    },
    {
      title: 'Split-brain Catalyst 9500 SVL z powodu nieobsługiwanego pośredniego łącza Fast Hello DAD',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 SVL',
      stage1: {
        ticketSummary:
          'Po pracach kablowych między MDF-A i MDF-B stos dostępowy `C9300-ACC-02` zgłasza flapy na `Po5` i przerywanie ruchu w VLAN 10–40. Oba C9500 SVL odpowiadają niezależnie po OOB, ale żaden nie wszedł w tryb Dual-Active Recovery.',
        reportedTopology:
          'C9500 SVL Domain 20 (`SW1` w MDF-A, `SW2` w MDF-B) z 1x 100G SVL (`Hu1/0/49` <-> `Hu2/0/49`). Łącze Fast Hello DAD (`Te1/0/48` i `Te2/0/48`) przepięto przez pośredni przełącznik (`SW-TRANSIT-01`, VLAN 999) zamiast bezpośredniego włókna.',
        initialConstraints:
          'Przywróć spójną parę logiczną Active/Standby SVL bez przerywania ruchu produkcyjnego MDF-A na `SW1`.'
      },
      stage2Probes: {
        'c9k-dad-ind-probe-svl': {
          label: 'Sprawdź stan SVL, Fast Hello DAD i sąsiadów CDP na porcie DAD `Te1/0/48`',
          analysis:
            'Kluczowy dowód: ramki Fast Hello DAD to lokalne ramki L2, które NIE przechodzą przez pośredni przełącznik L2 (`SW-TRANSIT-01`)! Przez nieobsługiwaną ścieżkę pośrednią `DAD Link Status: Down`, więc po przecięciu `Hu1/0/49` oba C9500 stały się Active naraz (**split-brain**).'
        },
        'c9k-dad-ind-probe-lacp': {
          label: 'Zweryfikuj Partner System ID LACP na przełączniku `C9300-ACC-02` (`Po5`)',
          analysis:
            'Potwierdzenie: `C9300-ACC-02` odbiera dwa różne Partner System ID (`SW1` vs rozszczepiony `SW2`), zawieszając `Tw1/1/2(s)`.'
        },
        'c9k-dad-ind-probe-err': {
          label: 'Sprawdź liczniki błędów CRC warstwy L1 na `Te1/0/48`',
          analysis:
            'Uniknięta pułapka (+7 min MTTR): liczniki L1 wykazują `0 CRC`, bo port jest wpięty elektrycznie do `SW-TRANSIT-01` — maskuje to nieobsługiwany hop L2.'
        },
        'c9k-dad-ind-probe-ospf': {
          label: 'Sprawdź sąsiedztwa OSPF i czasy LSA na `SW1`',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): konflikty OSPF Router-ID to tylko efekt wtórny split-brain po utracie SVL bez bezpośredniego DAD.'
        }
      },
      stage3Hypotheses: {
        'c9k-dad-ind-hyp-1': {
          label: 'Fast Hello DAD poprowadzono przez pośredni przełącznik L2 (`SW-TRANSIT-01`), co jest nieobsługiwane i zablokowało wykrycie podziału po przerwaniu `Hu1/0/49` — obie jednostki C9500 działają jako Active z różnymi Partner ID LACP.',
          feedback: 'Potwierdzone przez `show cdp neighbors` (`SW-TRANSIT-01`), `DAD Link Status: Down` oraz rozbieżne Partner System ID na `Po5`.'
        },
        'c9k-dad-ind-hyp-2': {
          label: 'W VLAN 999 na `SW-TRANSIT-01` wyłączono STP PortFast.',
          feedback: 'Obalone architekturą IOS-XE: Fast Hello DAD wymaga wyłącznie bezpośredniego połączenia fizycznego punkt-punkt i nie jest obsługiwany przez przełączniki pośrednie.'
        },
        'c9k-dad-ind-hyp-3': {
          label: '`C9300-ACC-02` wyczerpał pulę priorytetów systemu LACP.',
          feedback: 'Obalone: `C9300-ACC-02` prawidłowo zawiesił `Tw1/1/2` z powodu konfliktu Partner System ID.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-dad-ind-act-safe': {
            label: 'Odizoluj przez OOB porty dostępowe i uplinki rozszczepionego `SW2`, zestaw bezpośrednie połączenie światłowodowe dla SVL ORAZ osobne bezpośrednie połączenie fizyczne punkt-punkt dla Fast Hello DAD (omijając `SW-TRANSIT-01`, opcjonalnie z ePAgP DAD na Cisco MEC), a następnie przeładuj `SW2` (`redundancy reload peer`) do `STANDBY HOT`.',
            feedback: 'Poprawne rozwiązanie: zatrzymuje kolizje split-brain, usuwa nieobsługiwany pośredni przełącznik L2 z toru DAD i bezpiecznie przywraca `SW2`.'
          },
          'c9k-dad-ind-act-l2pt': {
            label: 'Włącz `l2protocol-tunnel` na `SW-TRANSIT-01` dla VLAN 999 i zostaw DAD przez przełącznik pośredni.',
            feedback: 'Nieobsługiwane i niestabilne: Cisco wymaga bezpośrednich łącz fizycznych punkt-punkt dla Fast Hello DAD.'
          },
          'c9k-dad-ind-act-bfd': {
            label: 'Usuń Fast Hello DAD i włącz BFD Dual-Active Detection na SVI VLAN 999.',
            feedback: 'Nieistniejąca funkcja: Catalyst 9500 SVL nie obsługuje BFD jako mechanizmu DAD (wyłącznie Fast Hello i ePAgP).'
          }
        },
        preconditions: [
          'Zweryfikuj niezależny dostęp OOB do konsol obu przełączników (`SW1` i `SW2`) przed wyłączeniem portów `SW2`.',
          'Zapewnij dwie fizycznie rozdzielone bezpośrednie ścieżki ciemnego włókna między MDF-A i MDF-B bez żadnego sprzętu L2 po drodze.'
        ],
        riskWarning: 'Nigdy nie prowadź Fast Hello DAD przez pośrednie przełączniki L2 ani wspólną kanalizację kablową z łączem SVL. Zawsze odizoluj `SW2` przed wpięciem kabli SVL w trwający split-brain.'
      }
    }
  );

  // 53. c9k-sim-stackwise-split-no-priority
  reg(
    'c9k-sim-stackwise-split-no-priority',
    {
      title: 'Catalyst 9300 StackWise: розірване кільце, зміна Active через Priority 1 та `V-Mismatch`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 StackWise-480',
      stage1: {
        ticketSummary:
          'Після нічної заміни зламаного Switch 3 (`C9300-48P`) і відновлення живлення порти 3-го поверху на `SW3` повністю непрацюючі, `SW2` несподівано перехопив роль Active (`*2`), а стек повідомляє про деградоване кільце.',
        reportedTopology:
          '3-членний стек Catalyst 9300-48P StackWise-480 (`SW1`, `SW2`, новий `SW3`) із магістраллю `Po1` на `SW1` і `SW2`.',
        initialConstraints:
          'Не переривайте сесії активних користувачів на `SW1` і `SW2` у робочі години; поверніть `SW3` у стрій та впорядкуйте пріоритети.'
      },
      stage2Probes: {
        'c9k-sw-probe-status': {
          label: 'Перевірити ролі учасників стеку, пріоритети, стани та кабелі кільця StackWise',
          analysis:
            'Високосигнальний доказ: виявлено одразу три проблеми — (1) всі комутатори мають типовий `Priority 1`, що дозволило `SW2` стати Active після перезапуску; (2) кабель стеку `SW1 Port2 <-> SW3 Port1` у стані `DOWN` (`Half-Ring`); (3) замінений `SW3` застряг у **`V-Mismatch`**!'
        },
        'c9k-sw-probe-ver': {
          label: 'Перевірити версію IOS-XE, `software auto-upgrade` та вільний простір `flash:` на кожному учаснику',
          analysis:
            'Підтвердження: на `SW3` встановлено `17.09.04a` проти `17.12.4` на `SW1`/`SW2`, а `software auto-upgrade enable` не ввімкнено, попри наявність `4.3 GB` вільного простору.'
        },
        'c9k-sw-probe-poe': {
          label: 'Перевірити PoE-бюджет учасників стеку',
          analysis:
            'Марна проба (+6 хв MTTR): порти `SW3` неактивні через несумісність софту `V-Mismatch`, а не через PoE.'
        },
        'c9k-sw-probe-stp': {
          label: 'Перевірити кореневий міст STP і стан аплінка `Po1`',
          analysis:
            'Марна проба (+7 хв MTTR): аплінк `Po1` працює штатно; проблема локалізована всередині стеку.'
        }
      },
      stage3Hypotheses: {
        'c9k-sw-hyp-1': {
          label: 'Типовий `Priority 1` на всіх комутаторах призвів до непередбачуваного вибору `SW2` як Active, кабель `SW1<->SW3` відʼєднаний (`Half-Ring`), а відсутній `software auto-upgrade enable` тримає `SW3` (`17.9.4a`) у `V-Mismatch` проти `17.12.4`.',
          feedback: 'Підтверджено `show switch`, `show switch stack-ports summary` та `show version`: пріоритет `1` скрізь, розрив Port2/Port1 і різна версія IOS-XE на `SW3`.'
        },
        'c9k-sw-hyp-2': {
          label: 'Апаратна ревізія `V03` на новому `SW3` несумісна з `V02` у стеку C9300.',
          feedback: 'Спростовано: різні апаратні ревізії однієї серії C9300 працюють разом після вирівнювання IOS-XE.'
        },
        'c9k-sw-hyp-3': {
          label: 'Switch 1 завантажився у Bundle Mode без `packages.conf`.',
          feedback: 'Спростовано: `SW1` і `SW2` успішно працюють з `flash:packages.conf` (`17.12.4`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-sw-act-safe': {
            label: 'Перепідключити/замінити кабель StackWise-480 `SW1<->SW3` до `Full-Ring`, задати детерміністичні пріоритети (`15 / 14 / 13`) + `software auto-upgrade enable` (переконавшись у `>=2.5x` вільного `flash:`), запустити авто-оновлення та перезапуск ТІЛЬКИ `SW3` у `Ready`, а повернення Active на `SW1` відкласти на нічне вікно.',
            feedback: 'Правильне рішення: негайно відновлює замкнуте кільце, усуває `V-Mismatch` без простою для `SW1`/`SW2` і фіксує пріоритети на майбутнє.'
          },
          'c9k-sw-act-reload-now': {
            label: 'Задати `switch 1 priority 15` і негайно перезавантажити весь стек удень.',
            feedback: 'Невиправданий простій: скидає активних користувачів на `SW1` і `SW2` посеред робочого дня.'
          },
          'c9k-sw-act-renumber': {
            label: 'Виконати `switch 2 renumber 1` наживо на розірваному Half-Ring.',
            feedback: 'Високий ризик: перенумерація без усунення `V-Mismatch` і розриву кільця веде до колізій інтерфейсів.'
          }
        },
        preconditions: [
          'Перевірте `flash-1:`, `flash-2:` і `flash-3:` на наявність `>= 2.5x` розміру образу перед `software auto-upgrade`.',
          'Затягніть фіксуючі гвинти кабелів StackWise-480 при відновленні звʼязку `SW1<->SW3`.'
        ],
        riskWarning: 'Ніколи не залишайте учасники StackWise із типовим `Priority 1` — будь-який збій живлення випадково змінить Active. Завжди замикайте кільце StackWise до перезавантаження окремого учасника.'
      }
    },
    {
      title: 'Catalyst 9300 StackWise: przerwany pierścień, zmiana Active przez Priority 1 i `V-Mismatch`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 StackWise-480',
      stage1: {
        ticketSummary:
          'Po nocnej wymianie uszkodzonego Switch 3 (`C9300-48P`) i przywróceniu zasilania porty 3. piętra na `SW3` są całkowicie martwe, `SW2` niespodziewanie przejął rolę Active (`*2`), a stos zgłasza zdegradowany pierścień.',
        reportedTopology:
          '3-członowy stos Catalyst 9300-48P StackWise-480 (`SW1`, `SW2`, nowy `SW3`) z uplinkami `Po1` na `SW1` i `SW2`.',
        initialConstraints:
          'Nie przerywaj sesji użytkowników na `SW1` i `SW2` w godzinach pracy; odzyskaj `SW3` i przywróć deterministyczną elekcję.'
      },
      stage2Probes: {
        'c9k-sw-probe-status': {
          label: 'Sprawdź role członków stosu, priorytety, stany oraz połączenia pierścienia StackWise',
          analysis:
            'Kluczowy dowód: ujawnia trzy usterki naraz — (1) wszystkie przełączniki mają domyślny `Priority 1`, przez co `SW2` wygrał elekcję Active; (2) kabel stosu `SW1 Port2 <-> SW3 Port1` jest `DOWN` (`Half-Ring`); (3) nowy `SW3` tkwi w stanie **`V-Mismatch`**!'
        },
        'c9k-sw-probe-ver': {
          label: 'Zweryfikuj wersję IOS-XE, `software auto-upgrade` i wolną pamięć `flash:` na każdym członku',
          analysis:
            'Potwierdzenie: `SW3` ma wersję `17.09.04a` wobec `17.12.4` na `SW1`/`SW2`, a funkcja `software auto-upgrade enable` jest wyłączona mimo `4.3 GB` wolnego miejsca.'
        },
        'c9k-sw-probe-poe': {
          label: 'Sprawdź budżet mocy PoE w stosie',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): porty `SW3` nie działają z powodu niezgodności oprogramowania `V-Mismatch`, a nie PoE.'
        },
        'c9k-sw-probe-stp': {
          label: 'Sprawdź korzeń STP i stan uplinku `Po1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): uplink `Po1` działa poprawnie; awaria dotyczy wyłącznie pierścienia i wersji `SW3`.'
        }
      },
      stage3Hypotheses: {
        'c9k-sw-hyp-1': {
          label: 'Domyślny `Priority 1` na wszystkich jednostkach spowodował losowe przejęcie Active przez `SW2`, kabel `SW1<->SW3` jest rozpięty (`Half-Ring`), a brak `software auto-upgrade enable` blokuje `SW3` (`17.9.4a`) w stanie `V-Mismatch` wobec `17.12.4`.',
          feedback: 'Potwierdzone przez `show switch`, `show switch stack-ports summary` oraz `show version`.'
        },
        'c9k-sw-hyp-2': {
          label: 'Rewizja sprzętowa `V03` nowego `SW3` jest niekompatybilna z `V02` w stosie C9300.',
          feedback: 'Obalone: różne rewizje sprzętowe tej samej rodziny C9300 łączą się poprawnie po wyrównaniu wersji IOS-XE.'
        },
        'c9k-sw-hyp-3': {
          label: 'Switch 1 uruchomił się w Bundle Mode zamiast `packages.conf`.',
          feedback: 'Obalone: `SW1` i `SW2` działają stabilnie w Install Mode z `flash:packages.conf` (`17.12.4`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-sw-act-safe': {
            label: 'Depnij/wymień kabel StackWise-480 `SW1<->SW3` dla uzyskania `Full-Ring`, ustaw deterministyczne priorytety (`15 / 14 / 13`) i `software auto-upgrade enable` (po weryfikacji `>=2.5x` wolnego `flash:`), pozwól `SW3` zaktualizować się i zrestartować do `Ready`, a powrót roli Active na `SW1` zaplanuj na okno nocne.',
            feedback: 'Poprawna naprawa: odzyskuje zamknięty pierścień stosu, leczy `V-Mismatch` bez przerywania pracy `SW1`/`SW2` i zabezpiecza przyszłe elekcje.'
          },
          'c9k-sw-act-reload-now': {
            label: 'Ustaw `switch 1 priority 15` i natychmiast wykonaj `reload` całego stosu w środku dnia.',
            feedback: 'Unikalna awaria: zrywa połączenia wszystkich użytkowników na `SW1` i `SW2` w godzinach szczytu.'
          },
          'c9k-sw-act-renumber': {
            label: 'Wykonaj `switch 2 renumber 1` na żywo na uszkodzonym `Half-Ring`.',
            feedback: 'Wysokie ryzyko: zmiana numeracji przy `V-Mismatch` i przerwanym pierścieniu grozi kolizją konfiguracji interfejsów.'
          }
        },
        preconditions: [
          'Sprawdź `flash-1:`, `flash-2:` i `flash-3:` pod kątem `>= 2.5x` wolnego miejsca na obraz przed uruchomieniem `software auto-upgrade`.',
          'Dokręć śruby mocujące kabli StackWise-480 podczas naprawy połączenia `SW1<->SW3`.'
        ],
        riskWarning: 'Nigdy nie zostawiaj członków stosu z domyślnym `Priority 1` — każdy zanik zasilania losowo zmieni Active. Zawsze zamykaj pełny pierścień StackWise przed restartem pojedynczego członka.'
      }
    }
  );

  // 54. c9k-sim-stackpower-pool-collapse
  reg(
    'c9k-sim-stackpower-pool-collapse',
    {
      title: 'Колапс пулу Catalyst 9300 StackPower при дерації 115V БЖ та відключенні одного UPS',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 StackPower',
      stage1: {
        ticketSummary:
          'UPS-A в IDF-04 перейшов на сервісний байпас 5 хвилин тому. Хоча кожен C9300 має по два БЖ `PWR-C1-1900WAC-P`, а UPS-B залишився онлайн, 28 точок доступу Wi-Fi 6E у 4-членному стеку миттєво втратили PoE!',
        reportedTopology:
          '4-членний стек C9300-48UXM у кільці StackPower (`SP_POOL_01`, режим `Power-sharing`); у кожному комутаторі по 2x `PWR-C1-1900WAC-P` (живлення від 115V PDU UPS-A і UPS-B), сумарне навантаження PoE ~`4,850W` + `1,280W` на шасі.',
        initialConstraints:
          'Відновіть PoE-живлення точок доступу без перевантаження ланцюгів UPS-B і без відключення аварійних телефонів.'
      },
      stage2Probes: {
        'c9k-sp-probe-stackpower': {
          label: 'Перевірити бюджет пулу StackPower, зниження потужності БЖ на 115V та режим роботи',
          analysis:
            'Високосигнальний доказ: бюджет рахували як `4 x 1900W = 7600W` на один UPS! Насправді **`PWR-C1-1900WAC-P` при `115V AC` знижується з `1900W` до `1500W`** (`4 x 1500W = 6000W` загалом), тож після живлення шасі (`1280W`) лишилося лише `4720W` на PoE проти `4850W+` попиту — і стек відкинув точки доступу!'
        },
        'c9k-sp-probe-poe': {
          label: 'Перевірити розподіл PoE, пріоритети портів та повідомлення відключення (`SHED`)',
          analysis:
            'Підтвердження: StackPower детерміністично зняв живлення з портів AP без `power inline port priority high` через дефіцит потужності `1,600W` при 115V.'
        },
        'c9k-sp-probe-stp': {
          label: 'Перевірити кабелі кільця даних StackWise-480 та ролі комутаторів',
          analysis:
            'Марна проба (+6 хв MTTR): кабелі даних StackWise у нормі; проблема суто в окремій електричній шині StackPower при дерації 115V.'
        },
        'c9k-sp-probe-temp': {
          label: 'Перевірити температурні датчики та вентилятори шасі',
          analysis:
            'Марна проба (+7 хв MTTR): перегріву немає; відключення викликане нестачею електричних ват при 115V.'
        }
      },
      stage3Hypotheses: {
        'c9k-sp-hyp-1': {
          label: 'БЖ `PWR-C1-1900WAC-P` на напрузі `115V AC` обмежуються до `1500W` кожен (`-1600W` на 4 комутатори); після втрати UPS-A резерв UPS-B (`6000W`) не покрив шасі + `4850W` PoE, вимкнувши AP.',
          feedback: 'Підтверджено `show env power all` та `show stack-power detail`: кожен 1900W БЖ видає 1500W на 115V.'
        },
        'c9k-sp-hyp-2': {
          label: 'Режим `Power-sharing` заблокував обмін потужністю між комутаторами.',
          feedback: 'Спростовано: `Power-sharing` (`SP-PS`) обʼєднує всю доступну потужність, але фізична межа склала `4 x 1500W`.'
        },
        'c9k-sp-hyp-3': {
          label: 'IOS-XE 17.12 обмежує PoE до `30W` на порт без `hw-module upoe-plus`.',
          feedback: 'Спростовано: системний лог прямо фіксує дефіцит пулу `%STACKPOWER-4-INSUFFICIENT_PWR`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-sp-act-safe': {
            label: 'Повернути живлення UPS-A (або тимчасово вимкнути другорядні тестові PoE-порти), задати `power inline port priority high` для критичних AP і телефонів та спланувати перехід на `208V/240V` PDU (відкриває повні `1900W` на БЖ) або додатковий power-pool для N+1 на 115V.',
            feedback: 'Правильне інженерне рішення: повертає живлення без ризику спрацювання автоматів, захищає AP пріоритетами PoE та усуває помилку проєктування 115V проти 240V.'
          },
          'c9k-sp-act-redundant': {
            label: 'Переключити StackPower у режим `redundant strict`, поки UPS-A досі вимкнений.',
            feedback: 'Поглиблення аварії: `redundant` резервує потужність одного найбільшого БЖ (`1500W`), зменшуючи доступний пул UPS-B з `6000W` до `4500W` і вимикаючи ще більше AP і телефонів!'
          },
          'c9k-sp-act-static': {
            label: 'Примусово прописати `power inline static max 60000` на всіх 48 портах кожного комутатора.',
            feedback: 'Небезпечно: не створює фізичних ват і вибиває автомати живлення UPS/БЖ.'
          }
        },
        preconditions: [
          'Перевірте струмове навантаження автомата UPS-B перед відновленням додаткового навантаження PoE на одному вводі.',
          'Розділіть критичні PoE-пристрої (Wi-Fi 6E AP, аварійні телефони, СКУД) та другорядні порти.'
        ],
        riskWarning: 'Ніколи не рахуйте бюджет `PWR-C1-1900WAC-P` як `1900W`, якщо PDU подає `115–127V AC` — при 115V Cisco знижує потужність до `1500W`. Також режим `Redundant` віднімає один повний БЖ від корисного бюджету.'
      }
    },
    {
      title: 'Załamanie puli StackPower Catalyst 9300 przy obniżeniu mocy 115V i zaniku jednego UPS',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 StackPower',
      stage1: {
        ticketSummary:
          'UPS-A w szafie IDF-04 wypadł na obejście serwisowe 5 minut temu. Choć każdy C9300 ma dwa zasilacze `PWR-C1-1900WAC-P`, a UPS-B działa poprawnie, 28 punktów dostępowych Wi-Fi 6E w 4-członowym stosie nagle straciło zasilanie PoE!',
        reportedTopology:
          '4-członowy stos C9300-48UXM w pierścieniu StackPower (`SP_POOL_01`, tryb `Power-sharing`); każdy przełącznik ma 2x `PWR-C1-1900WAC-P` (zasilane z PDU 115V UPS-A i UPS-B) oraz łączny pobór PoE ~`4,850W` + `1,280W` na elektronikę.',
        initialConstraints:
          'Przywróć zasilanie PoE dla punktów dostępowych bez przeciążenia obwodu UPS-B i bez rozłączania telefonów alarmowych.'
      },
      stage2Probes: {
        'c9k-sp-probe-stackpower': {
          label: 'Sprawdź budżet puli StackPower, obniżenie mocy zasilaczy przy 115V i tryb pracy',
          analysis:
            'Kluczowy dowód: budżet policzono jak `4 x 1900W = 7600W` na jednym UPS! W rzeczywistości **`PWR-C1-1900WAC-P` przy `115V AC` obniża moc z `1900W` do `1500W`** (`4 x 1500W = 6000W` łącznie), co po odjęciu poboru przełączników (`1280W`) zostawia tylko `4720W` na PoE wobec `4850W+` zapotrzebowania — stos zrzucił punkty AP!'
        },
        'c9k-sp-probe-poe': {
          label: 'Zweryfikuj alokację PoE, priorytety portów i logi zrzucania obciążenia',
          analysis:
            'Potwierdzenie: StackPower odłączył porty AP pozbawione `power inline port priority high` z powodu deficytu `1,600W` przy zasilaniu 115V.'
        },
        'c9k-sp-probe-stp': {
          label: 'Sprawdź kable danych StackWise-480 i role w stosie',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): pierścień danych StackWise jest zdrowy; problem leży w osobnej magistrali elektrycznej StackPower.'
        },
        'c9k-sp-probe-temp': {
          label: 'Sprawdź czujniki temperatury i wentylatory',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): brak przegrzewania; zrzut wynika ze zbyt małego budżetu watów przy 115V.'
        }
      },
      stage3Hypotheses: {
        'c9k-sp-hyp-1': {
          label: 'Zasilacze `PWR-C1-1900WAC-P` przy `115V AC` ograniczają moc do `1500W` każdy (`-1600W` na 4 przełącznikach); po utracie UPS-A sam UPS-B (`6000W`) nie pokrył poboru przełączników i `4850W` PoE, odłączając AP.',
          feedback: 'Potwierdzone przez `show env power all` oraz `show stack-power detail`.'
        },
        'c9k-sp-hyp-2': {
          label: 'Tryb `Power-sharing` uniemożliwił współdzielenie mocy między przełącznikami.',
          feedback: 'Obalone: `Power-sharing` (`SP-PS`) sumuje dostępne zasilacze, lecz fizyczny limit wyniósł `4 x 1500W`.'
        },
        'c9k-sp-hyp-3': {
          label: 'IOS-XE 17.12 ogranicza PoE do `30W` na port bez polecenia `hw-module upoe-plus`.',
          feedback: 'Obalone: log `%STACKPOWER-4-INSUFFICIENT_PWR` potwierdza wyczerpanie całkowitego budżetu puli.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-sp-act-safe': {
            label: 'Przywróć zasilanie UPS-A (lub tymczasowo odłącz niekrytyczne porty testowe PoE), ustaw `power inline port priority high` na krytycznych AP i telefonach oraz zaplanuj przejście na PDU `208V/240V` (pełne `1900W` na zasilacz) lub podzieloną pulę dla zachowania N+1 przy 115V.',
            feedback: 'Poprawne rozwiązanie: bezpiecznie przywraca budżet mocy w granicach elektrycznych obwodów, chroni AP priorytetami PoE i koryguje błąd projektu 115V vs 240V.'
          },
          'c9k-sp-act-redundant': {
            label: 'Przełącz StackPower w tryb `redundant strict`, gdy UPS-A nadal nie działa.',
            feedback: 'Pogorszenie awarii: tryb `redundant` odejmuje moc jednego największego zasilacza (`1500W`), redukując pulę na UPS-B z `6000W` do `4500W` i wyłączając jeszcze więcej urządzeń!'
          },
          'c9k-sp-act-static': {
            label: 'Wymuś `power inline static max 60000` na wszystkich 48 portach każdego przełącznika.',
            feedback: 'Niebezpieczne: nie zwiększa fizycznych watów i wyzwoli zabezpieczenia nadprądowe zasilaczy/UPS.'
          }
        },
        preconditions: [
          'Sprawdź zapas prądowy zabezpieczenia UPS-B przed ponownym włączeniem większego poboru PoE z jednego toru.',
          'Rozdziel krytyczne punkty Wi-Fi 6E / telefony alarmowe od portów mogących zostać odpiętych w trybie awaryjnym.'
        ],
        riskWarning: 'Nigdy nie zakładaj `1900W` dla `PWR-C1-1900WAC-P` przy zasilaniu `115–127V AC` — Cisco ogranicza je wtedy do `1500W`. Pamiętaj też, że tryb `Redundant` StackPower odejmuje jeden pełny zasilacz od budżetu użytkowego.'
      }
    }
  );

  // 55. c9k-sim-lacp-static-mode-on-loop
  reg(
    'c9k-sim-lacp-static-mode-on-loop',
    {
      title: 'EtherChannel `mode on` проти LACP `active`: порти Stand-Alone `(I)` та L2 MAC-флапи',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300/9500 IOS-XE 17.12 L2',
      stage1: {
        ticketSummary:
          'Одразу після додавання другого аплінка 25G (`Tw1/1/2`) на комутаторі доступу `C9300-ACC-08` у VLAN 110–120 почалися 40% втрати пакетів, а ядро `C9500-DIST-01` заспамило логи повідомленнями `%SW_MATM-4-MACFLAP_NOTIF` та STP TCN.',
        reportedTopology:
          '`C9300-ACC-08` (`Tw1/1/1`, `Tw1/1/2` у `Po12`) зʼєднаний із `C9500-DIST-01` (`Tw1/0/25`, `Tw1/0/26` у `Po12`). Доки працював лише один лінк `Tw1/1/1`, флапів не спостерігалося.',
        initialConstraints:
          'Негайно зупиніть MAC-флапи та втрати пакетів, зберігши резервування обох аплінків 25G.'
      },
      stage2Probes: {
        'c9k-lacp-on-probe-ec': {
          label: 'Порівняти `show etherchannel summary` та `show lacp neighbor` на ОБОХ комутаторах',
          analysis:
            'Високосигнальний доказ: на `C9300-ACC-08` стоїть статичний **`mode on`** (протокол `-`, нуль LACP PDU!), тоді як на `C9500-DIST-01` налаштовано **`mode active`** (`LACP`). Без LACP PDU `C9500` перевів обидва порти `Tw1/0/25` і `Tw1/0/26` у стан **stand-alone `(I)`** — два незалежні L2-інтерфейси навпроти одного згрупованого `Po12`!'
        },
        'c9k-lacp-on-probe-stp': {
          label: 'Перевірити стани портів STP і syslog MAC-флапів на `C9500-DIST-01`',
          analysis:
            'Підтвердження: `C9300` балансує кадри одного MAC по обох лінках, а `C9500` бачить один і той самий MAC почергово на двох окремих інтерфейсах `Tw1/0/25` і `Tw1/0/26`.'
        },
        'c9k-lacp-on-probe-optics': {
          label: 'Перевірити оптичні параметри SFP28 та помилки на `Tw1/1/2`',
          analysis:
            'Марна проба (+6 хв MTTR): оптика `Tw1/1/2` чиста; додавання другого лінка лише оголило прихований конфлікт `mode on` проти LACP.'
        },
        'c9k-lacp-on-probe-hash': {
          label: 'Перевірити глобальний метод балансування `port-channel load-balance`',
          analysis:
            'Марна проба (+8 хв MTTR): алгоритм хешування не впливає, доки на `C9500` немає зібраного агрегату (`Po12(SD)`).'
        }
      },
      stage3Hypotheses: {
        'c9k-lacp-on-hyp-1': {
          label: '`C9300-ACC-08` налаштований у статичному `channel-group 12 mode on` навпроти LACP `mode active` на `C9500-DIST-01`, через що порти `C9500` працюють як незалежні `(I)` stand-alone навпроти агрегату `Po12` і створюють MAC-флапи.',
          feedback: 'Підтверджено `show etherchannel summary`: протокол `-` (`mode on`) на `C9300` та `(I)` без LACP-сусідів на `C9500`.'
        },
        'c9k-lacp-on-hyp-2': {
          label: 'Невідповідність Native VLAN між `Tw1/1/1` і `Tw1/1/2` заблокувала LACP.',
          feedback: 'Спростовано: LACP PDU ходять без тегу, а `C9300` взагалі налаштований на `mode on` (не шле LACP).'
        },
        'c9k-lacp-on-hyp-3': {
          label: '`C9500-DIST-01` вичерпав ліміт груп EtherChannel.',
          feedback: 'Спростовано: `Po12` існує та очікує LACP PDU на `Tw1/0/25-26(I)`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-lacp-on-act-safe': {
            label: 'Тимчасово виконати `shutdown` на другому лінку `Tw1/1/2` на `C9300-ACC-08`, щоб негайно зупинити MAC-флап, перевести `Tw1/1/1-2` у `channel-group 12 mode active` (із запобіжником `reload in 5`), переконатися у `Po12(SU)` `(P)` та підняти `Tw1/1/2`.',
            feedback: 'Правильне рішення: одразу зупиняє петлю/флапи, узгоджує динамічний LACP на обох кінцях і страхує віддалену керованість.'
          },
          'c9k-lacp-on-act-static': {
            label: 'Перевести `C9500-DIST-01` із LACP `active` у статичний `mode on` під `C9300`.',
            feedback: 'Погана практика: статичний `mode on` вимикає контроль Partner-ID і виявлення помилок кросування.'
          },
          'c9k-lacp-on-act-suspend-disable': {
            label: 'Ввести `no lacp suspend-individual` на `C9500-DIST-01`, лишивши `C9300` у `mode on`.',
            feedback: 'Лише закріплює проблему: саме поведінка `(I)` stand-alone спричиняє MAC-флапи між `Tw1/0/25` і `Tw1/0/26`.'
          }
        },
        preconditions: [
          'Активуйте запобіжник `reload in 5` перед зміною режиму активного аплінка на віддаленому комутаторі.',
          'Перевірте збіг `allowed vlan`, `native vlan` та MTU на `Po12` з обох боків.'
        ],
        riskWarning: 'Ніколи не змішуйте `mode on` та LACP `active`/`passive`. На двоплечих аплінках LACP доцільно залишати `lacp suspend-individual`, щоб неузгоджені порти переходили в `(s)`, а не створювали петлі в режимі `(I)`.'
      }
    },
    {
      title: 'EtherChannel `mode on` wobec LACP `active`: porty Stand-Alone `(I)` i flapy MAC L2',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300/9500 IOS-XE 17.12 L2',
      stage1: {
        ticketSummary:
          'Bezpośrednio po dodaniu drugiego uplinku 25G (`Tw1/1/2`) na przełączniku `C9300-ACC-08` wystąpiło 40% strat pakietów w VLAN 110–120, a rdzeń `C9500-DIST-01` zasypały komunikaty `%SW_MATM-4-MACFLAP_NOTIF` oraz zmiany STP TCN.',
        reportedTopology:
          '`C9300-ACC-08` (`Tw1/1/1`, `Tw1/1/2` w `Po12`) spięty z `C9500-DIST-01` (`Tw1/0/25`, `Tw1/0/26` w `Po12`). Gdy aktywny był tylko jeden link `Tw1/1/1`, flapy nie występowały.',
        initialConstraints:
          'Natychmiast zatrzymaj flapy MAC i straty pakietów, zachowując pełną redundancję obu łączy 25G.'
      },
      stage2Probes: {
        'c9k-lacp-on-probe-ec': {
          label: 'Porównaj `show etherchannel summary` oraz `show lacp neighbor` na OBU przełącznikach',
          analysis:
            'Kluczowy dowód: `C9300-ACC-08` używa statycznego **`mode on`** (protokół `-`, brak ramek LACP!), podczas gdy `C9500-DIST-01` ma **`mode active`** (`LACP`). Bez LACP przełącznik `C9500` zdegradował oba porty `Tw1/0/25` i `Tw1/0/26` do trybu **stand-alone `(I)`** — działają jako dwa osobne łącza L2 naprzeciw jednego spiętego `Po12`!'
        },
        'c9k-lacp-on-probe-stp': {
          label: 'Sprawdź stany portów STP i logi MAC-flap na `C9500-DIST-01`',
          analysis:
            'Potwierdzenie: `C9300` rozrzuca ramki jednego MAC między oba włókna, a `C9500` uczy się tego samego adresu MAC na zmianę na dwóch niezależnych portach `Tw1/0/25` i `Tw1/0/26`.'
        },
        'c9k-lacp-on-probe-optics': {
          label: 'Zweryfikuj parametry optyczne SFP28 i błędy L1 na `Tw1/1/2`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): optyka `Tw1/1/2` jest czysta; dodanie drugiego łącza tylko ujawniło wcześniejszy konflikt `mode on` vs LACP.'
        },
        'c9k-lacp-on-probe-hash': {
          label: 'Sprawdź globalny algorytm haszowania `port-channel load-balance`',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): haszowanie nie ma znaczenia, dopóki `C9500` nie zestawi aktywnego agregatu (`Po12(SD)`).'
        }
      },
      stage3Hypotheses: {
        'c9k-lacp-on-hyp-1': {
          label: '`C9300-ACC-08` ma statyczny `channel-group 12 mode on` wobec LACP `mode active` na `C9500-DIST-01`, co stawia porty `C9500` w tryb stand-alone `(I)` naprzeciw zgrupowanego `Po12` i generuje flapy MAC.',
          feedback: 'Potwierdzone w `show etherchannel summary`: protokół `-` (`mode on`) na `C9300` oraz `(I)` bez sąsiadów LACP na `C9500`.'
        },
        'c9k-lacp-on-hyp-2': {
          label: 'Niezgodność Native VLAN między `Tw1/1/1` i `Tw1/1/2` zablokowała LACP.',
          feedback: 'Obalone: ramki LACP nie zależą od Native VLAN, a `C9300` w trybie `mode on` w ogóle ich nie wysyła.'
        },
        'c9k-lacp-on-hyp-3': {
          label: '`C9500-DIST-01` osiągnął limit grup EtherChannel.',
          feedback: 'Obalone: `Po12` istnieje i oczekuje ramek LACP na `Tw1/0/25-26(I)`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-lacp-on-act-safe': {
            label: 'Wykonaj `shutdown` na drugim łączu `Tw1/1/2` na `C9300-ACC-08`, aby natychmiast zatrzymać flapy MAC, przełącz `Tw1/1/1-2` na `channel-group 12 mode active` (z zabezpieczeniem `reload in 5`), zweryfikuj `Po12(SU)` `(P)` i podnieś `Tw1/1/2`.',
            feedback: 'Poprawne rozwiązanie: natychmiast zatrzymuje flapy MAC, przywraca uzgadnianie LACP po obu stronach i chroni zdalny dostęp zarządzający.'
          },
          'c9k-lacp-on-act-static': {
            label: 'Zmień `C9500-DIST-01` z LACP `active` na statyczny `mode on` pod `C9300`.',
            feedback: 'Błąd architektoniczny: statyczny `mode on` wyłącza weryfikację Partner-ID i wykrywanie omyłkowego przepięcia włókien.'
          },
          'c9k-lacp-on-act-suspend-disable': {
            label: 'Wpisz `no lacp suspend-individual` na `C9500-DIST-01`, zostawiając `C9300` w `mode on`.',
            feedback: 'Utrwala awarię: to właśnie praca w trybie `(I)` stand-alone wywołuje flapy MAC między `Tw1/0/25` i `Tw1/0/26`.'
          }
        },
        preconditions: [
          'Uruchom zegar cofania `reload in 5` przed zmianą trybu aktywnego łącza uplinkowego na zdalnym przełączniku.',
          'Upewnij się, że listy `allowed vlan`, `native vlan` i MTU są identyczne na `Po12` po obu stronach.'
        ],
        riskWarning: 'Nigdy nie łącz `mode on` z LACP `active`/`passive`. Na łączach nadmiarowych LACP zaleca się zostawiać `lacp suspend-individual`, aby nieuzgodnione porty przechodziły w `(s)` zamiast tworzyć pętle w trybie `(I)`.'
      }
    }
  );

  // 56. c9k-sim-etherchannel-hash-polarization
  reg(
    'c9k-sim-etherchannel-hash-polarization',
    {
      title: 'Поляризація хешу EtherChannel між рівнями: насичення 1/8 лінків під час бекапів',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 EtherChannel',
      stage1: {
        ticketSummary:
          'Нічні завдання реплікації між сховищем DC (`10.40.10.50`) і DR-вузлом (`10.40.90.20`) впираються в стелю `9.4 Gbps` із втратами пакетів — хоча SolarWinds показує лише `13%` завантаження на `200G` (8x25G) магістралі.',
        reportedTopology:
          '`C9500-DC-LEAF` ==[`Po10`: 8x25G]==> `C9500-CORE-01` ==[`Po20`: 8x25G]==> `C9500-DR-LEAF`. Кілька паралельних TCP-потоків ідуть між `10.40.10.50` і `10.40.90.20` на різних ефемерних портах.',
        initialConstraints:
          'Не перевантажуйте та не скидайте активні `Po10`/`Po20` під час вікна резервного копіювання; усуньте перекіс без розриву живого трафіку.'
      },
      stage2Probes: {
        'c9k-hash-probe-counters': {
          label: 'Перевірити швидкість на кожному фізичному порту, дропи та метод хешування EtherChannel',
          analysis:
            'Високосигнальний доказ: обидва яруси використовують L3-хеш **`src-dst-ip`**! Усі 16 TCP-потоків мають однакову пару IP (`10.40.10.50 <-> 10.40.90.20`), тому `src-dst-ip` ігнорує порти L4 і кладе весь трафік на один `Tw1/0/1` (`24.8 Gbps`), а `C9500-CORE-01` повторно поляризує той самий потік у `Po20`!'
        },
        'c9k-hash-probe-test': {
          label: 'Запустити `test etherchannel load-balance` із симуляцією L4 TCP-портів',
          analysis:
            'Підтвердження: усі 8 учасників `(P)` здорові, а `src-dst-ip` детерміновано приковує будь-які TCP-порти до одного лінка.'
        },
        'c9k-hash-probe-mtu': {
          label: 'Перевірити параметри Jumbo MTU на `Po10` і `Po20`',
          analysis:
            'Марна проба (+7 хв MTTR): MTU `9216` налаштовано однаково і не пояснює затор на єдиному 25G-лінку.'
        },
        'c9k-hash-probe-fec': {
          label: 'Перевірити 25G RS-FEC та оптичну телеметрію DOM на `Tw1/0/1-8`',
          analysis:
            'Марна проба (+6 хв MTTR): оптика чиста (`0 CRC`); скидання — суто `Total output drops` від насичення `Tw1/0/1`.'
        }
      },
      stage3Hypotheses: {
        'c9k-hash-hyp-1': {
          label: 'L3-хешування `src-dst-ip` на обох рівнях EtherChannel ігнорує ефемерні L4 TCP-порти, спрямовуючи всі бекап-потоки між `10.40.10.50` і `10.40.90.20` на один лінк `Tw1/0/1` (`25G`) і поляризуючи `Po20`.',
          feedback: 'Підтверджено `show etherchannel load-balance` (`src-dst-ip`) та перевантаженням `Tw1/0/1` на `24.8 Gbps` за простою `Tw1/0/2..8`.'
        },
        'c9k-hash-hyp-2': {
          label: 'LACP перевів `Tw1/0/2..8` у suspended через різницю швидкості.',
          feedback: 'Спростовано: усі 8 портів перебувають у стані `(P)` і передають фоновий трафік.'
        },
        'c9k-hash-hyp-3': {
          label: 'Один TCP-потік розганяється вище 25 Gbps лише після ввімкнення `lacp rate fast`.',
          feedback: 'Спростовано: працюють 16 окремих TCP-сесій, а `lacp rate fast` не змінює апаратне хешування (окремий потік усе одно обмежений 1 лінком для збереження порядку пакетів).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-hash-act-safe': {
            label: 'Змінити глобальний метод на **`port-channel load-balance src-dst-mixed-ip-port`** на leaf-комутаторах (і чергувати алгоритм, напр., `src-dst-port` на ядрі `C9500-CORE-01`, щоб зняти міжрівневу поляризацію), перевірити через `test etherchannel load-balance` та переконатися в балансуванні `Tw1/0/1..8`.',
            feedback: 'Правильне рішення: додає L4-ентропію без порушення порядку пакетів усередині сесії й розкидає паралельні TCP-сесії по всіх 8x25G лінках.'
          },
          'c9k-hash-act-perpacket': {
            label: 'Увімкнути по-пакетний round-robin на `Po10`.',
            feedback: 'Деградація TCP: перевпорядкування пакетів одного TCP-потоку викликає масові повторні передачі й падіння швидкості.'
          },
          'c9k-hash-act-rebounce': {
            label: 'Примусово вимкнути `Tw1/0/1`, щоб трафік пішов на `Tw1/0/2`.',
            feedback: 'Марно: всі бекап-потоки знову зберуться на одному лінку з 7, залишаючи 25G стелю.'
          }
        },
        preconditions: [
          'Перевірте, чи проходять через `Po10` інкапсульовані GRE/MPLS потоки (`src-dst-mixed-ip-port` коректно поєднує L2+L3+L4).',
          'Вносьте зміну `port-channel load-balance` у спокійний мікро-інтервал (разове перехешування потоків).'
        ],
        riskWarning: 'Окрема TCP-сесія завжди лишається в межах одного фізичного лінка (25G), щоб уникнути розсинхронізації пакетів; для розподілу багатопотокових бекапів на 8 лінків потрібна L4-ентропія і різні алгоритми хешування на послідовних ярусах.'
      }
    },
    {
      title: 'Polaryzacja haszowania EtherChannel między warstwami wysycająca 1/8 portów podczas backupu',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 EtherChannel',
      stage1: {
        ticketSummary:
          'Nocna replikacja między macierzą DC (`10.40.10.50`) a DR (`10.40.90.20`) dławi się na `9.4 Gbps` ze stratami pakietów — mimo że wykresy SNMP dla wiązki `200G` (8x25G) pokazują średnio tylko `13%` obciążenia.',
        reportedTopology:
          '`C9500-DC-LEAF` ==[`Po10`: 8x25G]==> `C9500-CORE-01` ==[`Po20`: 8x25G]==> `C9500-DR-LEAF`. Równoległe strumienie TCP biegną między `10.40.10.50` a `10.40.90.20` na różnych portach efemerycznych.',
        initialConstraints:
          'Nie przeładowuj aktywnych grup `Po10` ani `Po20` w trakcie okna backupowego; usuń asymetrię bez zrywania ruchu.'
      },
      stage2Probes: {
        'c9k-hash-probe-counters': {
          label: 'Sprawdź obciążenie wyjściowe i odrzucenia na portach składowych oraz algorytm haszowania',
          analysis:
            'Kluczowy dowód: obie warstwy używają haszowania L3 **`src-dst-ip`**! Wszystkie 16 strumieni TCP współdzielą tę samą parę IP (`10.40.10.50 <-> 10.40.90.20`), więc `src-dst-ip` ignoruje porty L4 i pakuje cały ruch w jeden port `Tw1/0/1` (`24.8 Gbps`), a `C9500-CORE-01` ponownie polaryzuje ten ruch w `Po20`!'
        },
        'c9k-hash-probe-test': {
          label: 'Uruchom `test etherchannel load-balance` z symulacją portów TCP warstwy L4',
          analysis:
            'Potwierdzenie: wszystkie 8 łączy `(P)` są sprawne, a `src-dst-ip` kieruje każdy port TCP na to samo łącze.'
        },
        'c9k-hash-probe-mtu': {
          label: 'Sprawdź konfigurację Jumbo MTU na `Po10` i `Po20`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): MTU `9216` jest spójne i nie powoduje wysycenia jednego portu 25G.'
        },
        'c9k-hash-probe-fec': {
          label: 'Zweryfikuj RS-FEC 25G i diagnostykę optyczną DOM na `Tw1/0/1-8`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): optyka nie ma błędów CRC; straty to czyste `Total output drops` na przeciążonym `Tw1/0/1`.'
        }
      },
      stage3Hypotheses: {
        'c9k-hash-hyp-1': {
          label: 'Haszowanie L3 `src-dst-ip` na obu poziomach EtherChannel ignoruje porty L4 TCP, przypinając wszystkie sesje backupowe między `10.40.10.50` a `10.40.90.20` do jednego portu `Tw1/0/1` (`25G`) i polaryzując `Po20`.',
          feedback: 'Potwierdzone przez `show etherchannel load-balance` (`src-dst-ip`) oraz `24.8 Gbps` z odrzutami na `Tw1/0/1` przy niemal pustych `Tw1/0/2..8`.'
        },
        'c9k-hash-hyp-2': {
          label: 'LACP zawiesił łącza `Tw1/0/2..8` z powodu niezgodności prędkości.',
          feedback: 'Obalone: wszystkie 8 łączy jest w stanie `(P)` i przenosi ruch tła.'
        },
        'c9k-hash-hyp-3': {
          label: 'Pojedyncza sesja TCP przekracza 25 Gbps dopiero po włączeniu `lacp rate fast`.',
          feedback: 'Obalone: działa 16 równoległych sesji TCP, a `lacp rate fast` nie wpływa na rozkład pakietów w sprzęcie.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-hash-act-safe': {
            label: 'Zmień metodę globalną na **`port-channel load-balance src-dst-mixed-ip-port`** na przełącznikach leaf (oraz użyj innego algorytmu, np. `src-dst-port` na rdzeniu `C9500-CORE-01`, aby złamać polaryzację między warstwami), zweryfikuj `test etherchannel load-balance` i potwierdź wyrównanie ruchu na `Tw1/0/1..8`.',
            feedback: 'Poprawna naprawa: wprowadza entropię portów L4 bez zmiany kolejności pakietów w obrębie sesji i rozkłada 16 sesji TCP na wszystkie 8 portów 25G.'
          },
          'c9k-hash-act-perpacket': {
            label: 'Włącz rozkład per-pakiet round-robin na `Po10`.',
            feedback: 'Poważna degradacja TCP: pakiety poza kolejnością w ramach jednego strumienia wywołują lawinowe retransmisje TCP.'
          },
          'c9k-hash-act-rebounce': {
            label: 'Wyłącz `Tw1/0/1` na stałe, aby wymusić przejście ruchu na `Tw1/0/2`.',
            feedback: 'Nieskuteczne: cały ruch replikacji przełączy się znów na jeden wybrany port z 7.'
          }
        },
        preconditions: [
          'Sprawdź, czy przez `Po10` przechodzi ruch tunelowany GRE/MPLS (`src-dst-mixed-ip-port` bezpiecznie łączy pola L2+L3+L4).',
          'Wprowadź zmianę `port-channel load-balance` w momencie minimalnych skoków (jednorazowe przeliczenie przepływów).'
        ],
        riskWarning: 'Pojedyncza sesja TCP pozostaje ograniczona do przepustowości jednego portu (25G) dla zachowania kolejności pakietów; rozłożenie wielu równoległych strumieni wymaga entropii portów L4 oraz zróżnicowania algorytmów między kolejnymi warstwami EtherChannel.'
      }
    }
  );

  // 57. c9k-sim-mstp-region-digest-boundary
  reg(
    'c9k-sim-mstp-region-digest-boundary',
    {
      title: 'Розбіжність MD5-дайджесту регіону MSTP: випадкове розділення на межу CST',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300/9500 IOS-XE 17.12 MSTP',
      stage1: {
        ticketSummary:
          'Одразу після додавання нового `VLAN 340` до інстансу MST 2 на розподільному комутаторі `C9500-DIST-01` кілька будівель доступу на `VLAN 110` і `VLAN 220` втратили звʼязок зі шлюзом або перекинулися на неоптимальний резервний маршрут.',
        reportedTopology:
          'Розподільні `C9500-DIST-01` (Root для MST 1 і 2) + `C9500-DIST-02` із резервними транками до `C9300-ACC-05` (`MST Region: CORP-CAMPUS`, `Revision 12`, Instance 1 = VLAN 100-199, Instance 2 = VLAN 200-299).',
        initialConstraints:
          'Відновіть єдність MSTP-регіону між `DIST-01`, `DIST-02` і всіма `C9300` без тривалого L2-простою.'
      },
      stage2Probes: {
        'c9k-mst-probe-cfg': {
          label: 'Порівняти Name, Revision і Configuration Digest регіону MST на всіх сусідах',
          analysis:
            'Високосигнальний доказ: додавання `VLAN 340` в Instance 2 ЛИШЕ на `C9500-DIST-01` змінило його 16-байтовий MD5 **Configuration Digest** (`0x9A4F...` проти `0x4C11...`)! Попри однакові `Name` і `Revision`, MSTP вимагає збігу всіх трьох полів — тож `DIST-01` відокремився в чужий регіон!'
        },
        'c9k-mst-probe-int': {
          label: 'Перевірити ролі портів MST0 і MST2 (`Bound`) на `C9300-ACC-05` та `DIST-02`',
          analysis:
            'Підтвердження: прапор `Bound(RSTP)` прямо вказує, що `C9300-ACC-05` трактує `DIST-01` як зовнішню межу CST, зводячи трафік на MST0 (CIST) замість окремих дерев Instance 1/2.'
        },
        'c9k-mst-probe-vtp': {
          label: 'Перевірити домен та режим роботи VTP',
          analysis:
            'Марна проба (+6 хв MTTR): режим VTP Transparent не поширює конфігурацію MST автоматично.'
        },
        'c9k-mst-probe-udld': {
          label: 'Перевірити стан UDLD на транках `Po1`',
          analysis:
            'Марна проба (+7 хв MTTR): оптичні лінки справні; збій суто через незбіг MD5-дайджесту MST.'
        }
      },
      stage3Hypotheses: {
        'c9k-mst-hyp-1': {
          label: 'Зміна `instance 2 vlan 340` лише на `C9500-DIST-01` оновила його MST Configuration Digest, розірвавши регіон із `DIST-02` і `C9300` та утворивши випадкову межу CST/MST (`Bound`).',
          feedback: 'Підтверджено `show spanning-tree mst configuration digest` (`0x9A4F...` проти `0x4C11...`) та мітками `Bound(RSTP)`.'
        },
        'c9k-mst-hyp-2': {
          label: 'Відсутність SVI для `VLAN 340` на `C9300-ACC-05` зупинила MST Instance 2.',
          feedback: 'Спростовано: L2-комутаторам не потрібні SVI для роботи MST-інстансів.'
        },
        'c9k-mst-hyp-3': {
          label: 'Лічильник `max-hops` (20) вичерпався між `DIST-01` та `ACC-05`.',
          feedback: 'Спростовано: топологія має 1–2 кроки, а `Bound` однозначно означає межу регіонів MST.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-mst-act-safe': {
            label: 'Негайно повернути паритет, відкотивши `no instance 2 vlan 340` на `C9500-DIST-01` (або атомарно накотити однаковий `instance 2 vlan 200-299,340` через Ansible/Netmiko одночасно на ВСІ комутатори регіону — `DIST-01`, `DIST-02` і всі `C9300`), перевіривши ідентичність `Configuration Digest` і зникнення `Bound`.',
            feedback: 'Правильне рішення: одразу обʼєднує MD5-дайджест регіону MSTP і відновлює нативну збіжність Instance 1 і 2.'
          },
          'c9k-mst-act-mode-pvst': {
            label: 'Перевести `C9500-DIST-01` у `spanning-tree mode rapid-pvst` наживо, поки решта в MSTP.',
            feedback: 'Шкідливо: створює постійну межу симуляції PVST-MST і руйнує інженерію трафіку за інстансами.'
          },
          'c9k-mst-act-rev': {
            label: 'Підняти `revision 13` лише на `C9500-DIST-01`, не чіпаючи `DIST-02` і `C9300`.',
            feedback: 'Поглиблює розсинхрон: `revision` також має бути ідентичним на кожному комутаторі регіону!'
          }
        },
        preconditions: [
          'Збережіть вивід `show spanning-tree mst configuration` з усіх комутаторів перед редагуванням.',
          'Розгортайте зміни таблиці VLAN-to-instance одночасно на всіх учасниках регіону (або наперед мапуйте суцільні діапазони VLAN).'
        ],
        riskWarning: 'Зміни в `spanning-tree mst configuration` застосовуються при виході з підрежиму (`exit`), і будь-яка розбіжність Name, Revision або MD5-дайджесту на одному комутаторі викидає його в окремий регіон із переходом на CST Instance 0.'
      }
    },
    {
      title: 'Rozbieżność skrótu MD5 regionu MSTP dzieląca kampus na przypadkową granicę CST',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300/9500 IOS-XE 17.12 MSTP',
      stage1: {
        ticketSummary:
          'Natychmiast po dodaniu nowego `VLAN 340` do instancji MST 2 na przełączniku `C9500-DIST-01` kilka budynków na `VLAN 110` i `VLAN 220` straciło dostęp do bramy domyślnej lub przełączyło ruch na nieoptymalną ścieżkę zapasową.',
        reportedTopology:
          'Dystrybucja `C9500-DIST-01` (Root dla MST 1 i 2) + `C9500-DIST-02` połączone trunkami z `C9300-ACC-05` (`MST Region: CORP-CAMPUS`, `Revision 12`, Instance 1 = VLAN 100-199, Instance 2 = VLAN 200-299).',
        initialConstraints:
          'Przywróć spójność regionu MSTP między `DIST-01`, `DIST-02` i przełącznikami `C9300` bez długotrwałej rekonwergencji L2.'
      },
      stage2Probes: {
        'c9k-mst-probe-cfg': {
          label: 'Porównaj Name, Revision oraz Configuration Digest regionu MST na sąsiednich przełącznikach',
          analysis:
            'Kluczowy dowód: dopisanie `VLAN 340` w Instance 2 TYLKO na `C9500-DIST-01` zmieniło jego 16-bajtowy skrót MD5 **Configuration Digest** (`0x9A4F...` wobec `0x4C11...`)! Mimo identycznych `Name` i `Revision` MSTP wymaga zgodności wszystkich trzech pól, więc `DIST-01` odłączył się do osobnego regionu!'
        },
        'c9k-mst-probe-int': {
          label: 'Sprawdź role interfejsów MST0 i MST2 (`Bound`) na `C9300-ACC-05` oraz `DIST-02`',
          analysis:
            'Potwierdzenie: flaga `Bound(RSTP)` wskazuje, że `C9300-ACC-05` widzi `DIST-01` jako granicę obcego regionu CST i spłaszcza ruch na MST0 (CIST).'
        },
        'c9k-mst-probe-vtp': {
          label: 'Sprawdź domenę i tryb pracy VTP',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): tryb VTP Transparent nie synchronizuje automatycznie tabel MST.'
        },
        'c9k-mst-probe-udld': {
          label: 'Sprawdź stan UDLD na łączach trunk `Po1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): łącza optyczne są zdrowe; przyczyną jest niezgodność skrótu MD5 w MST.'
        }
      },
      stage3Hypotheses: {
        'c9k-mst-hyp-1': {
          label: 'Zmiana `instance 2 vlan 340` wyłącznie na `C9500-DIST-01` zmieniła jego MST Configuration Digest, rozbijając spójność z `DIST-02` i `C9300` i tworząc przypadkową granicę CST/MST (`Bound`).',
          feedback: 'Potwierdzone przez `show spanning-tree mst configuration digest` (`0x9A4F...` vs `0x4C11...`) oraz flagi `Bound(RSTP)`.'
        },
        'c9k-mst-hyp-2': {
          label: 'Brak SVI dla `VLAN 340` na `C9300-ACC-05` zatrzymał instancję MST 2.',
          feedback: 'Obalone: przełączniki L2 nie potrzebują interfejsów SVI do obsługi instancji MST.'
        },
        'c9k-mst-hyp-3': {
          label: 'Wartość `max-hops` (20) wygasła między `DIST-01` a `ACC-05`.',
          feedback: 'Obalone: sieć ma 1–2 skoki, a stan `Bound` oznacza niezgodność granic regionu MST.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-mst-act-safe': {
            label: 'Przywróć natychmiast zgodność cofając `no instance 2 vlan 340` na `C9500-DIST-01` (albo wdróż identyczną konfigurację `instance 2 vlan 200-299,340` atomowo przez Ansible/Netmiko na WSZYSTKICH przełącznikach regionu naraz — `DIST-01`, `DIST-02` i `C9300`), weryfikując zgodny `Configuration Digest` i brak flag `Bound`.',
            feedback: 'Poprawna naprawa: ujednolica skrót MD5 regionu MSTP na wszystkich węzłach i przywraca czystą topologię dla Instance 1 i 2.'
          },
          'c9k-mst-act-mode-pvst': {
            label: 'Przełącz `C9500-DIST-01` w `spanning-tree mode rapid-pvst`, zostawiając resztę w MSTP.',
            feedback: 'Zakłócające: tworzy granicę symulacji PVST-MST oraz psuje separację ścieżek per instancja.'
          },
          'c9k-mst-act-rev': {
            label: 'Podnieś `revision 13` wyłącznie na `C9500-DIST-01` bez zmiany `DIST-02` i `C9300`.',
            feedback: 'Pogłębia rozbieżność: numer `revision` również musi być identyczny w całym regionie MST.'
          }
        },
        preconditions: [
          'Zabezpiecz wynik `show spanning-tree mst configuration` na wszystkich przełącznikach przed zmianami.',
          'Wdrażaj zmiany mapowań VLAN-to-instance jednocześnie na wszystkich przełącznikach regionu (lub rezerwuj ciągłe bloki VLAN na etapie projektu).'
        ],
        riskWarning: 'Konfiguracja `spanning-tree mst configuration` wchodzi w życie w chwili wyjścia (`exit`), a najmniejsza różnica w Name, Revision lub skrócie MD5 na jednym przełączniku wypycha go poza region do CST Instance 0.'
      }
    }
  );

  // 58. c9k-sim-unidirectional-fiber-udld
  reg(
    'c9k-sim-unidirectional-fiber-udld',
    {
      title: 'Односпрямоване волокно розкриває Blocking-порт у L2-петлю без Loop Guard і UDLD Aggressive',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 STP / UDLD',
      stage1: {
        ticketSummary:
          'Комутатор доступу `C9300-BLDG-B` раптово спричинив шторм у `VLAN 210`: CPU злетів до `98%`, сипляться `%SW_MATM-4-MACFLAP_NOTIF`, будівля втратила мережу — хоча обидва оптичні аплінки (`Te1/1/1` на `DIST-1` і `Te1/1/2` на `DIST-2`) залишаються `up/up`.',
        reportedTopology:
          '`C9300-BLDG-B` підключено двома 10G лінками через оптичний мукс/повторювач CWDM (`Te1/1/1` Root Forwarding до `DIST-1`, `Te1/1/2` у нормі Alternate Blocking до `DIST-2`).',
        initialConstraints:
          'Негайно розірвіть L2-петлю без відключення здорового основного маршруту `Te1/1/1` до `DIST-1`.'
      },
      stage2Probes: {
        'c9k-uni-probe-stp-udld': {
          label: 'Перевірити роль STP, лічильники BPDU та стан UDLD на `Te1/1/2`',
          analysis:
            'Високосигнальний доказ: `Te1/1/2` перестав отримувати BPDU від `DIST-2` (`received 0`), але залишився `up/up` через односпрямовану оптичну несправність! Оскільки не ввімкнено ні **`spanning-tree loopguard`**, ні **`udld aggressive`** (`UDLD Normal` не вимикає тиху втрату Rx крізь мукс!), `Te1/1/2` дочекався `MaxAge (20s)` і перейшов із **Blocking у Designated Forwarding**, замкнувши L2-петлю!'
        },
        'c9k-uni-probe-dom': {
          label: 'Перевірити оптичні рівні Rx/Tx і лічильники кадрів/CRC на `Te1/1/2`',
          analysis:
            'Підтвердження: локальний носій CWDM тримає лінк Up (`-20.8 dBm`) за повної втрати вхідних пакетів (0 BPDU, високі Rx CRC), тоді як Tx `C9300` безперешкодно викидає `2.9 Gbps` шторму в бік `DIST-2`.'
        },
        'c9k-uni-probe-acl': {
          label: 'Перевірити ACL та QoS-дропи на `VLAN 210`',
          analysis:
            'Марна проба (+7 хв MTTR): політики безпеки й QoS не генерують широкомовний шторм; проблема в переході Blocking-аплінка у Forwarding.'
        },
        'c9k-uni-probe-arp': {
          label: 'Перевірити таблицю ARP і привʼязки DHCP Snooping',
          analysis:
            'Марна проба (+6 хв MTTR): втрата DHCP — наслідок активної L2-петлі на `Te1/1/2`.'
        }
      },
      stage3Hypotheses: {
        'c9k-uni-hyp-1': {
          label: 'Односпрямований збій Rx тримав `Te1/1/2` у стані `up/up`, блокуючи прийом BPDU від `DIST-2`; без `udld aggressive` або `spanning-tree loopguard` порт після `MaxAge` став `Designated Forwarding` і замкнув петлю.',
          feedback: 'Підтверджено `show spanning-tree interface Te1/1/2 detail` (`designated forwarding`, `BPDU received 0`) та `show udld` (`Normal`, `Unknown`, `Loopguard Disabled`).'
        },
        'c9k-uni-hyp-2': {
          label: 'Користувач створив петлю на абонентському порту без `bpduguard`.',
          feedback: 'Спростовано: саме резервний аплінк `Te1/1/2` показує `BPDU received 0` і ганяє `2.9 Gbps` петлі.'
        },
        'c9k-uni-hyp-3': {
          label: 'UDLD Normal не спрацював лише тому, що `Te1/1/2` — це 10G, а не 1G порт.',
          feedback: 'Спростовано: UDLD підтримує 10G порти, але крізь оптичні мукси/односторонню деградацію потрібен саме `udld aggressive` (і `Loop Guard`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-uni-act-safe': {
            label: 'Негайно виконати `shutdown` на односпрямованому `Te1/1/2` для розриву петлі, відремонтувати/очистити оптичний приймальний тракт `DIST-2 -> C9300`, увімкнути глобальний `spanning-tree loopguard default` ТА `udld aggressive` на оптичних аплінках (+ `errdisable recovery cause udld`), і лише потім підняти `Te1/1/2`.',
            feedback: 'Правильне рішення: миттєво гасить шторм через резервний лінк, усуває фізичний дефект оптики і ставить подвійний захист L1 (`UDLD Aggressive`) + L2 (`Loop Guard`).'
          },
          'c9k-uni-act-rootguard': {
            label: 'Налаштувати `spanning-tree guard root` на `Te1/1/2` і залишити порт увімкненим.',
            feedback: 'Хибний захист: Root Guard зупиняє кращі BPDU, тоді як тут **BPDU взагалі відсутні** — від зникнення BPDU захищає виключно **Loop Guard**!'
          },
          'c9k-uni-act-shut-primary': {
            label: 'Вимкнути здоровий Root-порт `Te1/1/1` і перевести трафік на `Te1/1/2`.',
            feedback: 'Повний блекаут: `Te1/1/2` не має працездатного прийому Rx від `DIST-2`!'
          }
        },
        preconditions: [
          'Переконайтеся, що `Te1/1/1` до `DIST-1` чистий (`0 CRC`, нормальний Rx), перш ніж гасити `Te1/1/2`.',
          'Перевірте, що абонентські порти мають `spanning-tree portfast default`, аби глобальний `loopguard default` діяв лише на транки/магістралі.'
        ],
        riskWarning: 'Режим UDLD Normal не вимикає тихий односпрямований розрив (`Unknown`) крізь оптичні мукси чи репітери! Завжди поєднуйте `udld aggressive` на оптиці з `spanning-tree loopguard default`.'
      }
    },
    {
      title: 'Jednokierunkowy światłowód otwierający port Blocking w pętlę L2 bez Loop Guard i UDLD Aggressive',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 STP / UDLD',
      stage1: {
        ticketSummary:
          'Przełącznik dostępowy `C9300-BLDG-B` wywołał gwałtowną burzę L2 w `VLAN 210`: CPU skoczyło do `98%`, sypią się alerty `%SW_MATM-4-MACFLAP_NOTIF`, budynek stracił sieć — choć oba uplinki (`Te1/1/1` do `DIST-1` i `Te1/1/2` do `DIST-2`) pozostają `up/up`.',
        reportedTopology:
          '`C9300-BLDG-B` spięty dwoma łączami 10G przez optyczny transponder/mux CWDM (`Te1/1/1` Root Forwarding do `DIST-1`, `Te1/1/2` normalnie Alternate Blocking do `DIST-2`).',
        initialConstraints:
          'Natychmiast przerwij pętlę L2 bez wyłączania zdrowego łącza podstawowego `Te1/1/1` do `DIST-1`.'
      },
      stage2Probes: {
        'c9k-uni-probe-stp-udld': {
          label: 'Sprawdź rolę STP, liczniki BPDU oraz stan UDLD na porcie `Te1/1/2`',
          analysis:
            'Kluczowy dowód: `Te1/1/2` przestał odbierać BPDU z `DIST-2` (`received 0`), zachowując stan `up/up` przez jednokierunkową usterkę optyki! Ponieważ nie włączono ani **`spanning-tree loopguard`**, ani **`udld aggressive`** (`UDLD Normal` nie odcina cichej utraty Rx przez mux!), `Te1/1/2` po `MaxAge (20s)` przeszedł z **Blocking w Designated Forwarding**, zamykając pętlę L2!'
        },
        'c9k-uni-probe-dom': {
          label: 'Zweryfikuj poziomy optyczne Rx/Tx i błędy CRC na `Te1/1/2`',
          analysis:
            'Potwierdzenie: nośna z muxa CWDM utrzymuje link `up` (`-20.8 dBm`) przy zerowym odbiorze ramek (0 BPDU, wysokie błędy CRC Rx), podczas gdy sprawny nadajnik Tx wysyła `2.9 Gbps` zapętlonego ruchu w stronę `DIST-2`.'
        },
        'c9k-uni-probe-acl': {
          label: 'Sprawdź listy ACL i statystyki QoS w `VLAN 210`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): reguły ACL i QoS nie powodują burzy rozgłoszeniowej; źródłem jest przejście portu Blocking w Forwarding.'
        },
        'c9k-uni-probe-arp': {
          label: 'Sprawdź tablicę ARP i wpisy DHCP Snooping',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): błędy DHCP to skutek trwającej pętli L2 na `Te1/1/2`.'
        }
      },
      stage3Hypotheses: {
        'c9k-uni-hyp-1': {
          label: 'Jednokierunkowa awaria toru Rx utrzymała `Te1/1/2` w stanie `up/up`, blokując odbiór BPDU od `DIST-2`; bez `udld aggressive` i `spanning-tree loopguard` port po `MaxAge` wszedł w `Designated Forwarding` i zamknął pętlę.',
          feedback: 'Potwierdzone przez `show spanning-tree interface Te1/1/2 detail` (`designated forwarding`, `BPDU received 0`) i `show udld` (`Normal`, `Unknown`, `Loopguard Disabled`).'
        },
        'c9k-uni-hyp-2': {
          label: 'Użytkownik spiął pętlę na porcie dostępowym bez `bpduguard`.',
          feedback: 'Obalone: to zapasowy uplink `Te1/1/2` ma `BPDU received 0` i wypuszcza `2.9 Gbps` zapętlonych ramek.'
        },
        'c9k-uni-hyp-3': {
          label: 'UDLD Normal nie zadziałał tylko dlatego, że `Te1/1/2` to interfejs 10G zamiast 1G.',
          feedback: 'Obalone: UDLD obsługuje 10G, ale przy jednokierunkowej usterce przez mux optyczny potrzebny jest tryb `udld aggressive` (oraz `Loop Guard`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-uni-act-safe': {
            label: 'Natychmiast wykonaj `shutdown` na jednokierunkowym `Te1/1/2`, aby rozciąć pętlę L2, napraw/wyczyść tor optyczny Rx `DIST-2 -> C9300`, włącz globalnie `spanning-tree loopguard default` ORAZ `udld aggressive` na łączach światłowodowych (+ `errdisable recovery cause udld`), a następnie przywróć `Te1/1/2`.',
            feedback: 'Poprawna naprawa: natychmiast zatrzymuje burzę na łączu zapasowym, leczy fizyczny tor Rx i wdraża obronę warstwy L1 (`UDLD Aggressive`) + L2 (`Loop Guard`).'
          },
          'c9k-uni-act-rootguard': {
            label: 'Włącz `spanning-tree guard root` na `Te1/1/2` i zostaw port podniesiony.',
            feedback: 'Niewłaściwe zabezpieczenie: Root Guard blokuje lepsze BPDU, a tutaj **BPDU nie docierają wcale** — przed zanikiem BPDU chroni **Loop Guard**!'
          },
          'c9k-uni-act-shut-primary': {
            label: 'Wyłącz zdrowy port Root `Te1/1/1` i skieruj ruch na `Te1/1/2`.',
            feedback: 'Całkowita awaria: `Te1/1/2` nie ma działającego odbioru Rx z `DIST-2`!'
          }
        },
        preconditions: [
          'Potwierdź, że główny link `Te1/1/1` do `DIST-1` działa bez błędów CRC przed wyłączeniem `Te1/1/2`.',
          'Upewnij się, że porty użytkowników mają `spanning-tree portfast default`, aby globalny `loopguard default` nie blokował portów krawędziowych.'
        ],
        riskWarning: 'UDLD Normal nie odcina cichej awarii jednokierunkowej (`Unknown`) przez transpondery lub muxy optyczne! Zawsze paruj `udld aggressive` na łączach światłowodowych z globalnym `spanning-tree loopguard default`.'
      }
    }
  );

  // 59. c9k-sim-pvlan-isolated-gateway-leak
  reg(
    'c9k-sim-pvlan-isolated-gateway-leak',
    {
      title: 'Private VLAN Isolated/Community без привʼязки до SVI та Promiscuous-транка',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 Private VLAN',
      stage1: {
        ticketSummary:
          'Після перенесення нових серверів DMZ (`172.16.50.11-.14`) у Private VLAN Isolated `501` та Community `502` на `C9300-DMZ-01` жоден сервер не пінгує шлюз SVI `172.16.50.1` (`Vlan500`) чи периметровий фаєрвол на `Gi1/0/48` — тоді як сусідній звичайний порт у `Vlan500` працює.',
        reportedTopology:
          '`C9300-DMZ-01` (VTP Transparent): Primary VLAN `500` (`interface Vlan500` `172.16.50.1/24`), Isolated `501` (`Gi1/0/1-4`), Community `502` (`Gi1/0/5-8`), аплінк до фаєрволу на `Gi1/0/48`.',
        initialConstraints:
          'Збережіть жорстку L2-ізоляцію між серверами Isolated VLAN `501` (жодного обміну між собою чи з VLAN `502` на L2), відновивши доступ до шлюзу та фаєрволу.'
      },
      stage2Probes: {
        'c9k-pvlan-probe-map': {
          label: 'Перевірити привʼязки Private VLAN, мапінг SVI `Vlan500` і режим аплінка `Gi1/0/48`',
          analysis:
            'Високосигнальний доказ: бракує двох привʼязок PVLAN! (1) На `interface Vlan500` відсутнє `private-vlan mapping 501,502`, тож SVI не приймає ARP/трафік вторинних VLAN; (2) `Gi1/0/48` налаштований як звичайний `trunk` замість `private-vlan promiscuous` / `trunk promiscuous` із мапінгом `500 -> 501,502`!'
        },
        'c9k-pvlan-probe-host': {
          label: 'Перевірити PVLAN-асоціацію серверних портів і таблицю ARP на `Vlan500`',
          analysis:
            'Підтвердження: серверний порт `Gi1/0/1` налаштований вірно (`host-association 500 501`), тож проблема суто в SVI `Vlan500` та promiscuous-аплінку `Gi1/0/48`.'
        },
        'c9k-pvlan-probe-dai': {
          label: 'Перевірити статус DHCP Snooping та Dynamic ARP Inspection',
          analysis:
            'Марна проба (+6 хв MTTR): DAI вимкнений на VLAN 500–502; ARP не проходить через відсутній `private-vlan mapping`.'
        },
        'c9k-pvlan-probe-vtp': {
          label: 'Перевірити режим VTP Transparent',
          analysis:
            'Марна проба (+7 хв MTTR): комутатор уже в VTP Transparent, а первинний і вторинні VLAN створені.'
        }
      },
      stage3Hypotheses: {
        'c9k-pvlan-hyp-1': {
          label: 'На `interface Vlan500` відсутній `private-vlan mapping 501,502`, а аплінк до фаєрволу `Gi1/0/48` не має promiscuous PVLAN-мапінгу — через це вторинні VLAN `501`/`502` ізольовані від шлюзу `172.16.50.1` і фаєрволу.',
          feedback: 'Підтверджено `show running-config interface Vlan500`, `show interfaces Gi1/0/48 switchport` та `show vlan private-vlan`.'
        },
        'c9k-pvlan-hyp-2': {
          label: 'Isolated VLAN `501` потребує власного окремого SVI `interface Vlan501`.',
          feedback: 'Спростовано: вторинні PVLAN ніколи не мають власних SVI — L3-маршрутизація відбувається виключно на Primary SVI (`Vlan500`).'
        },
        'c9k-pvlan-hyp-3': {
          label: 'Необхідно перемкнути VTP із Transparent у VTP Server.',
          feedback: 'Спростовано: IOS-XE Private VLAN вимагають режиму VTP Transparent (або Off / VTP v3), а не VTP v1/v2 Server.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-pvlan-act-safe': {
            label: 'Додати `private-vlan mapping 501-502` під `interface Vlan500`, а `Gi1/0/48` перевести в `switchport mode private-vlan promiscuous` + `mapping 500 501-502` (або `private-vlan trunk promiscuous` + `mapping trunk 500 501-502`, якщо є інші теговані VLAN), залишаючи хости ізольованими.',
            feedback: 'Правильне рішення: зʼєднує вторинні VLAN із Primary SVI та promiscuous-портом фаєрволу при збереженні повної L2-ізоляції серверів `501`.'
          },
          'c9k-pvlan-act-regular-vlan': {
            label: 'Прибрати `private-vlan` з усіх серверних портів і перевести їх у звичайний `access vlan 500`.',
            feedback: 'Порушення безпеки: знімає L2-ізоляцію між серверами орендарів DMZ.'
          },
          'c9k-pvlan-act-local-proxy': {
            label: 'Увімкнути `ip local-proxy-arp` на `interface Vlan500` без `private-vlan mapping`.',
            feedback: 'Не працює: без `private-vlan mapping` SVI навіть не бачить ARP-запитів із вторинних VLAN `501`/`502`.'
          }
        },
        preconditions: [
          'Уточніть, чи передає `Gi1/0/48` лише Primary VLAN `500` (`private-vlan promiscuous`), чи ще й інші теговані VLAN (`private-vlan trunk promiscuous`).',
          'Перевірте налаштування тегування на інтерфейсі фаєрволу.'
        ],
        riskWarning: 'Ніколи не залишайте звичайний `switchport mode trunk` замість `private-vlan trunk promiscuous` у напрямку до маршрутизатора/фаєрволу, і не вмикайте `ip local-proxy-arp`, якщо L3-трафік між ізольованими хостами заборонений політикою безпеки.'
      }
    },
    {
      title: 'Hosty Private VLAN Isolated/Community odcięte od bramy przez brak mapowania SVI i trunk promiscuous',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 Private VLAN',
      stage1: {
        ticketSummary:
          'Po podłączeniu nowych serwerów DMZ (`172.16.50.11-.14`) do Private VLAN Isolated `501` i Community `502` na `C9300-DMZ-01` żaden serwer nie pinguje bramy SVI `172.16.50.1` (`Vlan500`) ani firewalla na `Gi1/0/48` — podczas gdy zwykły port testowy w `Vlan500` działa.',
        reportedTopology:
          '`C9300-DMZ-01` (VTP Transparent): Primary VLAN `500` (`interface Vlan500` `172.16.50.1/24`), Isolated `501` (`Gi1/0/1-4`), Community `502` (`Gi1/0/5-8`), uplink do firewalla na `Gi1/0/48`.',
        initialConstraints:
          'Zachowaj pełną izolację L2 pomiędzy serwerami w Isolated VLAN `501` (oraz od VLAN `502`), przywracając komunikację z bramą i firewallem.'
      },
      stage2Probes: {
        'c9k-pvlan-probe-map': {
          label: 'Sprawdź powiązania Private VLAN, mapowanie na SVI `Vlan500` oraz tryb uplinku `Gi1/0/48`',
          analysis:
            'Kluczowy dowód: brakuje dwóch mapowań PVLAN! (1) `interface Vlan500` nie ma `private-vlan mapping 501,502`, więc SVI odrzuca ARP z wtórnych VLAN; (2) `Gi1/0/48` pracuje jako zwykły `trunk` zamiast `private-vlan promiscuous` / `trunk promiscuous` z mapowaniem `500 -> 501,502`!'
        },
        'c9k-pvlan-probe-host': {
          label: 'Zweryfikuj powiązania PVLAN na portach hostów i tablicę ARP na `Vlan500`',
          analysis:
            'Potwierdzenie: port serwera `Gi1/0/1` ma poprawne `host-association 500 501`, co potwierdza brak mapowania na SVI `Vlan500` i porcie promiscuous `Gi1/0/48`.'
        },
        'c9k-pvlan-probe-dai': {
          label: 'Sprawdź status DHCP Snooping i Dynamic ARP Inspection',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): DAI jest wyłączone dla VLAN 500–502; ARP nie dociera z powodu braku `private-vlan mapping`.'
        },
        'c9k-pvlan-probe-vtp': {
          label: 'Zweryfikuj tryb VTP Transparent',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): przełącznik już działa w wymaganym trybie VTP Transparent.'
        }
      },
      stage3Hypotheses: {
        'c9k-pvlan-hyp-1': {
          label: '`interface Vlan500` nie posiada `private-vlan mapping 501,502`, a uplink firewalla `Gi1/0/48` nie ma mapowania promiscuous PVLAN, odcinając wtórne VLAN `501`/`502` od bramy `172.16.50.1` i firewalla.',
          feedback: 'Potwierdzone przez `show running-config interface Vlan500`, `show interfaces Gi1/0/48 switchport` oraz `show vlan private-vlan`.'
        },
        'c9k-pvlan-hyp-2': {
          label: 'Isolated VLAN `501` wymaga osobnego interfejsu SVI `interface Vlan501`.',
          feedback: 'Obalone architekturą PVLAN: wtórne VLAN nigdy nie mają własnych SVI — routing L3 realizuje wyłącznie Primary SVI (`Vlan500`).'
        },
        'c9k-pvlan-hyp-3': {
          label: 'Należy przełączyć VTP z Transparent na VTP Server.',
          feedback: 'Obalone: Private VLAN w IOS-XE wymaga trybu VTP Transparent (lub Off / VTP v3), nigdy VTP v1/v2 Server.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-pvlan-act-safe': {
            label: 'Dodaj `private-vlan mapping 501-502` na `interface Vlan500` oraz przełącz `Gi1/0/48` w `switchport mode private-vlan promiscuous` + `mapping 500 501-502` (lub `private-vlan trunk promiscuous` + `mapping trunk 500 501-502`, jeśli przenosi inne tagowane VLAN), zachowując izolację portów hostowych.',
            feedback: 'Poprawna naprawa: podpina oba wtórne VLAN do SVI oraz portu promiscuous firewalla przy pełnej izolacji L2 hostów `501`.'
          },
          'c9k-pvlan-act-regular-vlan': {
            label: 'Usuń konfigurację `private-vlan` z portów serwerów i ustaw zwykły `access vlan 500`.',
            feedback: 'Naruszenie bezpieczeństwa: całkowicie likwiduje izolację L2 pomiędzy hostami w DMZ.'
          },
          'c9k-pvlan-act-local-proxy': {
            label: 'Włącz `ip local-proxy-arp` na `interface Vlan500` bez dodawania `private-vlan mapping`.',
            feedback: 'Nieskuteczne: bez `private-vlan mapping` SVI nie odbiera zapytań ARP z wtórnych VLAN `501`/`502`.'
          }
        },
        preconditions: [
          'Potwierdź, czy `Gi1/0/48` obsługuje wyłącznie Primary VLAN `500` (`private-vlan promiscuous`), czy także inne tagowane VLAN (`private-vlan trunk promiscuous`).',
          'Zweryfikuj oczekiwane tagowanie po stronie interfejsu firewalla.'
        ],
        riskWarning: 'Nigdy nie używaj zwykłego `switchport mode trunk` zamiast `private-vlan trunk promiscuous` na porcie do routera/firewalla i nie włączaj `ip local-proxy-arp`, jeśli polityka zabrania ruchu L3 między odizolowanymi serwerami.'
      }
    }
  );

  // 60. c9k-sim-dai-static-plc-errdisable
  reg(
    'c9k-sim-dai-static-plc-errdisable',
    {
      title: 'DAI + DHCP Snooping блокують статичні промислові ПЛК та переводять порти в `err-disable`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 L2 Security',
      stage1: {
        ticketSummary:
          'Після впровадження профілю L2-безпеки у виробничому `VLAN 30` на `C9300-OT-01` 12 промислових ПЛК зі статичними IP (`10.30.30.101-.112`) миттєво втратили звʼязок зі SCADA, а 4 порти ПЛК перейшли в стан `err-disabled`.',
        reportedTopology:
          '`C9300-OT-01` (`VLAN 30`: `10.30.30.0/24`) з інженерними ноутбуками на DHCP (`Gi1/0/1-12`) та 12 статичними ПЛК (`Gi1/0/13-24`), аплінк `Po1` (`trust`).',
        initialConstraints:
          'Залиште DAI і DHCP Snooping увімкненими у `VLAN 30` згідно з вимогами OT-аудиту — НЕ вимикайте DAI глобально.'
      },
      stage2Probes: {
        'c9k-dai-probe-stats': {
          label: 'Перевірити статистику DAI, причини `err-disabled` і базу привʼязок DHCP Snooping',
          analysis:
            'Високосигнальний доказ: подвійне блокування статичних ПЛК! (1) Статичні ПЛК не беруть DHCP, тож відсутні в таблиці DHCP Snooping — DAI відкидає всі `1,890` ARP ПЛК (`DHCP Drops`) через брак статичного `arp access-list`; (2) сплески ARP під час старту ПЛК перевищили типовий ліміт `15 pps`, поклавши `Gi1/0/13-16` у `err-disabled (arp-inspection)`!'
        },
        'c9k-dai-probe-cfg': {
          label: 'Перевірити довіру DAI, фільтри ACL і параметри `errdisable recovery`',
          analysis:
            'Підтвердження: `ACL Filter: (None)`, ліміт `15 pps` та вимкнене авто-відновлення `arp-inspection`.'
        },
        'c9k-dai-probe-portsec': {
          label: 'Перевірити лічильники Port-Security на `Gi1/0/13-24`',
          analysis:
            'Марна проба (+6 хв MTTR): порушень Port-Security немає; причина блокування — саме `arp-inspection`.'
        },
        'c9k-dai-probe-vlan': {
          label: 'Перевірити IP-адресу SVI `Vlan30` і стан аплінка `Po1`',
          analysis:
            'Марна проба (+7 хв MTTR): SVI й аплінк працюють справно; DHCP-ноутбуки на `Gi1/0/1-12` не постраждали.'
        }
      },
      stage3Hypotheses: {
        'c9k-dai-hyp-1': {
          label: 'DAI у `VLAN 30` перевіряє недовірені порти суто за базою DHCP Snooping; статичні ПЛК без оренди DHCP блокуються та перевищують ліміт `15 pps` при завантаженні (`err-disabled`).',
          feedback: 'Підтверджено `show ip arp inspection statistics` (`1890 DHCP Drops`, `0 ACL Drops`) і `show interfaces status err-disabled` (`arp-inspection`).'
        },
        'c9k-dai-hyp-2': {
          label: 'Аплінк `Po1` залишився `untrusted` для DHCP Snooping.',
          feedback: 'Спростовано: `Po1` довірений і DHCP-клієнти на інших портах працюють штатно.'
        },
        'c9k-dai-hyp-3': {
          label: 'ПЛК мають дубльовані IP-адреси, заблоковані протоколом STP.',
          feedback: 'Спростовано: STP не перевіряє IP/ARP, а логи `%SW_DAI` фіксують саме відсутні привʼязки DHCP і перевищення `15 pps`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-dai-act-safe': {
            label: 'Створити `arp access-list ACL_OT_STATIC_PLCS` із точними парами `(IP + MAC)` кожного ПЛК, привʼязати через `ip arp inspection filter ACL_OT_STATIC_PLCS vlan 30` (БЕЗ ключового слова `static`!), підняти `ip arp inspection limit rate 40 burst interval 2` на `Gi1/0/13-24`, увімкнути `errdisable recovery cause arp-inspection` та перезапустити `Gi1/0/13-16`.',
            feedback: 'Правильне рішення: зберігає повноцінний DAI-захист від ARP-спуфінгу для всього `VLAN 30`, точно дозволяє статичні ПЛК і запобігає блокуванню при сплесках.'
          },
          'c9k-dai-act-disable': {
            label: 'Виконати `no ip arp inspection vlan 30` на всьому OT-сегменті.',
            feedback: 'Порушення комплаєнсу: знімає захист від ARP-спуфінгу також з інженерних портів доступу.'
          },
          'c9k-dai-act-trust-all': {
            label: 'Ввести `ip arp inspection trust` та `ip arp inspection limit none` на всіх портах `Gi1/0/1-24`.',
            feedback: 'Зводить DAI нанівець і відкриває CPU CoPP до ARP-флуду з абонентських портів.'
          }
        },
        preconditions: [
          'Звірте точні MAC та статичні IP усіх 12 ПЛК за OT-реєстром перед записом `arp access-list`.',
          'Застосовуйте `ip arp inspection filter ... vlan 30` БЕЗ `static`, аби DHCP-ноутбуки на `Gi1/0/1-12` далі перевірялися таблицею DHCP Snooping!'
        ],
        riskWarning: 'Ніколи не додавайте параметр `static` у `ip arp inspection filter <acl> vlan 30`, якщо в цьому VLAN також працюють DHCP-клієнти — із `static` DAI ігнорує таблицю DHCP Snooping і скидає всіх DHCP-користувачів!'
      }
    },
    {
      title: 'DAI i DHCP Snooping blokujące statyczne sterowniki PLC oraz wywołujące `err-disable`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 L2 Security',
      stage1: {
        ticketSummary:
          'Po wdrożeniu szablonu bezpieczeństwa L2 w sieci produkcyjnej `VLAN 30` na `C9300-OT-01` 12 sterowników PLC ze statycznym IP (`10.30.30.101-.112`) natychmiast straciło łączność ze SCADA, a 4 porty PLC wpadły w `err-disabled`.',
        reportedTopology:
          '`C9300-OT-01` (`VLAN 30`: `10.30.30.0/24`) z laptopami inżynierskimi na DHCP (`Gi1/0/1-12`) i 12 statycznymi PLC (`Gi1/0/13-24`), uplink `Po1` (`trust`).',
        initialConstraints:
          'Utrzymaj włączone DAI i DHCP Snooping w `VLAN 30` zgodnie z audytem OT — nie wyłączaj DAI globalnie.'
      },
      stage2Probes: {
        'c9k-dai-probe-stats': {
          label: 'Sprawdź statystyki DAI, powody `err-disabled` oraz bazę wiązań DHCP Snooping',
          analysis:
            'Kluczowy dowód: podwójna blokada statycznych PLC! (1) Statyczne PLC nie używają DHCP, więc nie ma ich w bazie DHCP Snooping — DAI odrzuca wszystkie `1,890` ramek ARP sterowników (`DHCP Drops`) z braku `arp access-list`; (2) serie zapytań ARP przy starcie PLC przekroczyły domyślny limit `15 pps`, przełączając `Gi1/0/13-16` w `err-disabled (arp-inspection)`!'
        },
        'c9k-dai-probe-cfg': {
          label: 'Sprawdź status zaufania DAI, filtry ACL i konfigurację `errdisable recovery`',
          analysis:
            'Potwierdzenie: `ACL Filter: (None)`, próg `15 pps` i wyłączone automatyczne odzyskiwanie dla `arp-inspection`.'
        },
        'c9k-dai-probe-portsec': {
          label: 'Sprawdź liczniki naruszeń Port-Security na `Gi1/0/13-24`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): brak naruszeń Port-Security; przyczyną `err-disabled` jest jawnie `arp-inspection`.'
        },
        'c9k-dai-probe-vlan': {
          label: 'Zweryfikuj adres SVI `Vlan30` i stan uplinku `Po1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): SVI i uplink działają poprawnie, a laptopy z DHCP na `Gi1/0/1-12` pracują normalnie.'
        }
      },
      stage3Hypotheses: {
        'c9k-dai-hyp-1': {
          label: 'DAI w `VLAN 30` weryfikuje niezaufane porty wyłącznie względem bazy DHCP Snooping; statyczne PLC bez dzierżaw DHCP są blokowane oraz przekraczają limit `15 pps` przy starcie (`err-disabled`).',
          feedback: 'Potwierdzone przez `show ip arp inspection statistics` (`1890 DHCP Drops`, `0 ACL Drops`) oraz `show interfaces status err-disabled` (`arp-inspection`).'
        },
        'c9k-dai-hyp-2': {
          label: 'Uplink `Po1` pozostał `untrusted` dla DHCP Snooping.',
          feedback: 'Obalone: `Po1` jest zaufany, a laptopy z DHCP działają bez problemu.'
        },
        'c9k-dai-hyp-3': {
          label: 'Sterowniki PLC mają zduplikowane adresy IP zablokowane przez Spanning Tree.',
          feedback: 'Obalone: STP nie weryfikuje wiązań IP/ARP, a logi `%SW_DAI` jasno wskazują brak wpisów DHCP i przekroczenie `15 pps`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-dai-act-safe': {
            label: 'Utwórz `arp access-list ACL_OT_STATIC_PLCS` dopuszczającą dokładne pary `(IP + MAC)` każdego PLC, podepnij ją przez `ip arp inspection filter ACL_OT_STATIC_PLCS vlan 30` (BEZ słowa `static`!), ustaw `ip arp inspection limit rate 40 burst interval 2` na `Gi1/0/13-24`, włącz `errdisable recovery cause arp-inspection` i podnieś `Gi1/0/13-16`.',
            feedback: 'Poprawna naprawa: zachowuje pełną ochronę antyspoofingową DAI dla całego `VLAN 30`, autoryzuje statyczne PLC i eliminuje fałszywe blokady przy rozruchu.'
          },
          'c9k-dai-act-disable': {
            label: 'Wyłącz DAI poleceniem `no ip arp inspection vlan 30` w całym segmencie OT.',
            feedback: 'Naruszenie polityki: zdejmuje ochronę przed ARP spoofingiem również z portów laptopów.'
          },
          'c9k-dai-act-trust-all': {
            label: 'Ustaw `ip arp inspection trust` oraz `ip arp inspection limit none` na portach `Gi1/0/1-24`.',
            feedback: 'Unieważnia sens DAI i naraża kolejkę CoPP na zalanie pakietami ARP z portów końcowych.'
          }
        },
        preconditions: [
          'Zweryfikuj dokładne adresy MAC i statyczne IP wszystkich 12 PLC w inwentarzu OT przed wpisaniem do `arp access-list`.',
          'Użyj `ip arp inspection filter ... vlan 30` BEZ parametru `static`, aby laptopy na `Gi1/0/1-12` nadal były weryfikowane w tabeli DHCP Snooping!'
        ],
        riskWarning: 'Nigdy nie dodawaj słowa kluczowego `static` do `ip arp inspection filter <acl> vlan 30`, jeśli w tym samym VLAN pracują również klienci DHCP — opcja `static` pomija tabelę DHCP Snooping i zablokuje wszystkie stacje z DHCP!'
      }
    }
  );

  // 61. c9k-sim-portsec-voip-dual-mac
  reg(
    'c9k-sim-portsec-voip-dual-mac',
    {
      title: 'Порушення Port-Security max-MAC 2 при переході сну: IP-телефон + USB-C док-станція',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 Port-Security',
      stage1: {
        ticketSummary:
          'Користувачі на відкритих робочих місцях із ноутбуками через USB-C док-станції за Cisco IP-телефонами втрачають дротову мережу щоразу при засинанні чи пробудженні ноутбука в Modern Standby — доводиться вручну скидати порт `Gi1/0/14`.',
        reportedTopology:
          '`C9300-ACC-03` порт `Gi1/0/14` (`switchport access vlan 110`, `switchport voice vlan 210`, `switchport port-security maximum 2`, `violation shutdown`) -> Cisco IP Phone 8851 -> USB-C док-станція -> Ноутбук.',
        initialConstraints:
          'Збережіть суворий контроль кількості MAC-адрес через Port-Security на портах hot-desk (не вимикайте Port-Security та не ставте `maximum 20`).'
      },
      stage2Probes: {
        'c9k-psec-probe-int': {
          label: 'Перевірити лічильники Port-Security, вивчені MAC та логи порушень на `Gi1/0/14`',
          analysis:
            'Високосигнальний доказ: глобальний `maximum 2` (не розділений за VLAN!) заповнюється MAC-адресою IP-телефона в Voice VLAN `210` (і тимчасово в Data VLAN `110` під час старту/CDP) + MAC док-станції в VLAN `110`. За `aging time 0` зміна MAC при пробудженні/passthru ноутбука миттєво стає 3-м MAC і викликає `Violation Mode: Shutdown`!'
        },
        'c9k-psec-probe-cdp': {
          label: 'Перевірити виявлення IP-телефона через CDP та конфігурацію порту `Gi1/0/14`',
          analysis:
            'Підтвердження: на порту відсутні `maximum 3`, ліміти за VLAN (`maximum 1 vlan voice` / `maximum 2 vlan access`), таймер неактивності (`aging time 5` + `aging type inactivity`) і мʼякший режим `violation restrict`.'
        },
        'c9k-psec-probe-dot1x': {
          label: 'Перевірити сесії 802.1X / MAB на `Gi1/0/14`',
          analysis:
            'Марна проба (+6 хв MTTR): порт працює без 802.1X; відключення спричинив саме L2 Port-Security.'
        },
        'c9k-psec-probe-stp': {
          label: 'Перевірити PortFast і BPDU Guard на `Gi1/0/14`',
          analysis:
            'Марна проба (+7 хв MTTR): STP не фіксує жодних BPDU або блокувань на `Gi1/0/14`.'
        }
      },
      stage3Hypotheses: {
        'c9k-psec-hyp-1': {
          label: 'Глобальний `maximum 2` з нульовим таймером старіння вичерпує слоти MAC між IP-телефоном (Voice + тимчасовий Data MAC при старті) + USB-C доком + зміною MAC при сні ноутбука, запускаючи `PSECURE_VIOLATION` `shutdown`.',
          feedback: 'Підтверджено `show port-security interface Gi1/0/14` (`Maximum MAC Addresses: 2`, `Aging Time: 0`, `Secure-shutdown`).'
        },
        'c9k-psec-hyp-2': {
          label: 'IP-телефон Cisco працює як неавторизований комутатор і шле STP BPDU під `bpduguard`.',
          feedback: 'Спростовано: логи й `show port-security` прямо показують `Secure-shutdown` (`PSECURE_VIOLATION`), а не `bpduguard`.'
        },
        'c9k-psec-hyp-3': {
          label: 'Voice VLAN `210` відсутній у списку дозволених VLAN на порту.',
          feedback: 'Спростовано: `switchport voice vlan 210` налаштовано коректно, і MAC телефона вже присутній у VLAN `210`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-psec-act-safe': {
            label: 'Задати `switchport port-security maximum 3` разом із роздільними лімітами (`maximum 1 vlan voice` + `maximum 2 vlan access`), увімкнути `aging time 5` + `aging type inactivity`, змінити дію на `violation restrict` і перезапустити `Gi1/0/14` (`shut`/`no shut`).',
            feedback: 'Правильне рішення: забезпечує стабільну роботу IP-телефона + дока + переходу MAC під час сну ноутбука у межах суворих обмежень 1-voice / 2-data без err-disable.'
          },
          'c9k-psec-act-disable': {
            label: 'Повністю видалити `switchport port-security` на всіх портах доступу.',
            feedback: 'Послаблення безпеки: порушує вимоги контролю MAC і дозволяє підключати некеровані хаби.'
          },
          'c9k-psec-act-sticky-max2': {
            label: 'Додати `switchport port-security mac-address sticky`, лишивши `maximum 2` і `aging time 0`.',
            feedback: 'Погіршення збою: прибиває старі MAC до NVRAM, через що кожен інший користувач за цим столом миттєво покладе порт!'
          }
        },
        preconditions: [
          'Для місць hot-desk використовуйте динамічне навчання з таймером неактивності (не вмикайте `sticky`).',
          'Переконайтеся, що загальний `maximum` >= сумі лімітів `access` і `voice` (`total 3`, `access 2`, `voice 1`).'
        ],
        riskWarning: 'Уникайте `mac-address sticky` на спільних hot-desk портах і завжди залишайте +1 резервний MAC-слот у Data VLAN (`maximum 3` загальний / `2` access / `1` voice) для перехідних MAC USB-C док-станцій та IP-телефонів.'
      }
    },
    {
      title: 'Naruszenie Port-Security max-MAC 2 podczas uśpienia laptopa: telefon IP + stacja USB-C',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 Port-Security',
      stage1: {
        ticketSummary:
          'Użytkownicy na stanowiskach hot-desk podpinający laptopy przez stacje dokujące USB-C za telefonami Cisco IP tracą sieć przewodową przy każdym uśpieniu lub wybudzeniu laptopa (Modern Standby), wymagając ręcznego resetu portu `Gi1/0/14`.',
        reportedTopology:
          '`C9300-ACC-03` port `Gi1/0/14` (`switchport access vlan 110`, `switchport voice vlan 210`, `switchport port-security maximum 2`, `violation shutdown`) -> Cisco IP Phone 8851 -> Stacja dokująca USB-C -> Laptop.',
        initialConstraints:
          'Utrzymaj ścisłe limity MAC przez Port-Security na portach biurkowych (nie wyłączaj Port-Security ani nie ustawiaj `maximum 20`).'
      },
      stage2Probes: {
        'c9k-psec-probe-int': {
          label: 'Sprawdź liczniki Port-Security, nauczone adresy MAC i logi naruszeń na `Gi1/0/14`',
          analysis:
            'Kluczowy dowód: globalny limit `maximum 2` (bez podziału per VLAN!) zapełnia adres telefonu w Voice VLAN `210` (oraz przejściowo w Data VLAN `110` przy starcie/CDP) + MAC stacji dokującej w VLAN `110`. Przy `aging time 0` zmiana MAC przy wybudzeniu laptopa to 3. adres i natychmiastowy `Violation Mode: Shutdown`!'
        },
        'c9k-psec-probe-cdp': {
          label: 'Zweryfikuj sąsiada CDP i bieżącą konfigurację portu `Gi1/0/14`',
          analysis:
            'Potwierdzenie: na porcie brakuje `maximum 3`, osobnych limitów per VLAN (`maximum 1 vlan voice` / `maximum 2 vlan access`), wygaszania nieaktywności (`aging time 5` + `aging type inactivity`) i łagodniejszego `violation restrict`.'
        },
        'c9k-psec-probe-dot1x': {
          label: 'Sprawdź sesje 802.1X / MAB na `Gi1/0/14`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): port nie używa 802.1X; blokadę wywołał sam L2 Port-Security.'
        },
        'c9k-psec-probe-stp': {
          label: 'Sprawdź stan PortFast i BPDU Guard na `Gi1/0/14`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): Spanning Tree nie zablokował portu `Gi1/0/14`.'
        }
      },
      stage3Hypotheses: {
        'c9k-psec-hyp-1': {
          label: 'Globalne `maximum 2` przy zerowym czasie starzenia wyczerpuje pulę MAC przez telefon IP (Voice + chwilowy wpis Data przy rozruchu) + stację USB-C + zmianę MAC laptopa w uśpieniu, wywołując `PSECURE_VIOLATION` `shutdown`.',
          feedback: 'Potwierdzone przez `show port-security interface Gi1/0/14` (`Maximum MAC Addresses: 2`, `Aging Time: 0`, `Secure-shutdown`).'
        },
        'c9k-psec-hyp-2': {
          label: 'Telefon Cisco działa jak nieuprawniony switch i wysyła ramki BPDU pod `bpduguard`.',
          feedback: 'Obalone: logi i `show port-security` wskazują `Secure-shutdown` (`PSECURE_VIOLATION`), a nie `bpduguard`.'
        },
        'c9k-psec-hyp-3': {
          label: 'Voice VLAN `210` brakuje na liście dozwolonych VLAN portu.',
          feedback: 'Obalone: `switchport voice vlan 210` działa poprawnie, a MAC telefonu jest widoczny w VLAN `210`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-psec-act-safe': {
            label: 'Ustaw `switchport port-security maximum 3` wraz z limitami per VLAN (`maximum 1 vlan voice` + `maximum 2 vlan access`), włącz `aging time 5` i `aging type inactivity`, zmień tryb naruszenia na `violation restrict` oraz zrestartuj `Gi1/0/14` (`shut`/`no shut`).',
            feedback: 'Poprawna naprawa: obsługuje telefon IP + stację dokującą + zmianę MAC podczas uśpienia w ścisłych ramach 1-voice / 2-data bez err-disable.'
          },
          'c9k-psec-act-disable': {
            label: 'Wyłącz całkowicie `switchport port-security` na portach biurkowych.',
            feedback: 'Regresja bezpieczeństwa: łamie politykę Port-Security i pozwala podłączać niezarządzane przełączniki.'
          },
          'c9k-psec-act-sticky-max2': {
            label: 'Dodaj `switchport port-security mac-address sticky`, pozostawiając `maximum 2` oraz `aging time 0`.',
            feedback: 'Pogorszenie problemu: utrwala stare adresy MAC w NVRAM, natychmiast blokując kolejną osobę przy tym biurku!'
          }
        },
        preconditions: [
          'Na stanowiskach hot-desk stosuj dynamiczną naukę MAC z wygaszaniem nieaktywności (bez `sticky`).',
          'Pilnuj, by globalne `maximum` było >= sumie limitów `access` i `voice` (`total 3`, `access 2`, `voice 1`).'
        ],
        riskWarning: 'Unikaj `mac-address sticky` na wspólnych biurkach i zawsze zostawiaj bezpieczny bufor (`maximum 3` łącznie / `2` access / `1` voice) dla przejściowych adresów MAC stacji USB-C i telefonów IP.'
      }
    }
  );

  // 62. c9k-sim-unknown-unicast-asymmetric
  reg(
    'c9k-sim-unknown-unicast-asymmetric',
    {
      title: 'Асиметричний L3-шлях і розсинхрон ARP (4 год) vs CAM (300с) із флудом Unknown-Unicast 3 Gbps',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 L2/L3',
      stage1: {
        ticketSummary:
          'Щоразу, коли бекапи або телеметрія женуть `3 Gbps` до сервера `10.50.0.80` (`VLAN 50`), усі інші комутатори та сервери у `VLAN 50` зазнають втрат і джиттера — кожен транк у `VLAN 50` заливає `3 Gbps` юнікаст-трафіку на всі порти!',
        reportedTopology:
          'Два окремі маршрутизатори `C9500` (`C9500-A` HSRP Active `10.50.0.1` та `C9500-B` HSRP Standby у `Vlan50`) із L2-транком `Po1` до доступів `C9300`; маршрутизатори ядра балансують OSPF ECMP до `10.50.0.0/24` порівну через `C9500-A` і `C9500-B`.',
        initialConstraints:
          'Негайно зупиніть флуд `3 Gbps` у `VLAN 50` без переривання сесій до `10.50.0.80` і без ламання відмовостійкості HSRP.'
      },
      stage2Probes: {
        'c9k-uuc-probe-mac-arp': {
          label: 'Порівняти таблиці MAC (CAM) та ARP-таймаут для `10.50.0.80` на ОБОХ `C9500-A` і `C9500-B`',
          analysis:
            'Високосигнальний доказ: класичний **асиметричний конфлікт таймерів ARP проти CAM**! Сервер `10.50.0.80` відповідає лише через HSRP Active `C9500-A`, тому `C9500-B` не бачить його вхідного джерела MAC і стирає MAC із CAM через `300s`! Тим часом OSPF ECMP шле зворотні `3 Gbps` на `C9500-B`, який усе ще тримає `4-годинний` ARP для `10.50.0.80` — тож `C9500-B` робить **unknown-unicast flood `3 Gbps`** у всі порти `VLAN 50`!'
        },
        'c9k-uuc-probe-rates': {
          label: 'Перевірити асиметрію вхідного/вихідного трафіку на транках `C9500-B` та OSPF ECMP',
          analysis:
            'Підтвердження: OSPF ECMP подає трафік на `C9500-B`, а той копіює `3.04 Gbps` на всі транки `VLAN 50` через відсутність MAC `0050.5688.5080` у CAM.'
        },
        'c9k-uuc-probe-stp': {
          label: 'Перевірити події STP TCN і логи MAC-флапів у `VLAN 50`',
          analysis:
            'Марна проба (+6 хв MTTR): топологія L2 стабільна, жодних TCN не було.'
        },
        'c9k-uuc-probe-qos': {
          label: 'Перевірити політики QoS на `C9500-B`',
          analysis:
            'Марна проба (+7 хв MTTR): перевантаження на нижчих портах доступу спричинене виключно unknown-unicast флудом із `C9500-B`.'
        }
      },
      stage3Hypotheses: {
        'c9k-uuc-hyp-1': {
          label: 'OSPF ECMP спрямовує зворотний трафік на HSRP Standby `C9500-B`, де MAC сервера `10.50.0.80` зник із CAM за `300s`, поки `4-годинний` ARP-запис лишився дійсним — змушуючи `C9500-B` флудити `3 Gbps` unknown-unicast по всьому `VLAN 50`.',
          feedback: 'Підтверджено звіркою `show ip arp 10.50.0.80` (`4h` timeout) та порожнім `show mac address-table` на `C9500-B` проти `3.04 Gbps` на виході транків.'
        },
        'c9k-uuc-hyp-2': {
          label: 'Пошкоджений драйвер NIC сервера `10.50.0.80` розсилає широкомовний шторм.',
          feedback: 'Спростовано: трафік іде ВХІДНИМ потоком ДО `10.50.0.80` з боку OSPF ядра через `C9500-B`.'
        },
        'c9k-uuc-hyp-3': {
          label: 'Віртуальний MAC HSRP `0000.0c07.ac32` випав із CAM-таблиці `C9500-A`.',
          feedback: 'Спростовано: `C9500-A` є активним власником HSRP VIP і знає реальний MAC сервера в CAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-uuc-act-safe': {
            label: 'Зменшити `arp timeout 240` на `interface Vlan50` обох `C9500-A` і `C9500-B` (суворо нижче 300s MAC aging, щоб ARP вчасно оновлював CAM), І вирівняти симетрію L3 через підвищення метрики OSPF на HSRP Standby `C9500-B` (або перехід на SVL/EVPN), перевіривши відновлення MAC у CAM.',
            feedback: 'Правильне архітектурне рішення: негайно усуває розсинхрон ARP/CAM і прибирає асиметрію повернення трафіку без втрати стійкості.'
          },
          'c9k-uuc-act-block-uuc': {
            label: 'Увімкнути `switchport block unicast` на магістральних транках `C9500-B` (`Po1`).',
            feedback: 'Катастрофічний блекаут: `switchport block unicast` не лікує флуд, а мовчки відкидає весь unknown-unicast трафік (`100%` втрата пакетів до `10.50.0.80`, щойно MAC зітреться)!'
          },
          'c9k-uuc-act-mac-aging-14400': {
            label: 'Збільшити глобальний `mac address-table aging-time 14400` на всіх комутаторах.',
            feedback: 'Хибний підхід: 4-годинне зберігання MAC залишає мертві записи при міграціях і не рятує після перезавантажень чи очищення CAM.'
          }
        },
        preconditions: [
          'Перед зниженням `arp timeout 240` на великих `/16` підмережах перевірте частоту ARP-пантів у CPU (`VLAN 50` — це `/24`, безпечно!).',
          'Узгодьте збільшення `ip ospf cost` на HSRP Standby `C9500-B`, щоб зворотний трафік ішов через Active `C9500-A`.'
        ],
        riskWarning: 'Ніколи не ставте `switchport block unicast` на транках для «боротьби» з unknown-unicast флудом — це перетворює флуд на тихий дроп (чорну діру) щоразу при закінченні CAM-таймера чи міграції VM.'
      }
    },
    {
      title: 'Asymetryczna ścieżka L3 oraz niezgodność ARP (4h) vs CAM (300s) wywołująca zalew Unknown-Unicast 3 Gbps',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 L2/L3',
      stage1: {
        ticketSummary:
          'Za każdym razem, gdy zadania backupu wysyłają `3 Gbps` do serwera `10.50.0.80` (`VLAN 50`), pozostałe przełączniki i serwery w `VLAN 50` notują ogromne straty i jitter — wszystkie trunki w `VLAN 50` rozgłaszają po `3 Gbps` ruchu unicast!',
        reportedTopology:
          'Dwa niezależne routery `C9500` (`C9500-A` HSRP Active `10.50.0.1` oraz `C9500-B` HSRP Standby na `Vlan50`) połączone trunkiem L2 `Po1` ze stosami `C9300`; rdzeń OSPF używa ECMP do `10.50.0.0/24` po równo przez oba `C9500`.',
        initialConstraints:
          'Zatrzymaj zalew `3 Gbps` w `VLAN 50` natychmiast, nie przerywając aktywnych sesji do `10.50.0.80` ani mechanizmu HSRP.'
      },
      stage2Probes: {
        'c9k-uuc-probe-mac-arp': {
          label: 'Porównaj wpisy CAM (`mac address-table`) oraz czas ARP dla `10.50.0.80` na OBU `C9500-A` i `C9500-B`',
          analysis:
            'Kluczowy dowód: klasyczny **asymetryczny rozjazd timerów ARP i CAM**! Serwer `10.50.0.80` odpowiada wyłącznie przez bramę HSRP Active `C9500-A`, więc `C9500-B` nie widzi jego ramek źródłowych i wygasza MAC z CAM po `300s`! Tymczasem OSPF ECMP wysyła `3 Gbps` ruchu zwrotnego przez `C9500-B`, który wciąż ma ważny `4-godzinny` wpis ARP dla `10.50.0.80` — dlatego `C9500-B` robi **unknown-unicast flood `3 Gbps`** na wszystkie porty `VLAN 50`!'
        },
        'c9k-uuc-probe-rates': {
          label: 'Zweryfikuj asymetrię ruchu na trunkach `C9500-B` oraz ścieżki OSPF ECMP',
          analysis:
            'Potwierdzenie: OSPF ECMP kieruje ruch powrotny na `C9500-B`, a przełącznik rozsyła `3.04 Gbps` na wszystkie trunki `VLAN 50` z powodu braku MAC `0050.5688.5080` w CAM.'
        },
        'c9k-uuc-probe-stp': {
          label: 'Sprawdź zmiany topologii STP TCN i logi MAC-flap w `VLAN 50`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): topologia L2 jest stabilna bez zmian STP.'
        },
        'c9k-uuc-probe-qos': {
          label: 'Sprawdź polityki QoS na `C9500-B`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): zatory na portach dostępowych są tylko skutkiem zalewu unknown-unicast generowanego przez `C9500-B`.'
        }
      },
      stage3Hypotheses: {
        'c9k-uuc-hyp-1': {
          label: 'OSPF ECMP kieruje ruch zwrotny przez HSRP Standby `C9500-B`, gdzie MAC serwera `10.50.0.80` wygasł w CAM po `300s`, podczas gdy `4-godzinny` wpis ARP nadal obowiązuje — zmuszając `C9500-B` do zalewu `3 Gbps` unknown-unicast w `VLAN 50`.',
          feedback: 'Potwierdzone przez `show ip arp 10.50.0.80` (`4h` timeout), pusty wpis w `show mac address-table` na `C9500-B` i `3.04 Gbps` na trunkach.'
        },
        'c9k-uuc-hyp-2': {
          label: 'Uszkodzony sterownik karty sieciowej serwera `10.50.0.80` wysyła burzę broadcastową.',
          feedback: 'Obalone: ruch wchodzi z rdzenia OSPF DO `10.50.0.80` przez `C9500-B`, a nie wychodzi z serwera.'
        },
        'c9k-uuc-hyp-3': {
          label: 'Wirtualny MAC HSRP `0000.0c07.ac32` zniknął z tabeli CAM na `C9500-A`.',
          feedback: 'Obalone: `C9500-A` jest aktywnym właścicielem VIP HSRP i utrzymuje świeży wpis MAC serwera.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-uuc-act-safe': {
            label: 'Obniż `arp timeout 240` na `interface Vlan50` na obu `C9500-A` i `C9500-B` (poniżej 300s timera CAM, wymuszając cykliczne odświeżenie ARP przed wygaśnięciem MAC), ORAZ przywróć symetrię L3 przez wyższy koszt OSPF na HSRP Standby `C9500-B` (lub migrację do SVL/EVPN), sprawdzając powrót wpisu MAC w CAM.',
            feedback: 'Poprawne rozwiązanie architektoniczne: usuwa rozjazd timerów ARP/CAM i przywraca symetryczny ruch powrotny przez aktywny router HSRP.'
          },
          'c9k-uuc-act-block-uuc': {
            label: 'Włącz `switchport block unicast` na trunkach `C9500-B` (`Po1`).',
            feedback: 'Krytyczna czarna dziura: `switchport block unicast` wycina cały ruch unknown-unicast zamiast go przesyłać (`100%` strat pakietów do `10.50.0.80` po wygaśnięciu CAM)!'
          },
          'c9k-uuc-act-mac-aging-14400': {
            label: 'Zwiększ globalnie `mac address-table aging-time 14400` na wszystkich przełącznikach.',
            feedback: 'Błędne obejście: 4-godzinne utrzymywanie wpisów MAC zostawia nieaktualne wpisy po migracjach i nie chroni po czyszczeniu CAM.'
          }
        },
        preconditions: [
          'Przed ustawieniem `arp timeout 240` na dużych sieciach `/16` zweryfikuj obciążenie CPU ARP (`VLAN 50` ma maskę `/24`, więc jest bezpieczny!).',
          'Uzgodnij zmianę kosztu OSPF (`ip ospf cost`) na HSRP Standby `C9500-B`, aby ruch zwrotny kierował się przez Active `C9500-A`.'
        ],
        riskWarning: 'Nigdy nie stosuj `switchport block unicast` na trunkach, by zamaskować zalew unknown-unicast — zamienia to zalew w cichą utratę pakietów przy każdym wygaśnięciu CAM lub przeniesieniu maszyny.'
      }
    }
  );

  // 63. c9k-sim-dirty-fiber-rsfec-25g
  reg(
    'c9k-sim-dirty-fiber-rsfec-25g',
    {
      title: 'C9300X<->C9500 25G: конфлікт RS-FEC (`cl108` vs `off`) та брудний MPO-конектор (`-16.8 dBm`)',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300X/9500 IOS-XE 17.12 Optics / FEC',
      stage1: {
        ticketSummary:
          'Новий 25G аплінк між `C9300X-24Y` (`Tw1/1/1`, `SFP-25G-SR-S`) і `C9500-48Y4C` (`Tw1/0/12`, `SFP-25G-SR-S`) через OM4 MPO-12 касету спочатку лежить у `notconnect`, а після ручних правок постійно флапає з мільйонами вхідних CRC.',
        reportedTopology:
          '`C9300X-24Y` (`Tw1/1/1`) ==[LC-OM4]==> MPO-12 Касета ==[MPO-12]==> Касета ==[LC-OM4]==> `C9500-48Y4C` (`Tw1/0/12`). У шаблон `C9500` випадково потрапило `fec off` зі старих нотаток 10G оптики.',
        initialConstraints:
          'Підніміть лінк стабільно на повних `25 Gbps` без зниження швидкості до `10G` і без прихованих бітових помилок.'
      },
      stage2Probes: {
        'c9k-fec-probe-dom': {
          label: 'Перевірити стан FEC, рівень Rx DOM трансиверів і лічильники CRC з обох боків',
          analysis:
            'Високосигнальний доказ: наклалися дві L1-проблеми! (1) На `C9500` примусово виставлено **`fec off`**, тоді як `C9300X` використовує **25G RS-FEC (`cl108` — 25G аналог 100G Clause 91 RS-FEC)**; (2) навіть після вирівнювання FEC **`Rx Power: -16.8 dBm`** нижче порогу чутливості `-10.3 dBm` для `SFP-25G-SR-S` через сильно забруднений MPO-12 конектор!'
        },
        'c9k-fec-probe-cap': {
          label: 'Перевірити апаратну підтримку FEC на `SFP-25G-SR-S` і лічильники помилок',
          analysis:
            'Підтвердження: `SFP-25G-SR-S` штатно підтримує `cl108` RS-FEC, а забруднення MPO-тракту (`-16.8 dBm`) дає десятки тисяч CRC та некоректованих блоків FEC.'
        },
        'c9k-fec-probe-lacp': {
          label: 'Перевірити статус LACP на `Po25`',
          analysis:
            'Марна проба (+6 хв MTTR): LACP не запускається, доки фізичний L1-інтерфейс лежить або сипле CRC.'
        },
        'c9k-fec-probe-udld': {
          label: 'Перевірити режим UDLD на `Tw1/1/1`',
          analysis:
            'Марна проба (+7 хв MTTR): UDLD працює лише поверх піднятого лінка; причина суто у FEC та згасанні `-16.8 dBm`.'
        }
      },
      stage3Hypotheses: {
        'c9k-fec-hyp-1': {
          label: '`C9500` примусово вимкнув FEC (`fec off`) проти 25G RS-FEC (`cl108`) на `C9300X`, ТА брудний MPO-12 розʼєм посадив сигнал Rx до `-16.8 dBm` за межу корекції RS-FEC.',
          feedback: 'Підтверджено `show running-config` (`fec off` vs `Fec is cl108`) та `show interfaces transceiver detail` (`Rx Power: -16.8 dBm`).'
        },
        'c9k-fec-hyp-2': {
          label: '`SFP-25G-SR-S` вимагає одномодового волокна SMF замість OM4.',
          feedback: 'Спростовано: `SFP-25G-SR-S` — багатомодова 850nm оптика під OM3/OM4; втрата `-16.8 dBm` означає брудний/несправний MPO/LC.'
        },
        'c9k-fec-hyp-3': {
          label: '`C9300X` та `C9500` не узгоджують `25G` без примусового `speed 25000`.',
          feedback: 'Спростовано: модулі `SFP-25G-SR-S` автоматично працюють на 25G при збігу `fec auto`/`cl108` і чистому сигналі.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-fec-act-safe': {
            label: 'Перевірити під мікроскопом і почистити клік-клінером ОБИДВА MPO-12 розʼєми й LC-патчі (або замінити дефектну касету/патч до виходу Rx у вікно `-2.0` .. `-5.0 dBm`), прибрати `fec off` на `C9500` на користь узгодженого **`fec auto`** / **`fec cl108`** на обох кінцях і перевірити `0 CRC`.',
            feedback: 'Правильне L1-рішення: усуває обидва дефекти — оптичні втрати (`-16.8 dBm`) і розбіжність 25G RS-FEC (`cl108`), повертаючи чисті 25 Gbps.'
          },
          'c9k-fec-act-fec-off-both': {
            label: 'Виставити `fec off` також на `C9300X`, залишивши лінк із рівнем `-16.8 dBm`.',
            feedback: 'Не працює: без підсилення кодування RS-FEC і при `-16.8 dBm` 25G-канал миттєво тоне в бітових помилках та флапах.'
          },
          'c9k-fec-act-speed-10g': {
            label: 'Примусово знизити швидкість до `speed 10000` на постійній основі.',
            feedback: 'Порушує вимогу пропускної здатності (ріже 25G на 60%) і не усуває брудний MPO-конектор.'
          }
        },
        preconditions: [
          'Чистьте MPO-12 спеціальним MPO клік-клінером з контролем у мікроскоп (не дмухайте повітрям і не лишайте розчинника на направляючих пінах).',
          'Памʼятайте: 25G IOS-XE використовує `fec cl108` (Clause 108 25G RS-FEC, аналог Clause 91 для 100G) або `fec auto`.'
        ],
        riskWarning: 'Брудні торці MPO-12 миттєво зʼїдають понад 10 dB бюджету 25G/100G лінка. Ніколи не вимикайте RS-FEC (`fec off`), щоби «замаскувати» погане волокно — завжди спершу перевіряйте оптичний мікроскоп і DOM Rx.'
      }
    },
    {
      title: 'C9300X<->C9500 25G: niezgodność RS-FEC (`cl108` vs `off`) i brudne złącze MPO (`-16.8 dBm`)',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300X/9500 IOS-XE 17.12 Optics / FEC',
      stage1: {
        ticketSummary:
          'Nowy uplink 25G między `C9300X-24Y` (`Tw1/1/1`, `SFP-25G-SR-S`) a `C9500-48Y4C` (`Tw1/0/12`, `SFP-25G-SR-S`) przez kasetę OM4 MPO-12 początkowo pozostaje `notconnect`, a po wymuszeniu ustawień niestabilnie flapuje z milionami błędów CRC.',
        reportedTopology:
          '`C9300X-24Y` (`Tw1/1/1`) ==[LC-OM4]==> Kaseta MPO-12 ==[MPO-12]==> Kaseta ==[LC-OM4]==> `C9500-48Y4C` (`Tw1/0/12`). W konfiguracji `C9500` pozostało `fec off` ze starego szablonu 10G.',
        initialConstraints:
          'Uruchom stabilne łącze z pełną prędkością `25 Gbps` bez obniżania do `10G` i bez ukrytych błędów transmisji.'
      },
      stage2Probes: {
        'c9k-fec-probe-dom': {
          label: 'Sprawdź stan FEC, poziomy optyczne DOM Rx oraz liczniki CRC po obu stronach',
          analysis:
            'Kluczowy dowód: dwie nałożone usterki L1! (1) `C9500` ma wymuszone **`fec off`**, podczas gdy `C9300X` działa w **25G RS-FEC (`cl108` — odpowiednik Clause 91 dla 100G)**; (2) nawet po wyrównaniu FEC **`Rx Power: -16.8 dBm`** leży daleko poniżej progu czułości `-10.3 dBm` dla `SFP-25G-SR-S` przez mocno zabrudzone złącze MPO-12!'
        },
        'c9k-fec-probe-cap': {
          label: 'Zweryfikuj obsługiwane tryby FEC na `SFP-25G-SR-S` i liczniki błędów',
          analysis:
            'Potwierdzenie: wkładka `SFP-25G-SR-S` natywnie wspiera `cl108` RS-FEC, a zabrudzenie toru MPO (`-16.8 dBm`) generuje dziesiątki tysięcy błędów CRC i bloków niekorygowalnych.'
        },
        'c9k-fec-probe-lacp': {
          label: 'Sprawdź stan LACP na grupie `Po25`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): LACP nie może zadziałać, dopóki warstwa fizyczna L1 nie zestawi stabilnego łącza.'
        },
        'c9k-fec-probe-udld': {
          label: 'Sprawdź tryb UDLD na `Tw1/1/1`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): UDLD działa na podniesionych łączach; tutaj problemem jest FEC oraz tłumienie `-16.8 dBm`.'
        }
      },
      stage3Hypotheses: {
        'c9k-fec-hyp-1': {
          label: '`C9500` wymusił `fec off` wobec 25G RS-FEC (`cl108`) na `C9300X`, ORAZ brudne złącze MPO-12 stłumiło moc Rx do `-16.8 dBm` poza granicę korekcji RS-FEC.',
          feedback: 'Potwierdzone przez `show running-config` (`fec off` vs `Fec is cl108`) i `show interfaces transceiver detail` (`Rx Power: -16.8 dBm`).'
        },
        'c9k-fec-hyp-2': {
          label: 'Wkładka `SFP-25G-SR-S` wymaga włókna jednomodowego SMF zamiast OM4.',
          feedback: 'Obalone: `SFP-25G-SR-S` to optyka wielomodowa 850nm dla OM3/OM4; strata `-16.8 dBm` wynika z brudnych lub uszkodzonych złączy MPO/LC.'
        },
        'c9k-fec-hyp-3': {
          label: '`C9300X` i `C9500` nie zestawią `25G` bez ręcznego `speed 25000`.',
          feedback: 'Obalone: natywne moduły `SFP-25G-SR-S` działają na 25G po uzgodnieniu `fec auto`/`cl108` i oczyszczeniu toru.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-fec-act-safe': {
            label: 'Skontroluj pod mikroskopem i wyczyść czyścikiem OBA złącza MPO-12 oraz patchcordy LC (lub wymień wadliwą kasetę/kabel, aż Rx osiągnie `-2.0` .. `-5.0 dBm`), usuń `fec off` na `C9500` ustawiając **`fec auto`** (lub jawnie **`fec cl108`** 25G RS-FEC) po obu stronach i potwierdź `0 CRC`.',
            feedback: 'Poprawna naprawa L1: usuwa zarówno tłumienie optyczne (`-16.8 dBm`), jak i konflikt 25G RS-FEC (`cl108`), przywracając stabilne 25 Gbps.'
          },
          'c9k-fec-act-fec-off-both': {
            label: 'Ustaw `fec off` także na `C9300X`, zostawiając łącze z sygnałem `-16.8 dBm`.',
            feedback: 'Skutkuje awarią: bez zysku kodowania RS-FEC i przy `-16.8 dBm` transmisja 25G zasypuje się błędami CRC i zrywa połączenie.'
          },
          'c9k-fec-act-speed-10g': {
            label: 'Obniż na stałe przepustowość do `speed 10000`.',
            feedback: 'Łamie wymaganie wydajności (traci 60% pasma 25G) i zostawia brudny tor MPO ulegający dalszej degradacji.'
          }
        },
        preconditions: [
          'Czyść złącza MPO-12 dedykowanym czyścikiem MPO z inspekcją pod mikroskopem (nie dmuchaj sprężonym powietrzem bez czyszczenia).',
          'W 25G IOS-XE używa parametru `fec cl108` (Clause 108 25G RS-FEC, odpowiednik Clause 91 dla 100G) lub `fec auto`.'
        ],
        riskWarning: 'Zabrudzone złącze MPO-12 potrafi zdjąć >10 dB z budżetu 25G/100G na jednym pyle przy pinach prowadzących. Nigdy nie wyłączaj RS-FEC (`fec off`) zamiast czyszczenia włókien i sprawdzania DOM Rx.'
      }
    }
  );

  // 64. c9k-sim-er-optic-rx-overload
  reg(
    'c9k-sim-er-optic-rx-overload',
    {
      title: 'Перевантаження приймача `SFP-10G-ER` (`-0.4 dBm`) та помилки CRC на 15-метровому патчі',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 Optical PHY',
      stage1: {
        ticketSummary:
          'Новий 10G лінк між сусідніми стійками `C9500-MDF-1` (`Te1/1/1`) і `C9500-MDF-2` (`Te1/1/1`) постійно флапає та накопичує десятки тисяч вхідних CRC-помилок — хоча 15-метровий жовтий патч-корд OS2 уже замінювали двічі.',
        reportedTopology:
          '`C9500-MDF-1` (`Te1/1/1`) ==[15m OS2 SMF патч]==> `C9500-MDF-2` (`Te1/1/1`). Інсталятори поставили наявні на складі далекобійні трансивери `SFP-10G-ER` (40 км, 1550 нм).',
        initialConstraints:
          'Усуньте CRC-помилки та врятуйте фотодіоди оптичних приймачів від незворотного вигорання.'
      },
      stage2Probes: {
        'c9k-er-probe-dom': {
          label: 'Перевірити пороги DOM Rx/Tx і PID модуля через `show interfaces Te1/1/1 transceiver detail`',
          analysis:
            'Високосигнальний доказ: `SFP-10G-ER` випромінює до `+4.0 dBm` (`+2.6 dBm` зараз), а його граничний поріг перевантаження приймача (**Receiver Overload**) — **`-1.0 dBm`**! Через 15-метровий одномодовий патч (~0.1 dB втрат) на вхід прилітає **`-0.4 dBm` (HIGH ALARM)**, перенасичуючи фотодіод і спричиняючи CRC та ризик деградації приймача!'
        },
        'c9k-er-probe-err': {
          label: 'Перевірити лічильники CRC і частоту флапів лінка на `Te1/1/1`',
          analysis:
            'Підтвердження: `98,420` вхідних помилок CRC при `0` вихідних помилок чітко вказує на оптичне перевантаження RX (`-0.4 dBm > -1.0 dBm`).'
        },
        'c9k-er-probe-fec': {
          label: 'Перевірити налаштування 10G FEC / автоузгодження',
          analysis:
            'Марна проба (+6 хв MTTR): 10GBASE-ER не використовує 25G RS-FEC; проблема суто в оптичній потужності.'
        },
        'c9k-er-probe-mtu': {
          label: 'Перевірити MTU та швидкість/дуплекс порту',
          analysis:
            'Марна проба (+7 хв MTTR): заміна справних 15m OS2 патчів нічого не дає, бо довжина 15m не створює потрібного затухання.'
        }
      },
      stage3Hypotheses: {
        'c9k-er-hyp-1': {
          label: 'Далекобійні `SFP-10G-ER` (40 км) без атенюатора на 15m SMF патчі подають `-0.4 dBm` на приймач, перевищуючи максимум `-1.0 dBm` і викликаючи перевантаження фотодіода та помилки CRC.',
          feedback: 'Підтверджено `show interfaces Te1/1/1 transceiver detail` (`Rx Power: -0.4 dBm` HIGH ALARM проти межі `-1.0 dBm`) і `98,420` CRC.'
        },
        'c9k-er-hyp-2': {
          label: '15-метровий жовтий патч виявився багатомодовим OM1/OM3.',
          feedback: 'Спростовано: виміряно `+2.6 dBm -> -0.4 dBm` із тривогою High-Power Alarm, характерною для короткого одномодового зʼєднання без атенюатора.'
        },
        'c9k-er-hyp-3': {
          label: 'Бракує команди `service unsupported-transceiver` для `SFP-10G-ER`.',
          feedback: 'Спростовано: оригінальний `SFP-10G-ER` працює і видає DOM-тривогу саме через перевищення фізичного ліміту.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-er-act-safe': {
            label: 'Негайно виконати `shutdown` на `Te1/1/1` з обох боків для захисту приймачів, замінити обидва `SFP-10G-ER` на короткобійні **`SFP-10G-LR`** (або `SFP-10G-SR` на OM3/OM4) — АБО встановити калібровані **7–10 dB LC SMF оптичні атенюатори** на обидва RX-порти, якщо `ER` обовʼязкові — і переконатися в Rx `-6` .. `-10 dBm` при `0 CRC`.',
            feedback: 'Правильне L1-рішення: миттєво знімає перевантаження фотодіодів (`-0.4 dBm -> ~ -8 dBm`) і усуває CRC.'
          },
          'c9k-er-act-swap-er': {
            label: 'Замінити модулі на нову пару `SFP-10G-ER` без атенюаторів.',
            feedback: 'Небезпечно: одразу піддає перевантаженню `-0.4 dBm` два нових приймачі.'
          },
          'c9k-er-act-errdisable-ignore': {
            label: 'Вимкнути системні оптичні алерти DOM, щоб не бачити попереджень.',
            feedback: 'Не вирішує проблему: маскування попереджень не зупинить 98k CRC-дропів і фізичну деградацію фотодіода.'
          }
        },
        preconditions: [
          'Завжди встановлюйте атенюатор на сторону **RX** до підключення живого TX-волокна на оптиках `ER`/`ZR`.',
          'Памʼятайте: для `SFP-10G-ZR` (80 км) межа перевантаження ще нижча (`-7 dBm`), що вимагає `10–15 dB` затухання на коротких лініях.'
        ],
        riskWarning: 'Ніколи не вмикайте `SFP-10G-ER` (40 км) або `SFP-10G-ZR` (80 км) на короткому SMF-патчі без перевірки `Max Rx Overload` (`-1.0 dBm` для ER) та інлайн-атенюаторів — високий Tx може незворотно пошкодити приймач.'
      }
    },
    {
      title: 'Przeciążenie odbiornika `SFP-10G-ER` (`-0.4 dBm`) i błędy CRC na krótkim patchcordzie 15m',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 Optical PHY',
      stage1: {
        ticketSummary:
          'Nowo zestawione łącze 10G między sąsiednimi szafami `C9500-MDF-1` (`Te1/1/1`) i `C9500-MDF-2` (`Te1/1/1`) nieustannie flapuje i nabija dziesiątki tysięcy błędów CRC — mimo dwukrotnej wymiany 15-metrowego patchcordu OS2.',
        reportedTopology:
          '`C9500-MDF-1` (`Te1/1/1`) ==[15m OS2 SMF]==> `C9500-MDF-2` (`Te1/1/1`). Zespół zamontował zapasowe wkładki dalekiego zasięgu `SFP-10G-ER` (40 km, 1550 nm).',
        initialConstraints:
          'Wyeliminuj błędy CRC i chroń fotodiody odbiorników przed trwałym uszkodzeniem.'
      },
      stage2Probes: {
        'c9k-er-probe-dom': {
          label: 'Sprawdź progi DOM Rx/Tx i PID wkładki w `show interfaces Te1/1/1 transceiver detail`',
          analysis:
            'Kluczowy dowód: `SFP-10G-ER` nadaje z mocą do `+4.0 dBm` (zmierzone `+2.6 dBm`), a jego maksymalny próg przeciążenia odbiornika (**Receiver Overload**) to **`-1.0 dBm`**! Na krótkim 15m patchcordzie SMF (~0.1 dB straty) odbiornik dostaje **`-0.4 dBm` (HIGH ALARM)**, co przesterowuje fotodiodę, generuje CRC i grozi jej spaleniem!'
        },
        'c9k-er-probe-err': {
          label: 'Sprawdź liczniki błędów wejściowych CRC i liczbę flapów na `Te1/1/1`',
          analysis:
            'Potwierdzenie: `98,420` błędów CRC po stronie RX przy `0` błędów wyjściowych jednoznacznie dowodzi przesterowania odbiornika (`-0.4 dBm > -1.0 dBm`).'
        },
        'c9k-er-probe-fec': {
          label: 'Zweryfikuj ustawienia FEC / autonegocjacji 10G',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): 10GBASE-ER nie korzysta z 25G RS-FEC; usterka jest czysto optyczna.'
        },
        'c9k-er-probe-mtu': {
          label: 'Sprawdź MTU oraz konfigurację szybkości i dupleksu',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): kolejna wymiana patchcordu 15m OS2 nic nie zmienia, bo 15m nie tłumi wiązki.'
        }
      },
      stage3Hypotheses: {
        'c9k-er-hyp-1': {
          label: 'Dalekosiężne moduły `SFP-10G-ER` (40 km) na 15m kablu SMF bez tłumika dostarczają `-0.4 dBm` mocy RX, przekraczając próg przeciążenia `-1.0 dBm` i powodując nasycenie fotodiody oraz błędy CRC.',
          feedback: 'Potwierdzone przez `show interfaces Te1/1/1 transceiver detail` (`Rx Power: -0.4 dBm` HIGH ALARM vs limit `-1.0 dBm`) i `98,420` błędów CRC.'
        },
        'c9k-er-hyp-2': {
          label: 'Żółty patchcord 15m jest w rzeczywistości wielomodowym włóknem OM1/OM3.',
          feedback: 'Obalone: bilans `+2.6 dBm -> -0.4 dBm` oraz alarm High-Power dokładnie odpowiadają bezstratnemu połączeniu SMF bez tłumika.'
        },
        'c9k-er-hyp-3': {
          label: 'Brakuje komendy `service unsupported-transceiver` dla `SFP-10G-ER`.',
          feedback: 'Obalone: oryginalny moduł `SFP-10G-ER` działa poprawnie i zgłasza alarm DOM dokładnie z powodu przekroczenia mocy RX.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-er-act-safe': {
            label: 'Natychmiast wykonaj `shutdown` na `Te1/1/1` po obu stronach dla ochrony odbiorników, wymień obie wkładki `SFP-10G-ER` na **`SFP-10G-LR`** (lub `SFP-10G-SR` na OM3/OM4) — ALBO wstaw skalibrowane **tłumiki optyczne LC SMF 7–10 dB** na oba porty RX, jeśli `ER` musi pozostać — sprawdzając spadek RX do `-6` .. `-10 dBm` i `0 CRC`.',
            feedback: 'Poprawna naprawa L1: usuwa nasycenie fotodiod (`-0.4 dBm -> ~ -8 dBm`) i całkowicie eliminuje błędy CRC.'
          },
          'c9k-er-act-swap-er': {
            label: 'Wymień obie wkładki na nową parę `SFP-10G-ER` bez tłumików.',
            feedback: 'Błąd niszczący sprzęt: natychmiast podaje `-0.4 dBm` przeciążenia na kolejną parę drogich odbiorników ER.'
          },
          'c9k-er-act-errdisable-ignore': {
            label: 'Wycisz alerty DOM, aby link nie zgłaszał alarmów.',
            feedback: 'Ignorowanie awarii: ukrycie logów nie zatrzymuje 98k błędów CRC ani degradacji fotodiody.'
          }
        },
        preconditions: [
          'Zawsze montuj tłumik optyczny na porcie **RX** PRZED podłączeniem aktywnego nadajnika TX na wkładkach `ER`/`ZR`.',
          'Pamiętaj, że `SFP-10G-ZR` (80 km) ma jeszcze surowszy limit przeciążenia (`-7 dBm`), wymagając tłumienia `10–15 dB` przy krótkim patchu.'
        ],
        riskWarning: 'Nigdy nie spinaj `SFP-10G-ER` (40 km) ani `SFP-10G-ZR` (80 km) na krótkich odcinkach SMF bez sprawdzenia `Max Rx Overload` (`-1.0 dBm` dla ER) i zastosowania tłumików lub wymiany na `SFP-10G-LR`.'
      }
    }
  );

  // 65. c9k-sim-poe-bt-ap-reduced-mode
  reg(
    'c9k-sim-poe-bt-ap-reduced-mode',
    {
      title: 'Точка доступу Wi-Fi 6E/7 (802.3bt) в деградованому режимі 2x2 через відсутній LLDP TLV і ліміт UPOE+',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 PoE / 802.3bt',
      stage1: {
        ticketSummary:
          'Нові точки доступу `CW9166I` Wi-Fi 6E на комутаторі `C9300-48U` (`Gi1/0/12`) підключаються до контролера з **вимкненим радіо 6 GHz** і зрізаним до `2x2` діапазоном 5 GHz (`Low Power Mode`), попри `3,800W` вільного PoE-бюджету.',
        reportedTopology:
          '`C9300-48U` (IOS-XE `17.12.4`, `3,800W` вільного PoE) -> Cat6A (25м) -> AP `CW9166I`, якій потрібно IEEE 802.3bt Class 5/6 (`~36–45W` для повного `4x4` + `6 GHz`).',
        initialConstraints:
          'Поверніть живлення під повний `4x4` + `6 GHz` режим без перевантаження живлення та без незапланованого денного ребута комутатора.'
      },
      stage2Probes: {
        'c9k-poe-probe-detail': {
          label: 'Перевірити `show power inline <int> detail` та LLDP-сусідство на `Gi1/0/12`',
          analysis:
            'Високосигнальний доказ: дві причини обмеження 802.3bt! (1) Глобальний **`lldp run` вимкнено**, тож AP застрягла на фізичній 2-event класифікації без **802.3bt LLDP Power-via-MDI TLV**; (2) шасі `C9300-48U` UPOE типово працює як `802.3at` (`25.5W` PD, `Alt-A,B: on, off`), доки не активовано `hw-module switch 1 upoe-plus`!'
        },
        'c9k-poe-probe-portcfg': {
          label: 'Перевірити локальні обмеження `power inline` на порту та загальний бюджет модуля',
          analysis:
            'Підтвердження: на додачу до вимкненого LLDP і режиму 802.3at на порту `Gi1/0/12` лишився старий шаблонний ліміт **`power inline auto max 30000`** (`30W`)!'
        },
        'c9k-poe-probe-cable': {
          label: 'Запустити кабельну діагностику TDR на `Gi1/0/12`',
          analysis:
            'Марна проба (+7 хв MTTR): TDR короткочасно перериває лінк, а всі 4 пари Cat6A справні; `Alt-A,B: on, off` спричинене профілем комутатора, а не обривом жил.'
        },
        'c9k-poe-probe-capwap': {
          label: 'Перевірити CAPWAP і DHCP Option 43 для VLAN AP',
          analysis:
            'Марна проба (+6 хв MTTR): AP успішно тримає CAPWAP до WLC; сам WLC бачить, що комутатор виділив лише `25.5W`.'
        }
      },
      stage3Hypotheses: {
        'c9k-poe-hyp-1': {
          label: 'Вимкнений `lldp run`, неактивний `hw-module switch <n> upoe-plus` (типовий 2-парний `802.3at`) та старий ліміт `max 30000` на порту обмежили AP до `25.5W`, загнавши її у `2x2` без `6 GHz`.',
          feedback: 'Підтверджено `show power inline Gi1/0/12 detail` (`Power Negotiation Used: None`, `Alt-A,B: on, off`, `25.5W`) і відсутністю LLDP / `upoe-plus`.'
        },
        'c9k-poe-hyp-2': {
          label: 'Кабель Cat6A має обрив пар C/D.',
          feedback: 'Спростовано: усі 4 пари фізично цілі, а комутатор навіть не запускав 4-парне узгодження 802.3bt через `802.3at` режим, `max 30000` та вимкнений LLDP.'
        },
        'c9k-poe-hyp-3': {
          label: '`C9300-48U` не здатен видати понад 30W і вимагає зовнішній інжектор.',
          feedback: 'Спростовано: `C9300-48U` підтримує `60W` UPOE / `802.3bt` Type 3 після увімкнення LLDP і `upoe-plus`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-poe-act-safe': {
            label: 'Негайно увімкнути **`lldp run`** без перезавантаження та прибрати `power inline auto max 30000`, запланувати коротке вікно робіт для **`hw-module switch <n> upoe-plus`** (бо ця команда перезапускає модуль/комутатор `<n>`!), перезапустити порт `Gi1/0/12` (`shut`/`no shut`) і перевірити `IEEE 802.3bt LLDP` (`Alt-A,B: on, on`, `45W+`).',
            feedback: 'Правильне рішення: одразу готує LLDP TLV без збоїв, враховує обовʼязковий ребут при `hw-module ... upoe-plus` у вікні робіт і відкриває повний `4x4` + `6 GHz` режим AP.'
          },
          'c9k-poe-act-upoeplus-live': {
            label: 'Виконати `hw-module switch 1 upoe-plus` негайно посеред робочого дня на всьому стеку.',
            feedback: 'Неплановий блекаут: команда `hw-module switch <n> upoe-plus` примусово перезавантажує вибраний комутатор/модуль!'
          },
          'c9k-poe-act-static-blind': {
            label: 'Залишити `lldp run` вимкненим і вписати `power inline static max 60000` без `upoe-plus`.',
            feedback: 'Неповно: сучасні AP 802.3bt очікують двостороннього узгодження LLDP/CDP TLV перед повним запуском радіомодулів 6 GHz.'
          }
        },
        preconditions: [
          'Переконайтеся, що PoE-бюджет (`show power inline` / `show stack-power`) витримує по `60W` на кожну точку доступу.',
          'Обовʼязково погодьте сервісне вікно перед `hw-module switch <n> upoe-plus` (викликає перезавантаження шасі `<n>`).'
        ],
        riskWarning: 'Команда `hw-module switch <n> upoe-plus` миттєво перезавантажує комутатор `<n>`! Завжди перевіряйте `lldp run` та прибирайте старі 30W-обмеження `max 30000` із шаблонів для Wi-Fi 6E/7 AP.'
      }
    },
    {
      title: 'Punkt dostępowy Wi-Fi 6E/7 (802.3bt) w trybie zdegradowanym 2x2 przez brak LLDP TLV i limit UPOE+',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 PoE / 802.3bt',
      stage1: {
        ticketSummary:
          'Nowo podpięte punkty dostępowe `CW9166I` Wi-Fi 6E na przełączniku `C9300-48U` (`Gi1/0/12`) zgłaszają się do kontrolera z **wyłączonym radiem 6 GHz** i pasmem 5 GHz obciętym do `2x2` (`Low Power Mode`), mimo `3,800W` wolnego budżetu PoE.',
        reportedTopology:
          '`C9300-48U` (IOS-XE `17.12.4`, `3,800W` wolnego PoE) -> Cat6A (25m) -> AP `CW9166I` wymagający IEEE 802.3bt Class 5/6 (`~36–45W` dla pełnego `4x4` + `6 GHz`).',
        initialConstraints:
          'Przywróć pełne zasilanie `4x4` + `6 GHz` bez przeciążenia budżetu oraz bez niezaplanowanego restartu przełącznika w dzień.'
      },
      stage2Probes: {
        'c9k-poe-probe-detail': {
          label: 'Sprawdź `show power inline <int> detail` oraz sąsiedztwo LLDP na `Gi1/0/12`',
          analysis:
            'Kluczowy dowód: dwie przyczyny degradacji 802.3bt! (1) Globalny **`lldp run` jest wyłączony**, więc AP utknął na klasyfikacji 2-event bez **802.3bt LLDP Power-via-MDI TLV**; (2) przełącznik `C9300-48U` UPOE domyślnie pracuje jako `802.3at` (`25.5W` PD, `Alt-A,B: on, off`), dopóki nie włączy się `hw-module switch 1 upoe-plus`!'
        },
        'c9k-poe-probe-portcfg': {
          label: 'Zweryfikuj konfigurację `power inline` portu i budżet modułu',
          analysis:
            'Potwierdzenie: oprócz wyłączonego LLDP i trybu 802.3at port `Gi1/0/12` ma stary limit **`power inline auto max 30000`** (`30W`)!'
        },
        'c9k-poe-probe-cable': {
          label: 'Wykonaj test kabla TDR na `Gi1/0/12`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): TDR chwilowo rozłącza link, a wszystkie 4 pary Cat6A są sprawne; `Alt-A,B: on, off` wynika z limitów przełącznika.'
        },
        'c9k-poe-probe-capwap': {
          label: 'Sprawdź CAPWAP i DHCP Option 43 dla VLAN punktów AP',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): tunel CAPWAP działa poprawnie, lecz sam WLC pokazuje przydział tylko `25.5W` ze switcha.'
        }
      },
      stage3Hypotheses: {
        'c9k-poe-hyp-1': {
          label: 'Wyłączony `lldp run`, brak aktywacji `hw-module switch <n> upoe-plus` (domyślne 2-parowe `802.3at`) oraz limit `max 30000` ograniczyły AP do `25.5W`, wymuszając tryb `2x2` bez `6 GHz`.',
          feedback: 'Potwierdzone przez `show power inline Gi1/0/12 detail` (`Power Negotiation Used: None`, `Alt-A,B: on, off`, `25.5W`) oraz brak LLDP / `upoe-plus`.'
        },
        'c9k-poe-hyp-2': {
          label: 'Okablowanie Cat6A ma przerwane pary C/D.',
          feedback: 'Obalone: wszystkie 4 pary są sprawne, a przełącznik nawet nie rozpoczął negocjacji 4-parowej 802.3bt przez tryb `802.3at`, `max 30000` i brak LLDP.'
        },
        'c9k-poe-hyp-3': {
          label: '`C9300-48U` maksymalnie podaje 30W i wymaga zewnętrznego zasilacza.',
          feedback: 'Obalone: `C9300-48U` obsługuje `60W` UPOE / `802.3bt` Type 3 po włączeniu LLDP i `upoe-plus`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-poe-act-safe': {
            label: 'Natychmiast włącz **`lldp run`** bez restartu i usuń limit `power inline auto max 30000`, zaplanuj okno serwisowe na **`hw-module switch <n> upoe-plus`** (polecenie restartuje moduł/przełącznik `<n>`!), przeładuj port `Gi1/0/12` (`shut`/`no shut`) i potwierdź `IEEE 802.3bt LLDP` (`Alt-A,B: on, on`, `45W+`).',
            feedback: 'Poprawna naprawa: odblokowuje negocjację LLDP TLV bez przestoju, bezpiecznie planuje wymuszony restart modułu przy `upoe-plus` i przywraca pełne `4x4` + `6 GHz`.'
          },
          'c9k-poe-act-upoeplus-live': {
            label: 'Wpisz `hw-module switch 1 upoe-plus` od razu w godzinach pracy na całym stosie.',
            feedback: 'Nieplanowana awaria: komenda `hw-module switch <n> upoe-plus` natychmiast restartuje wybrany przełącznik!'
          },
          'c9k-poe-act-static-blind': {
            label: 'Zostaw `lldp run` wyłączony i wpisz `power inline static max 60000` bez `upoe-plus`.',
            feedback: 'Nieskuteczne: nowoczesne AP 802.3bt wymagają potwierdzenia mocy przez LLDP/CDP TLV przed uruchomieniem łańcuchów `4x4` i `6 GHz`.'
          }
        },
        preconditions: [
          'Zweryfikuj zapas PoE (`show power inline` / `show stack-power`), aby zapewnić do `60W` na każdy AP.',
          'Zaplanuj okno serwisowe przed wpisaniem `hw-module switch <n> upoe-plus`, gdyż powoduje ono restart przełącznika `<n>`.'
        ],
        riskWarning: 'Wykonanie `hw-module switch <n> upoe-plus` natychmiast przeładowuje jednostkę `<n>`! Zawsze sprawdzaj także aktywność `lldp run` i usuwaj stare limity `max 30000` z portów Wi-Fi 6E/7.'
      }
    }
  );

  // 66. c9k-sim-copp-punt-high-cpu
  reg(
    'c9k-sim-copp-punt-high-cpu',
    {
      title: '96% CPU на Catalyst 9300 через пакети IP Options / TTL=1 та голодування OSPF/LACP у CoPP',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 UADP / CoPP',
      stage1: {
        ticketSummary:
          'Рівень L3-стеку `C9300-L3-02` підскочив до `96%` CPU, SSH-сесії рвуться по таймауту, а сусідства OSPF (`Vlan100`) і `Po1` LACP почали флапати — попри те, що завантаження каналів становить лише `9%`.',
        reportedTopology:
          '`C9300-L3-02` (ASIC UADP 2.0, увімкнений CoPP `system-cpp-policy`), що маршрутизує SVI (`10.20.0.0/16`) та має LACP `Po1` + OSPF Area 0 до `C9500-CORE-01`.',
        initialConstraints:
          'Поверніть стабільність SSH, OSPF і LACP негайно, НЕ знімаючи `service-policy input system-cpp-policy` з `control-plane`.'
      },
      stage2Probes: {
        'c9k-copp-probe-fed': {
          label: 'Перевірити процеси `fed` CPU, причини апаратного пантингу (FED punt cause) і черги CoPP',
          analysis:
            'Високосигнальний доказ: ASIC `UADP` не пересилає апаратно пакети з **IPv4 Options** або **`TTL=1`**, скидаючи `8,700+ pps` у CPU (`fed_main_event` + `iosd` = `96%`), що переповнює полісери CoPP і душить кадри OSPF та LACP!'
        },
        'c9k-copp-probe-epc': {
          label: 'Зняти безпечний дамп пантів control-plane через EPC (`monitor capture ... control-plane in`)',
          analysis:
            'Підтвердження: обмежений EPC на control-plane точно виявляє скомпрометований/збійний хост `10.20.44.88` на порту `Gi2/0/19`, що генерує потік пакетів із IP-опціями та `TTL=1`.'
        },
        'c9k-copp-probe-optics': {
          label: 'Перевірити оптичні рівні DOM і L1-помилки на `Po1`',
          analysis:
            'Марна проба (+6 хв MTTR): оптика чиста (`0 CRC`); `Po1` LACP падав лише через затримку обробки LACPDU при `96%` CPU.'
        },
        'c9k-copp-probe-mem': {
          label: 'Перевірити пули оперативної памʼяті DRAM',
          analysis:
            'Марна проба (+7 хв MTTR): памʼять зайнята лише на `42%`; проблема суто у флуді пантів `IPv4 Options` та `TTL=1`.'
        }
      },
      stage3Hypotheses: {
        'c9k-copp-hyp-1': {
          label: 'Хост `10.20.44.88` (`Gi2/0/19`) шле потік `IPv4 Options` та `TTL=1`, які UADP примусово відправляє на CPU (`96%`), перевантажуючи черги CoPP та зриваючи OSPF і LACP.',
          feedback: 'Підтверджено `show platform software fed ... punt cause summary` (`+48k` IPv4 Options, `+39k` TTL Expired), дропами CoPP і захопленням EPC.'
        },
        'c9k-copp-hyp-2': {
          label: 'ASIC UADP вийшов з ладу та переключив увесь транзитний трафік на CPU.',
          feedback: 'Спростовано: звичайний транзит іде апаратно (`9%`), панти генерують лише пакети-винятки з `10.20.44.88`.'
        },
        'c9k-copp-hyp-3': {
          label: 'Таймери OSPF Hello (`10s`) занадто агресивні для CoPP Catalyst 9300.',
          feedback: 'Спростовано: стандартні таймери 10s/40s впали лише через 96% голодування процесора.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-copp-act-safe': {
            label: 'Ізолювати/вимкнути проблемний порт `Gi2/0/19` (і активувати глобальний **`ip options drop`** в апаратурі UADP), зміцнити SVI (`no ip redirects`, `no ip unreachables`, `no ip proxy-arp`), усунути петлю маршрутизації для `TTL=1` та зберегти CoPP `system-cpp-policy`, перевіривши падіння CPU `< 10%`.',
            feedback: 'Правильне рішення: відсікає шкідливий потік ще в апаратурі до CPU, миттєво знижує завантаження CPU і повертає стабільність OSPF/LACP.'
          },
          'c9k-copp-act-nocopp': {
            label: 'Видалити `service-policy input system-cpp-policy` з `control-plane`, щоб CoPP не відкидав OSPF/LACP.',
            feedback: 'Критична аварія: зняття CoPP пускає увесь шторм пантів прямо на `iosd`, повністю валячи стек!'
          },
          'c9k-copp-act-raise-swfwd': {
            label: 'Підняти ліміт `system-cpp-police-sw-forward` до `65000 pps`, не чіпаючи `Gi2/0/19`.',
            feedback: 'Погіршує ситуацію: пропускає ще більше сміттєвого трафіку у вже перевантажений на `96%` процесор.'
          }
        },
        preconditions: [
          'Одразу після аналізу видаліть буфер захоплення (`no monitor capture CPU_PUNT`), щоб звільнити памʼять.',
          'Перевірте `show ip route 172.16.200.99`, щоб переконатися у відсутності L3-петлі маршрутизації.'
        ],
        riskWarning: 'Ніколи не знімайте `service-policy input system-cpp-policy` під час високого CPU і не вмикайте консольний `debug` при `95%+` завантаженні — користуйтесь обмеженим EPC `control-plane in` та апаратним фільтруванням (`ip options drop`).'
      }
    },
    {
      title: '96% CPU na Catalyst 9300 przez zalew IP Options / TTL=1 głodzący OSPF/LACP w CoPP',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 UADP / CoPP',
      stage1: {
        ticketSummary:
          'Stos warstwy L3 `C9300-L3-02` skoczył do `96%` CPU, sesje SSH zrywają się po czasie oczekiwania, a sąsiedztwa OSPF (`Vlan100`) i LACP `Po1` zaczęły flapować — mimo zaledwie `9%` obciążenia łącz.',
        reportedTopology:
          '`C9300-L3-02` (ASIC UADP 2.0 z aktywnym CoPP `system-cpp-policy`) obsługujący SVI (`10.20.0.0/16`) i połączony przez LACP `Po1` + OSPF Area 0 z `C9500-CORE-01`.',
        initialConstraints:
          'Przywróć stabilność SSH, OSPF i LACP natychmiast, NIE usuwając `service-policy input system-cpp-policy` z `control-plane`.'
      },
      stage2Probes: {
        'c9k-copp-probe-fed': {
          label: 'Sprawdź obciążenie `fed` CPU, przyczyny sprzętowego puntu (FED punt cause) i kolejki CoPP',
          analysis:
            'Kluczowy dowód: układ `UADP` nie przełącza sprzętowo pakietów z **IPv4 Options** ani **`TTL=1`**, kierując `8,700+ pps` prosto na CPU (`fed_main_event` + `iosd` = `96%`), co przepełnia kolejki CoPP i głodzi pakiety kontrolne OSPF oraz LACP!'
        },
        'c9k-copp-probe-epc': {
          label: 'Przechwyć bezpiecznie ramki kierowane do CPU przez EPC (`monitor capture ... control-plane in`)',
          analysis:
            'Potwierdzenie: ograniczony bufor EPC na `control-plane` precyzyjnie wskazuje stację `10.20.44.88` na porcie `Gi2/0/19`, wysyłającą strumień pakietów IP Options i `TTL=1`.'
        },
        'c9k-copp-probe-optics': {
          label: 'Sprawdź poziomy optyczne DOM i błędy L1 na `Po1`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): światłowody są czyste (`0 CRC`); `Po1` LACP odpada wyłącznie przez opóźnienia przetwarzania LACPDU przy `96%` CPU.'
        },
        'c9k-copp-probe-mem': {
          label: 'Sprawdź zużycie pamięci DRAM przełącznika',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): pamięć zajęta w `42%`; usterką jest czysto zalanie CPU przez `IPv4 Options` i `TTL=1`.'
        }
      },
      stage3Hypotheses: {
        'c9k-copp-hyp-1': {
          label: 'Host `10.20.44.88` (`Gi2/0/19`) generuje zalew pakietów `IPv4 Options` i `TTL=1`, które UADP musi wysyłać do CPU (`96%`), wysycając CoPP i odcinając OSPF oraz LACP.',
          feedback: 'Potwierdzone przez `show platform software fed ... punt cause summary` (`+48k` IPv4 Options, `+39k` TTL Expired), odrzuty CoPP oraz zrzut EPC.'
        },
        'c9k-copp-hyp-2': {
          label: 'Układ UADP uległ awarii i przełącza cały ruch tranzytowy programowo.',
          feedback: 'Obalone: normalny ruch tranzytowy jest przełączany sprzętowo (`9%`), a na CPU trafiają jedynie wyjątki z `10.20.44.88`.'
        },
        'c9k-copp-hyp-3': {
          label: 'Czasy OSPF Hello (`10s`) są zbyt krótkie dla CoPP w Catalyst 9300.',
          feedback: 'Obalone: standardowe timery 10s/40s padły wyłącznie przez `96%` głodzenie procesora.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-copp-act-safe': {
            label: 'Odizoluj/wyłącz wadliwy port `Gi2/0/19` (i włącz sprzętowe odrzucanie opcji IP **`ip options drop`** w UADP), utwardź SVI (`no ip redirects`, `no ip unreachables`, `no ip proxy-arp`), usuń ewentualną pętlę L3 dla `TTL=1` oraz zachowaj `system-cpp-policy`, weryfikując spadek CPU `< 10%`.',
            feedback: 'Poprawna naprawa: zatrzymuje burzę w sprzęcie zanim trafi na CPU, zbija obciążenie procesora i przywraca stabilność OSPF/LACP.'
          },
          'c9k-copp-act-nocopp': {
            label: 'Usuń `service-policy input system-cpp-policy` z `control-plane`, aby CoPP nie odrzucał OSPF/LACP.',
            feedback: 'Katastrofa: wyłączenie CoPP wpuści cały strumień `IPv4 Options` i `TTL=1` bez limitu do `iosd`, zawieszając cały stos!'
          },
          'c9k-copp-act-raise-swfwd': {
            label: 'Podnieś limit `system-cpp-police-sw-forward` do `65000 pps` bez odcięcia `Gi2/0/19`.',
            feedback: 'Pogarsza awarię: wpuszcza 65 tysięcy śmieciowych pakietów na sekundę do już zatkanego na `96%` CPU.'
          }
        },
        preconditions: [
          'Po zakończeniu analizy natychmiast usuń zrzut EPC (`no monitor capture CPU_PUNT`), aby zwolnić pamięć.',
          'Sprawdź `show ip route 172.16.200.99`, aby wykluczyć pętlę routingu L3 powodującą wygasanie `TTL=1`.'
        ],
        riskWarning: 'Nigdy nie usuwaj `service-policy input system-cpp-policy` pod wysokim CPU i nie uruchamiaj gadatliwego `debug` przy `95%+` obciążenia — używaj ograniczonego EPC `control-plane in` oraz sprzętowego `ip options drop`.'
      }
    }
  );

  // 67. c9k-sim-tcam-sdm-ipv4-acl-exhaustion
  reg(
    'c9k-sim-tcam-sdm-ipv4-acl-exhaustion',
    {
      title: 'Вичерпання TCAM Security ACL на Catalyst 9200L UADP 2.0 Mini (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9200L IOS-XE 17.12 TCAM / FED',
      stage1: {
        ticketSummary:
          'Одразу після розгортання корпоративного ACL на 450 рядків (`ACL_CORP_STRICT`) на 12 SVI/портах комутатора доступу `C9200L-ACC-11` syslog заповнився помилками `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`, нові VLAN втратили трафік, а CPU підскочив.',
        reportedTopology:
          '`C9200L-48P-4X` (ASIC UADP 2.0 Mini, фіксований шаблон SDM) із 12 VLAN доступу та `ip access-group ACL_CORP_STRICT in/out`, накоченими з шаблону для старших Catalyst 9300.',
        initialConstraints:
          'Відновіть апаратну комутацію та нуль помилок `FMFP` Object Manager без повної відмови від фільтрації.'
      },
      stage2Probes: {
        'c9k-tcam-probe-util': {
          label: 'Перевірити заповнення UADP TCAM, ліміти SDM і помилки Object Manager (`f0 statistics`)',
          analysis:
            'Високосигнальний доказ: Catalyst **9200L** базується на **UADP 2.0 Mini** із вузьким фіксованим TCAM `Security ACL IPv4` (~1,536 записів)! Неагрегований 450-рядковий ACL із L4-діапазонами портів на кількох SVI забив Security TCAM на `100.0%`, залишивши `482` `Error-objects`, які не можуть завантажитися в ASIC!'
        },
        'c9k-tcam-probe-sdm': {
          label: 'Перевірити `show sdm prefer`, зведення ACL та логи `FMFP`',
          analysis:
            'Підтвердження: `C9200L` має фіксований шаблон SDM (`не можна` розширити Security TCAM командою `sdm prefer` на відміну від C9300/C9500).'
        },
        'c9k-tcam-probe-stp': {
          label: 'Перевірити Spanning Tree та інтерфейс аплінка `Te1/1/1`',
          analysis:
            'Марна проба (+6 хв MTTR): лінки L1/L2 у нормі; проблема суто в переповненні TCAM на UADP 2.0 Mini.'
        },
        'c9k-tcam-probe-flash': {
          label: 'Перевірити вільне місце на `flash:` та інсталяційні пакети',
          analysis:
            'Марна проба (+7 хв MTTR): обʼєм флеш-памʼяті не впливає на апаратні таблиці TCAM.'
        }
      },
      stage3Hypotheses: {
        'c9k-tcam-hyp-1': {
          label: 'Неагрегований 450-рядковий ACL із діапазонами портів на багатьох SVI переповнив вузький `Security ACL` TCAM (`1536/1536`) на UADP 2.0 Mini у C9200L, викликавши `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` та `482` помилки Object Manager.',
          feedback: 'Підтверджено `show platform hardware fed ... tcam utilization` (`100.0%`) і `show platform software object-manager ... statistics` (`Error-objects: 482`).'
        },
        'c9k-tcam-hyp-2': {
          label: 'Оператор забув виконати `sdm prefer security` і перезавантажити Catalyst 9200L.',
          feedback: 'Спростовано архітектурою `C9200L`: на UADP 2.0 Mini шаблон SDM фіксований і не перерозподіляє памʼять під великі Security ACL.'
        },
        'c9k-tcam-hyp-3': {
          label: 'Таблиця MAC-адрес переповнилася й зупинила завантаження обʼєктів `FMFP`.',
          feedback: 'Спростовано: MAC/Routing TCAM зайнятий лише на `15.1%`, тоді як `Security ACL IPv4` забитий на `100.0%`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-tcam-act-safe': {
            label: 'Негайно зняти перевантажений `ACL_CORP_STRICT` із проблемних SVI/портів для очищення `Error-objects`, стиснути правила за допомогою супермереж CIDR та `object-group` (утримуючи `< 65%` TCAM 9200L) або винести детальні L4-політики вище на `C9500`/NGFW, і перевірити `Error-objects: 0`.',
            feedback: 'Правильне рішення: негайно знімає розсинхронізацію ASIC, уміщує базову фільтрацію у бюджет UADP 2.0 Mini й переносить важку L4-логіку на відповідний вузол.'
          },
          'c9k-tcam-act-reload': {
            label: 'Перезавантажити `C9200L-ACC-11` без скорочення 450-рядкового ACL.',
            feedback: 'Не спрацює: після старту IOS-XE спробує залити той самий ACL в 1536-рядковий TCAM і знову впаде з `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`!'
          },
          'c9k-tcam-act-sdm': {
            label: 'Спробувати змінити `sdm prefer security` та проігнорувати `Error-objects`.',
            feedback: 'Неприпустимо: UADP 2.0 Mini не підтримує розширення Security TCAM, а `Error-objects` залишають порти без апаратної фільтрації чи з тихими дропами.'
          }
        },
        preconditions: [
          'Збережіть знімок поточних привʼязок ACL (`show running-config | section interface Vlan|access-list`).',
          'Памʼятайте: оператори `range`/`gt`/`lt` на портах TCP/UDP споживають додаткові апаратні маски LOU/TCAM в UADP — оптимізуйте їх або переносьте на NGFW.'
        ],
        riskWarning: 'Ніколи не накатуйте шаблони ACL від C9300/C9500 на `Catalyst 9200L` (UADP 2.0 Mini) без перевірки `tcam utilization` (`Security ACL < 75%` і `Error-objects == 0`).'
      }
    },
    {
      title: 'Wyczerpanie TCAM Security ACL na Catalyst 9200L UADP 2.0 Mini (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9200L IOS-XE 17.12 TCAM / FED',
      stage1: {
        ticketSummary:
          'Natychmiast po wdrożeniu korporacyjnej listy ACL na 450 linii (`ACL_CORP_STRICT`) na 12 interfejsach SVI/portach przełącznika `C9200L-ACC-11` syslog zalały błędy `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`, nowe VLAN straciły ruch, a CPU wzrosło.',
        reportedTopology:
          '`C9200L-48P-4X` (ASIC UADP 2.0 Mini, stały profil SDM) obsługujący 12 VLAN dostępowych z `ip access-group ACL_CORP_STRICT in/out` skopiowanym z szablonu Catalyst 9300.',
        initialConstraints:
          'Przywróć czystą obsługę sprzętową i zero błędów `FMFP` Object Manager bez rezygnacji z ochrony sieci.'
      },
      stage2Probes: {
        'c9k-tcam-probe-util': {
          label: 'Sprawdź zajętość TCAM UADP, limity SDM i błędy Object Manager (`f0 statistics`)',
          analysis:
            'Kluczowy dowód: Catalyst **9200L** ma układ **UADP 2.0 Mini** z płytką, stałą pamięcią TCAM `Security ACL IPv4` (~1,536 wpisów)! Rozbudowana lista 450 reguł z zakresami portów L4 na wielu SVI wysyciła TCAM w `100.0%`, zostawiając `482` `Error-objects` bez wgrania do ASIC!'
        },
        'c9k-tcam-probe-sdm': {
          label: 'Zweryfikuj `show sdm prefer`, podsumowanie ACL i logi `FMFP`',
          analysis:
            'Potwierdzenie: `C9200L` ma stały szablon SDM (nie można powiększyć Security TCAM przez `sdm prefer`, w przeciwieństwie do C9300/C9500).'
        },
        'c9k-tcam-probe-stp': {
          label: 'Sprawdź Spanning Tree oraz stan uplinku `Te1/1/1`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): łącza L1/L2 działają normalnie; problemem jest wyczerpanie TCAM w UADP 2.0 Mini.'
        },
        'c9k-tcam-probe-flash': {
          label: 'Sprawdź wolne miejsce na `flash:` i pakiety Install Mode',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): przestrzeń flash nie ma wpływu na sprzętowe tablice TCAM.'
        }
      },
      stage3Hypotheses: {
        'c9k-tcam-hyp-1': {
          label: 'Nieskondensowana lista 450 reguł ACL z zakresami portów na wielu SVI wyczerpała płytki `Security ACL` TCAM (`1536/1536`) w UADP 2.0 Mini na C9200L, generując `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` i `482` błędy Object Managera.',
          feedback: 'Potwierdzone przez `show platform hardware fed ... tcam utilization` (`100.0%`) oraz `show platform software object-manager ... statistics` (`Error-objects: 482`).'
        },
        'c9k-tcam-hyp-2': {
          label: 'Administrator zapomniał wykonać `sdm prefer security` i zrestartować Catalyst 9200L.',
          feedback: 'Obalone architekturą `C9200L`: układ UADP 2.0 Mini ma sztywną alokację SDM bez profilu rozszerzonego Security ACL.'
        },
        'c9k-tcam-hyp-3': {
          label: 'Przepełnienie tablicy MAC zatrzymało pobieranie obiektów `FMFP`.',
          feedback: 'Obalone: TCAM MAC/Routing jest zajęty tylko w `15.1%`, podczas gdy `Security ACL IPv4` osiągnął `100.0%`.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-tcam-act-safe': {
            label: 'Natychmiast odepnij przepełnioną `ACL_CORP_STRICT` z zajętych SVI/portów, aby wyczyścić `Error-objects`, skonsoliduj reguły przez supernety CIDR i `object-group` (mieszcząc się w `< 65%` TCAM 9200L) lub przenieś szczegółowe reguły L4 wyżej na `C9500`/NGFW i potwierdź `Error-objects: 0`.',
            feedback: 'Poprawna naprawa: odzyskuje synchronizację ASIC, mieści lekkie filtrowanie brzegowe w UADP 2.0 Mini i przenosi ciężkie ACL L4 na właściwy poziom.'
          },
          'c9k-tcam-act-reload': {
            label: 'Przeładuj `C9200L-ACC-11` bez skracania listy 450 reguł ACL.',
            feedback: 'Nieskuteczne: po starcie IOS-XE ponownie spróbuje zapisać tę samą listę do 1536-wpisowego TCAM i powtórzy `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`!'
          },
          'c9k-tcam-act-sdm': {
            label: 'Użyj `sdm prefer security` i zignoruj `Error-objects`.',
            feedback: 'Niewykonalne na C9200L: stały SDM UADP 2.0 Mini nie rozszerza TCAM, a `Error-objects` powodują ciche odrzucenia lub obejście ACL.'
          }
        },
        preconditions: [
          'Zabezpiecz kopię aktualnych przypisań ACL (`show running-config | section interface Vlan|access-list`).',
          'Pamiętaj, że operatory `range`/`gt`/`lt` dla portów TCP/UDP zużywają dodatkowe zasoby LOU/TCAM w układach UADP — agreguj je lub przenieś na NGFW.'
        ],
        riskWarning: 'Nigdy nie wdrażaj szablonów ACL klasy C9300/C9500 bezpośrednio na `Catalyst 9200L` (UADP 2.0 Mini) bez weryfikacji `tcam utilization` (`Security ACL < 75%` i `Error-objects == 0`).'
      }
    }
  );

  // 68. c9k-sim-microburst-speed-stepdown
  reg(
    'c9k-sim-microburst-speed-stepdown',
    {
      title: 'Мікросплески на переході 100G->10G: приховані хвостові дропи за 18% середнього SNMP',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 QoS / Buffers',
      stage1: {
        ticketSummary:
          'Реплікація БД і дзвінки Microsoft Teams крізь `C9500-AGG-01` із 100G інтерфейсу сховища (`Hu1/0/1`) на 10G аплінк філії (`Te1/0/5`) страждають від хронічних ретрансмісій TCP і обривів звуку — хоча 5-хвилинний графік SNMP показує всього `1.8 Gbps` (`18%`).',
        reportedTopology:
          'Сервери DC (`100G` `Hu1/0/1`) -> `C9500-AGG-01` (спільний буфер UADP) -> `10G` лінк (`Te1/0/5`) зі стандартними буферами Catalyst 9500.',
        initialConstraints:
          'Усуньте втрати пакетів на `Te1/0/5` без погіршення голосу реального часу і без розриву живого трафіку.'
      },
      stage2Probes: {
        'c9k-mb-probe-fed-qos': {
          label: 'Перевірити апаратну статистику черг (`Enqueue-TH0/TH1/TH2`) і буфери на `Te1/0/5`',
          analysis:
            'Високосигнальний доказ: класичний **хвостовий дроп мікросплеску 100G->10G**! 5-хвилинне опитування SNMP усереднює трафік до `1.8 Gbps` (`18%`), повністю приховуючи 8–15-мілісекундні залпи `100G`, які переповнюють стандартний буфер `Softmax 100` черги 2 до порогу **`Enqueue-TH2`** (`1,482,900` дропів)!'
        },
        'c9k-mb-probe-policymap': {
          label: 'Перевірити політику черг QoS та пріоритизацію голосу на `Te1/0/5`',
          analysis:
            'Підтвердження: не налаштовано ні `qos queue-softmax-multiplier`, ні вихідний `policy-map` із `priority level 1` для Teams (`DSCP EF`), тож трафік голосу втрачався разом із даними у спільній черзі.'
        },
        'c9k-mb-probe-crc': {
          label: 'Перевірити DOM-оптику та помилки CRC на `Hu1/0/1` і `Te1/0/5`',
          analysis:
            'Марна проба (+6 хв MTTR): `0 CRC`; скидання — виключно `Total output drops` (`Enqueue-TH2`) через перепад швидкості 10:1.'
        },
        'c9k-mb-probe-cpu': {
          label: 'Перевірити завантаження CPU і лічильники CoPP',
          analysis:
            'Марна проба (+7 хв MTTR): втрати відбуваються суто у вихідних буферах UADP на `Te1/0/5`, а не на CPU.'
        }
      },
      stage3Hypotheses: {
        'c9k-mb-hyp-1': {
          label: 'Стиснення потоку 100G->10G створює мілісекундні мікросплески, які переповнюють стандартні пороги `Softmax 100` черги 2 (`Enqueue-TH2` дропи) і бʼють по непріоритезованому голосу, лишаючись невидимими для 5-хв SNMP.',
          feedback: 'Підтверджено `show platform hardware fed ... qos queue stats` (`1,482,900` дропів `Enqueue-TH2` на Queue 2 при середньому трафіку `18%`).'
        },
        'c9k-mb-hyp-2': {
          label: 'Насичення вхідної оптики на `Hu1/0/1` скидає кадри до комутації.',
          feedback: 'Спростовано: на `Hu1/0/1` нуль вхідних втрат; усі дропи на виході `Te1/0/5` `Enqueue-TH2`.'
        },
        'c9k-mb-hyp-3': {
          label: 'Невідповідність дуплексу (`half-duplex`) на `Te1/0/5` обмежує швидкість.',
          feedback: 'Спростовано: 10G-оптика працює лише у full-duplex (`0` колізій / `0 CRC`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-mb-act-safe': {
            label: 'Збільшити динамічний спільний буфер ASIC через **`qos queue-softmax-multiplier 1200`** І застосувати вихідну політику QoS на `Te1/0/5` (`priority level 1` для `DSCP EF` + розширений `queue-buffers ratio` для даних, поєднуючи з апгрейдом до `2x10G`/`25G` або TCP pacing, якщо сплески затяжні), і перевірити зупинку `Enqueue-TH2`.',
            feedback: 'Правильне інженерне рішення: миттєво захищає голос у LLQ, поглинає мілісекундні мікросплески `100G->10G` розширеним буфером Softmax та усуває хронічні втрати.'
          },
          'c9k-mb-act-pause': {
            label: 'Увімкнути `flowcontrol receive on` / `send on` (`802.3x PAUSE`) на `Te1/0/5` і `Hu1/0/1`.',
            feedback: 'Небезпечний антипатерн: кадри `PAUSE` блокують усю чергу на 100G порту (Head-of-Line blocking), гальмуючи голос і сусідні порти!'
          },
          'c9k-mb-act-police-1g': {
            label: 'Повісити жорсткий `police 1000000000` (`1G`) на вхід `Hu1/0/1`.',
            feedback: 'Знищує пропускну здатність `100G` сховища до всіх інших портів без буферизації сплесків.'
          }
        },
        preconditions: [
          'Памʼятайте: `qos queue-softmax-multiplier 1200` діє глобально на спільний буфер ASIC UADP.',
          'Перевірте збереження DSCP (`EF 46` для Teams) від джерела до комутатора.'
        ],
        riskWarning: 'Буфери `softmax` поглинають короткі мілісекундні мікросплески (`10–30 ms`), але не тривале перевантаження `>10 Gbps`! При затяжних сплесках поєднуйте тюнінг буферів із розширенням каналу (`2x10G` LACP / `25G`) або серверним TCP pacing.'
      }
    },
    {
      title: 'Mikroskoki na przejściu 100G->10G: odrzuty ogonowe ukryte pod 18% średniej SNMP',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9500 IOS-XE 17.12 QoS / Buffers',
      stage1: {
        ticketSummary:
          'Replikacja baz danych i połączenia Microsoft Teams przechodzące przez `C9500-AGG-01` z łącza 100G (`Hu1/0/1`) na uplink 10G (`Te1/0/5`) mają ciągłe retransmisje TCP i zaniki głosu — mimo że 5-minutowy wykres SNMP pokazuje spokojne `1.8 Gbps` (`18%`).',
        reportedTopology:
          'Serwery DC (`100G` `Hu1/0/1`) -> `C9500-AGG-01` (współdzielony bufor UADP) -> łącze `10G` (`Te1/0/5`) z domyślnymi progami buforowania Catalyst 9500.',
        initialConstraints:
          'Wyeliminuj odrzuty pakietów na `Te1/0/5` bez pogarszania jakości głosu i bez przerywania aktywnego ruchu.'
      },
      stage2Probes: {
        'c9k-mb-probe-fed-qos': {
          label: 'Sprawdź sprzętowe statystyki kolejek (`Enqueue-TH0/TH1/TH2`) oraz konfigurację buforów `Te1/0/5`',
          analysis:
            'Kluczowy dowód: klasyczny **odrzut ogonowy mikroskoku 100G->10G**! 5-minutowe próbkowanie SNMP uśrednia ruch do `1.8 Gbps` (`18%`), całkowicie maskując 8–15-milisekundowe salwy `100G`, które przepełniają domyślny bufor `Softmax 100` kolejki 2 aż do **`Enqueue-TH2`** (`1,482,900` odrzutów)!'
        },
        'c9k-mb-probe-policymap': {
          label: 'Sprawdź politykę kolejkowania QoS i priorytetyzację głosu na `Te1/0/5`',
          analysis:
            'Potwierdzenie: brak `qos queue-softmax-multiplier` i wyjściowej mapy `policy-map` z `priority level 1` dla Teams (`DSCP EF`), więc pakiety głosowe ginęły razem z danymi we wspólnej kolejce.'
        },
        'c9k-mb-probe-crc': {
          label: 'Zweryfikuj optykę DOM i liczniki błędów CRC na `Hu1/0/1` i `Te1/0/5`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): optyka jest idealna (`0 CRC`); straty to wyłącznie `Total output drops` (`Enqueue-TH2`) przy zwężeniu pasma 10:1.'
        },
        'c9k-mb-probe-cpu': {
          label: 'Sprawdź użycie CPU i liczniki CoPP',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): straty zachodzą w buforach wyjściowych UADP na `Te1/0/5`, a nie na CPU.'
        }
      },
      stage3Hypotheses: {
        'c9k-mb-hyp-1': {
          label: 'Zwężenie prędkości 100G->10G powoduje milisekundowe mikroskoki przepełniające domyślne progi `Softmax 100` kolejki 2 (`Enqueue-TH2`) oraz przycinające nieuprzywilejowany ruch głosowy, niewidoczne na wykresach 5-min SNMP.',
          feedback: 'Potwierdzone przez `show platform hardware fed ... qos queue stats` (`1,482,900` odrzutów `Enqueue-TH2` na Queue 2 przy średniej `18%`).'
        },
        'c9k-mb-hyp-2': {
          label: 'Wysycenie optyki wejściowej na `Hu1/0/1` odrzuca ramki przed przełączeniem.',
          feedback: 'Obalone: `Hu1/0/1` ma zero strat wejściowych; wszystkie odrzuty powstają na wyjściu `Te1/0/5` `Enqueue-TH2`.'
        },
        'c9k-mb-hyp-3': {
          label: 'Niezgodność dupleksu (`half-duplex`) na `Te1/0/5` dławi pasmo.',
          feedback: 'Obalone: światłowód 10G działa wyłącznie w full-duplex (`0` kolizji / `0 CRC`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-mb-act-safe': {
            label: 'Zwiększ dynamiczną pulę współdzielonych buforów ASIC poleceniem **`qos queue-softmax-multiplier 1200`** ORAZ wdróż wyjściową politykę QoS na `Te1/0/5` (`priority level 1` dla `DSCP EF` + większy `queue-buffers ratio` dla ruchu masowego, planując rozbudowę do `2x10G`/`25G` lub pacing TCP przy dłuższych seriach) i potwierdź zatrzymanie `Enqueue-TH2`.',
            feedback: 'Poprawna naprawa: izoluje ruch Teams w LLQ, poszerza buforowanie Softmax dla mikroskoków `100G->10G` i eliminuje przycinanie audio oraz TCP.'
          },
          'c9k-mb-act-pause': {
            label: 'Włącz kontrolę przepływu `802.3x PAUSE` (`flowcontrol receive/send on`) na `Te1/0/5` i `Hu1/0/1`.',
            feedback: 'Niebezpieczny antywzorzec: ramki `PAUSE` zatrzymują cały port 100G (Head-of-Line blocking), zamrażając także ruch głosowy i inne kierunki!'
          },
          'c9k-mb-act-police-1g': {
            label: 'Nałóż sztywny `police 1000000000` (`1G`) na wejściu `Hu1/0/1`.',
            feedback: 'Niszczy przepustowość `100G` macierzy dla wszystkich pozostałych portów bez łagodzenia skoków.'
          }
        },
        preconditions: [
          'Pamiętaj, że `qos queue-softmax-multiplier 1200` dotyczy globalnej puli współdzielonej buforów UADP.',
          'Potwierdź zachowanie znaczników DSCP (`EF 46` dla Teams) na wejściu do przełącznika.'
        ],
        riskWarning: 'Głębsze bufory `softmax` pochłaniają krótkie milisekundowe mikroskoki (`10–30 ms`), lecz nie długotrwałe przeciążenia `>10 Gbps`! Przy ciągłych transferach połącz strojenie buforów z agregacją `2x10G`/upgrade do `25G` lub pacingiem TCP na serwerach.'
      }
    }
  );

  // 69. c9k-sim-xfsu-blocked-8021d-stp
  reg(
    'c9k-sim-xfsu-blocked-8021d-stp',
    {
      title: 'Блокування xFSU на Catalyst 9300 через сусіда 802.1D PVST, оновлення FPGA та малий залишок `flash-2:`',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12/17.15 xFSU',
      stage1: {
        ticketSummary:
          'Заплановане безперебійне оновлення Extended Fast Software Upgrade (**xFSU**) 2-членного стеку `C9300-48P` (`17.12.2` -> `17.15.2`) негайно зірвалося на передперевірці (`activate xfsu` відхилено!), вимагаючи рішення у рамках 30-хвилинного вікна.',
        reportedTopology:
          '2-членний стек `C9300-48P` (`SW1` Active, `SW2` Standby) в Install Mode (`packages.conf`), підключений через `Po1` і `Gi1/0/47` до старого комутатора (`SW-OLD-2960`) на `spanning-tree mode pvst` (802.1D).',
        initialConstraints:
          'Не запускайте неперевірений ребут і не допустіть випадання `SW2` у `V-Mismatch` чи ROMMON через брак памʼяті.'
      },
      stage2Probes: {
        'c9k-xfsu-probe-elig': {
          label: 'Виконати `show xfsu eligibility` і перевірити вільне місце на ВСІХ файлових системах (`dir all-filesystems`)',
          analysis:
            'Високосигнальний доказ: три жорсткі блокери xFSU одночасно! (1) Застаріла топологія **802.1D PVST+** порушує вимоги NSF для xFSU; (2) цільовий реліз `17.15.2` потребує оновлення прошивки **FPGA** (неможливо через xFSU — обовʼязковий звичайний reload-install!); (3) на **`flash-2:`** лишилося лише `920 MB` (< `2400 MB`), що завалить розпаковку на `SW2`!'
        },
        'c9k-xfsu-probe-stp': {
          label: 'Перевірити режим STP на локальному стеку та `install summary`',
          analysis:
            'Підтвердження: сам стек і сусід досі працюють у застарілому `pvst` (802.1D) замість `rapid-pvst`/`mst`, а старі неактивні файли `17.09` ніхто не очищав (`install remove inactive`).'
        },
        'c9k-xfsu-probe-stack': {
          label: 'Перевірити кільце StackWise та пріоритети',
          analysis:
            'Марна проба (+6 хв MTTR): кабелі кільця здорові; xFSU заблокували 802.1D STP, FPGA та `flash-2:`.'
        },
        'c9k-xfsu-probe-boot': {
          label: 'Перевірити змінні завантаження `show boot`',
          analysis:
            'Марна проба (+7 хв MTTR): стек уже працює у валідному Install Mode (`packages.conf`).'
        }
      },
      stage3Hypotheses: {
        'c9k-xfsu-hyp-1': {
          label: 'xFSU заблоковано трьома умовами: активний режим/сусід `802.1D PVST` (xFSU вимагає `rapid-pvst`/`mst`), обовʼязкове оновлення FPGA (виконується лише при звичайному перезавантаженні Install Mode) та `< 1 GB` вільного місця на `flash-2:`.',
          feedback: 'Підтверджено `show xfsu eligibility` (`FAILED` по STP, FPGA та `flash-2:`) і `dir all-filesystems` (`920 MB` вільно на `flash-2:`).'
        },
        'c9k-xfsu-hyp-2': {
          label: '2-членний стек Catalyst 9300 взагалі не підтримує xFSU.',
          feedback: 'Спростовано: C9300 підтримує xFSU після виконання вимог (`rapid-pvst`/`mst`, актуальна FPGA, достатній обсяг flash на всіх учасниках).'
        },
        'c9k-xfsu-hyp-3': {
          label: 'IOS-XE `17.12.2` запущено в Bundle Mode замість Install Mode.',
          feedback: 'Спростовано: `show install summary` і `show boot` підтверджують чистий Install Mode (`packages.conf`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-xfsu-act-safe': {
            label: 'Скасувати `xfsu` у 30-хвилинному безперебійному вікні, запустити **`install remove inactive`** і почистити `flash-2:` (`>= 2.5x` розміру образу на КОЖНОМУ `flash-N:`!), перевести STP з `pvst` на **`rapid-pvst`** узгоджено із сусідами, і виконати плановий стандартний реліз через **`install add file ... activate commit`** (без `xfsu`) у погоджене вікно перезавантаження для оновлення FPGA.',
            feedback: 'Правильна інженерна дисципліна: рятує від напіврозваленого апгрейду, очищує `flash-2:`, оновлює STP і коректно прошиває FPGA стандартним Install Mode.'
          },
          'c9k-xfsu-act-force-reload': {
            label: 'Виконати `install add file ... activate commit` негайно БЕЗ очищення `flash-2:`.',
            feedback: 'Аварійний ризик: `flash-2:` (`920 MB`) не вмістить нові пакети й завалить `SW2` у `V-Mismatch` або ROMMON після перезавантаження!'
          },
          'c9k-xfsu-act-bundle-boot': {
            label: 'Перемкнути `boot system` на `.bin` (`Bundle Mode`) в обхід перевірок xFSU FPGA і STP.',
            feedback: 'Серйозний регрес: Bundle Mode забирає зайву RAM, довше стартує, не підтримує xFSU/auto-upgrade і все одно потребує повного перезавантаження.'
          }
        },
        preconditions: [
          'Перевіряйте `dir all-filesystems` (усі `flash-1:`..`flash-N:`) та `show xfsu eligibility` мінімум за 48 годин до вікна оновлення.',
          'Узгодьте перехід на `spanning-tree mode rapid-pvst` або `mst` на `SW-OLD-2960` та суміжних комутаторах.'
        ],
        riskWarning: 'Ніколи не ігноруйте перевірку `flash-2:`! Однієї перевірки `flash:` недостатньо, бо перевіряється лише Active-комутатор. Оновлення FPGA принципово неможливе через xFSU й завжди вимагає стандартного reload-оновлення.'
      }
    },
    {
      title: 'Blokada xFSU na Catalyst 9300 przez sąsiada 802.1D PVST, aktualizację FPGA i brak miejsca na `flash-2:`',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12/17.15 xFSU',
      stage1: {
        ticketSummary:
          'Zaplanowana bezprzerwowa aktualizacja Extended Fast Software Upgrade (**xFSU**) na 2-członowym stosie `C9300-48P` (`17.12.2` -> `17.15.2`) została natychmiast odrzucona na etapie weryfikacji wstępnej (`activate xfsu` zablokowane!), wymagając decyzji w 30-minutowym oknie.',
        reportedTopology:
          '2-członowy stos `C9300-48P` (`SW1` Active, `SW2` Standby) w trybie Install Mode (`packages.conf`), podłączony przez `Po1` i `Gi1/0/47` do starszego przełącznika (`SW-OLD-2960`) pracującego w `spanning-tree mode pvst` (802.1D).',
        initialConstraints:
          'Nie wymuszaj niezweryfikowanego restartu i nie dopuść do wyrzucenia `SW2` w `V-Mismatch` lub ROMMON z braku miejsca.'
      },
      stage2Probes: {
        'c9k-xfsu-probe-elig': {
          label: 'Uruchom `show xfsu eligibility` i sprawdź wolną przestrzeń na WSZYSTKICH pamięciach (`dir all-filesystems`)',
          analysis:
            'Kluczowy dowód: trzy twarde blokady xFSU jednocześnie! (1) Starszy tryb **802.1D PVST+** łamie wymogi NSF dla xFSU; (2) docelowa wersja `17.15.2` wymaga aktualizacji sprzętowego **FPGA** (niedostępne w xFSU — konieczny zwykły reload Install Mode!); (3) na **`flash-2:`** zostało tylko `920 MB` (< `2400 MB`), co przerwie rozpakowanie na `SW2`!'
        },
        'c9k-xfsu-probe-stp': {
          label: 'Zweryfikuj tryb STP stosu i stan pakietów (`show install summary`)',
          analysis:
            'Potwierdzenie: sam stos oraz sąsiad działają wciąż w `pvst` (802.1D) zamiast `rapid-pvst`/`mst`, a stare nieaktywne pliki `17.09` nie zostały uprzątnięte (`install remove inactive`).'
        },
        'c9k-xfsu-probe-stack': {
          label: 'Sprawdź stan pierścienia StackWise i priorytety członków',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): pierścień StackWise jest sprawny; xFSU zatrzymały 802.1D STP, FPGA oraz `flash-2:`.'
        },
        'c9k-xfsu-probe-boot': {
          label: 'Sprawdź zmienne rozruchowe `show boot`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): stos jest już poprawnie skonfigurowany w Install Mode (`packages.conf`).'
        }
      },
      stage3Hypotheses: {
        'c9k-xfsu-hyp-1': {
          label: 'xFSU jest zablokowane przez trzy niespełnione wymogi: aktywny tryb/sąsiad `802.1D PVST` (xFSU wymaga `rapid-pvst`/`mst`), konieczną aktualizację FPGA (wymagającą standardowego reloadu Install Mode) i `< 1 GB` wolnego miejsca na `flash-2:`.',
          feedback: 'Potwierdzone przez `show xfsu eligibility` (`FAILED` dla STP, FPGA i `flash-2:`) oraz `dir all-filesystems` (`920 MB` wolne na `flash-2:`).'
        },
        'c9k-xfsu-hyp-2': {
          label: 'Stos 2-członowy Catalyst 9300 w ogóle nie obsługuje xFSU.',
          feedback: 'Obalone: Catalyst 9300 wspiera xFSU po spełnieniu wymogów (`rapid-pvst`/`mst`, aktualne FPGA i wolna pamięć flash na każdym członku).'
        },
        'c9k-xfsu-hyp-3': {
          label: 'IOS-XE `17.12.2` działa w trybie Bundle Mode zamiast Install Mode.',
          feedback: 'Obalone: `show install summary` i `show boot` potwierdzają poprawny Install Mode (`packages.conf`).'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-xfsu-act-safe': {
            label: 'Przerwij próbę `xfsu` w krótkim oknie bezprzerwowym, wykonaj **`install remove inactive`** i oczyść **`flash-2:`** (`>= 2.5x` rozmiaru obrazu na KAŻDYM `flash-N:`!), przełącz STP z `pvst` na **`rapid-pvst`** spójnie z sąsiadami oraz zaplanuj standardowe okno reloadu dla **`install add file ... activate commit`** (bez `xfsu`), aby bezpiecznie zaktualizować FPGA.',
            feedback: 'Poprawna dyscyplina wdrożeniowa: zapobiega uszkodzeniu stosu, uwalnia miejsce na `flash-2:`, migruje STP i poprawnie wgrywa FPGA w normalnym Install Mode.'
          },
          'c9k-xfsu-act-force-reload': {
            label: 'Uruchom `install add file ... activate commit` natychmiast BEZ czyszczenia `flash-2:`.',
            feedback: 'Ryzyko awarii: `flash-2:` (`920 MB`) wyczerpie miejsce podczas rozpakowywania i zrzuci `SW2` do `V-Mismatch` lub ROMMON!'
          },
          'c9k-xfsu-act-bundle-boot': {
            label: 'Przestaw `boot system` na surowy plik `.bin` (`Bundle Mode`), aby ominąć testy xFSU FPGA i STP.',
            feedback: 'Poważny regres: Bundle Mode zużywa więcej pamięci RAM, dłużej startuje, wyłącza xFSU/auto-upgrade i i tak wymaga pełnego restartu.'
          }
        },
        preconditions: [
          'Sprawdzaj `dir all-filesystems` (wszystkie `flash-1:`..`flash-N:`) i `show xfsu eligibility` 48h przed oknem zmian.',
          'Potwierdź gotowość `SW-OLD-2960` oraz sąsiadów na przejście na `spanning-tree mode rapid-pvst` lub `mst`.'
        ],
        riskWarning: 'Nigdy nie sprawdzaj wyłącznie `flash:` — weryfikuje ono tylko jednostkę Active, podczas gdy `flash-2:` może cicho paść podczas rozpakowywania. Aktualizacja FPGA nigdy nie działa przez xFSU i wymaga normalnego restartu.'
      }
    }
  );

  // 70. c9k-sim-rommon-boot-loop-recovery
  reg(
    'c9k-sim-rommon-boot-loop-recovery',
    {
      title: 'Блокування Catalyst 9300 у ROMMON після 5 збоїв за 15 хв та застаріла змінна `.bin`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 ROMMON / Boot',
      stage1: {
        ticketSummary:
          'Автономний комутатор доступу `C9300-IDF-09` перестав відповідати після нічних перебоїв електромережі в будівлі. По серійній консолі пристрій застряг на запрошенні ROMMON `switch:` і не завантажує IOS-XE.',
        reportedTopology:
          'Окремий `C9300-24P` під IOS-XE `17.12.4` (раніше оновлений із `17.06.03` в Install Mode), доступний через OOB консоль-сервер.',
        initialConstraints:
          'Поверніть `C9300-IDF-09` у чистий Install Mode (`packages.conf`) без стирання конфігурації (`nvram:`) і без ризику повторної петлі перезавантажень.'
      },
      stage2Probes: {
        'c9k-rom-probe-set': {
          label: 'Перевірити змінні ROMMON (`set`) і вміст флеш-памʼяті (`dir flash:`)',
          analysis:
            'Високосигнальний доказ: дві точні причини! (1) У змінній `BOOT=` першою лишилася застаріла (вже видалена!) згадка **`flash:cat9k_iosxe.17.06.03.SPA.bin`** перед `flash:packages.conf`; (2) після **5 збоїв/ребутів протягом 15 хвилин** (`02:10–02:21`) спрацював захист Catalyst 9300, автоматично виставивши **`MANUAL_BOOT=yes`** і зупинивши автозавантаження в `switch:` ROMMON!'
        },
        'c9k-rom-probe-crashinfo': {
          label: 'Перевірити часові мітки збоїв у `crashinfo:` і цілісність файлів `17.12.04`',
          analysis:
            'Підтвердження: `flash:packages.conf` та всі `.pkg` файли `17.12.04` неушкоджені, а `crashinfo:` містить 5 записів аварійних перезапусків протягом 11 хвилин.'
        },
        'c9k-rom-probe-usb': {
          label: 'Відформатувати локальний `flash:` і готувати USB emergency install',
          analysis:
            'Уникнута пастка (+9 хв MTTR): форматування `flash:` знищило б справні пакети `packages.conf` / `.pkg` і діагностику `crashinfo:` абсолютно даремно!'
        },
        'c9k-rom-probe-tftp': {
          label: 'Налаштувати параметри мережевого TFTP-відновлення в ROMMON',
          analysis:
            'Марна проба (+8 хв MTTR): TFTP не потрібен, коли валідні файли `packages.conf` уже лежать на локальному `flash:`.'
        }
      },
      stage3Hypotheses: {
        'c9k-rom-hyp-1': {
          label: '5 послідовних перезавантажень/збоїв менш ніж за 15 хвилин автоматично ввімкнули захист **`MANUAL_BOOT=yes`** у ROMMON, а в `BOOT=` лишився видалений `.bin` рядок попереду `flash:packages.conf`.',
          feedback: 'Підтверджено командою `set` (`MANUAL_BOOT=yes`, застарілий `BOOT=...17.06.03.SPA.bin`) при збережених `packages.conf`/`.pkg` у `dir flash:` та 5 файлах у `crashinfo:`.'
        },
        'c9k-rom-hyp-2': {
          label: 'Внутрішній SSD flash вийшов з ладу та пошкодив усі образи IOS-XE.',
          feedback: 'Спростовано: `dir flash:` показує неушкоджені `packages.conf` та `.pkg` пакети `17.12.04`.'
        },
        'c9k-rom-hyp-3': {
          label: 'Хтось задав `config-register 0x2142` для пропуску конфігурації.',
          feedback: 'Спростовано: `0x2142` лише пропускає `startup-config` уже після завантаження IOS, тоді як `MANUAL_BOOT=yes` зупиняє систему ще в ROMMON.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-rom-act-safe': {
            label: 'У ROMMON (`switch:`) задати **`BOOT=flash:packages.conf`**, завантажитися (`boot flash:packages.conf`), перевірити причину в `crashinfo:` перед поверненням автозавантаження, а в глобальній конфігурації IOS-XE видалити стару змінну `.bin` (`no boot system`), прописати **`boot system flash:packages.conf`** + **`no boot manual`** і зберегти через `write memory`.',
            feedback: 'Правильне детерміністичне відновлення: повертає комутатор у Install Mode `17.12.4` без втрати файлів, виявляє корінь 5 збоїв у `crashinfo:` та назавжди чистить застарілий `.bin` запис.'
          },
          'c9k-rom-act-emergency-install': {
            label: 'Запустити `emergency-install` або `format flash:` одразу з ROMMON.',
            feedback: 'Надмірна деструктивна дія: стирає працездатні пакети та цінні `crashinfo:` файли без потреби.'
          },
          'c9k-rom-act-leave-manual': {
            label: 'Просто виконати `boot flash:packages.conf` і забути про `no boot manual` та очищення `boot system`.',
            feedback: 'Бомба сповільненої дії: `MANUAL_BOOT=yes` і бита змінна `.bin` лишаться активними, тож на наступному ребуті комутатор знову застрягне в `switch:`!'
          }
        },
        preconditions: [
          'Збережіть вивід `set` і `dir crashinfo:` через консоль до будь-якого очищення змінних ROMMON.',
          'Переконайтеся в стабільності живлення UPS або відсутності софтового багу в `crashinfo:` перед увімкненням `no boot manual`.'
        ],
        riskWarning: 'Catalyst 9000 автоматично ставить `MANUAL_BOOT=yes` після 5 збоїв за 15 хвилин спеціально для зупинки нескінченних циклів падінь! Ніколи не повертайте `no boot manual` наосліп, не перевіривши `crashinfo:` і не прибравши старі `.bin` із `show boot`.'
      }
    },
    {
      title: 'Blokada Catalyst 9300 w ROMMON po 5 restartach w 15 min i nieaktualnej zmiennej `.bin`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 ROMMON / Boot',
      stage1: {
        ticketSummary:
          'Samodzielny przełącznik dostępowy `C9300-IDF-09` przestał odpowiadać po nocnych wahaniach zasilania w budynku. Na konsoli szeregowej urządzenie zatrzymuje się w trybie ROMMON `switch:` zamiast uruchomić IOS-XE.',
        reportedTopology:
          'Samodzielny `C9300-24P` z IOS-XE `17.12.4` (wcześniej zaktualizowany z `17.06.03` w trybie Install Mode), dostępny przez serwer konsolowy OOB.',
        initialConstraints:
          'Przywróć `C9300-IDF-09` do pełnego Install Mode (`packages.conf`) bez kasowania konfiguracji (`nvram:`) i bez wywołania kolejnej pętli restartów.'
      },
      stage2Probes: {
        'c9k-rom-probe-set': {
          label: 'Sprawdź zmienne ROMMON (`set`) oraz zawartość pamięci flash (`dir flash:`)',
          analysis:
            'Kluczowy dowód: dwie dokładne przyczyny! (1) W zmiennej `BOOT=` na pierwszym miejscu pozostał nieaktualny (już usunięty!) wpis **`flash:cat9k_iosxe.17.06.03.SPA.bin`** przed `flash:packages.conf`; (2) po **5 awariach/restartach w ciągu 15 minut** (`02:10–02:21`) zadziałało zabezpieczenie Catalyst 9300, automatycznie ustawiając **`MANUAL_BOOT=yes`** i zatrzymując rozruch w `switch:` ROMMON!'
        },
        'c9k-rom-probe-crashinfo': {
          label: 'Zweryfikuj znaczniki czasu w `crashinfo:` oraz spójność plików `17.12.04`',
          analysis:
            'Potwierdzenie: `flash:packages.conf` i wszystkie pakiety `.pkg` `17.12.04` są nienaruszone, a katalog `crashinfo:` zawiera 5 plików zrzutu awarii w odstępie 11 minut.'
        },
        'c9k-rom-probe-usb': {
          label: 'Sformatuj lokalny `flash:` i przygotuj USB emergency install',
          analysis:
            'Uniknięta pułapka (+9 min MTTR): formatowanie `flash:` zniszczyłoby zdrowe pliki `packages.conf` / `.pkg` i ślady `crashinfo:` zupełnie bez potrzeby!'
        },
        'c9k-rom-probe-tftp': {
          label: 'Skonfiguruj parametry sieciowe TFTP w ROMMON',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): odzyskiwanie po TFTP jest zbędne, gdy prawidłowe pliki `packages.conf` są obecne lokalnie na `flash:`.'
        }
      },
      stage3Hypotheses: {
        'c9k-rom-hyp-1': {
          label: '5 kolejnych awarii w ciągu 15 minut automatycznie uruchomiło ochronę **`MANUAL_BOOT=yes`** w ROMMON, a w `BOOT=` przed `flash:packages.conf` pozostał stary odnośnik do usuniętego pliku `.bin`.',
          feedback: 'Potwierdzone przez `set` (`MANUAL_BOOT=yes`, nieaktualne `BOOT=...17.06.03.SPA.bin`) przy zachowanych `packages.conf`/`.pkg` w `dir flash:` i 5 wpisach w `crashinfo:`.'
        },
        'c9k-rom-hyp-2': {
          label: 'Wewnętrzna pamięć flash uległa całkowitej awarii i zniszczyła pliki IOS-XE.',
          feedback: 'Obalone: `dir flash:` wykazuje kompletne `packages.conf` oraz pliki `.pkg` wersji `17.12.04`.'
        },
        'c9k-rom-hyp-3': {
          label: 'Ktoś ustawił `config-register 0x2142`, aby pominąć startup-config.',
          feedback: 'Obalone: `0x2142` pomija tylko `startup-config` po starcie IOS, natomiast `MANUAL_BOOT=yes` zatrzymuje rozruch jeszcze na etapie ROMMON.'
        }
      },
      stage4Remediation: {
        actions: {
          'c9k-rom-act-safe': {
            label: 'W ROMMON (`switch:`) ustaw **`BOOT=flash:packages.conf`**, uruchom system (`boot flash:packages.conf`), zbadaj przyczynę w `crashinfo:` przed zdjęciem blokady rozruchu, a w IOS-XE usuń stary wpis `.bin` (`no boot system`), ustaw **`boot system flash:packages.conf`** oraz **`no boot manual`** i zapisz konfigurację (`write memory`).',
            feedback: 'Poprawne deterministyczne odzyskiwanie: uruchamia czysty Install Mode `17.12.4` bez utraty plików, weryfikuje przyczynę 5 restartów w `crashinfo:` i na stałe usuwa błędny wpis `.bin`.'
          },
          'c9k-rom-act-emergency-install': {
            label: 'Wykonaj od razu `emergency-install` lub `format flash:` z poziomu ROMMON.',
            feedback: 'Niepotrzebnie niszczące działanie: kasuje sprawne pakiety i cenne logi `crashinfo:` mimo działającego `packages.conf`.'
          },
          'c9k-rom-act-leave-manual': {
            label: 'Wpisz wyłącznie `boot flash:packages.conf`, pomijając `no boot manual` oraz naprawę `boot system` w IOS-XE.',
            feedback: 'Bomba zegarowa: `MANUAL_BOOT=yes` oraz stary wpis `.bin` pozostają zapisane, więc przy kolejnym restarcie przełącznik znów utknie w `switch:`!'
          }
        },
        preconditions: [
          'Zarchiwizuj wynik `set` i `dir crashinfo:` z sesji konsolowej przed zmianą flag ROMMON.',
          'Upewnij się, że zasilanie UPS jest stabilne i `crashinfo:` nie wskazuje trwałego błędu oprogramowania przed włączeniem `no boot manual`.'
        ],
        riskWarning: 'Catalyst 9000 automatycznie ustawia `MANUAL_BOOT=yes` po 5 awariach w ciągu 15 minut, aby przerwać nieskończoną pętlę restartów! Nigdy nie wpisuj w ciemno `no boot manual` bez sprawdzenia `crashinfo:` i usunięcia starych wpisów `.bin` z `show boot`.'
      }
    }
  );
})();
