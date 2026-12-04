# When each state last changed its minimum car insurance limits

Published by [Insurance Panda](https://www.insurancepanda.com/). As of December 2026. Data files: [CSV](minimum_limits_last_changed_2026.csv), [JSON](minimum_limits_last_changed_2026.json).

For each state and Washington, D.C., this file records when the current minimum liability limits took effect, what they were before, the law that changed them, and a link to the source.

![Map of when each state last changed its minimum](us-minimum-car-insurance-limits-last-changed-2026.png)

## What stands out

- 23 of 51 jurisdictions have not changed their minimum in 20 years or more. 17 have gone 30 years or more, and 11 have gone 40 years or more.
- Washington's 25/50/10 took effect on September 1, 1980. Consumer prices are about 4.1 times higher now, so the $25,000 per-person limit would be about $102,000 if it had kept pace.
- Pennsylvania's 15/30/5 has been in the current statute since October 1, 1984, and a 1980 survey shows the same numbers. Its $5,000 property damage minimum is the lowest in the country.
- Ten states have changed their minimum since 2020, and 17 since 2017. Washington, D.C. is scheduled to go from 25/50/10 to 50/100/20 on October 1, 2027.
- Wisconsin is the only state whose most recent change was a cut: 50/100/15 back to 25/50/10 in November 2011.

## How to read the columns

- `in_force_since`: the date the current limits took effect. If a state changed only one of its three numbers, this is the date of that change, and `what_changed` says which number moved.
- `year_earliest` and `year_latest`: the same year twice when the date is known. A range when it is not.
- `confidence`:
  - `official` (38): the date comes from a session law, a statute history note, or a state agency or legislative document.
  - `inferred` (4): an official document points to the date, but the act itself was not read or the effective date was not confirmed.
  - `secondary` (2): the date comes from trade press (Insurance Journal).
  - `bracket` (7): only a range could be established.
- `cpi_multiplier_low` and `cpi_multiplier_high`: how much consumer prices have risen since `year_latest` and `year_earliest`.
- `limits_if_indexed_low` and `limits_if_indexed_high`: the current limits multiplied by those figures, in thousands of dollars. This applies the multiplier to all three numbers from the date of the last change, so it overstates the gap for states that changed only one number. Check `what_changed` before quoting it.

## Method

1. The current limits come from `state_minimums_2026.csv` in this repository.
2. Three published tables of every state's limits were used to narrow down when each state changed: an Arkansas Legislative Council staff report with 1980 figures, a Florida OPPAGA report from 1995, and an FC&S table from May 2006. A June 2013 Connecticut OLR report filled in the recent period. These tables were used only to narrow the search.
3. Each change was then traced to a session law, a statute history note, or a state agency document. The link for every row is in `source_url`.
4. Inflation uses the Bureau of Labor Statistics CPI-U, U.S. city average, all items. Each year's annual average is compared with the October 2026 index of 337.511.

Four states are still a range that crosses a decade: Arkansas, Colorado, Rhode Island and Wyoming. Three more are a range inside one decade: Washington, D.C. (1982 to 1987), Iowa (1981 to 1983) and Pennsylvania (1984 at the latest). Corrections with a source are welcome through a GitHub issue.

## All 51 rows

| State | Current | In force since | Before | What changed | Law | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Alabama | 25/50/25 | 2008 (new policies about three months after signing in May 2008, renewals six months) | 20/40/10 | BI+PD | 2008 act (sponsor Sen. Bedford); act number not found | secondary | [source](https://www.insurancejournal.com/news/southeast/2008/05/12/89922.htm) |
| Alaska | 50/100/25 | 1985-01-01 (conference substitute for HB 7, 1984; enrolled chapter not seen) | 25/50/10 | BI+PD | HB 7 (13th Legislature, 1984); same amounts re-enacted in AS 28.22.101 by ch. 108 SLA 1989 | inferred | [source](https://www.akleg.gov/pdf/billfiles/All%20Versions%20of%20Bills/%281983-1984%29%2013/HB0007G.pdf) |
| Arizona | 25/50/15 | 2020-07-01 (policies issued or renewed on or after) | 15/30/10 | BI+PD | SB 1087, Laws 2019 ch. 301 | official | [source](https://www.azleg.gov/legtext/54leg/1r/laws/0301.htm) |
| Arkansas | 25/50/25 | between 1995 and 2006 | 25/50/15 | PD only | not found | bracket | [source](https://oppaga.fl.gov/Documents/Reports/95-15.pdf) |
| California | 30/60/15 | 2025-01-01 | 15/30/5 | BI+PD | SB 1107 (2022) | official | [source](https://www.dmv.ca.gov/portal/vehicle-registration/insurance-requirements/) |
| Colorado | 25/50/15 | between 1980 and 1995 (lead: Laws 1984, ch. 303, "Concerning Mandatory Motor Vehicle Insurance", text not read) | 15/30/5 | BI+PD | not confirmed | bracket | [source](https://scholar.law.colorado.edu/session-laws-1951-2000/10452) |
| Connecticut | 25/50/25 | 2018-01-01 | 20/40/10 | BI+PD | P.A. 17-114 (HB 5963) | official | [source](https://prdext2.cga.ct.gov/2017/SUM/2017SUM00114-R02HB-05963-SUM.htm) |
| Delaware | 25/50/10 | 2017-12-13 | 15/30/10 | BI only | HB 114 (149th GA), 81 Del. Laws ch. 39 | official | [source](https://legis.delaware.gov/BillDetail/25597) |
| District of Columbia | 25/50/10 | between 1982 and 1987 | 10/20/5 | BI+PD | D.C. Law 4-155 (1982), 6-96 (1986) or 6-192 (1987) | bracket | [source](https://code.dccouncil.gov/us/dc/council/code/sections/31-2406) |
| Florida | 0/0/10 | 1988-89 (s. 324.022, the $10,000 property damage requirement, was created by ch. 88-370 and amended by ch. 89-238) | 10/20/5 (financial responsibility law) | PD only | Laws of Florida ch. 88-370, s. 8 | inferred | [source](https://flsenate.gov/Laws/statutes/1998/324.022) |
| Georgia | 25/50/25 | 2001-01-01 | 15/30/10 | BI+PD | 2000 Act 898 (SB 344) | official | [source](https://dlg.usg.edu/record/dlg_ggpd_y-ga-bl400-pl4-bs1-bs7-b2000-belec-p-btext) |
| Hawaii | 40/80/20 | 2026-01-01 | 20/40/10 | BI+PD | see source | official | [source](https://cca.hawaii.gov/ins/files/2023/05/Auto-Minimum-Limits-FAQs.pdf) |
| Idaho | 25/50/15 | 1983 (legislative statement: the minimums "have not been raised for 28 years (since 1983)", written in 2011) | 10/20/5 | BI+PD | 1983 act (chapter not identified) | official | [source](https://legislature.idaho.gov/wp-content/uploads/sessioninfo/2011/legislation/S1211SOP.pdf) |
| Illinois | 25/50/20 | 2015-01-01 (policies issued or renewed on or after) | 20/40/15 | BI+PD | P.A. 98-0519 (SB 1898) | official | [source](https://ilga.gov/ftp/Public%20Acts/98/098-0519.htm) |
| Indiana | 25/50/25 | 2017-07-01 (policies issued or renewed after June 30, 2017) | 25/50/10 | PD only | SEA 40-2016 as modified by HEA 1033, P.L. 24-2017 | official | [source](https://secure.in.gov/idoi/files/2017-IDOI-Public-Release-Summary.pdf) |
| Iowa | 20/40/15 | early 1980s (no amendment to the amounts in s. 321A.21 since the 1981 Code) | 10/20/5 | BI+PD | not found | bracket | [source](https://www.legis.iowa.gov/docs/code/321A.pdf) |
| Kansas | 25/50/25 | 2017-01-01 (policies issued or renewed on or after) | 25/50/10 | PD only | 2016 HB 2446 | official | [source](https://kslegislature.gov/li_2016/b2015_16/measures/documents/summary_hb_2446_2016.pdf) |
| Kentucky | 25/50/25 | 2018-01-01 | 25/50/10 | PD only | 2017 SB 114 (Acts ch. 157) | official | [source](https://insurance.ky.gov/ppc/Documents/bulletin201703legislation.pdf) |
| Louisiana | 15/30/25 | 2010-01-01 | 10/20/10 | BI+PD | Acts 2008, No. 921 (HB 1312) | official | [source](https://legis.la.gov/legis/Law.aspx?d=88632) |
| Maine | 50/100/25 | 1998-07-01 (policies issued or renewed on or after) | 20/40/10 | BI+PD | P.L. 1997, ch. 176 | official | [source](https://legislature.maine.gov/ros/LOM/LOM118th/LOM166to270-10.htm) |
| Maryland | 30/60/15 | 2011-01-01 (policies issued or renewed on or after) | 20/40/15 | BI only | 2010 HB 825 (ch. 441) | official | [source](https://mgaleg.maryland.gov/2010rs/fnotes/bil_0005/hb0825.pdf) |
| Massachusetts | 25/50/30 | 2025-07-01 | 20/40/5 | BI+PD | see source | official | [source](https://www.mass.gov/info-details/basics-of-auto-insurance) |
| Michigan | 50/100/10 | 2020-07-02 ("after July 1, 2020") | 20/40/10 | BI only | 2019 PA 21 (SB 1) | official | [source](https://legislature.mi.gov/documents/mcl/pdf/MCL-500-3009.pdf) |
| Minnesota | 30/60/10 | 1985 (approved May 21, 1985; no special effective date for the section) | 25/50/10 | BI only | Laws 1985, ch. 168, s. 10 | official | [source](https://www.revisor.mn.gov/laws/1985/0/168) |
| Mississippi | 25/50/25 | 2006-01-01 | 10/20/5 | BI+PD | 2005 HB 722 | official | [source](https://apps.mid.ms.gov/newsroom/pressreleases/2005/pressrel121305.pdf) |
| Missouri | 25/50/25 | 2019-07-01 | 25/50/10 | PD only | 2018 SB 708 | official | [source](https://documents.house.mo.gov/billtracking/bills181/sumpdf/SB0708t.pdf) |
| Montana | 25/50/20 | 2016-01-01 (policies issued or renewed on or after) | 25/50/10 | PD only | 2015 HB 375 | official | [source](https://leg.mt.gov/bills/2015/hb0399/HB0375_x.pdf) |
| Nebraska | 25/50/25 | 1984-01-01 | 15/30/10 | BI+PD | Laws 1983, LB 253 | official | [source](https://www.NebraskaLegislature.gov/FloorDocs/88/PDF/Slip/LB253.pdf) |
| Nevada | 25/50/20 | 2018-07-01 | 15/30/10 | BI+PD | 2017 SB 308 | official | [source](https://doi.nv.gov/Consumers/Automobile_Insurance/Higher_Minimum_Vehicle_Liability_Requirements) |
| New Hampshire | 25/50/25 | 1982-01-01 | 20/40/5 | BI+PD | Laws 1981, ch. 146 and ch. 507 | official | [source](https://www.gc.nh.gov/rsa/html/XXI/264/264-20.htm) |
| New Jersey | 35/70/25 | 2026-01-01 | 25/50/25 | BI only | see source | official | [source](https://www.nj.gov/dobi/division_consumers/pdf/autoguide2026.pdf) |
| New Mexico | 25/50/10 | 1983-84 (the only amendment to s. 66-5-208 since 1978) | 15/30/5 | BI+PD | Laws 1983, ch. 318 (Mandatory Financial Responsibility Act) | inferred | [source](https://law.justia.com/codes/new-mexico/2017/chapter-66/article-5/part-3/section-66-5-208/) |
| New York | 25/50/10 | 1996-01-01 | 10/20/5 | BI+PD | L. 1995, ch. 305 | official | [source](https://www.dfs.ny.gov/industry_guidance/circular_letters/cl1995_15) |
| North Carolina | 50/100/50 | 2025-07-01 | 30/60/25 | BI+PD | see source | official | [source](https://www.ncdot.gov/dmv/title-registration/insurance-requirements/Pages/default.aspx) |
| North Dakota | 25/50/25 | 1985 (approved March 22, 1985) | 25/50/10 | PD only | S.L. 1985, ch. 442 (HB 1369) | official | [source](https://ndlegis.gov/api/assembly/sessionlaws/1985/pdf/mtrvh.pdf) |
| Ohio | 25/50/25 | 2013-12-22 | 12.5/25/7.5 | BI+PD | HB 278 (129th GA) | official | [source](https://dam.assets.ohio.gov/image/upload/insurance.ohio.gov/Company/Documents/HB_278_Implementation.pdf) |
| Oklahoma | 25/50/25 | 2005-04-01 (act effective 2004-11-01) | 10/20/10 | BI+PD | 2004 HB 2470, Laws 2004 c. 519 | secondary | [source](https://oksenate.gov/sites/default/files/2019-12/2004_legislative_summary.pdf) |
| Oregon | 25/50/20 | 2010-01-01 (policies issued or renewed on or after) | 25/50/10 | PD only | 2009 HB 2326, Oregon Laws 2009 ch. 66 | official | [source](https://www.oregonlegislature.gov/bills_laws/lawsstatutes/2009orLaw0066.html) |
| Pennsylvania | 15/30/5 | 1984-10-01 at the latest (current statute); same amounts in a 1980 table | unknown | none found | Act of Feb. 12, 1984, P.L.26, No.11 (current statute) | bracket | [source](https://www.legis.state.pa.us/WU01/LI/LI/CT/HTM/75/00.017..HTM) |
| Rhode Island | 25/50/25 | 1988 or 1991 (probably 1991) | 25/50/10 | PD only | P.L. 1991, ch. 167 (or P.L. 1988, ch. 81) | bracket | [source](https://webserver.rilegislature.gov/Statutes/TITLE31/31-32/31-32-24.htm) |
| South Carolina | 25/50/25 | 2007-01-01 (new or renewal policies effective on or after) | 15/30/10 | BI+PD | 2006 S.C. Rat. No. 377 | official | [source](https://online.doi.sc.gov/Eng/Public/Bulletins/Bulletin2006-03.pdf) |
| South Dakota | 25/50/25 | 1985 (SDCL 32-35-2, the definition with the same amounts, was last amended by SL 1985, ch. 266) | 15/30/5 | BI+PD | SL 1985, ch. 266 | official | [source](https://sdlegislature.gov/api/Statutes/32-35-2.html) |
| Tennessee | 25/50/25 | 2023-01-01 (policies issued or renewed after Dec. 31, 2022) | 25/50/15 | PD only | 2022 Public Chapter 860 | official | [source](https://www.tn.gov/revenue/tax-resources/legal-resources/legislative-summaries/2022-legislative-summaries.html) |
| Texas | 30/60/25 | 2011-01-01 | 25/50/25 | BI only | SB 502, 80th Legislature (2007) | official | [source](https://www.tdi.texas.gov/bulletins/2010/cc46.html) |
| Utah | 30/65/25 | 2025-01-01 | 25/65/15 | BI+PD | see source | official | [source](https://le.utah.gov/xcode/Title31A/Chapter22/C31A-22-S304_2023050320230503.pdf) |
| Vermont | 25/50/10 | 1999-01-01 (only amendment to 23 V.S.A. 800 between 1989 and 2011) | 20/40/10 | BI only | 1997, No. 117 (Adj. Sess.), s. 33 | inferred | [source](https://legislature.vermont.gov/statutes/section/23/011/00800) |
| Virginia | 50/100/25 | 2025-01-01 | 30/60/20 | BI+PD | see source | official | [source](https://www.dmv.virginia.gov/vehicles/insurance-requirements) |
| Washington | 25/50/10 | 1980-09-01 | 15/30/5 | BI+PD | Laws 1980, ch. 117 | official | [source](https://leg.wa.gov/media/s5ahspa4/1980c117.pdf) |
| West Virginia | 25/50/25 | 2016-01-01 | 20/40/10 | BI+PD | 2015 HB 2790 | official | [source](https://www.wvlegislature.gov/Bill_Text_HTML/2015_SESSIONS/RS/Bills/HB2790%20SUB%20ENR.htm) |
| Wisconsin | 25/50/10 | 2011-11-01 (policies newly issued or renewed on or after) | 50/100/15 | DECREASE | 2011 Wisconsin Act 14 | official | [source](https://docs.legis.wisconsin.gov/2011/related/lcactmemo/act014) |
| Wyoming | 25/50/20 | between 1980 and 1995 | 10/20/5 | BI+PD | not found | bracket | [source](https://oppaga.fl.gov/Documents/Reports/95-15.pdf) |

## License and credit

The data files are under the MIT license, like the rest of this repository. The map is CC BY 4.0. Please credit Insurance Panda (https://www.insurancepanda.com/).

> **Disclaimer:** For education and research only. Always confirm current legal minimums with your state DMV or Department of Insurance. Insurance Panda is an independent comparison and education service, not an insurance company or underwriter.
