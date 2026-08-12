import { supabase } from '../supabase.js'

function mapAccount(row) {
  return {
    id:                row.id,
    name:              row.name,
    location:          { city: row.city, state: row.state },
    contact:           { name: row.contact_name, email: row.contact_email, phone: row.contact_phone },
    contractStartDate: row.contract_start_date,
    tier:              row.tier,
    status:            row.status,
    mrr:               row.mrr,
    healthScore:       row.health_score,
    notes: (row.account_notes ?? []).map(n => ({
      id:        n.id,
      author:    n.author,
      body:      n.body,
      createdAt: n.created_at,
    })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    activityLog: (row.account_activity_log ?? []).map(e => ({
      id:          e.id,
      type:        e.type,
      description: e.description,
      createdAt:   e.created_at,
    })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    files: (row.account_files ?? []).map(f => ({
      id:         f.id,
      name:       f.name,
      type:       f.type,
      size:       f.size,
      uploadedAt: f.uploaded_at,
    })).sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)),
  }
}

export async function fetchAccounts() {
  const { data, error } = await supabase
    .from('accounts')
    .select('*, account_notes(*), account_activity_log(*), account_files(*)')
    .order('name')
  if (error) throw error
  return data.map(mapAccount)
}

export async function createAccount(fields) {
  const { data, error } = await supabase
    .from('accounts')
    .insert({
      name:                fields.name,
      city:                fields.city,
      state:               fields.state,
      contact_name:        fields.contactName,
      contact_email:       fields.contactEmail,
      contact_phone:       fields.contactPhone,
      contract_start_date: fields.contractStartDate,
      tier:                fields.tier,
      status:              fields.status,
      mrr:                 fields.mrr,
      health_score:        fields.healthScore,
    })
    .select('*, account_notes(*), account_activity_log(*), account_files(*)')
    .single()
  if (error) throw error
  return mapAccount(data)
}

export async function updateAccount(id, fields) {
  const patch = {}
  if (fields.name !== undefined)              patch.name = fields.name
  if (fields.city !== undefined)              patch.city = fields.city
  if (fields.state !== undefined)             patch.state = fields.state
  if (fields.contactName !== undefined)       patch.contact_name = fields.contactName
  if (fields.contactEmail !== undefined)      patch.contact_email = fields.contactEmail
  if (fields.contactPhone !== undefined)      patch.contact_phone = fields.contactPhone
  if (fields.contractStartDate !== undefined) patch.contract_start_date = fields.contractStartDate
  if (fields.tier !== undefined)              patch.tier = fields.tier
  if (fields.status !== undefined)            patch.status = fields.status
  if (fields.mrr !== undefined)               patch.mrr = fields.mrr
  if (fields.healthScore !== undefined)       patch.health_score = fields.healthScore
  patch.updated_at = new Date().toISOString()

  const { data, error } = await supabase
    .from('accounts')
    .update(patch)
    .eq('id', id)
    .select('*, account_notes(*), account_activity_log(*), account_files(*)')
    .single()
  if (error) throw error
  return mapAccount(data)
}

export async function deleteAccount(id) {
  const { error } = await supabase.from('accounts').delete().eq('id', id)
  if (error) throw error
}
