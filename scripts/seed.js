/**
 * One-time seed script — populates Supabase from mockData.js.
 * Run: node scripts/seed.js
 * Requires a .env file at the project root with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
 */

import { readFileSync } from 'fs'
import { createClient } from '@supabase/supabase-js'
import { ACCOUNTS, LEADS, DELIVERABLES, BILLING_RECORDS } from '../src/data/mockData.js'

// ── Load .env ──────────────────────────────────────────────────────────────
const envPath = new URL('../.env', import.meta.url).pathname
let supabaseUrl, supabaseKey

try {
  const env = readFileSync(envPath, 'utf8')
  for (const line of env.split('\n')) {
    const [k, ...rest] = line.split('=')
    const v = rest.join('=').trim()
    if (k?.trim() === 'VITE_SUPABASE_URL') supabaseUrl = v
    if (k?.trim() === 'VITE_SUPABASE_ANON_KEY') supabaseKey = v
  }
} catch {
  console.error('Could not read .env — create one from .env.example first.')
  process.exit(1)
}

if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project')) {
  console.error('VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is missing or still a placeholder in .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

// ── UUID mapping ───────────────────────────────────────────────────────────
// Maps legacy string IDs (acc-01, lead-01, etc.) to real UUIDs.
const uuids = {}
const uuid = (legacyId) => {
  if (!uuids[legacyId]) uuids[legacyId] = crypto.randomUUID()
  return uuids[legacyId]
}

async function insert(table, rows) {
  const { error } = await supabase.from(table).insert(rows)
  if (error) throw new Error(`Insert into ${table} failed: ${error.message}`)
  console.log(`  ✓ ${table} — ${rows.length} row(s)`)
}

async function seed() {
  console.log('Seeding Supabase…\n')

  // ── accounts ──────────────────────────────────────────────────────────────
  const accountRows = ACCOUNTS.map(a => ({
    id:                  uuid(a.id),
    name:                a.name,
    city:                a.location.city,
    state:               a.location.state,
    contact_name:        a.contact.name,
    contact_email:       a.contact.email,
    contact_phone:       a.contact.phone,
    contract_start_date: a.contractStartDate,
    tier:                a.tier,
    status:              a.status,
    mrr:                 a.mrr,
    health_score:        a.healthScore,
  }))
  await insert('accounts', accountRows)

  // ── account_notes ──────────────────────────────────────────────────────────
  const noteRows = ACCOUNTS.flatMap(a =>
    (a.notes ?? []).map(n => ({
      id:         uuid(n.id),
      account_id: uuid(a.id),
      author:     n.author,
      body:       n.body,
      created_at: n.createdAt,
    }))
  )
  if (noteRows.length) await insert('account_notes', noteRows)

  // ── account_activity_log ───────────────────────────────────────────────────
  const activityRows = ACCOUNTS.flatMap(a =>
    (a.activityLog ?? []).map(e => ({
      id:         uuid(e.id),
      account_id: uuid(a.id),
      type:       e.type,
      description: e.description,
      created_at: e.createdAt,
    }))
  )
  if (activityRows.length) await insert('account_activity_log', activityRows)

  // ── account_files ──────────────────────────────────────────────────────────
  const fileRows = ACCOUNTS.flatMap(a =>
    (a.files ?? []).map(f => ({
      id:          uuid(f.id),
      account_id:  uuid(a.id),
      name:        f.name,
      type:        f.type,
      size:        f.size,
      uploaded_at: f.uploadedAt,
    }))
  )
  if (fileRows.length) await insert('account_files', fileRows)

  // ── leads ──────────────────────────────────────────────────────────────────
  const leadRows = LEADS.map(l => ({
    id:            uuid(l.id),
    course_name:   l.courseName,
    contact_name:  l.contactName,
    email:         l.email,
    source:        l.source,
    stage:         l.stage,
    estimated_mrr: l.estimatedMRR,
    follow_up_date: l.followUpDate ?? null,
    assigned_to:   l.assignedTo,
    notes:         l.notes ?? null,
    created_at:    l.createdAt ? new Date(l.createdAt).toISOString() : new Date().toISOString(),
  }))
  await insert('leads', leadRows)

  // ── deliverables ───────────────────────────────────────────────────────────
  const deliverableRows = DELIVERABLES.map(d => ({
    id:             uuid(d.id),
    account_id:     uuid(d.accountId),
    type:           d.type,
    title:          d.title,
    status:         d.status,
    due_date:       d.dueDate,
    delivered_date: d.deliveredDate ?? null,
    month:          d.month,
    assigned_to:    d.assignedTo,
  }))
  await insert('deliverables', deliverableRows)

  // ── billing_records ────────────────────────────────────────────────────────
  const billingRows = BILLING_RECORDS.map(b => ({
    id:             uuid(b.id),
    account_id:     uuid(b.accountId),
    amount:         b.amount,
    status:         b.status,
    due_date:       b.dueDate,
    paid_date:      b.paidDate ?? null,
    invoice_number: b.invoiceNumber,
  }))
  await insert('billing_records', billingRows)

  console.log('\nDone! All tables seeded.')
}

seed().catch(err => {
  console.error('\nSeed failed:', err.message)
  process.exit(1)
})
