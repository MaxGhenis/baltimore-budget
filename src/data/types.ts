export interface BudgetState {
  // Revenue controls
  propertyTaxRate: number
  incomeTaxRate: number
  energyTaxPercent: number
  homesteadCap: number
  eliminateTargetedHomeowners: boolean

  // Meds & Eds
  medsEdsFullPropertyTax: boolean
  medsEdsPayForServices: boolean

  // Agency spending (percent change from baseline, -50 to +50)
  agencyChanges: number[]

  // Reforms
  childBenefitAge: number
  childBenefitAmount: number // monthly per child
  babyBonus: number
  bikeLanesMiles: number
  vacantRehabHomes: number
  publicHousingUnits: number
  circulatorReduceHeadways: boolean
  circulatorNewRoutes: number
  busLanesMiles: number
  waterTaxiFree: boolean
  waterTaxiNewRoute: boolean
}

export interface BudgetResults {
  // Revenue changes (millions)
  propertyTaxChange: number
  incomeTaxChange: number
  energyTaxChange: number
  medsEdsRevenueChange: number
  totalRevenueChange: number

  // Revenue totals
  newPropertyTaxRevenue: number
  newIncomeTaxRevenue: number
  newEnergyTaxRevenue: number

  // Spending changes
  agencySpendingChanges: number[] // per-agency change in millions
  agencyNewBudgets: number[] // per-agency new budget
  totalAgencyChange: number
  homesteadChange: number
  newHomesteadCost: number
  targetedHomeownersChange: number

  // Reform costs
  childBenefitCost: number
  babyBonusCost: number
  bikeLanesCost: number
  vacantRehabCost: number
  publicHousingCost: number
  circulatorHeadwaysCost: number
  circulatorRoutesCost: number
  busLanesCost: number
  waterTaxiCost: number
  totalReformsCost: number

  totalSpendingChange: number
  netBalance: number
}

export const defaultBudgetState: BudgetState = {
  propertyTaxRate: 2.25,
  incomeTaxRate: 3.2,
  energyTaxPercent: 0,
  homesteadCap: 4.0,
  eliminateTargetedHomeowners: false,
  medsEdsFullPropertyTax: false,
  medsEdsPayForServices: false,
  agencyChanges: new Array(14).fill(0),
  childBenefitAge: 0,
  childBenefitAmount: 0,
  babyBonus: 0,
  bikeLanesMiles: 0,
  vacantRehabHomes: 0,
  publicHousingUnits: 0,
  circulatorReduceHeadways: false,
  circulatorNewRoutes: 0,
  busLanesMiles: 0,
  waterTaxiFree: false,
  waterTaxiNewRoute: false,
}
