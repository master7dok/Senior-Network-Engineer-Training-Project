import json
from pathlib import Path
import tempfile
import unittest

import correlate_radius_sessions as mod


SAMPLE = Path(__file__).with_name("sample_input.json")


class RadiusSessionCorrelatorTests(unittest.TestCase):
    def test_sample_input_classifies_all_five_scenarios(self) -> None:
        payload = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.correlate_sessions(payload, timeout_ms=5000)
        by_id = {s["session_id"]: s for s in report["sessions"]}
        self.assertEqual(report["summary"]["total_sessions"], 5)
        self.assertEqual(by_id["sess-ok-01"]["verdict"], "HEALTHY_CONNECTED")
        self.assertEqual(by_id["sess-eap-fail-02"]["verdict"], "EAP_AUTH_FAILURE")
        self.assertEqual(by_id["sess-rad-to-03"]["verdict"], "RADIUS_TIMEOUT")
        self.assertEqual(by_id["sess-dhcp-fail-04"]["verdict"], "DHCP_FAILURE")
        self.assertEqual(by_id["sess-coa-05"]["verdict"], "COA_DISRUPTED")
        self.assertEqual(by_id["sess-ok-01"]["radius_latency_ms"], 70.0)
        self.assertEqual(by_id["sess-ok-01"]["dhcp_duration_ms"], 210.0)

    def test_clock_skew_events_still_correlate_cleanly(self) -> None:
        payload = {
            "events": [
                {"session_id": "s-skew", "timestamp": "2026-12-19T09:00:00.500Z", "client_mac": "02-aa-bb-cc-dd-ee", "event_type": "DHCP_ACK", "assigned_ip": "192.0.2.50"},
                {"session_id": "s-skew", "timestamp": "2026-12-19T09:00:00.100Z", "client_mac": "02:AA:BB:CC:DD:EE", "event_type": "RADIUS_ACCESS_ACCEPT", "vlan": 100},
                {"session_id": "s-skew", "timestamp": "2026-12-19T09:00:00.200Z", "client_mac": "02aabbccddee", "event_type": "DHCP_DISCOVER"},
            ]
        }
        report = mod.correlate_sessions(payload)
        sess = report["sessions"][0]
        self.assertEqual(sess["verdict"], "HEALTHY_CONNECTED")
        self.assertTrue(sess["clock_skew_detected"])
        self.assertEqual(sess["client_mac"], "02:aa:bb:cc:dd:ee")
        self.assertEqual(sess["dhcp_duration_ms"], 300.0)

    def test_boundary_radius_latency_equal_to_timeout_warns(self) -> None:
        payload = {
            "events": [
                {"session_id": "s-bound", "timestamp": "2026-12-19T09:00:00.000Z", "client_mac": "02:00:00:00:00:01", "event_type": "RADIUS_ACCESS_REQUEST"},
                {"session_id": "s-bound", "timestamp": "2026-12-19T09:00:05.000Z", "client_mac": "02:00:00:00:00:01", "event_type": "RADIUS_ACCESS_ACCEPT"},
                {"session_id": "s-bound", "timestamp": "2026-12-19T09:00:05.200Z", "client_mac": "02:00:00:00:00:01", "event_type": "DHCP_ACK"},
            ]
        }
        report = mod.correlate_sessions(payload, timeout_ms=5000)
        self.assertEqual(report["sessions"][0]["verdict"], "HEALTHY_SLOW_AUTH")
        self.assertEqual(report["sessions"][0]["severity"], "WARN")

    def test_handshake_failure_and_dhcp_nak(self) -> None:
        payload = {
            "events": [
                {"session_id": "s-4w", "timestamp": "2026-12-19T09:00:00Z", "client_mac": "02:00:00:00:00:10", "event_type": "RADIUS_ACCESS_ACCEPT"},
                {"session_id": "s-4w", "timestamp": "2026-12-19T09:00:01Z", "client_mac": "02:00:00:00:00:10", "event_type": "FOUR_WAY_HANDSHAKE_FAIL", "reason": "PTK timeout"},
                {"session_id": "s-nak", "timestamp": "2026-12-19T09:00:00Z", "client_mac": "02:00:00:00:00:11", "event_type": "RADIUS_ACCESS_ACCEPT"},
                {"session_id": "s-nak", "timestamp": "2026-12-19T09:00:01Z", "client_mac": "02:00:00:00:00:11", "event_type": "DHCP_NAK", "reason": "Pool exhausted"},
            ]
        }
        by_id = {s["session_id"]: s for s in mod.correlate_sessions(payload)["sessions"]}
        self.assertEqual(by_id["s-4w"]["verdict"], "HANDSHAKE_FAILURE")
        self.assertEqual(by_id["s-nak"]["verdict"], "DHCP_FAILURE")

    def test_incomplete_radius_request_under_timeout_is_stall_warn(self) -> None:
        payload = {
            "events": [
                {"session_id": "s-inc", "timestamp": "2026-12-19T09:00:00.000Z", "client_mac": "02:00:00:00:00:22", "event_type": "RADIUS_ACCESS_REQUEST"},
                {"session_id": "s-inc", "timestamp": "2026-12-19T09:00:01.000Z", "client_mac": "02:00:00:00:00:22", "event_type": "RADIUS_ACCESS_CHALLENGE"},
            ]
        }
        sess = mod.correlate_sessions(payload, timeout_ms=5000)["sessions"][0]
        self.assertEqual(sess["verdict"], "INCOMPLETE_STALL")
        self.assertEqual(sess["severity"], "WARN")

    def test_malformed_inputs_raise_value_error(self) -> None:
        bad_cases = [
            [],
            {"events": []},
            {"events": [{"timestamp": "not-a-date", "client_mac": "02:00:00:00:00:01", "event_type": "DOT1X_START"}]},
            {"events": [{"timestamp": "2026-12-19T09:00:00Z", "client_mac": "ZZ:ZZ:ZZ", "event_type": "DOT1X_START"}]},
            {"events": [{"timestamp": "2026-12-19T09:00:00Z", "client_mac": "02:00:00:00:00:01", "event_type": "BOGUS_EVT"}]},
            {"events": [{"timestamp": "2026-12-19T09:00:00Z", "client_mac": "02:00:00:00:00:01", "event_type": "DOT1X_START", "vlan": 5000}]},
        ]
        for case in bad_cases:
            with self.subTest(case=case):
                with self.assertRaises(ValueError):
                    mod.correlate_sessions(case)

    def test_cli_exit_codes_and_json_output(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out_file = Path(tmp) / "report.json"
            rc = mod.main(["--input", str(SAMPLE), "--format", "json", "--fail-on", "critical", "--out", str(out_file)])
            self.assertEqual(rc, 2)
            data = json.loads(out_file.read_text(encoding="utf-8"))
            self.assertIn("Simulated evidence", data["evidence_label"])
            rc_none = mod.main(["--input", str(SAMPLE), "--format", "md", "--fail-on", "none", "--out", str(Path(tmp) / "r.md")])
            self.assertEqual(rc_none, 0)
            rc_bad = mod.main(["--input", str(Path(tmp) / "missing.json")])
            self.assertEqual(rc_bad, 1)


if __name__ == "__main__":
    unittest.main()
