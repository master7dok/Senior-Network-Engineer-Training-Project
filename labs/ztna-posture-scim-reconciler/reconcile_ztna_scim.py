#!/usr/bin/env python3
"""Offline Entra/Okta SCIM vs ZTNA (ZPA/NPA/Access) posture & session reconciler (stdlib only)."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

SAML_GROUP_OVERAGE_LIMIT = 150


@dataclass
class ZtnaFinding:
    severity: str  # CRITICAL | WARNING
    code: str
    subject: str
    detail: str


def reconcile_ztna(doc: dict[str, Any]) -> list[ZtnaFinding]:
    """Reconcile IdP/SCIM identities, SAML overage risk, Publisher FW permits, and posture rules."""
    findings: list[ZtnaFinding] = []
    users = {u["upn"]: u for u in doc.get("idp_users", [])}

    for upn, user in users.items():
        grp_count = int(user.get("group_count", 0))
        if grp_count > SAML_GROUP_OVERAGE_LIMIT and not user.get("scoped_saml_filter", False):
            findings.append(
                ZtnaFinding(
                    "CRITICAL",
                    "SAML_GROUP_OVERAGE_TRUNCATION",
                    upn,
                    f"User '{upn}' belongs to {grp_count} groups (>150 Entra SAML limit) without group filtering; ZTNA authorization will silently miss groups.",
                )
            )

    for sess in doc.get("active_ztna_sessions", []):
        upn = str(sess.get("upn", ""))
        u = users.get(upn)
        if u is None or str(u.get("idp_status", "")).lower() != "active":
            findings.append(
                ZtnaFinding(
                    "CRITICAL",
                    "STALE_DISABLED_USER_SESSION",
                    upn,
                    f"Active ZTNA session '{sess.get('session_id')}' belongs to disabled/missing user '{upn}' (SCIM deprovision failed or SAML timeout too long).",
                )
            )

    for seg in doc.get("private_app_segments", []):
        app_name = str(seg.get("name", "app"))
        if not seg.get("publisher_dns_reachable", True):
            findings.append(
                ZtnaFinding(
                    "CRITICAL",
                    "PUBLISHER_DNS_UNREACHABLE",
                    app_name,
                    f"Publishers for '{app_name}' cannot resolve internal FQDN via datacenter DNS.",
                )
            )
        if not seg.get("publisher_backend_fw_permitted", True):
            findings.append(
                ZtnaFinding(
                    "CRITICAL",
                    "PUBLISHER_BACKEND_FW_MISSING",
                    app_name,
                    f"Internal DC firewall lacks permit from Publisher subnet to '{app_name}' (Publishers show Green yet apps time out).",
                )
            )
        if str(seg.get("tier", "standard")).lower() == "prod" and not seg.get("edr_posture_required", False):
            findings.append(
                ZtnaFinding(
                    "WARNING",
                    "MISSING_EDR_POSTURE_ON_PROD",
                    app_name,
                    f"Production segment '{app_name}' permits access without EDR device posture verification.",
                )
            )

    return findings


def exit_code_for(findings: list[ZtnaFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[ZtnaFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# ZTNA Posture & SCIM Reconciliation — {payload['status']}"]
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.subject}): {f.detail}")
    if not findings:
        lines.append("SCIM lifecycle, SAML group limits, Publisher reachability, and EDR posture rules passed.")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Reconcile IdP SCIM, SAML overage, and ZTNA posture state offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("idp_ztna_state.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    findings = reconcile_ztna(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
