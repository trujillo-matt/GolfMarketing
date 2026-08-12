import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import FormField from '../ui/FormField'
import SelectField from '../ui/SelectField'
import TextArea from '../ui/TextArea'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'

const INPUT_CLASS = 'w-full bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-green-mid'

const SOURCE_OPTIONS = [
  { value: 'referral',      label: 'Referral' },
  { value: 'inbound',       label: 'Inbound' },
  { value: 'cold-outreach', label: 'Cold Outreach' },
  { value: 'event',         label: 'Event' },
]

const STAGE_OPTIONS = [
  { value: 'prospect',  label: 'Prospect' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'proposal',  label: 'Proposal Sent' },
  { value: 'won',       label: 'Closed Won' },
  { value: 'lost',      label: 'Closed Lost' },
]

const ASSIGNED_OPTIONS = [
  { value: 'Sarah M.', label: 'Sarah M.' },
  { value: 'Jake T.',  label: 'Jake T.' },
]

function empty() {
  return {
    courseName: '', contactName: '', email: '', source: 'referral',
    stage: 'prospect', estimatedMRR: 1997, followUpDate: '', assignedTo: 'Sarah M.', notes: '',
  }
}

function fromLead(l) {
  return {
    courseName:   l.courseName,
    contactName:  l.contactName,
    email:        l.email,
    source:       l.source,
    stage:        l.stage,
    estimatedMRR: l.estimatedMRR,
    followUpDate: l.followUpDate ?? '',
    assignedTo:   l.assignedTo,
    notes:        l.notes ?? '',
  }
}

export default function LeadForm({ lead, onClose }) {
  const { addLead, editLead, saving } = useApp()
  const [fields, setFields] = useState(lead ? fromLead(lead) : empty())
  const [errors, setErrors] = useState({})

  const set = (k, v) => setFields(f => ({ ...f, [k]: v }))

  function validate() {
    const e = {}
    if (!fields.courseName.trim())  e.courseName  = 'Required'
    if (!fields.contactName.trim()) e.contactName = 'Required'
    if (!fields.email.trim())       e.email       = 'Required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    try {
      const payload = {
        ...fields,
        estimatedMRR: Number(fields.estimatedMRR),
        followUpDate: fields.followUpDate || null,
        notes:        fields.notes || null,
      }
      if (lead) {
        await editLead(lead.id, payload)
      } else {
        await addLead(payload)
      }
      onClose()
    } catch {
      // global toast handles the error
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <FormField label="Course Name" htmlFor="lead-course" required error={errors.courseName}>
            <input id="lead-course" className={INPUT_CLASS} value={fields.courseName} onChange={e => set('courseName', e.target.value)} placeholder="Magnolia Bend Golf Club" />
          </FormField>
        </div>
        <FormField label="Contact Name" htmlFor="lead-cname" required error={errors.contactName}>
          <input id="lead-cname" className={INPUT_CLASS} value={fields.contactName} onChange={e => set('contactName', e.target.value)} placeholder="Steve Aldridge" />
        </FormField>
        <FormField label="Email" htmlFor="lead-email" required error={errors.email}>
          <input id="lead-email" type="email" className={INPUT_CLASS} value={fields.email} onChange={e => set('email', e.target.value)} placeholder="s.aldridge@course.com" />
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Source" htmlFor="lead-source">
          <SelectField id="lead-source" value={fields.source} onChange={e => set('source', e.target.value)} options={SOURCE_OPTIONS} />
        </FormField>
        <FormField label="Stage" htmlFor="lead-stage">
          <SelectField id="lead-stage" value={fields.stage} onChange={e => set('stage', e.target.value)} options={STAGE_OPTIONS} />
        </FormField>
        <FormField label="Estimated MRR ($)" htmlFor="lead-mrr">
          <input id="lead-mrr" type="number" className={INPUT_CLASS} value={fields.estimatedMRR} onChange={e => set('estimatedMRR', e.target.value)} min={0} />
        </FormField>
        <FormField label="Follow-up Date" htmlFor="lead-followup">
          <input id="lead-followup" type="date" className={INPUT_CLASS} value={fields.followUpDate} onChange={e => set('followUpDate', e.target.value)} />
        </FormField>
        <FormField label="Assigned To" htmlFor="lead-assigned">
          <SelectField id="lead-assigned" value={fields.assignedTo} onChange={e => set('assignedTo', e.target.value)} options={ASSIGNED_OPTIONS} />
        </FormField>
      </div>

      <FormField label="Notes" htmlFor="lead-notes">
        <TextArea id="lead-notes" value={fields.notes} onChange={e => set('notes', e.target.value)} placeholder="Any context or background on this lead…" rows={3} />
      </FormField>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving && <Spinner size="sm" />}
          {lead ? 'Save Changes' : 'Create Lead'}
        </Button>
      </div>
    </form>
  )
}
