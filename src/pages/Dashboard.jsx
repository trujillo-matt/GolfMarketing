import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts'
import { useApp } from '../context/AppContext'
import Card, { CardHeader } from '../components/ui/Card'
import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'
import { formatCurrency, formatDate } from '../utils/formatters'
import { DollarSign, Users, Target, TrendingDown, Activity } from 'lucide-react'

const PIPELINE_STAGE_COLORS = {
  prospect:  '#4A90A4',
  contacted: '#C9A84C',
  proposal:  '#52B788',
}

const DELIVERABLE_COLORS = {
  approved:    '#52B788',
  delivered:   '#C9A84C',
  in_progress: '#4A90A4',
  planned:     '#2C3E32',
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface2 border border-border rounded-lg px-3 py-2 shadow-xl">
      <p className="text-text-secondary text-xs mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-text-primary text-sm font-mono-data font-semibold">
          {typeof p.value === 'number' && p.name === 'mrr'
            ? formatCurrency(p.value)
            : p.value}
        </p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { accounts, leads, deliverables, billingRecords, mrrTrend, activeMRR, pipelineValue, activeAccounts, atRiskAccounts } = useApp()
  const navigate = useNavigate()

  // KPIs
  const churnRate = ((accounts.filter(a => a.status === 'churned').length / accounts.length) * 100).toFixed(1)
  const prevMRR = mrrTrend[mrrTrend.length - 2]?.mrr ?? activeMRR
  const mrrGrowth = (((activeMRR - prevMRR) / prevMRR) * 100).toFixed(1)

  // Pipeline stage counts
  const stageCounts = leads.reduce((acc, l) => {
    acc[l.stage] = (acc[l.stage] || 0) + 1
    return acc
  }, {})
  const pipelineData = [
    { stage: 'Prospect',  count: stageCounts.prospect  || 0, fill: PIPELINE_STAGE_COLORS.prospect },
    { stage: 'Contacted', count: stageCounts.contacted || 0, fill: PIPELINE_STAGE_COLORS.contacted },
    { stage: 'Proposal',  count: stageCounts.proposal  || 0, fill: PIPELINE_STAGE_COLORS.proposal },
  ]

  // Deliverable health for current month
  const mayDeliverables = deliverables.filter(d => d.month === '2026-05')
  const deliverableStatusData = Object.entries(
    mayDeliverables.reduce((acc, d) => { acc[d.status] = (acc[d.status] || 0) + 1; return acc }, {})
  ).map(([status, count]) => ({ name: status, value: count, fill: DELIVERABLE_COLORS[status] || '#2C3E32' }))

  // Top 5 accounts by MRR
  const topAccounts = [...accounts]
    .filter(a => a.status === 'active')
    .sort((a, b) => b.mrr - a.mrr)
    .slice(0, 5)

  // Recent activity (merge all activity logs)
  const recentActivity = accounts
    .flatMap(a => a.activityLog.map(e => ({ ...e, accountName: a.name })))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8)

  // Overdue billing
  const overdueBilling = billingRecords.filter(b => b.status === 'overdue')
  const overdueAmount = overdueBilling.reduce((s, b) => s + b.amount, 0)

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Monthly Recurring Revenue"
          value={formatCurrency(activeMRR)}
          subValue={`${activeAccounts + accounts.filter(a=>a.status==='at-risk').length} paying accounts`}
          trend={parseFloat(mrrGrowth)}
          trendLabel={`${mrrGrowth > 0 ? '+' : ''}${mrrGrowth}% vs last month`}
          icon={DollarSign}
          accent
        />
        <StatCard
          label="Active Accounts"
          value={activeAccounts}
          subValue={`${accounts.filter(a=>a.status==='onboarding').length} onboarding`}
          trend={1}
          trendLabel="+1 new this month"
          icon={Users}
        />
        <StatCard
          label="Pipeline Value"
          value={formatCurrency(pipelineValue)}
          subValue={`${leads.filter(l=>!['won','lost'].includes(l.stage)).length} open leads`}
          trend={0}
          trendLabel="Stable"
          icon={Target}
        />
        <StatCard
          label="Churn Rate"
          value={`${churnRate}%`}
          subValue={`${atRiskAccounts} accounts at risk`}
          trend={atRiskAccounts > 0 ? -1 : 0}
          trendLabel={`${atRiskAccounts} at-risk accounts`}
          icon={TrendingDown}
        />
      </div>

      {/* MRR Chart + Pipeline snapshot */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <CardHeader title="MRR Trend" subtitle="Last 12 months" />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mrrTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2C3E32" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#4A5E52' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 10, fill: '#4A5E52' }}
                axisLine={false} tickLine={false}
                tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
                width={42}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="mrr" stroke="#52B788" strokeWidth={2} fill="url(#mrrGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardHeader title="Pipeline Snapshot" subtitle="Active stages" />
          <div className="space-y-3 mt-2">
            {pipelineData.map(({ stage, count, fill }) => (
              <div key={stage}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-secondary">{stage}</span>
                  <span className="text-text-primary font-mono-data font-medium">{count}</span>
                </div>
                <div className="h-1.5 bg-surface3 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(count / 4) * 100}%`, backgroundColor: fill }}
                  />
                </div>
              </div>
            ))}
            <div className="pt-3 border-t border-border">
              <p className="text-text-tertiary text-xs">Pipeline value</p>
              <p className="text-gold font-mono-data font-semibold text-lg mt-0.5">{formatCurrency(pipelineValue)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Top accounts */}
        <Card className="col-span-2" padding={false}>
          <div className="p-5 border-b border-border">
            <CardHeader title="Top Accounts" subtitle="By monthly recurring revenue" />
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-2.5">Account</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-2.5">Tier</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-2.5">Status</th>
                <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-2.5">MRR</th>
              </tr>
            </thead>
            <tbody>
              {topAccounts.map((acc, i) => (
                <tr
                  key={acc.id}
                  className="border-b border-border/50 hover:bg-surface2 cursor-pointer transition-colors"
                  onClick={() => navigate(`/accounts/${acc.id}`)}
                >
                  <td className="px-5 py-3">
                    <p className="text-text-primary text-sm font-medium">{acc.name}</p>
                    <p className="text-text-tertiary text-xs">{acc.location.city}, {acc.location.state}</p>
                  </td>
                  <td className="px-3 py-3"><Badge variant={acc.tier} /></td>
                  <td className="px-3 py-3"><Badge variant={acc.status} /></td>
                  <td className="px-5 py-3 text-right">
                    <span className="font-mono-data text-text-primary font-semibold text-sm">{formatCurrency(acc.mrr)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Deliverable health + activity */}
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader title="Deliverable Health" subtitle="May 2026" />
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={80} height={80}>
                <PieChart>
                  <Pie data={deliverableStatusData} dataKey="value" cx="50%" cy="50%" innerRadius={25} outerRadius={38} paddingAngle={2}>
                    {deliverableStatusData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-1.5">
                {deliverableStatusData.map(d => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: d.fill }} />
                      <span className="text-text-secondary capitalize">{d.name.replace('_', ' ')}</span>
                    </div>
                    <span className="font-mono-data text-text-primary">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {overdueAmount > 0 && (
            <Card className="border-red-alert/30 bg-red-alert/5">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-red-alert/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Activity size={14} className="text-red-alert" />
                </div>
                <div>
                  <p className="text-red-alert text-xs font-semibold">Overdue Invoices</p>
                  <p className="text-text-primary font-mono-data font-bold text-lg mt-0.5">{formatCurrency(overdueAmount)}</p>
                  <p className="text-text-tertiary text-xs mt-1">{overdueBilling.length} invoice{overdueBilling.length !== 1 ? 's' : ''} past due</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader title="Recent Activity" subtitle="Latest updates across all accounts" />
        <div className="space-y-0 -mx-1">
          {recentActivity.map((event, i) => (
            <div key={event.id} className={`flex items-start gap-3 px-1 py-2.5 ${i < recentActivity.length - 1 ? 'border-b border-border/50' : ''}`}>
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                event.type === 'billing' ? 'bg-green-light' :
                event.type === 'deliverable' ? 'bg-gold' : 'bg-blue-info'
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-text-primary text-xs">{event.description}</p>
                <p className="text-text-tertiary text-[10px] mt-0.5">{event.accountName}</p>
              </div>
              <p className="text-text-tertiary text-[10px] flex-shrink-0">{formatDate(event.createdAt)}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
