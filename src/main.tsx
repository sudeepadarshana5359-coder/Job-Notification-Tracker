import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { appLayoutStyles } from './components/layout/AppLayout'
import { buttonStyles } from './components/actions/Button'
import { inputStyles } from './components/forms/Input'
import { cardStyles } from './components/surfaces/Card'
import { statusStyles } from './components/status/StatusBadge'
import { topNavStyles } from './components/navigation/TopNav'
import { landingPageStyles } from './pages/HomePage'
import { settingsPageStyles } from './pages/SettingsPage'
import { dashboardPageStyles } from './pages/DashboardPage'
import { savedPageStyles } from './pages/SavedPage'
import { digestPageStyles } from './pages/DigestPage'
import { testChecklistPageStyles } from './pages/TestChecklistPage'
import { shipPageStyles } from './pages/ShipPage'
import { toastStyles } from './components/feedback/Toast'
import { jobCardStyles } from './components/jobs/JobCard'
import { jobModalStyles } from './components/jobs/JobModal'
import { filterBarStyles } from './components/jobs/FilterBar'

const styleTag = document.createElement('style')
styleTag.textContent = [
  appLayoutStyles,
  buttonStyles,
  inputStyles,
  cardStyles,
  statusStyles,
  topNavStyles,
  landingPageStyles,
  settingsPageStyles,
  dashboardPageStyles,
  savedPageStyles,
  digestPageStyles,
  testChecklistPageStyles,
  shipPageStyles,
  jobCardStyles,
  jobModalStyles,
  filterBarStyles,
  toastStyles,
].join('\n')
document.head.appendChild(styleTag)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
