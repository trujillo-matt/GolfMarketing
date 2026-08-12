import React, { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, Legend
} from 'recharts'
import { useApp } from '../context/AppContext'
import Card, { CardHeader } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { formatCurrency } from '../utils/formatters'
import { ENGAGEMENT_DATA } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface2 border border-border rounded-lg px-3 py-2 shadow-xl">
      <p className="text-text-secondary text-xs mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-mono-data" style={{ color: p.color }}>
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

// Quarterly data for agency trends
const QUARTERLY_DATA = [
  { quarter: 'Q3 \'25', newAccounts: 2, churned: 0, mrr: 21951 },
  { quarter: 'Q4 \'25', newAccounts: 2, churned: 0, mrr: 25945 },
  { quarter: 'Q1 \'26', newAccounts: 1, churned: 1, mrr: 26945 },
  { quarter: 'Q2 \'26', newAccounts: 3, churned: 1, mrr: 28954 },
]

// Per-account output data
const OUTPUT_DATA = [
  { month: 'Jan', delivered: 18, approved: 15 },
  { month: 'Feb', delivered: 20, approved: 19 },
  { month: 'Mar', delivered: 22, approved: 21 },
  { month: 'Apr', delivered: 26, approved: 24 },
  { month: 'May', delivered: 19, approved: 12 },
]

export default function Analytics() {
  const { accounts, deliverables } = useApp()
  const [selectedAccountId, setSelectedAccountId] = useState('acc-01')

  const activeAccounts = accounts.filter(a => ['active','onboarding'].includes(a.status))
  const selectedAccount = accounts.find(a => a.id === selectedAccountId)
  const engagementData = ENGAGEMENT_DATA[selectedAccountId] || []

  // KPI table data
  const kpiData = activeAccounts.map(acc => {
    const accDeliverables = deliverables.filter(d => d.accountId === acc.id)
    const mayDels = accDeliverables.filter(d => d.month === '2026-05')
    const approvedCount = accDeliverables.filter(d => d.status === 'approved').length
    return {
      ...acc,
      totalDeliverables: accDeliverables.length,
      mayDeliverables: mayDels.length,
      approvedCount,
    }
  }).sort((a, b) => b.mrr - a.mrr)

  return (
    <div className="space-y-5">
      {/* Agency trends */}
      <div className="grid grid-cols-2 gap-5">
        <Card>
          <CardHeader title="Quarterly Growth" subtitle="New accounts vs churn" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={QUARTERLY_DATA} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2C3E32" vertical={false} />
              <XAxis dataKey="quarter" tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} width={20} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="newAccounts" name="New" fill="#52B788" radius={[3, 3, 0, 0]} />
              <Bar dataKey="churned" name="Churned" fill="#E05252" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardHeader title="MRR by Quarter" subtitle="Revenue trend" />
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={QUARTERLY_DATA}>
              <defs>
                <linearGradient id="qGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2C3E32" vertical={false} />
              <XAxis dataKey="quarter" tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 10, fill: '#4A5E52' }}
                axisLine={false} tickLine={false}
                tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
                width={42}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="mrr" name="mrr" stroke="#52B788" strokeWidth={2} fill="url(#qGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Per-account section */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-text-primary text-base font-semibold">Per-Account Analytics</h2>
        <select
          value={selectedAccountId}
          onChange={e => setSelectedAccountId(e.target.value)}
          className="bg-surface2 border border-border text-text-primary text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-green-mid"
        >
          {accounts.filter(a => ENGAGEMENT_DATA[a.id]).map(a => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>

      {selectedAccount && (
        <div className="grid grid-cols-2 gap-5">
          <Card>
            <CardHeader title="Audience Engagement" subtitle="Reach & engagement over 6 months" />
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2C3E32" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="reach" name="Reach" stroke="#4A90A4" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="engagement" name="Engagement" stroke="#C9A84C" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="clicks" name="Clicks" stroke="#52B788" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <CardHeader title="Content Output" subtitle="Deliverables delivered vs approved" />
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={OUTPUT_DATA} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2C3E32" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} width={20} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="delivered" name="Delivered" fill="#2D6A4F" radius={[3, 3, 0, 0]} />
                <Bar dataKey="approved" name="Approved" fill="#52B788" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {/* KPI table */}
      <Card padding={false}>
        <div className="p-5 border-b border-border">
          <CardHeader title="Account KPI Overview" subtitle="All active & onboarding accounts" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Account</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Tier</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Status</th>
                <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Health</th>
                <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">MRR</th>
                <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Total Deliverables</th>
                <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">May Items</th>
              </tr>
            </thead>
            <tbody>
              {kpiData.map((acc, i) => (
                <tr key={acc.id} className={`border-b border-border/50 hover:bg-surface2 transition-colors ${i === kpiData.length-1 ? 'border-b-0' : ''}`}>
                  <td className="px-5 py-3">
                    <p className="text-text-primary text-sm font-medium">{acc.name}</p>
                    <p className="text-text-tertiary text-xs">{acc.location.city}, {acc.location.state}</p>
                  </td>
                  <td className="px-3 py-3"><Badge variant={acc.tier} /></td>
                  <td className="px-3 py-3"><Badge variant={acc.status} /></td>
                  <td className="px-3 py-3 text-right">
                    <span className={`font-mono-data text-sm font-semibold ${acc.healthScore >= 70 ? 'text-green-light' : acc.healthScore >= 45 ? 'text-amber-warn' : 'text-red-alert'}`}>
                      {acc.healthScore > 0 ? acc.healthScore : '—'}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-mono-data text-text-primary text-sm">{formatCurrency(acc.mrr)}</td>
                  <td className="px-3 py-3 text-right font-mono-data text-text-secondary text-sm">{acc.totalDeliverables}</td>
                  <td className="px-5 py-3 text-right font-mono-data text-text-primary text-sm">{acc.mayDeliverables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
