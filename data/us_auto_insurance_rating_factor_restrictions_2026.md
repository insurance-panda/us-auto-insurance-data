# Non-Driving Rating Factor Restrictions in U.S. Private Passenger Auto Insurance (2026)

Version 2, as of December 31, 2026. 51 jurisdictions (50 states and D.C.), seven rating factors that do not come from the driving record.

**Version 2 corrects Version 1.** Version 1 said 40 jurisdictions allowed all seven factors and sorted states into strict, targeted and standard tiers. That was wrong: 37 of those 40 have a specific rule on at least one factor, mostly on credit. The tiers are gone, and each factor is now coded on its own. If you used Version 1, please switch to this file.

## Findings

- Six states ban at least one factor outright: California, Hawaii, Massachusetts, Michigan, North Carolina and Pennsylvania.
- Three states ban credit (California, Hawaii, Massachusetts). Another 42 limit it by statute or regulation, five of them only when a policy is issued or ended.
- Twelve states with no outright ban still limit how a factor other than credit can affect the price: Connecticut, Delaware, Florida, Illinois, Louisiana, Maine, Maryland, Minnesota, New Jersey, New York, Rhode Island and Texas.
- No binding rule on any of the seven was found in D.C., South Dakota or Wyoming.

## Codes

| Code | Meaning |
|---|---|
| `banned` | The factor may not be used to set rates, apart from narrow exceptions in the notes |
| `restricted` | The factor may be used, but a specific rule limits how |
| `support_required` | Differences based on the factor need actuarial or loss data behind them |
| `guidance_only` | Agency guidance on credit, not a binding limit |
| `allowed_proposed_ban` | Allowed today, with a ban proposed (California, marital status) |
| `none_found` | No specific rule was found. This does not prove that none exists |

`credit_limit_type` says what the credit rule covers: `barred`, `renewal_increases`, `other_rate_limit`, `issue_or_end_policy_only`, `guidance_only` or `none`. In the working paper, `banned` is called "barred" and `restricted` is called "limited".

## Table

A blank cell means no specific rule was found.

| State | Credit | Sex | Age | Marital | Edu/Occ | ZIP | Home | Citation |
|---|---|---|---|---|---|---|---|---|
| Alabama | Other rate limit |  |  |  |  |  |  | Ala. Admin. Code 482-1-127-.06 |
| Alaska | Other rate limit |  |  |  |  |  |  | AS 21.36.460 |
| Arizona | Other rate limit |  |  |  |  |  |  | A.R.S. 20-2110(F) |
| Arkansas | Other rate limit | Support required |  |  |  |  |  | Ark. Code 23-67-405; Rule 19 s. 8 (auto not named) |
| California | Banned | Banned | Banned | Allowed, ban proposed | Restricted | Restricted | Banned | Ins. Code 1861.02; 10 CCR 2632.4, 2632.5; Ins. Code 1861.12 |
| Colorado | Other rate limit | Support required |  | Support required |  |  |  | C.R.S. 10-4-116; C.R.S. 10-3-1104(1)(f) |
| Connecticut | Renewal increases |  |  |  |  | Restricted |  | C.G.S. 38a-686 |
| Delaware | Renewal increases |  | Restricted | Restricted |  |  |  | 18 Del. C. 8304; 18 Del. C. 2503(a)(10), (11) |
| District of Columbia | Guidance only |  |  |  |  |  |  | DISB guidance; Bulletin 15-001-IB |
| Florida | Other rate limit | Support required | Support required | Support required |  | Restricted |  | Fla. Stat. 626.9741; Fla. Stat. 627.0651(8); Fla. Stat. 626.9541(1)(o) |
| Georgia | Other rate limit |  |  |  |  |  |  | O.C.G.A. 33-24-91 |
| Hawaii | Banned | Banned | Banned | Banned |  | Banned |  | HRS 431:10C-207; Commissioner Memorandum 2026-2PC |
| Idaho | Other rate limit |  |  |  |  |  |  | Idaho Code 41-1843 |
| Illinois | Other rate limit |  |  |  |  | Restricted |  | 215 ILCS 157/20; 215 ILCS 5/155.17 |
| Indiana | Other rate limit |  |  |  |  |  |  | IC 27-2-21-16 |
| Iowa | Other rate limit |  |  |  |  |  |  | Iowa Code 515.103 |
| Kansas | Other rate limit |  |  |  |  | Support required |  | K.S.A. 40-5104; K.A.R. 40-3-40 |
| Kentucky | Issuing or ending a policy only |  |  |  |  |  |  | KRS 304.20-040 |
| Louisiana | Other rate limit |  | Restricted |  |  |  |  | La. R.S. 22:1504; La. R.S. 22:1286 |
| Maine | Other rate limit |  | Restricted |  |  |  |  | 24-A M.R.S. 2169-B; 24-A M.R.S. 2916 |
| Maryland | Renewal increases |  |  | Restricted |  | Restricted |  | Md. Code, Ins. 27-501(e-2); Md. Code, Ins. 27-501(e-2)(6); Md. Code, Ins. 11-306, as quoted in MIA (2025) |
| Massachusetts | Banned | Banned | Banned | Banned | Banned |  | Banned | M.G.L. c. 175E s. 4; 211 CMR 79.04(11), (13) |
| Michigan | Other rate limit | Banned |  | Banned | Banned | Banned | Banned | MCL 500.2162; MCL 500.2111(4), (5) |
| Minnesota | Issuing or ending a policy only |  |  | Restricted |  |  | Restricted | Minn. Stat. 72A.20, subd. 36; Minn. Stat. 72A.20, subd. 23 |
| Mississippi | Other rate limit |  |  |  |  |  |  | 19 Miss. Code R. 1-31.06 |
| Missouri | Issuing or ending a policy only |  |  |  |  |  |  | RSMo 375.918 |
| Montana | Other rate limit |  |  |  |  |  |  | MCA 33-18-605 |
| Nebraska | Other rate limit |  |  |  |  |  |  | Neb. Rev. Stat. 44-7705 |
| Nevada | Other rate limit |  |  |  |  |  |  | NRS 686A.680 |
| New Hampshire | Other rate limit |  |  |  |  |  |  | RSA 417:4, VIII(g) |
| New Jersey | Other rate limit |  | Restricted |  |  | Restricted |  | N.J.A.C. 11:3-19A.3(g); N.J.S.A. 17:29A-36, 17:29A-46.2; N.J.A.C. 11:3-16A |
| New Mexico | Other rate limit |  |  |  |  |  |  | NMSA 59A-17A-4 |
| New York | Renewal increases |  |  |  | Restricted | Restricted | Restricted | Ins. Law 2802; Ins. Law 2341 |
| North Carolina | Issuing or ending a policy only | Banned | Banned |  |  |  |  | G.S. 58-36-90; G.S. 58-36-65(l), 58-36-30(d) |
| North Dakota | Other rate limit |  |  |  |  |  |  | N.D.C.C. 26.1-25.1-03 |
| Ohio | Other rate limit |  |  |  |  | Support required |  | O.A.C. 3901-1-55; R.C. 3901.21(CC) |
| Oklahoma | Other rate limit |  |  |  |  |  |  | 36 O.S. 953 |
| Oregon | Renewal increases |  | Support required |  |  |  |  | ORS 746.661; ORS 746.015(3) |
| Pennsylvania |  | Banned |  |  |  |  |  | Hartford Acc. & Indem. Co. v. Ins. Comm., 505 Pa. 571 (1984); Bartholomew v. Foster, 115 Pa. Commw. 430 (1988), affirmed by an equally divided court, 522 Pa. 489 (1989) |
| Rhode Island | Renewal increases |  | Restricted | Restricted |  |  |  | R.I.G.L. 27-9-56; R.I.G.L. 27-9-4(a)(5), (6) |
| South Carolina | Guidance only |  |  |  |  | Support required |  | DOI Bulletin 2002-04; S.C. Code 38-77-122(B) (approved territorial plan) |
| South Dakota | Guidance only |  |  |  |  |  |  | Bulletin 2002-3 (from the NAIC chart) |
| Tennessee | Other rate limit |  |  |  |  |  |  | T.C.A. 56-5-202 (from the NAIC chart) |
| Texas | Other rate limit | Support required | Support required | Restricted |  | Restricted |  | Tex. Ins. Code 559.052; Tex. Ins. Code 544.002(d); Tex. Ins. Code 2253.001; Tex. Ins. Code 544.002(a), 544.003(b) |
| Utah | Renewal increases |  |  |  |  |  |  | Utah Code 31A-22-320 |
| Vermont | Other rate limit | Support required |  | Support required |  |  |  | 8 V.S.A. 4727; 8 V.S.A. 4724(7) |
| Virginia | Other rate limit |  |  |  |  |  |  | Va. Code 38.2-508(9) |
| Washington | Other rate limit | Support required |  | Support required |  |  |  | RCW 48.19.035; RCW 48.30.300 |
| West Virginia | Issuing or ending a policy only |  |  |  |  |  |  | W. Va. Code 33-6B-3(j) |
| Wisconsin | Guidance only |  | Support required | Support required |  |  |  | OCI Bulletin, June 16, 1997; Wis. Admin. Code Ins 6.54(3)(a) |
| Wyoming |  |  |  |  |  |  |  | None found (W.S. 26-2-134 authorizes a credit rule) |

## Limits of this data

- The general auto rating statutes of Alabama, Alaska, Indiana, Iowa, Kentucky, Mississippi, Missouri, South Dakota and Virginia were not read in full, so a limit on a factor other than credit could have been missed there.
- Some provisions were read in an older published copy: Georgia (2020), Idaho (2024), Minnesota (2025), Montana (2013) and South Carolina (2017). Tennessee and South Dakota are coded from a National Association of Insurance Commissioners chart.
- New York's Chapter 539, on widowed policyholders, takes effect on January 1, 2027 and is not in the coding.
- This is a research summary, not legal advice. Check with the state insurance department before relying on a specific entry.

## Source and license

Shaffer, J. (2026). *Non-Driving Rating Factor Restrictions in U.S. Private Passenger Automobile Insurance: A 51-Jurisdiction Statutory Dataset and 2026 Regulatory Update*. Zenodo. https://doi.org/10.5281/zenodo.25201232

Claude, an AI assistant made by Anthropic, was used to find and check sources and to revise the coding. License: CC BY 4.0. The CSV and JSON files hold the same rows, with source links and a note for each state.
