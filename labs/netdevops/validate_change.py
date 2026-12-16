"""NetDevOps SoT schema validator, BGP/VLAN drift detector, and NETCONF confirmed-commit simulator."""

from __future__ import annotations

import argparse
import copy
import ipaddress
import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

LAB_DIR = Path(__file__).resolve().parent


def _parse_scalar(raw: str) -> Any:
    val = raw.strip()
    if val in ("true", "True"):
        return True
    if val in ("false", "False"):
        return False
    if val.isdigit():
        return int(val)
    return val.strip("'\"")


def parse_intended_policy(path: Path) -> dict[str, Any]:
    """Parse structured intended_policy.yml using Python stdlib only."""
    root: dict[str, Any] = {}
    stack: list[tuple[int, Any]] = [(-1, root)]

    lines = path.read_text(encoding="utf-8").splitlines()
    for idx, raw_line in enumerate(lines):
        stripped = raw_line.split("#", 1)[0].rstrip()
        if not stripped.strip():
            continue
        indent = len(raw_line) - len(raw_line.lstrip(" "))
        content = stripped.strip()

        while len(stack) > 1 and indent <= stack[-1][0]:
            stack.pop()
        parent = stack[-1][1]

        if content.startswith("- "):
            item = _parse_scalar(content[2:])
            if not isinstance(parent, list):
                raise ValueError(f"Unexpected list item at line {idx + 1}")
            parent.append(item)
            continue

        if ":" not in content:
            raise ValueError(f"Invalid YAML line {idx + 1}: {content}")
        key, rest = content.split(":", 1)
        key = key.strip()
        rest = rest.strip()

        if rest:
            parent[key] = _parse_scalar(rest)
        else:
            # Look ahead to determine whether the nested block is a list or dict
            next_is_list = False
            for lookahead in lines[idx + 1 :]:
                la_clean = lookahead.split("#", 1)[0].strip()
                if not la_clean:
                    continue
                next_is_list = la_clean.startswith("- ")
                break
            container: Any = [] if next_is_list else {}
            parent[key] = container
            stack.append((indent, container))

    return root


def validate_sot_schema(inventory: dict[str, Any]) -> list[str]:
    """Validate NetBox-style SoT inventory schema and return a list of errors."""
    errors: list[str] = []
    for key in ("site", "vlans", "devices"):
        if key not in inventory:
            errors.append(f"Missing top-level SoT key: {key}")
    if errors:
        return errors

    defined_vlans: set[int] = set()
    for vlan in inventory.get("vlans", []):
        vid = vlan.get("id")
        if not isinstance(vid, int) or not (1 <= vid <= 4094):
            errors.append(f"Invalid VLAN ID in SoT: {vid!r}")
        else:
            defined_vlans.add(vid)

    seen_hosts: set[str] = set()
    seen_mgmt_ips: set[str] = set()
    for dev in inventory.get("devices", []):
        host = dev.get("hostname", "")
        if not host or host in seen_hosts:
            errors.append(f"Missing or duplicate hostname: {host!r}")
        seen_hosts.add(host)

        mgmt_ip = dev.get("mgmt_ip", "")
        try:
            net = ipaddress.ip_interface(mgmt_ip)
            if str(net.ip) in seen_mgmt_ips:
                errors.append(f"Duplicate mgmt_ip {net.ip} on {host}")
            seen_mgmt_ips.add(str(net.ip))
        except ValueError:
            errors.append(f"Invalid mgmt_ip {mgmt_ip!r} on {host}")

        asn = dev.get("asn")
        if not isinstance(asn, int) or not (1 <= asn <= 4294967295):
            errors.append(f"Invalid ASN {asn!r} on {host}")

        for vid in dev.get("vlans", []):
            if vid not in defined_vlans:
                errors.append(f"Device {host} references undefined VLAN {vid}")

        for iface in dev.get("interfaces", []):
            try:
                ipaddress.ip_interface(iface.get("ip", ""))
            except ValueError:
                errors.append(f"Invalid interface IP {iface.get('ip')!r} on {host}")

    return errors


def detect_drift(
    inventory: dict[str, Any],
    policy: dict[str, Any],
    observed_state: dict[str, dict[str, Any]],
) -> dict[str, list[str]]:
    """Compare observed device state against SoT inventory and intended_policy.yml."""
    bgp_drift: list[str] = []
    vlan_drift: list[str] = []

    required_sessions: dict[str, list[str]] = policy.get("bgp_policy", {}).get("required_sessions", {})
    allowed_vlans: set[int] = set(policy.get("vlan_policy", {}).get("allowed_vlans", []))
    required_vlans: dict[str, list[int]] = policy.get("vlan_policy", {}).get("required_vlans", {})

    for dev in inventory.get("devices", []):
        host = dev["hostname"]
        obs = observed_state.get(host)
        if obs is None:
            bgp_drift.append(f"{host}: missing from observed telemetry")
            vlan_drift.append(f"{host}: missing from observed telemetry")
            continue

        obs_peers: dict[str, int] = obs.get("bgp_peers", {})
        for spec in required_sessions.get(host, []):
            peer_name, peer_asn_str = spec.split(":", 1)
            expected_asn = int(peer_asn_str)
            if peer_name not in obs_peers:
                bgp_drift.append(f"{host}: missing BGP session to {peer_name} (AS {expected_asn})")
            elif obs_peers[peer_name] != expected_asn:
                bgp_drift.append(
                    f"{host}: BGP peer {peer_name} ASN mismatch (expected {expected_asn}, got {obs_peers[peer_name]})"
                )

        obs_vlans: set[int] = set(obs.get("vlans", []))
        expected_vlans = set(required_vlans.get(host, dev.get("vlans", [])))
        missing_vlans = sorted(expected_vlans - obs_vlans)
        unauthorized_vlans = sorted(obs_vlans - allowed_vlans)
        if missing_vlans:
            vlan_drift.append(f"{host}: missing required VLANs {missing_vlans}")
        if unauthorized_vlans:
            vlan_drift.append(f"{host}: unauthorized VLANs present {unauthorized_vlans}")

    return {"bgp_drift": bgp_drift, "vlan_drift": vlan_drift}


@dataclass
class NetconfConfirmedCommitSimulator:
    """Simulates RFC 6241 NETCONF confirmed-commit and automatic rollback."""

    running: dict[str, Any]
    candidate: dict[str, Any] = field(init=False)
    backup_running: dict[str, Any] | None = field(default=None, init=False)
    pending_confirm: bool = field(default=False, init=False)
    confirm_timeout_sec: int = field(default=0, init=False)
    audit_log: list[str] = field(default_factory=list, init=False)

    def __post_init__(self) -> None:
        self.candidate = copy.deepcopy(self.running)

    def edit_config(self, patch: dict[str, Any]) -> None:
        self.candidate.update(copy.deepcopy(patch))
        self.audit_log.append(f"edit-config applied keys={sorted(patch.keys())}")

    def commit_confirmed(self, timeout_sec: int = 120) -> None:
        if timeout_sec <= 0:
            raise ValueError("confirm-timeout must be positive")
        self.backup_running = copy.deepcopy(self.running)
        self.running = copy.deepcopy(self.candidate)
        self.pending_confirm = True
        self.confirm_timeout_sec = timeout_sec
        self.audit_log.append(f"commit confirmed timeout={timeout_sec}s")

    def confirm_commit(self) -> None:
        if not self.pending_confirm:
            raise RuntimeError("No pending confirmed-commit to confirm")
        self.backup_running = None
        self.pending_confirm = False
        self.confirm_timeout_sec = 0
        self.audit_log.append("confirm-commit succeeded; running state finalized")

    def rollback_on_timeout_or_failure(self, reason: str) -> None:
        if not self.pending_confirm or self.backup_running is None:
            raise RuntimeError("No active confirmed-commit to roll back")
        self.running = copy.deepcopy(self.backup_running)
        self.candidate = copy.deepcopy(self.backup_running)
        self.backup_running = None
        self.pending_confirm = False
        self.confirm_timeout_sec = 0
        self.audit_log.append(f"automatic rollback triggered: {reason}")


def build_healthy_observed_state(inventory: dict[str, Any], policy: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """Construct a clean observed state dictionary matching SoT and intended policy."""
    required_sessions = policy.get("bgp_policy", {}).get("required_sessions", {})
    observed: dict[str, dict[str, Any]] = {}
    for dev in inventory["devices"]:
        host = dev["hostname"]
        peers = {}
        for spec in required_sessions.get(host, []):
            peer_name, peer_asn_str = spec.split(":", 1)
            peers[peer_name] = int(peer_asn_str)
        observed[host] = {"bgp_peers": peers, "vlans": list(dev["vlans"])}
    return observed


def main() -> int:
    parser = argparse.ArgumentParser(description="NetDevOps SoT and drift validator")
    parser.add_argument("--inventory", type=Path, default=LAB_DIR / "inventory.json")
    parser.add_argument("--policy", type=Path, default=LAB_DIR / "intended_policy.yml")
    parser.add_argument("--simulate-rollback", action="store_true", help="Demonstrate NETCONF confirmed-commit rollback")
    args = parser.parse_args()

    inventory = json.loads(args.inventory.read_text(encoding="utf-8"))
    policy = parse_intended_policy(args.policy)

    schema_errors = validate_sot_schema(inventory)
    if schema_errors:
        print("SoT schema validation FAILED:")
        for err in schema_errors:
            print(f"  - {err}")
        return 1

    observed = build_healthy_observed_state(inventory, policy)
    drift = detect_drift(inventory, policy, observed)
    if drift["bgp_drift"] or drift["vlan_drift"]:
        print("Drift detected:", drift)
        return 1

    print(f"PASS: SoT schema valid ({len(inventory['devices'])} devices) and zero BGP/VLAN drift.")

    if args.simulate_rollback:
        sim = NetconfConfirmedCommitSimulator(running={"vlans": [100, 200]})
        sim.edit_config({"vlans": [100, 200, 999]})
        sim.commit_confirmed(timeout_sec=policy.get("netconf_confirmed_timeout_sec", 120))
        sim.rollback_on_timeout_or_failure("post-commit health check detected unauthorized VLAN 999")
        print("NETCONF rollback simulation log:")
        for entry in sim.audit_log:
            print(f"  * {entry}")
        print(f"Restored running state: {sim.running}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
