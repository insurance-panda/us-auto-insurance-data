# us-auto-insurance-data

2026 minimum car insurance requirements for all 50 U.S. states and Washington, D.C., as plain JSON you can use in code. Every state's liability minimum comes with a link to the official state source it was checked against.

Published by [Insurance Panda](https://www.insurancepanda.com/). The plain-English version of this data is the [state-by-state car insurance requirements guide](https://www.insurancepanda.com/4662/state-by-state-auto-insurance-requirements/).

## Install

```
npm install us-auto-insurance-data
```

## Use

```js
const insurance = require('us-auto-insurance-data');

const texas = insurance.getState('TX');
console.log(texas.liability_shorthand);          // "30/60/25"
console.log(texas.bodily_injury_per_person_usd); // 30000
console.log(texas.official_source_url);          // the Texas page the limit was checked against

// All 51 jurisdictions
for (const row of insurance.states) {
  console.log(row.abbreviation, row.liability_shorthand);
}
```

`import insurance from 'us-auto-insurance-data'` works too, and TypeScript types are included.

## What you get

| Export | What it is |
| --- | --- |
| `states` | 51 rows of minimum requirements |
| `faultSystems` | 51 rows: at-fault or no-fault, and the SR-22 or FR-44 filing type |
| `lastChanged` | 51 rows: when each state last changed its minimum liability limits, with the law and a source link |
| `getState(query)` | One state with both sets of fields merged |
| `getMinimums(query)` | One row from `states` |
| `getFaultSystem(query)` | One row from `faultSystems` |
| `getLastChanged(query)` | One row from `lastChanged` |
| `propertyDamageVsCarPrice` | 51 rows: each state's property damage minimum next to the average new-vehicle price |
| `getPropertyDamageVsCarPrice(query)` | One row from `propertyDamageVsCarPrice` |
| `referencePrices` | The prices that comparison uses, with the month and source for each |
| `laws2027` | State car insurance laws taking effect in 2027, with the law and a source link |
| `getLaws2027(query)` | The 2027 laws for one state, as an array (empty when there are none) |
| `uninsuredPenalties` | Penalties for driving without insurance in each state: fines, jail, suspensions, SR-22 rules, statute and source link (51 rows) |
| `getUninsuredPenalties(query)` | The penalties row for one state |
| `ratingFactorRules` | Which non-driving rating factors each state restricts: credit score, gender, age, marital status, education and occupation, ZIP code, homeownership (51 rows). Corrected in 2026.11.0: the tier column is gone, and `none_found` replaces `allowed` |
| `getRatingFactorRules(query)` | The rating factor row for one state |
| `newResidentDeadlines` | License and registration deadlines for new residents, 51 rows (0 = no grace period, null = not stated) |
| `getNewResidentDeadlines(query)` | The new-resident deadlines row for one state |
| `version`, `lastVerified`, `doi` | Dataset version, the date the limits were last checked, and the Zenodo DOI |

`query` is a two-letter abbreviation or a full state name. It is not case sensitive. Lookups return `null` when nothing matches.

Fields in each `states` row:

| Field | Example |
| --- | --- |
| `state` | `"Texas"` |
| `abbreviation` | `"TX"` |
| `mandatory_insurance` | `true` |
| `liability_shorthand` | `"30/60/25"` |
| `bodily_injury_per_person_usd` | `30000` |
| `bodily_injury_per_accident_usd` | `60000` |
| `property_damage_per_accident_usd` | `25000` |
| `additional_requirements` | Other required coverage, such as PIP or uninsured motorist |
| `notes` | Anything unusual about the state |
| `official_source`, `official_source_url` | The state agency or statute behind the liability limit |

When the limits last changed:

```js
const wa = insurance.getLastChanged('WA');
console.log(wa.in_force_since); // "1980-09-01"
console.log(wa.law);            // "Laws 1980, ch. 117"
console.log(wa.confidence);     // "official"
```

`confidence` is `official`, `inferred`, `secondary` or `bracket`. A `bracket` row has a range in `year_earliest` and `year_latest` because the exact year is not confirmed.

Laws that start in 2027:

```js
for (const law of insurance.getLaws2027('TN')) {
  console.log(law.effective_date, law.topic); // "2027-01-01" "Delivery app drivers", then "2027-07-01" "Driving without insurance"
}
```

The raw files ship in the package as well:

```js
const raw = require('us-auto-insurance-data/data/state_minimums_2026.json');
```

CSV copies sit next to the JSON files in `data/`.

## Reading the numbers

- `30/60/25` means $30,000 of bodily injury coverage per person, $60,000 per accident and $25,000 of property damage coverage.
- Florida does not require bodily injury liability for most drivers, so its bodily injury fields are `0`.
- New Hampshire does not make most drivers buy insurance. Its limits apply when a policy is bought, and `mandatory_insurance` is `false`.
- The limits were last checked against official state sources on December 2, 2026. Laws change. Confirm with the state source before you rely on a number.

## Source and citation

The data lives at [github.com/insurance-panda/us-auto-insurance-data](https://github.com/insurance-panda/us-auto-insurance-data) and is archived on Zenodo: [doi.org/10.5281/zenodo.24434169](https://doi.org/10.5281/zenodo.24434169).

## License

MIT. Insurance Panda is a comparison and education site. It is not an insurance company. This package is general information and is not legal or insurance advice.
