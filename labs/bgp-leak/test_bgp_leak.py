"""Offline unit tests for the bgp-leak Containerlab package (Python 3.11+ stdlib)."""

from __future__ import annotations

import json
import re
import unittest
from dataclasses import dataclass
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent


@dataclass(frozen=True)
class BgpRoute:
    prefix: str
    as_path: tuple[int, ...]
    origin_as: int


def matches_as_path_acl(regex_pattern: str, as_path: tuple[int, ...]) -> bool:
    """Evaluate a simplified FRR bgp as-path access-list regex against an AS path."""
    path_str = " ".join(str(asn) for asn in as_path)
    return re.fullmatch(regex_pattern, path_str) is not None


def evaluate_route_policy(
    route: BgpRoute,
    allowed_prefixes: set[str],
    as_path_regex: str,
) -> tuple[bool, str]:
    """Simulate FRR route-map evaluation with prefix-list and as-path access-list."""
    if route.prefix not in allowed_prefixes:
        return False, f"prefix-list denied {route.prefix}"
    if not matches_as_path_acl(as_path_regex, route.as_path):
        return False, f"as-path ACL '{as_path_regex}' denied path {route.as_path}"
    return True, "permitted"


def detect_route_leak(
    sender_asn: int,
    receiver_asn: int,
    receiver_role: str,
    routes: list[BgpRoute],
    allowed_prefixes: set[str],
    as_path_regex: str,
) -> list[dict[str, str]]:
    """Detect leaked routes advertised by sender_asn to receiver_asn."""
    leaks: list[dict[str, str]] = []
    for route in routes:
        permitted, reason = evaluate_route_policy(route, allowed_prefixes, as_path_regex)
        if not permitted:
            leaks.append(
                {
                    "prefix": route.prefix,
                    "sender_as": str(sender_asn),
                    "receiver_as": str(receiver_asn),
                    "receiver_role": receiver_role,
                    "as_path": " ".join(str(a) for a in route.as_path),
                    "reason": reason,
                }
            )
    return leaks


class BgpLeakLabTests(unittest.TestCase):
    """Verify topology contract, FRR configs, and offline leak detection logic."""

    def test_topology_contract(self) -> None:
        topo_path = LAB_DIR / "bgp-leak.clab.yml"
        self.assertTrue(topo_path.exists(), "bgp-leak.clab.yml is missing")
        data = json.loads(topo_path.read_text(encoding="utf-8"))

        self.assertEqual(data["name"], "academy-bgp-leak")
        nodes = data["topology"]["nodes"]
        self.assertEqual(set(nodes.keys()), {"r1", "r2", "r3"})
        for name, node in nodes.items():
            self.assertEqual(node["kind"], "frr")
            self.assertEqual(node["image"], "quay.io/frrouting/frr:10.7.1")
            self.assertEqual(node["daemons"], ["bgpd"])
            self.assertTrue((LAB_DIR / node["startup-config"]).exists(), f"Missing {name} config")

        links = data["topology"]["links"]
        self.assertEqual(len(links), 3)

    def test_frr_configs_have_filters_and_max_prefix(self) -> None:
        r1 = (LAB_DIR / "r1.conf").read_text(encoding="utf-8")
        r2 = (LAB_DIR / "r2.conf").read_text(encoding="utf-8")
        r3 = (LAB_DIR / "r3.conf").read_text(encoding="utf-8")

        self.assertIn("router bgp 65001", r1)
        self.assertIn("bgp as-path access-list AS_R2_ONLY permit ^65002$", r1)
        self.assertIn("maximum-prefix 10 80", r1)

        self.assertIn("router bgp 65002", r2)
        self.assertIn("bgp as-path access-list AS_ORIGIN_ONLY permit ^$", r2)
        self.assertIn("route-map RM_OUT_STRICT out", r2)

        self.assertIn("router bgp 65003", r3)
        self.assertIn("bgp as-path access-list AS_R2_CUST permit ^65002$", r3)
        self.assertIn("maximum-prefix 10 80", r3)

    def test_baseline_no_leak(self) -> None:
        # r2 with RM_OUT_STRICT only advertises its own 203.0.113.0/24
        r2_outbound = [BgpRoute("203.0.113.0/24", (65002,), 65002)]
        leaks_to_r1 = detect_route_leak(
            sender_asn=65002,
            receiver_asn=65001,
            receiver_role="peer",
            routes=r2_outbound,
            allowed_prefixes={"203.0.113.0/24"},
            as_path_regex=r"^65002$",
        )
        self.assertEqual(leaks_to_r1, [])

    def test_leak_injection_detected_and_blocked(self) -> None:
        # r2 drops RM_OUT_STRICT and leaks r3's prefix to r1 and r1's prefix to r3
        leaked_to_r1 = [
            BgpRoute("203.0.113.0/24", (65002,), 65002),
            BgpRoute("192.0.2.0/24", (65002, 65003), 65003),
        ]
        leaks_r1 = detect_route_leak(
            sender_asn=65002,
            receiver_asn=65001,
            receiver_role="peer",
            routes=leaked_to_r1,
            allowed_prefixes={"203.0.113.0/24"},
            as_path_regex=r"^65002$",
        )
        self.assertEqual(len(leaks_r1), 1)
        self.assertEqual(leaks_r1[0]["prefix"], "192.0.2.0/24")

        leaked_to_r3 = [
            BgpRoute("203.0.113.0/24", (65002,), 65002),
            BgpRoute("198.51.100.0/24", (65002, 65001), 65001),
        ]
        leaks_r3 = detect_route_leak(
            sender_asn=65002,
            receiver_asn=65003,
            receiver_role="upstream",
            routes=leaked_to_r3,
            allowed_prefixes={"203.0.113.0/24"},
            as_path_regex=r"^65002$",
        )
        self.assertEqual(len(leaks_r3), 1)
        self.assertEqual(leaks_r3[0]["prefix"], "198.51.100.0/24")

    def test_deterministic_rollback_clears_leak(self) -> None:
        # Simulate r2's outbound RM_OUT_STRICT (local-origin only: empty AS path before prepending 65002)
        r2_rib = [
            BgpRoute("203.0.113.0/24", (), 65002),
            BgpRoute("192.0.2.0/24", (65003,), 65003),
            BgpRoute("198.51.100.0/24", (65001,), 65001),
        ]
        exported = [
            BgpRoute(r.prefix, (65002, *r.as_path), r.origin_as)
            for r in r2_rib
            if evaluate_route_policy(r, {"203.0.113.0/24"}, r"^$")[0]
        ]
        self.assertEqual(len(exported), 1)
        self.assertEqual(exported[0].prefix, "203.0.113.0/24")
        self.assertEqual(exported[0].as_path, (65002,))


if __name__ == "__main__":
    unittest.main()
