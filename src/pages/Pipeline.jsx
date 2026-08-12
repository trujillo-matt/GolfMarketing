import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Badge from '../components/ui/Badge'
import Drawer from '../components/ui/Drawer'
import Modal from '../components/ui/Modal'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import LeadForm from '../components/forms/LeadForm'
import { formatCurrency, formatDate } from '../utils/formatters'
import { User, Mail, Calendar, Plus, Pencil, Trash2 } from 'lucide-react'

const STAGES = [
  { key: 'prospect',  label: 'Prospect',      color: 'border-t-text-tertiary' },
  { key: 'contacted', label: 'Contacted',      color: 'border-t-blue-info' },
  { key: 'proposal',  label: 'Proposal Sent',  color: 'border-t-amber-warn' },
  { key: 'won',       label: 'Closed Won',     color: 'border-t-green-light' },
  { key: 'lost',      label: 'Closed Lost',    color: 'border-t-red-alert' },
]

const SOURCE_LABELS = {
  referral: 'Referral', inbound: 'Inbound', 'cold-outreach': 'Cold Outreach', event: 'Event'
}

export default function Pipeline() {
  const { leads, editLead, removeLead, saving } = useApp()
  const [selectedLead, setSelectedLead] = useState(null)
  const [showNewLead, setShowNewLead] = useState(false)
  const [editingLead, setEditingLead] = useState(null)
  const [deletingLead, setDeletingLead] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const openLeads = leads.filter(l => !['won','lost'].includes(l.stage))
  const pipelineValue = openLeads.reduce((s, l) => s + l.estimatedMRR, 0)
  const wonLeads = leads.filter(l => l.stage === 'won')
  const conversionRate = leads.length ? ((wonLeads.length / leads.length) * 100).toFixed(0) : 0

  // Keep drawer in sync with live data
  const liveLead = selectedLead ? leads.find(l => l.id === selectedLead.id) ?? selectedLead : null

  async function handleStageChange(stage) {
    try {
      await editLead(liveLead.id, { stage })
      setSelectedLead(l => ({ ...l, stage }))
    } catch { /* global toast */ }
  }

  async function handleDelete() {
    setDeletingLead(true)
    try {
      await removeLead(liveLead.id)
      setConfirmDelete(false)
      setSelectedLead(null)
    } catch { /* global toast */ } finally {
      setDeletingLead(false)
    }
  }

  return (
    <div className="space-y-5">
      {/* New Lead modal */}
      <Modal open={showNewLead} onClose={() => setShowNewLead(false)} title="New Lead" size="lg">
        <LeadForm onClose={() => setShowNewLead(false)} />
      </Modal>

      {/* Edit Lead modal */}
      <Modal open={!!editingLead} onClose={() => setEditingLead(null)} title="Edit Lead" size="lg">
        {editingLead && <LeadForm lead={editingLead} onClose={() => { setEditingLead(null) }} />}
      </Modal>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete Lead"
        description={`Remove "${liveLead?.courseName}" from the pipeline? This cannot be undone.`}
        confirmLabel="Delete Lead"
        loading={deletingLead}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
      />

      {/* Metrics bar */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Pipeline Value', value: formatCurrency(pipelineValue), sub: `${openLeads.length} open leads` },
          { label: 'Conversion Rate', value: `${conversionRate}%`, sub: `${wonLeads.length} closed won` },
          { label: 'Avg. Lead Value', value: formatCurrency(openLeads.length ? Math.round(pipelineValue / openLeads.length) : 0), sub: 'Per open lead' },
          { label: 'Leads This Month', value: leads.filter(l => l.createdAt >= '2026-05-01').length, sub: 'New in May 2026' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="bg-surface border border-border rounded-xl p-5">
            <p className="text-text-secondary text-xs uppercase tracking-wider mb-2">{label}</p>
            <p className="font-mono-data font-bold text-xl text-text-primary">{value}</p>
            <p className="text-text-tertiary text-xs mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Kanban + New Lead button */}
      <div className="flex items-center justify-end">
        <Button variant="primary" size="sm" onClick={() => setShowNewLead(true)}>
          <Plus size={13} />
          New Lead
        </Button>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {STAGES.map(({ key, label, color }) => {
          const stageLeads = leads.filter(l => l.stage === key)
          const stageValue = stageLeads.reduce((s, l) => s + l.estimatedMRR, 0)
          return (
            <div key={key} className="flex flex-col gap-3">
              <div className={`bg-surface2 border border-border rounded-xl p-3 border-t-2 ${color}`}>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary text-xs font-medium">{label}</span>
                  <span className="font-mono-data text-text-tertiary text-[10px] bg-surface3 px-1.5 py-0.5 rounded-md">
                    {stageLeads.length}
                  </span>
                </div>
                {stageValue > 0 && (
                  <p className="font-mono-data text-text-tertiary text-[10px] mt-1">{formatCurrency(stageValue)}</p>
                )}
              </div>

              {stageLeads.map(lead => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="bg-surface border border-border rounded-xl p-3 hover:border-green-mid/40 cursor-pointer transition-colors"
                >
                  <p className="text-text-primary text-xs font-semibold leading-snug">{lead.courseName}</p>
                  <p className="text-text-tertiary text-[10px] mt-0.5">{lead.contactName}</p>
                  <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-border/50">
                    <Badge variant={lead.source === 'referral' ? 'onboarding' : lead.source === 'event' ? 'delivered' : 'planned'} label={SOURCE_LABELS[lead.source]} />
                    <span className="font-mono-data text-gold text-[10px] font-semibold">{formatCurrency(lead.estimatedMRR)}/mo</span>
                  </div>
                  {lead.followUpDate && (
                    <div className="flex items-center gap-1 mt-2">
                      <Calendar size={9} className="text-text-tertiary" />
                      <span className="text-text-tertiary text-[10px]">{formatDate(lead.followUpDate)}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {/* Lead detail drawer */}
      <Drawer open={!!selectedLead} onClose={() => setSelectedLead(null)} title={liveLead?.courseName ?? ''}>
        {liveLead && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <Badge variant={liveLead.stage} />
              <span className="font-mono-data text-gold font-bold text-lg">{formatCurrency(liveLead.estimatedMRR)}/mo</span>
            </div>

            {/* Stage quick-change */}
            <div>
              <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-2">Move to stage</p>
              <div className="flex flex-wrap gap-1.5">
                {STAGES.map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => handleStageChange(key)}
                    disabled={saving}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors disabled:opacity-40 ${
                      liveLead.stage === key
                        ? 'bg-green-mid text-white'
                        : 'bg-surface3 text-text-secondary hover:text-text-primary hover:bg-surface3'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-surface2 rounded-lg p-3">
                <User size={14} className="text-text-tertiary flex-shrink-0" />
                <div>
                  <p className="text-text-tertiary text-[10px] uppercase tracking-wider">Contact</p>
                  <p className="text-text-primary text-sm font-medium">{liveLead.contactName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-surface2 rounded-lg p-3">
                <Mail size={14} className="text-text-tertiary flex-shrink-0" />
                <div>
                  <p className="text-text-tertiary text-[10px] uppercase tracking-wider">Email</p>
                  <p className="text-text-primary text-sm">{liveLead.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-surface2 rounded-lg p-3">
                  <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Source</p>
                  <p className="text-text-primary text-sm">{SOURCE_LABELS[liveLead.source]}</p>
                </div>
                <div className="bg-surface2 rounded-lg p-3">
                  <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Assigned</p>
                  <p className="text-text-primary text-sm">{liveLead.assignedTo}</p>
                </div>
                <div className="bg-surface2 rounded-lg p-3">
                  <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Created</p>
                  <p className="text-text-primary text-sm">{formatDate(liveLead.createdAt)}</p>
                </div>
                {liveLead.followUpDate && (
                  <div className="bg-surface2 rounded-lg p-3">
                    <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Follow-up</p>
                    <p className="text-text-primary text-sm">{formatDate(liveLead.followUpDate)}</p>
                  </div>
                )}
              </div>
            </div>

            {liveLead.notes && (
              <div>
                <p className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-2">Notes</p>
                <p className="text-text-secondary text-sm leading-relaxed bg-surface2 rounded-lg p-3">{liveLead.notes}</p>
              </div>
            )}

            {/* Drawer actions */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <Button variant="danger" size="sm" onClick={() => setConfirmDelete(true)}>
                <Trash2 size={12} />
                Delete Lead
              </Button>
              <Button variant="secondary" size="sm" onClick={() => { setEditingLead(liveLead); setSelectedLead(null) }}>
                <Pencil size={12} />
                Edit Lead
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
