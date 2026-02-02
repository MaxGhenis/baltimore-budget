import type { BudgetState, BudgetResults } from '../data/types'
import {
  MEDS_EDS_FULL_PROPERTY_TAX,
  MEDS_EDS_SERVICES_COST,
  MEDS_EDS_CURRENT_PILOT,
  BABIES_PER_YEAR,
  TOTAL_VACANT_HOMES,
  CITY_OWNED_VACANT_HOMES,
  CIRCULATOR_EXISTING_ROUTES,
  WATER_TAXI_FREE_YEAR_ROUND,
  WATER_TAXI_ADDITIONAL_ROUTE,
} from '../data/budget'
import { formatCurrency, formatChange } from '../data/calculate'
import { Slider } from './Slider'
import { Checkbox } from './Checkbox'
import './Panel.css'

interface ReformsPanelProps {
  state: BudgetState
  results: BudgetResults
  onUpdate: (partial: Partial<BudgetState>) => void
}

export function ReformsPanel({ state, results, onUpdate }: ReformsPanelProps) {
  const medsEdsFmt = formatChange(results.medsEdsRevenueChange)

  return (
    <div className="reforms-section">
      <h2 className="section-title">Policy reforms</h2>
      <p style={{ fontSize: '0.8rem', color: '#888', margin: '-0.5rem 0 1.5rem', lineHeight: 1.5 }}>
        Explore policy ideas for Baltimore.{' '}
        <a className="mail-link" href="mailto:nate@mdipp.org">
          Email nate@mdipp.org
        </a>{' '}
        with ideas to add to the simulation.
      </p>

      {/* Meds & Eds */}
      <div className="reforms-category">
        <h3 className="reforms-category-title">Revenue from tax-exempt institutions</h3>
        <p style={{ fontSize: '0.8rem', color: '#888', margin: '-0.5rem 0 1rem', lineHeight: 1.5 }}>
          Baltimore&apos;s 14 largest hospitals and universities own $5B in tax-exempt property,
          currently paying ${MEDS_EDS_CURRENT_PILOT}M/year via PILOT. Full taxation would generate ~$108M.
          Requires Maryland General Assembly action.
        </p>
        <div className="reforms-grid">
          <div className="reform-card">
            <Checkbox
              label="Full property tax on meds & eds"
              detail={`+$${(MEDS_EDS_FULL_PROPERTY_TAX - MEDS_EDS_CURRENT_PILOT).toFixed(0)}M net revenue`}
              checked={state.medsEdsFullPropertyTax}
              onChange={(v) => {
                const updates: Partial<BudgetState> = { medsEdsFullPropertyTax: v }
                if (v) updates.medsEdsPayForServices = false
                onUpdate(updates)
              }}
            />
          </div>
          <div className="reform-card">
            <Checkbox
              label="Pay for city services used"
              detail={`+$${(MEDS_EDS_SERVICES_COST - MEDS_EDS_CURRENT_PILOT).toFixed(1)}M revenue`}
              checked={state.medsEdsPayForServices}
              onChange={(v) => {
                const updates: Partial<BudgetState> = { medsEdsPayForServices: v }
                if (v) updates.medsEdsFullPropertyTax = false
                onUpdate(updates)
              }}
            />
          </div>
        </div>
        {results.medsEdsRevenueChange > 0 && (
          <div className="reform-cost" style={{ color: '#16a34a', marginTop: '0.75rem' }}>
            Revenue: {medsEdsFmt.text}
          </div>
        )}
      </div>

      {/* Child Poverty */}
      <div className="reforms-category">
        <h3 className="reforms-category-title">Child poverty</h3>
        <div className="reforms-grid">
          <div className="reform-card">
            <Slider
              label="Universal child benefit — max age"
              description="Includes all children this age and under"
              value={state.childBenefitAge}
              min={0}
              max={17}
              step={1}
              onChange={(v) => onUpdate({ childBenefitAge: v })}
              formatValue={(v) => (v === 0 ? 'None' : `0\u2013${v}`)}
              marks={[
                { value: 0, label: '0' },
                { value: 5, label: '5' },
                { value: 10, label: '10' },
                { value: 17, label: '17' },
              ]}
            />
            <Slider
              label="Monthly benefit per child"
              value={state.childBenefitAmount}
              min={0}
              max={500}
              step={50}
              onChange={(v) => onUpdate({ childBenefitAmount: v })}
              formatValue={(v) => `$${v}`}
              marks={[
                { value: 0, label: '$0' },
                { value: 200, label: '$200' },
                { value: 500, label: '$500' },
              ]}
            />
            {results.childBenefitCost > 0 && (
              <div className="reform-cost">
                Cost: {formatCurrency(results.childBenefitCost)}/year
              </div>
            )}
          </div>
          <div className="reform-card">
            <Slider
              label="Baby bonus (one-time per birth)"
              description={`~${BABIES_PER_YEAR.toLocaleString()} babies born/year in Baltimore`}
              value={state.babyBonus}
              min={0}
              max={3000}
              step={100}
              onChange={(v) => onUpdate({ babyBonus: v })}
              formatValue={(v) => `$${v.toLocaleString()}`}
              marks={[
                { value: 0, label: '$0' },
                { value: 1000, label: '$1k' },
                { value: 2000, label: '$2k' },
                { value: 3000, label: '$3k' },
              ]}
            />
            {results.babyBonusCost > 0 && (
              <div className="reform-cost">
                Cost: {formatCurrency(results.babyBonusCost)}/year
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Housing */}
      <div className="reforms-category">
        <h3 className="reforms-category-title">Housing</h3>
        <div className="reforms-grid">
          <div className="reform-card">
            <Slider
              label="Vacant home rehabilitation"
              description={`~${TOTAL_VACANT_HOMES.toLocaleString()} vacant, ${CITY_OWNED_VACANT_HOMES.toLocaleString()} city-owned \u00b7 $150k/home`}
              value={state.vacantRehabHomes}
              min={0}
              max={1000}
              step={50}
              onChange={(v) => onUpdate({ vacantRehabHomes: v })}
              formatValue={(v) => `${v} homes`}
              marks={[
                { value: 0, label: '0' },
                { value: 500, label: '500' },
                { value: 1000, label: '1000' },
              ]}
            />
            {results.vacantRehabCost > 0 && (
              <div className="reform-cost">
                Cost: {formatCurrency(results.vacantRehabCost)}
              </div>
            )}
          </div>
          <div className="reform-card">
            <Slider
              label="Build public housing"
              description="New affordable units at ~$300k/unit"
              value={state.publicHousingUnits}
              min={0}
              max={500}
              step={25}
              onChange={(v) => onUpdate({ publicHousingUnits: v })}
              formatValue={(v) => `${v} units`}
              marks={[
                { value: 0, label: '0' },
                { value: 250, label: '250' },
                { value: 500, label: '500' },
              ]}
            />
            {results.publicHousingCost > 0 && (
              <div className="reform-cost">
                Cost: {formatCurrency(results.publicHousingCost)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Transit */}
      <div className="reforms-category">
        <h3 className="reforms-category-title">Transit</h3>
        <div className="reforms-grid">
          <div className="reform-card">
            <Checkbox
              label={`Circulator: halve headways on ${CIRCULATOR_EXISTING_ROUTES} existing routes`}
              detail="From 10-15 min to 5-7.5 min — doubles buses and drivers"
              checked={state.circulatorReduceHeadways}
              onChange={(v) => onUpdate({ circulatorReduceHeadways: v })}
            />
            {results.circulatorHeadwaysCost > 0 && (
              <div className="reform-cost" style={{ marginTop: '0.5rem' }}>
                Cost: {formatCurrency(results.circulatorHeadwaysCost)}/year
              </div>
            )}
            <div style={{ marginTop: '1rem' }}>
              <Slider
                label="Add new Circulator routes"
                description={
                  state.circulatorReduceHeadways
                    ? 'New routes use reduced headways ($5M/route)'
                    : 'Normal headways ($2.5M/route)'
                }
                value={state.circulatorNewRoutes}
                min={0}
                max={3}
                step={1}
                onChange={(v) => onUpdate({ circulatorNewRoutes: v })}
                formatValue={(v) => `${v} routes`}
                marks={[
                  { value: 0, label: '0' },
                  { value: 1, label: '1' },
                  { value: 2, label: '2' },
                  { value: 3, label: '3' },
                ]}
              />
              {results.circulatorRoutesCost > 0 && (
                <div className="reform-cost">
                  Cost: {formatCurrency(results.circulatorRoutesCost)}/year
                </div>
              )}
            </div>
          </div>
          <div className="reform-card">
            <Slider
              label="Protected bus lanes"
              description="Physical barriers at ~$300k/mile"
              value={state.busLanesMiles}
              min={0}
              max={100}
              step={5}
              onChange={(v) => onUpdate({ busLanesMiles: v })}
              formatValue={(v) => `${v} mi`}
              marks={[
                { value: 0, label: '0' },
                { value: 50, label: '50' },
                { value: 100, label: '100' },
              ]}
            />
            {results.busLanesCost > 0 && (
              <div className="reform-cost">
                Cost: {formatCurrency(results.busLanesCost)}
              </div>
            )}
            <div style={{ marginTop: '1rem' }}>
              <Slider
                label="Protected bike lanes"
                description="~$150k/mile"
                value={state.bikeLanesMiles}
                min={0}
                max={100}
                step={5}
                onChange={(v) => onUpdate({ bikeLanesMiles: v })}
                formatValue={(v) => `${v} mi`}
                marks={[
                  { value: 0, label: '0' },
                  { value: 50, label: '50' },
                  { value: 100, label: '100' },
                ]}
              />
              {results.bikeLanesCost > 0 && (
                <div className="reform-cost">
                  Cost: {formatCurrency(results.bikeLanesCost)}
                </div>
              )}
            </div>
            <div style={{ marginTop: '1rem' }}>
              <Checkbox
                label="Free water taxi year-round, 7 days/week"
                detail={`$${WATER_TAXI_FREE_YEAR_ROUND}M/year`}
                checked={state.waterTaxiFree}
                onChange={(v) => onUpdate({ waterTaxiFree: v })}
              />
            </div>
            <div style={{ marginTop: '0.5rem' }}>
              <Checkbox
                label="Add additional water taxi route"
                detail={`$${WATER_TAXI_ADDITIONAL_ROUTE}M/year`}
                checked={state.waterTaxiNewRoute}
                onChange={(v) => onUpdate({ waterTaxiNewRoute: v })}
              />
            </div>
            {results.waterTaxiCost > 0 && (
              <div className="reform-cost" style={{ marginTop: '0.5rem' }}>
                Water taxi cost: {formatCurrency(results.waterTaxiCost)}/year
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Total */}
      <div className="reforms-total">
        <span className="summary-label">Total reforms cost</span>
        <span className="summary-value" style={{ color: results.totalReformsCost > 0 ? '#dc2626' : '#333' }}>
          {results.totalReformsCost > 0 ? '-' : ''}{formatCurrency(results.totalReformsCost)}/year
        </span>
      </div>
    </div>
  )
}
