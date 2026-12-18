#!/usr/bin/env python3
"""Unit tests for Kubernetes network connectivity evidence analyzer."""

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

import analyze_k8s_evidence as ake  # noqa: E402


def make_clean_evidence() -> dict:
    """Create a minimal healthy K8s/Cilium connectivity snapshot."""
    return {
        "metadata": {"cluster_name": "clean-k8s", "cni": "cilium"},
        "nodes": [
            {
                "name": "k8s-node-01",
                "ready": True,
                "schedulable": True,
                "pod_cidr": "10.244.1.0/24",
                "cni": "cilium",
                "encap_mode": "vxlan",
                "wireguard_enabled": False,
                "nic_mtu": 1500,
                "cni_mtu": 1450,
                "conntrack": {"count": 12000, "max": 262144, "insert_failed_delta": 0, "drop_delta": 0},
                "sysctl": {"rp_filter_all": 2, "rp_filter_default": 2, "rp_filter_cni": 0, "asymmetric_routing_expected": False, "martian_or_rpf_drops_delta": 0},
                "ip_routes": ["default via 192.0.2.1 dev eth0", "10.244.2.0/24 via 10.244.2.1 dev cilium_vxlan"],
                "verify_peer_pod_routes": True,
            },
            {
                "name": "k8s-node-02",
                "ready": True,
                "schedulable": True,
                "pod_cidr": "10.244.2.0/24",
                "cni": "cilium",
                "encap_mode": "vxlan",
                "wireguard_enabled": False,
                "nic_mtu": 1500,
                "cni_mtu": 1450,
                "conntrack": {"count": 15000, "max": 262144, "insert_failed_delta": 0, "drop_delta": 0},
                "sysctl": {"rp_filter_all": 2, "rp_filter_default": 2, "rp_filter_cni": 0, "asymmetric_routing_expected": False, "martian_or_rpf_drops_delta": 0},
                "ip_routes": ["default via 192.0.2.1 dev eth0", "10.244.1.0/24 via 10.244.1.1 dev cilium_vxlan"],
                "verify_peer_pod_routes": True,
            },
        ],
        "services": [
            {
                "namespace": "prod",
                "name": "svc-web",
                "type": "LoadBalancer",
                "external_traffic_policy": "Local",
                "lb_target_nodes": ["k8s-node-01", "k8s-node-02"],
                "selector": {"app": "web"},
            }
        ],
        "endpointslices": [
            {
                "namespace": "prod",
                "service_name": "svc-web",
                "endpoints": [
                    {"address": "10.244.1.10", "node": "k8s-node-01", "ready": True, "terminating": False},
                    {"address": "10.244.2.10", "node": "k8s-node-02", "ready": True, "terminating": False},
                ],
            }
        ],
        "pods": [
            {
                "namespace": "prod",
                "name": "web-01",
                "labels": {"app": "web"},
                "node": "k8s-node-01",
                "phase": "Running",
                "ready": True,
                "dns_config": {"ndots": 2, "searches": ["prod.svc.cluster.local"]},
                "external_fqdn_qps": 1.0,
            }
        ],
        "coredns": {"nxdomain_ratio": 0.05, "servfail_delta": 0, "upstream_timeout_delta": 0},
        "hubble_flows": [
            {"namespace": "prod", "dst_workload": "svc-web", "dst_port": 443, "verdict": "FORWARDED", "count": 500}
        ],
    }


class TestK8sConnectivityEvidence(unittest.TestCase):
    """Test K8s EndpointSlice, ETP Local, conntrack, rp_filter, MTU, DNS, and Hubble checks."""

    def test_clean_cluster_returns_healthy(self) -> None:
        report = ake.analyze_k8s_evidence(make_clean_evidence())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.findings, [])

    def test_detects_all_seven_k8s_cni_fault_domains(self) -> None:
        ev = make_clean_evidence()
        # 1. conntrack critical + rp_filter=1 + MTU violation + missing pod route
        ev["nodes"][0]["conntrack"] = {"count": 255000, "max": 262144, "insert_failed_delta": 12, "drop_delta": 5}
        ev["nodes"][0]["sysctl"] = {"rp_filter_all": 1, "asymmetric_routing_expected": True, "martian_or_rpf_drops_delta": 40}
        ev["nodes"][0]["cni_mtu"] = 1500  # NIC=1500, VXLAN needs <=1450
        ev["nodes"][0]["ip_routes"] = ["default via 192.0.2.1 dev eth0"]
        # 2. ETP=Local zero-pod on node-02 + partial NotReady
        ev["endpointslices"][0]["endpoints"][1]["ready"] = False
        # 3. CoreDNS ndots amplification
        ev["pods"][0]["dns_config"] = {"ndots": 5, "searches": ["a", "b", "c"]}
        ev["pods"][0]["external_fqdn_qps"] = 100.0
        ev["coredns"] = {"nxdomain_ratio": 0.70, "servfail_delta": 3, "upstream_timeout_delta": 1}
        # 4. Hubble drop
        ev["hubble_flows"].append(
            {"namespace": "payments", "dst_workload": "ledger", "dst_port": 8443, "verdict": "DROPPED", "drop_reason": "POLICY_DENIED", "count": 50}
        )

        report = ake.analyze_k8s_evidence(ev)
        self.assertEqual(report.status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "CONNTRACK_EXHAUSTION_CRITICAL",
            "RP_FILTER_ASYMMETRIC_DROP",
            "CNI_OVERLAY_MTU_VIOLATION",
            "POD_CIDR_ROUTE_MISSING",
            "ENDPOINTSLICE_PARTIAL_NOT_READY",
            "ETP_LOCAL_ZERO_POD_BLACKHOLE",
            "COREDNS_NDOTS_AMPLIFICATION",
            "HUBBLE_POLICY_DROP",
        }.issubset(cats))

    def test_bundled_cluster_evidence_detects_seeded_failures(self) -> None:
        data = ake.load_cluster_evidence(LAB_DIR / "cluster_evidence.json")
        report = ake.analyze_k8s_evidence(data)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.nodes_evaluated, 3)
        self.assertEqual(report.services_evaluated, 4)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "CONNTRACK_EXHAUSTION_CRITICAL",
            "CONNTRACK_SATURATION_WARN",
            "RP_FILTER_ASYMMETRIC_DROP",
            "CNI_OVERLAY_MTU_VIOLATION",
            "NODE_ROUTE_BLACKHOLE",
            "POD_CIDR_ROUTE_MISSING",
            "ENDPOINTSLICE_EMPTY",
            "ENDPOINTSLICE_PARTIAL_NOT_READY",
            "ETP_LOCAL_ZERO_POD_BLACKHOLE",
            "COREDNS_NDOTS_AMPLIFICATION",
            "HUBBLE_POLICY_DROP",
        }.issubset(cats))

    def test_malformed_schema_raises_input_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{invalid", encoding="utf-8")
            with self.assertRaises(ake.K8sEvidenceInputError):
                ake.load_cluster_evidence(bad)

            missing = Path(tmpdir) / "missing.json"
            missing.write_text(json.dumps({"nodes": []}), encoding="utf-8")
            with self.assertRaises(ake.K8sEvidenceInputError):
                ake.load_cluster_evidence(missing)

    def test_cli_subprocess_json_md_out_and_exit_codes(self) -> None:
        script = LAB_DIR / "analyze_k8s_evidence.py"

        res_crit = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_crit.returncode, 2)
        self.assertEqual(json.loads(res_crit.stdout)["status"], "CRITICAL")

        with tempfile.TemporaryDirectory() as tmpdir:
            ev_path = Path(tmpdir) / "clean.json"
            out_md = Path(tmpdir) / "k8s.md"
            ev_path.write_text(json.dumps(make_clean_evidence()), encoding="utf-8")

            res_ok = subprocess.run(
                [sys.executable, "-B", str(script), "--evidence", str(ev_path), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertIn("HEALTHY", out_md.read_text(encoding="utf-8"))

            warn_ev = copy.deepcopy(make_clean_evidence())
            warn_ev["nodes"][0]["conntrack"]["count"] = 230000  # ~87.7% WARN
            ev_path.write_text(json.dumps(warn_ev), encoding="utf-8")
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--evidence", str(ev_path), "--fail-on", "critical"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--evidence", str(ev_path), "--fail-on", "warn"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                2,
            )

        res_err = subprocess.run(
            [sys.executable, "-B", str(script), "--evidence", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
