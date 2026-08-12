import { supabase } from '../supabase.js'

function mapBillingRecord(row) {
  return {
    id:            row.id,
    accountId:     row.account_id,
    amount:        row.amount,
    status:        row.status,
    dueDate:       row.due_date,
    paidDate:      row.paid_date,
    invoiceNumber: row.invoice_number,
  }
}

export async function fetchBillingRecords() {
  const { data, error } = await supabase
    .from('billing_records')
    .select('*')
    .order('due_date', { ascending: false })
  if (error) throw error
  return data.map(mapBillingRecord)
}

export async function updateBillingRecord(id, fields) {
  const patch = {}
  if (fields.status !== undefined)   patch.status = fields.status
  if ('paidDate' in fields)          patch.paid_date = fields.paidDate
  patch.updated_at = new Date().toISOString()

  const { data, error } = await supabase
    .from('billing_records')
    .update(patch)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return mapBillingRecord(data)
}
