import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, CreditCard, Target, BarChart3, CheckSquare, Flag
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

const NAV_ITEMS = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/accounts',     icon: Users,           label: 'Accounts' },
  { to: '/billing',      icon: CreditCard,      label: 'Billing' },
  { to: '/pipeline',     icon: Target,          label: 'Pipeline' },
  { to: '/deliverables', icon: CheckSquare,     label: 'Deliverables' },
  { to: '/analytics',    icon: BarChart3,       label: 'Analytics' },
]

export default function Sidebar() {
  const { atRiskAccounts } = useApp()

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col h-screen bg-surface2 border-r border-border">
      {/* Logo */}
      <div className="px-6 py-7 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gold flex items-center justify-center">
            <Flag size={14} className="text-base" />
          </div>
          <div>
            <p className="font-display text-text-primary text-base font-semibold leading-tight">Fairway</p>
            <p className="text-text-tertiary text-[10px] font-sans uppercase tracking-widest">Operations</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 ${
                isActive
                  ? 'bg-green-primary text-text-primary font-medium'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface3'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className={isActive ? 'text-gold' : ''} />
                <span>{label}</span>
                {label === 'Accounts' && atRiskAccounts > 0 && (
                  <span className="ml-auto bg-red-alert text-white text-[10px] font-mono-data font-semibold px-1.5 py-0.5 rounded-full">
                    {atRiskAccounts}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="px-4 py-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-mid flex items-center justify-center text-text-primary text-xs font-semibold">
            SM
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-text-primary text-xs font-medium truncate">Sarah M.</p>
            <p className="text-text-tertiary text-[10px] truncate">Account Director</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
