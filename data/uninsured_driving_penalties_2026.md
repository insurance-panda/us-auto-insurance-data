# Penalties for Driving Without Insurance by State (2026)

What each of the 50 states and Washington, D.C. does to a driver caught without car insurance: the fine for a first and a repeat offense, whether jail is possible, license and registration suspension, reinstatement fees, whether an SR-22 is required afterward and for how long, and whether the state checks insurance electronically. One row per jurisdiction, with the governing statute and a source link.

Compiled December 16, 2026 by Insurance Panda. License: CC BY 4.0.

Cite as: Shaffer, J. (2026). *Penalties for Driving Without Insurance by State (2026): A 51-Jurisdiction Dataset*. Zenodo. https://doi.org/10.5281/zenodo.25302227

This is a research summary, not legal advice. Penalties change, and courts add costs and assessments on top of base fines. Check the linked statute or your state's motor vehicle agency before relying on a figure.

## Findings

- **Jail is on the books in 24 of the 51 jurisdictions**, though in several only for repeat offenses.
- **Delaware has the highest minimum first-offense fine, $1,500.** At the other end, North Carolina's civil penalty starts at $50 and Idaho's first offense is a $75 infraction.
- **2 states (Florida, Ohio) set no court fine for the basic offense** and rely on suspensions and reinstatement fees.
- **23 jurisdictions require an SR-22 or similar filing after the offense**, most often for three years.
- **37 jurisdictions are confirmed to check insurance electronically**, through insurer reporting or a real-time lookup. Washington has no system; a 2026 bill would create one.
- **New Hampshire is the only state with no general insurance mandate.** It requires proof of insurance only after certain convictions or an uninsured accident.

## Figures that many published tables still get wrong

- **Ohio** cut its SR-22 period to one year on April 9, 2025, and its first reinstatement fee is $40.
- **Maryland's** lapse penalty is $200 for the first 30 days plus $7 a day, capped at $3,500 a year. The repeat-offense fine is $1,000.
- **South Carolina's** uninsured motorist fee is $700.
- **Virginia** ended its pay-a-fee option on July 1, 2024, so insurance is now required.
- **Mississippi's** fine is $100 under the statute text current to January 2025.
- **North Dakota** treats a first offense as a $150 noncriminal violation, $300 for a repeat within three years.
- **Oregon** changed its suspension rules on January 1, 2026.

## Method

Each row started from published comparison tables and was then checked against the state's statute or motor vehicle agency page. The `confidence` column says how far that check got:

- `high` (47 rows): the fines and suspension rules were read on the statute or agency page linked in `source_url`.
- `medium` (4 rows): some of those figures come from secondary sources that agree with each other. The `notes` column says which.

`Not confirmed` means no reliable source was found for that cell. It does not mean the answer is no.

## Columns

| Column | Meaning |
| --- | --- |
| `insurance_required` | Whether the state requires liability insurance to drive |
| `offense_type` | How the law classifies driving uninsured |
| `fine_first_offense`, `fine_repeat_offense` | Base fine, before court costs and assessments |
| `jail_possible` | Whether the statute allows jail, and the maximum |
| `license_suspension`, `registration_suspension` | Length or condition of suspension |
| `reinstatement_fees` | State fees to get the license or registration back |
| `sr22_required_after_offense`, `sr22_duration` | Whether a proof-of-insurance filing is required after this offense, and for how long |
| `electronic_verification` | Whether the state checks insurance through insurer reporting or an online system |
| `primary_statute`, `source_url` | The governing law and the page the row was checked against |
| `confidence`, `notes` | How well the row is sourced, and anything that needs explaining |

## Table

| State | First offense | Repeat offense | Jail | License suspension | SR-22 after | Statute |
| --- | --- | --- | --- | --- | --- | --- |
| Alabama | Up to $500 | Up to $1,000 | Yes (up to 3 months; 6 months repeat) | 6 months possible on a repeat conviction | Not for this offense | [Ala. Code 32-7A-12, 32-7A-16](https://www.revenue.alabama.gov/wp-content/uploads/2022/04/BSTI-Brochure-2017-1.pdf) |
| Alaska | Up to $500 | Up to $500 | No | At least 90 days; at least 1 year with a prior in 10 years | Yes (3 years) | [Alaska Stat. 28.22.011, 28.22.041](https://law.justia.com/codes/alaska/2022/title-28/chapter-22/article-1/section-28-22-041/) |
| Arizona | At least $500 | At least $750 (second in 36 months); at least $1,000 (third) | No | 3 months; 6 months (second); 1 year (third) | Yes (third or later violation) | [A.R.S. 28-4135](https://www.azleg.gov/ars/28/04135.htm) |
| Arkansas | $100 to $250 | $250 to $500 (second); $500 to $1,000 (third) | Yes (third or later: up to 1 year) | None in the penalty statute | Not for this offense | [Ark. Code 27-22-103](https://law.justia.com/codes/arkansas/2020/title-27/subtitle-2/chapter-22/subchapter-1/section-27-22-103/) |
| California | $100 to $200 plus penalty assessments | $200 to $500 plus assessments (within 3 years) | No | None for the ticket; at least 1 year if uninsured in a collision | Yes (after an uninsured-collision suspension) (3 years after the suspension ends) | [Cal. Veh. Code 16029, 16070, 16430](https://california.public.law/codes/vehicle_code_section_16029) |
| Colorado | At least $500 | At least $1,000 (within 5 years) | Yes (10 days to 1 year) | Until proof shown; 4 months (second in 5 years); 8 months (third) | Yes (3 years) | [C.R.S. 42-4-1409, 42-2-127.7](https://colorado.public.law/statutes/crs_42-2-127.7) |
| Connecticut | $100 to $1,000 | $100 to $1,000 | No | 1 month; 6 months (repeat) | Not confirmed | [Conn. Gen. Stat. 14-213b](https://law.justia.com/codes/connecticut/title-14/chapter-248/section-14-213b/) |
| Delaware | $1,500 to $2,000 | $3,000 to $4,000 (within 3 years) | No | 6 months | No (state does not use SR-22) | [21 Del. C. 2118](https://delcode.delaware.gov/title21/c021/sc01/index.shtml) |
| District of Columbia | $500 | $750 (fine rises 50% for later offenses) | No | Up to 30 days; up to 60 days (repeat) | Not confirmed | [D.C. Code 31-2413](https://code.dccouncil.gov/us/dc/council/code/sections/31-2413) |
| Florida | None; reinstatement fee applies | None; reinstatement fee applies | No | Up to 3 years or until proof shown | Not for a lapse alone | [Fla. Stat. 324.0221](https://www.flhsmv.gov/insurance/) |
| Georgia | $200 to $1,000 | $200 to $1,000 | Yes (up to 12 months) | 60 days; 90 days (second in 5 years) | Not confirmed | [O.C.G.A. 40-6-10, 40-2-137](https://law.justia.com/codes/georgia/title-40/chapter-6/article-1/section-40-6-10/) |
| Hawaii | $500 | At least $1,500 (within 5 years), up to $5,000 | Yes (multiple convictions: up to 30 days) | 3 months; 1 year (repeat); or a 6-month nonrefundable policy instead | Not confirmed | [Haw. Rev. Stat. 431:10C-117](https://law.justia.com/codes/hawaii/title-24/chapter-431/section-431-10c-117/) |
| Idaho | $75 | Up to $1,000 (within 5 years) | Yes (repeat: up to 6 months) | Until proof shown | Yes (1 year (first); 3 years (repeat)) | [Idaho Code 49-1229, 49-1232](https://legislature.idaho.gov/statutesrules/idstat/title49/t49ch12/sect49-1232/) |
| Illinois | $501 to $1,000 | $1,000 (third or later) | No (Class A misdemeanor only if uninsured and causing bodily harm) | 3 months | Yes (third or later conviction) (At least 3 years) | [625 ILCS 5/3-707](https://codes.findlaw.com/il/chapter-625-vehicles/il-st-sect-625-5-3-707/) |
| Indiana | Set by court (infraction, up to $10,000 by class) | Set by court | Yes (repeat, as a misdemeanor) | 90 days to 1 year; 1 year with a prior in 5 years | Yes (180 days; 3 years (second); 5 years (third)) | [Ind. Code 9-25-8-2](https://law.justia.com/codes/indiana/2021/title-9/article-25/chapter-8/section-9-25-8-2/) |
| Iowa | $325 | $325 ($645 if tied to an accident) | No | None for the basic offense; after an uninsured accident with injury or over $1,500 damage, until proof shown | Only after an uninsured accident (2 years) | [Iowa Code 321.20B, 805.8A](https://www.legis.iowa.gov/docs/code/805.8A.pdf) |
| Kansas | $300 to $1,000 | $800 to $2,500 (within 3 years) | Yes (first: up to 6 months) | Until proof shown | Yes (1 year) | [K.S.A. 40-3104](https://ksrevisor.gov/statutes/chapters/ch40/040_031_0004.html) |
| Kentucky | $500 to $1,000 | $1,000 to $2,500 (within 5 years) | Yes (up to 90 days; 180 days repeat) | Revoked on a repeat offense | No (state does not use SR-22) | [KRS 304.99-060](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=49055) |
| Louisiana | $500 to $1,000 | $500 to $1,000 | No | 180 days if uninsured in an accident; 12 months in serious cases | Not routinely | [La. R.S. 32:863.1, 32:865](https://law.justia.com/codes/louisiana/revised-statutes/title-32/rs-32-865/) |
| Maine | $100 to $500 | $100 to $500 | No | Until proof of financial responsibility is filed | Yes (3 years) | [29-A M.R.S. 1601](https://legislature.maine.gov/statutes/29-A/title29-Asec1601.html) |
| Maryland | Up to $1,000, plus lapse penalty | Up to $1,000, plus lapse penalty | Yes (up to 1 year; 2 years repeat) | Possible if plates are not surrendered | Not for this offense | [Md. Code, Transp. 17-106, 17-107](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gtr&section=17-106) |
| Massachusetts | $500 to $5,000 (first-time violators may be fined up to $500) | $500 to $5,000 | Yes (up to 1 year) | 60 days; 1 year (second in 6 years) | Not for this offense | [M.G.L. c. 90, s. 34J](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXIV/Chapter90/Section34j) |
| Michigan | $200 to $500 | $200 to $500 | Yes (up to 1 year) | 30 days or until proof shown, whichever is later | Not for this offense | [MCL 500.3102, 257.328](https://www.legislature.mi.gov/documents/mcl/pdf/mcl-500-3102.pdf) |
| Minnesota | $200 to $1,000 | Up to $3,000 (gross misdemeanor) | Yes (up to 90 days; 1 year as gross misdemeanor) | Revoked up to 12 months | Insurer certificate required to reinstate | [Minn. Stat. 169.797](https://www.revisor.mn.gov/statutes/cite/169.797/pdf) |
| Mississippi | $100 | $100 | No | 1 year or until proof shown and fines and fees paid | Not confirmed | [Miss. Code 63-15-4](https://codes.findlaw.com/ms/title-63-motor-vehicles-and-traffic-regulations/ms-code-sect-63-15-4/) |
| Missouri | Up to $500 | $200 to $500 | Yes (repeat: up to 15 days) | Until proof shown; 90 days (second); 1 year (third) | Only after an uninsured accident judgment (3 years) | [RSMo 303.025](https://revisor.mo.gov/main/OneSection.aspx?section=303.025) |
| Montana | $250 to $500 | $350 (second); $500 (third), within 5 years | Yes (third: up to 10 days) | Fourth or later: until proof shown | Not confirmed | [Mont. Code 61-6-304](https://law.justia.com/codes/montana/title-61/chapter-6/part-3/section-61-6-304/) |
| Nebraska | Set by court (up to $1,000 by class) | Set by court | Yes (up to 6 months by class) | Suspended on conviction until proof filed and fee paid | Yes (3 years) | [Neb. Rev. Stat. 60-3,167](https://nebraskalegislature.gov/laws/statutes.php?statute=60-3%2C167) |
| Nevada | $0 (1 to 30 days); $250 (31 to 90); $500 (91 to 180); $1,000 (181 or more) | $0 to $1,000 by length of lapse (within 5 years) | No | Third offense: at least 30 days | Yes (lapse of 91 days or more, or any third offense) (3 years) | [NRS 485.317, 482.557](https://dmv.nv.gov/insurance.htm) |
| New Hampshire | Not applicable | Not applicable | No | After an uninsured at-fault crash, until security is posted and proof filed | Yes (after certain convictions or an uninsured accident) (At least 3 years (may be waived after 3 clean years)) | [N.H. RSA 264:2, 264:3, 264:7](https://gc.nh.gov/rsa/html/xxi/264/264-mrg.htm) |
| New Jersey | $300 to $1,000 plus community service | Up to $5,000 | Yes (repeat: 14 days) | Up to 1 year; up to 2 years (repeat) | Not for this offense | [N.J.S.A. 39:6B-2](https://law.justia.com/codes/new-jersey/title-39/section-39-6b-2/) |
| New Mexico | Up to $300 | Up to $300 | Yes (up to 90 days) | None | No (state does not use SR-22) | [NMSA 66-5-205, 66-8-7](https://www.mvd.newmexico.gov/vehicles/insurance/) |
| New York | $150 to $1,500 | $150 to $1,500 | Yes (up to 15 days) | Revoked at least 1 year after an uninsured crash; suspended when a lapse reaches 91 days | No (state does not use SR-22) | [N.Y. Veh. & Traf. Law 318, 319](https://dmv.ny.gov/insurance/insurance-lapses) |
| North Carolina | $50 | $100 (second); $150 (third), within 3 years | Not confirmed | None | No (state does not use SR-22) | [N.C.G.S. 20-311, 20-313](https://www.ncdot.gov/dmv/title-registration/insurance-requirements/Pages/default.aspx) |
| North Dakota | $150 | $300 (within 3 years) | No | Until proof shown | Yes (1 year) | [N.D.C.C. 39-08-20, 39-06.1-06](https://ndlegis.gov/cencode/t39c08.pdf) |
| Ohio | None; reinstatement fee applies | None; reinstatement fee applies | No | Until requirements are met; longer suspensions for a second or third violation within 1 year | Yes (1 year (3 or 5 years for offenses before April 9, 2025)) | [Ohio R.C. 4509.101](https://codes.ohio.gov/orc/4509.101) |
| Oklahoma | Up to $250 | Up to $250 | Yes (up to 30 days) | Until proof shown and fees paid | No (state does not use SR-22) | [47 O.S. 7-606](https://law.justia.com/codes/oklahoma/title-47/section-47-7-606/) |
| Oregon | $265 presumptive ($135 to $1,000) | $265 presumptive ($135 to $1,000) | No | Up to 1 year after a conviction; up to 3 years after an uninsured accident | Yes (3 years) | [ORS 806.010, 809.415, 809.417](https://www.oregon.gov/odot/Forms/DMV/7484.pdf) |
| Pennsylvania | At least $300 | At least $300 | No | 3 months | No (state does not use SR-22) | [75 Pa.C.S. 1786](https://www.pa.gov/agencies/dmv/vehicle-services/insurance-overview/penalties-for-cancelling) |
| Rhode Island | $100 to $500 | $500 (second); up to $1,000 (third) | No | Up to 3 months; 6 months (second); up to 1 year (third) | Proof of financial security required to reinstate | [R.I. Gen. Laws 31-47-9](https://webserver.rilegislature.gov/Statutes/TITLE31/31-47/31-47-9.htm) |
| South Carolina | $100 to $200 or 30 days, plus $700 uninsured motorist fee | $200 (second in 5 years) | Yes (up to 30 days; 45 days to 6 months on a third) | Until the $700 fee is paid; 30 days if driving someone else's uninsured car | Yes (3 years from the suspension date) | [S.C. Code 56-10-520, 56-10-240](https://dmv.sc.gov/driver-services/drivers-license/insurance-requirements/facts-about-driving-uninsured) |
| South Dakota | Up to $500 | Up to $500 | Yes (up to 30 days) | 30 days to 1 year | Yes (3 years) | [SDCL 32-35-113, 32-35-121](https://sdlegislature.gov/Statutes/32-35-121) |
| Tennessee | Up to $300 | Up to $300 | Only for the Class A offense (up to 11 months, 29 days) | Until proof shown | Yes (3 years) | [Tenn. Code 55-12-139](https://law.justia.com/codes/tennessee/title-55/chapter-12/part-1/section-55-12-139/) |
| Texas | $175 to $350 | $350 to $1,000 | No | After a repeat conviction, until SR-22 is filed | Yes (second or later conviction) (2 years from the conviction) | [Tex. Transp. Code 601.191](https://www.dps.texas.gov/section/driver-license/faq/section-9-sr-22-proof-financial-responsibility) |
| Utah | At least $400 | At least $1,000 (within 3 years) | Possible (by offense class) | Until proof shown | Yes (3 years) | [Utah Code 41-12a-302](https://le.utah.gov/xcode/Title41/Chapter12A/C41-12a-P3_1800010118000101.pdf) |
| Vermont | Up to $500 | Up to $500 | No | Until SR-22 is on file | Yes (At least 3 years) | [23 V.S.A. 800](https://legislature.vermont.gov/statutes/section/23/011/00800) |
| Virginia | $600 noncompliance fee (court fine up to $500 by class) | $600 noncompliance fee | No | Until the fee is paid and SR-22 filed | Yes (3 years) | [Va. Code 46.2-707](https://www.dmv.virginia.gov/vehicles/insurance-requirements) |
| Washington | $550 or more ($250 base penalty plus assessments) | $550 or more | No | Only after an uninsured at-fault collision with unpaid damages | Only after that kind of suspension (3 years) | [RCW 46.30.020](https://dol.wa.gov/driver-licenses-and-permits/mandatory-insurance) |
| West Virginia | $200 to $5,000 | $200 to $5,000 | Yes (15 days to 1 year) | 30 days; 90 days (second in 5 years) | Not for this offense | [W. Va. Code 17D-2A-7](https://dmv.wv.gov/consumer-insurance-information) |
| Wisconsin | Up to $500 | Up to $500 | No | None for the basic offense | Only after an uninsured-crash or judgment suspension (3 years) | [Wis. Stat. 344.62, 344.65](https://wisconsindot.gov/pages/dmv/license-drvs/rcd-crsh-rpt/auto-insurance.aspx) |
| Wyoming | $500 to $1,500 | $500 to $1,500 | Yes (up to 6 months) | If proof is not filed within 30 days of conviction | Yes (3 years) | [Wyo. Stat. 31-4-103](https://law.justia.com/codes/wyoming/title-31/chapter-4/section-31-4-103/) |

The CSV and JSON files carry every column, including registration suspension, reinstatement fees, electronic verification and notes.

Source: Insurance Panda, https://www.insurancepanda.com/data/
