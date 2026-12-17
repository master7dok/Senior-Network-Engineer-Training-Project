#!/usr/bin/env python3
"""Maintenance Change Gate pre-vs-post network state validator (stdlib only).

Evaluates:
1. BGP Established peer count stability.
2. OSPF Full neighbor count stability.
3. LACP port-channel / LAG bundled member counts.
4. Optical Rx dBm power budget (-12.0 dBm warning / -18.0 dBm abort).
5. Spanning Tree (STP) Root Bridge ID invariance.

Emits an explicit GO or ROLLBACK_ABORT decision with per-metric JSON diff and
Markdown operational report.
"""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

LOGGER = logging.getLogger("pre_post_validation")

DEFAULT_OPTIC_WARN_DBM = -12.0
DEFAULT_OPTIC_ABORT_DBM = -18.0


class ValidationInputError(ValueError):
    """Raised when pre-state or post-state JSON files fail validation."""


@dataclass(frozen=True)
class GateCheckDiff:
    """Single maintenance gate comparison between pre-state and post-state."""

    device: str
    vendor: str
    check: str
    target: str
    pre_value: Any
    post_value: Any
    delta: Any
    gate_status: str  # PASS, WARN, ABORT
    message: str


@dataclass(frozen=True)
class ValidationDecision:
    """Aggregated change gate evaluation result."""

    change_id: str
    decision: str  # GO or ROLLBACK_ABORT
    devices_checked: int
    abort_count: int
    warning_count: int
    pass_count: int
    optic_warn_threshold_dbm: float
    optic_abort_threshold_dbm: float
    abort_reasons: list[str]
    diff: list[GateCheckDiff]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_non_neg_int(value: Any, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise ValidationInputError(f"{context} must be a non-negative integer, got {value!r}.")
    return value


def load_state_snapshot(path: Path, expected_label: str) -> dict[str, Any]:
    """Load and structurally validate a pre_state or post_state JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise ValidationInputError(f"Unable to read {expected_label} file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise ValidationInputError(f"Malformed JSON in {expected_label} file '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise ValidationInputError(f"{expected_label} root must be a JSON object.")
    if "devices" not in data or not isinstance(data["devices"], list) or not data["devices"]:
        raise ValidationInputError(f"{expected_label} must define a non-empty 'devices' list.")

    seen_hosts: set[str] = set()
    for idx, dev in enumerate(data["devices"]):
        if not isinstance(dev, dict):
            raise ValidationInputError(f"{expected_label} device at index {idx} must be an object.")
        for key in ("hostname", "vendor", "bgp", "ospf", "lacp_bundles", "optics", "stp_instances"):
            if key not in dev:
                raise ValidationInputError(
                    f"{expected_label} device '{dev.get('hostname', idx)}' missing required key '{key}'."
                )
        host = str(dev["hostname"]).strip()
        if not host:
            raise ValidationInputError(f"{expected_label} device at index {idx} has empty 'hostname'.")
        if host in seen_hosts:
            raise ValidationInputError(f"Duplicate hostname '{host}' in {expected_label}.")
        seen_hosts.add(host)

        if not isinstance(dev["bgp"], dict) or "established_peers" not in dev["bgp"]:
            raise ValidationInputError(f"{expected_label} device '{host}' missing 'bgp.established_peers'.")
        _require_non_neg_int(dev["bgp"]["established_peers"], f"{host}.bgp.established_peers")

        if not isinstance(dev["ospf"], dict) or "full_neighbors" not in dev["ospf"]:
            raise ValidationInputError(f"{expected_label} device '{host}' missing 'ospf.full_neighbors'.")
        _require_non_neg_int(dev["ospf"]["full_neighbors"], f"{host}.ospf.full_neighbors")

        for list_key in ("lacp_bundles", "optics", "stp_instances"):
            if not isinstance(dev[list_key], list):
                raise ValidationInputError(f"{expected_label} device '{host}' field '{list_key}' must be a list.")

        for b in dev["lacp_bundles"]:
            if not isinstance(b, dict) or "bundle_name" not in b or "bundled_members" not in b:
                raise ValidationInputError(f"{expected_label} device '{host}' has malformed LACP bundle entry.")
            _require_non_neg_int(b["bundled_members"], f"{host}.lacp[{b['bundle_name']}].bundled_members")

        for opt in dev["optics"]:
            if not isinstance(opt, dict) or "interface" not in opt or "rx_dbm" not in opt:
                raise ValidationInputError(f"{expected_label} device '{host}' has malformed optic entry.")
            rx = opt["rx_dbm"]
            if rx is not None and (isinstance(rx, bool) or not isinstance(rx, (int, float))):
                raise ValidationInputError(f"{expected_label} device '{host}' optic '{opt['interface']}' rx_dbm must be numeric or null.")

        for stp in dev["stp_instances"]:
            if not isinstance(stp, dict) or "instance_id" not in stp or "root_bridge_id" not in stp:
                raise ValidationInputError(f"{expected_label} device '{host}' has malformed stp_instances entry.")
    return data


def evaluate_change_gate(
    pre_doc: dict[str, Any],
    post_doc: dict[str, Any],
    optic_warn_dbm: float = DEFAULT_OPTIC_WARN_DBM,
    optic_abort_dbm: float = DEFAULT_OPTIC_ABORT_DBM,
) -> ValidationDecision:
    """Compare pre-change and post-change snapshots and render GO vs ROLLBACK_ABORT."""
    if optic_abort_dbm >= optic_warn_dbm:
        raise ValidationInputError(
            f"optic_abort_dbm ({optic_abort_dbm}) must be strictly lower than optic_warn_dbm ({optic_warn_dbm})."
        )

    pre_map = {str(d["hostname"]).strip(): d for d in pre_doc["devices"]}
    post_map = {str(d["hostname"]).strip(): d for d in post_doc["devices"]}
    diff: list[GateCheckDiff] = []

    for host, pre_dev in sorted(pre_map.items()):
        vendor = str(pre_dev["vendor"])
        post_dev = post_map.get(host)
        if post_dev is None:
            LOGGER.error("Device '%s' missing from post-change snapshot!", host)
            diff.append(
                GateCheckDiff(
                    device=host,
                    vendor=vendor,
                    check="DEVICE_REACHABILITY",
                    target="snapshot",
                    pre_value="present",
                    post_value="MISSING",
                    delta=-1,
                    gate_status="ABORT",
                    message=f"Device '{host}' absent from post-change telemetry snapshot.",
                )
            )
            continue

        # 1. BGP Established peers
        pre_bgp = int(pre_dev["bgp"]["established_peers"])
        post_bgp = int(post_dev["bgp"]["established_peers"])
        bgp_delta = post_bgp - pre_bgp
        if post_bgp < pre_bgp:
            diff.append(
                GateCheckDiff(
                    device=host,
                    vendor=vendor,
                    check="BGP_ESTABLISHED_PEERS",
                    target="bgp",
                    pre_value=pre_bgp,
                    post_value=post_bgp,
                    delta=bgp_delta,
                    gate_status="ABORT",
                    message=f"BGP Established peer count dropped from {pre_bgp} to {post_bgp} (delta {bgp_delta}).",
                )
            )
        else:
            diff.append(
                GateCheckDiff(
                    device=host,
                    vendor=vendor,
                    check="BGP_ESTABLISHED_PEERS",
                    target="bgp",
                    pre_value=pre_bgp,
                    post_value=post_bgp,
                    delta=bgp_delta,
                    gate_status="PASS",
                    message=f"BGP Established peers stable ({pre_bgp} -> {post_bgp}).",
                )
            )

        # 2. OSPF Full neighbors
        pre_ospf = int(pre_dev["ospf"]["full_neighbors"])
        post_ospf = int(post_dev["ospf"]["full_neighbors"])
        ospf_delta = post_ospf - pre_ospf
        if post_ospf < pre_ospf:
            diff.append(
                GateCheckDiff(
                    device=host,
                    vendor=vendor,
                    check="OSPF_FULL_NEIGHBORS",
                    target="ospf",
                    pre_value=pre_ospf,
                    post_value=post_ospf,
                    delta=ospf_delta,
                    gate_status="ABORT",
                    message=f"OSPF Full adjacency count dropped from {pre_ospf} to {post_ospf} (delta {ospf_delta}).",
                )
            )
        else:
            diff.append(
                GateCheckDiff(
                    device=host,
                    vendor=vendor,
                    check="OSPF_FULL_NEIGHBORS",
                    target="ospf",
                    pre_value=pre_ospf,
                    post_value=post_ospf,
                    delta=ospf_delta,
                    gate_status="PASS",
                    message=f"OSPF Full adjacencies stable ({pre_ospf} -> {post_ospf}).",
                )
            )

        # 3. LACP bundled members
        pre_bundles = {b["bundle_name"]: b for b in pre_dev["lacp_bundles"]}
        post_bundles = {b["bundle_name"]: b for b in post_dev["lacp_bundles"]}
        for bname, pre_b in sorted(pre_bundles.items()):
            post_b = post_bundles.get(bname)
            pre_cnt = int(pre_b["bundled_members"])
            if post_b is None:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="LACP_BUNDLED_MEMBERS",
                        target=bname,
                        pre_value=pre_cnt,
                        post_value="MISSING",
                        delta=-pre_cnt,
                        gate_status="ABORT",
                        message=f"LACP bundle {bname} disappeared in post-change state.",
                    )
                )
                continue
            post_cnt = int(post_b["bundled_members"])
            b_delta = post_cnt - pre_cnt
            if post_cnt < pre_cnt:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="LACP_BUNDLED_MEMBERS",
                        target=bname,
                        pre_value=pre_cnt,
                        post_value=post_cnt,
                        delta=b_delta,
                        gate_status="ABORT",
                        message=f"LACP bundle {bname} lost bundled members ({pre_cnt} -> {post_cnt}).",
                    )
                )
            else:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="LACP_BUNDLED_MEMBERS",
                        target=bname,
                        pre_value=pre_cnt,
                        post_value=post_cnt,
                        delta=b_delta,
                        gate_status="PASS",
                        message=f"LACP bundle {bname} healthy ({pre_cnt} -> {post_cnt} members).",
                    )
                )

        # 4. Optical Rx dBm power budget
        pre_optics = {o["interface"]: o for o in pre_dev["optics"]}
        post_optics = {o["interface"]: o for o in post_dev["optics"]}
        all_opt_intfs = sorted(set(pre_optics.keys()) | set(post_optics.keys()))
        for intf in all_opt_intfs:
            pre_rx = pre_optics[intf]["rx_dbm"] if intf in pre_optics else None
            if intf not in post_optics:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="OPTICAL_RX_POWER",
                        target=intf,
                        pre_value=pre_rx,
                        post_value="MISSING",
                        delta=None,
                        gate_status="ABORT",
                        message=f"Optic telemetry missing post-change on {intf}.",
                    )
                )
                continue
            post_rx = post_optics[intf]["rx_dbm"]
            if post_rx is None:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="OPTICAL_RX_POWER",
                        target=intf,
                        pre_value=pre_rx,
                        post_value=None,
                        delta=None,
                        gate_status="ABORT",
                        message=f"Optical Rx LOS / unreadable DOM on {intf} (null dBm).",
                    )
                )
                continue
            post_rx_f = round(float(post_rx), 2)
            delta_db = round(post_rx_f - float(pre_rx), 2) if pre_rx is not None else None
            if post_rx_f <= optic_abort_dbm:
                status = "ABORT"
                msg = (
                    f"Optic {intf} Rx={post_rx_f} dBm breached ABORT budget "
                    f"(<= {optic_abort_dbm} dBm; pre={pre_rx} dBm)."
                )
            elif post_rx_f <= optic_warn_dbm:
                status = "WARN"
                msg = (
                    f"Optic {intf} Rx={post_rx_f} dBm breached WARNING budget "
                    f"(<= {optic_warn_dbm} dBm; pre={pre_rx} dBm)."
                )
            else:
                status = "PASS"
                msg = f"Optic {intf} Rx={post_rx_f} dBm within budget (pre={pre_rx} dBm)."
            diff.append(
                GateCheckDiff(
                    device=host,
                    vendor=vendor,
                    check="OPTICAL_RX_POWER",
                    target=intf,
                    pre_value=pre_rx,
                    post_value=post_rx_f,
                    delta=delta_db,
                    gate_status=status,
                    message=msg,
                )
            )

        # 5. STP Root Bridge ID invariance
        pre_stp = {s["instance_id"]: str(s["root_bridge_id"]) for s in pre_dev["stp_instances"]}
        post_stp = {s["instance_id"]: str(s["root_bridge_id"]) for s in post_dev["stp_instances"]}
        for inst_id, pre_root in sorted(pre_stp.items()):
            post_root = post_stp.get(inst_id)
            if post_root is None:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="STP_ROOT_BRIDGE",
                        target=inst_id,
                        pre_value=pre_root,
                        post_value="MISSING",
                        delta="changed",
                        gate_status="ABORT",
                        message=f"STP instance {inst_id} missing post-change.",
                    )
                )
            elif post_root != pre_root:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="STP_ROOT_BRIDGE",
                        target=inst_id,
                        pre_value=pre_root,
                        post_value=post_root,
                        delta="changed",
                        gate_status="ABORT",
                        message=f"STP Root Bridge ID changed on {inst_id}: {pre_root} -> {post_root}.",
                    )
                )
            else:
                diff.append(
                    GateCheckDiff(
                        device=host,
                        vendor=vendor,
                        check="STP_ROOT_BRIDGE",
                        target=inst_id,
                        pre_value=pre_root,
                        post_value=post_root,
                        delta="unchanged",
                        gate_status="PASS",
                        message=f"STP Root Bridge ID unchanged on {inst_id} ({pre_root}).",
                    )
                )

    abort_reasons = [f"{d.device} [{d.check}:{d.target}] {d.message}" for d in diff if d.gate_status == "ABORT"]
    abort_count = len(abort_reasons)
    warn_count = sum(1 for d in diff if d.gate_status == "WARN")
    pass_count = sum(1 for d in diff if d.gate_status == "PASS")
    decision = "ROLLBACK_ABORT" if abort_count > 0 else "GO"

    change_id = str(post_doc.get("change_id") or pre_doc.get("change_id") or "CHG-UNSPECIFIED")
    if decision == "ROLLBACK_ABORT":
        LOGGER.error("Change Gate %s decision=%s (%d abort triggers, %d warnings).", change_id, decision, abort_count, warn_count)
    elif warn_count > 0:
        LOGGER.warning("Change Gate %s decision=%s with %d warnings.", change_id, decision, warn_count)
    else:
        LOGGER.info("Change Gate %s decision=%s (%d checks passed).", change_id, decision, pass_count)

    return ValidationDecision(
        change_id=change_id,
        decision=decision,
        devices_checked=len(pre_map),
        abort_count=abort_count,
        warning_count=warn_count,
        pass_count=pass_count,
        optic_warn_threshold_dbm=optic_warn_dbm,
        optic_abort_threshold_dbm=optic_abort_dbm,
        abort_reasons=abort_reasons,
        diff=diff,
    )


def render_json(res: ValidationDecision) -> str:
    """Serialize ValidationDecision to formatted JSON."""
    payload = {
        "change_id": res.change_id,
        "decision": res.decision,
        "devices_checked": res.devices_checked,
        "abort_count": res.abort_count,
        "warning_count": res.warning_count,
        "pass_count": res.pass_count,
        "optic_thresholds_dbm": {
            "warning": res.optic_warn_threshold_dbm,
            "abort": res.optic_abort_threshold_dbm,
        },
        "abort_reasons": res.abort_reasons,
        "diff": [asdict(item) for item in res.diff],
    }
    return json.dumps(payload, indent=2)


def render_markdown(res: ValidationDecision) -> str:
    """Render ValidationDecision as an operator-ready Markdown gate report."""
    lines = [
        "# Maintenance Change Gate Validation Report",
        "",
        f"- **Change ID**: `{res.change_id}`",
        f"- **Gate Decision**: **`{res.decision}`**",
        f"- **Devices Checked**: `{res.devices_checked}`",
        f"- **Check Summary**: `PASS={res.pass_count}`, `WARN={res.warning_count}`, `ABORT={res.abort_count}`",
        f"- **Optical Budget**: `WARNING <= {res.optic_warn_threshold_dbm} dBm` / `ABORT <= {res.optic_abort_threshold_dbm} dBm`",
        "",
    ]

    if res.abort_reasons:
        lines.append("## Rollback Abort Triggers")
        lines.append("")
        for reason in res.abort_reasons:
            lines.append(f"- **ABORT**: {reason}")
        lines.append("")

    lines.extend([
        "## Pre vs Post State Diff",
        "",
        "| Status | Device | Vendor | Check | Target | Pre | Post | Delta | Detail |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ])
    for item in res.diff:
        msg = item.message.replace("|", "\\|")
        lines.append(
            f"| `{item.gate_status}` | `{item.device}` | `{item.vendor}` | `{item.check}` | "
            f"`{item.target}` | `{item.pre_value}` | `{item.post_value}` | `{item.delta}` | {msg} |"
        )
    lines.extend([
        "",
        "> **Deterministic Rollback Action:** If decision is `ROLLBACK_ABORT`, immediately trigger platform rollback (`configure replace` / `checkpoint rollback` / `load config version` / `execute restore config`) and verify recovery before closing the change window.",
    ])
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Evaluate Maintenance Change Gates across pre_state and post_state JSON snapshots."
    )
    parser.add_argument(
        "--pre",
        type=Path,
        default=base_dir / "pre_state.json",
        help="Path to pre_state.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--post",
        type=Path,
        default=base_dir / "post_state.json",
        help="Path to post_state.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--warn-rx-dbm",
        type=float,
        default=DEFAULT_OPTIC_WARN_DBM,
        help=f"Optical Rx warning threshold in dBm (default: {DEFAULT_OPTIC_WARN_DBM}).",
    )
    parser.add_argument(
        "--abort-rx-dbm",
        type=float,
        default=DEFAULT_OPTIC_ABORT_DBM,
        help=f"Optical Rx abort threshold in dBm (default: {DEFAULT_OPTIC_ABORT_DBM}).",
    )
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Stdout / --output format (default: markdown).",
    )
    parser.add_argument("--output", type=Path, help="Optional file path for selected --format.")
    parser.add_argument("--json-out", type=Path, help="Optional file path for JSON diff output.")
    parser.add_argument("--md-out", type=Path, help="Optional file path for Markdown report output.")
    parser.add_argument(
        "--strict-warnings",
        action="store_true",
        help="Return non-zero exit code 2 even on GO with optical warnings.",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured logging level on stderr (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        pre_doc = load_state_snapshot(args.pre, "pre_state")
        post_doc = load_state_snapshot(args.post, "post_state")
        res = evaluate_change_gate(
            pre_doc,
            post_doc,
            optic_warn_dbm=args.warn_rx_dbm,
            optic_abort_dbm=args.abort_rx_dbm,
        )
    except ValidationInputError as exc:
        LOGGER.error("Validation error: %s", exc)
        return 1

    json_txt = render_json(res)
    md_txt = render_markdown(res)
    primary = json_txt if args.format == "json" else md_txt

    try:
        if args.output:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_txt + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_txt + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Unable to write output artifact: %s", exc)
        return 1

    if res.decision == "ROLLBACK_ABORT":
        return 2
    if args.strict_warnings and res.warning_count > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
