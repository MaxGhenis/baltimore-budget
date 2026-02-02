// Baltimore FY26 Budget Data
// All monetary values in millions unless otherwise noted

// Top-level budget figures
export const TOTAL_BUDGET = 4630
export const OPERATING_BUDGET = 3698
export const CAPITAL_BUDGET = 932
export const GENERAL_FUND = 2450

// Property tax
export const CURRENT_PROPERTY_TAX_RATE = 2.25 // per $100 assessed value
export const PROPERTY_TAX_REVENUE = 1200.3
export const PROPERTY_TAX_MIN = 1.0
export const PROPERTY_TAX_MAX = 2.5
export const PROPERTY_TAX_STEP = 0.05

// Income tax
export const CURRENT_INCOME_TAX_RATE = 3.2 // percent
export const INCOME_TAX_REVENUE = 499.593
export const MAX_INCOME_TAX_RATE = 3.3 // state law cap
export const INCOME_TAX_MIN = 1.0
export const INCOME_TAX_STEP = 0.1

// Energy tax
export const CURRENT_ENERGY_TAX_REVENUE = 51.8
export const ENERGY_TAX_MIN_PERCENT = -20
export const ENERGY_TAX_MAX_PERCENT = 20
export const ENERGY_TAX_STEP = 5

// Homestead credit
export const CURRENT_HOMESTEAD_CAP = 4.0 // percent
export const MAX_HOMESTEAD_CAP = 10.0 // state maximum
export const HOMESTEAD_COST_AT_4PCT = 23.2 // millions
export const HOMESTEAD_COST_AT_10PCT = 5.4 // millions

// Targeted homeowners credit
export const TARGETED_HOMEOWNERS_CREDIT_COST = 32.0

// Policy reform constants
export const CHILDREN_PER_AGE = 7.0 // thousands per age cohort
export const BIKE_LANES_COST_PER_MILE = 0.15
export const VACANT_HOME_REHAB_COST_PER_HOME = 0.15
export const TOTAL_VACANT_HOMES = 1200
export const CITY_OWNED_VACANT_HOMES = 1000
export const WATER_TAXI_FREE_YEAR_ROUND = 4
export const WATER_TAXI_ADDITIONAL_ROUTE = 1
export const BABIES_PER_YEAR = 7500
export const PUBLIC_HOUSING_COST_PER_UNIT = 0.3
export const CIRCULATOR_ROUTE_BASE_COST = 2.5
export const CIRCULATOR_ROUTE_REDUCED_HEADWAY_COST = 5.0
export const CIRCULATOR_EXISTING_ROUTES = 4
export const CIRCULATOR_HEADWAY_REDUCTION_EXISTING_COST = 10.0
export const BUS_LANES_COST_PER_MILE = 0.3

// Meds & Eds
export const MEDS_EDS_FULL_PROPERTY_TAX = 108.0
export const MEDS_EDS_SERVICES_COST = 47.7
export const MEDS_EDS_CURRENT_PILOT = 6.0

// Agency data
export interface Agency {
  name: string
  budget: number // General Fund in millions
  description: string
  isCritical: boolean
}

export const agencies: Agency[] = [
  { name: 'Equity and Civil Rights', budget: 6.0, description: 'Enforces anti-discrimination laws, investigates civil rights complaints, and promotes equity initiatives across city programs.', isCritical: false },
  { name: 'Finance', budget: 35.0, description: 'Manages city finances, payroll, tax collection, purchasing, and financial reporting.', isCritical: false },
  { name: 'Fire', budget: 339.0, description: 'Operates 37 fire stations responding to over 200,000 calls annually including fires, EMS, and rescues.', isCritical: true },
  { name: 'General Services', budget: 15.0, description: 'Maintains city buildings and facilities, manages vehicle fleet, provides building security, and handles repairs.', isCritical: false },
  { name: 'Health', budget: 55.6, description: 'Provides disease prevention, environmental health inspections, substance abuse programs, and maternal/child health services.', isCritical: true },
  { name: 'Human Resources', budget: 12.6, description: 'Manages employee hiring, benefits, training, labor relations, and workforce development programs.', isCritical: false },
  { name: 'Law', budget: 14.7, description: 'Serves as city legal department, representing Baltimore in lawsuits and providing legal advice to agencies.', isCritical: false },
  { name: 'Legislative References', budget: 2.4, description: 'Provides research, bill drafting, and administrative support to the Baltimore City Council.', isCritical: false },
  { name: 'Housing and Community Development', budget: 54.8, description: 'Manages affordable housing, community development, code enforcement, and vacant property programs.', isCritical: false },
  { name: 'Police', budget: 566.6, description: 'Provides law enforcement services citywide. Budget includes federal consent decree costs. Represents ~26% of General Fund.', isCritical: true },
  { name: 'Planning', budget: 8.5, description: 'Develops zoning regulations, reviews development projects, and creates long-range city plans.', isCritical: false },
  { name: 'Public Works', budget: 136.1, description: 'General Fund supports streets, trash collection, and administration. DPW also operates large enterprise funds (water/sewer) funded by user fees that cannot be redirected. Total budget: $774.7M (GF: $136.1M).', isCritical: true },
  { name: 'Recreation and Parks', budget: 61.3, description: 'Maintains parks, recreation centers, playgrounds, and public spaces; provides recreational programs.', isCritical: false },
  { name: 'Transportation', budget: 157.4, description: 'Manages streets, bridges, sidewalks, traffic signals, street lighting, and coordinates transit initiatives.', isCritical: false },
]
