import { Routes, Route } from 'react-router-dom'
import { HomePage } from '../pages/HomePage'
import { DashboardPage } from '../pages/DashboardPage'
import { SavedPage } from '../pages/SavedPage'
import { DigestPage } from '../pages/DigestPage'
import { SettingsPage } from '../pages/SettingsPage'
import { ProofPage } from '../pages/ProofPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { TestChecklistPage } from '../pages/TestChecklistPage'
import { ShipPage } from '../pages/ShipPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/saved" element={<SavedPage />} />
      <Route path="/digest" element={<DigestPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/proof" element={<ProofPage />} />
      <Route path="/jt/07-test" element={<TestChecklistPage />} />
      <Route path="/jt/08-ship" element={<ShipPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

