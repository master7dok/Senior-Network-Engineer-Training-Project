#!/usr/bin/env python3
"""Fail-closed NX-OS 64-bit (nxos64-cs vs nxos64-msll) upgrade readiness gate evaluator (stdlib only).

Evaluates 9 strict readiness gates per Nexus switch (never assuming ISSU is universally valid,
and enforcing ALL NOT_APPLICABLE -> NO_GO):
1. image_architecture: nxos64-cs vs nxos64-msll platform/image family parity.
2. bootflash_space: bootflash: free MB >= required minimum (image_size_mb + headroom_mb).
3. sha512_checksum: exact 128-hex-char SHA-512 match (show file ... sha512sum).
4. incompatibility_check: show incompatibility nxos pass with zero incompatible items.
5. checkpoint_backup: local checkpoint + startup-config save + off-box backup verified.
6. vpc_peer_health: vPC peer-ok + consistency success (NOT_APPLICABLE only if non-vPC).
7. rollback_plan: verified rollback plan, rollback image, and checkpoint target.
8. business_window: approved window, no freeze, duration >= upgrade + rollback buffer.
9. issu_eligibility: explicit ISSU eligibility (never assumed; EPLD/BIOS blocks ISSU).
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import re
from typing import Any

LOGGER = logging.getLogger("nexus_upgrade_readiness")

VALID_IMAGE_FAMILIES = frozenset({"nxos64-cs", "nxos64-msll"})
VALID_UPGRADE_MODES = frozenset({"issu", "disruptive"})
SHA512_RE = re.compile(r"^[0-9a-fA-F]{128}$")
DEFAULT_HEADROOM_MB = 2048
DEFAULT_MIN_FREE_MB = 4096
DEFAULT_ROLLBACK_BUFFER_MIN = 45


class UpgradeReadinessInputError(ValueError):
    """Raised when synthetic NX-OS upgrade readiness JSON fails validation."""


@dataclass(frozen=True)
class GateResult:
    """Single readiness gate evaluation result."""

    gate: str
    status: str  # PASS, FAIL, NOT_APPLICABLE
    reason_code: str
    expected: Any
    observed: Any
    message: str


@dataclass(frozen=True)
class SwitchUpgradeEvaluation:
    """Per-switch fail-closed GO / NO_GO decision."""

    hostname: str
    platform: str
    expected_image_family: str
    target_image: str
    upgrade_mode: str
    verdict: str  # GO, NO_GO
    pass_gates: int
    fail_gates: int
    not_applicable_gates: int
    blocking_reasons: list[str]
    gates: list[GateResult]


@dataclass(frozen=True)
class UpgradeReadinessReport:
    """Fleet-wide NX-OS 64-bit upgrade readiness gate report."""

    change_id: str
    simulated_evidence: bool
    device_tested: int
    overall_verdict: str  # GO, NO_GO
    switches_evaluated: int
    go_count: int
    no_go_count: int
    counts_by_reason: dict[str, int]
    switches: list[SwitchUpgradeEvaluation]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_dict(obj: Any, ctx: str) -> dict[str, Any]:
    if not isinstance(obj, dict):
        raise UpgradeReadinessInputError(f"Expected JSON object at '{ctx}'.")
    return obj


def _require_list(obj: Any, ctx: str) -> list[Any]:
    if not isinstance(obj, list):
        raise UpgradeReadinessInputError(f"Expected JSON list at '{ctx}'.")
    return obj


def _require_str(val: Any, ctx: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise UpgradeReadinessInputError(f"Expected non-empty string at '{ctx}'.")
    return val.strip()


def _detect_image_family(target_image: str) -> str:
    lower = target_image.strip().lower()
    if lower.startswith("nxos64-cs.") and lower.endswith(".bin"):
        return "nxos64-cs"
    if lower.startswith("nxos64-msll.") and lower.endswith(".bin"):
        return "nxos64-msll"
    return "UNKNOWN"


def evaluate_gate_verdict(gates: list[GateResult]) -> tuple[str, list[str]]:
    """Fail-closed verdict reducer: ALL NOT_APPLICABLE -> NO_GO; any FAIL -> NO_GO."""
    if not gates:
        return "NO_GO", ["NO_GATES_EVALUATED"]

    fail_reasons = [g.reason_code for g in gates if g.status == "FAIL"]
    pass_count = sum(1 for g in gates if g.status == "PASS")
    na_count = sum(1 for g in gates if g.status == "NOT_APPLICABLE")

    if na_count == len(gates) or pass_count == 0:
        reasons = fail_reasons if fail_reasons else ["ALL_GATES_NOT_APPLICABLE"]
        return "NO_GO", reasons
    if fail_reasons:
        return "NO_GO", fail_reasons
    return "GO", []


def load_upgrade_input(path: Path) -> dict[str, Any]:
    """Load and validate synthetic NX-OS 64-bit upgrade readiness JSON."""
    if not path.is_file():
        raise UpgradeReadinessInputError(f"Input file not found: '{path}'.")
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise UpgradeReadinessInputError(f"Failed to parse JSON '{path}': {exc}") from exc

    doc = _require_dict(raw, "root")
    switches = _require_list(doc.get("switches"), "switches")
    if not switches:
        raise UpgradeReadinessInputError("'switches' list must not be empty.")

    seen_hosts: set[str] = set()
    for idx, sw in enumerate(switches):
        sd = _require_dict(sw, f"switches[{idx}]")
        hostname = _require_str(sd.get("hostname"), f"switches[{idx}].hostname")
        if hostname in seen_hosts:
            raise UpgradeReadinessInputError(f"Duplicate switch hostname '{hostname}'.")
        seen_hosts.add(hostname)
        _require_str(sd.get("platform"), f"switches[{idx}].platform")

        for num_field in ("bootflash_free_mb", "image_size_mb", "window_duration_minutes", "estimated_upgrade_minutes"):
            if num_field in sd and sd[num_field] is not None:
                val = sd[num_field]
                if isinstance(val, bool) or not isinstance(val, (int, float)) or val < 0:
                    raise UpgradeReadinessInputError(
                        f"Field '{num_field}' on '{hostname}' must be non-negative number, got {val!r}."
                    )

    return doc


def _eval_image_architecture(sw: dict[str, Any]) -> GateResult:
    expected_fam = str(sw.get("expected_image_family") or "").strip().lower()
    target_image = str(sw.get("target_image") or "").strip()
    detected_fam = _detect_image_family(target_image) if target_image else "MISSING"

    if expected_fam not in VALID_IMAGE_FAMILIES:
        return GateResult(
            gate="image_architecture",
            status="FAIL",
            reason_code="MISSING_EXPECTED_IMAGE_FAMILY",
            expected="nxos64-cs or nxos64-msll",
            observed=expected_fam or None,
            message="Platform expected_image_family is missing or invalid (fail-closed).",
        )
    if detected_fam == "UNKNOWN" or detected_fam == "MISSING":
        return GateResult(
            gate="image_architecture",
            status="FAIL",
            reason_code="INVALID_NXOS64_IMAGE_FILENAME",
            expected=f"{expected_fam}.<version>.bin",
            observed=target_image or None,
            message=f"Target image '{target_image}' is not a valid 64-bit nxos64-cs/nxos64-msll image.",
        )
    if detected_fam != expected_fam:
        return GateResult(
            gate="image_architecture",
            status="FAIL",
            reason_code="IMAGE_ARCHITECTURE_MISMATCH",
            expected=expected_fam,
            observed=f"{detected_fam} ({target_image})",
            message=f"Image architecture mismatch: hardware expects '{expected_fam}' but staged '{target_image}'.",
        )
    return GateResult(
        gate="image_architecture",
        status="PASS",
        reason_code="IMAGE_ARCHITECTURE_VERIFIED",
        expected=expected_fam,
        observed=target_image,
        message=f"Staged 64-bit image '{target_image}' matches '{expected_fam}'.",
    )


def _eval_bootflash_space(sw: dict[str, Any]) -> GateResult:
    free_mb = sw.get("bootflash_free_mb")
    img_mb = sw.get("image_size_mb")
    headroom = sw.get("required_headroom_mb", DEFAULT_HEADROOM_MB)
    min_floor = sw.get("min_bootflash_free_mb", DEFAULT_MIN_FREE_MB)

    if free_mb is None or img_mb is None:
        return GateResult(
            gate="bootflash_space",
            status="FAIL",
            reason_code="MISSING_BOOTFLASH_TELEMETRY",
            expected="bootflash_free_mb and image_size_mb",
            observed={"bootflash_free_mb": free_mb, "image_size_mb": img_mb},
            message="Missing bootflash free space or image size telemetry (fail-closed).",
        )
    required_mb = max(float(min_floor), float(img_mb) + float(headroom))
    if float(free_mb) < required_mb:
        return GateResult(
            gate="bootflash_space",
            status="FAIL",
            reason_code="INSUFFICIENT_BOOTFLASH_SPACE",
            expected=f">= {required_mb:.0f} MB",
            observed=f"{float(free_mb):.0f} MB",
            message=f"bootflash: has {float(free_mb):.0f} MB free, below required {required_mb:.0f} MB.",
        )
    return GateResult(
        gate="bootflash_space",
        status="PASS",
        reason_code="BOOTFLASH_SPACE_SUFFICIENT",
        expected=f">= {required_mb:.0f} MB",
        observed=f"{float(free_mb):.0f} MB",
        message=f"bootflash: free space {float(free_mb):.0f} MB satisfies >= {required_mb:.0f} MB.",
    )


def _eval_sha512(sw: dict[str, Any]) -> GateResult:
    exp = str(sw.get("expected_sha512") or "").strip()
    obs = str(sw.get("observed_sha512") or "").strip()
    if not exp or not obs:
        return GateResult(
            gate="sha512_checksum",
            status="FAIL",
            reason_code="MISSING_SHA512_CHECKSUM",
            expected="128-hex-char expected & observed SHA-512",
            observed={"expected_present": bool(exp), "observed_present": bool(obs)},
            message="Missing expected or observed bootflash SHA-512 checksum (fail-closed).",
        )
    if not SHA512_RE.match(exp) or not SHA512_RE.match(obs):
        return GateResult(
            gate="sha512_checksum",
            status="FAIL",
            reason_code="MALFORMED_SHA512_CHECKSUM",
            expected="Valid 128-char hex SHA-512 digest",
            observed={"expected_len": len(exp), "observed_len": len(obs)},
            message="SHA-512 checksum string is malformed (must be 128 hex characters).",
        )
    if exp.lower() != obs.lower():
        return GateResult(
            gate="sha512_checksum",
            status="FAIL",
            reason_code="SHA512_CHECKSUM_MISMATCH",
            expected=exp.lower()[:16] + "...",
            observed=obs.lower()[:16] + "...",
            message="Staged image SHA-512 digest does not match Cisco release checksum.",
        )
    return GateResult(
        gate="sha512_checksum",
        status="PASS",
        reason_code="SHA512_CHECKSUM_MATCH",
        expected=exp.lower()[:16] + "...",
        observed=obs.lower()[:16] + "...",
        message="SHA-512 checksum verified on bootflash:.",
    )


def _eval_incompatibility(sw: dict[str, Any]) -> GateResult:
    passed = sw.get("incompatibility_check_passed")
    items = sw.get("incompatible_items")
    if passed is None or items is None or not isinstance(items, list):
        return GateResult(
            gate="incompatibility_check",
            status="FAIL",
            reason_code="MISSING_INCOMPATIBILITY_RESULT",
            expected="show incompatibility nxos pass + incompatible_items=[]",
            observed={"incompatibility_check_passed": passed, "incompatible_items": items},
            message="Missing `show incompatibility nxos` verification output (fail-closed).",
        )
    if passed is True and len(items) > 0:
        return GateResult(
            gate="incompatibility_check",
            status="FAIL",
            reason_code="CONTRADICTORY_INCOMPATIBILITY_TELEMETRY",
            expected="incompatibility_check_passed=False when incompatible_items non-empty",
            observed=items,
            message=f"Contradictory telemetry: passed=True yet {len(items)} incompatible item(s) listed.",
        )
    if not passed or len(items) > 0:
        return GateResult(
            gate="incompatibility_check",
            status="FAIL",
            reason_code="INCOMPATIBLE_CONFIG_DETECTED",
            expected="0 incompatible features/configs",
            observed=items or "failed",
            message=f"`show incompatibility` flagged blocking configuration(s): {items}.",
        )
    return GateResult(
        gate="incompatibility_check",
        status="PASS",
        reason_code="INCOMPATIBILITY_CHECK_PASSED",
        expected="0 incompatible items",
        observed=0,
        message="`show incompatibility nxos` passed with zero blockers.",
    )


def _eval_checkpoint_backup(sw: dict[str, Any]) -> GateResult:
    ckpt = sw.get("checkpoint_created")
    saved = sw.get("startup_config_saved")
    offbox = sw.get("offbox_backup_verified")
    if ckpt is True and saved is True and offbox is True:
        return GateResult(
            gate="checkpoint_backup",
            status="PASS",
            reason_code="CHECKPOINT_BACKUP_VERIFIED",
            expected="checkpoint + startup-config + offbox backup",
            observed="all verified",
            message="NX-OS checkpoint, startup-config save, and off-box backup verified.",
        )
    return GateResult(
        gate="checkpoint_backup",
        status="FAIL",
        reason_code="MISSING_CHECKPOINT_OR_BACKUP",
        expected="checkpoint_created=True, startup_config_saved=True, offbox_backup_verified=True",
        observed={"checkpoint_created": ckpt, "startup_config_saved": saved, "offbox_backup_verified": offbox},
        message="Pre-upgrade NX-OS checkpoint, startup-config save, or off-box backup is incomplete.",
    )


def _eval_vpc_peer_health(sw: dict[str, Any]) -> GateResult:
    vpc_cfg = sw.get("vpc_configured")
    if vpc_cfg is None:
        return GateResult(
            gate="vpc_peer_health",
            status="FAIL",
            reason_code="MISSING_VPC_TOPOLOGY_FLAG",
            expected="explicit boolean vpc_configured",
            observed=None,
            message="Missing vpc_configured flag (fail-closed).",
        )
    if vpc_cfg is False:
        return GateResult(
            gate="vpc_peer_health",
            status="NOT_APPLICABLE",
            reason_code="VPC_NOT_CONFIGURED",
            expected="N/A for non-vPC switch",
            observed="vpc_configured=False",
            message="Switch is standalone/non-vPC; vPC peer gate not applicable.",
        )

    peer_status = str(sw.get("vpc_peer_status") or "").strip().lower()
    cons_status = str(sw.get("vpc_consistency_status") or "").strip().lower()
    peer_link_up = sw.get("vpc_peer_link_up")

    if peer_status == "peer_ok" and cons_status == "success" and peer_link_up is True:
        return GateResult(
            gate="vpc_peer_health",
            status="PASS",
            reason_code="VPC_PEER_HEALTHY",
            expected="peer_ok + consistency=success + peer_link_up=True",
            observed=f"{peer_status}, {cons_status}, peer_link_up={peer_link_up}",
            message="vPC peer adjacency, peer-link, and global consistency checks are healthy.",
        )
    return GateResult(
        gate="vpc_peer_health",
        status="FAIL",
        reason_code="VPC_PEER_UNHEALTHY",
        expected="peer_ok + consistency=success + peer_link_up=True",
        observed={
            "vpc_peer_status": peer_status or None,
            "vpc_consistency_status": cons_status or None,
            "vpc_peer_link_up": peer_link_up,
        },
        message="vPC peer health check failed or incomplete; upgrading risks dual-active/orphan outage.",
    )


def _eval_rollback_plan(sw: dict[str, Any]) -> GateResult:
    verified = sw.get("rollback_plan_verified")
    rb_img = str(sw.get("rollback_image") or "").strip()
    rb_ckpt = str(sw.get("rollback_checkpoint") or "").strip()
    if verified is True and rb_img and rb_ckpt:
        return GateResult(
            gate="rollback_plan",
            status="PASS",
            reason_code="ROLLBACK_PLAN_VERIFIED",
            expected="verified plan + rollback_image + rollback_checkpoint",
            observed={"rollback_image": rb_img, "rollback_checkpoint": rb_ckpt},
            message=f"Deterministic rollback plan verified (image={rb_img}, checkpoint={rb_ckpt}).",
        )
    return GateResult(
        gate="rollback_plan",
        status="FAIL",
        reason_code="MISSING_OR_UNVERIFIED_ROLLBACK_PLAN",
        expected="rollback_plan_verified=True + rollback_image + rollback_checkpoint",
        observed={
            "rollback_plan_verified": verified,
            "rollback_image": rb_img or None,
            "rollback_checkpoint": rb_ckpt or None,
        },
        message="Rollback plan, prior NX-OS image, or rollback checkpoint is missing/unverified.",
    )


def _eval_business_window(sw: dict[str, Any]) -> GateResult:
    approved = sw.get("window_approved")
    freeze = sw.get("change_freeze_active")
    win_min = sw.get("window_duration_minutes")
    est_min = sw.get("estimated_upgrade_minutes")
    buf_min = sw.get("rollback_buffer_minutes", DEFAULT_ROLLBACK_BUFFER_MIN)

    if approved is not True or freeze is None or win_min is None or est_min is None:
        return GateResult(
            gate="business_window",
            status="FAIL",
            reason_code="MISSING_OR_UNAPPROVED_WINDOW",
            expected="window_approved=True, change_freeze_active=False, valid durations",
            observed={
                "window_approved": approved,
                "change_freeze_active": freeze,
                "window_duration_minutes": win_min,
                "estimated_upgrade_minutes": est_min,
            },
            message="Maintenance window is unapproved or missing timing/freeze metadata (fail-closed).",
        )
    if freeze is True:
        return GateResult(
            gate="business_window",
            status="FAIL",
            reason_code="CHANGE_FREEZE_ACTIVE",
            expected="change_freeze_active=False",
            observed=True,
            message="Business change freeze is active; upgrade blocked.",
        )
    needed = float(est_min) + float(buf_min)
    if float(win_min) < needed:
        return GateResult(
            gate="business_window",
            status="FAIL",
            reason_code="WINDOW_INSUFFICIENT_FOR_ROLLBACK",
            expected=f">= {needed:.0f} min (upgrade + {buf_min} min rollback buffer)",
            observed=f"{win_min} min",
            message=f"Window ({win_min} min) is shorter than upgrade + rollback buffer ({needed:.0f} min).",
        )
    return GateResult(
        gate="business_window",
        status="PASS",
        reason_code="BUSINESS_WINDOW_APPROVED",
        expected=f">= {needed:.0f} min, no freeze",
        observed=f"{win_min} min",
        message=f"Approved maintenance window ({win_min} min >= {needed:.0f} min) verified.",
    )


def _eval_issu_eligibility(sw: dict[str, Any]) -> GateResult:
    mode = str(sw.get("upgrade_mode") or "").strip().lower()
    if mode not in VALID_UPGRADE_MODES:
        return GateResult(
            gate="issu_eligibility",
            status="FAIL",
            reason_code="INVALID_OR_MISSING_UPGRADE_MODE",
            expected="issu or disruptive",
            observed=mode or None,
            message="Upgrade mode must be explicitly declared as 'issu' or 'disruptive' (fail-closed).",
        )
    if mode == "disruptive":
        return GateResult(
            gate="issu_eligibility",
            status="NOT_APPLICABLE",
            reason_code="DISRUPTIVE_MODE_SELECTED",
            expected="N/A for planned disruptive reload",
            observed="disruptive",
            message="Disruptive upgrade mode selected; non-disruptive ISSU gate not applicable.",
        )

    supported = sw.get("issu_supported_on_platform")
    non_disruptive = sw.get("issu_impact_non_disruptive")
    epld_req = sw.get("epld_or_bios_upgrade_required")
    blockers = sw.get("issu_blockers") or []

    if epld_req is True and non_disruptive is True:
        return GateResult(
            gate="issu_eligibility",
            status="FAIL",
            reason_code="CONTRADICTORY_ISSU_EPLD_STATE",
            expected="epld_or_bios_upgrade_required=False for non-disruptive ISSU",
            observed={"epld_or_bios_upgrade_required": True, "issu_impact_non_disruptive": True},
            message="Contradictory ISSU state: EPLD/BIOS upgrade forces cold reload and cannot be non-disruptive.",
        )
    if supported is not True or non_disruptive is not True or epld_req is not False or len(blockers) > 0:
        return GateResult(
            gate="issu_eligibility",
            status="FAIL",
            reason_code="ISSU_INELIGIBLE",
            expected="issu_supported_on_platform=True, issu_impact_non_disruptive=True, epld=False, blockers=[]",
            observed={
                "issu_supported_on_platform": supported,
                "issu_impact_non_disruptive": non_disruptive,
                "epld_or_bios_upgrade_required": epld_req,
                "issu_blockers": blockers,
            },
            message="ISSU requested but switch/path failed explicit `show install all impact` non-disruptive eligibility.",
        )
    return GateResult(
        gate="issu_eligibility",
        status="PASS",
        reason_code="ISSU_EXPLICITLY_ELIGIBLE",
        expected="Explicit non-disruptive ISSU verification",
        observed="verified non-disruptive",
        message="Explicit ISSU eligibility confirmed via `show install all impact`.",
    )


def evaluate_switch(sw: dict[str, Any]) -> SwitchUpgradeEvaluation:
    """Evaluate all 9 readiness gates for a single NX-OS switch (fail-closed)."""
    hostname = str(sw["hostname"]).strip()
    platform = str(sw["platform"]).strip()
    expected_fam = str(sw.get("expected_image_family") or "UNKNOWN").strip()
    target_image = str(sw.get("target_image") or "").strip()
    mode = str(sw.get("upgrade_mode") or "unspecified").strip().lower()

    na_overrides = {str(g).strip() for g in (sw.get("not_applicable_gates") or [])}
    evaluators = [
        ("image_architecture", _eval_image_architecture),
        ("bootflash_space", _eval_bootflash_space),
        ("sha512_checksum", _eval_sha512),
        ("incompatibility_check", _eval_incompatibility),
        ("checkpoint_backup", _eval_checkpoint_backup),
        ("vpc_peer_health", _eval_vpc_peer_health),
        ("rollback_plan", _eval_rollback_plan),
        ("business_window", _eval_business_window),
        ("issu_eligibility", _eval_issu_eligibility),
    ]

    gates: list[GateResult] = []
    for gate_name, fn in evaluators:
        if gate_name in na_overrides:
            gates.append(
                GateResult(
                    gate=gate_name,
                    status="NOT_APPLICABLE",
                    reason_code="OVERRIDE_NOT_APPLICABLE",
                    expected="Evaluated gate",
                    observed="NOT_APPLICABLE",
                    message=f"Gate '{gate_name}' marked NOT_APPLICABLE by input.",
                )
            )
        else:
            gates.append(fn(sw))

    verdict, blocking_reasons = evaluate_gate_verdict(gates)
    pass_cnt = sum(1 for g in gates if g.status == "PASS")
    fail_cnt = sum(1 for g in gates if g.status == "FAIL")
    na_cnt = sum(1 for g in gates if g.status == "NOT_APPLICABLE")

    return SwitchUpgradeEvaluation(
        hostname=hostname,
        platform=platform,
        expected_image_family=expected_fam,
        target_image=target_image,
        upgrade_mode=mode,
        verdict=verdict,
        pass_gates=pass_cnt,
        fail_gates=fail_cnt,
        not_applicable_gates=na_cnt,
        blocking_reasons=blocking_reasons,
        gates=gates,
    )


def evaluate_upgrade_readiness(doc: dict[str, Any]) -> UpgradeReadinessReport:
    """Evaluate all NX-OS switches and return fail-closed UpgradeReadinessReport."""
    change_id = str(doc.get("change_id") or "nxos64-upgrade-gate")
    evals = [evaluate_switch(sw) for sw in doc["switches"]]

    go_cnt = sum(1 for e in evals if e.verdict == "GO")
    no_go_cnt = sum(1 for e in evals if e.verdict == "NO_GO")
    overall = "GO" if evals and no_go_cnt == 0 else "NO_GO"
    reason_counts = dict(Counter(r for e in evals for r in e.blocking_reasons))

    return UpgradeReadinessReport(
        change_id=change_id,
        simulated_evidence=True,
        device_tested=0,
        overall_verdict=overall,
        switches_evaluated=len(evals),
        go_count=go_cnt,
        no_go_count=no_go_cnt,
        counts_by_reason=reason_counts,
        switches=evals,
    )


def render_json(report: UpgradeReadinessReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: UpgradeReadinessReport) -> str:
    """Render Markdown readiness gate matrix."""
    lines = [
        f"# NX-OS 64-Bit Upgrade Readiness Gate Report (`{report.change_id}`)",
        "",
        f"> **Simulated evidence (`device_tested={report.device_tested}`)** — Fail-closed evaluator (`ALL NOT_APPLICABLE -> NO_GO`)",
        "",
        f"- **Overall Verdict:** `{report.overall_verdict}`",
        f"- **Switches Evaluated:** {report.switches_evaluated} (GO={report.go_count}, NO_GO={report.no_go_count})",
        "",
        "| Hostname | Platform | Family | Mode | PASS | FAIL | N/A | Verdict | Blocking Reasons |",
        "| --- | --- | --- | --- | ---: | ---: | ---: | --- | --- |",
    ]
    for s in report.switches:
        reasons = ", ".join(s.blocking_reasons) if s.blocking_reasons else "None"
        lines.append(
            f"| `{s.hostname}` | `{s.platform}` | `{s.expected_image_family}` | `{s.upgrade_mode}` | "
            f"{s.pass_gates} | {s.fail_gates} | {s.not_applicable_gates} | `{s.verdict}` | {reasons} |"
        )
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Fail-closed NX-OS 64-bit (nxos64-cs vs nxos64-msll) upgrade readiness gate evaluator."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to upgrade readiness JSON (default: bundled sample_input.json).",
    )
    parser.add_argument("--format", choices=("json", "md"), default="json", help="Output format (default: json).")
    parser.add_argument("--out", type=Path, help="Optional output file path.")
    parser.add_argument(
        "--fail-on-no-go",
        action=argparse.BooleanOptionalAction,
        default=True,
        help="Exit code 2 when overall_verdict is NO_GO (default: true).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Stderr logging level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_upgrade_input(args.input)
    except UpgradeReadinessInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = evaluate_upgrade_readiness(doc)
    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 1

    if args.fail_on_no_go and report.overall_verdict == "NO_GO":
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
