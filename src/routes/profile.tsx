import { AppShell } from '@/components/ui/app-shell'
import type { NavItem } from '@/components/ui/bottom-nav'
import { GlassCard } from '@/components/ui/glass-card'
import { OfflineBanner } from '@/components/ui/offline-banner'
import { StatusChip } from '@/components/ui/status-chip'
import { RoleGuard } from '@/lib/auth/guards'
import { assessments } from '@/mocks/assessments'
import { studentUser } from '@/mocks/student'

const nav: NavItem[] = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/workout/$sessionId', label: 'Treino', icon: 'fitness_center', params: { sessionId: 'live' } },
  { to: '/chat/$conversationId', label: 'Chat', icon: 'chat_bubble', params: { conversationId: 'coach-marcos' } },
  { to: '/profile', label: 'Perfil', icon: 'person' },
]

export function ProfileRoute() {
  const latest = assessments[0]

  return (
    <RoleGuard role="student">
      <AppShell title="TRAINFLOW" navItems={nav}>
        <section className="stack">
          <OfflineBanner />
          <GlassCard style={{ padding: 24 }}>
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <img alt="Aluno" className="avatar lg" src={studentUser.avatarUrl} />
              <div className="stack" style={{ gap: 10 }}>
                <div className="screen-title">{studentUser.fullName}</div>
                <div className="muted">{studentUser.email}</div>
                <div className="row" style={{ flexWrap: 'wrap' }}>
                  <StatusChip tone="lime">{latest.somatotype}</StatusChip>
                  <StatusChip tone="amber">Body fat {latest.bodyFat}%</StatusChip>
                </div>
              </div>
            </div>
          </GlassCard>
          <GlassCard style={{ padding: 24 }}>
            <div className="section-title">Minha avaliacao</div>
            <div className="grid-3" style={{ marginTop: 16 }}>
              <div><div className="muted">Gordura</div><div className="metric-value">{latest.bodyFat}%</div></div>
              <div><div className="muted">Massa magra</div><div className="metric-value">{latest.leanMass} kg</div></div>
              <div><div className="muted">IMC</div><div className="metric-value">{latest.bmi}</div></div>
            </div>
            <p className="subtle" style={{ marginTop: 16 }}>{latest.summary}</p>
          </GlassCard>
          <div className="stack">
            <div className="section-title">Historico</div>
            {assessments.map((item) => (
              <GlassCard key={item.id} className="list-card">
                <div className="space-between"><strong>{item.date}</strong><StatusChip>{item.somatotype}</StatusChip></div>
                <div className="row"><span className="muted">% gordura {item.bodyFat}</span><span className="muted">Massa magra {item.leanMass}kg</span></div>
              </GlassCard>
            ))}
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
