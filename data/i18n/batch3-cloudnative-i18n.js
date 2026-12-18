// Localized Batch 3 additions for Cloud-Native, Linux Kernel Networking, Container/Kubernetes, Cilium & Calico (+25 Topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, YAML/Python/shell snippets, protocol names, and industry acronyms remain strictly in English.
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

  ensureVendor('uk', 'cloud-native');
  ensureVendor('pl', 'cloud-native');

  const regCat = (id, ukCat, plCat) => {
    ensureVendor('uk', 'cloud-native').categories[id] = ukCat;
    ensureVendor('pl', 'cloud-native').categories[id] = plCat;
  };

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'cloud-native').subcategories[id] = ukSub;
    ensureVendor('pl', 'cloud-native').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'cloud-native').topics[id] = ukTopic;
    ensureVendor('pl', 'cloud-native').topics[id] = plTopic;
  };

  // =========================================================================
  // CATEGORIES (3)
  // =========================================================================
  regCat(
    'linux-kernel-networking',
    {
      name: 'Мережа ядра Linux, маршрутизація, Netfilter та діагностика',
      summary: 'Глибока механіка просування пакетів у ядрі Linux: netns/veth/bridge проти OVS, policy routing і ECMP L3/L4-хешування, збирання сміття ARP/NDP і ARP flux, агрегація LACP/VLAN/VRF, nf_conntrack та nftables, SNAT/MASQUERADE/rp_filter, PMTUD/MSS clamping і телеметрія ss/nstat/ethtool/dropwatch.'
    },
    {
      name: 'Sieci jądra Linux, routing, Netfilter i diagnostyka',
      summary: 'Głęboka mechanika przekazywania pakietów w jądrze Linux: netns/veth/bridge vs OVS, policy routing i haszowanie ECMP L3/L4, odśmiecanie ARP/NDP i ARP flux, agregacja LACP/VLAN/VRF, nf_conntrack i nftables, SNAT/MASQUERADE/rp_filter, PMTUD/MSS clamping oraz telemetria ss/nstat/ethtool/dropwatch.'
    }
  );

  regCat(
    'container-k8s-network-engineering',
    {
      name: 'Мережева інженерія контейнерів і Kubernetes',
      summary: 'Мережева архітектура контейнерів і Kubernetes: від драйверів Docker bridge/host/overlay/macvlan/ipvlan і 127.0.0.11 DNS до Pod/Node IPAM, Service VIP, EndpointSlices і Topology Aware Routing, CoreDNS ndots:5 та NodeLocal DNSCache, режимів kube-proxy, Gateway API й ExternalDNS, а також інтеграції з корпоративними NGFW Palo Alto/FortiGate.'
    },
    {
      name: 'Inżynieria sieci kontenerowych i Kubernetes',
      summary: 'Architektura sieciowa kontenerów i Kubernetes: od sterowników Docker bridge/host/overlay/macvlan/ipvlan oraz DNS 127.0.0.11 przez Pod/Node IPAM, Service VIP, EndpointSlices i Topology Aware Routing, CoreDNS ndots:5 i NodeLocal DNSCache, tryby kube-proxy, Gateway API i ExternalDNS, aż po integrację z korporacyjnymi NGFW Palo Alto/FortiGate.'
    }
  );

  regCat(
    'cilium-calico-cni-deep-dive',
    {
      name: 'Глибокий розбір Cilium eBPF, масштабування Calico та наскрізне трасування корпоративних пакетів',
      summary: 'Глибока CNI-інженерія: хуки Cilium eBPF (connect/sendmsg, tc, XDP, tail calls bpf_lxc), CiliumIdentity проти IP-екранів, форензика потоків/відкидань у Hubble, Cilium BGP v2 + LB-IPAM із ToR, нативна маршрутизація проти VXLAN/Geneve + EDT/BBR, масштабування Calico BIRD Route Reflectors і Typha, баги розвантаження CrossSubnet IPIP/VXLAN та повне покрокове трасування корпоративного пакета.'
    },
    {
      name: 'Zaawansowany Cilium eBPF, skalowanie Calico i pełne śledzenie pakietów korporacyjnych',
      summary: 'Głęboka inżynieria CNI: punkty zaczepienia Cilium eBPF (connect/sendmsg, tc, XDP, tail calls bpf_lxc), CiliumIdentity vs zapory IP, analiza przepływów/odrzuceń w Hubble, Cilium BGP v2 + LB-IPAM z przełącznikami ToR, routing natywny vs VXLAN/Geneve + EDT/BBR, skalowanie Calico BIRD Route Reflectors i Typha, błędy odciążania CrossSubnet IPIP/VXLAN oraz pełna ścieżka pakietu korporacyjnego.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (6)
  // =========================================================================
  regSub(
    'linux-isolation-switching-routing',
    {
      name: 'Мережеві простори імен, Policy Routing, таблиці сусідів, LACP і VRF',
      summary: 'Ізоляція netns у ядрі, veth/bridge VLAN filtering проти Open vSwitch, правила ip rule і ECMP-хешування, пороги GC для ARP/NDP і ARP flux, а також 802.3ad LACP + 802.1Q + маршрутизація Linux VRF L3MDEV.'
    },
    {
      name: 'Przestrzenie nazw sieciowych, Policy Routing, tablice sąsiadów, LACP i VRF',
      summary: 'Izolacja netns w jądrze, veth/bridge VLAN filtering vs Open vSwitch, reguły ip rule i haszowanie ECMP, progi GC dla ARP/NDP i ARP flux oraz 802.3ad LACP + 802.1Q + przekazywanie Linux VRF L3MDEV.'
    }
  );

  regSub(
    'linux-netfilter-mtu-diagnostics',
    {
      name: 'Netfilter Conntrack, NAT/rp_filter, PMTUD/MSS і форензика відкидань ядра',
      summary: 'Проходження хуків Netfilter, хеш-бакети nf_conntrack і тихі відкидання при переповненні таблиці, набори nftables, SNAT/MASQUERADE проти асиметричних скидань rp_filter, чорні діри PMTUD Type 3 Code 4 із GSO/GRO та MSS clamping, і діагностика через ss/nstat/ethtool/dropwatch/SoftIRQ.'
    },
    {
      name: 'Netfilter Conntrack, NAT/rp_filter, PMTUD/MSS i analiza odrzuceń jądra',
      summary: 'Przejście przez punkty Netfilter, koszyki haszujące nf_conntrack i ciche odrzucenia przepełnienia tablicy, zbiory nftables, SNAT/MASQUERADE vs asymetryczne odrzucenia rp_filter, czarne dziury PMTUD Type 3 Code 4 z GSO/GRO i MSS clamping oraz diagnostyka ss/nstat/ethtool/dropwatch/SoftIRQ.'
    }
  );

  regSub(
    'container-pod-ipam-services',
    {
      name: 'Драйвери контейнерів, Pod/Node IPAM, Service VIP і EndpointSlices',
      summary: 'Механіка Docker bridge/docker0/host/macvlan/ipvlan/overlay, вичерпання PodCIDR IPAM і маршрути вузлів Kubernetes, моделі Service ClusterIP/NodePort/LoadBalancer/Headless та EndpointSlices + Topology Aware Routing проти гонок conntrack.'
    },
    {
      name: 'Sterowniki kontenerów, Pod/Node IPAM, Service VIP i EndpointSlices',
      summary: 'Mechanika Docker bridge/docker0/host/macvlan/ipvlan/overlay, wyczerpanie PodCIDR IPAM i trasy węzłów Kubernetes, modele Service ClusterIP/NodePort/LoadBalancer/Headless oraz EndpointSlices + Topology Aware Routing vs wyścigi conntrack.'
    }
  );

  regSub(
    'k8s-dns-proxy-gateway-ngfw',
    {
      name: 'CoreDNS, режими kube-proxy, Gateway API та інтеграція з корпоративними NGFW',
      summary: 'Плагіни CoreDNS loop/forward, підсилення ndots:5 і NodeLocal DNSCache, режими kube-proxy iptables/IPVS/nftables/eBPF та чорні діри плавного завершення, Ingress проти Gateway API + ExternalDNS + MetalLB/Cilium VIP, а також інтеграція з NGFW Palo Alto/FortiGate.'
    },
    {
      name: 'CoreDNS, tryby kube-proxy, Gateway API i integracja z korporacyjnymi NGFW',
      summary: 'Wtyczki CoreDNS loop/forward, amplifikacja ndots:5 i NodeLocal DNSCache, tryby kube-proxy iptables/IPVS/nftables/eBPF oraz czarne dziury zamykania Podów, Ingress vs Gateway API + ExternalDNS + MetalLB/Cilium VIP oraz integracja z NGFW Palo Alto/FortiGate.'
    }
  );

  regSub(
    'cilium-ebpf-bgp-observability',
    {
      name: 'Площина даних Cilium eBPF, ідентичність безпеки, Hubble і ToR BGP Peering',
      summary: 'Хуки Cilium socket/tc/XDP і tail calls bpf_lxc, кешування числових CiliumIdentity проти ротації IP ACL, налагодження скидань у кільцевому буфері Hubble і декодування cilium monitor, інтеграція Cilium BGP Control Plane v2 + LB-IPAM з Arista/Juniper/Cisco ToR та нативна маршрутизація проти VXLAN/Geneve + EDT/BBR.'
    },
    {
      name: 'Płaszczyzna danych Cilium eBPF, bezpieczeństwo tożsamości, Hubble i ToR BGP Peering',
      summary: 'Punkty Cilium socket/tc/XDP i tail calls bpf_lxc, buforowanie numerycznych CiliumIdentity vs rotacja list IP ACL, debugowanie odrzuceń w buforze pierścieniowym Hubble i dekodowanie cilium monitor, integracja Cilium BGP Control Plane v2 + LB-IPAM z Arista/Juniper/Cisco ToR oraz routing natywny vs VXLAN/Geneve + EDT/BBR.'
    }
  );

  regSub(
    'calico-scale-e2e-packet-traces',
    {
      name: 'Масштабування Calico BIRD/Typha, траблшутинг розвантаження тунелів і наскрізне трасування',
      summary: 'BGP Route Reflectors у Calico BIRD, масштабування Typha та афінність/позичання блоків IPPool, помилки контрольних сум NIC у CrossSubnet IPIP/VXLAN і діагностика політик calicoctl, а також повний покроковий розбір корпоративного пакета від ноутбука через NGFW, Gateway, Service і Pod до зовнішньої БД.'
    },
    {
      name: 'Skalowanie Calico BIRD/Typha, diagnostyka odciążania tuneli i pełne śledzenie pakietu',
      summary: 'BGP Route Reflectors w Calico BIRD, skalowanie Typha i powinowactwo/pożyczanie bloków IPPool, błędy sum kontrolnych NIC w CrossSubnet IPIP/VXLAN oraz diagnostyka polityk calicoctl, a także kompletne śledzenie pakietu korporacyjnego krok po kroku od laptopa przez NGFW, Gateway, Service i Pod do zewnętrznej bazy danych.'
    }
  );

  // =========================================================================
  // TOPIC 1: cn-linux-netns-veth-bridge
  // =========================================================================
  regTopic(
    'cn-linux-netns-veth-bridge',
    {
      title: 'Мережеві простори імен Linux (netns), пари veth, фільтрація VLAN у bridge і порівняння з OVS',
      designBrief: 'Побудуйте ізольовані мережеві простори імен Linux, з’єднані через пари veth із VLAN-свідомим мостом Linux (vlan_filtering 1), дослідіть старіння MAC у FDB і стани STP та оцініть компроміси між Linux bridge та Open vSwitch (OVS).',
      overview: 'Кожен контейнерний рантайм і вузол Kubernetes спирається на два базові примітиви ядра Linux: мережеві простори імен (`netns`) для ізоляції стеків L2/L3 та пари віртуального Ethernet (`veth`) для перекидання пакетів крізь межі просторів імен. При комутації кількох навантажень на хості старші інженери замінюють застарілу плутанину з десятків мостів (`br-vlan10`, `br-vlan20`) на єдиний VLAN-свідомий міст Linux (`vlan_filtering 1`), керований через `bridge fdb` і `bridge vlan` — або обирають Open vSwitch (`ovs-vswitchd` + кеш megaflow ядра), коли потрібні програмний OpenFlow-пошук і апаратне розвантаження тунелів.',
      keyConcepts: [
        {
          term: 'Область ізоляції мережевого простору імен (`netns`)',
          detail: 'Кожен `netns` містить незалежний екземпляр мережевих інтерфейсів, петльового інтерфейсу (`lo`), адрес IPv4/IPv6, таблиць маршрутизації (`FIB`), таблиць сусідів (ARP/NDP), таблиць сокетів і хуків `netfilter`/`nftables`. Процеси входять через `setns()` (`ip netns exec` або `nsenter -t <PID> -n`); зауважте, що частина параметрів у `/proc/sys/net/` є локальними для `netns`, тоді як глобальні ліміти (наприклад, `nf_conntrack_max` чи кільцеві буфери NIC) залишаються спільними або прив’язаними до `init_net`.'
        },
        {
          term: 'Механіка каналу `veth` і успадкування розвантаження (Offload)',
          detail: 'Пара `veth` поводиться як повнодуплексний перехресний патч-корд Ethernet: виклик `dev_queue_xmit()` на кінці A безпосередньо запускає `netif_rx()` на кінці B в іншому просторі імен (минаючи DMA фізичної карти NIC). Тримайте обидві сторони в стані `UP` і звіряйте паритет `MTU` — розбіжність MTU між `eth0` Pod та `veth` хоста мовчки відкидає завеликі вихідні кадри. Також пам’ятайте, що `veth` вимикає програмну перевірку контрольних сум (`tx-checksumming` спрацьовує лише за потреби при виході на реальні NIC).'
        },
        {
          term: 'VLAN-свідомий міст Linux (`vlan_filtering 1`) і `bridge fdb` / `bridge vlan`',
          detail: 'Увімкнення `ip link set br0 type bridge vlan_filtering 1` перетворює один міст Linux на віртуальний комутатор IEEE 802.1Q (замість окремого мосту на кожен VLAN). Порти отримують явні прив’язки PVID/untagged access (`bridge vlan add dev veth1 vid 100 pvid untagged`) або транки (`bridge vlan add dev eth1 vid 100,200`), тоді як `bridge fdb show` показує вивчені прив’язки MAC-до-порту й `ageing_time` (типово `300s`).'
        },
        {
          term: 'Режим `hairpin on` та пастка `br_netfilter`',
          detail: 'Типово міст Linux відкидає кадри, що намагаються вийти через той самий порт, з якого увійшли (split-horizon). Петля NAT контейнерів/VM (Pod A -> Service VIP -> DNAT назад до Pod A через той самий міст `cni0`) потребує `bridge link set dev <veth> hairpin on`. Крім того, завантаження модуля ядра `br_netfilter` із `net.bridge.bridge-nf-call-iptables=1` пропускає L2-кадри моста крізь L3 `iptables`/`nftables` — корисно для фільтрації Docker/K8s, але катастрофічно для пропускної здатності, якщо випадково лишити на чистому L2-гіпервізорі.'
        },
        {
          term: 'Linux Bridge проти Open vSwitch (OVS)',
          detail: 'Нативний Linux bridge працює повністю в просторі ядра з детермінованою вартістю CPU, нульовою залежністю від демонів user-space і підтримкою апаратного розвантаження `switchdev` на SmartNIC/NOS (Cumulus/SONiC). Open vSwitch додає таблиці конвеєра OpenFlow, stateful conntrack і нативні порти VXLAN/Geneve/GRE через slowpath у user-space (`ovs-vswitchd`) + кеш megaflow ядра — ціною стрибків затримки upcall при високому оберті потоків.'
        }
      ],
      architectureDetails: [
        'Шлях пакета всередині хоста з VLAN-свідомим мостом Linux: пакет від процесу в `netns-app1` проходить маршрутизацію/`netfilter` `netns-app1` -> `eth0` (`veth1a`) -> перетинає межу в кореневий `netns` хоста на `veth1b` -> потрапляє на вхід `br0` (`br_handle_frame`). Якщо `vlan_filtering=1` і `veth1b` має `pvid 110 untagged`, міст додає внутрішній тег VLAN `110`, шукає `(VLAN 110, dstMAC)` у `bridge fdb` і або пересилає у тегований транк `eth1` (на фізичний комутатор ToR), або знімає VLAN `110` у бік нетегованого локального `veth2b`.',
        'Інтеграція з фізичним комутатором ToR і корпоративною мережею: НІКОЛИ не вмикайте STP (`stp_state 1`) на мостах хоста, що дивляться в серверні порти доступу ToR MLAG/vPC/EVPN, без явного погодження — несподівані Linux BPDU миттєво активують `BPDU Guard` (`err-disabled`) на комутаторах Cisco/Arista/Juniper ToR! Вимикайте STP (`stp_state 0`) на підключених до leaf контейнерних мостах і спирайтеся на безпетльові L3/veth-топології або апаратний LACP із `spanning-tree portfast edge` / `bpduguard` на боці комутатора.',
        'Передумови та попередження про операційний ризик: увімкнення `vlan_filtering 1` на активному мості Linux, що передає бойовий трафік VM чи контейнерів, миттєво обриває весь тегований і нетегований трафік, доки кожен підлеглий порт і сам інтерфейс моста (`bridge vlan add dev br0 vid <ID> self`) не отримають явних записів VLAN! Так само несподіване завантаження `br_netfilter` піддає високошвидкісні L2-потоки «схід-захід» обмеженням `nf_conntrack` та правилам брандмауера хоста.',
        'Детермінований відкат: перед зміною живих мостів або sysctl `br_netfilter` збережіть `ip -d link show`, `bridge vlan show`, `bridge fdb show` і `sysctl net.bridge` у `/tmp/net-baseline.txt`. Щоб чисто повернути тестову топологію, видаліть лише одноразовий міст і об’єкти `netns` (`ip netns del ns-app1; ip netns del ns-app2; ip link del br-lab`), що автоматично прибере приєднані пари `veth` без впливу на інтерфейси керування хостом.'
      ],
      cliTitles: [
        'Створення двох netns, підключених через veth до VLAN-свідомого мосту Linux (лише лабораторія)',
        'Інспекція індексу peer-інтерфейсу veth у netns, FDB мосту, таблиці VLAN і шляху даних OVS'
      ],
      expected: 'Simulated evidence (offline lab model): `bridge vlan show` виводить `veth-web-h` і `veth-db-h` зі значенням `110 PVID Egress Untagged`; `ip netns exec ns-web ping -c 3 192.0.2.12` дає `0% packet loss`; `bridge fdb show br br-lab` перелічує обидві MAC-адреси просторів імен у VLAN `110`, динамічно вивчені на відповідних хостових портах `veth`.',
      comparisonTable: {
        title: 'Linux Kernel Bridge проти Open vSwitch (OVS) для фабрик контейнерів і VM',
        headers: ['Критерій', 'Linux Bridge (`vlan_filtering 1`)', 'Open vSwitch (`ovs-vswitchd` + kmod)'],
        rows: [
          ['Площина керування', 'Вбудований у ядро netlink (`iproute2` / `systemd-networkd`)', 'User-space `ovsdb-server` + `ovs-vswitchd` OpenFlow'],
          ['Швидкий шлях пакетів', '100% L2 FDB + VLAN у ядрі; нуль upcall-звернень', 'Кеш megaflow ядра; перший пакет потоку йде в user-space (upcall)'],
          ['Гнучкість тунелів / SDN', 'Потребує окремих скриптів VXLAN/netfilter', 'Нативні OpenFlow, VXLAN/Geneve, розподілені L3/NAT в OVN'],
          ['Радіус ураження при збої', 'Немає демона user-space, здатного зависнути чи впасти', 'Падіння `ovs-vswitchd` зупиняє встановлення нових потоків до перезапуску']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два контейнери, приєднані до одного VLAN-свідомого мосту Linux, не пінгуються, хоча обидва інтерфейси `veth` у стані `UP` і мають IP з однієї `/24`',
          causes: [
            'Типовий PVID `1` було видалено або `vlan_filtering 1` увімкнули без додавання `vid 110 pvid untagged` на одному з підлеглих портів `veth`.',
            'Або завантажено `br_netfilter` (`bridge-nf-call-iptables=1`), і хостова політика `FORWARD` (`DOCKER-USER` / `iptables -P FORWARD DROP`) мовчки відкидає кадри мосту.'
          ],
          resolution: [
            'Виконайте `bridge vlan show` і переконайтеся, що обидва порти `veth` мають ідентичні `PVID` та `Egress Untagged` VLAN ID.',
            'Перевірте `sysctl net.bridge.bridge-nf-call-iptables` та `nft list ruleset` / `iptables -L FORWARD -v -n`, щоб виключити перехоплення L2-кадрів L3-фільтром netfilter.'
          ]
        },
        {
          symptom: 'Підключення мосту Linux на хості KVM/контейнерів до фізичного комутатора Cisco/Arista ToR миттєво переводить порт ToR у стан `err-disabled` (`bpduguard`)',
          causes: [
            'Міст Linux було створено зі `stp_state 1` (увімкненим STP), через що він передавав кадри IEEE 802.1D BPDU в порт доступу/транку ToR із увімкненим `spanning-tree bpduguard enable`.'
          ],
          resolution: [
            'Встановіть `ip link set <bridge> type bridge stp_state 0` (або увімкніть `bridge link set dev <uplink> guard on` за потреби) і перевірте безпетльову LACP-агрегацію перед скиданням `err-disabled` на ToR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ввімкнення `net.bridge.bridge-nf-call-iptables=1` через `br_netfilter` дивує інженерів, які налагоджують чистий L2-трафік моста на хості Linux?',
          a: 'У нормі L2-міст Linux комутує кадри виключно за таблицями Ethernet MAC/VLAN, не торкаючись L3-ланцюжків `iptables`/`nftables`. Коли завантажено `br_netfilter` із `bridge-nf-call-iptables=1` (що часто вмикають Docker або kube-proxy), міст спрямовує L2-кадри у L3-хуки netfilter `PREROUTING`, `FORWARD` і `POSTROUTING` — тому правила хостового брандмауера, політика `DROP` і ліміти `nf_conntrack` раптово починають перехоплювати чи блокувати кадри в межах одного VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Як режим `hairpin on` на порту мосту Linux дозволяє Pod або контейнеру досягати власного Service VIP, і що станеться, якщо його вимкнено?',
          a: 'Коли Pod A підключається до ClusterIP VIP, який `kube-proxy` через DNAT повертає на сам Pod A, пакет виходить із Pod A через `vethA` у міст `cni0`, проходить DNAT і має повернутися назад через той самий `vethA` до Pod A. Стандартне правило split-horizon Ethernet-мосту забороняє відправляти кадр назад у порт входу, мовчки відкидаючи пакет, якщо не увімкнено `bridge link set dev vethA hairpin on` (або сокетний eBPF/Cilium не перехопив `connect` раніше).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому на багатоорендних серверах Linux один міст із фільтрацією VLAN (`vlan_filtering 1`) кращий за створення 50 окремих мостів (`br-10`, `br-20`, ...)?',
          a: 'Окремий міст на кожен VLAN змушує створювати 50 VLAN-підінтерфейсів (`eth0.10`, `eth0.20`) та 50 незалежних об’єктів мосту з окремими таблицями FDB і накладними витратами мережевих пристроїв. Єдиний міст із `vlan_filtering 1` дає змогу ядру тримати один фізичний транк (`eth0`), чисто тегувати/розтеговувати кадри метаданими `bridge vlan` PVID і легко розвантажувати записи VLAN FDB на NIC із підтримкою `switchdev`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова VLAN-свідомого мосту Linux між ізольованими просторами імен і перевірка FDB',
        objectives: [
          'Ізолювати два навантаження в окремих екземплярах Linux `netns`, з’єднаних парами `veth` у єдиний міст із `vlan_filtering 1`.',
          'Побачити відмову при розбіжності VLAN PVID (VLAN 110 проти VLAN 120) і підтвердити навчання FDB.'
        ],
        steps: [
          'Виконайте команди з конфігурації 1 на одноразовій VM Linux, щоб створити `ns-web`, `ns-db` і `br-lab` із `vlan_filtering 1`.',
          'Переконайтеся, що `ip netns exec ns-web ping -c 3 192.0.2.12` успішний, і перегляньте `bridge fdb show br br-lab`.',
          'Внесіть збій: переведіть `veth-db-h` у `vid 120 pvid untagged`, зафіксуйте тайм-аут ping, поверніть `vid 110` і чисто виконайте відкат через `ip netns del` + `ip link del br-lab`.'
        ]
      }
    },
    {
      title: 'Przestrzenie nazw sieciowych Linux (netns), pary veth, filtrowanie VLAN na moście i porównanie z OVS',
      designBrief: 'Zbuduj izolowane przestrzenie nazw sieciowych Linux połączone parami veth do mostu świadomego VLAN (vlan_filtering 1), zbadaj starzenie wpisów MAC w FDB oraz stany STP i porównaj most Linux z Open vSwitch (OVS).',
      overview: 'Każde środowisko kontenerowe i węzeł Kubernetes opiera się na dwóch prymitywach jądra Linux: przestrzeniach nazw sieciowych (`netns`) izolujących stosy L2/L3 oraz parach wirtualnego Ethernetu (`veth`) przerzucających pakiety ponad granicami przestrzeni nazw. Przy przełączaniu wielu obciążeń na hoście doświadczeni inżynierowie zastępują przestarzałą mozaikę dziesiątek mostów (`br-vlan10`, `br-vlan20`) jednym mostem Linux świadomym VLAN (`vlan_filtering 1`), zarządzanym przez `bridge fdb` i `bridge vlan` — albo wybierają Open vSwitch (`ovs-vswitchd` + pamięć podręczna megaflow jądra), gdy wymagane są programowalne dopasowania OpenFlow i odciążanie tuneli.',
      keyConcepts: [
        {
          term: 'Zakres izolacji przestrzeni nazw sieciowej (`netns`)',
          detail: 'Każdy `netns` utrzymuje niezależną instancję urządzeń sieciowych, pętli zwrotnej (`lo`), adresów IPv4/IPv6, tablic routingu (`FIB`), tablic sąsiadów (ARP/NDP), tablic gniazd i punktów `netfilter`/`nftables`. Procesy wchodzą przez `setns()` (`ip netns exec` lub `nsenter -t <PID> -n`); pamiętaj, że część parametrów pod `/proc/sys/net/` działa per `netns`, natomiast limity globalne (jak `nf_conntrack_max` czy pierścienie DMA kart NIC) pozostają współdzielone lub w zakresie `init_net`.'
        },
        {
          term: 'Mechanika łącza `veth` i dziedziczenie odciążania (Offload)',
          detail: 'Para `veth` zachowuje się jak pełnodupleksowy skrosowany kabel Ethernet: wywołanie `dev_queue_xmit()` po stronie A uruchamia bezpośrednio `netif_rx()` po stronie B w innej przestrzeni nazw (omijając DMA fizycznej karty NIC). Utrzymuj oba końce w stanie `UP` i kontroluj spójność `MTU` — niezgodność MTU między `eth0` Poda a `veth` hosta po cichu porzuca zbyt duże ramki wychodzące. Ponadto `veth` wyłącza sprzętową walidację sum kontrolnych (`tx-checksumming` uruchamia się dopiero przy wyjściu na fizyczną kartę NIC).'
        },
        {
          term: 'Most Linux świadomy VLAN (`vlan_filtering 1`) oraz `bridge fdb` / `bridge vlan`',
          detail: 'Włączenie `ip link set br0 type bridge vlan_filtering 1` zamienia pojedynczy most Linux w wirtualny przełącznik IEEE 802.1Q (zamiast osobnego mostu dla każdego VLAN). Porty otrzymują jawne przypisania PVID/untagged access (`bridge vlan add dev veth1 vid 100 pvid untagged`) lub trunki (`bridge vlan add dev eth1 vid 100,200`), a `bridge fdb show` prezentuje wyuczone powiązania MAC-do-portu oraz `ageing_time` (domyślnie `300s`).'
        },
        {
          term: 'Tryb `hairpin on` i pułapka `br_netfilter`',
          detail: 'Domyślnie most Linux odrzuca ramki próbujące wyjść tym samym portem, którym weszły (split-horizon). Pętla NAT dla kontenerów/VM (Pod A -> Service VIP -> DNAT z powrotem do Pod A przez ten sam most `cni0`) wymaga `bridge link set dev <veth> hairpin on`. Dodatkowo załadowanie modułu jądra `br_netfilter` z `net.bridge.bridge-nf-call-iptables=1` przepuszcza ramki mostkowane L2 przez L3 `iptables`/`nftables` — przydatne dla reguł Docker/K8s, ale zabójcze dla przepustowości czystych hiperwizorów L2.'
        },
        {
          term: 'Linux Bridge vs Open vSwitch (OVS)',
          detail: 'Natywny Linux bridge działa całkowicie w przestrzeni jądra z deterministycznym kosztem CPU, brakiem demonów w przestrzeni użytkownika oraz wsparciem sprzętowego odciążania `switchdev` na SmartNIC/NOS (Cumulus/SONiC). Open vSwitch dodaje tablice potoków OpenFlow, stanowy conntrack i natywne porty VXLAN/Geneve/GRE przez powolną ścieżkę `ovs-vswitchd` + bufor megaflow jądra — kosztem skoków opóźnienia upcall przy dużej rotacji przepływów.'
        }
      ],
      architectureDetails: [
        'Ścieżka pakietu na hoście z mostem świadomym VLAN: pakiet wysłany z `netns-app1` przechodzi routing/netfilter `netns-app1` -> `eth0` (`veth1a`) -> przekracza granicę do głównego `netns` hosta na `veth1b` -> wchodzi na `br0` (`br_handle_frame`). Jeśli `vlan_filtering=1` i `veth1b` ma `pvid 110 untagged`, most dokłada wewnętrzny znacznik VLAN `110`, wyszukuje `(VLAN 110, dstMAC)` w `bridge fdb` i albo wysyła ramkę otagowanym trunkiem `eth1` (do fizycznego przełącznika ToR), albo zdejmuje VLAN `110` w stronę nieotagowanego lokalnego `veth2b`.',
        'Integracja z fizycznym przełącznikiem ToR i siecią korporacyjną: NIGDY nie uruchamiaj STP (`stp_state 1`) na mostach hosta podłączonych do portów serwerowych ToR MLAG/vPC/EVPN bez wyraźnej koordynacji — nieoczekiwane ramki Linux BPDU wywołują natychmiastowe wyłączenie portu przez `BPDU Guard` (`err-disabled`) na przełącznikach Cisco/Arista/Juniper ToR! Wyłącz STP (`stp_state 0`) na mostach kontenerowych podpiętych do leaf i polegaj na bezpętlowych topologiach L3/veth lub sprzętowym LACP z `spanning-tree portfast edge` / `bpduguard` po stronie przełącznika.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przełączenie `vlan_filtering 1` na żywym moście Linux przenoszącym produkcyjny ruch VM lub kontenerów natychmiast zrywa cały ruch otagowany i nieotagowany, dopóki każdy podległy port oraz sam interfejs mostu (`bridge vlan add dev br0 vid <ID> self`) nie otrzyma jawnych wpisów VLAN! Podobnie nieoczekiwane załadowanie `br_netfilter` poddaje szybkie strumienie L2 wschód-zachód limitom `nf_conntrack` i regułom zapory hosta.',
        'Deterministyczny rollback: przed zmianą aktywnych mostów lub parametrów sysctl `br_netfilter` zapisz `ip -d link show`, `bridge vlan show`, `bridge fdb show` i `sysctl net.bridge` do `/tmp/net-baseline.txt`. Aby czysto wycofać topologię testową, usuń wyłącznie tymczasowy most i obiekty `netns` (`ip netns del ns-app1; ip netns del ns-app2; ip link del br-lab`), co automatycznie skasuje powiązane pary `veth` bez ruszania interfejsów zarządzania hostem.'
      ],
      cliTitles: [
        'Budowa dwóch netns spiętych przez veth z mostem Linux świadomym VLAN (wyłącznie lab)',
        'Inspekcja indeksu peer veth w netns, tablicy FDB, tabeli VLAN i płaszczyzny danych OVS'
      ],
      expected: 'Simulated evidence (offline lab model): `bridge vlan show` wyświetla `veth-web-h` oraz `veth-db-h` z wpisem `110 PVID Egress Untagged`; `ip netns exec ns-web ping -c 3 192.0.2.12` zwraca `0% packet loss`; `bridge fdb show br br-lab` wypisuje oba adresy MAC przestrzeni nazw w sieci VLAN `110`, dynamicznie wyuczone na przypisanych portach `veth` hosta.',
      comparisonTable: {
        title: 'Linux Kernel Bridge vs Open vSwitch (OVS) w sieciach kontenerów i VM',
        headers: ['Wymiar', 'Linux Bridge (`vlan_filtering 1`)', 'Open vSwitch (`ovs-vswitchd` + kmod)'],
        rows: [
          ['Płaszczyzna sterowania', 'Wbudowany netlink w jądrze (`iproute2` / `systemd-networkd`)', 'Przestrzeń użytkownika `ovsdb-server` + `ovs-vswitchd` OpenFlow'],
          ['Szybka ścieżka pakietów', '100% L2 FDB + VLAN w jądrze; zero wywołań upcall', 'Bufor megaflow w jądrze; pierwszy pakiet przepływu idzie do przestrzeni użytkownika'],
          ['Elastyczność tuneli / SDN', 'Wymaga zewnętrznych skryptów VXLAN/netfilter', 'Natywne OpenFlow, VXLAN/Geneve, rozproszone L3/NAT w OVN'],
          ['Promień rażenia awarii', 'Brak demona przestrzeni użytkownika mogącego się zawiesić', 'Awaria `ovs-vswitchd` zatrzymuje instalację nowych przepływów do restartu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa kontenery podpięte do tego samego mostu Linux z filtrowaniem VLAN nie mogą się spingować, mimo że oba interfejsy `veth` mają stan `UP` i adresy IP z tej samej podsieci `/24`',
          causes: [
            'Domyślny PVID `1` został usunięty albo włączono `vlan_filtering 1` bez dodania `vid 110 pvid untagged` na jednym z podrzędnych portów `veth`.',
            'Lub załadowano `br_netfilter` (`bridge-nf-call-iptables=1`), a polityka `FORWARD` hosta (`DOCKER-USER` / `iptables -P FORWARD DROP`) po cichu porzuca ramki mostkowane.'
          ],
          resolution: [
            'Uruchom `bridge vlan show` i potwierdź, że oba porty `veth` mają identyczne wartości `PVID` oraz `Egress Untagged` VLAN ID.',
            'Sprawdź `sysctl net.bridge.bridge-nf-call-iptables` oraz `nft list ruleset` / `iptables -L FORWARD -v -n`, aby wykluczyć przechwytywanie ramek L2 przez reguły L3 netfilter.'
          ]
        },
        {
          symptom: 'Podpięcie mostu Linux na hoście KVM/kontenerów do fizycznego przełącznika Cisco/Arista ToR natychmiast wprowadza port ToR w stan `err-disabled` (`bpduguard`)',
          causes: [
            'Most Linux utworzono ze `stp_state 1` (włączone STP), wysyłając ramki IEEE 802.1D BPDU do portu access/trunk przełącznika ToR zabezpieczonego przez `spanning-tree bpduguard enable`.'
          ],
          resolution: [
            'Ustaw `ip link set <bridge> type bridge stp_state 0` (lub włącz `bridge link set dev <uplink> guard on`, gdzie to właściwe) i zweryfikuj bezpętlową agregację LACP przed odblokowaniem portu `err-disabled` na ToR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie `net.bridge.bridge-nf-call-iptables=1` poprzez `br_netfilter` zaskakuje inżynierów analizujących czysty ruch mostkowany L2 na hoście Linux?',
          a: 'Standardowo most L2 Linux przełącza ramki wyłącznie na podstawie tablic Ethernet MAC/VLAN bez dotykania łańcuchów L3 `iptables`/`nftables`. Po załadowaniu `br_netfilter` z `bridge-nf-call-iptables=1` (często włączanym przez Docker lub kube-proxy) most kieruje ramki L2 przez punkty L3 netfilter `PREROUTING`, `FORWARD` i `POSTROUTING` — przez co reguły zapory hosta, domyślna polityka `DROP` i limity `nf_conntrack` niespodziewanie przechwytują lub odrzucają ruch w obrębie jednego VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób flaga `hairpin on` na porcie mostu Linux umożliwia Podowi lub kontenerowi dostęp do własnego Service VIP i co dzieje się, gdy jest wyłączona?',
          a: 'Gdy Pod A łączy się z ClusterIP VIP, który `kube-proxy` kieruje przez DNAT z powrotem do samego Poda A, pakiet wychodzi z Poda A przez `vethA` na most `cni0`, podlega DNAT i musi wrócić przez ten sam `vethA` do Poda A. Reguła split-horizon mostu Ethernet zabrania odsyłania ramek portem wejściowym i po cichu odrzuca pakiet, jeśli nie włączono `bridge link set dev vethA hairpin on` (lub gniazdowy eBPF/Cilium nie przechwycił wcześniej `connect`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego na wielodostępowych serwerach Linux pojedynczy most z filtrowaniem VLAN (`vlan_filtering 1`) jest lepszy niż tworzenie 50 osobnych mostów (`br-10`, `br-20`, ...)?',
          a: 'Tworzenie osobnego mostu dla każdego VLAN wymaga zakładania 50 podinterfejsów VLAN (`eth0.10`, `eth0.20`) oraz 50 niezależnych obiektów mostu z oddzielnymi tablicami FDB i narzutem urządzeń sieciowych. Pojedynczy most `vlan_filtering 1` pozwala jądru utrzymywać jeden fizyczny trunk (`eth0`), czysto znakować/odznakowywać ramki metadanymi `bridge vlan` PVID i łatwo odciążać wpisy VLAN FDB na kartach NIC z obsługą `switchdev`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa mostu Linux świadomego VLAN między izolowanymi przestrzeniami nazw i weryfikacja FDB',
        objectives: [
          'Odizolować dwa obciążenia w osobnych instancjach Linux `netns`, spiętych parami `veth` do jednego mostu z `vlan_filtering 1`.',
          'Zaobserwować awarię przy niezgodności VLAN PVID (VLAN 110 vs VLAN 120) oraz potwierdzić uczenie adresów FDB.'
        ],
        steps: [
          'Uruchom polecenia z Konfiguracji 1 na jednorazowej maszynie VM Linux, tworząc `ns-web`, `ns-db` i `br-lab` z `vlan_filtering 1`.',
          'Zweryfikuj, że `ip netns exec ns-web ping -c 3 192.0.2.12` działa poprawnie, i sprawdź `bridge fdb show br br-lab`.',
          'Wprowadź awarię: przestaw `veth-db-h` na `vid 120 pvid untagged`, zaobserwuj timeout pingu, przywróć `vid 110` i wycofaj środowisko przez `ip netns del` + `ip link del br-lab`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: cn-linux-pbr-iprule-ecmp
  // =========================================================================
  regTopic(
    'cn-linux-pbr-iprule-ecmp',
    {
      title: 'Маршрутизація на основі політик у Linux (ip rule), власні таблиці, fwmark і ECMP L3/L4-хешування',
      designBrief: 'Усуньте асиметрію зворотного маршруту на мультидомних хостах за допомогою таблиць пріоритетів ip rule і стійкого fwmark у nftables, а також налаштуйте багатошляхове хешування ECMP L3 проти L4/5-tuple через fib_multipath_hash_policy.',
      overview: 'Єдина таблиця маршрутизації `main` у Linux миттєво дає збій на хостах із двома каналами, бастіонних шлюзах і вузлах Kubernetes з окремими NIC керування, входу та тунельного транзиту — бо пошук лише за адресою призначення в `main` спрямовує відповіді через єдиний типовий шлюз незалежно від інтерфейсу входу. Policy-Based Routing у Linux (`RPDB` через `ip rule`) у парі з `nftables` `fwmark` для прив’язки стану з’єднань і об’єктами `iproute2` ECMP `nexthop` (`fib_multipath_hash_policy=1`) забезпечує детерміноване пересилання за джерелом, VRF і симетричним 5-кортежем у ядрі.',
      keyConcepts: [
        {
          term: 'База політик маршрутизації (RPDB) і послідовність пріоритетів (`ip rule`)',
          detail: 'Linux переглядає записи `ip rule` послідовно за зростанням числового пріоритету (`0: local`, `32766: main`, `32767: default`). На відміну від longest-prefix-match усередині однієї таблиці, ПЕРШЕ правило `ip rule`, критерії якого (`from`, `to`, `iif`, `fwmark`, `l3mdev`) збігаються і чия цільова таблиця повертає маршрут, негайно завершує пошук (якщо `unreachable`/`throw` не змушує продовжити).'
        },
        {
          term: 'Власні таблиці маршрутизації та ризик втрати локальних підмереж',
          detail: 'При створенні виділених таблиць `100` (`isp-a`) і `200` (`isp-b`) запис ЛИШЕ `default via <gw>` у таблицю `100` змусить трафік до локальних підмереж або Kubernetes Pod CIDR (`10.244.0.0/16`), що підпадає під `from <isp-a-ip>`, виходити в шлюз ISP замість звернення до `main`! Завжди дублюйте локальні/внутрішні маршрути в таблиці політик АБО ставте вищий пріоритет `suppress_prefixlength 0` чи явні правила `to 10.0.0.0/8 lookup main`.'
        },
        {
          term: 'Стан з’єднань `fwmark` через `nftables` `ct mark`',
          detail: 'Зіставлення лише за `from <VIP>` не працює, коли шлюз застосовує DNAT або балансує вхідні WAN-потоки з динамічними джерельними IP. У `nftables` маркуйте вхідні пакети `PREROUTING` на `eth1` через `ct mark set 0x1`, відновлюйте `meta mark set ct mark` для вихідних пакетів у `OUTPUT`/`PREROUTING` та прив’язуйте `ip rule add fwmark 0x1 lookup 101`, щоб відповіді ЗАВЖДИ виходили крізь інтерфейс, куди прийшов SYN.'
        },
        {
          term: 'Об’єкти Linux ECMP `nexthop` і `fib_multipath_hash_policy`',
          detail: 'Застарілий `net.ipv4.fib_multipath_hash_policy=0` (типовий у багатьох ядрах) хешує ECMP виключно за L3 `(src IP, dst IP)` — притискаючи 100% трафіку між балансувальником VIP і бекендом (або кінцевими точками VXLAN) до одного аплінка! Встановлення `fib_multipath_hash_policy=1` вмикає L4 5-кортежне хешування `(src IP, dst IP, proto, src port, dst port)`, а сучасні об’єкти `ip nexthop` дають стійке (resilient) хешування без перерозподілу всіх активних потоків при флапі одного учасника.'
        }
      ],
      architectureDetails: [
        'Точка рішення маршрутизації (`OUTPUT` Reroute Check): для локально створених сокетів (наприклад, проксі NGINX чи Envoy, що відповідає із сокета) Linux виконує початковий пошук маршруту в `OUTPUT` ще ДО того, як `mangle`/`nftables` промаркує пакет. Якщо хук `route` у `nftables` змінює `meta mark` під час `OUTPUT`, ядро автоматично виявляє зміну мітки та запускає **повторну маршрутизацію (`ip_route_me_harder`)** за `ip rule`, чисто перемикаючи інтерфейс виходу до `POSTROUTING` SNAT.',
        'Resilient Nexthop Groups проти класичного ECMP: стандартний `ip route add ... nexthop via A nexthop via B` перераховує хеші за модулем N для ВСІХ потоків щоразу, коли один сусід падає. Linux >= 5.12 `ip nexthop add id 100 group 1/2 type resilient buckets 128 idle_timer 120` повторює апаратний resilient ECMP комутаторів — зберігаючи стабільність бакетів для здорових потоків під час обслуговування одного каналу!',
        'Передумови та попередження про операційний ризик: додавання `ip rule` на цілковито порожню таблицю маршрутизації провалює пошук далі в `main`, тоді як вказівка на таблицю з `0.0.0.0/0` без `suppress_prefixlength 0` чи винятків RFC 1918 миттєво викрадає SSH-керування, DNS і внутрішньокластерний трафік на зовнішній WAN-шлюз! Також тестуйте `rp_filter` (`2` loose проти `1` strict) щоразу, коли `ip rule` створює асиметричні шляхи.',
        'Детермінований відкат: ніколи не скидайте всі правила (`ip rule flush` видаляє `0: local` і `32766: main`, повністю відрізаючи мережу!). Завжди задавайте явні унікальні номери пріоритетів (`pref 1010`, `pref 1020`) і виконуйте вибірковий відкат через `ip rule del pref 1010` і `ip route flush table 101` (та `sysctl -w net.ipv4.fib_multipath_hash_policy=0`, якщо повертаєте ECMP-хешування).'
      ],
      cliTitles: [
        'Симетричний Policy Routing для кількох провайдерів із безпечним відкатом у main та збереженням fwmark',
        'Налаштування L4 5-tuple ECMP-хешування, Resilient Nexthop Groups та трасування вибору FIB'
      ],
      expected: 'Simulated evidence (offline lab model): `ip route get 8.8.8.8 from 203.0.113.10 mark 0x66` однозначно розв’язується через `dev eth2 src 203.0.113.10 table 102`, тоді як `ip route get 10.20.30.5 from 203.0.113.10` спрацьовує на `pref 900 suppress_prefixlength 0` і лишається на внутрішньому корпоративному маршруті в `main`. За `fib_multipath_hash_policy=1` зміна `sport` розподіляє `ip route get` між `nexthop id 11` і `id 12`.',
      comparisonTable: {
        title: 'Значення `fib_multipath_hash_policy` для ECMP у Linux',
        headers: ['Значення політики', 'Поля кортежу для хешування', 'Найкраще застосування', 'Збій при неправильному виборі'],
        rows: [
          ['`0` (Застаріле типове)', 'Лише L3: `(src IP, dst IP)`', 'Багато різних клієнтських/серверних IP', 'Притискає 100% трафіку VXLAN/VIP/NAT на 1 фізичний NIC'],
          ['`1` (L4 5-кортеж)', 'L3 + L4 `(sport, dport, proto)`', 'ToR ECMP, NAT-шлюзи, VXLAN-андерлей', 'Потребує L4-портів UDP/TCP; для фрагментів/ICMP падає до L3'],
          ['`3` (Користувацька бітова маска)', 'Налаштовувані внутрішні/зовнішні поля через `fib_multipath_hash_fields`', 'Хешування внутрішніх потоків у тунелях (GRE/VXLAN)', 'Ігнорується на ядрах старіших за 5.13']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Додавання `ip rule from 203.0.113.10 lookup 102` виправляє доступ до зовнішнього ISP-B, але ламає SSH і моніторинг Prometheus із внутрішніх підмереж `10.50.0.0/16`',
          causes: [
            'Таблиця `102` містила лише `default via 203.0.113.1` без внутрішніх корпоративних маршрутів, і вище `pref 1020` не було правила `suppress_prefixlength 0` для пошуку специфічних маршрутів у `main`.'
          ],
          resolution: [
            'Вставте `ip rule add pref 900 lookup main suppress_prefixlength 0` (воно спершу шукає будь-який маршрут у `main`, вужчий за `0.0.0.0/0`) і перевірте повторно `ip route get 10.50.10.20 from 203.0.113.10`.'
          ]
        },
        {
          symptom: 'Сервер має два 25GbE аплінки до ToR у ECMP, проте `ifstat` показує 24 Gbps на `eth1` і 0.1 Gbps на `eth2` під час міжвузлового трафіку VXLAN/NAT',
          causes: [
            '`net.ipv4.fib_multipath_hash_policy` лишився на `0` (хешування лише за L3), тому всі VXLAN-пакети між Node A і Node B або пара IP NAT мають однакові `(src IP, dst IP)` і лягають на один NIC.'
          ],
          resolution: [
            'Установіть `sysctl -w net.ipv4.fib_multipath_hash_policy=1` постійно в `/etc/sysctl.d/99-ecmp.conf`, щоб ентропія портів UDP/TCP розподіляла потоки між обома аплінками ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як `ip rule add pref 900 lookup main suppress_prefixlength 0` захищає сервери з двома каналами від витоку внутрішнього трафіку RFC 1918 у таблицю політик провайдера?',
          a: 'Пошук у `main` із `suppress_prefixlength 0` перевіряє головну таблицю маршрутизації на наявність будь-якого маршруту, ТОЧНІШОГО за `/0` (наприклад, `/8`, `/16`, `/24` безпосередніх підмереж чи маршрутів BGP/OSPF), навмисно ігноруючи `0.0.0.0/0`! Якщо в `main` знаходиться конкретний внутрішній маршрут, оцінка зупиняється й пакет іде всередині; якщо збігається лише `0.0.0.0/0`, типовий маршрут приглушується, і пошук переходить до нижчих правил `ip rule` (`101`, `102`) для вибору шлюзу ISP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому маршрутизатор Linux на двох 25G ECMP-каналах із типовими параметрами sysctl не балансує трафік VXLAN або LoadBalancer VIP між обома аплінками?',
          a: 'Типовий `net.ipv4.fib_multipath_hash_policy=0` обчислює ECMP-хеш лише за L3-адресами джерела й призначення. Оскільки міжвузлові тунелі VXLAN (та тунелі клієнт-VIP за NAT) обмінюються між малою кількістю пар зовнішніх IP при змінних зовнішніх портах UDP/TCP, L3-хешування прибиває кожен потік до одного аплінка, доки не ввімкнено `fib_multipath_hash_policy=1` (L4 5-кортеж).',
          difficulty: 'Principal'
        },
        {
          q: 'Що операційно станеться, якщо інженер виконає `ip rule flush` у SSH-сесії, намагаючись очистити зламані правила політики?',
          a: '`ip rule flush` стирає ВСІ правила користувацького рівня, включно з `32766: from all lookup main` і `32767: from all lookup default` (залишаючи лише `0: local`). Оскільки таблиці нелокальної маршрутизації зникають, кожен пакет — включно з поточною SSH-сесією та BGP/моніторингом — миттєво втрачає маршрут, доки консольний/OOB-доступ не відновить `main`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: забезпечення симетричного Policy Routing між кількома ISP і перевірка L4 ECMP-розподілу',
        objectives: [
          'Перевірити пріоритет `suppress_prefixlength 0` над власними таблицями маршрутів за замовчуванням ISP.',
          'Спостерігати різницю між `fib_multipath_hash_policy=0` і `1` через `ip route get` для різних L4-портів.'
        ],
        steps: [
          'Налаштуйте два dummy/veth-інтерфейси для імітації `ISP-A` (`198.51.100.0/24`) та `ISP-B` (`203.0.113.0/24`), а також корпоративний маршрут `10.50.0.0/16` у `main`.',
          'Додайте `pref 900 lookup main suppress_prefixlength 0` вище `from 203.0.113.10 lookup 102` і протестуйте `ip route get` для `8.8.8.8` і `10.50.1.5`.',
          'Порівняйте `ip route get <dst> sport 10001 dport 443 ipproto tcp` і `sport 10002` при `fib_multipath_hash_policy=0` та `1`, після чого видаліть правила за `pref`.'
        ]
      }
    },
    {
      title: 'Routing oparty na politykach w Linux (ip rule), własne tablice, fwmark i haszowanie ECMP L3/L4',
      designBrief: 'Wyeliminuj asymetrię ścieżki powrotnej na wielołączowych hostach dzięki tablicom priorytetów ip rule i trwałemu znakowaniu fwmark w nftables oraz dostrój haszowanie ECMP L3 vs L4/5-tuple parametrem fib_multipath_hash_policy.',
      overview: 'Pojedyncza tablica routingu `main` w Linux zawodzi na hostach wielołączowych, bramach bastionowych oraz węzłach Kubernetes rozdzielających karty NIC na zarządzanie, ruch przychodzący i tranzyt tuneli — ponieważ wyszukiwanie wyłącznie po celu w `main` kieruje odpowiedzi jedną bramą domyślną niezależnie od interfejsu wejścia. Linux Policy-Based Routing (`RPDB` przez `ip rule`), połączony ze stanowym znacznikiem `nftables` `fwmark` oraz obiektami `iproute2` ECMP `nexthop` (`fib_multipath_hash_policy=1`), daje deterministyczne przekazywanie per źródło, per VRF oraz symetryczne 5-tuple w jądrze.',
      keyConcepts: [
        {
          term: 'Baza reguł routingu (RPDB) i kolejność priorytetów (`ip rule`)',
          detail: 'Linux ocenia wpisy `ip rule` kolejno według rosnącego numeru preferencji (`0: local`, `32766: main`, `32767: default`). W przeciwieństwie do dopasowania najdłuższego prefiksu w jednej tablicy, PIERWSZA reguła `ip rule` spełniająca kryteria (`from`, `to`, `iif`, `fwmark`, `l3mdev`), której tablica docelowa zwraca trasę, natychmiast kończy wyszukiwanie (chyba że akcja `unreachable`/`throw` wymusi kontynuację).'
        },
        {
          term: 'Własne tablice routingu i ryzyko zgubienia podsieci lokalnych',
          detail: 'Gdy tworzysz dedykowane tablice `100` (`isp-a`) i `200` (`isp-b`), wpisanie WYŁĄCZNIE `default via <gw>` do tablicy `100` sprawia, że ruch do sieci lokalnych lub Kubernetes Pod CIDR (`10.244.0.0/16`) pasujący do `from <isp-a-ip>` wychodzi do bramy ISP zamiast trafić do `main`! Zawsze kopiuj trasy lokalne/wewnętrzne do tablic polityk LUB dodawaj regułę wyższego priorytetu `suppress_prefixlength 0` albo jawne `to 10.0.0.0/8 lookup main`.'
        },
        {
          term: 'Stanowe znakowanie `fwmark` poprzez `nftables` `ct mark`',
          detail: 'Dopasowanie wyłącznie po `from <VIP>` zawodzi, gdy brama wykonuje DNAT lub rozkłada ruch na wiele łącz WAN z dynamicznymi adresami źródłowymi. W `nftables` oznacz przychodzące pakiety `PREROUTING` na `eth1` przez `ct mark set 0x1`, przywróć `meta mark set ct mark` na wychodzących w `OUTPUT`/`PREROUTING` i powiąż `ip rule add fwmark 0x1 lookup 101`, aby odpowiedzi ZAWSZE wychodziły interfejsem wejścia pakietu SYN.'
        },
        {
          term: 'Obiekty Linux ECMP `nexthop` i `fib_multipath_hash_policy`',
          detail: 'Starsze ustawienie domyślne `net.ipv4.fib_multipath_hash_policy=0` haszuje ECMP wyłącznie po L3 `(src IP, dst IP)` — przypinając 100% ruchu między LoadBalancer VIP a backendem (lub końcówkami VXLAN) do jednego łącza! Ustawienie `fib_multipath_hash_policy=1` włącza haszowanie L4 5-tuple `(src IP, dst IP, proto, src port, dst port)`, a nowoczesne obiekty `ip nexthop` zapewniają odporne (resilient) haszowanie bez przeładowania wszystkich sesji przy awarii jednego łącza.'
        }
      ],
      architectureDetails: [
        'Punkt decyzji routingu (`OUTPUT` Reroute Check): dla gniazd lokalnych (np. proxy NGINX lub Envoy odpowiadające z gniazda) Linux wykonuje wstępny lookup trasy w `OUTPUT`, zanim `mangle`/`nftables` oznaczy pakiet. Gdy łańcuch `route` w `nftables` ustawi `meta mark` w `OUTPUT`, jądro automatycznie wykrywa zmianę znacznika i wykonuje **ponowny lookup (`ip_route_me_harder`)** przez `ip rule`, czysto przełączając interfejs wyjściowy przed `POSTROUTING` SNAT.',
        'Resilient Nexthop Groups vs klasyczny ECMP: standardowe `ip route add ... nexthop via A nexthop via B` przelicza hasze modulo N dla WSZYSTKICH przepływów przy każdej awarii sąsiada. Linux >= 5.12 `ip nexthop add id 100 group 1/2 type resilient buckets 128 idle_timer 120` naśladuje sprzętowe resilient ECMP przełączników — zachowując przypisanie koszyków dla zdrowych przepływów podczas prac na jednym łączu!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: dodanie `ip rule` wskazującego pustą własną tablicę przepuszcza wyszukiwanie do `main`, lecz wskazanie tablicy z `0.0.0.0/0` bez `suppress_prefixlength 0` lub wyjątków RFC 1918 natychmiast przekierowuje sesje SSH, DNS i ruch wewnętrzny na bramę WAN! Zawsze weryfikuj też `rp_filter` (`2` loose vs `1` strict), gdy `ip rule` kieruje ruchem asymetrycznym.',
        'Deterministyczny rollback: nigdy nie wykonuj `ip rule flush` — usuwa to `0: local` oraz `32766: main`, całkowicie odcinając sieć! Zawsze przypisuj unikalne priorytety (`pref 1010`, `pref 1020`) i wycofuj zmiany selektywnie przez `ip rule del pref 1010` oraz `ip route flush table 101` (oraz `sysctl -w net.ipv4.fib_multipath_hash_policy=0` przy cofaniu haszowania ECMP).'
      ],
      cliTitles: [
        'Symetryczny Policy Routing dla wielu ISP z bezpiecznym fallbackiem do main i utrwalaniem fwmark',
        'Strojenie haszowania ECMP L4 5-tuple, Resilient Nexthop Groups i śledzenie wyboru FIB'
      ],
      expected: 'Simulated evidence (offline lab model): `ip route get 8.8.8.8 from 203.0.113.10 mark 0x66` wybiera ściśle `dev eth2 src 203.0.113.10 table 102`, podczas gdy `ip route get 10.20.30.5 from 203.0.113.10` trafia w `pref 900 suppress_prefixlength 0` i pozostaje na trasie wewnętrznej w `main`. Przy `fib_multipath_hash_policy=1` zmiana `sport` rozkłada `ip route get` na `nexthop id 11` i `id 12`.',
      comparisonTable: {
        title: 'Wartości `fib_multipath_hash_policy` dla ECMP w Linux',
        headers: ['Wartość polityki', 'Haszowane pola krotki', 'Najlepsze dopasowanie', 'Tryb awarii przy złym doborze'],
        rows: [
          ['`0` (Domyślne starsze)', 'Wyłącznie L3: `(src IP, dst IP)`', 'Wiele różnych IP klientów/serwerów', 'Przypina 100% ruchu VXLAN/VIP/NAT do 1 fizycznej karty NIC'],
          ['`1` (L4 5-Tuple)', 'L3 + L4 `(sport, dport, proto)`', 'ToR ECMP, bramy NAT, warstwy underlay VXLAN', 'Wymaga portów L4 UDP/TCP; dla fragmentów/ICMP spada do L3'],
          ['`3` (Własna maska bitowa)', 'Konfigurowalne pola wew./zew. przez `fib_multipath_hash_fields`', 'Haszowanie wewnętrznych przepływów tunelowych (GRE/VXLAN)', 'Ignorowane w jądrach starszych niż 5.13']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dodanie reguły `ip rule from 203.0.113.10 lookup 102` naprawia dostęp do zewnętrznego ISP-B, lecz zrywa SSH i monitoring Prometheus z wewnętrznych podsieci `10.50.0.0/16`',
          causes: [
            'Tablica `102` zawierała wyłącznie `default via 203.0.113.1` bez tras korporacyjnych i nie istniała reguła `suppress_prefixlength 0` powyżej `pref 1020` do wcześniejszego sprawdzenia bardziej szczegółowych tras w `main`.'
          ],
          resolution: [
            'Wstaw `ip rule add pref 900 lookup main suppress_prefixlength 0` (dopasowujące najpierw każdą trasę w `main` dokładniejszą niż `0.0.0.0/0`) i przetestuj ponownie `ip route get 10.50.10.20 from 203.0.113.10`.'
          ]
        },
        {
          symptom: 'Serwer ma dwa łącza 25GbE do ToR w ECMP, ale `ifstat` pokazuje 24 Gbps na `eth1` i 0.1 Gbps na `eth2` podczas międzywęzłowego ruchu VXLAN/NAT',
          causes: [
            'Parametr `net.ipv4.fib_multipath_hash_policy` pozostał równy `0` (haszowanie tylko L3), więc wszystkie pakiety VXLAN między Node A a Node B lub parą IP NAT mają identyczne `(src IP, dst IP)` i trafiają na tę samą kartę NIC.'
          ],
          resolution: [
            'Ustaw trwale `sysctl -w net.ipv4.fib_multipath_hash_policy=1` w `/etc/sysctl.d/99-ecmp.conf`, aby entropia portów źródłowych UDP/TCP rozłożyła przepływy między oba łącza ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak `ip rule add pref 900 lookup main suppress_prefixlength 0` chroni wielołączowe serwery Linux przed wyciekiem wewnętrznego ruchu RFC 1918 do tablicy polityk ISP?',
          a: 'Wyszukiwanie w `main` z `suppress_prefixlength 0` sprawdza tablicę `main` pod kątem każdej trasy DOKŁADNIEJSZEJ niż `/0` (jak podsieci `/8`, `/16`, `/24` czy wewnętrzne trasy BGP/OSPF), celowo ignorując `0.0.0.0/0`! Gdy w `main` pasuje konkretna trasa wewnętrzna, ocena kończy się i pakiet idzie lokalnie; jeśli pasuje wyłącznie `0.0.0.0/0`, trasa domyślna zostaje stłumiona, a ewaluacja przechodzi do niższych reguł `ip rule` (`101`, `102`) dla wyboru bramy ISP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego router Linux na dwóch łączach 25G ECMP z domyślnymi ustawieniami sysctl nie równoważy ruchu VXLAN lub LoadBalancer VIP między oboma łączami?',
          a: 'Domyślne `net.ipv4.fib_multipath_hash_policy=0` liczy skrót ECMP wyłącznie po adresach L3 źródła i celu. Ponieważ tunele VXLAN między węzłami (oraz połączenia do VIP za NAT) używają niewielkiego zestawu par zewnętrznych adresów IP przy zmiennych portach źródłowych UDP/TCP, haszowanie L3 przypina każdy przepływ do jednego łącza, dopóki nie włączy się `fib_multipath_hash_policy=1` (L4 5-tuple).',
          difficulty: 'Principal'
        },
        {
          q: 'Co stanie się operacyjnie, jeśli inżynier wykona `ip rule flush` w trakcie sesji SSH, chcąc wyczyścić błędne reguły polityki?',
          a: '`ip rule flush` usuwa WSZYSTKIE reguły użytkownika, łącznie z `32766: from all lookup main` oraz `32767: from all lookup default` (pozostawiając tylko `0: local`). Ponieważ nie istnieje już żadne odwołanie dla nielokalnych adresów IP, każdy pakiet — w tym aktywna sesja SSH oraz BGP/monitoring — natychmiast traci trasę, dopóki konsola/OOB nie przywróci `main`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wymuszenie symetrycznego Policy Routing dla wielu ISP i weryfikacja rozkładu haszy L4 ECMP',
        objectives: [
          'Zweryfikować pierwszeństwo `suppress_prefixlength 0` przed własnymi tablicami bram domyślnych ISP.',
          'Zaobserwować zachowanie `fib_multipath_hash_policy=0` vs `1` przy użyciu `ip route get` dla różnych portów L4.'
        ],
        steps: [
          'Skonfiguruj dwa interfejsy dummy/veth symulujące `ISP-A` (`198.51.100.0/24`) i `ISP-B` (`203.0.113.0/24`) oraz wewnętrzną trasę `10.50.0.0/16` w `main`.',
          'Dodaj `pref 900 lookup main suppress_prefixlength 0` nad `from 203.0.113.10 lookup 102` i przetestuj `ip route get` zarówno do `8.8.8.8`, jak i `10.50.1.5`.',
          'Porównaj `ip route get <dst> sport 10001 dport 443 ipproto tcp` z `sport 10002` dla `fib_multipath_hash_policy=0` i `1`, a następnie usuń reguły według `pref`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: cn-linux-arp-ndp-gc-arpflux
  // =========================================================================
  regTopic(
    'cn-linux-arp-ndp-gc-arpflux',
    {
      title: 'Стани сусідів ARP/NDP у Linux, вичерпання gc_thresh1/2/3 і виправлення arp_ignore/arp_announce',
      designBrief: 'Діагностуйте переповнення таблиці сусідів Linux ("neighbor table overflow!") на великих вузлах L2/Kubernetes, інтерпретуйте стани REACHABLE/STALE/DELAY/PROBE/FAILED та усувайте ARP flux на багатоінтерфейсних хостах через arp_ignore і arp_announce.',
      overview: 'На воркерних вузлах Kubernetes із тисячами Pod, VIP MetalLB/Cilium L2 або фізичних серверах із кількома NIC у спільному домені L2 відмови таблиці сусідів Linux проявляються як загадкові переривчасті втрати пакетів або прив’язка чужих MAC. Розуміння скінченного автомата ARP/IPv6 NDP (`REACHABLE`, `STALE`, `DELAY`, `PROBE`, `FAILED`), своєчасне налаштування `gc_thresh1/2/3` до початку збоїв збирання сміття та лікування **ARP flux** слабкої моделі хоста через `arp_ignore` і `arp_announce` є обов’язковими навичками інженера рівня Senior.',
      keyConcepts: [
        {
          term: 'Скінченний автомат таблиці сусідів Linux (`ip neigh`)',
          detail: 'Після надходження відповіді ARP/NS запис переходить у `REACHABLE` (`base_reachable_time_ms`, типово ~30 с). Коли таймер спливає, запис стає `STALE` — і при цьому залишається цілком придатним для пересилання! Наступний надісланий пакет переводить його в `DELAY` (очікування `delay_first_probe_time` ~5 с на підтвердження верхнього рівня на зразок TCP ACK перед активним надсиланням unicast ARP/NS у стані `PROBE`). Три невідповідні проби переводять запис у `FAILED` (повертаючи ICMP Host Unreachable).'
        },
        {
          term: 'Переповнення таблиці сусідів (`gc_thresh1`, `gc_thresh2`, `gc_thresh3`)',
          detail: 'Типові значення (`128`, `512`, `1024`) були розраховані на малі LAN 1990-х! Нижче `gc_thresh1` (128) збирач сміття не запускається. Вище `gc_thresh2` (512) фоновий GC витісняє застарілі записи через 5 с. На межі `gc_thresh3` (жорстка стеля 1024 — окрема для IPv4 `neigh/default` і IPv6 `ipv6/neigh/default`!) створення нових записів ARP/NDP **провалюється миттєво** з помилкою `neighbour: arp_cache: neighbor table overflow!` — випадково скидаючи трафік Pod і VM!'
        },
        {
          term: 'Слабка модель хоста (Weak Host Model) і ARP Flux (`eth0` відповідає за IP `eth1`)',
          detail: 'Linux реалізує **слабку модель хоста** (RFC 1122): IP-адреси належать хосту загалом, а не конкретному NIC. Якщо `eth0` і `eth1` увімкнені в одну VLAN/підмережу L2 (або перекриті VRF), Linux відповідає на ARP Who-Has для IP `eth1` через ОБИДВА інтерфейси `eth0` і `eth1` — змушуючи вищі комутатори й клієнтів перекидати MAC туди-сюди (`ARP flux`), ламати L2 port-security або гнати 100% трафіку крізь повільний NIC керування!'
        },
        {
          term: 'Детермінований контроль ARP: `arp_ignore` і `arp_announce`',
          detail: '`arp_ignore=1` змушує Linux відповідати на ARP-запити ЛИШЕ тоді, коли цільовий IP налаштовано безпосередньо на інтерфейсі прийому (використовуйте `arp_ignore=2`, щоб також вимагати збігу підмережі відправника). `arp_announce=2` змушує Linux обирати найкращий локальний IP з тієї ж підмережі при формуванні вихідних ARP-запитів замість витоку адрес `lo` або керування.'
        }
      ],
      architectureDetails: [
        'Взаємодія з Kubernetes і MetalLB / Cilium L2 Announcement: коли MetalLB Speaker або Cilium L2 Announcements анонсують `LoadBalancer` VIP на фіктивному `kube-ipvs0` чи `lo` вузла, глобальне ввімкнення `arp_ignore=1` на `all` БЕЗ перевірки власника VIP ламає ARP-відповіді `kube-ipvs0`, якщо `strictARP` або L2-спікери явно не генерують відповідний gratuitous ARP! Завжди перевіряйте режим CNI/LB (зокрема, `kube-proxy IPVS` прямо вимагає `arp_ignore=1, arp_announce=2`) перед глобальною зміною.',
        'Пастка паритету IPv6 Neighbor Discovery (`ndisc_cache`): інженери часто збільшують `net.ipv4.neigh.default.gc_thresh3=8192`, забуваючи про `net.ipv6.neigh.default.gc_thresh3` (що лишається на `1024`)! У dual-stack кластерах або IPv6-мережах Pod вичерпання `ndisc_cache` мовчки обриває IPv6-розв’язання сусідів, поки IPv4 працює справно.',
        'Передумови та попередження про операційний ризик: підняття `gc_thresh3` до `16384` споживає мізер RAM (~2–4 MB), проте надто великий `gc_thresh1` затримує очищення застарілих записів у динамічних DHCP/K8s підмережах. Зміна `arp_ignore` або `arp_announce` на живому вузлі з кількома NIC, що покладається на loopback VIP (`kube-ipvs0`, Anycast `lo`), миттєво змінює MAC-відповідача на ARP — завжди тестуйте за допомогою `arping` із сусіднього хоста/комутатора у вікні обслуговування.',
        'Детермінований відкат: збережіть знімок `sysctl net.ipv4.neigh.default net.ipv6.neigh.default net.ipv4.conf` перед змінами. Якщо доступність VIP або хоста зникла після застосування `arp_ignore=1`/`arp_announce=2`, негайно поверніть `sysctl -w net.ipv4.conf.all.arp_ignore=0 net.ipv4.conf.all.arp_announce=0` та очистіть застарілі ARP-кеші на вищих комутаторах.'
      ],
      cliTitles: [
        'Масштабування лімітів кешу сусідів IPv4/IPv6 та усунення ARP Flux на багато-NIC хостах',
        'Аудит станів кешу сусідів, логів переповнення ядра та дубльованих MAC-відповідей'
      ],
      expected: 'Simulated evidence (offline lab model): до тюнінгу `dmesg` пише `arp_cache: neighbor table overflow!` на `1024` записах, а `arping -c 3 10.20.30.15` показує чергування відповідей між MAC `eth0` (`52:54:00:11:22:01`) і MAC `eth1` (`52:54:00:11:22:02`). Після встановлення `gc_thresh3=8192` і `arp_ignore=1` / `arp_announce=2` помилки переповнення зникають, а `arping` повертає виключно MAC власника інтерфейсу.',
      comparisonTable: {
        title: 'Ключові режими `arp_ignore` та `arp_announce` у Linux',
        headers: ['Параметр Sysctl і значення', 'Поведінка ядра', 'Вплив у продакшені'],
        rows: [
          ['`arp_ignore=0` (Типове)', 'Відповідає за БУДЬ-ЯКИЙ локальний IP на БУДЬ-ЯКОМУ NIC', 'Викликає ARP flux на мультидомних хостах; розкриває VIP `kube-ipvs0` на чужих NIC'],
          ['`arp_ignore=1`', 'Відповідає ЛИШЕ якщо цільовий IP є на інтерфейсі прийому', 'Зупиняє ARP flux; обов’язково для IPVS `strictARP` і ізоляції NIC'],
          ['`arp_ignore=2`', 'Як `1`, ПЛЮС IP відправника має належати підмережі інтерфейсу прийому', 'Ламає міжпідмережні ARP-проби/проксі при неузгодженості'],
          ['`arp_announce=2`', 'Завжди обирає найкращий локальний IP з підмережі мети в ARP Who-Has', 'Запобігає витоку керуючого/VIP IP у DAI комутаторів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Великий bare-metal кластер Kubernetes періодично на 5–10 секунд скидає з’єднання до нових Pod або вузлів із `No route to host` / `EHOSTUNREACH` при завантаженні CPU < 15%',
          causes: [
            'Загальна кількість активних L2-сусідів (вузли + MAC Pod/мостів + шлюзи) перевищила типовий ліміт `gc_thresh3=1024` (`dmesg` фіксує `neighbor table overflow`).'
          ],
          resolution: [
            'Перевірте кількість записів `ip neigh show | wc -l` і перегляньте `/proc/net/stat/arp_cache` (лічильник `table_fulls`).',
            'Постійно підніміть `gc_thresh1/2/3` (`1024/4096/8192` або вище для плоских `/20` VLAN) і для `ipv4`, і для `ipv6`.'
          ]
        },
        {
          symptom: 'Комутатор ToR постійно логує оповіщення про флаппінг MAC або відкидання Dynamic ARP Inspection (DAI) на сервері з двома неагрегованими портами в одній VLAN',
          causes: [
            'Слабка модель хоста Linux (`arp_ignore=0`, `arp_announce=0`) відповідає на ARP для IP `eth0` через `eth1` (і анонсує IP `eth0` при пробах через `eth1`), порушуючи прив’язку MAC/IP на комутаторі.'
          ],
          resolution: [
            'Або об’єднайте обидва фізичні порти в 802.3ad LACP bond (рекомендовано), або задайте `arp_ignore=1` і `arp_announce=2` на `all` і `default` (увага: Linux застосовує `max(all, interface)`!).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `ip neigh show` часто відображає `STALE` біля типового шлюзу або здорових вузлів Kubernetes, і чи варто очищати записи `STALE` під час збою?',
          a: 'В автоматі станів сусідів Linux `STALE` просто означає, що таймер підтвердження `base_reachable_time_ms` (~30 с) вичерпався без зворотного зв’язку від верхнього рівня — це НЕ означає, що сусід мертвий! Пересилання триває миттєво за кешованим MAC, переводячи запис через `DELAY` (5 с очікування TCP ACK) і `PROBE` лише за відсутності підтвердження при наявному трафіку. Ручне скидання `STALE` провокує зайві ARP-шторми.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `max(conf.all.arp_ignore, conf.<iface>.arp_ignore)` створює плутанину, коли інженери намагаються обмежити лише `eth1` або виключити `lo`?',
          a: 'На відміну від багатьох sysctl Linux, де налаштування інтерфейсу перекриває `all`, `arp_ignore` та `arp_announce` беруть МАКСИМУМ між `conf.all` і `conf.<iface>`! Встановлення `conf.all.arp_ignore=1` примусово вмикає його на КОЖНОМУ інтерфейсі незалежно від `conf.eth1.arp_ignore=0`; і навпаки, лишаючи `conf.all.arp_ignore=0` зі спробою задати `conf.eth0.arp_ignore=1`, усе одно слід перевіряти `all` при розбіжності поведінки NIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому підняття `net.ipv4.neigh.default.gc_thresh3` із `1024` до `8192` може все одно лишити сервери dual-stack із відмовами розв’язання сусідів?',
          a: 'IPv4 ARP і IPv6 Neighbor Discovery ведуть цілком окремі кеші сусідів у ядрі (`arp_cache` проти `ndisc_cache`). Тюнінг лише `net.ipv4.neigh.default.gc_thresh*` залишає `net.ipv6.neigh.default.gc_thresh3` обмеженим на `1024`, що спричиняє мовчазні відкидання IPv6 NDP на щільних dual-stack кластерах.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відтворення переповнення кешу сусідів і перевірка усунення ARP Flux',
        objectives: [
          'Продемонструвати ARP flux між двома інтерфейсами в одній підмережі простору імен та усунути його через `arp_ignore=1` + `arp_announce=2`.',
          'Симулювати тиск на `gc_thresh3` в одноразовому просторі імен і простежити переходи `ip neigh` (`REACHABLE -> STALE -> DELAY -> PROBE`).'
        ],
        steps: [
          'Створіть два простори імен (`ns-client`, `ns-dual`), з’єднаних двома парами `veth` (`eth0`, `eth1`) на спільному `br-lab` з `192.0.2.11/24` (`eth0`) і `192.0.2.12/24` (`eth1`).',
          'При `arp_ignore=0` зафіксуйте в `tcpdump`, як `ns-dual` відповідає на ARP для `.12` через `eth0`.',
          'Застосуйте `arp_ignore=1` і `arp_announce=2` усередині `ns-dual`, скиньте `ip neigh` в `ns-client`, підтвердьте відповіді лише від власника MAC і тимчасово знизьте `gc_thresh3` в `ns-client` для спостереження за переповненням перед видаленням обох просторів імен.'
        ]
      }
    },
    {
      title: 'Stany sąsiadów ARP/NDP w Linux, wyczerpanie gc_thresh1/2/3 oraz poprawki arp_ignore/arp_announce',
      designBrief: 'Diagnozuj przepełnienie tablicy sąsiadów Linux („neighbor table overflow!”) na gęstych węzłach L2/Kubernetes, interpretuj stany REACHABLE/STALE/DELAY/PROBE/FAILED i eliminuj ARP flux na wielokartowych hostach przez arp_ignore i arp_announce.',
      overview: 'Na węzłach roboczych Kubernetes z tysiącami Podów, VIP-ami MetalLB/Cilium L2 lub serwerach bare-metal dzielących wspólną domenę L2 na wielu kartach NIC awarie tablicy sąsiadów Linux objawiają się tajemniczymi chwilowymi zanikami pakietów albo przypinaniem błędnych adresów MAC. Opanowanie maszyny stanów ARP/IPv6 NDP (`REACHABLE`, `STALE`, `DELAY`, `PROBE`, `FAILED`), strojenie `gc_thresh1/2/3` przed zatkaniem odśmiecania oraz usunięcie zjawiska **ARP flux** słabego modelu hosta za pomocą `arp_ignore` i `arp_announce` to kluczowe umiejętności Senior Network Engineera.',
      keyConcepts: [
        {
          term: 'Maszyna stanów tablicy sąsiadów Linux (`ip neigh`)',
          detail: 'Po odebraniu odpowiedzi ARP/NS wpis wchodzi w stan `REACHABLE` (`base_reachable_time_ms`, domyślnie ~30 s). Po wygaśnięciu licznika przechodzi do `STALE` — wciąż w pełni poprawnego do przekazywania pakietów! Kolejny wysłany pakiet przenosi go w `DELAY` (oczekiwanie `delay_first_probe_time` ~5 s na potwierdzenie wyższej warstwy np. TCP ACK przed wysłaniem aktywnych sond unicast ARP/NS w stanie `PROBE`). Trzy próby bez odpowiedzi oznaczają go jako `FAILED` (zwracając ICMP Host Unreachable).'
        },
        {
          term: 'Przepełnienie tablicy sąsiadów (`gc_thresh1`, `gc_thresh2`, `gc_thresh3`)',
          detail: 'Wartości domyślne (`128`, `512`, `1024`) zaprojektowano dla małych sieci LAN z lat 90.! Poniżej `gc_thresh1` (128) odśmiecanie nigdy nie startuje. Powyżej `gc_thresh2` (512) okresowy GC usuwa przestarzałe wpisy po 5 s. Na progu `gc_thresh3` (twardy limit 1024 — osobny dla IPv4 `neigh/default` i IPv6 `ipv6/neigh/default`!) nowe alokacje ARP/NDP **zawodzą natychmiast** błędem `neighbour: arp_cache: neighbor table overflow!`, losowo odrzucając ruch Podów i VM!'
        },
        {
          term: 'Słaby model hosta (Weak Host Model) i ARP Flux (`eth0` odpowiada za IP `eth1`)',
          detail: 'Linux stosuje **słaby model hosta** (RFC 1122): adresy IP należą do hosta, a nie konkretnej karty NIC. Jeśli `eth0` i `eth1` łączą się z tą samą siecią VLAN/podsiecią L2 (lub nakładającymi się VRF), Linux odpowiada na ARP Who-Has dla IP `eth1` przez OBA interfejsy `eth0` i `eth1` — powodując przeskakiwanie MAC na przełącznikach (`ARP flux`), naruszenia port-security lub wpychanie 100% ruchu w wolną kartę zarządzania!'
        },
        {
          term: 'Deterministyczna kontrola ARP: `arp_ignore` i `arp_announce`',
          detail: '`arp_ignore=1` nakazuje odpowiadać na żądania ARP WYŁĄCZNIE wtedy, gdy docelowe IP jest skonfigurowane dokładnie na interfejsie odbiorczym (użyj `arp_ignore=2`, aby wymusić także zgodność podsieci nadawcy). `arp_announce=2` wymusza wybór najlepszego lokalnego IP z podsieci celu przy wysyłaniu zapytań ARP zamiast wycieku adresów z `lo` czy interfejsu zarządzania.'
        }
      ],
      architectureDetails: [
        'Interakcja z Kubernetes oraz MetalLB / Cilium L2 Announcement: gdy MetalLB Speaker lub Cilium L2 Announcements ogłaszają VIP-y `LoadBalancer` na `kube-ipvs0` albo `lo` węzła, globalne ustawienie `arp_ignore=1` na `all` BEZ sprawdzenia własności VIP zrywa odpowiedzi ARP `kube-ipvs0`, o ile `strictARP` lub głośniki L2 nie obsługują jawnie gratuitous ARP! Przed globalną zmianą sprawdź wymagania CNI/LB (`kube-proxy IPVS` wprost dokumentuje wymóg `arp_ignore=1, arp_announce=2`).',
        'Pułapka parytetu IPv6 Neighbor Discovery (`ndisc_cache`): inżynierowie często podnoszą `net.ipv4.neigh.default.gc_thresh3=8192`, zapominając o `net.ipv6.neigh.default.gc_thresh3` (nadal ograniczonym do `1024`)! W klastrach dual-stack lub sieciach Podów IPv6 wyczerpanie `ndisc_cache` po cichu gubi rozwiązywanie sąsiadów IPv6, podczas gdy IPv4 działa bez zarzutu.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: podniesienie `gc_thresh3` do `16384` zużywa znikomą pamięć RAM (~2–4 MB), ale zbyt wysoki `gc_thresh1` opóźnia czyszczenie starych wpisów w dynamicznych podsieciach DHCP/K8s. Zmiana `arp_ignore` lub `arp_announce` na działającym wielokartowym węźle korzystającym z loopback VIP (`kube-ipvs0`, Anycast `lo`) natychmiast zmienia adres MAC odpowiadający na ARP — zawsze weryfikuj `arping` z sąsiedniego hosta/przełącznika w oknie serwisowym.',
        'Deterministyczny rollback: wykonaj migawkę `sysctl net.ipv4.neigh.default net.ipv6.neigh.default net.ipv4.conf` przed edycją. Jeśli po wdrożeniu `arp_ignore=1`/`arp_announce=2` zniknie osiągalność VIP lub hosta, natychmiast przywróć `sysctl -w net.ipv4.conf.all.arp_ignore=0 net.ipv4.conf.all.arp_announce=0` i wyczyść stare wpisy ARP na nadrzędnych przełącznikach.'
      ],
      cliTitles: [
        'Skalowanie limitów bufora sąsiadów IPv4/IPv6 i eliminacja ARP Flux na wielokartowych hostach',
        'Audyt stanów tablicy sąsiadów, logów przepełnienia jądra i zduplikowanych odpowiedzi MAC'
      ],
      expected: 'Simulated evidence (offline lab model): przed strojeniem `dmesg` raportuje `arp_cache: neighbor table overflow!` przy `1024` wpisach, a `arping -c 3 10.20.30.15` pokazuje odpowiedzi naprzemienne z MAC `eth0` (`52:54:00:11:22:01`) oraz `eth1` (`52:54:00:11:22:02`). Po ustawieniu `gc_thresh3=8192` i `arp_ignore=1` / `arp_announce=2` błędy przepełnienia ustają, a `arping` zwraca wyłącznie MAC karty posiadającej dany adres IP.',
      comparisonTable: {
        title: 'Kluczowe tryby `arp_ignore` i `arp_announce` w Linux',
        headers: ['Parametr Sysctl i wartość', 'Zachowanie jądra', 'Skutek produkcyjny'],
        rows: [
          ['`arp_ignore=0` (Domyślne)', 'Odpowiada za KAŻDE lokalne IP na KAŻDEJ karcie NIC', 'Powoduje ARP flux na hostach wielołączowych; ujawnia VIP-y `kube-ipvs0` na złych kartach'],
          ['`arp_ignore=1`', 'Odpowiada WYŁĄCZNIE gdy docelowe IP istnieje na odbierającej karcie NIC', 'Zatrzymuje ARP flux; wymagane przez IPVS `strictARP` / izolację kart NIC'],
          ['`arp_ignore=2`', 'Jak `1`, PLUS IP nadawcy musi należeć do podsieci odbierającej karty NIC', 'Psuje między-podsieciowe sondy/proxy ARP przy niezgodności'],
          ['`arp_announce=2`', 'Zawsze wybiera najlepsze lokalne IP z podsieci celu w ARP Who-Has', 'Zapobiega wyciekowi IP zarządzania/VIP w inspekcji DAI przełącznika']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Duży klaster Kubernetes bare-metal traci okresowo na 5–10 sekund łączność z nowymi Podami lub węzłami z błędem `No route to host` / `EHOSTUNREACH` przy CPU < 15%',
          causes: [
            'Łączna liczba aktywnych sąsiadów L2 (węzły + adresy MAC Podów/mostów + bramy) przekroczyła domyślny limit `gc_thresh3=1024` (`dmesg` rejestruje `neighbor table overflow`).'
          ],
          resolution: [
            'Sprawdź bieżącą liczbę wpisów przez `ip neigh show | wc -l` oraz `/proc/net/stat/arp_cache` (licznik `table_fulls`).',
            'Trwale podnieś `gc_thresh1/2/3` (`1024/4096/8192` lub więcej na płaskich `/20` VLAN) zarówno dla `ipv4`, jak i `ipv6`.'
          ]
        },
        {
          symptom: 'Przełącznik ToR zgłasza ciągłe alarmy MAC flapping albo odrzucenia Dynamic ARP Inspection (DAI) na serwerze wpiętym dwoma niezagregowanymi portami do tej samej sieci VLAN',
          causes: [
            'Słaby model hosta Linux (`arp_ignore=0`, `arp_announce=0`) odpowiada na zapytania ARP dla IP `eth0` przez `eth1` (oraz rozgłasza IP `eth0` przy sondowaniu z `eth1`), naruszając powiązania MAC/IP na przełączniku.'
          ],
          resolution: [
            'Zagreguj oba porty w 802.3ad LACP bond (zalecane) albo ustaw `arp_ignore=1` i `arp_announce=2` dla `all` oraz `default` (uwaga: Linux stosuje `max(all, interface)`!).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `ip neigh show` często pokazuje stan `STALE` przy bramie domyślnej lub zdrowych węzłach Kubernetes i czy należy usuwać wpisy `STALE` podczas awarii?',
          a: 'W maszynie stanów sąsiadów Linux `STALE` oznacza wyłącznie wygaśnięcie timera potwierdzenia `base_reachable_time_ms` (~30 s) bez potwierdzenia z wyższej warstwy — NIE oznacza, że sąsiad nie żyje! Przekazywanie pakietów nadal działa natychmiast z buforowanym MAC, przenosząc wpis przez `DELAY` (5 s oczekiwania na TCP ACK) i `PROBE` dopiero przy braku potwierdzenia w trakcie ruchu. Ręczne czyszczenie `STALE` wywołuje niepotrzebne burze ARP.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób zasada `max(conf.all.arp_ignore, conf.<iface>.arp_ignore)` prowadzi do pomyłek przy próbie utwardzenia samego `eth1` lub wyłączenia `lo`?',
          a: 'W przeciwieństwie do wielu parametrów sysctl w Linux, gdzie interfejs nadpisuje `all`, dla `arp_ignore` i `arp_announce` obowiązuje MAKSIMUM z `conf.all` i `conf.<iface>`! Ustawienie `conf.all.arp_ignore=1` wymusza ten tryb na KAŻDYM interfejsie niezależnie od `conf.eth1.arp_ignore=0`; odwrotnie, pozostawienie `conf.all.arp_ignore=0` przy `conf.eth0.arp_ignore=1` wymaga kontroli `all` przy diagnozowaniu rozbieżności na kartach.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego podniesienie `net.ipv4.neigh.default.gc_thresh3` z `1024` do `8192` może nadal pozostawić serwery dual-stack z błędami rozwiązywania sąsiadów?',
          a: 'IPv4 ARP i IPv6 Neighbor Discovery utrzymują w jądrze całkowicie odrębne bufory sąsiadów (`arp_cache` vs `ndisc_cache`). Strojenie wyłącznie `net.ipv4.neigh.default.gc_thresh*` pozostawia `net.ipv6.neigh.default.gc_thresh3` ograniczone do `1024`, powodując ciche porzucenia IPv6 NDP na gęstych klastrach dual-stack.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: odtworzenie przepełnienia tablicy sąsiadów i weryfikacja usunięcia ARP Flux',
        objectives: [
          'Zademonstrować ARP flux na dwóch interfejsach w tej samej podsieci `netns` oraz usunąć go przez `arp_ignore=1` + `arp_announce=2`.',
          'Zasymulować presję `gc_thresh3` w jednorazowej przestrzeni nazw i prześledzić przejścia `ip neigh` (`REACHABLE -> STALE -> DELAY -> PROBE`).'
        ],
        steps: [
          'Utwórz dwie przestrzenie nazw (`ns-client`, `ns-dual`) spięte dwiema parami `veth` (`eth0`, `eth1`) na wspólnym `br-lab` z adresami `192.0.2.11/24` (`eth0`) i `192.0.2.12/24` (`eth1`).',
          'Przy `arp_ignore=0` zaobserwuj w `tcpdump`, jak `ns-dual` odpowiada na zapytania ARP o `.12` przez `eth0`.',
          'Ustaw `arp_ignore=1` oraz `arp_announce=2` wewnątrz `ns-dual`, wyczyść `ip neigh` w `ns-client`, potwierdź ścisłą zgodność MAC i tymczasowo obniż `gc_thresh3` w `ns-client` dla obserwacji przepełnienia przed usunięciem obu `netns`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: cn-linux-bonding-lacp-vlan-vrf
  // =========================================================================
  regTopic(
    'cn-linux-bonding-lacp-vlan-vrf',
    {
      title: 'Агрегація LACP 802.3ad у Linux (layer3+4), підінтерфейси VLAN 802.1Q та ізоляція VRF L3MDEV',
      designBrief: 'Проєктуйте відмовостійкі аплінки серверів Linux, поєднуючи 802.3ad LACP (xmit_hash_policy layer3+4, lacp_rate fast), транкові підінтерфейси 802.1Q та мультиорендність Linux VRF L3MDEV із поведінкою сокетів tcp_l3mdev_accept.',
      overview: 'Корпоративні bare-metal вузли Kubernetes і маршрутизатори/брандмауери Linux зазвичай накладають три рівні ядра на фізичні NIC: **802.3ad LACP bond** (`bond0`) для агрегації подвійних аплінків до ToR, **підінтерфейси 802.1Q VLAN** (`bond0.100`, `bond0.200`) для розділення площин сховища/Pod/керування та **Linux VRF** (`l3mdev`) для чистої ізоляції таблиць маршрутизації без важких процесів у `netns`. Невірне налаштування `xmit_hash_policy`, `lacp_rate` або `tcp_l3mdev_accept` ламає розподіл трафіку між NIC, затягує L1-перемикання до 90 с або мовчки відрубує демонів SSH/BGP у типовому VRF.',
      keyConcepts: [
        {
          term: '802.3ad LACP Bonding (`xmit_hash_policy` та `lacp_rate`)',
          detail: 'Типова політика хешування Linux `layer2` враховує ЛИШЕ `(src MAC, dst MAC)` — притискаючи 100% маршрутизованого трафіку через один MAC шлюзу на ОДИН 25G/100G слейв! Завжди задавайте `xmit_hash_policy=layer3+4` (хешування IP + портів TCP/UDP) для багатопотокового агрегування, ставте `miimon=100` для виявлення обриву лінку та узгоджуйте `lacp_rate=fast` (1 с LACPDU проти 30 с slow) із `lacp rate fast` на комутаторі ToR.'
        },
        {
          term: 'Active-Backup проти LACP поверх MLAG / vPC / EVPN-ESI',
          detail: 'Active-backup (`mode=1`) не потребує налаштування port-channel на комутаторі (`fail_over_mac=active` запобігає колізіям MAC на суворих комутаторах), але марнує 50% пропускної здатності. LACP (`mode=4` / `802.3ad`) розкриває active/active канали поверх пар ToR MLAG/vPC/EVPN-ESI — вимагаючи однакових MTU, швидкості/дуплексу й узгоджених `ad_actor_sys_prio` / LACP Partner Key на обох комутаторах.'
        },
        {
          term: 'Підінтерфейси 802.1Q VLAN (`vlan` пристрої) та апаратне розвантаження тегів',
          detail: 'Створення `bond0.210` додає 802.1Q тегер поверх `bond0`. Сучасні NIC розвантажують вставку/зняття тегів VLAN апаратно (`rx-vlan-offload`, `tx-vlan-offload`), тому `tcpdump -i bond0` може приховувати заголовки VLAN, якщо не знімати дамп із `-e` на фізичному NIC чи не вимкнути тимчасово VLAN offload.'
        },
        {
          term: 'Архітектура Linux VRF (`l3mdev`) і `tcp_l3mdev_accept`',
          detail: 'Linux VRF (`ip link add vrf-mgmt type vrf table 100`) створює пристрій L3 Master (`l3mdev`). Підпорядкування `bond0.10` (`master vrf-mgmt`) переносить його маршрути в таблицю `100`, яку підбирає вбудоване правило `pref 1000: from all lookup [l3mdev-table]`. Важливо: демони, прив’язані до `0.0.0.0` (`sshd`, `node_exporter`, `bgp`), відхиляють з’єднання з VRF, якщо не запущені через `ip vrf exec <vrf>` АБО не ввімкнено `net.ipv4.tcp_l3mdev_accept=1` (і `udp_l3mdev_accept=1`)!'
        }
      ],
      architectureDetails: [
        'Просування пакетів крізь `bond0 -> bond0.210 -> vrf-prod`: вхідний тегований кадр Ethernet потрапляє на `eth1` (підлеглий `bond0`), втрачає тег 802.1Q 210 на `bond0.210` і надходить із `sk_buff->dev = bond0.210`. Оскільки `bond0.210` підпорядковано `vrf-prod`, драйвер `l3mdev` перенаправляє пошук маршруту в таблицю `210`, ставить фінальний `unreachable` default у таблицю `210` (запобігаючи випадковому витоку маршрутів у `main`) і тримає BGP/керування kubelet ізольованими у `vrf-mgmt` чи типовому VRF.',
        'Координація з комутаторами ToR (Arista EOS / Cisco NX-OS / Juniper Junos): на ToR MLAG/vPC/ESI-LAG вмикайте `lacp rate fast` (передача 1 с, тайм-аут 3 с) ЛИШЕ за згоди обох сторін — Linux (`lacp_rate=1`) та комутатора; інакше асиметричні таймери вибиватимуть слейви при коротких затримках control plane. Перевіряйте, щоб `cat /proc/net/bonding/bond0` показував ідентичні `Partner System` MAC і `Aggregator ID` на всіх активних слейвах — два різні Aggregator ID означають, що половина бонда ізольована через невідповідність MLAG на ToR!',
        'Передумови та попередження про операційний ризик: ніколи не переносьте активний інтерфейс керування SSH у новий VRF (`ip link set eth0 master vrf-mgmt`) усередині тієї ж сесії SSH — усі поточні TCP-сокети миттєво розірвуться через зникнення підключених маршрутів із `main`, а `sshd` не прийме VRF-трафік без `tcp_l3mdev_accept=1`! Так само жива зміна режиму `bond0` або `lacp_rate` короткочасно рве лінк; виконуйте правки бондингу через OOB-консоль або атомарний відкат `netplan`/`nmcli`/`ifupdown2`.',
        'Детермінований відкат: зберігайте передзмінну копію `/etc/netplan/` або `/etc/network/interfaces` і таймер повернення `at` / `systemd-run` при віддалених змінах бонду/VRF (`systemd-run --on-active=120 /usr/local/sbin/restore-net.sh`, що скасовується лише після перевірки SSH у новому VRF). Для чистого від’єднання VRF у лабораторії виконайте: `ip link set bond0.210 nomaster && ip link del vrf-prod`.'
      ],
      cliTitles: [
        'Налаштування 802.3ad LACP Bond (layer3+4), підінтерфейсу VLAN 802.1Q та VRF L3MDEV',
        'Перевірка паритету агрегатора LACP, інкапсуляції VLAN та ізоляції маршрутів VRF'
      ],
      expected: 'Simulated evidence (offline lab model): `/proc/net/bonding/bond0` виводить `Transmit Hash Policy: layer3+4`, `LACP rate: fast` і однаковий `Aggregator ID: 1` та `MII Status: up` на `eth1`/`eth2`. `ip route show vrf vrf-tenant` показує `198.51.100.0/30` і `default via 198.51.100.1`, ізольовані від `main`, тоді як `ip vrf exec vrf-tenant ping` успішно проходить без впливу на типову таблицю.',
      comparisonTable: {
        title: 'Політики хешування Linux Bonding та компроміси ізоляції VRF',
        headers: ['Вибір конфігурації', 'Поведінка розподілу / ізоляції', 'Операційна вимога / підводний камінь'],
        rows: [
          ['`xmit_hash_policy=layer2`', 'Хешує лише за src/dst MAC', 'Притискає 100% маршрутизованого трафіку на 1 слейв через єдиний MAC шлюзу'],
          ['`xmit_hash_policy=layer3+4`', 'Хешує за IP + портами TCP/UDP', 'Port-channel на ToR теж має хешувати L3+L4 для симетричної ємності'],
          ['Linux VRF (`l3mdev`)', 'Ізоляція L3-таблиць і сокетів; спільні PID/netns', 'Вимагає `ip vrf exec` або `tcp_l3mdev_accept=1` для демонів'],
          ['Network Namespace (`netns`)', 'Повна ізоляція L2+L3+netfilter+пристроїв', 'Потребує `veth`-з’єднань між просторами імен; складніше адміністрування']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два 25GbE NIC об’єднані в 802.3ad, але `ethtool`/телеметрія показують 0 пакетів на одному слейві, а `cat /proc/net/bonding/bond0` виводить `Aggregator ID: 1` на `eth1` і `Aggregator ID: 2` на `eth2`',
          causes: [
            'Парні ToR-комутатори мають неузгоджений MLAG/vPC `system-mac` або один порт комутатора не входить у відповідний LACP port-channel, через що Linux LACP поміщає незбіжний лінк у окремий неактивний агрегатор.'
          ],
          resolution: [
            'Порівняйте `Partner System` MAC і `Partner Key` під кожним слейвом у `/proc/net/bonding/bond0`; узгодьте `system-mac` MLAG та членство в port-channel на ToR, щоб обидва слейви потрапили в `Aggregator ID: 1`.'
          ]
        },
        {
          symptom: 'Після перенесення OOB- чи орендарського інтерфейсу в `vrf-tenant` утиліта `curl` через `ip vrf exec vrf-tenant` працює, проте `sshd` або експортер моніторингу на `0.0.0.0` дають тайм-аут із `vrf-tenant`',
          causes: [
            '`net.ipv4.tcp_l3mdev_accept` дорівнює `0` (типово), тож прослуховуючий сокет на `0.0.0.0` у типовому VRF відхиляє SYN-пакети з підпорядкованих VRF-інтерфейсів.'
          ],
          resolution: [
            'Запускайте окремий демон у VRF (`ip vrf exec vrf-tenant ...`) АБО увімкніть `sysctl -w net.ipv4.tcp_l3mdev_accept=1` і `net.ipv4.udp_l3mdev_accept=1`, якщо спільні демони повинні приймати VRF-трафік.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому залишення 802.3ad bonding у Linux на типовому `xmit_hash_policy=layer2` урізає вихідну маршрутизовану пропускну здатність сервера з двома 25G каналами вдвічі?',
          a: 'У маршрутизованій L3-підмережі кожен пакет поза підмережу прямує на одну й ту саму MAC-адресу призначення — ваш типовий шлюз або anycast MAC VRRP/VARP на ToR! Оскільки `layer2` хешує лише за `(src MAC, dst MAC)`, 100% вихідних маршрутизованих потоків дають однаковий хеш і стають у чергу на один фізичний слейв. Перехід на `layer3+4` додає до хешу IP-адреси та порти TCP/UDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо при налаштуванні Linux VRF (`l3mdev`) у кожну VRF-таблицю слід додавати явний маршрут `unreachable default` із високою метрикою?',
          a: 'Правило ядра `ip rule` `pref 1000: from all lookup [l3mdev-table]` завершує оцінку ЛИШЕ тоді, коли VRF-таблиця повертає збіг або термінальну дію! Якщо невідома адреса не знаходить жодного маршруту в неповній VRF-таблиці без `unreachable default`, пошук мовчки провалюється далі до `pref 32766: lookup main` — викликаючи катастрофічний витік маршрутизації між орендарями крізь типовий VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'Що доводить поява двох різних значень `Aggregator ID` у `/proc/net/bonding/bond0` під час введення сервера в експлуатацію?',
          a: 'LACP призначає спільний `Aggregator ID` лише тоді, коли обидва слейви отримують сумісні Partner System ID, Partner Key, однакову швидкість і дуплекс. Два різні `Aggregator ID` свідчать про розщеплення LACP-узгодження на парі комутаторів ToR (наприклад, розірваний MLAG/vPC peer-link, неналаштований port-channel на одному з ToR leaf чи розбіжність швидкості), через що один слейв простоює.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка політики хешування LACP, підінтерфейсу VLAN та блокування витоку VRF через unreachable',
        objectives: [
          'Перевірити ізоляцію `ip vrf exec` і підтвердити, як `tcp_l3mdev_accept=0` проти `1` змінює доступність wildcard-сокетів.',
          'Довести, чому `unreachable default` зупиняє між-VRF витік у `main`.'
        ],
        steps: [
          'На одноразовій VM Linux створіть `vrf-tenant` (таблиця 210) і підпорядкуйте інтерфейс `veth` з адресою `198.51.100.2/30`, з’єднаний із тестовим `netns`.',
          'Запустіть тимчасовий `python3 -m http.server 8080` у типовому VRF (`0.0.0.0`) при `tcp_l3mdev_accept=0` і зафіксуйте відмову підключення з VRF-піра; потім задайте `tcp_l3mdev_accept=1` і підтвердьте успіх.',
          'Перевірте `ip route get 8.8.8.8 vrf vrf-tenant` із наявністю та без `unreachable default` у таблиці 210, щоб побачити витік у `main`, а потім видаліть тестовий VRF і скиньте `tcp_l3mdev_accept=0`.'
        ]
      }
    },
    {
      title: 'Agregacja LACP 802.3ad w Linux (layer3+4), podinterfejsy VLAN 802.1Q i izolacja VRF L3MDEV',
      designBrief: 'Projektuj wysokodostępne łącza serwerów Linux łączące 802.3ad LACP (xmit_hash_policy layer3+4, lacp_rate fast), trunkowe podinterfejsy 802.1Q oraz wielodostępność Linux VRF L3MDEV z kontrolą gniazd tcp_l3mdev_accept.',
      overview: 'Korporacyjne węzły Kubernetes bare-metal oraz routery/zapory Linux typowo układają na fizycznych kartach NIC trzy warstwy jądra: **802.3ad LACP bond** (`bond0`) agregujący podwójne łącza do ToR, **podinterfejsy 802.1Q VLAN** (`bond0.100`, `bond0.200`) rozdzielające ruch storage/Pod/zarządzania oraz **Linux VRF** (`l3mdev`) izolujący tablice routingu bez ciężkich procesów w `netns`. Błędne skonfigurowanie `xmit_hash_policy`, `lacp_rate` lub `tcp_l3mdev_accept` psuje równoważenie pasma na NIC, wydłuża przełączenie L1 do 90 s albo po cichu blokuje demony SSH/BGP w domyślnym VRF.',
      keyConcepts: [
        {
          term: 'Agregacja 802.3ad LACP (`xmit_hash_policy` i `lacp_rate`)',
          detail: 'Domyślna polityka haszowania `layer2` w Linux używa WYŁĄCZNIE `(src MAC, dst MAC)` — przypinając 100% ruchu routowanego przez jeden adres MAC bramy domyślnej do JEDNEGO podrzędnego łącza 25G/100G! Zawsze konfiguruj `xmit_hash_policy=layer3+4` (haszowanie IP + portów TCP/UDP) dla agregacji wieloprzepływowej, ustawiaj `miimon=100` dla wykrywania utraty nośnej i dopasuj `lacp_rate=fast` (1 s LACPDU vs 30 s slow) do `lacp rate fast` na przełączniku ToR.'
        },
        {
          term: 'Active-Backup vs LACP nad MLAG / vPC / EVPN-ESI',
          detail: 'Active-backup (`mode=1`) nie wymaga port-channelu na przełączniku (`fail_over_mac=active` zapobiega kolizjom MAC na restrykcyjnych przełącznikach), lecz marnuje 50% pasma. LACP (`mode=4` / `802.3ad`) otwiera aktywne łącza na parach ToR MLAG/vPC/EVPN-ESI — wymagając zgodnego MTU, prędkości/dupleksu oraz spójnych `ad_actor_sys_prio` / LACP Partner Key po stronie obu przełączników.'
        },
        {
          term: 'Podinterfejsy 802.1Q VLAN (`vlan`) i sprzętowe odciążanie znaczników',
          detail: 'Utworzenie `bond0.210` nakłada tagowanie 802.1Q na `bond0`. Nowoczesne karty NIC odciążają wstawianie i zdejmowanie tagów VLAN sprzętowo (`rx-vlan-offload`, `tx-vlan-offload`), więc `tcpdump -i bond0` może ukrywać nagłówki VLAN, dopóki nie użyjesz `-e` na fizycznej karcie NIC lub tymczasowo nie wyłączysz odciążania VLAN.'
        },
        {
          term: 'Architektura Linux VRF (`l3mdev`) oraz `tcp_l3mdev_accept`',
          detail: 'Linux VRF (`ip link add vrf-mgmt type vrf table 100`) tworzy urządzenie L3 Master (`l3mdev`). Podpięcie `bond0.10` (`master vrf-mgmt`) przenosi jego trasy do tablicy `100`, obsługiwanej przez wbudowaną regułę jądra `pref 1000: from all lookup [l3mdev-table]`. Co kluczowe, demony nasłuchujące na `0.0.0.0` (`sshd`, `node_exporter`, `bgp`) odrzucą połączenia z VRF, jeśli nie działają przez `ip vrf exec <vrf>` LUB nie włączono `net.ipv4.tcp_l3mdev_accept=1` (i `udp_l3mdev_accept=1`)!'
        }
      ],
      architectureDetails: [
        'Przekazywanie pakietów przez `bond0 -> bond0.210 -> vrf-prod`: otagowana ramka przychodząca trafia na `eth1` (członka `bond0`), traci tag 802.1Q 210 na `bond0.210` i dociera z `sk_buff->dev = bond0.210`. Ponieważ `bond0.210` należy do `vrf-prod`, sterownik `l3mdev` kieruje wyszukiwanie trasy do tablicy `210`, umieszcza końcowy wpis `unreachable` default w tablicy `210` (chroniąc przed wyciekiem tras do `main`) i utrzymuje zarządzanie BGP/kubelet w pełni odseparowane w `vrf-mgmt` lub domyślnym VRF.',
        'Koordynacja z przełącznikiem ToR (Arista EOS / Cisco NX-OS / Juniper Junos): na ToR MLAG/vPC/ESI-LAG konfiguruj `lacp rate fast` (wysyłanie 1 s, wygaśnięcie 3 s) WYŁĄCZNIE wtedy, gdy zarówno Linux (`lacp_rate=1`), jak i przełącznik są zgodne — w przeciwnym razie asymetryczne timery zrywają łącza przy drobnych opóźnieniach płaszczyzny sterowania. Sprawdzaj, czy `cat /proc/net/bonding/bond0` podaje identyczny `Partner System` MAC i `Aggregator ID` dla wszystkich aktywnych portów — dwa różne Aggregator ID oznaczają izolację połowy bondu przez błąd konfiguracji MLAG na ToR!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przenoś aktywnego interfejsu zarządzania SSH do nowego VRF (`ip link set eth0 master vrf-mgmt`) z tej samej sesji SSH — wszystkie bieżące gniazda TCP zrywają się natychmiast, bo trasy połączone znikają z `main`, a `sshd` bez `tcp_l3mdev_accept=1` odrzuca ruch VRF! Również zmiana trybu `bond0` lub `lacp_rate` na żywym węźle zrywa na chwilę połączenia; wykonuj zmiany bondingowe z konsoli OOB lub przez atomowy rollback `netplan`/`nmcli`/`ifupdown2`.',
        'Deterministyczny rollback: przed edycją zdalnych bondów/VRF zachowaj kopie `/etc/netplan/` lub `/etc/network/interfaces` oraz timer wycofania `at` / `systemd-run` (`systemd-run --on-active=120 /usr/local/sbin/restore-net.sh`, anulowany dopiero po sprawdzeniu SSH w nowym VRF). W laboratorium VRF odłączysz czysto przez: `ip link set bond0.210 nomaster && ip link del vrf-prod`.'
      ],
      cliTitles: [
        'Konfiguracja 802.3ad LACP Bond (layer3+4), podinterfejsu VLAN 802.1Q i VRF L3MDEV',
        'Weryfikacja spójności agregatora LACP, enkapsulacji VLAN i izolacji tras VRF'
      ],
      expected: 'Simulated evidence (offline lab model): `/proc/net/bonding/bond0` zwraca `Transmit Hash Policy: layer3+4`, `LACP rate: fast` oraz identyczny `Aggregator ID: 1` i `MII Status: up` na `eth1`/`eth2`. `ip route show vrf vrf-tenant` wyświetla `198.51.100.0/30` i `default via 198.51.100.1` odseparowane od `main`, a `ip vrf exec vrf-tenant ping` działa bez naruszania domyślnej tablicy.',
      comparisonTable: {
        title: 'Polityki haszowania Linux Bonding i kompromisy izolacji VRF',
        headers: ['Wybór konfiguracji', 'Zachowanie rozkładu / izolacji', 'Wymaganie operacyjne / pułapka'],
        rows: [
          ['`xmit_hash_policy=layer2`', 'Haszuje wyłącznie po src/dst MAC', 'Przypina 100% ruchu routowanego do 1 łącza przez pojedynczy MAC bramy'],
          ['`xmit_hash_policy=layer3+4`', 'Haszuje po IP + portach TCP/UDP', 'Wymaga włączenia haszowania L3+L4 po stronie port-channelu ToR'],
          ['Linux VRF (`l3mdev`)', 'Izolacja tablic L3 i gniazd; wspólne PID/netns', 'Wymaga `ip vrf exec` lub `tcp_l3mdev_accept=1` dla demonów'],
          ['Network Namespace (`netns`)', 'Pełna izolacja L2+L3+netfilter+urządzeń', 'Wymaga okablowania `veth` między przestrzeniami; cięższe zarządzanie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwie karty 25GbE są spięte w 802.3ad, lecz `ethtool`/telemetria pokazują 0 pakietów na jednym łączu, a `cat /proc/net/bonding/bond0` podaje `Aggregator ID: 1` dla `eth1` oraz `Aggregator ID: 2` dla `eth2`',
          causes: [
            'Nadrzędne przełączniki ToR mają niezgodny MLAG/vPC `system-mac` albo jeden z portów przełącznika nie został dodany do właściwego LACP port-channelu, przez co Linux LACP odseparował niezgodne łącze do osobnego nieaktywnego agregatora.'
          ],
          resolution: [
            'Porównaj `Partner System` MAC i `Partner Key` pod każdym członkiem w `/proc/net/bonding/bond0`; ujednolić `system-mac` MLAG i konfigurację port-channel na ToR, aby oba łącza trafiły do `Aggregator ID: 1`.'
          ]
        },
        {
          symptom: 'Po przeniesieniu interfejsu OOB lub dzierżawcy do `vrf-tenant`, `curl` przez `ip vrf exec vrf-tenant` działa, lecz `sshd` albo eksporter monitoringu na `0.0.0.0` wygasa z wnętrza `vrf-tenant`',
          causes: [
            '`net.ipv4.tcp_l3mdev_accept` wynosi `0` (domyślnie), więc gniazdo nasłuchujące na `0.0.0.0` w domyślnym VRF odrzuca pakiety SYN nadchodzące z interfejsów przypisanych do VRF.'
          ],
          resolution: [
            'Uruchom usługę wewnątrz VRF (`ip vrf exec vrf-tenant ...`) ALBO ustaw `sysctl -w net.ipv4.tcp_l3mdev_accept=1` i `net.ipv4.udp_l3mdev_accept=1`, jeśli współdzielone demony mają obsługiwać ruch VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pozostawienie agregacji 802.3ad w Linux na domyślnym `xmit_hash_policy=layer2` zmniejsza przepustowość wychodzącego ruchu routowanego serwera z dwoma 25G o połowę?',
          a: 'W routowanej podsieci L3 każdy pakiet wychodzący poza podsieć trafia na dokładnie ten sam docelowy adres MAC — bramę domyślną lub adres anycast VRRP/VARP przełącznika ToR! Ponieważ `layer2` haszuje wyłącznie po `(src MAC, dst MAC)`, 100% wychodzących przepływów generuje ten sam skrót i trafia na jedno fizyczne łącze. Przełączenie na `layer3+4` włącza do skrótu adresy IP i porty TCP/UDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego podczas konfiguracji Linux VRF (`l3mdev`) w każdej tablicy VRF należy dodać jawny wpis `unreachable default` o wysokiej metryce?',
          a: 'Reguła jądra `ip rule` `pref 1000: from all lookup [l3mdev-table]` kończy przeszukiwanie WYŁĄCZNIE wtedy, gdy tablica VRF zwróci pasującą trasę lub akcję końcową! Jeśli nieznany cel nie pasuje do żadnego wpisu w niepełnej tablicy VRF bez `unreachable default`, ewaluacja po cichu przechodzi do `pref 32766: lookup main` — powodując krytyczny wyciek tras między dzierżawcami przez domyślny VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'O czym świadczą dwie różne wartości `Aggregator ID` w `/proc/net/bonding/bond0` podczas uruchamiania serwera?',
          a: 'LACP przypisuje wspólny `Aggregator ID` tylko wtedy, gdy oba łącza odbierają zgodne Partner System ID, Partner Key, prędkość oraz dupleks. Dwa różne `Aggregator ID` dowodzą rozszczepienia negocjacji LACP na parze przełączników ToR (np. uszkodzony peer-link MLAG/vPC, brakujący port-channel na jednym przełączniku ToR lub niezgodność prędkości), zostawiając jedno z łączy nieużywane.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja polityki haszowania LACP, podinterfejsu VLAN i blokady wycieku VRF przez unreachable',
        objectives: [
          'Zweryfikować izolację `ip vrf exec` i potwierdzić, jak `tcp_l3mdev_accept=0` vs `1` wpływa na dostępność gniazd nasłuchujących na `0.0.0.0`.',
          'Udowodnić, dlaczego `unreachable default` blokuje wyciek tras z VRF do tablicy `main`.'
        ],
        steps: [
          'Na jednorazowej maszynie VM Linux utwórz `vrf-tenant` (tablica 210) i podepnij interfejs `veth` z adresem `198.51.100.2/30` połączony z testowym `netns`.',
          'Uruchom tymczasowy `python3 -m http.server 8080` w domyślnym VRF (`0.0.0.0`) przy `tcp_l3mdev_accept=0` i zaobserwuj odrzucenie połączenia z VRF; następnie ustaw `tcp_l3mdev_accept=1` i potwierdź połączenie.',
          'Sprawdź `ip route get 8.8.8.8 vrf vrf-tenant` z trasą `unreachable default` i bez niej w tablicy 210, obserwując wyciek do `main`, po czym usuń testowy VRF i zresetuj `tcp_l3mdev_accept=0`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: cn-linux-conntrack-nftables
  // =========================================================================
  regTopic(
    'cn-linux-conntrack-nftables',
    {
      title: 'Хуки Netfilter, бакети й тайм-аути nf_conntrack, тихе переповнення таблиці та набори nftables',
      designBrief: 'Розраховуйте nf_conntrack_max і nf_conntrack_buckets у співвідношенні 4:1, обходьте conntrack через nftables notrack для високошвидкісних потоків без стану, діагностуйте тихі скидання nf_conntrack: table full і замінюйте лінійні ланцюжки на O(1) хеш-набори nftables.',
      overview: 'Незалежно від того, чи на хості Linux працює `kube-proxy` (`iptables`/`nftables`), Docker NAT або граничний VPN-концентратор, **Netfilter `nf_conntrack`** відстежує кожен потік L3/L4 у RAM ядра. При сплеску частоти нових з’єднань (DNS-шторми, ротація мікросервісного HTTP чи DDoS SYN-флуд) типові ліміти таблиці `nf_conntrack` (`65,536` записів) і 5-денний тайм-аут TCP established (`432000s`) спричиняють **тихі збої `nf_conntrack: table full, dropping packet`** — поки індикатори NIC горять зеленим і CPU майже вільний. Тим часом перенесення лінійних правил брандмауера в індексовані набори `nftables` (`set`, `map`, `vmap`) скорочує витрати CPU на пакет із O(N) до O(1).',
      keyConcepts: [
        {
          term: 'П’ятихуковий конвеєр Netfilter і порядок пріоритетів',
          detail: 'Пакети проходять `PREROUTING` -> (`INPUT` для локальних сокетів АБО `FORWARD` для транзиту) -> `POSTROUTING`; локально згенерований трафік іде через `OUTPUT` -> `POSTROUTING`. У межах кожного хука менші цілі значення зі знаком виконуються першими: `raw` (`-300`, де працює `notrack`) -> `conntrack` (`-200`) -> `mangle` (`-150`) -> `dstnat` (`-100`) -> `filter` (`0`) -> `srcnat` (`100`).'
        },
        {
          term: '`nf_conntrack_max` проти `nf_conntrack_buckets` (співвідношення хешу 4:1)',
          detail: '`nf_conntrack_buckets` визначає кількість бакетів хеш-таблиці (кожен бакет тримає зв’язаний список активних потоків). Завжди тримайте `nf_conntrack_max <= 4 * nf_conntrack_buckets` (наприклад, `buckets = 262144`, `max = 1048576`, ~320 MB RAM). Збільшення `nf_conntrack_max` до 1 мільйона БЕЗ збільшення `buckets` змушує переглядати довгі списки на кожен пакет, перевантажуючи CPU softirq.'
        },
        {
          term: 'Пастки тайм-аутів Conntrack і тихі скидання при переповненні',
          detail: 'Типово в Linux `nf_conntrack_tcp_timeout_established` становить `432000` секунд (5 діб!), а `nf_conntrack_udp_timeout` — `30s` / `udp_timeout_stream` — `120–180s`. Напівмертві клієнтські потоки висять днями, забиваючи `nf_conntrack_count`, доки нові SYN не почнуть тихо відкидатися (`dmesg`: `nf_conntrack: table full, dropping packet`; лічильник `insert_failed` у `conntrack -S` зростає).'
        },
        {
          term: 'Безстановий обхід (`notrack`) та набори/мапи O(1) у `nftables`',
          detail: 'Високочастотні навантаження без потреби в NAT (BGP TCP/179, DNS UDP/53 на виділених резолверах або порти андерлею VXLAN UDP/4789/8472!) не потребують conntrack! Додавання `notrack` у `raw`/`prerouting` (`-300`) повністю скасовує виділення записів conntrack. Водночас хеш-набори `set` і вердиктові мапи `vmap` у `nftables` шукають 10 000 CIDR або Kubernetes Services за O(1) замість перебору 10 000 послідовних правил.'
        }
      ],
      architectureDetails: [
        'Розрахунок пам’яті та інтеграція з Kubernetes `kube-proxy`: кожен запис `nf_conntrack` займає приблизно `~320 bytes` slab-пам’яті ядра, а кожен вказівник хеш-бакета — `8 bytes`. На 64-ядерному вузлі Kubernetes значення `nf_conntrack_max = 1048576` і `nf_conntrack_buckets = 262144` коштує ~340 MB RAM і запобігає вичерпанню при шквалі DNS/HTTP. Зверніть увагу: `kube-proxy` намагається підняти `conntrack` самостійно (`min * cores`), якщо це не заблоковано правами read-only sysctl у непривілейованих контейнерах.',
        'Критичне попередження про поєднання `notrack` + NAT: позначення трафіку як `notrack` пропускає створення стану `nf_conntrack` — що миттєво ламає будь-яке stateful-правило `ct state established,related` І ламає `SNAT`/`DNAT`/`MASQUERADE` (оскільки Netfilter NAT працює виключно на відстежуваних кортежах!). Застосовуйте `notrack` лише для не-NAT транзитного чи андерлей-трафіку (наприклад, зовнішнього VXLAN UDP/4789 або BGP-пірів) із явними безстановими дозволами `filter`.',
        'Передумови та попередження про операційний ризик: запис нового значення `nf_conntrack_buckets` у `/sys/module/nf_conntrack/parameters/hashsize` на навантаженому живому вузлі перевиділяє й перехешовує живу таблицю під spinlock — викликаючи паузи пакетів на кілька мілісекунд! Змінюйте `hashsize` через modprobe/boot sysctl під час ініціалізації вузла або попередньо дренуйте Pod Kubernetes. Так само завантаження базової політики `nftables` `policy drop;` без дозволів для established/SSH/kubelet миттєво блокує доступ до вузла.',
        'Детермінований відкат: збережіть поточні `nft list ruleset > /root/nft-pre.conf` і `sysctl -a | grep nf_conntrack > /root/ct-pre.sysctl` перед редагуванням. Обгортайте живі тести `nft -f` у таймер автоповернення (`systemd-run --on-active=60 nft -f /root/nft-pre.conf`), щоб випадково заблоковане правило SSH автоматично відкотилося за 60 секунд.'
      ],
      cliTitles: [
        'Безпечне масштабування хеш-таблиці nf_conntrack і налаштування тайм-аутів простою (4:1)',
        'O(1) набір блокування/сервісів у nftables та безстанова політика notrack для VXLAN-андерлею'
      ],
      expected: 'Simulated evidence (offline lab model): `cat /proc/sys/net/netfilter/nf_conntrack_count` залишається значно нижче `1048576` (`~3.4%`), `conntrack -S` показує `drop=0` та `insert_failed=0`, `nft list ruleset` фіксує зростання лічильників VXLAN `udp dport 4789` без створення записів у `conntrack -L`, а `ip saddr @corp_cidrs` виконується за O(1) пошуком в інтервальному наборі.',
      comparisonTable: {
        title: 'Параметри тюнінгу Netfilter / nf_conntrack та симптоми відмов',
        headers: ['Параметр / механізм', 'Типове значення', 'Рекомендовано для K8s / NAT', 'Наслідок без налаштування'],
        rows: [
          ['`nf_conntrack_max`', '`65,536`–`262,144`', '`1,048,576` (під RAM)', 'Тихі відкидання нових потоків (`table full`) при сплесках'],
          ['`nf_conntrack_buckets`', '`max / 4` або `16,384`', '`nf_conntrack_max / 4` (`262,144`)', 'Довгі ланцюжки в бакетах -> стрибок CPU `ksoftirqd`'],
          ['`tcp_timeout_established`', '`432,000s` (5 діб)', '`3600s`–`14400s`', 'Покинуті потоки тримають таблицю днями після збоїв клієнтів'],
          ['`notrack` у хуку `raw`', 'Вимкнено', 'Не-NAT VXLAN/BGP/DNS із високим PPS', 'Зайве блокування conntrack на мільйонах оверлей-пакетів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вузол Kubernetes періодично відкидає нові вихідні з’єднання Pod і запити CoreDNS, хоча лічильники NIC показують нуль помилок лінку, а CPU < 20%',
          causes: [
            '`nf_conntrack_count` уперся в `nf_conntrack_max` через шквал короткоживучих ефемерних з’єднань або завислі 5-денні TCP-потоки (`dmesg` пише `nf_conntrack: table full, dropping packet`).'
          ],
          resolution: [
            'Виконайте `conntrack -S` (шукайте зростання `drop` / `insert_failed`) і порівняйте `/proc/sys/net/netfilter/nf_conntrack_count` із `_max`.',
            'Підніміть і `hashsize`, і `nf_conntrack_max` у співвідношенні 1:4, скоротіть `tcp_timeout_established` до `3600` або переведіть Service/VXLAN на Cilium eBPF / `notrack`.'
          ]
        },
        {
          symptom: 'Додавання `udp dport 4789 notrack` зекономило 35% CPU на шлюзі, але трафік клієнтів за NAT перестав повертатися одразу після того, як хтось додав на хост ще й `tcp dport 443 notrack`',
          causes: [
            'Netfilter `SNAT`/`DNAT`/`MASQUERADE` критично покладається на записи `nf_conntrack` для зворотної трансляції відповідей; `notrack` пропускає conntrack, вимикаючи NAT і зіставлення `ct state established`.'
          ],
          resolution: [
            'Приберіть `notrack` з усього трафіку, що потребує NAT або stateful-перевірки `ct state`; обмежуйте `notrack` строго не-NAT тунельним/андерлей-трафіком із явними безстановими правилами `filter`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому підняття `nf_conntrack_max` із `65,536` до `1,048,576` без оновлення `nf_conntrack_buckets` погіршує затримку просування навіть після припинення відкидань table-full?',
          a: '`nf_conntrack` зберігає активні записи з’єднань у фіксованому масиві хеш-бакетів (`nf_conntrack_buckets`), зчеплюючи колізії у зв’язані списки всередині бакета. Якщо `buckets` лишився `16,384`, а `max` виріс до `1,048,576`, середня довжина ланцюжка в бакеті роздувається з `4` до `64` записів — змушуючи softirq ядра перебирати довгі списки під spinlock на кожному пакеті. Співвідношення `max <= 4 * buckets` гарантує пошук за O(1).',
          difficulty: 'Principal'
        },
        {
          q: 'При налаштуванні `nftables` `notrack` у хуку `raw` prerouting (`priority -300`) які дві функції брандмауера/пересилання миттєво перестають працювати для вибраних пакетів?',
          a: 'По-перше, перестає збігатися stateful-інспекція (`ct state established,related`), бо `notrack` пропускає виділення стану відстеження — пакети входять у `filter` зі станом `untracked`. По-друге, ламається УВЕСЬ Netfilter NAT (`SNAT`, `DNAT`, `MASQUERADE`), оскільки прив’язки NAT зберігаються виключно в записах `nf_conntrack`.',
          difficulty: 'Principal'
        },
        {
          q: 'Які команди телеметрії ядра за 15 секунд доводять, що втрати пакетів спричинені переповненням таблиці `nf_conntrack`, а не відкиданнями фізичного NIC?',
          a: 'Порівняйте `cat /proc/sys/net/netfilter/nf_conntrack_count` із `nf_conntrack_max`, запустіть `conntrack -S` для перевірки ненульових лічильників `insert_failed` і `drop` на CPU та перегляньте `dmesg -T | grep "table full"`, тоді як `ip -s link` / `ethtool -S` покажуть здорові нульові апаратні втрати RX/TX.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит розміру conntrack у Netfilter, порівняння `notrack` проти stateful NAT і перевірка наборів',
        objectives: [
          'Перевірити лічильники `conntrack -S` і поведінку `nf_conntrack_count` під імітованим навантаженням сокетів.',
          'Спостерігати, як `nftables` `notrack` пропускає створення записів `conntrack -L` для UDP/4789.'
        ],
        steps: [
          'На одноразовій VM Linux перевірте `cat /sys/module/nf_conntrack/parameters/hashsize` і `sysctl net.netfilter.nf_conntrack_max`.',
          'Застосуйте таблицю `edge_fw` `nftables` із `udp dport 4789 notrack`, надішліть тестові датаграми UDP/4789 між двома просторами імен (`nc -u`) і переконайтеся, що `conntrack -L` не має записів UDP/4789, тоді як лічильники в `nft list table inet edge_fw` зростають.',
          'Виконайте чистий відкат командою `nft delete table inet edge_fw`.'
        ]
      }
    },
    {
      title: 'Punkty Netfilter, koszyki i limity czasu nf_conntrack, ciche przepełnienie tablicy i zbiory nftables',
      designBrief: 'Wymiaruj nf_conntrack_max oraz nf_conntrack_buckets w proporcji 4:1, omijaj conntrack przez nftables notrack dla bezstanowych przepływów masowych, diagnozuj ciche odrzucenia nf_conntrack: table full i zastępuj liniowe łańcuchy zbiorami haszującymi O(1) w nftables.',
      overview: 'Niezależnie od tego, czy host Linux uruchamia `kube-proxy` (`iptables`/`nftables`), Docker NAT czy brzegowy koncentrator VPN, **Netfilter `nf_conntrack`** śledzi każdy przepływ L3/L4 w pamięci RAM jądra. Podczas nagłych skoków liczby nowych połączeń (burze DNS, rotacja mikroserwisów HTTP czy zalew DDoS SYN) domyślne limity tablicy `nf_conntrack` (`65,536` wpisów) oraz 5-dniowe wygaszanie TCP established (`432000s`) powodują **ciche awarie `nf_conntrack: table full, dropping packet`** — przy zielonych diodach kart NIC i niemal bezczynnym CPU. Przeniesienie liniowych reguł zapory do indeksowanych zbiorów `nftables` (`set`, `map`, `vmap`) redukuje koszt CPU na pakiet z O(N) do O(1).',
      keyConcepts: [
        {
          term: 'Pięciopunktowy potok Netfilter i kolejność priorytetów',
          detail: 'Pakiety przechodzą `PREROUTING` -> (`INPUT` dla lokalnych gniazd LUB `FORWARD` dla tranzytu) -> `POSTROUTING`; ruch generowany lokalnie idzie przez `OUTPUT` -> `POSTROUTING`. W obrębie każdego punktu mniejsze liczby całkowite ze znakiem wykonują się wcześniej: `raw` (`-300`, gdzie działa `notrack`) -> `conntrack` (`-200`) -> `mangle` (`-150`) -> `dstnat` (`-100`) -> `filter` (`0`) -> `srcnat` (`100`).'
        },
        {
          term: '`nf_conntrack_max` vs `nf_conntrack_buckets` (proporcja haszowania 4:1)',
          detail: '`nf_conntrack_buckets` określa liczbę koszyków tablicy haszującej (każdy koszyk przechowuje listę aktywnych przepływów). Zawsze utrzymuj `nf_conntrack_max <= 4 * nf_conntrack_buckets` (np. `buckets = 262144`, `max = 1048576`, ~320 MB RAM). Zwiększenie `nf_conntrack_max` do miliona BEZ powiększenia `buckets` wymusza przeglądanie długich list przy każdym pakiecie, mocno obciążając CPU softirq.'
        },
        {
          term: 'Pułapki wygaszania Conntrack i ciche odrzucenia przy przepełnieniu',
          detail: 'Linux domyślnie ustawia `nf_conntrack_tcp_timeout_established` na `432000` sekund (5 dni!), a `nf_conntrack_udp_timeout` na `30s` / `udp_timeout_stream` na `120–180s`. Porzucone sesje klientów zalegają dniami, zapełniając `nf_conntrack_count`, aż nowe pakiety SYN zaczynają być po cichu porzucane (`dmesg`: `nf_conntrack: table full, dropping packet`; licznik `insert_failed` w `conntrack -S` rośnie).'
        },
        {
          term: 'Bezstanowe obejście (`notrack`) oraz zbiory/mapy O(1) w `nftables`',
          detail: 'Szybki ruch bez potrzeby NAT (BGP TCP/179, DNS UDP/53 na dedykowanych serwerach nazw lub porty underlay VXLAN UDP/4789/8472!) nie wymaga śledzenia stanu! Dodanie `notrack` w `raw`/`prerouting` (`-300`) całkowicie pomija alokację wpisów conntrack. Jednocześnie zbiory haszujące `set` i mapy werdyktów `vmap` w `nftables` przeszukują 10 000 prefiksów CIDR lub usług Kubernetes w czasie O(1) zamiast przechodzenia 10 000 sekwencyjnych reguł.'
        }
      ],
      architectureDetails: [
        'Wymiarowanie pamięci i integracja z Kubernetes `kube-proxy`: każdy wpis `nf_conntrack` zużywa około `~320 bytes` pamięci slab jądra, a wskaźnik koszyka `8 bytes`. Na 64-rdzeniowym węźle Kubernetes ustawienie `nf_conntrack_max = 1048576` i `nf_conntrack_buckets = 262144` zajmuje ~340 MB RAM, skutecznie zapobiegając wyczerpaniu przy skokach DNS/HTTP. Pamiętaj, że `kube-proxy` próbuje sam podnosić `conntrack` (`min * cores`), o ile nie blokują go uprawnienia read-only sysctl w nieuprzywilejowanych kontenerach.',
        'Krytyczne ostrzeżenie o interakcji `notrack` + NAT: oznaczenie ruchu jako `notrack` pomija utworzenie stanu `nf_conntrack` — co natychmiast psuje każdą stanową regułę `ct state established,related` ORAZ psuje `SNAT`/`DNAT`/`MASQUERADE` (ponieważ Netfilter NAT działa wyłącznie na śledzonych krotkach połączeń!). Stosuj `notrack` tylko dla nie-NATowanego ruchu tranzytowego/underlay (np. zewnętrzny VXLAN UDP/4789 lub sąsiedzi BGP) z jawnymi bezstanowymi zezwoleniami w `filter`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zapis nowej wartości `nf_conntrack_buckets` do `/sys/module/nf_conntrack/parameters/hashsize` na obciążonym żywym węźle realokuje i przelicza tablicę pod spinlockiem — powodując wielomilisekundowe zatrzymania pakietów! Ustawiaj `hashsize` przez modprobe/sysctl podczas startu węzła lub najpierw opróżnij Pody Kubernetes. Podobnie załadowanie polityki `nftables` `policy drop;` bez zezwoleń dla established/SSH/kubelet natychmiast odcina zarządzanie węzłem.',
        'Deterministyczny rollback: wykonaj migawki `nft list ruleset > /root/nft-pre.conf` i `sysctl -a | grep nf_conntrack > /root/ct-pre.sysctl` przed zmianami. Zdalne testy `nft -f` osłaniaj automatycznym wycofaniem czasowym (`systemd-run --on-active=60 nft -f /root/nft-pre.conf`), aby zablokowany dostęp SSH cofnął się sam po 60 sekundach.'
      ],
      cliTitles: [
        'Bezpieczne skalowanie tablicy haszującej nf_conntrack i strojenie limitów bezczynności (4:1)',
        'Zbiór O(1) dla list blokad/usług w nftables i bezstanowa polityka notrack dla warstwy underlay VXLAN'
      ],
      expected: 'Simulated evidence (offline lab model): `cat /proc/sys/net/netfilter/nf_conntrack_count` utrzymuje się daleko poniżej `1048576` (`~3.4%`), `conntrack -S` raportuje `drop=0` i `insert_failed=0`, `nft list ruleset` pokazuje zliczanie pakietów VXLAN `udp dport 4789` bez tworzenia wpisów w `conntrack -L`, a `ip saddr @corp_cidrs` działa w czasie O(1).',
      comparisonTable: {
        title: 'Parametry strojenia Netfilter / nf_conntrack i objawy awarii',
        headers: ['Parametr / mechanizm', 'Wartość domyślna', 'Zalecane dla K8s / NAT', 'Skutek braku strojenia'],
        rows: [
          ['`nf_conntrack_max`', '`65,536`–`262,144`', '`1,048,576` (zależnie od RAM)', 'Ciche odrzucenia nowych połączeń (`table full`) przy skokach ruchu'],
          ['`nf_conntrack_buckets`', '`max / 4` lub `16,384`', '`nf_conntrack_max / 4` (`262,144`)', 'Długie łańcuchy w koszykach -> skok obciążenia CPU `ksoftirqd`'],
          ['`tcp_timeout_established`', '`432,000s` (5 dni)', '`3600s`–`14400s`', 'Porzucone sesje blokują tablicę dniami po awariach klientów'],
          ['`notrack` w punkcie `raw`', 'Wyłączone', 'Nie-NATowany ruch VXLAN/BGP/DNS wysokiego PPS', 'Zbędne blokady conntrack na milionach pakietów nakładki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Węzeł Kubernetes okresowo odrzuca nowe wychodzące połączenia Podów i zapytania CoreDNS, podczas gdy liczniki NIC wykazują zero błędów łącza, a CPU wynosi < 20%',
          causes: [
            '`nf_conntrack_count` osiągnął `nf_conntrack_max` przez zalew krótkotrwałych sesji efemerycznych lub zaległe 5-dniowe przepływy TCP (`dmesg` zgłasza `nf_conntrack: table full, dropping packet`).'
          ],
          resolution: [
            'Sprawdź `conntrack -S` (szukaj rosnących `drop` / `insert_failed`) oraz porównaj `/proc/sys/net/netfilter/nf_conntrack_count` z `_max`.',
            'Zwiększ jednocześnie `hashsize` i `nf_conntrack_max` w relacji 1:4, skróć `tcp_timeout_established` do `3600` lub przenieś ruch Service/VXLAN do Cilium eBPF / `notrack`.'
          ]
        },
        {
          symptom: 'Dodanie `udp dport 4789 notrack` zaoszczędziło 35% CPU na bramie, ale ruch klientów za NAT przestał wracać natychmiast po tym, jak ktoś dopisał na hoście także `tcp dport 443 notrack`',
          causes: [
            'Netfilter `SNAT`/`DNAT`/`MASQUERADE` wymaga wpisów `nf_conntrack` do odwrotnej translacji odpowiedzi; `notrack` omija conntrack, psując NAT i dopasowanie `ct state established`.'
          ],
          resolution: [
            'Usuń `notrack` z każdego ruchu wymagającego NAT lub inspekcji stanowej `ct state`; stosuj `notrack` wyłącznie dla nie-NATowanego ruchu tunelowego/underlay z jawnymi bezstanowymi regułami `filter`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podniesienie `nf_conntrack_max` z `65,536` do `1,048,576` bez aktualizacji `nf_conntrack_buckets` pogarsza opóźnienia nawet po ustąpieniu odrzuceń table-full?',
          a: '`nf_conntrack` przechowuje aktywne wpisy w stałej tablicy koszyków haszujących (`nf_conntrack_buckets`), łącząc kolizje w listy wewnątrz każdego koszyka. Gdy `buckets` pozostaje na `16,384`, a `max` rośnie do `1,048,576`, średnia długość listy w koszyku wzrasta z `4` do `64` elementów — zmuszając przerwania programowe jądra do przeszukiwania długich list pod spinlockiem przy każdym pakiecie. Zachowanie `max <= 4 * buckets` gwarantuje czas O(1).',
          difficulty: 'Principal'
        },
        {
          q: 'Które dwie funkcje zapory i przekazywania natychmiast przestają działać dla dopasowanych pakietów po włączeniu `nftables` `notrack` w punkcie `raw` prerouting (`priority -300`)?',
          a: 'Po pierwsze przestaje działać inspekcja stanowa (`ct state established,related`), ponieważ `notrack` pomija alokację rekordu śledzenia — pakiety wchodzą do `filter` ze stanem `untracked`. Po drugie psuje się CAŁY Netfilter NAT (`SNAT`, `DNAT`, `MASQUERADE`), gdyż powiązania NAT zapisywane są wewnątrz rekordów `nf_conntrack`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie polecenia telemetrii jądra dowodzą w 15 sekund, że straty pakietów wynikają z wyczerpania tablicy `nf_conntrack`, a nie z odrzuceń fizycznej karty NIC?',
          a: 'Porównaj `cat /proc/sys/net/netfilter/nf_conntrack_count` z `nf_conntrack_max`, sprawdź `conntrack -S` pod kątem niezerowych liczników `insert_failed` i `drop` na CPU oraz zweryfikuj `dmesg -T | grep "table full"`, podczas gdy `ip -s link` / `ethtool -S` wykażą zerowe błędy sprzętowe RX/TX.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt wymiarowania conntrack w Netfilter, test `notrack` vs stanowy NAT i benchmark zbiorów',
        objectives: [
          'Zweryfikować liczniki `conntrack -S` i zachowanie `nf_conntrack_count` pod symulowanym ruchem gniazd.',
          'Zaobserwować, jak `nftables` `notrack` omija wstawianie wpisów UDP/4789 do `conntrack -L`.'
        ],
        steps: [
          'Na jednorazowej maszynie VM Linux sprawdź `cat /sys/module/nf_conntrack/parameters/hashsize` oraz `sysctl net.netfilter.nf_conntrack_max`.',
          'Wdróż tabelę `edge_fw` `nftables` z regułą `udp dport 4789 notrack`, wyślij datagramy testowe UDP/4789 między dwoma `netns` (`nc -u`) i potwierdź, że `conntrack -L` ma zero wpisów UDP/4789 przy rosnących licznikach `nft list table inet edge_fw`.',
          'Wycofaj konfigurację czysto przez `nft delete table inet edge_fw`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 6: cn-linux-nat-rpfilter-modes
  // =========================================================================
  regTopic(
    'cn-linux-nat-rpfilter-modes',
    {
      title: 'Ядерна механіка Linux SNAT, MASQUERADE і DNAT проти асиметричних скидань rp_filter (0/1/2)',
      designBrief: 'Розрізняйте витрати блокування статичного SNAT і динамічного MASQUERADE, простежте порядок PREROUTING DNAT -> POSTROUTING SNAT та усуньте тихі скидання марсіанських пакетів при строгому rp_filter=1 на мультидомних/оверлей-вузлах.',
      overview: 'На вузлах Kubernetes, тунелях Cilium/Calico і граничних маршрутизаторах Linux дві оманливо прості опції спричиняють незліченні інциденти «пакети приходять у `tcpdump`, але безслідно зникають усередині ядра»: **Netfilter NAT (`SNAT` проти `MASQUERADE` і `DNAT`)** та **Reverse Path Filtering (`rp_filter`)**. Розуміння, чому `MASQUERADE` створює витрати на динамічний пошук IP інтерфейсу та масово скидає записи conntrack при флапі лінку порівняно зі статичним `SNAT`, і чому `rp_filter=1` (строгий uRPF) мовчки відкидає коректні асиметричні чи тунельні кадри, доки його не послабити до `2` (loose) або `0`, заощаджує години сліпого пошуку дампів.',
      keyConcepts: [
        {
          term: 'Швидкодія `SNAT` проти `MASQUERADE` і поведінка при флапі лінку',
          detail: 'Обидва механізми переписують IP/порт джерела в `POSTROUTING`. Статичний `SNAT` (`snat to 198.51.100.10`) бере заздалегідь задану адресу і виконується миттєво для нового потоку. `MASQUERADE` шукає основний IP інтерфейсу виходу на кожному новому потоці — і що критичніше, реєструє обробник подій netdevice, який **очищує ВСІ замасковані записи conntrack** навіть при миттєвому флапі (`DOWN`/`UP`) інтерфейсу, обриваючи встановлені TCP-сесії!'
        },
        {
          term: 'Порядок виконання `DNAT` (`PREROUTING` -> Пошук маршруту -> `FORWARD`)',
          detail: 'Вхідний `DNAT` спрацьовує у `PREROUTING` (`priority -100`) **ДО** того, як ядро виконує пошук маршруту! Лише **перший пакет** (`ct state new`) з’єднання проходить ланцюжки `nat`; усі наступні пакети в обох напрямках (`c2s` і `s2c`) автоматично обробляються кешованим кортежем NAT у `nf_conntrack` без повторної оцінки правил — тому жива правка правил NAT не зачіпає вже активні сесії.'
        },
        {
          term: 'Режими `rp_filter` `0`, `1` (Strict) і `2` (Loose) + пастка `max(all, iface)`',
          detail: '`rp_filter=0` вимикає перевірку джерела. `rp_filter=1` (RFC 3704 Strict uRPF, типовий у багатьох дистрибутивах!) вимагає, щоб зворотний маршрут до `src IP` виходив через **ТОЧНО той самий інтерфейс**, куди прийшов пакет. `rp_filter=2` (Loose uRPF) перевіряє лише досяжність `src IP` через БУДЬ-ЯКИЙ маршрут у FIB. Критичний нюанс Linux: ядро обчислює `max(conf.all.rp_filter, conf.<iface>.rp_filter)` — тож `conf.all.rp_filter=1` перекриває `conf.eth1.rp_filter=0`!'
        },
        {
          term: '`log_martians=1` і телеметрія `nstat` `IPReversePathFilter`',
          detail: 'Коли `rp_filter` відкидає пакет, `tcpdump -i eth1` УСЕ ОДНО бачить вхідний пакет (оскільки сирі сокети `AF_PACKET` знімають кадр *до* перевірки маршруту/uRPF в IP-стеку!), вводячи інженерів в оману щодо провини брандмауера чи застосунку. Увімкнення `net.ipv4.conf.all.log_martians=1` пише відкидання у `dmesg` (`IPv4: martian source ...`), а лічильники `nstat -az IpExtInNoRoutes` / `RPF` показують точний обсяг втрат.'
        }
      ],
      architectureDetails: [
        'Чому CNI Kubernetes і мультидомні вузли потребують `rp_filter=2` або `0`: у кластерах BGP/ECMP, тунелях Calico IPIP (`tunl0`) чи схемах Cilium DSR/host-routing пакет від клієнта `10.50.1.20` може зайти на вузол через `eth0`, тоді як найкращий зворотний маршрут до `10.50.1.20` іде через `eth1`, `cilium_host` чи `tunl0`. При `rp_filter=1` (Strict) ядро Linux мовчки знищує такі валідні пакети одразу після `PREROUTING`! Встановлення `conf.all.rp_filter=0` і `conf.<iface>.rp_filter=2` (Loose) зберігає базовий захист від немаршрутизованих bogon-адрес, дозволяючи асиметричні шляхи.',
        'Двох-NIC `SNAT` + `DNAT` hairpin і рандомізація портів (`random-fully`): коли багато Pod за одним IP вузла одночасно з’єднуються з тим самим зовнішнім API `443`, типове збереження портів SNAT (`1024–65535`) призводить до колізій при високій конкурентності або гонок при виборі однакового ефемерного порту двома Pod. Увімкнення `random-fully` (`nft` `snat to ... random,persistent` або `fully-random`) усуває гонки вставки портів UDP/TCP у `conntrack`.',
        'Передумови та попередження про операційний ризик: ніколи не лишайте `rp_filter=0` на недовіреному зовнішньому WAN-інтерфейсі без верхньої фільтрації антиспуфінгу (`BCP 38`) — тримайте `rp_filter=1` суворо на одноканальних зовнішніх межах, де симетрія гарантована, а `rp_filter=2` (`max(all=0, iface=2)`) застосовуйте точково на внутрішніх/тунельних/ECMP-інтерфейсах. Пам’ятайте: `conf.all.rp_filter=1` із `conf.<iface>.rp_filter=0` дає `max(1, 0) = 1` (Strict!), повністю нейтралізуючи `iface=0`!',
        'Детермінований відкат: збережіть `sysctl -a | grep -E "rp_filter|log_martians"` і `nft list ruleset` перед редагуванням. Миттєво відкотити `rp_filter` можна через `sysctl -w net.ipv4.conf.all.rp_filter=1 net.ipv4.conf.default.rp_filter=1` (або збережені значення) і прибрати тимчасові таблиці NAT командою `nft delete table ip lab_nat`.'
      ],
      cliTitles: [
        'Безпечний Loose rp_filter (з урахуванням max(all,iface)) + логування Martian і статичний SNAT/DNAT',
        'Доведення асиметричних скидань rp_filter (коли tcpdump бачить пакет, а ядро його відкидає)'
      ],
      expected: 'Simulated evidence (offline lab model): до виправлення `tcpdump -ni eth1` перехоплює вхідні SYN від `10.50.1.20`, проте `conntrack -L` лишається порожнім, а `dmesg` друкує `IPv4: martian source 198.51.100.10 from 10.50.1.20, on dev eth1` (бо `main` маршрутизує `10.50.1.20` через `eth0`, порушуючи `rp_filter=1`). Після `conf.all.rp_filter=0` + `conf.eth1.rp_filter=2` скидання зникають, а `conntrack -L` створює сесії `ASSURED`.',
      comparisonTable: {
        title: 'Ефективне обчислення `rp_filter` у Linux (`max(all, iface)`)',
        headers: ['`conf.all.rp_filter`', '`conf.eth1.rp_filter`', 'Ефективна поведінка на `eth1`', 'Наслідок для асиметрії / оверлею'],
        rows: [
          ['`1` (Strict)', '`0` (Вимкнено)', '`max(1, 0) = 1` (**Strict!**)', 'УСЕ ОДНО відкидає асиметричні пакети! Класична пастка sysctl'],
          ['`0` (Вимкнено)', '`2` (Loose)', '`max(0, 2) = 2` (**Loose**)', 'Дозволяє асиметричний ECMP/тунель; блокує немаршрутизовані bogon'],
          ['`0` (Вимкнено)', '`0` (Вимкнено)', '`max(0, 0) = 0` (**Off**)', 'Потрібно для інтерфейсів із DSR або PBR між VRF'],
          ['`2` (Loose)', '`1` (Strict)', '`max(2, 1) = 2` (**Loose**)', 'Перемагає Loose (`2 > 1`); строгість на `eth1` перекрита!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер задає `sysctl -w net.ipv4.conf.tunl0.rp_filter=0` для виправлення асиметричної маршрутизації Calico IPIP, проте `tcpdump` досі бачить тунельні пакети, які не доходять до Pod',
          causes: [
            '`net.ipv4.conf.all.rp_filter` лишився `1`! Оскільки Linux бере `max(conf.all.rp_filter, conf.<iface>.rp_filter)`, `tunl0.rp_filter=0` обчислюється як `max(1, 0) = 1` (строгий режим!).'
          ],
          resolution: [
            'Спершу встановіть `net.ipv4.conf.all.rp_filter=0` (або `2`), далі задайте `rp_filter=2` чи `0` на окремих інтерфейсах (`tunl0`, `eth0`, `eth1`) і перевірте з `log_martians=1`, що записи `martian source` зникли.'
          ]
        },
        {
          symptom: 'Оновлено цільовий IP правила `DNAT` у `nftables`/`iptables`, проте існуючі довгоживучі клієнтські з’єднання далі б’ють у СТАРИЙ бекенд IP',
          causes: [
            'Netfilter перевіряє ланцюжки `nat` (`PREROUTING`/`POSTROUTING`) ЛИШЕ на 1-му пакеті (`ct state new`); активні з’єднання продовжують використовувати старий кортеж NAT із `nf_conntrack`.'
          ],
          resolution: [
            'Або плавно дренуйте з’єднання на рівні застосунку/балансувальника, або вибірково видаліть ЛИШЕ застарілий запис (`conntrack -D -d <VIP> --dport <PORT>`), щоб нові SYN зчитали оновлений DNAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `tcpdump -i eth1` чисто показує вхідні пакети на мультидомному вузлі Linux навіть тоді, коли `rp_filter=1` відкидає 100% з них?',
          a: '`tcpdump` використовує сирі сокети `AF_PACKET`, що перехоплюють пакети на кільці прийому драйвера NIC **до** того, як IP-рівень Linux виконує пошук маршруту або перевірку зворотного шляху (`ip_route_input_noref()`). Тож `tcpdump` доводить лише фізичне прибуття кадру на NIC, тоді як `log_martians=1` у `dmesg` чи `nstat` виявляють подальше знищення у L3-обробці ядра.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому на високонавантажених вузлах Kubernetes і BGP-маршрутизаторах статичному `SNAT` (`fully-random`) віддають перевагу перед `MASQUERADE`, коли вихідний IP NIC статичний?',
          a: 'З двох причин: по-перше, `MASQUERADE` запитує таблицю адрес інтерфейсу на кожному новому потоці замість заздалегідь прив’язаного статичного IP; по-друге, `MASQUERADE` вішає netdevice-сповіщувач, що стирає ВСІ активні NAT-сесії conntrack на цьому NIC при найменшому флапі лінку чи поновленні DHCP — перетворюючи секундний збій на повний розрив сесій. `fully-random` також усуває колізії ефемерних портів при високій конкурентності Pod.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть пастку `max(conf.all.rp_filter, conf.<iface>.rp_filter)` під час посилення безпеки маршрутизаторів Linux.',
          a: 'Численні шаблони sysctl задають `conf.all.rp_filter=1` глобально і намагаються зробити виняток для тунельного/ECMP-інтерфейсу через `conf.eth1.rp_filter=0`. Оскільки Linux обчислює числовий максимум `max()` між `all` (`1`) і `eth1` (`0`), `eth1` лишається в строгому режимі (`1`)! І навпаки, `2` (Loose) більше за `1` (Strict), тому єдино передбачувана схема — `all=0` + індивідуально `1` чи `2` на інтерфейсах.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відтворення асиметричного скидання rp_filter із порівнянням tcpdump і log_martians',
        objectives: [
          'Викликати точне асиметричне скидання `rp_filter=1` між двома просторами імен і звірити видимість у `tcpdump` проти логів martian у `dmesg`.',
          'Усунути асиметрію через `conf.all.rp_filter=0` + `rp_filter=2`.'
        ],
        steps: [
          'Створіть маршрутизаторний `ns-rtr` із двома інтерфейсами (`veth0`, `veth1`); вкажіть зворотний маршрут до клієнта `192.0.2.50` виключно через `veth0`, подаючи пакети від `192.0.2.50` у `veth1`.',
          'Увімкніть `log_martians=1` і `rp_filter=1`, зафіксуйте, що `tcpdump -ni veth1` отримує ICMP-запити при нульових відповідях, і знайдіть `martian source` у `dmesg`.',
          'Застосуйте `conf.all.rp_filter=0` + `conf.veth1.rp_filter=2`, підтвердьте миттєве повернення ping-відповідей і видаліть тестові простори імен.'
        ]
      }
    },
    {
      title: 'Mechanika SNAT, MASQUERADE i DNAT w jądrze Linux vs asymetryczne odrzucenia rp_filter (0/1/2)',
      designBrief: 'Rozróżnij narzut blokad statycznego SNAT i dynamicznego MASQUERADE, prześledź kolejność PREROUTING DNAT -> POSTROUTING SNAT oraz rozwiąż ciche odrzucenia pakietów martian przez ścisły tryb rp_filter=1 na węzłach wielołączowych/nakładkowych.',
      overview: 'Na węzłach Kubernetes, w tunelach Cilium/Calico i na brzegowych routerach Linux dwa pozornie proste ustawienia powodują niezliczone incydenty „pakiety widać w `tcpdump`, ale znikają w jądrze”: **Netfilter NAT (`SNAT` vs `MASQUERADE` vs `DNAT`)** oraz **Reverse Path Filtering (`rp_filter`)**. Zrozumienie, dlaczego `MASQUERADE` wymusza dynamiczne wyszukiwanie IP interfejsu i masowe czyszczenie wpisów conntrack przy wahnięciu łącza w porównaniu do statycznego `SNAT`, oraz dlaczego `rp_filter=1` (strict uRPF) po cichu odrzuca prawidłowy ruch asymetryczny i tunelowy przed osłabieniem do `2` (loose) lub `0`, oszczędza godziny ślepego analizowania zrzutów ruchu.',
      keyConcepts: [
        {
          term: 'Wydajność `SNAT` vs `MASQUERADE` i zachowanie przy flappie łącza',
          detail: 'Oba mechanizmy przepisują adres/port źródłowy w `POSTROUTING`. Statyczny `SNAT` (`snat to 198.51.100.10`) pobiera z góry zadany adres i działa błyskawicznie dla nowego przepływu. `MASQUERADE` odpytuje podstawowe IP interfejsu wyjściowego przy każdym nowym połączeniu — i co groźniejsze, podpina powiadomienie netdevice, które **czyści WSZYSTKIE maskowane wpisy conntrack**, gdy interfejs na chwilę spadnie (`DOWN`/`UP`), zrywając aktywne sesje TCP!'
        },
        {
          term: 'Kolejność wykonania `DNAT` (`PREROUTING` -> Lookup trasy -> `FORWARD`)',
          detail: 'Przychodzący `DNAT` wykonuje się w `PREROUTING` (`priority -100`) **PRZED** wyszukaniem trasy w jądrze! Wyłącznie **pierwszy pakiet** (`ct state new`) przechodzi łańcuchy `nat`; wszystkie kolejne pakiety w obu kierunkach (`c2s` i `s2c`) automatycznie korzystają z zapisanej krotki NAT w `nf_conntrack` bez ponownej oceny reguł — dlatego zmiana reguł NAT na żywo nie wpływa na trwające sesje.'
        },
        {
          term: 'Tryby `rp_filter` `0`, `1` (Strict) i `2` (Loose) + pułapka `max(all, iface)`',
          detail: '`rp_filter=0` wyłącza walidację źródła. `rp_filter=1` (RFC 3704 Strict uRPF, domyślny w wielu dystrybucjach!) sprawdza, czy trasa powrotna do `src IP` wychodzi dokładnie **TYM SAMYM interfejsem**, którym pakiet przyszedł. `rp_filter=2` (Loose uRPF) weryfikuje jedynie, czy `src IP` jest osiągalne przez DOWOLNĄ trasę w FIB. Krytyczna pułapka Linux: jądro wylicza `max(conf.all.rp_filter, conf.<iface>.rp_filter)` — więc `conf.all.rp_filter=1` nadpisuje `conf.eth1.rp_filter=0`!'
        },
        {
          term: '`log_martians=1` i telemetria `nstat` `IPReversePathFilter`',
          detail: 'Gdy `rp_filter` odrzuca pakiet, `tcpdump -i eth1` NADAL rejestruje przychodzący pakiet (ponieważ gniazda surowe `AF_PACKET` przechwytują ramki *przed* sprawdzaniem tras/uRPF w stosie IP!), myląc inżynierów kierujących podejrzenia na aplikację lub zaporę. Włączenie `net.ipv4.conf.all.log_martians=1` zapisuje zrzuty w `dmesg` (`IPv4: martian source ...`), a liczniki `nstat -az IpExtInNoRoutes` / `RPF` ujawniają skalę strat.'
        }
      ],
      architectureDetails: [
        'Dlaczego CNI Kubernetes i wielołączowe węzły wymagają `rp_filter=2` lub `0`: w klastrach BGP/ECMP, tunelach Calico IPIP (`tunl0`) czy topologiach Cilium DSR/host-routing pakiet od klienta `10.50.1.20` może wejść na węzeł przez `eth0`, podczas gdy najlepsza trasa powrotna do `10.50.1.20` biegnie przez `eth1`, `cilium_host` albo `tunl0`. Przy `rp_filter=1` (Strict) jądro Linux po cichu niszczy te poprawne pakiety zaraz po `PREROUTING`! Ustawienie `conf.all.rp_filter=0` i `conf.<iface>.rp_filter=2` (Loose) chroni przed nieroutowalnymi bogonami, dopuszczając ruch asymetryczny.',
        'Dwukartowy `SNAT` + `DNAT` hairpin i losowanie portów (`random-fully`): gdy wiele Podów za jednym IP węzła równolegle otwiera sesje do tego samego API `443`, domyślne zachowanie portów źródłowych SNAT (`1024–65535`) powoduje kolizje przy dużej współbieżności lub wyścigi, gdy dwa Pody wybiorą ten sam port efemeryczny. Włączenie `random-fully` (`nft` `snat to ... random,persistent` lub `fully-random`) usuwa wyścigi wstawiania portów UDP/TCP w `conntrack`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zostawiaj `rp_filter=0` na niezaufanym interfejsie WAN bez nadrzędnych filtrów antyspoofingowych (`BCP 38`) — utrzymuj `rp_filter=1` na pojedynczych łączach zewnętrznych z gwarantowaną symetrią, a `rp_filter=2` (`max(all=0, iface=2)`) kieruj precyzyjnie na interfejsy wewnętrzne/tunelowe/ECMP. Pamiętaj: `conf.all.rp_filter=1` z `conf.<iface>.rp_filter=0` daje `max(1, 0) = 1` (Strict!), całkowicie unieważniając `iface=0`!',
        'Deterministyczny rollback: zapisz `sysctl -a | grep -E "rp_filter|log_martians"` oraz `nft list ruleset` przed edycją. Błyskawicznie cofniesz `rp_filter` przez `sysctl -w net.ipv4.conf.all.rp_filter=1 net.ipv4.conf.default.rp_filter=1` (lub zapisane wartości) oraz usuniesz testowe tabele NAT poleceniem `nft delete table ip lab_nat`.'
      ],
      cliTitles: [
        'Bezpieczny tryb Loose rp_filter (świadomy max(all,iface)), logowanie Martian i statyczny SNAT/DNAT',
        'Dowodzenie asymetrycznych odrzuceń rp_filter (tcpdump widzi pakiet, lecz jądro go porzuca)'
      ],
      expected: 'Simulated evidence (offline lab model): przed poprawką `tcpdump -ni eth1` przechwytuje przychodzące SYN od `10.50.1.20`, podczas gdy `conntrack -L` pozostaje pusty, a `dmesg` wypisuje `IPv4: martian source 198.51.100.10 from 10.50.1.20, on dev eth1` (bo `main` trasuje `10.50.1.20` przez `eth0`, łamiąc `rp_filter=1`). Po ustawieniu `conf.all.rp_filter=0` + `conf.eth1.rp_filter=2` odrzucenia znikają, a `conntrack -L` tworzy sesje `ASSURED`.',
      comparisonTable: {
        title: 'Efektywne wyliczanie `rp_filter` w Linux (`max(all, iface)`)',
        headers: ['`conf.all.rp_filter`', '`conf.eth1.rp_filter`', 'Efektywne zachowanie na `eth1`', 'Skutek dla asymetrii / nakładki'],
        rows: [
          ['`1` (Strict)', '`0` (Wyłączone)', '`max(1, 0) = 1` (**Strict!**)', 'NADAL odrzuca pakiety asymetryczne! Klasyczna pułapka sysctl'],
          ['`0` (Wyłączone)', '`2` (Loose)', '`max(0, 2) = 2` (**Loose**)', 'Dopuszcza asymetryczny ECMP/tunel; blokuje nieroutowalne bogony'],
          ['`0` (Wyłączone)', '`0` (Wyłączone)', '`max(0, 0) = 0` (**Off**)', 'Wymagane dla interfejsów z DSR lub PBR między VRF'],
          ['`2` (Loose)', '`1` (Strict)', '`max(2, 1) = 2` (**Loose**)', 'Wygrywa tryb Loose (`2 > 1`); ścisłość na `eth1` jest nadpisana!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier ustawia `sysctl -w net.ipv4.conf.tunl0.rp_filter=0`, aby naprawić asymetryczny routing Calico IPIP, ale `tcpdump` nadal pokazuje przychodzące pakiety tunelu niedocierające do Podów',
          causes: [
            '`net.ipv4.conf.all.rp_filter` pozostał równy `1`! Ponieważ Linux wylicza `max(conf.all.rp_filter, conf.<iface>.rp_filter)`, `tunl0.rp_filter=0` daje `max(1, 0) = 1` (nadal tryb ścisły!).'
          ],
          resolution: [
            'Ustaw najpierw `net.ipv4.conf.all.rp_filter=0` (lub `2`), a potem skonfiguruj `rp_filter=2` lub `0` per interfejs (`tunl0`, `eth0`, `eth1`) i zweryfikuj z `log_martians=1`, że logi `martian source` spadły do zera.'
          ]
        },
        {
          symptom: 'Zaktualizowano docelowe IP reguły `DNAT` w `nftables`/`iptables`, lecz trwające długowieczne sesje klientów nadal trafiają do STAREGO adresu IP backendu',
          causes: [
            'Netfilter ocenia łańcuchy `nat` (`PREROUTING`/`POSTROUTING`) WYŁĄCZNIE dla pierwszego pakietu (`ct state new`); istniejące sesje korzystają nadal ze starej krotki NAT zapisanej w `nf_conntrack`.'
          ],
          resolution: [
            'Albo przeprowadź łagodne drenowanie sesji na poziomie aplikacji/LB, albo usuń selektywnie TYLKO przestarzały wpis (`conntrack -D -d <VIP> --dport <PORT>`), aby nowe SYN trafiły w zaktualizowany DNAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `tcpdump -i eth1` czysto pokazuje przychodzące pakiety na wielołączowym węźle Linux, nawet jeśli `rp_filter=1` odrzuca 100% z nich?',
          a: '`tcpdump` używa surowych gniazd `AF_PACKET`, które przechwytują pakiety w pierścieniu odbiorczym sterownika karty NIC **zanim** warstwa IP jądra wykona lookup routingu lub walidację ścieżki powrotnej (`ip_route_input_noref()`). Zatem `tcpdump` potwierdza jedynie dotarcie ramki do karty NIC, podczas gdy `log_martians=1` w `dmesg` lub `nstat` ujawniają jej odrzucenie podczas przetwarzania L3 w jądrze.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego na wysokoskalowych węzłach Kubernetes i routerach BGP preferuje się statyczny `SNAT` (`fully-random`) nad `MASQUERADE`, gdy wyjściowy adres IP karty NIC jest stały?',
          a: 'Z dwóch powodów: po pierwsze, `MASQUERADE` odpytuje tablicę adresów interfejsu przy każdym nowym połączeniu zamiast użyć statycznie powiązanego adresu; po drugie, `MASQUERADE` rejestruje powiadomienie netdevice czyszczące WSZYSTKIE aktywne sesje NAT conntrack na tej karcie NIC przy krótkim wahnięciu łącza lub odnowieniu DHCP — zamieniając ułamkosekundowy spadek w totalny reset sesji. `fully-random` eliminuje też kolizje portów efemerycznych przy dużej współbieżności Podów.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij pułapkę `max(conf.all.rp_filter, conf.<iface>.rp_filter)` przy utwardzaniu routerów Linux.',
          a: 'Wiele konfiguracji sysctl ustawia globalnie `conf.all.rp_filter=1` i próbuje wyłączyć sprawdzanie na jednym interfejsie nakładkowym/ECMP przez `conf.eth1.rp_filter=0`. Ponieważ Linux bierze numeryczne `max()` z `all` (`1`) oraz `eth1` (`0`), `eth1` pozostaje w trybie ścisłym (`1`)! Odwrotnie, `2` (Loose) jest większe niż `1` (Strict), więc jedynym przewidywalnym wzorcem jest `all=0` + `1` lub `2` per interfejs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: odtworzenie asymetrycznego odrzucenia rp_filter z porównaniem tcpdump i log_martians',
        objectives: [
          'Wywołać dokładne asymetryczne odrzucenie `rp_filter=1` między dwiema przestrzeniami nazw i zweryfikować widoczność `tcpdump` vs logi `dmesg` martian.',
          'Rozwiązać asymetrię za pomocą `conf.all.rp_filter=0` + `rp_filter=2`.'
        ],
        steps: [
          'Utwórz przestrzeń routera `ns-rtr` z dwoma interfejsami (`veth0`, `veth1`); ustaw trasę powrotną do klienta `192.0.2.50` wyłącznie przez `veth0`, wstrzykując pakiety od `192.0.2.50` na `veth1`.',
          'Włącz `log_martians=1` i `rp_filter=1`, zaobserwuj `tcpdump -ni veth1` odbierający żądania ICMP przy zerowych odpowiedziach i potwierdź wpis `martian source` w `dmesg`.',
          'Zastosuj `conf.all.rp_filter=0` + `conf.veth1.rp_filter=2`, zweryfikuj natychmiastowe działanie pingu i usuń jednorazowe przestrzenie nazw.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 7: cn-linux-mtu-pmtud-mss
  // =========================================================================
  regTopic(
    'cn-linux-mtu-pmtud-mss',
    {
      title: 'Linux Path MTU Discovery, чорні діри ICMP Type 3 Code 4, GSO/GRO та MSS Clamping у nftables',
      designBrief: 'Усувайте тихі зависання TCP крізь вузькі місця VXLAN/IPsec/PPPoE через заблокований ICMP Fragmentation Needed (Type 3 Code 4), розрізняйте суперпакети GSO/GRO від реального MTU каналу та впроваджуйте динамічний nft tcp option maxseg size set rt mtu.',
      overview: 'Чорні діри Path MTU залишаються одним із найпідступніших збоїв в оверлеях контейнерів і корпоративних WAN-межах: TCP-рукостискання (`SYN`/`SYN-ACK`), консоль SSH, DNS і короткі HTTP health-checks проходять бездоганно — тоді як TLS-сертифікати, великі відповіді gRPC чи завантаження файлів зависають наглухо. Володіння механікою PMTUD у Linux (`ip_no_pmtu_disc`), розуміння, чому **GSO/TSO/GRO** на NIC змушують `tcpdump` показувати неможливі 64 KB кадри на 1500B лінку, та грамотне застосування **динамічного `nftables` MSS clamping (`size set rt mtu`)** назавжди вирішують проблеми MTU без шкоди для локальних jumbo frames.',
      keyConcepts: [
        {
          term: 'Механіка PMTUD і чорні діри ICMP Type 3 Code 4 / ICMPv6 Type 2',
          detail: 'Сучасний Linux виставляє біт IPv4 `DF=1` (Don’t Fragment) майже на всіх TCP-сегментах (а IPv6 взагалі забороняє фрагментацію на проміжних маршрутизаторах!). Коли пакет 1500B упирається в `1450B` VXLAN або `1400B` IPsec-тунель, маршрутизатор відкидає його й повертає **ICMPv4 Type 3 Code 4 (`Fragmentation Needed`)** або **ICMPv6 Type 2 (`Packet Too Big`)**. Якщо корпоративний брандмауер чи ACL блокує ці ICMP-помилки — або `nf_conntrack` `RELATED` не пропускає їх — відправник не дізнається менший MTU й повторно шле 1500B кадри аж до тайм-ауту TCP.'
        },
        {
          term: 'Узгодження TCP `MSS` проти динамічного затискання `rt mtu`',
          detail: 'Під час 3-стороннього рукостискання TCP кожна сторона оголошує свій `MSS` (`MTU - 40B` для IPv4 / `MTU - 60B` для IPv6). Граничний маршрутизатор або CNI-шлюз із правилом `nft` `tcp flags syn tcp option maxseg size set rt mtu` динамічно обмежує опцію `MSS` у пакетах `SYN` і `SYN-ACK` до **ефективного MTU вихідного маршруту мінус 40/60 байтів** — запобігаючи надсиланню завеликих сегментів через тунелі, залишаючи локальний трафік 9000B jumbo недоторканим!'
        },
        {
          term: 'Розвантаження GSO / TSO / GRO та ілюзія суперпакетів у `tcpdump`',
          detail: 'При ввімкнених **TSO/GSO** (TX) і **GRO** (RX) на NIC/veth Linux ядро передає 64 KB «супер-SKB» крізь `iptables`/`nftables`/`tc`, і `tcpdump` фіксує їх як `length 2920` або `16384` навіть при MTU інтерфейсу `1500`! Апаратна сегментація NIC нарізає їх на `1500B` кадрові сегменти безпосередньо перед передачею на PHY — тож пакети >1500B у локальному `tcpdump` НЕ доводять порушення MTU, якщо `DF`-кадри реально не губляться на дроті.'
        },
        {
          term: 'Ядерний кеш маршрутних MTU (`ip route get`) і `tcp_mtu_probing`',
          detail: 'Отримавши коректний ICMP Type 3 Code 4, Linux кешує знижений PMTU на призначення в таблиці винятків маршрутів (`ip route show cache` / `ip route get <dst>` із `mtu 1450 expires ...`). Увімкнення `net.ipv4.tcp_mtu_probing=1` (RFC 4821 Packetization Layer PMTUD) дозволяє Linux автоматично пробувати менші сегменти при зависанні ретрансмісій у чорній дірі, навіть якщо ICMP Type 3 Code 4 повністю заблоковано!'
        }
      ],
      architectureDetails: [
        'Де MSS Clamping не рятує (UDP, QUIC/HTTP3 і зовнішній IPsec/VXLAN): `tcp option maxseg` захищає ЛИШЕ TCP! Сучасні HTTP/3 (`QUIC` по UDP/443), WireGuard та інкапсуляція VXLAN/Geneve не містять опції TCP MSS. Вони покладаються виключно на: (1) коректні MTU інтерфейсів Pod/тунелю (`1450`/`1420`/`1380`), (2) дозвіл ICMP Type 3 Code 4 / ICMPv6 Type 2 крізь усі брандмауери та (3) `tcp_mtu_probing=1` + QUIC DPLPMTUD.',
        'Взаємодія з корпоративними NGFW і хмарними шлюзами: численні застарілі шаблони Palo Alto/FortiGate або хмарні NACL блокують увесь вхідний ICMP окрім Echo Reply (`Type 0`). Коли вузли Kubernetes або IPsec VPN працюють за такими ACL, явно дозволяйте **ICMP Type 3 Code 4 (IPv4)** і **ICMPv6 Type 2 (IPv6)** у кожній транзитній зоні — і перевіряйте, що ICMP Type 3 Code 4 проходить stateful-перевірку `ct state related` у зв’язці з активним кортежем TCP.',
        'Передумови та попередження про операційний ризик: ніколи не затискайте TCP MSS глобально до штучно малого фіксованого значення на зразок `1200` на високошвидкісних інтерфейсах ЦОД — це ріже ефективність TLS/потоків і марнує бюджет PPS. Завжди застосовуйте динамічний **`rt mtu`** (`size set rt mtu`), прив’язаний суворо до тунельних/WAN-ланцюжків виходу (`forward`/`postrouting`). Також тримайте `ip_no_pmtu_disc=0` (типово), щоб PMTUD залишався активним.',
        'Детермінований відкат: видаліть тимчасову таблицю MSS clamping `nftables` (`nft delete table inet mss_clamp`) або поверніть `sysctl -w net.ipv4.tcp_mtu_probing=0` (`ip route flush cache` миттєво очищає застарілі вивчені винятки PMTU, якщо MTU каналу розширено назад до 1500/9000).'
      ],
      cliTitles: [
        'Динамічний маршрут-залежний MSS Clamping (nftables) і RFC 4821 TCP зондування чорних дір',
        'Точне визначення вузького місця Path MTU, кеш PMTU ядра та прапорці GSO/GRO'
      ],
      expected: 'Simulated evidence (offline lab model): `ping -M do -s 1472 198.51.100.50` зазнає невдачі з `Frag needed and DF set (mtu = 1450)` (або тихо тайм-аутиться при блокуванні ICMP 3/4), тоді як `ping -M do -s 1422` дає 0% втрат. `ip route get 198.51.100.50` виводить `cache mtu 1450`, а `tcpdump` підтверджує зменшення опцій `SYN` із `mss 1460` до `mss 1410` крізь `1450B` тунель.',
      comparisonTable: {
        title: 'Порівняння інструментів усунення проблем PMTUD і MSS',
        headers: ['Механізм', 'Покриття протоколів', 'Потребує ICMP 3/4?', 'Оптимальний рівень впровадження'],
        rows: [
          ['Коректний MTU інтерфейсу / Pod', 'УСІ (TCP, UDP, QUIC, ICMP)', 'Ні (проактивно)', 'CNI `veth`, `tunl0`, `vxlan`, інтерфейси GRE/IPsec'],
          ['Дозвіл ICMP Type 3 Code 4 / Type 2', 'УСІ протоколи з `DF=1`', 'Так (це сам сигнал!)', 'Кожен корпоративний NGFW, ACL і security group'],
          ['`nft ... maxseg size set rt mtu`', 'Лише TCP (`SYN`/`SYN-ACK`)', 'Ні', 'Граничні WAN/VPN шлюзи та маршрутизатори PPPoE/VXLAN'],
          ['`tcp_mtu_probing=1` (RFC 4821)', 'Запасний режим відправника TCP', 'Ні (пробує після blackhole)', 'Сервери Linux та проксі входу/виходу Kubernetes']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі підключаються через корпоративний IPsec VPN до API-шлюзу Kubernetes: `curl -k https://.../healthz` віддає 200 OK, але `POST`-запити > 2 KB наглухо зависають після TLS `ClientHello`',
          causes: [
            'MTU шляху IPsec становить `1380B`, тоді як Pod/Ingress шлють `1500B` (`MSS 1460`, `DF=1`), а вищий периметровий ACL відкинув відповіді ICMP Type 3 Code 4 `Frag needed`.'
          ],
          resolution: [
            'Доведіть межу через `ping -M do -s 1472` проти `-s 1352`; дозвольте ICMP Type 3 Code 4 (і IPv6 Type 2) на брандмауері, додайте `tcp option maxseg size set rt mtu` на VPN-шлюзі та ввімкніть `tcp_mtu_probing=1`.'
          ]
        },
        {
          symptom: 'Молодший інженер знімає `tcpdump` на `eth0` воркерного вузла й б’є на сполох, ніби ядро шле нелегальні 8 760-байтові TCP-пакети в 1500B транк комутатора',
          causes: [
            'На NIC увімкнено TSO/GSO (`tcp-segmentation-offload`, `generic-segmentation-offload`), тому `tcpdump` перехоплює суперкадр до того, як апаратна частина NIC наріже його на 1500B дротові пакети.'
          ],
          resolution: [
            'Переконайтеся, що `ethtool -k eth0` показує TSO/GSO `on`, і зніміть дамп на зовнішньому дзеркалі/порті комутатора (або тимчасово в лабораторії перевірте `ethtool -K eth0 gso off tso off`), щоб підтвердити 1500B кадри на дроті.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому правило `nftables` `tcp option maxseg size set rt mtu` лагодить завислі HTTPS/API-завантаження за 1400B тунелем без шкоди для локальних 9000B jumbo frames?',
          a: 'На відміну від жорсткого фіксованого `1360` MSS для всього трафіку, `rt mtu` динамічно зчитує MTU конкретного вихідного маршруту, обраного для кожного TCP `SYN` / `SYN-ACK`. Потоки, що виходять у `1400B` VPN/тунель, затискаються до `1360` (`1400 - 40`), тоді як внутрішньостійкові потоки на `9000B` jumbo-інтерфейсі зберігають `MSS 8960`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `net.ipv4.tcp_mtu_probing=1` НЕ захищає застосунки QUIC/HTTP3 чи DNS поверх UDP, коли ICMP Type 3 Code 4 заблоковано?',
          a: '`tcp_mtu_probing` працює виключно всередині скінченного автомата перевантаження та ретрансмісій TCP у ядрі Linux — зменшуючи TCP-сегменти при спрацьовуванні тайм-аутів чорної діри. UDP-сокети (`QUIC`, WireGuard, великий DNS поверх UDP) не мають ядерного автомата ретрансмісій, тому покладаються на прикладний DPLPMTUD або явний дозвіл ICMP Type 3 Code 4 / ICMPv6 Type 2.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли виконується `ping -M do -s 1422` для перевірки MTU 1450 байтів на VXLAN-інтерфейсі Pod, чому аргумент `-s` становить `1422`, а не `1450`?',
          a: '`ping -s` задає лише розмір поля даних ICMP. Додавання `20-байтного` заголовка IPv4 та `8-байтного` заголовка ICMP echo (`28 байтів` разом) дає `1422 + 28 = 1450` байтів на L3-інтерфейсі (для IPv6 додається `40B IPv6 + 8B ICMPv6 = 48B`, тож `-s 1402` тестує `1450B` IPv6 wire MTU).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: ін’єкція тихої чорної діри PMTUD та її усунення через динамічний `rt mtu` MSS Clamping',
        objectives: [
          'Відтворити класичну чорну діру PMTUD «ping працює, великі TCP-передачі зависають» крізь вузьке місце 1400B зі скиданням ICMP Type 3 Code 4.',
          'Спостерігати, як `nftables` `size set rt mtu` та `tcp_mtu_probing=1` усувають зависання.'
        ],
        steps: [
          'З’єднайте `ns-client` -> `ns-rtr` (`eth0` MTU `1500`, `eth1` MTU `1400`) -> `ns-srv` (`1500`) і тимчасово відкиньте `icmp type destination-unreachable icmp code frag-needed` на `ns-rtr`.',
          'Передайте 4 KB HTTP-відповідь із `ns-srv` на `ns-client` і простежте завислі TCP-ретрансмісії в `ss -ti` / `tcpdump`.',
          'Застосуйте `nft add rule ... tcp flags syn / syn,rst tcp option maxseg size set rt mtu` на `ns-rtr`, повторіть HTTP-передачу, підтвердьте завершення на `MSS 1360` та видаліть усі тестові простори імен.'
        ]
      }
    },
    {
      title: 'Linux Path MTU Discovery, czarne dziury ICMP Type 3 Code 4, GSO/GRO i MSS Clamping w nftables',
      designBrief: 'Rozwiązuj ciche zacięcia TCP na wąskich gardłach VXLAN/IPsec/PPPoE wywołane blokadą ICMP Fragmentation Needed (Type 3 Code 4), odróżniaj superpakiety GSO/GRO od MTU na łączu i wdróż dynamiczne nft tcp option maxseg size set rt mtu.',
      overview: 'Czarne dziury Path MTU pozostają jednym z najbardziej podstępnych trybów awarii w nakładkach kontenerowych i na brzegach sieci WAN: uściski dłoni TCP (`SYN`/`SYN-ACK`), sesje SSH, DNS i lekkie health-checki HTTP przechodzą bez problemu — podczas gdy certyfikaty TLS, duże odpowiedzi gRPC czy transfery plików zawieszają się w nieskończoność. Opanowanie mechaniki Linux PMTUD (`ip_no_pmtu_disc`), wyjaśnienie dlaczego **GSO/TSO/GRO** na kartach NIC sprawia, że `tcpdump` pokazuje nierealne ramki 64 KB na łączu 1500B oraz użycie **dynamicznego `nftables` MSS clamping (`size set rt mtu`)** trwale rozwiązuje problemy MTU bez psucia lokalnych jumbo frames.',
      keyConcepts: [
        {
          term: 'Mechanika PMTUD i czarne dziury ICMP Type 3 Code 4 / ICMPv6 Type 2',
          detail: 'Nowoczesny Linux ustawia bit IPv4 `DF=1` (Don’t Fragment) na niemal wszystkich segmentach TCP (a IPv6 całkowicie zabrania fragmentacji po drodze!). Gdy pakiet 1500B trafia w tunel VXLAN `1450B` lub IPsec `1400B`, router porzuca go i odsyła **ICMPv4 Type 3 Code 4 (`Fragmentation Needed`)** lub **ICMPv6 Type 2 (`Packet Too Big`)**. Jeśli zapora korporacyjna lub ACL zablokuje te komunikaty ICMP — albo `nf_conntrack` `RELATED` ich nie przepuści — nadawca nie pozna mniejszego MTU i ponawia ramki 1500B aż do zerwania TCP.'
        },
        {
          term: 'Negocjacja TCP `MSS` vs dynamiczne przycinanie `rt mtu`',
          detail: 'Podczas 3-etapowego uzgadniania TCP każda strona ogłasza swój `MSS` (`MTU - 40B` IPv4 / `MTU - 60B` IPv6). Router brzegowy lub brama CNI z regułą `nft` `tcp flags syn tcp option maxseg size set rt mtu` dynamicznie przycina opcję `MSS` w pakietach `SYN` i `SYN-ACK` do **efektywnego MTU trasy wyjściowej minus 40/60 bajtów** — zapobiegając wysyłaniu zbyt dużych segmentów w tunele przy nienaruszonym lokalnym ruchu 9000B jumbo!'
        },
        {
          term: 'Odciążanie GSO / TSO / GRO i iluzja superpakietów w `tcpdump`',
          detail: 'Przy włączonych **TSO/GSO** (TX) oraz **GRO** (RX) na kartach NIC/veth jądro przekazuje 64 KB „super-SKB” przez `iptables`/`nftables`/`tc`, a `tcpdump` rejestruje je jako `length 2920` czy `16384` mimo MTU interfejsu `1500`! Sprzętowa segmentacja karty NIC tnie je na ramki `1500B` tuż przed wysłaniem w warstwę PHY — więc widzenie pakietów >1500B w lokalnym `tcpdump` NIE oznacza naruszenia MTU, dopóki ramki `DF` faktycznie nie giną w sieci.'
        },
        {
          term: 'Pamięć podręczna MTU tras jądra (`ip route get`) i `tcp_mtu_probing`',
          detail: 'Po odebraniu poprawnego ICMP Type 3 Code 4 Linux zapisuje niższy PMTU per cel w buforze wyjątków tras (`ip route show cache` / `ip route get <dst>` pokazujące `mtu 1450 expires ...`). Włączenie `net.ipv4.tcp_mtu_probing=1` (RFC 4821 Packetization Layer PMTUD) pozwala jądru automatycznie próbować mniejszych segmentów przy zacięciu retransmisji w czarnej dziurze, nawet gdy ICMP Type 3 Code 4 jest wycięte!'
        }
      ],
      architectureDetails: [
        'Gdzie MSS Clamping nie działa (UDP, QUIC/HTTP3 i zewnętrzny IPsec/VXLAN): `tcp option maxseg` chroni WYŁĄCZNIE TCP! Nowoczesne HTTP/3 (`QUIC` po UDP/443), WireGuard oraz nakładki VXLAN/Geneve nie mają opcji TCP MSS. Polegają one ściśle na: (1) poprawnym MTU interfejsów Podów/tuneli (`1450`/`1420`/`1380`), (2) przepuszczaniu ICMP Type 3 Code 4 / ICMPv6 Type 2 przez wszystkie zapory oraz (3) `tcp_mtu_probing=1` + QUIC DPLPMTUD.',
        'Interakcje z zaporami korporacyjnymi NGFW i bramami chmurowymi: wiele starszych szablonów Palo Alto/FortiGate lub chmurowych NACL blokuje cały przychodzący ruch ICMP poza Echo Reply (`Type 0`). Gdy węzły Kubernetes lub VPN IPsec działają za takimi ACL, jawnie dopuść **ICMP Type 3 Code 4 (IPv4)** i **ICMPv6 Type 2 (IPv6)** między strefami tranzytowymi — oraz pamiętaj, że ICMP Type 3 Code 4 musi przechodzić inspekcję `ct state related` dla aktywnej krotki TCP.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przycinaj TCP MSS globalnie do sztucznie małej stałej wartości jak `1200` na szybkich interfejsach DC — obniża to wydajność TLS/transferów i marnuje budżet PPS. Zawsze używaj dynamicznego **`rt mtu`** (`size set rt mtu`) ograniczonego wyłącznie do łańcuchów wyjścia tuneli/WAN (`forward`/`postrouting`). Upewnij się też, że `ip_no_pmtu_disc` pozostaje `0` (domyślnie), aby PMTUD działało.',
        'Deterministyczny rollback: usuń tymczasową tabelę MSS clamping `nftables` (`nft delete table inet mss_clamp`) lub przywróć `sysctl -w net.ipv4.tcp_mtu_probing=0` (`ip route flush cache` natychmiast czyści zapamiętane wyjątki PMTU, gdy MTU ścieżki wróci do 1500/9000).'
      ],
      cliTitles: [
        'Dynamiczne przycinanie MSS świadome trasy (nftables) i sondowanie czarnych dziur TCP RFC 4821',
        'Lokalizacja dokładnego wąskiego gardła Path MTU, bufora PMTU jądra oraz flag odciążania GSO/GRO'
      ],
      expected: 'Simulated evidence (offline lab model): `ping -M do -s 1472 198.51.100.50` zawodzi komunikatem `Frag needed and DF set (mtu = 1450)` (lub milczy przy wyciętym ICMP 3/4), natomiast `ping -M do -s 1422` przechodzi z 0% strat. `ip route get 198.51.100.50` wypisuje `cache mtu 1450`, a `tcpdump` potwierdza przycięcie opcji `SYN` z `mss 1460` do `mss 1410` w tunelu `1450B`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów naprawy PMTUD i MSS',
        headers: ['Mechanizm', 'Pokrycie protokołów', 'Wymaga ICMP 3/4?', 'Idealna warstwa wdrożenia'],
        rows: [
          ['Poprawne MTU interfejsu / Poda', 'WSZYSTKIE (TCP, UDP, QUIC, ICMP)', 'Nie (proaktywnie)', 'CNI `veth`, `tunl0`, `vxlan`, interfejsy GRE/IPsec'],
          ['Zezwolenie ICMP Type 3 Code 4 / Type 2', 'WSZYSTKIE protokoły z `DF=1`', 'Tak (to jest sygnał!)', 'Każda zapora NGFW, ACL i grupa bezpieczeństwa'],
          ['`nft ... maxseg size set rt mtu`', 'Tylko TCP (`SYN`/`SYN-ACK`)', 'Nie', 'Bramy brzegowe WAN/VPN i routery PPPoE/VXLAN'],
          ['`tcp_mtu_probing=1` (RFC 4821)', 'Zapasowy mechanizm nadawcy TCP', 'Nie (sonduje po zacięciu)', 'Serwery źródłowe Linux i proxy ingress/egress Kubernetes']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy łączą się przez korporacyjny IPsec VPN do bramy API Kubernetes: `curl -k https://.../healthz` zwraca 200 OK, lecz żądania `POST` > 2 KB wiszą bez końca po TLS `ClientHello`',
          causes: [
            'Path MTU dla IPsec wynosi `1380B`, gdy Pody/Ingress wysyłają `1500B` (`MSS 1460`, `DF=1`), a brzegowa lista ACL odrzuciła komunikaty ICMP Type 3 Code 4 `Frag needed`.'
          ],
          resolution: [
            'Udowodnij próg przez `ping -M do -s 1472` vs `-s 1352`; dopuść ICMP Type 3 Code 4 (i IPv6 Type 2) na zaporze, włącz `tcp option maxseg size set rt mtu` na bramie VPN oraz ustaw `tcp_mtu_probing=1`.'
          ]
        },
        {
          symptom: 'Młodszy inżynier rejestruje `tcpdump` na `eth0` węzła roboczego i alarmuje, że jądro wysyła nielegalne 8760-bajtowe pakiety TCP na trunk przełącznika 1500B',
          causes: [
            'Na karcie NIC włączono TSO/GSO (`tcp-segmentation-offload`, `generic-segmentation-offload`), więc `tcpdump` łapie superramkę przed sprzętowym podziałem karty NIC na pakiety 1500B.'
          ],
          resolution: [
            'Sprawdź, czy `ethtool -k eth0` pokazuje TSO/GSO `on`, oraz zrób zrzut na zewnętrznym porcie mirror przełącznika (lub tymczasowo w laboratorium `ethtool -K eth0 gso off tso off`), aby potwierdzić 1500B ramki na kablu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `nftables` `tcp option maxseg size set rt mtu` naprawia zrywane pobieranie HTTPS/API za tunelem 1400B bez spowalniania lokalnych ramek jumbo 9000B?',
          a: 'W przeciwieństwie do sztywnego przypisania `1360` MSS dla całego ruchu, `rt mtu` dynamicznie odczytuje MTU konkretnego wpisu trasy wyjściowej wybranego dla danego TCP `SYN` / `SYN-ACK`. Przepływy wychodzące przez tunel/VPN `1400B` są przycinane do `1360` (`1400 - 40`), natomiast ruch wewnątrz szafy przez interfejs jumbo `9000B` zachowuje `MSS 8960`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `net.ipv4.tcp_mtu_probing=1` NIE chroni aplikacji QUIC/HTTP3 ani DNS po UDP, gdy zablokowane jest ICMP Type 3 Code 4?',
          a: '`tcp_mtu_probing` działa wyłącznie wewnątrz jądrowej maszyny stanów przeciążenia i retransmisji TCP — zmniejszając segmenty TCP po wykryciu czarnej dziury. Gniazda UDP (`QUIC`, WireGuard, duży DNS po UDP) nie mają jądrowego automatu retransmisji, więc muszą polegać na aplikacyjnym DPLPMTUD lub jawnym zezwoleniu na ICMP Type 3 Code 4 / ICMPv6 Type 2.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy wykonujesz `ping -M do -s 1422` dla sprawdzenia 1450-bajtowego MTU interfejsu VXLAN Poda, dlaczego ładunek `-s` wynosi `1422` zamiast `1450`?',
          a: '`ping -s` określa wyłącznie rozmiar ładunku danych ICMP. Dodanie `20-bajtowego` nagłówka IPv4 oraz `8-bajtowego` nagłówka ICMP echo (razem `28 bajtów`) daje `1422 + 28 = 1450` bajtów na interfejsie L3 (dla IPv6 dodajemy `40B IPv6 + 8B ICMPv6 = 48B`, więc `-s 1402` testuje `1450B` IPv6 wire MTU).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wstrzyknięcie cichej czarnej dziury PMTUD i naprawa przez dynamiczny `rt mtu` MSS Clamping',
        objectives: [
          'Odtworzyć klasyczną czarną dziurę PMTUD „ping działa, duży transfer TCP wisi” przez gardło 1400B z wyciętym ICMP Type 3 Code 4.',
          'Zaobserwować rozwiązanie problemu przez `nftables` `size set rt mtu` i `tcp_mtu_probing=1`.'
        ],
        steps: [
          'Połącz `ns-client` -> `ns-rtr` (`eth0` MTU `1500`, `eth1` MTU `1400`) -> `ns-srv` (`1500`) i tymczasowo odrzuć `icmp type destination-unreachable icmp code frag-needed` na `ns-rtr`.',
          'Wyślij 4 KB odpowiedzi HTTP z `ns-srv` do `ns-client` i zaobserwuj zablokowane retransmisje TCP w `ss -ti` / `tcpdump`.',
          'Dodaj `nft add rule ... tcp flags syn / syn,rst tcp option maxseg size set rt mtu` na `ns-rtr`, powtórz transfer HTTP, potwierdź ukończenie przy `MSS 1360` i usuń testowe przestrzenie nazw.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 8: cn-linux-ss-nstat-ethtool-drops
  // =========================================================================
  regTopic(
    'cn-linux-ss-nstat-ethtool-drops',
    {
      title: 'Форензика відкидань сокетів і NIC: ss -tinop, nstat -az, ethtool -S, dropwatch і SoftIRQ',
      designBrief: 'Локалізуйте приховані втрати пакетів Linux уздовж усього стеку RX/TX за допомогою ss -tinop (черги TCP/ретрансмісії/pacing), MIB-лічильників nstat -az, втрат кілець NIC у ethtool -S, вичерпання бюджету SoftIRQ у /proc/net/softnet_stat і dropwatch/tc qdisc.',
      overview: 'Коли застосунок скаржиться на «випадкові стрибки затримки по 200ms або обриви API-викликів» на вузлі Kubernetes чи проксі Linux, `ping` і `ifconfig` сліпі. Старші мережеві інженери проводять тріаж системно крізь **чотири межі відкидання в ядрі**: (1) фізичний NIC і RX-кільця (`ethtool -S`, `rx_missed_errors`), (2) черги опитування SoftIRQ / NAPI (`/proc/net/softnet_stat` `time_squeeze` і `dropped`), (3) відкидання стека IP/TCP та черги `listen` (`nstat -az`, `ListenDrops`, `TCPOFOQueue`) і (4) посокетні буфери/ретрансмісії (`ss -tinop`) плюс точні точки `kfree_skb` у коді ядра (`dropwatch`).',
      keyConcepts: [
        {
          term: 'Форензика рівня сокетів (`ss -tinop`)',
          detail: '`ss -tinop` виводить заповнення `Recv-Q` / `Send-Q` (а на сокетах `LISTEN` — поточну проти максимальної черги `SYN`/`Accept`!), PID власника (`-p`), стан таймерів (`retrans`, `keepalive`) і внутрішні метрики TCP (`-i`): алгоритм перевантаження (`cubic`/`bbr`), `cwnd`, `rtt`/`minrtt`, кількість `retrans`, `lost`, `bytes_acked` і `pacing_rate`. Високий `Recv-Q` на сокеті `ESTAB` доводить, що завис **застосунок**, а НЕ мережа!'
        },
        {
          term: 'Лічильники стеку ядра (`nstat -az`)',
          detail: '`nstat -az` акуратно вивантажує кумулятивні MIB ядра (не ігноруйте нулі при порівнянні дельт!). Критичні індикатори: `TcpExtListenOverflows` і `TcpExtListenDrops` (переповнення черги `accept()` застосунку — лікуйте `somaxconn` + воркери), `TcpExtTCPTimeWaitOverflow`, `TcpExtTCPRetransSegs`, `IpExtInOctets` та `UdpInErrors` / `UdpRcvbufErrors` (переповнення UDP-буферів DNS/VXLAN).'
        },
        {
          term: 'Кільцевий буфер NIC та апаратні відкидання (`ethtool -S` і `ethtool -g`)',
          detail: 'Якщо кільце DMA NIC (`ethtool -g eth0`: наприклад, типове `RX: 256` проти максимуму `4096`) заповнюється швидше, ніж NAPI SoftIRQ вигрібає пакети під час мікровсплесків, NIC скидає кадри ЩЕ ДО того, як Linux їх побачить! `ethtool -S eth0` викриває `rx_missed_errors`, `rx_fifo_errors`, `rx_no_buffer_count` або `rx_xdp_drop`. Підняття `ethtool -G eth0 rx 4096` поглинає мікровсплески мізерною ціною пам’яті.'
        },
        {
          term: 'Вичерпання бюджету SoftIRQ (`/proc/net/softnet_stat`) і тюнінг RSS/RPS',
          detail: 'Кожне ядро CPU виконує `NET_RX_SOFTIRQ` до межі `net.core.netdev_budget` (типово `300` пакетів) і `netdev_budget_usecs` (`2000–8000` us) за цикл опитування. Стовпчик 2 (`dropped`) у `/proc/net/softnet_stat` зростає при переповненні `netdev_max_backlog` (`1000` типово); стовпчик 3 (`time_squeeze`) зростає, коли CPU не встигає спорожнити кільце RX до закінчення бюджету! Лікується розкиданням IRQ по ядрах через апаратний **RSS** (`ethtool -L`) чи програмний **RPS** і підняттям `netdev_max_backlog` / `netdev_budget`.'
        }
      ],
      architectureDetails: [
        'Точний маршрут локалізації втрат (`Дріт -> NIC -> SoftIRQ -> IP/Netfilter -> Сокет`): (1) перевірте `ethtool -S` + `ip -s link` (фізичний CRC проти переповнення RX-кільця); (2) перевірте стовпчики 2 і 3 у `/proc/net/softnet_stat` (насичення `ksoftirqd` на одному ядрі?); (3) перевірте `nstat -az` (SYN/Listen-скидання, UDP-буфери, conntrack/RPF); (4) запустіть `dropwatch -l kas` (або `bpftrace`/`pwru`), щоб побачити точну ядерну функцію (`tcp_v4_rcv`, `nf_hook_slow`, `ip_forward`), що викликає `kfree_skb()`.',
        'Чому на TX важливий `tc -s qdisc show`: вихідні відкидання при мікровсплесках рідко потрапляють у TX-лічильники `ethtool -S`, якщо першими їх скинули шейпери `tc` (`fq_codel`, `tbf`, `htb`) або обмеження пропускної здатності контейнерів! Завжди звіряйте `dropped`/`overlimits` у `tc -s qdisc show dev <if>` поруч із лічильниками TX NIC.',
        'Передумови та попередження про операційний ризик: зміна `ethtool -G <nic> rx 4096 tx 4096` або `ethtool -L <nic> combined <N>` короткочасно перезапускає драйверні кільця багатьох карт (`ixgbe`, `i40e`, `mlx5`), викликаючи флап носія на 1–3 секунди! Проводьте зміни кілець/каналів лише у вікнах обслуговування й уникайте сліпого `rx 4096` на низьколатентних голосових інтерфейсах <1G, де глибокі кільця додають bufferbloat.',
        'Детермінований відкат: зафіксуйте базові `ethtool -g eth0`, `ethtool -l eth0`, `sysctl net.core` та `nstat -z` до змін. Відкочуйте кільця/черги через `ethtool -G eth0 rx <orig> tx <orig>` і `sysctl -w net.core.netdev_max_backlog=<orig>`; зупиняйте `dropwatch` одразу після короткого вікна захоплення, щоб зняти накладні витрати точок трасування ядра.'
      ],
      cliTitles: [
        'Чотирирівневий плейбук тріажу втрат Linux (NIC -> SoftIRQ -> MIB -> Сокет -> kfree_skb)',
        'Налаштування RX-кілець, багаточергового RSS, бюджету SoftIRQ та беклогів сокетів'
      ],
      expected: 'Simulated evidence (offline lab model): до налаштування під сплеском 25G `ethtool -S eth0` показує зростання `rx_missed_errors`, `/proc/net/softnet_stat` нарощує `time_squeeze` на CPU 0, а `nstat` фіксує `TcpExtListenOverflows`. Після 8 каналів RSS, `rx 4096`, `netdev_budget=600` і `somaxconn=32768` лічильники `rx_missed_errors` та `dropped` замирають на `0`, а `ss -tinop` демонструє рівний `bbr`/`cubic` pacing без черги `Send-Q`.',
      comparisonTable: {
        title: 'Шпаргалка лічильників відкидання в ядрі Linux',
        headers: ['Інструмент і метрика', 'Точна межа відмови', 'Ймовірна першопричина', 'Основне виправлення'],
        rows: [
          ['`ethtool -S` `rx_missed_errors`', 'NIC PHY -> DMA Ring', 'Замале кільце RX або IRQ на 1 ядрі CPU', 'Збільшити `ethtool -G rx 4096`; рознести RSS `ethtool -L`'],
          ['`softnet_stat` ст. 2 (`dropped`)', 'NIC NAPI -> черга `backlog`', 'Переповнення `netdev_max_backlog` на одному ядрі', 'Увімкнути RPS/RSS + підняти `netdev_max_backlog`'],
          ['`softnet_stat` ст. 3 (`time_squeeze`)', 'Цикл опитування SoftIRQ CPU', 'Вичерпався `netdev_budget` / `usecs` до спорожнення RX', 'Збільшити `netdev_budget` + розподілити IRQ по CPU'],
          ['`nstat` `TcpExtListenOverflows`', 'Ядро TCP -> `accept()` застосунку', 'Потік застосунку не встигає або `somaxconn` < SYN-сплеску', 'Підняти `somaxconn` + масштабувати воркери `accept()`'],
          ['`ss -tinop` високий `Recv-Q` (`ESTAB`)', 'RX-буфер сокета -> `read()` застосунку', 'Повільний/заблокований процес застосунку (НЕ мережа!)', 'Профілювати GC/БД/диск застосунку; мережа здорова']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Високонавантажені вузли DNS (`CoreDNS`) або VXLAN Pod періодично втрачають UDP-відповіді під навантаженням, тоді як `ping` і TCP API показують 0% втрат',
          causes: [
            'Приймальні UDP-буфери переповнилися на рівні сокетів (`nstat` показує швидке зростання `UdpRcvbufErrors` та `UdpInErrors`), або одноядерний RSS зхешував увесь UDP-тунель на CPU 0.'
          ],
          resolution: [
            'Перевірте `nstat -az UdpRcvbufErrors UdpInErrors` і `ss -unap` (повний `Recv-Q` на порту 53).',
            'Збільште `net.core.rmem_max` / `rmem_default`, розподіліть UDP-потоки через RSS/RPS (`rx-flow-hash udp4 sdfn`) і масштабуйте воркери DNS/сокетів (`SO_REUSEPORT`).'
          ]
        },
        {
          symptom: 'API-клієнти раптово отримують `Connection reset by peer` / тайм-аути SYN під час піків трафіку, хоча CPU бекенд-Pod зайнятий лише на 40%',
          causes: [
            '`TcpExtListenOverflows` і `TcpExtListenDrops` ростуть у `nstat`, бо `listen(backlog)` застосунку (обмежений `net.core.somaxconn`, історично `128` на старих дистрибутивах) переповнився.'
          ],
          resolution: [
            'Перевірте `ss -lnt` (стовпчик `Send-Q` на сокеті `LISTEN` показує його реальну максимальну чергу accept!) та `nstat -az TcpExtListenOverflows`.',
            'Підніміть `net.core.somaxconn` (і `net.core.somaxconn` у netns Pod) ТА оновіть конфігурацію сервера (`nginx backlog`, Go/Netty `SOMAXCONN`), щоб застосунок запитував більшу чергу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У виводі `ss -tinop` яке цілковито протилежне значення має стовпчик `Send-Q` на сокеті `LISTEN` порівняно із сокетом `ESTABLISHED`?',
          a: 'На сокеті `ESTABLISHED` поле `Recv-Q` показує байти в очікуванні читання локальним застосунком (`read()`), а `Send-Q` — непідтверджені байти в черзі TX ядра (перевантаження мережі чи повільний пір). На сокеті `LISTEN` поле `Recv-Q` показує, скільки завершених рукостискань чекає на виклик `accept()`, тоді як `Send-Q` відображає **максимальний налаштований розмір черги `accept()`** (наприклад, `128` або `4096`)!',
          difficulty: 'Principal'
        },
        {
          q: 'Як за 30 секунд довести, чи відбувається втрата пакетів усередині апаратного кільцевого буфера NIC, чи в циклі обробки Linux SoftIRQ?',
          a: 'Порівняйте `ethtool -S <nic>` із `/proc/net/softnet_stat`. Зростання `rx_missed_errors` або `rx_fifo_errors` у `ethtool -S` означає, що NIC скинув кадри на дроті, бо апаратне кільце RX DMA не встигали розбирати. Зростання стовпчика 2 (`dropped`) або стовпчика 3 (`time_squeeze`) у `/proc/net/softnet_stat` свідчить, що NIC передав пакети вгору, але попроцесорна черга SoftIRQ `backlog` або `netdev_budget` переповнилися всередині Linux.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `dropwatch -l kas` може викликати хибну тривогу, якщо інженер не відрізняє штатні виклики `kfree_skb()` від реальної втрати пакетів?',
          a: '`dropwatch` перехоплює КОЖЕН виклик `kfree_skb` у ядрі Linux — включно зі штатним очищенням дубльованих TCP ACK, відфільтрованим multicast/broadcast на непотрібних сокетах і очікуваними відмовами `tc`/netfilter. Завжди корелюйте імена функцій `dropwatch` (`nf_hook_slow`, `tcp_v4_rcv`, `ip_rcv_core`) зі зростанням лічильників відкидань `nstat` / `ethtool -S` у точне вікно інциденту.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: провокування й діагностика переповнення черги accept сокета і TX-скидань',
        objectives: [
          'Спостерігати насичення `Recv-Q` проти `Send-Q` у `ss -lnt` і зростання `nstat -az TcpExtListenOverflows`.',
          'Пов’язати TX-відкидання `tc -s qdisc` із метриками RTT та `retrans` у `ss -tinop`.'
        ],
        steps: [
          'В одноразовому просторі імен Linux запустіть навмисно призупинений TCP-слухач із крихітним беклогом (`socket.listen(4)` у Python без виклику `accept()`).',
          'Відкрийте 12 одночасних з’єднань із сусіднього простору імен; перевірте, що `ss -lnt` (`Recv-Q` перевищує `4`) і `nstat -az TcpExtListenOverflows TcpExtListenDrops` зростають.',
          'Збільште backlog і викликайте `accept()`, переконайтеся, що переповнення зникли, і приберіть тестовий скрипт та простір імен.'
        ]
      }
    },
    {
      title: 'Analiza odrzuceń gniazd i NIC: ss -tinop, nstat -az, ethtool -S, dropwatch i SoftIRQ',
      designBrief: 'Lokalizuj ciche straty pakietów Linux w całym stosie RX/TX za pomocą ss -tinop (kolejki TCP/retransmisje/pacing), liczników MIB nstat -az, odrzuceń pierścieni NIC w ethtool -S, wyczerpania budżetu SoftIRQ w /proc/net/softnet_stat oraz dropwatch/tc qdisc.',
      overview: 'Gdy aplikacja zgłasza „losowe skoki opóźnień o 200ms lub zerwane wywołania API” na węźle Kubernetes albo serwerze proxy Linux, `ping` i `ifconfig` są ślepe. Doświadczeni inżynierowie analizują systematycznie **cztery granice odrzuceń w jądrze**: (1) fizyczną kartę NIC i pierścienie RX (`ethtool -S`, `rx_missed_errors`), (2) kolejki odpytywania SoftIRQ / NAPI (`/proc/net/softnet_stat` `time_squeeze` i `dropped`), (3) odrzucenia stosu IP/TCP i kolejki `listen` (`nstat -az`, `ListenDrops`, `TCPOFOQueue`) oraz (4) bufory/retransmisje per gniazdo (`ss -tinop`) plus dokładne wywołania `kfree_skb` w jądrze (`dropwatch`).',
      keyConcepts: [
        {
          term: 'Analiza poziomu gniazd (`ss -tinop`)',
          detail: '`ss -tinop` wypisuje zajętość `Recv-Q` / `Send-Q` (a dla gniazd `LISTEN` bieżącą vs maksymalną kolejkę `SYN`/`Accept`!), PID procesu (`-p`), stan timerów (`retrans`, `keepalive`) oraz szczegółowe metryki TCP (`-i`): algorytm przeciążenia (`cubic`/`bbr`), `cwnd`, `rtt`/`minrtt`, liczniki `retrans`, `lost`, `bytes_acked` i `pacing_rate`. Wysokie `Recv-Q` na gnieździe `ESTAB` dowodzi, że zablokowała się **aplikacja**, a NIE sieć!'
        },
        {
          term: 'Liczniki stosu jądra (`nstat -az`)',
          detail: '`nstat -az` zrzuca skumulowane liczniki MIB jądra (nigdy nie pomijaj zer przy porównaniu przyrostów!). Krytyczne wskaźniki: `TcpExtListenOverflows` i `TcpExtListenDrops` (przepełnienie kolejki `accept()` aplikacji — napraw przez `somaxconn` + wątki), `TcpExtTCPTimeWaitOverflow`, `TcpExtTCPRetransSegs`, `IpExtInOctets` oraz `UdpInErrors` / `UdpRcvbufErrors` (przepełnienia buforów UDP dla DNS/VXLAN).'
        },
        {
          term: 'Pierścień DMA NIC i sprzętowe odrzucenia (`ethtool -S` i `ethtool -g`)',
          detail: 'Gdy pierścień DMA NIC (`ethtool -g eth0`: np. domyślne `RX: 256` wobec maks. `4096`) zapełnia się szybciej, niż NAPI SoftIRQ opróżnia go podczas mikrowybuchów, karta NIC porzuca ramki ZANIM Linux je zobaczy! `ethtool -S eth0` ujawnia `rx_missed_errors`, `rx_fifo_errors`, `rx_no_buffer_count` czy `rx_xdp_drop`. Podniesienie `ethtool -G eth0 rx 4096` pochłania mikrowybuchy znikomym kosztem pamięci.'
        },
        {
          term: 'Wyczerpanie budżetu SoftIRQ (`/proc/net/softnet_stat`) i strojenie RSS/RPS',
          detail: 'Każdy rdzeń CPU wykonuje `NET_RX_SOFTIRQ` do limitu `net.core.netdev_budget` (domyślnie `300` pakietów) oraz `netdev_budget_usecs` (`2000–8000` us) na cykl. Kolumna 2 (`dropped`) w `/proc/net/softnet_stat` rośnie przy przepełnieniu `netdev_max_backlog` (`1000` domyślnie); kolumna 3 (`time_squeeze`) rośnie, gdy CPU kończy się budżet przed opróżnieniem pierścienia RX! Naprawiaj przez rozłożenie IRQ po rdzeniach sprzętowym **RSS** (`ethtool -L`) lub programowym **RPS** oraz podniesienie `netdev_max_backlog` / `netdev_budget`.'
        }
      ],
      architectureDetails: [
        'Dokładna ścieżka lokalizacji strat (`Kabel -> NIC -> SoftIRQ -> IP/Netfilter -> Gniazdo`): (1) sprawdź `ethtool -S` + `ip -s link` (błędy fizyczne CRC vs pełny pierścień RX); (2) sprawdź kolumny 2 i 3 w `/proc/net/softnet_stat` (nasycenie `ksoftirqd` na jednym rdzeniu?); (3) sprawdź `nstat -az` (odrzucenia SYN/Listen, przepełnienia UDP, conntrack/RPF); (4) uruchom `dropwatch -l kas` (lub `bpftrace`/`pwru`), aby wskazać dokładną funkcję jądra (`tcp_v4_rcv`, `nf_hook_slow`, `ip_forward`) wywołującą `kfree_skb()`.',
        'Dlaczego `tc -s qdisc show` jest kluczowe po stronie TX: wychodzące odrzucenia przy mikrowybuchach rzadko trafiają do liczników TX w `ethtool -S`, jeśli wcześniej wycięły je kolejki `tc` (`fq_codel`, `tbf`, `htb`) lub limity pasma kontenerów! Zawsze zestaw `dropped`/`overlimits` z `tc -s qdisc show dev <if>` z licznikami TX karty NIC.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana `ethtool -G <nic> rx 4096 tx 4096` lub `ethtool -L <nic> combined <N>` krótko resetuje pierścienie sterownika na wielu kartach (`ixgbe`, `i40e`, `mlx5`), powodując 1–3 sekundowe zaniknięcie nośnej! Wykonuj zmiany pierścieni/kolejek w oknach serwisowych i unikaj bezrefleksyjnego `rx 4096` na wrażliwych na opóźnienia łączach głosowych <1G, gdzie głębokie bufory zwiększają bufferbloat.',
        'Deterministyczny rollback: zanotuj bazowe `ethtool -g eth0`, `ethtool -l eth0`, `sysctl net.core` oraz `nstat -z` przed zmianą. Wycofuj zmiany pierścieni/kolejek przez `ethtool -G eth0 rx <orig> tx <orig>` i `sysctl -w net.core.netdev_max_backlog=<orig>`; zatrzymuj `dropwatch` zaraz po krótkim oknie pomiaru, aby zdjąć narzut punktów śledzenia jądra.'
      ],
      cliTitles: [
        'Czterowarstwowy playbook analizy strat Linux (NIC -> SoftIRQ -> MIB -> Gniazdo -> kfree_skb)',
        'Strojenie pierścieni RX, wielokolejkowego RSS, budżetu SoftIRQ i kolejek gniazd'
      ],
      expected: 'Simulated evidence (offline lab model): przed strojeniem pod obciążeniem 25G `ethtool -S eth0` zgłasza rosnące `rx_missed_errors`, `/proc/net/softnet_stat` wykazuje przyrost `time_squeeze` na CPU 0, a `nstat` rejestruje `TcpExtListenOverflows`. Po ustawieniu 8 kanałów RSS, `rx 4096`, `netdev_budget=600` i `somaxconn=32768`, `rx_missed_errors` oraz `dropped` zatrzymują się na `0`, a `ss -tinop` wykazuje płynny pacing `bbr`/`cubic` bez narastania `Send-Q`.',
      comparisonTable: {
        title: 'Ściągawka liczników odrzuceń jądra Linux',
        headers: ['Narzędzie i metryka', 'Dokładna granica awarii', 'Prawdopodobna przyczyna', 'Główne rozwiązanie'],
        rows: [
          ['`ethtool -S` `rx_missed_errors`', 'NIC PHY -> DMA Ring', 'Za mały pierścień RX lub IRQ przypięte do 1 rdzenia', 'Powiększ `ethtool -G rx 4096`; rozłóż RSS `ethtool -L`'],
          ['`softnet_stat` kol. 2 (`dropped`)', 'NIC NAPI -> kolejka `backlog`', 'Przepełnienie `netdev_max_backlog` na jednym rdzeniu', 'Włącz RPS/RSS + podnieś `netdev_max_backlog`'],
          ['`softnet_stat` kol. 3 (`time_squeeze`)', 'Pętla SoftIRQ CPU', 'Wyczerpany `netdev_budget` / `usecs` przed opróżnieniem RX', 'Zwiększ `netdev_budget` + rozłóż IRQ na wszystkie CPU'],
          ['`nstat` `TcpExtListenOverflows`', 'Jądro TCP -> `accept()` aplikacji', 'Wątek aplikacji nie nadąża lub `somaxconn` < skok SYN', 'Podnieś `somaxconn` + doskaluj obsługę `accept()`'],
          ['`ss -tinop` wysokie `Recv-Q` (`ESTAB`)', 'Bufor RX gniazda -> `read()` aplikacji', 'Wolny/zablokowany proces aplikacji (NIE sieć!)', 'Profiluj GC/BD/dysk aplikacji; sieć jest zdrowa']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Węzły z dużym ruchem DNS (`CoreDNS`) lub VXLAN Podów okresowo gubią odpowiedzi UDP pod obciążeniem, podczas gdy `ping` i TCP API wykazują 0% strat',
          causes: [
            'Bufory odbiorcze UDP przepełniły się w warstwie gniazd (`nstat` pokazuje rosnące `UdpRcvbufErrors` i `UdpInErrors`), albo jednordzeniowy RSS skierował cały tunel UDP na CPU 0.'
          ],
          resolution: [
            'Sprawdź `nstat -az UdpRcvbufErrors UdpInErrors` i `ss -unap` (pełne `Recv-Q` na porcie 53).',
            'Zwiększ `net.core.rmem_max` / `rmem_default`, rozłóż przepływy UDP przez RSS/RPS (`rx-flow-hash udp4 sdfn`) i wyskaluj wątki DNS/gniazd (`SO_REUSEPORT`).'
          ]
        },
        {
          symptom: 'Klienci API nagle otrzymują `Connection reset by peer` / timeouty SYN podczas skoków ruchu, mimo że CPU Podów backendu wynosi zaledwie 40%',
          causes: [
            '`TcpExtListenOverflows` i `TcpExtListenDrops` rosną w `nstat`, ponieważ `listen(backlog)` aplikacji (przycięte przez `net.core.somaxconn`, historycznie `128` w starszych dystrybucjach) się przepełniło.'
          ],
          resolution: [
            'Sprawdź `ss -lnt` (kolumna `Send-Q` na gnieździe `LISTEN` pokazuje realny limit kolejki accept!) oraz `nstat -az TcpExtListenOverflows`.',
            'Podnieś `net.core.somaxconn` (również w netns Podów) ORAZ zaktualizuj konfigurację serwera (`nginx backlog`, Go/Netty `SOMAXCONN`), aby aplikacja żądała większej kolejki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie zupełnie przeciwne znaczenie ma kolumna `Send-Q` w `ss -tinop` dla gniazda `LISTEN` w porównaniu do gniazda `ESTABLISHED`?',
          a: 'Na gnieździe `ESTABLISHED` kolumna `Recv-Q` oznacza bajty czekające na odczyt aplikacji (`read()`), a `Send-Q` niepotwierdzone bajty czekające w kolejce TX jądra (przeciążenie sieci lub wolny odbiorca). Na gnieździe `LISTEN` kolumna `Recv-Q` wskazuje liczbę ukończonych połączeń czekających na `accept()`, natomiast `Send-Q` wyświetla **maksymalny skonfigurowany rozmiar kolejki `accept()`** (np. `128` lub `4096`)!',
          difficulty: 'Principal'
        },
        {
          q: 'Jak w 30 sekund udowodnić, czy utrata pakietów następuje w sprzętowym buforze pierścieniowym karty NIC, czy w pętli przetwarzania Linux SoftIRQ?',
          a: 'Porównaj `ethtool -S <nic>` z `/proc/net/softnet_stat`. Rosnące `rx_missed_errors` lub `rx_fifo_errors` w `ethtool -S` oznacza, że karta NIC odrzuciła ramki na łączu, bo pierścień DMA RX nie był opróżniany na czas. Rosnąca kolumna 2 (`dropped`) lub kolumna 3 (`time_squeeze`) w `/proc/net/softnet_stat` oznacza, że NIC przekazał pakiety wyżej, ale kolejka `backlog` lub budżet `netdev_budget` SoftIRQ przepełniły się w jądrze Linux.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `dropwatch -l kas` może wywołać fałszywy alarm, jeśli inżynier nie odróżnia normalnych wywołań `kfree_skb()` od realnych strat pakietów?',
          a: '`dropwatch` rejestruje KAŻDE wywołanie `kfree_skb` w jądrze Linux — w tym standardowe sprzątanie zduplikowanych TCP ACK, odfiltrowany ruch multicast/broadcast na nieużywanych gniazdach i zamierzone odrzucenia `tc`/netfilter. Zawsze koreluj symbole `dropwatch` (`nf_hook_slow`, `tcp_v4_rcv`, `ip_rcv_core`) ze wzrostem liczników odrzuceń `nstat` / `ethtool -S` w dokładnym oknie awarii.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wywołanie i diagnoza przepełnienia kolejki accept gniazda oraz odrzuceń kolejki TX',
        objectives: [
          'Zaobserwować nasycenie `Recv-Q` vs `Send-Q` w `ss -lnt` oraz przyrost `nstat -az TcpExtListenOverflows`.',
          'Powiązać odrzucenia TX w `tc -s qdisc` z metrykami RTT i `retrans` w `ss -tinop`.'
        ],
        steps: [
          'W jednorazowym `netns` Linux uruchom celowo wstrzymany serwer TCP z mikroskopijną kolejką (`socket.listen(4)` w Pythonie bez wywoływania `accept()`).',
          'Otwórz 12 równoległych połączeń z sąsiedniego `netns`; potwierdź w `ss -lnt` (`Recv-Q` przekracza `4`) i rosnące `nstat -az TcpExtListenOverflows TcpExtListenDrops`.',
          'Zwiększ backlog i wywołuj `accept()`, potwierdź ustanie przepełnień i usuń skrypt testowy oraz `netns`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 9: cn-docker-bridge-host-ports-dns
  // =========================================================================
  regTopic(
    'cn-docker-bridge-host-ports-dns',
    {
      title: 'Драйвери мережі Docker (bridge/host/none), публікація портів DNAT/docker-proxy та 127.0.0.11 DNS',
      designBrief: 'Простежте шлях пакетів Docker крізь docker0 проти користувацьких мостів, порівняйте DNAT у ланцюжку iptables DOCKER із user-space docker-proxy, захищайте периметр чисто через DOCKER-USER і дослідіть вбудований DNS 127.0.0.11.',
      overview: 'Розуміння однохостової мережі контейнерів одразу знімає завісу з 80% механізмів CNI у Kubernetes. Docker реалізує мережу bridge через стандартні Linux `netns`, пари `veth`, приєднані до `docker0` (типового мосту) чи користувацьких `br-<id>`, ланцюжки NAT/filter `iptables`/`nftables` `DOCKER`, опціональний проксі у просторі користувача `docker-proxy` та вбудований DNS `127.0.0.11`, що додається лише в користувацьких мережах. Знання, чому правила `INPUT` не захищають контейнери `-p 8080:80` — і чому власні мости перевершують `docker0` — є обов’язковим для безпеки контейнерних хостів.',
      keyConcepts: [
        {
          term: 'Типовий `docker0` проти користувацьких мостів (`br-<netid>`)',
          detail: 'Контейнери на типовому мості `docker0` (`172.17.0.0/16`) ділять плоску L2-зв’язність (`--icc=true` типово), **НЕ отримують автоматичного розв’язання імен DNS** і успадковують старий `iptables` MASQUERADE. Користувацькі мости (`docker network create app-net`) ізолюють мережі окремими ланцюжками `DOCKER-ISOLATION-STAGE-*`, вмикають автоматичний DNS за іменем/аліасом контейнера на `127.0.0.11` та дозволяють чисто задавати підмережі й MTU.'
        },
        {
          term: 'Публікація портів (`-p 8080:80`): DNAT проти `docker-proxy` Hairpin',
          detail: 'При публікації `-p 0.0.0.0:8080:80` Docker вставляє правило `PREROUTING` / `OUTPUT` `DNAT` у NAT-ланцюжку `DOCKER` (перенаправляючи порт хоста `8080` -> `172.18.0.5:80`) ТА запускає процес `docker-proxy` на `0.0.0.0:8080` як резерв для localhost hairpin чи ядер без `route_localnet`. Задання `"userland-proxy": false` у `/etc/docker/daemon.json` прибирає витрати CPU/файлових дескрипторів `docker-proxy` на сучасних ядрах (`hairpin` + `br_netfilter`).'
        },
        {
          term: 'Чому правила `INPUT` пропускають контейнери і як `DOCKER-USER` захищає хости',
          detail: 'Оскільки зовнішні пакети на `-p 8080:80` проходять `DNAT` у `PREROUTING` на IP контейнера `172.18.0.5`, ядро Linux маршрутизує їх крізь ланцюжок **`FORWARD`** — цілком оминаючи `INPUT`! Ба більше, Docker під час роботи додає правила на початок `DOCKER`. Завжди розміщуйте корпоративні вхідні ACL у ланцюжку **`DOCKER-USER`**, який Docker викликає ПЕРЕД власними правилами `DOCKER` і ніколи не перезаписує.'
        },
        {
          term: 'Механіка вбудованого Docker DNS (`127.0.0.11`) і режими `host` / `none`',
          detail: 'Всередині контейнера користувацького мосту `/etc/resolv.conf` вказує на `nameserver 127.0.0.11`. Docker програмує два NAT-правила всередині `netns` контейнера, перенаправляючи `127.0.0.11:53` (UDP/TCP) на випадковий ефемерний порт, який слухає `dockerd` — розв’язуючи локальні імена сервісів або пересилаючи зовнішні запити в DNS хоста (пастка: `127.0.0.53` `systemd-resolved` хоста не працює зсередини контейнера, тому Docker підставляє публічні резолвери, якщо не задати явно!). `--network host` ділить кореневий `netns`; `--network none` створює лише `lo`.'
        }
      ],
      architectureDetails: [
        'Повний шлях пакета до опублікованого порту Docker: зовнішній клієнт `192.0.2.50` шле `SYN` на хост `198.51.100.20:8080`. Хостовий `eth0` передає пакет у `PREROUTING` -> NAT-ланцюжок `DOCKER` змінює адресу призначення на `172.18.0.5:80` -> Linux FIB направляє `172.18.0.5` у `br-app` -> `FORWARD` перевіряє `DOCKER-USER` (ваш периметровий ACL!), далі `DOCKER-ISOLATION` і `DOCKER` accept -> `veth` доставляє кадр на `eth0` контейнера. Відповіді повертаються через `br-app` -> conntrack автоматично робить зворотний un-DNAT на `198.51.100.20:8080`.',
        'Корпоративна пастка перекриття IP через `bip` і `default-address-pools`: типові пули Docker `172.17.0.0/16` (`docker0`) і `172.18.0.0/16`–`172.31.0.0/16` часто перетинаються з корпоративними підмережами RFC 1918 у ЦОД або філіальних VPN! Завжди фіксуйте `"bip"` і `"default-address-pools"` у `/etc/docker/daemon.json` на виділений неперекривний супернет (наприклад, CGNAT `100.64.128.0/17` або зарезервований `10.240.0.0/16`) до введення хостів в експлуатацію.',
        'Передумови та попередження про операційний ризик: публікація портів без явного `-p 127.0.0.1:8080:80` (тобто `-p 8080:80`) прив’язує `0.0.0.0` І вставляє `ACCEPT` у ланцюжок `FORWARD` `DOCKER` — оминаючи політики заборони UFW/firewalld у `INPUT` і відкриваючи внутрішні бази чи панелі просто в LAN/Інтернет! Також уникайте ручного редагування ланцюжків `DOCKER`, бо `systemctl restart docker` стирає та перебудовує їх.',
        'Детермінований відкат: тримайте `/etc/docker/daemon.json` під контролем версій і тестуйте правила `DOCKER-USER` через `iptables -I DOCKER-USER 1 ...` із таймером автоповернення `systemd-run` під час віддалених правок. Щоб безпечно відкотити користувацьку мережу чи пул адрес Docker, зупиніть залежні стеки (`docker compose down`), видаліть мережу (`docker network rm app-net`) і поверніть попередній `daemon.json`.'
      ],
      cliTitles: [
        'Корпоративно безпечний daemon.json (неперекривні пули, без Userland Proxy) та ACL у DOCKER-USER',
        'Інспекція мосту Docker, PREROUTING DNAT і вбудованого NAT DNS 127.0.0.11 всередині netns контейнера'
      ],
      expected: 'Simulated evidence (offline lab model): `nsenter -t "$PID" -n iptables-save -t nat` розкриває правила `DOCKER_OUTPUT` і `DOCKER_POSTROUTING` DNAT у контейнері, які перенаправляють `127.0.0.11:53` на ефемерний loopback-сокет демона на хості; `iptables -L DOCKER-USER -v -n` відсікає неавторизовані WAN-джерела до виконання `ACCEPT` у ланцюжку `DOCKER`.',
      comparisonTable: {
        title: 'Порівняння однохостових мережевих режимів Docker',
        headers: ['Режим', 'Простір імен та ізоляція', 'Поведінка DNS', 'Основне застосування та нюанс'],
        rows: [
          ['Типовий `bridge` (`docker0`)', 'Приватний `netns` + спільний L2 `docker0`', 'Лише DNS хоста (БЕЗ пошуку за іменами)', 'Лише спадкові проєкти; уникайте на продакшені'],
          ['Користувацький `bridge`', 'Приватний `netns` + ізольований L2 `br-*`', 'Вбудований DNS `127.0.0.11` за іменами/аліасами', 'Стандарт для багатоконтейнерних стеків Compose'],
          ['`--network host`', 'Спільний кореневий `netns` (`eth0` напряму)', 'Успадковує `/etc/resolv.conf` хоста', 'Нульові витрати NAT / демони BGP/CNI; немає ізоляції портів'],
          ['`--network none`', 'Приватний `netns` лише з `lo`', 'Немає', 'Офлайн-воркери або ручне підключення CNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер налаштовує `ufw deny 8080` (або `iptables -A INPUT -p tcp --dport 8080 -j DROP`), проте зовнішні сканери все одно дістаються до Docker-застосунку на порту `8080`',
          causes: [
            'Docker додав правило `PREROUTING` `DNAT` на мостовий IP контейнера (`172.17.0.2:80`) і `ACCEPT` у `FORWARD` (ланцюжок `DOCKER`) — повністю оминувши `INPUT`!'
          ],
          resolution: [
            'Прив’язуйте внутрішні сервіси явно до localhost (`-p 127.0.0.1:8080:80`) ТА налаштовуйте вхідні списки дозволу в `DOCKER-USER` із `-m conntrack --ctorigdstport 8080` (або портом контейнера після DNAT).'
          ]
        },
        {
          symptom: 'Контейнери на власному мості розв’язують один одного за іменами через `127.0.0.11`, але не можуть розв’язати внутрішні домени `*.corp.example`, хоча `systemd-resolved` на хості працює',
          causes: [
            'Файл `/etc/resolv.conf` хоста вказує на `127.0.0.53` (заглушка `systemd-resolved`). Оскільки `127.0.0.53` всередині `netns` контейнера веде на сам контейнер, Docker підставляє публічний `8.8.8.8`, який не знає внутрішніх split-DNS зон!'
          ],
          resolution: [
            'Задайте явні доступні IP корпоративних DNS-серверів у `/etc/docker/daemon.json` (`"dns": ["10.10.0.53", "10.10.0.54"]`) або прив’яжіть `systemd-resolved` до шлюзового IP `docker0`/мосту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому правило `DROP` у ланцюжку `INPUT` хоста Linux не блокує зовнішній трафік на контейнер Docker, опублікований через `-p 8080:80`?',
          a: 'Docker відображає `-p 8080:80` правилом `PREROUTING` `DNAT` ще до ухвалення рішення про маршрутизацію ядром. Оскільки IP призначення змінюється з IP хостового NIC на приватний IP контейнера на мості (`172.18.0.5`), ядро Linux направляє пакет у ланцюжок **`FORWARD`** (`DOCKER-USER` -> `DOCKER`) замість `INPUT`. Перехопити його можуть лише правила в `PREROUTING` `raw` або `FORWARD` (`DOCKER-USER`).',
          difficulty: 'Principal'
        },
        {
          q: 'Як насправді працює вбудований Docker DNS `127.0.0.11` всередині простору імен контейнера, коли в самому контейнері нічого не слухає порт 53?',
          a: 'Docker створює два внутрішні NAT-правила `iptables` усередині власного `netns` контейнера (`DOCKER_OUTPUT` і `DOCKER_POSTROUTING`) щоразу при приєднанні до користувацької мережі. Запити до `127.0.0.11:53` через DNAT спрямовуються на ефемерний порт, відкритий демоном `dockerd` крізь сокет простору імен, який локально відповідає на аліаси контейнерів або пересилає зовнішні запити вище.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративні інженери з безпеки вимикають `userland-proxy` (`"userland-proxy": false`) у `/etc/docker/daemon.json`?',
          a: 'Типово Docker підіймає окремий процес `docker-proxy` у просторі користувача на кожну пару порт-протокол — марнуючи пам’ять/файлові дескриптори при великій кількості портів і маскуючи справжній IP клієнта адресою `172.17.0.1`, коли проксі-пересилання підміняє ядерний `DNAT`. Вимкнення примушує використовувати 100% внутрішньоядерний `PREROUTING` DNAT + режим моста `hairpin`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка обходу INPUT через Docker DNAT, захист у DOCKER-USER і трасування 127.0.0.11',
        objectives: [
          'Переконатися, чому `DOCKER-USER` перехоплює опубліковані порти до `DOCKER`, тоді як `INPUT` їх пропускає.',
          'Оглянути NAT-правила `DOCKER_OUTPUT` всередині `netns` контейнера через `nsenter`.'
        ],
        steps: [
          'Створіть користувацький Docker bridge `app-net` і запустіть два легкі контейнери (`web`, `client`) із публікацією `-p 8080:80`.',
          'Виконайте `nsenter -t <PID> -n iptables-save -t nat` для `client`, щоб побачити DNAT-правила `127.0.0.11:53`.',
          'Протестуйте блокування в хостовому `INPUT` на `8080` (переконавшись, що трафік іде через `FORWARD`), потім обмежте джерела чисто в `DOCKER-USER` і виконайте відкат через `iptables -F DOCKER-USER && iptables -A DOCKER-USER -j RETURN`.'
        ]
      }
    },
    {
      title: 'Sterowniki sieci Docker (bridge/host/none), publikacja portów DNAT/docker-proxy oraz DNS 127.0.0.11',
      designBrief: 'Prześledź ruch Docker przez docker0 vs mosty użytkownika, porównaj DNAT w łańcuchu iptables DOCKER z procesem przestrzeni użytkownika docker-proxy, wdrażaj listy ACL bezpiecznie w DOCKER-USER i zbadaj wbudowany DNS 127.0.0.11.',
      overview: 'Zrozumienie sieci kontenerowej na pojedynczym hoście odczarowuje 80% mechaniki CNI Kubernetes. Docker realizuje tryb bridge przez standardowe Linux `netns`, pary `veth` podpięte do `docker0` (most domyślny) lub własnych mostów `br-<id>`, łańcuchy NAT/filter `iptables`/`nftables` `DOCKER`, opcjonalny proces przestrzeni użytkownika `docker-proxy` i wbudowany serwer DNS `127.0.0.11` dostępny wyłącznie w sieciach użytkownika. Wiedza, dlaczego reguły `INPUT` nie chronią kontenerów `-p 8080:80` — oraz dlaczego własne mosty przewyższają `docker0` — jest niezbędna do zabezpieczania hostów kontenerowych.',
      keyConcepts: [
        {
          term: 'Domyślny `docker0` vs mosty zdefiniowane przez użytkownika (`br-<netid>`)',
          detail: 'Kontenery w domyślnym moście `docker0` (`172.17.0.0/16`) dzielą płaski ruch L2 (`--icc=true` domyślnie), **NIE otrzymują automatycznego rozwiązywania nazw DNS** i dziedziczą przestarzały `iptables` MASQUERADE. Sieci użytkownika (`docker network create app-net`) izolują ruch łańcuchami `DOCKER-ISOLATION-STAGE-*`, włączają automatyczny DNS po nazwie/aliasie kontenera pod `127.0.0.11` i pozwalają precyzyjnie dobierać podsieci oraz MTU.'
        },
        {
          term: 'Publikacja portów (`-p 8080:80`): DNAT vs `docker-proxy` Hairpin',
          detail: 'Przy mapowaniu `-p 0.0.0.0:8080:80` Docker dodaje regułę `PREROUTING` / `OUTPUT` `DNAT` w łańcuchu NAT `DOCKER` (tłumacząc port hosta `8080` -> `172.18.0.5:80`) ORAZ uruchamia w przestrzeni użytkownika proces `docker-proxy` na `0.0.0.0:8080` jako fallback dla localhost hairpin lub jąder bez `route_localnet`. Ustawienie `"userland-proxy": false` w `/etc/docker/daemon.json` usuwa narzut CPU/deskryptorów `docker-proxy` na nowoczesnych jądrach (`hairpin` + `br_netfilter`).'
        },
        {
          term: 'Dlaczego reguły `INPUT` omijają kontenery i jak `DOCKER-USER` chroni hosty',
          detail: 'Ponieważ pakiety z zewnątrz na `-p 8080:80` ulegają `DNAT` w `PREROUTING` na IP kontenera `172.18.0.5`, jądro Linux kieruje je przez łańcuch **`FORWARD`** — całkowicie omijając `INPUT`! Co więcej, Docker dopisuje swoje reguły na początek `DOCKER`. Zawsze umieszczaj korporacyjne listy ACL w łańcuchu **`DOCKER-USER`**, który Docker wywołuje PRZED własnymi regułami `DOCKER` i nigdy go nie nadpisuje.'
        },
        {
          term: 'Mechanika wbudowanego Docker DNS (`127.0.0.11`) i tryby `host` / `none`',
          detail: 'Wewnątrz kontenera w sieci użytkownika `/etc/resolv.conf` wskazuje `nameserver 127.0.0.11`. Docker programuje dwie reguły NAT wewnątrz `netns` kontenera, przekierowując `127.0.0.11:53` (UDP/TCP) na losowy port efemeryczny obsługiwany przez `dockerd` — rozwiązując lokalne nazwy usług lub przekazując zapytania do nadrzędnego DNS hosta (pułapka: `127.0.0.53` `systemd-resolved` hosta nie działa wewnątrz kontenera, więc Docker podstawia publiczne serwery DNS, jeśli nie podano własnych!). `--network host` współdzieli główny `netns`; `--network none` tworzy wyłącznie `lo`.'
        }
      ],
      architectureDetails: [
        'Pełna ścieżka pakietu dla opublikowanego portu Docker: zewnętrzny klient `192.0.2.50` wysyła `SYN` na hosta `198.51.100.20:8080`. Karta `eth0` hosta wprowadza pakiet do `PREROUTING` -> łańcuch NAT `DOCKER` zmienia cel na `172.18.0.5:80` -> Linux FIB kieruje `172.18.0.5` przez `br-app` -> `FORWARD` ocenia `DOCKER-USER` (Twoja brzegowa lista ACL!), następnie `DOCKER-ISOLATION` oraz `DOCKER` accept -> `veth` dostarcza ramkę na `eth0` kontenera. Odpowiedzi wracają przez `br-app` -> conntrack automatycznie odwraca DNAT do `198.51.100.20:8080`.',
        'Korporacyjna pułapka kolizji adresów `bip` i `default-address-pools`: domyślne pule Docker `172.17.0.0/16` (`docker0`) oraz `172.18.0.0/16`–`172.31.0.0/16` nagminnie nakładają się na korporacyjne podsieci RFC 1918 w DC lub VPN oddziałów! Zawsze zablokuj `"bip"` i `"default-address-pools"` w `/etc/docker/daemon.json` na wydzielony, rozłączny zakres (np. CGNAT `100.64.128.0/17` lub zarezerwowany `10.240.0.0/16`) przed uruchomieniem hostów.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wystawianie portów bez zawężenia do `-p 127.0.0.1:8080:80` (czyli `-p 8080:80`) nasłuchuje na `0.0.0.0` ORAZ wstawia `ACCEPT` w łańcuchu `FORWARD` `DOCKER` — omijając polityki odrzucania UFW/firewalld w `INPUT` i wystawiając wewnętrzne bazy czy panele prosto w LAN/Internet! Unikaj też ręcznej edycji łańcuchów `DOCKER`, ponieważ `systemctl restart docker` kasuje je i odbudowuje.',
        'Deterministyczny rollback: przechowuj `/etc/docker/daemon.json` w systemie kontroli wersji i testuj reguły `DOCKER-USER` przez `iptables -I DOCKER-USER 1 ...` z timerem wycofania `systemd-run` podczas zdalnych zmian. Aby bezpiecznie wycofać sieć lub pulę adresową Docker, zatrzymaj zależne stosy (`docker compose down`), usuń sieć (`docker network rm app-net`) i przywróć poprzedni `daemon.json`.'
      ],
      cliTitles: [
        'Bezpieczny korporacyjny daemon.json (rozłączne pule, bez Userland Proxy) oraz ACL w DOCKER-USER',
        'Inspekcja mostu Docker, PREROUTING DNAT i reguł NAT wbudowanego DNS 127.0.0.11 w netns kontenera'
      ],
      expected: 'Simulated evidence (offline lab model): `nsenter -t "$PID" -n iptables-save -t nat` ujawnia reguły `DOCKER_OUTPUT` i `DOCKER_POSTROUTING` DNAT tłumaczące `127.0.0.11:53` na efemeryczne gniazdo loopback demona na hoście; `iptables -L DOCKER-USER -v -n` blokuje nieautoryzowane źródła WAN przed wykonaniem reguł `ACCEPT` łańcucha `DOCKER`.',
      comparisonTable: {
        title: 'Porównanie jednohostowych trybów sieciowych Docker',
        headers: ['Tryb', 'Przestrzeń nazw i izolacja', 'Zachowanie DNS', 'Główne zastosowanie i ograniczenie'],
        rows: [
          ['Domyślny `bridge` (`docker0`)', 'Prywatny `netns` + współdzielony L2 `docker0`', 'Tylko DNS hosta (BRAK nazw usług)', 'Wyłącznie starsze środowiska; unikaj na produkcji'],
          ['Most użytkownika (`bridge`)', 'Prywatny `netns` + izolowany L2 `br-*`', 'Wbudowany DNS `127.0.0.11` dla nazw/aliasów', 'Standard dla wielokontenerowych aplikacji Compose'],
          ['`--network host`', 'Współdzielony główny `netns` (bezpośrednio `eth0`)', 'Dziedziczy `/etc/resolv.conf` hosta', 'Zero narzutu NAT / demony BGP/CNI; brak izolacji portów'],
          ['`--network none`', 'Prywatny `netns` wyłącznie z `lo`', 'Brak', 'Zadania offline lub ręczne okablowanie CNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier ustawia `ufw deny 8080` (lub `iptables -A INPUT -p tcp --dport 8080 -j DROP`), a mimo to zewnętrzne skanery wciąż łączą się ze skonteneryzowaną aplikacją na porcie `8080`',
          causes: [
            'Docker dodał regułę `PREROUTING` `DNAT` na adres mostu kontenera (`172.17.0.2:80`) oraz `ACCEPT` w `FORWARD` (łańcuch `DOCKER`) — całkowicie omijając `INPUT`!'
          ],
          resolution: [
            'Wiąż wewnętrzne usługi jawnie z localhost (`-p 127.0.0.1:8080:80`) ORAZ wymuszaj listy dozwolonych adresów w `DOCKER-USER` z użyciem `-m conntrack --ctorigdstport 8080` (lub docelowego portu kontenera po DNAT).'
          ]
        },
        {
          symptom: 'Kontenery w sieci użytkownika rozwiązują swoje nazwy przez `127.0.0.11`, ale nie mogą rozwiązać wewnętrznych domen `*.corp.example`, mimo że `systemd-resolved` działa na hoście',
          causes: [
            '`/etc/resolv.conf` hosta wskazuje na `127.0.0.53` (lokalny stub `systemd-resolved`). Ponieważ `127.0.0.53` wewnątrz `netns` kontenera oznacza sam kontener, Docker przełącza się na publiczny `8.8.8.8`, który nie zna korporacyjnych stref split-DNS!'
          ],
          resolution: [
            'Skonfiguruj jawne osiągalne adresy korporacyjnych serwerów DNS w `/etc/docker/daemon.json` (`"dns": ["10.10.0.53", "10.10.0.54"]`) lub podepnij `systemd-resolved` pod bramę IP `docker0`/mostu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dodanie reguły `DROP` w łańcuchu `INPUT` hosta Linux nie blokuje ruchu z zewnątrz do kontenera Docker opublikowanego przez `-p 8080:80`?',
          a: 'Docker mapuje `-p 8080:80` regułą `PREROUTING` `DNAT` przed podjęciem decyzji routingu przez jądro. Ponieważ docelowy adres IP zmienia się z IP karty NIC hosta na prywatny adres IP kontenera w moście (`172.18.0.5`), jądro Linux kieruje pakiet do łańcucha **`FORWARD`** (`DOCKER-USER` -> `DOCKER`) zamiast `INPUT`. Przechwycą go wyłącznie reguły w `PREROUTING` `raw` lub `FORWARD` (`DOCKER-USER`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak w rzeczywistości działa wbudowany Docker DNS `127.0.0.11` wewnątrz przestrzeni nazw kontenera, skoro nic w kontenerze nie nasłuchuje na porcie 53?',
          a: 'Docker zakłada dwie wewnętrzne reguły NAT `iptables` w prywatnym `netns` kontenera (`DOCKER_OUTPUT` i `DOCKER_POSTROUTING`) za każdym razem, gdy kontener dołącza do sieci użytkownika. Zapytania kierowane na `127.0.0.11:53` są tłumaczone przez DNAT na wysoki port efemeryczny obsługiwany przez demona `dockerd` poprzez gniazdo między przestrzeniami nazw, który lokalnie rozwiązuje aliasy kontenerów lub przekazuje zapytania zewnętrzne wyżej.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowie bezpieczeństwa korporacyjnego wyłączają `userland-proxy` (`"userland-proxy": false`) w `/etc/docker/daemon.json`?',
          a: 'Domyślnie Docker uruchamia osobny proces `docker-proxy` w przestrzeni użytkownika dla każdej opublikowanej pary port-protokół — marnując pamięć RAM/deskryptory przy dużych zakresach portów oraz maskując prawdziwe źródłowe IP klienta adresem `172.17.0.1`, gdy proxy zastępuje `DNAT` jądra. Wyłączenie go wymusza w 100% szybki `PREROUTING` DNAT w jądrze + tryb `hairpin` mostu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: sprawdzenie ominięcia INPUT przez Docker DNAT, zabezpieczenie w DOCKER-USER i śledzenie 127.0.0.11',
        objectives: [
          'Zweryfikować, dlaczego `DOCKER-USER` przechwytuje publikowane porty przed `DOCKER`, podczas gdy `INPUT` je pomija.',
          'Zbadać reguły NAT `DOCKER_OUTPUT` wewnątrz `netns` kontenera przez `nsenter`.'
        ],
        steps: [
          'Utwórz most użytkownika Docker `app-net` i uruchom dwa lekkie kontenery (`web`, `client`) wystawiające `-p 8080:80`.',
          'Użyj `nsenter -t <PID> -n iptables-save -t nat` na `client`, aby zobaczyć reguły DNAT dla `127.0.0.11:53`.',
          'Przetestuj blokadę w łańcuchu `INPUT` hosta na porcie `8080` (potwierdzając wyciek przez `FORWARD`), następnie odetnij nieautoryzowane źródła w `DOCKER-USER` i wycofaj przez `iptables -F DOCKER-USER && iptables -A DOCKER-USER -j RETURN`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 10: cn-container-overlay-ns-ew-flows
  // =========================================================================
  regTopic(
    'cn-container-overlay-ns-ew-flows',
    {
      title: 'Контейнерний оверлей VXLAN проти маршрутизованих macvlan/ipvlan та потоки North-South проти East-West',
      designBrief: 'Порівняйте багатохостовий оверлей VXLAN та інтегровані з андерлеєм драйвери macvlan і ipvlan (L2/L3/L3S), усуньте ізоляцію хост-контейнер для macvlan через macvlan shim і простежте вхід North-South проти потоків East-West.',
      overview: 'Коли контейнери виростають за межі одного хоста або мають напряму інтегруватися з фізичними VLAN ЦОД і NGFW без NAT, архітектори обирають між **оверлеями VXLAN** (ізольованими віртуальними мережами L2/L3 із накладними витратами 50 байтів) та **драйверами андерлею (`macvlan` проти `ipvlan`)**, що виставляють контейнери прямо в підмережі фізичного NIC. Кожен вибір докорінно змінює масштабування MAC-таблиць на комутаторах ToR, сумісність із promiscuous-режимом гіпервізорів і проходження хуків ядра для потоків North-South та East-West.',
      keyConcepts: [
        {
          term: 'Оверлей VXLAN (Swarm / CNI): інкапсуляція East-West',
          detail: 'Багатохостові оверлей-драйвери будують `overlay` міст (`br0`) + VXLAN VTEP (`UDP/4789` або `UDP/8472`) у виділеному оверлейному просторі імен на кожному хості. Пакети East-West між Container A (Host 1) та Container B (Host 2) загортаються в Outer MAC + Outer IP (`Host1 -> Host2`) + UDP/4789 + VXLAN VNI (`24-bit`), проходячи будь-яку IP-фабрику ціною зменшення внутрішнього MTU на `50 байтів` (`1450B` на `1500B` андерлеї).'
        },
        {
          term: 'Драйвер `macvlan` і правило ізоляції хоста від контейнера',
          detail: '`macvlan` призначає кожному контейнеру унікальну MAC-адресу безпосередньо на фізичному батьківському NIC (`eth0` або `eth0.120`), роблячи контейнери видимими як окремі фізичні сервери на комутаторі ToR без затримок моста чи NAT. **Критичне обмеження ядра**: сам хост Linux НЕ МОЖЕ напряму спілкуватися з дочірніми контейнерами `macvlan`, що сидять на його `eth0`, бо NIC обходить стек хоста! Лікується створенням хостового шім-інтерфейсу (`ip link add macvlan-host link eth0 type macvlan mode bridge`) і переведенням маршруту діапазону туди.'
        },
        {
          term: '`ipvlan` (L2 проти L3/L3S) для середовищ із жорстким лімітом MAC і хмар',
          detail: 'На відміну від `macvlan`, **`ipvlan`** ділить **одну точну MAC-адресу батьківського NIC** між УСІМА контейнерами — виключаючи переповнення CAM-таблиць ToR і проходячи перевірки антиспуфінгу MAC у VMware/AWS/Azure, які блокують `macvlan`! У **`ipvlan L2`** контейнери комутуються в межах однієї підмережі; у **`ipvlan L3`** хост маршрутизує підмережі без L2 ARP/broadcast (увага: `ipvlan L3` оминає хуки `netfilter`, тоді як **`ipvlan L3S`** зберігає перевірку `iptables`/`nftables` хоста!).'
        },
        {
          term: 'Шляхи трафіку North-South проти East-West',
          detail: 'Потоки North-South входять і виходять із хоста через зовнішні LoadBalancer, DNAT/SNAT на хостовому `eth0` (`docker_gwbridge` у Swarm overlay) або фізичні VLAN-шлюзи. Потоки East-West лишаються всередині кластерного оверлею (`vxlan` VNI) чи L3-андерлею (`ipvlan L3` / CNI BGP), минаючи периметровий SNAT, щоб бекенд-сервіси бачили реальні IP контейнерів.'
        }
      ],
      architectureDetails: [
        'Пастка сумісності з гіпервізорами та хмарами (`macvlan` проти `ipvlan`): VMware vSwitch (без Promiscuous Mode / Forged Transmits), port-security OpenStack і віртуальні NIC в AWS/Azure відкидають кадри з невідомими вторинними MAC-адресами — повністю ламаючи `macvlan`! У віртуалізованих/хмарних середовищах використовуйте `ipvlan` (що ділить єдиний дозволений MAC vNIC із вторинними IP) або оверлеї VXLAN, залишаючи `macvlan` для bare-metal транків.',
        'Перевірка MTU та фрагментації між оверлеєм і андерлеєм: при поєднанні контейнерів `overlay` VXLAN (`1450B`) із хостовими `macvlan`/`ipvlan` (`1500B` або `9000B`) обов’язково узгоджуйте `docker network create --opt com.docker.network.driver.mtu=1450` (або CNI MTU) із зовнішнім андерлеєм мінус 50B (або 70B для IPv6) та перевіряйте стабільність VXLAN TX/RX checksum offload у `ethtool -k`.',
        'Передумови та попередження про операційний ризик: підключення `macvlan`-контейнерів прямо до корпоративної VLAN з активним сервером DHCP або без статичного IPAM провокує конфлікти IP із робочими станціями/серверами! Більше того, додаючи хостовий `macvlan-host` shim на віддаленому SSH-сервері, переносьте туди ЛИШЕ контейнерний діапазон (`--ip-range`), бо перенесення всього підмережевого маршруту з `eth0` миттєво розірве SSH-керування.',
        'Детермінований відкат: тримайте діапазони `macvlan`/`ipvlan` жорстко вирізаними в NetBox/IPAM поза пулами DHCP. Щоб відкотити `macvlan-host` shim без обриву `eth0`, видаліть ЛИШЕ сам шім (`ip link del macvlan-host`) і переконайтеся, що `ip route show` зберіг основну підмережу та шлюз `eth0`.'
      ],
      cliTitles: [
        'Створення андерлей-мережі macvlan + обхідний маршрут host-shim та порівняння з ipvlan L3S',
        'Трасування East-West VXLAN-інкапсуляції проти North-South входу на хостах із оверлеєм'
      ],
      expected: 'Simulated evidence (offline lab model): до додавання `macvlan-shim` ping із хоста Docker до `10.120.0.193` завершується тайм-аутом, тоді як зовнішні хости в VLAN `120` досягають `.193` напряму з його унікальним MAC у CAM-таблицях комутатора. Після додавання `macvlan-shim` + `/26` маршруту ping із хоста до контейнера проходить чисто; у `corp-ipvlan-l3s` усі контейнери ділять єдиний MAC `eth0`, зберігаючи незалежні L3-маршрути.',
      comparisonTable: {
        title: 'Порівняння багатохостових / андерлейних драйверів контейнерів',
        headers: ['Драйвер', 'Унікальний MAC на контейнер?', 'Працює в хмарі / vSwitch?', 'Витрати MTU андерлею', 'Підтримка Netfilter'],
        rows: [
          ['VXLAN `overlay`', 'Віртуальний L2 усередині VXLAN', 'Так (лише IP UDP/4789)', '50 байтів (`1450B` на `1500B`)', 'Повна (`docker_gwbridge` N-S NAT)'],
          ['`macvlan` (`bridge`)', 'Так (1 MAC на контейнер)', 'Ні (потребує promiscuous/forged TX)', '0 байтів (`1500B` нативно)', 'Обходиться (`macvlan` минає стек хоста)'],
          ['`ipvlan` (`l2` / `l3`)', 'Ні (ділить MAC батьківського NIC)', 'Так (проходить port-security)', '0 байтів (`1500B` нативно)', '`l3` обходить; `l3s` зберігає `netfilter`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Контейнери в мережі `macvlan` бездоганно спілкуються із зовнішніми маршрутизаторами й фізичними серверами в LAN, але провалюють 100% health-checks або API-викликів із власного Linux-хоста',
          causes: [
            'Ядро Linux навмисно блокує пряму взаємодію між хостом і `macvlan` на одному батьківському інтерфейсі (`eth0`) задля дотримання L2-ізоляції.'
          ],
          resolution: [
            'Створіть на хості інтерфейс-прокладку `macvlan` у режимі `bridge` (`macvlan-shim`), прив’язану до того ж батьківського інтерфейсу (`eth0.120`), задайте `/32` IP та спрямуйте префікс `--ip-range` контейнерів (`/26`) через `macvlan-shim`.'
          ]
        },
        {
          symptom: 'Розгортання `macvlan`-контейнерів усередині VMware ESXi VM працює локально на хості, але жоден пакет не доходить до фізичного шлюзу ToR',
          causes: [
            'Віртуальна порт-група ESXi типово блокує `Promiscuous Mode` і `Forged Transmits`, відкидаючи кадри з віртуальними MAC-адресами контейнерів.'
          ],
          resolution: [
            'Переключіться з `macvlan` на `ipvlan` (`l2` або `l3s`, що шле всі пакети з дозволеною основною MAC-адресою VM) або використайте VXLAN overlay / маршрутизований CNI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зовнішні хости одразу бачать `macvlan`-контейнер, тоді як сам Docker-хост не може його пінгувати, і як це чисто виправити?',
          a: 'За архітектурою ядра `macvlan` перехоплює трафік на шляху RX/TX фізичного NIC нижче IP-стека хоста, забороняючи прямий зворотний цикл між батьківським NIC і підінтерфейсами `macvlan`. Створення на хості вторинного інтерфейсу `macvlan` у режимі `bridge` (`macvlan-shim`) і маршрутизація `--ip-range` контейнерів через цей shim дає змогу хосту локально комутуватися з кожним контейнером на тому самому батьківському NIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому при прямій інтеграції контейнерів у корпоративну мережу `ipvlan` (`l3s`) працює у VMware vSphere та хмарних VPC там, де `macvlan` зазнає невдачі?',
          a: '`macvlan` породжує нову MAC-адресу для кожного контейнера, що викликає скидання `Forged Transmits` / port-security на vSwitch гіпервізорів і переповнює таблиці MAC CAM на фізичних ToR-комутаторах. `ipvlan` перевикористовує одну MAC-адресу батьківського NIC для всіх контейнерів, а режим `l3s` маршрутизує на L3 без широкомовних штормів, зберігаючи фільтрацію Linux `netfilter` (`iptables`/`nftables`).',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте шлях North-South у VXLAN-оверлей сервісі Docker Swarm проти його шляху East-West.',
          a: 'Трафік East-West між контейнерами проходить виділений простір імен оверлею й інкапсулюється напряму між хостами поверх `UDP/4789` (`VXLAN`) із приватними IP оверлею `10.0.x.x` без NAT. Зовнішній трафік North-South входить через фізичний NIC хоста, проходить IPVS-сітку `ingress` Swarm або `docker_gwbridge` NAT/MASQUERADE у кореневому просторі імен хоста й заходить/виходить із контейнера через другий мостовий інтерфейс `eth1`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: демонстрація ізоляції хоста в macvlan та вирішення через хостовий міст-shim',
        objectives: [
          'Побачити успішний зв’язок `macvlan`-контейнера з LAN проти відмови зв’язку хоста з контейнером.',
          'Перевірити відновлення маршрутизації через `macvlan-shim` і порівняти зі спільним MAC у `ipvlan`.'
        ],
        steps: [
          'На одноразовій VM Linux із додатковим тестовим інтерфейсом `eth1` створіть мережу `macvlan` і запустіть контейнер `mv-test`.',
          'Переконайтеся, що `ping` із хоста на `mv-test` падає з Destination Host Unreachable, тоді як сусідній пір у тому ж L2-сегменті досягає `mv-test`.',
          'Додайте `macvlan-shim` (`mode bridge`) + хостовий маршрут `/26`, підтвердьте миттєвий успіх `ping` із хоста і видаліть тестовий shim та мережу.'
        ]
      }
    },
    {
      title: 'Nakładka kontenerowa VXLAN vs routowane macvlan/ipvlan oraz przepływy North-South vs East-West',
      designBrief: 'Porównaj wielohostową nakładkę VXLAN ze sterownikami macvlan i ipvlan (L2/L3/L3S) zintegrowanymi z warstwą underlay, rozwiąż izolację host-kontener w macvlan przez macvlan shim i prześledź ruch North-South vs East-West.',
      overview: 'Gdy kontenery wyrastają poza jednego hosta lub muszą integrować się bezpośrednio z fizycznymi VLAN-ami centrum danych i zaporami NGFW bez NAT, architekci wybierają między **nakładkami VXLAN** (odseparowane sieci wirtualne L2/L3 z narzutem 50 bajtów) a **sterownikami warstwy underlay (`macvlan` vs `ipvlan`)** wystawiającymi kontenery wprost w podsieciach fizycznego NIC. Każdy wybór radykalnie zmienia skalowanie tablic MAC na przełącznikach ToR, zgodność z trybem promiscuous hiperwizorów oraz przechodzenie punktów jądra dla przepływów North-South i East-West.',
      keyConcepts: [
        {
          term: 'Nakładka VXLAN (Swarm / CNI): enkapsulacja East-West',
          detail: 'Wielohostowe sterowniki overlay tworzą most `overlay` (`br0`) + VXLAN VTEP (`UDP/4789` lub `UDP/8472`) w wydzielonej przestrzeni nazw nakładki na każdym hoście. Pakiety East-West między Container A (Host 1) i Container B (Host 2) są opakowywane w Outer MAC + Outer IP (`Host1 -> Host2`) + UDP/4789 + VXLAN VNI (`24-bit`), pokonując dowolną sieć IP kosztem obcięcia wewnętrznego MTU o `50 bajtów` (`1450B` przy `1500B` underlay).'
        },
        {
          term: 'Sterownik `macvlan` i reguła izolacji hosta od kontenera',
          detail: '`macvlan` przypisuje każdemu kontenerowi unikalny adres MAC bezpośrednio na fizycznej karcie nadrzędnej (`eth0` lub `eth0.120`), dzięki czemu kontenery wyglądają jak serwery fizyczne na przełączniku ToR bez opóźnień mostu czy NAT. **Krytyczne ograniczenie jądra**: host Linux NIE MOŻE komunikować się bezpośrednio z podrzędnymi kontenerami `macvlan` na tym samym `eth0`, bo karta omija stos hosta! Napraw to dodając interfejs pomocniczy na hoście (`ip link add macvlan-host link eth0 type macvlan mode bridge`) i przenosząc tam trasę zakresu.'
        },
        {
          term: '`ipvlan` (L2 vs L3/L3S) dla środowisk chmurowych i z limitem MAC',
          detail: 'W przeciwieństwie do `macvlan`, **`ipvlan`** współdzieli **dokładnie jeden adres MAC karty nadrzędnej** między WSZYSTKIMI kontenerami — eliminując przepełnienie tablic CAM przełączników ToR i przechodząc kontrole antyspoofingowe MAC w VMware/AWS/Azure blokujące `macvlan`! W **`ipvlan L2`** kontenery komunikują się w jednej podsieci; w **`ipvlan L3`** host trasuje podsieci bez L2 ARP/broadcastów (uwaga: `ipvlan L3` omija punkty `netfilter`, podczas gdy **`ipvlan L3S`** zachowuje ocenę `iptables`/`nftables` hosta!).'
        },
        {
          term: 'Ścieżki ruchu North-South vs East-West',
          detail: 'Przepływy North-South wchodzą/wychodzą przez zewnętrzne LoadBalancery, DNAT/SNAT na `eth0` hosta (`docker_gwbridge` w Swarm overlay) lub fizyczne bramy VLAN. Przepływy East-West pozostają wewnątrz nakładki klastra (`vxlan` VNI) lub L3 underlay (`ipvlan L3` / CNI BGP), omijając brzegowy SNAT, dzięki czemu usługi backendowe widzą prawdziwe źródłowe IP kontenerów.'
        }
      ],
      architectureDetails: [
        'Pułapka zgodności z hiperwizorami i chmurą (`macvlan` vs `ipvlan`): VMware vSwitch (bez Promiscuous Mode / Forged Transmits), port-security OpenStack oraz wirtualne karty AWS/Azure odrzucają ramki z nieznanych wtórnych adresów MAC — całkowicie blokując `macvlan`! W środowiskach wirtualnych i chmurowych stosuj `ipvlan` (dzielący jedyny dozwolony MAC karty vNIC dla dodatkowych IP) lub nakładki VXLAN, rezerwując `macvlan` dla trunków bare-metal.',
        'Kontrola MTU i fragmentacji między nakładką a underlay: przy mieszaniu kontenerów `overlay` VXLAN (`1450B`) z hostowymi `macvlan`/`ipvlan` (`1500B` lub `9000B`) upewnij się, że `docker network create --opt com.docker.network.driver.mtu=1450` (lub CNI MTU) odpowiada warstwie underlay minus 50B (lub 70B w IPv6), i sprawdzaj stabilność VXLAN TX/RX checksum offload w `ethtool -k`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wpinanie kontenerów `macvlan` wprost do firmowego VLAN-u z aktywnym serwerem DHCP lub bez statycznego IPAM wywoła konflikty IP ze stacjami roboczymi/serwerami! Ponadto dodając interfejs `macvlan-host` shim na zdalnym serwerze SSH, kieruj na niego WYŁĄCZNIE zakres kontenerów (`--ip-range`), bo przeniesienie trasy całej podsieci z `eth0` natychmiast zerwie sesję zarządzania.',
        'Deterministyczny rollback: utrzymuj zakresy `macvlan`/`ipvlan` ściśle wydzielone w NetBox/IPAM poza pulami DHCP. Aby cofnąć `macvlan-host` shim bez utraty `eth0`, usuń WYŁĄCZNIE interfejs shim (`ip link del macvlan-host`) i potwierdź w `ip route show` obecność nienaruszonej podsieci oraz bramy na `eth0`.'
      ],
      cliTitles: [
        'Tworzenie sieci underlay macvlan + obejście trasą host-shim oraz porównanie z ipvlan L3S',
        'Śledzenie enkapsulacji VXLAN East-West vs ruchu przychodzącego North-South na hostach overlay'
      ],
      expected: 'Simulated evidence (offline lab model): przed dodaniem `macvlan-shim` ping z hosta Docker do `10.120.0.193` wygasa, podczas gdy zewnętrzne hosty w VLAN `120` osiągają `.193` bezpośrednio z jego unikalnym MAC w tablicach CAM przełącznika. Po dodaniu `macvlan-shim` + trasy `/26` ping z hosta do kontenera działa bezbłędnie; w `corp-ipvlan-l3s` wszystkie kontenery dzielą jeden MAC `eth0`, zachowując niezależne trasy L3.',
      comparisonTable: {
        title: 'Porównanie wielohostowych / underlayowych sterowników kontenerów',
        headers: ['Sterownik', 'Unikalny MAC per kontener?', 'Działa w chmurze / vSwitch?', 'Narzut MTU warstwy underlay', 'Wsparcie Netfilter'],
        rows: [
          ['VXLAN `overlay`', 'Wirtualne L2 wewnątrz VXLAN', 'Tak (tylko IP UDP/4789)', '50 bajtów (`1450B` na `1500B`)', 'Pełne (`docker_gwbridge` N-S NAT)'],
          ['`macvlan` (`bridge`)', 'Tak (1 MAC na kontener)', 'Nie (wymaga promiscuous/forged TX)', '0 bajtów (`1500B` natywnie)', 'Pominięte (`macvlan` omija stos hosta)'],
          ['`ipvlan` (`l2` / `l3`)', 'Nie (dzieli MAC karty nadrzędnej)', 'Tak (przechodzi port-security)', '0 bajtów (`1500B` natywnie)', '`l3` omija; `l3s` zachowuje `netfilter`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kontenery w sieci `macvlan` komunikują się czysto z zewnętrznymi routerami i serwerami w LAN, lecz nie przechodzą 100% testów zdrowia czy wywołań API inicjowanych z własnego hosta Linux',
          causes: [
            'Jądro Linux celowo blokuje bezpośrednią komunikację host-do-macvlan na tym samym interfejsie nadrzędnym (`eth0`) w celu zachowania izolacji L2 hairpin.'
          ],
          resolution: [
            'Utwórz na hoście interfejs pomocniczy `macvlan` w trybie `bridge` (`macvlan-shim`) powiązany z tym samym interfejsem nadrzędnym (`eth0.120`), nadaj mu adres `/32` i skieruj prefiks `--ip-range` kontenerów (`/26`) na `macvlan-shim`.'
          ]
        },
        {
          symptom: 'Wdrożenie kontenerów `macvlan` wewnątrz maszyny VMware ESXi działa lokalnie na hoście, ale żaden pakiet nie dociera do fizycznej bramy ToR',
          causes: [
            'Wirtualna grupa portów ESXi domyślnie blokuje `Promiscuous Mode` oraz `Forged Transmits`, odrzucając ramki nadawane z wirtualnych adresów MAC kontenerów.'
          ],
          resolution: [
            'Przejdź z `macvlan` na `ipvlan` (`l2` lub `l3s`, który nadaje wszystkie pakiety kontenerów z autoryzowanym głównym adresem MAC maszyny VM) albo użyj nakładki VXLAN / routowanego CNI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego hosty zewnętrzne natychmiast osiągają kontener `macvlan`, podczas gdy host Docker uruchamiający ten kontener nie może go spingować, i jak to czysto naprawić?',
          a: 'Zgodnie z projektem jądra `macvlan` podpina się bezpośrednio pod ścieżkę RX/TX fizycznej karty NIC poniżej stosu IP hosta, zabraniając bezpośredniej pętli między kartą nadrzędną a podinterfejsami `macvlan`. Utworzenie po stronie hosta drugiego interfejsu `macvlan` w trybie `bridge` (`macvlan-shim`) oraz skierowanie trasy podsieci `--ip-range` kontenerów na ten shim pozwala hostowi mostkować wewnętrznie do każdego kontenera na tej samej karcie nadrzędnej.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przy bezpośrednim wpinaniu kontenerów do sieci korporacyjnej `ipvlan` (`l3s`) działa w VMware vSphere oraz chmurowych VPC tam, gdzie `macvlan` zawodzi?',
          a: '`macvlan` generuje nowy adres MAC dla każdego kontenera, wywołując odrzucenia `Forged Transmits` / port-security na vSwitchach hiperwizorów i przepełniając tablice CAM przełączników ToR w dużej skali. `ipvlan` współdzieli jeden adres MAC nadrzędnej karty NIC między wszystkimi kontenerami, a tryb `l3s` trasuje w warstwie L3 bez burz broadcastowych i zachowuje inspekcję `netfilter` (`iptables`/`nftables`) w Linux.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj ścieżkę North-South w usłudze nakładki VXLAN Docker Swarm z jej ścieżką East-West.',
          a: 'Ruch East-West kontener-do-kontenera przechodzi dedykowaną przestrzeń nazw nakładki i enkapsuluje się bezpośrednio między hostami przez `UDP/4789` (`VXLAN`) z prywatnymi adresami `10.0.x.x` bez NAT. Zewnętrzny ruch North-South trafia na fizyczną kartę NIC hosta, przechodzi sieć IPVS `ingress` Swarm lub `docker_gwbridge` NAT/MASQUERADE w głównej przestrzeni nazw hosta i wchodzi/wychodzi z kontenera przez drugi interfejs mostkowy `eth1`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: demonstracja izolacji hosta w macvlan i rozwiązanie mostkiem-shim na hoście',
        objectives: [
          'Zaobserwować poprawną łączność `macvlan` kontener-LAN vs brak łączności host-kontener.',
          'Potwierdzić przywrócenie routingu przez `macvlan-shim` oraz porównać ze współdzielonym MAC w `ipvlan`.'
        ],
        steps: [
          'Na jednorazowej maszynie VM Linux z drugim interfejsem testowym `eth1` utwórz sieć `macvlan` i uruchom kontener `mv-test`.',
          'Potwierdź, że `ping` z hosta do `mv-test` zawodzi błędem Destination Host Unreachable, gdy sąsiedni host w tej samej domenie L2 osiąga `mv-test`.',
          'Dodaj `macvlan-shim` (`mode bridge`) + trasę `/26` na hoście, zweryfikuj natychmiastowy sukces `ping` z hosta i posprzątaj shim oraz sieć.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 11: cn-k8s-pod-node-ipam-routing
  // =========================================================================
  regTopic(
    'cn-k8s-pod-node-ipam-routing',
    {
      title: 'Kubernetes Pod/Node IPAM, виділення host-local/cluster-cidr, вичерпання /24 і маршрутизація вузлів',
      designBrief: 'Виконуйте математику ємності cluster-cidr проти node-cidr-mask-size, діагностуйте тихі збої CreateContainerError через вичерпання /24 PodCIDR або витік файлів оренди host-local і перевіряйте маршрутизацію node.spec.podCIDR у kube-controller-manager.',
      overview: 'Ще до того, як перший пакет перетне CNI Kubernetes, **IPAM (IP Address Management)** має виділити неперетинні підмережі Pod на кожен вузол (`Node.spec.podCIDR`) із супернету кластера (`--cluster-cidr`), призначити IP окремим Pod через `host-local` або CNI-керований IPAM (`cluster-pool`, `Calico IPBlock`, `AWS VPC CNI`) та встановити міжвузлові маршрути чи записи тунельного FDB. Помилка в розрахунку `--node-cidr-mask-size` у перший день заганяє бойовий кластер у стелю на 64 чи 256 вузлах — або залишає Pod у `ContainerCreating` із `failed to allocate for range 0: no IP addresses available`, навіть коли по кластеру вільно 70% IP!',
      keyConcepts: [
        {
          term: 'Математика ємності `cluster-cidr` проти `node-cidr-mask-size`',
          detail: 'Контролер Node IPAM у `kube-controller-manager` нарізає `--cluster-cidr` (напр., `10.244.0.0/16` = 65 536 IP) на блоки за розміром `--node-cidr-mask-size` (типово `/24` = 254 придатних IP Pod на вузол). При `/24` супернет `/16` вміщує **максимум 256 вузлів** — навіть якщо на кожному працює лише 30 Pod! Зменшення `--node-cidr-mask-size` до `/25` подвоює межу вузлів до `512` (126 IP/вузол), ідеально підходячи до типового `maxPods: 110` у kubelet.'
        },
        {
          term: 'Незмінність `Node.spec.podCIDR` і відокремлення `service-cluster-ip-range`',
          detail: 'Щойно `kube-controller-manager` записує `spec.podCIDR` в об’єкт `Node`, це поле стає **незмінним** на весь життєвий цикл вузла! Зміна `--cluster-cidr` у живому кластері НЕ перенумеровує наявні вузли — їх потрібно дренувати, видалити з API і приєднати наново. Також переконайтеся, що `PodCIDR`, `ServiceCIDR` (`10.96.0.0/12`), `Node/VPC CIDR` і корпоративні VPN НІКОЛИ не перетинаються.'
        },
        {
          term: 'Витоки `host-local` IPAM проти динамічного позичання блоків (`Calico` / `Cilium`)',
          detail: 'Простий `host-local` IPAM зберігає оренди як порожні файли в `/var/lib/cni/networks/<cni-name>/<ip>` на диску кожного вузла. Жорстке вимкнення живлення чи збій `kubelet` можуть залишати «завислі» файли-сироти, доки `/24` чи `/26` не вичерпається (`ContainerCreating`). Промислові CNI на кшталт Cilium (`cluster-pool`) і Calico (`IPPool` динамічні блоки `/26`) керують кількома блоками та дозволяють вузлам **позичати** IP з іншого блоку без марнування цілих `/24`.'
        },
        {
          term: 'Хмарний VPC CNI (`AWS EKS` ENI Prefix Delegation) проти оверлейного IPAM',
          detail: 'На відміну від оверлейних CNI з приватними `10.244.0.0/16`, хмарні VPC CNI (`aws-node`, `Azure CNI`) роздають Pod **реальні маршрутизовані IP з VPC**! Вичерпання `/24` підмережі VPC миттєво зупиняє Autoscaler і запуск Pod — що вирішується вторинними не-RFC1918 блоками CGNAT `100.64.0.0/10` у VPC і **делегуванням префіксів ENI `/28`** (16 IP Pod на один слот ENI замість 1).'
        }
      ],
      architectureDetails: [
        'Як маршрутизація вузлів прокладає `Node.spec.podCIDR` між вузлами: у `kubenet` / `host-gw` / нативному Cilium (`auto-direct-node-routes`) кожен вузол відстежує об’єкти `Node` (або CRD `CiliumNode`) і додає ядерний маршрут `<remote_podCIDR> via <remote_node_internalIP> dev eth0`. У L3-маршрутизованих стійках, де вузли сидять у різних leaf VLAN, `kubenet` не працює, бо `via <remote_node_IP>` не є L2-суміжним — потрібен піринг ToR BGP (`Cilium BGP` / `Calico BIRD`) або інкапсуляція VXLAN/Geneve.',
        'Dual-Stack IPv4 + IPv6 IPAM (масив `podCIDRs`): Kubernetes dual-stack виділяє масив (`node.spec.podCIDRs: ["10.244.1.0/24", "2001:db8:42:1::/64"]`) із `--node-cidr-mask-size-ipv4=24` та `--node-cidr-mask-size-ipv6=64`. Зверніть увагу: IPv6-маска Pod на вузол не може відрізнятися від кластерної маски IPv6 більш ніж на `16` бітів (наприклад, кластер `/48` -> вузол `/64` = `65,536` вузлів!).',
        'Передумови та попередження про операційний ризик: ніколи не змінюйте `--cluster-cidr` або `--node-cidr-mask-size` на `kube-controller-manager` на живому кластері, очікуючи безшовної міграції: старі вузли збережуть старі `podCIDR`, а нові отримають інші, що поламає маски тунелів/BGP при конфлікті режимів CNI IPAM (`kubernetes` проти `cluster-pool`). Завжди фіксуйте `PodCIDR`, `ServiceCIDR` і корпоративні маршрути в NetBox перед ініціалізацією кластера.',
        'Детермінований відкат: при зміні діапазонів вузла або відновленні після витоку файлів `host-local` у `/var/lib/cni/networks/`: виконайте `kubectl drain <node> --ignore-daemonsets --delete-emptydir-data`, переконайтеся, що всі Pod переїхали, приберіть осиротілі файли оренди без активних IP у `crictl pods` (або видаліть і перестворіть об’єкт `Node` при зміні CIDR) і поверніть вузол (`uncordon`) лише після перевірки виділення IP новим Pod.'
      ],
      cliTitles: [
        'Аудит розподілу PodCIDR по вузлах, завантаження та файлів оренди host-local IPAM',
        'Офлайн-калькулятор ємності й вичерпання Pod/Node IPAM на Python (лише Stdlib)'
      ],
      expected: 'Simulated evidence (offline lab model): `audit_k8s_ipam("10.244.0.0/16", 24, 110, 300)` повертає `FAIL_NODE_EXHAUSTION (need 300, max 256)`, тоді як `/25` вміщує `512` вузлів із `126` придатними IP на вузол (`>110 maxPods`). На живому вузлі `kubectl get nodes` однозначно зіставляє незмінний `POD_CIDR` кожного вузла із записами в `ip route show`.',
      comparisonTable: {
        title: 'Стратегії IPAM у Kubernetes і сценарії вичерпання',
        headers: ['Стратегія IPAM', 'Одиниця виділення', 'Висока щільність вузлів?', 'Типова відмова'],
        rows: [
          ['K8s `host-local` (`/24` на вузол)', 'Статична `/24` на Node', 'Слабо (обмежує `/16` до 256 вузлів)', 'Файли-сироти або вичерпання слотів вузлів'],
          ['Cilium `cluster-pool`', 'Гнучка `clusterPoolIPv4MaskSize`', 'Добре (`/25` або `/26` на вузол)', 'Перемикання з режиму `kubernetes` ламає IP живих Pod'],
          ['Calico IPAM (`blockSize: 26`)', 'Динамічні блоки `/26` (64 IP) + borrow', 'Відмінно (позичає між вузлами)', 'Позичання створює `/32` маршрути (ріст таблиць BGP!)'],
          ['AWS VPC CNI (`Prefix Delegation`)', 'Реальні префікси `/28` ENI у VPC', 'Висока (при великій VPC-підмережі)', 'Швидко вичерпує тісні `/24` підмережі VPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cluster Autoscaler успішно додає вузол №257 у кластер `10.244.0.0/16`, але новий вузол застрягає в `NotReady` (`NetworkPluginNotReady`), а `kube-controller-manager` логує `CIDRAllocator: failed to allocate cidr`',
          causes: [
            '`--node-cidr-mask-size=24` поділив `10.244.0.0/16` рівно на `256` блоків `/24` — усі слоти вузлів вичерпано, попри те, що кожен вузол тримає в середньому по ~25 Pod.'
          ],
          resolution: [
            'Короткостроково (для CNI-керованого IPAM Cilium/Calico): додайте вторинний Pod IPPool (`10.245.0.0/16`) або динамічні блоки `/26`.',
            'Для `kube-controller-manager` `kubernetes` IPAM: розгорніть новий кластер/пул вузлів із супернетом `/14`–`/15` або меншою маскою `--node-cidr-mask-size=25` та плавно мігруйте навантаження.'
          ]
        },
        {
          symptom: 'На воркерному вузлі працює лише `18` Pod із `110 maxPods`, але нові Pod застрягають у `ContainerCreating` із `failed to allocate for range 0: no IP addresses available in range set`',
          causes: [
            'Залишилися невивільнені файли оренди `host-local` у `/var/lib/cni/networks/` від попередніх аварійно завершених Pod, АБО вузол отримав тісний `/27` (`30` IP), де `Completed`/`Terminating` Pod усе ще тримають адреси.'
          ],
          resolution: [
            'Перевірте `kubectl get pods -A --field-selector spec.nodeName=<node>` (разом із `Succeeded`/`Terminating`) і звірте з `/var/lib/cni/networks/<cni>/`.',
            'Дренуйте вузол (`kubectl drain`), приберіть завислі неактивні файли оренди (або перезавантажте/перестворіть вузол) і зробіть `uncordon`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому кластер Kubernetes із `--cluster-cidr=10.244.0.0/16` і типовим `--node-cidr-mask-size=24` не може додати вузол №257, навіть якщо загалом у кластері менше 5 000 Pod?',
          a: 'Контролер Node IPAM виділяє цілий суміжний блок `--node-cidr-mask-size` виключно одному об’єкту `Node`, скільки б мало Pod на ньому не працювало. Поділ `/16` на шматки `/24` дає рівно `2^(24-16) = 256` блоків — тому вузол №257 не отримує `PodCIDR`, навіть якщо 90% адрес усередині цих `/24` порожні.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається з таблицями маршрутизації BGP на комутаторах ToR leaf, якщо Calico IPAM дозволяє міжвузлове позичання IP-блоків за `strictAffinity: false`?',
          a: 'У штатному режимі Calico виділяє по `/26` блоку на вузол, тож ToR отримують один чистий сумарний маршрут `/26` на вузол. Коли щільний вузол вичерпує свій `/26` і позичає окремі IP із чужого `/26` (`strictAffinity: false`), Calico анонсує через BGP специфічні `/32` маршрути хоста для позичених Pod — роздуваючи FIB комутаторів ToR і загрожуючи тривогами ліміту префіксів, якщо не задати `strictAffinity: true` чи більший блок.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому не можна просто оновити `--cluster-cidr` у `kube-controller-manager` на живому кластері, щоб перенумерувати наявні вузли?',
          a: '`Node.spec.podCIDR` є незмінним після першого призначення контролером IPAM, а запущені демони CNI й контейнери вже тримають `veth` IP та ядерні/тунельні маршрути на старому CIDR. Зміна `--cluster-cidr` створює розкол, де старі вузли лишаються на старих блоках, а нові отримують нові; безпечна зміна вимагає дренування й заміни вузлів або багатопулового CNI IPAM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: моделювання вичерпання PodCIDR на Python і трасування маршрутів PodCIDR вузла',
        objectives: [
          'Прогнати `audit_k8s_ipam` по супернету `/16` із масками вузла `/24`, `/25` і `/26` для виявлення точок зламу за вузлами та щільністю.',
          'Зіставити `podCIDR` із `kubectl get nodes -o wide` із записами `ip route show` на вузлі Linux.'
        ],
        steps: [
          'Запустіть скрипт `audit_k8s_ipam()` на Python stdlib, порівнюючи `10.244.0.0/16` із `node_mask` `24`, `25` і `26` для `300` вузлів та `110` maxPods.',
          'У багато-вузловій лабораторії kind/k3d витягніть `podCIDR` через `kubectl get nodes -o jsonpath` і знайдіть кожен CIDR у `ip route show` всередині вузла.',
          'Складіть правило політики IPAM, що забороняє перетин `PodCIDR`, `ServiceCIDR` і корпоративних блоків RFC 1918 WAN.'
        ]
      }
    },
    {
      title: 'Kubernetes Pod/Node IPAM, alokacja host-local/cluster-cidr, wyczerpanie /24 i routing węzłów',
      designBrief: 'Policz pojemność cluster-cidr względem node-cidr-mask-size, diagnozuj ciche błędy CreateContainerError wywołane wyczerpaniem /24 PodCIDR lub wyciekiem plików dzierżaw host-local i weryfikuj routing node.spec.podCIDR z kube-controller-manager.',
      overview: 'Zanim pierwszy pakiet przejdzie przez CNI Kubernetes, **IPAM (IP Address Management)** musi wydzielić rozłączne podsieci Podów na węzeł (`Node.spec.podCIDR`) z nadrzędnego bloku klastra (`--cluster-cidr`), przydzielić IP Podom przez `host-local` lub IPAM zarządzany przez CNI (`cluster-pool`, `Calico IPBlock`, `AWS VPC CNI`) oraz zainstalować trasy międzywęzłowe lub wpisy FDB tuneli. Błąd w wyliczeniu `--node-cidr-mask-size` pierwszego dnia zatrzymuje produkcyjny klaster na 64 lub 256 węzłach — albo blokuje Pody w `ContainerCreating` z komunikatem `failed to allocate for range 0: no IP addresses available`, mimo że w klastrze wolne jest 70% adresów IP!',
      keyConcepts: [
        {
          term: 'Matematyka pojemności `cluster-cidr` vs `node-cidr-mask-size`',
          detail: 'Kontroler Node IPAM w `kube-controller-manager` dzieli `--cluster-cidr` (np. `10.244.0.0/16` = 65 536 IP) na bloki per węzeł o rozmiarze `--node-cidr-mask-size` (domyślnie `/24` = 254 użyteczne IP Podów na węzeł). Przy `/24` sieć `/16` obsługuje **maksymalnie 256 węzłów** — nawet jeśli każdy węzeł uruchamia tylko 30 Podów! Zmiana `--node-cidr-mask-size` na `/25` podwaja pojemność węzłów do `512` (126 IP/węzeł), idealnie pasując do domyślnego `maxPods: 110` w kubelecie.'
        },
        {
          term: 'Niezmienność `Node.spec.podCIDR` i separacja `service-cluster-ip-range`',
          detail: 'Gdy `kube-controller-manager` zapisze `spec.podCIDR` w obiekcie `Node`, pole to staje się **niezmienne** na cały cykl życia węzła! Zmiana `--cluster-cidr` w działającym klastrze NIE przenumeruje istniejących węzłów — trzeba je zdrenować, usunąć z API i dołączyć ponownie. Dopilnuj też, aby `PodCIDR`, `ServiceCIDR` (`10.96.0.0/12`), `Node/VPC CIDR` i korporacyjne VPN NIGDY się nie nakładały.'
        },
        {
          term: 'Wycieki `host-local` IPAM vs dynamiczne pożyczanie bloków (`Calico` / `Cilium`)',
          detail: 'Prosty `host-local` IPAM śledzi dzierżawy jako puste pliki w `/var/lib/cni/networks/<cni-name>/<ip>` na lokalnym dysku węzła. Nagłe zaniki zasilania lub pętle restartów `kubelet` potrafią pozostawiać osierocone pliki dzierżaw, aż `/24` lub `/26` się wyczerpie (`ContainerCreating`). Zaawansowane CNI jak Cilium (`cluster-pool`) i Calico (`IPPool` dynamiczne bloki `/26`) przydzielają wiele bloków i pozwalają węzłom **pożyczać** IP z innego bloku bez marnowania całych podsieci `/24`.'
        },
        {
          term: 'Chmurowy VPC CNI (`AWS EKS` ENI Prefix Delegation) vs nakładkowy IPAM',
          detail: 'W odróżnieniu od CNI nakładkowych z prywatnym `10.244.0.0/16`, chmurowe VPC CNI (`aws-node`, `Azure CNI`) przydzielają Podom **prawdziwe trasowalne IP z VPC**! Wyczerpanie podsieci `/24` VPC natychmiast zatrzymuje Autoscaler/Pody — czemu zapobiega się wtórnymi blokami CGNAT `100.64.0.0/10` w VPC oraz **delegacją prefiksów ENI `/28`** (16 IP Podów na jedno gniazdo ENI zamiast 1).'
        }
      ],
      architectureDetails: [
        'Jak routing węzłów rozprowadza `Node.spec.podCIDR`: w `kubenet` / `host-gw` / natywnym Cilium (`auto-direct-node-routes`) każdy węzeł obserwuje obiekty `Node` (lub CRD `CiliumNode`) i instaluje w jądrze trasę `<remote_podCIDR> via <remote_node_internalIP> dev eth0`. W szafach routowanych L3, gdzie węzły siedzą w osobnych VLAN-ach leaf, `kubenet` zawodzi, bo `via <remote_node_IP>` nie jest osiągalne w L2 — wymagając peeru ToR BGP (`Cilium BGP` / `Calico BIRD`) lub enkapsulacji VXLAN/Geneve.',
        'Dual-Stack IPv4 + IPv6 IPAM (tablica `podCIDRs`): klaster dual-stack przydziela tablicę (`node.spec.podCIDRs: ["10.244.1.0/24", "2001:db8:42:1::/64"]`) z `--node-cidr-mask-size-ipv4=24` i `--node-cidr-mask-size-ipv6=64`. Uwaga: maska IPv6 Podów na węzeł może być większa od maski klastra IPv6 maksymalnie o `16` bitów (np. klaster `/48` -> węzeł `/64` = `65,536` węzłów!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zmieniaj `--cluster-cidr` ani `--node-cidr-mask-size` w `kube-controller-manager` w locie w żywym klastrze: obecne węzły zachowają stare `podCIDR`, a nowe dostaną inne, psując maski tuneli/BGP przy konflikcie trybów CNI IPAM (`kubernetes` vs `cluster-pool`). Zawsze zatwierdź rozłączność `PodCIDR`, `ServiceCIDR` i sieci firmowych w NetBox przed startem klastra.',
        'Deterministyczny rollback: podczas migracji CIDR węzłów lub naprawy wycieku plików `host-local` w `/var/lib/cni/networks/`: opróżnij węzeł (`kubectl drain <node> --ignore-daemonsets --delete-emptydir-data`), potwierdź przeniesienie wszystkich Podów, usuń osierocone pliki dzierżaw bez aktywnych IP w `crictl pods` (lub usuń i odtwórz obiekt `Node` przy zmianie CIDR) i odblokuj węzeł (`uncordon`) dopiero po teście przydziału IP nowego Poda.'
      ],
      cliTitles: [
        'Audyt przydziałów PodCIDR węzłów, zajętości oraz dzierżaw host-local IPAM',
        'Kalkulator pojemności i wyczerpania Pod/Node IPAM offline w Pythonie (wyłącznie Stdlib)'
      ],
      expected: 'Simulated evidence (offline lab model): `audit_k8s_ipam("10.244.0.0/16", 24, 110, 300)` zwraca `FAIL_NODE_EXHAUSTION (need 300, max 256)`, natomiast `/25` mieści `512` węzłów po `126` użytecznych IP Poda na węzeł (`>110 maxPods`). Na działającym węźle `kubectl get nodes` odwzorowuje niezmienny `POD_CIDR` każdego węzła wprost w `ip route show`.',
      comparisonTable: {
        title: 'Tryby IPAM w Kubernetes i scenariusze wyczerpania',
        headers: ['Strategia IPAM', 'Jednostka alokacji', 'Wysoka gęstość węzłów?', 'Klasyczny błąd'],
        rows: [
          ['K8s `host-local` (`/24` na węzeł)', 'Statyczna `/24` per Node', 'Słaba (limit `/16` na 256 węzłach)', 'Osierocone pliki dzierżaw lub limit liczby węzłów'],
          ['Cilium `cluster-pool`', 'Konfigurowalna `clusterPoolIPv4MaskSize`', 'Dobra (`/25` lub `/26` na węzeł)', 'Zmiana z trybu `kubernetes` psuje IP działających Podów'],
          ['Calico IPAM (`blockSize: 26`)', 'Dynamiczne bloki `/26` (64 IP) + borrow', 'Świetna (pożycza między węzłami)', 'Pożyczanie tworzy trasy `/32` (rozrost tablic BGP!)'],
          ['AWS VPC CNI (`Prefix Delegation`)', 'Prawdziwe prefiksy `/28` ENI w VPC', 'Wysoka (przy dużej podsieci VPC)', 'Szybko wyczerpuje ciasne podsieci `/24` w VPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cluster Autoscaler poprawnie dodaje węzeł roboczy nr 257 w klastrze `10.244.0.0/16`, lecz nowy węzeł zostaje w stanie `NotReady` (`NetworkPluginNotReady`), a `kube-controller-manager` loguje `CIDRAllocator: failed to allocate cidr`',
          causes: [
            '`--node-cidr-mask-size=24` podzielił `10.244.0.0/16` na dokładnie `256` bloków `/24` — wyczerpano każdy slot węzła, mimo że na węzłach działa średnio tylko ~25 Podów.'
          ],
          resolution: [
            'Krótkoterminowo (przy IPAM zarządzanym przez Cilium/Calico): dodaj drugi Pod IPPool (`10.245.0.0/16`) lub dynamiczne bloki `/26`.',
            'Dla `kube-controller-manager` `kubernetes` IPAM: zbuduj nowy klaster/pulę węzłów z supernetem `/14`–`/15` lub mniejszą maską `--node-cidr-mask-size=25` i zmigruj obciążenia.'
          ]
        },
        {
          symptom: 'Pojedynczy węzeł ma tylko `18` działających Podów z limitu `110 maxPods`, a mimo to nowe Pody na nim zawisają w `ContainerCreating` z `failed to allocate for range 0: no IP addresses available in range set`',
          causes: [
            'Pozostały osierocone pliki dzierżaw `host-local` w `/var/lib/cni/networks/` po wcześniejszych awariach Podów, LUB węzeł dostał ciasne `/27` (`30` IP), w którym Pody `Completed`/`Terminating` nadal blokują adresy.'
          ],
          resolution: [
            'Sprawdź `kubectl get pods -A --field-selector spec.nodeName=<node>` (wliczając `Succeeded`/`Terminating`) i porównaj z `/var/lib/cni/networks/<cni>/`.',
            'Zdrenowuj węzeł (`kubectl drain`), wyczyść martwe nieużywane pliki dzierżaw (lub zrestartuj/odtwórz węzeł) i wywołaj `uncordon`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego klaster Kubernetes z `--cluster-cidr=10.244.0.0/16` i domyślnym `--node-cidr-mask-size=24` nie może dodać węzła nr 257, nawet gdy łączna liczba Podów w klastrze jest poniżej 5000?',
          a: 'Kubernetes Node IPAM przydziela cały ciągły blok `--node-cidr-mask-size` wyłącznie jednemu obiektowi `Node`, niezależnie od tego, jak mało Podów na nim działa. Podział `/16` na bloki `/24` daje dokładnie `2^(24-16) = 256` bloków węzłów — więc węzeł nr 257 nie dostanie `PodCIDR`, choć 90% adresów wewnątrz tych `/24` jest pustych.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się z tablicami routingu BGP na przełącznikach ToR leaf, jeśli Calico IPAM pozwala na międzywęzłowe pożyczanie bloków IP przy `strictAffinity: false`?',
          a: 'Normalnie Calico przydziela bloki `/26` per węzeł, więc przełączniki ToR dostają jedną czystą trasę sumaryczną `/26` na węzeł. Gdy gęsty węzeł wyczerpie swoje `/26` i pożyczy pojedyncze adresy z bloku `/26` innego węzła (`strictAffinity: false`), Calico rozgłasza przez BGP specyficzne trasy hosta `/32` dla pożyczonych Podów — powiększając tablice FIB ToR i grożąc przekroczeniem limitów prefiksów, jeśli nie użyje się `strictAffinity: true` lub większych bloków.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego NIE można po prostu zaktualizować `--cluster-cidr` w `kube-controller-manager` w miejscu, aby przenumerować istniejące węzły w działającym klastrze?',
          a: '`Node.spec.podCIDR` jest niezmienne po pierwszym przypisaniu przez kontroler IPAM, a działające demony CNI i kontenery mają już interfejsy `veth` oraz trasy jądra/nakładki przypisane do starego CIDR. Zmiana `--cluster-cidr` tworzy rozłam, w którym stare węzły zachowują stare CIDR, a nowe dostają nowe; bezpieczna zmiana wymaga drenowania i podmiany węzłów lub wielopulowego IPAM CNI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: modelowanie wyczerpania PodCIDR w Pythonie i śledzenie tras PodCIDR węzła',
        objectives: [
          'Uruchomić `audit_k8s_ipam` na sieci `/16` z maskami `/24`, `/25` i `/26` w celu wyznaczenia progów limitu węzłów vs gęstości.',
          'Powiązać `podCIDR` z `kubectl get nodes -o wide` z wpisami `ip route show` na węźle Linux.'
        ],
        steps: [
          'Wykonaj skrypt `audit_k8s_ipam()` w Pythonie stdlib porównujący `10.244.0.0/16` przy `node_mask` `24`, `25` oraz `26` dla `300` węzłów i `110` maxPods.',
          'W wielowęzłowym labie kind/k3d odczytaj `podCIDR` przez `kubectl get nodes -o jsonpath` i dopasuj każdy CIDR w `ip route show` wewnątrz powłoki węzła.',
          'Spisz regułę nadzoru IPAM zakazującą nakładania się `PodCIDR`, `ServiceCIDR` i firmowych podsieci RFC 1918 WAN.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 12: cn-k8s-services-clusterip-lb-headless
  // =========================================================================
  regTopic(
    'cn-k8s-services-clusterip-lb-headless',
    {
      title: 'Kubernetes Service VIP: ClusterIP, NodePort, LoadBalancer (MetalLB/Cloud) і Headless DNS',
      designBrief: 'Розрізняйте віртуальні немаршрутизовані ClusterIP VIP від шляхів даних NodePort/LoadBalancer і записів Headless DNS A/SRV, запобігайте перекосу sessionAffinity ClientIP за NAT-проксі та перевіряйте MetalLB/хмарні VIP.',
      overview: '`ClusterIP` (`10.96.x.x`) у Kubernetes `Service` НЕ призначено жодному інтерфейсу маршрутизатора чи NIC Pod — це чиста **віртуальна IP-адреса, запрограмована у площину даних кожного вузла (`iptables`/`IPVS`/`nftables`/eBPF)**, яка транслює пакети напряму на живі IP бекенд-Pod! Грамотний вибір між `ClusterIP`, `NodePort`, `LoadBalancer` (Cloud NLB/ALB чи локальний MetalLB/Cilium BGP) і `Headless` (`clusterIP: None`) — та розуміння, чому `sessionAffinity: ClientIP` перекошує навантаження за корпоративними проксі — рятує від прихованих деградацій і чорних дір входу.',
      keyConcepts: [
        {
          term: 'Віртуальний IP `ClusterIP` і чому `ping` на нього не проходить',
          detail: 'У типовому режимі `iptables` або eBPF `ClusterIP` (`10.96.40.10`) не має ані сокета прослуховування, ані відповідача ICMP echo — пакети, що збігаються з `(10.96.40.10, TCP/443)`, отримують DNAT у `OUTPUT`/`PREROUTING` прямо на здоровий бекенд-Pod (`10.244.2.15:8443`). Саме тому `ping 10.96.40.10` падає за тайм-аутом, поки `curl https://10.96.40.10` працює! (У режимі `IPVS` VIP прив’язуються до фіктивного `kube-ipvs0`, тому ICMP може відповідати сам вузол, але ніколи не доходить до бекенд-Pod.)'
        },
        {
          term: '`NodePort` (`30000–32767`) і багаторівневе успадкування `LoadBalancer`',
          detail: 'Кожен `Service` типу `LoadBalancer` автоматично створює під капотом `NodePort` (якщо не задано `allocateLoadBalancerNodePorts: false` із прямою маршрутизацією до Pod IP на кшталт AWS Load Balancer Controller у режимі IP або Cilium BGP VIP!) ТА `ClusterIP`. У стандартному режимі Cloud LB / MetalLB шле зовнішній трафік на `<NodeIP>:<NodePort>`, де `kube-proxy` робить DNAT до бекенд-Pod — застосовуючи SNAT (`MASQUERADE`), якщо `externalTrafficPolicy: Cluster` перекидає пакет на інший вузол!'
        },
        {
          term: 'Сервіси `Headless` (`clusterIP: None`) та DNS-записи A/SRV для StatefulSet',
          detail: 'Встановлення `spec.clusterIP: None` повністю вимикає виділення VIP і NAT у `kube-proxy`. Натомість CoreDNS повертає **кілька записів `A`/`AAAA`** (по одному на кожен готовий IP Pod, або поіменні `pod-0.svc.ns.svc.cluster.local` + `SRV`-записи при зв’язці з `StatefulSet` `serviceName`!). Критично для Cassandra, Kafka, etcd і клієнтського балансування gRPC (де довгоживучі HTTP/2-з’єднання інакше прибилися б до 1 Pod за єдиним `ClusterIP`!).'
        },
        {
          term: '`sessionAffinity: ClientIP` і пастка перекосу за NAT-проксі',
          detail: 'Параметр `sessionAffinity: ClientIP` (типово `timeoutSeconds: 10800`) прив’язує всі з’єднання з певного IP джерела до одного бекенд-Pod (`--recent` в iptables або консистентний source-hash у IPVS/eBPF). Коли зовнішній трафік іде через `NodePort` з `externalTrafficPolicy: Cluster` або через корпоративний вихідний проксі/CGNAT, тисячі різних користувачів ділять ОДИН IP джерела — звалюючи 100% навантаження на єдиний Pod до його OOM!'
        }
      ],
      architectureDetails: [
        'Інтеграція з MetalLB (L2 ARP/NDP проти BGP) та Cloud LB: на bare-metal кластерах **режим MetalLB L2** обирає ОДИН вузол-спікер на VIP для відповіді на ARP/NDP за `LoadBalancer` IP (`198.51.100.80`), затискаючи 100% вхідної смуги в NIC цього єдиного вузла, доки `kube-proxy` розкидає трафік по кластеру! Для промислових bare-metal кластерів розгортайте **MetalLB BGP** або **Cilium BGP** із пірингом до ToR, щоб `/32` VIP анонсувалися з УСІХ вузлів, які тримають локальні Pod, із L3 ECMP.',
        'Прибивання довгоживучих з’єднань gRPC / HTTP/2 за `ClusterIP`: оскільки DNAT для `ClusterIP` працює на L4 під час відкриття TCP (`SYN`), клієнт HTTP/2 або gRPC з ОДНИМ постійним TCP-каналом до `ClusterIP` жене 100% мультиплексованих RPC-потоків на той самий єдиний бекенд-Pod — навіть коли Horizontal Pod Autoscaler додає 20 нових реплік! Вирішується через `Headless` service + клієнтський round-robin gRPC (`dns:///my-svc:9090`) або L7-проксі Envoy/Gateway API.',
        'Передумови та попередження про операційний ризик: зміна `spec.clusterIP` або перемикання `clusterIP: None` на наявному `Service` є **незмінним (immutable)** у Kubernetes — доведеться видалити й перестворити `Service` (що спричинить короткочасний розрив DNS/VIP). Вимкнення `allocateLoadBalancerNodePorts: false` без контролера LB, що націлюється прямо на IP Pod (як AWS ALB/NLB IP-mode або прямий BGP Cilium/MetalLB), миттєво покладе зовнішній VIP-трафік через закриття NodePort.',
        'Детермінований відкат: зберігайте маніфести `Service` у Git (`kubectl get svc <name> -o yaml > svc-backup.yaml`). Якщо `externalTrafficPolicy: Local` чи `allocateLoadBalancerNodePorts: false` перервали вхід, негайно поверніть `externalTrafficPolicy: Cluster` (`kubectl apply -f svc-backup.yaml`) і перевірте, що готові адреси `EndpointSlice` збігаються з картами `kube-proxy` / eBPF.'
      ],
      cliTitles: [
        'Промисловий LoadBalancer (MetalLB/прямий VIP) і Headless gRPC Stateful Service YAML',
        'Перевірка виділення Service VIP, записів Headless DNS і збереження клієнтського IP'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl describe svc payments-external-lb` показує призначений `LoadBalancer Ingress` VIP (`198.51.100.80`), `External Traffic Policy: Local` і автоматично виділений `HealthCheck NodePort` (наприклад, `31420`); `nslookup -type=SRV` для `kafka-headless` повертає прямі A-записи окремих Pod `kafka-broker-0/1/2` замість віртуального VIP `10.96.x.x`.',
      comparisonTable: {
        title: 'Порівняння типів Kubernetes Service і площин даних',
        headers: ['Тип Service', 'Віртуальний IP (`10.96/12`)?', 'L4-балансування проксі?', 'Основний сценарій і пастка масштабування'],
        rows: [
          ['`ClusterIP`', 'Так (внутрішньокластерний)', 'Так (`iptables`/`IPVS`/eBPF)', 'Внутрішні L4-сервіси; HTTP/2/gRPC прибивається до 1 Pod!'],
          ['`NodePort`', 'Так + `30000-32767` на всіх вузлах', 'Так (+ SNAT при `Cluster`)', 'Бекенди зовнішніх LB; відкриває порти на кожному вузлі'],
          ['`LoadBalancer`', 'Так + зовнішній VIP', 'Так (Cloud LB / MetalLB / Cilium)', 'Прямі зовнішні TCP/UDP VIP; MetalLB L2 обмежений 1 вузлом'],
          ['`Headless` (`None`)', 'Ні (`clusterIP: None`)', 'Ні (прямі IP Pod через DNS)', 'StatefulSets, Kafka, etcd, клієнтський gRPC LB; чутливий до кешу DNS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери перевіряють щойно створений `ClusterIP` Service через `ping 10.96.88.14` із тестового Pod, отримують 100% втрат і оголошують збій CNI — хоча `curl` працює',
          causes: [
            '`kube-proxy` `iptables` та Cilium eBPF зіставляють кортежі `(ClusterIP, Protocol, Port)` суворо для TCP/UDP/SCTP із `spec.ports`; пакети ICMP Echo Request не мають порту і віртуального інтерфейсу на хості.'
          ],
          resolution: [
            'Перевіряйте `ClusterIP` Services виключно прикладними TCP/UDP-пробами (`nc -zv`, `curl`, `ss`) на точно оголошеному порту Service замість ICMP `ping`.'
          ]
        },
        {
          symptom: 'Один із 12 Pod `payment-gateway` працює під 95% CPU, поки решта 11 простоюють після ввімкнення `sessionAffinity: ClientIP`',
          causes: [
            'Трафік надходить крізь корпоративний NAT-проксі або перехід `MASQUERADE` при `externalTrafficPolicy: Cluster`, зливаючи тисячі користувачів на один IP джерела — тому `ClientIP` прибиває кожен запит до одного бекенд-Pod.'
          ],
          resolution: [
            'Приберіть `sessionAffinity: ClientIP` (перейдіть на безстанові JWT/Redis-сесії чи L7 cookie affinity на Gateway API/Ingress) або ввімкніть `externalTrafficPolicy: Local`, якщо джерельні IP клієнтів справді унікальні.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому масштабування бекенду gRPC із 2 до 20 Pod не розподіляє навантаження CPU, коли клієнти звертаються через стандартний Kubernetes `ClusterIP` Service?',
          a: 'Балансування `ClusterIP` працює на рівні L4 (`iptables`/IPVS/eBPF) лише під час встановлення TCP `SYN`. Оскільки HTTP/2 і gRPC мультиплексують тисячі RPC-запитів поверх ОДНОГО тривалого TCP-з’єднання, `ClusterIP` обирає єдиний бекенд-Pod у момент рукостискання й прибиває 100% подальших RPC до нього. Вирішується через `Headless` сервіс (`clusterIP: None`) із клієнтським gRPC DNS-балансуванням або L7-проксі (Gateway API / Envoy / service mesh), що балансує по запитах.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому режим MetalLB Layer 2 (`ARP`/`NDP`) стає вузьким місцем пропускної здатності одного вузла в продакшені порівняно з MetalLB BGP або Cilium BGP?',
          a: 'У режимі MetalLB L2 один обраний вузол Speaker відповідає на ARP/NDP за весь `LoadBalancer` VIP, притягуючи 100% вхідних кадрів на фізичний NIC одного воркерного вузла перед тим, як `kube-proxy` розкидає їх по вузлах — а перемикання гальмується оновленням кешу gratuitous ARP. Режим BGP анонсує `/32` VIP з кожного вузла зі здоровими Pod одночасно, даючи справжній багатовузловий ECMP на швидкості лінії ToR.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `ping <ClusterIP>` провалюється всередині кластера Kubernetes із `kube-proxy` у режимі `iptables`, навіть коли Service і бекенд-Pod цілком здорові?',
          a: '`ClusterIP` є чистою віртуальною адресою NAT, а не реальним IP на інтерфейсі ядра, і правила `iptables` `KUBE-SERVICES` зіставляють виключно `(IP призначення, протокол TCP/UDP/SCTP, порт призначення)`. Пакети ICMP не мають L4-порту, пролітають повз `KUBE-SERVICES` і губляться — тоді як `nc -zv <ClusterIP> <port>` чисто потрапляє в ланцюжок DNAT.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння віртуального DNAT ClusterIP проти A/SRV-розв’язання Headless DNS',
        objectives: [
          'Довести, що `ClusterIP` повертає один віртуальний IP, тоді як `Headless` (`clusterIP: None`) віддає живі IP Pod.',
          'Спостерігати різницю карт `iptables` / eBPF і залипання сесій `ClientIP`.'
        ],
        steps: [
          'Розгорніть 3-репліковий `nginx` StatefulSet із двома сервісами: стандартним `ClusterIP` і `Headless` (`clusterIP: None`).',
          'Із тестового Pod `busybox` виконайте `nslookup` для обох сервісів — підтверджуючи 1 VIP для `ClusterIP` проти 3 IP Pod для `Headless`, і порівняйте `nc -zv` проти `ping` на `ClusterIP`.',
          'Видаліть обидва сервіси та StatefulSet після фіксації результатів.'
        ]
      }
    },
    {
      title: 'Kubernetes Service VIP: ClusterIP, NodePort, LoadBalancer (MetalLB/Cloud) i Headless DNS',
      designBrief: 'Odróżniaj wirtualne nieroutowalne ClusterIP VIP od ścieżek danych NodePort/LoadBalancer i rekordów Headless DNS A/SRV, zapobiegaj przeciążeniu sessionAffinity ClientIP za proxy NAT oraz weryfikuj konfigurację MetalLB/chmurowych VIP.',
      overview: '`ClusterIP` (`10.96.x.x`) w `Service` Kubernetes NIE jest przypisany do żadnego interfejsu routera ani karty NIC Poda — to czysty **wirtualny adres IP zaprogramowany w płaszczyźnie danych każdego węzła (`iptables`/`IPVS`/`nftables`/eBPF)**, tłumaczący pakiety bezpośrednio na żywe IP Podów backendowych! Trafny wybór między `ClusterIP`, `NodePort`, `LoadBalancer` (chmurowe NLB/ALB lub lokalne MetalLB/Cilium BGP) a `Headless` (`clusterIP: None`) — oraz zrozumienie, czemu `sessionAffinity: ClientIP` przeciąża jeden Pod za korporacyjnym proxy — chroni przed ukrytymi zatorami i czarnymi dziurami ruchu przychodzącego.',
      keyConcepts: [
        {
          term: 'Wirtualne IP `ClusterIP` i dlaczego `ping` do niego zawodzi',
          detail: 'W domyślnym trybie `iptables` lub eBPF adres `ClusterIP` (`10.96.40.10`) nie posiada gniazda nasłuchującego ani obsługi ICMP echo — pakiety pasujące do `(10.96.40.10, TCP/443)` podlegają DNAT w `OUTPUT`/`PREROUTING` bezpośrednio do zdrowego Poda backendowego (`10.244.2.15:8443`). Dlatego `ping 10.96.40.10` wygasa nawet wtedy, gdy `curl https://10.96.40.10` działa bezbłędnie! (W trybie `IPVS` VIP-y są przypięte do fikcyjnego `kube-ipvs0`, więc ICMP może odpowiedzieć sam węzeł, lecz nigdy nie trafia do Podów.)'
        },
        {
          term: '`NodePort` (`30000–32767`) i warstwowe dziedziczenie `LoadBalancer`',
          detail: 'Każdy `Service` typu `LoadBalancer` automatycznie tworzy pod spodem `NodePort` (chyba że ustawiono `allocateLoadBalancerNodePorts: false` z bezpośrednim routingiem do IP Podów jak AWS Load Balancer Controller w trybie IP lub Cilium BGP VIP!) ORAZ `ClusterIP`. Standardowo Cloud LB / MetalLB kieruje ruch zewnętrzny na `<NodeIP>:<NodePort>`, gdzie `kube-proxy` robi DNAT do Poda — dodając SNAT (`MASQUERADE`), gdy `externalTrafficPolicy: Cluster` przerzuca ruch na inny węzeł!'
        },
        {
          term: 'Usługi `Headless` (`clusterIP: None`) i rekordy DNS A/SRV dla StatefulSet',
          detail: 'Ustawienie `spec.clusterIP: None` całkowicie wyłącza przydział VIP i NAT w `kube-proxy`. CoreDNS zwraca wtedy **wiele rekordów `A`/`AAAA`** (po jednym na każdy gotowy IP Poda, lub indywidualne `pod-0.svc.ns.svc.cluster.local` + rekordy `SRV` przy powiązaniu z `StatefulSet` `serviceName`!). Niezbędne dla Cassandra, Kafka, etcd i równoważenia gRPC po stronie klienta (gdzie długotrwałe sesje HTTP/2 inaczej przypięłyby się do 1 Poda za jednym `ClusterIP`!).'
        },
        {
          term: '`sessionAffinity: ClientIP` i pułapka skosu za proxy NAT',
          detail: 'Ustawienie `sessionAffinity: ClientIP` (domyślnie `timeoutSeconds: 10800`) przypina wszystkie połączenia z danego źródłowego IP do jednego Poda backendowego (`--recent` w iptables lub spójny hasz źródła w IPVS/eBPF). Gdy ruch zewnętrzny wchodzi przez `NodePort` z `externalTrafficPolicy: Cluster` lub firmowe proxy/CGNAT, tysiące użytkowników dzielą JEDEN adres źródłowy — zwalając 100% ruchu na jeden Pod aż do OOM!'
        }
      ],
      architectureDetails: [
        'Integracja z MetalLB (L2 ARP/NDP vs BGP) i Cloud LB: w klastrach bare-metal **tryb MetalLB L2** wybiera JEDEN węzeł Speaker na VIP do odpowiadania na ARP/NDP dla adresu `LoadBalancer` (`198.51.100.80`), tworząc wąskie gardło 100% pasma wejściowego na karcie NIC jednego węzła, zanim `kube-proxy` rozrzuci ruch po klastrze! Na produkcyjne klastry bare-metal wdrażaj **MetalLB BGP** lub **Cilium BGP** z peerowaniem do przełączników ToR, aby `/32` VIP były rozgłaszane ze WSZYSTKICH węzłów posiadających lokalne Pody w trybie L3 ECMP.',
        'Przypinanie długowiecznych połączeń gRPC / HTTP/2 za `ClusterIP`: ponieważ DNAT dla `ClusterIP` działa na L4 przy zestawieniu połączenia TCP (`SYN`), klient HTTP/2 lub gRPC otwierający JEDEN trwały kanał TCP do `ClusterIP` kieruje 100% zmultipleksowanych wywołań RPC do tego samego pojedynczego Poda — nawet gdy Horizontal Pod Autoscaler dostawi 20 nowych replik! Rozwiąż to przez usługę `Headless` + kliencki round-robin gRPC (`dns:///my-svc:9090`) albo proxy L7 Envoy/Gateway API.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana `spec.clusterIP` lub przełączenie `clusterIP: None` na istniejącym obiekcie `Service` jest **niezmienna (immutable)** w Kubernetes — musisz usunąć i odtworzyć `Service` (powodując chwilową przerwę DNS/VIP). Wyłączenie `allocateLoadBalancerNodePorts: false` bez kontrolera LB celującego wprost w IP Podów (jak AWS ALB/NLB IP-mode lub bezpośredni BGP Cilium/MetalLB) natychmiast zerwie zewnętrzny ruch VIP z powodu zamkniętych portów NodePort.',
        'Deterministyczny rollback: przechowuj manifesty `Service` w Git (`kubectl get svc <name> -o yaml > svc-backup.yaml`). Jeśli `externalTrafficPolicy: Local` lub `allocateLoadBalancerNodePorts: false` przerwie ruch przychodzący, natychmiast przywróć `externalTrafficPolicy: Cluster` (`kubectl apply -f svc-backup.yaml`) i potwierdź zgodność gotowych adresów `EndpointSlice` z mapami `kube-proxy` / eBPF.'
      ],
      cliTitles: [
        'Produkcyjny LoadBalancer (MetalLB/bezpośredni VIP) i Headless gRPC Stateful Service YAML',
        'Weryfikacja przydziału Service VIP, rekordów Headless DNS i zachowania źródłowego IP klienta'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl describe svc payments-external-lb` pokazuje przydzielony `LoadBalancer Ingress` VIP (`198.51.100.80`), `External Traffic Policy: Local` oraz automatyczny `HealthCheck NodePort` (np. `31420`); `nslookup -type=SRV` na `kafka-headless` zwraca bezpośrednie rekordy A poszczególnych Podów `kafka-broker-0/1/2` zamiast wirtualnego VIP `10.96.x.x`.',
      comparisonTable: {
        title: 'Porównanie typów Kubernetes Service i płaszczyzn danych',
        headers: ['Typ Service', 'Wirtualny IP (`10.96/12`)?', 'Równoważenie L4 proxy?', 'Główne zastosowanie i pułapka skalowania'],
        rows: [
          ['`ClusterIP`', 'Tak (wewnątrz klastra)', 'Tak (`iptables`/`IPVS`/eBPF)', 'Wewnętrzne usługi L4; HTTP/2/gRPC przypina się do 1 Poda!'],
          ['`NodePort`', 'Tak + `30000-32767` na wszystkich węzłach', 'Tak (+ SNAT przy `Cluster`)', 'Backendy zewnętrznych LB; wystawia porty na każdym węźle'],
          ['`LoadBalancer`', 'Tak + zewnętrzny VIP', 'Tak (Cloud LB / MetalLB / Cilium)', 'Bezpośrednie zewnętrzne TCP/UDP VIP; MetalLB L2 ogranicza do 1 węzła'],
          ['`Headless` (`None`)', 'Nie (`clusterIP: None`)', 'Nie (bezpośrednie IP Podów z DNS)', 'StatefulSets, Kafka, etcd, kliencki gRPC LB; wrażliwy na bufor DNS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie testują nowy `ClusterIP` Service poleceniem `ping 10.96.88.14` z Poda diagnostycznego, widzą 100% strat i zgłaszają awarię CNI — mimo że `curl` działa',
          causes: [
            '`kube-proxy` `iptables` i Cilium eBPF dopasowują krotki `(ClusterIP, Protocol, Port)` wyłącznie dla TCP/UDP/SCTP zdefiniowanych w `spec.ports`; pakiety ICMP Echo Request nie mają portu ani interfejsu na hoście.'
          ],
          resolution: [
            'Waliduj usługi `ClusterIP` wyłącznie sondami TCP/UDP na poziomie aplikacji (`nc -zv`, `curl`, `ss`) na zadeklarowanym porcie Service zamiast ICMP `ping`.'
          ]
        },
        {
          symptom: 'Jedna z 12 replik `payment-gateway` obciąża CPU w 95%, podczas gdy 11 pozostałych bezczynnie czeka po włączeniu `sessionAffinity: ClientIP`',
          causes: [
            'Ruch przechodzi przez firmowe proxy NAT lub `MASQUERADE` trybu `externalTrafficPolicy: Cluster`, skupiając tysiące użytkowników na jednym źródłowym IP — więc `ClientIP` przypina każde żądanie do jednego Poda.'
          ],
          resolution: [
            'Usuń `sessionAffinity: ClientIP` (zastosuj bezstanowe sesje JWT/Redis lub cookie affinity L7 na Gateway API/Ingress) albo przejdź na `externalTrafficPolicy: Local`, jeśli źródłowe IP klientów są faktycznie rozróżnialne.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego skalowanie Deploymentu backendu gRPC z 2 do 20 Podów nie rozkłada obciążenia CPU, gdy klienci łączą się przez standardowy Kubernetes `ClusterIP` Service?',
          a: 'Równoważenie `ClusterIP` działa w warstwie L4 (`iptables`/IPVS/eBPF) wyłącznie przy nawiązywaniu połączenia TCP `SYN`. Ponieważ HTTP/2 i gRPC multipleksują tysiące żądań RPC wewnątrz JEDNEGO trwałego połączenia TCP, `ClusterIP` wybiera jeden Pod przy uścisku dłoni i przypina do niego 100% kolejnych wywołań RPC. Wymaga to użycia usługi `Headless` (`clusterIP: None`) z klienckim równoważeniem gRPC DNS lub proxy L7 (Gateway API / Envoy / service mesh) balansującego per żądanie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego tryb MetalLB Layer 2 (`ARP`/`NDP`) staje się wąskim gardłem przepustowości jednego węzła na produkcji w porównaniu z MetalLB BGP lub Cilium BGP?',
          a: 'W trybie MetalLB L2 jeden wybrany węzeł Speaker odpowiada na ARP/NDP za cały `LoadBalancer` VIP, przyciągając 100% ramek przychodzących na kartę NIC pojedynczego węzła roboczego, zanim `kube-proxy` rozrzuci je na inne węzły — a failover zależy od rozgłaszania gratuitous ARP. Tryb BGP ogłasza `/32` VIP jednocześnie ze wszystkich węzłów posiadających zdrowe Pody, osiągając pełny wielowęzłowy ECMP z prędkością ToR.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `ping <ClusterIP>` zawodzi wewnątrz klastra Kubernetes działającego na `kube-proxy` w trybie `iptables`, mimo że Service i Pody backendowe są całkowicie sprawne?',
          a: '`ClusterIP` jest czystym wirtualnym adresem NAT, a nie prawdziwym IP na interfejsie jądra, a reguły `iptables` `KUBE-SERVICES` dopasowują wyłącznie `(docelowe IP, protokół TCP/UDP/SCTP, port docelowy)`. Pakiety ICMP nie mają portu L4, spadają poza `KUBE-SERVICES` i giną — podczas gdy `nc -zv <ClusterIP> <port>` czysto trafia w łańcuch DNAT.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: porównanie wirtualnego DNAT ClusterIP vs rozwiązywania A/SRV w Headless DNS',
        objectives: [
          'Udowodnić, że `ClusterIP` zwraca jeden wirtualny IP, natomiast `Headless` (`clusterIP: None`) zwraca rzeczywiste IP Podów.',
          'Zaobserwować różnice map `iptables` / eBPF i przypinanie sesji `ClientIP`.'
        ],
        steps: [
          'Wdróż 3-replikowy `nginx` StatefulSet wraz z dwoma usługami: standardowym `ClusterIP` oraz `Headless` (`clusterIP: None`).',
          'Z testowego Poda `busybox` wykonaj `nslookup` dla obu usług — potwierdzając 1 VIP dla `ClusterIP` vs 3 IP Podów dla `Headless`, oraz porównaj `nc -zv` z `ping` na `ClusterIP`.',
          'Posprzątaj obie usługi oraz StatefulSet po zapisaniu wyników.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 13: cn-k8s-endpointslices-topology-routing
  // =========================================================================
  regTopic(
    'cn-k8s-endpointslices-topology-routing',
    {
      title: 'Масштабування EndpointSlices, Topology Aware Routing і гонки Readiness Probe проти Conntrack',
      designBrief: 'Замініть застаріле O(N^2) розсилання Endpoints на EndpointSlices по 100 адрес, безпечно впроваджуйте Topology Aware Routing (PreferClose) без перевантаження зон і усувайте 502-гонки між readiness і conntrack під час ротації Pod.',
      overview: 'На позначці 5 000+ бекенд-Pod застарілі об’єкти Kubernetes `Endpoints` валили кластери: додавання одного Pod перезаписувало багатомегабайтний JSON і розсилало його одночасно кожному watch-клієнту `kube-proxy` і CoreDNS на 1 000 вузлах! **`EndpointSlices`** шардують ендпоїнти в компактні зрізи по 100 адрес, несуть метадані `topology.kubernetes.io/zone` для **`Topology Aware Routing` (`PreferClose`)** задля економії міжзонального хмарного трафіку й чітко розділяють стани `ready`, `serving` і `terminating` — що критично для усунення гонок синхронізації `kube-proxy` під час планових оновлень.',
      keyConcepts: [
        {
          term: 'Шардування `EndpointSlices` (`100` типово) проти застарілого `Endpoints` O(N^2) Fan-Out',
          detail: 'Застарілий `Endpoints` тримав УСІ IP Pod сервісу в ОДНОМУ об’єкті etcd — кожне оновлення одного Pod змушувало `kube-apiserver` серіалізувати й штовхати весь список кожному вузлу (`O(Nodes * Pods)` вибух трафіку). `EndpointSlices` розбивають бекенди на зрізи по `100` (`--max-endpoints-per-slice`), тож ротація одного Pod оновлює ЛИШЕ один невеликий зріз.'
        },
        {
          term: 'Topology Aware Routing (`service.kubernetes.io/topology-mode: Auto` / `trafficDistribution: PreferClose`)',
          detail: 'Коли ввімкнено, контролер EndpointSlice обчислює пропорції CPU/вузлів за зонами і проставляє `hints.forZones` у кожному зрізі — наказуючи `kube-proxy` чи Cilium на вузлах Zone-A слати трафік суворо до Pod у Zone-A (усуваючи між-AZ плату за трафік AWS/GCP/Azure ~$0.01–$0.02/GB!). Важливий запобіжник: Kubernetes автоматично **вимикає підказки**, якщо частка Pod до CPU в зоні виходить за межі порогу перевантаження (або < 3 ендпоїнтів), щоб не покласти недостатньо ємну зону!'
        },
        {
          term: 'Стани ендпоїнтів (`ready`, `serving`, `terminating`) і плавне дренування',
          detail: 'Старий `Endpoints` відділяв лише `addresses` (ready) від `notReadyAddresses`. `EndpointSlices` відстежують три прапорці: `ready` (проходить readiness probe І не завершується), `serving` (проходить readiness probe НАВІТЬ під час завершення!) і `terminating` (почалося видалення Pod). `kube-proxy` і контролери Ingress використовують запасний варіант `terminating`+`serving` ЛИШЕ тоді, коли в зоні лишається нуль `ready` ендпоїнтів (`trafficDistribution`).'
        },
        {
          term: 'Гонка Readiness / завершення Pod проти `kube-proxy` та `conntrack`',
          detail: 'Коли Pod отримує `SIGTERM`, запускаються два незалежні асинхронні цикли: (1) `kubelet` миттєво шле `SIGTERM` контейнеру, тоді як (2) видалення з `EndpointSlice` проходить крізь `kube-apiserver` -> `kube-proxy` -> оновлення `iptables`/`IPVS` по 100 вузлах за `0.5–3 секунди`! Будь-який іще не оновлений вузол — або кеш **UDP `nf_conntrack`** — продовжує слати нові запити у вже мертвий Pod, породжуючи сплески HTTP `502`, доки `preStop: sleep 10` не потримає сокет живим до збіжності правил!'
        }
      ],
      architectureDetails: [
        'Чому `trafficDistribution: PreferClose` (K8s 1.31+) перевершує старий `topology-mode: Auto`: застарілий `topology-mode: Auto` покладається на складну пропорційну математику CPU між вузлами й тихо відкочується до загальнокластерного маршруту, щойно невеликий Deployment має менше Pod або нерівні вузли в 3 AZ! Сучасний `spec.trafficDistribution: PreferClose` прямо віддає пріоритет ендпоїнтам тієї ж зони за їх наявності та чисто перемикається в сусідню зону лише при повній відсутності локальних.',
        'Подвійні споживачі (`kube-proxy` + Ingress/Gateway контролери + CoreDNS): остерігайтеся старих власних скриптів чи застарілих Ingress-контролерів, що досі читають `v1 Endpoints` замість `discovery.k8s.io/v1 EndpointSlice`! Коли Service перевищує 1 000 ендпоїнтів, Kubernetes маркує старий `Endpoints` як `endpoints.kubernetes.io/over-capacity: truncated` і припиняє додавати Pod №1001+!',
        'Передумови та попередження про операційний ризик: увімкнення `topology-mode: Auto` на Service, чий Deployment не має `topologySpreadConstraints` по зонах, призводить до різкого перекосу (наприклад, у Zone A 50% вузлів кластера, але 10% Pod — вбиваючи Pod у Zone A п’ятикратним трафіком, доки не спрацює запобіжник!). Завжди поєднуйте зональну маршрутизацію з `topologySpreadConstraints` (`maxSkew: 1` за `topology.kubernetes.io/zone`) і PodDisruptionBudgets.',
        'Детермінований відкат: щоб миттєво зняти аномалії зональної маршрутизації без перезапуску Pod, видаліть анотацію чи поле (`kubectl annotate svc <svc> service.kubernetes.io/topology-mode-` або приберіть `trafficDistribution` через `kubectl patch svc`) — очищаючи підказки `EndpointSlice` і повертаючи глобальний round-robin між усіма зонами за 1–2 секунди.'
      ],
      cliTitles: [
        'Безпечне ввімкнення Topology Aware Routing із зональним розподілом і preStop Drain',
        'Інспекція EndpointSlices, зональних підказок, обрізання та затримки поширення Readiness'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get endpointslices -o yaml` показує компактні зрізи (`<= 100` ендпоїнтів у кожному) із `zone: eu-west-1a`, `hints.forZones: [{name: eu-west-1a}]` і явними прапорцями `ready`/`serving`/`terminating`. Оновлення `catalog-api` із `preStop: sleep 10` утримує помилки HTTP `502` на `0` під час поширення змін `EndpointSlice` по всіх воркерах.',
      comparisonTable: {
        title: 'Порівняння старих `Endpoints` проти `EndpointSlices` і режимів топології',
        headers: ['Можливість / поведінка', 'Старий `v1/Endpoints`', '`discovery.k8s.io/v1 EndpointSlices`'],
        rows: [
          ['Межа масштабу', 'Обрізається на `1000` ендпоїнтів; синхронізація `O(N^2)`', '`100` ендпоїнтів у зрізі; інкрементальні оновлення'],
          ['Обізнаність із зонами', 'Немає', '`zone`, `nodeName` і `hints.forZones`'],
          ['Плавне завершення', 'Лише двійково Ready або NotReady', 'Розрізняє `ready`, `serving` і `terminating`'],
          ['Захист від перевантаження зони', 'Н/Д', '`topology-mode: Auto` скидає hints при перекосі; `PreferClose` обирає локальну зону']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rolling updates навантаженого Deployment породжують короткі 1–2 секундні сплески HTTP `502 Bad Gateway` / `Connection Refused`, хоча readiness probes налаштовано коректно',
          causes: [
            'У контейнері відсутня затримка `lifecycle.preStop`, тож `SIGTERM` вбиває сокет застосунку за мілісекунди після початку видалення — ДО того, як `kube-apiserver` -> `EndpointSlice` -> `kube-proxy` встигають прибрати IP Pod із карт NAT/eBPF на кожному воркері.'
          ],
          resolution: [
            'Додайте `lifecycle.preStop: exec: command: ["sleep", "10"]` (і переконайтеся, що `terminationGracePeriodSeconds` перевищує `10s` + максимальний час запиту в польоті), щоб застосунок дренував поточні й запізнілі запити під час збіжності `EndpointSlice`.'
          ]
        },
        {
          symptom: 'Після ввімкнення `service.kubernetes.io/topology-mode: Auto` в `EndpointSlices` немає ЖОДНИХ `hints.forZones`, а між-AZ витрати лишаються незмінними',
          causes: [
            'Кількість готових ендпоїнтів між зонами нижча за мінімуми контролера `EndpointSlice` (наприклад, менше ендпоїнтів, ніж зон, або дисбаланс CPU-до-Pod активував запобіжний відкат!), АБО на вузлах відсутні мітки `topology.kubernetes.io/zone`.'
          ],
          resolution: [
            'Перевірте мітки вузлів (`kubectl get nodes -L topology.kubernetes.io/zone`), прочитайте Events у `kubectl describe svc <name>` щодо `TopologyAwareHintsDisabled`, вирівняйте Pod через `topologySpreadConstraints` або перейдіть на `spec.trafficDistribution: PreferClose` (K8s 1.31+).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що тихо ламається на 1 001-му бекенд-Pod, якщо власний інструмент service-discovery або старий Ingress-контролер досі підписаний на `v1/Endpoints` замість `EndpointSlices`?',
          a: 'Щоб уберегти etcd і `kube-apiserver` від багатомегабайтних JSON-оновлень, контролер `Endpoints` у Kubernetes обрізає будь-який старий об’єкт `Endpoints` понад `1,000` адрес і додає анотацію `endpoints.kubernetes.io/over-capacity: truncated`. Будь-який контролер, що читає `v1/Endpoints`, мовчки ігнорує Pod №1001 і далі, тоді як `EndpointSlices` легко масштабується зрізами по 100 адрес.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому контролер `EndpointSlice` у Kubernetes іноді автоматично прибирає `hints.forZones` при `topology-mode: Auto`, і від чого це захищає?',
          a: 'Коли `topology-mode: Auto` прив’язує трафік виключно до локальних Pod зони, він перевіряє, чи відповідає частка готових Pod кожної зони її частці виділеного CPU кластера. Якщо Zone A має 40% вузлів/трафіку кластера, але лише 15% готових Pod, замикання трафіку Zone A на локальних Pod перевантажить їх у >2.5 раза — тож контролер скидає `hints` і повертає загальнокластерний розподіл до вирівнювання Pod.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому сервіси `UDP` особливо вразливі до гонок видалення `EndpointSlice`, навіть коли `kube-proxy` швидко прибирає завершуваний Pod?',
          a: 'Тому що `kube-proxy` `iptables` виконує вибір NAT ЛИШЕ для **нових** записів `nf_conntrack` (`ct state new`). Для потоків UDP (таких як DNS чи RADIUS) з однаковим кортежем джерела/призначення та портів наявні UDP-записи `nf_conntrack` кешуються на `30–180s` і далі шлють датаграми на видалений IP Pod, якщо `kube-proxy` явно не очистить застарілі кортежі UDP conntrack або `NodeLocal DNSCache`/eBPF не перемкне їх.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка підказок EndpointSlice, запобіжника перекосу зон і дренування preStop',
        objectives: [
          'Перевірити, як `EndpointSlices` відображають поля `zone`, `ready`, `serving` і `terminating`.',
          'Виміряти відсутність 502 при rolling restart із `preStop: sleep 10` та без нього.'
        ],
        steps: [
          'Розгорніть 3-Pod Deployment на імітованих багатозонних вузлах kind (із мітками `topology.kubernetes.io/zone=zone-a/b/c`) із `trafficDistribution: PreferClose`.',
          'Огляньте `kubectl get endpointslices -o yaml`, щоб перевірити метадані `zone` та `forZones`.',
          'Запустіть безперервний цикл HTTP GET під час `kubectl rollout restart` без `preStop` (спостерігайте тимчасові помилки підключення), додайте `preStop: sleep 10`, повторіть оновлення та підтвердьте нуль втрат.'
        ]
      }
    },
    {
      title: 'Skalowanie EndpointSlices, Topology Aware Routing oraz wyścigi Readiness Probe vs Conntrack',
      designBrief: 'Zastąp przestarzałe rozgłaszanie Endpoints O(N^2) przez 100-elementowe EndpointSlices, bezpiecznie wdrażaj Topology Aware Routing (PreferClose) bez przeciążania stref i wyeliminuj wyścigi 502 między readiness a conntrack podczas wymiany Podów.',
      overview: 'Przy ponad 5000 Podów backendowych stare obiekty Kubernetes `Endpoints` załamywały klastry: dodanie jednego Poda przepisywało wielomegowy JSON i rozsyłało go jednocześnie do każdego obserwatora `kube-proxy` i CoreDNS na 1000 węzłach! **`EndpointSlices`** dzielą punkty końcowe na zgrabne wycinki po 100 adresów, niosą metadane `topology.kubernetes.io/zone` dla **`Topology Aware Routing` (`PreferClose`)** oszczędzającego opłaty międzystrefowe w chmurze oraz rozróżniają stany `ready`, `serving` i `terminating` — kluczowe dla unikania wyścigów synchronizacji `kube-proxy` przy rolling updates.',
      keyConcepts: [
        {
          term: 'Szardowanie `EndpointSlices` (`100` domyślnie) vs przestarzałe `Endpoints` O(N^2) Fan-Out',
          detail: 'Stare `Endpoints` trzymały WSZYSTKIE IP Podów danej usługi w JEDNYM obiekcie etcd — każda podmiana jednego Poda zmuszała `kube-apiserver` do serializacji i rozesłania całej listy na każdy węzeł (`O(Nodes * Pods)` eksplozja ruchu). `EndpointSlices` dzielą backendy na wycinki po `100` (`--max-endpoints-per-slice`), więc podmiana Poda aktualizuje TYLKO jeden mały wycinek.'
        },
        {
          term: 'Topology Aware Routing (`service.kubernetes.io/topology-mode: Auto` / `trafficDistribution: PreferClose`)',
          detail: 'Po włączeniu kontroler EndpointSlice wylicza proporcje CPU/węzłów na strefę i wpisuje `hints.forZones` w każdym wycinku — nakazując `kube-proxy` lub Cilium w Strefie A kierować ruch ściśle do Podów w Strefie A (eliminując opłaty za transfer między-AZ w AWS/GCP/Azure ~$0.01–$0.02/GB!). Kluczowe zabezpieczenie: Kubernetes automatycznie **wyłącza wskazówki**, gdy stosunek Podów do CPU strefy przekroczy próg przeciążenia (lub gdy jest < 3 endpointy), by nie przeciążyć małej strefy!'
        },
        {
          term: 'Warunki endpointów (`ready`, `serving`, `terminating`) i łagodne drenowanie',
          detail: 'Stary obiekt `Endpoints` rozróżniał jedynie `addresses` (ready) i `notReadyAddresses`. `EndpointSlices` śledzą trzy flagi logiczne: `ready` (przechodzi readiness probe ORAZ nie jest zamykany), `serving` (przechodzi readiness probe NAWET w trakcie zamykania!) oraz `terminating` (rozpoczęto usuwanie Poda). `kube-proxy` i kontrolery Ingress używają awaryjnie `terminating`+`serving` WYŁĄCZNIE przy zerowej liczbie gotowych (`ready`) Podów w strefie (`trafficDistribution`).'
        },
        {
          term: 'Wyścig Readiness / zamykania Poda vs `kube-proxy` i `conntrack`',
          detail: 'Gdy Pod dostaje `SIGTERM`, ruszają dwie niezależne pętle asynchroniczne: (1) `kubelet` natychmiast wysyła `SIGTERM` do kontenera, podczas gdy (2) usunięcie z `EndpointSlice` wędruje przez `kube-apiserver` -> `kube-proxy` -> aktualizację `iptables`/`IPVS` na 100 węzłach w ciągu `0.5–3 sekund`! Każdy niezaktualizowany jeszcze węzeł — lub pamięć **UDP `nf_conntrack`** — nadal wysyła żądania do martwego Poda, wywołując skoki HTTP `502`, jeśli `preStop: sleep 10` nie podtrzyma gniazda do zbieżności reguł!'
        }
      ],
      architectureDetails: [
        'Dlaczego `trafficDistribution: PreferClose` (K8s 1.31+) przewyższa starsze `topology-mode: Auto`: starszy `topology-mode: Auto` opiera się na skomplikowanych wyliczeniach proporcji CPU między węzłami i po cichu cofa się do routingu globalnego, gdy mniejszy Deployment ma mniej Podów niż stref albo nierównomierne węzły! Nowoczesne `spec.trafficDistribution: PreferClose` wprost faworyzuje lokalną strefę, dopóki są tam gotowe Pody, i czysto przełącza międzystrefowo tylko przy braku lokalnych endpointów.',
        'Podwójni konsumenci (`kube-proxy` + kontrolery Ingress/Gateway + CoreDNS): uważaj na stare własne skrypty lub przestarzałe kontrolery Ingress wciąż obserwujące `v1 Endpoints` zamiast `discovery.k8s.io/v1 EndpointSlice`! Gdy Service przekracza 1000 endpointów, Kubernetes oznacza stary obiekt `Endpoints` jako `endpoints.kubernetes.io/over-capacity: truncated` i przestaje dodawać Pody od nr 1001 wzwyż!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: włączenie `topology-mode: Auto` na Service, którego Deployment nie ma `topologySpreadConstraints` między strefami, wywołuje gigantyczną nierównowagę (np. Strefa A ma 50% węzłów klastra, lecz 10% Podów — zarzucając Pody w Strefie A 5-krotnym ruchem do czasu zadziałania bezpiecznika!). Zawsze łącz routing strefowy z `topologySpreadConstraints` (`maxSkew: 1` na `topology.kubernetes.io/zone`) i PodDisruptionBudgets.',
        'Deterministyczny rollback: aby natychmiast wycofać anomalie routingu strefowego bez restartu Podów, usuń adnotację lub pole (`kubectl annotate svc <svc> service.kubernetes.io/topology-mode-` lub usuń `trafficDistribution` przez `kubectl patch svc`) — czyszcząc wskazówki `EndpointSlice` i przywracając globalny round-robin po strefach w 1–2 sekundy.'
      ],
      cliTitles: [
        'Bezpieczne włączenie Topology Aware Routing z ograniczeniami rozkładu strefowego i preStop Drain',
        'Inspekcja EndpointSlices, wskazówek strefowych, obcinania oraz opóźnienia propagacji Readiness'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get endpointslices -o yaml` wyświetla zwięzłe wycinki (`<= 100` endpointów na wycinek) z `zone: eu-west-1a`, `hints.forZones: [{name: eu-west-1a}]` oraz jawnymi flagami `ready`/`serving`/`terminating`. Przebudowa `catalog-api` z `preStop: sleep 10` utrzymuje błędy HTTP `502` na poziomie `0` podczas propagacji aktualizacji `EndpointSlice` na wszystkie węzły.',
      comparisonTable: {
        title: 'Porównanie starszego `Endpoints` vs `EndpointSlices` i trybów topologii',
        headers: ['Cecha / zachowanie', 'Starszy `v1/Endpoints`', '`discovery.k8s.io/v1 EndpointSlices`'],
        rows: [
          ['Limit skali', 'Ucina na `1000` endpointów; synchronizacja `O(N^2)`', '`100` endpointów na wycinek; przyrostowe aktualizacje'],
          ['Świadomość stref', 'Brak', '`zone`, `nodeName` i `hints.forZones`'],
          ['Łagodne wyłączanie', 'Tylko binarnie Ready lub NotReady', 'Rozróżnia `ready`, `serving` oraz `terminating`'],
          ['Ochrona przed przeciążeniem strefy', 'Nd.', '`topology-mode: Auto` wyłącza wskazówki przy skosie; `PreferClose` preferuje strefę lokalną']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rolling updates obciążonego Deploymentu wywołują krótkie 1–2 sekundowe skoki HTTP `502 Bad Gateway` / `Connection Refused`, mimo poprawnie skonfigurowanych sond readiness',
          causes: [
            'Kontener nie ma opóźnienia `lifecycle.preStop`, więc `SIGTERM` zabija gniazdo aplikacji w milisekundy po starcie usuwania — ZANIM `kube-apiserver` -> `EndpointSlice` -> `kube-proxy` zdążą usunąć IP Poda z map NAT/eBPF na każdym węźle.'
          ],
          resolution: [
            'Dodaj `lifecycle.preStop: exec: command: ["sleep", "10"]` (i upewnij się, że `terminationGracePeriodSeconds` przewyższa `10s` + maks. czas trwania żądania w locie), aby aplikacja obsłużyła trwające i spóźnione zapytania podczas zbiegania `EndpointSlice`.'
          ]
        },
        {
          symptom: 'Włączenie `service.kubernetes.io/topology-mode: Auto` daje ZERO wpisów `hints.forZones` w `EndpointSlices`, a koszty ruchu między-AZ nie spadają',
          causes: [
            'Liczba gotowych endpointów w strefach spada poniżej minimów kontrolera `EndpointSlice` (np. mniej endpointów niż stref lub niezrównoważony stosunek CPU-do-Podów uruchomił bezpiecznik wycofania!), ALBO węzły nie mają etykiet `topology.kubernetes.io/zone`.'
          ],
          resolution: [
            'Sprawdź etykiety węzłów (`kubectl get nodes -L topology.kubernetes.io/zone`), przejrzyj zdarzenia `kubectl describe svc <name>` pod kątem `TopologyAwareHintsDisabled`, zrównoważ Pody przez `topologySpreadConstraints` lub przejdź na `spec.trafficDistribution: PreferClose` (K8s 1.31+).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co psuje się po cichu przy 1001. Podzie backendowym, jeśli własny skrypt service-discovery lub stary kontroler Ingress nadal obserwuje `v1/Endpoints` zamiast `EndpointSlices`?',
          a: 'Aby chronić etcd i `kube-apiserver` przed wielomegowymi aktualizacjami JSON, kontroler `Endpoints` w Kubernetes obcina każdy obiekt `Endpoints` powyżej `1000` adresów i dodaje adnotację `endpoints.kubernetes.io/over-capacity: truncated`. Każdy kontroler czytający `v1/Endpoints` po cichu ignoruje Pody od nr 1001 wzwyż, podczas gdy `EndpointSlices` skaluje się płynnie w wycinkach po 100 endpointów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego kontroler `EndpointSlice` w Kubernetes czasami automatycznie usuwa `hints.forZones` w trybie `topology-mode: Auto` i przed czym to chroni?',
          a: 'Gdy `topology-mode: Auto` kieruje ruch ściśle do Podów w lokalnej strefie, sprawdza, czy udział gotowych Podów każdej strefy odpowiada jej udziałowi w przydzielonym CPU klastra. Jeśli Strefa A posiada 40% węzłów/ruchu klastra, lecz tylko 15% gotowych Podów, zamknięcie ruchu Strefy A w lokalnych Podach przeciąży je ponad 2,5-krotnie — kontroler zdejmuje więc `hints` i przywraca rozkład ogólnoklastrowy do czasu wyrównania Podów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego usługi `UDP` są szczególnie podatne na wyścigi przy zamykaniu `EndpointSlice`, nawet gdy `kube-proxy` błyskawicznie usuwa wyłączany Pod?',
          a: 'Ponieważ `kube-proxy` `iptables` wykonuje dobór NAT WYŁĄCZNIE dla **nowych** wpisów `nf_conntrack` (`ct state new`). Dla strumieni UDP (takich jak DNS czy RADIUS) dzielących tę samą krotkę źródło/cel/porty istniejące wpisy UDP w `nf_conntrack` utrzymują się przez `30–180s` i nadal wysyłają datagramy na usunięte IP Poda, dopóki `kube-proxy` jawnie nie wyczyści starych wpisów UDP conntrack albo `NodeLocal DNSCache`/eBPF nie przełączy gniazda.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: inspekcja wskazówek EndpointSlice, bezpiecznika skosu stref oraz drenowania preStop',
        objectives: [
          'Zweryfikować, jak `EndpointSlices` prezentują pola `zone`, `ready`, `serving` i `terminating`.',
          'Zmierzyć brak błędów 502 przy rolling restart z `preStop: sleep 10` i bez niego.'
        ],
        steps: [
          'Wdróż 3-Podowy Deployment na symulowanych wielostrefowych węzłach kind (oznaczonych `topology.kubernetes.io/zone=zone-a/b/c`) z `trafficDistribution: PreferClose`.',
          'Sprawdź `kubectl get endpointslices -o yaml`, weryfikując metadane `zone` i `forZones`.',
          'Uruchom ciągłą pętlę żądań HTTP GET podczas `kubectl rollout restart` bez `preStop` (obserwując chwilowe błędy połączeń), dodaj `preStop: sleep 10`, powtórz wdrożenie i potwierdź zero strat.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 14: cn-k8s-coredns-ndots-nodelocal
  // =========================================================================
  regTopic(
    'cn-k8s-coredns-ndots-nodelocal',
    {
      title: 'Плагіни CoreDNS forward/loop, підсилення ndots:5 (10x), NodeLocal DNSCache і гонки UDP Conntrack',
      designBrief: 'Приберіть 10-кратне DNS-підсилення Pod через типові ndots:5 + search paths, уникайте петель пересилання CoreDNS у заглушку хоста 127.0.0.53 та впроваджуйте NodeLocal DNSCache із TCP-апстрімом для зупинки UDP-гонок nf_conntrack.',
      overview: 'Затримки DNS і періодичні 5-секундні тайм-аути — головний тихий убивця в продакшн-кластерах Kubernetes. Кожен стандартний Pod стартує з `/etc/resolv.conf`, де прописано `options ndots:5` і три пошукові домени — перетворюючи ОДИН зовнішній виклик API (`api.stripe.com`) на **8–10 DNS-запитів** (`A` + `AAAA` по кожному внутрішньому суфіксу)! Додайте до цього **гонки Linux UDP `nf_conntrack`** під час паралельних запитів `A`/`AAAA` у `musl`/glibc або петлі CoreDNS на `systemd-resolved` хоста — і кластери ловлять регулярні 5-секундні фризи, доки не розгорнуто **NodeLocal DNSCache** + тюнінг `ndots` + TCP-апстрім.',
      keyConcepts: [
        {
          term: '`ndots:5` і підсилення через суфікси пошуку `A`/`AAAA` (8x–10x)',
          detail: 'Типовий `/etc/resolv.conf` Pod містить `search <ns>.svc.cluster.local svc.cluster.local cluster.local corp.example` і `options ndots:5`. Будь-яке ім’я з `< 5` крапок (наприклад, `api.stripe.com` = 2 крапки!) не дотягує до порога `ndots:5`, змушуючи libc перебрати УСІ чотири пошукові домени ПЕРЕД запитом до кореневого імені — ще й помноженим на паралельні `A` + `AAAA` (`10` UDP-запитів на `1` звернення!). Лікується крапкою в кінці (`api.stripe.com.`), `dnsConfig: ndots: "2"` або гігієною FQDN.'
        },
        {
          term: 'Плагін CoreDNS `loop` і `CrashLoopBackOff` (`127.0.0.53` / `/etc/resolv.conf`)',
          detail: 'CoreDNS використовує `forward . /etc/resolv.conf`. На вузлах Ubuntu/Debian із `systemd-resolved` файл `/etc/resolv.conf` хоста веде на `127.0.0.53` — або петля хостового пересилання завертає назад у ClusterIP `10.96.0.10`. На старті плагін `loop` CoreDNS шле пробний запит; зафіксувавши власний запит по колу, CoreDNS падає з `Loop (...) detected` у `CrashLoopBackOff`! Завжди задавайте kubelet `--resolv-conf=/run/systemd/resolve/resolv.conf` або явні корпоративні DNS у `Corefile`.'
        },
        {
          term: 'Гонка паралельних `A`/`AAAA` у Linux UDP `nf_conntrack` (тайм-аут 5 секунд)',
          detail: 'glibc/Alpine `musl` вистрілюють запити `A` і `AAAA` одночасно з **того самого ефемерного UDP-сокета** (кортежу `conntrack`) до `ClusterIP 10.96.0.10:53`. Коли обидва пошуки DNAT змагаються за вставку в хеш-таблицю `nf_conntrack` на багатоядерних воркерах, один пакет програє блокування (`conntrack -S`: `insert_failed`) і зникає — викликаючи 5-секундне (`options timeout:5`) зависання перед ретраєм!'
        },
        {
          term: '`NodeLocal DNSCache` (`169.254.20.10`) і TCP-апстрім до CoreDNS',
          detail: '`NodeLocal DNSCache` працює як `hostNetwork` DaemonSet із прив’язкою до фіктивного інтерфейсу (`nodelocaldns`) на `169.254.20.10` КОЖНОГО вузла. Pod шлють DNS прямо на `169.254.20.10` (минаючи `kube-proxy` iptables DNAT та UDP `nf_conntrack` через `NOTRACK`!), отримують відповідь із локального кешу, а промахи оновлюють постійним **TCP** (`prefer_tcp` / `force_tcp`) до `kube-dns`!'
        }
      ],
      architectureDetails: [
        'Чому Alpine Linux (`musl`) множить DNS-інциденти в Kubernetes: на відміну від glibc (що робить послідовний fallback і поважає `single-request-reopen`), старіший `musl` в образах Alpine запускає ВСІ пошукові запити `A` + `AAAA` одночасно паралельно — максимізуючи колізії в UDP conntrack І ігноруючи плавний перехід на `TCP` при обрізанні UDP у старих версіях. Оновлення базових образів або впровадження `NodeLocal DNSCache` (`NOTRACK` + локальний кеш) повністю нейтралізує цю гонку.',
        'CoreDNS `autopath`, `cache` та інтеграція корпоративного Split-DNS: коли Pod у Kubernetes звертаються до внутрішніх корпоративних FQDN (`erp.internal.corp.example`), додайте в `Corefile` окремий блок сервера (`internal.corp.example:53 { forward . 10.10.0.53 10.10.0.54 { force_tcp } cache 30 }`), щоб внутрішні запити надійно йшли на корпоративний Infoblox/AD DNS через TCP/UDP, а `.` ішов на майданчикові резолвери.',
        'Передумови та попередження про операційний ризик: розгортання `NodeLocal DNSCache` перемикає цільовий IP DNS з IP Pod `kube-dns` на link-local `169.254.20.10` у `hostNetwork`. Будь-який namespace із `NetworkPolicy` `default-deny-egress` МИТТЄВО втратить УСЕ розв’язання DNS, якщо `ipBlock: { cidr: 169.254.20.10/32 }` (UDP/TCP 53) не дозволено в усіх namespace ДО перемикання kubelet `--cluster-dns=169.254.20.10` (або Cilium local-redirect)! Також перевіряйте, чи правила `NOTRACK` `nodelocaldns` не конфліктують із Cilium `kubeProxyReplacement`.',
        'Детермінований відкат: не чіпайте Service `kube-dns` при впровадженні `NodeLocal DNSCache` в режимі перехоплення `iptables` (або Cilium `LocalRedirectPolicy`): для відкату `NodeLocal DNSCache` достатньо видалити DaemonSet (`kubectl delete -f nodelocaldns.yaml`) чи `LocalRedirectPolicy`, і Pod прозоро повернуться до запитів на `10.96.0.10` (`kube-dns`) без перезапуску.'
      ],
      cliTitles: [
        'Посилений Corefile для CoreDNS (явний апстрім, Split-DNS і кеш) + тюнінг ndots:2 у Pod',
        'Діагностика петель CoreDNS, підсилення ndots, гонок UDP Conntrack і кешу NodeLocal'
      ],
      expected: 'Simulated evidence (offline lab model): до оптимізації `tcpdump -ni any port 53` від навантаженого Pod при запиті `api.partner.example` фіксує 10 UDP-пакетів (`4` пошукові домени + корінь x `A`/`AAAA`), а `conntrack -S` нарощує `insert_failed`. Після `ndots: "2"` і `NodeLocal DNSCache` (`169.254.20.10` + `NOTRACK` + `force_tcp` апстрім) трафік запитів Pod падає на 80%, `insert_failed` завмирає на `0`, а 5-секундні піки p99 DNS зникають.',
      comparisonTable: {
        title: 'Стандартний CoreDNS (`ClusterIP`) проти `NodeLocal DNSCache`',
        headers: ['Метрика / шлях', 'Стандартний CoreDNS (`10.96.0.10`)', '`NodeLocal DNSCache` (`169.254.20.10`)'],
        rows: [
          ['Шлях у площині даних', 'Проходить `kube-proxy` NAT + `nf_conntrack` + міжвузловий хоп', 'Локальний слухач у `hostNetwork` + `NOTRACK` (нуль conntrack!)'],
          ['Ризик гонки UDP Conntrack', 'Високий при паралельних `A`/`AAAA` (`5s` фриз)', 'Усунено локально; промахи кешу йдуть по `TCP` вгору'],
          ['Egress `NetworkPolicy`', 'Збігається з `podSelector: k8s-app=kube-dns`', 'МАЄ ТАКОЖ дозволяти `ipBlock: 169.254.20.10/32` на порту 53!'],
          ['Вартість між-AZ DNS трафіку', 'Випадково потрапляє на CoreDNS в іншій AZ', 'Відповідає з локального кешу вузла без між-AZ переходів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pod CoreDNS падають у `CrashLoopBackOff` одразу після запуску кластера з логом `plugin/loop: Loop (127.0.0.1:54321 -> :53) detected for zone "."`',
          causes: [
            'CoreDNS зчитав `/etc/resolv.conf` з успадкованої конфігурації хоста, що вказувала на `127.0.0.53` (`systemd-resolved`) або хостовий резолвер, який відбивав запити назад у `kube-dns` / localhost.'
          ],
          resolution: [
            'Вкажіть у `kubelet --resolv-conf=/run/systemd/resolve/resolv.conf` (минаючи заглушку `127.0.0.53`) АБО замініть `forward . /etc/resolv.conf` у `Corefile` CoreDNS на явні доступні IP корпоративних/хмарних DNS.'
          ]
        },
        {
          symptom: 'Мікросервіси ловлять випадкові рівно **5.00-секундні** сплески затримки на вихідних HTTPS-викликах, поки бекенд API та CPU CoreDNS цілком вільні',
          causes: [
            'Паралельні UDP-запити `A` + `AAAA` змагалися при вставці хешу в `nf_conntrack` ядра Linux (`insert_failed` > 0), загубили одну відповідь UDP DNS і чекали 5-секундного типового тайм-ауту glibc/musl.'
          ],
          resolution: [
            'Перевірте ненульові `insert_failed` / `early_drop` у `conntrack -S`; розгорніть `NodeLocal DNSCache` (з `NOTRACK` + `force_tcp` апстрімом) і поставте `ndots: "2"` + `single-request-reopen` на навантажених Pod.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Розпишіть точну математику, як `options ndots:5` у Kubernetes перетворює один пошук `api.stripe.com` на до 10 запитів до CoreDNS.',
          a: '`api.stripe.com` містить лише 2 крапки (`< 5`), тож glibc/musl трактує його як відносне ім’я, а не FQDN. Він перебирає всі чотири прописані домени `search` (`<ns>.svc.cluster.local`, `svc.cluster.local`, `cluster.local` плюс домен вузла на зразок `corp.example`) ПЕРЕД тим, як спробувати `api.stripe.com.`. Оскільки на кожному кроці надсилаються і `A` (IPv4), і `AAAA` (IPv6), один зовнішній виклик породжує `(4 пошукові + 1 кореневий) x 2 = 10` DNS-запитів!',
          difficulty: 'Principal'
        },
        {
          q: 'Як `NodeLocal DNSCache` повністю усуває 5-секундну гонку Linux UDP `nf_conntrack` для DNS?',
          a: '`NodeLocal DNSCache` підіймає `169.254.20.10` безпосередньо на кожному хості та додає `iptables -t raw ... -j NOTRACK` (або локальне перенаправлення Cilium) для `169.254.20.10:53`, цілковито обходячи `kube-proxy` NAT і вставку стану `nf_conntrack` для локальних UDP-запитів DNS — а промахи кешу переводить на постійний TCP (`force_tcp`) до `kube-dns`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому CoreDNS потрапляє в `CrashLoopBackOff` із помилкою `Loop detected` на вузлах Ubuntu із `systemd-resolved`, якщо не налаштувати `kubelet` належним чином?',
          a: 'На хостах із `systemd-resolved` файл `/etc/resolv.conf` містить `127.0.0.53`. Коли CoreDNS (`forward . /etc/resolv.conf`) успадковує `/etc/resolv.conf` або замикається крізь хостовий/кластерний DNS, вбудований плагін `loop` перехоплює власний пробний запит, що повернувся назад, і навмисно зупиняє процес для запобігання пакетному шторму. Вказання `--resolv-conf=/run/systemd/resolve/resolv.conf` (або явних IP у `Corefile`) чисто розриває петлю.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: вимірювання підсилення DNS-запитів через ndots:5 і тюнінг Pod dnsConfig',
        objectives: [
          'Зафіксувати точну кількість запитів до CoreDNS для `api.corp.example` при `ndots:5` проти `ndots:2` та крапки в кінці.',
          'Перевірити плагін `log` у `Corefile` та правила `NOTRACK` у таблиці `raw` для `NodeLocal DNSCache`.'
        ],
        steps: [
          'Тимчасово увімкніть `log` у `Corefile` CoreDNS в одноразовому кластері kind.',
          'Запустіть тестовий Pod із типовим `ndots:5` і виконайте `nslookup api.corp.example` проти `nslookup api.corp.example.`; порахуйте префіксні запити `NXDOMAIN` у `kubectl -n kube-system logs -l k8s-app=kube-dns`.',
          'Розгорніть Pod із `dnsConfig: options: [{name: "ndots", value: "2"}]`, перевірте скорочення кількості запитів і приберіть тимчасовий `log` із CoreDNS.'
        ]
      }
    },
    {
      title: 'Wtyczki CoreDNS forward/loop, amplifikacja ndots:5 (10x), NodeLocal DNSCache i wyścigi UDP Conntrack',
      designBrief: 'Wyeliminuj 10-krotną amplifikację DNS Podów powodowaną przez domyślne ndots:5 + search paths, unikaj pętli przekierowań CoreDNS na lokalny stub 127.0.0.53 i wdróż NodeLocal DNSCache z TCP upstream, by zatrzymać wyścigi UDP nf_conntrack.',
      overview: 'Opóźnienia DNS i okresowe 5-sekundowe zawieszenia to cichy zabójca nr 1 w produkcyjnych klastrach Kubernetes. Każdy standardowy Pod startuje z `/etc/resolv.conf` zawierającym `options ndots:5` i trzy domeny wyszukiwania — mnożąc JEDNO wywołanie zewnętrznego API (`api.stripe.com`) w **8–10 zapytań DNS** (`A` + `AAAA` dla każdego wewnętrznego sufiksu)! Połącz tę amplifikację z **wyścigami Linux UDP `nf_conntrack`** przy równoległych zapytaniach `A`/`AAAA` w `musl`/glibc lub pętlami CoreDNS na `systemd-resolved` hosta, a klaster doświadcza regularnych 5-sekundowych zacięć, dopóki nie wdrożysz **NodeLocal DNSCache** + strojenia `ndots` + TCP upstream.',
      keyConcepts: [
        {
          term: '`ndots:5` i amplifikacja ścieżek wyszukiwania `A`/`AAAA` (8x–10x)',
          detail: 'Domyślny `/etc/resolv.conf` Poda zawiera `search <ns>.svc.cluster.local svc.cluster.local cluster.local corp.example` oraz `options ndots:5`. Każda nazwa z `< 5` kropkami (np. `api.stripe.com` = 2 kropki!) nie osiąga progu `ndots:5`, zmuszając libc do odpytania WSZYSTKICH czterech domen wyszukiwania PRZED próbą domeny głównej — zwielokrotnionej przez równoległe `A` + `AAAA` (`10` zapytań UDP na `1` wywołanie!). Napraw kropką końcową (`api.stripe.com.`), `dnsConfig: ndots: "2"` lub higieną FQDN.'
        },
        {
          term: 'Wtyczka CoreDNS `loop` i `CrashLoopBackOff` (`127.0.0.53` / `/etc/resolv.conf`)',
          detail: 'CoreDNS używa `forward . /etc/resolv.conf`. Na węzłach Ubuntu/Debian z `systemd-resolved` plik `/etc/resolv.conf` hosta wskazuje `127.0.0.53` — lub pętla hosta odbija ruch z powrotem do ClusterIP `10.96.0.10`. Wtyczka `loop` przy starcie wysyła sondę; gdy wykryje własne zapytanie wracające w pętli, zatrzymuje CoreDNS błędem `Loop (...) detected` i `CrashLoopBackOff`! Zawsze kieruj kubelet przez `--resolv-conf=/run/systemd/resolve/resolv.conf` albo jawne firmowe DNS w `Corefile`.'
        },
        {
          term: 'Wyścig równoległych `A`/`AAAA` w Linux UDP `nf_conntrack` (5-sekundowy timeout)',
          detail: 'glibc/Alpine `musl` wysyłają zapytania `A` oraz `AAAA` równocześnie z **tego samego efemerycznego gniazda UDP** (krotki `conntrack`) do `ClusterIP 10.96.0.10:53`. Gdy oba lookup’y DNAT ścigają się przy wstawianiu do tablicy haszującej `nf_conntrack` na wielordzeniowych węzłach, jeden pakiet przegrywa blokadę (`conntrack -S`: `insert_failed`) i znika — wywołując 5-sekundową (`options timeout:5`) pauzę przed ponowieniem!'
        },
        {
          term: '`NodeLocal DNSCache` (`169.254.20.10`) i przejście na TCP CoreDNS Upstream',
          detail: '`NodeLocal DNSCache` działa jako `hostNetwork` DaemonSet na fikcyjnym interfejsie (`nodelocaldns`) pod `169.254.20.10` na KAŻDYM węźle. Pody kierują DNS prosto na `169.254.20.10` (omijając DNAT `kube-proxy` iptables oraz UDP `nf_conntrack` przez `NOTRACK`!), trafiają w lokalny bufor i eskalują nietrafienia trwałym połączeniem **TCP** (`prefer_tcp` / `force_tcp`) do `kube-dns`!'
        }
      ],
      architectureDetails: [
        'Dlaczego Alpine Linux (`musl`) potęguje incydenty DNS w Kubernetes: w przeciwieństwie do glibc (który robi sekwencyjny fallback i respektuje `single-request-reopen`), starszy `musl` w obrazach Alpine wysyła WSZYSTKIE zapytania wyszukiwania `A` + `AAAA` równolegle — maksymalizując kolizje UDP conntrack ORAZ ignorując czysty fallback do `TCP` przy obcinaniu UDP w starszych wydaniach. Aktualizacja obrazów bazowych lub wdrożenie `NodeLocal DNSCache` (`NOTRACK` + lokalny cache) całkowicie neutralizuje ten wyścig.',
        'CoreDNS `autopath`, `cache` i integracja firmowego Split-DNS: gdy Pody Kubernetes rozwiązują wewnętrzne firmowe nazwy FQDN (`erp.internal.corp.example`), umieść wydzielony blok w `Corefile` (`internal.corp.example:53 { forward . 10.10.0.53 10.10.0.54 { force_tcp } cache 30 }`), aby zapytania wewnętrzne szły niezawodnie do Infoblox/AD DNS po TCP/UDP, zostawiając `.` na lokalnych serwerach.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wdrożenie `NodeLocal DNSCache` zmienia docelowy IP DNS z IP Podów `kube-dns` na adres link-local `169.254.20.10` w `hostNetwork`. Każdy namespace z `NetworkPolicy` `default-deny-egress` NATYCHMIAST straci CAŁE rozwiązywanie nazw DNS, jeśli przed przełączeniem kubelet `--cluster-dns=169.254.20.10` (lub Cilium local-redirect) nie zezwolisz wszędzie na `ipBlock: { cidr: 169.254.20.10/32 }` (UDP/TCP 53)! Zweryfikuj też, czy reguły `NOTRACK` `nodelocaldns` nie kolidują z Cilium `kubeProxyReplacement`.',
        'Deterministyczny rollback: pozostaw Service `kube-dns` nienaruszony przy wdrażaniu `NodeLocal DNSCache` w trybie przechwytywania `iptables` (lub Cilium `LocalRedirectPolicy`): cofnięcie `NodeLocal DNSCache` polega jedynie na usunięciu DaemonSeta (`kubectl delete -f nodelocaldns.yaml`) lub `LocalRedirectPolicy`, dzięki czemu Pody natychmiast wracają do `10.96.0.10` (`kube-dns`) bez restartów.'
      ],
      cliTitles: [
        'Utwardzony Corefile dla CoreDNS (jawny upstream, Split-DNS i cache) + strojenie ndots:2 w Podzie',
        'Diagnostyka pętli CoreDNS, amplifikacji ndots, wyścigów UDP Conntrack i bufora NodeLocal'
      ],
      expected: 'Simulated evidence (offline lab model): przed optymalizacją `tcpdump -ni any port 53` z obciążonego Poda pytającego o `api.partner.example` rejestruje 10 pakietów UDP (`4` domeny search + root x `A`/`AAAA`), a `conntrack -S` zwiększa `insert_failed`. Po zastosowaniu `ndots: "2"` oraz `NodeLocal DNSCache` (`169.254.20.10` + `NOTRACK` + `force_tcp` upstream) liczba zapytań Podów spada o 80%, `insert_failed` zamiera na `0`, a 5-sekundowe skoki p99 DNS znikają.',
      comparisonTable: {
        title: 'Standardowy CoreDNS (`ClusterIP`) vs `NodeLocal DNSCache`',
        headers: ['Metryka / ścieżka', 'Standardowy CoreDNS (`10.96.0.10`)', '`NodeLocal DNSCache` (`169.254.20.10`)'],
        rows: [
          ['Ścieżka danych', 'Przechodzi `kube-proxy` NAT + `nf_conntrack` + przeskok międzywęzłowy', 'Lokalny proces w `hostNetwork` + `NOTRACK` (zero conntrack!)'],
          ['Ryzyko wyścigu UDP Conntrack', 'Wysokie przy równoległych `A`/`AAAA` (`5s` pauza)', 'Wyeliminowane lokalnie; nietrafienia idą po `TCP` wyżej'],
          ['Egress `NetworkPolicy`', 'Dopasowuje `podSelector: k8s-app=kube-dns`', 'MUSI TAKŻE dopuścić `ipBlock: 169.254.20.10/32` na porcie 53!'],
          ['Koszt transferu między-AZ DNS', 'Losowo trafia w CoreDNS w innej AZ', 'Odpowiada z lokalnego cache węzła bez skoków między AZ']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pody CoreDNS wpadają w `CrashLoopBackOff` od razu po starcie klastra z wpisem `plugin/loop: Loop (127.0.0.1:54321 -> :53) detected for zone "."`',
          causes: [
            'CoreDNS odczytał `/etc/resolv.conf` odziedziczony z hosta, który wskazywał `127.0.0.53` (`systemd-resolved`) lub lokalny serwer odbijający zapytania z powrotem do `kube-dns` / localhost.'
          ],
          resolution: [
            'Skieruj `kubelet --resolv-conf=/run/systemd/resolve/resolv.conf` (omijając stub `127.0.0.53`) ALBO podmień `forward . /etc/resolv.conf` w `Corefile` CoreDNS na jawne osiągalne adresy firmowych/chmurowych DNS.'
          ]
        },
        {
          symptom: 'Mikroserwisy łapią losowe, równe **5.00-sekundowe** skoki opóźnień na wywołaniach HTTPS na zewnątrz, podczas gdy backendowe API i CPU CoreDNS są całkowicie bezczynne',
          causes: [
            'Równoległe zapytania UDP `A` + `AAAA` ścigały się przy wstawianiu do tablicy haszującej `nf_conntrack` jądra Linux (`insert_failed` > 0), gubiąc jedną odpowiedź UDP DNS i czekając na 5-sekundowy domyślny timeout glibc/musl.'
          ],
          resolution: [
            'Sprawdź niezerowe `insert_failed` / `early_drop` w `conntrack -S`; wdróż `NodeLocal DNSCache` (z `NOTRACK` + `force_tcp` upstream) oraz ustaw `ndots: "2"` + `single-request-reopen` na intensywnie pytających Podach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Rozpisz dokładną matematykę pokazującą, jak `options ndots:5` w Kubernetes zamienia pojedyncze zapytanie o `api.stripe.com` w nawet 10 zapytań do CoreDNS.',
          a: '`api.stripe.com` zawiera tylko 2 kropki (`< 5`), więc glibc/musl traktuje je jako nazwę względną, a nie FQDN. Przechodzi kolejno przez wszystkie cztery zdefiniowane domeny `search` (`<ns>.svc.cluster.local`, `svc.cluster.local`, `cluster.local` oraz domenę węzła np. `corp.example`) ZANIM ostatecznie odpyta `api.stripe.com.`. Ponieważ każdy krok wysyła jednocześnie `A` (IPv4) i `AAAA` (IPv6), jedno wywołanie generuje `(4 domeny search + 1 root) x 2 = 10` zapytań DNS!',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób `NodeLocal DNSCache` całkowicie eliminuje 5-sekundowy wyścig Linux UDP `nf_conntrack` dla DNS?',
          a: '`NodeLocal DNSCache` wiąże adres `169.254.20.10` bezpośrednio na każdym hoście i konfiguruje `iptables -t raw ... -j NOTRACK` (lub lokalne przekierowanie Cilium) dla `169.254.20.10:53`, całkowicie omijając `kube-proxy` NAT i alokację wpisów `nf_conntrack` dla lokalnych pakietów UDP Pod-do-DNS — oraz zamienia zapytania wychodzące przy chybieniu cache na trwałe połączenie TCP (`force_tcp`) do `kube-dns`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego CoreDNS wpada w `CrashLoopBackOff` z błędem `Loop detected` na węzłach Ubuntu używających `systemd-resolved`, jeśli `kubelet` nie zostanie odpowiednio skonfigurowany?',
          a: 'Na hostach z `systemd-resolved` plik `/etc/resolv.conf` zawiera `127.0.0.53`. Gdy CoreDNS (`forward . /etc/resolv.conf`) dziedziczy `/etc/resolv.conf` lub zawraca przez DNS hosta/klastra, wbudowana wtyczka `loop` wychwytuje własną sondę wracającą z powrotem i celowo zatrzymuje proces, aby uniknąć burzy pakietów. Ustawienie `--resolv-conf=/run/systemd/resolve/resolv.conf` (lub jawnych adresów upstream w `Corefile`) czysto zrywa pętlę.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: pomiar amplifikacji zapytań DNS przy ndots:5 i strojenie Pod dnsConfig',
        objectives: [
          'Zliczyć dokładną liczbę zapytań trafiających do CoreDNS dla `api.corp.example` przy `ndots:5` vs `ndots:2` vs kropka końcowa.',
          'Zweryfikować wtyczkę `log` w `Corefile` oraz reguły `NOTRACK` w tablicy `raw` dla `NodeLocal DNSCache`.'
        ],
        steps: [
          'Włącz tymczasowo `log` w `Corefile` CoreDNS w jednorazowym klastrze kind.',
          'Uruchom Pod testowy z domyślnym `ndots:5` i wykonaj `nslookup api.corp.example` vs `nslookup api.corp.example.`; policz zapytania `NXDOMAIN` w `kubectl -n kube-system logs -l k8s-app=kube-dns`.',
          'Wdróż Pod z `dnsConfig: options: [{name: "ndots", value: "2"}]`, potwierdź redukcję zapytań i usuń tymczasowy `log` z CoreDNS.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 15: cn-k8s-kubeproxy-modes-epf-races
  // =========================================================================
  regTopic(
    'cn-k8s-kubeproxy-modes-epf-races',
    {
      title: 'Режими kube-proxy (iptables проти IPVS, nftables і eBPF Socket-LB) та пастки чорних дір',
      designBrief: 'Порівняйте режими kube-proxy iptables, IPVS, нативний nftables (K8s 1.31+) та Cilium eBPF kubeProxyReplacement за масштабом O(N) проти O(1), проблемами IPVS strictARP / плавного завершення та чорними дірами при дренуванні вузла чи Pod.',
      overview: 'За 5 000+ Services і 50 000 ендпоїнтів режим `iptables` у `kube-proxy` перетворює кожну зміну Endpoint на багатосекундне глобальне блокування `iptables-restore` та лінійний прохід пакета `O(N)`. Сучасні кластери Kubernetes пропонують трьох кращих наступників: **`IPVS`** (ядерна хеш-таблиця + L4-планувальники, хоча й із примхами strict ARP та плавного дренування), **нативний режим `nftables`** (GA у K8s 1.33, що замінює ланцюжки `iptables` хеш-словниками `nft` `vmap`) та **eBPF Socket-LB** (Cilium/Calico eBPF, який переписує `connect()` ще до появи пакетів!). Знання пасток кожного режиму — особливо плавного видалення `ipvs` і залишків правил `iptables` — запобігає прихованим збоям по всьому кластеру.',
      keyConcepts: [
        {
          term: 'Лінійний ланцюжок `O(N)` у режимі `iptables` і вузьке місце `iptables-restore`',
          detail: '`kube-proxy` `iptables` записує послідовні правила `KUBE-SERVICES` -> `KUBE-SVC-*` -> `KUBE-SEP-*` із каскадами ймовірності `--probability 1/k`. Кожен пакет проходить ланцюжки лінійно (`O(Services)`), а оновлення ОДНОГО Pod вимагає перезапису величезного дампу через `iptables-restore` — що займає секунди при високому оберті й гальмує синхронізацію правил.'
        },
        {
          term: 'Режим `IPVS` (хеш `O(1)`, `kube-ipvs0`, `strictARP` і пастки `conntrack`)',
          detail: '`IPVS` прив’язує всі Service VIP до фіктивного інтерфейсу `kube-ipvs0` і використовує хеш-таблицю ядра `O(1)` (`rr`, `lc`, `wrr`). Підступні пастки: (1) без `ipvs.strictARP: true` КОЖЕН вузол відповідає на ARP за всі VIP (`ARP flux`, ламає MetalLB L2!); (2) для швидкого повторного використання ефемерних портів потрібні `conn_reuse_mode=0` та `expire_nodest_conn=1`; (3) при видаленні Pod обнуляється вага `0`, що потребує коректного дренування.'
        },
        {
          term: 'Нативний режим `nftables` у Kubernetes (GA 1.33)',
          detail: '`kube-proxy --proxy-mode=nftables` формує окрему таблицю `kube-proxy` `nat`/`filter` в `nft` зі **словниками хешування `vmap` за `O(1)`** (`ip daddr . tcp dport vmap { ... }`), оминаючи глобальне блокування `iptables-restore`, пропускаючи зайві ланцюжки та чисто поєднуючись із сучасними дистрибутивами (RHEL 9/Debian 12/Ubuntu 24.04), де `iptables-legacy` прибрано.'
        },
        {
          term: 'eBPF Socket-LB (`Cilium kubeProxyReplacement`) і пастки міграції без `kube-proxy`',
          detail: 'Cilium eBPF повністю оминає `iptables`/`IPVS`/`nftables` — перехоплюючи системні виклики `connect()`/`sendmsg()` у хуках cgroup для Pod-to-ClusterIP і обробляючи NodePort/LoadBalancer у `tc`/XDP! Увага: при ввімкненні Cilium `kubeProxyReplacement=true` **видаліть** DaemonSet `kube-proxy` ТА вичистіть залишкові ланцюжки `iptables` `KUBE-SERVICES` (`kube-proxy --cleanup`), інакше старі правила перехоплюватимуть трафік хоста!'
        }
      ],
      architectureDetails: [
        'Чорні діри плавного завершення (`externalTrafficPolicy: Local` + `IPVS` проти `iptables`): за `externalTrafficPolicy: Local`, коли останній локальний Pod на Node-A входить у `Terminating`, його `EndpointSlice` виставляє `ready: false`, `terminating: true`, `serving: true`. `kube-proxy` миттєво переводить `healthCheckNodePort` у HTTP `503`, щоб зовнішні хмарні/апаратні LB припинили слати нові SYN на Node-A — лишаючи `terminating` ендпоїнти ЛИШЕ як запасний шлях в `iptables`/`nftables` (тоді як старіший механізм ваги 0 в `IPVS` відрізнявся між версіями K8s і міг рвати тривалі сесії без тюнінгу `conn_reuse_mode`!).',
        'Баг `IPVS` `conn_reuse_mode=0` і повторного використання вихідного порту: під великим потоком нових з’єднань (наприклад, NGINX upstream до ClusterIP) клієнт, що перевикористовує ефемерний порт під час IPVS `TIME_WAIT`, натикається на `net.ipv4.vs.conn_reuse_mode=1` (типово!) — через що IPVS мовчки відкидає новий `SYN` або направляє його на мертвий бекенд! Встановлення `net.ipv4.vs.conn_reuse_mode=0` із `conntrack=1` лікує 1-секундні тайм-аути SYN у навантажених IPVS-кластерах.',
        'Передумови та попередження про операційний ризик: ніколи не перемикайте `--proxy-mode` у `kube-proxy` (`iptables` <-> `ipvs` <-> `nftables`) на льоту на живих бойових вузлах без попереднього дренування! Зміна режиму на місці залишає старі правила `KUBE-*` `iptables` або адреси `kube-ipvs0` конфліктувати з новим проксі, доки не спрацює `kube-proxy --cleanup` і вузли не перезавантажаться або не скинуть стан — розриваючи активні TCP-сесії в усьому кластері.',
        'Детермінований відкат: виконуйте міграцію режимів `kube-proxy` через blue/green пули вузлів (`cordon`, `drain`, переобраз/приєднання нового пулу), а не правкою DaemonSet на живих нодах. Якщо екстрений відкат потрібен на канарейковому вузлі: поверніть попередній ConfigMap `kube-proxy` (`mode: "iptables"`), виконайте `kube-proxy --cleanup`, перезапустіть DaemonSet `kube-proxy` (`kubectl rollout restart ds/kube-proxy -n kube-system`) і перевірте `iptables-save -t nat | grep KUBE-SERVICES`.'
      ],
      cliTitles: [
        'Інспекція активного режиму kube-proxy, vmap у nftables, ваг/conntrack у IPVS і залишкових правил',
        'ConfigMap режиму kube-proxy nftables для Kubernetes 1.31+ і безпечні sysctl для IPVS'
      ],
      expected: 'Simulated evidence (offline lab model): на вузлі в режимі `nftables` команда `nft list table ip kube-proxy` використовує компактні переходи `vmap` (`ip daddr . tcp dport vmap { ... }`) замість 20 000 лінійних правил `iptables`; на вузлі `IPVS` із `strictARP: true` та `conn_reuse_mode=0` команда `ipvsadm -Ln` плавно оновлює ваги при завершенні Pod, а швидке перевикористання портів клієнтом минає без 1-секундних повторів SYN.',
      comparisonTable: {
        title: 'Порівняння площин даних сервісних проксі Kubernetes',
        headers: ['Режим', 'Складність пошуку', 'Особливість ARP / Conntrack', 'Найкращий масштаб і архітектура'],
        rows: [
          ['`iptables`', '`O(N)` лінійний прохід ланцюжка', 'Глобальне блокування `iptables-restore` при змінах', 'Малі кластери (<1 000 Services)'],
          ['`IPVS`', '`O(1)` ядерна хеш-таблиця', 'Потребує `strictARP: true` + `conn_reuse_mode=0`', 'Великі спадкові кластери до ери `nftables`/eBPF'],
          ['`nftables` (K8s 1.31+)', '`O(1)` хеш-пошук `nft` `vmap`', 'Потребує ядра >= 5.13 і `nft` >= 1.0.1', 'Сучасні стандартні кластери з `kube-proxy`'],
          ['Cilium eBPF Socket-LB', '`O(1)` обхід через eBPF-карти/сокети', 'Необхідно видалити `kube-proxy` + `--cleanup`', 'Максимальна пропускна здатність, DSR, Hubble, без netfilter']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після розгортання MetalLB L2 або переходу на `kube-proxy` у режимі IPVS зовнішній трафік `LoadBalancer` VIP хаотично стрибає між УСІМА вузлами кластера й рве TCP-сесії',
          causes: [
            '`kube-proxy` `IPVS` прив’язав кожен `LoadBalancer` VIP до `kube-ipvs0` на кожному воркері, а `strictARP: false` (типово!) дозволив `eth0` кожного вузла одночасно відповідати на ARP Who-Has за ці VIP!'
          ],
          resolution: [
            'Задайте `ipvs.strictARP: true` у ConfigMap `kube-proxy` (що примусово ставить `arp_ignore=1, arp_announce=2`), перезапустіть Pod `kube-proxy` і переконайтеся через `arping`, що відповідає лише обраний спікер MetalLB.'
          ]
        },
        {
          symptom: 'Кластер перевели з `kube-proxy` `iptables` на Cilium `kubeProxyReplacement=true` на місці, але випадкові потоки NodePort/ClusterIP усе ще б’ють у мертві Pod або зазнають подвійного NAT',
          causes: [
            'Залишкові NAT-ланцюжки `KUBE-SERVICES` / `KUBE-NODEPORTS` у `iptables` лишилися активними в ядрі хоста після видалення DaemonSet `kube-proxy` без запуску `kube-proxy --cleanup` (або перезавантаження вузлів).'
          ],
          resolution: [
            'Перевірте залишкові ланцюжки через `iptables-save | grep KUBE-`, виконайте `kube-proxy --cleanup` (або плавно перезавантажте воркери) і переконайтеся, що `cilium status` чисто показує `KubeProxyReplacement: True`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому навантажені проксі NGINX/Envoy, звертаючись до IPVS `ClusterIP` Service, можуть ловити загадкові 1-секундні тайм-аути SYN, коли `net.ipv4.vs.conn_reuse_mode` лишається на типовому значенні `1`?',
          a: 'Коли NGINX закриває бекенд-з’єднання і миттєво перевикористовує той самий ефемерний порт джерела для нового запиту в межах таймера `TIME_WAIT` IPVS, `conn_reuse_mode=1` намагається перевикористати/перепланувати запис за жорсткими переходами станів, що відкидає новий `SYN` (або прибиває до старого Pod із вагою 0) до 1-секундного TCP-ретрансміту. Встановлення `net.ipv4.vs.conn_reuse_mode=0` з `expire_nodest_conn=1` змушує IPVS поважати conntrack і робити чистий новий вибір.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому режим `nftables` у `kube-proxy` усуває багатосекундні сплески CPU, від яких страждає режим `iptables` на 10 000 Services?',
          a: 'Режим `iptables` кодує кожен Service та Endpoint у ланцюжки лінійних правил (`~4–6` правил на бекенд), вимагаючи і лінійного перегляду на кожен пакет, і повного атомарного дампу/перезапису всієї таблиці `nat` через `iptables-restore` при кожній дельті ендпоїнтів. Режим `nftables` зберігає ключі `(VIP, port)` в індексованих ядерних хеш-множинах `vmap` (пошук `O(1)` хоч для 100, хоч для 20 000 Services) і підтримує інкрементальні оновлення через netlink.',
          difficulty: 'Principal'
        },
        {
          q: 'Який залишковий артефакт у ядрі ламає пересилання пакетів, якщо інженер просто видаляє DaemonSet `kube-proxy` під час увімкнення Cilium `kubeProxyReplacement=true`?',
          a: 'Видалення Pod DaemonSet `kube-proxy` зупиняє контролер, але залишає в ядрі кожного вузла всі вже запрограмовані ланцюжки `iptables` (`KUBE-SERVICES`, `KUBE-POSTROUTING`, `KUBE-MARK-MASQ`) або VIP-адреси на `kube-ipvs0`! Потрібно виконати `kube-proxy --cleanup` (або дренувати й перезавантажити вузли), щоб Cilium eBPF чисто перебрав трансляцію Service.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння росту ланцюжків iptables проти пошуку nftables vmap і перевірка очищення IPVS',
        objectives: [
          'Виміряти ріст кількості правил на кожні 50 Services у режимі `iptables` проти `nftables`.',
          'Перевірити команди контролю очищення залишків `KUBE-SERVICES`.'
        ],
        steps: [
          'В одноразовому кластері kind із режимом `iptables` створіть 20 тестових Services і порахуйте `iptables-save -t nat | grep -c KUBE-`.',
          'Підніміть другий кластер kind із `kube-proxy` `mode: nftables`, створіть 20 ідентичних Services і огляньте диспетчеризацію `vmap` у `nft list table ip kube-proxy`.',
          'Складіть чеклист blue/green дренування вузлів + `kube-proxy --cleanup`, обов’язковий перед перемиканням режимів у продакшені.'
        ]
      }
    },
    {
      title: 'Tryby kube-proxy (iptables vs IPVS vs nftables vs eBPF Socket-LB) i pułapki czarnych dziur',
      designBrief: 'Porównaj tryby kube-proxy iptables, IPVS, natywny tryb nftables (K8s 1.31+) oraz Cilium eBPF kubeProxyReplacement pod kątem złożoności O(N) vs O(1), pułapek IPVS strictARP / łagodnego zamykania i czarnych dziur przy drenowaniu węzłów lub Podów.',
      overview: 'Przy ponad 5000 usług i 50 000 endpointów tryb `iptables` w `kube-proxy` zamienia każdą zmianę Endpoint w wielosekundową globalną blokadę `iptables-restore` i liniowe skanowanie `O(N)` dla pakietu. Nowoczesne klastry Kubernetes oferują trzech lepszych następców: **`IPVS`** (jądrowa tablica haszująca + harmonogramy L4, choć z pułapkami strict ARP i zamykania Podów), **natywny tryb `nftables`** (GA w K8s 1.33, zastępujący łańcuchy `iptables` słownikami haszującymi `nft` `vmap`) oraz **eBPF Socket-LB** (Cilium/Calico eBPF przepisujące `connect()` zanim powstaną pakiety!). Znajomość pułapek każdego trybu — zwłaszcza łagodnego usuwania w `ipvs` i pozostałości reguł `iptables` — zapobiega ukrytym awariom całego klastra.',
      keyConcepts: [
        {
          term: 'Liniowy łańcuch `O(N)` trybu `iptables` i wąskie gardło `iptables-restore`',
          detail: '`kube-proxy` `iptables` tworzy sekwencyjne reguły `KUBE-SERVICES` -> `KUBE-SVC-*` -> `KUBE-SEP-*` w kaskadzie prawdopodobieństw `--probability 1/k`. Każdy pakiet przemierza łańcuchy liniowo (`O(Services)`), a zmiana JEDNEGO Poda wymusza przepisanie gigantycznej tablicy przez `iptables-restore` — trwając sekundy przy dużej rotacji i powodując opóźnienia synchronizacji reguł.'
        },
        {
          term: 'Tryb `IPVS` (hasz `O(1)`, `kube-ipvs0`, `strictARP` i pułapki `conntrack`)',
          detail: '`IPVS` wiąże wszystkie Service VIP na fikcyjnym interfejsie `kube-ipvs0` i korzysta z jądrowej tablicy haszującej `O(1)` (`rr`, `lc`, `wrr`). Podchwytliwe pułapki: (1) bez `ipvs.strictARP: true` KAŻDY węzeł odpowiada na ARP dla wszystkich VIP (`ARP flux`, psuje MetalLB L2!); (2) szybkie ponowne użycie portów efemerycznych wymaga `conn_reuse_mode=0` i `expire_nodest_conn=1`; (3) usuwanie Poda ustawia wagę `0`, wymagając poprawnego drenowania.'
        },
        {
          term: 'Natywny tryb `nftables` w Kubernetes (GA 1.33)',
          detail: '`kube-proxy --proxy-mode=nftables` tworzy dedykowaną tablicę `kube-proxy` `nat`/`filter` w `nft` ze **słownikami haszującymi `vmap` o czasie `O(1)`** (`ip daddr . tcp dport vmap { ... }`), omijając blokady `iptables-restore`, pomijając zbędne łańcuchy i czysto współpracując z nowoczesnymi dystrybucjami (RHEL 9/Debian 12/Ubuntu 24.04), które porzuciły `iptables-legacy`.'
        },
        {
          term: 'eBPF Socket-LB (`Cilium kubeProxyReplacement`) i pułapki migracji bez `kube-proxy`',
          detail: 'Cilium eBPF całkowicie omija `iptables`/`IPVS`/`nftables` — przechwytując wywołania `connect()`/`sendmsg()` w punktach cgroup dla ruchu Pod-do-ClusterIP i obsługując NodePort/LoadBalancer w `tc`/XDP! Uwaga: przy uruchamianiu Cilium `kubeProxyReplacement=true` **usuń** DaemonSet `kube-proxy` ORAZ wyczyść stare łańcuchy `iptables` `KUBE-SERVICES` (`kube-proxy --cleanup`), inaczej zaległe reguły przejmą ruch hosta!'
        }
      ],
      architectureDetails: [
        'Czarne dziury łagodnego zamykania (`externalTrafficPolicy: Local` + `IPVS` vs `iptables`): przy `externalTrafficPolicy: Local`, gdy ostatni lokalny Pod na Node-A przechodzi w `Terminating`, jego `EndpointSlice` ustawia `ready: false`, `terminating: true`, `serving: true`. `kube-proxy` natychmiast przestawia `healthCheckNodePort` na HTTP `503`, aby zewnętrzne LB przestały kierować nowe SYN na Node-A — utrzymując endpointy `terminating` TYLKO awaryjnie w `iptables`/`nftables` (podczas gdy zachowanie wagi 0 w starszym `IPVS` różniło się między wydaniami K8s, zrywając długie sesje bez dostrojenia `conn_reuse_mode`!).',
        'Błąd `IPVS` `conn_reuse_mode=0` i ponownego użycia portu źródłowego: przy dużym natężeniu nowych połączeń (np. NGINX upstream do ClusterIP) klient ponownie używający portu efemerycznego w oknie `TIME_WAIT` IPVS trafia na `net.ipv4.vs.conn_reuse_mode=1` (domyślnie!) — przez co IPVS po cichu odrzuca nowy `SYN` lub kieruje go na wygasły backend! Ustawienie `net.ipv4.vs.conn_reuse_mode=0` z `conntrack=1` likwiduje 1-sekundowe timeouty SYN w mocno obciążonych klastrach IPVS.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przełączaj `--proxy-mode` w `kube-proxy` (`iptables` <-> `ipvs` <-> `nftables`) w locie na działających produkcyjnie węzłach bez wcześniejszego drenowania! Zmiana trybu w miejscu pozostawia stare reguły `KUBE-*` `iptables` lub adresy `kube-ipvs0` kolidujące z nowym proxy, dopóki nie uruchomi się `kube-proxy --cleanup` oraz nie zrestartuje/wyczyści węzłów — zrywając aktywne sesje TCP w całym klastrze.',
        'Deterministyczny rollback: przeprowadzaj migracje trybu `kube-proxy` na pulach węzłów blue/green (`cordon`, `drain`, re-image/dołączenie nowej puli), a nie przez edycję DaemonSeta na żywo. Jeśli na węźle kanarkowym konieczne jest awaryjne wycofanie: przywróć poprzedni ConfigMap `kube-proxy` (`mode: "iptables"`), wykonaj `kube-proxy --cleanup`, zrestartuj DaemonSet `kube-proxy` (`kubectl rollout restart ds/kube-proxy -n kube-system`) i sprawdź `iptables-save -t nat | grep KUBE-SERVICES`.'
      ],
      cliTitles: [
        'Inspekcja aktywnego trybu kube-proxy, vmap w nftables, wag/conntrack w IPVS oraz zaległych reguł',
        'ConfigMap trybu kube-proxy nftables dla Kubernetes 1.31+ i bezpieczne sysctl dla IPVS'
      ],
      expected: 'Simulated evidence (offline lab model): na węźle w trybie `nftables` polecenie `nft list table ip kube-proxy` stosuje zwięzłe rozgałęzienia `vmap` (`ip daddr . tcp dport vmap { ... }`) zamiast 20 000 liniowych reguł `iptables`; na węźle `IPVS` ze `strictARP: true` i `conn_reuse_mode=0` wynik `ipvsadm -Ln` płynnie aktualizuje wagi przy zamykaniu Podów, a szybkie ponowne użycie portów działa bez 1-sekundowych powtórek SYN.',
      comparisonTable: {
        title: 'Porównanie płaszczyzn danych proxy usług Kubernetes',
        headers: ['Tryb', 'Złożoność wyszukiwania', 'Specyfika ARP / Conntrack', 'Najlepsza skala i architektura'],
        rows: [
          ['`iptables`', '`O(N)` liniowe skanowanie łańcuchów', 'Globalna blokada `iptables-restore` przy zmianach', 'Małe klastry (<1000 usług)'],
          ['`IPVS`', '`O(1)` jądrowa tablica haszująca', 'Wymaga `strictARP: true` + `conn_reuse_mode=0`', 'Duże starsze klastry przed erą `nftables`/eBPF'],
          ['`nftables` (K8s 1.31+)', '`O(1)` wyszukiwanie `nft` `vmap`', 'Wymaga jądra >= 5.13 i `nft` >= 1.0.1', 'Nowoczesne standardowe klastry zachowujące `kube-proxy`'],
          ['Cilium eBPF Socket-LB', '`O(1)` obejście przez mapy/gniazda eBPF', 'Wymaga usunięcia `kube-proxy` + `--cleanup`', 'Najwyższa przepustowość, DSR, Hubble i brak netfilter']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wdrożeniu MetalLB L2 lub przełączeniu na `kube-proxy` w trybie IPVS ruch zewnętrzny do `LoadBalancer` VIP skacze losowo po WSZYSTKICH węzłach klastra i zrywa sesje TCP',
          causes: [
            '`kube-proxy` `IPVS` powiązał wszystkie `LoadBalancer` VIP na `kube-ipvs0` na każdym węźle roboczym, a `strictARP: false` (domyślnie!) pozwoliło `eth0` każdego węzła odpowiadać na ARP Who-Has dla tych VIP jednocześnie!'
          ],
          resolution: [
            'Ustaw `ipvs.strictARP: true` w ConfigMap `kube-proxy` (co wymusza `arp_ignore=1, arp_announce=2`), zrestartuj Pody `kube-proxy` i potwierdź przez `arping`, że odpowiada wyłącznie wybrany speaker MetalLB.'
          ]
        },
        {
          symptom: 'Przeniesiono klaster w miejscu z `kube-proxy` `iptables` na Cilium `kubeProxyReplacement=true`, lecz losowe połączenia NodePort/ClusterIP nadal trafiają do martwych Podów lub podlegają podwójnemu NAT',
          causes: [
            'Pozostałe łańcuchy NAT `KUBE-SERVICES` / `KUBE-NODEPORTS` `iptables` zostały aktywne w jądrze hosta po usunięciu DaemonSeta `kube-proxy` bez wykonania `kube-proxy --cleanup` (lub restartu węzłów).'
          ],
          resolution: [
            'Sprawdź zaległe łańcuchy przez `iptables-save | grep KUBE-`, uruchom `kube-proxy --cleanup` (albo wykonaj płynny restart węzłów) i zweryfikuj czyste `KubeProxyReplacement: True` w `cilium status`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wysokowydajne proxy NGINX/Envoy łączące się z usługą IPVS `ClusterIP` mogą doświadczać tajemniczych 1-sekundowych timeoutów SYN, gdy `net.ipv4.vs.conn_reuse_mode` ma domyślną wartość `1`?',
          a: 'Gdy NGINX zamyka połączenie do backendu i natychmiast ponownie używa tego samego efemerycznego portu źródłowego do otwarcia nowej sesji w trakcie licznika `TIME_WAIT` IPVS, `conn_reuse_mode=1` próbuje ponownie użyć/przekazać wpis przy sztywnych przejściach stanów, które porzucają nadchodzący `SYN` (albo kierują go na wygaszony Pod o wadze 0) aż do 1-sekundowej retransmisji TCP. Ustawienie `net.ipv4.vs.conn_reuse_mode=0` z `expire_nodest_conn=1` zmusza IPVS do poszanowania conntrack i czystego wyboru backendu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego tryb `nftables` w `kube-proxy` eliminuje wielosekundowe skoki CPU trapiące tryb `iptables` przy 10 000 usług?',
          a: 'Tryb `iptables` koduje każdą usługę i endpoint w liniowe łańcuchy reguł (`~4–6` reguł na backend), co wymusza zarówno liniową ewaluację pakietów, jak i zrzucanie/odbudowę całej tablicy `nat` atomowo przez `iptables-restore` przy każdej zmianie endpointu. Tryb `nftables` przechowuje klucze `(VIP, port)` w indeksowanych jądrowych słownikach haszujących `vmap` (`O(1)` niezależnie od 100 czy 20 000 usług) i wspiera przyrostowe aktualizacje netlink.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki pozostały w jądrze artefakt psuje przekazywanie pakietów, jeśli inżynier po prostu usunie DaemonSet `kube-proxy` przy włączaniu Cilium `kubeProxyReplacement=true`?',
          a: 'Usunięcie Podów DaemonSeta `kube-proxy` zatrzymuje jedynie kontroler, ale pozostawia w jądrze każdego węzła wszystkie zaprogramowane łańcuchy `iptables` (`KUBE-SERVICES`, `KUBE-POSTROUTING`, `KUBE-MARK-MASQ`) lub adresy VIP na `kube-ipvs0`! Konieczne jest uruchomienie `kube-proxy --cleanup` (lub zdrenowanie i restart węzłów), aby Cilium eBPF czysto przejął translację usług.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: porównanie przyrostu łańcuchów iptables vs lookup nftables vmap i weryfikacja czyszczenia IPVS',
        objectives: [
          'Zmierzyć wzrost liczby reguł na 50 usług w trybie `iptables` vs `nftables`.',
          'Potwierdzić polecenia weryfikacji usunięcia pozostałości `KUBE-SERVICES`.'
        ],
        steps: [
          'W jednorazowym klastrze kind z trybem `iptables` utwórz 20 testowych usług i policz `iptables-save -t nat | grep -c KUBE-`.',
          'Uruchom drugi klaster kind skonfigurowany z `kube-proxy` `mode: nftables`, utwórz 20 identycznych usług i zbadaj rozdzielanie `vmap` w `nft list table ip kube-proxy`.',
          'Spisz listę kontrolną drenowania węzłów blue/green + `kube-proxy --cleanup` wymaganą przed zmianą trybu na produkcji.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 16: cn-k8s-ingress-gateway-externaldns
  // =========================================================================
  regTopic(
    'cn-k8s-ingress-gateway-externaldns',
    {
      title: 'Ingress проти Gateway API (HTTPRoute/GatewayClass), ExternalDNS та інтеграція MetalLB/Cilium BGP VIP',
      designBrief: 'Порівняйте монолітну плутанину анотацій Ingress із рольовим розмежуванням Gateway API (GatewayClass, Gateway, HTTPRoute), безпечно підключайте ExternalDNS із TXT-володінням і txt-prefix та підкріплюйте шлюзи ECMP BGP VIP через MetalLB або Cilium.',
      overview: 'Застарілий Kubernetes `Ingress` зганяв платформні команди й розробників в єдиний плоский CRD, переповнений непереносимими анотаціями вендорів (`nginx.ingress.kubernetes.io/...`), слабкою багатоорендною ізоляцією доменів і суто HTTP-фокусом. **Gateway API** чітко розділяє відповідальність між інфраструктурою (`GatewayClass` + `Gateway`) і застосунками (`HTTPRoute` / `GRPCRoute` / `TLSRoute`), нативно інтегрується з **ExternalDNS** для автоматичної синхронізації A/TXT і пулами **MetalLB / Cilium BGP LoadBalancer IP**, дозволяючи bare-metal кластерам публікувати HA ECMP VIP прямо на комутатори ToR.',
      keyConcepts: [
        {
          term: '`Ingress` проти рольового розділення `GatewayClass` / `Gateway` / `HTTPRoute`',
          detail: 'В `Ingress` розробник із будь-якого namespace міг створити Ingress на `api.corp.example` або вставити небезпечні фрагменти Lua у спільний конфіг NGINX/HAProxy! Gateway API розділяє ролі: адміністратори платформи володіють `GatewayClass` (прив’язка контролера) і `Gateway` (VIP, порти, TLS-сертифікати, `allowedRoutes`), а команди сервісів підключають `HTTPRoute`, явно дозволені через `allowedRoutes` + `ReferenceGrant`.'
        },
        {
          term: 'Підкріплення `Gateway` через BGP VIP MetalLB / Cilium `LoadBalancer`',
          detail: 'При розгортанні `Gateway` (`gatewayClassName: cilium` або `envoy-gateway`) контролер або створює Kubernetes `Service` типу `LoadBalancer` (якому MetalLB чи Cilium `LB-IPAM` видає VIP з `IPAddressPool`/`CiliumLoadBalancerIPPool`), АБО напряму призначає IP у статус Gateway. Поєднання з BGP анонсує цей `/32` VIP з усіх вузлів шлюзу через ECMP.'
        },
        {
          term: 'Життєвий цикл `ExternalDNS`, `txt-owner-id` і фільтрація Split-Horizon',
          detail: '`external-dns` відстежує об’єкти `Gateway` + `HTTPRoute`/`TLSRoute` (або `Ingress`/`Service`), поєднує `route.spec.hostnames` із `gateway.status.addresses` та створює DNS-записи `A`/`AAAA` разом із маркерами володіння `TXT` (`heritage=external-dns,external-dns/owner=<cluster-id>`). Завжди передавайте `--domain-filter=k8s.corp.example` і `--policy=upsert-only` (спочатку!), щоб ExternalDNS НІКОЛИ не видалив кореневі або AD-записи компанії!'
        },
        {
          term: 'Умови статусу `Programmed` у Gateway проти `Accepted`/`ResolvedRefs` у `HTTPRoute`',
          detail: 'На відміну від `Ingress` (де діагностика статусу майже відсутня), Gateway API звітує структурованими умовами: `Gateway` показує `Accepted` (валідні синтаксис/клас) і `Programmed` (VIP + площина даних готові); `HTTPRoute` показує `Accepted` (слухач дозволяє цей namespace/hostname) і `ResolvedRefs` (бекенд Service існує або існує між-namespace `ReferenceGrant`!).'
        }
      ],
      architectureDetails: [
        'Наскрізний потік VIP -> Gateway -> Pod (без подвійного стрибка hairpinning): коли шлюз працює на **Cilium Gateway API** або **Envoy Gateway + Cilium BGP**, `/32` VIP (`198.51.100.60`) анонсується по BGP вузлами зі слухачами Gateway/eBPF. Вхідний TCP/443 термінує TLS на Gateway, обчислює правила шляху/заголовків `HTTPRoute` і направляє трафік прямо на IP бекенд-Pod — оминаючи подвійний стрибок `NodePort` `MASQUERADE` (семантика `externalTrafficPolicy: Local`).',
        'Запобіжник колізій ExternalDNS між кластерами (`--txt-prefix` + `--txt-owner-id`): якщо два кластери (`prod-eu` і `dr-eu`) керують записами в одній зоні Route53/Infoblox без унікальних `--txt-owner-id`, вони перезаписуватимуть або видалятимуть записи одне одного! Видавайте унікальний `--txt-owner-id` кожному кластеру та `--txt-prefix=k8s-` (щоб уникнути конфлікту CNAME/TXT на одному імені!).',
        'Передумови та попередження про операційний ризик: запуск `external-dns` із `--policy=sync` (типово в багатьох Helm-чартах!) БЕЗ `--domain-filter` та `--txt-owner-id` дозволяє `external-dns` видаляти вручну створені DNS-записи у корпоративній зоні або конфліктувати зі старими контролерами Ingress! Завжди запускайте нові інсталяції ExternalDNS спочатку з `--policy=upsert-only` і `--dry-run`, перевіряйте жорсткий `--domain-filter` лише на делегований піддомен (`*.apps.corp.example`) і налаштовуйте `Gateway` `allowedRoutes`, щоб недовірені namespace не захопили wildcard `*.corp.example`.',
        'Детермінований відкат: тримайте `Ingress` і `Gateway` паралельно під час міграцій через канарейкові ваги DNS або тестові імена `Gateway` (`gw-test.apps.corp.example`) до перемикання записів CNAME/A. Щоб негайно відкотити зламаний `HTTPRoute` або помилку ExternalDNS, поверніть попередній Git-коміт `HTTPRoute` (або видаліть конфліктний `HTTPRoute`) і тримайте `--policy=upsert-only` до стабілізації DNS.'
      ],
      cliTitles: [
        'Gateway API (GatewayClass + статичний BGP VIP Gateway + HTTPRoute) та безпечний ExternalDNS',
        'Діагностика умов Gateway Accepted/Programmed, ResolvedRefs і синхронізації ExternalDNS'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get gateway -n infra-gateway` виводить `ADDRESS: 198.51.100.60`, `PROGRAMMED: True`; `kubectl describe httproute` показує `Accepted: True` та `ResolvedRefs: True`; `external-dns` логує `CREATE: orders.apps.corp.example IN A 198.51.100.60` разом із TXT `_extdns.orders.apps.corp.example` із `owner=k8s-prod-eu-01`, не чіпаючи кореневих корпоративних записів.',
      comparisonTable: {
        title: 'Застарілий `Ingress` проти Kubernetes `Gateway API`',
        headers: ['Можливість', 'Старий `Ingress` (`networking.k8s.io/v1`)', '`Gateway API` (`gateway.networking.k8s.io/v1`)'],
        rows: [
          ['Багатоорендна безпека', 'Слабка (будь-який namespace заявляє будь-який домен)', 'Сильна (`allowedRoutes` + `ReferenceGrant`)'],
          ['L4/TLS-маршрутизація', 'Лише HTTP/HTTPS (вендорні костилі для TCP/TLS)', 'Нативні `HTTPRoute`, `GRPCRoute`, `TLSRoute`, `TCPRoute`'],
          ['Розподіл трафіку / Canary', 'Пропрієтарні анотації NGINX/ALB', 'Переносимі нативні `weight` + фільтри `RequestMirror`'],
          ['Діагностика / Статус', 'Часто порожній, доки не впаде трафік', 'Чіткі причини `Accepted`, `Programmed`, `ResolvedRefs`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Розгорнуто `HTTPRoute` із валідним бекенд-Service, але запити до Gateway повертають HTTP `404`, а `kubectl describe httproute` показує `ResolvedRefs: False` (`RefNotPermitted`)',
          causes: [
            '`HTTPRoute` живе в `infra-gateway` (або `app-a`), посилаючись у `backendRefs` на `Service` в `app-b`, і всередині `app-b` відсутній `ReferenceGrant`, що дозволяє таке між-namespace звернення.'
          ],
          resolution: [
            'Створіть `ReferenceGrant` у цільовому бекенд-namespace (`app-b`), дозволивши `from: HTTPRoute` із namespace маршруту звертатися до об’єктів `Service` у `app-b`, і перевірте `ResolvedRefs: True`.'
          ]
        },
        {
          symptom: '`ExternalDNS` сипле помилками провайдера DNS (`InvalidChangeBatch: CNAME + TXT conflict`) або не видаляє застарілі тестові записи',
          causes: [
            'Ім’я маршруту вказувало на CNAME-ціль без `--txt-prefix` (RFC забороняє TXT і CNAME на одній DNS-мітці!), АБО `--policy=upsert-only` навмисно блокував видалення записів під час очищення.'
          ],
          resolution: [
            'Завжди задавайте `--txt-prefix=_extdns.`, щоб TXT-записи володіння жили на безконфліктному сусідньому імені, та перевірте перехід на `--policy=sync` лише в межах виділеної зони `--domain-filter`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому промислові розгортання `ExternalDNS` завжди мають задавати `--txt-prefix` (на зразок `_extdns.`) разом із `--txt-owner-id` та `--domain-filter`?',
          a: 'Без `--txt-prefix` `ExternalDNS` записує свій `TXT`-запис володіння на те саме DNS-ім’я, що й `A`/`CNAME`. Хоча `A` + `TXT` співіснують, DNS RFC 1912 суворо забороняє `CNAME` + `TXT` на одній мітці (ламаючи CNAME-цілі AWS ELB/Cloudflare!), а пропуск `--domain-filter` чи `--txt-owner-id` ризикує перезаписати або видалити ручні корпоративні DNS-записи при `--policy=sync`.',
          difficulty: 'Principal'
        },
        {
          q: 'При налагодженні Gateway API `HTTPRoute`, що повертає HTTP 404 або 500, про що миттєво свідчать стани `Accepted: False (NotAllowedByListeners)` проти `ResolvedRefs: False (RefNotPermitted)`?',
          a: '`Accepted: False (NotAllowedByListeners)` означає, що власник `Gateway` відмовив у приєднанні `HTTPRoute` — або namespace маршруту не має мітки з `Gateway.spec.listeners[].allowedRoutes`, або hostname маршруту не перетинається з фільтром `hostname` слухача. `ResolvedRefs: False (RefNotPermitted)` означає, що маршрут приєднався до Gateway, але його `backendRefs` вказують на `Service` в іншому namespace без дозвільного `ReferenceGrant`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Gateway API усуває прив’язку до вендора порівняно зі старим Kubernetes `Ingress` під час міграції з NGINX Ingress Controller на Cilium або Envoy Gateway?',
          a: 'Старий `Ingress` виносив розширену маршрутизацію (ваги канарейки, переписування заголовків, тайм-аути, режими TLS) у непереносимі анотації (`nginx.ingress.kubernetes.io/*`), змушуючи переписувати всі маніфести при зміні контролера. Gateway API стандартизує ці примітиви прямо у переносимих полях `HTTPRoute` / `TLSRoute` / `BackendTLSPolicy`, тому зміна площини даних зазвичай зводиться до оновлення `Gateway.spec.gatewayClassName`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка умов статусу Gateway API, ReferenceGrant і правил префіксів ExternalDNS',
        objectives: [
          'Простежити переходи статусів `Accepted` і `ResolvedRefs` за відсутності `allowedRoutes` або `ReferenceGrant`.',
          'Перевірити детерміновану прив’язку VIP LoadBalancer у `Gateway.status.addresses`.'
        ],
        steps: [
          'Розгорніть `Gateway` із `allowedRoutes.namespaces.from: Selector` (`gw-tier: prod`) і створіть між-namespace `HTTPRoute` без `ReferenceGrant`.',
          'Виконайте `kubectl describe httproute`, щоб побачити `NotAllowedByListeners` -> додайте мітку namespace -> побачте `Accepted: True` + `RefNotPermitted` -> додайте `ReferenceGrant` -> отримайте `ResolvedRefs: True`.',
          'Перегляньте логи `external-dns --dry-run --source=gateway-httproute --txt-prefix=_extdns.`, щоб перевірити плановані записи A + TXT без зміни реального DNS.'
        ]
      }
    },
    {
      title: 'Ingress vs Gateway API (HTTPRoute/GatewayClass), ExternalDNS i integracja z MetalLB/Cilium BGP VIP',
      designBrief: 'Zestaw rozrost adnotacji starego Ingress z rozdziałem ról Gateway API (GatewayClass, Gateway, HTTPRoute), bezpiecznie konfiguruj ExternalDNS z własnością TXT i txt-prefix oraz zasilaj bramy przez ECMP BGP VIP z MetalLB lub Cilium.',
      overview: 'Starszy Kubernetes `Ingress` zmuszał zespoły platformowe i deweloperów do pracy w jednym płaskim CRD pełnym nieprzenośnych adnotacji dostawców (`nginx.ingress.kubernetes.io/...`), słabej izolacji wielodostępnych domen i ograniczenia do HTTP. **Gateway API** czysto rozdziela własność między infrastrukturę (`GatewayClass` + `Gateway`) a aplikacje (`HTTPRoute` / `GRPCRoute` / `TLSRoute`), integrując się natywnie z **ExternalDNS** do automatycznego uzgadniania rekordów A/TXT oraz pulami **MetalLB / Cilium BGP LoadBalancer IP**, dzięki czemu klastry bare-metal wystawiają HA ECMP VIP bezpośrednio na przełączniki ToR.',
      keyConcepts: [
        {
          term: '`Ingress` vs rozdział ról `GatewayClass` / `Gateway` / `HTTPRoute`',
          detail: 'W `Ingress` dowolny deweloper z dowolnego namespace mógł wystawić Ingress na `api.corp.example` lub wstrzyknąć ryzykowne snippety Lua do współdzielonego NGINX/HAProxy! Gateway API dzieli kompetencje: administratorzy platformy zarządzają `GatewayClass` (wiązanie kontrolera) i `Gateway` (VIP-y, porty, certyfikaty TLS, `allowedRoutes`), podczas gdy zespoły aplikacji podpinają `HTTPRoute` jawnie dopuszczone przez `allowedRoutes` + `ReferenceGrant`.'
        },
        {
          term: 'Zasilanie `Gateway` przez BGP VIP MetalLB / Cilium `LoadBalancer`',
          detail: 'Po wdrożeniu `Gateway` (`gatewayClassName: cilium` lub `envoy-gateway`) kontroler otwiera Kubernetes `Service` typu `LoadBalancer` (któremu MetalLB lub Cilium `LB-IPAM` przydziela VIP z `IPAddressPool`/`CiliumLoadBalancerIPPool`) LUB bezpośrednio przypisuje IP w statusie Gateway. Połączenie z BGP rozgłasza ten `/32` VIP ze wszystkich węzłów bramy przez ECMP.'
        },
        {
          term: 'Cykl życia `ExternalDNS`, `txt-owner-id` i filtrowanie Split-Horizon',
          detail: '`external-dns` obserwuje obiekty `Gateway` + `HTTPRoute`/`TLSRoute` (lub `Ingress`/`Service`), łączy `route.spec.hostnames` z `gateway.status.addresses` i tworzy rekordy DNS `A`/`AAAA` obok znaczników własności `TXT` (`heritage=external-dns,external-dns/owner=<cluster-id>`). Zawsze podawaj `--domain-filter=k8s.corp.example` oraz `--policy=upsert-only` (na start!), aby ExternalDNS NIGDY nie skasował firmowych rekordów głównych ani AD!'
        },
        {
          term: 'Warunki statusu `Programmed` w Gateway vs `Accepted`/`ResolvedRefs` w `HTTPRoute`',
          detail: 'W przeciwieństwie do `Ingress` (oferującego niemal zerową walidację statusu), Gateway API raportuje precyzyjne stany: `Gateway` pokazuje `Accepted` (poprawna składnia/klasa) i `Programmed` (VIP + płaszczyzna danych gotowe); `HTTPRoute` pokazuje `Accepted` (listener zezwala na ten namespace/hostname) oraz `ResolvedRefs` (istnieje backendowy Service albo między-namespace `ReferenceGrant`!).'
        }
      ],
      architectureDetails: [
        'Ścieżka od końca do końca VIP -> Gateway -> Pod (bez podwójnego skoku hairpinning): przy wsparciu **Cilium Gateway API** lub **Envoy Gateway + Cilium BGP**, `/32` VIP (`198.51.100.60`) jest rozgłaszany przez BGP z węzłów utrzymujących proxy/nasłuchy eBPF Gateway. Przychodzący TCP/443 kończy TLS na Gateway, ocenia reguły ścieżki/nagłówków `HTTPRoute` i kieruje ruch bezpośrednio na IP backendowych Podów — unikając podwójnego skoku `NodePort` `MASQUERADE` (semantyka `externalTrafficPolicy: Local`).',
        'Ochrona przed kolizją ExternalDNS między wieloma klastrami (`--txt-prefix` + `--txt-owner-id`): jeśli dwa klastry (`prod-eu` i `dr-eu`) zarządzają rekordami w tej samej strefie Route53/Infoblox bez unikalnych `--txt-owner-id`, nadpiszą lub usuną sobie nawzajem wpisy DNS! Nadawaj unikalne `--txt-owner-id` na klaster i `--txt-prefix=k8s-` (unikając konfliktu CNAME/TXT pod dokładnie tą samą nazwą!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: uruchomienie `external-dns` z `--policy=sync` (domyślne w wielu chartach Helm!) BEZ `--domain-filter` i `--txt-owner-id` pozwala `external-dns` usuwać ręcznie utrzymywane rekordy DNS w strefie korporacyjnej albo kolidować ze starymi kontrolerami Ingress! Nowe wdrożenia ExternalDNS zawsze startuj z `--policy=upsert-only` oraz `--dry-run`, ogranicz `--domain-filter` do delegowanej poddomeny (`*.apps.corp.example`) i wymuszaj `Gateway` `allowedRoutes`, by niezaufane namespace nie przejęły wildcardu `*.corp.example`.',
        'Deterministyczny rollback: utrzymuj `Ingress` i `Gateway` równolegle podczas migracji poprzez kanarkowe wagi DNS lub testowe hosty `Gateway` (`gw-test.apps.corp.example`) przed przełączeniem CNAME/A. Aby natychmiast cofnąć zepsuty `HTTPRoute` lub błędną zmianę ExternalDNS, przywróć poprzedni commit `HTTPRoute` w Git (lub usuń konfliktujący `HTTPRoute`) i zachowaj `--policy=upsert-only` do ustabilizowania DNS.'
      ],
      cliTitles: [
        'Gateway API (GatewayClass + statyczny BGP VIP Gateway + HTTPRoute) i bezpieczny ExternalDNS',
        'Diagnostyka warunków Gateway Accepted/Programmed, ResolvedRefs oraz synchronizacji ExternalDNS'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get gateway -n infra-gateway` wyświetla `ADDRESS: 198.51.100.60`, `PROGRAMMED: True`; `kubectl describe httproute` raportuje `Accepted: True` oraz `ResolvedRefs: True`; `external-dns` loguje `CREATE: orders.apps.corp.example IN A 198.51.100.60` obok TXT `_extdns.orders.apps.corp.example` z `owner=k8s-prod-eu-01`, nie naruszając nadrzędnych rekordów firmowych.',
      comparisonTable: {
        title: 'Starszy `Ingress` vs Kubernetes `Gateway API`',
        headers: ['Możliwość', 'Starszy `Ingress` (`networking.k8s.io/v1`)', '`Gateway API` (`gateway.networking.k8s.io/v1`)'],
        rows: [
          ['Bezpieczeństwo wielodostępne', 'Słabe (dowolny namespace może zająć domenę)', 'Silne (`allowedRoutes` + `ReferenceGrant`)'],
          ['Routing L4/TLS', 'Tylko HTTP/HTTPS (obejścia dostawców dla TCP/TLS)', 'Natywne `HTTPRoute`, `GRPCRoute`, `TLSRoute`, `TCPRoute`'],
          ['Podział ruchu / Canary', 'Własnościowe adnotacje NGINX/ALB', 'Przenośne natywne `weight` + filtry `RequestMirror`'],
          ['Diagnostyka / Status', 'Często puste do czasu awarii ruchu', 'Jawne powody `Accepted`, `Programmed`, `ResolvedRefs`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wdrożono `HTTPRoute` z poprawnym backendowym Service, jednak żądania do Gateway zwracają HTTP `404`, a `kubectl describe httproute` pokazuje `ResolvedRefs: False` (`RefNotPermitted`)',
          causes: [
            '`HTTPRoute` znajduje się w `infra-gateway` (lub `app-a`), wskazując w `backendRefs` na `Service` w `app-b`, a w `app-b` brakuje obiektu `ReferenceGrant` zezwalającego na odwołanie między namespace.'
          ],
          resolution: [
            'Utwórz `ReferenceGrant` w docelowym namespace backendu (`app-b`), zezwalając `from: HTTPRoute` z namespace trasy na odwołanie do obiektów `Service` w `app-b`, i zweryfikuj `ResolvedRefs: True`.'
          ]
        },
        {
          symptom: '`ExternalDNS` zgłasza błędy dostawcy DNS (`InvalidChangeBatch: CNAME + TXT conflict`) albo nie usuwa czysto starych rekordów testowych',
          causes: [
            'Nazwa hosta trasy wskazywała na cel CNAME przy braku `--txt-prefix` (RFC zabrania TXT i CNAME na tej samej etykiecie DNS!), ALBO `--policy=upsert-only` celowo blokowało kasowanie rekordów przy sprzątaniu.'
          ],
          resolution: [
            'Zawsze ustawiaj `--txt-prefix=_extdns.`, aby rekordy własności TXT trafiały na niekonfliktującą etykietę sąsiednią, i wdrażaj `--policy=sync` wyłącznie w wyznaczonej strefie `--domain-filter`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjne wdrożenia `ExternalDNS` muszą zawsze ustawiać `--txt-prefix` (np. `_extdns.`) wraz z `--txt-owner-id` i `--domain-filter`?',
          a: 'Bez `--txt-prefix` `ExternalDNS` zapisuje swój rekord własności `TXT` dokładnie pod tą samą nazwą DNS co rekord `A`/`CNAME`. Choć `A` + `TXT` współistnieją, standard DNS RFC 1912 surowo zabrania `CNAME` + `TXT` na jednej nazwie (psując cele CNAME AWS ELB/Cloudflare!), a pominięcie `--domain-filter` lub `--txt-owner-id` grozi nadpisaniem lub usunięciem ręcznych firmowych rekordów DNS w trybie `--policy=sync`.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy diagnozujesz `HTTPRoute` w Gateway API zwracający HTTP 404 lub 500, co natychmiast mówią Ci stany `Accepted: False (NotAllowedByListeners)` vs `ResolvedRefs: False (RefNotPermitted)`?',
          a: '`Accepted: False (NotAllowedByListeners)` oznacza, że właściciel `Gateway` odrzucił podpięcie `HTTPRoute` — albo namespace trasy nie ma etykiety wymaganej przez `Gateway.spec.listeners[].allowedRoutes`, albo hostname trasy nie pasuje do filtra `hostname` słuchacza. `ResolvedRefs: False (RefNotPermitted)` oznacza, że trasa podpięła się do Gateway, ale jej `backendRefs` wskazują `Service` w innym namespace bez autoryzującego `ReferenceGrant`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób Gateway API usuwa przywiązanie do dostawcy w porównaniu ze starym Kubernetes `Ingress` przy migracji z NGINX Ingress Controller na Cilium lub Envoy Gateway?',
          a: 'Stary `Ingress` przenosił zaawansowany routing (wagi kanarkowe, przepisywanie nagłówków, timeouty, tryby TLS) do nieprzenośnych adnotacji (`nginx.ingress.kubernetes.io/*`), wymuszając przepisywanie manifestów przy zmianie kontrolera. Gateway API standaryzuje te prymitywy bezpośrednio w przenośnych polach `HTTPRoute` / `TLSRoute` / `BackendTLSPolicy`, dzięki czemu zmiana płaszczyzny danych zwykle sprowadza się do zmiany `Gateway.spec.gatewayClassName`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: weryfikacja warunków statusu Gateway API, ReferenceGrant i reguł prefiksu ExternalDNS',
        objectives: [
          'Prześledzić przejścia stanów `Accepted` vs `ResolvedRefs` przy braku `allowedRoutes` lub `ReferenceGrant`.',
          'Zweryfikować deterministyczne wiązanie LoadBalancer VIP w `Gateway.status.addresses`.'
        ],
        steps: [
          'Wdróż `Gateway` z `allowedRoutes.namespaces.from: Selector` (`gw-tier: prod`) i utwórz między-namespace `HTTPRoute` bez `ReferenceGrant`.',
          'Sprawdź `kubectl describe httproute`, aby zobaczyć `NotAllowedByListeners` -> dodaj etykietę namespace -> zobacz `Accepted: True` + `RefNotPermitted` -> dodaj `ReferenceGrant` -> zobacz `ResolvedRefs: True`.',
          'Przejrzyj logi `external-dns --dry-run --source=gateway-httproute --txt-prefix=_extdns.`, weryfikując planowane rekordy A + TXT bez modyfikowania żywego DNS.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 17: cn-k8s-ngfw-hybrid-enterprise-integ
  // =========================================================================
  regTopic(
    'cn-k8s-ngfw-hybrid-enterprise-integ',
    {
      title: 'Інтеграція Kubernetes із корпоративними NGFW Palo Alto / FortiGate: Egress Gateways, ToR eBGP і гібридна інспекція',
      designBrief: 'Акуратно інтегруйте кластери Kubernetes зі stateful-екранами периметра та ядра Palo Alto PAN-OS і Fortinet FortiGate через статичні вихідні VIP Cilium Egress Gateway, Calico natOutgoing=false + ToR eBGP та захист від асиметрії.',
      overview: 'Корпоративні команди безпеки на Palo Alto PAN-OS або FortiGate NGFW відхиляють кластери Kubernetes, що розкидають випадкові IP воркерних вузлів (`MASQUERADE`) по брандмауерах — це знищує атрибуцію правил і ламає партнерські списки дозволу IP! І навпаки, вимкнення SNAT (`natOutgoing: false`) без ретельного планування маршрутів ToR eBGP породжує асиметричні скидання на stateful NGFW. Архітектори чисто вирішують це двома детермінованими шаблонами: (1) **Cilium Egress Gateway (`CiliumEgressGatewayPolicy`)**, що закріплює вихід namespace за статичними аудитованими SNAT IP, та (2) **маршрутизовані Pod CIDR через eBGP + `natOutgoing: false`**, симетрично спрямовані через зони безпеки NGFW.',
      keyConcepts: [
        {
          term: 'Проблема динамічного SNAT воркерних вузлів для корпоративних NGFW',
          detail: 'Типово (`MASQUERADE` / `natOutgoing: true`) Pod A на Node-1 виходить із IP Node-1, а після автоскейлінгу чи витіснення перезапускається на Node-5 і виходить уже з IP Node-5. Адміністратори Palo Alto/FortiGate не можуть підтримувати політики на рівні застосунків, коли 50 непов’язаних namespace ділять один динамічний пул IP вузлів!'
        },
        {
          term: 'Шаблон A: `CiliumEgressGatewayPolicy` (статичні детерміновані IP виходу)',
          detail: 'Cilium Egress Gateway маршрутизує вихідні пакети вибраних Pod (`namespace: app-payments, app: swift-client`) внутрішнім тунелем eBPF до призначених **вузлів Egress Gateway**, виконуючи SNAT у виділений статичний **`egressIP`** (`10.250.10.21`) на орендаря/namespace! NGFW надійно бачить `10.250.10.21` незалежно від того, на якому воркері працює Pod, дозволяючи суворі політики зон Palo Alto/FortiGate й партнерські allowlists.'
        },
        {
          term: 'Шаблон B: пряма маршрутизація Pod (`natOutgoing: false` / нативний BGP) + зони NGFW',
          detail: 'Коли внутрішні NGFW мусять інспектувати індивідуальні IP-адреси Pod (і вести журнали за Pod CIDR або через плагін Palo Alto Kubernetes User-ID / CN-Series), вимкніть вихідний NAT (`natOutgoing: false` / `ipv4NativeRoutingCIDR`), анонсуйте кластерні блоки Pod до комутаторів ToR/ядра по eBGP і виділіть для супернету кластера окрему Security Zone (`K8S-PROD-PODS`).'
        },
        {
          term: 'Ризик асиметричного повернення stateful NGFW і виправлення ECMP',
          detail: 'Palo Alto (`tcp-reject-non-syn`) та FortiGate (`reverse path` / stateful-таблиця сесій) СКИДАЮТЬ з’єднання, якщо вихідний `SYN` пройшов через Firewall-A, а зворотний `SYN-ACK` повернувся через Firewall-B (або взагалі оминув NGFW прямою комутацією ToR)! Усі Pod CIDR та Gateway VIP мають проходити симетрично крізь Active/Passive HA-пару (або Active/Active HA із синхронізацією сесій), а не крізь несинхронізовані окремі NGFW.'
        }
      ],
      architectureDetails: [
        'Забезпечення HA на вузлах Cilium Egress Gateway: один вузол Egress Gateway є єдиною точкою відмови! Cilium 1.15+ підтримує високу доступність `egressGateway` через пул шлюзів за `nodeSelector` (`egress-gw-pool: payments`) із активним перемиканням — виділіть окремі `egressIP` у підмережі шлюзів (наприклад, `/28` вторинні IP інтерфейсу) або інтегруйте BGP VIP failover, щоб втрата Gateway Node 1 безшовно переводила трафік на Gateway Node 2.',
        'Динамічні метадані Kubernetes у Palo Alto PAN-OS і FortiGate: окрім статичних IP, плагін Palo Alto Panorama / Cloud NGFW Kubernetes (і Fortinet FortiOS Kubernetes SDN Connector) опитують Kubernetes API (`Nodes`, `Pods`, `Services`, `Namespaces`) для наповнення **Dynamic Address Groups (DAGs)** / динамічних об’єктів брандмауера (`k8s_ns_payments`) — поєднуючи реальний Pod-роутинг (`natOutgoing: false`) із автоматичними правилами NGFW за мітками.',
        'Передумови та попередження про операційний ризик: ніколи не вимикайте `natOutgoing` (`false`) у живому кластері, доки: (1) комутатори ToR і вищі VRF NGFW активно не приймають і не маршрутизують повний `PodCIDR` назад у кластер, (2) вищі комутатори використовують `loose` uRPF (не strict для ECMP-шляхів), і (3) політики безпеки NGFW явно дозволяють `PodCIDR` (а не лише старі IP вузлів!). Також пам’ятайте: `CiliumEgressGatewayPolicy` ОБОВ’ЯЗКОВО має виключати внутрішньокластерні `PodCIDR` та `ServiceCIDR` із `destinationCIDRs` (через `excludedCIDRs`), інакше внутрішній трафік East-West завернеться петлею через Egress Gateway!',
        'Детермінований відкат: тримайте політики виходу namespace в ізольованих CRD GitOps (`CiliumEgressGatewayPolicy`) і перевіряйте лічильники збігів на NGFW перед видаленням старих правил для IP вузлів. Щоб миттєво відкотити зламану політику Egress Gateway, виконайте `kubectl delete ciliumegressgatewaypolicy <name>` (трафік миттєво повернеться до звичайного виходу вузла); для відкату `natOutgoing: false` поверніть `natOutgoing: true` у `IPPool` Calico.'
      ],
      cliTitles: [
        'Політика Cilium Egress Gateway (HA-пул вузлів + статичний SNAT IP орендаря + виключені CIDR)',
        'Перевірка BPF-карти політик Egress Gateway і доведення симетрії повернення крізь NGFW'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium-dbg bpf egress list` відображає IP Pod `app-payments` (`10.244.x.x`) -> `GatewayIP` -> `EgressIP 10.250.10.21`; `tcpdump` на `eth1` шлюзу підтверджує вихідні `SYN` суворо з `src 10.250.10.21`, поки внутрішній трафік `10.244.0.0/16` чисто минає шлюз завдяки `excludedCIDRs`. Команда Palo Alto `show session all filter source 10.250.10.21` фіксує активні симетричні сесії.',
      comparisonTable: {
        title: 'Архітектури інтеграції Kubernetes із корпоративним NGFW',
        headers: ['Архітектура', 'IP, який бачить Palo Alto / FortiGate', 'Потрібен BGP на андерлеї?', 'Найкраще корпоративне застосування'],
        rows: [
          ['Типовий `MASQUERADE` воркера', 'Динамічні IP воркерних вузлів', 'Ні (лише підмережа вузлів)', 'Лише dev/test; руйнує по-застосункові політики NGFW'],
          ['`CiliumEgressGatewayPolicy`', 'Статичний `egressIP` на namespace', 'Ні (L2/роутинг на NIC шлюзу)', 'Суворо регульований вихід + зовнішні партнерські allowlists'],
          ['Маршрутизований PodCIDR (`natOutgoing: false`)', 'Реальні IP кожного Pod (`10.244/16`)', 'Так (ToR eBGP + симетричне повернення)', 'Повна видимість East-West/North-South + SDN DAGs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одразу після застосування `CiliumEgressGatewayPolicy` із `destinationCIDRs: ["0.0.0.0/0"]` Pod у `app-payments` втрачають доступ до локальних Pod БД у `app-db` (`10.244.8.15`)',
          causes: [
            'В `excludedCIDRs` забули додати кластерний `PodCIDR` (`10.244.0.0/16`) або внутрішню підмережу вузлів, змусивши трафік East-West Pod-to-Pod завертатися на Egress Gateway і SNATитися крізь `eth1` у бік NGFW!'
          ],
          resolution: [
            'Завжди додавайте повний `PodCIDR`, `ServiceCIDR` і підмережі локальних вузлів у `excludedCIDRs` кожної `CiliumEgressGatewayPolicy`, після чого перевіряйте, що `cilium-dbg bpf egress list` пропускає внутрішньокластерні цілі.'
          ]
        },
        {
          symptom: 'Після вимкнення `natOutgoing` (`false`) у Calico/Cilium, щоб Palo Alto NGFW бачив реальні IP Pod, SYN до зовнішньої БД доходять чисто, проте `SYN-ACK` мовчки гинуть на NGFW (`flow_tcp_non_syn_drop`)',
          causes: [
            'Комутатори ядра/ToR на зворотному шляху оминули NGFW напряму до кластера K8s (або вихід пішов крізь NGFW-1, а повернення крізь несинхронізований NGFW-2), створивши stateful-асиметрію.'
          ],
          resolution: [
            'Переконайтеся, що VRF на ToR для K8s спрямовують і вихідний, і вхідний транзит до/від `PodCIDR` симетрично крізь один Active/Passive NGFW HA VIP (без обходу звороту через злиті IGP-маршрути).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому розгортання `CiliumEgressGatewayPolicy` із `destinationCIDRs: ["0.0.0.0/0"]` без `excludedCIDRs` ламає зв’язок Pod-to-Pod і Pod-to-CoreDNS усередині кластера?',
          a: 'Cilium оцінює `destinationCIDRs` для вихідного трафіку ще до оптимізації локальної маршрутизації. Збіг із `0.0.0.0/0` без `excludedCIDRs` перехоплює пакети до внутрішнього PodCIDR (`10.244.0.0/16`) та підмережі вузлів, тунелюючи їх на вузол Egress Gateway і застосовуючи SNAT у зовнішній NIC — ламаючи внутрішні політики й CoreDNS, доки кластерні CIDR явно не виключено.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте `CiliumEgressGatewayPolicy` проти вимкнення `natOutgoing` (`natOutgoing: false` + eBGP) при інтеграції Kubernetes із Palo Alto або FortiGate NGFW.',
          a: '`CiliumEgressGatewayPolicy` не вимагає жодних змін BGP для Pod CIDR на ToR і прив’язує конкретні namespace/мітки до статичних аудитованих SNAT `egressIP` — ідеально для жорстких партнерських списків дозволу IP та класичних L3-екранів. `natOutgoing: false` + eBGP зберігає кожен реальний IP Pod до самого NGFW (чудово для PAN-OS/FortiGate Kubernetes DAGs), але вимагає ToR BGP, ємності маршрутів NGFW і суворої симетрії зворотного шляху.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому stateful корпоративні NGFW на кшталт Palo Alto PAN-OS (`tcp-reject-non-syn`) миттєво скидають трафік Kubernetes, якщо архітектор анонсує `PodCIDR` по BGP одночасно на основний ToR і на обхідний комутатор ядра?',
          a: 'Якщо вихідні `SYN` від Pod проходять через NGFW, а зворотні `SYN-ACK` повертаються вигіднішим/точнішим BGP-маршрутом прямо з обхідного комутатора ядра до кластера (або через інший несинхронізований екран), NGFW ніколи не бачить `SYN-ACK` чи сесії, і блокує подальші пакети як асиметричні скидання `non-syn`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка статичного SNAT у Cilium Egress Gateway та ізоляції виключених CIDR',
        objectives: [
          'Переконатися, що `cilium-dbg bpf egress list` зіставляє вихід Pod суворо із зовнішніми призначеннями, пропускаючи `excludedCIDRs`.',
          'Довести збереження статичного `egressIP` SNAT навіть при переплануванні Pod на інший воркерний вузол.'
        ],
        steps: [
          'Увімкніть `egressGateway.enabled=true` і `bpf.masquerade=true` у багато-вузловій лабораторії Cilium.',
          'Застосуйте `payments-static-egress-gw` з `excludedCIDRs`, що покривають PodCIDR, ServiceCIDR та підмережу вузлів.',
          'Виконайте `curl` із Pod `app-payments` до зовнішнього тестового echo-сервера (логує `10.250.10.21`), переплануйте Pod на інший вузол, переконайтеся, що `egressIP` лишився `10.250.10.21`, а трафік East-West Pod-to-Pod не підлягає SNAT.'
        ]
      }
    },
    {
      title: 'Integracja Kubernetes z zaporami NGFW Palo Alto / FortiGate: Egress Gateways, ToR eBGP i inspekcja hybrydowa',
      designBrief: 'Integruj klastry Kubernetes ze stanowymi zaporami brzegowymi i wewnętrznymi Palo Alto PAN-OS oraz Fortinet FortiGate przy użyciu statycznych wyjściowych VIP Cilium Egress Gateway, Calico natOutgoing=false + ToR eBGP oraz ochrony przed asymetrią.',
      overview: 'Zespoły bezpieczeństwa prowadzące zapory Palo Alto PAN-OS lub FortiGate NGFW odrzucają klastry Kubernetes rozrzucające losowe IP węzłów roboczych (`MASQUERADE`) przez firewalle — niszczy to atrybucję reguł i psuje listy dozwolonych IP partnerów! Odwrotnie, wyłączenie SNAT (`natOutgoing: false`) bez starannego zaplanowania tras ToR eBGP wywołuje asymetryczne odrzucenia na stanowych NGFW. Architekci rozwiązują to czysto dwoma deterministycznymi wzorcami: (1) **Cilium Egress Gateway (`CiliumEgressGatewayPolicy`)** przypinającym ruch wychodzący namespace do statycznych, audytowalnych adresów SNAT oraz (2) **trasowanymi Pod CIDR przez eBGP + `natOutgoing: false`** kierowanymi symetrycznie przez strefy bezpieczeństwa NGFW.',
      keyConcepts: [
        {
          term: 'Problem dynamicznego SNAT węzłów roboczych dla korporacyjnych NGFW',
          detail: 'Domyślnie (`MASQUERADE` / `natOutgoing: true`) Pod A na Node-1 wychodzi z IP Node-1, a po autoskalowaniu lub eksmisji startuje na Node-5 i wychodzi już z IP Node-5. Administratorzy Palo Alto/FortiGate nie mogą utrzymywać polityk per aplikacja, gdy 50 niezwiązanych namespace dzieli dokładnie tę samą dynamiczną pulę IP węzłów!'
        },
        {
          term: 'Wzorzec A: `CiliumEgressGatewayPolicy` (statyczne deterministyczne IP wyjścia)',
          detail: 'Cilium Egress Gateway kieruje pakiety wychodzące wybranych Podów (`namespace: app-payments, app: swift-client`) wewnętrznym tunelem eBPF do wyznaczonych **węzłów Egress Gateway**, wykonując SNAT na dedykowany statyczny **`egressIP`** (`10.250.10.21`) per dzierżawca/namespace! NGFW niezawodnie widzi `10.250.10.21` niezależnie od węzła goszczącego Poda, umożliwiając ścisłe polityki stref Palo Alto/FortiGate i listy IP partnerów.'
        },
        {
          term: 'Wzorzec B: bezpośredni routing Podów (`natOutgoing: false` / natywny BGP) + strefy NGFW',
          detail: 'Gdy wewnętrzne NGFW muszą kontrolować indywidualne źródłowe IP Podów (i logować Pod CIDR natywnie lub przez wtyczkę Palo Alto Kubernetes User-ID / CN-Series), wyłącz wychodzący NAT (`natOutgoing: false` / `ipv4NativeRoutingCIDR`), rozgłoś bloki Podów klastra do przełączników ToR/rdzenia po eBGP i przypisz dedykowaną strefę bezpieczeństwa (`K8S-PROD-PODS`) obejmującą supernet klastra.'
        },
        {
          term: 'Zagrożenie asymetrycznym powrotem w stanowym NGFW i poprawka ECMP',
          detail: 'Palo Alto (`tcp-reject-non-syn`) oraz FortiGate (`reverse path` / stanowa tablica sesji) ODRZUCAJĄ połączenia, jeśli wychodzący `SYN` przeszedł przez Firewall-A, a powrotny `SYN-ACK` wrócił przez Firewall-B (lub w ogóle ominął zaporę przez bezpośredni routing ToR)! Upewnij się, że wszystkie Pod CIDR i Gateway VIP przechodzą symetrycznie przez parę Active/Passive HA (lub Active/Active HA z synchronizacją sesji), a nie przez osobne niezsynchronizowane NGFW.'
        }
      ],
      architectureDetails: [
        'Wysoka dostępność (HA) węzłów Cilium Egress Gateway: pojedynczy węzeł Egress Gateway to pojedynczy punkt awarii! Cilium 1.15+ wspiera HA dla `egressGateway` przez pulę węzłów bramy dobranych przez `nodeSelector` (`egress-gw-pool: payments`) z aktywnym przełączaniem — przypisz osobne `egressIP` w podsieci bramy (np. wtórne IP `/28` interfejsu) albo zintegruj failover BGP VIP, by utrata Gateway Node 1 płynnie przeniosła ruch na Gateway Node 2.',
        'Dynamiczna integracja metadanych Kubernetes w Palo Alto PAN-OS i FortiGate: poza statycznymi IP wtyczka Palo Alto Panorama / Cloud NGFW Kubernetes (oraz Fortinet FortiOS Kubernetes SDN Connector) obserwują API Kubernetes (`Nodes`, `Pods`, `Services`, `Namespaces`), wypełniając **Dynamic Address Groups (DAGs)** / dynamiczne obiekty zapory (`k8s_ns_payments`) — łącząc realny routing Podów (`natOutgoing: false`) z automatycznymi regułami NGFW po etykietach.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wyłączaj `natOutgoing` (`false`) na żywym klastrze, dopóki: (1) przełączniki ToR i nadrzędne VRF NGFW aktywnie nie odbierają i nie trasują całego `PodCIDR` z powrotem do klastra, (2) nadrzędne przełączniki nie używają `loose` uRPF (nie strict na ścieżkach ECMP) i (3) polityki bezpieczeństwa NGFW jawnie dopuszczają `PodCIDR` (a nie tylko stare IP węzłów!). Pamiętaj też, że `CiliumEgressGatewayPolicy` MUSI wykluczać wewnętrzne `PodCIDR` i `ServiceCIDR` z `destinationCIDRs` (przez `excludedCIDRs`), inaczej wewnętrzny ruch East-West zapętli się przez Egress Gateway!',
        'Deterministyczny rollback: przechowuj polityki wyjściowe namespace w izolowanych CRD GitOps (`CiliumEgressGatewayPolicy`) i sprawdzaj liczniki trafień na NGFW przed usunięciem starszych reguł dla IP węzłów. Aby natychmiast cofnąć błędną politykę Egress Gateway, wykonaj `kubectl delete ciliumegressgatewaypolicy <name>` (ruch wraca od razu do zwykłego wyjścia węzła); aby cofnąć `natOutgoing: false`, przywróć `natOutgoing: true` w `IPPool` Calico.'
      ],
      cliTitles: [
        'Polityka Cilium Egress Gateway (pula węzłów HA + statyczny SNAT IP dzierżawcy + wykluczone CIDR)',
        'Weryfikacja mapy BPF Egress Gateway i dowodzenie symetrii ruchu powrotnego przez NGFW'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium-dbg bpf egress list` mapuje adresy Podów `app-payments` (`10.244.x.x`) -> `GatewayIP` -> `EgressIP 10.250.10.21`; `tcpdump` na `eth1` węzła bramy potwierdza, że wychodzące pakiety `SYN` opuszczają węzeł ściśle z `src 10.250.10.21`, podczas gdy wewnętrzny ruch `10.244.0.0/16` czysto omija bramę przez `excludedCIDRs`. Polecenie Palo Alto `show session all filter source 10.250.10.21` rejestruje aktywne symetryczne sesje.',
      comparisonTable: {
        title: 'Architektury integracji Kubernetes z korporacyjnym NGFW',
        headers: ['Architektura', 'IP widziane przez Palo Alto / FortiGate', 'Wymagany BGP w underlay?', 'Najlepsze dopasowanie korporacyjne'],
        rows: [
          ['Domyślny `MASQUERADE` węzła', 'Dynamiczne IP węzłów roboczych', 'Nie (tylko podsieć węzłów)', 'Wyłącznie dev/test; psuje polityki NGFW per aplikacja'],
          ['`CiliumEgressGatewayPolicy`', 'Statyczny `egressIP` per namespace', 'Nie (L2/routing na NIC bramy)', 'Rygorystyczny regulowany ruch wychodzący + allowlisty partnerów'],
          ['Trasowany PodCIDR (`natOutgoing: false`)', 'Prawdziwe indywidualne IP Podów (`10.244/16`)', 'Tak (ToR eBGP + symetryczny powrót)', 'Pełna obserwowalność East-West/North-South + SDN DAGs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zaraz po wdrożeniu `CiliumEgressGatewayPolicy` z `destinationCIDRs: ["0.0.0.0/0"]` Pody w `app-payments` tracą dostęp do lokalnych Podów baz danych w `app-db` (`10.244.8.15`)',
          causes: [
            '`excludedCIDRs` pominęło klaster `PodCIDR` (`10.244.0.0/16`) lub podsieć węzłów, zmuszając ruch East-West Pod-do-Poda do przejścia przez Egress Gateway i SNAT na `eth1` w stronę NGFW!'
          ],
          resolution: [
            'Zawsze umieszczaj pełny `PodCIDR`, `ServiceCIDR` i podsieci węzłów w `excludedCIDRs` każdej `CiliumEgressGatewayPolicy`, a następnie sprawdź w `cilium-dbg bpf egress list`, czy cele wewnątrzklastrowe są pomijane.'
          ]
        },
        {
          symptom: 'Po wyłączeniu `natOutgoing` (`false`) w Calico/Cilium, aby Palo Alto NGFW widział prawdziwe IP Podów, pakiety SYN docierają do zewnętrznej bazy, lecz powrotne `SYN-ACK` są po cichu odrzucane na NGFW (`flow_tcp_non_syn_drop`)',
          causes: [
            'Przełączniki ToR/rdzenia na ścieżce powrotnej ominęły NGFW wprost do klastra K8s (albo ruch wyszedł przez NGFW-1, a wrócił przez niezsynchronizowany NGFW-2), tworząc asymetrię stanowej zapory.'
          ],
          resolution: [
            'Upewnij się, że VRF na ToR od strony K8s kierują zarówno ruch wychodzący, jak i powrotny tranzyt `PodCIDR` symetrycznie przez ten sam VIP pary Active/Passive NGFW HA (nigdy nie omijaj powrotu przez wyciekłe trasy IGP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wdrożenie `CiliumEgressGatewayPolicy` z `destinationCIDRs: ["0.0.0.0/0"]` bez `excludedCIDRs` psuje komunikację Pod-do-Poda i Pod-do-CoreDNS wewnątrz klastra?',
          a: 'Cilium ocenia `destinationCIDRs` dla ruchu wychodzącego przed optymalizacją routingu lokalnego. Dopasowanie `0.0.0.0/0` bez `excludedCIDRs` przechwytuje pakiety dla wewnętrznego PodCIDR (`10.244.0.0/16`) i podsieci węzłów, tunelując je do węzła Egress Gateway i wykonując SNAT na zewnętrzną kartę NIC — psując wewnętrzne polityki i CoreDNS, dopóki zakresy klastra nie zostaną jawnie wykluczone.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj `CiliumEgressGatewayPolicy` z wyłączeniem `natOutgoing` (`natOutgoing: false` + eBGP) przy integracji Kubernetes z zaporą Palo Alto lub FortiGate NGFW.',
          a: '`CiliumEgressGatewayPolicy` nie wymaga żadnych zmian BGP na ToR dla Pod CIDR i mapuje wybrane namespace/etykiety na statyczne audytowalne `egressIP` SNAT — idealne dla ścisłych list IP partnerów i klasycznych zapór L3. `natOutgoing: false` + eBGP zachowuje każde indywidualne IP Poda aż do NGFW (świetne z PAN-OS/FortiGate Kubernetes DAGs), lecz wymaga BGP na ToR, pojemności tablic tras NGFW oraz ścisłej symetrii ścieżki powrotnej.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego stanowe korporacyjne NGFW jak Palo Alto PAN-OS (`tcp-reject-non-syn`) natychmiast odrzucają ruch Kubernetes, jeśli architekt rozgłosi `PodCIDR` przez BGP zarówno na główny ToR, jak i na obejściowy przełącznik rdzeniowy?',
          a: 'Gdy wychodzące pakiety `SYN` z Poda opuszczają klaster przez NGFW, a powrotne `SYN-ACK` wracają korzystniejszą/bardziej szczegółową trasą BGP prosto z obejściowego przełącznika rdzeniowego do klastra (lub przez drugi niezsynchronizowany firewall), NGFW nigdy nie widzi `SYN-ACK` ani sesji i blokuje kolejne pakiety jako asymetryczne odrzucenia `non-syn`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: weryfikacja statycznego SNAT w Cilium Egress Gateway oraz izolacji wykluczonych CIDR',
        objectives: [
          'Zweryfikować, czy `cilium-dbg bpf egress list` mapuje wyjście Poda ściśle dla celów zewnętrznych z pominięciem `excludedCIDRs`.',
          'Udowodnić trwałość statycznego `egressIP` SNAT nawet po przeplanowaniu Poda na inny węzeł roboczy.'
        ],
        steps: [
          'Włącz `egressGateway.enabled=true` oraz `bpf.masquerade=true` w wielowęzłowym labie Cilium.',
          'Zastosuj `payments-static-egress-gw` z `excludedCIDRs` obejmującymi PodCIDR, ServiceCIDR oraz podsieć węzłów.',
          'Wykonaj `curl` z Poda `app-payments` do zewnętrznego serwera echo (loguje `10.250.10.21`), przeplanuj Pod na inny węzeł, potwierdź zachowanie `egressIP 10.250.10.21` oraz brak SNAT w ruchu East-West Pod-do-Poda.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 18: cn-cilium-ebpf-datapath-tc-xdp
  // =========================================================================
  regTopic(
    'cn-cilium-ebpf-datapath-tc-xdp',
    {
      title: 'Хуки площини даних Cilium eBPF: сокетний connect/sendmsg, tc Ingress/Egress, XDP і tail calls bpf_lxc',
      designBrief: 'Простежте виконання Cilium eBPF крізь сокетні хуки cgroup (connect/sendmsg), драйверне прискорення NIC XDP, clsact tc ingress/egress (bpf_host/bpf_lxc) та карти переходів tail-call, що минають Linux netfilter і kube-proxy.',
      overview: 'Cilium замінює лінійний обхід `iptables` і по-пакетні витрати `conntrack`, впроваджуючи скомпільований байт-код eBPF безпосередньо в чотири рівні хуків ядра Linux: **сокетні хуки cgroup (`connect`/`sendmsg`)** для миттєвої трансляції ClusterIP ще до появи пакета, **XDP** на кільці драйвера NIC для дротового прискорення NodePort/DSR і відкидання DDoS до виділення `sk_buff`, **`tc` (`clsact` `cls_bpf`)** на NIC хоста (`bpf_host`) і `veth` Pod (`bpf_lxc`) для ідентичності/політик/NAT/інкапсуляції та **eBPF tail calls** (`PROG_ARRAY`), що зчіплюють модульні етапи в межах обмежень верифікатора BPF.',
      keyConcepts: [
        {
          term: 'Балансування на рівні сокетів (`cgroup/connect4`, `sendmsg4`, `recvmsg4`)',
          detail: 'Коли Pod викликає `connect(10.96.40.10:443)`, cgroup-програма Cilium перехоплює системний виклик **до того, як буде створено бодай один пакет чи `sk_buff`**, обирає бекенд-Pod (`10.244.3.28:8443`) із `cilium_lb4_services_v2` за `O(1)` і переписує кортеж призначення на сокеті! Результат: пакети Pod-to-ClusterIP поводяться ідентично прямому трафіку Pod-to-Pod без жодного по-пакетного DNAT на `eth0` (примітка: увімкніть `bpf-lb-sock-hostns-only` при використанні sidecar service mesh як Istio, щоб усередині `netns` Pod лишався оригінальний VIP!).'
        },
        {
          term: 'XDP (`Native` драйвер проти `Generic` SKB і `Offloaded`) для North-South NodePort/DSR',
          detail: 'Запуск **`bpf_xdp`** у режимі `native` виконується всередині RX-переривання драйвера NIC **до того, як ядро виділить `sk_buff`**, відкидаючи заблоковані/DDoS-кадри (`XDP_DROP`) або перенаправляючи NodePort/DSR (`XDP_TX` / `XDP_REDIRECT`) на швидкості десятків мільйонів пакетів на секунду. Режим `generic` (`xdpgeneric`) працює вже після виділення `sk_buff` і не дає прискорення — використовуйте `native` лише на перевірених драйверах (`mlx5_core`, `ixgbe`, `i40e`, `ena`, `virtio_net`).'
        },
        {
          term: '`tc` `clsact` Direct-Action (`bpf_host` і `bpf_lxc`)',
          detail: 'На відміну від XDP (що не має хуків виходу й контексту `sk_buff` на кшталт тунелю чи сокета), **`tc` (`cls_bpf` direct-action)** кріпиться і на `ingress`, і на `egress` для `eth0`, `cilium_host`, `cilium_vxlan` та хостового `veth` кожного Pod (`lxc*`). `bpf_lxc` визначає ідентичність джерела, перевіряє L3/L4-політику (`cilium_policy_*`), conntrack (`cilium_ct4_global`), NAT і викликає `bpf_redirect_peer()` прямо в сусідній Pod `netns` — повністю оминаючи міст хоста й `netfilter`!'
        },
        {
          term: 'Tail Calls у `bpf_lxc` (карти `cilium_calls_*` `PROG_ARRAY`)',
          detail: 'Старі ядра Linux обмежують одну eBPF-програму стеком `512 bytes` і суворими лімітами розгалужень верифікатора (`1M` інструкцій на 5.x, `4K` на 4.x). Cilium розбиває `bpf_lxc` і `bpf_host` на компактні модульні етапи (розбір L3/L4 -> пошук CT -> вердикт політики -> NAT/інкапсуляція -> доставка), з’єднані через **`bpf_tail_call()`** із картами `PROG_ARRAY` — чисто оновлюючи кадр стека без накладних витрат виклику функцій.'
        }
      ],
      architectureDetails: [
        'Повний порядок виконання хуків для входу й виходу Pod: на виході Pod A `connect()` потрапляє в cgroup `connect4` (ClusterIP -> Pod B IP) -> Pod `eth0` іде крізь `veth` на хостовий `lxcA` (`tc ingress` запускає `bpf_lxc`: задає `CiliumIdentity`, оновлює `ct4`, перевіряє egress `CiliumNetworkPolicy`, маршрутизує через `bpf_redirect_peer()` у локальний `lxcB` АБО інкапсулює/нативно шле в `eth0` `tc egress` `bpf_host`). Зовнішній вхідний NodePort потрапляє в `eth0` XDP (`bpf_xdp` DSR/DNAT) або `tc ingress` (`bpf_host`) перед доставкою в цільовий `lxcB` (`tc egress`).',
        'Взаємодія з sidecar Service Mesh (`bpf.lbExternalClusterIP` / `socketLB.hostNamespaceOnly`): оскільки `cgroup/connect4` підміняє ClusterIP на IP Pod під час `connect()`, sidecar Envoy/Istio всередині Pod бачить IP кінцевого Pod замість VIP `ClusterIP` — ламаючи L7 HTTP-маршрутизацію Istio `VirtualService`, доки не задано `socketLB.hostNamespaceOnly=true` (що повертає балансування Pod назад у хуки `tc`, аби Envoy бачив початковий ClusterIP!).',
        'Передумови та попередження про операційний ризик: увімкнення `loadBalancer.acceleration=native` (`bpf_xdp`) на непідтримуваних драйверах NIC, агрегованих інтерфейсах без підтримки XDP bond або багаточергових NIC із невідповідною кількістю кілець RX (`rx_channels` != CPU чи малим headroom) миттєво ламає запуск `cilium-agent` або мовчки скидає вхідні кадри! Завжди перевіряйте матрицю сумісності драйверів NIC і спершу тестуйте `native` XDP на канарейковому пулі вузлів.',
        'Детермінований відкат: тримайте Helm values у GitOps. Якщо ввімкнення `loadBalancer.acceleration=native` або `bpf.hostLegacyRouting=false` порушує стабільність NIC на пулі вузлів, негайно відкотіться через `helm upgrade cilium ... --set loadBalancer.acceleration=disabled --set bpf.hostLegacyRouting=true` і переконайтеся, що `cilium-dbg status` показує чисте підключення площини даних без втрат пакетів.'
      ],
      cliTitles: [
        'Інспекція живих хуків Cilium eBPF (bpftool, tc clsact, XDP і карти tail-call)',
        'Промислові параметри Helm для eBPF Host-Routing, Socket-LB і нативного прискорення XDP'
      ],
      expected: 'Simulated evidence (offline lab model): `bpftool net show` підтверджує наявність на `eth0` програм `xdp` (`cil_xdp_entry`, режим `driver`) та фільтрів `tc` `clsact` (`cil_from_netdev`, `cil_to_netdev`), тоді як `lxc*` показують `cil_from_container`/`cil_to_container`. `cilium-dbg status` звітує `Host Routing: BPF` і `KubeProxyReplacement: True` із нульовими збігами `iptables` `KUBE-SERVICES`.',
      comparisonTable: {
        title: 'Рівні хуків Cilium eBPF та їхні зони відповідальності',
        headers: ['Рівень хука ядра', 'Момент виконання', 'Основні задачі Cilium', 'Ключовий операційний нюанс'],
        rows: [
          ['`cgroup` (`connect4`/`sendmsg4`)', 'На системному виклику сокета (до пакета)', 'Трансляція Pod-to-ClusterIP LB (`O(1)`)', 'Ставте `hostNamespaceOnly: true` при sidecar Istio'],
          ['`XDP` (`native` драйвер RX)', 'Кільцевий буфер NIC (до `sk_buff`)', 'Надшвидкий NodePort/DSR і відсікання DDoS до стеку', 'Потребує сумісного драйвера (`mlx5`, `ixgbe`, `ena`); лише ingress'],
          ['`tc` `clsact` (`bpf_host` / `bpf_lxc`)', 'Шлях `sk_buff` на вході й виході', 'Політика ідентичності, CT, SNAT, encap і `bpf_redirect_peer`', 'Минає `netfilter` за BPF host-routing (`hostLegacyRouting: false`)'],
          ['`PROG_ARRAY` Tail Calls', 'Ланцюжок усередині `tc`/`XDP`', 'Розбиває етапи площини даних під ліміти верифікатора BPF', 'Відсутність/пошкодження карти `cilium_calls` зупиняє форвардинг']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увімкнення `loadBalancer.acceleration=native` переводить Pod DaemonSet `cilium-agent` у `CrashLoopBackOff` на старіших хмарних VM або бондованих хостах із помилкою `Failed to attach XDP program: Operation not supported`',
          causes: [
            'Драйвер фізичного/віртуального NIC вузла (або режим Linux bonding без ядерної підтримки XDP bond >= 5.15 чи нестача RX-дескрипторів headroom) відхиляє нативне підключення XDP.'
          ],
          resolution: [
            'Негайно відкотіть (`--set loadBalancer.acceleration=disabled`), перевірте можливості драйвера через `ethtool -i <nic>` та `bpftool net show` і підтвердьте сумісність XDP на канарейковому вузлі перед повторним увімкненням.'
          ]
        },
        {
          symptom: 'Після переходу на Cilium `socketLB.enabled=true` маршрутизація L7 HTTP Istio sidecar `VirtualService` і канарейкове розщеплення перестають бачити запити до ClusterIP всередині Pod',
          causes: [
            'Cilium `cgroup/connect4` переклав `ClusterIP` у сирий IP бекенд-Pod ще до того, як `iptables` TPROXY/REDIRECT sidecar-контейнера Envoy перехопив пакет, тому Envoy втратив контекст оригінального Service VIP.'
          ],
          resolution: [
            'Задайте `socketLB.hostNamespaceOnly=true` у Helm values Cilium і перезапустіть `cilium-agent`, щоб простори імен Pod спрямовували ClusterIP на Envoy/tc, поки хостовий namespace зберігає прискорення Socket-LB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як сокетний балансувальник Cilium `cgroup/connect4` повністю уникає по-пакетного NAT у трафіку Pod-to-ClusterIP?',
          a: 'Замість перехоплення кожного пакета в `iptables`/`tc`, `cgroup/connect4` перехоплює системний виклик `connect()` застосунку всередині ядра ще до генерації будь-якого IP-пакета. Він знаходить `ClusterIP` у `cilium_lb4_services_v2`, обирає здоровий бекенд-Pod і прямо підміняє `user_ip4` та `user_port` на сокеті — тож кожен подальший пакет виходить із Pod уже адресованим на реальний IP бекенд-Pod.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cilium може запускати `bpf_xdp` у режимі `native` на `eth0` для прискорення NodePort/DSR, але ВСЕ ОДНО мусить покладатися на `tc` (`cls_bpf`) для політик `bpf_lxc` Pod і вихідного NAT?',
          a: 'XDP працює виключно на RX (`ingress`) усередині драйвера NIC до існування `sk_buff` — він не має хука виходу (`egress`), не може повноцінно приєднатися до виходу контейнерного `veth` із сокетним/cgroup-контекстом і не бачить метаданих Linux-сокета чи `tc`. `tc` `clsact` підтримує як вхід, так і вихід на `eth0` та пристроях `lxc*` із повним контекстом `sk_buff`.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо Cilium розбиває обробку пакетів `bpf_lxc` через переходи `bpf_tail_call()`, замість компіляції однієї гігантської функції eBPF?',
          a: 'Верифікатор eBPF у ядрі Linux накладає жорсткі обмеження на одну програму (зокрема, `512-байтний` стек і ліміти інструкцій/розгалужень у різних версіях ядра) та потребує динамічного вмикання функцій (NAT, DSR, IPsec, L7-проксі). Tail calls через карти переходів `PROG_ARRAY` дозволяють Cilium ланцюжково поєднувати модульні етапи (`CT -> Policy -> NAT/Redirect`) майже з нульовими витратами без переповнення стека BPF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: картування ядерних хуків eBPF на NIC хоста та veth Pod за допомогою bpftool і tc',
        objectives: [
          'Спостерігати живі `cgroup/connect4`, `tc` `cls_bpf` (`bpf_host` / `bpf_lxc`) і карти tail-call `PROG_ARRAY` на вузлі Cilium.',
          'Простежити, як `socketLB` переписує з’єднання ClusterIP ще до появи будь-якого VIP у `tcpdump` на `eth0`.'
        ],
        steps: [
          'В одноразовому кластері kind/k3d із Cilium (`kubeProxyReplacement=true`) виконайте `bpftool net show` і `tc filter show dev <lxc_if> ingress` усередині оболонки вузла.',
          'Запустіть `tcpdump -ni any host <ClusterIP>` на вузлі під час виконання `curl http://<ClusterIP>` із тестового Pod — зафіксуйте нуль SYN-пакетів до `<ClusterIP>` на `eth0`/`lxc*`, оскільки `cgroup/connect4` уже переклав сокет на `<PodIP>`!',
          'Огляньте `cilium-dbg bpf lb list`, щоб підтвердити точні записи відповідності ClusterIP-до-PodIP.'
        ]
      }
    },
    {
      title: 'Punkty zaczepienia Cilium eBPF: gniazdowe connect/sendmsg, tc Ingress/Egress, XDP i tail calls bpf_lxc',
      designBrief: 'Prześledź wykonywanie Cilium eBPF przez punkty cgroup gniazd (connect/sendmsg), akcelerację XDP w sterowniku NIC, clsact tc ingress/egress (bpf_host/bpf_lxc) oraz mapy skoków tail-call omijające Linux netfilter i kube-proxy.',
      overview: 'Cilium zastępuje liniowe przeszukiwanie `iptables` i narzut `conntrack` na każdym pakiecie, wstrzykując skompilowany kod bajtowy eBPF bezpośrednio w cztery warstwy punktów jądra Linux: **punkty cgroup gniazd (`connect`/`sendmsg`)** dla natychmiastowej translacji ClusterIP przed utworzeniem pakietu, **XDP** w pierścieniu sterownika karty NIC dla akceleracji NodePort/DSR i odrzucania DDoS przed alokacją `sk_buff`, **`tc` (`clsact` `cls_bpf`)** na NIC hosta (`bpf_host`) oraz `veth` Podów (`bpf_lxc`) dla tożsamości/polityk/NAT/enkapsulacji, a także **eBPF tail calls** (`PROG_ARRAY`) łączące modularne etapy w limitach weryfikatora BPF.',
      keyConcepts: [
        {
          term: 'Równoważenie na poziomie gniazd (`cgroup/connect4`, `sendmsg4`, `recvmsg4`)',
          detail: 'Gdy Pod wywołuje `connect(10.96.40.10:443)`, program cgroup Cilium przechwytuje wywołanie systemowe **zanim powstanie jakikolwiek pakiet czy `sk_buff`**, wybiera Pod backendowy (`10.244.3.28:8443`) z `cilium_lb4_services_v2` w czasie `O(1)` i przepisuje docelową krotkę na gnieździe! Efekt: ruch Pod-do-ClusterIP zachowuje się identycznie jak bezpośredni Pod-do-Poda bez per-pakietowego DNAT na `eth0` (uwaga: ustaw `bpf-lb-sock-hostns-only` przy sidecarach service mesh jak Istio, aby gniazda wewnątrz `netns` Poda widziały oryginalny VIP!).'
        },
        {
          term: 'XDP (`Native` sterownika vs `Generic` SKB i `Offloaded`) dla North-South NodePort/DSR',
          detail: 'Uruchomienie **`bpf_xdp`** w trybie `native` wykonuje kod w przerwaniu RX sterownika NIC **zanim jądro zaalokuje `sk_buff`**, odrzucając zablokowane/DDoS ramki (`XDP_DROP`) lub przekierowując NodePort/DSR (`XDP_TX` / `XDP_REDIRECT`) z prędkością dziesiątek milionów pakietów na sekundę. Tryb `generic` (`xdpgeneric`) działa już po alokacji `sk_buff` i nie daje przyspieszenia — używaj `native` wyłącznie na sprawdzonych sterownikach (`mlx5_core`, `ixgbe`, `i40e`, `ena`, `virtio_net`).'
        },
        {
          term: '`tc` `clsact` Direct-Action (`bpf_host` i `bpf_lxc`)',
          detail: 'W odróżnieniu od XDP (który nie ma punktów wyjścia ani metadanych `sk_buff` takich jak kontekst tunelu czy gniazda), **`tc` (`cls_bpf` direct-action)** podpina się pod `ingress` i `egress` kart `eth0`, `cilium_host`, `cilium_vxlan` oraz hostowego końca `veth` każdego Poda (`lxc*`). `bpf_lxc` ustala tożsamość źródła, egzekwuje politykę L3/L4 (`cilium_policy_*`), conntrack (`cilium_ct4_global`), NAT i wywołuje `bpf_redirect_peer()` prosto do docelowego Poda `netns` — całkowicie omijając most hosta i `netfilter`!'
        },
        {
          term: 'Wywołania ogonowe (Tail Calls) w `bpf_lxc` (mapy `cilium_calls_*` `PROG_ARRAY`)',
          detail: 'Starsze jądra Linux ograniczają pojedynczy program eBPF do stosu `512 bytes` oraz ścisłych limitów gałęzi weryfikatora (`1M` instrukcji w 5.x, `4K` w 4.x). Cilium dzieli `bpf_lxc` i `bpf_host` na małe etapy modularne (parsowanie L3/L4 -> lookup CT -> werdykt polityki -> NAT/enkapsulacja -> dostarczenie), spinane przez **`bpf_tail_call()`** z użyciem map `PROG_ARRAY` — zerując ramkę stosu bez kosztu wywołania funkcji.'
        }
      ],
      architectureDetails: [
        'Pełna kolejność wykonania punktów zaczepienia dla ruchu wychodzącego i przychodzącego Poda: przy wyjściu z Poda A `connect()` trafia w cgroup `connect4` (ClusterIP -> Pod B IP) -> `eth0` Poda przechodzi przez `veth` na hostowy `lxcA` (`tc ingress` odpala `bpf_lxc`: nadaje `CiliumIdentity`, aktualizuje `ct4`, sprawdza egress `CiliumNetworkPolicy`, przekazuje przez `bpf_redirect_peer()` do lokalnego `lxcB` LUB enkapsuluje/trasuje natywnie przez `eth0` `tc egress` `bpf_host`). Zewnętrzny ruch NodePort wchodzi w `eth0` XDP (`bpf_xdp` DSR/DNAT) lub `tc ingress` (`bpf_host`) przed wejściem do docelowego `lxcB` (`tc egress`).',
        'Interakcja z sidecar Service Mesh (`bpf.lbExternalClusterIP` / `socketLB.hostNamespaceOnly`): ponieważ `cgroup/connect4` tłumaczy ClusterIP na IP Poda w chwili `connect()`, sidecar Envoy/Istio w Podzie widzi IP docelowego Poda zamiast VIP `ClusterIP` — psując dopasowania HTTP `VirtualService` Istio, dopóki nie włączy się `socketLB.hostNamespaceOnly=true` (przenoszącego LB Podów z powrotem do punktów `tc`, by Envoy widział oryginalny ClusterIP!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: włączenie `loadBalancer.acceleration=native` (`bpf_xdp`) na nieobsługiwanych sterownikach NIC, agregacjach bond bez wsparcia XDP bond albo wielokolejkowych NIC z niedopasowaną liczbą pierścieni RX (`rx_channels` != CPU lub za małym headroomem) natychmiast psuje start `cilium-agent` lub po cichu gubi ramki przychodzące! Zawsze weryfikuj matrycę zgodności sterownika NIC i najpierw testuj `native` XDP na kanarkowej puli węzłów.',
        'Deterministyczny rollback: przechowuj pliki Helm values w GitOps. Jeśli włączenie `loadBalancer.acceleration=native` lub `bpf.hostLegacyRouting=false` zaburza stabilność NIC na puli węzłów, natychmiast wycofaj przez `helm upgrade cilium ... --set loadBalancer.acceleration=disabled --set bpf.hostLegacyRouting=true` i sprawdź, czy `cilium-dbg status` raportuje czyste podłączenie płaszczyzny danych bez strat pakietów.'
      ],
      cliTitles: [
        'Inspekcja żywych punktów zaczepienia Cilium eBPF (bpftool, tc clsact, XDP i mapy tail-call)',
        'Produkcyjne wartości Helm dla eBPF Host-Routing, Socket-LB i natywnej akceleracji XDP'
      ],
      expected: 'Simulated evidence (offline lab model): `bpftool net show` potwierdza obecność na `eth0` programów `xdp` (`cil_xdp_entry`, tryb `driver`) oraz filtrów `tc` `clsact` (`cil_from_netdev`, `cil_to_netdev`), podczas gdy interfejsy `lxc*` prezentują `cil_from_container`/`cil_to_container`. `cilium-dbg status` raportuje `Host Routing: BPF` oraz `KubeProxyReplacement: True` przy zerowych dopasowaniach `iptables` `KUBE-SERVICES`.',
      comparisonTable: {
        title: 'Warstwy punktów zaczepienia Cilium eBPF i ich role',
        headers: ['Warstwa punktu jądra', 'Moment wykonania', 'Główne zadania Cilium', 'Kluczowe zastrzeżenie operacyjne'],
        rows: [
          ['`cgroup` (`connect4`/`sendmsg4`)', 'Przy wywołaniu gniazda (przed pakietem)', 'Translacja LB Pod-do-ClusterIP (`O(1)`)', 'Ustaw `hostNamespaceOnly: true` przy sidecarach Istio'],
          ['`XDP` (`native` sterownika RX)', 'Pierścień NIC (przed `sk_buff`)', 'Szybki NodePort/DSR i wycinanie DDoS przed stosem', 'Wymaga wspieranego sterownika (`mlx5`, `ixgbe`, `ena`); tylko ingress'],
          ['`tc` `clsact` (`bpf_host` / `bpf_lxc`)', 'Ścieżka `sk_buff` ingress i egress', 'Polityka tożsamości, CT, SNAT, encap i `bpf_redirect_peer`', 'Omija `netfilter` przy BPF host-routing (`hostLegacyRouting: false`)'],
          ['`PROG_ARRAY` Tail Calls', 'Łańcuch wewnątrz `tc`/`XDP`', 'Dzieli etapy płaszczyzny danych pod limity weryfikatora BPF', 'Brak/uszkodzenie mapy `cilium_calls` zatrzymuje przekazywanie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Włączenie `loadBalancer.acceleration=native` wprowadza Pody DaemonSeta `cilium-agent` w `CrashLoopBackOff` na starszych VM chmurowych lub hostach z bondami z błędem `Failed to attach XDP program: Operation not supported`',
          causes: [
            'Sterownik fizycznej/wirtualnej karty NIC węzła (lub tryb Linux bonding bez wsparcia XDP bond w jądrze >= 5.15 albo brak wystarczającego headroomu deskryptorów RX) odrzuca natywne podpięcie XDP.'
          ],
          resolution: [
            'Wycofaj natychmiast (`--set loadBalancer.acceleration=disabled`), zbadaj możliwości sterownika przez `ethtool -i <nic>` i `bpftool net show` oraz potwierdź zgodność XDP na węźle kanarkowym przed ponownym włączeniem.'
          ]
        },
        {
          symptom: 'Po przejściu na Cilium `socketLB.enabled=true` routing L7 HTTP `VirtualService` sidecara Istio i podział kanarkowy przestają dopasowywać żądania do ClusterIP wewnątrz Podów',
          causes: [
            'Cilium `cgroup/connect4` przetłumaczył `ClusterIP` na surowy adres IP Poda backendowego zanim `iptables` TPROXY/REDIRECT sidecara Envoy przechwyciły pakiet, więc Envoy utracił oryginalny kontekst Service VIP.'
          ],
          resolution: [
            'Ustaw `socketLB.hostNamespaceOnly=true` w wartościach Helm Cilium i zrestartuj `cilium-agent`, aby przestrzenie nazw Podów kierowały ClusterIP do Envoy/tc przy zachowaniu akceleracji Socket-LB w przestrzeni hosta.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób gniazdowy load balancer Cilium `cgroup/connect4` całkowicie unika per-pakietowego NAT w ruchu Pod-do-ClusterIP?',
          a: 'Zamiast przechwytywać każdy pakiet w `iptables`/`tc`, `cgroup/connect4` wpina się w wywołanie systemowe `connect()` aplikacji w jądrze zanim powstanie jakikolwiek pakiet IP. Wyszukuje `ClusterIP` w `cilium_lb4_services_v2`, wybiera zdrowy Pod backendowy i bezpośrednio modyfikuje `user_ip4` oraz `user_port` w gnieździe — dzięki czemu każdy kolejny pakiet opuszcza Pod już zaadresowany na rzeczywiste IP Poda backendowego.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cilium może uruchamiać `bpf_xdp` w trybie `native` na `eth0` dla przyspieszenia NodePort/DSR, lecz NADAL musi używać `tc` (`cls_bpf`) dla polityk `bpf_lxc` Podów i wychodzącego NAT?',
          a: 'XDP działa wyłącznie na odbiorze RX (`ingress`) wewnątrz sterownika NIC przed utworzeniem `sk_buff` — nie posiada punktu wyjścia (`egress`), nie może podpiąć się sensownie do wyjścia kontenerowego `veth` z pełnym kontekstem gniazda/cgroup i nie widzi metadanych gniazd Linux ani `tc`. `tc` `clsact` obsługuje zarówno wejście, jak i wyjście na `eth0` oraz urządzeniach `lxc*` z pełnym kontekstem `sk_buff`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cilium dzieli przetwarzanie pakietów `bpf_lxc` przez skoki `bpf_tail_call()`, zamiast kompilować jedną wielką funkcję eBPF?',
          a: 'Weryfikator eBPF jądra Linux narzuca surowe limity na pojedynczy program (np. ramkę stosu `512 bajtów` oraz limity instrukcji/gałęzi zależne od jądra) i wymaga elastycznego włączania funkcji (NAT, DSR, IPsec, proxy L7). Wywołania ogonowe (tail calls) przez mapy skoków `PROG_ARRAY` pozwalają łączyć małe etapy (`CT -> Policy -> NAT/Redirect`) niemal zerowym kosztem bez przepełniania stosu BPF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: mapowanie punktów eBPF jądra na NIC hosta i veth Podów za pomocą bpftool oraz tc',
        objectives: [
          'Zaobserwować aktywne `cgroup/connect4`, `tc` `cls_bpf` (`bpf_host` / `bpf_lxc`) oraz mapy tail-call `PROG_ARRAY` na węźle Cilium.',
          'Prześledzić, jak `socketLB` przepisuje połączenia ClusterIP zanim `tcpdump` zarejestruje VIP na `eth0`.'
        ],
        steps: [
          'W jednorazowym klastrze kind/k3d z Cilium (`kubeProxyReplacement=true`) wykonaj `bpftool net show` i `tc filter show dev <lxc_if> ingress` w powłoce węzła.',
          'Uruchom `tcpdump -ni any host <ClusterIP>` na węźle, wykonując jednocześnie `curl http://<ClusterIP>` z Poda testowego — potwierdzając zero pakietów SYN do `<ClusterIP>` na `eth0`/`lxc*`, ponieważ `cgroup/connect4` już przetłumaczył gniazdo na `<PodIP>`!',
          'Sprawdź `cilium-dbg bpf lb list`, aby potwierdzić dokładne wpisy mapy ClusterIP-do-PodIP.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 19: cn-cilium-identities-vs-ip-firewalls
  // =========================================================================
  regTopic(
    'cn-cilium-identities-vs-ip-firewalls',
    {
      title: 'Кешування ідентичності безпеки CiliumIdentity проти традиційних IP-міжмережевих ACL',
      designBrief: 'Замініть мінливі O(N*M) IP-списки ACL і гонки повторного використання IP TOCTOU детермінованим кешем числових ідентичностей CiliumIdentity у картах eBPF ipcache/policy, контролюйте кардинальність міток і розрізняйте L3/L4 eBPF від L7-проксі Envoy.',
      overview: 'Традиційні брандмауери (`iptables`, Calico IP sets, периметрові NGFW) прив’язують правила безпеки до **IP-адрес**. У динамічному кластері Kubernetes, де Pod масштабуються з 5 до 500 реплік за хвилину й постійно перевикористовують IP, прив’язка до IP спричиняє лавиноподібну синхронізацію правил, затримку dynamic address groups на NGFW і небезпечні **витоки повторного використання IP (TOCTOU)**. Cilium розриває залежність від IP, видаючи кожній еквівалентній групі Pod числову **`CiliumIdentity`** на основі міток безпеки — перевіряючи політики в `O(1)` хеш-картах eBPF (`(src_identity, dst_port, proto)`) незалежно від масштабу кластера.',
      keyConcepts: [
        {
          term: 'Виділення числових `CiliumIdentity` та еквівалентність міток',
          detail: 'Pod з однаковими безпековими мітками (`k8s:io.kubernetes.pod.namespace=app-payments`, `k8s:app=checkout`, `k8s:tier=api`) ділять **ОДНУ `CiliumIdentity`** (`24-бітне` ціле число >= `256`, напр., `14820`) — навіть якщо 500 реплік розкидано по 100 вузлах! Додавання чи видалення 499 реплік додає **НУЛЬ правил політик** у ядрі; інкрементально оновлюється лише карта `ipcache` (`PodIP -> SecurityID`).'
        },
        {
          term: 'Вбудовані зарезервовані ідентичності (`1–7`) і пошук у картах `ipcache` / `lxc`',
          detail: 'Cilium резервує ID `1..255` для системних сутностей: `1` (`host`), `2` (`world` / зовнішній трафік поза кластером), `3` (`unmanaged`), `4` (`health`), `5` (`init` на старті до визначення ідентичності), `6` (`remote-node`) і `7` (`kube-apiserver`). У нативній маршрутизації або VXLAN (`24-бітний` Security ID вшивається прямо у заголовок VNI VXLAN!) вузол-отримувач перевіряє `(src_ID, dst_endpoint_policy_map)` безпосередньо в eBPF!'
        },
        {
          term: 'Усунення гонок застарілих IP (TOCTOU) та вибуху кількості правил',
          detail: 'В IP-екранах, якщо Pod `payment-gw` (`10.244.1.50`) завершується і `dev-test` одразу отримує `10.244.1.50` до синхронізації правил на всіх вузлах, `dev-test` на 1–5 секунд успадковує доступ до платіжної БД! У Cilium `ipcache` атомарно прив’язує `10.244.1.50` -> ID `dev-test` під час створення, поки старий `lxc`-ендпоїнт `payment-gw` демонтується — повністю виключаючи успадкування чужих прав.'
        },
        {
          term: 'Бомба кардинальності ідентичностей і фільтрація `labels`',
          detail: 'Якщо Pod містять унікальні по-Pod мітки (`pod-name=web-abc12`, `build-timestamp=1734400`), які не відфільтровано, Cilium карбує новий CRD `CiliumIdentity` для **кожного окремого Pod** — роздуваючи etcd і вибухово множачи записи карт політик! Завжди обмежуйте мітки Pod (або налаштовуйте виключення `--labels` / regex у Cilium), щоб ідентичності формували лише стабільні мітки сервісу/рівня/команди.'
        }
      ],
      architectureDetails: [
        'Примус L3/L4 eBPF проти перенаправлення до L7-проксі Envoy (`toFQDNs` і HTTP/gRPC): чисті L3/L4 правила `CiliumNetworkPolicy` виконуються на 100% у ядерному eBPF (`cilium_policy_<EP_ID>`) за наносекунди. Щойно політика додає L7-предикати (`rules.http`, `rules.kafka`, `rules.dns`), `bpf_lxc` перенаправляє відповідні потоки в локальний на вузлі **Cilium Envoy** через `TPROXY`/сокетне перехоплення — додаючи затримку розбору TLS/HTTP у user-space та вимагаючи точного `matchPattern` DNS (`toFQDNs`) поряд з інспекцією `toPorts: 53`.',
        'Міжвузлова передача ідентичності (вбудована у VXLAN/Geneve проти `ipcache` у нативному режимі): поверх VXLAN/Geneve Cilium вшиває `24-бітну` `CiliumIdentity` відправника прямо в заголовок інкапсуляції тунелю, тож вузол призначення знає точний `src_identity` ще до синхронізації свого `ipcache`! У нативній маршрутизації (`routingMode: native`) тунельного заголовка немає — тому вузол отримувача покладається суворо на `cilium_ipcache` (`src_IP -> src_identity`), синхронізований через CRD (`CiliumEndpoint`) або etcd KVStore.',
        'Передумови та попередження про операційний ризик: ніколи не додавайте висококардинальні унікальні мітки (`commit-sha`, `uuid`, `pod-ip`) у шаблони Pod без налаштування білого списку/виключень `labels` у Cilium — інакше 10 000 одноразових cronjob створять 10 000 осиротілих `CiliumIdentity` CRD в etcd `kube-apiserver`! Також пам’ятайте: правила `toFQDNs` вимагають наявності `rules.dns` у правилі egress UDP/TCP 53 тієї ж `CiliumNetworkPolicy`, інакше DNS-проксі Cilium не перехопить відповіді DNS для наповнення кешу FQDN-до-IP!',
        'Детермінований відкат: тримайте об’єкти `CiliumNetworkPolicy` у GitOps і моніторте стабільність кількості ідентичностей (`kubectl get ciliumidentities | wc -l`) перед викочуванням нових схем міток Pod. Щоб миттєво відкотити зламану політику ідентичності чи L7, виконайте `kubectl delete cnp <policy-name> -n <ns>` (або тимчасово увімкніть режим аудиту `cilium-dbg endpoint config <id> PolicyAuditMode=Enabled`), миттєво повернувши L3/L4-пересилання в ядрі.'
      ],
      cliTitles: [
        'Інспекція кешу CiliumIdentity, карт політик ендпоїнтів та виключення висококардинальних міток',
        'Zero-Trust CiliumNetworkPolicy на основі ідентичностей (L3/L4 + DNS-свідомий FQDN)'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get ciliumidentities` об’єднує 40 реплік `swift-worker` під єдиним числовим ID (напр., `21409`), `cilium-dbg bpf policy get <id>` виводить лаконічні записи `(identity=10412, dport=8443, ALLOW)` замість 400 IP-правил, а `toFQDNs` динамічно вивчає IP `api.partner-bank.example` виключно через DNS-проксі `rules.dns`.',
      comparisonTable: {
        title: 'IP-брандмауери проти моделі безпеки `CiliumIdentity` у Cilium',
        headers: ['Архітектурний вимір', 'Традиційний IP ACL / iptables / NGFW DAG', 'Cilium `CiliumIdentity` + карти eBPF'],
        rows: [
          ['Зростання правил при масштабуванні Pod', 'Лінійний оберт правил `O(Pods * Peers)`', '`O(1)` (`1` ідентичність на 500 однакових Pod)'],
          ['Гонка перевикористання IP (TOCTOU)', 'Ризик успадкування прав старого Pod новим', 'Атомарний `ipcache` + демонтаж ендпоїнта блокують витік'],
          ['Складність пошуку', 'Послідовні ланцюжки або перезбірка ipset', '`O(1)` хеш-карта eBPF `(src_ID, dst_port, proto)`'],
          ['Контроль L7 / FQDN', 'Зовнішній NGFW SNI/DNS', 'Вбудований DNS-проксі + локальний Envoy L7 TPROXY на вимогу']
        ]
      },
      troubleshooting: [
        {
          symptom: '`CiliumNetworkPolicy` із `toFQDNs: [{ matchName: "api.partner-bank.example" }]` блокує 100% HTTPS-запитів, навіть якщо `nslookup api.partner-bank.example` у Pod успішний',
          causes: [
            'Правило egress для `kube-dns` (або NodeLocal DNS) не містило `rules.dns` (`matchPattern`), тож Cilium не спрямував DNS-відповіді через свій DNS-проксі для прив’язки `api.partner-bank.example` -> IP у динамічному кеші `toFQDNs`!'
          ],
          resolution: [
            'Додайте `rules.dns: [{ matchPattern: "*" }]` (або вузькі шаблони доменів) у правило egress UDP/TCP 53 тієї ж `CiliumNetworkPolicy` і перевірте наповнення адрес через `cilium-dbg fqdn cache list`.'
          ]
        },
        {
          symptom: 'Використання etcd у `kube-apiserver` різко зростає, а перерахунок політик `cilium-agent` гальмує під час деплоїв CI/CD (`kubectl get ciliumidentities | wc -l` наближається до кількості Pod)',
          causes: [
            'Конвеєри CI додавали унікальні для кожного Pod/деплою мітки (`release-timestamp`, `git-sha`, `pod-uid`) прямо в `Pod` labels, руйнуючи еквівалентність ідентичностей і змушуючи Cilium створювати окремий `CiliumIdentity` на кожен Pod!'
          ],
          resolution: [
            'Перенесіть унікальні метадані білду з `Pod.metadata.labels` у `annotations` або налаштуйте виключення `extraConfig.labels` у Cilium (`!k8s:git-sha`), дозволивши `cilium-operator` очистити зайві ідентичності.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Cilium запобігає витокам Time-of-Check to Time-of-Use (TOCTOU) при повторному використанні IP, коли Pod A завершується і Pod B миттєво отримує його перероблену IP-адресу?',
          a: 'У класичних IP-екранах, якщо Pod B отримує `10.244.2.15` раніше, ніж усі вузли очистять IP Pod A із правил, Pod B тимчасово отримує доступи Pod A. Cilium прив’язує політики виключно до числових ключів `CiliumIdentity`: `veth` Pod B стартує із власною `CiliumIdentity` (або `5: init` до визначення), `ipcache` оновлює `10.244.2.15 -> ID Pod B`, а кожен вузол звіряє `(src_ID, dst_port)` — унеможливлюючи успадкування старих IP-привілеїв.',
          difficulty: 'Principal'
        },
        {
          q: 'При роботі в режимі `routingMode: native` замість інкапсуляції VXLAN/Geneve звідки вузол Cilium, що приймає вхідний пакет Pod, дізнається числову `CiliumIdentity` відправника?',
          a: 'У режимі VXLAN/Geneve Cilium кодує `24-бітний` `CiliumIdentity` джерела прямо у зовнішньому заголовку VNI тунелю, тож отримувач знає його миттєво з дроту. У нативній маршрутизації (неінкапсульовані IP-пакети) тунельного заголовка немає — тому вузол призначення визначає `src_ID` із `src_IP` через локальну синхронізовану BPF-карту `cilium_ipcache`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому додавання унікальної мітки з таймстемпом або хешем збірки в шаблони Pod може непомітно вдарити по масштабованості кластера Cilium?',
          a: 'Cilium обчислює кожну `CiliumIdentity` із відсортованого набору безпекових міток Pod. Унікальні мітки на кожен Pod ламають спільне використання ідентичності між репліками, породжуючи по `1` CRD `CiliumIdentity` на кожен Pod в etcd і помножуючи синхронізацію карт `ipcache`/`policy` на кожному вузлі замість однієї ідентичності на сотні реплік.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: доведення спільного використання числових ідентичностей і прив’язки DNS-проксі FQDN у Cilium',
        objectives: [
          'Переконатися, що 3 репліки ділять 1 `CiliumIdentity`, а унікальна мітка розщеплює їх на другу ідентичність.',
          'Порівняти наповнення `cilium-dbg fqdn cache list` із `rules.dns` та без нього.'
        ],
        steps: [
          'Розгорніть 3 репліки `app: worker` і виконайте `kubectl get ciliumidentities`, щоб підтвердити один спільний числовий ID для всіх трьох (`cilium-dbg endpoint list`).',
          'Застосуйте `payments-zero-trust-identity` із `rules.dns` на порту 53 та без нього, перевіривши поведінку `cilium-dbg fqdn cache list` і `curl`.',
          'Видаліть тестовий Deployment та `CiliumNetworkPolicy`.'
        ]
      }
    },
    {
      title: 'Buforowanie tożsamości bezpieczeństwa CiliumIdentity vs tradycyjne listy ACL oparte na IP',
      designBrief: 'Zastąp dynamicznie rotujące listy IP ACL O(N*M) oraz wyścigi ponownego użycia IP TOCTOU deterministycznym buforowaniem numerycznych tożsamości CiliumIdentity w mapach eBPF ipcache/policy, kontroluj kardynalność etykiet i odróżniaj egzekwowanie L3/L4 eBPF od proxy L7 Envoy.',
      overview: 'Tradycyjne zapory (`iptables`, zestawy IP Calico, brzegowe NGFW) wiążą reguły bezpieczeństwa z **adresami IP**. W dynamicznym klastrze Kubernetes, gdzie Pody skalują się z 5 do 500 replik w minutę i nieustannie wymieniają IP, reguły IP wymuszają masową synchronizację tablic, opóźnienia dynamicznych grup adresowych na NGFW i groźne **wycieki ponownego użycia IP (TOCTOU)**. Cilium odcina politykę od adresów IP, przypisując każdej równoważnej grupie Podów numeryczne **`CiliumIdentity`** wyliczone z etykiet bezpieczeństwa — oceniając polityki w czasie `O(1)` w mapach haszujących eBPF (`(src_identity, dst_port, proto)`) niezależnie od skali klastra.',
      keyConcepts: [
        {
          term: 'Przydział numerycznych `CiliumIdentity` i równoważność etykiet',
          detail: 'Pody o identycznym zestawie etykiet bezpieczeństwa (`k8s:io.kubernetes.pod.namespace=app-payments`, `k8s:app=checkout`, `k8s:tier=api`) współdzielą **JEDNĄ `CiliumIdentity`** (`24-bitową` liczbę >= `256`, np. `14820`) — nawet jeśli 500 replik działa na 100 węzłach! Dodanie lub usunięcie 499 replik tworzy **ZERO nowych reguł polityki** w jądrze; przyrostowo aktualizuje się wyłącznie mapa `ipcache` (`PodIP -> SecurityID`).'
        },
        {
          term: 'Wbudowane zastrzeżone tożsamości (`1–7`) oraz wyszukiwanie `ipcache` / `lxc`',
          detail: 'Cilium rezerwuje identyfikatory `1..255` dla podmiotów systemowych: `1` (`host`), `2` (`world` / ruch zewnętrzny poza klastrem), `3` (`unmanaged`), `4` (`health`), `5` (`init` przy starcie przed ustaleniem tożsamości), `6` (`remote-node`) oraz `7` (`kube-apiserver`). W routingu natywnym lub VXLAN (`24-bitowe` Security ID zaszyte wprost w nagłówku VNI VXLAN!) węzeł odbiorczy weryfikuje `(src_ID, dst_endpoint_policy_map)` bezpośrednio w eBPF!'
        },
        {
          term: 'Eliminacja wyścigów nieaktualnych IP (TOCTOU) i eksplozji reguł',
          detail: 'W zaporach IP, gdy Pod `payment-gw` (`10.244.1.50`) kończy pracę, a `dev-test` natychmiast przejmuje `10.244.1.50` przed synchronizacją zapory na wszystkich węzłach, `dev-test` dziedziczy dostęp do bazy płatności na 1–5 sekund! W Cilium `ipcache` atomowo przypisuje `10.244.1.50` -> ID `dev-test` przy utworzeniu, podczas gdy stary endpoint `lxc` Poda `payment-gw` jest demontowany — całkowicie blokując dziedziczenie uprawnień po starym IP.'
        },
        {
          term: 'Pułapka eksplozji kardynalności tożsamości i wykluczanie `labels`',
          detail: 'Jeśli Pody mają unikalne etykiety per Pod (`pod-name=web-abc12` lub `build-timestamp=1734400`), których nie odfiltrowano, Cilium tworzy osobny obiekt CRD `CiliumIdentity` dla **każdego pojedynczego Poda** — puchnąc etcd i mnożąc wpisy map polityk! Zawsze ograniczaj etykiety Podów (lub ustaw wykluczenia `--labels` / regex w Cilium), aby tożsamości wywodziły się tylko ze stabilnych etykiet usługi/warstwy/zespołu.'
        }
      ],
      architectureDetails: [
        'Egzekwowanie L3/L4 eBPF vs przekierowanie do proxy L7 Envoy (`toFQDNs` i HTTP/gRPC): czyste reguły L3/L4 `CiliumNetworkPolicy` działają w 100% w jądrze eBPF (`cilium_policy_<EP_ID>`) w nanosekundach. Gdy tylko polityka dodaje predykaty L7 (`rules.http`, `rules.kafka`, `rules.dns`), `bpf_lxc` kieruje dopasowane przepływy do lokalnego na węźle **Cilium Envoy** przez `TPROXY`/przechwytywanie gniazda — dokładając opóźnienie parsowania TLS/HTTP w przestrzeni użytkownika i wymagając ścisłych wzorców `matchPattern` DNS (`toFQDNs`) wraz z inspekcją `toPorts: 53`.',
        'Przenoszenie tożsamości między węzłami (wbudowane w VXLAN/Geneve vs `ipcache` w routingu natywnym): przez VXLAN/Geneve Cilium wpisuje `24-bitowe` źródłowe `CiliumIdentity` bezpośrednio w nagłówek tunelu, więc odbiorca zna dokładne `src_identity` jeszcze przed synchronizacją swojego `ipcache`! W trybie natywnym (`routingMode: native`) brak dodatkowego nagłówka — węzeł odbiorczy sprawdza więc `src_IP` w zsynchronizowanej mapie BPF `cilium_ipcache` (`src_IP -> src_identity`) zasilanej z CRD (`CiliumEndpoint`) lub etcd KVStore.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie dokładaj unikalnych etykiet o wysokiej kardynalności (`commit-sha`, `uuid`, `pod-ip`) do szablonów Podów bez skonfigurowania białej listy/wykluczeń `labels` w Cilium — inaczej 10 000 efemerycznych cronjobów zasypie etcd `kube-apiserver` tysiącami osieroconych CRD `CiliumIdentity`! Pamiętaj także, że reguły `toFQDNs` wymagają obecności `rules.dns` w regule egress UDP/TCP 53 tej samej `CiliumNetworkPolicy`, inaczej proxy DNS Cilium nie przechwyci odpowiedzi DNS do zapełnienia bufora FQDN-do-IP!',
        'Deterministyczny rollback: przechowuj obiekty `CiliumNetworkPolicy` w GitOps i monitoruj stabilność liczby tożsamości (`kubectl get ciliumidentities | wc -l`) przed wdrożeniem nowych schematów etykiet Podów. Aby błyskawicznie wycofać wadliwą politykę tożsamości lub L7, wykonaj `kubectl delete cnp <policy-name> -n <ns>` (albo przejdź chwilowo w tryb audytu `cilium-dbg endpoint config <id> PolicyAuditMode=Enabled`), natychmiast przywracając przekazywanie L3/L4 w jądrze.'
      ],
      cliTitles: [
        'Inspekcja bufora CiliumIdentity, map polityk endpointów i wykluczanie etykiet wysokiej kardynalności',
        'Zero-Trust CiliumNetworkPolicy oparta na tożsamościach (L3/L4 + DNS-świadome FQDN)'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get ciliumidentities` przypisuje 40 replik `swift-worker` do pojedynczego numerycznego ID (np. `21409`), `cilium-dbg bpf policy get <id>` wypisuje zwięzłe wpisy `(identity=10412, dport=8443, ALLOW)` zamiast 400 reguł IP, a `toFQDNs` dynamicznie uczy się IP `api.partner-bank.example` wyłącznie poprzez proxy DNS `rules.dns`.',
      comparisonTable: {
        title: 'Zapory oparte na IP vs model bezpieczeństwa `CiliumIdentity` w Cilium',
        headers: ['Wymiar architektoniczny', 'Tradycyjny IP ACL / iptables / NGFW DAG', 'Cilium `CiliumIdentity` + mapy eBPF'],
        rows: [
          ['Przyrost reguł przy skalowaniu Podów', 'Liniowa rotacja reguł `O(Pods * Peers)`', '`O(1)` (`1` tożsamość dzielona przez 500 identycznych Podów)'],
          ['Wyścig recyklingu IP (TOCTOU)', 'Ryzyko przejęcia uprawnień starego Poda przez nowy', 'Atomowy `ipcache` + demontaż endpointu blokują dziedziczenie'],
          ['Złożoność wyszukiwania', 'Sekwencyjne reguły lub przebudowy ipset', 'Mapa haszująca eBPF `O(1)` `(src_ID, dst_port, proto)`'],
          ['Egzekwowanie L7 / FQDN', 'Zewnętrzna inspekcja NGFW SNI/DNS', 'Wbudowane proxy DNS + lokalny na węźle Envoy L7 TPROXY na żądanie']
        ]
      },
      troubleshooting: [
        {
          symptom: '`CiliumNetworkPolicy` z `toFQDNs: [{ matchName: "api.partner-bank.example" }]` blokuje 100% żądań HTTPS, mimo że `nslookup api.partner-bank.example` wewnątrz Poda działa',
          causes: [
            'Reguła egress dla `kube-dns` (lub NodeLocal DNS) pominęła `rules.dns` (`matchPattern`), przez co Cilium nie przekierował odpowiedzi DNS przez swoje proxy DNS, aby powiązać `api.partner-bank.example` -> IP w dynamicznym buforze `toFQDNs`!'
          ],
          resolution: [
            'Dodaj `rules.dns: [{ matchPattern: "*" }]` (lub precyzyjne wzorce domen) w regule egress UDP/TCP 53 tej samej `CiliumNetworkPolicy` i zweryfikuj zapełnienie przez `cilium-dbg fqdn cache list`.'
          ]
        },
        {
          symptom: 'Zużycie etcd w `kube-apiserver` skacze, a przeliczanie polityk `cilium-agent` zwalnia podczas wdrożeń CI/CD (`kubectl get ciliumidentities | wc -l` zbliża się do liczby Podów)',
          causes: [
            'Potoki CI wpisywały unikalne etykiety per Pod/wdrożenie (`release-timestamp`, `git-sha`, `pod-uid`) wprost do etykiet `Pod`, rozbijając równoważność tożsamości i zmuszając Cilium do tworzenia osobnego `CiliumIdentity` na każdy Pod!'
          ],
          resolution: [
            'Przenieś unikalne metadane budowania z `Pod.metadata.labels` do `annotations` albo ustaw wykluczenia `extraConfig.labels` w Cilium (`!k8s:git-sha`), pozwalając `cilium-operator` wyczyścić nieużywane tożsamości.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Cilium zapobiega wyciekom Time-of-Check to Time-of-Use (TOCTOU) przy recyklingu adresów IP, gdy Pod A kończy pracę, a Pod B natychmiast dostaje jego odzyskane IP?',
          a: 'W tradycyjnych zaporach IP, jeśli Pod B dostanie `10.244.2.15` zanim wszystkie węzły usuną IP Poda A z reguł zapory, Pod B przejściowo zyskuje uprawnienia Poda A. Cilium wiąże polityki wyłącznie z numerycznymi kluczami `CiliumIdentity`: `veth` Poda B startuje z własną `CiliumIdentity` (lub `5: init` do momentu rozwiązania), `ipcache` aktualizuje `10.244.2.15 -> ID Poda B`, a każdy węzeł sprawdza `(src_ID, dst_port)` — całkowicie uniemożliwiając przejęcie starych uprawnień IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy działa `routingMode: native` zamiast enkapsulacji VXLAN/Geneve, skąd odbierający węzeł Cilium zna numeryczną `CiliumIdentity` przychodzącego pakietu Poda?',
          a: 'W trybie VXLAN/Geneve Cilium koduje `24-bitową` źródłową `CiliumIdentity` bezpośrednio w nagłówku tunelu, więc odbiorca zna ją natychmiast z kabla. W trybie `native` (nieenkapsulowane pakiety IP) nie ma dodatkowego nagłówka — węzeł docelowy ustala więc `src_ID` na podstawie `src_IP` ze swojej zsynchronizowanej mapy BPF `cilium_ipcache`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dodanie unikalnego znacznika czasu lub hasha kompilacji jako etykiety w szablonach Podów po cichu degraduje skalowalność klastra Cilium?',
          a: 'Cilium wyznacza każdą `CiliumIdentity` z posortowanego zestawu etykiet bezpieczeństwa Poda. Unikalne etykiety per Pod uniemożliwiają współdzielenie tożsamości między replikami, tworząc po `1` CRD `CiliumIdentity` na każdy Pod w etcd i mnożąc rotację map `ipcache`/`policy` na wszystkich węzłach zamiast jednej tożsamości dla setek replik.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: potwierdzenie współdzielenia numerycznych tożsamości i wiązania proxy DNS FQDN w Cilium',
        objectives: [
          'Zweryfikować, że 3 repliki dzielą 1 `CiliumIdentity`, natomiast unikalna etykieta rozbija je na drugą tożsamość.',
          'Zestawić wypełnianie `cilium-dbg fqdn cache list` z `rules.dns` i bez niego.'
        ],
        steps: [
          'Wdróż 3 repliki `app: worker` i uruchom `kubectl get ciliumidentities`, potwierdzając jedno wspólne numeryczne ID (`cilium-dbg endpoint list`).',
          'Zastosuj `payments-zero-trust-identity` z `rules.dns` na porcie 53 i bez niego, sprawdzając `cilium-dbg fqdn cache list` oraz wynik `curl`.',
          'Posprzątaj testowy Deployment i `CiliumNetworkPolicy`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 20: cn-cilium-hubble-flow-drop-tshoot
  // =========================================================================
  regTopic(
    'cn-cilium-hubble-flow-drop-tshoot',
    {
      title: 'Архітектура Hubble, hubble observe --verdict DROPPED, видимість L7/DNS і декодування cilium monitor',
      designBrief: 'Діагностуйте тихі скидання eBPF у кластерах Kubernetes за допомогою кільцевих буферів Hubble, hubble-relay, hubble observe --verdict DROPPED, конвеєрів видимості DNS/HTTP L7 та сирого декодування причин відкидання у cilium-dbg monitor --type drop.',
      overview: 'Коли площина даних eBPF (`bpf_lxc`, `bpf_host`, `bpf_xdp`) відкидає пакет, звичайний Linux `tcpdump` або `iptables -j LOG` часто не бачать причини — або через відкидання у `tc`/`XDP` до сокета, або через відмову `NetworkPolicy` у непрозорій BPF-карті! **Hubble** перетворює ядерні perf/ring-буфери eBPF Cilium на структуровану телеметрію потоків із прив’язкою до ідентичностей по всьому кластеру (`hubble-relay`), показуючи точні імена Pod, `CiliumIdentity`, вердикти `DROPPED`, DNS `NXDOMAIN`/тайм-аути й HTTP-статуси Envoy L7 (`hubble observe`) — із резервом `cilium-dbg monitor` на рівні вузла.',
      keyConcepts: [
        {
          term: 'Архітектура Hubble (`eBPF Ring Buffer -> cilium-agent -> hubble-relay -> CLI/UI`)',
          detail: 'На кожному вузлі хуки Cilium eBPF пишуть бінарні події з нульовим копіюванням (`TRACE`, `DROP`, `POLICY_VERDICT`, `DEBUG`) у ядерний **кільцевий буфер** (`cilium_events`). Вбудований у `cilium-agent` сервер Hubble збагачує події метаданими Kubernetes Pod/Service/Identity (тримаючи у буфері пам’яті типово `4096` подій), а **`hubble-relay`** агрегує gRPC-потоки з УСІХ вузлів кластера для єдиних запитів `hubble observe`.'
        },
        {
          term: '`hubble observe --verdict DROPPED` і декодування причин скидання',
          detail: '`hubble observe --verdict DROPPED` миттєво фільтрує відкинуті пакети по всіх namespace, виводячи точні мітки джерела/призначення, порти, `DROP_REASON` (`Policy denied`, `Unsupported L3 protocol`, `CT: Map insertion failed`, `FIB lookup failed`, `No tunnel endpoint`, `Invalid source MAC`) та напрямок хука (`to-endpoint`, `from-overlay`, `to-stack`).'
        },
        {
          term: 'Видимість DNS і L7 HTTP/gRPC (`CiliumNetworkPolicy` / анотації видимості)',
          detail: 'Із коробки Hubble бачить лише L3/L4-потоки (`SYN`, `ACK`, `DROPPED`). Для інспекції DNS-імен/кодів (`--protocol dns`) чи методів/шляхів/затримок HTTP (`--protocol http`) трафік мусить пройти крізь Envoy/DNS-проксі Cilium — увімкнений або через L7 `CiliumNetworkPolicy` (`rules.dns` / `rules.http`), АБО через неблокуючі **анотації видимості Pod** (`policy.cilium.io/proxy-visibility: "<Egress/53/UDP/DNS>"`) без правил заборони!'
        },
        {
          term: 'Локальний `cilium-dbg monitor`, коли `hubble-relay` не працює',
          detail: 'Під час збоїв control plane або гальмування API, коли `hubble-relay` відстає, підключіться прямо до `cilium-agent` на вузлі й запустіть `cilium-dbg monitor --type drop` або `--related-to <EP_ID>`. Він зчитує сирий кільцевий буфер `cilium_events` безпосередньо на вузлі — також підтримуючи `--type l7` і режим `PolicyAuditMode` (вердикт `AUDIT` фіксує, що *було б* заблоковано, без реального скидання!).'
        }
      ],
      architectureDetails: [
        'Розшифровка критичних кодів відкидання `cilium monitor` / Hubble: `Policy denied` = перевірте `CiliumNetworkPolicy` / K8s `NetworkPolicy` + `cilium-dbg policy trace`; `CT: Map insertion failed` / `CT: No entries` = переповнено таблицю `cilium_ct4_global` (збільште `bpf.ctTcpMax`!); `FIB lookup failed` / `No mapping for NAT masq` = відсутній маршрут ядра (`ip route get`) або зламаний BGP/Node-IP; `Stale or unroutable IP` / `Invalid source IP` = провалено перевірку антиспуфінгу (`host-routing` / розбіжність IP Pod); `No tunnel endpoint` = відсутній запис VTEP `CiliumNode` при старті VXLAN.',
        'Розмір кільцевого буфера Hubble і витрати CPU: буфер пам’яті Hubble (`hubble.eventBufferCapacity: 4096` типово) перезаписує старі події за лічені секунди на завантажених 25G вузлах! Піднімайте `eventBufferCapacity` (`65536`) або збирайте агреговані **метрики Hubble Prometheus** (`hubble.metrics.enabled: dns,drop,tcp,flow,httpV2`) у VictoriaMetrics/Prometheus для історичного розбору — НІКОЛИ не вмикайте глобальну L7 HTTP `proxy-visibility` на чутливих до затримки високонавантажених Pod без попереднього розрахунку запасу CPU/RAM для Envoy!',
        'Передумови та попередження про операційний ризик: додавання анотацій `policy.cilium.io/proxy-visibility` на запущений Deployment викликає **перестворення Pod** і спрямовує трафік Pod крізь локальний user-space проксі **Cilium Envoy** — додаючи ~0.3–1 мс затримки й ламаючи mTLS або бінарні протоколи при помилковому застосуванні до не-HTTP портів TCP! Так само не тримайте `cilium-dbg monitor --type trace` (детальний перехоплювач кожного пакета) постійно на продакшені через ризик втрати подій (`Lost events`) та сплесків CPU.',
        'Детермінований відкат: видаліть тимчасові анотації видимості Pod (`kubectl annotate pod/deploy ... policy.cilium.io/proxy-visibility-`) або відкотіть L7-правила `CiliumClusterwideNetworkPolicy`, щоб миттєво повернути прямий ядерний шлях eBPF без проксі Envoy; вимкніть тимчасовий `PolicyAuditMode` через `cilium-dbg endpoint config <id> PolicyAuditMode=Disabled` одразу після тріажу.'
      ],
      cliTitles: [
        'Кластерні команди Hubble для тріажу скидань, DNS і L7 HTTP/gRPC',
        'Локальне декодування скидань cilium-dbg monitor на вузлі та офлайн-симуляція policy trace'
      ],
      expected: 'Simulated evidence (offline lab model): `hubble observe --verdict DROPPED` виводить `app-payments/swift-worker:48122 -> app-db/pg-primary:5432 Policy denied DROPPED (Egress)`, вказуючи точну відсутню політику за 3 секунди; `cilium-dbg policy trace` друкує `Final verdict: DENIED` із UID блокуючої політики, а `hubble observe --protocol dns` логує `NXDOMAIN` і RTT запиту.',
      comparisonTable: {
        title: 'Коди відкидання Hubble / `cilium-dbg` і швидке виправлення',
        headers: ['Причина відкидання Hubble / Monitor', 'Етап ядра / eBPF', 'Першопричина', 'Швидке рішення'],
        rows: [
          ['`Policy denied`', 'Карта політик `bpf_lxc`', 'Бракує правила дозволу в `NetworkPolicy`/`CNP`', 'Перевірити `cilium-dbg policy trace`; додати правило селектора'],
          ['`CT: Map insertion failed`', 'eBPF-карта conntrack', 'Таблиця `cilium_ct4_global` заповнена (`bpf.ctTcpMax`)', 'Підняти `bpf.ctTcpMax`/`ctAnyMax`; перевірити витік з’єднань'],
          ['`FIB lookup failed`', 'Форвардинг `bpf_host` / `bpf_lxc`', 'Відсутній ядерний маршрут або хибний шлюз `PodCIDR`', 'Перевірити `ip route get <dst>` і BGP/маршрути вузла'],
          ['`No tunnel endpoint`', 'Пошук encap `bpf_host`', 'Відсутній віддалений VTEP `CiliumNode` у карті тунелю', 'Перевірити синхронізацію API `cilium-agent` і `cilium_tunnel_map`'],
          ['`Invalid source IP`', 'Антиспуфінг `bpf_lxc`', 'Підмінений src IP від Pod або збій DSR/hairpin', 'Звірити IP `CiliumEndpoint` із `eth0` Pod']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виконання `hubble observe --protocol http` або `--protocol dns` повертає нуль подій, хоча Pod активно обмінюються HTTPS/HTTP та DNS-трафіком',
          causes: [
            'Hubble за замовчуванням бачить у eBPF лише L3/L4-заголовки пакетів; розбір L7 HTTP/DNS потребує перенаправлення трафіку крізь DNS/Envoy-проксі Cilium через L7 `CiliumNetworkPolicy` або анотацію `policy.cilium.io/proxy-visibility`.'
          ],
          resolution: [
            'Додайте точкову L7 `CiliumNetworkPolicy` (`rules.dns` / `rules.http`) або поставте анотацію `policy.cilium.io/proxy-visibility: "<Egress/53/UDP/DNS>"` на некритичні Pod (або ввімкніть метрики DNS/L7 Hubble там, де дозволяє затримка).'
          ]
        },
        {
          symptom: '`hubble observe` показує спорадичні пакети `DROPPED` із причиною `CT: Map insertion failed` під час пікового навантаження, хоча всі `NetworkPolicy` дозволяють порти',
          causes: [
            'Таблиця відстеження з’єднань eBPF у Cilium (`cilium_ct4_global`, типово ~524k записів) переповнилася через швидку ротацію з’єднань або незакриті потоки, не даючи новим TCP/UDP створювати CT-записи.'
          ],
          resolution: [
            'Перевірте `cilium-dbg bpf ct list global | wc -l` та `cilium-dbg metrics list | grep ct_`; підніміть `bpf.ctTcpMax` / `bpf.ctAnyMax` (або `bpf.ctGlobalMaxEntries`) у Helm values Cilium та зменште тайм-аути простою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `hubble observe --protocol http` видає порожній результат на свіжому кластері Cilium, навіть коли `hubble.enabled=true` і Pod роблять HTTP-запити?',
          a: 'На стандартному швидкому шляху Cilium eBPF пакети лишаються суворо в ядерних хуках `tc` (лише `L3/L4`) — Cilium принципово не парсить HTTP-користь у eBPF задля швидкодії та лімітів верифікатора. Видимість L7 HTTP або DNS у Hubble з’являється лише тоді, коли пакети скеровано в локальний Envoy/DNS-проксі Cilium через L7 `CiliumNetworkPolicy` (`rules.http`/`rules.dns`) або анотацію Pod `policy.cilium.io/proxy-visibility`.',
          difficulty: 'Principal'
        },
        {
          q: 'Під час аварії, коли `hubble-relay` або `kube-apiserver` гальмують чи недоступні, як усе одно побачити реальні скидання політик eBPF на ураженому воркерному вузлі?',
          a: 'Зайдіть безпосередньо в Pod `cilium-agent` потрібного вузла (`kubectl -n kube-system exec ds/cilium` або через `crictl` на хості) і запустіть `cilium-dbg monitor --type drop` (опціонально з `--related-to <endpoint_id>`). Оскільки `cilium-dbg monitor` читає локальний ядерний кільцевий буфер `cilium_events` напряму, він цілковито минає `hubble-relay` і Kubernetes API.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому операційна перевага Cilium `PolicyAuditMode` перед негайним видаленням `CiliumNetworkPolicy` або додаванням сліпих дозволів `0.0.0.0/0` під час траблшутингу?',
          a: 'Увімкнення `PolicyAuditMode=Enabled` на ендпоїнті (або через `annotations: policy.cilium.io/audit-mode: "true"`) змушує eBPF логувати те, що *мало б* бути заблокованим, із вердиктом `AUDIT` у Hubble (`hubble observe --verdict AUDIT`), тимчасово пропускаючи пакети — дозволяючи за один прохід зібрати всі відсутні залежності без ризику неконтрольованого відкриття або каскадних відмов.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перехоплення вердиктів DROPPED у Hubble і декодування через cilium-dbg policy trace',
        objectives: [
          'Відрізнити скидання `Policy denied` у `hubble observe` від проблем маршрутизації/зв’язності.',
          'Перевірити сухі вердикти `cilium-dbg policy trace` перед зміною політик.'
        ],
        steps: [
          'У кластері kind із Cilium і ввімкненим Hubble CLI розгорніть Pod `client` та `server` і застосуйте `CiliumNetworkPolicy`, що дозволяє лише порт `80` (без `8080`).',
          'Виконайте `curl http://server:8080` із `client` під запущеним `hubble observe --pod default/client --verdict DROPPED`, щоб зафіксувати `Policy denied`.',
          'Запустіть `cilium-dbg policy trace` для `dport 8080/TCP`, переконайтеся у `DENIED`, додайте `8080` у політику та підтвердьте вердикт `FORWARDED`.'
        ]
      }
    },
    {
      title: 'Architektura Hubble, hubble observe --verdict DROPPED, widoczność L7/DNS i dekodowanie cilium monitor',
      designBrief: 'Diagnozuj ciche odrzucenia eBPF w klastrach Kubernetes za pomocą buforów pierścieniowych Hubble, hubble-relay, hubble observe --verdict DROPPED, potoków widoczności DNS/HTTP L7 oraz surowego dekodowania powodów odrzuceń w cilium-dbg monitor --type drop.',
      overview: 'Gdy płaszczyzna danych eBPF (`bpf_lxc`, `bpf_host`, `bpf_xdp`) porzuca pakiet, zwykły Linux `tcpdump` lub `iptables -j LOG` często nie widzi przyczyny — albo przez odrzucenie w `tc`/`XDP` przed dostarczeniem do gniazda, albo przez odmowę `NetworkPolicy` w nieprzejrzystej mapie BPF! **Hubble** zamienia jądrowe bufory perf/ring eBPF Cilium w ustrukturyzowaną, wzbogaconą o tożsamości telemetrię przepływów w całym klastrze (`hubble-relay`), ujawniając nazwy Podów, `CiliumIdentity`, werdykty `DROPPED`, błędy DNS `NXDOMAIN`/timeouty oraz statusy HTTP Envoy L7 (`hubble observe`) — wspieraną przez `cilium-dbg monitor` na poziomie węzła.',
      keyConcepts: [
        {
          term: 'Architektura Hubble (`eBPF Ring Buffer -> cilium-agent -> hubble-relay -> CLI/UI`)',
          detail: 'Na każdym węźle punkty zaczepienia Cilium eBPF zapisują zdarzenia binarne zero-copy (`TRACE`, `DROP`, `POLICY_VERDICT`, `DEBUG`) do jądrowego **bufora pierścieniowego** (`cilium_events`). Wbudowany w `cilium-agent` serwer Hubble wzbogaca zdarzenia o metadane Kubernetes Pod/Service/Identity (w buforze pamięci RAM o pojemności domyślnie `4096` zdarzeń), a **`hubble-relay`** agreguje strumienie gRPC ze WSZYSTKICH węzłów klastra dla spójnych zapytań `hubble observe`.'
        },
        {
          term: '`hubble observe --verdict DROPPED` i dekodowanie przyczyn odrzucenia',
          detail: '`hubble observe --verdict DROPPED` błyskawicznie filtruje odrzucone pakiety ponad przestrzeniami nazw, drukując etykiety źródła/celu, porty, `DROP_REASON` (`Policy denied`, `Unsupported L3 protocol`, `CT: Map insertion failed`, `FIB lookup failed`, `No tunnel endpoint`, `Invalid source MAC`) oraz kierunek punktu (`to-endpoint`, `from-overlay`, `to-stack`).'
        },
        {
          term: 'Widoczność DNS i L7 HTTP/gRPC (`CiliumNetworkPolicy` / adnotacje widoczności)',
          detail: 'Domyślnie Hubble przechwytuje wyłącznie przepływy L3/L4 (`SYN`, `ACK`, `DROPPED`). Aby badać nazwy/kody DNS (`--protocol dns`) lub metody/ścieżki/opóźnienia HTTP (`--protocol http`), ruch musi przejść przez proxy Envoy/DNS Cilium — włączone albo przez politykę L7 `CiliumNetworkPolicy` (`rules.dns` / `rules.http`), ALBO nieblokujące **adnotacje widoczności Poda** (`policy.cilium.io/proxy-visibility: "<Egress/53/UDP/DNS>"`) bez reguł blokujących!'
        },
        {
          term: 'Lokalny `cilium-dbg monitor`, gdy `hubble-relay` nie działa',
          detail: 'Podczas awarii płaszczyzny sterowania lub spowolnień API, gdy `hubble-relay` nie nadąża, wejdź bezpośrednio do `cilium-agent` na węźle i uruchom `cilium-dbg monitor --type drop` albo `--related-to <EP_ID>`. Czyta on surowy bufor pierścieniowy `cilium_events` wprost na węźle — obsługując także `--type l7` oraz tryb `PolicyAuditMode` (werdykt `AUDIT` zapisuje to, co *zostałoby* zablokowane, bez zrywania ruchu!).'
        }
      ],
      architectureDetails: [
        'Dekodowanie krytycznych kodów odrzucenia `cilium monitor` / Hubble: `Policy denied` = sprawdź `CiliumNetworkPolicy` / K8s `NetworkPolicy` + `cilium-dbg policy trace`; `CT: Map insertion failed` / `CT: No entries` = przepełnienie mapy `cilium_ct4_global` (zwiększ `bpf.ctTcpMax`!); `FIB lookup failed` / `No mapping for NAT masq` = brakująca trasa jądra (`ip route get`) lub błąd BGP/Node-IP; `Stale or unroutable IP` / `Invalid source IP` = odrzucenie antyspoofingowe (`host-routing` / niezgodność IP Poda); `No tunnel endpoint` = brakujący wpis VTEP `CiliumNode` przy starcie VXLAN.',
        'Wymiarowanie bufora pierścieniowego Hubble i narzut CPU: bufor w pamięci (`hubble.eventBufferCapacity: 4096` domyślnie) nadpisuje starsze zdarzenia w ciągu sekund na obciążonych węzłach 25G! Zwiększ `eventBufferCapacity` (`65536`) lub zbieraj zagregowane **metryki Hubble Prometheus** (`hubble.metrics.enabled: dns,drop,tcp,flow,httpV2`) do VictoriaMetrics/Prometheus na potrzeby analizy wstecznej — NIGDY nie włączaj globalnie L7 HTTP `proxy-visibility` na wrażliwych na opóźnienia Podach wysokiego PPS bez wyliczenia zapasu CPU/RAM dla Envoy!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: dodanie adnotacji `policy.cilium.io/proxy-visibility` do działającego Deploymentu wywołuje **odtworzenie Podów** i kieruje ruch przez lokalne proxy przestrzeni użytkownika **Cilium Envoy** — dodając ~0.3–1 ms opóźnienia i psując mTLS lub binarne protokoły przy omyłkowym nałożeniu na nie-HTTP porty TCP! Podobnie nie zostawiaj włączonego `cilium-dbg monitor --type trace` (szczegółowego zrzutu każdego pakietu) stale na produkcji z powodu utraty zdarzeń (`Lost events`) i skoków CPU.',
        'Deterministyczny rollback: usuń tymczasowe adnotacje widoczności Podów (`kubectl annotate pod/deploy ... policy.cilium.io/proxy-visibility-`) albo wycofaj reguły L7 `CiliumClusterwideNetworkPolicy`, aby przywrócić bezpośrednią szybką ścieżkę jądra eBPF bez pośrednictwa Envoy; wyłącz tymczasowy `PolicyAuditMode` przez `cilium-dbg endpoint config <id> PolicyAuditMode=Disabled` natychmiast po diagnozie.'
      ],
      cliTitles: [
        'Klastrowe polecenia Hubble do analizy odrzuceń, DNS i błędów L7 HTTP/gRPC',
        'Lokalne na węźle dekodowanie odrzuceń cilium-dbg monitor i symulacja policy trace offline'
      ],
      expected: 'Simulated evidence (offline lab model): `hubble observe --verdict DROPPED` wypisuje `app-payments/swift-worker:48122 -> app-db/pg-primary:5432 Policy denied DROPPED (Egress)`, wskazując dokładną brakującą regułę egress w 3 sekundy; `cilium-dbg policy trace` drukuje `Final verdict: DENIED` z UID blokującej polityki, a `hubble observe --protocol dns` rejestruje `NXDOMAIN` i RTT zapytania.',
      comparisonTable: {
        title: 'Kody odrzuceń Hubble / `cilium-dbg` i szybkie środki zaradcze',
        headers: ['Powód odrzucenia Hubble / Monitor', 'Etap jądra / eBPF', 'Przyczyna główna', 'Szybka naprawa'],
        rows: [
          ['`Policy denied`', 'Mapa polityk `bpf_lxc`', 'Brak reguły zezwolenia w `NetworkPolicy`/`CNP`', 'Sprawdź `cilium-dbg policy trace`; dodaj regułę selektora'],
          ['`CT: Map insertion failed`', 'Mapa conntrack eBPF', 'Przepełniona tablica `cilium_ct4_global` (`bpf.ctTcpMax`)', 'Podnieś `bpf.ctTcpMax`/`ctAnyMax`; szukaj wycieku połączeń'],
          ['`FIB lookup failed`', 'Przekazywanie `bpf_host` / `bpf_lxc`', 'Brak trasy jądra lub błędna brama `PodCIDR`', 'Sprawdź `ip route get <dst>` oraz BGP/trasy węzła'],
          ['`No tunnel endpoint`', 'Wyszukiwanie encap `bpf_host`', 'Brak zdalnego VTEP `CiliumNode` w mapie tunelu', 'Sprawdź synchronizację API `cilium-agent` i `cilium_tunnel_map`'],
          ['`Invalid source IP`', 'Antyspoofing `bpf_lxc`', 'Pod wysłał sfałszowane src IP lub błąd DSR/hairpin', 'Porównaj IP `CiliumEndpoint` z `eth0` Poda']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wywołanie `hubble observe --protocol http` lub `--protocol dns` zwraca zero zdarzeń, mimo że Pody aktywnie obsługują ruch HTTPS/HTTP oraz DNS',
          causes: [
            'Hubble domyślnie analizuje w eBPF wyłącznie nagłówki pakietów L3/L4; parsowanie L7 HTTP/DNS wymaga przekierowania ruchu przez proxy DNS/Envoy Cilium poprzez L7 `CiliumNetworkPolicy` albo adnotację `policy.cilium.io/proxy-visibility`.'
          ],
          resolution: [
            'Dodaj zawężoną politykę L7 `CiliumNetworkPolicy` (`rules.dns` / `rules.http`) albo oznacz wybrane Pody adnotacją `policy.cilium.io/proxy-visibility: "<Egress/53/UDP/DNS>"` (lub włącz metryki DNS/L7 Hubble tam, gdzie pozwala budżet opóźnień).'
          ]
        },
        {
          symptom: '`hubble observe` zgłasza sporadyczne pakiety `DROPPED` z powodem `CT: Map insertion failed` podczas testów obciążeniowych, mimo że wszystkie `NetworkPolicy` otwierają wymagane porty',
          causes: [
            'Tablica śledzenia połączeń eBPF w Cilium (`cilium_ct4_global`, domyślnie ~524k wpisów) zapełniła się przez gwałtowną rotację połączeń lub niezamknięte sesje, blokując tworzenie nowych wpisów CT dla TCP/UDP.'
          ],
          resolution: [
            'Sprawdź `cilium-dbg bpf ct list global | wc -l` i `cilium-dbg metrics list | grep ct_`; podnieś `bpf.ctTcpMax` / `bpf.ctAnyMax` (lub `bpf.ctGlobalMaxEntries`) w Helm values Cilium oraz skróć wygaszanie nieaktywnych wpisów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `hubble observe --protocol http` zwraca pusty wynik w nowym klastrze Cilium nawet przy `hubble.enabled=true` i aktywnym ruchu HTTP Podów?',
          a: 'Na domyślnej szybkiej ścieżce Cilium eBPF pakiety pozostają wyłącznie w punktach jądra `tc` (tylko `L3/L4`) — Cilium celowo nie parsuje treści HTTP w eBPF ze względu na wydajność i ograniczenia weryfikatora. Widoczność L7 HTTP lub DNS w Hubble pojawia się wyłącznie wtedy, gdy pakiety trafią do lokalnego proxy Envoy/DNS Cilium przez L7 `CiliumNetworkPolicy` (`rules.http`/`rules.dns`) albo adnotację Poda `policy.cilium.io/proxy-visibility`.',
          difficulty: 'Principal'
        },
        {
          q: 'Podczas awarii, gdy `hubble-relay` lub `kube-apiserver` zwalniają bądź są niedostępne, jak nadal podejrzeć bieżące odrzucenia polityk eBPF na dotkniętym węźle roboczym?',
          a: 'Wejdź bezpośrednio do Poda DaemonSeta `cilium-agent` na tym węźle (`kubectl -n kube-system exec ds/cilium` lub przez `crictl` na hoście) i uruchom `cilium-dbg monitor --type drop` (opcjonalnie z `--related-to <endpoint_id>`). Ponieważ `cilium-dbg monitor` czyta lokalny jądrowy bufor pierścieniowy `cilium_events` bezpośrednio, całkowicie omija `hubble-relay` i API Kubernetes.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest operacyjna przewaga `PolicyAuditMode` w Cilium nad natychmiastowym usunięciem `CiliumNetworkPolicy` czy ślepym dodaniem `0.0.0.0/0` w trakcie rozwiązywania awarii?',
          a: 'Włączenie `PolicyAuditMode=Enabled` na endpoincie (lub przez `annotations: policy.cilium.io/audit-mode: "true"`) nakazuje eBPF rejestrować to, co *zostałoby* odrzucone, jako werdykty `AUDIT` w Hubble (`hubble observe --verdict AUDIT`), tymczasowo przepuszczając pakiety — dzięki czemu zespół wychwytuje wszystkie brakujące zależności za jednym razem bez ryzyka kaskadowych przerw lub otwarcia luki bezpieczeństwa.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: przechwycenie werdyktów DROPPED w Hubble i dekodowanie przez cilium-dbg policy trace',
        objectives: [
          'Odróżnić odrzucenia `Policy denied` w `hubble observe` od błędów routingu/łączności.',
          'Zweryfikować symulacje `cilium-dbg policy trace` przed modyfikacją polityk.'
        ],
        steps: [
          'W klastrze kind z Cilium i włączonym Hubble CLI uruchom Pody `client` i `server` oraz wdróż `CiliumNetworkPolicy` otwierającą tylko port `80` (bez `8080`).',
          'Wykonaj `curl http://server:8080` z Poda `client`, obserwując jednocześnie `hubble observe --pod default/client --verdict DROPPED`, aby złapać `Policy denied`.',
          'Uruchom `cilium-dbg policy trace` dla `dport 8080/TCP`, potwierdź `DENIED`, dopisz `8080` w polityce i zweryfikuj werdykt `FORWARDED`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 21: cn-cilium-bgp-lbipam-tor-integ
  // =========================================================================
  regTopic(
    'cn-cilium-bgp-lbipam-tor-integ',
    {
      title: 'Cilium BGP Control Plane v2 + LB-IPAM: чистий піринг із ToR-комутаторами Arista/Juniper/Cisco',
      designBrief: 'Замініть MetalLB і старі політики BGP v1 на CRD Cilium BGP Control Plane v2 та CiliumLoadBalancerIPPool (LB-IPAM), організувавши надійний eBGP/ECMP піринг (з урахуванням обмежень BFD в OSS) із ToR-комутаторами Arista EOS, Juniper Junos та Cisco NX-OS.',
      overview: 'Раніше bare-metal кластери Kubernetes накладали MetalLB поверх Calico BIRD чи FRR лише для анонсування `LoadBalancer` VIP і `PodCIDR` у фабрику ЦОД. **Cilium BGP Control Plane v2** (`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig`, `CiliumBGPAdvertisement` на заміну старому v1 `CiliumBGPPeeringPolicy`) запускає вбудований маршрутизатор GoBGP всередині `cilium-agent`, органічно поєднуючись із **Cilium LB-IPAM (`CiliumLoadBalancerIPPool`)** для видачі зовнішніх Service VIP і анонсування Pod CIDR + `/32` VIP безпосередньо на ToR-комутатори Arista EOS, Juniper Junos і Cisco NX-OS через eBGP ECMP.',
      keyConcepts: [
        {
          term: 'Архітектура CRD у Cilium BGP Control Plane v2 (`v2alpha1` проти `v2` GA)',
          detail: 'BGP v2 чисто відділяє топологію від політик у трьох CRD (запроваджених як `cilium.io/v2alpha1` у Cilium `1.16` і переведених у стабільний **`cilium.io/v2`** у Cilium `1.17+`): (1) **`CiliumBGPClusterConfig`** зіставляє селектори вузлів (`rack=leaf-01`) із локальним `asn` (`65101`) та IP-адресами сусідів ToR; (2) **`CiliumBGPPeerConfig`** задає таймери сесій (`holdTimeSeconds: 9`, `keepAliveTimeSeconds: 3`), graceful restart, MD5-секрети (`authSecretRef`) і `families` (`ipv4/unicast`), прив’язані до **`CiliumBGPAdvertisement`**. Важливо: **upstream OSS Cilium BGP Control Plane (GoBGP) НЕ підтримує нативний BFD** (нативний BFD доступний лише в Isovalent Enterprise або з окремим FRR/BIRD), тож у OSS-кластерах підбирають таймери BGP або покладаються на падіння фізичного лінку ToR.'
        },
        {
          term: 'Cilium `LB-IPAM` (`CiliumLoadBalancerIPPool`) та односпрямований характер BGP',
          detail: 'LB-IPAM (`cilium.io/v2alpha1`) нативно замінює виділення IP із MetalLB усередині `cilium-operator` через `serviceSelector`, контроль `.0`/`.255` (`allowFirstLastIPs: No`) та `io.cilium/lb-ipam-ips`. Критично пам’ятати: **Cilium BGP Control Plane ЛИШЕ оголошує префікси назовні** до ToR-пірів і **НЕ програмує таблицю маршрутизації ядра Linux чи eBPF datapath отриманими маршрутами BGP**! Міжвузловий трафік Pod-to-Pod працює або через VXLAN/Geneve оверлей (`routingMode: tunnel`), або через маршрутизацію андерлею ToR/Spine (`routingMode: native` через типовий шлюз вузла).'
        },
        {
          term: 'Дизайн стійкових ASN для ToR eBGP і умови `externalTrafficPolicy: Local`',
          detail: 'У корпоративних фабриках Spine-Leaf пари ToR мають окремі стійкові ASN (`65010`, `65020`) або контрольований `allowas-in`, тоді як вузли K8s підіймають 1-хоповий eBGP із локальними SVI ToR (`localASN: 65101`). За `externalTrafficPolicy: Local` `cilium-agent` відстежує статус `Ready` в `EndpointSlice` і оголошує `/32` VIP лише з вузлів із локальними здоровими Pod — але за **обов’язкових умов**: (1) відкликання BGP (`EndpointSlice -> GoBGP -> ToR/Spine FIB`) **не миттєве** (сотні мс – секунди; використовуйте `preStop` довший за конвергенцію ToR); (2) до завершення збіжності або за провалу eBPF/вузла пакети без локального Pod **відкидаються** (немає міжвузлового пересилання, а stale-маршрути Graceful Restart продовжують blackhole); (3) збереження Source IP діє лише на вході K8s, не скасовуючи upstream SNAT (`F5`/NAT).'
        },
        {
          term: 'Реалії Graceful Restart (крах вузла/datapath) і захист ToR',
          detail: 'BGP **Graceful Restart (`restartTimeSeconds: 120`)** допомагає ЛИШЕ при **рестарті `cilium-agent` зі справним ядром/eBPF datapath**. Він **НЕ гарантує нульової втрати пакетів** і **подовжує аварію (`blackhole`) при краху всього вузла, обриві NIC або зависанні eBPF** аж до завершення `restartTimeSeconds` чи падіння фізичного лінку! Оскільки **OSS Cilium BGP (GoBGP) не має нативного BFD** (`v2alpha1` у `1.16`, `v2` GA у `1.17+`; BFD лише в Enterprise/зовнішньому FRR), планово виводьте вузли через `kubectl cordon` + відкликання `CiliumBGPAdvertisement` (або `graceful-shutdown` RFC 8326), а ToR захищайте `prefix-list` + `maximum-routes`.'
        }
      ],
      architectureDetails: [
        'Тонкощі інтеграції з Arista EOS / Cisco NX-OS / Juniper Junos ToR та реальність AS-PATH: оскільки Cilium BGP Control Plane лише оголошує префікси назовні (і НЕ програмує таблиці маршрутизації Linux на воркерах), перевірка петель AS-PATH блокує маршрути саме на **комутаторах ToR/Spine**, а не всередині GoBGP воркерів! Наприклад, якщо ToR у Rack 1 і ToR у Rack 2 ділять однаковий ToR ASN (`65010`) під час eBGP через Spine (`65000`), ToR Rack 2 відхилить оновлення `PodCIDR` Rack 1 з `AS_PATH [65000, 65010]`, якщо не дати кожній стійці унікальний leaf-ASN (`65010` проти `65020`) або не налаштувати `allowas-in` (або при спільному `65101` на вузлах за ре-анонсом). Налаштуйте `maximum-paths 8` (ECMP) на ToR та памʼятайте: воркери Linux шлють міжстійковий трафік `PodCIDR` на свій типовий шлюз ToR (або через тунель VXLAN/Geneve).',
        'Запобігання витоку `/32` ClusterIP: у `CiliumBGPAdvertisement` `advertisementType: Service` бере лише `addresses: [LoadBalancerIP]` за умови явного зазначення — ніколи не анонсуйте `ClusterIP` (`10.96/12`) у корпоративну WAN/VRF без наміру публікувати внутрішні сервіси без Ingress/Gateway!',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте анонсування `PodCIDR` + `Service` на бойові комутатори ToR без суворого **вхідного prefix-list на ToR**, що приймає ЛИШЕ виділений супернет `PodCIDR` кластера та пул `LB-IPAM` VIP (`ge 24 le 32`), плюс `maximum-routes 500 warning-only` / `1000`. Крім того, анонс `Service` із `externalTrafficPolicy: Cluster` притягує вхід на ВСІ вузли кластера (спричиняючи міжвузловий хоп + SNAT, якщо не ввімкнено DSR); віддавайте перевагу `Local` або `loadBalancer.mode: dsr`!',
        'Детермінований відкат: тримайте чистими маніфести `CiliumBGPClusterConfig` та стан пірів ToR. Щоб чисто вивести вузол або кластер Kubernetes із ToR BGP без обриву фізичних лінків: виконайте `kubectl delete ciliumbgpadvertisement <name>` (відкликає маршрути зі збереженням TCP-сесії BGP) або `neighbor <node_ip> shutdown` на ToR, плавно перекидаючи трафік на альтернативні стійки/вузли.'
      ],
      cliTitles: [
        'YAML Cilium BGP Control Plane v2 + LB-IPAM Pool (Rack 1 eBGP + Graceful Restart)',
        'Перевірка на ToR Arista EOS / Cisco NX-OS / Juniper Junos та CLI стану Cilium BGP'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium bgp peers` показує `Established` із обома `10.10.1.1` та `10.10.1.2` (`ASN 65010`), `cilium bgp routes advertised` виводить `/24` `PodCIDR` кожного вузла та `/32` `LoadBalancerIP` суворо з вузлів, що тримають здорові ендпоїнти (`externalTrafficPolicy: Local`), а комутатор ToR інсталює багаточленні ECMP-наступні кроки на всі активні воркери.',
      comparisonTable: {
        title: 'Порівняння рішень BGP та VIP для bare-metal Kubernetes',
        headers: ['Можливість', 'MetalLB (режим BGP)', 'Cilium BGP v1 (`PeeringPolicy`)', 'Cilium BGP v2 + LB-IPAM'],
        rows: [
          ['Додаткові Pod контролерів', 'MetalLB Controller + Speaker DS', 'Вбудовано в `cilium-agent` (без MetalLB)', 'Вбудовано в `cilium-agent` + `operator`'],
          ['PodCIDR + LB VIP в 1 сесії', 'Ні (лише LB VIP)', 'Так', 'Так (модульні CRD для стійок/кластерів)'],
          ['Graceful Restart / По-пірові таймери', 'Обмежено (режим FRR/native)', 'Базово', 'Повний `CiliumBGPPeerConfig` + MD5/GR (BFD лише в Enterprise або із зовнішнім FRR)'],
          ['Виділення пулів `LoadBalancer`', 'MetalLB `IPAddressPool`', 'Потрібен MetalLB або ручний IPAM', 'Нативний `CiliumLoadBalancerIPPool` (`serviceSelector`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Воркери Rack 1 і Rack 2 показують `cilium bgp peers` `Established` (`routingMode: native`), але трафік Pod-to-Pod між Rack 1 (`10.244.1.0/24`) і Rack 2 (`10.244.2.0/24`) обривається на L3 Spine',
          causes: [
            'Cilium BGP Control Plane лише оголошує префікси назовні й НІКОЛИ не записує отримані BGP-маршрути у таблицю маршрутизації Linux — міжстійковий обмін залежить виключно від андерлею ToR/Spine і типового шлюзу вузла!',
            'ToR у Rack 2 мав однаковий leaf-ASN (`65010`) із Rack 1 ToR (або воркери ділили `65101` при ре-анонсі), тому **ToR Rack 2** відхилив `10.244.1.0/24` за захистом AS-PATH — або `ipv4NativeRoutingCIDR` (`10.244.0.0/16`) / шлюз на вузлі хибно робить SNAT.'
          ],
          resolution: [
            'Перевірте `show ip route 10.244.1.0/24` і `show ip bgp neighbor ... received-routes` **безпосередньо на комутаторі ToR Rack 2** (НЕ в `cilium-agent`!).',
            'Призначте унікальні ToR ASN (`65010` Rack 1, `65020` Rack 2) та по-стійкові ASN вузлів (`65101`, `65102`), перевірте `ipv4NativeRoutingCIDR: 10.244.0.0/16` або перейдіть на `routingMode: tunnel` (VXLAN/Geneve).'
          ]
        },
        {
          symptom: '`LoadBalancer` Service отримав `198.51.100.65` із `CiliumLoadBalancerIPPool`, проте комутатори ToR не отримують `198.51.100.65/32` по BGP',
          causes: [
            'Або `CiliumBGPAdvertisement` пропустив `advertisementType: Service` (`addresses: ["LoadBalancerIP"]`) / розбігся селектор міток із `CiliumBGPPeerConfig`, АБО задано `externalTrafficPolicy: Local` при нулі Ready Pod на вузлах цього BGP cluster config, АБО вхідний `prefix-list` на ToR відхилив `/32` (забули `le 32`!).'
          ],
          resolution: [
            'Запустіть `cilium bgp routes advertised ipv4 unicast` на вузлі з Ready Pod (розділяючи анонс Cilium від фільтра на ToR!), звірте мітки `advertise` у `CiliumBGPAdvertisement` і `PeerConfig` та переконайтеся, що `prefix-list` ToR пропускає `ge 32 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як анонсування `/32` `LoadBalancer` VIP через Cilium BGP Control Plane з `externalTrafficPolicy: Local` прибирає міжвузлові стрибки — і за яких винятків пакети або клієнтський IP все одно втрачаються?',
          a: 'За `externalTrafficPolicy: Local` (`Cilium 1.16 v2alpha1` / `1.17+ v2`) `cilium-agent` стежить за готовністю (`Ready`) в `EndpointSlice` і анонсує `VIP/32` лише за наявності локального здорового Pod, оминаючи міжвузловий eBPF SNAT. **Критичні винятки:** (1) це **НЕ дає нульових втрат чи миттєвого зняття маршруту** — поширення `EndpointSlice`, BGP `WITHDRAW` і перебудова ECMP на ToR/Spine тривають сотні мілісекунд–секунди (без `preStop` довше за конвергенцію ToR нові пакети падають на вузлі без локального бекенду, а крах вузла/dataplane при активному Graceful Restart утворює blackhole до закінчення таймера, бо OSS GoBGP не підтримує BFD); (2) збереження Source IP діє лише на межі кластера й не відміняє upstream SNAT (`F5`/проксі) без `XFF`/`PROXY protocol`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cilium BGP Control Plane НЕ інсталює віддалені маршрути `PodCIDR` у таблицю маршрутизації воркерів Linux і як Pod спілкуються між стійками?',
          a: 'За архітектурою вбудований GoBGP у Cilium BGP Control Plane ЛИШЕ оголошує локальні `PodCIDR` і `Service` VIP назовні й **не програмує Linux FIB чи eBPF datapath отриманими BGP-маршрутами**. У режимі `routingMode: native` воркери відправляють міжстійковий трафік на локальний ToR-шлюз (`0.0.0.0/0`), тож самі комутатори ToR/Spine мусять приймати `PodCIDR` усіх стійок (уникаючи колізій AS-PATH між ToR/воркерами). Або `routingMode: tunnel` інкапсулює трафік між IP вузлів.',
          difficulty: 'Principal'
        },
        {
          q: 'Які три CRD складають Cilium BGP Control Plane v2, і яку роль поруч із ними виконує `CiliumLoadBalancerIPPool`?',
          a: '`CiliumBGPClusterConfig` добирає вузли й задає локальний ASN/сусідів BGP, `CiliumBGPPeerConfig` визначає таймери/MD5/graceful restart/родини адрес, а `CiliumBGPAdvertisement` вказує, які префікси (`PodCIDR`, `Service LoadBalancerIP`) анонсувати. `CiliumLoadBalancerIPPool` (LB-IPAM) незалежно виділяє зовнішній VIP у `Service.status.loadBalancer.ingress`, який потім анонсує BGP v2.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: піринг Cilium BGP v2 + LB-IPAM із маршрутизатором Containerlab FRR/Arista ToR',
        objectives: [
          'Перевірити, як `CiliumLoadBalancerIPPool` видає детермінований `/32` VIP, а `CiliumBGPAdvertisement` оголошує його по eBGP.',
          'Спостерігати миттєве відкликання маршруту `/32` у BGP при зменшенні реплік локальних Pod до `0` за `externalTrafficPolicy: Local`.'
        ],
        steps: [
          'У лабораторії kind + Containerlab FRR/cEOS ToR (`bgpControlPlane.enabled=true`) застосуйте `CiliumLoadBalancerIPPool` (`198.51.100.64/26`) і CRD BGP v2 із пірингом до `10.10.1.1`.',
          'Розгорніть 1-репліковий `LoadBalancer` Service (`externalTrafficPolicy: Local`) на `worker-1`, переконайтеся в `cilium bgp peers` (`Established`) і перевірте `show ip route 198.51.100.65/32` на маршрутизаторі ToR.',
          'Масштабуйте Deployment до `0` реплік (або `cordon+drain` `worker-1`), підтвердьте миттєве зникнення `198.51.100.65/32` із BGP на ToR, після чого відновіть.'
        ]
      }
    },
    {
      title: 'Cilium BGP Control Plane v2 + LB-IPAM: czysty peering z przełącznikami ToR Arista/Juniper/Cisco',
      designBrief: 'Zastąp MetalLB i starsze polityki BGP v1 przez CRD Cilium BGP Control Plane v2 oraz CiliumLoadBalancerIPPool (LB-IPAM), konfigurując czysty peering eBGP/ECMP (z ograniczeniami BFD w OSS) z przełącznikami ToR Arista EOS, Juniper Junos i Cisco NX-OS.',
      overview: 'Klastry Kubernetes bare-metal historycznie dokładały MetalLB obok Calico BIRD lub FRR tylko po to, aby rozgłaszać `LoadBalancer` VIP oraz `PodCIDR` do sieci centrum danych. **Cilium BGP Control Plane v2** (`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig`, `CiliumBGPAdvertisement` — zastępujące starsze v1 `CiliumBGPPeeringPolicy`) uruchamia wbudowany router GoBGP wewnątrz `cilium-agent`, integrując się natywnie z **Cilium LB-IPAM (`CiliumLoadBalancerIPPool`)**, by przydzielać zewnętrzne VIP-y usług i ogłaszać Pod CIDR + `/32` VIP wprost do przełączników ToR Arista EOS, Juniper Junos i Cisco NX-OS poprzez eBGP ECMP.',
      keyConcepts: [
        {
          term: 'Architektura CRD w Cilium BGP Control Plane v2 (`v2alpha1` vs `v2` GA)',
          detail: 'BGP v2 czytelnie oddziela topologię od polityki w trzech CRD (wprowadzonych jako `cilium.io/v2alpha1` w Cilium `1.16` i awansowanych do stabilnego **`cilium.io/v2`** w Cilium `1.17+`): (1) **`CiliumBGPClusterConfig`** przypisuje selektorom węzłów (`rack=leaf-01`) lokalny `asn` (`65101`) i adresy sąsiadów ToR; (2) **`CiliumBGPPeerConfig`** definiuje wielokrotnego użytku timery sesji (`holdTimeSeconds: 9`, `keepAliveTimeSeconds: 3`), graceful restart, hasła MD5 (`authSecretRef`) oraz `families` (`ipv4/unicast`, `ipv6/unicast`) podpięte pod **`CiliumBGPAdvertisement`**. Uwaga: **open-source Cilium BGP Control Plane (GoBGP) NIE obsługuje natywnego BFD** (natywny BFD wymaga Isovalent Enterprise lub towarzyszącego FRR/BIRD) — dlatego w OSS dostraja się timery BGP lub polega na link-down ToR.'
        },
        {
          term: 'Cilium `LB-IPAM` (`CiliumLoadBalancerIPPool`) i jednostronny charakter BGP',
          detail: 'LB-IPAM (`cilium.io/v2alpha1`) natywnie zastępuje przydział IP z MetalLB wewnątrz `cilium-operator` przez `serviceSelector`, kontrolę `.0`/`.255` (`allowFirstLastIPs: No`) i `io.cilium/lb-ipam-ips`. Kluczowe: **Cilium BGP Control Plane WYŁĄCZNIE rozgłasza prefiksy na zewnątrz** do peerów ToR i **NIE programuje tablicy routingu jądra Linux ani płaszczyzny eBPF odebranymi trasami BGP**! Ruch Pod-do-Poda między węzłami opiera się na nakładce VXLAN/Geneve (`routingMode: tunnel`) lub routingu underlay ToR/Spine (`routingMode: native` przez bramę domyślną węzła).'
        },
        {
          term: 'Projekt ASN per szafa dla ToR eBGP i warunki `externalTrafficPolicy: Local`',
          detail: 'W korporacyjnych szkieletach Spine-Leaf pary ToR mają osobne ASN na szafę (`65010`, `65020`) lub kontrolowany `allowas-in`, podczas gdy węzły K8s zestawiają 1-skokowy eBGP z lokalnymi SVI ToR (`localASN: 65101`). Przy `externalTrafficPolicy: Local` `cilium-agent` śledzi stan `Ready` w `EndpointSlice` i ogłasza `/32` VIP tylko z węzłów z lokalnym zdrowym Podem — lecz pod **ścisłymi warunkami**: (1) wycofanie BGP (`EndpointSlice -> GoBGP -> ToR/Spine FIB`) **nie jest natychmiastowe** (setki ms – sekundy; wymagany `preStop` dłuższy niż zbieżność ToR); (2) przed zbieżnością lub przy awarii eBPF pakiety trafiające na węzeł bez lokalnego Poda **wypadają** (brak fallbacku międzywęzłowego, a nieaktualne trasy Graceful Restart tworzą blackhole); (3) zachowanie Source IP dotyczy tylko skoku K8s i nie cofa SNAT na wcześniejszych proxy (`F5`/NAT).'
        },
        {
          term: 'Realia Graceful Restart (awaria węzła/dataplane) i limit prefiksów ToR',
          detail: 'BGP **Graceful Restart (`restartTimeSeconds: 120`)** pomaga WYŁĄCZNIE przy **restarcie samego `cilium-agent` przy sprawnej płaszczyźnie eBPF/jądra**. **NIE gwarantuje zerowej utraty pakietów** i **wydłuża awarię (`ECMP blackholing`) przy pełnym padzie węzła, łącza NIC lub zawieszeniu eBPF** aż do wygaśnięcia `restartTimeSeconds` lub detekcji link-down! Ponieważ **OSS Cilium BGP (GoBGP) nie ma natywnego BFD** (`v2alpha1` w `1.16`, `v2` GA w `1.17+`; BFD wymaga Enterprise lub zewnętrznego FRR), planowo opróżniaj węzły przez `kubectl cordon` + wycofanie `CiliumBGPAdvertisement` (lub `graceful-shutdown` RFC 8326), a ToR zabezpiecz przez `prefix-list` + `maximum-routes`.'
        }
      ],
      architectureDetails: [
        'Niuanse integracji z ToR Arista EOS / Cisco NX-OS / Juniper Junos i realia AS-PATH: ponieważ Cilium BGP Control Plane wyłącznie ogłasza prefiksy na zewnątrz (i NIE programuje tablic routingu Linux na węzłach roboczych), odrzucenia anty-pętli AS-PATH uderzają w **przełączniki ToR/Spine**, a nie wewnątrz GoBGP węzła! Jeśli ToR Szafy 1 i ToR Szafy 2 dzielą ten sam leaf ASN (`65010`) w eBGP przez Spine (`65000`), ToR Szafy 2 odrzuci `PodCIDR` Szafy 1 z `AS_PATH [65000, 65010]`, chyba że każda szafa ma osobny leaf ASN (`65010` vs `65020`) albo poprawnie skonfigurowano `allowas-in`. Ustaw `maximum-paths 8` (ECMP) na ToR i pamiętaj: węzły Linux kierują ruch `PodCIDR` między szafami przez bramę domyślną ToR (albo przez tunel VXLAN/Geneve).',
        'Unikanie wycieku `/32` ClusterIP: w `CiliumBGPAdvertisement` tryb `advertisementType: Service` ogranicza się do `addresses: [LoadBalancerIP]` po jawnym wskazaniu — nigdy nie rozgłaszaj `ClusterIP` (`10.96/12`) do firmowego WAN/VRF, o ile celowo nie wystawiasz wewnętrznych usług na zewnątrz bez Ingress/Gateway!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie włączaj ogłaszania `PodCIDR` + `Service` na produkcyjne przełączniki ToR bez ścisłej **przychodzącej prefix-list na ToR** dopuszczającej WYŁĄCZNIE wyznaczony supernet `PodCIDR` klastra oraz pulę `LB-IPAM` VIP (`ge 24 le 32`), plus `maximum-routes 500 warning-only` / `1000`. Ponadto ogłaszanie `Service` z `externalTrafficPolicy: Cluster` przyciąga ruch na WSZYSTKIE węzły klastra (powodując skok międzywęzłowy + SNAT bez włączonego DSR); preferuj `Local` albo `loadBalancer.mode: dsr`!',
        'Deterministyczny rollback: utrzymuj czystość zasobów `CiliumBGPClusterConfig` i stanów sesji ToR. Aby czysto wycofać węzeł lub klaster Kubernetes z BGP na ToR bez zrywania fizycznych łącz: wykonaj `kubectl delete ciliumbgpadvertisement <name>` (wycofuje trasy przy zachowaniu sesji TCP BGP) albo `neighbor <node_ip> shutdown` na ToR, kierując ruch płynnie na inne szafy/węzły.'
      ],
      cliTitles: [
        'YAML Cilium BGP Control Plane v2 + LB-IPAM Pool (Szafa 1 eBGP + Graceful Restart)',
        'Weryfikacja ToR Arista EOS / Cisco NX-OS / Juniper Junos i CLI stanu Cilium BGP'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium bgp peers` raportuje `Established` do obu `10.10.1.1` i `10.10.1.2` (`ASN 65010`), `cilium bgp routes advertised` prezentuje `/24` `PodCIDR` każdego węzła oraz prefiksy `/32` `LoadBalancerIP` wyłącznie z węzłów posiadających zdrowe endpointy (`externalTrafficPolicy: Local`), a przełącznik ToR instaluje wielościeżkowe next-hopy ECMP na wszystkie aktywne węzły robocze.',
      comparisonTable: {
        title: 'Porównanie rozwiązań BGP i VIP dla bare-metal Kubernetes',
        headers: ['Cecha', 'MetalLB (tryb BGP)', 'Cilium BGP v1 (`PeeringPolicy`)', 'Cilium BGP v2 + LB-IPAM'],
        rows: [
          ['Wymagane Pody kontrolera', 'MetalLB Controller + Speaker DS', 'Wbudowane w `cilium-agent` (bez MetalLB)', 'Wbudowane w `cilium-agent` + `operator`'],
          ['PodCIDR + LB VIP w 1 sesji', 'Nie (tylko LB VIP)', 'Tak', 'Tak (modularne CRD dla szaf/klastrów)'],
          ['Graceful Restart / Timery per peer', 'Ograniczone (tryb FRR/native)', 'Podstawowe', 'Pełne `CiliumBGPPeerConfig` + MD5/GR (BFD tylko w Enterprise lub osobnym FRR)'],
          ['Wybór puli `LoadBalancer` IP', 'MetalLB `IPAddressPool`', 'Wymaga MetalLB lub ręcznego IPAM', 'Natywne `CiliumLoadBalancerIPPool` (`serviceSelector`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Węzły w Szafie 1 i Szafie 2 mają `cilium bgp peers` w stanie `Established` (`routingMode: native`), lecz ruch Pod-do-Poda między Szafą 1 (`10.244.1.0/24`) i Szafą 2 (`10.244.2.0/24`) przepada przez L3 Spine',
          causes: [
            'Cilium BGP Control Plane jedynie ogłasza trasy na zewnątrz i NIGDY nie wpisuje odebranych tras BGP do jądra Linux — komunikacja między szafami zależy wyłącznie od routingu underlay ToR/Spine i bramy domyślnej węzła!',
            'ToR Szafy 2 współdzielił ten sam leaf ASN (`65010`) co ToR Szafy 1 (lub węzły współdzieliły `65101` za przełącznikiem re-anonsującym), przez co **ToR Szafy 2** odrzucił `10.244.1.0/24` regułą AS-PATH — albo `ipv4NativeRoutingCIDR` (`10.244.0.0/16`) / brama węzła wymusza SNAT.'
          ],
          resolution: [
            'Sprawdź `show ip route 10.244.1.0/24` i `show ip bgp neighbor ... received-routes` **na przełączniku ToR Szafy 2** (NIE w `cilium-agent`!).',
            'Przypisz unikalne ASN przełączników ToR (`65010` Szafa 1, `65020` Szafa 2) oraz osobne ASN węzłów na szafę (`65101`, `65102`), sprawdź `ipv4NativeRoutingCIDR: 10.244.0.0/16` albo przełącz tryb na `routingMode: tunnel` (VXLAN/Geneve).'
          ]
        },
        {
          symptom: 'Usługa `LoadBalancer` dostała `198.51.100.65` z `CiliumLoadBalancerIPPool`, lecz przełączniki ToR nigdy nie uczą się `198.51.100.65/32` po BGP',
          causes: [
            'Albo `CiliumBGPAdvertisement` pominął `advertisementType: Service` (`addresses: ["LoadBalancerIP"]`) / rozminął się selektor etykiet z `CiliumBGPPeerConfig`, ALBO ustawiono `externalTrafficPolicy: Local` przy zerze gotowych Podów na węzłach tej konfiguracji BGP, ALBO przychodząca `prefix-list` na ToR odrzuciła `/32` (brak `le 32`!).'
          ],
          resolution: [
            'Sprawdź `cilium bgp routes advertised ipv4 unicast` na węźle z gotowym Podem (rozdzielając ogłoszenie Cilium od filtra ToR!), zweryfikuj pasujące etykiety `advertise` na `CiliumBGPAdvertisement` i `PeerConfig` oraz upewnij się, że `prefix-list` ToR dopuszcza `ge 32 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak rozgłaszanie `/32` `LoadBalancer` VIP przez Cilium BGP Control Plane z `externalTrafficPolicy: Local` eliminuje zbędny przeskok — i jakie warunki nadal powodują utratę pakietów lub zmianę IP klienta?',
          a: 'Przy `externalTrafficPolicy: Local` (`Cilium 1.16 v2alpha1` / `1.17+ v2`) `cilium-agent` sprawdza status `Ready` w `EndpointSlice` i ogłasza `VIP/32` wyłącznie z węzłów posiadających lokalnego zdrowego Poda, eliminując międzywęzłowy eBPF SNAT. **Krytyczne wyjąki:** (1) nie daje to **zerowej utraty ani natychmiastowego wycofania** — aktualizacja `EndpointSlice`, `WITHDRAW` BGP oraz konwergencja ECMP na ToR/Spine trwają setki ms do sekund (bez `preStop` dłuższego od zbieżności ToR nowe połączenia wypadną na pustym węźle, a pad węzła/dataplane przy włączonym Graceful Restart tworzy blackhole do końca timera, bo OSS GoBGP nie ma natywnego BFD); (2) zachowanie Source IP dotyczy tylko styku K8s i nie cofa SNAT wcześniejszych proxy (`F5`/NAT) bez `XFF`/`PROXY protocol`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cilium BGP Control Plane NIE instaluje zdalnych tras `PodCIDR` w tablicy routingu węzłów Linux i jak Pody komunikują się między szafami?',
          a: 'Zgodnie z architekturą wbudowany GoBGP w Cilium BGP Control Plane WYŁĄCZNIE ogłasza lokalne prefiksy `PodCIDR` i `Service` na zewnątrz i **nie programuje Linux FIB ani płaszczyzny eBPF odebranymi trasami BGP**. W trybie `routingMode: native` węzły wysyłają ruch między szafami do lokalnej bramy ToR (`0.0.0.0/0`), więc to przełączniki ToR/Spine muszą akceptować `PodCIDR` wszystkich szaf (unikając kolizji AS-PATH między ToR/węzłami). Alternatywnie `routingMode: tunnel` tuneluje ruch między IP węzłów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie trzy zasoby CRD tworzą Cilium BGP Control Plane v2 i jak współpracuje z nimi `CiliumLoadBalancerIPPool`?',
          a: '`CiliumBGPClusterConfig` wybiera węzły i definiuje lokalny ASN/sąsiadów BGP, `CiliumBGPPeerConfig` ustawia timery/MD5/graceful restart/rodziny adresów, a `CiliumBGPAdvertisement` określa ogłaszane prefiksy (`PodCIDR`, `Service LoadBalancerIP`). `CiliumLoadBalancerIPPool` (LB-IPAM) niezależnie przydziela zewnętrzny VIP w `Service.status.loadBalancer.ingress`, który BGP v2 następnie rozgłasza.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: peering Cilium BGP v2 + LB-IPAM z routerem Containerlab FRR/Arista ToR',
        objectives: [
          'Zweryfikować, jak `CiliumLoadBalancerIPPool` przydziela deterministyczne `/32` VIP, a `CiliumBGPAdvertisement` ogłasza je przez eBGP.',
          'Zaobserwować natychmiastowe wycofanie trasy `/32` BGP po skalowaniu lokalnych replik Podów do `0` przy `externalTrafficPolicy: Local`.'
        ],
        steps: [
          'W labie kind + Containerlab FRR/cEOS ToR (`bgpControlPlane.enabled=true`) wdróż `CiliumLoadBalancerIPPool` (`198.51.100.64/26`) oraz CRD BGP v2 z peeringiem do `10.10.1.1`.',
          'Wdróż 1-replikowy `LoadBalancer` Service (`externalTrafficPolicy: Local`) na `worker-1`, zweryfikuj `cilium bgp peers` (`Established`) i sprawdź `show ip route 198.51.100.65/32` na routerze ToR.',
          'Wyskaluj Deployment do `0` replik (lub wykonaj `cordon+drain` `worker-1`), potwierdź natychmiastowe zniknięcie `198.51.100.65/32` z BGP na ToR, a następnie przywróć.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 22: cn-cilium-native-vs-encap-bbr
  // =========================================================================
  regTopic(
    'cn-cilium-native-vs-encap-bbr',
    {
      title: 'Нативна маршрутизація Cilium (auto-direct-node-routes / BGP) проти VXLAN/Geneve + Bandwidth Manager EDT і BBR',
      designBrief: 'Обирайте між нативною маршрутизацією Cilium (auto-direct-node-routes на L2 проти BGP між L3-стійками) і оверлеями VXLAN/Geneve, контролюйте інваріанти SNAT ipv4NativeRoutingCIDR і зменшуйте хвостові затримки через Bandwidth Manager EDT + TCP BBR.',
      overview: 'Вибір між **нативною маршрутизацією Cilium** (`routingMode: native`) та **інкапсуляцією VXLAN/Geneve** (`routingMode: tunnel`) визначає MTU пакетів, залежність від BGP на андерлеї, підтримку DSR і пропускну здатність на десятках гігабіт. Поєднайте цей вибір із **Cilium Bandwidth Manager (`EDT` — Earliest Departure Time)** і **TCP BBR**: класичний шейпінг CNI `bandwidth` (`TBF`/`HTB`) душить багатоядерні CPU в єдиній черзі qdisc під spinlock і ламає pacing BBR — натомість Cilium замінює `TBF` на безблокувальні eBPF-мітки часу **EDT на чергах `fq`**, відкриваючи чесний BBR для Pod.',
      keyConcepts: [
        {
          term: 'Нативна маршрутизація (`autoDirectNodeRoutes` проти BGP на андерлеї) і `ipv4NativeRoutingCIDR`',
          detail: 'У `routingMode: native` пакети Pod виходять із NIC хоста **зовсім без інкапсуляції** (`0B` витрат, повні `1500B`/`9000B` MTU дроту!). Коли всі вузли ділять ОДНУ плоску VLAN L2, `autoDirectNodeRoutes: true` сам прописує `<remote_podCIDR> via <remote_node_IP>` у Linux FIB. Між L3-стійками або VPC ставте `autoDirectNodeRoutes: false` і розповсюджуйте Pod CIDR через BGP/хмарний маршрутизатор! Критично: **`ipv4NativeRoutingCIDR`** вказує Cilium, який супернет (`10.244.0.0/16`) маршрутизувати напряму БЕЗ SNAT (`MASQUERADE` діє лише за межами цього CIDR!).'
        },
        {
          term: 'Режим інкапсуляції (`VXLAN` `UDP/8472` проти `Geneve` `UDP/6081`)',
          detail: '`tunnelProtocol: vxlan` (або `geneve`) працює поверх БУДЬ-ЯКОЇ IP-мережі без L2-суміжності чи BGP-маршрутів Pod на ToR — ціною `50B`/`62B+` заголовків (`1450B` внутрішнього MTU) та вимог до розвантаження UDP-контрольних сум. Обирайте **`Geneve`** замість `VXLAN`, коли використовуєте Cilium **DSR (`loadBalancer.mode=dsr`)** крізь маршрутизовані хопи, бо Geneve має розширювані TLV-опції для чистої передачі метаданих клієнта/сервісу!'
        },
        {
          term: 'Bandwidth Manager **EDT** (Earliest Departure Time) замість `TBF`/`HTB`',
          detail: 'Застаріла анотація Kubernetes `kubernetes.io/egress-bandwidth` запускає мета-плагін `bandwidth` (`TBF` — token bucket filter), змушуючи всі ядра CPU конкурувати за єдиний глобальний spinlock і накопичуючи черги bufferbloat! **`bandwidthManager.enabled=true`** у Cilium вішає qdisc `fq` (Fair Queue) на фізичні NIC і обчислює мітки часу відправки (`skb->tstamp`) безпосередньо в eBPF `bpf_host` — масштабуючись без блокувань на `100G+` із мінімальним bufferbloat.'
        },
        {
          term: 'TCP **BBR** (`enable-bbr: true`) та вимога ядра `>= 5.18` при перетині netns',
          detail: 'TCP **BBR** дозує трафік за реальною смугою вузького місця та min-RTT замість реакції на втрати пакетів — радикально знижуючи tail latency у втратних WAN/між-AZ каналах. Чому BBR не працює без Bandwidth Manager Cilium? Бо до ядра `5.18` (і щоразу при переході `sk_buff` крізь `veth` Pod у хостовий `eth0`) мітки часу/pacing сокета скидалися або конфліктували з `TBF`! Ввімкнення `bandwidthManager.enabled=true` + `bandwidthManager.bbr=true` (ядро `>= 5.18` для BBRv1 крізь простори імен) чисто доносить pacing Pod аж до `fq` на `eth0`!'
        }
      ],
      architectureDetails: [
        'Чому помилка в `ipv4NativeRoutingCIDR` породжує подвійний NAT або чорні діри: коли `routingMode: native` увімкнено разом із `bpf.masquerade=true`, Cilium МУСИТЬ знати весь супернет `PodCIDR` кластера (`ipv4NativeRoutingCIDR: 10.244.0.0/16`) — якщо його пропустити або вказати вужче за реальні багатопулові CIDR, Cilium застосує SNAT до міжвузлового трафіку Pod у бік IP вузлів (ламаючи видимість джерела та `NetworkPolicy`!) або відкине пакети без нативного маршруту.',
        'Пастка L2-суміжності для `autoDirectNodeRoutes: true`: `autoDirectNodeRoutes: true` створює маршрути ядра `10.244.2.0/24 via 10.20.2.15` (прямий `via` next-hop). Якщо Node 1 (`10.20.1.10/24`) і Node 2 (`10.20.2.15/24`) стоять у РІЗНИХ підмережах за ToR-маршрутизатором, ядро відхилить `via 10.20.2.15` (`Nexthop has invalid gateway`) або провалить ARP! Вмикайте `autoDirectNodeRoutes: true` ЛИШЕ на плоских однопідмережевих кластерах; між L3-підмережами використовуйте BGP (`CiliumBGPClusterConfig`) або `routingMode: tunnel`.',
        'Передумови та попередження про операційний ризик: ніколи не перемикайте `routingMode` (`tunnel` <-> `native`) і не вмикайте `bandwidthManager.bbr=true` на живому бойовому пулі без перевірки: (1) ядро Linux >= `5.18` для BBR (`uname -r`), (2) завантажені модулі `sch_fq` і `tcp_bbr` (`modprobe tcp_bbr`), (3) AWS/Azure Security Groups або фізичні екрани ToR пропускають неінкапсульований `PodCIDR` (native) чи `UDP/8472`/`UDP/6081` (tunnel) І на хмарних інстансах вимкнено source/dest check для нативного режиму! Зміна `routingMode` на льоту обриває активні міжвузлові тунелі.',
        'Детермінований відкат: котіть зміни `routingMode` і `bandwidthManager.bbr` на канарейкові пули вузлів через blue/green дренування. Щоб безпечно вимкнути `bandwidthManager` / `bbr` без перегляду Pod CIDR, запустіть `helm upgrade cilium ... --reuse-values --set bandwidthManager.bbr=false --set bandwidthManager.enabled=false` і перевірте повернення `tc qdisc show dev eth0` до стандартного `mq`/`fq_codel`.'
      ],
      cliTitles: [
        'Параметри Helm для Cilium Native Routing (BGP/Direct) + EDT Bandwidth Manager та BBR',
        'Перевірка нативних маршрутів проти MTU VXLAN/Geneve, черг fq EDT і сокетів із BBR'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium-dbg status` показує `Routing: Network: Native`, `BandwidthManager: EDT with BPF [BBR] [eth0]` та `MTU: 1500` (або `9000` jumbo). `tc -s qdisc show dev eth0` підтверджує заміну `TBF` на `qdisc fq`, а `ss -tinop` усередині просторів імен Pod відображає алгоритм перевантаження `bbr` із рівним `pacing_rate` та зниженим p99 RTT при між-AZ навантаженні.',
      comparisonTable: {
        title: 'Cilium Native Routing проти VXLAN і Geneve + Bandwidth Manager',
        headers: ['Варіант площини даних', 'Витрати заголовка / Wire MTU', 'Вимоги до андерлею', 'Найкращий сценарій'],
        rows: [
          ['`native` (`autoDirectNodeRoutes: true`)', '`0B` (`1500B` / `9000B`)', 'Плоска єдина L2-підмережа між усіма вузлами', 'Одностійкові / плоскі VPC кластери без інкапсуляції'],
          ['`native` + BGP v2', '`0B` (`1500B` / `9000B`)', 'L3 ToR BGP піринг + маршрути `PodCIDR`', 'Корпоративні багатостійкові bare-metal / високошвидкісні фабрики'],
          ['`tunnel: vxlan` (`UDP/8472`)', '`50B` (`1450B` MTU)', 'Лише IP-зв’язність між Node IP', 'Багатопідмережеві / хмарні оверлеї без змін ToR BGP'],
          ['`tunnel: geneve` (`UDP/6081`)', '`62B+` (`1438B` MTU)', 'IP-зв’язність + дозвіл Geneve у SG', 'Міжпідмережевий Cilium **DSR** зі збереженням IP клієнта']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увімкнено `routingMode: native` + `autoDirectNodeRoutes: true` на кластері через дві leaf VLAN (`10.20.1.0/24` і `10.20.2.0/24`), і міжвузловий трафік Pod повністю падає з помилкою `RTNETLINK answers: Network is unreachable` у логах `cilium-agent`',
          causes: [
            '`autoDirectNodeRoutes` намагається встановити `<remote_podCIDR> via <remote_node_IP>` як прямий L2 next-hop — що ядро Linux відхиляє, коли віддалений Node IP належить іншій L3-підмережі!'
          ],
          resolution: [
            'Вимкніть `autoDirectNodeRoutes: false` і впровадьте **Cilium BGP Control Plane v2** із пірингом до комутаторів ToR (або хмарний контролер маршрутів VPC) для маршрутизації `PodCIDR` між L3-підмережами, або перейдіть на `routingMode: tunnel` (`geneve`/`vxlan`).'
          ]
        },
        {
          symptom: 'Обмеження вихідної смуги Pod (`kubernetes.io/egress-bandwidth: "100M"`) за `bandwidthManager.enabled=true` не діють, АБО `cilium-agent` не стартує з помилкою `BBR requires kernel >= 5.18`',
          causes: [
            'Або драйвер фізичного NIC використовує несумісну схему багаточерговості/бонда без кріплення `fq`, АБО ядро хоста старіше за `5.18` (напр., 5.4/5.15 LTS) і не зберігає `bpf_skb_set_tstamp` крізь `netns`, АБО не завантажено модуль ядра `tcp_bbr`.'
          ],
          resolution: [
            'Перевірте `uname -r` (`>= 5.18` для `bbr: true`), виконайте `modprobe tcp_bbr`, підтвердьте `fq` у `tc qdisc show dev <eth>` і вимкніть `bandwidthManager.bbr=false`, якщо вузли лишаються на ядрах `< 5.18`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cilium вимагає `bandwidthManager.enabled=true` (черга `fq` + eBPF EDT), щоб TCP BBR коректно працював для Pod Kubernetes, замість простого налаштування `sysctl net.ipv4.tcp_congestion_control=bbr`?',
          a: 'BBR критично залежить від ядерного pacing сокетів (`SO_MAX_PACING_RATE` / `skb->tstamp`), що виконується дисципліною черги `fq` (Fair Queue) на виході. У нормі при переході пакета з `netns` Pod крізь `veth` у простір імен хоста межі ядра/netfilter і старий шейпер `TBF` стирають або ігнорують мітки pacing Pod! EDT Bandwidth Manager Cilium (на ядрах `>= 5.18`) переносить `skb->tstamp` крізь `veth` безпосередньо в `fq` на фізичному NIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Що ламається миттєво при розгортанні `routingMode: native` + `bpf.masquerade=true` на багатовузловому кластері, якщо забути налаштувати `ipv4NativeRoutingCIDR` на весь супернет `PodCIDR`?',
          a: 'Cilium використовує `ipv4NativeRoutingCIDR` для розрізнення внутрішнього нативно маршрутизованого трафіку кластера (НЕ маскарадувати) і зовнішнього (маскарадувати під Node IP). Пропуск або надто вузьке значення змушує Cilium робити SNAT міжвузлових пакетів Pod-to-Pod на IP вихідного вузла — знищуючи видимість IP джерела й ламаючи перевірку `NetworkPolicy` за ідентичністю!',
          difficulty: 'Principal'
        },
        {
          q: 'Обираючи протокол інкапсуляції в режимі `tunnel` у Cilium, чому архітектор може обрати `Geneve` (`UDP/6081`) замість `VXLAN` (`UDP/8472`)?',
          a: 'Тоді як VXLAN має фіксований `8-байтний` заголовок, що несе лише 24-бітний VNI (`CiliumIdentity`), Geneve надає змінні поля опцій Type-Length-Value (TLV) — даючи змогу Cilium вшивати оригінальні метадані Service VIP/порту, необхідні для Direct Server Return (**DSR**) LoadBalancing крізь інкапсульовані вузли без додаткових переходів NAT.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння qdisc EDT fq pacing і перевірка інваріантів CIDR нативної маршрутизації',
        objectives: [
          'Підтвердити перехід `tc qdisc show` на `fq` при `bandwidthManager.enabled=true`.',
          'Переконатися в `tcpdump`, що `ipv4NativeRoutingCIDR` запобігає міжвузловому SNAT між Pod.'
        ],
        steps: [
          'У 2-вузловій лабораторії Cilium (`routingMode: native`, `ipv4NativeRoutingCIDR: 10.244.0.0/16`, `bandwidthManager.enabled: true`) перевірте `tc -s qdisc show dev eth0` на воркері.',
          'Додайте анотацію `kubernetes.io/egress-bandwidth: "50M"` на Pod, запустіть `iperf3` на Pod вузла 2 і перегляньте `tcpdump` на `eth0`, підтверджуючи чистий трафік без SNAT `src 10.244.1.x -> dst 10.244.2.y` рівно на 50 Mbps без втрат `TBF`.',
          'Перевірте `cilium-dbg bpf nat list`, щоб переконатися у відсутності NAT для внутрішнього трафіку Pod-to-Pod.'
        ]
      }
    },
    {
      title: 'Routing natywny Cilium (auto-direct-node-routes / BGP) vs VXLAN/Geneve + Bandwidth Manager EDT i BBR',
      designBrief: 'Wybieraj czysto między routingiem natywnym Cilium (auto-direct-node-routes w L2 vs BGP w szafach L3) a nakładkami VXLAN/Geneve, pilnuj niezmienników SNAT ipv4NativeRoutingCIDR oraz obniżaj opóźnienia ogonowe przez Bandwidth Manager EDT + TCP BBR.',
      overview: 'Wybór między **routingiem natywnym Cilium** (`routingMode: native`) a **enkapsulacją VXLAN/Geneve** (`routingMode: tunnel`) wyznacza MTU pakietów, zależności od BGP w warstwie underlay, wsparcie DSR i wielogigabitową wydajność. Połącz ten wybór z **Cilium Bandwidth Manager (`EDT` — Earliest Departure Time)** i **TCP BBR**: klasyczne ograniczanie pasma CNI `bandwidth` (`TBF`/`HTB`) blokuje wielordzeniowe CPU na pojedynczym spinlocku qdisc i psuje pacing BBR — podczas gdy Cilium zastępuje `TBF` bezblokadowymi znacznikami czasu eBPF **EDT na kolejkach `fq`**, uruchamiając prawdziwe BBR dla Podów.',
      keyConcepts: [
        {
          term: 'Routing natywny (`autoDirectNodeRoutes` vs BGP w underlay) oraz `ipv4NativeRoutingCIDR`',
          detail: 'W trybie `routingMode: native` pakiety Podów opuszczają kartę NIC hosta **całkowicie bez enkapsulacji** (`0B` narzutu, pełne `1500B`/`9000B` MTU na łączu!). Gdy wszystkie węzły dzielą JEDEN płaski VLAN L2, `autoDirectNodeRoutes: true` sam wpisuje `<remote_podCIDR> via <remote_node_IP>` w Linux FIB. W szafach routowanych L3 lub VPC ustaw `autoDirectNodeRoutes: false` i rozprowadzaj Pod CIDR przez BGP/router chmurowy! Kluczowe: **`ipv4NativeRoutingCIDR`** wskazuje Cilium, który supernet (`10.244.0.0/16`) trasować wprost BEZ SNAT (`MASQUERADE` działa wyłącznie poza tym zakresem CIDR!).'
        },
        {
          term: 'Tryb enkapsulacji (`VXLAN` `UDP/8472` vs `Geneve` `UDP/6081`)',
          detail: '`tunnelProtocol: vxlan` (lub `geneve`) działa nad KAŻDĄ siecią IP bez sąsiedztwa L2 ani tras Podów w ToR BGP — kosztem `50B`/`62B+` narzutu nagłówka (`1450B` wewnętrznego MTU) oraz wymagań odciążania sum kontrolnych UDP. Wybieraj **`Geneve`** zamiast `VXLAN`, gdy uruchamiasz Cilium **DSR (`loadBalancer.mode=dsr`)** przez routowane przeskoki, ponieważ Geneve oferuje rozszerzalne opcje TLV przenoszące metadane klienta/usługi!'
        },
        {
          term: 'Bandwidth Manager **EDT** (Earliest Departure Time) zamiast `TBF`/`HTB`',
          detail: 'Starsza adnotacja Kubernetes `kubernetes.io/egress-bandwidth` wywołuje wtyczkę `bandwidth` (`TBF` — token bucket filter), zmuszając wszystkie rdzenie CPU do walki o jeden globalny spinlock i gromadząc kolejki bufferbloat! **`bandwidthManager.enabled=true`** w Cilium podpina kolejki `fq` (Fair Queue) pod fizyczne karty NIC i wylicza znaczniki czasu wyjścia (`skb->tstamp`) wprost w eBPF `bpf_host` — skalując się bez blokad przy `100G+` z minimalnym buforowaniem.'
        },
        {
          term: 'TCP **BBR** (`enable-bbr: true`) i wymóg jądra `>= 5.18` przy przejściu netns',
          detail: 'TCP **BBR** steruje tempem wysyłania na podstawie realnej przepustowości wąskiego gardła i min-RTT zamiast utraty pakietów — radykalnie obniżając opóźnienia ogonowe na stratnych łączach WAN/między-AZ. Czemu BBR nie działa bez Bandwidth Managera Cilium? Ponieważ przed jądrem `5.18` (oraz przy przejściu `sk_buff` przez `veth` Poda do `eth0` hosta) znaczniki czasu/pacing gniazda były gubione lub kolidowały z `TBF`! Włączenie `bandwidthManager.enabled=true` + `bandwidthManager.bbr=true` (jądro `>= 5.18` dla BBRv1 przez granice przestrzeni nazw) czysto przenosi pacing Poda na `fq` karty `eth0`!'
        }
      ],
      architectureDetails: [
        'Dlaczego błędne `ipv4NativeRoutingCIDR` wywołuje podwójny NAT lub czarne dziury: przy `routingMode: native` i `bpf.masquerade=true`, Cilium MUSI znać cały supernet `PodCIDR` klastra (`ipv4NativeRoutingCIDR: 10.244.0.0/16`) — jeśli zostanie pominięte lub ustawione węziej niż wielopulowe CIDR, Cilium zacznie SNATować ruch Pod-do-Poda między węzłami na IP węzła (psując widoczność źródła i `NetworkPolicy`!) lub odrzuci pakiety bez trasy natywnej.',
        'Pułapka zasięgu L2 dla `autoDirectNodeRoutes: true`: `autoDirectNodeRoutes: true` wpisuje trasy jądra `10.244.2.0/24 via 10.20.2.15` (bezpośredni `via` next-hop). Jeśli Node 1 (`10.20.1.10/24`) i Node 2 (`10.20.2.15/24`) leżą w RÓŻNYCH podsieciach za routerem ToR, jądro odrzuci `via 10.20.2.15` (`Nexthop has invalid gateway`) lub zawiedzie ARP! Używaj `autoDirectNodeRoutes: true` WYŁĄCZNIE na płaskich jednopodsieciowych klastrach; między podsieciami L3 stosuj BGP (`CiliumBGPClusterConfig`) albo `routingMode: tunnel`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przełączaj `routingMode` (`tunnel` <-> `native`) ani nie włączaj `bandwidthManager.bbr=true` w locie na produkcyjnej puli węzłów bez sprawdzenia: (1) jądro Linux >= `5.18` dla BBR (`uname -r`), (2) załadowane moduły `sch_fq` i `tcp_bbr` (`modprobe tcp_bbr`), (3) AWS/Azure Security Groups albo fizyczne zapory ToR dopuszczają nieenkapsulowane `PodCIDR` (native) lub `UDP/8472`/`UDP/6081` (tunnel) ORAZ w chmurze wyłączono source/dest check na instancjach dla trybu natywnego! Zmiana `routingMode` w locie zrywa bieżące tunele między węzłami.',
        'Deterministyczny rollback: wdrażaj zmiany `routingMode` i `bandwidthManager.bbr` na kanarkowych pulach węzłów poprzez drenowanie blue/green. Aby bezpiecznie wycofać `bandwidthManager` / `bbr` bez zmiany Pod CIDR, wykonaj `helm upgrade cilium ... --reuse-values --set bandwidthManager.bbr=false --set bandwidthManager.enabled=false` i potwierdź powrót `tc qdisc show dev eth0` do domyślnego `mq`/`fq_codel`.'
      ],
      cliTitles: [
        'Wartości Helm dla Cilium Native Routing (BGP/Direct) + EDT Bandwidth Manager i BBR',
        'Weryfikacja tras natywnych vs MTU VXLAN/Geneve, kolejek fq EDT i aktywnych gniazd BBR'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium-dbg status` raportuje `Routing: Network: Native`, `BandwidthManager: EDT with BPF [BBR] [eth0]` oraz `MTU: 1500` (lub `9000` jumbo). `tc -s qdisc show dev eth0` potwierdza zastąpienie `TBF` przez `qdisc fq`, a `ss -tinop` wewnątrz przestrzeni nazw Podów wskazuje algorytm przeciążenia `bbr` z płynnym `pacing_rate` i niższym p99 RTT przy zatorach między-AZ.',
      comparisonTable: {
        title: 'Cilium Native Routing vs VXLAN vs Geneve + Bandwidth Manager',
        headers: ['Opcja płaszczyzny danych', 'Narzut nagłówka / Wire MTU', 'Wymaganie wobec warstwy underlay', 'Najlepszy przypadek użycia'],
        rows: [
          ['`native` (`autoDirectNodeRoutes: true`)', '`0B` (`1500B` / `9000B`)', 'Płaska pojedyncza podsieć L2 między wszystkimi węzłami', 'Jednoszafowe / płaskie klastry VPC bez enkapsulacji'],
          ['`native` + BGP v2', '`0B` (`1500B` / `9000B`)', 'Peering L3 ToR BGP + trasy `PodCIDR`', 'Korporacyjne wieloszafowe bare-metal / szybkie fabryki DC'],
          ['`tunnel: vxlan` (`UDP/8472`)', '`50B` (`1450B` MTU)', 'Wyłącznie osiągalność IP między Node IP', 'Wielopodsieciowe / chmurowe nakładki bez zmian ToR BGP'],
          ['`tunnel: geneve` (`UDP/6081`)', '`62B+` (`1438B` MTU)', 'Osiągalność IP + otwarcie Geneve w SG', 'Międzypodsieciowy Cilium **DSR** z zachowaniem IP klienta']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Włączono `routingMode: native` + `autoDirectNodeRoutes: true` w klastrze rozłożonym na dwa leaf VLAN-y (`10.20.1.0/24` i `10.20.2.0/24`), a ruch Pod-do-Poda między węzłami zamiera z błędem `RTNETLINK answers: Network is unreachable` w logach `cilium-agent`',
          causes: [
            '`autoDirectNodeRoutes` próbuje zainstalować `<remote_podCIDR> via <remote_node_IP>` jako bezpośredni L2 next-hop — co jądro Linux odrzuca, gdy zdalny Node IP leży w innej podsieci L3!'
          ],
          resolution: [
            'Wyłącz `autoDirectNodeRoutes: false` i użyj **Cilium BGP Control Plane v2** z peeringiem do przełączników ToR (lub chmurowego kontrolera tras VPC) dla routingu `PodCIDR` ponad L3, albo zmień na `routingMode: tunnel` (`geneve`/`vxlan`).'
          ]
        },
        {
          symptom: 'Limity pasma wychodzącego Poda (`kubernetes.io/egress-bandwidth: "100M"`) przy `bandwidthManager.enabled=true` nie działają, LUB `cilium-agent` odmawia startu z błędem `BBR requires kernel >= 5.18`',
          causes: [
            'Albo sterownik NIC używa niekompatybilnego układu wielokolejkowego/bondu bez podpięcia `fq`, ALBO jądro hosta jest starsze niż `5.18` (np. 5.4/5.15 LTS) bez zachowania `bpf_skb_set_tstamp` między `netns`, ALBO nie załadowano modułu jądra `tcp_bbr`.'
          ],
          resolution: [
            'Sprawdź `uname -r` (`>= 5.18` dla `bbr: true`), załaduj `modprobe tcp_bbr`, potwierdź `fq` w `tc qdisc show dev <eth>` i wyłącz `bandwidthManager.bbr=false` na starszych jądrach `< 5.18`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cilium wymaga `bandwidthManager.enabled=true` (kolejki `fq` + eBPF EDT), aby TCP BBR działał poprawnie dla Podów Kubernetes, zamiast samego `sysctl net.ipv4.tcp_congestion_control=bbr`?',
          a: 'BBR opiera się na jądrowym pacingu gniazd (`SO_MAX_PACING_RATE` / `skb->tstamp`) realizowanym przez kolejkę `fq` (Fair Queue) na wyjściu. Standardowo, gdy pakiet przechodzi z `netns` Poda przez `veth` do przestrzeni hosta, granice jądra/netfilter i stary shaper `TBF` kasują lub ignorują znaczniki pacingu Poda! EDT Bandwidth Manager Cilium (na jądrach `>= 5.18`) przenosi `skb->tstamp` przez granicę `veth` prosto do kolejki `fq` fizycznej karty NIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Co psuje się natychmiast po wdrożeniu `routingMode: native` + `bpf.masquerade=true` na wielowęzłowym klastrze, jeśli zapomnisz ustawić `ipv4NativeRoutingCIDR` na cały supernet `PodCIDR`?',
          a: 'Cilium korzysta z `ipv4NativeRoutingCIDR`, aby odróżnić wewnętrzny ruch klastra trasowany natywnie (NIE maskaraduj) od ruchu zewnętrznego (maskaraduj na Node IP). Pominięcie lub zbyt wąski zakres zmusza Cilium do wykonywania SNAT pakietów Pod-do-Poda między węzłami na IP węzła źródłowego — niszcząc widoczność źródłowego IP i łamiąc ocenę `NetworkPolicy`!',
          difficulty: 'Principal'
        },
        {
          q: 'Wybierając protokół enkapsulacji w trybie `tunnel` Cilium, dlaczego architekt miałby wybrać `Geneve` (`UDP/6081`) zamiast `VXLAN` (`UDP/8472`)?',
          a: 'Podczas gdy VXLAN ma sztywny `8-bajtowy` nagłówek niosący tylko 24-bitowy VNI (`CiliumIdentity`), Geneve oferuje zmienne pola opcji Type-Length-Value (TLV) — pozwalając Cilium zaszywać oryginalne metadane Service VIP/portu potrzebne do Direct Server Return (**DSR**) LoadBalancing między enkapsulowanymi węzłami bez dodatkowych przeskoków NAT.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: porównanie kolejkowania EDT fq i weryfikacja niezmienników CIDR routingu natywnego',
        objectives: [
          'Zweryfikować przełączenie `tc qdisc show` na `fq` przy `bandwidthManager.enabled=true`.',
          'Potwierdzić w `tcpdump`, że `ipv4NativeRoutingCIDR` zapobiega międzywęzłowemu SNAT między Podami.'
        ],
        steps: [
          'W 2-węzłowym labie Cilium (`routingMode: native`, `ipv4NativeRoutingCIDR: 10.244.0.0/16`, `bandwidthManager.enabled: true`) sprawdź `tc -s qdisc show dev eth0` na węźle roboczym.',
          'Dodaj adnotację `kubernetes.io/egress-bandwidth: "50M"` do Poda, uruchom `iperf3` do Poda na węźle 2 i potwierdź w `tcpdump` na `eth0` brak SNAT (`src 10.244.1.x -> dst 10.244.2.y`) przy stabilnym 50 Mbps bez strat `TBF`.',
          'Sprawdź `cilium-dbg bpf nat list`, aby potwierdzić brak translacji NAT dla wewnętrznego ruchu Pod-do-Poda.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 23: cn-calico-bgp-rr-typha-ipam
  // =========================================================================
  regTopic(
    'cn-calico-bgp-rr-typha-ipam',
    {
      title: 'Масштабування Calico BIRD BGP, кластери Route Reflector, Typha fan-out і позичання блоків IPPool',
      designBrief: 'Масштабуйте Project Calico понад 100+ вузлів, замінивши повну сітку N*(N-1)/2 BIRD на резервовані кластери Route Reflector, розгорнувши Typha для захисту kube-apiserver/etcd і налаштувавши blockSize/strictAffinity в IPPool проти роздування /32 маршрутів на ToR.',
      overview: 'З коробки Project Calico будує повну сітку iBGP (`nodeToNodeMeshEnabled: true`) через **BIRD** у кожному Pod `calico-node` і підключає агента **Felix** кожного вузла напряму до `kube-apiserver`. Після ~50–100 вузлів спрацьовують дві стіни масштабування одночасно: (1) кількість BGP-сесій вибухає як $N(N-1)/2$ (`49,500` TCP-з’єднань на 1 000 вузлах!), а (2) `kube-apiserver` / `etcd` задихаються під сотнями дубльованих потоків спостереження `Felix`! Заміна повної сітки на резервовані **BGP Route Reflectors**, розгортання проксі **Typha** (`1` Typha на `~100–200` вузлів) та дотримання `blockSize`/`strictAffinity` в **IPAM** Calico тримають багатотисячні фабрики швидкими й передбачуваними.',
      keyConcepts: [
        {
          term: 'Стіна повної сітки BIRD ($N(N-1)/2$) та Route Reflector (`routeReflectorClusterID`)',
          detail: 'При типовому `nodeToNodeMeshEnabled: true` `100` вузлів тримають `4,950` iBGP-сесій; `500` вузлів — уже `124,750`! Вимкнення `nodeToNodeMeshEnabled: false` та призначення 2–3 вузлів у різних AZ/доменах відмов із `spec.bgp.routeReflectorClusterID: 244.0.0.1` і міткою `route-reflector: "true"` згортає сесії до `O(N * RR_count)`. Задавайте **однаковий `clusterID`** резервованим RR одного рівня, щоб працювало запобігання петлям (`CLUSTER_LIST` / `ORIGINATOR_ID`) без єдиної точки відмови!'
        },
        {
          term: 'Проксі розсилки **Typha** у Calico (`felix -> typha -> kube-apiserver`)',
          detail: 'Кожен Pod `calico-node` запускає `Felix`, що слухає `Pods`, `Nodes`, `Endpoints` і `NetworkPolicies`. Понад `50` вузлів `N` незалежних підписок API множать кожен rollout Pod на `N` навантажень для `etcd`! **Typha** (Deployment `calico-typha`, мінімум `3` репліки для HA) тримає ОДИН watch-потік на Typha до `kube-apiserver`, дедуплікує/стискає події та роздає дельти на `~100–200` клієнтів `Felix` на Pod — ріжучи CPU API-сервера більш ніж на `80%`!'
        },
        {
          term: 'Calico IPAM `IPPool` `blockSize` (`/26`) і компроміс позичання `strictAffinity`',
          detail: 'Calico нарізає `IPPool` (`10.244.0.0/16`) на невеликі блоки **`blockSize: 26`** (`64` IP), які динамічно прив’язуються як `IPAMBlock` до вузлів. Типово (`strictAffinity: false`), коли вузол заповнює свій `/26`, він **позичає окремі `/32` IP** із блоку іншого вузла — максимізуючи щільність пакування ціною впорскування хостових маршрутів `/32` у BIRD і BGP-таблиці ToR! Увімкнення **`strictAffinity: true`** забороняє позичання (змушуючи вузол брати новий цілий `/26`), захищаючи ємність FIB комутаторів ToR!'
        },
        {
          term: 'Пайплайн рендерингу `confd` + `bird` / `bird6` на кожному вузлі',
          detail: 'Усередині кожного контейнера `calico-node` демон `confd` відстежує об’єкти `BGPConfiguration`, `BGPPeer` і `IPAMBlock`, динамічно генерує `/etc/calico/confd/config/bird.cfg` і сигналізує `bird` оновити BGP-пірів та маршрути ядра Linux (`proto bird`) без перезапуску `calico-node`.'
        }
      ],
      architectureDetails: [
        'Безпечний порядок міграції (`Повна сітка -> Route Reflectors -> Вимкнення сітки`): НІКОЛИ не ставте `nodeToNodeMeshEnabled: false` ДО розгортання та перевірки `Established` BGP-сесій на ВСІХ вузлах до нових Route Reflectors! Правильна послідовність без даунтайму: (1) промаркуйте 3 виділені вузли в різних стійках/AZ із `routeReflectorClusterID` і міткою `route-reflector=true`; (2) застосуйте селектори `BGPPeer` для пірингу всіх звичайних вузлів (`!has(route-reflector)`) із `route-reflector == "true"` І пірингу RR між собою (`route-reflector == "true"`); (3) переконайтеся в `calicoctl node status`, що всі RR-сесії `Established`; (4) перемкніть `nodeToNodeMeshEnabled: false`.',
        'Захист HA Typha від шторму перепідключень: завжди тримайте мінімум `3` репліки `calico-typha` у різних зонах із `PodDisruptionBudget` (`minAvailable: 2`) та узгодженим `TYPHA_MAXCONNECTIONSLOWERLIMIT`; якщо всі репліки Typha впадуть одночасно, `Felix` відключається й чекає відновлення Typha (зупиняючи оновлення нових політик/ендпоїнтів — поточна площина даних працює до рестарту!).',
        'Передумови та попередження про операційний ризик: призначення воркерних вузлів із важким прикладним навантаженням як Route Reflectors загрожує падінням BGP за hold-timer (`90s`), якщо «галасливі сусіди» вичерпають CPU вузла! Виносьте Route Reflectors на інфраструктурні/control-plane вузли або задавайте `calico-node` гарантований QoS CPU. Крім того, змінити `blockSize` на наявному `IPPool` на місці неможливо — створюйте новий `IPPool` (`disabled: true` на старому пулі для плавного переходу нових Pod) замість видалення активного `IPPool`!',
        'Детермінований відкат: експортуйте попередні `BGPConfiguration` і `BGPPeer` у YAML (`calicoctl get bgpconfig,bgppeer -o yaml > bgp-pre.yaml`). Якщо після вимкнення сітки збіжність Route Reflector зависла, негайно поверніть `nodeToNodeMeshEnabled: true` (`calicoctl apply -f bgp-pre.yaml`), миттєво відновивши прямі сесії BIRD між вузлами зі збереженням чинних маршрутів.'
      ],
      cliTitles: [
        'Кластер Calico BGP Route Reflector, вимкнення повної сітки та строгий IPPool',
        'Аудит сесій BIRD, з’єднань Typha та афінності/позичання блоків IPAM'
      ],
      expected: 'Simulated evidence (offline lab model): `calicoctl node status` на воркерах показує `2–3` сесії iBGP у стані `Established` виключно до `rr-node-01/02/03` (`Node-to-Node Mesh: Disabled`), `ip route show proto bird` виводить акуратні блоки `/26` без розсипу позичених `/32` (`strictAffinity: true`), а логи `calico-typha` підтверджують рівномірний розподіл клієнтів Felix (~100 на Typha Pod) зі стабільно низьким CPU `kube-apiserver`.',
      comparisonTable: {
        title: 'Архітектурні рішення масштабування Control Plane та IPAM у Calico',
        headers: ['Компонент / параметр', 'Малий кластер (<50 вузлів)', 'Великий кластер (100–3 000+ вузлів)', 'Головний ризик без налаштування'],
        rows: [
          ['Топологія BGP', '`nodeToNodeMeshEnabled: true`', '`false` + кластер із 3 RR (`routeReflectorClusterID`)', 'Крах CPU TCP/BIRD через $N(N-1)/2$'],
          ['Роздача з Datastore', 'Прямо `Felix -> API Server`', '3+ репліки `calico-typha` (пропорція `1:150`)', 'OOM і затримки watch у `kube-apiserver` / `etcd`'],
          ['IPAM `strictAffinity`', '`false` (позичання дозволено)', '`true` (суворий блок `/26` на вузол)', 'Тисячі `/32` маршрутів переповнюють FIB на ToR'],
          ['`blockSize`', '`/26` (`64` IP/блок)', '`/25` або `/26` під `maxPods`', 'Надто великий (`/23`) марнує IP; `/28` дає часту фрагментацію']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер переводить `nodeToNodeMeshEnabled: false` для зниження CPU BIRD на 200-вузловому кластері, і міжвузловий трафік Pod миттєво зникає по всьому кластеру',
          causes: [
            'Ресурси `BGPPeer` для пірингу вузлів із Route Reflectors (або `routeReflectorClusterID` на вузлах RR) не було створено чи не перевірено у стані `Established` ПЕРЕД вимкненням повної сітки!'
          ],
          resolution: [
            'Негайно поверніть `nodeToNodeMeshEnabled: true` у `BGPConfiguration` `default` для відновлення зв’язності, розгорніть та перевірте `Established` для `rr-full-mesh` + `peer-to-route-reflectors` у `calicoctl node status`, і лише потім вимкніть сітку.'
          ]
        },
        {
          symptom: 'Комутатори ToR у пірингу з Calico підіймають тривоги `BGP max-prefix`, хоча в кластері лише 120 вузлів (очікувалось `120` блоків `/26`, але ToR отримав `1,800` маршрутів)',
          causes: [
            '`IPPool` працював зі `strictAffinity: false`, і щільні вузли, вичерпавши свої `/26`, позичали окремі `/32` IP з чужих блоків — анонсуючи сотні `/32` хостових маршрутів через BGP!'
          ],
          resolution: [
            'Перегляньте позичені блоки через `calicoctl ipam show --show-blocks`; увімкніть `strictAffinity: true` на `IPPool` (і/або задайте достатній `blockSize` під `maxPods` вузлів) та поставте агрегацію/фільтри префіксів на ToR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо Calico розгортає **Typha** між `Felix` і сервером API Kubernetes понад ~50–100 вузлів, навіть коли BGP Route Reflectors уже працюють?',
          a: 'BGP Route Reflectors масштабують лише **маршрутну** площину керування (обмін PodCIDR у `BIRD`). Проте кожен `calico-node` усе одно запускає `Felix`, що підписаний на `Pods`, `Endpoints` та `NetworkPolicies` — на 500 вузлах 500 окремих watch-потоків `Felix` б’ють по `kube-apiserver` і `etcd` при кожній ротації Pod. Typha тримає одне спільне підключення на репліку, кешує й дедуплікує стан і розсилає дельти сотням агентів `Felix`.',
          difficulty: 'Principal'
        },
        {
          q: 'У дизайні Calico Route Reflector коли два Route Reflectors мають ділити **однаковий** `routeReflectorClusterID`, а коли мати **різні** ID кластера?',
          a: 'Резервовані Route Reflectors, що обслуговують **один і той самий рівень/кластер**, повинні ділити однаковий `routeReflectorClusterID` (`244.0.0.1`): кожен RR відкидає маршрути від сусіднього RR із власним `CLUSTER_ID`, економлячи пам’ять, поки клієнти підключені до обох RR для HA. **Різні** `clusterID` застосовують лише в ієрархічних багаторівневих схемах, де Tier-1 RR мають відбивати маршрути вниз до Tier-2 RR.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому операційний компроміс між `strictAffinity: false` і `strictAffinity: true` у `IPPool` Calico?',
          a: '`strictAffinity: false` дозволяє переповненому вузлу позичати вільні `/32` IP з чужих `/26` блоків, не марнуючи адресний простір — ціною впорскування `/32` хостових маршрутів у BGP (`ip route show proto bird`), які роздувають FIB на ToR. `strictAffinity: true` обмежує вузол лише власними блоками, тримаючи таблиці маршрутизації чистими на рівні `/26`, але вимагаючи запасу вільних блоків у супернеті.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: безпечна міграція сітки Calico BIRD на Route Reflectors та аудит блоків IPAM',
        objectives: [
          'Виконати безперебійну послідовність (`мітки RR -> BGPPeer -> перевірка Established -> вимкнення сітки`).',
          'Проаналізувати `calicoctl ipam show --show-blocks` і `ip route show proto bird`.'
        ],
        steps: [
          'У 3+ вузловій лабораторії kind/VM із Calico зафіксуйте `calicoctl node status`, що показує `N-1` пірів `node-to-node mesh`.',
          'Позначте `node-1` та `node-2` як Route Reflectors (`routeReflectorClusterID: 244.0.0.1`), застосуйте два селектори `BGPPeer` і перевірте, що `calicoctl node status` показує `Established` до RR.',
          'Перемкніть `nodeToNodeMeshEnabled: false`, переконайтеся у нульових втратах ping між Pod різних вузлів та виконайте `calicoctl ipam show --show-blocks`.'
        ]
      }
    },
    {
      title: 'Skalowanie Calico BIRD BGP, klastry Route Reflector, Typha fan-out i pożyczanie bloków IPPool',
      designBrief: 'Skaluj Project Calico powyżej 100+ węzłów przez zastąpienie pełnej siatki N*(N-1)/2 BIRD redundantnymi klastrami Route Reflector, wdrożenie Typha w celu ochrony kube-apiserver/etcd oraz dobór blockSize/strictAffinity w IPPool przeciw rozrostowi tras /32 na ToR.',
      overview: 'Domyślnie Project Calico tworzy pełną siatkę iBGP (`nodeToNodeMeshEnabled: true`) przez **BIRD** w każdym Podzie `calico-node` i łączy agenta **Felix** każdego węzła bezpośrednio z `kube-apiserver`. Powyżej ~50–100 węzłów pojawiają się naraz dwie ściany skalowania: (1) sesje BGP rosną jak $N(N-1)/2$ (`49,500` połączeń TCP przy 1000 węzłach!), a (2) `kube-apiserver` / `etcd` dławią się pod setkami powielonych strumieni obserwacyjnych `Felix`! Zastąpienie pełnej siatki redundantnymi **BGP Route Reflectors**, wdrożenie proxy **Typha** (`1` Typha na `~100–200` węzłów) i rygorystyczne `blockSize`/`strictAffinity` w **IPAM** Calico utrzymują wielotysięczne klastry w stabilności.',
      keyConcepts: [
        {
          term: 'Bariera pełnej siatki BIRD ($N(N-1)/2$) i Route Reflector (`routeReflectorClusterID`)',
          detail: 'Przy domyślnym `nodeToNodeMeshEnabled: true` `100` węzłów utrzymuje `4,950` sesji iBGP; `500` węzłów to już `124,750`! Wyłączenie `nodeToNodeMeshEnabled: false` i wyznaczenie 2–3 węzłów w różnych AZ/domenach awarii z `spec.bgp.routeReflectorClusterID: 244.0.0.1` oraz etykietą `route-reflector: "true"` redukuje sesje do `O(N * RR_count)`. Nadaj **ten sam `clusterID`** redundantnym RR na tym samym poziomie, by poprawnie działało unikanie pętli (`CLUSTER_LIST` / `ORIGINATOR_ID`) bez pojedynczego punktu awarii!'
        },
        {
          term: 'Proxy dystrybucji **Typha** w Calico (`felix -> typha -> kube-apiserver`)',
          detail: 'Każdy Pod `calico-node` uruchamia `Felix` obserwujący `Pods`, `Nodes`, `Endpoints` i `NetworkPolicies`. Powyżej `50` węzłów `N` równoległych subskrypcji API mnoży każde przeładowanie Poda przez `N` w obciążeniu `etcd`! **Typha** (Deployment `calico-typha`, minimum `3` repliki dla HA) utrzymuje JEDEN watch na replikę Typha wobec `kube-apiserver`, deduplikuje/kompresuje zdarzenia i rozsyła delty do `~100–200` klientów `Felix` na Pod — tnąc zużycie CPU serwera API o `>80%`!'
        },
        {
          term: 'Calico IPAM `IPPool` `blockSize` (`/26`) i kompromis pożyczania `strictAffinity`',
          detail: 'Calico dzieli `IPPool` (`10.244.0.0/16`) na małe bloki **`blockSize: 26`** (`64` IP) przydzielane dynamicznie jako `IPAMBlock` do węzłów. Domyślnie (`strictAffinity: false`), gdy węzeł zapełni swoje `/26`, **pożycza pojedyncze `/32` IP** z bloku innego węzła — maksymalizując wykorzystanie adresów kosztem wstrzykiwania tras hosta `/32` do BIRD i tablic BGP ToR! Ustawienie **`strictAffinity: true`** zabrania pożyczania (wymuszając pobranie pełnego nowego bloku `/26`), chroniąc pojemność FIB przełączników ToR!'
        },
        {
          term: 'Potok generowania konfiguracji `confd` + `bird` / `bird6` per węzeł',
          detail: 'Wewnątrz każdego kontenera `calico-node` demon `confd` obserwuje zasoby `BGPConfiguration`, `BGPPeer` oraz `IPAMBlock`, dynamicznie generuje `/etc/calico/confd/config/bird.cfg` i sygnalizuje `bird`, aby zaktualizował sąsiadów BGP i trasy jądra Linux (`proto bird`) bez restartu `calico-node`.'
        }
      ],
      architectureDetails: [
        'Bezpieczna kolejność migracji (`Pełna siatka -> Route Reflectors -> Wyłączenie siatki`): NIGDY nie ustawiaj `nodeToNodeMeshEnabled: false` PRZED wdrożeniem i potwierdzeniem sesji BGP w stanie `Established` na WSZYSTKICH węzłach do nowych Route Reflectors! Poprawna bezprzerwowa kolejność: (1) oznacz 3 wydzielone węzły w różnych szafach/AZ przez `routeReflectorClusterID` i etykietę `route-reflector=true`; (2) zastosuj reguły `BGPPeer` łączące zwykłe węzły (`!has(route-reflector)`) z `route-reflector == "true"` ORAZ spinające RR między sobą (`route-reflector == "true"`); (3) sprawdź w `calicoctl node status`, że wszystkie sesje RR są `Established`; (4) zmień `nodeToNodeMeshEnabled: false`.',
        'Ochrona HA Typha przed burzą ponownych połączeń: zawsze uruchamiaj minimum `3` repliki `calico-typha` w osobnych strefach z `PodDisruptionBudget` (`minAvailable: 2`) oraz dobrze dobranym `TYPHA_MAXCONNECTIONSLOWERLIMIT`; jeśli wszystkie repliki Typha znikną naraz, `Felix` rozłącza się i czeka na powrót Typha (zatrzymując aktualizacje nowych polityk/endpointów — bieżąca płaszczyzna danych działa do restartu!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wyznaczanie węzłów roboczych obciążonych ciężkimi aplikacjami na Route Reflectors grozi zrywaniem sesji BGP na hold-timerze (`90s`), gdy hałaśliwy sąsiad wysyci CPU węzła! Izoluj Route Reflectors na dedykowanych węzłach infrastruktury/sterowania lub nadaj `calico-node` gwarantowane QoS CPU. Ponadto zmiana `blockSize` w istniejącym `IPPool` jest niedozwolona w miejscu — utwórz nowy `IPPool` (`disabled: true` na starym, by nowe Pody migrowały płynnie) zamiast kasowania aktywnej puli!',
        'Deterministyczny rollback: wyeksportuj wcześniejsze `BGPConfiguration` i `BGPPeer` do YAML (`calicoctl get bgpconfig,bgppeer -o yaml > bgp-pre.yaml`). Jeśli po wyłączeniu pełnej siatki zbieżność Route Reflector utknie, natychmiast przywróć `nodeToNodeMeshEnabled: true` (`calicoctl apply -f bgp-pre.yaml`), błyskawicznie wznawiając bezpośrednie sesje BIRD między węzłami przy zachowaniu działających tras.'
      ],
      cliTitles: [
        'Klaster Calico BGP Route Reflector, wyłączenie pełnej siatki i ścisły IPPool',
        'Audyt sesji BIRD, połączeń Typha oraz powinowactwa/pożyczania bloków IPAM'
      ],
      expected: 'Simulated evidence (offline lab model): `calicoctl node status` na węzłach roboczych pokazuje `2–3` sesje iBGP w stanie `Established` wyłącznie z `rr-node-01/02/03` (`Node-to-Node Mesh: Disabled`), `ip route show proto bird` wypisuje czyste bloki `/26` bez rozproszonych pożyczonych `/32` (`strictAffinity: true`), a logi `calico-typha` wykazują zrównoważoną liczbę klientów Felix (~100 na Pod Typha) utrzymującą płaskie CPU `kube-apiserver`.',
      comparisonTable: {
        title: 'Wybory architektoniczne skalowania Control Plane i IPAM w Calico',
        headers: ['Komponent / parametr', 'Mały klaster (<50 węzłów)', 'Duży klaster korporacyjny (100–3000+ węzłów)', 'Główne ryzyko przy braku strojenia'],
        rows: [
          ['Topologia BGP', '`nodeToNodeMeshEnabled: true`', '`false` + klaster 3 RR (`routeReflectorClusterID`)', 'Załamanie CPU TCP/BIRD przez $N(N-1)/2$'],
          ['Dystrybucja z Datastore', 'Bezpośrednio `Felix -> API Server`', '3+ repliki `calico-typha` (proporcja `1:150`)', 'OOM i opóźnienia watch w `kube-apiserver` / `etcd`'],
          ['IPAM `strictAffinity`', '`false` (pożyczanie włączone)', '`true` (ścisły blok `/26` na węzeł)', 'Tysiące tras hostów `/32` zatykają FIB przełączników ToR'],
          ['`blockSize`', '`/26` (`64` IP/blok)', '`/25` lub `/26` dobrane pod `maxPods`', 'Za duży (`/23`) marnuje IP; `/28` powoduje rotację bloków']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier ustawia `nodeToNodeMeshEnabled: false`, aby obniżyć CPU BIRD w 200-węzłowym klastrze, i ruch Pod-do-Poda między węzłami natychmiast zamiera w całym klastrze',
          causes: [
            'Zasoby `BGPPeer` łączące węzły z Route Reflectors (lub `routeReflectorClusterID` na węzłach RR) nie zostały utworzone albo sprawdzone w stanie `Established` PRZED wyłączeniem pełnej siatki!'
          ],
          resolution: [
            'Natychmiast przywróć `nodeToNodeMeshEnabled: true` w `BGPConfiguration` `default` dla odzyskania łączności, wdróż i sprawdź stan `Established` dla `rr-full-mesh` + `peer-to-route-reflectors` w `calicoctl node status`, a dopiero potem wyłącz pełną siatkę.'
          ]
        },
        {
          symptom: 'Przełączniki ToR zestawione z Calico zgłaszają alarmy `BGP max-prefix`, mimo że działa tylko 120 węzłów (oczekiwano `120` bloków `/26`, lecz ToR dostaje `1,800` tras)',
          causes: [
            '`IPPool` działał z `strictAffinity: false`, a gęste węzły po wyczerpaniu własnych `/26` pożyczały pojedyncze `/32` IP z bloków innych węzłów — rozgłaszając setki tras hostów `/32` przez BGP!'
          ],
          resolution: [
            'Sprawdź pożyczone bloki przez `calicoctl ipam show --show-blocks`; ustaw `strictAffinity: true` na `IPPool` (i/lub dobierz większy `blockSize` dla `maxPods` węzłów) oraz dodaj agregację/filtry prefiksów BGP na ToR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Calico wdraża **Typha** pomiędzy `Felix` a serwerem API Kubernetes powyżej ~50–100 węzłów, nawet gdy działają już BGP Route Reflectors?',
          a: 'BGP Route Reflectors skalują wyłącznie płaszczyznę sterowania **routingiem** (wymianę PodCIDR przez `BIRD`). Każdy `calico-node` nadal uruchamia `Felix` obserwujący zasoby `Pods`, `Endpoints` i `NetworkPolicies` — przy 500 węzłach 500 niezależnych strumieni watch `Felix` zalewa `kube-apiserver` i `etcd` przy każdej zmianie Poda. Typha utrzymuje jedno wspólne połączenie na replikę, buforuje/deduplikuje stan i rozsyła delty do setek agentów `Felix`.',
          difficulty: 'Principal'
        },
        {
          q: 'W architekturze Calico Route Reflector kiedy dwa Route Reflectory powinny dzielić ten **sam** `routeReflectorClusterID`, a kiedy mieć **różne** ID klastra?',
          a: 'Redundantne Route Reflectory obsługujące **dokładnie ten sam poziom/klaster** powinny współdzielić ten sam `routeReflectorClusterID` (`244.0.0.1`): każdy RR odrzuca trasy od sąsiedniego RR niosące jego własny `CLUSTER_ID`, oszczędzając pamięć, podczas gdy klienci łączą się z oboma RR dla HA. **Różne** `clusterID` stosuje się wyłącznie w hierarchicznych układach wielopoziomowych, gdzie Tier-1 RR muszą odbijać trasy w dół do Tier-2 RR.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest kompromis operacyjny między `strictAffinity: false` a `strictAffinity: true` w puli `IPPool` Calico?',
          a: '`strictAffinity: false` pozwala pełnemu węzłowi pożyczać wolne `/32` IP ze zdalnych bloków `/26`, aby nie marnować przestrzeni adresowej — kosztem wstrzykiwania tras hostów `/32` do BGP (`ip route show proto bird`), które powiększają FIB na ToR. `strictAffinity: true` ogranicza węzły wyłącznie do całych własnych bloków, zachowując czyste tablice routingu w rozmiarze `/26` kosztem potrzeby dodatkowych wolnych bloków w supernecie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: bezpieczna migracja siatki Calico BIRD na Route Reflectors i audyt bloków IPAM',
        objectives: [
          'Przeprowadzić bezprzerwową sekwencję (`etykiety RR -> BGPPeer -> weryfikacja Established -> wyłączenie siatki`).',
          'Zbadać `calicoctl ipam show --show-blocks` oraz `ip route show proto bird`.'
        ],
        steps: [
          'W 3+ węzłowym labie kind/VM z Calico sprawdź `calicoctl node status` pokazujący `N-1` sąsiadów `node-to-node mesh`.',
          'Oznacz `node-1` i `node-2` jako Route Reflectory (`routeReflectorClusterID: 244.0.0.1`), zastosuj dwa selektory `BGPPeer` i potwierdź w `calicoctl node status` stan `Established` do RR.',
          'Przełącz `nodeToNodeMeshEnabled: false`, zweryfikuj zero strat ping między Podami na różnych węzłach i uruchom `calicoctl ipam show --show-blocks`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 24: cn-calico-ipip-vxlan-policy-tshoot
  // =========================================================================
  regTopic(
    'cn-calico-ipip-vxlan-policy-tshoot',
    {
      title: 'Calico CrossSubnet IPIP проти VXLAN, баги контрольних сум NIC, MTU tunl0/vxlan.calico і тріаж calicoctl',
      designBrief: 'Обирайте між Calico CrossSubnet IPIP (20B витрат) та VXLAN (50B витрат) з урахуванням обмежень хмар і обладнання, лікуйте скидання контрольних сум NIC tx-udp_tnl-segmentation, узгоджуйте MTU tunl0/vxlan.calico і проводьте тріаж політик Felix через calicoctl.',
      overview: 'Коли воркерні вузли рознесено по різних L3-підмережах без ToR BGP для Pod (наприклад, між-AZ AWS VPC, Azure VNets або багато-VLAN стійки), Calico переходить на **оверлей-інкапсуляцію (`IPIP` проти `VXLAN`)** — найкраще в режимі **`CrossSubnet`**, щоб сусідні в одній підмережі вузли далі обмінювалися трафіком напряму! Та три підступні інфраструктурні пастки викликають тихі чорні діри в оверлеях Calico: (1) **блокування IP Protocol 4 (`IPIP`) в Azure / жорстких екранах**, (2) **баги розвантаження контрольних сум тунелів у драйверах NIC** (`tx-checksum-ip-generic` / `tx-udp_tnl-segmentation`), що мовчки нищать кадри на прийомі, та (3) **розбіжність MTU `tunl0` (`1480B`) / `vxlan.calico` (`1450B`)** з інтерфейсами `eth0` у старих Pod.',
      keyConcepts: [
        {
          term: 'Механіка режиму `CrossSubnet` (`IPIP` проти `VXLAN`)',
          detail: 'Режим `ipipMode: Always` або `vxlanMode: Always` даремно тунелює 100% міжвузлового трафіку навіть у межах одного VLAN однієї стійки! **`CrossSubnet`** перевіряє основну підмережу віддаленого вузла: вузли в одній підмережі шлють трафік Pod **неінкапсульованим напряму через `eth0`** (`0B` витрат), тоді як міжпідмережеві / між-AZ потоки автоматично йдуть крізь **`tunl0`** (`IPIP`, IP Protocol `4`, `20B` зовнішній IP-заголовок) або **`vxlan.calico`** (`VXLAN`, `UDP/4789`, `50B` заголовок).'
        },
        {
          term: 'Хмарні й безпекові обмеження `IPIP` (Proto 4) проти `VXLAN` (`UDP/4789`)',
          detail: '`IPIP` (`20B` витрат -> `1480B` MTU на `1500B` андерлеї) легший за `VXLAN` (`50B` -> `1450B`), **ОДНАК**: мережі Microsoft Azure VNet повністю відкидають IP Protocol `4` (`IPIP`), а AWS Security Groups вимагають окремого дозволу для протоколу `4` (тоді як `UDP/4789` працює без проблем!). До того ж `VXLAN` взагалі не потребує BGP (Calico Felix сам програмує записи VXLAN FDB/ARP без `BIRD`), що робить `vxlanMode: CrossSubnet` найнадійнішим міжхмарним стандартом.'
        },
        {
          term: 'Баги розвантаження контрольних сум NIC (`tx-udp_tnl-segmentation` / `rx-checksum`)',
          detail: 'Деякі старіші ядра Linux і драйвери NIC (`ixgbe`, `i40e`, `mlx5`, `vmxnet3`, `virtio_net`) хибно обчислюють внутрішні/зовнішні контрольні суми чи сегментацію TSO для пакетів VXLAN/IPIP — через що `tcpdump` на відправнику бачить вихідні пакети, а отримувач мовчки скидає їх із `InCsumErrors` (`nstat -az`) або помилками контрольних сум! Рішення: перевірити `ethtool -k` (`tx-udp_tnl-segmentation`, `tx-udp_tnl-csum-segmentation`) і вимкнути дефектний тунельний offload або ввімкнути у `FelixConfiguration` Calico параметр `FeatureDetectOverride: ChecksumOffloadBroken=true`.'
        },
        {
          term: 'Узгодження MTU (`veth_mtu` / `Installation` `mtu`) і логування політик у `calicoctl`',
          detail: 'Calico автовизначає MTU або фіксує явний `FELIX_VXLANMTU` / `veth_mtu` (`1450` для VXLAN на `1500`, `1480` для IPIP на `1500`, `8950` на `9000` jumbo). Важливо: запущений ДО зміни MTU Pod зберігає свій старий `eth0` MTU (`1500`) до перезапуску — ловлячи чорні діри PMTUD лише на старих Pod! Для налагодження політик тимчасово ставте правило `Log` перед `Deny` у `NetworkPolicy`/`GlobalNetworkPolicy`, щоб Felix писав точні збіги в syslog (`calico-packet: ...`) разом із перевіркою через `calicoctl`.'
        }
      ],
      architectureDetails: [
        'Інспекція пакетів крізь `tunl0` проти `vxlan.calico`: на вузлах `IPIP` `ip route show` показує `<remote_block> via <remote_node_IP> dev tunl0 onlink`, а `tcpdump -ni eth0 proto 4` ловить зовнішні заголовки IP-in-IP (`src Node1 -> dst Node2`, всередині `Pod1 -> Pod2`). На вузлах `VXLAN` `ip route` вказує `dev vxlan.calico onlink` із записами MAC у `bridge fdb show dev vxlan.calico`, які видно в `tcpdump -ni eth0 udp port 4789`. Також стежте за `rp_filter`: **`tunl0`** і **`eth0`** НЕ ПОВИННІ працювати у строгому `rp_filter=1` (пам’ятайте ядерну формулу `max(conf.all, conf.<iface>)`!).',
        'Чому перехід з `Always` на `CrossSubnet` економить 30% CPU на однопідмережевих кластерах: при `vxlanMode: Always` кожен пакет Pod-to-Pod іде через `veth` -> IP-стек ядра -> інкапсуляцію `vxlan.calico` -> `eth0` (що вимикає розподіл внутрішніх потоків через RSS на старих NIC!). Перехід на `CrossSubnet` прибирає інкапсуляцію всередині одного VLAN при повному збереженні політик безпеки.',
        'Передумови та попередження про операційний ризик: перемикання активного `IPPool` з `ipipMode` на `vxlanMode` (або зміна `mtu` з `1500` на `1450`) короткочасно обриває активні міжвузлові TCP-сесії під час перебудови маршрутів `tunl0` -> `vxlan.calico` у `Felix` — І наявні Pod тримають старий MTU `veth` аж до планового перезапуску! Також виконуйте `ethtool -K eth0 tx-udp_tnl-segmentation off` ЛИШЕ у вікнах обслуговування, бо `ethtool -K` на окремих драйверах короткочасно скидає лінк/черги.',
        'Детермінований відкат: вивантажте поточні `IPPool` і `FelixConfiguration` (`calicoctl get ippool,felixconfiguration -o yaml > calico-pre.yaml`) до зміни режиму чи параметрів розвантаження. Щоб миттєво повернути тип інкапсуляції, повторно застосуйте `calico-pre.yaml` (`calicoctl apply -f calico-pre.yaml`) і перевірте стабілізацію `ip route show` на попередньому тунельному інтерфейсі (`tunl0` або `vxlan.calico`).'
      ],
      cliTitles: [
        'Налаштування CrossSubnet VXLAN IPPool, явного MTU та обходу зламаного Checksum Offload',
        'Діагностика втрат інкапсуляції IPIP/VXLAN, помилок тунельних контрольних сум NIC і політик Felix'
      ],
      expected: 'Simulated evidence (offline lab model): до виправлення `ip link show` виявляє `eth0` Pod із `mtu 1500` поверх `vxlan.calico` `mtu 1450` (або `nstat` нарощує `UdpInErrors` через зламаний `tx-udp_tnl-csum-segmentation` на NIC). Після узгодження `vxlanMTU: 1450`, рестарту старих Pod і ввімкнення `ChecksumOffloadBroken=true` (чи фіксу offload на NIC) `ping -M do -s 1422` між підмережами проходить із `0%` втрат, а `UdpInErrors` завмирає.',
      comparisonTable: {
        title: 'Порівняння режимів інкапсуляції в Calico',
        headers: ['Режим', 'Протокол / порт', 'Витрати / Pod MTU (`1500B`)', 'Потребує BIRD BGP?', 'Хмарний / драйверний нюанс'],
        rows: [
          ['`ipipMode: Always`', 'IP Protocol `4` (`tunl0`)', '`20B` / `1480B`', 'Так (BIRD)', 'Блокується в Azure; вимагає `proto 4` в AWS SG'],
          ['`ipipMode: CrossSubnet`', 'Нативний у L2; Proto `4` між L3', '`0B` L2 / `20B` (`1480B` безпечно)', 'Так (BIRD)', 'Чудово для on-prem стійок; блокується в Azure'],
          ['`vxlanMode: CrossSubnet`', 'Нативний у L2; `UDP/4789`', '`0B` L2 / `50B` (`1450B` безпечно)', 'Ні (Felix FDB)', 'Найкращий міжхмарний стандарт; пильнуйте `tx-udp_tnl`'],
          ['`Never` (чистий BGP Native)', 'Сирий IP (`eth0`)', '`0B` / `1500B` (або `9000B`)', 'Так + ToR BGP', 'Максимум швидкості; фабрика ToR має знати Pod CIDR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Розгорнуто Calico з `ipipMode: Always` на VM Microsoft Azure (або жорстких AWS Security Groups): Pod на ОДНОМУ вузлі працюють, проте ping на Pod іншого вузла падає на 100%',
          causes: [
            'SDN-фабрика Microsoft Azure відкидає всі не-TCP/UDP/ICMP протоколи, включно з IP Protocol `4` (`IPIP`), АБО AWS Security Groups дозволили лише TCP/UDP/ICMP без протоколу `4` між вузлами!'
          ],
          resolution: [
            'Перемкніть `IPPool` Calico на `vxlanMode: Always` (або `CrossSubnet` для кількох підмереж) поверх `UDP/4789`, дозвольте `UDP/4789` у Security Groups/NSG між вузлами та встановіть Pod MTU `1450`.'
          ]
        },
        {
          symptom: 'Міжвузлові VXLAN TCP-з’єднання проходять 3-стороннє рукостискання (`SYN`/`SYN-ACK`), але великі HTTP-відповіді зависають, хоча `tcpdump -ni eth0 udp port 4789` бачить VXLAN-кадри на виході Node A та вході NIC Node B',
          causes: [
            'Дві можливі причини: (1) розвантаження контрольної суми VXLAN на NIC (`tx-udp_tnl-csum-segmentation`) спотворило зовнішню/внутрішню UDP-суму (перевірте `nstat -az UdpInErrors`), АБО (2) MTU `eth0` у Pod лишився `1500B` поверх `vxlan.calico` `1450B` за заблокованого ICMP Type 3 Code 4!'
          ],
          resolution: [
            'Перевірте `ping -M do -s 1422` проти `-s 1472` між Pod та огляньте `nstat -az UdpInErrors`; перезапустіть Pod для застосування `vxlanMTU: 1450` і задайте `ChecksumOffloadBroken=true` (або вимкніть `tx-udp_tnl-segmentation` через `ethtool -K`) при зростанні помилок контрольних сум.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зміна `vxlanMTU` з `1500` до `1450` у `FelixConfiguration` Calico лікує щойно створені Pod, але залишає вже запущені Pod із зависаннями великих TCP-пакетів?',
          a: 'Calico програмує MTU інтерфейсу `veth` усередині мережевого простору імен кожного Pod (`eth0`) ЛИШЕ один раз — у момент, коли CNI-плагін `ADD` створює пісочницю Pod! Оновлення `vxlanMTU` у `FelixConfiguration` одразу змінює `vxlan.calico`, проте старі Pod зберігають `eth0 mtu 1500` та оголошують `MSS 1460`, доки їх не дренують і не перестворять.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `tcpdump -ni eth0 udp port 4789` на вузлі-отримувачі Calico VXLAN доводить прибуття кадру на NIC, але ще не доводить, що ядро прийняло внутрішній пакет Pod?',
          a: '`tcpdump` (`AF_PACKET`) перехоплює пакети ДО того, як Linux перевірить зовнішню контрольну суму UDP/VXLAN чи внутрішню IP-суму й ДО перевірки `rp_filter`! Якщо дефектний драйвер NIC (`tx-udp_tnl-segmentation`) пошкодив тунельну контрольну суму (зростає `UdpInErrors` у `nstat`) або `rp_filter=1` відхилив асиметрію, `tcpdump` усе одно покаже кадр, поки ядро тихо його знищить.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте Calico `CrossSubnet` `IPIP` проти `VXLAN`: чому `CrossSubnet VXLAN` обов’язковий в Azure, тоді як `CrossSubnet IPIP` легший у локальному ЦОД?',
          a: 'IPIP додає сирий `20-байтний` заголовок IP Protocol `4` (зберігаючи `1480B` внутрішній MTU проти `1450B` у `50-байтного` VXLAN), що на 30 байтів ощадливіше on-premises. Проте SDN Azure повністю блокує IP Protocol `4` на рівні vSwitch гіпервізора — вимагаючи `VXLAN` (`UDP/4789`), який до того ж усуває потребу в розповсюдженні маршрутів BGP `BIRD` між вузлами.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: трасування інкапсуляції Calico CrossSubnet, перевірка MTU Pod і аудит стану calicoctl',
        objectives: [
          'Відрізнити неінкапсульовану маршрутизацію в одній підмережі від тунельних маршрутів `tunl0`/`vxlan.calico` в `ip route show`.',
          'Переконатися, що MTU `eth0` у Pod дорівнює `underlay_MTU - encap_overhead` після оновлення.'
        ],
        steps: [
          'Перевірте `calicoctl get ippool -o yaml`, `ip route show | grep vxlan.calico` та `ip link show dev vxlan.calico` на вузлі Calico.',
          'Порівняйте MTU `kubectl exec <pod> -- ip link show eth0` (`1450`) із тестами `ping -M do -s 1422` проти `-s 1472` між двома вузлами.',
          'Запустіть `calicoctl node status` і порівняйте `nstat -az UdpInErrors` до й після міжвузлового тесту `iperf3`, щоб підтвердити відсутність втрат тунельних контрольних сум.'
        ]
      }
    },
    {
      title: 'Calico CrossSubnet IPIP vs VXLAN, błędy sum kontrolnych NIC, MTU tunl0/vxlan.calico i diagnostyka calicoctl',
      designBrief: 'Wybieraj między Calico CrossSubnet IPIP (20B narzutu) a VXLAN (50B narzutu) w kontekście ograniczeń chmury i sprzętu, naprawiaj odrzucenia sum kontrolnych NIC tx-udp_tnl-segmentation, dopasuj MTU tunl0/vxlan.calico i diagnozuj polityki Felix przez calicoctl.',
      overview: 'Gdy węzły robocze leżą w różnych podsieciach L3 bez routingu Podów po ToR BGP (jak w chmurowych VPC między-AZ, Azure VNet lub szafach wielo-VLAN), Calico przechodzi na **enkapsulację nakładkową (`IPIP` vs `VXLAN`)** — najlepiej w trybie **`CrossSubnet`**, aby węzły w tej samej podsieci nadal przesyłały ruch natywnie! Trzy podstępne pułapki infrastruktury wywołują jednak ciche czarne dziury w nakładkach Calico: (1) **blokowanie IP Protocol 4 (`IPIP`) w Azure / ścisłych zaporach**, (2) **błędy odciążania sum kontrolnych tunelu w sterownikach NIC** (`tx-checksum-ip-generic` / `tx-udp_tnl-segmentation`) cicho niszczące ramki przy odbiorze oraz (3) **niezgodność MTU `tunl0` (`1480B`) / `vxlan.calico` (`1450B`)** z interfejsami `eth0` starszych Podów.',
      keyConcepts: [
        {
          term: 'Mechanika trybu `CrossSubnet` (`IPIP` vs `VXLAN`)',
          detail: 'Tryby `ipipMode: Always` lub `vxlanMode: Always` niepotrzebnie tunelują 100% ruchu międzywęzłowego nawet w obrębie jednej szafy/VLAN! **`CrossSubnet`** sprawdza podsieć główną zdalnego węzła: węzły w tej samej podsieci wymieniają ruch Podów **bez enkapsulacji wprost przez `eth0`** (`0B` narzutu), natomiast ruch między podsieciami / AZ automatycznie wchodzi na **`tunl0`** (`IPIP`, IP Protocol `4`, `20B` zewnętrzny nagłówek IP) lub **`vxlan.calico`** (`VXLAN`, `UDP/4789`, `50B` nagłówek).'
        },
        {
          term: 'Ograniczenia chmurowe i zapór dla `IPIP` (Proto 4) vs `VXLAN` (`UDP/4789`)',
          detail: '`IPIP` (`20B` narzutu -> `1480B` MTU na `1500B` underlay) jest lżejszy od `VXLAN` (`50B` -> `1450B`), **JEDNAK**: Microsoft Azure VNet całkowicie odrzuca IP Protocol `4` (`IPIP`), a AWS Security Groups wymagają jawnego dopuszczenia niestandardowego protokołu `4` (podczas gdy `UDP/4789` działa bez problemu!). Co więcej, `VXLAN` w ogóle nie wymaga BGP (Calico Felix sam programuje wpisy FDB/ARP VXLAN bez `BIRD`), czyniąc `vxlanMode: CrossSubnet` najbezpieczniejszym standardem wielochmurowym.'
        },
        {
          term: 'Błędy odciążania sum kontrolnych NIC (`tx-udp_tnl-segmentation` / `rx-checksum`)',
          detail: 'Niektóre starsze jądra Linux i sterowniki kart NIC (`ixgbe`, `i40e`, `mlx5`, `vmxnet3`, `virtio_net`) błędnie liczą wewnętrzne/zewnętrzne sumy kontrolne lub segmentację TSO dla pakietów VXLAN/IPIP — przez co `tcpdump` u nadawcy pokazuje wychodzące pakiety, a odbiorca po cichu porzuca je z `InCsumErrors` (`nstat -az`) lub błędami sum kontrolnych! Zaradzenie: sprawdź `ethtool -k` (`tx-udp_tnl-segmentation`, `tx-udp_tnl-csum-segmentation`) i wyłącz wadliwe odciążanie tunelu albo ustaw w `FelixConfiguration` Calico `FeatureDetectOverride: ChecksumOffloadBroken=true`.'
        },
        {
          term: 'Spójność MTU (`veth_mtu` / `Installation` `mtu`) i logowanie polityk w `calicoctl`',
          detail: 'Calico wykrywa MTU automatycznie lub wymusza jawne `FELIX_VXLANMTU` / `veth_mtu` (`1450` dla VXLAN na `1500`, `1480` dla IPIP na `1500`, `8950` na `9000` jumbo). Uwaga: Pod uruchomiony PRZED zmianą MTU zachowuje swoje stare `eth0` MTU (`1500`) aż do restartu — łapiąc czarne dziury PMTUD wyłącznie na starszych Podach! Do diagnozy polityk wstaw tymczasową regułę `Log` przed `Deny` w `NetworkPolicy`/`GlobalNetworkPolicy`, aby Felix zapisywał trafienia w syslog (`calico-packet: ...`) obok kontroli przez `calicoctl`.'
        }
      ],
      architectureDetails: [
        'Inspekcja pakietów na `tunl0` vs `vxlan.calico`: na węzłach `IPIP` `ip route show` pokazuje `<remote_block> via <remote_node_IP> dev tunl0 onlink`, a `tcpdump -ni eth0 proto 4` rejestruje zewnętrzne nagłówki IP-in-IP (`src Node1 -> dst Node2`, wewnątrz `Pod1 -> Pod2`). Na węzłach `VXLAN` `ip route` wskazuje `dev vxlan.calico onlink` z adresami MAC w `bridge fdb show dev vxlan.calico`, widocznymi w `tcpdump -ni eth0 udp port 4789`. Pilnuj też `rp_filter`: **`tunl0`** i **`eth0`** NIE MOGĄ działać w trybie strict `rp_filter=1` (pamiętaj regułę jądra `max(conf.all, conf.<iface>)`!).',
        'Dlaczego przejście z `Always` na `CrossSubnet` oszczędza 30% CPU na klastrach jednopodsieciowych: w `vxlanMode: Always` każdy pakiet Pod-do-Poda przechodzi `veth` -> stos IP jądra -> enkapsulację `vxlan.calico` -> `eth0` (co wyłącza sprzętowe rozkładanie RSS przepływów wewnętrznych na starszych NIC!). Przełączenie na `CrossSubnet` usuwa narzut enkapsulacji wewnątrz jednego VLAN z zachowaniem pełnych polityk bezpieczeństwa.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przełączanie aktywnego `IPPool` między `ipipMode` a `vxlanMode` (lub zmiana `mtu` z `1500` na `1450`) krótko zrywa aktywne międzywęzłowe sesje TCP podczas przebudowy tras `tunl0` -> `vxlan.calico` w `Felix` — A działające Pody zachowują stare MTU `veth` aż do planowego restartu! Także wykonuj `ethtool -K eth0 tx-udp_tnl-segmentation off` WYŁĄCZNIE w oknach serwisowych, bo `ethtool -K` potrafi chwilowo zresetować łącze/kolejki na wybranych sterownikach.',
        'Deterministyczny rollback: wyeksportuj obecne `IPPool` i `FelixConfiguration` (`calicoctl get ippool,felixconfiguration -o yaml > calico-pre.yaml`) przed zmianą trybu lub odciążania. Aby natychmiast cofnąć zmianę enkapsulacji, zastosuj ponownie `calico-pre.yaml` (`calicoctl apply -f calico-pre.yaml`) i potwierdź ustabilizowanie `ip route show` na poprzednim interfejsie tunelu (`tunl0` lub `vxlan.calico`).'
      ],
      cliTitles: [
        'Konfiguracja CrossSubnet VXLAN IPPool, jawnego MTU i obejścia błędnego Checksum Offload',
        'Diagnostyka strat enkapsulacji IPIP/VXLAN, błędów sum kontrolnych NIC i polityk Felix'
      ],
      expected: 'Simulated evidence (offline lab model): przed poprawką `ip link show` ujawnia `eth0` Poda z `mtu 1500` nad `vxlan.calico` z `mtu 1450` (lub `nstat` zwiększa `UdpInErrors` przez błędne `tx-udp_tnl-csum-segmentation` na karcie NIC). Po wyrównaniu `vxlanMTU: 1450`, restarcie starych Podów i włączeniu `ChecksumOffloadBroken=true` (lub poprawce offloadu NIC) `ping -M do -s 1422` między podsieciami przechodzi z `0%` strat, a `UdpInErrors` stoi w miejscu.',
      comparisonTable: {
        title: 'Porównanie trybów enkapsulacji w Calico',
        headers: ['Tryb', 'Protokół / port', 'Narzut / Pod MTU (`1500B`)', 'Wymaga BIRD BGP?', 'Ograniczenie chmurowe / sterownika'],
        rows: [
          ['`ipipMode: Always`', 'IP Protocol `4` (`tunl0`)', '`20B` / `1480B`', 'Tak (BIRD)', 'Blokowany w Azure; wymaga `proto 4` w AWS SG'],
          ['`ipipMode: CrossSubnet`', 'Natywny w L2; Proto `4` w L3', '`0B` L2 / `20B` (`1480B` bezpiecznie)', 'Tak (BIRD)', 'Świetny dla szaf on-prem; blokowany w Azure'],
          ['`vxlanMode: CrossSubnet`', 'Natywny w L2; `UDP/4789`', '`0B` L2 / `50B` (`1450B` bezpiecznie)', 'Nie (Felix FDB)', 'Najlepszy standard chmurowy; kontroluj `tx-udp_tnl`'],
          ['`Never` (czysty BGP Native)', 'Surowy IP (`eth0`)', '`0B` / `1500B` (lub `9000B`)', 'Tak + ToR BGP', 'Najwyższa wydajność; sieć ToR musi znać Pod CIDR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wdrożono Calico z `ipipMode: Always` na VM Microsoft Azure (lub ścisłych AWS Security Groups): Pody na TYM SAMYM węźle działają, lecz ping na Pod na innym węźle zawodzi w 100%',
          causes: [
            'Warstwa SDN Microsoft Azure odrzuca wszystkie protokoły inne niż TCP/UDP/ICMP, w tym IP Protocol `4` (`IPIP`), LUB AWS Security Groups przepuszczały tylko TCP/UDP/ICMP z pominięciem protokołu `4` między węzłami!'
          ],
          resolution: [
            'Przełącz `IPPool` Calico na `vxlanMode: Always` (lub `CrossSubnet` w sieciach wielopodsięciowych) nad `UDP/4789`, dopuść `UDP/4789` w Security Groups/NSG między węzłami oraz ustaw Pod MTU na `1450`.'
          ]
        },
        {
          symptom: 'Międzywęzłowe połączenia TCP przez VXLAN kończą 3-etapowe uzgodnienie (`SYN`/`SYN-ACK`), ale duże odpowiedzi HTTP wiszą, choć `tcpdump -ni eth0 udp port 4789` rejestruje ramki VXLAN wychodzące z Node A i wchodzące na NIC Node B',
          causes: [
            'Dwie możliwe przyczyny: (1) odciążanie sumy kontrolnej VXLAN na NIC (`tx-udp_tnl-csum-segmentation`) uszkodziło zewnętrzną/wewnętrzną sumę UDP (sprawdź `nstat -az UdpInErrors`), LUB (2) `eth0` Poda zachował MTU `1500B` nad `vxlan.calico` `1450B` przy zablokowanym ICMP Type 3 Code 4!'
          ],
          resolution: [
            'Przetestuj `ping -M do -s 1422` vs `-s 1472` między Podami i sprawdź `nstat -az UdpInErrors`; przebuduj Pody dla zastosowania `vxlanMTU: 1450` oraz ustaw `ChecksumOffloadBroken=true` (lub wyłącz `tx-udp_tnl-segmentation` przez `ethtool -K`), jeśli rosną błędy sum kontrolnych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zmiana `vxlanMTU` z `1500` na `1450` w `FelixConfiguration` Calico naprawia nowo tworzone Pody, lecz pozostawia wcześniej uruchomione Pody z zawieszeniami dużych transferów TCP?',
          a: 'Calico konfiguruje MTU interfejsu `veth` wewnątrz przestrzeni nazw każdego Poda (`eth0`) WYŁĄCZNIE raz — w momencie gdy wtyczka CNI `ADD` tworzy piaskownicę Poda! Aktualizacja `vxlanMTU` w `FelixConfiguration` od razu zmienia `vxlan.calico`, ale istniejące Pody zachowują `eth0 mtu 1500` i ogłaszają `MSS 1460`, dopóki nie zostaną zdrenowane i odtworzone.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `tcpdump -ni eth0 udp port 4789` na odbiorniku Calico VXLAN dowodzi dotarcia ramki do karty NIC, lecz nie dowodzi jeszcze, że jądro zaakceptowało wewnętrzny pakiet Poda?',
          a: '`tcpdump` (`AF_PACKET`) przechwytuje pakiety ZANIM Linux zweryfikuje zewnętrzną sumę kontrolną UDP/VXLAN czy wewnętrzną sumę IP oraz ZANIM wykona sprawdzenie `rp_filter`! Jeśli wadliwy sterownik NIC (`tx-udp_tnl-segmentation`) zepsuł sumę tunelową (`UdpInErrors` rośnie w `nstat`) lub `rp_filter=1` odrzucił ruch asymetryczny, `tcpdump` nadal zobaczy ramkę, podczas gdy jądro po cichu ją porzuci.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj Calico `CrossSubnet` `IPIP` oraz `VXLAN`: dlaczego `CrossSubnet VXLAN` jest obowiązkowy w Azure, a `CrossSubnet IPIP` lżejszy we własnym centrum danych?',
          a: 'IPIP dodaje surowy `20-bajtowy` nagłówek IP Protocol `4` (zachowując `1480B` wewnętrznego MTU wobec `1450B` przy `50-bajtowym` VXLAN), co czyni go o 30 bajtów oszczędniejszym on-premises. Jednak warstwa SDN Azure całkowicie blokuje IP Protocol `4` w vSwitchu hiperwizora — wymuszając `VXLAN` (`UDP/4789`), który dodatkowo eliminuje konieczność rozprowadzania tras BGP `BIRD` między węzłami.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: śledzenie enkapsulacji Calico CrossSubnet, weryfikacja MTU Podów i audyt stanu calicoctl',
        objectives: [
          'Odróżnić nieenkapsulowany routing w tej samej podsieci od tras tunelowych `tunl0`/`vxlan.calico` w `ip route show`.',
          'Zweryfikować, że MTU `eth0` Poda wynosi `underlay_MTU - encap_overhead` po wdrożeniu aktualizacji.'
        ],
        steps: [
          'Sprawdź `calicoctl get ippool -o yaml`, `ip route show | grep vxlan.calico` i `ip link show dev vxlan.calico` na węźle Calico.',
          'Porównaj MTU `kubectl exec <pod> -- ip link show eth0` (`1450`) z testami `ping -M do -s 1422` vs `-s 1472` między dwoma węzłami.',
          'Uruchom `calicoctl node status` i zestaw `nstat -az UdpInErrors` przed i po teście międzywęzłowym `iperf3`, potwierdzając brak strat z błędów sum kontrolnych tunelu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 25: cn-end-to-end-enterprise-k8s-packet-flow
  // =========================================================================
  regTopic(
    'cn-end-to-end-enterprise-k8s-packet-flow',
    {
      title: 'Наскрізне трасування корпоративного пакета Kubernetes: Ноутбук -> DNS -> NGFW -> LB -> Gateway -> Service -> Pod -> Зовнішня БД',
      designBrief: 'Проведіть повний покроковий розбір корпоративного пакета від робочого ноутбука крізь Infoblox DNS, Palo Alto/FortiGate NGFW, ToR BGP ECMP VIP, Kubernetes Gateway, Service/EndpointSlice, App Pod і Egress Gateway до зовнішньої PostgreSQL БД — чітко відділяючи логічні абстракції Kubernetes від реальних площин просування пакетів із CLI-доказами на кожному хопі.',
      overview: 'Старші мережеві інженери рідко валяться через незнання однієї команди — вони зазнають невдачі тоді, коли інцидент перетинає **одночасно корпоративну мережеву інфраструктуру та абстракції CNI Kubernetes**, і ніхто не здатен простежити, де саме пакет реально змінився! Ця підсумкова тема зводить увесь курс в єдине покрокове трасування (`Laptop -> Corp DNS -> Enterprise NGFW -> ToR BGP / External LB -> K8s Gateway -> Service/EndpointSlice -> App Pod -> Cilium Egress Gateway -> NGFW -> External DB`), відділяючи **логічні об’єкти control plane Kubernetes** (`HTTPRoute`, `ClusterIP`, `EndpointSlice`, `CiliumIdentity`) від **реальних площин L2/L3/L4-пересилання** (`DNAT`, `SNAT`, `VXLAN/Native`, `veth`, `conntrack`), і даючи точну CLI-команду перевірки здоров’я кожного вузла.',
      keyConcepts: [
        {
          term: 'Логічні абстракції Control Plane проти реальних площин просування пакетів',
          detail: 'Об’єкти Kubernetes (`Gateway`, `HTTPRoute`, `Service ClusterIP 10.96.40.10`, `EndpointSlice`, `NetworkPolicy`) **жодного разу не пересилають жодного пакета**! Це лише декларативні наміри control plane, які контролери компілюють у реальні таблиці площини даних: BGP FIB на ToR (`/32` VIP ECMP), маршрутизацію/ARP ядра Linux, NAT-карти Netfilter/eBPF, L7-сокети Envoy та хеш-карти `CiliumIdentity` у `bpf_lxc`. Завжди перевіряйте І намір (`kubectl describe`), І запрограмований стан площини даних (`cilium-dbg` / `ip route` / `conntrack`)!'
        },
        {
          term: 'Адресація й ланцюжок NAT на вході (Хопи 1–6: Клієнт -> App Pod)',
          detail: '1) **Ноутбук (`10.50.10.25`) -> Корпоративний DNS (`10.10.0.53`)**: розв’язує `checkout.apps.corp.example` -> `198.51.100.60` (GW VIP). 2) **Ноутбук -> Периметровий/внутрішній NGFW (`10.250.0.1`)**: `Src=10.50.10.25, Dst=198.51.100.60:443` проходить зону безпеки NGFW (`CORP-USERS -> K8S-DMZ`), SSL/app-інспекцію й stateful-таблицю сесій. 3) **NGFW -> ToR BGP ECMP -> Worker Node `eth0` (`10.20.1.11`)**: `198.51.100.60/32` влучає в ECMP next-hop (`Dst MAC = Worker-1`, IP незмінний `198.51.100.60:443`). 4) **Worker `eth0` -> K8s Gateway Pod (`10.244.1.12:8443`)**: eBPF/LB робить DNAT `Dst -> 10.244.1.12:8443` (із `externalTrafficPolicy: Local` зберігається `Src=10.50.10.25`!). 5) **Gateway Envoy термінує TLS** -> оцінює `HTTPRoute` -> відкриває **НОВЕ TCP-з’єднання до бекенду** (`Src=10.244.1.12`, `Dst=10.96.40.10:8080` віртуальний ClusterIP!). 6) **Socket-LB (`connect4`) / `kube-proxy`** обирає готовий Pod із `EndpointSlice` (`10.244.3.28:8080`) -> переписує сокет на `Dst=10.244.3.28:8080` крізь `VXLAN/Native` до `eth0` (`veth`) `App Pod`!'
        },
        {
          term: 'Адресація й ланцюжок NAT на виході (Хопи 7–9: App Pod -> Зовнішня БД)',
          detail: '7) **App Pod (`10.244.3.28`)** запитує PostgreSQL `pg-prod.db.corp.example:5432` -> `NodeLocal DNSCache` (`169.254.20.10:53`, `NOTRACK`) або CoreDNS (чистий `ndots`) повертає `10.30.20.40`. 8) **App Pod -> `CiliumEgressGatewayPolicy`**: `bpf_lxc` перевіряє egress-політику `CiliumIdentity` і `excludedCIDRs` (`10.244.0.0/16` пропущено!), тунелює пакет на `eth1` вузла Egress GW та **робить SNAT `Src=10.244.3.28` -> статичний `10.250.10.21`** (`Dst=10.30.20.40:5432`). 9) **Egress NGFW (`10.250.0.1`) -> Зовнішня БД (`10.30.20.40:5432`)**: NGFW збігається зі статичним allowlist `10.250.10.21` (`K8S-PAYMENTS -> DB-PROD`), симетрично передає до БД, а відповідь іде назад крізь зворотний `SNAT` -> тунель -> App Pod!'
        },
        {
          term: 'Контрольні точки симетрії зворотного шляху та узгодженості MTU',
          detail: 'Увесь 9-хоповий маршрут тримається на двох інваріантах: (а) **симетричне повернення** через stateful NGFW (вихідний `SYN` і зворотний `SYN-ACK` МУСЯТЬ іти через один і той самий HA VIP NGFW — без обходу на поверненні через витік IGP-маршрутів на ToR!) та (б) **паритет MTU (`1500B` ноутбук -> `1450B` VXLAN оверлей -> `1500B` БД)**, захищений дозволом ICMP Type 3 Code 4 на NGFW і динамічним MSS clamping на VPN-межах.'
        }
      ],
      architectureDetails: [
        'ASCII-схема наскрізного корпоративного шляху пакета:\n`[Laptop 10.50.10.25]` --(DNS UDP/53)-> `[Corp DNS 10.10.0.53: A=198.51.100.60]`\n   `|\n   v (Src=10.50.10.25, Dst=198.51.100.60:443)`\n`[Enterprise NGFW 10.250.0.1]` --(Zone Policy + Session Table; Keep Src/Dst IP)--> `[ToR Leaf BGP ECMP]`\n   `|\n   v (Dst MAC=Node-1, Dst IP=198.51.100.60/32 -> DNAT 10.244.1.12:8443 via Local VIP)`\n`[K8s Gateway / Envoy Pod 10.244.1.12]` (TLS Term + HTTPRoute; NEW TCP Src=10.244.1.12 -> ClusterIP 10.96.40.10:8080)\n   `|\n   v (Socket-LB / eBPF maps ClusterIP -> EndpointSlice Pod 10.244.3.28:8080; CiliumIdentity Check)`\n`[App Pod 10.244.3.28]` --(Egress DNS 169.254.20.10; DB TCP/5432 -> Egress GW SNAT Src=10.250.10.21)--> `[NGFW -> DB 10.30.20.40:5432]`',
        'Чому кожен хоп залишає чіткий діагностичний слід: ніколи не гадайте наосліп між командами («винна мережа» проти «винен Kubernetes»). Виконайте 60-секундну **бісекцію**: (Хоп 1) `dig` на ноутбуці; (Хоп 2) NGFW `show session` (`10.50.10.25 -> 198.51.100.60`); (Хоп 3) ToR `show ip route 198.51.100.60/32` кількість ECMP; (Хопи 4–5) `kubectl describe gateway,httproute` + access-логи Envoy Gateway; (Хопи 6–8) `hubble observe --verdict DROPPED` + `cilium-dbg bpf lb/egress list` + `conntrack -L`; (Хоп 9) сесія NGFW (`10.250.10.21 -> 10.30.20.40:5432`).',
        'Передумови та попередження про операційний ризик: ніколи не змінюйте одночасно бойові політики NGFW, route-map BGP на ToR і `excludedCIDRs` у `CiliumEgressGatewayPolicy` під час інциденту P1 — правки на кількох рівнях одразу руйнують бісекцію та загрожують витоком `PodCIDR` або асиметрією брандмауера. Спершу локалізуйте точний проблемний хоп read-only CLI-телеметрією (`show session`, `hubble observe`, `dig`, `ss -tinop`) і лише потім вносьте одну зворотну зміну.',
        'Детермінований відкат: тримайте GitOps-маніфести Kubernetes (`Gateway`, `HTTPRoute`, `Service`, `CiliumNetworkPolicy`, `CiliumEgressGatewayPolicy`), контрольні точки конфігурацій ToR (`rollback 0` / `configure replace`) і знімки комітів NGFW (`load config version`). Відкочуйте виключно останню зміну на виявленому зламаному хопі та підтверджуйте відновлення синтетичною перевіркою curl + DB-пробою.'
      ],
      cliTitles: [
        '60-секундна матриця по-хопової діагностики (Ноутбук -> DNS -> NGFW -> ToR -> K8s -> БД)',
        'Скрипт синтетичної наскрізної перевірки та тверджень заголовків на Python Stdlib'
      ],
      expected: 'Simulated evidence (offline lab model): бісекція чисто розділяє рівні: `dig` підтверджує `198.51.100.60`, сесія NGFW показує `ACTIVE` (`C2S: 10.50.10.25 -> 198.51.100.60`), ToR BGP дає 4 ECMP next-hop на воркери, `Gateway` у стані `Programmed: True`, `EndpointSlice` містить `10.244.3.28` (`ready: true`), `hubble observe` показує `FORWARDED` до Pod `eth0`, а Egress Gateway `eth1` виконує SNAT запитів до БД у `10.250.10.21`, що підтверджено в сесії NGFW -> БД `5432`.',
      comparisonTable: {
        title: 'Матриця перетворень пакета та діагностики по 9 хопах',
        headers: ['Хоп', 'Реальні Src -> Dst IP:Port', 'Логічна абстракція K8s/Corp', 'Найшвидша команда ізоляції'],
        rows: [
          ['1. Запит DNS', '`10.50.10.25` -> `10.10.0.53:53`', 'Запис `A` ExternalDNS', '`dig checkout.apps.corp.example`'],
          ['2. Периметровий NGFW (вхід)', '`10.50.10.25` -> `198.51.100.60:443`', 'Політика Security Zone', 'PAN `show session all filter`'],
          ['3. ToR BGP ECMP', '`10.50.10.25` -> `198.51.100.60:443`', 'VIP `CiliumLoadBalancerIPPool`', '`show ip route 198.51.100.60/32`'],
          ['4. Gateway Pod (TLS)', 'DNAT `-> 10.244.1.12:8443`', '`Gateway` + TLS `Terminate`', '`kubectl describe gateway`'],
          ['5. Service -> App Pod', '`10.244.1.12` -> `10.244.3.28:8080`', '`HTTPRoute` + `ClusterIP` + `EndpointSlice`', '`hubble observe` / `cilium-dbg bpf lb`'],
          ['6. Egress GW -> БД', 'SNAT `10.250.10.21` -> `10.30.20.40:5432`', '`CiliumEgressGatewayPolicy`', '`cilium-dbg bpf egress list` + `tcpdump`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі отримують `504 Gateway Timeout` на `https://checkout.apps.corp.example`: NGFW показує дозволений вхідний `SYN` на `198.51.100.60:443`, і TLS на Gateway завершується, але checkout падає',
          causes: [
            'Вхідні хопи 1–4 (DNS -> NGFW -> ToR -> Gateway) пройшли успішно! Збій лежить далі в хопах 5–9: або в `EndpointSlice` `0` готових Pod, або `CiliumNetworkPolicy` скинула вихід Pod до БД `5432`, АБО `CiliumEgressGatewayPolicy` не виконала SNAT `10.250.10.21` у бік NGFW бази!'
          ],
          resolution: [
            'Ведіть бісекцію від 5-го хопа вперед: перевірте `kubectl get endpointslices`, запустіть `hubble observe --namespace app-payments --verdict DROPPED` і звірте сесію Egress NGFW `10.250.10.21 -> 10.30.20.40:5432` — локалізувавши точний проблемний хоп менш ніж за 60 секунд.'
          ]
        },
        {
          symptom: 'Клієнти періодично провалюють TLS-рукостискання (`TCP SYN` ретрансміти без жодного `SYN-ACK`) одразу після додавання другого комутатора ToR leaf у Cilium BGP ECMP',
          causes: [
            'Асиметричний зворотний маршрут через stateful-екран, АБО `externalTrafficPolicy: Local` зазнав збою, бо щойно підключений ToR leaf не мав чистого зворотного шляху чи один воркер анонсував `/32` VIP до збіжності своєї LB-карти або під блокуванням `rp_filter=1`!'
          ],
          resolution: [
            'Перевірте `cilium bgp routes advertised` на ВСІХ вузлах, пошукайте на NGFW асиметричні скидання `non-syn`, звірте `sysctl net.ipv4.conf.all.rp_filter` і зніміть `tcpdump` одночасно на аплінку ToR `eth0` та Gateway Pod.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На корпоративному шляху `Laptop -> NGFW -> ToR BGP VIP -> K8s Gateway (Envoy) -> ClusterIP -> App Pod` чому App Pod бачить IP Gateway Pod (`10.244.1.12`) як TCP-адресу джерела замість IP ноутбука (`10.50.10.25`), навіть при `externalTrafficPolicy: Local`?',
          a: '`externalTrafficPolicy: Local` зберігає L3 IP джерела ноутбука (`10.50.10.25`) ЛИШЕ до **Gateway Envoy Pod** (`10.244.1.12`)! Оскільки Gateway термінує клієнтський TLS на L7 і відкриває **нове бекенд-TCP-з’єднання** на `ClusterIP` (`10.96.40.10`), L3-джерелом стає `10.244.1.12` — тоді як реальний IP клієнта передається вище на рівні L7 у HTTP-заголовку `X-Forwarded-For`.',
          difficulty: 'Principal'
        },
        {
          q: 'При розслідуванні збою, де `https://checkout.apps.corp.example` повертає HTTP `502` або `504` після успішного TLS, які хопи у 9-хоповому корпоративному ланцюжку МИТТЄВО доведено здоровими?',
          a: 'Успішне рукостискання TLS і відповідь HTTP `502`/`504` від Gateway миттєво доводять, що **хопи 1–4** працюють: корпоративний DNS віддав правильний VIP, периметровий NGFW симетрично пропустив TCP/443, ToR BGP ECMP доставив пакет на живий вузол Gateway, а слухач і сертифікат K8s `Gateway` відпрацювали! Пошук починається одразу з **хопа 5+** (`HTTPRoute` -> `EndpointSlice` -> App Pod -> Egress Gateway -> БД).',
          difficulty: 'Principal'
        },
        {
          q: 'На яких саме хопах у повному трасуванні `Laptop -> Gateway -> App Pod -> Cilium Egress Gateway -> External DB` відбуваються **DNAT** і **SNAT**?',
          a: '**DNAT №1** стається на воркерному вузлі Gateway, перекладаючи `LoadBalancer VIP (198.51.100.60:443)` -> `Gateway Pod (10.244.1.12:8443)`. **DNAT №2** (або сокетна трансляція Socket-LB) перекладає `ClusterIP (10.96.40.10:8080)` -> `App Pod (10.244.3.28:8080)`. **SNAT** відбувається на вузлі `CiliumEgressGateway`, переписуючи `App Pod (10.244.3.28)` -> статичний `egressIP (10.250.10.21)` перед проходженням Egress NGFW до зовнішньої БД.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: повне 9-хопове навчання бісекції від синтетичної проби до аудиту виходу в БД',
        objectives: [
          'Простежити точні перетворення заголовків (`Src/Dst IP`, `DNAT`, `SNAT`, `X-Forwarded-For`) на кожному хопі корпоративного запиту Kubernetes.',
          'Локалізувати ін’єктовані збої у DNS, `ReferenceGrant` Gateway, `CiliumNetworkPolicy` та `excludedCIDRs` Egress Gateway за `< 60s`.'
        ],
        steps: [
          'Запустіть `probe_hop_endpoint` (або `curl -vk`) до лабораторного `Gateway` за `CiliumLoadBalancerIPPool` -> `HTTPRoute` -> бекенд-Pod, що викликає тестовий сервер PostgreSQL/TCP через `CiliumEgressGatewayPolicy`.',
          'Зберіть одночасні докази на кожному рівні: `dig`, `kubectl get gateway,httproute,endpointslices`, `hubble observe --last 20`, `cilium-dbg bpf lb list` та `cilium-dbg bpf egress list`.',
          'Вносьте по 1 несправності за раз (видалення `ReferenceGrant`, заборона `NetworkPolicy` для Pod або пропуск `excludedCIDRs` у Egress GW) і відпрацюйте точне визначення зламаного хопа суворо за 60-секундною матрицею телеметрії.'
        ]
      }
    },
    {
      title: 'Śledzenie korporacyjnego pakietu Kubernetes od końca do końca: Laptop -> DNS -> NGFW -> LB -> Gateway -> Service -> Pod -> Baza danych',
      designBrief: 'Przeprowadź pełną analizę krok po kroku pakietu korporacyjnego od laptopa użytkownika przez Infoblox DNS, Palo Alto/FortiGate NGFW, ToR BGP ECMP VIP, Kubernetes Gateway, Service/EndpointSlice, App Pod i Egress Gateway do zewnętrznej bazy PostgreSQL — oddzielając logiczne abstrakcje Kubernetes od rzeczywistych płaszczyzn przekazywania pakietów z dowodami CLI na każdym przeskoku.',
      overview: 'Doświadczeni inżynierowie sieci rzadko wykładają się na pojedynczym poleceniu — zawodzą wtedy, gdy awaria spina **jednocześnie infrastrukturę sieci korporacyjnej i abstrakcje CNI Kubernetes**, a nikt nie potrafi wskazać, gdzie pakiet faktycznie uległ zmianie! Ten zamykający moduł spina cały program w jedno autorytatywne śledzenie krok po kroku (`Laptop -> Corp DNS -> Enterprise NGFW -> ToR BGP / External LB -> K8s Gateway -> Service/EndpointSlice -> App Pod -> Cilium Egress Gateway -> NGFW -> External DB`), oddzielając **logiczne obiekty płaszczyzny sterowania Kubernetes** (`HTTPRoute`, `ClusterIP`, `EndpointSlice`, `CiliumIdentity`) od **faktycznych płaszczyzn przekazywania L2/L3/L4** (`DNAT`, `SNAT`, `VXLAN/Native`, `veth`, `conntrack`), wraz z dokładnym poleceniem CLI potwierdzającym zdrowie każdego skoku.',
      keyConcepts: [
        {
          term: 'Logiczne abstrakcje Control Plane vs faktyczne płaszczyzny przekazywania pakietów',
          detail: 'Obiekty Kubernetes (`Gateway`, `HTTPRoute`, `Service ClusterIP 10.96.40.10`, `EndpointSlice`, `NetworkPolicy`) **nigdy nie przekazują ani jednego pakietu**! Są to wyłącznie deklaratywne intencje płaszczyzny sterowania kompilowane przez kontrolery do rzeczywistych tablic przekazywania: ToR BGP FIB (`/32` VIP ECMP), routingu/ARP jądra Linux, map NAT Netfilter/eBPF, gniazd L7 Envoy oraz map haszujących `CiliumIdentity` w `bpf_lxc`. Zawsze sprawdzaj ZARÓWNO intencję (`kubectl describe`), JAK i zaprogramowany stan płaszczyzny danych (`cilium-dbg` / `ip route` / `conntrack`)!'
        },
        {
          term: 'Adresacja i łańcuch NAT na wejściu (Skoki 1–6: Klient -> App Pod)',
          detail: '1) **Laptop (`10.50.10.25`) -> Firmowy DNS (`10.10.0.53`)**: rozwiązuje `checkout.apps.corp.example` -> `198.51.100.60` (GW VIP). 2) **Laptop -> Brzegowy/wewnętrzny NGFW (`10.250.0.1`)**: `Src=10.50.10.25, Dst=198.51.100.60:443` przechodzi strefę bezpieczeństwa NGFW (`CORP-USERS -> K8S-DMZ`), inspekcję SSL/aplikacji i stanową tablicę sesji. 3) **NGFW -> ToR BGP ECMP -> Worker Node `eth0` (`10.20.1.11`)**: `198.51.100.60/32` trafia na ECMP next-hop (`Dst MAC = Worker-1`, IP nienaruszone `198.51.100.60:443`). 4) **Worker `eth0` -> K8s Gateway Pod (`10.244.1.12:8443`)**: eBPF/LB robi DNAT `Dst -> 10.244.1.12:8443` (z `externalTrafficPolicy: Local` zachowując `Src=10.50.10.25`!). 5) **Gateway Envoy kończy TLS** -> ocenia `HTTPRoute` -> otwiera **NOWE połączenie TCP do backendu** (`Src=10.244.1.12`, `Dst=10.96.40.10:8080` wirtualny ClusterIP!). 6) **Socket-LB (`connect4`) / `kube-proxy`** wybiera gotowy Pod z `EndpointSlice` (`10.244.3.28:8080`) -> przepisuje gniazdo na `Dst=10.244.3.28:8080` przez `VXLAN/Native` do `eth0` (`veth`) `App Pod`!'
        },
        {
          term: 'Adresacja i łańcuch NAT na wyjściu (Skoki 7–9: App Pod -> Zewnętrzna baza danych)',
          detail: '7) **App Pod (`10.244.3.28`)** odpytuje PostgreSQL `pg-prod.db.corp.example:5432` -> `NodeLocal DNSCache` (`169.254.20.10:53`, `NOTRACK`) lub CoreDNS (czyste `ndots`) zwraca `10.30.20.40`. 8) **App Pod -> `CiliumEgressGatewayPolicy`**: `bpf_lxc` sprawdza politykę egress `CiliumIdentity` i `excludedCIDRs` (`10.244.0.0/16` pominięte!), tuneluje pakiet na `eth1` węzła Egress GW oraz **wykonuje SNAT `Src=10.244.3.28` -> statyczny `10.250.10.21`** (`Dst=10.30.20.40:5432`). 9) **Egress NGFW (`10.250.0.1`) -> Zewnętrzna baza (`10.30.20.40:5432`)**: NGFW dopasowuje statyczną listę `10.250.10.21` (`K8S-PAYMENTS -> DB-PROD`), przekazuje ruch symetrycznie do bazy, a odpowiedź wraca przez odwrotny `SNAT` -> tunel -> App Pod!'
        },
        {
          term: 'Punkty kontrolne symetrii ścieżki powrotnej i spójności MTU',
          detail: 'Całą 9-skokową ścieżkę utrzymują dwa niezmienniki: (a) **symetryczny powrót** przez stanowy NGFW (wychodzący `SYN` i powrotny `SYN-ACK` MUSZĄ przechodzić przez ten sam VIP pary HA NGFW — nigdy nie omijaj go w powrocie przez wyciekłe trasy IGP na ToR!) oraz (b) **parytet MTU (`1500B` laptop -> `1450B` nakładka VXLAN -> `1500B` baza)** chroniony przez zezwolenia ICMP Type 3 Code 4 na NGFW oraz dynamiczny MSS clamping na bramach VPN.'
        }
      ],
      architectureDetails: [
        'Schemat ASCII pełnej ścieżki pakietu korporacyjnego:\n`[Laptop 10.50.10.25]` --(DNS UDP/53)-> `[Corp DNS 10.10.0.53: A=198.51.100.60]`\n   `|\n   v (Src=10.50.10.25, Dst=198.51.100.60:443)`\n`[Enterprise NGFW 10.250.0.1]` --(Zone Policy + Session Table; Keep Src/Dst IP)--> `[ToR Leaf BGP ECMP]`\n   `|\n   v (Dst MAC=Node-1, Dst IP=198.51.100.60/32 -> DNAT 10.244.1.12:8443 via Local VIP)`\n`[K8s Gateway / Envoy Pod 10.244.1.12]` (TLS Term + HTTPRoute; NEW TCP Src=10.244.1.12 -> ClusterIP 10.96.40.10:8080)\n   `|\n   v (Socket-LB / eBPF maps ClusterIP -> EndpointSlice Pod 10.244.3.28:8080; CiliumIdentity Check)`\n`[App Pod 10.244.3.28]` --(Egress DNS 169.254.20.10; DB TCP/5432 -> Egress GW SNAT Src=10.250.10.21)--> `[NGFW -> DB 10.30.20.40:5432]`',
        'Dlaczego każdy przeskok zostawia jednoznaczny ślad diagnostyczny: nigdy nie zgaduj na ślepo między zespołami („to wina zapory” vs „to wina Kubernetes”). Wykonaj 60-sekundową **bisekcję**: (Skok 1) `dig` na laptopie; (Skok 2) NGFW `show session` (`10.50.10.25 -> 198.51.100.60`); (Skok 3) ToR `show ip route 198.51.100.60/32` liczba ścieżek ECMP; (Skoki 4–5) `kubectl describe gateway,httproute` + logi dostępu Envoy Gateway; (Skoki 6–8) `hubble observe --verdict DROPPED` + `cilium-dbg bpf lb/egress list` + `conntrack -L`; (Skok 9) sesja NGFW (`10.250.10.21 -> 10.30.20.40:5432`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zmieniaj równocześnie produkcyjnych polityk NGFW, route-map BGP na ToR i `excludedCIDRs` w `CiliumEgressGatewayPolicy` podczas awarii P1 — modyfikacja wielu warstw naraz niszczy bisekcję i grozi wyciekiem `PodCIDR` albo asymetrią zapory. Najpierw odizoluj dokładny uszkodzony przeskok telemetrią CLI tylko do odczytu (`show session`, `hubble observe`, `dig`, `ss -tinop`), zanim wdrożysz pojedynczą odwracalną poprawkę.',
        'Deterministyczny rollback: utrzymuj manifesty GitOps dla Kubernetes (`Gateway`, `HTTPRoute`, `Service`, `CiliumNetworkPolicy`, `CiliumEgressGatewayPolicy`), punkty przywracania konfiguracji ToR (`rollback 0` / `configure replace`) oraz migawki zatwierdzeń NGFW (`load config version`). Wycofuj wyłącznie ostatnią zmianę na zidentyfikowanym uszkodzonym przeskoku i potwierdzaj powrót ruchu syntetycznym testem curl + sondą do bazy.'
      ],
      cliTitles: [
        '60-sekundowa macierz diagnostyki skok po skoku (Laptop -> DNS -> NGFW -> ToR -> K8s -> Baza)',
        'Skrypt syntetycznego testu końcowego i walidacji nagłówków w Pythonie Stdlib'
      ],
      expected: 'Simulated evidence (offline lab model): bisekcja czysto rozdziela warstwy: `dig` potwierdza `198.51.100.60`, sesja NGFW wykazuje `ACTIVE` (`C2S: 10.50.10.25 -> 198.51.100.60`), ToR BGP raportuje 4 next-hopy ECMP na węzły robocze, `Gateway` ma `Programmed: True`, `EndpointSlice` zawiera `10.244.3.28` (`ready: true`), `hubble observe` raportuje `FORWARDED` do `eth0` Poda, a Egress Gateway `eth1` wykonuje SNAT zapytań DB na `10.250.10.21` widoczny w sesji NGFW -> baza `5432`.',
      comparisonTable: {
        title: 'Macierz transformacji pakietu i diagnostyki na 9 przeskokach',
        headers: ['Skok', 'Rzeczywiste Src -> Dst IP:Port', 'Logiczna abstrakcja K8s/Corp', 'Najszybsza komenda izolacji'],
        rows: [
          ['1. Zapytanie DNS', '`10.50.10.25` -> `10.10.0.53:53`', 'Rekord `A` ExternalDNS', '`dig checkout.apps.corp.example`'],
          ['2. Brzegowy NGFW (Wejście)', '`10.50.10.25` -> `198.51.100.60:443`', 'Polityka Security Zone', 'PAN `show session all filter`'],
          ['3. ToR BGP ECMP', '`10.50.10.25` -> `198.51.100.60:443`', 'VIP `CiliumLoadBalancerIPPool`', '`show ip route 198.51.100.60/32`'],
          ['4. Gateway Pod (TLS)', 'DNAT `-> 10.244.1.12:8443`', '`Gateway` + TLS `Terminate`', '`kubectl describe gateway`'],
          ['5. Service -> App Pod', '`10.244.1.12` -> `10.244.3.28:8080`', '`HTTPRoute` + `ClusterIP` + `EndpointSlice`', '`hubble observe` / `cilium-dbg bpf lb`'],
          ['6. Egress GW -> Baza', 'SNAT `10.250.10.21` -> `10.30.20.40:5432`', '`CiliumEgressGatewayPolicy`', '`cilium-dbg bpf egress list` + `tcpdump`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy otrzymują `504 Gateway Timeout` pod `https://checkout.apps.corp.example`: NGFW pokazuje dopuszczony przychodzący `SYN` do `198.51.100.60:443` i TLS na Gateway kończy się poprawnie, lecz checkout zawodzi',
          causes: [
            'Przeskoki wejściowe 1–4 (DNS -> NGFW -> ToR -> Gateway) zakończyły się sukcesem! Awaria leży dalej w przeskokach 5–9: albo `EndpointSlice` ma `0` gotowych Podów, albo `CiliumNetworkPolicy` odrzuciła wyjście Poda do bazy `5432`, ALBO `CiliumEgressGatewayPolicy` nie wykonała SNAT na `10.250.10.21` w stronę NGFW bazy!'
          ],
          resolution: [
            'Prowadź bisekcję od skoku 5 naprzód: sprawdź `kubectl get endpointslices`, uruchom `hubble observe --namespace app-payments --verdict DROPPED` i zweryfikuj sesję Egress NGFW `10.250.10.21 -> 10.30.20.40:5432` — wskazując uszkodzony przeskok w mniej niż 60 sekund.'
          ]
        },
        {
          symptom: 'Klienci okresowo nie kończą uścisku dłoni TLS (retransmisje `TCP SYN` przy zeru `SYN-ACK`) tuż po dodaniu drugiego przełącznika ToR leaf do Cilium BGP ECMP',
          causes: [
            'Asymetryczny routing powrotny przez stanową zaporę ALBO zawiodło `externalTrafficPolicy: Local`, ponieważ świeżo podłączony przełącznik ToR nie miał poprawnej trasy powrotnej lub jeden węzeł ogłosił `/32` VIP zanim zbiegła jego mapa LB albo został zablokowany przez `rp_filter=1`!'
          ],
          resolution: [
            'Sprawdź `cilium bgp routes advertised` na WSZYSTKICH węzłach, zbadaj liczniki NGFW pod kątem odrzuceń asymetrycznych `non-syn`, zweryfikuj `sysctl net.ipv4.conf.all.rp_filter` oraz zbierz równocześnie `tcpdump` na łączu ToR `eth0` i w Gateway Pod.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Na korporacyjnej ścieżce `Laptop -> NGFW -> ToR BGP VIP -> K8s Gateway (Envoy) -> ClusterIP -> App Pod` dlaczego App Pod widzi IP Gateway Poda (`10.244.1.12`) jako źródłowe IP TCP zamiast IP laptopa (`10.50.10.25`), nawet przy `externalTrafficPolicy: Local`?',
          a: '`externalTrafficPolicy: Local` zachowuje źródłowe IP warstwy L3 laptopa (`10.50.10.25`) WYŁĄCZNIE aż do **Gateway Envoy Poda** (`10.244.1.12`)! Ponieważ Gateway kończy klienckie TLS w warstwie L7 i otwiera **zupełnie nowe połączenie TCP do backendu** na `ClusterIP` (`10.96.40.10`), źródłowym IP warstwy L3 staje się `10.244.1.12` — natomiast pierwotny adres klienta wędruje wyżej w warstwie L7 wewnątrz nagłówka HTTP `X-Forwarded-For`.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy diagnozujesz awarię, w której `https://checkout.apps.corp.example` zwraca HTTP `502` lub `504` po udanym TLS, które przeskoki w 9-skokowym łańcuchu korporacyjnym są NATYCHMIAST udowodnione jako sprawne?',
          a: 'Poprawne uzgodnienie TLS oraz odpowiedź HTTP `502`/`504` z Gateway natychmiast dowodzą zdrowia **przeskoków od 1 do 4**: firmowy DNS zwrócił właściwy VIP, brzegowy NGFW przepuścił symetrycznie TCP/443, ToR BGP ECMP skierował ruch do żywego węzła Gateway, a nasłuch i certyfikat TLS K8s `Gateway` zadziałały! Diagnostykę zaczynamy od razu od **przeskoku 5+** (`HTTPRoute` -> `EndpointSlice` -> App Pod -> Egress Gateway -> Baza danych).',
          difficulty: 'Principal'
        },
        {
          q: 'Na których dokładnie przeskokach w pełnym śledzeniu `Laptop -> Gateway -> App Pod -> Cilium Egress Gateway -> External DB` zachodzą translacje **DNAT** oraz **SNAT**?',
          a: '**DNAT nr 1** zachodzi na węźle roboczym Gateway, tłumacząc `LoadBalancer VIP (198.51.100.60:443)` -> `Gateway Pod (10.244.1.12:8443)`. **DNAT nr 2** (lub gniazdowa translacja Socket-LB) tłumaczy `ClusterIP (10.96.40.10:8080)` -> `App Pod (10.244.3.28:8080)`. **SNAT** zachodzi na węźle `CiliumEgressGateway`, przepisując `App Pod (10.244.3.28)` -> statyczny `egressIP (10.250.10.21)` przed przejściem przez wyjściowy NGFW do zewnętrznej bazy danych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: pełne ćwiczenie 9-skokowej bisekcji od sondy syntetycznej po audyt wyjścia do bazy danych',
        objectives: [
          'Prześledzić dokładne mutacje nagłówków (`Src/Dst IP`, `DNAT`, `SNAT`, `X-Forwarded-For`) na każdym przeskoku żądania korporacyjnego Kubernetes.',
          'Zlokalizować wstrzyknięte usterki w DNS, `ReferenceGrant` Gateway, `CiliumNetworkPolicy` oraz `excludedCIDRs` Egress Gateway w czasie `< 60s`.'
        ],
        steps: [
          'Uruchom `probe_hop_endpoint` (lub `curl -vk`) przeciwko labowemu `Gateway` za `CiliumLoadBalancerIPPool` -> `HTTPRoute` -> Pod backendowy odpytujący testowy serwer PostgreSQL/TCP przez `CiliumEgressGatewayPolicy`.',
          'Zbierz równoległe dowody na każdej warstwie: `dig`, `kubectl get gateway,httproute,endpointslices`, `hubble observe --last 20`, `cilium-dbg bpf lb list` i `cilium-dbg bpf egress list`.',
          'Wstrzyknij po 1 usterce naraz (usunięcie `ReferenceGrant`, blokada `NetworkPolicy` na Podzie lub brak `excludedCIDRs` w Egress GW) i przećwicz wskazanie dokładnego uszkodzonego przeskoku wyłącznie z 60-sekundowej macierzy telemetrii.'
        ]
      }
    }
  );
})();
