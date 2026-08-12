import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Mail, Phone, FileText, Video, Archive, File, Plus, Trash2, Pencil } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Badge from '../../components/ui/Badge'
import Card, { CardHeader } from '../../components/ui/Card'
import ProgressBar from '../../components/ui/ProgressBar'
import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import NoteForm from '../../components/forms/NoteForm'
import AccountForm from '../../components/forms/AccountForm'
import Modal from '../../components/ui/Modal'
import { formatCurrency, formatDate } from '../../utils/formatters'

const TABS = ['Overview', 'Deliverables', 'Billing', 'Files', 'Notes']

const FILE_ICONS = { pdf: FileText, video: Video, zip: Archive, doc: File }

export default function AccountDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { accounts, deliverables: allDeliverables, billingRecords, removeNote, saving } = useApp()
  const account = accounts.find(a => a.id === id)
  const [activeTab, setActiveTab] = useState('Overview')
  const [showNoteForm, setShowNoteForm] = useState(false)
  const [deleteNoteId, setDeleteNoteId] = useState(null)
  const [deletingNote, setDeletingNote] = useState(false)
  const [showEditAccount, setShowEditAccount] = useState(false)

  if (!account) {
    return (
      <div className="text-center py-20 text-text-tertiary">
        Account not found. <button onClick={() => navigate('/accounts')} className="text-green-light underline">Back to accounts</button>
      </div>
    )
  }

  const deliverables = allDeliverables.filter(d => d.accountId === id)
  const billing = billingRecords.filter(b => b.accountId === id)

  const healthColor = account.healthScore >= 70 ? 'bg-green-light' : account.healthScore >= 45 ? 'bg-amber-warn' : 'bg-red-alert'
  const healthTextColor = account.healthScore >= 70 ? 'text-green-light' : account.healthScore >= 45 ? 'text-amber-warn' : 'text-red-alert'

  return (
    <div className="space-y-5">
      <Modal open={showEditAccount} onClose={() => setShowEditAccount(false)} title="Edit Account" size="lg">
        <AccountForm account={account} onClose={() => setShowEditAccount(false)} />
      </Modal>

      {/* Back + header */}
      <div>
        <button
          onClick={() => navigate('/accounts')}
          className="flex items-center gap-1.5 text-text-secondary text-xs hover:text-text-primary transition-colors mb-4"
        >
          <ArrowLeft size={12} />
          All Accounts
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-text-primary text-2xl font-semibold">{account.name}</h1>
              <Badge variant={account.status} />
              <Badge variant={account.tier} />
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin size={12} className="text-text-tertiary" />
              <p className="text-text-secondary text-sm">{account.location.city}, {account.location.state}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-text-tertiary text-xs uppercase tracking-wider">MRR</p>
              <p className="font-mono-data text-gold font-bold text-2xl">{formatCurrency(account.mrr)}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setShowEditAccount(true)}>
              <Pencil size={13} />
              Edit
            </Button>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-0.5 border-b border-border -mx-8 px-8">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-green-light text-text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-3 gap-5">
          {/* Contact + contract */}
          <div className="col-span-2 space-y-5">
            <Card>
              <CardHeader title="Contact Information" />
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar name={account.contact.name} size="lg" />
                  <div>
                    <p className="text-text-primary font-medium text-sm">{account.contact.name}</p>
                    <p className="text-text-tertiary text-xs">Primary Contact</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <Mail size={13} className="text-text-tertiary" />
                    <a href={`mailto:${account.contact.email}`} className="hover:text-text-primary transition-colors truncate">{account.contact.email}</a>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <Phone size={13} className="text-text-tertiary" />
                    <span>{account.contact.phone}</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Contract Details" />
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-text-tertiary text-xs uppercase tracking-wider mb-1">Start Date</p>
                  <p className="text-text-primary text-sm">{formatDate(account.contractStartDate)}</p>
                </div>
                <div>
                  <p className="text-text-tertiary text-xs uppercase tracking-wider mb-1">Plan Tier</p>
                  <Badge variant={account.tier} />
                </div>
                <div>
                  <p className="text-text-tertiary text-xs uppercase tracking-wider mb-1">Status</p>
                  <Badge variant={account.status} />
                </div>
              </div>
            </Card>
          </div>

          {/* Health + activity */}
          <div className="space-y-5">
            {account.healthScore > 0 && (
              <Card>
                <CardHeader title="Account Health" />
                <div className="text-center py-2">
                  <p className={`font-mono-data font-bold text-4xl ${healthTextColor}`}>{account.healthScore}</p>
                  <p className="text-text-tertiary text-xs mt-1">out of 100</p>
                </div>
                <ProgressBar value={account.healthScore} color={healthColor} className="mt-3" />
              </Card>
            )}

            <Card padding={false}>
              <div className="p-4 border-b border-border">
                <p className="text-text-primary text-sm font-semibold">Activity Log</p>
              </div>
              <div className="divide-y divide-border/50">
                {account.activityLog.map(event => (
                  <div key={event.id} className="px-4 py-3">
                    <p className="text-text-primary text-xs">{event.description}</p>
                    <p className="text-text-tertiary text-[10px] mt-0.5">{formatDate(event.createdAt)}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'Deliverables' && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Title</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Type</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Status</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Due Date</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Assigned</th>
              </tr>
            </thead>
            <tbody>
              {deliverables.sort((a,b) => new Date(b.dueDate) - new Date(a.dueDate)).map((d, i) => (
                <tr key={d.id} className={`border-b border-border/50 ${i === deliverables.length-1 ? 'border-b-0' : ''}`}>
                  <td className="px-5 py-3 text-text-primary text-sm">{d.title}</td>
                  <td className="px-3 py-3">
                    <span className="text-text-secondary text-xs capitalize">{d.type.replace('_', ' ')}</span>
                  </td>
                  <td className="px-3 py-3"><Badge variant={d.status} /></td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{formatDate(d.dueDate)}</td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{d.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {deliverables.length === 0 && (
            <div className="text-center py-10 text-text-tertiary text-sm">No deliverables yet</div>
          )}
        </div>
      )}

      {activeTab === 'Billing' && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Invoice</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Status</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Due Date</th>
                <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-3">Paid Date</th>
                <th className="text-right text-[10px] uppercase tracking-wider text-text-tertiary px-5 py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {billing.sort((a,b) => new Date(b.dueDate) - new Date(a.dueDate)).map((b, i) => (
                <tr key={b.id} className={`border-b border-border/50 ${i === billing.length-1 ? 'border-b-0' : ''}`}>
                  <td className="px-5 py-3 font-mono-data text-text-secondary text-xs">{b.invoiceNumber}</td>
                  <td className="px-3 py-3"><Badge variant={b.status} /></td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{formatDate(b.dueDate)}</td>
                  <td className="px-3 py-3 text-text-secondary text-xs">{formatDate(b.paidDate)}</td>
                  <td className="px-5 py-3 text-right font-mono-data text-text-primary font-semibold text-sm">{formatCurrency(b.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {billing.length === 0 && (
            <div className="text-center py-10 text-text-tertiary text-sm">No billing records</div>
          )}
        </div>
      )}

      {activeTab === 'Files' && (
        <div className="grid grid-cols-2 gap-3">
          {account.files.map(file => {
            const Icon = FILE_ICONS[file.type] || File
            return (
              <div key={file.id} className="bg-surface border border-border rounded-xl p-4 flex items-center gap-3 hover:border-green-mid/40 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-surface2 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-text-primary text-sm font-medium truncate">{file.name}</p>
                  <p className="text-text-tertiary text-xs">{file.size} · {formatDate(file.uploadedAt)}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {activeTab === 'Notes' && (
        <div className="space-y-3">
          {/* Add note toggle */}
          {!showNoteForm ? (
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setShowNoteForm(true)}>
                <Plus size={13} />
                Add Note
              </Button>
            </div>
          ) : (
            <NoteForm accountId={id} onDone={() => setShowNoteForm(false)} />
          )}

          {account.notes.map(note => (
            <Card key={note.id}>
              <div className="flex items-start gap-3">
                <Avatar name={note.author} size="sm" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-text-primary text-xs font-semibold">{note.author}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-text-tertiary text-[10px]">{formatDate(note.createdAt)}</p>
                      <button
                        onClick={() => setDeleteNoteId(note.id)}
                        className="text-text-tertiary hover:text-red-alert transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{note.body}</p>
                </div>
              </div>
            </Card>
          ))}
          {account.notes.length === 0 && !showNoteForm && (
            <div className="text-center py-10 text-text-tertiary text-sm">No notes yet</div>
          )}

          <ConfirmDialog
            open={!!deleteNoteId}
            title="Delete Note"
            description="Are you sure you want to delete this note? This cannot be undone."
            confirmLabel="Delete"
            loading={deletingNote}
            onCancel={() => setDeleteNoteId(null)}
            onConfirm={async () => {
              setDeletingNote(true)
              try { await removeNote(id, deleteNoteId) } finally { setDeletingNote(false); setDeleteNoteId(null) }
            }}
          />
        </div>
      )}
    </div>
  )
}
