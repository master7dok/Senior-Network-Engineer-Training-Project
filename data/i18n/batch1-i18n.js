// Localized Batch 1 additions across core-engineering, aruba, palo-alto, fortinet, cloud, and cloud-native
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, YAML/JSON snippets, protocol names, and industry acronyms remain strictly in English.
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

  for (const vendorId of ['core-engineering', 'aruba', 'palo-alto', 'fortinet', 'cloud', 'cloud-native']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

  const setVendorMeta = (vendorId, ukMeta, plMeta) => {
    Object.assign(ensureVendor('uk', vendorId), ukMeta);
    Object.assign(ensureVendor('pl', vendorId), plMeta);
  };

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // VENDOR METADATA: cloud-native
  // =========================================================================
  setVendorMeta(
    'cloud-native',
    {
      name: 'Kubernetes, Cilium та Network SRE',
      tagline: 'Шляхи пакетів Linux CNI, kube-proxy/Gateway API, Cilium eBPF/BGP/Hubble, Calico MTU та Network SRE',
      versionFocus: 'Kubernetes 1.32+ · Gateway API v1.2 · Cilium 1.16/1.17 eBPF · Calico 3.29 · Network SRE (2026–2027)'
    },
    {
      name: 'Kubernetes, Cilium i Network SRE',
      tagline: 'Ścieżki pakietów Linux CNI, kube-proxy/Gateway API, Cilium eBPF/BGP/Hubble, Calico MTU oraz Network SRE',
      versionFocus: 'Kubernetes 1.32+ · Gateway API v1.2 · Cilium 1.16/1.17 eBPF · Calico 3.29 · Network SRE (2026–2027)'
    }
  );

  // =========================================================================
  // CATEGORIES (6)
  // =========================================================================
  regCat(
    'core-engineering',
    'transport-ipv6-protocols',
    {
      name: 'Транспортні протоколи (TCP/QUIC) та корпоративний IPv6',
      summary: 'Глибока механіка транспорту (TCP FSM, масштабування вікна RFC 7323, SACK, CUBIC проти BBR, QUIC/HTTP3 через UDP/443) та архітектури переходу на IPv6 (NAT64/DNS64, 464XLAT, Happy Eyeballs v2).'
    },
    {
      name: 'Protokoły transportowe (TCP/QUIC) i korporacyjny IPv6',
      summary: 'Głęboka mechanika warstwy transportowej (TCP FSM, skalowanie okna RFC 7323, SACK, CUBIC vs BBR, QUIC/HTTP3 po UDP/443) oraz architektury migracji do IPv6 (NAT64/DNS64, 464XLAT, Happy Eyeballs v2).'
    }
  );

  regCat(
    'core-engineering',
    'ot-ics-industrial-networking',
    {
      name: 'Промислові мережі та безпека OT / ICS',
      summary: 'Оборонна промислова мережева архітектура: Purdue / ISA-95 та зони й канали IEC 62443 (Zones & Conduits), PROFINET проти OPC UA та EtherNet/IP, керування віддаленим доступом підрядників і пасивний brownfield NAC.'
    },
    {
      name: 'Sieci przemysłowe i bezpieczeństwo OT / ICS',
      summary: 'Defensywna architektura sieci przemysłowych: model Purdue / ISA-95 oraz strefy i kanały IEC 62443 (Zones & Conduits), PROFINET vs OPC UA vs EtherNet/IP, nadzór zdalnego dostępu dostawców i pasywny NAC w środowiskach brownfield.'
    }
  );

  regCat(
    'aruba',
    'aruba-sdwan',
    {
      name: 'Aruba EdgeConnect SD-WAN (Silver Peak)',
      summary: 'Корпоративний SD-WAN HPE Aruba Networking EdgeConnect: Business Intent Overlays, Path Conditioning (FEC/POC), Orchestrator та локальний вихід у Internet/SaaS.'
    },
    {
      name: 'Aruba EdgeConnect SD-WAN (Silver Peak)',
      summary: 'Korporacyjny SD-WAN HPE Aruba Networking EdgeConnect: Business Intent Overlays, Path Conditioning (FEC/POC), Orchestrator oraz lokalne wyjście do Internet/SaaS.'
    }
  );

  regCat(
    'cloud',
    'cloud-architecture-connectivity',
    {
      name: 'Хмарна та мультихмарна мережева архітектура',
      summary: 'Корпоративна маршрутизація AWS, Azure і мультихмарних середовищ: Inspection VPC із TGW/GWLB, Azure Virtual WAN та ExpressRoute, Route Server, а також Split-DNS і FinOps.'
    },
    {
      name: 'Architektura sieci chmurowych i multicloud',
      summary: 'Korporacyjny routing w AWS, Azure i środowiskach multicloud: Inspection VPC z TGW/GWLB, Azure Virtual WAN i ExpressRoute, Route Server oraz Split-DNS / FinOps.'
    }
  );

  regCat(
    'cloud-native',
    'k8s-cilium-networking',
    {
      name: 'Площини даних Kubernetes, Cilium eBPF і Calico',
      summary: 'Глибока пересилка пакетів ядра Linux від мережевих просторів імен Pod через пари veth, kube-proxy iptables/IPVS/nftables, Gateway API, Cilium eBPF/BGP/Hubble та інженерію MTU для інкапсуляції Calico.'
    },
    {
      name: 'Płaszczyzny danych Kubernetes, Cilium eBPF i Calico',
      summary: 'Głębokie przekazywanie pakietów w jądrze Linux od przestrzeni nazw sieciowych Pod przez pary veth, kube-proxy iptables/IPVS/nftables, Gateway API, Cilium eBPF/BGP/Hubble oraz inżynierię MTU enkapsulacji Calico.'
    }
  );

  regCat(
    'cloud-native',
    'network-sre-reliability',
    {
      name: 'Network SRE, надійність і беззвинувачувальний RCA',
      summary: 'Кількісна інженерія надійності корпоративних і хмарних мереж: SLI, SLO, SLA, оповіщення за швидкістю вичерпання Error Budget, Change Failure Rate, Four Golden Signals і беззвинувачувальні постмортеми.'
    },
    {
      name: 'Network SRE, niezawodność i bezobwiniające RCA',
      summary: 'Ilościowa inżynieria niezawodności sieci korporacyjnych i chmurowych: SLI, SLO, SLA, alertowanie tempa zużycia Error Budget, Change Failure Rate, Four Golden Signals oraz bezobwiniające przeglądy poincydentowe.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (14)
  // =========================================================================
  regSub(
    'core-engineering',
    'ospfv3-ipv6-routing',
    {
      name: 'Address Families OSPFv3 та проєктування IPv6 IGP',
      summary: 'OSPFv3 RFC 5340 Link/Intra-Area-Prefix LSA, RFC 5838 Address Families, link-local наступні переходи FE80, придушення префіксів та сумаризація NSSA.'
    },
    {
      name: 'Address Families OSPFv3 i projektowanie IPv6 IGP',
      summary: 'OSPFv3 RFC 5340 Link/Intra-Area-Prefix LSA, RFC 5838 Address Families, następne przeskoki link-local FE80, tłumienie prefiksów oraz sumaryzacja NSSA.'
    }
  );

  regSub(
    'core-engineering',
    'tcp-quic-transport',
    {
      name: 'Керування перевантаженням TCP, транспорт QUIC і HTTP/3',
      summary: 'Переходи станів TCP, черги SYN/Accept, опції RFC 7323/2018, CUBIC проти BBR, Fast Retransmit проти RTO, QUIC RFC 9000 та компроміси інспекції NGFW.'
    },
    {
      name: 'Kontrola przeciążenia TCP, transport QUIC i HTTP/3',
      summary: 'Przejścia stanów TCP, kolejki SYN/Accept, opcje RFC 7323/2018, CUBIC vs BBR, Fast Retransmit vs RTO, QUIC RFC 9000 oraz kompromisy inspekcji NGFW.'
    }
  );

  regSub(
    'core-engineering',
    'ipv6-transition-nat64',
    {
      name: 'Корпоративний перехід на IPv6, NAT64/DNS64 і 464XLAT',
      summary: 'Операційний борг Dual-Stack проти мереж лише з IPv6 із NAT64/DNS64 (RFC 6146/6147), 464XLAT (RFC 6877), PREF64 і Happy Eyeballs v2 (RFC 8305).'
    },
    {
      name: 'Korporacyjna migracja do IPv6, NAT64/DNS64 i 464XLAT',
      summary: 'Dług operacyjny Dual-Stack vs sieci wyłącznie IPv6 z NAT64/DNS64 (RFC 6146/6147), 464XLAT (RFC 6877), PREF64 oraz Happy Eyeballs v2 (RFC 8305).'
    }
  );

  regSub(
    'core-engineering',
    'purdue-iec62443-architecture',
    {
      name: 'Зони й канали Purdue / IEC 62443 та оборонне керування OT',
      summary: 'Глибокоешелонований захист промислових середовищ: рівні Purdue, зони й канали IEC 62443, промислові протоколи, DMZ для віддаленого доступу та пасивний онбординг brownfield.'
    },
    {
      name: 'Strefy i kanały Purdue / IEC 62443 oraz defensywne zarządzanie OT',
      summary: 'Obrona warstwowa dla środowisk przemysłowych: poziomy Purdue, strefy i kanały IEC 62443, protokoły przemysłowe, DMZ zdalnego dostępu i pasywne wdrażanie brownfield.'
    }
  );

  regSub(
    'aruba',
    'warehouse-industrial-rf',
    {
      name: 'Інженерія RF для складів і виробництва (Ekahau та 6 GHz AFC)',
      summary: 'Проєктування RF для складів із високими стелями, загасання в стелажах, спрямовані патч-антени, обстеження Ekahau, роумінг AGV та 6 GHz AFC Standard Power.'
    },
    {
      name: 'Inżynieria RF dla magazynów i produkcji (Ekahau i 6 GHz AFC)',
      summary: 'Projektowanie RF dla hal wysokiego składowania, tłumienie regałów, kierunkowe anteny panelowe, pomiary Ekahau, roaming AGV oraz 6 GHz AFC Standard Power.'
    }
  );

  regSub(
    'aruba',
    'edgeconnect-architecture',
    {
      name: 'Business Intent Overlays, Path Conditioning і локальний вихід',
      summary: 'Оверлейна архітектура EdgeConnect VXOA/ECOS, Forward Error Correction (FEC), Packet Order Correction (POC), шаблони Orchestrator і вихід у SSE.'
    },
    {
      name: 'Business Intent Overlays, Path Conditioning i Breakout',
      summary: 'Architektura nakładkowa EdgeConnect VXOA/ECOS, Forward Error Correction (FEC), Packet Order Correction (POC), szablony Orchestrator i wyjście do SSE.'
    }
  );

  regSub(
    'palo-alto',
    'policy-zone-nat-progression',
    {
      name: 'Порядок оцінки політик, проєктування зон і NAT',
      summary: 'Послідовність перегляду політик PAN-OS рівня Intermediate-to-Senior, семантика Pre-NAT IP / Post-NAT Destination Zone, а також Source/Destination/Bidirectional/U-Turn NAT.'
    },
    {
      name: 'Ewaluacja polityk, projektowanie stref i kolejność NAT',
      summary: 'Kolejność przeszukiwania polityk PAN-OS na poziomie mid/senior, semantyka Pre-NAT IP / Post-NAT Destination Zone oraz Source/Destination/Bidirectional/U-Turn NAT.'
    }
  );

  regSub(
    'palo-alto',
    'threat-dns-wildfire',
    {
      name: 'Security Profile Groups, DNS Security та WildFire',
      summary: 'Архітектура профілів Content-ID, дії Threat Prevention, DNS Security sinkholing, вердикти WildFire та суворе керування винятками щодо хибних спрацювань.'
    },
    {
      name: 'Security Profile Groups, DNS Security i WildFire',
      summary: 'Architektura profili Content-ID, akcje Threat Prevention, sinkholing DNS Security, werdykty WildFire oraz rygorystyczne zarządzanie wyjątkami fałszywych alarmów.'
    }
  );

  regSub(
    'fortinet',
    'ot-iec62443-segmentation',
    {
      name: 'Промислова безпека OT / IEC 62443 та NIS2',
      summary: 'Промислова сегментація OT, зони й канали Purdue, Virtual Patching IPS і готовність до аудиту NIS2 на FortiGate.'
    },
    {
      name: 'Bezpieczeństwo OT / IEC 62443 i NIS2',
      summary: 'Przemysłowa segmentacja OT, strefy i kanały Purdue, Virtual Patching IPS oraz gotowość do audytu NIS2 na FortiGate.'
    }
  );

  regSub(
    'cloud',
    'aws-transit-inspection',
    {
      name: 'Архітектура інспекції AWS Transit Gateway і GWLB',
      summary: 'Централізоване проєктування AWS Inspection VPC із використанням Transit Gateway Appliance Mode, Gateway Load Balancer (Geneve UDP/6081) і PrivateLink.'
    },
    {
      name: 'Architektura inspekcji AWS Transit Gateway i GWLB',
      summary: 'Scentralizowany projekt AWS Inspection VPC z wykorzystaniem Transit Gateway Appliance Mode, Gateway Load Balancer (Geneve UDP/6081) oraz PrivateLink.'
    }
  );

  regSub(
    'cloud',
    'azure-vwan-hybrid',
    {
      name: 'Azure Virtual WAN, ExpressRoute та Route Server',
      summary: 'Azure Virtual WAN Secured Hub проти самостійного Hub-and-Spoke NVA, ExpressRoute BGP/BFD, Azure Route Server і підводні камені forced-tunneling.'
    },
    {
      name: 'Azure Virtual WAN, ExpressRoute i Route Server',
      summary: 'Azure Virtual WAN Secured Hub vs własny Hub-and-Spoke NVA, ExpressRoute BGP/BFD, Azure Route Server oraz pułapki forced-tunneling.'
    }
  );

  regSub(
    'cloud',
    'multicloud-dns-finops',
    {
      name: 'Мультихмарна гібридна маршрутизація, Split-DNS та FinOps',
      summary: 'Гібридне з’єднання AWS + Azure, стратегії NAT для перекритих CIDR, Split-DNS через Route 53/Azure Private Resolver і FinOps вихідного трафіку в хмарі.'
    },
    {
      name: 'Hybrydowy routing multicloud, Split-DNS i FinOps',
      summary: 'Hybrydowe połączenia AWS + Azure, strategie NAT dla nakładających się CIDR, Split-DNS w Route 53/Azure Private Resolver oraz FinOps ruchu wychodzącego w chmurze.'
    }
  );

  regSub(
    'cloud-native',
    'cni-ebpf-calico',
    {
      name: 'Шляхи пакетів CNI, Cilium eBPF та інкапсуляція Calico',
      summary: 'Наскрізні площини даних Kubernetes Pod, Service і Gateway API через Linux netns/veth, Cilium eBPF + Hubble + BGP та Calico BGP/VXLAN/IPIP.'
    },
    {
      name: 'Ścieżki pakietów CNI, Cilium eBPF i enkapsulacja Calico',
      summary: 'Kompleksowe płaszczyzny danych Kubernetes Pod, Service i Gateway API w Linux netns/veth, Cilium eBPF + Hubble + BGP oraz Calico BGP/VXLAN/IPIP.'
    }
  );

  regSub(
    'cloud-native',
    'slo-observability-rca',
    {
      name: 'SLI, SLO, Error Budgets та беззвинувачувальний RCA',
      summary: 'Проєктування змістовних мережевих SLO, багатовіконні сповіщення за темпом вичерпання бюджету, контроль DORA Change Failure Rate та розмежування Symptom, Trigger і Root Cause у беззвинувачувальних розборах інцидентів.'
    },
    {
      name: 'SLI, SLO, Error Budgets i bezobwiniające RCA',
      summary: 'Projektowanie wartościowych sieciowych SLO, wielooknowe alertowanie burn-rate, bramkowanie DORA Change Failure Rate oraz rozdzielanie Symptom, Trigger i Root Cause w bezobwiniających przeglądach incydentów.'
    }
  );

  // =========================================================================
  // TOPIC 1: core-engineering / core-ospfv3-ipv6-design
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-ospfv3-ipv6-design',
    {
      title: 'OSPFv3 (RFC 5340), Address Families (RFC 5838), наступні переходи FE80, Prefix Suppression і сумаризація NSSA',
      overview: 'OSPFv3 (RFC 5340) — це не просто «OSPFv2 зі 128-бітними адресами»: протокол повністю відокремлює обчислення топології графа від оголошення IP-префіксів, працює безпосередньо поверх link-local адрес IPv6 (`FE80::/10`) і підтримує кілька Address Families (`ipv4 unicast` + `ipv6 unicast`) через Instance ID за RFC 5838. Старші архітектори маршрутизації повинні розуміти **Type 8 Link-LSA** та **Type 9 Intra-Area-Prefix-LSA**, те, як наступні переходи `FE80::` уможливлюють ненумеровані P2P-ядра, чому `prefix-suppression` небезпечно взаємодіє з Forwarding Address у NSSA та як коректно виконувати сумаризацію на межах ABR/NSSA.',
      keyConcepts: [
        {
          term: 'Відокремлення топології від префіксів (Type 1/2 проти Type 8 і Type 9 LSA)',
          detail: 'У OSPFv3 пакети Type 1 Router-LSA (`0x2001`) та Type 2 Network-LSA (`0x2002`) містять НУЛЬ IP-префіксів — лише Router-ID та 32-бітні Interface ID! Префікси IPv6 ізольовані в **Type 8 Link-LSA** (`0x0008`, link-local область дії з адресою `FE80::` + префіксами) та **Type 9 Intra-Area-Prefix-LSA** (`0x2009`, область зони). Додавання чи флап stub-підмережі запускає лише Partial Route Calculation (PRC), а не повний Dijkstra SPF!'
        },
        {
          term: 'OSPFv3 Address Families (RFC 5838) та Instance ID',
          detail: 'RFC 5838 використовує поле `Instance ID` у заголовку пакета OSPFv3 (`0–31` = IPv6 unicast, `64–95` = IPv4 unicast, `32–63`/`96–127` = multicast), щоб один процес OSPFv3 обслуговував окремі топології IPv6 та IPv4. Критичний нюанс: навіть Address Family `ipv4 unicast` надсилає пакети Hello OSPFv3 поверх IPv6 link-local `FE80::` (`FF02::5`), тож на інтерфейсах обов’язково має бути активний IPv6 link-local!'
        },
        {
          term: 'Link-Local (FE80::) наступні переходи та ненумеровані P2P-ядра',
          detail: 'OSPFv3 встановлює у RIB/FIB як наступний перехід link-local адресу `FE80::` сусіда (отриману з джерела Hello та Type 8 Link-LSA) + вихідний інтерфейс. Відповідно, транзитним P2P-каналам ядра ВЗАГАЛІ не потрібні глобальні unicast-адреси `/127` — достатньо `ipv6 enable`, що усуває витрати транзитних адрес і зовнішню досяжність інтерфейсів ядра.'
        },
        {
          term: 'Prefix Suppression і загроза Forwarding Address (FA)',
          detail: 'Увімкнення `prefix-suppression` приховує префікси транзитних інтерфейсів із Type 9 Intra-Area-Prefix-LSA (залишаючи loopback та пасивні підмережі користувачів), зменшуючи розмір LSDB та поверхню атаки. ПОПЕРЕДЖЕННЯ: якщо ASBR у зоні NSSA використовує IP транзитного інтерфейсу як Forwarding Address (`FA`) у Type-7 LSA, коли на цьому інтерфейсі активний `prefix-suppression`, ABR не може розв’язати `FA` у Area 0/NSSA і відкидає трансльований зовнішній маршрут Type-5!'
        },
        {
          term: 'Трансляція та сумаризація NSSA (Type 7 -> Type 5)',
          detail: 'У зоні OSPFv3 NSSA локальні ASBR генерують Type 7 LSA (`0x2007`), а ABR із найвищим Router-ID транслює їх у Type 5 AS-External-LSA (`0x4005`). ABR сумаризують міжзонові префікси Type 3 через `area <id> range <prefix>` і сумаризують маршрути NSSA Type 7->5 через `summary-prefix` на транслювальному ABR (або застосовують `no-redistribution` / `nssa translate type7 suppress-fa`, коли `prefix-suppression` приховує транзитні підмережі).'
        }
      ],
      architectureDetails: [
        'Відмінності Router-ID та автентифікації від OSPFv2: OSPFv3 досі потребує 32-бітний Router-ID (`10.255.0.1`) — якщо жоден інтерфейс маршрутизатора лише з IPv6 не має IPv4-адреси, OSPFv3 НЕ запуститься без статично заданого `router-id`! Застарілі TLV відкритого тексту й MD5 вилучені; OSPFv3 покладається на IPsec AH/ESP (RFC 4552) або вбудовані HMAC-SHA Authentication Trailers (RFC 7166).',
        'Чому IPv4-over-OSPFv3 за RFC 5838 усе ще використовує IPv6 Link-Local транспорт: на інтерфейсі з `ospfv3 1 ipv4 area 0` протокол надсилає пакети Hello/DBD/LSU всередині IPv6-заголовків від `FE80::` до `FF02::5`, водночас оголошуючи префікси IPv4 у Type 9 / Type 3 / Type 5 LSA та обчислюючи наступні переходи IPv4 з Type 8 Link-LSA (яка несе IPv4-адресу у полі Link-Local або відображеному тунелі). Якщо забути `ipv6 enable` на інтерфейсі, IPv4 AF мовчки залишиться в стані down.',
        'Передумови та попередження про операційний ризик: перед розгортанням `prefix-suppression` у зоні OSPFv3 із NSSA ASBR перевірте, чи зовнішні Type-7 LSA містять ненульовий Forwarding Address (`FA`), що вказує на пригнічений транзитний канал — відсутність перевірки призводить до тихих зовнішніх «чорних дір» у магістралі після трансляції Type-7 у Type-5. Крім того, зміна `router-id` або `instance-id` RFC 5838 миттєво розриває всі активні суміжності. На ненумерованих транзитних каналах з `ipv6 enable` ICMPv6 TTL-exceeded для traceroute братимуть адресу джерела з loopback лише за умови налаштованого `ip6 icmp error-interval` / source-interface loopback; інакше traceroute надсилатиме пакети з `FE80::` або немаршрутизованих інтерфейсів.',
        'Детермінований відкат (Rollback): збережіть поточну конфігурацію OSPFv3 та базові виводи `show ospfv3 neighbor` / `show ipv6 route ospf`. Щоб негайно усунути збій сумаризації NSSA або чорну діру від `prefix-suppression`, виконайте `no prefix-suppression` на відповідному інтерфейсі/процесі (або налаштуйте `area <id> nssa translate type7 suppress-fa` на транслювальному ABR) та підтвердьте встановлення Type-5 LSA командою `show ospfv3 database external`.'
      ],
      cliTitles: [
        'OSPFv3 Address Families (RFC 5838), Prefix Suppression і сумаризація NSSA',
        'Проєктування та команди перевірки FRRouting (ospf6d) OSPFv3 IPv6'
      ],
      comparisonTable: {
        title: 'OSPFv2 (RFC 2328) проти OSPFv3 (RFC 5340 / RFC 5838)',
        headers: ['Атрибут', 'OSPFv2', 'OSPFv3'],
        rows: [
          [
            'Транспорт і наступний перехід',
            'IPv4 Proto 89 (`224.0.0.5`/`.6`); наступні переходи IPv4',
            'IPv6 Link-Local `FE80::` (`FF02::5`/`.6`); наступні переходи `FE80::`'
          ],
          [
            'Router та Network LSA',
            'Переносять IP-підмережі безпосередньо -> флап префікса запускає повний SPF',
            'Переносять лише топологію/Interface-ID; префікси винесені в Type 8 і Type 9 -> лише PRC'
          ],
          [
            'Address Families',
            'Лише IPv4 unicast',
            'IPv6 + IPv4 unicast/multicast через RFC 5838 Instance ID'
          ],
          [
            'Автентифікація',
            'Вбудована Clear/MD5/SHA усередині заголовка OSPF',
            'IPsec AH/ESP (RFC 4552) або HMAC-SHA trailer (RFC 7166)'
          ],
          [
            'Адресація інтерфейсів',
            'Потребує узгодженої підмережі IPv4 на P2P-каналі (або `ip unnumbered`)',
            'Нативний ненумерований P2P через `ipv6 enable` (лише `FE80::`)'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішні маршрути OSPFv3 Type-7 присутні всередині NSSA Area 10 (`show ospfv3 database nssa`), але повністю відсутні як маршрути Type-5 у Area 0',
          causes: [
            'NSSA ASBR вибрав префікс транзитного інтерфейсу як Forwarding Address (`FA`) для Type-7, А `prefix-suppression` приховав цей транзитний префікс із Type-9 LSA — зробивши `FA` недосяжним на ABR, через що ABR відмовляється встановлювати або транслювати LSA.',
            'Або існують два ABR і лише ABR із меншим Router-ID налаштований на трансляцію, тоді як ABR із найвищим RID не має `translate type7 always`.'
          ],
          resolution: [
            'Перевірте `show ospfv3 database nssa` (або `show ipv6 ospf6 database nssa`) та огляньте поле `Forwarding Address`.',
            'Переконайтеся, чи присутній префікс `FA` в таблиці маршрутизації ABR; або виключіть loopback/інтерфейс ASBR із `prefix-suppression`, або налаштуйте `area 10 nssa translate type7 suppress-fa` на транслювальному ABR, щоб Type-5 LSA містили `::` (еквівалент 0.0.0.0) і маршрутизувалися до ABR.'
          ]
        },
        {
          symptom: 'Сусід OSPFv3 `address-family ipv4 unicast` не піднімається на інтерфейсі GigabitEthernet з IPv4, хоча OSPFv2 працює',
          causes: [
            'На інтерфейсі відсутня адресація IPv6 link-local (`ipv6 enable`), що не дає OSPFv3 генерувати Hello з `FE80::` на `FF02::5`.',
            'Або не збігається RFC 5838 `Instance ID` / узгодження можливості `auto` IPv6 unicast між пірами.'
          ],
          resolution: [
            'Виконайте `show ipv6 interface brief` на обох пірах і переконайтеся, що `FE80::` у стані `UP/UP` (додайте `ipv6 enable` навіть на суто IPv4-AF інтерфейсах OSPFv3).',
            'Перевірте через `show ospfv3 interface`, що ідентичні Area ID, Instance ID (`64` за замовчуванням для IPv4 unicast), MTU та таймери Hello/Dead.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому додавання нового /64 loopback або крайової підмережі на маршрутизаторі OSPFv3 запускає лише Partial Route Calculation (PRC), а не повний прогін SPF по зоні?',
          a: 'На відміну від OSPFv2, який вбудовує IP-підмережі безпосередньо в Type 1 Router-LSA і змушує кожен маршрутизатор у зоні виконувати повний Dijkstra SPF при зміні підмережі каналу, OSPFv3 відокремлює топологію від IP-досяжності. Type 1 і Type 2 LSA містять лише Router-ID та Interface ID, а префікси IPv6 зберігаються в Type 9 Intra-Area-Prefix-LSA. Коли крайовий префікс додається чи вилучається без зміни зв’язків між маршрутизаторами, маршрутизатори оновлюють лише листковий префікс через O(1) Partial Route Calculation.'
        },
        {
          q: 'Як увімкнення `prefix-suppression` у OSPFv3 NSSA може тихо створити чорну діру для редистрибуйованих зовнішніх маршрутів і як це виправити?',
          a: 'У зоні NSSA ASBR зазвичай встановлює ненульовий Forwarding Address (FA) у своїй Type-7 LSA, який вказує на одну з його глобальних IPv6-адрес інтерфейсу. Якщо `prefix-suppression` приховує префікс цього транзитного інтерфейсу з Type-9 LSA, транслювальний ABR не може знайти маршрут до FA — тому за правилами OSPFv3 він відмовляється транслювати й встановлювати маршрут у Area 0. Це вирішується налаштуванням `area <id> nssa translate type7 suppress-fa` на ABR (обнуленням FA до `::` у результуючій Type-5 LSA) або гарантією, що FA ASBR вказує на непридушений Loopback.'
        },
        {
          q: 'Чому інтерфейс, на якому працює OSPFv3 RFC 5838 `address-family ipv4 unicast`, усе одно повинен мати ввімкнений IPv6 link-local (`FE80::`)?',
          a: 'RFC 5838 мультиплексує топології IPv4 та IPv6 в єдиному рушії протоколу OSPFv3 за допомогою різних Instance ID (`64–95` для IPv4 unicast), але ВСІ пакети площини керування OSPFv3 (Hello, DBD, LSR, LSU) досі передаються всередині пакетів IPv6 від `FE80::` до `FF02::5`/`FF02::6`. Без активної link-local адреси IPv6 (`ipv6 enable`) інтерфейс не може передавати або приймати Hello OSPFv3.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: розгортання ненумерованого OSPFv3 із Prefix Suppression і сумаризацією NSSA у FRR',
        objectives: [
          'Підняти суміжність OSPFv3 поверх link-local адрес `FE80::` без призначення глобальних транзитних префіксів IPv6.',
          'Спостерігати різницю між Type 8 Link-LSA та Type 9 Intra-Area-Prefix-LSA і перевірити сумаризацію NSSA Type-7-у-Type-5.'
        ],
        steps: [
          'З’єднайте три контейнери FRRouting (`R1` магістральна Area 0, `ABR` Area 0 + Area 10 NSSA, `ASBR` Area 10 NSSA) з увімкненим link-local IPv6 на транзитних інтерфейсах.',
          'Налаштуйте `ospf6` із `router-id`, переконайтеся, що `show ipv6 ospf6 neighbor` переходить у `FULL`, і перевірте, що `show ipv6 route ospf6` встановлює наступні переходи `FE80::`.',
          'Редистрибуйте 4 суміжні статичні підмережі `/64` на `ASBR`, налаштуйте `area 0.0.0.10 range` / сумаризацію на `ABR` та порівняйте `show ipv6 ospf6 database nssa` проти `external` у Area 0.',
          'Виконайте чистий відкат тестової сумаризації та статичних маршрутів.'
        ]
      }
    },
    {
      title: 'OSPFv3 (RFC 5340), Address Families (RFC 5838), następne przeskoki FE80, Prefix Suppression i sumaryzacja NSSA',
      overview: 'OSPFv3 (RFC 5340) to nie tylko „OSPFv2 ze 128-bitowymi adresami” — protokół całkowicie oddziela obliczanie grafu topologii od ogłaszania prefiksów IP, działa bezpośrednio po adresach link-local IPv6 (`FE80::/10`) i obsługuje wiele Address Families (`ipv4 unicast` + `ipv6 unicast`) poprzez identyfikatory Instance ID z RFC 5838. Starsi architekci routingu muszą rozumieć **Type 8 Link-LSA** i **Type 9 Intra-Area-Prefix-LSA**, dlaczego następne przeskoki `FE80::` umożliwiają nienumerowane rdzenie P2P, w jaki sposób `prefix-suppression` niebezpiecznie koliduje z Forwarding Address w NSSA oraz jak czysto sumaryzować na granicach ABR/NSSA.',
      keyConcepts: [
        {
          term: 'Rozdzielenie topologii i prefiksów (Type 1/2 vs Type 8 i Type 9 LSA)',
          detail: 'W OSPFv3 pakiety Type 1 Router-LSA (`0x2001`) oraz Type 2 Network-LSA (`0x2002`) przenoszą ZERO prefiksów IP — wyłącznie Router-ID i 32-bitowe Interface ID! Prefiksy IPv6 są odizolowane w **Type 8 Link-LSA** (`0x0008`, zasięg link-local ogłaszający adres `FE80::` + prefiksy) oraz **Type 9 Intra-Area-Prefix-LSA** (`0x2009`, zasięg obszaru). Dodanie lub flappowanie podsieci stub wyzwala tylko Partial Route Calculation (PRC), nigdy pełny Dijkstra SPF!'
        },
        {
          term: 'OSPFv3 Address Families (RFC 5838) i Instance ID',
          detail: 'RFC 5838 wykorzystuje pole `Instance ID` w nagłówku pakietu OSPFv3 (`0–31` = IPv6 unicast, `64–95` = IPv4 unicast, `32–63`/`96–127` = multicast), aby jeden proces OSPFv3 przenosił osobne topologie IPv6 i IPv4. Kluczowy haczyk: nawet Address Family `ipv4 unicast` wysyła pakiety Hello OSPFv3 po IPv6 link-local `FE80::` (`FF02::5`), co wymaga aktywnego IPv6 link-local na uczestniczących interfejsach!'
        },
        {
          term: 'Następne przeskoki Link-Local (FE80::) i nienumerowane rdzenie P2P',
          detail: 'OSPFv3 instaluje w RIB/FIB adres link-local `FE80::` sąsiada (poznany ze źródła Hello + Type 8 Link-LSA) + interfejs wyjściowy jako następny przeskok. W rezultacie połączenia tranzytowe P2P w rdzeniu NIE potrzebują nawet globalnych adresów unicast `/127` — wystarczy samo `ipv6 enable`, co eliminuje zużycie adresacji tranzytowej i osiągalność z zewnątrz do łączy rdzeniowych.'
        },
        {
          term: 'Prefix Suppression i pułapka Forwarding Address (FA)',
          detail: 'Konfiguracja `prefix-suppression` ukrywa prefiksy interfejsów tranzytowych z Type 9 Intra-Area-Prefix-LSA (pozostawiając loopbacki i pasywne podsieci użytkowników), zmniejszając rozmiar LSDB i powierzchnię ataku. OSTRZEŻENIE: jeśli ASBR w obszarze NSSA użyje IP interfejsu tranzytowego jako Forwarding Address (`FA`) w Type-7 LSA, gdy na tym interfejsie działa `prefix-suppression`, ABR nie rozwiąże `FA` w Area 0/NSSA i odrzuci przetłumaczoną trasę zewnętrzną Type-5!'
        },
        {
          term: 'Translacja i sumaryzacja NSSA (Type 7 -> Type 5)',
          detail: 'W obszarze OSPFv3 NSSA lokalne ASBR generują Type 7 LSA (`0x2007`); ABR o najwyższym Router-ID tłumaczy je na Type 5 AS-External-LSA (`0x4005`). ABR sumaryzują prefiksy międzyobszarowe Type 3 poleceniem `area <id> range <prefix>`, a trasy NSSA Type 7->5 poleceniem `summary-prefix` na tłumaczącym ABR (lub używają `no-redistribution` / `nssa translate type7 suppress-fa`, gdy `prefix-suppression` ukrywa podsieci tranzytowe).'
        }
      ],
      architectureDetails: [
        'Różnice w Router-ID i uwierzytelnianiu względem OSPFv2: OSPFv3 nadal wymaga 32-bitowego Router-ID (`10.255.0.1`) — jeśli router wyłącznie IPv6 nie ma żadnego adresu IPv4 na interfejsach, OSPFv3 NIE uruchomi się bez statycznego ustawienia `router-id`! Usunięto uwierzytelnianie otwartym tekstem i MD5 w TLV; OSPFv3 polega na IPsec AH/ESP (RFC 4552) lub natywnych stopkach uwierzytelniających HMAC-SHA Authentication Trailers (RFC 7166).',
        'Dlaczego IPv4-over-OSPFv3 według RFC 5838 nadal korzysta z transportu IPv6 Link-Local: na interfejsie skonfigurowanym dla `ospfv3 1 ipv4 area 0` protokół wysyła pakiety Hello/DBD/LSU w nagłówkach IPv6 ze źródłem `FE80::` na `FF02::5`, jednocześnie ogłaszając prefiksy IPv4 w Type 9 / Type 3 / Type 5 LSA i wyliczając następne przeskoki IPv4 z Type 8 Link-LSA (przenoszącej adres IPv4 w polu Link-Local lub zmapowanym tunelu). Pominięcie `ipv6 enable` na interfejsie sprawia, że IPv4 AF pozostaje po cichu wyłączone.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem `prefix-suppression` w obszarze OSPFv3 z NSSA ASBR zweryfikuj, czy zewnętrzne Type-7 LSA niosą niezerowy Forwarding Address (`FA`) wskazujący na tłumione łącze tranzytowe — brak weryfikacji powoduje ciche czarne dziury w szkieletcie po translacji Type-7 do Type-5. Ponadto zmiana `router-id` lub `instance-id` RFC 5838 natychmiast zrywa wszystkie aktywne sąsiedztwa. Na nienumerowanych łączach tranzytowych z `ipv6 enable` komunikaty ICMPv6 TTL-exceeded w traceroute użyją adresu źródłowego z loopbacku tylko wtedy, gdy skonfigurowano `ip6 icmp error-interval` / source-interface loopback; w przeciwnym razie traceroute użyje `FE80::` lub nieroutowanych łączy.',
        'Deterministyczny rollback: wykonaj migawkę bieżącej konfiguracji OSPFv3 oraz bazowych wyników `show ospfv3 neighbor` / `show ipv6 route ospf`. Aby natychmiast wycofać błędną sumaryzację NSSA lub czarną dziurę od `prefix-suppression`, uruchom `no prefix-suppression` na dotkniętym interfejsie/procesie (lub skonfiguruj `area <id> nssa translate type7 suppress-fa` na tłumaczącym ABR) i potwierdź instalację Type-5 LSA poleceniem `show ospfv3 database external`.'
      ],
      cliTitles: [
        'OSPFv3 Address Families (RFC 5838), Prefix Suppression i sumaryzacja NSSA',
        'Projekt i polecenia weryfikacyjne FRRouting (ospf6d) OSPFv3 IPv6'
      ],
      comparisonTable: {
        title: 'Porównanie OSPFv2 (RFC 2328) vs OSPFv3 (RFC 5340 / RFC 5838)',
        headers: ['Atrybut', 'OSPFv2', 'OSPFv3'],
        rows: [
          [
            'Transport i następny przeskok',
            'IPv4 Proto 89 (`224.0.0.5`/`.6`); następne przeskoki IPv4',
            'IPv6 Link-Local `FE80::` (`FF02::5`/`.6`); następne przeskoki `FE80::`'
          ],
          [
            'Router i Network LSA',
            'Przenoszą podsieci IP bezpośrednio -> flap prefiksu wyzwala pełny SPF',
            'Przenoszą tylko topologię/Interface-ID; prefiksy przeniesione do Type 8 i Type 9 -> tylko PRC'
          ],
          [
            'Address Families',
            'Wyłącznie IPv4 unicast',
            'IPv6 + IPv4 unicast/multicast przez RFC 5838 Instance ID'
          ],
          [
            'Uwierzytelnianie',
            'Wbudowane Clear/MD5/SHA wewnątrz nagłówka OSPF',
            'IPsec AH/ESP (RFC 4552) lub stopka HMAC-SHA (RFC 7166)'
          ],
          [
            'Adresacja interfejsów',
            'Wymaga pasującej podsieci IPv4 na łączu P2P (lub `ip unnumbered`)',
            'Natywne nienumerowane P2P przez `ipv6 enable` (tylko `FE80::`)'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzne trasy OSPFv3 Type-7 są widoczne w NSSA Area 10 (`show ospfv3 database nssa`), ale całkowicie brakuje ich jako tras Type-5 w Area 0',
          causes: [
            'NSSA ASBR wybrał prefiks interfejsu tranzytowego jako Forwarding Address (`FA`) dla Type-7, A `prefix-suppression` ukryło ten prefiks tranzytowy z Type-9 LSA — czyniąc `FA` nieosiągalnym na ABR, przez co ABR odmawia instalacji i translacji LSA.',
            'Lub istnieją dwa ABR i tylko ABR o niższym Router-ID ma skonfigurowaną translację, podczas gdy ABR o najwyższym RID nie ma `translate type7 always`.'
          ],
          resolution: [
            'Sprawdź `show ospfv3 database nssa` (lub `show ipv6 ospf6 database nssa`) i zweryfikuj pole `Forwarding Address`.',
            'Sprawdź, czy prefiks `FA` istnieje w tablicy routingu ABR; wyklucz loopback/interfejs ASBR z `prefix-suppression` albo skonfiguruj `area 10 nssa translate type7 suppress-fa` na tłumaczącym ABR, aby Type-5 LSA niosły `::` (odpowiednik 0.0.0.0) i kierowały ruch na ABR.'
          ]
        },
        {
          symptom: 'Sąsiedztwo OSPFv3 `address-family ipv4 unicast` nigdy nie wstaje na łączu GigabitEthernet z IPv4, podczas gdy OSPFv2 działa',
          causes: [
            'Na interfejsie brakuje adresacji IPv6 link-local (`ipv6 enable`), co uniemożliwia OSPFv3 generowanie Hello z `FE80::` na `FF02::5`.',
            'Lub niezgodny RFC 5838 `Instance ID` / negocjacja zdolności `auto` IPv6 unicast między peerami.'
          ],
          resolution: [
            'Uruchom `show ipv6 interface brief` na obu peerach i upewnij się, że `FE80::` ma stan `UP/UP` (dodaj `ipv6 enable` nawet na interfejsach czystego IPv4-AF OSPFv3).',
            'Zweryfikuj przez `show ospfv3 interface` identyczne Area ID, Instance ID (`64` domyślnie dla IPv4 unicast), MTU oraz timery Hello/Dead.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dodanie nowego /64 loopbacka lub brzegowej podsieci na routerze OSPFv3 wyzwala jedynie Partial Route Calculation (PRC) zamiast pełnego przeliczenia SPF w całym obszarze?',
          a: 'W przeciwieństwie do OSPFv2 — który osadza podsieci IP bezpośrednio w Type 1 Router-LSA i zmusza każdy router w obszarze do pełnego przeliczenia Dijkstra SPF przy każdej zmianie podsieci łącza — OSPFv3 oddziela topologię od osiągalności IP. Type 1 i Type 2 LSA zawierają tylko Router-ID i Interface ID, podczas gdy prefiksy IPv6 znajdują się w Type 9 Intra-Area-Prefix-LSA. Gdy prefiks brzegowy jest dodawany lub wycofywany bez zmiany połączeń między routerami, routery aktualizują wyłącznie dowiązanie prefiksu liściowego w czasie O(1) przez Partial Route Calculation.'
        },
        {
          q: 'W jaki sposób włączenie `prefix-suppression` w OSPFv3 NSSA może po cichu utworzyć czarną dziurę dla redystrybuowanych tras zewnętrznych i jak to naprawić?',
          a: 'W NSSA ASBR zwykle ustawia niezerowy Forwarding Address (FA) w swoim Type-7 LSA wskazujący na jeden z jego globalnych adresów interfejsów IPv6. Jeśli `prefix-suppression` ukryje prefiks tego interfejsu tranzytowego z Type-9 LSA, tłumaczący ABR nie potrafi znaleźć trasy do FA — więc zgodnie z regułami OSPFv3 odmawia translacji i instalacji trasy w Area 0. Rozwiązuje się to konfiguracją `area <id> nssa translate type7 suppress-fa` na ABR (zerując FA do `::` w wynikowym Type-5 LSA) lub upewniając się, że FA na ASBR wskazuje na nietłumiony Loopback.'
        },
        {
          q: 'Dlaczego interfejs działający w OSPFv3 RFC 5838 `address-family ipv4 unicast` musi nadal mieć włączony IPv6 link-local (`FE80::`)?',
          a: 'RFC 5838 multipleksuje topologie IPv4 i IPv6 w jednym silniku protokołu OSPFv3 za pomocą odrębnych Instance ID (`64–95` dla IPv4 unicast), ale WSZYSTKIE pakiety płaszczyzny sterowania OSPFv3 (Hello, DBD, LSR, LSU) nadal wędrują wewnątrz pakietów IPv6 ze źródła `FE80::` na `FF02::5`/`FF02::6`. Bez aktywnego adresu IPv6 link-local (`ipv6 enable`) interfejs nie może wysyłać ani odbierać pakietów Hello OSPFv3.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wdrożenie nienumerowanego OSPFv3 z Prefix Suppression i sumaryzacją NSSA we FRR',
        objectives: [
          'Zestawić sąsiedztwo OSPFv3 po adresach link-local `FE80::` bez przydzielania globalnych tranzytowych prefiksów IPv6.',
          'Zaobserwować różnicę między Type 8 Link-LSA a Type 9 Intra-Area-Prefix-LSA oraz zweryfikować sumaryzację NSSA Type-7-do-Type-5.'
        ],
        steps: [
          'Połącz trzy kontenery FRRouting (`R1` obszar szkieletowy Area 0, `ABR` Area 0 + Area 10 NSSA, `ASBR` Area 10 NSSA) z włączonym link-local IPv6 na interfejsach tranzytowych.',
          'Skonfiguruj `ospf6` z `router-id`, sprawdź, czy `show ipv6 ospf6 neighbor` osiąga stan `FULL` i potwierdź, że `show ipv6 route ospf6` instaluje następne przeskoki `FE80::`.',
          'Zredystrybuuj 4 ciągłe statyczne podsieci `/64` na `ASBR`, skonfiguruj `area 0.0.0.10 range` / sumaryzację na `ABR` i porównaj `show ipv6 ospf6 database nssa` vs `external` w Area 0.',
          'Przeprowadź czyste wycofanie testowej sumaryzacji i tras statycznych.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: core-engineering / core-tcp-state-congestion
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-tcp-state-congestion',
    {
      title: 'TCP FSM, черги рукостискання, Window Scaling (RFC 7323), SACK, CUBIC проти BBR та особливості проксі',
      overview: 'Одинична втрата пакетів у кілька десятих відсотка або відсутня опція TCP у початковому SYN можуть обвалити пропускну здатність WAN з 10 Gbps до менш ніж 5 Mbps. Старші мережеві та системні архітектори повинні досконало знати повний скінченний автомат TCP (RFC 9293), обмеження черг ядра SYN та Accept, масштабування вікна RFC 7323, Selective Acknowledgments (SACK RFC 2018), керування перевантаженням на основі втрат CUBIC (RFC 9438) проти модельного BBR, механізми Fast Retransmit проти RTO, а також чому вбудовані SYN-проксі, балансувальники рівня full-proxy та перевпорядкування пакетів ECMP спотворюють класичні припущення діагностики.',
      keyConcepts: [
        {
          term: 'Скінченний автомат TCP (CLOSE_WAIT проти TIME_WAIT)',
          detail: 'Активний ініціатор закриття надсилає `FIN` -> `FIN_WAIT_1` -> `FIN_WAIT_2` -> `TIME_WAIT` (`2*MSL`, 60 с у Linux), щоб поглинути запізнілі сегменти та захистити повторне використання портів. Пасивна сторона переходить у `CLOSE_WAIT` після отримання `FIN` і залишається в ньому, доки локальний застосунок не викличе `close()` -> `LAST_ACK`. Накопичення сокетів `CLOSE_WAIT` свідчить про витік сокетів у застосунку; накопичення `TIME_WAIT` — про великий обіг короткоживучих з’єднань.'
        },
        {
          term: 'Ліміти 3-стороннього рукостискання (черга SYN проти черги Accept)',
          detail: 'Вхідний `SYN` потрапляє до напіввідкритої черги `SYN` (`tcp_max_syn_backlog`, `SYN_RECV`). Щойно клієнт повертає `ACK`, ядро переводить сокет до черги `Accept` (`min(listen(backlog), net.core.somaxconn)`). Якщо `Accept` переповнюється, Linux мовчки відкидає `ACK` (або надсилає `RST`, якщо `tcp_abort_on_overflow=1`), змушуючи клієнта повторювати `SYN-ACK`, тоді як у `nstat` зростає лічильник `TcpExtListenOverflows`.'
        },
        {
          term: 'Масштабування вікна (RFC 7323) та розрахунок BDP',
          detail: '16-бітне поле Window у заголовку TCP обмежене 65 535 байтами — це обмежує пропускну здатність одного потоку до ~5.2 Mbps на каналі зі 100 ms RTT (`65535*8 / 0.1s`). RFC 7323 узгоджує бітовий зсув (`wscale` 0–14, до 1 GiB) ЛИШЕ у `SYN` і `SYN-ACK`. Якщо проміжний пристрій вирізає `wscale`, або дамп трафіку не захопив рукостискання, кінцеві вузли падають до вікна 64 KiB або Wireshark хибно інтерпретує розмір вікна.'
        },
        {
          term: 'SACK (RFC 2018), Fast Retransmit проти RTO',
          detail: 'Без SACK втрата 2 сегментів в одному RTT зупиняє передачу на кілька RTT або запускає грубий таймаут ретрансмісії (`RTO >= 200 ms`, обвалюючи `cwnd` до 1 MSS Slow Start). SACK дозволяє отримувачу явно перелічити небезперервні отримані блоки, щоб відправник заповнив кілька прогалин за один RTT через Fast Retransmit (3 Dup ACK або часове виявлення RACK-TLP) без скидання `cwnd` до 1.'
        },
        {
          term: 'Керування перевантаженням CUBIC (RFC 9438) проти BBR',
          detail: 'CUBIC нарощує `cwnd` як кубічну функцію часу до появи втрати пакета — заповнюючи глибокі буфери маршрутизаторів (bufferbloat) і різко деградуючи при малих випадкових втратах (`0.1%` втрат на каналі 100 ms 10G паралізує CUBIC). BBR оцінює Bottleneck Bandwidth (`BtlBw`) та Minimum RTT (`RTprop`), рівномірно дозуючи пакети (pacing) зі швидкістю `BtlBw * RTprop`, щоб черги залишалися майже порожніми й утримувалася висока швидкість на помірно втратних WAN.'
        }
      ],
      architectureDetails: [
        'Позачергова доставка (Out-of-Order) проти реальних втрат: по-пакетне балансування навантаження або асиметричні флапи шляхів ECMP можуть призвести до того, що >3 пакетів обженуть попередні сегменти, спричинивши хибні Fast Retransmit за 3 Dup-ACK (`TcpExtTCPSackReorder` / `TcpExtTCPTSReorder` проти `TcpExtTCPLossFailures`). Динамічне перевпорядкування в Linux (`tcp_reordering`) адаптує пороги до 127+ для запобігання хибним зменшенням `cwnd`.',
        'Сліпі зони SYN-проксі та балансувальників навантаження Full-Proxy: inline-скрубери DDoS і фаєрволи з захистом від SYN-flood відповідають на клієнтський `SYN` локально через SYN-cookies — нерідко занижуючи або опускаючи `wscale` чи `SACK` при неправильній конфігурації — і маскують справжній RTT бекенда (`SYN -> SYN-ACK` вимірює лише відстань клієнт-проксі). Full-proxy ADC (F5/Envoy) підтримують два повністю окремих скінченних автомати TCP з незалежними алгоритмами перевантаження, MSS та `rwnd`.',
        'Передумови та попередження про операційний ризик: увімкнення BBR (`net.ipv4.tcp_congestion_control=bbr`) без обов’язкової пари `net.core.default_qdisc=fq` (Fair Queue pacing) погіршує точність дозування BBR і викликає мікроберстні хвостові скидання (tail drops) на неглибоких полісерах (token-bucket) операторів. До того ж BBRv1 може агресивно витісняти потоки CUBIC на вузьких місцях із глибокими буферами (виправлено в BBRv2/v3). Вимкнення `net.ipv4.tcp_timestamps=0` ламає захист PAWS за RFC 7323 на каналах >1G та не дає SYN-cookies кодувати опції `wscale`/`SACK`. Використання `tcp_tw_recycle` (вилучено у Linux 4.12) або необачне `tcp_tw_reuse` на NAT-шлюзах порушує з’єднання за спільними операторськими NAT.',
        'Детермінований відкат (Rollback): експортуйте поточний стан sysctl (`sysctl -a | grep -E "tcp_|rmem|wmem|somaxconn|qdisc" > /tmp/sysctl-tcp-backup.txt`) перед змінами параметрів ядра. Щоб негайно повернути налаштування, виконайте `sysctl -w net.ipv4.tcp_congestion_control=cubic net.core.default_qdisc=fq_codel`, видаліть `/etc/sysctl.d/99-tcp-tuning.conf` і виконайте `sysctl --system`.'
      ],
      cliTitles: [
        'Продуктовий тюнінг Linux TCP High-BDP та BBR (із попереднім бекапом і відкатом)',
        'Діагностика живих станів TCP-сокетів, переповнення черг, Window Scale і ретрансмісій'
      ],
      comparisonTable: {
        title: 'Порівняння механізмів відновлення втрат і керування перевантаженням TCP',
        headers: ['Механізм', 'Умова спрацювання', 'Вплив на cwnd / затримку', 'Типова проблема / діагностична пастка'],
        rows: [
          [
            'Fast Retransmit (Dup ACK / RACK)',
            '3 Dup ACK або сплив вікна перевпорядкування RACK',
            'Помірно зменшує `cwnd` (~0.7x у CUBIC); відновлення за ~1 RTT',
            'По-пакетне перевпорядкування ECMP може імітувати втрату пакетів'
          ],
          [
            'RTO Timeout',
            'Жодних ACK до завершення таймера RTO',
            'Обвалює `cwnd = 1 MSS` (Slow Start); затримка на сотні мілісекунд',
            'Хвостові скидання на неглибоких комутаторах або імпульсних мікрополісерах'
          ],
          [
            'CUBIC (RFC 9438)',
            'Будь-яка втрата пакета (`Ecn` або drop)',
            'Заповнює буфери вузьких місць до втрати -> високий bufferbloat',
            'Пропускна здатність обвалюється на High-BDP WAN за >0.1% випадкових втрат'
          ],
          [
            'BBR (Bottleneck BW & RTT)',
            'Безперервне зондування `BtlBw` та `RTprop`',
            'Тримає буфер вузького місця майже порожнім; рівномірний pacing',
            'Потребує qdisc `fq`; BBRv1 може витісняти CUBIC на каналах із глибокими буферами'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Однопотокова передача TCP через 10 Gbps / 80 ms RTT dark-fiber WAN зупиняється поблизу ~6.5 Mbps за нульових помилок чи скидань на інтерфейсах',
          causes: [
            'Масштабування вікна RFC 7323 (`tcp_window_scaling=0` або вирізання `wscale` у `SYN`/`SYN-ACK` проміжним пристроєм) обмежило вікно прийому до 65 535 байтів (`65535 * 8 / 0.08s = 6.55 Mbps`).',
            'Або стеля буфера сокета (`tcp_rmem` max / явне `SO_RCVBUF` у застосунку) застрягла на 64–128 KiB (для повної швидкості лінії потрібно `BDP = 10 Gbps * 0.08s = 100 MB`).'
          ],
          resolution: [
            'Захопіть 3-стороннє рукостискання через `tcpdump` і перевірте `wscale` в обох `SYN` і `SYN-ACK`; перегляньте `ss -tinmp`, щоб підтвердити ненульовий `wscale:N,M`.',
            'Увімкніть `tcp_window_scaling=1` і підвищте максимум `tcp_rmem` / `tcp_wmem` щонайменше до `2 * BDP` (або приберіть жорстко заданий `SO_RCVBUF` у коді застосунку, щоб працював автотюнінг Linux).'
          ]
        },
        {
          symptom: 'Клієнти періодично відчувають зависання встановлення з’єднання на 1 с / 3 с під час сплесків трафіку при завантаженні CPU сервера лише на 30%',
          causes: [
            'Черга `Accept` сервера (`somaxconn` або `listen(backlog)` застосунку) переповнюється (`Recv-Q > Send-Q` у `ss -lnt`), через що ядро тихо відкидає фінальні `ACK` або `SYN` рукостискання.',
            'Або вищестоящий SYN-проксі/фаєрвол вичерпав ліміти таблиці ембріональних з’єднань.'
          ],
          resolution: [
            'Перевірте `nstat -az TcpExtListenOverflows TcpExtListenDrops` та `ss -lnt` на цільовому порту.',
            'Збільште `net.core.somaxconn` ТА `listen` backlog самого сервера застосунків (наприклад, NGINX `listen 443 backlog=4096;`), адже ядро обмежує чергу значенням `min(somaxconn, app_backlog)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому велике накопичення сокетів у стані `CLOSE_WAIT` вказує на принципово іншу помилку, ніж накопичення у `TIME_WAIT`?',
          a: '`CLOSE_WAIT` виникає на хості, що пасивно закриває з’єднання, після отримання `FIN` від віддаленого піра й надсилання `ACK`; ядро нескінченно чекає, доки локальний процес застосунку викличе `close()`, щоб надіслати власний `FIN`. Отже, тисячі сокетів `CLOSE_WAIT` означають помилку локального застосунку (витік файлових дескрипторів, заблокований робочий потік, відсутній `finally { close() }`). Натомість `TIME_WAIT` (`2*MSL`) виникає на активній стороні ПІСЛЯ завершення 4-етапного закриття, щоб запізнілі дублікати пакетів не пошкодили нове з’єднання з тим самим 4-кортежем — і свідчить про високий потік короткоживучих з’єднань (відсутність HTTP keep-alive чи пулінгу з’єднань).'
        },
        {
          q: 'Чому переведення сервера передачі файлів у High-BDP WAN з CUBIC на BBR може підвищити пропускну здатність у 10 разів за 0.2% втрат пакетів і яка передумова потрібна BBR у Linux?',
          a: 'Алгоритм CUBIC, що орієнтується на втрати, трактує кожне скидання пакета як насичення черги та обрізає `cwnd` на 30% (`beta=0.7`), після чого повільно відновлюється; за 80–100 ms RTT і 0.2% випадкових втрат CUBIC ніколи не набирає достатній `cwnd` для 10G. Модельний BBR відокремлює керування темпом від поодиноких втрат, вимірюючи `BtlBw` та `RTprop` і плавно дозуючи трафік на швидкості `BtlBw * RTprop` без переповнення буферів маршрутизатора. У Linux BBR вимагає `net.core.default_qdisc=fq` (Fair Queue), щоб ядро забезпечувало апаратний або таймерний pacing замість викидання повного вікна пачками.'
        },
        {
          q: 'Що трапляється, якщо фаєрвол або захоплення пакетів пропускає початкові пакети TCP `SYN` і `SYN-ACK` під час аналізу Window Scaling (RFC 7323)?',
          a: 'Коефіцієнт зсуву Window Scale (`0–14`) передається ЛИШЕ у сегментах `SYN` і `SYN-ACK` і ніколи не повторюється в подальших заголовках даних або ACK. Якщо stateful-фаєрвол перемикається посеред потоку без повної синхронізації стану TCP — або інженер відкриває дамп трафіку, знятий усередині передачі — ні фаєрвол, ні Wireshark не знають множника, через що Wireshark показує немасштабовані 16-бітні значення вікна (які здаються крихітними), а stateful-перевірка вікна помилково відкидає пакети.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння CUBIC і BBR на імітованому WAN із втратами (`tc netem`) та перевірка RFC 7323',
        objectives: [
          'Продемонструвати, як обмеження вікна 64 KiB проти масштабування RFC 7323 впливає на пропускну здатність за високого RTT.',
          'Виміряти пропускну здатність і стабільність затримки RTT для CUBIC проти BBR із затримкою `50 ms` + `0.2%` втрат пакетів.'
        ],
        steps: [
          'Створіть два мережеві простори імен Linux, з’єднані парою `veth`, і додайте `tc qdisc replace dev veth1 root netem delay 50ms loss 0.2%`.',
          'Запустіть `iperf3` на `cubic`, спостерігаючи `ss -tinmp` (`cwnd`, `retrans`, `rtt`); зафіксуйте сталу швидкість передачі.',
          'Перемкніть відправника на `fq` + `bbr` (`sysctl -w net.core.default_qdisc=fq net.ipv4.tcp_congestion_control=bbr`), повторіть `iperf3` та порівняйте пропускну здатність і стабільність RTT.',
          'Виконайте відкат `tc qdisc del dev veth1 root` і поверніть `cubic` + `fq_codel`.'
        ]
      }
    },
    {
      title: 'TCP FSM, kolejki handshake, Window Scaling (RFC 7323), SACK, CUBIC vs BBR i pułapki proxy',
      overview: 'Jednoprocentowy lub nawet ułamkowy wskaźnik utraty pakietów albo brak opcji TCP wynegocjowanej w pierwszym pakiecie SYN potrafią obniżyć przepustowość WAN z 10 Gbps poniżej 5 Mbps. Starsi architekci sieci i systemów muszą biegle opanować pełny automat stanów TCP (RFC 9293), limity kolejek SYN i Accept w jądrze, Window Scaling z RFC 7323, Selective Acknowledgments (SACK RFC 2018), kontrolę przeciążenia CUBIC opartą na stratach (RFC 9438) vs modelowy algorytm BBR, Fast Retransmit vs RTO oraz wiedzieć, dlaczego wbudowane SYN proxy, load balancery full-proxy i zmiana kolejności pakietów ECMP zniekształcają klasyczne założenia diagnostyczne.',
      keyConcepts: [
        {
          term: 'Automat stanów TCP (CLOSE_WAIT vs TIME_WAIT)',
          detail: 'Strona aktywnie zamykająca wysyła `FIN` -> `FIN_WAIT_1` -> `FIN_WAIT_2` -> `TIME_WAIT` (`2*MSL`, 60 s w Linuksie), aby pochłonąć spóźnione segmenty i chronić ponowne użycie portów. Strona pasywna wchodzi w `CLOSE_WAIT` po otrzymaniu `FIN` i pozostaje tam, dopóki lokalna aplikacja nie wywoła `close()` -> `LAST_ACK`. Rosnąca liczba gniazd `CLOSE_WAIT` oznacza wyciek gniazd w aplikacji; nagromadzenie `TIME_WAIT` wskazuje na duży ruch krótkotrwałych połączeń.'
        },
        {
          term: 'Limity 3-etapowego handshake (kolejka SYN vs kolejka Accept)',
          detail: 'Przychodzący `SYN` trafia do półotwartej kolejki `SYN` (`tcp_max_syn_backlog`, `SYN_RECV`). Gdy klient odeśle `ACK`, jądro promuje gniazdo do kolejki `Accept` (`min(listen(backlog), net.core.somaxconn)`). Jeśli kolejka `Accept` się przepełni, Linux po cichu odrzuca `ACK` (lub wysyła `RST`, gdy `tcp_abort_on_overflow=1`), wymuszając powtórzenia `SYN-ACK` po stronie klienta, podczas gdy `nstat` inkrementuje `TcpExtListenOverflows`.'
        },
        {
          term: 'Window Scaling (RFC 7323) i matematyka BDP',
          detail: '16-bitowe pole Window w nagłówku TCP osiąga maksymalnie 65 535 bajtów — ograniczając pojedynczy przepływ do ok. 5,2 Mbps na łączu 100 ms RTT (`65535*8 / 0.1s`). RFC 7323 negocjuje przesunięcie bitowe (`wscale` 0–14, do 1 GiB) WYŁĄCZNIE w pakietach `SYN` i `SYN-ACK`. Jeśli urządzenie pośrednie usunie `wscale` albo zrzut pakietów pominął handshake, końcówki wracają do okien 64 KiB lub Wireshark błędnie wyświetla rozmiar okna.'
        },
        {
          term: 'SACK (RFC 2018), Fast Retransmit vs RTO',
          detail: 'Bez SACK utrata 2 segmentów w jednym RTT zatrzymuje przepływ na kilka RTT lub wyzwala zgrubny Retransmission Timeout (`RTO >= 200 ms`, redukujący `cwnd` do 1 MSS Slow Start). SACK pozwala odbiorcy jawnie wskazać nieciągłe odebrane bloki, dzięki czemu nadawca naprawia wiele luk w jednym RTT przez Fast Retransmit (3 Dup ACK lub czasową detekcję RACK-TLP) bez resetowania `cwnd` do 1.'
        },
        {
          term: 'Kontrola przeciążenia CUBIC (RFC 9438) vs BBR',
          detail: 'CUBIC zwiększa `cwnd` jako sześcienną funkcję czasu do wystąpienia straty pakietu — wypełniając głębokie bufory routerów (bufferbloat) i gwałtownie tracąc wydajność przy małych losowych stratach (`0,1%` straty na łączu 100 ms 10G paraliżuje CUBIC). BBR szacuje Bottleneck Bandwidth (`BtlBw`) oraz Minimum RTT (`RTprop`), taktując (pacing) pakiety w tempie `BtlBw * RTprop`, by utrzymać niemal puste kolejki i wysoką przepustowość na stratnych łączach WAN.'
        }
      ],
      architectureDetails: [
        'Dostarczanie poza kolejnością (Out-of-Order) vs rzeczywista strata: równoważenie ruchu per-packet lub asymetryczne flappy ścieżek ECMP mogą sprawić, że ponad 3 pakiety wyprzedzą wcześniejsze segmenty, wywołując fałszywe Fast Retransmit z powodu 3 Dup-ACK (`TcpExtTCPSackReorder` / `TcpExtTCPTSReorder` vs `TcpExtTCPLossFailures`). Dynamiczna zmiana kolejności w Linuksie (`tcp_reordering`) adaptuje progi do 127+, zapobiegając błędnym redukcjom `cwnd`.',
        'Martwe punkty SYN Proxy i load balancerów Full-Proxy: wbudowane systemy mitygacji DDoS i zapory z ochroną SYN-flood odpowiadają na `SYN` klienta lokalnie za pomocą SYN-cookies — często zaniżając lub pomijając `wscale` albo `SACK` przy błędnej konfiguracji — i maskują prawdziwe RTT backendu (`SYN -> SYN-ACK` mierzy wyłącznie dystans klient–proxy). Urządzenia ADC full-proxy (F5/Envoy) utrzymują dwa całkowicie niezależne automaty stanów TCP z odrębną kontrolą przeciążenia, MSS i `rwnd`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: włączenie BBR (`net.ipv4.tcp_congestion_control=bbr`) bez sparowania z `net.core.default_qdisc=fq` (Fair Queue pacing) pogarsza dokładność taktowania BBR i powoduje odrzucenia ogonowe (tail drops) podczas mikroburstów na płytkich policerach token-bucket operatorów. Ponadto BBRv1 może agresywnie zagładzać przepływy CUBIC na wąskich gardłach z głębokim buforem (poprawiono w BBRv2/v3). Wyłączenie `net.ipv4.tcp_timestamps=0` psuje ochronę PAWS z RFC 7323 na łączach >1G i uniemożliwia SYN-cookies kodowanie opcji `wscale`/`SACK`. Ustawianie `tcp_tw_recycle` (usuniętego w Linux 4.12) lub lekkomyślnego `tcp_tw_reuse` na bramach NAT zrywa połączenia za współdzielonymi operatorskimi NAT-ami.',
        'Deterministyczny rollback: wyeksportuj bieżący stan sysctl (`sysctl -a | grep -E "tcp_|rmem|wmem|somaxconn|qdisc" > /tmp/sysctl-tcp-backup.txt`) przed modyfikacją ustawień jądra. Aby natychmiast wycofać zmiany, wykonaj `sysctl -w net.ipv4.tcp_congestion_control=cubic net.core.default_qdisc=fq_codel`, usuń `/etc/sysctl.d/99-tcp-tuning.conf` i uruchom `sysctl --system`.'
      ],
      cliTitles: [
        'Produkcyjne strojenie Linux TCP High-BDP i BBR (z kopią zapasową i rollbackiem)',
        'Diagnostyka aktywnych stanów gniazd TCP, przepełnień kolejek, Window Scale i retransmisji'
      ],
      comparisonTable: {
        title: 'Porównanie mechanizmów odzyskiwania strat i kontroli przeciążenia TCP',
        headers: ['Mechanizm', 'Warunek wyzwolenia', 'Wpływ na cwnd / opóźnienie', 'Częsta awaria / pułapka diagnostyczna'],
        rows: [
          [
            'Fast Retransmit (Dup ACK / RACK)',
            '3 Dup ACK lub wygaśnięcie okna zmiany kolejności RACK',
            'Umiarkowanie redukuje `cwnd` (~0,7x w CUBIC); odzyskiwanie w ~1 RTT',
            'Zmiana kolejności per-packet ECMP może imitować stratę pakietów'
          ],
          [
            'RTO Timeout',
            'Brak ACK przed wygaśnięciem timera RTO',
            'Załamuje `cwnd = 1 MSS` (Slow Start); zastój rzędu setek ms',
            'Odrzucenia ogonowe na płytkich przełącznikach lub impulsowych mikro-policerach'
          ],
          [
            'CUBIC (RFC 9438)',
            'Każde odrzucenie pakietu (`Ecn` lub strata)',
            'Wypełnia kolejki wąskich gardeł aż do straty -> wysoki bufferbloat',
            'Przepustowość spada dramatycznie na WAN High-BDP przy >0,1% losowych strat'
          ],
          [
            'BBR (Bottleneck BW & RTT)',
            'Ciągłe sondowanie `BtlBw` i `RTprop`',
            'Utrzymuje bufor wąskiego gardła niemal pusty; stabilny pacing',
            'Wymaga qdisc `fq`; BBRv1 może zagładzać CUBIC na łączach z głębokim buforem'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jednostrumieniowy transfer TCP po łączu dark-fiber WAN 10 Gbps / 80 ms RTT zatrzymuje się na ok. 6,5 Mbps przy zerowych błędach i odrzuceniach na interfejsach',
          causes: [
            'Window Scaling RFC 7323 (`tcp_window_scaling=0` lub usunięcie `wscale` w `SYN`/`SYN-ACK` przez urządzenie pośrednie) ograniczyło okno odbiorcze do 65 535 bajtów (`65535 * 8 / 0.08s = 6.55 Mbps`).',
            'Lub limit bufora gniazda (`tcp_rmem` max / jawny `SO_RCVBUF` aplikacji) utknął na 64–128 KiB (dla pełnej prędkości łącza potrzebne jest `BDP = 10 Gbps * 0.08s = 100 MB`).'
          ],
          resolution: [
            'Przechwyć 3-etapowy handshake przez `tcpdump` i sprawdź `wscale` w `SYN` oraz `SYN-ACK`; użyj `ss -tinmp`, by potwierdzić niezerowe `wscale:N,M`.',
            'Włącz `tcp_window_scaling=1` i podnieś maksimum `tcp_rmem` / `tcp_wmem` do co najmniej `2 * BDP` (lub usuń zahardkodowany `SO_RCVBUF` w kodzie aplikacji, aby działało automatyczne strojenie Linuksa).'
          ]
        },
        {
          symptom: 'Klienci doświadczają sporadycznych 1 s / 3 s zawieszeń nawiązywania połączenia podczas szczytów ruchu, gdy CPU serwera wynosi tylko 30%',
          causes: [
            'Kolejka `Accept` serwera (`somaxconn` lub `listen(backlog)` aplikacji) przepełnia się (`Recv-Q > Send-Q` w `ss -lnt`), przez co jądro po cichu odrzuca końcowe pakiety `ACK` lub `SYN`.',
            'Lub nadrzędny SYN-proxy/firewall osiągnął limit tablicy połączeń embrionalnych.'
          ],
          resolution: [
            'Sprawdź `nstat -az TcpExtListenOverflows TcpExtListenDrops` oraz `ss -lnt` na docelowym porcie.',
            'Zwiększ `net.core.somaxconn` ORAZ backlog `listen` w samym serwerze aplikacji (np. NGINX `listen 443 backlog=4096;`), ponieważ jądro ogranicza go wartością `min(somaxconn, app_backlog)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego duże nagromadzenie gniazd w stanie `CLOSE_WAIT` wskazuje na zupełnie inny błąd niż nagromadzenie w `TIME_WAIT`?',
          a: '`CLOSE_WAIT` pojawia się na hoście zamykającym połączenie pasywnie po odebraniu `FIN` od zdalnego peera i wysłaniu `ACK`; jądro czeka w nieskończoność, aż lokalny proces aplikacji wywoła `close()`, zanim wyśle własny `FIN`. Tysiące gniazd `CLOSE_WAIT` oznaczają zatem błąd lokalnej aplikacji (wyciek deskryptorów plików, zablokowany wątek roboczy, brak `finally { close() }`). Natomiast `TIME_WAIT` (`2*MSL`) występuje po stronie aktywnie zamykającej PO zakończeniu 4-etapowego zamykania, aby opóźnione duplikaty pakietów nie uszkodziły nowego połączenia na tej samej 4-krotce — i sygnalizuje duży przemiał krótkotrwałych połączeń (brak HTTP keep-alive lub puli połączeń).'
        },
        {
          q: 'Dlaczego przełączenie serwera transferu plików na łączu WAN High-BDP z CUBIC na BBR może zwiększyć przepustowość 10-krotnie przy 0,2% strat pakietów i jakiego warunku wstępnego wymaga BBR w Linuksie?',
          a: 'CUBIC oparty na stratach traktuje każde odrzucenie pakietu jako przepełnienie kolejki i ścina `cwnd` o 30% (`beta=0.7`), po czym powoli rośnie z powrotem; przy 80–100 ms RTT i 0,2% losowych strat CUBIC nigdy nie odbudowuje `cwnd` wystarczająco, by zbliżyć się do 10G. Modelowy BBR oddziela taktowanie przeciążeniem od pojedynczych strat poprzez pomiar `BtlBw` i `RTprop`, dawkując ruch płynnie w tempie `BtlBw * RTprop` bez zapełniania buforów routerów. W Linuksie BBR wymaga `net.core.default_qdisc=fq` (Fair Queue), aby jądro wymuszało sprzętowy lub timerowy pacing zamiast wysyłania całych okien seriami.'
        },
        {
          q: 'Co się dzieje, gdy zapora lub zrzut pakietów pominie początkowe pakiety TCP `SYN` i `SYN-ACK` podczas analizy Window Scaling (RFC 7323)?',
          a: 'Współczynnik przesunięcia Window Scale (`0–14`) jest przesyłany WYŁĄCZNIE w segmentach `SYN` i `SYN-ACK` i nigdy nie powtarza się w kolejnych nagłówkach danych ani ACK. Jeśli zapora stanowa przełączy się awaryjnie w trakcie przepływu bez pełnej synchronizacji stanu TCP — lub inżynier otworzy zrzut pakietów przechwycony w połowie transferu — ani zapora, ani Wireshark nie znają mnożnika, co sprawia, że Wireshark wyświetla nieskalowane 16-bitowe wartości okna (wyglądające na mikroskopijne), a stanowa kontrola okna błędnie odrzuca pakiety.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: porównanie CUBIC vs BBR na symulowanym łączu WAN ze stratami (`tc netem`) oraz weryfikacja RFC 7323',
        objectives: [
          'Zademonstrować, jak limit okna 64 KiB vs skalowanie RFC 7323 wpływa na przepustowość przy wysokim RTT.',
          'Zmierzyć przepustowość i stabilność RTT dla CUBIC vs BBR przy opóźnieniu `50 ms` + `0,2%` utraty pakietów.'
        ],
        steps: [
          'Utwórz dwie linuksowe przestrzenie nazw sieciowych połączone parą `veth` i dodaj `tc qdisc replace dev veth1 root netem delay 50ms loss 0.2%`.',
          'Uruchom `iperf3` na `cubic`, monitorując `ss -tinmp` (`cwnd`, `retrans`, `rtt`); zapisz stałą przepustowość.',
          'Przełącz nadawcę na `fq` + `bbr` (`sysctl -w net.core.default_qdisc=fq net.ipv4.tcp_congestion_control=bbr`), powtórz `iperf3` oraz porównaj przepustowość i stabilność RTT.',
          'Wycofaj zmiany przez `tc qdisc del dev veth1 root` i przywróć `cubic` + `fq_codel`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: core-engineering / core-quic-http3-tls13
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-quic-http3-tls13',
    {
      title: 'QUIC (RFC 9000), HTTP/3 через UDP/443, міграція з’єднань, ризики 0-RTT та компроміси NGFW',
      overview: 'QUIC (RFC 9000) та HTTP/3 (RFC 9114) переносять надійний, зашифрований, мультиплексований транспорт із ядра TCP у простір користувача поверх UDP/443 із безпосередньо вбудованим у рукостискання TLS 1.3. Хоча QUIC усуває міжпотокове блокування голови черги (HoL) TCP, прискорює встановлення з’єднання до 1-RTT (або 0-RTT) і зберігає активні завантаження при переході з Wi-Fi на 5G через Connection ID, він одночасно ламає традиційну видимість NGFW, безстанові припущення L4 ECMP та завершення неактивних сесій за TCP-прапорами — змушуючи мережевих архітекторів свідомо обирати між інспекцією HTTP/2 по TCP та пропуском непрозорого UDP/443.',
      keyConcepts: [
        {
          term: 'Рукостискання QUIC та усунення транспортного HoL-блокування',
          detail: 'HTTP/2 поверх TCP ділить один байтовий потік: втрата єдиного пакета TCP зупиняє в ядрі отримувача всі мультиплексовані потоки HTTP до завершення ретрансмісії. QUIC реалізує незалежну надійність для кожного потоку всередині шифрованих кадрів UDP — втрата пакета в Stream 4 затримує лише Stream 4, тоді як Stream 8 доставляється миттєво.'
        },
        {
          term: 'Інтегрований TLS 1.3 (1-RTT) і шифрування заголовків',
          detail: 'QUIC вбудовує кадри `CRYPTO` TLS 1.3 безпосередньо у своє рукостискання (загалом 1-RTT для транспорту + криптографії проти 2-RTT для TCP + TLS 1.3). Майже всі транспортні метадані — номери пакетів, ACK, ідентифікатори потоків та кадри закриття з’єднання — захищені AEAD-шифруванням, що запобігає закостенінню (ossification) через проміжні вузли.'
        },
        {
          term: 'Connection ID (CID) та безшовна міграція під час роумінгу',
          detail: 'QUIC ідентифікує сесії за явними Connection ID змінної довжини (`DCID`/`SCID`), а не за 4-кортежем IP/порт. Коли ноутбук переходить із корпоративного Wi-Fi на LTE (змінюючи клієнтський IP/порт NAT), він передає пакети з тим самим серверним CID; сервер перевіряє новий шлях кадрами `PATH_CHALLENGE` / `PATH_RESPONSE`, не розриваючи TLS чи потоки HTTP/3.'
        },
        {
          term: 'Ранні дані 0-RTT та ризик атаки повторного відтворення (Replay)',
          detail: 'Повторні клієнти, які мають квиток відновлення TLS 1.3, можуть надсилати HTTP-запити вже в першому початковому пакеті (`0-RTT`). Проте дані `0-RTT` НЕ мають прямої секретності (forward secrecy) і МОЖУТЬ бути перехоплені та повторно відтворені зловмисником на шляху — тому сервери ПОВИННІ відхиляти `0-RTT` для неідемпотентних операцій (`POST`, платежі, зміни автентифікації) або застосовувати суворі одноразові кеші проти повтору.'
        },
        {
          term: 'Інспекція NGFW, захист від ампліфікації та політика щодо UDP/443',
          detail: 'Оскільки QUIC шифрує транспортні заголовки і не має TCP `SYN`/`FIN`/`RST`, NGFW не можуть виконувати традиційне SSL Forward Proxy MITM без термінації чи зниження версії QUIC, переповнюють таблиці UDP-сесій через очікування 60с+ таймерів неактивності та стикаються зі збоями при міграції CID у кластерах фаєрволів. Підприємства з вимогами DLP/IPS зазвичай коректно блокують `UDP/443`, щоб браузери перемикалися на інспектований HTTP/2 по `TCP/443`.'
        }
      ],
      architectureDetails: [
        'Path MTU у QUIC та доповнення Initial до 1200 байтів: RFC 9000 вимагає, щоб усі пакети QUIC Initial (клієнтська черга та відповіді, обмежені захистом від ампліфікації) доповнювалися щонайменше до 1200 байтів для перевірки мінімального сумісного з IPv6 MTU з першого пакета і запобігання UDP-ампліфікації (сервери не можуть надіслати >3x байтів від отриманого до підтвердження володіння адресою джерела клієнта). Мережі з поламаним тунельним MTU <1200B мовчки відкидають QUIC Initial ще до початку рукостискання.',
        'L4-балансувальники навантаження та ризики міграції з’єднань: стандартне безстанове хешування ECMP за 5-кортежем ламається, коли клієнт у роумінгу змінює порт NAT — спрямовуючи наступні пакети на інший бекенд-сервер без стану TLS/QUIC. Продуктові кластери QUIC кодують токен маршрутизації сервера/воркера всередині вибраного сервером `DCID`, щоб L4-балансувальники (Envoy/Katran/Maglev) маршрутизували стабільно за `DCID`, а не за 5-кортежем.',
        'Передумови та попередження про операційний ризик: блокування `UDP/443` на корпоративних NGFW для забезпечення DLP-інспекції TLS/HTTP2 шляхом мовчазного відкидання (`drop`) без надсилання ICMP Port Unreachable або вирізання заголовків `Alt-Svc` змушує браузери чекати таймерів гонитви Happy Eyeballs (~300 ms затримки відкату при кожному холодному завантаженні домену) і ламає нативні клієнти, що працюють лише по QUIC (наприклад, деякі мобільні API чи клієнти телеметрії HTTP/3). І навпаки, увімкнення `0-RTT` (`ssl_early_data on`) на маршрутах API, що змінюють стан, без перевірки `Early-Data: 1` на рівні застосунку створює критичні вразливості повторного відтворення.',
        'Детермінований відкат (Rollback): тримайте `ssl_early_data off;` за замовчуванням, доки шлюзи API не перевіряють ідемпотентність заголовків `Early-Data`. На крайових проксі/фаєрволах негайно відкочуйте оголошення HTTP/3, вилучаючи `listen 443 quic` та заголовок відповіді `Alt-Svc: h3=":443"` (або задаючи `Alt-Svc: clear`), і повертайте правила дозволу/блокування `UDP/443` на фаєрволі з конфігурації під контролем версій.'
      ],
      cliTitles: [
        'NGINX HTTP/3 (QUIC UDP/443) + безпечний Alt-Svc та вимкнений ризик Replay 0-RTT',
        'Перевірка рукостискання HTTP/3 QUIC, доповнення Initial (1200B), CID і діагностика відкату'
      ],
      comparisonTable: {
        title: 'HTTP/2 поверх TCP+TLS 1.3 проти HTTP/3 поверх QUIC (RFC 9000 / 9114)',
        headers: ['Характеристика', 'HTTP/2 (TCP + TLS 1.3)', 'HTTP/3 (QUIC поверх UDP/443)'],
        rows: [
          [
            'RTT рукостискання',
            '2-RTT холодний старт (1 TCP + 1 TLS 1.3)',
            '1-RTT холодний (транспорт + TLS 1.3 разом); 0-RTT при відновленні'
          ],
          [
            'Мультиплексування потоків',
            'Єдиний потік TCP -> HoL-блокування при втраті пакета',
            'Незалежні потоки QUIC -> нульове міжпотокове HoL-блокування'
          ],
          [
            'Мережевий роумінг',
            'Прив’язаний до 4-кортежу -> розривається при переході з Wi-Fi на 5G',
            'Міграція за Connection ID (`DCID`) переживає зміну IP/порту'
          ],
          [
            'Видимість NGFW та MITM',
            'Прапори TCP + відкритий TLS SNI + зрілі проксі розшифрування TLS',
            'Шифровані заголовки; корпоративні NGFW часто блокують UDP/443 для переходу на H2'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі скаржаться на повільне початкове відкриття сторінок (~300–500 ms зайвої затримки) при зверненні до зовнішніх SaaS-додатків через корпоративний NGFW',
          causes: [
            'NGFW мовчки відкидає `UDP/443` (QUIC) без надсилання ICMP Port Unreachable або вилучення `Alt-Svc` у розшифрованих HTTP-заголовках, через що браузери запускають гонитву QUIC і чекають завершення таймера відкату Happy Eyeballs перед перемиканням на `TCP/443`.'
          ],
          resolution: [
            'Перевірте через `tshark -f "udp port 443"`, чи залишаються пакети QUIC Initial клієнта без жодної відповіді, тоді як TCP/443 успішно з’єднується через 300 мс.',
            'Або явно дозвольте QUIC для довірених напрямків без DLP, АБО налаштуйте правило блокування додатку `quic` на NGFW так, щоб воно миттєво повертало deny/ICMP unreachable (і вирізало `Alt-Svc` у розшифрованому HTTP/2) для миттєвого обходу QUIC браузерами.'
          ]
        },
        {
          symptom: 'З’єднання HTTP/3 не встановлюються через міжсайтовий тунель IPsec/GRE, хоча HTTP/2 працює нормально',
          causes: [
            'Пакети QUIC Initial доповнюються до >=1200 байтів із прапором Don’t Fragment (`DF=1`) (або MTU тунелю падає нижче 1200B), а проміжні маршрутизатори не доставляють ICMP Packet Too Big/Frag Needed.'
          ],
          resolution: [
            'Перевірте ефективний MTU тунелю (`ip route get <dest>`); переконайтеся, що ефективний IP path MTU >= 1280 байтів і дозволено ICMP Type 3 Code 4 (IPv4) / ICMPv6 Type 2 (IPv6).',
            'Перевірте `ping -M do -s 1200 <target>` через тунель, щоб підтвердити проходження кадрів 1228B+ без фрагментації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому HTTP/3 поверх QUIC усуває блокування голови черги (HoL), яке вражає HTTP/2 поверх TCP, і де HoL-блокування все ще може виникати?',
          a: 'HTTP/2 мультиплексує паралельні потоки всередині єдиного байтового потоку TCP; якщо втрачається один TCP-сегмент із даними Stream A, ядро ОС отримувача буферизує всі наступні сегменти (навіть повні кадри для Stream B і C), доки прогалина не буде ретрансльована. QUIC розміщує по-потокову нумерацію та ретрансмісію всередині шифрованих кадрів UDP у просторі користувача, тож втрата пакета в Stream A призупиняє лише Stream A, тоді як Streams B і C доставляються одразу. Проте HoL-блокування все ще може виникати на прикладному рівні, якщо оновлення таблиці заголовків QPACK у HTTP/3 залежать від втраченого пакета потоку кодувальника, або всередині одного потоку масової передачі.'
        },
        {
          q: 'Який ризик безпеки робить ранні дані QUIC `0-RTT` небезпечними для API-ендпоінтів і як архітектори мають його знижувати?',
          a: 'QUIC `0-RTT` дозволяє повторному клієнту вкласти прикладні дані вже у найперший пакет Initial за допомогою кешованого PSK до того, як сервер підтвердить свіжість сесії. Оскільки зловмисник на шляху може перехопити й багаторазово відтворити цю першу UDP-дейтаграму на сервер, `0-RTT` не має захисту від повтору (replay protection) та прямої секретності. Архітектори пом’якшують це, вимикаючи `ssl_early_data` або суворо відхиляючи `0-RTT` (`HTTP 425 Too Early`) для всіх неідемпотентних методів (`POST`, `PUT`, `DELETE`, автентифікація/фінансові виклики) та використовуючи одноразові фільтри Блума проти повторів на крайових шлюзах.'
        },
        {
          q: 'Чому багато підприємств із високими вимогами до безпеки навмисно блокують `UDP/443` (QUIC) на периметрових фаєрволах і що при цьому відбувається з браузерами?',
          a: 'Корпоративні NGFW покладаються на TLS Forward Proxy MITM, App-ID та інспекцію IPS/DLP, побудовану навколо автоматів станів TCP і читабельних потоків TCP/TLS. QUIC шифрує транспортні заголовки, не може бути прозоро розшифрований застарілими TCP SSL-проксі та оминає DLP-правила на базі TCP. Коли підприємство блокує `UDP/443`, сучасні браузери виявляють відмову UDP через гонитву Happy Eyeballs і прозоро перемикаються на HTTP/2 або HTTP/1.1 по `TCP/443` — де NGFW може нормально інспектувати й розшифровувати трафік.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аналіз кадрів QUIC Initial, Connection ID і корпоративного відкату на HTTP/2',
        objectives: [
          'Перевірити доповнення QUIC Initial до 1200B, Connection ID та узгодження HTTP/3 за допомогою `curl` і `tshark`.',
          'Спостерігати затримку відкату браузера/клієнта при мовчазному блокуванні `UDP/443` порівняно з чистим відхиленням.'
        ],
        steps: [
          'Налаштуйте ізольований лабораторний контейнер NGINX/Caddy, що слухає `TCP/443` і `UDP/443` з `Alt-Svc: h3=":443"`.',
          'Запустіть `tshark` із фільтром `udp.port == 443` під час виклику `curl --http3-only`; перевірте довжину Initial >= 1200B та огляньте `DCID`/`SCID`.',
          'Додайте правило `DROP` у `iptables`/`nftables` на `UDP/443` і виміряйте час відкату через `curl --http3`, а потім замініть `DROP` на `REJECT --reject-with icmp-port-unreachable` і порівняйте час встановлення з’єднання.',
          'Чисто відкотіть правила фаєрволу та конфігурацію контейнера.'
        ]
      }
    },
    {
      title: 'QUIC (RFC 9000), HTTP/3 po UDP/443, migracja połączeń, ryzyko 0-RTT i kompromisy NGFW',
      overview: 'QUIC (RFC 9000) oraz HTTP/3 (RFC 9114) przenoszą niezawodny, szyfrowany i multipleksowany transport z jądra TCP do przestrzeni użytkownika po UDP/443 z TLS 1.3 wbudowanym bezpośrednio w handshake. Choć QUIC eliminuje między-strumieniową blokadę początku kolejki (HoL) TCP, skraca zestawienie połączenia do 1-RTT (lub 0-RTT) i utrzymuje aktywne pobierania przy przejściu z Wi-Fi na 5G dzięki Connection ID, jednocześnie psuje tradycyjną widoczność NGFW, bezstanowe założenia L4 ECMP oraz zamykanie nieaktywnych sesji po flagach TCP — zmuszając architektów sieci do świadomego wyboru między inspekcją HTTP/2 po TCP a przepuszczaniem nieprzejrzystego ruchu UDP/443.',
      keyConcepts: [
        {
          term: 'Handshake QUIC i eliminacja transportowej blokady HoL',
          detail: 'HTTP/2 po TCP dzieli jeden strumień bajtów: utrata pojedynczego pakietu TCP wstrzymuje w jądrze odbiorcy wszystkie multipleksowane strumienie HTTP aż do retransmisji. QUIC realizuje niezależną niezawodność dla każdego strumienia wewnątrz szyfrowanych ramek UDP — zgubienie pakietu w Stream 4 opóźnia wyłącznie Stream 4, podczas gdy Stream 8 dociera natychmiast.'
        },
        {
          term: 'Zintegrowany TLS 1.3 (1-RTT) i szyfrowanie nagłówków',
          detail: 'QUIC osadza ramki `CRYPTO` z TLS 1.3 bezpośrednio w swoim handshake (łącznie 1-RTT dla transportu + kryptografii vs 2-RTT dla TCP + TLS 1.3). Niemal wszystkie metadane transportowe — numery pakietów, potwierdzenia ACK, ID strumieni i ramki zamykające — są szyfrowane AEAD, co zapobiega skostnieniu (ossification) przez urządzenia pośredniczące.'
        },
        {
          term: 'Connection ID (CID) i płynna migracja w roamingu',
          detail: 'QUIC identyfikuje sesje za pomocą jawnych Connection ID o zmiennej długości (`DCID`/`SCID`) zamiast 4-krotki IP/port. Gdy laptop przełącza się z firmowego Wi-Fi na LTE (zmieniając IP klienta i port NAT), wysyła pakiety z tym samym CID serwera; serwer weryfikuje nową ścieżkę ramkami `PATH_CHALLENGE` / `PATH_RESPONSE` bez zrywania TLS ani strumieni HTTP/3.'
        },
        {
          term: 'Wczesne dane 0-RTT i ryzyko ataku powtórzeniowego (Replay)',
          detail: 'Powracający klienci posiadający bilet wznowienia TLS 1.3 mogą przesłać żądania HTTP już w pierwszym locie Initial (`0-RTT`). Jednak dane `0-RTT` NIE zapewniają utajniania z wyprzedzeniem (forward secrecy) i MOGĄ zostać przechwycone oraz powtórzone przez atakującego na ścieżce — dlatego serwery MUSZĄ odrzucać `0-RTT` dla operacji nieidempotentnych (`POST`, płatności, zmiany uwierzytelniania) lub egzekwować rygorystyczne jednorazowe bufory anty-replay.'
        },
        {
          term: 'Inspekcja NGFW, ochrona przed amplifikacją i polityka UDP/443',
          detail: 'Ponieważ QUIC szyfruje nagłówki transportowe i nie ma flag TCP `SYN`/`FIN`/`RST`, zapory NGFW nie potrafią wykonać klasycznego SSL Forward Proxy MITM bez terminacji/degradacji QUIC, przepełniają tablice sesji UDP z powodu 60s+ timerów bezczynności i mają problem z migracją CID w klastrach stanowych. Organizacje wymagające DLP/IPS zazwyczaj czysto blokują `UDP/443`, wymuszając spadek przeglądarek do inspektowanego HTTP/2 po `TCP/443`.'
        }
      ],
      architectureDetails: [
        'Path MTU w QUIC i dopełnienie Initial do 1200 bajtów: RFC 9000 nakazuje dopełnianie wszystkich pakietów QUIC Initial (lot klienta i odpowiedzi ograniczone ochroną przed amplifikacją) do co najmniej 1200 bajtów, by od razu zweryfikować minimalne MTU zgodne z IPv6 i zapobiec amplifikacji UDP (serwery nie mogą wysłać >3x bajtów niż odebrały przed potwierdzeniem adresu źródłowego klienta). Sieci z uszkodzonym tunelowym MTU <1200B po cichu odrzucają QUIC Initial jeszcze przed nawiązaniem sesji.',
        'Load balancery L4 i pułapki migracji połączeń: standardowe bezstanowe haszowanie ECMP po 5-krotce zawodzi, gdy klient w roamingu zmienia port NAT — kierując kolejne pakiety na inny serwer backendu bez stanu TLS/QUIC. Produkcyjne klastry QUIC kodują token routingu serwera/workera w przydzielanym przez serwer `DCID`, dzięki czemu balancery L4 (Envoy/Katran/Maglev) trasują spójnie po `DCID` zamiast 5-krotki.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: blokowanie `UDP/443` na korporacyjnych zaporach NGFW na rzecz inspekcji DLP TLS/HTTP2 poprzez ciche porzucanie (`drop`) bez zwracania ICMP Port Unreachable lub usuwania nagłówków `Alt-Svc` zmusza przeglądarki do czekania na timery wyścigu Happy Eyeballs (~300 ms opóźnienia przy każdym zimnym ładowaniu domeny) i psuje natywne aplikacje wyłącznie QUIC (np. niektóre mobilne API lub klientów telemetrii HTTP/3). Z kolei włączenie `0-RTT` (`ssl_early_data on`) na trasach API zmieniających stan bez weryfikacji `Early-Data: 1` w aplikacji otwiera krytyczne podatności replay.',
        'Deterministyczny rollback: utrzymuj domyślnie `ssl_early_data off;`, dopóki bramy API nie będą wymuszać kontroli idempotentności dla nagłówków `Early-Data`. Na brzegowych proxy/zaporach natychmiast wycofaj rozgłaszanie HTTP/3, usuwając `listen 443 quic` i nagłówek odpowiedzi `Alt-Svc: h3=":443"` (lub ustawiając `Alt-Svc: clear`), oraz przywróć reguły blokady/zezwolenia `UDP/443` z repozytorium polityk bezpieczeństwa.'
      ],
      cliTitles: [
        'NGINX HTTP/3 (QUIC UDP/443) + bezpieczny Alt-Svc i wyłączone ryzyko Replay 0-RTT',
        'Weryfikacja handshake HTTP/3 QUIC, dopełnienia Initial (1200B), CID i diagnostyka fallbacku'
      ],
      comparisonTable: {
        title: 'Porównanie HTTP/2 po TCP+TLS 1.3 vs HTTP/3 po QUIC (RFC 9000 / 9114)',
        headers: ['Cecha', 'HTTP/2 (TCP + TLS 1.3)', 'HTTP/3 (QUIC po UDP/443)'],
        rows: [
          [
            'RTT handshake',
            '2-RTT na zimno (1 TCP + 1 TLS 1.3)',
            '1-RTT na zimno (transport + TLS 1.3 łącznie); 0-RTT wznowione'
          ],
          [
            'Multipleksowanie strumieni',
            'Pojedynczy strumień TCP -> blokada HoL przy stracie pakietu',
            'Niezależne strumienie QUIC -> zero między-strumieniowego HoL'
          ],
          [
            'Roaming sieciowy',
            'Związane z 4-krotką -> zrywa przy przejściu z Wi-Fi na 5G',
            'Migracja Connection ID (`DCID`) przetrwa zmiany IP/portu'
          ],
          [
            'Widoczność NGFW i MITM',
            'Flagi TCP + jawny TLS SNI + dojrzałe proxy deszyfrujące TLS',
            'Szyfrowane nagłówki; firmowe NGFW często blokują UDP/443, wymuszając H2'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy odczuwają wolne wstępne ładowanie stron (~300–500 ms dodatkowego opóźnienia) podczas łączenia się z zewnętrznymi aplikacjami SaaS przez firmowy NGFW',
          causes: [
            'NGFW po cichu porzuca `UDP/443` (QUIC) bez wysyłania ICMP Port Unreachable ani usuwania `Alt-Svc` z odszyfrowanych nagłówków HTTP, zmuszając przeglądarki do wyścigu QUIC i odczekania timera Happy Eyeballs przed przejściem na `TCP/443`.'
          ],
          resolution: [
            'Sprawdź za pomocą `tshark -f "udp port 443"`, czy pakiety QUIC Initial klienta pozostają bez odpowiedzi, podczas gdy TCP/443 nawiązuje połączenie po 300 ms.',
            'Zezwól jawnie na QUIC dla zaufanych celów bez DLP ALBO skonfiguruj regułę blokującą aplikację `quic` na NGFW tak, aby natychmiast odsyłała deny/ICMP unreachable (oraz usuwała `Alt-Svc` z odszyfrowanego HTTP/2), dzięki czemu przeglądarki ominą QUIC od razu.'
          ]
        },
        {
          symptom: 'Połączenia HTTP/3 nie zestawiają się przez tunel site-to-site IPsec/GRE, mimo że HTTP/2 działa prawidłowo',
          causes: [
            'Pakiety QUIC Initial są dopełniane do >=1200 bajtów z ustawioną flagą Don’t Fragment (`DF=1`) (lub MTU tunelu spada poniżej 1200B), a routery pośrednie nie dostarczają ICMP Packet Too Big/Frag Needed.'
          ],
          resolution: [
            'Sprawdź efektywne MTU tunelu (`ip route get <dest>`); upewnij się, że efektywne IP path MTU >= 1280 bajtów i przepuszczasz ICMP Type 3 Code 4 (IPv4) / ICMPv6 Type 2 (IPv6).',
            'Przetestuj `ping -M do -s 1200 <target>` przez tunel, by potwierdzić przejście ramek 1228B+ bez fragmentacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego HTTP/3 po QUIC eliminuje blokadę HoL występującą w HTTP/2 po TCP i gdzie blokada HoL może nadal wystąpić?',
          a: 'HTTP/2 multipleksuje równoległe strumienie w jednym bajtowym strumieniu TCP; jeśli zginie jeden segment TCP niosący Stream A, jądro systemu odbiorcy buforuje wszystkie kolejne segmenty (nawet kompletne ramki dla Stream B i C), aż luka zostanie retransmitowana. QUIC umieszcza numerację i retransmisję osobno dla każdego strumienia wewnątrz szyfrowanych ramek UDP w przestrzeni użytkownika, więc zgubienie pakietu w Stream A wstrzymuje tylko Stream A, a Stream B i C są dostarczane od razu. Blokada HoL może jednak nadal wystąpić w warstwie aplikacji, jeśli aktualizacje tabeli nagłówków QPACK w HTTP/3 zależą od utraconego pakietu strumienia kodera lub wewnątrz pojedynczego masowego strumienia.'
        },
        {
          q: 'Jakie zagrożenie bezpieczeństwa czyni wczesne dane QUIC `0-RTT` niebezpiecznymi dla endpointów API i jak architekci powinni je ograniczać?',
          a: 'QUIC `0-RTT` pozwala powracającemu klientowi dołączyć dane aplikacji już do pierwszego pakietu Initial z użyciem buforowanego PSK, zanim serwer potwierdzi świeżość sesji. Ponieważ atakujący na ścieżce może przechwycić i wielokrotnie odtworzyć ten pierwszy datagram UDP do serwera, `0-RTT` nie ma ochrony przed powtórzeniem ani utajniania z wyprzedzeniem. Architekci ograniczają to ryzyko, wyłączając `ssl_early_data` lub bezwzględnie odrzucając `0-RTT` (`HTTP 425 Too Early`) dla wszystkich metod nieidempotentnych (`POST`, `PUT`, `DELETE`, wywołania uwierzytelniające/finansowe) oraz stosując jednorazowe filtry Blooma anty-replay na bramach brzegowych.'
        },
        {
          q: 'Dlaczego wiele organizacji o zaostrzonych wymogach bezpieczeństwa celowo blokuje `UDP/443` (QUIC) na zaporach brzegowych i co dzieje się wówczas z przeglądarkami?',
          a: 'Korporacyjne zapory NGFW opierają się na TLS Forward Proxy MITM, App-ID oraz inspekcji IPS/DLP zbudowanej wokół automatów stanów TCP i czytelnych przepływów TCP/TLS. QUIC szyfruje nagłówki transportowe, nie może zostać przezroczyście odszyfrowany przez tradycyjne proxy SSL TCP i omija reguły DLP oparte na TCP. Gdy organizacja blokuje `UDP/443`, nowoczesne przeglądarki wykrywają awarię UDP przez wyścig Happy Eyeballs i bezproblemowo spadają do HTTP/2 lub HTTP/1.1 po `TCP/443` — gdzie NGFW może normalnie inspektować i deszyfrować ruch.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: analiza ramek QUIC Initial, Connection ID i firmowego fallbacku na HTTP/2',
        objectives: [
          'Zweryfikować dopełnienie QUIC Initial do 1200B, Connection ID oraz negocjację HTTP/3 za pomocą `curl` i `tshark`.',
          'Zaobserwować opóźnienie fallbacku przeglądarki/klienta przy cichym blokowaniu `UDP/443` vs czystym odrzucaniu.'
        ],
        steps: [
          'Skonfiguruj izolowany kontener laboratoryjny NGINX/Caddy nasłuchujący na `TCP/443` oraz `UDP/443` z nagłówkiem `Alt-Svc: h3=":443"`.',
          'Uruchom `tshark` z filtrem `udp.port == 443` podczas wywołania `curl --http3-only`; sprawdź długość pakietu Initial >= 1200B i obejrzyj `DCID`/`SCID`.',
          'Dodaj regułę `DROP` w `iptables`/`nftables` na `UDP/443` i zmierz czas fallbacku przez `curl --http3`, a następnie zmień `DROP` na `REJECT --reject-with icmp-port-unreachable` i porównaj czas nawiązania połączenia.',
          'Czysto wycofaj reguły zapory i konfigurację kontenera.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: core-engineering / core-ipv6-nat64-464xlat
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-ipv6-nat64-464xlat',
    {
      title: 'Корпоративний перехід на IPv6: Dual-Stack проти NAT64/DNS64 (RFC 6146/6147), 464XLAT і Happy Eyeballs v2',
      overview: 'Безстрокова експлуатація корпоративного Dual-Stack подвоює таблиці маршрутизації, бази правил фаєрволів, записи IPAM та складність діагностики, але водночас ніяк не вирішує вичерпання RFC 1918 IPv4 у хмарних і Kubernetes-середовищах. Сучасні великі кампуси та мобільні оператори натомість розгортають мережі доступу клієнтів і Pod лише з IPv6 у поєднанні зі stateful NAT64 (RFC 6146), DNS64 (RFC 6147) та 464XLAT (RFC 6877) для застарілих додатків із жорстко вшитими IPv4-літералами — оберігаючись від тихого маскування збоїв механізмом Happy Eyeballs v2 (RFC 8305) під час міграції.',
      keyConcepts: [
        {
          term: 'Dual-Stack проти IPv6-Only + механізми переходу',
          detail: 'Dual-Stack запускає IPv4 і IPv6 наскрізно в кожному VLAN/VRF — це спрощує поступове впровадження, але подвоює ACL, навантаження ARP+ND, супровід DHCPv4+SLAAC/DHCPv6 і залишає нерозв’язаним перекриття RFC 1918. Внутрішній доступ лише по IPv6 усуває керування внутрішнім IPv4 і концентрує IPv4-адреси виключно на прикордонних шлюзах NAT64/PLAT.'
        },
        {
          term: 'NAT64 (RFC 6146) та DNS64 (RFC 6147)',
          detail: 'Коли хост лише з IPv6 робить запит для `legacy.example`, який має лише запис `A` (`198.51.100.10`), резолвер **DNS64** синтезує запис `AAAA`, вбудовуючи 32-бітну адресу IPv4 у префікс NAT64 (`64:ff9b::198.51.100.10`, відомий префікс RFC 6052 Well-Known Prefix `64:ff9b::/96` або Network-Specific Prefix). Шлюз **NAT64** приймає пакети IPv6 для `64:ff9b::/96`, stateful транслює заголовки в IPv4 і відстежує 5-кортежі у своїй Binding Information Base (BIB).'
        },
        {
          term: '464XLAT (CLAT + PLAT, RFC 6877)',
          detail: 'Чистий DNS64/NAT64 не працює, коли застарілі програми жорстко прописують IPv4-літерали (`192.0.2.50`) або використовують лише IPv4 сокет-API (`AF_INET`) в обхід DNS! **464XLAT** розміщує безстановий **CLAT** (Customer-side Translator, трансляція заголовків SIIT `1:1` із RFC 7335 `192.0.0.0/29`) на кінцевому пристрої/CPE для перетворення `IPv4 -> IPv6` у напрямку `64:ff9b::/96`, який мережевий **PLAT** (stateful NAT64) транслює назад у публічний IPv4 (`IPv4 -> IPv6 -> IPv4`).'
        },
        {
          term: 'Happy Eyeballs v2 (RFC 8305)',
          detail: 'Dual-stack клієнти одночасно запитують `AAAA` та `A`; якщо `A` приходить першим, клієнт чекає `50 ms` (Resolution Delay) на `AAAA`, чергує кандидатів IPv6/IPv4 і запускає спроби TCP-з’єднання з інтервалом `250 ms` (Connection Attempt Delay), обираючи першу завершену. Це запобігає 75-секундним зависанням на поламаних шляхах IPv6 — ціною тихого приховування несправних IPv6-мереж від команд експлуатації!'
        },
        {
          term: 'Взаємодія DNSSEC і PREF64 (RFC 8781)',
          detail: 'Оскільки DNS64 переписує відповіді DNS (`A` -> синтезований `AAAA`), stub-резолвер із перевіркою DNSSEC на кінцевій точці відхилить синтезовані записи як підроблені! Поширення `PREF64` в IPv6 Router Advertisements (або DHCPv6/PvD) дозволяє ОС кінцевої точки напряму дізнатися префікс NAT64 і виконувати локальний синтез / CLAT-трансляцію без порушення наскрізного DNSSEC.'
        }
      ],
      architectureDetails: [
        'Накладні витрати заголовків IPv6-до-IPv4 і планування MTU: заголовок IPv6 має розмір 40 байтів (проти 20 байтів у IPv4), тому трансляція IPv4 -> IPv6 на CLAT/NAT64 збільшує розмір пакета на 20 байтів. Переконайтеся, що фабрика доступу IPv6 підтримує щонайменше `1500`–`1520` MTU (або гарантує мінімальний `1280` MTU та генерацію ICMPv6 Packet Too Big Type 2), щоб трансльовані 1500B IPv4-пакети не зникали в чорних дірах.',
        'Well-Known Prefix (`64:ff9b::/96`) проти Network-Specific Prefix (NSP): згідно з обмеженнями RFC 6052/6146 `64:ff9b::/96` НЕ ПОВИНЕН використовуватися для доступу до приватних призначень IPv4 RFC 1918 (деякі стеки відмовляються транслювати `64:ff9b::10.0.0.0/8`), і НІКОЛИ не повинен анонсуватися у глобальну таблицю Інтернету DFZ. Для внутрішніх застарілих серверів лише з IPv4, до яких звертаються IPv6-only клієнти, виділіть окремий `/96` із власного простору GUA/ULA (NSP).',
        'Передумови та попередження про операційний ризик: вимкнення IPv4 (переведення підмережі з Dual-Stack на IPv6-Only) до аудиту залежностей від IPv4-літералів (застарілі VPN, принтери, сервери ліцензій, реєстри контейнерів) і розгортання CLAT (вбудований у Android/iOS/macOS/Windows 11/Linux `clatd`) + `PREF64` миттєво зламає клієнтів із жорстко вшитими IPv4. Недостатній розмір вихідного пулу IPv4 на NAT64 або лімітів сесій `BIB` призведе до глобального вичерпання портів у кампусі. Ніколи не вмикайте DNS64 на суто авторитативних серверах або для зон, які вже містять валідні записи `AAAA` на досяжні цілі IPv6.',
        'Детермінований відкат (Rollback): впроваджуйте IPv6-only + NAT64 на окремому канарейковому VLAN/SSID (`100%` оборотно через повторне ввімкнення DHCPv4). Під час пілотних етапів тримайте пули DHCPv4 на паузі в готовності замість видалення, збережіть списки `exclude` для DNS64 / резервні IP резолверів без DNS64, і миттєво прибирайте опцію з Router Advertisements (`no ipv6 nd ra pref64` / видалення `AdvNAT64Prefix`) + відновлюйте Dual-Stack DHCPv4 у разі відмови застарілих програм.'
      ],
      cliTitles: [
        'Лабораторна конфігурація Linux Jool Stateful NAT64 + BIND9 DNS64 + radvd PREF64',
        'Перевірка синтезу DNS64, стану сесій NAT64 BIB та таймінгів Happy Eyeballs v2'
      ],
      comparisonTable: {
        title: 'Порівняння корпоративних архітектур переходу на IPv6',
        headers: ['Архітектура', 'Адресація клієнта', 'Підтримка програм із IPv4-літералами', 'Операційний профіль і масштабування'],
        rows: [
          [
            'Dual-Stack',
            'IPv4 + IPv6 всюди',
            'Нативна (використовує IPv4 напряму)',
            'Подвоює ACL, маршрутизацію, IPAM, поверхню DHCPv4+ND; зберігає борг RFC 1918'
          ],
          [
            'IPv6-Only + NAT64/DNS64',
            'На доступі лише IPv6',
            'Не працює (програми оминають DNS -> немає `64:ff9b::/96`)',
            'Найчистіша L2/L3 фабрика; потребує прикордонного шлюзу DNS64 + NAT64'
          ],
          [
            'IPv6-Only + 464XLAT',
            'IPv6 у каналі + локальний CLAT IPv4',
            'Повна підтримка через безстановий CLAT -> PLAT',
            'Золотий стандарт для мобільних/корпоративних IPv6-only мереж; спирається на ОС/CPE CLAT + PREF64'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі Dual-Stack не повідомляють про жодні скарги, проте телеметрія IPv6 показує, що 95% трафіку досі йде по застарілому IPv4',
          causes: [
            'Happy Eyeballs v2 (RFC 8305) тихо маскує зламаний шлях IPv6 (відсутній маршрут за замовчуванням, заблокований ICMPv6 Type 2 PTB або асиметрична політика фаєрволу IPv6), перемикаючись на IPv4 за 250 мс.'
          ],
          resolution: [
            'Не покладайтеся на скарги користувачів Dual-Stack для перевірки здоров’я IPv6! Запускайте явний синтетичний моніторинг `curl -6` / `ping -6` із кожної підмережі.',
            'Захоплюйте `icmpv6.type == 2` та IPv6 TCP SYN на периметровому фаєрволі, щоб полагодити зламане плече IPv6 до переведення підмереж на IPv6-only.'
          ]
        },
        {
          symptom: 'Застарілий настільний агент падає з помилкою "Network Unreachable" в IPv6-only VLAN, хоча веббраузери досягають того самого IPv4-only сервера через NAT64/DNS64',
          causes: [
            'Настільний агент підключається до жорстко вшитого IPv4-літерала (наприклад, `198.51.100.50:8443`) або викликає `getaddrinfo` лише з `AF_INET`, оминаючи синтез DNS64.',
            'На клієнтській ОС немає активного демона CLAT (або в RA не передавалася опція `PREF64`, що завадило автоматичній активації CLAT).'
          ],
          resolution: [
            'Перевірте, чи анонсує маршрутизатор `PREF64` (`radvd` / IOS-XE RA) та чи активувала ОС кінцевої точки свій локальний інтерфейс CLAT (`192.0.0.x`).',
            'Або увімкніть CLAT на ОС/CPE (`464XLAT`) + `PREF64`, переведіть клієнтський додаток на DNS-запит за іменем хоста, або ізолюйте застарілі клієнти без CLAT до виведення з експлуатації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому чистий NAT64/DNS64 не працює для застарілих програм із IPv4-літералами і як це вирішує 464XLAT?',
          a: 'DNS64 перехоплює лише DNS-запити `AAAA` для імен хостів без нативних IPv6-записів і повертає синтезовану IPv6-адресу з префіксом `64:ff9b::/96`. Якщо застосунок жорстко вшиває IPv4-літерал (`http://192.0.2.10`) або прив’язується виключно до IPv4-сокетів (`AF_INET`), він узагалі не робить DNS-запиту — тож не отримує IPv6-призначення і зазнає невдачі. 464XLAT впроваджує безстановий транслятор CLAT на кінцевій точці/CPE, який призначає локальну IPv4-адресу (`192.0.0.0/29`), безстаново транслює вихідні пакети IPv4 в IPv6 (`64:ff9b::<dst_ipv4>`) і передає їх на вищестоящий stateful PLAT (NAT64), що перетворює їх назад в IPv4.'
        },
        {
          q: 'Як Happy Eyeballs v2 (RFC 8305) запобігає збоям під час впровадження IPv6 і чому він є палицею з двома кінцями для мережевих архітекторів?',
          a: 'Happy Eyeballs v2 паралельно запускає запити `AAAA` і `A`, чекає до 50 ms, якщо `A` прийшов першим, чергує кандидатів IPv6 та IPv4 і запускає зсунуті спроби TCP `SYN` з інтервалом 250 ms — обираючи найшвидше успішне рукостискання. Хоча це захищає кінцевих користувачів від 75-секундних таймаутів на зламаних шляхах IPv6, водночас воно маскує серйозні проблеми маршрутизації, фаєрволів чи PMTUD для IPv6 за справним резервом IPv4 — створюючи хибну впевненість до самого моменту вимкнення IPv4.'
        },
        {
          q: 'Чому DNS64 конфліктує зі stub-резолверами, що перевіряють DNSSEC, і як RFC 8781 (`PREF64`) усуває цей конфлікт?',
          a: 'DNS64 синтезує запис `AAAA` на рекурсивному резолвері, який ніколи не підписувався авторитативним ключем зони DNSSEC цього домену. Якщо кінцева точка запускає сувору валідацію DNSSEC у stub-резолвері, вона відхиляє непідписаний або неузгоджений запис `AAAA` як підроблений. Анонсування префікса NAT64 безпосередньо в Router Advertisements (`PREF64`, RFC 8781) дає кінцевій точці змогу дізнатися префікс нативно, перевірити автентичний запис `A` через DNSSEC і синтезувати `64:ff9b::/96` локально на хості.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова IPv6-only клієнтської мережі з Jool NAT64, DNS64 та діагностикою Happy Eyeballs',
        objectives: [
          'Продемонструвати синтез `AAAA` у DNS64 та stateful-трансляцію Jool `NAT64` з простору імен лише з IPv6 до сервера лише з IPv4.',
          'Спостерігати, чому IPv4-літерали відмовляють без CLAT (`464XLAT`), та перевірити відкат Happy Eyeballs.'
        ],
        steps: [
          'Створіть три простори імен Linux (`v6client` лише з `2001:db8:10::2/64`, `nat64gw` із подвійним підключенням і Jool `64:ff9b::/96`, а також `v4server` з `192.0.2.10/24`).',
          'Налаштуйте BIND9/Unbound DNS64 на `nat64gw` і перевірте, що `dig AAAA v4only.lab` повертає `64:ff9b::c000:20a`.',
          'Виконайте `curl http://v4only.lab` із `v6client` (успіх через NAT64), а потім протестуйте `curl http://192.0.2.10` (відмова без CLAT, що наочно доводить необхідність 464XLAT).',
          'Чисто приберіть екземпляр Jool та тестові простори імен.'
        ]
      }
    },
    {
      title: 'Korporacyjna migracja do IPv6: Dual-Stack vs NAT64/DNS64 (RFC 6146/6147), 464XLAT i Happy Eyeballs v2',
      overview: 'Utrzymywanie korporacyjnego Dual-Stack w nieskończoność podwaja tablice routingu, bazy reguł zapór, wpisy IPAM i złożoność diagnostyki, a jednocześnie w żaden sposób nie rozwiązuje wyczerpania przestrzeni RFC 1918 IPv4 w środowiskach chmurowych i Kubernetes. Nowoczesne duże kampusy i operatorzy mobilni wdrażają zamiast tego sieci dostępowe klientów i Podów wyłącznie w oparciu o IPv6 w połączeniu ze stanowym NAT64 (RFC 6146), DNS64 (RFC 6147) oraz 464XLAT (RFC 6877) dla starszych aplikacji z zaszytymi literałami IPv4 — uważając jednocześnie na ciche maskowanie awarii przez Happy Eyeballs v2 (RFC 8305) podczas migracji.',
      keyConcepts: [
        {
          term: 'Dual-Stack vs IPv6-Only + mechanizmy przejściowe',
          detail: 'Dual-Stack uruchamia IPv4 i IPv6 end-to-end w każdym VLAN/VRF — ułatwia stopniowe wdrożenie, ale podwaja listy ACL, skalę ARP+ND, utrzymanie DHCPv4+SLAAC/DHCPv6 i nie rozwiązuje nakładania się RFC 1918. Dostęp wewnętrzny wyłącznie IPv6 eliminuje wewnętrzne zarządzanie IPv4 i skupia adresy IPv4 wyłącznie na brzegowych bramach NAT64/PLAT.'
        },
        {
          term: 'NAT64 (RFC 6146) i DNS64 (RFC 6147)',
          detail: 'Gdy host wyłącznie IPv6 wysyła zapytanie o `legacy.example`, który publikuje jedynie rekord `A` (`198.51.100.10`), resolver **DNS64** syntetyzuje rekord `AAAA`, osadzając 32-bitowy adres IPv4 w prefiksie NAT64 (`64:ff9b::198.51.100.10`, znany prefiks RFC 6052 Well-Known Prefix `64:ff9b::/96` lub Network-Specific Prefix). Brama **NAT64** odbiera pakiety IPv6 dla `64:ff9b::/96`, stanowo tłumaczy nagłówki na IPv4 i śledzi 5-krotki w swojej Binding Information Base (BIB).'
        },
        {
          term: '464XLAT (CLAT + PLAT, RFC 6877)',
          detail: 'Czysty DNS64/NAT64 zawodzi, gdy starsze aplikacje mają zaszyte literały IPv4 (`192.0.2.50`) lub używają wyłącznie gniazd IPv4 (`AF_INET`) z pominięciem DNS! **464XLAT** umieszcza bezstanowy **CLAT** (Customer-side Translator, translacja nagłówków SIIT `1:1` z użyciem RFC 7335 `192.0.0.0/29`) na urządzeniu końcowym/CPE, by tłumaczyć `IPv4 -> IPv6` na `64:ff9b::/96`, który sieciowy **PLAT** (stanowy NAT64) tłumaczy z powrotem na publiczny IPv4 (`IPv4 -> IPv6 -> IPv4`).'
        },
        {
          term: 'Happy Eyeballs v2 (RFC 8305)',
          detail: 'Klienci Dual-Stack odpytują `AAAA` i `A` równolegle; jeśli `A` wróci pierwszy, klient czeka `50 ms` (Resolution Delay) na `AAAA`, przeplata kandydatów IPv6/IPv4 i uruchamia próby połączeń TCP co `250 ms` (Connection Attempt Delay), wybierając pierwsze ukończone. Zapobiega to 75-sekundowym zawieszeniom na uszkodzonych ścieżkach IPv6 — kosztem cichego ukrywania zepsutych sieci IPv6 przed zespołami operacyjnymi!'
        },
        {
          term: 'Interakcja DNSSEC i PREF64 (RFC 8781)',
          detail: 'Ponieważ DNS64 przepisuje odpowiedzi DNS (`A` -> zsyntetyzowany `AAAA`), walidujący stub-resolver DNSSEC na urządzeniu końcowym odrzuci zsyntetyzowane rekordy jako sfałszowane! Ogłaszanie `PREF64` w komunikatach IPv6 Router Advertisements (lub DHCPv6/PvD) pozwala systemowi końcowemu poznać prefiks NAT64 bezpośrednio i wykonywać lokalną syntezę/translację CLAT bez naruszania końcowego DNSSEC.'
        }
      ],
      architectureDetails: [
        'Narzut nagłówka IPv6-do-IPv4 i planowanie MTU: nagłówek IPv6 ma 40 bajtów (vs 20 bajtów dla IPv4), więc translacja IPv4 -> IPv6 w CLAT/NAT64 zwiększa rozmiar pakietu o 20 bajtów. Zapewnij w fabryce dostępowej IPv6 co najmniej `1500`–`1520` MTU (lub wymuś minimum `1280` MTU i generowanie ICMPv6 Packet Too Big Type 2), aby przetłumaczone ładunki IPv4 1500B nie wpadały po cichu w czarną dziurę.',
        'Well-Known Prefix (`64:ff9b::/96`) vs Network-Specific Prefix (NSP): zgodnie z ograniczeniami RFC 6052/6146 prefiks `64:ff9b::/96` NIE MOŻE być używany do osiągania prywatnych celów IPv4 RFC 1918 (niektóre stosy odmawiają translacji `64:ff9b::10.0.0.0/8`) i NIGDY nie może wyciekać do globalnej tablicy DFZ Internetu. Wewnętrzne starsze serwery wyłącznie IPv4 używane przez klientów IPv6-only powinny korzystać z dedykowanego `/96` wydzielonego z własnej przestrzeni GUA/ULA (NSP).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wyłączenie IPv4 (przejście podsieci z Dual-Stack na IPv6-Only) przed audytem zależności od literałów IPv4 (starsze VPN, drukarki, serwery licencji, rejestry kontenerów) oraz wdrożeniem CLAT (natywny w Android/iOS/macOS/Windows 11/Linux `clatd`) + `PREF64` natychmiast zepsuje klientów ze sztywno wpisanym IPv4. Zbyt mała pula wyjściowa IPv4 na NAT64 lub limity sesji `BIB` wywołają globalne wyczerpanie portów w kampusie. Nigdy nie wdrażaj DNS64 na serwerach wyłącznie autorytatywnych ani dla stref posiadających już prawidłowe rekordy `AAAA` prowadzące do osiągalnych celów IPv6.',
        'Deterministyczny rollback: wdrażaj IPv6-only + NAT64 etapami na dedykowanym kanarkowym VLAN/SSID (`100%` odwracalne poprzez ponowne włączenie DHCPv4). Podczas pilotaży utrzymuj zakresy DHCPv4 wstrzymane w gotowości zamiast ich usuwania, zachowaj listy `exclude` DNS64 / zapasowe IP resolverów bez DNS64 i natychmiast wycofuj opcję z Router Advertisements (`no ipv6 nd ra pref64` / usunięcie `AdvNAT64Prefix`) + przywracaj Dual-Stack DHCPv4 w razie awarii starszych aplikacji.'
      ],
      cliTitles: [
        'Konfiguracja laboratoryjna Linux Jool Stateful NAT64 + BIND9 DNS64 + radvd PREF64',
        'Weryfikacja syntezy DNS64, stanu sesji NAT64 BIB i czasów Happy Eyeballs v2'
      ],
      comparisonTable: {
        title: 'Porównanie korporacyjnych architektur przejścia na IPv6',
        headers: ['Architektura', 'Adresacja klienta', 'Obsługa aplikacji z literałem IPv4', 'Profil operacyjny i skalowanie'],
        rows: [
          [
            'Dual-Stack',
            'IPv4 + IPv6 wszędzie',
            'Natywna (używa IPv4 bezpośrednio)',
            'Podwaja ACL, routing, IPAM, powierzchnię DHCPv4+ND; utrzymuje dług RFC 1918'
          ],
          [
            'IPv6-Only + NAT64/DNS64',
            'Wyłącznie IPv6 w dostępie',
            'Zawodzi (aplikacje omijają DNS -> brak `64:ff9b::/96`)',
            'Najczystsza fabryka L2/L3; wymaga bramy brzegowej DNS64 + NAT64'
          ],
          [
            'IPv6-Only + 464XLAT',
            'IPv6 na kablu + lokalny CLAT IPv4',
            'Pełne wsparcie przez bezstanowy CLAT -> PLAT',
            'Złoty standard dla sieci mobilnych/korporacyjnych IPv6-only; opiera się na OS/CPE CLAT + PREF64'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Korporacyjni użytkownicy Dual-Stack nie zgłaszają żadnych skarg, a jednak obserwowalność IPv6 wykazuje, że 95% ruchu nadal płynie po starym IPv4',
          causes: [
            'Happy Eyeballs v2 (RFC 8305) po cichu maskuje uszkodzoną ścieżkę IPv6 (brak trasy domyślnej, zablokowane ICMPv6 Type 2 PTB lub asymetryczna polityka zapory IPv6), przechodząc na IPv4 w 250 ms.'
          ],
          resolution: [
            'Nie polegaj na braku skarg użytkowników Dual-Stack przy walidacji sprawności IPv6! Uruchom jawny monitoring syntetyczny `curl -6` / `ping -6` z każdej podsieci.',
            'Przechwytuj `icmpv6.type == 2` i pakiety IPv6 TCP SYN na zaporze brzegowej, by naprawić uszkodzoną nogę IPv6 przed przeniesieniem podsieci na IPv6-only.'
          ]
        },
        {
          symptom: 'Starszy agent desktopowy kończy się błędem „Network Unreachable” w sieci VLAN IPv6-only, choć przeglądarki otwierają ten sam serwer wyłącznie IPv4 przez NAT64/DNS64',
          causes: [
            'Agent desktopowy łączy się z zahardkodowanym literałem IPv4 (np. `198.51.100.50:8443`) lub wywołuje `getaddrinfo` wyłącznie dla `AF_INET`, omijając syntezę DNS64.',
            'System klienta nie ma aktywnego demona CLAT (lub pominięto opcję `PREF64` w RA, co uniemożliwiło automatyczną aktywację CLAT).'
          ],
          resolution: [
            'Zweryfikuj, czy router rozgłasza `PREF64` (`radvd` / IOS-XE RA) i potwierdź, czy system końcówki aktywował lokalny interfejs CLAT (`192.0.0.x`).',
            'Włącz CLAT w OS/CPE (`464XLAT`) + `PREF64`, zmigruj aplikację kliencką na rozwiązywanie nazw DNS albo odizoluj starszych klientów bez CLAT do czasu ich wycofania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego czysty NAT64/DNS64 nie działa ze starszymi aplikacjami używającymi literałów IPv4 i jak rozwiązuje to 464XLAT?',
          a: 'DNS64 przechwytuje wyłącznie zapytania DNS `AAAA` dla nazw hostów pozbawionych natywnych rekordów IPv6, zwracając zsyntetyzowany adres IPv6 z prefiksu `64:ff9b::/96`. Jeśli aplikacja ma na sztywno wpisany literał IPv4 (`http://192.0.2.10`) lub wiąże się wyłącznie do gniazd IPv4 (`AF_INET`), w ogóle nie wysyła zapytania DNS — więc nie ma celu IPv6 i zawodzi. 464XLAT wprowadza bezstanowy translator CLAT na urządzeniu końcowym/CPE, który przydziela lokalny adres IPv4 (`192.0.0.0/29`), bezstanowo tłumaczy wychodzące pakiety IPv4 na IPv6 (`64:ff9b::<dst_ipv4>`) i pozwala nadrzędnemu stanowymu PLAT (NAT64) przetłumaczyć je z powrotem na IPv4.'
        },
        {
          q: 'W jaki sposób Happy Eyeballs v2 (RFC 8305) zapobiega awariom podczas wdrażania IPv6 i dlaczego bywa mieczem obosiecznym dla architektów sieci?',
          a: 'Happy Eyeballs v2 wysyła równoległe zapytania `AAAA` i `A`, czeka do 50 ms jeśli `A` dotrze pierwszy, przeplata kandydatów IPv6 i IPv4 oraz inicjuje naprzemienne próby TCP `SYN` co 250 ms — wybierając najszybszy udany handshake. Choć chroni to użytkowników końcowych przed 75-sekundowymi timeoutami na uszkodzonych ścieżkach IPv6, jednocześnie maskuje poważne awarie routingu, zapór czy PMTUD dla IPv6 za sprawnym fallbackiem IPv4 — usypiając czujność zespołów aż do chwili wyłączenia IPv4.'
        },
        {
          q: 'Dlaczego DNS64 wchodzi w konflikt z walidującymi stub-resolverami DNSSEC i jak RFC 8781 (`PREF64`) rozwiązuje ten konflikt?',
          a: 'DNS64 syntetyzuje rekord `AAAA` na resolverze rekurencyjnym, który nigdy nie został podpisany autorytatywnym kluczem strefy DNSSEC danej domeny. Jeśli końcówka uruchamia ścisły walidator DNSSEC w stub-resolverze, odrzuca niepodpisany lub niezgodny rekord `AAAA` jako sfałszowany. Rozgłaszanie prefiksu NAT64 bezpośrednio w Router Advertisements (`PREF64`, RFC 8781) pozwala końcówce poznać prefiks natywnie, zweryfikować autentyczny rekord `A` przez DNSSEC i zsyntetyzować `64:ff9b::/96` lokalnie na hoście.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa sieci klienckiej wyłącznie IPv6 z Jool NAT64, DNS64 i diagnostyką Happy Eyeballs',
        objectives: [
          'Zademonstrować syntezę `AAAA` w DNS64 oraz stanową translację Jool `NAT64` z przestrzeni nazw wyłącznie IPv6 do serwera wyłącznie IPv4.',
          'Zaobserwować, dlaczego literały IPv4 zawodzą bez CLAT (`464XLAT`), i zweryfikować fallback Happy Eyeballs.'
        ],
        steps: [
          'Utwórz trzy linuksowe przestrzenie nazw (`v6client` wyłącznie z `2001:db8:10::2/64`, `nat64gw` dwuinterfejsową z Jool `64:ff9b::/96` oraz `v4server` z `192.0.2.10/24`).',
          'Skonfiguruj BIND9/Unbound DNS64 na `nat64gw` i potwierdź, że `dig AAAA v4only.lab` zwraca `64:ff9b::c000:20a`.',
          'Wykonaj `curl http://v4only.lab` z `v6client` (działa przez NAT64), a następnie przetestuj `curl http://192.0.2.10` (kończy się błędem bez CLAT, dowodząc potrzeby 464XLAT).',
          'Czysto usuń instancję Jool i testowe przestrzenie nazw.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: core-engineering / ot-purdue-iec62443-conduits
  // =========================================================================
  regTopic(
    'core-engineering',
    'ot-purdue-iec62443-conduits',
    {
      title: 'Глибокоешелонований захист промислових OT: зони й канали Purdue / IEC 62443, протоколи, віддалений доступ підрядників та brownfield NAC',
      overview: 'Забезпечення безпеки Operational Technology (OT) та Industrial Control Systems (ICS) перевертає стандартні ІТ-пріоритети: Безпека виробництва (Safety) та Доступність (Availability) стоять перед Конфіденційністю, застарілі PLC часто не можна оновлювати чи перезавантажувати роками, а активне сканування вразливостей здатне зупинити контролери реального часу. Оборонна архітектура OT відображає ієрархію Purdue (ISA-95) у зони й канали (Zones & Conduits) IEC 62443, термінує всі зовнішні залежності в Level 3.5 IT/OT DMZ, враховує поведінку детерміністичних протоколів (PROFINET, OPC UA, EtherNet/IP) і впроваджує пасивне виявлення замість руйнівного активного NAC.',
      keyConcepts: [
        {
          term: 'Purdue (ISA-95) та зони й канали (Zones & Conduits) IEC 62443',
          detail: 'Модель Purdue розділяє Фізичний процес (L0), Базове керування PLC/RTU (L1), Дільничні наглядові HMI (L2), Виробничі системи майданчика/Historian/EWS (L3), IT/OT DMZ (L3.5) та Корпоративний ІТ (L4/5). IEC 62443-3-2 групує активи зі спільним ризиком / Security Level Targets (SL-T) у Зони (Zones) і дозволяє трафік ЛИШЕ через явно інспектовані, спрямовані Канали (Conduits). Системи безпеки Safety Instrumented Systems (SIS) потребують окремої ізольованої Зони.'
        },
        {
          term: 'Level 3.5 IT/OT DMZ (жодних прямих маршрутів IT-до-PLC)',
          detail: 'Усі інтеграції між IT та OT завершуються в Level 3.5 DMZ: дзеркала Historian підтягують дані з L3 до DMZ перед тим, як корпоративні BI-інструменти L4 читають із DMZ; релеї оновлень Windows WSUS/AV кешують патчі в DMZ; а віддалений доступ підрядників термінується на jump-хості з MFA/ZTNA у DMZ — повністю усуваючи будь-який маршрутизований шлях L3 із корпоративного ІТ прямо до PLC рівня L1.'
        },
        {
          term: 'Поведінка протоколів PROFINET проти EtherNet/IP та OPC UA',
          detail: 'Циклічний I/O у PROFINET RT/IRT використовує Layer 2 EtherType `0x8892` (немаршрутизований на L3, детерміністична затримка мс/суб-мс, виявлення DCP); EtherNet/IP використовує CIP поверх TCP/44818 + UDP/2222 (маршрутизується через L3 Conduits, потребує інспекції CIP Read проти Write); OPC UA (TCP/4840 або HTTPS) додає взаємний TLS X.509 і структуроване моделювання даних, що ідеально підходить для каналів від L3 до DMZ Historian.'
        },
        {
          term: 'Керування віддаленим доступом підрядників (Vendor Remote Access)',
          detail: 'Неконтрольовані VPN підрядників або підключені до двох мереж модеми 4G/LTE всередині шаф PLC повністю обходять систему безпеки підприємства. Забезпечуйте обмежений у часі доступ за заявкою через Bastion/ZTNA-брокер у IT/OT DMZ із обов’язковим Phishing-Resistant MFA, погодженням керівника виробництва на кожну сесію, повним записом відео/натискань клавіш та автоматичним розірванням сесії.'
        },
        {
          term: 'Обмеження brownfield NAC та безпечний пасивний онбординг',
          detail: 'ПРИНЦИП ЛИШЕ ОБОРОННОЇ ДІАГНОСТИКИ: ніколи не запускайте активне сканування Nmap/Nessus або агресивні скидання портів 802.1X/CoA на робочих PLC рівнів Level 0–2 — вразливі вбудовані IP-стеки втрачають циклічний обмін I/O реального часу або зависають! Використовуйте пасивну телеметрію SPAN/TAP для інвентаризації активів, статичний port-security на комутаторах спочатку в режимі моніторингу та прозорий L2 Virtual Wire або планові технологічні вікна.'
        }
      ],
      architectureDetails: [
        'Правило виключно пасивного сканування (NIST SP 800-82 Rev. 3): активне мережеве виявлення (потоки SYN у Nmap, перебір SNMP, сканери вразливостей) проти живих контролерів OT може вичерпати таблиці CPU/сокетів PLC і зупинити фізичні виробничі лінії або блокування безпеки. Завжди збирайте інвентар OT через пасивні сенсори SPAN/TAP на комутаторах (або офлайнові резервні файли проєктів STEP 7 / Studio 5000), а будь-які активні перевірки проводьте виключно на ізольованих лабораторних стендах.',
        'Ліквідація активів із подвійним підключенням (Dual-Homed): єдина інженерна станція Engineering Workstation (EWS) або сервер Historian, одночасно підключені до мережевої карти корпоративного ІТ та заводського OT, прокидають міст із Level 4 прямо в Level 1 — повністю знецінюючи весь міжмережевий екран DMZ! Запровадьте суворо одне мережеве підключення та проводьте всі передачі файлів через контрольованого брокера даних / кіоск у DMZ.',
        'Передумови перед увімкненням будь-якої політики OT Conduit або порту комутатора: зберіть 14–30-денну пасивну базову лінію трафіку з фіксацією кожного легітимного джерела опитування, IP-адреси EWS та портів циклічних протоколів (`OPC UA 4840`, `CIP 44818`, `NTP`, `Syslog`), отримайте письмове погодження керівника з автоматизації/КВПіА (Controls/Automation Engineering) та переконайтеся, що початкові політики працюють у режимі `monitor/log-only` перед переведенням у `deny/block`.',
        'Попередження про операційний ризик: увімкнення примусового `802.1X`, таймерів повторної автентифікації `MAB`, агресивних порогів `Storm-Control` або блокування Layer 2 мультикасту `PROFINET/DCP` (`01:0e:cf:00:00:00`) на живому виробничому комутаторі без попереднього стендового тестування може миттєво перервати циклічний I/O між PLC та приводами й викликати аварійну зупинку заводу (E-Stop).',
        'Детермінована процедура відкату (Rollback): (1) кожну нову політику OT Conduit чи зміну ACL комутатора необхідно впроваджувати у планове технологічне вікно зі збереженою контрольною точкою конфігурації (`checkpoint` / `save config`); (2) якщо з’являються аварійні сигнали циклічного I/O або втрата HMI, негайно переведіть щойно ввімкнену політику Conduit назад у `monitor`/`allow-logged` (або виконайте `checkpoint rollback` на комутаторі) протягом 2 хвилин і переконайтеся, що контрольні імпульси (watchdog heartbeats) PLC-до-HMI відновилися перед продовженням діагностики.'
      ],
      cliTitles: [
        'Шаблон оборонної політики IEC 62443 L3-до-DMZ Conduit (спершу моніторинг, нуль IT->PLC)',
        'Пасивний read-only аудит телеметрії комутатора та SPAN (невтручальна перевірка)'
      ],
      comparisonTable: {
        title: 'Характеристики промислових протоколів і міжмережевих каналів (Conduits)',
        headers: ['Протокол', 'Рівень OSI та порти', 'Обмеження таймінгу / маршрутизації', 'Оборонний контроль каналу (Conduit)'],
        rows: [
          [
            'PROFINET (RT / IRT)',
            'Layer 2 EtherType 0x8892 + DCP',
            'Циклічний I/O суб-мс – мс; не маршрутизується через L3',
            'Ізолювати всередині Cell Zone; захищати через L2 VLAN, MRP і пасивний аудит MAC'
          ],
          [
            'EtherNet/IP (CIP)',
            'TCP/44818 (явний) + UDP/2222 (I/O)',
            'Маршрутизується по L3; циклічний UDP чутливий до джитеру',
            'Застосовувати CIP DPI (дозволити Read HMI->PLC; обмежити Write/Program лише для EWS)'
          ],
          [
            'OPC UA (IEC 62541)',
            'TCP/4840 (Binary) або HTTPS/443',
            'Вбудована взаємна автентифікація X.509, підпис і шифрування',
            'Рекомендований протокол для L3 -> L3.5 DMZ Historian та обміну даними IT/OT'
          ],
          [
            'Modbus TCP / S7comm',
            'TCP/502 (Modbus), TCP/102 (S7)',
            'Відкриті неавтентифіковані застарілі протоколи',
            'Ізолювати в межах локальної Cell Zone; блокувати прямий перетин із IT; застосувати virtual patching IPS'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери підрядника успішно автентифікуються на Bastion Jump Host у IT/OT DMZ, але не можуть завантажити логіку чи діагностувати конкретний PLC рівня Level 1 у планове вікно обслуговування',
          causes: [
            'На Bastion Jump Host усередині Level 3.5 DMZ відсутнє вузьке, обмежене в часі правило Conduit, яке дозволяє протоколи інженерної станції (`TCP/44818` або `TCP/102`) до відповідної Cell Zone.',
            'Або недокументований dual-homed jump-хост вивели з експлуатації без міграції ліцензованого ПЗ програмування PLC підрядника на затверджений L3.5 Bastion.'
          ],
          resolution: [
            'Перевірте затверджену заявку на зміну та увімкніть ЛИШЕ конкретне обмежене в часі правило DMZ-до-Cell Conduit на період вікна обслуговування з повним журналюванням активності сесії.',
            'Переконайтеся, що трафік програмування PLC коректно маршрутизується з DMZ Bastion без обходу інспекції фаєрволу, та відкличте тимчасове правило одразу після закриття заявки.'
          ]
        },
        {
          symptom: 'Увімкнення примусового MAB/802.1X NAC або жорсткого storm-control на комутаторі діючого (brownfield) цеху призводить до втрати циклічних I/O watchdog-сигналів на приводах і PLC',
          causes: [
            'Застарілі PLC не мають суплікантів 802.1X і втрачали кадри під час таймаутів повторної автентифікації MAB або перехідних станів авторизації порту комутатора.',
            'Циклічні мультикастові пачки PROFINET/EtherNet/IP перевищили надто низькі пороги broadcast/multicast storm-control.'
          ],
          resolution: [
            'Негайно відкотіть режим примусового застосування до пасивного/відкритого моніторингу на уражених портах комірок і підтвердьте зникнення аварій watchdog на PLC.',
            'Замініть активний 802.1X на brownfield-портах L0–L2 пасивним профілюванням NAC через SPAN, фізичним блокуванням вільних портів і сповіщеннями про вивчення нових MAC у режимі лише моніторингу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Purdue / IEC 62443 категорично забороняє прямі L3-маршрути або правила фаєрволу з Корпоративного ІТ (Level 4) безпосередньо до PLC (Level 1), навіть за наявності MFA?',
          a: 'Пряма маршрутизація порушує глибокоешелонований захист Zones & Conduits: якщо робоча станція ІТ чи корпоративна система ідентифікації буде скомпрометована програмою-вимагачем, зловмисник отримає пряму TCP-досяжність до непатчених відкритих PLC (`Modbus`, `S7comm`, `EtherNet/IP`). Завершення дзеркал Historian, релеїв патчів і jump-хостів MFA усередині проміжної Level 3.5 IT/OT DMZ розриває горизонтальне переміщення та змушує кожну транзакцію зупинятися й повторно автентифікуватися в DMZ.'
        },
        {
          q: 'Поясніть, чому PROFINET RT/IRT принципово інакше поводиться відносно L3-фаєрволу порівняно з OPC UA.',
          a: 'PROFINET RT/IRT працює безпосередньо поверх кадрів Layer 2 Ethernet (EtherType `0x8892`) із субмілісекундним чи мілісекундним детерміністичним циклічним таймінгом — він не маршрутизується через межі Layer 3 IP і не може проходити крізь стандартні L3-фаєрволи без деградації таймінгів. OPC UA працює поверх TCP/4840 (або HTTPS) із вбудованою автентифікацією за сертифікатами X.509 та шифруванням, що робить його ідеальним для маршрутизованих каналів Level 3 -> Level 3.5 DMZ.'
        },
        {
          q: 'Чому активні корпоративні ІТ-сканери вразливостей (Nessus/Nmap) та суворий примусовий 802.1X NAC часто відмовляють або викликають простої на діючих brownfield-заводах OT?',
          a: 'Застарілі стеки TCP/IP у PLC/RTU мають крихітні буфери пам’яті й сокетів і сторожові таймери реального часу; швидкі SYN-зонди, сканування портів чи пошкоджені пакети активних сканерів здатні заморозити комунікаційний процесор і зупинити фізичне обладнання. Так само PLC не мають суплікантів 802.1X і не витримують скидань порту при повторній автентифікації MAB. Тому brownfield OT спирається на пасивне виявлення через SPAN/TAP та сегментацію за принципом «спершу моніторинг».'
        }
      ],
      labExercise: {
        title: 'Архітектурний практикум: проєктування матриці зон і каналів IEC 62443 із Level 3.5 DMZ',
        objectives: [
          'Класифікувати промислові активи рівнів Level 0–4 за зонами IEC 62443 (включно з ізольованою зоною безпеки Safety Zone) та визначити спрямовані канали (Conduits).',
          'Задокументувати безпечне пасивне виявлення brownfield-активів та регламент віддаленого доступу підрядників без активного сканування PLC.'
        ],
        steps: [
          'Розподіліть активи зразкового заводу (PLC PROFINET лінії Line-A, дільничний HMI, майданчиковий Historian, Safety PLC, ноутбук підрядника, корпоративний BI) за рівнями Purdue від 0 до 4.',
          'Згрупуйте активи в зони IEC 62443 і накресліть явні односпрямовані/двоспрямовані канали, що завершуються в Level 3.5 DMZ (жодного прямого шляху L4->L1/L2).',
          'Вкажіть точні протоколи (`OPC UA TCP/4840`, `HTTPS TCP/443`, L2 `PROFINET 0x8892` усередині Cell) і порти пасивного моніторингу SPAN.',
          'Складіть 5-кроковий процес доступу підрядника для обслуговування (MFA, правило з обмеженням у часі, запис сесії, відкликання після робіт) та процедуру 2-хвилинного відкату Conduit-правил фаєрволу.'
        ]
      }
    },
    {
      title: 'Obrona warstwowa OT: strefy i kanały Purdue / IEC 62443, protokoły, zdalny dostęp dostawców i brownfield NAC',
      overview: 'Zabezpieczanie Operational Technology (OT) oraz Industrial Control Systems (ICS) odwraca klasyczne priorytety IT: Bezpieczeństwo (Safety) i Dostępność (Availability) wyprzedzają Poufność, starsze sterowniki PLC często nie mogą być łatane ani restartowane przez lata, a aktywne skanowanie podatności potrafi zatrzymać kontrolery czasu rzeczywistego. Defensywna architektura OT odwzorowuje hierarchię Purdue (ISA-95) na strefy i kanały (Zones & Conduits) IEC 62443, zakańcza wszystkie zależności zewnętrzne w Level 3.5 IT/OT DMZ, uwzględnia specyfikę protokołów deterministycznych (PROFINET, OPC UA, EtherNet/IP) i wdraża pasywne wykrywanie zamiast inwazyjnego aktywnego NAC.',
      keyConcepts: [
        {
          term: 'Purdue (ISA-95) oraz strefy i kanały (Zones & Conduits) IEC 62443',
          detail: 'Purdue rozdziela Proces fizyczny (L0), Sterowanie bazowe PLC/RTU (L1), Nadzór obszarowy HMI (L2), Systemy zakładu/Historian/EWS (L3), IT/OT DMZ (L3.5) oraz Korporacyjne IT (L4/5). IEC 62443-3-2 grupuje zasoby o wspólnym profilu ryzyka / Security Level Targets (SL-T) w Strefy (Zones) i dopuszcza ruch WYŁĄCZNIE przez jawnie inspektowane, kierunkowe Kanały (Conduits). Systemy bezpieczeństwa Safety Instrumented Systems (SIS) wymagają osobnej, odizolowanej Strefy.'
        },
        {
          term: 'Level 3.5 IT/OT DMZ (zero bezpośrednich ścieżek IT-do-PLC)',
          detail: 'Wszystkie integracje IT/OT kończą się w Level 3.5 DMZ: lustra Historian pobierają dane z L3 do DMZ, zanim narzędzia BI z L4 odczytają je z DMZ; przekaźniki aktualizacji Windows WSUS/AV buforują poprawki w DMZ; a zdalny dostęp dostawców kończy się na hoście skokowym z MFA/ZTNA w DMZ — eliminując jakąkolwiek routowalną ścieżkę L3 z sieci biurowej IT prosto do sterowników PLC na L1.'
        },
        {
          term: 'Zachowanie protokołów PROFINET vs EtherNet/IP vs OPC UA',
          detail: 'Cykliczne I/O w PROFINET RT/IRT używa ramki Layer 2 EtherType `0x8892` (nieroutowalnej w L3, deterministyczne opóźnienie ms/sub-ms, wykrywanie DCP); EtherNet/IP używa CIP po TCP/44818 + UDP/2222 (routowalne przez kanały L3, wymaga inspekcji CIP Read vs Write); OPC UA (TCP/4840 lub HTTPS) dodaje wzajemny TLS X.509 i ustrukturyzowane modelowanie danych idealne dla kanałów L3-do-DMZ Historian.'
        },
        {
          term: 'Nadzór nad zdalnym dostępem dostawców (Vendor Remote Access)',
          detail: 'Niemonitorowane sieci VPN dostawców lub dwuinterfejsowe modemy 4G/LTE w szafach PLC całkowicie omijają zabezpieczenia zakładu. Wymuszaj czasowo ograniczony dostęp na podstawie zgłoszenia przez broker Bastion/ZTNA w IT/OT DMZ z wymogiem Phishing-Resistant MFA, akceptacją kierownika zakładu dla każdej sesji, pełnym nagrywaniem wideo/klawiatury i automatycznym rozłączeniem po zakończeniu.'
        },
        {
          term: 'Ograniczenia brownfield NAC i bezpieczne pasywne wdrażanie',
          detail: 'ZASADA WYŁĄCZNIE DEFENSYWNA: nigdy nie uruchamiaj aktywnego skanowania Nmap/Nessus ani agresywnego rozłączania portów 802.1X/CoA wobec produkcyjnych PLC poziomów Level 0–2 — delikatne wbudowane stosy IP gubią cykliczne I/O czasu rzeczywistego lub zawieszają się! Stosuj pasywną telemetrię SPAN/TAP do inwentaryzacji zasobów, statyczny port-security na przełącznikach najpierw w trybie monitorowania oraz przezroczysty L2 Virtual Wire lub zaplanowane okna postojowe.'
        }
      ],
      architectureDetails: [
        'Reguła skanowania wyłącznie pasywnego (NIST SP 800-82 Rev. 3): aktywne odkrywanie sieciowe (zalewy SYN w Nmap, odpytywanie SNMP brute-force, skanery podatności) kierowane na aktywne kontrolery OT może wyczerpać tablice CPU/gniazd PLC i zatrzymać linie produkcyjne lub blokady bezpieczeństwa. Zawsze zbieraj inwentarz OT poprzez pasywne sondy SPAN/TAP na przełącznikach (lub pliki projektów offline z STEP 7 / Studio 5000), a wszelką aktywną weryfikację prowadź wyłącznie na odizolowanych stanowiskach testowych offline.',
        'Eliminacja zasobów dwuinterfejsowych (Dual-Homed): pojedyncza stacja inżynierska Engineering Workstation (EWS) lub serwer Historian podłączony jednocześnie do karty korporacyjnej IT i zakładowej OT tworzy most z Level 4 prosto do Level 1 — unieważniając całą zaporę DMZ! Wymuszaj pojedyncze podłączenie NIC i kieruj wszelkie transfery plików przez audytowanego brokera danych / kiosk w DMZ.',
        'Warunki wstępne przed egzekwowaniem polityki OT Conduit lub portu przełącznika: przeprowadź 14–30-dniową pasywną obserwację bazową ruchu rejestrującą każde uprawnione źródło odpytywania, adres IP stacji EWS i porty cyklicznych protokołów (`OPC UA 4840`, `CIP 44818`, `NTP`, `Syslog`), uzyskaj pisemne zatwierdzenie lidera automatyki (Controls/Automation Engineering) oraz upewnij się, że wstępne reguły działają w trybie `monitor/log-only` przed przełączeniem na `deny/block`.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie wymuszania `802.1X`, timerów re-autoryzacji `MAB`, agresywnych progów `Storm-Control` lub zablokowanie ruchu multicast Layer 2 `PROFINET/DCP` (`01:0e:cf:00:00:00`) na produkcyjnym przełączniku bez wcześniejszych testów na stole laboratoryjnym może natychmiast zerwać cykliczne I/O między PLC a napędami i wyzwolić awaryjne zatrzymanie zakładu (E-Stop).',
        'Deterministyczna procedura rollbacku: (1) każda nowa polityka OT Conduit lub zmiana ACL przełącznika musi być wdrażana w zaplanowanym oknie postojowym z zapisanym punktem kontrolnym konfiguracji (`checkpoint` / `save config`); (2) w razie wystąpienia alarmów cyklicznego I/O lub utraty HMI natychmiast przywróć nowo włączony Conduit do trybu `monitor`/`allow-logged` (lub wykonaj `checkpoint rollback` na przełączniku) w ciągu 2 minut i zweryfikuj powrót impulsów kontrolnych (watchdog heartbeats) PLC-do-HMI przed dalszą diagnostyką.'
      ],
      cliTitles: [
        'Wzorzec defensywnej polityki IEC 62443 L3-do-DMZ Conduit (najpierw monitor, zero IT->PLC)',
        'Pasywny audyt telemetrii przełącznika i SPAN tylko do odczytu (weryfikacja nieinwazyjna)'
      ],
      comparisonTable: {
        title: 'Charakterystyka protokołów przemysłowych i kanałów zaporowych (Conduits)',
        headers: ['Protokół', 'Warstwa OSI i porty', 'Ograniczenia czasowe / routingu', 'Kontrola defensywna kanału (Conduit)'],
        rows: [
          [
            'PROFINET (RT / IRT)',
            'Layer 2 EtherType 0x8892 + DCP',
            'Cykliczne I/O sub-ms do ms; nieroutowalne w L3',
            'Izolować wewnątrz Cell Zone; chronić przez L2 VLAN, MRP i pasywny audyt MAC'
          ],
          [
            'EtherNet/IP (CIP)',
            'TCP/44818 (jawny) + UDP/2222 (I/O)',
            'Routowalne w L3; cykliczne UDP wrażliwe na jitter',
            'Egzekwować CIP DPI (zezwalać na Read HMI->PLC; ograniczać Write/Program tylko do EWS)'
          ],
          [
            'OPC UA (IEC 62541)',
            'TCP/4840 (Binary) lub HTTPS/443',
            'Wbudowane wzajemne uwierzytelnianie X.509, podpis i szyfrowanie',
            'Preferowany protokół dla kanałów L3 -> L3.5 DMZ Historian oraz wymiany IT/OT'
          ],
          [
            'Modbus TCP / S7comm',
            'TCP/502 (Modbus), TCP/102 (S7)',
            'Starsze protokoły otwartego tekstu bez uwierzytelniania',
            'Zamknąć w lokalnej Cell Zone; blokować bezpośrednie przejście do IT; stosować virtual patching IPS'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie dostawcy uwierzytelniają się na Bastion Jump Host w IT/OT DMZ, lecz nie mogą wgrać logiki ani zdiagnozować konkretnego PLC poziomu Level 1 w zaplanowanym oknie serwisowym',
          causes: [
            'Bastion Jump Host wewnątrz Level 3.5 DMZ nie posiada wąskiej, ograniczonej czasowo reguły Conduit zezwalającej na protokoły stacji inżynierskiej (`TCP/44818` lub `TCP/102`) w stronę tej konkretnej Cell Zone.',
            'Nieudokumentowany dwuinterfejsowy jump host został wycofany bez przeniesienia licencjonowanego oprogramowania inżynierskiego PLC na zatwierdzony L3.5 Bastion.'
          ],
          resolution: [
            'Zweryfikuj zatwierdzone zgłoszenie zmiany i włącz WYŁĄCZNIE konkretną regułę DMZ-do-Cell Conduit ograniczoną czasowo do okna serwisowego, rejestrując pełną aktywność sesji.',
            'Sprawdź, czy ruch programowania PLC przechodzi czysto z DMZ Bastion bez omijania inspekcji zapory, i wycofaj tymczasową regułę po zamknięciu zgłoszenia.'
          ]
        },
        {
          symptom: 'Włączenie egzekwowania MAB/802.1X NAC lub restrykcyjnego storm-control na działającym przełączniku brownfield powoduje utratę sygnałów watchdog cyklicznego I/O na napędach i PLC',
          causes: [
            'Starsze PLC nie posiadają suplikantów 802.1X i traciły ramki podczas timeoutów ponownego uwierzytelniania MAB lub przejść autoryzacji portu przełącznika.',
            'Cykliczne serie multicast PROFINET/EtherNet/IP wyzwoliły zbyt niskie progi broadcast/multicast storm-control.'
          ],
          resolution: [
            'Natychmiast wycofaj egzekwowanie do trybu pasywnego/otwartego monitorowania na dotkniętych portach komórek i potwierdź ustąpienie błędów watchdog PLC.',
            'Zastąp aktywne 802.1X na portach brownfield L0–L2 pasywnym profilowaniem NAC z użyciem SPAN, fizycznymi blokadami wolnych gniazd i alertami uczenia nowych adresów MAC w trybie monitor-only.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego model Purdue / IEC 62443 bezwzględnie zabrania bezpośrednich reguł L3/zapory z Korporacyjnego IT (Level 4) wprost do sterowników PLC (Level 1), nawet z MFA?',
          a: 'Bezpośredni routing łamie ochronę warstwową Zones & Conduits: jeśli końcówka IT lub firmowy system tożsamości zostanie zainfekowany ransomware, atakujący zyskuje bezpośrednią osiągalność TCP do niełatanych otwartych PLC (`Modbus`, `S7comm`, `EtherNet/IP`). Zakończenie luster Historian, przekaźników poprawek i hostów skokowych MFA w pośredniej Level 3.5 IT/OT DMZ przerywa ruch poziomy i wymusza zatrzymanie oraz ponowne uwierzytelnienie każdej transakcji w DMZ.'
        },
        {
          q: 'Wyjaśnij, dlaczego PROFINET RT/IRT zachowuje się zasadniczo odmiennie na zaporze L3 w porównaniu z OPC UA.',
          a: 'PROFINET RT/IRT działa bezpośrednio w ramkach Ethernet warstwy 2 (EtherType `0x8892`) z deterministycznym taktowaniem cyklicznym rzędu sub-ms do ms — jest nieroutowalny przez granice IP warstwy 3 i nie może przechodzić przez standardowe zapory L3 bez degradacji czasów. OPC UA działa po TCP/4840 (lub HTTPS) z wbudowanym uwierzytelnianiem certyfikatami X.509 oraz szyfrowaniem, co czyni go idealnym dla routowalnych kanałów Level 3 do Level 3.5 DMZ.'
        },
        {
          q: 'Dlaczego korporacyjne aktywne skanery podatności IT (Nessus/Nmap) i ścisłe wymuszanie 802.1X NAC często zawodzą lub powodują przestoje w zakładach OT typu brownfield?',
          a: 'Starsze stosy TCP/IP w PLC/RTU mają minimalne bufory pamięci i gniazd oraz timery watchdog czasu rzeczywistego; szybkie sondy SYN, skany portów czy zniekształcone pakiety z aktywnych skanerów potrafią zawiesić procesor komunikacyjny i zatrzymać maszyny fizyczne. Podobnie PLC nie mają suplikantów 802.1X i nie tolerują resetów portu podczas re-autoryzacji MAB. Dlatego brownfield OT polega na pasywnym odkrywaniu przez SPAN/TAP oraz segmentacji w trybie najpierw monitorowania.'
        }
      ],
      labExercise: {
        title: 'Ćwiczenie architektoniczne: zaprojektowanie macierzy stref i kanałów IEC 62443 z Level 3.5 DMZ',
        objectives: [
          'Sklasyfikować zasoby przemysłowe poziomów Level 0–4 do stref IEC 62443 (w tym odizolowanej Safety Zone) i zdefiniować kierunkowe kanały (Conduits).',
          'Udokumentować bezpieczne pasywne odkrywanie brownfield i zarządzanie zdalnym dostępem dostawców bez aktywnego skanowania PLC.'
        ],
        steps: [
          'Odwzoruj przykładowy zakład produkcyjny (PLC PROFINET linii Line-A, obszarowy HMI, zakładowy Historian, Safety PLC, laptop dostawcy, korporacyjny BI) na poziomy Purdue od 0 do 4.',
          'Pogrupuj zasoby w strefy IEC 62443 i rozrysuj jawne jedno-/dwukierunkowe kanały kończące się w Level 3.5 DMZ (zero ścieżek L4->L1/L2).',
          'Wskaż dokładne protokoły (`OPC UA TCP/4840`, `HTTPS TCP/443`, L2 `PROFINET 0x8892` wewnątrz Cell) i pasywne porty monitorowania SPAN.',
          'Zapisz 5-krokowy proces dostępu serwisowego dostawcy (MFA, reguła ograniczona czasowo, nagrywanie sesji, cofnięcie uprawnień po pracach) oraz 2-minutową procedurę rollbacku reguły Conduit na zaporze.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 6: aruba / aruba-ekahau-warehouse-rf
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-ekahau-warehouse-rf',
    {
      title: 'Wi-Fi на складах і виробництвах: високі стелі, спрямовані антени, обстеження Ekahau, роумінг AGV та 6 GHz AFC',
      overview: 'Збої бездротових мереж на складах і виробництвах виникають, коли архітектори копіюють офісні стельові всеспрямовані проєкти у приміщення заввишки 10–15 м, заповнені сталевими стелажами, рідким або металевим вантажем і рухомими навантажувачами чи AGV. Надійний промисловий Wi-Fi потребує зовнішніх спрямованих патч-/коридорних антен (роз’ємні Aruba AP-634/654/734), фізичної перевірки Ekahau AP-on-a-Stick (APoS) на реальній висоті сканера/AGV, детерміністичного тюнінгу роумінгу та 6 GHz Standard Power (SP) із підтримкою Automated Frequency Coordination (AFC).',
      keyConcepts: [
        {
          term: 'Втрати на трасі при високих стелях і загасання в стелажах',
          detail: 'Монтаж вбудованої omni-точки доступу на висоті 12–14 м (40–45 футів) марнує вертикальну енергію RF, спричиняє міжалейну внутрішньоканальну інтерференцію (CCI) та створює гостру асиметрію висхідного каналу для ручних сканерів. Завантажені металеві стелажі додають 15–35 dB загасання (ще гірше для рідин і металу) та сильні багатопроменеві відбиття.'
        },
        {
          term: 'Спрямовані патч-антени та вузькокоридорні антени',
          detail: 'Точки доступу із зовнішніми роз’ємами в парі зі спрямованими антенами (наприклад, двополяризаційні патч-/секторні антени 60°x60° або 30°x60°), змонтовані в торцях проходів або нахилені згори вниз, фокусують енергію RF чітко вздовж кожного стелажного каньйону — підвищуючи пряме SNR та ізолюючи сусідні проходи від CCI.'
        },
        {
          term: 'Предиктивне моделювання Ekahau проти APoS та поствалідаційних обстежень',
          detail: 'Предиктивні моделі Ekahau визначають базову кількість AP за реальними висотами стелажів і каліброваним загасанням у dB, але НІКОЛИ не пропускайте фізичне обстеження AP-on-a-Stick (APoS) з точною цільовою антеною на фактичній висоті та з потрібним нахилом кріплення. Вимірюйте на висоті ручного сканера (1.2–1.8 м) і підтверджуйте перекриття -65 dBm primary / -70 dBm secondary.'
        },
        {
          term: 'Налаштування роумінгу AGV та навантажувачів',
          detail: 'Мобільні сканери та Autonomous Guided Vehicles (AGV) швидко перетинають соти і часто працюють на вбудованих однопотокових чи застарілих суплікантах. Вимикайте повільні швидкості 802.11b (встановіть мінімальну базову швидкість 12 або 24 Mbps), обмежуйте потужність TX під можливості клієнта (~14–17 dBm EIRP замість надмірних 24 dBm) та перевіряйте 802.11r (FT) проти OKC + 802.11k/v на стенді перед увімкненням — багато промислових модулів Zebra/AGV втрачають кадри на FT!'
        },
        {
          term: '6 GHz Standard Power (SP) та AFC (Automated Frequency Coordination)',
          detail: 'На відміну від внутрішніх точок Low Power Indoor (LPI), роз’ємні AP (наприклад, Aruba AP-634/734) у режимі 6 GHz Standard Power досягають вищої EIRP для великих складів — але ПОВИННІ щонайменше кожні 24 години опитувати сертифікований сервіс AFC через Aruba Frequency Coordination Orchestrator (FCO) із підтвердженою геолокацією GPS та еліпсом похибки (`Lat/Lon/Altitude/Uncertainty`), щоб захищати ліцензовані мікрохвильові радіорелейні системи 6 GHz.'
        }
      ],
      architectureDetails: [
        'Обов’язковий багатодіапазонний резерв для 6 GHz AFC: НІКОЛИ не розгортайте SSID лише на 6 GHz на складі, що покладається на Standard Power + AFC! Якщо під сталевим дахом погіршиться прийом GPS (унеможливлюючи точний еліпс похибки GPS) або під час збою WAN перерветься зв’язок із хмарою FCO, радіомодуль 6 GHz SP припинить передачу після завершення 24-годинного дозволу AFC. Завжди транслюйте багатодіапазонні (5 GHz + 6 GHz) SSID, щоб AGV та сканери безперебійно залишалися в мережі на 5 GHz.',
        'Гігієна монтажу та орієнтації антен: кріплячи спрямовані патч-антени на фермах складу чи торцевих кронштейнах проходів, суворо вирівнюйте азимут і кут нахилу (down-tilt) за планом Ekahau, дотримуйтеся поляризаційного рознесення та фізично віддаляйте AP від високовольтних частотних перетворювачів двигунів (VFD), драйверів світлодіодних прожекторів та конденсаторів морозильних камер (використовуйте корпуси NEMA та морозостійкі антени в зонах нижче нуля).',
        'Передумови перед розгортанням складських профілів RF / AFC: завершіть валідацію Ekahau APoS (протестувавши як порожні, так і заповнені зони стелажів), перевірте прямий огляд неба антеною GPS або опорні AP похідної локації (`show ap gps summary` / `ellipse`), підтвердьте інтеграцію HPE GreenLake / Aruba Central FCO та протестуйте сумісність суплікантів AGV/сканерів із 802.11k/v/r і перехідним WPA3/WPA2 в ізольованому тестовому проході.',
        'Попередження про операційний ризик: викручування потужності TX точок доступу 5 GHz/6 GHz на максимум (24–30 dBm) без узгодження з потужністю TX сканера (~12–15 dBm) породжує «липких» (sticky) навантажувачів, які показують повну шкалу сигналу, але не можуть передати висхідні ACK/TCP keepalive — зупиняючи AGV посеред проходу; так само ввімкнення 802.11r без перевірки прошивки промислових сканерів спричиняє миттєві цикли відмов автентифікації при роумінгу.',
        'Детермінована процедура відкату (Rollback): (1) тримайте базовий профіль RF/SSID клонованим до зміни базових швидкостей, 802.11r або параметрів 6 GHz AFC; (2) якщо AGV чи сканери перестали перемикатися або випали з 6 GHz після редагування профілю, поверніть AP Group / Central UI Group до попереднього профілю RF із прив’язкою до 5 GHz (перевірка через `show ap bss-table` + `show radio config`); (3) вимкніть `6 GHz Standard Power` із переходом на LPI/лише 5 GHz на ураженій групі проходів під час діагностики журналів GPS/AFC.'
      ],
      cliTitles: [
        'Складський профіль Aruba 5 GHz / 6 GHz Multi-Band RF та жорсткого налаштування роумінгу',
        'CLI перевірки Aruba 6 GHz AFC, геолокації GPS та активних радіоінтерфейсів'
      ],
      comparisonTable: {
        title: 'Порівняння вибору складських RF-антен і режимів потужності 6 GHz',
        headers: ['Архітектурне рішення', 'Діаграма RF і сценарій', 'Переваги', 'Обмеження / режим відмови'],
        rows: [
          [
            'Стельова Omni на 14 м',
            'Відкриті зони комплектації / низькі стелажі (<6 м)',
            'Просте каблювання; низька вартість',
            'Висока CCI та слабке SNR клієнта у високих >8 м металевих стелажах'
          ],
          [
            'Спрямований Patch (уздовж проходу)',
            'Вузькі стелажні проходи (8–15 м)',
            'Високе підсилення вперед; мінімізує перехресну CCI між проходами',
            'Потребує точного кута кріплення та перевірки Ekahau APoS'
          ],
          [
            '6 GHz LPI (вбудована AP)',
            'Внутрішні офіси / нижчі стелі',
            'Не потребує AFC/GPS; просте розгортання',
            'Нижчий ліміт PSD/EIRP обмежує дальність у високих промислових прогонах'
          ],
          [
            '6 GHz Standard Power + AFC',
            'Роз’ємні складські AP (AP-634/734)',
            'Вища EIRP відкриває можливість зовнішніх спрямованих антен 6 GHz',
            'Потребує валідної синхронізації GPS/FCO кожні 24 год + резервний SSID 5 GHz'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Планшети навантажувачів та AGV короткочасно втрачають зв’язок кожні 30–60 секунд під час руху прямо вздовж довгих стелажних проходів',
          causes: [
            'Недостатнє перекриття сот (відсутній вторинний сигнал -67/-70 dBm на перехрестях проходів) або завищена потужність TX точок доступу, що змушує клієнта триматися («прилипати») до далекої AP у кінці проходу.',
            'На SSID увімкнено 802.11r (Fast BSS Transition), коли вбудований драйвер Wi-Fi на AGV/сканері відкидає кадри FT, або відсутнє сусіднє покриття 5 GHz.'
          ],
          resolution: [
            'Пройдіть точним маршрутом AGV з Ekahau Sidekick, перевіряючи основний/вторинний RSSI (`-65/-70 dBm`), SNR (`>=25 dB`) та події переходу роумінгу.',
            'Знизьте максимальну потужність TX точок доступу (`15–18 dBm`) для усунення «липких» клієнтів, підтвердьте базові швидкості `12/24 Mbps` і протестуйте вимкнення `802.11r`, якщо драйвери клієнтів фіксують скидання FT-автентифікації.'
          ]
        },
        {
          symptom: 'Роз’ємні складські AP 6 GHz Standard Power несподівано показують вимкнені радіомодулі 6 GHz або падають до низької потужності',
          causes: [
            'AP втратила фіксацію GPS / еліпс невизначеності під сталевим дахом складу і провалила 24-годинний запит геолокації AFC.',
            'Збій хмарного зв’язку FCO із HPE Aruba Central / GreenLake призвів до закінчення терміну дії частотного гранта AFC.'
          ],
          resolution: [
            'Виконайте `show ap gps summary`, `show ap gps ellipse` та `show ap remote debug afc-channel history`, щоб перевірити чинність геолокації та термін оренди AFC.',
            'Розгорніть зовнішню або підсвітловим вікном опорну AP із підтримкою GPS (поширення локації через FTM/Wi-Fi) чи зовнішній GPS-модуль за потреби, та переконайтеся, що багатодіапазонний SSID (5+6 GHz) безперервно тримає складські сканери в мережі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому фізичне обстеження Ekahau AP-on-a-Stick (APoS) залишається обов’язковим на складах навіть після побудови 3D-предиктивної моделі Ekahau?',
          a: 'Складські запаси постійно змінюються — щільність палет, рідкий або металевий товар і високі сталеві стелажі спричиняють непередбачуване загасання на 15–35 dB та багатопроменеві відбиття від підлоги й балок, які типові матеріали стін у предиктивній моделі не відображають. APoS із точною спрямованою антеною, змонтованою на реальній висоті ферм, виявляє фактичне просочування сигналу між проходами й висхідне SNR на рівні сканера до свердління кріплень.'
        },
        {
          q: 'Чому НІКОЛИ не можна налаштовувати SSID лише для 6 GHz на складі, що використовує точки доступу Standard Power з AFC?',
          a: 'Радіомодулі 6 GHz Standard Power законодавчо вимагають дійсної геолокації та активного гранту AFC, який оновлюється щонайменше кожні 24 години. Якщо металевий дах погіршить невизначеність GPS або збій Інтернету/FCO завадить поновленню AFC, радіомодуль 6 GHz зобов’язаний припинити роботу в режимі Standard Power. Багатодіапазонний SSID (5 GHz + 6 GHz) гарантує, що AGV і сканери штрих-кодів плавно перейдуть на 5 GHz без жодної зупинки виробництва.'
        },
        {
          q: 'Як усунути проблему «липкого клієнта» (sticky client) на сканері навантажувача, що тримається за стару AP на рівні -82 dBm до обриву сесії WMS?',
          a: 'Зменште надлишкову потужність передачі AP так, щоб межа соти AP відповідала передавальній здатності сканера 12–15 dBm, вимкніть застарілі повільні швидкості 802.11b (встановіть мінімальні базові швидкості 12/24 Mbps, щоб керуючі маяки чисто стиснули межу соти) та увімкніть звіти сусідів 802.11k/v за підтвердженого перекриття (-67 dBm) між сусідніми AP у проході.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: бюджет RF складського проходу, профіль роумінгу та аудит AFC',
        objectives: [
          'Змоделювати покриття спрямованою патч-антеною в проході проти провалу всеспрямованої та збалансувати потужність TX між AP і сканером.',
          'Перевірити стан Aruba 6 GHz AFC, валідацію GPS ellipse та резервний перехід багатодіапазонного SSID.'
        ],
        steps: [
          'Складіть таблицю RF link-budget в Ekahau або робочому листі для високого проходу 100 м x 12 м (загасання завантажених стелажів 25 dB), порівнявши omni AP зі спрямованою патч-антеною 60°.',
          'Застосуйте фрагменти профілів Aruba `WH-5GHZ-AISLE`, `WH-6GHZ-AISLE` і `WH-AGV-SCANNER` у лабораторному кластері або шаблоні валідації конфігурації.',
          'Виконайте `show ap active 6GHz details`, `show ap gps ellipse` та `show ap remote debug afc-channel history` для перевірки дотримання оренди AFC.',
          'Зімітуйте сплив гранта AFC / вимкнення радіо 6 GHz і підтвердьте, що тестові клієнти залишаються підключеними через багатодіапазонний SSID 5 GHz.'
        ]
      }
    },
    {
      title: 'Wi-Fi w magazynach i produkcji: wysokie sufity, anteny kierunkowe, pomiary Ekahau, roaming AGV i 6 GHz AFC',
      overview: 'Awarie sieci bezprzewodowych w magazynach i fabrykach zdarzają się wtedy, gdy architekci kopiują biurowe projekty sufitowych anten dookólnych do hal o wysokości 10–15 m wypełnionych stalowymi regałami, towarem płynnym/metalowym oraz szybko przemieszczającymi się wózkami widłowymi i pojazdami AGV. Niezawodne przemysłowe Wi-Fi wymaga zewnętrznych anten kierunkowych panelowych/alejkowy (złączowe AP Aruba AP-634/654/734), fizycznej walidacji Ekahau AP-on-a-Stick (APoS) na realnej wysokości skanera/AGV, deterministycznego strojenia roamingu oraz trybu 6 GHz Standard Power (SP) wspieranego przez Automated Frequency Coordination (AFC).',
      keyConcepts: [
        {
          term: 'Tłumienie na dużej wysokości i tłumienie regałów',
          detail: 'Montaż zintegrowanego AP dookólnego na wysokości 12–14 m (40–45 stóp) marnuje energię RF w pionie, wywołuje zakłócenia międzykanałowe (CCI) między alejkami i tworzy ostrą asymetrię łącza w górę dla skanerów ręcznych. Załadowane metalowe regały dodają 15–35 dB tłumienia (jeszcze więcej przy cieczach i metalu) oraz silne odbicia wielodrogowe.'
        },
        {
          term: 'Kierunkowe anteny panelowe i wąskoalejkowe',
          detail: 'Złączowe AP z antenami kierunkowymi (np. dwupolaryzacyjne anteny panelowe/sektorowe 60°x60° lub 30°x60°) montowane na końcach alejek lub pochylone z góry kierują energię RF ściśle wzdłuż każdego kanionu regałowego — zwiększając SNR w przód i izolując sąsiednie alejki od CCI.'
        },
        {
          term: 'Ekahau predykcyjne vs APoS vs pomiary powykonawcze',
          detail: 'Modele predykcyjne Ekahau wyznaczają bazową liczbę AP na podstawie realnych wysokości regałów i skalibrowanego tłumienia w dB, ale NIGDY nie pomijaj fizycznego pomiaru AP-on-a-Stick (APoS) z docelową anteną na faktycznej wysokości i pod docelowym kątem nachylenia. Mierz na wysokości skanera ręcznego (1,2–1,8 m) i potwierdzaj pokrycie -65 dBm primary / -70 dBm secondary.'
        },
        {
          term: 'Strojenie roamingu AGV i wózków widłowych',
          detail: 'Mobilne skanery oraz Autonomous Guided Vehicles (AGV) szybko przekraczają komórki i często działają na wbudowanych jednostrumieniowych lub starszych suplikantach. Wyłącz wolne stawki 802.11b (ustaw minimalną stawkę bazową 12 lub 24 Mbps), dopasuj moc TX do możliwości klienta (~14–17 dBm EIRP zamiast zagłuszających 24 dBm) i przetestuj na stole 802.11r (FT) vs OKC + 802.11k/v przed wdrożeniem — wiele przemysłowych kart Zebra/AGV gubi ramki przy FT!'
        },
        {
          term: '6 GHz Standard Power (SP) i AFC (Automated Frequency Coordination)',
          detail: 'W przeciwieństwie do wewnętrznych AP Low Power Indoor (LPI), złączowe AP (np. Aruba AP-634/734) pracujące w 6 GHz Standard Power osiągają wyższy EIRP dla dużych hal magazynowych — lecz MUSZĄ odpytywać certyfikowaną usługę AFC co najmniej co 24 godziny przez Aruba Frequency Coordination Orchestrator (FCO) ze zweryfikowaną geolokalizacją GPS i elipsą błędu (`Lat/Lon/Altitude/Uncertainty`), by chronić licencjonowane radiolinie mikrofalowe 6 GHz.'
        }
      ],
      architectureDetails: [
        'Obowiązkowy fallback wielopasmowy dla 6 GHz AFC: NIGDY nie wdrażaj SSID wyłącznie na 6 GHz w magazynie opartym na Standard Power + AFC! Jeśli pod stalowym dachem pogorszy się sygnał GPS (uniemożliwiając wyznaczenie dokładnej elipsy niepewności GPS) lub podczas awarii WAN zaniknie łączność z chmurą FCO, radio 6 GHz SP przestanie nadawać po wygaśnięciu 24-godzinnego przydziału AFC. Zawsze rozgłaszaj wielopasmowe (5 GHz + 6 GHz) SSID, by pojazdy AGV i skanery płynnie utrzymywały łączność na 5 GHz.',
        'Higiena montażu i orientacji anten: montując kierunkowe anteny panelowe na kratownicach magazynu lub wspornikach końców alejek, ustawiaj azymut i kąt pochylenia (down-tilt) ściśle według projektu Ekahau, zachowuj separację polaryzacyjną oraz fizycznie oddalaj AP od przemienników częstotliwości (VFD) silników wysokiego napięcia, zasilaczy wysokich lamp LED i skraplaczy mroźni (stosuj obudowy NEMA i anteny mrozoodporne w strefach ujemnych temperatur).',
        'Warunki wstępne przed wdrożeniem magazynowych profili RF / AFC: ukończ walidację Ekahau APoS (badając zarówno puste, jak i zapełnione strefy regałów), zweryfikuj widoczność nieba anteny GPS lub kotwice lokalizacyjne AP (`show ap gps summary` / `ellipse`), potwierdź integrację HPE GreenLake / Aruba Central FCO i przetestuj kompatybilność suplikantów AGV/skanerów z 802.11k/v/r oraz przejściowym WPA3/WPA2 w odizolowanej alejce testowej.',
        'Ostrzeżenie o ryzyku operacyjnym: podbicie mocy TX punktów dostępowych 5 GHz/6 GHz do maksimum (24–30 dBm) bez dopasowania do mocy TX skanera (~12–15 dBm) tworzy „lepkie” (sticky) wózki widłowe pokazujące pełny zasięg, lecz niezdolne dostarczyć zwrotnych ACK/TCP keepalive — zatrzymując AGV na środku alejki; podobnie włączenie 802.11r bez testu firmware skanerów przemysłowych wywołuje natychmiastowe pętle odrzuceń uwierzytelniania przy roamingu.',
        'Deterministyczna procedura rollbacku: (1) zachowaj sklonowany bazowy profil RF/SSID przed zmianą stawek bazowych, 802.11r lub parametrów 6 GHz AFC; (2) jeśli AGV lub skanery przestaną płynnie przechodzić lub wypadną z 6 GHz po edycji profilu, cofnij AP Group / Central UI Group do poprzedniego profilu RF zakotwiczonego w 5 GHz (`show ap bss-table` + `show radio config` dla weryfikacji); (3) wyłącz `6 GHz Standard Power` wracając do LPI/wyłącznie 5 GHz w dotkniętej grupie alejek na czas analizy logów GPS/AFC.'
      ],
      cliTitles: [
        'Magazynowy profil Aruba 5 GHz / 6 GHz Multi-Band RF i utwardzania roamingu',
        'CLI weryfikacji Aruba 6 GHz AFC, geolokalizacji GPS i aktywnych modułów radiowych'
      ],
      comparisonTable: {
        title: 'Porównanie anten RF w magazynie oraz trybów mocy 6 GHz',
        headers: ['Wybór projektowy', 'Charakterystyka RF i zastosowanie', 'Zalety', 'Ograniczenia / tryb awarii'],
        rows: [
          [
            'Sufitowa Omni na 14 m',
            'Otwarte strefy kompletacji / niskie regały (<6 m)',
            'Proste okablowanie; niski koszt',
            'Wysokie CCI i słaby SNR klienta w wysokich >8 m stalowych regałach'
          ],
          [
            'Kierunkowy Patch (wzdłuż alejki)',
            'Wąskie alejki regałowe (8–15 m)',
            'Wysoki zysk w przód; minimalizuje przesłuchy CCI między alejkami',
            'Wymaga precyzyjnego pochylenia montażu i weryfikacji Ekahau APoS'
          ],
          [
            '6 GHz LPI (zintegrowany AP)',
            'Biura wewnętrzne / niższe sufity',
            'Nie wymaga AFC/GPS; proste wdrożenie',
            'Niższy limit PSD/EIRP ogranicza zasięg w wysokich halach przemysłowych'
          ],
          [
            '6 GHz Standard Power + AFC',
            'Złączowe AP magazynowe (AP-634/734)',
            'Wyższy EIRP umożliwia zewnętrzne anteny kierunkowe 6 GHz',
            'Wymaga ważnej synchronizacji GPS/FCO co 24 h + zapasowego SSID 5 GHz'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Tablety wózków widłowych i pojazdy AGV tracą na chwilę łączność co 30–60 sekund podczas jazdy prosto wzdłuż długich alejek regałowych',
          causes: [
            'Niewystarczające nakładanie komórek (brak sygnału wtórnego -67/-70 dBm na skrzyżowaniach alejek) lub zbyt duża moc TX AP powodująca przyklejenie klienta do odległego AP na końcu alejki.',
            'Włączono 802.11r (Fast BSS Transition) na SSID, gdy wbudowany sterownik Wi-Fi w AGV/skanerze odrzuca ramki akcji FT, albo brakuje pokrycia sąsiedniego w 5 GHz.'
          ],
          resolution: [
            'Przejdź dokładną trasę AGV z urządzeniem Ekahau Sidekick, kontrolując główny/wtórny RSSI (`-65/-70 dBm`), SNR (`>=25 dB`) oraz zdarzenia przełączeń roamingowych.',
            'Obniż maksymalną moc TX AP (`15–18 dBm`), aby wyeliminować lepkich klientów, potwierdź bazowe stawki `12/24 Mbps` i przetestuj wyłączenie `802.11r`, jeśli sterowniki klientów wykazują odrzucenia autoryzacji FT.'
          ]
        },
        {
          symptom: 'Złączowe AP magazynowe 6 GHz Standard Power pokazują wyłączone radia 6 GHz lub nieoczekiwanie spadają do trybu niskiej mocy',
          causes: [
            'AP utracił fix GPS / elipsę niepewności pod stalowym dachem magazynu i nie zaliczył 24-godzinnego zapytania geolokalizacji AFC.',
            'Komunikacja chmurowa FCO z HPE Aruba Central / GreenLake zawiodła, wygaszając przydział kanału AFC.'
          ],
          resolution: [
            'Uruchom `show ap gps summary`, `show ap gps ellipse` oraz `show ap remote debug afc-channel history`, by sprawdzić ważność geolokalizacji i wygaśnięcie dzierżawy AFC.',
            'Wdróż w razie potrzeby zewnętrzny lub umieszczony pod świetlikiem AP kotwiczący GPS (propagacja lokalizacji FTM/Wi-Fi) albo zewnętrzny odbiornik GPS i upewnij się, że wielopasmowe SSID (5+6 GHz) utrzymuje skanery magazynowe stale online.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego fizyczny pomiar Ekahau AP-on-a-Stick (APoS) pozostaje obowiązkowy w magazynach nawet po wykonaniu predykcyjnego projektu 3D w Ekahau?',
          a: 'Zapasy magazynowe stale się zmieniają — gęstość palet, towary płynne/metalowe oraz wysokie stalowe regały powodują nieprzewidywalne tłumienie 15–35 dB i wielodrogowe odbicia od posadzki i belek, których typowe materiały ścian w modelu predykcyjnym nie oddają. APoS z dokładnie tą samą anteną kierunkową zamontowaną na prawdziwej wysokości kratownicy ujawnia rzeczywiste przesłuchy między alejkami oraz SNR w górę na wysokości skanera przed wierceniem uchwytów.'
        },
        {
          q: 'Dlaczego NIGDY nie należy konfigurować SSID wyłącznie 6 GHz w magazynie korzystającym z punktów dostępowych Standard Power z AFC?',
          a: 'Radia 6 GHz Standard Power wymagają prawnie ważnej geolokalizacji oraz aktywnego przydziału AFC odświeżanego co najmniej co 24 godziny. Jeśli stalowy dach pogorszy niepewność GPS albo awaria Internetu/FCO uniemożliwi odnowienie AFC, radio 6 GHz musi zaprzestać pracy Standard Power. Wielopasmowe SSID (5 GHz + 6 GHz) gwarantuje, że AGV i skanery kodów kreskowych płynnie przejdą na 5 GHz bez żadnego przestoju produkcji.'
        },
        {
          q: 'Jak rozwiązać problem „lepkiego klienta” (sticky client) w skanerze na wózku widłowym, który trzyma się starego AP przy -82 dBm aż do zerwania sesji WMS?',
          a: 'Zmniejsz nadmierną moc nadawania AP tak, aby krawędź komórki AP odpowiadała zdolności nadawczej skanera 12–15 dBm, wyłącz starsze wolne stawki 802.11b (ustaw minimalne stawki bazowe 12/24 Mbps, aby ramki beacon czysto zawęziły granicę komórki) i włącz raportowanie sąsiadów 802.11k/v przy zweryfikowanym pokryciu (-67 dBm) między sąsiednimi AP w alejce.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budżetowanie RF alejki magazynowej, profil roamingu i audyt AFC',
        objectives: [
          'Zmodelować pokrycie kierunkową anteną panelową w alejce vs porażkę dookólnej i zrównoważyć moc TX między AP a skanerem.',
          'Zweryfikować stan Aruba 6 GHz AFC, kontrolę elipsy GPS oraz fallback wielopasmowego SSID.'
        ],
        steps: [
          'Przygotuj w Ekahau lub arkuszu kalkulacyjnym budżet łącza RF dla wysokiej alejki 100 m x 12 m (tłumienie zapełnionych regałów 25 dB), porównując AP omni z kierunkową anteną panelową 60°.',
          'Zastosuj fragmenty profili Aruba `WH-5GHZ-AISLE`, `WH-6GHZ-AISLE` oraz `WH-AGV-SCANNER` w klastrze laboratoryjnym lub szablonie walidacji konfiguracji.',
          'Wykonaj `show ap active 6GHz details`, `show ap gps ellipse` i `show ap remote debug afc-channel history`, aby zweryfikować zgodność dzierżawy AFC.',
          'Zasymuluj wygaśnięcie dzierżawy AFC / wyłączenie radia 6 GHz i potwierdź, że klienci testowi pozostają połączeni przez wielopasmowe SSID 5 GHz.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 7: aruba / aruba-edgeconnect-sdwan
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-edgeconnect-sdwan',
    {
      title: 'HPE Aruba EdgeConnect SD-WAN: Business Intent Overlays, Path Conditioning (FEC/POC) і локальний вихід',
      overview: 'HPE Aruba Networking EdgeConnect Enterprise (раніше Silver Peak) відокремлює SLA-політики застосунків від фізичних каналів WAN за допомогою низхідних Business Intent Overlays (BIO), керованих Aruba Orchestrator. Його ключова перевага — Path Conditioning — поєднує Forward Error Correction (FEC) із Packet Order Correction (POC) для забезпечення надійності рівня виділеної лінії поверх шумного широкосмугового інтернету та 5G, доповнених автоматизованим локальним виходом у Internet/SaaS і ланцюжком хмарної безпеки SSE.',
      keyConcepts: [
        {
          term: 'Business Intent Overlays (BIO)',
          detail: 'Логічні віртуальні оверлеї (наприклад, `RealTime-Voice`, `Critical-App`, `Bulk-Transfer`, `Guest`), що зв’язують ACL/DPI-класифікацію застосунків із топологією (Full Mesh, Hub-and-Spoke, Regional), мітками каналів андерлею (`MPLS`, `INET-1`, `LTE`), політикою об’єднання ліній (Link Bonding Policy), QoS і пріоритетами локального виходу.'
        },
        {
          term: 'Політики об’єднання каналів (High Availability проти High Quality та High Throughput)',
          detail: '`High Availability` (для Voice/Video) активує **1:1 FEC**, надсилаючи корисне навантаження в основному тунелі та XOR-парність у резервному андерлеї (100% накладних витрат смуги, переживаючи повну втрату каналу без розриву). `High Quality` (типово для корпоративних даних) використовує **Adaptive FEC** (2%–20% динамічної парності лише за появи втрат). `High Throughput` агрегує смугу з мінімальним або вимкненим FEC.'
        },
        {
          term: 'Forward Error Correction (FEC) та втрати Pre-FEC проти Post-FEC',
          detail: 'FEC додає пакети XOR-парності, щоб приймальний EdgeConnect миттєво відновлював втрачені кадри без очікування slow-start або ретрансмісії TCP. Orchestrator окремо відстежує **Pre-FEC Loss %** (сиру деградацію провайдера) та **Post-FEC Loss %** (те, що реально відчуває застосунок).'
        },
        {
          term: 'Packet Order Correction (POC)',
          detail: 'Коли пакети розподіляються між об’єднаними тунелями з різною затримкою (наприклад, 15 мс MPLS + 40 мс Broadband), кадри прибувають поза чергою — провокуючи хибні потрійні дубль-ACK ретрансмісії TCP. POC чисто відновлює послідовність кадрів на приймачі перед передачею в LAN.'
        },
        {
          term: 'Шаблони Aruba Orchestrator і локальний вихід Internet / SSE Breakout',
          detail: 'Orchestrator використовує Interface Labels, Route Labels, Deployment Profiles та BIO для масового застосування політик на сотні філій. Local Internet Breakout спрямовує довірений SaaS (M365/Zoom) або недовірений вебтрафік (через сервісний ланцюжок IPsec/GRE до Zscaler/Netskope/Prisma) прямо через широкосмуговий канал філії за результатами автоматичного DNS/синтетичного зондування SLA.'
        }
      ],
      architectureDetails: [
        'Архітектура тунелів андерлею: EdgeConnect будує шифровані оверлейні тунелі IPsec/UDP між кожним вузлом-учасником за парами Interface Labels (`MPLS-to-MPLS`, `INET1-to-INET1`, крос-з’єднання `INET1-to-INET2`). Якість траси (затримка, джитер, Pre-FEC loss) безперервно вимірюється в кожному тунелі легкими зондами прямо всередині площини даних.',
        'Пастка розрахунку смуги для 1:1 FEC: поміщення об’ємного масового трафіку або передач файлів SMB до BIO режиму `High Availability` з 1:1 FEC споживає 2x пропускної здатності WAN (50% ефективної ємності) одночасно на двох каналах. Обмежуйте `High Availability` суворо низькошвидкісним, нетерпимим до втрат трафіком Real-Time Voice/Video/VDI, а ERP і транзакційні додатки прив’язуйте до `High Quality` (Adaptive FEC).',
        'Передумови перед зміною BIO чи шаблонів Orchestrator: зніміть резервну копію Orchestrator / контрольну точку конфігурації пристрою, переконайтеся, що Interface Labels і Deployment Profiles відповідають реальним швидкостям/дуплексу фізичних WAN-каналів (`show health`, `show orchestrator status`), та перевірте зміни на одній некритичній канарейковій філії перед глобальним розгортанням.',
        'Попередження про операційний ризик: застосування зміненої політики Link Bonding Policy у BIO, Interface Label чи Breakout ACL на всю групу Orchestrator Group миттєво змінює форвардинг та об’єднання тунелів для всіх філій у цьому шаблоні — а асиметричний локальний вихід (вихідний запит через широкосмуговий канал філії, тоді як зворотний шлях іде через MPLS ЦОД) руйнує stateful-фаєрволи та SSE-проксі.',
        'Детермінована процедура відкату (Rollback): (1) в Aruba Orchestrator поверніть змінений BIO/Template до ревізії перед змінами або від’єднайте канарейковий майданчик назад до базового порядку пріоритетів BIO; (2) підтвердьте завершення синхронізації Orchestrator (`show orchestrator status` у стані In Sync); (3) перевірте коректне перезакріплення активних потоків командами `show flow` і `show tunnels` / `show interfaces tunnel summary`.'
      ],
      cliTitles: [
        'Операційна діагностика EdgeConnect VXOA (тунелі, потоки, маршрути та стан)',
        'Перевірка оверлеїв, тунелів і здоров’я через Aruba Orchestrator REST API'
      ],
      comparisonTable: {
        title: 'Політики об’єднання каналів EdgeConnect Business Intent Overlay',
        headers: ['Політика Link Bonding', 'Механізм FEC і накладні витрати', 'Packet Order Correction (POC)', 'Цільовий оверлей застосунків'],
        rows: [
          [
            'High Availability',
            'Постійна XOR-парність 1:1 по 2 каналах (100% накладних витрат; падає до <=1:5 на 1 каналі)',
            'Активний на об’єднаних каналах',
            'VoIP, відеоконференції, Real-Time VDI'
          ],
          [
            'High Quality',
            'Adaptive FEC (2%–20% парності, що вмикається динамічно при втратах)',
            'Активний для запобігання хибним TCP dup-ACK',
            'ERP, POS, критичні бізнес-застосунки'
          ],
          [
            'High Throughput',
            'Мінімальний/адаптивний низьковитратний FEC; агресивне агрегування каналів',
            'Активний для різних затримок WAN',
            'Передача великих файлів, резервні копії, реплікація'
          ],
          [
            'High Efficiency',
            'Найнижчі накладні витрати; віддає перевагу найдешевшому / основному чистому шляху',
            'Активний під час об’єднання',
            'Загальний корпоративний веб і трафік Best-Effort'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі скаржаться на випадіння звуку чи повільну роботу ERP, хоча Orchestrator показує «зелений» статус оверлею Post-FEC',
          causes: [
            'Нижній канал провайдера має сильні втрати Pre-FEC (>5–10%), які частково маскуються FEC, або обмеження смуги WAN (`max-bw`) у Deployment Profile виставлене вище реального CIR провайдера — що провокує скидання на полісері ISP.',
            'Масовий трафік або об’ємний SMB помилково потрапили до BIO `High Availability` (1:1 FEC), забиваючи канал WAN 100-відсотковими накладними витратами на парність.'
          ],
          resolution: [
            'Порівняйте **Pre-FEC Loss %** і **Post-FEC Loss %** у моніторингу тунелів Orchestrator (`show alarms active`, `GET /gms/rest/tunnels2/passThrough`), щоб завчасно виявити деградацію каналу провайдера.',
            'Переконайтеся, що ліміти пропускної здатності WAN у Deployment Profile виставлені на 90–95% від реального CIR провайдера, і перенесіть масові потоки до BIO `High Quality` або `High Throughput`.'
          ]
        },
        {
          symptom: 'Трафік локального виходу SaaS / SSE Internet Breakout випадково розривається або провалює інспекцію TLS',
          causes: [
            'Асиметрична маршрутизація: філія відправляє трафік через локальний broadband, тоді як зворотний шлях із хмарного SaaS/SSE (або внутрішнього проксі ЦОД) повертається через MPLS.',
            'Зонд SLA локального виходу філії не пройшов перевірку або в Deployment Profile забули увімкнути `Source NAT` на мітці публічного WAN-інтерфейсу.'
          ],
          resolution: [
            'Перевірте ввімкнення Source NAT на мітках публічних WAN у Deployment Profile та підтвердьте узгоджений симетричний піринг IPsec/GRE до хмарного POP SSE.',
            'Перегляньте `show flow` та `show routes` на філіальному EdgeConnect для підтвердження детермінованого спрацювання локального виходу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як EdgeConnect Forward Error Correction (FEC) покращує роботу TCP і VoIP інакше, ніж звичайне дублювання пакетів у SD-WAN?',
          a: 'Хоча режим EdgeConnect `High Availability` може надсилати парність 1:1 по двох каналах (аналогічно до дублювання за стійкістю), режим `High Quality` застосовує Adaptive FEC — динамічно обчислюючи пакети XOR-парності (2%–20% накладних витрат) лише тоді, коли виникають втрати пакетів. Приймальний EdgeConnect миттєво реконструює втрачені пакети без постійного марнування 100% смуги та без очікування повільних ретрансмісій TCP.'
        },
        {
          q: 'Чому Packet Order Correction (POC) є критично необхідним під час об’єднання каналу MPLS (15 мс RTT) із каналом Broadband (45 мс RTT)?',
          a: 'По-пакетне балансування навантаження між каналами з різницею затримки 30 мс доставляє пізніші пакети раніше за попередні. Нативні стеки TCP інтерпретують 3 позачергових пакети як втрату (потрійний дубль ACK), що викликає хибні обрізання вікна перевантаження й ретрансмісії. EdgeConnect POC перевпорядковує пакети на приймальному пристрої перед передачею в LAN, зберігаючи плавну швидкість TCP.'
        },
        {
          q: 'Чому команди експлуатації повинні відстежувати Pre-FEC Loss окремо від Post-FEC Loss в Aruba Orchestrator?',
          a: 'Post-FEC Loss вимірює те, що бачить кінцевий застосунок уже після відновлення втрат механізмом Path Conditioning, тож сервіси можуть виглядати здоровими, поки канал провайдера активно деградує. Моніторинг Pre-FEC Loss виявляє ранні проблеми оператора (наприклад, 3% сирих втрат ISP) ще до того, як лінія впаде повністю за межі здатності відновлення FEC.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: проєктування Business Intent Overlays і перевірка телеметрії Path Conditioning',
        objectives: [
          'Розподілити трафік Voice, ERP і Bulk між різними політиками об’єднання BIO із точним розрахунком смуги.',
          'Перевірити поведінку Pre-FEC проти Post-FEC втрат і запити до API Orchestrator.'
        ],
        steps: [
          'Складіть матрицю з 3 оверлеїв (`RealTime-Voice`, `Critical-ERP`, `Bulk-Default`) поверх двох каналів WAN (`MPLS` 50 Mbps + `INET` 200 Mbps) із розрахунком найгірших накладних витрат 1:1 FEC.',
          'В ізольованій віртуальній лабораторії EC-V (або емуляторі втрат на кшталт Linux `netem` між двома лабораторними тунелями) введіть 2% втрат пакетів і 20 мс джитеру на `INET`.',
          'Порівняйте пропускну здатність TCP для `High Quality` Adaptive FEC + POC проти некондиціонованого сирого тунелю та перегляньте `show flow` / `show interfaces tunnel summary`.',
          'Перевірте процедуру відкату, повернувши призначення BIO одного майданчика в Orchestrator / лабораторній конфігурації.'
        ]
      }
    },
    {
      title: 'HPE Aruba EdgeConnect SD-WAN: Business Intent Overlays, Path Conditioning (FEC/POC) i Breakout',
      overview: 'HPE Aruba Networking EdgeConnect Enterprise (dawniej Silver Peak) oddziela polityki SLA aplikacji od fizycznych łącz WAN za pomocą odgórnych nakładek Business Intent Overlays (BIO) zarządzanych przez Aruba Orchestrator. Jego kluczowy wyróżnik — Path Conditioning — łączy Forward Error Correction (FEC) z Packet Order Correction (POC), aby dostarczyć odporność klasy łącza dzierżawionego na zaszumionych łączach szerokopasmowych i 5G, obok zautomatyzowanego lokalnego wyjścia Internet/SaaS oraz łańcuchowania usług chmurowych SSE.',
      keyConcepts: [
        {
          term: 'Business Intent Overlays (BIO)',
          detail: 'Logiczne wirtualne nakładki (np. `RealTime-Voice`, `Critical-App`, `Bulk-Transfer`, `Guest`) łączące klasyfikację ACL/DPI aplikacji z topologią (Full Mesh, Hub-and-Spoke, Regional), etykietami łącz underlay (`MPLS`, `INET-1`, `LTE`), polityką łączenia łącz (Link Bonding Policy), QoS i preferencjami wyjścia lokalnego.'
        },
        {
          term: 'Polityki łączenia łącz (High Availability vs High Quality vs High Throughput)',
          detail: '`High Availability` (dla Voice/Video) uruchamia **1:1 FEC**, wysyłając dane w głównym tunelu oraz parzystość XOR w drugim underlayu (100% narzutu pasma, bezproblemowo przeżywając całkowitą utratę jednego łącza). `High Quality` (domyślne dla danych firmowych) stosuje **Adaptive FEC** (2%–20% dynamicznej parzystości tylko przy wystąpieniu strat). `High Throughput` agreguje pasmo z minimalnym lub zerowym FEC.'
        },
        {
          term: 'Forward Error Correction (FEC) oraz straty Pre-FEC vs Post-FEC',
          detail: 'FEC dokleja pakiety parzystości XOR, dzięki czemu odbiorczy EdgeConnect natychmiast odtwarza zgubione ramki bez czekania na slow-start lub retransmisję TCP. Orchestrator osobno raportuje **Pre-FEC Loss %** (surową degradację ISP) oraz **Post-FEC Loss %** (rzeczywiste doświadczenie aplikacji).'
        },
        {
          term: 'Packet Order Correction (POC)',
          detail: 'Gdy pakiety są rozdzielane po złączonych tunelach o różnych opóźnieniach (np. 15 ms MPLS + 40 ms Broadband), ramki docierają poza kolejnością — wywołując fałszywe potrójne duplikaty ACK i retransmisje TCP. POC czysto szereguje ramki na urządzeniu odbiorczym przed przekazaniem do sieci LAN.'
        },
        {
          term: 'Szablony Aruba Orchestrator i lokalny Internet / SSE Breakout',
          detail: 'Orchestrator używa Interface Labels, Route Labels, Deployment Profiles oraz BIO do wdrażania polityk na setkach oddziałów. Local Internet Breakout kieruje zaufany ruch SaaS (M365/Zoom) lub niezaufany ruch WWW (przez łańcuchowanie IPsec/GRE do Zscaler/Netskope/Prisma) bezpośrednio lokalnym łączem szerokopasmowym oddziału w oparciu o automatyczne sondy SLA DNS/syntetyczne.'
        }
      ],
      architectureDetails: [
        'Architektura tuneli underlay: EdgeConnect buduje szyfrowane tunele nakładkowe IPsec/UDP między każdym uczestniczącym węzłem dla każdej pary Interface Label (`MPLS-to-MPLS`, `INET1-to-INET1`, połączenia krzyżowe `INET1-to-INET2`). Jakość ścieżki (opóźnienie, jitter, Pre-FEC loss) jest stale mierzona w każdym tunelu lekkimi sondami bezpośrednio w płaszczyźnie danych.',
        'Pułapka wymiarowania pasma dla 1:1 FEC: przypisanie dużego ruchu masowego lub transferów plików SMB do BIO w trybie `High Availability` z 1:1 FEC pochłania dwukrotność przepustowości WAN (50% efektywnej pojemności) na dwóch łączach. Ogranicz `High Availability` ściśle do małoprzepustowego, wrażliwego na straty ruchu Real-Time Voice/Video/VDI, a aplikacje ERP i transakcyjne przypisz do `High Quality` (Adaptive FEC).',
        'Warunki wstępne przed modyfikacją BIO lub szablonów Orchestrator: wykonaj kopię zapasową Orchestrator / punkt kontrolny konfiguracji urządzenia, sprawdź czy Interface Labels oraz Deployment Profiles odpowiadają fizycznym prędkościom i dupleksowi łącz WAN (`show health`, `show orchestrator status`), i zweryfikuj zmiany na jednej niekrytycznej grupie kanarkowej przed wdrożeniem globalnym.',
        'Ostrzeżenie o ryzyku operacyjnym: wypchnięcie zmienionej polityki Link Bonding Policy w BIO, Interface Label lub Breakout ACL do całej grupy Orchestrator Group natychmiast modyfikuje przekazywanie i wiązanie tuneli we wszystkich oddziałach objętych szablonem — a asymetryczny breakout lokalny (ruch wychodzący przez broadband oddziału, podczas gdy powrót idzie przez MPLS DC) zrywa połączenia przez zapory stanowe i proxy SSE.',
        'Deterministyczna procedura rollbacku: (1) w Aruba Orchestrator przywróć zmieniony BIO/Template do rewizji sprzed zmiany lub odepnij placówkę kanarkową z powrotem do bazowej kolejności priorytetów BIO; (2) potwierdź zakończenie wypychania Orchestrator (`show orchestrator status` jako In Sync); (3) zweryfikuj czyste zakotwiczenie aktywnych przepływów poleceniami `show flow` oraz `show tunnels` / `show interfaces tunnel summary`.'
      ],
      cliTitles: [
        'Diagnostyka operacyjna EdgeConnect VXOA (tunele, przepływy, trasy i stan)',
        'Weryfikacja nakładek, tuneli i kondycji przez Aruba Orchestrator REST API'
      ],
      comparisonTable: {
        title: 'Polityki łączenia łącz EdgeConnect Business Intent Overlay',
        headers: ['Polityka Link Bonding', 'Mechanizm FEC i narzut', 'Packet Order Correction (POC)', 'Docelowa nakładka aplikacji'],
        rows: [
          [
            'High Availability',
            'Stała parzystość XOR 1:1 na 2 łączach (100% narzutu; spada do <=1:5 na 1 łączu)',
            'Aktywny na połączonych ścieżkach',
            'VoIP, wideokonferencje, Real-Time VDI'
          ],
          [
            'High Quality',
            'Adaptive FEC (2% do 20% parzystości uruchamiane dynamicznie przy stratach)',
            'Aktywny dla ochrony przed fałszywymi TCP dup-ACK',
            'ERP, POS, krytyczne aplikacje biznesowe'
          ],
          [
            'High Throughput',
            'Minimalny/adaptacyjny niskonarzutowy FEC; agresywna agregacja łącz',
            'Aktywny dla zróżnicowanych opóźnień WAN',
            'Duże transfery plików, kopie zapasowe, replikacje'
          ],
          [
            'High Efficiency',
            'Najniższy narzut; preferuje najtańszą / czystą ścieżkę podstawową',
            'Aktywny podczas łączenia',
            'Ogólny ruch WWW i Best-Effort'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy zgłaszają przycinanie głosu lub powolne działanie ERP mimo „zielonego” statusu nakładki Post-FEC w Orchestrator',
          causes: [
            'Łącze bazowe ISP doświadcza poważnych strat Pre-FEC (>5–10%) częściowo maskowanych przez FEC lub ogranicznik pasma WAN (`max-bw`) w Deployment Profile jest ustawiony powyżej rzeczywistego CIR ISP — powodując zrzuty na policerze operatora.',
            'Ruch masowy lub duży ruch SMB trafił omyłkowo do BIO `High Availability` (1:1 FEC), nasycając pasmo WAN 100-procentowym narzutem parzystości.'
          ],
          resolution: [
            'Porównaj **Pre-FEC Loss %** vs **Post-FEC Loss %** w monitorowaniu tuneli Orchestrator (`show alarms active`, `GET /gms/rest/tunnels2/passThrough`), by wcześnie wykryć degradujące łącze ISP.',
            'Zweryfikuj, czy limity pasma WAN w Deployment Profile odpowiadają 90–95% rzeczywistego CIR operatora i przenieś przepływy masowe do BIO `High Quality` lub `High Throughput`.'
          ]
        },
        {
          symptom: 'Lokalny ruch SaaS / SSE Internet Breakout zrywa losowo połączenia lub nie przechodzi inspekcji TLS',
          causes: [
            'Routing asymetryczny: oddział wysyła ruch lokalnym łączem szerokopasmowym, a ścieżka zwrotna z chmury SaaS/SSE (lub wewnętrznego proxy DC) wraca przez MPLS.',
            'Sonda SLA lokalnego breakoutu zawiodła lub w Deployment Profile pominięto `Source NAT` na etykiecie publicznego interfejsu WAN.'
          ],
          resolution: [
            'Zweryfikuj włączenie Source NAT na etykietach publicznego WAN w Deployment Profile i potwierdź spójny symetryczny peering IPsec/GRE do chmurowego POP SSE.',
            'Sprawdź `show flow` i `show routes` na oddziałowym EdgeConnect, aby potwierdzić deterministyczne dopasowanie lokalnego breakoutu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób EdgeConnect Forward Error Correction (FEC) poprawia wydajność TCP i VoIP inaczej niż klasyczna duplikacja pakietów SD-WAN?',
          a: 'Podczas gdy tryb EdgeConnect `High Availability` potrafi wysyłać parzystość 1:1 po dwóch łączach (podobnie pod względem odporności do duplikacji), tryb `High Quality` używa Adaptive FEC — obliczając pakiety parzystości XOR dynamicznie (2%–20% narzutu) wyłącznie wtedy, gdy występują straty pakietów. Odbiorczy EdgeConnect odtwarza utracone pakiety natychmiast, bez ciągłego marnowania 100% pasma i bez czekania na powolne retransmisje TCP.'
        },
        {
          q: 'Dlaczego Packet Order Correction (POC) jest niezbędny przy łączeniu łącza MPLS (15 ms RTT) z łączem Broadband (45 ms RTT)?',
          a: 'Równoważenie obciążenia per-packet na łączach różniących się opóźnieniem o 30 ms dostarcza późniejsze pakiety przed wcześniejszymi. Natywne stosy TCP interpretują 3 pakiety poza kolejnością jako stratę (potrójny duplikat ACK), wywołując fałszywe cięcia okna przeciążenia i retransmisje. EdgeConnect POC porządkuje pakiety na urządzeniu odbiorczym przed przekazaniem do LAN, utrzymując płynną przepustowość TCP.'
        },
        {
          q: 'Dlaczego zespoły operacyjne muszą monitorować Pre-FEC Loss oddzielnie od Post-FEC Loss w Aruba Orchestrator?',
          a: 'Post-FEC Loss mierzy to, czego doświadcza aplikacja końcowa już po naprawieniu strat przez Path Conditioning, więc aplikacje mogą pozostawać zdrowe mimo aktywnej degradacji łącza ISP. Monitorowanie Pre-FEC Loss ujawnia wczesne problemy operatora (np. 3% surowych strat na ISP), zanim łącze całkowicie załamie się poza zdolność odtwarzania FEC.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: zaprojektowanie Business Intent Overlays i weryfikacja telemetrii Path Conditioning',
        objectives: [
          'Przypisać ruch Voice, ERP i Bulk do osobnych polityk łączenia BIO z dokładnym wymiarowaniem pasma.',
          'Zweryfikować zachowanie strat Pre-FEC vs Post-FEC oraz zapytania API Orchestrator.'
        ],
        steps: [
          'Zdefiniuj macierz 3 nakładek (`RealTime-Voice`, `Critical-ERP`, `Bulk-Default`) na dwóch łączach WAN (`MPLS` 50 Mbps + `INET` 200 Mbps), obliczając najgorszy narzut 1:1 FEC.',
          'W odizolowanym laboratorium wirtualnym EC-V (lub emulatorze strat jak Linux `netem` między dwoma tunelami testowymi) wprowadź 2% utraty pakietów i 20 ms jittera na `INET`.',
          'Porównaj przepustowość TCP dla `High Quality` Adaptive FEC + POC vs surowego niekondycjonowanego tunelu oraz sprawdź `show flow` / `show interfaces tunnel summary`.',
          'Zweryfikuj procedurę rollbacku, cofając przypisanie BIO jednej placówki w Orchestrator / konfiguracji testowej.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 8: palo-alto / pan-policy-zone-nat-deep
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-policy-zone-nat-deep',
    {
      title: 'Порядок оцінки політик PAN-OS, матриця Pre-NAT IP / Post-NAT Zone і NAT',
      overview: 'Хибне розуміння порядку, у якому PAN-OS оцінює маршрутизацію, політики NAT і Security Policies, є причиною більшості збоїв під час публікації сервісів через фаєрвол. Під час встановлення нової сесії на slowpath PAN-OS виконує початковий пошук маршруту, оцінює правила NAT зверху вниз за до-NAT адресами й зонами, визначає після-NAT зону призначення (Post-NAT Destination Zone) у разі DNAT, а потім оцінює Security Policies за Pre-NAT IP-адресами у парі з Post-NAT Destination Zone.',
      keyConcepts: [
        {
          term: 'Послідовність оцінки пакета на Slowpath у PAN-OS',
          detail: 'Для першого пакета нового потоку (SYN): (1) Вхідний інтерфейс і перевірка Zone Protection / DoS -> (2) Пошук маршруту PBF або Virtual Router FIB -> (3) Оцінка NAT Policy зверху вниз -> (4) Повторний пошук маршруту, якщо Destination NAT змінив цільову IP, для визначення Post-NAT Destination Zone -> (5) Оцінка Security Policy зверху вниз -> (6) Встановлення сесії та App-ID/Content-ID -> (7) Фактичне переписування IP/порту NAT на виході (egress).'
        },
        {
          term: 'Семантика правил Pre-NAT IP + Post-NAT Destination Zone',
          detail: 'Security Policies перевіряють пакети ДО трансляції заголовків на виході, але ПІСЛЯ того, як PAN-OS визначить, у яку зону вийде трансльований пакет. Отже, правило вхідної публікації вебсервера використовує Source IP = публічний/any клієнта, Destination IP = Public VIP (Pre-NAT), Source Zone = UNTRUST і Destination Zone = DMZ (Post-NAT).'
        },
        {
          term: 'Source NAT (DIPP проти Dynamic IP проти Static IP)',
          detail: 'DIPP (Dynamic IP and Port) транслює багато внутрішніх хостів на одну чи кілька вихідних IP із мультиплексуванням ефемерних портів. Dynamic IP відображає 1:1 із пулу без трансляції портів (корисно для протоколів, чутливих до PAT). Static IP фіксує точну відповідність 1:1 для передбачуваної зовнішньої ідентичності.'
        },
        {
          term: 'Destination NAT (Static проти Dynamic із балансуванням навантаження)',
          detail: 'Static DNAT транслює публічний VIP (і за потреби порт) на внутрішній сервер. Dynamic IP DNAT розподіляє вхідні потоки по пулу адрес за допомогою round-robin або хешу розподілу сесій для легких серверних пулів.'
        },
        {
          term: 'Bi-Directional Static NAT проти вузькоспрямованих односпрямованих правил',
          detail: 'Позначка Bi-Directional у правилі 1:1 Static NAT автоматично створює неявне зворотне правило SNAT, чия зона призначення фактично дорівнює `any`. Якщо вище не стоїть пріоритетніше правило No-NAT, трафік до IPsec VPN-тунелів чи вторинних DMZ неочікувано транслюється. Написання окремих вузьких правил DNAT і SNAT повністю запобігає неявному витоку між зонами.'
        },
        {
          term: 'U-Turn NAT (Hairpinning) проти DNS Rewrite',
          detail: 'Коли внутрішні клієнти TRUST розв’язують FQDN внутрішнього сервера DMZ у його Public VIP (203.0.113.50), пакет маршрутизується TRUST -> UNTRUST. U-Turn NAT застосовує ОБИДВА перетворення: DNAT (VIP -> 172.16.20.50) та SNAT (IP клієнта -> IP фаєрволу в DMZ), щоб сервер DMZ відповідав назад через фаєрвол, а не асиметрично чи на L2. Split-Horizon DNS або NAT DNS Rewrite дозволяють уникнути hairpin SNAT і зберігають реальний IP клієнта.'
        }
      ],
      architectureDetails: [
        'Пастка вибору зон у правилі NAT: як Source NAT, так і Destination NAT зіставляються з PRE-NAT Source Zone та PRE-NAT Destination Zone, отриманими з початкового пошуку маршруту! Для інтернет-клієнта, що звертається на Public VIP 203.0.113.50 (маршрутизується на UNTRUST), політика NAT мусить вказувати `from UNTRUST to UNTRUST`, навіть якщо трансльований сервер розташований у `DMZ`. Лише Security Policy вказує `from UNTRUST to DMZ`.',
        'Вимога Proxy ARP для VIP, не прив’язаних до інтерфейсу: коли Public VIP (наприклад, 203.0.113.50/32) належить до підключеної ISP-підмережі інтерфейсу ethernet1/2 (203.0.113.2/24), а не є його основним IP, PAN-OS автоматично відповідає на ARP для VIP одразу після коміту правила NAT — за умови, що VIP входить у підмережу інтерфейсу або вищестоящий статичний маршрут вказує на фаєрвол.',
        'Передумова перед будь-якою зміною NAT у продакшені: збережіть іменовану XML-копію конфігурації (`save config to pre-nat-progression.xml`), перевірте, що жоден наявний NAT-пул не перетинається з IP підключених інтерфейсів (`show running ippool`), та заздалегідь виконайте сухий прогін `test nat-policy-match` і `test security-policy-match` для цільового кортежу перед комітом.',
        'Попередження про операційний ризик: переміщення загального правила DIPP SNAT вище конкретного правила `No-NAT` (IPsec VPN) або `U-Turn`, чи увімкнення `bi-directional yes` на продуктовому VIP без вищого правила `No-NAT` миттєво ламає селектори трафіку VPN та вихідні списки дозволених IP у партнерів. Також пам’ятайте, що зміни NAT у PAN-OS діють на НОВІ сесії; наявні активні сесії зберігають початковий кортеж NAT до очищення чи завершення.',
        'Детермінована процедура відкату (Rollback): (1) завантажте збережений до змін XML-знімок (`load config from pre-nat-progression.xml`) або перемістіть/вимкніть лише щойно додане правило NAT/Security; (2) виконайте `commit`; (3) перевірте очікуване спрацювання політик командами `test nat-policy-match` і `test security-policy-match`; (4) якщо в таблиці сесій залишилися застарілі трансльовані сесії для ураженого VIP, вибірково очистіть лише потрібний напрямок/джерело (`clear session all filter destination 203.0.113.50`) після оцінки впливу.'
      ],
      cliTitles: [
        'Явний вузькоспрямований DNAT, вихідний SNAT, пріоритет No-NAT та U-Turn NAT',
        'Перевірка спрацювання політик і діагностика живих NAT-сесій'
      ],
      comparisonTable: {
        title: 'Матриця відповідності NAT і Security Policy у PAN-OS',
        headers: ['Шаблон NAT', 'Зони правила NAT (From -> To)', 'Зони Security Rule (From -> To)', 'Dst IP у Security Rule', 'Головна пастка'],
        rows: [
          [
            'Вихідний DIPP SNAT',
            'TRUST -> UNTRUST',
            'TRUST -> UNTRUST',
            'Public Internet / Any',
            'Розміщення вище No-NAT ламає трафік VPN'
          ],
          [
            'Вхідний Static DNAT',
            'UNTRUST -> UNTRUST',
            'UNTRUST -> DMZ',
            'Pre-NAT Public VIP',
            'Використання Post-NAT DMZ IP або зони призначення UNTRUST у Security rule'
          ],
          [
            'Bi-Directional 1:1 NAT',
            'UNTRUST -> UNTRUST (явне) + неявне Any',
            'UNTRUST -> DMZ та DMZ -> UNTRUST',
            'Pre-NAT VIP (вхід) / Private IP (вихід)',
            'Неявний зворотний SNAT застосовується до зон VPN/DMZ без верхнього No-NAT'
          ],
          [
            'U-Turn NAT (Hairpin)',
            'TRUST -> UNTRUST',
            'TRUST -> DMZ',
            'Pre-NAT Public VIP',
            'Пропуск SNAT змушує DMZ-сервер відповідати прямо на TRUST IP (асиметричне скидання)'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішні користувачі не можуть дістатися опублікованого DMZ VIP; `test nat-policy-match` знаходить DNAT, але Traffic Logs показують заборону `interzone-default` або нуль влучань у сесії',
          causes: [
            'У Security Policy вказано трансльовану приватну IP (172.16.20.50) замість до-NAT Public VIP (203.0.113.50), або використано `UNTRUST` як зону призначення замість `DMZ`.',
            'Якщо нуль влучань навіть у `interzone-default`, вищестоящий маршрутизатор ISP не має ARP/маршруту до VIP або не спрацював Proxy ARP через те, що VIP поза підключеною підмережею UNTRUST.'
          ],
          resolution: [
            'Виконайте `test security-policy-match from UNTRUST to DMZ source 198.51.100.45 destination 203.0.113.50 protocol 6 destination-port 443` і виправте правило на Pre-NAT IP і Post-NAT Zone.',
            'Підтвердьте ARP-розв’язання VIP на вищестоящому маршрутизаторі та перевірте `show counter global filter delta yes` на наявність `flow_policy_deny` проти `flow_arp_pkt_dropped`.'
          ]
        },
        {
          symptom: 'Внутрішні користувачі TRUST отримують таймаут при підключенні до сервера DMZ за його публічним FQDN, тоді як зовнішні інтернет-користувачі з’єднуються успішно',
          causes: [
            'Правило U-Turn NAT налаштувало лише `destination-translation` без `source-translation`, через що сервер DMZ надсилає SYN-ACK напряму клієнту TRUST (який відкидає відповідь від 172.16.20.50, адже надсилав SYN на 203.0.113.50).',
            'Security Policy пропустила правило `from TRUST to DMZ` із дозволом для `OBJ-DMZ-APP-PUB`.'
          ],
          resolution: [
            'Додайте `source-translation dynamic-ip-and-port interface-address` (інтерфейс DMZ) до `NAT-UTURN-APP` і переконайтеся, що `ALLOW-UTURN-APP` дозволяє `TRUST -> DMZ` для Public VIP.',
            'Альтернативно впровадьте Split-Horizon DNS, який усередині повертає 172.16.20.50, щоб трафік ішов напряму `TRUST -> DMZ` без NAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Пройдіться точною послідовністю оцінки в PAN-OS від входу пакета до виходу, коли зовнішній клієнт звертається до DNAT VIP.',
          a: 'На першому пакеті (SYN) PAN-OS розбирає заголовки L2–L4, перевіряє профілі Zone Protection/DoS, виконує пошук маршруту в Virtual Router (визначаючи, що pre-NAT зона призначення — UNTRUST), зверху вниз оцінює політики NAT до збігу з правилом DNAT, виконує другий пошук маршруту для трансльованої IP-адреси в DMZ, щоб визначити Post-NAT Destination Zone (DMZ), оцінює Security Policy зверху вниз за Pre-NAT Source/Destination IP + Pre-NAT Source Zone + Post-NAT Destination Zone (DMZ), інсталює сесію й переписує адресу призначення в пакеті на виході.'
        },
        {
          q: 'Чому встановлення прапорця «Bi-Directional» на правилі 1:1 Static NAT є небезпечним у багатозонних або VPN-топологіях?',
          a: 'Позначка Bi-Directional автоматично генерує неявне зворотне правило Source NAT, що спрацьовує для `from <DstZone> to any` (широке охоплення призначення). Якщо цей сервер ініціює трафік через тунель IPsec VPN або до внутрішньої зони керування, неявне зворотне правило транслює його адресу джерела в публічний VIP, якщо вище в базі NAT немає вужчого правила No-NAT. Написання двох явних односпрямованих правил NAT, обмежених суворо зоною UNTRUST, усуває цей ризик.'
        },
        {
          q: 'Порівняйте U-Turn NAT із DNS Rewrite і Split-Horizon DNS для внутрішніх клієнтів, що звертаються до сервісу в DMZ за публічним FQDN.',
          a: 'U-Turn NAT працює без зміни DNS-серверів, застосовуючи одночасно DNAT і SNAT на фаєрволі, але завертає трафік петлею (hairpin) через пошук маршруту UNTRUST і приховує реальний IP клієнта за інтерфейсним IP фаєрволу в DMZ у логах сервера. Split-Horizon DNS усередині одразу повертає приватний IP для FQDN (нуль NAT, у логах DMZ видно справжній IP клієнта). DNS Rewrite переписує записи A всередині відповідей DNS, що перетинають фаєрвол, забезпечуючи пряму приватну маршрутизацію там, де не можна змінювати Split-Horizon DNS.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка матриці політик Pre-NAT / Post-NAT та симетрії Hairpin',
        objectives: [
          'Перевірити вимоги PAN-OS до зон і IP у NAT проти Security Policy за допомогою `test nat-policy-match` і `test security-policy-match`.',
          'Довести асиметричний збій при пропуску U-Turn SNAT проти симетричного потоку при ввімкненому U-Turn SNAT.'
        ],
        steps: [
          'В ізольованій лабораторній топології PAN-OS (TRUST 10.10.0.0/16, UNTRUST 203.0.113.0/24, DMZ 172.16.20.0/24) спершу збережіть `baseline.xml`.',
          'Налаштуйте `DNAT-INBOUND-APP` (`UNTRUST -> UNTRUST`) і `ALLOW-INBOUND-APP` (`UNTRUST -> DMZ` зі збігом за pre-NAT VIP 203.0.113.50). Протестуйте за допомогою `test nat-policy-match` і `test security-policy-match`.',
          'Налаштуйте `NAT-UTURN-APP` спершу БЕЗ `source-translation`, зафіксуйте асиметричну невідповідність SYN/SYN-ACK на лабораторному зрізі пакетів, а потім додайте DIPP `source-translation` на інтерфейс DMZ та підтвердьте двостороннє завершення сесії.',
          'Перевірте відкат, завантаживши `baseline.xml` і виконавши commit.'
        ]
      }
    },
    {
      title: 'Kolejność ewaluacji polityk PAN-OS, macierz Pre-NAT IP / Post-NAT Zone i NAT',
      overview: 'Błędne odczytywanie kolejności, w jakiej PAN-OS ewaluuje routing, polityki NAT i Security Policies, odpowiada za większość awarii przy publikowaniu usług na zaporze. Podczas zestawiania nowej sesji na ścieżce slowpath PAN-OS wykonuje wstępne przeszukanie routingu, ocenia reguły NAT od góry do dołu na podstawie adresów i stref pre-NAT, wyznacza docelową strefę po translacji (Post-NAT Destination Zone) w przypadku DNAT, a następnie ocenia Security Policies względem adresów IP Pre-NAT powiązanych ze strefą Post-NAT Destination Zone.',
      keyConcepts: [
        {
          term: 'Sekwencja ewaluacji pakietu na ścieżce Slowpath w PAN-OS',
          detail: 'Dla pierwszego pakietu nowego przepływu (SYN): (1) Interfejs wejściowy i weryfikacja Zone Protection / DoS -> (2) Przeszukanie trasy PBF lub Virtual Router FIB -> (3) Ewaluacja NAT Policy z góry na dół -> (4) Ponowne przeszukanie trasy, jeśli Destination NAT zmienił docelowy adres IP, aby ustalić Post-NAT Destination Zone -> (5) Ewaluacja Security Policy z góry na dół -> (6) Instalacja sesji i App-ID/Content-ID -> (7) Faktyczne przepisanie adresów IP/portów NAT przy wyjściu (egress).'
        },
        {
          term: 'Semantyka reguł Pre-NAT IP + Post-NAT Destination Zone',
          detail: 'Security Policies inspektują pakiety PRZED przepisaniem nagłówków na wyjściu, ale PO tym, jak PAN-OS ustali, do której strefy wyjdzie przetłumaczony pakiet. Dlatego reguła publikacji ruchu przychodzącego do serwera WWW używa Source IP = publiczny/any klienta, Destination IP = Public VIP (Pre-NAT), Source Zone = UNTRUST oraz Destination Zone = DMZ (Post-NAT).'
        },
        {
          term: 'Source NAT (DIPP vs Dynamic IP vs Static IP)',
          detail: 'DIPP (Dynamic IP and Port) tłumaczy wiele hostów wewnętrznych na jeden lub więcej adresów wyjściowych z multipleksowaniem portów efemerycznych. Dynamic IP odwzorowuje 1:1 z puli bez translacji portów (przydatne dla protokołów wrażliwych na PAT). Static IP blokuje dokładne mapowanie 1:1 dla przewidywalnej tożsamości wychodzącej.'
        },
        {
          term: 'Destination NAT (Static vs Dynamic z równoważeniem obciążenia)',
          detail: 'Static DNAT tłumaczy publiczny VIP (oraz opcjonalnie port) na serwer wewnętrzny. Dynamic IP DNAT rozkłada ruch przychodzący po puli adresów metodą round-robin lub haszem dystrybucji sesji dla lekkich pul serwerowych.'
        },
        {
          term: 'Bi-Directional Static NAT vs wąsko zakresowane reguły jednokierunkowe',
          detail: 'Zaznaczenie opcji Bi-Directional w regule 1:1 Static NAT automatycznie generuje niejawną odwrotną regułę SNAT, której strefa docelowa to w praktyce `any`. Jeśli wyżej nie stoi bardziej priorytetowa reguła No-NAT, ruch kierowany do tuneli IPsec VPN lub wtórnych stref DMZ ulega nieoczekiwanej translacji. Pisanie osobnych, zawężonych reguł DNAT i SNAT eliminuje niejawne wycieki między strefami.'
        },
        {
          term: 'U-Turn NAT (Hairpinning) vs DNS Rewrite',
          detail: 'Gdy wewnętrzni klienci TRUST rozwiązują nazwę FQDN serwera z DMZ do jego Public VIP (203.0.113.50), pakiet kierowany jest TRUST -> UNTRUST. U-Turn NAT aplikuje ZARÓWNO DNAT (VIP -> 172.16.20.50), jak i SNAT (IP klienta -> IP zapory w DMZ), aby serwer w DMZ odpowiedział z powrotem przez zaporę zamiast asymetrycznie lub w L2. Split-Horizon DNS lub NAT DNS Rewrite pozwalają uniknąć hairpin SNAT i zachowują źródłowe IP klienta.'
        }
      ],
      architectureDetails: [
        'Pułapka doboru stref w regule NAT: zarówno Source NAT, jak i Destination NAT dopasowują PRE-NAT Source Zone i PRE-NAT Destination Zone wynikające z pierwszego przeszukania trasy! Dla klienta z Internetu łączącego się z Public VIP 203.0.113.50 (trasowanym na UNTRUST) polityka NAT musi wskazywać `from UNTRUST to UNTRUST`, mimo że serwer po translacji stoi w `DMZ`. Dopiero Security Policy określa `from UNTRUST to DMZ`.',
        'Wymóg Proxy ARP dla VIP nieprzypisanych do interfejsu: gdy Public VIP (np. 203.0.113.50/32) należy do bezpośrednio podłączonej podsieci ISP na ethernet1/2 (203.0.113.2/24), a nie jest głównym IP interfejsu, PAN-OS automatycznie odpowiada na ARP dla tego VIP natychmiast po zatwierdzeniu reguły NAT — pod warunkiem, że VIP mieści się w podłączonej podsieci interfejsu lub nadrzędna trasa statyczna wskazuje na zaporę.',
        'Warunek wstępny przed każdą zmianą NAT na produkcji: zapisz nazwany zrzut konfiguracji XML (`save config to pre-nat-progression.xml`), zweryfikuj brak kolizji pul NAT z adresami interfejsów (`show running ippool`) oraz przetestuj docelową krotkę na sucho przez `test nat-policy-match` i `test security-policy-match` przed wykonaniem commit.',
        'Ostrzeżenie o ryzyku operacyjnym: przeniesienie ogólnej reguły DIPP SNAT nad konkretną regułę `No-NAT` (IPsec VPN) lub `U-Turn`, albo włączenie `bi-directional yes` na produkcyjnym VIP bez nadrzędnej reguły `No-NAT` natychmiast psuje selektory ruchu VPN i wychodzące listy zezwoleń u partnerów. Pamiętaj również, że zmiany NAT w PAN-OS obejmują NOWE sesje; istniejące aktywne sesje zachowują pierwotną krotkę NAT aż do wygaśnięcia lub wyczyszczenia.',
        'Deterministyczna procedura rollbacku: (1) wczytaj zapisany przed zmianą zrzut XML (`load config from pre-nat-progression.xml`) albo przesuń/wyłącz wyłącznie nowo dodaną regułę NAT/Security; (2) wykonaj `commit`; (3) potwierdź oczekiwane dopasowanie reguł przez `test nat-policy-match` i `test security-policy-match`; (4) jeśli w tablicy sesji zalegają stare przetłumaczone sesje dla dotkniętego VIP, wybiórczo wyczyść wyłącznie dany cel/źródło (`clear session all filter destination 203.0.113.50`) po potwierdzeniu wpływu.'
      ],
      cliTitles: [
        'Jawny zakresowany DNAT, wychodzący SNAT, priorytet No-NAT oraz U-Turn NAT',
        'Weryfikacja dopasowania polityk i inspekcja aktywnych sesji NAT'
      ],
      comparisonTable: {
        title: 'Macierz dopasowania NAT i Security Policy w PAN-OS',
        headers: ['Wzorzec NAT', 'Strefy reguły NAT (From -> To)', 'Strefy Security Rule (From -> To)', 'Dst IP w Security Rule', 'Główna pułapka'],
        rows: [
          [
            'Wychodzący DIPP SNAT',
            'TRUST -> UNTRUST',
            'TRUST -> UNTRUST',
            'Public Internet / Any',
            'Umieszczenie powyżej No-NAT psuje ruch VPN'
          ],
          [
            'Przychodzący Static DNAT',
            'UNTRUST -> UNTRUST',
            'UNTRUST -> DMZ',
            'Pre-NAT Public VIP',
            'Użycie Post-NAT DMZ IP lub strefy docelowej UNTRUST w Security rule'
          ],
          [
            'Bi-Directional 1:1 NAT',
            'UNTRUST -> UNTRUST (jawne) + niejawne Any',
            'UNTRUST -> DMZ oraz DMZ -> UNTRUST',
            'Pre-NAT VIP (wej.) / Private IP (wyj.)',
            'Niejawny odwrotny SNAT obejmuje strefy VPN/DMZ bez nadrzędnego No-NAT'
          ],
          [
            'U-Turn NAT (Hairpin)',
            'TRUST -> UNTRUST',
            'TRUST -> DMZ',
            'Pre-NAT Public VIP',
            'Pominięcie SNAT sprawia, że serwer DMZ odpowiada wprost do TRUST IP (odrzucenie asymetryczne)'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy zewnętrzni nie mogą połączyć się z opublikowanym DMZ VIP; `test nat-policy-match` trafia w DNAT, lecz Traffic Logs pokazują blokadę `interzone-default` lub zero trafień sesji',
          causes: [
            'W Security Policy użyto przetłumaczonego prywatnego IP (172.16.20.50) zamiast przedtranslacyjnego Public VIP (203.0.113.50) lub ustawiono `UNTRUST` jako strefę docelową zamiast `DMZ`.',
            'Jeśli brak trafień nawet w `interzone-default`, router brzegowy ISP nie ma ARP/trasy dla VIP albo zawiodło Proxy ARP, bo VIP leży poza podłączoną podsiecią UNTRUST.'
          ],
          resolution: [
            'Uruchom `test security-policy-match from UNTRUST to DMZ source 198.51.100.45 destination 203.0.113.50 protocol 6 destination-port 443` i popraw regułę na Pre-NAT IP oraz Post-NAT Zone.',
            'Potwierdź rozwiązywanie ARP dla VIP na nadrzędnym routerze i sprawdź `show counter global filter delta yes` pod kątem `flow_policy_deny` vs `flow_arp_pkt_dropped`.'
          ]
        },
        {
          symptom: 'Wewnętrzni użytkownicy TRUST przekraczają czas oczekiwania przy łączeniu z serwerem DMZ po jego publicznym FQDN, podczas gdy użytkownicy z Internetu łączą się poprawnie',
          causes: [
            'Reguła U-Turn NAT skonfigurowała wyłącznie `destination-translation` bez `source-translation`, wskutek czego serwer DMZ odsyła SYN-ACK bezpośrednio do klienta TRUST (który odrzuca odpowiedź z 172.16.20.50, bo wysłał SYN na 203.0.113.50).',
            'W Security Policy zabrakło reguły `from TRUST to DMZ` zezwalającej na `OBJ-DMZ-APP-PUB`.'
          ],
          resolution: [
            'Dodaj `source-translation dynamic-ip-and-port interface-address` (interfejs DMZ) do `NAT-UTURN-APP` i potwierdź, że `ALLOW-UTURN-APP` zezwala na `TRUST -> DMZ` dla Public VIP.',
            'Alternatywnie wdróż Split-Horizon DNS zwracający wewnątrz adres 172.16.20.50, aby ruch szedł bezpośrednio `TRUST -> DMZ` bez NAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przeprowadź przez dokładną kolejność ewaluacji PAN-OS od wejścia pakietu do wyjścia, gdy klient zewnętrzny uderza w DNAT VIP.',
          a: 'Dla pierwszego pakietu (SYN) PAN-OS dekoduje nagłówki L2–L4, sprawdza profile Zone Protection/DoS, wykonuje przeszukanie trasy w Virtual Router (ustalając, że pre-NAT strefa docelowa to UNTRUST), ewaluuje polityki NAT z góry na dół dopasowując regułę DNAT, wykonuje drugie przeszukanie trasy dla przetłumaczonego IP w DMZ w celu ustalenia Post-NAT Destination Zone (DMZ), ewaluuje Security Policy z góry na dół na podstawie Pre-NAT Source/Destination IP + Pre-NAT Source Zone + Post-NAT Destination Zone (DMZ), instaluje sesję i przepisuje docelowe IP pakietu przy wyjściu.'
        },
        {
          q: 'Dlaczego zaznaczenie opcji „Bi-Directional” w regule 1:1 Static NAT jest groźne w topologiach wielostrefowych lub VPN?',
          a: 'Zaznaczenie Bi-Directional automatycznie generuje niejawną odwrotną regułę Source NAT pasującą do `from <DstZone> to any` (szeroki zakres docelowy). Jeśli dany serwer inicjuje ruch przez tunel IPsec VPN albo do wewnętrznej strefy zarządzania, niejawna reguła odwrotna przetłumaczy jego źródłowe IP na publiczny VIP, chyba że wyżej w tabeli NAT umieszczono bardziej szczegółową regułę No-NAT. Napisanie dwóch jawnych reguł jednokierunkowych ograniczonych ściśle do UNTRUST eliminuje to ryzyko.'
        },
        {
          q: 'Porównaj U-Turn NAT z DNS Rewrite i Split-Horizon DNS dla klientów wewnętrznych łączących się z usługą w DMZ po publicznym FQDN.',
          a: 'U-Turn NAT działa bez zmian na serwerach DNS, stosując jednocześnie DNAT i SNAT na zaporze, lecz zawija ruch przez przeszukanie trasy UNTRUST i maskuje prawdziwy adres klienta za interfejsowym IP zapory w DMZ w logach serwera. Split-Horizon DNS rozwiązuje FQDN wewnętrznie wprost na prywatny IP (zero NAT, w logach DMZ widać prawdziwe IP klienta). DNS Rewrite przepisuje rekordy A w odpowiedziach DNS przechodzących przez zaporę, osiągając bezpośredni routing prywatny tam, gdzie nie można modyfikować Split-Horizon DNS.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja macierzy polityk Pre-NAT / Post-NAT i symetrii Hairpin',
        objectives: [
          'Zweryfikować wymagania stref i adresów IP dla NAT vs Security Policy w PAN-OS za pomocą `test nat-policy-match` i `test security-policy-match`.',
          'Udowodnić asymetryczną awarię przy braku U-Turn SNAT vs symetryczny przepływ po włączeniu U-Turn SNAT.'
        ],
        steps: [
          'W odizolowanej topologii laboratoryjnej PAN-OS (TRUST 10.10.0.0/16, UNTRUST 203.0.113.0/24, DMZ 172.16.20.0/24) najpierw zapisz `baseline.xml`.',
          'Skonfiguruj `DNAT-INBOUND-APP` (`UNTRUST -> UNTRUST`) oraz `ALLOW-INBOUND-APP` (`UNTRUST -> DMZ` dopasowane do pre-NAT VIP 203.0.113.50). Przetestuj poleceniami `test nat-policy-match` i `test security-policy-match`.',
          'Skonfiguruj `NAT-UTURN-APP` najpierw BEZ `source-translation`, zaobserwuj asymetryczną niezgodność SYN/SYN-ACK na laboratoryjnym zrzucie pakietów, a następnie dodaj DIPP `source-translation` z interfejsu DMZ i potwierdź dwukierunkowe zestawienie sesji.',
          'Zweryfikuj rollback poprzez wczytanie `baseline.xml` i wykonanie commit.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 9: palo-alto / pan-wildfire-dns-security
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-wildfire-dns-security',
    {
      title: 'Security Profile Groups, Threat Prevention, DNS Security Sinkholing і тріаж WildFire',
      overview: 'Дозвільне правило Security Policy без прикріпленої групи Security Profile Group працює як застарілий stateful-фільтр Layer 4, сліпий до експлойтів, шкідливих навантажень і маяків C2. Корпоративні архітектури PAN-OS стандартизують Security Profile Groups між зонами, поєднують Threat Prevention із хмарним DNS Security sinkholing для виявлення скомпрометованих внутрішніх хостів за NAT/AD-резолверами та керують вердиктами WildFire через суворий, вузько обмежений процес винятків для хибних спрацювань.',
      keyConcepts: [
        {
          term: 'Security Profile Groups (SPG)',
          detail: 'Повторно використовувані набори, що одним посиланням підключають Antivirus, Anti-Spyware, Vulnerability Protection, URL Filtering, File Blocking, WildFire Analysis і Data Filtering до правил безпеки — усуваючи розбіжність конфігурації між окремими правилами.'
        },
        {
          term: 'Дії Threat Prevention (Reset-Both проти Drop та Alert)',
          detail: 'Профілі Vulnerability Protection та Anti-Spyware зіставляють рівні серйозності загроз (Critical, High, Medium, Low, Informational) із діями. `reset-both` миттєво розриває TCP-сокети клієнта й сервера (запобігаючи зависанню браузера/програми на повторах); `drop` тихо відкидає UDP/не-TCP пакети; `alert` лише журналює для спостереження базової лінії.'
        },
        {
          term: 'DNS Security та архітектура Sinkhole',
          detail: 'Оцінюваний усередині профілю Anti-Spyware модуль Palo Alto DNS Security використовує вбудовану хмарну аналітику для виявлення DGA, DNS-тунелювання та щойно зареєстрованих доменів C2. Встановлення дії `sinkhole` повертає підроблену адресу-пастку (наприклад, внутрішню немаршрутизовану IP RFC 5737/1918 на кшталт 192.0.2.254) замість шкідливого C2 IP.'
        },
        {
          term: 'Виявлення заражених хостів за внутрішніми DNS-резолверами',
          detail: 'Коли внутрішні хости опитують внутрішній DNS-сервер AD/Infoblox, фаєрвол бачить у вихідних запитах UDP/53 лише IP самого DNS-сервера. Sinkholing змушує інфікованого клієнта самостійно ініціювати сесію TCP/443 або HTTP до адреси sinkhole — розкриваючи справжню IP зараженої кінцевої точки у журналах Traffic/Threat, коли це призначення перехоплює виділене правило Sinkhole Security Policy.'
        },
        {
          term: 'Вердикти WildFire та Inline ML',
          detail: 'Файли, що проходять через відповідні правила, пересилаються в Advanced WildFire (хмара або пристрій WF-500) для динамічної пісочниці та класифікації Inline ML (`benign`, `grayware`, `malware`, `phishing`). Зверніть увагу, що шифровані TLS-потоки потребують розшифрування Forward Proxy / Inbound SSL Decryption, щоб WildFire та Threat Prevention бачили байти файлів.'
        },
        {
          term: 'Суворий процес винятків для хибних спрацювань (False Positive)',
          detail: 'Ніколи не вимикайте цілий профіль Antivirus, Vulnerability або Anti-Spyware через скаргу на блокування. Натомість: перевірте Threat ID/SHA-256 і дамп пакетів -> додайте вузько обмежений Threat Exception (точний Threat ID + конкретні Source/Destination IP + дія `alert` + термін дії заявки) -> подайте оскарження вердикту/сигнатури до Palo Alto -> видаліть виняток після виправлення.'
        }
      ],
      architectureDetails: [
        'Розміщення DNS Sinkhole та правило-пастка: налаштуйте власну немаршрутизовану IP-адресу sinkhole (наприклад, 192.0.2.254 або 10.255.255.254) у Anti-Spyware DNS Security замість покладання лише на стандартні зовнішні sinkhole-адреси, якщо внутрішні клієнти не мають до них прямого маршруту, АБО забезпечте, щоб трафік до sinkhole IP перетинав фаєрвол, і верхньопріоритетне правило (`DENY-LOG-DNS-SINKHOLE`, destination = sinkhole IP, action = deny/drop, log-start/end = yes) перехоплювало та фіксувало IP інфікованого внутрішнього клієнта.',
        'Правило попереднього поетапного спостереження: перед переведенням нової групи Security Profile Group із `alert` у `reset-both` на застарілих продуктивних сегментах проведіть 7–14-денний базовий збір у режимі `monitor/alert` за допомогою Policy Optimizer і Threat Logs, щоб переконатися у відсутності хибних спрацювань на власні ERP/OT-додатки.',
        'Передумова перед зміною профілів: збережіть XML-знімок до змін (`save config to pre-spg-change.xml`), перевірте активні ліцензії Threat Prevention, DNS Security та WildFire (`request license info`) і переконайтеся, що динамічні оновлення Apps & Threats + Antivirus синхронізовані (`request content upgrade check`).',
        'Попередження про операційний ризик: пряме перемикання правил Critical/High Vulnerability Protection чи File Blocking у `block`/`reset-both` без попереднього аудиту в `alert` — або широке виключення `0.0.0.0/0` у Threat Exceptions — або зупинить легітимні оновлення корпоративного ПЗ, або залишить неконтрольовану сліпу зону по всьому підприємству.',
        'Детермінована процедура відкату (Rollback): (1) якщо щойно доданий профіль Threat Prevention чи File Blocking заблокував критичний бізнес-трафік, НЕ видаляйте всю Security Profile Group; поверніть ЛИШЕ призначення профілю на ураженому правилі (`set rulebase security rules <RULE> profile-setting ...`) або переведіть конкретний підтверджений Threat ID у винятку в `alert`, обмежений виключно IP-адресою ураженого сервера; (2) виконайте `commit` та перевірте відновлення сесій (`show log threat direction equal backward`); (3) для повного відкату виконайте `load config from pre-spg-change.xml` та `commit`.'
      ],
      cliTitles: [
        'Посилена Security Profile Group із DNS Sinkhole і вузьким Threat Exception',
        'Команди перевірки WildFire, DNS Security та журналів Threat Log'
      ],
      comparisonTable: {
        title: 'Порівняння дій Content-ID і керування винятками',
        headers: ['Контроль / Дія', 'Поведінка в каналі', 'Журналювання та форензика', 'Рекомендоване застосування'],
        rows: [
          [
            'Alert',
            'Пропускає пакет/сесію без змін',
            'Журналює подію Threat; опційний однопакетний PCAP',
            '7–14-денна базова лінія нового профілю або обмежений виняток FP'
          ],
          [
            'Reset-Both',
            'Надсилає TCP RST клієнту та серверу',
            'Журналює подію Threat; миттєво припиняє зависання на повторах',
            'Загрози рівня Critical/High/Medium по TCP у продакшені'
          ],
          [
            'Drop',
            'Мовчки відкидає пакет',
            'Журналює подію Threat',
            'Загрози UDP/ICMP або недовірене вхідне сканування'
          ],
          [
            'DNS Sinkhole',
            'Підміняє DNS-відповідь на Sinkhole IP',
            'Журналює DNS-запит + змушує хост відкрити TCP до правила sinkhole',
            'Виявлення заражених кінцевих точок за внутрішніми DNS-серверами'
          ],
          [
            'Вердикт WildFire Malware',
            'Генерує сигнатуру AV/DNS/WildFire у реальному часі',
            'Журналює SHA-256, вердикт, дерево процесів, індикатори C2',
            'Автоматизоване блокування загроз нульового дня по всьому парку фаєрволів'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'DNS Security фіксує подію `sinkhole`, але SOC бачить у Threat Logs лише IP контролера домену Active Directory (10.10.1.10) і не може знайти заражену робочу станцію',
          causes: [
            'Внутрішні хости надсилають DNS-запити на внутрішній AD DNS-сервер, який рекурсивно пересилає їх назовні через фаєрвол — тому фаєрвол на UDP/53 бачить лише DC.',
            'Жодна виділена політика Security Policy не перехоплює подальше клієнтське TCP/HTTPS-з’єднання до sinkhole IP (або sinkhole IP маршрутизується локально без проходження через фаєрвол).'
          ],
          resolution: [
            'Налаштуйте власний sinkhole IP, маршрутизований у бік зовнішньої або blackhole-зони (наприклад, UNTRUST) через фаєрвол, і розмістіть `DENY-LOG-DNS-SINKHOLE` на самому верху Security Policy.',
            'Коли DC закешує та поверне sinkhole IP зараженій робочій станції, станція відкриє TCP/443 до цього sinkhole IP, спрацює `DENY-LOG-DNS-SINKHOLE` і розкриє справжній IP клієнта.'
          ]
        },
        {
          symptom: 'Щойно розгорнутий профіль Vulnerability Protection блокує легітимне завантаження бінарника внутрішньої ERP або API-запит',
          causes: [
            'Нестандартне внутрішнє кодування HTTP/API збіглося із загальною евристикою IPS або сигнатурою аномалії застарілого протоколу.',
            'Оператор пропустив базове тестування в режимі `alert` або не обмежив Threat Exceptions.'
          ],
          resolution: [
            'Перегляньте `Monitor > Logs > Threat` (за потреби тимчасово увімкніть захоплення `single-packet` для конкретного правила профілю), щоб зафіксувати точний Threat ID, джерело, призначення та SHA-256.',
            'Створіть Threat Exception суворо для цього `Threat ID` + `exempt-ip` перевіреного сервера з дією `alert`, відкрийте заявку False Positive через Palo Alto Customer Support / WildFire Portal і видаліть виняток після перевірки оновленої бази контенту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як DNS Security sinkholing допомагає виявити заражену робочу станцію, коли всі кінцеві точки опитують внутрішній Windows DNS-сервер замість прямих запитів в Інтернет?',
          a: 'Під час вихідного DNS-запиту (UDP/53) фаєрвол бачить лише IP внутрішнього DNS-сервера, тож він підміняє відповідь налаштованим sinkhole IP. Внутрішній DNS-сервер передає цей sinkhole IP клієнту, що робив запит. Коли шкідливе ПЗ на клієнті намагається встановити TCP/443 чи HTTP C2-з’єднання до sinkhole IP, це з’єднання потрапляє на найвище правило Sinkhole Security Policy на фаєрволі — фіксуючи реальну IP-адресу скомпрометованого хоста.'
        },
        {
          q: 'Опишіть безпечний, придатний до аудиту процес дій, коли власник додатку стверджує, що блокування Vulnerability Protection або WildFire є хибним спрацюванням.',
          a: 'По-перше, зберіть незалежні докази: Threat ID, хеш SHA-256, звіт пісочниці WildFire і захоплення пакетів. Ніколи не вимикайте весь Security Profile чи групу профілів. По-друге, якщо підтверджено реальний вплив на бізнес, додайте вузько обмежений Threat Exception, що збігається ЛИШЕ з цим точним Threat ID та конкретними IP джерела/призначення, встановіть дію винятку `alert` (не `allow`) і зафіксуйте дату закінчення за заявкою. По-третє, подайте спір False Positive до Palo Alto Threat Research / WildFire і приберіть виняток, щойно оновлений пакет контенту усуне хибне спрацювання.'
        },
        {
          q: 'Чому фаєрвол із повною групою профілів Threat Prevention та WildFire Security Profile Group усе одно пропускає шкідливе ПЗ, доставлене через HTTPS?',
          a: 'Рушії Content-ID (Vulnerability Protection, Anti-Spyware, Antivirus, пересилання файлів у WildFire) потребують відкритого доступу до корисного навантаження L7. Без розшифрування SSL Forward Proxy (для вихідного HTTPS) або SSL Inbound Inspection (для серверів DMZ) PAN-OS бачить лише метадані TLS-рукостискання та не може перевіряти чи вилучати файли всередині зашифрованих потоків.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: налаштування Security Profile Group, політики Sinkhole та аудит Threat Exception',
        objectives: [
          'Створити стандартизовану Security Profile Group із DNS Security sinkholing і верхньорівневим перехоплювальним правилом Sinkhole.',
          'Відпрацювати вузько обмежений Threat Exception (`alert` + `exempt-ip`) без послаблення глобального Threat Prevention.'
        ],
        steps: [
          'Збережіть `pre-spg-lab.xml` на ізольованому лабораторному фаєрволі з активним контентом і ліцензіями (або перевірте синтаксис офлайн).',
          'Налаштуйте `AS-CORP-STRICT` із sinkhole IP `192.0.2.254` і додайте `DENY-LOG-DNS-SINKHOLE` на вершину Security Policy.',
          'Виконайте `show wildfire status` і `request license info` в операційному CLI.',
          'Зімітуйте запис Threat Exception для одного Threat ID, обмеженого одним IP сервера з дією `alert`, перевірте `commit validate` і чисто відкотіться до `pre-spg-lab.xml`.'
        ]
      }
    },
    {
      title: 'Security Profile Groups, Threat Prevention, sinkholing DNS Security i triaż WildFire',
      overview: 'Zezwalająca reguła Security Policy bez podpiętej grupy Security Profile Group działa jak przestarzały stanowy filtr Layer 4 ślepy na exploity, złośliwe ładunki i komunikację C2. Korporacyjne architektury PAN-OS standaryzują Security Profile Groups między strefami, łączą Threat Prevention z chmurowym sinkholingiem DNS Security w celu wyłapywania zainfekowanych hostów wewnętrznych za NAT/resolverami AD oraz zarządzają werdyktami WildFire w ramach ścisłego, wąsko zakresowanego procesu wyjątków dla fałszywych alarmów.',
      keyConcepts: [
        {
          term: 'Security Profile Groups (SPG)',
          detail: 'Wielokrotnego użytku pakiety podpinające Antivirus, Anti-Spyware, Vulnerability Protection, URL Filtering, File Blocking, WildFire Analysis oraz Data Filtering do reguł bezpieczeństwa w jednym odwołaniu — eliminując dryf konfiguracji między regułami.'
        },
        {
          term: 'Akcje Threat Prevention (Reset-Both vs Drop vs Alert)',
          detail: 'Profile Vulnerability Protection i Anti-Spyware mapują poziomy zagrożeń (Critical, High, Medium, Low, Informational) na akcje. `reset-both` natychmiast zrywa gniazda TCP klienta i serwera (zapobiegając zacięciom przeglądarki/aplikacji przy ponawianiu); `drop` po cichu porzuca pakiety UDP/nie-TCP; `alert` loguje wyłącznie w celu obserwacji bazowej.'
        },
        {
          term: 'DNS Security i architektura Sinkhole',
          detail: 'Ewaluowana wewnątrz profilu Anti-Spyware funkcja Palo Alto DNS Security używa wbudowanej analityki chmurowej do wykrywania DGA, tunelowania DNS i świeżo zarejestrowanych domen C2. Ustawienie akcji `sinkhole` zwraca sfałszowany adres pułapki (np. wewnętrzne nieroutowalne IP RFC 5737/1918 jak 192.0.2.254) zamiast złośliwego IP C2.'
        },
        {
          term: 'Identyfikacja zainfekowanych hostów za wewnętrznymi resolverami DNS',
          detail: 'Gdy wewnętrzne końcówki odpytują wewnętrzny serwer DNS AD/Infoblox, zapora widzi na wychodzącym UDP/53 wyłącznie IP serwera DNS. Sinkholing zmusza samego zainfekowanego klienta do nawiązania sesji TCP/443 lub HTTP na adres sinkhole — ujawniając prawdziwe IP zakażonej końcówki w logach Traffic/Threat, gdy cel przechwytuje dedykowana reguła Sinkhole Security Policy.'
        },
        {
          term: 'Werdykty WildFire i Inline ML',
          detail: 'Pliki przechodzące przez dopasowane reguły trafiają do Advanced WildFire (chmura lub urządzenie WF-500) do dynamicznego sandboxingowania i klasyfikacji Inline ML (`benign`, `grayware`, `malware`, `phishing`). Pamiętaj, że ładunki szyfrowane TLS wymagają Forward Proxy / Inbound SSL Decryption, aby WildFire i Threat Prevention widziały bajty plików.'
        },
        {
          term: 'Ścisły obieg wyjątków dla fałszywych alarmów (False Positive)',
          detail: 'Nigdy nie wyłączaj całego profilu Antivirus, Vulnerability czy Anti-Spyware z powodu zgłoszonej blokady. Zamiast tego: zweryfikuj Threat ID/SHA-256 i zrzut pakietów -> dodaj wąsko zakresowany Threat Exception (dokładny Threat ID + konkretne źródłowe/docelowe IP + akcja `alert` + data wygaśnięcia zgłoszenia) -> zgłoś spór werdyktu/sygnatury do Palo Alto -> usuń wyjątek po rozwiązaniu.'
        }
      ],
      architectureDetails: [
        'Umiejscowienie DNS Sinkhole i reguła pułapki: skonfiguruj własny nieroutowalny adres IP sinkhole (np. 192.0.2.254 lub 10.255.255.254) w Anti-Spyware DNS Security zamiast polegać wyłącznie na domyślnych zewnętrznych adresach sinkhole, jeśli wewnętrzni klienci DNS nie mają do nich bezpośredniej trasy, ALBO zapewnij przejście ruchu na sinkhole IP przez zaporę, aby reguła najwyższego priorytetu (`DENY-LOG-DNS-SINKHOLE`, destination = sinkhole IP, action = deny/drop, log-start/end = yes) przechwyciła i zapisała IP zakażonego klienta.',
        'Reguła etapowania przed egzekwowaniem: przed przełączeniem nowej grupy Security Profile Group z `alert` na `reset-both` w starszych segmentach produkcyjnych przeprowadź 7–14-dniowe obserwowanie bazowe w trybie `monitor/alert` z użyciem Policy Optimizer i Threat Logs, by potwierdzić brak fałszywych alarmów dla niestandardowych aplikacji ERP/OT.',
        'Warunek wstępny przed modyfikacją profili: zapisz zrzut XML przed zmianą (`save config to pre-spg-change.xml`), zweryfikuj aktywne licencje Threat Prevention, DNS Security oraz WildFire (`request license info`) i potwierdź zsynchronizowanie dynamicznych aktualizacji Apps & Threats + Antivirus (`request content upgrade check`).',
        'Ostrzeżenie o ryzyku operacyjnym: bezpośrednie przełączenie reguł Critical/High Vulnerability Protection lub File Blocking na `block`/`reset-both` bez wcześniejszego audytu w `alert` — albo szerokie wyłączenie `0.0.0.0/0` w Threat Exceptions — albo zerwie legalne aktualizacje oprogramowania firmowego, albo otworzy niemonitorowaną ślepą plamę w całej organizacji.',
        'Deterministyczna procedura rollbacku: (1) jeśli nowo dodany profil Threat Prevention lub File Blocking zakłóca krytyczny ruch biznesowy, NIE usuwaj całej Security Profile Group; cofnij WYŁĄCZNIE przypisanie profilu na dotkniętej regule (`set rulebase security rules <RULE> profile-setting ...`) albo ustaw wyjątek dla konkretnego potwierdzonego Threat ID na `alert` ograniczony wyłącznie do IP dotkniętego serwera; (2) wykonaj `commit` i sprawdź przywrócenie sesji (`show log threat direction equal backward`); (3) aby wykonać pełny rollback, uruchom `load config from pre-spg-change.xml` oraz `commit`.'
      ],
      cliTitles: [
        'Utwardzona Security Profile Group z DNS Sinkhole i zakresowanym Threat Exception',
        'Polecenia weryfikacji WildFire, DNS Security i logów Threat Log'
      ],
      comparisonTable: {
        title: 'Porównanie akcji Content-ID i zarządzania wyjątkami',
        headers: ['Kontrola / Akcja', 'Zachowanie w sieci', 'Logowanie i informatyka śledcza', 'Zalecane zastosowanie'],
        rows: [
          [
            'Alert',
            'Przepuszcza pakiet/sesję bez zmian',
            'Loguje zdarzenie Threat; opcjonalny jednopakietowy PCAP',
            '7–14 dni bazy nowego profilu lub zakresowany wyjątek FP'
          ],
          [
            'Reset-Both',
            'Wysyła TCP RST do klienta i serwera',
            'Loguje zdarzenie Threat; przerywa natychmiastowe zawieszenia retransmisji',
            'Zagrożenia TCP poziomu Critical/High/Medium na produkcji'
          ],
          [
            'Drop',
            'Po cichu porzuca pakiet',
            'Loguje zdarzenie Threat',
            'Zagrożenia UDP/ICMP lub niezaufane skany przychodzące'
          ],
          [
            'DNS Sinkhole',
            'Fałszuje odpowiedź DNS na Sinkhole IP',
            'Loguje zapytanie DNS + wymusza połączenie TCP hosta do reguły sinkhole',
            'Wykrywanie zainfekowanych końcówek za wewnętrznymi serwerami DNS'
          ],
          [
            'Werdykt WildFire Malware',
            'Generuje sygnaturę AV/DNS/WildFire w czasie rzeczywistym',
            'Loguje SHA-256, werdykt, drzewo procesów, wskaźniki C2',
            'Zautomatyzowane blokowanie zero-day w całej flocie zapór'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'DNS Security wyzwala zdarzenie `sinkhole`, ale SOC widzi w Threat Logs wyłącznie IP kontrolera domeny Active Directory (10.10.1.10) i nie może namierzyć zainfekowanej stacji roboczej',
          causes: [
            'Wewnętrzne końcówki wysyłają zapytania DNS do wewnętrznego serwera DNS AD, który przesyła rekurencję na zewnątrz przez zaporę — więc zapora na UDP/53 widzi tylko DC.',
            'Żadna dedykowana polityka Security Policy nie przechwytuje kolejnego połączenia TCP/HTTPS klienta do sinkhole IP (lub sinkhole IP routuje się lokalnie bez przechodzenia przez zaporę).'
          ],
          resolution: [
            'Skonfiguruj własny sinkhole IP kierowany ku zewnętrznej lub czarnej strefie (np. UNTRUST) przez zaporę i umieść `DENY-LOG-DNS-SINKHOLE` na samej górze Security Policy.',
            'Gdy DC zbuforuje i zwróci sinkhole IP zainfekowanej stacji, stacja otworzy TCP/443 na ten sinkhole IP, trafiając w `DENY-LOG-DNS-SINKHOLE` i ujawniając prawdziwe IP klienta.'
          ]
        },
        {
          symptom: 'Nowo wdrożony profil Vulnerability Protection blokuje legalne pobieranie binariów wewnętrznego systemu ERP lub ładunek API',
          causes: [
            'Niestandardowe kodowanie HTTP/API dopasowało się do ogólnej heurystyki IPS lub starszej sygnatury anomalii protokołu.',
            'Operator pominął testy bazowe w trybie `alert` lub nie zawęził Threat Exceptions.'
          ],
          resolution: [
            'Sprawdź `Monitor > Logs > Threat` (w razie potrzeby tymczasowo włącz zrzut `single-packet` dla tej reguły profilu), aby zapisać dokładny Threat ID, źródło, cel i SHA-256.',
            'Utwórz Threat Exception ściśle dla tego `Threat ID` + `exempt-ip` zweryfikowanego serwera z akcją `alert`, zgłoś False Positive przez Palo Alto Customer Support / WildFire Portal i usuń wyjątek po weryfikacji poprawionej paczki sygnatur.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób sinkholing DNS Security ujawnia zainfekowaną stację roboczą, gdy wszystkie końcówki odpytują wewnętrzny serwer DNS Windows zamiast Internetu bezpośrednio?',
          a: 'Przy wychodzącym zapytaniu DNS (UDP/53) zapora widzi tylko IP wewnętrznego serwera DNS, więc fałszuje odpowiedź, zwracając skonfigurowany sinkhole IP. Wewnętrzny serwer DNS przekazuje ten sinkhole IP z powrotem do odpytującego klienta. Gdy złośliwe oprogramowanie na kliencie próbuje następnie nawiązać połączenie C2 TCP/443 lub HTTP pod sinkhole IP, sesja ta trafia w regułę Sinkhole Security Policy najwyższego priorytetu na zaporze — logując rzeczywisty adres IP skompromitowanej końcówki.'
        },
        {
          q: 'Opisz bezpieczny, audytowalny proces postępowania, gdy właściciel aplikacji twierdzi, że blokada Vulnerability Protection lub WildFire to fałszywy alarm.',
          a: 'Po pierwsze, zbierz niezależne dowody: Threat ID, skrót SHA-256, raport z piaskownicy WildFire i zrzut pakietów. Nigdy nie wyłączaj całego Security Profile ani grupy profili. Po drugie, jeśli potwierdzono realny wpływ na biznes, dodaj wąsko zakresowany Threat Exception obejmujący WYŁĄCZNIE ten dokładny Threat ID i konkretne adresy źródłowe/docelowe, ustaw akcję wyjątku na `alert` (nie `allow`) i zapisz datę wygaśnięcia zgłoszenia. Po trzecie, prześlij zgłoszenie False Positive do Palo Alto Threat Research/WildFire i usuń wyjątek po weryfikacji zaktualizowanej bazy treści.'
        },
        {
          q: 'Dlaczego zapora z pełną grupą profili Threat Prevention i WildFire Security Profile Group wciąż przepuszcza malware dostarczane po HTTPS?',
          a: 'Silniki Content-ID (Vulnerability Protection, Anti-Spyware, Antivirus, przekazywanie plików do WildFire) wymagają jawnego wglądu w ładunek L7. Bez deszyfrowania SSL Forward Proxy (dla wychodzącego HTTPS) lub SSL Inbound Inspection (dla serwerów w DMZ) PAN-OS widzi wyłącznie metadane handshake TLS i nie potrafi inspektować ani wyodrębniać plików wewnątrz zaszyfrowanych strumieni.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: konfiguracja Security Profile Group, polityki Sinkhole i audytu Threat Exception',
        objectives: [
          'Zbudować ustandaryzowaną Security Profile Group z sinkholingiem DNS Security oraz regułą przechwytującą Sinkhole na górze tabeli.',
          'Przećwiczyć zakresowany Threat Exception (`alert` + `exempt-ip`) bez osłabiania globalnego Threat Prevention.'
        ],
        steps: [
          'Zapisz `pre-spg-lab.xml` na odizolowanej zaporze laboratoryjnej z aktywnymi treściami i licencjami (lub sprawdź składnię offline).',
          'Skonfiguruj `AS-CORP-STRICT` z adresem sinkhole `192.0.2.254` i dodaj `DENY-LOG-DNS-SINKHOLE` na początku Security Policy.',
          'Sprawdź `show wildfire status` i `request license info` w CLI operacyjnym.',
          'Zasymuluj wpis Threat Exception dla pojedynczego Threat ID ograniczonego do jednego IP serwera z akcją `alert`, zweryfikuj `commit validate` i czysto cofnij stan do `pre-spg-lab.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 10: palo-alto / pan-ipsec-ikev2-routebased
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-ipsec-ikev2-routebased',
    {
      title: 'Route-Based IPsec VPN (tunnel.x), IKEv2, особливості Proxy-ID та відмовостійкість BGP/ECMP',
      overview: 'PAN-OS працює виключно в режимі Route-Based для IPsec VPN — тобто пересилка спирається на логічний інтерфейс `tunnel.x`, прив’язаний до Virtual Router і Security Zone. Проте з’єднання PAN-OS із пірами Cisco ASA (crypto-map) або FortiGate (policy-based / мультиселекторні тунелі) вводить жорсткі нюанси Proxy-ID (Traffic Selector), пастки фрагментації MTU/MSS, підводні камені blackholing у Tunnel Monitor та вимоги симетричного повернення для BGP проти ECMP на тунелях через двох провайдерів.',
      keyConcepts: [
        {
          term: 'Архітектура логічного тунельного інтерфейсу (`tunnel.x`)',
          detail: 'Кожен тунель IPsec у PAN-OS прив’язується до логічного L3-підінтерфейсу `tunnel.x`, призначеного у виділену зону VPN Security Zone (наприклад, `VPN-S2S`) та Virtual Router. Призначення транзитної IP `/30` або `/31` (`169.254.x.x`) на `tunnel.x` дає змогу підняти піринг eBGP/OSPF і детерміністичний Tunnel Monitor.'
        },
        {
          term: 'Профілі IKEv2, PFS і NAT-T (UDP/4500)',
          detail: 'IKEv2 замінює застарілі режими IKEv1 Aggressive/Main оптимізованим 4-пакетним обміном SA, підтримкою асиметричної автентифікації та вбудованим виявленням мертвого піра (Liveness Check). Використовуйте AES-256-GCM + DH Group 19/20 + PFS; вмикайте NAT-T, якщо бодай один із пірів стоїть за шлюзом NAT/PAT.'
        },
        {
          term: 'Нюанси Proxy-ID із пірами Cisco ASA та FortiGate',
          detail: 'Піри Palo-to-Palo або Cisco VTI використовують універсальні Proxy ID `0.0.0.0/0 <-> 0.0.0.0/0`, щоб тунельний трафік визначався виключно маршрутизацією. Policy-Based піри (Cisco ASA crypto maps, застарілі FortiGate policy VPN або route-based тунелі FortiGate з явними селекторами Phase 2) відхиляють `0.0.0.0/0` помилкою `TS_UNACCEPTABLE`, якщо на PAN-OS не визначені явні Proxy ID для кожної пари локальної/віддаленої підмереж (що створює окремий Child SA на кожен Proxy ID).'
        },
        {
          term: 'Tunnel Monitor проти живучості BGP/BFD',
          detail: 'Tunnel Monitor пінгує віддалений IP тунелю крізь IPsec SA; у режимі `fail-over` PAN-OS відкликає маршрути, що посилаються на `tunnel.x` (`wait-recover` чекає мовчки). Пастка: якщо ви покладаєтеся на BGP поверх `tunnel.x`, НЕ дозволяйте агресивним таймерам Tunnel Monitor флапати інтерфейс `tunnel.x` швидше за таймери BGP hold/BFD без координації — або використовуйте BGP із BFD / Tunnel Monitor у режимі `wait-recover`, щоб BGP чисто перемикав шляхи.'
        },
        {
          term: 'Двотунельний ECMP та Symmetric Return',
          detail: 'Запуск active/active подвійних тунелів IPsec (`tunnel.11` ISP-A та `tunnel.12` ISP-B) через BGP Multipath або рівновартісні статичні маршрути вимагає ввімкнення ECMP І `Symmetric Return` на Virtual Router (`max-path 2`, `symmetric-return yes`), щоб зворотний трафік виходив через той самий інтерфейс тунелю, через який зайшов — запобігаючи асиметричним скиданням стану на сусідніх пірах.'
        }
      ],
      architectureDetails: [
        'Інженерія MTU і TCP MSS Clamping: накладні витрати IPsec ESP + IKE NAT-T зменшують ефективний MTU корисного навантаження (~1400–1420 байтів залежно від AES-GCM проти AES-CBC+SHA256). Встановіть MTU для `tunnel.x` у `1420` (або `1400`) та увімкніть підрізання TCP MSS (`set deviceconfig setting tcp asymmetric-path` / `adjust-tcp-mss` на інтерфейсі або глобальний VPN TCP MSS ~1360 байтів), щоб чорні діри Path MTU Discovery не підвішували передачі HTTPS/SMB.',
        'Чекліст сумісності з FortiGate і Cisco ASA: на FortiGate Route-Based VPN (`phase2-interface`) або встановіть селектори Phase 2 FortiGate на `0.0.0.0/0 <-> 0.0.0.0/0` (рекомендовано для BGP), АБО явно продублюйте кожен селектор Phase 2 FortiGate як Proxy ID на PAN-OS (пам’ятаючи, що кожен Proxy ID витрачає ліміт тунельних SA платформи!). На crypto maps Cisco ASA усуньте розбіжності IKEv2 `set pfs` і перевірте ідентичні маски підмереж Proxy-ID; уникайте сумарних розбіжностей `any` на ASA, де IKEv1 відхиляє звуження (narrowing).',
        'Передумова перед перемиканням або зміною VPN: збережіть `pre-vpn-change.xml`, переконайтеся, що UDP/500, UDP/4500 та IP Protocol 50 (ESP) дозволені профілем Zone Protection `UNTRUST` і вищестоящими ACL провайдера, та перевірте, що правило `No-NAT` для всіх тунельованих префіксів стоїть вище за вихідний DIPP NAT.',
        'Попередження про операційний ризик: редагування активного IKE Gateway Crypto Profile, Peer IP або списку Proxy-ID миттєво розриває Phase 1/Phase 2 SA та обриває всі живі сесії в тунелі під час повторного узгодження. Крім того, увімкнення Tunnel Monitor із адресою віддаленого хоста, який блокує ICMP (`ping`), хибно позначить здоровий тунель як DOWN і вилучить усі статичні маршрути.',
        'Детермінована процедура відкату (Rollback): (1) тримайте попередню конфігурацію IKE Gateway / IPsec Tunnel у резервному об’єкті або збереженому XML-знімку (`pre-vpn-change.xml`); (2) якщо Phase 2 або BGP не встановлюється під час перемикання, поверніть змінений об’єкт IKE/IPsec (`load config from pre-vpn-change.xml` + `commit`) або адміністративно переведіть BGP Local-Preference назад на старий тунель; (3) підтвердьте відновлення SA командами `show vpn ike-sa` та `show vpn ipsec-sa`.'
      ],
      cliTitles: [
        'Двопровайдерний Route-Based IKEv2 VPN із BGP, ECMP Symmetric Return та прикладом ASA Proxy-ID',
        'CLI перевірки IKEv2, Proxy-ID, Tunnel Monitor і BGP'
      ],
      comparisonTable: {
        title: 'Сумісність PAN-OS та режими відмовостійкості тунелів',
        headers: ['Тип віддаленого піра', 'Дизайн Phase 2 / Proxy-ID', 'Рекомендована маршрутизація та відмовостійкість', 'Типова сигнатура збою'],
        rows: [
          [
            'PAN-OS / Cisco IOS-XE VTI',
            'Стандартний 0.0.0.0/0 <-> 0.0.0.0/0',
            'eBGP / OSPF поверх tunnel.x + ECMP Symmetric Return',
            'Асиметричне скидання, якщо у VR вимкнено ECMP Symmetric Return'
          ],
          [
            'FortiGate Route-Based',
            '0.0.0.0/0 (бажано) або дзеркальні Proxy ID',
            'BGP через IP тунелю (або дзеркальні селектори Phase 2)',
            'TS_UNACCEPTABLE, коли FortiGate використовує селектори підмереж проти 0.0.0.0/0 у PAN'
          ],
          [
            'Cisco ASA Policy-Based (Crypto Map)',
            'Обов’язкові явні Proxy ID на кожну пару підмереж',
            'Статичні маршрути + Tunnel Monitor (fail-over)',
            'Працює лише перша підмережа, бо ASA відкидає неузгоджені Proxy ID'
          ],
          [
            'Cloud VPN (AWS TGW / Azure VPN GW)',
            '0.0.0.0/0 (Route-Based) + BGP через APIPA /30',
            'Подвійні тунелі + eBGP AS-Path / MED + TCP MSS 1360',
            'Зависання великих HTTPS/SMB через відсутній MTU 1420 / MSS clamping'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Phase 1 IKEv2 проходить успішно (`show vpn ike-sa` у стані Established), але Phase 2 миттєво зривається з помилкою `TS_UNACCEPTABLE` або `NO_PROPOSAL_CHOSEN` проти піра Cisco ASA чи FortiGate',
          causes: [
            'Віддалений пір очікує явних підмережних Traffic Selectors (Proxy ID), тоді як PAN-OS оголошує стандартний `0.0.0.0/0 <-> 0.0.0.0/0` (або з одного боку відрізняються маски підмереж).',
            'Не збігається DH-група PFS або профіль шифрування/автентифікації IPsec ESP між PAN-OS і піром.'
          ],
          resolution: [
            'Виконайте `show log system subtype equal vpn direction equal backward` (або перегляньте `less mp-log ikemgr.log`), щоб побачити точний відхилений Traffic Selector або proposal.',
            'Додайте відповідні явні Proxy ID у `TUN-ASA-LEGACY`, що збігаються 1:1 із crypto-map/Phase 2 піра (уникаючи невідповідності супермереж в IKEv1), і вирівняйте DH-групи PFS.'
          ]
        },
        {
          symptom: 'IPsec SA підняті й лічильники передачі зростають (`encap`), але трафік тихо губиться, коли обидва інтерфейси `tunnel.11` і `tunnel.12` несуть рівновартісні BGP/статичні маршрути',
          causes: [
            'На Virtual Router увімкнено ECMP без `symmetric-return yes`, через що пакети, які прийшли на `tunnel.11`, повертаються через `tunnel.12` (і відкидаються піром або stateful-інспекцією).',
            'Цільова IP-адреса Tunnel Monitor (`169.254.11.2`) блокує ICMP або належить іншому інтерфейсу, змушуючи PAN-OS вилучити маршрути з `tunnel.11`.'
          ],
          resolution: [
            'Переконайтеся, що закомічено `set network virtual-router VR-CORP ecmp symmetric-return yes`, і перевірте прапорці ECMP у `show routing fib`.',
            'Перевірте досяжність ICMP цілі Tunnel Monitor через тунель і переконайтеся, що `show vpn flow name <TUNNEL>` показує `Monitor: Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Route-Based IPsec-тунель у PAN-OS може пропускати трафік для Subnet A, але відкидати Subnet B при пірингу з crypto map Cisco ASA?',
          a: 'Crypto map у Cisco ASA є Policy-Based і узгоджують окремий Phase 2 Child SA для кожного запису ACL (Traffic Selector). Якщо на PAN-OS визначено лише Proxy ID A (або надсилається `0.0.0.0/0`, де ASA очікує явні селектори), ASA відхиляє Phase 2 для Subnet B із помилкою `TS_UNACCEPTABLE`. Необхідно додати явний запис Proxy ID у тунель IPsec PAN-OS для кожної пари локальної/віддаленої підмереж, визначених на ASA.'
        },
        {
          q: 'Що відбудеться, якщо увімкнути Tunnel Monitor із дією `fail-over` на інтерфейсі `tunnel.x` із BGP, а віддалений пір блокує ICMP на свій тунельний IP?',
          a: 'Оскільки Tunnel Monitor спирається на ICMP echo-зонди до налаштованої `destination-ip`, заблокований ICMP змусить Tunnel Monitor оголосити тунель DOWN після спливу порогу. PAN-OS переведе логічний стан форвардингу тунелю в down і видалить маршрути, що вказують на `tunnel.x` — створюючи чорну діру для робочого трафіку, навіть якщо шифрування ESP і BGP могли б працювати.'
        },
        {
          q: 'Поясніть, чому параметр Virtual Router ECMP `symmetric-return` є обов’язковим при балансуванні навантаження через два active/active тунелі IPsec.',
          a: 'Без `symmetric-return` PAN-OS маршрутизує зворотні пакети за своїм хешем FIB/ECMP, який може обрати `tunnel.12` для сесії, чий вхідний SYN прийшов через `tunnel.11`. Якщо віддалений пір веде stateful-облік окремо на тунель, використовує суворий uRPF або окремі регіональні шлюзи, повернення через протилежний тунель призводить до тихих скидань. `symmetric-return` прив’язує зворотні кадри наявної сесії назад до вхідного інтерфейсу тунелю.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: подвійний Route-Based IPsec, узгодження Proxy-ID і тренування відмовостійкості',
        objectives: [
          'Налаштувати два Route-Based інтерфейси IKEv2 `tunnel.x` (`tunnel.11`, `tunnel.12`) із BGP та ECMP Symmetric Return.',
          'Діагностувати зімітовану невідповідність Proxy-ID `TS_UNACCEPTABLE` та перевірити перемикання Tunnel Monitor.'
        ],
        steps: [
          'Створіть `tunnel.11` і `tunnel.12` у зоні `VPN-S2S`, прив’яжіть до `VR-CORP` і увімкніть ECMP із `symmetric-return yes`.',
          'Налаштуйте `GW-DC-ISP1` (IKEv2, AES-256-GCM, DH19) та `TUN-DC-ISP1` із монітором `MON-VPN-15S`, що пінгує `169.254.11.2`.',
          'Перевірте `show vpn ike-sa`, `show vpn ipsec-sa` та `show vpn flow name TUN-DC-ISP1` у віртуальній лабораторії з двох фаєрволів.',
          'Зімітуйте втрату ISP-A, поклавши основний шлях андерлею, перевірте перемикання на `tunnel.12` менш ніж за 15 с, а потім відновіть канал і перевірте детерміноване повернення.'
        ]
      }
    },
    {
      title: 'Route-Based IPsec VPN (tunnel.x), IKEv2, pułapki Proxy-ID i failover BGP/ECMP',
      overview: 'PAN-OS działa wyłącznie w trybie Route-Based dla tuneli IPsec VPN — co oznacza, że przekazywanie opiera się na logicznym interfejsie `tunnel.x` przypisanym do Virtual Router i Security Zone. Jednak łączenie PAN-OS z peerami Cisco ASA (crypto-map) lub FortiGate (policy-based / wieloselektorowe tunele) wprowadza rygorystyczne niuanse Proxy-ID (Traffic Selector), pułapki fragmentacji MTU/MSS, ryzyko czarnych dziur z Tunnel Monitor oraz wymogi symetrii powrotu dla BGP vs ECMP w tunelach przez dwóch operatorów.',
      keyConcepts: [
        {
          term: 'Architektura logicznego interfejsu tunelowego (`tunnel.x`)',
          detail: 'Każdy tunel IPsec w PAN-OS wiąże się z logicznym podinterfejsem L3 `tunnel.x` przypisanym do dedykowanej strefy VPN Security Zone (np. `VPN-S2S`) oraz Virtual Router. Nadanie tranzytowego IP `/30` lub `/31` (`169.254.x.x`) na `tunnel.x` umożliwia peering eBGP/OSPF oraz deterministyczny Tunnel Monitor.'
        },
        {
          term: 'Profile IKEv2, PFS i NAT-T (UDP/4500)',
          detail: 'IKEv2 zastępuje starsze tryby IKEv1 Aggressive/Main uproszczoną 4-pakietową wymianą SA, obsługą asymetrycznego uwierzytelniania i wbudowanym wykrywaniem martwego peera (Liveness Check). Stosuj AES-256-GCM + DH Group 19/20 + PFS; włącz NAT-T, jeśli którykolwiek z peerów stoi za bramą NAT/PAT.'
        },
        {
          term: 'Pułapki Proxy-ID z peerami Cisco ASA i FortiGate',
          detail: 'Peery Palo-to-Palo lub Cisco VTI używają uniwersalnych Proxy ID `0.0.0.0/0 <-> 0.0.0.0/0`, dzięki czemu ruchem w tunelu steruje wyłącznie routing. Peery Policy-Based (Cisco ASA crypto maps, starsze FortiGate policy VPN lub tunele route-based FortiGate z jawnymi selektorami Phase 2) odrzucają `0.0.0.0/0` błędem `TS_UNACCEPTABLE`, o ile w PAN-OS nie zdefiniuje się jawnych Proxy ID dla każdej pary podsieci lokalnej/zdalnej (co tworzy osobne Child SA dla każdego Proxy ID).'
        },
        {
          term: 'Tunnel Monitor vs wykrywanie żywotności BGP/BFD',
          detail: 'Tunnel Monitor pinguje zdalne IP tunelu przez IPsec SA; przy akcji `fail-over` PAN-OS wycofuje trasy wskazujące na `tunnel.x` (`wait-recover` czeka w ciszy). Pułapka: jeśli polegasz na BGP po `tunnel.x`, NIE pozwól agresywnym timerom Tunnel Monitor flappować interfejsu `tunnel.x` szybciej niż timery BGP hold/BFD bez koordynacji — albo użyj BGP z BFD / Tunnel Monitor w trybie `wait-recover`, aby BGP czysto przełączył ścieżki.'
        },
        {
          term: 'Dwutunelowy ECMP i Symmetric Return',
          detail: 'Uruchomienie aktywnych/aktywnych podwójnych tuneli IPsec (`tunnel.11` ISP-A i `tunnel.12` ISP-B) przez BGP Multipath lub równokosztowe trasy statyczne wymaga włączenia ECMP ORAZ `Symmetric Return` w Virtual Router (`max-path 2`, `symmetric-return yes`), aby ruch powrotny wychodził dokładnie tym samym interfejsem tunelowym, którym przyszedł — zapobiegając asymetrycznym zrzutom stanu po stronie peerów.'
        }
      ],
      architectureDetails: [
        'Inżynieria MTU i przycinanie TCP MSS Clamping: narzut IPsec ESP + IKE NAT-T zmniejsza efektywne MTU ładunku (~1400–1420 bajtów zależnie od AES-GCM vs AES-CBC+SHA256). Ustaw MTU interfejsu `tunnel.x` na `1420` (lub `1400`) i włącz korektę TCP MSS (`set deviceconfig setting tcp asymmetric-path` / `adjust-tcp-mss` na interfejsie lub globalne VPN TCP MSS ~1360 bajtów), aby czarne dziury Path MTU Discovery nie zawieszały transferów HTTPS/SMB.',
        'Lista kontrolna interoperacyjności FortiGate i Cisco ASA: w FortiGate Route-Based VPN (`phase2-interface`) albo ustaw selektory Phase 2 FortiGate na `0.0.0.0/0 <-> 0.0.0.0/0` (zalecane pod BGP), ALBO jawnie odzwierciedl każdy selektor Phase 2 FortiGate jako Proxy ID w PAN-OS (pamiętając, że każdy Proxy ID zużywa limit SA tuneli platformy!). W crypto mapach Cisco ASA usuń niezgodność IKEv2 `set pfs` i zweryfikuj identyczne maski podsieci Proxy-ID; unikaj niedopasowań sumaryzacyjnych `any` na ASA, gdzie IKEv1 odrzuca zawężanie (narrowing).',
        'Warunek wstępny przed przełączeniem lub modyfikacją VPN: zapisz `pre-vpn-change.xml`, potwierdź przepuszczanie UDP/500, UDP/4500 oraz IP Protocol 50 (ESP) w Zone Protection `UNTRUST` / nadrzędnych ACL ISP oraz upewnij się, że reguła `No-NAT` dla wszystkich tunelowanych prefiksów stoi powyżej wychodzącego DIPP NAT.',
        'Ostrzeżenie o ryzyku operacyjnym: edycja aktywnego IKE Gateway Crypto Profile, Peer IP lub listy Proxy-ID natychmiast zrywa Phase 1/Phase 2 SA i przerywa wszystkie bieżące sesje w tunelu podczas renegocjacji. Ponadto włączenie Tunnel Monitor na adres zdalnego hosta blokującego ICMP (`ping`) fałszywie oznaczy zdrowy tunel jako DOWN i wycofa wszystkie trasy statyczne.',
        'Deterministyczna procedura rollbacku: (1) zachowaj poprzednią konfigurację IKE Gateway / IPsec Tunnel w obiekcie zapasowym lub zapisanym zrzucie XML (`pre-vpn-change.xml`); (2) jeśli Phase 2 lub BGP nie wstanie podczas przełączania, przywróć zmodyfikowany obiekt IKE/IPsec (`load config from pre-vpn-change.xml` + `commit`) albo administracyjnie przestaw BGP Local-Preference z powrotem na stary tunel; (3) potwierdź odtworzenie SA poleceniami `show vpn ike-sa` i `show vpn ipsec-sa`.'
      ],
      cliTitles: [
        'Dwupunktowy Route-Based IKEv2 VPN przez dwóch ISP z BGP, ECMP Symmetric Return i przykładem ASA Proxy-ID',
        'CLI weryfikacji IKEv2, Proxy-ID, Tunnel Monitor i BGP'
      ],
      comparisonTable: {
        title: 'Interoperacyjność PAN-OS i tryby failover tuneli',
        headers: ['Typ zdalnego peera', 'Projekt Phase 2 / Proxy-ID', 'Zalecany routing i failover', 'Typowa sygnatura awarii'],
        rows: [
          [
            'PAN-OS / Cisco IOS-XE VTI',
            'Domyślne 0.0.0.0/0 <-> 0.0.0.0/0',
            'eBGP / OSPF po tunnel.x + ECMP Symmetric Return',
            'Asymetryczne odrzucanie przy wyłączonym ECMP Symmetric Return w VR'
          ],
          [
            'FortiGate Route-Based',
            '0.0.0.0/0 (preferowane) lub lustrzane Proxy ID',
            'BGP po IP tunelu (lub lustrzane selektory Phase 2)',
            'TS_UNACCEPTABLE gdy FortiGate używa selektorów podsieci vs PAN 0.0.0.0/0'
          ],
          [
            'Cisco ASA Policy-Based (Crypto Map)',
            'Obowiązkowe jawne Proxy ID na parę podsieci',
            'Trasy statyczne + Tunnel Monitor (fail-over)',
            'Działa tylko pierwsza podsieć, bo ASA odrzuca niedopasowane Proxy ID'
          ],
          [
            'Cloud VPN (AWS TGW / Azure VPN GW)',
            '0.0.0.0/0 (Route-Based) + BGP po APIPA /30',
            'Podwójne tunele + eBGP AS-Path / MED + TCP MSS 1360',
            'Zacięcia dużych transferów HTTPS/SMB z powodu braku MTU 1420 / MSS clamping'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Phase 1 IKEv2 kończy się sukcesem (`show vpn ike-sa` Established), ale Phase 2 natychmiast upada z `TS_UNACCEPTABLE` lub `NO_PROPOSAL_CHOSEN` wobec peera Cisco ASA lub FortiGate',
          causes: [
            'Zdalny peer oczekuje jawnych podsieciowych Traffic Selectors (Proxy ID), podczas gdy PAN-OS ogłasza domyślne `0.0.0.0/0 <-> 0.0.0.0/0` (albo różnią się maski podsieci po jednej ze stron).',
            'Grupa DH PFS lub profil szyfrowania/uwierzytelniania IPsec ESP różni się między PAN-OS a peerem.'
          ],
          resolution: [
            'Uruchom `show log system subtype equal vpn direction equal backward` (lub obejrzyj `less mp-log ikemgr.log`), aby zobaczyć dokładnie odrzucony Traffic Selector lub proposal.',
            'Dodaj pasujące jawne Proxy ID w `TUN-ASA-LEGACY` odwzorowujące 1:1 selektory crypto-map/Phase 2 peera (dbając o brak niezgodności supernetów w IKEv1) i ujednolić grupy DH PFS.'
          ]
        },
        {
          symptom: 'IPsec SA są UP i liczniki transmisji rosną (`encap`), ale ruch po cichu ginie, gdy zarówno `tunnel.11`, jak i `tunnel.12` przenoszą równokosztowe trasy BGP/statyczne',
          causes: [
            'ECMP w Virtual Router jest włączone bez `symmetric-return yes`, przez co pakiety przychodzące na `tunnel.11` wracają przez `tunnel.12` (odrzucane przez peera lub inspekcję stanową).',
            'Docelowy adres IP Tunnel Monitor (`169.254.11.2`) blokuje ICMP lub należy do niewłaściwego interfejsu, powodując usunięcie tras z `tunnel.11` przez PAN-OS.'
          ],
          resolution: [
            'Zweryfikuj zatwierdzenie `set network virtual-router VR-CORP ecmp symmetric-return yes` i sprawdź flagi ECMP w `show routing fib`.',
            'Sprawdź osiągalność ICMP celu Tunnel Monitor przez tunel i potwierdź, że `show vpn flow name <TUNNEL>` wyświetla `Monitor: Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego tunel Route-Based IPsec w PAN-OS może przepuszczać ruch dla Subnet A, ale odrzucać Subnet B przy zestawianiu z crypto map Cisco ASA?',
          a: 'Crypto mapy Cisco ASA są oparte na politykach (Policy-Based) i negocjują osobne Phase 2 Child SA dla każdego wpisu ACL (Traffic Selector). Jeśli PAN-OS definiuje tylko Proxy ID A (albo wysyła `0.0.0.0/0`, gdy ASA oczekuje jawnych selektorów), ASA odmawia Phase 2 dla Subnet B kodem `TS_UNACCEPTABLE`. Trzeba dodać jawny wpis Proxy ID w tunelu IPsec PAN-OS dla każdej pary podsieci lokalnej/zdalnej zdefiniowanej na ASA.'
        },
        {
          q: 'Co się stanie, jeśli włączysz Tunnel Monitor z akcją `fail-over` na interfejsie `tunnel.x` z BGP, a zdalny peer blokuje ICMP na swój adres tunelowy?',
          a: 'Ponieważ Tunnel Monitor polega na sondach ICMP echo do skonfigurowanego `destination-ip`, zablokowany ICMP sprawi, że Tunnel Monitor po przekroczeniu progu uzna tunel za DOWN. PAN-OS zgasi wówczas logiczny stan przekazywania tunelu i usunie trasy kierujące na `tunnel.x` — tworząc czarną dziurę dla poprawnego ruchu, mimo że szyfrowanie ESP i BGP mogłyby dalej działać.'
        },
        {
          q: 'Wyjaśnij, dlaczego opcja Virtual Router ECMP `symmetric-return` jest obowiązkowa przy równoważeniu ruchu przez dwa aktywne tunele IPsec.',
          a: 'Bez `symmetric-return` PAN-OS trasuje pakiety powrotne zgodnie ze swoim haszem FIB/ECMP, który może wybrać `tunnel.12` dla sesji, której przychodzący SYN dotarł przez `tunnel.11`. Jeśli zdalny peer śledzi stan osobno na tunel, wymusza ścisły uRPF albo ma osobne bramy regionalne, powrót drugim tunelem powoduje ciche odrzucenie. `symmetric-return` przypina ramki powrotne istniejącej sesji z powrotem do wejściowego interfejsu tunelowego.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: dwutunelowy Route-Based IPsec, dopasowanie Proxy-ID i ćwiczenie failoveru',
        objectives: [
          'Skonfigurować dwa interfejsy Route-Based IKEv2 `tunnel.x` (`tunnel.11`, `tunnel.12`) z BGP oraz ECMP Symmetric Return.',
          'Zdiagnozować zasymulowaną niezgodność Proxy-ID `TS_UNACCEPTABLE` i zweryfikować przełączenie Tunnel Monitor.'
        ],
        steps: [
          'Utwórz `tunnel.11` i `tunnel.12` w strefie `VPN-S2S`, przypisz do `VR-CORP` i włącz ECMP z `symmetric-return yes`.',
          'Skonfiguruj `GW-DC-ISP1` (IKEv2, AES-256-GCM, DH19) oraz `TUN-DC-ISP1` z `MON-VPN-15S` monitorującym `169.254.11.2`.',
          'Zweryfikuj `show vpn ike-sa`, `show vpn ipsec-sa` oraz `show vpn flow name TUN-DC-ISP1` w dwuzaporowym laboratorium wirtualnym.',
          'Zasymuluj awarię ISP-A wyłączając główną ścieżkę underlay i potwierdź przełączenie poniżej 15 s na `tunnel.12`, a następnie przywróć łącze i zweryfikuj deterministyczny powrót.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 11: palo-alto / pan-enterprise-firewall-migration
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-enterprise-firewall-migration',
    {
      title: 'Підсумковий проєкт міграції корпоративного фаєрволу: багатохвильовий перехід із FortiGate / ASA на PAN-OS (після EOL Expedition)',
      overview: 'Міграція корпоративного периметра з кількома VRF/VDOM із Cisco ASA або FortiGate на NGFW Palo Alto Networks у 2026–2027 роках вимагає суворої архітектурної дисципліни — особливо тому, що Palo Alto Expedition (1.x/2.x) досяг End of Life (EOL) у січні 2025 року. Цей підсумковий модуль охоплює повне виконання від Wave 0 виявлення й обрізання мертвих правил за лічильниками хітів, інвентаризації крос-вендорних трансляцій NAT і дедублікації об’єктів через конвеєри API/XML до поетапного перемикання за портами, постопераційного посилення App-ID через Policy Optimizer та детермінованого 15-хвилинного відкату.',
      keyConcepts: [
        {
          term: 'Інструменти міграції після EOL Expedition (січень 2025)',
          detail: 'Palo Alto Expedition 1.x/2.x досяг End of Life у січні 2025 року і більше не підтримується TAC. Сучасні міграції розбирають конфігурації FortiGate/ASA за допомогою перевірених конвеєрів Python/XML/PAN-OS REST API (або утиліт міграції Palo Alto Professional Services / Strata Cloud Manager) у поєднанні з нативним Policy Optimizer у PAN-OS/Panorama.'
        },
        {
          term: 'Wave 0: виявлення та очищення мертвих правил',
          detail: 'Ніколи не переносьте 100% старого технічного боргу. Зберіть 90-денну статистику лічильників спрацювань (hit-counts), невикористовувані об’єкти та активні таблиці маршрутизації (OSPF/BGP/static/VRF/VDOM). Архівація правил із нульовим лічильником за погодженням із бізнесом зазвичай скорочує базу правил перед трансляцією на 30–50%.'
        },
        {
          term: 'Міжвендорна інвентаризація NAT (ASA і FortiGate -> PAN-OS)',
          detail: 'Cisco ASA розділяє Auto/Object NAT і Manual Twice-NAT (Before/After Auto); FortiGate розділяє Policy-Embedded NAT і таблиці Central SNAT/VIP. Кожен старий запис NAT має бути нормалізований у єдину послідовність PAN-OS зверху вниз до першого збігу (No-NAT -> U-Turn -> Specific DNAT -> Specific SNAT -> Catch-all DIPP) ще до роботи над правилами Security.'
        },
        {
          term: 'Дедублікація об’єктів та гігієна затінених правил',
          detail: 'Автоматизований парсинг виявляє дублікати об’єктів IP/підмереж (`HOST_10.1.1.5` проти `SVR_APP01`), неузгоджені сервісні об’єкти (`TCP_8443` проти `svc-8443`) і затінені правила (shadowed rules). Дедублікуйте їх за канонічним стандартом іменування NetBox/IPAM і виконайте `commit validate` у проміжній Device Group Panorama перед перемиканням.'
        },
        {
          term: 'Нативний перехід на App-ID через Policy Optimizer',
          detail: 'Початкове перемикання виконуйте на чистих зонних правилах за портами/сервісами (`application: any`, `service: <port>`) із прикріпленими Security Profile Groups. Протягом 1–4 тижнів після міграції використовуйте Policy Optimizer у PAN-OS/Panorama (`Apps Seen`), щоб безпечно перевести перевірені правила на суворий App-ID (`application-default`) без сліпих збоїв під час cutover.'
        },
        {
          term: 'Детерміноване вікно перемикання та 15-хвилинний гейт відкату',
          detail: 'Розгорніть нову HA-пару PAN-OS паралельно з вимкненими (`shutdown`) виділеними port-channel комутатора/ядра (або пасивними VLAN). Перемикання переводить L2/L3 порти комутаторів + очищає ARP/BGP; якщо перевірки приймання не пройшли до T+15 хв, знову увімкніть старі порти, вимкніть порти PAN-OS і очистьте таблиці ARP/MAC ядра.'
        }
      ],
      architectureDetails: [
        'Багатохвильова дорожня карта корпоративної міграції: Wave 0 (Read-Only виявлення, 90-денні hit-counts, інвентар NAT і BGP/OSPF, узгодження Master Key) -> Wave 1 (нормалізація Python/XML, дедублікація об’єктів, підготовка Template Stack і Device Group у Panorama, стендовий `commit validate`) -> Wave 2 (пілотне перемикання непродуктивної/лабораторної філії + синтетична валідація) -> Wave 3 (перемикання ядра/ЦОД у вікно обслуговування з 15-хвилинним гейтом відкату) -> Wave 4 (14–30-денна конверсія App-ID через Policy Optimizer та виведення старого обладнання).',
        'Семантичні пастки ASA і FortiGate: (1) Cisco ASA дозволяє зворотний трафік і правила одного рівня безпеки інакше, ніж суворі межі зон PAN-OS (`interzone-default` deny); (2) зони FortiGate допускають кілька інтерфейсів із опційним внутрішньозонним блокуванням, тоді як PAN-OS дозволяє `intrazone-default`, якщо його явно не перевизначити на `deny`; (3) Object NAT на ASA оцінює конкретні підмережі перед Auto-NAT, що потребує явного впорядкування при перенесенні в таблицю NAT PAN-OS зверху вниз.',
        'Передумови для продуктивного перемикання Wave 3: (a) бази Apps & Threats, Antivirus і WildFire на новій HA-парі PAN-OS збігаються або новіші за базову лінію Panorama; (b) перевірено паритет Master Key (`request system master-key-set`) при імпорті зашифрованих секретів; (c) старий фаєрвол залишається увімкненим, синхронізованим і підключеним кабелями, а його порти на комутаторі лише адміністративно переведені в `shutdown` (не від’єднані фізично); (d) перевірено позасмуговий консольний доступ / керування для обох пар — старої і нової.',
        'Попередження про операційний ризик: спроба в одне й те саме вікно перемикання перенести старі правила ASA/FortiGate І перевести всі правила на суворий App-ID (`application-default`) І оновити мажорний реліз PAN-OS створює накладену неоднозначність збоїв — роблячи пошук першопричини неможливим у межах 15-хвилинного SLA на відкат.',
        'Детермінований 15-хвилинний Runbook відкату: на T+15 хв, якщо будь-яка перевірка P1 (BGP Established, IPsec SA, критичні TCP/HTTPS зонди додатків, досяжність DNS/LDAP) не пройдена і не може бути миттєво виправлена: (1) заморозьте зміни на PAN-OS; (2) на суміжних комутаторах ядра/розподілу виконайте `shutdown` на port-channel у бік HA-пари PAN-OS; (3) виконайте `no shutdown` на port-channel у бік старої пари ASA/FortiGate; (4) очистіть ARP ядра (`clear ip arp`) та таблиці MAC на транзитних VLAN і підтвердіть відновлення BGP/статичного трафіку на старому фаєрволі протягом 3–5 хвилин; (5) проведіть розбір офлайн за збереженими журналами Traffic/System PAN-OS.'
      ],
      cliTitles: [
        'Валідація підготовки Wave 1 і 2: паритет контенту, порядок правил і гейт Commit',
        'Приймання перемикання Wave 3 та перевірка Policy Optimizer у Wave 4'
      ],
      comparisonTable: {
        title: 'Матриця відповідності міграції з FortiGate і Cisco ASA на PAN-OS',
        headers: ['Спадкова конструкція', 'Поведінка Cisco ASA / FortiGate', 'Еквівалент і нюанс у PAN-OS', 'Дія при міграції'],
        rows: [
          [
            'Групування інтерфейсів / зон',
            'ASA Security Levels; FortiGate VDOM/Zone',
            'PAN-OS Security Zones (явна заборона interzone)',
            'Відобразити кожен інтерфейс VRF/VDOM у явну Zone + VR'
          ],
          [
            'Пріоритет NAT',
            'ASA Manual/Auto/After-Auto; FortiGate Policy/Central NAT',
            'Єдина таблиця NAT зверху вниз до першого збігу',
            'Нормалізувати порядок: No-NAT -> U-Turn -> DNAT -> SNAT'
          ],
          [
            'Зіставлення політик',
            'ACL за портами/протоколами або сервісні об’єкти FortiGate',
            'Спочатку за портами -> Policy Optimizer App-ID',
            'Залишити портові правила при cutover; оптимізувати через Apps Seen після'
          ],
          [
            'Автоматизація міграції',
            'Застарілий Expedition 1.x/2.x (EOL січень 2025)',
            'Парсер Python/API/XML + Panorama / SCM / Policy Optimizer',
            'Відмовитися від Expedition; дедублікувати об’єкти через API до commit'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Мігровані портові правила Security Policy проходять тести зв’язності, але окремі старі клієнт-серверні програми відмовляють після переведення правил на `application-default` через Policy Optimizer',
          causes: [
            'Застосунок використовує нестандартний порт TCP/UDP (наприклад, `web-browsing` на TCP/8080 або власну ERP на TCP/8443), який `application-default` відхиляє.',
            'Вікно спостереження Policy Optimizer (наприклад, 3 дні) пропустило щомісячні або пакетні піддодатки (`ms-rpc`, `ftp`, `snmp`).'
          ],
          resolution: [
            'Перегляньте Traffic Logs із фільтром `action eq deny` і `rule eq <OPTIMIZED_RULE>`, щоб визначити точний заблокований App-ID або порт.',
            'Клонуйте або поверніть сервіс конкретного правила назад на явний `TCP/8080` чи додайте відсутній зафіксований App-ID замість відкату всієї хвилі фаєрволу.'
          ]
        },
        {
          symptom: 'Під час перемикання Wave 3 сусіди BGP у ядрі переходять у `Established` на новому фаєрволі PAN-OS, але зовнішні NAT VIP і міжсайтові VPN не працюють до ручного втручання',
          causes: [
            'Вищестоящий ISP або комутатори ядра закешували MAC-адресу старої ASA/FortiGate в таблицях ARP для VIP та транзитних IP.',
            'Розбіжність Master Key під час імпорту XML пошкодила PSK тунелів IPsec або секрети RADIUS.'
          ],
          resolution: [
            'Перевірте ARP на вищестоящих маршрутизаторах ядра/ISP або надішліть gratuitous ARP (`test arp gratuitous ...`); якщо BGP/VPN не запрацювали до T+15 хв, негайно виконайте детермінований відкат портів комутатора на старий фаєрвол.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Palo Alto Expedition досяг End of Life у січні 2025 року. Як сьогодні спроєктувати корпоративну міграцію з FortiGate або ASA на PAN-OS без Expedition?',
          a: 'Замініть Expedition детермінованим багатоетапним конвеєром: (1) експортуйте стару конфігурацію та 90-денну статистику лічильників хітів; (2) застосуйте структуровані скрипти нормалізації Python/XML/REST API (або інструменти міграції Palo Alto PS / Strata Cloud Manager) для видалення правил із нульовими хітами, дедублікації адресних і сервісних об’єктів і трансляції ASA Twice-NAT/Object-NAT або FortiGate Central/Policy NAT у порядок PAN-OS зверху вниз; (3) перевірте кандидатний XML у проміжній Device Group Panorama через `commit validate`; і (4) використайте нативний PAN-OS/Panorama Policy Optimizer після перемикання для безпечного переходу від портових правил до App-ID.'
        },
        {
          q: 'Чому правила ASA Twice-NAT і Object-NAT потрібно ретельно перевпорядковувати під час перетворення на політику NAT PAN-OS?',
          a: 'Cisco ASA оцінює NAT у трьох окремих впорядкованих секціях (Section 1 Manual/Twice-NAT, Section 2 Auto/Object NAT, відсортована за специфічністю підмережі, та Section 3 Manual After-Auto), тоді як PAN-OS використовує єдину таблицю NAT зверху вниз до першого збігу. Сліпе додавання конвертованих правил ставить широкий вихідний SNAT вище конкретних записів No-NAT або U-Turn/DNAT, що ламає VPN та публікацію DMZ.'
        },
        {
          q: 'Що робить відкат перемикання фаєрволу «детермінованим протягом 15 хвилин» замість імпровізованого відновлення?',
          a: 'Утримання старої HA-пари фаєрволу ввімкненою, із замороженою конфігурацією та фізично підключеною до заздалегідь протестованих port-channel комутатора, які під час перемикання просто переведені в `shutdown`. Відкат не потребує жодного повторного імпорту конфігурації чи перепідключення кабелів: переведіть port-channel нового PAN-OS у `shutdown`, виконайте `no shutdown` на port-channel старого фаєрволу, очистіть транзитні кеші ARP/MAC і підтвердіть відновлення BGP та VIP.'
        }
      ],
      labExercise: {
        title: 'Підсумкова лабораторна робота: багатохвильова нормалізація NAT, Policy Optimizer і репетиція відкату',
        objectives: [
          'Інвентаризувати й нормалізувати зразкові правила NAT і безпеки ASA/FortiGate у порядок PAN-OS зверху вниз із нульовим дублюванням об’єктів.',
          'Провалідувати підготовлений XML через `commit validate`, перевірити робочий процес Policy Optimizer і відпрацювати чекліст 15-хвилинного відкату.'
        ],
        steps: [
          'Візьміть синтетичний інвентар із 10 старих правил ASA/FortiGate (включно з 2 правилами з нульовими хітами, 1 дубльованим host-об’єктом, 1 винятком IPsec No-NAT, 1 DMZ VIP та 1 вихідним DIPP SNAT).',
          'Видаліть 2 правила з нульовими хітами, дедублікуйте host-об’єкт і впорядкуйте правила NAT PAN-OS зверху вниз (`No-NAT` -> `DNAT` -> `SNAT`).',
          'Завантажте PAN-OS XML на лабораторний VM-Series або у проміжну групу Panorama, запустіть `commit validate` та перевірте `test nat-policy-match` + `test security-policy-match`.',
          'Задокументуйте точні команди `shutdown`/`no shutdown` на портах комутатора та точки прийняття рішення Go/No-Go на T+5/T+10/T+15.'
        ]
      }
    },
    {
      title: 'Projekt podsumowujący migracji korporacyjnej zapory: wielofalowe przejście z FortiGate / ASA na PAN-OS (po EOL Expedition)',
      overview: 'Migracja korporacyjnego brzegu multi-VRF/multi-VDOM z Cisco ASA lub FortiGate na NGFW Palo Alto Networks w latach 2026–2027 wymaga żelaznej dyscypliny architektonicznej — zwłaszcza że Palo Alto Expedition (1.x/2.x) osiągnęło End of Life (EOL) w styczniu 2025 roku. Ten moduł podsumowujący obejmuje całościową realizację od odkrywania Wave 0 i przycinania martwych reguł według liczników trafień, przez inwentaryzację tłumaczeń NAT między dostawcami i deduplikację obiektów w potokach API/XML, po etapowe przełączenie oparte na portach, powdrożeniowe utwardzanie App-ID w Policy Optimizer oraz deterministyczny 15-minutowy rollback.',
      keyConcepts: [
        {
          term: 'Narzędzia migracyjne po EOL Expedition (styczeń 2025)',
          detail: 'Palo Alto Expedition 1.x/2.x osiągnęło End of Life w styczniu 2025 r. i nie jest już wspierane przez TAC. Nowoczesne migracje parsują konfiguracje FortiGate/ASA za pomocą zwalidowanych potoków Python/XML/PAN-OS REST API (lub narzędzi Palo Alto Professional Services / Strata Cloud Manager) w parze z natywnym Policy Optimizer w PAN-OS/Panorama.'
        },
        {
          term: 'Wave 0: odkrywanie i usuwanie martwych reguł',
          detail: 'Nigdy nie migruj 100% starego długu technologicznego. Zbierz 90-dniowe liczniki trafień (hit-counts), nieużywane obiekty i aktywne tablice routingu (OSPF/BGP/static/VRF/VDOM). Archiwizacja reguł z zerowym licznikiem trafień za zgodą biznesu typowo odchudza migrowaną bazę reguł o 30–50% jeszcze przed translacją obiektów.'
        },
        {
          term: 'Międzywendorowa inwentaryzacja NAT (ASA i FortiGate -> PAN-OS)',
          detail: 'Cisco ASA rozdziela Auto/Object NAT od Manual Twice-NAT (Before/After Auto); FortiGate rozdziela Policy-Embedded NAT od tablic Central SNAT/VIP. Każdy starszy wpis NAT musi zostać znormalizowany do reguł NAT PAN-OS ewaluowanych z góry na dół do pierwszego dopasowania (No-NAT -> U-Turn -> Specific DNAT -> Specific SNAT -> Catch-all DIPP) zanim dotknie się reguł Security.'
        },
        {
          term: 'Deduplikacja obiektów i higiena reguł przesłoniętych',
          detail: 'Zautomatyzowane parsowanie wykrywa duplikaty obiektów IP/podsieci (`HOST_10.1.1.5` vs `SVR_APP01`), niespójne obiekty usług (`TCP_8443` vs `svc-8443`) oraz reguły przesłonięte (shadowed). Zdeduplikuj je wobec kanonicznego standardu nazewnictwa NetBox/IPAM i uruchom `commit validate` w testowej Device Group w Panorama przed przełączeniem.'
        },
        {
          term: 'Natywne przejście na App-ID przez Policy Optimizer',
          detail: 'Przełącz produkcję początkowo z czystymi regułami strefowymi opartymi na portach/usługach (`application: any`, `service: <port>`) oraz przypisanymi Security Profile Groups. W tygodniach 1–4 po przełączeniu wykorzystaj Policy Optimizer w PAN-OS/Panorama (`Apps Seen`), aby bezpiecznie przekonwertować zweryfikowane reguły na ścisły App-ID (`application-default`) bez ślepych awarii podczas cutoveru.'
        },
        {
          term: 'Deterministyczne przełączenie i 15-minutowa bramka rollbacku',
          detail: 'Przygotuj nową parę HA PAN-OS równolegle z wyłączonymi (`shutdown`) dedykowanymi port-channelami przełączników/rdzenia (lub pasywnymi VLAN-ami). Cutover przełącza porty L2/L3 na przełącznikach + czyści ARP/BGP; jeśli sondy akceptacyjne zawiodą do T+15 min, włącz z powrotem stare porty, wyłącz porty PAN-OS i wyczyść tablice ARP/MAC rdzenia.'
        }
      ],
      architectureDetails: [
        'Wielofalowa mapa drogowa migracji korporacyjnej: Wave 0 (odkrywanie Read-Only, 90-dniowe hit-counts, inwentarz NAT i BGP/OSPF, uzgodnienie Master Key) -> Wave 1 (normalizacja Python/XML, deduplikacja obiektów, przygotowanie Template Stack i Device Group w Panorama, laboratoryjny `commit validate`) -> Wave 2 (pilotażowe przełączenie oddziału nieprodukcyjnego/lab + walidacja syntetyczna) -> Wave 3 (okno serwisowe przełączenia rdzenia/DC z 15-minutową bramką rollbacku) -> Wave 4 (14–30-dniowa konwersja App-ID w Policy Optimizer i wycofanie starego sprzętu).',
        'Pułapki semantyczne ASA i FortiGate: (1) Cisco ASA inaczej traktuje ruch powrotny i reguły tego samego poziomu bezpieczeństwa niż ścisłe granice stref PAN-OS (`interzone-default` deny); (2) strefy FortiGate pozwalają na wiele interfejsów z opcjonalną blokadą wewnątrzstrefową, podczas gdy PAN-OS przepuszcza `intrazone-default`, chyba że jawnie zmieni się go na `deny`; (3) Object NAT na ASA ewaluuje szczegółowe podsieci przed Auto-NAT, co wymaga jawnego uporządkowania przy przenoszeniu do tabeli NAT PAN-OS od góry do dołu.',
        'Warunki wstępne przed produkcyjnym cutoverem Wave 3: (a) treści Apps & Threats, Antivirus i WildFire na nowej parze HA PAN-OS są równe lub nowsze od bazy Panorama; (b) zweryfikowano zgodność Master Key (`request system master-key-set`) przy imporcie zaszyfrowanych sekretów; (c) stara zapora pozostaje zasilona, zsynchronizowana i okablowana z portami po stronie przełącznika jedynie administracyjnie wyłączonymi przez `shutdown` (nie odpiętymi fizycznie); (d) zweryfikowano dostęp out-of-band console/management dla obu par — starej i nowej.',
        'Ostrzeżenie o ryzyku operacyjnym: próba migracji starych reguł ASA/FortiGate ORAZ konwersji wszystkich reguł do ścisłego App-ID (`application-default`) ORAZ aktualizacji dużego wydania PAN-OS w tym samym oknie cutoveru tworzy złożoną niejednoznaczność awarii — uniemożliwiając wskazanie przyczyny źródłowej w ramach 15-minutowego SLA rollbacku.',
        'Deterministyczny 15-minutowy runbook rollbacku: w punkcie T+15 min, jeśli jakakolwiek kontrola akceptacyjna P1 (BGP Established, IPsec SA, krytyczne sondy TCP/HTTPS aplikacji, osiągalność DNS/LDAP) zawiedzie i nie da się jej naprawić od ręki: (1) zamroź zmiany na PAN-OS; (2) na przyległych przełącznikach rdzenia/dystrybucji wykonaj `shutdown` na port-channelach w stronę pary HA PAN-OS; (3) wykonaj `no shutdown` na port-channelach w stronę starej pary ASA/FortiGate; (4) wyczyść ARP rdzenia (`clear ip arp`) i tablice MAC na VLAN-ach tranzytowych oraz potwierdź powrót BGP/ruchu statycznego na starej zaporze w ciągu 3–5 minut; (5) przeprowadź analizę offline na zachowanych logach Traffic/System PAN-OS.'
      ],
      cliTitles: [
        'Walidacja przygotowania Wave 1 i 2: zgodność treści, kolejność reguł i bramka Commit',
        'Akceptacja cutoveru Wave 3 i weryfikacja Policy Optimizer w Wave 4'
      ],
      comparisonTable: {
        title: 'Macierz mapowania migracji z FortiGate i Cisco ASA do PAN-OS',
        headers: ['Konstrukcja źródłowa', 'Zachowanie Cisco ASA / FortiGate', 'Odpowiednik i niuans w PAN-OS', 'Akcja migracyjna'],
        rows: [
          [
            'Grupowanie interfejsów / stref',
            'ASA Security Levels; FortiGate VDOM/Zone',
            'PAN-OS Security Zones (jawna blokada interzone)',
            'Zmapować każdy interfejs VRF/VDOM na jawną Zone + VR'
          ],
          [
            'Kolejność NAT',
            'ASA Manual/Auto/After-Auto; FortiGate Policy/Central NAT',
            'Jedna tabela NAT od góry do dołu do pierwszego trafienia',
            'Znormalizować kolejność: No-NAT -> U-Turn -> DNAT -> SNAT'
          ],
          [
            'Dopasowanie polityk',
            'ACL port/protokół lub obiekty usług FortiGate',
            'Początkowo po portach -> Policy Optimizer App-ID',
            'Zachować port-based podczas cutoveru; zoptymalizować przez Apps Seen po przełączeniu'
          ],
          [
            'Automatyzacja migracji',
            'Wycofane Expedition 1.x/2.x (EOL styczeń 2025)',
            'Parser Python/API/XML + Panorama / SCM / Policy Optimizer',
            'Wycofać Expedition; zdeduplikować obiekty przez API przed commitem'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zmigrowane reguły portowe Security Policy przechodzą testy łączności, lecz wybrane starsze aplikacje klient-serwer przestają działać po konwersji reguł do `application-default` w Policy Optimizer',
          causes: [
            'Aplikacja używa niestandardowego portu TCP/UDP (np. `web-browsing` na TCP/8080 lub niestandardowe ERP na TCP/8443), który `application-default` odrzuca.',
            'Okno obserwacji Policy Optimizer (np. 3 dni) pominęło comiesięczne lub wsadowe podaplikacje (`ms-rpc`, `ftp`, `snmp`).'
          ],
          resolution: [
            'Przejrzyj Traffic Logs przefiltrowane przez `action eq deny` oraz `rule eq <OPTIMIZED_RULE>`, aby wskazać dokładny zablokowany App-ID lub port.',
            'Sklonuj lub przywróć usługę tej konkretnej reguły na jawny `TCP/8080` albo dopisz brakujący zaobserwowany App-ID zamiast wycofywać całą falę zapory.'
          ]
        },
        {
          symptom: 'Podczas cutoveru Wave 3 sąsiedzi BGP w rdzeniu osiągają stan `Established` na nowej zaporze PAN-OS, jednak zewnętrzne NAT VIP i tunele site-to-site VPN zawodzą do czasu ręcznej interwencji',
          causes: [
            'Nadrzędny ISP lub przełączniki rdzenia buforowały adres MAC starej ASA/FortiGate w tablicach ARP dla VIP i adresów tranzytowych.',
            'Niezgodność Master Key podczas importu XML uszkodziła klucze PSK tuneli IPsec lub sekrety RADIUS.'
          ],
          resolution: [
            'Zweryfikuj ARP na nadrzędnych routerach rdzenia/ISP lub wyślij gratuitous ARP (`test arp gratuitous ...`); jeśli BGP/VPN nadal nie działają w T+15 min, natychmiast wykonaj deterministyczny rollback portów przełącznika na starą zaporę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Palo Alto Expedition osiągnęło End of Life w styczniu 2025 r. Jak dziś projektujesz korporacyjną migrację z FortiGate lub ASA na PAN-OS bez Expedition?',
          a: 'Zastąp Expedition deterministycznym wieloetapowym potokiem: (1) wyeksportuj starą konfigurację oraz 90-dniowe liczniki trafień; (2) użyj ustrukturyzowanych skryptów normalizujących Python/XML/REST API (lub narzędzi migracyjnych Palo Alto PS / Strata Cloud Manager), aby usunąć reguły z zerową liczbą trafień, zdeduplikować obiekty adresowe/usługowe oraz przetłumaczyć ASA Twice-NAT/Object-NAT lub FortiGate Central/Policy NAT na kolejność PAN-OS od góry do dołu; (3) zwaliduj wynikowy XML w testowej Device Group w Panorama przez `commit validate`; oraz (4) użyj natywnego PAN-OS/Panorama Policy Optimizer po przełączeniu, by bezpiecznie przejść z reguł portowych na App-ID.'
        },
        {
          q: 'Dlaczego reguły ASA Twice-NAT i Object-NAT muszą zostać starannie przeorganizowane podczas konwersji do polityki NAT w PAN-OS?',
          a: 'Cisco ASA ocenia NAT w trzech odrębnych uporządkowanych sekcjach (Section 1 Manual/Twice-NAT, Section 2 Auto/Object NAT sortowane według szczegółowości podsieci, Section 3 Manual After-Auto), podczas gdy PAN-OS używa jednej tabeli NAT od góry do dołu do pierwszego trafienia. Ślepe dopisanie przekonwertowanych reguł umieszcza szeroki wychodzący SNAT ponad szczegółowymi wpisami No-NAT lub U-Turn/DNAT, psując VPN-y i publikację DMZ.'
        },
        {
          q: 'Co sprawia, że wycofanie przełączenia zapory jest „deterministyczne w ciągu 15 minut” zamiast improwizowanego ratowania?',
          a: 'Utrzymanie starej pary HA zapory włączonej, z zamrożoną konfiguracją i fizycznie okablowanej do wcześniej przetestowanych port-channeli przełącznika, które podczas cutoveru są jedynie przełączone w `shutdown`. Rollback nie wymaga żadnego ponownego importu konfiguracji ani przepinania kabli: wyłącz port-channele nowego PAN-OS (`shutdown`), wykonaj `no shutdown` na port-channelach starej zapory, wyczyść bufor ARP/MAC na VLAN-ach tranzytowych i potwierdź powrót BGP oraz VIP.'
        }
      ],
      labExercise: {
        title: 'Laboratorium podsumowujące: wielofalowa normalizacja NAT, Policy Optimizer i próba generalna rollbacku',
        objectives: [
          'Zinwentaryzować i znormalizować przykładowe reguły NAT oraz bezpieczeństwa ASA/FortiGate w kolejność PAN-OS od góry do dołu bez duplikacji obiektów.',
          'Zwalidować przygotowany XML przez `commit validate`, prześledzić obieg Policy Optimizer i przećwiczyć listę kontrolną 15-minutowego rollbacku.'
        ],
        steps: [
          'Weź syntetyczny inwentarz 10 starych reguł ASA/FortiGate (w tym 2 reguły z zerowym licznikiem trafień, 1 zduplikowany obiekt hosta, 1 wyłączenie IPsec No-NAT, 1 DMZ VIP oraz 1 wychodzący DIPP SNAT).',
          'Usuń 2 nieużywane reguły, zdeduplikuj obiekt hosta i ułóż reguły NAT PAN-OS z góry na dół (`No-NAT` -> `DNAT` -> `SNAT`).',
          'Umieść wynikowy XML PAN-OS na laboratoryjnym VM-Series lub w grupie testowej Panorama, uruchom `commit validate` i przetestuj `test nat-policy-match` + `test security-policy-match`.',
          'Udokumentuj dokładne polecenia `shutdown`/`no shutdown` portów przełącznika oraz bramki decyzyjne Go/No-Go w T+5/T+10/T+15.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 12: cloud / cloud-aws-tgw-gwlb-inspection
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-tgw-gwlb-inspection',
    {
      title: 'AWS Inspection VPC: TGW Appliance Mode, GWLB (Geneve UDP/6081) і PrivateLink',
      overview: 'Масштабування stateful-фаєрволів сторонніх вендорів (Palo Alto VM-Series, FortiGate-VM) усередині AWS без асиметрії маршрутизації чи вузьких місць однієї AZ вимагає поєднання Transit Gateway (TGW) Appliance Mode з AWS Gateway Load Balancer (GWLB). GWLB інкапсулює трафік у Geneve (UDP/6081) до пулів фаєрволів із автомасштабуванням через VPC Endpoints, зберігаючи початкові IP-адреси клієнтів, тоді як AWS PrivateLink чисто відокремлює публікацію SaaS/API у напрямку East-West від L3-інспекції транзиту.',
      keyConcepts: [
        {
          term: 'TGW Appliance Mode (симетрія потоків між AZ)',
          detail: 'За замовчуванням Transit Gateway утримує трафік усередині вихідної Availability Zone аж до досягнення цільового підключення — через що багатозонні потоки на виході потрапляють на Firewall-AZ1, а на поверненні на Firewall-AZ2. Увімкнення `ApplianceModeSupport=enable` на TGW-підключенні Inspection VPC стабільно хешує обидва напрямки потоку до тієї самої AZ.'
        },
        {
          term: 'Gateway Load Balancer (GWLB) і Geneve (UDP/6081)',
          detail: 'GWLB діє як прозорий вбудований Layer 3 балансувальник навантаження («bump-in-the-wire») та агрегатор перевірок здоров’я. Трафік spoke-мереж потрапляє на GWLB Endpoint (`gwlbe`) в Inspection VPC, інкапсулюється в Geneve (UDP/6081) до здорового вузла NGFW, перевіряється та повертається через Geneve із незмінним початковим 5-кортежем.'
        },
        {
          term: 'Розділення підмереж і таблиць маршрутизації в Inspection VPC',
          detail: 'Продуктивний Inspection VPC використовує виділені підмережі в кожній AZ: підмережі TGW Attachment (`0.0.0.0/0 -> gwlbe` у тій самій AZ), підмережі GWLB/Firewall (фаєрволи повертають Geneve назад на GWLB) та опційні підмережі NAT Gateway/Egress (для централізованого виходу в Інтернет через `gwlbe -> NAT GW -> IGW`).'
        },
        {
          term: 'AWS Endpoint Services і PrivateLink проти транзиту TGW',
          detail: 'PrivateLink створює Interface VPC Endpoint (`vpce`), за яким стоїть Network Load Balancer (NLB) постачальника. Потоки TCP від споживача до постачальника повністю залишаються на AWS Hyperplane без пірингу TGW, без публічного Інтернету та працюють навіть за перекритих CIDR — ідеально для SaaS і внутрішніх API, яким не потрібна L3-маршрутизація через хаб.'
        }
      ],
      architectureDetails: [
        'Шлях пакета при централізованій інспекції East-West + Egress: Spoke-A (AZ1, 10.10.1.5) -> таблиця маршрутизації TGW у Spoke-A (`0.0.0.0/0 -> tgw`) -> таблиця асоціації Spoke на TGW (`0.0.0.0/0 -> Inspection Attachment`, Appliance Mode ON стабільно хешує потік до AZ1 або AZ2) -> таблиця маршрутизації підмережі TGW в Inspection VPC (`0.0.0.0/0 -> gwlbe-azX`) -> GWLB (Geneve UDP/6081) -> NGFW -> `gwlbe-azX` -> таблиця маршрутизації підмережі `gwlbe` в Inspection VPC (`10.0.0.0/8 -> tgw`, `0.0.0.0/0 -> natgw-azX`) -> Spoke-B або Internet.',
        'Пастка перевірок здоров’я та MTU для Geneve: health checks цільової групи GWLB зазвичай опитують TCP/443 або TCP/80 на керуючому чи dataplane-інтерфейсі фаєрволу; переконайтеся, що Security Groups фаєрволу дозволяють UDP/6081 ТА зонди health-check із підмережі GWLB! GWLB підтримує jumbo-кадри 8500 байтів усередині VPC для поглинання заголовків Geneve — перевірте, що віртуальні NIC NGFW підтримують Geneve MTU, та увімкніть TCP MSS clamping (`1380–1420`) для гібридних трас.',
        'Передумови перед зміною таблиць маршрутизації TGW або Inspection VPC: зніміть знімок поточних асоціацій і поширень таблиць маршрутизації TGW та таблиць Inspection VPC через AWS CLI / стан Terraform, підтвердьте стан `ApplianceModeSupport` і переконайтеся у наявності щонайменше двох здорових цілей фаєрволу в >=2 Availability Zones (`aws elbv2 describe-target-health`).',
        'Попередження про операційний ризик: спрямування `0.0.0.0/0` у таблиці маршрутизації підмережі `gwlbe` в Inspection VPC назад на `gwlbe` замість `natgw`/`tgw` миттєво створює петлю пересилання; так само перемикання `ApplianceModeSupport` на активному підключенні Inspection VPC спричиняє короткочасне перехешування живих багатозонних сесій.',
        'Детермінована процедура відкату (Rollback): (1) тримайте задокументованим аварійний статичний маршрут обходу без інспекції або попередній знімок асоціацій таблиць маршрутизації TGW; (2) якщо здоров’я цілей GWLB падає чи під час перемикання виникають асиметричні втрати, поверніть поширення таблиці маршрутизації Spoke TGW напряму до сусідніх spoke/egress (в обхід Inspection attachment) або відновіть попередній стан таблиць маршрутизації через Terraform/CloudFormation, після чого перевірте `aws ec2 search-transit-gateway-routes` та стан цілей.'
      ],
      cliTitles: [
        'Увімкнення TGW Appliance Mode, інспекція цільової групи GWLB Geneve та маршрутів Endpoint',
        'Read-Only перевірка Appliance Mode, стану GWLB і PrivateLink Endpoints'
      ],
      comparisonTable: {
        title: 'Варіанти інспекції та сервісної зв’язності в AWS',
        headers: ['Сервіс / шаблон', 'Інкапсуляція / площина даних', 'Поведінка потоку між AZ', 'Основний сценарій застосування'],
        rows: [
          [
            'TGW + GWLB (Appliance Mode ON)',
            'Geneve UDP/6081 до пулу NGFW',
            'Хеш 5-кортежу закріплює обидва напрямки в одній AZ',
            'Автомасштабована stateful-інспекція NGFW для East-West і Egress'
          ],
          [
            'Інспекція TGW БЕЗ Appliance Mode',
            'Асиметрична маршрутизація AZ через TGW',
            'Вхід іде у вихідну AZ; повернення у цільову AZ -> DROP',
            'Непридатна для stateful-фаєрволів (спричиняє випадкові ~50% втрат)'
          ],
          [
            'AWS PrivateLink (Interface Endpoint)',
            'AWS Hyperplane ENI -> NLB постачальника',
            'Перевага локальної AZ; толерує перекриті CIDR',
            'Приватне надання SaaS/внутрішніх TCP-сервісів без транзиту TGW'
          ],
          [
            'Gateway VPC Endpoint (S3 / DynamoDB)',
            'Маршрут за prefix-list у таблиці маршрутизації VPC',
            'Безкоштовна обробка трафіку; оминає TGW/NAT GW',
            'Безкоштовний високошвидкісний доступ до S3/DynamoDB із приватних підмереж'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Багатозонний трафік East-West між Spoke-A (AZ1) і Spoke-B (AZ2) втрачає ~50% сесій або зависає після TCP SYN',
          causes: [
            'Підключення Inspection VPC до TGW має `ApplianceModeSupport=disable` (за замовчуванням), спрямовуючи SYN на Firewall-AZ1, а SYN-ACK на Firewall-AZ2.',
            'Таблиця маршрутизації підмережі TGW в Inspection VPC у AZ1 помилково вказує на `gwlbe` в AZ2 замість локального `gwlbe` в AZ1.'
          ],
          resolution: [
            'Виконайте `aws ec2 describe-transit-gateway-vpc-attachments` і увімкніть `ApplianceModeSupport=enable` на підключенні Inspection.',
            'Перевірте, що таблиця маршрутизації підмережі TGW у кожній AZ вказує суворо на ідентифікатор `gwlbe` тієї самої AZ.'
          ]
        },
        {
          symptom: 'Весь трафік крізь Inspection VPC раптово падає в чорну діру, хоча віртуальні машини фаєрволу в EC2 перебувають у стані Running',
          causes: [
            'Health checks GWLB (TCP/HTTP/HTTPS) не пройшли через відсутні правила для зондів здоров’я у Security Group інтерфейсу фаєрволу або падіння Geneve-інтерфейсу NGFW, через що GWLB припинив пересилку.',
            'Таблиця маршрутизації підмережі `gwlbe` в Inspection VPC не має зворотного маршруту до `tgw-...` або спрямовує `0.0.0.0/0` назад на `gwlbe` (петля).'
          ],
          resolution: [
            'Виконайте `aws elbv2 describe-target-health` для перевірки стану цілей та огляньте Security Groups фаєрволу для Geneve UDP/6081 і зондів здоров’я.',
            'Окремо перевірте таблиці маршрутизації підмереж `gwlbe` і TGW, щоб трафік виходив із `gwlbe` у бік `tgw` (RFC 1918) або `natgw` (Інтернет).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AWS Gateway Load Balancer (GWLB) використовує Geneve на UDP/6081 замість стандартного балансування TCP/HTTPS?',
          a: 'Звичайні балансувальники термінують або NATують пакети, змінюючи заголовки L3/L4. GWLB працює як прозорий пристрій Layer 3 у розриві проводу (bump-in-the-wire): він інкапсулює весь початковий IP-пакет у заголовок Geneve (UDP/6081), який несе VPC Endpoint ID і flow cookie. Фаєрвол перевіряє внутрішній пакет зі збереженими початковими IP джерела/призначення та повертає його через Geneve, уможливлюючи безстанове масштабування й мультитенантну ізоляцію на єдиному пулі пристроїв.'
        },
        {
          q: 'Поясніть точну різницю між маршрутизацією GWLB Endpoint і TGW Appliance Mode у забезпеченні симетрії станів.',
          a: 'TGW Appliance Mode працює на рівні Transit Gateway: він гарантує, що TGW хешує як прямий, так і зворотний напрямки потоку до ОДНІЄЇ І ТІЄЇ САМОЇ Availability Zone в Inspection VPC. GWLB працює всередині цієї Availability Zone: він стабільно хешує 5-кортеж на ОДИН І ТОЙ САМИЙ екземпляр фаєрволу в цільовій групі Auto Scaling. Вам потрібні ОБИДВА механізми, щоб уникнути міжазних і міжапаратних асиметричних скидань.'
        },
        {
          q: 'Коли архітектору варто обрати AWS PrivateLink замість маршрутизації трафіку від spoke до постачальника через TGW Inspection VPC?',
          a: 'Обирайте PrivateLink при наданні конкретного TCP/HTTP-сервісу (за NLB) партнерським акаунтам, SaaS-споживачам або VPC із перекритими CIDR, де потрібен лише односпрямований доступ від клієнта до сервісу. Це усуває погодинну та погігабайтну плату за підключення TGW, обходить потребу в NAT при колізії CIDR і не витрачає пропускну здатність фаєрволу для чисто приватного доступу до PaaS/API.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит TGW Appliance Mode і подвійних таблиць маршрутизації підмереж Inspection VPC',
        objectives: [
          'Перевірити `ApplianceModeSupport=enable` та зіставити окремі таблиці маршрутизації для підмереж TGW і `gwlbe`.',
          'Простежити симетрію пакетів East-West і Egress через дві Availability Zones.'
        ],
        steps: [
          'В одноразовій пісочниці AWS (або на архітектурній схемі) огляньте двозонний Inspection VPC із підмережами TGW, `gwlbe` та NAT GW.',
          'Виконайте `aws ec2 describe-transit-gateway-vpc-attachments` і підтвердьте стан `ApplianceModeSupport`.',
          'Переконайтеся, що таблиці маршрутизації підмереж TGW пересилають `0.0.0.0/0` на `gwlbe` тієї ж AZ, тоді як таблиці підмереж `gwlbe` повертають RFC 1918 на `tgw`, а `0.0.0.0/0` на `natgw` тієї ж AZ.',
          'Задокументуйте точний крок відкату з обходом у таблиці маршрутизації TGW на випадок відмови перевірок здоров’я цілей GWLB.'
        ]
      }
    },
    {
      title: 'AWS Inspection VPC: TGW Appliance Mode, GWLB (Geneve UDP/6081) i PrivateLink',
      overview: 'Skalowanie stanowych zapór firm trzecich (Palo Alto VM-Series, FortiGate-VM) wewnątrz AWS bez asymetrii routingu ani wąskich gardeł jednej AZ wymaga połączenia Transit Gateway (TGW) Appliance Mode z AWS Gateway Load Balancer (GWLB). GWLB enkapsuluje ruch w Geneve (UDP/6081) do automatycznie skalowanych pul zapór przez VPC Endpoints z zachowaniem oryginalnych adresów IP klientów, podczas gdy AWS PrivateLink czysto oddziela publikację SaaS/API East-West od inspekcji tranzytowej L3.',
      keyConcepts: [
        {
          term: 'TGW Appliance Mode (symetria przepływów między AZ)',
          detail: 'Domyślnie Transit Gateway utrzymuje ruch w źródłowej Availability Zone aż do dotarcia do docelowego przyłącza — co sprawia, że przepływy wielostrefowe trafiają na Firewall-AZ1 w jedną stronę i na Firewall-AZ2 w drodze powrotnej. Włączenie `ApplianceModeSupport=enable` na przyłączu TGW Inspection VPC spójnie haszuje oba kierunki przepływu do tej samej AZ.'
        },
        {
          term: 'Gateway Load Balancer (GWLB) i Geneve (UDP/6081)',
          detail: 'GWLB działa jak przezroczysty load balancer Layer 3 typu bump-in-the-wire oraz agregator testów kondycji. Ruch ze spoke trafia do GWLB Endpoint (`gwlbe`) w Inspection VPC, jest enkapsulowany w Geneve (UDP/6081) do zdrowego celu NGFW, inspektowany i zawracany po Geneve z nienaruszoną pierwotną 5-krotką.'
        },
        {
          term: 'Separacja podsieci i tablic routingu w Inspection VPC',
          detail: 'Produkcyjne Inspection VPC używa dedykowanych podsieci w każdej AZ: podsieci TGW Attachment (`0.0.0.0/0 -> gwlbe` w tej samej AZ), podsieci GWLB/Firewall (zapory zwracają Geneve do GWLB) oraz opcjonalnych podsieci NAT Gateway/Egress (dla scentralizowanego wyjścia do Internetu przez `gwlbe -> NAT GW -> IGW`).'
        },
        {
          term: 'AWS Endpoint Services i PrivateLink vs tranzyt TGW',
          detail: 'PrivateLink tworzy Interface VPC Endpoint (`vpce`) wspierany przez Network Load Balancer (NLB) producenta. Przepływy TCP konsument–producent pozostają całkowicie w AWS Hyperplane bez peeringu TGW, bez publicznego Internetu i nawet przez nakładające się CIDR — idealne dla SaaS/wewnętrznych API niewymagających routingu hubem L3.'
        }
      ],
      architectureDetails: [
        'Przepływ pakietu przy scentralizowanej inspekcji East-West + Egress: Spoke-A (AZ1, 10.10.1.5) -> tablica routingu TGW w Spoke-A (`0.0.0.0/0 -> tgw`) -> tablica asocjacji Spoke w TGW (`0.0.0.0/0 -> Inspection Attachment`, Appliance Mode ON spójnie haszuje przepływ do AZ1 lub AZ2) -> tablica routingu podsieci TGW w Inspection VPC (`0.0.0.0/0 -> gwlbe-azX`) -> GWLB (Geneve UDP/6081) -> NGFW -> `gwlbe-azX` -> tablica routingu podsieci `gwlbe` w Inspection VPC (`10.0.0.0/8 -> tgw`, `0.0.0.0/0 -> natgw-azX`) -> Spoke-B lub Internet.',
        'Pułapka testów kondycji i MTU Geneve: testy health check grupy docelowej GWLB zazwyczaj sondują TCP/443 lub TCP/80 na interfejsie zarządzania/dataplane zapory; upewnij się, że Security Groups zapory dopuszczają UDP/6081 ORAZ sondy health-check z podsieci GWLB! GWLB obsługuje ramki jumbo 8500 bajtów wewnątrz VPC na narzut nagłówków Geneve — sprawdź obsługę Geneve MTU przez wirtualne karty NGFW i włącz TCP MSS clamping (`1380–1420`) dla tras hybrydowych.',
        'Warunki wstępne przed zmianą tablic routingu TGW lub Inspection VPC: wykonaj migawkę obecnych asocjacji/propagacji tablic routingu TGW oraz tablic Inspection VPC przez AWS CLI/stan Terraform, sprawdź stan `ApplianceModeSupport` i potwierdź co najmniej dwa zdrowe cele zapory w >=2 Availability Zones (`aws elbv2 describe-target-health`).',
        'Ostrzeżenie o ryzyku operacyjnym: skierowanie `0.0.0.0/0` w tablicy routingu podsieci `gwlbe` w Inspection VPC z powrotem na `gwlbe` zamiast na `natgw`/`tgw` natychmiast tworzy pętlę przekazywania; podobnie przełączenie `ApplianceModeSupport` na aktywnym przyłączu Inspection VPC wywołuje chwilowe przehaszowanie bieżących sesji multi-AZ.',
        'Deterministyczna procedura rollbacku: (1) utrzymuj udokumentowaną awaryjną trasę statyczną obejścia bez inspekcji lub zrzut poprzednich asocjacji tablic routingu TGW; (2) jeśli spadnie kondycja celów GWLB lub pojawią się zrzuty asymetryczne podczas przełączania, przywróć propagację tablicy routingu Spoke TGW bezpośrednio do sąsiednich spoke/egress (omijając przyłącze Inspection) albo cofnij poprzedni stan tablic routingu w Terraform/CloudFormation, po czym zweryfikuj `aws ec2 search-transit-gateway-routes` oraz stan celów.'
      ],
      cliTitles: [
        'Włączenie TGW Appliance Mode, inspekcja grupy docelowej GWLB Geneve i tras Endpoint',
        'Weryfikacja tylko do odczytu Appliance Mode, kondycji GWLB i PrivateLink Endpoints'
      ],
      comparisonTable: {
        title: 'Opcje inspekcji i łączności usługowej w AWS',
        headers: ['Usługa / wzorzec', 'Enkapsulacja / płaszczyzna danych', 'Zachowanie przepływu między AZ', 'Główny przypadek użycia'],
        rows: [
          [
            'TGW + GWLB (Appliance Mode ON)',
            'Geneve UDP/6081 do puli NGFW',
            'Hasz 5-krotki przypina oba kierunki do tej samej AZ',
            'Automatycznie skalowana stanowa inspekcja NGFW East-West i Egress'
          ],
          [
            'Inspekcja TGW BEZ Appliance Mode',
            'Asymetryczny routing AZ przez TGW',
            'Wejście trafia w źródłową AZ; powrót w docelową AZ -> DROP',
            'Niepoprawne dla stanowych zapór (powoduje losowe ~50% strat)'
          ],
          [
            'AWS PrivateLink (Interface Endpoint)',
            'AWS Hyperplane ENI -> NLB producenta',
            'Preferencja lokalnej AZ; toleruje nakładające się CIDR',
            'Prywatne udostępnianie usług TCP/SaaS bez tranzytu przez TGW'
          ],
          [
            'Gateway VPC Endpoint (S3 / DynamoDB)',
            'Trasa prefix-list w tablicy routingu VPC',
            'Darmowe przetwarzanie danych; omija TGW/NAT GW',
            'Bezkosztowy szerokopasmowy dostęp do S3/DynamoDB z podsieci prywatnych'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wielostrefowy ruch East-West między Spoke-A (AZ1) a Spoke-B (AZ2) traci ~50% sesji lub zawiesza się po TCP SYN',
          causes: [
            'Przyłącze TGW do Inspection VPC ma `ApplianceModeSupport=disable` (domyślnie), kierując SYN do Firewall-AZ1, a SYN-ACK do Firewall-AZ2.',
            'Tablica routingu podsieci TGW w Inspection VPC w AZ1 przypadkowo wskazuje na `gwlbe` w AZ2 zamiast lokalnego `gwlbe` w AZ1.'
          ],
          resolution: [
            'Uruchom `aws ec2 describe-transit-gateway-vpc-attachments` i włącz `ApplianceModeSupport=enable` na przyłączu Inspection.',
            'Zweryfikuj, czy tablica routingu podsieci TGW w każdej AZ wskazuje wyłącznie na ID `gwlbe` z tej samej AZ.'
          ]
        },
        {
          symptom: 'Cały ruch przez Inspection VPC nagle wpada w czarną dziurę mimo że maszyny wirtualne zapór mają w EC2 status Running',
          causes: [
            'Testy health check GWLB (TCP/HTTP/HTTPS) zawiodły przez brak reguł sond zdrowia w Security Group interfejsu zapory lub awarię interfejsu Geneve na NGFW, przez co GWLB przestał przekazywać ruch.',
            'Tablica routingu podsieci `gwlbe` w Inspection VPC nie ma trasy powrotnej do `tgw-...` albo kieruje `0.0.0.0/0` z powrotem do `gwlbe` (pętla).'
          ],
          resolution: [
            'Wykonaj `aws elbv2 describe-target-health`, aby sprawdzić stan celów, oraz przejrzyj Security Groups zapory pod kątem Geneve UDP/6081 i sond kondycji.',
            'Sprawdź osobno tablice routingu podsieci `gwlbe` oraz TGW, by ruch opuszczał `gwlbe` w stronę `tgw` (RFC 1918) lub `natgw` (Internet).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AWS Gateway Load Balancer (GWLB) używa Geneve na UDP/6081 zamiast standardowego równoważenia TCP/HTTPS?',
          a: 'Standardowe load balancery zakańczają lub NAT-ują pakiety, zmieniając nagłówki L3/L4. GWLB działa jako przezroczysty bump-in-the-wire Layer 3: zamyka cały oryginalny pakiet IP w nagłówku Geneve (UDP/6081) niosącym VPC Endpoint ID i cookie przepływu. Zapora inspektuje wewnętrzny pakiet z zachowanymi oryginalnymi adresami IP źródła/celu i odsyła go po Geneve, umożliwiając bezstanowe skalowanie oraz izolację wielu najemców na jednej puli urządzeń.'
        },
        {
          q: 'Wyjaśnij dokładną różnicę między routingiem GWLB Endpoint a TGW Appliance Mode w gwarantowaniu symetrii stanowej.',
          a: 'TGW Appliance Mode działa w warstwie Transit Gateway: zapewnia, że TGW haszuje zarówno kierunek wychodzący, jak i powrotny przepływu do TEJ SAMEJ Availability Zone w Inspection VPC. GWLB działa wewnątrz tej Availability Zone: spójnie haszuje 5-krotkę do TEJ SAMEJ instancji zapory w grupie Auto Scaling. Potrzebujesz OBU mechanizmów, aby uniknąć asymetrycznych zrzutów między strefami AZ i między urządzeniami.'
        },
        {
          q: 'Kiedy architekt powinien wybrać AWS PrivateLink zamiast kierowania ruchu spoke-do-producenta przez TGW Inspection VPC?',
          a: 'Wybierz PrivateLink przy udostępnianiu konkretnej usługi TCP/HTTP (za NLB) kontom partnerskim, konsumentom SaaS lub VPC z nakładającymi się CIDR, gdzie potrzebny jest jedynie jednokierunkowy dostęp klient-do-usługi. Eliminuje to opłaty godzinowe i za GB przyłącza TGW, omija potrzebę NAT przy kolizjach CIDR i nie zużywa przepustowości zapory na czysto prywatny dostęp PaaS/API.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt TGW Appliance Mode i podwójnych tablic routingu podsieci w Inspection VPC',
        objectives: [
          'Zweryfikować `ApplianceModeSupport=enable` oraz rozmapować osobne tablice routingu podsieci TGW vs `gwlbe`.',
          'Prześledzić symetrię pakietów East-West i Egress między dwiema Availability Zones.'
        ],
        steps: [
          'W jednorazowej piaskownicy AWS (lub na schemacie architektonicznym) sprawdź dwustrefowe Inspection VPC zawierające podsieci TGW, `gwlbe` oraz NAT GW.',
          'Wykonaj `aws ec2 describe-transit-gateway-vpc-attachments` i potwierdź stan `ApplianceModeSupport`.',
          'Zweryfikuj, czy tablice routingu podsieci TGW kierują `0.0.0.0/0` do swojego `gwlbe` z tej samej AZ, podczas gdy tablice podsieci `gwlbe` kierują RFC 1918 z powrotem do `tgw`, a `0.0.0.0/0` do `natgw` w tej samej AZ.',
          'Udokumentuj dokładny krok obejścia w tablicy routingu TGW na potrzeby rollbacku w razie awarii testów kondycji GWLB.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 13: cloud / cloud-azure-vwan-expressroute
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-azure-vwan-expressroute',
    {
      title: 'Azure Virtual WAN Secured Hub проти Hub-and-Spoke NVA, ExpressRoute BGP/BFD та Route Server',
      overview: 'Azure пропонує два провідні шаблони корпоративного транзиту: керований Microsoft Virtual WAN (vWAN) із Routing Intent / Secured Virtual Hubs та класичний самостійно побудований Hub-and-Spoke VNet із сторонніми NGFW/SD-WAN NVA під управлінням Azure Route Server. Старші архітектори повинні чітко обирати між ними, проєктувати відмовостійкість active/active MSEE BGP + BFD для ExpressRoute та уникати типових пасток примусового тунелювання (`0.0.0.0/0`), які ламають керування Azure і підмережі Gateway.',
      keyConcepts: [
        {
          term: 'Azure Virtual WAN (vWAN) Secured Hub і Routing Intent',
          detail: 'vWAN розгортає керований Microsoft маршрутизатор хаба, що глобально масштабує ExpressRoute, S2S VPN і P2S VPN на рівні багатьох Gbps. Увімкнення Routing Intent (`Internet Traffic` та/або `Private Traffic`) автоматично програмує всі маршрути spoke VNet і філій через Azure Firewall або інтегровану SaaS NVA всередині хаба — усуваючи ручні UDR на spoke-мережах.'
        },
        {
          term: 'DIY Hub-and-Spoke NVA + Azure Route Server (ASN 65515)',
          detail: 'Коли вимоги вимагають повної автономної функціональності Palo Alto VM-Series / FortiGate / EdgeConnect усередині керованої користувачем Hub VNet, Azure Route Server виступає як керований двоекземплярний BGP Route Reflector (`ASN 65515`). NVA встановлюють BGP-піринг із Route Server, щоб динамічні маршрути SD-WAN/філій автоматично поширювалися на spoke VNet і шлюзи ExpressRoute (із увімкненим `Branch-to-Branch`).'
        },
        {
          term: 'Подвійний піринг MSEE та BFD у ExpressRoute',
          detail: 'Кожен канал ExpressRoute надає два фізичні підключення до резервованих маршрутизаторів MSEE (Primary і Secondary VLAN). Вмикайте BFD (`300ms x 3`) на BGP-сесіях ExpressRoute Private Peering, щоб обриви лінії/оператора збігалися приблизно за 1 секунду замість очікування до 180 секунд за стандартним таймером BGP Hold Timer.'
        },
        {
          term: 'Пастки примусового тунелювання (`0.0.0.0/0`) в Azure',
          detail: 'Оголошення `0.0.0.0/0` із локального майданчика через ExpressRoute або через vWAN Internet Routing Intent перехоплює вихідний інтернет-трафік віртуальних машин Azure — що миттєво ламає агент/розширення Azure VM, зовнішній SNAT Load Balancer або публічні інтерфейси NVA, якщо не зберегти конкретні системні винятки/UDR (`Internet` як next-hop на untrust NIC NVA і ніколи не вішати UDR `0.0.0.0/0` на `GatewaySubnet` чи `RouteServerSubnet`).'
        }
      ],
      architectureDetails: [
        'Критерій вибору між vWAN та DIY Hub-and-Spoke: обирайте vWAN Secured Hub, коли потрібні глобальна багаторегіональна транзитивна маршрутизація hub-to-hub, >30 філіальних тунелів IPsec, нативний транзит ExpressRoute-до-VPN без NVA і мінімум ручної рутини UDR. Обирайте DIY Hub-and-Spoke + Route Server, коли потрібна глибока індивідуальна інспекція пакетів/SSL у NVA, складні NAT/PBR або багатоінтерфейсні топології, які не підтримуються всередині керованого хаба vWAN.',
        'Обмеження префіксів і next-hop у Route Server: Azure Route Server підтримує до 1 000 вивчених маршрутів на одного піра (і ліміт 4 000 маршрутів в ефективній таблиці маршрутизації VNet через ExpressRoute). Сумаризуйте префікси філій на SD-WAN/NVA перед оголошенням у Route Server (`10.x.0.0/16`) та переконайтеся, що увімкнено `Branch-to-Branch` (`--allow-branch-to-branch-traffic true`), якщо ExpressRoute має взаємодіяти зі SD-WAN NVA через Route Server.',
        'Передумови перед зміною Routing Intent або Route Server: зніміть знімок поточних Effective Routes (`az network nic show-effective-route-table`) на типових VM у spoke і вивчених маршрутів ExpressRoute (`az network express-route list-route-tables`), перевірте, чи підтримує SKU ExpressRoute Gateway функції BFD/FastPath за їх увімкнення, і переконайтеся, що до `GatewaySubnet` НЕ прив’язано жодної User-Defined Route із `0.0.0.0/0`.',
        'Попередження про операційний ризик: прив’язка Route Table із `0.0.0.0/0 -> NVA` до `GatewaySubnet` або `RouteServerSubnet` порушує комунікацію площини керування шлюзу Azure ExpressRoute/VPN і спричиняє негайне падіння тунелів/каналів. Так само ввімкнення vWAN Routing Intent миттєво глобально переписує ефективні маршрути spoke у всіх підключених до цього хаба VNet.',
        'Детермінована процедура відкату (Rollback): (1) якщо vWAN Routing Intent порушив вихід робочих навантажень або зонди здоров’я PaaS, вимкніть або звузьте політики Routing Intent (`az network vhub routing-intent delete` або вилучіть конкретну політику Private/Internet) для відновлення прямого пересилання хабом; (2) у DIY-хабах із Route Server зніміть оголошення `0.0.0.0/0` чи конкретного префікса з політики експорту BGP на NVA (або відв’яжіть таблицю UDR від spoke) і повторно перевірте `az network nic show-effective-route-table`.'
      ],
      cliTitles: [
        'Шаблон налаштування Azure Route Server Branch-to-Branch і vWAN Routing Intent',
        'Read-Only перевірка: ефективні маршрути NIC, піри Route Server і таблиці ExpressRoute'
      ],
      comparisonTable: {
        title: 'Azure Virtual WAN Secured Hub проти DIY Hub-and-Spoke NVA',
        headers: ['Вимір архітектури', 'Azure Virtual WAN (Secured Hub)', 'DIY Hub VNet + Azure Route Server + NVA'],
        rows: [
          [
            'Керування транзитом',
            'Керований Microsoft глобальний hub mesh + Routing Intent',
            'Керований клієнтом піринг Hub VNet, UDR і Route Server'
          ],
          [
            'Транзит ExpressRoute до VPN',
            'Вбудований автоматично між шлюзами vWAN',
            'Потребує Route Server + NVA/Branch-to-Branch BGP транзит'
          ],
          [
            'Динамічне вивчення BGP для NVA',
            'Інтегровані партнери Secured Hub / Azure Firewall',
            'Azure Route Server (ASN 65515) встановлює eBGP із NVA'
          ],
          [
            'Гнучкість інспекції / NAT',
            'Обмежено можливостями Azure Firewall або підтримуваних у vWAN NVA',
            'Повна свобода нативного CLI VM-Series / FortiGate, NAT і PBR'
          ],
          [
            'Безпека примусового тунелювання',
            'Обробляється політиками vWAN Routing Intent',
            'Суворе правило: НІКОЛИ не вішати 0.0.0.0/0 UDR на GatewaySubnet / RouteServerSubnet'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Канал ExpressRoute та S2S/SD-WAN NVA обидва у стані UP у Hub VNet, але локальні користувачі за ExpressRoute не досягають підмереж філій за SD-WAN NVA',
          causes: [
            'В Azure Route Server вимкнено `AllowBranchToBranchTraffic` (`false`), що блокує обмін маршрутами між ExpressRoute Gateway та NVA.',
            'NVA не оголошує свої префікси SD-WAN по BGP на обидва VIP-адреси Route Server або UDR на `GatewaySubnet` конфліктують із наступними переходами BGP.'
          ],
          resolution: [
            'Увімкніть `--allow-b2b-traffic true` на Azure Route Server і підтвердьте піринг до ОБОХ IP-адрес Route Server у підмережі `RouteServerSubnet`.',
            'Перевірте вивчені й оголошені маршрути командами `az network routeserver peering list-learned-routes` та `list-advertised-routes`.'
          ]
        },
        {
          symptom: 'Після оголошення `0.0.0.0/0` із локальної мережі через ExpressRoute (forced tunneling) VM Azure втрачають вихід в Інтернет/PaaS або падають розширення VM, і зникає публічне керування NVA',
          causes: [
            'BGP `0.0.0.0/0` поширився на підмережі робочих навантажень та/або untrust NIC NVA, перекривши системний маршрут Azure `Internet` за замовчуванням — відправляючи зворотний трафік для публічних IP назад через ExpressRoute асиметрично.',
            'До підмережі `GatewaySubnet` або `RouteServerSubnet` помилково прив’язали таблицю UDR.'
          ],
          resolution: [
            'Прив’яжіть UDR (`0.0.0.0/0 -> Internet`) явно до зовнішньої/untrust підмережі NVA і вимкніть поширення маршрутів BGP (`disable-bgp-route-propagation`), де потрібно, на untrust/management NIC.',
            'Негайно приберіть будь-яку користувацьку Route Table із `GatewaySubnet` та `RouteServerSubnet`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому оголошення `0.0.0.0/0` через ExpressRoute BGP може зламати власний публічний доступ в Інтернет і керування Azure Hub NVA?',
          a: 'ExpressRoute BGP за замовчуванням поширює `0.0.0.0/0` на всі підмережі в пірингових VNet, перекриваючи стандартний системний маршрут Azure `Internet`. Якщо зовнішня/untrust підмережа NVA успадкує цей маршрут BGP `0.0.0.0/0`, спрямований до ExpressRoute, пакети, що надходять із публічного Інтернету на Public IP NVA, намагатимуться повернутися через ExpressRoute (асиметричне скидання). Необхідно прив’язати Route Table із `disable-bgp-route-propagation` та явним маршрутом `0.0.0.0/0 -> Internet` на untrust-підмережу NVA.'
        },
        {
          q: 'Чому на BGP-сесіях ExpressRoute Private Peering рекомендується вмикати BFD?',
          a: 'Стандартний eBGP поверх ExpressRoute спирається на таймери 60 с keepalive / 180 с hold (або 30/90 с), тож тиха відмова оптики/оператора на основному шляху MSEE може створювати чорну діру для трафіку до 3 хвилин до завершення таймауту BGP. ExpressRoute підтримує BFD (`300ms x 3`), що виявляє втрату площини даних менш ніж за 1 секунду і миттєво перемикає трафік на резервний шлях Secondary MSEE.'
        },
        {
          q: 'Коли ви все ж оберете розгортання DIY Hub VNet із Azure Route Server замість Azure Virtual WAN Secured Hub?',
          a: 'Використовуйте DIY Hub + Route Server, коли вам потрібні повні нативні можливості NGFW/SD-WAN (складний кастомний NAT, PBR, active/active термінація IPsec через двох провайдерів, віртуальні пристрої, не сертифіковані для vWAN, або багатоінтерфейсні схеми інспекції), які обмежені всередині керованого хаба Virtual WAN.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка Effective Routes Azure, Route Server B2B і винятків Forced-Tunneling',
        objectives: [
          'Перевірити `az network nic show-effective-route-table`, щоб переконатися у longest-prefix-match і пріоритеті UDR проти BGP.',
          'Провалідувати безпечний піринг Route Server B2B без прив’язки UDR до `GatewaySubnet`.'
        ],
        steps: [
          'У тестовій пісочниці Azure Hub VNet, що містить `GatewaySubnet` і `RouteServerSubnet`, переконайтеся, що до обох інфраструктурних підмереж не прив’язано жодної Route Table.',
          'Увімкніть `--allow-b2b-traffic true` на Route Server і перегляньте `list-learned-routes` від тестового BGP-піра NVA.',
          'Порівняйте `nic show-effective-route-table` на підмережі робочого навантаження до та після вимкнення поширення маршрутів BGP із UDR `0.0.0.0/0 -> VirtualAppliance`.',
          'Задокументуйте команду відкату (`az network vhub routing-intent delete` або відв’язування UDR) на випадок появи асиметричного повернення.'
        ]
      }
    },
    {
      title: 'Azure Virtual WAN Secured Hub vs Hub-and-Spoke NVA, ExpressRoute BGP/BFD i Route Server',
      overview: 'Azure oferuje dwa dominujące wzorce korporacyjnego tranzytu: zarządzany przez Microsoft Virtual WAN (vWAN) z Routing Intent / Secured Virtual Hubs oraz klasyczny własny Hub-and-Spoke VNet z zewnętrznymi NVA NGFW/SD-WAN wspieranymi przez Azure Route Server. Starsi architekci muszą czysto między nimi wybierać, zaprojektować aktywny/aktywny failover MSEE BGP + BFD dla ExpressRoute oraz unikać klasycznych pułapek forced-tunneling (`0.0.0.0/0`), które psują zarządzanie Azure i podsieci Gateway.',
      keyConcepts: [
        {
          term: 'Azure Virtual WAN (vWAN) Secured Hub i Routing Intent',
          detail: 'vWAN dostarcza zarządzany przez Microsoft router huba skalujący globalnie łącza ExpressRoute, S2S VPN i P2S VPN do wielu Gbps. Włączenie Routing Intent (`Internet Traffic` i/lub `Private Traffic`) automatycznie programuje wszystkie trasy spoke VNet i oddziałów przez Azure Firewall lub zintegrowany SaaS NVA w hubie — eliminując ręczne UDR w sieciach spoke.'
        },
        {
          term: 'Własny Hub-and-Spoke NVA + Azure Route Server (ASN 65515)',
          detail: 'Gdy wymagania wymuszają pełne samodzielne możliwości Palo Alto VM-Series / FortiGate / EdgeConnect w zarządzanym przez klienta Hub VNet, Azure Route Server działa jako zarządzany dwuinstancyjny BGP Route Reflector (`ASN 65515`). NVA zestawiają sesje BGP z Route Server, dzięki czemu dynamiczne trasy SD-WAN/oddziałów automatycznie propagują się do sieci spoke VNet i bram ExpressRoute (z włączonym `Branch-to-Branch`).'
        },
        {
          term: 'Podwójny peering MSEE i BFD w ExpressRoute',
          detail: 'Każde łącze ExpressRoute dostarcza dwa fizyczne połączenia do redundantnych routerów MSEE (Primary i Secondary VLAN). Włącz BFD (`300ms x 3`) na sesjach BGP ExpressRoute Private Peering, aby awarie łącza/operatora zbiegały w ~1 sekundę zamiast czekania nawet 180 sekund na wygaśnięcie standardowego timera BGP Hold Timer.'
        },
        {
          term: 'Pułapki wymuszonego tunelowania (`0.0.0.0/0`) w Azure',
          detail: 'Ogłaszanie `0.0.0.0/0` z sieci lokalnej przez ExpressRoute lub przez vWAN Internet Routing Intent przechwytuje ruch wychodzący do Internetu z maszyn wirtualnych Azure — co natychmiast psuje agenta/rozszerzenia Azure VM, zewnętrzny SNAT Load Balancera lub publiczne interfejsy NVA, chyba że zachowa się jawne wyjątki systemowe/UDR (`Internet` jako next-hop na untrust NIC NVA i nigdy UDR `0.0.0.0/0` na `GatewaySubnet` ani `RouteServerSubnet`).'
        }
      ],
      architectureDetails: [
        'Kryterium wyboru vWAN vs własny Hub-and-Spoke: wybierz vWAN Secured Hub, gdy potrzebujesz globalnego wieloregionalnego routingu tranzytowego hub-to-hub, >30 tuneli IPsec do oddziałów, natywnego tranzytu ExpressRoute-do-VPN bez NVA oraz minimalnego nakładu operacyjnego UDR. Wybierz DIY Hub-and-Spoke + Route Server, gdy wymagasz głębokiej niestandardowej inspekcji pakietów/SSL na NVA, zaawansowanego NAT/PBR lub topologii wielokartowych nieobsługiwanych w zarządzanym hubie vWAN.',
        'Limity prefiksów i next-hop Route Server: Azure Route Server obsługuje do 1 000 wyuczonych tras na peera (oraz limit 4 000 tras w efektywnej tablicy routingu VNet przez ExpressRoute). Sumaryzuj prefiksy oddziałów na swoim SD-WAN/NVA przed ogłoszeniem do Route Server (`10.x.0.0/16`) i sprawdź włączenie `Branch-to-Branch` (`--allow-branch-to-branch-traffic true`), jeśli ExpressRoute musi komunikować się z NVA SD-WAN przez Route Server.',
        'Warunki wstępne przed zmianami Routing Intent lub Route Server: wykonaj zrzut bieżących Effective Routes (`az network nic show-effective-route-table`) na reprezentatywnych VM w spoke oraz tras wyuczonych ExpressRoute (`az network express-route list-route-tables`), zweryfikuj obsługę BFD/FastPath przez SKU ExpressRoute Gateway i upewnij się, że do `GatewaySubnet` NIE jest przypisana żadna User-Defined Route `0.0.0.0/0`.',
        'Ostrzeżenie o ryzyku operacyjnym: przypisanie Route Table z `0.0.0.0/0 -> NVA` do `GatewaySubnet` lub `RouteServerSubnet` zakłóca komunikację płaszczyzny sterowania bram Azure ExpressRoute/VPN i powoduje natychmiastową awarię tuneli/łączy. Podobnie włączenie vWAN Routing Intent globalnie i od razu przepisuje efektywne trasy we wszystkich sieciach spoke podpiętych do tego huba.',
        'Deterministyczna procedura rollbacku: (1) jeśli vWAN Routing Intent zepsuł ruch wychodzący obciążeń lub sondy kondycji PaaS, wyłącz lub zawęź polityki Routing Intent (`az network vhub routing-intent delete` lub usuń konkretną politykę Private/Internet), by przywrócić bezpośrednie przekazywanie w hubie; (2) w hubach DIY z Route Server wycofaj ogłaszanie `0.0.0.0/0` lub konkretnego prefiksu z polityki eksportu BGP na NVA (albo odepnij tablicę UDR ze spoke) i zweryfikuj ponownie `az network nic show-effective-route-table`.'
      ],
      cliTitles: [
        'Konfiguracja Azure Route Server Branch-to-Branch i wzorzec vWAN Routing Intent',
        'Weryfikacja tylko do odczytu: efektywne trasy NIC, peerowie Route Server i tablice ExpressRoute'
      ],
      comparisonTable: {
        title: 'Porównanie Azure Virtual WAN Secured Hub vs DIY Hub-and-Spoke NVA',
        headers: ['Wymiar architektury', 'Azure Virtual WAN (Secured Hub)', 'DIY Hub VNet + Azure Route Server + NVA'],
        rows: [
          [
            'Zarządzanie tranzytem',
            'Zarządzana przez Microsoft globalna siatka hubów + Routing Intent',
            'Zarządzany przez klienta peering Hub VNet, UDR i Route Server'
          ],
          [
            'Tranzyt ExpressRoute do VPN',
            'Wbudowany automatycznie między bramami vWAN',
            'Wymaga Route Server + tranzytu BGP przez NVA / Branch-to-Branch'
          ],
          [
            'Dynamiczna nauka BGP dla NVA',
            'Zintegrowani partnerzy Secured Hub / Azure Firewall',
            'Azure Route Server (ASN 65515) zestawia eBGP z NVA'
          ],
          [
            'Swoboda inspekcji / NAT',
            'Ograniczona do Azure Firewall lub NVA wspieranych w vWAN',
            'Pełna swoboda natywnego CLI VM-Series / FortiGate, NAT i PBR'
          ],
          [
            'Bezpieczeństwo Forced Tunneling',
            'Obsługiwane politykami vWAN Routing Intent',
            'Żelazna reguła: NIGDY nie przypisuj UDR 0.0.0.0/0 do GatewaySubnet / RouteServerSubnet'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Łącze ExpressRoute i S2S/SD-WAN NVA są oba UP w Hub VNet, lecz użytkownicy lokalni za ExpressRoute nie mogą osiągnąć podsieci oddziałów za SD-WAN NVA',
          causes: [
            'Parametr `AllowBranchToBranchTraffic` w Azure Route Server jest wyłączony (`false`), blokując wymianę tras między ExpressRoute Gateway a NVA.',
            'NVA nie rozgłasza swoich prefiksów SD-WAN przez BGP do obu adresów VIP Route Server lub UDR na `GatewaySubnet` kolidują z kolejnymi przeskokami BGP.'
          ],
          resolution: [
            'Włącz `--allow-b2b-traffic true` na Azure Route Server i potwierdź peering do OBU adresów IP Route Server w podsieci `RouteServerSubnet`.',
            'Zweryfikuj wyuczone i rozgłaszane trasy przez `az network routeserver peering list-learned-routes` oraz `list-advertised-routes`.'
          ]
        },
        {
          symptom: 'Po ogłoszeniu `0.0.0.0/0` z sieci lokalnej przez ExpressRoute (forced tunneling) maszyny Azure tracą dostęp do Internetu/PaaS lub zawodzą rozszerzenia VM, a publiczne zarządzanie NVA rozłącza się',
          causes: [
            'BGP `0.0.0.0/0` rozpropagowało się na podsieci obciążeń i/lub untrust NIC NVA, nadpisując systemową domyślną trasę Azure `Internet` — odsyłając ruch powrotny dla publicznych IP asymetrycznie przez ExpressRoute.',
            'Tablica UDR została omyłkowo przypisana do `GatewaySubnet` lub `RouteServerSubnet`.'
          ],
          resolution: [
            'Przypisz UDR (`0.0.0.0/0 -> Internet`) jawnie do zewnętrznej/untrust podsieci NVA i wyłącz propagację tras BGP (`disable-bgp-route-propagation`), gdzie wymagane, na kartach untrust/management.',
            'Natychmiast odepnij każdą własną Route Table od `GatewaySubnet` oraz `RouteServerSubnet`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego rozgłaszanie `0.0.0.0/0` przez ExpressRoute BGP potrafi zerwać własną publiczną łączność internetową i zarządzającą Azure Hub NVA?',
          a: 'ExpressRoute BGP domyślnie propaguje `0.0.0.0/0` do wszystkich podsieci w speerowanych VNetach, nadpisując domyślną trasę systemową Azure `Internet`. Jeśli zewnętrzna/untrust podsieć NVA odziedziczy tę trasę BGP `0.0.0.0/0` wskazującą na ExpressRoute, pakiety przychodzące z publicznego Internetu na Public IP urządzenia NVA próbują wrócić przez ExpressRoute (asymetryczne odrzucenie). Trzeba przypiąć Route Table z `disable-bgp-route-propagation` i jawną trasą `0.0.0.0/0 -> Internet` na podsieci untrust NVA.'
        },
        {
          q: 'Dlaczego zaleca się BFD na sesjach BGP ExpressRoute Private Peering?',
          a: 'Standardowy eBGP po ExpressRoute polega na timerach 60 s keepalive / 180 s hold (lub 30/90 s), więc cicha awaria światłowodu/operatora na ścieżce Primary MSEE potrafi tworzyć czarną dziurę nawet na 3 minuty przed wygaśnięciem sesji BGP. ExpressRoute wspiera BFD (`300ms x 3`), wykrywając utratę płaszczyzny danych w mniej niż 1 sekundę i natychmiast przełączając ruch na zapasową ścieżkę Secondary MSEE.'
        },
        {
          q: 'Kiedy nadal wdrożyłbyś własny Hub VNet z Azure Route Server zamiast Azure Virtual WAN Secured Hub?',
          a: 'Użyj DIY Hub + Route Server wtedy, gdy potrzebujesz pełnych natywnych możliwości NGFW/SD-WAN (złożony własny NAT, PBR, aktywne/aktywne terminowanie IPsec na dwóch ISP, wirtualne urządzenia niecertyfikowane dla vWAN lub wielointerfejsowe układy inspekcji), które są ograniczone wewnątrz zarządzanego huba Virtual WAN.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja Effective Routes Azure, Route Server B2B i wyjątków Forced-Tunneling',
        objectives: [
          'Sprawdzić `az network nic show-effective-route-table`, by zweryfikować longest-prefix-match oraz pierwszeństwo UDR vs BGP.',
          'Zwalidować bezpieczny peering Route Server B2B bez przypinania UDR do `GatewaySubnet`.'
        ],
        steps: [
          'W testowym Azure Hub VNet zawierającym `GatewaySubnet` i `RouteServerSubnet` potwierdź, że żadna Route Table nie jest przypięta do obu podsieci infrastrukturalnych.',
          'Włącz `--allow-b2b-traffic true` na Route Server i sprawdź `list-learned-routes` od testowego peera BGP na NVA.',
          'Porównaj `nic show-effective-route-table` w podsieci roboczej przed i po wyłączeniu propagacji tras BGP przy jednoczesnym UDR `0.0.0.0/0 -> VirtualAppliance`.',
          'Udokumentuj polecenie rollbacku (`az network vhub routing-intent delete` lub odpięcie UDR) na wypadek wystąpienia asymetrycznego powrotu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 14: cloud / cloud-multicloud-hybrid-dns
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-multicloud-hybrid-dns',
    {
      title: 'Мультихмарна гібридна маршрутизація AWS + Azure, NAT для перекритих CIDR, Split-DNS та FinOps',
      overview: 'Сучасні підприємства зазвичай розподіляють навантаження між AWS та Azure — що вимагає детерміністичного BGP-з’єднання (маршрутизаторів у колокації або шифрованих тунелів IPsec між хмарами), чистого розв’язання перекритих CIDR після M&A, безпетльового двостороннього Split-DNS між Route 53 Resolver і Azure DNS Private Resolver та архітектурної дисципліни проти прихованих витрат на міжзонний трафік (cross-AZ) і тарифікацію NAT/egress.',
      keyConcepts: [
        {
          term: 'Гібридне з’єднання AWS + Azure (колокаційний оператор проти IPsec)',
          detail: 'Високопродуктивні навантаження з низькою затримкою з’єднуються через біржі операторів (Equinix Fabric / Megaport Cloud Router), що об’єднують AWS Direct Connect Transit VIF і Azure ExpressRoute Private Peering через віртуальні маршрутизатори з подвійним підключенням. Низькооб’ємні середовища використовують резервовані тунелі BGP-over-IPsec між AWS TGW VPN та Azure VPN Gateway.'
        },
        {
          term: 'Розв’язання перекритих CIDR (Private NAT, Twice-NAT і PrivateLink)',
          detail: 'Коли злиття та поглинання (M&A) створюють перекриті блоки RFC 1918 (наприклад, два VPC/VNet `10.20.0.0/16`), уникайте повнозв’язного L3-транзиту. Вирішуйте через: (1) AWS Private NAT Gateway (`connectivity_type=private`), що транслює у неперекритий транзитний діапазон RFC 6598/1918, (2) NVA/Azure Twice-NAT на межі з’єднання, або (3) AWS PrivateLink / Azure Private Endpoint для L4 TCP API.'
        },
        {
          term: 'Split-DNS між Route 53 Resolver та Azure DNS Private Resolver',
          detail: 'Замініть крихкі віртуальні машини BIND/AD-форвардерів у хмарних хабах на нативні Inbound/Outbound Endpoints у Route 53 Resolver (AWS) та Inbound/Outbound Endpoints в Azure DNS Private Resolver (Azure). Делегуйте суворо неперекриті простори імен DNS (`aws.corp.internal` проти `az.corp.internal` проти `onprem.corp`), щоб запобігти петлям пересилання.'
        },
        {
          term: 'FinOps вихідного трафіку в хмарі (пастки тарифікації передачі даних)',
          detail: 'Хмарні мережі тарифікують кожен гігабайт: обробка NAT Gateway (~$0.045/GB) + Internet Egress (~$0.09/GB), міжзонна обробка даних TGW/peering (~$0.01–$0.02/GB у кожен бік) і тарифікований вихід Direct Connect/ExpressRoute. Використання S3/DynamoDB Gateway VPC Endpoints ($0.00/GB), локальної прив’язки до AZ та PrivateLink різко знижує щомісячні рахунки без втрати безпеки.'
        }
      ],
      architectureDetails: [
        'Безпетльовий шаблон мультихмарного Split-DNS: локальний AD/Infoblox пересилає `*.aws.corp.internal` і PrivateLink-записи `*.amazonaws.com` на IP AWS Route 53 Inbound Endpoint, а `*.az.corp.internal` + `privatelink.*.windows.net` — на IP Azure DNS Private Resolver Inbound Endpoint. Правила AWS Outbound Resolver пересилають `*.az.corp.internal` -> Azure Inbound; Azure Outbound Forwarding Ruleset пересилає `*.aws.corp.internal` -> AWS Inbound. НІКОЛИ не пересилайте взаємно один і той самий кореневий домен (`corp.internal`) між обома хмарами!',
        'Проєктування Twice-NAT для перекритих CIDR: призначте кожному перекритому підрозділу унікальний неперекритий транзитний CIDR із CGNAT (`100.64.10.0/24` для Entity-A, `100.64.20.0/24` для Entity-B) у NetBox IPAM. Транслюйте одночасно source І destination на транзитному/міжхмарному фаєрволі або в AWS Private NAT Gateway, щоб ні основний TGW, ні Azure vWAN ніколи не імпортували колізійні префікси `10.20.0.0/16`.',
        'Передумови перед змінами мультихмарного DNS або BGP: експортуйте наявні правила Route 53 Resolver (`aws route53resolver list-resolver-rules`) і набори правил пересилання Azure DNS (`az dns-resolver forwarding-rule list`), перевірте дозвіл UDP/TCP порту 53 у Security Groups / NSG / NGFW Conduits між підмережами Inbound і Outbound резолверів та переконайтеся у відсутності перекритих суфіксів доменів пересилання DNS.',
        'Попередження про операційний ризик: створення циклічних правил умовного пересилання між AWS, Azure і локальною інфраструктурою спричиняє експоненційні шторми DNS-запитів за лічені секунди — вичерпуючи ліміти QPS на ENI Route 53 (10 000 QPS/ENI) і призводячи до відмови розв’язання імен у всіх підключених VPC/VNet.',
        'Детермінована процедура відкату (Rollback): (1) якщо після додавання правила пересилання зникло розв’язання DNS або різко підскочили цикли запитів, негайно відв’яжіть нове правило Resolver Rule від VPC (`aws route53resolver disassociate-resolver-rule`) або відключіть/вимкніть Azure DNS Forwarding Ruleset; (2) скиньте кеші резолверів/клієнтів і перевірте прямі відповіді `dig` безпосередньо до кожного Inbound Endpoint перед повторним тестуванням.'
      ],
      cliTitles: [
        'Інспекція та налаштування правил AWS Route 53 Resolver і Azure DNS Private Resolver',
        'Перевірка міжхмарного Split-DNS та аудит FinOps для AWS Gateway Endpoint'
      ],
      comparisonTable: {
        title: 'Компроміси мультихмарних перекритих CIDR та FinOps вихідного трафіку',
        headers: ['Виклик', 'Рекомендований шаблон', 'Антишаблон, якого слід уникати', 'Вартісний / операційний ефект'],
        rows: [
          [
            'Перекриті CIDR RFC 1918 (API)',
            'AWS PrivateLink / Azure Private Endpoint',
            'Публікація внутрішніх API через публічний Інтернет',
            'Нуль колізій L3-маршрутизації; чистий ENI у споживача'
          ],
          [
            'Перекриті CIDR (застарілий L3)',
            'AWS Private NAT GW / NVA Twice-NAT (RFC 6598)',
            'Оголошення дубліката /16 у TGW або vWAN',
            'Запобігає глобальним чорним дірам маршрутизації під час M&A'
          ],
          [
            'Міжхмарний приватний DNS',
            'Route 53 Resolver + Azure Private Resolver (дочірні домени)',
            'Взаємне пересилання спільного кореневого домену',
            'Нуль петель DNS; усуває супровід патчів на VM-форвардерах'
          ],
          [
            'Високооб’ємний трафік S3 / Blob',
            'VPC Gateway Endpoint (S3) / Azure Service & Private Endpoint',
            'Маршрутизація S3/Blob через NAT Gateway / Firewall',
            'Усуває $0.045/GB за обробку NAT + навантаження інспекції'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Навантаження AWS успішно розв’язують `app.aws.corp.internal`, і прямий `dig` на Azure Inbound Endpoint (`10.110.0.4`) працює, але при запиті `api.az.corp.internal` з AWS отримують `SERVFAIL` або NXDOMAIN',
          causes: [
            'Правило Route 53 Outbound Resolver Rule для `az.corp.internal.` не асоційоване з робочим VPC, або Security Group/TGW/NGFW блокує TCP/UDP 53 від Outbound ENI R53 (`10.100.0.x`) до Azure Inbound (`10.110.0.4`).',
            'Приватна зона Azure Private DNS Zone `az.corp.internal` не прив’язана (virtual network link) до VNet, де розміщено Azure DNS Private Resolver.'
          ],
          resolution: [
            'Перевірте асоціацію з VPC через `aws route53resolver list-resolver-rule-associations` та протестуйте досяжність UDP+TCP 53 крізь гібридний фаєрвол.',
            'Переконайтеся, що посилання віртуальної мережі у Private DNS Zone в Azure включає VNet резолвера.'
          ]
        },
        {
          symptom: 'Щомісячний рахунок за мережу AWS/Azure різко зріс після централізації доступу до S3/Storage та міжзонних мікросервісів через хаб',
          causes: [
            'Приватні підмережі спрямовують трафік S3/DynamoDB через NAT Gateways або NGFW в Inspection VPC замість безкоштовних Gateway VPC Endpoints для S3/DynamoDB.',
            'Нараховуються міжзонні (cross-AZ) платежі TGW/vWAN за передачу даних, коли рівні застосунків у AZ-a звертаються до реплік баз даних у AZ-b через центральний хаб.'
          ],
          resolution: [
            'Підключіть S3 і DynamoDB Gateway VPC Endpoints (`$0/GB`) напряму до приватних таблиць маршрутизації spoke-підмереж.',
            'Увімкніть пріоритет локальної маршрутизації в межах AZ / topology-aware endpoints та проведіть аудит VPC Flow Logs + Cost Explorer за статтями `DataTransfer-Regional-Bytes` і `NatGateway-Bytes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як запобігти петлі пересилання DNS при з’єднанні AWS Route 53 Resolver і Azure DNS Private Resolver?',
          a: 'Ніколи не налаштовуйте взаємні правила пересилання для одного й того самого батьківського домену (наприклад, `corp.internal`), що вказують один на одного. Натомість розділіть авторитативні простори імен на неперекриті дочірні зони (`aws.corp.internal` у AWS Private Hosted Zones, `az.corp.internal` у Azure Private DNS Zones, `ad.corp.internal` локально). Кожен резолвер пересилає виключно ті дочірні зони, якими не володіє, у бік Inbound Endpoint відповідної хмари-власника.'
        },
        {
          q: 'Ви придбали компанію з адресним простором `10.50.0.0/16`, який перекривається з вашим AWS Production VPC. Як інтегрувати навантаження без переадресації (re-IP)?',
          a: 'Не підключайте колізійну мережу `10.50.0.0/16` напряму до головної таблиці маршрутизації Transit Gateway. Для TCP/HTTPS API публікуйте сервіси через AWS PrivateLink (Interface Endpoints), які нативно приховують перекриття CIDR. Для повноцінного застарілого L3-трафіку встановіть AWS Private NAT Gateway або транзитний NGFW, що виконує Twice-NAT між `10.50.0.0/16` і унікальними неперекритими адресами RFC 6598 (`100.64.x.x`).'
        },
        {
          q: 'Чому додавання S3 Gateway VPC Endpoint здатне радикально скоротити витрати на AWS Transit Gateway і NAT Gateway?',
          a: 'Без Gateway VPC Endpoint приватні інстанси при зверненні до S3 ідуть за маршрутом `0.0.0.0/0` через NAT Gateways ($0.045/GB за обробку) або через Transit Gateway ($0.02/GB) до централізованого Inspection VPC. Gateway VPC Endpoint впроваджує безкоштовний маршрут із prefix-list AWS безпосередньо в таблицю маршрутизації VPC із нульовою погодинною оплатою та нульовою платою за гігабайт переданих даних.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: проєктування безпетльового мультихмарного Split-DNS і таблиці NAT для перекритих CIDR',
        objectives: [
          'Розподілити точні правила Inbound/Outbound для Route 53 Resolver і Azure DNS Private Resolver за різними піддоменами.',
          'Спроєктувати матрицю неперекритої адресації RFC 6598 Twice-NAT / Private NAT та оптимізацію FinOps для S3.'
        ],
        steps: [
          'Побудуйте матрицю 3 доменів DNS (`aws.corp.internal`, `az.corp.internal`, `onprem.corp`), вказавши точні IP Inbound/Outbound endpoint і довівши відсутність циклічних шляхів пересилання.',
          'Перевірте синтаксис команд `aws route53resolver list-resolver-rules` і `az dns-resolver forwarding-rule list` у пісочниці або на робочому листі.',
          'Проведіть аудит зразкової таблиці маршрутизації VPC і додайте маршрут S3 Gateway Endpoint перед `0.0.0.0/0 -> NAT/TGW`.',
          'Задокументуйте крок негайного відкату через відв’язування правила на випадок шторму рекурсивних запитів.'
        ]
      }
    },
    {
      title: 'Hybrydowy routing multicloud AWS + Azure, NAT dla nakładających się CIDR, Split-DNS i FinOps',
      overview: 'Współczesne przedsiębiorstwa rutynowo dzielą obciążenia między AWS i Azure — co wymaga deterministycznego połączenia BGP (routery w kolokacji lub szyfrowane tunele IPsec chmura-do-chmury), czystego rozwiązania nakładających się zakresów CIDR po przejęciach M&A, pozbawionego pętli dwukierunkowego Split-DNS między Route 53 Resolver i Azure DNS Private Resolver oraz dyscypliny architektonicznej przeciw ukrytym opłatom za transfer między-AZ i NAT/egress.',
      keyConcepts: [
        {
          term: 'Połączenie hybrydowe AWS + Azure (kolokacja operatorska vs IPsec)',
          detail: 'Obciążenia o wysokiej przepustowości i niskich opóźnieniach łączą się przez punkty wymiany operatorów (Equinix Fabric / Megaport Cloud Router) spinające AWS Direct Connect Transit VIF z Azure ExpressRoute Private Peering przez dwuinterfejsowe routery wirtualne. Obciążenia niskowolumenowe używają redundantnych tuneli BGP-over-IPsec między AWS TGW VPN a Azure VPN Gateway.'
        },
        {
          term: 'Mitygacja nakładających się CIDR (Private NAT, Twice-NAT i PrivateLink)',
          detail: 'Gdy fuzje i przejęcia tworzą nakładające się bloki RFC 1918 (np. dwa VPC/VNet `10.20.0.0/16`), unikaj pełnosiatkowego tranzytu L3. Rozwiązuj problem przez: (1) AWS Private NAT Gateway (`connectivity_type=private`) tłumaczący na nienakładający się zakres tranzytowy RFC 6598/1918, (2) NVA/Azure Twice-NAT na granicy połączenia lub (3) AWS PrivateLink / Azure Private Endpoint dla usług API TCP L4.'
        },
        {
          term: 'Split-DNS w Route 53 Resolver + Azure DNS Private Resolver',
          detail: 'Zastąp delikatne maszyny wirtualne z forwarderami BIND/AD w hubach chmurowych natywnymi punktami Inbound/Outbound Endpoints w Route 53 Resolver (AWS) oraz Inbound/Outbound Endpoints w Azure DNS Private Resolver (Azure). Deleguj ściśle rozłączne przestrzenie nazw DNS (`aws.corp.internal` vs `az.corp.internal` vs `onprem.corp`), aby wykluczyć pętle przekazywania.'
        },
        {
          term: 'FinOps ruchu wychodzącego w chmurze (pułapki transferu danych)',
          detail: 'Sieci chmurowe rozliczają surowo za każdy GB: przetwarzanie NAT Gateway (~$0.045/GB) + Internet Egress (~$0.09/GB), opłaty za ruch między-AZ na TGW/peeringu (~$0.01–$0.02/GB w każdą stronę) oraz taryfikowany wychodzący transfer Direct Connect/ExpressRoute. Użycie S3/DynamoDB Gateway VPC Endpoints ($0.00/GB), lokalnej preferencji AZ i PrivateLink tnie miesięczne rachunki bez kompromisów bezpieczeństwa.'
        }
      ],
      architectureDetails: [
        'Bezpętlowy wzorzec multicloud Split-DNS: lokalny AD/Infoblox przekazuje `*.aws.corp.internal` oraz rekordy PrivateLink `*.amazonaws.com` na adresy IP AWS Route 53 Inbound Endpoint, a `*.az.corp.internal` + `privatelink.*.windows.net` na adres IP Azure DNS Private Resolver Inbound Endpoint. Reguły AWS Outbound Resolver kierują `*.az.corp.internal` -> Azure Inbound; Azure Outbound Forwarding Ruleset kieruje `*.aws.corp.internal` -> AWS Inbound. NIGDY nie przekazuj wzajemnie tej samej domeny głównej (`corp.internal`) między obiema chmurami!',
        'Projekt Twice-NAT dla nakładających się CIDR: przydziel każdemu kolidującemu podmiotowi unikalny, nienakładający się tranzytowy CIDR z przestrzeni CGNAT (`100.64.10.0/24` dla Entity-A, `100.64.20.0/24` dla Entity-B) w NetBox IPAM. Tłumacz zarówno źródło, jak i cel na zaporze tranzytowej/brzegowej lub w AWS Private NAT Gateway, aby ani główny TGW, ani Azure vWAN nigdy nie importowały kolidujących prefiksów `10.20.0.0/16`.',
        'Warunki wstępne przed zmianami multicloud DNS lub BGP: wyeksportuj istniejące reguły Route 53 Resolver (`aws route53resolver list-resolver-rules`) oraz zestawy reguł przekazywania Azure DNS (`az dns-resolver forwarding-rule list`), potwierdź dopuszczenie portu UDP/TCP 53 w Security Groups / NSG / NGFW Conduits między podsieciami resolverów Inbound i Outbound oraz zweryfikuj brak nakładających się sufiksów domen przekazywania DNS.',
        'Ostrzeżenie o ryzyku operacyjnym: utworzenie cyklicznych reguł warunkowego przekazywania między AWS, Azure i środowiskiem lokalnym wywołuje w kilka sekund wykładnicze burze zapytań DNS — wysycając limity QPS interfejsów ENI Route 53 (10 000 QPS/ENI) i powodując awarię rozwiązywania nazw we wszystkich podpiętych VPC/VNet.',
        'Deterministyczna procedura rollbacku: (1) jeśli rozwiązywanie DNS zawiedzie lub pojawią się pętle zapytań po dodaniu reguły przekazywania, natychmiast odłącz nową Resolver Rule od VPC (`aws route53resolver disassociate-resolver-rule`) albo odepnij/wyłącz Azure DNS Forwarding Ruleset; (2) wyczyść pamięci podręczne resolverów/klientów i zweryfikuj bazowe odpowiedzi `dig` bezpośrednio wobec każdego Inbound Endpoint przed ponownymi testami.'
      ],
      cliTitles: [
        'Inspekcja i konfiguracja reguł AWS Route 53 Resolver oraz Azure DNS Private Resolver',
        'Walidacja między-chmurowego Split-DNS i audyt FinOps dla AWS Gateway Endpoint'
      ],
      comparisonTable: {
        title: 'Kompromisy multicloud przy nakładających się CIDR i FinOps ruchu wychodzącego',
        headers: ['Wyzwanie', 'Zalecany wzorzec', 'Antywzorzec do unikania', 'Wpływ kosztowy / operacyjny'],
        rows: [
          [
            'Nakładające się CIDR RFC 1918 (API)',
            'AWS PrivateLink / Azure Private Endpoint',
            'Wystawianie wewnętrznych API przez publiczny Internet',
            'Zero kolizji routingu L3; czysty ENI po stronie konsumenta'
          ],
          [
            'Nakładające się CIDR (starsze L3)',
            'AWS Private NAT GW / NVA Twice-NAT (RFC 6598)',
            'Ogłaszanie zduplikowanego /16 do TGW lub vWAN',
            'Zapobiega globalnym czarnym dziurom routingu podczas M&A'
          ],
          [
            'Prywatny DNS między chmurami',
            'Route 53 Resolver + Azure Private Resolver (domeny potomne)',
            'Wzajemne przekazywanie wspólnej domeny głównej',
            'Zero pętli DNS; eliminuje łatanie maszyn wirtualnych forwarderów'
          ],
          [
            'Ruch wysokowolumenowy S3 / Blob',
            'VPC Gateway Endpoint (S3) / Azure Service & Private Endpoint',
            'Kierowanie S3/Blob przez NAT Gateway / Firewall',
            'Eliminuje $0.045/GB przetwarzania NAT + obciążenie inspekcją'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Obciążenia w AWS rozwiązują `app.aws.corp.internal`, a bezpośredni `dig` do Azure Inbound Endpoint (`10.110.0.4`) działa, lecz przy pytaniu o `api.az.corp.internal` maszyny w AWS dostają `SERVFAIL` lub NXDOMAIN',
          causes: [
            'Reguła Route 53 Outbound Resolver Rule dla `az.corp.internal.` nie jest przypisana do roboczego VPC albo Security Group/TGW/NGFW blokuje TCP/UDP 53 od Outbound ENI R53 (`10.100.0.x`) do Azure Inbound (`10.110.0.4`).',
            'Prywatna strefa Azure Private DNS Zone `az.corp.internal` nie jest dowiązana (virtual network link) do sieci VNet utrzymującej Azure DNS Private Resolver.'
          ],
          resolution: [
            'Zweryfikuj przypisanie do VPC poleceniem `aws route53resolver list-resolver-rule-associations` i przetestuj osiągalność UDP+TCP 53 przez zaporę hybrydową.',
            'Potwierdź, że dowiązanie sieci wirtualnej w Azure Private DNS Zone obejmuje sieć VNet resolvera.'
          ]
        },
        {
          symptom: 'Miesięczny rachunek sieciowy AWS/Azure gwałtownie wzrósł po scentralizowaniu dostępu do S3/Storage i mikroserwisów między-AZ przez hub',
          causes: [
            'Prywatne podsieci kierują ruch S3/DynamoDB przez NAT Gateways lub NGFW w Inspection VPC zamiast darmowych Gateway VPC Endpoints dla S3/DynamoDB.',
            'Naliczane są opłaty między-AZ na TGW/vWAN za przetwarzanie danych, gdy warstwy aplikacji w AZ-a wywołują repliki baz danych w AZ-b przez centralny hub.'
          ],
          resolution: [
            'Podłącz S3 oraz DynamoDB Gateway VPC Endpoints (`$0/GB`) bezpośrednio do prywatnych tablic routingu podsieci spoke.',
            'Włącz preferencje routingu lokalnego w AZ / topology-aware endpoints oraz przeanalizuj VPC Flow Logs + Cost Explorer po metrykach `DataTransfer-Regional-Bytes` i `NatGateway-Bytes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak zapobiec pętli przekazywania DNS podczas łączenia AWS Route 53 Resolver z Azure DNS Private Resolver?',
          a: 'Nigdy nie konfiguruj wzajemnych reguł przekazywania dla tej samej domeny nadrzędnej (np. `corp.internal`) wskazujących na siebie nawzajem. Zamiast tego rozdziel autorytatywne przestrzenie nazw na rozłączne strefy potomne (`aws.corp.internal` hostowane w AWS Private Hosted Zones, `az.corp.internal` w Azure Private DNS Zones, `ad.corp.internal` lokalnie). Każdy resolver przekazuje wyłącznie strefy potomne, których nie posiada, w stronę Inbound Endpoint chmury będącej ich właścicielem.'
        },
        {
          q: 'Przejmujesz firmę używającą `10.50.0.0/16`, co koliduje z Twoim produkcyjnym AWS VPC. Jak zintegrować obciążenia bez re-adresacji IP?',
          a: 'Nie podpinaj kolidującego `10.50.0.0/16` bezpośrednio do głównej tablicy routingu Transit Gateway. Dla usług API TCP/HTTPS opublikuj serwisy przez AWS PrivateLink (Interface Endpoints), który natywnie ukrywa nakładanie się CIDR. Dla pełnego starszego ruchu L3 wstaw AWS Private NAT Gateway lub tranzytowy NGFW wykonujący Twice-NAT między `10.50.0.0/16` a unikalnymi, niekolidującymi adresami RFC 6598 (`100.64.x.x`).'
        },
        {
          q: 'Dlaczego dodanie S3 Gateway VPC Endpoint potrafi drastycznie obniżyć rachunki za AWS Transit Gateway i NAT Gateway?',
          a: 'Bez Gateway VPC Endpoint prywatne instancje łączące się z S3 podążają za trasą `0.0.0.0/0` przez NAT Gateways ($0.045/GB przetwarzania) albo przez Transit Gateway ($0.02/GB) do scentralizowanego Inspection VPC. Gateway VPC Endpoint wstrzykuje darmową trasę prefix-list AWS bezpośrednio do tablicy routingu VPC przy zerowej opłacie godzinowej i zerowej opłacie za każdy przesłany gigabajt.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: zaprojektowanie bezpętlowego multicloud Split-DNS i tabeli NAT dla nakładających się CIDR',
        objectives: [
          'Zmapować dokładne reguły Inbound/Outbound w Route 53 Resolver i Azure DNS Private Resolver dla odrębnych subdomen.',
          'Zaprojektować niekolidującą macierz adresacji RFC 6598 Twice-NAT / Private NAT oraz optymalizację FinOps dla S3.'
        ],
        steps: [
          'Rozrysuj macierz 3 domen DNS (`aws.corp.internal`, `az.corp.internal`, `onprem.corp`), wskazując dokładne adresy IP punktów Inbound/Outbound i weryfikując brak cyklicznych ścieżek przekazywania.',
          'Sprawdź składnię `aws route53resolver list-resolver-rules` oraz `az dns-resolver forwarding-rule list` w piaskownicy lub arkuszu roboczym.',
          'Przeprowadź audyt przykładowej tablicy routingu VPC i dodaj trasę S3 Gateway Endpoint przed `0.0.0.0/0 -> NAT/TGW`.',
          'Udokumentuj natychmiastowy krok rollbacku polegający na odpięciu reguły na wypadek wystąpienia burz zapytań rekurencyjnych.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 15: cloud-native / k8s-namespaces-veth-cni-paths
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-namespaces-veth-cni-paths',
    {
      title: 'Мережеві простори імен Linux, veth, мости, kube-proxy (iptables/IPVS) та шляхи пакетів Gateway API',
      overview: 'Мережа Kubernetes — це насамперед мережевий стек ядра Linux, оркестрований плагінами CNI та сервісними проксі. Кожен Pod отримує ізольований мережевий простір імен (`netns`), підключений до кореневого простору імен хоста через пару `veth`, об’єднану мостом (`cni0`) або маршрутизовану напряму (`/32` хост-маршрути). Старші інженери мають точно відстежувати шляхи пакетів для Pod-to-Pod, Pod-to-ClusterIP (`iptables` проти `IPVS` і `nftables`) та External-to-Gateway API (`HTTPRoute` / `Gateway`), розуміючи наслідки SNAT/conntrack і режими відмов `externalTrafficPolicy`.',
      keyConcepts: [
        {
          term: 'Мережеві простори імен (netns) і пари veth',
          detail: 'Кожен Pod володіє приватним Linux `netns` (виділеним через контейнер pause/infra) із власним `eth0`, IP, таблицею маршрутизації та хуками netfilter. Віртуальний Ethernet-кабель (`veth`) напряму з’єднує `eth0` всередині Pod із хостовим кінцем `vethXXXX` у кореневому просторі імен.'
        },
        {
          term: 'Міст Linux (cni0) проти маршрутизації L3 точка-точка через veth',
          detail: 'Мостові CNI підключають хостові кінці `veth` до спільного L2-моста (`cni0`), який виконує proxy ARP або слугує шлюзом за замовчуванням. Чисті L3 CNI (наприклад, нативний Calico) пропускають міст, призначають link-local MAC/proxy-ARP на хостовому `veth` і встановлюють `/32` хост-маршрути безпосередньо в кореневій таблиці маршрутизації.'
        },
        {
          term: 'kube-proxy: iptables проти IPVS і nftables',
          detail: 'Режим `iptables` послідовно перевіряє лінійні ланцюжки `KUBE-SERVICES` -> `KUBE-SVC-*` -> `KUBE-SEP-*` через `statistic --mode random` (лінійне зростання O(N); повільні оновлення при >5 000 Services). `IPVS` використовує хеш-таблиці ядра (пошук O(1), планувальники `rr`/`lc`/`sh`, фіктивний інтерфейс `kube-ipvs0` для прив’язки VIP). Режим `nftables` (GA у нових версіях K8s) замінює застарілі лінійні ланцюжки `iptables` індексованими картами та наборами.'
        },
        {
          term: 'externalTrafficPolicy: Cluster проти Local',
          detail: 'Режим `Cluster` (за замовчуванням) дозволяє будь-якому вузлу, що отримав трафік NodePort/LB, зробити DNAT на Pod на іншому вузлі — примусово застосовуючи `MASQUERADE` (SNAT), який приховує вихідний IP клієнта й додає зайвий міжвузловий стрибок. Режим `Local` пропускає SNAT і зберігає IP клієнта, але відкидає трафік на вузлах без готових локальних Pod — вимагаючи перевірок здоров’я на балансувальнику (`healthCheckNodePort`).'
        },
        {
          term: 'Gateway API (GatewayClass, Gateway, HTTPRoute, ReferenceGrant)',
          detail: 'Замінює монолітні анотації `Ingress` рольовими CRD: оператори кластера керують `GatewayClass` і `Gateway` (слухачі, TLS, прив’язки зовнішніх LB), команди застосунків керують `HTTPRoute`/`GRPCRoute`/`TCPRoute` (зважені канарейкові поділи, зіставлення заголовків), а `ReferenceGrant` явно авторизує посилання на бекенди в інших просторах імен.'
        }
      ],
      architectureDetails: [
        'Шлях Pod-to-Pod на одному вузлі проти міжвузлового: у межах одного вузла пакети виходять із Pod A `eth0` -> `vethA` -> кореневий `netns` хоста (L2-комутація моста `cni0` або пошук `/32` у хостовому FIB) -> `vethB` -> Pod B `eth0`. Міжвузлові пакети проходять ланцюжок `FORWARD` кореня хоста, маршрутизуються (нативний BGP) або інкапсулюються (VXLAN/Geneve/IPIP) через `eth0` до цільового вузла, декапсулюються та проходять через цільову пару `veth`.',
        'DNAT для Pod-to-Service (`ClusterIP`) і зворотний шлях через Conntrack: коли Pod A підключається до `10.96.0.10:443`, `PREROUTING` / `OUTPUT` перехоплює SYN перед маршрутизацією, обирає IP бекенд-пода `10.244.2.15:8443` через `KUBE-SEP-*` (або хеш IPVS) і зберігає трансляцію в `nf_conntrack`. Зворотний трафік повертається на вихідний вузол, знаходить запис conntrack у зворотному напрямку, знімає DNAT із `10.244.2.15` назад у `10.96.0.10` та повертається в Pod A.',
        'Потік трафіку Gateway API проти Ingress: зовнішній трафік надходить на зовнішній LoadBalancer VIP -> проксі площини даних Gateway (наприклад, Envoy/Cilium/NGINX Gateway Fabric) -> L7-термінація TLS / зіставлення `HTTPRoute` -> звертається безпосередньо до IP ендпоінтів Pod (`EndpointSlice`), оминаючи подвійний hairpin-стрибок `kube-proxy` при інтеграції з CNI.',
        'Передумови та попередження про операційний ризик: перед перемиканням `kube-proxy` між `iptables`, `ipvs` і `nftables` або зміною `externalTrafficPolicy` на `Local` для робочих Services перевірте наявність модулів ядра (`ip_vs`, `ip_vs_rr`, `nf_conntrack`), переконайтеся, що зовнішні хмарні чи апаратні LB опитують `healthCheckNodePort`, та послідовно дренуйте вузли. Переведення `externalTrafficPolicy` у `Local` на вузлі без локальних Pod бекенда миттєво обриває вхідні з’єднання на цьому вузлі; перемикання режиму `kube-proxy` на льоту осирочує активні записи conntrack/IPVS.',
        'Детермінований відкат (Rollback): зберігайте в Git попередній ConfigMap `kube-proxy` (`mode: "iptables"`), YAML `Service` (`externalTrafficPolicy: Cluster`) та знімок маніфесту `Ingress`. Щоб негайно повернутися до попереднього стану, виконайте `kubectl apply -f <baseline-service.yaml>` (або відновіть ConfigMap `kube-proxy` + `kubectl rollout restart ds/kube-proxy -n kube-system`) та очистьте застарілі прив’язки IPVS (`ipvsadm -C`), якщо відкочуєтеся з IPVS.'
      ],
      cliTitles: [
        'Інспекція Pod netns, пари veth, iptables/IPVS kube-proxy та Conntrack (лише діагностика)',
        'Gateway API (GatewayClass, Gateway, HTTPRoute, ReferenceGrant) + Service із Local-Traffic'
      ],
      comparisonTable: {
        title: 'Порівняння режимів пересилання kube-proxy та Gateway API',
        headers: ['Механізм', 'Складність пошуку', 'Поведінка Source IP / SNAT', 'Операційні обмеження'],
        rows: [
          [
            'kube-proxy iptables',
            'O(N) послідовне сканування ланцюжків',
            'MASQUERADE при Cluster externalTrafficPolicy; Local зберігає IP',
            'Повільне перезавантаження правил (>20 тис. правил), немає вбудованих health/canary L7'
          ],
          [
            'kube-proxy IPVS',
            'O(1) хеш-таблиця ядра',
            'Потребує фіктивний NIC `kube-ipvs0`; підтримує rr/lc/sh/sed',
            'Потребує модулі ядра `ip_vs`; для MetalLB L2 потрібен `strictARP: true`'
          ],
          [
            'kube-proxy nftables',
            'O(1) індексовані карти та набори',
            'Атомарні коміти правил без повного перезапису таблиць',
            'Потребує сучасне ядро (>=5.13) і підтримку GA в kube-proxy >=1.31'
          ],
          [
            'Gateway API (L7)',
            'Проксі L7-дерево + прямий EndpointSlice',
            'Проксі термінує TCP/TLS; додає `X-Forwarded-For` / `Forwarded`',
            'Міжпросторові бекенди суворо заблоковані без наявності `ReferenceGrant`'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перевірки здоров’я зовнішнього LoadBalancer проходять на 2 вузлах, але відмовляють на Node 3, викликаючи часткові таймаути при ввімкненому `externalTrafficPolicy: Local`',
          causes: [
            'На Node 3 наразі не запущено жодного готового (Ready) Pod для цього Service, тому `kube-proxy` відкидає трафік на Node 3 і закриває `healthCheckNodePort` (`10256`/порт).',
            'Вищестоящий апаратний або хмарний LoadBalancer досі опитує TCP/NodePort або не інтегрований із `healthCheckNodePort` і продовжує слати трафік на Node 3.'
          ],
          resolution: [
            'Перевірте `kubectl get endpointslices -l kubernetes.io/service-name=<svc>`, щоб побачити, на яких вузлах розміщені Ready-ендпоінти.',
            'Налаштуйте пробу здоров’я зовнішнього LoadBalancer на HTTP `/healthz` порту `.spec.healthCheckNodePort` сервісу (повертає 200 лише на вузлах із >=1 локальним Pod) або тимчасово поверніть `externalTrafficPolicy: Cluster`, одночасно налаштувавши DaemonSet/TopologySpreadConstraint.'
          ]
        },
        {
          symptom: 'Gateway API `HTTPRoute` показує `ResolvedRefs: False` (`RefNotPermitted`) при маршрутизації до Service в іншому просторі імен',
          causes: [
            'Gateway API за замовчуванням забороняє міжпросторові `backendRefs` як межу нульової довіри проти несанкціонованого перехоплення сервісів.',
            'У цільовому просторі імен Service (`app-payments`) відсутній або неправильно налаштований `ReferenceGrant`.'
          ],
          resolution: [
            'Виконайте `kubectl describe httproute <name> -n <gw-ns>` і перевірте `.status.parents[].conditions` на наявність `RefNotPermitted`.',
            'Створіть `ReferenceGrant` усередині цільового простору імен Service із явним переліком вихідного простору імен `HTTPRoute` та імені Service.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зміна Kubernetes LoadBalancer Service із `externalTrafficPolicy: Cluster` на `Local` зберігає вихідну IP клієнта і який режим відмови це вводить?',
          a: 'У режимі `Cluster` будь-який вузол може прийняти зовнішній трафік і переслати його кластером до Pod на іншому вузлі, що змушує `kube-proxy` застосувати `MASQUERADE` (SNAT), аби зворотні пакети повернулися через вхідний вузол для зняття DNAT. У режимі `Local` вузол пересилає трафік лише до Pod, запущених локально на тому самому вузлі, що усуває міжвузлові стрибки та SNAT — тож Pod бачить реальний IP клієнта. Компроміс полягає в тому, що вузли з нулем локальних Pod мовчки відкидають трафік, якщо зовнішній LoadBalancer не опитує `healthCheckNodePort` і не виводить порожні вузли з ротації, а при нерівномірному плануванні Pod виникає перекіс навантаження.'
        },
        {
          q: 'Як режим IPVS у `kube-proxy` обробляє маршрутизацію ClusterIP інакше, ніж режим `iptables`, і чому це важливо на масштабі?',
          a: 'Режим `iptables` послідовно переглядає лінійні ланцюжки для кожного пакета (`O(N)` правил на всі Services), а оновлення одного Service змушує `iptables-restore` заблокувати й перезаписати всю таблицю NAT — спричиняючи багатосекундні піки CPU при >5 000 Services. IPVS прив’язує всі ClusterIP до фіктивного інтерфейсу `kube-ipvs0`, щоб ядро локально спрямовувало їх у хеш-таблиці IPVS (пошук `O(1)` незалежно від кількості Services) із вбудованими алгоритмами балансування (`rr`, `lc`, `sh`).'
        },
        {
          q: 'Поясніть безпекове та операційне призначення `ReferenceGrant` у Kubernetes Gateway API.',
          a: 'У застарілому `Ingress` загальнокластерна маршрутизація могла ненавмисно виставити Services між просторами імен або порушити ізоляцію RBAC. Gateway API розділяє інфраструктуру (`Gateway`) та маршрутизацію (`HTTPRoute`) і запроваджує сувору межу між просторами імен: `HTTPRoute` у просторі імен A не може направляти трафік до `Service` (або підключати TLS `Secret`) у просторі імен B, доки власник простору імен B явно не створить `ReferenceGrant`, що дозволяє цей конкретний вид, групу та вихідний простір імен.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: трасування пакета Pod-to-ClusterIP через netns, veth, Conntrack і Gateway API',
        objectives: [
          'Зіставити інтерфейс `eth0` живого Pod через `iflink` із його хостовим інтерфейсом `veth` та простежити запис DNAT у conntrack для ClusterIP Service.',
          'Перевірити міжпросторову ізоляцію Gateway API, спостерігаючи `RefNotPermitted` до застосування `ReferenceGrant`.'
        ],
        steps: [
          'В одноразовому кластері Kind/k3s розгорніть два тестові Pod і ClusterIP Service; скористайтеся `nsenter` і `cat /sys/class/net/eth0/iflink`, щоб знайти хостові інтерфейси `veth`.',
          'Ініціюйте постійне TCP-з’єднання (`nc`/`curl`) до ClusterIP і запустіть `conntrack -L` (або `ipvsadm -Ln`) на робочому вузлі, щоб побачити трансляцію прямого та зворотного кортежів.',
          'Розгорніть `Gateway` + `HTTPRoute` із посиланням на Service в іншому просторі імен без `ReferenceGrant`, переконайтеся в `ResolvedRefs: False`, а потім застосуйте `ReferenceGrant` і перевірте HTTP 200.',
          'Виконайте відкат, видаливши тестові простори імен та відновивши типові маніфести.'
        ]
      }
    },
    {
      title: 'Linuksowe przestrzenie nazw, veth, mostki, kube-proxy (iptables/IPVS) i ścieżki pakietów Gateway API',
      overview: 'Sieć w Kubernetes to w gruncie rzeczy obsługa sieci jądra Linux orkiestrowana przez wtyczki CNI i proxy usługowe. Każdy Pod otrzymuje odizolowaną przestrzeń nazw sieci (`netns`) podpiętą do głównej przestrzeni nazw hosta przez parę `veth`, zmostkowaną (`cni0`) lub trasowaną bezpośrednio (trasy hostowe `/32`). Starsi inżynierowie muszą dokładnie śledzić ścieżki pakietów dla Pod-to-Pod, Pod-to-ClusterIP (`iptables` vs `IPVS` vs `nftables`) i External-to-Gateway API (`HTTPRoute` / `Gateway`), rozumiejąc konsekwencje SNAT/conntrack oraz tryby awarii `externalTrafficPolicy`.',
      keyConcepts: [
        {
          term: 'Przestrzenie nazw sieci (netns) i pary veth',
          detail: 'Każdy Pod ma prywatny linuksowy `netns` (przydzielany przez kontener pause/infra) zawierający własne `eth0`, adres IP, tablicę routingu i haki netfilter. Wirtualny kabel Ethernet (`veth`) łączy `eth0` wewnątrz Poda bezpośrednio z odpowiednikiem `vethXXXX` w głównej przestrzeni nazw hosta.'
        },
        {
          term: 'Mostek Linux (cni0) vs routing L3 punkt-punkt po veth',
          detail: 'Wtyczki CNI oparte na mostku podpinają końcówki `veth` hosta do wspólnego mostka L2 (`cni0`), który wykonuje proxy ARP lub działa jako brama domyślna. Czyste L3 CNI (np. natywne Calico) omijają mostek, przypisują link-local MAC/proxy-ARP na `veth` hosta i instalują trasy hostowe `/32` bezpośrednio w głównej tablicy routingu.'
        },
        {
          term: 'kube-proxy: iptables vs IPVS vs nftables',
          detail: 'Tryb `iptables` ocenia liniowo łańcuchy `KUBE-SERVICES` -> `KUBE-SVC-*` -> `KUBE-SEP-*` używając `statistic --mode random` (wzrost reguł O(N); wolne przeładowania przy >5 000 Services). `IPVS` wykorzystuje tablice haszujące jądra (wyszukiwanie O(1), planiści `rr`/`lc`/`sh`, wirtualny interfejs `kube-ipvs0` do wiązania VIP). Tryb `nftables` (GA w nowszych wersjach K8s) zastępuje przestarzałe liniowe łańcuchy `iptables` indeksowanymi mapami i zbiorami.'
        },
        {
          term: 'externalTrafficPolicy: Cluster vs Local',
          detail: 'Tryb `Cluster` (domyślny) pozwala dowolnemu węzłowi odbierającemu ruch NodePort/LB wykonać DNAT do Poda na innym węźle — wymuszając `MASQUERADE` (SNAT), co ukrywa źródłowe IP klienta i dodaje dodatkowy przeskok między węzłami. Tryb `Local` pomija SNAT i zachowuje IP klienta, lecz porzuca ruch na węzłach bez gotowych lokalnych Podów — wymagając sond zdrowia po stronie load balancera (`healthCheckNodePort`).'
        },
        {
          term: 'Gateway API (GatewayClass, Gateway, HTTPRoute, ReferenceGrant)',
          detail: 'Zastępuje monolityczne adnotacje `Ingress` zasobami CRD zorientowanymi na role: operatorzy klastra zarządzają `GatewayClass` i `Gateway` (listenery, TLS, powiązania zewnętrznych LB), zespoły aplikacyjne zarządzają `HTTPRoute`/`GRPCRoute`/`TCPRoute` (ważony podział canary, dopasowanie nagłówków), a `ReferenceGrant` jawnie autoryzuje odwołania do backendów między przestrzeniami nazw.'
        }
      ],
      architectureDetails: [
        'Ścieżka Pod-to-Pod na tym samym węźle vs między węzłami: na tym samym węźle pakiety wychodzą z `eth0` Poda A -> `vethA` -> główny `netns` hosta (przełącznik L2 `cni0` lub przeszukanie trasy `/32` w FIB hosta) -> `vethB` -> `eth0` Poda B. Pakiety międzywęzłowe przechodzą przez łańcuch `FORWARD` głównego `netns`, są trasowane (natywny BGP) lub enkapsulowane (VXLAN/Geneve/IPIP) przez `eth0` do węzła docelowego, dekapsulowane i trafiają do docelowej pary `veth`.',
        'DNAT dla Pod-to-Service (`ClusterIP`) i ścieżka powrotna Conntrack: gdy Pod A łączy się z `10.96.0.10:443`, `PREROUTING` / `OUTPUT` przechwytuje SYN przed routingiem, wybiera IP backendowego Poda `10.244.2.15:8443` przez `KUBE-SEP-*` (lub hasz IPVS) i zapisuje translację w `nf_conntrack`. Ruch powrotny wraca na węzeł źródłowy, dopasowuje wpis conntrack w drugą stronę, zdejmuje DNAT z `10.244.2.15` z powrotem na `10.96.0.10` i wraca do Poda A.',
        'Przepływ ruchu Gateway API vs Ingress: ruch zewnętrzny trafia na zewnętrzny VIP LoadBalancera -> proxy płaszczyzny danych Gateway (np. Envoy/Cilium/NGINX Gateway Fabric) -> terminacja TLS L7 / dopasowanie `HTTPRoute` -> kieruje bezpośrednio na adresy IP endpointów Podów (`EndpointSlice`), omijając podwójny przeskok hairpin `kube-proxy` przy integracji z CNI.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed przełączeniem `kube-proxy` między `iptables`, `ipvs` i `nftables` albo zmianą `externalTrafficPolicy` na `Local` dla działających Services sprawdź moduły jądra (`ip_vs`, `ip_vs_rr`, `nf_conntrack`), upewnij się, że zewnętrzne load balancery chmurowe/sprzętowe sondują `healthCheckNodePort` i kolejno opróżniaj (drain) węzły. Zmiana `externalTrafficPolicy` na `Local` na węźle bez lokalnych Podów backendu natychmiast zrywa ruch przychodzący na tym węźle; zmiana trybu `kube-proxy` w locie osieraca aktywne wpisy conntrack/IPVS.',
        'Deterministyczny rollback: utrzymuj w Git poprzednią ConfigMap `kube-proxy` (`mode: "iptables"`), YAML `Service` (`externalTrafficPolicy: Cluster`) oraz migawkę manifestu `Ingress`. Aby natychmiast przywrócić stan, wykonaj `kubectl apply -f <baseline-service.yaml>` (lub przywróć ConfigMap `kube-proxy` + `kubectl rollout restart ds/kube-proxy -n kube-system`) i wyczyść zaległe powiązania IPVS (`ipvsadm -C`), jeśli wycofujesz się z IPVS.'
      ],
      cliTitles: [
        'Inspekcja Pod netns, pary veth, iptables/IPVS kube-proxy oraz Conntrack (wyłącznie diagnostyka)',
        'Gateway API (GatewayClass, Gateway, HTTPRoute, ReferenceGrant) + Service z Local-Traffic'
      ],
      comparisonTable: {
        title: 'Porównanie trybów przekazywania kube-proxy i Gateway API',
        headers: ['Mechanizm', 'Złożoność wyszukiwania', 'Zachowanie Source IP / SNAT', 'Zastrzeżenia operacyjne'],
        rows: [
          [
            'kube-proxy iptables',
            'O(N) sekwencyjne skanowanie łańcuchów',
            'MASQUERADE przy Cluster externalTrafficPolicy; Local zachowuje IP',
            'Wolne przeładowania reguł (>20 tys. reguł), brak wbudowanych health/canary L7'
          ],
          [
            'kube-proxy IPVS',
            'O(1) tablica haszująca jądra',
            'Wymaga fikcyjnego NIC `kube-ipvs0`; wspiera rr/lc/sh/sed',
            'Wymaga modułów jądra `ip_vs`; dla MetalLB L2 potrzebne `strictARP: true`'
          ],
          [
            'kube-proxy nftables',
            'O(1) indeksowane mapy i zbiory',
            'Atomowe zatwierdzanie reguł bez przepisywania całej tablicy',
            'Wymaga nowoczesnego jądra (>=5.13) i wsparcia GA w kube-proxy >=1.31'
          ],
          [
            'Gateway API (L7)',
            'Drzewo L7 proxy + bezpośredni EndpointSlice',
            'Proxy terminuje TCP/TLS; wstrzykuje `X-Forwarded-For` / `Forwarded`',
            'Backendy między przestrzeniami nazw ściśle blokowane bez `ReferenceGrant`'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Testy kondycji zewnętrznego LoadBalancera przechodzą na 2 węzłach, ale zawodzą na Node 3, wywołując częściowe timeouty przy włączonym `externalTrafficPolicy: Local`',
          causes: [
            'Na Node 3 nie działa obecnie żaden gotowy Pod tego Service, więc `kube-proxy` odrzuca ruch trafiający na Node 3 i zamyka `healthCheckNodePort` (`10256`/port).',
            'Nadrzędny LoadBalancer sprzętowy lub chmurowy nadal sonduje TCP/NodePort lub nie ma integracji z `healthCheckNodePort` i dalej kieruje ruch na Node 3.'
          ],
          resolution: [
            'Sprawdź `kubectl get endpointslices -l kubernetes.io/service-name=<svc>`, aby potwierdzić, które węzły utrzymują gotowe endpointy.',
            'Skonfiguruj sondę zdrowia zewnętrznego LoadBalancera na endpoint HTTP `/healthz` portu `.spec.healthCheckNodePort` usługi (zwraca 200 tylko na węzłach z >=1 lokalnym Podem) lub tymczasowo przywróć `externalTrafficPolicy: Cluster` na czas wdrożenia DaemonSet/TopologySpreadConstraint.'
          ]
        },
        {
          symptom: 'Gateway API `HTTPRoute` pokazuje `ResolvedRefs: False` (`RefNotPermitted`) podczas kierowania ruchu do Service w innej przestrzeni nazw',
          causes: [
            'Gateway API domyślnie zabrania między-namespace’owych `backendRefs` jako granicy zero-trust chroniącej przed nieautoryzowanym przejęciem usług.',
            'W docelowej przestrzeni nazw Service (`app-payments`) brakuje lub błędnie określono zakres obiektu `ReferenceGrant`.'
          ],
          resolution: [
            'Wykonaj `kubectl describe httproute <name> -n <gw-ns>` i sprawdź `.status.parents[].conditions` pod kątem `RefNotPermitted`.',
            'Utwórz `ReferenceGrant` wewnątrz docelowej przestrzeni nazw Service, wymieniając jawnie źródłową przestrzeń nazw `HTTPRoute` i nazwę Service.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zmiana Kubernetes LoadBalancer Service z `externalTrafficPolicy: Cluster` na `Local` zachowuje źródłowe IP klienta i jaki tryb awarii wprowadza?',
          a: 'W trybie `Cluster` każdy węzeł może odebrać ruch zewnętrzny i przekazać go po klastrze do Poda na innym węźle, wymuszając na `kube-proxy` zastosowanie `MASQUERADE` (SNAT), aby pakiety powrotne wróciły przez węzeł wejściowy w celu cofnięcia DNAT. W trybie `Local` węzły przekazują ruch wyłącznie do Podów działających lokalnie na tym samym węźle, eliminując przeskoki między węzłami i SNAT, dzięki czemu Pod widzi prawdziwe IP klienta. Kompromisem jest to, że węzły z zerową liczbą lokalnych Podów po cichu porzucają ruch, jeśli nadrzędny LoadBalancer nie sonduje `healthCheckNodePort` i nie wyłącza pustych węzłów z rotacji, a przy nierównomiernym rozmieszczeniu Podów pojawia się przechył ruchu.'
        },
        {
          q: 'W jaki sposób tryb IPVS w `kube-proxy` obsługuje routing ClusterIP inaczej niż tryb `iptables` i dlaczego ma to znaczenie w skali?',
          a: 'Tryb `iptables` przechodzi sekwencyjnie przez liniowe łańcuchy dla każdego pakietu (`O(N)` reguł w ramach wszystkich Services), a aktualizacja pojedynczego Service wymusza na `iptables-restore` zablokowanie i przepisanie całej tablicy NAT — powodując wielosekundowe skoki CPU powyżej ok. 5 000 Services. IPVS wiąże wszystkie ClusterIP z wirtualnym interfejsem `kube-ipvs0`, aby jądro kierowało je lokalnie do tablic haszujących IPVS (wyszukiwanie `O(1)` niezależne od liczby Services) z natywnymi algorytmami równoważenia (`rr`, `lc`, `sh`).'
        },
        {
          q: 'Wyjaśnij cel bezpieczeństwa i operacyjny zasobu `ReferenceGrant` w Kubernetes Gateway API.',
          a: 'W starszym `Ingress` routing obejmujący cały klaster mógł przypadkowo wystawiać Services między przestrzeniami nazw lub naruszać izolację RBAC. Gateway API rozdziela infrastrukturę (`Gateway`) od routingu (`HTTPRoute`) i wymusza ścisłą granicę między przestrzeniami nazw: `HTTPRoute` w przestrzeni nazw A nie może kierować ruchu do `Service` (ani podpiąć `Secret` TLS) z przestrzeni nazw B, dopóki właściciel przestrzeni nazw B jawnie nie utworzy `ReferenceGrant` zezwalającego na ten dokładny rodzaj, grupę i źródłową przestrzeń nazw.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: prześledzenie pakietu Pod-to-ClusterIP przez netns, veth, Conntrack i Gateway API',
        objectives: [
          'Zmapować interfejs `eth0` żywego Poda przez `iflink` na jego interfejs `veth` na hoście i prześledzić wpis DNAT w conntrack dla usługi ClusterIP Service.',
          'Zwalidować izolację między przestrzeniami nazw w Gateway API, obserwując `RefNotPermitted` przed zastosowaniem `ReferenceGrant`.'
        ],
        steps: [
          'W jednorazowym klastrze Kind/k3s wdróż dwa testowe Pody oraz ClusterIP Service; użyj `nsenter` i `cat /sys/class/net/eth0/iflink`, by odnaleźć interfejsy `veth` na hoście.',
          'Nawiąż trwałe połączenie TCP (`nc`/`curl`) do ClusterIP i uruchom `conntrack -L` (lub `ipvsadm -Ln`) na węźle roboczym, aby zaobserwować translację krotki oryginalnej i zwrotnej.',
          'Wdróż `Gateway` + `HTTPRoute` wskazujące na Service w osobnej przestrzeni nazw bez `ReferenceGrant`, potwierdź `ResolvedRefs: False`, a następnie zastosuj `ReferenceGrant` i zweryfikuj HTTP 200.',
          'Wycofaj zmiany, usuwając testowe przestrzenie nazw i przywracając domyślne manifesty.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 16: cloud-native / k8s-cilium-ebpf-bgp-hubble
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-cilium-ebpf-bgp-hubble',
    {
      title: 'Площина даних Cilium eBPF, політики за ідентичністю, BGP Control Plane і Hubble',
      overview: 'Cilium замінює застарілі вузькі місця `iptables`/conntrack скомпільованим байт-кодом eBPF, прикріпленим безпосередньо до хуків сокетів Linux (`sockops`/`connect`), `tc` (Traffic Control) та XDP. Відокремлюючи застосування політик безпеки від мінливих IP-адрес Pod за допомогою числових тегів `CiliumIdentity`, вбудовуючи нативний піринг BGP Control Plane із ToR-комутаторами та передаючи телеметрію L3/L4/L7 через Hubble, Cilium перетворює мережу Kubernetes на детерміновану, спостережувану хмарно-нативну фабрику.',
      keyConcepts: [
        {
          term: 'Хуки eBPF: Socket-LB, tc і XDP',
          detail: 'Балансування на рівні сокетів (Socket-level LB) перехоплює `connect()`/`sendmsg()` у просторі імен клієнтського Pod і переписує IP/порт призначення прямо на бекенд-Pod ще до проходження пакетів або netfilter. Хук `tc` (`bpf_lxc`) обробляє маршрутизацію та політики входу/виходу для кожного Pod; `XDP` відкидає заблоковані пакети або виконує DSR/LB на драйвері NIC ще до виділення `sk_buff`.'
        },
        {
          term: 'Примус політик на основі ідентичності (CiliumIdentity)',
          detail: 'Замість перекомпіляції тисяч IP-правил `iptables` при кожному автомасштабуванні Pod, Cilium хешує мітки Pod (`app=api,env=prod`) у загальнокластерне ціле число `CiliumIdentity` (що зберігається в BPF-картах `ipcache`). Перевірка політики виконує хеш-пошук O(1) у BPF за кортежем `(src_identity, dst_identity, port/proto)`.'
        },
        {
          term: 'Політики L7 через Envoy та DNS-обізнаний `toFQDNs`',
          detail: 'Правила L3/L4 працюють суто в eBPF у ядрі. Коли `CiliumNetworkPolicy` вказує шляхи HTTP, методи gRPC або топіки Kafka, Cilium прозоро перенаправляє відповідні сокети через eBPF (`tproxy`) до локального на вузлі проксі Envoy. `toFQDNs` перехоплює відповіді DNS, щоб динамічно додавати розв’язані IP до білого списку в BPF `ipcache`.'
        },
        {
          term: 'Cilium BGP Control Plane (вихідні оголошення та `v2alpha1` -> `v2` GA)',
          detail: '`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig` та `CiliumBGPAdvertisement` (`cilium.io/v2alpha1` у Cilium `1.16`, переведені в `cilium.io/v2` у `1.17+`; `CiliumLoadBalancerIPPool` залишається `v2alpha1`) запускають вбудованого GoBGP-спікера всередині `cilium-agent` для оголошення Pod CIDR вузлів і `LoadBalancerIPPool` VIP назовні на ToR-комутатори. Контролер НЕ програмує таблицю маршрутизації вузла отриманими BGP-маршрутами, а open-source Cilium не має нативного BFD.'
        },
        {
          term: 'Спостережуваність Hubble і телеметрія причин скидання',
          detail: 'Hubble підключається безпосередньо до кільцевих буферів eBPF у Cilium (`perf`/`ringbuf`), збагачуючи кожен потік іменами Kubernetes Pod, просторами імен, `CiliumIdentity`, L7-кодами/затримками HTTP та точними вердиктами скидання (`Policy denied`, `Unsupported L3 protocol`, `CT: Map insertion failed`) без накладних витрат `tcpdump`.'
        }
      ],
      architectureDetails: [
        'Заміна `kube-proxy` (`kubeProxyReplacement=true`) і DSR: Cilium зберігає Services та бекенди в BPF-картах `cilium_lb4_services_v2` / `cilium_lb4_backends_v3`. Для зовнішнього вхідного трафіку LoadBalancer/NodePort Cilium може працювати в режимі `SNAT` (за замовчуванням, симетричне повернення) або `DSR` (Direct Server Return: вузол кодує IP клієнта в IP-опціях/Geneve/IPIP-заголовку, щоб бекенд-вузол відповідав клієнту напряму, подвоюючи ефективність виходу — за умови, що фізичні ToR-комутатори пропускають асиметричне повернення з вихідним VIP без скидань uRPF).',
        'Архітектура фабрики з нативною маршрутизацією BGP: при `routingMode: native` і `autoDirectNodeRoutes: true` (суміжність L2) або BGP-пірингу з ToR-комутаторами (L3 leaf-spine) пакети виходять із `eth0` Pod -> `tc` eBPF -> NIC хоста напряму у фізичну мережу без зовнішніх тунельних заголовків. Оголошення BGP використовують селектори `CiliumBGPAdvertisement` для експорту Pod CIDR та `/32` `LoadBalancerIPPool` VIP.',
        'Передумови та попередження про операційний ризик: повна `kubeProxyReplacement` вимагає ядра Linux >= 5.10 (для стабільності BBR/netkit/socket-LB рекомендовано 5.15+) та змонтованої `bpffs` (`/sys/fs/bpf`). Перемикання `policyEnforcementMode` у `always` або застосування `default-deny` `CiliumNetworkPolicy` без явного дозволу `kube-dns` (`UDP/TCP 53`) і CIDR перевірок здоров’я миттєво ламає виявлення сервісів у кластері. Оголошення Pod CIDR по BGP без лімітів prefix-list на ToR або валідації `local-as` може викликати витоки маршрутів BGP чи асиметричні чорні діри, якщо на вищестоящих SVI ToR увімкнено `strict` uRPF.',
        'Детермінований відкат (Rollback): перевіряйте політики в режимі аудиту через `cilium-dbg config set PolicyAuditMode true` (або анотацію аудиту рівня політики), щоб фіксувати скидання в Hubble без блокування трафіку. Щоб негайно прибрати помилкову `CiliumNetworkPolicy` чи оголошення BGP, виконайте `kubectl delete cnp <name> -n <ns>` або видаліть CR `CiliumBGPAdvertisement`; для безпечного відкату оновлення Cilium через Helm застосуйте `helm rollback cilium <prev-rev> -n kube-system`, тримаючи резервний маніфест DaemonSet `kube-proxy`.'
      ],
      cliTitles: [
        'Cilium BGP Control Plane v2 + Identity- та DNS-обізнана CiliumNetworkPolicy',
        'Діагностика BPF-карт Cilium, пірингу BGP та скидань потоків у Hubble'
      ],
      comparisonTable: {
        title: 'Застарілий kube-proxy + Calico iptables проти площини даних Cilium eBPF',
        headers: ['Вимір', 'Застарілий kube-proxy (iptables)', 'Cilium eBPF (kubeProxyReplacement=true)'],
        rows: [
          [
            'Пошук Service LB',
            'O(N) прохід ланцюжків netfilter у PREROUTING/OUTPUT',
            'O(1) пошук у BPF-хеші на хуку сокета `connect()` або `tc`'
          ],
          [
            'Модель політик',
            'Правила IP-set / iptables переписуються при змінах IP Pod',
            'Числовий `CiliumIdentity`, відображений на мітки Pod в `ipcache`'
          ],
          [
            'Видимість та політики L7',
            'Потребує окремої sidecar-сітки (Istio/Envoy на кожен Pod)',
            'Локальний на вузлі Envoy викликається вибірково через eBPF + потоки Hubble L7'
          ],
          [
            'Інтеграція BGP',
            'Зовнішній MetalLB або демон Calico BIRD',
            'Вбудовані CRD BGP Control Plane v2 всередині `cilium-agent`'
          ],
          [
            'Діагностика скидань',
            '`iptables -j LOG` / ручний `tcpdump` на інтерфейсах veth',
            'Структурований `hubble observe --verdict DROPPED` із контекстом Pod/DNS'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pod перестають розв’язувати зовнішній DNS або досягати `api.stripe.com` одразу після застосування `CiliumNetworkPolicy` із `toFQDNs`',
          causes: [
            'Політика дозволила `toFQDNs` на TCP/443, але забула явне правило `toPorts` для інспекції DNS (`rules.dns`) на UDP/53 до `kube-dns` — без перехоплення L7 DNS-проксі Cilium ніколи не вивчає розв’язані IP у `ipcache`.',
            'Або застосунок кешує результати DNS довше за `tofqdns-min-ttl` у Cilium DNS чи підключається за старим IP до запиту до CoreDNS.'
          ],
          resolution: [
            'Запустіть `hubble observe --namespace <ns> --verdict DROPPED`, щоб підтвердити, чи заблоковано UDP/53, чи TCP/443.',
            'Переконайтеся, що вихідне правило до `kube-dns` містить `rules: dns: [{ matchPattern: "..." }]`, щоб DNS-проксі Cilium заповнював `fqdn cache`, і перевірте `cilium-dbg fqdn cache list` усередині агента вузла.'
          ]
        },
        {
          symptom: 'Зовнішній LoadBalancer VIP, оголошений через Cilium BGP, доходить до вузла, але зворотні пакети губляться або йдуть асиметрично через ToR-комутатори в режимі DSR',
          causes: [
            'SVI фізичних ToR-комутаторів застосовують `strict` uRPF (Unicast Reverse Path Forwarding), відкидаючи зворотні пакети DSR із джерелом VIP, якщо маршрут VIP вказує на іншого учасника ECMP або відсутній у цьому SVI VRF.',
            'Параметр `gracefulRestart` BGP-піра або селектор `CiliumBGPAdvertisement` пропустив мітку `LoadBalancerIPPool`.'
          ],
          resolution: [
            'Перевірте, що `cilium bgp routes advertised ipv4 unicast` показує `/32` VIP з усіх вузлів, які розміщують готові бекенд-Pod.',
            'Переконайтеся, що ToR-комутатори використовують `loose` uRPF (або вимкніть strict uRPF на транзитних VLAN Kubernetes), або перемкніть `loadBalancer.mode` Cilium назад у `snat` на час перевірки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як балансування навантаження на рівні сокетів (socket-level LB) у Cilium усуває накладні витрати `kube-proxy` iptables для трафіку Pod-to-ClusterIP?',
          a: 'Cilium прикріплює програму eBPF до сокет-хуків Linux cgroup (`connect()`, `sendmsg()`, `recvmsg()`). Коли клієнтський застосунок викликає `connect(10.96.0.10:443)`, eBPF перехоплює системний виклик усередині контексту клієнтського Pod, виконує пошук O(1) у BPF хеш-картах `cilium_lb4_services_v2` / `backends` і переписує призначення прямо на здоровий IP бекенд-Pod (`10.244.3.19:8443`) ще до того, як ядро виділить `sk_buff` чи пройде ланцюжки `tc`/`netfilter` — повністю усуваючи по-пакетний DNAT.'
        },
        {
          q: 'Чому примус безпеки Cilium стійкий до швидкого автомасштабування Pod порівняно з традиційними CNI на базі IP і `iptables`?',
          a: 'IP-орієнтовані CNI змушені заново рендерити й атомарно перезавантажувати ланцюжки фаєрволу на вузлах щоразу, коли Pod запускаються або завершуються з новими IP. Cilium призначає кожному унікальному набору значущих для безпеки міток числову ідентичність `CiliumIdentity`. Коли масштабуються 500 реплік, вони поділяють один і той самий `CiliumIdentity`, тож оновлюється лише легка BPF-карта відповідності IP-до-ідентичності `ipcache` без жодного переписування правил політики.'
        },
        {
          q: 'Під час розслідування скинутого з’єднання за допомогою Hubble, чим `hubble observe` кращий за запуск `tcpdump` на робочому вузлі?',
          a: 'Запуск `tcpdump` показує лише сирі заголовки L2/L3/L4 без ідентичності Kubernetes Pod, контексту правила політики або підсистеми eBPF, що відхилила кадр. Hubble читає дані безпосередньо з кільцевих буферів подій eBPF у Cilium, пов’язуючи кожен кадр із іменами Pod джерела й призначення, просторами імен, числовим `CiliumIdentity`, метаданими L7 HTTP/DNS і точною причиною вердикту (наприклад, `Policy denied` або `CT: Map insertion failed`).'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: застосування політик за ідентичністю та DNS і трасування скидань через Hubble',
        objectives: [
          'Розгорнути Cilium із увімкненим Hubble в ізольованому лабораторному кластері та оглянути призначення `CiliumIdentity`.',
          'Перевірити спрацювання L3/L4/DNS `CiliumNetworkPolicy` за допомогою `hubble observe --verdict DROPPED`.'
        ],
        steps: [
          'Встановіть Cilium в одноразовому кластері Kind/k3d із параметрами `--set hubble.enabled=true --set hubble.relay.enabled=true` і виконайте `cilium status`.',
          'Розгорніть клієнтський Pod та бекенд-Pod NGINX; виконайте `cilium-dbg identity list` і `cilium-dbg endpoint list`, щоб зіставити мітки Pod із числовими ідентичностями.',
          'Застосуйте `CiliumNetworkPolicy`, що дозволяє лише HTTP `GET /health` через L7-правила Envoy (або DNS `toFQDNs`), протестуйте `POST` / недозволені шляхи та зафіксуйте точну подію drop/deny у `hubble observe`.',
          'Виконайте відкат, видаливши `CiliumNetworkPolicy`, та підтвердьте відновлення необмеженої зв’язності.'
        ]
      }
    },
    {
      title: 'Płaszczyzna danych Cilium eBPF, polityki oparte na tożsamości, BGP Control Plane i Hubble',
      overview: 'Cilium zastępuje przestarzałe wąskie gardła `iptables`/conntrack skompilowanym kodem bajtowym eBPF podpinanym bezpośrednio pod haki gniazd Linuksa (`sockops`/`connect`), `tc` (Traffic Control) i XDP. Oddzielając egzekwowanie zabezpieczeń od ulotnych adresów IP Podów poprzez numeryczne znaczniki `CiliumIdentity`, integrując natywny peering BGP Control Plane z przełącznikami ToR oraz strumieniując telemetrię L3/L4/L7 przez Hubble, Cilium zamienia sieć Kubernetes w deterministyczną, obserwowalną fabrykę cloud-native.',
      keyConcepts: [
        {
          term: 'Haki eBPF: Socket-LB, tc i XDP',
          detail: 'Równoważenie ruchu na poziomie gniazd przechwytuje `connect()`/`sendmsg()` w przestrzeni nazw Poda klienta i przepisuje docelowe IP/port bezpośrednio na backendowy Pod jeszcze przed przejściem pakietu czy netfiltra. `tc` (`bpf_lxc`) obsługuje routing i polityki wejścia/wyjścia dla każdego Poda; `XDP` porzuca zablokowane pakiety lub wykonuje DSR/LB w sterowniku NIC przed alokacją `sk_buff`.'
        },
        {
          term: 'Egzekwowanie oparte na tożsamości (CiliumIdentity)',
          detail: 'Zamiast kompilować tysiące reguł IP `iptables` przy każdym autoskalowaniu Podów, Cilium haszuje etykiety Podów (`app=api,env=prod`) na ogólnoklastrową liczbę całkowitą `CiliumIdentity` (przechowywaną w mapach BPF `ipcache`). Kontrola polityk wykonuje wyszukiwanie w tablicy haszującej BPF w czasie O(1) po krotce `(src_identity, dst_identity, port/proto)`.'
        },
        {
          term: 'Polityka L7 przez Envoy oraz świadome DNS `toFQDNs`',
          detail: 'Reguły L3/L4 działają wyłącznie w kernelowym eBPF. Gdy `CiliumNetworkPolicy` określa ścieżki HTTP, metody gRPC lub tematy Kafka, Cilium przezroczyście przekierowuje pasujące gniazda przez eBPF (`tproxy`) do lokalnego na węźle proxy Envoy. `toFQDNs` przechwytuje odpowiedzi DNS, by dynamicznie dodawać rozwiązane adresy IP do białej listy w BPF `ipcache`.'
        },
        {
          term: 'Cilium BGP Control Plane (wychodzące ogłoszenia i `v2alpha1` -> `v2` GA)',
          detail: '`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig` i `CiliumBGPAdvertisement` (`cilium.io/v2alpha1` w Cilium `1.16`, awansowane do `cilium.io/v2` w `1.17+`; `CiliumLoadBalancerIPPool` pozostaje `v2alpha1`) uruchamiają wbudowanego mówcę GoBGP wewnątrz `cilium-agent` do ogłaszania Pod CIDR węzłów oraz VIP-ów `LoadBalancerIPPool` na przełączniki ToR. Kontroler NIE programuje tablicy routingu węzła odebranymi trasami BGP, a open-source Cilium nie posiada natywnego BFD.'
        },
        {
          term: 'Obserwowalność Hubble i telemetria przyczyn odrzuceń',
          detail: 'Hubble wpina się bezpośrednio w bufory pierścieniowe eBPF Cilium (`perf`/`ringbuf`), wzbogacając każdy przepływ o nazwy Kubernetes Pod, przestrzenie nazw, `CiliumIdentity`, kody/opóźnienia L7 HTTP i dokładne werdykty odrzuceń (`Policy denied`, `Unsupported L3 protocol`, `CT: Map insertion failed`) bez narzutu `tcpdump`.'
        }
      ],
      architectureDetails: [
        'Zastąpienie `kube-proxy` (`kubeProxyReplacement=true`) i DSR: Cilium przechowuje Services i backendy w mapach BPF `cilium_lb4_services_v2` / `cilium_lb4_backends_v3`. Dla zewnętrznego ruchu przychodzącego LoadBalancer/NodePort Cilium może działać w trybie `SNAT` (domyślnym, symetryczny powrót) albo `DSR` (Direct Server Return: węzeł koduje IP klienta w opcjach IP/Geneve/IPIP, dzięki czemu węzeł backendu odpowiada bezpośrednio klientowi, podwajając wydajność ruchu wychodzącego — o ile fizyczne przełączniki ToR dopuszczają asymetryczny powrót ze źródłowym VIP bez odrzuceń uRPF).',
        'Architektura fabryki z natywnym routingiem BGP: przy `routingMode: native` i `autoDirectNodeRoutes: true` (przyległość L2) lub peeringu BGP z przełącznikami ToR (L3 leaf-spine) pakiety wychodzą z `eth0` Poda -> `tc` eBPF -> NIC hosta bezpośrednio na sieć fizyczną bez zewnętrznych nagłówków tunelowych. Ogłoszenia BGP używają selektorów `CiliumBGPAdvertisement` do eksportu Pod CIDR i `/32` VIP-ów `LoadBalancerIPPool`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: pełne `kubeProxyReplacement` wymaga jądra Linux >= 5.10 (zalecane 5.15+ dla stabilności BBR/netkit/socket-LB) oraz zamontowanego `bpffs` (`/sys/fs/bpf`). Przełączenie `policyEnforcementMode` na `always` lub nałożenie `default-deny` w `CiliumNetworkPolicy` bez jawnego zezwolenia na `kube-dns` (`UDP/TCP 53`) i zakresy CIDR sond zdrowia natychmiast psuje wykrywanie usług w klastrze. Rozgłaszanie Pod CIDR po BGP bez limitów prefix-list na ToR lub walidacji `local-as` może wywołać wycieki tras BGP lub asymetryczne czarne dziury, jeśli na nadrzędnych SVI ToR włączono `strict` uRPF.',
        'Deterministyczny rollback: testuj polityki w trybie audytu przez `cilium-dbg config set PolicyAuditMode true` (lub adnotację audytu poziomu polityki), by rejestrować odrzucenia w Hubble bez blokowania ruchu. Aby natychmiast cofnąć wadliwą `CiliumNetworkPolicy` lub ogłoszenie BGP, wykonaj `kubectl delete cnp <name> -n <ns>` lub usuń CR `CiliumBGPAdvertisement`; do bezpiecznego wycofania aktualizacji Cilium przez Helm użyj `helm rollback cilium <prev-rev> -n kube-system`, zachowując kopię zapasową manifestu DaemonSet `kube-proxy`.'
      ],
      cliTitles: [
        'Cilium BGP Control Plane v2 + polityka CiliumNetworkPolicy oparta na tożsamości i DNS',
        'Diagnostyka map eBPF Cilium, peeringu BGP oraz odrzuceń przepływów w Hubble'
      ],
      comparisonTable: {
        title: 'Porównanie starszego kube-proxy + Calico iptables vs płaszczyzna danych Cilium eBPF',
        headers: ['Wymiar', 'Starsze kube-proxy (iptables)', 'Cilium eBPF (kubeProxyReplacement=true)'],
        rows: [
          [
            'Wyszukiwanie Service LB',
            'O(N) przejście łańcuchów netfilter w PREROUTING/OUTPUT',
            'O(1) przeszukanie tablicy haszującej BPF na haku gniazda `connect()` lub `tc`'
          ],
          [
            'Model polityk',
            'Reguły IP-set / iptables przepisywane przy rotacji IP Podów',
            'Numeryczne `CiliumIdentity` zmapowane na etykiety Podów w `ipcache`'
          ],
          [
            'Widoczność i polityki L7',
            'Wymaga osobnej siatki sidecar (Istio/Envoy na każdy Pod)',
            'Lokalny na węźle Envoy wyzwalany selektywnie przez eBPF + przepływy Hubble L7'
          ],
          [
            'Integracja BGP',
            'Zewnętrzny MetalLB lub demon Calico BIRD',
            'Wbudowane zasoby CRD BGP Control Plane v2 wewnątrz `cilium-agent`'
          ],
          [
            'Diagnostyka odrzuceń',
            '`iptables -j LOG` / ręczny `tcpdump` na interfejsach veth',
            'Ustrukturyzowane `hubble observe --verdict DROPPED` z kontekstem Pod/DNS'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pody przestają rozwiązywać zewnętrzne nazwy DNS lub łączyć się z `api.stripe.com` natychmiast po wdrożeniu `CiliumNetworkPolicy` z `toFQDNs`',
          causes: [
            'Polityka zezwoliła na `toFQDNs` na TCP/443, lecz pominęła jawną regułę `toPorts` dla inspekcji DNS (`rules.dns`) na UDP/53 do `kube-dns` — bez przechwytywania przez proxy DNS L7 Cilium nigdy nie zapisuje rozwiązanych IP do `ipcache`.',
            'Lub aplikacja buforuje wyniki DNS dłużej niż `tofqdns-min-ttl` w Cilium DNS albo łączy się ze starym IP przed odpytaniem CoreDNS.'
          ],
          resolution: [
            'Uruchom `hubble observe --namespace <ns> --verdict DROPPED`, aby potwierdzić, czy zablokowano UDP/53 czy TCP/443.',
            'Upewnij się, że reguła wyjściowa do `kube-dns` zawiera `rules: dns: [{ matchPattern: "..." }]`, aby proxy DNS Cilium zasilało `fqdn cache`, i zweryfikuj `cilium-dbg fqdn cache list` wewnątrz agenta węzła.'
          ]
        },
        {
          symptom: 'Zewnętrzny LoadBalancer VIP rozgłaszany przez Cilium BGP dociera do węzła, ale pakiety powrotne giną lub wracają asymetrycznie przez przełączniki ToR w trybie DSR',
          causes: [
            'Interfejsy SVI fizycznych przełączników ToR wymuszają `strict` uRPF (Unicast Reverse Path Forwarding), odrzucając pakiety powrotne DSR ze źródłowym VIP, jeśli trasa do VIP wskazuje na innego członka ECMP lub brak jej w tym SVI VRF.',
            'Parametr `gracefulRestart` peera BGP lub selektor `CiliumBGPAdvertisement` pominął etykietę `LoadBalancerIPPool`.'
          ],
          resolution: [
            'Sprawdź, czy `cilium bgp routes advertised ipv4 unicast` wyświetla `/32` VIP ze wszystkich węzłów utrzymujących Pody backendowe.',
            'Potwierdź, że przełączniki ToR używają `loose` uRPF (lub wyłącz strict uRPF na VLAN-ach tranzytowych Kubernetes) albo przestaw `loadBalancer.mode` w Cilium na `snat` na czas walidacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób równoważenie ruchu na poziomie gniazd w Cilium eliminuje narzut `kube-proxy` iptables dla komunikacji Pod-to-ClusterIP?',
          a: 'Cilium podpina program eBPF do haków gniazd Linuksa na poziomie cgroup (`connect()`, `sendmsg()`, `recvmsg()`). Gdy aplikacja kliencka wywołuje `connect(10.96.0.10:443)`, eBPF przechwytuje wywołanie systemowe jeszcze w kontekście Poda klienta, wykonuje wyszukiwanie O(1) w mapach haszujących BPF `cilium_lb4_services_v2` / `backends` i przepisuje cel bezpośrednio na zdrowy adres IP Poda backendu (`10.244.3.19:8443`), zanim jądro w ogóle zaalokuje `sk_buff` lub przejdzie łańcuchy `tc`/`netfilter` — eliminując narzut DNAT na każdy pakiet.'
        },
        {
          q: 'Dlaczego egzekwowanie zabezpieczeń Cilium jest odporne na szybkie autoskalowanie Podów w porównaniu z tradycyjnymi CNI opartymi na IP i `iptables`?',
          a: 'Wtyczki CNI oparte na adresach IP muszą od nowa generować i atomowo przeładowywać łańcuchy zapory na węzłach przy każdym starcie lub zatrzymaniu Podów z nowymi IP. Cilium przypisuje każdemu unikalnemu zestawowi etykiet istotnych dla bezpieczeństwa numeryczny identyfikator `CiliumIdentity`. Gdy skaluje się 500 replik, współdzielą one ten sam `CiliumIdentity`, więc aktualizuje się wyłącznie lekka mapa BPF `ipcache` mapująca IP na tożsamość bez dotykania reguł polityki.'
        },
        {
          q: 'Podczas analizy odrzuconego połączenia za pomocą Hubble, co czyni `hubble observe` lepszym narzędziem od uruchamiania `tcpdump` na węźle roboczym?',
          a: 'Uruchomienie `tcpdump` pokazuje wyłącznie surowe nagłówki L2/L3/L4 bez tożsamości Poda Kubernetes, kontekstu reguły polityki ani informacji, który podsystem eBPF odrzucił ramkę. Hubble czyta bezpośrednio z buforów pierścieniowych zdarzeń eBPF Cilium, łącząc każdą ramkę z nazwami Poda źródłowego i docelowego, przestrzeniami nazw, numerycznym `CiliumIdentity`, metadanymi L7 HTTP/DNS oraz dokładnym powodem werdyktu (np. `Policy denied` lub `CT: Map insertion failed`).'
        }
      ],
      labExercise: {
        title: 'Laboratorium: egzekwowanie polityk tożsamości i DNS oraz śledzenie odrzuceń za pomocą Hubble',
        objectives: [
          'Wdrożyć Cilium z włączonym Hubble w odizolowanym klastrze laboratoryjnym i przejrzeć przydział `CiliumIdentity`.',
          'Zwalidować egzekwowanie L3/L4/DNS `CiliumNetworkPolicy` za pomocą `hubble observe --verdict DROPPED`.'
        ],
        steps: [
          'Zainstaluj Cilium w jednorazowym klastrze Kind/k3d z flagami `--set hubble.enabled=true --set hubble.relay.enabled=true` i uruchom `cilium status`.',
          'Wdróż Pod klienta i backendowy Pod NGINX; uruchom `cilium-dbg identity list` oraz `cilium-dbg endpoint list`, aby powiązać etykiety Podów z numerycznymi tożsamościami.',
          'Zastosuj `CiliumNetworkPolicy` dopuszczającą wyłącznie HTTP `GET /health` przez reguły Envoy L7 (lub DNS `toFQDNs`), przetestuj `POST` / nieuprawnione ścieżki i uchwyć dokładne zdarzenie drop/deny w `hubble observe`.',
          'Wycofaj zmiany, usuwając `CiliumNetworkPolicy` i weryfikując powrót nieograniczonej łączności.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 17: cloud-native / k8s-calico-mtu-encap-tshoot
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-calico-mtu-encap-tshoot',
    {
      title: 'Нативний BGP у Calico проти інкапсуляції VXLAN/IPIP, математика MTU та інтеграція з гібридним фаєрволом',
      overview: 'Project Calico надає гнучкі площини даних Layer 3 — від чистого нативного BGP (через BIRD) до оверлеїв IP-in-IP і VXLAN. Хибна оцінка підтримки інкапсуляції на хмарних/кампусних андерлеях, похибка у розрахунку MTU `veth` Pod бодай на 20 байтів або неузгодженість `natOutgoing` із корпоративними NGFW призводить до тихих чорних дір для великих пакетів та асиметричних скидань стану. Старші архітектори повинні детерміновано проєктувати інкапсуляцію Calico, точну математику MTU, Route Reflectors та інтеграцію з фаєрволами.',
      keyConcepts: [
        {
          term: 'Нативний BGP проти IP-in-IP і VXLAN',
          detail: 'Нативний BGP (`encapsulation: None`) пересилає сирі пакети Pod через L2/L3 ToR із нульовими накладними витратами. IP-in-IP (IP Protocol 4) додає 20-байтний зовнішній заголовок IPv4 і відмовляє в мережах, що блокують протокол 4 (наприклад, Azure VNet). VXLAN (UDP/4789) додає 50 байтів (Ethernet+IPv4+UDP+VXLAN) і проходить крізь будь-яку IP-фабрику без BGP-пірингу.'
        },
        {
          term: 'Режим інкапсуляції CrossSubnet',
          detail: '`VXLANCrossSubnet` або `IPIPCrossSubnet` пересилають трафік без інкапсуляції всередині тієї самої підмережі L2 та інкапсулюють ЛИШЕ при перетині меж L3-маршрутизаторів — мінімізуючи навантаження тунелювання на CPU/MTU в межах стійки зі збереженням досяжності через L3-спайни.'
        },
        {
          term: 'Точна формула MTU інкапсуляції',
          detail: 'MTU `veth` у Pod ПОВИНЕН дорівнювати `Underlay_MTU - Encap_Overhead`. На 1500B андерлеї: нативний BGP = `1500`, IP-in-IP (IPv4) = `1480` (-20B), VXLAN (IPv4) = `1450` (-50B), WireGuard+VXLAN (IPv4) = `1390` (-60B WG -50B VXLAN). На IPv6-андерлеях відніміть додаткові 20B (заголовок IPv6 = 40B проти 20B IPv4).'
        },
        {
          term: 'Повна сітка BIRD проти BGP Route Reflectors (RR)',
          detail: 'За замовчуванням Calico будує повну сітку iBGP складності `O(N^2)` (`nodeToNodeMeshEnabled: true`). При перевищенні ~50–100 вузлів вимикайте full mesh і розгортайте резервовані BGP Route Reflectors (`routeReflectorClusterID`) або з’єднуйте вузли з ToR-комутаторами через eBGP.'
        },
        {
          term: 'Інтеграція з гібридним фаєрволом (`natOutgoing` проти експорту Pod BGP)',
          detail: 'За увімкненого `natOutgoing: true` (за замовчуванням) Calico застосовує SNAT для виходу Pod до IP вузла (`MASQUERADE`), приховуючи індивідуальні ідентичності Pod від периметрових NGFW. Перемикання у `natOutgoing: false` зберігає реальні IP Pod для політик і журналів NGFW, але вимагає оголошення Pod CIDR по BGP у VRF фаєрволу/ядра і гарантії симетричних зворотних шляхів.'
        }
      ],
      architectureDetails: [
        'Чому завищені MTU Pod створюють тихі чорні діри для TLS і масового трафіку: якщо інтерфейс вузла має 1500B, а Calico використовує VXLAN (50B накладних витрат), залишення MTU `veth` на 1500 змушує Pod відправляти 1500B TCP-сегменти (MSS 1460) із прапором DF=1. Після обгортання в 50B VXLAN зовнішній кадр 1550B відкидається на NIC вузла або фізичному комутаторі — тоді як ICMP-пінги (64B), DNS і TCP SYN/ACK проходять бездоганно!',
        'Загроза асиметрії Stateful Enterprise Firewall і `CrossSubnet`: якщо Pod Calico з `natOutgoing: false` звертаються до зовнішнього сервісу за stateful NGFW через оголошений по BGP блок `/26` на вузол, переконайтеся, що обидва напрямки проходять через один і той самий активний кластер фаєрволу (або active-active синхронізацію станів). Ніколи не змішуйте `natOutgoing: false` на одних IPPool із `true` на перекритих шляхах призначення без детермінованих зон безпеки NGFW.',
        'Передумови та попередження про операційний ризик: оновлення `veth_mtu` у `felixconfiguration` або зміна інкапсуляції `IPPool` (`IPIP` <-> `VXLAN` <-> `None`) НЕ змінює ретроактивно `mtu` на вже запущених Pod — наявні Pod зберігають старий MTU `veth` до видалення або перезапуску, а почергове перемикання режиму інкапсуляції між вузлами створює чорні діри змішаної інкапсуляції між оновленими та неоновленими вузлами. Вимкнення `nodeToNodeMeshEnabled` до встановлення сесій `BGPPeer` із Route Reflectors миттєво розриває міжвузлову маршрутизацію Pod.',
        'Детермінований відкат (Rollback): зніміть знімок `kubectl get ippool,bgpconfiguration,bgppeer,felixconfiguration -o yaml` перед будь-якою зміною. Щоб відкотити невдалу зміну інкапсуляції або Route Reflector, повторно застосуйте збережений YAML-знімок (`kubectl apply -f backup-calico-net.yaml`), перевірте, що `calicoctl node status` показує всі піри в стані `Established`, і виконайте поетапний перезапуск уражених навантажень (`kubectl rollout restart deploy ...`), якщо MTU Pod розійшлися.'
      ],
      cliTitles: [
        'Конфігурація Calico VXLAN / Native BGP IPPool, точного MTU та Route Reflector',
        'Перевірка Calico BGP, тунельних інтерфейсів, MTU та захоплення пакетів'
      ],
      comparisonTable: {
        title: 'Матриця режимів площини даних Calico та накладних витрат MTU (1500B Underlay)',
        headers: ['Режим', 'Накладні витрати заголовка', 'MTU veth Pod (1500 андерлей)', 'Вимоги до андерлею', 'Типовий корпоративний сценарій'],
        rows: [
          [
            'Native BGP (`None`)',
            '0 байтів',
            '1500 байтів (або 9000 jumbo)',
            'Суміжність L2 або піринг BGP із ToR',
            'Локальний bare-metal leaf-spine та максимальна пропускна здатність'
          ],
          [
            'IP-in-IP (`IPIP`)',
            '20 байтів (IPv4)',
            '1480 байтів',
            'Мережа повинна пропускати IP protocol 4',
            'Локальні L3-маршрутизовані фабрики без BGP на ToR'
          ],
          [
            'VXLAN (`VXLAN`)',
            '50 байтів (IPv4)',
            '1450 байтів',
            'Будь-яка мережа L3 IP, що пропускає UDP/4789',
            'Публічні хмари (Azure/AWS/GCP) і проходження фаєрволів'
          ],
          [
            'WireGuard + VXLAN',
            '110 байтів (IPv4)',
            '1390 байтів',
            'Дозволені UDP/51820 + UDP/4789',
            'Шифрований оверлей Zero-Trust Pod-to-Pod крізь недовірені канали'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pod встановлюють TCP-рукостискання й проходять малі перевірки HTTP `/healthz`, але великі TLS-рукостискання або завантаження файлів нескінченно зависають між вузлами',
          causes: [
            'MTU `veth` у Calico виставлено на `1500`, що перевищує фізичний `1500` андерлей після додавання інкапсуляції VXLAN (`50B`) або IP-in-IP (`20B`).',
            'Фаєрвол чи комутатор мовчки відкидає кадри перевищеного розміру або блокує ICMP Fragmentation Needed (Type 3 Code 4), ламаючи PMTUD.'
          ],
          resolution: [
            'Виконайте `ip link show` на робочих вузлах і всередині уражених Pod, щоб перевірити, чи дорівнює MTU `cali*` / `eth0` значенню `Underlay - Encap_Overhead`.',
            'Встановіть `calicoNetwork.mtu` на `1450` (VXLAN) або `1480` (IPIP) і виконайте rolling restart наявних Pod, щоб нові пари `veth` успадкували виправлений MTU.'
          ]
        },
        {
          symptom: 'Зовнішній трафік із Pod припиняється одразу після встановлення `natOutgoing: Disabled` для видимості на корпоративному фаєрволі',
          causes: [
            'Вищестоящий корпоративний NGFW або маршрутизатор ядра не має зворотного маршруту до Kubernetes Pod CIDR (`10.244.0.0/16`) через вузли кластера.',
            'Або використовується `encapsulation: VXLAN` без пірингу BGP до ядра, через що Pod CIDR невідомі за межами кластера.'
          ],
          resolution: [
            'Перевірте `calicoctl node status` і переконайтеся, що VRF фаєрволу/ядра отримує `/26` IPAM-блоки Pod (або агрегований CIDR) по BGP.',
            'Додайте політики безпеки на NGFW, що дозволяють зону Pod CIDR, або негайно поверніть `natOutgoing: Enabled` як відкат на час виправлення зворотної маршрутизації BGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зміна `mtu` у Calico з `1500` на `1450` у `FelixConfiguration` не усуває чорні діри MTU для вже запущених Pod?',
          a: 'Calico CNI задає MTU на парі `veth` Pod (`eth0` усередині netns Pod і `cali*` на хості) лише під час створення Pod при виконанні плагіна CNI `ADD`. Оновлення `FelixConfiguration` або `Installation.spec.calicoNetwork.mtu` змінює `tunl0`/`vxlan.calico` і майбутні Pod, але наявні Pod зберігають `1500` до витіснення або перезапуску через rolling deployment.'
        },
        {
          q: 'Чому варто обрати Calico VXLAN замість IP-in-IP у публічній хмарі або в кластері Kubernetes за фаєрволами, попри менші накладні витрати IPIP?',
          a: 'IP-in-IP використовує IP Protocol 4, який не має портів L4 і часто відкидається хмарними SDN-фабриками (такими як Azure VNet), суворими корпоративними фаєрволами та застарілими балансувальниками ECMP, що хешують лише за 5-кортежем TCP/UDP. VXLAN інкапсулює кадри у стандартний порт призначення UDP 4789, зберігаючи ентропію зовнішнього порту джерела для хешування ECMP і надійно проходячи хмарні мережі попри 50-байтні накладні витрати.'
        },
        {
          q: 'Які архітектурні вимоги та ризики несе вимкнення `natOutgoing` у Calico для інтеграції з корпоративним NGFW?',
          a: 'Вимкнення `natOutgoing` зберігає початкові IP-адреси Pod на виході, щоб NGFW могли застосовувати політики за ідентичністю/підмережами і журналювати справжні Pod-джерела. Однак це вимагає, щоб ядро/NGFW тримали маршрути BGP до IPAM-блоку Pod кожного вузла (`blockSize: 26`), унеможливлює асиметричну зворотну маршрутизацію у багатовузлових кластерах навколо stateful NGFW і потребує покриття всього Pod CIDR у правилах NAT/egress NGFW.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відтворення й усунення чорної діри MTU при інкапсуляції Calico',
        objectives: [
          'Перевірити точні розрахунки MTU для IP-in-IP (`1480B`) і VXLAN (`1450B`) на андерлеї `1500B`.',
          'Довести, чому кадри з DF=1, що перевищують ефективний path MTU, відмовляють, тоді як малий ICMP / TCP SYN трафік проходить.'
        ],
        steps: [
          'У 2-вузловому лабораторному кластері з VXLAN на андерлеї 1500B перевірте `ip -br link show` для `eth0`, `vxlan.calico` і Pod `eth0`.',
          'Тимчасово протестуйте завеликий `ping -M do -s 1460` (1488B IP-навантаження) між вузлами, щоб спостерігати помилки фрагментації DF або скидання в `tcpdump`.',
          'Встановіть у Calico `mtu: 1450`, перезапустіть тестовий Deployment (rolling restart) і підтвердьте, що `ping -M do -s 1422` проходить між вузлами з 0% втрат пакетів.',
          'Перевірте готовність до відкату, зберігши перед змінами `calicoctl get ippool -o yaml`.'
        ]
      }
    },
    {
      title: 'Natywny BGP w Calico vs enkapsulacja VXLAN/IPIP, matematyka MTU i integracja z hybrydową zaporą',
      overview: 'Project Calico oferuje elastyczne płaszczyzny danych Layer 3 — od czystego natywnego BGP (przez BIRD) po nakładki IP-in-IP i VXLAN. Błędna ocena obsługi enkapsulacji w sieciach underlay chmury/kampusu, pomyłka w wyliczeniu MTU `veth` Poda choćby o 20 bajtów lub rozjechanie ustawienia `natOutgoing` z firmowymi NGFW powodują ciche czarne dziury dla większych ładunków i asymetryczne zrzuty stanowe. Starsi architekci muszą deterministycznie projektować enkapsulację Calico, dokładną matematykę MTU, Route Reflectory oraz integrację z zaporami.',
      keyConcepts: [
        {
          term: 'Natywny BGP vs IP-in-IP vs VXLAN',
          detail: 'Natywny BGP (`encapsulation: None`) przekazuje surowe pakiety Podów przez przełączniki ToR L2/L3 z zerowym narzutem. IP-in-IP (IP Protocol 4) dodaje 20-bajtowy zewnętrzny nagłówek IPv4 i zawodzi w sieciach blokujących protokół 4 (np. Azure VNet). VXLAN (UDP/4789) dodaje 50 bajtów (Ethernet+IPv4+UDP+VXLAN) i przechodzi przez każdą sieć IP bez peeringu BGP.'
        },
        {
          term: 'Tryb enkapsulacji CrossSubnet',
          detail: '`VXLANCrossSubnet` lub `IPIPCrossSubnet` przekazują ruch bez enkapsulacji wewnątrz tej samej podsieci L2 i enkapsulują WYŁĄCZNIE przy przekraczaniu granic routerów L3 — minimalizując narzut CPU/MTU tunelu w ramach jednej szafy przy zachowaniu łączności przez spine L3.'
        },
        {
          term: 'Dokładny wzór MTU enkapsulacji',
          detail: 'MTU `veth` Poda MUSI wynosić `Underlay_MTU - Encap_Overhead`. Na underlayu 1500B: natywny BGP = `1500`, IP-in-IP (IPv4) = `1480` (-20B), VXLAN (IPv4) = `1450` (-50B), WireGuard+VXLAN (IPv4) = `1390` (-60B WG -50B VXLAN). Na underlayach IPv6 odejmij dodatkowe 20B (nagłówek IPv6 = 40B vs 20B IPv4).'
        },
        {
          term: 'Pełna siatka BIRD vs BGP Route Reflectors (RR)',
          detail: 'Calico domyślnie zestawia pełną siatkę iBGP o złożoności `O(N^2)` (`nodeToNodeMeshEnabled: true`). Powyżej ~50–100 węzłów wyłącz pełną siatkę i wdróż redundantne BGP Route Reflectors (`routeReflectorClusterID`) lub zestawiaj sesje eBGP węzłów bezpośrednio z przełącznikami ToR.'
        },
        {
          term: 'Integracja z zaporą hybrydową (`natOutgoing` vs eksport BGP Podów)',
          detail: 'Przy `natOutgoing: true` (domyślnie) Calico robi SNAT ruchu wychodzącego Podów na adres IP węzła (`MASQUERADE`), ukrywając tożsamości poszczególnych Podów przed brzegowymi NGFW. Ustawienie `natOutgoing: false` zachowuje prawdziwe adresy IP Podów dla polityk i logów NGFW, ale wymaga rozgłaszania Pod CIDR przez BGP do VRF zapory/rdzenia i zapewnienia symetrycznych ścieżek powrotnych.'
        }
      ],
      architectureDetails: [
        'Dlaczego zawyżone MTU Podów tworzy ciche czarne dziury dla TLS i dużych transferów: jeśli interfejs węzła ma 1500B, a Calico używa VXLAN (50B narzutu), pozostawienie `veth` MTU na 1500 powoduje, że Pody wysyłają segmenty TCP 1500B (MSS 1460) z flagą DF=1. Po owinięciu w 50B VXLAN zewnętrzna ramka 1550B zostaje porzucona na NIC węzła lub fizycznym przełączniku — podczas gdy pingi ICMP (64B), DNS i TCP SYN/ACK działają bez zarzutu!',
        'Zagrożenie asymetrią stanowego firewalla firmowego i `CrossSubnet`: jeśli Pody Calico z `natOutgoing: false` łączą się z usługą zewnętrzną za stanowym NGFW przez rozgłaszany w BGP blok `/26` na węzeł, upewnij się, że oba kierunki przechodzą przez ten sam aktywny klaster zapory (lub synchronizację stanu active-active). Nigdy nie mieszaj `natOutgoing: false` na jednych IPPoolach z `true` na pokrywających się ścieżkach docelowych bez deterministycznych stref bezpieczeństwa na NGFW.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana `veth_mtu` w `felixconfiguration` ani zmiana enkapsulacji `IPPool` (`IPIP` <-> `VXLAN` <-> `None`) NIE zmienia wstecznie `mtu` na już działających Podach — istniejące Pody zachowują stare MTU `veth` do czasu usunięcia/restartu, a stopniowe przełączanie trybu enkapsulacji między węzłami wywołuje czarne dziury mieszanej enkapsulacji między zaktualizowanymi i niezaktualizowanymi węzłami. Wyłączenie `nodeToNodeMeshEnabled` przed zestawieniem sesji `BGPPeer` z Route Reflectorami natychmiast przerywa routing międzywęzłowy Podów.',
        'Deterministyczny rollback: przed każdą zmianą wykonaj migawkę `kubectl get ippool,bgpconfiguration,bgppeer,felixconfiguration -o yaml`. Aby wycofać błędną zmianę enkapsulacji lub Route Reflectora, zaaplikuj ponownie zapisany zrzut YAML (`kubectl apply -f backup-calico-net.yaml`), potwierdź w `calicoctl node status` stan `Established` dla wszystkich peerów i wykonaj kroczący restart dotkniętych obciążeń (`kubectl rollout restart deploy ...`), jeśli MTU Podów się rozjechały.'
      ],
      cliTitles: [
        'Konfiguracja Calico VXLAN / Native BGP IPPool, dokładnego MTU i Route Reflector',
        'Weryfikacja Calico BGP, interfejsów tunelowych, MTU oraz zrzutu pakietów'
      ],
      comparisonTable: {
        title: 'Macierz trybów płaszczyzny danych Calico i narzutu MTU (Underlay 1500B)',
        headers: ['Tryb', 'Narzut nagłówka', 'MTU veth Poda (1500 Underlay)', 'Wymagania wobec underlayu', 'Typowy przypadek korporacyjny'],
        rows: [
          [
            'Native BGP (`None`)',
            '0 bajtów',
            '1500 bajtów (lub 9000 jumbo)',
            'Przyległość L2 lub peering BGP z ToR',
            'Lokalne bare-metal leaf-spine i maksymalna przepustowość'
          ],
          [
            'IP-in-IP (`IPIP`)',
            '20 bajtów (IPv4)',
            '1480 bajtów',
            'Sieć musi przepuszczać protokół IP 4',
            'Lokalne fabryki trasowane L3 bez BGP na ToR'
          ],
          [
            'VXLAN (`VXLAN`)',
            '50 bajtów (IPv4)',
            '1450 bajtów',
            'Dowolna sieć IP L3 dopuszczająca UDP/4789',
            'Chmury publiczne (Azure/AWS/GCP) i przejście przez zapory'
          ],
          [
            'WireGuard + VXLAN',
            '110 bajtów (IPv4)',
            '1390 bajtów',
            'Dopuszczone UDP/51820 + UDP/4789',
            'Szyfrowany overlay Zero-Trust Pod-to-Pod przez niezaufane łącza'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pody nawiązują handshake TCP i przechodzą małe testy HTTP `/healthz`, ale duże handshake’i TLS lub wgrywanie plików zawieszają się w nieskończoność między węzłami',
          causes: [
            'MTU `veth` w Calico ustawiono na `1500`, co przekracza fizyczne `1500` underlayu po dodaniu enkapsulacji VXLAN (`50B`) lub IP-in-IP (`20B`).',
            'Zapora lub przełącznik po cichu odrzuca zbyt duże ramki albo blokuje ICMP Fragmentation Needed (Type 3 Code 4), psując PMTUD.'
          ],
          resolution: [
            'Sprawdź `ip link show` na węzłach roboczych i wewnątrz dotkniętych Podów, aby upewnić się, że MTU `cali*` / `eth0` równa się `Underlay - Encap_Overhead`.',
            'Ustaw `calicoNetwork.mtu` na `1450` (VXLAN) lub `1480` (IPIP) i wykonaj kroczący restart istniejących Podów, aby nowe pary `veth` przejęły skorygowane MTU.'
          ]
        },
        {
          symptom: 'Ruch wychodzący z Podów na zewnątrz przestaje działać natychmiast po ustawieniu `natOutgoing: Disabled` dla widoczności na zaporze firmowej',
          causes: [
            'Nadrzędny firmowy NGFW lub router rdzenia nie posiada trasy powrotnej do Kubernetes Pod CIDR (`10.244.0.0/16`) przez węzły klastra.',
            'Lub użyto `encapsulation: VXLAN` bez peeringu BGP do rdzenia, przez co adresy Pod CIDR pozostają nieznane poza klastrem.'
          ],
          resolution: [
            'Sprawdź `calicoctl node status` i upewnij się, że VRF zapory/rdzenia odbiera po BGP bloki `/26` IPAM Podów (lub zagregowany CIDR).',
            'Dodaj polityki bezpieczeństwa na NGFW dopuszczające strefę Pod CIDR albo włącz z powrotem `natOutgoing: Enabled` jako natychmiastowy rollback na czas naprawy routingu powrotnego BGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zmiana `mtu` w Calico z `1500` na `1450` w `FelixConfiguration` nie naprawia czarnych dziur MTU dla już działających Podów?',
          a: 'Calico CNI ustawia MTU na parze `veth` Poda (`eth0` wewnątrz `netns` Poda oraz `cali*` na hoście) wyłącznie w momencie tworzenia Poda podczas wywołania wtyczki CNI `ADD`. Aktualizacja `FelixConfiguration` lub `Installation.spec.calicoNetwork.mtu` aktualizuje `tunl0`/`vxlan.calico` oraz przyszłe Pody, lecz działające Pody zachowują `1500` aż do eksmisji lub restartu przez rolling deployment.'
        },
        {
          q: 'Dlaczego warto wybrać Calico VXLAN zamiast IP-in-IP w chmurze publicznej lub klastrze Kubernetes przechodzącym przez zapory, mimo że IPIP ma mniejszy narzut?',
          a: 'IP-in-IP korzysta z protokołu IP 4, który nie ma portów L4 i bywa odrzucany przez chmurowe sieci SDN (takie jak Azure VNet), restrykcyjne zapory korporacyjne i starsze mechanizmy haszowania ECMP badające tylko 5-krotki TCP/UDP. VXLAN zamyka ramki w standardowym porcie docelowym UDP 4789, zachowując entropię zewnętrznego portu źródłowego dla haszowania ECMP i niezawodnie przechodząc przez sieci chmurowe mimo 50-bajtowego narzutu.'
        },
        {
          q: 'Jakie wymagania architektoniczne i ryzyka wiążą się z wyłączeniem `natOutgoing` w Calico na potrzeby integracji z korporacyjnym NGFW?',
          a: 'Wyłączenie `natOutgoing` zachowuje oryginalne adresy IP Podów przy wyjściu, dzięki czemu NGFW może egzekwować polityki według tożsamości/podsieci i logować prawdziwe Pody źródłowe. Wymaga to jednak, aby rdzeń/NGFW utrzymywał trasy BGP do bloku IPAM Podów każdego węzła (`blockSize: 26`), trzeba wykluczyć asymetryczny routing powrotny w klastrach wielowęzłowych wokół stanowych NGFW, a reguły NAT/egress na NGFW muszą obejmować cały Pod CIDR.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: odtworzenie i rozwiązanie czarnej dziury MTU enkapsulacji Calico',
        objectives: [
          'Zweryfikować dokładne obliczenia MTU dla IP-in-IP (`1480B`) oraz VXLAN (`1450B`) na underlayu `1500B`.',
          'Udowodnić, dlaczego ramki z DF=1 przekraczające efektywne path MTU zawodzą, gdy mały ruch ICMP / TCP SYN przechodzi.'
        ],
        steps: [
          'W 2-węzłowym klastrze laboratoryjnym używającym VXLAN na underlayu 1500B sprawdź `ip -br link show` dla `eth0`, `vxlan.calico` oraz `eth0` Poda.',
          'Tymczasowo przetestuj zbyt duży pakiet `ping -M do -s 1460` (ładunek IP 1488B) między węzłami, aby zaobserwować błędy fragmentacji DF lub odrzucenia w `tcpdump`.',
          'Ustaw `mtu: 1450` w Calico, wykonaj kroczący restart testowego Deploymentu i potwierdź, że `ping -M do -s 1422` przechodzi między węzłami z 0% strat pakietów.',
          'Zweryfikuj gotowość do rollbacku poprzez zgranie przed zmianami `calicoctl get ippool -o yaml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 18: cloud-native / sre-sli-slo-blameless-rca
  // =========================================================================
  regTopic(
    'cloud-native',
    'sre-sli-slo-blameless-rca',
    {
      title: 'Network SRE: SLI, SLO, SLA, Error Budgets, Golden Signals і беззвинувачувальний RCA',
      overview: 'Традиційна мережева експлуатація реагує на шумні порогові пастки SNMP («CPU > 80%», «інтерфейс down»), які часто пропускають реальну деградацію користувачів — або будять інженерів о 03:00 ночі через флапи резервних ліній із нульовим впливом на клієнтів. Network SRE вирівнює фокус експлуатації за видимою для користувача надійністю за допомогою чітких SLI, реалістичних SLO, підкріплених Error Budgets і багатовіконним оповіщенням за темпом вичерпання (burn-rate), відстеження Change Failure Rate (CFR), чотирьох золотих сигналів (Four Golden Signals) та суворих беззвинувачувальних постмортемів (Blameless Postmortems), що відділяють Симптом (Symptom), Тригер (Trigger) і системну Першопричину (Root Cause).',
      keyConcepts: [
        {
          term: 'SLI проти SLO проти SLA',
          detail: 'SLI (Service Level Indicator) — точна емпірична метрика (наприклад, `good_synthetic_probes / valid_probes` через шляхи WAN/Ingress або p99 затримки розв’язання DNS). SLO (Service Level Objective) — внутрішня ціль надійності за ковзним вікном (наприклад, `99.95%` за `28 днів`). SLA (Service Level Agreement) — юридично-фінансовий контракт, суворо м’якший за внутрішній SLO (наприклад, `99.9%`), щоб внутрішні сповіщення спрацьовували задовго до настання штрафів чи кредитів клієнтам.'
        },
        {
          term: 'Error Budget і багатовіконне оповіщення за темпом вичерпання (Burn-Rate)',
          detail: 'Error Budget = `100% - SLO` (для `99.9%` за 30 днів = `43.2 хвилини` помилкових хвилин/запитів). Темп `1x` вичерпує бюджет рівно на 30-й день; `14.4x` спалює 2% за 1 годину (терміновий виклик на чергування!), тоді як `3x` спалює 5% за 1 день (тікет). Багатовіконні перевірки (наприклад, одночасно 5 мс/5 хв І 1 год швидкого згоряння) усувають хибні нічні дзвінки при флапах і миттєво виявляють різкі збої.'
        },
        {
          term: 'Four Golden Signals у застосуванні до мереж',
          detail: 'Latency (відділяйте p99 RTT/DNS успішних потоків від швидких відмов TCP RST/5xx!), Traffic (Gbps, PPS, CPS, активні префікси BGP), Errors (помилки CRC/FCS інтерфейсу, втрати пакетів, збої TLS, HTTP 502/504 на Ingress/LB) та Saturation (скидання в чергах виходу, заповнення таблиць `nf_conntrack`/NAT, % TCAM, утилізація учасників ECMP).'
        },
        {
          term: 'Change Failure Rate (CFR) і гейти випуску змін',
          detail: 'CFR = `(мережеві зміни, що спричинили інцидент, аварійний відкат або деградацію SLO) / (загальна кількість мережевих змін)`. Високий CFR сигналізує про брак автоматизованої валідації (попередні перевірки Batfish/pyATS, канарейкові кільця). Коли Error Budget падає до нуля, нетермінові зміни функцій і топології заморожуються, а інженери повністю перемикаються на автоматизацію надійності.'
        },
        {
          term: 'Беззвинувачувальний RCA: Symptom проти Trigger проти Root Cause',
          detail: 'Symptom = спостережуваний вплив («p99 оформлення замовлення виріс до 4.8 с; 12% відповідей 504 на Ingress»). Trigger = найближча подія («Інженер застосував зміну BGP MED о 14:02 UTC»). Root Cause(s) = приховані системні вади («На резервному тунелі WAN не було MSS clamping і попередньої синтетичної валідації, а також був відсутній автоматичний канарейковий гейт зупинки»). Людська помилка — це симптом відсутності запобіжників, а не першопричина.'
        }
      ],
      architectureDetails: [
        'Вимірювання правильного мережевого SLI: уникайте визначення мережевих SLI за завантаженням CPU одного пристрою або флапом резервного порту без впливу на сервіс. Вимірюйте SLI рівня траси якомога ближче до користувачів і навантажень: чорноскринькові синтетичні зонди (TCP/TLS/DNS/HTTP через кожен шлях хаба/філії/Ingress) у поєднанні з часткою помилок Ingress/Gateway (`5xx` + скиди з’єднань) та лічильниками хвостових скидань (tail-drop).',
        'Чому середні значення приховують мережеві збої: регіональний WAN-канал із 3% мікроберстних втрат пакетів може тримати середній пінг RTT на рівні 22 мс, тоді як ретрансмісії TCP штовхають p99 затримки TLS/API з 80 мс до 3 500 мс. Завжди виражайте SLI затримки через квантилі гістограм (`p95`/`p99`) або явні пороги «частка успішних запитів швидше T мс».',
        'Передумови та попередження про операційний ризик: запровадження заморожувань змін за Error Budget чи автоматичного скасування канарейкових викочувань вимагає валідованих, високосигнальних SLI із синхронізованими годинниками NTP та надійною телеметрією здоров’я — інакше зламані зонди моніторингу помилково заблокують критичне патчення безпеки. І навпаки, проведення постмортемів у каральному ключі («інженер забув X») придушує чесне звітування про інциденти й гарантує повторення аварій.',
        'Детермінований протокол відкату й пом’якшення: під час активного виклику щодо швидкого згоряння SLO (`>14.4x`) надавайте пріоритет Mean Time to Recover (MTTR) над негайним пошуком першопричини: (1) зіставте нещодавні зміни у вікні тригера (`git log` / NetBox / CI/CD), (2) виконайте заздалегідь протестований відкат (наприклад, поверніть політику BGP, відновіть маршрут Ingress/Gateway, виведіть збійний вузол ECMP) для зупинки спалювання error budget, (3) асинхронно зберіть ефемерний стан діагностики (`tcpdump`, `hubble`, `show tech`) і (4) завершіть беззвинувачувальний постмортем протягом 48 годин.'
      ],
      cliTitles: [
        'Правила багатовіконного оповіщення Burn-Rate для мережевого SLO (Prometheus / Alertmanager)',
        'Шаблон беззвинувачувального мережевого постмортема та обліку Error Budget'
      ],
      comparisonTable: {
        title: 'Застаріле порогове оповіщення NMS проти Network SRE SLO Burn-Rate',
        headers: ['Вимір', 'Застаріле порогове оповіщення', 'Network SRE SLO + Burn-Rate'],
        rows: [
          [
            'Основний сигнал',
            'CPU пристрою %, пам’ять, падіння окремого інтерфейсу',
            'SLI рівня користувача/траси (успішність зондів, p99 затримка, Ingress 5xx/скидання)'
          ],
          [
            'Флап резервного каналу',
            'Будить чергового, навіть коли ECMP/HA поглинув із 0% втрат',
            'Фіксується як деградація ємності/тікет; будить ЛИШЕ якщо горить користувацький SLO'
          ],
          [
            'Сірі збої (1–3% втрат)',
            'Повністю пропускаються (інтерфейс `UP/UP` залишається зеленим)',
            'Миттєво виявляються через p99 затримку та вигоряння помилок синтетичних зондів'
          ],
          [
            'Керування ризиком змін',
            'Ручні погодження в календарі CAB',
            'Автоматичне заморожування за Error Budget + зворотний зв’язок Change Failure Rate (CFR)'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери страждають від гострої втоми від пейджера через тривоги інтерфейсів і CPU, водночас клієнти досі повідомляють про «тихі» деградації, які не викликали жодного сповіщення',
          causes: [
            'Сповіщення прив’язані до сирих інфраструктурних причин (флапи резервних портів, сплески CPU), а не до користувацьких SLI.',
            'Моніторинг використовує 5-хвилинні середні значення та малі ICMP-пінги, що залишаються зеленими під час 2% мікроберстних tail drops або чорних дір MTU.'
          ],
          resolution: [
            'Переприв’яжіть пейджинг-тривоги на багатовіконні темпи згоряння SLO, керовані реалістичними за навантаженням синтетичними зондами + коефіцієнтами помилок Ingress.',
            'Понизьте одиночні флапи резервних ліній до автоматичних тікетів або сценаріїв самовідновлення, доки насичення ємності ECMP не загрожує SLO.'
          ]
        },
        {
          symptom: 'Повторні мережеві інциденти закінчуються однаковим висновком у постмортемі: «Оператор зробив одруківку в BGP route-map; команді нагадано уважніше перевіряти CLI»',
          causes: [
            'Постмортем зупинився на Тригері («людська помилка») замість розкриття системних Першопричин (ручне редагування CLI без валідації схеми, dry-run diff або канарейкового відкату).'
          ],
          resolution: [
            'Переформулюйте RCA: визнайте саму можливість ручного редагування CLI першопричиною, забороніть ручні зміни production route-map без GitOps CI-перевірок (Batfish/схема YAML) і вимагайте заздалегідь протестованих гейтів відкату.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому корпоративна платформа має встановлювати внутрішній Network SLO суворо жорсткішим за зовнішній клієнтський SLA і як Error Budgets регулюють швидкість змін?',
          a: 'SLA несе договірні або фінансові штрафи при порушенні; встановлення жорсткішого внутрішнього SLO (наприклад, 99.95% SLO проти 99.9% SLA) створює операційний запас міцності, щоб інженерні сповіщення та заморожування спрацьовували до порушення зовнішніх зобов’язань. Error Budget (`1 - SLO`) перетворює надійність на спільний кількісний ресурс: поки бюджет є, команди швидко розгортають оновлення та зміни топології; якщо позапланові збої вичерпали бюджет, нетермінові зміни функцій заморожуються до відновлення запасу автоматизованими запобіжниками.'
        },
        {
          q: 'У мережевому постмортемі як чітко розрізнити Symptom, Trigger і Root Cause, коли зміна BGP спричинила регіональний збій?',
          a: 'Symptom — це те, що відчувають користувачі та SLI (наприклад, «14% втрат пакетів і таймаути API в US-East протягом 12 хвилин»). Trigger — безпосередня подія, що запустила перехід (наприклад, «Зміна BGP route-map CHG-104 перекинула трафік на резервного піра»). Root Cause охоплює базові системні вади — такі як відсутність автоматичної перевірки prefix-limit, брак канарейкового викочування та невідстежуване насичення резервного каналу — які дозволили одній зміні перерости у масштабний збій.'
        },
        {
          q: 'Чому багатовіконне оповіщення за темпом вичерпання (multi-window burn-rate alerting) переважає статичні тривоги «затримка > X мс» або «помилки > 1%»?',
          a: 'Статичні пороги частки помилок або пропускають повільну деградацію (0.2% помилок протягом 3 тижнів тихо вичерпають 99.9% SLO), або викликають шторми сповіщень під час коротких 30-секундних перемикань. Багатовіконні правила burn-rate вимагають, щоб і довге вікно (наприклад, 1 год), і коротке вікно підтвердження (5 хв) одночасно перевищили цільовий темп згоряння (наприклад, 14.4x), гарантуючи швидкий виклик для справжніх інцидентів та миттєве зняття тривоги одразу після успішного відкату.'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: розрахунок мережевих Error Budgets і складання беззвинувачувального RCA',
        objectives: [
          'Обчислити місячні error budgets і пороги багатовіконного burn-rate для мережевих SLO `99.9%` проти `99.99%`.',
          'Перетворити звіт про інцидент із пошуком винних на структурований беззвинувачувальний RCA з розділенням Symptom, Trigger і системних Root Causes.'
        ],
        steps: [
          'Розрахуйте сумарно допустимий час простою або невдалих зондів за 30 днів (43 200 хвилин) для `99.9%` (43.2 хв) і `99.99%` (4.32 хв).',
          'Визначте частку помилок, що відповідає темпу згоряння `14.4x` для SLO `99.9%` (`14.4 * 0.001 = 1.44%`), і простежте, чому 10-хвилинний збій споживає ~33% місячного бюджету `99.99%`.',
          'Візьміть зімітований збій, де інженер вставив хибний список дозволених VLAN на транку у вікно обслуговування, і складіть беззвинувачувальний RCA із визначенням 3 системних першопричин (наприклад, відсутність лінтера `switchport trunk allowed vlan add`, відсутність pre-commit diff, відсутність відкату за dead-man таймером).'
        ]
      }
    },
    {
      title: 'Network SRE: SLI, SLO, SLA, Error Budgets, Golden Signals i bezobwiniające RCA',
      overview: 'Tradycyjna eksploatacja sieci reaguje na hałaśliwe pułapki progowe SNMP („CPU > 80%”, „interfejs down”), które często przeoczają realną degradację po stronie użytkowników — albo budzą inżynierów o 03:00 w nocy z powodu flappowania redundantnych łącz przy zerowym wpływie na klientów. Network SRE skupia operacje na niezawodności odczuwanej przez użytkownika dzięki precyzyjnym SLI, realistycznym SLO wspieranym przez Error Budgets i wielooknowe alertowanie tempa zużycia (burn-rate), śledzeniu Change Failure Rate (CFR), czterem złotym sygnałom (Four Golden Signals) oraz rygorystycznym bezobwiniającym przeglądom poincydentowym (Blameless Postmortems) rozdzielającym Symptom, Trigger i systemową przyczynę źródłową (Root Cause).',
      keyConcepts: [
        {
          term: 'SLI vs SLO vs SLA',
          detail: 'SLI (Service Level Indicator) to dokładna metryka empiryczna (np. `good_synthetic_probes / valid_probes` przez ścieżki WAN/Ingress lub p99 opóźnienia rozwiązywania DNS). SLO (Service Level Objective) to wewnętrzny cel niezawodności w oknie kroczącym (np. `99.95%` w ciągu `28 dni`). SLA (Service Level Agreement) to umowa prawno-finansowa ściśle łagodniejsza od wewnętrznego SLO (np. `99.9%`), aby wewnętrzne alerty wyzwalały się na długo przed naliczeniem kar lub bonifikat dla klientów.'
        },
        {
          term: 'Error Budget i wielooknowe alertowanie tempa zużycia (Burn-Rate)',
          detail: 'Error Budget = `100% - SLO` (dla `99.9%` w ciągu 30 dni = `43.2 minuty` błędnych minut/żądań). Tempo `1x` zużywa budżet dokładnie 30. dnia; `14.4x` spala 2% w 1 godzinę (natychmiastowy alarm na dyżur!), podczas gdy `3x` spala 5% w 1 dzień (zgłoszenie). Kontrole wielooknowe (np. jednocześnie 5m ORAZ 1h szybkiego spalania) eliminują fałszywe pobudki przy krótkich wahaniach i błyskawicznie wykrywają ostre awarie.'
        },
        {
          term: 'Four Golden Signals zastosowane w sieciach',
          detail: 'Latency (oddzielaj p99 RTT/DNS udanych przepływów od szybkich odrzuceń TCP RST/5xx!), Traffic (Gbps, PPS, CPS, aktywne prefiksy BGP), Errors (błędy CRC/FCS interfejsów, odrzucenia pakietów, błędy TLS, HTTP 502/504 na Ingress/LB) oraz Saturation (odrzucenia w kolejkach wyjściowych, zajętość tablic `nf_conntrack`/NAT, % TCAM, wysycenie członków ECMP).'
        },
        {
          term: 'Change Failure Rate (CFR) i bramkowanie wdrożeń',
          detail: 'CFR = `(zmiany sieciowe powodujące incydent, awaryjny rollback lub degradację SLO) / (wszystkie zmiany sieciowe)`. Wysoki CFR sygnalizuje brak zautomatyzowanej walidacji (kontrole wstępne Batfish/pyATS, kręgi kanarkowe). Gdy Error Budget spadnie do zera, niepilne zmiany funkcji i topologii zostają zamrożone, a inżynierowie koncentrują się wyłącznie na automatyzacji niezawodności.'
        },
        {
          term: 'Bezobwiniające RCA: Symptom vs Trigger vs Root Cause',
          detail: 'Symptom = obserwowalny skutek („p99 kasy wzrosło do 4.8 s; 12% błędów 504 na Ingress”). Trigger = bezpośrednie zdarzenie („Inżynier wypchnął zmianę BGP MED o 14:02 UTC”). Root Cause(s) = ukryte wady systemowe („Zapasowy tunel WAN nie miał MSS clamping i wstępnej walidacji syntetycznej oraz brakowało automatycznej bramki przerwania canary”). Błąd ludzki jest symptomem braku barier ochronnych, nigdy przyczyną źródłową.'
        }
      ],
      architectureDetails: [
        'Mierzenie właściwego sieciowego SLI: unikaj definiowania sieciowych SLI na podstawie CPU pojedynczego urządzenia lub niekolidującego flappu redundantnego portu. Mierz SLI ścieżki jak najbliżej użytkowników i obciążeń: syntetyczne sondy blackbox (TCP/TLS/DNS/HTTP na każdej ścieżce huba/oddziału/Ingress) w połączeniu ze wskaźnikiem błędów Ingress/Gateway (`5xx` + resetowane połączenia) i licznikami odrzuceń ogonowych (tail-drop).',
        'Dlaczego średnie ukrywają awarie sieci: regionalne łącze WAN z 3% strat pakietów w mikroburstach potrafi utrzymać średni ping RTT na 22 ms, podczas gdy retransmisje TCP podbijają p99 opóźnienia TLS/API z 80 ms do 3 500 ms. Zawsze wyrażaj SLI opóźnienia poprzez kwantyle histogramów (`p95`/`p99`) lub jawne progi „udane żądania poniżej T ms”.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: egzekwowanie zamrożeń zmian z powodu Error Budget lub automatycznego przerywania wdrożeń kanarkowych wymaga zwalidowanych, wysokosygnałowych SLI ze zsynchronizowanymi zegarami NTP i niezawodną telemetrią zdrowia — w przeciwnym razie uszkodzone sondy monitoringu fałszywie zablokują krytyczne łatanie bezpieczeństwa. Z kolei prowadzenie przeglądów poincydentowych w duchu szukania winnych („inżynier zapomniał X”) tłumi zgłaszanie incydentów i gwarantuje powtarzanie się awarii.',
        'Deterministyczny protokół rollbacku i mitygacji: podczas aktywnego alarmu szybkiego spalania SLO (`>14.4x`) stawiaj Mean Time to Recover (MTTR) ponad natychmiastową informatyką śledczą przyczyny źródłowej: (1) skoreluj ostatnie zmiany w oknie wyzwalacza (`git log` / NetBox / CI/CD), (2) wykonaj wcześniej przetestowany rollback (np. wycofaj politykę BGP, przywróć trasę Ingress/Gateway, opróżnij wadliwy węzeł ECMP), by zatrzymać wypalanie budżetu błędów, (3) zbierz ulotny stan diagnostyczny (`tcpdump`, `hubble`, `show tech`) asynchronicznie oraz (4) ukończ bezobwiniający postmortem w ciągu 48 godzin.'
      ],
      cliTitles: [
        'Reguły wielooknowego alertowania Burn-Rate dla sieciowego SLO (Prometheus / Alertmanager)',
        'Szablon bezobwiniającego sieciowego postmortemu i rozliczania Error Budget'
      ],
      comparisonTable: {
        title: 'Porównanie starszego alertowania progowego NMS vs Network SRE SLO Burn-Rate',
        headers: ['Wymiar', 'Starsze alertowanie progowe', 'Network SRE SLO + Burn-Rate'],
        rows: [
          [
            'Główny sygnał',
            'CPU urządzenia %, pamięć, upadek pojedynczego interfejsu',
            'SLI odczuwane przez użytkownika/ścieżkę (sukces sond, p99 opóźnienia, Ingress 5xx/odrzucenia)'
          ],
          [
            'Flap łącza redundantnego',
            'Budzi dyżurnego nawet gdy ECMP/HA przejęło ruch z 0% strat',
            'Rejestrowane jako degradacja pojemności/zgłoszenie; budzi TYLKO gdy pali się SLO użytkownika'
          ],
          [
            'Szare awarie (1–3% strat)',
            'Całkowicie przeoczone (interfejs `UP/UP` świeci na zielono)',
            'Wychwycone natychmiast przez opóźnienie p99 i spalanie błędów sond syntetycznych'
          ],
          [
            'Zarządzanie ryzykiem zmian',
            'Ręczne akceptacje w kalendarzu CAB',
            'Automatyczne zamrożenie przez Error Budget + pętla zwrotna Change Failure Rate (CFR)'
          ]
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie cierpią na silne zmęczenie alarmami od alertów interfejsów i CPU, a mimo to klienci zgłaszają „ciche” przycięcia, które nigdy nie wyzwoliły alarmu',
          causes: [
            'Alerty są podpięte pod surowe przyczyny infrastrukturalne (flappy portów redundantnych, skoki CPU) zamiast pod SLI widoczne dla użytkownika.',
            'Monitoring używa 5-minutowych średnich i małych pingów ICMP, które pozostają zielone podczas 2% odrzuceń mikroburstowych lub czarnych dziur MTU.'
          ],
          resolution: [
            'Przepnij alerty wybudzające na wielooknowe tempa spalania SLO zasilane przez realistyczne ładunkowo sondy syntetyczne + wskaźniki błędów Ingress.',
            'Zdegraduj pojedyncze flappy łącz redundantnych do automatycznych zgłoszeń lub przepływów samonaprawy, dopóki nasycenie pojemności ECMP nie zagraża SLO.'
          ]
        },
        {
          symptom: 'Powtarzające się awarie sieciowe dzielą ten sam wniosek z postmortemu: „Operator zrobił literówkę w BGP route-map; przypomniano zespołowi o dokładniejszym sprawdzaniu CLI”',
          causes: [
            'Postmortem zatrzymał się na Triggerze („błąd ludzki”) zamiast dotrzeć do systemowych Root Causes (ręczna edycja CLI bez walidacji schematu, dry-run diff ani wycofania canary).'
          ],
          resolution: [
            'Przeformułuj RCA: potraktuj dopuszczenie ręcznej edycji CLI jako Root Cause, zakaż ręcznych zmian produkcyjnych route-map bez kontroli GitOps CI (Batfish/schemat YAML) i wymagaj wcześniej przetestowanych bramek rollbacku.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego platforma korporacyjna powinna ustawiać swoje wewnętrzne Network SLO ściśle ostrzej niż zewnętrzne SLA dla klienta i jak Error Budgets regulują tempo zmian?',
          a: 'SLA wiąże się z karami umownymi lub finansowymi przy naruszeniu; ustawienie ostrzejszego wewnętrznego SLO (np. 99.95% SLO vs 99.9% SLA) tworzy operacyjny margines bezpieczeństwa, dzięki czemu alerty inżynierskie i zamrożenia włączają się przed złamaniem zobowiązań zewnętrznych. Error Budget (`1 - SLO`) przekształca niezawodność we wspólny ilościowy zasób: dopóki budżet jest dostępny, zespoły szybko wdrażają modernizacje i zmiany topologii; jeśli nieplanowane awarie wyczerpią budżet, niepilne zmiany funkcji zostają zamrożone aż do odbudowania marginesu zautomatyzowanymi zabezpieczeniami.'
        },
        {
          q: 'W sieciowym przeglądzie poincydentowym jak czysto odróżnić Symptom, Trigger i Root Cause, gdy zmiana BGP wywołała awarię regionalną?',
          a: 'Symptom to to, czego doświadczają użytkownicy i SLI (np. „14% utraty pakietów oraz timeouty API w US-East przez 12 minut”). Trigger to bezpośrednie zdarzenie inicjujące przejście (np. „Zmiana BGP route-map CHG-104 skierowała ruch do zapasowego peera”). Root Cause obejmuje leżące u podstaw wady systemowe — takie jak brak zautomatyzowanej walidacji limitu prefiksów, brak wdrożenia kanarkowego i niemonitorowane wysycenie łącza zapasowego — które pozwoliły jednej zmianie rozlać się w poważną awarię.'
        },
        {
          q: 'Dlaczego wielooknowe alertowanie tempa zużycia (multi-window burn-rate alerting) przewyższa statyczne alerty „opóźnienie > X ms” lub „błędy > 1%”?',
          a: 'Statyczne progi współczynnika błędów albo przeoczają powolne degradacje (0.2% błędów przez 3 tygodnie po cichu wyczerpuje 99.9% SLO), albo wywołują burze alertów podczas krótkich 30-sekundowych przełączeń awaryjnych. Reguły wielooknowego burn-rate wymagają, aby zarówno długie okno (np. 1h), jak i krótkie okno potwierdzające (5m) przekroczyły docelowe tempo spalania (np. 14.4x), gwarantując szybkie wybudzenie przy prawdziwych awariach i natychmiastowe wygaszenie alarmu zaraz po udanym rollbacku.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wyliczanie sieciowych Error Budgets i tworzenie bezobwiniającego RCA',
        objectives: [
          'Obliczyć miesięczne budżety błędów oraz wielooknowe progi burn-rate dla sieciowych SLO `99.9%` vs `99.99%`.',
          'Przekształcić raport incydentu pełen obwiniania w ustrukturyzowane bezobwiniające RCA rozdzielające Symptom, Trigger i systemowe Root Causes.'
        ],
        steps: [
          'Oblicz całkowity dopuszczalny czas przestoju lub błędnych sond w ciągu 30 dni (43 200 minut) dla `99.9%` (43.2 min) i `99.99%` (4.32 min).',
          'Wyznacz współczynnik błędów odpowiadający tempu spalania `14.4x` przy SLO `99.9%` (`14.4 * 0.001 = 1.44%`) i prześledź, dlaczego 10-minutowa awaria pochłania ~33% miesięcznego budżetu `99.99%`.',
          'Weź zasymulowaną awarię, w której inżynier wkleił błędną listę dozwolonych VLAN-ów na trunku w oknie serwisowym, i napisz bezobwiniające RCA wskazujące 3 systemowe przyczyny źródłowe (np. brak lintera `switchport trunk allowed vlan add`, brak pre-commit diff, brak automatycznego rollbacku po dead-man timerze).'
        ]
      }
    }
  );

  // Attach concise architectural designBrief translations for all 18 Batch 1 topics
  const designBriefs = [
    [
      'core-engineering',
      'core-tcp-state-congestion',
      'Усувайте простої TCP на LFN-каналах через аудит черг SYN/Accept, перевірку Window Scaling/SACK за RFC 7323 end-to-end, пару BBR + qdisc `fq` та ізоляцію сліпих зон SYN-проксі й балансувальників.',
      'Eliminuj przestoje TCP na łączach LFN przez audyt kolejek SYN/Accept, weryfikację Window Scaling/SACK z RFC 7323 end-to-end, parowanie BBR z `fq` qdisc i izolację martwych stref SYN-proxy/LB.'
    ],
    [
      'core-engineering',
      'core-quic-http3-tls13',
      'Проєктуйте edge-слухачі HTTP/3 поверх QUIC з DCID-балансуванням L4, перевіркою 1200B path-MTU, захистом `0-RTT` від replay та чистим fallback NGFW `UDP/443` без затримок Happy Eyeballs.',
      'Projektuj edge-listenery HTTP/3 po QUIC z równoważeniem L4 po DCID, testem path-MTU 1200B, ochroną `0-RTT` przed replay i czystym fallbackiem NGFW `UDP/443` bez przestojów Happy Eyeballs.'
    ],
    [
      'core-engineering',
      'core-ipv6-nat64-464xlat',
      'Переводьте кампуси з подвійного стеку на доступ IPv6-only із `PREF64`/DNS64, stateful PLAT NAT64, кінцевим CLAT (464XLAT) і запасом MTU 20B для трансляції заголовків.',
      'Przełączaj kampusy z ciężkiego Dual-Stack na dostęp IPv6-only oparty o `PREF64`/DNS64, stanowy PLAT NAT64, końcowy CLAT (464XLAT) oraz zapas 20B MTU dla translacji nagłówków.'
    ],
    [
      'core-engineering',
      'core-ospfv3-ipv6-design',
      'Проєктуйте двостекні ядра OSPFv3 з ненумерованими P2P-лінками `FE80`, стабільністю Type 8/9 PRC, збереженням NSSA Forwarding-Address при `prefix-suppression` та сумаризацією на ABR.',
      'Projektuj dwustosowe rdzenie OSPFv3 z nienumerowanymi łączami P2P `FE80`, stabilnością PRC Type 8/9, zachowaniem NSSA Forwarding-Address przy `prefix-suppression` i sumaryzacją ABR.'
    ],
    [
      'core-engineering',
      'ot-purdue-iec62443-conduits',
      'Сегментуйте клітини OT рівнів Purdue 0–3 у зони й канали IEC 62443 із демілітаризованою зоною IT/OT Level 3.5, захистом детермінізму PROFINET/OPC UA та пасивним brownfield NAC.',
      'Segmentuj komórki OT poziomów Purdue 0–3 w strefy i konduity IEC 62443 ze strefą DMZ IT/OT Level 3.5, ochroną determinizmu PROFINET/OPC UA i pasywnym onboardingiem brownfield NAC.'
    ],
    [
      'aruba',
      'aruba-ekahau-warehouse-rf',
      'Проєктуйте Wi-Fi для висотних складських рядів із секторними антенами, валідацією Ekahau APoS на висоті 1,5 м, тюнінгом роумінгу 802.11k/r/v для AGV/сканерів та 6 GHz AFC Standard Power.',
      'Projektuj Wi-Fi w wysokich alejkach magazynowych z antenami kierunkowymi, pomiarami Ekahau APoS na wysokości 1,5 m, strojeniem roamingu 802.11k/r/v dla AGV/skanerów oraz pasmem 6 GHz AFC Standard Power.'
    ],
    [
      'aruba',
      'aruba-edgeconnect-sdwan',
      'Проєктуйте Business Intent Overlays у EdgeConnect із бондингом MPLS/Broadband/5G, тюнінгом FEC/POC Path Conditioning, шаблонами Orchestrator і детермінованим локальним проривом у SSE.',
      'Projektuj Business Intent Overlays w EdgeConnect łącząc MPLS/Broadband/5G, dostrajanie FEC/POC Path Conditioning, szablony Orchestrator oraz deterministyczny lokalny breakout do SSE.'
    ],
    [
      'palo-alto',
      'pan-policy-zone-nat-deep',
      'Застосовуйте послідовність пошуку PAN-OS (pre-NAT IP + post-NAT зона), проєктуйте DIPP/DNAT/Bidirectional/U-Turn NAT із hairpin SNAT і тестуйте збіг політик до коміту.',
      'Stosuj sekwencję analizy PAN-OS (adres pre-NAT + strefa post-NAT), projektuj reguły DIPP/DNAT/Bidirectional/U-Turn NAT z hairpin SNAT i weryfikuj dopasowanie reguł przed commitem.'
    ],
    [
      'palo-alto',
      'pan-wildfire-dns-security',
      'Стандартизуйте Security Profile Groups у міжзонних правилах, впроваджуйте внутрішній DNS sinkhole для атрибуції хостів перед NAT і керуйте винятками Threat/WildFire з жорстким скоупом.',
      'Standaryzuj Security Profile Groups na regułach między-strefowych, wdrażaj wewnętrzny DNS sinkhole z atrybucją przed NAT i zarządzaj wyjątkami Threat/WildFire o wąskim zakresie.'
    ],
    [
      'palo-alto',
      'pan-ipsec-ikev2-routebased',
      'Будуйте Route-Based IKEv2 IPsec на інтерфейсах `tunnel.x` із вирівнюванням Proxy-ID під ASA/FortiGate, захистом від асиметрії ECMP/VR і обмеженням TCP MSS до `<=1380` байтів.',
      'Buduj Route-Based IKEv2 IPsec na interfejsach `tunnel.x` ze zgodnością Proxy-ID dla ASA/FortiGate, ochroną przed asymetrią ECMP/VR oraz zaciskaniem TCP MSS do `<=1380` bajtów.'
    ],
    [
      'palo-alto',
      'pan-enterprise-firewall-migration',
      'Виконуйте поетапну міграцію FortiGate/ASA на PAN-OS після Expedition EOL через Python/API-нормалізацію, хвильові перемикання, Policy Optimizer для App-ID і 15-хвилинний план відкату.',
      'Realizuj etapową migrację FortiGate/ASA do PAN-OS po zakończeniu wsparcia Expedition przez normalizację Python/API, przełączenia falowe, konwersję Policy Optimizer App-ID i 15-minutowy rollback.'
    ],
    [
      'cloud',
      'cloud-aws-tgw-gwlb-inspection',
      'Масштабуйте симетричну інспекцію East-West та North-South в AWS за допомогою TGW Appliance Mode, Gateway Load Balancer Geneve (UDP/6081) та ізоляції сервісів через PrivateLink.',
      'Skaluj symetryczną inspekcję East-West oraz North-South w AWS z użyciem trybu TGW Appliance Mode, Gateway Load Balancer Geneve (UDP/6081) oraz separacji usług przez PrivateLink.'
    ],
    [
      'cloud',
      'cloud-azure-vwan-expressroute',
      'Порівнюйте Azure vWAN Routing Intent і DIY Hub-and-Spoke NVA з Azure Route Server, впроваджуйте active/active ExpressRoute BGP+BFD і захищайте GatewaySubnet від петель `0.0.0.0/0`.',
      'Porównuj Azure vWAN Routing Intent i własny Hub-and-Spoke NVA z Azure Route Server, wdrażaj active/active ExpressRoute BGP+BFD oraz chroń GatewaySubnet przed pętlą `0.0.0.0/0`.'
    ],
    [
      'cloud',
      'cloud-multicloud-hybrid-dns',
      'Поєднуйте AWS та Azure через Private NAT для перекритих M&A CIDR, безпетльовий Split-DNS між Route 53 і Azure Private Resolver та контроль витрат міжзонного egress FinOps.',
      'Łącz AWS i Azure stosując Private NAT dla nakładających się CIDR po M&A, bezpętlowy Split-DNS między Route 53 a Azure Private Resolver oraz kontrolę kosztów FinOps ruchu między-AZ.'
    ],
    [
      'cloud-native',
      'k8s-namespaces-veth-cni-paths',
      'Трасуйте шлях пакета Pod `netns` -> `veth` -> `kube-proxy` (IPVS/nftables) проти L7 Gateway API, вмикайте `ReferenceGrant` між неймспейсами та безпечний `externalTrafficPolicy: Local`.',
      'Śledź ścieżkę pakietów Pod `netns` -> `veth` -> `kube-proxy` (IPVS/nftables) vs L7 Gateway API, egzekwuj `ReferenceGrant` między namespace i bezpieczny `externalTrafficPolicy: Local`.'
    ],
    [
      'cloud-native',
      'k8s-cilium-ebpf-bgp-hubble',
      'Замінюйте `kube-proxy` iptables на Cilium eBPF socket-LB/tc/XDP, будуйте `CiliumBGPClusterConfig` піринг із ToR без оверлеїв та фіксуйте дропи L3/L4/L7 у реальному часі через Hubble.',
      'Zastępuj `kube-proxy` iptables przez Cilium eBPF socket-LB/tc/XDP, zestawiaj peering `CiliumBGPClusterConfig` z ToR dla natywnego routingu PodCIDR i analizuj dropy L3/L4/L7 w Hubble.'
    ],
    [
      'cloud-native',
      'k8s-calico-mtu-encap-tshoot',
      'Обчислюйте точний MTU `veth` для Native BGP, IP-in-IP і VXLAN, мігруйте BIRD full-mesh на Route Reflectors та забезпечуйте симетричне повернення через NGFW при вимкненому `natOutgoing`.',
      'Wyliczaj dokładne MTU `veth` dla Native BGP, IP-in-IP oraz VXLAN, migruj full-mesh BIRD na Route Reflectory i gwarantuj symetryczny powrót przez NGFW przy wyłączonym `natOutgoing`.'
    ],
    [
      'cloud-native',
      'sre-sli-slo-blameless-rca',
      'Визначайте канальні мережеві SLI (синтетика + Gateway 5xx + дропи), налаштовуйте багатовіконні алерти `14.4x`/`3x` Error Budget, контролюйте CFR і ведіть беззвинувачувальні RCA.',
      'Definiuj sieciowe SLI ścieżki (syntetyki + Gateway 5xx + dropy), konfiguruj wielooknowe alerty `14.4x`/`3x` Error Budget, bramkuj wdrożenia przez CFR i prowadź bezobwiniające RCA.'
    ]
  ];

  for (const [vendorId, topicId, ukBrief, plBrief] of designBriefs) {
    const ukT = root.uk?.vendors?.[vendorId]?.topics?.[topicId];
    const plT = root.pl?.vendors?.[vendorId]?.topics?.[topicId];
    if (ukT) ukT.designBrief = ukBrief;
    if (plT) plT.designBrief = plBrief;
  }
})();
