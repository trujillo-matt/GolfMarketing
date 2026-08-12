import React from 'react'

const COLORS = [
  'bg-green-mid',
  'bg-blue-info/70',
  'bg-gold/60',
  'bg-red-alert/60',
  'bg-green-light/60',
]

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

function getColor(name) {
  let hash = 0
  for (const c of name) hash = c.charCodeAt(0) + hash * 31
  return COLORS[Math.abs(hash) % COLORS.length]
}

export default function Avatar({ name, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'w-7 h-7 text-[10px]' : size === 'lg' ? 'w-10 h-10 text-sm' : 'w-8 h-8 text-xs'
  return (
    <div className={`rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0 ${sizeClass} ${getColor(name)}`}>
      {getInitials(name)}
    </div>
  )
}
