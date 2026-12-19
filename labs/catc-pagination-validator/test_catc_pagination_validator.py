import json
import unittest
from pathlib import Path

from validate_catc_pagination import validate_pagination_trace


class TestPaginationValidator(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_detects_truncation_and_cross_page_duplicate(self):
        res = validate_pagination_trace(self.data)
        self.assertEqual(res["duplicate_count"], 1)
        self.assertTrue(any("Count mismatch" in v for v in res["violations"]))

    def test_rejects_offset_zero_and_limit_over_500(self):
        res = validate_pagination_trace({"authoritative_count": 1, "pages": [{"offset": 0, "limit": 700, "response": [{"id": "d1"}]}]})
        self.assertEqual(res["violation_count"], 2)

    def test_clean_multi_page_passes(self):
        res = validate_pagination_trace({
            "authoritative_count": 3,
            "pages": [
                {"offset": 1, "limit": 2, "response": [{"id": "1"}, {"id": "2"}]},
                {"offset": 3, "limit": 2, "response": [{"id": "3"}]},
            ],
        })
        self.assertEqual(res["violation_count"], 0)
        self.assertEqual(res["duplicate_count"], 0)

    def test_rejects_negative_count_and_non_list_pages(self):
        with self.assertRaises(ValueError):
            validate_pagination_trace({"authoritative_count": -1, "pages": []})
        with self.assertRaises(ValueError):
            validate_pagination_trace({"authoritative_count": 0, "pages": "bad"})

    def test_flags_missing_uuid_and_null_serial(self):
        res = validate_pagination_trace({
            "authoritative_count": 1,
            "pages": [{"offset": 1, "limit": 10, "response": [{"id": "d1", "serialNumber": None}, {"hostname": "no-id"}]}],
        })
        self.assertEqual(res["null_serial_count"], 1)
        self.assertGreaterEqual(res["violation_count"], 1)


if __name__ == "__main__":
    unittest.main()
