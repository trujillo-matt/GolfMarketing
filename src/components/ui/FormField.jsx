import React from 'react'

export default function FormField({ label, htmlFor, error, required, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-text-secondary text-xs font-medium mb-1.5">
        {label}{required && <span className="text-red-alert ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-red-alert text-[10px] mt-1">{error}</p>}
    </div>
  )
}
