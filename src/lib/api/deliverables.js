import { supabase } from '../supabase.js'

function mapDeliverable(row) {
  return {
    id:            row.id,
    accountId:     row.account_id,
    type:          row.type,
    title:         row.title,
    status:        row.status,
    dueDate:       row.due_date,
    deliveredDate: row.delivered_date,
    month:         row.month,
    assignedTo:    row.assigned_to,
  }
}

export async function fetchDeliverables() {
  const { data, error } = await supabase
    .from('deliverables')
    .select('*')
    .order('due_date', { ascending: false })
  if (error) throw error
  return data.map(mapDeliverable)
}

export async function createDeliverable(fields) {
  const month = fields.dueDate ? fields.dueDate.slice(0, 7) : fields.month
  const { data, error } = await supabase
    .from('deliverables')
    .insert({
      account_id:     fields.accountId,
      type:           fields.type,
      title:          fields.title,
      status:         fields.status ?? 'planned',
      due_date:       fields.dueDate,
      delivered_date: fields.deliveredDate ?? null,
      month,
      assigned_to:    fields.assignedTo,
    })
    .select()
    .single()
  if (error) throw error
  return mapDeliverable(data)
}

export async function updateDeliverable(id, fields) {
  const patch = {}
  if (fields.accountId !== undefined)     patch.account_id = fields.accountId
  if (fields.type !== undefined)          patch.type = fields.type
  if (fields.title !== undefined)         patch.title = fields.title
  if (fields.status !== undefined)        patch.status = fields.status
  if (fields.dueDate !== undefined)       { patch.due_date = fields.dueDate; patch.month = fields.dueDate.slice(0, 7) }
  if ('deliveredDate' in fields)          patch.delivered_date = fields.deliveredDate
  if (fields.assignedTo !== undefined)    patch.assigned_to = fields.assignedTo
  patch.updated_at = new Date().toISOString()

  const { data, error } = await supabase
    .from('deliverables')
    .update(patch)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return mapDeliverable(data)
}

export async function deleteDeliverable(id) {
  const { error } = await supabase.from('deliverables').delete().eq('id', id)
  if (error) throw error
}
