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

console.log('ok: ' + data.states.length + ' jurisdictions, version ' + data.version);
