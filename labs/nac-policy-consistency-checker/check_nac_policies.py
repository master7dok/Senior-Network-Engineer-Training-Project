#!/usr/bin/env python3
"""Cisco ISE Policy Set & Authorization Rule Consistency Checker (stdlib only).

Audits exported NAC policy sets and authorization rules for:
- Rule shadowing and unreachable authorization rules (rank-ordered subset/catch-all subsumption)
- Policy-set level shadowing across ordered Policy Sets
- Overly permissive wildcards (permit_any / PERMIT_ALL on MAB or broad catch-all rules)
- Missing Critical-Auth fallback (AAA-Timeout / IBNS 2.0 resilience)
- Dangling dACL, VLAN, SGT, and Service-Template references not in the catalog
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_policy_consistency_checker")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
PERMISSIVE_DACL_NAMES = frozenset({"PERMIT_ALL", "PERMIT_ALL_TRAFFIC", "ACL_PERMIT_ANY", "PERMIT_ANY", "ALLOW_ALL"})


class NacPolicyInputError(ValueError):
    """Raised when NAC policy export fails file or schema validation."""


@dataclass(frozen=True)
class PolicyFinding:
    """Single NAC policy consistency finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class PolicySetSummary:
    """Evaluated summary for one NAC Policy Set."""

    policy_set_id: str
    name: str
    rank: int
    enabled: bool
    status: str
    rule_count: int
    shadowed_rules: int
    dangling_refs: int
    has_critical_auth: bool
    has_default_deny: bool


@dataclass(frozen=True)
class PolicyConsistencyReport:
    """Aggregated NAC policy consistency audit report."""

    site: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    policy_sets_evaluated: int
    rules_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    policy_set_summaries: list[PolicySetSummary]
    findings: list[PolicyFinding]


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
        raise NacPolicyInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_int(value: Any, field_name: str, minimum: int = 0) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise NacPolicyInputError(f"Field '{field_name}' must be an integer.")
    if value < minimum:
        raise NacPolicyInputError(f"Field '{field_name}' must be >= {minimum}, got {value}.")
    return value


def _require_bool(value: Any, field_name: str) -> bool:
    if not isinstance(value, bool):
        raise NacPolicyInputError(f"Field '{field_name}' must be boolean.")
    return value


def _norm_cond_set(conditions: list[dict[str, Any]]) -> frozenset[tuple[str, str, str]]:
    items: list[tuple[str, str, str]] = []
    for c in conditions:
        attr = str(c["attribute"]).strip().lower()
        op = str(c.get("operator", "EQUALS")).strip().upper()
        val = str(c["value"]).strip().lower()
        items.append((attr, op, val))
    return frozenset(items)


def _rule_shadows(upper: dict[str, Any], lower: dict[str, Any]) -> bool:
    """Return True if enabled upper rule matches a superset of sessions matched by lower rule."""
    u_conds = _norm_cond_set(upper.get("conditions", []))
    l_conds = _norm_cond_set(lower.get("conditions", []))
    u_mode = str(upper.get("match_mode", "ALL")).upper()
    l_mode = str(lower.get("match_mode", "ALL")).upper()

    if not u_conds:
        return True  # Unconditional catch-all above lower rule
    if u_mode == "ALL" and l_mode == "ALL":
        return u_conds.issubset(l_conds)
    if u_mode == "ANY" and l_mode == "ALL":
        return bool(u_conds & l_conds)
    if u_mode == "ANY" and l_mode == "ANY":
        return l_conds.issubset(u_conds)
    return u_conds == l_conds


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate NAC policy export JSON."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise NacPolicyInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise NacPolicyInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise NacPolicyInputError("Root JSON payload must be an object.")
    catalog = doc.get("catalog")
    if not isinstance(catalog, dict):
        raise NacPolicyInputError("Field 'catalog' must be an object.")
    for key in ("dacls", "vlans", "sgts"):
        if not isinstance(catalog.get(key), list):
            raise NacPolicyInputError(f"catalog.{key} must be a list.")
    if not isinstance(doc.get("policy_sets"), list) or not doc["policy_sets"]:
        raise NacPolicyInputError("Field 'policy_sets' must be a non-empty list.")

    for ps_idx, ps in enumerate(doc["policy_sets"]):
        if not isinstance(ps, dict):
            raise NacPolicyInputError(f"policy_sets[{ps_idx}] must be an object.")
        _require_str(ps.get("policy_set_id"), f"policy_sets[{ps_idx}].policy_set_id")
        _require_str(ps.get("name"), f"policy_sets[{ps_idx}].name")
        _require_int(ps.get("rank"), f"policy_sets[{ps_idx}].rank", minimum=1)
        _require_bool(ps.get("enabled", True), f"policy_sets[{ps_idx}].enabled")
        if not isinstance(ps.get("conditions", []), list):
            raise NacPolicyInputError(f"policy_sets[{ps_idx}].conditions must be a list.")
        rules = ps.get("authz_rules")
        if not isinstance(rules, list):
            raise NacPolicyInputError(f"policy_sets[{ps_idx}].authz_rules must be a list.")
        for r_idx, rule in enumerate(rules):
            if not isinstance(rule, dict):
                raise NacPolicyInputError(f"policy_sets[{ps_idx}].authz_rules[{r_idx}] must be an object.")
            _require_str(rule.get("rule_id"), f"authz_rules[{r_idx}].rule_id")
            _require_str(rule.get("name"), f"authz_rules[{r_idx}].name")
            _require_int(rule.get("rank"), f"authz_rules[{r_idx}].rank", minimum=1)
            _require_bool(rule.get("enabled", True), f"authz_rules[{r_idx}].enabled")
            if not isinstance(rule.get("conditions", []), list):
                raise NacPolicyInputError(f"authz_rules[{r_idx}].conditions must be a list.")
            for c_idx, cond in enumerate(rule.get("conditions", [])):
                if not isinstance(cond, dict) or "attribute" not in cond or "value" not in cond:
                    raise NacPolicyInputError(f"authz_rules[{r_idx}].conditions[{c_idx}] requires attribute and value.")
            if not isinstance(rule.get("profile"), dict):
                raise NacPolicyInputError(f"authz_rules[{r_idx}].profile must be an object.")

    return doc


def check_nac_policies(doc: dict[str, Any]) -> PolicyConsistencyReport:
    """Evaluate policy sets and authorization rules for consistency defects."""
    meta = doc.get("metadata") or {}
    catalog = doc["catalog"]
    dacls = {str(x).strip() for x in catalog.get("dacls", [])}
    vlans = {str(x).strip() for x in catalog.get("vlans", [])}
    sgts = {str(x).strip() for x in catalog.get("sgts", [])}
    templates = {str(x).strip() for x in catalog.get("service_templates", [])}

    findings: list[PolicyFinding] = []
    summaries: list[PolicySetSummary] = []
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    sorted_sets = sorted(doc["policy_sets"], key=lambda p: (int(p["rank"]), str(p["policy_set_id"])))
    total_rules = 0
    seen_catchall_ps: str | None = None

    for ps in sorted_sets:
        ps_id = str(ps["policy_set_id"]).strip()
        ps_name = str(ps["name"]).strip()
        ps_enabled = bool(ps.get("enabled", True))
        ps_conds = ps.get("conditions", [])
        ps_worst = "HEALTHY"
        shadow_count = 0
        dangling_count = 0

        def record(sev: str, cat: str, scope: str, subj: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
            nonlocal ps_worst
            findings.append(PolicyFinding(sev, cat, scope, subj, obs, exp, msg, rem))
            if rank_map[sev] > rank_map[ps_worst]:
                ps_worst = sev

        if ps_enabled:
            if seen_catchall_ps is not None:
                record(
                    "CRITICAL",
                    "POLICY_SET_SHADOWED",
                    "POLICY_SET",
                    ps_id,
                    f"rank {ps['rank']} after catch-all '{seen_catchall_ps}'",
                    "specific Policy Set condition ordered before Default/ANY Policy Set",
                    f"Policy Set '{ps_id}' ({ps_name}) is unreachable because earlier enabled Policy Set '{seen_catchall_ps}' has an unconditional catch-all match.",
                    f"Move '{seen_catchall_ps}' to highest rank (bottom) or add scoped NAD/Protocol conditions.",
                )
            if not ps_conds:
                seen_catchall_ps = ps_id

        rules = sorted(ps["authz_rules"], key=lambda r: (int(r["rank"]), str(r["rule_id"])))
        total_rules += len(rules)

        has_critical_auth = bool(ps.get("critical_auth_verified", False))
        has_default_deny = False
        enabled_upper_rules: list[dict[str, Any]] = []

        for rule in rules:
            r_id = str(rule["rule_id"]).strip()
            r_name = str(rule["name"]).strip()
            r_enabled = bool(rule.get("enabled", True))
            prof = rule["profile"]
            prof_name = str(prof.get("name", r_name)).strip()
            conds = rule.get("conditions", [])
            norm_conds = _norm_cond_set(conds)

            # Check Critical-Auth or Default Deny markers
            is_crit_auth = bool(prof.get("is_critical_auth", False)) or any(
                "aaa-timeout" in val or "critical" in attr or "aaa_down" in val
                for attr, _, val in norm_conds
            ) or "critical" in prof_name.lower()
            if r_enabled and is_crit_auth:
                has_critical_auth = True
                if bool(prof.get("permit_any", False)) and not prof.get("dacl"):
                    record(
                        "WARN",
                        "OVERLY_BROAD_CRITICAL_AUTH",
                        "CRITICAL_AUTH",
                        f"{ps_id}:{r_id}",
                        "permit_any without restricted Critical dACL",
                        "Critical-Auth profile scoped with CRITICAL_DATA_ACL / Critical VLAN",
                        f"Critical-Auth rule '{r_name}' permits unrestricted traffic during AAA outage without a Critical ACL.",
                        "Bind a bounded Critical-Auth dACL or isolated Critical VLAN to restrict outage blast radius.",
                    )

            is_deny_rule = bool(prof.get("deny_access", False)) or "deny" in prof_name.lower()
            if r_enabled and not conds and is_deny_rule:
                has_default_deny = True

            # Check dangling catalog references
            dacl_ref = prof.get("dacl")
            if dacl_ref and str(dacl_ref).strip() not in dacls:
                dangling_count += 1
                record(
                    "CRITICAL",
                    "DANGLING_POLICY_ARTIFACT_REF",
                    "CATALOG",
                    f"{ps_id}:{r_id}",
                    f"dACL '{dacl_ref}'",
                    "defined dACL in ISE catalog",
                    f"Rule '{r_name}' references undefined dACL '{dacl_ref}', causing NAD AuthZ failure.",
                    f"Create dACL '{dacl_ref}' in ISE Policy Elements > Results > Authorization > Downloadable ACLs.",
                )
            vlan_ref = prof.get("vlan")
            if vlan_ref is not None and str(vlan_ref).strip() not in vlans:
                dangling_count += 1
                record(
                    "CRITICAL",
                    "DANGLING_POLICY_ARTIFACT_REF",
                    "CATALOG",
                    f"{ps_id}:{r_id}",
                    f"VLAN '{vlan_ref}'",
                    "defined VLAN in catalog",
                    f"Rule '{r_name}' references undefined VLAN '{vlan_ref}'.",
                    f"Add VLAN '{vlan_ref}' to switch/NAC catalog or correct the Authorization Profile VLAN attribute.",
                )
            sgt_ref = prof.get("sgt")
            if sgt_ref is not None and str(sgt_ref).strip() not in sgts:
                dangling_count += 1
                record(
                    "CRITICAL",
                    "DANGLING_POLICY_ARTIFACT_REF",
                    "CATALOG",
                    f"{ps_id}:{r_id}",
                    f"SGT '{sgt_ref}'",
                    "defined SGT in TrustSec catalog",
                    f"Rule '{r_name}' references undefined Security Group Tag '{sgt_ref}'.",
                    f"Define SGT '{sgt_ref}' in Work Centers > TrustSec > Components > Security Groups.",
                )
            tmpl_ref = prof.get("service_template")
            if tmpl_ref and templates and str(tmpl_ref).strip() not in templates:
                dangling_count += 1
                record(
                    "CRITICAL",
                    "DANGLING_POLICY_ARTIFACT_REF",
                    "CATALOG",
                    f"{ps_id}:{r_id}",
                    f"service-template '{tmpl_ref}'",
                    "defined IBNS 2.0 service-template",
                    f"Rule '{r_name}' references undefined service-template '{tmpl_ref}'.",
                    f"Define service-template '{tmpl_ref}' on target switches or align Authorization Profile.",
                )

            # Check overly permissive wildcard rules
            is_permit_any = bool(prof.get("permit_any", False)) or (str(dacl_ref or "").strip().upper() in PERMISSIVE_DACL_NAMES)
            weak_auth = any(
                (attr in {"auth_method", "authentication_method", "protocol"} and val in {"mab", "bypass", "unknown"})
                or (attr in {"endpoint_profile", "profile"} and val == "unknown")
                for attr, _, val in norm_conds
            )
            if r_enabled and is_permit_any and not is_crit_auth and not is_deny_rule:
                if not conds or weak_auth:
                    record(
                        "CRITICAL",
                        "OVERLY_PERMISSIVE_WILDCARD_RULE",
                        "WILDCARD",
                        f"{ps_id}:{r_id}",
                        {"conditions": len(conds), "dacl": dacl_ref, "permit_any": prof.get("permit_any", False)},
                        "least-privilege scoped dACL/VLAN",
                        f"Rule '{r_name}' grants Permit-Any access on unconditional catch-all or weak MAB/Unknown condition.",
                        "Replace PERMIT_ALL with role-scoped dACL + SGT and require EAP-TLS or profiled IoT identity.",
                    )
                else:
                    record(
                        "WARN",
                        "BROAD_PERMISSIVE_RULE",
                        "WILDCARD",
                        f"{ps_id}:{r_id}",
                        {"dacl": dacl_ref, "permit_any": prof.get("permit_any", False)},
                        "least-privilege segmented dACL",
                        f"Rule '{r_name}' grants broad Permit-Any access even though identity conditions are present.",
                        "Segment internal server/OT subnets with explicit deny/permit ACEs instead of full Permit-Any.",
                    )

            # Check rule shadowing against previously evaluated enabled rules
            if r_enabled:
                for upper in enabled_upper_rules:
                    if _rule_shadows(upper, rule):
                        shadow_count += 1
                        record(
                            "CRITICAL",
                            "UNREACHABLE_SHADOWED_RULE",
                            "SHADOWING",
                            f"{ps_id}:{r_id}",
                            f"rank {rule['rank']} shadowed by '{upper['rule_id']}' (rank {upper['rank']})",
                            "non-overlapping or more-specific rules placed before broader rules",
                            f"Rule '{r_name}' ({r_id}) is unreachable because higher-rank rule '{upper['name']}' ({upper['rule_id']}) matches a superset of its conditions.",
                            f"Reorder '{r_id}' above '{upper['rule_id']}' or narrow '{upper['rule_id']}' conditions.",
                        )
                        break
                enabled_upper_rules.append(rule)

        if ps_enabled:
            if not has_critical_auth and not bool(ps.get("exempt_critical_auth", False)):
                record(
                    "CRITICAL",
                    "MISSING_CRITICAL_AUTH_FALLBACK",
                    "RESILIENCE",
                    ps_id,
                    "no Critical-Auth / AAA-Timeout fallback",
                    "Critical-Auth profile or verified IBNS 2.0 fallback",
                    f"Enabled Policy Set '{ps_name}' lacks a Critical-Auth / AAA-Timeout fallback rule, risking campus lockout during PSN outages.",
                    "Add a Critical-Auth rule or verify switch IBNS 2.0 AAA_DOWN service-template fallback.",
                )
            if not has_default_deny:
                record(
                    "WARN",
                    "MISSING_DEFAULT_DENY_RULE",
                    "DEFAULT_RULE",
                    ps_id,
                    "no explicit final catch-all DenyAccess rule",
                    "explicit Default DenyAccess rule at bottom of Policy Set",
                    f"Policy Set '{ps_name}' lacks an explicit final catch-all Deny rule for auditable reject logging.",
                    "Ensure the final Default Authorization rule explicitly enforces DenyAccess with MnT logging.",
                )

        summaries.append(
            PolicySetSummary(
                policy_set_id=ps_id,
                name=ps_name,
                rank=int(ps["rank"]),
                enabled=ps_enabled,
                status=ps_worst,
                rule_count=len(rules),
                shadowed_rules=shadow_count,
                dangling_refs=dangling_count,
                has_critical_auth=has_critical_auth,
                has_default_deny=has_default_deny,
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

    return PolicyConsistencyReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        policy_sets_evaluated=len(summaries),
        rules_evaluated=total_rules,
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        policy_set_summaries=summaries,
        findings=findings,
    )


def render_json(report: PolicyConsistencyReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: PolicyConsistencyReport) -> str:
    """Render Markdown NAC Policy Consistency report."""
    lines = [
        f"# NAC Policy Set & Authorization Rule Audit (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **Policy Sets:** {report.policy_sets_evaluated} | **Rules:** {report.rules_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Policy Set Summary",
        "",
        "| Policy Set | Rank | Enabled | Status | Rules | Shadowed | Dangling Refs | Critical-Auth | Default Deny |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for p in report.policy_set_summaries:
        lines.append(
            f"| `{p.policy_set_id}` | {p.rank} | `{p.enabled}` | `{p.status}` | {p.rule_count} | "
            f"{p.shadowed_rules} | {p.dangling_refs} | `{p.has_critical_auth}` | `{p.has_default_deny}` |"
        )
    if not report.findings:
        lines.extend(["", "All NAC policy sets and authorization rules passed consistency checks."])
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


def render_cli(report: PolicyConsistencyReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"NAC Policy Consistency Checker | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | PolicySets={report.policy_sets_evaluated} Rules={report.rules_evaluated}",
        "-" * 96,
    ]
    for p in report.policy_set_summaries:
        lines.append(
            f"  [{p.status:<8}] {p.policy_set_id:<22} rank={p.rank} rules={p.rule_count} "
            f"shadowed={p.shadowed_rules} dangling={p.dangling_refs} crit_auth={p.has_critical_auth}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All NAC policy sets passed consistency checks.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Audit NAC policy sets and authorization rules for shadowing, wildcards, missing Critical-Auth, and dangling references.")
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
    except NacPolicyInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = check_nac_policies(doc)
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
