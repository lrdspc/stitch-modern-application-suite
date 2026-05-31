import { useNavigate } from '@tanstack/react-router'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { PrimaryButton } from '@/components/ui/primary-button'
import { StatusChip } from '@/components/ui/status-chip'
import { RoleGuard } from '@/lib/auth/guards'
import { studentHighlights, studentUser } from '@/mocks/student'
import { assessments } from '@/mocks/assessments'

export function WelcomeRoute() {
  const navigate = useNavigate()
  const latest = assessments[0]

  return (
    <RoleGuard role="student">
      <AppShell title="TRAINFLOW">
        <section className="stack">
          <div>
            <div className="hero-kicker">Bem-vindo ao novo nivel</div>
            <h1 className="display-title">Ola, {studentUser.fullName.split(' ')[0]}</h1>
            <p className="subtle">Analisamos seus dados e montamos a estrategia ideal para seu perfil biologico.</p>
          </div>
          <GlassCard className="hero-card">
            <div className="row"><span className="material-symbols-outlined" style={{ color: 'var(--lime-2)' }}>bolt</span><span className="hero-kicker">Classificacao</span></div>
            <div className="screen-title">{latest.somatotype}</div>
            <p className="subtle">{latest.summary}</p>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <StatusChip tone="lime">Carga alta</StatusChip>
              <StatusChip tone="lime">Volume controlado</StatusChip>
              <StatusChip>Resposta anabolica</StatusChip>
            </div>
          </GlassCard>
          <div>
            <div className="section-title" style={{ marginBottom: 12 }}>Diretrizes do treino</div>
            <div className="scroll-row">
              {studentHighlights.map((item) => (
                <GlassCard key={item} className="list-card">
                  <div className="section-title" style={{ fontSize: '1.15rem' }}>Foco</div>
                  <div className="subtle">{item}</div>
                </GlassCard>
              ))}
            </div>
          </div>
          <GlassCard style={{ padding: 20, borderLeft: '4px solid var(--amber)' }}>
            <div className="row"><span className="material-symbols-outlined" style={{ color: 'var(--amber)' }}>warning</span><strong>Aviso nutricional</strong></div>
            <p className="subtle">Sem combustivel nao ha motor. Mantenha carboidratos altos no pre e pos treino para sustentar seu ganho de massa.</p>
          </GlassCard>
          <div className="sticky-cta">
            <PrimaryButton onClick={() => void navigate({ to: '/home' })} style={{ width: '100%' }}>
              Entender meu treino <span className="material-symbols-outlined">arrow_forward</span>
            </PrimaryButton>
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
