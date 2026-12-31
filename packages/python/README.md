# us-auto-insurance-data

2026 minimum car insurance requirements for all 50 U.S. states and Washington, D.C., ready to use from Python. Every state's liability minimum comes with a link to the official state source it was checked against.

Published by [Insurance Panda](https://www.insurancepanda.com/). The plain-English version of this data is the [state-by-state car insurance requirements guide](https://www.insurancepanda.com/4662/state-by-state-auto-insurance-requirements/).

## Install

```
pip install us-auto-insurance-data
```

No dependencies. Python 3.9 or newer.

## Use

```python
import us_auto_insurance_data as insurance

texas = insurance.get_state("TX")
print(texas["liability_shorthand"])           # 30/60/25
print(texas["bodily_injury_per_person_usd"])  # 30000
print(texas["official_source_url"])           # the Texas page the limit was checked against

# All 51 jurisdictions
for row in insurance.load_minimums():
    print(row["abbreviation"], row["liability_shorthand"])
```

When the limits last changed:

```python
wa = insurance.get_last_changed("WA")
print(wa["in_force_since"])  # 1980-09-01
print(wa["law"])             # Laws 1980, ch. 117
print(wa["confidence"])      # official
```

`confidence` is `official`, `inferred`, `secondary` or `bracket`. A `bracket` row has a range in `year_earliest` and `year_latest` because the exact year is not confirmed.

Laws that start in 2027:

```python
for law in insurance.get_laws_2027("TN"):
    print(law["effective_date"], law["topic"])
# 2027-01-01 Delivery app drivers
# 2027-07-01 Driving without insurance
```

With pandas:

```python
import pandas as pd
import us_auto_insurance_data as insurance

with insurance.data_path("state_minimums_2026.csv").open(encoding="utf-8") as f:
    df = pd.read_csv(f)
```

## What you get

| Function | What it returns |
| --- | --- |
| `load_minimums()` | 51 dicts of minimum requirements |
| `load_fault_systems()` | 51 dicts: at-fault or no-fault, and the SR-22 or FR-44 filing type |
| `load_last_changed()` | 51 dicts: when each state last changed its minimum liability limits, with the law and a source link |
| `get_state(query)` | One state with both sets of fields merged |
| `get_minimums(query)` | One row of minimum requirements |
| `get_fault_system(query)` | One row of fault system and filing type |
| `get_last_changed(query)` | One row of the last-changed table |
| `load_pd_vs_car_price()` | 51 dicts: each state's property damage minimum next to the average new-vehicle price |
| `get_pd_vs_car_price(query)` | One row of that table |
| `load_laws_2027()` | State car insurance laws taking effect in 2027, with the law and a source link |
| `get_laws_2027(query)` | The 2027 laws for one state, as a list (empty when there are none) |
| `load_uninsured_penalties()` | Penalties for driving without insurance in each state: fines, jail, suspensions, SR-22 rules, statute and source link (51 rows) |
| `get_uninsured_penalties(query)` | The penalties row for one state |
| `load_rating_factor_rules()` | Which non-driving rating factors each state restricts: credit score, gender, age, marital status, education and occupation, ZIP code, homeownership (51 rows). Corrected in 2026.11.0: the tier column is gone, and `none_found` replaces `allowed` |
| `get_rating_factor_rules(query)` | The rating factor row for one state |
| `load_new_resident_deadlines()` | License and registration deadlines for new residents, 51 rows (0 = no grace period, None = not stated) |
| `get_new_resident_deadlines(query)` | The new-resident deadlines row for one state |
| `metadata()` | Version, the date the limits were last checked, publisher, DOI and disclaimer |
| `data_path(filename)` | A path to one of the bundled JSON or CSV files |

`query` is a two-letter abbreviation or a full state name. It is not case sensitive. Lookups return `None` when nothing matches.

Fields in each minimums row:

| Field | Example |
| --- | --- |
| `state` | `"Texas"` |
| `abbreviation` | `"TX"` |
| `mandatory_insurance` | `True` |
| `liability_shorthand` | `"30/60/25"` |
| `bodily_injury_per_person_usd` | `30000` |
| `bodily_injury_per_accident_usd` | `60000` |
| `property_damage_per_accident_usd` | `25000` |
| `additional_requirements` | Other required coverage, such as PIP or uninsured motorist |
| `notes` | Anything unusual about the state |
| `official_source`, `official_source_url` | The state agency or statute behind the liability limit |

## Reading the numbers

- `30/60/25` means $30,000 of bodily injury coverage per person, $60,000 per accident and $25,000 of property damage coverage.
- Florida does not require bodily injury liability for most drivers, so its bodily injury fields are `0`.
- New Hampshire does not make most drivers buy insurance. Its limits apply when a policy is bought, and `mandatory_insurance` is `False`.
- The limits were last checked against official state sources on December 2, 2026. Laws change. Confirm with the state source before you rely on a number.

## Source and citation

The data lives at [github.com/insurance-panda/us-auto-insurance-data](https://github.com/insurance-panda/us-auto-insurance-data) and is archived on Zenodo: [doi.org/10.5281/zenodo.24434169](https://doi.org/10.5281/zenodo.24434169).

## License

MIT. Insurance Panda is a comparison and education site. It is not an insurance company. This package is general information and is not legal or insurance advice.
