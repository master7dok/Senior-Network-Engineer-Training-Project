#!/usr/bin/env python3
"""NAC Endpoint Profiler vs Asset CMDB Reconciliation Auditor (stdlib only).

Audits ISE profiled endpoints against authoritative CMDB asset records:
- IEEE 802 Locally Administered Address (LAA) randomized MAC detection
- Unknown ISE profile drift and low-certainty MAB bypass endpoints
- OUI-to-OS spoofing mismatches (e.g., Raspberry Pi / Consumer OUI claiming IP-Phone/Printer/Windows)
- OT PLC MAC exception governance validation (approved OT exclusions vs unapproved MAB)
- Unmanaged / shadow endpoints absent from CMDB
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_endpoint_inventory_recon")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
MAC_RE = re.compile(r"^[0-9A-Fa-f]{12}$")


class EndpointReconInputError(ValueError):
    """Raised when NAC/CMDB reconciliation JSON fails file or schema validation."""


@dataclass(frozen=True)
class ReconFinding:
    """Single endpoint profiling / CMDB reconciliation finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class EndpointReconSummary:
    """Per-endpoint reconciliation summary."""

    mac_address: str
    status: str
    is_laa_mac: bool
    oui_vendor: str
    ise_profile: str
    profile_certainty: int
    auth_method: str
    cmdb_asset_tag: str
    cmdb_class: str
    ot_exception_approved: bool


@dataclass(frozen=True)
class EndpointReconReport:
    """Aggregated NAC vs CMDB reconciliation report."""

    site: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    nac_endpoints_evaluated: int
    cmdb_assets_evaluated: int
    laa_mac_count: int
    ot_exceptions_validated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    endpoint_summaries: list[EndpointReconSummary]
    findings: list[ReconFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_str(value: Any, field_name: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise EndpointReconInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_int(value: Any, field_name: str, minimum: int = 0, maximum: int | None = None) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise EndpointReconInputError(f"Field '{field_name}' must be an integer.")
    if value < minimum or (maximum is not None and value > maximum):
        raise EndpointReconInputError(f"Field '{field_name}' out of range: {value}.")
    return value


def normalize_mac(raw_mac: Any, field_name: str) -> str:
    """Normalize MAC address to AA:BB:CC:DD:EE:FF."""
    raw = _require_str(raw_mac, field_name)
    cleaned = re.sub(r"[:.\-\s]", "", raw).upper()
    if not MAC_RE.match(cleaned):
        raise EndpointReconInputError(f"Field '{field_name}' invalid MAC address '{raw}'.")
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def is_laa_mac(norm_mac: str) -> bool:
    """Return True if IEEE 802 Locally Administered Address (U/L bit 1 of first octet) is set."""
    first_octet = int(norm_mac[:2], 16)
    return bool(first_octet & 0x02)


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate NAC endpoint & CMDB JSON fixture."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise EndpointReconInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise EndpointReconInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise EndpointReconInputError("Root JSON payload must be an object.")
    if not isinstance(doc.get("oui_vendor_map"), dict):
        raise EndpointReconInputError("Field 'oui_vendor_map' must be an object.")
    if not isinstance(doc.get("nac_endpoints"), list) or not doc["nac_endpoints"]:
        raise EndpointReconInputError("Field 'nac_endpoints' must be a non-empty list.")
    if not isinstance(doc.get("cmdb_assets"), list):
        raise EndpointReconInputError("Field 'cmdb_assets' must be a list.")

    for idx, ep in enumerate(doc["nac_endpoints"]):
        if not isinstance(ep, dict):
            raise EndpointReconInputError(f"nac_endpoints[{idx}] must be an object.")
        normalize_mac(ep.get("mac_address"), f"nac_endpoints[{idx}].mac_address")
        _require_str(ep.get("ise_profile"), f"nac_endpoints[{idx}].ise_profile")
        _require_int(ep.get("profile_certainty", 0), f"nac_endpoints[{idx}].profile_certainty", minimum=0, maximum=100)
        _require_str(ep.get("auth_method"), f"nac_endpoints[{idx}].auth_method")

    for idx, asset in enumerate(doc["cmdb_assets"]):
        if not isinstance(asset, dict):
            raise EndpointReconInputError(f"cmdb_assets[{idx}] must be an object.")
        _require_str(asset.get("asset_tag"), f"cmdb_assets[{idx}].asset_tag")
        normalize_mac(asset.get("mac_address"), f"cmdb_assets[{idx}].mac_address")
        _require_str(asset.get("asset_class"), f"cmdb_assets[{idx}].asset_class")

    return doc


def reconcile_nac_endpoints(doc: dict[str, Any]) -> EndpointReconReport:
    """Reconcile ISE endpoint profiler outputs with authoritative CMDB assets."""
    meta = doc.get("metadata") or {}
    oui_map: dict[str, dict[str, Any]] = {}
    for k, v in doc["oui_vendor_map"].items():
        prefix = re.sub(r"[:.\-\s]", "", str(k)).upper()[:6]
        oui_map[prefix] = v if isinstance(v, dict) else {"vendor": str(v), "allowed_classes": []}

    cmdb_by_mac: dict[str, dict[str, Any]] = {}
    for asset in doc["cmdb_assets"]:
        mac = normalize_mac(asset["mac_address"], "cmdb.mac_address")
        cmdb_by_mac[mac] = asset

    findings: list[ReconFinding] = []
    summaries: list[EndpointReconSummary] = []
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    laa_count = 0
    ot_ok_count = 0

    for ep in doc["nac_endpoints"]:
        mac = normalize_mac(ep["mac_address"], "ep.mac_address")
        laa = is_laa_mac(mac)
        if laa:
            laa_count += 1
        oui_hex = mac.replace(":", "")[:6]
        oui_info = oui_map.get(oui_hex)
        oui_vendor = "Randomized-LAA" if laa else (str(oui_info.get("vendor", "Unknown-OUI")) if oui_info else "Unknown-OUI")

        profile = str(ep["ise_profile"]).strip()
        certainty = int(ep.get("profile_certainty", 0))
        auth_method = str(ep["auth_method"]).strip().upper()
        os_hint = str(ep.get("user_agent_or_os_hint") or "").strip()

        cmdb = cmdb_by_mac.get(mac)
        asset_tag = str(cmdb["asset_tag"]).strip() if cmdb else "MISSING"
        asset_class = str(cmdb["asset_class"]).strip() if cmdb else "Unmanaged"
        ot_approved = bool(cmdb.get("ot_exception_approved", False)) if cmdb else False

        worst = "HEALTHY"

        def add_finding(sev: str, cat: str, scope: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
            nonlocal worst
            findings.append(ReconFinding(sev, cat, scope, mac, obs, exp, msg, rem))
            if rank_map[sev] > rank_map[worst]:
                worst = sev

        # 1. LAA randomized MAC check
        static_classes = {"Printer", "IP-Phone", "OT-PLC", "Medical", "Server"}
        if laa:
            if auth_method == "MAB" or asset_class in static_classes:
                add_finding(
                    "CRITICAL",
                    "LAA_MAC_ON_STATIC_OR_MAB_ENDPOINT",
                    "MAC_HYGIENE",
                    {"mac": mac, "auth_method": auth_method, "asset_class": asset_class},
                    "globally unique burned-in OUI MAC (U/L bit = 0)",
                    f"Endpoint '{mac}' uses a locally administered (randomized) MAC on {auth_method} / class '{asset_class}', breaking MAB persistence and OUI profiling.",
                    "Disable MAC randomization on corporate wired/managed NICs via MDM or require EAP-TLS certificate identity.",
                )
            else:
                add_finding(
                    "WARN",
                    "LAA_RANDOMIZED_MAC_DETECTED",
                    "MAC_HYGIENE",
                    mac,
                    "burned-in corporate OUI MAC",
                    f"Endpoint '{mac}' presents an IEEE 802 LAA randomized MAC, degrading ISE profiler correlation.",
                    "Enforce predictable MAC policy on corporate Wi-Fi/wired profiles via GPO/MDM.",
                )

        # 2. CMDB reconciliation & OT PLC exception governance
        if cmdb is None:
            if auth_method == "MAB":
                add_finding(
                    "CRITICAL",
                    "ROGUE_MAB_UNMANAGED_HOST",
                    "CMDB_RECON",
                    {"mac": mac, "profile": profile, "port": ep.get("switch_port")},
                    "registered CMDB asset for MAB port",
                    f"Unmanaged MAC '{mac}' authenticated via MAB on '{ep.get('switch_port')}' with zero CMDB record.",
                    "Quarantine port, verify physical asset ownership, and onboard to CMDB or move to 802.1X.",
                )
            else:
                add_finding(
                    "WARN",
                    "SHADOW_ENDPOINT_MISSING_FROM_CMDB",
                    "CMDB_RECON",
                    {"mac": mac, "profile": profile},
                    "registered asset in CMDB",
                    f"Authenticated endpoint '{mac}' (profile '{profile}') is missing from asset CMDB.",
                    "Sync ISE Endpoint Identity Group with CMDB / ServiceNow asset discovery.",
                )
        elif asset_class == "OT-PLC":
            if ot_approved and not laa:
                ot_ok_count += 1
            else:
                add_finding(
                    "CRITICAL",
                    "UNAPPROVED_OT_PLC_MAB_BYPASS",
                    "OT_GOVERNANCE",
                    {"asset_tag": asset_tag, "ot_exception_approved": ot_approved, "laa": laa},
                    "ot_exception_approved=True and burned-in OT OUI MAC",
                    f"OT-PLC asset '{asset_tag}' ({mac}) lacks approved OT MAB exception or uses invalid LAA MAC.",
                    "Obtain OT security exception sign-off, pin burned-in MAC to switch port, and apply restrictive OT dACL/SGT.",
                )

        # 3. Unknown profile drift
        if profile.lower() == "unknown" or certainty < 30:
            if auth_method == "MAB":
                add_finding(
                    "CRITICAL",
                    "UNPROFILED_MAB_ENDPOINT",
                    "PROFILING",
                    {"profile": profile, "certainty": certainty, "auth_method": auth_method},
                    "profile != Unknown and certainty >= 30 on MAB",
                    f"MAB endpoint '{mac}' fell into '{profile}' profile (certainty={certainty}), risking wrong IoT/quarantine AuthZ.",
                    "Enable DHCP/HTTP/CDP/LLDP/SNMP ISE probes on access switch ('ip helper-address', 'device-tracking') and verify sensor feeds.",
                )
            else:
                add_finding(
                    "WARN",
                    "UNKNOWN_PROFILE_DRIFT",
                    "PROFILING",
                    {"profile": profile, "certainty": certainty},
                    "certainty >= 30 and specific ISE profile",
                    f"Endpoint '{mac}' exhibits ISE profile drift ('{profile}', certainty={certainty}).",
                    "Check ISE Profiling Policy conditions and probe collection for subnet.",
                )

        # 4. OUI-to-OS spoofing mismatch (only for non-LAA known OUIs)
        if not laa and oui_info:
            allowed_classes = {str(c).lower() for c in oui_info.get("allowed_classes", [])}
            allowed_os = {str(o).lower() for o in oui_info.get("allowed_os_tokens", [])}
            claimed_tokens = f"{profile} {os_hint} {asset_class}".lower()

            if allowed_classes and cmdb and asset_class.lower() not in allowed_classes:
                add_finding(
                    "CRITICAL",
                    "OUI_TO_OS_SPOOFING_MISMATCH",
                    "SPOOF_DETECTION",
                    {"mac": mac, "oui_vendor": oui_vendor, "claimed_class": asset_class, "os_hint": os_hint},
                    f"asset_class in {sorted(allowed_classes)} for OUI {oui_hex}",
                    f"MAC '{mac}' (OUI '{oui_vendor}') claims CMDB class '{asset_class}' / profile '{profile}', indicating potential MAC spoofing.",
                    "Investigate port for MAC spoofing / unauthorized Raspberry Pi or rogue NIC adapter; enable MAB+OUI policy guard.",
                )
            elif allowed_os and os_hint and not any(tok in claimed_tokens for tok in allowed_os):
                add_finding(
                    "CRITICAL",
                    "OUI_TO_OS_SPOOFING_MISMATCH",
                    "SPOOF_DETECTION",
                    {"mac": mac, "oui_vendor": oui_vendor, "os_hint": os_hint, "profile": profile},
                    f"OS/profile matching OUI '{oui_vendor}' ({sorted(allowed_os)})",
                    f"MAC '{mac}' (OUI '{oui_vendor}') presents contradictory OS/profile telemetry ('{os_hint}' / '{profile}').",
                    "Block endpoint via ANC quarantine and verify physical device on switch port.",
                )

        summaries.append(
            EndpointReconSummary(
                mac_address=mac,
                status=worst,
                is_laa_mac=laa,
                oui_vendor=oui_vendor,
                ise_profile=profile,
                profile_certainty=certainty,
                auth_method=auth_method,
                cmdb_asset_tag=asset_tag,
                cmdb_class=asset_class,
                ot_exception_approved=ot_approved,
            )
        )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    return EndpointReconReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        nac_endpoints_evaluated=len(summaries),
        cmdb_assets_evaluated=len(doc["cmdb_assets"]),
        laa_mac_count=laa_count,
        ot_exceptions_validated=ot_ok_count,
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        endpoint_summaries=summaries,
        findings=findings,
    )


def render_json(report: EndpointReconReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: EndpointReconReport) -> str:
    """Render Markdown endpoint reconciliation report."""
    lines = [
        f"# NAC Endpoint Profiler vs CMDB Reconciliation (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **NAC Endpoints:** {report.nac_endpoints_evaluated} | **CMDB Assets:** {report.cmdb_assets_evaluated} | **LAA MACs:** {report.laa_mac_count} | **Validated OT Exceptions:** {report.ot_exceptions_validated}",
        "",
        "## Endpoint Reconciliation Summary",
        "",
        "| MAC Address | Status | LAA | OUI Vendor | ISE Profile (Cert) | Auth | CMDB Tag / Class | OT Approved |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for e in report.endpoint_summaries:
        lines.append(
            f"| `{e.mac_address}` | `{e.status}` | `{e.is_laa_mac}` | `{e.oui_vendor}` | "
            f"`{e.ise_profile}` ({e.profile_certainty}) | `{e.auth_method}` | `{e.cmdb_asset_tag}` / `{e.cmdb_class}` | `{e.ot_exception_approved}` |"
        )
    if not report.findings:
        lines.extend(["", "All NAC profiled endpoints reconcile cleanly with CMDB and OUI/LAA hygiene."])
        return "\n".join(lines)
    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Scope | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(f"| `{f.severity}` | `{f.scope}` | `{f.subject}` | `{f.category}` | `{f.observed}` | `{f.expected}` | {f.message} |")
    return "\n".join(lines)


def render_cli(report: EndpointReconReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"NAC Endpoint Inventory Recon | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | NAC={report.nac_endpoints_evaluated} CMDB={report.cmdb_assets_evaluated} LAA={report.laa_mac_count} OT_OK={report.ot_exceptions_validated}",
        "-" * 96,
    ]
    for e in report.endpoint_summaries:
        lines.append(
            f"  [{e.status:<8}] {e.mac_address} laa={str(e.is_laa_mac):<5} oui={e.oui_vendor:<16} "
            f"prof={e.ise_profile}({e.profile_certainty}) cmdb={e.cmdb_asset_tag}/{e.cmdb_class}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All endpoints reconciled cleanly with CMDB.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Reconcile NAC profiled endpoints against asset CMDB, detecting LAA MACs, profile drift, OUI spoofing, and OT PLC exceptions.")
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional JSON input path.")
    parser.add_argument("-i", "--input", dest="input_opt", type=Path, help=f"Path to JSON fixture (default: {base_dir / 'sample_input.json'}).")
    parser.add_argument("--format", choices=("cli", "md", "json"), default="cli", help="Stdout output format (default: cli).")
    parser.add_argument("--out", "--output", dest="out", type=Path, help="Optional primary output file path.")
    parser.add_argument("--json-out", dest="json_out", type=Path, help="Optional JSON report output file path.")
    parser.add_argument("--md-out", dest="md_out", type=Path, help="Optional Markdown report output file path.")
    parser.add_argument("--log-level", choices=("DEBUG", "INFO", "WARNING", "ERROR"), default="WARNING", help="Stderr log level.")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)
    target = args.input_opt or args.input_pos or (Path(__file__).resolve().parent / "sample_input.json")

    try:
        doc = load_input(target)
    except EndpointReconInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = reconcile_nac_endpoints(doc)
    json_text = render_json(report)
    md_text = render_markdown(report)
    primary = json_text if args.format == "json" else (md_text if args.format == "md" else render_cli(report))

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_text + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_text + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing output: %s", exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
