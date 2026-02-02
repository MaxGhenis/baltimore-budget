import type { BudgetState, BudgetResults } from '../data/types'
import {
  CURRENT_PROPERTY_TAX_RATE,
  MAX_INCOME_TAX_RATE,
  PROPERTY_TAX_MIN,
  PROPERTY_TAX_MAX,
  PROPERTY_TAX_STEP,
  INCOME_TAX_MIN,
  INCOME_TAX_STEP,
  ENERGY_TAX_MIN_PERCENT,
  ENERGY_TAX_MAX_PERCENT,
  ENERGY_TAX_STEP,
  CURRENT_HOMESTEAD_CAP,
  MAX_HOMESTEAD_CAP,
  TARGETED_HOMEOWNERS_CREDIT_COST,
} from '../data/budget'
import { formatCurrency, formatChange } from '../data/calculate'
import { Slider } from './Slider'
import { Checkbox } from './Checkbox'
import './Panel.css'

interface RevenuePanelProps {
  state: BudgetState
  results: BudgetResults
  onUpdate: (partial: Partial<BudgetState>) => void
}

export function RevenuePanel({ state, results, onUpdate }: RevenuePanelProps) {
  const revChange = formatChange(results.totalRevenueChange)

  return (
    <div className="panel">
      <h2 className="panel-title">Revenue</h2>

      <div className="control-group">
        <Slider
          label="Property tax rate"
          description={`Per $100 assessed value \u00b7 current: $${CURRENT_PROPERTY_TAX_RATE.toFixed(2)}`}
          value={state.propertyTaxRate}
          min={PROPERTY_TAX_MIN}
          max={PROPERTY_TAX_MAX}
          step={PROPERTY_TAX_STEP}
          onChange={(v) => onUpdate({ propertyTaxRate: v })}
          formatValue={(v) => `$${v.toFixed(2)}`}
          marks={[
            { value: 1.0, label: '$1.00' },
            { value: 1.5, label: '$1.50' },
            { value: 2.0, label: '$2.00' },
            { value: 2.5, label: '$2.50' },
          ]}
        />
        <ChangeIndicator
          label="Property tax revenue"
          newTotal={results.newPropertyTaxRevenue}
          change={results.propertyTaxChange}
        />
      </div>

      <div className="control-group nested">
        <Slider
          label="Homestead tax credit cap"
          description={`State max 10%. Higher caps = less homeowner protection, lower city costs. Current: ${CURRENT_HOMESTEAD_CAP}%`}
          value={state.homesteadCap}
          min={CURRENT_HOMESTEAD_CAP}
          max={MAX_HOMESTEAD_CAP}
          step={0.5}
          onChange={(v) => onUpdate({ homesteadCap: v })}
          formatValue={(v) => `${v.toFixed(1)}%`}
          marks={[
            { value: 4, label: '4%' },
            { value: 6, label: '6%' },
            { value: 8, label: '8%' },
            { value: 10, label: '10%' },
          ]}
        />
        <ChangeIndicator
          label="Homestead cost"
          newTotal={results.newHomesteadCost}
          change={results.homesteadChange}
        />
      </div>

      <div className="control-group nested">
        <Checkbox
          label="Eliminate targeted homeowners credit"
          detail={`Currently costs $${TARGETED_HOMEOWNERS_CREDIT_COST}M/year`}
          checked={state.eliminateTargetedHomeowners}
          onChange={(v) => onUpdate({ eliminateTargetedHomeowners: v })}
        />
        {state.eliminateTargetedHomeowners && (
          <ChangeIndicator
            label="Savings"
            newTotal={0}
            change={results.targetedHomeownersChange}
          />
        )}
      </div>

      <div className="control-group">
        <Slider
          label="Income tax rate"
          description="State law caps at 3.3%. Current: 3.2%"
          value={state.incomeTaxRate}
          min={INCOME_TAX_MIN}
          max={MAX_INCOME_TAX_RATE}
          step={INCOME_TAX_STEP}
          onChange={(v) => onUpdate({ incomeTaxRate: v })}
          formatValue={(v) => `${v.toFixed(1)}%`}
          marks={[
            { value: 1.0, label: '1.0%' },
            { value: 2.0, label: '2.0%' },
            { value: 3.0, label: '3.0%' },
            { value: 3.3, label: '3.3%' },
          ]}
        />
        <ChangeIndicator
          label="Income tax revenue"
          newTotal={results.newIncomeTaxRevenue}
          change={results.incomeTaxChange}
        />
      </div>

      <div className="control-group">
        <Slider
          label="Energy tax adjustment"
          description="Unit taxes on electricity, natural gas, fuel oil. Rates adjust annually by CPI. Current revenue: $51.8M"
          value={state.energyTaxPercent}
          min={ENERGY_TAX_MIN_PERCENT}
          max={ENERGY_TAX_MAX_PERCENT}
          step={ENERGY_TAX_STEP}
          onChange={(v) => onUpdate({ energyTaxPercent: v })}
          formatValue={(v) => `${v > 0 ? '+' : ''}${v}%`}
          marks={[
            { value: -20, label: '-20%' },
            { value: -10, label: '-10%' },
            { value: 0, label: '0%' },
            { value: 10, label: '+10%' },
            { value: 20, label: '+20%' },
          ]}
        />
        <ChangeIndicator
          label="Energy tax revenue"
          newTotal={results.newEnergyTaxRevenue}
          change={results.energyTaxChange}
        />
      </div>

      <div className="panel-summary">
        <span className="summary-label">Total revenue change</span>
        <span className="summary-value" style={{ color: revChange.color }}>
          {revChange.text}
        </span>
      </div>
    </div>
  )
}

function ChangeIndicator({
  label,
  newTotal,
  change,
}: {
  label: string
  newTotal: number
  change: number
}) {
  const fmt = formatChange(change)
  return (
    <div className="change-indicator">
      <span className="change-label">{label}: {formatCurrency(newTotal)}</span>
      <span className="change-delta" style={{ color: fmt.color }}>
        ({fmt.text})
      </span>
    </div>
  )
}
