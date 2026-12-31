import us_auto_insurance_data as d

rows = d.load_minimums()
assert len(rows) == 51, len(rows)
assert len(d.load_fault_systems()) == 51
assert len({r["abbreviation"] for r in rows}) == 51

tx = d.get_state("tx")
assert tx["state"] == "Texas"
assert tx["liability_shorthand"] == "30/60/25"
assert tx["bodily_injury_per_person_usd"] == 30000
assert tx["official_source_url"].startswith("https://")
assert tx["fault_system"]

assert d.get_minimums("District of Columbia")["abbreviation"] == "DC"
assert d.get_state("Narnia") is None
assert d.get_state("") is None
assert d.data_path("state_minimums_2026.csv").read_text(encoding="utf-8").count("\n") >= 51

changed = d.load_last_changed()
assert len(changed) == 51, len(changed)
wa = d.get_last_changed("WA")
assert wa["in_force_since"] == "1980-09-01"
assert wa["year_latest"] == 1980
assert wa["source_url"].startswith("https://")
assert d.get_last_changed("Narnia") is None
assert all(r["year_earliest"] <= r["year_latest"] for r in changed)
assert d.data_path("minimum_limits_last_changed_2026.csv").read_text(encoding="utf-8").count("\n") >= 51

pd_rows = d.load_pd_vs_car_price()
assert len(pd_rows) == 51, len(pd_rows)
assert d.get_pd_vs_car_price("pa")["property_damage_minimum_usd"] == 5000
assert d.get_pd_vs_car_price("Narnia") is None

laws = d.load_laws_2027()
assert len(laws) >= 10, len(laws)
assert all(r["effective_date"].startswith("2027-") and r["source_url"].startswith("https://") for r in laws)
assert len(d.get_laws_2027("TN")) == 2
assert len(d.get_laws_2027("tennessee")) == 2
assert d.get_laws_2027("Narnia") == []
assert d.get_laws_2027("DC")[0]["effective_date"] == "2027-10-01"
assert len(laws) == 15, len(laws)
assert len(d.get_laws_2027("VA")) == 1
assert "38.2-2235" in str(d.get_laws_2027("Virginia")[0])
assert d.data_path("car_insurance_laws_effective_2027.csv").read_text(encoding="utf-8").count("\n") >= 10

pen = d.load_uninsured_penalties()
assert len(pen) == 51, len(pen)
assert d.get_uninsured_penalties("de")["fine_first_offense"] == "$1,500 to $2,000"
assert d.get_uninsured_penalties("Ohio")["sr22_duration"].startswith("1 year")
assert d.get_uninsured_penalties("Narnia") is None
assert all(r["source_url"].startswith("https://") and r["confidence"] in ("high", "medium") for r in pen)
assert d.data_path("uninsured_driving_penalties_2026.csv").read_text(encoding="utf-8").count("\n") >= 51

rules = d.load_rating_factor_rules()
assert len(rules) == 51, len(rules)
assert d.get_rating_factor_rules("ca")["credit_score_rule"] == "banned"
assert d.get_rating_factor_rules("ca")["homeownership_rule"] == "banned"
assert d.get_rating_factor_rules("Alabama")["gender_rule"] == "none_found"
assert d.get_rating_factor_rules("NY")["zip_code_rule"] == "restricted"
assert sum(r["credit_score_rule"] == "banned" for r in rules) == 3
assert sum(r["credit_score_rule"] == "restricted" for r in rules) == 42
assert sum(r["factors_banned"] > 0 for r in rules) == 6
assert d.get_rating_factor_rules("Narnia") is None
assert d.data_path("us_auto_insurance_rating_factor_restrictions_2026.csv").read_text(encoding="utf-8").count("\n") >= 51

nr = d.load_new_resident_deadlines()
assert len(nr) == 51, len(nr)
assert d.get_new_resident_deadlines("sc")["license_deadline_days"] == 45
assert d.get_new_resident_deadlines("Arizona")["registration_deadline_days"] == 0
assert d.get_new_resident_deadlines("OK")["license_deadline_days"] is None
assert d.get_new_resident_deadlines("Wyoming")["license_deadline_days"] == 365
assert d.get_new_resident_deadlines("Narnia") is None
assert d.data_path("new_resident_license_registration_deadlines_2026.csv").read_text(encoding="utf-8").count("\n") >= 51

meta = d.metadata()
assert meta["version"] == d.__version__
print("ok:", len(rows), "jurisdictions, version", d.__version__, "checked", meta["last_verified"])
