# SD-WAN technical review queue · QA2

2026-12-20 · 125 lessons · device executions 0.

Read the [source matrix](SDWAN_SOURCE_MATRIX.md) for precise claim scope. This screen flags prose using keywords. It does not evaluate CLI correctness or assign verification status automatically. Partial means an individual claim was checked. Every row still needs exact platform, build and authoritative section review.

For each lesson, record the configured release on each component, separate controller advertisements from local route installation and actual forwarding, then compare the evidence before and after the proposed change. Treat every example as simulated evidence. Confirm prerequisites, failure impact and a tested recovery path before any lab change.

| Lesson | Review | Screening flags | CLI / Q&A entries |
|---|---|---|---|
| sdwan5d1-arch-evolution-vs-mpls | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-manager-vmanage | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-controller-vsmart | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-validator-vbond | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-plane-separation | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-hosting-models | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-cedge-vs-vedge | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-platform-c8200-c8300 | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-platform-c8500-hub | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-platform-c8000v-cloud | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-modern-vs-legacy-terms | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-design-50site-mfg | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-arch-multivendor-comparison | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-system-ip-site-id | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-pki-root-ent-ca | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-device-certs-whitelist | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-pnp-ztp-flow | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-manual-bootstrap | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-dtls-tls-control | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-vbond-redundancy | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-controller-affinity | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-nat-types-stun | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-cert-expiry-renewal | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-control-firewall-ports | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-onb-tshoot-control-down | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-vpn-0-transport-design | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-vpn-512-mgmt-oob | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-vpn-service-segmentation | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-vpn-tunnel-interface-opts | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-tloc-anatomy-colors | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-tloc-restrict-matrix | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-tloc-extension-l2-l3 | partial | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-tloc-carrier-nat-public | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-bfd-liveness-architecture | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-bfd-tuning-flaps | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-ipsec-key-rotation-ike | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-mtu-pmtud-mss-clamping | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-session-lifecycle | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-route-types-vroute | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-bestpath-order-full | partial | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-admin-dist-preference | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-origin-codes-protocol | partial | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-tloc-preference-weight | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-send-backup-paths | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-route-aggregation | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-filtering-scaling | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-graceful-restart-dr | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-tloc-down-blackhole | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-bfd-pair-matrix | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-omp-worked-examples-20 | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-service-bgp-design | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-service-ospf-design | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-service-eigrp-legacy | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-omp-bgp-loop-prev | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-omp-ospf-loop-prev | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-dual-edge-dc-ha | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-static-tracking-sla | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-vrf-leaking-shared-svc | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-default-route-design | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-rt-tshoot-asym-loops | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-cfg-groups-feature-profiles | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-cfg-legacy-templates-mig | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-cfg-variables-csv-hygiene | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-cfg-cli-addon-risks | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-central-vs-local | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-lists-taxonomy | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-ctrl-hub-spoke | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-ctrl-regional-mesh | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-ctrl-extranet-svc | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-ctrl-tloc-pinning | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-data-order-eval | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-data-pbr-nat | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-data-cflowd-mirror | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-local-ctrl-bgp-ospf | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-pol-tshoot-commit-rollback | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-aar-sla-class-design | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-aar-probe-math-timers | partial | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-aar-brownout-vs-blackout | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-aar-preferred-fallback | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-aar-nbar-dpi-first-pkt | open | defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-aar-tshoot-wrong-path | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-qos-architecture-c8k | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-qos-llq-cbwfq-design | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-qos-adaptive-tunnel-qos | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-qos-dscp-outer-copy | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-qos-calc-oversubscription | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-appqoe-tcp-dre-fec | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-appqoe-lossy-satellite-lte | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-dia-architecture | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-central-vs-dia-exit | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-zbfw-vpn-zones | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-utd-ips-urlf | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-tls-ssl-decryption | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-sig-sse-integration | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-sase-architecture | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-ot-plant-segmentation | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-pairwise-ipsec-keys | partial | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-control-hardening | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-ddos-copp-wan | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-sec-tshoot-zbfw-nat-drop | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-mrf-architecture-regions | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-mrf-migration-flat | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-cloud-onramp-saas | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-cloud-onramp-aws | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-cloud-onramp-azure | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-cloud-onramp-gcp | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-cloud-colo-megaport | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-ha-manager-cluster | open | absolute claims, recovery | 2 / 4 |
| sdwan5d1-ha-controller-dr | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-ha-branch-dual-edge | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-ha-graceful-maintenance | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-ha-backup-restore-test | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-ops-show-sdwan-matrix | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-ops-packet-trace-fia | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-ops-analytics-telemetry | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-ops-upgrade-campaign-50 | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-ops-controller-upgrade-order | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-ops-rma-device-replace | open | absolute claims, defaults, version scope, recovery | 2 / 4 |
| sdwan5d1-auto-rest-api-auth | open | absolute claims, defaults, recovery | 2 / 4 |
| sdwan5d1-auto-python-inventory | open | absolute claims, defaults, recovery | 2 / 4 |
| sdwan5d1-auto-ansible-terraform | open | absolute claims, defaults, recovery | 2 / 4 |
| sdwan5d1-mig-mpls-to-sdwan-phases | open | absolute claims, version scope, recovery | 2 / 4 |
| sdwan5d1-fin-tco-roi-circuit-math | open | absolute claims, recovery | 2 / 4 |
| sdwan5d1-car-design-defense-rubric | open | absolute claims, recovery | 2 / 4 |
| sdwan5d1-car-major-incident-comms | open | absolute claims, recovery | 2 / 4 |
