#!/usr/bin/env python3
"""Unit tests for multi-vendor BGP policy and prefix validator."""

from __future__ import annotations

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import validate_bgp_policy as vbp  # noqa: E402


def make_clean_pair() -> tuple[dict, dict]:
    """Create a compliant 2-router RR + eBGP edge contract and live state."""
    intended = {
        "metadata": {"contract_id": "clean-bgp-contract"},
        "devices": [
            {
                "hostname": "waw-edge-01",
                "vendor": "cisco_iosxe",
                "local_asn": 65100,
                "is_route_reflector": False,
                "peers": [
                    {
                        "peer_ip": "198.51.100.1",
                        "peer_asn": 65201,
                        "peer_type": "ebgp",
                        "role": "primary_transit",
                        "import_policy": "RM-IN",
                        "export_policy": "RM-OUT",
                        "allowed_export_prefixes": ["192.0.2.0/24"],
                        "allow_private_prefixes": False,
                        "default_originate_allowed": False,
                        "expected_local_pref": 200,
                        "expected_as_path_prepend": 0,
                        "forbid_private_asn_in_path": True,
                        "maximum_prefix": 50000,
                        "maximum_prefix_action": "teardown",
                    }
                ],
            },
            {
                "hostname": "waw-rr-01",
                "vendor": "arista_eos",
                "local_asn": 65100,
                "is_route_reflector": True,
                "rr_cluster_group": "core-cluster",
                "rr_cluster_id": "192.0.2.250",
                "peers": [
                    {
                        "peer_ip": "192.0.2.11",
                        "peer_asn": 65100,
                        "peer_type": "ibgp",
                        "role": "rr_client",
                        "rr_client": True,
                        "import_policy": "RM-IBGP-IN",
                    }
                ],
            },
        ],
    }
    live = {
        "devices": [
            {
                "hostname": "waw-edge-01",
                "local_asn": 65100,
                "peers": [
                    {
                        "peer_ip": "198.51.100.1",
                        "peer_asn": 65201,
                        "import_policy": "RM-IN",
                        "export_policy": "RM-OUT",
                        "advertised_prefixes": ["192.0.2.0/24"],
                        "default_originate": False,
                        "local_pref": 200,
                        "as_path_prepend": 0,
                        "received_as_paths": [[65201, 64496]],
                        "rpki_invalid_accepted": False,
                        "maximum_prefix": 50000,
                        "maximum_prefix_action": "teardown",
                    }
                ],
            },
            {
                "hostname": "waw-rr-01",
                "local_asn": 65100,
                "rr_cluster_id": "192.0.2.250",
                "peers": [
                    {
                        "peer_ip": "192.0.2.11",
                        "peer_asn": 65100,
                        "import_policy": "RM-IBGP-IN",
                    }
                ],
            },
        ]
    }
    return intended, live


class TestBgpPolicyValidator(unittest.TestCase):
    """Verify BGP policy, bogon leak, RR cluster-id, and CLI validation."""

    def test_clean_contract_returns_compliant(self) -> None:
        intended, live = make_clean_pair()
        report = vbp.validate_bgp_policies(intended, live)
        self.assertEqual(report.status, "COMPLIANT")
        self.assertEqual(report.findings, [])

    def test_bogon_leak_missing_filters_and_default_originate(self) -> None:
        intended, live = make_clean_pair()
        peer = live["devices"][0]["peers"][0]
        peer["import_policy"] = None
        peer["export_policy"] = None
        peer["advertised_prefixes"] = ["10.10.0.0/16", "0.0.0.0/0", "203.0.113.0/24"]
        peer["default_originate"] = True
        peer["maximum_prefix"] = None
        peer["local_pref"] = 80

        report = vbp.validate_bgp_policies(intended, live)
        self.assertEqual(report.status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "MISSING_INBOUND_POLICY",
            "MISSING_OUTBOUND_POLICY",
            "BOGON_LEAK_EBGP",
            "UNAUTHORIZED_DEFAULT_LEAK",
            "UNAUTHORIZED_PREFIX_LEAK",
            "UNAUTHORIZED_DEFAULT_ORIGINATE",
            "MAX_PREFIX_MISSING",
            "LOCAL_PREF_ANOMALY",
        }.issubset(cats))

    def test_rr_cluster_mismatch_and_prepend_drift(self) -> None:
        intended, live = make_clean_pair()
        live["devices"][1]["rr_cluster_id"] = "192.0.2.251"
        live["devices"][0]["peers"][0]["as_path_prepend"] = 3
        report = vbp.validate_bgp_policies(intended, live)
        cats = {f.category for f in report.findings}
        self.assertIn("RR_CLUSTER_ID_MISMATCH", cats)
        self.assertIn("AS_PATH_PREPEND_ANOMALY", cats)

    def test_bundled_fixtures_detect_multi_vendor_faults(self) -> None:
        intended = vbp.load_intended(LAB_DIR / "bgp_intended.json")
        live = vbp.load_live(LAB_DIR / "bgp_live.json")
        report = vbp.validate_bgp_policies(intended, live)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.devices_intended, 6)
        self.assertEqual(report.devices_evaluated, 6)
        self.assertFalse(any(f.hostname == "waw-edge-01" for f in report.findings))
        self.assertFalse(any(f.hostname == "waw-rr-01" for f in report.findings))
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "MISSING_OUTBOUND_POLICY",
            "MISSING_INBOUND_POLICY",
            "BOGON_LEAK_EBGP",
            "UNAUTHORIZED_DEFAULT_ORIGINATE",
            "LOCAL_PREF_ANOMALY",
            "MAX_PREFIX_MISSING",
            "RR_CLUSTER_ID_MISMATCH",
            "RR_REDUNDANCY_CLUSTER_MISMATCH",
        }.issubset(cats))

    def test_malformed_schema_raises_validation_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{not json", encoding="utf-8")
            with self.assertRaises(vbp.BgpValidationInputError):
                vbp.load_intended(bad)

            bad_pfx = Path(tmpdir) / "bad_pfx.json"
            intended, _ = make_clean_pair()
            intended["devices"][0]["peers"][0]["allowed_export_prefixes"] = ["999.999.0.0/24"]
            bad_pfx.write_text(json.dumps(intended), encoding="utf-8")
            with self.assertRaises(vbp.BgpValidationInputError):
                vbp.load_intended(bad_pfx)

    def test_cli_subprocess_json_md_out_and_exit_codes(self) -> None:
        script = LAB_DIR / "validate_bgp_policy.py"
        res_crit = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_crit.returncode, 2)
        self.assertEqual(json.loads(res_crit.stdout)["status"], "CRITICAL")

        intended, live = make_clean_pair()
        with tempfile.TemporaryDirectory() as tmpdir:
            i_path = Path(tmpdir) / "intended.json"
            l_path = Path(tmpdir) / "live.json"
            out_md = Path(tmpdir) / "bgp.md"
            i_path.write_text(json.dumps(intended), encoding="utf-8")
            l_path.write_text(json.dumps(live), encoding="utf-8")

            res_ok = subprocess.run(
                [sys.executable, "-B", str(script), "--intended", str(i_path), "--live", str(l_path), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertIn("COMPLIANT", out_md.read_text(encoding="utf-8"))

            warn_live = copy.deepcopy(live)
            warn_live["devices"][0]["peers"][0]["as_path_prepend"] = 1
            l_path.write_text(json.dumps(warn_live), encoding="utf-8")
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--intended", str(i_path), "--live", str(l_path), "--fail-on", "warn"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                2,
            )

        res_err = subprocess.run(
            [sys.executable, "-B", str(script), "--live", str(LAB_DIR / "nonexistent.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
