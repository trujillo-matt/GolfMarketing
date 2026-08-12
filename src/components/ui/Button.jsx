import React from 'react'

const VARIANTS = {
  primary:   'bg-green-mid hover:bg-green-light text-white',
  secondary: 'bg-surface2 hover:bg-surface3 text-text-primary border border-border',
  ghost:     'hover:bg-surface3 text-text-secondary hover:text-text-primary',
  danger:    'bg-red-alert/15 hover:bg-red-alert/25 text-red-alert border border-red-alert/30',
  gold:      'bg-gold/15 hover:bg-gold/25 text-gold border border-gold/30',
}

const SIZES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
}

export default function Button({ children, variant = 'secondary', size = 'md', className = '', onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 font-sans font-medium rounded-lg transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </button>
  )
}
