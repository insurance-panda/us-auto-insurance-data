'use strict';

const minimums = require('./data/state_minimums_2026.json');
const fault = require('./data/no_fault_and_sr22_2026.json');
const changed = require('./data/minimum_limits_last_changed_2026.json');
const pkg = require('./package.json');

const states = minimums.states;
const faultSystems = fault.records;
const lastChanged = changed.states;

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
