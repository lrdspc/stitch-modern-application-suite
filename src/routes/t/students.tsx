import { Link } from '@tanstack/react-router'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { StatusChip } from '@/components/ui/status-chip'
import { RoleGuard } from '@/lib/auth/guards'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

const students = [
  { id: 'ricardo', name: 'Ricardo Silva', type: 'Ectomorfo', date: '12 Out', status: 'Ativo', image: 'https://lh3.googleusercontent.com/aida/ADBb0ujmKkJ6x3PgxG6DDT1zr07BMbaJPbz3HXxfhuVCOZ_qj2KTtCjeLNI9VbxhzUCi98ykBmfq1v3hi5pH8jltUzwzmoC1sKoPB0APVfTw_vTbPa3Kb95BepWh-JUWvroi_j53gdP90ktByUrNvS0rxA8mATzxIB7hNaGGm076fQGkYoYN1mAya-6OOvNipwRTBhMB7uXgup8jrhEsZKFeYHfJfbWuwQqsAtGjWkoMtt8gKLVCEX3moxflcGk' },
  { id: 'beatriz', name: 'Beatriz Costa', type: 'Mesomorfo', date: '28 Out', status: 'Ativo', image: 'https://lh3.googleusercontent.com/aida/ADBb0ugB0QOTluoCmr9uej7xpqvs4j1I2HKcWQllYpafjJQNIHqCBRX_5B3RhyUdCx0qkY9u7W6LJV5Z0ALzru2QWw2O4ISzM_B-cqhJQq8jHM_y8QjOjiHfbLB-tVfsz4Z63-Bf5wEhBSU4v8mZferiGVXS2tr_fF5LYnQ1jS4epwUUyYRMcKcw5mdC6avgupSrCo3PloLly5SIvddXCU3x65fuypTPj9-6Kr8wkr3L6kD3Qp3RPLQCPaDyQew' },
  { id: 'marcus', name: 'Marcus Oliveira', type: 'Convidado', date: 'Pendente', status: 'Convidado', image: '' },
]

export function TrainerStudentsRoute() {
  return (
    <RoleGuard role="trainer">
      <AppShell title="TRAINFLOW" navItems={nav}>
        <section className="stack">
          <div className="space-between"><div className="section-title">Alunos</div><Link className="button-primary" to="/t/assessments/new">Nova avaliacao</Link></div>
          <div className="glass-card" style={{ padding: 16 }}>
            <label className="tiny-label">Buscar aluno</label>
            <input className="input" placeholder="Buscar aluno..." />
          </div>
          {students.map((student) => (
            <Link key={student.id} params={{ studentId: student.id }} to="/t/students/$studentId">
              <GlassCard className="list-card">
                <div className="space-between">
                  <div className="row">
                    {student.image ? <img alt={student.name} className="avatar" src={student.image} /> : <div className="avatar" style={{ display: 'grid', placeItems: 'center', background: 'var(--surface-3)' }}>M</div>}
                    <div>
                      <strong>{student.name}</strong>
                      <div className="muted">Ultima avaliacao {student.date}</div>
                    </div>
                  </div>
                  <StatusChip tone={student.status === 'Convidado' ? 'amber' : 'lime'}>{student.type}</StatusChip>
                </div>
              </GlassCard>
            </Link>
          ))}
        </section>
      </AppShell>
    </RoleGuard>
  )
}
