import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardHeader } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import { formatCurrency, formatDate } from '../utils/formatters'
import { TIER_MRR } from '../data/mockData'

const TIER_COLORS = { Basic: '#4A5E52', Growth: '#4A90A4', Pro: '#C9A84C' }

export default function Billing() {
  const { billingRecords, accounts, markBillingPaid, saving } = useApp()
  const [statusFilter, setStatusFilter] = useState('All')

  const mayRecords = billingRecords.filter(b => b.dueDate.startsWith('2026-05'))

  const totalMRR = accounts.filter(a => a.status !== 'churned').reduce((s,a) => s + a.mrr, 0)
  const paidAmount = mayRecords.filter(b => b.status === 'paid').reduce((s,b) => s + b.amount, 0)
  const overdueAmount = mayRecords.filter(b => b.status === 'overdue').reduce((s,b) => s + b.amount, 0)
  const upcomingAmount = mayRecords.filter(b => b.status === 'upcoming').reduce((s,b) => s + b.amount, 0)

  // Tier breakdown
  const tierData = ['Basic', 'Growth', 'Pro'].map(tier => {
    const accs = accounts.filter(a => a.tier === tier && a.status !== 'churned')
    return { tier, count: accs.length, mrr: accs.reduce((s,a) => s + a.mrr, 0) }
  })

  // Churned this year
  const churned = accounts.filter(a => a.status === 'churned')
  const mrrLost = churned.reduce((s,a) => s + TIER_MRR[a.tier], 0)

  const filteredRecords = mayRecords.filter(b =>
    statusFilter === 'All' || b.status === statusFilter.toLowerCase()
  )

  const getAccountName = (id) => accounts.find(a => a.id === id)?.name ?? 'Unknown'

  return (
    <div className="space-y-5">
      {/* Summary bar */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total MRR', value: formatCurrency(totalMRR), sub: '12 active accounts', accent: true },
          { label: 'Collected — May', value: formatCurrency(paidAmount), sub: `${mayRecords.filter(b=>b.status==='paid').length} invoices paid` },
          { label: 'Overdue', value: formatCurrency(overdueAmount), sub: `${mayRecords.filter(b=>b.status==='overdue').length} invoices past due`, danger: true },
          { label: 'Upcoming', value: formatCurrency(upcomingAmount), sub: `${mayRecords.filter(b=>b.status==='upcoming').length} invoices pending` },
        ].map(({ label, value, sub, accent, danger }) => (
          <div key={label} className={`rounded-xl p-5 border ${accent ? 'bg-green-primary/30 border-green-mid/40' : danger ? 'bg-red-alert/5 border-red-alert/25' : 'bg-surface border-border'}`}>
            <p className="text-text-secondary text-xs uppercase tracking-wider mb-2">{label}</p>
            <p className={`font-mono-data font-bold text-xl ${accent ? 'text-gold' : danger ? 'text-red-alert' : 'text-text-primary'}`}>{value}</p>
            <p className="text-text-tertiary text-xs mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Billing table */}
        <div className="col-span-2 space-y-3">
          {/* Filter */}
          <div className="flex gap-1 bg-surface2 p-1 rounded-lg border border-border w-fit">
            {['All', 'Paid', 'Overdue', 'Upcoming'].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  statusFilter === s ? 'bg-green-primary text-text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="bg-surface border border-border rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Account</th>
                  <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Invoice</th>
                  <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Status</th>
                  <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Due</th>
                  <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Amount</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((b, i) => (
                  <tr key={b.id} className={`border-b border-border/50 hover:bg-surface2 transition-colors ${i === filteredRecords.length-1 ? 'border-b-0' : ''}`}>
                    <td className="px-5 py-3">
                      <p className="text-text-primary text-sm font-medium">{getAccountName(b.accountId)}</p>
                      <p className="text-text-tertiary text-[10px] mt-0.5">
                        {accounts.find(a=>a.id===b.accountId)?.tier} Plan
                      </p>
                    </td>
                    <td className="px-3 py-3 font-mono-data text-text-secondary text-xs">{b.invoiceNumber}</td>
                    <td className="px-3 py-3"><Badge variant={b.status} /></td>
                    <td className="px-3 py-3 text-text-secondary text-xs">{formatDate(b.dueDate)}</td>
                    <td className="px-3 py-3 text-right font-mono-data text-text-primary font-semibold text-sm">
                      {formatCurrency(b.amount)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {(b.status === 'overdue' || b.status === 'upcoming') && (
                        <Button
                          variant="gold"
                          size="sm"
                          disabled={saving}
                          onClick={() => markBillingPaid(b.id)}
                        >
                          {saving && <Spinner size="sm" />}
                          Mark Paid
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar: tier breakdown + churn */}
        <div className="space-y-4">
          <Card>
            <CardHeader title="Plan Breakdown" subtitle="Revenue by tier" />
            <div className="space-y-3">
              {tierData.map(({ tier, count, mrr }) => (
                <div key={tier}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: TIER_COLORS[tier] }} />
                      <span className="text-text-secondary text-xs">{tier}</span>
                      <span className="text-text-tertiary text-[10px]">{count} accounts</span>
                    </div>
                    <span className="font-mono-data text-text-primary text-xs font-semibold">{formatCurrency(mrr)}</span>
                  </div>
                  <div className="h-1.5 bg-surface3 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(mrr / totalMRR) * 100}%`,
                        backgroundColor: TIER_COLORS[tier]
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-red-alert/20">
            <CardHeader title="Churn Tracker" subtitle="2026 year-to-date" />
            <div className="space-y-3">
              {churned.map(acc => (
                <div key={acc.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-text-primary text-xs font-medium">{acc.name}</p>
                    <p className="text-text-tertiary text-[10px]">{acc.tier} Plan</p>
                  </div>
                  <span className="font-mono-data text-red-alert text-xs">−{formatCurrency(TIER_MRR[acc.tier])}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-border">
                <div className="flex justify-between">
                  <span className="text-text-secondary text-xs">Total MRR lost</span>
                  <span className="font-mono-data text-red-alert font-semibold text-sm">−{formatCurrency(mrrLost)}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
