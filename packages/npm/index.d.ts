export interface StateMinimums {
  state: string;
  abbreviation: string;
  mandatory_insurance: boolean;
  /** Liability limits in thousands of dollars, for example "25/50/25". */
  liability_shorthand: string;
  bodily_injury_per_person_usd: number;
  bodily_injury_per_accident_usd: number;
  property_damage_per_accident_usd: number;
  /** Other coverage the state requires, such as PIP or uninsured motorist. */
  additional_requirements: string;
  notes: string;
  official_source: string;
  official_source_url: string;
}

export interface FaultSystem {
  state: string;
  abbreviation: string;
  fault_system: string;
  sr22_filing_type: string;
  uses_fr44: boolean;
  liability_shorthand_2026: string;
  notes: string;
}

export interface LastChanged {
  state: string;
  abbreviation: string;
  /** Current minimum liability limits in thousands of dollars, for example "25/50/10". */
  liability_shorthand_2026: string;
  /** Date or year the current limits took effect. A range or note where the date is not confirmed. */
  in_force_since: string;
  year_earliest: number;
  year_latest: number;
  previous_limits: string;
  /** "BI+PD", "BI only", "PD only", "DECREASE" or "none found". */
  what_changed: string;
  law: string;
  source_url: string;
  /** "official", "inferred", "secondary" or "bracket". */
  confidence: string;
  cpi_multiplier_low: number;
  cpi_multiplier_high: number;
  limits_if_indexed_low: string;
  limits_if_indexed_high: string;
  notes: string;
}

export interface StateRecord extends StateMinimums {
  fault_system?: string;
  sr22_filing_type?: string;
  uses_fr44?: boolean;
  filing_notes?: string;
}

/** Package and dataset version, for example "2026.5.1". */
export const version: string;
/** Date the limits were last checked against official state sources (YYYY-MM-DD). */
export const lastVerified: string;
/** DOI of the archived dataset on Zenodo. */
export const doi: string;
export const publisher: string;
export const homepage: string;
export const disclaimer: string;

/** Minimum requirements for all 50 states and Washington, D.C. (51 rows). */
export const states: StateMinimums[];
/** Fault system and SR-22 / FR-44 filing type for the same 51 jurisdictions. */
export const faultSystems: FaultSystem[];
/** When each state last changed its minimum liability limits (51 rows). */
export const lastChanged: LastChanged[];

/** Look up by two-letter abbreviation or full state name. Not case sensitive. */
export function getMinimums(query: string): StateMinimums | null;
export function getFaultSystem(query: string): FaultSystem | null;
export function getState(query: string): StateRecord | null;
export function getLastChanged(query: string): LastChanged | null;
