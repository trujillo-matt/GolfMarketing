import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DeliverableForm from '../components/forms/DeliverableForm'
import { formatDate } from '../utils/formatters'
import { Plus } from 'lucide-react'

const MONTHS = ['2026-05', '2026-04', '2026-03']
const MONTH_LABELS = { '2026-05': 'May 2026', '2026-04': 'April 2026', '2026-03': 'March 2026' }
const TYPES = ['All', 'social_post', 'video', 'email_campaign', 'ad_creative', 'report']
const TYPE_LABELS = { social_post: 'Social Post', video: 'Video', email_campaign: 'Email Campaign', ad_creative: 'Ad Creative', report: 'Report' }
const STATUSES = ['All', 'planned', 'in_progress', 'delivered', 'approved']

const STATUS_DOT = {
  approved:    'bg-green-light',
  delivered:   'bg-gold',
  in_progress: 'bg-blue-info',
  planned:     'bg-surface3 border border-border',
}

const STATUS_OPTIONS = STATUSES.slice(1).map(s => ({ value: s, label: s.replace('_', ' ') }))

export default function Deliverables() {
  const { deliverables, accounts, editDeliverable, removeDeliverable, saving } = useApp()
  const [month, setMonth] = useState('2026-05')
  const [typeFilter, setTypeFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [accountFilter, setAccountFilter] = useState('All')
  const [view, setView] = useState('table')

  const [showNew, setShowNew] = useState(false)
  const [editingDeliverable, setEditingDeliverable] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deletingDeliverable, setDeletingDeliverable] = useState(false)

  const activeAccounts = accounts.filter(a => a.status !== 'churned')

  const filtered = deliverables.filter(d => {
    if (d.month !== month) return false
    if (typeFilter !== 'All' && d.type !== typeFilter) return false
    if (statusFilter !== 'All' && d.status !== statusFilter) return false
    if (accountFilter !== 'All' && d.accountId !== accountFilter) return false
    return true
  }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))

  const getAccountName = (id) => accounts.find(a => a.id === id)?.name ?? 'Unknown'

  const statusCounts = filtered.reduce((acc, d) => {
    acc[d.status] = (acc[d.status] || 0) + 1
    return acc
  }, {})

  const calendarDays = {}
  filtered.forEach(d => {
    const day = d.dueDate.split('-')[2]
    if (!calendarDays[day]) calendarDays[day] = []
    calendarDays[day].push(d)
  })

  const daysInMonth = month === '2026-05' ? 31 : month === '2026-04' ? 30 : 31
  const firstDayOfWeek = new Date(`${month}-01`).getDay()

  async function handleStatusChange(id, status) {
    const today = new Date().toISOString().slice(0, 10)
    const deliveredDate = ['delivered', 'approved'].includes(status) ? today : null
    try { await editDeliverable(id, { status, deliveredDate }) } catch { /* global toast */ }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeletingDeliverable(true)
    try {
      await removeDeliverable(deleteTarget.id)
      setDeleteTarget(null)
      setEditingDeliverable(null)
    } catch { /* global toast */ } finally {
      setDeletingDeliverable(false)
    }
  }

  return (
    <div className="space-y-5">
      <Modal open={showNew} onClose={() => setShowNew(false)} title="New Deliverable" size="md">
        <DeliverableForm onClose={() => setShowNew(false)} />
      </Modal>

      <Modal open={!!editingDeliverable} onClose={() => setEditingDeliverable(null)} title="Edit Deliverable" size="md">
        {editingDeliverable && (
          <DeliverableForm
            deliverable={editingDeliverable}
            onClose={() => setEditingDeliverable(null)}
            onDelete={() => setDeleteTarget(editingDeliverable)}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Deliverable"
        description={`Delete "${deleteTarget?.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        loading={deletingDeliverable}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />

      {/* Status summary */}
      <div className="grid grid-cols-4 gap-3">
        {['planned', 'in_progress', 'delivered', 'approved'].map(status => (
          <div key={status} className="bg-surface border border-border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2 h-2 rounded-full ${STATUS_DOT[status]}`} />
              <p className="text-text-secondary text-xs capitalize">{status.replace('_', ' ')}</p>
            </div>
            <p className="font-mono-data text-text-primary font-bold text-2xl">{statusCounts[status] ?? 0}</p>
          </div>
        ))}
      </div>

      {/* Filters row */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex gap-1 bg-surface2 p-1 rounded-lg border border-border">
          {MONTHS.map(m => (
            <button
              key={m}
              onClick={() => setMonth(m)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                month === m ? 'bg-green-primary text-text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {MONTH_LABELS[m]}
            </button>
          ))}
        </div>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-surface2 border border-border text-text-secondary text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-green-mid"
        >
          {STATUSES.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s.replace('_',' ')}</option>)}
        </select>

        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="bg-surface2 border border-border text-text-secondary text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-green-mid"
        >
          {TYPES.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : TYPE_LABELS[t]}</option>)}
        </select>

        <select
          value={accountFilter}
          onChange={e => setAccountFilter(e.target.value)}
          className="bg-surface2 border border-border text-text-secondary text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-green-mid"
        >
          <option value="All">All Accounts</option>
          {activeAccounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>

        <div className="ml-auto flex items-center gap-3">
          <div className="flex gap-1 bg-surface2 p-1 rounded-lg border border-border">
            {['table','calendar'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize ${
                  view === v ? 'bg-green-primary text-text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <Button variant="primary" size="sm" onClick={() => setShowNew(true)}>
            <Plus size={13} />
            New Deliverable
          </Button>
        </div>
      </div>

      {view === 'table' ? (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Title</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Account</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Type</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Due Date</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Assigned</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => (
                <tr
                  key={d.id}
                  className={`border-b border-border/50 hover:bg-surface2 transition-colors cursor-pointer ${i === filtered.length-1 ? 'border-b-0' : ''}`}
                  onClick={() => setEditingDeliverable(d)}
                >
                  <td className="px-5 py-3 text-text-primary text-sm">{d.title}</td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{getAccountName(d.accountId)}</td>
                  <td className="px-3 py-3 text-text-secondary text-xs capitalize">{d.type.replace('_', ' ')}</td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{formatDate(d.dueDate)}</td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{d.assignedTo}</td>
                  <td className="px-3 py-3" onClick={e => e.stopPropagation()}>
                    <select
                      value={d.status}
                      onChange={e => handleStatusChange(d.id, e.target.value)}
                      disabled={saving}
                      className="bg-surface3 border border-border text-text-secondary text-xs rounded-md px-2 py-1 focus:outline-none focus:border-green-mid disabled:opacity-40"
                    >
                      {STATUS_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-10 text-text-tertiary text-sm">No deliverables match these filters</div>
          )}
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <div className="grid grid-cols-7 border-b border-border">
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
              <div key={d} className="px-2 py-2 text-center text-[10px] uppercase tracking-wider text-text-tertiary">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="h-24 border-b border-r border-border/30 bg-surface2/30" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const dayStr = String(day).padStart(2, '0')
              const dayDeliverables = calendarDays[dayStr] || []
              const isToday = month === '2026-05' && day === 18
              return (
                <div
                  key={day}
                  className={`h-24 border-b border-r border-border/30 p-1.5 overflow-hidden ${isToday ? 'bg-green-primary/10' : ''}`}
                >
                  <p className={`text-[10px] font-mono-data font-semibold mb-1 w-5 h-5 flex items-center justify-center rounded-full ${
                    isToday ? 'bg-green-light text-base' : 'text-text-tertiary'
                  }`}>{day}</p>
                  <div className="space-y-0.5">
                    {dayDeliverables.slice(0, 3).map(d => (
                      <div
                        key={d.id}
                        className="flex items-center gap-1 truncate cursor-pointer hover:opacity-80"
                        onClick={() => setEditingDeliverable(d)}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${STATUS_DOT[d.status] || 'bg-surface3'}`} />
                        <span className="text-[9px] text-text-secondary truncate">{d.title.split('—')[0].trim()}</span>
                      </div>
                    ))}
                    {dayDeliverables.length > 3 && (
                      <p className="text-[9px] text-text-tertiary">+{dayDeliverables.length - 3} more</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
