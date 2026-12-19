import json
import unittest
from pathlib import Path

from validate_stack_svl import validate_stacks_and_svls


class TestStackSvlValidator(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_detects_missing_svl_dad_open_ring_and_vmismatch(self):
        res = validate_stacks_and_svls(self.data["clusters"])
        issues = {f["issue"] for f in res["findings"]}
        self.assertEqual(issues, {"SVL_NO_DAD_FAST_HELLO", "MEMBER_NOT_READY_OR_VMISMATCH", "STACKWISE_OPEN_HALF_RING"})

    def test_healthy_svl_passes_clean(self):
        res = validate_stacks_and_svls([{
            "hostname": "CORE-SVL", "mode": "SVL",
            "members": [{"id": 1, "state": "Ready"}, {"id": 2, "state": "Ready"}],
            "svlLinksUp": 2, "dadLinksUp": 1,
        }])
        self.assertEqual(res["finding_count"], 0)


if __name__ == "__main__":
    unittest.main()
