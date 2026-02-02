import { describe, it, expect } from 'vitest'
import { calculateBudget, formatCurrency, formatChange } from './calculate'
import { defaultBudgetState } from './types'

describe('calculateBudget', () => {
  it('returns zero changes for default state', () => {
    const result = calculateBudget(defaultBudgetState)
    expect(result.propertyTaxChange).toBeCloseTo(0)
    expect(result.incomeTaxChange).toBeCloseTo(0)
    expect(result.energyTaxChange).toBeCloseTo(0)
    expect(result.totalRevenueChange).toBeCloseTo(0)
    expect(result.totalSpendingChange).toBeCloseTo(0)
    expect(result.netBalance).toBeCloseTo(0)
  })

  it('calculates property tax increase correctly', () => {
    const state = { ...defaultBudgetState, propertyTaxRate: 2.5 }
    const result = calculateBudget(state)
    // 2.5 / 2.25 = 1.111..., revenue = 1200.3 * 1.111... = 1333.67
    expect(result.newPropertyTaxRevenue).toBeCloseTo(1333.67, 0)
    expect(result.propertyTaxChange).toBeGreaterThan(0)
  })

  it('calculates property tax decrease correctly', () => {
    const state = { ...defaultBudgetState, propertyTaxRate: 1.5 }
    const result = calculateBudget(state)
    expect(result.propertyTaxChange).toBeLessThan(0)
    // 1.5 / 2.25 = 0.667, revenue = 1200.3 * 0.667 = 800.2
    expect(result.newPropertyTaxRevenue).toBeCloseTo(800.2, 0)
  })

  it('calculates income tax at max rate', () => {
    const state = { ...defaultBudgetState, incomeTaxRate: 3.3 }
    const result = calculateBudget(state)
    // 3.3 / 3.2 = 1.03125, revenue = 499.593 * 1.03125 = 515.2
    expect(result.newIncomeTaxRevenue).toBeCloseTo(515.2, 0)
    expect(result.incomeTaxChange).toBeGreaterThan(0)
  })

  it('calculates energy tax adjustment', () => {
    const state = { ...defaultBudgetState, energyTaxPercent: 20 }
    const result = calculateBudget(state)
    // 51.8 * 1.2 = 62.16
    expect(result.newEnergyTaxRevenue).toBeCloseTo(62.16, 1)
    expect(result.energyTaxChange).toBeCloseTo(10.36, 1)
  })

  it('calculates meds/eds full property tax revenue', () => {
    const state = { ...defaultBudgetState, medsEdsFullPropertyTax: true }
    const result = calculateBudget(state)
    // 108 - 6 = 102
    expect(result.medsEdsRevenueChange).toBeCloseTo(102)
  })

  it('calculates meds/eds services cost revenue', () => {
    const state = { ...defaultBudgetState, medsEdsPayForServices: true }
    const result = calculateBudget(state)
    // 47.7 - 6 = 41.7
    expect(result.medsEdsRevenueChange).toBeCloseTo(41.7)
  })

  it('calculates agency spending increase', () => {
    const state = {
      ...defaultBudgetState,
      agencyChanges: [0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 0, 0, 0, 0], // Police +50%
    }
    const result = calculateBudget(state)
    // Police budget = 566.6, +50% = 283.3
    expect(result.agencySpendingChanges[9]).toBeCloseTo(283.3)
    expect(result.totalAgencyChange).toBeCloseTo(283.3)
  })

  it('calculates homestead credit change at max cap', () => {
    const state = { ...defaultBudgetState, homesteadCap: 10.0 }
    const result = calculateBudget(state)
    // Cost goes from 23.2 to 5.4, change = 5.4 - 23.2 = -17.8
    expect(result.homesteadChange).toBeCloseTo(-17.8)
    expect(result.newHomesteadCost).toBeCloseTo(5.4)
  })

  it('calculates targeted homeowners elimination', () => {
    const state = { ...defaultBudgetState, eliminateTargetedHomeowners: true }
    const result = calculateBudget(state)
    expect(result.targetedHomeownersChange).toBeCloseTo(-32)
  })

  it('calculates child benefit cost', () => {
    const state = { ...defaultBudgetState, childBenefitAge: 5, childBenefitAmount: 200 }
    const result = calculateBudget(state)
    // 7k * 6 ages * $200 * 12 / 1000 = $100.8M
    expect(result.childBenefitCost).toBeCloseTo(100.8)
  })

  it('calculates baby bonus cost', () => {
    const state = { ...defaultBudgetState, babyBonus: 1000 }
    const result = calculateBudget(state)
    // 1000 * 7500 / 1_000_000 = 7.5
    expect(result.babyBonusCost).toBeCloseTo(7.5)
  })

  it('calculates circulator with reduced headways and new routes', () => {
    const state = {
      ...defaultBudgetState,
      circulatorReduceHeadways: true,
      circulatorNewRoutes: 2,
    }
    const result = calculateBudget(state)
    expect(result.circulatorHeadwaysCost).toBeCloseTo(10)
    // 2 routes * 5.0 = 10
    expect(result.circulatorRoutesCost).toBeCloseTo(10)
  })

  it('calculates net balance correctly with mixed changes', () => {
    const state = {
      ...defaultBudgetState,
      propertyTaxRate: 2.0, // lower = less revenue
      eliminateTargetedHomeowners: true, // saves spending
      bikeLanesMiles: 50, // adds spending
    }
    const result = calculateBudget(state)
    // Property: 1200.3 * (2.0/2.25) - 1200.3 = -133.37
    // Targeted: -32 spending
    // Bikes: 50 * 0.15 = 7.5 spending
    // Total revenue: -133.37
    // Total spending: -32 + 7.5 = -24.5
    // Net: -133.37 - (-24.5) = -108.87
    expect(result.netBalance).toBeCloseTo(-108.87, 0)
  })

  it('returns zero child benefit when age or amount is zero', () => {
    const state1 = { ...defaultBudgetState, childBenefitAge: 0, childBenefitAmount: 200 }
    expect(calculateBudget(state1).childBenefitCost).toBe(0)

    const state2 = { ...defaultBudgetState, childBenefitAge: 5, childBenefitAmount: 0 }
    expect(calculateBudget(state2).childBenefitCost).toBe(0)
  })
})

describe('formatCurrency', () => {
  it('formats millions correctly', () => {
    expect(formatCurrency(50.3)).toBe('$50.3M')
    expect(formatCurrency(-50.3)).toBe('$-50.3M')
  })

  it('formats billions when >= 1000M', () => {
    expect(formatCurrency(1200.3)).toBe('$1.20B')
    expect(formatCurrency(4630)).toBe('$4.63B')
  })

  it('handles zero', () => {
    expect(formatCurrency(0)).toBe('$0.0M')
  })
})

describe('formatChange', () => {
  it('formats positive change green with +', () => {
    const result = formatChange(50)
    expect(result.text).toBe('+$50.0M')
    expect(result.color).toBe('#16A34A')
  })

  it('formats negative change red', () => {
    const result = formatChange(-30)
    expect(result.text).toBe('$-30.0M')
    expect(result.color).toBe('#DC2626')
  })

  it('formats zero change neutral', () => {
    const result = formatChange(0)
    expect(result.text).toBe('$0.0M')
    expect(result.color).toBe('#333333')
  })
})
