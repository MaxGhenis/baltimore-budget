import { formatCurrency } from '../data/calculate'
import {
  TOTAL_BUDGET,
  OPERATING_BUDGET,
  CAPITAL_BUDGET,
  GENERAL_FUND,
} from '../data/budget'
import './BudgetOverview.css'

const cards = [
  {
    label: 'Total budget',
    value: TOTAL_BUDGET,
    tip: 'The complete city budget including operating and capital expenses across all funding sources.',
  },
  {
    label: 'Operating budget',
    value: OPERATING_BUDGET,
    tip: 'Day-to-day expenses: salaries, programs, services, and supplies that keep the city running.',
  },
  {
    label: 'Capital budget',
    value: CAPITAL_BUDGET,
    tip: 'Long-term infrastructure projects: construction, major renovations, and facility improvements.',
  },
  {
    label: 'General fund',
    value: GENERAL_FUND,
    tip: 'The portion where city officials have the most discretion. This simulator focuses on General Fund spending.',
  },
]

export function BudgetOverview() {
  return (
    <section className="overview-section">
      <h2 className="section-title">Budget overview</h2>
      <div className="overview-grid">
        {cards.map((card) => (
          <div key={card.label} className="overview-card" title={card.tip}>
            <span className="overview-label">{card.label}</span>
            <span className="overview-value">{formatCurrency(card.value)}</span>
          </div>
        ))}
      </div>
      <p className="overview-note">
        This simulator focuses on the General Fund, where officials have discretion.
        About $950M of the General Fund is fixed costs (pension, debt service, BCPS).
        Officials have large discretion over the remaining ~$1.5B allocated to 14 agencies.
      </p>
    </section>
  )
}
