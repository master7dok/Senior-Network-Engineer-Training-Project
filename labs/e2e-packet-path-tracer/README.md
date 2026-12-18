# End-to-End Hybrid & Kubernetes Packet Path Tracer (`Python 3.11+` Stdlib Only)

Models hop-by-hop packet delivery and isolates exact failure signatures across Scenarios A–D offline.

## Failure Conditions Modeled
1. **`PMTUD_BLACKHOLE_MISSING_MSS_CLAMP`:** Catches IPsec/GRE tunnels lacking TCP MSS clamping (`1360`/`1436`).
2. **`AWS_TGW_ASYMMETRIC_AZ_DROP`:** Flags Multi-AZ TGW Inspection attachments missing `ApplianceModeSupport=enable`.
3. **`F5_ONEARM_TRIANGLE_DROP`:** Detects one-arm F5 VSs missing `SNAT AutoMap`/Pool.
4. **`ANYCAST_PER_PACKET_ECMP_SPLIT`:** Catches `per-packet` ECMP splitting `TCP/53` flows across Anycast DDI members.
5. **`CILIUM_STRICT_RP_FILTER_DROP` & `ETP_CLUSTER_HIDES_CLIENT_IP`:** Isolates `rp_filter=1` OS drops and SNAT IP masking.

## Usage
```bash
python3 -B labs/e2e-packet-path-tracer/trace_e2e_path.py --format json
python3 -B labs/e2e-packet-path-tracer/test_e2e_tracer.py
```
