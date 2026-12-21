# Content Quality Audit Report (`CONTENT_QUALITY_REPORT.md`)

- Generated: 2026-12-21T17:08:14.323Z
- Topics Audited: **1789** across **12** domains
- **Confirmed Errors:** 0
- **Potential Inconsistencies:** 0
- **Manual Review Required:** 0
- **Missing Information:** 540
- **Informational Warnings:** 1155

- Desktop EN Knowledge Base Export: `22 655 674 bytes`, Missing topics: **0**

## Categorized Finding Counts

| Bucket | Code | Count | Meaning |
|---|---|---:|---|
| `missingInformation` | `MISSING_DESIGN_BRIEF` | 435 | Baseline/early topics without explicit `designBrief` (mainly legacy domains; prioritized alongside depth expansions) |
| `missingInformation` | `MISSING_EXPECTED_OUTPUT` | 105 | Legacy/non-Batch topics omitting explicit `expected` verification block |
| `informationalWarnings` | `MISSING_PLATFORM_VERSION` | 323 | CLI platform label lacks explicit OS release number |
| `informationalWarnings` | `MISSING_RISK_OR_PREREQ` | 504 | Baseline topics missing explicit precondition/risk note in `architectureDetails` |
| `informationalWarnings` | `MISSING_ROLLBACK_NOTE` | 176 | Configuration/verification blocks lacking explicit rollback/backout guidance |
| `informationalWarnings` | `VAGUE_CLI_PLATFORM` | 149 | CLI platform label missing clear OS/tool token |
| `informationalWarnings` | `MISSING_LAB_PREREQUISITES` | 3 | MISSING_LAB_PREREQUISITES |

## What Static Analysis Cannot Detect (Requires Human/Lab Review)

- Live vendor CLI semantic compilation and hardware ASIC/version-specific command availability (must be verified on target OS/lab or official docs).
- Authentic prose accuracy when statements are technically flawed without trigger phrases (addressed by manual sampling & independent review).
- Semantic cross-device routing/ACL/NAT reachability, return-path symmetry, and subtle logic flaws that parse syntactically clean without failing static rules.
- Interactive web-portal UI/JS-SPA documentation accuracy where automated HTTP checks only verify 200 shell or login redirects.
- Runtime Linux kernel namespace, Containerlab FRR/cEOS, eBPF dataplane, and physical transceiver/PoE behavior (requires Linux/hardware labs).

## 1. Confirmed Errors (Must Fix Before Release) (0)

_None detected._

## 2. Potential Inconsistencies (0)

_None detected._

## 3. Manual Review Required (0)

_None detected._

## 4. Missing Information (540)

- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/lag-mlag-architecture/lacp-mlag-vpc-vsx`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/lag-mlag-architecture/lacp-mlag-vpc-vsx`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/l2-security-macsec/l2-security-dai-macsec`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/l2-security-macsec/l2-security-dai-macsec`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/evpn-vxlan-overlay/evpn-vxlan-architecture`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/evpn-vxlan-overlay/evpn-vxlan-architecture`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/monitoring-observability/wireshark-packet-analysis/wireshark-tcp-tls-diagnostics`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/monitoring-observability/wireshark-packet-analysis/wireshark-tcp-tls-diagnostics`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/monitoring-observability/telemetry-snmp-gnmi/solarwinds-vs-gnmi-observability`: Topic has no structured designBrief.
- ... plus 505 more in `CONTENT_QUALITY_REPORT.json`.

## 5. Informational Warnings (Summary Sample) (1155)

- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive#cli[0]`: Platform "Cisco IOS-XE / Arista EOS / Aruba AOS-CX Pattern" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive#cli[1]`: Platform "HPE Aruba AOS-CX" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards#cli[0]`: Platform "Cisco IOS-XE / Arista EOS" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/lag-mlag-architecture/lacp-mlag-vpc-vsx#cli[0]`: Platform "Arista EOS" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp#cli[0]`: Platform "Cisco IOS-XE" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/l2-security-macsec/l2-security-dai-macsec#cli[0]`: Platform "Cisco IOS-XE" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas#cli[0]`: Platform "Cisco IOS-XE" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures#cli[0]`: Platform "Cisco IOS-XE / NX-OS / Arista EOS" omits explicit OS/software version.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection#cli[0]`: Platform "Cisco IOS-XE / FRR / Arista EOS Pattern" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart#cli[0]`: Platform "Cisco IOS-XR / FRRouting / Arista EOS Concept" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/evpn-vxlan-overlay/evpn-vxlan-architecture#cli[0]`: Platform "Arista EOS / Cisco NX-OS Pattern" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion#cli[0]`: Platform "Arista EOS / Cisco IOS-XE / NX-OS" omits explicit OS/software version.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr#cli[0]`: Platform "Arista EOS / Cisco IOS-XR" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa#cli[0]`: Platform "Cisco IOS-XR / Optical Line System Concept" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr#cli[0]`: Platform "Cisco IOS-XE / Arista EOS / Junos" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd#cli[0]`: Platform "Cisco IOS-XE / Arista EOS Pattern" omits explicit OS/software version.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase#cli[0]`: Platform "Cisco IOS-XE Pattern" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/monitoring-observability/telemetry-snmp-gnmi/solarwinds-vs-gnmi-observability`: No explicit preconditions or operational risk warning detected in architectureDetails.
- ... plus 1120 more in `CONTENT_QUALITY_REPORT.json`.
