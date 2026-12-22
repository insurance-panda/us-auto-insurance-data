# New Resident Driver License and Vehicle Registration Deadlines by State (2026)

How long a new resident of each of the 50 states and Washington, D.C. has to get an in-state driver license and to register a vehicle, plus what the state's own page says about insurance. One row per jurisdiction, with the rule in the state's words and a link to the page or statute it came from.

Compiled December 20, 2026 by Insurance Panda (Arizona row corrected December 22, 2026). License: CC BY 4.0.

Cite as: Shaffer, J. (2026). *New Resident Driver License and Vehicle Registration Deadlines by State (2026)*. Zenodo. https://doi.org/10.5281/zenodo.25467797

This is a research summary, not legal advice. Deadlines change, and residency is defined differently in each state. Check the linked source or your state's motor vehicle agency before relying on a number.

## Findings

- **30 days is the most common deadline** for both the license (19 jurisdictions) and registration (23).
- **11 states want the car registered before the license is due:** Alaska, Florida, Illinois, Kentucky, North Carolina, North Dakota, Pennsylvania, Texas, Virginia, Wisconsin and Wyoming. Texas gives 30 days for the car and 90 for the license.
- **Massachusetts and Michigan state no grace period** for either step. Arizona wants the car registered as soon as you become a resident. California gives 10 days for the license. Alaska and Florida give 10 days for the car.
- **Wyoming gives a full year for the license**, the longest in the country. Colorado, Connecticut, Kansas and South Dakota give 90 days for registration.
- **South Carolina's DMV says 45 days for the license.** Several county and third-party pages still say 90.
- **19 jurisdictions say on their own page that the policy must be in-state or from an insurer licensed there.** Michigan and Nevada both write "Out-of-state insurance is not accepted."
- **Some states do not publish a number.** No license deadline was found for Arizona, Hawaii, Mississippi, Oklahoma or Utah, and no registration deadline for New Mexico or Oklahoma. Those cells are empty, not guessed.

## Method

Each deadline was read on the state's motor vehicle agency page or, where the agency gives no number, in the statute. Third-party sites were not used as sources. The `license_basis` and `registration_basis` columns say where each number comes from:

- `agency page`: the sentence is on the state agency's own page (42 license rows, 45 registration rows).
- `statute`: the agency page gives no number, and the deadline is from the statute (2 license rows, 4 registration rows).
- `derived from statutory residency definition`: the state defines when a person becomes a resident but has no sentence setting a deadline (Iowa and Montana, license only).
- `not stated`: no official number was found (5 license rows, 2 registration rows).

47 of the 51 rows were read a second time with a different question and matched. Illinois, West Virginia, New Mexico and Oklahoma had one read.

A deadline of `0` means the state says the step is due on becoming a resident, with no grace period.

## Columns

| Column | Meaning |
| :--- | :--- |
| `state`, `abbreviation` | Jurisdiction. |
| `license_deadline_days` | Days a new resident has to get an in-state license. `0` = no grace period, empty = not stated, `365` = one year. |
| `license_deadline` | The same value as text. |
| `license_basis` | Where the number comes from (see Method). |
| `license_rule` | The rule, quoted where possible. |
| `license_source_url` | Page or statute it was read on. |
| `registration_deadline_days`, `registration_deadline`, `registration_basis`, `registration_rule`, `registration_source_url` | The same five fields for vehicle registration. |
| `insurance_rule` | What the state's page says about insurance for new residents. "Not stated on the pages checked" does not mean insurance is optional. |
| `insurance_source_url` | Page the insurance rule was read on. |
| `exemptions_and_notes` | Student, military and other notes found on the same pages. Not a complete list of exemptions. |
| `caveat` | Anything that limits how far the number can be trusted. |
| `checked_on` | Date the sources were read. |

## Table

| State | License | Registration | Sources |
| :--- | :--- | :--- | :--- |
| Alabama | 30 days | 30 days | [license](https://www.alea.gov/dps/driver-license/driver-license-information), [registration](https://www.revenue.alabama.gov/faqs/i-just-moved-to-alabama-how-long-do-i-have-before-i-must-register-my-vehicle) |
| Alaska | 90 days | 10 days | [license](https://dmv.alaska.gov/general-information/visiting-or-new-to-alaska/) |
| Arizona | Not stated | On becoming a resident | [license](https://azdot.gov/mvd/services/driver-license-ID/driver-license-foreign-applicants), [registration](https://azdot.gov/mvd/services/driver-license-ID/new-to-arizona) |
| Arkansas | 30 days | 30 days | [license](https://portal.arkansas.gov/helpful-link/obtain-a-new-drivers-license-and-register-your-vehicle/) |
| California | 10 days | 20 days | [license](https://dmv.ca.gov/portal/?p=4693), [registration](https://www.dmv.ca.gov/portal/new-to-california) |
| Colorado | 30 days | 90 days | [license](https://dmv.colorado.gov/new-to-colorado) |
| Connecticut | 90 days | 90 days | [license](https://portal.ct.gov/dmv/licenses-permits-ids/transfer-out-of-state-license), [registration](https://portal.ct.gov/dmv/vehicle-services/transfer-registration-ct) |
| Delaware | 60 days | 60 days | [license](https://dmv.de.gov/forms/other_forms/pdfs/ve_frm_newresid.pdf) |
| District of Columbia | 60 days | 60 days | [license](https://www.dmv.dc.gov/service/driver-licenses), [registration](https://dmv.dc.gov/service/registration-new-or-used-vehicle) |
| Florida | 30 days | 10 days | [license](https://flhsmv.gov/new-resident) |
| Georgia | 30 days | 30 days | [license](https://dds.georgia.gov/node/1841), [registration](https://dor.georgia.gov/new-georgia) |
| Hawaii | Not stated | 30 days | [license](https://www.vrl.hawaiicounty.gov/driver-s-licensing/out-of-state-transfers), [registration](https://www8.honolulu.gov/csd/?p=3723) |
| Idaho | 30 days | 30 days | [license](https://itd.idaho.gov/guide/new-to-idaho/) |
| Illinois | 90 days | 30 days | [license](https://ilga.gov/legislation/ilcs/documents/062500050K6-102.htm), [registration](https://www.ilga.gov/documents/legislation/ilcs/documents/062500050K3-801.htm) |
| Indiana | 60 days | 60 days | [license](https://secure.in.gov/bmv/2558.htm), [registration](https://www.in.gov/bmv/files/new-resident-packet.pdf) |
| Iowa | 30 days | 30 days | [license](https://www.legis.iowa.gov/docs/code/321.1A.pdf), [registration](https://iowadot.gov/registration-plates/vehicle-registration) |
| Kansas | 90 days | 90 days | [license](https://ksrevenue.gov/dovdlfaq.html), [registration](https://kansashighwaypatrol.gov/?p=5976) |
| Kentucky | 30 days | 15 days | [license](https://drive.ky.gov/Drivers/Pages/New-To-Kentucky.aspx) |
| Louisiana | 30 days | 30 days | [license](https://expresslane.la.gov/omv/drivers/personal-driver-s-licenses/license-transfers), [registration](https://www.legis.la.gov/Legis/Law.aspx?d=1017802) |
| Maine | 30 days | 30 days | [license](https://www.maine.gov/sos/bmv/driver-licenses-and-ids/i-moved-to-from-a-different-state), [registration](https://legislature.maine.gov/statutes/29-a/title29-asec351.html) |
| Maryland | 60 days | 60 days | [license](https://mva.maryland.gov/your-mva-guide/new-maryland-residents), [registration](https://mva.maryland.gov/your-mva-guide/new-maryland-residents/title-register-your-vehicle) |
| Massachusetts | On becoming a resident | On becoming a resident | [license](https://www.mass.gov/how-to/transfer-your-out-of-state-drivers-license-to-massachusetts), [registration](https://www.mass.gov/how-to/transfer-your-registration-and-title-from-out-of-state) |
| Michigan | On becoming a resident | On becoming a resident | [license](https://www.michigan.gov/sos/faqs/resources/new-michigan-residents) |
| Minnesota | 60 days | 60 days | [license](https://dps.mn.gov/divisions/dvs/Pages/new-to-minnesota.aspx), [registration](https://dps.mn.gov/divisions/dvs/vehicle/vehicle-registration/vehicle-registration-new-mn-resident) |
| Mississippi | Not stated | 30 days | [license](https://www.ms.gov/dps/license_renewal/FAQ), [registration](https://www.dor.ms.gov/motor-vehicle/motor-vehicle-frequently-asked-questions) |
| Missouri | On becoming a resident | 30 days | [license](https://dor.mo.gov/faq/driver-license/general.html), [registration](https://dor.mo.gov/forms/Title-and-Registration-for-New-Resident.pdf) |
| Montana | 60 days | 60 days | [license](https://mca.legmt.gov/bills/2013/mca/61/5/61-5-103.htm), [registration](https://mvdmt.gov/vehicle-registration) |
| Nebraska | 30 days | 30 days | [license](https://dmv.nebraska.gov/node/272), [registration](https://dmv.nebraska.gov/node/526) |
| Nevada | 30 days | 30 days | [license](https://dmv.nv.gov/nvreg.htm) |
| New Hampshire | 60 days | 60 days | [license](https://dmv.nh.gov/vehicles-boats-or-titles/vehicle-registrations/new-resident-new-hampshire) |
| New Jersey | 60 days | 60 days | [license](https://www.nj.gov/mvc/drivertopics/movetonj.htm) |
| New Mexico | On becoming a resident | Not stated | [license](https://www.mvd.newmexico.gov/drivers-license/), [registration](https://www.mvd.newmexico.gov/?p=6011) |
| New York | 30 days | 30 days | [license](https://dmv.ny.gov/moving-to-or-from-new-york-state), [registration](https://dmv.ny.gov/registration/register-an-out-of-state-vehicle) |
| North Carolina | 60 days | 30 days | [license](https://www.ncdot.gov/dmv/help/moving/Pages/new-residents.aspx) |
| North Dakota | 60 days | On becoming a resident | [license](https://www.dot.nd.gov/node/5445), [registration](https://www.nd.gov/ndhp/node/134) |
| Ohio | 30 days | 30 days | [license](https://bmv.ohio.gov/new-to-ohio.aspx) |
| Oklahoma | Not stated | Not stated | [license](https://oklahoma.gov/service/all-pages/out-of-state-transfers-dl.html), [registration](https://oklahoma.gov/service/popular-services/out-of-state.html) |
| Oregon | 30 days | 30 days | [license](https://www.oregon.gov/odot/DMV/Pages/New2or/moving.aspx) |
| Pennsylvania | 60 days | 20 days | [license](https://www.pa.gov/agencies/dmv/resources/relocation/motor-vehicle-information-for-new-residents) |
| Rhode Island | 30 days | 30 days | [license](https://dmv.ri.gov/licenses-permits-ids/drivers-licenses/out-state-transfers), [registration](https://dmv.ri.gov/registrations-plates-titles/registration/moving-ri-out-state) |
| South Carolina | 45 days | 45 days | [license](https://www.dmv.sc.gov/Driver-Services/Moving-To-SC) |
| South Dakota | 90 days | 90 days | [license](https://dps.sd.gov/driver-licensing/south-dakota-licensing-information), [registration](https://dor.sd.gov/individuals/individual-faqs/) |
| Tennessee | 30 days | 30 days | [license](https://www.tn.gov/safety/driver-services/classd/dlnew.html), [registration](https://revenue.support.tn.gov/hc/en-us/articles/360060097552-VR-6-New-Residents-Should-Register-Within-30-Days) |
| Texas | 90 days | 30 days | [license](https://www.dps.texas.gov/section/driver-license/moving-texas), [registration](https://www.txdmv.gov/motorists/new-to-texas) |
| Utah | Not stated | 60 days | [license](https://dmv.utah.gov/register/nonresidents) |
| Vermont | 60 days | 60 days | [license](https://dmv.vermont.gov/node/200), [registration](https://dmv.vermont.gov/registrations/new/moving-to-vermont) |
| Virginia | 60 days | 30 days | [license](https://www.dmv.virginia.gov/moving/new-virginia) |
| Washington | 30 days | 30 days | [license](https://dol.wa.gov/node/471), [registration](https://dol.wa.gov/node/472) |
| West Virginia | 30 days | 30 days | [license](https://code.wvlegislature.gov/pdf/17B-2-1a/), [registration](https://dmv.wv.gov/moving-wv) |
| Wisconsin | 60 days | On becoming a resident | [license](https://wisconsindot.gov/pages/dmv/vehicles/title-plates/new-res-default.aspx) |
| Wyoming | 1 year | On becoming a resident | [license](https://www.dot.state.wy.us/home/driver_license_records/driver-license.html), [registration](https://www.wyoleg.gov/statutes/compress/title31.pdf) |

## Caveats by state

- **Arizona:** No license deadline is stated; registration is due as soon as you become a resident.
- **Arkansas:** The 30 days comes from the state portal; the DFA motor vehicle FAQ gives no new-resident day count.
- **Hawaii:** No license deadline is stated on county licensing pages. Registration is run by the counties and the clock starts when the vehicle arrives.
- **Illinois:** Both deadlines are from statute (625 ILCS 5/6-102 and 5/3-801).
- **Iowa:** No Iowa DOT sentence sets a license deadline; 30 days is derived from the residency presumption in Iowa Code 321.1A.
- **Kansas:** The registration deadline is from the Kansas Highway Patrol page.
- **Kentucky:** Registration is coded 15 days per KRS 186.020; the Drive.ky.gov page also says 10 days in its introduction.
- **Maine:** The registration deadline is from statute (29-A M.R.S. 351).
- **Mississippi:** No license deadline is stated by the Department of Public Safety. The 60 days often cited is the statute for nonresidents (Miss. Code 63-1-7).
- **Montana:** The license deadline is derived from the residency threshold in MCA 61-5-103 (more than 60 consecutive days).
- **New Jersey:** Or before the current license or registration expires, whichever comes first.
- **New Mexico:** No registration deadline for new residents is stated by MVD. Nonresidents may use current home-state plates for 180 days.
- **North Carolina:** Registration follows the reciprocity agreement with the prior state, usually 30 days, or the date you take a job, whichever is first.
- **North Dakota:** Registration is due when residency is established or employment is accepted; no grace period is stated. Source is the Highway Patrol FAQ.
- **Oklahoma:** Service Oklahoma pages give no day count for either step.
- **South Carolina:** SCDMV says 45 days for both. Several county and third-party pages still say 90 days for the license.
- **Utah:** No license deadline is stated by the Driver License Division.
- **Vermont:** Or before the out-of-state registration expires, if sooner.
- **West Virginia:** The license deadline is from statute (W. Va. Code 17B-2-1a).
- **Wyoming:** Statute requires registration on becoming a resident (W.S. 31-2-201); no grace period is stated.

## Related

- Interactive map of the registration deadlines: https://datawrapper.dwcdn.net/Ee3Ju/1/
- Zenodo: https://doi.org/10.5281/zenodo.25467797
- figshare: https://doi.org/10.6084/m9.figshare.35445319.v1
- Kaggle: https://www.kaggle.com/datasets/jamesshaffer/new-resident-license-and-car-registration-deadlines
- Hugging Face: https://huggingface.co/datasets/insurancepanda/us-auto-insurance-minimums-2026
- All 51 state handouts and the international-student handout: [handouts/](../handouts/)
- State-by-state requirements guide: https://www.insurancepanda.com/4662/state-by-state-auto-insurance-requirements/
