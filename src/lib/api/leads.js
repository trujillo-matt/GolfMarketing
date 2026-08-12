import { supabase } from '../supabase.js'

function mapLead(row) {
  return {
    id:           row.id,
    courseName:   row.course_name,
    contactName:  row.contact_name,
    email:        row.email,
    source:       row.source,
    stage:        row.stage,
    estimatedMRR: row.estimated_mrr,
    followUpDate: row.follow_up_date,
    assignedTo:   row.assigned_to,
    notes:        row.notes,
    createdAt:    row.created_at,
  }
}

export async function fetchLeads() {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data.map(mapLead)
}

export async function createLead(fields) {
  const { data, error } = await supabase
    .from('leads')
    .insert({
      course_name:    fields.courseName,
      contact_name:   fields.contactName,
      email:          fields.email,
      source:         fields.source,
      stage:          fields.stage ?? 'prospect',
      estimated_mrr:  fields.estimatedMRR,
      follow_up_date: fields.followUpDate ?? null,
      assigned_to:    fields.assignedTo,
      notes:          fields.notes ?? null,
    })
    .select()
    .single()
  if (error) throw error
  return mapLead(data)
}

export async function updateLead(id, fields) {
  const patch = {}
  if (fields.courseName !== undefined)   patch.course_name = fields.courseName
  if (fields.contactName !== undefined)  patch.contact_name = fields.contactName
  if (fields.email !== undefined)        patch.email = fields.email
  if (fields.source !== undefined)       patch.source = fields.source
  if (fields.stage !== undefined)        patch.stage = fields.stage
  if (fields.estimatedMRR !== undefined) patch.estimated_mrr = fields.estimatedMRR
  if ('followUpDate' in fields)          patch.follow_up_date = fields.followUpDate
  if (fields.assignedTo !== undefined)   patch.assigned_to = fields.assignedTo
  if ('notes' in fields)                 patch.notes = fields.notes
  patch.updated_at = new Date().toISOString()

  const { data, error } = await supabase
    .from('leads')
    .update(patch)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return mapLead(data)
}

export async function deleteLead(id) {
  const { error } = await supabase.from('leads').delete().eq('id', id)
  if (error) throw error
}
