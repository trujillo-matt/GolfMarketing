import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ label, value, subValue, trend, trendLabel, icon: Icon, accent = false }) {
  const trendColor = trend > 0 ? 'text-green-light' : trend < 0 ? 'text-red-alert' : 'text-text-tertiary'
  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus

  return (
    <div className={`rounded-xl p-5 border flex flex-col gap-3 ${
      accent
        ? 'bg-green-primary/30 border-green-mid/40'
        : 'bg-surface border-border'
    }`}>
      <div className="flex items-start justify-between">
        <p className="text-text-secondary text-xs font-medium uppercase tracking-wider">{label}</p>
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-surface2 flex items-center justify-center">
            <Icon size={14} className="text-gold" />
          </div>
        )}
      </div>
      <div>
        <p className={`font-mono-data font-semibold leading-none ${accent ? 'text-2xl text-gold' : 'text-2xl text-text-primary'}`}>
          {value}
        </p>
        {subValue && (
          <p className="text-text-tertiary text-xs mt-1">{subValue}</p>
        )}
      </div>
      {trendLabel && (
        <div className={`flex items-center gap-1 text-xs ${trendColor}`}>
          <TrendIcon size={12} />
          <span>{trendLabel}</span>
        </div>
      )}
    </div>
  )
}
