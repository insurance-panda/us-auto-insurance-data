// Package usautoinsurance gives Go programs the Insurance Panda open data on
// U.S. state car insurance laws: minimum liability limits, fault systems and
// SR-22 rules, when each state last changed its minimums, penalties for
// driving uninsured, rating factor restrictions, and how long new residents
// have to get a license and register a car.
//
// The data is embedded at build time, so lookups need no network access.
// Each row is a Row (a map of column name to value) with the same column
// names as the CSV and JSON files in the data folder of this repository.
//
// Data: CC BY 4.0, Insurance Panda (https://www.insurancepanda.com/data/).
// This is a research summary, not legal advice. Check the source URL in
// each row before relying on a number.
package usautoinsurance

import (
	"embed"
	"encoding/json"
	"fmt"
	"strings"
	"sync"
)

//go:embed data/*.json
var files embed.FS

// Version is the dataset release this module was built from.
const Version = "2026.10.0"

// Row is one record, keyed by the column names used in the CSV and JSON files.
type Row map[string]any

// String returns a column as text, or "" when it is missing or null.
func (r Row) String(col string) string {
	v, ok := r[col]
	if !ok || v == nil {
		return ""
	}
	if s, ok := v.(string); ok {
		return s
	}
	return fmt.Sprint(v)
}

// Int returns a numeric column as an int. ok is false when the value is
// missing, null or not a number (for example a deadline the state does not
// publish).
func (r Row) Int(col string) (n int, ok bool) {
	f, ok := r[col].(float64)
	if !ok {
		return 0, false
	}
	return int(f), true
}

type table struct {
	file string
	key  string // "" when the file is a top-level array
}

var tables = map[string]table{
	"minimums":        {"state_minimums_2026.json", "states"},
	"fault":           {"no_fault_and_sr22_2026.json", "records"},
	"last_changed":    {"minimum_limits_last_changed_2026.json", "states"},
	"pd_vs_car_price": {"property_damage_minimum_vs_new_car_price_2026.json", "states"},
	"laws_2027":       {"car_insurance_laws_effective_2027.json", "laws"},
	"uninsured":       {"uninsured_driving_penalties_2026.json", ""},
	"rating_factors":  {"us_auto_insurance_rating_factor_restrictions_2026.json", ""},
	"new_resident":    {"new_resident_license_registration_deadlines_2026.json", "rows"},
}

var (
	once   sync.Once
	loaded map[string][]Row
	errLd  error
)

func load() (map[string][]Row, error) {
	once.Do(func() {
		loaded = map[string][]Row{}
		for name, t := range tables {
			b, err := files.ReadFile("data/" + t.file)
			if err != nil {
				errLd = err
				return
			}
			var rows []Row
			if t.key == "" {
				err = json.Unmarshal(b, &rows)
			} else {
				var obj map[string]json.RawMessage
				if err = json.Unmarshal(b, &obj); err == nil {
					err = json.Unmarshal(obj[t.key], &rows)
				}
			}
			if err != nil {
				errLd = fmt.Errorf("%s: %w", t.file, err)
				return
			}
			loaded[name] = rows
		}
	})
	return loaded, errLd
}

func all(name string) []Row {
	m, err := load()
	if err != nil {
		panic("usautoinsurance: embedded data is broken: " + err.Error())
	}
	out := make([]Row, len(m[name]))
	for i, r := range m[name] {
		c := Row{}
		for k, v := range r {
			c[k] = v
		}
		out[i] = c
	}
	return out
}

func norm(s string) string { return strings.ToLower(strings.TrimSpace(s)) }

func find(name, state string) (Row, bool) {
	k := norm(state)
	if k == "" {
		return nil, false
	}
	for _, r := range all(name) {
		if norm(r.String("abbreviation")) == k || norm(r.String("state")) == k {
			return r, true
		}
	}
	return nil, false
}

// Minimums returns one state's minimum liability limits and other required
// coverage. state can be a name ("Texas") or postal code ("TX").
func Minimums(state string) (Row, bool) { return find("minimums", state) }

// FaultSystem returns one state's fault system and SR-22 / FR-44 filing type.
func FaultSystem(state string) (Row, bool) { return find("fault", state) }

// LastChanged returns when one state last changed its minimum liability
// limits, with the law and source.
func LastChanged(state string) (Row, bool) { return find("last_changed", state) }

// PropertyDamageVsCarPrice returns one state's property damage minimum next
// to the average new-vehicle price.
func PropertyDamageVsCarPrice(state string) (Row, bool) { return find("pd_vs_car_price", state) }

// UninsuredPenalties returns the penalties for driving without insurance in
// one state: fines, jail, suspensions and SR-22 rules.
func UninsuredPenalties(state string) (Row, bool) { return find("uninsured", state) }

// RatingFactorRules returns which rating factors (credit, gender, age and
// others) one state restricts or bans.
func RatingFactorRules(state string) (Row, bool) { return find("rating_factors", state) }

// NewResidentDeadlines returns how many days a new resident of one state has
// to get an in-state driver license and to register a vehicle. A deadline of
// 0 means no grace period; a missing number means the state does not publish
// one (Row.Int returns ok=false).
func NewResidentDeadlines(state string) (Row, bool) { return find("new_resident", state) }

// Laws2027 returns the car insurance laws taking effect in 2027 in one state.
// The slice is empty when there are none.
func Laws2027(state string) []Row {
	k := norm(state)
	var out []Row
	for _, r := range all("laws_2027") {
		if k != "" && (norm(r.String("abbreviation")) == k || norm(r.String("state")) == k) {
			out = append(out, r)
		}
	}
	return out
}

// All returns every row of one table. Table names: minimums, fault,
// last_changed, pd_vs_car_price, laws_2027, uninsured, rating_factors,
// new_resident. It returns nil for an unknown name.
func All(tableName string) []Row {
	if _, ok := tables[tableName]; !ok {
		return nil
	}
	return all(tableName)
}

// Tables lists the table names All accepts.
func Tables() []string {
	return []string{"minimums", "fault", "last_changed", "pd_vs_car_price", "laws_2027", "uninsured", "rating_factors", "new_resident"}
}
