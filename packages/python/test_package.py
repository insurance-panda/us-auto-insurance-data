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

meta = d.metadata()
assert meta["version"] == d.__version__
print("ok:", len(rows), "jurisdictions, version", d.__version__, "checked", meta["last_verified"])
