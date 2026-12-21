#!/usr/bin/env python3
"""Offline Cisco ACI DN Hierarchy & Relationship (`tDn`) Validator.

Validates ACI Managed Object `rn`/`dn` parent-child integrity and resolves `tDn`
target references for:
- `fvRsCtx` -> `fvCtx`
- `fvRsBd` -> `fvBD`
- `fvRsDomAtt` -> `physDomP` / `vmmDomP` / `l3extDomP` / `fcDomP`
- `fvRsProv` -> `vzBrCP`
- `fvRsCons` -> `vzBrCP`

Detects orphan/broken MOs, duplicate DNs, `rn`/class mismatches, dangling `tDn`
targets, wrong target classes, and contradictory `state="formed"` claims.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

EXPECTED_RN_PREFIXES: dict[str, tuple[str, ...]] = {
    "polUni": ("uni",),
    "vmmProvP": ("vmmp-",),
    "fvTenant": ("tn-",),
    "fvCtx": ("ctx-",),
    "fvBD": ("BD-",),
    "fvAp": ("ap-",),
    "fvAEPg": ("epg-",),
    "vzBrCP": ("brc-",),
    "l3extOut": ("out-",),
    "physDomP": ("phys-",),
    "vmmDomP": ("vmmp-", "dom-"),
    "l3extDomP": ("l3dom-",),
    "fcDomP": ("fc-",),
    "fvRsCtx": ("rsctx",),
    "fvRsBd": ("rsbd",),
    "fvRsDomAtt": ("rsdomAtt-[",),
    "fvRsProv": ("rsprov-",),
    "fvRsCons": ("rscons-",),
}

RELATIONSHIP_TARGET_CLASSES: dict[str, set[str]] = {
    "fvRsCtx": {"fvCtx"},
    "fvRsBd": {"fvBD"},
    "fvRsDomAtt": {"physDomP", "vmmDomP", "l3extDomP", "fcDomP"},
    "fvRsProv": {"vzBrCP"},
    "fvRsCons": {"vzBrCP"},
}

TENANT_RE = re.compile(r"^uni/tn-([^/]+)")


def _extract_tenant(dn: str) -> str | None:
    match = TENANT_RE.match(dn)
    return match.group(1) if match else None


def _split_dn(dn: str) -> tuple[str, str]:
    """Split a Cisco ACI DN into (parent_dn, leaf_rn), respecting '/' inside '[...]'."""
    depth = 0
    last_slash = -1
    for idx, ch in enumerate(dn):
        if ch == "[":
            depth += 1
        elif ch == "]":
            depth = max(0, depth - 1)
        elif ch == "/" and depth == 0:
            last_slash = idx
    if last_slash == -1:
        return "", dn
    return dn[:last_slash], dn[last_slash + 1 :]


def _add_finding(
    findings: list[dict[str, Any]],
    severity: str,
    code: str,
    detail: str,
    dn: str | None = None,
) -> None:
    entry: dict[str, Any] = {"severity": severity, "code": code, "detail": detail}
    if dn:
        entry["dn"] = dn
    findings.append(entry)


def _flatten_imdata(
    entries: list[Any],
    out: list[dict[str, Any]],
    parent_dn: str | None = None,
) -> None:
    for idx, entry in enumerate(entries):
        if not isinstance(entry, dict) or len(entry) != 1:
            raise ValueError(f"imdata[{idx}] must be a single-key MO object.")
        mo_class, body = next(iter(entry.items()))
        if not isinstance(mo_class, str) or not mo_class.strip() or not isinstance(body, dict):
            raise ValueError(f"Malformed MO entry for class {mo_class!r}.")
        attrs = body.get("attributes")
        if not isinstance(attrs, dict):
            raise ValueError(f"MO '{mo_class}' missing 'attributes' object.")

        out.append(
            {
                "class": mo_class.strip(),
                "dn": attrs.get("dn"),
                "rn": attrs.get("rn"),
                "tDn": attrs.get("tDn"),
                "state": attrs.get("state"),
                "nested_parent_dn": parent_dn,
            }
        )

        children = body.get("children", [])
        if children is not None:
            if not isinstance(children, list):
                raise ValueError(f"MO '{mo_class}' children must be a list.")
            dn_val = attrs.get("dn")
            next_parent = dn_val.strip() if isinstance(dn_val, str) and dn_val.strip() else parent_dn
            _flatten_imdata(children, out, parent_dn=next_parent)


def _normalize_objects(data: dict[str, Any]) -> list[dict[str, Any]]:
    if "imdata" in data:
        raw = data["imdata"]
        if not isinstance(raw, list) or not raw:
            raise ValueError("Field 'imdata' must be a non-empty list.")
        out: list[dict[str, Any]] = []
        _flatten_imdata(raw, out)
        return out

    if "managed_objects" in data:
        raw = data["managed_objects"]
        if not isinstance(raw, list) or not raw:
            raise ValueError("Field 'managed_objects' must be a non-empty list.")
        out = []
        for idx, obj in enumerate(raw):
            if not isinstance(obj, dict):
                raise ValueError(f"managed_objects[{idx}] must be an object.")
            mo_class = obj.get("class")
            if not isinstance(mo_class, str) or not mo_class.strip():
                raise ValueError(f"managed_objects[{idx}].class must be a non-empty string.")
            out.append(
                {
                    "class": mo_class.strip(),
                    "dn": obj.get("dn"),
                    "rn": obj.get("rn"),
                    "tDn": obj.get("tDn"),
                    "state": obj.get("state"),
                    "nested_parent_dn": None,
                }
            )
        return out

    raise ValueError("Input must provide 'imdata' or 'managed_objects'.")


def validate_dn_relations(data: dict[str, Any]) -> dict[str, Any]:
    """Validate ACI DN/RN hierarchy and `tDn` target references."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    require_uni_root = data.get("require_uni_root", False)
    if not isinstance(require_uni_root, bool):
        raise ValueError("Field 'require_uni_root' must be a boolean.")

    objects = _normalize_objects(data)
    findings: list[dict[str, Any]] = []
    mo_by_dn: dict[str, dict[str, Any]] = {}

    for idx, mo in enumerate(objects):
        dn = mo.get("dn")
        if not isinstance(dn, str) or not dn.strip() or dn.strip().lower() == "unknown":
            raise ValueError(f"MO[{idx}] ({mo['class']}) must provide a valid non-empty 'dn'.")
        dn = dn.strip()
        mo["dn"] = dn

        rn = mo.get("rn")
        if rn is not None:
            if not isinstance(rn, str) or not rn.strip():
                raise ValueError(f"MO '{dn}' has invalid empty 'rn'.")
            rn = rn.strip()
            mo["rn"] = rn

        if dn in mo_by_dn:
            _add_finding(
                findings,
                "FAIL",
                "DUPLICATE_DN",
                f"Duplicate DN '{dn}' found for classes '{mo_by_dn[dn]['class']}' and '{mo['class']}'.",
                dn,
            )
            continue
        mo_by_dn[dn] = mo

    # Hierarchy and RN consistency checks
    orphan_mos: list[str] = []
    for mo in objects:
        dn = mo["dn"]
        rn = mo.get("rn")
        mo_class = mo["class"]
        nested_parent = mo.get("nested_parent_dn")

        parent_dn, leaf_rn = _split_dn(dn)

        if rn is not None and rn != leaf_rn:
            _add_finding(
                findings,
                "FAIL",
                "DN_RN_MISMATCH",
                f"MO '{dn}' declares rn='{rn}' which does not match trailing DN segment '{leaf_rn}'.",
                dn,
            )

        if nested_parent and parent_dn != nested_parent:
            _add_finding(
                findings,
                "FAIL",
                "NESTED_PARENT_DN_MISMATCH",
                f"MO '{dn}' is nested under '{nested_parent}', contradicting its DN parent '{parent_dn}'.",
                dn,
            )

        expected_prefixes = EXPECTED_RN_PREFIXES.get(mo_class)
        if expected_prefixes and not leaf_rn.startswith(expected_prefixes):
            _add_finding(
                findings,
                "FAIL",
                "RN_CLASS_PREFIX_MISMATCH",
                f"MO '{dn}' of class '{mo_class}' has unexpected RN '{leaf_rn}' (expected prefix {expected_prefixes}).",
                dn,
            )

        # Parent presence check (skip root 'uni' unless require_uni_root is enabled)
        if parent_dn:
            if parent_dn == "uni" and not require_uni_root:
                pass
            elif parent_dn not in mo_by_dn:
                orphan_mos.append(dn)
                _add_finding(
                    findings,
                    "FAIL",
                    "ORPHAN_MISSING_PARENT_DN",
                    f"MO '{dn}' ({mo_class}) parent DN '{parent_dn}' is missing from snapshot.",
                    dn,
                )

    # tDn target resolution checks
    relationship_results: list[dict[str, Any]] = []
    dangling_refs: list[str] = []

    for mo in objects:
        mo_class = mo["class"]
        if mo_class not in RELATIONSHIP_TARGET_CLASSES:
            continue
        dn = mo["dn"]
        tdn = mo.get("tDn")
        state = mo.get("state")
        if state is not None:
            if not isinstance(state, str) or not state.strip():
                raise ValueError(f"Relationship MO '{dn}' has invalid 'state'.")
            state = state.strip().lower()
            if state == "unknown":
                raise ValueError(f"Relationship MO '{dn}' cannot have state='unknown'.")

        expected_classes = sorted(RELATIONSHIP_TARGET_CLASSES[mo_class])
        if not isinstance(tdn, str) or not tdn.strip() or tdn.strip().lower() == "unknown":
            dangling_refs.append(dn)
            _add_finding(
                findings,
                "FAIL",
                "MISSING_RELATIONSHIP_TDN",
                f"Relationship MO '{dn}' ({mo_class}) lacks a valid target 'tDn'.",
                dn,
            )
            relationship_results.append(
                {
                    "dn": dn,
                    "class": mo_class,
                    "tDn": tdn,
                    "state": state,
                    "resolved": False,
                    "target_class": None,
                }
            )
            continue

        tdn = tdn.strip()
        target_mo = mo_by_dn.get(tdn)
        resolved = False
        target_class = target_mo["class"] if target_mo else None

        if target_mo is None:
            dangling_refs.append(dn)
            _add_finding(
                findings,
                "FAIL",
                "DANGLING_TDN_TARGET",
                f"{mo_class} '{dn}' references missing tDn '{tdn}'.",
                dn,
            )
            if state == "formed":
                _add_finding(
                    findings,
                    "FAIL",
                    "CONTRADICTORY_FORMED_STATE",
                    f"{mo_class} '{dn}' claims state='formed' despite missing target tDn '{tdn}'.",
                    dn,
                )
        elif target_class not in RELATIONSHIP_TARGET_CLASSES[mo_class]:
            dangling_refs.append(dn)
            _add_finding(
                findings,
                "FAIL",
                "WRONG_TDN_TARGET_CLASS",
                f"{mo_class} '{dn}' points to '{tdn}' of class '{target_class}' (expected {expected_classes}).",
                dn,
            )
        else:
            resolved = True
            if mo_class in {"fvRsCtx", "fvRsBd"}:
                src_tenant = _extract_tenant(dn)
                dst_tenant = _extract_tenant(tdn)
                if src_tenant and dst_tenant and dst_tenant not in {src_tenant, "common"}:
                    _add_finding(
                        findings,
                        "WARN",
                        "CROSS_NON_COMMON_TENANT_REF",
                        f"{mo_class} in tenant '{src_tenant}' points to non-common tenant '{dst_tenant}' ({tdn}).",
                        dn,
                    )

        if state in {"missing-target", "unformed", "invalid-target"}:
            _add_finding(
                findings,
                "FAIL",
                "RELATIONSHIP_STATE_UNFORMED",
                f"{mo_class} '{dn}' reports relationship state='{state}'.",
                dn,
            )

        relationship_results.append(
            {
                "dn": dn,
                "class": mo_class,
                "tDn": tdn,
                "state": state,
                "resolved": resolved,
                "target_class": target_class,
            }
        )

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-dn-relationship-validator",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": status,
        "summary": {
            "total_mos_validated": len(objects),
            "unique_dns": len(mo_by_dn),
            "orphan_mo_count": len(orphan_mos),
            "relationships_checked": len(relationship_results),
            "dangling_or_broken_relationships": len(dangling_refs),
        },
        "orphan_mos": orphan_mos,
        "relationships": relationship_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="ACI DN Hierarchy & tDn Relationship Validator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON MIT / MO snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = validate_dn_relations(data)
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
