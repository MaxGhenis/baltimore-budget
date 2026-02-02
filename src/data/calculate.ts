import type { BudgetState, BudgetResults } from './types'
import {
  CURRENT_PROPERTY_TAX_RATE,
  PROPERTY_TAX_REVENUE,
  CURRENT_INCOME_TAX_RATE,
  INCOME_TAX_REVENUE,
  CURRENT_ENERGY_TAX_REVENUE,
  CURRENT_HOMESTEAD_CAP,
  MAX_HOMESTEAD_CAP,
  HOMESTEAD_COST_AT_4PCT,
  HOMESTEAD_COST_AT_10PCT,
  TARGETED_HOMEOWNERS_CREDIT_COST,
  MEDS_EDS_FULL_PROPERTY_TAX,
  MEDS_EDS_SERVICES_COST,
  MEDS_EDS_CURRENT_PILOT,
  CHILDREN_PER_AGE,
  BABIES_PER_YEAR,
  BIKE_LANES_COST_PER_MILE,
  VACANT_HOME_REHAB_COST_PER_HOME,
  PUBLIC_HOUSING_COST_PER_UNIT,
  CIRCULATOR_HEADWAY_REDUCTION_EXISTING_COST,
  CIRCULATOR_ROUTE_BASE_COST,
  CIRCULATOR_ROUTE_REDUCED_HEADWAY_COST,
  BUS_LANES_COST_PER_MILE,
  WATER_TAXI_FREE_YEAR_ROUND,
  WATER_TAXI_ADDITIONAL_ROUTE,
  agencies,
} from './budget'

export function calculateBudget(state: BudgetState): BudgetResults {
  // Revenue calculations
  const propertyMultiplier = state.propertyTaxRate / CURRENT_PROPERTY_TAX_RATE
  const newPropertyTaxRevenue = PROPERTY_TAX_REVENUE * propertyMultiplier
  const propertyTaxChange = newPropertyTaxRevenue - PROPERTY_TAX_REVENUE

  const incomeMultiplier = state.incomeTaxRate / CURRENT_INCOME_TAX_RATE
  const newIncomeTaxRevenue = INCOME_TAX_REVENUE * incomeMultiplier
  const incomeTaxChange = newIncomeTaxRevenue - INCOME_TAX_REVENUE

  const energyMultiplier = 1 + state.energyTaxPercent / 100
  const newEnergyTaxRevenue = CURRENT_ENERGY_TAX_REVENUE * energyMultiplier
  const energyTaxChange = newEnergyTaxRevenue - CURRENT_ENERGY_TAX_REVENUE

  let medsEdsRevenueChange = 0
  if (state.medsEdsFullPropertyTax) {
    medsEdsRevenueChange += MEDS_EDS_FULL_PROPERTY_TAX - MEDS_EDS_CURRENT_PILOT
  }
  if (state.medsEdsPayForServices) {
    medsEdsRevenueChange += MEDS_EDS_SERVICES_COST - MEDS_EDS_CURRENT_PILOT
  }

  const totalRevenueChange =
    propertyTaxChange + incomeTaxChange + energyTaxChange + medsEdsRevenueChange

  // Spending: agency changes
  const agencySpendingChanges = agencies.map(
    (agency, i) => agency.budget * (state.agencyChanges[i] / 100)
  )
  const agencyNewBudgets = agencies.map(
    (agency, i) => agency.budget * (1 + state.agencyChanges[i] / 100)
  )
  const totalAgencyChange = agencySpendingChanges.reduce((sum, c) => sum + c, 0)

  // Homestead credit
  let newHomesteadCost: number
  if (state.homesteadCap <= CURRENT_HOMESTEAD_CAP) {
    newHomesteadCost = HOMESTEAD_COST_AT_4PCT
  } else if (state.homesteadCap >= MAX_HOMESTEAD_CAP) {
    newHomesteadCost = HOMESTEAD_COST_AT_10PCT
  } else {
    const pctBetween =
      (state.homesteadCap - CURRENT_HOMESTEAD_CAP) / (MAX_HOMESTEAD_CAP - CURRENT_HOMESTEAD_CAP)
    newHomesteadCost =
      HOMESTEAD_COST_AT_4PCT - pctBetween * (HOMESTEAD_COST_AT_4PCT - HOMESTEAD_COST_AT_10PCT)
  }
  const homesteadChange = newHomesteadCost - HOMESTEAD_COST_AT_4PCT

  // Targeted homeowners
  const targetedHomeownersChange = state.eliminateTargetedHomeowners
    ? -TARGETED_HOMEOWNERS_CREDIT_COST
    : 0

  // Reforms
  let childBenefitCost = 0
  if (state.childBenefitAge > 0 && state.childBenefitAmount > 0) {
    const numChildren = CHILDREN_PER_AGE * (state.childBenefitAge + 1)
    const annualCostPerChild = state.childBenefitAmount * 12
    childBenefitCost = (numChildren * annualCostPerChild) / 1000
  }

  const babyBonusCost = (state.babyBonus * BABIES_PER_YEAR) / 1_000_000
  const bikeLanesCost = state.bikeLanesMiles * BIKE_LANES_COST_PER_MILE
  const vacantRehabCost = state.vacantRehabHomes * VACANT_HOME_REHAB_COST_PER_HOME
  const publicHousingCost = state.publicHousingUnits * PUBLIC_HOUSING_COST_PER_UNIT

  const circulatorHeadwaysCost = state.circulatorReduceHeadways
    ? CIRCULATOR_HEADWAY_REDUCTION_EXISTING_COST
    : 0

  const circulatorRoutesCost = state.circulatorReduceHeadways
    ? state.circulatorNewRoutes * CIRCULATOR_ROUTE_REDUCED_HEADWAY_COST
    : state.circulatorNewRoutes * CIRCULATOR_ROUTE_BASE_COST

  const busLanesCost = state.busLanesMiles * BUS_LANES_COST_PER_MILE

  let waterTaxiCost = 0
  if (state.waterTaxiFree) waterTaxiCost += WATER_TAXI_FREE_YEAR_ROUND
  if (state.waterTaxiNewRoute) waterTaxiCost += WATER_TAXI_ADDITIONAL_ROUTE

  const totalReformsCost =
    childBenefitCost +
    babyBonusCost +
    bikeLanesCost +
    vacantRehabCost +
    publicHousingCost +
    circulatorHeadwaysCost +
    circulatorRoutesCost +
    busLanesCost +
    waterTaxiCost

  const totalSpendingChange =
    totalAgencyChange + homesteadChange + targetedHomeownersChange + totalReformsCost

  const netBalance = totalRevenueChange - totalSpendingChange

  return {
    propertyTaxChange,
    incomeTaxChange,
    energyTaxChange,
    medsEdsRevenueChange,
    totalRevenueChange,
    newPropertyTaxRevenue,
    newIncomeTaxRevenue,
    newEnergyTaxRevenue,
    agencySpendingChanges,
    agencyNewBudgets,
    totalAgencyChange,
    homesteadChange,
    newHomesteadCost,
    targetedHomeownersChange,
    childBenefitCost,
    babyBonusCost,
    bikeLanesCost,
    vacantRehabCost,
    publicHousingCost,
    circulatorHeadwaysCost,
    circulatorRoutesCost,
    busLanesCost,
    waterTaxiCost,
    totalReformsCost,
    totalSpendingChange,
    netBalance,
  }
}

export function formatCurrency(amountInMillions: number): string {
  if (Math.abs(amountInMillions) >= 1000) {
    return `$${(amountInMillions / 1000).toFixed(2)}B`
  }
  return `$${amountInMillions.toFixed(1)}M`
}

export function formatChange(change: number): { text: string; color: string } {
  if (change > 0) return { text: `+${formatCurrency(change)}`, color: '#16A34A' }
  if (change < 0) return { text: formatCurrency(change), color: '#DC2626' }
  return { text: formatCurrency(0), color: '#333333' }
}
