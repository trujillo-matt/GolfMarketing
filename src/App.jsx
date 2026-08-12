import React from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import AccountList from './pages/Accounts/AccountList'
import AccountDetail from './pages/Accounts/AccountDetail'
import Billing from './pages/Billing'
import Pipeline from './pages/Pipeline'
import Deliverables from './pages/Deliverables'
import Analytics from './pages/Analytics'
import Spinner from './components/ui/Spinner'

function AppShell() {
  const { isLoading, saveError, clearSaveError } = useApp()

  return (
    <HashRouter>
      {/* Initial data-load overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base/80 backdrop-blur-sm">
          <Spinner size="md" className="text-green-light" />
          <p className="text-text-secondary text-xs mt-3">Loading data…</p>
        </div>
      )}

      {/* Save-error toast */}
      {saveError && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-3 bg-red-alert/90 text-white text-sm px-5 py-3 rounded-xl shadow-xl">
          <span>{saveError}</span>
          <button onClick={clearSaveError} className="text-white/70 hover:text-white text-xs underline">Dismiss</button>
        </div>
      )}

      <Layout>
        <Routes>
          <Route path="/"             element={<Dashboard />} />
          <Route path="/accounts"     element={<AccountList />} />
          <Route path="/accounts/:id" element={<AccountDetail />} />
          <Route path="/billing"      element={<Billing />} />
          <Route path="/pipeline"     element={<Pipeline />} />
          <Route path="/deliverables" element={<Deliverables />} />
          <Route path="/analytics"    element={<Analytics />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
