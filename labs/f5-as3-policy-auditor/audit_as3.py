#!/usr/bin/env python3
"""Offline F5 BIG-IP AS3 declaration auditor (Python 3.11+ stdlib only)."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

GLOBAL_TCL_RE = re.compile(r"\$::[A-Za-z0-9_]+")


@dataclass
class AuditFinding:
    severity: str  # CRITICAL | WARNING | INFO
    code: str
    tenant: str
    app: str
    detail: str


def audit_declaration(doc: dict[str, Any]) -> list[AuditFinding]:
    """Audit an AS3 declaration for /Common pollution, SNAT gaps, weak monitors, and CMP demotion."""
    findings: list[AuditFinding] = []
    if doc.get("class") != "AS3":
        findings.append(AuditFinding("CRITICAL", "INVALID_CLASS", "-", "-", "Root class must be 'AS3'."))
        return findings

    decl = doc.get("declaration", {})
    if not isinstance(decl, dict) or decl.get("class") != "ADC":
        findings.append(AuditFinding("CRITICAL", "INVALID_ADC", "-", "-", "Missing declaration.class == 'ADC'."))
        return findings

    for tenant_name, tenant_body in decl.items():
        if tenant_name in {"class", "schemaVersion", "id", "label", "remark", "controls"}:
            continue
        if not isinstance(tenant_body, dict) or tenant_body.get("class") != "Tenant":
            continue

        if tenant_name == "Common":
            findings.append(
                AuditFinding(
                    "CRITICAL",
                    "COMMON_PARTITION_OVERWRITE",
                    tenant_name,
                    "-",
                    "AS3 must NOT target /Common directly; use tenant-scoped partitions to prevent wiping shared objects.",
                )
            )

        for app_name, app_body in tenant_body.items():
            if not isinstance(app_body, dict) or app_body.get("class") != "Application":
                continue

            pools: dict[str, dict[str, Any]] = {}
            monitors: dict[str, dict[str, Any]] = {}
            irules: dict[str, dict[str, Any]] = {}
            virtuals: dict[str, dict[str, Any]] = {}

            for obj_name, obj in app_body.items():
                if not isinstance(obj, dict):
                    continue
                cls = obj.get("class")
                if cls == "Pool":
                    pools[obj_name] = obj
                elif cls == "Monitor":
                    monitors[obj_name] = obj
                elif cls == "iRule":
                    irules[obj_name] = obj
                elif cls in {"Service_HTTPS", "Service_HTTP", "Service_TCP", "Service_L4"}:
                    virtuals[obj_name] = obj

            for ir_name, ir in irules.items():
                code_text = str(ir.get("iRule", ""))
                matches = GLOBAL_TCL_RE.findall(code_text)
                if matches:
                    findings.append(
                        AuditFinding(
                            "CRITICAL",
                            "CMP_GLOBAL_VAR_DEMOTION",
                            tenant_name,
                            app_name,
                            f"iRule '{ir_name}' uses global '$::' var {matches}, forcing TMM CMP demotion onto core 0.",
                        )
                    )

            for m_name, mon in monitors.items():
                mtype = str(mon.get("monitorType", "")).lower()
                send_str = str(mon.get("send", ""))
                if mtype in {"http", "https"} and "HTTP/1.1" in send_str and "Host:" not in send_str:
                    findings.append(
                        AuditFinding(
                            "CRITICAL",
                            "HTTP11_MONITOR_MISSING_HOST",
                            tenant_name,
                            app_name,
                            f"Monitor '{m_name}' sends HTTP/1.1 without 'Host:' header (risk of 400 Bad Request pool down).",
                        )
                    )
                if mtype == "icmp":
                    findings.append(
                        AuditFinding(
                            "WARNING",
                            "WEAK_ICMP_MONITOR",
                            tenant_name,
                            app_name,
                            f"Monitor '{m_name}' uses ICMP only; prefer L7 ECV http/https check with Connection: Close.",
                        )
                    )

            for p_name, pool in pools.items():
                p_mons = pool.get("monitors", [])
                if not p_mons:
                    findings.append(
                        AuditFinding(
                            "CRITICAL",
                            "POOL_MISSING_MONITOR",
                            tenant_name,
                            app_name,
                            f"Pool '{p_name}' has no health monitor assigned.",
                        )
                    )

            for vs_name, vs in virtuals.items():
                cls = vs.get("class")
                topology = str(vs.get("topology", "one-arm")).lower()
                snat = vs.get("snat")
                if topology == "one-arm" and (snat is None or snat == "none"):
                    findings.append(
                        AuditFinding(
                            "CRITICAL",
                            "ONEARM_MISSING_SNAT",
                            tenant_name,
                            app_name,
                            f"Virtual Server '{vs_name}' in one-arm mode lacks SNAT AutoMap/Pool (triangle return drop risk).",
                        )
                    )
                if cls == "Service_HTTP" and not vs.get("redirect80", False):
                    findings.append(
                        AuditFinding(
                            "WARNING",
                            "CLEARTEXT_HTTP_SERVICE",
                            tenant_name,
                            app_name,
                            f"Virtual Server '{vs_name}' exposes cleartext Service_HTTP without redirect80.",
                        )
                    )
                if cls == "Service_HTTPS" and not vs.get("serverTLS"):
                    findings.append(
                        AuditFinding(
                            "CRITICAL",
                            "HTTPS_MISSING_SERVERTLS",
                            tenant_name,
                            app_name,
                            f"Virtual Server '{vs_name}' uses Service_HTTPS without serverTLS profile.",
                        )
                    )

    return findings


def exit_code_for(findings: list[AuditFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[AuditFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    summary = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(summary, indent=2)

    lines = [
        f"# F5 AS3 Audit Report — {summary['status']}",
        f"- Critical: {summary['critical']} | Warnings: {summary['warnings']}",
        "",
    ]
    if not findings:
        lines.append("All checked AS3 tenants passed CMP, SNAT, Monitor, and Partition hygiene checks.")
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.tenant}/{f.app}): {f.detail}")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit F5 BIG-IP AS3 JSON declarations offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("as3_declaration.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)

    data = json.loads(Path(args.input).read_text(encoding="utf-8"))
    findings = audit_declaration(data)
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
