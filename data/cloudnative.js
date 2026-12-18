/**
 * Kubernetes, Cilium eBPF, Calico & Network SRE Domain (Batch 1)
 * Registers the 12th vendor domain ('cloud-native') on window.LEARNING_HUB.vendors.
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

if (!window.LEARNING_HUB.vendors.some(v => v.id === 'cloud-native')) {
  window.LEARNING_HUB.vendors.push({
    id: 'cloud-native',
    name: 'Kubernetes, Cilium & Network SRE',
    shortCode: 'K8S/SRE',
    icon: '☸️',
    accentColor: '#326ce5',
    tagline: 'Linux CNI Packet Paths, kube-proxy/Gateway API, Cilium eBPF/BGP/Hubble, Calico MTU & Network SRE',
    versionFocus: 'Kubernetes 1.32+ · Gateway API v1.2 · Cilium 1.16/1.17 eBPF · Calico 3.29 · Network SRE (2026–2027)',
    estimatedHours: 16,
    officialDocs: [
      { label: 'Kubernetes Cluster Networking Architecture', url: 'https://kubernetes.io/docs/concepts/cluster-administration/networking/' },
      { label: 'Kubernetes Gateway API Documentation', url: 'https://kubernetes.io/docs/concepts/services-networking/gateway/' },
      { label: 'Cilium eBPF & Networking Architecture', url: 'https://docs.cilium.io/en/stable/network/ebpf/intro/' },
      { label: 'Cilium BGP Control Plane Docs', url: 'https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/' },
      { label: 'Project Calico Networking & MTU Configuration', url: 'https://docs.tigera.io/calico/latest/networking/configuring/mtu' },
      { label: 'Google SRE Book: Service Level Objectives', url: 'https://sre.google/sre-book/service-level-objectives/' }
    ],
    categories: [
      {
        id: 'k8s-cilium-networking',
        name: 'Kubernetes, Cilium eBPF & Calico Data Planes',
        icon: '☸️',
        summary: 'Deep Linux kernel packet forwarding from Pod network namespaces through veth pairs, kube-proxy iptables/IPVS/nftables, Gateway API, Cilium eBPF/BGP/Hubble, and Calico encapsulation MTU engineering.',
        subcategories: [
          {
            id: 'cni-ebpf-calico',
            name: 'CNI Packet Paths, Cilium eBPF & Calico Encapsulation',
            summary: 'End-to-end Kubernetes Pod, Service, and Gateway API data planes across Linux netns/veth, Cilium eBPF + Hubble + BGP, and Calico BGP/VXLAN/IPIP.',
            topics: [
              {
                id: 'k8s-namespaces-veth-cni-paths',
                title: 'Linux Namespaces, veth, Bridges, kube-proxy (iptables/IPVS) & Gateway API Packet Paths',
                level: 'Principal',
                studyTime: '3.5h',
                tags: ['Kubernetes', 'netns', 'veth', 'CNI', 'kube-proxy', 'iptables', 'IPVS', 'Gateway API'],
                reviewDate: '2026-12-17',
                designBrief: 'Trace Pod netns -> veth -> kube-proxy (IPVS/nftables) vs Gateway API L7 path, enforce ReferenceGrant cross-namespace RBAC, and select Cluster vs Local externalTrafficPolicy safely with healthCheckNodePort.',
                overview: 'Kubernetes networking is fundamentally Linux kernel networking orchestrated by CNI plugins and Service proxies. Every Pod receives an isolated network namespace (`netns`) wired to the host root namespace via a `veth` pair, bridged (`cni0`) or routed directly (`/32` host routes). Senior engineers must trace exact packet paths across Pod-to-Pod, Pod-to-ClusterIP (`iptables` vs `IPVS` vs `nftables`), and External-to-Gateway API (`HTTPRoute` / `Gateway`), understanding SNAT/conntrack implications and `externalTrafficPolicy` failure modes.',
                keyConcepts: [
                  {
                    term: 'Network Namespaces (netns) & veth Pairs',
                    detail: 'Each Pod owns a private Linux `netns` (allocated via the pause/infra container) containing its own `eth0`, IP, routing table, and netfilter hooks. A virtual Ethernet (`veth`) cable links Pod `eth0` directly to a host-side `vethXXXX` peer in the root namespace.'
                  },
                  {
                    term: 'Linux Bridge (cni0) vs L3 Point-to-Point veth Routing',
                    detail: 'Bridge-based CNIs attach host `veth` peers to a shared L2 bridge (`cni0`) that proxies ARP or acts as the default gateway. Pure L3 CNIs (e.g., Calico native) skip the bridge, assign a link-local MAC/proxy-ARP on host `veth`, and install `/32` host routes directly in the root routing table.'
                  },
                  {
                    term: 'kube-proxy: iptables vs IPVS vs nftables',
                    detail: '`iptables` mode evaluates linear `KUBE-SERVICES` -> `KUBE-SVC-*` -> `KUBE-SEP-*` chains using `statistic --mode random` (O(N) rule growth; slow updates at >5,000 Services). `IPVS` uses kernel hash tables (O(1) lookup, `rr`/`lc`/`sh` schedulers, dummy `kube-ipvs0` VIP binding). `nftables` mode (GA in newer K8s) replaces legacy `iptables` linear chains with indexed maps/sets.'
                  },
                  {
                    term: 'externalTrafficPolicy: Cluster vs Local',
                    detail: '`Cluster` (default) allows any node receiving NodePort/LB traffic to DNAT to a Pod on another node—forcing `MASQUERADE` (SNAT) that hides client source IP and adds an extra cross-node hop. `Local` skips SNAT and preserves client IP, but drops traffic on nodes hosting zero ready backend Pods—requiring LB health checks (`healthCheckNodePort`).'
                  },
                  {
                    term: 'Gateway API (GatewayClass, Gateway, HTTPRoute, ReferenceGrant)',
                    detail: 'Supersedes monolithic `Ingress` annotations with role-oriented CRDs: cluster operators manage `GatewayClass` & `Gateway` (listeners, TLS, external LB bindings), application teams manage `HTTPRoute`/`GRPCRoute`/`TCPRoute` (weighted canary splits, header matching), and `ReferenceGrant` explicitly authorizes cross-namespace backend references.'
                  }
                ],
                architectureDetails: [
                  'Pod-to-Pod Same-Node vs Cross-Node Path: Same-node packets exit Pod A `eth0` -> `vethA` -> host root `netns` (`cni0` bridge L2 switch or host FIB `/32` route lookup) -> `vethB` -> Pod B `eth0`. Cross-node packets pass host root `FORWARD` chain, route (native BGP) or encapsulate (VXLAN/Geneve/IPIP) out `eth0` toward the destination node, decapsulate, and traverse the target `veth` pair.',
                  'Pod-to-Service (`ClusterIP`) DNAT & Conntrack Return Path: When Pod A connects to `10.96.0.10:443`, `PREROUTING` / `OUTPUT` intercepts the SYN before routing, selects a backend Pod IP `10.244.2.15:8443` via `KUBE-SEP-*` (or IPVS hash), and stores the translation in `nf_conntrack`. Return traffic hits the source node, matches the conntrack entry in reverse, un-DNATs `10.244.2.15` back to `10.96.0.10`, and returns to Pod A.',
                  'Gateway API vs Ingress Traffic Flow: External traffic reaches the external LoadBalancer VIP -> Gateway data-plane proxy (e.g., Envoy/Cilium/NGINX Gateway Fabric) -> L7 TLS termination / `HTTPRoute` matching -> directly targets Pod endpoint IPs (`EndpointSlice`) bypassing `kube-proxy` double-hop hairpinning when integrated with CNI.',
                  'Preconditions & Operational Risk Warning: Before switching `kube-proxy` between `iptables`, `ipvs`, and `nftables` or changing `externalTrafficPolicy` to `Local` on live Services, verify kernel modules (`ip_vs`, `ip_vs_rr`, `nf_conntrack`), ensure external cloud/hardware LBs probe `healthCheckNodePort`, and drain nodes sequentially. Changing `externalTrafficPolicy` to `Local` on a node without local backend Pods immediately drops ingress connections on that node; toggling `kube-proxy` mode mid-flight orphans active conntrack/IPVS entries.',
                  'Deterministic Rollback: Keep the prior `kube-proxy` ConfigMap (`mode: "iptables"`), `Service` YAML (`externalTrafficPolicy: Cluster`), and `Ingress` manifest snapshot in Git. To revert immediately, run `kubectl apply -f <baseline-service.yaml>` (or restore `kube-proxy` ConfigMap + `kubectl rollout restart ds/kube-proxy -n kube-system`) and flush stale IPVS bindings (`ipvsadm -C`) if reverting from IPVS.'
                ],
                cliConfigs: [
                  {
                    title: 'Inspect Pod netns, veth Peer, kube-proxy iptables/IPVS & Conntrack (Diagnostic Only)',
                    platform: 'Linux Node Root Shell (Kubernetes Worker)',
                    code: `# 1. Identify Pod PID and inspect its network namespace without entering container shell
PID=$(crictl inspect --output go-template --template '{{.info.pid}}' <CONTAINER_ID>)
nsenter -t "$PID" -n ip addr show eth0
nsenter -t "$PID" -n ip route show

# 2. Match Pod eth0 interface index (iflink) to host-side vethXXXXXX
nsenter -t "$PID" -n cat /sys/class/net/eth0/iflink
ip link show | grep -B1 -E "^[0-9]+: veth"

# 3. Verify kube-proxy mode and inspect Service DNAT / IPVS virtual server table
kubectl -n kube-system get cm kube-proxy -o jsonpath='{.data.config\.conf}' | grep -E "mode:|strictARP:"
iptables-save -t nat | grep -A4 "KUBE-SVC-" | head -n 20
ipvsadm -Ln --stats | head -n 20

# 4. Trace active conntrack DNAT mapping for ClusterIP 10.96.10.20
conntrack -L -d 10.96.10.20`
                  },
                  {
                    title: 'Gateway API (GatewayClass, Gateway, HTTPRoute, ReferenceGrant) + Local-Traffic Service',
                    platform: 'Kubernetes Gateway API v1.2 (YAML)',
                    code: `apiVersion: gateway.networking.k8s.io/v1
kind: GatewayClass
metadata:
  name: prod-cilium-gw
spec:
  controllerName: io.cilium/gateway-controller
---
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: edge-api-gw
  namespace: infra-gateway
spec:
  gatewayClassName: prod-cilium-gw
  listeners:
    - name: https
      protocol: HTTPS
      port: 443
      hostname: "api.corp.example"
      tls:
        mode: Terminate
        certificateRefs:
          - name: api-corp-tls
      allowedRoutes:
        namespaces:
          from: Selector
          selector:
            matchLabels:
              gateway-access: "true"
---
apiVersion: gateway.networking.k8s.io/v1beta1
kind: ReferenceGrant
metadata:
  name: allow-gw-to-payments
  namespace: app-payments
spec:
  from:
    - group: gateway.networking.k8s.io
      kind: HTTPRoute
      namespace: infra-gateway
  to:
    - group: ""
      kind: Service
      name: payments-svc
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: payments-canary-route
  namespace: infra-gateway
spec:
  parentRefs:
    - name: edge-api-gw
  hostnames: ["api.corp.example"]
  rules:
    - matches:
        - path:
            type: PathPrefix
            value: /v2/pay
      backendRefs:
        - name: payments-svc
          namespace: app-payments
          port: 8443
          weight: 90
        - name: payments-v2-canary
          namespace: app-payments
          port: 8443
          weight: 10
---
# Rollback: kubectl delete httproute/payments-canary-route -n infra-gateway && kubectl apply -f legacy-ingress.yaml`
                  }
                ],
                expected: 'Simulated evidence (offline lab model): `nsenter` shows Pod `eth0@if42` matching host `veth8a31b@if3`, `ipvsadm -Ln` maps `10.96.10.20:443` to 3 active backend Pod IPs with `ActiveConn` counters incrementing, and `kubectl get httproute payments-canary-route -n infra-gateway` reports `Accepted: True` and `ResolvedRefs: True` after `ReferenceGrant` creation.',
                comparisonTable: {
                  title: 'kube-proxy Forwarding Modes & Gateway API Comparison',
                  headers: ['Mechanism', 'Lookup Complexity', 'Source IP / SNAT Behavior', 'Operational Caveats'],
                  rows: [
                    ['kube-proxy iptables', 'O(N) sequential chain scan', 'MASQUERADE on Cluster externalTrafficPolicy; Local preserves IP', 'Slow rule reload (>20k rules), no built-in health/canary L7 routing'],
                    ['kube-proxy IPVS', 'O(1) kernel hash table', 'Requires `kube-ipvs0` dummy NIC; supports rr/lc/sh/sed', 'Requires `ip_vs` kernel modules; `strictARP: true` needed for MetalLB L2'],
                    ['kube-proxy nftables', 'O(1) indexed maps/sets', 'Atomic rule commits without full table rewrite', 'Requires modern kernel (>=5.13) and kube-proxy >=1.31 GA support'],
                    ['Gateway API (L7)', 'Proxy L7 trie + direct EndpointSlice', 'Proxy terminates TCP/TLS; injects `X-Forwarded-For` / `Forwarded`', 'Cross-namespace backends strictly blocked unless `ReferenceGrant` exists']
                  ]
                },
                troubleshooting: [
                  {
                    symptom: 'External LoadBalancer health checks pass on 2 nodes, but fail on Node 3 causing partial timeouts when `externalTrafficPolicy: Local` is enabled',
                    causes: [
                      'Node 3 currently schedules zero ready Pods for that Service, so `kube-proxy` drops traffic arriving on Node 3 and closes `healthCheckNodePort` (`10256`/port).',
                      'The upstream hardware/cloud LoadBalancer is still probing TCP/NodePort or lacks `healthCheckNodePort` integration and keeps sending traffic to Node 3.'
                    ],
                    resolution: [
                      'Check `kubectl get endpointslices -l kubernetes.io/service-name=<svc>` to confirm which nodes host Ready endpoints.',
                      'Configure the external LoadBalancer health probe to use the Service `.spec.healthCheckNodePort` HTTP `/healthz` endpoint (returns 200 only on nodes with >=1 local Pod), or revert `externalTrafficPolicy: Cluster` while rolling a DaemonSet/TopologySpreadConstraint.'
                    ]
                  },
                  {
                    symptom: 'Gateway API `HTTPRoute` shows `ResolvedRefs: False` (`RefNotPermitted`) when routing to a Service in another namespace',
                    causes: [
                      'Gateway API denies cross-namespace `backendRefs` by default as a zero-trust boundary against unauthorized service hijacking.',
                      'Missing or mis-scoped `ReferenceGrant` in the destination Service namespace (`app-payments`).'
                    ],
                    resolution: [
                      'Run `kubectl describe httproute <name> -n <gw-ns>` and inspect `.status.parents[].conditions` for `RefNotPermitted`.',
                      'Create a `ReferenceGrant` inside the target Service namespace explicitly listing the `HTTPRoute` source namespace and Service name.'
                    ]
                  }
                ],
                interviewQA: [
                  {
                    q: 'Why does changing a Kubernetes LoadBalancer Service from `externalTrafficPolicy: Cluster` to `Local` preserve client source IP, and what failure mode does it introduce?',
                    a: 'With `Cluster`, any node can receive external traffic and forward it across the cluster to a Pod on another node, forcing `kube-proxy` to apply `MASQUERADE` (SNAT) so return packets come back through the ingress node to undo DNAT. With `Local`, nodes only forward to Pods running locally on that same node, eliminating cross-node hops and SNAT so the Pod sees the true client IP. The tradeoff is that nodes with zero local backend Pods silently drop traffic unless the upstream LoadBalancer polls `healthCheckNodePort` and removes empty nodes from rotation, and traffic distribution skews if Pods are unevenly scheduled.',
                    difficulty: 'Principal'
                  },
                  {
                    q: 'How does `kube-proxy` IPVS handle ClusterIP routing differently from `iptables` mode, and why does that matter at scale?',
                    a: '`iptables` mode evaluates linear chains sequentially per packet (`O(N)` rules across Services), and updating a single Service forces `iptables-restore` to lock and rewrite the entire NAT table—causing multi-second CPU spikes above ~5,000 Services. IPVS binds all ClusterIPs onto a dummy `kube-ipvs0` interface so the kernel routes them locally into IPVS hash tables (`O(1)` lookup regardless of Service count) with native load-balancing algorithms (`rr`, `lc`, `sh`).',
                    difficulty: 'Senior'
                  },
                  {
                    q: 'Explain the security and operational purpose of `ReferenceGrant` in Kubernetes Gateway API.',
                    a: 'In legacy `Ingress`, cluster-wide routing could unintentionally expose Services across namespaces or break RBAC isolation. Gateway API separates infrastructure (`Gateway`) from routing (`HTTPRoute`), and enforces a strict cross-namespace boundary: an `HTTPRoute` in namespace A cannot forward traffic to a `Service` (or attach a TLS `Secret` from namespace B) unless the owner of namespace B explicitly creates a `ReferenceGrant` permitting that exact source kind, group, and namespace.',
                    difficulty: 'Senior'
                  }
                ],
                labExercise: {
                  title: 'Lab: Trace a Pod-to-ClusterIP Packet Across netns, veth, Conntrack & Gateway API',
                  objectives: [
                    'Map a live Pod `eth0` interface via `iflink` to its host-side `veth` interface and trace the DNAT conntrack entry for a ClusterIP Service.',
                    'Validate Gateway API cross-namespace isolation by observing `RefNotPermitted` before applying a `ReferenceGrant`.'
                  ],
                  steps: [
                    'In a disposable Kind/k3s cluster, deploy two test Pods and a ClusterIP Service; use `nsenter` and `cat /sys/class/net/eth0/iflink` to locate the host `veth` interfaces.',
                    'Initiate a persistent TCP connection (`nc`/`curl`) to the ClusterIP and run `conntrack -L` (or `ipvsadm -Ln`) on the worker node to observe original vs reply tuple translation.',
                    'Deploy a `Gateway` + `HTTPRoute` referencing a Service in a separate namespace without a `ReferenceGrant`, confirm `ResolvedRefs: False`, then apply `ReferenceGrant` and verify HTTP 200.',
                    'Rollback by deleting the test namespaces and restoring default manifests.'
                  ]
                },
                references: [
                  { label: 'Kubernetes Cluster Networking Concepts', url: 'https://kubernetes.io/docs/concepts/cluster-administration/networking/' },
                  { label: 'Kubernetes Service Virtual IPs & kube-proxy Modes', url: 'https://kubernetes.io/docs/reference/networking/virtual-ips/' },
                  { label: 'Kubernetes Gateway API Overview', url: 'https://kubernetes.io/docs/concepts/services-networking/gateway/' }
                ]
              },
              {
                id: 'k8s-cilium-ebpf-bgp-hubble',
                title: 'Cilium eBPF Datapath, Identity-Based Policy, BGP Control Plane & Hubble',
                level: 'Principal',
                studyTime: '3.5h',
                tags: ['Cilium', 'eBPF', 'XDP', 'Hubble', 'BGP', 'NetworkPolicy', 'kube-proxy-replacement'],
                reviewDate: '2026-12-17',
                designBrief: 'Replace kube-proxy iptables with Cilium eBPF socket-LB/tc/XDP, peer CiliumBGPClusterConfig with ToR switches using native PodCIDR routing, and monitor L3/L4/L7 policy drops live with Hubble.',
                overview: 'Cilium replaces legacy `iptables`/conntrack bottlenecks with compiled eBPF bytecode attached directly to Linux socket (`sockops`/`connect`), `tc` (Traffic Control), and XDP hooks. By decoupling security enforcement from volatile Pod IP addresses via numeric `CiliumIdentity` tags, integrating native BGP Control Plane peering with ToR switches, and streaming L3/L4/L7 telemetry via Hubble, Cilium turns Kubernetes networking into a deterministic, observable cloud-native fabric.',
                keyConcepts: [
                  {
                    term: 'eBPF Hooks: Socket-LB, tc & XDP',
                    detail: 'Socket-level load balancing intercepts `connect()`/`sendmsg()` in the client Pod namespace and rewrites destination IP/port directly to a backend Pod before any packet or netfilter traversal occurs. `tc` (`bpf_lxc`) handles per-Pod ingress/egress routing and policy; `XDP` drops blocked packets or performs DSR/LB at the NIC driver before `sk_buff` allocation.'
                  },
                  {
                    term: 'Identity-Based Enforcement (CiliumIdentity)',
                    detail: 'Instead of compiling thousands of IP-based `iptables` rules whenever Pods autoscale, Cilium hashes Pod labels (`app=api,env=prod`) into a cluster-wide integer `CiliumIdentity` (stored in `ipcache` BPF maps). Policy enforcement performs an O(1) BPF hash lookup on `(src_identity, dst_identity, port/proto)`.'
                  },
                  {
                    term: 'L7 Policy via Envoy & DNS-Aware toFQDNs',
                    detail: 'L3/L4 rules run purely in kernel eBPF. When a `CiliumNetworkPolicy` specifies HTTP paths, gRPC methods, or Kafka topics, Cilium transparently redirects matching sockets via eBPF (`tproxy`) to a node-local Envoy proxy. `toFQDNs` intercepts DNS responses to dynamically whitelist resolved IPs in BPF `ipcache`.'
                  },
                  {
                    term: 'Cilium BGP Control Plane (Outbound Advertisement & `v2alpha1` -> `v2` GA)',
                    detail: '`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig`, and `CiliumBGPAdvertisement` (`cilium.io/v2alpha1` in Cilium `1.16`, graduated to `cilium.io/v2` in `1.17+`; `CiliumLoadBalancerIPPool` stays `v2alpha1`) run an embedded GoBGP speaker inside `cilium-agent` to advertise node Pod CIDRs and `LoadBalancerIPPool` VIPs outbound to ToR switches. It does **not** program the node routing table with received BGP routes (inter-node Pod routing uses native underlay/ToR default gateway or VXLAN/Geneve overlay), and open-source Cilium lacks native BFD.'
                  },
                  {
                    term: 'Hubble Observability & Drop Reason Telemetry',
                    detail: 'Hubble hooks directly into Cilium eBPF ring buffers (`perf`/`ringbuf`) to enrich every flow with Kubernetes Pod names, namespaces, `CiliumIdentity`, L7 HTTP codes/latency, and exact drop verdicts (`Policy denied`, `Unsupported L3 protocol`, `CT: Map insertion failed`) without `tcpdump` overhead.'
                  }
                ],
                architectureDetails: [
                  'kube-proxy Replacement (`kubeProxyReplacement=true`) & DSR: Cilium stores Services and backends in `cilium_lb4_services_v2` / `cilium_lb4_backends_v3` BPF maps. For external LoadBalancer/NodePort ingress, Cilium can run in `SNAT` mode (default, symmetrical return) or `DSR` (Direct Server Return: node encodes client IP in IP options/Geneve/IPIP header so the backend node replies directly to the client, doubling egress efficiency—provided physical ToR switches allow asymmetric source VIP return without uRPF drops).',
                  'BGP Native-Routed Fabric Architecture: With `routingMode: native` and `autoDirectNodeRoutes: true` (L2 adjacency) or BGP peering to ToR switches (L3 leaf-spine), packets exit Pod `eth0` -> `tc` eBPF -> host NIC directly onto the physical network without outer tunnel headers. BGP advertisements use `CiliumBGPAdvertisement` selectors to export Pod CIDRs and `/32` `LoadBalancerIPPool` VIPs.',
                  'Preconditions & Operational Risk Warning: Full `kubeProxyReplacement` requires Linux kernel >= 5.10 (5.15+ recommended for BBR/netkit/socket-LB stability) and mounting `bpffs` (`/sys/fs/bpf`). Switching `policyEnforcementMode` to `always` or applying a `default-deny` `CiliumNetworkPolicy` without explicitly permitting `kube-dns` (`UDP/TCP 53`) and health-probe CIDRs immediately breaks cluster service discovery. Advertising Pod CIDRs via BGP without ToR prefix-list limits or `local-as` validation can cause BGP route leaks or asymmetric blackholes if `strict` uRPF is enabled on upstream ToR SVIs.',
                  'Deterministic Rollback: Stage policies using `cilium-dbg config set PolicyAuditMode true` (or policy-level audit annotation) to log Hubble drops without blocking traffic. To revert a bad `CiliumNetworkPolicy` or BGP advertisement immediately, run `kubectl delete cnp <name> -n <ns>` or delete the `CiliumBGPAdvertisement` CR; to roll back a Cilium Helm upgrade safely, use `helm rollback cilium <prev-rev> -n kube-system` while keeping `kube-proxy` DaemonSet manifest backed up.'
                ],
                cliConfigs: [
                  {
                    title: 'Cilium BGP Control Plane v2 + Identity & DNS-Aware CiliumNetworkPolicy',
                    platform: 'Cilium 1.16 (v2alpha1) / 1.17+ (v2 BGP CRDs) YAML',
                    code: `# API Version Note: BGP CRDs moved v2alpha1 (1.16) -> cilium.io/v2 (1.17+); CiliumNetworkPolicy is cilium.io/v2.
apiVersion: cilium.io/v2
kind: CiliumBGPClusterConfig
metadata:
  name: prod-tor-bgp
spec:
  nodeSelector:
    matchLabels:
      rack-bgp: "enabled"
  bgpInstances:
    - name: "rack-asn-65101"
      localASN: 65101
      peers:
        - name: "tor-leaf-01"
          peerASN: 65001
          peerAddress: "10.10.0.1"
          peerConfigRef:
            name: tor-peer-profile
---
apiVersion: cilium.io/v2
kind: CiliumBGPPeerConfig
metadata:
  name: tor-peer-profile
spec:
  timers:
    holdTimeSeconds: 9
    keepAliveTimeSeconds: 3
  gracefulRestart:
    enabled: true
    restartTimeSeconds: 60
  families:
    - afi: ipv4
      safi: unicast
      advertisements:
        matchLabels:
          advertise: "k8s-pods-and-vips"
---
apiVersion: cilium.io/v2
kind: CiliumBGPAdvertisement
metadata:
  name: advertise-pods-vips
  labels:
    advertise: "k8s-pods-and-vips"
spec:
  advertisements:
    - advertisementType: "PodCIDR"
    - advertisementType: "Service"
      service:
        addresses: ["LoadBalancerIP"]
      selector:
        matchExpressions:
          - { key: bgp-export, operator: In, values: ["true"] }
---
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: checkout-egress-zero-trust
  namespace: app-checkout
spec:
  endpointSelector:
    matchLabels:
      app: checkout-api
  egress:
    - toEndpoints:
        - matchLabels:
            k8s:io.kubernetes.pod.namespace: kube-system
            k8s-app: kube-dns
      toPorts:
        - ports: [{ port: "53", protocol: "UDP" }]
          rules:
            dns:
              - matchPattern: "*.stripe.com"
    - toFQDNs:
        - matchPattern: "api.stripe.com"
      toPorts:
        - ports: [{ port: "443", protocol: "TCP" }]
# Rollback: kubectl delete cnp checkout-egress-zero-trust -n app-checkout`
                  },
                  {
                    title: 'Cilium eBPF Maps, BGP Peering & Hubble Flow Drop Diagnostics',
                    platform: 'Cilium CLI / Hubble CLI (Diagnostic Only)',
                    code: `# 1. Verify Cilium health, kube-proxy replacement & eBPF datapath mode
cilium status --wait
kubectl -n kube-system exec ds/cilium -- cilium-dbg status --verbose | grep -E "KubeProxyReplacement|Routing|HostFirewall|Masquerading"

# 2. Inspect eBPF Service load-balancer map & identity table
kubectl -n kube-system exec ds/cilium -- cilium-dbg service list
kubectl -n kube-system exec ds/cilium -- cilium-dbg identity list | head -n 20

# 3. Verify Cilium BGP Control Plane peer state and advertised routes
cilium bgp peers
cilium bgp routes advertised ipv4 unicast

# 4. Observe live dropped packets & DNS/L7 verdicts via Hubble
hubble observe --namespace app-checkout --verdict DROPPED --last 50
hubble observe --from-pod app-checkout/checkout-api --protocol tcp --port 443 -f`
                  }
                ],
                expected: 'Simulated evidence (offline model): `cilium status` reports `KubeProxyReplacement: True`, `Routing: Native`, `cilium bgp peers` shows ToR peer `10.10.0.1` `Established` advertising PodCIDR `10.244.12.0/24` and VIP `198.51.100.40/32`, and `hubble observe --verdict DROPPED` identifies `Policy denied (L3/L4)` with exact source/destination Kubernetes labels.',
                comparisonTable: {
                  title: 'Legacy kube-proxy + Calico iptables vs Cilium eBPF Datapath',
                  headers: ['Dimension', 'Legacy kube-proxy (iptables)', 'Cilium eBPF (kubeProxyReplacement=true)'],
                  rows: [
                    ['Service LB Lookup', 'O(N) netfilter chain traversal in PREROUTING/OUTPUT', 'O(1) BPF hash lookup at socket `connect()` or `tc` hook'],
                    ['Policy Model', 'IP-set / iptables rules rewritten on Pod IP churn', 'Numeric `CiliumIdentity` mapped to Pod labels in `ipcache`'],
                    ['L7 Visibility & Policy', 'Requires separate sidecar mesh (Istio/Envoy per Pod)', 'Node-local Envoy triggered selectively via eBPF + Hubble L7 flows'],
                    ['BGP Integration', 'External MetalLB or Calico BIRD daemon', 'Built-in BGP Control Plane v2 CRDs inside `cilium-agent`'],
                    ['Drop Troubleshooting', '`iptables -j LOG` / manual `tcpdump` across veths', 'Structured `hubble observe --verdict DROPPED` with Pod/DNS context']
                  ]
                },
                troubleshooting: [
                  {
                    symptom: 'Pods fail to resolve external DNS or reach `api.stripe.com` immediately after applying a `toFQDNs` `CiliumNetworkPolicy`',
                    causes: [
                      'The policy permitted `toFQDNs` on TCP/443, but forgot an explicit `toPorts` DNS inspection rule (`rules.dns`) on UDP/53 to `kube-dns`—without L7 DNS proxy interception, Cilium never learns the resolved IP mappings into `ipcache`.',
                      'Or the application caches DNS results longer than Cilium DNS `tofqdns-min-ttl`, or connects using an old IP before querying CoreDNS.'
                    ],
                    resolution: [
                      'Run `hubble observe --namespace <ns> --verdict DROPPED` to confirm whether UDP/53 or TCP/443 is denied.',
                      'Ensure the egress rule to `kube-dns` includes `rules: dns: [{ matchPattern: "..." }]` so Cilium DNS proxy populates `fqdn cache`, and verify `cilium-dbg fqdn cache list` inside the node agent.'
                    ]
                  },
                  {
                    symptom: 'External LoadBalancer VIP advertised via Cilium BGP reaches the node, but return packets are dropped or asymmetric across ToR switches in DSR mode',
                    causes: [
                      'Physical ToR switch SVIs enforce `strict` uRPF (Unicast Reverse Path Forwarding), dropping DSR return packets sourced with the VIP if the VIP route points to a different ECMP member or is absent from that SVI VRF.',
                      'BGP peer `gracefulRestart` or `CiliumBGPAdvertisement` selector missed the `LoadBalancerIPPool` label.'
                    ],
                    resolution: [
                      'Verify `cilium bgp routes advertised ipv4 unicast` shows the `/32` VIP from all nodes hosting backend Pods.',
                      'Confirm ToR switches use `loose` uRPF (or disable strict uRPF on Kubernetes transit VLANs), or switch Cilium `loadBalancer.mode` back to `snat` during validation.'
                    ]
                  }
                ],
                interviewQA: [
                  {
                    q: 'How does Cilium socket-level load balancing eliminate `kube-proxy` iptables overhead for Pod-to-ClusterIP traffic?',
                    a: 'Cilium attaches an eBPF program to Linux cgroup socket hooks (`connect()`, `sendmsg()`, `recvmsg()`). When a client application calls `connect(10.96.0.10:443)`, eBPF intercepts the syscall inside the client Pod context, performs an O(1) lookup in the `cilium_lb4_services_v2` / `backends` BPF hash maps, and rewrites the destination directly to a healthy backend Pod IP (`10.244.3.19:8443`) before the kernel even allocates an `sk_buff` or traverses `tc`/`netfilter` chains—eliminating per-packet DNAT overhead.',
                    difficulty: 'Principal'
                  },
                  {
                    q: 'Why is Cilium security enforcement resilient to rapid Pod autoscaling compared to traditional IP-based `iptables` CNIs?',
                    a: 'IP-based CNIs must re-render and atomically reload firewall chains across nodes every time Pods spin up or terminate with new IPs. Cilium assigns each unique set of security-relevant labels a numeric `CiliumIdentity`. When 500 replicas autoscale, they share the same `CiliumIdentity`, so only the lightweight `ipcache` IP-to-identity BPF map updates without touching policy rules.',
                    difficulty: 'Senior'
                  },
                  {
                    q: 'When inspecting a dropped connection with Hubble, what makes `hubble observe` superior to running `tcpdump` on a worker node?',
                    a: 'Running `tcpdump` only shows raw L2/L3/L4 headers without Kubernetes Pod identity, policy rule context, or which eBPF subsystem rejected the frame. Hubble reads Cilium eBPF event ring buffers directly, mapping every frame to source/destination Pod names, namespaces, numeric `CiliumIdentity`, L7 HTTP/DNS metadata, and the exact verdict reason (such as `Policy denied` or `CT: Map insertion failed`).',
                    difficulty: 'Senior'
                  }
                ],
                labExercise: {
                  title: 'Lab: Enforce Identity & DNS Policies and Trace Drops with Hubble',
                  objectives: [
                    'Deploy Cilium with Hubble enabled in an isolated lab cluster and inspect `CiliumIdentity` assignment.',
                    'Validate L3/L4/DNS `CiliumNetworkPolicy` enforcement using `hubble observe --verdict DROPPED`.'
                  ],
                  steps: [
                    'Install Cilium in a disposable Kind/k3d cluster with `--set hubble.enabled=true --set hubble.relay.enabled=true` and run `cilium status`.',
                    'Deploy a client Pod and a backend NGINX Pod; inspect `cilium-dbg identity list` and `cilium-dbg endpoint list` to map Pod labels to numeric identities.',
                    'Apply a `CiliumNetworkPolicy` permitting only HTTP `GET /health` via Envoy L7 rules (or DNS `toFQDNs`), test `POST` / unauthorized paths, and capture the exact drop/deny event in `hubble observe`.',
                    'Rollback by deleting the `CiliumNetworkPolicy` and verifying unrestricted connectivity returns.'
                  ]
                },
                references: [
                  { label: 'Cilium eBPF Datapath & Architecture', url: 'https://docs.cilium.io/en/stable/network/ebpf/intro/' },
                  { label: 'Cilium BGP Control Plane Guide', url: 'https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/' },
                  { label: 'Cilium Network Policy & Identity Security', url: 'https://docs.cilium.io/en/stable/security/policy/' },
                  { label: 'Hubble Observability Architecture', url: 'https://docs.cilium.io/en/stable/observability/hubble/' }
                ]
              },
              {
                id: 'k8s-calico-mtu-encap-tshoot',
                title: 'Calico Native BGP vs VXLAN/IPIP Encapsulation, MTU Math & Hybrid Firewall Integration',
                level: 'Principal',
                studyTime: '3h',
                tags: ['Calico', 'BGP', 'BIRD', 'VXLAN', 'IP-in-IP', 'MTU', 'Firewall', 'natOutgoing'],
                reviewDate: '2026-12-17',
                designBrief: 'Calculate exact Pod veth MTU under Native BGP vs IP-in-IP vs VXLAN, migrate BIRD full-mesh to Route Reflectors, and enforce symmetric return routing with perimeter NGFWs when natOutgoing is disabled.',
                overview: 'Project Calico offers flexible Layer 3 data planes ranging from pure native BGP (via BIRD) to IP-in-IP and VXLAN overlays. Misjudging encapsulation support on cloud/campus underlays, miscalculating Pod `veth` MTU by even 20 bytes, or leaving `natOutgoing` misaligned with enterprise NGFWs causes silent large-payload blackholes and asymmetric state drops. Senior architects must engineer Calico encapsulation, exact MTU math, Route Reflectors, and firewall integration deterministically.',
                keyConcepts: [
                  {
                    term: 'Native BGP vs IP-in-IP vs VXLAN',
                    detail: 'Native BGP (`encapsulation: None`) forwards raw Pod packets across L2/L3 ToRs with 0-byte overhead. IP-in-IP (IP Protocol 4) adds a 20-byte outer IPv4 header and fails on networks blocking protocol 4 (such as Azure VNet). VXLAN (UDP/4789) adds 50 bytes (Ethernet+IPv4+UDP+VXLAN) and traverses any IP fabric without BGP peering.'
                  },
                  {
                    term: 'CrossSubnet Encapsulation Mode',
                    detail: '`VXLANCrossSubnet` or `IPIPCrossSubnet` forwards traffic unencapsulated inside the same L2 subnet and encapsulates ONLY when crossing L3 router boundaries—minimizing tunnel CPU/MTU overhead within a rack while preserving reachability across L3 spines.'
                  },
                  {
                    term: 'Exact Encapsulation MTU Formula',
                    detail: 'Pod `veth` MTU MUST equal `Underlay_MTU - Encap_Overhead`. On a 1500B underlay: Native BGP = `1500`, IP-in-IP (IPv4) = `1480` (-20B), VXLAN (IPv4) = `1450` (-50B), WireGuard+VXLAN (IPv4) = `1390` (-60B WG -50B VXLAN). On IPv6 underlays, subtract an extra 20B (IPv6 header = 40B vs 20B IPv4).'
                  },
                  {
                    term: 'BIRD Full-Mesh vs BGP Route Reflectors (RR)',
                    detail: 'Calico defaults to an `O(N^2)` iBGP full mesh (`nodeToNodeMeshEnabled: true`). Above ~50–100 nodes, disable the full mesh and deploy redundant BGP Route Reflectors (`routeReflectorClusterID`) or peer nodes with ToR switches over eBGP.'
                  },
                  {
                    term: 'Hybrid Firewall Integration (natOutgoing vs Pod BGP Export)',
                    detail: 'With `natOutgoing: true` (default), Calico SNATs Pod egress to the node IP (`MASQUERADE`), hiding individual Pod identities from perimeter NGFWs. Setting `natOutgoing: false` preserves real Pod IPs for NGFW policy/logging, but requires advertising Pod CIDRs via BGP into the firewall/core VRF and ensuring symmetric return paths.'
                  }
                ],
                architectureDetails: [
                  'Why Oversized Pod MTUs Silently Blackhole TLS & Bulk Traffic: If a node interface is 1500B and Calico uses VXLAN (50B overhead), leaving `veth` MTU at 1500 causes Pods to send 1500B TCP segments (MSS 1460) with DF=1. Once wrapped in 50B VXLAN, the 1550B outer frame drops at the node NIC or physical switch—while ICMP pings (64B), DNS, and TCP SYN/ACK succeed completely!',
                  'Stateful Enterprise Firewall & `CrossSubnet` Asymmetry Hazard: If Calico Pods with `natOutgoing: false` reach an external service behind a stateful NGFW via a BGP-advertised `/26` per-node Pod block, ensure both legs traverse the same active firewall cluster (or active-active asymmetric state sync). Never mix `natOutgoing: false` on some IPPools with `true` on overlapping destination paths without deterministic NGFW security zones.',
                  'Preconditions & Operational Risk Warning: Updating `veth_mtu` in `felixconfiguration` or changing `IPPool` encapsulation (`IPIP` <-> `VXLAN` <-> `None`) does NOT retroactively modify `mtu` on running Pods—existing Pods keep their old `veth` MTU until deleted/recreated, and toggling encap mode across nodes sequentially causes mixed-encap blackholes between updated and non-updated nodes. Disabling `nodeToNodeMeshEnabled` before establishing `BGPPeer` sessions to Route Reflectors immediately severs cross-node Pod routing.',
                  'Deterministic Rollback: Snapshot `kubectl get ippool,bgpconfiguration,bgppeer,felixconfiguration -o yaml` prior to any change. To roll back a broken encapsulation or Route Reflector change, re-apply the saved YAML snapshot (`kubectl apply -f backup-calico-net.yaml`), verify `calicoctl node status` returns all peers `Established`, and perform a rolling restart of affected workloads (`kubectl rollout restart deploy ...`) if Pod MTUs drifted.'
                ],
                cliConfigs: [
                  {
                    title: 'Calico VXLAN / Native BGP IPPool, Exact MTU & Route Reflector Configuration',
                    platform: 'Calico Tigera Operator / Project Calico CRD (YAML)',
                    code: `apiVersion: operator.tigera.io/v1
kind: Installation
metadata:
  name: default
spec:
  calicoNetwork:
    mtu: 1450 # 1500 underlay - 50B IPv4 VXLAN overhead (use 1480 for IPIP, 1500 for Native BGP, 8950 for 9000 jumbo VXLAN)
    bgp: Enabled
    ipPools:
      - blockSize: 26
        cidr: 10.244.0.0/16
        encapsulation: VXLANCrossSubnet
        natOutgoing: Disabled # Preserve Pod IPs for enterprise NGFW (requires BGP export + symmetric return!)
        nodeSelector: all()
---
apiVersion: crd.projectcalico.org/v1
kind: BGPConfiguration
metadata:
  name: default
spec:
  logSeverityScreen: Info
  nodeToNodeMeshEnabled: false
  asNumber: 65200
  serviceClusterIPs:
    - cidr: 10.96.0.0/12
  serviceExternalIPs:
    - cidr: 198.51.100.0/24
---
apiVersion: crd.projectcalico.org/v1
kind: BGPPeer
metadata:
  name: peer-to-tor-rr
spec:
  peerIP: 10.20.0.1
  asNumber: 65001
# Rollback: kubectl apply -f backup-calico-installation-bgp.yaml`
                  },
                  {
                    title: 'Calico BGP, Tunnel Interface, MTU & Packet Capture Verification',
                    platform: 'Linux Worker Node & calicoctl (Diagnostic Only)',
                    code: `# 1. Check BIRD BGP peer session states and exported/imported Pod blocks
calicoctl node status
calicoctl get ippool -o wide

# 2. Verify actual Linux MTU on node NIC, tunnel device (tunl0 / vxlan.calico), and Pod cali* veths
ip -br link show | grep -E "eth0|ens|tunl0|vxlan.calico|cali"

# 3. Validate path MTU across nodes with DF=1 probe (1422 + 28 ICMP/IP = 1450B for VXLAN)
ping -M do -c 3 -s 1422 <REMOTE_POD_IP>
ping -M do -c 2 -s 1423 <REMOTE_POD_IP>

# 4. Verify encapsulation protocol on physical NIC (Protocol 4 = IPIP, UDP/4789 = VXLAN)
tcpdump -ni eth0 -c 20 "proto 4 or udp port 4789"`
                  }
                ],
                expected: 'Simulated evidence (offline model): `ip -br link show` reports `eth0` MTU `1500` and `vxlan.calico` / `cali*` MTU `1450`; `ping -M do -s 1422` succeeds with 0% loss while `1423` triggers `Frag needed and DF set (mtu = 1450)`; `calicoctl node status` shows ToR peer `10.20.0.1` `Established` importing `10.244.0.0/16` blocks.',
                comparisonTable: {
                  title: 'Calico Data Plane Modes & MTU Overhead Matrix (1500B Underlay)',
                  headers: ['Mode', 'Header Overhead', 'Pod veth MTU (1500 Underlay)', 'Underlay Requirements', 'Typical Enterprise Use Case'],
                  rows: [
                    ['Native BGP (`None`)', '0 bytes', '1500 bytes (or 9000 jumbo)', 'L2 adjacency or ToR BGP peering', 'On-prem bare-metal leaf-spine & max throughput'],
                    ['IP-in-IP (`IPIP`)', '20 bytes (IPv4)', '1480 bytes', 'Network must permit IP protocol 4', 'On-prem L3 routed fabrics without ToR BGP'],
                    ['VXLAN (`VXLAN`)', '50 bytes (IPv4)', '1450 bytes', 'Any L3 IP network permitting UDP/4789', 'Public cloud (Azure/AWS/GCP) & firewall traversal'],
                    ['WireGuard + VXLAN', '110 bytes (IPv4)', '1390 bytes', 'UDP/51820 + UDP/4789 permitted', 'Zero-trust encrypted Pod-to-Pod overlay across untrusted links']
                  ]
                },
                troubleshooting: [
                  {
                    symptom: 'Pods establish TCP handshakes and pass small HTTP `/healthz` checks, but large TLS handshakes or file uploads freeze indefinitely across nodes',
                    causes: [
                      'Calico `veth` MTU is set to `1500`, exceeding the physical `1500` underlay once VXLAN (`50B`) or IP-in-IP (`20B`) encapsulation is added.',
                      'A firewall or switch drops oversized frames silently or blocks ICMP Fragmentation Needed (Type 3 Code 4), breaking PMTUD.'
                    ],
                    resolution: [
                      'Inspect `ip link show` on worker nodes and inside affected Pods to verify `cali*` / `eth0` MTU equals `Underlay - Encap_Overhead`.',
                      'Set `calicoNetwork.mtu` to `1450` (VXLAN) or `1480` (IPIP) and perform a rolling restart of existing Pods so new `veth` pairs inherit the corrected MTU.'
                    ]
                  },
                  {
                    symptom: 'External traffic from Pods breaks immediately after setting `natOutgoing: Disabled` for enterprise firewall visibility',
                    causes: [
                      'The upstream enterprise NGFW or core router lacks a return route back to the Kubernetes Pod CIDR (`10.244.0.0/16`) via the cluster nodes.',
                      'Or `encapsulation: VXLAN` is used without BGP peering to the core, leaving Pod CIDRs unknown outside the cluster.'
                    ],
                    resolution: [
                      'Verify `calicoctl node status` and confirm the NGFW/core VRF receives Pod `/26` IPAM blocks (or aggregated CIDR) via BGP.',
                      'Add security policies permitting the Pod CIDR zone on the NGFW, or re-enable `natOutgoing: Enabled` as immediate rollback while fixing BGP return routing.'
                    ]
                  }
                ],
                interviewQA: [
                  {
                    q: 'Why does changing Calico `mtu` from `1500` to `1450` in `FelixConfiguration` fail to fix MTU blackholes for already-running Pods?',
                    a: 'Calico CNI sets the MTU on a Pod’s `veth` pair (`eth0` inside the Pod netns and `cali*` on the host) only at Pod creation time when the CNI `ADD` plugin executes. Updating `FelixConfiguration` or `Installation.spec.calicoNetwork.mtu` updates `tunl0`/`vxlan.calico` and future Pods, but existing Pods retain `1500` until evicted or restarted via a rolling deployment.',
                    difficulty: 'Principal'
                  },
                  {
                    q: 'Why would you choose Calico VXLAN over IP-in-IP in a public cloud or firewall-traversed Kubernetes cluster even though IPIP has less overhead?',
                    a: 'IP-in-IP uses IP Protocol 4, which lacks L4 ports and is commonly dropped by cloud SDN fabrics (such as Azure VNet), strict enterprise firewalls, and legacy ECMP hashers that only inspect TCP/UDP 5-tuples. VXLAN encapsulates frames in standard UDP destination port 4789, preserving outer source-port entropy for ECMP hashing and traversing cloud networks reliably despite its 50-byte overhead.',
                    difficulty: 'Senior'
                  },
                  {
                    q: 'What are the architectural requirements and risks of disabling `natOutgoing` in Calico to integrate with an enterprise NGFW?',
                    a: 'Disabling `natOutgoing` preserves original Pod IPs on egress so NGFWs can enforce identity/subnet policies and log real source Pods. However, it requires the core/NGFW to hold BGP routes back to every node’s Pod IPAM block (`blockSize: 26`), asymmetric return routing across multi-node clusters must be prevented around stateful NGFWs, and NGFW NAT/egress rules must cover the entire Pod CIDR.',
                    difficulty: 'Principal'
                  }
                ],
                labExercise: {
                  title: 'Lab: Reproduce and Resolve a Calico Encapsulation MTU Blackhole',
                  objectives: [
                    'Verify exact MTU calculations for IP-in-IP (`1480B`) and VXLAN (`1450B`) on a `1500B` underlay.',
                    'Prove why DF=1 frames exceeding effective path MTU fail while small ICMP/TCP SYN traffic passes.'
                  ],
                  steps: [
                    'In a 2-node lab cluster using VXLAN on a 1500B underlay, verify `ip -br link show` for `eth0`, `vxlan.calico`, and Pod `eth0`.',
                    'Temporarily test an oversized `ping -M do -s 1460` (1488B IP payload) across nodes to observe DF fragmentation errors or drops in `tcpdump`.',
                    'Set Calico `mtu: 1450`, roll-restart the test Deployment, and confirm `ping -M do -s 1422` succeeds across nodes with 0% packet loss.',
                    'Verify rollback readiness by capturing pre-change `calicoctl get ippool -o yaml`.'
                  ]
                },
                references: [
                  { label: 'Calico Determine Best Networking & Encapsulation', url: 'https://docs.tigera.io/calico/latest/networking/determine-best-networking' },
                  { label: 'Calico Configure MTU Reference', url: 'https://docs.tigera.io/calico/latest/networking/configuring/mtu' },
                  { label: 'Calico Configure VXLAN & IP-in-IP', url: 'https://docs.tigera.io/calico/latest/networking/configuring/vxlan-ipip' },
                  { label: 'Calico Configure BGP Peering & Route Reflectors', url: 'https://docs.tigera.io/calico/latest/networking/configuring/bgp' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'network-sre-reliability',
        name: 'Network SRE, Reliability & Blameless RCA',
        icon: '📈',
        summary: 'Quantitative reliability engineering for enterprise and cloud networks: SLIs, SLOs, SLAs, Error Budget burn-rate alerting, Change Failure Rate, Four Golden Signals, and blameless postmortems.',
        subcategories: [
          {
            id: 'slo-observability-rca',
            name: 'SLIs, SLOs, Error Budgets & Blameless RCA',
            summary: 'Designing meaningful network SLOs, multi-window burn-rate alerts, DORA Change Failure Rate gating, and separating Symptom vs Trigger vs Root Cause in blameless incident reviews.',
            topics: [
              {
                id: 'sre-sli-slo-blameless-rca',
                title: 'Network SRE: SLIs, SLOs, SLAs, Error Budgets, Golden Signals & Blameless RCA',
                level: 'Principal',
                studyTime: '3h',
                tags: ['SRE', 'SLI', 'SLO', 'SLA', 'Error Budget', 'Burn Rate', 'Golden Signals', 'RCA', 'CFR'],
                reviewDate: '2026-12-17',
                designBrief: 'Define path-level network SLIs (synthetics + Gateway 5xx + packet drops), alert on multi-window 14.4x/3x Error Budget burn rates, gate releases via CFR, and run blameless Symptom/Trigger/Root-Cause RCAs.',
                overview: 'Traditional network operations react to noisy SNMP threshold traps ("CPU > 80%", "interface down") that often miss real user degradation—or wake engineers at 03:00 for redundant link flaps that had zero customer impact. Network SRE aligns operational focus with user-visible reliability using well-defined SLIs, realistic SLOs backed by Error Budgets and multi-window burn-rate alerts, Change Failure Rate (CFR) tracking, the Four Golden Signals, and rigorous Blameless Postmortems that separate Symptom, Trigger, and systemic Root Cause.',
                keyConcepts: [
                  {
                    term: 'SLI vs SLO vs SLA',
                    detail: 'SLI (Service Level Indicator) is the exact empirical metric (e.g., `good_synthetic_probes / valid_probes` across WAN/Ingress paths or p99 DNS resolution latency). SLO (Service Level Objective) is the internal reliability target over a rolling window (e.g., `99.95%` over `28 days`). SLA (Service Level Agreement) is a legal/financial contract strictly looser than the internal SLO (e.g., `99.9%`) so internal alerts fire well before customer credits trigger.'
                  },
                  {
                    term: 'Error Budget & Multi-Window Burn-Rate Alerting',
                    detail: 'Error Budget = `100% - SLO` (for `99.9%` over 30 days = `43.2 minutes` of bad minutes/requests). Burn rate `1x` consumes the budget exactly at day 30; `14.4x` consumes 2% in 1 hour (page immediately!), while `3x` consumes 5% in 1 day (ticket). Multi-window checks (e.g., 5m AND 1h fast-burn) eliminate flapping false pages while catching sharp outages fast.'
                  },
                  {
                    term: 'Four Golden Signals Applied to Networks',
                    detail: 'Latency (separate successful-flow RTT/DNS p99 from fast-fail TCP RST/5xx errors!), Traffic (Gbps, PPS, CPS, active BGP prefixes), Errors (interface CRC/fcs, packet drops, TLS failures, HTTP 502/504 at Ingress/LB), and Saturation (egress queue drops, `nf_conntrack`/NAT table utilization, TCAM %, ECMP member utilization).'
                  },
                  {
                    term: 'Change Failure Rate (CFR) & Release Gating',
                    detail: 'CFR = `(network changes causing incident, emergency rollback, or degraded SLO) / (total network changes)`. High CFR signals missing automated validation (Batfish/pyATS pre-checks, canary rings). When an Error Budget hits zero, non-emergency feature/topology changes freeze and engineering pivots exclusively to reliability automation.'
                  },
                  {
                    term: 'Blameless RCA: Symptom vs Trigger vs Root Cause',
                    detail: 'Symptom = observable impact ("Checkout p99 rose to 4.8s; 12% Ingress 504s"). Trigger = the proximate event ("Engineer pushed BGP MED change at 14:02 UTC"). Root Cause(s) = latent systemic flaws ("Secondary WAN tunnel lacked MTU clamping and pre-change synthetic validation, and lacked an automated canary abort gate"). Human error is a symptom of missing guardrails, never a root cause.'
                  }
                ],
                architectureDetails: [
                  'Measuring the Right Network SLI: Avoid defining network SLIs from single-device CPU or non-impacting redundant port flaps. Measure path-level SLIs as close to users/workloads as possible: blackbox synthetic probes (TCP/TLS/DNS/HTTP across every hub/branch/Ingress path) combined with Ingress/Gateway error ratios (`5xx` + connection resets) and tail-drop counters.',
                  'Why Averages Hide Network Outages: A regional WAN link experiencing 3% microburst packet loss may keep mean ping RTT at 22 ms while TCP retransmissions push p99 TLS/API latency from 80 ms to 3,500 ms. Always express latency SLIs via histogram quantiles (`p95`/`p99`) or explicit "good requests under T ms" thresholds.',
                  'Preconditions & Operational Risk Warning: Enforcing error-budget change freezes or automated canary aborts requires validated, high-signal SLIs with synchronized NTP clocks and reliable health telemetry—otherwise broken monitoring probes falsely freeze critical security patching. Conversely, running blameless postmortems as punitive blame sessions ("engineer forgot X") suppresses incident reporting and guarantees repeat outages.',
                  'Deterministic Rollback & Mitigation Protocol: During an active SLO fast-burn page (`>14.4x`), prioritize Mean Time to Recover (MTTR) over immediate root-cause forensics: (1) correlate recent changes within the trigger window (`git log` / NetBox / CI/CD), (2) execute the pre-tested rollback (e.g., revert BGP policy, restore Ingress/Gateway route, drain failed ECMP node) to stop error-budget burn, (3) capture ephemeral diagnostic state (`tcpdump`, `hubble`, `show tech`) asynchronously, and (4) complete the blameless postmortem within 48 hours.'
                ],
                cliConfigs: [
                  {
                    title: 'Network SLO Multi-Window Burn-Rate Alerting Rules (Prometheus / Alertmanager)',
                    platform: 'Prometheus Recording & Alerting Rules (YAML)',
                    code: `groups:
  - name: network_edge_slo_rules
    rules:
      # 1. SLI Recording Rule: Good Ingress + WAN synthetic probes / Total valid probes
      - record: net:edge_probe_error_ratio:rate5m
        expr: |
          1 - (
            sum(rate(probe_success{job="blackbox-wan-ingress"}[5m]))
            / sum(rate(probe_success{job="blackbox-wan-ingress"}[5m]) >= 0)
          )
      - record: net:edge_probe_error_ratio:rate1h
        expr: |
          1 - (
            sum(rate(probe_success{job="blackbox-wan-ingress"}[1h]))
            / sum(rate(probe_success{job="blackbox-wan-ingress"}[1h]) >= 0)
          )

      # 2. Fast-Burn Page Alert (99.9% SLO -> error budget 0.001; 14.4x burn = 0.0144 error ratio)
      # Requires BOTH 1h AND 5m windows exceeding 14.4x to avoid paging on brief spikes
      - alert: NetworkEdgeSLOFastBurnPage
        expr: |
          net:edge_probe_error_ratio:rate1h > (14.4 * 0.001)
          and
          net:edge_probe_error_ratio:rate5m > (14.4 * 0.001)
        for: 2m
        labels:
          severity: page
          slo: "99.9-30d"
        annotations:
          summary: "Network Edge SLO burning >14.4x (2% monthly budget/hr)"
          runbook: "Check recent CI/CD/BGP changes and execute deterministic rollback first."

# Rollback: kubectl -n monitoring delete prometheusrule network-edge-slo-rules`
                  },
                  {
                    title: 'Blameless Network Postmortem & Error Budget Accounting Template',
                    platform: 'Incident Postmortem Record (YAML / GitOps Artifact)',
                    code: `incident_id: INC-2026-1217-WAN
slo_impact:
  target_slo: "99.95% (21.6m monthly error budget)"
  burn_consumed: "11.4m (52.8% of 30d budget)"
  change_failure_counted: true
classification:
  symptom: "EU-West branch users observed 18% HTTPS timeouts and p99 latency spike from 45ms to 4.1s between 14:04 and 14:15 UTC."
  trigger: "Scheduled BGP local-preference adjustment (CHG-8841) shifted egress from Circuit-A to Circuit-B."
  root_causes:
    - "Latent infrastructure gap: Circuit-B traversed an undocumented 1400B IPsec overlay where ICMPv4 Type 3 Code 4 (Frag Needed) was dropped by an ACL."
    - "Missing pre-flight CI gate: Pre-change synthetic check validated only ICMP 64B ping rather than DF=1 1460B MSS path probing."
    - "Missing canary ring: Change applied globally to all 18 branches simultaneously instead of 1 canary site."
remediation_actions:
  - id: AI-01
    action: "Enforce tcp adjust-mss 1360 and permit ICMP Frag Needed on all IPsec tunnel templates."
    owner: "net-arch-team"
    type: "prevent"
  - id: AI-02
    action: "Add DF=1 MTU probe + 1-site canary wait gate to CI/CD pipeline before fleet push."
    owner: "net-sre-team"
    type: "detect_mitigate"`
                  }
                ],
                expected: 'Simulated evidence (offline SRE model): With a `99.9%` 30-day SLO (`0.001` error budget = `43.2` minutes), a `1.5%` probe failure ratio (`15x` burn rate) triggers `NetworkEdgeSLOFastBurnPage` only when both `1h` and `5m` windows breach `0.0144`, preventing false pages on a 30-second BGP convergence micro-blip while catching sustained partial packet loss within minutes.',
                comparisonTable: {
                  title: 'Legacy NMS Threshold Alerting vs Network SRE SLO Burn-Rate Alerting',
                  headers: ['Dimension', 'Legacy Threshold Alerting', 'Network SRE SLO + Burn-Rate'],
                  rows: [
                    ['Primary Signal', 'Device CPU %, memory, single interface down', 'User/path-facing SLIs (probe success, p99 latency, Ingress 5xx/drops)'],
                    ['Redundant Link Flap', 'Pages on-call even when ECMP/HA absorbs 0% loss', 'Logged as capacity degradation/ticket; pages ONLY if user SLO burns'],
                    ['Gray Failures (1–3% Loss)', 'Missed entirely (`UP/UP` interface stays green)', 'Caught immediately via p99 latency & synthetic probe error burn'],
                    ['Change Risk Governance', 'Manual CAB calendar approvals', 'Automated Error Budget freeze + Change Failure Rate (CFR) feedback']
                  ]
                },
                troubleshooting: [
                  {
                    symptom: 'Engineers suffer severe pager fatigue from interface/CPU alerts while customers still report "silent" brownouts that never triggered a page',
                    causes: [
                      'Alerts are bound to raw infrastructure causes (redundant port flaps, CPU spikes) rather than user-facing SLIs.',
                      'Monitoring uses 5-minute averages and small ICMP pings that stay green during 2% microburst tail drops or MTU blackholes.'
                    ],
                    resolution: [
                      'Re-anchor paging alerts on multi-window SLO burn rates driven by payload-realistic synthetic probes + Ingress error ratios.',
                      'Downgrade redundant single-link flaps to automated tickets/self-healing workflows unless ECMP capacity saturation threatens SLO.'
                    ]
                  },
                  {
                    symptom: 'Repeated network outages share the same postmortem conclusion: "Operator made a typo in BGP route-map; reminded team to double-check CLI"',
                    causes: [
                      'Postmortem stopped at the Trigger ("human error") instead of uncovering systemic Root Causes (manual CLI edits without schema validation, dry-run diff, or canary rollback).'
                    ],
                    resolution: [
                      'Reframe the RCA: treat manual CLI exposure as the Root Cause, prohibit manual production route-map edits without GitOps CI checks (Batfish/YAML schema), and require pre-tested rollback gates.'
                    ]
                  }
                ],
                interviewQA: [
                  {
                    q: 'Why should an enterprise platform set its internal Network SLO strictly tighter than its external customer SLA, and how do Error Budgets govern velocity?',
                    a: 'An SLA carries contractual or financial penalties when breached; setting the internal SLO tighter (e.g., 99.95% SLO vs 99.9% SLA) creates an operational safety margin so engineering alerts and freezes trigger before external obligations are violated. The Error Budget (`1 - SLO`) turns reliability into a shared quantitative resource: while budget remains, teams deploy network upgrades and topology changes rapidly; if unplanned outages exhaust the budget, non-emergency feature changes freeze until automated safeguards restore margin.',
                    difficulty: 'Principal'
                  },
                  {
                    q: 'In a network postmortem, how do you cleanly distinguish Symptom, Trigger, and Root Cause when a BGP change causes a regional outage?',
                    a: 'The Symptom is what users/SLIs experience (e.g., "14% packet loss and API timeouts in US-East for 12 minutes"). The Trigger is the immediate event that initiated the transition (e.g., "BGP route-map change CHG-104 shifted traffic to backup peer"). The Root Cause comprises the underlying systemic flaws—such as missing automated prefix-limit validation, lack of canary rollout, and unmonitored backup link saturation—that allowed a single change to cascade into a major outage.',
                    difficulty: 'Principal'
                  },
                  {
                    q: 'Why is multi-window burn-rate alerting preferred over static "latency > X ms" or "error rate > 1%" alerts?',
                    a: 'Static error-rate thresholds either miss slow degradations (0.2% errors for 3 weeks exhausts a 99.9% SLO silently) or cause alert storms during short 30-second Failover events. Multi-window burn-rate rules require both a long window (e.g., 1h) and a short confirmation window (5m) to breach the target burn rate (e.g., 14.4x), guaranteeing rapid paging for true outages and instant alert clearance once rollback succeeds.',
                    difficulty: 'Senior'
                  }
                ],
                labExercise: {
                  title: 'Lab: Calculate Network Error Budgets & Author a Blameless RCA',
                  objectives: [
                    'Compute monthly error budgets and multi-window burn-rate thresholds for `99.9%` vs `99.99%` network SLOs.',
                    'Convert a blame-heavy incident summary into a structured blameless RCA separating Symptom, Trigger, and systemic Root Causes.'
                  ],
                  steps: [
                    'Calculate total allowed downtime/bad probes over 30 days (43,200 minutes) for `99.9%` (43.2 min) and `99.99%` (4.32 min).',
                    'Determine the error ratio corresponding to a `14.4x` burn rate on a `99.9%` SLO (`14.4 * 0.001 = 1.44%`) and trace why a 10-minute outage consumes ~33% of a `99.99%` budget.',
                    'Take a simulated outage where an engineer pasted a wrong VLAN/trunk allowed-list during a maintenance window and author a blameless RCA identifying 3 systemic root causes (e.g., no `switchport trunk allowed vlan add` linter, no pre-commit diff, no dead-man timer rollback).'
                  ]
                },
                references: [
                  { label: 'Google SRE Book: Service Level Objectives', url: 'https://sre.google/sre-book/service-level-objectives/' },
                  { label: 'Google SRE Workbook: Implementing SLOs & Burn-Rate Alerts', url: 'https://sre.google/workbook/implementing-slos/' },
                  { label: 'Google SRE Book: Monitoring Distributed Systems (Four Golden Signals)', url: 'https://sre.google/sre-book/monitoring-distributed-systems/' },
                  { label: 'Google SRE Book: Postmortem Culture (Blameless RCA)', url: 'https://sre.google/sre-book/postmortem-culture/' }
                ]
              }
            ]
          }
        ]
      }
    ]
  });
}
