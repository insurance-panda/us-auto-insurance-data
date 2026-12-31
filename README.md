# US Auto Insurance Open Datasets (2026)

Open, machine-readable datasets of **2026 statutory minimum auto insurance liability requirements**, **at-fault vs. no-fault rules**, and **SR-22 / FR-44 filing requirements** across all **50 US states and Washington, D.C.**, maintained by [Insurance Panda](https://www.insurancepanda.com/).

All of Insurance Panda's datasets and research, with download links and citations, are listed at **[insurancepanda.com/data](https://www.insurancepanda.com/data/)**.

> **Disclosure:** Insurance Panda is an independent auto insurance comparison and driver education service—not an insurance company, licensed agency, or underwriter. These datasets are provided for informational, journalistic, and research use only; always confirm current statutory rules with your state's Department of Insurance or a licensed agent.

## Files Included

| File | Format | Description |
| --- | --- | --- |
| [`data/state_minimums_2026.csv`](data/state_minimums_2026.csv) | CSV | 2026 statutory liability minimums, PIP, and UM/UIM across all 50 states + D.C. (51 rows), with an official state source link per row. |
| [`data/state_minimums_2026.json`](data/state_minimums_2026.json) | JSON | Structured JSON version of the 2026 state minimums dataset. |
| [`data/state_minimums_2026.md`](data/state_minimums_2026.md) | Markdown | Human-readable 51-jurisdiction minimums table. |
| [`data/no_fault_and_sr22_2026.csv`](data/no_fault_and_sr22_2026.csv) | CSV | At-fault vs. pure/choice no-fault classification and SR-22 / FR-44 filing status (51 rows). |
| [`data/no_fault_and_sr22_2026.json`](data/no_fault_and_sr22_2026.json) | JSON | Structured JSON version of the fault-system and SR-22/FR-44 dataset. |
| [`data/no_fault_and_sr22_2026.md`](data/no_fault_and_sr22_2026.md) | Markdown | Human-readable fault-system and SR-22/FR-44 reference table. |
| [`data/summary_2026.md`](data/summary_2026.md) | Markdown | Summary breakdowns (2025–2026 limit increases, highest/lowest minimums, PIP & UM/UIM states). |
| [`data/minimum_limits_last_changed_2026.csv`](data/minimum_limits_last_changed_2026.csv) | CSV | When each state last changed its minimum liability limits: effective date, previous limits, the law that changed them, a source link per row, and what the limits would be if they had kept up with inflation (51 rows). |
| [`data/minimum_limits_last_changed_2026.json`](data/minimum_limits_last_changed_2026.json) | JSON | Structured JSON version of the same table. |
| [`data/minimum_limits_last_changed_2026.md`](data/minimum_limits_last_changed_2026.md) | Markdown | Findings, method and the full table with source links. |
| [`data/us-minimum-car-insurance-limits-last-changed-2026.png`](data/us-minimum-car-insurance-limits-last-changed-2026.png) | PNG, [SVG](data/us-minimum-car-insurance-limits-last-changed-2026.svg) | Map of the year each state's current minimum took effect (CC BY 4.0). |
| [`data/property_damage_minimum_vs_new_car_price_2026.csv`](data/property_damage_minimum_vs_new_car_price_2026.csv) | CSV | Each state's minimum property damage liability coverage next to the average new-vehicle price ($51,109, Kelley Blue Book, October 2026): the share it covers, the shortfall, and whether it covers the average used listing price (51 rows). |
| [`data/property_damage_minimum_vs_new_car_price_2026.json`](data/property_damage_minimum_vs_new_car_price_2026.json) | JSON | Structured JSON version of the same table, with the reference prices and their sources. |
| [`data/property_damage_minimum_vs_new_car_price_2026.md`](data/property_damage_minimum_vs_new_car_price_2026.md) | Markdown | Findings, notes, sources and the full table. |
| [`data/us-minimum-property-damage-coverage-vs-new-car-price-2026.png`](data/us-minimum-property-damage-coverage-vs-new-car-price-2026.png) | PNG, [SVG](data/us-minimum-property-damage-coverage-vs-new-car-price-2026.svg) | Map of each state's minimum property damage coverage (CC BY 4.0). |
| [`data/car_insurance_laws_effective_2027.csv`](data/car_insurance_laws_effective_2027.csv) | CSV | State car insurance laws taking effect in 2027: the date, what changes, the law and a link to the official text for each one. |
| [`data/car_insurance_laws_effective_2027.json`](data/car_insurance_laws_effective_2027.json) | JSON | Structured JSON version, plus laws that took effect in late 2026 and the 2026 bills to raise minimums that did not pass. |
| [`data/car_insurance_laws_effective_2027.md`](data/car_insurance_laws_effective_2027.md) | Markdown | Findings, method and the full tables with source links. |
| [`data/us_auto_insurance_rating_factor_restrictions_2026.csv`](data/us_auto_insurance_rating_factor_restrictions_2026.csv) | CSV | How each state limits seven non-driving rating factors (credit, sex, age, marital status, education/occupation, ZIP code, homeownership): banned, restricted, support required or none found, with the citation, source links and notes (51 rows, CC BY 4.0). Version 2 corrects Version 1; see the [changelog](#changelog). Companion data for the working paper at [doi.org/10.5281/zenodo.25201232](https://doi.org/10.5281/zenodo.25201232) (SSRN: [doi.org/10.2139/ssrn.7818718](https://doi.org/10.2139/ssrn.7818718)). Version 1 is on [Mendeley Data](https://doi.org/10.17632/36wmv3vdmz.1). |
| [`data/us_auto_insurance_rating_factor_restrictions_2026.json`](data/us_auto_insurance_rating_factor_restrictions_2026.json) | JSON | Structured JSON version of the same table. |
| [`data/us_auto_insurance_rating_factor_restrictions_2026.md`](data/us_auto_insurance_rating_factor_restrictions_2026.md) | Markdown | Findings, codes, limits and the full table for all 51 jurisdictions. |
| [`data/uninsured_driving_penalties_2026.csv`](data/uninsured_driving_penalties_2026.csv) | CSV | Penalties for driving without insurance in every state and D.C.: first and repeat fines, jail, license and registration suspension, reinstatement fees, SR-22 requirement and length, electronic verification, the governing statute and a source link per row (51 rows, CC BY 4.0). Also on Zenodo at [doi.org/10.5281/zenodo.25302227](https://doi.org/10.5281/zenodo.25302227) on [Kaggle](https://www.kaggle.com/datasets/jamesshaffer/penalties-for-driving-uninsured-by-state-2026) and on [figshare](https://doi.org/10.6084/m9.figshare.35347597.v1). |
| [`data/uninsured_driving_penalties_2026.json`](data/uninsured_driving_penalties_2026.json) | JSON | Structured JSON version of the same table. |
| [`data/uninsured_driving_penalties_2026.md`](data/uninsured_driving_penalties_2026.md) | Markdown | Findings, method, column guide and a readable table with statute links. |
| [`data/new_resident_license_registration_deadlines_2026.csv`](data/new_resident_license_registration_deadlines_2026.csv) | CSV | How long a new resident has to get an in-state driver license and register a vehicle in every state and D.C., with the rule in the state's words, what the state says about insurance, and a source link per row (51 rows, CC BY 4.0). Also on Zenodo at [doi.org/10.5281/zenodo.25467797](https://doi.org/10.5281/zenodo.25467797) on [Kaggle](https://www.kaggle.com/datasets/jamesshaffer/new-resident-license-and-car-registration-deadlines) and on [figshare](https://doi.org/10.6084/m9.figshare.35445319.v1), with an [interactive map](https://datawrapper.dwcdn.net/Ee3Ju/1/). |
| [`data/new_resident_license_registration_deadlines_2026.json`](data/new_resident_license_registration_deadlines_2026.json) | JSON | Structured JSON version of the same table. |
| [`data/new_resident_license_registration_deadlines_2026.md`](data/new_resident_license_registration_deadlines_2026.md) | Markdown | Findings, method, column guide and a readable table with source links. |
| [`datapackage.json`](datapackage.json) | JSON | Frictionless Data Package schema descriptor. |
| [`classroom/`](classroom/) | PDF | Three classroom worksheets with answer keys, in English and Spanish, built on this dataset (CC BY 4.0). |
| [`handouts/`](handouts/) | PDF | One-page handouts for all 50 states and D.C.: what car insurance each one requires, in plain English (CC BY 4.0). |
| [`library-program/`](library-program/) | PPTX, PDF | Car Insurance 101, a 30-minute program for public libraries: slides with a presenter script and a two-page presenter guide (CC BY 4.0). |

## Install as a Package

The same data is published on npm, PyPI and as a Go module, so you can load it in code without downloading files:

```
npm install us-auto-insurance-data
pip install us-auto-insurance-data
go get github.com/insurance-panda/us-auto-insurance-data
```

- **npm:** [us-auto-insurance-data](https://www.npmjs.com/package/us-auto-insurance-data)
- **PyPI:** [us-auto-insurance-data](https://pypi.org/project/us-auto-insurance-data/)
- **Go:** [pkg.go.dev/github.com/insurance-panda/us-auto-insurance-data](https://pkg.go.dev/github.com/insurance-panda/us-auto-insurance-data)

The npm and PyPI packages carry the same version number as the dataset. Their source is in [`packages/`](packages/). The Go package lives at the root of this repository and embeds the JSON files from [`data/`](data/):

```go
import usautoinsurance "github.com/insurance-panda/us-auto-insurance-data"

r, ok := usautoinsurance.NewResidentDeadlines("TX")
if ok {
    days, _ := r.Int("registration_deadline_days") // 30
    fmt.Println(r.String("state"), days)
}
```

## 2026 Highlights

- **51 jurisdictions covered:** All 50 US states plus Washington, D.C.
- **No-fault vs. at-fault:** 12 no-fault states (9 pure no-fault + 3 choice no-fault: KY, NJ, PA) and 39 at-fault/tort jurisdictions.
- **SR-22 & FR-44 rules:** 8 states do not use SR-22 certificates (DE, KY, MN, NM, NY, NC, OK, PA); only Florida and Virginia use FR-44 filings for DUI/major convictions.
- **Notable 2025–2026 statutory limit increases:** California (`30/60/15`), Hawaii (`40/80/20`), Massachusetts (`25/50/30`), New Jersey (`35/70/25`), North Carolina (`50/100/50`), Utah (`30/65/25`), and Virginia (`50/100/25`).

- **How old the minimums are:** 11 states have not changed their minimum liability limits in 40 years or more. Washington's `25/50/10` dates to September 1980, and Pennsylvania's `15/30/5` to 1984 at the latest. See [`minimum_limits_last_changed_2026.md`](data/minimum_limits_last_changed_2026.md).
- **What the minimum won't cover:** No state's minimum property damage coverage would pay for an average new vehicle ($51,109 in October 2026, per Kelley Blue Book). North Carolina's `$50,000` comes closest, and 49 of the 51 minimums are less than half that price. See [`property_damage_minimum_vs_new_car_price_2026.md`](data/property_damage_minimum_vs_new_car_price_2026.md).
- **What happens without insurance:** Jail is possible in 24 of the 51 jurisdictions, and 23 require an SR-22 or similar filing after the offense. Delaware has the highest minimum first-offense fine ($1,500); Florida and Ohio set no court fine and rely on suspensions and fees. See [`uninsured_driving_penalties_2026.md`](data/uninsured_driving_penalties_2026.md).
- **Moving to a new state:** 30 days is the most common deadline to get a license and register a car, but 11 states want the car registered before the license is due, and Massachusetts and Michigan state no grace period for either step. Wyoming gives a year for the license. See [`new_resident_license_registration_deadlines_2026.md`](data/new_resident_license_registration_deadlines_2026.md).

- **What changes in 2027:** No state raises its minimum liability limits on January 1, 2027. The only increase on the calendar is Washington, D.C. (`50/100/20` on October 1). Eight states have other car insurance laws starting January 1. See [`car_insurance_laws_effective_2027.md`](data/car_insurance_laws_effective_2027.md).

![Map: the year each state last changed its minimum car insurance liability limits](data/us-minimum-car-insurance-limits-last-changed-2026.png)

![Map: each state's minimum property damage coverage compared with the average new-vehicle price](data/us-minimum-property-damage-coverage-vs-new-car-price-2026.png)

Compiled by [Insurance Panda](https://www.insurancepanda.com/). For a plain-English guide to each state's rules, see the [Insurance Panda state guides](https://www.insurancepanda.com/state-guide/). To compare car insurance quotes, visit [insurancepanda.com/car-insurance-comparison](https://www.insurancepanda.com/car-insurance-comparison/).

## Cite This Dataset

Every release is archived on Zenodo. This DOI always opens the newest version: [doi.org/10.5281/zenodo.24434169](https://doi.org/10.5281/zenodo.24434169)

```
Shaffer, J. (2026). 2026 United States Statutory Auto Insurance Minimums, Fault Systems, and SR-22/FR-44 Requirements (Version 2026.7.0) [Data set]. Insurance Panda. Zenodo. https://doi.org/10.5281/zenodo.24434169
```

GitHub's "Cite this repository" button gives the same citation in APA and BibTeX, from [`CITATION.cff`](CITATION.cff).

Related records on Zenodo and SSRN:

- **Working paper:** How Old Are State Minimum Auto Liability Limits? ([doi.org/10.5281/zenodo.24945710](https://doi.org/10.5281/zenodo.24945710)), built on `minimum_limits_last_changed_2026`. Also on SSRN: [doi.org/10.2139/ssrn.7786378](https://doi.org/10.2139/ssrn.7786378).
- **Working paper:** Non-driving Rating Factor Restrictions in U.S. Private Passenger Automobile Insurance ([doi.org/10.5281/zenodo.25201232](https://doi.org/10.5281/zenodo.25201232)), built on `us_auto_insurance_rating_factor_restrictions_2026`. Also on SSRN: [doi.org/10.2139/ssrn.7818718](https://doi.org/10.2139/ssrn.7818718).
- **State handouts:** all 51 one-page handouts as PDFs ([doi.org/10.5281/zenodo.24766184](https://doi.org/10.5281/zenodo.24766184)).
- **Classroom worksheets:** English and Spanish, with answer keys ([doi.org/10.5281/zenodo.24759590](https://doi.org/10.5281/zenodo.24759590)).

Author: James Shaffer, Insurance Panda ([ORCID 0009-0001-7903-6449](https://orcid.org/0009-0001-7903-6449)).

## Also Available On

- **Kaggle dataset:** [US Auto Insurance Minimums, No-Fault and SR-22 Rules](https://www.kaggle.com/datasets/jamesshaffer/us-auto-insurance-minimums-no-fault-and-sr-22-rules)
- **Kaggle notebook:** [How old are your state's car insurance minimums?](https://www.kaggle.com/code/jamesshaffer/how-old-are-your-state-s-car-insurance-minimums)
- **Kaggle notebook:** [What happens if you drive without insurance?](https://www.kaggle.com/code/jamesshaffer/what-happens-if-you-drive-without-insurance)
- **DEV write-up of the penalties dataset:** [What Each State Does When You Drive Without Insurance](https://dev.to/insurancepanda/what-each-state-does-when-you-drive-without-insurance-a-statute-checked-open-dataset-2026-3fml)
- **Hugging Face map:** [Car insurance minimums by state](https://huggingface.co/spaces/insurancepanda/car-insurance-minimums-by-state)
- **Coverage estimator:** [insurance-panda.github.io/auto-coverage-estimator](https://insurance-panda.github.io/auto-coverage-estimator/)

## Changelog

- **December 31, 2026 (correction):** Version 2 of `us_auto_insurance_rating_factor_restrictions_2026` (CSV, JSON and Markdown). Version 1 said 40 jurisdictions allowed all seven factors. That was wrong: 37 of them have a specific rule on at least one factor, mostly on credit. The `restrictiveness_tier` column and the `allowed` code are gone. Each factor is now coded on its own, `none_found` replaces `allowed`, and new columns give the type of credit rule, separate citations and source links. New York Insurance Law § 2341 (in effect since November 23, 2026) is added, homeownership in California is now `banned`, and credit in Michigan is now `restricted`.
- **Packages 2026.11.0 and Go module v1.1.0 (December 31, 2026):** Carry the corrected rating factor table. The function names are the same. Code that reads `restrictiveness_tier` or checks for `allowed` needs an update.
- **Packages 2026.10.1 (December 23, 2026):** Data update. The packages now carry the 15-row `car_insurance_laws_effective_2027` table (Virginia SB 594 added, Kentucky corrected) and the corrected Arizona row in `new_resident_license_registration_deadlines_2026`. No API changes.
- **December 23, 2026 (addition):** Added Virginia SB 594 (2026 Acts of Assembly, Chapter 898; Va. Code § 38.2-2235) to `car_insurance_laws_effective_2027`, now 15 rows. An insurer may not add a person to a car policy based only on outside data without 45 days' notice. It applies to policies entered into, amended or renewed on or after January 1, 2027.
- **December 23, 2026:** Added [`library-program/`](library-program/): Car Insurance 101, a 30-minute program kit for public libraries (slides with speaker notes, presenter guide).
- **December 22, 2026 (correction):** Kentucky row in `car_insurance_laws_effective_2027`: the 14-day window to show proof has been in effect since June 27, 2025. It was listed as a January 1, 2027 change.
- **December 22, 2026:** Updated `car_insurance_laws_effective_2027` to 14 rows. Added Louisiana's rate transparency report (Act 428 of 2025), Kentucky's online insurance verification (HB 390) and Hawaii's rule on explaining renewal increases (HB 2282). Georgia's HB 1344 is now described from the signed bill and includes the higher lapse and restoration fees.
- **December 21, 2026:** Added a two-page handout for military PCS moves and Spanish versions of the state handouts for Arizona, California, Florida, New York, New Mexico and Texas to [`handouts/`](handouts/).
- **Go module v1.0.0 (December 21, 2026):** The data is now a Go package (`go get github.com/insurance-panda/us-auto-insurance-data`), with lookups for every table, including `NewResidentDeadlines`.
- **Packages 2026.10.0 (December 21, 2026):** The npm and PyPI packages now include `new_resident_license_registration_deadlines_2026` (`getNewResidentDeadlines` / `get_new_resident_deadlines`). Also added a two-page moving handout in English and Spanish to [`handouts/`](handouts/).
- **December 20, 2026:** Added `new_resident_license_registration_deadlines_2026` (CSV, JSON and Markdown): how long a new resident has to get a license and register a vehicle in all 50 states and D.C., with a source link for every row. Also added a one-page handout for international students, in English and Chinese, to [`handouts/`](handouts/).
- **December 16, 2026:** Added `uninsured_driving_penalties_2026` (CSV, JSON and Markdown): penalties for driving without insurance in all 50 states and D.C., with the governing statute and a source link for every row.
- **Packages 2026.9.0 (December 16, 2026):** The npm and PyPI packages now include `us_auto_insurance_rating_factor_restrictions_2026` (`getRatingFactorRules` / `get_rating_factor_rules`).
- **Packages 2026.8.0 (December 16, 2026):** The npm and PyPI packages now include `uninsured_driving_penalties_2026` (`getUninsuredPenalties` / `get_uninsured_penalties`).
- **2026.7.0 (December 7, 2026):** Added `car_insurance_laws_effective_2027` (CSV, JSON and Markdown): state car insurance laws taking effect in 2027, each with the law and a link to the official text. The npm and PyPI packages now include it (`laws2027` / `load_laws_2027()`) along with the property damage vs. new car price table (`propertyDamageVsCarPrice` / `load_pd_vs_car_price()`).
- **December 5, 2026:** Added `property_damage_minimum_vs_new_car_price_2026` (CSV, JSON, Markdown and a map): each state's minimum property damage coverage compared with the average new-vehicle price. It was first included in release 2026.7.0.
- **2026.6.0 (December 4, 2026):** Added `minimum_limits_last_changed_2026` (CSV, JSON, Markdown and a map): when each state last changed its minimum liability limits, with the law and a source link for every row. The npm and PyPI packages include it from this version (`lastChanged` / `load_last_changed()`).
- **December 3, 2026:** Published the dataset as packages on npm and PyPI (`us-auto-insurance-data`, version 2026.5.1, same data).
- **2026.5.1 (December 2, 2026):** Corrected the `additional_requirements` column for Illinois, Kansas, Kentucky, Maine, Maryland, Michigan, Missouri, New Jersey, New York, North Carolina and Virginia after checking each against official state sources. Added state handouts and Spanish worksheets.
- **2026.5.0 (December 2, 2026):** Added `official_source` and `official_source_url` columns.

## Sources & Companion Repositories

- **Official State Sources:** Every row in `state_minimums_2026` has an `official_source` and `official_source_url` column pointing to the state DMV, insurance department or statute that states that liability minimum. All 51 links were checked on December 2, 2026.
- **Starting Reference:** [Insure.com — Minimum Car Insurance Coverage Levels by State (Updated Oct 2026)](https://www.insure.com/car-insurance/minimum-coverage-levels.html)
- **No-Fault & SR-22 References:** [Liberty Mutual](https://www.libertymutual.com/insurance-resources/auto/what-are-no-fault-insurance-states), [Triple-I](https://www.iii.org/article/background-on-no-fault-auto-insurance), [InsurTool](https://insurtool.com/guides/sr-22-fr-44-by-state/), [Virginia DMV](https://www.dmv.virginia.gov/businesses/insurance/certifications), and [Texas DPS](https://www.dps.texas.gov/section/driver-license/financial-responsibility-insurance-certificate-sr-22)
- **MCP Server:** [`insurance-panda/auto-insurance-mcp`](https://github.com/insurance-panda/auto-insurance-mcp)
- **Agent Skills:** [`insurance-panda/skills`](https://github.com/insurance-panda/skills)

## License

MIT License — see [`LICENSE`](LICENSE) for details.
