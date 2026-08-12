import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import FormField from '../ui/FormField'
import SelectField from '../ui/SelectField'
import TextArea from '../ui/TextArea'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'

const AUTHOR_OPTIONS = [
  { value: 'Sarah M.', label: 'Sarah M.' },
  { value: 'Jake T.', label: 'Jake T.' },
]

export default function NoteForm({ accountId, onDone }) {
  const { addNote, saving } = useApp()
  const [author, setAuthor] = useState('Sarah M.')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!body.trim()) { setError('Note body is required.'); return }
    setError('')
    try {
      await addNote(accountId, { author, body: body.trim() })
      setBody('')
      onDone?.()
    } catch {
      setError('Failed to save note. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface2 border border-border rounded-xl p-4 space-y-3">
      <FormField label="Author" htmlFor="note-author">
        <SelectField
          id="note-author"
          value={author}
          onChange={e => setAuthor(e.target.value)}
          options={AUTHOR_OPTIONS}
        />
      </FormField>
      <FormField label="Note" htmlFor="note-body" required error={error}>
        <TextArea
          id="note-body"
          value={body}
          onChange={e => setBody(e.target.value)}
          placeholder="Write a note…"
          rows={3}
        />
      </FormField>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={() => { setBody(''); onDone?.() }}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving && <Spinner size="sm" />}
          Save Note
        </Button>
      </div>
    </form>
  )
}
