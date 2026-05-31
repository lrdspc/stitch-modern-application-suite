import { Link } from '@tanstack/react-router'
import { AppShell } from '@/components/ui/app-shell'
import type { NavItem } from '@/components/ui/bottom-nav'
import { GlassCard } from '@/components/ui/glass-card'
import { MetricCard } from '@/components/ui/metric-card'
import { OfflineBanner } from '@/components/ui/offline-banner'
import { StatusChip } from '@/components/ui/status-chip'
import { RoleGuard } from '@/lib/auth/guards'
import { studentSessions, studentUser } from '@/mocks/student'

const studentNav: NavItem[] = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/workout/$sessionId', label: 'Treino', icon: 'fitness_center', params: { sessionId: 'live' } },
  { to: '/chat/$conversationId', label: 'Chat', icon: 'chat_bubble', params: { conversationId: 'coach-marcos' } },
  { to: '/profile', label: 'Perfil', icon: 'person' },
]

export function HomeRoute() {
  return (
    <RoleGuard role="student">
      <AppShell
        title="TRAINFLOW"
        navItems={studentNav}
        topRight={<img alt="Avatar" className="avatar" src={studentUser.avatarUrl} />}
      >
        <section className="stack">
          <OfflineBanner />
          <div>
            <div className="screen-title">Ola, {studentUser.fullName.split(' ')[0]}</div>
            <p className="muted">Pronto para destruir seus limites hoje?</p>
          </div>
          <GlassCard className="hero-card">
            <div className="row"><span style={{ width: 10, height: 10, borderRadius: 999, background: 'var(--lime-2)' }} /><span className="hero-kicker">Treino de hoje</span></div>
            <div className="screen-title">Hipertrofia A</div>
            <div className="subtle">Peito e triceps</div>
            <div className="grid-2">
              <MetricCard label="Exercicios" value="06" />
              <MetricCard label="Duracao est." value="45 min" />
            </div>
            <Link className="button-primary" params={{ sessionId: 'live' }} to="/workout/$sessionId">
              Iniciar treino <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </GlassCard>
          <GlassCard style={{ padding: 20 }}>
            <div className="space-between">
              <div>
                <strong>Coach Marcos</strong>
                <p className="muted" style={{ margin: '8px 0 0' }}>Foca bem na fase excentrica do supino hoje.</p>
              </div>
              <StatusChip tone="lime">Nao lida</StatusChip>
            </div>
          </GlassCard>
          <div>
            <div className="space-between" style={{ marginBottom: 12 }}>
              <div className="section-title">Ultimas sessoes</div>
              <StatusChip>Historico</StatusChip>
            </div>
            <div className="scroll-row">
              {studentSessions.map((session) => (
                <GlassCard key={session.id} className="list-card">
                  <div className="space-between"><strong>{session.name}</strong><StatusChip tone="lime">{session.when}</StatusChip></div>
                  <div className="row"><span className="muted">Tempo {session.duration}</span><span className="muted">Volume {session.volume}</span></div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
