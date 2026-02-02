import './Header.css'

interface HeaderProps {
  onReset: () => void
}

export function Header({ onReset }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-text">
          <h1 className="header-title">Baltimore Budget Project</h1>
          <p className="header-subtitle">FY2026 Budget Simulator</p>
        </div>
        <button className="reset-btn" onClick={onReset}>
          Reset all
        </button>
      </div>
    </header>
  )
}
