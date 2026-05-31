import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { MetricCard } from '@/components/ui/metric-card'
import { PrimaryButton, SecondaryButton } from '@/components/ui/primary-button'
import { RoleGuard } from '@/lib/auth/guards'
import { trainerMetrics, trainerUser } from '@/mocks/trainer'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

export function TrainerDashboardRoute() {
  return (
    <RoleGuard role="trainer">
      <AppShell title="TRAINFLOW" navItems={nav} topRight={<img alt="Coach" className="avatar" src={trainerUser.avatarUrl} />}>
        <section className="stack">
          <div className="space-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <div className="hero-kicker">Coach Dashboard</div>
              <div className="screen-title">Bom dia, treinador.</div>
            </div>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <SecondaryButton type="button">Ver alunos</SecondaryButton>
              <PrimaryButton type="button">Nova avaliacao</PrimaryButton>
            </div>
          </div>
          <div className="grid-3">
            {trainerMetrics.map((metric) => (
              <MetricCard key={metric.label} helper={metric.helper} label={metric.label} value={metric.value} />
            ))}
          </div>
          <div className="two-column-layout">
            <section className="stack">
              <div className="section-title">Atividade recente</div>
              {[
                'Joao Pedro concluiu Peito e Triceps (Intensidade A).',
                'Beatriz Silva bateu novo recorde em levantamento terra.',
                'Marcos Andre postou um novo check-in semanal.',
              ].map((text) => (
                <GlassCard key={text} className="list-card">
                  <strong>{text}</strong>
                  <div className="muted">Atualizado agora mesmo no dashboard.</div>
                </GlassCard>
              ))}
            </section>
            <section className="stack">
              <div className="section-title">Proximas consultas</div>
              <GlassCard className="list-card"><strong>Carolina Mendes</strong><div className="muted">16:30 • Avaliacao bioimpedancia</div></GlassCard>
              <GlassCard className="list-card"><strong>Ricardo Gomes</strong><div className="muted">18:00 • Treino presencial</div></GlassCard>
              <GlassCard className="hero-card">
                <div className="section-title">Dica de performance</div>
                <p className="subtle">Voce tem 3 alunos sem atualizacao de treino ha mais de 10 dias. Envie uma mensagem motivacional agora.</p>
                <PrimaryButton type="button">Agir agora</PrimaryButton>
              </GlassCard>
            </section>
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
