'use strict';

const minimums = require('./data/state_minimums_2026.json');
const fault = require('./data/no_fault_and_sr22_2026.json');
const changed = require('./data/minimum_limits_last_changed_2026.json');
const pdPrice = require('./data/property_damage_minimum_vs_new_car_price_2026.json');
const laws = require('./data/car_insurance_laws_effective_2027.json');
const uninsuredPenalties = require('./data/uninsured_driving_penalties_2026.json');
const ratingFactorRules = require('./data/us_auto_insurance_rating_factor_restrictions_2026.json');
const newResident = require('./data/new_resident_license_registration_deadlines_2026.json');
const pkg = require('./package.json');

const states = minimums.states;
const faultSystems = fault.records;
const lastChanged = changed.states;
const propertyDamageVsCarPrice = pdPrice.states;
const laws2027 = laws.laws;
const newResidentDeadlines = newResident.rows;

function key(value) {
  return String(value == null ? '' : value).trim().toLowerCase();
}

function find(list, query) {
  const k = key(query);
  if (!k) return null;
  return list.find((row) => key(row.abbreviation) === k || key(row.state) === k) || null;
}

/** Minimum liability limits and other required coverage for one state. */
function getMinimums(query) {
  const row = find(states, query);
  return row ? Object.assign({}, row) : null;
}

/** Fault system and SR-22 / FR-44 filing type for one state. */
function getFaultSystem(query) {
  const row = find(faultSystems, query);
  return row ? Object.assign({}, row) : null;
}

/** Everything the dataset has on one state, merged into a single object. */
function getState(query) {
  const m = getMinimums(query);
  if (!m) return null;
  const f = getFaultSystem(query);
  if (f) {
    m.fault_system = f.fault_system;
    m.sr22_filing_type = f.sr22_filing_type;
    m.uses_fr44 = f.uses_fr44;
    m.filing_notes = f.notes;
  }
  return m;
}

/** When one state last changed its minimum liability limits, with the law and source. */
function getLastChanged(query) {
  const row = find(lastChanged, query);
  return row ? Object.assign({}, row) : null;
}

/** One state's property damage minimum next to the average new-vehicle price. */
function getPropertyDamageVsCarPrice(query) {
  const row = find(propertyDamageVsCarPrice, query);
  return row ? Object.assign({}, row) : null;
}

/** Car insurance laws taking effect in 2027 in one state. An empty array when there are none. */
function getLaws2027(query) {
  const k = key(query);
  if (!k) return [];
  return laws2027
    .filter((row) => key(row.abbreviation) === k || key(row.state) === k)
    .map((row) => Object.assign({}, row));
}

/** Penalties for driving without insurance in one state: fines, jail, suspensions and SR-22 rules. */
function getUninsuredPenalties(query) {
  const row = find(uninsuredPenalties, query);
  return row ? Object.assign({}, row) : null;
}

/** Which non-driving rating factors (credit, gender, age, ZIP code and others) one state restricts. */
function getRatingFactorRules(query) {
  const row = find(ratingFactorRules, query);
  return row ? Object.assign({}, row) : null;
}

/** How long a new resident of one state has to get a local driver license and register a car. */
function getNewResidentDeadlines(query) {
  const row = find(newResidentDeadlines, query);
  return row ? Object.assign({}, row) : null;
}

exports.version = pkg.version;
exports.lastVerified = minimums.last_verified;
exports.doi = '10.5281/zenodo.24434169';
exports.publisher = 'Insurance Panda';
exports.homepage = pkg.homepage;
exports.disclaimer = minimums.disclaimer;
exports.states = states;
exports.faultSystems = faultSystems;
exports.lastChanged = lastChanged;
exports.getMinimums = getMinimums;
exports.getFaultSystem = getFaultSystem;
exports.getState = getState;
exports.getLastChanged = getLastChanged;
exports.propertyDamageVsCarPrice = propertyDamageVsCarPrice;
exports.referencePrices = pdPrice.reference_prices;
exports.getPropertyDamageVsCarPrice = getPropertyDamageVsCarPrice;
exports.laws2027 = laws2027;
exports.getLaws2027 = getLaws2027;
exports.uninsuredPenalties = uninsuredPenalties;
exports.getUninsuredPenalties = getUninsuredPenalties;
exports.ratingFactorRules = ratingFactorRules;
exports.getRatingFactorRules = getRatingFactorRules;
exports.newResidentDeadlines = newResidentDeadlines;
exports.getNewResidentDeadlines = getNewResidentDeadlines;
