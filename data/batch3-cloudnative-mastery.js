/**
 * Batch 3 Deep Curriculum: Cloud-Native, Linux Kernel Networking, Container/Kubernetes, Cilium & Calico (+25 Topics)
 * Extends the 'cloud-native' vendor domain from 10 -> 35 topics on window.LEARNING_HUB.vendors.
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cloudNative = vendors.find(v => v.id === 'cloud-native');
  if (!cloudNative) return;

  const ensureCategory = catDef => {
    let cat = cloudNative.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      cloudNative.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (catDef, subDef) => {
    const cat = ensureCategory(catDef);
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(catDef, subDef);
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof cloudNative.estimatedHours === 'number') {
        cloudNative.estimatedHours += hours;
      }
    }
  };

  if (Array.isArray(cloudNative.officialDocs)) {
    const extraDocs = [
      { label: 'Linux Kernel Networking Documentation', url: 'https://docs.kernel.org/networking/' },
      { label: 'Linux Kernel IP Sysctl Reference', url: 'https://docs.kernel.org/networking/ip-sysctl.html' },
      { label: 'Docker Engine Networking Drivers Guide', url: 'https://docs.docker.com/engine/network/' },
      { label: 'Kubernetes Services & Virtual IPs Docs', url: 'https://kubernetes.io/docs/concepts/services-networking/service/' },
      { label: 'Cilium Bandwidth Manager & BBR Guide', url: 'https://docs.cilium.io/en/stable/network/kubernetes/bandwidth-manager/' },
      { label: 'Cilium Egress Gateway Documentation', url: 'https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/' },
      { label: 'Project Calico Typha & Scaling Guide', url: 'https://docs.tigera.io/calico/latest/operations/typha' }
    ];
    for (const doc of extraDocs) {
      if (!cloudNative.officialDocs.some(d => d.url === doc.url)) {
        cloudNative.officialDocs.push(doc);
      }
    }
  }

  const CAT_LINUX_KERNEL = {
    id: 'linux-kernel-networking',
    name: 'Linux Kernel Networking, Routing, Netfilter & Diagnostics',
    icon: '🐧',
    summary: 'Deep Linux kernel packet forwarding mechanics: netns/veth/bridges vs OVS, policy routing & ECMP L3/L4 hashing, ARP/NDP garbage collection & ARP flux, LACP bonding/VLANs/VRFs, nf_conntrack & nftables, SNAT/MASQUERADE/rp_filter, PMTUD/MSS clamping, and ss/nstat/ethtool/dropwatch kernel telemetry.'
  };

  const SUB_LINUX_L2_L3 = {
    id: 'linux-isolation-switching-routing',
    name: 'Network Namespaces, Policy Routing, Neighbor Tables, LACP & VRF',
    summary: 'Kernel namespace isolation, veth/bridge VLAN filtering vs Open vSwitch, ip rule policy routing and multipath ECMP hashing, ARP/NDP neighbor state GC thresholds & ARP flux, and 802.3ad LACP + 802.1Q + Linux VRF L3MDEV forwarding.'
  };

  const SUB_LINUX_NETFILTER_DIAG = {
    id: 'linux-netfilter-mtu-diagnostics',
    name: 'Netfilter Conntrack, NAT/rp_filter, PMTUD/MSS & Kernel Drop Forensics',
    summary: 'Netfilter hook traversal, nf_conntrack hash buckets and silent table-full drops, nftables sets, SNAT/MASQUERADE vs rp_filter asymmetric drops, PMTUD Type 3 Code 4 blackholes with GSO/GRO & MSS clamping, and ss/nstat/ethtool/dropwatch/SoftIRQ diagnostics.'
  };

  const CAT_CONTAINER_K8S = {
    id: 'container-k8s-network-engineering',
    name: 'Container & Kubernetes Network Engineering',
    icon: '🐳',
    summary: 'Container and Kubernetes packet plumbing from Docker bridge/host/overlay/macvlan/ipvlan drivers and 127.0.0.11 DNS through Pod/Node IPAM, Service VIPs, EndpointSlices & Topology Aware Routing, CoreDNS ndots:5 & NodeLocal DNSCache, kube-proxy modes, Gateway API & ExternalDNS, and enterprise Palo Alto/FortiGate NGFW integration.'
  };

  const SUB_CONTAINER_SERVICES = {
    id: 'container-pod-ipam-services',
    name: 'Container Drivers, Pod/Node IPAM, Service VIPs & EndpointSlices',
    summary: 'Docker bridge/docker0/host/macvlan/ipvlan/overlay mechanics, Kubernetes PodCIDR IPAM exhaustion & node routes, ClusterIP/NodePort/LoadBalancer/Headless Service models, and EndpointSlices + Topology Aware Routing vs conntrack race conditions.'
  };

  const SUB_K8S_DNS_GW_NGFW = {
    id: 'k8s-dns-proxy-gateway-ngfw',
    name: 'CoreDNS, kube-proxy Modes, Gateway API & Enterprise NGFW Integration',
    summary: 'CoreDNS loop/forward plugins, ndots:5 amplification & NodeLocal DNSCache, kube-proxy iptables/IPVS/nftables/eBPF modes & graceful termination blackholes, Ingress vs Gateway API + ExternalDNS + MetalLB/Cilium VIPs, and Palo Alto/FortiGate NGFW integration.'
  };

  const CAT_CNI_DEEP = {
    id: 'cilium-calico-cni-deep-dive',
    name: 'Cilium eBPF, Calico Scale & End-to-End Enterprise Packet Traces',
    icon: '⚡',
    summary: 'Deep CNI engineering across Cilium eBPF hooks (connect/sendmsg, tc, XDP, bpf_lxc tail calls), CiliumIdentity vs IP firewalls, Hubble flow/drop forensics, Cilium BGP v2 + LB-IPAM ToR peering, Native vs Encap + EDT/BBR, Calico BIRD Route Reflectors & Typha scaling, CrossSubnet IPIP/VXLAN offload traps, and a full hop-by-hop enterprise Kubernetes packet trace.'
  };

  const SUB_CILIUM_DEEP = {
    id: 'cilium-ebpf-bgp-observability',
    name: 'Cilium eBPF Datapath, Identity Security, Hubble & ToR BGP Peering',
    summary: 'Cilium socket/tc/XDP hooks and bpf_lxc tail calls, numeric CiliumIdentity caching vs IP ACL churn, Hubble ring-buffer drop debugging & cilium monitor decoding, Cilium BGP Control Plane v2 + LB-IPAM Arista/Juniper/Cisco ToR integration, and Native Routing vs VXLAN/Geneve + EDT/BBR.'
  };

  const SUB_CALICO_E2E = {
    id: 'calico-scale-e2e-packet-traces',
    name: 'Calico BIRD/Typha Scale, Tunnel Offload Tshoot & Enterprise Packet Trace',
    summary: 'Calico BIRD BGP Route Reflectors, Typha fan-out scaling & IPPool block affinity/borrowing, CrossSubnet IPIP vs VXLAN NIC checksum offload bugs & calicoctl policy triage, and complete hop-by-hop enterprise packet walk from client laptop through NGFW, Gateway, Service, and Pod to external database.'
  };

  // ---------------------------------------------------------------------------
  // 1. cn-linux-netns-veth-bridge
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_L2_L3,
    {
      id: 'cn-linux-netns-veth-bridge',
      title: 'Linux Network Namespaces (netns), veth Pairs, Bridge VLAN Filtering & OVS Comparison',
      level: 'Senior',
      studyTime: '3h',
      tags: ['Linux', 'netns', 'veth', 'Bridge', 'VLAN Filtering', 'FDB', 'OVS', 'iproute2'],
      reviewDate: '2026-12-17',
      designBrief: 'Construct isolated Linux network namespaces wired through veth pairs into a VLAN-aware Linux bridge (vlan_filtering 1), inspect FDB MAC aging and STP states, and evaluate Linux bridge vs Open vSwitch (OVS) trade-offs.',
      overview: 'Every container runtime and Kubernetes node relies on two Linux kernel primitives at its foundation: network namespaces (`netns`) to isolate L2/L3 stacks, and virtual Ethernet (`veth`) pairs to punch packets across namespace boundaries. When bridging multiple workloads on a host, senior engineers replace legacy multi-bridge spaghetti (`br-vlan10`, `br-vlan20`) with a single VLAN-aware Linux bridge (`vlan_filtering 1`) managed via `bridge fdb` and `bridge vlan`—or select Open vSwitch (`ovs-vswitchd` + kernel megaflow cache) when OpenFlow programmatic matching and tunnel offload are required.',
      keyConcepts: [
        {
          term: 'Network Namespace (`netns`) Isolation Scope',
          detail: 'Each `netns` holds an independent instance of network devices, loopback (`lo`), IPv4/IPv6 addresses, routing tables (`FIB`), neighbor tables (ARP/NDP), socket tables, and `netfilter`/`nftables` hooks. Processes enter via `setns()` (`ip netns exec` or `nsenter -t <PID> -n`); note that some kernel tunables under `/proc/sys/net/` are per-netns while global hardware limits (like `nf_conntrack_max` or NIC ring buffers) remain shared or init_net-scoped.'
        },
        {
          term: 'Virtual Ethernet (`veth`) Pipe Mechanics & Offload Inheritance',
          detail: 'A `veth` pair behaves like a full-duplex crossover Ethernet patch cable: calling `dev_queue_xmit()` on peer A triggers `netif_rx()` directly on peer B inside another namespace (bypassing physical NIC DMA). Keep both sides `UP` and verify `MTU` parity—mismatched MTUs between Pod `eth0` and host `veth` silently drop oversized egress frames. Also remember `veth` disables hardware checksum/TSO validation in software (`tx-checksumming` checks only if needed on egress to real NICs).'
        },
        {
          term: 'VLAN-Aware Linux Bridge (`vlan_filtering 1`) & `bridge fdb` / `bridge vlan`',
          detail: 'Enabling `ip link set br0 type bridge vlan_filtering 1` turns a single Linux bridge into an IEEE 802.1Q virtual switch (replacing one-bridge-per-VLAN sprawl). Ports carry explicit PVID/untagged access memberships (`bridge vlan add dev veth1 vid 100 pvid untagged`) or trunks (`bridge vlan add dev eth1 vid 100,200`), while `bridge fdb show` exposes learned MAC-to-port bindings and `ageing_time` (default `300s`).'
        },
        {
          term: 'Hairpin Mode (`hairpin on`) & `br_netfilter` Trap',
          detail: 'By default, a Linux bridge drops frames attempting to exit the same port they entered (split-horizon). Container/VM NAT hairpinning (Pod A -> Service VIP -> DNAT back to Pod A via the same `cni0` bridge) requires enabling `bridge link set dev <veth> hairpin on`. Additionally, loading the `br_netfilter` kernel module with `net.bridge.bridge-nf-call-iptables=1` passes L2 bridged frames through L3 `iptables`/`nftables`—powerful for Docker/K8s filtering, but catastrophic to throughput if left enabled unintentionally on pure L2 hypervisors.'
        },
        {
          term: 'Linux Bridge vs Open vSwitch (OVS)',
          detail: 'Native Linux bridge runs entirely inside the kernel with deterministic CPU cost, zero userspace daemon dependencies, and hardware switchdev offload support on smartNICs/NOS (Cumulus/SONiC). Open vSwitch adds OpenFlow pipeline tables, stateful conntrack actions, and native VXLAN/Geneve/GRE ports via an `ovs-vswitchd` userspace slowpath + kernel datapath megaflow cache—at the cost of userspace upcall latency spikes on high flow churn.'
        }
      ],
      architectureDetails: [
        'Packet Walk Inside a VLAN-Aware Linux Bridge Host: A packet sent by process inside `netns-app1` traverses `netns-app1` routing/netfilter -> `eth0` (`veth1a`) -> crosses into host `root netns` on `veth1b` -> enters `br0` ingress (`br_handle_frame`). If `vlan_filtering=1` and `veth1b` has `pvid 110 untagged`, the bridge pushes internal VLAN tag `110`, looks up `(VLAN 110, dstMAC)` in `bridge fdb`, and either forwards out tagged trunk `eth1` (to physical ToR switch) or strips VLAN `110` toward an untagged local `veth2b` peer.',
        'Physical ToR Switch & Enterprise Integration: Never run STP (`stp_state 1`) on host bridges facing ToR MLAG/vPC/EVPN server access ports unless explicitly coordinated—unexpected Linux BPDUs trigger `BPDU Guard` port-errdisable on Cisco/Arista/Juniper ToRs! Disable STP (`stp_state 0`) on leaf-attached container bridges and rely on loop-free L3/veth topologies or hardware LACP + switch-side `spanning-tree portfast edge` / `bpduguard`.',
        'Preconditions & Operational Risk Warning: Toggling `vlan_filtering 1` on an active Linux bridge carrying production VM or container traffic immediately drops all untagged/tagged traffic until every enslaved port and the bridge self-interface (`bridge vlan add dev br0 vid <ID> self`) receives explicit VLAN entries! Similarly, loading `br_netfilter` unexpectedly subjects high-rate L2 east-west bridged streams to host `nf_conntrack` and firewall rules.',
        'Deterministic Rollback: Before modifying live bridges or `br_netfilter` sysctls, capture `ip -d link show`, `bridge vlan show`, `bridge fdb show`, and `sysctl net.bridge` to `/tmp/net-baseline.txt`. To revert a test topology cleanly, delete only the disposable bridge and `netns` objects (`ip netns del ns-app1; ip netns del ns-app2; ip link del br-lab`), which automatically tears down attached `veth` pairs without impacting host management interfaces.'
      ],
      cliConfigs: [
        {
          title: 'Build Two netns Wired via veth into a VLAN-Aware Linux Bridge (Lab Only)',
          platform: 'Linux 6.x / iproute2 (Disposable Lab VM or Root Shell)',
          code: `# 1. Create isolated namespaces and VLAN-filtering bridge (STP off for host leaf safety)
ip netns add ns-web
ip netns add ns-db
ip link add br-lab type bridge vlan_filtering 1 stp_state 0 ageing_time 300
ip link set br-lab up

# 2. Create veth pairs, attach host ends to br-lab, move peer ends into namespaces
ip link add veth-web-h type veth peer name eth0 netns ns-web
ip link add veth-db-h  type veth peer name eth0 netns ns-db
ip link set veth-web-h master br-lab up
ip link set veth-db-h  master br-lab up

# 3. Assign VLAN 110 (PVID + untagged) to both access veth ports & enable hairpin if NAT loopback needed
bridge vlan del dev veth-web-h vid 1
bridge vlan del dev veth-db-h  vid 1
bridge vlan add dev veth-web-h vid 110 pvid untagged
bridge vlan add dev veth-db-h  vid 110 pvid untagged
bridge link set dev veth-web-h hairpin on

# 4. Configure namespace loopbacks and IPs (RFC 5737 TEST-NET-1)
ip -n ns-web link set lo up
ip -n ns-web addr add 192.0.2.11/24 dev eth0
ip -n ns-web link set eth0 up
ip -n ns-db link set lo up
ip -n ns-db addr add 192.0.2.12/24 dev eth0
ip -n ns-db link set eth0 up

# Rollback: ip netns del ns-web; ip netns del ns-db; ip link del br-lab`
        },
        {
          title: 'Inspect netns veth Peer Index, Bridge FDB, VLAN Table & OVS Datapath',
          platform: 'Linux 6.x Diagnostic CLI (iproute2 / bridge / ovs-dpctl)',
          code: `# 1. Match container eth0 iflink to host veth interface index
ip -n ns-web link show eth0
cat /sys/class/net/veth-web-h/ifindex

# 2. Inspect VLAN memberships and dynamic MAC learning table on br-lab
bridge vlan show
bridge fdb show br br-lab | grep -v permanent

# 3. Check bridge port hairpin / isolated / bpdu_guard flags & br_netfilter sysctls
bridge -d link show dev veth-web-h
sysctl -a 2>/dev/null | grep "net.bridge.bridge-nf-call"

# 4. Test namespace-to-namespace forwarding and compare OVS megaflows (if OVS installed)
ip netns exec ns-web ping -c 3 192.0.2.12
# ovs-vsctl show && ovs-appctl dpif/dump-flows br-int`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `bridge vlan show` displays `veth-web-h` and `veth-db-h` with `110 PVID Egress Untagged`; `ip netns exec ns-web ping -c 3 192.0.2.12` returns `0% packet loss`; `bridge fdb show br br-lab` lists both namespace MAC addresses on VLAN `110` dynamically learned against their respective host `veth` ports.',
      comparisonTable: {
        title: 'Linux Kernel Bridge vs Open vSwitch (OVS) for Container & VM Fabrics',
        headers: ['Dimension', 'Linux Bridge (`vlan_filtering 1`)', 'Open vSwitch (`ovs-vswitchd` + kmod)'],
        rows: [
          ['Control Plane', 'In-kernel netlink (`iproute2` / `systemd-networkd`)', 'Userspace `ovsdb-server` + `ovs-vswitchd` OpenFlow'],
          ['Packet Fastpath', '100% kernel L2 FDB + VLAN lookup; zero upcalls', 'Kernel megaflow cache; first packet per flow upcalls to userspace'],
          ['Tunnel / SDN Flexibility', 'Requires external VXLAN/netfilter scripting', 'Native OpenFlow, VXLAN/Geneve, OVN distributed L3/NAT'],
          ['Failure Blast Radius', 'No userspace daemon to crash or stall', '`ovs-vswitchd` crash stops new flow installation until restart']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two containers attached to the same VLAN-filtering Linux bridge cannot ping each other even though both `veth` interfaces show `UP` and have matching `/24` IPs',
          causes: [
            'Default PVID `1` was deleted or `vlan_filtering 1` was enabled without adding `vid 110 pvid untagged` on one of the `veth` slave ports.',
            'Or `br_netfilter` is loaded (`bridge-nf-call-iptables=1`) and a host `FORWARD` policy (`DOCKER-USER` / `iptables -P FORWARD DROP`) is silently dropping bridged frames.'
          ],
          resolution: [
            'Run `bridge vlan show` and verify both `veth` ports share the exact same `PVID` and `Egress Untagged` VLAN ID.',
            'Inspect `sysctl net.bridge.bridge-nf-call-iptables` and `nft list ruleset` / `iptables -L FORWARD -v -n` to rule out L3 netfilter interception of L2 frames.'
          ]
        },
        {
          symptom: 'Connecting a Linux bridge on a KVM/container host to a physical Cisco/Arista ToR switch causes the ToR port to immediately enter `err-disabled` (`bpduguard`)',
          causes: [
            'The Linux bridge was created with `stp_state 1` (STP enabled), transmitting IEEE 802.1D BPDUs toward a ToR access/trunk port configured with `spanning-tree bpduguard enable`.'
          ],
          resolution: [
            'Set `ip link set <bridge> type bridge stp_state 0` (or enable `bridge link set dev <uplink> guard on` where appropriate) and verify loop-free uplink LACP bonding before clearing `err-disabled` on the ToR switch.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does enabling `net.bridge.bridge-nf-call-iptables=1` via `br_netfilter` surprise engineers debugging pure L2 bridged traffic on a Linux host?',
          a: 'Normally, a Linux L2 bridge switches frames strictly using Ethernet MAC/VLAN tables without touching L3 IP `iptables`/`nftables` chains. When `br_netfilter` is loaded and `bridge-nf-call-iptables=1` (often pulled in automatically by Docker or kube-proxy), the bridge injects L2 frames into L3 `PREROUTING`, `FORWARD`, and `POSTROUTING` netfilter hooks—meaning host firewall rules, `DROP` default policies, and `nf_conntrack` limits suddenly intercept or drop pure same-VLAN bridged frames.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `hairpin on` on a Linux bridge port enable a Pod or container to reach its own Service VIP, and what happens if it is disabled?',
          a: 'When Pod A connects to a ClusterIP VIP that `kube-proxy` DNATs back to Pod A itself, the packet leaves Pod A on `vethA` into bridge `cni0`, gets DNATed, and must route right back out `vethA` to Pod A. Standard Ethernet bridge split-horizon forbids sending frames back out the ingress port, silently dropping the packet unless `bridge link set dev vethA hairpin on` is enabled (or socket-level eBPF/Cilium intercepts the connect syscall beforehand).',
          difficulty: 'Principal'
        },
        {
          q: 'Why is a single VLAN-filtering Linux bridge (`vlan_filtering 1`) preferred over creating 50 separate bridges (`br-10`, `br-20`, ...) on multi-tenant Linux servers?',
          a: 'Creating one bridge per VLAN requires creating 50 VLAN subinterfaces (`eth0.10`, `eth0.20`) and 50 independent bridge objects with separate FDB tables and netdev overhead. A single `vlan_filtering 1` bridge lets the kernel maintain one physical trunk uplink (`eth0`), tag/untag frames cleanly using `bridge vlan` PVID metadata, and easily offload VLAN FDB entries to `switchdev`-capable NICs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build a VLAN-Aware Linux Bridge Between Isolated Namespaces & Verify FDB',
        objectives: [
          'Isolate two workloads in separate Linux `netns` instances wired via `veth` pairs into a single `vlan_filtering 1` bridge.',
          'Observe failure when VLAN PVIDs mismatch (VLAN 110 vs VLAN 120) and confirm FDB learning.'
        ],
        steps: [
          'Run the Config 1 commands on a disposable Linux VM to create `ns-web`, `ns-db`, and `br-lab` with `vlan_filtering 1`.',
          'Verify `ip netns exec ns-web ping -c 3 192.0.2.12` succeeds and check `bridge fdb show br br-lab`.',
          'Inject fault: move `veth-db-h` to `vid 120 pvid untagged`, observe ping timeout, restore `vid 110`, and roll back cleanly with `ip netns del` + `ip link del br-lab`.'
        ]
      },
      references: [
        { label: 'Linux Kernel Ethernet Bridge Documentation', url: 'https://docs.kernel.org/networking/bridge.html' },
        { label: 'Linux man-pages: ip-netns(8)', url: 'https://man7.org/linux/man-pages/man8/ip-netns.8.html' },
        { label: 'Linux man-pages: bridge(8)', url: 'https://man7.org/linux/man-pages/man8/bridge.8.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. cn-linux-pbr-iprule-ecmp
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_L2_L3,
    {
      id: 'cn-linux-pbr-iprule-ecmp',
      title: 'Linux Policy-Based Routing (ip rule), Custom Tables, fwmark & ECMP L3/L4 Hashing',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Linux', 'PBR', 'ip rule', 'fwmark', 'ECMP', 'fib_multipath_hash_policy', 'nexthop'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate multi-homed return-path asymmetry via Linux ip rule priority tables and nftables fwmark persistence, and tune ECMP L3 vs L4/5-tuple multipath hashing using fib_multipath_hash_policy.',
      overview: 'A single Linux `main` routing table fails immediately on dual-homed hosts, bastion gateways, and Kubernetes nodes carrying separate management, ingress, and overlay transit NICs—because destination-only `main` lookup routes replies out the single default gateway regardless of ingress interface. Linux Policy-Based Routing (`RPDB` via `ip rule`), paired with `nftables` `fwmark` sticky connection marking and `iproute2` ECMP `nexthop` multipath groups (`fib_multipath_hash_policy=1`), gives network engineers deterministic per-source, per-VRF, and symmetric 5-tuple multipath forwarding inside the kernel.',
      keyConcepts: [
        {
          term: 'Routing Policy Database (RPDB) & Priority Evaluation (`ip rule`)',
          detail: 'Linux evaluates `ip rule` entries sequentially by ascending numeric preference (`0: local`, `32766: main`, `32767: default`). Unlike longest-prefix-match inside a single routing table, the FIRST `ip rule` matching packet criteria (`from`, `to`, `iif`, `fwmark`, `l3mdev`) whose target routing table yields a route terminates lookup immediately (unless `unreachable`/`throw` forces continuation).'
        },
        {
          term: 'Custom Routing Tables & Missing Subnet Scope Hazard',
          detail: 'When creating dedicated table `100` (`isp-a`) and `200` (`isp-b`), putting ONLY `default via <gw>` inside table `100` causes traffic destined for local connected subnets or Kubernetes Pod CIDRs (`10.244.0.0/16`) matching `from <isp-a-ip>` to exit to the ISP gateway instead of hitting `main`! Always copy connected/internal routes into policy tables OR insert higher-priority `suppress_prefixlength 0` / explicit `to 10.0.0.0/8 lookup main` rules.'
        },
        {
          term: 'Stateful Connection `fwmark` via `nftables` `ct mark`',
          detail: 'Matching solely on `from <VIP>` fails when an appliance DNATs traffic or load-balances across WAN links with dynamic source IPs. In `nftables`, mark incoming `PREROUTING` packets arriving on `eth1` with `ct mark set 0x1`, restore `meta mark set ct mark` on outbound packets in `OUTPUT`/`PREROUTING`, and match `ip rule add fwmark 0x1 lookup 101` so reply packets ALWAYS exit the exact interface the SYN entered.'
        },
        {
          term: 'Linux ECMP `nexthop` Objects & `fib_multipath_hash_policy`',
          detail: 'Legacy `net.ipv4.fib_multipath_hash_policy=0` (default on many kernels) hashes ECMP routes strictly on L3 `(src IP, dst IP)`—causing 100% of traffic between a load balancer VIP and a backend node (or VXLAN tunnel endpoints) to pin onto a single uplink! Setting `fib_multipath_hash_policy=1` enables L4 5-tuple hashing `(src IP, dst IP, proto, src port, dst port)`, while modern Linux `ip nexthop` objects enable resilient hashing without rehashing every active flow when one member flaps.'
        }
      ],
      architectureDetails: [
        'Packet Routing Decision Point (`OUTPUT` Reroute Check): For locally originated sockets (e.g., an NGINX or Envoy proxy replying on a socket), Linux performs an initial route lookup in `OUTPUT` before netfilter `mangle`/`nftables` marks the packet. If an `nftables` `route` hook sets `meta mark` during `OUTPUT`, the kernel automatically detects the mark change and executes a **reroute check (`ip_route_me_harder`)** against `ip rule`, switching the egress interface cleanly before `POSTROUTING` SNAT.',
        'Resilient Nexthop Groups vs Classic ECMP: Standard `ip route add ... nexthop via A nexthop via B` recalculates modulo-N hashes across ALL flows whenever one neighbor fails. Linux >= 5.12 `ip nexthop add id 100 group 1/2 type resilient buckets 128 idle_timer 120` mimics hardware switch resilient ECMP—preserving bucket affinity for healthy flows during single-link maintenance!',
        'Preconditions & Operational Risk Warning: Adding an `ip rule` pointing to a completely empty custom routing table causes the lookup to fall through to `main`, whereas pointing to a table containing `0.0.0.0/0` without `suppress_prefixlength 0` or RFC 1918 exceptions immediately hijacks SSH management, DNS, and internal cluster traffic onto the default WAN gateway! Also test `rp_filter` (`2` loose vs `1` strict) whenever `ip rule` directs asymmetric paths.',
        'Deterministic Rollback: Never flush all rules (`ip rule flush` deletes `0: local` and `32766: main`, bricking all networking!). Always assign explicit unique priority numbers (`pref 1010`, `pref 1020`) and roll back selectively via `ip rule del pref 1010` and `ip route flush table 101` (and `sysctl -w net.ipv4.fib_multipath_hash_policy=0` if reverting ECMP hashing).'
      ],
      cliConfigs: [
        {
          title: 'Multi-Homed Symmetric Policy Routing with Safe Main Fallback & fwmark Persistence',
          platform: 'Linux 6.x / iproute2 + nftables (Kernel >= 5.10)',
          code: `# 1. Populate dedicated routing tables 101 (ISP-A) and 102 (ISP-B)
ip route add 198.51.100.0/24 dev eth1 scope link table 101
ip route add default via 198.51.100.1 dev eth1 table 101
ip route add 203.0.113.0/24 dev eth2 scope link table 102
ip route add default via 203.0.113.1 dev eth2 table 102

# 2. Protect internal/main more-specific routes FIRST with suppress_prefixlength 0
ip rule add pref 900 lookup main suppress_prefixlength 0
ip rule add pref 1010 from 198.51.100.10/32 lookup 101
ip rule add pref 1020 from 203.0.113.10/32 lookup 102
ip rule add pref 1030 fwmark 0x66 lookup 102

# 3. Persist ingress interface mark in conntrack via nftables for stateful reply symmetry
nft add table inet pbr_mark
nft add chain inet pbr_mark prerouting '{ type filter hook prerouting priority mangle; policy accept; }'
nft add chain inet pbr_mark output     '{ type route  hook output     priority mangle; policy accept; }'
nft add rule  inet pbr_mark prerouting iifname "eth2" ct state new ct mark set 0x66
nft add rule  inet pbr_mark prerouting ct mark 0x66 meta mark set ct mark
nft add rule  inet pbr_mark output     ct mark 0x66 meta mark set ct mark

# Rollback: ip rule del pref 900; ip rule del pref 1010; ip rule del pref 1020; ip rule del pref 1030; nft delete table inet pbr_mark`
        },
        {
          title: 'Tune L4 5-Tuple ECMP Hashing, Resilient Nexthop Groups & Trace Actual FIB Selection',
          platform: 'Linux 6.x / iproute2 & sysctl (Kernel >= 5.12 for resilient nexthops)',
          code: `# 1. Enable L4 5-tuple ECMP hashing (crucial for VXLAN/VIPs/single-pair flows!)
sysctl -w net.ipv4.fib_multipath_hash_policy=1
sysctl -w net.ipv6.fib_multipath_hash_policy=1

# 2. Create resilient ECMP nexthop group across two ToR leaf uplinks (eth1, eth2)
ip nexthop add id 11 via 10.10.0.1 dev eth1
ip nexthop add id 12 via 10.10.0.3 dev eth2
ip nexthop add id 100 group 11/12 type resilient buckets 128 idle_timer 120
ip route replace 10.244.0.0/16 nhid 100

# 3. Verify exact FIB decision for specific 5-tuples, fwmarks & source IPs
ip rule show
ip route get 10.244.50.10 from 10.10.0.10 sport 45120 dport 443 ipproto tcp
ip route get 8.8.8.8 from 203.0.113.10 mark 0x66`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `ip route get 8.8.8.8 from 203.0.113.10 mark 0x66` resolves strictly via `dev eth2 src 203.0.113.10 table 102`, while `ip route get 10.20.30.5 from 203.0.113.10` hits `pref 900 suppress_prefixlength 0` and stays on internal corporate routing in `main`. With `fib_multipath_hash_policy=1`, varying `sport` spreads `ip route get` across `nexthop id 11` and `id 12`.',
      comparisonTable: {
        title: 'Linux ECMP `fib_multipath_hash_policy` Values',
        headers: ['Policy Value', 'Tuple Fields Hashed', 'Best Fit', 'Failure Mode if Misapplied'],
        rows: [
          ['`0` (Legacy Default)', 'L3 only: `(src IP, dst IP)`', 'Many distinct client/server IPs', 'Pins 100% of VXLAN/VIP/NAT traffic onto 1 physical NIC'],
          ['`1` (L4 5-Tuple)', 'L3 + L4 `(sport, dport, proto)`', 'ToR ECMP, NAT gateways, VXLAN underlays', 'Requires UDP/TCP L4 ports; falls back to L3 for fragments/ICMP'],
          ['`3` (Custom Bitmask)', 'Configurable inner/outer fields via `fib_multipath_hash_fields`', 'Encapsulated inner-flow hashing (GRE/VXLAN)', 'Ignored on kernels older than 5.13']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Adding a source-based `ip rule from 203.0.113.10 lookup 102` fixes external ISP-B access, yet breaks SSH/Prometheus monitoring from internal `10.50.0.0/16` subnets',
          causes: [
            'Table `102` only contained `default via 203.0.113.1` and lacked internal corporate routes, and no `suppress_prefixlength 0` rule existed above `pref 1020` to resolve specific routes from `main` first.'
          ],
          resolution: [
            'Insert `ip rule add pref 900 lookup main suppress_prefixlength 0` (which matches every non-`0.0.0.0/0` route in `main` first) and re-test `ip route get 10.50.10.20 from 203.0.113.10`.'
          ]
        },
        {
          symptom: 'Server has two 25GbE ToR uplinks configured in ECMP, yet `ifstat` shows 24 Gbps on `eth1` and 0.1 Gbps on `eth2` during inter-node VXLAN/NAT traffic',
          causes: [
            '`net.ipv4.fib_multipath_hash_policy` remained at `0` (L3-only hashing), so all VXLAN packets between Node A and Node B or a NAT IP pair share identical `(src IP, dst IP)` and hash onto the exact same NIC.'
          ],
          resolution: [
            'Set `sysctl -w net.ipv4.fib_multipath_hash_policy=1` persistently in `/etc/sysctl.d/99-ecmp.conf` so UDP/TCP source port entropy distributes flows across both ECMP uplinks.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does `ip rule add pref 900 lookup main suppress_prefixlength 0` protect dual-homed Linux servers from leaking internal RFC 1918 traffic onto an ISP policy table?',
          a: 'A `main` lookup with `suppress_prefixlength 0` checks the `main` routing table for any route MORE specific than `/0` (such as `/8`, `/16`, `/24` connected or BGP/OSPF internal corporate routes) while deliberately ignoring `0.0.0.0/0`! If a specific internal route matches in `main`, evaluation stops and forwards internally; if only `0.0.0.0/0` matches, it suppresses that default and falls through to lower-priority `ip rule` tables (`101`, `102`) for ISP-specific default selection.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does a Linux router running dual 25G ECMP links with default kernel sysctls fail to load-balance VXLAN or LoadBalancer VIP traffic across both uplinks?',
          a: 'Default `net.ipv4.fib_multipath_hash_policy=0` computes ECMP hashes solely on L3 source and destination IP addresses. Because node-to-node VXLAN tunnels (and NATed client-to-VIP tunnels) communicate between a tiny set of outer IP pairs while varying outer UDP/TCP source ports, L3-only hashing pins every flow to one uplink until `fib_multipath_hash_policy=1` (L4 5-tuple) is enabled.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens operationally if an engineer runs `ip rule flush` over an SSH session to clean up broken policy rules?',
          a: '`ip rule flush` wipes EVERY user-level rule including `32766: from all lookup main` and `32767: from all lookup default` (leaving only `0: local`). Because no table lookup remains for non-local IPs, every packet—including your active SSH session and BGP/monitoring probes—immediately loses its route until console/OOB access restores `main`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enforce Symmetric Multi-ISP Policy Routing & Verify L4 ECMP Hash Distribution',
        objectives: [
          'Validate `suppress_prefixlength 0` precedence over custom ISP default tables.',
          'Observe `fib_multipath_hash_policy=0` vs `1` behavior using `ip route get` across varying L4 ports.'
        ],
        steps: [
          'Configure two dummy/veth interfaces simulating `ISP-A` (`198.51.100.0/24`) and `ISP-B` (`203.0.113.0/24`) plus an internal corporate route `10.50.0.0/16` in `main`.',
          'Add `pref 900 lookup main suppress_prefixlength 0` above `from 203.0.113.10 lookup 102` and test `ip route get` to both `8.8.8.8` and `10.50.1.5`.',
          'Compare `ip route get <dst> sport 10001 dport 443 ipproto tcp` vs `sport 10002` with `fib_multipath_hash_policy=0` and `1`, then clean up rules by `pref`.'
        ]
      },
      references: [
        { label: 'Linux man-pages: ip-rule(8)', url: 'https://man7.org/linux/man-pages/man8/ip-rule.8.html' },
        { label: 'Linux Kernel Resilient Nexthop Groups Docs', url: 'https://docs.kernel.org/networking/nexthop-group-resilient.html' },
        { label: 'Linux Kernel IP Sysctl Reference', url: 'https://docs.kernel.org/networking/ip-sysctl.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. cn-linux-arp-ndp-gc-arpflux
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_L2_L3,
    {
      id: 'cn-linux-arp-ndp-gc-arpflux',
      title: 'Linux ARP/NDP Neighbor States, gc_thresh1/2/3 Exhaustion & arp_ignore/arp_announce Fixes',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Linux', 'ARP', 'NDP', 'gc_thresh', 'ARP Flux', 'arp_ignore', 'arp_announce', 'ip neigh'],
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose Linux neighbor table overflow ("neighbor table overflow!") on large L2/Kubernetes nodes, interpret REACHABLE/STALE/DELAY/PROBE/FAILED states, and eliminate multi-NIC ARP flux using arp_ignore and arp_announce.',
      overview: 'On Kubernetes worker nodes hosting thousands of Pods, MetalLB/Cilium L2 VIPs, or multi-NIC bare-metal servers sharing a flat L2 broadcast domain, Linux neighbor table failures manifest as mysterious intermittent packet drops or wrong-MAC pinning. Mastering the kernel ARP/IPv6 NDP state machine (`REACHABLE`, `STALE`, `DELAY`, `PROBE`, `FAILED`), tuning `gc_thresh1/2/3` cleanly before garbage-collection thrashing hits, and curing Linux’s host-model **ARP flux** via `arp_ignore` and `arp_announce` are essential Senior Network Engineer skills.',
      keyConcepts: [
        {
          term: 'Linux Neighbor Table State Machine (`ip neigh`)',
          detail: 'After an ARP/NS reply arrives, an entry enters `REACHABLE` (`base_reachable_time_ms`, default ~30s). When that timer expires, it shifts to `STALE`—still completely valid for forwarding! The next transmitted packet moves it to `DELAY` (waiting `delay_first_probe_time` ~5s for upper-layer confirmation like TCP ACK before actively sending unicast ARP/NS in `PROBE`). Three unanswered probes mark it `FAILED` (returning ICMP Host Unreachable).'
        },
        {
          term: 'Neighbor Table Overflow (`gc_thresh1`, `gc_thresh2`, `gc_thresh3`)',
          detail: 'Defaults (`128`, `512`, `1024`) were sized for small 1990s LANs! Below `gc_thresh1` (128), garbage collection never runs. Above `gc_thresh2` (512), periodic background GC evicts stale entries after 5 seconds. At `gc_thresh3` (1024 hard cap—separate for IPv4 `neigh/default` and IPv6 `ipv6/neigh/default`!), new ARP/NDP allocations **fail immediately** with `neighbour: arp_cache: neighbor table overflow!`—dropping Pod and VM traffic randomly!'
        },
        {
          term: 'Weak Host Model & ARP Flux (`eth0` Answering for `eth1`’s IP)',
          detail: 'Linux implements the **weak host model** (RFC 1122): IP addresses belong to the host, not a specific NIC. If `eth0` and `eth1` connect to the same L2 VLAN/subnet (or overlapping VRFs), Linux answers ARP Who-Has for `eth1`’s IP out BOTH `eth0` and `eth1`—causing upstream switches and clients to flip-flop MACs (`ARP flux`), break L2 port security, or route 100% of traffic through a slow management NIC!'
        },
        {
          term: 'Deterministic ARP Controls: `arp_ignore` & `arp_announce`',
          detail: '`arp_ignore=1` forces Linux to reply to ARP requests ONLY if the target IP is configured on the exact receiving interface (use `arp_ignore=2` to also require matching sender subnet). `arp_announce=2` forces Linux to pick the best local IP matching the target subnet when sourcing outbound ARP requests rather than leaking `lo` or management IPs.'
        }
      ],
      architectureDetails: [
        'Kubernetes & MetalLB / Cilium L2 Announcement Interactions: When MetalLB Speaker or Cilium L2 Announcements advertise Service `LoadBalancer` VIPs on a node’s `kube-ipvs0` or `lo` loopback interface, setting `arp_ignore=1` globally on `all` WITHOUT carefully checking VIP ownership breaks `kube-ipvs0` ARP replies unless `arp_ignore=1` + `arp_announce=2` is scoped or `strictARP` / L2-aware speakers explicitly handle gratuitous ARP! Verify CNI/LB mode (`kube-proxy IPVS` specifically documents `arp_ignore=1, arp_announce=2` requirements) before toggling globally.',
        'IPv6 Neighbor Discovery (`ndisc_cache`) Parity Trap: Engineers frequently raise `net.ipv4.neigh.default.gc_thresh3=8192` while forgetting `net.ipv6.neigh.default.gc_thresh3` (still stuck at `1024`)! In dual-stack clusters or IPv6 Pod networks, `ndisc_cache` exhaustion silently drops IPv6 Pod/gateway resolution while IPv4 remains green.',
        'Preconditions & Operational Risk Warning: Raising `gc_thresh3` to `16384` consumes trivial RAM (~2–4 MB), but setting `gc_thresh1` too high delays stale entry cleanup on dynamic DHCP/K8s subnets. Changing `arp_ignore` or `arp_announce` on a live dual-NIC production node that relies on loopback VIPs (`kube-ipvs0`, Anycast `lo`) immediately alters which MAC responds to ARP—always validate with `arping` from an adjacent switch/host during a maintenance window.',
        'Deterministic Rollback: Snapshot `sysctl net.ipv4.neigh.default net.ipv6.neigh.default net.ipv4.conf` prior to edits. If VIP or host reachability breaks after applying `arp_ignore=1`/`arp_announce=2`, immediately revert `sysctl -w net.ipv4.conf.all.arp_ignore=0 net.ipv4.conf.all.arp_announce=0` and clear stale upstream switch ARP caches if MAC bindings flipped.'
      ],
      cliConfigs: [
        {
          title: 'Scale IPv4/IPv6 Neighbor Cache Limits & Eliminate Multi-NIC ARP Flux',
          platform: 'Linux 6.x / sysctl (/etc/sysctl.d/90-neighbor-hardening.conf)',
          code: `# 1. Prevent neighbor table overflow on dense Kubernetes / bare-metal nodes
sysctl -w net.ipv4.neigh.default.gc_thresh1=1024
sysctl -w net.ipv4.neigh.default.gc_thresh2=4096
sysctl -w net.ipv4.neigh.default.gc_thresh3=8192

sysctl -w net.ipv6.neigh.default.gc_thresh1=1024
sysctl -w net.ipv6.neigh.default.gc_thresh2=4096
sysctl -w net.ipv6.neigh.default.gc_thresh3=8192

# 2. Cure ARP flux on dual-homed hosts sharing an L2 domain (check IPVS/lo VIP impact first!)
# Remember Linux evaluates max(conf.all, conf.<ifname>) for arp_ignore & arp_announce!
sysctl -w net.ipv4.conf.all.arp_ignore=1
sysctl -w net.ipv4.conf.all.arp_announce=2
sysctl -w net.ipv4.conf.default.arp_ignore=1
sysctl -w net.ipv4.conf.default.arp_announce=2

# Rollback:
# sysctl -w net.ipv4.conf.all.arp_ignore=0 net.ipv4.conf.all.arp_announce=0`
        },
        {
          title: 'Audit Neighbor Cache States, Overflow Kernel Logs & Duplicate MAC Replies',
          platform: 'Linux Diagnostic CLI (iproute2 / arping / dmesg)',
          code: `# 1. Count current IPv4/IPv6 neighbor entries by state (look for high FAILED or >gc_thresh2)
ip -4 neigh show | awk '{print $NF}' | sort | uniq -c
ip -6 neigh show | awk '{print $NF}' | sort | uniq -c
ip -s -s neigh show nud failed

# 2. Check live kernel neighbor cache counters and overflow ring-buffer warnings
cat /proc/net/stat/arp_cache
cat /proc/net/stat/ndisc_cache
dmesg -T | grep -iE "neighbor table overflow|arp_cache|ndisc_cache"

# 3. Prove ARP flux from an adjacent L2 peer: send ARP request and count distinct answering MACs
# arping -c 3 -I eth0 10.20.30.15`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before tuning, `dmesg` logs `arp_cache: neighbor table overflow!` at `1024` entries and `arping -c 3 10.20.30.15` shows replies alternating between `eth0` MAC (`52:54:00:11:22:01`) and `eth1` MAC (`52:54:00:11:22:02`). After applying `gc_thresh3=8192` and `arp_ignore=1` / `arp_announce=2`, overflow errors cease and `arping` returns strictly the owning interface MAC.',
      comparisonTable: {
        title: 'Key Linux `arp_ignore` and `arp_announce` Modes',
        headers: ['Sysctl Parameter & Value', 'Kernel Behavior', 'Production Impact'],
        rows: [
          ['`arp_ignore=0` (Default)', 'Replies for ANY local IP on ANY local NIC', 'Causes ARP flux on dual-homed hosts; leaks `kube-ipvs0` VIPs on wrong NICs'],
          ['`arp_ignore=1`', 'Replies ONLY if target IP exists on the receiving NIC', 'Stops ARP flux; required for IPVS `strictARP` / multi-NIC isolation'],
          ['`arp_ignore=2`', 'Same as `1`, PLUS sender IP must belong to receiving NIC subnet', 'Breaks cross-subnet ARP probes/proxies if unaligned'],
          ['`arp_announce=2`', 'Always chooses best local IP matching target subnet in ARP Who-Has', 'Prevents management/VIP IP leakage in switch ARP inspection (DAI)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Large bare-metal Kubernetes cluster intermittently drops connections to new Pods or nodes for 5–10 seconds with `No route to host` / `EHOSTUNREACH` while CPU is < 15%',
          causes: [
            'Total active L2 neighbors (nodes + Pod/bridge MACs + gateway endpoints) exceeded the default `gc_thresh3=1024` limit (`dmesg` shows `neighbor table overflow`).'
          ],
          resolution: [
            'Verify total count with `ip neigh show | wc -l` and inspect `/proc/net/stat/arp_cache` (`table_fulls` counter).',
            'Raise `gc_thresh1/2/3` (`1024/4096/8192` or higher on /20 flat VLANs) for both `ipv4` and `ipv6` persistently.'
          ]
        },
        {
          symptom: 'ToR switch logs constant MAC flapping alerts or Dynamic ARP Inspection (DAI) drops on a server connected via two separate non-bonded ports on the same VLAN',
          causes: [
            'Linux weak host model (`arp_ignore=0`, `arp_announce=0`) responds to ARP requests for `eth0` IP out `eth1` (and announces `eth0` IP when probing via `eth1`), triggering switch MAC/IP binding violations.'
          ],
          resolution: [
            'Either aggregate both physical ports into an 802.3ad LACP bond (recommended), or set `arp_ignore=1` and `arp_announce=2` on `all` and `default` (note: Linux applies `max(all, interface)`!).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `ip neigh show` frequently display `STALE` next to the default gateway or healthy Kubernetes nodes, and should you clear `STALE` entries during an outage?',
          a: 'In the Linux neighbor state machine, `STALE` simply means the `base_reachable_time_ms` (~30s) confirmation timer expired without upper-layer traffic feedback—it does NOT mean the neighbor is dead! Forwarding continues immediately using the cached MAC, transitioning the entry through `DELAY` (5s wait for TCP ACK) and `PROBE` only if traffic flows without confirmation. Flushing `STALE` entries manually triggers unnecessary ARP storms.',
          difficulty: 'Senior'
        },
        {
          q: 'How does `max(conf.all.arp_ignore, conf.<iface>.arp_ignore)` cause confusion when engineers try to harden only `eth1` or exempt `lo`?',
          a: 'Unlike many Linux sysctls where interface settings override `all`, `arp_ignore` and `arp_announce` use the MAXIMUM of `conf.all` and `conf.<iface>`! Setting `conf.all.arp_ignore=1` enforces it on EVERY interface regardless of setting `conf.eth1.arp_ignore=0`; conversely, leaving `conf.all.arp_ignore=0` while setting `conf.eth0.arp_ignore=1` still requires checking `all` whenever debugging mixed behaviors across NICs.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can raising `net.ipv4.neigh.default.gc_thresh3` from `1024` to `8192` still leave dual-stack servers suffering neighbor resolution failures?',
          a: 'IPv4 ARP and IPv6 Neighbor Discovery maintain completely separate kernel neighbor caches (`arp_cache` vs `ndisc_cache`). Tuning only `net.ipv4.neigh.default.gc_thresh*` leaves `net.ipv6.neigh.default.gc_thresh3` capped at `1024`, causing silent IPv6 NDP drops on dense dual-stack clusters.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce Neighbor Cache Overflow & Verify ARP Flux Remediation',
        objectives: [
          'Demonstrate ARP flux across two interfaces in the same subnet namespace and fix it with `arp_ignore=1` + `arp_announce=2`.',
          'Simulate `gc_thresh3` pressure inside a disposable namespace and observe `ip neigh` state transitions (`REACHABLE -> STALE -> DELAY -> PROBE`).'
        ],
        steps: [
          'Create two namespaces (`ns-client`, `ns-dual`) linked via two `veth` pairs (`eth0`, `eth1`) on a shared `br-lab` carrying `192.0.2.11/24` (`eth0`) and `192.0.2.12/24` (`eth1`).',
          'With `arp_ignore=0`, observe `ns-dual` answering ARP requests for `.12` out `eth0` in `tcpdump`.',
          'Apply `arp_ignore=1` and `arp_announce=2` inside `ns-dual`, flush `ip neigh` in `ns-client`, confirm replies match owning MACs strictly, and lower temporary `gc_thresh3` in `ns-client` only to observe overflow behavior before deleting both namespaces.'
        ]
      },
      references: [
        { label: 'Linux Kernel IP Sysctl Reference', url: 'https://docs.kernel.org/networking/ip-sysctl.html' },
        { label: 'Linux man-pages: ip-neighbour(8)', url: 'https://man7.org/linux/man-pages/man8/ip-neighbour.8.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. cn-linux-bonding-lacp-vlan-vrf
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_L2_L3,
    {
      id: 'cn-linux-bonding-lacp-vlan-vrf',
      title: 'Linux LACP 802.3ad Bonding (layer3+4), 802.1Q VLAN Subinterfaces & VRF L3MDEV Isolation',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Linux', 'LACP', '802.3ad', 'Bonding', 'VLAN', 'VRF', 'L3MDEV', 'tcp_l3mdev_accept'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer high-availability Linux server uplinks combining 802.3ad LACP (xmit_hash_policy layer3+4, lacp_rate fast), 802.1Q trunk subinterfaces, and Linux VRF L3MDEV multi-tenancy with tcp_l3mdev_accept socket behavior.',
      overview: 'Enterprise Kubernetes bare-metal nodes and Linux router/firewall appliances routinely stack three kernel layers onto physical NICs: an **802.3ad LACP bond** (`bond0`) aggregating dual ToR switch uplinks, **802.1Q VLAN subinterfaces** (`bond0.100`, `bond0.200`) separating storage/pod/management planes, and **Linux VRF** (`l3mdev`) devices isolating routing tables cleanly without full `netns` process silos. Misconfiguring `xmit_hash_policy`, `lacp_rate`, or `tcp_l3mdev_accept` breaks multi-NIC load distribution, delays L1 failover to 90 seconds, or silently breaks SSH/BGP daemons running in default VRF.',
      keyConcepts: [
        {
          term: '802.3ad LACP Bonding (`xmit_hash_policy` & `lacp_rate`)',
          detail: 'Default Linux `layer2` hash policy uses ONLY `(src MAC, dst MAC)`—pinning 100% of traffic through a default gateway MAC onto a SINGLE 25G/100G slave! Always configure `xmit_hash_policy=layer3+4` (hashing IP + TCP/UDP ports) for multi-flow bandwidth aggregation, set `miimon=100` for link-loss detection, and match `lacp_rate=fast` (1s LACPDU vs 30s slow) to ToR switch `lacp rate fast`.'
        },
        {
          term: 'Active-Backup vs LACP Over MLAG / vPC / EVPN-ESI',
          detail: 'Active-backup (`mode=1`) needs zero switch port-channel config (`fail_over_mac=active` prevents MAC collisions on strict switches), wasting 50% bandwidth. LACP (`mode=4` / `802.3ad`) unlocks active/active links across ToR MLAG/vPC/EVPN-ESI pairs—requiring matching MTU, speed/duplex, and consistent `ad_actor_sys_prio` / LACP Partner Key across both switch peers.'
        },
        {
          term: '802.1Q VLAN Subinterfaces (`vlan` Devices) & Hardware Tag Offload',
          detail: 'Creating `bond0.210` attaches an 802.1Q tagger onto `bond0`. Note that modern NICs offload VLAN tag insertion/stripping in hardware (`rx-vlan-offload`, `tx-vlan-offload`), so `tcpdump -i bond0` may hide VLAN headers unless captured with `-e` on the physical NIC or with VLAN offload disabled temporarily.'
        },
        {
          term: 'Linux VRF (`l3mdev`) Architecture & `tcp_l3mdev_accept`',
          detail: 'A Linux VRF (`ip link add vrf-mgmt type vrf table 100`) creates an L3 Master Device (`l3mdev`). Enslaving `bond0.10` (`master vrf-mgmt`) moves its routes into table `100`, matched via the kernel’s built-in `pref 1000: from all lookup [l3mdev-table]` rule. Crucially, daemons bound to `0.0.0.0` (like `sshd`, `node_exporter`, or `bgp`) reject VRF connections unless either run inside `ip vrf exec <vrf>` OR `net.ipv4.tcp_l3mdev_accept=1` (and `udp_l3mdev_accept=1`) is enabled!'
        }
      ],
      architectureDetails: [
        'Packet Forwarding Across `bond0 -> bond0.210 -> vrf-prod`: An incoming tagged Ethernet frame hits `eth1` (slave of `bond0`), loses its 802.1Q tag 210 on `bond0.210`, and arrives with `sk_buff->dev = bond0.210`. Because `bond0.210` is enslaved to `vrf-prod`, the kernel `l3mdev` driver redirects ingress route lookup to table `210`, sets `unreachable` default fallback inside table `210` (preventing accidental route leakage into `main`), and keeps BGP/kubelet management completely isolated in `vrf-mgmt` or default VRF.',
        'ToR Switch Coordination (Arista EOS / Cisco NX-OS / Juniper Junos): On ToR MLAG/vPC/ESI-LAG switches, configure `lacp rate fast` (1s transmit, 3s timeout) ONLY if both Linux (`lacp_rate=1`) and switch agree; otherwise asymmetric timers drop individual slaves during minor control-plane stalls. Verify `cat /proc/net/bonding/bond0` shows identical `Partner System` MAC and `Aggregator ID` across all active slaves—two different Aggregator IDs mean half your bond is quarantined due to mismatched ToR MLAG config!',
        'Preconditions & Operational Risk Warning: Never enslave an active SSH management interface into a new VRF (`ip link set eth0 master vrf-mgmt`) over that same SSH session—all existing TCP sockets immediately break because connected routes vanish from `main` and `sshd` lacks `tcp_l3mdev_accept=1` unless already bound! Similarly, changing `bond0` mode or `lacp_rate` live on a running node drops active links briefly; execute bonding edits via out-of-band console or atomic `netplan`/`nmcli`/`ifupdown2` rollbacks.',
        'Deterministic Rollback: Keep pre-change `/etc/netplan/` or `/etc/network/interfaces` snapshots plus an `at` / `systemd-run` revert timer when modifying remote management bonds/VRFs (`systemd-run --on-active=120 /usr/local/sbin/restore-net.sh`, cancelled only after validating SSH inside the new VRF). To detach a VRF cleanly in labs: `ip link set bond0.210 nomaster && ip link del vrf-prod`.'
      ],
      cliConfigs: [
        {
          title: 'Configure LACP 802.3ad Bond (layer3+4), 802.1Q VLAN Subinterface & VRF L3MDEV',
          platform: 'Linux 6.x / iproute2 & sysctl (Lab / OOB Console Execution)',
          code: `# 1. Create 802.3ad LACP bond with L3+L4 hashing and fast LACP (requires physical/veth slaves down first)
ip link add bond0 type bond mode 802.3ad miimon 100 lacp_rate fast xmit_hash_policy layer3+4
ip link set eth1 down && ip link set eth1 master bond0
ip link set eth2 down && ip link set eth2 master bond0
ip link set bond0 up

# 2. Add 802.1Q VLAN 210 subinterface on bond0
ip link add link bond0 name bond0.210 type vlan id 210

# 3. Create VRF 'vrf-tenant' (table 210), add terminal unreachable default, enslave bond0.210
ip link add vrf-tenant type vrf table 210
ip link set vrf-tenant up
ip route add table 210 unreachable default metric 4278198272
ip link set bond0.210 master vrf-tenant
ip addr add 198.51.100.2/30 dev bond0.210
ip link set bond0.210 up
ip route add table 210 default via 198.51.100.1 dev bond0.210

# 4. Allow wildcard-bound services (like sshd/metrics) to accept VRF sockets if desired
sysctl -w net.ipv4.tcp_l3mdev_accept=1
sysctl -w net.ipv4.udp_l3mdev_accept=1

# Rollback: ip link del bond0.210; ip link del vrf-tenant; ip link del bond0`
        },
        {
          title: 'Verify LACP Aggregator Parity, VLAN Encap & VRF Route Isolation',
          platform: 'Linux 6.x Diagnostic CLI',
          code: `# 1. Confirm BOTH bond slaves share identical Aggregator ID & Partner System MAC
cat /proc/net/bonding/bond0 | grep -E "Bonding Mode|Transmit Hash|LACP rate|Slave Interface|MII Status|Aggregator ID|Partner Mac"

# 2. Inspect VRF device, l3mdev ip rule priority (pref 1000) & isolated table 210
ip -d link show vrf-tenant
ip rule show | grep l3mdev
ip route show vrf vrf-tenant

# 3. Execute VRF-scoped connectivity tests (compare default vs VRF!)
ip vrf exec vrf-tenant ping -c 3 198.51.100.1
ip vrf exec vrf-tenant ss -tlnp`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `/proc/net/bonding/bond0` shows `Transmit Hash Policy: layer3+4`, `LACP rate: fast`, and both `eth1`/`eth2` reporting identical `Aggregator ID: 1` and `MII Status: up`. `ip route show vrf vrf-tenant` prints `198.51.100.0/30` and `default via 198.51.100.1` isolated from `main`, while `ip vrf exec vrf-tenant ping` succeeds without touching the default table.',
      comparisonTable: {
        title: 'Linux Bonding Hash Policies & VRF Isolation Trade-offs',
        headers: ['Configuration Choice', 'Distribution / Isolation Behavior', 'Operational Requirement / Pitfall'],
        rows: [
          ['`xmit_hash_policy=layer2`', 'Hashes on src/dst MAC only', 'Pins 100% of routed traffic to 1 slave via single default GW MAC'],
          ['`xmit_hash_policy=layer3+4`', 'Hashes on IP + TCP/UDP ports', 'Requires ToR port-channel to also hash L3+L4 for symmetric capacity'],
          ['Linux VRF (`l3mdev`)', 'L3 table & socket isolation; shared PID/netns', 'Requires `ip vrf exec` or `tcp_l3mdev_accept=1` for daemons'],
          ['Network Namespace (`netns`)', 'Full L2+L3+netfilter+device isolation', 'Requires `veth` plumbing between namespaces; heavier management']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two 25GbE NICs are bonded in 802.3ad, but `ethtool`/telemetry shows one slave carries 0 packets and `cat /proc/net/bonding/bond0` shows `Aggregator ID: 1` on `eth1` and `Aggregator ID: 2` on `eth2`',
          causes: [
            'The upstream dual ToR switches have mismatched MLAG/vPC `system-mac` or one switch port is not configured in the matching LACP port-channel, causing Linux LACP to place the mismatched link in a separate inactive aggregator.'
          ],
          resolution: [
            'Compare `Partner System` MAC and `Partner Key` under each slave in `/proc/net/bonding/bond0`; align ToR MLAG `system-mac` / port-channel membership so both slaves join `Aggregator ID: 1`.'
          ]
        },
        {
          symptom: 'After moving an out-of-band or tenant interface into `vrf-tenant`, `curl` works via `ip vrf exec vrf-tenant`, yet `sshd` or a monitoring exporter listening on `0.0.0.0` times out from inside `vrf-tenant`',
          causes: [
            '`net.ipv4.tcp_l3mdev_accept` is `0` (default), so a listening socket bound to `0.0.0.0` in the default VRF refuses SYN packets arriving from enslaved VRF interfaces.'
          ],
          resolution: [
            'Either launch a VRF-scoped daemon (`ip vrf exec vrf-tenant ...`) or enable `sysctl -w net.ipv4.tcp_l3mdev_accept=1` and `net.ipv4.udp_l3mdev_accept=1` if shared wildcard daemons should accept VRF traffic.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does leaving Linux 802.3ad bonding at default `xmit_hash_policy=layer2` cut a dual-25G server’s routed egress throughput in half?',
          a: 'On a routed L3 subnet, every packet destined off-subnet goes to the exact same destination MAC address—your default gateway or ToR anycast VRRP/VARP MAC! Because `layer2` hashes solely on `(src MAC, dst MAC)`, 100% of outbound routed flows produce the exact same hash and serialize onto one physical slave. Switching to `layer3+4` incorporates IP addresses and TCP/UDP ports into the transmit hash.',
          difficulty: 'Senior'
        },
        {
          q: 'When configuring Linux VRFs (`l3mdev`), why should every VRF table include an explicit high-metric `unreachable default` route?',
          a: 'The kernel `ip rule` entry `pref 1000: from all lookup [l3mdev-table]` only terminates evaluation if the VRF table returns a matching route or terminal action! If an unknown destination misses all routes in an empty or partial VRF table without an `unreachable default`, rule evaluation silently falls through to `pref 32766: lookup main`—causing catastrophic cross-tenant route leakage out the default VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'What does seeing two distinct `Aggregator ID` values in `/proc/net/bonding/bond0` prove during a server commissioning test?',
          a: 'LACP assigns a shared `Aggregator ID` only when two slaves receive compatible Partner System IDs, Partner Keys, speeds, and duplexes. Two distinct `Aggregator ID`s prove that LACP negotiation across the ToR switch pair is split (e.g., broken MLAG/vPC peer-link, unconfigured port-channel on one ToR leaf, or speed mismatch), leaving one slave completely standby or unused.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate LACP Hash Policy, VLAN Subinterface & VRF Unreachable Fallback',
        objectives: [
          'Verify `ip vrf exec` isolation and confirm how `tcp_l3mdev_accept=0` vs `1` changes wildcard socket reachability.',
          'Prove why `unreachable default` blocks cross-VRF leakage into `main`.'
        ],
        steps: [
          'On a disposable Linux VM, create `vrf-tenant` (table 210) and enslave a `veth` interface carrying `198.51.100.2/30` linked to a test `netns`.',
          'Start a temporary `python3 -m http.server 8080` in default VRF (`0.0.0.0`) with `tcp_l3mdev_accept=0` and observe connection refusal from the VRF peer; then set `tcp_l3mdev_accept=1` and confirm connection succeeds.',
          'Test `ip route get 8.8.8.8 vrf vrf-tenant` with and without `unreachable default` in table 210 to observe the `main` leak, then delete the test VRF and reset `tcp_l3mdev_accept=0`.'
        ]
      },
      references: [
        { label: 'Linux Kernel Ethernet Bonding Driver Guide', url: 'https://docs.kernel.org/networking/bonding.html' },
        { label: 'Linux Kernel VRF (Virtual Routing and Forwarding) Docs', url: 'https://docs.kernel.org/networking/vrf.html' },
        { label: 'Linux man-pages: ip-vrf(8)', url: 'https://man7.org/linux/man-pages/man8/ip-vrf.8.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 5. cn-linux-conntrack-nftables
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_NETFILTER_DIAG,
    {
      id: 'cn-linux-conntrack-nftables',
      title: 'Netfilter Hooks, nf_conntrack Buckets/Timeouts, Silent Table-Full Drops & nftables Sets',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Linux', 'Netfilter', 'nf_conntrack', 'nftables', 'Hash Buckets', 'Sets', 'notrack'],
      reviewDate: '2026-12-17',
      designBrief: 'Size nf_conntrack_max and nf_conntrack_buckets cleanly at 4:1 ratio, bypass conntrack via nftables notrack for stateless bulk flows, diagnose silent nf_conntrack: table full drops, and replace O(N) chains with O(1) nftables hash sets.',
      overview: 'Whether a Linux host runs `kube-proxy` (`iptables`/`nftables`), Docker NAT, or an edge VPN concentrator, **Netfilter `nf_conntrack`** tracks every L3/L4 flow in kernel RAM. When connection setup rates burst (DNS storms, microservice HTTP churn, or DDoS SYN floods), default `nf_conntrack` table limits (`65,536` entries) and 5-day TCP established timeouts (`432000s`) cause **silent `nf_conntrack: table full, dropping packet` outages**—while NIC link LEDs stay green and CPU sits nearly idle. Meanwhile, migrating linear firewall rules into `nftables` indexed sets (`set`, `map`, `vmap`) shrinks per-packet CPU cost from O(N) to O(1).',
      keyConcepts: [
        {
          term: 'Netfilter Five-Hook Pipeline & Priority Order',
          detail: 'Packets traverse `PREROUTING` -> (`INPUT` for local sockets OR `FORWARD` for transit) -> `POSTROUTING`; locally originated traffic traverses `OUTPUT` -> `POSTROUTING`. Within each hook, smaller signed integer priorities run first: `raw` (`-300`, where `notrack` lives) -> `conntrack` (`-200`) -> `mangle` (`-150`) -> `dstnat` (`-100`) -> `filter` (`0`) -> `srcnat` (`100`).'
        },
        {
          term: '`nf_conntrack_max` vs `nf_conntrack_buckets` (4:1 Hash Ratio)',
          detail: '`nf_conntrack_buckets` sets the hash table bucket count (each bucket holds a linked list of active flows). Always keep `nf_conntrack_max <= 4 * nf_conntrack_buckets` (e.g., `buckets = 262144`, `max = 1048576`, ~320 MB RAM). Raising `nf_conntrack_max` to 1 million WITHOUT raising `buckets` forces long linked-list walks per packet, spiking softirq CPU.'
        },
        {
          term: 'Conntrack Timeout Traps & Silent Table-Full Drops',
          detail: 'Linux defaults `nf_conntrack_tcp_timeout_established` to `432000` seconds (5 days!) and `nf_conntrack_udp_timeout` to `30s` / `udp_timeout_stream` to `120–180s`. Half-dead client flows linger for days, filling `nf_conntrack_count` until new SYNs drop silently (`dmesg`: `nf_conntrack: table full, dropping packet`; `conntrack -S` `insert_failed` increments).'
        },
        {
          term: 'Stateless Bypass (`notrack`) & `nftables` O(1) Sets/Maps',
          detail: 'High-PPS stateless workloads (BGP TCP/179, DNS UDP/53 on dedicated resolvers, or internal VXLAN UDP/4789/8472 underlay ports!) do not need conntrack unless NATed! Adding `notrack` in `raw`/`prerouting` (`-300`) skips conntrack allocation entirely. Simultaneously, `nftables` hash `set` and verdict `vmap` objects look up 10,000 CIDRs or Kubernetes Services in O(1) time instead of walking 10,000 sequential rules.'
        }
      ],
      architectureDetails: [
        'Memory Sizing & Kubernetes `kube-proxy` Integration: Each `nf_conntrack` entry consumes roughly `~320 bytes` of kernel slab memory, and each hash bucket pointer takes `8 bytes`. On a 64-core Kubernetes worker node, setting `nf_conntrack_max = 1048576` and `nf_conntrack_buckets = 262144` costs ~340 MB RAM while preventing DNS/HTTP churn exhaustion. Note that `kube-proxy` tries to raise `conntrack` automatically (`min * cores`) unless locked out by read-only sysctl permissions in unprivileged containers.',
        'Critical Warning on `notrack` + NAT Interaction: Marking traffic `notrack` skips `nf_conntrack` state creation—which immediately breaks any stateful `ct state established,related` rule AND breaks `SNAT`/`DNAT`/`MASQUERADE` (because Netfilter NAT operates strictly on tracked connection tuples!). Reserve `notrack` exclusively for non-NATed transit/underlay flows (like VXLAN outer UDP/4789 or routed BGP peers) with explicit stateless `filter` permits.',
        'Preconditions & Operational Risk Warning: Writing a new `nf_conntrack_buckets` value into `/sys/module/nf_conntrack/parameters/hashsize` on a busy live node reallocates and rehashes the live connection hash table under spinlock—causing brief multi-millisecond packet stalls! Tune `hashsize` via modprobe/boot sysctl during node provisioning or drain Kubernetes Pods first. Similarly, loading an `nftables` base policy `policy drop;` without permitting established/SSH/kubelet ports locks out the node immediately.',
        'Deterministic Rollback: Snapshot active `nft list ruleset > /root/nft-pre.conf` and `sysctl -a | grep nf_conntrack > /root/ct-pre.sysctl` before editing. Wrap live `nft -f` tests in a timed rollback (`systemd-run --on-active=60 nft -f /root/nft-pre.conf`) so a locked-out SSH rule automatically reverts within 60 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Scale nf_conntrack Hash Table Safely & Tune Idle Timeouts (4:1 Ratio)',
          platform: 'Linux 6.x / sysctl & modprobe (/etc/sysctl.d/91-conntrack.conf)',
          code: `# 1. Size hash buckets FIRST (1,048,576 max / 262,144 buckets = average chain length 4)
# Note: hashsize changes dynamically via /sys/module/nf_conntrack/parameters/hashsize
echo 262144 > /sys/module/nf_conntrack/parameters/hashsize
sysctl -w net.netfilter.nf_conntrack_max=1048576

# 2. Trim excessive 5-day TCP established timeout -> 1 hour (3600s) & UDP stream -> 60s
sysctl -w net.netfilter.nf_conntrack_tcp_timeout_established=3600
sysctl -w net.netfilter.nf_conntrack_tcp_timeout_time_wait=30
sysctl -w net.netfilter.nf_conntrack_udp_timeout=15
sysctl -w net.netfilter.nf_conntrack_udp_timeout_stream=60

# 3. Verify live usage vs ceiling and drop statistics
cat /proc/sys/net/netfilter/nf_conntrack_count /proc/sys/net/netfilter/nf_conntrack_max
conntrack -S

# Rollback: sysctl -w net.netfilter.nf_conntrack_max=262144 net.netfilter.nf_conntrack_tcp_timeout_established=432000`
        },
        {
          title: 'nftables O(1) Blocklist/Service Set & Stateless VXLAN Underlay notrack Policy',
          platform: 'Linux 6.x / nftables (nft -f)',
          code: `table inet edge_fw {
  # O(1) interval set for allowed corporate CIDRs (RFC 1918 + TEST-NET)
  set corp_cidrs {
    type ipv4_addr
    flags interval
    elements = { 10.0.0.0/8, 172.16.0.0/12, 198.51.100.0/24 }
  }

  chain raw_prerouting {
    type filter hook prerouting priority raw; policy accept;
    # Skip conntrack strictly for non-NATed VXLAN underlay UDP/4789 and BGP TCP/179
    udp dport 4789 notrack
    tcp dport 179  notrack
  }

  chain forward_filter {
    type filter hook forward priority filter; policy drop;
    ct state invalid counter drop
    ct state established,related accept
    udp dport 4789 accept
    ip saddr @corp_cidrs tcp dport { 80, 443, 8443 } counter accept
  }
}
# Rollback: nft delete table inet edge_fw`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `cat /proc/sys/net/netfilter/nf_conntrack_count` stays well below `1048576` (`~3.4%`), `conntrack -S` reports `drop=0` and `insert_failed=0`, `nft list ruleset` shows VXLAN `udp dport 4789` incrementing packets without creating `conntrack -L` entries, and `ip saddr @corp_cidrs` evaluates in O(1) hash/interval lookup.',
      comparisonTable: {
        title: 'Netfilter / nf_conntrack Tuning Parameters & Failure Symptoms',
        headers: ['Parameter / Mechanism', 'Default Value (Typical)', 'Recommended K8s / NAT Node', 'Impact if Untuned'],
        rows: [
          ['`nf_conntrack_max`', '`65,536`–`262,144`', '`1,048,576` (RAM-sized)', 'Silent `table full` new-flow drops during bursts'],
          ['`nf_conntrack_buckets`', '`max / 4` or `16,384`', '`nf_conntrack_max / 4` (`262,144`)', 'Long hash-bucket chains -> `ksoftirqd` CPU spike'],
          ['`tcp_timeout_established`', '`432,000s` (5 days)', '`3600s`–`14400s`', 'Abandoned flows fill table for days after client crashes'],
          ['`notrack` in `raw` hook', 'Disabled', 'Non-NATed VXLAN/BGP/DNS high-PPS flows', 'Unnecessary conntrack locks on millions of overlay packets']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kubernetes node intermittently drops new Pod outbound connections and CoreDNS queries while NIC counters show zero link errors and CPU is < 20%',
          causes: [
            '`nf_conntrack_count` hit `nf_conntrack_max` due to rapid ephemeral short-lived connections or stale 5-day TCP flows (`dmesg` shows `nf_conntrack: table full, dropping packet`).'
          ],
          resolution: [
            'Run `conntrack -S` (look for rising `drop` / `insert_failed`) and `cat /proc/sys/net/netfilter/nf_conntrack_count` vs `_max`.',
            'Raise both `hashsize` and `nf_conntrack_max` in a 1:4 ratio, trim `tcp_timeout_established` to `3600`, or offload Service/VXLAN paths to Cilium eBPF / `notrack`.'
          ]
        },
        {
          symptom: 'Adding `udp dport 4789 notrack` saved 35% CPU on a gateway, yet NATed client traffic stopped returning immediately after someone also put `tcp dport 443 notrack` on the host',
          causes: [
            'Netfilter `SNAT`/`DNAT`/`MASQUERADE` relies strictly on `nf_conntrack` entries to reverse-translate replies; `notrack` skips conntrack, disabling NAT and `ct state established` matching.'
          ],
          resolution: [
            'Remove `notrack` from any traffic requiring NAT or stateful `ct state` firewalling; scope `notrack` strictly to un-NATed tunnel/underlay traffic with explicit stateless `filter` rules.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does raising `nf_conntrack_max` from `65,536` to `1,048,576` without updating `nf_conntrack_buckets` degrade forwarding latency even after table-full drops stop?',
          a: '`nf_conntrack` stores active connection entries in a fixed array of hash buckets (`nf_conntrack_buckets`), chaining collisions inside linked lists per bucket. If `buckets` remains at `16,384` while `max` grows to `1,048,576`, average bucket chain length balloons from `4` to `64` entries—forcing kernel softirqs to traverse long spinlock-protected linked lists on every packet. Keeping `max <= 4 * buckets` guarantees O(1) lookups.',
          difficulty: 'Principal'
        },
        {
          q: 'When configuring `nftables` `notrack` in the `raw` prerouting hook (`priority -300`), which two firewall/forwarding features immediately stop working for matched packets?',
          a: 'First, stateful inspection (`ct state established,related`) stops matching because `notrack` bypasses connection-tracking state allocation—packets enter `filter` in state `untracked`. Second, ALL Netfilter NAT (`SNAT`, `DNAT`, `MASQUERADE`) breaks because NAT bindings live inside `nf_conntrack` records.',
          difficulty: 'Principal'
        },
        {
          q: 'What kernel telemetry commands prove within 15 seconds that packet drops are caused by `nf_conntrack` table exhaustion rather than physical NIC discards?',
          a: 'Check `cat /proc/sys/net/netfilter/nf_conntrack_count` against `nf_conntrack_max`, run `conntrack -S` to inspect non-zero `insert_failed` and `drop` counters per CPU, and verify `dmesg -T | grep "table full"`—whereas `ip -s link` / `ethtool -S` will show healthy zero hardware RX/TX drops.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inspect Netfilter Conntrack Sizing, Test `notrack` vs Stateful NAT & Benchmark Sets',
        objectives: [
          'Verify `conntrack -S` counters and `nf_conntrack_count` behavior under simulated socket load.',
          'Observe `nftables` `notrack` skipping `conntrack -L` table insertion for UDP/4789.'
        ],
        steps: [
          'On a disposable Linux VM, inspect `cat /sys/module/nf_conntrack/parameters/hashsize` and `sysctl net.netfilter.nf_conntrack_max`.',
          'Apply the `edge_fw` `nftables` table with `udp dport 4789 notrack`, send UDP/4789 test datagrams between two namespaces (`nc -u`), and verify `conntrack -L` shows zero UDP/4789 state entries while counters increment in `nft list table inet edge_fw`.',
          'Verify rollback cleanly with `nft delete table inet edge_fw`.'
        ]
      },
      references: [
        { label: 'Linux Kernel nf_conntrack Sysctl Reference', url: 'https://docs.kernel.org/networking/nf_conntrack-sysctl.html' },
        { label: 'nftables Wiki: Netfilter Hooks', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Netfilter_hooks' },
        { label: 'nftables Wiki: Indexed Sets', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Sets' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 6. cn-linux-nat-rpfilter-modes
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_NETFILTER_DIAG,
    {
      id: 'cn-linux-nat-rpfilter-modes',
      title: 'Linux SNAT, MASQUERADE & DNAT Kernel Mechanics vs rp_filter (0/1/2) Asymmetric Drops',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Linux', 'SNAT', 'MASQUERADE', 'DNAT', 'rp_filter', 'uRPF', 'Asymmetric Routing', 'nftables'],
      reviewDate: '2026-12-17',
      designBrief: 'Distinguish static SNAT vs dynamic MASQUERADE locking overhead, trace PREROUTING DNAT vs POSTROUTING SNAT order, and resolve silent martian drops caused by rp_filter=1 strict mode on dual-homed/overlay nodes.',
      overview: 'On Kubernetes nodes, Cilium/Calico tunnels, and Linux border routers, two deceptively simple settings cause countless "packets arrive in `tcpdump` yet vanish inside the kernel" incidents: **Netfilter NAT (`SNAT` vs `MASQUERADE` vs `DNAT`)** and **Reverse Path Filtering (`rp_filter`)**. Understanding why `MASQUERADE` incurs dynamic interface IP lookup and bulk conntrack flush overhead on link flaps compared to static `SNAT`, and why `rp_filter=1` (strict uRPF) silently discards valid asymmetric or overlay-forwarded frames unless relaxed to `2` (loose) or disabled (`0`), prevents hours of blind packet-capture guessing.',
      keyConcepts: [
        {
          term: '`SNAT` vs `MASQUERADE` Performance & Link-Flap Semantics',
          detail: 'Both rewrite source IP/port in `POSTROUTING`. Static `SNAT` (`snat to 198.51.100.10`) takes a pre-configured IP and executes instantly per new flow. `MASQUERADE` queries the egress interface’s primary IP per new connection—and more critically, registers a netdevice notifier that **flushes ALL masqueraded conntrack entries** if the egress interface briefly flaps (`DOWN`/`UP`), dropping established TCP sessions unnecessarily!'
        },
        {
          term: '`DNAT` Execution Order (`PREROUTING` -> Route Lookup -> `FORWARD`)',
          detail: 'Inbound `DNAT` executes in `PREROUTING` (`priority -100`) **BEFORE** the kernel performs its routing lookup! Only the **first packet** (`ct state new`) of a connection traverses `nat` chains; subsequent packets in both directions (`c2s` and `s2c`) hit the cached `nf_conntrack` NAT tuple automatically without re-evaluating NAT rules—making live NAT rule edits ineffective for already-established flows.'
        },
        {
          term: '`rp_filter` Modes `0`, `1` (Strict) and `2` (Loose) + `max(all, iface)`',
          detail: '`rp_filter=0` disables source validation. `rp_filter=1` (RFC 3704 Strict uRPF, default on many distros!) verifies that a reverse route to `src IP` exits the **EXACT same interface** the packet arrived on. `rp_filter=2` (Loose uRPF) only checks that `src IP` is reachable via ANY route in the FIB. Critical Linux quirk: the kernel applies `max(conf.all.rp_filter, conf.<iface>.rp_filter)`—so setting `conf.all.rp_filter=1` overrides `conf.eth1.rp_filter=0`!'
        },
        {
          term: '`log_martians=1` & `nstat` `IPReversePathFilter` Telemetry',
          detail: 'When `rp_filter` drops a packet, `tcpdump -i eth1` STILL sees the incoming packet (because `AF_PACKET` taps *before* the IP stack routing/uRPF check!), fooling engineers into blaming applications or firewalls. Enabling `net.ipv4.conf.all.log_martians=1` logs drops to `dmesg` (`IPv4: martian source ...`), and `nstat -az IpExtInNoRoutes` / `RPF` counters expose the exact drop volume.'
        }
      ],
      architectureDetails: [
        'Why Kubernetes CNIs & Multi-Homed Nodes Require `rp_filter=2` or `0`: In BGP/ECMP clusters, Calico IPIP (`tunl0`), or Cilium DSR/host-routing topologies, a packet from client `10.50.1.20` may enter a node via `eth0` while the node’s best route back to `10.50.1.20` points via `eth1` or `cilium_host` / `tunl0`. With `rp_filter=1` (Strict), the Linux kernel drops those valid packets silently immediately after `PREROUTING`! Setting `conf.all.rp_filter=0` and `conf.<iface>.rp_filter=2` (Loose) preserves basic bogon-blackhole sanity while permitting asymmetric multi-NIC/overlay paths.',
        'Dual-NIC `SNAT` + `DNAT` Hairpinning & Port Randomization (`random-fully`): When many Pods behind a node IP connect concurrently to the same external API `443`, default deterministic SNAT port preservation (`1024–65535`) collides under high concurrency or races when two Pods select the exact same ephemeral source port simultaneously. Enabling `random-fully` (`nft` `snat to ... random,persistent` or `fully-random`) eliminates UDP/TCP conntrack source-port insertion races.',
        'Preconditions & Operational Risk Warning: Never leave `rp_filter=0` on an untrusted internet-facing WAN interface without upstream anti-spoofing ACLs (`BCP 38`)—keep `rp_filter=1` strictly on single-homed external untrusted interfaces where symmetric routing is guaranteed, and scope `rp_filter=2` (`max(all=0, iface=2)`) specifically to internal/overlay/ECMP interfaces. Remember: setting `conf.all.rp_filter=1` silently breaks `conf.<iface>.rp_filter=2` because `max(1, 2) = 2` (wait: `max(1, 2) = 2` for loose vs `max(1, 0) = 1` for disabled!). Wait carefully: `max(all=1, iface=0)` evaluates to `1` (Strict!), completely neutralizing `iface=0`!',
        'Deterministic Rollback: Save `sysctl -a | grep -E "rp_filter|log_martians"` and `nft list ruleset` before changes. Roll back `rp_filter` instantly with `sysctl -w net.ipv4.conf.all.rp_filter=1 net.ipv4.conf.default.rp_filter=1` (or restore saved values) and remove temporary `nftables` NAT tables with `nft delete table ip lab_nat`.'
      ],
      cliConfigs: [
        {
          title: 'Safe Loose rp_filter (max(all,iface) Aware) & Martian Logging + Static SNAT/DNAT',
          platform: 'Linux 6.x / sysctl & nftables',
          code: `# 1. CRITICAL: Set conf.all.rp_filter=0 so per-interface rp_filter=2 (or 0) actually takes effect!
sysctl -w net.ipv4.conf.all.rp_filter=0
sysctl -w net.ipv4.conf.default.rp_filter=2
sysctl -w net.ipv4.conf.eth0.rp_filter=2
sysctl -w net.ipv4.conf.eth1.rp_filter=2

# 2. Make silent reverse-path drops observable during triage (disable after test if noisy)
sysctl -w net.ipv4.conf.all.log_martians=1

# 3. High-throughput nftables DNAT + static SNAT (faster than MASQUERADE on fixed static egress IP)
nft add table ip lab_nat
nft add chain ip lab_nat prerouting  '{ type nat hook prerouting  priority dstnat; policy accept; }'
nft add chain ip lab_nat postrouting '{ type nat hook postrouting priority srcnat; policy accept; }'
nft add rule  ip lab_nat prerouting  iifname "eth0" tcp dport 8443 dnat to 10.244.1.15:8443
nft add rule  ip lab_nat postrouting oifname "eth0" ip saddr 10.244.0.0/16 snat to 198.51.100.10 fully-random

# Rollback: nft delete table ip lab_nat; sysctl -w net.ipv4.conf.all.log_martians=0`
        },
        {
          title: 'Prove tcpdump-Sees-It-Yet-Kernel-Drops-It Asymmetric rp_filter Failures',
          platform: 'Linux Diagnostic CLI (nstat / dmesg / ip route / conntrack)',
          code: `# 1. Compare effective rp_filter across 'all' and specific interfaces (remember max()!)
sysctl -a 2>/dev/null | grep -E "net\.ipv4\.conf\.(all|default|eth[01]|tunl0|cilium_host)\.rp_filter"

# 2. Check IP reverse-path / martian drop counters via nstat & kernel ring buffer
nstat -az IpExtInNoRoutes IpInAddrErrors
dmesg -T | grep -i "martian source" | tail -n 20

# 3. Simulate asymmetric RPF test: what route does kernel expect for packet arriving on eth1 from 10.50.1.20?
ip route get 10.50.1.20 from 198.51.100.10 iif eth1
conntrack -L -s 10.244.1.15`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before fix, `tcpdump -ni eth1` captures incoming SYNs from `10.50.1.20` while `conntrack -L` stays empty and `dmesg` prints `IPv4: martian source 198.51.100.10 from 10.50.1.20, on dev eth1` (because `main` routes `10.50.1.20` via `eth0`, violating `rp_filter=1`). After setting `conf.all.rp_filter=0` + `conf.eth1.rp_filter=2`, martian drops stop and `conntrack -L` creates `ASSURED` NAT sessions.',
      comparisonTable: {
        title: 'Linux `rp_filter` Effective Evaluation (`max(all, iface)`)',
        headers: ['`conf.all.rp_filter`', '`conf.eth1.rp_filter`', 'Effective Behavior on `eth1`', 'Asymmetric / Overlay Outcome'],
        rows: [
          ['`1` (Strict)', '`0` (Disabled)', '`max(1, 0) = 1` (**Strict!**)', 'STILL drops asymmetric packets! Classic sysctl trap'],
          ['`0` (Disabled)', '`2` (Loose)', '`max(0, 2) = 2` (**Loose**)', 'Permits asymmetric ECMP/overlay; blocks pure unroutable bogons'],
          ['`0` (Disabled)', '`0` (Disabled)', '`max(0, 0) = 0` (**Off**)', 'Required on interfaces handling DSR / policy routing across VRFs'],
          ['`2` (Loose)', '`1` (Strict)', '`max(2, 1) = 2` (**Loose**)', 'Loose mode wins (`2 > 1`); strictness on `eth1` is overridden!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'An engineer sets `sysctl -w net.ipv4.conf.tunl0.rp_filter=0` to fix Calico IPIP asymmetric routing, yet `tcpdump` still sees incoming tunnel packets that never reach Pods',
          causes: [
            '`net.ipv4.conf.all.rp_filter` remained `1`! Because Linux computes `max(conf.all.rp_filter, conf.<iface>.rp_filter)`, setting `tunl0.rp_filter=0` evaluates to `max(1, 0) = 1` (still strict!).'
          ],
          resolution: [
            'Set `net.ipv4.conf.all.rp_filter=0` first (or `2` for loose), then configure `rp_filter=2` or `0` per interface (`tunl0`, `eth0`, `eth1`) and verify with `log_martians=1` that `martian source` logs drop to zero.'
          ]
        },
        {
          symptom: 'Updated a `DNAT` rule target IP in `nftables`/`iptables`, yet existing long-lived client connections keep hitting the OLD backend IP',
          causes: [
            'Netfilter evaluates `nat` chains (`PREROUTING`/`POSTROUTING`) ONLY on packet #1 (`ct state new`); existing connections continue using the old NAT tuple stored in `nf_conntrack`.'
          ],
          resolution: [
            'Either drain connections cleanly at the application/LB layer or selectively delete ONLY the stale conntrack entry (`conntrack -D -d <VIP> --dport <PORT>`) so new SYNs evaluate the updated DNAT rule.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `tcpdump -i eth1` show incoming packets arriving cleanly on a dual-homed Linux node even while `rp_filter=1` drops 100% of them?',
          a: '`tcpdump` uses `AF_PACKET` raw sockets, which tap packets immediately at the network device driver ingress ring **before** the Linux IP layer executes routing lookups or reverse-path validation (`ip_route_input_noref()`). Thus `tcpdump` proves the frame reached the NIC, while `log_martians=1` in `dmesg` or `nstat` exposes that `rp_filter` subsequently killed it in kernel L3 processing.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do high-scale Kubernetes nodes and BGP routers prefer static `SNAT` (`fully-random`) over `MASQUERADE` when the egress NIC IP is static?',
          a: 'Two reasons: first, `MASQUERADE` inspects the egress interface address table on new flows instead of using a pre-bound static address; second, `MASQUERADE` binds a netdevice notifier that purges ALL active conntrack NAT sessions on that NIC whenever the interface briefly flaps or renews DHCP—turning a sub-second link blip into a total stateful connection reset. `fully-random` also prevents ephemeral port collision races under high Pod concurrency.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain the `max(conf.all.rp_filter, conf.<iface>.rp_filter)` trap when hardening Linux routers.',
          a: 'Many sysctl configs set `conf.all.rp_filter=1` globally and attempt to exempt one overlay/ECMP NIC with `conf.eth1.rp_filter=0`. Because Linux takes the numerical `max()` of `all` (`1`) and `eth1` (`0`), `eth1` stays in strict mode (`1`)! Conversely, `2` (Loose) is numerically larger than `1` (Strict), so `all=0` + per-interface `1` or `2` is the only predictable pattern.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Reproduce an Asymmetric rp_filter Drop with tcpdump vs log_martians',
        objectives: [
          'Trigger an exact `rp_filter=1` asymmetric drop between two namespaces and verify `tcpdump` visibility vs `dmesg` martian logs.',
          'Resolve the asymmetry using `conf.all.rp_filter=0` + `rp_filter=2`.'
        ],
        steps: [
          'Create router namespace `ns-rtr` with two interfaces (`veth0`, `veth1`); install the return route to client `192.0.2.50` exclusively out `veth0` while injecting packets from `192.0.2.50` onto `veth1`.',
          'Enable `log_martians=1` and `rp_filter=1`, observe `tcpdump -ni veth1` receiving ICMP requests while zero replies exit, and confirm `martian source` in `dmesg`.',
          'Apply `conf.all.rp_filter=0` + `conf.veth1.rp_filter=2`, verify ping replies succeed immediately, and delete the disposable namespaces.'
        ]
      },
      references: [
        { label: 'Linux Kernel IP Sysctl Reference (rp_filter)', url: 'https://docs.kernel.org/networking/ip-sysctl.html' },
        { label: 'nftables Wiki: Performing NAT', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Performing_Network_Address_Translation_(NAT)' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 7. cn-linux-mtu-pmtud-mss
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_NETFILTER_DIAG,
    {
      id: 'cn-linux-mtu-pmtud-mss',
      title: 'Linux Path MTU Discovery, ICMP Type 3 Code 4 Blackholes, GSO/GRO & nftables MSS Clamping',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Linux', 'MTU', 'PMTUD', 'MSS Clamping', 'ICMP Type 3 Code 4', 'GSO', 'GRO', 'nftables'],
      reviewDate: '2026-12-17',
      designBrief: 'Resolve silent TCP stalls across VXLAN/IPsec/PPPoE bottlenecks caused by blocked ICMP Fragmentation Needed (Type 3 Code 4), understand GSO/GRO super-packet vs wire MTU semantics, and deploy nft tcp option maxseg size set rt mtu.',
      overview: 'Path MTU blackholes remain one of the stealthiest failure modes across container overlays and enterprise WAN edges: TCP handshakes (`SYN`/`SYN-ACK`), SSH prompts, DNS, and HTTP health checks pass flawlessly—while TLS `Certificate` payloads, large gRPC responses, or file uploads hang indefinitely. Mastering Linux PMTUD (`ip_no_pmtu_disc`), why NIC **GSO/TSO/GRO** makes `tcpdump` show impossible 64 KB frames on 1500B links, and when to deploy **dynamic `nftables` MSS clamping (`size set rt mtu`)** solves MTU blackholes permanently without breaking jumbo frames locally.',
      keyConcepts: [
        {
          term: 'PMTUD Mechanics & ICMP Type 3 Code 4 / ICMPv6 Type 2 Blackholes',
          detail: 'Modern Linux sets the IPv4 `DF=1` (Don’t Fragment) bit on almost all TCP segments (and IPv6 prohibits intermediate router fragmentation entirely!). When a 1500B packet hits a `1450B` VXLAN or `1400B` IPsec tunnel, the router drops it and returns **ICMPv4 Type 3 Code 4 (`Fragmentation Needed`)** or **ICMPv6 Type 2 (`Packet Too Big`)**. If an enterprise firewall or stateless ACL blocks these ICMP errors—or `nf_conntrack` `RELATED` tracking misses them—the sender never learns the smaller path MTU and retransmits 1500B frames until TCP times out.'
        },
        {
          term: 'TCP `MSS` Negotiation vs Dynamic `rt mtu` Clamping',
          detail: 'During TCP 3-way handshake, each side advertises its `MSS` (`MTU - 40B` IPv4 / `MTU - 60B` IPv6). A border router or CNI gateway running `nft` rule `tcp flags syn tcp option maxseg size set rt mtu` dynamically clamps the `MSS` option inside `SYN` and `SYN-ACK` packets to the **egress route’s effective MTU minus 40/60 bytes**—preventing oversized segments from ever being sent over tunnels while leaving local 9000B jumbo traffic untouched!'
        },
        {
          term: 'GSO / TSO / GRO Offloads & `tcpdump` Super-Packet Illusion',
          detail: 'With **TSO/GSO** (TX) and **GRO** (RX) enabled on Linux NICs/veths, the kernel hands 64 KB "super-SKBs" down through `iptables`/`nftables`/`tc` and `tcpdump` captures them as `length 2920` or `16384` even when interface MTU is `1500`! Hardware NIC segmentation chops them into `1500B` wire frames right before PHY transmission—so seeing >1500B TCP frames in `tcpdump` on a local host does NOT automatically mean an MTU violation unless `DF` frames actually fail to cross the wire.'
        },
        {
          term: 'Kernel Route MTU Cache (`ip route get`) & `tcp_mtu_probing`',
          detail: 'When Linux receives valid ICMP Type 3 Code 4, it caches the lower PMTU per destination in the kernel routing exception cache (`ip route show cache` / `ip route get <dst>` showing `mtu 1450 expires ...`). Enabling `net.ipv4.tcp_mtu_probing=1` (RFC 4821 Packetization Layer PMTUD) lets Linux automatically probe smaller segments when blackhole retransmissions stall, even if ICMP Type 3 Code 4 is completely filtered upstream!'
        }
      ],
      architectureDetails: [
        'Where MSS Clamping Fails (UDP, QUIC/HTTP3 & IPSec/VXLAN Outer): `tcp option maxseg` ONLY protects TCP! Modern HTTP/3 (`QUIC` over UDP/443), WireGuard, and VXLAN/Geneve overlays carry NO TCP MSS option. Those protocols depend strictly on: (1) accurate Pod/tunnel interface MTUs (`1450`/`1420`/`1380`), (2) permitting ICMP Type 3 Code 4 / ICMPv6 Type 2 across all firewalls, and (3) enabling `tcp_mtu_probing=1` + QUIC DPLPMTUD.',
        'Enterprise NGFW & Cloud Gateway Interactions: Many legacy Palo Alto/FortiGate or cloud NACL templates block all incoming ICMP except Echo Reply (`Type 0`). When Kubernetes nodes terminate IPsec VPNs or AWS/Azure overlays behind such ACLs, explicitly permit **ICMP Type 3 Code 4 (IPv4)** and **ICMPv6 Type 2 (IPv6)** inbound/outbound across every transit zone—and remember ICMP Type 3 Code 4 must also pass `ct state related` inspection when tied to an active TCP tuple.',
        'Preconditions & Operational Risk Warning: Never clamp TCP MSS globally to an artificially tiny fixed value like `1200` on high-throughput data center interfaces—it slashes TLS/bulk efficiency and wastes packet-per-second budgets. Always use dynamic **`rt mtu`** clamping (`size set rt mtu`) scoped strictly to tunnel/WAN egress chains (`forward`/`postrouting`). Also verify `ip_no_pmtu_disc` remains `0` (default) so PMTUD stays enabled.',
        'Deterministic Rollback: Remove the temporary `nftables` MSS clamping table (`nft delete table inet mss_clamp`) or revert `sysctl -w net.ipv4.tcp_mtu_probing=0` (`ip route flush cache` clears stale learned PMTU route exceptions immediately if a path MTU expands back to 1500/9000).'
      ],
      cliConfigs: [
        {
          title: 'Dynamic Route-Aware MSS Clamping (nftables) & RFC 4821 TCP Blackhole Probing',
          platform: 'Linux 6.x / nftables & sysctl',
          code: `# 1. Enable RFC 4821 PLPMTUD fallback on Linux servers/gateways (0=off, 1=on blackhole, 2=always)
sysctl -w net.ipv4.tcp_mtu_probing=1
sysctl -w net.ipv4.tcp_base_mss=1024

# 2. Dynamically clamp TCP MSS ONLY to each egress route's actual MTU in forward hook
nft add table inet mss_clamp
nft add chain inet mss_clamp forward '{ type filter hook forward priority mangle; policy accept; }'
nft add rule  inet mss_clamp forward tcp flags syn / syn,rst tcp option maxseg size set rt mtu

# 3. Always explicitly permit PMTUD ICMP error types across stateful/stateless filters
# IPv4: Type 3 Code 4 (fragmentation-needed); IPv6: Type 2 (packet-too-big)
nft add chain inet mss_clamp icmp_pmtud '{ type filter hook forward priority filter; policy accept; }'
nft add rule  inet mss_clamp icmp_pmtud icmp type destination-unreachable icmp code frag-needed accept
nft add rule  inet mss_clamp icmp_pmtud icmpv6 type packet-too-big accept

# Rollback: nft delete table inet mss_clamp; sysctl -w net.ipv4.tcp_mtu_probing=0`
        },
        {
          title: 'Pinpoint Exact Path MTU Bottleneck, Kernel PMTU Cache & GSO/GRO Offload Flags',
          platform: 'Linux Diagnostic CLI (ping / ip route / tracepath / ethtool)',
          code: `# 1. Binary-search exact effective L3 MTU with DF=1 (payload + 28B IP/ICMP = wire MTU)
ping -M do -c 3 -s 1472 198.51.100.50   # Tests 1500B wire MTU
ping -M do -c 3 -s 1422 198.51.100.50   # Tests 1450B VXLAN wire MTU
tracepath -n 198.51.100.50

# 2. Inspect Linux cached PMTU exceptions learned from ICMP Type 3 Code 4
ip route get 198.51.100.50
ip -6 route get 2001:db8:10::50

# 3. Check NIC GSO/TSO/GRO segmentation offloads (explains >1500B tcpdump frames!)
ethtool -k eth0 | grep -E "tcp-segmentation-offload|generic-segmentation-offload|generic-receive-offload"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `ping -M do -s 1472 198.51.100.50` fails with `Frag needed and DF set (mtu = 1450)` (or times out silently when ICMP 3/4 is blocked), while `ping -M do -s 1422` succeeds at 0% loss. `ip route get 198.51.100.50` displays `cache mtu 1450`, and `tcpdump` confirms `SYN` options clamped cleanly from `mss 1460` down to `mss 1410` across the `1450B` tunnel.',
      comparisonTable: {
        title: 'PMTUD & MSS Remediation Tools Compared',
        headers: ['Mechanism', 'Protocol Coverage', 'Requires ICMP 3/4?', 'Ideal Deployment Layer'],
        rows: [
          ['Correct Interface / Pod MTU', 'ALL (TCP, UDP, QUIC, ICMP)', 'No (proactive)', 'CNI `veth`, `tunl0`, `vxlan`, GRE/IPsec interfaces'],
          ['ICMP Type 3 Code 4 / Type 2 Permit', 'ALL DF=1 protocols', 'Yes (is the signal!)', 'Every enterprise NGFW, ACL, and security group'],
          ['`nft ... maxseg size set rt mtu`', 'TCP only (`SYN`/`SYN-ACK`)', 'No', 'WAN/VPN edge gateways & PPPoE/VXLAN routers'],
          ['`tcp_mtu_probing=1` (RFC 4821)', 'TCP sender-side fallback', 'No (probes after blackhole)', 'Linux origin servers & Kubernetes ingress/egress proxies']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Users connect over corporate IPsec VPN to a Kubernetes API gateway: `curl -k https://.../healthz` returns 200 OK, yet `POST` requests > 2 KB hang indefinitely after TLS `ClientHello`',
          causes: [
            'The IPsec path MTU is `1380B` while Pods/Ingress send `1500B` (`MSS 1460`, `DF=1`), and an upstream perimeter ACL dropped ICMP Type 3 Code 4 `Frag needed` responses.'
          ],
          resolution: [
            'Prove the cliff using `ping -M do -s 1472` vs `-s 1352`; permit ICMP Type 3 Code 4 (and IPv6 Type 2) across the firewall, apply `tcp option maxseg size set rt mtu` on the VPN gateway, and enable `tcp_mtu_probing=1`.'
          ]
        },
        {
          symptom: 'Junior engineer captures `tcpdump` on a worker node `eth0` and escalates an emergency claiming the kernel is sending illegal 8,760-byte TCP packets onto a 1500B switch trunk',
          causes: [
            'TSO/GSO (`tcp-segmentation-offload`, `generic-segmentation-offload`) is enabled on the NIC, so `tcpdump` hooks before NIC hardware segments the super-frame into 1500B wire packets.'
          ],
          resolution: [
            'Verify `ethtool -k eth0` shows TSO/GSO `on`, and capture on an external mirror/switch port (or temporarily test `ethtool -K eth0 gso off tso off` in lab only) to confirm actual wire frames respect 1500B MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `nftables` `tcp option maxseg size set rt mtu` fix broken HTTPS/API downloads behind a 1400B tunnel without hurting 9000B local jumbo frames?',
          a: 'Unlike hardcoding a flat `1360` MSS on all traffic, `rt mtu` dynamically reads the MTU of the specific egress routing entry selected for each TCP `SYN` / `SYN-ACK`. Flows exiting onto a `1400B` VPN/tunnel interface get clamped to `1360` (`1400 - 40`), whereas intra-rack flows exiting onto a `9000B` jumbo interface retain `MSS 8960`.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `net.ipv4.tcp_mtu_probing=1` NOT protect QUIC/HTTP3 or DNS over UDP applications when ICMP Type 3 Code 4 is blocked?',
          a: '`tcp_mtu_probing` operates exclusively inside the Linux kernel TCP congestion/retransmission state machine—sending smaller TCP segments when blackhole timeouts trigger. UDP sockets (`QUIC`, WireGuard, large DNS over UDP) have no kernel retransmission FSM, so they rely on application-layer DPLPMTUD or explicitly permitting ICMP Type 3 Code 4 / ICMPv6 Type 2.',
          difficulty: 'Principal'
        },
        {
          q: 'When running `ping -M do -s 1422` to verify a 1450-byte VXLAN Pod interface MTU, why is the `-s` payload `1422` rather than `1450`?',
          a: '`ping -s` specifies only the ICMP data payload size. Adding the `20-byte` IPv4 header and `8-byte` ICMP echo header (`28 bytes` total) makes `1422 + 28 = 1450` bytes on the L3 interface (for IPv6, add `40B IPv6 + 8B ICMPv6 = 48B`, so `-s 1402` tests `1450B` IPv6 wire MTU).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inject a Silent PMTUD Blackhole & Cure It with Dynamic `rt mtu` MSS Clamping',
        objectives: [
          'Reproduce a classic "ping works, large TCP transfer hangs" PMTUD blackhole across a 1400B bottleneck link with ICMP Type 3 Code 4 dropped.',
          'Observe both `nftables` `size set rt mtu` and `tcp_mtu_probing=1` resolve the stall.'
        ],
        steps: [
          'Wire `ns-client` -> `ns-rtr` (`eth0` MTU `1500`, `eth1` MTU `1400`) -> `ns-srv` (`1500`), and temporarily drop `icmp type destination-unreachable icmp code frag-needed` on `ns-rtr`.',
          'Send a 4 KB HTTP payload from `ns-srv` to `ns-client` and observe TCP retransmissions stalling in `ss -ti` / `tcpdump`.',
          'Apply `nft add rule ... tcp flags syn / syn,rst tcp option maxseg size set rt mtu` on `ns-rtr`, re-run the HTTP transfer, confirm completion at `MSS 1360`, and delete all test namespaces.'
        ]
      },
      references: [
        { label: 'Linux Kernel Segmentation Offloads (GSO/TSO/GRO)', url: 'https://docs.kernel.org/networking/segmentation-offloads.html' },
        { label: 'Linux Kernel IP Sysctl Reference (PMTUD & tcp_mtu_probing)', url: 'https://docs.kernel.org/networking/ip-sysctl.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 8. cn-linux-ss-nstat-ethtool-drops
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_LINUX_KERNEL,
    SUB_LINUX_NETFILTER_DIAG,
    {
      id: 'cn-linux-ss-nstat-ethtool-drops',
      title: 'Socket & NIC Drop Forensics: ss -tinop, nstat -az, ethtool -S, dropwatch & SoftIRQ Drops',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Linux', 'ss', 'nstat', 'ethtool', 'dropwatch', 'SoftIRQ', 'Ring Buffer', 'RSS', 'RPS'],
      reviewDate: '2026-12-17',
      designBrief: 'Localize silent Linux packet drops across the full kernel RX/TX stack using ss -tinop (TCP queue/retrans/pacing), nstat -az SNMP counters, ethtool -S NIC ring drops, /proc/net/softnet_stat SoftIRQ budget exhaustion, and dropwatch/tc qdisc.',
      overview: 'When an application complains of "random 200ms latency spikes or dropped API calls" on a Kubernetes node or Linux proxy, `ping` and `ifconfig` are blind. Senior network engineers triage systematically across **four distinct kernel drop boundaries**: (1) Physical NIC & RX ring buffers (`ethtool -S`, `rx_missed_errors`), (2) SoftIRQ / NAPI polling queues (`/proc/net/softnet_stat` `time_squeeze` & `dropped`), (3) IP/TCP stack & listen-backlog discards (`nstat -az`, `ListenDrops`, `TCPOFOQueue`), and (4) per-socket buffers/retransmissions (`ss -tinop`) plus exact kernel line-of-code drop points (`dropwatch` / `perf` `skb:kfree_skb`).',
      keyConcepts: [
        {
          term: 'Socket-Level Forensics (`ss -tinop`)',
          detail: '`ss -tinop` prints `Recv-Q` / `Send-Q` occupancy (or current vs max `SYN`/`Accept` backlog on `LISTEN` sockets!), owning PID (`-p`), timer state (`retrans`, `keepalive`), and rich internal TCP metrics (`-i`): congestion algorithm (`cubic`/`bbr`), `cwnd`, `rtt`/`minrtt`, `retrans` counts, `lost`, `bytes_acked`, and `pacing_rate`. High `Recv-Q` on an `ESTAB` socket proves the **application** is stalled reading, NOT the network!'
        },
        {
          term: 'Kernel Stack Counters (`nstat -az`)',
          detail: '`nstat -az` dumps cumulative kernel MIBs cleanly (never ignore zero counters when diffing!). Critical indicators: `TcpExtListenOverflows` & `TcpExtListenDrops` (app `accept()` backlog saturated—fix `somaxconn` + app workers), `TcpExtTCPTimeWaitOverflow`, `TcpExtTCPRetransSegs`, `IpExtInOctets`, and `UdpInErrors` / `UdpRcvbufErrors` (DNS/VXLAN UDP buffer overruns).'
        },
        {
          term: 'NIC Ring Buffer & Hardware Drops (`ethtool -S` & `ethtool -g`)',
          detail: 'If the NIC DMA ring (`ethtool -g eth0`: e.g., `RX: 256` default vs `4096` max) fills faster than NAPI SoftIRQ drains packets during microbursts, the NIC drops frames BEFORE Linux even sees them! `ethtool -S eth0` exposes `rx_missed_errors`, `rx_fifo_errors`, `rx_no_buffer_count`, or `rx_xdp_drop`. Raising `ethtool -G eth0 rx 4096` absorbs microbursts with negligible memory cost.'
        },
        {
          term: 'SoftIRQ Budget Exhaustion (`/proc/net/softnet_stat`) & RSS/RPS Tuning',
          detail: 'Each CPU core runs `NET_RX_SOFTIRQ` up to `net.core.netdev_budget` (default `300` packets) and `netdev_budget_usecs` (`2000–8000` us) per poll. Column 2 (`dropped`) in `/proc/net/softnet_stat` increments when `netdev_max_backlog` (`1000` default) overflows; Column 3 (`time_squeeze`) increments when the CPU runs out of budget before draining the RX ring! Fix by spreading IRQs across cores via NIC **RSS** (`ethtool -L`) or software **RPS**, and raising `netdev_max_backlog` / `netdev_budget`.'
        }
      ],
      architectureDetails: [
        'Exact Drop Localization Workflow (`Wire -> NIC -> SoftIRQ -> IP/Netfilter -> Socket`): (1) Check `ethtool -S` + `ip -s link` (physical CRC vs RX ring full); (2) Check `/proc/net/softnet_stat` columns 2 & 3 (per-CPU `ksoftirqd` saturation on single core?); (3) Check `nstat -az` (SYN/Listen drops, UDP buffer drops, conntrack/RPF drops); (4) Run `dropwatch -l kas` (or `bpftrace`/`pwru`) to pinpoint the exact kernel function (`tcp_v4_rcv`, `nf_hook_slow`, `ip_forward`) calling `kfree_skb()`.',
        'Why `tc -s qdisc show` Matters on TX: Outbound microburst drops rarely show up in `ethtool -S` TX counters if `tc` (`fq_codel`, `tbf`, `htb`) or container bandwidth-limiting qdiscs dropped them first! Always compare `tc -s qdisc show dev <if>` `dropped`/`overlimits` alongside NIC TX ring counters.',
        'Preconditions & Operational Risk Warning: Raising `ethtool -G <nic> rx 4096 tx 4096` or modifying `ethtool -L <nic> combined <N>` briefly resets the NIC driver ring on many network cards (`ixgbe`, `i40e`, `mlx5`), causing a 1–3 second link carrier flap! Always run ring/channel changes during maintenance windows and avoid blindly setting `rx 4096` on sub-1G latency-critical voice interfaces where deep rings add bufferbloat.',
        'Deterministic Rollback: Record baseline `ethtool -g eth0`, `ethtool -l eth0`, `sysctl net.core`, and `nstat -z` before adjustments. Roll back ring/queue changes with `ethtool -G eth0 rx <orig> tx <orig>` and `sysctl -w net.core.netdev_max_backlog=<orig>`; stop `dropwatch` immediately after short capture windows so kernel tracepoint overhead clears.'
      ],
      cliConfigs: [
        {
          title: 'Four-Layer Linux Drop Triage Playbook (NIC -> SoftIRQ -> MIB -> Socket -> kfree_skb)',
          platform: 'Linux 6.x Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Layer 1/2: NIC hardware & ring-buffer drops + current ring sizes
ip -s -s link show dev eth0
ethtool -g eth0
ethtool -S eth0 | grep -iE "drop|err|miss|fifo|over|fail|pause" | grep -v ": 0$"

# 2. Layer 2.5: SoftIRQ queue drops (col 2) and budget time_squeeze (col 3) per CPU (hex)
awk '{printf "CPU%-3d total=0x%s dropped=%d time_squeeze=%d\\n", NR-1, $1, strtonum("0x"$2), strtonum("0x"$3)}' /proc/net/softnet_stat

# 3. Layer 3/4: Delta-watch kernel SNMP/MIB drops & listen overflows (0-baseline diff)
nstat -z > /dev/null; sleep 5; nstat -az | grep -iE "Drop|Overflow|Retrans|Err|Fail|NoRoutes|Rcvbuf"

# 4. Layer 4/App: Per-socket TCP state, Send-Q/Recv-Q, RTT, retrans & congestion control
ss -tinop state established '( dport = :443 or sport = :443 )' | head -n 30
ss -tlnp

# 5. Kernel exact drop symbol trace (Ctrl-C after 5s; requires debug/kallsyms)
# timeout 5 dropwatch -l kas`
        },
        {
          title: 'Tune RX Ring Buffers, Multi-Queue RSS, SoftIRQ Budget & Socket Backlogs',
          platform: 'Linux 6.x / ethtool & sysctl (Maintenance Window Tuning)',
          code: `# 1. Inspect max hardware channels and expand RX/TX rings to absorb 10G/25G microbursts
ethtool -l eth0
# ethtool -L eth0 combined 8
# ethtool -G eth0 rx 4096 tx 4096

# 2. Raise SoftIRQ backlog & polling budget for bursty virtual/Kubernetes traffic
sysctl -w net.core.netdev_max_backlog=16384
sysctl -w net.core.netdev_budget=600
sysctl -w net.core.netdev_budget_usecs=8000

# 3. Raise TCP accept/SYN backlogs for bursty Ingress/API pods (app listen() must also match!)
sysctl -w net.core.somaxconn=32768
sysctl -w net.ipv4.tcp_max_syn_backlog=16384

# Rollback: restore baseline values via sysctl -w and ethtool -G`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before tuning under a 25G burst test, `ethtool -S eth0` reports rising `rx_missed_errors`, `/proc/net/softnet_stat` shows CPU 0 `time_squeeze` incrementing, and `nstat` logs `TcpExtListenOverflows`. After enabling 8 RSS channels, `rx 4096`, `netdev_budget=600`, and `somaxconn=32768`, `rx_missed_errors` and `dropped` freeze at `0` while `ss -tinop` shows clean `bbr`/`cubic` pacing with zero `Send-Q` buildup.',
      comparisonTable: {
        title: 'Linux Kernel Drop Counter Cheat Sheet',
        headers: ['Tool & Metric', 'Exact Failure Boundary', 'Likely Root Cause', 'Primary Fix'],
        rows: [
          ['`ethtool -S` `rx_missed_errors`', 'NIC PHY -> DMA Ring', 'RX ring too small or CPU IRQ pinned to 1 core', 'Expand `ethtool -G rx 4096`; balance RSS `ethtool -L`'],
          ['`softnet_stat` col 2 (`dropped`)', 'NIC NAPI -> `backlog` queue', '`netdev_max_backlog` overflow on single core', 'Enable RPS/RSS + raise `netdev_max_backlog`'],
          ['`softnet_stat` col 3 (`time_squeeze`)', 'SoftIRQ CPU poll loop', '`netdev_budget` / `usecs` exhausted before ring empty', 'Increase `netdev_budget` + distribute IRQs across CPUs'],
          ['`nstat` `TcpExtListenOverflows`', 'Kernel TCP -> App `accept()`', 'App thread starved or `somaxconn` < SYN burst', 'Raise `somaxconn` + scale app worker accept loop'],
          ['`ss -tinop` high `Recv-Q` (`ESTAB`)', 'Socket RX buffer -> App `read()`', 'Slow/blocked application process (NOT network!)', 'Profile app GC/DB/disk wait; network is healthy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'High-rate DNS (`CoreDNS`) or VXLAN Pod nodes drop UDP responses intermittently under load while `ping` and TCP APIs show 0% packet loss',
          causes: [
            'UDP receive buffers overflowed at the socket layer (`nstat` shows `UdpRcvbufErrors` and `UdpInErrors` climbing rapidly), or single-CPU RSS hashed all UDP encapsulation onto CPU 0.'
          ],
          resolution: [
            'Verify `nstat -az UdpRcvbufErrors UdpInErrors` and `ss -unap` (`Recv-Q` full on port 53).',
            'Increase `net.core.rmem_max` / `rmem_default`, distribute UDP flows across RSS/RPS (`rx-flow-hash udp4 sdfn`), and scale DNS/socket workers (`SO_REUSEPORT`).'
          ]
        },
        {
          symptom: 'API clients see sudden `Connection reset by peer` / SYN timeouts during traffic spikes even though backend Pod CPU is only 40%',
          causes: [
            '`TcpExtListenOverflows` and `TcpExtListenDrops` are climbing in `nstat` because the listening app’s `listen(backlog)` (clamped by `net.core.somaxconn`, historically `128` on older distros) overflowed.'
          ],
          resolution: [
            'Check `ss -lnt` (`Send-Q` column on a `LISTEN` socket shows its actual max accept backlog!) and `nstat -az TcpExtListenOverflows`.',
            'Raise `net.core.somaxconn` (and Pod `net.core.somaxconn` sysctl if namespaced) AND update the server config (`nginx backlog`, Go/Netty `SOMAXCONN`) so the app requests the larger queue.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'When running `ss -tinop`, what is the completely opposite meaning of the `Send-Q` column on a `LISTEN` socket versus an `ESTABLISHED` socket?',
          a: 'On an `ESTABLISHED` socket, `Recv-Q` shows bytes buffered waiting for the local app to `read()`, and `Send-Q` shows unacknowledged bytes waiting in the kernel TX queue (network congestion or slow peer). On a `LISTEN` socket, `Recv-Q` shows how many completed handshakes are waiting for the app to call `accept()`, while `Send-Q` displays the **maximum configured `accept()` backlog size** (e.g., `128` or `4096`)!',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prove in 30 seconds whether packet loss is happening inside the physical NIC ring buffer versus inside the Linux SoftIRQ processing loop?',
          a: 'Compare `ethtool -S <nic>` against `/proc/net/softnet_stat`. Rising `rx_missed_errors` or `rx_fifo_errors` in `ethtool -S` means the NIC dropped packets on the wire because the hardware RX DMA ring wasn’t drained fast enough. Rising column 2 (`dropped`) or column 3 (`time_squeeze`) in `/proc/net/softnet_stat` means the NIC handed packets up, but the per-CPU SoftIRQ `backlog` queue or `netdev_budget` overflowed inside Linux.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can `dropwatch -l kas` trigger false-alarm confusion if an engineer doesn’t distinguish normal `kfree_skb()` calls from actual packet loss?',
          a: '`dropwatch` hooks every `kfree_skb` call in the Linux kernel—including expected TCP duplicate ACK cleanup, filtered multicast/broadcast frames on unused sockets, and normal `tc`/netfilter rejections. Always correlate `dropwatch` symbol names (like `nf_hook_slow`, `tcp_v4_rcv`, or `ip_rcv_core`) with rising `nstat` / `ethtool -S` drop counters during the exact symptom window.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trigger & Diagnose Socket Accept-Queue Overflows & TX Queue Drops',
        objectives: [
          'Observe `ss -lnt` `Recv-Q` vs `Send-Q` saturation and `nstat -az TcpExtListenOverflows`.',
          'Correlate `tc -s qdisc` TX drops with `ss -tinop` RTT and `retrans` metrics.'
        ],
        steps: [
          'On a disposable Linux namespace, start a deliberately paused TCP listener with a tiny backlog (`backlog=4` in Python `socket.listen(4)` without calling `accept()`).',
          'Open 12 concurrent connections from a peer namespace; inspect `ss -lnt` (`Recv-Q` exceeds `4`) and `nstat -az TcpExtListenOverflows TcpExtListenDrops` incrementing.',
          'Increase backlog and call `accept()`, verify overflows stop, and clean up the test script and namespace.'
        ]
      },
      references: [
        { label: 'Linux Kernel Scaling & SoftIRQ / RSS / RPS Guide', url: 'https://docs.kernel.org/networking/scaling.html' },
        { label: 'Linux man-pages: ss(8)', url: 'https://man7.org/linux/man-pages/man8/ss.8.html' },
        { label: 'Linux man-pages: nstat(8)', url: 'https://man7.org/linux/man-pages/man8/nstat.8.html' },
        { label: 'Linux man-pages: ethtool(8)', url: 'https://man7.org/linux/man-pages/man8/ethtool.8.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 9. cn-docker-bridge-host-ports-dns
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_CONTAINER_SERVICES,
    {
      id: 'cn-docker-bridge-host-ports-dns',
      title: 'Docker Network Drivers (bridge/host/none), Published Port DNAT/docker-proxy & 127.0.0.11 DNS',
      level: 'Senior',
      studyTime: '3h',
      tags: ['Docker', 'bridge', 'docker0', 'docker-proxy', '127.0.0.11', 'DNAT', 'DOCKER-USER'],
      reviewDate: '2026-12-17',
      designBrief: 'Trace Docker packet paths through docker0 vs user-defined bridges, compare iptables DOCKER-chain DNAT vs userspace docker-proxy hairpin/userland proxy, enforce perimeter ACLs cleanly in DOCKER-USER, and inspect embedded 127.0.0.11 DNS.',
      overview: 'Understanding single-host container networking demystifies 80% of Kubernetes CNI plumbing. Docker implements bridge networking using standard Linux `netns`, `veth` pairs attached to `docker0` (default bridge) or custom `br-<id>` bridges, `iptables`/`nftables` `DOCKER` NAT/filter chains, an optional userspace `docker-proxy` forwarder, and an embedded `127.0.0.11` DNS server injected strictly on user-defined networks. Knowing why firewall rules in `INPUT` fail to protect `-p 8080:80` containers—and why custom bridges outperform `docker0`—is mandatory for securing container hosts.',
      keyConcepts: [
        {
          term: 'Default `docker0` vs User-Defined Bridges (`br-<netid>`)',
          detail: 'Containers on the default `docker0` bridge (`172.17.0.0/16`) share flat L2 reachability (`--icc=true` default), receive **no automatic DNS name resolution**, and inherit legacy `iptables` MASQUERADE. User-defined bridges (`docker network create app-net`) isolate networks via per-bridge `DOCKER-ISOLATION-STAGE-*` chains, enable automatic container name/alias DNS via `127.0.0.11`, and let you configure custom subnets and MTUs cleanly.'
        },
        {
          term: 'Published Port (`-p 8080:80`) DNAT vs `docker-proxy` Hairpin',
          detail: 'When publishing `-p 0.0.0.0:8080:80`, Docker inserts a `PREROUTING` / `OUTPUT` `DNAT` rule inside the `DOCKER` NAT chain rewriting host port `8080` -> `172.18.0.5:80`, AND spawns a userspace `docker-proxy` process bound to `0.0.0.0:8080` as a fallback for localhost hairpin or kernel setups lacking `route_localnet`. Setting `"userland-proxy": false` in `/etc/docker/daemon.json` eliminates `docker-proxy` CPU/FD overhead on modern kernels (`hairpin` + `br_netfilter`).'
        },
        {
          term: 'Why `INPUT` Rules Miss Containers & How `DOCKER-USER` Protects Hosts',
          detail: 'Because external packets hitting `-p 8080:80` undergo `DNAT` in `PREROUTING` to the container’s `172.18.0.5` IP, the Linux kernel routes them through the **`FORWARD`** chain—bypassing `INPUT` completely! Furthermore, Docker prepends rules to `DOCKER` at runtime. Always place enterprise host/ingress ACLs inside the **`DOCKER-USER`** chain, which Docker executes BEFORE its own `DOCKER` rules and never overwrites.'
        },
        {
          term: 'Embedded Docker DNS (`127.0.0.11`) Mechanics & `host` / `none` Modes',
          detail: 'Inside a user-defined bridge container, `/etc/resolv.conf` points to `nameserver 127.0.0.11`. Docker programs two NAT rules inside the container’s `netns` redirecting `127.0.0.11:53` (UDP/TCP) to a random ephemeral port where the `dockerd` daemon listens—resolving local service names or forwarding external lookups to host upstream DNS (trap: `127.0.0.53` systemd-resolved on the host cannot be used inside containers, so Docker substitutes fallback public resolvers unless configured!). `--network host` shares the root `netns`; `--network none` creates only `lo`.'
        }
      ],
      architectureDetails: [
        'Complete Docker Published-Port Packet Walk: External client `192.0.2.50` sends `SYN` to host `198.51.100.20:8080`. Host `eth0` passes packet into `PREROUTING` -> `DOCKER` NAT chain translates destination to `172.18.0.5:80` -> Linux FIB routes `172.18.0.5` out `br-app` -> `FORWARD` evaluates `DOCKER-USER` (your perimeter ACL!) then `DOCKER-ISOLATION` & `DOCKER` accept -> `veth` delivers frame to container `eth0`. Replies return via `br-app` -> conntrack automatically un-DNATs source back to `198.51.100.20:8080`.',
        'IP Overlap & `bip` / `default-address-pools` Corporate Trap: Docker’s default `172.17.0.0/16` (`docker0`) and `172.18.0.0/16`–`172.31.0.0/16` custom pools frequently collide with enterprise RFC 1918 data center or branch VPN subnets! Always lock `/etc/docker/daemon.json` `"bip"` and `"default-address-pools"` to a dedicated non-overlapping CNI/container supernet (e.g., `100.64.128.0/17` CGNAT or reserved `10.240.0.0/16`) before deploying hosts.',
        'Preconditions & Operational Risk Warning: Publishing containers without specifying `-p 127.0.0.1:8080:80` (e.g., `-p 8080:80`) binds `0.0.0.0` AND inserts an `ACCEPT` rule in the `DOCKER` `FORWARD` chain—bypassing UFW/firewalld `INPUT` deny policies and exposing internal databases or dashboards directly to the LAN/Internet! Also beware editing `DOCKER` chains manually, as `systemctl restart docker` wipes and rebuilds them.',
        'Deterministic Rollback: Keep `/etc/docker/daemon.json` under version control and test `DOCKER-USER` rules using `iptables -I DOCKER-USER 1 ...` with an auto-revert `systemd-run` timer during remote edits. To revert a custom Docker network or address pool safely, stop affected compose stacks (`docker compose down`), remove the network (`docker network rm app-net`), and restore the previous `daemon.json`.'
      ],
      cliConfigs: [
        {
          title: 'Enterprise-Safe Docker daemon.json (Non-Overlapping Pools, No Userland Proxy) & DOCKER-USER ACL',
          platform: 'Linux Container Host (/etc/docker/daemon.json + iptables)',
          code: `# /etc/docker/daemon.json — prevent RFC 1918 overlap & bypass docker-proxy overhead
# {
#   "bip": "100.64.128.1/24",
#   "default-address-pools": [
#     { "base": "100.64.129.0/17", "size": 24 }
#   ],
#   "userland-proxy": false,
#   "iptables": true,
#   "live-restore": true
# }

# Secure published container ports in DOCKER-USER (evaluated BEFORE Docker ACCEPT rules!)
# Note: Use 'conntrack --ctorigdstport' or post-DNAT container port depending on direction
iptables -F DOCKER-USER
iptables -A DOCKER-USER -i eth0 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
iptables -A DOCKER-USER -i eth0 -s 10.20.0.0/16 -p tcp -m conntrack --ctorigdstport 8080 -j ACCEPT
iptables -A DOCKER-USER -i eth0 -j DROP
iptables -A DOCKER-USER -j RETURN

# Rollback: iptables -F DOCKER-USER && iptables -A DOCKER-USER -j RETURN`
        },
        {
          title: 'Inspect Docker Bridge, PREROUTING DNAT & Embedded 127.0.0.11 DNS NAT Inside Container netns',
          platform: 'Linux Host + Docker Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Inspect user-defined bridge subnet, MTU & attached veth endpoints
docker network create --driver bridge --subnet 100.64.130.0/24 --opt com.docker.network.driver.mtu=1450 app-net
docker network inspect app-net --format '{{json .IPAM.Config}} {{json .Options}}'

# 2. Verify host PREROUTING DNAT & DOCKER-USER counters
iptables-save -t nat | grep -E "DOCKER|DNAT" | head -n 20
iptables -L DOCKER-USER -v -n

# 3. Inspect container's own 127.0.0.11 DNS redirection inside its netns via nsenter
PID=$(docker inspect -f '{{.State.Pid}}' web-api)
nsenter -t "$PID" -n iptables-save -t nat
nsenter -t "$PID" -n cat /etc/resolv.conf`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `nsenter -t "$PID" -n iptables-save -t nat` reveals Docker’s `DOCKER_OUTPUT` and `DOCKER_POSTROUTING` DNAT rules translating `127.0.0.11:53` to an ephemeral loopback listener socket on the host; `iptables -L DOCKER-USER -v -n` blocks unauthorized WAN sources before `DOCKER` chain `ACCEPT` rules execute.',
      comparisonTable: {
        title: 'Docker Single-Host Network Modes Compared',
        headers: ['Mode', 'Namespace & Isolation', 'DNS Behavior', 'Primary Production Use Case & Caveat'],
        rows: [
          ['Default `bridge` (`docker0`)', 'Private `netns` + shared `docker0` L2', 'Host DNS only (NO name discovery)', 'Legacy only; avoid in multi-app production'],
          ['User-Defined `bridge`', 'Private `netns` + isolated `br-*` L2', 'Embedded `127.0.0.11` name/alias DNS', 'Standard multi-container apps with Compose'],
          ['`--network host`', 'Shares host root `netns` (`eth0` direct)', 'Inherits host `/etc/resolv.conf`', 'Zero NAT overhead / BGP/CNI daemons; no port isolation'],
          ['`--network none`', 'Private `netns` with `lo` only', 'None', 'Offline batch workers / custom manual CNI plumbing']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Engineer configures `ufw deny 8080` (or `iptables -A INPUT -p tcp --dport 8080 -j DROP`), yet external scanners still reach a Dockerized web app on port `8080`',
          causes: [
            'Docker inserted a `PREROUTING` `DNAT` rule to the container’s bridge IP (`172.17.0.2:80`) and an `ACCEPT` in `FORWARD` (`DOCKER` chain)—bypassing `INPUT` completely!'
          ],
          resolution: [
            'Bind internal-only services explicitly to localhost (`-p 127.0.0.1:8080:80`) AND enforce ingress allowlists inside `DOCKER-USER` using `-m conntrack --ctorigdstport 8080` (or post-DNAT container port).'
          ]
        },
        {
          symptom: 'Containers on a custom bridge resolve each other by name via `127.0.0.11`, yet fail to resolve internal corporate `*.corp.example` domains even though `systemd-resolved` works on the host',
          causes: [
            'Host `/etc/resolv.conf` points to `127.0.0.53` (`systemd-resolved` stub). Because `127.0.0.53` inside a container `netns` resolves to the container itself, Docker falls back to public `8.8.8.8` which cannot resolve internal split-DNS zones!'
          ],
          resolution: [
            'Configure explicit reachable corporate DNS server IPs inside `/etc/docker/daemon.json` (`"dns": ["10.10.0.53", "10.10.0.54"]`) or bind `systemd-resolved` on the `docker0`/bridge gateway IP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does placing a `DROP` rule in the host Linux `INPUT` chain fail to block external traffic reaching a Docker container published with `-p 8080:80`?',
          a: 'Docker maps `-p 8080:80` using a `PREROUTING` `DNAT` rule before the kernel’s routing decision. Because the destination IP changes from the host’s NIC IP to the container’s private bridge IP (`172.18.0.5`), the Linux kernel routes the packet into the **`FORWARD`** chain (`DOCKER-USER` -> `DOCKER`) rather than `INPUT`. Only rules in `PREROUTING` `raw` or `FORWARD` (`DOCKER-USER`) intercept it.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Docker’s embedded `127.0.0.11` DNS actually work inside a container network namespace when nothing inside the container is listening on port 53?',
          a: 'Docker creates two internal `iptables` NAT rules inside the container’s own `netns` (`DOCKER_OUTPUT` and `DOCKER_POSTROUTING`) whenever attached to a user-defined network. Queries sent to `127.0.0.11:53` are DNATed to an ephemeral high port bound by the `dockerd` daemon across the namespace socket, which answers container alias lookups locally or forwards external queries upstream.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do enterprise security engineers disable `userland-proxy` (`"userland-proxy": false`) in `/etc/docker/daemon.json`?',
          a: 'By default, Docker spawns one `docker-proxy` userspace process per published port-protocol binding—wasting memory/FDs on large port ranges and masking true client source IPs behind `172.17.0.1` when kernel `DNAT` falls back to proxy forwarding. Disabling it forces 100% in-kernel `PREROUTING` DNAT + bridge `hairpin` mode.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inspect Docker DNAT Bypass of INPUT, Secure via DOCKER-USER & Trace 127.0.0.11',
        objectives: [
          'Verify why `DOCKER-USER` intercepts published ports before `DOCKER` while `INPUT` misses them.',
          'Inspect `DOCKER_OUTPUT` NAT rules inside a container `netns` via `nsenter`.'
        ],
        steps: [
          'Create a user-defined Docker bridge `app-net` and run two lightweight containers (`web`, `client`) publishing `-p 8080:80`.',
          'Use `nsenter -t <PID> -n iptables-save -t nat` on `client` to observe `127.0.0.11:53` DNAT rules.',
          'Test a host `INPUT` block on `8080` (confirming traffic still leaks through `FORWARD`), then block unauthorized source IPs cleanly in `DOCKER-USER` and roll back with `iptables -F DOCKER-USER && iptables -A DOCKER-USER -j RETURN`.'
        ]
      },
      references: [
        { label: 'Docker Bridge Network Driver Documentation', url: 'https://docs.docker.com/engine/network/drivers/bridge/' },
        { label: 'Docker Packet Filtering and Firewalls (DOCKER-USER)', url: 'https://docs.docker.com/engine/network/packet-filtering-firewalls/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 10. cn-container-overlay-ns-ew-flows
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_CONTAINER_SERVICES,
    {
      id: 'cn-container-overlay-ns-ew-flows',
      title: 'Container Overlay VXLAN vs Routed macvlan/ipvlan & North-South vs East-West Flows',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Container Networking', 'VXLAN', 'macvlan', 'ipvlan', 'North-South', 'East-West', 'L2/L3'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare multi-host VXLAN overlay vs underlay-integrated macvlan and ipvlan (L2/L3/L3S) drivers, solve macvlan host-to-container isolation via macvlan shim, and trace North-South ingress vs East-West container paths.',
      overview: 'When containers outgrow a single host or must integrate directly with physical data center VLANs and NGFWs without NAT, architects choose between **VXLAN overlays** (decoupled virtual L2/L3 networks with 50-byte encapsulation overhead) and **underlay drivers (`macvlan` vs `ipvlan`)** that expose containers straight onto physical NIC subnets. Each choice radically alters ToR switch MAC table scaling, promiscuous-mode compatibility on hypervisors, and how North-South (external-to-container) vs East-West (container-to-container) packets traverse kernel hooks.',
      keyConcepts: [
        {
          term: 'VXLAN Overlay (Swarm / CNI) East-West Encapsulation',
          detail: 'Multi-host overlay drivers build an `overlay` bridge (`br0`) + VXLAN VTEP (`UDP/4789` or `UDP/8472`) inside a dedicated overlay namespace per host. East-West packets between Container A (Host 1) and Container B (Host 2) get wrapped in Outer MAC + Outer IP (`Host1 -> Host2`) + UDP/4789 + VXLAN VNI (`24-bit`), traversing any IP fabric while cutting effective inner MTU by `50 bytes` (`1450B` on `1500B` underlay).'
        },
        {
          term: '`macvlan` Driver & The Host-to-Container Isolation Rule',
          detail: '`macvlan` assigns every container a unique MAC address directly on the physical parent NIC (`eth0` or `eth0.120`), making containers appear as bare-metal hosts on the ToR switch without bridge/NAT latency. **Critical kernel restriction**: the Linux host CANNOT communicate directly with `macvlan` child containers sharing its `eth0` parent because the NIC bypasses the host stack! Fix by adding a host-side `macvlan` shim interface (`ip link add macvlan-host link eth0 type macvlan mode bridge`) and moving the subnet route there.'
        },
        {
          term: '`ipvlan` (L2 vs L3/L3S) for MAC-Constrained & Cloud Environments',
          detail: 'Unlike `macvlan`, **`ipvlan`** shares the **exact parent NIC MAC address** across ALL containers—eliminating ToR switch CAM table exhaustion and passing VMware/AWS/Azure anti-MAC-spoofing port security checks that drop `macvlan`! In **`ipvlan L2`**, containers switch inside the same subnet; in **`ipvlan L3`**, the host routes subnets without L2 ARP/broadcast propagation (note: `ipvlan L3` skips `netfilter` hooks, whereas **`ipvlan L3S`** preserves host `iptables`/`nftables` evaluation!).'
        },
        {
          term: 'North-South vs East-West Traffic Paths',
          detail: 'North-South flows enter/exit the host through external LoadBalancers, host `eth0` DNAT/SNAT (`docker_gwbridge` in Swarm overlay), or physical VLAN gateways. East-West flows stay inside the cluster overlay (`vxlan` VNI) or underlay L3 (`ipvlan L3` / CNI BGP), skipping perimeter SNAT so backend services preserve real container source IPs.'
        }
      ],
      architectureDetails: [
        'Hypervisor & Cloud Compatibility Trap (`macvlan` vs `ipvlan`): VMware vSwitch (without Promiscuous Mode / Forged Transmits), OpenStack port-security, and AWS/Azure vNICs drop frames sourced from unknown secondary MAC addresses—breaking `macvlan` completely! Use `ipvlan` (sharing the single permitted vNIC MAC with secondary assigned IPs) or VXLAN overlays in virtualized/cloud environments, reserving `macvlan` for bare-metal trunks.',
        'MTU & Fragmentation Check Across Overlay vs Underlay: Whenever mixing `overlay` VXLAN containers (`1450B`) with host `macvlan`/`ipvlan` containers (`1500B` or `9000B`), ensure `docker network create --opt com.docker.network.driver.mtu=1450` (or CNI MTU) matches the outer underlay minus 50B (or 70B on IPv6), and verify `ethtool -k` VXLAN TX/RX checksum offload stability.',
        'Preconditions & Operational Risk Warning: Attaching `macvlan` containers directly to a corporate VLAN with an active DHCP server or rogue container capabilities without static IPAM causes IP conflicts against bare-metal workstations/servers! Furthermore, adding a host `macvlan-host` shim on a remote SSH server must move ONLY the `/32` container route (or carefully preserve the primary `eth0` gateway route), or moving the subnet route off `eth0` immediately severs host management.',
        'Deterministic Rollback: Keep `macvlan`/`ipvlan` IP ranges strictly carved out inside NetBox/IPAM away from DHCP scopes. To revert a `macvlan-host` shim without dropping `eth0`, delete ONLY the host shim (`ip link del macvlan-host`) and verify `ip route show` returns the intact primary `eth0` subnet and default gateway.'
      ],
      cliConfigs: [
        {
          title: 'Create Underlay macvlan + Host-Shim Route Workaround & Compare ipvlan L3S',
          platform: 'Linux 6.x / Docker CLI & iproute2 (Lab / Bare-Metal Trunk)',
          code: `# 1. Create Docker macvlan network attached to VLAN 120 trunk subinterface (eth0.120)
# Reserve 10.120.0.192/26 strictly for containers outside corporate DHCP!
docker network create -d macvlan \\
  --subnet=10.120.0.0/24 --gateway=10.120.0.1 --ip-range=10.120.0.192/26 \\
  -o parent=eth0.120 corp-macvlan120

# 2. Fix Linux host-to-macvlan isolation cleanly via a host macvlan shim interface
ip link add macvlan-shim link eth0.120 type macvlan mode bridge
ip addr add 10.120.0.254/32 dev macvlan-shim
ip link set macvlan-shim up
ip route add 10.120.0.192/26 dev macvlan-shim

# 3. Alternative for MAC-restricted VMware/Cloud vNICs: ipvlan L3S (shares parent MAC + keeps netfilter)
docker network create -d ipvlan \\
  --subnet=10.121.0.0/24 -o parent=eth0 -o ipvlan_mode=l3s corp-ipvlan-l3s

# Rollback: ip route del 10.120.0.192/26 dev macvlan-shim; ip link del macvlan-shim; docker network rm corp-macvlan120 corp-ipvlan-l3s`
        },
        {
          title: 'Trace East-West VXLAN Encapsulation vs North-South Ingress on Overlay Hosts',
          platform: 'Linux Diagnostic CLI (ip / bridge / tcpdump)',
          code: `# 1. Inspect container VXLAN overlay veth & FDB bindings inside host overlay namespace
ip -d link show type vxlan
bridge fdb show | grep -E "vxlan|dst " | head -n 20

# 2. Verify macvlan/ipvlan parent-child link modes in kernel
ip -d link show dev macvlan-shim

# 3. Capture East-West encapsulated VXLAN frames on physical underlay eth0 (UDP/4789)
tcpdump -ni eth0 -c 15 "udp port 4789" -vv

# 4. Verify host-to-macvlan container reachability through shim
ping -c 3 10.120.0.193`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before adding `macvlan-shim`, pinging `10.120.0.193` from the Docker host times out while external hosts on VLAN `120` reach `.193` directly with its unique container MAC in switch CAM tables. After adding `macvlan-shim` + `/26` host route, host-to-container pings succeed cleanly; on `corp-ipvlan-l3s`, all containers share `eth0`’s single MAC while retaining independent L3 routes.',
      comparisonTable: {
        title: 'Container Multi-Host / Underlay Drivers Compared',
        headers: ['Driver', 'Unique MAC per Container?', 'Works on Cloud / vSwitch?', 'Underlay MTU Overhead', 'Netfilter Support'],
        rows: [
          ['VXLAN `overlay`', 'Virtual L2 inside VXLAN', 'Yes (UDP/4789 IP only)', '50 bytes (`1450B` on `1500B`)', 'Full (`docker_gwbridge` N-S NAT)'],
          ['`macvlan` (`bridge`)', 'Yes (1 MAC per container)', 'No (needs promiscuous/forged TX)', '0 bytes (`1500B` native)', 'Bypassed (`macvlan` skips host stack)'],
          ['`ipvlan` (`l2` / `l3`)', 'No (shares parent NIC MAC)', 'Yes (passes port-security)', '0 bytes (`1500B` native)', '`l3` bypasses; `l3s` preserves `netfilter`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Containers on a `macvlan` network talk cleanly to external routers and physical servers on the LAN, yet fail 100% of health checks or API calls initiated from their own Linux host',
          causes: [
            'The Linux kernel intentionally blocks direct host-to-macvlan communication on the same parent interface (`eth0`) to preserve L2 hairpin isolation.'
          ],
          resolution: [
            'Create a `macvlan` bridge-mode shim interface (`macvlan-shim`) on the host linked to the same parent interface (`eth0.120`), assign a `/32` IP, and route the container `--ip-range` prefix (`/26`) via `macvlan-shim`.'
          ]
        },
        {
          symptom: 'Deploying `macvlan` containers inside a VMware ESXi VM works locally on the host, yet zero packets ever reach the physical ToR gateway',
          causes: [
            'The ESXi virtual port group blocks `Promiscuous Mode` and `Forged Transmits` by default, dropping frames sourced from the containers’ virtual MAC addresses.'
          ],
          resolution: [
            'Switch from `macvlan` to `ipvlan` (`l2` or `l3s`, which transmits all container packets using the VM’s authorized primary MAC address) or use VXLAN overlay / routed CNI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can external hosts reach a `macvlan` container immediately while the Docker host running that container cannot ping it, and how do you fix it cleanly?',
          a: 'By kernel design, `macvlan` hooks directly onto the physical NIC RX/TX path beneath the host IP stack, forbidding direct loopback between the parent NIC and `macvlan` subinterfaces. Creating a secondary host-owned `macvlan` interface in `mode bridge` (`macvlan-shim`) and routing the container `--ip-range` subnet onto that shim lets the host bridge internally to every container on the same parent NIC.',
          difficulty: 'Principal'
        },
        {
          q: 'When integrating containers directly onto an enterprise network, why does `ipvlan` (`l3s`) succeed in VMware vSphere and cloud VPCs where `macvlan` fails?',
          a: '`macvlan` generates a brand-new MAC address per container, triggering `Forged Transmits` / port-security drops on hypervisor vSwitches and saturating physical ToR MAC CAM tables at scale. `ipvlan` reuses the host parent NIC’s single MAC address across every container, while `l3s` mode routes at L3 without broadcast storms and preserves Linux `netfilter` (`iptables`/`nftables`) policy inspection.',
          difficulty: 'Principal'
        },
        {
          q: 'Contrast the North-South path of a Docker Swarm VXLAN overlay service versus its East-West path.',
          a: 'East-West container-to-container traffic crosses the dedicated overlay namespace and encapsulates directly between hosts over `UDP/4789` (`VXLAN`) using private `10.0.x.x` overlay IPs without NAT. North-South external traffic arrives on the host’s physical NIC, traverses `ingress` Swarm IPVS mesh or `docker_gwbridge` NAT/MASQUERADE on the host root namespace, and exits/enters the container on a second `eth1` bridge interface.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Demonstrate macvlan Host Isolation & Solve with a Host Bridge Shim',
        objectives: [
          'Observe `macvlan` container-to-LAN success vs host-to-container failure.',
          'Validate `macvlan-shim` routing recovery and compare with `ipvlan` shared MAC behavior.'
        ],
        steps: [
          'On a disposable Linux VM with a secondary test interface `eth1`, create a `macvlan` network and launch a container `mv-test`.',
          'Confirm `ping` from the host to `mv-test` fails with Destination Host Unreachable while an adjacent peer on the same L2 segment reaches `mv-test`.',
          'Add `macvlan-shim` (`mode bridge`) + `/26` host route, verify host-to-container `ping` succeeds immediately, and tear down the test shim and network.'
        ]
      },
      references: [
        { label: 'Docker Overlay Network Driver Docs', url: 'https://docs.docker.com/engine/network/drivers/overlay/' },
        { label: 'Docker Macvlan Network Driver Docs', url: 'https://docs.docker.com/engine/network/drivers/macvlan/' },
        { label: 'Docker IPvlan Network Driver Docs', url: 'https://docs.docker.com/engine/network/drivers/ipvlan/' },
        { label: 'Linux Kernel IPvlan Driver Docs', url: 'https://docs.kernel.org/networking/ipvlan.html' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 11. cn-k8s-pod-node-ipam-routing
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_CONTAINER_SERVICES,
    {
      id: 'cn-k8s-pod-node-ipam-routing',
      title: 'Kubernetes Pod/Node IPAM, host-local/cluster-cidr Allocation, /24 Exhaustion & Node Routing',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Kubernetes', 'IPAM', 'PodCIDR', 'node-cidr-mask-size', 'host-local', 'Route Plumbing', 'CIDR Math'],
      reviewDate: '2026-12-17',
      designBrief: 'Calculate cluster-cidr vs node-cidr-mask-size capacity math, diagnose silent Pod CreateContainerError caused by /24 PodCIDR exhaustion or leaked host-local state files, and inspect kube-controller-manager node.spec.podCIDR routing.',
      overview: 'Before a single packet crosses a Kubernetes CNI, **IPAM (IP Address Management)** must allocate disjoint Pod subnets per node (`Node.spec.podCIDR`) from the cluster supernet (`--cluster-cidr`), assign per-Pod IPs via `host-local` or CNI-managed IPAM (`cluster-pool`, `Calico IPBlock`, `AWS VPC CNI`), and install inter-node routes or tunnel FDB entries. Miscalculating `--node-cidr-mask-size` on day 1 traps production clusters at 64 or 256 nodes—or leaves Pods stuck in `ContainerCreating` with `failed to allocate for range 0: no IP addresses available` even when cluster nodes show 70% free IP capacity!',
      keyConcepts: [
        {
          term: '`cluster-cidr` vs `node-cidr-mask-size` Capacity Math',
          detail: '`kube-controller-manager`’s Node IPAM controller carves `--cluster-cidr` (e.g., `10.244.0.0/16` = 65,536 IPs) into per-node blocks sized by `--node-cidr-mask-size` (default `/24` = 254 usable Pod IPs per node). At `/24`, a `/16` supports **at most 256 nodes**—even if each node only runs 30 Pods! Shrinking `--node-cidr-mask-size` to `/25` doubles node capacity to `512` (126 IPs/node), matching kubelet’s default `maxPods: 110` cleanly.'
        },
        {
          term: 'Immutable `Node.spec.podCIDR` & `service-cluster-ip-range` Separation',
          detail: 'Once `kube-controller-manager` writes `spec.podCIDR` onto a `Node` object, it is **immutable** for that Node’s lifecycle! Changing `--cluster-cidr` on a running cluster does NOT renumber existing nodes; nodes must be drained, deleted from the API, and rejoined. Also ensure `PodCIDR`, `ServiceCIDR` (`10.96.0.0/12`), `Node/VPC CIDR`, and corporate VPNs NEVER overlap.'
        },
        {
          term: 'CNI `host-local` IPAM Leaks vs Dynamic Block Borrowing (`Calico` / `Cilium`)',
          detail: 'Simple `host-local` IPAM tracks leases as empty files under `/var/lib/cni/networks/<cni-name>/<ip>` on each node’s local disk. Hard node power-offs or stale `kubelet` crash loops can orphan IP lease files until `/24` or `/26` runs out (`ContainerCreating`). Enterprise CNIs like Cilium (`cluster-pool`) and Calico (`IPPool` `/26` dynamic blocks) allocate multi-block leases and allow nodes to **borrow** IPs from another block—or scale `maxPods` cleanly without wasting `/24` subnets.'
        },
        {
          term: 'Cloud VPC CNI (`AWS EKS` ENI Prefix Delegation) vs Overlay IPAM',
          detail: 'Unlike overlay CNIs using private `10.244.0.0/16` virtual CIDRs, cloud-native VPC CNIs (`aws-node`, `Azure CNI`) allocate **real routable VPC IPs** directly to Pods! Exhausting a `/24` VPC subnet stalls Autoscaler/Pods instantly—mitigated via secondary non-RFC1918 CGNAT `100.64.0.0/10` VPC CIDRs and **ENI `/28` Prefix Delegation** (16 Pod IPs per ENI slot instead of 1).'
        }
      ],
      architectureDetails: [
        'How Node Routing Plumbs `Node.spec.podCIDR` Across Nodes: In kubenet / host-gw / native Cilium (`auto-direct-node-routes`), each node watches `Node` objects (or `CiliumNode` CRDs) and installs a kernel route `<remote_podCIDR> via <remote_node_internalIP> dev eth0`. In L3 routed racks where nodes sit across separate leaf VLANs, `kubenet` fails because `via <remote_node_IP>` isn’t L2-adjacent—requiring ToR BGP peering (`Cilium BGP` / `Calico BIRD`) or VXLAN/Geneve encapsulation.',
        'Dual-Stack IPv4 + IPv6 IPAM (`podCIDRs` Array): Dual-stack Kubernetes allocates an array (`node.spec.podCIDRs: ["10.244.1.0/24", "2001:db8:42:1::/64"]`) with `--node-cidr-mask-size-ipv4=24` and `--node-cidr-mask-size-ipv6=64`. Note that IPv6 Pod CIDRs must keep mask size within `<= 16` bits larger than the cluster IPv6 CIDR (e.g., `/48` cluster -> `/64` per node = `65,536` nodes!).',
        'Preconditions & Operational Risk Warning: Never edit `kube-controller-manager` `--cluster-cidr` or `--node-cidr-mask-size` in-place on an active cluster expecting zero disruption: existing Nodes keep old `podCIDR`s while newly joined Nodes get new CIDRs, breaking CNI tunnel/BGP route masks if Cilium/Calico IPAM modes conflict (`kubernetes` vs `cluster-pool`). Always verify `PodCIDR`, `ServiceCIDR`, and corporate underlay routes in IPAM/NetBox before cluster bootstrap.',
        'Deterministic Rollback: When migrating node CIDR allocations or recovering a node whose `host-local` `/var/lib/cni/networks/` leaked IPs: cordon and drain the affected node (`kubectl drain <node> --ignore-daemonsets --delete-emptydir-data`), verify all Pods moved off cleanly, remove orphaned lease files matching zero active `crictl pods` IPs (or delete & recreate the `Node` object cleanly if re-CIDRing), and uncordon only after validating `Pod` IP allocation.'
      ],
      cliConfigs: [
        {
          title: 'Audit Cluster Node PodCIDR Allocations, Utilization & Host-Local IPAM Leases',
          platform: 'Kubernetes & Linux Worker Node CLI (Diagnostic Only)',
          code: `# 1. Inspect every Node's allocated PodCIDR & CiliumNode/Calico IPAM bindings
kubectl get nodes -o custom-columns=NAME:.metadata.name,INTERNAL_IP:.status.addresses[0].address,POD_CIDR:.spec.podCIDR,POD_CIDRS:.spec.podCIDRs
kubectl get pods -A -o wide --field-selector spec.nodeName=<NODE_NAME> | wc -l

# 2. Check node routing table for remote PodCIDR next-hops (native L3 / encap)
ip route show | grep -E "10\.244\.|cilium_host|tunl0|vxlan"

# 3. Inspect host-local CNI IPAM lease directory for leaked IPs vs active crictl sandboxes
ls -la /var/lib/cni/networks/*/ 2>/dev/null | head -n 30
crictl pods -o json | jq -r '.items[].id' | head -n 10`
        },
        {
          title: 'Offline Python Pod/Node IPAM Capacity & Exhaustion Calculator (Stdlib Only)',
          platform: 'Python 3.10+ Stdlib (Pre-Build CIDR Planning Gate)',
          code: `import ipaddress

def audit_k8s_ipam(cluster_cidr: str, node_mask: int, max_pods_per_node: int, planned_nodes: int):
    net = ipaddress.ip_network(cluster_cidr)
    per_node_subnets = list(net.subnets(new_prefix=node_mask))
    usable_ips_per_node = max(0, per_node_subnets[0].num_addresses - 2)
    max_supported_nodes = len(per_node_subnets)
    status = "OK"
    if planned_nodes > max_supported_nodes:
        status = f"FAIL_NODE_EXHAUSTION (need {planned_nodes}, max {max_supported_nodes})"
    elif max_pods_per_node > usable_ips_per_node:
        status = f"FAIL_POD_DENSITY (maxPods {max_pods_per_node} > usable {usable_ips_per_node})"
    return {
        "cluster_cidr": cluster_cidr,
        "node_mask": f"/{node_mask}",
        "max_nodes": max_supported_nodes,
        "usable_ips_per_node": usable_ips_per_node,
        "status": status,
    }

print(audit_k8s_ipam("10.244.0.0/16", 24, 110, 300))  # Node exhaustion at 256!
print(audit_k8s_ipam("10.244.0.0/16", 25, 110, 300))  # Fits 512 nodes @ 126 IPs/node!`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `audit_k8s_ipam("10.244.0.0/16", 24, 110, 300)` returns `FAIL_NODE_EXHAUSTION (need 300, max 256)`, whereas `/25` supports `512` nodes at `126` usable Pod IPs per node (`>110 maxPods`). On a live node, `kubectl get nodes` maps each node’s immutable `POD_CIDR` cleanly to `ip route show` entries.',
      comparisonTable: {
        title: 'Kubernetes IPAM Modes & Exhaustion Trade-Offs',
        headers: ['IPAM Strategy', 'Allocation Unit', 'Handles High Node Density?', 'Classic Failure Mode'],
        rows: [
          ['K8s `host-local` (`/24` per node)', 'Static `/24` per Node', 'Poor (caps `/16` at 256 nodes)', 'Orphaned lease files or node count exhaustion'],
          ['Cilium `cluster-pool`', 'Configurable `clusterPoolIPv4MaskSize`', 'Good (`/25` or `/26` per node)', 'Switching from `kubernetes` IPAM mode breaks live Pod IPs'],
          ['Calico IPAM (`blockSize: 26`)', 'Dynamic `/26` (64 IPs) blocks + borrow', 'Excellent (borrows across nodes)', 'Block borrowing creates `/32` host routes (BGP table growth!)'],
          ['AWS VPC CNI (`Prefix Delegation`)', 'Real VPC `/28` ENI prefixes', 'High (if VPC CNI subnet large)', 'Exhausts tight VPC `/24` subnet IPs rapidly during scaling']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cluster Autoscaler successfully adds worker node #257 to a `10.244.0.0/16` cluster, yet the new node stays `NotReady` (`NetworkPluginNotReady`) and `kube-controller-manager` logs `CIDRAllocator: failed to allocate cidr`',
          causes: [
            '`--node-cidr-mask-size=24` carved `10.244.0.0/16` into exactly `256` `/24` blocks—every single node slot is exhausted even though each node only hosts ~25 Pods.'
          ],
          resolution: [
            'Short-term (if using CNI-managed IPAM like Cilium/Calico): add a secondary Pod IPPool (`10.245.0.0/16`) or dynamic `/26` block allocation.',
            'For `kube-controller-manager` `kubernetes` IPAM: build a fresh cluster/node-pool with `/14`–`/15` Pod supernet or smaller `--node-cidr-mask-size=25` and migrate workloads cleanly.'
          ]
        },
        {
          symptom: 'A single worker node shows only `18` running Pods out of `110 maxPods`, yet new Pods scheduled onto it stick in `ContainerCreating` with `failed to allocate for range 0: no IP addresses available in range set`',
          causes: [
            'Leaked `host-local` CNI lease files remain in `/var/lib/cni/networks/` from previous crashed Pod sandboxes, OR the node was assigned a tight `/27` (`30` usable IPs) where `Completed`/`Terminating` Pods still hold IPs.'
          ],
          resolution: [
            'Check `kubectl get pods -A --field-selector spec.nodeName=<node>` (including `Succeeded`/`Terminating` Pods) and compare against `/var/lib/cni/networks/<cni>/`.',
            'Drain the node (`kubectl drain`), clean stale unreferenced CNI lease files or reboot/reprovision the node cleanly, and uncordon.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a Kubernetes cluster configured with `--cluster-cidr=10.244.0.0/16` and default `--node-cidr-mask-size=24` fail to add node #257 even when total Pod count across the entire cluster is under 5,000?',
          a: 'Kubernetes Node IPAM allocates an entire contiguous `--node-cidr-mask-size` block exclusively to each `Node` regardless of how few Pods run on it. Dividing a `/16` into `/24` slices yields strictly `2^(24-16) = 256` node blocks—so node #257 cannot receive a `PodCIDR` even though 90% of IPs inside those `/24`s sit unused.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens to BGP routing tables on ToR leaf switches if Calico IPAM allows cross-node IP block borrowing under `strictAffinity: false`?',
          a: 'Normally Calico allocates `/26` blocks per node so ToR switches receive one clean `/26` summary route per node. When a dense node exhausts its `/26` and borrows individual IPs from another node’s `/26` (`strictAffinity: false`), Calico advertises `/32` host-specific BGP routes for the borrowed Pods—multiplying ToR FIB entries and causing potential hardware prefix-limit alerts unless `strictAffinity: true` or larger blocks are used.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can you NOT simply update `--cluster-cidr` on `kube-controller-manager` in-place to renumber existing Nodes in a live cluster?',
          a: '`Node.spec.podCIDR` is immutable once assigned by the IPAM controller, and running CNI daemons + container sandboxes already hold `veth` IPs and kernel/overlay routes bound to the old CIDR. Changing `--cluster-cidr` creates a split-brain where existing nodes keep old CIDRs and new nodes get new ones; clean renumbering requires draining and replacing nodes or migrating via CNI multi-pool IPAM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Model PodCIDR Exhaustion with Python & Trace Node PodCIDR Routes',
        objectives: [
          'Run `audit_k8s_ipam` across `/16` supernets with `/24`, `/25`, and `/26` node masks to prove node vs density breakpoints.',
          'Correlate `kubectl get nodes -o wide` `podCIDR` against Linux node `ip route show` entries.'
        ],
        steps: [
          'Execute the Python stdlib `audit_k8s_ipam()` script comparing `10.244.0.0/16` with `node_mask` `24`, `25`, and `26` for `300` nodes and `110` maxPods.',
          'In a multi-node kind/k3d lab, inspect `kubectl get nodes -o jsonpath` for `podCIDR` and match each CIDR inside a worker node shell with `ip route show`.',
          'Document an IPAM governance rule forbidding overlap among `PodCIDR`, `ServiceCIDR`, and corporate RFC 1918 WAN blocks.'
        ]
      },
      references: [
        { label: 'Kubernetes Cluster Networking & IPAM Concepts', url: 'https://kubernetes.io/docs/concepts/cluster-administration/networking/' },
        { label: 'Cilium IPAM Architecture & Cluster Pool Docs', url: 'https://docs.cilium.io/en/stable/network/concepts/ipam/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 12. cn-k8s-services-clusterip-lb-headless
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_CONTAINER_SERVICES,
    {
      id: 'cn-k8s-services-clusterip-lb-headless',
      title: 'Kubernetes Service VIPs: ClusterIP, NodePort, LoadBalancer (MetalLB/Cloud) & Headless DNS',
      level: 'Senior',
      studyTime: '3h',
      tags: ['Kubernetes', 'Service', 'ClusterIP', 'NodePort', 'LoadBalancer', 'Headless', 'sessionAffinity', 'MetalLB'],
      reviewDate: '2026-12-17',
      designBrief: 'Distinguish virtual non-routed ClusterIP VIPs from NodePort/LoadBalancer datapaths and Headless DNS A/SRV records, prevent ClientIP sessionAffinity imbalance behind NAT proxies, and verify MetalLB/Cloud VIP plumbing.',
      overview: 'A Kubernetes `Service` `ClusterIP` (`10.96.x.x`) is NOT assigned to any router interface or Pod NIC—it is a pure **virtual IP programmed into every node’s dataplane (`iptables`/`IPVS`/`nftables`/eBPF)** that translates packets directly to live backend Pod IPs! Choosing cleanly among `ClusterIP`, `NodePort`, `LoadBalancer` (Cloud NLB/ALB or on-prem MetalLB/Cilium BGP), and `Headless` (`clusterIP: None`)—and understanding why `sessionAffinity: ClientIP` skews load behind enterprise proxies—prevents hidden performance skew and ingress blackholes.',
      keyConcepts: [
        {
          term: '`ClusterIP` Virtual IP & Why `ping` Fails Against It',
          detail: 'In default `iptables` or eBPF mode, `ClusterIP` (`10.96.40.10`) has NO listening socket and NO ICMP echo responder—packets matching `(10.96.40.10, TCP/443)` get DNATed at `OUTPUT`/`PREROUTING` directly to a healthy backend Pod (`10.244.2.15:8443`). That is why `ping 10.96.40.10` times out even while `curl https://10.96.40.10` succeeds! (In `IPVS` mode, VIPs bind onto dummy `kube-ipvs0` so ICMP may reply to the node, yet never reaches backend Pods.)'
        },
        {
          term: '`NodePort` (`30000–32767`) & `LoadBalancer` Layered Inheritance',
          detail: 'Every `LoadBalancer` Service automatically creates an underlying `NodePort` (unless `allocateLoadBalancerNodePorts: false` with direct Pod-IP CNI/ALB routing like AWS Load Balancer Controller IP mode or Cilium BGP VIPs!) AND a `ClusterIP`. In standard mode, Cloud LB / MetalLB forwards external traffic to `<NodeIP>:<NodePort>`, where `kube-proxy` DNATs to a backend Pod—applying SNAT (`MASQUERADE`) if `externalTrafficPolicy: Cluster` sends traffic cross-node!'
        },
        {
          term: '`Headless` Services (`clusterIP: None`) & StatefulSet DNS A/SRV Records',
          detail: 'Setting `spec.clusterIP: None` disables VIP allocation and `kube-proxy` NAT completely. CoreDNS instead returns **multiple `A`/`AAAA` records** (one per ready Pod IP, or per-Pod `pod-0.svc.ns.svc.cluster.local` + `SRV` records when `StatefulSet` `serviceName` is linked!). Crucial for Cassandra, Kafka, etcd, and gRPC client-side load balancing (where HTTP/2 long-lived connections would otherwise pin onto 1 Pod behind a single `ClusterIP`!).'
        },
        {
          term: '`sessionAffinity: ClientIP` & NAT-Proxy Skew Trap',
          detail: 'Setting `sessionAffinity: ClientIP` (`timeoutSeconds: 10800` default) pins all connections from a given source IP onto one backend Pod (`--recent` in iptables or consistent source-hash in IPVS/eBPF). When external traffic enters via an `externalTrafficPolicy: Cluster` NodePort or an enterprise outbound proxy/CGNAT, thousands of distinct users share ONE source IP—skewing 100% of load onto a single Pod until it OOMs!'
        }
      ],
      architectureDetails: [
        'MetalLB (L2 ARP/NDP vs BGP) & Cloud LB Integration: On bare-metal clusters, **MetalLB L2 mode** elects ONE speaker node per VIP to answer ARP/NDP for the LoadBalancer IP (`198.51.100.80`), bottlenecking 100% of ingress bandwidth through that single node’s NIC before `kube-proxy` sprays across cluster nodes! For production bare-metal clusters, deploy **MetalLB BGP** or **Cilium BGP** peering with ToR switches so `/32` VIPs advertise across ALL nodes holding local Pods with L3 ECMP.',
        'Long-Lived gRPC / HTTP/2 Connection Pinning Behind `ClusterIP`: Because `ClusterIP` DNAT runs at Layer 4 per TCP connection (`SYN`), an HTTP/2 or gRPC client opening ONE persistent TCP channel to a `ClusterIP` sends 100% of multiplexed RPC streams to the same single backend Pod—even as Horizontal Pod Autoscaler adds 20 new replicas! Solve via `Headless` service + client-side gRPC round-robin (`dns:///my-svc:9090`) or an L7 Envoy/Gateway API proxy.',
        'Preconditions & Operational Risk Warning: Changing `spec.clusterIP` or toggling `clusterIP: None` on an existing `Service` is **immutable** in Kubernetes—you must delete and recreate the `Service` (causing momentary DNS/VIP disruption). Disabling `allocateLoadBalancerNodePorts: false` without an IP-targeting LB controller (like AWS ALB/NLB IP-target mode or Cilium/MetalLB direct BGP) immediately drops external VIP traffic because NodePorts no longer open.',
        'Deterministic Rollback: Store `Service` manifests in Git (`kubectl get svc <name> -o yaml > svc-backup.yaml`). If `externalTrafficPolicy: Local` or `allocateLoadBalancerNodePorts: false` drops ingress, immediately revert `externalTrafficPolicy: Cluster` (`kubectl apply -f svc-backup.yaml`) and verify `EndpointSlice` ready addresses match `kube-proxy` / eBPF service maps.'
      ],
      cliConfigs: [
        {
          title: 'Production LoadBalancer (MetalLB/Direct VIP) + Headless gRPC Stateful Service YAML',
          platform: 'Kubernetes Core v1 API (YAML)',
          code: `apiVersion: v1
kind: Service
metadata:
  name: payments-external-lb
  namespace: app-payments
  annotations:
    metallb.universe.tf/address-pool: corp-dmz-vip-pool
spec:
  type: LoadBalancer
  externalTrafficPolicy: Local   # Preserves client IP & eliminates cross-node SNAT hop
  allocateLoadBalancerNodePorts: true
  ports:
    - name: https
      port: 443
      targetPort: 8443
      protocol: TCP
  selector:
    app: payment-gateway
---
apiVersion: v1
kind: Service
metadata:
  name: kafka-headless
  namespace: data-streaming
spec:
  clusterIP: None                # Bypasses kube-proxy VIP; CoreDNS returns per-Pod A + SRV records
  publishNotReadyAddresses: true # Allows peer discovery during StatefulSet bootstrap
  ports:
    - name: broker
      port: 9092
  selector:
    app: kafka-broker
# Rollback: kubectl apply -f svc-backup.yaml`
        },
        {
          title: 'Verify Service VIP Allocation, Headless DNS Records & Client IP Preservation',
          platform: 'kubectl & In-Cluster DNS Diagnostic CLI',
          code: `# 1. Verify ClusterIP, External-IP, NodePort & healthCheckNodePort (for Local traffic policy)
kubectl get svc -n app-payments -o wide
kubectl describe svc payments-external-lb -n app-payments

# 2. Verify Headless service returns multiple individual Pod A records + SRV records (no single VIP!)
kubectl -n data-streaming run dns-check --rm -i --restart=Never --image=busybox:1.36 -- \\
  nslookup -type=SRV _broker._tcp.kafka-headless.data-streaming.svc.cluster.local

# 3. Never trust 'ping <ClusterIP>'; always verify L4 TCP/HTTP connect & backend Pod endpoint IP!
kubectl -n kube-system exec ds/kube-proxy -- sh -c 'iptables-save -t nat | grep -A3 "payments-external-lb"' 2>/dev/null || true`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl describe svc payments-external-lb` displays an assigned `LoadBalancer Ingress` VIP (`198.51.100.80`), `External Traffic Policy: Local`, and auto-assigned `HealthCheck NodePort` (e.g., `31420`); `nslookup -type=SRV` against `kafka-headless` returns direct per-Pod `kafka-broker-0/1/2` A-records instead of a virtual `10.96.x.x` VIP.',
      comparisonTable: {
        title: 'Kubernetes Service Types & Datapath Mechanics',
        headers: ['Service Type', 'Virtual IP (`10.96/12`)?', 'L4 Proxy Load-Balanced?', 'Primary Use Case & Scaling Trap'],
        rows: [
          ['`ClusterIP`', 'Yes (cluster-internal)', 'Yes (`iptables`/`IPVS`/eBPF)', 'L4 internal services; HTTP/2/gRPC pins to 1 Pod!'],
          ['`NodePort`', 'Yes + `30000-32767` on all nodes', 'Yes (+ SNAT under `Cluster`)', 'External LB backends; exposes ports on all nodes'],
          ['`LoadBalancer`', 'Yes + External VIP', 'Yes (Cloud LB / MetalLB / Cilium)', 'Direct external TCP/UDP VIPs; MetalLB L2 bottlenecks on 1 node'],
          ['`Headless` (`None`)', 'No (`clusterIP: None`)', 'No (direct Pod IPs via DNS)', 'StatefulSets, Kafka, etcd, client-side gRPC LB; subject to DNS caching']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Engineers test a brand-new `ClusterIP` Service via `ping 10.96.88.14` from a debug Pod, get 100% packet loss, and declare the CNI broken—even though `curl` works',
          causes: [
            '`kube-proxy` `iptables` and Cilium eBPF match `(ClusterIP, Protocol, Port)` tuples strictly for TCP/UDP/SCTP defined in `spec.ports`; ICMP Echo Request packets have no port match and do not exist as a virtual IP host interface.'
          ],
          resolution: [
            'Validate `ClusterIP` Services exclusively with TCP/UDP application probes (`nc -zv`, `curl`, `ss`) against the exact declared Service port rather than ICMP `ping`.'
          ]
        },
        {
          symptom: 'One replica out of 12 `payment-gateway` Pods runs at 95% CPU while the other 11 sit idle after enabling `sessionAffinity: ClientIP`',
          causes: [
            'Traffic arrives through a corporate NAT proxy or `externalTrafficPolicy: Cluster` MASQUERADE hop, collapsing thousands of users onto one source IP—causing `ClientIP` affinity to pin every request to a single backend Pod.'
          ],
          resolution: [
            'Remove `sessionAffinity: ClientIP` (use stateless JWT/Redis sessions or L7 cookie affinity at Gateway API/Ingress), or switch to `externalTrafficPolicy: Local` if source IPs are genuinely distinct client endpoints.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does scaling a gRPC backend Deployment from 2 to 20 Pods fail to balance CPU load when clients connect via a standard Kubernetes `ClusterIP` Service?',
          a: '`ClusterIP` load balancing operates at Layer 4 (`iptables`/IPVS/eBPF) on TCP `SYN` establishment only. Because HTTP/2 and gRPC multiplex thousands of RPC requests inside ONE persistent long-lived TCP connection, `ClusterIP` selects a single backend Pod at handshake time and pins 100% of subsequent RPCs onto that Pod. Fixing it requires either a `Headless` service (`clusterIP: None`) with client-side gRPC DNS load balancing or an L7 proxy (Gateway API / Envoy / service mesh) balancing per-request.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does MetalLB Layer 2 (`ARP`/`NDP`) mode become a single-node bandwidth bottleneck in production compared to MetalLB BGP or Cilium BGP?',
          a: 'In MetalLB L2 mode, one elected Speaker node answers ARP/NDP for the entire `LoadBalancer` VIP, attracting 100% of inbound ingress frames onto a single worker node’s physical NIC before `kube-proxy` bounces packets across nodes—and failover stalls on gratuitous ARP cache updates. BGP mode announces the `/32` VIP from every node holding healthy Pods simultaneously, achieving true multi-node ECMP at ToR line rate.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `ping <ClusterIP>` fail inside a Kubernetes cluster running `kube-proxy` in `iptables` mode even when the Service and backend Pods are completely healthy?',
          a: '`ClusterIP` is a purely virtual NAT address, not a real IP bound to any kernel interface, and `iptables` `KUBE-SERVICES` rules match strictly on `(destination IP, TCP/UDP/SCTP protocol, destination port)`. ICMP packets carry no L4 port, fall past `KUBE-SERVICES`, and drop—whereas `nc -zv <ClusterIP> <port>` hits the DNAT chain cleanly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare ClusterIP Virtual DNAT vs Headless DNS A/SRV Resolution',
        objectives: [
          'Prove `ClusterIP` returns a single virtual IP while `Headless` (`clusterIP: None`) returns live Pod IPs.',
          'Observe `iptables` / eBPF service map differences and `ClientIP` session pinning.'
        ],
        steps: [
          'Deploy a 3-replica `nginx` StatefulSet paired with both a standard `ClusterIP` Service and a `Headless` (`clusterIP: None`) Service.',
          'From a `busybox` test Pod, run `nslookup` against both Services—confirming 1 VIP for `ClusterIP` vs 3 Pod IPs for `Headless`, and test `nc -zv` vs `ping` on the `ClusterIP`.',
          'Clean up both Services and StatefulSet after recording outputs.'
        ]
      },
      references: [
        { label: 'Kubernetes Service Concepts Documentation', url: 'https://kubernetes.io/docs/concepts/services-networking/service/' },
        { label: 'Kubernetes Virtual IPs & Service Proxies Reference', url: 'https://kubernetes.io/docs/reference/networking/virtual-ips/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 13. cn-k8s-endpointslices-topology-routing
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_CONTAINER_SERVICES,
    {
      id: 'cn-k8s-endpointslices-topology-routing',
      title: 'EndpointSlices Scale, Topology Aware Routing & Readiness Probe vs Conntrack Races',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Kubernetes', 'EndpointSlices', 'Topology Aware Routing', 'trafficDistribution', 'Readiness', 'Conntrack Race'],
      reviewDate: '2026-12-17',
      designBrief: 'Replace legacy monolithic Endpoints O(N^2) API fan-out with 100-endpoint EndpointSlices, deploy Topology Aware Routing (PreferClose) safely without zonal overload, and eliminate readiness-vs-conntrack 502 races during Pod churn.',
      overview: 'At 5,000+ backend Pods, legacy Kubernetes `Endpoints` objects collapsed clusters: adding one Pod rewrote a multi-megabyte JSON object and blasted it simultaneously to every `kube-proxy` and CoreDNS watch client across 1,000 nodes! **`EndpointSlices`** shard endpoints into compact 100-endpoint slices, carry `topology.kubernetes.io/zone` metadata for **`Topology Aware Routing` (`PreferClose`)** saving cross-AZ cloud egress fees, and expose distinct `ready`, `serving`, and `terminating` condition flags—essential to avoiding fatal `kube-proxy` synchronization races during rolling updates.',
      keyConcepts: [
        {
          term: '`EndpointSlices` Sharding (`100` Default) vs Legacy `Endpoints` O(N^2) Fan-Out',
          detail: 'Legacy `Endpoints` stored ALL Pod IPs of a Service in ONE etcd object—every single Pod roll forced `kube-apiserver` to serialize and push the entire list to every node (`O(Nodes * Pods)` bandwidth explosion). `EndpointSlices` partition backends into slices of `100` (`--max-endpoints-per-slice`), so rolling one Pod updates ONLY one small slice.'
        },
        {
          term: 'Topology Aware Routing (`service.kubernetes.io/topology-mode: Auto` / `trafficDistribution: PreferClose`)',
          detail: 'When enabled, the EndpointSlice controller computes zonal CPU/node proportions and stamps `hints.forZones` onto each slice—instructing `kube-proxy` or Cilium on Zone-A nodes to route strictly to Zone-A Pods (eliminating AWS/GCP/Azure cross-AZ data transfer charges of ~$0.01–$0.02/GB!). Crucial safeguard: Kubernetes automatically **disables hints** if a zone’s Pod count vs node CPU ratio diverges past overload thresholds (or < 3 endpoints exist) so one under-provisioned zone doesn’t melt!'
        },
        {
          term: 'Endpoint Conditions (`ready`, `serving`, `terminating`) & Graceful Draining',
          detail: 'Legacy `Endpoints` only separated `addresses` (ready) from `notReadyAddresses`. `EndpointSlices` track three booleans: `ready` (passes readiness probe AND not terminating), `serving` (passes readiness probe EVEN while terminating!), and `terminating` (Pod deletion started). `kube-proxy` and Ingress controllers use `terminating`+`serving` fallback ONLY when zero `ready` endpoints exist in a zone (`trafficDistribution`).'
        },
        {
          term: 'The Readiness / Pod Termination vs `kube-proxy` / Conntrack Race',
          detail: 'When a Pod receives `SIGTERM`, two independent asynchronous loops start: (1) `kubelet` sends `SIGTERM` to the container immediately, while (2) `EndpointSlice` removal propagates through `kube-apiserver` -> `kube-proxy` -> `iptables`/`IPVS` update across 100 nodes over `0.5–3 seconds`! Any node not yet updated—or any **UDP `nf_conntrack`** cache—keeps sending fresh requests to the already-dead Pod, triggering HTTP `502` bursts unless `preStop: sleep 10` keeps the socket alive until rules converge!'
        }
      ],
      architectureDetails: [
        'Why `trafficDistribution: PreferClose` (K8s 1.31+) Improves Legacy `topology-mode: Auto`: Legacy `topology-mode: Auto` relies on complex proportional CPU math across nodes and silently falls back to global cluster routing whenever a small Deployment has fewer Pods than zones (`3` replicas in `3` AZs can fail heuristic balance!). Modern `spec.trafficDistribution: PreferClose` directly prefers same-zone endpoints whenever ready endpoints exist locally, cleanly failing over cross-zone only when local endpoints are absent.',
        'Dual Consumers (`kube-proxy` + Ingress/Gateway Controllers + CoreDNS): Beware legacy custom scripts, old Ingress controllers, or service discovery daemons still watching `v1 Endpoints` instead of `discovery.k8s.io/v1 EndpointSlice`! When a Service exceeds 1,000 endpoints, Kubernetes marks the legacy `Endpoints` object `endpoints.kubernetes.io/over-capacity: truncated` and stops adding Pod #1001+!',
        'Preconditions & Operational Risk Warning: Enabling `topology-mode: Auto` on a Service whose Deployment lacks `topologySpreadConstraints` across zones causes massive zonal imbalance (e.g., Zone A holds 50% of cluster nodes but 10% of Pods—crashing Zone A Pods with 5x traffic until the safeguard aborts!). Always pair zonal routing with `topologySpreadConstraints` (`maxSkew: 1` on `topology.kubernetes.io/zone`) and multi-zone PodDisruptionBudgets.',
        'Deterministic Rollback: To revert zonal routing anomalies immediately without restarting Pods, remove the annotation/field (`kubectl annotate svc <svc> service.kubernetes.io/topology-mode-` or clear `trafficDistribution` via `kubectl patch svc`)—forcing `EndpointSlice` hints clear and restoring global round-robin across all zones within 1–2 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Enable Topology Aware Routing Safely with Zone-Spread Constraints & preStop Drain',
          platform: 'Kubernetes 1.31+ (YAML)',
          code: `apiVersion: v1
kind: Service
metadata:
  name: catalog-api
  namespace: app-catalog
  annotations:
    service.kubernetes.io/topology-mode: Auto # Legacy K8s 1.27+ safeguard mode
spec:
  trafficDistribution: PreferClose           # Modern K8s 1.31+ deterministic same-zone preference
  ports:
    - port: 8080
      targetPort: 8080
  selector:
    app: catalog-api
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: catalog-api
  namespace: app-catalog
spec:
  replicas: 6
  template:
    metadata:
      labels:
        app: catalog-api
    spec:
      topologySpreadConstraints:             # Mandatory so every zone holds balanced capacity!
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: DoNotSchedule
          labelSelector:
            matchLabels: { app: catalog-api }
      terminationGracePeriodSeconds: 45
      containers:
        - name: api
          image: registry.corp.example/apps/catalog:1.4
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sh", "-c", "sleep 10"] # Wait for EndpointSlice + kube-proxy convergence!
# Rollback: kubectl patch svc catalog-api -n app-catalog --type=json -p='[{"op":"remove","path":"/spec/trafficDistribution"}]'`
        },
        {
          title: 'Inspect EndpointSlices, Zone Hints, Truncation & Readiness Propagation Lag',
          platform: 'kubectl Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Inspect EndpointSlices for a Service including zone & hints fields
kubectl get endpointslices -n app-catalog -l kubernetes.io/service-name=catalog-api
kubectl get endpointslices -n app-catalog -l kubernetes.io/service-name=catalog-api -o yaml | grep -E "address:|zone:|ready:|serving:|terminating:|forZones" -A1

# 2. Detect legacy Endpoints >1000 endpoint truncation bug!
kubectl get endpoints -A -o json | jq -r '.items[] | select(.metadata.annotations["endpoints.kubernetes.io/over-capacity"]=="truncated") | .metadata.namespace + "/" + .metadata.name'

# 3. Audit node zone labels & Pod zonal distribution before enabling PreferClose
kubectl get nodes -L topology.kubernetes.io/zone
kubectl get pods -n app-catalog -o wide`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get endpointslices -o yaml` displays compact slices (`<= 100` endpoints each) annotated with `zone: eu-west-1a`, `hints.forZones: [{name: eu-west-1a}]`, and explicit `ready`/`serving`/`terminating` flags. Rolling `catalog-api` with `preStop: sleep 10` keeps HTTP `502` errors at `0` while `EndpointSlice` updates propagate to all worker nodes.',
      comparisonTable: {
        title: 'Legacy `Endpoints` vs `EndpointSlices` & Topology Modes',
        headers: ['Feature / Behavior', 'Legacy `v1/Endpoints`', '`discovery.k8s.io/v1 EndpointSlices`'],
        rows: [
          ['Scale Limit', 'Truncates at `1000` endpoints; `O(N^2)` API sync', '`100` endpoints per slice; incremental updates'],
          ['Zonal Awareness', 'None', '`zone`, `nodeName`, and `hints.forZones`'],
          ['Graceful Termination', 'Binary Ready vs NotReady only', 'Distinguishes `ready`, `serving`, and `terminating`'],
          ['Zonal Overload Guard', 'N/A', '`topology-mode: Auto` disables hints if skewed; `PreferClose` prefers local zone']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rolling updates of a busy Deployment produce brief 1–2 second spikes of HTTP `502 Bad Gateway` / `Connection Refused` even though readiness probes are properly configured',
          causes: [
            'The container lacks a `lifecycle.preStop` delay, so `SIGTERM` kills the app socket milliseconds after deletion starts—BEFORE `kube-apiserver` -> `EndpointSlice` -> `kube-proxy` finishes removing the Pod IP from every worker node’s NAT/eBPF maps.'
          ],
          resolution: [
            'Add `lifecycle.preStop: exec: command: ["sleep", "10"]` (and ensure `terminationGracePeriodSeconds` exceeds `10s` + max in-flight request duration) so the app continues draining existing and late-arriving connections while `EndpointSlice` removals converge.'
          ]
        },
        {
          symptom: 'Enabling `service.kubernetes.io/topology-mode: Auto` shows ZERO `hints.forZones` inside `EndpointSlices` and cross-AZ traffic costs remain unchanged',
          causes: [
            'Total ready endpoints across zones fall below `EndpointSlice` controller minimums (e.g., fewer endpoints than zones or unbalanced CPU-to-Pod ratio triggering the safeguard fallback!), OR nodes lack `topology.kubernetes.io/zone` labels.'
          ],
          resolution: [
            'Verify node labels (`kubectl get nodes -L topology.kubernetes.io/zone`), read `kubectl describe svc <name>` Events for `TopologyAwareHintsDisabled` reasons, balance Pods via `topologySpreadConstraints`, or upgrade to `spec.trafficDistribution: PreferClose` (K8s 1.31+).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What breaks silently at 1,001 backend Pods if a custom service-discovery tool or legacy Ingress controller still watches `v1/Endpoints` instead of `EndpointSlices`?',
          a: 'To protect etcd and `kube-apiserver` from multi-megabyte JSON updates, the Kubernetes `Endpoints` controller truncates any legacy `Endpoints` object past `1,000` addresses and adds `endpoints.kubernetes.io/over-capacity: truncated`. Any controller reading `v1/Endpoints` silently ignores Pod #1001 onward while `EndpointSlices` scales seamlessly across 100-endpoint shards.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does the Kubernetes `EndpointSlice` controller sometimes automatically strip `hints.forZones` under `topology-mode: Auto`, and what does it protect against?',
          a: 'When `topology-mode: Auto` allocates traffic strictly to local-zone Pods, it checks whether each zone’s ratio of ready Pods matches that zone’s share of cluster allocatable CPU. If Zone A has 40% of cluster nodes/traffic but only 15% of ready Pods, pinning Zone A traffic exclusively to local Pods would overload them by >2.5x—so the controller strips `hints` and reverts to cluster-wide distribution until Pods rebalance.',
          difficulty: 'Principal'
        },
        {
          q: 'Why are `UDP` Services especially vulnerable to `EndpointSlice` termination races even when `kube-proxy` removes the terminating Pod quickly?',
          a: 'Because `kube-proxy` `iptables` only executes NAT selection on **new** `nf_conntrack` entries (`ct state new`). For UDP streams (like DNS or RADIUS) that share the same source/dest IP and port tuple, existing `nf_conntrack` UDP entries stay cached for `30–180s` and keep forwarding datagrams to a deleted Pod IP unless `kube-proxy` explicitly flushes stale UDP conntrack tuples or `NodeLocal DNSCache`/eBPF handles rebinding.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inspect EndpointSlice Hints, Zone Skew Safeguard & preStop Drain Behavior',
        objectives: [
          'Verify how `EndpointSlices` represent `zone`, `ready`, `serving`, and `terminating` fields.',
          'Measure zero-502 rolling restart behavior with and without `preStop: sleep 10`.'
        ],
        steps: [
          'Deploy a 3-Pod Deployment across simulated multi-zone kind nodes (labeled `topology.kubernetes.io/zone=zone-a/b/c`) with `trafficDistribution: PreferClose`.',
          'Inspect `kubectl get endpointslices -o yaml` to verify `zone` and `forZones` metadata.',
          'Run a continuous loop of HTTP GETs during `kubectl rollout restart` without `preStop` (observe transient connection errors), add `preStop: sleep 10`, re-roll, and confirm zero drops.'
        ]
      },
      references: [
        { label: 'Kubernetes EndpointSlices Documentation', url: 'https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/' },
        { label: 'Kubernetes Topology Aware Routing Docs', url: 'https://kubernetes.io/docs/concepts/services-networking/topology-aware-routing/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 14. cn-k8s-coredns-ndots-nodelocal
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_K8S_DNS_GW_NGFW,
    {
      id: 'cn-k8s-coredns-ndots-nodelocal',
      title: 'CoreDNS forward/loop Plugins, ndots:5 Amplification (10x), NodeLocal DNSCache & UDP Conntrack Races',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Kubernetes', 'CoreDNS', 'ndots:5', 'NodeLocal DNSCache', 'UDP Conntrack', 'DNS Loop', 'musl'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate 10x Pod DNS amplification caused by default ndots:5 + search paths, avoid CoreDNS forwarding loops into 127.0.0.53 host stubs, and deploy NodeLocal DNSCache with TCP upstream forwarding to stop nf_conntrack UDP races.',
      overview: 'DNS latency and intermittent 5-second timeouts are the #1 silent killer in Kubernetes production clusters. Every standard Pod starts with `/etc/resolv.conf` containing `options ndots:5` and three search domains—multiplying ONE external API call (`api.stripe.com`) into **8–10 DNS queries** (`A` + `AAAA` across every internal suffix)! Pair that amplification with Linux **UDP `nf_conntrack` race conditions** during parallel `A`/`AAAA` lookups in `musl`/glibc, or CoreDNS forwarding loops against host `systemd-resolved`, and clusters suffer periodic 5s stalls until **NodeLocal DNSCache** + `ndots` tuning + TCP upstream upgrade are deployed.',
      keyConcepts: [
        {
          term: '`ndots:5` & Dual `A`/`AAAA` Search-Domain Amplification (8x–10x)',
          detail: 'Default Pod `/etc/resolv.conf` lists `search <ns>.svc.cluster.local svc.cluster.local cluster.local corp.example` plus `options ndots:5`. Any hostname with `< 5` dots (like `api.stripe.com` = 2 dots!) fails the `ndots:5` threshold, forcing libc to query ALL four search suffixes BEFORE trying the root domain—doubled by parallel `A` + `AAAA` queries (`10` UDP queries for `1` domain lookup!). Fix via trailing dot (`api.stripe.com.`), Pod `dnsConfig: ndots: "2"`, or FQDN hygiene.'
        },
        {
          term: 'CoreDNS `loop` Plugin CrashLoopBackOff (`127.0.0.53` / `/etc/resolv.conf`)',
          detail: 'CoreDNS uses `forward . /etc/resolv.conf`. On Ubuntu/Debian nodes using `systemd-resolved`, host `/etc/resolv.conf` points to `127.0.0.53`, OR a host forwarding loop points back to ClusterIP `10.96.0.10`. CoreDNS’s `loop` plugin sends a probe query on startup; if it detects its own query bouncing back, CoreDNS aborts with `Loop (...) detected` into `CrashLoopBackOff`! Always point node kubelet `--resolv-conf=/run/systemd/resolve/resolv.conf` or explicit corporate DNS in `Corefile`.'
        },
        {
          term: 'Linux UDP `nf_conntrack` Parallel `A`/`AAAA` Race Condition (5-Second Timeout)',
          detail: 'glibc/Alpine `musl` fire `A` and `AAAA` queries concurrently from the **same ephemeral UDP socket** (`conntrack` tuple) to `ClusterIP 10.96.0.10:53`. When both DNAT lookups race inside `nf_conntrack` insertion on multi-core workers, one packet loses the hash-table insert lock (`conntrack -S`: `insert_failed`) and drops—forcing a 5-second (`options timeout:5`) retry freeze!'
        },
        {
          term: '`NodeLocal DNSCache` (`169.254.20.10`) & TCP CoreDNS Upstream',
          detail: '`NodeLocal DNSCache` runs as a `hostNetwork` DaemonSet binding a dummy interface (`nodelocaldns`) at `169.254.20.10` on EVERY node. Pods send DNS directly to `169.254.20.10` (skipping `kube-proxy` iptables DNAT and UDP `nf_conntrack` via `NOTRACK`!), hitting local cache for external/cluster records and upgrading cache misses over persistent **TCP** (`prefer_tcp` / `force_tcp`) to `kube-dns`!'
        }
      ],
      architectureDetails: [
        'Why Alpine Linux (`musl`) Multiplies Kubernetes DNS Incidents: Unlike glibc (which falls back sequentially and obeys `single-request-reopen`), older `musl` libc in Alpine base images fires ALL search-path `A` + `AAAA` queries simultaneously in parallel—maximizing UDP conntrack race collisions AND ignoring `TCP` fallback cleanly if UDP payloads truncate in older versions. Upgrading base images or deploying `NodeLocal DNSCache` (`NOTRACK` + local cache) neutralizes the race completely.',
        'CoreDNS `autopath`, `cache` & Upstream Corporate Split-DNS Integration: When Kubernetes Pods resolve internal enterprise FQDNs (`erp.internal.corp.example`), place a scoped server block inside CoreDNS `Corefile` (`internal.corp.example:53 { forward . 10.10.0.53 10.10.0.54 { force_tcp } cache 30 }`) so internal queries route reliably to enterprise Infoblox/AD DNS over TCP/UDP while keeping `.` forwarded to site resolvers.',
        'Preconditions & Operational Risk Warning: Deploying `NodeLocal DNSCache` changes the DNS target IP from `kube-dns` Pod IPs to link-local `169.254.20.10` in `hostNetwork`. Any namespace enforcing `NetworkPolicy` `default-deny-egress` will IMMEDIATELY lose ALL DNS resolution unless `ipBlock: { cidr: 169.254.20.10/32 }` (UDP/TCP 53) is permitted across namespaces BEFORE updating kubelet `--cluster-dns=169.254.20.10` (or Cilium local-redirect)! Also, verify Cilium `kubeProxyReplacement` vs `iptables` `NOTRACK` rules do not clash with `nodelocaldns` iptables setup.',
        'Deterministic Rollback: Keep `kube-dns` Service untouched when rolling out `NodeLocal DNSCache` in `iptables` intercept mode (or Cilium `LocalRedirectPolicy`): reverting `NodeLocal DNSCache` simply removes the DaemonSet (`kubectl delete -f nodelocaldns.yaml`) or `LocalRedirectPolicy` so Pods transparently resume querying `10.96.0.10` (`kube-dns`) without restarting Pods.'
      ],
      cliConfigs: [
        {
          title: 'CoreDNS Hardened Corefile (Explicit Upstream, Split-DNS & Cache) + Pod ndots:2 Tuning',
          platform: 'Kubernetes CoreDNS ConfigMap & PodSpec (YAML)',
          code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: coredns
  namespace: kube-system
data:
  Corefile: |
    .:53 {
        errors
        health { lameduck 5s }
        ready
        kubernetes cluster.local in-addr.arpa ip6.arpa {
           pods insecure
           fallthrough in-addr.arpa ip6.arpa
           ttl 30
        }
        prometheus :9153
        forward . 10.10.0.53 10.10.0.54 { # Explicit corporate DNS (avoids 127.0.0.53 loop!)
           max_concurrent 1000
        }
        cache 30
        loop
        reload
        loadbalance
    }
    internal.corp.example:53 {
        errors
        cache 60
        forward . 10.10.0.53 10.10.0.54 {
           force_tcp                        # Eliminates UDP conntrack/fragmentation issues
        }
    }
---
# Pod-level DNS optimization reducing external API queries from 10x -> 2x:
# spec:
#   dnsConfig:
#     options:
#       - name: ndots
#         value: "2"
#       - name: single-request-reopen
# Rollback: kubectl rollout undo deployment/coredns -n kube-system (after restoring CM)`
        },
        {
          title: 'Diagnose CoreDNS Loops, ndots Amplification, UDP Conntrack Races & NodeLocal Cache',
          platform: 'Linux Node & kubectl Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Check CoreDNS logs for Loop detection, ServFail, or lameduck throttling
kubectl -n kube-system logs -l k8s-app=kube-dns --tail=50 | grep -iE "loop|servfail|timeout|i/o"

# 2. Check node kubelet --resolv-conf & cluster-dns flags
ps aux | grep kubelet | grep -oE -- "--resolv-conf=[^ ]+|--cluster-dns=[^ ]+"

# 3. Quantify UDP conntrack insertion drops (classic 5-second DNS timeout root cause!)
conntrack -S | grep -E "insert_failed|drop"
nstat -az UdpInErrors UdpRcvbufErrors

# 4. Verify NodeLocal DNSCache dummy IP 169.254.20.10 & NOTRACK iptables rules on worker
ip addr show nodelocaldns 2>/dev/null
iptables-save -t raw | grep "169.254.20.10"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before optimization, `tcpdump -ni any port 53` from a busy Pod querying `api.partner.example` emits 10 UDP packets (`4` search domains + root x `A`/`AAAA`) while `conntrack -S` increments `insert_failed`. After applying `ndots: "2"` and `NodeLocal DNSCache` (`169.254.20.10` + `NOTRACK` + `force_tcp` upstream), Pod queries drop by 80%, `insert_failed` freezes at `0`, and 5s p99 DNS spikes vanish.',
      comparisonTable: {
        title: 'Standard CoreDNS (`ClusterIP`) vs `NodeLocal DNSCache`',
        headers: ['Metric / Path', 'Standard CoreDNS (`10.96.0.10`)', '`NodeLocal DNSCache` (`169.254.20.10`)'],
        rows: [
          ['Datapath Traverse', 'Crosses `kube-proxy` NAT + `nf_conntrack` + cross-node hop', 'Node-local `hostNetwork` listener + `NOTRACK` (zero conntrack!)'],
          ['UDP Conntrack Race Risk', 'High under parallel `A`/`AAAA` lookups (`5s` stall)', 'Eliminated locally; cache misses upgrade to `TCP` upstream'],
          ['`NetworkPolicy` Egress', 'Matches `podSelector: k8s-app=kube-dns`', 'MUST ALSO permit `ipBlock: 169.254.20.10/32` on port 53!'],
          ['Cross-AZ DNS Egress Cost', 'Hits remote-AZ CoreDNS Pods randomly', 'Serves cached answers on-node with zero AZ hop']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CoreDNS Pods crash into `CrashLoopBackOff` immediately on cluster boot with log `plugin/loop: Loop (127.0.0.1:54321 -> :53) detected for zone "."`',
          causes: [
            'CoreDNS read `/etc/resolv.conf` inside its host-inherited DNS config, which pointed to `127.0.0.53` (`systemd-resolved`) or a host resolver that bounced queries right back into `kube-dns` / localhost.'
          ],
          resolution: [
            'Point worker `kubelet --resolv-conf=/run/systemd/resolve/resolv.conf` (bypassing `127.0.0.53` stub) OR replace `forward . /etc/resolv.conf` in CoreDNS `Corefile` with explicit reachable corporate/cloud DNS IPs.'
          ]
        },
        {
          symptom: 'Microservices experience random exact **5.00-second** latency spikes on outbound HTTPS calls while backend APIs and CoreDNS CPU look completely idle',
          causes: [
            'Parallel `A` + `AAAA` UDP DNS queries raced on `nf_conntrack` hash insertion in the Linux kernel (`insert_failed` > 0), dropping one UDP DNS reply and waiting for glibc/musl’s 5-second default DNS timeout.'
          ],
          resolution: [
            'Confirm `conntrack -S` shows non-zero `insert_failed` / `early_drop`; deploy `NodeLocal DNSCache` (with `NOTRACK` + `force_tcp` upstream) and set `ndots: "2"` + `single-request-reopen` on high-QPS Pods.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact math of how Kubernetes `options ndots:5` turns a single lookup for `api.stripe.com` into up to 10 CoreDNS queries.',
          a: '`api.stripe.com` contains only 2 dots (`< 5`), so glibc/musl treats it as a relative name rather than a FQDN. It iterates through all four configured `search` domains (`<ns>.svc.cluster.local`, `svc.cluster.local`, `cluster.local`, plus node domain e.g. `corp.example`) BEFORE finally querying `api.stripe.com.`. Because each step sends both an `A` (IPv4) and `AAAA` (IPv6) query, one external call generates `(4 search + 1 root) x 2 = 10` DNS queries!',
          difficulty: 'Principal'
        },
        {
          q: 'How does `NodeLocal DNSCache` completely eliminate the Linux UDP `nf_conntrack` 5-second DNS race condition?',
          a: '`NodeLocal DNSCache` binds `169.254.20.10` directly on each host and configures `iptables -t raw ... -j NOTRACK` (or Cilium local redirect) for `169.254.20.10:53`, bypassing `kube-proxy` NAT and `nf_conntrack` state insertion entirely for Pod-to-local-DNS UDP packets—and upgrades external/upstream cache misses to persistent TCP (`force_tcp`) toward `kube-dns`.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does CoreDNS enter `CrashLoopBackOff` with `Loop detected` on Ubuntu nodes running `systemd-resolved` unless `kubelet` is configured carefully?',
          a: 'On `systemd-resolved` hosts, `/etc/resolv.conf` contains `127.0.0.53`. When CoreDNS (`forward . /etc/resolv.conf`) inherits `/etc/resolv.conf` or loops back through host/cluster DNS, CoreDNS’s built-in `loop` plugin catches the self-query bouncing back and intentionally halts to prevent a packet storm. Fixing `--resolv-conf=/run/systemd/resolve/resolv.conf` (or explicit upstream IPs in `Corefile`) breaks the loop cleanly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Measure ndots:5 DNS Query Amplification & Tune Pod dnsConfig',
        objectives: [
          'Capture exact query count sent to CoreDNS for `api.corp.example` under `ndots:5` vs `ndots:2` vs trailing dot.',
          'Verify `Corefile` `log` plugin and `NodeLocal DNSCache` `NOTRACK` raw-table rules.'
        ],
        steps: [
          'Enable temporary `log` inside CoreDNS `Corefile` in a disposable kind cluster.',
          'Launch a test Pod with default `ndots:5` and run `nslookup api.corp.example` vs `nslookup api.corp.example.`; count `NXDOMAIN` prefix lookups in `kubectl -n kube-system logs -l k8s-app=kube-dns`.',
          'Deploy a Pod with `dnsConfig: options: [{name: "ndots", value: "2"}]`, verify query reduction cleanly, and remove temporary `log` from CoreDNS.'
        ]
      },
      references: [
        { label: 'Kubernetes DNS for Services and Pods Docs', url: 'https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/' },
        { label: 'Kubernetes NodeLocal DNSCache Configuration Guide', url: 'https://kubernetes.io/docs/tasks/administer-cluster/nodelocaldns/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 15. cn-k8s-kubeproxy-modes-epf-races
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_K8S_DNS_GW_NGFW,
    {
      id: 'cn-k8s-kubeproxy-modes-epf-races',
      title: 'kube-proxy Modes (iptables vs IPVS vs nftables vs eBPF Socket-LB) & Blackhole Traps',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Kubernetes', 'kube-proxy', 'iptables', 'IPVS', 'nftables', 'eBPF', 'Graceful Termination', 'Blackhole'],
      reviewDate: '2026-12-17',
      designBrief: 'Compare kube-proxy iptables, IPVS, Kubernetes 1.31+ nftables mode, and Cilium eBPF kubeProxyReplacement across O(N) vs O(1) scale, IPVS strictARP / graceful termination pitfalls, and blackhole traps during node/pod drain.',
      overview: 'At 5,000+ Services and 50,000 endpoints, `kube-proxy` `iptables` mode turns every Endpoint change into a multi-second global `iptables-restore` lock and linear `O(N)` packet traversal. Modern Kubernetes clusters offer three cleaner successors—**`IPVS`** (kernel hash table + L4 schedulers, though carrying strict ARP and graceful-draining quirks), **native `nftables` mode** (GA in K8s 1.33, replacing `iptables` chains with `nft` hash `vmap`s), and **eBPF Socket-LB** (Cilium/Calico eBPF, rewriting `connect()` before packets exist!). Knowing every mode’s failure traps—especially `ipvs` graceful deletion vs `iptables` hairpin/blackholes—prevents silent cluster-wide brownouts.',
      keyConcepts: [
        {
          term: '`iptables` Mode Linear `O(N)` Chain & `iptables-restore` Bottleneck',
          detail: '`kube-proxy` `iptables` writes sequential `KUBE-SERVICES` -> `KUBE-SVC-*` -> `KUBE-SEP-*` rules using probabilistic `--probability 1/k` cascades. Every packet traverses chains linearly (`O(Services)`), and updating ONE Pod requires rewriting huge rule dumps via `iptables-restore`—taking seconds under high churn and causing brief rule-sync stalls.'
        },
        {
          term: '`IPVS` Mode (`O(1)` Hash, `kube-ipvs0`, `strictARP` & `conntrack` Traps)',
          detail: '`IPVS` binds all Service VIPs onto dummy interface `kube-ipvs0` and dispatches packets in `O(1)` kernel hash time with schedulers (`rr`, `lc`, `sh`). Three traps apply: (1) MetalLB/L2 speakers require `ipvs.strictARP: true` (`arp_ignore=1`) so nodes don’t answer ARP for `kube-ipvs0` VIPs across physical NICs; (2) IPVS maintains its OWN connection table (`ipvsadm -Lnc`) separate from `nf_conntrack`; (3) graceful termination (`--ipvs-strict-arp` / `weight 0`) keeps draining existing flows cleanly only while IPVS entries haven’t expired.'
        },
        {
          term: 'Kubernetes Native `nftables` Mode (GA 1.33)',
          detail: '`kube-proxy --proxy-mode=nftables` writes a dedicated `nat`/`filter` `kube-proxy` `nft` table using **O(1) `vmap` hash dictionaries** (`ip daddr . tcp dport vmap { ... }`), avoiding legacy `iptables-restore` locking, skipping unused chains, and coexisting cleanly with modern distros (RHEL 9/Debian 12/Ubuntu 24.04) that deprecated `iptables-legacy`.'
        },
        {
          term: 'eBPF Socket-LB (`Cilium kubeProxyReplacement`) & No-Kube-Proxy Traps',
          detail: 'Cilium eBPF bypasses `iptables`/`IPVS`/`nftables` entirely—intercepting `connect()`/`sendmsg()` syscalls in cgroup hooks for Pod-to-ClusterIP and handling NodePort/LoadBalancer at `tc`/XDP! Caution: when running Cilium `kubeProxyReplacement=true`, **delete** `kube-proxy` DaemonSet AND clean leftover `iptables` `KUBE-SERVICES` chains (`kube-proxy --cleanup`), or stale rules hijack host traffic!'
        }
      ],
      architectureDetails: [
        'Graceful Termination Blackholes (`externalTrafficPolicy: Local` + `IPVS` vs `iptables`): In `externalTrafficPolicy: Local`, if the last local Pod on Node-A enters `Terminating`, its `EndpointSlice` marks `ready: false`, `terminating: true`, `serving: true`. `kube-proxy` immediately switches `healthCheckNodePort` to HTTP `503` so external cloud/hardware LBs stop sending new SYNs to Node-A—while retaining `terminating` endpoints ONLY as fallback in `iptables`/`nftables` (whereas older `IPVS` weight-0 graceful drain behavior differed across K8s releases, dropping long-lived connections if `conn_reuse_mode` wasn’t tuned!).',
        '`IPVS` `conn_reuse_mode=0` & Source Port Reuse Bug: Under heavy client connection churn (e.g., NGINX upstream to ClusterIP), a client reusing an ephemeral source port during IPVS `TIME_WAIT` hits `net.ipv4.vs.conn_reuse_mode=1` (default!)—causing IPVS to silently drop the new `SYN` or route it to the dead backend! Setting `net.ipv4.vs.conn_reuse_mode=0` with `conntrack=1` fixes 1-second SYN timeouts in high-CPS IPVS clusters.',
        'Preconditions & Operational Risk Warning: Never toggle `kube-proxy` `--proxy-mode` (`iptables` <-> `ipvs` <-> `nftables`) in-place on live production nodes without draining them first! Changing mode leaves stale `KUBE-*` `iptables` rules or `kube-ipvs0` VIP bindings colliding with the new proxy until `kube-proxy --cleanup` runs and nodes reboot or flush safely—orphaning active TCP sessions across the cluster.',
        'Deterministic Rollback: Perform `kube-proxy` mode migrations via blue/green node pools (`cordon`, `drain`, re-image/join new pool) rather than live in-place DaemonSet edits. If an emergency revert is ever required on a canary node: restore the previous `kube-proxy` ConfigMap (`mode: "iptables"`), run `kube-proxy --cleanup`, restart `kube-proxy` DaemonSet (`kubectl rollout restart ds/kube-proxy -n kube-system`), and verify `iptables-save -t nat | grep KUBE-SERVICES`.'
      ],
      cliConfigs: [
        {
          title: 'Inspect kube-proxy Active Mode, nftables vmaps, IPVS Weight/Conntrack & Stale Rules',
          platform: 'Kubernetes Worker Node Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Verify active kube-proxy ConfigMap mode and strictARP setting
kubectl -n kube-system get cm kube-proxy -o yaml | grep -E "mode:|strictARP:|tcpFinTimeout:"

# 2. Check iptables vs nftables vs IPVS forwarding state on node
iptables-save -t nat | grep -c "^-A KUBE-SVC-"
nft list table ip kube-proxy 2>/dev/null | head -n 40
ipvsadm -Ln 2>/dev/null | head -n 30

# 3. Inspect IPVS conn_reuse_mode & kube-ipvs0 dummy VIP bindings (watch for stale VIPs!)
sysctl net.ipv4.vs.conn_reuse_mode net.ipv4.vs.conntrack 2>/dev/null
ip addr show kube-ipvs0 2>/dev/null | head -n 20`
        },
        {
          title: 'Kubernetes 1.31+ kube-proxy nftables Mode ConfigMap & IPVS Safe Sysctls',
          platform: 'Kubernetes kube-proxy ConfigMap (YAML) + Linux sysctl',
          code: `apiVersion: kubeproxy.config.k8s.io/v1alpha1
kind: KubeProxyConfiguration
mode: "nftables"   # Replaces O(N) iptables chains with O(1) nftables hash vmaps (GA K8s 1.33)
nftables:
  syncPeriod: 30s
  minSyncPeriod: 2s
conntrack:
  maxPerCore: 32768
  min: 131072
  tcpEstablishedTimeout: 1h0m0s
# If using IPVS mode instead of nftables, apply safe node sysctls:
# mode: "ipvs"
# ipvs:
#   strictARP: true
# sysctl -w net.ipv4.vs.conn_reuse_mode=0
# sysctl -w net.ipv4.vs.expire_nodest_conn=1
# Rollback: restore previous ConfigMap + drain/cleanup node`
        }
      ],
      expected: 'Simulated evidence (offline lab model): On an `nftables`-mode node, `nft list table ip kube-proxy` uses compact `vmap` verdicts (`ip daddr . tcp dport vmap { ... }`) instead of 20,000 linear `iptables` rules; on an `IPVS` node with `strictARP: true` and `conn_reuse_mode=0`, `ipvsadm -Ln` updates weights smoothly during Pod termination while rapid client port reuse succeeds with zero 1-second SYN retries.',
      comparisonTable: {
        title: 'Kubernetes Service Proxy Data Planes Compared',
        headers: ['Mode', 'Lookup Complexity', 'ARP / Conntrack Quirk', 'Best Scale & Architecture Fit'],
        rows: [
          ['`iptables`', '`O(N)` linear chain scan', 'Global `iptables-restore` lock under churn', 'Small clusters (<1,000 Services)'],
          ['`IPVS`', '`O(1)` kernel hash table', 'Needs `strictARP: true` + `conn_reuse_mode=0`', 'Large legacy clusters before `nftables`/eBPF'],
          ['`nftables` (K8s 1.31+)', '`O(1)` `nft` `vmap` hash lookup', 'Requires kernel >= 5.13 & `nft` >= 1.0.1', 'Modern standard clusters keeping `kube-proxy`'],
          ['Cilium eBPF Socket-LB', '`O(1)` eBPF syscall/map bypass', 'Must delete `kube-proxy` + `--cleanup` old rules', 'Highest throughput, DSR, Hubble & zero-netfilter clusters']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After deploying MetalLB L2 or switching to `kube-proxy` IPVS mode, external `LoadBalancer` VIP traffic flaps randomly across ALL cluster nodes and breaks TCP sessions',
          causes: [
            '`kube-proxy` `IPVS` bound every `LoadBalancer` VIP onto `kube-ipvs0` on every worker node, while `strictARP: false` (default!) allowed every node’s `eth0` to answer ARP Who-Has for those VIPs simultaneously!'
          ],
          resolution: [
            'Set `ipvs.strictARP: true` in `kube-proxy` ConfigMap (which enforces `arp_ignore=1, arp_announce=2`), restart `kube-proxy` pods, and confirm only the elected MetalLB speaker answers `arping`.'
          ]
        },
        {
          symptom: 'Migrated cluster from `kube-proxy` `iptables` to Cilium `kubeProxyReplacement=true` in-place, yet random NodePort/ClusterIP flows still hit dead Pods or double-NAT',
          causes: [
            'Leftover `KUBE-SERVICES` / `KUBE-NODEPORTS` `iptables` NAT chains remained active in the host kernel after deleting the `kube-proxy` DaemonSet without running `kube-proxy --cleanup` (or rebooting nodes).'
          ],
          resolution: [
            'Run `iptables-save | grep KUBE-` to confirm residual chains, execute `kube-proxy --cleanup` (or rolling-reboot worker nodes) and verify `cilium status` reports `KubeProxyReplacement: True` cleanly.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can high-throughput NGINX/Envoy proxies talking to an IPVS `ClusterIP` Service suffer mysterious 1-second SYN timeouts when `net.ipv4.vs.conn_reuse_mode` is at its default value of `1`?',
          a: 'When NGINX closes a backend connection and rapidly reuses the exact same ephemeral source port to open a new connection within IPVS’s `TIME_WAIT` timer, `conn_reuse_mode=1` attempts to reuse/reschedule under strict state transitions that drop the incoming `SYN` (or pin it to an outdated weight-0 Pod) until a 1s TCP retransmit occurs. Setting `net.ipv4.vs.conn_reuse_mode=0` with `expire_nodest_conn=1` forces IPVS to honor conntrack and reselect cleanly.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Kubernetes `kube-proxy` `nftables` mode eliminate the multi-second CPU spike that plagues `iptables` mode at 10,000 Services?',
          a: '`iptables` mode encodes each Service and Endpoint into chained linear rules (`~4–6` rules per backend), requiring both linear packet evaluation AND dumping/rebuilding the entire `nat` table atomically via `iptables-restore` on every endpoint delta. `nftables` mode stores `(VIP, port)` keys in indexed kernel hash `vmap` sets (`O(1)` lookup regardless of 100 or 20,000 Services) and supports incremental netlink updates.',
          difficulty: 'Principal'
        },
        {
          q: 'What leftover kernel artifact breaks packet forwarding if an engineer deletes the `kube-proxy` DaemonSet directly when enabling Cilium `kubeProxyReplacement=true`?',
          a: 'Deleting the `kube-proxy` DaemonSet Pods stops the controller, but leaves all programmed `KUBE-SERVICES`, `KUBE-POSTROUTING`, and `KUBE-MARK-MASQ` `iptables` chains (or `kube-ipvs0` VIP addresses) intact in each node’s kernel! You must run `kube-proxy --cleanup` (or drain and reboot nodes) so Cilium eBPF owns Service translation cleanly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare iptables Chain Growth vs nftables vmap Lookup & Verify IPVS Cleanup',
        objectives: [
          'Measure rule growth per 50 Services under `iptables` vs `nftables` mode.',
          'Confirm leftover `KUBE-SERVICES` cleanup verification commands.'
        ],
        steps: [
          'In a disposable kind cluster running `iptables` mode, create 20 test Services and count `iptables-save -t nat | grep -c KUBE-`.',
          'Spin up a second kind cluster configured with `kube-proxy` `mode: nftables`, create 20 identical Services, and inspect `nft list table ip kube-proxy` `vmap` dispatch.',
          'Document the blue/green node drain + `kube-proxy --cleanup` checklist required before switching modes in production.'
        ]
      },
      references: [
        { label: 'Kubernetes Virtual IPs & Service Proxies (iptables / IPVS / nftables)', url: 'https://kubernetes.io/docs/reference/networking/virtual-ips/' },
        { label: 'Kubernetes kube-proxy Reference', url: 'https://kubernetes.io/docs/reference/command-line-tools-reference/kube-proxy/' },
        { label: 'Cilium kube-proxy Replacement Guide', url: 'https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 16. cn-k8s-ingress-gateway-externaldns
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_K8S_DNS_GW_NGFW,
    {
      id: 'cn-k8s-ingress-gateway-externaldns',
      title: 'Ingress vs Gateway API (HTTPRoute/GatewayClass), ExternalDNS & MetalLB/Cilium BGP VIP Integration',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Kubernetes', 'Ingress', 'Gateway API', 'GatewayClass', 'HTTPRoute', 'ExternalDNS', 'MetalLB', 'Cilium BGP'],
      reviewDate: '2026-12-17',
      designBrief: 'Contrast monolithic Ingress annotation sprawl against role-separated Gateway API (GatewayClass, Gateway, HTTPRoute), wire ExternalDNS safely with TXT ownership and txt-prefix, and back Gateways with ECMP BGP VIPs from MetalLB or Cilium.',
      overview: 'Legacy Kubernetes `Ingress` forced platform teams and developers into one flat CRD filled with non-portable vendor annotations (`nginx.ingress.kubernetes.io/...`), weak multi-tenant hostname isolation, and HTTP-only scope. **Gateway API** splits ownership cleanly across infrastructure (`GatewayClass` + `Gateway`) and applications (`HTTPRoute` / `GRPCRoute` / `TLSRoute`), integrating natively with **ExternalDNS** for automated DNS A/TXT reconciliation and **MetalLB / Cilium BGP LoadBalancer IP pools** so bare-metal clusters publish HA ECMP VIPs directly to ToR switches.',
      keyConcepts: [
        {
          term: '`Ingress` vs `GatewayClass` / `Gateway` / `HTTPRoute` Role Separation',
          detail: 'In `Ingress`, any namespace developer can create an Ingress claiming `api.corp.example` or injecting risky Lua/snippet annotations onto a shared NGINX/HAProxy config! Gateway API separates concerns: platform admins own `GatewayClass` (controller binding) and `Gateway` (VIPs, ports, TLS certs, `allowedRoutes`), while app teams attach `HTTPRoute`s explicitly permitted by `allowedRoutes` + `ReferenceGrant`.'
        },
        {
          term: 'Backing `Gateway` with MetalLB / Cilium `LoadBalancer` BGP VIPs',
          detail: 'When a `Gateway` deploys (`gatewayClassName: cilium` or `envoy-gateway`), the controller either opens a Kubernetes `Service` of type `LoadBalancer` (which MetalLB or Cilium `LB-IPAM` assigns a VIP from `IPAddressPool`/`CiliumLoadBalancerIPPool`) OR allocates an IP directly onto the Gateway status. Pairing with BGP advertises that `/32` VIP across all Gateway nodes via ECMP.'
        },
        {
          term: '`ExternalDNS` Lifecycle, `txt-owner-id` & Split-Horizon Filtering',
          detail: '`external-dns` watches `Gateway` + `HTTPRoute`/`TLSRoute` (or `Ingress`/`Service`) objects, combines `route.spec.hostnames` with `gateway.status.addresses`, and creates DNS `A`/`AAAA` records alongside `TXT` ownership markers (`heritage=external-dns,external-dns/owner=<cluster-id>`). Always pass `--domain-filter=k8s.corp.example` and `--policy=upsert-only` (initially!) so ExternalDNS NEVER deletes corporate apex or AD records!'
        },
        {
          term: 'Gateway `Programmed` vs `HTTPRoute` `Accepted`/`ResolvedRefs` Status Conditions',
          detail: 'Unlike `Ingress` (which offered almost zero status validation), Gateway API reports structured conditions: `Gateway` shows `Accepted` (syntax/class valid) and `Programmed` (VIP + data plane ready); `HTTPRoute` shows `Accepted` (listener allows this namespace/hostname) and `ResolvedRefs` (backend Service exists or cross-namespace `ReferenceGrant` exists!).'
        }
      ],
      architectureDetails: [
        'End-to-End VIP -> Gateway -> Pod Flow (Zero Double-Hop Hairpinning): When backed by **Cilium Gateway API** or **Envoy Gateway + Cilium BGP**, the `/32` VIP (`198.51.100.60`) is advertised via BGP by nodes hosting the Gateway proxy/eBPF listeners. Incoming TCP/443 terminates TLS at the Gateway, evaluates `HTTPRoute` path/header rules, and routes directly to backend Pod IPs—avoiding `NodePort` `MASQUERADE` double-hops (`externalTrafficPolicy: Local` semantics).',
        'Multi-Cluster ExternalDNS Collision Guard (`--txt-prefix` + `--txt-owner-id`): If two clusters (`prod-eu` and `dr-eu`) both manage `api.corp.example` in the same Route53/Infoblox zone without unique `--txt-owner-id` values, each cluster overwrites or deletes the other’s DNS records! Assign unique `--txt-owner-id` per cluster and `--txt-prefix=k8s-` (avoiding CNAME/TXT collisions on the exact record name!).',
        'Preconditions & Operational Risk Warning: Running `external-dns` with `--policy=sync` (default in many Helm charts!) WITHOUT `--domain-filter` and `--txt-owner-id` allows `external-dns` to delete manually managed DNS records in your corporate zone or collide with legacy Ingress controllers! Always start new ExternalDNS deployments with `--policy=upsert-only` and `--dry-run` first, verify `--domain-filter` strictly scopes delegated subdomains (`*.apps.corp.example`), and verify `Gateway` `allowedRoutes` forbids arbitrary wildcard `*.corp.example` claims by untrusted namespaces.',
        'Deterministic Rollback: Keep `Ingress` and `Gateway` running side-by-side during migrations via canary DNS weights or dedicated `Gateway` test hostnames (`gw-test.apps.corp.example`) before flipping CNAME/A records. To roll back a broken `HTTPRoute` or ExternalDNS misconfiguration immediately, restore the previous `HTTPRoute` Git commit (or delete the conflicting `HTTPRoute`) and keep `--policy=upsert-only` active until DNS stability returns.'
      ],
      cliConfigs: [
        {
          title: 'Gateway API (GatewayClass + Static BGP VIP Gateway + HTTPRoute) & Safe ExternalDNS',
          platform: 'Kubernetes Gateway API v1.2 + ExternalDNS Deployment Args',
          code: `apiVersion: gateway.networking.k8s.io/v1
kind: GatewayClass
metadata:
  name: enterprise-gw
spec:
  controllerName: io.cilium/gateway-controller
---
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: corp-apps-gw
  namespace: infra-gateway
  annotations:
    io.cilium/lb-ipam-ips: "198.51.100.60"  # Request deterministic VIP from CiliumLoadBalancerIPPool / MetalLB
spec:
  gatewayClassName: enterprise-gw
  addresses:
    - type: IPAddress
      value: 198.51.100.60
  listeners:
    - name: https
      protocol: HTTPS
      port: 443
      hostname: "*.apps.corp.example"
      tls:
        mode: Terminate
        certificateRefs: [{ name: wildcard-apps-tls }]
      allowedRoutes:
        namespaces: { from: Selector, selector: { matchLabels: { gw-tier: prod } } }
---
# ExternalDNS safe controller flags (upsert-only initially + strict domain filter + TXT prefix!):
# args:
#   - --source=gateway-httproute
#   - --source=gateway-tlsroute
#   - --domain-filter=apps.corp.example
#   - --policy=upsert-only
#   - --registry=txt
#   - --txt-owner-id=k8s-prod-eu-01
#   - --txt-prefix=_extdns.`
        },
        {
          title: 'Diagnose Gateway Accepted/Programmed Conditions, ResolvedRefs & ExternalDNS Sync',
          platform: 'kubectl Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Inspect GatewayClass, Gateway VIP assignment & Programmed conditions
kubectl get gatewayclass,gateway -A
kubectl describe gateway corp-apps-gw -n infra-gateway | grep -A12 "Status:"

# 2. Check HTTPRoute attachment errors (NotAllowedByListeners vs RefNotPermitted!)
kubectl get httproute -A
kubectl describe httproute orders-route -n app-orders | grep -A15 "Parents:"

# 3. Inspect backing LoadBalancer Service VIP & ExternalDNS logs
kubectl get svc -n infra-gateway -o wide
kubectl -n kube-system logs -l app.kubernetes.io/name=external-dns --tail=40`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get gateway -n infra-gateway` shows `ADDRESS: 198.51.100.60`, `PROGRAMMED: True`; `kubectl describe httproute` reports `Accepted: True` and `ResolvedRefs: True`; `external-dns` logs `CREATE: orders.apps.corp.example IN A 198.51.100.60` alongside TXT `_extdns.orders.apps.corp.example` stamped `owner=k8s-prod-eu-01` without touching apex corporate records.',
      comparisonTable: {
        title: 'Legacy `Ingress` vs Kubernetes `Gateway API`',
        headers: ['Capability', 'Legacy `Ingress` (`networking.k8s.io/v1`)', '`Gateway API` (`gateway.networking.k8s.io/v1`)'],
        rows: [
          ['Multi-Tenant Security', 'Weak (any namespace can claim hostnames)', 'Strong (`allowedRoutes` + `ReferenceGrant`)'],
          ['L4/TLS Routing', 'HTTP/HTTPS only (vendor hacks for TCP/TLS)', 'Native `HTTPRoute`, `GRPCRoute`, `TLSRoute`, `TCPRoute`'],
          ['Traffic Splitting / Canary', 'Proprietary NGINX/ALB annotations', 'Portable native `weight` + `RequestMirror` filters'],
          ['Diagnostics / Status', 'Often blank until traffic breaks', 'Explicit `Accepted`, `Programmed`, `ResolvedRefs` reasons']
        ]
      },
      troubleshooting: [
        {
          symptom: 'An `HTTPRoute` is deployed with a valid backend Service, yet requests to the Gateway return HTTP `404` and `kubectl describe httproute` shows `ResolvedRefs: False` (`RefNotPermitted`)',
          causes: [
            'The `HTTPRoute` lives in `infra-gateway` (or `app-a`) while pointing `backendRefs` to a `Service` in `app-b`, and no `ReferenceGrant` exists inside `app-b` authorizing that cross-namespace reference.'
          ],
          resolution: [
            'Create a `ReferenceGrant` inside the target backend namespace (`app-b`) permitting `from: HTTPRoute` in the route’s namespace to reference `Service` objects in `app-b`, then verify `ResolvedRefs: True`.'
          ]
        },
        {
          symptom: '`ExternalDNS` throws DNS provider errors (`InvalidChangeBatch: CNAME + TXT conflict`) or fails to clean up stale test records cleanly',
          causes: [
            'A route hostname used a CNAME target while `--txt-prefix` was omitted (RFC forbids TXT and CNAME on the exact same DNS label!), OR `--policy=upsert-only` intentionally blocked record deletion during cleanup.'
          ],
          resolution: [
            'Always set `--txt-prefix=_extdns.` so ownership TXT records reside on a non-conflicting sibling label, and audit `--policy=sync` only within a dedicated delegated `--domain-filter` zone.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must production `ExternalDNS` deployments always set `--txt-prefix` (such as `_extdns.`) alongside `--txt-owner-id` and `--domain-filter`?',
          a: 'Without `--txt-prefix`, `ExternalDNS` writes its ownership `TXT` record at the exact same DNS name as the `A`/`CNAME` record. While `A` + `TXT` coexist, DNS RFC 1912 strictly forbids `CNAME` + `TXT` on the same label (breaking AWS ELB/Cloudflare CNAME targets!), and omitting `--domain-filter` / `--txt-owner-id` risks overwriting or deleting manual corporate DNS records under `--policy=sync`.',
          difficulty: 'Principal'
        },
        {
          q: 'When debugging a Gateway API `HTTPRoute` returning HTTP 404 or 500, what do the `Accepted: False (NotAllowedByListeners)` vs `ResolvedRefs: False (RefNotPermitted)` conditions immediately tell you?',
          a: '`Accepted: False (NotAllowedByListeners)` means the `Gateway` owner refused the `HTTPRoute` attachment—either the route’s namespace lacks the label required by `Gateway.spec.listeners[].allowedRoutes`, or the route hostname fails to intersect the listener’s `hostname` filter. `ResolvedRefs: False (RefNotPermitted)` means the route attached to the Gateway, but its `backendRefs` target a `Service` in another namespace lacking an authorizing `ReferenceGrant`.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Gateway API eliminate vendor lock-in compared to legacy Kubernetes `Ingress` during a migration from NGINX Ingress Controller to Cilium or Envoy Gateway?',
          a: 'Legacy `Ingress` shifted advanced routing (canary weights, header rewrites, timeouts, TLS modes) into non-portable annotations (`nginx.ingress.kubernetes.io/*`), forcing complete manifest rewrites when changing controllers. Gateway API standardizes those primitives directly inside portable `HTTPRoute` / `TLSRoute` / `BackendTLSPolicy` fields, so switching data planes typically only updates `Gateway.spec.gatewayClassName`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Gateway API Status Conditions, ReferenceGrant & ExternalDNS Prefix Rules',
        objectives: [
          'Observe `Accepted` vs `ResolvedRefs` status transitions when `allowedRoutes` or `ReferenceGrant` are missing.',
          'Validate deterministic LoadBalancer VIP binding onto `Gateway.status.addresses`.'
        ],
        steps: [
          'Deploy a `Gateway` with `allowedRoutes.namespaces.from: Selector` (`gw-tier: prod`) and create a cross-namespace `HTTPRoute` without a `ReferenceGrant`.',
          'Inspect `kubectl describe httproute` to see `NotAllowedByListeners` -> add the namespace label -> see `Accepted: True` + `RefNotPermitted` -> add `ReferenceGrant` -> see `ResolvedRefs: True`.',
          'Run `external-dns --dry-run --source=gateway-httproute --txt-prefix=_extdns.` in logs to verify proposed DNS A + TXT record generation without altering live DNS.'
        ]
      },
      references: [
        { label: 'Kubernetes Gateway API Official Documentation', url: 'https://gateway-api.sigs.k8s.io/' },
        { label: 'Cilium Gateway API Support Guide', url: 'https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/' },
        { label: 'ExternalDNS Official Documentation', url: 'https://kubernetes-sigs.github.io/external-dns/latest/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 17. cn-k8s-ngfw-hybrid-enterprise-integ
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CONTAINER_K8S,
    SUB_K8S_DNS_GW_NGFW,
    {
      id: 'cn-k8s-ngfw-hybrid-enterprise-integ',
      title: 'Integrating Kubernetes with Enterprise Palo Alto / FortiGate NGFWs: Egress Gateways, ToR eBGP & Hybrid Inspection',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Kubernetes', 'NGFW', 'Palo Alto', 'FortiGate', 'Egress Gateway', 'eBGP', 'Symmetric Routing', 'Hybrid'],
      reviewDate: '2026-12-17',
      designBrief: 'Integrate Kubernetes clusters cleanly with stateful Palo Alto PAN-OS and Fortinet FortiGate perimeter/internal NGFWs using Cilium Egress Gateway static egress VIPs, Calico natOutgoing=false + ToR eBGP, and anti-asymmetry safeguards.',
      overview: 'Enterprise security teams running Palo Alto PAN-OS or FortiGate NGFWs reject Kubernetes clusters that spray random worker-node IPs (`MASQUERADE`) across firewalls—destroying firewall rule attribution and breaking partner IP allowlists! Conversely, disabling SNAT (`natOutgoing: false`) without careful ToR eBGP route planning triggers asymmetric return drops on stateful NGFWs. Architects solve this cleanly with two deterministic patterns: (1) **Cilium Egress Gateway (`CiliumEgressGatewayPolicy`)** pinning namespace egress to static auditable SNAT IPs, and (2) **Routed Pod CIDRs via eBGP + `natOutgoing: false`** pinned symmetrically through NGFW security zones.',
      keyConcepts: [
        {
          term: 'The Dynamic Worker Node SNAT Problem for Enterprise NGFWs',
          detail: 'By default (`MASQUERADE` / `natOutgoing: true`), Pod A on Node-1 exits with Node-1’s IP, while after autoscaling or eviction Pod A restarts on Node-5 and exits with Node-5’s IP. Palo Alto/FortiGate admins cannot write per-application firewall policies when 50 unrelated namespaces share the exact same dynamic node IP pool!'
        },
        {
          term: 'Pattern A: `CiliumEgressGatewayPolicy` (Static Deterministic Egress IPs)',
          detail: 'Cilium Egress Gateway routes outbound packets from selected Pods (`namespace: app-payments, app: swift-client`) over an internal eBPF tunnel to designated **Egress Gateway nodes**, applying SNAT to a dedicated static **`egressIP`** (`10.250.10.21`) per tenant/namespace! The NGFW sees `10.250.10.21` reliably regardless of which worker node hosts the Pod, enabling strict Palo Alto/FortiGate zone policies and partner IP allowlists.'
        },
        {
          term: 'Pattern B: Direct Pod Routing (`natOutgoing: false` / Native BGP) + NGFW Zones',
          detail: 'When internal NGFWs must inspect individual Pod source IPs (and log Pod CIDRs natively or via Palo Alto Kubernetes User-ID / CN-Series plugin), disable outbound NAT (`natOutgoing: false` / `ipv4NativeRoutingCIDR`), advertise cluster Pod blocks to ToR/core switches via eBGP, and assign a dedicated firewall Security Zone (`K8S-PROD-PODS`) covering the cluster supernet.'
        },
        {
          term: 'Stateful NGFW Asymmetric Return Hazard & ECMP Fix',
          detail: 'Palo Alto (`tcp-reject-non-syn`) and FortiGate (`reverse path` / stateful session table) DROP connections if outbound `SYN` crosses Firewall-A while return `SYN-ACK` returns via Firewall-B (or bypasses the firewall completely via direct ToR switching)! Ensure all cluster Pod CIDRs and Gateway VIPs route symmetrically through an Active/Passive HA pair (or Active/Active HA with session sync) rather than un-synced dual standalone NGFWs.'
        }
      ],
      architectureDetails: [
        'Handling High Availability on Cilium Egress Gateway Nodes: A single Egress Gateway node is a single point of failure! Cilium 1.15+ supports `egressGateway` high availability via multiple gateway nodes selected by `nodeSelector` (`egress-gw-pool: payments`) with active failover—assign distinct `egressIP`s on the gateway subnet (e.g., `/28` secondary interface IPs) or integrate BGP VIP failover so losing Gateway Node 1 shifts traffic seamlessly to Gateway Node 2.',
        'Palo Alto PAN-OS & FortiGate Dynamic Kubernetes Metadata Integration: Beyond static IPs, Palo Alto Panorama / Cloud NGFW Kubernetes plugin (and Fortinet FortiOS Kubernetes SDN Connector) watch the Kubernetes API (`Nodes`, `Pods`, `Services`, `Namespaces`) to populate **Dynamic Address Groups (DAGs)** / dynamic firewall objects (`k8s_ns_payments`)—combining real Pod routing (`natOutgoing: false`) with automatic label-driven NGFW rules.',
        'Preconditions & Operational Risk Warning: Never disable `natOutgoing` (`false`) on a live cluster until: (1) ToR switches and upstream NGFW VRFs actively receive and route the full Kubernetes `PodCIDR` back into the cluster, (2) upstream switches verify `loose` uRPF (not strict across ECMP paths), and (3) NGFW Security Policies explicitly permit the `PodCIDR` (not just old node IPs!). Also remember `CiliumEgressGatewayPolicy` must exclude cluster-internal `PodCIDR` and `ServiceCIDR` from `destinationCIDRs` (or keep `excludedCIDRs`), otherwise internal East-West Pod traffic loops back through the Egress Gateway!',
        'Deterministic Rollback: Keep namespace egress policies in isolated GitOps CRDs (`CiliumEgressGatewayPolicy`) and verify NGFW hit counters before retiring legacy node-IP firewall rules. To roll back a broken Egress Gateway policy immediately, run `kubectl delete ciliumegressgatewaypolicy <name>` (traffic reverts instantaneously to normal node egress); to roll back `natOutgoing: false`, restore `natOutgoing: true` on the Calico `IPPool`.'
      ],
      cliConfigs: [
        {
          title: 'Cilium Egress Gateway Policy (HA Node Pool + Static Tenant SNAT IP + Excluded CIDRs)',
          platform: 'Cilium 1.16+ (YAML CRD)',
          code: `apiVersion: cilium.io/v2
kind: CiliumEgressGatewayPolicy
metadata:
  name: payments-static-egress-gw
spec:
  selectors:
    - podSelector:
        matchLabels:
          io.kubernetes.pod.namespace: app-payments
          egress-tier: swift-partner
  destinationCIDRs:
    - "0.0.0.0/0"
  excludedCIDRs:
    - "10.244.0.0/16"    # NEVER send East-West PodCIDR traffic through Egress Gateway!
    - "10.96.0.0/12"     # Exclude ServiceCIDR
    - "10.20.0.0/16"     # Exclude internal node/worker subnet
  egressGateway:
    nodeSelector:
      matchLabels:
        node-role.corp.example/egress-gw: "payments"
    interface: eth1      # Dedicated NGFW-facing egress NIC carrying static secondary IP
    egressIP: 10.250.10.21
# Rollback: kubectl delete ciliumegressgatewaypolicy payments-static-egress-gw`
        },
        {
          title: 'Verify Egress Gateway BPF Policy Map & Prove Symmetric NGFW Return Routing',
          platform: 'Cilium CLI + Linux Node + NGFW Triage Reference',
          code: `# 1. Verify Cilium Egress Gateway feature active & BPF egress policy map programmed
kubectl -n kube-system exec ds/cilium -- cilium-dbg status | grep -i "Egress Gateway"
kubectl -n kube-system exec ds/cilium -- cilium-dbg bpf egress list

# 2. Verify dedicated egress NIC holds static egressIP 10.250.10.21 on gateway node
ip addr show dev eth1 | grep 10.250.10.21

# 3. Capture egress SNAT on gateway node eth1 proving Pod 10.244.x.x translated -> 10.250.10.21
tcpdump -ni eth1 -c 10 "host 10.250.10.21 and tcp port 443"

# 4. On Palo Alto / FortiGate NGFW (reference CLI checks):
# PAN-OS:   show session all filter source 10.250.10.21
# FortiOS:  diagnose sys session filter src 10.250.10.21 && diagnose sys session list`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `cilium-dbg bpf egress list` maps `app-payments` Pod IPs (`10.244.x.x`) -> `GatewayIP` -> `EgressIP 10.250.10.21`; `tcpdump` on gateway node `eth1` confirms outbound `SYN` packets leave strictly with `src 10.250.10.21` while internal `10.244.0.0/16` traffic bypasses the gateway cleanly via `excludedCIDRs`. Palo Alto `show session all filter source 10.250.10.21` logs active symmetric sessions.',
      comparisonTable: {
        title: 'Enterprise K8s-to-NGFW Integration Architectures',
        headers: ['Architecture', 'IP Seen by Palo Alto / FortiGate', 'Underlay BGP Required?', 'Best Enterprise Fit'],
        rows: [
          ['Default Worker `MASQUERADE`', 'Dynamic worker node IPs', 'No (just node subnet)', 'Dev/test only; breaks per-app NGFW policies'],
          ['`CiliumEgressGatewayPolicy`', 'Static per-namespace `egressIP`', 'No (L2/routing on GW NIC)', 'Strict regulated egress + external partner allowlists'],
          ['Routed PodCIDR (`natOutgoing: false`)', 'True individual Pod IPs (`10.244/16`)', 'Yes (ToR eBGP + symmetric return)', 'Full East-West/North-South Pod observability + SDN DAGs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Right after applying `CiliumEgressGatewayPolicy` with `destinationCIDRs: ["0.0.0.0/0"]`, Pods in `app-payments` lose reachability to local database Pods in `app-db` (`10.244.8.15`)',
          causes: [
            '`excludedCIDRs` omitted the cluster `PodCIDR` (`10.244.0.0/16`) or internal node subnet, forcing East-West Pod-to-Pod traffic to hairpin out the Egress Gateway and SNAT onto `eth1` toward the NGFW!'
          ],
          resolution: [
            'Always add the full cluster `PodCIDR`, `ServiceCIDR`, and local node subnets to `excludedCIDRs` inside every `CiliumEgressGatewayPolicy`, then verify `cilium-dbg bpf egress list` skips intra-cluster destinations.'
          ]
        },
        {
          symptom: 'After disabling `natOutgoing` (`false`) in Calico/Cilium so Palo Alto NGFW sees real Pod IPs, SYN packets reach the external DB cleanly, yet `SYN-ACK` returns drop silently at the NGFW (`flow_tcp_non_syn_drop`)',
          causes: [
            'ToR core switches bypassed the NGFW directly toward the K8s cluster on return (or routed outbound via NGFW-1 and return via un-synced NGFW-2), creating stateful firewall asymmetry.'
          ],
          resolution: [
            'Ensure K8s-facing ToR VRFs point both outbound and inbound default/PodCIDR transit symmetrically through the same Active/Passive NGFW HA VIP (never bypass on return via leaked IGP routes).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does deploying `CiliumEgressGatewayPolicy` with `destinationCIDRs: ["0.0.0.0/0"]` and omitting `excludedCIDRs` break Pod-to-Pod and Pod-to-CoreDNS communication inside the cluster?',
          a: 'Cilium evaluates `destinationCIDRs` against egress traffic before local routing optimization. Matching `0.0.0.0/0` without `excludedCIDRs` intercepts internal PodCIDR (`10.244.0.0/16`) and Node-subnet packets, tunneling them to the Egress Gateway node and SNATing them out the external NIC—breaking internal policies and CoreDNS unless cluster CIDRs are explicitly excluded.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare `CiliumEgressGatewayPolicy` versus disabling `natOutgoing` (`natOutgoing: false` + eBGP) when integrating Kubernetes with a Palo Alto or FortiGate NGFW.',
          a: '`CiliumEgressGatewayPolicy` needs zero ToR BGP routing changes for Pod CIDRs and maps specific namespaces/labels to static auditable SNAT `egressIP`s—ideal for strict partner IP allowlists and legacy L3 firewalls. `natOutgoing: false` + eBGP preserves every individual Pod IP all the way to the NGFW (great with PAN-OS/FortiGate Kubernetes Dynamic Address Groups), but requires ToR BGP peering, sufficient NGFW route scale, and strict return-path symmetry.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do stateful enterprise NGFWs like Palo Alto PAN-OS (`tcp-reject-non-syn`) drop Kubernetes traffic immediately if an architect advertises K8s `PodCIDR`s via BGP on both a primary ToR and a bypass core switch?',
          a: 'If outbound `SYN` packets from a Pod leave through the NGFW while return `SYN-ACK` packets follow a lower-cost/more-specific BGP route straight from the bypass core switch to the cluster (or to a different un-synced firewall), the NGFW never observes the `SYN-ACK` or mid-flow ACKs—blocking subsequent packets as asymmetric `non-syn` drops.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Cilium Egress Gateway Static SNAT & Excluded CIDR Isolation',
        objectives: [
          'Verify `cilium-dbg bpf egress list` maps Pod egress strictly to external destinations while skipping `excludedCIDRs`.',
          'Prove static `egressIP` SNAT persistence even as Pods reschedule across worker nodes.'
        ],
        steps: [
          'Enable `egressGateway.enabled=true` and `bpf.masquerade=true` on a multi-node Cilium lab cluster.',
          'Apply `payments-static-egress-gw` with `excludedCIDRs` covering PodCIDR, ServiceCIDR, and Node subnet.',
          'Run `curl` from `app-payments` Pod to an external mock echo server (logs `10.250.10.21`), reschedule the Pod onto a different worker node, verify `egressIP` stays `10.250.10.21`, and verify East-West Pod-to-Pod traffic stays un-SNATed.'
        ]
      },
      references: [
        { label: 'Cilium Egress Gateway Official Architecture Docs', url: 'https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/' },
        { label: 'Cilium BGP Control Plane Docs', url: 'https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 18. cn-cilium-ebpf-datapath-tc-xdp
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CILIUM_DEEP,
    {
      id: 'cn-cilium-ebpf-datapath-tc-xdp',
      title: 'Cilium eBPF Datapath Hooks: Socket connect/sendmsg, tc Ingress/Egress, XDP & bpf_lxc Tail Calls',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Cilium', 'eBPF', 'XDP', 'tc', 'cls_bpf', 'bpf_lxc', 'Tail Calls', 'Socket-LB', 'bpftool'],
      reviewDate: '2026-12-17',
      designBrief: 'Trace Cilium eBPF execution across cgroup socket hooks (connect/sendmsg), NIC XDP driver acceleration, clsact tc ingress/egress (bpf_host/bpf_lxc), and tail-call jump maps that bypass Linux netfilter and kube-proxy.',
      overview: 'Cilium replaces linear `iptables` traversal and per-packet `conntrack` overhead by injecting compiled eBPF bytecode directly into four Linux kernel hook layers: **cgroup socket hooks (`connect`/`sendmsg`)** for instant pre-packet ClusterIP translation, **XDP** at the NIC driver ring for wire-speed NodePort/DSR forwarding and DDoS drops before `sk_buff` allocation, **`tc` (`clsact` `cls_bpf`)** on host NICs (`bpf_host`) and Pod `veth`s (`bpf_lxc`) for identity/policy/NAT/encap, and **eBPF tail calls** (`PROG_ARRAY`) that chain modular datapath stages cleanly within Linux BPF verifier limits.',
      keyConcepts: [
        {
          term: 'Socket-Level Load Balancing (`cgroup/connect4`, `sendmsg4`, `recvmsg4`)',
          detail: 'When a Pod calls `connect(10.96.40.10:443)`, Cilium’s cgroup eBPF program intercepts the syscall **before any packet or `sk_buff` is constructed**, selects a backend Pod (`10.244.3.28:8443`) from `cilium_lb4_services_v2` in `O(1)`, and rewrites the socket destination tuple! Result: Pod-to-ClusterIP packets behave identically to direct Pod-to-Pod connections with zero per-packet DNAT on `eth0` (note: check `bpf-lb-sock-hostns-only` when running sidecar service meshes like Istio that need original VIPs visible inside Pod `netns`!).'
        },
        {
          term: 'XDP (`Native` Driver vs `Generic` SKB vs `Offloaded`) for North-South NodePort/DSR',
          detail: 'Running **`bpf_xdp`** in `native` driver mode executes inside the NIC RX interrupt **before the kernel allocates an `sk_buff`**, dropping blocked/DDoS frames (`XDP_DROP`) or hairpinned NodePort/DSR (`XDP_TX` / `XDP_REDIRECT`) at tens of millions of packets per second. `generic` mode (`xdpgeneric`) runs after `sk_buff` allocation and offers zero speedup—only use `native` on verified drivers (`mlx5_core`, `ixgbe`, `i40e`, `ena`, `virtio_net`).'
        },
        {
          term: '`tc` `clsact` Direct-Action (`bpf_host` & `bpf_lxc`)',
          detail: 'Unlike XDP (which lacks egress hooks and `sk_buff` metadata like tunnel/socket context), **`tc` (`cls_bpf` direct-action)** attaches to both `ingress` and `egress` of `eth0`, `cilium_host`, `cilium_vxlan`, and every Pod’s host-side `lxc*` `veth`. `bpf_lxc` executes source-identity lookup, L3/L4 policy (`cilium_policy_*`), conntrack (`cilium_ct4_global`), NAT, and `bpf_redirect_peer()` straight into the peer Pod `netns`—skipping host bridge and `netfilter` entirely!'
        },
        {
          term: '`bpf_lxc` Tail Calls (`cilium_calls_*` `PROG_ARRAY` Maps)',
          detail: 'Older Linux kernels cap single eBPF programs at `512 bytes` of stack and strict verifier branch limits (`1M` instructions on 5.x, `4K` on 4.x). Cilium splits `bpf_lxc` and `bpf_host` into small modular stages (L3/L4 parse -> CT lookup -> policy verdict -> NAT/encap -> delivery) linked via **`bpf_tail_call()`** using `PROG_ARRAY` maps—resetting the stack frame cleanly at zero function-call overhead.'
        }
      ],
      architectureDetails: [
        'Complete Hook Execution Order for Pod Ingress & Egress: On Pod A egress, `connect()` hits cgroup `connect4` (ClusterIP -> Pod B IP) -> Pod `eth0` crosses `veth` to host `lxcA` (`tc ingress` runs `bpf_lxc`: sets `CiliumIdentity`, updates `ct4`, enforces egress `CiliumNetworkPolicy`, routes via `bpf_redirect_peer()` to local `lxcB` OR encapsulates/direct-routes out `eth0` `tc egress` `bpf_host`). Inbound external NodePort traffic hits `eth0` XDP (`bpf_xdp` DSR/DNAT) or `tc ingress` (`bpf_host`) before entering target `lxcB` (`tc egress`).',
        'Service Mesh Sidecar Interaction (`bpf.lbExternalClusterIP` / `socketLB.hostNamespaceOnly`): Because `cgroup/connect4` rewrites ClusterIPs to Pod IPs at `connect()` time, Envoy/Istio sidecars inside the Pod see the backend Pod IP instead of the `ClusterIP` VIP—breaking Istio L7 HTTP VirtualService matching unless `socketLB.hostNamespaceOnly=true` is enabled (pushing Pod LB back down to `tc` hooks so Envoy sees original ClusterIP!).',
        'Preconditions & Operational Risk Warning: Enabling `loadBalancer.acceleration=native` (`bpf_xdp`) on unsupported NIC drivers, bonded interfaces lacking XDP bond offload, or multi-queue NICs with mismatched RX ring counts (`rx_channels` != CPU or insufficient headroom) immediately fails Cilium agent startup or drops ingress frames silently! Always validate NIC driver support (`bpftool` / Cilium hardware compatibility matrix) and test `native` XDP on a non-production canary node pool first.',
        'Deterministic Rollback: Keep Helm values under GitOps. If enabling `loadBalancer.acceleration=native` or `bpf.hostLegacyRouting=false` degrades NIC stability on a node pool, immediately revert via `helm upgrade cilium ... --set loadBalancer.acceleration=disabled --set bpf.hostLegacyRouting=true` and verify `cilium-dbg status` reports clean datapath attach without packet drops.'
      ],
      cliConfigs: [
        {
          title: 'Inspect Live Cilium eBPF Hooks (bpftool, tc clsact, XDP & Tail-Call Maps)',
          platform: 'Linux 6.x Worker Node CLI (Diagnostic Only)',
          code: `# 1. List ALL kernel XDP, tc clsact, and cgroup eBPF programs attached by Cilium
bpftool net show
bpftool cgroup tree | grep -E "connect4|sendmsg4|recvmsg4" | head -n 20

# 2. Inspect host NIC & Pod lxc veth tc direct-action filters (bpf_host & bpf_lxc)
tc filter show dev eth0 ingress
tc filter show dev eth0 egress
LXC_IF=$(ip -o link show | awk -F': ' '/lxc/{print $2; exit}' | cut -d@ -f1)
tc filter show dev "$LXC_IF" ingress

# 3. Inspect Cilium datapath mode, XDP acceleration, socket-LB & tail-call maps
kubectl -n kube-system exec ds/cilium -- cilium-dbg status --verbose | grep -E "KubeProxy|Host Routing|BPF|XDP|Masquerading"
kubectl -n kube-system exec ds/cilium -- cilium-dbg map list | grep -E "cilium_calls|cilium_ct4|cilium_lb4"`
        },
        {
          title: 'Production Helm Values for eBPF Host-Routing, Socket-LB & Native XDP Acceleration',
          platform: 'Cilium 1.16+ Helm Values (YAML)',
          code: `# cilium-ebpf-values.yaml (verify NIC driver supports native XDP before setting acceleration=native!)
kubeProxyReplacement: true
bpf:
  masquerade: true
  hostLegacyRouting: false          # Enables fast bpf_redirect_peer() bypassing host netfilter
  preallocateMaps: true
loadBalancer:
  mode: dsr                         # Direct Server Return (preserves client IP & bypasses return hop)
  acceleration: native              # Attaches bpf_xdp on NIC driver RX ring (use 'disabled' if unsupported)
socketLB:
  enabled: true
  hostNamespaceOnly: false          # Set 'true' ONLY if running Istio/Envoy sidecars inside Pods!

# Apply / Rollback:
# helm upgrade cilium cilium/cilium -n kube-system -f cilium-ebpf-values.yaml
# Rollback XDP safely: helm upgrade cilium cilium/cilium -n kube-system --reuse-values --set loadBalancer.acceleration=disabled`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `bpftool net show` confirms `eth0` carrying `xdp` (`cil_xdp_entry`, `driver` mode) plus `tc` `clsact` filters (`cil_from_netdev`, `cil_to_netdev`), while `lxc*` interfaces show `cil_from_container`/`cil_to_container`. `cilium-dbg status` reports `Host Routing: BPF` and `KubeProxyReplacement: True` with zero `iptables` `KUBE-SERVICES` hits.',
      comparisonTable: {
        title: 'Cilium eBPF Hook Layers & Responsibilities',
        headers: ['Kernel Hook Layer', 'Execution Timing', 'Primary Cilium Responsibilities', 'Key Operational Caveat'],
        rows: [
          ['`cgroup` (`connect4`/`sendmsg4`)', 'At socket syscall (pre-packet)', 'Pod-to-ClusterIP LB translation (`O(1)`)', 'Set `hostNamespaceOnly: true` if using Istio sidecars'],
          ['`XDP` (`native` driver RX)', 'NIC ring buffer (pre-`sk_buff`)', 'Wire-speed NodePort/DSR & pre-stack DDoS drops', 'Requires supported NIC driver (`mlx5`, `ixgbe`, `ena`); ingress only'],
          ['`tc` `clsact` (`bpf_host` / `bpf_lxc`)', 'Ingress & egress `sk_buff` path', 'Identity policy, CT, SNAT, encap & `bpf_redirect_peer`', 'Skips `netfilter` under BPF host-routing (`hostLegacyRouting: false`)'],
          ['`PROG_ARRAY` Tail Calls', 'Chained inside `tc`/`XDP` run', 'Splits large datapath stages within BPF verifier limits', 'Missing/corrupt `cilium_calls` map breaks forwarding cleanly']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Enabling `loadBalancer.acceleration=native` causes `cilium-agent` DaemonSet Pods to enter `CrashLoopBackOff` on older cloud VMs or bonded hosts with `Failed to attach XDP program: Operation not supported`',
          causes: [
            'The node’s physical/virtual NIC driver (or Linux bonding/team mode without kernel >= 5.15 XDP bond support or insufficient RX descriptor headroom) rejects native XDP attachment.'
          ],
          resolution: [
            'Roll back immediately (`--set loadBalancer.acceleration=disabled`), inspect `ethtool -i <nic>` driver capabilities and `bpftool net show`, and verify driver XDP compatibility on a canary node before re-enabling.'
          ]
        },
        {
          symptom: 'After migrating to Cilium `socketLB.enabled=true`, Istio sidecar `VirtualService` L7 HTTP routing and canary traffic splitting stop matching ClusterIP requests inside Pods',
          causes: [
            'Cilium `cgroup/connect4` translated the `ClusterIP` to a raw backend Pod IP before Envoy sidecar `iptables` TPROXY/REDIRECT intercepted the packet, so Envoy lost the original Service VIP context.'
          ],
          resolution: [
            'Set `socketLB.hostNamespaceOnly=true` in Cilium Helm values and restart `cilium-agent` so Pod namespaces route ClusterIPs to Envoy/tc while host-namespace traffic still enjoys Socket-LB acceleration.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Cilium’s `cgroup/connect4` socket-level load balancer completely avoid per-packet NAT on Pod-to-ClusterIP traffic?',
          a: 'Instead of intercepting every packet in `iptables`/`tc`, `cgroup/connect4` hooks the application’s `connect()` system call inside the kernel before any IP packet is generated. It looks up the `ClusterIP` in `cilium_lb4_services_v2`, selects a healthy backend Pod, and mutates `user_ip4` and `user_port` directly on the socket—so every subsequent packet leaves the Pod already addressed to the real backend Pod IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can Cilium run `bpf_xdp` in `native` mode on `eth0` for NodePort/DSR acceleration yet MUST still rely on `tc` (`cls_bpf`) for `bpf_lxc` Pod policy and egress NAT?',
          a: 'XDP operates strictly on RX (`ingress`) inside the NIC driver before an `sk_buff` exists—it has no egress hook, cannot attach meaningfully to host-side container `veth` egress cleanly for full socket/cgroup context, and cannot inspect Linux socket ownership or `tc` metadata. `tc` `clsact` supports both ingress and egress on `eth0` and `lxc*` devices with full `sk_buff` context.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cilium split `bpf_lxc` packet processing across `bpf_tail_call()` jumps instead of compiling one giant eBPF function?',
          a: 'The Linux kernel eBPF verifier enforces strict per-program limits (e.g., `512-byte` stack frames and bounded instruction/complexity checks across kernel versions) and dynamic feature toggles (NAT, DSR, IPsec, L7 proxy redirect). Tail calls via `PROG_ARRAY` jump maps let Cilium chain small modular stages (`CT -> Policy -> NAT/Redirect`) at near-zero cost without overflowing the BPF stack.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Map Kernel eBPF Hooks Across Host NICs and Pod veths Using bpftool & tc',
        objectives: [
          'Observe live `cgroup/connect4`, `tc` `cls_bpf` (`bpf_host` / `bpf_lxc`), and `PROG_ARRAY` tail-call maps on a Cilium node.',
          'Trace how `socketLB` rewrites ClusterIP connections before `tcpdump` sees any VIP on `eth0`.'
        ],
        steps: [
          'On a disposable kind/k3d cluster running Cilium (`kubeProxyReplacement=true`), run `bpftool net show` and `tc filter show dev <lxc_if> ingress` inside a node shell.',
          'Run `tcpdump -ni any host <ClusterIP>` on the node while executing `curl http://<ClusterIP>` from a test Pod—observing zero `<ClusterIP>` SYN packets on `eth0`/`lxc*` because `cgroup/connect4` already translated the socket to `<PodIP>`!',
          'Inspect `cilium-dbg bpf lb list` to confirm the exact ClusterIP-to-PodIP map entries.'
        ]
      },
      references: [
        { label: 'Cilium eBPF Datapath Architecture Overview', url: 'https://docs.cilium.io/en/stable/network/ebpf/' },
        { label: 'Cilium BPF and XDP Reference Guide', url: 'https://docs.cilium.io/en/stable/bpf/' },
        { label: 'Cilium Socket LoadBalancer & kube-proxy Replacement Docs', url: 'https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 19. cn-cilium-identities-vs-ip-firewalls
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CILIUM_DEEP,
    {
      id: 'cn-cilium-identities-vs-ip-firewalls',
      title: 'Cilium CiliumIdentity Security Caching vs Traditional IP-Based Firewall ACLs',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Cilium', 'CiliumIdentity', 'ipcache', 'NetworkPolicy', 'TOCTOU', 'Zero Trust', 'Envoy L7'],
      reviewDate: '2026-12-17',
      designBrief: 'Replace churning O(N*M) IP-based ACLs and TOCTOU IP-reuse races with deterministic numeric CiliumIdentity caching inside eBPF ipcache/policy maps, control identity-cardinality explosion, and distinguish L3/L4 eBPF enforcement from Envoy L7 proxy redirection.',
      overview: 'Traditional firewalls (`iptables`, Calico IP sets, perimeter NGFWs) bind security rules to **IP addresses**. Inside a dynamic Kubernetes cluster where Pods scale from 5 to 500 replicas per minute and recycle IPs constantly, IP-based ACLs trigger massive rule-sync churn, NGFW dynamic-address-group lag, and dangerous **Time-of-Check to Time-of-Use (TOCTOU) IP-reuse leaks**. Cilium eliminates IP coupling by assigning every equivalent group of Pods a numeric **`CiliumIdentity`** derived from its security labels—evaluating policy in `O(1)` eBPF hash maps (`(src_identity, dst_port, proto)`) regardless of cluster scale.',
      keyConcepts: [
        {
          term: 'Numeric `CiliumIdentity` Allocation & Label Equivalence',
          detail: 'Pods sharing identical security-relevant labels (`k8s:io.kubernetes.pod.namespace=app-payments`, `k8s:app=checkout`, `k8s:tier=api`) share **ONE `CiliumIdentity`** (a `24-bit` integer >= `256`, e.g., `14820`)—even if 500 replicas run across 100 nodes! Adding or deleting 499 replicas adds **ZERO policy rules** in the kernel; only the `ipcache` map (`PodIP -> SecurityID`) updates incrementally.'
        },
        {
          term: 'Built-In Reserved Identities (`1–7`) & `ipcache` / `lxc` Map Lookup',
          detail: 'Cilium reserves IDs `1..255` for special entities: `1` (`host`), `2` (`world` / external outside cluster), `3` (`unmanaged`), `4` (`health`), `5` (`init` during startup before identity resolves), `6` (`remote-node`), and `7` (`kube-apiserver`). In native routing or VXLAN (`24-bit` security ID embedded right inside the VXLAN VNI/header!), receiving nodes inspect `(src_ID, dst_endpoint_policy_map)` directly in eBPF!'
        },
        {
          term: 'Eliminating TOCTOU Stale-IP Races & Rule Explosion',
          detail: 'In IP-based firewalls, if Pod `payment-gw` (`10.244.1.50`) terminates and `dev-test` immediately inherits `10.244.1.50` before every node’s firewall syncs, `dev-test` inherits payment database access for 1–5 seconds! With Cilium, `ipcache` atomically binds `10.244.1.50` -> `dev-test`’s ID on creation while `payment-gw`’s old `lxc` endpoint tears down—preventing stale cross-tenant IP inheritance.'
        },
        {
          term: 'Identity Cardinality Bomb Trap & `labels` Exclusion',
          detail: 'If pods carry unique per-Pod labels (like `pod-name=web-abc12` or `build-timestamp=1734400`) that aren’t filtered out, Cilium mints a brand-new `CiliumIdentity` CRD for **every single Pod**—causing etcd `CiliumIdentity` bloat and exploding policy map entries! Always restrict Pod labels (or configure Cilium `--labels` / `labels` regex exclusions) so only stable service/tier/team labels mint identities.'
        }
      ],
      architectureDetails: [
        'L3/L4 eBPF Enforcement vs L7 Envoy Proxy Redirect (`toFQDNs` & HTTP/gRPC): Pure L3/L4 `CiliumNetworkPolicy` rules evaluate 100% inside kernel eBPF (`cilium_policy_<EP_ID>`) in nanoseconds. Once a policy adds L7 predicates (`rules.http`, `rules.kafka`, `rules.dns`), `bpf_lxc` steers matching flows into the node-local **Cilium Envoy** proxy via `TPROXY`/socket redirect—incurring userspace TLS/HTTP parse latency and requiring strict `matchPattern` DNS allowlisting (`toFQDNs`) alongside `toPorts: 53` DNS inspection.',
        'Cross-Node Identity Propagation (VXLAN/Geneve Inline vs Native Routing `ipcache`): Over VXLAN/Geneve, Cilium stamps the sender’s `24-bit` `CiliumIdentity` directly inside the tunnel encapsulation header, so the destination node knows the exact `src_identity` even before its local `ipcache` finishes syncing! Over Native Routing (`routingMode: native`), there is no outer tunnel header—so destination nodes rely strictly on `cilium_ipcache` (`src_IP -> src_identity`) synced via Kubernetes CRDs (`CiliumEndpoint`) or etcd KVStore.',
        'Preconditions & Operational Risk Warning: Never apply high-cardinality unique labels (`commit-sha`, `uuid`, `pod-ip`) onto Pods without configuring Cilium’s `labels` whitelist/exclusion config—otherwise 10,000 ephemeral cronjobs create 10,000 orphaned `CiliumIdentity` CRDs inside `kube-apiserver` etcd! Also note: adding `toFQDNs` policy rules requires `CiliumNetworkPolicy` egress UDP/TCP 53 `rules.dns` on the SAME Pod, otherwise Cilium’s DNS proxy never intercepts DNS responses to populate FQDN-to-IP caches!',
        'Deterministic Rollback: Keep `CiliumNetworkPolicy` objects in GitOps and verify identity stability (`kubectl get ciliumidentities | wc -l`) before rolling new Pod label schemas. To revert a broken identity or L7 policy immediately, run `kubectl delete cnp <policy-name> -n <ns>` (or switch temporarily to policy audit mode `cilium-dbg endpoint config <id> PolicyAuditMode=Enabled`), restoring L3/L4 kernel forwarding instantaneously.'
      ],
      cliConfigs: [
        {
          title: 'Inspect CiliumIdentity Cache, Endpoint Policy Maps & Exclude High-Cardinality Labels',
          platform: 'Kubernetes + Cilium CLI (Diagnostic & ConfigMap)',
          code: `# 1. Audit total CiliumIdentity count vs Pod count (healthy clusters have far fewer identities than Pods!)
kubectl get ciliumidentities -o custom-columns=ID:.metadata.name,NAMESPACE:.security-labels."k8s:io\.kubernetes\.pod\.namespace",APP:.security-labels."k8s:app" | head -n 25
kubectl get ciliumidentities --no-headers | wc -l

# 2. Verify live Pod IP -> Identity mapping in eBPF ipcache & endpoint policy verdicts
kubectl -n kube-system exec ds/cilium -- cilium-dbg bpf ipcache list | grep -E "10\.244\.|identity=" | head -n 20
kubectl -n kube-system exec ds/cilium -- cilium-dbg endpoint list
kubectl -n kube-system exec ds/cilium -- cilium-dbg bpf policy get <ENDPOINT_ID>

# 3. Filter noisy unique Pod labels in cilium-config (prevents CiliumIdentity explosion in etcd!)
# helm upgrade ... --set extraConfig.labels="k8s:app k8s:tier k8s:io\\.kubernetes\\.pod\\.namespace !k8s:pod-template-hash !k8s:deploy-uuid"`
        },
        {
          title: 'Identity-Based L3/L4 + DNS-Aware FQDN Zero-Trust CiliumNetworkPolicy',
          platform: 'Cilium 1.16+ (CiliumNetworkPolicy YAML)',
          code: `apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: payments-zero-trust-identity
  namespace: app-payments
spec:
  endpointSelector:
    matchLabels:
      app: swift-worker
  ingress:
    - fromEndpoints:
        - matchLabels:
            io.kubernetes.pod.namespace: infra-gateway
            app: api-gateway
      toPorts:
        - ports: [{ port: "8443", protocol: TCP }]
  egress:
    - toEndpoints:
        - matchLabels:
            io.kubernetes.pod.namespace: kube-system
            k8s-app: kube-dns
      toPorts:
        - ports: [{ port: "53", protocol: ANY }]
          rules:
            dns:
              - matchPattern: "*.partner-bank.example"   # Mandatory DNS proxy hook for toFQDNs!
              - matchPattern: "*.svc.cluster.local"
    - toFQDNs:
        - matchName: "api.partner-bank.example"
      toPorts:
        - ports: [{ port: "443", protocol: TCP }]
# Rollback: kubectl delete cnp payments-zero-trust-identity -n app-payments`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get ciliumidentities` maps 40 `swift-worker` replicas to a single numeric ID (e.g. `21409`), `cilium-dbg bpf policy get <id>` displays concise `(identity=10412, dport=8443, ALLOW)` entries rather than 400 IP rules, and `toFQDNs` dynamically learns `api.partner-bank.example` IPs solely through the `rules.dns` eBPF/Envoy DNS proxy.',
      comparisonTable: {
        title: 'IP-Based Firewalls vs Cilium `CiliumIdentity` Security Model',
        headers: ['Architectural Dimension', 'Traditional IP ACL / iptables / NGFW DAG', 'Cilium `CiliumIdentity` + eBPF Maps'],
        rows: [
          ['Rule Growth on Pod Scaling', 'Linear `O(Pods * Peers)` IP rule churn', '`O(1)` (`1` identity shared by 500 identical Pods)'],
          ['IP Recycling Race (TOCTOU)', 'Risk of stale IP inheriting prior Pod permissions', 'Atomic `ipcache` + endpoint teardown prevents stale inheritance'],
          ['Lookup Complexity', 'Sequential rules or large ipset re-syncs', '`O(1)` eBPF hash map `(src_ID, dst_port, proto)`'],
          ['L7 / FQDN Enforcement', 'External NGFW SNI/DNS inspection', 'Inline DNS proxy + node-local Envoy L7 TPROXY on demand']
        ]
      },
      troubleshooting: [
        {
          symptom: 'A `CiliumNetworkPolicy` with `toFQDNs: [{ matchName: "api.partner-bank.example" }]` blocks 100% of HTTPS requests even though DNS `nslookup api.partner-bank.example` succeeds inside the Pod',
          causes: [
            'The egress rule for `kube-dns` (or NodeLocal DNS) omitted `rules.dns` (`matchPattern`), so Cilium never redirected DNS replies through its DNS proxy to map `api.partner-bank.example` -> resolved IPs inside the Pod’s dynamic `toFQDNs` cache!'
          ],
          resolution: [
            'Add `rules.dns: [{ matchPattern: "*" }]` (or scoped domain patterns) inside the UDP/TCP 53 egress rule of the `CiliumNetworkPolicy` and verify `cilium-dbg fqdn cache list` populates resolved IPs.'
          ]
        },
        {
          symptom: '`kube-apiserver` etcd usage spikes and `cilium-agent` policy recalculation lags during CI/CD deployments (`kubectl get ciliumidentities | wc -l` approaches total Pod count)',
          causes: [
            'CI pipelines stamped unique per-Pod/per-deployment labels (`release-timestamp`, `git-sha`, `pod-uid`) directly onto `Pod` templates, breaking label equivalence and forcing Cilium to allocate a unique `CiliumIdentity` per Pod!'
          ],
          resolution: [
            'Move unique build metadata from `Pod.metadata.labels` into `annotations`, or configure Cilium `extraConfig.labels` exclusions (`!k8s:git-sha`), then let `cilium-operator` garbage-collect unused identities.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Cilium prevent Time-of-Check to Time-of-Use (TOCTOU) IP-reuse leaks when Pod A terminates and Pod B immediately receives Pod A’s recycled IP?',
          a: 'In traditional IP firewalls, if Pod B inherits `10.244.2.15` before all nodes flush Pod A’s IP from firewall rules, Pod B temporarily gains Pod A’s permissions. Cilium ties policies strictly to numeric `CiliumIdentity` keys: Pod B’s `veth` initializes with its own `CiliumIdentity` (or `5: init` until resolved), `ipcache` updates `10.244.2.15 -> Pod B ID`, and every node evaluates `(src_ID, dst_port)`—completely blocking stale IP privilege inheritance.',
          difficulty: 'Principal'
        },
        {
          q: 'When running `routingMode: native` instead of VXLAN/Geneve encapsulation, how does a receiving Cilium worker node know the numeric `CiliumIdentity` of an incoming Pod packet?',
          a: 'In VXLAN/Geneve mode, Cilium encodes the `24-bit` source `CiliumIdentity` directly inside the outer tunnel VNI/header so the receiver knows it immediately on wire arrival. In `native` routing mode (unencapsulated IP packets), no extra header carries the identity—so the receiving node resolves `src_IP` to `src_ID` by looking up the source IP in its local synchronized `cilium_ipcache` BPF map.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can adding a unique timestamp or build-hash label to Pod templates silently degrade Cilium cluster scale?',
          a: 'Cilium computes each `CiliumIdentity` from the sorted set of security-relevant labels on a Pod. Including unique per-Pod labels breaks identity sharing across replicas, creating `1` `CiliumIdentity` CRD per Pod in etcd and multiplying `ipcache`/`policy` map churn across every node instead of sharing one identity across hundreds of replicas.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Prove Numeric Identity Sharing & FQDN DNS-Proxy Binding in Cilium',
        objectives: [
          'Verify 3 replicas share 1 `CiliumIdentity` while a unique label splits into a second identity.',
          'Validate `cilium-dbg fqdn cache list` population when `rules.dns` is present vs missing.'
        ],
        steps: [
          'Deploy 3 replicas of `app: worker` and run `kubectl get ciliumidentities` to confirm all 3 share one numeric ID (`cilium-dbg endpoint list`).',
          'Apply `payments-zero-trust-identity` with and without `rules.dns` under port 53, then check `cilium-dbg fqdn cache list` and `curl` behavior.',
          'Clean up the test Deployment and `CiliumNetworkPolicy`.'
        ]
      },
      references: [
        { label: 'Cilium Security Identity & Network Policy Introduction', url: 'https://docs.cilium.io/en/stable/security/policy/intro/' },
        { label: 'Cilium Network Policy & DNS/FQDN Reference', url: 'https://docs.cilium.io/en/stable/security/policy/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 20. cn-cilium-hubble-flow-drop-tshoot
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CILIUM_DEEP,
    {
      id: 'cn-cilium-hubble-flow-drop-tshoot',
      title: 'Hubble Architecture, hubble observe --verdict DROPPED, L7/DNS Visibility & cilium monitor Decoding',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Cilium', 'Hubble', 'hubble observe', 'cilium monitor', 'Drop Reasons', 'DNS Visibility', 'L7'],
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose silent eBPF drops across Kubernetes clusters using Hubble ring buffers, hubble-relay, hubble observe --verdict DROPPED, DNS/HTTP L7 visibility pipelines, and raw cilium-dbg monitor --type drop reason decoding.',
      overview: 'When an eBPF datapath (`bpf_lxc`, `bpf_host`, `bpf_xdp`) drops a packet, standard Linux `tcpdump` or `iptables -j LOG` frequently misses why—either because `tc`/`XDP` dropped the packet before socket delivery or `NetworkPolicy` denied it inside an opaque BPF map lookup! **Hubble** turns Cilium’s kernel eBPF perf/ring buffers into structured, identity-enriched flow telemetry across the entire cluster (`hubble-relay`), exposing exact Pod names, `CiliumIdentity`, `DROPPED` verdicts, DNS `NXDOMAIN`/timeouts, and Envoy L7 HTTP status codes (`hubble observe`)—backed by `cilium-dbg monitor` when node-level raw forensics are required.',
      keyConcepts: [
        {
          term: 'Hubble Architecture (`eBPF Ring Buffer -> cilium-agent -> hubble-relay -> CLI/UI`)',
          detail: 'Inside every node, Cilium eBPF datapath hooks emit zero-copy binary events (`TRACE`, `DROP`, `POLICY_VERDICT`, `DEBUG`) into a kernel **ring buffer** (`cilium_events`). The embedded Hubble server inside `cilium-agent` enriches events with Kubernetes Pod/Service/Identity metadata (held in a configurable in-memory ring buffer, e.g., `4096` events), while **`hubble-relay`** aggregates gRPC streams across ALL cluster nodes for unified `hubble observe` queries.'
        },
        {
          term: '`hubble observe --verdict DROPPED` & Drop-Reason Decoding',
          detail: '`hubble observe --verdict DROPPED` filters instantly to rejected packets across namespaces, printing exact source/dest Pod labels, ports, `DROP_REASON` (`Policy denied`, `Unsupported L3 protocol`, `CT: Map insertion failed`, `FIB lookup failed`, `No tunnel endpoint`, `Invalid source MAC`), and hook direction (`to-endpoint`, `from-overlay`, `to-stack`).'
        },
        {
          term: 'DNS & L7 HTTP/gRPC Visibility (`CiliumNetworkPolicy` / Visibility Annotations)',
          detail: 'Out of the box, Hubble captures L3/L4 flows (`SYN`, `ACK`, `DROPPED`). To inspect DNS query names/rcodes (`--protocol dns`) or HTTP methods/paths/latencies (`--protocol http`), traffic must pass through Cilium’s Envoy/DNS proxy—enabled either by an L7 `CiliumNetworkPolicy` (`rules.dns` / `rules.http`) OR non-blocking **Pod visibility annotations** (`policy.cilium.io/proxy-visibility: "<Egress/53/UDP/DNS>"`) without enforcing allow/deny rules!'
        },
        {
          term: 'Node-Local `cilium-dbg monitor` When `hubble-relay` Is Down',
          detail: 'During control-plane outages or API slowdowns where `hubble-relay` lags, exec directly into a node’s `cilium-agent` and run `cilium-dbg monitor --type drop` or `--related-to <EP_ID>`. It taps the raw `cilium_events` ring buffer directly on that node—also offering `--type l7` and `PolicyAuditMode` debugging (`AUDIT` verdict logs what *would* drop without blocking traffic!).'
        }
      ],
      architectureDetails: [
        'Decoding High-Impact `cilium monitor` / Hubble Drop Codes: `Policy denied` = check `CiliumNetworkPolicy` / K8s `NetworkPolicy` + `cilium-dbg policy trace`; `CT: Map insertion failed` / `CT: No entries` = `cilium_ct4_global` table full (tune `bpf.ctTcpMax`!); `FIB lookup failed` / `No mapping for NAT masq` = missing kernel route (`ip route get`) or broken BGP/node-IP configuration; `Stale or unroutable IP` / `Invalid source IP` = anti-spoofing check failed (`host-routing` / asymmetric Pod IP mismatch); `No tunnel endpoint` = missing `CiliumNode` VTEP entry during VXLAN startup.',
        'Hubble Ring-Buffer Sizing & CPU Overhead Trade-Off: Hubble’s in-memory event ring buffer (`hubble.eventBufferCapacity: 4096` default) overwrites older events in seconds on busy 25G nodes! Raise `eventBufferCapacity` (`65536`) or scrape aggregated **Hubble Prometheus Metrics** (`hubble.metrics.enabled: dns,drop,tcp,flow,httpV2`) into VictoriaMetrics/Prometheus for historical forensics—NEVER enable global L7 HTTP `proxy-visibility` across latency-sensitive high-RPS Pods without sizing Envoy CPU/memory headroom first!',
        'Preconditions & Operational Risk Warning: Adding `policy.cilium.io/proxy-visibility` annotations onto a running Deployment triggers a **Pod recreation** and redirects Pod traffic through the node-local **Cilium Envoy** userspace proxy—adding ~0.3–1 ms latency and breaking mTLS/binary protocols if misapplied to non-HTTP TCP ports! Similarly, avoid `cilium-dbg monitor --type trace` (verbose packet-by-packet debug) continuously in production because high ring-buffer volume triggers lost events (`Lost events` warnings) and agent CPU spikes.',
        'Deterministic Rollback: Remove temporary Pod visibility annotations (`kubectl annotate pod/deploy ... policy.cilium.io/proxy-visibility-`) or revert `CiliumClusterwideNetworkPolicy` L7 rules to restore direct kernel eBPF fastpath without Envoy proxy hops; disable temporary `PolicyAuditMode` via `cilium-dbg endpoint config <id> PolicyAuditMode=Disabled` immediately after triage.'
      ],
      cliConfigs: [
        {
          title: 'Cluster-Wide Hubble Drop, DNS & L7 HTTP/gRPC Triage Commands',
          platform: 'Hubble CLI (hubble-relay gRPC Client, Diagnostic Only)',
          code: `# 1. Follow real-time DROPPED packets for a specific namespace or Pod with exact drop reason
hubble observe --namespace app-payments --verdict DROPPED --follow
hubble observe --pod app-payments/swift-worker --verdict DROPPED --last 50

# 2. Trace DNS queries (NXDOMAIN, ServFail, latency) when DNS visibility/policy is active
hubble observe --namespace app-payments --protocol dns --last 30
hubble observe --namespace app-payments --protocol dns --type l7 --print-raw-filters

# 3. Inspect L7 HTTP errors (5xx/403) & forward/audit verdicts across namespaces
hubble observe --from-namespace infra-gateway --to-namespace app-payments --protocol http --http-status "5.."
hubble observe --verdict AUDIT --last 20`
        },
        {
          title: 'Node-Level cilium-dbg monitor Drop Decoding & Offline Policy Trace Simulation',
          platform: 'Cilium Agent Pod CLI (Diagnostic Only)',
          code: `# 1. Watch real-time drops directly from kernel ring buffer on a specific worker node
kubectl -n kube-system exec ds/cilium -- cilium-dbg monitor --type drop

# 2. Filter monitor exclusively to a failing Pod's Endpoint ID
EP_ID=$(kubectl -n kube-system exec ds/cilium -- cilium-dbg endpoint list | awk '/swift-worker/{print $1; exit}')
kubectl -n kube-system exec ds/cilium -- cilium-dbg monitor --related-to "$EP_ID" --type drop --type policy-verdict

# 3. Dry-run trace which exact policy allows/denies traffic between two Pods (without sending packets!)
kubectl -n kube-system exec ds/cilium -- cilium-dbg policy trace \\
  --src-k8s-pod infra-gateway:api-gateway-0 \\
  --dst-k8s-pod app-payments:swift-worker-0 \\
  --dport 8443/TCP

# 4. Check for lost ring-buffer events or Envoy/CT map exhaustion
kubectl -n kube-system exec ds/cilium -- cilium-dbg metrics list | grep -E "drop_count|errors_warnings|maps_pressure"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `hubble observe --verdict DROPPED` outputs `app-payments/swift-worker:48122 -> app-db/pg-primary:5432 Policy denied DROPPED (Egress)`, pinpointing the exact missing egress rule in 3 seconds; `cilium-dbg policy trace` prints `Final verdict: DENIED` listing the blocking policy UID, while `hubble observe --protocol dns` logs `NXDOMAIN` and query RTT.',
      comparisonTable: {
        title: 'Hubble / `cilium-dbg` Drop Codes & Fast Remediation',
        headers: ['Hubble / Monitor Drop Reason', 'Kernel / eBPF Stage', 'Root Cause', 'Fast Fix'],
        rows: [
          ['`Policy denied`', '`bpf_lxc` policy map', 'Missing allow rule in `NetworkPolicy`/`CNP`', 'Inspect `cilium-dbg policy trace`; add selector rule'],
          ['`CT: Map insertion failed`', 'eBPF conntrack map', '`cilium_ct4_global` table full (`bpf.ctTcpMax`)', 'Raise `bpf.ctTcpMax`/`ctAnyMax`; check conn leak'],
          ['`FIB lookup failed`', '`bpf_host` / `bpf_lxc` fwd', 'Missing kernel route or wrong `PodCIDR` GW', 'Inspect `ip route get <dst>` + BGP/node routes'],
          ['`No tunnel endpoint`', '`bpf_host` encap lookup', 'Missing remote `CiliumNode` VTEP in tunnel map', 'Check `cilium-agent` API sync & `cilium_tunnel_map`'],
          ['`Invalid source IP`', '`bpf_lxc` anti-spoof', 'Pod sent spoofed src IP or DSR/hairpin mismatch', 'Verify `CiliumEndpoint` IP vs Pod `eth0` IP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Running `hubble observe --protocol http` or `--protocol dns` returns zero events even though Pods are actively serving HTTPS/HTTP and DNS traffic',
          causes: [
            'Hubble only inspects L3/L4 packet headers in eBPF by default; L7 HTTP/DNS parsing requires traffic redirection through Cilium’s DNS/Envoy proxy via either an L7 `CiliumNetworkPolicy` or a `policy.cilium.io/proxy-visibility` annotation.'
          ],
          resolution: [
            'Add a scoped L7 `CiliumNetworkPolicy` (e.g., `rules.dns` / `rules.http`) or annotate non-critical Pods with `policy.cilium.io/proxy-visibility: "<Egress/53/UDP/DNS>"` (or enable Hubble DNS/L7 metrics cleanly where latency allows).'
          ]
        },
        {
          symptom: '`hubble observe` shows sporadic `DROPPED` packets with reason `CT: Map insertion failed` during burst load tests even though all `NetworkPolicy` objects allow the ports',
          causes: [
            'Cilium’s eBPF connection-tracking table (`cilium_ct4_global`, default ~524k entries) filled up due to rapid connection churn or unclosed flows, preventing new TCP/UDP connections from creating CT entries.'
          ],
          resolution: [
            'Check `cilium-dbg bpf ct list global | wc -l` and `cilium-dbg metrics list | grep ct_`; raise `bpf.ctTcpMax` / `bpf.ctAnyMax` (or `bpf.ctGlobalMaxEntries`) in Cilium Helm values and trim stale timeouts.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does `hubble observe --protocol http` return empty output on a brand-new Cilium cluster even when `hubble.enabled=true` and Pods are making HTTP requests?',
          a: 'In Cilium’s default eBPF fastpath, packets stay purely inside kernel `tc` hooks (`L3/L4` only)—Cilium never parses HTTP payloads in eBPF for performance and verifier reasons. L7 HTTP or DNS visibility in Hubble only triggers when packets are steered through Cilium’s node-local Envoy/DNS proxy via an L7 `CiliumNetworkPolicy` (`rules.http`/`rules.dns`) or a `policy.cilium.io/proxy-visibility` Pod annotation.',
          difficulty: 'Principal'
        },
        {
          q: 'During an outage where `hubble-relay` or `kube-apiserver` is slow/unreachable, how do you still observe real-time eBPF policy drops on an affected worker node?',
          a: 'Exec directly into the node’s `cilium-agent` DaemonSet Pod (`kubectl -n kube-system exec ds/cilium`) or via node `crictl` and run `cilium-dbg monitor --type drop` (optionally scoped with `--related-to <endpoint_id>`). Because `cilium-dbg monitor` reads the node’s local kernel `cilium_events` ring buffer directly, it bypasses `hubble-relay` and the Kubernetes API completely.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational advantage of Cilium `PolicyAuditMode` over immediately deleting a `CiliumNetworkPolicy` or blindly adding `0.0.0.0/0` permits during troubleshooting?',
          a: 'Enabling `PolicyAuditMode=Enabled` on an endpoint (or via `annotations: policy.cilium.io/audit-mode: "true"`) instructs eBPF to log what *would* have been denied as `AUDIT` verdicts in Hubble (`hubble observe --verdict AUDIT`) while temporarily permitting packets—letting engineers capture every missing dependency in one pass without risking silent cascading failures.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Capture DROPPED Verdicts in Hubble & Decode with cilium-dbg policy trace',
        objectives: [
          'Distinguish `Policy denied` drops in `hubble observe` from connectivity/route drops.',
          'Validate `cilium-dbg policy trace` dry-run verdicts before editing policies.'
        ],
        steps: [
          'In a Cilium kind cluster with Hubble CLI enabled, deploy a `client` and `server` Pod and apply a `CiliumNetworkPolicy` permitting only port `80` (omitting `8080`).',
          'Trigger `curl http://server:8080` from `client` while running `hubble observe --pod default/client --verdict DROPPED` to capture `Policy denied`.',
          'Run `cilium-dbg policy trace` for `dport 8080/TCP`, verify `DENIED`, update the policy to `8080`, and confirm `FORWARDED` verdict cleanly.'
        ]
      },
      references: [
        { label: 'Cilium Hubble Observability Documentation', url: 'https://docs.cilium.io/en/stable/observability/hubble/' },
        { label: 'Cilium Troubleshooting & Drop Monitoring Guide', url: 'https://docs.cilium.io/en/stable/operations/troubleshooting/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 21. cn-cilium-bgp-lbipam-tor-integ
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CILIUM_DEEP,
    {
      id: 'cn-cilium-bgp-lbipam-tor-integ',
      title: 'Cilium BGP Control Plane v2 + LB-IPAM Peering with Arista/Juniper/Cisco ToR Switches',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Cilium', 'BGP Control Plane', 'LB-IPAM', 'CiliumBGPClusterConfig', 'Arista', 'Juniper', 'Cisco NX-OS', 'ECMP'],
      reviewDate: '2026-12-17',
      designBrief: 'Replace MetalLB and legacy BGP v1 policies with Cilium BGP Control Plane v2 CRDs and CiliumLoadBalancerIPPool (LB-IPAM), peering cleanly over eBGP ECMP (with enterprise BFD caveats) with Arista EOS, Juniper Junos, and Cisco NX-OS ToR switches.',
      overview: 'Bare-metal Kubernetes clusters historically stacked MetalLB alongside Calico BIRD or FRR just to advertise `LoadBalancer` VIPs and `PodCIDR`s onto data center fabrics. **Cilium BGP Control Plane v2** (`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig`, `CiliumBGPAdvertisement`—replacing v1 `CiliumBGPPeeringPolicy`) runs an embedded GoBGP router inside `cilium-agent`, pairing natively with **Cilium LB-IPAM (`CiliumLoadBalancerIPPool`)** to allocate external Service VIPs and announce Pod CIDRs + `/32` VIPs directly to Arista EOS, Juniper Junos, and Cisco NX-OS Top-of-Rack switches over eBGP ECMP.',
      keyConcepts: [
        {
          term: 'Cilium BGP Control Plane v2 CRD Architecture (`v2alpha1` vs `v2` GA)',
          detail: 'BGP v2 cleanly decouples topology from policy across three CRDs (introduced as `cilium.io/v2alpha1` in Cilium `1.16` and graduated to stable **`cilium.io/v2`** in Cilium `1.17+`): (1) **`CiliumBGPClusterConfig`** maps node label selectors (`rack=leaf-01`) to a local `asn` (`65101`) and ToR neighbor IPs; (2) **`CiliumBGPPeerConfig`** defines reusable session timers (`holdTimeSeconds: 9`, `keepAliveTimeSeconds: 3`), graceful restart, MD5 secrets (`authSecretRef`), and `families` (`ipv4/unicast`, `ipv6/unicast`) linked to **`CiliumBGPAdvertisement`** selectors (`PodCIDR`, `Service` `LoadBalancerIP` / `ClusterIP`). Note: **upstream OSS Cilium BGP Control Plane (GoBGP) does NOT support native BFD** (native BFD requires Isovalent Enterprise or companion FRR/BIRD)—so OSS deployments tune `holdTimeSeconds`/`keepAliveTimeSeconds` or rely on direct L2 ToR link-down!'
        },
        {
          term: 'Cilium `LB-IPAM` (`CiliumLoadBalancerIPPool`) & Outbound-Only BGP Scope',
          detail: 'LB-IPAM (`cilium.io/v2alpha1`) replaces MetalLB IP allocation natively inside `cilium-operator` via `serviceSelector`, `.0`/`.255` controls (`allowFirstLastIPs: No`), and `io.cilium/lb-ipam-ips` annotations. Crucially: **Cilium BGP Control Plane ONLY advertises routes outbound** to ToR peers and **does NOT program the node Linux kernel routing table or eBPF datapath from received BGP updates**! Inter-node Pod-to-Pod traffic depends on either VXLAN/Geneve overlay (`routingMode: tunnel`) or ToR/Spine underlay routing (`routingMode: native` via the node’s default/underlay route).'
        },
        {
          term: 'ToR eBGP Rack-ASN Design & `externalTrafficPolicy: Local` Conditions',
          detail: 'In enterprise Spine-Leaf fabrics, ToR pairs either use unique per-rack ToR ASNs (`65010`, `65020`) or carefully scoped `allowas-in` while nodes peer 1-hop eBGP with local ToR leaf SVIs (`localASN: 65101`). With `externalTrafficPolicy: Local`, `cilium-agent` checks `EndpointSlice` readiness and advertises `/32` VIPs only from nodes hosting at least one local **Ready** Pod—**subject to convergence & boundary conditions**: (1) BGP `WITHDRAW` propagation (`EndpointSlice -> GoBGP -> ToR/Spine FIB`, typically `hundreds of ms to seconds`) is **never instantaneous** (pair Pod `terminationGracePeriodSeconds`/`preStop` drains longer than ToR BGP convergence); (2) stale routes, ECMP hash polarization, or nodes losing their last local Pod cause `ETP: Local` to drop inbound traffic arriving before ToRs withdraw the path (`no cross-node fallback`); and (3) source-IP preservation applies only across the Kubernetes ingress hop—upstream SNAT proxies (`F5`/NAT gateways) still overwrite client IPs unless `PROXY`/`XFF` is used.'
        },
        {
          term: 'Graceful Restart Realities (Node/Dataplane Crashes) & Prefix Protection',
          detail: 'BGP **Graceful Restart (`restartTimeSeconds: 120`)** ONLY helps during an **`cilium-agent` control-plane restart where Linux kernel/eBPF datapath stays healthy**, keeping ToR ECMP routes intact across restart. It provides **NO zero-packet-loss guarantee** and **prolongs outages (`ECMP blackholing`) during complete node crashes, NIC drops, or eBPF dataplane hangs** until `restartTimeSeconds` or direct L2 link-down triggers! Since **upstream OSS Cilium BGP (GoBGP) lacks native BFD** (`Cilium 1.16` `v2alpha1` / `1.17+` `cilium.io/v2` GA; BFD requires Isovalent Enterprise or companion FRR/BIRD), drain planned upgrades gracefully (`kubectl cordon` + `CiliumBGPAdvertisement` withdrawal or RFC 8326 `graceful-shutdown`) and enforce ToR inbound `prefix-list` + `maximum-routes`.'
        }
      ],
      architectureDetails: [
        'Arista EOS / Cisco NX-OS / Juniper Junos ToR Integration & AS-PATH Reality: Because Cilium BGP Control Plane only advertises outbound prefixes (and does NOT program Linux routing tables on worker nodes), AS-PATH loop drops actually strike on **ToR/Spine BGP speakers**, NOT inside worker GoBGP! For example, if Rack 1 ToR (`ASN 65010`) and Rack 2 ToR reuse the SAME ToR ASN (`65010`) while eBGP-peering via Spines (`65000`), Rack 2 ToR drops Rack 1’s `PodCIDR` updates containing `[65000, 65010]` unless each ToR pair has a unique leaf ASN (`65010` vs `65020`) or `allowas-in` is carefully scoped (or if workers across racks share `65101` and an intermediate leaf re-checks AS-PATH). Configure `maximum-paths 8` (ECMP) on ToRs for line-rate VIP distribution, and remember Linux worker nodes route inter-rack `PodCIDR`s via their default/underlay ToR gateway (or VXLAN/Geneve if `routingMode: tunnel`).',
        'Avoiding the `/32` ClusterIP Leak: In `CiliumBGPAdvertisement`, `advertisementType: Service` defaults to selecting `addresses: [LoadBalancerIP]` ONLY if specified—never advertise `ClusterIP` (`10.96/12`) into corporate WAN/VRF unless intentionally exposing internal Services externally without Ingress/Gateway!',
        'Preconditions & Operational Risk Warning: Never enable `PodCIDR` + `Service` BGP advertisements onto production ToR switches without a strict **inbound ToR prefix-list** allowing ONLY the cluster’s designated `PodCIDR` supernet and `LB-IPAM` VIP pool (`ge 24 le 32`), plus `maximum-routes 500 warning-only` / `1000`. Additionally, enabling `Service` advertisement with `externalTrafficPolicy: Cluster` attracts external traffic across ALL cluster nodes (causing cross-node hop + SNAT unless DSR is enabled); prefer `Local` or `loadBalancer.mode: dsr`!',
        'Deterministic Rollback: Keep `CiliumBGPClusterConfig` and ToR BGP peer shutdown states clean. To withdraw a Kubernetes node or cluster from ToR BGP cleanly without bouncing physical links: apply `kubectl delete ciliumbgpadvertisement <name>` (withdraws routes while keeping BGP TCP up) or `neighbor <node_ip> shutdown` on the ToR switch, allowing alternate racks/nodes to take traffic cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Cilium BGP Control Plane v2 + LB-IPAM Pool YAML (Rack 1 eBGP + Graceful Restart)',
          platform: 'Cilium 1.16 (v2alpha1) / 1.17+ GA (cilium.io/v2 for BGP CRDs; requires bgpControlPlane.enabled=true)',
          code: `# Documentation-verified example (requires live cluster validation for target Cilium minor release).
# API Note: LB-IPAM stays cilium.io/v2alpha1; BGP CRDs graduated from v2alpha1 (1.16) -> cilium.io/v2 (1.17+).
apiVersion: cilium.io/v2alpha1
kind: CiliumLoadBalancerIPPool
metadata:
  name: corp-dmz-vip-pool
spec:
  blocks:
    - cidr: "198.51.100.64/26"
  allowFirstLastIPs: "No"
  serviceSelector:
    matchExpressions:
      - { key: io.kubernetes.service.namespace, operator: In, values: [infra-gateway, app-payments] }
---
apiVersion: cilium.io/v2
kind: CiliumBGPAdvertisement
metadata:
  name: k8s-rack-advertisements
  labels:
    advertise: bgp-v2
spec:
  advertisements:
    - advertisementType: "PodCIDR"
    - advertisementType: "Service"
      service:
        addresses: ["LoadBalancerIP"]
      selector:
        matchExpressions:
          - { key: bgp-export, operator: NotIn, values: ["false"] }
---
apiVersion: cilium.io/v2
kind: CiliumBGPPeerConfig
metadata:
  name: tor-leaf-peer-profile
spec:
  timers:
    holdTimeSeconds: 9
    keepAliveTimeSeconds: 3
  authSecretRef: bgp-tor-md5
  gracefulRestart:
    enabled: true
    restartTimeSeconds: 120   # Helps agent restart ONLY; stale node crashes still blackhole until expiry!
  families:
    - afi: ipv4
      safi: unicast
      advertisements:
        matchLabels:
          advertise: bgp-v2
---
apiVersion: cilium.io/v2
kind: CiliumBGPClusterConfig
metadata:
  name: rack-01-bgp
spec:
  nodeSelector:
    matchLabels:
      topology.kubernetes.io/zone: rack-01
  bgpInstances:
    - name: "instance-65101"
      localASN: 65101
      peers:
        - name: "tor-leaf-01a"
          peerASN: 65010
          peerAddress: "10.10.1.1"
          peerConfigRef: { name: tor-leaf-peer-profile }
        - name: "tor-leaf-01b"
          peerASN: 65010
          peerAddress: "10.10.1.2"
          peerConfigRef: { name: tor-leaf-peer-profile }
# Rollback: kubectl delete ciliumbgpadvertisement k8s-rack-advertisements`
        },
        {
          title: 'Arista EOS / Cisco NX-OS / Juniper Junos ToR Verification & Cilium BGP State CLI',
          platform: 'Cilium CLI + Arista EOS / NX-OS / Junos ToR Reference',
          code: `# 1. Verify Cilium BGP v2 sessions, advertised PodCIDR & /32 LB VIPs on nodes
cilium bgp peers
cilium bgp routes advertised ipv4 unicast
kubectl get ciliumloadbalancerippools

# 2. Arista EOS / Cisco NX-OS ToR switch peer & ECMP verification:
# router bgp 65010
#   maximum-paths 8
#   neighbor K8S-RACK01 peer group
#   neighbor K8S-RACK01 remote-as 65101
#   neighbor K8S-RACK01 graceful-restart
#   neighbor K8S-RACK01 route-map RM-K8S-IN in    ! Strict prefix-list: PodCIDR + 198.51.100.64/26 le 32
#   neighbor K8S-RACK01 maximum-routes 500
# show bgp ipv4 unicast summary
# show ip route 198.51.100.65/32

# 3. Juniper Junos verification:
# show bgp summary | match 65101
# show route 198.51.100.65/32 extensive`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `cilium bgp peers` reports `Established` to both `10.10.1.1` and `10.10.1.2` (`ASN 65010`), `cilium bgp routes advertised` shows each node’s `/24` `PodCIDR` plus `/32` `LoadBalancerIP` prefixes strictly from nodes hosting healthy endpoints (`externalTrafficPolicy: Local`), and the ToR switch installs multi-path ECMP next-hops across all active worker nodes.',
      comparisonTable: {
        title: 'Bare-Metal Kubernetes BGP & VIP Solutions Compared',
        headers: ['Feature', 'MetalLB (BGP Mode)', 'Cilium BGP v1 (`PeeringPolicy`)', 'Cilium BGP v2 + LB-IPAM'],
        rows: [
          ['Controller Pods Needed', 'MetalLB Controller + Speaker DS', 'Embedded in `cilium-agent` (no MetalLB)', 'Embedded in `cilium-agent` + `operator`'],
          ['PodCIDR + LB VIP in 1 Session', 'No (LB VIPs only)', 'Yes', 'Yes (modular CRDs across clusters/racks)'],
          ['Graceful Restart / Per-Peer Timers', 'Limited (FRR/native mode)', 'Basic', 'Full per-peer `CiliumBGPPeerConfig` + MD5/GR (BFD only in Enterprise/companion FRR)'],
          ['`LoadBalancer` IP Pool Selection', 'MetalLB `IPAddressPool`', 'Requires MetalLB or manual IPAM', 'Native `CiliumLoadBalancerIPPool` (`serviceSelector`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rack 1 and Rack 2 workers both show `cilium bgp peers` `Established` (`routingMode: native`), yet Pod-to-Pod traffic between Rack 1 (`10.244.1.0/24`) and Rack 2 (`10.244.2.0/24`) drops across the L3 Spine',
          causes: [
            'Cilium BGP Control Plane only advertises outbound routes and NEVER programs Linux routing tables from received BGP routes—inter-rack Pod routing relies strictly on ToR/Spine underlay routes plus the node’s default gateway!',
            'Rack 2 ToR switches shared the same leaf ASN (`65010`) as Rack 1 ToR (or workers shared `65101` downstream of a re-advertising leaf), so **Rack 2 ToR** rejected Rack 1’s `10.244.1.0/24` update via eBGP AS-PATH loop prevention—OR `ipv4NativeRoutingCIDR` (`10.244.0.0/16`) / host default route was missing/SNAT-masqueraded.'
          ],
          resolution: [
            'Inspect `show ip route 10.244.1.0/24` and `show ip bgp neighbor ... received-routes` **on the Rack 2 ToR switch** (NOT inside worker `cilium-agent`!).',
            'Assign unique per-rack ToR ASNs (`65010` Rack 1, `65020` Rack 2) and unique per-rack worker ASNs (`65101`, `65102`), verify `ipv4NativeRoutingCIDR: 10.244.0.0/16`, and switch to `routingMode: tunnel` (VXLAN/Geneve) if underlay L3 ToRs cannot carry `PodCIDR`s cleanly.'
          ]
        },
        {
          symptom: 'A `LoadBalancer` Service receives `198.51.100.65` from `CiliumLoadBalancerIPPool`, yet ToR switches never learn `198.51.100.65/32` over BGP',
          causes: [
            'Either `CiliumBGPAdvertisement` omitted `advertisementType: Service` (`addresses: ["LoadBalancerIP"]`) / label selector mismatch against `CiliumBGPPeerConfig`, OR `externalTrafficPolicy: Local` is set and zero Ready Pods currently exist on nodes in that BGP cluster config, OR ToR inbound `prefix-list` rejected `/32` (`le 32` missing!).'
          ],
          resolution: [
            'Check `cilium bgp routes advertised ipv4 unicast` on a node hosting a Ready Pod (separating Cilium advertisement vs ToR inbound filter!), verify matching `advertise` labels on `CiliumBGPAdvertisement` & `PeerConfig`, and confirm ToR `prefix-list` allows `ge 32 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does advertising a `/32` `LoadBalancer` VIP via Cilium BGP Control Plane with `externalTrafficPolicy: Local` avoid cross-node hops—and what conditions can still drop packets or alter client IPs?',
          a: 'When `externalTrafficPolicy: Local` is set (`Cilium 1.16 v2alpha1` / `1.17+ v2`), each node’s `cilium-agent` monitors `EndpointSlice` readiness and advertises `VIP/32` only while at least one local **Ready** Pod runs on that node, avoiding cross-node eBPF SNAT hops for directly routed traffic. **Crucial exceptions:** (1) `ETP: Local` does **NOT guarantee zero packet loss or instant cutover**—`EndpointSlice` updates, BGP `WITHDRAW` propagation, and ToR/Spine ECMP convergence take `hundreds of ms to seconds` (new SYNs landing on a draining/empty node during stale-route convergence drop unless `preStop` sleep covers convergence, and hard node/dataplane crashes with Graceful Restart enabled blackhole until `restartTimeSeconds`/link-down because OSS GoBGP lacks BFD); (2) source-IP preservation applies strictly to the Kubernetes ingress step—upstream SNAT proxies (`F5`/NAT gateways) still require `XFF` or `PROXY protocol`.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Cilium BGP Control Plane NOT install remote `PodCIDR` routes into Linux worker node routing tables, and how do inter-rack Pods reach each other?',
          a: 'By design, Cilium’s built-in GoBGP Control Plane ONLY advertises local `PodCIDR` and `Service` prefixes outbound and **does not program the Linux kernel FIB or eBPF datapath with received BGP routes**. In `routingMode: native`, worker nodes forward inter-rack Pod traffic to their local ToR gateway (default route `0.0.0.0/0`), so ToR/Spine switches MUST accept all racks’ `PodCIDR` advertisements (requiring unique per-rack ToR/worker ASNs to avoid eBGP AS-PATH drops on the switches). Alternatively, `routingMode: tunnel` (VXLAN/Geneve) encapsulates Pod traffic between node IPs across any L3 underlay.',
          difficulty: 'Principal'
        },
        {
          q: 'What three CRDs make up Cilium BGP Control Plane v2, and how does `CiliumLoadBalancerIPPool` fit alongside them?',
          a: '`CiliumBGPClusterConfig` selects nodes and defines BGP instance ASNs/neighbors, `CiliumBGPPeerConfig` configures timers/MD5/graceful restart/address families, and `CiliumBGPAdvertisement` specifies what prefixes (`PodCIDR`, `Service LoadBalancerIP`) to announce. `CiliumLoadBalancerIPPool` (LB-IPAM) independently assigns the external VIP onto `Service.status.loadBalancer.ingress`, which BGP v2 then advertises.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Peering Cilium BGP v2 + LB-IPAM with a Containerlab FRR/Arista ToR Router',
        objectives: [
          'Verify `CiliumLoadBalancerIPPool` allocates deterministic `/32` VIPs and `CiliumBGPAdvertisement` pushes them via eBGP.',
          'Observe immediate BGP `/32` route withdrawal when local Pod replicas scale to `0` under `externalTrafficPolicy: Local`.'
        ],
        steps: [
          'In a kind + Containerlab FRR/cEOS ToR lab (`bgpControlPlane.enabled=true`), apply `CiliumLoadBalancerIPPool` (`198.51.100.64/26`) and the BGP v2 CRDs peering with `10.10.1.1`.',
          'Deploy a 1-replica `LoadBalancer` Service (`externalTrafficPolicy: Local`) on `worker-1`, verify `cilium bgp peers` (`Established`), and inspect `show ip route 198.51.100.65/32` on the ToR router.',
          'Scale the Deployment to `0` replicas (or cordon+drain `worker-1`), verify `198.51.100.65/32` withdraws from ToR BGP immediately, then restore.'
        ]
      },
      references: [
        { label: 'Cilium BGP Control Plane Official Documentation', url: 'https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/' },
        { label: 'Cilium LoadBalancer IP Address Management (LB-IPAM)', url: 'https://docs.cilium.io/en/stable/network/lb-ipam/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 22. cn-cilium-native-vs-encap-bbr
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CILIUM_DEEP,
    {
      id: 'cn-cilium-native-vs-encap-bbr',
      title: 'Cilium Native Routing (auto-direct-node-routes / BGP) vs VXLAN/Geneve + Bandwidth Manager EDT & BBR',
      level: 'Principal',
      studyTime: '3h',
      tags: ['Cilium', 'Native Routing', 'VXLAN', 'Geneve', 'EDT', 'Bandwidth Manager', 'BBR', 'MTU'],
      reviewDate: '2026-12-17',
      designBrief: 'Select cleanly between Cilium Native Routing (auto-direct-node-routes on L2 vs BGP across L3 racks) and VXLAN/Geneve overlays, enforce ipv4NativeRoutingCIDR SNAT invariants, and accelerate tail latency via Bandwidth Manager EDT + TCP BBR.',
      overview: 'Choosing between **Cilium Native Routing** (`routingMode: native`) and **VXLAN/Geneve Encapsulation** (`routingMode: tunnel`) dictates packet MTU, underlay BGP dependencies, DSR support, and multi-Gbps throughput. Pair that datapath choice with **Cilium Bandwidth Manager (`EDT` — Earliest Departure Time)** and **TCP BBR**: traditional Kubernetes `bandwidth` CNI shaping (`TBF`/`HTB`) stalls multi-core CPUs behind root qdisc spinlocks and ruins BBR pacing—whereas Cilium replaces `TBF` with lock-free eBPF **EDT timestamps on `fq` qdiscs**, enabling true BBR congestion control across Pods.',
      keyConcepts: [
        {
          term: 'Native Routing (`autoDirectNodeRoutes` vs Underlay BGP) & `ipv4NativeRoutingCIDR`',
          detail: 'In `routingMode: native`, Pod packets exit the host NIC **completely unencapsulated** (`0B` overhead, full `1500B`/`9000B` wire MTU!). If all nodes share ONE flat L2 VLAN, `autoDirectNodeRoutes: true` automatically installs `<remote_podCIDR> via <remote_node_IP>` in Linux FIB. Across L3 routed racks or VPCs, set `autoDirectNodeRoutes: false` and propagate Pod CIDRs via BGP/VPC router! Crucially, **`ipv4NativeRoutingCIDR`** tells Cilium which supernet (`10.244.0.0/16`) routes directly WITHOUT SNAT (`MASQUERADE` applies only outside that CIDR!).'
        },
        {
          term: 'Encapsulation Mode (`VXLAN` `UDP/8472` vs `Geneve` `UDP/6081`)',
          detail: '`tunnelProtocol: vxlan` (or `geneve`) works over ANY IP network without L2 adjacency or ToR BGP Pod-route programming—at the cost of `50B`/`62B+` header overhead (`1450B` inner MTU) and outer UDP checksum offload requirements. Prefer **`Geneve`** over `VXLAN` when running Cilium **DSR (`loadBalancer.mode=dsr`)** across routed hops, because Geneve carries extensible TLV options encoding client source/service metadata cleanly!'
        },
        {
          term: 'Bandwidth Manager **EDT** (Earliest Departure Time) Replacing `TBF`/`HTB`',
          detail: 'Legacy Kubernetes `kubernetes.io/egress-bandwidth` invokes the `bandwidth` meta-plugin (`TBF` token bucket filter), forcing every CPU core onto a single global spinlock and queueing bursts into bufferbloat! Cilium **`bandwidthManager.enabled=true`** attaches `fq` (Fair Queue) qdiscs to physical NICs and computes packet departure timestamps (`skb->tstamp`) directly inside eBPF `bpf_host`—scaling locklessly at `100G+` with minimal bufferbloat.'
        },
        {
          term: 'TCP **BBR** (`enable-bbr: true`) & Kernel `>= 5.18` Crossing-Netns Requirement',
          detail: 'TCP **BBR** paces packets based on bottleneck bandwidth and min-RTT instead of packet loss—dramatically slashing tail latency across lossy WAN/cross-AZ paths. Why does BBR fail without Cilium Bandwidth Manager? Because before kernel `5.18` (and whenever `sk_buff` crosses Pod `veth` into host `eth0`), timestamps/pacing sockets get stripped or clash with `TBF`! Enabling `bandwidthManager.enabled=true` + `bandwidthManager.bbr=true` (kernel `>= 5.18` for BBRv1 across namespaces) preserves Pod pacing cleanly onto `eth0` `fq`!'
        }
      ],
      architectureDetails: [
        'Why `ipv4NativeRoutingCIDR` Misconfiguration Triggers Double-NAT or Blackholes: When `routingMode: native` is enabled alongside `bpf.masquerade=true`, Cilium MUST know the entire cluster `PodCIDR` supernet (`ipv4NativeRoutingCIDR: 10.244.0.0/16`)—if omitted or set narrower than actual multi-pool CIDRs, Cilium SNATs cross-node Pod traffic onto Node IPs (breaking source-IP visibility and `NetworkPolicy`!) OR drops packets lacking a native route.',
        'L2 Hop-Limit Trap of `autoDirectNodeRoutes: true`: `autoDirectNodeRoutes: true` adds kernel routes `10.244.2.0/24 via 10.20.2.15` (direct `via` nexthop). If Node 1 (`10.20.1.10/24`) and Node 2 (`10.20.2.15/24`) sit in DIFFERENT subnets separated by a ToR router, the kernel rejects `via 10.20.2.15` (`Nexthop has invalid gateway`) or ARP fails! Use `autoDirectNodeRoutes: true` ONLY on flat single-subnet clusters; use BGP (`CiliumBGPClusterConfig`) or `routingMode: tunnel` across routed L3 subnets.',
        'Preconditions & Operational Risk Warning: Never toggle `routingMode` (`tunnel` <-> `native`) or enable `bandwidthManager.bbr=true` in-place on an active production node pool without checking: (1) Linux kernel >= `5.18` for BBR (`uname -r`), (2) `sch_fq` and `tcp_bbr` kernel modules loaded (`modprobe tcp_bbr`), (3) AWS/Azure Security Groups or physical ToR firewalls permit unencapsulated `PodCIDR` (native) or `UDP/8472`/`UDP/6081` (tunnel) AND check AWS/Cloud source-dest checks disabled on instances for native routing! Changing `routingMode` mid-flight disrupts live inter-node tunnels.',
        'Deterministic Rollback: Deploy `routingMode` and `bandwidthManager.bbr` changes onto canary node pools via blue/green drain. To revert `bandwidthManager` / `bbr` safely without changing Pod CIDRs, run `helm upgrade cilium ... --reuse-values --set bandwidthManager.bbr=false --set bandwidthManager.enabled=false` and verify `tc qdisc show dev eth0` returns cleanly to default `mq`/`fq_codel`.'
      ],
      cliConfigs: [
        {
          title: 'Cilium Native Routing (BGP/Direct) + EDT Bandwidth Manager & BBR Helm Values',
          platform: 'Cilium 1.16+ (Helm Values + Linux Kernel >= 5.18)',
          code: `# cilium-native-bbr.yaml
routingMode: native
ipv4NativeRoutingCIDR: "10.244.0.0/16"   # Must cover ALL PodCIDRs across the cluster!
autoDirectNodeRoutes: false              # False when nodes span L3 racks (use BGP v2!); True on single flat L2 subnet
bpf:
  masquerade: true
bandwidthManager:
  enabled: true                          # Installs EDT + fq qdisc on physical uplinks (replaces TBF!)
  bbr: true                              # Requires kernel >= 5.18 + tcp_bbr module!

# Verify prerequisites BEFORE applying BBR:
# uname -r
# modprobe tcp_bbr && sysctl net.ipv4.tcp_available_congestion_control
# Rollback BBR safely: helm upgrade cilium cilium/cilium -n kube-system --reuse-values --set bandwidthManager.bbr=false`
        },
        {
          title: 'Verify Native Routes vs VXLAN/Geneve MTU, fq EDT Qdiscs & Active BBR Congestion Sockets',
          platform: 'Linux Node & Cilium Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Inspect Cilium native routing status, tunnel mode & Bandwidth Manager / BBR flags
kubectl -n kube-system exec ds/cilium -- cilium-dbg status | grep -E "Routing|Masquerading|Bandwidth|BBR|MTU"

# 2. Verify kernel fq qdisc attached onto physical uplink & absence of legacy TBF bottleneck
tc -s qdisc show dev eth0 | grep -E "qdisc fq|dropped|overlimits"

# 3. Verify Pod or node TCP sockets actually negotiate BBR pacing cleanly
ss -tinop state established | grep -E "bbr|pacing_rate" | head -n 15

# 4. Inspect PodCIDR direct routes (native mode) vs cilium_vxlan / cilium_geneve tunnel device
ip route show | grep -E "10\.244\.|cilium_"
ip -d link show dev cilium_vxlan 2>/dev/null || ip -d link show dev cilium_geneve 2>/dev/null`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `cilium-dbg status` shows `Routing: Network: Native`, `BandwidthManager: EDT with BPF [BBR] [eth0]`, and `MTU: 1500` (or `9000` jumbo). `tc -s qdisc show dev eth0` confirms `qdisc fq` replacing `TBF`, while `ss -tinop` inside Pod namespaces displays `bbr` congestion control with smooth `pacing_rate` and reduced p99 RTT under cross-AZ congestion.',
      comparisonTable: {
        title: 'Cilium Native Routing vs VXLAN vs Geneve + Bandwidth Manager',
        headers: ['Data Plane Option', 'Header Overhead / Wire MTU', 'Underlay Requirement', 'Best Architecture Fit'],
        rows: [
          ['`native` (`autoDirectNodeRoutes: true`)', '`0B` (`1500B` / `9000B`)', 'Flat single L2 subnet across all nodes', 'Single-rack / flat VPC clusters needing zero encap'],
          ['`native` + BGP v2', '`0B` (`1500B` / `9000B`)', 'L3 ToR BGP peering + `PodCIDR` routes', 'Enterprise multi-rack bare-metal / high-throughput fabrics'],
          ['`tunnel: vxlan` (`UDP/8472`)', '`50B` (`1450B` MTU)', 'IP reachability between Node IPs only', 'Multi-subnet / cloud overlays without ToR BGP changes'],
          ['`tunnel: geneve` (`UDP/6081`)', '`62B+` (`1438B` MTU)', 'IP reachability + Geneve-clean security groups', 'Cross-subnet Cilium **DSR** preserving client IP cleanly']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Enabled `routingMode: native` + `autoDirectNodeRoutes: true` on a cluster spanning two leaf VLANs (`10.20.1.0/24` and `10.20.2.0/24`), and inter-node Pod traffic fails completely with `RTNETLINK answers: Network is unreachable` in `cilium-agent` logs',
          causes: [
            '`autoDirectNodeRoutes` attempts to install `<remote_podCIDR> via <remote_node_IP>` as a direct L2 next-hop—which the Linux kernel rejects when the remote Node IP sits in a different L3 subnet!'
          ],
          resolution: [
            'Disable `autoDirectNodeRoutes: false` and either enable **Cilium BGP Control Plane v2** peering with ToR switches (or cloud VPC route controller) to route `PodCIDR`s across L3 boundaries, or switch to `routingMode: tunnel` (`geneve`/`vxlan`).'
          ]
        },
        {
          symptom: 'Pod egress bandwidth limits (`kubernetes.io/egress-bandwidth: "100M"`) configured with `bandwidthManager.enabled=true` fail to enforce, OR `cilium-agent` refuses to start with `BBR requires kernel >= 5.18`',
          causes: [
            'Either the physical NIC driver uses an incompatible multi-queue/bond structure lacking `fq` attachment, OR the host kernel is `< 5.18` (e.g., 5.4/5.15 LTS) which lacks cross-netns BBR pacing preservation (`bpf_skb_set_tstamp`), OR `tcp_bbr` kernel module wasn’t loaded.'
          ],
          resolution: [
            'Verify `uname -r` (`>= 5.18` for `bbr: true`), load `modprobe tcp_bbr`, confirm `tc qdisc show dev <eth>` runs `fq`, and disable `bandwidthManager.bbr=false` if stuck on older `< 5.18` worker kernels.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Cilium require `bandwidthManager.enabled=true` (`fq` qdisc + eBPF EDT) to make TCP BBR work accurately for Kubernetes Pods, rather than simply setting `sysctl net.ipv4.tcp_congestion_control=bbr`?',
          a: 'BBR depends on kernel socket pacing (`SO_MAX_PACING_RATE` / `skb->tstamp`) enforced by the `fq` (Fair Queue) qdisc on egress. Normally, when a packet leaves a Pod `netns` across `veth` into the host namespace, kernel boundaries/netfilter and legacy `TBF` shaping clear or ignore Pod pacing timestamps! Cilium’s EDT Bandwidth Manager (on kernel `>= 5.18`) preserves `skb->tstamp` across the `veth` boundary straight into the physical NIC’s `fq` qdisc.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks immediately if you deploy `routingMode: native` + `bpf.masquerade=true` on a multi-node cluster while forgetting to set `ipv4NativeRoutingCIDR` to encompass the entire `PodCIDR` supernet?',
          a: 'Cilium uses `ipv4NativeRoutingCIDR` to determine which destination IPs are internal natively-routed cluster traffic (do NOT masquerade) versus external traffic (DO masquerade to Node IP). Omitting or scoping it too narrowly causes Cilium to SNAT Pod-to-Pod cross-node packets to the source Node IP—breaking source-IP visibility and `NetworkPolicy` identity matching!',
          difficulty: 'Principal'
        },
        {
          q: 'When choosing an encapsulation protocol in Cilium `tunnel` mode, why would an architect pick `Geneve` (`UDP/6081`) over `VXLAN` (`UDP/8472`)?',
          a: 'While VXLAN uses fixed `8-byte` headers carrying only the 24-bit VNI (`CiliumIdentity`), Geneve includes variable-length Type-Length-Value (TLV) option headers—allowing Cilium to embed original service VIP/port metadata needed for Direct Server Return (**DSR**) LoadBalancing across encapsulated nodes without extra NAT hops.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare EDT fq Qdisc Pacing & Verify Native Routing CIDR Invariants',
        objectives: [
          'Verify `tc qdisc show` transition to `fq` with `bandwidthManager.enabled=true`.',
          'Confirm `ipv4NativeRoutingCIDR` prevents cross-node Pod SNAT in `tcpdump`.'
        ],
        steps: [
          'In a 2-node Cilium lab (`routingMode: native`, `ipv4NativeRoutingCIDR: 10.244.0.0/16`, `bandwidthManager.enabled: true`), inspect `tc -s qdisc show dev eth0` on a worker node.',
          'Apply `kubernetes.io/egress-bandwidth: "50M"` annotation to a Pod, run `iperf3` to a Pod on node 2, and observe `tcpdump` on `eth0` confirming un-SNATed `src 10.244.1.x -> dst 10.244.2.y` at steady 50 Mbps with zero `TBF` drops.',
          'Test `cilium-dbg bpf nat list` to verify internal Pod-to-Pod traffic stayed un-NATed.'
        ]
      },
      references: [
        { label: 'Cilium Bandwidth Manager & BBR Official Guide', url: 'https://docs.cilium.io/en/stable/network/kubernetes/bandwidth-manager/' },
        { label: 'Cilium Routing Concepts (Native vs Encapsulation)', url: 'https://docs.cilium.io/en/stable/network/concepts/routing/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 23. cn-calico-bgp-rr-typha-ipam
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CALICO_E2E,
    {
      id: 'cn-calico-bgp-rr-typha-ipam',
      title: 'Calico BIRD BGP Scaling, Route Reflector Clusters, Typha Fan-Out & IPPool Block Borrowing',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Calico', 'BIRD', 'BGP Route Reflector', 'Typha', 'IPAM', 'IPPool', 'strictAffinity', 'calicoctl'],
      reviewDate: '2026-12-17',
      designBrief: 'Scale Project Calico past 100+ nodes cleanly by replacing N*(N-1)/2 BIRD full-mesh with redundant Route Reflector clusters, deploying Typha fan-out to protect kube-apiserver/etcd, and managing IPPool blockSize/strictAffinity to prevent ToR /32 route bloat.',
      overview: 'Out of the box, Project Calico runs a full-mesh iBGP topology (`nodeToNodeMeshEnabled: true`) via **BIRD** inside every `calico-node` Pod and connects every node’s **Felix** agent directly to `kube-apiserver`. Past ~50–100 nodes, two scaling walls hit simultaneously: (1) BGP sessions explode at $N(N-1)/2$ (`49,500` TCP connections at 1,000 nodes!), and (2) `kube-apiserver` / `etcd` chokes under hundreds of redundant `Felix` watch streams! Replacing full mesh with redundant **BGP Route Reflectors**, deploying **Typha** fan-out proxies (`1` Typha per `~100–200` nodes), and enforcing Calico **IPAM `blockSize`/`strictAffinity`** keeps multi-thousand-node Calico fabrics fast and deterministic.',
      keyConcepts: [
        {
          term: 'BIRD Full-Mesh Scaling Wall ($N(N-1)/2$) & Route Reflector (`routeReflectorClusterID`)',
          detail: 'In default `nodeToNodeMeshEnabled: true`, `100` nodes open `4,950` iBGP sessions; `500` nodes open `124,750`! Turning off `nodeToNodeMeshEnabled: false` and designating 2–3 nodes per AZ/failure domain with `spec.bgp.routeReflectorClusterID: 244.0.0.1` + matching label (`route-reflector: "true"`) collapses sessions to `O(N * RR_count)`. Use the **same `clusterID`** across redundant RRs inside a cluster (or distinct cluster IDs per tier) so loop prevention (`CLUSTER_LIST` / `ORIGINATOR_ID`) functions properly while avoiding single points of failure!'
        },
        {
          term: 'Calico **Typha** Fan-Out Proxy (`felix -> typha -> kube-apiserver`)',
          detail: 'Every `calico-node` Pod runs `Felix` watching `Pods`, `Nodes`, `Endpoints`, and `NetworkPolicies`. Above `50` nodes, `N` concurrent API watches amplify every Pod rollout `N` times onto `etcd`! **Typha** (`calico-typha` Deployment, minimum `3` replicas for HA) maintains ONE watch stream per Typha to `kube-apiserver`, deduplicates/compresses events, and fans updates out to `~100–200` `Felix` clients per Typha Pod—slashing API server CPU by `>80%`!'
        },
        {
          term: 'Calico IPAM `IPPool` `blockSize` (`/26`) & `strictAffinity` Borrowing Trade-Off',
          detail: 'Calico slices an `IPPool` (`10.244.0.0/16`) into small **`blockSize: 26`** (`64` IPs) blocks assigned dynamically as `IPAMBlock` affinities to nodes. By default (`strictAffinity: false`), if a node fills its `/26`, it **borrows individual `/32` IPs** from another node’s block—maximizing IP packing while injecting `/32` host routes into BIRD and ToR BGP tables! Setting **`strictAffinity: true`** forbids borrowing (forcing nodes to claim full new `/26` blocks or stay cleanly aggregated)—protecting ToR FIB capacity!'
        },
        {
          term: 'Per-Node `confd` + `bird` / `bird6` Rendering Pipeline',
          detail: 'Inside every `calico-node` container, `confd` watches `BGPConfiguration`, `BGPPeer`, and `IPAMBlock` objects, dynamically generating `/etc/calico/confd/config/bird.cfg` and signaling `bird` to update BGP peers and Linux kernel routes (`proto bird`) without restarting `calico-node`.'
        }
      ],
      architectureDetails: [
        'Safe Migration Order (`Full Mesh -> Route Reflectors -> Disable Mesh`): NEVER set `nodeToNodeMeshEnabled: false` BEFORE deploying and verifying `Established` BGP sessions on ALL nodes toward your new Route Reflectors! Correct zero-downtime sequence: (1) Annotate 3 dedicated nodes across separate racks/AZs with `routeReflectorClusterID` and label `route-reflector=true`; (2) Apply `BGPPeer` label-selector peering all nodes (`!has(route-reflector)`) to `route-reflector == "true"` AND peering RRs to each other (`route-reflector == "true"`); (3) Confirm `calicoctl node status` shows all RR sessions `Established`; (4) Flip `nodeToNodeMeshEnabled: false`.',
        'Typha HA & `nodeToNode` Reconnect Storm Protection: Always run at least `3` `calico-typha` replicas across distinct zones with `PodDisruptionBudget` (`minAvailable: 2`) and `TYPHA_MAXCONNECTIONSLOWERLIMIT` tuned cleanly; if all Typha replicas vanish simultaneously, `Felix` disconnects and waits for Typha recovery (halting new policy/endpoint syncs—existing datapath keeps working until restart!).',
        'Preconditions & Operational Risk Warning: Designating worker nodes carrying heavy user workloads as Route Reflectors risks BGP hold-timer flaps (`90s`) if noisy-neighbor pods starve node CPU! Isolate Route Reflectors onto dedicated infrastructure/control-plane nodes or give `calico-node` guaranteed QoS CPU requests. Furthermore, changing `blockSize` on an existing `IPPool` is unsupported in-place—create a new `IPPool` (`disabled: true` on the old pool so new Pods migrate smoothly) rather than deleting an active `IPPool`!',
        'Deterministic Rollback: Keep pre-change `BGPConfiguration` and `BGPPeer` YAML exported (`calicoctl get bgpconfig,bgppeer -o yaml > bgp-pre.yaml`). If Route Reflector convergence stalls after disabling full-mesh, immediately restore `nodeToNodeMeshEnabled: true` (`calicoctl apply -f bgp-pre.yaml`), re-establishing direct node-to-node BIRD sessions within seconds while keeping existing routes active.'
      ],
      cliConfigs: [
        {
          title: 'Calico BGP Route Reflector Cluster, Mesh Disable & Strict IPPool Configuration',
          platform: 'Project Calico v3 CRD (calicoctl apply -f)',
          code: `# 1. Patch 3 dedicated nodes as Route Reflectors across failure domains:
# calicoctl patch node rr-node-01 -p '{"metadata":{"labels":{"route-reflector":"true"}},"spec":{"bgp":{"routeReflectorClusterID":"244.0.0.1"}}}'

# 2. Peer all non-RR nodes -> RRs, and mesh RRs <-> RRs
apiVersion: projectcalico.org/v3
kind: BGPPeer
metadata:
  name: peer-to-route-reflectors
spec:
  nodeSelector: "!has(route-reflector)"
  peerSelector: "route-reflector == 'true'"
---
apiVersion: projectcalico.org/v3
kind: BGPPeer
metadata:
  name: rr-full-mesh
spec:
  nodeSelector: "route-reflector == 'true'"
  peerSelector: "route-reflector == 'true'"
---
# 3. Disable N*(N-1)/2 full mesh ONLY AFTER step 2 sessions read Established!
apiVersion: projectcalico.org/v3
kind: BGPConfiguration
metadata:
  name: default
spec:
  logSeverityScreen: Info
  nodeToNodeMeshEnabled: false
  asNumber: 65200
---
# 4. IPPool with /26 blocks and strictAffinity: true (prevents /32 borrowing route bloat on ToRs!)
apiVersion: projectcalico.org/v3
kind: IPPool
metadata:
  name: prod-pod-pool
spec:
  cidr: 10.244.0.0/16
  blockSize: 26
  ipipMode: CrossSubnet
  natOutgoing: true
  strictAffinity: true
# Rollback: set nodeToNodeMeshEnabled: true in BGPConfiguration default`
        },
        {
          title: 'Audit BIRD Sessions, Typha Connections & IPAM Block Affinities/Borrowing',
          platform: 'calicoctl & Kubernetes Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Check BIRD BGP peer table & routes on a node (requires node exec or calicoctl-node)
kubectl exec -n calico-system ds/calico-node -c calico-node -- calicoctl node status

# 2. Inspect IPAM utilization, per-node /26 block affinities & borrowed /32 leaks
calicoctl ipam show --show-blocks
calicoctl ipam check --show-problem-ips

# 3. Verify Typha replica distribution & active Felix client counts
kubectl -n calico-system get pods -l k8s-app=calico-typha -o wide
kubectl -n calico-system logs -l k8s-app=calico-typha --tail=30 | grep -iE "client|connection|error"

# 4. Inspect kernel BIRD-installed Pod routes vs borrowed /32 host routes
ip route show proto bird | head -n 25`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `calicoctl node status` on worker nodes shows `2–3` `Established` iBGP sessions exclusively toward `rr-node-01/02/03` (`Node-to-Node Mesh: Disabled`), `ip route show proto bird` lists clean `/26` block routes without scattered `/32` borrowed IPs (`strictAffinity: true`), and `calico-typha` logs show balanced Felix client counts (~100 per Typha Pod) keeping `kube-apiserver` watch CPU flat.',
      comparisonTable: {
        title: 'Calico Control-Plane & IPAM Scaling Architecture Choices',
        headers: ['Component / Setting', 'Small Cluster (<50 Nodes)', 'Large Enterprise Cluster (100–3,000+ Nodes)', 'Primary Risk if Untuned'],
        rows: [
          ['BGP Topology', '`nodeToNodeMeshEnabled: true`', '`false` + 3-node RR cluster (`routeReflectorClusterID`)', '$N(N-1)/2$ TCP/BIRD CPU meltdown'],
          ['Datastore Fan-Out', 'Direct `Felix -> API Server`', '3+ `calico-typha` replicas (`1:150` ratio)', '`kube-apiserver` / `etcd` OOM & watch lag'],
          ['IPAM `strictAffinity`', '`false` (borrowing allowed)', '`true` (strict `/26` block per node)', 'Thousands of `/32` host routes exhaust ToR FIB'],
          ['`blockSize`', '`/26` (`64` IPs/block)', '`/25` or `/26` tuned to `maxPods`', 'Too big (`/23`) wastes space; `/28` triggers block churn']
        ]
      },
      troubleshooting: [
        {
          symptom: 'An engineer sets `nodeToNodeMeshEnabled: false` to fix high BIRD CPU on a 200-node cluster, and inter-node Pod traffic immediately blackholes across the whole cluster',
          causes: [
            '`BGPPeer` resources peering nodes with the Route Reflectors (or `routeReflectorClusterID` on the RR `Node` objects) had not been created or verified `Established` BEFORE disabling the full mesh!'
          ],
          resolution: [
            'Immediately revert `nodeToNodeMeshEnabled: true` in `BGPConfiguration` `default` to restore connectivity, deploy and verify `rr-full-mesh` + `peer-to-route-reflectors` show `Established` in `calicoctl node status`, and only then disable mesh.'
          ]
        },
        {
          symptom: 'ToR switches peered with Calico trigger `BGP max-prefix` alarms even though only 120 nodes exist (`120` `/26` blocks expected, yet ToR receives `1,800` routes)',
          causes: [
            '`IPPool` ran with `strictAffinity: false` while dense nodes exhausted single `/26` blocks and borrowed individual `/32` IPs across other nodes’ blocks—advertising hundreds of `/32` host routes over BGP!'
          ],
          resolution: [
            'Inspect `calicoctl ipam show --show-blocks` for `borrowed` counts; enable `strictAffinity: true` on the `IPPool` (and/or use an adequately sized `blockSize` for node `maxPods`), plus configure ToR BGP route summarization/prefix filters.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Calico deploy **Typha** between `Felix` and the Kubernetes API server past ~50–100 nodes even when BGP Route Reflectors are already configured?',
          a: 'BGP Route Reflectors only scale the **routing** control plane (`BIRD` PodCIDR exchange). Every `calico-node` still runs `Felix` watching Kubernetes `Pods`, `Endpoints`, and `NetworkPolicies`—at 500 nodes, 500 independent `Felix` watches hammer `kube-apiserver` and `etcd` during every Pod roll. Typha holds a single shared watch per Typha Pod, caches/deduplicates state, and fans deltas out to hundreds of `Felix` agents.',
          difficulty: 'Principal'
        },
        {
          q: 'In Calico Route Reflector design, when should two Route Reflectors share the **same** `routeReflectorClusterID` versus having **different** cluster IDs?',
          a: 'Redundant Route Reflectors serving the **exact same cluster/rack tier** should share the same `routeReflectorClusterID` (`244.0.0.1`): each RR discards routes received from its peer RR bearing its own `CLUSTER_ID`, saving duplicate memory while clients remain peered to both RRs for HA. Use **distinct** `clusterID`s only in hierarchical multi-tier RR designs where Tier-1 RRs must reflect routes down to Tier-2 RRs.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational trade-off between `strictAffinity: false` and `strictAffinity: true` on a Calico `IPPool`?',
          a: '`strictAffinity: false` lets a full node borrow spare `/32` IPs from remote nodes’ `/26` blocks so IP space isn’t stranded—at the cost of injecting `/32` host routes into BGP (`ip route show proto bird`) that bloat ToR FIBs. `strictAffinity: true` forces nodes to use only whole blocks they own, keeping routing tables clean at `/26` granularity while requiring extra spare blocks in the supernet.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Migrate Calico BIRD Mesh to Route Reflectors Safely & Audit IPAM Blocks',
        objectives: [
          'Execute the safe zero-downtime sequence (`RR labels -> BGPPeer -> verify Established -> disable mesh`).',
          'Inspect `calicoctl ipam show --show-blocks` and `ip route show proto bird`.'
        ],
        steps: [
          'In a 3+ node kind/VM lab running Calico, observe `calicoctl node status` showing `N-1` `node-to-node mesh` peers.',
          'Label `node-1` and `node-2` as Route Reflectors (`routeReflectorClusterID: 244.0.0.1`), apply the two `BGPPeer` selectors, and confirm `calicoctl node status` shows RR peers `Established`.',
          'Flip `nodeToNodeMeshEnabled: false`, confirm Pod-to-Pod pings across nodes continue with zero drop, and run `calicoctl ipam show --show-blocks`.'
        ]
      },
      references: [
        { label: 'Project Calico Typha Scaling Guide', url: 'https://docs.tigera.io/calico/latest/operations/typha' },
        { label: 'Project Calico BGP Configuration & Route Reflectors Docs', url: 'https://docs.tigera.io/calico/latest/networking/configuring/bgp' },
        { label: 'Project Calico IPAM Concepts & Configuration', url: 'https://docs.tigera.io/calico/latest/networking/ipam' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 24. cn-calico-ipip-vxlan-policy-tshoot
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CALICO_E2E,
    {
      id: 'cn-calico-ipip-vxlan-policy-tshoot',
      title: 'Calico CrossSubnet IPIP vs VXLAN, Checksum Offload Bugs, tunl0/vxlan.calico MTU & calicoctl Triage',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['Calico', 'IPIP', 'VXLAN', 'CrossSubnet', 'tunl0', 'vxlan.calico', 'Checksum Offload', 'calicoctl', 'MTU'],
      reviewDate: '2026-12-17',
      designBrief: 'Select between Calico CrossSubnet IPIP (20B overhead) and VXLAN (50B overhead) across cloud/on-prem constraints, fix Linux NIC tx-udp_tnl-segmentation checksum offload drops, align tunl0/vxlan.calico MTUs, and triage Felix policies with calicoctl.',
      overview: 'When worker nodes span L3 subnets without ToR BGP Pod routing (such as AWS cross-AZ VPCs, Azure VNets, or multi-VLAN racks), Calico switches to **overlay encapsulation (`IPIP` vs `VXLAN`)**—ideally in **`CrossSubnet` mode** so same-subnet nodes still forward natively at full speed! Yet three subtle infrastructure traps trigger silent production blackholes in Calico overlays: (1) **Azure / strict firewalls dropping IP Protocol 4 (`IPIP`)**, (2) **NIC driver VXLAN/IPIP checksum offload bugs** (`tx-checksum-ip-generic` / `tx-udp_tnl-segmentation`) silently dropping frames at peer RX, and (3) **`tunl0` (`1480B`) / `vxlan.calico` (`1450B`) MTU mismatches** against Pod `eth0` interfaces.',
      keyConcepts: [
        {
          term: '`CrossSubnet` Mode (`IPIP` vs `VXLAN`) Mechanics',
          detail: 'Setting `ipipMode: Always` or `vxlanMode: Always` tunnels 100% of inter-node traffic unnecessarily even between nodes on the same rack VLAN! **`CrossSubnet`** checks the remote Node’s primary subnet: same-subnet nodes exchange Pod traffic **unencapsulated directly out `eth0`** (`0B` overhead), while cross-subnet / cross-AZ flows route automatically via **`tunl0`** (`IPIP`, IP Protocol `4`, `20B` outer IP header) or **`vxlan.calico`** (`VXLAN`, `UDP/4789`, `50B` header).'
        },
        {
          term: '`IPIP` (Proto 4) vs `VXLAN` (`UDP/4789`) Cloud & Security Constraints',
          detail: '`IPIP` (`20B` overhead -> `1480B` MTU on `1500B` underlay) is lighter than `VXLAN` (`50B` -> `1450B`), **HOWEVER**: Microsoft Azure VNets drop IP Protocol `4` (`IPIP`) completely, and AWS Security Groups require explicit custom protocol `4` permits (whereas `UDP/4789` works smoothly!). In addition, `VXLAN` bypasses BGP completely (Calico Felix programs VXLAN FDB/ARP entries directly without `BIRD`), making `vxlanMode: CrossSubnet` the safest cross-cloud default.'
        },
        {
          term: 'NIC Checksum Offload Bugs (`tx-udp_tnl-segmentation` / `rx-checksum`)',
          detail: 'Certain older Linux kernels and NIC drivers (`ixgbe`, `i40e`, `mlx5`, `vmxnet3`, `virtio_net`) miscompute inner/outer checksums or TSO segmentation on VXLAN/IPIP packets—causing `tcpdump` on the sender to show outgoing packets while the receiver silently drops them with `InCsumErrors` (`nstat -az`) or bad-checksum drops! Mitigation: verify `ethtool -k` (`tx-udp_tnl-segmentation`, `tx-udp_tnl-csum-segmentation`) and disable buggy tunnel offload or apply Calico `FelixConfiguration` `FeatureDetectOverride: ChecksumOffloadBroken=true`.'
        },
        {
          term: 'MTU Alignment (`veth_mtu` / `Installation` `mtu`) & `calicoctl` Policy Logging',
          detail: 'Calico auto-detects interface MTU or enforces explicit `FELIX_VXLANMTU` / `veth_mtu` (`1450` for VXLAN on `1500`, `1480` for IPIP on `1500`, `8950` on `9000` jumbo). Notice: an existing Pod created BEFORE an MTU update keeps its old `eth0` MTU (`1500`) until restarted—triggering PMTUD blackholes exclusively on older Pods! For policy triage, temporarily add a `Log` rule above `Deny` in `NetworkPolicy`/`GlobalNetworkPolicy` so Felix emits exact syslog hits (`calico-packet: ...`) alongside `calicoctl` validation.'
        }
      ],
      architectureDetails: [
        'Packet Inspection Across `tunl0` vs `vxlan.calico`: On `IPIP` nodes, `ip route show` shows `<remote_block> via <remote_node_IP> dev tunl0 onlink`, and `tcpdump -ni eth0 proto 4` captures outer IP-in-IP headers (`src Node1 -> dst Node2`, inner `Pod1 -> Pod2`). On `VXLAN` nodes, `ip route` points via `dev vxlan.calico onlink` with `bridge fdb show dev vxlan.calico` mapping remote VTEP MACs, visible via `tcpdump -ni eth0 udp port 4789`. Also remember `rp_filter`: **`tunl0`** and **`eth0`** MUST NOT run strict `rp_filter=1` (Calico `Felix` enforces `AllowIPIPPacketsFromWorkloads` / `sysctl` `rp_filter` checks—remember the `max(conf.all, conf.<iface>)` kernel rule!).',
        'Why Switching `Always -> CrossSubnet` Saves 30% CPU on Single-Subnet Clusters: Under `vxlanMode: Always`, every Pod-to-Pod packet crosses `veth` -> kernel IP stack -> `vxlan.calico` encap -> `eth0` (disabling native NIC RSS inner-flow distribution on older NICs!). Switching to `CrossSubnet` removes encap on same-VLAN traffic while retaining full security policies.',
        'Preconditions & Operational Risk Warning: Switching an active `IPPool` from `ipipMode` to `vxlanMode` (or changing `mtu` from `1500` to `1450`) disrupts active cross-node TCP sessions briefly while `Felix` tears down `tunl0` routes and programs `vxlan.calico` FDB entries—AND running Pods keep their old `veth` MTU until recycled via rolling restart! Also test `ethtool -K eth0 tx-udp_tnl-segmentation off` ONLY inside a maintenance window, as `ethtool -K` triggers brief carrier/queue resets on select drivers.',
        'Deterministic Rollback: Export current `IPPool` and `FelixConfiguration` (`calicoctl get ippool,felixconfiguration -o yaml > calico-pre.yaml`) prior to mode or offload edits. To revert an encapsulation change immediately, re-apply `calico-pre.yaml` (`calicoctl apply -f calico-pre.yaml`) and confirm `ip route show` stabilizes on the prior tunnel interface (`tunl0` or `vxlan.calico`).'
      ],
      cliConfigs: [
        {
          title: 'Configure CrossSubnet VXLAN IPPool, Explicit MTU & Disable Broken Checksum Offload',
          platform: 'Project Calico v3 CRDs (calicoctl / Tigera Operator)',
          code: `# 1. Switch IPPool cleanly to CrossSubnet VXLAN (cloud/firewall friendly UDP/4789)
apiVersion: projectcalico.org/v3
kind: IPPool
metadata:
  name: default-ipv4-ippool
spec:
  cidr: 10.244.0.0/16
  blockSize: 26
  ipipMode: Never
  vxlanMode: CrossSubnet         # Native L2 within same subnet; UDP/4789 VXLAN across L3 subnets!
  natOutgoing: true
---
# 2. Enforce 1450B MTU explicitly & enable Calico checksum offload workaround if NIC drops VXLAN
apiVersion: projectcalico.org/v3
kind: FelixConfiguration
metadata:
  name: default
spec:
  vxlanMTU: 1450
  ipipMTU: 1480
  bpfEnabled: false
  featureDetectOverride: "ChecksumOffloadBroken=true"   # Use ONLY if ethtool/nstat proves NIC tnl-csum bug!
# Rollback: calicoctl apply -f calico-pre.yaml`
        },
        {
          title: 'Diagnose IPIP/VXLAN Encap Drops, NIC Tunnel Checksum Errors & Felix Policy Hits',
          platform: 'Linux Worker Node & calicoctl Diagnostic CLI (Diagnostic Only)',
          code: `# 1. Inspect active Pod routes (native eth0 vs tunl0 vs vxlan.calico) & tunnel MTUs
ip route show | grep -E "tunl0|vxlan\.calico|cali" | head -n 25
ip link show dev tunl0 2>/dev/null; ip link show dev vxlan.calico 2>/dev/null
kubectl exec <any-app-pod> -- ip link show eth0   # Confirm Pod MTU matches 1450/1480!

# 2. Check NIC tunnel checksum/TSO offloads & kernel checksum error MIBs!
ethtool -k eth0 | grep -E "udp_tnl|tx-checksumming|rx-checksumming"
nstat -az IpInHdrErrors UdpInErrors UdpIgnoredMulti TcpExtTCPChecksumDrops 2>/dev/null || nstat -az UdpInErrors

# 3. Capture live encapsulated frames on underlay eth0 (IPIP proto 4 OR VXLAN UDP/4789)
# tcpdump -ni eth0 -c 10 "proto 4 or udp port 4789" -vv

# 4. Inspect Calico policies & temporary Felix iptables Log hits
calicoctl get networkpolicy,globalnetworkpolicy -A -o wide
# dmesg -T | grep "calico-packet"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Before fix, `ip link show` reveals Pod `eth0` at `mtu 1500` over a `vxlan.calico` `mtu 1450` link (or `nstat` increments `UdpInErrors` from broken NIC `tx-udp_tnl-csum-segmentation`). After aligning `vxlanMTU: 1450`, restarting stale Pods, and setting `ChecksumOffloadBroken=true` (or fixing NIC offload), `ping -M do -s 1422` across subnets succeeds with `0%` loss and `UdpInErrors` stays frozen.',
      comparisonTable: {
        title: 'Calico Encapsulation Modes Compared',
        headers: ['Mode', 'Wire Protocol / Port', 'Overhead / `1500B` Pod MTU', 'Needs BIRD BGP?', 'Cloud / Driver Caveat'],
        rows: [
          ['`ipipMode: Always`', 'IP Protocol `4` (`tunl0`)', '`20B` / `1480B`', 'Yes (BIRD)', 'Blocked on Azure; needs `proto 4` in AWS SGs'],
          ['`ipipMode: CrossSubnet`', 'Native intra-L2; Proto `4` L3', '`0B` L2 / `20B` (`1480B` safe)', 'Yes (BIRD)', 'Great for on-prem multi-rack; blocked on Azure'],
          ['`vxlanMode: CrossSubnet`', 'Native intra-L2; `UDP/4789`', '`0B` L2 / `50B` (`1450B` safe)', 'No (Felix FDB)', 'Best cross-cloud default; watch `tx-udp_tnl` offload bugs'],
          ['`Never` (Pure BGP Native)', 'Raw IP (`eth0`)', '`0B` / `1500B` (or `9000B`)', 'Yes + ToR BGP', 'Highest speed; ToR fabric must learn all Pod CIDRs']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Deployed Calico in `ipipMode: Always` on Microsoft Azure VMs (or strict AWS Security Groups): Pods on the SAME worker node talk cleanly, yet cross-node Pod pings fail 100%',
          causes: [
            'Microsoft Azure’s SDN fabric drops non-TCP/UDP/ICMP protocols including IP Protocol `4` (`IPIP`), OR AWS Security Groups only allowed TCP/UDP/ICMP and blocked Protocol `4` between nodes!'
          ],
          resolution: [
            'Switch the Calico `IPPool` to `vxlanMode: Always` (or `CrossSubnet` on multi-subnet) over `UDP/4789`, permit `UDP/4789` between node Security Groups/NSGs, and align Pod MTU to `1450`.'
          ]
        },
        {
          symptom: 'Cross-node VXLAN TCP connections complete 3-way handshakes (`SYN`/`SYN-ACK`), yet large HTTP responses hang while `tcpdump -ni eth0 udp port 4789` shows VXLAN frames leaving Node A and arriving on Node B NIC',
          causes: [
            'Two possibilities: (1) NIC VXLAN checksum offload (`tx-udp_tnl-csum-segmentation`) corrupted outer/inner UDP checksums (check `nstat -az UdpInErrors`), OR (2) Pod `eth0` MTU stayed at `1500B` over `vxlan.calico` `1450B` with ICMP Type 3 Code 4 blocked!'
          ],
          resolution: [
            'Test `ping -M do -s 1422` vs `-s 1472` across Pods and inspect `nstat -az UdpInErrors`; roll Pods to apply `vxlanMTU: 1450` and set `ChecksumOffloadBroken=true` (or disable `tx-udp_tnl-segmentation` via `ethtool -K`) if checksum errors climb.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does changing `vxlanMTU` from `1500` to `1450` in Calico `FelixConfiguration` fix brand-new Pods while leaving already-running Pods suffering large-packet TCP hangs?',
          a: 'Calico programs the `veth` interface MTU inside each Pod’s network namespace (`eth0`) ONLY once when the CNI `ADD` plugin creates the Pod sandbox! Updating `vxlanMTU` in `FelixConfiguration` updates `vxlan.calico` immediately, but pre-existing Pods retain `eth0 mtu 1500` and advertise `MSS 1460` until drained and recreated.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does `tcpdump -ni eth0 udp port 4789` on a Calico VXLAN receiver prove the frame arrived at the NIC yet still fail to prove the kernel accepted the inner Pod packet?',
          a: '`tcpdump` (`AF_PACKET`) taps packets BEFORE Linux validates the outer UDP/VXLAN checksum or inner IP checksum and BEFORE `rp_filter` checks! If a buggy NIC driver (`tx-udp_tnl-segmentation`) emitted bad tunnel checksums (`UdpInErrors` rising in `nstat`) or `rp_filter=1` rejected asymmetric routing, `tcpdump` still sees the frame while the kernel drops it silently.',
          difficulty: 'Principal'
        },
        {
          q: 'Compare Calico `CrossSubnet` `IPIP` versus `VXLAN`: why is `CrossSubnet VXLAN` mandatory on Azure while `CrossSubnet IPIP` is lighter on-premises?',
          a: 'IPIP encapsulates with a raw `20-byte` IP Protocol `4` header (preserving `1480B` inner MTU vs `1450B` for VXLAN’s `50-byte` header), making it 30 bytes leaner on-premises. However, Azure SDN blocks IP Protocol `4` entirely at the hypervisor vSwitch—requiring `VXLAN` (`UDP/4789`), which also eliminates BGP `BIRD` route distribution across nodes.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Trace Calico CrossSubnet Encapsulation, Validate Pod MTU & Audit calicoctl Status',
        objectives: [
          'Distinguish unencapsulated same-subnet routing from `tunl0`/`vxlan.calico` cross-subnet routing in `ip route show`.',
          'Verify `Pod` `eth0` MTU equals `underlay_MTU - encap_overhead` across rolling updates.'
        ],
        steps: [
          'Inspect `calicoctl get ippool -o yaml`, `ip route show | grep vxlan.calico`, and `ip link show dev vxlan.calico` on a Calico node.',
          'Compare `kubectl exec <pod> -- ip link show eth0` MTU (`1450`) against `ping -M do -s 1422` vs `-s 1472` across two nodes.',
          'Run `calicoctl node status` and inspect `nstat -az UdpInErrors` before and after an `iperf3` cross-node test to confirm zero tunnel checksum drops.'
        ]
      },
      references: [
        { label: 'Project Calico Configure Overlay Networking (VXLAN & IPIP)', url: 'https://docs.tigera.io/calico/latest/networking/configuring/vxlan-ipip' },
        { label: 'Project Calico MTU Configuration Guide', url: 'https://docs.tigera.io/calico/latest/networking/configuring/mtu' },
        { label: 'Project Calico Troubleshooting & calicoctl Operations', url: 'https://docs.tigera.io/calico/latest/operations/troubleshoot' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 25. cn-end-to-end-enterprise-k8s-packet-flow
  // ---------------------------------------------------------------------------
  addTopic(
    CAT_CNI_DEEP,
    SUB_CALICO_E2E,
    {
      id: 'cn-end-to-end-enterprise-k8s-packet-flow',
      title: 'End-to-End Enterprise Kubernetes Packet Trace: Laptop -> DNS -> NGFW -> LB -> Gateway -> Service -> Pod -> External DB',
      level: 'Principal',
      studyTime: '4h',
      tags: ['End-to-End Packet Trace', 'Enterprise', 'DNS', 'NGFW', 'LoadBalancer', 'Gateway API', 'Cilium', 'SNAT', 'DNAT'],
      reviewDate: '2026-12-17',
      designBrief: 'Execute a complete hop-by-hop enterprise packet walkthrough from corporate laptop through Infoblox DNS, Palo Alto/FortiGate NGFW, ToR BGP ECMP VIP, Kubernetes Gateway, Service/EndpointSlice, App Pod, and Egress Gateway to an external PostgreSQL DB—separating logical Kubernetes abstractions from actual packet-forwarding planes and proving each hop with CLI evidence.',
      overview: 'Senior network engineers rarely fail because they don’t know a single command—they fail when an incident spans **both enterprise infrastructure and Kubernetes CNI abstractions** and no one can trace where the packet actually mutated! This capstone topic synthesizes the entire curriculum into a single authoritative hop-by-hop trace (`Laptop -> Corp DNS -> Enterprise NGFW -> ToR BGP / External LB -> K8s Gateway -> Service/EndpointSlice -> App Pod -> Cilium Egress Gateway -> NGFW -> External DB`), separating **logical Kubernetes control-plane objects** (`HTTPRoute`, `ClusterIP`, `EndpointSlice`, `CiliumIdentity`) from **actual L2/L3/L4 packet-forwarding planes** (`DNAT`, `SNAT`, `VXLAN/Native`, `veth`, `conntrack`), alongside the exact CLI command proving health at every single hop.',
      keyConcepts: [
        {
          term: 'Logical Control-Plane Abstractions vs Actual Packet-Forwarding Planes',
          detail: 'Kubernetes objects (`Gateway`, `HTTPRoute`, `Service ClusterIP 10.96.40.10`, `EndpointSlice`, `NetworkPolicy`) **never forward a single packet**! They are declarative control-plane intentions compiled by controllers into actual forwarding tables: ToR BGP FIB (`/32` VIP ECMP), Linux kernel routing/ARP, Netfilter/eBPF NAT maps, Envoy L7 sockets, and `bpf_lxc` `CiliumIdentity` hash maps. Always verify BOTH intent (`kubectl describe`) AND programmed dataplane state (`cilium-dbg` / `ip route` / `conntrack`)!'
        },
        {
          term: 'Ingress Hop Addressing & NAT Chain (Hops 1–6: Client -> App Pod)',
          detail: '1) **Laptop (`10.50.10.25`) -> Corp DNS (`10.10.0.53`)**: resolves `checkout.apps.corp.example` -> `198.51.100.60` (GW VIP). 2) **Laptop -> Perimeter/Internal NGFW (`10.250.0.1`)**: `Src=10.50.10.25, Dst=198.51.100.60:443` checked against NGFW Security Zone (`CORP-USERS -> K8S-DMZ`), SSL/app policy, and stateful session table. 3) **NGFW -> ToR BGP ECMP -> Worker Node `eth0` (`10.20.1.11`)**: `198.51.100.60/32` hits ToR ECMP next-hop (`Dst MAC = Worker-1`, IP untouched `198.51.100.60:443`). 4) **Worker `eth0` -> K8s Gateway Pod (`10.244.1.12:8443`)**: eBPF/LB DNATs `Dst -> 10.244.1.12:8443` (with `externalTrafficPolicy: Local` preserving `Src=10.50.10.25`!). 5) **Gateway Envoy terminates TLS** -> evaluates `HTTPRoute` -> opens **NEW backend TCP connection** (`Src=10.244.1.12`, `Dst=10.96.40.10:8080` virtual ClusterIP!). 6) **Socket-LB (`connect4`) / `kube-proxy`** resolves `EndpointSlice` ready Pod (`10.244.3.28:8080`) -> rewrites socket `Dst=10.244.3.28:8080` across `VXLAN/Native` to `App Pod` (`eth0` `veth`)!'
        },
        {
          term: 'Egress Hop Addressing & NAT Chain (Hops 7–9: App Pod -> External DB)',
          detail: '7) **App Pod (`10.244.3.28`)** queries PostgreSQL `pg-prod.db.corp.example:5432` -> `NodeLocal DNSCache` (`169.254.20.10:53`, `NOTRACK`) or CoreDNS (`ndots` clean!) returns `10.30.20.40`. 8) **App Pod -> `CiliumEgressGatewayPolicy`**: `bpf_lxc` checks `CiliumIdentity` egress policy + `excludedCIDRs` (`10.244.0.0/16` skipped!), tunnels packet to Egress GW node `eth1` and **SNATs `Src=10.244.3.28` -> static `10.250.10.21`** (`Dst=10.30.20.40:5432`). 9) **Egress NGFW (`10.250.0.1`) -> External DB (`10.30.20.40:5432`)**: NGFW matches static `10.250.10.21` allowlist (`K8S-PAYMENTS -> DB-PROD`), forwards symmetrically to DB, and return traffic reverses `SNAT` -> tunnel -> App Pod!'
        },
        {
          term: 'Return-Path Symmetry & MTU Consistency Checkpoints',
          detail: 'Two invariants hold the entire 9-hop path together: (a) **Symmetric Return Routing** across the stateful NGFW (inbound `SYN` and outbound `SYN-ACK` MUST traverse the exact same NGFW HA VIP—never bypass on return via leaked ToR IGP routes!), and (b) **MTU Parity (`1500B` laptop -> `1450B` VXLAN overlay -> `1500B` DB)** protected by ICMP Type 3 Code 4 permits across NGFW + dynamic MSS clamping if crossing VPNs.'
        }
      ],
      architectureDetails: [
        'ASCII End-to-End Enterprise Packet Path Diagram:\n`[Laptop 10.50.10.25]` --(DNS UDP/53)-> `[Corp DNS 10.10.0.53: A=198.51.100.60]`\n   `|\n   v (Src=10.50.10.25, Dst=198.51.100.60:443)`\n`[Enterprise NGFW 10.250.0.1]` --(Zone Policy + Session Table; Keep Src/Dst IP)--> `[ToR Leaf BGP ECMP]`\n   `|\n   v (Dst MAC=Node-1, Dst IP=198.51.100.60/32 -> DNAT 10.244.1.12:8443 via Local VIP)`\n`[K8s Gateway / Envoy Pod 10.244.1.12]` (TLS Term + HTTPRoute; NEW TCP Src=10.244.1.12 -> ClusterIP 10.96.40.10:8080)\n   `|\n   v (Socket-LB / eBPF maps ClusterIP -> EndpointSlice Pod 10.244.3.28:8080; CiliumIdentity Check)`\n`[App Pod 10.244.3.28]` --(Egress DNS 169.254.20.10; DB TCP/5432 -> Egress GW SNAT Src=10.250.10.21)--> `[NGFW -> DB 10.30.20.40:5432]`',
        'Why Every Hop Leaves Distinct Diagnostic Footprints: Never guess blindly across teams ("it’s the firewall" vs "it’s Kubernetes"). Run the 60-second **Bisection Triage**: (Hop 1) `dig` on laptop; (Hop 2) NGFW `show session` (`10.50.10.25 -> 198.51.100.60`); (Hop 3) ToR `show ip route 198.51.100.60/32` ECMP count; (Hop 4-5) `kubectl describe gateway,httproute` + Gateway Envoy access logs; (Hop 6-8) `hubble observe --verdict DROPPED` + `cilium-dbg bpf lb/egress list` + `conntrack -L`; (Hop 9) NGFW session (`10.250.10.21 -> 10.30.20.40:5432`).',
        'Preconditions & Operational Risk Warning: Never alter production NGFW security policies, ToR BGP route-maps, or `CiliumEgressGatewayPolicy` `excludedCIDRs` simultaneously during a P1 outage—changing multiple layers at once destroys bisection visibility and risks exposing internal `PodCIDR`s or creating asymmetric firewall routing. Isolate the exact failing hop first via read-only CLI telemetry (`show session`, `hubble observe`, `dig`, `ss -tinop`) before applying a single reversible change.',
        'Deterministic Rollback: Maintain GitOps manifests for Kubernetes (`Gateway`, `HTTPRoute`, `Service`, `CiliumNetworkPolicy`, `CiliumEgressGatewayPolicy`), ToR configuration checkpoints (`rollback 0` / `configure replace`), and NGFW commit snapshots (`load config version`). Roll back only the specific failing hop’s last change and verify end-to-end synthetic curl + DB probe recovery.'
      ],
      cliConfigs: [
        {
          title: '60-Second Hop-by-Hop Diagnostic CLI Matrix (Laptop -> DNS -> NGFW -> ToR -> K8s -> DB)',
          platform: 'Cross-Domain Enterprise CLI Playbook (Diagnostic Only)',
          code: `# HOP 1 (Laptop -> Corp DNS): verify VIP resolution & TTL
dig +short checkout.apps.corp.example @10.10.0.53   # Expect: 198.51.100.60

# HOP 2 (Enterprise NGFW): verify symmetric session & zone allow (no non-syn drops!)
# PAN-OS:  show session all filter source 10.50.10.25 destination 198.51.100.60
# FortiOS: diagnose sys session filter src 10.50.10.25 && diagnose sys session list

# HOP 3 (ToR Switch): confirm ECMP /32 BGP VIP paths & zero err-disabled LACP links
# Arista/NX-OS: show ip route 198.51.100.60/32 | section BGP
#               show port-channel summary

# HOP 4-5 (K8s Gateway API -> EndpointSlice): confirm VIP Programmed, Route Accepted & Ready backends
kubectl get gateway,httproute -A
kubectl get endpointslices -n app-payments -l kubernetes.io/service-name=checkout-svc -o wide

# HOP 6 (CNI eBPF / Service LB -> App Pod): prove ClusterIP map & zero DROPPED verdicts
kubectl -n kube-system exec ds/cilium -- cilium-dbg bpf lb list | grep 10.96.40.10
hubble observe --namespace app-payments --verdict DROPPED --last 20

# HOP 7-9 (App Pod -> NodeLocal DNS -> Egress GW Static SNAT -> NGFW -> External DB):
kubectl -n kube-system exec ds/cilium -- cilium-dbg bpf egress list | grep 10.250.10.21
# tcpdump -ni eth1 -c 5 "host 10.250.10.21 and tcp port 5432"   (On Egress GW node)
# PAN-OS: show session all filter source 10.250.10.21 destination 10.30.20.40`
        },
        {
          title: 'Synthetic End-to-End Health Check & Packet Header Assertion Script (Python Stdlib)',
          platform: 'Python 3.10+ Stdlib (Read-Only Socket/DNS/TLS Diagnostic)',
          code: `import socket, ssl, time

def probe_hop_endpoint(fqdn: str, port: int = 443, timeout: float = 3.0):
    t0 = time.monotonic()
    resolved_ip = socket.gethostbyname(fqdn)
    t_dns = (time.monotonic() - t0) * 1000
    ctx = ssl.create_default_context()
    with socket.create_connection((resolved_ip, port), timeout=timeout) as sock:
        t_tcp = (time.monotonic() - t0) * 1000 - t_dns
        with ctx.wrap_socket(sock, server_hostname=fqdn) as ssock:
            t_tls = (time.monotonic() - t0) * 1000 - t_dns - t_tcp
            return {
                "fqdn": fqdn,
                "vip": resolved_ip,
                "dns_ms": round(t_dns, 2),
                "tcp_syn_ms": round(t_tcp, 2),
                "tls_hs_ms": round(t_tls, 2),
                "tls_version": ssock.version(),
            }

# Example offline lab target:
# print(probe_hop_endpoint("checkout.apps.corp.example", 443))`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Bisection cleanly separates layers: `dig` confirms `198.51.100.60`, NGFW session shows `ACTIVE` (`C2S: 10.50.10.25 -> 198.51.100.60`), ToR BGP lists 4 ECMP worker next-hops, `Gateway` is `Programmed: True`, `EndpointSlice` lists `10.244.3.28` (`ready: true`), `hubble observe` shows `FORWARDED` to Pod `eth0`, and Egress Gateway `eth1` SNATs DB queries cleanly to `10.250.10.21` seen on the NGFW -> DB `5432` session.',
      comparisonTable: {
        title: '9-Hop Packet Transformation & Diagnostic Matrix',
        headers: ['Hop', 'Actual Src -> Dst IP:Port', 'Logical K8s/Corp Abstraction', 'Fastest Isolation Command'],
        rows: [
          ['1. DNS Lookup', '`10.50.10.25` -> `10.10.0.53:53`', 'ExternalDNS `A` record', '`dig checkout.apps.corp.example`'],
          ['2. Perimeter NGFW (In)', '`10.50.10.25` -> `198.51.100.60:443`', 'Security Zone policy', 'PAN `show session all filter`'],
          ['3. ToR BGP ECMP', '`10.50.10.25` -> `198.51.100.60:443`', '`CiliumLoadBalancerIPPool` VIP', '`show ip route 198.51.100.60/32`'],
          ['4. Gateway Pod (TLS)', 'DNAT `-> 10.244.1.12:8443`', '`Gateway` + TLS `Terminate`', '`kubectl describe gateway`'],
          ['5. Service -> App Pod', '`10.244.1.12` -> `10.244.3.28:8080`', '`HTTPRoute` + `ClusterIP` + `EndpointSlice`', '`hubble observe` / `cilium-dbg bpf lb`'],
          ['6. Egress GW -> DB', 'SNAT `10.250.10.21` -> `10.30.20.40:5432`', '`CiliumEgressGatewayPolicy`', '`cilium-dbg bpf egress list` + `tcpdump`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Users report `504 Gateway Timeout` on `https://checkout.apps.corp.example`: NGFW shows inbound `SYN` allowed to `198.51.100.60:443` and Gateway TLS completes, yet checkout fails',
          causes: [
            'Inbound hops 1–4 (DNS -> NGFW -> ToR -> Gateway) succeeded! The break sits downstream in hops 5–9: either `EndpointSlice` has `0` ready Pods, `CiliumNetworkPolicy` dropped Pod egress to DB `5432`, OR `CiliumEgressGatewayPolicy` failed to SNAT `10.250.10.21` toward the DB NGFW!'
          ],
          resolution: [
            'Follow bisection from Hop 5 forward: check `kubectl get endpointslices`, run `hubble observe --namespace app-payments --verdict DROPPED`, and verify Egress NGFW session `10.250.10.21 -> 10.30.20.40:5432`—pinpointing the exact broken hop in under 60 seconds.'
          ]
        },
        {
          symptom: 'Clients intermittently fail TLS handshake (`TCP SYN` retransmits with zero `SYN-ACK`) immediately after adding a second ToR leaf switch to Cilium BGP ECMP',
          causes: [
            'Asymmetric return routing across a stateful firewall OR `externalTrafficPolicy: Local` failed because the newly peered ToR leaf lacked a clean return path / one worker node advertised the `/32` VIP while its `kube-ipvs0` / `cilium` LB map was still converging or blocked by `rp_filter=1`!'
          ],
          resolution: [
            'Check `cilium bgp routes advertised` across ALL nodes, verify NGFW session counters for `non-syn` asymmetric drops, check `sysctl net.ipv4.conf.all.rp_filter`, and test `tcpdump` simultaneously on ToR uplink `eth0` and Gateway Pod.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'In an enterprise path `Laptop -> NGFW -> ToR BGP VIP -> K8s Gateway (Envoy) -> ClusterIP -> App Pod`, why does the App Pod see the Gateway Pod’s IP (`10.244.1.12`) as TCP source IP instead of the Laptop’s IP (`10.50.10.25`), even with `externalTrafficPolicy: Local`?',
          a: '`externalTrafficPolicy: Local` preserves the Laptop’s L3 source IP (`10.50.10.25`) ONLY up to the **Gateway Envoy Pod** (`10.244.1.12`)! Because the Gateway terminates client TLS at Layer 7 and opens a **brand-new backend TCP connection** to `ClusterIP` (`10.96.40.10`), L3 source IP becomes `10.244.1.12`—while the original client IP is carried upstream at Layer 7 inside the `X-Forwarded-For` HTTP header.',
          difficulty: 'Principal'
        },
        {
          q: 'When debugging an outage where `https://checkout.apps.corp.example` returns HTTP `502` or `504` after TLS succeeds, which hops in the 9-hop enterprise chain are IMMEDIATELY proven healthy?',
          a: 'A valid TLS handshake + HTTP `502`/`504` response from the Gateway immediately proves **Hops 1 through 4** are healthy: Corp DNS resolved the right VIP, Perimeter NGFW allowed TCP/443 symmetrically, ToR BGP ECMP routed to a live Gateway node, and the K8s `Gateway` listener + TLS certificate worked! Troubleshooting starts immediately at **Hop 5+** (`HTTPRoute` -> `EndpointSlice` -> App Pod -> Egress Gateway -> DB).',
          difficulty: 'Principal'
        },
        {
          q: 'At which exact hops do **DNAT** and **SNAT** occur in the full `Laptop -> Gateway -> App Pod -> Cilium Egress Gateway -> External DB` trace?',
          a: '**DNAT #1** happens at the Gateway worker node converting `LoadBalancer VIP (198.51.100.60:443)` -> `Gateway Pod (10.244.1.12:8443)`. **DNAT #2** (or Socket-LB translation) converts `ClusterIP (10.96.40.10:8080)` -> `App Pod (10.244.3.28:8080)`. **SNAT** happens at the `CiliumEgressGateway` node converting `App Pod (10.244.3.28)` -> static `egressIP (10.250.10.21)` before crossing the Egress NGFW to the External DB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Execute Full 9-Hop Bisection Drill from Synthetic Probe to DB Egress Audit',
        objectives: [
          'Trace exact header mutations (`Src/Dst IP`, `DNAT`, `SNAT`, `X-Forwarded-For`) at every hop of an enterprise Kubernetes request.',
          'Pinpoint injected failures across DNS, Gateway `ReferenceGrant`, `CiliumNetworkPolicy`, and Egress Gateway `excludedCIDRs` in `< 60s`.'
        ],
        steps: [
          'Run `probe_hop_endpoint` (or `curl -vk`) against a lab `Gateway` backed by `CiliumLoadBalancerIPPool` -> `HTTPRoute` -> backend Pod calling a mock PostgreSQL/TCP server via `CiliumEgressGatewayPolicy`.',
          'Capture simultaneous evidence on each layer: `dig`, `kubectl get gateway,httproute,endpointslices`, `hubble observe --last 20`, `cilium-dbg bpf lb list`, and `cilium-dbg bpf egress list`.',
          'Inject 1 fault at a time (`ReferenceGrant` removed, Pod `NetworkPolicy` drop, or Egress GW missing `excludedCIDRs`) and practice diagnosing the exact broken hop strictly from the 60-second telemetry matrix.'
        ]
      },
      references: [
        { label: 'Kubernetes Gateway API Architecture & Concepts', url: 'https://kubernetes.io/docs/concepts/services-networking/gateway/' },
        { label: 'Cilium Hubble Service Map & Flow Troubleshooting', url: 'https://docs.cilium.io/en/stable/observability/hubble/' },
        { label: 'Cilium Egress Gateway Official Architecture Docs', url: 'https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/' }
      ]
    }
  );
})();

