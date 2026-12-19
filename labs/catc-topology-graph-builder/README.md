# CDP/LLDP Topology Graph Builder & Redundancy Auditor (`labs/catc-topology-graph-builder`)

Offline **Python 3.11+ stdlib-only** adjacency graph builder ingesting synthetic CDP/LLDP links to prove dual-parent physical uplink diversity, expose single-uplink closet SPOFs, flag downgraded link speeds (`100M` on `1G`/`10G`), detect duplicate neighbor hostnames, and identify stale CDP cache discrepancies.

> **Offline Simulation Only:** Evaluates `sample_input.json` (zero live CDP/SSH scraping).

## Usage
```bash
python3 -B build_catc_topology.py --input sample_input.json
python3 -B -m unittest test_catc_topology_graph.py
```
