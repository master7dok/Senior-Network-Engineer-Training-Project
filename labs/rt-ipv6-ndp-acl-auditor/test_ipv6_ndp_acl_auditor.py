#!/usr/bin/env python3
"""Unit tests for IPv6 ICMPv6 ACL, RA Guard, /127 vs /64 Mask & ULA Leakage Auditor."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import audit_ipv6_ndp_acl as v6  # noqa: E402


def make_clean_v6_doc() -> dict:
    """Create a compliant IPv6 ACL, RA Guard, /127+/64, and eBGP export fixture."""
    return {
        "metadata": {"site": "test-v6", "collected_utc": "2026-12-18T12:45:00Z"},
        "devices": [
            {
                "hostname": "clean-v6-rtr",
                "role": "edge_router",
                "acls": [
                    {
                        "name": "ACL-V6-CLEAN",
                        "scope": "edge_transit",
                        "check_echo": True,
                        "rules": [
                            {"seq": 10, "action": "permit", "protocol": "icmpv6", "src": "::/0", "dst": "::/0", "icmp_types": [2, 128, 129]},
                            {"seq": 20, "action": "permit", "protocol": "icmpv6", "src": "fe80::/10", "dst": "::/0", "icmp_types": [133, 134, 135, 136]},
                            {"seq": 999, "action": "deny", "protocol": "ipv6", "src": "::/0", "dst": "::/0"},
                        ],
                    }
                ],
                "interfaces": [
                    {"name": "Te0/0/0", "role": "p2p_link", "ipv6_prefixes": ["2001:db8:1::/127"], "slaac_enabled": False, "ra_suppress_all": True, "raguard_enabled": False, "raguard_role": "none"},
                    {"name": "Gi0/0/1", "role": "lan_gateway", "ipv6_prefixes": ["2001:db8:10::/64"], "slaac_enabled": True, "ra_suppress_all": False, "raguard_enabled": False, "raguard_role": "none"},
                    {"name": "Gi1/0/5", "role": "access", "ipv6_prefixes": [], "slaac_enabled": False, "ra_suppress_all": False, "raguard_enabled": True, "raguard_role": "host", "dhcpv6_guard_enabled": True},
                    {"name": "Hu1/1/1", "role": "uplink_trunk", "ipv6_prefixes": [], "slaac_enabled": False, "ra_suppress_all": False, "raguard_enabled": True, "raguard_role": "router"},
                ],
                "bgp_advertisements": [
                    {"peer_name": "ISP-A", "peer_asn": 64496, "peer_type": "ebgp_internet", "private_ula_allowed": False, "outbound_ula_filter_present": True, "advertised_prefixes": ["2001:db8:100::/48"]}
                ],
            }
        ],
    }


class TestIpv6NdpAclAuditor(unittest.TestCase):
    """Verify IPv6 ICMPv6 ACL evaluation, RA Guard, /127 vs /64 masks, and fc00::/7 ULA leaks."""

    def test_clean_ipv6_baseline_exits_zero(self) -> None:
        report = v6.audit_ipv6_ndp_acl(make_clean_v6_doc())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_icmpv6_ptb_ndp_blocked_and_shadowed_permit_rule(self) -> None:
        doc = make_clean_v6_doc()
        doc["devices"][0]["acls"][0]["rules"] = [
            {"seq": 5, "action": "deny", "protocol": "icmpv6", "src": "::/0", "dst": "::/0"},
            {"seq": 10, "action": "permit", "protocol": "icmpv6", "src": "::/0", "dst": "::/0", "icmp_types": [2, 135, 136]},
            {"seq": 999, "action": "deny", "protocol": "ipv6", "src": "::/0", "dst": "::/0"},
        ]
        report = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "IPV6_ACL_RULE_SHADOWED",
            "IPV6_ICMPV6_PTB_BLOCKED",
            "IPV6_ICMPV6_NDP_BLOCKED",
            "IPV6_ICMPV6_ECHO_BLOCKED",
        }.issubset(cats))

    def test_raguard_access_and_trunk_role_violations(self) -> None:
        doc = make_clean_v6_doc()
        intfs = doc["devices"][0]["interfaces"]
        intfs[2]["raguard_role"] = "router"  # access port trusted as router!
        intfs[3]["raguard_role"] = "none"    # uplink trunk missing router role!
        report = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("IPV6_RAGUARD_HOST_PORT_TRUSTED_AS_ROUTER", cats)
        self.assertIn("IPV6_RAGUARD_TRUNK_MISSING_ROUTER_ROLE", cats)

    def test_slaac_non_64_mask_and_p2p_64_ndp_exhaustion_warning(self) -> None:
        doc = make_clean_v6_doc()
        intfs = doc["devices"][0]["interfaces"]
        # First test WARN-only: /64 on p2p_link + RA not suppressed
        intfs[0]["ipv6_prefixes"] = ["2001:db8:1::/64"]
        intfs[0]["ra_suppress_all"] = False
        warn_rep = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(warn_rep.status, "WARN")
        self.assertEqual(warn_rep.exit_code, 1)
        self.assertIn("IPV6_P2P_64_NDP_EXHAUSTION_RISK", {f.category for f in warn_rep.findings})

        # Now set /127 on SLAAC lan_gateway -> CRITICAL
        intfs[1]["ipv6_prefixes"] = ["2001:db8:10::/127"]
        crit_rep = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(crit_rep.exit_code, 2)
        self.assertIn("IPV6_SLAAC_NON_64_MASK", {f.category for f in crit_rep.findings})

    def test_ula_fc00_7_and_bogon_leak_detection(self) -> None:
        doc = make_clean_v6_doc()
        doc["devices"][0]["bgp_advertisements"][0]["advertised_prefixes"] = ["fc12:3456::/48", "fe80::/64"]
        report = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("IPV6_ULA_LEAK_TO_EBGP", cats)
        self.assertIn("IPV6_BOGON_LEAK_TO_EBGP", cats)

        # Partner eBGP with private_ula_allowed=True permits fd00::/48 without ULA leak finding
        doc["devices"][0]["bgp_advertisements"][0].update({
            "peer_type": "ebgp_partner",
            "private_ula_allowed": True,
            "advertised_prefixes": ["fd00:10::/48"],
        })
        partner_rep = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(partner_rep.exit_code, 0)

    def test_bundled_fixture_evaluates_healthy_warn_critical_devices(self) -> None:
        doc = v6.load_input(LAB_DIR / "sample_input.json")
        report = v6.audit_ipv6_ndp_acl(doc)
        self.assertEqual(report.devices_audited, 3)
        self.assertEqual(report.exit_code, 2)
        by_dev = {d.hostname: d for d in report.device_summaries}
        self.assertEqual(by_dev["edge-v6-clean"].status, "HEALTHY")
        self.assertEqual(by_dev["dist-v6-warn"].status, "WARN")
        self.assertEqual(by_dev["access-fw-critical"].status, "CRITICAL")

    def test_invalid_ipv6_json_and_cli_formats_and_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad_v6.json"
            bad.write_text("{corrupt", encoding="utf-8")
            with self.assertRaises(v6.Ipv6AuditInputError):
                v6.load_input(bad)

            bad_cidr = make_clean_v6_doc()
            bad_cidr["devices"][0]["interfaces"][0]["ipv6_prefixes"] = ["not-an-ipv6"]
            bad_cidr_path = Path(tmp) / "bad_cidr.json"
            bad_cidr_path.write_text(json.dumps(bad_cidr), encoding="utf-8")
            with self.assertRaises(v6.Ipv6AuditInputError):
                v6.load_input(bad_cidr_path)

            md_out = Path(tmp) / "v6_report.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_ipv6_ndp_acl.py"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("IPV6_ULA_LEAK_TO_EBGP", md_out.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean_v6.json"
            clean_path.write_text(json.dumps(make_clean_v6_doc()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_ipv6_ndp_acl.py"), "--input", str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
