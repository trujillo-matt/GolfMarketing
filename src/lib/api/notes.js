import { supabase } from '../supabase.js'

export async function createNote(accountId, { author, body }) {
  const { data, error } = await supabase
    .from('account_notes')
    .insert({ account_id: accountId, author, body })
    .select()
    .single()
  if (error) throw error
  return { id: data.id, author: data.author, body: data.body, createdAt: data.created_at }
}

export async function deleteNote(noteId) {
  const { error } = await supabase.from('account_notes').delete().eq('id', noteId)
  if (error) throw error
}

export async function createActivityEntry(accountId, { type, description }) {
  const { data, error } = await supabase
    .from('account_activity_log')
    .insert({ account_id: accountId, type, description })
    .select()
    .single()
  if (error) throw error
  return { id: data.id, type: data.type, description: data.description, createdAt: data.created_at }
}
