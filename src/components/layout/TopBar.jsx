import React from 'react'
import { useLocation } from 'react-router-dom'
import { Bell, Search } from 'lucide-react'

const ROUTE_TITLES = {
  '/':             { title: 'Dashboard',       subtitle: 'Agency overview — May 2026' },
  '/accounts':     { title: 'Accounts',        subtitle: 'All golf course clients' },
  '/billing':      { title: 'Billing',         subtitle: 'Subscriptions & MRR tracking' },
  '/pipeline':     { title: 'Pipeline',        subtitle: 'CRM & lead management' },
  '/deliverables': { title: 'Deliverables',    subtitle: 'Content & deliverable tracker' },
  '/analytics':    { title: 'Analytics',       subtitle: 'Performance insights' },
}

export default function TopBar() {
  const { pathname } = useLocation()
  const base = '/' + (pathname.split('/')[1] || '')
  const { title, subtitle } = ROUTE_TITLES[base] || ROUTE_TITLES['/']

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-border bg-surface flex-shrink-0">
      <div>
        <h1 className="font-display text-text-primary text-lg font-semibold leading-tight">{title}</h1>
        <p className="text-text-tertiary text-xs mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 bg-surface2 border border-border text-text-secondary text-sm px-3 py-1.5 rounded-lg hover:text-text-primary hover:border-green-mid transition-colors">
          <Search size={13} />
          <span>Search</span>
          <kbd className="text-[10px] text-text-tertiary bg-surface3 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
        </button>
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-surface2 border border-border text-text-secondary hover:text-text-primary transition-colors">
          <Bell size={14} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-alert rounded-full" />
        </button>
      </div>
    </header>
  )
}
