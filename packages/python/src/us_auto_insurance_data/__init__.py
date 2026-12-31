"""2026 minimum car insurance requirements for every U.S. state and Washington, D.C.

Data published by Insurance Panda (https://www.insurancepanda.com/).
Each state's liability minimum links to the official state source it was checked against.
"""

from __future__ import annotations

import json
from functools import lru_cache
from importlib import resources
from typing import Any, Dict, List, Optional

__version__ = "2026.11.0"
__all__ = [
    "DOI",
    "HOMEPAGE",
    "data_path",
    "get_fault_system",
    "get_last_changed",
    "get_laws_2027",
    "get_minimums",
    "get_pd_vs_car_price",
    "get_new_resident_deadlines",
    "get_rating_factor_rules",
    "get_state",
    "get_uninsured_penalties",
    "load_fault_systems",
    "load_last_changed",
    "load_laws_2027",
    "load_minimums",
    "load_pd_vs_car_price",
    "load_new_resident_deadlines",
    "load_rating_factor_rules",
    "load_uninsured_penalties",
    "metadata",
]

DOI = "10.5281/zenodo.24434169"
HOMEPAGE = "https://www.insurancepanda.com/4662/state-by-state-auto-insurance-requirements/"

_MINIMUMS = "state_minimums_2026.json"
_FAULT = "no_fault_and_sr22_2026.json"
_CHANGED = "minimum_limits_last_changed_2026.json"
_PD_PRICE = "property_damage_minimum_vs_new_car_price_2026.json"
_LAWS_2027 = "car_insurance_laws_effective_2027.json"
_PENALTIES = "uninsured_driving_penalties_2026.json"
_RATING = "us_auto_insurance_rating_factor_restrictions_2026.json"
_NEW_RESIDENT = "new_resident_license_registration_deadlines_2026.json"


def data_path(filename: str):
    """Return a path-like object for one of the bundled data files.

    Bundled files: state_minimums_2026.json, state_minimums_2026.csv,
    no_fault_and_sr22_2026.json, no_fault_and_sr22_2026.csv,
    minimum_limits_last_changed_2026.json, minimum_limits_last_changed_2026.csv,
    property_damage_minimum_vs_new_car_price_2026.json and .csv,
    car_insurance_laws_effective_2027.json and .csv,
    uninsured_driving_penalties_2026.json and .csv,
    us_auto_insurance_rating_factor_restrictions_2026.json and .csv,
    new_resident_license_registration_deadlines_2026.json and .csv.
    """
    return resources.files(__name__).joinpath("data", filename)


@lru_cache(maxsize=None)
def _read(filename: str) -> Any:
    return json.loads(data_path(filename).read_text(encoding="utf-8"))


def _key(value: Any) -> str:
    return str("" if value is None else value).strip().lower()


def _find(rows: List[Dict[str, Any]], query: str) -> Optional[Dict[str, Any]]:
    k = _key(query)
    if not k:
        return None
    for row in rows:
        if _key(row.get("abbreviation")) == k or _key(row.get("state")) == k:
            return dict(row)
    return None


def load_minimums() -> List[Dict[str, Any]]:
    """Minimum requirements for all 50 states and Washington, D.C. (51 rows)."""
    return [dict(row) for row in _read(_MINIMUMS)["states"]]


def load_fault_systems() -> List[Dict[str, Any]]:
    """Fault system and SR-22 / FR-44 filing type for the same 51 jurisdictions."""
    return [dict(row) for row in _read(_FAULT)["records"]]


def load_last_changed() -> List[Dict[str, Any]]:
    """When each state last changed its minimum liability limits (51 rows)."""
    return [dict(row) for row in _read(_CHANGED)["states"]]


def load_pd_vs_car_price() -> List[Dict[str, Any]]:
    """Each state's property damage minimum next to the average new-vehicle price (51 rows)."""
    return [dict(row) for row in _read(_PD_PRICE)["states"]]


def load_laws_2027() -> List[Dict[str, Any]]:
    """State car insurance laws taking effect in 2027, with the law and a source link."""
    return [dict(row) for row in _read(_LAWS_2027)["laws"]]


def load_uninsured_penalties() -> List[Dict[str, Any]]:
    """Penalties for driving without insurance in each state and D.C. (51 rows).

    Fines, jail, suspensions, reinstatement fees and SR-22 rules, with the statute and a
    source link. "Not confirmed" means no reliable source was found for that cell.
    """
    return [dict(row) for row in _read(_PENALTIES)]


def get_uninsured_penalties(query: str) -> Optional[Dict[str, Any]]:
    """Penalties for driving without insurance in one state."""
    return _find(_read(_PENALTIES), query)


def load_rating_factor_rules() -> List[Dict[str, Any]]:
    """Which non-driving rating factors each state restricts (51 rows).

    Credit score, gender, age, marital status, education and occupation, ZIP code and
    homeownership, with the legal citations and source links for each state.
    """
    return [dict(row) for row in _read(_RATING)]


def get_rating_factor_rules(query: str) -> Optional[Dict[str, Any]]:
    """Non-driving rating factor rules for one state."""
    return _find(_read(_RATING), query)


def load_new_resident_deadlines() -> List[Dict[str, Any]]:
    """License and registration deadlines for new residents of each state and D.C. (51 rows).

    A deadline of 0 days means the state gives no grace period. None means the state
    does not publish a number. Each row has the rule and the official source it came from.
    """
    return [dict(row) for row in _read(_NEW_RESIDENT)["rows"]]


def get_new_resident_deadlines(query: str) -> Optional[Dict[str, Any]]:
    """How long a new resident of one state has to get a local license and register a car."""
    return _find(_read(_NEW_RESIDENT)["rows"], query)


def get_minimums(query: str) -> Optional[Dict[str, Any]]:
    """Look up one state by two-letter abbreviation or full name. Not case sensitive."""
    return _find(_read(_MINIMUMS)["states"], query)


def get_fault_system(query: str) -> Optional[Dict[str, Any]]:
    """Fault system and filing type for one state."""
    return _find(_read(_FAULT)["records"], query)


def get_last_changed(query: str) -> Optional[Dict[str, Any]]:
    """When one state last changed its minimum liability limits, with the law and source."""
    return _find(_read(_CHANGED)["states"], query)


def get_pd_vs_car_price(query: str) -> Optional[Dict[str, Any]]:
    """One state's property damage minimum next to the average new-vehicle price."""
    return _find(_read(_PD_PRICE)["states"], query)


def get_laws_2027(query: str) -> List[Dict[str, Any]]:
    """Car insurance laws taking effect in 2027 in one state. An empty list when there are none."""
    k = _key(query)
    if not k:
        return []
    return [
        dict(row)
        for row in _read(_LAWS_2027)["laws"]
        if _key(row.get("abbreviation")) == k or _key(row.get("state")) == k
    ]


def get_state(query: str) -> Optional[Dict[str, Any]]:
    """Everything the dataset has on one state, merged into a single dict."""
    row = get_minimums(query)
    if row is None:
        return None
    fault = get_fault_system(query)
    if fault:
        row["fault_system"] = fault["fault_system"]
        row["sr22_filing_type"] = fault["sr22_filing_type"]
        row["uses_fr44"] = fault["uses_fr44"]
        row["filing_notes"] = fault["notes"]
    return row


def metadata() -> Dict[str, Any]:
    """Version, date last checked, publisher, DOI and disclaimer."""
    raw = _read(_MINIMUMS)
    return {
        "version": __version__,
        "last_verified": raw["last_verified"],
        "publisher": raw["publisher"],
        "homepage": HOMEPAGE,
        "doi": DOI,
        "disclaimer": raw["disclaimer"],
    }
