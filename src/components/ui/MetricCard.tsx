import { GlassCard } from './GlassCard'

interface MetricCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  icon?: string
  color?: 'default' | 'lime' | 'amber' | 'red'
}

export function MetricCard({
  label,
  value,
  unit,
  trend,
  trendValue,
  icon,
  color = 'default',
}: MetricCardProps) {
  const colorClasses = {
    default: 'text-white',
    lime: 'text-[#c8f135]',
    amber: 'text-amber-400',
    red: 'text-red-400',
  }

  const trendIcons = {
    up: 'trending_up',
    down: 'trending_down',
    neutral: 'trending_flat',
  }

  const trendColors = {
    up: 'text-[#c8f135]',
    down: 'text-red-400',
    neutral: 'text-gray-400',
  }

  return (
    <GlassCard variant="metric" padding="md">
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm text-white/60 font-medium">{label}</span>
        {icon && (
          <span className="material-symbols-outlined text-white/40 text-xl">
            {icon}
          </span>
        )}
      </div>
      
      <div className="flex items-baseline gap-1">
        <span className={`text-3xl font-bold ${colorClasses[color]}`}>
          {value}
        </span>
        {unit && (
          <span className="text-white/40 text-sm font-medium">{unit}</span>
        )}
      </div>
      
      {trend && trendValue && (
        <div className={`flex items-center gap-1 mt-2 ${trendColors[trend]}`}>
          <span className="material-symbols-outlined text-sm">
            {trendIcons[trend]}
          </span>
          <span className="text-sm font-medium">{trendValue}</span>
        </div>
      )}
    </GlassCard>
  )
}
