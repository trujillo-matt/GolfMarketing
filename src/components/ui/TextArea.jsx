import React from 'react'

const INPUT_CLASS = 'w-full bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-green-mid resize-none'

export default function TextArea({ value, onChange, placeholder, rows = 4, id, className = '' }) {
  return (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className={`${INPUT_CLASS} ${className}`}
    />
  )
}
