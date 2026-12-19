import json
import unittest
from pathlib import Path

from check_multisite_compliance import audit_fleet


class TestMultisiteCompliance(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_ignores_benign_dynamic_comments_while_catching_forbidden_lines(self):
        res = audit_fleet(self.data)
        self.assertEqual(res["compliant"], 1)
        self.assertEqual(res["non_compliant"], 1)
        sw9 = res["results"][1]
        self.assertIn("snmp-server community public", sw9["forbidden"])
        self.assertIn("ntp server 10.250.10.21 prefer", sw9["missing"])

    def test_empty_running_config_is_non_compliant(self):
        d = dict(self.data)
        d["devices"] = [{"hostname": "EMPTY-1", "siteCode": "PL-S01-MFG", "runningConfig": ""}]
        res = audit_fleet(d)
        self.assertEqual(res["non_compliant"], 1)


if __name__ == "__main__":
    unittest.main()
