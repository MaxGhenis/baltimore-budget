import type { BudgetState, BudgetResults } from '../data/types'
import { agencies } from '../data/budget'
import { formatCurrency, formatChange } from '../data/calculate'
import { Slider } from './Slider'
import './Panel.css'

interface SpendingPanelProps {
  state: BudgetState
  results: BudgetResults
  onUpdateAgency: (index: number, value: number) => void
}

export function SpendingPanel({ state, results, onUpdateAgency }: SpendingPanelProps) {
  const spendChange = formatChange(results.totalAgencyChange)

  return (
    <div className="panel">
      <h2 className="panel-title">Agency spending</h2>
      <p style={{ fontSize: '0.8rem', color: '#888', margin: '0 0 1rem' }}>
        General Fund amounts — where officials have the most discretion
      </p>

      <div className="agency-list">
        {agencies.map((agency, i) => {
          const change = results.agencySpendingChanges[i]
          const fmt = formatChange(change)
          return (
            <div key={agency.name} className="agency-item">
              <div className="agency-header">
                <span
                  className={`agency-name${agency.isCritical ? ' critical' : ''}`}
                  title={agency.description}
                >
                  {agency.name}
                </span>
                <span className="agency-original">${agency.budget.toFixed(1)}M</span>
              </div>
              <Slider
                label=""
                value={state.agencyChanges[i]}
                min={-50}
                max={50}
                step={1}
                onChange={(v) => onUpdateAgency(i, v)}
                formatValue={(v) => `${v > 0 ? '+' : ''}${v}%`}
                marks={[
                  { value: -50, label: '-50%' },
                  { value: 0, label: '0%' },
                  { value: 50, label: '+50%' },
                ]}
              />
              {change !== 0 && (
                <div className="change-indicator">
                  <span className="change-label">
                    New: {formatCurrency(results.agencyNewBudgets[i])}
                  </span>
                  <span className="change-delta" style={{ color: fmt.color }}>
                    ({fmt.text})
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="panel-summary">
        <span className="summary-label">Total agency change</span>
        <span className="summary-value" style={{ color: spendChange.color }}>
          {spendChange.text}
        </span>
      </div>
    </div>
  )
}
