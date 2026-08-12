import React from 'react'

export default function Card({ children, className = '', padding = true }) {
  return (
    <div className={`bg-surface border border-border rounded-xl ${padding ? 'p-5' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="font-sans text-text-primary text-sm font-semibold">{title}</h3>
        {subtitle && <p className="text-text-tertiary text-xs mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
