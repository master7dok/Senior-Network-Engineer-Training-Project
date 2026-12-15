/**
 * Arista Networks — Ukrainian (uk) Localization Overlay
 * Preserves all CLI commands, syntax, and technical acronyms in English.
 */
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['arista'] = {
  tagline: 'Архітектура EOS 4.32/4.33 Sysdb, MLAG і VARP, EVPN-VXLAN, CloudVision Studios та AVD',
  versionFocus: 'Arista EOS 4.32 / 4.33 · CloudVision (CVP / CVaaS) · TerminAttr gNMI · Arista AVD (2026–2027)',
  categories: {
    'arista-eos-architecture': {
      name: 'Архітектура Arista EOS та операційна досконалість',
      summary: 'Внутрішня архітектура state-driven Sysdb publish/subscribe, незмінене ядро Linux, єдиний бінарний образ, атомарні оновлення та Config Sessions.'
    },
    'arista-dc-mlag-varp': {
      name: 'Leaf-Spine ЦОД та MLAG / VARP',
      summary: 'Високодоступний дуал-хомінг із Arista MLAG, Peer-Link, позасмуговим Heartbeat, Reload-Delay та active-active шлюзами VARP.'
    },
    'arista-evpn-vxlan-ebgp': {
      name: 'EVPN-VXLAN та eBGP Leaf-Spine фабрики',
      summary: 'eBGP leaf-spine underlay за RFC 7938, BGP Unnumbered (RFC 5549), типи маршрутів EVPN 2/3/5 та Symmetric IRB із L3VNI.'
    },
    'arista-cloudvision-telemetry': {
      name: 'CloudVision (CVP / CVaaS) та телеметрія',
      summary: 'Інтент-орієнтовані CloudVision Studios, Change Control, аудит відповідності та потокова телеметрія Sysdb у реальному часі через TerminAttr gNMI.'
    },
    'arista-automation-troubleshooting': {
      name: 'Автоматизація (eAPI / AVD) та поглиблений траблшутинг',
      summary: 'Програмний JSON-RPC eAPI, Infrastructure-as-Code з Arista AVD / ANTA та хірургічна діагностика CLI/tcpdump.'
    }
  },
  subcategories: {
    'eos-sysdb-linux-kernel': {
      name: 'Sysdb, Single Binary та нативний доступ до Linux',
      summary: 'Зрозумійте, чому EOS відділяє стан процесів від виконання агентів і надає незмінені інструменти Linux.'
    },
    'arista-mlag-architecture': {
      name: 'Архітектура MLAG та запобігання Split-Brain',
      summary: 'Налаштовуйте відмовостійкі домени MLAG із детермінованим reload-delay та виявленням dual-primary.'
    },
    'arista-ebgp-underlay-unnumbered': {
      name: 'eBGP Underlay за RFC 7938 та BGP Unnumbered (RFC 5549)',
      summary: 'Будуйте масштабовані IP-фабрики leaf-spine без /30-адресації за допомогою eBGP та виявлення сусідів через IPv6 link-local.'
    },
    'arista-evpn-vxlan-symmetric-irb': {
      name: 'Типи маршрутів EVPN 2/3/5 та Symmetric IRB',
      summary: 'Впроваджуйте мультитенантні VXLAN-оверлеї з Type-2 MAC/IP, Type-3 IMET, Type-5 префіксами та L3VNI Symmetric IRB.'
    },
    'cvp-studios-terminattr': {
      name: 'CloudVision Studios, Change Control та TerminAttr',
      summary: 'Керуйте намірами фабрики, автоматизованим комплаєнсом і безперервною потоковою телеметрією Sysdb.'
    },
    'arista-eapi-avd': {
      name: 'eAPI JSON-RPC та Arista AVD (Ansible Validated Designs)',
      summary: 'Автоматизуйте проєктування фабрик, генерацію конфігів, деплой та валідацію за допомогою AVD і ANTA.'
    },
    'arista-cli-packet-troubleshooting': {
      name: 'EOS CLI, tcpdump, діагностика EVPN та MLAG',
      summary: 'Швидко локалізуйте аномалії пересилання, інкапсуляції та control plane на працюючих комутаторах Arista.'
    }
  },
  topics: {
    'eos-sysdb-single-binary': {
      title: 'State-Driven архітектура Sysdb, Single Binary та доступ до ядра Linux',
      overview: 'Arista EOS (Extensible Operating System) побудована поверх незміненого ядра Linux, де кожна функція комутатора — BGP, MLAG, LLDP, драйвер ASIC (`Sand`/`Broadcom`/`Jericho`), CLI (`FastCli`) і телеметрія (`TerminAttr`) — працює як ізольований процес простору користувача, що асинхронно обмінюється даними через **Sysdb** (базу стану publish/subscribe у памʼяті). Єдиний бінарний образ (`EOS.swi`) працює на всіх платформах від кампусних 1G до 800G spine.',
      keyConcepts: [
        {
          term: 'Sysdb (база даних стану Publish/Subscribe)',
          detail: 'Агенти ніколи не викликають один одного крихкими IPC-запитами. Натомість вони записують бажаний і операційний стан у Sysdb та підписуються на потрібні шляхи. При падінні чи перезапуску `Bgp` або `Mlag` Sysdb зберігає останній відомий стан RIB/FIB у памʼяті, а агент після рестарту плавно синхронізується.'
        },
        {
          term: 'Single Binary Image (EOS.swi) та розширення',
          detail: 'Один уніфікований образ `.swi` запускається на серіях Arista 7050X, 7060X, 7280R, 7500R та 720XP (64-розрядна EOS64 є стандартом на сучасних гілках 4.32/4.33). Додаткові RPM/SWIX-розширення (як TerminAttr або власні Python-скрипти) встановлюються через `extension`.'
        },
        {
          term: 'Незмінене ядро Linux та нативний Bash',
          detail: 'Перехід у `bash` відкриває повноцінні засоби Linux: `ip netns`, `tcpdump`, `ss`, `top`, `python3` і запуск Docker-контейнерів нативно на комутаторі без приховування мережевих просторів імен (кожен VRF в EOS відповідає окремому Linux network namespace!).'
        },
        {
          term: 'Багатоагентна модель маршрутизації (`service routing protocols model multi-agent`)',
          detail: 'Старі версії EOS використовували єдиний процес `Rib` (`ribd`); сучасні інсталяції EVPN-VXLAN та масштабного BGP ПОВИННІ вмикати `service routing protocols model multi-agent`, активуючи окремі процеси `Bgp`, `Ospf`, `Isis` і `Arp`.'
        }
      ],
      architectureDetails: [
        'Оскільки VRF у EOS напряму відображаються у мережеві простори імен Linux (`ns-<VRF>`), ви можете виконувати Linux-утиліти (`sudo ip netns exec ns-PROD ping ...` чи `tcpdump`) всередині будь-якого тенантного VRF прямо з `bash`.',
        'Ізоляція памʼяті та процесів гарантує, що помилка в SNMP чи LLDP не перезавантажує комутатор і не перериває транзитний трафік ASIC; `ProcMgr` миттєво перезапускає збійний процес за мілісекунди.'
      ],
      cliTitles: [
        'Інспекція агентів Sysdb, режиму Multi-Agent та просторів імен VRF'
      ],
      troubleshooting: [
        {
          symptom: '`router bgp` відхиляє команди `address-family evpn` на щойно розгорнутому leaf',
          causes: [
            'Комутатор досі працює у старій однопроцесній моделі `ribd` замість `multi-agent`.'
          ],
          resolution: [
            'Задайте `service routing protocols model multi-agent`, збережіть конфігурацію (`write memory`) і перезавантажте комутатор (`reload now`) на етапі провіжингу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Arista Sysdb захищає пересилання data plane при збої агента control plane, наприклад `Bgp` або `Mlag`?',
          a: 'Sysdb відокремлює памʼять процесу від стану системи. Операційний стан control plane і програмування апаратури зберігається в Sysdb, а не виключно в купі окремого агента. При падінні агента `ProcMgr` перезапускає його, поки ASIC продовжує пересилати трафік за збереженими таблицями FIB/MAC; після старту агент зчитує поточний стан із Sysdb та синхронізується без розриву роботи комутатора.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому для розгортання Arista EVPN-VXLAN обовʼязково потрібне налаштування `service routing protocols model multi-agent`?',
          a: 'Застарілий моноліт `ribd` не підтримує адресну родину BGP EVPN і сучасну багатоядерну ізоляцію протоколів маршрутизації. Перехід у режим `multi-agent` запускає виділені процеси `Bgp`, `Isis`, `Ospf` та `Rib` поверх Sysdb, відкриваючи сигналізацію EVPN Type-2/3/5 і швидку збіжність.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Дослідження EOS Sysdb, ProcMgr та мережевих просторів імен Linux',
        objectives: ['Перевірити режим `multi-agent`', 'Відстежити привʼязку VRF до Linux namespace у `bash`'],
        steps: [
          'Переконайтеся через `show ip route summary`, що вказано `Operating mode: multi-agent`.',
          'Створіть тестовий VRF `VRF-LAB`, перейдіть у `bash` і виконайте `ip netns list`, щоб побачити `ns-VRF-LAB`.',
          'Перегляньте `/var/log/agents/`, щоб побачити ізольоване логування кожного агента.'
        ]
      }
    },
    'eos-atomic-upgrades-config-sessions': {
      title: 'Config Sessions, Commit Timers, Rollback та атомарні оновлення (SSU)',
      overview: 'EOS забезпечує рівень операційної безпеки на кшталт Junos через **Config Sessions** (`configure session`), дозволяючи готувати складні зміни ACL/BGP, переглядати уніфікований diff, застосовувати зміни з таймером авто-відкату `commit timer` або робити атомарну заміну `configure replace`. Для оновлення ПЗ технологія Smart System Upgrade (SSU) мінімізує переривання пересилання.',
      keyConcepts: [
        {
          term: 'Config Sessions та `commit timer`',
          detail: '`configure session <name>` ізолює заплановані зміни від `running-config`. `show session-config diffs` показує точний diff, а `commit timer 00:05:00` активує сесію з автоматичним відкатом, якщо до вичерпання часу не виконано `configure session <name> commit`.'
        },
        {
          term: 'Атомарний `configure replace`',
          detail: 'Замінює `running-config` цільовим файлом (`flash:golden.cfg`), обчислюючи мінімальну дельту й застосовуючи її атомарно без почергового флапу інтерфейсів.'
        },
        {
          term: 'Smart System Upgrade (SSU) та Hitless Reload',
          detail: 'Зберігає апаратні таблиці ASIC під час оновлення ПЗ або коректно виводить трафік з MLAG/BGP (через `bgp maintenance` профілі) перед перезавантаженням одного leaf із пари MLAG чи ESI-LAG.'
        }
      ],
      architectureDetails: [
        'EOS Maintenance Mode (`maintenance` профілі) автоматизує плавне завершення BGP (`GSHUT` community `65535:0`), підняття вартості IGP та послідовне вимкнення лінків, щоб трафік без втрат перейшов на парний leaf перед SSU/перезавантаженням.'
      ],
      cliTitles: [
        'Безпечний робочий процес EOS Config Session із таймером авто-відкату'
      ],
      troubleshooting: [
        {
          symptom: 'Config session не вдається закомітити через помилку валідації після перерваного редагування',
          causes: [
            'Залишилася незакрита застаріла config session від попередньої обірваної SSH-сесії.'
          ],
          resolution: [
            'Виконайте `show configuration sessions` для перегляду активних сесій і очистіть завислі командою `configure session <name> abort`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як захиститися від випадкової втрати доступу до віддаленого комутатора Arista при редагуванні ACL керування або BGP-фільтрів?',
          a: 'Готуйте зміни всередині `configure session <name>`, перевірте diff через `show session-config diffs` та застосуйте командою `commit timer 00:05:00`. Якщо звʼязок зникне і ви не зможете виконати фінальний `commit`, EOS автоматично скасує всю дельту сесії після закінчення таймера.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Поетапна Config Session та тестування таймера Rollback',
        objectives: ['Використати `configure session`', 'Перевірити авто-відкат за `commit timer`'],
        steps: [
          'Створіть config session із додаванням loopback IP і застосуйте з `commit timer 00:01:00`.',
          'Зачекайте 60 секунд без підтвердження й переконайтеся через `show ip interface brief`, що зміни відкотилися автоматично.'
        ]
      }
    },
    'arista-mlag-deep-dive': {
      title: 'Поглиблений розбір Arista MLAG: Peer-Link, Keepalive Heartbeat та Reload-Delay',
      overview: 'Arista Multi-Chassis Link Aggregation (MLAG) обʼєднує два фізичні leaf-комутатори так, що сервери та комутатори доступу бачать єдиного логічного партнера LACP. На відміну від жорстких стеків, кожен учасник MLAG зберігає незалежний control plane EOS та оновлюється окремо — за умови правильного проєктування Peer-Link, Heartbeat Keepalive та таймерів Reload-Delay для виключення split-brain.',
      keyConcepts: [
        {
          term: 'MLAG Peer-Link та виділений контрольний SVI',
          detail: 'Багатолінковий LACP Port-Channel (зазвичай 2x 40G/100G/400G), що переносить службовий трафік MLAG, BUM-флудинг і трафік orphan-портів. Ніколи не повинен блокуватися STP (`no spanning-tree vlan 4094` у виділеному контрольному VLAN 4094 із `trunk group MLAGPEER`).'
        },
        {
          term: 'Основний Keepalive (`peer-address`) проти позасмугового Heartbeat',
          detail: 'Якщо налаштовано ЛИШЕ `peer-address` (по VLAN 4094 через Peer-Link), розрив Peer-Link змушує ОБИДВА комутатори вважати партнера мертвим (dual-primary split-brain, дублювання IP і флапи MAC!). Додавання `peer-address heartbeat <mgmt-ip> vrf MGMT` через мережу OOB-керування вмикає детерміноване виявлення dual-primary (`dual-primary detection delay`).'
        },
        {
          term: 'Reload-Delay (`reload-delay mlag` та `reload-delay non-mlag`)',
          detail: 'Після перезавантаження учасника MLAG фізичні порти піднімаються РАНІШЕ, ніж зійдуться BGP/OSPF та стан MLAG, що призводить до чорної діри трафіку. `reload-delay mlag 300` тримає порти MLAG вимкненими (errdisabled), доки не стабілізуються peer-link і маршрутизація.'
        },
        {
          term: 'MLAG Config-Sanity',
          detail: 'EOS безперервно перевіряє глобальну та попортову узгодженість (VLAN, режим STP, MTU, LACP) між партнерами через `show mlag config-sanity`.'
        }
      ],
      architectureDetails: [
        'Завжди призначайте `trunk group MLAGPEER` для VLAN 4094 і на Peer-Link Port-Channel, щоб VLAN 4094 ходив ВИКЛЮЧНО по Peer-Link і ніколи не потрапляв на порти серверів чи spine.',
        'Налаштуйте `dual-primary detection delay <sec> action errdisable all-interfaces` на вторинному вузлі, щоб при розриві Peer-Link і живому Management Heartbeat вторинний комутатор чисто переводив свої лінки у errdisable замість пошкодження фабрики.'
      ],
      cliTitles: [
        'Продуктивна конфігурація Arista MLAG (Peer-1)'
      ],
      troubleshooting: [
        {
          symptom: 'Після перезавантаження одного комутатора MLAG сервери втрачають трафік на 30 секунд до відновлення',
          causes: [
            'Таймер `reload-delay mlag` замалий або відсутній, АБО не налаштований `reload-delay non-mlag`, через що порти вниз притягують трафік до збіжності BGP/OSPF-аплинків.'
          ],
          resolution: [
            'Задайте `reload-delay mlag 300` і `reload-delay non-mlag 330` (перевірте `Reload-delay state` через `show mlag detail`).'
          ]
        },
        {
          symptom: '`show mlag` показує стан `Inactive` або `Split-Brain` / `Dual-Primary detected`',
          causes: [
            'Port-Channel Peer-Link лежить або VLAN 4094 заблоковано / відсутній `trunk group MLAGPEER`.',
            'Невідповідність MTU на `Vlan4094`, що зриває обмін TCP keepalive/стану MLAG.'
          ],
          resolution: [
            'Перевірте `show port-channel 1000 detailed`, `ping 10.255.254.2 size 9000 df-bit` та `show mlag config-sanity`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому налаштування `peer-address heartbeat` через VRF MGMT є критично важливим у парі Arista MLAG?',
          a: 'Якщо MLAG покладається лише на in-band `Vlan4094` SVI через Peer-Link, обрив Peer-Link засліплює обидва комутатори — кожен вирішує, що партнер вийшов із ладу, і стає Primary, спричиняючи dual-primary split-brain (дублікати Anycast/VARP MAC та L2-петлі). Позасмуговий `peer-address heartbeat` через `vrf MGMT` дозволяє підтвердити життєздатність партнера й активувати `dual-primary detection` для безпечного вимкнення інтерфейсів одного з комутаторів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке призначення `reload-delay mlag` порівняно з `reload-delay non-mlag`?',
          a: 'Під час завантаження вузла MLAG фізичні порти піднімаються швидше за протоколи маршрутизації (BGP/OSPF) і синхронізацію MLAG. `reload-delay mlag` тримає порти MLAG у errdisable до завершення синхронізації Peer-Link (запобігаючи одноногому LACP blackhole), тоді як `reload-delay non-mlag` затримує orphan- та L3-порти до повної збіжності BGP-аплинків до spine.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Симуляція MLAG Split-Brain та аудит Config-Sanity',
        objectives: ['Налаштувати Peer-Link + MGMT Heartbeat', 'Перевірити `show mlag config-sanity` і поведінку dual-primary'],
        steps: [
          'Налаштуйте MLAG із `Vlan4094` та `peer-address heartbeat ... vrf MGMT` на двох вузлах vEOS/cEOS.',
          'Навмисно змініть MTU VLAN 100 на одному вузлі та виконайте `show mlag config-sanity` для виявлення розбіжності.',
          'Виправте MTU, вимкніть `Port-Channel1000` і перевірте у `show mlag detail` виявлення dual-primary через MGMT heartbeat.'
        ]
      }
    },
    'arista-varp-vs-vrrp': {
      title: 'Відмовостійкість першого хопу: VARP (Virtual ARP) проти VRRP',
      overview: 'При розгортанні L3 SVI на парі Arista MLAG класичний VRRP змушує працювати в моделі Active/Standby, через що трафік, який хешується на Standby leaf, мусить перетинати MLAG Peer-Link до Active-маршрутизатора. Arista **VARP (Virtual ARP)** вирішує це, призначаючи обом leaf ідентичні віртуальний IP шлюзу та віртуальний MAC одночасно — забезпечуючи справжню active-active локальну L3-маршрутизацію.',
      keyConcepts: [
        {
          term: 'VARP (`ip virtual-router mac-address` та `ip virtual-router address`)',
          detail: 'Обидва MLAG-комутатори поділяють один глобальний віртуальний MAC (наприклад, `00:1c:73:00:00:99`) і налаштовують `ip virtual-router address <gw-ip>` поруч із унікальними фізичними IP на SVI (для протоколів маршрутизації та керування). Обидва відповідають на ARP спільним vMAC і маршрутизують пакети локально на першому хопі.'
        },
        {
          term: 'Чому VRRP поступається на MLAG',
          detail: 'Стандартний VRRP обирає одного Master. Хост із LACP на Leaf-1 та Leaf-2 відправляє ~50% трафіку на Backup leaf; без спеціальних оптимізацій це змушує пересилати пакети через Peer-Link.'
        },
        {
          term: 'VARP проти EVPN Distributed Anycast Gateway',
          detail: 'На L2/L3-межі чистого MLAG використовується `ip virtual-router address` з унікальним первинним IP на кожному SVI. У повноцінній фабриці BGP EVPN-VXLAN на десятки leaf використовується `ip address virtual <gw-ip/mask>` (однаковий IP + однаковий `ip virtual-router mac-address` на ВСІХ leaf).'
        }
      ],
      architectureDetails: [
        'Із VARP кожен SVI зберігає унікальну первинну IP-адресу на Leaf-1 (`10.10.10.2/24`) та Leaf-2 (`10.10.10.3/24`), щоб OSPF/BGP, ping/traceroute та джерело DHCP-relay залишалися однозначними, тоді як хости використовують спільний `ip virtual-router address 10.10.10.1`.'
      ],
      comparisonTable: {
        title: 'Порівняння шлюзів першого хопу на Arista EOS',
        headers: ['Функція', 'VRRP (RFC 5798)', 'VARP (MLAG Active-Active)', 'EVPN Anycast Gateway (`ip address virtual`)'],
        rows: [
          ['Модель пересилання', 'Active / Standby (1 Master)', 'Active / Active на 2 leaf MLAG', 'Active / Active на N leaf EVPN'],
          ['Навантаження на Peer-Link', 'Backup пересилає L3 до Master без оптимізації', 'Нульовий транзит через Peer-Link (локальний L3)', 'Peer-Link не потрібен (з ESI-LAG)'],
          ['Обсяг конфігурації', 'VRID, пріоритет і таймери на кожному SVI', 'Глобальний `ip virtual-router mac-address` + SVI `ip virtual-router address`', 'Глобальний vMAC + ідентичний `ip address virtual` на всіх VTEP'],
          ['Службовий трафік протоколу', 'Періодичні VRRP мультикасти (1с / мс)', 'Нуль hello-пакетів (stateless ARP/MAC)', 'Нуль hello + синхронізація EVPN Type-2/5']
        ]
      },
      cliTitles: [
        'Active-Active шлюз Arista VARP на leaf-комутаторах MLAG'
      ],
      troubleshooting: [
        {
          symptom: 'Хости періодично втрачають звʼязок зі шлюзом за замовчуванням після впровадження VARP',
          causes: [
            'Розбіжність `ip virtual-router mac-address` між Leaf-1 і Leaf-2.',
            'Забуто налаштувати унікальну первинну `ip address` на SVI перед `ip virtual-router address`.'
          ],
          resolution: [
            'Виконайте `show ip virtual-router` на обох MLAG leaf для перевірки ідентичності vMAC, стану Active та віртуальної IP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте Arista VARP і VRRP у парі MLAG leaf. Чому VARP є кращим вибором?',
          a: 'VRRP призначає одного Master і обмінюється hello-пакетами, через що кадри, захешовані по LACP на Backup-комутатор, традиційно пересилаються через MLAG Peer-Link. VARP не створює службових hello-пакетів і налаштовує обидва MLAG-вузли на спільний віртуальний MAC та IP шлюзу, дозволяючи кожному leaf виконувати миттєву локальну L3-маршрутизацію без завантаження Peer-Link.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Перевірка Active-Active пересилання VARP',
        objectives: ['Налаштувати VARP на парі MLAG', 'Перевірити `show ip virtual-router` та ARP-таблицю'],
        steps: [
          'Налаштуйте `ip virtual-router mac-address` і `Vlan100` VARP на обох учасниках MLAG.',
          'Переконайтеся через `show ip virtual-router`, що обидва вузли у стані `Up` без транзиту L3 через Peer-Link.'
        ]
      }
    },
    'arista-rfc7938-rfc5549': {
      title: 'eBGP Leaf-Spine Underlay за RFC 7938 та BGP Unnumbered (RFC 5549)',
      overview: 'Еталонний дизайн ЦОД від Arista (відповідно до RFC 7938) використовує чистий eBGP для leaf-spine underlay замість OSPF/IS-IS, усуваючи домени лавинного розсилання IGP та спрощуючи масштабування подів. Сучасні фабрики EOS 4.32/4.33 поєднують його з **BGP Unnumbered (RFC 5549 / RFC 8950)**, замінюючи тисячі ручних `/30` чи `/31` адрес лінків на автоматичне виявлення сусідів по IPv6 Link-Local.',
      keyConcepts: [
        {
          term: 'Схема розподілу ASN за RFC 7938',
          detail: 'Усі Spine у поді мають ОДИН спільний ASN (наприклад, `65100`), тоді як кожен Leaf (або MLAG-пара) отримує унікальний приватний 2/4-байтний ASN (`65101`, `65102`, ...). Завдяки спільному ASN на spine вбудована перевірка AS-PATH у eBGP нативно запобігає шляхам leaf->spine->leaf->spine!'
        },
        {
          term: 'BGP Unnumbered (RFC 5549 / RFC 8950)',
          detail: 'На інтерфейсах фабрики вмикається `ipv6 enable` (лише link-local `fe80::/64` — глобальний IPv6 не потрібен). Маршрутизатори автоматично знаходять пірів через IPv6 Router Advertisements (`neighbor interface EthernetX peer-group UNDERLAY`), піднімають MP-BGP поверх link-local і передають IPv4-префікси з IPv6 next-hop (`extended-nexthop`).'
        },
        {
          term: 'Підводні камені eBGP Overlay (`ebgp-multihop` та `next-hop-unchanged`)',
          detail: 'Коли EVPN overlay ТАКОЖ працює на eBGP між Loopback0 leaf і spine, на spine ОБОВʼЯЗКОВО потрібно налаштувати `next-hop-unchanged`, щоб VTEP Loopback відправника зберігався як EVPN next-hop (а не підмінявся на Spine!).'
        }
      ],
      architectureDetails: [
        'Завжди вмикайте `maximum-paths <N> ecmp <N>` у `router bgp` для балансування по всіх аплинках Spine та `bfd` (`neighbor UNDERLAY bfd`) для субсекундного виявлення оптичних збоїв, якщо фізичний лінк не впав миттєво.',
        'Примітка для MLAG + RFC 7938: пара MLAG поділяє єдиний underlay ASN і підіймає iBGP-сесію через виділений non-MLAG VLAN/SVI між Leaf-1 і Leaf-2, щоб префікси orphan-портів залишалися доступними при втраті аплинка до spine.'
      ],
      cliTitles: [
        'Arista Leaf: BGP Unnumbered (RFC 5549) Underlay + eBGP EVPN Overlay'
      ],
      troubleshooting: [
        {
          symptom: 'Сесія BGP Unnumbered не встановлюється через `neighbor interface Et1`',
          causes: [
            'Не ввімкнено `ipv6 unicast-routing` або `ipv6 enable` на маршрутизованому P2P-інтерфейсі.',
            'Інтерфейс залишився у режимі L2 (`switchport`) або увімкнено фільтрацію Router Advertisement.'
          ],
          resolution: [
            'Перевірте `show ipv6 interface brief` (має бути `fe80::` на `Et1`) і переконайтеся, що `show bgp ipv4 unicast summary` показує link-local піри у стані `Estab`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як BGP Unnumbered (RFC 5549) позбавляє необхідності налаштовувати `/31` IP-адреси у фабриці leaf-spine Arista?',
          a: 'На кожному P2P-лінку leaf-spine активується IPv6 link-local (`ipv6 enable`) і прослуховування IPv6 Router Advertisements (`neighbor interface Et1`). EOS автоматично виявляє `fe80::` адресу сусіда, встановлює BGP-сесію та узгоджує Extended Next-Hop Encoding (RFC 8950), щоб анонсувати IPv4-префікси underlay (`Loopback0/32`, VTEP `Loopback1/32`) з IPv6 link-local next-hop.',
          difficulty: 'Principal'
        },
        {
          q: 'В eBGP EVPN overlay що станеться, якщо на Spine-комутаторах забути `next-hop-unchanged`?',
          a: 'За замовчуванням eBGP-маршрутизатор перезаписує BGP next-hop на себе при передачі маршруту іншому eBGP-піру. Якщо Spine перезапише EVPN Type-2/Type-3/Type-5 next-hop на власний Loopback0, leaf-комутатори намагатимуться будувати VXLAN-тунелі до Spine замість віддаленого Leaf VTEP — повністю зламавши overlay.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Розгортання BGP Unnumbered Underlay між 2 Leaf та 2 Spine',
        objectives: ['Прибрати `/31` адресацію через RFC 5549', 'Перевірити ECMP IPv4-маршрути з IPv6 link-local next-hop'],
        steps: [
          'Налаштуйте `ipv6 unicast-routing` і `neighbor interface Et1-2` на всіх вузлах.',
          'Виконайте `show ip route 10.255.1.12/32` на Leaf-1 і переконайтеся, що ECMP next-hop вказують на `fe80::...` адреси.'
        ]
      }
    },
    'arista-evpn-symmetric-irb': {
      title: 'EVPN-VXLAN Overlay: типи маршрутів 2/3/5 та Symmetric IRB на EOS',
      overview: 'Arista EOS стандартизує маршрутизацію EVPN-VXLAN на основі **Symmetric IRB**, тобто і вхідний, і вихідний leaf виконують L3-пошук у спільному тенантному VRF, привʼязаному до Layer 3 VNI (`vrf <name> vni <l3vni>`). Це забезпечує високу масштабованість, адже кожному leaf потрібні лише локальні VLAN/L2VNI для його підключених хостів, тоді як міжпідмережевий трафік іде через єдиний тенантний L3VNI.',
      keyConcepts: [
        {
          term: 'Symmetric IRB проти Asymmetric IRB',
          detail: 'Asymmetric IRB маршрутизує на вхідному leaf одразу у цільовий L2VNI — що вимагає присутності КОЖНОГО VLAN на КОЖНОМУ leaf. Symmetric IRB маршрутизує на вході у тенантний L3VNI (наприклад, VNI 50001), передає VXLAN через фабрику та маршрутизує на вихідному leaf із L3VNI у цільовий VLAN.'
        },
        {
          term: 'Типи маршрутів EVPN (2, 3 і 5)',
          detail: 'Type-2 (MAC/IP) розповсюджує MAC та ARP/ND-привʼязки хостів у L2VNI + генерує симетричні `/32` маршрути в L3VNI. Type-3 (IMET) будує списки ingress-реплікації для BUM-трафіку на L2VNI. Type-5 (IP Prefix) рекламує цілі IP-підмережі (`redistribute connected` / `static` / зовнішній BGP) у тенантному L3VNI.'
        },
        {
          term: 'MLAG Anycast VTEP (`Loopback1`) проти ESI-LAG',
          detail: 'На MLAG VXLAN-leaf обидва комутатори Leaf-1 і Leaf-2 мають ОДНАКОВУ IP-адресу VTEP `Loopback1`, тому віддалені VTEP бачать один логічний VTEP. Без MLAG незалежні leaf використовують унікальні `Loopback1` та EVPN Type-1/Type-4 ESI-LAG.'
        }
      ],
      architectureDetails: [
        'В Arista EOS тенантна ізоляція налаштовується безпосередньо в `router bgp` через блоки `vlan <id>` (RD/RT для L2VNI) та `vrf <tenant>` (RD/RT для L3VNI + `redistribute connected`), у парі з `interface Vxlan1`, що зіставляє `vxlan vlan <id> vni <l2vni>` та `vxlan vrf <tenant> vni <l3vni>`.',
        'Активуйте `arp suppression` на EVPN VLAN, щоб leaf відповідали на локальні ARP-запити з кешу BGP EVPN Type-2 без розсилання BUM-трафіку фабрикою.'
      ],
      cliTitles: [
        'Arista EOS Leaf: EVPN-VXLAN Symmetric IRB (L2VNI + L3VNI)'
      ],
      troubleshooting: [
        {
          symptom: 'L2-бріджинг в одному VLAN через VXLAN працює, але між-VLAN маршрутизація між leaf не проходить',
          causes: [
            'Відсутня привʼязка `vxlan vrf TENANT-PROD vni 50001` або не збігаються Route Target для L3VNI між leaf.',
            'Пропущено `ip routing vrf TENANT-PROD` або не збігається глобальний `ip virtual-router mac-address`.'
          ],
          resolution: [
            'Перевірте `show bgp evpn route-type imet`, `show bgp evpn route-type ip-prefix` та `show vxlan vtep` для валідації інкапсуляції L3VNI й імпорту RT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть потік пакета й роботу control plane у Symmetric IRB на Arista EOS, коли VM-A (VLAN 100 на Leaf-1) пінгує VM-B (VLAN 200 на Leaf-2).',
          a: 'VM-A надсилає кадр до локального Anycast Gateway (`ip address virtual` на Leaf-1). Leaf-1 виконує L3-пошук у `vrf TENANT-PROD` за `/32` маршрутом Type-2 (або Type-5 підмережею) від Leaf-2, інкапсулює пакет із **L3VNI 50001** (і внутрішнім Router MAC від Leaf-2 з extended community EVPN Router MAC) та відправляє VXLAN до Leaf-2. Leaf-2 декапсулює L3VNI 50001, виконує L3-пошук у `TENANT-PROD` до VLAN 200, перезаписує L2-заголовки та доставляє кадр до VM-B.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Побудова та трасування Symmetric IRB між двома Leaf',
        objectives: ['Налаштувати L2VNI 10100/10200 + L3VNI 50001', 'Перевірити extended community Router MAC у Type-2'],
        steps: [
          'Налаштуйте VLAN 100 лише на Leaf-1 та VLAN 200 лише на Leaf-2 у спільному `vrf TENANT-PROD`.',
          'Перегляньте `show bgp evpn route-type mac-ip detail`, щоб побачити Router MAC і мітку L3VNI.',
          'Виконайте ping із VLAN 100 у VLAN 200 та перевірте `show vxlan address-table` і `show ip route vrf TENANT-PROD`.'
        ]
      }
    },
    'arista-cvp-studios-cc': {
      title: 'CloudVision (CVP / CVaaS): Studios, Change Control та Compliance',
      overview: 'Arista CloudVision — у локальному виконанні (CVP) або як сервіс CloudVision-as-a-Service (CVaaS) — це централізована платформа операцій, потокової телеметрії та інтент-орієнтованого провіжингу. У 2026–2027 роках **CloudVision Studios** замінюють ручні CLI-конфіглети структурованими шаблонами на базі моделей даних для L3 Leaf-Spine, Campus Fabric та інтерфейсів.',
      keyConcepts: [
        {
          term: 'CloudVision Studios (інтент-орієнтований дизайн)',
          detail: 'Вбудовані валідовані схемою робочі простори (Enterprise L3LS EVPN, Campus Fabric, Connectivity Monitor, Static Config Studio), куди інженери вводять вхідні параметри топології (ASN, loopback, VLAN, VRF), а CVP автоматично компілює повні конфігурації EOS.'
        },
        {
          term: 'Workspaces та життєвий цикл Change Control',
          detail: 'Будь-які зміни у Studios відбуваються в чернетці Workspace. Відправка Workspace запускає Build & Diff проти поточного стану комутаторів і формує завдання в **Change Control** (із послідовними/паралельними кроками, pre/post-перевірками, затвердженням і миттєвим Rollback за знімками NetDB).'
        },
        {
          term: 'Compliance та аудит CVE',
          detail: 'CVP безперервно звіряє реальний стан комутаторів (версії EOS і TerminAttr, дрейф конфігурації та вразливості Arista PSIRT CVE) проти еталонних політик.'
        }
      ],
      architectureDetails: [
        'На відміну від традиційних NMS, що опитують комутатори через SNMP раз на 5 хвилин, CVP підтримує часову базу даних **NetDB**, зберігаючи кожну зміну стану Sysdb за тижні й місяці — дозволяючи «перемотати час назад» і побачити точний стан BGP чи MAC безпосередньо перед інцидентом.'
      ],
      cliTitles: [
        'Перевірка стану демона TerminAttr та реєстрації CloudVision на EOS'
      ],
      troubleshooting: [
        {
          symptom: 'Комутатор має статус "Streaming Inactive" або "Out of Sync" у CloudVision',
          causes: [
            'Прострочений токен онбордингу або недовірений/прострочений TLS-сертифікат CloudVision.',
            'Розбіжність часу NTP > 5 хвилин між комутатором EOS і CVP/CVaaS.'
          ],
          resolution: [
            'Виконайте `show ntp status` та `show daemon TerminAttr` для перевірки помилок підключення.',
            'Проаналізуйте `/var/log/agents/TerminAttr-*` у `bash` щодо помилок TLS handshake або маршрутизації VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим CloudVision Studios відрізняються від традиційних Configlets у CVP і як Change Control знижує ризик збоїв?',
          a: 'Традиційні Configlets спираються на довільні CLI-фрагменти або кастомні Jinja/Python-генератори з обмеженою міжапаратною валідацією. CloudVision Studios забезпечують структуровану, перевірену схемою інтент-модель (наприклад, L3LS EVPN), яка автоматично обчислює узгоджені ASN, BGP-піри й VNI для всього парку. При відправці CVP формує повний diff, пакує зміни в етапний Change Control із pre/post-перевірками й знімками стану та дає відкат в один клік.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Аудит демона TerminAttr та виключень телеметрії CVP',
        objectives: ['Перевірити VRF для `TerminAttr` і стан gRPC-потоку', 'Інспектувати здоровʼя потоку Sysdb'],
        steps: [
          'Проаналізуйте прапорці запуску `daemon TerminAttr` (`-cvaddr`, `-cvvrf`, `-cvauth`).',
          'Виконайте `show daemon TerminAttr` і перевірте `/var/log/agents/TerminAttr` на активну gRPC-сесію.'
        ]
      }
    },
    'arista-terminattr-gnmi': {
      title: 'Архітектура TerminAttr та потокової телеметрії gNMI',
      overview: 'Традиційний SNMP-опитування пропускає мікроберсти, короткочасні флапи BGP і втрати в чергах між 5-хвилинними інтервалами. **TerminAttr** підключається безпосередньо до Arista Sysdb і транслює кожен перехід стану в реальному часі через gRPC/gNMI та моделі OpenConfig — забезпечуючи субсекундну спостережуваність із мінімальним навантаженням на CPU.',
      keyConcepts: [
        {
          term: 'State-Driven Push проти опитування (Polling)',
          detail: 'TerminAttr підписується на шляхи Sysdb і надсилає дельти одразу при зміні стану (плюс періодичну синхронізацію лічильників), фіксуючи 100мс сплески трафіку, переповнення буферів LANZ і перерахунок маршрутів BGP.'
        },
        {
          term: 'Підтримка gNMI та OpenConfig',
          detail: 'EOS нативно надає `management api gnmi` із підтримкою OpenConfig YANG-шляхів (наприклад, `/interfaces/interface/state/counters`) для сторонніх колекторів на кшталт Telegraf, Prometheus або `gnmic` поряд із CVP.'
        }
      ],
      architectureDetails: [
        'Тримайте версії TerminAttr синхронізованими відповідно до матриці сумісності релізів EOS, щоб нові таблиці Sysdb у EOS 4.32/4.33 коректно відображалися на дашбордах комплаєнсу й потоків CloudVision.'
      ],
      cliTitles: [
        'Активація OpenConfig gNMI API на EOS поряд із TerminAttr'
      ],
      troubleshooting: [
        {
          symptom: 'Клієнт gNMI (`gnmic`) не може підписатися на порт 6030',
          causes: [
            'Пропущено `vrf MGMT` у `transport grpc` або ACL control-plane блокує TCP 6030.'
          ],
          resolution: [
            'Переконайтеся через `show management api gnmi`, що показано `Server listening on 6030 in VRF MGMT`, і перевірте ACL на `control-plane`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Arista TerminAttr споживає суттєво менше CPU комутатора, ніж агресивний 10-секундний SNMP-опитування?',
          a: 'SNMP walk за жорстким таймером щоразу серіалізує величезні дерева MIB на control plane незалежно від того, чи щось змінилося. TerminAttr підключається напряму до шини publish/subscribe Sysdb у памʼяті й передає компактні бінарні protobuf-дельти по постійному HTTP/2 gRPC-зʼєднанню лише тоді, коли змінюються стан або лічильники.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Налаштування gNMI-сервера та перевірка шляхів стану',
        objectives: ['Увімкнути `management api gnmi`', 'Перевірити прослуховування gRPC у VRF `MGMT`'],
        steps: [
          'Налаштуйте `management api gnmi` з TLS-профілем у VRF `MGMT`.',
          'Виконайте `show management api gnmi` та `ss -tulnp` у `ns-MGMT` для підтвердження порту TCP 6030.'
        ]
      }
    },
    'arista-eapi-and-avd': {
      title: 'eAPI JSON-RPC та Arista AVD (Architect, Validate, Deploy)',
      overview: 'Arista **eAPI** обгортає кожну CLI-команду EOS у прозорий HTTPS JSON-RPC API, повертаючи структуровані JSON-словники без парсингу тексту регулярними виразами. У масштабі фабрики **Arista AVD** (колекція Ansible `arista.avd` і бібліотека Python `pyavd`) стала галузевим стандартом Infrastructure-as-Code для опису цілих ЦОД EVPN-VXLAN у декларативному YAML, генерації конфігів, деплою через eAPI або CloudVision та автоматичної валідації через **ANTA**.',
      keyConcepts: [
        {
          term: 'eAPI (JSON-RPC поверх HTTPS / Unix Socket)',
          detail: 'Приймає впорядкований список CLI-команд (включно з блоками `configure`) та повертає детермінований JSON-результат або структуровані помилки. Локальні Python-скрипти на EOS можуть викликати eAPI навіть через швидкий локальний Unix-сокет (`unix:/var/run/command-api.sock`).'
        },
        {
          term: 'Модель даних Arista AVD (`eos_designs` -> `eos_cli_config_gen`)',
          detail: 'Інженери описують високорівневий намір у YAML (інвентаризація spine/leaf, пули ASN, VLAN/VRF у `network_services`), а `eos_designs` компілює параметри фабрики у точні попристроєві конфіги через `eos_cli_config_gen` плюс автоматичну Markdown-документацію та кабельні матриці.'
        },
        {
          term: 'Automated Network Test Automation (ANTA) та `eos_validate_state`',
          detail: 'Після деплою CI/CD-пайплайн запускає перевірки ANTA на кожному комутаторі через eAPI — контролюючи 100% встановлених пірів BGP EVPN, активність MLAG, нульові CRC-помилки, NTP і досяжність VTEP.'
        }
      ],
      architectureDetails: [
        'Поєднання `pyavd` (або `arista.avd`) у GitHub Actions / GitLab CI із Containerlab (`cEOS-lab`) дозволяє Senior-інженерам будувати повного цифрового двійника фабрики, проганяти тести ANTA у CI та автоматично створювати Change Control у CloudVision.'
      ],
      cliTitles: [
        'Активація eAPI у VRF MGMT та приклад JSON-RPC запиту'
      ],
      troubleshooting: [
        {
          symptom: 'Підключення Ansible / AVD до eAPI завершується з HTTP 404 або Connection Refused',
          causes: [
            '`management api http-commands` вимкнено всередині VRF `MGMT` (EOS вимагає явного `vrf MGMT; no shutdown`, коли інтерфейс керування винесено в окремий VRF).'
          ],
          resolution: [
            'Виконайте `show management api http-commands` і переконайтеся, що `VRF: MGMT`, `HTTPS server: running` і `Enabled: Yes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Arista AVD структурує робочий процес від високорівневого наміру до продакшн-валідації?',
          a: 'AVD розділяє високорівневий опис топології та сервісів (`eos_designs` YAML зі spine, leaf, пулами адрес і VRF/VLAN) від генерації низькорівневого CLI (`eos_cli_config_gen`). Після генерації детермінованих конфігурацій та документації AVD виконує деплой через eAPI чи CloudVision і запускає `eos_validate_state` (на базі ANTA), щоб програмно перевірити кожну сесію BGP, домен MLAG та лічильники інтерфейсів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Отримання структурованого стану EVPN через eAPI JSON-RPC',
        objectives: ['Увімкнути eAPI через HTTPS', 'Проаналізувати JSON-відповідь для `show bgp evpn summary`'],
        steps: [
          'Активуйте `management api http-commands` у `vrf MGMT`.',
          'Надішліть JSON-RPC POST запит через `curl -k -u admin:pass`, виконавши `show bgp evpn summary` та `show mlag`.'
        ]
      }
    },
    'arista-evpn-mlag-tcpdump-diag': {
      title: 'Продуктивний траблшутинг: tcpdump, `show bgp evpn` та `show mlag`',
      overview: 'Під час діагностики інцидентів у ЦОД на Arista EOS Senior-інженери поєднують перевірку стану control plane (`show bgp evpn`, `show vxlan`, `show mlag`) із вбудованим `tcpdump` і `monitor session` (дзеркалювання на CPU), щоб за лічені хвилини відокремити втрати в underlay від проблем інкапсуляції overlay чи хостів L2.',
      keyConcepts: [
        {
          term: 'Нативний `tcpdump` та Mirror-to-CPU',
          detail: 'EOS дозволяє запускати `tcpdump interface Ethernet1` прямо з CLI (перехоплює пакети control plane, спрямовані до/від CPU). Щоб побачити транзитний трафік, який комутується апаратно й оминає CPU, налаштуйте `monitor session` із призначенням `Cpu` і фільтром ACL, а далі знімайте дамп на дзеркальному інтерфейсі в `bash`!'
        },
        {
          term: 'Ланцюжок перевірки стану EVPN',
          detail: '1) Досяжність IP underlay до віддаленого VTEP `Loopback1`; 2) `show bgp evpn summary` (піри Estab); 3) `show bgp evpn route-type mac-ip` / `imet` / `ip-prefix`; 4) `show vxlan vtep` і `show vxlan address-table`; 5) Апаратна таблиця FIB/MAC.'
        },
        {
          term: 'Аудит стану MLAG',
          detail: 'Завжди перевіряйте комплексно `show mlag`, `show mlag detail` (dual-primary, reload-delay, peer-link), `show mlag interfaces detail` та `show mlag config-sanity`.'
        }
      ],
      architectureDetails: [
        'КРИТИЧНИЙ ФАКТ АПАРАТНОГО ЗАХОПЛЕННЯ ПАКЕТІВ: Звичайний `tcpdump interface Et1` на ASIC-комутаторі бачить ЛИШЕ пакети, підняті на CPU (ARP, BGP, LACP, ICMP до IP комутатора) — НЕ апаратно комутований транзитний трафік! Використовуйте `monitor session <name> source Ethernet1` + `destination Cpu` (обовʼязково з апаратним ACL або rate-limit!), коли потрібно інспектувати транзитні потоки VXLAN або серверів.'
      ],
      cliTitles: [
        'Діагностичний плейбук Arista EVPN, VXLAN, MLAG та захоплення транзитного трафіку'
      ],
      troubleshooting: [
        {
          symptom: 'Віртуальні машини в одному VLAN на Leaf-1 та Leaf-2 не пінгуються, а `show vxlan vtep` не показує віддалений leaf',
          causes: [
            'Віддалений leaf не анонсував маршрут EVPN Type-3 (IMET) для цього VLAN або в underlay відсутній маршрут до віддаленого `Loopback1`.',
            'Сесія BGP в underlay піднята, але не активовано `address-family evpn` або є розбіжність Route-Target.'
          ],
          resolution: [
            'Виконайте `show bgp evpn route-type imet` та `show ip route <remote-vtep-lo1>`.',
            'Запустіть `show vxlan config-sanity`, щоб миттєво знайти помилки конфігурації VNI/VLAN/Loopback/MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо ви запустите `tcpdump interface Ethernet10` на комутаторі Arista 7050X, чому ви не побачите транзитний TCP-трафік між двома серверами?',
          a: 'Транзитний трафік комутується апаратно чипом ASIC і ніколи не передається через шину PCIe на процесор Linux. Звичайний `tcpdump` на передньому порту перехоплює лише пакети control plane, надіслані на CPU (ARP, LACP, BGP, LLDP). Щоб захопити транзитні пакети, слід створити апаратну `monitor session` із `destination Cpu` (із фільтром ACL/обмеженням швидкості) і запустити `tcpdump` на віртуальному інтерфейсі `mirror0`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Запуск `show vxlan config-sanity` та захоплення Mirror-to-CPU',
        objectives: ['Перевірити команди sanity для EVPN/MLAG', 'Відпрацювати безпечне `monitor session ... destination Cpu`'],
        steps: [
          'Виконайте `show mlag config-sanity` та `show vxlan config-sanity` на leaf-комутаторі.',
          'Налаштуйте тимчасову `monitor session`, дзеркалячи ICMP-трафік на `Cpu`, захопіть 10 пакетів через `tcpdump` і чисто видаліть сесію.'
        ]
      }
    }
  }
};
