import { Link } from '@tanstack/react-router'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { PrimaryButton, SecondaryButton } from '@/components/ui/primary-button'
import { StatusChip } from '@/components/ui/status-chip'
import { RoleGuard } from '@/lib/auth/guards'
import { assessments } from '@/mocks/assessments'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

export function TrainerStudentDetailRoute() {
  return (
    <RoleGuard role="trainer">
      <AppShell title="Student Profile" navItems={nav}>
        <section className="stack">
          <GlassCard style={{ padding: 24 }}>
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <img alt="Aluno" className="avatar lg" src="https://lh3.googleusercontent.com/aida/ADBb0ujhjSOFcGX7g2XgN4FL0OnTPbXUcOgUB9S5MrIw2bI1M1X8eOIY3W6Gqx6ca4dQ_FwxrtF6L_M_DY-xWjpJUtFLa-kKYvycbTUBFD4e6Iu91oEBPyehQJrB92KBTdW-pOenCWKefnoQCix_FlgW3RUyPg1JNHTtOZU5dPOiQ2Qini2FAVF6d3Vx48E83UDtFLN-2BOiIm_ciGmK3B5W0XwH4DRYEO7KykAPKfa6xexS9xFfdiAn8bguum0" />
              <div className="stack" style={{ gap: 10 }}>
                <div className="screen-title">Marcus Silva</div>
                <div className="muted">Bodybuilding • Advanced</div>
                <div className="row"><StatusChip tone="lime">Level 42</StatusChip><StatusChip tone="amber">Streak 12</StatusChip></div>
              </div>
            </div>
          </GlassCard>
          <div className="grid-3">
            <GlassCard className="list-card"><div className="muted">Weight change</div><div className="metric-value">-4.2 kg</div></GlassCard>
            <GlassCard className="list-card"><div className="muted">Body fat</div><div className="metric-value">12.5%</div></GlassCard>
            <GlassCard className="list-card"><div className="muted">Consistency</div><div className="metric-value">98%</div></GlassCard>
          </div>
          <div className="space-between"><div className="section-title">Evaluation history</div><Link className="button-secondary" to="/t/assessments/new">Nova avaliacao</Link></div>
          {assessments.map((assessment) => (
            <GlassCard key={assessment.id} className="list-card">
              <div className="space-between"><strong>{assessment.date}</strong><StatusChip>{assessment.somatotype}</StatusChip></div>
              <div className="muted">{assessment.summary}</div>
            </GlassCard>
          ))}
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <PrimaryButton type="button">Criar plano</PrimaryButton>
            <SecondaryButton type="button">Atualizar plano</SecondaryButton>
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
