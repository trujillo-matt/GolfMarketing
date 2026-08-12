import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import FormField from '../ui/FormField'
import SelectField from '../ui/SelectField'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'

const INPUT_CLASS = 'w-full bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-green-mid'

const TIER_OPTIONS = [
  { value: 'Basic', label: 'Basic — $997/mo' },
  { value: 'Growth', label: 'Growth — $1,997/mo' },
  { value: 'Pro', label: 'Pro — $3,997/mo' },
]

const TIER_MRR = { Basic: 997, Growth: 1997, Pro: 3997 }

const STATUS_OPTIONS = [
  { value: 'onboarding', label: 'Onboarding' },
  { value: 'active', label: 'Active' },
  { value: 'at-risk', label: 'At Risk' },
  { value: 'churned', label: 'Churned' },
]

function empty() {
  return {
    name: '', city: '', state: '', contactName: '', contactEmail: '', contactPhone: '',
    contractStartDate: '', tier: 'Growth', status: 'onboarding', mrr: 1997, healthScore: 50,
  }
}

function fromAccount(acc) {
  return {
    name:              acc.name,
    city:              acc.location.city,
    state:             acc.location.state,
    contactName:       acc.contact.name,
    contactEmail:      acc.contact.email,
    contactPhone:      acc.contact.phone,
    contractStartDate: acc.contractStartDate,
    tier:              acc.tier,
    status:            acc.status,
    mrr:               acc.mrr,
    healthScore:       acc.healthScore,
  }
}

export default function AccountForm({ account, onClose }) {
  const { addAccount, editAccount, saving } = useApp()
  const [fields, setFields] = useState(account ? fromAccount(account) : empty())
  const [errors, setErrors] = useState({})

  const set = (k, v) => setFields(f => ({ ...f, [k]: v }))

  function validate() {
    const e = {}
    if (!fields.name.trim())              e.name = 'Required'
    if (!fields.city.trim())              e.city = 'Required'
    if (!fields.state.trim())             e.state = 'Required'
    if (!fields.contactName.trim())       e.contactName = 'Required'
    if (!fields.contactEmail.trim())      e.contactEmail = 'Required'
    if (!fields.contractStartDate.trim()) e.contractStartDate = 'Required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    try {
      if (account) {
        await editAccount(account.id, fields)
      } else {
        await addAccount(fields)
      }
      onClose()
    } catch {
      // saveError is shown globally via toast
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <FormField label="Course / Club Name" htmlFor="acc-name" required error={errors.name}>
            <input id="acc-name" className={INPUT_CLASS} value={fields.name} onChange={e => set('name', e.target.value)} placeholder="Pineridge Golf Club" />
          </FormField>
        </div>
        <FormField label="City" htmlFor="acc-city" required error={errors.city}>
          <input id="acc-city" className={INPUT_CLASS} value={fields.city} onChange={e => set('city', e.target.value)} placeholder="Augusta" />
        </FormField>
        <FormField label="State" htmlFor="acc-state" required error={errors.state}>
          <input id="acc-state" className={INPUT_CLASS} value={fields.state} onChange={e => set('state', e.target.value)} placeholder="GA" maxLength={2} />
        </FormField>
      </div>

      <div className="border-t border-border pt-4 grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <FormField label="Contact Name" htmlFor="acc-cname" required error={errors.contactName}>
            <input id="acc-cname" className={INPUT_CLASS} value={fields.contactName} onChange={e => set('contactName', e.target.value)} placeholder="Robert Harlan" />
          </FormField>
        </div>
        <FormField label="Contact Email" htmlFor="acc-cemail" error={errors.contactEmail}>
          <input id="acc-cemail" type="email" className={INPUT_CLASS} value={fields.contactEmail} onChange={e => set('contactEmail', e.target.value)} placeholder="r.harlan@course.com" />
        </FormField>
        <FormField label="Contact Phone" htmlFor="acc-cphone">
          <input id="acc-cphone" className={INPUT_CLASS} value={fields.contactPhone} onChange={e => set('contactPhone', e.target.value)} placeholder="(555) 555-5555" />
        </FormField>
      </div>

      <div className="border-t border-border pt-4 grid grid-cols-2 gap-4">
        <FormField label="Contract Start Date" htmlFor="acc-start" required error={errors.contractStartDate}>
          <input id="acc-start" type="date" className={INPUT_CLASS} value={fields.contractStartDate} onChange={e => set('contractStartDate', e.target.value)} />
        </FormField>
        <FormField label="Plan Tier" htmlFor="acc-tier">
          <SelectField
            id="acc-tier"
            value={fields.tier}
            onChange={e => { set('tier', e.target.value); set('mrr', TIER_MRR[e.target.value]) }}
            options={TIER_OPTIONS}
          />
        </FormField>
        <FormField label="Status" htmlFor="acc-status">
          <SelectField id="acc-status" value={fields.status} onChange={e => set('status', e.target.value)} options={STATUS_OPTIONS} />
        </FormField>
        <FormField label="MRR ($)" htmlFor="acc-mrr">
          <input id="acc-mrr" type="number" className={INPUT_CLASS} value={fields.mrr} onChange={e => set('mrr', Number(e.target.value))} min={0} />
        </FormField>
        <FormField label="Health Score (0–100)" htmlFor="acc-health">
          <input id="acc-health" type="number" className={INPUT_CLASS} value={fields.healthScore} onChange={e => set('healthScore', Number(e.target.value))} min={0} max={100} />
        </FormField>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving && <Spinner size="sm" />}
          {account ? 'Save Changes' : 'Create Account'}
        </Button>
      </div>
    </form>
  )
}
