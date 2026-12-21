#!/usr/bin/env python3
"""Offline Cisco ACI Contract Filter (vzFilter / vzEntry) Validator.

Validates vzFilter/vzEntry definitions and optional subject binding contexts for:
  - INVERTED_PORT_TRAP: Server well-known port placed in sFromPort/sToPort with
    dFromPort/dToPort='unspecified' (blocks client-initiated connections)
  - STATEFUL_UDP_TRAP: TCP 'established' (tcpRules=['est'] or stateful=true) applied
    to stateless/non-TCP protocols (udp, icmp, unspecified)
  - UNSTATEFUL_REVERSE_TCP_RISK: Bidirectional TCP filter lacking 'est' on reverse
    traffic (permits unsolicited SYN from provider to consumer)
  - OVERLY_BROAD_ENTRY: etherT='unspecified', prot='unspecified', or TCP/UDP with
    both source and destination ports 'unspecified' or full range 1..65535
  - MISSING_REVERSE_RULE: Unidirectional subject (apply_both_directions=false)
    lacking matching reverse filter entries, or apply_both_directions=true with
    reverse_filter_ports=false on asymmetric client-to-server port filters
  - INVALID_PORT_RANGE / INSUFFICIENT_EVIDENCE: Inverted port range (from > to) or
    null protocol/port telemetry

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

COMMON_SERVER_PORTS = {
    20, 21, 22, 23, 25, 53, 80, 110, 123, 143, 161, 162, 389, 443, 445,
    465, 514, 587, 636, 993, 995, 1433, 1521, 1812, 1813, 2049, 3306,
    3389, 5432, 6379, 8080, 8443, 9090, 9200,
}

WELL_KNOWN_PORTS = {
    "http": 80,
    "https": 443,
    "ssh": 22,
    "dns": 53,
    "smtp": 25,
    "ftp-data": 20,
    "ftp": 21,
    "ldap": 389,
    "ldaps": 636,
}

PROTO_ALIASES = {
    "6": "tcp",
    "tcp": "tcp",
    "17": "udp",
    "udp": "udp",
    "1": "icmp",
    "icmp": "icmp",
    "unspecified": "unspecified",
    "any": "unspecified",
}


def _require_non_empty_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _optional_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _parse_port_bound(value: Any, context: str) -> int | str | None:
    if value is None:
        return None
    if isinstance(value, int) and not isinstance(value, bool):
        port = value
    elif isinstance(value, str):
        text = value.strip().lower()
        if text in {"unspecified", "any"}:
            return "unspecified"
        if text in WELL_KNOWN_PORTS:
            return WELL_KNOWN_PORTS[text]
        if text.isdigit():
            port = int(text)
        else:
            raise ValueError(f"Invalid port '{value}' in {context}.")
    else:
        raise ValueError(f"Invalid port '{value}' in {context}.")
    if not (0 <= port <= 65535):
        raise ValueError(f"Out-of-range port {port} in {context}; expected 0..65535.")
    return port


def _normalize_proto(value: Any, context: str) -> str | None:
    if value is None:
        return None
    text = _require_non_empty_str(value, context).lower()
    if text not in PROTO_ALIASES:
        raise ValueError(f"Unsupported protocol '{value}' in {context}.")
    return PROTO_ALIASES[text]


def _is_full_or_unspecified_range(p_from: int | str, p_to: int | str) -> bool:
    if p_from == "unspecified" and p_to == "unspecified":
        return True
    if isinstance(p_from, int) and isinstance(p_to, int) and p_from <= 1 and p_to >= 65535:
        return True
    return False


def _port_range_contains_server_port(p_from: int | str, p_to: int | str) -> bool:
    if p_from == "unspecified" or p_to == "unspecified":
        return False
    lo, hi = int(p_from), int(p_to)
    return (hi - lo) <= 10 and any(lo <= sp <= hi for sp in COMMON_SERVER_PORTS)


def _parse_filters(raw_filters: Any) -> dict[str, list[dict[str, Any]]]:
    if not isinstance(raw_filters, list) or not raw_filters:
        raise ValueError("'filters' must be a non-empty JSON array.")
    filters: dict[str, list[dict[str, Any]]] = {}
    for f_idx, raw_f in enumerate(raw_filters):
        if not isinstance(raw_f, dict):
            raise ValueError(f"filters[{f_idx}] must be a JSON object.")
        fname = _require_non_empty_str(raw_f.get("name"), f"filters[{f_idx}].name")
        if fname in filters:
            raise ValueError(f"Duplicate filter '{fname}'.")
        raw_entries = raw_f.get("entries")
        if not isinstance(raw_entries, list) or not raw_entries:
            raise ValueError(f"filters[{fname}].entries must be a non-empty JSON array.")
        parsed_entries: list[dict[str, Any]] = []
        for e_idx, raw_e in enumerate(raw_entries):
            if not isinstance(raw_e, dict):
                raise ValueError(f"filters[{fname}].entries[{e_idx}] must be a JSON object.")
            ename = _require_non_empty_str(raw_e.get("name", f"entry-{e_idx + 1}"), f"{fname}.entries[{e_idx}].name")
            ether_t = raw_e.get("etherT", "ip")
            if ether_t is not None:
                ether_t = _require_non_empty_str(ether_t, f"{fname}.{ename}.etherT").lower()
            proto = _normalize_proto(raw_e.get("prot"), f"{fname}.{ename}.prot")
            s_from = _parse_port_bound(raw_e.get("sFromPort", "unspecified"), f"{fname}.{ename}.sFromPort")
            s_to = _parse_port_bound(raw_e.get("sToPort", s_from), f"{fname}.{ename}.sToPort")
            d_from = _parse_port_bound(raw_e.get("dFromPort", "unspecified"), f"{fname}.{ename}.dFromPort")
            d_to = _parse_port_bound(raw_e.get("dToPort", d_from), f"{fname}.{ename}.dToPort")
            raw_rules = raw_e.get("tcpRules", [])
            if raw_rules is None:
                tcp_rules: list[str] | None = None
            elif isinstance(raw_rules, list):
                tcp_rules = [_require_non_empty_str(r, f"{fname}.{ename}.tcpRules").lower() for r in raw_rules]
            else:
                raise ValueError(f"{fname}.{ename}.tcpRules must be a JSON array or null.")
            stateful = _optional_bool(raw_e.get("stateful"), f"{fname}.{ename}.stateful")

            if isinstance(s_from, int) and isinstance(s_to, int) and s_from > s_to:
                raise ValueError(f"{fname}.{ename} has invalid source port range {s_from} > {s_to}.")
            if isinstance(d_from, int) and isinstance(d_to, int) and d_from > d_to:
                raise ValueError(f"{fname}.{ename} has invalid dest port range {d_from} > {d_to}.")

            parsed_entries.append(
                {
                    "name": ename,
                    "etherT": ether_t,
                    "prot": proto,
                    "sFromPort": s_from,
                    "sToPort": s_to,
                    "dFromPort": d_from,
                    "dToPort": d_to,
                    "tcpRules": tcp_rules,
                    "stateful": stateful,
                }
            )
        filters[fname] = parsed_entries
    return filters


def _reverse_covers_entry(fwd: dict[str, Any], rev_entries: list[dict[str, Any]]) -> bool:
    """Return True if any entry in rev_entries covers the swapped ports & protocol of fwd."""
    for rev in rev_entries:
        if rev["prot"] is None or rev["sFromPort"] is None or rev["dFromPort"] is None:
            continue
        if rev["prot"] != "unspecified" and rev["prot"] != fwd["prot"]:
            continue
        if (
            rev["sFromPort"] == fwd["dFromPort"]
            and rev["sToPort"] == fwd["dToPort"]
            and rev["dFromPort"] == fwd["sFromPort"]
            and rev["dToPort"] == fwd["sToPort"]
        ):
            return True
    return False


def validate_filters(data: dict[str, Any]) -> dict[str, Any]:
    """Validate ACI vzFilter/vzEntry definitions and optional subject usage contexts."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    fabric = _require_non_empty_str(data.get("fabric", "DC-ALPHA-EUROFORGE"), "fabric")
    filters = _parse_filters(data.get("filters"))

    raw_subjects = data.get("subject_bindings", [])
    if not isinstance(raw_subjects, list):
        raise ValueError("'subject_bindings' must be a JSON array.")

    findings: list[dict[str, Any]] = []
    filter_results: list[dict[str, Any]] = []

    for fname, entries in filters.items():
        f_fails: list[str] = []
        f_warns: list[str] = []
        f_missing: list[str] = []

        for ent in entries:
            ename = ent["name"]
            ether_t = ent["etherT"]
            prot = ent["prot"]
            sf, st = ent["sFromPort"], ent["sToPort"]
            df, dt = ent["dFromPort"], ent["dToPort"]
            rules = ent["tcpRules"]
            stateful = ent["stateful"]

            if ether_t is None or prot is None or sf is None or st is None or df is None or dt is None:
                f_missing.append(f"Entry '{ename}' has null etherT/prot/port telemetry.")
                findings.append(
                    {
                        "severity": "WARN",
                        "type": "INSUFFICIENT_EVIDENCE",
                        "filter": fname,
                        "entry": ename,
                        "message": f"Filter '{fname}/{ename}' has null protocol or port fields.",
                    }
                )
                continue

            has_est = (rules is not None and "est" in rules) or (stateful is True)
            if has_est and prot != "tcp":
                msg = (
                    f"STATEFUL_UDP_TRAP: Filter '{fname}/{ename}' sets TCP 'established'/stateful "
                    f"on non-TCP protocol '{prot}'."
                )
                f_fails.append(msg)
                findings.append({"severity": "FAIL", "type": "STATEFUL_UDP_TRAP", "filter": fname, "entry": ename, "message": msg})

            if ether_t == "unspecified" or prot == "unspecified":
                msg = f"OVERLY_BROAD_ENTRY: Filter '{fname}/{ename}' uses unspecified etherT='{ether_t}' or prot='{prot}'."
                f_warns.append(msg)
                findings.append({"severity": "WARN", "type": "OVERLY_BROAD_ENTRY", "filter": fname, "entry": ename, "message": msg})
            elif prot in {"tcp", "udp"} and _is_full_or_unspecified_range(sf, st) and _is_full_or_unspecified_range(df, dt):
                msg = f"OVERLY_BROAD_ENTRY: Filter '{fname}/{ename}' ({prot}) leaves both source and destination ports unrestricted."
                f_warns.append(msg)
                findings.append({"severity": "WARN", "type": "OVERLY_BROAD_ENTRY", "filter": fname, "entry": ename, "message": msg})

            if prot in {"tcp", "udp"} and _port_range_contains_server_port(sf, st) and _is_full_or_unspecified_range(df, dt):
                msg = (
                    f"INVERTED_PORT_TRAP: Filter '{fname}/{ename}' places server port {sf}-{st} in sFromPort/sToPort "
                    f"with dFromPort/dToPort='{df}' (blocks client-to-server initiation)."
                )
                f_fails.append(msg)
                findings.append({"severity": "FAIL", "type": "INVERTED_PORT_TRAP", "filter": fname, "entry": ename, "message": msg})

        verdict = "FAIL" if f_fails else ("INSUFFICIENT_EVIDENCE" if f_missing else ("WARN" if f_warns else "PASS"))
        filter_results.append(
            {
                "filter": fname,
                "entry_count": len(entries),
                "verdict": verdict,
                "failures": f_fails,
                "warnings": f_warns,
                "missing_evidence": f_missing,
            }
        )

    # Validate subject_bindings for missing reverse rules, reverseFilterPorts traps, and unstateful TCP reverse
    subject_results: list[dict[str, Any]] = []
    for idx, sub in enumerate(raw_subjects):
        if not isinstance(sub, dict):
            raise ValueError(f"subject_bindings[{idx}] must be a JSON object.")
        sub_id = _require_non_empty_str(sub.get("subject", f"SUBJ-{idx + 1}"), f"subject_bindings[{idx}].subject")
        both = _optional_bool(sub.get("apply_both_directions"), f"{sub_id}.apply_both_directions")
        rev_ports = _optional_bool(sub.get("reverse_filter_ports"), f"{sub_id}.reverse_filter_ports")

        if both is None:
            findings.append(
                {
                    "severity": "WARN",
                    "type": "INSUFFICIENT_EVIDENCE",
                    "subject": sub_id,
                    "message": f"Subject '{sub_id}' has apply_both_directions=null.",
                }
            )
            subject_results.append({"subject": sub_id, "verdict": "INSUFFICIENT_EVIDENCE"})
            continue

        sub_fails: list[str] = []
        sub_warns: list[str] = []

        if both:
            flt_names = sub.get("filters", [])
            if not isinstance(flt_names, list) or not flt_names:
                raise ValueError(f"{sub_id}.filters must be a non-empty JSON array when apply_both_directions=true.")
            if rev_ports is None:
                findings.append(
                    {
                        "severity": "WARN",
                        "type": "INSUFFICIENT_EVIDENCE",
                        "subject": sub_id,
                        "message": f"Subject '{sub_id}' has reverse_filter_ports=null.",
                    }
                )
                subject_results.append({"subject": sub_id, "verdict": "INSUFFICIENT_EVIDENCE"})
                continue
            for fn in flt_names:
                fn_s = _require_non_empty_str(fn, f"{sub_id}.filters")
                if fn_s not in filters:
                    raise ValueError(f"Subject '{sub_id}' references undefined filter '{fn_s}'.")
                for ent in filters[fn_s]:
                    if ent["prot"] in {"tcp", "udp"}:
                        asymmetric = _is_full_or_unspecified_range(ent["sFromPort"], ent["sToPort"]) and not _is_full_or_unspecified_range(
                            ent["dFromPort"], ent["dToPort"]
                        )
                        if asymmetric and rev_ports is False:
                            msg = (
                                f"MISSING_REVERSE_RULE: Subject '{sub_id}' binds asymmetric filter '{fn_s}/{ent['name']}' "
                                "with apply_both_directions=true and reverse_filter_ports=false (return traffic dropped)."
                            )
                            sub_fails.append(msg)
                            findings.append({"severity": "FAIL", "type": "MISSING_REVERSE_RULE", "subject": sub_id, "message": msg})
                    if ent["prot"] == "tcp" and rev_ports is True:
                        rules = ent["tcpRules"] or []
                        if "est" not in rules and ent["stateful"] is not True:
                            msg = (
                                f"UNSTATEFUL_REVERSE_TCP_RISK: Subject '{sub_id}' uses bidirectional TCP filter '{fn_s}/{ent['name']}' "
                                "without 'est' (permits unsolicited SYN from provider to consumer)."
                            )
                            sub_warns.append(msg)
                            findings.append({"severity": "WARN", "type": "UNSTATEFUL_REVERSE_TCP_RISK", "subject": sub_id, "message": msg})
        else:
            c2p = sub.get("consumer_to_provider_filters", [])
            p2c = sub.get("provider_to_consumer_filters", [])
            if not isinstance(c2p, list) or not isinstance(p2c, list):
                raise ValueError(f"{sub_id} consumer_to_provider_filters / provider_to_consumer_filters must be arrays.")
            rev_entries: list[dict[str, Any]] = []
            for fn in p2c:
                fn_s = _require_non_empty_str(fn, f"{sub_id}.provider_to_consumer_filters")
                if fn_s not in filters:
                    raise ValueError(f"Subject '{sub_id}' references undefined reverse filter '{fn_s}'.")
                rev_entries.extend(filters[fn_s])
            for fn in c2p:
                fn_s = _require_non_empty_str(fn, f"{sub_id}.consumer_to_provider_filters")
                if fn_s not in filters:
                    raise ValueError(f"Subject '{sub_id}' references undefined forward filter '{fn_s}'.")
                for ent in filters[fn_s]:
                    if ent["prot"] in {"tcp", "udp"} and not _reverse_covers_entry(ent, rev_entries):
                        msg = (
                            f"MISSING_REVERSE_RULE: Unidirectional subject '{sub_id}' filter '{fn_s}/{ent['name']}' "
                            "has no matching provider-to-consumer reverse filter entry."
                        )
                        sub_fails.append(msg)
                        findings.append({"severity": "FAIL", "type": "MISSING_REVERSE_RULE", "subject": sub_id, "message": msg})

        subject_results.append(
            {
                "subject": sub_id,
                "verdict": "FAIL" if sub_fails else ("WARN" if sub_warns else "PASS"),
                "failures": sub_fails,
                "warnings": sub_warns,
            }
        )

    fail_count = sum(1 for f in findings if f["severity"] == "FAIL")
    warn_count = sum(1 for f in findings if f["severity"] == "WARN")
    status = "FAIL" if fail_count > 0 else ("WARN" if warn_count > 0 else "PASS")

    return {
        "tool": "aci-filter-validator",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric": fabric,
        "status": status,
        "summary": {
            "filters_validated": len(filter_results),
            "subjects_validated": len(subject_results),
            "fail_findings": fail_count,
            "warn_findings": warn_count,
        },
        "filters": filter_results,
        "subjects": subject_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Cisco ACI Filter & Entry Validator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON filter fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = validate_filters(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "PASS":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
