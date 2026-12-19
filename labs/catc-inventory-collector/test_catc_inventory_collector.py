import json
import unittest
from pathlib import Path

from collect_catc_inventory import MockCatCTransport, collect_inventory


class TestCatCInventoryCollector(unittest.TestCase):
    def setUp(self):
        self.fixture = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_multi_page_collection_and_partial_quarantine(self):
        report = collect_inventory(MockCatCTransport(self.fixture), limit=2, sleep_fn=lambda _s: None)
        self.assertEqual(report["collected_total"], 5)
        self.assertEqual(report["trusted_count"], 4)
        self.assertEqual(report["quarantined_count"], 1)
        self.assertEqual(report["audit"]["quarantined"][0]["softwareVersion"], "UNCOLLECTED")

    def test_recovers_from_401_expired_token_and_429_rate_limit(self):
        scen = dict(self.fixture)
        scen["expire_after_calls"] = 3
        scen["rate_limit_on_calls"] = [5]
        report = collect_inventory(MockCatCTransport(scen), limit=2, sleep_fn=lambda _s: None)
        self.assertEqual(report["collected_total"], 5)

    def test_raises_on_silent_pagination_truncation_mismatch(self):
        scen = dict(self.fixture)
        scen["reported_count"] = 20
        with self.assertRaisesRegex(RuntimeError, "Truncation mismatch"):
            collect_inventory(MockCatCTransport(scen), limit=2, sleep_fn=lambda _s: None)

    def test_raises_when_429_exceeds_retry_limit(self):
        scen = dict(self.fixture)
        scen["always_429"] = True
        with self.assertRaisesRegex(RuntimeError, "HTTP 429"):
            collect_inventory(MockCatCTransport(scen), limit=2, max_retries=2, sleep_fn=lambda _s: None)

    def test_rejects_missing_required_fields_and_invalid_schema(self):
        scen = {"reported_count": 2, "devices": [{"id": "u1"}, {"hostname": "bad"}]}
        report = collect_inventory(MockCatCTransport(scen), limit=5, sleep_fn=lambda _s: None)
        self.assertEqual(report["corrupt_count"], 2)


if __name__ == "__main__":
    unittest.main()
