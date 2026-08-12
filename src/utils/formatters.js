export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

// Parse date strings as local time to avoid UTC midnight → previous-day-local shift
function parseLocal(dateStr) {
  const [y, m, d] = dateStr.split('T')[0].split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return parseLocal(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export const formatShortDate = (dateStr) => {
  if (!dateStr) return '—'
  return parseLocal(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export const formatPercent = (value) =>
  `${Math.round(value)}%`

export const formatMRR = (value) => {
  if (value >= 1000) return `$${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`
  return `$${value}`
}

export const pluralize = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
