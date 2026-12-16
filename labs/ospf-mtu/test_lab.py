"""Static fixtures only. Does not require Docker or start any containers."""
import json
import unittest
from unittest.mock import patch, call

import lab


GOOD = [("mtu 1500 qdisc", "Full/-", True)] * 2
BAD = [("mtu 1500 qdisc", "Exchange/-", False), ("mtu 1400 qdisc", "ExStart/-", False)]


class FixtureTests(unittest.TestCase):
    def test_static_contract(self):
        lab.preflight()

    def test_expected_states(self):
        self.assertTrue(lab.qualifies(GOOD, False))
        self.assertTrue(lab.qualifies(BAD, True))
        self.assertFalse(lab.qualifies(BAD, False))
        self.assertFalse(lab.qualifies(GOOD, True))

    def test_missing_peer_is_not_mtu_evidence(self):
        self.assertFalse(lab.qualifies([BAD[0], ("mtu 1400 qdisc", "", False)], True))
        self.assertFalse(lab.qualifies([GOOD[0], ("mtu 1500 qdisc", "Full/-", False)], False))

    def test_wrong_lab_blocked(self):
        obj = {"Name": "/clab-academy-mtu-r2", "State": {"Running": True},
               "Config": {"Image": lab.IMAGE, "Labels": {}}}
        with patch.object(lab, "docker", return_value=json.dumps([obj])) as docker:
            with self.assertRaises(ValueError):
                lab.identify(2)
            docker.assert_called_once()

    @patch.object(lab.sys, "platform", "linux")
    @patch.object(lab, "identify", side_effect=["id1", "id2"])
    @patch.object(lab, "observe", side_effect=BAD)
    @patch.object(lab, "docker")
    def test_unhealthy_baseline_blocks_change(self, docker, observe, identify):
        with self.assertRaises(ValueError):
            lab.run("inject")
        docker.assert_not_called()

    @patch.object(lab.sys, "platform", "linux")
    @patch.object(lab, "identify", side_effect=["id1", "id2"])
    @patch.object(lab, "observe", side_effect=GOOD)
    @patch.object(lab, "docker", side_effect=["", OSError("test failure"), ""])
    def test_link_restored_even_on_error(self, docker, observe, identify):
        with self.assertRaises(OSError):
            lab.run("inject")
        prefix = ("exec", "id2", "ip", "link", "set", "dev", "eth1")
        self.assertEqual(docker.call_args_list, [call(*prefix, "down"), call(*prefix, "mtu", "1400"),
                                                 call(*prefix, "up")])


if __name__ == "__main__":
    unittest.main()
