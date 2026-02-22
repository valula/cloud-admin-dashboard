import { Routes, Route } from 'react-router-dom'
import { AppLayout } from '../shared/ui/AppLayout'
import { HomePage } from '../pages/HomePage'
import { ResourcesPage } from "../pages/ResourcesPage";
import { BillingPage } from "../pages/BillingPage";
import { SettingsPage } from "../pages/SettingsPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}