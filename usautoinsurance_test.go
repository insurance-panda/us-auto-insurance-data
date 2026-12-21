package usautoinsurance

import "testing"

func TestCounts(t *testing.T) {
	for _, name := range []string{"minimums", "fault", "last_changed", "pd_vs_car_price", "uninsured", "rating_factors", "new_resident"} {
		if n := len(All(name)); n != 51 {
			t.Errorf("%s: %d rows, want 51", name, n)
		}
	}
	if All("nope") != nil {
		t.Error("unknown table should be nil")
	}
}

func TestNewResident(t *testing.T) {
	r, ok := NewResidentDeadlines("sc")
	if !ok {
		t.Fatal("sc missing")
	}
	if n, ok := r.Int("license_deadline_days"); !ok || n != 45 {
		t.Errorf("SC license = %d %v, want 45", n, ok)
	}
	az, _ := NewResidentDeadlines("Arizona")
	if n, ok := az.Int("registration_deadline_days"); !ok || n != 0 {
		t.Errorf("AZ registration = %d %v, want 0", n, ok)
	}
	ok2, _ := NewResidentDeadlines("OK")
	if _, ok := ok2.Int("license_deadline_days"); ok {
		t.Error("OK license should be not stated")
	}
	wy, _ := NewResidentDeadlines("WY")
	if n, _ := wy.Int("license_deadline_days"); n != 365 {
		t.Errorf("WY license = %d, want 365", n)
	}
	if _, ok := NewResidentDeadlines("Narnia"); ok {
		t.Error("Narnia found")
	}
}

func TestOthers(t *testing.T) {
	if _, ok := Minimums("TX"); !ok {
		t.Error("TX minimums missing")
	}
	if r, ok := FaultSystem("florida"); !ok || r.String("state") != "Florida" {
		t.Error("FL fault missing")
	}
	if _, ok := UninsuredPenalties("AL"); !ok {
		t.Error("AL penalties missing")
	}
	// rows are copies, so edits do not leak back into the package
	r, _ := Minimums("TX")
	r["state"] = "changed"
	r2, _ := Minimums("TX")
	if r2.String("state") != "Texas" {
		t.Error("rows are not copies")
	}
}
