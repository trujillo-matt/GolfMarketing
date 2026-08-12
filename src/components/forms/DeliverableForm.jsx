import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import FormField from '../ui/FormField'
import SelectField from '../ui/SelectField'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'

const INPUT_CLASS = 'w-full bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-green-mid'

const TYPE_OPTIONS = [
  { value: 'social_post',    label: 'Social Post' },
  { value: 'video',          label: 'Video' },
  { value: 'email_campaign', label: 'Email Campaign' },
  { value: 'ad_creative',    label: 'Ad Creative' },
  { value: 'report',         label: 'Report' },
]

const STATUS_OPTIONS = [
  { value: 'planned',     label: 'Planned' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'delivered',   label: 'Delivered' },
  { value: 'approved',    label: 'Approved' },
]

const ASSIGNED_OPTIONS = [
  { value: 'Sarah M.', label: 'Sarah M.' },
  { value: 'Jake T.',  label: 'Jake T.' },
]

const DELIVERED_STATUSES = ['delivered', 'approved']

function empty() {
  return {
    accountId: '', type: 'social_post', title: '', status: 'planned',
    dueDate: '', deliveredDate: '', assignedTo: 'Sarah M.',
  }
}

function fromDeliverable(d) {
  return {
    accountId:     d.accountId,
    type:          d.type,
    title:         d.title,
    status:        d.status,
    dueDate:       d.dueDate,
    deliveredDate: d.deliveredDate ?? '',
    assignedTo:    d.assignedTo,
  }
}

export default function DeliverableForm({ deliverable, onClose, onDelete }) {
  const { accounts, addDeliverable, editDeliverable, saving } = useApp()
  const [fields, setFields] = useState(deliverable ? fromDeliverable(deliverable) : empty())
  const [errors, setErrors] = useState({})

  const activeAccounts = accounts.filter(a => a.status !== 'churned')
  const accountOptions = activeAccounts.map(a => ({ value: a.id, label: a.name }))

  const set = (k, v) => setFields(f => ({ ...f, [k]: v }))

  function validate() {
    const e = {}
    if (!fields.accountId) e.accountId = 'Required'
    if (!fields.title.trim()) e.title = 'Required'
    if (!fields.dueDate) e.dueDate = 'Required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    try {
      const payload = {
        ...fields,
        deliveredDate: DELIVERED_STATUSES.includes(fields.status) ? (fields.deliveredDate || null) : null,
      }
      if (deliverable) {
        await editDeliverable(deliverable.id, payload)
      } else {
        await addDeliverable(payload)
      }
      onClose()
    } catch { /* global toast */ }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Account" htmlFor="del-account" required error={errors.accountId}>
        <SelectField
          id="del-account"
          value={fields.accountId}
          onChange={e => set('accountId', e.target.value)}
          options={accountOptions}
          placeholder="Select account…"
        />
      </FormField>

      <FormField label="Title" htmlFor="del-title" required error={errors.title}>
        <input
          id="del-title"
          className={INPUT_CLASS}
          value={fields.title}
          onChange={e => set('title', e.target.value)}
          placeholder="May Social Calendar — 12 Posts"
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Type" htmlFor="del-type">
          <SelectField id="del-type" value={fields.type} onChange={e => set('type', e.target.value)} options={TYPE_OPTIONS} />
        </FormField>
        <FormField label="Status" htmlFor="del-status">
          <SelectField id="del-status" value={fields.status} onChange={e => set('status', e.target.value)} options={STATUS_OPTIONS} />
        </FormField>
        <FormField label="Due Date" htmlFor="del-due" required error={errors.dueDate}>
          <input id="del-due" type="date" className={INPUT_CLASS} value={fields.dueDate} onChange={e => set('dueDate', e.target.value)} />
        </FormField>
        {DELIVERED_STATUSES.includes(fields.status) && (
          <FormField label="Delivered Date" htmlFor="del-delivered">
            <input id="del-delivered" type="date" className={INPUT_CLASS} value={fields.deliveredDate} onChange={e => set('deliveredDate', e.target.value)} />
          </FormField>
        )}
        <FormField label="Assigned To" htmlFor="del-assigned">
          <SelectField id="del-assigned" value={fields.assignedTo} onChange={e => set('assignedTo', e.target.value)} options={ASSIGNED_OPTIONS} />
        </FormField>
      </div>

      <div className="flex items-center justify-between pt-2">
        {deliverable && onDelete ? (
          <Button type="button" variant="danger" size="sm" onClick={onDelete}>Delete</Button>
        ) : <span />}
        <div className="flex gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving && <Spinner size="sm" />}
            {deliverable ? 'Save Changes' : 'Create Deliverable'}
          </Button>
        </div>
      </div>
    </form>
  )
}
