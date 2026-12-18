#!/usr/bin/env python3
"""NAC EAP-TLS / TEAP EKU, KeyUsage & ISE CAP Identity Extraction Validator (stdlib only).

Complements expiry/CRL auditors by validating:
- Extended Key Usage OIDs: 1.3.6.1.5.5.7.3.2 (Client Auth) vs 1.3.6.1.5.5.7.3.1 (Server Auth)
- KeyUsage bits: digitalSignature, RSA keyEncipherment, ECDSA RFC 5480 compliance, non-CA leaf guard
- Cisco ISE Certificate Authentication Profile (CAP) SAN UPN / DNS extraction & AD Binary Comparison
- TEAP (RFC 9930 / historical RFC 7170) Machine + User EAP-Chaining certificate pairs
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_cert_eku_validator")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

OID_SERVER_AUTH = "1.3.6.1.5.5.7.3.1"
OID_CLIENT_AUTH = "1.3.6.1.5.5.7.3.2"
OID_ANY_EKU = "2.5.29.37.0"

EKU_ALIASES = {
    "serverauth": OID_SERVER_AUTH,
    "id-kp-serverauth": OID_SERVER_AUTH,
    "tls web server authentication": OID_SERVER_AUTH,
    OID_SERVER_AUTH: OID_SERVER_AUTH,
    "clientauth": OID_CLIENT_AUTH,
    "id-kp-clientauth": OID_CLIENT_AUTH,
    "tls web client authentication": OID_CLIENT_AUTH,
    OID_CLIENT_AUTH: OID_CLIENT_AUTH,
    "anyextendedkeyusage": OID_ANY_EKU,
    "any": OID_ANY_EKU,
    OID_ANY_EKU: OID_ANY_EKU,
}

VALID_ROLES = frozenset({
    "eap_client_machine",
    "eap_client_user",
    "ise_eap_server",
    "teap_machine",
    "teap_user",
})
CLIENT_ROLES = frozenset({"eap_client_machine", "eap_client_user", "teap_machine", "teap_user"})
VALID_KEY_ALGS = frozenset({"RSA", "ECDSA"})
VALID_CAP_RULES = frozenset({"upn", "dns_name", "subject_cn", "san_or_cn"})


class NacCertEkuInputError(ValueError):
    """Raised when NAC certificate metadata JSON fails validation."""


@dataclass(frozen=True)
class CertEkuFinding:
    """Single EKU, KeyUsage, CAP extraction, or TEAP pairing finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class CertEkuSummary:
    """Evaluated summary for one NAC X.509 certificate."""

    cert_id: str
    role: str
    key_algorithm: str
    status: str
    normalized_ekus: list[str]
    key_usage: list[str]
    extracted_identity: str
    cap_rule: str
    teap_pair_id: str


@dataclass(frozen=True)
class NacCertEkuReport:
    """Aggregated NAC EKU, KeyUsage, CAP & TEAP audit report."""

    site: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    certificates_evaluated: int
    teap_pairs_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    cert_summaries: list[CertEkuSummary]
    findings: list[CertEkuFinding]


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
        raise NacCertEkuInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_bool(value: Any, field_name: str) -> bool:
    if not isinstance(value, bool):
        raise NacCertEkuInputError(f"Field '{field_name}' must be boolean.")
    return value


def _normalize_ekus(raw_ekus: list[Any]) -> list[str]:
    result: list[str] = []
    for item in raw_ekus:
        token = str(item).strip()
        mapped = EKU_ALIASES.get(token.lower(), token)
        if mapped not in result:
            result.append(mapped)
    return result


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate NAC EKU / CAP certificate metadata fixture."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise NacCertEkuInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise NacCertEkuInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise NacCertEkuInputError("Root JSON payload must be an object.")
    certs = doc.get("certificates")
    if not isinstance(certs, list) or not certs:
        raise NacCertEkuInputError("Field 'certificates' must be a non-empty list.")

    seen_ids: set[str] = set()
    for idx, cert in enumerate(certs):
        if not isinstance(cert, dict):
            raise NacCertEkuInputError(f"certificates[{idx}] must be an object.")
        cid = _require_str(cert.get("cert_id"), f"certificates[{idx}].cert_id")
        if cid in seen_ids:
            raise NacCertEkuInputError(f"Duplicate cert_id '{cid}'.")
        seen_ids.add(cid)
        role = _require_str(cert.get("role"), f"certificates[{idx}].role")
        if role not in VALID_ROLES:
            raise NacCertEkuInputError(f"certificates[{idx}].role invalid: '{role}'.")
        alg = _require_str(cert.get("key_algorithm"), f"certificates[{idx}].key_algorithm").upper()
        if alg not in VALID_KEY_ALGS:
            raise NacCertEkuInputError(f"certificates[{idx}].key_algorithm must be RSA or ECDSA, got '{alg}'.")
        if not isinstance(cert.get("key_usage"), list):
            raise NacCertEkuInputError(f"certificates[{idx}].key_usage must be a list.")
        if not isinstance(cert.get("eku_oids"), list):
            raise NacCertEkuInputError(f"certificates[{idx}].eku_oids must be a list.")
        if not isinstance(cert.get("san"), dict):
            raise NacCertEkuInputError(f"certificates[{idx}].san must be an object.")
        _require_bool(cert.get("is_ca", False), f"certificates[{idx}].is_ca")
        cap = _require_str(cert.get("cap_extraction_rule", "san_or_cn"), f"certificates[{idx}].cap_extraction_rule")
        if cap not in VALID_CAP_RULES:
            raise NacCertEkuInputError(f"certificates[{idx}].cap_extraction_rule invalid: '{cap}'.")
        _require_bool(cert.get("binary_comparison_ad_lookup", False), f"certificates[{idx}].binary_comparison_ad_lookup")

    return doc


def validate_nac_cert_eku(doc: dict[str, Any]) -> NacCertEkuReport:
    """Validate EKU OIDs, KeyUsage bits, ISE CAP identity rules, and TEAP pairs."""
    meta = doc.get("metadata") or {}
    findings: list[CertEkuFinding] = []
    cert_worst: dict[str, str] = {}
    summaries: list[CertEkuSummary] = []
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    teap_groups: dict[str, list[dict[str, Any]]] = defaultdict(list)

    def add_finding(cid: str, sev: str, cat: str, scope: str, subj: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
        findings.append(CertEkuFinding(sev, cat, scope, subj, obs, exp, msg, rem))
        if rank_map[sev] > rank_map.get(cert_worst.get(cid, "HEALTHY"), 0):
            cert_worst[cid] = sev

    for cert in doc["certificates"]:
        cid = str(cert["cert_id"]).strip()
        cert_worst[cid] = "HEALTHY"
        role = str(cert["role"]).strip()
        alg = str(cert["key_algorithm"]).strip().upper()
        key_usage = [str(k).strip() for k in cert["key_usage"]]
        ku_lower = {k.lower() for k in key_usage}
        ekus = _normalize_ekus(cert["eku_oids"])
        eku_set = set(ekus)
        san = cert["san"]
        upn = str(san.get("upn") or "").strip()
        dns_names = [str(d).strip() for d in san.get("dns_names", []) if str(d).strip()]
        subject_cn = str(cert.get("subject_cn") or "").strip()
        cap_rule = str(cert.get("cap_extraction_rule", "san_or_cn")).strip()
        is_ca = bool(cert.get("is_ca", False))
        bin_cmp = bool(cert.get("binary_comparison_ad_lookup", False))
        teap_pair_id = str(cert.get("teap_pair_id") or "").strip()

        if teap_pair_id:
            teap_groups[teap_pair_id].append(cert)

        # 1. Extended Key Usage (EKU) Checks
        if OID_ANY_EKU in eku_set:
            add_finding(
                cid,
                "WARN",
                "OVERBROAD_ANY_EKU",
                "EKU",
                cid,
                ekus,
                f"explicit {OID_CLIENT_AUTH} or {OID_SERVER_AUTH}",
                f"Certificate '{cid}' specifies anyExtendedKeyUsage ({OID_ANY_EKU}), violating strict NAC PKI least-privilege template hygiene.",
                "Issue leaf certificates from a scoped AD CS / SCEP template restricting EKU to Client Auth (3.2) or Server Auth (3.1).",
            )

        if role in CLIENT_ROLES and OID_CLIENT_AUTH not in eku_set:
            role_note = " (contains Server Auth 3.1 instead!)" if OID_SERVER_AUTH in eku_set else ""
            add_finding(
                cid,
                "CRITICAL",
                "MISSING_CLIENT_AUTH_EKU",
                "EKU",
                cid,
                ekus,
                f"{OID_CLIENT_AUTH} (id-kp-clientAuth)",
                f"NAC client/TEAP cert '{cid}' ({role}) lacks Client Authentication EKU {OID_CLIENT_AUTH}{role_note}; ISE EAP-TLS rejects client handshake.",
                f"Update SCEP/NDES or AD CS certificate template to include Extended Key Usage {OID_CLIENT_AUTH} (Client Authentication).",
            )

        if role == "ise_eap_server" and OID_SERVER_AUTH not in eku_set:
            role_note = " (contains Client Auth 3.2 only!)" if OID_CLIENT_AUTH in eku_set else ""
            add_finding(
                cid,
                "CRITICAL",
                "MISSING_SERVER_AUTH_EKU",
                "EKU",
                cid,
                ekus,
                f"{OID_SERVER_AUTH} (id-kp-serverAuth)",
                f"ISE EAP server cert '{cid}' lacks Server Authentication EKU {OID_SERVER_AUTH}{role_note}; Windows/macOS supplicants abort TLS.",
                f"Re-issue ISE EAP Authentication certificate with Server Authentication EKU ({OID_SERVER_AUTH}).",
            )

        # 2. KeyUsage Checks
        if not is_ca and ({"keycertsign", "crlsign"} & ku_lower):
            add_finding(
                cid,
                "CRITICAL",
                "LEAF_CERT_WITH_CA_KEY_USAGE",
                "KEY_USAGE",
                cid,
                key_usage,
                "leaf KeyUsage without keyCertSign/cRLSign",
                f"Leaf NAC certificate '{cid}' declares CA KeyUsage bits ({key_usage}) while is_ca=False.",
                "Revoke and re-issue leaf certificate from a non-CA end-entity template.",
            )

        if "digitalsignature" not in ku_lower:
            add_finding(
                cid,
                "CRITICAL",
                "MISSING_KEY_USAGE_DIGITAL_SIGNATURE",
                "KEY_USAGE",
                cid,
                key_usage,
                "digitalSignature present",
                f"Certificate '{cid}' lacks KeyUsage 'digitalSignature', breaking TLS 1.2/1.3 CertificateVerify signatures.",
                "Enable 'Digital Signature' in the certificate template KeyUsage extension.",
            )

        if alg == "RSA" and "keyencipherment" not in ku_lower:
            add_finding(
                cid,
                "WARN",
                "MISSING_RSA_KEY_ENCIPHERMENT",
                "KEY_USAGE",
                cid,
                key_usage,
                "digitalSignature + keyEncipherment for RSA",
                f"RSA certificate '{cid}' omits 'keyEncipherment', which can break legacy TLS 1.2 non-PFS RSA key-exchange supplicants.",
                "Include Key Encipherment alongside Digital Signature on RSA EAP-TLS templates.",
            )
        elif alg == "ECDSA" and "keyencipherment" in ku_lower:
            add_finding(
                cid,
                "WARN",
                "INCOMPATIBLE_ECDSA_KEY_ENCIPHERMENT",
                "KEY_USAGE",
                cid,
                key_usage,
                "digitalSignature (and/or keyAgreement) without keyEncipherment",
                f"ECDSA certificate '{cid}' sets 'keyEncipherment', which conflicts with RFC 5480/8813 ECC key usage rules.",
                "Remove keyEncipherment from ECC/ECDSA templates and retain digitalSignature.",
            )

        # 3. ISE CAP Identity Extraction & AD Binary Comparison
        extracted = ""
        if cap_rule == "upn":
            extracted = upn
            if not upn:
                add_finding(
                    cid,
                    "CRITICAL",
                    "CAP_MISSING_SAN_UPN",
                    "CAP_SAN",
                    cid,
                    {"san": san, "cap_rule": cap_rule},
                    "SAN otherName UPN (1.3.6.1.4.1.311.20.2.3)",
                    f"ISE CAP configured for 'SAN:UPN' extraction, but cert '{cid}' has no SAN UPN.",
                    "Configure AD CS / MDM template to populate Subject Alternative Name UPN.",
                )
        elif cap_rule == "dns_name":
            extracted = dns_names[0] if dns_names else ""
            if not dns_names:
                add_finding(
                    cid,
                    "CRITICAL",
                    "CAP_MISSING_SAN_DNS",
                    "CAP_SAN",
                    cid,
                    {"san": san, "cap_rule": cap_rule},
                    "SAN dNSName",
                    f"ISE CAP configured for 'SAN:DNS Name' extraction, but cert '{cid}' has no SAN dNSName.",
                    "Populate SAN dNSName with machine FQDN in MDM / AD CS auto-enrollment template.",
                )
        elif cap_rule == "subject_cn":
            extracted = subject_cn
            add_finding(
                cid,
                "WARN",
                "CAP_LEGACY_SUBJECT_CN_EXTRACTION",
                "CAP_SAN",
                cid,
                cap_rule,
                "upn or dns_name SAN extraction",
                f"Certificate '{cid}' relies on legacy Subject Common Name extraction instead of SAN UPN/DNS.",
                "Migrate ISE CAP Principal Username lookup to SAN UPN/DNS for strong certificate mapping.",
            )
        else:  # san_or_cn
            extracted = upn or (dns_names[0] if dns_names else subject_cn)

        if role == "ise_eap_server":
            exp_fqdn = str(cert.get("expected_psn_fqdn") or "").strip()
            if not dns_names or (exp_fqdn and exp_fqdn.lower() not in {d.lower() for d in dns_names}):
                add_finding(
                    cid,
                    "CRITICAL",
                    "ISE_SERVER_SAN_DNS_MISMATCH",
                    "CAP_SAN",
                    cid,
                    dns_names,
                    exp_fqdn or "non-empty SAN dNSName",
                    f"ISE EAP server cert '{cid}' SAN dNSName {dns_names} does not match PSN FQDN '{exp_fqdn}'.",
                    "Re-issue ISE EAP certificate with PSN FQDN in SAN dNSName matching MDM trusted server names.",
                )

        if bin_cmp:
            expected_ad = str(cert.get("expected_ad_upn") or cert.get("expected_ad_dns") or "").strip()
            if not extracted or (expected_ad and extracted.lower() != expected_ad.lower()):
                add_finding(
                    cid,
                    "CRITICAL",
                    "ISE_BINARY_COMPARISON_IDENTITY_MISMATCH",
                    "AD_LOOKUP",
                    cid,
                    extracted or "<empty>",
                    expected_ad or "matching AD UPN/dNSHostName",
                    f"Binary Comparison AD lookup failed for '{cid}': extracted '{extracted or '<empty>'}' != AD '{expected_ad}' (causes ISE 12514/22056).",
                    "Align SAN UPN/DNS extraction attribute in ISE CAP with Active Directory userPrincipalName / dNSHostName.",
                )

        summaries.append(
            CertEkuSummary(
                cert_id=cid,
                role=role,
                key_algorithm=alg,
                status=cert_worst[cid],
                normalized_ekus=ekus,
                key_usage=key_usage,
                extracted_identity=extracted or "<none>",
                cap_rule=cap_rule,
                teap_pair_id=teap_pair_id or "-",
            )
        )

    # 4. TEAP (RFC 9930 / historical RFC 7170) Machine + User EKU Pairing Validation
    for pair_id, members in sorted(teap_groups.items()):
        machines = [m for m in members if m["role"] == "teap_machine"]
        users = [m for m in members if m["role"] == "teap_user"]
        if not machines or not users:
            affected = members[0]["cert_id"]
            add_finding(
                affected,
                "CRITICAL",
                "INCOMPLETE_TEAP_CHAIN_PAIR",
                "TEAP_CHAIN",
                pair_id,
                [f"{m['cert_id']}:{m['role']}" for m in members],
                "both teap_machine and teap_user certificates",
                f"TEAP EAP-Chaining pair '{pair_id}' is incomplete (machines={len(machines)}, users={len(users)}); Machine+User compliance fails.",
                "Provision both machine and user EAP-TLS certificates for TEAP EAP-Chaining.",
            )
        for m in machines:
            if not [d for d in m["san"].get("dns_names", []) if str(d).strip()]:
                add_finding(
                    m["cert_id"],
                    "CRITICAL",
                    "TEAP_IDENTITY_TYPE_MISMATCH",
                    "TEAP_CHAIN",
                    f"{pair_id}:{m['cert_id']}",
                    m["san"],
                    "SAN dNSName on teap_machine",
                    f"TEAP machine cert '{m['cert_id']}' lacks SAN dNSName required for Inner Method 1 machine auth.",
                    "Include machine FQDN in SAN dNSName for TEAP Inner Method 1.",
                )
        for u in users:
            if not str(u["san"].get("upn") or "").strip():
                add_finding(
                    u["cert_id"],
                    "CRITICAL",
                    "TEAP_IDENTITY_TYPE_MISMATCH",
                    "TEAP_CHAIN",
                    f"{pair_id}:{u['cert_id']}",
                    u["san"],
                    "SAN UPN on teap_user",
                    f"TEAP user cert '{u['cert_id']}' lacks SAN UPN required for Inner Method 2 user auth.",
                    "Include user@domain SAN UPN for TEAP Inner Method 2.",
                )

    # Refresh summary statuses after TEAP pair checks
    summaries = [
        CertEkuSummary(
            cert_id=s.cert_id,
            role=s.role,
            key_algorithm=s.key_algorithm,
            status=cert_worst[s.cert_id],
            normalized_ekus=s.normalized_ekus,
            key_usage=s.key_usage,
            extracted_identity=s.extracted_identity,
            cap_rule=s.cap_rule,
            teap_pair_id=s.teap_pair_id,
        )
        for s in summaries
    ]

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    return NacCertEkuReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        certificates_evaluated=len(summaries),
        teap_pairs_evaluated=len(teap_groups),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        cert_summaries=summaries,
        findings=findings,
    )


def render_json(report: NacCertEkuReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: NacCertEkuReport) -> str:
    """Render Markdown NAC EKU, KeyUsage & CAP audit report."""
    lines = [
        f"# NAC Certificate EKU, KeyUsage & ISE CAP Audit (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **Certificates:** {report.certificates_evaluated} | **TEAP Pairs:** {report.teap_pairs_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Certificate Summary",
        "",
        "| Cert ID | Role | Alg | Status | Normalized EKUs | KeyUsage | CAP Rule | Extracted Identity | TEAP Pair |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.cert_summaries:
        lines.append(
            f"| `{s.cert_id}` | `{s.role}` | `{s.key_algorithm}` | `{s.status}` | `{', '.join(s.normalized_ekus)}` | "
            f"`{', '.join(s.key_usage)}` | `{s.cap_rule}` | `{s.extracted_identity}` | `{s.teap_pair_id}` |"
        )
    if not report.findings:
        lines.extend(["", "All NAC EKU, KeyUsage, ISE CAP SAN, and TEAP chaining checks passed."])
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


def render_cli(report: NacCertEkuReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"NAC Cert EKU & CAP Validator | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | Certs={report.certificates_evaluated} TEAP_Pairs={report.teap_pairs_evaluated}",
        "-" * 96,
    ]
    for s in report.cert_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.cert_id:<20} role={s.role:<17} alg={s.key_algorithm:<5} "
            f"cap={s.cap_rule:<10} id={s.extracted_identity}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All NAC EKU, KeyUsage, CAP, and TEAP checks passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Validate NAC EAP-TLS/TEAP EKU OIDs, KeyUsage, ISE CAP SAN identity rules, and TEAP pairs.")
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
    except NacCertEkuInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = validate_nac_cert_eku(doc)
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
