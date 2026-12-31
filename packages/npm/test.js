'use strict';
const assert = require('assert');
const data = require('./index.js');

assert.strictEqual(data.states.length, 51);
assert.strictEqual(data.faultSystems.length, 51);
assert.strictEqual(data.version, require('./package.json').version);

const tx = data.getState('tx');
assert.strictEqual(tx.state, 'Texas');
assert.strictEqual(tx.liability_shorthand, '30/60/25');
assert.strictEqual(tx.bodily_injury_per_person_usd, 30000);
assert.ok(/^https:\/\//.test(tx.official_source_url));
assert.ok(tx.fault_system);

assert.strictEqual(data.getMinimums('District of Columbia').abbreviation, 'DC');
assert.strictEqual(data.getState('Narnia'), null);
assert.strictEqual(data.getState(''), null);

for (const row of data.states) {
  assert.ok(row.abbreviation && row.abbreviation.length === 2, row.state);
  assert.ok(row.official_source_url, row.state);
}
const abbrs = new Set(data.states.map((r) => r.abbreviation));
assert.strictEqual(abbrs.size, 51);

assert.strictEqual(data.lastChanged.length, 51);
const wa = data.getLastChanged('WA');
assert.strictEqual(wa.in_force_since, '1980-09-01');
assert.strictEqual(wa.year_latest, 1980);
assert.ok(/^https:\/\//.test(wa.source_url));
assert.strictEqual(data.getLastChanged('Narnia'), null);
for (const row of data.lastChanged) {
  assert.ok(row.year_earliest <= row.year_latest, row.state);
  assert.ok(row.source_url, row.state);
}

assert.strictEqual(data.propertyDamageVsCarPrice.length, 51);
const pa = data.getPropertyDamageVsCarPrice('pa');
assert.strictEqual(pa.property_damage_minimum_usd, 5000);
assert.ok(data.referencePrices.avg_new_vehicle_price_usd > 40000);
assert.strictEqual(data.getPropertyDamageVsCarPrice('Narnia'), null);

assert.ok(data.laws2027.length >= 10);
for (const row of data.laws2027) {
  assert.ok(/^2027-\d\d-\d\d$/.test(row.effective_date), row.state);
  assert.ok(/^https:\/\//.test(row.source_url), row.state);
}
const tn = data.getLaws2027('TN');
assert.strictEqual(tn.length, 2);
assert.strictEqual(data.getLaws2027('Tennessee').length, 2);
assert.deepStrictEqual(data.getLaws2027('Narnia'), []);
assert.strictEqual(data.getLaws2027('DC')[0].effective_date, '2027-10-01');
assert.strictEqual(data.laws2027.length, 15);
assert.strictEqual(data.getLaws2027('VA').length, 1);
assert.ok(/38\.2-2235/.test(JSON.stringify(data.getLaws2027('Virginia')[0])));

assert.strictEqual(data.uninsuredPenalties.length, 51);
const de = data.getUninsuredPenalties('de');
assert.strictEqual(de.state, 'Delaware');
assert.strictEqual(de.fine_first_offense, '$1,500 to $2,000');
assert.strictEqual(data.getUninsuredPenalties('Ohio').sr22_duration.indexOf('1 year'), 0);
assert.strictEqual(data.getUninsuredPenalties('Narnia'), null);
for (const row of data.uninsuredPenalties) {
  assert.ok(/^https:\/\//.test(row.source_url), row.state);
  assert.ok(row.confidence === 'high' || row.confidence === 'medium', row.state);
}

assert.strictEqual(data.newResidentDeadlines.length, 51);
assert.strictEqual(data.getNewResidentDeadlines('sc').license_deadline_days, 45);
assert.strictEqual(data.getNewResidentDeadlines('Arizona').registration_deadline_days, 0);
assert.strictEqual(data.getNewResidentDeadlines('OK').license_deadline_days, null);
assert.strictEqual(data.getNewResidentDeadlines('Narnia'), null);
const carFirst = data.newResidentDeadlines.filter((r) => r.registration_deadline_days !== null && r.license_deadline_days !== null && r.registration_deadline_days < r.license_deadline_days);
assert.strictEqual(carFirst.length, 11);
assert.strictEqual(data.ratingFactorRules.length, 51);
const caRules = data.getRatingFactorRules('ca');
assert.strictEqual(caRules.state, 'California');
assert.strictEqual(caRules.credit_score_rule, "banned");
assert.strictEqual(caRules.homeownership_rule, 'banned');
assert.strictEqual(data.getRatingFactorRules('Alabama').gender_rule, 'none_found');
assert.strictEqual(data.getRatingFactorRules('NY').zip_code_rule, 'restricted');
assert.strictEqual(data.ratingFactorRules.filter((r) => r.credit_score_rule === 'banned').length, 3);
assert.strictEqual(data.ratingFactorRules.filter((r) => r.credit_score_rule === 'restricted').length, 42);
assert.strictEqual(data.ratingFactorRules.filter((r) => r.factors_banned > 0).length, 6);
assert.strictEqual(data.getRatingFactorRules('Narnia'), null);
for (const row of data.ratingFactorRules) {
  assert.ok(row.credit_score_rule && row.primary_legal_citation, row.state);
}

console.log('ok: ' + data.states.length + ' jurisdictions, version ' + data.version);
