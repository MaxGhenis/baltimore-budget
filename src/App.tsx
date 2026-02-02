import { useState } from 'react'
import { useBudgetState } from './hooks/useBudgetState'
import { Header } from './components/Header'
import { BalanceBanner } from './components/BalanceBanner'
import { BudgetOverview } from './components/BudgetOverview'
import { RevenuePanel } from './components/RevenuePanel'
import { SpendingPanel } from './components/SpendingPanel'
import { ReformsPanel } from './components/ReformsPanel'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  const { state, results, update, updateAgency, reset, generateShareUrl } = useBudgetState()
  const [shareUrl, setShareUrl] = useState<string | null>(null)

  const handleShare = () => {
    const url = generateShareUrl()
    setShareUrl(url)
    window.history.replaceState(null, '', url.replace(window.location.origin, ''))
  }

  return (
    <div className="app">
      <Header onReset={reset} />
      <BalanceBanner netBalance={results.netBalance} onShare={handleShare} shareUrl={shareUrl} />

      <main className="main">
        <BudgetOverview />

        <div className="two-col">
          <RevenuePanel state={state} results={results} onUpdate={update} />
          <SpendingPanel state={state} results={results} onUpdateAgency={updateAgency} />
        </div>

        <ReformsPanel state={state} results={results} onUpdate={update} />
      </main>

      <Footer />
    </div>
  )
}

export default App
