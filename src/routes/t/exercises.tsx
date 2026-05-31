import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { RoleGuard } from '@/lib/auth/guards'
import { exerciseLibrary } from '@/features/exercises/api'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

export function TrainerExercisesRoute() {
  return (
    <RoleGuard role="trainer">
      <AppShell title="TRAINFLOW" navItems={nav}>
        <section className="stack">
          <div className="space-between"><div className="section-title">Biblioteca de exercicios</div><button className="button-primary" type="button">Novo exercicio</button></div>
          <GlassCard style={{ padding: 16 }}>
            <label className="tiny-label">Buscar</label>
            <input className="input" placeholder="Buscar por nome ou grupo muscular" />
          </GlassCard>
          <div className="grid-3">
            {exerciseLibrary.map((exercise) => (
              <GlassCard key={exercise.id} className="list-card">
                <img alt={exercise.name} className="panel-image" src={exercise.image} style={{ aspectRatio: '4 / 3' }} />
                <strong>{exercise.name}</strong>
                <div className="muted">{exercise.group}</div>
              </GlassCard>
            ))}
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
