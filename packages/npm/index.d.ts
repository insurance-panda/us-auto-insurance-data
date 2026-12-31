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

export interface PropertyDamageVsCarPrice {
  state: string;
  abbreviation: string;
  property_damage_minimum_usd: number;
  liability_shorthand: string;
  /** The minimum as a percentage of the average new-vehicle price. */
  share_of_avg_new_vehicle_price_pct: number;
  shortfall_vs_avg_new_vehicle_usd: number;
  avg_new_vehicle_price_as_multiple_of_minimum: number;
  /** "yes" or "no". */
  covers_avg_used_listing_price: string;
  shortfall_vs_avg_used_listing_usd: number;
  covers_avg_compact_car_price: string;
  covers_avg_pd_liability_claim: string;
  note: string;
  official_source: string;
  official_source_url: string;
}

export interface UninsuredPenalties {
  state: string;
  abbreviation: string;
  insurance_required: string;
  /** How the law classifies driving uninsured. */
  offense_type: string;
  /** Base fine as written in the law, before court costs. Text, for example "$100 to $250". */
  fine_first_offense: string;
  fine_repeat_offense: string;
  /** Whether the statute allows jail, and the maximum. */
  jail_possible: string;
  license_suspension: string;
  registration_suspension: string;
  reinstatement_fees: string;
  sr22_required_after_offense: string;
  sr22_duration: string;
  electronic_verification: string;
  primary_statute: string;
  source_url: string;
  /** "high" or "medium". */
  confidence: string;
  notes: string;
}

export interface RatingFactorRules {
  state: string;
  abbreviation: string;
  /** How many of the seven factors are coded "banned" and "restricted". */
  factors_banned: number;
  factors_restricted: number;
  /** Each rule is "banned", "restricted", "support_required", "guidance_only", "allowed_proposed_ban" or "none_found". */
  credit_score_rule: string;
  /** "barred", "renewal_increases", "other_rate_limit", "issue_or_end_policy_only", "guidance_only" or "none". */
  credit_limit_type: string;
  gender_rule: string;
  age_rule: string;
  marital_status_rule: string;
  education_occupation_rule: string;
  zip_code_rule: string;
  homeownership_rule: string;
  credit_citation: string;
  other_factors_citation: string;
  primary_legal_citation: string;
  /** Links separated by " | ". Empty when no rule was found. */
  source_urls: string;
  notes_2026: string;
}

export interface NewResidentDeadlines {
  state: string;
  abbreviation: string;
  /** Days a new resident has to get an in-state license. 0 means no grace period; null means the state gives no number. */
  license_deadline_days: number | null;
  /** The same deadline as text, for example "30 days", "On becoming a resident" or "Not stated". */
  license_deadline: string;
  /** Where the number comes from: "agency page", "statute", "derived from residency definition" or "not stated". */
  license_basis: string;
  license_rule: string;
  license_source_url: string;
  /** Days a new resident has to register a car. 0 means no grace period; null means the state gives no number. */
  registration_deadline_days: number | null;
  registration_deadline: string;
  registration_basis: string;
  registration_rule: string;
  registration_source_url: string;
  /** What the state's page says new residents need for insurance. "Not stated on the pages checked" when it says nothing. */
  insurance_rule: string;
  insurance_source_url: string;
  exemptions_and_notes: string;
  caveat: string;
  /** Date the sources were read (YYYY-MM-DD). */
  checked_on: string;
}

export interface Law2027 {
  state: string;
  abbreviation: string;
  /** Date the law takes effect (YYYY-MM-DD). */
  effective_date: string;
  topic: string;
  what_changes: string;
  law: string;
  bill: string;
  /** Date the governor approved it, or year and month when the day is not confirmed. May be empty. */
  approved: string;
  source: string;
  source_url: string;
  /** "official" or "secondary". */
  confidence: string;
  notes: string;
}

export interface StateRecord extends StateMinimums {
  fault_system?: string;
  sr22_filing_type?: string;
  uses_fr44?: boolean;
  filing_notes?: string;
}

/** Package and dataset version, for example "2026.10.0". */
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

/** Each state's property damage minimum next to the average new-vehicle price (51 rows). */
export const propertyDamageVsCarPrice: PropertyDamageVsCarPrice[];
/** The prices the comparison uses, with the month and source for each. */
export const referencePrices: Record<string, string | number>;
export function getPropertyDamageVsCarPrice(query: string): PropertyDamageVsCarPrice | null;

/** State car insurance laws taking effect in 2027. */
export const laws2027: Law2027[];
/** Laws for one state. An empty array when there are none. */
export function getLaws2027(query: string): Law2027[];

/** Penalties for driving without insurance in each state and D.C. (51 rows). "Not confirmed" means no reliable source was found. */
export const uninsuredPenalties: UninsuredPenalties[];
export function getUninsuredPenalties(query: string): UninsuredPenalties | null;

/** Non-driving rating factor restrictions in each state and D.C. (51 rows). */
export const ratingFactorRules: RatingFactorRules[];
export function getRatingFactorRules(query: string): RatingFactorRules | null;

/** License and registration deadlines for new residents of each state and D.C. (51 rows). */
export const newResidentDeadlines: NewResidentDeadlines[];
export function getNewResidentDeadlines(query: string): NewResidentDeadlines | null;
