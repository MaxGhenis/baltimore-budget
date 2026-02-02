import { useState, useCallback, useMemo } from 'react'
import type { BudgetState, BudgetResults } from '../data/types'
import { defaultBudgetState } from '../data/types'
import { calculateBudget } from '../data/calculate'

function parseUrlState(): Partial<BudgetState> | null {
  const params = new URLSearchParams(window.location.search)
  if (params.size === 0) return null

  try {
    const partial: Partial<BudgetState> = {}

    if (params.has('pt')) partial.propertyTaxRate = Number(params.get('pt'))
    if (params.has('it')) partial.incomeTaxRate = Number(params.get('it'))
    if (params.has('et')) partial.energyTaxPercent = Number(params.get('et'))
    if (params.has('hs')) partial.homesteadCap = Number(params.get('hs'))
    if (params.has('th')) partial.eliminateTargetedHomeowners = params.get('th') === 'eliminate'
    if (params.has('mept')) partial.medsEdsFullPropertyTax = params.get('mept') === '1'
    if (params.has('mes')) partial.medsEdsPayForServices = params.get('mes') === '1'
    if (params.has('ca')) partial.childBenefitAge = Number(params.get('ca'))
    if (params.has('cb')) partial.childBenefitAmount = Number(params.get('cb'))
    if (params.has('bb')) partial.babyBonus = Number(params.get('bb'))
    if (params.has('bl')) partial.bikeLanesMiles = Number(params.get('bl'))
    if (params.has('vr')) partial.vacantRehabHomes = Number(params.get('vr'))
    if (params.has('ph')) partial.publicHousingUnits = Number(params.get('ph'))
    if (params.has('ch')) partial.circulatorReduceHeadways = params.get('ch') === 'reduce'
    if (params.has('cr')) partial.circulatorNewRoutes = Number(params.get('cr'))
    if (params.has('blm')) partial.busLanesMiles = Number(params.get('blm'))
    if (params.has('wtf')) partial.waterTaxiFree = params.get('wtf') === '1'
    if (params.has('wtr')) partial.waterTaxiNewRoute = params.get('wtr') === '1'

    // Agency changes
    const agencyChanges = [...defaultBudgetState.agencyChanges]
    for (let i = 0; i < 14; i++) {
      if (params.has(`a${i}`)) agencyChanges[i] = Number(params.get(`a${i}`))
    }
    partial.agencyChanges = agencyChanges

    return partial
  } catch {
    return null
  }
}

export function stateToUrl(state: BudgetState): string {
  const params = new URLSearchParams()
  const d = defaultBudgetState

  if (state.propertyTaxRate !== d.propertyTaxRate) params.set('pt', String(state.propertyTaxRate))
  if (state.incomeTaxRate !== d.incomeTaxRate) params.set('it', String(state.incomeTaxRate))
  if (state.energyTaxPercent !== d.energyTaxPercent)
    params.set('et', String(state.energyTaxPercent))
  if (state.homesteadCap !== d.homesteadCap) params.set('hs', String(state.homesteadCap))
  if (state.eliminateTargetedHomeowners) params.set('th', 'eliminate')
  if (state.medsEdsFullPropertyTax) params.set('mept', '1')
  if (state.medsEdsPayForServices) params.set('mes', '1')
  if (state.childBenefitAge !== d.childBenefitAge) params.set('ca', String(state.childBenefitAge))
  if (state.childBenefitAmount !== d.childBenefitAmount)
    params.set('cb', String(state.childBenefitAmount))
  if (state.babyBonus !== d.babyBonus) params.set('bb', String(state.babyBonus))
  if (state.bikeLanesMiles !== d.bikeLanesMiles) params.set('bl', String(state.bikeLanesMiles))
  if (state.vacantRehabHomes !== d.vacantRehabHomes)
    params.set('vr', String(state.vacantRehabHomes))
  if (state.publicHousingUnits !== d.publicHousingUnits)
    params.set('ph', String(state.publicHousingUnits))
  if (state.circulatorReduceHeadways) params.set('ch', 'reduce')
  if (state.circulatorNewRoutes !== d.circulatorNewRoutes)
    params.set('cr', String(state.circulatorNewRoutes))
  if (state.busLanesMiles !== d.busLanesMiles) params.set('blm', String(state.busLanesMiles))
  if (state.waterTaxiFree) params.set('wtf', '1')
  if (state.waterTaxiNewRoute) params.set('wtr', '1')

  state.agencyChanges.forEach((val, i) => {
    if (val !== 0) params.set(`a${i}`, String(val))
  })

  const qs = params.toString()
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname
}

export function useBudgetState(): {
  state: BudgetState
  results: BudgetResults
  update: (partial: Partial<BudgetState>) => void
  updateAgency: (index: number, value: number) => void
  reset: () => void
  generateShareUrl: () => string
} {
  const [state, setState] = useState<BudgetState>(() => {
    const urlState = parseUrlState()
    if (urlState) return { ...defaultBudgetState, ...urlState }
    return defaultBudgetState
  })

  const results = useMemo(() => calculateBudget(state), [state])

  const update = useCallback((partial: Partial<BudgetState>) => {
    setState((prev) => ({ ...prev, ...partial }))
  }, [])

  const updateAgency = useCallback((index: number, value: number) => {
    setState((prev) => {
      const newChanges = [...prev.agencyChanges]
      newChanges[index] = value
      return { ...prev, agencyChanges: newChanges }
    })
  }, [])

  const reset = useCallback(() => {
    setState(defaultBudgetState)
  }, [])

  const generateShareUrl = useCallback(() => {
    const path = stateToUrl(state)
    return `${window.location.origin}${path}`
  }, [state])

  return { state, results, update, updateAgency, reset, generateShareUrl }
}
