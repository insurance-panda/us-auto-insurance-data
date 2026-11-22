# US Auto Insurance Minimum Coverage Dataset (2026)

Open, machine-readable dataset of statutory minimum auto insurance liability requirements across all **50 US states and Washington, D.C.** for 2026, maintained by [Insurance Panda](https://www.insurancepanda.com/).

> **Disclosure:** Insurance Panda is an independent auto insurance comparison and driver education service—not an insurance company, licensed agency, or underwriter. This dataset is provided for informational, journalistic, and research use only; always confirm current statutory rules with your state's Department of Insurance or a licensed agent.

## Files Included

| File | Format | Description |
| --- | --- | --- |
| [`data/state_minimums_2026.csv`](data/state_minimums_2026.csv) | CSV | Flat table of all 50 US states + Washington, D.C. (51 rows). |
| [`data/state_minimums_2026.json`](data/state_minimums_2026.json) | JSON | Structured JSON dataset with metadata and per-jurisdiction records. |
| [`data/state_minimums_2026.md`](data/state_minimums_2026.md) | Markdown | Human-readable reference table ready for quick lookup. |
| [`data/summary_2026.md`](data/summary_2026.md) | Markdown | Summary breakdowns (2025–2026 limit increases, highest/lowest minimums, PIP & UM/UIM states). |
| [`datapackage.json`](datapackage.json) | JSON | Frictionless Data Package schema descriptor. |

## 2026 Highlights

- **51 jurisdictions covered:** All 50 US states plus Washington, D.C.
- **50 mandatory / 1 conditional:** New Hampshire is the only US state that does not require drivers to carry auto insurance provided financial responsibility requirements are met.
- **Highest overall minimum:** North Carolina (`50/100/50`) following its July 1, 2025 statutory increase.
- **Lowest property damage minimum:** Pennsylvania (`15/30/5`).
- **Notable 2025–2026 statutory limit increases:** California (`30/60/15`), Massachusetts (`25/50/30`), New Jersey (`35/70/25`), North Carolina (`50/100/50`), Utah (`30/65/25`), and Virginia (`50/100/25`).

## Schema (`data/state_minimums_2026.csv`)

| Column | Type | Description |
| --- | --- | --- |
| `state` | string | Full state or district name. |
| `abbreviation` | string | Two-letter USPS postal code. |
| `mandatory_insurance` | boolean | Whether auto liability insurance is legally required for standard registration. |
| `liability_shorthand` | string | Standard split-limit notation (`BI per person / BI per accident / PD per accident` in thousands). |
| `bodily_injury_per_person_usd` | integer | Minimum bodily injury liability per person (USD). |
| `bodily_injury_per_accident_usd` | integer | Minimum bodily injury liability per accident (USD). |
| `property_damage_per_accident_usd` | integer | Minimum property damage liability per accident (USD). |
| `additional_requirements` | string | Required PIP, MedPay, UM/UIM, or Property Protection add-ons. |
| `notes` | string | Statutory update dates or special state notes. |
| `compare_url` | string | Link to [Insurance Panda Car Insurance Comparison](https://www.insurancepanda.com/car-insurance-comparison/). |

## Sources & Companion Repositories

- **Primary Statutory Reference:** [Insure.com — Minimum Car Insurance Coverage Levels by State (Updated Oct 2026)](https://www.insure.com/car-insurance/minimum-coverage-levels.html)
- **MCP Server:** [`insurance-panda/auto-insurance-mcp`](https://github.com/insurance-panda/auto-insurance-mcp)
- **Agent Skills:** [`insurance-panda/skills`](https://github.com/insurance-panda/skills)

## License

MIT License — see [`LICENSE`](LICENSE) for details.
