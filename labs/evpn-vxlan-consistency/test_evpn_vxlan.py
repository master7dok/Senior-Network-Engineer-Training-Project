#!/usr/bin/env python3
"""Unit tests for EVPN-VXLAN configuration consistency checker."""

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

import check_evpn_vxlan as cev  # noqa: E402


def make_clean_fabric() -> dict:
    """Create a fully consistent 3-node EVPN-VXLAN fabric."""
    return {
        "metadata": {
            "fabric_id": "clean-evpn-fabric",
            "asn": 65100,
            "target_underlay_mtu": 9000,
            "vxlan_overhead_bytes": 50,
            "expected_anycast_mac": "02:00:00:00:01:00",
        },
        "nodes": [
            {
                "hostname": "waw-spine-01",
                "vendor": "arista_eos",
                "role": "spine",
                "underlay_rib_prefixes": ["192.0.2.11/32", "192.0.2.12/32"],
            },
            {
                "hostname": "waw-leaf-01",
                "vendor": "arista_eos",
                "role": "leaf",
                "vtep_ip": "192.0.2.11/32",
                "underlay_rib_prefixes": ["192.0.2.12/32"],
                "l2vnis": [
                    {
                        "vlan_id": 10,
                        "vni": 10010,
                        "rd": "192.0.2.11:10010",
                        "export_rts": ["65100:10010"],
                        "import_rts": ["65100:10010"],
                        "svi_ip": "10.10.10.1/24",
                        "anycast_mac": "02:00:00:00:01:00",
                        "overlay_mtu": 1500,
                    }
                ],
                "l3vnis": [
                    {
                        "vrf": "PROD",
                        "vni": 50001,
                        "rd": "192.0.2.11:50001",
                        "export_rts": ["65100:50001"],
                        "import_rts": ["65100:50001"],
                        "overlay_mtu": 1500,
                    }
                ],
                "mlag": {
                    "pair_id": "mlag-01",
                    "peer_link_state": "up",
                    "keepalive_state": "up",
                    "dual_primary_detection_enabled": True,
                    "system_mac": "02:1c:73:00:00:10",
                    "orphan_ports": [],
                },
            },
            {
                "hostname": "waw-leaf-02",
                "vendor": "cisco_nxos",
                "role": "leaf",
                "vtep_ip": "192.0.2.12/32",
                "underlay_rib_prefixes": ["192.0.2.11/32"],
                "l2vnis": [
                    {
                        "vlan_id": 10,
                        "vni": 10010,
                        "rd": "192.0.2.12:10010",
                        "export_rts": ["65100:10010"],
                        "import_rts": ["65100:10010"],
                        "svi_ip": "10.10.10.1/24",
                        "anycast_mac": "0200.0000.0100",
                        "overlay_mtu": 1500,
                    }
                ],
                "l3vnis": [
                    {
                        "vrf": "PROD",
                        "vni": 50001,
                        "rd": "192.0.2.12:50001",
                        "export_rts": ["65100:50001"],
                        "import_rts": ["65100:50001"],
                        "overlay_mtu": 1500,
                    }
                ],
                "mlag": {
                    "pair_id": "mlag-01",
                    "peer_link_state": "up",
                    "keepalive_state": "up",
                    "dual_primary_detection_enabled": True,
                    "system_mac": "02:1c:73:00:00:10",
                    "orphan_ports": [],
                },
            },
        ],
        "underlay_links": [
            {"a_node": "waw-spine-01", "a_iface": "Eth1/1", "a_mtu": 9216, "b_node": "waw-leaf-01", "b_iface": "Eth49/1", "b_mtu": 9216},
            {"a_node": "waw-spine-01", "a_iface": "Eth1/2", "a_mtu": 9000, "b_node": "waw-leaf-02", "b_iface": "Eth1/49", "b_mtu": 9000},
        ],
    }


class TestEvpnVxlanConsistency(unittest.TestCase):
    """Test EVPN-VXLAN fabric validation rules, schema handling, and CLI."""

    def test_clean_fabric_returns_consistent(self) -> None:
        report = cev.check_fabric_consistency(make_clean_fabric())
        self.assertEqual(report.status, "CONSISTENT")
        self.assertEqual(report.findings, [])

    def test_vtep_vni_rd_rt_anycast_mtu_and_mlag_faults(self) -> None:
        fabric = make_clean_fabric()
        leaf2 = fabric["nodes"][2]
        leaf2["underlay_rib_prefixes"] = []  # VTEP_UNREACHABLE
        leaf2["l2vnis"][0]["vni"] = 10099    # L2VNI_VLAN_MISMATCH
        leaf2["l2vnis"][0]["anycast_mac"] = "02:00:00:00:02:00"
        leaf2["l3vnis"][0]["rd"] = "192.0.2.11:50001"  # DUPLICATE_RD_ACROSS_VTEPS
        leaf2["l3vnis"][0]["export_rts"] = ["65100:59999"]  # RT_ASYMMETRY_BLACKHOLE
        leaf2["mlag"]["peer_link_state"] = "down"
        leaf2["mlag"]["keepalive_state"] = "down"
        fabric["underlay_links"][1]["b_mtu"] = 1500  # LINK_MTU_MISMATCH + UNDERLAY_MTU_BLACKHOLE

        report = cev.check_fabric_consistency(fabric)
        self.assertEqual(report.status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "VTEP_UNREACHABLE",
            "L2VNI_VLAN_MISMATCH",
            "ANYCAST_MAC_MISMATCH",
            "DUPLICATE_RD_ACROSS_VTEPS",
            "RT_ASYMMETRY_BLACKHOLE",
            "MLAG_SPLIT_BRAIN_RISK",
            "LINK_MTU_MISMATCH",
            "UNDERLAY_MTU_BLACKHOLE",
        }.issubset(cats))

    def test_bundled_fabric_detects_all_seeded_anomalies(self) -> None:
        data = cev.load_fabric_state(LAB_DIR / "fabric_state.json")
        report = cev.check_fabric_consistency(data)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.nodes_evaluated, 6)
        self.assertEqual(report.vteps_evaluated, 4)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "VTEP_UNREACHABLE",
            "L2VNI_VLAN_MISMATCH",
            "DUPLICATE_RD_ACROSS_VTEPS",
            "RT_ASYMMETRY_BLACKHOLE",
            "ANYCAST_MAC_MISMATCH",
            "LINK_MTU_MISMATCH",
            "UNDERLAY_MTU_BLACKHOLE",
            "MLAG_NO_DUAL_PRIMARY_DETECTION",
            "MLAG_ORPHAN_PORT_EXPOSED",
            "ESI_LACP_ID_MISMATCH",
            "ESI_DF_MODE_MISMATCH",
            "ESI_SINGLE_HOMED_ORPHAN",
        }.issubset(cats))

    def test_malformed_schema_raises_input_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{bad json", encoding="utf-8")
            with self.assertRaises(cev.EvpnFabricInputError):
                cev.load_fabric_state(bad)

            bad_ip = Path(tmpdir) / "bad_ip.json"
            fabric = make_clean_fabric()
            fabric["nodes"][1]["vtep_ip"] = "999.0.0.1/32"
            bad_ip.write_text(json.dumps(fabric), encoding="utf-8")
            with self.assertRaises(cev.EvpnFabricInputError):
                cev.load_fabric_state(bad_ip)

    def test_cli_subprocess_json_md_out_and_exit_codes(self) -> None:
        script = LAB_DIR / "check_evpn_vxlan.py"

        res_crit = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_crit.returncode, 2)
        self.assertEqual(json.loads(res_crit.stdout)["status"], "CRITICAL")

        with tempfile.TemporaryDirectory() as tmpdir:
            clean_path = Path(tmpdir) / "clean.json"
            out_md = Path(tmpdir) / "evpn.md"
            clean_path.write_text(json.dumps(make_clean_fabric()), encoding="utf-8")

            res_ok = subprocess.run(
                [sys.executable, "-B", str(script), "--fabric", str(clean_path), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertIn("CONSISTENT", out_md.read_text(encoding="utf-8"))

            warn_fab = copy.deepcopy(make_clean_fabric())
            warn_fab["nodes"][1]["mlag"]["orphan_ports"] = ["Ethernet10"]
            clean_path.write_text(json.dumps(warn_fab), encoding="utf-8")
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--fabric", str(clean_path), "--fail-on", "critical"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--fabric", str(clean_path), "--fail-on", "warn"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                2,
            )

        res_err = subprocess.run(
            [sys.executable, "-B", str(script), "--fabric", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
