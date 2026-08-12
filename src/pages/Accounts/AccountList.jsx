import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, ChevronRight, Plus } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Badge from '../../components/ui/Badge'
import ProgressBar from '../../components/ui/ProgressBar'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import AccountForm from '../../components/forms/AccountForm'
import { formatCurrency, formatDate } from '../../utils/formatters'

const STATUS_TABS = ['All', 'Active', 'Onboarding', 'At-Risk', 'Churned']

export default function AccountList() {
  const { accounts } = useApp()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')
  const [showNew, setShowNew] = useState(false)

  const filtered = accounts.filter(a => {
    const matchStatus = activeTab === 'All' || a.status === activeTab.toLowerCase().replace(' ', '-').replace('at-risk', 'at-risk')
    const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.location.city.toLowerCase().includes(search.toLowerCase()) ||
      a.contact.name.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const statusNorm = (tab) => tab === 'At-Risk' ? 'at-risk' : tab.toLowerCase()

  return (
    <div className="space-y-5">
      <Modal open={showNew} onClose={() => setShowNew(false)} title="New Account" size="lg">
        <AccountForm onClose={() => setShowNew(false)} />
      </Modal>

      {/* Header actions */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 bg-surface2 p-1 rounded-lg border border-border">
          {STATUS_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-green-primary text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab}
              <span className={`ml-1.5 font-mono-data text-[10px] ${activeTab === tab ? 'text-gold' : 'text-text-tertiary'}`}>
                {tab === 'All' ? accounts.length : accounts.filter(a => a.status === statusNorm(tab)).length}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search accounts…"
              className="bg-surface2 border border-border rounded-lg pl-8 pr-4 py-1.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-green-mid w-52"
            />
          </div>
          <Button variant="primary" size="sm" onClick={() => setShowNew(true)}>
            <Plus size={13} />
            New Account
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Account</th>
              <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Status</th>
              <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Tier</th>
              <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Health</th>
              <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">MRR</th>
              <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Contract Start</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((acc, i) => (
              <tr
                key={acc.id}
                onClick={() => navigate(`/accounts/${acc.id}`)}
                className={`border-b border-border/50 hover:bg-surface2 cursor-pointer transition-colors ${i === filtered.length - 1 ? 'border-b-0' : ''}`}
              >
                <td className="px-5 py-4">
                  <p className="text-text-primary text-sm font-medium">{acc.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={10} className="text-text-tertiary" />
                    <p className="text-text-tertiary text-xs">{acc.location.city}, {acc.location.state}</p>
                  </div>
                </td>
                <td className="px-3 py-4"><Badge variant={acc.status} /></td>
                <td className="px-3 py-4"><Badge variant={acc.tier} /></td>
                <td className="px-3 py-4 w-36">
                  {acc.healthScore > 0 ? (
                    <div>
                      <p className="text-xs font-mono-data text-text-secondary mb-1">{acc.healthScore}</p>
                      <ProgressBar
                        value={acc.healthScore}
                        color={acc.healthScore >= 70 ? 'bg-green-light' : acc.healthScore >= 45 ? 'bg-amber-warn' : 'bg-red-alert'}
                      />
                    </div>
                  ) : (
                    <span className="text-text-tertiary text-xs">—</span>
                  )}
                </td>
                <td className="px-3 py-4 text-right">
                  <span className={`font-mono-data font-semibold text-sm ${acc.mrr > 0 ? 'text-text-primary' : 'text-text-tertiary'}`}>
                    {acc.mrr > 0 ? formatCurrency(acc.mrr) : '—'}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <span className="text-text-secondary text-xs">{formatDate(acc.contractStartDate)}</span>
                </td>
                <td className="px-5 py-4">
                  <ChevronRight size={14} className="text-text-tertiary" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-text-tertiary text-sm">No accounts found</div>
        )}
      </div>
    </div>
  )
}
