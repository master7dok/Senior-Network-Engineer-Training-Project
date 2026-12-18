// Complete UK / PL localization overlays for the 30 Batch 5C.1 Cisco ISE / NAC / 802.1X / TrustSec / MACsec Troubleshooting Simulator scenarios (scenarios 96-125).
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

  const PREVENTION_I18N = {
    'nac-sim-aaa-missing': {
      uk: 'Включайте `aaa new-model`, `dot1x system-auth-control`, `aaa authentication dot1x default` та `aaa authorization network default` у кожен базовий шаблон Catalyst 9000 і перевіряйте прийняття через `show dot1x all` та `show authentication sessions`.',
      pl: 'Umieszczaj `aaa new-model`, `dot1x system-auth-control`, `aaa authentication dot1x default` oraz `aaa authorization network default` w każdym szablonie bazowym Catalyst 9000 i waliduj wdrożenie przez `show dot1x all` oraz `show authentication sessions`.'
    },
    'nac-sim-shared-secret': {
      uk: 'Керуйте спільними секретами RADIUS/CoA через автоматизацію зі сховищем секретів (Vault/Ansible), розгортаючи їх ідентично в ISE Network Devices і конфігурації IOS-XE `radius server` + `dynamic-author`, та відстежуйте лічильники `Bad Authenticators` / події ISE `11011`.',
      pl: 'Zarządzaj kluczami wspólnymi RADIUS/CoA przez automatyzację z repozytorium sekretów (Vault/Ansible), wdrażając je identycznie w ISE Network Devices oraz blokach IOS-XE `radius server` + `dynamic-author`, i monitoruj `Bad Authenticators` / alarmy ISE `11011`.'
    },
    'nac-sim-src-intf-vrf': {
      uk: 'Стандартизуйте джерело RADIUS (`ip radius source-interface Loopback0` у global або явний `ip vrf forwarding Mgmt-vrf` у `aaa group server radius`) і перевіряйте досяжність командою `test aaa` до переведення портів у `closed` 802.1X.',
      pl: 'Standaryzuj adresację źródłową RADIUS (`ip radius source-interface Loopback0` w global lub jawny `ip vrf forwarding Mgmt-vrf` w `aaa group server radius`) i weryfikuj łączność przez `test aaa` przed włączeniem trybu `closed` 802.1X.'
    },
    'nac-sim-nad-ip-mismatch': {
      uk: 'Маршрутизуйте RADIUS-трафік кампусних комутаторів до ISE без source NAT (або термінуйте через RadSec/IPsec із унікальною ідентифікацією кожного NAD), щоб IP-адреса джерела, `NAS-IP-Address` та зворотний шлях CoA збігалися 1:1.',
      pl: 'Trasuj ruch zarządzania/RADIUS przełączników kampusowych do ISE bez źródłowego NAT (lub kończ przez RadSec/IPsec z unikalną tożsamością każdego NAD), aby źródłowe IP pakietu, `NAS-IP-Address` i ścieżka zwrotna CoA były zgodne 1:1.'
    },
    'nac-sim-ntp-drift': {
      uk: 'Забезпечте резервований автентифікований NTP (`ntp server`) на всіх вузлах ISE PAN/PSN, контролерах домену AD і комутаторах Catalyst, моніторячи зсув часу (`< 1s` попередження, `< 60s` критично) до спрацювання ліміту Kerberos `300s`.',
      pl: 'Wymuszaj redundantny uwierzytelniany NTP (`ntp server`) spójnie na ISE PAN/PSN, kontrolerach AD i przełącznikach Catalyst, monitorując dryft czasu (`< 1s` ostrzeżenie, `< 60s` alarm krytyczny) zanim próg Kerberos `300s` zerwie AD i TLS.'
    },
    'nac-sim-eap-cert-expired': {
      uk: 'Моніторте термін дії сертифікатів `EAP Authentication` на ISE за `90/60/30` днів до завершення, випускайте заміну з повним SAN і Server Auth EKU від стабільного ланцюжка Enterprise Root/Sub-CA та перевіряйте закріплення в Intune/Jamf/GPO перед заміною.',
      pl: 'Monitoruj certyfikaty `EAP Authentication` w ISE z wyprzedzeniem `90/60/30` dni przed wygaśnięciem, odnawiaj je z pełnym SAN i EKU Server Auth ze stabilnego łańcucha Enterprise Root/Sub-CA oraz weryfikuj reguły przypięcia w Intune/Jamf/GPO przed podmianą.'
    },
    'nac-sim-ad-join-broken': {
      uk: 'Дозвольте всі потрібні порти AD RPC/Kerberos/LDAP/Netlogon з кожного PSN, щоденно контролюйте статус безпечного каналу в ISE `AD Runtime Diagnostics` та захищайте компʼютерні обʼєкти PSN в AD від випадкового видалення.',
      pl: 'Przepuszczaj wymagane porty AD RPC/Kerberos/LDAP/Netlogon z każdego PSN, codziennie monitoruj stan bezpiecznego kanału w ISE `AD Runtime Diagnostics` i chroń konta komputerowe PSN w AD przed przypadkowym usunięciem.'
    },
    'nac-sim-peap-cred-guard': {
      uk: 'Виведіть із експлуатації PEAP-MSCHAPv2 на парках Windows 11 із Credential Guard на користь сертифікатних **EAP-TLS** або **TEAP (RFC 9930 / іст. RFC 7170)** із машинними та користувацькими сертифікатами через Intune SCEP/EST чи AD CS (не послаблюйте `LsaCfgFlags=0`).',
      pl: 'Wycofaj PEAP-MSCHAPv2 w flotach Windows 11 z Credential Guard na rzecz opartego na certyfikatach **EAP-TLS** lub **TEAP (RFC 9930 / hist. RFC 7170)** z certyfikatami maszyny i użytkownika dostarczanymi przez Intune SCEP/EST lub AD CS (nie osłabiaj `LsaCfgFlags=0`).'
    },
    'nac-sim-eaptls-san-eku': {
      uk: 'Стандартизуйте шаблони AD CS / Intune SCEP з явним EKU `Client Authentication (1.3.6.1.5.5.7.3.2)`, точним SAN `UPN`/`dNSName` відповідно до AD та зіставленням `Subject Alternative Name` у ISE Certificate Authentication Profile.',
      pl: 'Standaryzuj szablony AD CS / Intune SCEP z jawnym EKU `Client Authentication (1.3.6.1.5.5.7.3.2)`, dokładnym SAN `UPN`/`dNSName` zgodnym z AD oraz mapowaniem `Subject Alternative Name` w ISE Certificate Authentication Profile.'
    },
    'nac-sim-crl-ocsp-outage': {
      uk: 'Розгортайте відмовостійкі `http://` сервери CDP/OCSP за балансувальником навантаження з контролем горизонтів `NextUpdate`, вмикайте автоповтор завантаження CRL у ISE та перевіряйте резервні дзеркала CDP під час навчань PKI.',
      pl: 'Wdrażaj redundantne serwery `http://` CDP/OCSP za load balancerem z monitoringiem `NextUpdate`, włącz automatyczne ponawianie pobierania CRL w ISE oraz testuj zapasowe punkty CDP podczas ćwiczeń PKI.'
    },
    'nac-sim-policy-set-miss': {
      uk: 'Призначайте комутаторам Catalyst коректні групи мережевих пристроїв ISE (`Location` / `Device Type`) під час введення в експлуатацію, формулюйте детерміністичні умови входу в Policy Set і перевіряйте нові будівлі на пілотному порту.',
      pl: 'Przypisuj przełącznikom Catalyst spójne grupy Network Device Groups w ISE (`Location` / `Device Type`) podczas uruchamiania, utrzymuj deterministyczne warunki wejścia Policy Set i testuj pilotażowe porty w `Monitor Mode`.'
    },
    'nac-sim-rule-shadowing': {
      uk: 'Розташовуйте правила ISE Authorization Policy суворо від найвужчих (`Identity Group` / `Certificate` / `OT-PLC Profile`) до найширших (`MAB-Fallback`), ніколи не ставлячи загальні правила дозволу вище ізоляції OT.',
      pl: 'Układaj reguły ISE Authorization Policy ściśle od najbardziej szczegółowych (`Identity Group` / `Certificate` / `OT-PLC Profile`) do najszerszych (`MAB-Fallback`), nigdy nie umieszczając szerokich reguł zezwalających nad izolacją OT.'
    },
    'nac-sim-dacl-syntax-miss': {
      uk: 'Завжди перевіряйте кожен ISE Downloadable ACL через парсер `Check Syntax` у ISE GUI (тільки wildcard-маски та джерело `any`) на пілотному порту в Monitor Mode перед застосуванням до продукційних профілів.',
      pl: 'Weryfikuj każdy Downloadable ACL przez walidator `Check Syntax` w ISE GUI (wyłącznie maski wildcard i źródło `any`) na porcie pilotażowym w Monitor Mode przed przypięciem do profili produkcyjnych.'
    },
    'nac-sim-dyn-vlan-missing': {
      uk: 'Синхронізуйте локальні бази VLAN і списки `switchport trunk allowed vlan` через Ansible/Catalyst Center перед призначенням динамічних `Tunnel-Private-Group-ID` у профілях ISE Authorization.',
      pl: 'Synchronizuj lokalne bazy VLAN i listy `switchport trunk allowed vlan` przez Ansible/Catalyst Center przed przypisaniem dynamicznych `Tunnel-Private-Group-ID` w profilach ISE Authorization.'
    },
    'nac-sim-mab-no-probe': {
      uk: 'Додавайте `ip helper-address <ISE-PSN-IP>` на клієнтські SVI, вмикайте `device-sensor accounting` + `radius-server vsa send accounting` на комутаторах доступу і перевіряйте профайлінг ISE + CoA під час приймання IoT.',
      pl: 'Konfiguruj `ip helper-address <ISE-PSN-IP>` na interfejsach SVI klientów, włączaj `device-sensor accounting` + `radius-server vsa send accounting` na przełącznikach dostępowych i weryfikuj profilowanie ISE oraz CoA podczas wdrożeń IoT.'
    },
    'nac-sim-cwa-acl-loop': {
      uk: 'Починайте кожен CWA `Redirect ACL` із явних правил `deny` для DHCP (`67/68`), DNS (`53`) та VIP порталу ISE (`8443`/`8444`) — памʼятаючи, що `deny` означає НЕ перенаправляти — і лише потім `permit tcp any any eq www 443`.',
      pl: 'Rozpoczynaj każdy `Redirect ACL` dla CWA od jawnych reguł `deny` dla DHCP (`67/68`), DNS (`53`) oraz VIP portalu ISE (`8443`/`8444`) — pamiętając, że `deny` oznacza BRAK przekierowania — a dopiero potem `permit tcp any any eq www 443`.'
    },
    'nac-sim-coa-snat-fail': {
      uk: 'Зберігайте реальні IP-адреси NAD без SNAT крізь балансувальник RADIUS (DSR/nPath або inline-маршрутизація без SNAT) ТА перелічуйте кожну реальну IP-адресу вузлів ISE PSN у `aaa server radius dynamic-author` (`port 3799`).',
      pl: 'Zachowuj oryginalne źródłowe adresy IP urządzeń NAD bez SNAT na load balancerze RADIUS (DSR/nPath lub routing inline bez SNAT) ORAZ wymieniaj każdy rzeczywisty adres IP węzłów ISE PSN w `aaa server radius dynamic-author` (`port 3799`).'
    },
    'nac-sim-psn-closed-blackout': {
      uk: 'Ніколи не впроваджуйте IBNS 2.0 `access-session closed` без `event server-unreachable` (`Critical Auth` Data/Voice `service-template`) ТА `event server-alive reinitialize` у парі з швидким `dead-criteria` та `automate-tester`.',
      pl: 'Nigdy nie wdrażaj trybu IBNS 2.0 `access-session closed` bez `event server-unreachable` (`Critical Auth` `service-template` dla Data/Voice) ORAZ `event server-alive reinitialize` w parze z szybkim `dead-criteria` i `automate-tester`.'
    },
    'nac-sim-macsec-mka-mtu': {
      uk: 'Керуйте ключами MKA `key-chain` CKN/CAK між комутаторами через детерміністичні шаблони (парна довжина hex `key-id` і спільний шифр) та забезпечуйте MTU тракту >= `1532B` (`mtu 9100` на кампусних аплінках) під 32-байтний заголовок SecTAG+ICV.',
      pl: 'Zarządzaj kluczami MKA `key-chain` CKN/CAK między przełącznikami za pomocą deterministycznych szablonów (zgodna długość hex `key-id` i szyfr) oraz zapewnij MTU ścieżki >= `1532B` (`mtu 9100` na uplinkach kampusowych) dla 32-bajtowego narzutu SecTAG+ICV.'
    },
    'nac-sim-host-macsec-hub': {
      uk: 'Забезпечуйте пряме кабельне зʼєднання `1:1` порт-пристрій для клієнтського `802.1AE` MACsec (`must-secure`), контролюйте несанкціоновані міні-світчі через CDP/LLDP/лічильники MAC і використовуйте керовані MACsec-комутатори за браку розеток.',
      pl: 'Wymuszaj bezpośrednie okablowanie `1:1` port-host dla klienckiego `802.1AE` MACsec (`must-secure`), audytuj nieautoryzowane mini-switche przez CDP/LLDP/liczniki MAC i wdrażaj zarządzane przełączniki MACsec tam, gdzie brakuje gniazd.'
    },
    'nac-sim-cts-cmd-strip': {
      uk: 'Вмикайте `cts manual -> propagate sgt` симетрично на кожному кампусному транку й міжкомутаторному лінку на шляху TrustSec (замінюючи старі не-CTS ланки або доповнюючи їх SXP, щоб заголовок CMD `0x8909` не зрізався).',
      pl: 'Konfiguruj `cts manual -> propagate sgt` symetrycznie na każdym trunku kampusowym i łączu między przełącznikami w ścieżce TrustSec (nie pozostawiając urządzeń nieobsługujących CTS w torze inline bez SXP, aby nagłówek CMD `0x8909` nie ginął).'
    },
    'nac-sim-sxp-speaker-fail': {
      uk: 'Узгоджуйте однакову версію `SXP` (`v4`), спільний `SXP password`, стабільну `source-ip` і дозволи на фаєрволі `TCP/64999` (без вирізання TCP Option 19 MD5) між ISE PSN та слухачами ядра/фаєрвола, перевіряючи статус `On` у `show cts sxp connections`.',
      pl: 'Standaryzuj zgodną wersję `SXP` (`v4`), wspólne `SXP password`, deterministyczne `source-ip` oraz reguły firewalla `TCP/64999` (bez usuwania opcji TCP MD5) między ISE PSN i słuchaczami rdzenia/NGFW, potwierdzając stan `On` w `show cts sxp connections`.'
    },
    'nac-sim-sgacl-tcam-full': {
      uk: 'Перевіряйте ліміти апаратного `RBACL`/`Security ACL` TCAM на моделях UADP 2.0 Mini (`C9200L`) перед розгортанням великої матриці TrustSec та обмежуйте завантаження SGT/SGACL тільки локально активними тегами.',
      pl: 'Audytuj limity sprzętowego `RBACL`/`Security ACL` TCAM na platformach UADP 2.0 Mini (`C9200L`) przed wdrożeniem rozbudowanej matrycy TrustSec i ograniczaj pobieranie polityk SGT/SGACL wyłącznie do lokalnie aktywnych tagów.'
    },
    'nac-sim-radsec-tls-fail': {
      uk: 'Реєструйте комутатори Catalyst у тому ж корпоративному PKI CA, якому довіряє ISE RadSec (`TCP/2083`), перевіряйте наявність обох EKU `Server Auth` + `Client Auth` і точного SAN та валідуйте стан RadSec перед відключенням UDP `1812/1813`.',
      pl: 'Rejestruj przełączniki Catalyst w tym samym firmowym PKI CA, któremu ufa ISE RadSec (`TCP/2083`), weryfikuj oba EKU `Server Auth` + `Client Auth` oraz zgodność SAN i potwierdź stan RadSec przed wycofaniem UDP `1812/1813`.'
    },
    'nac-sim-phone-multi-domain': {
      uk: 'Стандартизуйте `authentication host-mode multi-domain` разом із `switchport voice vlan` і `switchport access vlan` на всіх портах із IP-телефоном і ПК, залишаючи `single-host` лише для одиночних портів.',
      pl: 'Standaryzuj `authentication host-mode multi-domain` wraz z `switchport voice vlan` i `switchport access vlan` na każdym porcie z telefonem IP i PC, rezerwując `single-host` wyłącznie dla odizolowanych gniazd pojedynczego urządzenia.'
    },
    'nac-sim-silent-ot-plc': {
      uk: 'Налаштовуйте пріоритет `mab` перед `dot1x` (або короткі таймери `tx-period 5` / `max-req 1`), `control-direction in` для опитування тихих ПЛК/BMS без відкриття неавторизованого входу та подовжений `inactivity-timer`.',
      pl: 'Konfiguruj priorytet `mab` przed `dot1x` (lub szybkie timery `tx-period 5` / `max-req 1`), `control-direction in` umożliwiające bezpieczne wybudzenie cichych PLC/BMS przez odpytanie serwera oraz właściwy `inactivity-timer`.'
    },
    'nac-sim-random-mac-laa': {
      uk: 'Автентифікуйте керовані пристрої через `802.1X` EAP-TLS (відвʼязавши довіру від MAC), вмикайте правила виявлення `Randomized MAC` (`LAA`-біт) у ISE та скеровуйте некеровані LAA-пристрої на Guest/BYOD замість забруднення статичного MAB.',
      pl: 'Uwierzytelniaj zarządzane urządzenia przez `802.1X` EAP-TLS (uniezależniając tożsamość od MAC), włącz reguły wykrywania `Randomized MAC` (bit `LAA`) w ISE oraz kieruj niezarządzane urządzenia LAA do Guest/BYOD z agresywnym czyszczeniem bazy.'
    },
    'nac-sim-pan-sync-stale': {
      uk: 'Безперервно моніторте стан реплікації ISE Deployment (`TCP 12001`/`1521`/`8905`) і заповнення диска `/opt` на всіх PSN та виконуйте точковий `Manual Sync` із Primary PAN щоразу при відставанні віддаленого вузла.',
      pl: 'Monitoruj ciągle status replikacji ISE Deployment (`TCP 12001`/`1521`/`8905`) i zajętość partycji `/opt` na wszystkich PSN oraz wykonuj punktowy `Manual Sync` z Primary PAN zawsze, gdy zdalny węzeł straci synchronizację.'
    },
    'nac-sim-byod-hsts-portal': {
      uk: 'Публікуйте портали ISE BYOD/Guest (`TCP/8443`) із публічно довіреним TLS-сертифікатом під FQDN порталу, використовуйте `RFC 8910` DHCP Option `114` / HTTP-виявлення й уникайте перехоплення доменів із HSTS.',
      pl: 'Udostępniaj portale ISE BYOD/Guest (`TCP/8443`) z publicznie zaufanym certyfikatem TLS zgodnym z FQDN portalu, korzystaj z `RFC 8910` DHCP Option `114` / detekcji HTTP i unikaj przechwytywania domen chronionych przez HSTS.'
    },
    'nac-sim-posture-coa-bounce': {
      uk: 'Застосовуйте **CoA Reauthenticate** (а не `Port Bounce`) для переходів політики після перевірки Posture на багатодоменних VoIP/VDI портах, щоб оновлення dACL/SGT відбувалось без обриву активних дзвінків чи перезапуску NIC.',
      pl: 'Stosuj **CoA Reauthenticate** (zamiast `Port Bounce`) dla przejść autoryzacji po Posture na wielodomenowych portach VoIP lub VDI, aby aktualizacja dACL/SGT przebiegała bez zrywania aktywnych połączeń głosowych i resetu karty sieciowej.'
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

  // 96. nac-sim-aaa-missing
  reg(
    'nac-sim-aaa-missing',
    {
      title: 'Catalyst 9300 802.1X застрягає на Authc/Authz Fail через відсутність глобальних `dot1x system-auth-control` і `aaa authorization network`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4',
      stage1: {
        ticketSummary:
          'Новий комутатор `C9300-BLDG4-SW01` вночі ввели в експлуатацію з налаштованими портами IBNS 2.0 `access-session`. Вранці жоден ноутбук на `Gi1/0/1–48` не може пройти 802.1X (обмін EAPoL взагалі не стартує), а тестові принтери MAB отримують `Access-Accept` від ISE, але все одно блокуються (`Authz Failed`).',
        reportedTopology:
          'Ноутбуки Windows 11 + принтери -> `C9300-BLDG4-SW01` (`10.20.4.21`) -> ядро `C9500` -> `ISE-PSN-01` (`10.50.10.11`).',
        initialConstraints:
          'Не переводьте порти доступу у відкритий `switchport access vlan` без AAA-автентифікації. Збережіть шаблони IBNS 2.0 `service-policy type control subscriber` на інтерфейсах.'
      },
      stage2Probes: {
        'nac96-probe-dot1x-aaa': {
          label: 'Перевірити глобальні `dot1x system-auth-control`, `aaa authorization network` та стан сесії на порту',
          analysis:
            'Високосигнальний доказ: у базовому шаблоні комутатора пропущені два обовʼязкові глобальні рядки: `dot1x system-auth-control` перебуває в стані `Disabled` (мовчки блокуючи обробку EAPoL на всіх портах), а `aaa authorization network default group ISE-RAD-GRP` відсутній (через що навіть успішний `Access-Accept` для MAB не проходить локальну мережеву авторизацію IOS-XE).'
        },
        'nac96-probe-ise-livelogs': {
          label: 'Звірити Cisco ISE RADIUS Live Logs для комутатора `10.20.4.21`',
          analysis:
            'Підтвердження: ISE не отримує жодного 802.1X запиту (через вимкнений `Sysauthcontrol`), але успішно видає `Access-Accept` для MAB-принтерів — транспорт RADIUS та секрети справні, проблема локальна в глобальних налаштуваннях AAA/802.1X комутатора.'
        },
        'nac96-probe-wired-autoconfig': {
          label: 'Перевірити службу Windows 11 `dot3svc` Wired AutoConfig на одному ноутбуці',
          analysis:
            'Марна проба (+7 хв MTTR): одночасна відмова всіх 48 портів нового комутатора вказує на глобальну конфігурацію комутатора, а не на окремий клієнтський ПК.'
        },
        'nac96-probe-shut-noshut': {
          label: 'Перезапустити порт `Gi1/0/12` командами `shutdown` / `no shutdown`',
          analysis:
            'Марна проба (+6 хв MTTR): повторний запуск сесії IBNS 2.0 наново впирається у відсутній список `aaa authorization network default`.'
        }
      },
      stage3Hypotheses: {
        'nac96-hyp-1': {
          label: 'На `C9300-BLDG4-SW01` відсутні глобальні команди `dot1x system-auth-control` та `aaa authorization network default group ISE-RAD-GRP`, що зупиняє всі EAPoL 802.1X сесії та провалює локальну авторизацію MAB після `Access-Accept`.',
          feedback: 'Підтверджено доказами Етапу 2: `show dot1x all` показує `Sysauthcontrol Disabled`, у `show run` немає обох глобальних рядків, а в ISE MAB має статус `Passed`.'
        },
        'nac96-hyp-2': {
          label: 'Невідповідність спільного секрету RADIUS між `C9300-BLDG4-SW01` та `ISE-PSN-01`.',
          feedback: 'Спростовано: ISE Live Logs фіксують успішну обробку MAB `Access-Accept` від `10.20.4.21`.'
        },
        'nac96-hyp-3': {
          label: 'Групова політика Windows 11 вимкнула службу `dot3svc` та пошкодила сертифікати.',
          feedback: 'Спростовано: `dot3svc` запущена (`Running`), просто комутатор ігнорує кадри EAPOL через вимкнений глобальний `Sysauthcontrol`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac96-act-safe': {
            label: 'Додати глобальні `dot1x system-auth-control`, `aaa authorization network default group ISE-RAD-GRP` та `aaa accounting dot1x default start-stop group ISE-RAD-GRP` на `C9300-BLDG4-SW01`, після чого виконати `clear authentication sessions` для чистої повторної автентифікації.',
            feedback: 'Правильне детерміністичне рішення: активує глобальну обробку EAPoL 802.1X і звʼязує мережеву авторизацію IOS-XE з групою серверів ISE без обходу NAC.'
          },
          'nac96-act-open-vlan': {
            label: 'Прибрати `service-policy type control subscriber` IBNS 2.0 з портів `Gi1/0/1-48` назавжди.',
            feedback: 'Порушує обмеження: вимикає будь-який контроль доступу 802.1X/MAB у всій будівлі.'
          },
          'nac96-act-local-authz': {
            label: 'Налаштувати `aaa authorization network default local` замість `group ISE-RAD-GRP`.',
            feedback: 'Ламає авторизацію ISE: метод `local` ігнорує атрибути RADIUS `Access-Accept` (dACL, динамічні VLAN, SGT), надіслані ISE.'
          }
        },
        preconditions: [
          'Переконайтеся, що `aaa group server radius ISE-RAD-GRP` уже містить досяжні вузли `ISE-PSN-01`/`02` із правильними секретами.',
          'Збережіть резервну копію конфігурації (`archive config`) і тримайте відкритою активну сесію консолі/OOB під час редагування глобальних списків AAA.'
        ],
        riskWarning: 'Не змінюйте наосліп списки `aaa authentication login` чи `aaa authorization exec` під час налаштування `aaa authorization network` — завжди залишайте перевірену активну консоль.'
      }
    },
    {
      title: 'Catalyst 9300 802.1X utknął w Authc/Authz Fail przez brak globalnych `dot1x system-auth-control` i `aaa authorization network`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / ISE 3.4',
      stage1: {
        ticketSummary:
          'Nowy przełącznik dostępowy `C9300-BLDG4-SW01` uruchomiono w nocy z portami IBNS 2.0 `access-session`. Rano żaden laptop na `Gi1/0/1–48` nie może przejść 802.1X (wymiana EAPoL w ogóle nie startuje), natomiast drukarki MAB otrzymują `Access-Accept` z ISE, lecz nadal są blokowane (`Authz Failed`).',
        reportedTopology:
          'Laptopy Windows 11 + drukarki -> `C9300-BLDG4-SW01` (`10.20.4.21`) -> rdzeń `C9500` -> `ISE-PSN-01` (`10.50.10.11`).',
        initialConstraints:
          'Nie przełączaj portów na otwarty `switchport access vlan` bez uwierzytelniania AAA. Zachowaj szablony IBNS 2.0 `service-policy type control subscriber` na interfejsach.'
      },
      stage2Probes: {
        'nac96-probe-dot1x-aaa': {
          label: 'Sprawdź globalne `dot1x system-auth-control`, `aaa authorization network` oraz stan sesji na porcie',
          analysis:
            'Kluczowy dowód: w szablonie dnia zero pominięto dwie wymagane dyrektywy globalne: `dot1x system-auth-control` ma status `Disabled` (co po cichu blokuje obsługę EAPoL na każdym porcie) ORAZ brakuje `aaa authorization network default group ISE-RAD-GRP` (co powoduje lokalne odrzucenie atrybutów `Access-Accept` dla MAB).'
        },
        'nac96-probe-ise-livelogs': {
          label: 'Zweryfikuj logi Cisco ISE RADIUS Live Logs dla przełącznika `10.20.4.21`',
          analysis:
            'Potwierdzenie: ISE nie dostaje żadnych ramek 802.1X (bo `Sysauthcontrol` jest `Disabled`), jednocześnie poprawnie zwracając `Access-Accept` dla MAB — transport RADIUS działa, a usterka leży w globalnej konfiguracji AAA/802.1X.'
        },
        'nac96-probe-wired-autoconfig': {
          label: 'Sprawdź usługę Windows 11 `dot3svc` Wired AutoConfig na jednym laptopie',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): równoczesna awaria 48 portów na nowym przełączniku wskazuje na konfigurację globalną przełącznika, a nie usługę pojedynczego laptopa.'
        },
        'nac96-probe-shut-noshut': {
          label: 'Zrestartuj port `Gi1/0/12` komendami `shutdown` / `no shutdown`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ponowne uruchomienie sesji IBNS 2.0 powtarza ten sam błąd z powodu braku `aaa authorization network default`.'
        }
      },
      stage3Hypotheses: {
        'nac96-hyp-1': {
          label: 'Na `C9300-BLDG4-SW01` brakuje globalnych poleceń `dot1x system-auth-control` oraz `aaa authorization network default group ISE-RAD-GRP`, co wstrzymuje wszystkie sesje EAPoL 802.1X i psuje autoryzację MAB po otrzymaniu `Access-Accept`.',
          feedback: 'Potwierdzone dowodami z Etapu 2: `show dot1x all` pokazuje `Sysauthcontrol Disabled`, brak obu wpisów w `show run`, a logi ISE pokazują `Passed` dla MAB.'
        },
        'nac96-hyp-2': {
          label: 'Niezgodny klucz wspólny RADIUS między `C9300-BLDG4-SW01` i `ISE-PSN-01`.',
          feedback: 'Obalone: ISE Live Logs wyraźnie rejestrują poprawne `Access-Accept` dla MAB z `10.20.4.21`.'
        },
        'nac96-hyp-3': {
          label: 'GPO Windows 11 wyłączyło `dot3svc` i uszkodziło certyfikaty maszyn.',
          feedback: 'Obalone: `dot3svc` ma stan `Running`, lecz przełącznik po cichu porzuca ramki EAPOL przez wyłączony `Sysauthcontrol`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac96-act-safe': {
            label: 'Skonfiguruj globalnie `dot1x system-auth-control`, `aaa authorization network default group ISE-RAD-GRP` oraz `aaa accounting dot1x default start-stop group ISE-RAD-GRP` na `C9300-BLDG4-SW01`, a następnie wykonaj `clear authentication sessions`.',
            feedback: 'Poprawne rozwiązanie: uruchamia globalną obsługę EAPoL 802.1X i wiąże autoryzację sieciową IOS-XE z grupą serwerów ISE bez wyłączania NAC.'
          },
          'nac96-act-open-vlan': {
            label: 'Usuń na stałe `service-policy type control subscriber` IBNS 2.0 z portów `Gi1/0/1-48`.',
            feedback: 'Narusza ograniczenie: wyłącza kontrolę dostępu 802.1X/MAB w całym budynku.'
          },
          'nac96-act-local-authz': {
            label: 'Ustaw `aaa authorization network default local` zamiast `group ISE-RAD-GRP`.',
            feedback: 'Psuje autoryzację ISE: metoda `local` ignoruje atrybuty `Access-Accept` (dACL, dynamiczne VLAN, SGT) zwracane przez ISE.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `aaa group server radius ISE-RAD-GRP` wskazuje osiągalne węzły `ISE-PSN-01`/`02` ze zgodnymi kluczami.',
          'Wykonaj kopię zapasową (`archive config`) przed zmianą globalnego AAA i zachowaj aktywną sesję konsolową/OOB na czas zmian.'
        ],
        riskWarning: 'Nie modyfikuj na ślepo list `aaa authentication login` ani `aaa authorization exec` podczas edycji `aaa authorization network` — zawsze zachowuj aktywną sesję konsoli.'
      }
    }
  );

  // 97. nac-sim-shared-secret
  reg(
    'nac-sim-shared-secret',
    {
      title: 'Розбіжність спільного секрету RADIUS між Catalyst 9300 NAD та Cisco ISE PSN',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco IOS-XE 17.12 RADIUS / ISE 3.4',
      stage1: {
        ticketSummary:
          'Одразу після ротації облікових ключів на `C9300-FL2-SW03` (`10.20.2.13`) жоден дротовий клієнт 802.1X чи MAB не може підключитися. Комутатор позначає обидва сервери `ISE-PSN-01` і `ISE-PSN-02` як `DEAD` за 15 секунд після старту.',
        reportedTopology:
          'Дротові клієнти -> `C9300-FL2-SW03` (`Loopback0 10.20.2.13`) -> `ISE-PSN-01` (`10.50.10.11`) та `ISE-PSN-02` (`10.50.10.12`).',
        initialConstraints:
          'Не переводити порти на неавтентифікований доступ і не видаляти `ISE-PSN-01`/`02` зі спільної групи пристроїв, якою користуються ще 40 справних комутаторів.'
      },
      stage2Probes: {
        'nac97-probe-ise-logs': {
          label: 'Перевірити Cisco ISE Live Logs і причини скидання `RADIUS Dropped Packets` для `10.20.2.13`',
          analysis:
            'Високосигнальний доказ: події ISE `11011` / `5405` прямо вказують, що HMAC-MD5 `Message-Authenticator` (`Attr 80`) у пакетах `Access-Request` від `10.20.2.13` не пройшов перевірку спільним секретом NAD у ISE.'
        },
        'nac97-probe-switch-stats': {
          label: 'Перевірити `show radius statistics`, `show aaa servers` та `test aaa` на `C9300-FL2-SW03`',
          analysis:
            'Високосигнальний доказ: пояснює перехід PSN у стан `DEAD` — за RFC 3579 ISE мовчки відкидає пакети з невірним `Message-Authenticator` замість надсилання `Access-Reject`, через що комутатор ловить таймаути і вмикає `dead-criteria`.'
        },
        'nac97-probe-icmp-ping': {
          label: 'Перевірити доступність `ISE-PSN-01` (`10.50.10.11`) командою `ping` із `Loopback0`',
          analysis:
            'Марна проба (+6 хв MTTR): L3-звʼязність із `Loopback0` справна; пакети губляться всередині перевірки секрету RADIUS (`UDP 1812`) на ISE.'
        },
        'nac97-probe-eap-tls-cert': {
          label: 'Перевірити ланцюжок клієнтського сертифіката EAP-TLS у Windows `certlm.msc`',
          analysis:
            'Марна проба (+8 хв MTTR): не працюють навіть MAB-принтери без EAP, адже ISE відкидає зовнішній RADIUS `Access-Request` ще до старту EAP.'
        }
      },
      stage3Hypotheses: {
        'nac97-hyp-1': {
          label: 'Спільний секрет RADIUS на `C9300-FL2-SW03` (`radius server` і `dynamic-author`) не збігається із секретом обʼєкта NAD `10.20.2.13` в ISE, тому ISE відкидає запити (`11011`), а комутатор ізолює обидва PSN як `DEAD`.',
          feedback: 'Підтверджено доказами Етапу 2: ISE логує `11011 invalid Message-Authenticator` / `5405 invalid shared secret` виключно для `10.20.2.13`.'
        },
        'nac97-hyp-2': {
          label: 'Кампусний фаєрвол між 2-м поверхом і ЦОД блокує `UDP 1812` від `10.20.2.13`.',
          feedback: 'Спростовано: пакети `UDP 1812` фактично доходять до `ISE-PSN-01` і викликають помилки `11011` / `5405`.'
        },
        'nac97-hyp-3': {
          label: 'Служби RADIUS на обох вузлах `ISE-PSN-01` і `ISE-PSN-02` впали одночасно.',
          feedback: 'Спростовано: сусідні комутатори (`10.20.2.11`, `10.20.2.12`) безперебійно автентифікуються через ті самі PSN.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac97-act-safe': {
            label: 'Синхронізувати новий секрет RADIUS зі сховища ідентично в ISE (`Network Devices > C9300-FL2-SW03`) ТА на `C9300-FL2-SW03` (`radius server` + `aaa server radius dynamic-author`), уникаючи спецсимволів CLI (`?`/` `), і підтвердити через `test aaa`.',
            feedback: 'Правильне детерміністичне рішення: миттєво вирівнює обчислення HMAC-MD5 `Message-Authenticator` як для автентифікації (`1812`), так і для CoA (`3799`/`1700`).'
          },
          'nac97-act-disable-msg-auth': {
            label: 'Вимкнути глобальну перевірку `Message-Authenticator` у налаштуваннях RADIUS ISE.',
            feedback: 'Небезпечно й неефективно: порушує захист RFC 3579 / BlastRADIUS і все одно провалить розшифровку атрибутів `User-Password` / `MPPE` за чужого секрету.'
          },
          'nac97-act-wildcard-nad': {
            label: 'Створити загальний обʼєкт NAD `0.0.0.0/0` у ISE з порожнім резервним секретом.',
            feedback: 'Грубе порушення безпеки: заборонено в продуктиві, до того ж точніший запис `10.20.2.13` усе одно має пріоритет.'
          }
        },
        preconditions: [
          'Візьміть точний цільовий секрет зі сховища й перевірте його на заборонені символи парсера IOS-XE CLI (пробіли чи неекранований `?`).',
          'Обовʼязково оновіть секрет і в `radius server <name>` `key`, і в `aaa server radius dynamic-author -> client ... server-key`, щоб потім не зламався CoA.'
        ],
        riskWarning: 'Символ `?` у IOS-XE CLI без екранування `Ctrl+V` викликає контекстну довідку і псує пароль; розсинхронізація `key` vs `dynamic-author` залишає автентифікацію робочою, але мовчки ламає CoA.'
      }
    },
    {
      title: 'Niezgodność wspólnego klucza RADIUS między Catalyst 9300 NAD a Cisco ISE PSN',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco IOS-XE 17.12 RADIUS / ISE 3.4',
      stage1: {
        ticketSummary:
          'Bezpośrednio po rotacji klucza na `C9300-FL2-SW03` (`10.20.2.13`) żaden przewodowy klient 802.1X ani MAB nie uzyskuje dostępu do sieci. Przełącznik oznacza oba serwery `ISE-PSN-01` i `ISE-PSN-02` jako `DEAD` w ciągu 15 sekund.',
        reportedTopology:
          'Klienci przewodowi -> `C9300-FL2-SW03` (`Loopback0 10.20.2.13`) -> `ISE-PSN-01` (`10.50.10.11`) i `ISE-PSN-02` (`10.50.10.12`).',
        initialConstraints:
          'Nie wyłączaj uwierzytelniania na portach i nie usuwaj `ISE-PSN-01`/`02` z grupy używanej przez 40 innych sprawnych przełączników.'
      },
      stage2Probes: {
        'nac97-probe-ise-logs': {
          label: 'Sprawdź Cisco ISE Live Logs i powody odrzuceń `RADIUS Dropped Packets` dla `10.20.2.13`',
          analysis:
            'Kluczowy dowód: kody ISE `11011` / `5405` wskazują wprost, że weryfikacja HMAC-MD5 `Message-Authenticator` (`Attr 80`) w pakietach `Access-Request` z `10.20.2.13` nie powiodła się względem klucza NAD w ISE.'
        },
        'nac97-probe-switch-stats': {
          label: 'Sprawdź `show radius statistics`, `show aaa servers` oraz `test aaa` na `C9300-FL2-SW03`',
          analysis:
            'Kluczowy dowód: wyjaśnia oznaczenie obu PSN jako `DEAD` — zgodnie z RFC 3579 ISE po cichu odrzuca pakiety z błędnym `Message-Authenticator` zamiast wysyłać `Access-Reject`, wywołując limity czasu na przełączniku.'
        },
        'nac97-probe-icmp-ping': {
          label: 'Sprawdź osiągalność `ISE-PSN-01` (`10.50.10.11`) poleceniem `ping` z `Loopback0`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): łączność L3 z `Loopback0` działa poprawnie; ciche odrzucenia następują podczas weryfikacji sekretu RADIUS (`UDP 1812`) w ISE.'
        },
        'nac97-probe-eap-tls-cert': {
          label: 'Zweryfikuj łańcuch certyfikatu klienckiego EAP-TLS w `certlm.msc` Windows',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): zawodzą nawet drukarki MAB bez EAP, ponieważ ISE odrzuca zewnętrzny pakiet RADIUS `Access-Request` przed analizą EAP.'
        }
      },
      stage3Hypotheses: {
        'nac97-hyp-1': {
          label: 'Klucz wspólny RADIUS na `C9300-FL2-SW03` (`radius server` i `dynamic-author`) nie zgadza się z wpisem Network Device `10.20.2.13` w ISE, przez co ISE odrzuca żądania (`11011`), a przełącznik oznacza oba PSN jako `DEAD`.',
          feedback: 'Potwierdzone dowodami z Etapu 2: ISE loguje `11011 invalid Message-Authenticator` / `5405 invalid shared secret` wyłącznie dla `10.20.2.13`.'
        },
        'nac97-hyp-2': {
          label: 'Firewall kampusowy między piętrem 2 a DC blokuje ruch `UDP 1812` z `10.20.2.13`.',
          feedback: 'Obalone: pakiety `UDP 1812` fizycznie dotarły do `ISE-PSN-01` i wywołały logi `11011` / `5405`.'
        },
        'nac97-hyp-3': {
          label: 'Usługi RADIUS na obu węzłach `ISE-PSN-01` i `ISE-PSN-02` uległy awarii jednocześnie.',
          feedback: 'Obalone: sąsiednie przełączniki (`10.20.2.11`, `10.20.2.12`) bez zakłóceń uwierzytelniają klientów na tych samych PSN.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac97-act-safe': {
            label: 'Zsynchronizuj zrotowany klucz RADIUS z sejfu identycznie w ISE (`Network Devices > C9300-FL2-SW03`) ORAZ na `C9300-FL2-SW03` (`radius server` + `aaa server radius dynamic-author`), unikając znaków problematycznych w CLI (`?`/` `), i zweryfikuj przez `test aaa`.',
            feedback: 'Poprawne rozwiązanie: natychmiast przywraca zgodność HMAC-MD5 `Message-Authenticator` w kanałach auth (`1812`) oraz CoA (`3799`/`1700`).'
          },
          'nac97-act-disable-msg-auth': {
            label: 'Wyłącz globalnie sprawdzanie `Message-Authenticator` w ustawieniach RADIUS ISE.',
            feedback: 'Niebezpieczne i nieskuteczne: narusza ochronę RFC 3579 / BlastRADIUS i nadal nie pozwala odszyfrować atrybutów `User-Password` / `MPPE` przy niezgodnym kluczu.'
          },
          'nac97-act-wildcard-nad': {
            label: 'Dodaj w ISE obiekt NAD `0.0.0.0/0` z pustym kluczem zapasowym.',
            feedback: 'Krytyczna luka bezpieczeństwa: nigdy nie stosuj wpisów `0.0.0.0/0` w produkcji, a bardziej szczegółowy wpis `10.20.2.13` i tak ma pierwszeństwo.'
          }
        },
        preconditions: [
          'Pobierz docelowy klucz z sejfu i sprawdź, czy nie zawiera znaków zakłócających parser IOS-XE CLI (spacje wiodące/końcowe lub niepoprzedzony `Ctrl+V` znak `?`).',
          'Pamiętaj o zaktualizowaniu klucza ZARÓWNO pod `radius server <name>` `key`, jak i pod `aaa server radius dynamic-author -> client ... server-key`, aby nie zepsuć CoA.'
        ],
        riskWarning: 'Wpisanie `?` w IOS-XE CLI bez eskejpowania `Ctrl+V` wywołuje pomoc kontekstową i ucina hasło; rozbieżność między `key` a `dynamic-author` pozostawia logowanie sprawne, ale cicho psuje CoA.'
      }
    }
  );

  // 98. nac-sim-src-intf-vrf
  reg(
    'nac-sim-src-intf-vrf',
    {
      title: 'Невідповідність `ip radius source-interface` та `Mgmt-vrf` блокує доступ Catalyst до ISE',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 VRF / RADIUS',
      stage1: {
        ticketSummary:
          'Віддалений комутатор `C9300-BR7-SW01` успішно пінгує `ISE-PSN-01` (`10.50.10.11`) з `VRF Mgmt-vrf` (`Gi0/0`), проте всі сесії 802.1X/MAB провалюються, а `ISE-PSN-01` миттєво переходить у стан `DEAD`.',
        reportedTopology:
          'OOB `Gi0/0` комутатора (`10.77.0.15/24` у `vrf forwarding Mgmt-vrf`) -> OOB WAN шлюз `10.77.0.1` -> `ISE-PSN-01` (`10.50.10.11`); користувацькі SVI філії в глобальній таблиці маршруту до `10.50.10.11` не мають.',
        initialConstraints:
          'Тримайте RADIUS-трафік усередині `Mgmt-vrf`; не допускайте витоку маршруту `10.50.10.0/24` у глобальну таблицю неавтентифікованих користувачів філії.'
      },
      stage2Probes: {
        'nac98-probe-aaa-vrf': {
          label: 'Перевірити `aaa group server radius`, `ip radius source-interface` та таблиці маршрутизації VRF',
          analysis:
            'Високосигнальний доказ: `aaa group server radius ISE-RAD-GRP` працює в **глобальній** таблиці маршрутизації й бере глобальний `ip radius source-interface Loopback0`, де підмережа `10.50.10.11` недосяжна, тоді як робочий маршрут є лише в `vrf Mgmt-vrf` через `GigabitEthernet0/0` (`10.77.0.15`).'
        },
        'nac98-probe-debug-radius': {
          label: 'Запустити `test aaa` та звірити ISE Live Logs для `10.77.0.15`',
          analysis:
            'Підтвердження: жоден RADIUS-пакет взагалі не залишає комутатор — глобальний пошук маршруту до `10.50.10.11` завершується невдачею локально.'
        },
        'nac98-probe-port-policy': {
          label: 'Перевірити `policy-map type control subscriber` на порту `Gi1/0/5`',
          analysis:
            'Марна проба (+6 хв MTTR): політика IBNS 2.0 коректно передає запит у `ISE-RAD-GRP`, який зривається через хибний VRF.'
        },
        'nac98-probe-ise-cert': {
          label: 'Перевірити термін дії EAP-сертифіката на `ISE-PSN-01`',
          analysis:
            'Марна проба (+7 хв MTTR): пакети `UDP 1812` навіть не доходять до `ISE-PSN-01` через помилку локальної маршрутизації VRF.'
        }
      },
      stage3Hypotheses: {
        'nac98-hyp-1': {
          label: 'У `aaa group server radius ISE-RAD-GRP` бракує `ip vrf forwarding Mgmt-vrf` та `ip radius source-interface GigabitEthernet0/0` (використовується глобальний `Loopback0`), тому RADIUS-пакети падають при пошуку маршруту замість виходу через `Mgmt-vrf`.',
          feedback: 'Підтверджено доказами Етапу 2: `10.50.10.11` є лише в `vrf Mgmt-vrf`, а `ISE-RAD-GRP` привʼязаний до global.'
        },
        'nac98-hyp-2': {
          label: 'Для `C9300-BR7-SW01` у ISE заданий неправильний спільний секрет.',
          feedback: 'Спростовано: ISE не отримав жодного пакета від комутатора через локальну відмову маршрутизації.'
        },
        'nac98-hyp-3': {
          label: 'Провайдер WAN блокує `UDP 1812` усередині `Mgmt-vrf`.',
          feedback: 'Спростовано: комутатор навіть не відправляв пакети в `Mgmt-vrf`, адже група `ISE-RAD-GRP` працювала в глобальному VRF.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac98-act-safe': {
            label: 'Додати `ip vrf forwarding Mgmt-vrf` та `ip radius source-interface GigabitEthernet0/0` всередину `aaa group server radius ISE-RAD-GRP` (плюс `vrf Mgmt-vrf` у `dynamic-author`), і зареєструвати `10.77.0.15` (`Gi0/0`) як NAD IP у ISE.',
            feedback: 'Правильне детерміністичне рішення: ізолює RADIUS-трафік `ISE-RAD-GRP` всередині `Mgmt-vrf` із фіксованим джерелом `Gi0/0` без торкання глобальної таблиці користувачів.'
          },
          'nac98-act-leak-global': {
            label: 'Анонсувати `10.50.10.0/24` у глобальну неавтентифіковану таблицю VRF філії.',
            feedback: 'Порушує обмеження: відкриває OOB-підмережу керування ISE для граничних портів доступу.'
          },
          'nac98-act-remove-src': {
            label: 'Видалити `ip radius source-interface Loopback0` без додавання `ip vrf forwarding Mgmt-vrf`.',
            feedback: 'Неефективно: `ISE-RAD-GRP` все одно шукатиме `10.50.10.11` у глобальній таблиці маршрутизації.'
          }
        },
        preconditions: [
          'Перевірте, що `10.77.0.15` (`Gi0/0`) внесено як IP-адресу NAD у Cisco ISE `Network Devices`.',
          'Переконайтеся, що статичний маршрут `ip route vrf Mgmt-vrf 10.50.10.0 255.255.255.0 10.77.0.1` стабільний, а лінк `Gi0/0` піднятий.'
        ],
        riskWarning: 'Інтерфейс `Mgmt-vrf` (`Gi0/0`) на одиночному комутаторі не має LACP-резервування; у стеку перевіряйте активний член або віддавайте перевагу резервованому in-band `MGMT` VRF через аплінки.'
      }
    },
    {
      title: 'Niezgodność `ip radius source-interface` i `Mgmt-vrf` blokuje łączność Catalyst z ISE',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 VRF / RADIUS',
      stage1: {
        ticketSummary:
          'Zdalny przełącznik `C9300-BR7-SW01` osiąga `ISE-PSN-01` (`10.50.10.11`) testem `ping` z `VRF Mgmt-vrf` (`Gi0/0`), lecz wszystkie sesje 802.1X/MAB zawodzą, a `ISE-PSN-01` natychmiast przyjmuje stan `DEAD`.',
        reportedTopology:
          'OOB `Gi0/0` przełącznika (`10.77.0.15/24` w `vrf forwarding Mgmt-vrf`) -> brama OOB WAN `10.77.0.1` -> `ISE-PSN-01` (`10.50.10.11`); interfejsy SVI użytkowników w tabeli globalnej nie mają trasy do `10.50.10.11`.',
        initialConstraints:
          'Utrzymuj ruch RADIUS wyłącznie wewnątrz `Mgmt-vrf`; nie przenoś podsieci `10.50.10.0/24` do globalnej tablicy routingu użytkowników oddziału.'
      },
      stage2Probes: {
        'nac98-probe-aaa-vrf': {
          label: 'Sprawdź `aaa group server radius`, `ip radius source-interface` oraz tablice routingu VRF',
          analysis:
            'Kluczowy dowód: `aaa group server radius ISE-RAD-GRP` działa w **globalnej** tablicy routingu i używa globalnego `ip radius source-interface Loopback0`, skąd `10.50.10.11` jest nieosiągalne — działająca trasa istnieje wyłącznie w `vrf Mgmt-vrf` przez `GigabitEthernet0/0` (`10.77.0.15`).'
        },
        'nac98-probe-debug-radius': {
          label: 'Uruchom `test aaa` i zweryfikuj ISE Live Logs dla `10.77.0.15`',
          analysis:
            'Potwierdzenie: żaden pakiet RADIUS nie opuszcza przełącznika, ponieważ lokalny lookup trasy do `10.50.10.11` w VRF globalnym kończy się błędem.'
        },
        'nac98-probe-port-policy': {
          label: 'Sprawdź `policy-map type control subscriber` na `Gi1/0/5`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): polityka IBNS 2.0 przekazuje żądanie do `ISE-RAD-GRP`, gdzie blokuje je błędny VRF.'
        },
        'nac98-probe-ise-cert': {
          label: 'Sprawdź datę ważności certyfikatu EAP na `ISE-PSN-01`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): ruch `UDP 1812` nie dociera do `ISE-PSN-01` z powodu lokalnego błędu VRF.'
        }
      },
      stage3Hypotheses: {
        'nac98-hyp-1': {
          label: 'Grupie `aaa group server radius ISE-RAD-GRP` brakuje `ip vrf forwarding Mgmt-vrf` oraz `ip radius source-interface GigabitEthernet0/0` (używa globalnego `Loopback0`), więc pakiety RADIUS nie znajdują trasy zamiast opuścić przełącznik przez `Mgmt-vrf`.',
          feedback: 'Potwierdzone dowodami z Etapu 2: `10.50.10.11` istnieje tylko w `vrf Mgmt-vrf`, a `ISE-RAD-GRP` pozostaje w VRF globalnym.'
        },
        'nac98-hyp-2': {
          label: 'Wpis NAD `C9300-BR7-SW01` w ISE ma błędny klucz wspólny.',
          feedback: 'Obalone: do ISE nie dotarł ani jeden pakiet ze względu na lokalny brak trasy.'
        },
        'nac98-hyp-3': {
          label: 'Operator WAN blokuje `UDP 1812` wewnątrz `Mgmt-vrf`.',
          feedback: 'Obalone: przełącznik nawet nie wysyłał pakietów w `Mgmt-vrf`, gdyż `ISE-RAD-GRP` pracował w tabeli globalnej.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac98-act-safe': {
            label: 'Dodaj `ip vrf forwarding Mgmt-vrf` oraz `ip radius source-interface GigabitEthernet0/0` wewnątrz `aaa group server radius ISE-RAD-GRP` (oraz `vrf Mgmt-vrf` w `dynamic-author`), a w ISE zarejestruj `10.77.0.15` (`Gi0/0`) jako adres NAD.',
            feedback: 'Poprawne rozwiązanie: utrzymuje ruch `ISE-RAD-GRP` wyłącznie w `Mgmt-vrf` z deterministycznym adresem źródłowym `Gi0/0` bez naruszania globalnej tablicy użytkowników.'
          },
          'nac98-act-leak-global': {
            label: 'Wstrzyknij `10.50.10.0/24` do globalnej tablicy VRF użytkowników oddziału.',
            feedback: 'Narusza ograniczenie: naraża podsieć OOB zarządzania ISE z poziomu nieautoryzowanych portów dostępowych.'
          },
          'nac98-act-remove-src': {
            label: 'Usuń `ip radius source-interface Loopback0` bez dodania `ip vrf forwarding Mgmt-vrf`.',
            feedback: 'Nieskuteczne: `ISE-RAD-GRP` nadal szuka trasy do `10.50.10.11` w tablicy globalnej.'
          }
        },
        preconditions: [
          'Zweryfikuj, że `10.77.0.15` (`Gi0/0`) jest zarejestrowany jako IP obiektu NAD w Cisco ISE `Network Devices`.',
          'Potwierdź obecność statycznej trasy `ip route vrf Mgmt-vrf 10.50.10.0 255.255.255.0 10.77.0.1` i aktywność portu `Gi0/0`.'
        ],
        riskWarning: 'Port `Mgmt-vrf` (`Gi0/0`) na pojedynczym przełączniku nie ma redundancji LACP; w stosach sprawdź zachowanie członka aktywnego lub używaj redundantnego in-band `MGMT` VRF na uplinkach.'
      }
    }
  );

  // 99. nac-sim-nad-ip-mismatch
  reg(
    'nac-sim-nad-ip-mismatch',
    {
      title: 'Невідповідність IP-адреси NAD за асиметричним NAT фаєрвола зриває 802.1X філії',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9200 IOS-XE 17.12 / Firewall NAT / ISE 3.4',
      stage1: {
        ticketSummary:
          'Після міграції клініки `CLINIC-09` на інтернет-VPN фаєрвол (`10.90.0.1`) комутатор `C9200-CL09-SW01` (`10.90.9.5`) досягає `ISE-PSN-01`, але всі запити 802.1X/MAB миттєво відхиляються ISE, а CoA взагалі не доходить.',
        reportedTopology:
          '`C9200-CL09-SW01` (`Loopback0 10.90.9.5`) -> Граничний фаєрвол клініки (NAT-пул `172.31.250.9`) -> IPsec хаб ЦОД -> `ISE-PSN-01` (`10.50.10.11`). У ISE зареєстровано NAD `10.90.9.5`.',
        initialConstraints:
          'Не переводити `C9200-CL09-SW01` на відкритий доступ без автентифікації і не додавати загальні wildcard NAD `0.0.0.0/0` у ISE.'
      },
      stage2Probes: {
        'nac99-probe-ise-nad-error': {
          label: 'Перевірити Cisco ISE Live Logs і `RADIUS Dropped Packets` для `10.90.9.5` проти `172.31.250.9`',
          analysis:
            'Високосигнальний доказ: ISE зіставляє вхідний RADIUS-пакет із обʼєктом `Network Device` виключно за **зовнішньою L3 IP-адресою джерела** (`172.31.250.9`), а не за атрибутом `NAS-IP-Address` (`10.90.9.5`). Через NAT на фаєрволі ISE скидає кожен запит із помилкою `11007 Could not locate Network Device`.'
        },
        'nac99-probe-fw-nat': {
          label: 'Перевірити таблицю NAT-трансляцій на фаєрволі клініки для `10.90.9.5 -> 10.50.10.11`',
          analysis:
            'Підтвердження: правило `Outbound-VPN-SNAT` підміняє `10.90.9.5` на `172.31.250.9` перед входом у IPsec-тунель до ЦОД.'
        },
        'nac99-probe-switch-key': {
          label: 'Перевірити спільний секрет RADIUS на `C9200-CL09-SW01`',
          analysis:
            'Марна проба (+6 хв MTTR): ISE навіть не доходить до перевірки секрету (`11011`), бо відразу відкидає невідому IP-адресу `172.31.250.9` на кроці `11007`.'
        },
        'nac99-probe-ad-health': {
          label: 'Перевірити інтеграцію Active Directory на `ISE-PSN-01`',
          analysis:
            'Марна проба (+7 хв MTTR): інші клініки працюють; AD не опитується до ідентифікації NAD (`11007`).'
        }
      },
      stage3Hypotheses: {
        'nac99-hyp-1': {
          label: 'Фаєрвол клініки виконує Source NAT `10.90.9.5 -> 172.31.250.9` у VPN-тунель, через що ISE відкидає запити з кодом `11007 Could not locate Network Device` і втрачає зворотний маршрут CoA.',
          feedback: 'Підтверджено доказами Етапу 2: ISE фіксує `11007` для джерела `172.31.250.9` при внутрішньому `NAS-IP-Address 10.90.9.5`, а сесія фаєрвола показує `Outbound-VPN-SNAT`.'
        },
        'nac99-hyp-2': {
          label: 'ISE читає `NAS-IP-Address` (`Attr 4`) і блокує приватні адреси RFC 1918 крізь VPN.',
          feedback: 'Спростовано: ISE визначає NAD за зовнішнім IP-заголовком пакета, а адреси RFC 1918 стандартні для VPN.'
        },
        'nac99-hyp-3': {
          label: 'Фрагментація UDP у IPsec-тунелі губить `Access-Request`.',
          feedback: 'Спростовано: початкові `Access-Request` невеликі (<300B) і дійшли до `ISE-PSN-01`, викликавши `11007`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac99-act-safe': {
            label: 'Додати виключення `No-NAT` на граничному фаєрволі клініки для трафіку керування `10.90.9.0/24 <-> 10.50.10.0/24` крізь IPsec (зберігаючи наскрізну маршрутизацію `10.90.9.5` для `UDP 1812/1813` та вхідного CoA `UDP 3799`), і перевірити збіг із NAD `10.90.9.5` у ISE.',
            feedback: 'Правильне детерміністичне рішення: зберігає реальну ідентичність NAD `10.90.9.5` в ISE, відкриває зворотний шлях CoA `UDP 3799` та запобігає колізіям спільного пулу NAT.'
          },
          'nac99-act-add-nat-ip': {
            label: 'Залишити Hide NAT (`172.31.250.9`) і просто зареєструвати `172.31.250.9` у ISE як NAD.',
            feedback: 'Ламає CoA та ідентифікацію комутаторів: ховає кілька комутаторів за одним IP і не дає ISE надіслати CoA `UDP 3799` назад до `10.90.9.5`.'
          },
          'nac99-act-set-nas-ip': {
            label: 'Змінити `ip radius source-interface` на комутаторі без виправлення NAT на фаєрволі.',
            feedback: 'Неефективно: `Outbound-VPN-SNAT` на фаєрволі все одно перепише будь-яку вихідну IP-адресу в бік `10.50.10.11`.'
          }
        },
        preconditions: [
          'Перевірте, що фаєрвольні Phase 2 proxy-ID / маршрути IPsec пропускають `10.90.9.0/24 <-> 10.50.10.0/24` без перетину підмереж.',
          'Переконайтеся, що політика безпеки дозволяє `10.90.9.5 -> 10.50.10.11/12` (`UDP 1812-1813`) і зворотний `10.50.10.11/12 -> 10.90.9.5` (`UDP 3799`).'
        ],
        riskWarning: 'Додавання винятку `No-NAT` на активному фаєрволі діє лише на нові сесії — обовʼязково очистіть застарілі UDP-сесії (`10.90.9.5 -> 10.50.10.11`) після коміту.'
      }
    },
    {
      title: 'Niezgodność IP urządzenia NAD za asymetrycznym NAT firewalla blokuje 802.1X oddziału',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9200 IOS-XE 17.12 / Firewall NAT / ISE 3.4',
      stage1: {
        ticketSummary:
          'Po migracji kliniki `CLINIC-09` na firewall VPN (`10.90.0.1`) przełącznik `C9200-CL09-SW01` (`10.90.9.5`) osiąga `ISE-PSN-01`, ale wszystkie próby 802.1X/MAB są natychmiast odrzucane przez ISE, a pakiety CoA w ogóle nie docierają.',
        reportedTopology:
          '`C9200-CL09-SW01` (`Loopback0 10.90.9.5`) -> Brzegowy firewall kliniki (pula NAT `172.31.250.9`) -> hub IPsec DC -> `ISE-PSN-01` (`10.50.10.11`). W ISE zarejestrowano NAD `10.90.9.5`.',
        initialConstraints:
          'Nie przełączaj `C9200-CL09-SW01` na otwarty dostęp i nie dodawaj w ISE obiektów wildcard NAD `0.0.0.0/0`.'
      },
      stage2Probes: {
        'nac99-probe-ise-nad-error': {
          label: 'Sprawdź Cisco ISE Live Logs i `RADIUS Dropped Packets` dla `10.90.9.5` vs `172.31.250.9`',
          analysis:
            'Kluczowy dowód: ISE dopasowuje przychodzące pakiety RADIUS do obiektu `Network Device` wyłącznie po **zewnętrznym źródłowym adresie L3** (`172.31.250.9`), a NIE po `NAS-IP-Address` (`10.90.9.5`). Przez Hide NAT na firewallu ISE odrzuca ruch z błędem `11007 Could not locate Network Device`.'
        },
        'nac99-probe-fw-nat': {
          label: 'Zweryfikuj tablicę translacji NAT na firewallu kliniki dla `10.90.9.5 -> 10.50.10.11`',
          analysis:
            'Potwierdzenie: reguła `Outbound-VPN-SNAT` zamienia `10.90.9.5` na `172.31.250.9` przed wysłaniem ruchu tunelem IPsec do DC.'
        },
        'nac99-probe-switch-key': {
          label: 'Zweryfikuj klucz wspólny RADIUS na `C9200-CL09-SW01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE nie dochodzi nawet do sprawdzania sekretu (`11011`), bo wcześniej odrzuca nieznane źródłowe IP `172.31.250.9` kodem `11007`.'
        },
        'nac99-probe-ad-health': {
          label: 'Sprawdź stan integracji Active Directory na `ISE-PSN-01`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): inne placówki działają poprawnie; AD nie jest odpytywane przed rozpoznaniem NAD (`11007`).'
        }
      },
      stage3Hypotheses: {
        'nac99-hyp-1': {
          label: 'Firewall kliniki wykonuje źródłowy NAT `10.90.9.5 -> 172.31.250.9` przez tunel VPN, co powoduje odrzucanie żądań przez ISE z błędem `11007 Could not locate Network Device` oraz zrywa zwrotny routing CoA.',
          feedback: 'Potwierdzone dowodami z Etapu 2: ISE loguje `11007` dla źródła `172.31.250.9` przy wewnętrznym `NAS-IP-Address 10.90.9.5`, a sesja firewalla wskazuje `Outbound-VPN-SNAT`.'
        },
        'nac99-hyp-2': {
          label: 'ISE odczytuje najpierw `NAS-IP-Address` (`Attr 4`) i odrzuca adresy RFC 1918 z VPN.',
          feedback: 'Obalone: ISE rozpoznaje NAD po zewnętrznym nagłówku IP, a prywatne IP RFC 1918 są standardem w tunelach VPN.'
        },
        'nac99-hyp-3': {
          label: 'Fragmentacja UDP w tunelu IPsec niszczy `Access-Request`.',
          feedback: 'Obalone: początkowe pakiety `Access-Request` są małe (<300B) i dotarły do `ISE-PSN-01`, wywołując `11007`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac99-act-safe': {
            label: 'Dodaj wyjątek `No-NAT` na firewallu kliniki dla podsieci zarządzania `10.90.9.0/24 <-> 10.50.10.0/24` w tunelu IPsec (zachowując pełną trasowalność `10.90.9.5` dla `UDP 1812/1813` i przychodzącego CoA `UDP 3799`), i potwierdź zgodność z NAD `10.90.9.5` w ISE.',
            feedback: 'Poprawne rozwiązanie: zachowuje rzeczywistą tożsamość NAD `10.90.9.5` w ISE, umożliwia przychodzące CoA `UDP 3799` i eliminuje kolizje współdzielonego NAT.'
          },
          'nac99-act-add-nat-ip': {
            label: 'Pozostaw Hide NAT (`172.31.250.9`) i po prostu zarejestruj `172.31.250.9` w ISE jako NAD.',
            feedback: 'Psuje CoA i widoczność przełączników: ukrywa wiele urządzeń pod jednym adresem i blokuje inicjowane przez ISE pakiety CoA `UDP 3799` do `10.90.9.5`.'
          },
          'nac99-act-set-nas-ip': {
            label: 'Zmień `ip radius source-interface` na przełączniku bez wyłączenia NAT na firewallu.',
            feedback: 'Nieskuteczne: `Outbound-VPN-SNAT` na firewallu i tak przepisze dowolny adres źródłowy w kierunku `10.50.10.11`.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy Phase 2 proxy-ID / routing tunelu IPsec obejmują `10.90.9.0/24 <-> 10.50.10.0/24` bez nakładania adresacji.',
          'Upewnij się, że polityka bezpieczeństwa zezwala na `10.90.9.5 -> 10.50.10.11/12` (`UDP 1812-1813`) oraz zwrotny `10.50.10.11/12 -> 10.90.9.5` (`UDP 3799`).'
        ],
        riskWarning: 'Zmiana reguł wyjątku NAT na działającym firewallu obejmuje wyłącznie nowe sesje — pamiętaj o wyczyszczeniu starych stanów UDP (`10.90.9.5 -> 10.50.10.11`) po zatwierdzeniu zmian.'
      }
    }
  );

  // 100. nac-sim-ntp-drift
  reg(
    'nac-sim-ntp-drift',
    {
      title: 'Розсинхронізація NTP між ISE PSN, Active Directory і Catalyst ламає Kerberos/AD та EAP-TLS',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / Active Directory / NTP',
      stage1: {
        ticketSummary:
          'Після перебоїв живлення в корпусі B вузол `ISE-PSN-03` (`10.50.20.11`) перезавантажився й повернувся в стрій. Усі AD-автентифікації 802.1X через `ISE-PSN-03` раптово падають, а щойно перевипущені сертифікати `EAP-TLS` не проходять перевірку строку дії, хоча `ISE-PSN-01` обслуговує тих самих клієнтів без збоїв.',
        reportedTopology:
          'Комутатори корпусу B -> `ISE-PSN-03` (`10.50.20.11`) -> `AD-DC-02` (`10.50.20.20`) та корпоративний NTP (`10.50.0.10`).',
        initialConstraints:
          'Не підвищуйте допуск розбіжності часу Kerberos `MaxClockSkew` в Active Directory понад корпоративну норму (>5 хв) і не вимикайте перевірку валідності сертифікатів.'
      },
      stage2Probes: {
        'nac100-probe-ntp-clock': {
          label: 'Порівняти статус NTP та системний час на `ISE-PSN-03`, `AD-DC-02` і `ISE-PSN-01`',
          analysis:
            'Високосигнальний доказ: годинник `ISE-PSN-03` відстає на **31 хвилину** від UTC (`> 300s` ліміту Kerberos!), бо NTP до `10.50.0.10` має статус `UNSYNC`. Це одночасно зриває Kerberos (`KRB_AP_ERR_SKEW`) до `AD-DC-02` та відкидає нові сертифікати (`NotBefore` у майбутньому).'
        },
        'nac100-probe-ise-ad-diag': {
          label: 'Переглянути ISE Live Logs і коди відмов AD Diagnostics на `ISE-PSN-03`',
          analysis:
            'Підтвердження: обидві помилки — `24417` (`KRB_AP_ERR_SKEW`) і відхилення `NotBefore` — прямо спричинені 31-хвилинним зсувом годинника `ISE-PSN-03`.'
        },
        'nac100-probe-rejoin-ad': {
          label: 'Спробувати виконати Leave та Rejoin домену AD в інтерфейсі `ISE-PSN-03`',
          analysis:
            'Марна проба (+9 хв MTTR): приєднання до домену Kerberos саме потребує синхронного часу (`< 5 хв`) і негайно падає до виправлення NTP.'
        },
        'nac100-probe-nad-secret': {
          label: 'Перевірити спільні секрети RADIUS на комутаторах корпусу B',
          analysis:
            'Марна проба (+6 хв MTTR): транспорт RADIUS справний (`11011` = 0); ISE формує `Access-Reject` після помилки AD/TLS.'
        }
      },
      stage3Hypotheses: {
        'nac100-hyp-1': {
          label: 'Служба NTP на `ISE-PSN-03` не синхронізована (`UNSYNC`), через що годинник відстає на 31 хвилину від UTC, ламаючи як AD Kerberos (`KRB_AP_ERR_SKEW`, ліміт `<300s`), так і перевірку `NotBefore` нових X.509 сертифікатів.',
          feedback: 'Підтверджено доказами Етапу 2: `show ntp` показує `UNSYNC`, розбіжність із `AD-DC-02` становить 31 хв 28 с, а ISE логує `24417` і майбутнє `NotBefore`.'
        },
        'nac100-hyp-2': {
          label: 'Корпоративний Issuing Sub-CA підписав сертифікати робочих станцій неправильним Root CA.',
          feedback: 'Спростовано: `ISE-PSN-01` приймає ті самі сертифікати без зауважень.'
        },
        'nac100-hyp-3': {
          label: 'Фаєрвол заблокував `TCP 389` LDAP між `ISE-PSN-03` і `AD-DC-02`.',
          feedback: 'Спростовано: `AD-DC-02` надіслав відповідь Kerberos `KRB_AP_ERR_SKEW`, що доводить L3/портову звʼязність.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac100-act-safe': {
            label: 'Відновити досяжність і ключ NTP на `ISE-PSN-03` (додавши резервний сервер `ntp server`), вивести вузол із трафіку, зупинити сервіси `application stop ise`, синхронізувати/виставити час (`show ntp` `SYNC`), знову запустити `application start ise` і перевірити AD Runtime та EAP-TLS.',
            feedback: 'Правильне детерміністичне рішення: стрибок годинника >5 хвилин на працюючих процесах ISE може пошкодити часові мітки MnT/БД, тому зупинка сервісів ISE на час переведення часу захищає цілісність вузла.'
          },
          'nac100-act-kdc-skew': {
            label: 'Збільшити групову політику Active Directory Kerberos max clock skew із 5 хвилин до 60 хвилин.',
            feedback: 'Небезпечно й неповно: послаблює захист Kerberos у всьому домені та не вирішує відмов перевірки `NotBefore` у X.509.'
          },
          'nac100-act-live-clock-jump': {
            label: 'Перевести системний час уперед на 31 хвилину на живому навантаженому PSN без зупинки сервісів ISE.',
            feedback: 'Високий ризик: Cisco ISE забороняє різкі стрибки часу на працюючій службі `ise` через загрозу розсинхронізації кешу сесій, MnT та реплікації PAN.'
          }
        },
        preconditions: [
          'Тимчасово перенаправте комутатори корпусу B на справні `ISE-PSN-01`/`02` перед переведенням часу на `ISE-PSN-03` на 31 хвилину.',
          'Перевірте доступність `UDP 123` та збіг ключів NTP-автентифікації з `10.50.0.10` та резервним `10.50.0.11`.'
        ],
        riskWarning: 'Стрибок системного годинника >5 хвилин на працюючому вузлі ISE здатен пошкодити журнали MnT, таймери обліку RADIUS та синхронізацію з PAN — завжди виконуйте `application stop ise` -> синхронізація NTP -> `application start ise`.'
      }
    },
    {
      title: 'Dryft NTP między ISE PSN, Active Directory i Catalyst psuje uwierzytelnianie Kerberos/AD oraz EAP-TLS',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / Active Directory / NTP',
      stage1: {
        ticketSummary:
          'Po zaniku zasilania w budynku B węzeł `ISE-PSN-03` (`10.50.20.11`) zrestartował się i wrócił do sieci. Wszystkie uwierzytelnienia 802.1X korzystające z AD przez `ISE-PSN-03` nagle zawodzą, a świeżo odnowione certyfikaty `EAP-TLS` nie przechodzą kontroli ważności, mimo że `ISE-PSN-01` obsługuje tych samych klientów bez błędów.',
        reportedTopology:
          'Przełączniki budynku B -> `ISE-PSN-03` (`10.50.20.11`) -> `AD-DC-02` (`10.50.20.20`) i firmowy NTP (`10.50.0.10`).',
        initialConstraints:
          'Nie zwiększaj tolerancji różnicy czasu Kerberos `MaxClockSkew` w AD ponad politykę bezpieczeństwa (>5 min) i nie omijaj weryfikacji ważności certyfikatów.'
      },
      stage2Probes: {
        'nac100-probe-ntp-clock': {
          label: 'Porównaj stan NTP i czas systemowy między `ISE-PSN-03`, `AD-DC-02` oraz `ISE-PSN-01`',
          analysis:
            'Kluczowy dowód: zegar `ISE-PSN-03` spóźnia się o **31 minut** względem UTC (`> 300s` limitu Kerberos), gdyż NTP do `10.50.0.10` ma stan `UNSYNC`. To jednocześnie zrywa Kerberos (`KRB_AP_ERR_SKEW`) z `AD-DC-02` i odrzuca nowe certyfikaty z `NotBefore` w przyszłości.'
        },
        'nac100-probe-ise-ad-diag': {
          label: 'Sprawdź ISE Live Logs oraz kody błędów AD Diagnostics na `ISE-PSN-03`',
          analysis:
            'Potwierdzenie: oba błędy — `24417` (`KRB_AP_ERR_SKEW`) i odrzucenie `NotBefore` — wynikają wprost z 31-minutowego dryftu zegara na `ISE-PSN-03`.'
        },
        'nac100-probe-rejoin-ad': {
          label: 'Spróbuj wykonać Leave i Rejoin domeny AD w GUI `ISE-PSN-03`',
          analysis:
            'Nieprzydatny krok (+9 min MTTR): dołączenie do domeny Kerberos samo wymaga zsynchronizowanego czasu (`< 5 min`), więc zawodzi przed naprawą NTP.'
        },
        'nac100-probe-nad-secret': {
          label: 'Sprawdź klucze wspólne RADIUS na przełącznikach budynku B',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): warstwa RADIUS działa poprawnie (`11011` = 0); ISE zwraca `Access-Reject` po błędzie AD/TLS.'
        }
      },
      stage3Hypotheses: {
        'nac100-hyp-1': {
          label: 'NTP na `ISE-PSN-03` uległ desynchronizacji (`UNSYNC`), pozostawiając zegar 31 minut za czasem UTC i łamiąc zarówno AD Kerberos (`KRB_AP_ERR_SKEW`, tolerancja `<300s`), jak i walidację `NotBefore` nowych certyfikatów X.509.',
          feedback: 'Potwierdzone dowodami z Etapu 2: `show ntp` zgłasza `UNSYNC`, różnica względem `AD-DC-02` wynosi 31m28s, a ISE loguje `24417` oraz przyszłe `NotBefore`.'
        },
        'nac100-hyp-2': {
          label: 'Firmowy Issuing Sub-CA podpisał certyfikaty stacji roboczych błędnym Root CA.',
          feedback: 'Obalone: `ISE-PSN-01` weryfikuje te same certyfikaty stacji bez błędów.'
        },
        'nac100-hyp-3': {
          label: 'Firewall zablokował `TCP 389` LDAP między `ISE-PSN-03` a `AD-DC-02`.',
          feedback: 'Obalone: `AD-DC-02` odpowiedział kodem błędu Kerberos `KRB_AP_ERR_SKEW`, co potwierdza łączność L3/portów.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac100-act-safe': {
            label: 'Napraw łączność i klucz NTP na `ISE-PSN-03` (dodając zapasowe serwery `ntp server`), odizoluj ruch z PSN, zatrzymaj usługi `application stop ise`, zsynchronizuj czas do `SYNC`, uruchom `application start ise` i zweryfikuj AD Runtime oraz EAP-TLS.',
            feedback: 'Poprawne rozwiązanie: duży skok zegara (>5 min) na działających procesach ISE grozi uszkodzeniem znaczników czasu MnT i pamięci sesji, więc zatrzymanie usług ISE na czas korekty chroni bazę węzła.'
          },
          'nac100-act-kdc-skew': {
            label: 'Podnieś w GPO Active Directory maksymalne odchylenie czasu Kerberos z 5 do 60 minut.',
            feedback: 'Niebezpieczne i niepełne: osłabia bezpieczeństwo Kerberos w całej domenie oraz nie naprawia odrzucania certyfikatów `NotBefore` na `ISE-PSN-03`.'
          },
          'nac100-act-live-clock-jump': {
            label: 'Przesuń zegar o 31 minut do przodu na żywym obciążonym PSN bez zatrzymywania usług ISE.',
            feedback: 'Wysokie ryzyko: dokumentacja Cisco ISE ostrzega przed nagłymi skokami zegara podczas pracy procesów `ise` z powodu błędów sesji MnT i replikacji PAN.'
          }
        },
        preconditions: [
          'Przekieruj przełączniki budynku B tymczasowo na zdrowe węzły `ISE-PSN-01`/`02` przed zmianą zegara `ISE-PSN-03` o 31 minut.',
          'Potwierdź osiągalność `UDP 123` i zgodność kluczy uwierzytelniania NTP z `10.50.0.10` oraz zapasowym `10.50.0.11`.'
        ],
        riskWarning: 'Skok zegara systemowego >5 minut na działającym węźle ISE potrafi rozregulować korelację MnT, timery rozliczania RADIUS i replikację PAN-PSN — zawsze wykonaj `application stop ise` -> synchronizacja NTP -> `application start ise`.'
      }
    }
  );

  // 101. nac-sim-eap-cert-expired
  reg(
    'nac-sim-eap-cert-expired',
    {
      title: 'Прострочений EAP-сертифікат сервера Cisco ISE відкидає всіх корпоративних клієнтів 802.1X',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 PKI / EAP-TLS & PEAP',
      stage1: {
        ticketSummary:
          'О 00:01 UTC сьогодні кожен ноутбук Windows 11 і macOS у кампусі одночасно втратив доступ до дротового `802.1X` (`Gi1/0/x`) і корпоративного Wi-Fi (`Corp-EAP`). Принтери MAB залишаються онлайн, але керовані через Intune/GPO ноутбуки відмовляються довіряти RADIUS-серверу ISE.',
        reportedTopology:
          'Клієнти Intune Windows 11 і macOS (закріплення Enterprise Root CA + `ise-psn*.corp.example`) -> Catalyst 9300 / C9800 WLC -> `ISE-PSN-01` і `ISE-PSN-02`.',
        initialConstraints:
          'Не вимикайте на клієнтах перевірку сертифіката сервера (`Disable Server Cert Validation`) через MDM/GPO чи інструкції користувачам.'
      },
      stage2Probes: {
        'nac101-probe-ise-cert': {
          label: 'Перевірити ISE System Certificates із роллю `EAP Authentication` та коди в Live Logs',
          analysis:
            'Високосигнальний доказ: термін дії сертифіката `EAP Authentication` на ISE PSN закінчився вчора о `23:59:59 UTC`. Клієнти зі строгою перевіркою сервера переривають TLS-рукостискання з тривогою `TLS Alert: Certificate Expired (45)` (`12514`).'
        },
        'nac101-probe-supplicant-event': {
          label: 'Переглянути журнали Windows Wired AutoConfig / macOS EAPOL на клієнті',
          analysis:
            'Підтвердження: сам клієнтський суплікант негайно розірвав TLS-зʼєднання, побачивши прострочений серверний сертифікат ISE (`CERT_E_EXPIRED`).'
        },
        'nac101-probe-client-certs': {
          label: 'Перевірити дату завершення клієнтського машинного сертифіката в `Cert:\\LocalMachine\\My`',
          analysis:
            'Марна проба (+6 хв MTTR): одночасна відмова всього парку рівно о `00:01 UTC` вказує на спільний сертифікат інфраструктурного сервера, а не на тисячі клієнтських сертифікатів із різними датами.'
        },
        'nac101-probe-c9300-aaa': {
          label: 'Виконати `show aaa servers` та `show dot1x all` на Catalyst 9300',
          analysis:
            'Марна проба (+7 хв MTTR): транспорт RADIUS між комутатором і ISE справний (MAB працює); розрив виникає всередині TLS-презентації серверного сертифіката.'
        }
      },
      stage3Hypotheses: {
        'nac101-hyp-1': {
          label: 'Термін дії серверного сертифіката ISE `EAP Authentication` минув о `23:59 UTC`, тому клієнти 802.1X відкидають TLS-рукостискання з кодом `TLS Alert: Certificate Expired (45)` (`12514`).',
          feedback: 'Підтверджено доказами Етапу 2: System Certificates показує `Valid To: Dec 17 23:59:59 2026 UTC`, ISE логує `12514 (Certificate Expired 45)`, а Windows — `CERT_E_EXPIRED`.'
        },
        'nac101-hyp-2': {
          label: 'Прострочений CRL корпоративного Sub-CA змусив ISE відкидати клієнтські сертифікати.',
          feedback: 'Спростовано: саме клієнт відхилив сертифікат ISE (`client rejected the ISE local-certificate`) ще до перевірки клієнтського сертифіката.'
        },
        'nac101-hyp-3': {
          label: 'Комутатори C9300 вночі оновили IOS-XE і почали різати EAPoL.',
          feedback: 'Спростовано: дротовий Catalyst 9300 і бездротовий C9800 падають однаково на перевірці серверного сертифіката TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac101-act-safe': {
            label: 'Згенерувати CSR від довіреного Enterprise Sub-CA (із `Server Authentication 1.3.6.1.5.5.7.3.1` EKU та повними SAN DNS `ise-psn01.corp.example`), імпортувати підписані сертифікати і ланцюжок CA в ISE, та призначити новий сертифікат на роль `EAP Authentication` послідовно по вузлах PSN.',
            feedback: 'Правильне детерміністичне рішення: відновлює валідний сертифікат ISE від Enterprise CA відповідно до закріплення імен в MDM без зниження рівня безпеки TLS.'
          },
          'nac101-act-selfsigned': {
            label: 'Згенерувати самопідписаний сертифікат ISE на 5 років і привʼязати його до `EAP Authentication`.',
            feedback: 'Провал на клієнтах: керовані пристрої Intune/GPO довіряють лише закріпленому Enterprise Root CA і відразу відкинуть самопідписаний сертифікат (`Unknown CA 48`).'
          },
          'nac101-act-disable-verify': {
            label: 'Випустити аварійний скрипт Intune/GPO для вимкнення перевірки серверного сертифіката RADIUS на всіх ноутбуках.',
            feedback: 'Порушує обмеження: відкриває клієнтів до підробки точок доступу (evil-twin) і перехоплення облікових даних.'
          }
        },
        preconditions: [
          'Перевірте, що Enterprise Root і Issuing Sub-CA імпортовані в `Trusted Certificates` із прапорцями довіри для автентифікації.',
          'Звірте точні SAN `dNSName`, які очікують профілі Intune/GPO (наприклад, `ise-psn01.corp.example`, `ise-psn02.corp.example`).'
        ],
        riskWarning: 'Заміна сертифіката для ролей `Admin` чи `Portal` перезапускає сервіси ISE (~3–5 хв); роль `EAP Authentication` тримайте окремою або перемикайте PSN по черзі, щоб не обривати потік автентифікацій.'
      }
    },
    {
      title: 'Wygasły certyfikat serwera EAP w Cisco ISE odrzuca wszystkich klientów korporacyjnych 802.1X',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 PKI / EAP-TLS & PEAP',
      stage1: {
        ticketSummary:
          'O 00:01 UTC dzisiaj wszystkie laptopy Windows 11 i macOS w kampusie jednocześnie straciły dostęp zarówno do przewodowego `802.1X` (`Gi1/0/x`), jak i firmowego Wi-Fi (`Corp-EAP`). Drukarki MAB działają, natomiast laptopy zarządzane przez Intune/GPO odmawiają zaufania serwerowi RADIUS ISE.',
        reportedTopology:
          'Klienci Intune Windows 11 i macOS (przypięcie Enterprise Root CA + `ise-psn*.corp.example`) -> Catalyst 9300 / C9800 WLC -> `ISE-PSN-01` i `ISE-PSN-02`.',
        initialConstraints:
          'Nie wyłączaj weryfikacji tożsamości serwera RADIUS na punktach końcowych (`Disable Server Cert Validation`) przez MDM/GPO ani instrukcje użytkownika.'
      },
      stage2Probes: {
        'nac101-probe-ise-cert': {
          label: 'Sprawdź ISE System Certificates przypisane do `EAP Authentication` oraz błędy w Live Logs',
          analysis:
            'Kluczowy dowód: certyfikat przypisany do `EAP Authentication` na węzłach ISE PSN wygasł wczoraj o `23:59:59 UTC`. Klienci ściśle weryfikujący certyfikat serwera przerywają TLS alertem `TLS Alert: Certificate Expired (45)` (`12514`).'
        },
        'nac101-probe-supplicant-event': {
          label: 'Sprawdź logi Windows Wired AutoConfig / macOS EAPOL na stacji roboczej',
          analysis:
            'Potwierdzenie: sam suplikant klienta natychmiast zerwał handshake TLS po wykryciu wygasłego certyfikatu serwera ISE (`CERT_E_EXPIRED`).'
        },
        'nac101-probe-client-certs': {
          label: 'Sprawdź wygaśnięcie certyfikatu klienckiego maszyny w `Cert:\\LocalMachine\\My`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): jednoczesna awaria całej floty dokładnie o `00:01 UTC` wskazuje na wspólny certyfikat serwera, a nie tysiące certyfikatów klienckich.'
        },
        'nac101-probe-c9300-aaa': {
          label: 'Uruchom `show aaa servers` i `show dot1x all` na przełączniku Catalyst 9300',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): transport RADIUS między przełącznikiem a ISE działa (MAB przechodzi); przerwanie następuje w warstwie TLS podczas prezentacji certyfikatu serwera.'
        }
      },
      stage3Hypotheses: {
        'nac101-hyp-1': {
          label: 'Certyfikat `EAP Authentication` na serwerach ISE wygasł o `23:59 UTC`, przez co suplikanci 802.1X przerywają handshake TLS alertem `Certificate Expired (45)` (`12514`).',
          feedback: 'Potwierdzone dowodami z Etapu 2: System Certificates wykazuje `Valid To: Dec 17 23:59:59 2026 UTC`, ISE rejestruje `12514 (Certificate Expired 45)`, a Windows — `CERT_E_EXPIRED`.'
        },
        'nac101-hyp-2': {
          label: 'Wygasły plik CRL z Enterprise Sub-CA skłonił ISE do odrzucenia certyfikatów klienckich.',
          feedback: 'Obalone: to klient odrzucił certyfikat ISE (`client rejected the ISE local-certificate`), zanim ISE w ogóle zweryfikował certyfikat klienta.'
        },
        'nac101-hyp-3': {
          label: 'Przełączniki C9300 zaktualizowały IOS-XE w nocy i odrzucają EAPoL.',
          feedback: 'Obalone: zarówno przewodowe C9300, jak i bezprzewodowe C9800 zawodzą identycznie na etapie weryfikacji certyfikatu serwera TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac101-act-safe': {
            label: 'Wygeneruj CSR i uzyskaj nowy certyfikat z Enterprise Sub-CA (z `Server Authentication 1.3.6.1.5.5.7.3.1` EKU i właściwym SAN `ise-psn01.corp.example`), zaimportuj łańcuch CA do `Trusted Certificates` oraz podepnij nowy certyfikat pod `EAP Authentication` kolejno na węzłach PSN.',
            feedback: 'Poprawne rozwiązanie: przywraca ważny certyfikat EAP wystawiony przez zaufane Enterprise CA zgodnie z regułami przypięcia w MDM bez osłabiania TLS.'
          },
          'nac101-act-selfsigned': {
            label: 'Wygeneruj w ISE 5-letni certyfikat samopodpisany i przypisz go do `EAP Authentication`.',
            feedback: 'Nie działa na klientach firmowych: stacje Intune/GPO ufają wyłącznie przypiętemu Enterprise Root CA i odrzucą certyfikat samopodpisany kodem `Unknown CA (48)`.'
          },
          'nac101-act-disable-verify': {
            label: 'Wdróż skrypt awaryjny Intune/GPO wyłączający walidację certyfikatu serwera RADIUS na wszystkich punktach końcowych.',
            feedback: 'Narusza ograniczenie: naraża stacje robocze na fałszywe punkty dostępowe (evil-twin) i ataki MITM.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy certyfikaty Enterprise Root i Issuing Sub-CA są wgrane do ISE `Trusted Certificates` z włączonym zaufaniem uwierzytelniania.',
          'Potwierdź dokładne wpisy SAN `dNSName` wymagane przez profile Wi-Fi i przewodowe Intune/GPO (np. `ise-psn01.corp.example`).'
        ],
        riskWarning: 'Zmiana certyfikatu przypisanego do `Admin` lub `Portal` restartuje usługi aplikacyjne ISE (~3–5 min); utrzymuj rolę `EAP Authentication` niezależną i podmieniaj certyfikaty PSN sekwencyjnie.'
      }
    }
  );

  // 102. nac-sim-ad-join-broken
  reg(
    'nac-sim-ad-join-broken',
    {
      title: 'Пошкоджений machine-join Active Directory та блокування RPC на ISE PSN ламають авторизацію груп AD',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / Active Directory RPC',
      stage1: {
        ticketSummary:
          'Після прибирання застарілих компʼютерних обʼєктів у Active Directory та посилення правил фаєрвола біля контролерів домену `ISE-PSN-02` провалює всі перевірки груп AD для EAP-TLS і TEAP, відправляючи ноутбуки в `DenyAccess`, тоді як `ISE-PSN-01` та локальні користувачі ISE працюють справно.',
        reportedTopology:
          'Кампусні комутатори -> `ISE-PSN-02` (`10.50.10.12`, точка приєднання `CORP_AD`) -> `AD-DC-01` (`10.50.5.10`) / `AD-DC-02` (`10.50.5.11`).',
        initialConstraints:
          'Не обходьте перевірки груп безпеки AD у політиках ISE і не відкривайте безумовний доступ неперевіреним пристроям.'
      },
      stage2Probes: {
        'nac102-probe-ad-diag': {
          label: 'Запустити ISE Active Directory Runtime Diagnostics і перевірити `ISE Live Logs` на `ISE-PSN-02`',
          analysis:
            'Високосигнальний доказ: на `ISE-PSN-02` спрацювали два збої одночасно — компʼютерний акаунт `ISE-PSN-02$` був видалений/розсинхронізований (`STATUS_TRUSTED_RELATIONSHIP_FAILURE`), а фаєрвол DC заблокував ефемерні порти `DCE-RPC` (`TCP 49152–65535`), необхідні для `lsarpc`/`netlogon`!'
        },
        'nac102-probe-fw-rpc': {
          label: 'Перевірити скидання на фаєрволі DC та наявність обʼєкта `ISE-PSN-02$` у AD',
          analysis:
            'Підтвердження: `Get-ADComputer "ISE-PSN-02"` повертає пусто (видалено), а фаєрвол ріже `10.50.10.12 -> 10.50.5.10:49155`.'
        },
        'nac102-probe-crl-check': {
          label: 'Перевірити доступність CRL/OCSP з `ISE-PSN-02`',
          analysis:
            'Марна проба (+6 хв MTTR): валідація сертифіката минає чисто (`Authentication Passed`), відмова виникає саме на запиті груп AD (`24405`).'
        },
        'nac102-probe-switch-coa': {
          label: 'Перевірити `show radius statistics` на комутаторах доступу',
          analysis:
            'Марна проба (+7 хв MTTR): комутатор штатно отримує `Access-Reject`/`DenyAccess` від `ISE-PSN-02` через помилку AD `24405`.'
        }
      },
      stage3Hypotheses: {
        'nac102-hyp-1': {
          label: '`ISE-PSN-02` втратив свій компʼютерний акаунт AD (`ISE-PSN-02$`), а фаєрвол DC блокує `DCE-RPC` (`TCP 135` + `49152–65535`), унеможливлюючи повторне приєднання до AD та запити груп (`24405`).',
          feedback: 'Підтверджено доказами Етапу 2: `Get-ADComputer` показує відсутність `ISE-PSN-02$`, фаєрвол дропає `TCP 49155`, а ISE логує `24405`.'
        },
        'nac102-hyp-2': {
          label: 'Дрейф NTP між `ISE-PSN-02` і `AD-DC-01` зірвав квитки Kerberos.',
          feedback: 'Спростовано: діагностика ISE прямо зафіксувала `Object Not Found` і `RPC_S_SERVER_UNAVAILABLE`, а не `KRB_AP_ERR_SKEW`.'
        },
        'nac102-hyp-3': {
          label: 'Реплікація ISE PAN стерла групи ідентичності `CORP_AD` у кластері.',
          feedback: 'Спростовано: `ISE-PSN-01` без проблем опитує ті самі групи `CORP_AD`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac102-act-safe': {
            label: 'Дозволити необхідні порти інтеграції AD (`53, 88, 135, 389/636, 445, 3268/3269` та `DCE-RPC 49152–65535` або RPC ALG) із `ISE-PSN-02` до `AD-DC-01/02`, виконати чистий **Leave / Rejoin** тільки для вузла `ISE-PSN-02` у `CORP_AD` та захистити `ISE-PSN-02$` у AD від видалення.',
            feedback: 'Правильне детерміністичне рішення: відновлює мережевий канал RPC та дійсний машинний акаунт `ISE-PSN-02$` без послаблення безпеки контролерів домену.'
          },
          'nac102-act-disable-ad-check': {
            label: 'Вилучити умови `AD External Groups` з Authorization Policy й авторизувати клієнтів лише за наявністю сертифіката.',
            feedback: 'Порушує обмеження: вимикає перевірку членства у групах безпеки та вимкнених облікових записів AD.'
          },
          'nac102-act-ldap-only': {
            label: 'Перевести `CORP_AD` із AD Join на неавтентифікований LDAP порт 389.',
            feedback: 'Небезпечно та нероботоздатно: AD блокує анонімні запити, ламає машинний/Kerberos/PEAP пошук і передає запити відкритим текстом.'
          }
        },
        preconditions: [
          'Використовуйте делегований сервісний акаунт (`svc-ise-join`) із правами суворо на `OU=ISE_Computers,DC=corp,DC=example`.',
          'Увімкніть прапорець `Protect object from accidental deletion` для всіх акаунтів `ISE-PSN-*` у AD.'
        ],
        riskWarning: 'Ніколи не видаляйте й не перезаписуйте `ISE-PSN-01$` під час відновлення `ISE-PSN-02$` — виконуйте `Leave`/`Join` в ISE GUI виключно для проблемного вузла `ISE-PSN-02`.'
      }
    },
    {
      title: 'Uszkodzone konto maszynowe w AD i blokada RPC na ISE PSN przerywają weryfikację grup AD',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / Active Directory RPC',
      stage1: {
        ticketSummary:
          'Po porządkach nieużywanych obiektów komputerowych w AD oraz zaostrzeniu reguł firewalla przed kontrolerami domeny węzeł `ISE-PSN-02` odrzuca wszystkie sprawdzenia grup AD dla EAP-TLS i TEAP, kierując laptopy na `DenyAccess`, podczas gdy `ISE-PSN-01` i konta lokalne ISE działają poprawnie.',
        reportedTopology:
          'Przełączniki kampusowe -> `ISE-PSN-02` (`10.50.10.12`, punkt `CORP_AD`) -> `AD-DC-01` (`10.50.5.10`) / `AD-DC-02` (`10.50.5.11`).',
        initialConstraints:
          'Nie pomijaj weryfikacji grup AD w regułach ISE Authorization Policy ani nie przyznawaj bezwarunkowego dostępu niezweryfikowanym maszynom.'
      },
      stage2Probes: {
        'nac102-probe-ad-diag': {
          label: 'Uruchom ISE Active Directory Runtime Diagnostics i sprawdź `ISE Live Logs` na `ISE-PSN-02`',
          analysis:
            'Kluczowy dowód: na `ISE-PSN-02` wystąpiły dwa powiązane błędy — konto komputera `ISE-PSN-02$` zostało usunięte/rozsynchronizowane (`STATUS_TRUSTED_RELATIONSHIP_FAILURE`), a firewall DC zablokował dynamiczne porty `DCE-RPC` (`TCP 49152–65535`) wymagane przez `lsarpc`/`netlogon`!'
        },
        'nac102-probe-fw-rpc': {
          label: 'Sprawdź odrzucenia na firewallu DC i obecność obiektu `ISE-PSN-02$` w AD',
          analysis:
            'Potwierdzenie: `Get-ADComputer "ISE-PSN-02"` nie zwraca obiektu (usunięty), a firewall blokuje `10.50.10.12 -> 10.50.5.10:49155`.'
        },
        'nac102-probe-crl-check': {
          label: 'Zweryfikuj łączność CRL/OCSP z `ISE-PSN-02`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): weryfikacja certyfikatu kończy się sukcesem (`Authentication Passed`), a odrzucenie następuje dopiero na odpytaniu grup AD (`24405`).'
        },
        'nac102-probe-switch-coa': {
          label: 'Sprawdź `show radius statistics` na przełącznikach dostępowych',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): przełącznik otrzymuje z `ISE-PSN-02` odpowiedź `Access-Reject`/`DenyAccess` wywołaną przez błąd AD `24405`.'
        }
      },
      stage3Hypotheses: {
        'nac102-hyp-1': {
          label: '`ISE-PSN-02` utracił konto komputera w AD (`ISE-PSN-02$`), a firewall DC blokuje ruch `DCE-RPC` (`TCP 135` + `49152–65535`), uniemożliwiając ponowne dołączenie do domeny oraz odpytanie grup AD (`24405`).',
          feedback: 'Potwierdzone dowodami z Etapu 2: `Get-ADComputer` pokazuje brak `ISE-PSN-02$`, firewall odrzuca `TCP 49155`, a ISE loguje `24405`.'
        },
        'nac102-hyp-2': {
          label: 'Rozjazd zegarów NTP między `ISE-PSN-02` i `AD-DC-01` unieważnił bilety Kerberos.',
          feedback: 'Obalone: diagnostyka ISE wykazała wprost `Object Not Found` oraz `RPC_S_SERVER_UNAVAILABLE`, a nie `KRB_AP_ERR_SKEW`.'
        },
        'nac102-hyp-3': {
          label: 'Replikacja ISE PAN usunęła grupy tożsamości `CORP_AD` w całym klastrze.',
          feedback: 'Obalone: `ISE-PSN-01` bez problemu odpytuje te same grupy `CORP_AD`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac102-act-safe': {
            label: 'Zezwól na wymagane porty AD (`53, 88, 135, 389/636, 445, 3268/3269` i `DCE-RPC 49152–65535` lub RPC ALG) z `ISE-PSN-02` do `AD-DC-01/02`, wykonaj **Leave / Rejoin** wyłącznie dla węzła `ISE-PSN-02` w `CORP_AD` i włącz ochronę przed usunięciem dla `ISE-PSN-02$`.',
            feedback: 'Poprawne rozwiązanie: odtwarza kanał RPC oraz ważne konto maszynowe `ISE-PSN-02$` bez osłabiania polityki bezpieczeństwa DC.'
          },
          'nac102-act-disable-ad-check': {
            label: 'Usuń warunki `AD External Groups` z Authorization Policy i autoryzuj stacje po samym certyfikacie.',
            feedback: 'Narusza ograniczenie: wyłącza kontrolę przynależności do grup bezpieczeństwa i kont zablokowanych w AD.'
          },
          'nac102-act-ldap-only': {
            label: 'Zmień `CORP_AD` z AD Join na nieuwierzytelniany LDAP na porcie 389.',
            feedback: 'Niebezpieczne i nieskuteczne: AD odrzuca anonimowe zapytania, psuje wyszukiwanie maszyn/Kerberos/PEAP i przesyła zapytania jawnym tekstem.'
          }
        },
        preconditions: [
          'Użyj dedykowanego konta serwisowego (`svc-ise-join`) z delegacją ograniczoną do `OU=ISE_Computers,DC=corp,DC=example`.',
          'Zaznacz opcję `Protect object from accidental deletion` na wszystkich obiektach komputerowych `ISE-PSN-*` w AD.'
        ],
        riskWarning: 'Nigdy nie usuwaj ani nie nadpisuj `ISE-PSN-01$` podczas naprawy `ISE-PSN-02$` — operację `Leave`/`Join` w GUI ISE wykonaj wyłącznie dla uszkodzonego węzła `ISE-PSN-02`.'
      }
    }
  );

  // 103. nac-sim-peap-cred-guard
  reg(
    'nac-sim-peap-cred-guard',
    {
      title: 'Windows 11 Credential Guard блокує PEAP-MSCHAPv2 SSO та машинно-кешований 802.1X після оновлення ОС',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / Windows 11 Credential Guard / TEAP (RFC 9930)',
      stage1: {
        ticketSummary:
          'Після розгортання базової політики безпеки Windows 11 Enterprise `Virtualization-Based Security` + `Credential Guard` на 600 фінансових ноутбуках усі оновлені пристрої втратили безшовний SSO та кешований машинний `802.1X` (`PEAP-MSCHAPv2`, із вимогою інтерактивного вводу або блокуванням), тоді як старі Windows 10 ще підключаються.',
        reportedTopology:
          'Ноутбуки Windows 11 24H2 -> Catalyst 9300 / C9800 -> `ISE-PSN-01` (Allowed Protocols: лише `PEAP-MSCHAPv2`). У компанії вже розгорнуто PKI Intune/AD CS.',
        initialConstraints:
          'Політика безпеки суворо забороняє вимикати Windows Credential Guard (`LsaCfgFlags=0`) або переводити ноутбуки на MAB.'
      },
      stage2Probes: {
        'nac103-probe-win-event': {
          label: 'Перевірити статус Credential Guard та журнали `Wired-AutoConfig` / `EapHost` на Windows 11',
          analysis:
            'Високосигнальний доказ: Windows Credential Guard ізолює секрети LSA в VBS і архітектурно **блокує кешовані/SSO облікові дані NTLMv1 і MSCHAPv2** (`Event 2002`) — профілі безшовного SSO `PEAP-MSCHAPv2` зриваються або видають запит на ручне введення без збереження (не рекомендуйте вимкнення Credential Guard).'
        },
        'nac103-probe-ise-live': {
          label: 'Перевірити ISE Live Logs і профіль `Allowed Protocols` для Windows 11',
          analysis:
            'Підтвердження: профіль `Default_PEAP_Only` у ISE вимикає `EAP-TLS` і `TEAP` (`RFC 9930` / `RFC 7170`), примушуючи клієнти Windows 11 до `PEAP-MSCHAPv2`, де Credential Guard блокує SSO-автентифікацію (`12508`).'
        },
        'nac103-probe-ad-pwd': {
          label: 'Перевірити пароль користувача напряму через `ADUC` / `test aaa`',
          analysis:
            'Марна проба (+6 хв MTTR): пароль користувача справний; Credential Guard просто забороняє Windows передавати кешовані/SSO облікові дані NTLM для внутрішнього MSCHAPv2.'
        },
        'nac103-probe-switch-dot1x': {
          label: 'Переглянути `show dot1x interface Gi1/0/8 details` на Catalyst 9300',
          analysis:
            'Марна проба (+7 хв MTTR): комутатор прозоро передає кадри EAPoL; обрив відбувається між Windows `EapHost` та ISE всередині тунелю PEAP Phase 2.'
        }
      },
      stage3Hypotheses: {
        'nac103-hyp-1': {
          label: 'Windows 11 Credential Guard навмисно блокує кешовані/SSO облікові дані `PEAP-MSCHAPv2` (`Event 2002`), а в ISE `Allowed Protocols` вимкнені `TEAP` і `EAP-TLS`.',
          feedback: 'Підтверджено доказами Етапу 2: `SecurityServicesRunning` показує Credential Guard (`1`), `EapHost` блокує SSO MSCHAPv2, а ISE дозволяє лише `PEAP-MSCHAPv2`.'
        },
        'nac103-hyp-2': {
          label: 'Windows 11 24H2 вимкнула TLS 1.2, через що зривається TLS 1.3 у ISE.',
          feedback: 'Спростовано: ISE Live Log `12508` підтверджує успішне встановлення тунелю Phase 1 TLS і обрив саме у внутрішньому `EAP-MSCHAPv2`.'
        },
        'nac103-hyp-3': {
          label: 'Комутатор `Gi1/0/x` скидає великі пакети EAPoL.',
          feedback: 'Спростовано: ноутбуки Windows 10 на тих самих портах працюють, а `EapHost` прямо вказав на Credential Guard.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac103-act-safe': {
            label: 'Перевести 802.1X на **TEAP (`RFC 9930` / ISE `RFC 7170` + `RFC 9427`) із внутрішнім EAP-TLS (`EAP-Chaining` машинний + користувацький сертифікат)** або чистий **EAP-TLS**: дозволити `TEAP` і `EAP-TLS` у ISE `Allowed Protocols`, налаштувати Certificate Authentication Profile і розгорнути профіль TEAP/EAP-TLS через Intune/GPO.',
            feedback: 'Правильне детерміністичне рішення: сертифікатний TEAP (`EAP-TLS` усередині тунелю) відновлює безшовне SSO під Windows Credential Guard і усуває вразливості NTLM MSCHAPv2.'
          },
          'nac103-act-disable-cg': {
            label: 'Вимкнути Windows Credential Guard через GPO (`LsaCfgFlags=0`) на фінансових ноутбуках.',
            feedback: 'Порушує обмеження й знижує безпеку: знову відкриває облікові дані LSA до атак pass-the-hash.'
          },
          'nac103-act-mab-laptops': {
            label: 'Додати MAC-адреси всіх 600 ноутбуків до статичного списку обходу MAB.',
            feedback: 'Порушує обмеження: замінює криптографічну автентифікацію 802.1X легко підроблюваними MAC-адресами.'
          }
        },
        preconditions: [
          'Переконайтеся, що Intune SCEP / AD CS уже видав валідні машинні та користувацькі сертифікати (`Client Authentication 1.3.6.1.5.5.7.3.2`) фінансовим ноутбукам.',
          'Перевірте нативну підтримку супліканта Windows 11 TEAP (чи AnyConnect NAM) у пілотному OU перед масовим розгортанням.'
        ],
        riskWarning: 'При використанні TEAP з `EAP-Chaining` явно перевіряйте в ISE Authorization `Network Access:EapChainingResult == User and Machine succeeded`, інакше часткове проходження лише одного методу може потрапити в небажане правило.'
      }
    },
    {
      title: 'Windows 11 Credential Guard blokuje PEAP-MSCHAPv2 SSO i buforowany 802.1X po aktualizacji OS',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / Windows 11 Credential Guard / TEAP (RFC 9930)',
      stage1: {
        ticketSummary:
          'Po wdrożeniu polityki bezpieczeństwa Windows 11 Enterprise `Virtualization-Based Security` + `Credential Guard` na 600 laptopach działu finansów zaktualizowane stacje utraciły bezobsługowe SSO i buforowane uwierzytelnianie maszynowe `802.1X` (`PEAP-MSCHAPv2`, wywołując ręczne monity lub blokady), podczas gdy starsze Windows 10 nadal łączą się poprawnie.',
        reportedTopology:
          'Laptopy Windows 11 24H2 -> Catalyst 9300 / C9800 -> `ISE-PSN-01` (Allowed Protocols: tylko `PEAP-MSCHAPv2`). W środowisku działa już PKI Intune/AD CS.',
        initialConstraints:
          'Polityka bezpieczeństwa surowo zakazuje wyłączania Windows Credential Guard (`LsaCfgFlags=0`) oraz degradacji stacji do MAB.'
      },
      stage2Probes: {
        'nac103-probe-win-event': {
          label: 'Sprawdź stan Credential Guard oraz logi `Wired-AutoConfig` / `EapHost` w Windows 11',
          analysis:
            'Kluczowy dowód: Windows Credential Guard izoluje sekrety LSA w VBS i z założenia **blokuje użycie buforowanych/SSO poświadczeń NTLMv1 i MSCHAPv2** (`Event 2002`) — profile SSO `PEAP-MSCHAPv2` zawodzą lub wyświetlają monity bez możliwości zapisania hasła (nie zalecaj wyłączania Credential Guard).'
        },
        'nac103-probe-ise-live': {
          label: 'Zweryfikuj ISE Live Logs i profil `Allowed Protocols` dla laptopów Windows 11',
          analysis:
            'Potwierdzenie: profil `Default_PEAP_Only` w ISE ma wyłączone `EAP-TLS` i `TEAP` (`RFC 9930` / `RFC 7170`), wymuszając na klientach Windows 11 metodę `PEAP-MSCHAPv2`, dla której Credential Guard blokuje SSO (`12508`).'
        },
        'nac103-probe-ad-pwd': {
          label: 'Przetestuj hasło użytkownika bezpośrednio w `ADUC` / `test aaa`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): hasło domenowe użytkownika jest poprawne; to Credential Guard zabrania systemowi Windows przekazywania buforowanych/SSO poświadczeń NTLM w PEAP-MSCHAPv2.'
        },
        'nac103-probe-switch-dot1x': {
          label: 'Sprawdź `show dot1x interface Gi1/0/8 details` na Catalyst 9300',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): przełącznik poprawnie przekazuje ramki EAPoL; przerwanie następuje między Windows `EapHost` i ISE w fazie 2 tunelu PEAP.'
        }
      },
      stage3Hypotheses: {
        'nac103-hyp-1': {
          label: 'Windows 11 Credential Guard celowo blokuje buforowane/SSO poświadczenia `PEAP-MSCHAPv2` (`Event 2002`), a profil ISE `Allowed Protocols` nie zezwala na `TEAP` ani `EAP-TLS`.',
          feedback: 'Potwierdzone dowodami z Etapu 2: `SecurityServicesRunning` wykazuje aktywny Credential Guard (`1`), `EapHost` blokuje SSO MSCHAPv2, a ISE zezwala wyłącznie na `PEAP-MSCHAPv2`.'
        },
        'nac103-hyp-2': {
          label: 'Windows 11 24H2 wycofał TLS 1.2, przez co zawodzi negocjacja TLS 1.3 z ISE.',
          feedback: 'Obalone: ISE Live Log `12508` potwierdza zestawienie tunelu Phase 1 TLS i przerwanie dopiero w wewnętrznym `EAP-MSCHAPv2`.'
        },
        'nac103-hyp-3': {
          label: 'Porty `Gi1/0/x` na przełączniku odrzucają większe ramki EAPoL.',
          feedback: 'Obalone: laptopy Windows 10 na tych samych portach działają, a `EapHost` wprost wskazał Credential Guard.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac103-act-safe': {
            label: 'Przeprowadź migrację 802.1X na **TEAP (`RFC 9930` / ISE `RFC 7170` + `RFC 9427`) z wewnętrznym EAP-TLS (`EAP-Chaining` maszyna + użytkownik)** lub czysty **EAP-TLS**: włącz `TEAP` i `EAP-TLS` w ISE `Allowed Protocols`, skonfiguruj Certificate Authentication Profile oraz wdróż profil TEAP/EAP-TLS przez Intune/GPO.',
            feedback: 'Poprawne rozwiązanie: certyfikatowy TEAP (z wewnętrznym `EAP-TLS`) przywraca bezobsługowe SSO pod Windows Credential Guard, zachowuje łańcuchowanie maszyna+użytkownik i eliminuje ryzyko NTLM MSCHAPv2.'
          },
          'nac103-act-disable-cg': {
            label: 'Wyłącz Windows Credential Guard przez GPO (`LsaCfgFlags=0`) na laptopach finansów.',
            feedback: 'Narusza ograniczenie i obniża bezpieczeństwo: ponownie naraża poświadczenia LSA na kradzież skrótów i pass-the-hash.'
          },
          'nac103-act-mab-laptops': {
            label: 'Wpisz adresy MAC wszystkich 600 laptopów do statycznej grupy MAB.',
            feedback: 'Narusza ograniczenie: zastępuje silne kryptograficzne uwierzytelnianie 802.1X adresami MAC łatwymi do sfałszowania.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy Intune SCEP / AD CS dostarczyły już ważne certyfikaty maszyny i użytkownika (`Client Authentication 1.3.6.1.5.5.7.3.2`) na stacje działu finansów.',
          'Przetestuj natywny suplikant TEAP w Windows 11 (lub AnyConnect NAM) w pilotażowej jednostce OU przed masowym wdrożeniem.'
        ],
        riskWarning: 'Przy wdrożeniu TEAP z `EAP-Chaining` reguły ISE Authorization muszą jawnie wymagać `Network Access:EapChainingResult == User and Machine succeeded`, aby częściowy sukces jednej metody nie aktywował niechcianej reguły zapasowej.'
      }
    }
  );

  // 104. nac-sim-eaptls-san-eku
  reg(
    'nac-sim-eaptls-san-eku',
    {
      title: 'ISE відхиляє EAP-TLS: хибний SAN UPN і відсутній Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / X.509 PKI / EAP-TLS',
      stage1: {
        ticketSummary:
          'Новий шаблон сертифіката Intune SCEP (`Corp-Laptop-2026`) розгорнули на 150 інженерних MacBook і Windows-ноутбуках. Кожен пристрій із новим сертифікатом отримує відмову в `EAP-TLS` на ISE, тоді як ноутбуки зі старим шаблоном PKI підключаються без помилок.',
        reportedTopology:
          'Ноутбуки Intune SCEP -> `C9300` / `C9800` -> `ISE-PSN-01` (`Cert_Auth_Profile`, привʼязаний до `CORP_AD`).',
        initialConstraints:
          'Не вимикайте в ISE перевірку `Extended Key Usage` та не повертайте ноутбуки до PEAP-MSCHAPv2.'
      },
      stage2Probes: {
        'nac104-probe-ise-cert-err': {
          label: 'Переглянути деталі відмов EAP-TLS у ISE Live Logs та `Certificate Authentication Profile`',
          analysis:
            'Високосигнальний доказ: у новому шаблоні Intune SCEP виявлено два дефекти X.509 — відсутній EKU `Client Authentication (1.3.6.1.5.5.7.3.2)` (`12518`) та в полі `SAN` замість `userPrincipalName`/`dNSName` передається Intune UUID URI (`22057` Subject not found).'
        },
        'nac104-probe-openssl-cert': {
          label: 'Перевірити розширення X.509 (`EKU` і `SAN`) експортованого проблемного SCEP-сертифіката',
          analysis:
            'Підтвердження: `openssl x509` прямо показує хибний `Code Signing (1.3.6.1.5.5.7.3.3)` замість `Client Authentication` та `URI:IntuneDeviceId://...` замість SAN для пошуку в AD.'
        },
        'nac104-probe-ise-eap-cert': {
          label: 'Перевірити дату завершення серверного EAP-сертифіката ISE',
          analysis:
            'Марна проба (+6 хв MTTR): ноутбуки зі старим шаблоном успішно проходять автентифікацію з тим самим серверним сертифікатом ISE.'
        },
        'nac104-probe-c9300-mab': {
          label: 'Перевірити відкат на MAB на порту `Gi1/0/15` для інженерного ноутбука',
          analysis:
            'Марна проба (+7 хв MTTR): MAB не діагностує розширення EKU чи SAN клієнтського X.509 сертифіката.'
        }
      },
      stage3Hypotheses: {
        'nac104-hyp-1': {
          label: 'Новий шаблон Intune SCEP не містить EKU `Client Authentication (1.3.6.1.5.5.7.3.2)` і записує в SAN Intune UUID URI замість узгодженого з AD `UPN`/`dNSName`, через що ISE відхиляє EAP-TLS (`12518` / `22057`).',
          feedback: 'Підтверджено доказами Етапу 2: `openssl x509` показує `Code Signing` EKU та `URI:IntuneDeviceId`, що збігається з кодами ISE `12518` і `22057`.'
        },
        'nac104-hyp-2': {
          label: 'У сховищі `Trusted Certificates` ISE відсутній Enterprise Root CA.',
          feedback: 'Спростовано: старі сертифікати від того ж Root CA приймаються без помилок.'
        },
        'nac104-hyp-3': {
          label: 'Catalyst 9300 обрізав клієнтський TLS-сертифікат.',
          feedback: 'Спростовано: ISE прочитав розширення сертифіката й зафіксував `12518`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac104-act-safe': {
            label: 'Оновити шаблон Intune SCEP і шаблон AD CS, додавши EKU `Client Authentication (1.3.6.1.5.5.7.3.2)` та SAN `UPN ({{UserPrincipalName}})` / `DNS={{FullyQualifiedDomainName}}`, налаштувати ISE `Certificate Authentication Profile` (`SAN` + `CORP_AD`) і перевипустити сертифікати.',
            feedback: 'Правильне детерміністичне рішення: відповідає вимогам RFC 5216 / ISE щодо TLS client-auth EKU та відновлює точне зіставлення з AD.'
          },
          'nac104-act-skip-binary': {
            label: 'Вимкнути звірку з AD у `Certificate Authentication Profile` й дозволити сертифікати `Code Signing`.',
            feedback: 'Порушує обмеження: OpenSSL у ISE все одно не прийме `Code Signing` для TLS Client Auth, а пропуск перевірки AD допускатиме звільнених користувачів.'
          },
          'nac104-act-revert-peap': {
            label: 'Повернути інженерні ноутбуки назад на `PEAP-MSCHAPv2`.',
            feedback: 'Порушує обмеження: повертає ризики паролів/NTLM та блокує SSO/кешовані облікові дані на хостах із Credential Guard.'
          }
        },
        preconditions: [
          'Перевірте права шаблону AD CS SCEP/NDES і поля `SAN` (`userPrincipalName` для користувачів, `dNSName` для машин у домені) перед розгортанням профілю Intune.',
          'Для хмарних пристроїв лише в Entra ID без локальних обʼєктів AD налаштуйте ISE `REST ID Store` / `Entra ID` API замість бінарного порівняння в on-prem AD.'
        ],
        riskWarning: 'Не відкликайте помилкові SCEP-сертифікати завчасно, якщо на пристроях ще діє попередній резервний сертифікат — спершу випустіть виправлений профіль, а вже потім відкликайте старий шаблон.'
      }
    },
    {
      title: 'ISE odrzuca EAP-TLS: błędny SAN UPN i brak EKU Client Authentication (`1.3.6.1.5.5.7.3.2`)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / X.509 PKI / EAP-TLS',
      stage1: {
        ticketSummary:
          'Nowy szablon certyfikatu Intune SCEP (`Corp-Laptop-2026`) wdrożono na 150 laptopach MacBook i Windows działu inżynieryjnego. Każde urządzenie z nowym certyfikatem otrzymuje odmowę `EAP-TLS` w ISE, podczas gdy laptopy ze starszym szablonem PKI łączą się poprawnie.',
        reportedTopology:
          'Laptopy Intune SCEP -> `C9300` / `C9800` -> `ISE-PSN-01` (`Cert_Auth_Profile` połączony z `CORP_AD`).',
        initialConstraints:
          'Nie wyłączaj w ISE wymuszania `Extended Key Usage` ani nie cofaj stacji do PEAP-MSCHAPv2.'
      },
      stage2Probes: {
        'nac104-probe-ise-cert-err': {
          label: 'Sprawdź szczegóły błędów EAP-TLS w ISE Live Logs oraz `Certificate Authentication Profile`',
          analysis:
            'Kluczowy dowód: nowy szablon Intune SCEP zawiera dwie wady X.509 — brakuje EKU `Client Authentication (1.3.6.1.5.5.7.3.2)` (`12518`), a pole `SAN` zamiast `userPrincipalName`/`dNSName` przekazuje Intune UUID URI (`22057` Subject not found).'
        },
        'nac104-probe-openssl-cert': {
          label: 'Zrzuć rozszerzenia X.509 (`EKU` i `SAN`) wyeksportowanego wadliwego certyfikatu SCEP',
          analysis:
            'Potwierdzenie: `openssl x509` wykazuje wprost błędny `Code Signing (1.3.6.1.5.5.7.3.3)` zamiast `Client Authentication` oraz `URI:IntuneDeviceId://...` zamiast SAN pasującego do AD.'
        },
        'nac104-probe-ise-eap-cert': {
          label: 'Sprawdź datę ważności certyfikatu serwera EAP w ISE',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): laptopy ze starszym szablonem uwierzytelniają się poprawnie wobec tego samego certyfikatu serwera ISE.'
        },
        'nac104-probe-c9300-mab': {
          label: 'Przetestuj fallback MAB na porcie `Gi1/0/15` dla laptopa inżynierskiego',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): MAB nie diagnozuje pól EKU ani SAN certyfikatu klienckiego X.509.'
        }
      },
      stage3Hypotheses: {
        'nac104-hyp-1': {
          label: 'Nowy szablon Intune SCEP nie ma EKU `Client Authentication (1.3.6.1.5.5.7.3.2)` i wpisuje w SAN UUID URI Intune zamiast dopasowanego do AD `UPN`/`dNSName`, przez co ISE odrzuca EAP-TLS (`12518` / `22057`).',
          feedback: 'Potwierdzone dowodami z Etapu 2: `openssl x509` pokazuje `Code Signing` EKU i `URI:IntuneDeviceId`, zgodnie z błędami ISE `12518` i `22057`.'
        },
        'nac104-hyp-2': {
          label: 'W `Trusted Certificates` ISE brakuje Enterprise Root CA.',
          feedback: 'Obalone: stacje posiadające starszy certyfikat od tego samego Root CA łączą się bez przeszkód.'
        },
        'nac104-hyp-3': {
          label: 'Catalyst 9300 usunął wiadomość TLS ClientCertificate.',
          feedback: 'Obalone: ISE zdekodował rozszerzenia certyfikatu i zaraportował `12518`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac104-act-safe': {
            label: 'Popraw szablon Intune SCEP i AD CS o `Client Authentication (1.3.6.1.5.5.7.3.2)` EKU oraz SAN `UPN ({{UserPrincipalName}})` / `DNS={{FullyQualifiedDomainName}}`, uzgodnij ISE `Certificate Authentication Profile` (`SAN` + `CORP_AD`) i wydaj odnowione certyfikaty.',
            feedback: 'Poprawne rozwiązanie: spełnia wymogi RFC 5216 / ISE dla TLS client-auth EKU oraz przywraca jednoznaczne mapowanie certyfikatu w AD.'
          },
          'nac104-act-skip-binary': {
            label: 'Wyłącz weryfikację w AD w `Certificate Authentication Profile` i akceptuj certyfikaty `Code Signing`.',
            feedback: 'Narusza ograniczenie: OpenSSL w ISE nadal odrzuci `Code Signing` przy uwierzytelnianiu klienta TLS, a brak kontroli AD dopuści wyłączone konta.'
          },
          'nac104-act-revert-peap': {
            label: 'Cofnij laptopy inżynierów z powrotem na `PEAP-MSCHAPv2`.',
            feedback: 'Narusza ograniczenie: przywraca ryzyko haseł/NTLM i blokuje SSO/buforowane poświadczenia przy Credential Guard.'
          }
        },
        preconditions: [
          'Sprawdź uprawnienia szablonu AD CS SCEP/NDES i atrybuty `SAN` (`userPrincipalName` dla użytkowników, `dNSName` dla maszyn w domenie) przed wdrożeniem profilu Intune.',
          'Dla maszyn wyłącznie chmurowych Entra ID bez kont w lokalnym AD skonfiguruj w ISE `REST ID Store` / `Entra ID` zamiast porównania binarnego AD.'
        ],
        riskWarning: 'Nie odwołuj błędnych certyfikatów SCEP przedwcześnie, jeśli stacje mają jeszcze ważny certyfikat zapasowy — najpierw wdróż poprawiony profil SCEP, a dopiero później wycofaj wadliwy szablon.'
      }
    }
  );

  // 105. nac-sim-crl-ocsp-outage
  reg(
    'nac-sim-crl-ocsp-outage',
    {
      title: 'Недосяжний CRL / OCSP Responder блокує та валить усі EAP-TLS зʼєднання у кластері ISE',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / PKI CRL & OCSP',
      stage1: {
        ticketSummary:
          'Після міграції вебсерверів у DMZ, де помилково вимкнули `http://pki.corp.example`, кожна спроба входу `EAP-TLS` на всіх 4 вузлах ISE PSN зависає на 15–20 секунд і завершується відмовою (`Authentication Failed`), спричиняючи шторм повторних підключень.',
        reportedTopology:
          'Корпоративні ноутбуки -> Catalyst 9300/C9800 -> `ISE-PSN-01..04` -> `http://pki.corp.example/ocsp` та `http://pki.corp.example/crl/corp-subca.crl` (недосяжні).',
        initialConstraints:
          'Не вимикайте назавжди перевірку відкликання сертифікатів (`CRL`/`OCSP`) для продукційного `EAP-TLS`.'
      },
      stage2Probes: {
        'nac105-probe-ise-crl-logs': {
          label: 'Перевірити ISE Live Logs (`12516`) і статус завантаження OCSP/CRL у `Trusted Certificates`',
          analysis:
            'Високосигнальний доказ: через зупинку `http://pki.corp.example`, протермінований кеш CRL і жорстку політику `hard-fail` у ISE кожне TLS-рукостискання чекає HTTP-таймауту ~15 с і падає з кодом `12516` (`Status Unknown`), провокуючи шторм повторів.'
        },
        'nac105-probe-curl-pki': {
          label: 'Перевірити HTTP-досяжність URL CDP і OCSP безпосередньо з консолі ISE PSN',
          analysis:
            'Підтвердження: підключення до `10.50.80.25:80` (`pki.corp.example`) завершується таймаутом через вимкнений VIP.'
        },
        'nac105-probe-ad-diag': {
          label: 'Запустити Active Directory Diagnostics на `ISE-PSN-01`',
          analysis:
            'Марна проба (+6 хв MTTR): AD працює справно; TLS-обмін зривається ще на перевірці відкликання X.509 (`12516`).'
        },
        'nac105-probe-radius-timers': {
          label: 'Збільшити `radius-server timeout` на Catalyst 9300 з 5 с до 30 с',
          analysis:
            'Марна проба (+8 хв MTTR): збільшення таймерів на комутаторі лише подовжує чергу очікування, доки `pki.corp.example` лежить.'
        }
      },
      stage3Hypotheses: {
        'nac105-hyp-1': {
          label: 'Сервер `http://pki.corp.example` (`10.50.80.25:80`) недосяжний, а кешовані CRL закінчилися за ввімкненої жорсткої перевірки відкликання (`hard-fail`), через що кожен EAP-TLS висить ~15 с і падає (`12516`).',
          feedback: 'Підтверджено доказами Етапу 2: `curl` ловить таймаут на `10.50.80.25:80`, а ISE логує `12516` (`15,240 ms`).'
        },
        'nac105-hyp-2': {
          label: 'Хтось навмисно відкликав сертифікат Enterprise Issuing Sub-CA.',
          feedback: 'Спростовано: ISE не отримав відповіді `Revoked`, а саме таймаут зʼєднання (`Status Unknown`).'
        },
        'nac105-hyp-3': {
          label: 'Реплікація ISE PAN зависла між вузлами PSN.',
          feedback: 'Спростовано: усі 4 PSN однаково не можуть звʼязатися з `http://pki.corp.example`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac105-act-safe': {
            label: 'Негайно відновити VIP `http://pki.corp.example` (`10.50.80.25:80`) із дійсним підписаним `.crl` та OCSP-відповідачем, вручну натиснути `Download CRL` у `Trusted Certificates` для `Corp-Issuing-SubCA`, перевірити відновлення `<200ms` EAP-TLS та налаштувати надійний порядок `CRL cache + OCSP fallback`.',
            feedback: 'Правильне детерміністичне рішення: відновлює авторитетну перевірку відкликання PKI без ослаблення безпеки та знімає шторм повторних TLS-запитів.'
          },
          'nac105-act-disable-revocation': {
            label: 'Вимкнути перевірку CRL та OCSP назавжди в налаштуваннях `Corp-Issuing-SubCA` у ISE.',
            feedback: 'Порушує обмеження: повністю позбавляє мережу можливості блокувати вкрадені чи відкликані сертифікати.'
          },
          'nac105-act-https-cdp': {
            label: 'Змінити URL CDP/AIA у вже виданих сертифікатах з `http://` на `https://pki.corp.example` без перевипуску.',
            feedback: 'Неможливо та ламає RFC 5280: розширення всередині вже підписаних X.509 незмінні, а `https://` CDP спричиняє циклічні TLS-петлі.'
          }
        },
        preconditions: [
          'Перевірте через `openssl crl -in corp-subca.crl -inform DER -noout -text`, що відновлений CRL підписаний Sub-CA і має дійсний `NextUpdate` у майбутньому.',
          'Переконайтеся, що PSN звертаються до `pki.corp.example` напряму без забутих проксі.'
        ],
        riskWarning: 'Під час активного шторму EAP-TLS можна тимчасово з узгодженим інцидент-квитком ослабити `Reject if OCSP/CRL unreachable` лише на хвилини відновлення `pki.corp.example`, і негайно повернути `hard-fail` після завантаження CRL.'
      }
    },
    {
      title: 'Nieosiągalny serwer CRL / OCSP blokuje i przerywa wszystkie sesje EAP-TLS w klastrze ISE',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / PKI CRL & OCSP',
      stage1: {
        ticketSummary:
          'Po migracji serwerów WWW w strefie DMZ, podczas której omyłkowo wyłączono `http://pki.corp.example`, każde logowanie `EAP-TLS` na wszystkich 4 węzłach ISE PSN zawiesza się na 15–20 sekund i kończy błędem (`Authentication Failed`), wywołując burzę ponownych prób połączenia.',
        reportedTopology:
          'Laptopy korporacyjne -> Catalyst 9300/C9800 -> `ISE-PSN-01..04` -> `http://pki.corp.example/ocsp` i `http://pki.corp.example/crl/corp-subca.crl` (nieosiągalne).',
        initialConstraints:
          'Nie wyłączaj na stałe sprawdzania unieważnień certyfikatów (`CRL`/`OCSP`) w produkcyjnym zaufaniu `EAP-TLS`.'
      },
      stage2Probes: {
        'nac105-probe-ise-crl-logs': {
          label: 'Sprawdź ISE Live Logs (`12516`) oraz status pobierania OCSP/CRL w `Trusted Certificates`',
          analysis:
            'Kluczowy dowód: przez awarię `http://pki.corp.example`, wygasłą pamięć podręczną CRL oraz rygorystyczną politykę `hard-fail` w ISE każdy handshake TLS czeka ~15 s na timeout HTTP i odpada z błędem `12516` (`Status Unknown`), napędzając burzę retransmisji.'
        },
        'nac105-probe-curl-pki': {
          label: 'Zweryfikuj osiągalność HTTP adresów CDP i OCSP bezpośrednio z CLI ISE PSN',
          analysis:
            'Potwierdzenie: połączenie do `10.50.80.25:80` (`pki.corp.example`) kończy się przekroczeniem limitu czasu z powodu wyłączonego VIP.'
        },
        'nac105-probe-ad-diag': {
          label: 'Uruchom Active Directory Diagnostics na `ISE-PSN-01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): AD działa poprawnie; sesja TLS zatrzymuje się na etapie sprawdzania unieważnień X.509 (`12516`).'
        },
        'nac105-probe-radius-timers': {
          label: 'Zwiększ `radius-server timeout` na Catalyst 9300 z 5 s do 30 s',
          analysis:
            'Nieprzydatny krok (+8 min MTTR): wydłużenie timeoutów na przełączniku jedynie wydłuża kolejki, dopóki `pki.corp.example` nie odpowiada.'
        }
      },
      stage3Hypotheses: {
        'nac105-hyp-1': {
          label: 'Serwer `http://pki.corp.example` (`10.50.80.25:80`) jest nieosiągalny, a zbuforowane listy CRL wygasły przy włączonej polityce `hard-fail`, co blokuje każdy EAP-TLS na ~15 s i odrzuca klientów (`12516`).',
          feedback: 'Potwierdzone dowodami z Etapu 2: `curl` zwraca timeout do `10.50.80.25:80`, a ISE loguje `12516` (`15,240 ms`).'
        },
        'nac105-hyp-2': {
          label: 'Ktoś celowo unieważnił certyfikat Enterprise Issuing Sub-CA.',
          feedback: 'Obalone: ISE nie otrzymał statusu `Revoked`, lecz całkowity brak połączenia (`Status Unknown`).'
        },
        'nac105-hyp-3': {
          label: 'Replikacja ISE PAN zamarła pomiędzy węzłami PSN.',
          feedback: 'Obalone: wszystkie 4 PSN identycznie nie potrafią połączyć się z `http://pki.corp.example`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac105-act-safe': {
            label: 'Natychmiast przywróć VIP `http://pki.corp.example` (`10.50.80.25:80`) z aktualnym podpisanym `.crl` i responderem OCSP, kliknij `Download CRL` w `Trusted Certificates` dla `Corp-Issuing-SubCA`, potwierdź czasy EAP-TLS `<200ms` oraz ustaw odporną kolejność `CRL cache + OCSP fallback`.',
            feedback: 'Poprawne rozwiązanie: odtwarza autorytatywną kontrolę unieważnień PKI bez obniżania bezpieczeństwa i natychmiast wygasza burzę ponownych prób TLS.'
          },
          'nac105-act-disable-revocation': {
            label: 'Odznacz na stałe sprawdzanie CRL oraz OCSP w `Corp-Issuing-SubCA` w ISE.',
            feedback: 'Narusza ograniczenie: całkowicie wyłącza wykrywanie skradzionych lub odwołanych certyfikatów.'
          },
          'nac105-act-https-cdp': {
            label: 'Zmień adresy CDP/AIA z `http://` na `https://pki.corp.example` w istniejących certyfikatach bez ich ponownego wystawiania.',
            feedback: 'Niewykonalne i niezgodne z RFC 5280: osadzone pola w podpisanych certyfikatach są niezmienne, a `https://` CDP tworzy zapętlone zależności TLS.'
          }
        },
        preconditions: [
          'Zweryfikuj poleceniem `openssl crl -in corp-subca.crl -inform DER -noout -text`, czy przywracana lista CRL ma ważny podpis Sub-CA i przyszły `NextUpdate`.',
          'Upewnij się, że węzły ISE PSN łączą się z `pki.corp.example` bezpośrednio bez zbędnych blokad proxy.'
        ],
        riskWarning: 'W trakcie ostrej burzy EAP-TLS można w ramach zatwierdzonego obejścia awaryjnego na kilka minut przywracania `pki.corp.example` złagodzić `hard-fail`, a natychmiast po pobraniu CRL przywrócić pełne egzekwowanie.'
      }
    }
  );
})();
