# Kubernetes Network Connectivity Evidence Analyzer Lab

**Cloud-Native & CNI Troubleshooting Lab · 45 minutes · Offline Python 3.11+ validation**

## Business Objective

Correlate Kubernetes control-plane objects (`Service`, `EndpointSlice`, `Pod`) with **Cilium/Calico** CNI parameters, Linux kernel telemetry (`nf_conntrack`, `rp_filter`, `ip route`), CoreDNS `ndots` metrics, and Hubble policy verdicts (`cluster_evidence.json`) to rapidly isolate silent production connectivity blackholes.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`). Zero pip dependencies and zero cluster API calls.
- **Offline Synthetic Data**: Uses RFC 5737 TEST-NET gateway IPs (`192.0.2.1`, `192.0.2.21`–`23`) and synthetic cluster pod CIDRs (`10.244.1.0/24`–`10.244.3.0/24`).

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_k8s_evidence.py` | Offline K8s/CNI/Linux connectivity root-cause analyzer with `stderr` logging, JSON/Markdown output, and threshold exit gating. |
| `cluster_evidence.json` | Synthetic 3-node Cilium/Calico cluster evidence bundle containing healthy baseline objects plus 7 seeded failure classes. |
| `test_k8s_evidence.py` | `unittest` suite validating clean cluster pass, all 7 K8s/CNI fault types, malformed schema handling, and CLI exit codes. |
| `README.md` | Lab guide, usage commands, expected output summary, exit codes, operational guardrails, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown root-cause report against `cluster_evidence.json` (returns exit code `2` due to `CRITICAL` failures):
   ```sh
   python3 labs/k8s-connectivity-evidence/analyze_k8s_evidence.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/k8s-connectivity-evidence/analyze_k8s_evidence.py`.)

2. Emit structured JSON or write Markdown to disk via `--out`:
   ```sh
   python3 labs/k8s-connectivity-evidence/analyze_k8s_evidence.py --format json
   python3 labs/k8s-connectivity-evidence/analyze_k8s_evidence.py --format md --fail-on none --out /tmp/k8s_report.md
   ```

3. Run the unit test suite:
   ```sh
   python3 labs/k8s-connectivity-evidence/test_k8s_evidence.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `k8s-node-01` & `prod-core/svc-clean-api`: Healthy baseline (`Cilium VXLAN` MTU `1450 <= 1450`, `rp_filter=2`, `1/1` Ready endpoint, `FORWARDED` Hubble flows).
- `k8s-node-02`: `CRITICAL` `nf_conntrack` exhaustion (`96.44%`, `+143` insert failures, `+88` drops) and `CRITICAL` `rp_filter=1` asymmetric drops (`+512` rpf drops under native BGP routing).
- `k8s-node-03`: `CRITICAL` Calico VXLAN + WireGuard MTU violation (`cni_mtu=1450 > 1390`), `CRITICAL` `blackhole 10.244.99.0/24` FIB entry, missing peer pod CIDR route to `10.244.2.0/24`, and `WARN` `nf_conntrack` saturation (`87.74%`).
- `prod-checkout/svc-checkout-api`: `CRITICAL` empty EndpointSlice correlated to `CrashLoopBackOff` pod, plus `CRITICAL` `415` Hubble `POLICY_DENIED` drops on TCP/8443.
- `ingress/svc-edge-gateway`: `CRITICAL` `externalTrafficPolicy=Local` blackhole on `k8s-node-02` and `k8s-node-03` (zero local Ready pods).
- `prod-auth/svc-auth-token`: `WARN` partial EndpointSlice degradation (`1/2` Ready).
- `kube-system/coredns`: `CRITICAL` `ndots=5` search-path amplification (`0.68` NXDOMAIN ratio, `+19` SERVFAIL, `+7` upstream timeouts).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Cluster healthy, or findings strictly below `--fail-on` threshold (or `--fail-on none`). |
| `1` | Unreadable file, malformed JSON, invalid `pod_cidr`, duplicate node names, or missing required keys. |
| `2` | Connectivity finding meets or exceeds `--fail-on` threshold (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Live Node Kernel Sysctl & CNI MTU Changes Disrupt Active Pods:** Lowering `cni_mtu` or restarting `cilium-agent`/`calico-node` on an uncordoned worker node interrupts established TCP flows and BGP sessions.

1. **Preconditions before cluster remediation:**
   - Run `kubectl get endpointslices -A`, `cilium status`, and `hubble observe --verdict DROPPED --last 100` to capture live baseline before edits.
   - Cordon and gracefully drain worker nodes (`kubectl cordon <node> && kubectl drain <node> --ignore-daemonsets --delete-emptydir-data`) before changing `nic_mtu`, `cni_mtu`, or `net.ipv4.conf.*.rp_filter`.
2. **Deterministic Rollback Procedure:**
   - **Cilium / Calico Policies:** Export `kubectl get cnp,ccnp -A -o yaml > pre-cnp-backup.yaml` prior to edits and restore via `kubectl apply -f pre-cnp-backup.yaml`.
   - **Service `externalTrafficPolicy`:** Revert via `kubectl patch svc <name> -n <ns> -p '{"spec":{"externalTrafficPolicy":"Cluster"}}'`.
   - **Node `sysctl` / MTU:** Restore `/etc/sysctl.d/99-k8s-net.conf` and reload `sysctl --system` (or revert Helm values `cilium upgrade --rollback` / `kubectl rollout undo daemonset/cilium -n kube-system`).

## Practical Assignment (Step-by-Step)

1. Run `analyze_k8s_evidence.py --format json` and inspect `counts_by_category`.
2. Copy `cluster_evidence.json` to a temporary file and resolve all `CRITICAL` faults across nodes, EndpointSlices, CoreDNS `ndots`, and Hubble policy drops.
3. Re-run with `--evidence <your_copy.json>` and confirm status transitions to `WARN` (`87.74%` conntrack + `1/2` Ready endpoints on `svc-auth-token`).
4. Bring `auth-token-5c4d-222` to `ready: true`, raise `k8s-node-03` `conntrack.max` to `262144`, and equalize node MTUs to confirm `status == "HEALTHY"` (exit code `0`).

## Extension Exercises

1. **IPv6 Dual-Stack & Geneve Support:** Add IPv6 `pod_cidr` checks and `60`/`78`-byte IPv6 VXLAN/Geneve overhead calculation to `_evaluate_nodes`.
2. **NetworkPolicy Default-Deny Audit:** Parse exported `CiliumNetworkPolicy` JSON blocks to flag ingress-facing namespaces lacking an explicit ingress policy.
