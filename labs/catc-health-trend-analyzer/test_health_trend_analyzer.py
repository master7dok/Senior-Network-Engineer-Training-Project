import json
import unittest
from pathlib import Path

from analyze_health_trends import analyze_health_trends


class TestHealthTrendAnalyzer(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_detects_memory_leak_crc_growth_and_telemetry_gaps(self):
        res = analyze_health_trends(self.data["devices"])
        types = {a["type"] for a in res["alerts"]}
        self.assertEqual(types, {"MEMORY_LEAK_SLOPE", "CRC_GROWTH_SPIKE", "TELEMETRY_NO_DATA_GAPS"})

    def test_handles_empty_samples_cleanly(self):
        res = analyze_health_trends([{"hostname": "SW-EMPTY", "memory_pct_daily": []}])
        self.assertEqual(res["alerts"][0]["type"], "MISSING_TELEMETRY_SAMPLES")


if __name__ == "__main__":
    unittest.main()
