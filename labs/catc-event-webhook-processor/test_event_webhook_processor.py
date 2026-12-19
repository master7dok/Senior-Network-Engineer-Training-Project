import json
import unittest
from pathlib import Path

from process_catc_webhooks import process_webhooks


class TestEventWebhookProcessor(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_suppresses_child_aps_and_deduplicates_flaps(self):
        res = process_webhooks(self.data["events"])
        self.assertEqual(res["suppressed_child_count"], 2)
        self.assertEqual(res["deduplicated_count"], 1)
        self.assertEqual(res["routed_count"], 2)
        self.assertEqual(res["routed"][0]["route"], "SERVICENOW_TEAMS")
        self.assertEqual(res["routed"][1]["route"], "SPLUNK_AUDIT")

    def test_rejects_non_list_events(self):
        with self.assertRaises(ValueError):
            process_webhooks({"bad": 1})  # type: ignore[arg-type]


if __name__ == "__main__":
    unittest.main()
