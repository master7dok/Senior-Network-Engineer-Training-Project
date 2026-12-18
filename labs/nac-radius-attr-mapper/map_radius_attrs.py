#!/usr/bin/env python3
"""Cisco ISE AuthZ Profile <-> Aruba ClearPass Enforcement / DUR Linter & Translator (stdlib only).

Validates and translates RADIUS authorization attributes across Cisco ISE and HPE Aruba ClearPass:
- Lints Cisco ISE dACL syntax (enforces 'any' source, bans direction tokens, checks ip:inacl# sequence)
- Validates Cisco-AVPair cts:security-group-tag (<hex>-<gen>) and url-redirect / url-redirect-acl pairs
- Lints ClearPass Downloadable User Roles (DUR), Aruba-User-Role, and Filter-ID length/conflicts
- Generates deterministic cross-vendor translated attribute profiles (ISE <-> ClearPass)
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

LOGGER = logging.getLogger("nac_radius_attr_mapper")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
CTS_SGT_RE = re.compile(r"^cts:security-group-tag=([0-9a-fA-F]{4})-([0-9a-fA-F]{2})$")
INACL_RE = re.compile(r"^ip:inacl#(\d+)=(.+)$")
DACL_LINE_RE = re.compile(r"^(permit|deny)\s+(ip|tcp|udp|icmp|gre|esp|ahp)\s+(\S+)\s+(.+)$", re.IGNORECASE)


class RadiusMapperInputError(ValueError):
    """Raised when RADIUS attribute mapping fixture fails validation."""


@dataclass(frozen=True)
class AttrMapperFinding:
    """Single RADIUS attribute lint or translation finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class TranslatedProfile:
    """Cross-vendor translated RADIUS authorization profile."""

    source_vendor: str
    source_name: str
    target_vendor: str
    target_name: str
    status: str
    translated_attributes: dict[str, Any]
    translation_notes: list[str]


@dataclass(frozen=True)
class RadiusAttrMapperReport:
    """Aggregated RADIUS attribute lint & translation report."""

    site: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    ise_profiles_evaluated: int
    clearpass_profiles_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    translations: list[TranslatedProfile]
    findings: list[AttrMapperFinding]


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
        raise RadiusMapperInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate ISE & ClearPass authorization profile fixture."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise RadiusMapperInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise RadiusMapperInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise RadiusMapperInputError("Root JSON payload must be an object.")
    ise = doc.get("ise_profiles", [])
    cppm = doc.get("clearpass_profiles", [])
    if not isinstance(ise, list) or not isinstance(cppm, list) or (not ise and not cppm):
        raise RadiusMapperInputError("Fixture must define at least one profile in 'ise_profiles' or 'clearpass_profiles'.")

    for idx, p in enumerate(ise):
        if not isinstance(p, dict):
            raise RadiusMapperInputError(f"ise_profiles[{idx}] must be an object.")
        _require_str(p.get("name"), f"ise_profiles[{idx}].name")
        if not isinstance(p.get("dacl_lines", []), list):
            raise RadiusMapperInputError(f"ise_profiles[{idx}].dacl_lines must be a list.")
        if not isinstance(p.get("av_pairs", []), list):
            raise RadiusMapperInputError(f"ise_profiles[{idx}].av_pairs must be a list.")

    for idx, p in enumerate(cppm):
        if not isinstance(p, dict):
            raise RadiusMapperInputError(f"clearpass_profiles[{idx}] must be an object.")
        _require_str(p.get("name"), f"clearpass_profiles[{idx}].name")
        if not isinstance(p.get("dur_class_rules", []), list):
            raise RadiusMapperInputError(f"clearpass_profiles[{idx}].dur_class_rules must be a list.")

    return doc


def _lint_dacl_line(line: str) -> tuple[str | None, str | None]:
    """Return (category, detail) if a dACL ACE violates IOS-XE syntax."""
    stripped = line.strip()
    tokens = stripped.split()
    if tokens and tokens[-1].lower() in {"in", "out"}:
        return ("DACL_DIRECTION_KEYWORD_UNSUPPORTED", f"ACE '{stripped}' includes unsupported direction keyword '{tokens[-1]}'.")
    m = DACL_LINE_RE.match(stripped)
    if not m:
        return ("DACL_MALFORMED_ACE_SYNTAX", f"ACE '{stripped}' does not match '<permit|deny> <proto> any <dst>'.")
    src = m.group(3).lower()
    if src != "any":
        return ("DACL_NON_ANY_SOURCE_SYNTAX_ERROR", f"IOS-XE dACL ACE '{stripped}' uses source '{src}' instead of 'any' (switch rejects non-any dACL source).")
    return (None, None)


def map_radius_attrs(doc: dict[str, Any]) -> RadiusAttrMapperReport:
    """Lint ISE/ClearPass profiles and build cross-vendor RADIUS attribute translations."""
    meta = doc.get("metadata") or {}
    findings: list[AttrMapperFinding] = []
    translations: list[TranslatedProfile] = []
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    # 1. Lint & Translate Cisco ISE -> ClearPass
    for prof in doc.get("ise_profiles", []):
        name = str(prof["name"]).strip()
        worst = "HEALTHY"
        notes: list[str] = []

        def add_ise_finding(sev: str, cat: str, scope: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
            nonlocal worst
            findings.append(AttrMapperFinding(sev, cat, scope, f"ISE:{name}", obs, exp, msg, rem))
            if rank_map[sev] > rank_map[worst]:
                worst = sev

        dacl_lines = [str(l).strip() for l in prof.get("dacl_lines", []) if str(l).strip()]
        if len(dacl_lines) > 100:
            add_ise_finding(
                "WARN",
                "DACL_TCAM_SCALE_RISK",
                "ISE_DACL",
                f"{len(dacl_lines)} ACEs",
                "<= 100 ACEs per dACL",
                f"ISE dACL '{prof.get('dacl_name', name)}' has {len(dacl_lines)} lines, risking switch security-ACL TCAM exhaustion.",
                "Consolidate subnets or enforce macro-segmentation via TrustSec SGT/SGACL.",
            )
        for line in dacl_lines:
            err_cat, err_msg = _lint_dacl_line(line)
            if err_cat:
                add_ise_finding(
                    "CRITICAL",
                    err_cat,
                    "ISE_DACL",
                    line,
                    "<permit|deny> <proto> any <destination>",
                    err_msg or f"Invalid dACL ACE '{line}'.",
                    "Rewrite dACL source address to 'any' and omit 'in'/'out' keywords.",
                )
            elif re.match(r"^permit\s+ip\s+any\s+any$", line, re.IGNORECASE):
                add_ise_finding(
                    "WARN",
                    "DACL_UNSCOPED_PERMIT_ANY",
                    "ISE_DACL",
                    line,
                    "least-privilege scoped ACEs",
                    f"ISE profile '{name}' contains unscoped 'permit ip any any' in dACL.",
                    "Replace with explicit internal deny/permit ACEs or pair with strict SGT.",
                )

        av_pairs = [str(a).strip() for a in prof.get("av_pairs", []) if str(a).strip()]
        inacl_indices: list[int] = []
        has_redirect_acl = bool(prof.get("url_redirect_acl"))
        has_redirect_url = bool(prof.get("url_redirect_url"))
        sgt_hex_val: str | None = prof.get("sgt_hex")

        for av in av_pairs:
            m_inacl = INACL_RE.match(av)
            if m_inacl:
                idx_num = int(m_inacl.group(1))
                inacl_indices.append(idx_num)
                err_cat, err_msg = _lint_dacl_line(m_inacl.group(2))
                if err_cat:
                    add_ise_finding(
                        "CRITICAL",
                        err_cat,
                        "CISCO_AVPAIR",
                        av,
                        "ip:inacl#N=<permit|deny> <proto> any <dst>",
                        err_msg or f"Malformed ip:inacl AVPair '{av}'.",
                        "Fix ip:inacl ACE syntax with 'any' source.",
                    )
            elif av.startswith("cts:security-group-tag="):
                m_sgt = CTS_SGT_RE.match(av)
                if not m_sgt:
                    add_ise_finding(
                        "CRITICAL",
                        "INVALID_CTS_SGT_AVPAIR",
                        "TRUSTSEC_AVPAIR",
                        av,
                        "cts:security-group-tag=<4hex>-<2hex> (e.g. 000a-01)",
                        f"Malformed TrustSec AVPair '{av}' in ISE profile '{name}'.",
                        "Format TrustSec AVPair as 4-hex SGT plus 2-hex generation tag (e.g., 000a-01).",
                    )
                else:
                    sgt_hex_val = m_sgt.group(1)
            elif av.startswith("url-redirect-acl="):
                has_redirect_acl = True
            elif av.startswith("url-redirect="):
                has_redirect_url = True
                if av.split("=", 1)[1].strip().lower().startswith("http://"):
                    add_ise_finding(
                        "WARN",
                        "INSECURE_HTTP_URL_REDIRECT",
                        "CWA_REDIRECT",
                        av,
                        "https:// portal redirect URL",
                        f"CWA redirect AVPair '{av}' uses unencrypted http://.",
                        "Serve ISE guest/posture portals over https:// with trusted CA certificate.",
                    )

        if inacl_indices and inacl_indices != list(range(1, len(inacl_indices) + 1)):
            add_ise_finding(
                "WARN",
                "NON_SEQUENTIAL_INACL_INDEX",
                "CISCO_AVPAIR",
                inacl_indices,
                list(range(1, len(inacl_indices) + 1)),
                f"ip:inacl# indices {inacl_indices} are not contiguous 1..N.",
                "Renumber ip:inacl#1..N sequentially to avoid silent IOS-XE ACE truncation.",
            )

        if has_redirect_acl != has_redirect_url:
            add_ise_finding(
                "CRITICAL",
                "INCOMPLETE_URL_REDIRECT_PAIR",
                "CWA_REDIRECT",
                {"has_url_redirect_acl": has_redirect_acl, "has_url_redirect": has_redirect_url},
                "both url-redirect-acl and url-redirect present",
                f"ISE profile '{name}' defines only one half of url-redirect/url-redirect-acl pair, breaking CWA portal redirection.",
                "Include both 'url-redirect-acl=<PREAUTH_ACL>' and 'url-redirect=https://...' in the Authorization Profile.",
            )
        if prof.get("url_redirect_url") and str(prof["url_redirect_url"]).lower().startswith("http://"):
            add_ise_finding(
                "WARN",
                "INSECURE_HTTP_URL_REDIRECT",
                "CWA_REDIRECT",
                prof["url_redirect_url"],
                "https:// portal URL",
                f"Profile '{name}' url_redirect_url uses cleartext http://.",
                "Migrate CWA portal redirect to HTTPS.",
            )

        dur_rules = [f"10 class ipv4 {name}_CLASS action {line}" for line in dacl_lines] or [f"10 class ipv4 {name}_DEFAULT action permit"]
        if sgt_hex_val:
            notes.append(f"TrustSec SGT 0x{sgt_hex_val} mapped to ClearPass Aruba-User-Role '{name}_ROLE' (no native Cisco SGT tag in standard RADIUS DUR).")
        translated_cppm = {
            "Aruba-User-Role": f"DUR_{name.upper()}",
            "Downloadable-User-Role": True,
            "DUR-Class-Rules": dur_rules,
            "Tunnel-Private-Group-ID": prof.get("vlan"),
            "Session-Timeout": prof.get("reauth_timer_sec", 28800),
        }
        if prof.get("url_redirect_url"):
            translated_cppm["Aruba-Captive-Portal-URL"] = prof["url_redirect_url"]
        translations.append(
            TranslatedProfile(
                source_vendor="Cisco_ISE",
                source_name=name,
                target_vendor="Aruba_ClearPass",
                target_name=f"DUR_{name.upper()}",
                status=worst,
                translated_attributes=translated_cppm,
                translation_notes=notes,
            )
        )

    # 2. Lint & Translate Aruba ClearPass -> Cisco ISE
    for prof in doc.get("clearpass_profiles", []):
        name = str(prof["name"]).strip()
        worst = "HEALTHY"
        notes = []

        def add_cppm_finding(sev: str, cat: str, scope: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
            nonlocal worst
            findings.append(AttrMapperFinding(sev, cat, scope, f"CPPM:{name}", obs, exp, msg, rem))
            if rank_map[sev] > rank_map[worst]:
                worst = sev

        is_dur = bool(prof.get("downloadable_user_role", False))
        role = str(prof.get("aruba_user_role") or "").strip()
        dur_rules = [str(r).strip() for r in prof.get("dur_class_rules", []) if str(r).strip()]
        filter_id = str(prof.get("filter_id") or "").strip()
        vlan = prof.get("vlan")

        if is_dur:
            if not role or not dur_rules:
                add_cppm_finding(
                    "CRITICAL",
                    "EMPTY_DUR_CLASS_RULES",
                    "CLEARPASS_DUR",
                    {"aruba_user_role": role, "dur_class_rules": len(dur_rules)},
                    "non-empty aruba_user_role and dur_class_rules",
                    f"ClearPass DUR profile '{name}' enables Downloadable User Role without role name or policy rules.",
                    "Populate Aruba-User-Role and valid AOS-CX DUR policy class rules.",
                )

        if filter_id:
            if len(filter_id) > 64:
                add_cppm_finding(
                    "CRITICAL",
                    "FILTER_ID_EXCEEDS_LENGTH",
                    "RADIUS_FILTER_ID",
                    f"len={len(filter_id)}",
                    "<= 64 characters",
                    f"ClearPass Filter-ID '{filter_id}' exceeds 64-byte switch ACL name limit.",
                    "Shorten Filter-ID name or migrate to Downloadable User Roles (DUR).",
                )
            else:
                add_cppm_finding(
                    "WARN",
                    "STATIC_FILTER_ID_FALLBACK_WARNING",
                    "RADIUS_FILTER_ID",
                    filter_id,
                    "Downloadable User Role (DUR) or dynamic dACL",
                    f"ClearPass profile '{name}' relies on static Filter-ID '{filter_id}', requiring identical pre-staged ACLs on every switch.",
                    "Migrate static Filter-ID enforcement to ClearPass Downloadable User Roles (DUR).",
                )

        if role and vlan is not None and not is_dur:
            add_cppm_finding(
                "WARN",
                "CLEARPASS_ROLE_VLAN_CONFLICT",
                "CLEARPASS_ROLE",
                {"aruba_user_role": role, "vlan": vlan},
                "single authoritative VLAN source (Role or Tunnel-Private-Group-ID)",
                f"ClearPass profile '{name}' returns both Aruba-User-Role '{role}' and VLAN '{vlan}' without DUR; switch role VLAN may override RADIUS VLAN.",
                "Define VLAN consistently inside the DUR/local role or omit conflicting Tunnel-Private-Group-ID.",
            )

        ise_dacl = [f"permit ip any {r}" if not r.lower().startswith(("permit", "deny")) else r for r in dur_rules] or ["permit ip any any"]
        if filter_id:
            notes.append(f"Static Filter-ID '{filter_id}' mapped to ISE Filter-ID / dACL placeholder 'DACL_{name.upper()}'.")
        translated_ise = {
            "Authorization-Profile": f"ISE_{name.upper()}",
            "dACL": f"DACL_{name.upper()}",
            "dACL-Lines": ise_dacl,
            "Tunnel-Private-Group-ID": vlan,
            "Cisco-AVPair": [f"ip:inacl#{idx}={line}" for idx, line in enumerate(ise_dacl, start=1)],
            "Reauth-Timer-Sec": prof.get("session_timeout_sec", 28800),
        }
        translations.append(
            TranslatedProfile(
                source_vendor="Aruba_ClearPass",
                source_name=name,
                target_vendor="Cisco_ISE",
                target_name=f"ISE_{name.upper()}",
                status=worst,
                translated_attributes=translated_ise,
                translation_notes=notes,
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

    return RadiusAttrMapperReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        ise_profiles_evaluated=len(doc.get("ise_profiles", [])),
        clearpass_profiles_evaluated=len(doc.get("clearpass_profiles", [])),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        translations=translations,
        findings=findings,
    )


def render_json(report: RadiusAttrMapperReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: RadiusAttrMapperReport) -> str:
    """Render Markdown RADIUS attribute linter & translation report."""
    lines = [
        f"# Cisco ISE <-> ClearPass RADIUS Attribute Mapper (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **ISE Profiles:** {report.ise_profiles_evaluated} | **ClearPass Profiles:** {report.clearpass_profiles_evaluated}",
        "",
        "## Cross-Vendor Profile Translations",
        "",
        "| Source Vendor | Source Profile | Target Vendor | Target Profile | Lint Status | Notes |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for t in report.translations:
        note_str = "; ".join(t.translation_notes) if t.translation_notes else "Clean attribute mapping"
        lines.append(f"| `{t.source_vendor}` | `{t.source_name}` | `{t.target_vendor}` | `{t.target_name}` | `{t.status}` | {note_str} |")

    if not report.findings:
        lines.extend(["", "All Cisco ISE and ClearPass RADIUS authorization profiles passed syntax and translation checks."])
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


def render_cli(report: RadiusAttrMapperReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"RADIUS Attribute Linter & Mapper | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | ISE={report.ise_profiles_evaluated} ClearPass={report.clearpass_profiles_evaluated}",
        "-" * 96,
    ]
    for t in report.translations:
        lines.append(f"  [{t.status:<8}] {t.source_vendor}:{t.source_name:<22} -> {t.target_vendor}:{t.target_name}")
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All ISE and ClearPass RADIUS attributes passed linting and translation.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Lint and translate RADIUS authorization profiles between Cisco ISE (dACL/AVPair/SGT) and Aruba ClearPass (DUR/Role/Filter-ID).")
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
    except RadiusMapperInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = map_radius_attrs(doc)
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
