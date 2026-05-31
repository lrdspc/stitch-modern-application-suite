import type { ReactNode } from 'react'
import { GlassCard } from './glass-card'

export function MetricCard({ label, value, helper, icon }: { label: string; value: string; helper?: string; icon?: ReactNode }) {
  return (
    <GlassCard className="metric-card">
      <div className="space-between">
        <span className="muted">{label}</span>
        <span>{icon}</span>
      </div>
      <div>
        <div className="metric-value">{value}</div>
        {helper ? <div className="muted" style={{ marginTop: 8 }}>{helper}</div> : null}
      </div>
    </GlassCard>
  )
}
