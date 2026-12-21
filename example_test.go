package usautoinsurance_test

import (
	"fmt"

	usautoinsurance "github.com/insurance-panda/us-auto-insurance-data"
)

func ExampleNewResidentDeadlines() {
	r, ok := usautoinsurance.NewResidentDeadlines("TX")
	if !ok {
		return
	}
	lic, _ := r.Int("license_deadline_days")
	reg, _ := r.Int("registration_deadline_days")
	fmt.Printf("%s: license %d days, registration %d days\n", r.String("state"), lic, reg)
	// Output: Texas: license 90 days, registration 30 days
}

func ExampleMinimums() {
	r, _ := usautoinsurance.Minimums("Alabama")
	fmt.Println(r.String("abbreviation"))
	// Output: AL
}
