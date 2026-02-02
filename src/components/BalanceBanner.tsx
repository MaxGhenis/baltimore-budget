import { formatCurrency } from '../data/calculate'
import './BalanceBanner.css'

interface BalanceBannerProps {
  netBalance: number
  onShare: () => void
  shareUrl: string | null
}

export function BalanceBanner({ netBalance, onShare, shareUrl }: BalanceBannerProps) {
  const isPositive = netBalance > 0
  const isNegative = netBalance < 0

  const label = isPositive ? 'Budget surplus' : isNegative ? 'Budget deficit' : 'Balanced budget'
  const icon = isPositive ? '\u2713' : isNegative ? '\u26a0' : '='
  const statusClass = isPositive ? 'surplus' : isNegative ? 'deficit' : 'balanced'

  const handleCopy = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl)
    }
  }

  return (
    <div className="balance-banner">
      <div className="balance-content">
        <div className={`balance-status ${statusClass}`}>
          <span className="balance-icon">{icon}</span>
          <div className="balance-info">
            <span className="balance-label">{label}</span>
            <span className="balance-amount">
              {netBalance !== 0 && (isPositive ? '+' : '')}
              {formatCurrency(Math.abs(netBalance))}
            </span>
          </div>
        </div>
        <div className="share-section">
          <button className="share-btn" onClick={onShare}>
            Share budget
          </button>
          {shareUrl && (
            <div className="share-url-row">
              <input className="share-url-input" value={shareUrl} readOnly />
              <button className="copy-btn" onClick={handleCopy}>
                Copy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
