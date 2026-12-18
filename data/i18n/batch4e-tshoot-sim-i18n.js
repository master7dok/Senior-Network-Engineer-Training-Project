// Complete UK / PL localization overlays for the 20 Batch 4E Troubleshooting-First Simulator scenarios (scenarios 31-50).
// Preserves canonical CLI commands, simulated evidence outputs, protocol names, and vendor terms in English.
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
    'f5-cmp-irule-session-pinning': {
      uk: 'Упровадьте лінтер CI/CD для iRules із забороною глобальних `$::` масивів (`table` / `static::`) та налаштуйте алерти на перекіс CPU між потоками TMM (>2x).',
      pl: 'Wdróż linter CI/CD dla iRules blokujący globalne tablice `$::` (wyłącznie `table` / `static::`) oraz alerty przy asymetrii CPU między wątkami TMM (>2x).'
    },
    'f5-http2-grpc-alpn-downgrade': {
      uk: 'Налаштовуйте клієнтський і серверний профілі `http2` узгоджено з перевіркою ALPN та синтетичними gRPC-пробами (`RST_STREAM`) перед перемиканням у прод.',
      pl: 'Paruj profile `http2` klienta i serwera z weryfikacją ALPN oraz syntetycznymi sondami gRPC (`RST_STREAM`) przed wdrożeniem produkcyjnym.'
    },
    'f5-ecv-monitor-keepalive-halfopen': {
      uk: 'Обов’язково додавайте заголовок `Host:` і `Connection: close` у кожен HTTP/1.1 ECV-монітор та перевіряйте рядок `send` через `curl` до релізу.',
      pl: 'Wymagaj jawnego nagłówka `Host:` oraz `Connection: close` w każdym szablonie monitora HTTP/1.1 ECV i waliduj go poleceniem `curl` przed zmianą.'
    },
    'cp-securexl-time-object-f2f': {
      uk: 'Додайте перевірки `mgmt_cli`, які забороняють time-об’єкти й тригери F2F вище високопродуктивних базових правил, і моніторте % прискорення SecureXL.',
      pl: 'Wymuś walidację `mgmt_cli` zakazującą obiektów czasowych i reguł wymuszających F2F powyżej reguł wysokiego ruchu oraz monitoruj wskaźnik przyspieszenia SecureXL.'
    },
    'cp-manual-nat-missing-local-arp': {
      uk: 'Автоматизуйте звірку Terraform/Ansible, щоб кожна зовнішня IP-адреса Manual Static/Hide NAT у підключеній підмережі мала відповідний запис Proxy ARP (`local.arp`).',
      pl: 'Zautomatyzuj uzgadnianie Terraform/Ansible tak, aby każdy adres VIP Manual Static/Hide NAT w podsieci posiadał wpis Proxy ARP (`local.arp`).'
    },
    'cp-vpn-ts-unacceptable-supernet': {
      uk: 'Стандартизуйте route-based VTI (`vpnt*`) або явно фіксуйте гранулярні пари підмереж (`One tunnel per subnet pair`) у тунелях зі StrongSwan/PAN-OS/ASA.',
      pl: 'Standaryzuj interfejsy VTI (`vpnt*`) lub jawnie wymuszaj tryb `One tunnel per subnet pair` podczas integracji VPN ze StrongSwan/PAN-OS/ASA.'
    },
    'zscaler-chrome-doh-zpa-nxdomain': {
      uk: 'Блокуйте публічні canary-домени DoH через GPO/MDM браузера (`DnsOverHttpsMode = off`) і моніторте перехоплення DNS агентом ZCC.',
      pl: 'Wyłączaj przeglądarkowy DoH polityką GPO/MDM (`DnsOverHttpsMode = off`) dla domen canary i monitoruj statystyki przechwytywania DNS przez ZCC.'
    },
    'zscaler-vpn-10064-tunnel2-conflict': {
      uk: 'Чітко розмежовуйте `100.64.0.0/10` між ZCC і застарілим VPN split-tunnel, дозволяйте ZIA/ZPA `UDP/443` і виключайте конфлікти інспекції QUIC.',
      pl: 'Rozdzielaj zakres `100.64.0.0/10` między ZCC a starszym VPN split-tunnel, zezwalaj na ruch `UDP/443` do ZIA/ZPA i kontroluj wyjątki QUIC.'
    },
    'zscaler-gre-recursive-loop-branch': {
      uk: 'Прив’язуйте `/32` маршрути до Zscaler ZEN виключно через фізичний WAN next-hop (або окремий VRF) та задавайте `ip tcp adjust-mss 1360` на GRE-тунелях.',
      pl: 'Kieruj trasy `/32` do węzłów Zscaler ZEN wyłącznie przez fizyczny next-hop WAN (lub wydzielony VRF) i ustaw `ip tcp adjust-mss 1360` na interfejsach GRE.'
    },
    'ddi-msdcs-missing-ad-delegation': {
      uk: 'Додайте чек-ліст переходу DDI з перевіркою делегування NS `_msdcs.<forest>`, записів `_kerberos._tcp` і здоров’я реплікації AD одразу після перемикання.',
      pl: 'Dodaj bramkę wdrożeniową DDI weryfikującą delegację NS `_msdcs.<forest>`, rekordy SRV `_kerberos._tcp` oraz replikację AD po przełączeniu DNS.'
    },
    'ddi-iosxe-option82-giaddr-zero': {
      uk: 'Вимикайте вставку Option 82 на чистих L2-комутаторах доступу (`no ip dhcp snooping information option`) або уніфікуйте `ip dhcp relay information trust-all`.',
      pl: 'Wyłączaj Option 82 na przełącznikach czysto dostępowych L2 (`no ip dhcp snooping information option`) lub stosuj spójnie `ip dhcp relay information trust-all`.'
    },
    'ddi-anycast-tcp53-ecmp-split': {
      uk: 'Налаштуйте симетричне хешування ECMP (L3+L4) на всьому ядрі маршрутизації перед Anycast VIP та тестуйте `TCP/53` AXFR/EDNS під навантаженням.',
      pl: 'Skonfiguruj symetryczne haszowanie ECMP (L3+L4) w rdzeniu sieci przed adresami Anycast VIP oraz testuj połączenia `TCP/53` pod obciążeniem.'
    },
    'cf-flexible-ssl-301-redirect-loop': {
      uk: 'Закріпіть у Terraform режим `Full (Strict)` + Origin CA / mTLS (Authenticated Origin Pulls) та забороніть глобальний `Flexible` SSL.',
      pl: 'Wymuś w Terraform tryb `Full (Strict)` + certyfikaty Origin CA / mTLS (Authenticated Origin Pulls) i zablokuj globalne wdrożenia trybu `Flexible`.'
    },
    'akamai-origin-shield-utm-cache-miss': {
      uk: 'Видаляйте маркетингові параметри (`utm_*`, `fbclid`, `gclid`) у правилах Cache Key Property Manager та перевіряйте `X-Cache` у стейджингу.',
      pl: 'Usuwaj parametry marketingowe (`utm_*`, `fbclid`, `gclid`) w regułach Cache Key w Property Manager i weryfikuj współczynnik trafień `X-Cache` przed produkcją.'
    },
    'netskope-publisher-green-lan-blocked': {
      uk: 'Перевіряйте синтетичну доступність TCP/DNS із самої ОС Publisher до цільових сервісів (не лише зелений статус контрольної панелі в хмарі).',
      pl: 'Weryfikuj syntetyczną łączność TCP/DNS bezpośrednio z systemu operacyjnego Publisher do zasobów docelowych, nie polegając wyłącznie na zielonym statusie w panelu.'
    },
    'pki-missing-intermediate-python-ios': {
      uk: 'Тестуйте повний ланцюжок X.509 (`leaf + intermediate`) клієнтами без AIA (`openssl s_client -verify_return_error` і Python `requests`) у CI/CD.',
      pl: 'Waliduj kompletny łańcuch X.509 (`leaf + intermediate`) klientami bez obsługi AIA (`openssl s_client -verify_return_error`, Python `requests`) w CI/CD.'
    },
    'pki-offline-root-crl-nextupdate-expired': {
      uk: 'Моніторте термін `NextUpdate` у CRL як Root CA, так і Sub-CA в Prometheus/SIEM із алертами за 60/30 днів та регламентними церемоніями перепідпису.',
      pl: 'Monitoruj daty `NextUpdate` list CRL dla Root CA i Sub-CA w Prometheus/SIEM z wyprzedzeniem 60/30 dni oraz zaplanowanymi ceremoniami HSM.'
    },
    'e2e-aws-tgw-missing-appliance-mode': {
      uk: 'Закріпіть `ApplianceModeSupport=enable` у базових Terraform-модулях TGW Inspection VPC та перевіряйте міжзонову симетрію під час хаос-тестів.',
      pl: 'Wymuś `ApplianceModeSupport=enable` w modułach Terraform dla AWS TGW Inspection VPC i testuj symetrię między strefami AZ w testach niezawodności.'
    },
    'e2e-f5-onearm-missing-snat-triangle': {
      uk: 'Стандартизуйте `SNAT Pool` (+ заголовок `X-Forwarded-For`) на всіх одноплечих F5 Virtual Server, якщо бекенди не шлють відповідь через BIG-IP.',
      pl: 'Standaryzuj użycie pul SNAT (+ nagłówek `X-Forwarded-For`) na jednoramiennych wirtualnych serwerach F5, gdy backendy nie używają BIG-IP jako bramy.'
    },
    'e2e-k8s-cilium-local-etp-rpfilter': {
      uk: 'Фіксуйте `rp_filter=2` (`all=0`) у базових шаблонах вузлів Kubernetes, узгоджуйте `preStop` із часом збіжності BGP ToR і перевіряйте `hubble observe`.',
      pl: 'Ustaw `rp_filter=2` (`all=0`) w bazowych obrazach węzłów Kubernetes, dopasuj opóźnienia `preStop` do konwergencji BGP ToR i monitoruj `hubble observe`.'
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

  // 31. f5-cmp-irule-session-pinning
  reg(
    'f5-cmp-irule-session-pinning',
    {
      title: 'Насичення ядра CPU-0 (`tmm0`) у F5 BIG-IP (демоція CMP) через глобальну змінну iRule',
      severity: 'P1 - Критичний',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / CMP',
      stage1: {
        ticketSummary:
          'Під час пікового навантаження (`8 Gbps`) клієнти отримують хаотичні 504 таймаути на `vs_checkout_443`. Загальне завантаження CPU приладу показує лише `14%`, але транзакції checkout зависають.',
        reportedTopology:
          'Active-Standby пара F5 BIG-IP i5800 (8 потоків TMM через DAG CMP), що обслуговує `vs_checkout_443` із новим iRule на базі `$::rate_tracker`.',
        initialConstraints:
          'Не перемикайте HA-кластер у пік без доведеної першопричини та збережіть доступність сесій.'
      },
      stage2Probes: {
        'f5cmp-probe-tmm': {
          label: 'Перевірити завантаження кожного ядра TMM та причину демоції CMP на Virtual Server',
          analysis:
            'Високосигнальний доказ: загальний CPU лише `14%`, проте `tmm0` завантажене на `99.4%` при простої `tmm1..7` — префікс `$::rate_tracker` примусово вимкнув CMP і прикував весь трафік `vs_checkout_443` до одного `tmm0`!'
        },
        'f5cmp-probe-pool': {
          label: 'Перевірити доступність учасників пулу та статус моніторів ECV',
          analysis:
            'Підтвердження: усі 8 серверів пулу здорові (<12 мс RTT); вузьке місце суто в `tmm0` на BIG-IP.'
        },
        'f5cmp-probe-ha': {
          label: 'Перевірити DSC ConfigSync та статус HA failover',
          analysis:
            'Марна проба (+8 хв MTTR): перехід на Standby з таким самим iRule миттєво перевантажить його `tmm0`.'
        },
        'f5cmp-probe-mgmt': {
          label: 'Перевірити памʼять Linux control-plane (`top`) і демон `restjavad`',
          analysis:
            'Марна проба (+10 хв MTTR): ядра TMM data-plane працюють незалежно від Linux host CPU.'
        }
      },
      stage3Hypotheses: {
        'f5cmp-hyp-1': {
          label: 'Глобальна Tcl-змінна (`$::`) у новому iRule вимкнула багатоядерний CMP, привʼязавши `vs_checkout_443` виключно до `tmm0` (`99.4%`).',
          feedback: 'Підтверджено етапом 2: `show ltm virtual` явно вказує демоцію CMP через `::rate_tracker`.'
        },
        'f5cmp-hyp-2': {
          label: 'Апаратний DAG-хеш на магістральному транку комутатора зламався і шле все на один порт.',
          feedback: 'Спростовано: сам TMOS повідомив програмну демоцію `CMP Mode: Disabled`.'
        },
        'f5cmp-hyp-3': {
          label: 'Бекенд вичерпав ефемерні порти SNAT на Self-IP.',
          feedback: 'Спростовано: на кожному сервері менше 200 активних зʼєднань і немає скидань SNAT.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5cmp-act-safe': {
            label: 'Замінити `$::rate_tracker` на CMP-сумісні `static::` + `table` (або тимчасово зняти шумний iRule на `vs_checkout_443` для миттєвого відновлення CMP) та перевірити баланс `tmm0..7`.',
            feedback: 'Правильне рішення: одразу повертає багатоядерний розподіл DAG CMP без простою.'
          },
          'f5cmp-act-failover': {
            label: 'Виконати терміновий HA failover на Standby прилад.',
            feedback: 'Хибно: Standby отримає таке саме 99.4% перевантаження `tmm0` плюс скине несинхронізовані TLS-рукостискання.'
          },
          'f5cmp-act-reboot': {
            label: 'Запустити `bigstart restart tmm` у пікові години.',
            feedback: 'Аварійний збій: покладе всі сусідні здорові Virtual Servers без виправлення iRule.'
          }
        },
        preconditions: ['Збережіть UCS-архів до редагування iRules.', 'Розмежуйте константи `static::` та спільний стан `table`.'],
        riskWarning: 'Ніколи не використовуйте глобальні `$::` змінні в промислових F5 iRules — лише `table` або `static::`.'
      }
    },
    {
      title: 'Wysycenie rdzenia `tmm0` w F5 BIG-IP (democja CMP) przez globalną zmienną iRule',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / CMP',
      stage1: {
        ticketSummary:
          'Podczas szczytu ruchu (`8 Gbps`) użytkownicy dostają losowe timeouty 504 na `vs_checkout_443`. Całkowite CPU urządzenia pokazuje `14%`, ale transakcje checkout stoją.',
        reportedTopology:
          'Para Active-Standby F5 BIG-IP i5800 (8 wątków TMM przez DAG CMP) obsługująca `vs_checkout_443` z nową regułą iRule odwołującą się do `$::rate_tracker`.',
        initialConstraints:
          'Nie przełączaj klastra HA w szczycie bez dowodu i utrzymaj dostępność sesji.'
      },
      stage2Probes: {
        'f5cmp-probe-tmm': {
          label: 'Sprawdź użycie CPU per wątek TMM oraz powód democji CMP na Virtual Server',
          analysis:
            'Kluczowy dowód: ogólne CPU wynosi `14%`, bo `tmm1..7` odpoczywają, podczas gdy `tmm0` ma `99.4%` — prefiks `$::rate_tracker` wyłączył CMP i spiął cały `vs_checkout_443` z jednym rdzeniem `tmm0`!'
        },
        'f5cmp-probe-pool': {
          label: 'Zweryfikuj dostępność członków puli i status monitorów ECV',
          analysis:
            'Potwierdzenie: wszystkie 8 serwerów w puli są zdrowe (<12 ms RTT); wąskie gardło leży w `tmm0`.'
        },
        'f5cmp-probe-ha': {
          label: 'Sprawdź stan DSC ConfigSync i failover HA',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): failover na Standby z tą samą regułą iRule równie szybko zatka tamtejszy `tmm0`.'
        },
        'f5cmp-probe-mgmt': {
          label: 'Sprawdź pamięć Linux control-plane (`top`) i demona `restjavad`',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): wątki TMM data-plane działają niezależnie od harmonogramu Linuxa.'
        }
      },
      stage3Hypotheses: {
        'f5cmp-hyp-1': {
          label: 'Globalna zmienna Tcl (`$::`) w nowej regule iRule wyłączyła wielordzeniowy CMP, przypinając `vs_checkout_443` wyłącznie do `tmm0` (`99.4%`).',
          feedback: 'Potwierdzone: `show ltm virtual` jawnie zgłasza democję CMP z powodu `::rate_tracker`.'
        },
        'f5cmp-hyp-2': {
          label: 'Sprzętowe haszowanie DAG na przełączniku wyżej wysyła cały ruch na jeden port.',
          feedback: 'Obalone: TMOS wprost zgłosił programową democję `CMP Mode: Disabled`.'
        },
        'f5cmp-hyp-3': {
          label: 'Serwery checkout wyczerpały porty efemeryczne SNAT na Self-IP.',
          feedback: 'Obalone: poniżej 200 sesji na węzeł i brak błędów `tm.rstcause`.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5cmp-act-safe': {
            label: 'Zastąp `$::rate_tracker` przez bezpieczne dla CMP `static::` + `table` (lub tymczasowo odepnij iRule od `vs_checkout_443`, by odzyskać CMP natychmiast) i potwierdź balans na `tmm0..7`.',
            feedback: 'Poprawna naprawa: przywraca natychmiastową pracę wielordzeniową DAG CMP bez przestoju.'
          },
          'f5cmp-act-failover': {
            label: 'Wymuś failover HA na urządzenie Standby.',
            feedback: 'Nieskuteczne i zakłócające: Standby ma identyczny błąd iRule oraz zrywa niezsynchronizowane sesje TLS.'
          },
          'f5cmp-act-reboot': {
            label: 'Wykonaj `bigstart restart tmm` w środku dnia.',
            feedback: 'Poważna awaria: zrywa wszystkie zdrowe Virtual Servery naraz bez usunięcia wadliwego iRule.'
          }
        },
        preconditions: ['Zapisz kopię UCS przed zmianą iRules.', 'Oddziel stałe `static::` od współdzielonej pamięci `table`.'],
        riskWarning: 'Nigdy nie używaj zmiennych globalnych `$::` w produkcyjnych regułach F5 iRule — stosuj wyłącznie `table` lub `static::`.'
      }
    }
  );

  // 32. f5-http2-grpc-alpn-downgrade
  reg(
    'f5-http2-grpc-alpn-downgrade',
    {
      title: 'Збій gRPC API (`RST_STREAM`) на F5 BIG-IP через відсутній `serverside` HTTP/2 профіль',
      severity: 'P2 - Високий',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / HTTP2',
      stage1: {
        ticketSummary:
          'Новий мікросервіс **gRPC поверх TLS (`ALPN h2`)** повертає `502 / PROTOCOL_ERROR` крізь `vs_grpc_api_443`, хоча прямий `curl --http2` до подів працює.',
        reportedTopology:
          'Клієнти gRPC -> `vs_grpc_api_443` (`ClientSSL + HTTP + http2_client`) -> HTTPS-пул `pool_k8s_grpc_8443` (`ServerSSL`).',
        initialConstraints:
          'Зберегти наскрізне TLS-шифрування та бінарне кадрування HTTP/2 до бекенд-подів.'
      },
      stage2Probes: {
        'f5h2-probe-vs': {
          label: 'Перевірити профілі `http2` та SSL (`clientside` проти `serverside`) на `vs_grpc_api_443`',
          analysis:
            'Високосигнальний доказ: `http2_client` стоїть лише на `clientside`, тож BIG-IP перетворює HTTP/2 на **HTTP/1.1** і стукає до gRPC-сервера як HTTP/1.1 без ALPN `h2`!'
        },
        'f5h2-probe-tcpdump': {
          label: 'Зняти `0.0:nnnp` трафік для аналізу розширень ALPN і причини RST',
          analysis:
            'Підтвердження: `ServerSSL ClientHello` виходить без розширення ALPN `h2`, через що бекенд одразу скидає зʼєднання.'
        },
        'f5h2-probe-snat': {
          label: 'Перевірити лічильники SNAT AutoMap',
          analysis:
            'Марна проба (+8 хв MTTR): мережева симетрія в нормі, проблема на рівні L7 HTTP/2->1.1.'
        },
        'f5h2-probe-cookie': {
          label: 'Перевірити таблицю cookie persistence',
          analysis:
            'Марна проба (+9 хв MTTR): gRPC рветься на першому потоці через версію HTTP, а не persistence.'
        }
      },
      stage3Hypotheses: {
        'f5h2-hyp-1': {
          label: 'Профіль `http2` привʼязано лише до `clientside`, через що BIG-IP переводить трафік у HTTP/1.1 на `serverside` ServerSSL до строгого gRPC-бекенда.',
          feedback: 'Підтверджено етапом 2: немає `http2` у контексті `serverside` та відсутній ALPN `h2` у серверному ClientHello.'
        },
        'f5h2-hyp-2': {
          label: 'SAN сертифіката ClientSSL відхилив запити клієнтів.',
          feedback: 'Спростовано: фронтендне TLS-рукостискання `ALPN h2` пройшло успішно.'
        },
        'f5h2-hyp-3': {
          label: 'Поди Kubernetes відкинули TCP через відсутній SNAT.',
          feedback: 'Спростовано: відповідь помилки повернулася від бекенда після ServerSSL.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5h2-act-safe': {
            label: 'Додати профіль HTTP/2 у контекст `serverside` (`http2_server`, `activation-modes { alpn }`) поруч із профілем `http` для наскрізного `h2`.',
            feedback: 'Правильне рішення: забезпечує двосторонній ALPN `h2` і безперервний gRPC трафік.'
          },
          'f5h2-act-del-http': {
            label: 'Видалити `http` і `http2` та перевести VS у `Performance L4`.',
            feedback: 'Втрата L7-контролю: знищує SSL-термінацію, `XFF` і розриває L7-мультиплексування gRPC.'
          },
          'f5h2-act-disable-ssl': {
            label: 'Повністю вимкнути `ServerSSL`.',
            feedback: 'Порушує вимогу наскрізного шифрування й не пустить до TLS-gRPC подів.'
          }
        },
        preconditions: ['Переконайтеся, що версія TMOS підтримує MRF HTTP/2 full-proxy `serverside` ALPN.'],
        riskWarning: 'Не чіпляйте примусовий `http2_server (always)` на пули зі старими HTTP/1.1 серверами без режиму `alpn`.'
      }
    },
    {
      title: 'Awaria API gRPC (`RST_STREAM`) na F5 BIG-IP z powodu braku profilu HTTP/2 `serverside`',
      severity: 'P2 - Wysoki',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / HTTP2',
      stage1: {
        ticketSummary:
          'Nowy mikroserwis **gRPC po TLS (`ALPN h2`)** zwraca `502 / PROTOCOL_ERROR` przez `vs_grpc_api_443`, choć bezpośredni `curl --http2` do Podów działa.',
        reportedTopology:
          'Klienci gRPC -> `vs_grpc_api_443` (`ClientSSL + HTTP + http2_client`) -> pula HTTPS `pool_k8s_grpc_8443` (`ServerSSL`).',
        initialConstraints:
          'Utrzymaj szyfrowanie end-to-end TLS oraz ramkowanie HTTP/2 do Podów gRPC.'
      },
      stage2Probes: {
        'f5h2-probe-vs': {
          label: 'Sprawdź przypisane profile `http2` i SSL (`clientside` vs `serverside`) na `vs_grpc_api_443`',
          analysis:
            'Kluczowe trafienie: `http2_client` działa wyłącznie po stronie `clientside` — BIG-IP zamienia ruch na **HTTP/1.1** i łączy się z backendem gRPC bez ALPN `h2`!'
        },
        'f5h2-probe-tcpdump': {
          label: 'Przechwyć `0.0:nnnp` dla weryfikacji ALPN oraz powodu RST',
          analysis:
            'Potwierdzenie: `ServerSSL ClientHello` nie wysyła rozszerzenia ALPN `h2`, co skutkuje natychmiastowym `RST_STREAM` backendu.'
        },
        'f5h2-probe-snat': {
          label: 'Sprawdź liczniki SNAT AutoMap',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): symetria L3/L4 działa poprawnie, błąd dotyczy degradacji HTTP/2->1.1.'
        },
        'f5h2-probe-cookie': {
          label: 'Sprawdź tablicę persystencji cookie',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): gRPC pada przy samym zestawieniu strumienia L7.'
        }
      },
      stage3Hypotheses: {
        'f5h2-hyp-1': {
          label: 'Profil `http2` podpięto tylko dla `clientside`, przez co BIG-IP degraduje ruch do HTTP/1.1 na `serverside` ServerSSL przed serwerami gRPC.',
          feedback: 'Potwierdzone: `tmsh list` wykazuje brak profilu `http2` po stronie `serverside`.'
        },
        'f5h2-hyp-2': {
          label: 'SAN certyfikatu ClientSSL odrzucił połączenia klientów.',
          feedback: 'Obalone: handshake po stronie klienta (`ALPN h2`) przeszedł pomyślnie.'
        },
        'f5h2-hyp-3': {
          label: 'Pody Kubernetes odrzuciły pakiety przez brak SNAT.',
          feedback: 'Obalone: odpowiedź błędu wróciła poprawnie po zestawieniu ServerSSL.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5h2-act-safe': {
            label: 'Podepnij profil HTTP/2 w kontekście `serverside` (`http2_server` z `activation-modes { alpn }`) obok profilu `http` dla pełnego `h2` end-to-end.',
            feedback: 'Poprawne rozwiązanie: negocjuje `h2` po obu stronach TMM, przywracając ruch gRPC.'
          },
          'f5h2-act-del-http': {
            label: 'Usuń profile `http` oraz `http2` i zmień VS na `Performance L4`.',
            feedback: 'Utrata kontroli: likwiduje terminację TLS, `XFF` oraz multipleksowanie L7 HTTP/2.'
          },
          'f5h2-act-disable-ssl': {
            label: 'Wyłącz `ServerSSL` po stronie puli.',
            feedback: 'Narusza szyfrowanie end-to-end i nie połączy się z Podami wymagającymi TLS.'
          }
        },
        preconditions: ['Zweryfikuj obsługę MRF HTTP/2 full-proxy `serverside` ALPN w swojej wersji TMOS.'],
        riskWarning: 'Nie przypinaj wymuszonego `http2_server (always)` do wspólnych pul HTTP/1.1 bez trybu negocjacji `alpn`.'
      }
    }
  );

  // 33. f5-ecv-monitor-keepalive-halfopen
  reg(
    'f5-ecv-monitor-keepalive-halfopen',
    {
      title: 'ECV-монітор F5 BIG-IP помилково кладе живий пул (`відсутній Host / Connection: close`)',
      severity: 'P1 - Критичний',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / Монітори здоровʼя',
      stage1: {
        ticketSummary:
          'Одразу після оновлення `send`-рядка кастомного HTTPS ECV-монітора всі 4 живі сервери пулу `pool_erp_https` стали `Offline`, хоча `curl -k https://10.30.20.11:8443/health` повертає `200 OK`.',
        reportedTopology:
          'F5 BIG-IP LTM (`10.30.20.5` non-floating Self-IP) -> SNI-бекенди Nginx/Envoy (`10.30.20.11-.14:8443`).',
        initialConstraints:
          'Не повертайтеся на примітивний `gateway_icmp` назавжди — відновіть коректний L7 ECV-монітор.'
      },
      stage2Probes: {
        'f5ecv-probe-mon': {
          label: 'Переглянути точні `send`/`recv` рядки монітора та логи демона `bigd`',
          analysis:
            'Високосигнальний доказ: у `HTTP/1.1` за RFC 7230 обовʼязковий заголовок **`Host:`** та `Connection: Close\\r\\n\\r\\n` — голий запит `GET /health HTTP/1.1` отримав `400 Bad Request`!'
        },
        'f5ecv-probe-curl': {
          label: 'Порівняти `curl` проти сирого `openssl s_client` без `Host:`',
          analysis:
            'Підтвердження: `curl` сам підставляє `Host:`, тому проходив, а сирий HTTP/1.1 без `Host:` отримував `400`.'
        },
        'f5ecv-probe-route': {
          label: 'Перевірити таблицю маршрутів Self-IP до `10.30.20.0/24`',
          analysis:
            'Марна проба (+7 хв MTTR): `SSL_connect ok` у `bigd` уже довів L3/TLS досяжність.'
        },
        'f5ecv-probe-snat': {
          label: 'Перевірити налаштування SNAT на Virtual Server',
          analysis:
            'Марна проба (+9 хв MTTR): монітори `bigd` завжди виходять із non-floating Self-IP незалежно від SNAT.'
        }
      },
      stage3Hypotheses: {
        'f5ecv-hyp-1': {
          label: 'Рядок `send` HTTP/1.1 ECV не містив обовʼязкових заголовків `Host:` та `Connection: Close\\r\\n\\r\\n`, через що бекенди відповідали `400 Bad Request`.',
          feedback: 'Підтверджено логами `bigd`: `HTTP/1.1 400 Bad Request` одразу після `SSL_connect ok`.'
        },
        'f5ecv-hyp-2': {
          label: 'Моніторам потрібен Floating Self-IP.',
          feedback: 'Спростовано: архітектурно монітори працюють через non-floating Self-IP кожного вузла.'
        },
        'f5ecv-hyp-3': {
          label: 'Прострочилися TLS-сертифікати на всіх 4 бекендах.',
          feedback: 'Спростовано: `SSL_connect ok` відбувся успішно.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5ecv-act-safe': {
            label: 'Оновити `send` рядок до `"GET /health HTTP/1.1\\r\\nHost: erp.corp.example\\r\\nConnection: Close\\r\\n\\r\\n"` із перевіркою `200 OK` та підтвердити підняття пулу.',
            feedback: 'Правильне виправлення: задовольняє RFC 7230 `Host:` та акуратно закриває сокети монітора.'
          },
          'f5ecv-act-icmp': {
            label: 'Змінити HTTPS ECV на `gateway_icmp` назавжди.',
            feedback: 'Небезпечно: завислий веб-сервер із `500 Error` досі відповідатиме на ICMP ping.'
          },
          'f5ecv-act-recv-empty': {
            label: 'Залишити поле `recv` порожнім.',
            feedback: 'Маскує аварії: навіть відповідь `400`/`503` вважатиметься успішною!'
          }
        },
        preconditions: ['Перевірте, чи бекенд також потребує TLS SNI (`server-name`) у моніторі.'],
        riskWarning: 'Завжди включайте `Host:` і `Connection: Close\\r\\n\\r\\n` у кастомні HTTP/1.1 ECV-монітори.'
      }
    },
    {
      title: 'Monitor ECV F5 BIG-IP błędnie oznacza zdrową pulę jako Offline (`brak Host / Connection: close`)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / Monitory zdrowia',
      stage1: {
        ticketSummary:
          'Natychmiast po aktualizacji ciągu `send` własnego monitora HTTPS ECV wszystkie 4 zdrowe serwery `pool_erp_https` przeszły w `Offline`, choć `curl -k https://10.30.20.11:8443/health` zwraca `200 OK`.',
        reportedTopology:
          'F5 BIG-IP LTM (`10.30.20.5` non-floating Self-IP) -> backendy Nginx/Envoy ze ścisłym SNI/HTTP1.1 (`10.30.20.11-.14:8443`).',
        initialConstraints:
          'Nie przełączaj na stałe na prymitywny `gateway_icmp`; napraw monitor ECV warstwy L7.'
      },
      stage2Probes: {
        'f5ecv-probe-mon': {
          label: 'Sprawdź ciągi `send`/`recv` monitora oraz logi demona `bigd`',
          analysis:
            'Kluczowy dowód: `HTTP/1.1` wg RFC 7230 wymaga nagłówka **`Host:`** oraz `Connection: Close\\r\\n\\r\\n` — samo `GET /health HTTP/1.1` dostało `400 Bad Request`!'
        },
        'f5ecv-probe-curl': {
          label: 'Porównaj `curl` z surowym `openssl s_client` bez nagłówka `Host:`',
          analysis:
            'Potwierdzenie: `curl` automatycznie dopisuje `Host:`, podczas gdy surowy HTTP/1.1 bez `Host:` dostaje `400`.'
        },
        'f5ecv-probe-route': {
          label: 'Sprawdź tablicę tras Self-IP do `10.30.20.0/24`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): `SSL_connect ok` w `bigd` dowodzi już pełnej łączności sieciowej.'
        },
        'f5ecv-probe-snat': {
          label: 'Sprawdź konfigurację SNAT na Virtual Serverze',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): monitory `bigd` zawsze wychodzą z non-floating Self-IP niezależnie od SNAT.'
        }
      },
      stage3Hypotheses: {
        'f5ecv-hyp-1': {
          label: 'Ciąg `send` HTTP/1.1 ECV nie zawierał wymaganych nagłówków `Host:` i `Connection: Close\\r\\n\\r\\n`, przez co backendy odrzucały sondy kodem `400 Bad Request`.',
          feedback: 'Potwierdzone logami `bigd`: `HTTP/1.1 400 Bad Request` po udanym `SSL_connect ok`.'
        },
        'f5ecv-hyp-2': {
          label: 'Monitory potrzebują Floating Self-IP.',
          feedback: 'Obalone: F5 celowo monitoruje pule z dedykowanych non-floating Self-IP każdego urządzenia.'
        },
        'f5ecv-hyp-3': {
          label: 'Certyfikaty TLS wygasły na wszystkich 4 serwerach.',
          feedback: 'Obalone: `SSL_connect ok` zakończył się sukcesem.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5ecv-act-safe': {
            label: 'Popraw `send` na `"GET /health HTTP/1.1\\r\\nHost: erp.corp.example\\r\\nConnection: Close\\r\\n\\r\\n"` z oczekiwaniem `200 OK` i zweryfikuj powrót puli.',
            feedback: 'Poprawna naprawa: spełnia RFC 7230 dla `Host:` i zamyka gniazda sond `Connection: Close`.'
          },
          'f5ecv-act-icmp': {
            label: 'Zastąp monitor HTTPS prostym `gateway_icmp`.',
            feedback: 'Groźna regresja: uszkodzona aplikacja zwracająca HTTP 500 nadal odpowiada na ping ICMP.'
          },
          'f5ecv-act-recv-empty': {
            label: 'Pozostaw pusty ciąg `recv`.',
            feedback: 'Ukrywa awarie: nawet odpowiedzi `400`/`503` zostaną uznane za zdrowy serwer!'
          }
        },
        preconditions: ['Sprawdź, czy backend wymaga również TLS SNI (`server-name`) w profilu monitora.'],
        riskWarning: 'Zawsze zawieraj `Host:` i `Connection: Close\\r\\n\\r\\n` w niestandardowych monitorach HTTP/1.1 ECV.'
      }
    }
  );

  // 34. cp-securexl-time-object-f2f
  reg(
    'cp-securexl-time-object-f2f',
    {
      title: 'Стрибок CPU `fwk0` до 100% на Check Point R82 (`F2F`) після додавання Time Object у правило',
      severity: 'P1 - Критичний',
      vendorDomain: 'Check Point R82 Quantum Gateway / SecureXL',
      stage1: {
        ticketSummary:
          'Після нічного Install Policy із розкладом `Business-Hours` у верхній частині правил пропускна здатність Check Point R82 впала з `12 Gbps` до `1.8 Gbps` із 100% завантаженням `fwk`.',
        reportedTopology:
          'Кластер Check Point R82 ClusterXL Active/Standby (`2` ядра SND + `10` інстансів `fwk` CoreXL) на виході в інтернет.',
        initialConstraints:
          'Не вимикайте інспекцію (`Accept Any` чи `fwaccel off`); відновіть прискорення SecureXL.'
      },
      stage2Probes: {
        'cpsxl-probe-stats': {
          label: 'Виконати `fwaccel stats -s` та `fwaccel stats -p` для оцінки відсотка `F2F` і причин',
          analysis:
            'Високосигнальний доказ: прискорення SecureXL впало з `96%` до `12%`, загнавши `88.1%` потоку в повільний шлях `F2F` через `Dynamic Time-Object` у Rule #4!'
        },
        'cpsxl-probe-top': {
          label: 'Порівняти завантаження ядер `SND` проти `fwk` у CoreXL',
          analysis:
            'Підтвердження: `SND` на `22%`, тоді як усі `fwk0..9` сидять на `98-100%` через F2F-обробку.'
        },
        'cpsxl-probe-cphaprob': {
          label: 'Перевірити стан ClusterXL (`cphaprob state`)',
          analysis:
            'Марна проба (+8 хв MTTR): перемикання на Standby відтворить ту саму деградацію `F2F`.'
        },
        'cpsxl-probe-ethtool': {
          label: 'Перевірити черги `mq_mconfig` і лінки 25G',
          analysis:
            'Марна проба (+9 хв MTTR): фізичні порти й кільця RX чисті.'
        }
      },
      stage3Hypotheses: {
        'cpsxl-hyp-1': {
          label: 'Додавання `Time Object` до широкого Rule #4 зірвало шаблони SecureXL, спрямувавши 88% трафіку на `F2F` (`100% CPU fwk`).',
          feedback: 'Підтверджено `fwaccel stats`: `88.1% F2F` через `Time-Object Rule #4`.'
        },
        'cpsxl-hyp-2': {
          label: 'Split-brain ClusterXL викликав подвійну обробку на обох шлюзах.',
          feedback: 'Спростовано: `cphaprob state` показує справний Active/Standby.'
        },
        'cpsxl-hyp-3': {
          label: 'Невистачало ядер SND для переривань NIC.',
          feedback: 'Спростовано: SND завантажений лише на 22%.'
        }
      },
      stage4Remediation: {
        actions: {
          'cpsxl-act-safe': {
            label: 'Прибрати широкий `Time Object` із Rule #4 (або опустити вузьке розкладове правило нижче швидких базових правил), виконати Install Policy і підтвердити `fwaccel stats -s > 90%`.',
            feedback: 'Правильний фікс: миттєво повертає KPPAK/UPPAK прискорення SecureXL і розвантажує `fwk`.'
          },
          'cpsxl-act-fwaccel-off': {
            label: 'Виконати `fwaccel off` для стабілізації.',
            feedback: 'Катастрофа: перекине всі 100% потоків у `F2F` та повністю покладе канал.'
          },
          'cpsxl-act-accept-all': {
            label: 'Поставити `Any -> Any -> Accept` першим правилом.',
            feedback: 'Критичне порушення безпеки підприємства.'
          }
        },
        preconditions: ['Збережіть історію ревізій у SmartConsole до Install Policy.'],
        riskWarning: 'Уникайте `Time Objects`, широких доменів і надмірного `Detailed Log` у високонавантажених верхніх правилах.'
      }
    },
    {
      title: 'Skok CPU `fwk0` do 100% w Check Point R82 (`F2F`) po dodaniu Time Object do reguły',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Check Point R82 Quantum Gateway / SecureXL',
      stage1: {
        ticketSummary:
          'Po nocnej instalacji polityki z harmonogramem `Business-Hours` w górnej części tabeli przepustowość Check Point R82 spadła z `12 Gbps` do `1.8 Gbps` przy 100% obciążeniu `fwk`.',
        reportedTopology:
          'Klaster Check Point R82 ClusterXL Active/Standby (`2` rdzenie SND + `10` instancji `fwk` CoreXL) na wyjściu internetowym.',
        initialConstraints:
          'Nie wyłączaj inspekcji (`Accept Any` ani `fwaccel off`); przywróć akcelerację SecureXL.'
      },
      stage2Probes: {
        'cpsxl-probe-stats': {
          label: 'Uruchom `fwaccel stats -s` oraz `fwaccel stats -p`, aby ocenić procent `F2F` i przyczyny',
          analysis:
            'Kluczowy dowód: akceleracja SecureXL spadła z `96%` do `12%`, zrzucając `88.1%` ruchu na powolną ścieżkę `F2F` przez `Dynamic Time-Object` w regule #4!'
        },
        'cpsxl-probe-top': {
          label: 'Porównaj obciążenie rdzeni `SND` i `fwk` w CoreXL',
          analysis:
            'Potwierdzenie: `SND` ma `22%`, podczas gdy wszystkie instancje `fwk0..9` duszą się na `98-100%`.'
        },
        'cpsxl-probe-cphaprob': {
          label: 'Sprawdź stan ClusterXL (`cphaprob state`)',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): failover na Standby przeniesie identyczny problem `F2F` na drugi węzeł.'
        },
        'cpsxl-probe-ethtool': {
          label: 'Sprawdź kolejki `mq_mconfig` i łącza 25G',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): warstwa fizyczna i pierścienie RX nie zgłaszają błędów.'
        }
      },
      stage3Hypotheses: {
        'cpsxl-hyp-1': {
          label: 'Dodanie `Time Object` do szerokiej reguły #4 zablokowało szablony SecureXL, kierując 88% sesji na ścieżkę `F2F` (`100% CPU fwk`).',
          feedback: 'Potwierdzone przez `fwaccel stats`: `88.1% F2F` z powodu `Time-Object Rule #4`.'
        },
        'cpsxl-hyp-2': {
          label: 'Split-brain ClusterXL wymusił podwójne przetwarzanie ruchu.',
          feedback: 'Obalone: `cphaprob state` potwierdza prawidłowe Active/Standby.'
        },
        'cpsxl-hyp-3': {
          label: 'Brakowało rdzeni SND do obsługi przerwań NIC.',
          feedback: 'Obalone: rdzenie SND pracują na poziomie zaledwie 22%.'
        }
      },
      stage4Remediation: {
        actions: {
          'cpsxl-act-safe': {
            label: 'Usuń szeroki `Time Object` z reguły #4 (lub przenieś wąską regułę czasową poniżej szybkich reguł bazowych), zainstaluj politykę i potwierdź `fwaccel stats -s > 90%`.',
            feedback: 'Poprawna naprawa: natychmiast przywraca odciążenie KPPAK/UPPAK SecureXL i odciąża `fwk`.'
          },
          'cpsxl-act-fwaccel-off': {
            label: 'Wykonaj `fwaccel off`, by ustabilizować kolejki.',
            feedback: 'Katastrofa: zrzuci 100% ruchu na `F2F`, jeszcze bardziej dławiąc przepustowość.'
          },
          'cpsxl-act-accept-all': {
            label: 'Dodaj `Any -> Any -> Accept` jako regułę #1.',
            feedback: 'Krytyczne złamanie bezpieczeństwa sieci.'
          }
        },
        preconditions: ['Zachowaj poprzednią rewizję bazy w SmartConsole przed Install Policy.'],
        riskWarning: 'Unikaj `Time Objects`, szerokich obiektów domenowych oraz `Detailed Log` w regułach o największym wolumenie ruchu.'
      }
    }
  );

  // 35. cp-manual-nat-missing-local-arp
  reg(
    'cp-manual-nat-missing-local-arp',
    {
      title: 'Блокування Manual Static NAT на Check Point R82 через відсутній Proxy ARP (`local.arp`)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Check Point R82 Quantum / NAT і Proxy ARP',
      stage1: {
        ticketSummary:
          'Новий DMZ-сервер (`172.16.40.25`) за Manual Static NAT VIP `198.51.100.77` недоступний з інтернету (навіть у логах Check Point немає жодного вхідного SYN), хоча внутрішні тести працюють.',
        reportedTopology:
          'ISP-роутер (`198.51.100.1/24`) -> зовнішній порт Check Point R82 (`eth0: 198.51.100.2/24`) -> DMZ (`172.16.40.0/24`).',
        initialConstraints:
          'Збережіть правило Manual Static NAT без перепризначення фізичного IP `eth0`.'
      },
      stage2Probes: {
        'cpnat-probe-arp': {
          label: 'Перевірити таблицю Proxy ARP (`$FWDIR/conf/local.arp` і `fw ctl arp`)',
          analysis:
            'Високосигнальний доказ: на відміну від Automatic NAT, **Manual NAT потребує явного `Proxy ARP` (`add arp proxy`)** — Check Point узагалі не відповідає на `ARP Who-has 198.51.100.77`!'
        },
        'cpnat-probe-tcpdump': {
          label: 'Зняти `tcpdump` на зовнішньому інтерфейсі `eth0` для перевірки ARP та TCP SYN',
          analysis:
            'Видно постійні ARP-запити від ISP без жодної відповіді Check Point і нуль вхідних `SYN`.'
        },
        'cpnat-probe-fwmonitor': {
          label: 'Запустити `fw monitor` усередині ядра шлюзу',
          analysis:
            'Марна проба (+8 хв MTTR): пакети не доходять до ядра, бо зламався ще рівень L2 ARP.'
        },
        'cpnat-probe-route': {
          label: 'Перевірити маршрути на DMZ у Gaia',
          analysis:
            'Марна проба (+9 хв MTTR): внутрішній маршрут до `172.16.40.25` у повному порядку.'
        }
      },
      stage3Hypotheses: {
        'cpnat-hyp-1': {
          label: 'Manual Static NAT VIP `198.51.100.77` не має запису Proxy ARP (`local.arp` / `add arp proxy`), через що Check Point ігнорує ARP-запити провайдера.',
          feedback: 'Підтверджено `tcpdump` (ARP-запити без відповіді) та порожнім `fw ctl arp`.'
        },
        'cpnat-hyp-2': {
          label: 'Anti-Spoofing на `eth0` дропнув пакети.',
          feedback: 'Спростовано: жоден IP-пакет не дійшов до `eth0` через відсутній ARP.'
        },
        'cpnat-hyp-3': {
          label: 'Security Policy шукала Post-NAT IP замість Pre-NAT VIP.',
          feedback: 'Спростовано: до політики справа навіть не дійшла через L2 ARP.'
        }
      },
      stage4Remediation: {
        actions: {
          'cpnat-act-safe': {
            label: 'Додати `add arp proxy ipv4-address 198.51.100.77 interface eth0` у Gaia (`save config`) і переконатися, що Security Policy дозволяє Pre-NAT `198.51.100.77`.',
            feedback: 'Правильний фікс: шлюз одразу віддає свій MAC провайдеру і пропускає вхідний трафік за Pre-NAT правилом.'
          },
          'cpnat-act-secondary-ip': {
            label: 'Повісити `198.51.100.77/24` як alias-інтерфейс прямо на `eth0`.',
            feedback: 'Хибна практика, що засмічує топологію маршрутизації та моніторинг кластера.'
          },
          'cpnat-act-disable-as': {
            label: 'Вимкнути Anti-Spoofing на `eth0`.',
            feedback: 'Знижує безпеку і все одно не відповідає на ARP.'
          }
        },
        preconditions: ['Переконайтеся, що `198.51.100.77` вільний у підмережі `eth0`.', 'На ClusterXL налаштуйте Proxy ARP із кластерною MAC-адресою на обох вузлах.'],
        riskWarning: 'Памʼятайте: Security Policy Check Point перевіряє **Pre-NAT** публічний VIP `198.51.100.77`.'
      }
    },
    {
      title: 'Odrzucenie Manual Static NAT w Check Point R82 przez brak Proxy ARP (`local.arp`)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Check Point R82 Quantum / NAT i Proxy ARP',
      stage1: {
        ticketSummary:
          'Nowy serwer DMZ (`172.16.40.25`) za Manual Static NAT VIP `198.51.100.77` jest nieosiągalny z internetu (brak jakichkolwiek SYN w logach Check Pointa), mimo że testy wewnętrzne działają.',
        reportedTopology:
          'Router ISP (`198.51.100.1/24`) -> zewnętrzny port Check Point R82 (`eth0: 198.51.100.2/24`) -> DMZ (`172.16.40.0/24`).',
        initialConstraints:
          'Zachowaj regułę Manual Static NAT bez zmiany fizycznego IP na `eth0`.'
      },
      stage2Probes: {
        'cpnat-probe-arp': {
          label: 'Sprawdź tablicę Proxy ARP (`$FWDIR/conf/local.arp` oraz `fw ctl arp`)',
          analysis:
            'Kluczowy dowód: w przeciwieństwie do Automatic NAT, **Manual NAT wymaga jawnego `Proxy ARP` (`add arp proxy`)** — brama w ogóle nie odpowiada na `ARP Who-has 198.51.100.77`!'
        },
        'cpnat-probe-tcpdump': {
          label: 'Uruchom `tcpdump` na zewnętrznym interfejsie `eth0` pod kątem ARP i TCP SYN',
          analysis:
            'Widać cykliczne zapytania ARP od routera ISP bez żadnej odpowiedzi oraz zero przychodzących `SYN`.'
        },
        'cpnat-probe-fwmonitor': {
          label: 'Odpal `fw monitor` w jądrze bramy',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): pakiety w ogóle nie wchodzą do jądra przez brak rozstrzygnięcia L2 ARP.'
        },
        'cpnat-probe-route': {
          label: 'Sprawdź routing do DMZ w Gaia',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): wewnętrzna ścieżka do `172.16.40.25` działa poprawnie.'
        }
      },
      stage3Hypotheses: {
        'cpnat-hyp-1': {
          label: 'Manual Static NAT VIP `198.51.100.77` nie posiada wpisu Proxy ARP (`local.arp` / `add arp proxy`), przez co Check Point ignoruje żądania ARP od ISP.',
          feedback: 'Potwierdzone przez `tcpdump` (zapytania ARP bez odpowiedzi) oraz pusty `fw ctl arp`.'
        },
        'cpnat-hyp-2': {
          label: 'Anti-Spoofing na `eth0` odrzucił pakiety przychodzące.',
          feedback: 'Obalone: do `eth0` nie dotarł ani jeden pakiet IP z powodu błędu ARP.'
        },
        'cpnat-hyp-3': {
          label: 'Security Policy sprawdzała IP Post-NAT zamiast Pre-NAT VIP.',
          feedback: 'Obalone: ruch nie doszedł nawet do oceny polityki.'
        }
      },
      stage4Remediation: {
        actions: {
          'cpnat-act-safe': {
            label: 'Dodaj `add arp proxy ipv4-address 198.51.100.77 interface eth0` w Gaia (`save config`) i upewnij się, że Security Policy zezwala na Pre-NAT `198.51.100.77`.',
            feedback: 'Poprawna naprawa: natychmiast uczy Check Pointa odpowiadać na ARP dla VIP i przyjmować ruch zgodnie z regułą Pre-NAT.'
          },
          'cpnat-act-secondary-ip': {
            label: 'Skonfiguruj `198.51.100.77/24` jako adres alias na `eth0`.',
            feedback: 'Zła praktyka zaśmiecająca topologię i monitorowanie klastra.'
          },
          'cpnat-act-disable-as': {
            label: 'Wyłącz Anti-Spoofing na `eth0`.',
            feedback: 'Osłabia bezpieczeństwo i nie rozwiązuje braku odpowiedzi ARP.'
          }
        },
        preconditions: ['Upewnij się, że `198.51.100.77` jest wolny w podsieci `eth0`.', 'W ClusterXL dodaj Proxy ARP spójnie z wirtualnym MAC klastra na obu węzłach.'],
        riskWarning: 'Pamiętaj, że Security Policy w Check Point ocenia publiczny VIP **Pre-NAT** `198.51.100.77`.'
      }
    }
  );

  // 36. cp-vpn-ts-unacceptable-supernet
  reg(
    'cp-vpn-ts-unacceptable-supernet',
    {
      title: 'Падіння Phase 2 (`TS_UNACCEPTABLE`) між Check Point R82 та StrongSwan через Supernetting',
      severity: 'P2 - Високий',
      vendorDomain: 'Check Point R82 VPN / IKEv2 Encryption Domain',
      stage1: {
        ticketSummary:
          'IKEv2 Phase 1 (`UP`) між HQ Check Point R82 та StrongSwan партнера встановлюється, проте Phase 2 Child SA одразу зривається без проходження трафіку.',
        reportedTopology:
          'Check Point Encryption Domain (`10.10.10.0/24` + `10.10.20.0/24`) -> StrongSwan (`strict selectors: 10.10.10.0/24, 10.10.20.0/24`).',
        initialConstraints:
          'Партнер відмовляється міняти `leftsubnet` на StrongSwan; налаштуйте сумісність з боку Check Point без зламу інших VPN-спільнот.'
      },
      stage2Probes: {
        'cpvpn-probe-elg': {
          label: 'Перевірити логи `vpnd.elg` / `ike.elg` на помилки IKEv2 Notify у Phase 2',
          analysis:
            'Високосигнальний доказ: Check Point обʼєднав два `/24` в **Supernet `10.10.0.0/16`**, і StrongSwan відбив `CREATE_CHILD_SA` із кодом **`TS_UNACCEPTABLE`**!'
        },
        'cpvpn-probe-tu': {
          label: 'Перевірити стан тунелів утилітою `vpn tu list`',
          analysis:
            'Підтвердження: Phase 1 живий, Phase 2 SAs відсутні.'
        },
        'cpvpn-probe-psk': {
          label: 'Перевірити Pre-Shared Secret та параметри IKEv2',
          analysis:
            'Марна проба (+8 хв MTTR): робоча Phase 1 уже довела збіг ключів і шифрів.'
        },
        'cpvpn-probe-nat': {
          label: 'Перевірити NAT-виключення (No-NAT)',
          analysis:
            'Марна проба (+9 хв MTTR): проблема в узгодженні селекторів Phase 2.'
        }
      },
      stage3Hypotheses: {
        'cpvpn-hyp-1': {
          label: 'Механізм Supernetting у Check Point стиснув `/24` підмережі в `10.10.0.0/16`, що викликало `TS_UNACCEPTABLE` від StrongSwan.',
          feedback: 'Підтверджено `vpnd.elg`: `TSi=[10.10.0.0/16]` -> `TS_UNACCEPTABLE`.'
        },
        'cpvpn-hyp-2': {
          label: 'Втрата DPD порвала Phase 1.',
          feedback: 'Спростовано: `vpn tu list` показує активну IKE Phase 1.'
        },
        'cpvpn-hyp-3': {
          label: 'ISP заблокував UDP/4500.',
          feedback: 'Спростовано: обмін `CREATE_CHILD_SA` та Notify проходить чисто.'
        }
      },
      stage4Remediation: {
        actions: {
          'cpvpn-act-safe': {
            label: 'Перевести режим тунелювання цієї партнерської VPN Community у `"One VPN tunnel per each pair of subnets"` (вимкнувши supernetting суто для цієї спільноти), встановити політику й перевірити `vpn tu`.',
            feedback: 'Правильний фікс: Check Point узгоджує точні `/24` селектори без впливу на решту VPN.'
          },
          'cpvpn-act-all-ip': {
            label: 'Вписати в Encryption Domain `0.0.0.0/0`.',
            feedback: 'Критична помилка: зламає перетин маршрутів та `TS_UNACCEPTABLE`.'
          },
          'cpvpn-act-ikev1': {
            label: 'Перевести партнера в IKEv1 Aggressive Mode.',
            feedback: 'Слабка криптографія й несумісність із політикою партнера.'
          }
        },
        preconditions: ['Ізолюйте налаштування `"per each pair of subnets"` у конкретній сумісній VPN Community.'],
        riskWarning: 'При сумісності Check Point із Cisco/PAN-OS/StrongSwan завжди перевіряйте поведінку Supernetting за замовчуванням.'
      }
    },
    {
      title: 'Błąd Fazy 2 (`TS_UNACCEPTABLE`) między Check Point R82 a StrongSwan przez Supernetting',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Check Point R82 VPN / Domena szyfrowania IKEv2',
      stage1: {
        ticketSummary:
          'IKEv2 Faza 1 (`UP`) między HQ Check Point R82 a partnerem StrongSwan zestawia się poprawnie, lecz Child SA Fazy 2 natychmiast upada bez przesyłu ruchu.',
        reportedTopology:
          'Check Point Encryption Domain (`10.10.10.0/24` + `10.10.20.0/24`) -> StrongSwan (`sztywne selektory: 10.10.10.0/24, 10.10.20.0/24`).',
        initialConstraints:
          'Partner nie zmieni `leftsubnet` po stronie StrongSwan; napraw po stronie Check Pointa bez psucia innych społeczności VPN.'
      },
      stage2Probes: {
        'cpvpn-probe-elg': {
          label: 'Przejrzyj logi `vpnd.elg` / `ike.elg` pod kątem komunikatów IKEv2 Notify w Fazie 2',
          analysis:
            'Kluczowy dowód: Check Point zsumował oba `/24` w **Supernet `10.10.0.0/16`**, a StrongSwan odrzucił `CREATE_CHILD_SA` błędem **`TS_UNACCEPTABLE`**!'
        },
        'cpvpn-probe-tu': {
          label: 'Sprawdź stan tuneli przez `vpn tu list`',
          analysis:
            'Potwierdzenie: Faza 1 jest aktywna, brak zainstalowanych SA Fazy 2.'
        },
        'cpvpn-probe-psk': {
          label: 'Zweryfikuj klucz PSK i zestaw szyfrów IKEv2',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): działająca Faza 1 już dowiodła zgodności kluczy.'
        },
        'cpvpn-probe-nat': {
          label: 'Sprawdź reguły No-NAT',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): problem leży w negocjacji selektorów Fazy 2.'
        }
      },
      stage3Hypotheses: {
        'cpvpn-hyp-1': {
          label: 'Domyślny Supernetting Check Pointa złączył podsieci `/24` w `10.10.0.0/16`, powodując `TS_UNACCEPTABLE` po stronie StrongSwan.',
          feedback: 'Potwierdzone przez `vpnd.elg`: `TSi=[10.10.0.0/16]` -> `TS_UNACCEPTABLE`.'
        },
        'cpvpn-hyp-2': {
          label: 'Utrata pakietów DPD zerwała Fazę 1.',
          feedback: 'Obalone: `vpn tu list` wykazuje aktywną Fazę 1.'
        },
        'cpvpn-hyp-3': {
          label: 'ISP wyciął port UDP/4500.',
          feedback: 'Obalone: komunikaty `CREATE_CHILD_SA` i Notify wymieniają się swobodnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'cpvpn-act-safe': {
            label: 'Przełącz zarządzanie tunelami w tej społeczności VPN na `"One VPN tunnel per each pair of subnets"` (wyłączając supernetting tylko dla tej pary), zainstaluj politykę i sprawdź `vpn tu`.',
            feedback: 'Poprawna naprawa: Check Point negocjuje dokładne selektory `/24` zgodnie ze StrongSwanem bez wpływu na resztę tuneli.'
          },
          'cpvpn-act-all-ip': {
            label: 'Ustaw `0.0.0.0/0` jako Encryption Domain.',
            feedback: 'Krytyczny błąd: grozi przejęciem ruchu internetowego i nadal nie przechodzi TS.'
          },
          'cpvpn-act-ikev1': {
            label: 'Cofnij tunel do IKEv1 Aggressive Mode.',
            feedback: 'Spadek bezpieczeństwa i niezgodność z konfiguracją partnera.'
          }
        },
        preconditions: ['Ogranicz tryb `"per each pair of subnets"` do właściwej społeczności VPN.'],
        riskWarning: 'Przy integracji Check Point z Cisco/PAN-OS/StrongSwan zawsze kontroluj domyślny Supernetting.'
      }
    }
  );

  // 37. zscaler-chrome-doh-zpa-nxdomain
  reg(
    'zscaler-chrome-doh-zpa-nxdomain',
    {
      title: 'ZPA `NXDOMAIN` у браузері Chrome через обхід перехоплення за допомогою DoH',
      severity: 'P2 - Високий',
      vendorDomain: 'Zscaler Client Connector (ZCC) / ZPA DNS',
      stage1: {
        ticketSummary:
          'Віддалені розробники в Chrome бачать **`DNS_PROBE_FINISHED_NXDOMAIN`** на `https://git.corp.internal`, проте `nslookup` і `ssh git.corp.internal` у терміналі працюють бездоганно.',
        reportedTopology:
          'Ноутбуки Windows 11 із ZCC (`ZIA Tunnel 2.0 + ZPA`) -> внутрішній сегмент ZPA `git.corp.internal` (`100.64.x.x`).',
        initialConstraints:
          'Не публікувати приватні домени в публічному DNS і зберегти Zero-Trust ZPA.'
      },
      stage2Probes: {
        'zsdoh-probe-cli': {
          label: 'Порівняти консольний `nslookup` із перевіркою DoH-канарки `use-application-dns.net`',
          analysis:
            'Високосигнальний доказ: термінал отримує `100.64.15.22` від ZPA, а Chrome слав зашифровані DoH-запити в `dns.google` поверх `443`, отримуючи публічний `NXDOMAIN`!'
        },
        'zsdoh-probe-logs': {
          label: 'Перевірити `ZSATunnel.log` і ZPA Live Logs',
          analysis:
            'Підтвердження: SSH через ZPA логується чисто — браузерні DNS-запити взагалі не доходили до ZCC.'
        },
        'zsdoh-probe-pac': {
          label: 'Перевірити правило `DIRECT` для `100.64.0.0/16` у PAC-файлі',
          analysis:
            'Марна проба (+8 хв MTTR): робочий SSH уже довів, що `100.64` маршрутизується коректно.'
        },
        'zsdoh-probe-connector': {
          label: 'Перезапустити App Connectors у ЦОД',
          analysis:
            'Марна проба (+11 хв MTTR): конектори справні (SSH працює), ви обірвете живі сесії.'
        }
      },
      stage3Hypotheses: {
        'zsdoh-hyp-1': {
          label: 'Увімкнений у Chrome **DNS-over-HTTPS (DoH)** оминув ZPA-перехоплення, запитавши `git.corp.internal` у публічного `dns.google` (`NXDOMAIN`).',
          feedback: 'Підтверджено `nslookup`: OS отримує `100.64.15.22`, Chrome обходить агент через DoH.'
        },
        'zsdoh-hyp-2': {
          label: 'PAC загорнув `100.64.15.22` у публічний ZIA.',
          feedback: 'Спростовано: Chrome упав ще на DNS до отримання `100.64.15.22`.'
        },
        'zsdoh-hyp-3': {
          label: 'ZPA App Connector не бачить AD DNS.',
          feedback: 'Спростовано: `ssh git.corp.internal` у тій самій мережі успішний.'
        }
      },
      stage4Remediation: {
        actions: {
          'zsdoh-act-safe': {
            label: 'Вимкнути Secure DNS (`DnsOverHttpsMode = off`) у Chrome/Edge через Intune/GPO, віддавати `NXDOMAIN` на `use-application-dns.net` і заблокувати публічні DoH у політиці ZIA.',
            feedback: 'Правильне рішення: повертає всі браузерні запити в OS/ZPA DNS без жодного ризику витоку.'
          },
          'zsdoh-act-pubdns': {
            label: 'Додати `10.20.30.40` для `git.corp.internal` у публічний DNS.',
            feedback: 'Порушує безпеку, розкриває внутрішню топологію й усе одно не активує ZPA `100.64`!'
          },
          'zsdoh-act-tunnel1': {
            label: 'Понизити ZCC до Tunnel 1.0.',
            feedback: 'Неефективно: браузерний DoH на порту `443` так само омине проксі, якщо не заблокований.'
          }
        },
        preconditions: ['Перевірте ADMX-шаблони Intune/GPO для Chrome, Edge та Firefox.'],
        riskWarning: 'У політиці блокування публічного DoH у ZIA не заблокуйте власні службові домени ZCC.'
      }
    },
    {
      title: 'ZPA `NXDOMAIN` w Chrome wywołane obejściem przez przeglądarkowy DoH',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Zscaler Client Connector (ZCC) / ZPA DNS',
      stage1: {
        ticketSummary:
          'Zdalni programiści dostają w Chrome **`DNS_PROBE_FINISHED_NXDOMAIN`** dla `https://git.corp.internal`, natomiast `nslookup` oraz `ssh git.corp.internal` w terminalu działają normalnie.',
        reportedTopology:
          'Laptopy Windows 11 z ZCC (`ZIA Tunnel 2.0 + ZPA`) -> segment ZPA `git.corp.internal` (`100.64.x.x`).',
        initialConstraints:
          'Nie publikuj wewnętrznych nazw w publicznym DNS i zachowaj architekturę Zero-Trust ZPA.'
      },
      stage2Probes: {
        'zsdoh-probe-cli': {
          label: 'Porównaj terminalowy `nslookup` ze sprawdzeniem kanarka DoH `use-application-dns.net`',
          analysis:
            'Kluczowe trafienie: OS otrzymuje `100.64.15.22` z ZPA, a Chrome wysłał zaszyfrowany DNS (`DoH`) po `443` wprost do `dns.google`, dostając publiczny `NXDOMAIN`!'
        },
        'zsdoh-probe-logs': {
          label: 'Sprawdź `ZSATunnel.log` i ZPA Live Logs',
          analysis:
            'Potwierdzenie: sesje SSH przechodzą przez ZPA poprawnie — zapytania DNS z Chrome w ogóle nie weszły do sterownika ZCC.'
        },
        'zsdoh-probe-pac': {
          label: 'Sprawdź wpis `DIRECT` dla `100.64.0.0/16` w pliku PAC',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): działający SSH dowodzi już prawidłowej obsługi `100.64`.'
        },
        'zsdoh-probe-connector': {
          label: 'Zrestartuj App Connectory w Data Center',
          analysis:
            'Nieprzydatny krok (+11 min MTTR): konektory są sprawne, przerwiesz tylko działające sesje SSH.'
        }
      },
      stage3Hypotheses: {
        'zsdoh-hyp-1': {
          label: 'Przeglądarkowy **DNS-over-HTTPS (DoH)** w Chrome ominął lokalny resolver ZPA, kierując zapytania o `git.corp.internal` do publicznego `dns.google` (`NXDOMAIN`).',
          feedback: 'Potwierdzone: `nslookup` zwraca `100.64.15.22`, a Chrome omija systemowy DNS.'
        },
        'zsdoh-hyp-2': {
          label: 'Plik PAC skierował `100.64.15.22` do ZIA.',
          feedback: 'Obalone: Chrome nie uzyskał w ogóle adresu `100.64.15.22` (`NXDOMAIN`).'
        },
        'zsdoh-hyp-3': {
          label: 'ZPA App Connector nie widzi wewnętrznego AD DNS.',
          feedback: 'Obalone: `ssh git.corp.internal` w tym samym segmencie działa poprawnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'zsdoh-act-safe': {
            label: 'Wyłącz Secure DNS (`DnsOverHttpsMode = off`) w Chrome/Edge przez Intune/GPO, zwracaj `NXDOMAIN` na `use-application-dns.net` i zablokuj publiczne serwery DoH w ZIA.',
            feedback: 'Poprawna naprawa: kieruje wszystkie zapytania przeglądarek z powrotem przez ZCC/ZPA DNS.'
          },
          'zsdoh-act-pubdns': {
            label: 'Wystaw `git.corp.internal -> 10.20.30.40` w publicznym DNS.',
            feedback: 'Wyciek topologii wewnętrznej i nadal nie uruchomi ZPA (`100.64`)!'
          },
          'zsdoh-act-tunnel1': {
            label: 'Cofnij ZCC do Tunnel 1.0.',
            feedback: 'Nieskuteczne: DoH w przeglądarce nadal idzie po `443`.'
          }
        },
        preconditions: ['Zweryfikuj szablony ADMX Intune/GPO dla Chrome, Edge i Firefox.'],
        riskWarning: 'W regule blokującej publiczne DoH na ZIA zachowaj wyjątki dla domeny kontrolnej samego ZCC.'
      }
    }
  );

  // 38. zscaler-vpn-10064-tunnel2-conflict
  reg(
    'zscaler-vpn-10064-tunnel2-conflict',
    {
      title: 'Падіння ZCC Tunnel 2.0 на TLS і колізія `100.64.0.0/10` зі старим split-tunnel VPN',
      severity: 'P2 - Високий',
      vendorDomain: 'Zscaler ZCC Tunnel 2.0 / DTLS та маршрутизація',
      stage1: {
        ticketSummary:
          'При одночасній роботі тимчасового AnyConnect VPN і оновленого ZCC Tunnel 2.0 користувачі ловлять гальмування SSH і повну втрату ZPA-порталів одразу після підключення VPN.',
        reportedTopology:
          'Ноутбуки (готельний Wi-Fi ріже `UDP/443`) + AnyConnect із маршрутом `100.64.0.0/10` + ZCC Tunnel 2.0.',
        initialConstraints:
          'Тимчасовий VPN потрібен ще на 4 тижні міграції; забезпечте чисте співіснування.'
      },
      stage2Probes: {
        'zs2-probe-log': {
          label: 'Проаналізувати `ZSATunnel.log` і `route print 100.64*` при активному VPN',
          analysis:
            'Подвійний доказ: (1) різаний `UDP/443` перевів Tunnel 2.0 у повільний TCP-over-TCP (`TLS TCP/443`), і (2) AnyConnect прописав **`100.64.0.0/10`** із меншою метрикою, перекривши ZPA `100.64.0.0/16`!'
        },
        'zs2-probe-mtu': {
          label: 'Перевірити MTU адаптера ZCC і список VPN Trusted Gateway Bypass',
          analysis:
            'Підтвердження: IP-адреси VPN-концентратора (`198.51.100.250`) немає в Bypass, тож ZCC загортав зовнішній трафік AnyConnect сам у себе (`подвійна інкапсуляція`)!'
        },
        'zs2-probe-ad': {
          label: 'Перевірити SAML-логін у `ZSATray.log`',
          analysis:
            'Марна проба (+7 хв MTTR): автентифікація SAML валідна.'
        },
        'zs2-probe-dns': {
          label: 'Очистити кеш DNS (`ipconfig /flushdns`)',
          analysis:
            'Марна проба (+9 хв MTTR): ZPA уже віддає `100.64.x.y`, який одразу провалюється в маршрут AnyConnect.'
        }
      },
      stage3Hypotheses: {
        'zs2-hyp-1': {
          label: 'AnyConnect перехопив `100.64.0.0/10`, ZCC не мав шлюзу VPN у Bypass, а блокований `UDP/443` загнав Tunnel 2.0 у TCP-over-TCP.',
          feedback: 'Підтверджено через `route print` (`100.64` конфлікт) та `ZSATunnel.log` (`DTLS -> TLS`).'
        },
        'zs2-hyp-2': {
          label: 'MTU `1380` на адаптері ZCC замалий для IPv4.',
          feedback: 'Спростовано: `1380` є нормою для DTLS; деградацію створює подвійне тунелювання та TCP-over-TCP.'
        },
        'zs2-hyp-3': {
          label: 'Протухли SAML-сесії ZPA.',
          feedback: 'Спростовано: `ZSATray` показує активну сесію.'
        }
      },
      stage4Remediation: {
        actions: {
          'zs2-act-safe': {
            label: 'Внести IP VPN-концентратора (`198.51.100.250`) у ZCC **VPN Trusted Gateway Bypass**, прибрати `100.64.0.0/16` зі split-include AnyConnect і дозволити `UDP/443` до вузлів Zscaler.',
            feedback: 'Правильне рішення: знімає подвійну інкапсуляцію, повертає ZPA-трафік і відновлює швидкий DTLS.'
          },
          'zs2-act-exclude-10064': {
            label: 'Додати `100.64.0.0/16` у ZCC Packet Filter Bypass.',
            feedback: 'Зруйнує ZPA: драйвер перестане перехоплювати власні синтетичні адреси!'
          },
          'zs2-act-disable-zpa': {
            label: 'Вимкнути ZPA на 4 тижні.',
            feedback: 'Зриває графік міграції без потреби.'
          }
        },
        preconditions: ['Інвентаризуйте всі split-include мережі та публічні VIP старого VPN перед стартом хвилі.'],
        riskWarning: 'Не допускайте, щоб корпоративні фаєрволи різали `UDP/443` до Zscaler під виглядом блокування QUIC.'
      }
    },
    {
      title: 'Spadek ZCC Tunnel 2.0 na TLS i kolizja `100.64.0.0/10` ze starym VPN split-tunnel',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Zscaler ZCC Tunnel 2.0 / DTLS i routing',
      stage1: {
        ticketSummary:
          'Użytkownicy łączący tymczasowo stary VPN AnyConnect obok ZCC Tunnel 2.0 zgłaszają zacinanie SSH oraz utratę dostępu do portali ZPA zaraz po podniesieniu VPN.',
        reportedTopology:
          'Laptopy (Wi-Fi blokuje/dławi `UDP/443`) + AnyConnect pchający `100.64.0.0/10` + ZCC Tunnel 2.0.',
        initialConstraints:
          'Stary VPN jest potrzebny jeszcze przez 4 tygodnie; zapewnij stabilne współistnienie.'
      },
      stage2Probes: {
        'zs2-probe-log': {
          label: 'Sprawdź `ZSATunnel.log` oraz `route print 100.64*` podczas aktywnego VPN',
          analysis:
            'Podwójny dowód: (1) blokada `UDP/443` zrzuciła Tunnel 2.0 na powolny TCP-over-TCP (`TLS TCP/443`) i (2) AnyConnect wstrzyknął **`100.64.0.0/10`** z niższą metryką, przykrywając pulę ZPA `100.64.0.0/16`!'
        },
        'zs2-probe-mtu': {
          label: 'Zweryfikuj MTU adaptera ZCC i listę VPN Trusted Gateway Bypass',
          analysis:
            'Potwierdzenie: publicznego IP koncentratora VPN (`198.51.100.250`) brakuje w Bypass, więc ZCC tuneluje pakiety zewnętrzne AnyConnect w swój własny tunel (`podwójna enkapsulacja`)!'
        },
        'zs2-probe-ad': {
          label: 'Zweryfikuj logowanie SAML w `ZSATray.log`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): sesja SAML jest ważna.'
        },
        'zs2-probe-dns': {
          label: 'Wyczyść lokalny cache DNS (`ipconfig /flushdns`)',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): ZPA zwraca `100.64.x.y`, który natychmiast wpada w tablicę tras AnyConnect.'
        }
      },
      stage3Hypotheses: {
        'zs2-hyp-1': {
          label: 'AnyConnect przejął `100.64.0.0/10`, ZCC nie miał bramy VPN w Bypass, a blokada `UDP/443` wymusiła wolny tryb TCP-over-TCP.',
          feedback: 'Potwierdzone przez `route print` (konflikt `100.64`) i `ZSATunnel.log` (`DTLS -> TLS`).'
        },
        'zs2-hyp-2': {
          label: 'MTU `1380` w ZCC jest zbyt niskie dla IPv4.',
          feedback: 'Obalone: `1380` to standard dla narzutu DTLS; zatory powoduje podwójna enkapsulacja oraz TCP-over-TCP.'
        },
        'zs2-hyp-3': {
          label: 'Wygasły asercje SAML w ZPA.',
          feedback: 'Obalone: `ZSATray` potwierdza poprawną sesję.'
        }
      },
      stage4Remediation: {
        actions: {
          'zs2-act-safe': {
            label: 'Dodaj IP koncentratora VPN (`198.51.100.250`) do **VPN Trusted Gateway Bypass** w ZCC, wyjmij `100.64.0.0/16` ze split-include AnyConnect oraz przepuść `UDP/443` do węzłów Zscaler.',
            feedback: 'Poprawne rozwiązanie: usuwa podwójne tunelowanie, przywraca priorytet tras ZPA i szybki transport DTLS.'
          },
          'zs2-act-exclude-10064': {
            label: 'Wyklucz `100.64.0.0/16` w ZCC Packet Filter Bypass.',
            feedback: 'Psuje ZPA całkowicie: wykluczenie własnego zakresu CGNAT zatrzymuje przechwytywanie ZPA!'
          },
          'zs2-act-disable-zpa': {
            label: 'Wyłącz ZPA globalnie na 4 tygodnie.',
            feedback: 'Niepotrzebnie zatrzymuje migrację.'
          }
        },
        preconditions: ['Zinwentaryzuj wszystkie sieci split-tunnel i bramy VPN przed migracją kolejnej grupy.'],
        riskWarning: 'Nie pozwalaj firewallom korporacyjnym blokować `UDP/443` do adresów Zscaler jako zwykłego ruchu QUIC.'
      }
    }
  );

  // 39. zscaler-gre-recursive-loop-branch
  reg(
    'zscaler-gre-recursive-loop-branch',
    {
      title: 'Рекурсивне падіння GRE-тунелю до Zscaler ZEN та втрата MSS `1436B` на філії',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE / Zscaler GRE на філії',
      stage1: {
        ticketSummary:
          'Одразу після `ip route 0.0.0.0 0.0.0.0 Tunnel10` до Zscaler ZEN (`165.225.200.10`) маршрутизатор кожну хвилину пише `%TUN-5-RECURDOWN`, а TLS зависає.',
        reportedTopology:
          'Cisco IOS-XE (`Gi0/0/0` -> ISP `198.51.100.1`) -> `Tunnel10` GRE (`dest 165.225.200.10`).',
        initialConstraints:
          'Зберегти вихід інтернету філії напряму в ZIA GRE без транзиту через ЦОД.'
      },
      stage2Probes: {
        'zsgre-probe-route': {
          label: 'Перевірити `show ip route 165.225.200.10` та конфіг `Tunnel10`',
          analysis:
            'Високосигнальний доказ: у таблиці немає `/32` маршруту до `165.225.200.10` через ISP, тому `0.0.0.0/0 -> Tunnel10` загортає тунельні пакети назад у самий тунель (`RECURDOWN`), плюс відсутній `ip tcp adjust-mss 1436`!'
        },
        'zsgre-probe-ping': {
          label: 'Виконати `df-bit` перевірку MTU через ISP проти GRE',
          analysis:
            'Підтвердження: `1500B - 24B GRE = 1476B MTU` -> граничний **TCP MSS = `1436` байт**.'
        },
        'zsgre-probe-nat': {
          label: 'Перевірити статистику NAT на філії',
          analysis:
            'Марна проба (+8 хв MTTR): збій трапляється через рекурсію до виходу пакета.'
        },
        'zsgre-probe-zscaler-auth': {
          label: 'Перевірити тікет провізіонування GRE у ZIA',
          analysis:
            'Марна проба (+9 хв MTTR): ZIA очікує стабільності тунелю з боку роутера.'
        }
      },
      stage3Hypotheses: {
        'zsgre-hyp-1': {
          label: 'Маршрут `0.0.0.0/0 -> Tunnel10` без закріпленого `/32` underlay маршруту до `165.225.200.10` спричинив рекурсію, а без `adjust-mss 1436` рветься TLS.',
          feedback: 'Підтверджено через `show ip route 165.225.200.10` (вказівка на `Tunnel10`).'
        },
        'zsgre-hyp-2': {
          label: 'Для GRE потрібен MSS `1360` як під IPsec.',
          feedback: 'Неточно: чистий GRE має 24B (`1436` MSS), а головне падіння спричинила рекурсія.'
        },
        'zsgre-hyp-3': {
          label: 'ISP фільтрує протокол GRE `47`.',
          feedback: 'Спростовано: сам IOS-XE скинув тунель повідомленням `%TUN-5-RECURDOWN`.'
        }
      },
      stage4Remediation: {
        actions: {
          'zsgre-act-safe': {
            label: 'Закріпити `ip route 165.225.200.10 255.255.255.255 198.51.100.1` (або винести underlay у Front-Door VRF) і додати `ip mtu 1476` + `ip tcp adjust-mss 1436` на `Tunnel10`.',
            feedback: 'Правильне виправлення: назавжди усуває рекурсію та запобігає PMTUD blackhole.'
          },
          'zsgre-act-keepalive-off': {
            label: 'Прибрати GRE `keepalive`.',
            feedback: 'Не лікує рекурсію й вимикає перемикання на резервний тунель.'
          },
          'zsgre-act-static-all': {
            label: 'Видалити `Tunnel10` і пустити `0.0.0.0/0` напряму в ISP.',
            feedback: 'Позбавляє філію хмарної фільтрації ZIA.'
          }
        },
        preconditions: ['Розділяйте underlay у Front-Door VRF (`fvrf`) або явних `/32` маршрутах для обох GRE VIP.'],
        riskWarning: 'Переконайтеся, що і Primary, і Secondary Zscaler VIP мають `/32` underlay маршрути перед `0.0.0.0/0`.'
      }
    },
    {
      title: 'Rekursywne zrywanie tunelu GRE do Zscaler ZEN i brak przycinania MSS `1436B` w oddziale',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE / Zscaler GRE w oddziale',
      stage1: {
        ticketSummary:
          'Zaraz po wpisaniu `ip route 0.0.0.0 0.0.0.0 Tunnel10` do Zscaler ZEN (`165.225.200.10`) router zgłasza co minutę `%TUN-5-RECURDOWN`, a połączenia TLS zawieszają się.',
        reportedTopology:
          'Cisco IOS-XE (`Gi0/0/0` -> brama ISP `198.51.100.1`) -> `Tunnel10` GRE (`dest 165.225.200.10`).',
        initialConstraints:
          'Zachowaj bezpośredni wyjście internetowe przez GRE do ZIA bez objazdu przez DC.'
      },
      stage2Probes: {
        'zsgre-probe-route': {
          label: 'Sprawdź `show ip route 165.225.200.10` oraz konfigurację `Tunnel10`',
          analysis:
            'Kluczowy dowód: brak trasy hostowej `/32` do `165.225.200.10` przez ISP powoduje, że `0.0.0.0/0 -> Tunnel10` kieruje pakiety tunelu z powrotem do tunelu (`RECURDOWN`), a dodatkowo brakuje `ip tcp adjust-mss 1436`!'
        },
        'zsgre-probe-ping': {
          label: 'Wykonaj test MTU `df-bit` przez fizyczny ISP vs tunel GRE',
          analysis:
            'Potwierdzenie: `1500B - 24B GRE = 1476B MTU` -> bezpieczny **TCP MSS = `1436` bajtów**.'
        },
        'zsgre-probe-nat': {
          label: 'Sprawdź statystyki NAT w oddziale',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): problem wynika z rekursji tras jeszcze przed wysłaniem pakietu.'
        },
        'zsgre-probe-zscaler-auth': {
          label: 'Sprawdź status wdrożenia GRE po stronie portalu ZIA',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): strona ZIA czeka na ustabilizowanie się routera.'
        }
      },
      stage3Hypotheses: {
        'zsgre-hyp-1': {
          label: 'Trasa `0.0.0.0/0 -> Tunnel10` bez trasy `/32` underlay do `165.225.200.10` spowodowała pętlę rekursywną, a brak `adjust-mss 1436` blokuje duże ramki TLS.',
          feedback: 'Potwierdzone przez `show ip route 165.225.200.10` wskazujące `Tunnel10`.'
        },
        'zsgre-hyp-2': {
          label: 'Tunel GRE wymaga `1360` MSS jak dla IPsec.',
          feedback: 'Nieprecyzyjne: czyste GRE ma 24B narzutu (`1436` MSS), a główną awarię wywołała rekursja.'
        },
        'zsgre-hyp-3': {
          label: 'ISP blokuje protokół GRE `47`.',
          feedback: 'Obalone: sam IOS-XE wyłączył tunel komunikatem `%TUN-5-RECURDOWN`.'
        }
      },
      stage4Remediation: {
        actions: {
          'zsgre-act-safe': {
            label: 'Dodaj `ip route 165.225.200.10 255.255.255.255 198.51.100.1` (lub odseparuj underlay w Front-Door VRF) oraz ustaw `ip mtu 1476` + `ip tcp adjust-mss 1436` na `Tunnel10`.',
            feedback: 'Poprawna naprawa: trwale usuwa rekursję tras i likwiduje czarne dziury PMTUD.'
          },
          'zsgre-act-keepalive-off': {
            label: 'Wyłącz `keepalive` na tunelu GRE.',
            feedback: 'Nie usuwa rekursji i odbiera przełączanie na zapasowy tunel.'
          },
          'zsgre-act-static-all': {
            label: 'Usuń `Tunnel10` i wyślij `0.0.0.0/0` bezpośrednio do ISP.',
            feedback: 'Pozbawia oddział ochrony ZIA.'
          }
        },
        preconditions: ['Separuj ruch underlay w Front-Door VRF (`fvrf`) lub statycznych `/32` dla obu VIP GRE.'],
        riskWarning: 'Zweryfikuj statyczne trasy `/32` underlay zarówno dla Primary, jak i Secondary Zscaler VIP przed włączeniem `0.0.0.0/0`.'
      }
    }
  );

  // 40. ddi-msdcs-missing-ad-delegation
  reg(
    'ddi-msdcs-missing-ad-delegation',
    {
      title: 'Міграція DDI паралізувала вхід у домен Windows через відсутнє делегування `_msdcs`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Infoblox NIOS / BlueCat Integrity та AD DNS',
      stage1: {
        ticketSummary:
          'За 10 хвилин після переведення DHCP Option 006 з AD DNS на новий DDI Anycast (`10.255.53.53`) ноутбуки зависають на вході в Windows на 3+ хвилини й падає `nltest /dsgetdc:corp.example`.',
        reportedTopology:
          'Клієнти -> DDI Anycast (`10.255.53.53`, авторитетний для `corp.example`) -> Контролери домену AD (`10.10.0.10/.11`).',
        initialConstraints:
          'Зберегти DDI авторитетним для загальної зони `corp.example`; повернути виявлення DC.'
      },
      stage2Probes: {
        'ddims-probe-dig': {
          label: 'Звірити відповідь `_ldap._tcp.dc._msdcs.corp.example SRV` на новому DDI проти старого AD DNS',
          analysis:
            'Високосигнальний доказ: новий DDI віддає **`NXDOMAIN`**, бо під час перенесення `corp.example` забули створити делегування/форвардер для **`_msdcs.corp.example`** (`_sites/_tcp/_udp`) на контролери домену!'
        },
        'ddims-probe-a': {
          label: 'Перевірити резолв звичайного `A`-запису `erp.corp.example`',
          analysis:
            'Контрастний доказ: веб-імена резолвляться миттєво — проблема лише у підзоні AD `_msdcs`.'
        },
        'ddims-probe-dhcp': {
          label: 'Перевірити Option 006 та суфікс на ПК',
          analysis:
            'Марна проба (+7 хв MTTR): клієнти вже правильно дивляться на `10.255.53.53`.'
        },
        'ddims-probe-ldap': {
          label: 'Перевірити порт TCP `389` до DC `10.10.0.10` за IP',
          analysis:
            'Марна проба (+9 хв MTTR): мережевий доступ відкритий, ПК не знають імен DC через `NXDOMAIN`.'
        }
      },
      stage3Hypotheses: {
        'ddims-hyp-1': {
          label: 'Новий DDI тримає зону `corp.example` без делегування/форвардингу **`_msdcs.corp.example`** на AD Domain Controllers, повертаючи `NXDOMAIN` для SRV.',
          feedback: 'Підтверджено `dig`: Anycast дає `NXDOMAIN`, тоді як DC віддає SRV.'
        },
        'ddims-hyp-2': {
          label: 'Anycast ECMP розірвав LDAP TCP/389.',
          feedback: 'Спростовано: `nc -zv` до DC проходить напряму; збій на рівні DNS SRV.'
        },
        'ddims-hyp-3': {
          label: 'Infoblox блокував Kerberos GSS-TSIG оновлення.',
          feedback: 'Спростовано: падає навіть базове читання SRV через відсутність підзони.'
        }
      },
      stage4Remediation: {
        actions: {
          'ddims-act-safe': {
            label: 'Створити в DDI **Delegation / Conditional Forwarder** для `_msdcs.corp.example` (`і _sites/_tcp/_udp`) на AD Domain Controllers та підтвердити `NOERROR` через `dig @10.255.53.53`.',
            feedback: 'Правильне архітектурне рішення: повертає AD DC Locator миттєво при збереженні Anycast DDI.'
          },
          'ddims-act-revert-dc': {
            label: 'Повернути всі DNS-зони назад на контролери домену назавжди.',
            feedback: 'Зруйнує Anycast HA, RPZ та API-автоматизацію через одне забуте делегування.'
          },
          'ddims-act-static-srv': {
            label: 'Вбити 4 SRV-записи вручну без делегування.',
            feedback: 'Крихка пастка: зламається при першій заміні або переміщенні DC.'
          }
        },
        preconditions: ['Запускайте скрипт звірки `dig` (включно з `_msdcs` SRV і PTR) ще до зміни DHCP Option 006.'],
        riskWarning: 'Переконайтеся, що члени DDI мають дозвіл до портів `UDP/TCP 53` на всіх DC для рекурсії `_msdcs`.'
      }
    },
    {
      title: 'Przełączenie DDI zablokowało logowanie do domeny Windows przez brak delegacji `_msdcs`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Infoblox NIOS / BlueCat Integrity i AD DNS',
      stage1: {
        ticketSummary:
          '10 minut po przejściu z AD DNS na nowy DDI Anycast (`10.255.53.53`) stacje Windows wiszą po 3 minuty przy logowaniu, a `nltest /dsgetdc:corp.example` zwraca `ERROR_NO_SUCH_DOMAIN`.',
        reportedTopology:
          'Klienci -> DDI Anycast (`10.255.53.53`, autorytatywny dla `corp.example`) -> Kontrolery Domeny AD (`10.10.0.10/.11`).',
        initialConstraints:
          'Zachowaj DDI jako autorytatywne dla strefy `corp.example`; przywróć lokalizowanie DC.'
      },
      stage2Probes: {
        'ddims-probe-dig': {
          label: 'Porównaj `_ldap._tcp.dc._msdcs.corp.example SRV` na nowym DDI vs stary AD DNS',
          analysis:
            'Kluczowy dowód: nowy DDI odpowiada **`NXDOMAIN`**, bo podczas przenoszenia `corp.example` pominięto delegację/forwarder **`_msdcs.corp.example`** (`_sites/_tcp/_udp`) w dół do Kontrolerów Domeny!'
        },
        'ddims-probe-a': {
          label: 'Przetestuj zwykły rekord `A` (`erp.corp.example`) na VIP Anycast',
          analysis:
            'Kontrast: zwykłe rekordy `A` działają natychmiast — brakuje wyłącznie podstrefy AD `_msdcs`.'
        },
        'ddims-probe-dhcp': {
          label: 'Sprawdź Option 006 i sufiks DNS na hoście',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): stacje już poprawnie odpytują `10.255.53.53`.'
        },
        'ddims-probe-ldap': {
          label: 'Sprawdź port TCP `389` do DC `10.10.0.10` po IP',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): firewall jest otwarty, hosty nie otrzymują nazw DC z DNS SRV.'
        }
      },
      stage3Hypotheses: {
        'ddims-hyp-1': {
          label: 'Nowy DDI obsługuje `corp.example` bez delegacji/przekazywania **`_msdcs.corp.example`** na AD Domain Controllers, zwracając `NXDOMAIN` dla zapytań SRV.',
          feedback: 'Potwierdzone przez `dig`: Anycast daje `NXDOMAIN`, a DC zwraca rekordy SRV.'
        },
        'ddims-hyp-2': {
          label: 'Anycast ECMP zerwał ruch LDAP TCP/389.',
          feedback: 'Obalone: `nc -zv` do DC działa bezpośrednio po IP; usterka dotyczy DNS SRV.'
        },
        'ddims-hyp-3': {
          label: 'Infoblox zablokował dynamiczne wpisy Kerberos GSS-TSIG.',
          feedback: 'Obalone: zawodzi podstawowy odczyt SRV z powodu braku podstrefy.'
        }
      },
      stage4Remediation: {
        actions: {
          'ddims-act-safe': {
            label: 'Skonfiguruj w DDI **Delegację / Conditional Forwarder** dla `_msdcs.corp.example` (`oraz _sites/_tcp/_udp`) na AD Domain Controllers i sprawdź `NOERROR` przez `dig @10.255.53.53`.',
            feedback: 'Poprawne rozwiązanie architektoniczne: błyskawicznie przywraca logowanie AD przy zachowaniu DDI Anycast.'
          },
          'ddims-act-revert-dc': {
            label: 'Przenieś wszystkie strefy DNS na stałe z powrotem na Kontrolery Domeny.',
            feedback: 'Regresja architektury: rezygnuje z Anycast HA, RPZ i automatyzacji przez brak jednej delegacji.'
          },
          'ddims-act-static-srv': {
            label: 'Wpisz ręcznie 4 statyczne rekordy SRV bez delegacji.',
            feedback: 'Bomba z opóźnionym zapłonem przy każdej zmianie Kontrolera Domeny.'
          }
        },
        preconditions: ['Przed zmianą DHCP Option 006 zawsze uruchamiaj skrypt porównawczy `dig` obejmujący `_msdcs` SRV i PTR.'],
        riskWarning: 'Zweryfikuj reguły firewalla dla portów `UDP/TCP 53` od węzłów DDI do wszystkich DC.'
      }
    }
  );

  // 41. ddi-iosxe-option82-giaddr-zero
  reg(
    'ddi-iosxe-option82-giaddr-zero',
    {
      title: 'Падіння DHCP на новому Catalyst 9300 через Option 82 із `giaddr 0.0.0.0`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE / Infoblox та BlueCat DHCP',
      stage1: {
        ticketSummary:
          'Пристрої на новому комутаторі доступу Catalyst 9300 (`ASW-04`, VLAN 120) не отримують DHCP. Статичний IP працює миттєво, а сусідній `ASW-03` у тому ж VLAN 120 видає адреси нормально.',
        reportedTopology:
          'Клієнт -> Catalyst 9300 `ASW-04` (`ip dhcp snooping`) -> Distribution SVI `Vlan120` (`ip helper-address`) -> DDI DHCP.',
        initialConstraints:
          'Захист `ip dhcp snooping` мусить залишатися увімкненим проти нелегальних DHCP-серверів.'
      },
      stage2Probes: {
        'opt82-probe-cfg': {
          label: 'Порівняти конфігурацію `ip dhcp snooping` на `ASW-04` проти робочого `ASW-03` та SVI ядра',
          analysis:
            'Високосигнальний доказ: на `ASW-04` за замовчуванням увімкнена вставка **Option 82** при **`giaddr = 0.0.0.0`**, а ядро SVI не має `ip dhcp relay information trusted`, тож релей/DDI відкидає пакети!'
        },
        'opt82-probe-debug': {
          label: 'Перевірити лічильники та логи релею на `ASW-04` і розподілі',
          analysis:
            'Підтвердження: повідомлення `giaddr is zero with option 82` прямо вказує причину дропу за RFC 3046.'
        },
        'opt82-probe-pool': {
          label: 'Перевірити залишок вільних оренд у пулі VLAN 120',
          analysis:
            'Марна проба (+8 хв MTTR): робочий `ASW-03` уже довів наявність вільних IP.'
        },
        'opt82-probe-po': {
          label: 'Перевірити `allowed vlan` на транку `ASW-04`',
          analysis:
            'Марна проба (+9 хв MTTR): статичний IP працює на тому ж VLAN 120.'
        }
      },
      stage3Hypotheses: {
        'opt82-hyp-1': {
          label: 'Стандартна опція `ip dhcp snooping information option` на `ASW-04` додає Option 82 при `giaddr 0.0.0.0`, і релей SVI/DDI відкидає запити.',
          feedback: 'Підтверджено порівнянням з `ASW-03` та логом `giaddr is zero with option 82`.'
        },
        'opt82-hyp-2': {
          label: 'Аплайнк Port-Channel 1 не позначено `trust`.',
          feedback: 'Спростовано: `Port-Channel1: trusted YES`, а дроп іде на клієнтському DISCOVER.'
        },
        'opt82-hyp-3': {
          label: 'DHCP Failover вичерпав половину пулу.',
          feedback: 'Спростовано: сусідній комутатор бере адреси з того самого пулу.'
        }
      },
      stage4Remediation: {
        actions: {
          'opt82-act-safe': {
            label: 'Налаштувати `no ip dhcp snooping information option` на `ASW-04` (зберігши сам `ip dhcp snooping`!) або узгодити `ip dhcp relay information trusted` на SVI та zero-giaddr на DDI.',
            feedback: 'Правильне рішення: повертає видачу DHCP за секунди зі збереженням захисту від rogue DHCP.'
          },
          'opt82-act-shut-snoop': {
            label: 'Вимкнути `ip dhcp snooping` повністю.',
            feedback: 'Критичне послаблення захисту доступу (ламає DAI і пускає rogue DHCP).'
          },
          'opt82-act-static': {
            label: 'Прописати статичні IP на поверсі.',
            feedback: 'Не масштабується і не усуває проблему.'
          }
        },
        preconditions: ['Перевірте, чи золотий шаблон IOS-XE доступу містить `no ip dhcp snooping information option` (якщо NAC не вимагає Circuit-ID).'],
        riskWarning: 'Завжди залишайте `ip dhcp snooping trust` виключно на перевірених аплайнк-транках.'
      }
    },
    {
      title: 'Brak dzierżaw DHCP na nowym Catalyst 9300 przez Option 82 z `giaddr 0.0.0.0`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE / Infoblox i BlueCat DHCP',
      stage1: {
        ticketSummary:
          'Hosty podpięte do nowego przełącznika dostępowego Catalyst 9300 (`ASW-04`, VLAN 120) nie dostają DHCP. Statyczne IP działa od razu, a sąsiedni `ASW-03` w tym samym VLAN 120 pobiera dzierżawy bez problemu.',
        reportedTopology:
          'Klient -> Catalyst 9300 `ASW-04` (`ip dhcp snooping`) -> Distribution SVI `Vlan120` (`ip helper-address`) -> DDI DHCP.',
        initialConstraints:
          'Ochrona `ip dhcp snooping` musi zostać aktywna przeciwko nieautoryzowanym serwerom DHCP.'
      },
      stage2Probes: {
        'opt82-probe-cfg': {
          label: 'Porównaj konfigurację `ip dhcp snooping` na `ASW-04` z działającym `ASW-03` oraz SVI rdzenia',
          analysis:
            'Kluczowy dowód: `ASW-04` zostawił domyślne wstawianie **Option 82** przy **`giaddr = 0.0.0.0`**, a SVI nie ma `ip dhcp relay information trusted` — przekaźnik/DDI odrzuca takie pakiety!'
        },
        'opt82-probe-debug': {
          label: 'Sprawdź statystyki i logi przekaźnika na `ASW-04` oraz warstwie dystrybucji',
          analysis:
            'Potwierdzenie: komunikat `giaddr is zero with option 82` wprost potwierdza odrzucenie wg RFC 3046.'
        },
        'opt82-probe-pool': {
          label: 'Sprawdź wolne dzierżawy w puli VLAN 120',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): sąsiedni `ASW-03` dowodzi dostępności puli.'
        },
        'opt82-probe-po': {
          label: 'Sprawdź dozwolone VLAN-y na trunku `ASW-04`',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): test statycznego IP już potwierdził poprawny VLAN 120.'
        }
      },
      stage3Hypotheses: {
        'opt82-hyp-1': {
          label: 'Domyślne `ip dhcp snooping information option` na `ASW-04` dopisuje Option 82 przy `giaddr 0.0.0.0`, co powoduje odrzucenie na SVI/DDI.',
          feedback: 'Potwierdzone porównaniem z `ASW-03` oraz komunikatem `giaddr is zero with option 82`.'
        },
        'opt82-hyp-2': {
          label: 'Uplink Port-Channel 1 nie jest oznaczony jako `trust`.',
          feedback: 'Obalone: `Port-Channel1: trusted YES`, a pakiet pada na wychodzącym DISCOVER.'
        },
        'opt82-hyp-3': {
          label: 'Węzły DHCP Failover wyczerpały połowę puli.',
          feedback: 'Obalone: sąsiedni switch w tym samym VLAN-ie dzierżawi adresy normalnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'opt82-act-safe': {
            label: 'Ustaw `no ip dhcp snooping information option` na `ASW-04` (zachowując aktywne `ip dhcp snooping`!) lub sparuj `ip dhcp relay information trusted` na SVI z polityką zero-giaddr na DDI.',
            feedback: 'Poprawna naprawa: natychmiast przywraca DHCP przy zachowaniu pełnej ochrony przed rogue DHCP.'
          },
          'opt82-act-shut-snoop': {
            label: 'Wyłącz `ip dhcp snooping` globalnie.',
            feedback: 'Osłabia bezpieczeństwo L2 (naraża na rogue DHCP oraz wyłącza DAI).'
          },
          'opt82-act-static': {
            label: 'Wpisz adresy statyczne ręcznie na piętrze.',
            feedback: 'Rozwiązanie nieskalowalne i nieusuwające przyczyny.'
          }
        },
        preconditions: ['Dopilnuj, by złoty szablon IOS-XE zawierał `no ip dhcp snooping information option` (chyba że NAC wymaga Circuit-ID).'],
        riskWarning: 'Pamiętaj, by `ip dhcp snooping trust` było włączone wyłącznie na zaufanych trunkach uplinkowych.'
      }
    }
  );

  // 42. ddi-anycast-tcp53-ecmp-split
  reg(
    'ddi-anycast-tcp53-ecmp-split',
    {
      title: 'Скидання `TCP/53` до Anycast VIP DDI (`10.255.53.53`) через per-packet ECMP у ядрі',
      severity: 'P2 - Високий',
      vendorDomain: 'Корпоративний BGP Anycast DDI / ECMP ядра',
      stage1: {
        ticketSummary:
          'Звичайні UDP `A`-запити до Anycast `10.255.53.53` проходять миттєво, але великі відповіді на **`TCP/53`** (DNSSEC, довгі TXT/SRV) хаотично падають із `connection reset`.',
        reportedTopology:
          'Маршрутизатор ядра -> 2 рівноцінні BGP Anycast шляхи до `DDI-Node1` та `DDI-Node2`.',
        initialConstraints:
          'Збережіть активне-активне балансування BGP Anycast між обома вузлами DDI.'
      },
      stage2Probes: {
        'any-probe-cef': {
          label: 'Перевірити алгоритм балансування CEF/ECMP та `show ip route 10.255.53.53` у ядрі',
          analysis:
            'Високосигнальний доказ: увімкнений **`ip load-sharing per-packet`** розриває багатокроковий `TCP/53` між двома серверами (`SYN -> Node1`, `ACK -> Node2 -> TCP RST`)!'
        },
        'any-probe-dig': {
          label: 'Запустити `dig +tcp @10.255.53.53` проти прямого запиту на один вузол `10.10.53.11`',
          analysis:
            'Контраст: прямий `dig +tcp` стабільний на 100%, ламається саме Anycast ECMP.'
        },
        'any-probe-fw': {
          label: 'Перевірити ACL для TCP/53',
          analysis:
            'Марна проба (+8 хв MTTR): `TCP RST` генерує сам другий DDI-вузол, а не ACL.'
        },
        'any-probe-bgp': {
          label: 'Перевірити таймери сесій BGP Anycast',
          analysis:
            'Марна проба (+10 хв MTTR): обидві сесії тримаються без жодного флепу 45 днів.'
        }
      },
      stage3Hypotheses: {
        'any-hyp-1': {
          label: 'Попакетне (`per-packet`) балансування ECMP розкидає сегменти одного `TCP/53` зʼєднання між `DDI-Node1` і `DDI-Node2`, викликаючи `TCP RST`.',
          feedback: 'Підтверджено `per-packet` налаштуванням у ядрі та 100% стабільністю прямого `dig +tcp`.'
        },
        'any-hyp-2': {
          label: 'Флепає один із BGP-сусідів Anycast.',
          feedback: 'Спростовано: uptime BGP становить 45 діб.'
        },
        'any-hyp-3': {
          label: 'На серверах DDI вимкнений TCP/53.',
          feedback: 'Спростовано: прямий запит на `.11` проходить без збоїв.'
        }
      },
      stage4Remediation: {
        actions: {
          'any-act-safe': {
            label: 'Перемкнути ECMP у потоковий **`L3+L4` CEF хеш (`include-ports source destination` та зняти `per-packet`)** й перевірити 20/20 `dig +tcp @10.255.53.53`.',
            feedback: 'Правильне виправлення: фіксує кожен `TCP/53` потік на одному DDI-вузлі зі збереженням Active-Active ECMP.'
          },
          'any-act-shut-node2': {
            label: 'Вимкнути BGP Anycast на `DDI-Node2`.',
            feedback: 'Знищує резервування Anycast.'
          },
          'any-act-mtu': {
            label: 'Вимкнути EDNS0 у DDI.',
            feedback: 'Ламає DNSSEC та все одно не лікує TCP-сесії.'
          }
        },
        preconditions: ['Перевіряйте по-потоковий `L3+L4` ECMP на всіх L3-комутаторах перед запуском Anycast.'],
        riskWarning: 'Зміна алгоритму CEF тимчасово перехешовує ECMP-потоки — виконуйте її контрольовано.'
      }
    },
    {
      title: 'Resety `TCP/53` dla Anycast VIP DDI (`10.255.53.53`) przez ECMP per-packet w rdzeniu',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Korporacyjny BGP Anycast DDI / ECMP rdzenia',
      stage1: {
        ticketSummary:
          'Zwykłe zapytania UDP `A` na Anycast `10.255.53.53` działają błyskawicznie, lecz większe odpowiedzi po **`TCP/53`** (DNSSEC, długie TXT/SRV) losowo zrywają z `connection reset`.',
        reportedTopology:
          'Router rdzeniowy -> 2 równorzędne ścieżki BGP Anycast do `DDI-Node1` i `DDI-Node2`.',
        initialConstraints:
          'Zachowaj aktywne równoważenie BGP Anycast Active-Active między oboma węzłami DDI.'
      },
      stage2Probes: {
        'any-probe-cef': {
          label: 'Sprawdź algorytm CEF/ECMP i `show ip route 10.255.53.53` w rdzeniu',
          analysis:
            'Kluczowy dowód: ustawione **`ip load-sharing per-packet`** rozbija wielopakietową sesję `TCP/53` między dwa różne serwery (`SYN -> Node1`, `ACK -> Node2 -> TCP RST`)!'
        },
        'any-probe-dig': {
          label: 'Porównaj `dig +tcp @10.255.53.53` z bezpośrednim odpytaniem węzła `10.10.53.11`',
          analysis:
            'Kontrast: bezpośrednie `dig +tcp` działa w 100%, zrywa wyłącznie Anycast ECMP.'
        },
        'any-probe-fw': {
          label: 'Sprawdź listy ACL dla TCP/53',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): `TCP RST` wysyła drugi serwer DDI, a nie zapora ACL.'
        },
        'any-probe-bgp': {
          label: 'Sprawdź stabilność sesji BGP Anycast',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): obie sesje BGP działają bez przerw od 45 dni.'
        }
      },
      stage3Hypotheses: {
        'any-hyp-1': {
          label: 'Rozkład `per-packet` ECMP rozdziela pakiety tej samej sesji `TCP/53` między `DDI-Node1` i `DDI-Node2`, wywołując natychmiastowe `TCP RST`.',
          feedback: 'Potwierdzone wpisem `per-packet` w rdzeniu oraz 100% stabilnością `dig +tcp` bezpośrednio.'
        },
        'any-hyp-2': {
          label: 'Jeden z sąsiadów BGP Anycast niestabilnie flappuje.',
          feedback: 'Obalone: czas pracy sesji BGP wynosi 45 dni.'
        },
        'any-hyp-3': {
          label: 'Serwery DDI nie nasłuchują na TCP/53.',
          feedback: 'Obalone: bezpośredni test na `.11` przechodzi zawsze.'
        }
      },
      stage4Remediation: {
        actions: {
          'any-act-safe': {
            label: 'Przełącz ECMP na symetryczne haszowanie przepływowe **`L3+L4` (`include-ports source destination` i usuń `per-packet`)**, po czym zweryfikuj 20/20 testów `dig +tcp @10.255.53.53`.',
            feedback: 'Poprawna naprawa: utrzymuje wszystkie pakiety danego strumienia `TCP/53` na tym samym węźle DDI.'
          },
          'any-act-shut-node2': {
            label: 'Wyłącz rozgłaszanie Anycast na `DDI-Node2`.',
            feedback: 'Niszczy nadmiarowość Active-Active.'
          },
          'any-act-mtu': {
            label: 'Wyłącz EDNS0 na serwerach DDI.',
            feedback: 'Psuje DNSSEC i nadal nie naprawia ruchu TCP.'
          }
        },
        preconditions: ['Przed wdrożeniem Anycast potwierdź przepływowe haszowanie `L3+L4` ECMP na wszystkich routerach L3.'],
        riskWarning: 'Zmiana algorytmu CEF przelicza bieżące koszyki ECMP — wykonaj ją w kontrolowanym oknie.'
      }
    }
  );

  // 43. cf-flexible-ssl-301-redirect-loop
  reg(
    'cf-flexible-ssl-301-redirect-loop',
    {
      title: 'Нескінченна 301-петля (`ERR_TOO_MANY_REDIRECTS`) у Cloudflare через режим `Flexible` SSL',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cloudflare Edge SSL/TLS та Nginx Origin',
      stage1: {
        ticketSummary:
          'Через 30 секунд після ввімкнення Orange-Cloud (`Proxied`) 100% клієнтів бачать **`ERR_TOO_MANY_REDIRECTS`**, хоча прямий тест до Nginx Origin працює.',
        reportedTopology:
          'Браузер -> Cloudflare Edge (`SSL Mode = Flexible`) -> Nginx Origin `203.0.113.40` (редирект `80 -> 301 https://`).',
        initialConstraints:
          'Збережіть шифрування HTTPS на всьому шляху і захист Orange-Cloud.'
      },
      stage2Probes: {
        'cfssl-probe-curl': {
          label: 'Простежити заголовки редиректу (`curl -sI`) і протестувати 443 напряму (`--resolve`)',
          analysis:
            'Високосигнальний доказ: у `Flexible` Cloudflare стукав на Origin по відкритому порту `80`, отримуючи `301 https://...`, хоча порт `443` Origin уже віддає `200 OK`!'
        },
        'cfssl-probe-cert': {
          label: 'Перевірити SAN і термін дії сертифіката Origin (`openssl s_client`) до `Full (Strict)`',
          analysis:
            'Безпекова перевірка: сертифікат DigiCert на Origin має точний SAN `shop.corp.example`, тому `Full (Strict)` не видасть `526`!'
        },
        'cfssl-probe-waf': {
          label: 'Перевірити Security Events у WAF',
          analysis:
            'Марна проба (+8 хв MTTR): WAF нічого не блокував, 301 прийшов із Nginx на порту `80`.'
        },
        'cfssl-probe-purge': {
          label: 'Зробити Purge Everything кешу CDN',
          analysis:
            'Марна проба (+10 хв MTTR): цикл генерується динамічно на кожному HTTP/80 зверненні.'
        }
      },
      stage3Hypotheses: {
        'cfssl-hyp-1': {
          label: 'Режим **`Flexible`** опускає шлях Edge->Origin до відкритого HTTP/80, де Nginx запускає вічний `301 -> https://` цикл.',
          feedback: 'Підтверджено `curl -I` (петля 301) проти `--resolve :443` (`200 OK`).'
        },
        'cfssl-hyp-2': {
          label: 'Сертифікат на Origin прострочений і викликав `526`.',
          feedback: 'Спростовано: повертається `301` цикл, а `openssl` показав валідний термін до 2027.'
        },
        'cfssl-hyp-3': {
          label: 'WAF Custom Rule зробило редирект.',
          feedback: 'Спростовано: події безпеки WAF чисті.'
        }
      },
      stage4Remediation: {
        actions: {
          'cfssl-act-safe': {
            label: 'Перевести режим SSL у **`Full (Strict)`** (після перевірки SAN!), підтвердити `HTTP/2 200` і за потреби увімкнути mTLS Authenticated Origin Pulls.',
            feedback: 'Правильний фікс: миттєво зупиняє цикл і шифрує ділянку Edge->Origin з перевіркою сертифіката.'
          },
          'cfssl-act-no-https-origin': {
            label: 'Вимкнути HTTPS-редирект на Nginx і залишити `Flexible`.',
            feedback: 'Грубе порушення: шле всі кукі та паролі відкритим HTTP!'
          },
          'cfssl-act-off': {
            label: 'Перевести Cloudflare SSL у `Off`.',
            feedback: 'Ламає HTTPS для браузерів і HSTS.'
          }
        },
        preconditions: ['Завжди перевіряйте SAN і дату сертифіката на 443 (`openssl`) перед увімкненням `Full (Strict)`.'],
        riskWarning: 'Для окремих старих HTTP-субдоменів робіть точкові Configuration Rules замість `Flexible` на всю зону.'
      }
    },
    {
      title: 'Nieskończona pętla 301 (`ERR_TOO_MANY_REDIRECTS`) w Cloudflare przez tryb `Flexible` SSL',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cloudflare Edge SSL/TLS oraz Nginx Origin',
      stage1: {
        ticketSummary:
          '30 sekund po włączeniu Orange-Cloud (`Proxied`) 100% klientów dostaje **`ERR_TOO_MANY_REDIRECTS`**, podczas gdy bezpośredni test Nginx Origin działa.',
        reportedTopology:
          'Przeglądarka -> Cloudflare Edge (`SSL = Flexible`) -> Nginx Origin `203.0.113.40` (`80 -> 301 https://`).',
        initialConstraints:
          'Zachowaj szyfrowanie HTTPS na całej trasie i ochronę Orange-Cloud.'
      },
      stage2Probes: {
        'cfssl-probe-curl': {
          label: 'Sprawdź nagłówki przekierowania (`curl -sI`) oraz port 443 bezpośrednio (`--resolve`)',
          analysis:
            'Kluczowy dowód: tryb `Flexible` łączył się z Origin otwartym portem `80`, dostając `301 https://...`, mimo że port `443` Origin zwraca już `200 OK`!'
        },
        'cfssl-probe-cert': {
          label: 'Zweryfikuj SAN i datę ważności certyfikatu Origin (`openssl s_client`) przed `Full (Strict)`',
          analysis:
            'Kontrola bezpieczeństwa: certyfikat DigiCert ma poprawny SAN `shop.corp.example`, więc `Full (Strict)` nie zwróci `526`!'
        },
        'cfssl-probe-waf': {
          label: 'Sprawdź zdarzenia WAF Security Events',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): WAF niczego nie zablokował, kod 301 wysłał Nginx z portu `80`.'
        },
        'cfssl-probe-purge': {
          label: 'Wykonaj Purge Everything pamięci cache CDN',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): pętla generuje się dynamicznie przy każdym połączeniu po HTTP/80.'
        }
      },
      stage3Hypotheses: {
        'cfssl-hyp-1': {
          label: 'Tryb **`Flexible`** obniżył połączenie Edge->Origin do HTTP/80, uruchamiając nieskończone przekierowanie `301 -> https://` po stronie Nginx.',
          feedback: 'Potwierdzone przez `curl -I` (pętla 301) i `--resolve :443` (`200 OK`).'
        },
        'cfssl-hyp-2': {
          label: 'Wygasły certyfikat Origin wywołał `526`.',
          feedback: 'Obalone: występuje pętla `301`, a `openssl` potwierdził ważność certyfikatu do 2027 r.'
        },
        'cfssl-hyp-3': {
          label: 'Reguła WAF wymusiła przekierowanie.',
          feedback: 'Obalone: brak blokad i akcji w logach WAF.'
        }
      },
      stage4Remediation: {
        actions: {
          'cfssl-act-safe': {
            label: 'Przełącz szyfrowanie SSL w Cloudflare na **`Full (Strict)`** (po weryfikacji SAN!), potwierdź `HTTP/2 200` i opcjonalnie dodaj mTLS Authenticated Origin Pulls.',
            feedback: 'Poprawna naprawa: przerywa pętlę od razu i chroni odcinek Edge->Origin zweryfikowanym TLS.'
          },
          'cfssl-act-no-https-origin': {
            label: 'Wyłącz przekierowanie HTTPS na Nginx i zostaw tryb `Flexible`.',
            feedback: 'Poważna luka: przesyła ruch Edge->Origin jawnym HTTP!'
          },
          'cfssl-act-off': {
            label: 'Wyłącz Cloudflare SSL (`Off`).',
            feedback: 'Zrywa dostęp przez HTTPS i HSTS.'
          }
        },
        preconditions: ['Zawsze sprawdzaj SAN i ważność na porcie 443 (`openssl`) przed włączeniem `Full (Strict)`.'],
        riskWarning: 'Dla starszych subdomen działających tylko po HTTP stosuj wąskie Configuration Rules zamiast `Flexible` na całej strefie.'
      }
    }
  );

  // 44. akamai-origin-shield-utm-cache-miss
  reg(
    'akamai-origin-shield-utm-cache-miss',
    {
      title: 'Лавина на Origin (100% CPU) через невідфільтровані `?utm_*` параметри в Cache Key Akamai',
      severity: 'P1 - Критичний',
      vendorDomain: 'Akamai Property Manager / Cache Key та Origin Shield',
      stage1: {
        ticketSummary:
          'Під час кожної розсилки маркетингу з `?utm_source=...&fbclid=...` кеш Akamai падає з `94%` до `8%`, кладучи CPU серверів Origin на `100%`.',
        reportedTopology:
          'Користувачі -> Akamai Edge -> Tiered Distribution Origin Shield -> Origin Web.',
        initialConstraints:
          'Параметри `utm_*`/`fbclid` мають залишатися у URL браузера для аналітики (не можна робити 301-зрізання з URL!).'
      },
      stage2Probes: {
        'akam-probe-pragma': {
          label: 'Надіслати `Pragma: akamai-x-cache-on, akamai-x-get-cache-key` із двома різними `utm_source`',
          analysis:
            'Високосигнальний доказ: `X-Check-Cacheable: YES`, але типовий **Cache Key** вмикає весь query string, роблячи кожний індивідуальний клік `fbclid` новим `TCP_MISS` до Origin!'
        },
        'akam-probe-shield': {
          label: 'Перевірити роботу Tiered Distribution (`X-Cache-Remote`)',
          analysis:
            'Origin Shield увімкнений, але не може обʼєднати промахи через різні Cache Key на кожному запиті.'
        },
        'akam-probe-waf': {
          label: 'Перевірити Rate Controls у App & API Protector',
          analysis:
            'Марна проба (+8 хв MTTR): це легітимний трафік розсилки без блокувань WAF.'
        },
        'akam-probe-ttl': {
          label: 'Збільшити Caching TTL до 24 годин без зміни Cache Key',
          analysis:
            'Марна проба (+10 хв MTTR): кожний унікальний хеш `fbclid` усе одно промахується вперше.'
        }
      },
      stage3Hypotheses: {
        'akam-hyp-1': {
          label: 'Стандартний **Cache Key** у Akamai враховує маркетингові query-параметри (`utm_*`, `fbclid`), фрагментуючи кеш і перевантажуючи Origin.',
          feedback: 'Підтверджено `X-Cache-Key`, що містить окремі значення `utm_source` та `fbclid`.'
        },
        'akam-hyp-2': {
          label: 'Сервери вставляли `Set-Cookie` на JSON-банер.',
          feedback: 'Спростовано: `X-Check-Cacheable: YES`.'
        },
        'akam-hyp-3': {
          label: 'Не працював Origin Shield.',
          feedback: 'Спростовано: `X-Cache-Remote` відповідає штатно.'
        }
      },
      stage4Remediation: {
        actions: {
          'akam-act-safe': {
            label: 'Налаштувати **Cache ID Modification** у Property Manager з ігноруванням `utm_*`/`fbclid`/`gclid` у ключі кешу (не змінюючи URL у браузері!), перевірити `akamai-x-get-cache-key` на **Staging** і активувати в Production.',
            feedback: 'Правильне рішення: одразу піднімає Hit Ratio вище 90% зі збереженням аналітики маркетингу.'
          },
          'akam-act-301-strip': {
            label: 'Зробити `301` редирект із видаленням параметрів із URL.',
            feedback: 'Знищить атрибуцію кампаній в аналітиці.'
          },
          'akam-act-no-query-global': {
            label: 'Викинути ВСІ query-параметри глобально (`разом із ?page=2&sort=`).',
            feedback: 'Зламає пагінацію, пошук і фільтри на сайті!'
          }
        },
        preconditions: ['Тестуйте оновлений `X-Cache-Key` спершу на **Akamai Staging** перед Production.'],
        riskWarning: 'Ігноруйте лише відомі трекінг-параметри, щоб динамічні параметри пагінації не кешувалися хибно.'
      }
    },
    {
      title: 'Przeciążenie Origin (100% CPU) przez nieoczyszczone parametry `?utm_*` w kluczu Cache Key Akamai',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Akamai Property Manager / Cache Key i Origin Shield',
      stage1: {
        ticketSummary:
          'Przy każdym mailingu marketingowym z parametrami `?utm_source=...&fbclid=...` współczynnik trafień Akamai spada z `94%` do `8%`, wysycając CPU serwerów Origin do `100%`.',
        reportedTopology:
          'Użytkownicy -> Akamai Edge -> Tiered Distribution Origin Shield -> Origin Web.',
        initialConstraints:
          'Parametry `utm_*`/`fbclid` muszą pozostać w adresie URL przeglądarki dla analityki (bez przekierowania 301!).'
      },
      stage2Probes: {
        'akam-probe-pragma': {
          label: 'Wyślij `Pragma: akamai-x-cache-on, akamai-x-get-cache-key` dla dwóch różnych wartości `utm_source`',
          analysis:
            'Kluczowy dowód: `X-Check-Cacheable: YES`, lecz domyślny **Cache Key** zawiera cały query string — każde kliknięcie z unikalnym `fbclid` wywołuje `TCP_MISS` aż do Origin!'
        },
        'akam-probe-shield': {
          label: 'Sprawdź obecność Tiered Distribution (`X-Cache-Remote`)',
          analysis:
            'Origin Shield działa poprawnie, ale nie może skonsolidować trafień przy różnych kluczach Cache Key.'
        },
        'akam-probe-waf': {
          label: 'Sprawdź Rate Controls w App & API Protector',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): to legalny ruch z kampanii bez żadnych blokad WAF.'
        },
        'akam-probe-ttl': {
          label: 'Podnieś TTL buforowania do 24h bez ruszania Cache Key',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): każde unikalne `fbclid` i tak generuje pierwsze pudło do originu.'
        }
      },
      stage3Hypotheses: {
        'akam-hyp-1': {
          label: 'Domyślny **Cache Key** w Akamai włącza parametry śledzące (`utm_*`, `fbclid`), rozbijając cache i zalewając Origin Shield -> Origin.',
          feedback: 'Potwierdzone przez `X-Cache-Key` z dokładnymi parametrami `utm_source` i `fbclid`.'
        },
        'akam-hyp-2': {
          label: 'Backend dodawał `Set-Cookie` do JSON.',
          feedback: 'Obalone: `X-Check-Cacheable: YES`.'
        },
        'akam-hyp-3': {
          label: 'Origin Shield przestał działać.',
          feedback: 'Obalone: nagłówek `X-Cache-Remote` zgłasza aktywną pracę warstwy nadrzędnej.'
        }
      },
      stage4Remediation: {
        actions: {
          'akam-act-safe': {
            label: 'Dodaj **Cache ID Modification** w Property Manager ignorujący `utm_*`/`fbclid`/`gclid` w kluczu cache (z zachowaniem URL dla przeglądarki!), sprawdź `akamai-x-get-cache-key` na **Staging** i wypchnij na Production.',
            feedback: 'Poprawna naprawa: od razu przywraca Hit Ratio >90% bez utraty analityki.'
          },
          'akam-act-301-strip': {
            label: 'Wymuś przekierowanie `301` usuwające query string z paska adresu.',
            feedback: 'Zniszczy śledzenie kampanii po stronie analityki.'
          },
          'akam-act-no-query-global': {
            label: 'Wytnij WSZYSTKIE query stringi globalnie (`łącznie z ?page=2&sort=`).',
            feedback: 'Zepsuje stronicowanie i filtry w całym serwisie!'
          }
        },
        preconditions: ['Zawsze testuj nowy `X-Cache-Key` na **Akamai Staging** przed aktywacją Production.'],
        riskWarning: 'Wykluczaj wyłącznie znane parametry śledzące, aby paginacja dynamiczna nie mieszała stron w cache.'
      }
    }
  );

  // 45. netskope-publisher-green-lan-blocked
  reg(
    'netskope-publisher-green-lan-blocked',
    {
      title: 'Netskope NPA Publisher у статусі `Connected (Green)`, але приватний сервіс падає по таймауту',
      severity: 'P2 - Високий',
      vendorDomain: 'Netskope Private Access (NPA) / Діагностика Publisher',
      stage1: {
        ticketSummary:
          'Після міграції GitLab на нову підмережу (`10.20.90.15`) віддалені користувачі `NSClient` ловлять `Connection Timed Out`, попри зелений статус `Connected` обох DC Publishers.',
        reportedTopology:
          '`NSClient` -> NewEdge Stitcher -> DC Publishers (`10.20.1.51/.52`) -> внутрішній фаєрвол ЦОД -> `10.20.90.15`.',
        initialConstraints:
          'Збережіть жорстку сегментацію внутрішнього фаєрвола (`без Any->Any`).'
      },
      stage2Probes: {
        'npa-probe-pub': {
          label: 'Виконати `ss -tnp`, `dig` та `nc -zv` безпосередньо всередині DC Publisher',
          analysis:
            'Високосигнальний доказ: статус `Green` перевіряє лише хмарне плече до Stitcher! На LAN-плечі внутрішній фаєрвол пропускав старий VPN-пул, блокуючи порти `22/443` від IP-адрес Publisher (`10.20.1.51/.52`)!'
        },
        'npa-probe-nsdiag': {
          label: 'Виконати `nsdiag -s` і `nsdiag -f` на клієнті',
          analysis:
            'Підтвердження: `NSClient` коректно скеровує потік до NewEdge NPA.'
        },
        'npa-probe-reinstall': {
          label: 'Перевстановити `NSClient` на ноутбуці',
          analysis:
            'Марна проба (+9 хв MTTR): проблема на внутрішньому фаєрволі ЦОД, не на ПК.'
        },
        'npa-probe-reboot-pub': {
          label: 'Перезавантажити обидва Publishers у ЦОД',
          analysis:
            'Шкідливий крок (+12 хв MTTR): покладе інші робочі приватні сервіси без виправлення фаєрвола.'
        }
      },
      stage3Hypotheses: {
        'npa-hyp-1': {
          label: 'Внутрішній фаєрвол перед `10.20.90.15` не має дозволу для підмережі **Publishers (`10.20.1.51/.52`)** на порти `22/443`, хоча канал до NewEdge `Green`.',
          feedback: 'Підтверджено `nc -zv` таймаутом із самої консолі Publisher попри активний `dig` і `ss -tnp`.'
        },
        'npa-hyp-2': {
          label: 'Publisher втратив реєстрацію на NewEdge Stitcher.',
          feedback: 'Спростовано: `ss -tnp | grep 443` у стані `ESTABLISHED`.'
        },
        'npa-hyp-3': {
          label: 'Виняток Steering Bypass викинув трафік на клієнті.',
          feedback: 'Спростовано: `nsdiag -f` показує потрапляння у тунель NPA.'
        }
      },
      stage4Remediation: {
        actions: {
          'npa-act-safe': {
            label: 'Додати вузьке правило на внутрішньому фаєрволі: `Publishers (10.20.1.51-.52) -> 10.20.90.15 (TCP 22, 443)` і підтвердити `nc -zv` на обох Publishers.',
            feedback: 'Правильне виправлення: відновлює роботу GitLab за NPA зі збереженням Zero-Trust.'
          },
          'npa-act-any': {
            label: 'Відкрити `Publishers -> Any Any` по всьому ЦОД.',
            feedback: 'Небезпечно розширює площу латерального доступу.'
          },
          'npa-act-dnat': {
            label: 'Відкрити порт `443` із публічного інтернету напряму на GitLab.',
            feedback: 'Знищує сенс ZTNA та виставляє внутрішній сервер назовні.'
          }
        },
        preconditions: ['Включіть перевірку портів із підмережі Publisher у стандартний чеклист міграцій у ЦОД.'],
        riskWarning: 'Не забувайте також відкривати Publishers до внутрішніх DNS (`UDP/TCP 53`).'
      }
    },
    {
      title: 'Netskope NPA Publisher ma status `Connected (Green)`, lecz aplikacja prywatna wygasa',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Netskope Private Access (NPA) / Diagnostyka Publishera',
      stage1: {
        ticketSummary:
          'Po migracji GitLaba do nowej podsieci (`10.20.90.15`) klienci `NSClient` dostają `Connection Timed Out`, mimo że w panelu Netskope oba Publishery świecą na zielono (`Connected`).',
        reportedTopology:
          '`NSClient` -> NewEdge Stitcher -> DC Publishery (`10.20.1.51/.52`) -> wewnętrzny firewall DC -> `10.20.90.15`.',
        initialConstraints:
          'Zachowaj ścisłą segmentację na firewallu wewnętrznym (`brak Any->Any`).'
      },
      stage2Probes: {
        'npa-probe-pub': {
          label: 'Uruchom `ss -tnp`, `dig` i `nc -zv` bezpośrednio na urządzeniu Publisher w DC',
          analysis:
            'Kluczowy dowód: `Green` oznacza wyłącznie połączenie do chmury Stitcher! Po stronie LAN wewnętrzny firewall wpuszczał starą pulę VPN i blokuje porty `22/443` z adresów Publishera (`10.20.1.51/.52`)!'
        },
        'npa-probe-nsdiag': {
          label: 'Uruchom `nsdiag -s` i `nsdiag -f` na hoście użytkownika',
          analysis:
            'Potwierdzenie: `NSClient` prawidłowo kieruje sesję do tunelu NPA.'
        },
        'npa-probe-reinstall': {
          label: 'Przeinstaluj klienta `NSClient` na laptopie',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): problem dotyczy firewalla w DC, a nie końcówki.'
        },
        'npa-probe-reboot-pub': {
          label: 'Zrestartuj oba Publishery w Data Center',
          analysis:
            'Szkodliwe działanie (+12 min MTTR): przerwie działające aplikacje innych działów bez naprawy firewalla.'
        }
      },
      stage3Hypotheses: {
        'npa-hyp-1': {
          label: 'Wewnętrzny firewall przed `10.20.90.15` nie dopuszcza ruchu z **podsieci Publisherów (`10.20.1.51/.52`)** na porty `22/443`, mimo że tunel do NewEdge ma status `Green`.',
          feedback: 'Potwierdzone nieudanym `nc -zv` z samego Publishera przy działającym `dig` i `ss -tnp`.'
        },
        'npa-hyp-2': {
          label: 'Publisher utracił sesję rejestracji do NewEdge Stitcher.',
          feedback: 'Obalone: `ss -tnp | grep 443` utrzymuje stan `ESTABLISHED`.'
        },
        'npa-hyp-3': {
          label: 'Wyjątek Steering Bypass ominął ruch na stacji.',
          feedback: 'Obalone: `nsdiag -f` kieruje żądanie w NPA.'
        }
      },
      stage4Remediation: {
        actions: {
          'npa-act-safe': {
            label: 'Dodaj precyzyjną regułę na wewnętrznym firewallu: `Publishers (10.20.1.51-.52) -> 10.20.90.15 (TCP 22, 443)` i potwierdź sukces `nc -zv` z obu Publisherów.',
            feedback: 'Poprawna naprawa: odblokowuje GitLab za NPA zgodnie z zasadą Zero-Trust.'
          },
          'npa-act-any': {
            label: 'Otwórz `Publishers -> Any Any` w całym Data Center.',
            feedback: 'Łamie segmentację i poszerza pole do ruchu bocznego.'
          },
          'npa-act-dnat': {
            label: 'Wystaw port `443` z internetu prosto do GitLaba.',
            feedback: 'Omija całkowicie sens ZTNA i wystawia zasób wewnętrzny publicznie.'
          }
        },
        preconditions: ['Dopisz weryfikację reguł z podsieci Publisherów do checklisty każdej migracji serwerowej w DC.'],
        riskWarning: 'Pamiętaj także o zezwoleniu Publisherom na zapytania `UDP/TCP 53` do wewnętrznego DNS.'
      }
    }
  );

  // 46. pki-missing-intermediate-python-ios
  reg(
    'pki-missing-intermediate-python-ios',
    {
      title: 'Пропущений Intermediate Sub-CA ламає Python та iOS (`Verify code 21`), поки Chrome працює',
      severity: 'P2 - Високий',
      vendorDomain: 'Корпоративний PKI / OpenSSL та Nginx TLS Chain',
      stage1: {
        ticketSummary:
          'Після оновлення сертифіката `api.corp.example` у Chrome все зелене, але всі сервіси Python, `curl` та iOS падають із `SSLCertVerificationError: unable to get local issuer certificate`.',
        reportedTopology:
          'Клієнти -> Nginx (`api.corp.example:443`) -> Бекенд (підпис `Corp-Issuing-SubCA -> Corp-Root-CA`).',
        initialConstraints:
          'Полагодьте TLS на сервері без небезпечного вимкнення `verify=False` у клієнтах!'
      },
      stage2Probes: {
        'pkiint-probe-sclient': {
          label: 'Перевірити `openssl s_client -CAfile corp-root-only.pem -showcerts`',
          analysis:
            'Високосигнальний доказ: сервер віддає лише `depth=0 (leaf)` без проміжного **`Corp-Issuing-SubCA` (`Verify code 21`)** — Chrome ховав проблему через кеш або AIA chasing!'
        },
        'pkiint-probe-conf': {
          label: 'Перевірити кількість сертифікатів у файлі Nginx (`grep -c BEGIN CERTIFICATE`)',
          analysis:
            'Підтвердження: `1` (тільки лист без проміжного Sub-CA у `fullchain.pem`).'
        },
        'pkiint-probe-san': {
          label: 'Перевірити SAN і дати дії leaf-сертифіката',
          analysis:
            'Марна проба (+7 хв MTTR): лист валідний, бракує саме ланки Sub-CA.'
        },
        'pkiint-probe-root': {
          label: 'Повторно завантажити Root CA в контейнери Python',
          analysis:
            'Марна проба (+10 хв MTTR): Root уже встановлено (`-CAfile root-only.pem` це довів) — бракує `depth=1` Sub-CA.'
        }
      },
      stage3Hypotheses: {
        'pkiint-hyp-1': {
          label: 'Nginx віддає лише кінцевий сертифікат (`depth=0`) без **Issuing Sub-CA**, через що клієнти без AIA отримують `Verify code 21`.',
          feedback: 'Підтверджено `grep -c` (`1`) та `Verify return code: 21`.'
        },
        'pkiint-hyp-2': {
          label: 'Контейнери Python не довіряють Root CA.',
          feedback: 'Спростовано: перевірка проти чистого `-CAfile corp-root-only.pem` виявила відсутній проміжний сертифікат.'
        },
        'pkiint-hyp-3': {
          label: 'Потрібен даунгрейд TLS 1.2.',
          feedback: 'Спростовано: версія протоколу не впливає на неповний ланцюг.'
        }
      },
      stage4Remediation: {
        actions: {
          'pkiint-act-safe': {
            label: 'Зібрати `fullchain.pem` (`leaf.pem` + `Corp-Issuing-SubCA.pem`, без Root), перевірити `nginx -t` + `openssl s_client -CAfile root-only.pem` (`Verify return code: 0 (ok)`) і перевантажити Nginx.',
            feedback: 'Правильне рішення: дає `Verify return code: 0` для Python, `curl`, iOS та браузерів.'
          },
          'pkiint-act-verify-false': {
            label: 'Прописати `verify=False` у Python `requests`.',
            feedback: 'Критична вразливість MITM і не працює на iOS ATS.'
          },
          'pkiint-act-push-subca': {
            label: 'Пушити Issuing Sub-CA в довірені корені на iPhone/клієнтів.',
            feedback: 'Неправильно архітектурно: ланцюг проміжних CA має віддавати саме сервер.'
          }
        },
        preconditions: ['Порядок у `fullchain.pem`: спершу Leaf, потім Sub-CA (без Root CA).'],
        riskWarning: 'Після reload переконайтеся, що `LIVE_SERIAL` у памʼяті збігається з диском.'
      }
    },
    {
      title: 'Brak Intermediate Sub-CA blokuje Pythona i iOS (`Verify code 21`), gdy Chrome działa',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Korporacyjne PKI / OpenSSL i łańcuch TLS Nginx',
      stage1: {
        ticketSummary:
          'Po odnowieniu certyfikatu `api.corp.example` Chrome świeci na zielono, lecz wszystkie usługi Pythona, `curl` i iOS przerywają pracę błędem `SSLCertVerificationError: unable to get local issuer certificate`.',
        reportedTopology:
          'Klienci -> Nginx (`api.corp.example:443`) -> Backend (podpis `Corp-Issuing-SubCA -> Corp-Root-CA`).',
        initialConstraints:
          'Napraw TLS po stronie serwera bez wyłączania weryfikacji (`verify=False`) w aplikacjach!'
      },
      stage2Probes: {
        'pkiint-probe-sclient': {
          label: 'Uruchom `openssl s_client -CAfile corp-root-only.pem -showcerts`',
          analysis:
            'Kluczowy dowód: serwer wysyła wyłącznie `depth=0 (leaf)` bez pośredniego **`Corp-Issuing-SubCA` (`Verify code 21`)** — Chrome ukrył usterkę dzięki cache lub AIA chasing!'
        },
        'pkiint-probe-conf': {
          label: 'Policz certyfikaty w pliku Nginx (`grep -c BEGIN CERTIFICATE`)',
          analysis:
            'Potwierdzenie: `1` (wgrano wyłącznie certyfikat końcowy bez Sub-CA w `fullchain.pem`).'
        },
        'pkiint-probe-san': {
          label: 'Sprawdź SAN i daty certyfikatu końcowego',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): certyfikat końcowy jest ważny, brakuje pośredniego Sub-CA.'
        },
        'pkiint-probe-root': {
          label: 'Wgraj ponownie Root CA do obrazów Pythona',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): Root jest już w zaufanych (`-CAfile root-only.pem` to wykazał) — brakuje `depth=1` Sub-CA.'
        }
      },
      stage3Hypotheses: {
        'pkiint-hyp-1': {
          label: 'Nginx serwuje tylko certyfikat końcowy (`depth=0`) bez **Issuing Sub-CA**, przez co stosy nieobsługujące AIA rzucają `Verify code 21`.',
          feedback: 'Potwierdzone: `grep -c` daje `1`, a `s_client` wypisuje `Verify return code: 21`.'
        },
        'pkiint-hyp-2': {
          label: 'Kontenery Pythona nie ufają Root CA.',
          feedback: 'Obalone: test bezpośrednio przeciw `-CAfile corp-root-only.pem` wykazał brak certyfikatu pośredniego.'
        },
        'pkiint-hyp-3': {
          label: 'Wymagane jest obniżenie wersji do TLS 1.2.',
          feedback: 'Obalone: wersja protokołu nie zastąpi niekompletnego łańcucha.'
        }
      },
      stage4Remediation: {
        actions: {
          'pkiint-act-safe': {
            label: 'Zbuduj poprawny `fullchain.pem` (`leaf.pem` + `Corp-Issuing-SubCA.pem`, bez Root), zweryfikuj `nginx -t` + `openssl s_client -CAfile root-only.pem` (`Verify return code: 0 (ok)`) i przeładuj Nginx.',
            feedback: 'Poprawna naprawa: przywraca `Verify return code: 0` dla Pythona, `curl`, iOS oraz przeglądarek.'
          },
          'pkiint-act-verify-false': {
            label: 'Dodaj `verify=False` w wywołaniach Python `requests`.',
            feedback: 'Poważna luka MITM i nadal blokowane przez iOS ATS.'
          },
          'pkiint-act-push-subca': {
            label: 'Wgraj Issuing Sub-CA do magazynu Root na urządzeniach mobilnych.',
            feedback: 'Błędne architektonicznie: serwer ma obowiązek dostarczać certyfikaty pośrednie.'
          }
        },
        preconditions: ['Kolejność w `fullchain.pem`: najpierw Leaf, potem Sub-CA (bez Root CA).'],
        riskWarning: 'Po reloadzie potwierdź zgodność `LIVE_SERIAL` w pamięci z plikiem na dysku.'
      }
    }
  );

  // 47. pki-offline-root-crl-nextupdate-expired
  reg(
    'pki-offline-root-crl-nextupdate-expired',
    {
      title: 'Прострочений `NextUpdate` у Offline Root CRL заблокував `802.1X EAP-TLS` у всій компанії',
      severity: 'P1 - Критичний',
      vendorDomain: 'Two-Tier AD CS PKI / Cisco ISE та Aruba ClearPass',
      stage1: {
        ticketSummary:
          'О 00:05 у понеділок усі провідні й Wi-Fi пристрої `802.1X EAP-TLS` у 15 офісах отримали `Revocation Status Offline`, попри 3 роки запасу на leaf-сертифікатах і Sub-CA.',
        reportedTopology:
          'Two-Tier PKI (6-міс. Offline Root CRL -> Online Issuing Sub-CA -> `http://pki.corp.example/pki/`) -> ISE/ClearPass (`Hard-Fail CRL`).',
        initialConstraints:
          'Не вимикайте 802.1X; відновіть криптографічну перевірку відкликання ланцюга.'
      },
      stage2Probes: {
        'pkicrl-probe-crl': {
          label: 'Перевірити `NextUpdate` на Root CA CRL і Issuing Sub-CA CRL через `curl` + `openssl crl`',
          analysis:
            'Корінна причина: **6-місячний CRL Offline Root CA (`Corp-Root-CA.crl`) сплив 5 хвилин тому!** Для суворого NAC прострочення Root CRL робить недійсною перевірку живого Sub-CA!'
        },
        'pkicrl-probe-ise': {
          label: 'Переглянути деталі відмови в Live Logs ISE/ClearPass',
          analysis:
            'Підтвердження: `12516 EAP-TLS Root CA CRL nextUpdate expired`.'
        },
        'pkicrl-probe-iis': {
          label: 'Перезапустити IIS сервер `pki.corp.example`',
          analysis:
            'Марна проба (+8 хв MTTR): веб-сервер працює, прострочений криптопідпис усередині самого файлу `.crl`.'
        },
        'pkicrl-probe-reissue': {
          label: 'Перевидати сертифікат тестового ПК із Sub-CA',
          analysis:
            'Марна проба (+11 хв MTTR): новий лист усе одно падає через прострочений CRL батьківського Root CA!'
        }
      },
      stage3Hypotheses: {
        'pkicrl-hyp-1': {
          label: 'У **Offline Root CA CRL минув `nextUpdate`**, через що суворий (`Hard-Fail`) NAC визнав статус відкликання Issuing Sub-CA офлайновим/недовіреним.',
          feedback: 'Підтверджено `openssl crl -noout -nextupdate`: `Corp-Root-CA.crl` прострочився о 00:00.'
        },
        'pkicrl-hyp-2': {
          label: 'Упала служба AD CS на Issuing Sub-CA.',
          feedback: 'Спростовано: Sub-CA CRL дійсний і видає сертифікати.'
        },
        'pkicrl-hyp-3': {
          label: 'Збилися RADIUS shared secrets на комутаторах.',
          feedback: 'Спростовано: RADIUS приходить до ISE й падає саме всередині валідації CRL.'
        }
      },
      stage4Remediation: {
        actions: {
          'pkicrl-act-safe': {
            label: 'Увімкнути ізольований **Offline Root CA** (звіривши годинник UTC!), виконати `certutil -crl`, перенести свіжий `.crl` на `http://pki.corp.example/pki/`, скинути кеші NAC і налаштувати алертування `<30д` на `NextUpdate` CRL.',
            feedback: 'Правильне відновлення: повертає глобальний `EAP-TLS` зі збереженням суворого `Hard-Fail`.'
          },
          'pkicrl-act-online-root': {
            label: 'Ввести Offline Root CA постійно в мережу й домен AD.',
            feedback: 'Знищує захист Two-Tier PKI.'
          },
          'pkicrl-act-mab': {
            label: 'Перевести порти глобально на MAB без 802.1X.',
            feedback: 'Відкриває мережу для спуфінгу MAC-адрес.'
          }
        },
        preconditions: ['Обовʼязково звірте точний час UTC на Offline Root CA перед `certutil -crl`.'],
        riskWarning: 'Моніторте дату **`NextUpdate` кожного CRL** (і Root, і Sub-CA!), а не тільки `NotAfter` сертифікатів!'
      }
    },
    {
      title: 'Wygaśnięcie `NextUpdate` na Offline Root CRL zatrzymało `802.1X EAP-TLS` w całej firmie',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Two-Tier AD CS PKI / Cisco ISE i Aruba ClearPass',
      stage1: {
        ticketSummary:
          'W poniedziałek o 00:05 wszystkie stacje przewodowe i Wi-Fi `802.1X EAP-TLS` w 15 biurach odrzuca błąd `Revocation Status Offline`, mimo 3 lat zapasu ważności certyfikatów końcowych i Sub-CA.',
        reportedTopology:
          'Two-Tier PKI (6-mies. Offline Root CRL -> Online Issuing Sub-CA -> `http://pki.corp.example/pki/`) -> ISE/ClearPass (`Hard-Fail CRL`).',
        initialConstraints:
          'Nie wyłączaj 802.1X; przywróć ważną weryfikację odwołań w łańcuchu.'
      },
      stage2Probes: {
        'pkicrl-probe-crl': {
          label: 'Sprawdź `NextUpdate` na Root CA CRL oraz Issuing Sub-CA CRL przez `curl` + `openssl crl`',
          analysis:
            'Przyczyna źródłowa: **6-miesięczny CRL Offline Root CA (`Corp-Root-CA.crl`) wygasł 5 minut temu!** W trybie ścisłym NAC przeterminowany Root CRL blokuje zaufanie do żywego Sub-CA!'
        },
        'pkicrl-probe-ise': {
          label: 'Sprawdź powód odrzucenia w Live Logs ISE/ClearPass',
          analysis:
            'Potwierdzenie: `12516 EAP-TLS Root CA CRL nextUpdate expired`.'
        },
        'pkicrl-probe-iis': {
          label: 'Zrestartuj serwer IIS `pki.corp.example`',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): serwer WWW działa, wygasł podpis czasowy wewnątrz samego pliku `.crl`.'
        },
        'pkicrl-probe-reissue': {
          label: 'Odnów certyfikat testowego laptopa z Sub-CA',
          analysis:
            'Nieprzydatny krok (+11 min MTTR): nowy certyfikat też upada przez wygasły CRL nadrzędnego Root CA!'
        }
      },
      stage3Hypotheses: {
        'pkicrl-hyp-1': {
          label: 'W **Offline Root CA CRL minęła data `nextUpdate`**, przez co rygorystyczny (`Hard-Fail`) walidator NAC uznał status Sub-CA za offline/niezaufany.',
          feedback: 'Potwierdzone przez `openssl crl -noout -nextupdate`: `Corp-Root-CA.crl` wygasł o 00:00.'
        },
        'pkicrl-hyp-2': {
          label: 'Zatrzymała się usługa AD CS na Issuing Sub-CA.',
          feedback: 'Obalone: CRL samego Sub-CA jest ważny i wystawia certyfikaty.'
        },
        'pkicrl-hyp-3': {
          label: 'Wygasły klucze współdzielone RADIUS na przełącznikach.',
          feedback: 'Obalone: pakiety RADIUS docierają i są odrzucane na walidacji CRL w EAP-TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'pkicrl-act-safe': {
            label: 'Uruchom izolowany **Offline Root CA** (sprawdź zegar UTC!), wykonaj `certutil -crl`, skopiuj nowy `.crl` na `http://pki.corp.example/pki/`, wyczyść cache NAC i włącz alerty `<30d` na `NextUpdate`.',
            feedback: 'Poprawne odtworzenie: przywraca `EAP-TLS` w całej firmie z zachowaniem ochrony `Hard-Fail`.'
          },
          'pkicrl-act-online-root': {
            label: 'Podłącz Offline Root CA na stałe do sieci i AD.',
            feedback: 'Niszczy bezpieczeństwo architektury Two-Tier PKI.'
          },
          'pkicrl-act-mab': {
            label: 'Przełącz globalnie porty na MAB bez 802.1X.',
            feedback: 'Poważna luka bezpieczeństwa pozwalająca na spoofing adresów MAC.'
          }
        },
        preconditions: ['Przed `certutil -crl` zawsze zweryfikuj dokładny czas UTC na Offline Root CA.'],
        riskWarning: 'Monitoruj **`NextUpdate` każdego pliku CRL** (Root i Sub-CA!), a nie wyłącznie daty `NotAfter` certyfikatów!'
      }
    }
  );

  // 48. e2e-aws-tgw-missing-appliance-mode
  reg(
    'e2e-aws-tgw-missing-appliance-mode',
    {
      title: 'Сценарій A: у AWS TGW Inspection VPC забули `Appliance Mode` — 50% запитів між AZ зависають',
      severity: 'P1 - Критичний',
      vendorDomain: 'AWS Transit Gateway / GWLB / Гібридний NGFW',
      stage1: {
        ticketSummary:
          'Після централізації інспекції через AWS **Inspection VPC (GWLB + Dual-AZ PAN-OS)** філії скаржаться на **~50% випадкових таймаутів** до EKS ALB, тоді як в одній зоні AZ усе стабільно.',
        reportedTopology:
          'Філія -> Direct Connect (`DXGW`) -> `Spoke TGW RT` -> **Inspection VPC (`AZ-a` & `AZ-b`)** -> App VPC (`ALB/EKS` в обох AZ).',
        initialConstraints:
          'Збережіть Multi-AZ відмовостійкість інспекції в AWS.'
      },
      stage2Probes: {
        'tgwam-probe-cli': {
          label: 'Перевірити опцію `ApplianceModeSupport` у налаштуваннях TGW Attachment для Inspection VPC',
          analysis:
            'Корінна причина: **`ApplianceModeSupport: "disable"`** (за замовчуванням)! Прямий трафік `DX AZ-a -> NGFW AZ-a -> Pod AZ-b` повертається через **`NGFW AZ-b`**, який не має сесії й дропає `SYN-ACK`!'
        },
        'tgwam-probe-fw': {
          label: 'Звірити `show session all` та `flow_tcp_non_syn_drop` між `NGFW-AZ-a` та `NGFW-AZ-b`',
          analysis:
            'Підтвердження асиметрії: на `AZ-a` `s2c = 0`, на `AZ-b` зростає `flow_tcp_non_syn_drop`.'
        },
        'tgwam-probe-dx': {
          label: 'Перевірити BGP MED на Direct Connect',
          analysis:
            'Марна проба (+8 хв MTTR): BGP симетричний, асиметрія всередині самого TGW.'
        },
        'tgwam-probe-sg': {
          label: 'Перевірити Security Groups на подах EKS',
          analysis:
            'Марна проба (+10 хв MTTR): `SYN-ACK` уже вийшов із AZ-b і дійшов до `NGFW-AZ-b`.'
        }
      },
      stage3Hypotheses: {
        'tgwam-hyp-1': {
          label: 'На Inspection VPC TGW Attachment вимкнений **`ApplianceModeSupport`**, тому міжзональні відповіді (`AZ-b -> DX AZ-a`) ідуть у `NGFW-AZ-b` замість `NGFW-AZ-a`.',
          feedback: 'Підтверджено AWS CLI (`disable`) та лічильником `flow_tcp_non_syn_drop` на `NGFW-AZ-b`.'
        },
        'tgwam-hyp-2': {
          label: 'Таблиця Spoke TGW RT обходила Inspection VPC.',
          feedback: 'Спростовано: обидва NGFW отримали свої половини пакета.'
        },
        'tgwam-hyp-3': {
          label: 'Не спрацювало обмеження MSS на SD-WAN.',
          feedback: 'Спростовано: дропається вже перший `SYN-ACK`, а однозонні тести проходять чисто.'
        }
      },
      stage4Remediation: {
        actions: {
          'tgwam-act-safe': {
            label: 'Увімкнути `aws ec2 modify-transit-gateway-vpc-attachment ... --options ApplianceModeSupport=enable` й перевірити симетрію `c2s/s2c` на `NGFW-AZ-a`.',
            feedback: 'Правильний фікс: TGW привʼязує обидва напрямки 5-tuple до єдиної AZ інспекції.'
          },
          'tgwam-act-session-sync': {
            label: 'Будувати Active/Active синхронізацію станів PAN-OS між різними AZ AWS.',
            feedback: 'Не підтримується під GWLB та зайве ускладнення замість `Appliance Mode`.'
          },
          'tgwam-act-1az': {
            label: 'Видалити `NGFW-AZ-b` і залишити лише `AZ-a`.',
            feedback: 'Руйнує Multi-AZ відмовостійкість.'
          }
        },
        preconditions: ['Вмикайте `ApplianceModeSupport=enable` в усіх Terraform-модулях для Inspection VPC.'],
        riskWarning: 'Увімкнення `Appliance Mode` перехешовує поточні міжзональні потоки під час зміни.'
      }
    },
    {
      title: 'Scenariusz A: brak `Appliance Mode` na AWS TGW Inspection VPC zrywa 50% ruchu między AZ',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'AWS Transit Gateway / GWLB / Hybrydowy NGFW',
      stage1: {
        ticketSummary:
          'Po scentralizowaniu inspekcji przez AWS **Inspection VPC (GWLB + Dual-AZ PAN-OS)** oddziały zgłaszają **~50% losowych timeoutów** do EKS ALB, podczas gdy ruch w ramach jednej strefy AZ działa w 100%.',
        reportedTopology:
          'Oddział -> Direct Connect (`DXGW`) -> `Spoke TGW RT` -> **Inspection VPC (`AZ-a` i `AZ-b`)** -> App VPC (`ALB/EKS` w obu AZ).',
        initialConstraints:
          'Zachowaj odporność Multi-AZ dla warstwy inspekcji w AWS.'
      },
      stage2Probes: {
        'tgwam-probe-cli': {
          label: 'Sprawdź parametr `ApplianceModeSupport` na załączniku TGW dla Inspection VPC',
          analysis:
            'Przyczyna źródłowa: **`ApplianceModeSupport: "disable"`** (domyślnie)! Ruch `DX AZ-a -> NGFW AZ-a -> Pod AZ-b` wraca przez **`NGFW AZ-b`**, który nie posiada wpisu sesji i zrzuca `SYN-ACK`!'
        },
        'tgwam-probe-fw': {
          label: 'Porównaj `show session all` i `flow_tcp_non_syn_drop` między `NGFW-AZ-a` i `NGFW-AZ-b`',
          analysis:
            'Potwierdzenie asymetrii: na `AZ-a` `s2c = 0`, na `AZ-b` rośnie `flow_tcp_non_syn_drop`.'
        },
        'tgwam-probe-dx': {
          label: 'Sprawdź atrybuty BGP na Direct Connect',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): BGP działa symetrycznie, asymetria powstaje w samym TGW.'
        },
        'tgwam-probe-sg': {
          label: 'Sprawdź Security Groups Podów EKS',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): `SYN-ACK` wyszedł z AZ-b i dotarł aż do `NGFW-AZ-b`.'
        }
      },
      stage3Hypotheses: {
        'tgwam-hyp-1': {
          label: 'Załącznik TGW dla Inspection VPC nie miał włączonego **`ApplianceModeSupport`**, przez co ruch powrotny z `AZ-b` trafił do `NGFW-AZ-b` zamiast do stanowego `NGFW-AZ-a`.',
          feedback: 'Potwierdzone przez AWS CLI (`disable`) oraz licznik `flow_tcp_non_syn_drop` na `NGFW-AZ-b`.'
        },
        'tgwam-hyp-2': {
          label: 'Tablica Spoke TGW RT ominęła Inspection VPC.',
          feedback: 'Obalone: oba firewalle odebrały przeciwne kierunki sesji.'
        },
        'tgwam-hyp-3': {
          label: 'Brak przycinania MSS po stronie SD-WAN.',
          feedback: 'Obalone: ginie już początkowy pakiet `SYN-ACK`, a testy w jednym AZ działają.'
        }
      },
      stage4Remediation: {
        actions: {
          'tgwam-act-safe': {
            label: 'Włącz `aws ec2 modify-transit-gateway-vpc-attachment ... --options ApplianceModeSupport=enable` i zweryfikuj symetrię `c2s/s2c` na `NGFW-AZ-a`.',
            feedback: 'Poprawna naprawa: TGW spina oba kierunki każdego przepływu 5-tuple do tej samej strefy AZ inspekcji.'
          },
          'tgwam-act-session-sync': {
            label: 'Konfiguruj Active/Active synchronizację sesji PAN-OS między strefami AZ pod GWLB.',
            feedback: 'Niewspierane przez architekturę GWLB i zbędne wobec `Appliance Mode`.'
          },
          'tgwam-act-1az': {
            label: 'Usuń `NGFW-AZ-b` i zostaw tylko jedną strefę `AZ-a`.',
            feedback: 'Niszczy wysoką dostępność Multi-AZ.'
          }
        },
        preconditions: ['Wymuszaj `ApplianceModeSupport=enable` w modułach Terraform dla każdego Inspection VPC.'],
        riskWarning: 'Zmiana `Appliance Mode` przelicza aktywne przepływy międzystrefowe podczas przełączenia.'
      }
    }
  );

  // 49. e2e-f5-onearm-missing-snat-triangle
  reg(
    'e2e-f5-onearm-missing-snat-triangle',
    {
      title: 'Сценарій C: One-Arm F5 Virtual Server без `SNAT AutoMap` створює асиметричний трикутник',
      severity: 'P1 - Критичний',
      vendorDomain: 'F5 BIG-IP LTM / Сценарій C Кампус->CheckPoint',
      stage1: {
        ticketSummary:
          'На новому Virtual Server `vs_hr_443` (`10.30.10.110`) пул світиться `Green`, проте 100% кампусних користувачів (`10.120.0.45`) зависають на підключенні!',
        reportedTopology:
          'ПК (`10.120.0.45`) -> Ядро -> One-Arm F5 (`10.30.10.110`) -> Пул `10.30.20.31` (шлюз за замовчуванням = Ядро `10.30.20.1`, а НЕ F5!).',
        initialConstraints:
          'Шлюз серверів VLAN 3020 змінювати заборонено; веб-сервер має бачити реальні IP користувачів у логах.'
      },
      stage2Probes: {
        'f5snat-probe-tcpdump': {
          label: 'Зняти `tcpdump -ni 0.0:nnnp` між клієнтським VIP і серверним плечем пулу',
          analysis:
            'Високосигнальний доказ: на виході до `10.30.20.31` лишається оригінальний `src = 10.120.0.45`, тож сервер шле `SYN-ACK` прямо на `10.30.20.1` в обхід F5 (`Асиметричний трикутник`)!'
        },
        'f5snat-probe-vs': {
          label: 'Перевірити `source-address-translation` і `X-Forwarded-For` на `vs_hr_443`',
          analysis:
            'Підтвердження: `source-address-translation { none }` та вимкнений `XFF`.'
        },
        'f5snat-probe-mon': {
          label: 'Перевірити монітор здоровʼя пулу',
          analysis:
            'Марна проба (+8 хв MTTR): монітори працюють, бо виходять із локального Self-IP F5 у тому ж VLAN.'
        },
        'f5snat-probe-fw': {
          label: 'Перевірити ACL для вхідного `10.120.0.45 -> 10.30.10.110`',
          analysis:
            'Марна проба (+10 хв MTTR): початковий SYN уже дійшов до F5.'
        }
      },
      stage3Hypotheses: {
        'f5snat-hyp-1': {
          label: 'На one-arm F5 VS відсутній **`SNAT AutoMap`**, через що сервер `10.30.20.31` відправляє `SYN-ACK` на ядро `10.30.20.1` повз F5 (**Асиметричний трикутник**).',
          feedback: 'Підтверджено `0.0:nnnp` (`src = 10.120.0.45` на виході без відповіді `SYN-ACK`) та `tmsh` (`none`).'
        },
        'f5snat-hyp-2': {
          label: 'Бекенди не слухають порт 8443.',
          feedback: 'Спростовано: health-монітори (`з Self-IP`) зелені.'
        },
        'f5snat-hyp-3': {
          label: 'Конфлікт шифрів ClientSSL.',
          feedback: 'Спростовано: падіння ще на TCP 3-way handshake до старту TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5snat-act-safe': {
            label: 'Увімкнути **`SNAT AutoMap`** (або SNAT Pool при >64k конектах) та **`insert-xforwarded-for enabled`** у HTTP-профілі для збереження реального IP `10.120.0.45` у логах.',
            feedback: 'Правильне рішення: примусово повертає серверну відповідь крізь F5 зі збереженням клієнтського IP в `XFF`.'
          },
          'f5snat-act-gw': {
            label: 'Перемкнути шлюз серверів VLAN 3020 на F5 посеред дня.',
            feedback: 'Порушує обмеження і зламає інші сервіси спільного VLAN.'
          },
          'f5snat-act-npath': {
            label: 'Перевести у DSR/nPath без loopback-VIP на серверах.',
            feedback: 'Зламає термінацію TLS і викине пакети.'
          }
        },
        preconditions: ['Перевірте, чи веб-сервер довіряє `X-Forwarded-For` від Self-IP F5.', 'Для >50k одночасних сесій виділяйте багатоадресний SNAT Pool.'],
        riskWarning: 'Залишайте `SNAT None` лише у дворуких inline-схемах, де F5 є прямим шлюзом серверів.'
      }
    },
    {
      title: 'Scenariusz C: brak `SNAT AutoMap` na one-arm F5 tworzy asymetryczny trójkąt i odrzuca `SYN-ACK`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'F5 BIG-IP LTM / Scenariusz C Kampus->CheckPoint',
      stage1: {
        ticketSummary:
          'Na nowym Virtual Serverze `vs_hr_443` (`10.30.10.110`) monitory puli świecą na `Green`, ale 100% stacji z kampusu (`10.120.0.45`) zawiesza się przy nawiązaniu TCP!',
        reportedTopology:
          'PC (`10.120.0.45`) -> Rdzeń -> One-Arm F5 (`10.30.10.110`) -> Pula `10.30.20.31` (brama domyślna = Rdzeń `10.30.20.1`, NIE F5!).',
        initialConstraints:
          'Nie wolno zmieniać bramy serwerów VLAN 3020; logi WWW muszą nadal rejestrować prawdziwe IP użytkowników.'
      },
      stage2Probes: {
        'f5snat-probe-tcpdump': {
          label: 'Uruchom `tcpdump -ni 0.0:nnnp` korelując nogę kliencką i serwerową',
          analysis:
            'Kluczowy dowód: do `10.30.20.31` trafia oryginalny `src = 10.120.0.45`, przez co serwer odsyła `SYN-ACK` wprost przez `10.30.20.1` z pominięciem F5 (**Trójkąt Asymetryczny**)!'
        },
        'f5snat-probe-vs': {
          label: 'Sprawdź `source-address-translation` i `X-Forwarded-For` na `vs_hr_443`',
          analysis:
            'Potwierdzenie: `source-address-translation { none }` i wyłączony `XFF`.'
        },
        'f5snat-probe-mon': {
          label: 'Sprawdź monitor zdrowia puli',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): monitory działają, bo same wychodzą z Self-IP F5 w tym samym VLAN.'
        },
        'f5snat-probe-fw': {
          label: 'Sprawdź reguły ACL dla `10.120.0.45 -> 10.30.10.110`',
          analysis:
            'Nieprzydatny krok (+10 min MTTR): początkowy SYN dotarł już do F5.'
        }
      },
      stage3Hypotheses: {
        'f5snat-hyp-1': {
          label: 'One-arm F5 VS nie ma **`SNAT AutoMap`**, więc serwer `10.30.20.31` odsyła `SYN-ACK` przez rdzeń `10.30.20.1` z pominięciem F5 (**Asymetryczny Trójkąt**).',
          feedback: 'Potwierdzone przez `0.0:nnnp` (brak zwrotnego `SYN-ACK`) i `tmsh` (`none`).'
        },
        'f5snat-hyp-2': {
          label: 'Serwery nie nasłuchują na porcie 8443.',
          feedback: 'Obalone: sondy zdrowia z Self-IP przechodzą w 100%.'
        },
        'f5snat-hyp-3': {
          label: 'Niezgodność szyfrów ClientSSL.',
          feedback: 'Obalone: sesja zrywa się na TCP 3-way handshake przed rozpoczęciem TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5snat-act-safe': {
            label: 'Włącz **`SNAT AutoMap`** (lub SNAT Pool dla >64k sesji) oraz **`insert-xforwarded-for enabled`** w profilu HTTP, aby logi nadal widziały prawdziwy adres `10.120.0.45`.',
            feedback: 'Poprawna naprawa: natychmiast wymusza symetryczny powrót przez F5 z zachowaniem IP klienta w `XFF`.'
          },
          'f5snat-act-gw': {
            label: 'Zmień bramę serwerów w VLAN 3020 na F5 w środku dnia.',
            feedback: 'Łamie ograniczenie i zrywa inne usługi w współdzielonym VLAN.'
          },
          'f5snat-act-npath': {
            label: 'Przełącz na DSR/nPath bez konfiguracji VIP na loopbackach serwerów.',
            feedback: 'Uniemożliwia terminację TLS i gubi pakiety.'
          }
        },
        preconditions: ['Potwierdź zaufanie aplikacji do `X-Forwarded-For` z Self-IP F5.', 'Dla >50k jednoczesnych sesji przypisz wieloadresowy SNAT Pool.'],
        riskWarning: 'Wyłączaj SNAT (`SNAT None`) wyłącznie w architekturze inline two-arm, gdzie BIG-IP jest bramą serwerów.'
      }
    }
  );

  // 50. e2e-k8s-cilium-local-etp-rpfilter
  reg(
    'e2e-k8s-cilium-local-etp-rpfilter',
    {
      title: 'Сценарій D: падіння міжстійкового Cilium BGP + EVPN через `rp_filter=1` та `ETP: Cluster`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Kubernetes Cilium eBPF / Фабрика Arista EVPN-VXLAN',
      stage1: {
        ticketSummary:
          'У bare-metal кластері Kubernetes між Rack 1 і Rack 2 на EVPN-VXLAN (Сценарій D) поди з Rack 2 не досягають подів у Rack 1, а Gateway API переписує всі клієнтські IP на IP робочих нод!',
        reportedTopology:
          'Border Leaf (`NGFW`) -> Spine (`Type 5`) -> `ToR-Leaf-1` & `ToR-Leaf-2` із Cilium 1.17 native-routing + BGP Control Plane (`cilium.io/v2`).',
        initialConstraints:
          'Зберегти native-routing без переходу на VXLAN-інкапсуляцію та не порушувати EVPN VRF-сегментацію.'
      },
      stage2Probes: {
        'cil-probe-sys': {
          label: 'Перевірити `rp_filter`, `externalTrafficPolicy` і `hubble observe --verdict DROPPED`',
          analysis:
            'Високосигнальний доказ: (1) суворий **`net.ipv4.conf.all.rp_filter = 1`** дропав міжстійковий eBPF/native-routing трафік, і (2) **`externalTrafficPolicy: Cluster`** робив SNAT клієнтських IP між нодами!'
        },
        'cil-probe-evpn': {
          label: 'Перевірити маршрути EVPN Type-5 у `CORP_K8S` VRF на ToR Leaf',
          analysis:
            'Підтвердження: `10.244.1.0/24` уже є на `ToR-2`, а `10.240.80.10/32` анонсують усі 8 нод замість лише 2 нод із подами!'
        },
        'cil-probe-asn': {
          label: 'Перевірити збіг `localASN` Cilium GoBGP між Rack 1 і Rack 2',
          analysis:
            'Пастка уникнута (+9 хв MTTR): Cilium BGP Control Plane **ніколи не пише отримані маршрути в Linux FIB** — зміна `localASN` не лікує `rp_filter=1`!'
        },
        'cil-probe-iptables': {
          label: 'Перевірити `iptables -t nat -L KUBE-SERVICES`',
          analysis:
            'Марна проба (+11 хв MTTR): Cilium eBPF повністю замінив `kube-proxy`.'
        }
      },
      stage3Hypotheses: {
        'cil-hyp-1': {
          label: 'ОС-параметр **`rp_filter = 1`** на нодах дропав міжстійковий трафік, а **`externalTrafficPolicy: Cluster`** маскував IP клієнтів через міжвузловий SNAT.',
          feedback: 'Підтверджено через `sysctl` (`rp_filter = 1`), наявний EVPN Type-5 на ToR та `Cluster` ETP.'
        },
        'cil-hyp-2': {
          label: 'Однаковий `localASN` завадив Cilium GoBGP записати маршрути Rack 1 у ядро Linux.',
          feedback: 'Спростовано архітектурою: Cilium BGP є виключно вихідним і не програмує Linux FIB.'
        },
        'cil-hyp-3': {
          label: 'Спрацював `kube-proxy` iptables MASQUERADE.',
          feedback: 'Спростовано: `kube-proxy` повністю вимкнено в Cilium eBPF.'
        }
      },
      stage4Remediation: {
        actions: {
          'cil-act-safe': {
            label: 'Встановити **`net.ipv4.conf.*.rp_filter=2`** (`loose`) через sysctl DaemonSet, перевести Service на **`externalTrafficPolicy: Local`** (тільки вузли з Ready-подами анонсують `/32` VIP без K8s SNAT, якщо немає upstream SNAT!), додати `preStop` під конвергенцію BGP і перевірити `hubble observe`.',
            feedback: 'Правильний фікс: відновлює міжстійкову маршрутизацію та уникає міжвузлового K8s SNAT (за умови відсутності upstream SNAT і `preStop` довшого за ToR BGP `WITHDRAW`).'
          },
          'cil-act-change-asn': {
            label: 'Змінити `localASN` у `CiliumBGPClusterConfig` в надії інсталювати маршрути в Linux.',
            feedback: 'Архітектурна помилка: Cilium GoBGP не інсталює вхідні маршрути в ядро.'
          },
          'cil-act-hostnetwork': {
            label: 'Перевести всі поди в `hostNetwork: true`.',
            feedback: 'Руйнує ізоляцію портів і NetworkPolicy.'
          }
        },
        preconditions: ['Закріпіть `rp_filter=2` у `/etc/sysctl.d/99-cilium.conf` проти скидання після ребуту.', 'Підтвердьте `maximum-paths` ECMP на ToR Leaf під `ETP: Local`.'],
        riskWarning: 'При `externalTrafficPolicy: Local` тримайте >= 2 репліки подів на різних нодах/стійках.'
      }
    },
    {
      title: 'Scenariusz D: straty między szafami Cilium BGP + EVPN przez `rp_filter=1` i `ETP: Cluster`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Kubernetes Cilium eBPF / Fabryka Arista EVPN-VXLAN',
      stage1: {
        ticketSummary:
          'W klastrze Kubernetes obejmującym Rack 1 i Rack 2 na EVPN-VXLAN (Scenariusz D) Pody z Rack 2 nie widzą Podów w Rack 1, a Gateway API zamienia IP każdego klienta na adres węzła roboczego!',
        reportedTopology:
          'Border Leaf (`NGFW`) -> Spine (`Type 5`) -> `ToR-Leaf-1` i `ToR-Leaf-2` z Cilium 1.17 native-routing + BGP Control Plane (`cilium.io/v2`).',
        initialConstraints:
          'Zachowaj native-routing bez przejścia na tunelowanie VXLAN i utrzymaj izolację EVPN VRF.'
      },
      stage2Probes: {
        'cil-probe-sys': {
          label: 'Sprawdź `rp_filter`, `externalTrafficPolicy` oraz `hubble observe --verdict DROPPED`',
          analysis:
            'Podwójny kluczowy dowód: (1) ścisły **`net.ipv4.conf.all.rp_filter = 1`** odrzucał międzyszafowy ruch eBPF/native-routing, oraz (2) **`externalTrafficPolicy: Cluster`** wykonywał SNAT adresów klientów między węzłami!'
        },
        'cil-probe-evpn': {
          label: 'Zweryfikuj trasy EVPN Type-5 w VRF `CORP_K8S` na przełącznikach ToR Leaf',
          analysis:
            'Potwierdzenie: `10.244.1.0/24` jest już obecne na `ToR-2`, a `10.240.80.10/32` rozgłaszają wszystkie 8 węzłów zamiast tylko 2 goszczących Pody!'
        },
        'cil-probe-asn': {
          label: 'Sprawdź identyczność `localASN` Cilium GoBGP między Rack 1 i Rack 2',
          analysis:
            'Uniknięta pułapka (+9 min MTTR): Cilium BGP Control Plane **nigdy nie zapisuje tras do Linux FIB** — zmiana `localASN` nie naprawi `rp_filter=1`!'
        },
        'cil-probe-iptables': {
          label: 'Sprawdź `iptables -t nat -L KUBE-SERVICES`',
          analysis:
            'Nieprzydatny krok (+11 min MTTR): Cilium eBPF całkowicie zastąpił `kube-proxy`.'
        }
      },
      stage3Hypotheses: {
        'cil-hyp-1': {
          label: 'Parametr jądra **`rp_filter = 1`** na węzłach blokował asymetryczny ruch międzyszafowy, a **`externalTrafficPolicy: Cluster`** ukrywał IP klientów za SNAT.',
          feedback: 'Potwierdzone przez `sysctl` (`rp_filter = 1`), istniejące trasy EVPN Type-5 na ToR oraz tryb `Cluster`.'
        },
        'cil-hyp-2': {
          label: 'Identyczny `localASN` uniemożliwił GoBGP wpisanie tras Rack 1 do jądra Linux.',
          feedback: 'Obalone architekturą: Cilium BGP rozgłasza wyłącznie w górę i nie modyfikuje Linux FIB.'
        },
        'cil-hyp-3': {
          label: 'Reguły `kube-proxy` iptables MASQUERADE odrzucały pakiety.',
          feedback: 'Obalone: `kube-proxy` jest wyłączony przez eBPF Cilium.'
        }
      },
      stage4Remediation: {
        actions: {
          'cil-act-safe': {
            label: 'Ustaw **`net.ipv4.conf.*.rp_filter=2`** (`loose`) w sysctl DaemonSecie, przełącz Service na **`externalTrafficPolicy: Local`** (tylko węzły z Ready Podami ogłaszają `/32` VIP bez K8s SNAT, o ile brak upstream SNAT!), dodaj `preStop` pod zbieżność BGP i sprawdź w `hubble observe`.',
            feedback: 'Poprawna naprawa: odblokowuje ruch międzyszafowy eBPF i usuwa międzywęzłowy K8s SNAT (pod warunkiem braku wcześniejszego SNAT i `preStop` dłuższego od BGP `WITHDRAW`).'
          },
          'cil-act-change-asn': {
            label: 'Zmień `localASN` w `CiliumBGPClusterConfig` w celu wymuszenia wpisów w Linux FIB.',
            feedback: 'Błędne rozumienie architektury: Cilium GoBGP nie instaluje tras przychodzących do jądra.'
          },
          'cil-act-hostnetwork': {
            label: 'Przełącz wszystkie Pody na `hostNetwork: true`.',
            feedback: 'Niszczy izolację portów i NetworkPolicy.'
          }
        },
        preconditions: ['Utrwal `rp_filter=2` w `/etc/sysctl.d/99-cilium.conf` na wypadek restartu.', 'Potwierdź `maximum-paths` ECMP na ToR pod `ETP: Local`.'],
        riskWarning: 'Przy `externalTrafficPolicy: Local` utrzymuj >= 2 repliki Podów rozłożone na osobne węzły/szafy.'
      }
    }
  );
})();
