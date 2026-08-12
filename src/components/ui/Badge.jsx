import React from 'react'

const VARIANTS = {
  active:      'bg-green-primary/60 text-green-light border border-green-mid/30',
  onboarding:  'bg-blue-info/15 text-blue-info border border-blue-info/30',
  'at-risk':   'bg-red-alert/15 text-red-alert border border-red-alert/30',
  churned:     'bg-surface3 text-text-tertiary border border-border',
  paid:        'bg-green-primary/60 text-green-light border border-green-mid/30',
  overdue:     'bg-red-alert/15 text-red-alert border border-red-alert/30',
  upcoming:    'bg-amber-warn/15 text-amber-warn border border-amber-warn/30',
  planned:     'bg-surface3 text-text-secondary border border-border',
  in_progress: 'bg-blue-info/15 text-blue-info border border-blue-info/30',
  delivered:   'bg-gold/15 text-gold border border-gold/30',
  approved:    'bg-green-primary/60 text-green-light border border-green-mid/30',
  Basic:       'bg-surface3 text-text-secondary border border-border',
  Growth:      'bg-blue-info/15 text-blue-info border border-blue-info/30',
  Pro:         'bg-gold/15 text-gold border border-gold/30',
  prospect:    'bg-surface3 text-text-secondary border border-border',
  contacted:   'bg-blue-info/15 text-blue-info border border-blue-info/30',
  proposal:    'bg-amber-warn/15 text-amber-warn border border-amber-warn/30',
  won:         'bg-green-primary/60 text-green-light border border-green-mid/30',
  lost:        'bg-red-alert/15 text-red-alert border border-red-alert/30',
  default:     'bg-surface3 text-text-secondary border border-border',
}

const LABELS = {
  active: 'Active', onboarding: 'Onboarding', 'at-risk': 'At Risk', churned: 'Churned',
  paid: 'Paid', overdue: 'Overdue', upcoming: 'Upcoming',
  planned: 'Planned', in_progress: 'In Progress', delivered: 'Delivered', approved: 'Approved',
  Basic: 'Basic', Growth: 'Growth', Pro: 'Pro',
  prospect: 'Prospect', contacted: 'Contacted', proposal: 'Proposal', won: 'Won', lost: 'Lost',
}

export default function Badge({ variant, label, className = '' }) {
  const style = VARIANTS[variant] || VARIANTS.default
  const text = label ?? LABELS[variant] ?? variant
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium font-sans ${style} ${className}`}>
      {text}
    </span>
  )
}
