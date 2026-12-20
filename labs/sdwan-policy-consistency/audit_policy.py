#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN policy consistency auditor.

Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


REQUIRED_KEYS = ("sla_classes", "prefix_lists", "app_lists", "site_lists", "vpn_lists", "policies")


def _finding(code: str, severity: str, policy: str, detail: str, remediation: str) -> dict[str, Any]:
    return {
        "code": code,
        "severity": severity,
        "policy": policy,
        "detail": detail,
        "remediation": remediation,
    }


def _is_broad_shadow(earlier: dict[str, Any], later: dict[str, Any]) -> bool:
    """Return True if earlier match dictionary strictly covers or equals later match."""
    if not earlier:
        # Empty match behaves as match-all
        return True
    for k, v in earlier.items():
        if k not in later:
            return False
        if v == "any":
            continue
        if later[k] != v:
            return False
    return True


def _validate_input(data: Any) -> None:
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    for key in REQUIRED_KEYS:
        if key not in data:
            raise ValueError(f"Missing required key: '{key}'.")
    if not isinstance(data["policies"], list):
        raise ValueError("'policies' must be a list.")


def audit_policies(data: dict[str, Any]) -> dict[str, Any]:
    """Audit SD-WAN policy definitions for shadowing, missing refs, and conflicts."""
    _validate_input(data)

    sla_classes = set(data["sla_classes"])
    prefix_lists = set(data["prefix_lists"])
    app_lists = set(data["app_lists"])
    site_lists = set(data["site_lists"])
    vpn_lists = set(data["vpn_lists"])
    policies: list[dict[str, Any]] = data["policies"]

    findings: list[dict[str, Any]] = []
    # Track (policy_type, site_list, vpn_list) -> [policy_name]
    attachment_map: dict[tuple[str, str, str], list[str]] = {}

    for pol in policies:
        name = str(pol.get("name", "<unnamed>"))
        ptype = str(pol.get("type", "unknown")).lower()
        default_action = pol.get("default_action")
        applied_sites = pol.get("applied_site_lists", [])
        applied_vpns = pol.get("applied_vpn_lists", [])
        sequences = pol.get("sequences", [])

        if not default_action:
            findings.append(
                _finding(
                    "MISSING_DEFAULT_ACTION",
                    "MEDIUM",
                    name,
                    f"Policy '{name}' has no explicit default_action.",
                    "Define an explicit default_action (accept/drop/backup-sla) to prevent unintended behavior.",
                )
            )
        elif ptype == "control" and str(default_action).lower() == "drop":
            findings.append(
                _finding(
                    "UNSAFE_CONTROL_DEFAULT_DROP",
                    "HIGH",
                    name,
                    f"Control policy '{name}' sets default_action=drop; unmatched OMP routes will be blackholed.",
                    "Verify explicit accept sequences exist or change default_action to accept.",
                )
            )

        for sl in applied_sites:
            if sl not in site_lists:
                findings.append(
                    _finding(
                        "UNDEFINED_SITE_LIST",
                        "CRITICAL",
                        name,
                        f"Policy '{name}' references undefined site_list '{sl}'.",
                        "Create the site_list or update the policy apply-policy attachment.",
                    )
                )
        for vl in applied_vpns:
            if vl not in vpn_lists:
                findings.append(
                    _finding(
                        "UNDEFINED_VPN_LIST",
                        "CRITICAL",
                        name,
                        f"Policy '{name}' references undefined vpn_list '{vl}'.",
                        "Create the vpn_list or correct the reference.",
                    )
                )

        for sl in applied_sites:
            for vl in applied_vpns:
                attachment_map.setdefault((ptype, str(sl), str(vl)), []).append(name)

        seen_seq: set[int] = set()
        for idx, rule in enumerate(sequences):
            seq_num = int(rule.get("seq", -1))
            if seq_num in seen_seq:
                findings.append(
                    _finding(
                        "DUPLICATE_SEQUENCE_NUMBER",
                        "HIGH",
                        name,
                        f"Policy '{name}' contains duplicate sequence number {seq_num}.",
                        "Assign unique ascending sequence numbers (e.g., 10, 20, 30).",
                    )
                )
            seen_seq.add(seq_num)

            match = rule.get("match", {}) or {}
            action = str(rule.get("action", "")).lower()

            if "prefix_list" in match and match["prefix_list"] not in prefix_lists:
                findings.append(
                    _finding(
                        "UNDEFINED_PREFIX_LIST",
                        "CRITICAL",
                        name,
                        f"Seq {seq_num} references undefined prefix_list '{match['prefix_list']}'.",
                        "Define the prefix_list before activating the policy.",
                    )
                )
            if "app_list" in match and match["app_list"] not in app_lists:
                findings.append(
                    _finding(
                        "UNDEFINED_APP_LIST",
                        "CRITICAL",
                        name,
                        f"Seq {seq_num} references undefined app_list '{match['app_list']}'.",
                        "Define the app_list before activating the policy.",
                    )
                )
            sla_ref = rule.get("sla_class")
            if sla_ref and sla_ref not in sla_classes:
                findings.append(
                    _finding(
                        "UNDEFINED_SLA_CLASS",
                        "CRITICAL",
                        name,
                        f"Seq {seq_num} references undefined sla_class '{sla_ref}'.",
                        "Create the referenced SLA class or map seq to an existing SLA class.",
                    )
                )

            # Compare against earlier rules for shadowing / conflicts
            for prev in sequences[:idx]:
                prev_seq = int(prev.get("seq", -1))
                prev_match = prev.get("match", {}) or {}
                prev_action = str(prev.get("action", "")).lower()
                if prev_match == match and prev_action != action:
                    findings.append(
                        _finding(
                            "CONFLICTING_RULE_ACTION",
                            "HIGH",
                            name,
                            f"Seq {prev_seq} ({prev_action}) and Seq {seq_num} ({action}) share identical match criteria.",
                            "Consolidate or narrow match criteria to eliminate ambiguous precedence.",
                        )
                    )
                elif _is_broad_shadow(prev_match, match):
                    findings.append(
                        _finding(
                            "SEQUENCE_SHADOWED",
                            "HIGH",
                            name,
                            f"Seq {seq_num} is shadowed by earlier broader Seq {prev_seq}.",
                            "Place more specific match sequences before wildcard or broader sequences.",
                        )
                    )
                    break

    for (ptype, sl, vl), pol_names in sorted(attachment_map.items()):
        if len(pol_names) > 1:
            findings.append(
                _finding(
                    "OVERLAPPING_POLICY_ATTACHMENT",
                    "HIGH",
                    ", ".join(sorted(pol_names)),
                    f"Multiple '{ptype}' policies target the same site_list='{sl}' and vpn_list='{vl}': {', '.join(sorted(pol_names))}.",
                    "Merge rules into a single policy per type/site-list/vpn-list tuple.",
                )
            )

    severity_counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    for f in findings:
        severity_counts[f["severity"]] = severity_counts.get(f["severity"], 0) + 1

    blocking = severity_counts["CRITICAL"] > 0 or severity_counts["HIGH"] > 0
    return {
        "tool": "sdwan-policy-consistency",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": "FAIL" if blocking else "PASS",
        "summary": {
            "policies_audited": len(policies),
            "total_findings": len(findings),
            "severity_counts": severity_counts,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN Policy Consistency Auditor (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON policy bundle")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_policies(data)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
