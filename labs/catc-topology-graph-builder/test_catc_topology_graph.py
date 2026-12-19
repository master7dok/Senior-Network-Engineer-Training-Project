import json
import unittest
from pathlib import Path

from build_catc_topology import build_and_audit_topology


class TestTopologyGraphBuilder(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_flags_spof_duplicate_hostname_speed_drop_and_stale(self):
        res = build_and_audit_topology(self.data)
        types = {a["type"] for a in res["anomalies"]}
        self.assertEqual(types, {"LINK_DOWN", "SPEED_DEGRADED", "STALE_CDP_LLDP", "DUPLICATE_HOSTNAME", "SINGLE_UPLINK_SPOF"})

    def test_healthy_dual_homed_access_passes(self):
        res = build_and_audit_topology({
            "nodes": [
                {"id": "D1", "hostname": "D1", "role": "DISTRIBUTION"},
                {"id": "D2", "hostname": "D2", "role": "DISTRIBUTION"},
                {"id": "A1", "hostname": "A1", "role": "ACCESS"},
            ],
            "links": [
                {"id": "1", "a": "A1", "b": "D1", "status": "up", "expected_mbps": 10000, "actual_mbps": 10000},
                {"id": "2", "a": "A1", "b": "D2", "status": "up", "expected_mbps": 10000, "actual_mbps": 10000},
            ],
        })
        self.assertEqual(res["anomaly_count"], 0)


if __name__ == "__main__":
    unittest.main()
