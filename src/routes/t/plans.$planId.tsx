import { useMemo } from 'react'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { PrimaryButton, SecondaryButton } from '@/components/ui/primary-button'
import { RoleGuard } from '@/lib/auth/guards'
import { exerciseLibrary } from '@/features/exercises/api'
import { usePlanStore } from '@/features/plans/store'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

export function TrainerPlanBuilderRoute() {
  const { plan, selectedDayId, selectDay, addExercise } = usePlanStore()
  const selectedDay = useMemo(() => plan.days.find((day) => day.id === selectedDayId) ?? plan.days[0], [plan.days, selectedDayId])

  return (
    <RoleGuard role="trainer">
      <AppShell title="TRAINFLOW" navItems={nav} compact>
        <section className="stack">
          <div className="space-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <div className="tiny-label">Nome do plano</div>
              <div className="screen-title">{plan.name}</div>
            </div>
            <PrimaryButton type="button">Publicar</PrimaryButton>
          </div>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {plan.days.map((day) => (
              <button className={day.id === selectedDayId ? 'button-primary' : 'button-secondary'} key={day.id} onClick={() => selectDay(day.id)} type="button">
                {day.name}
              </button>
            ))}
          </div>
          <div className="stack">
            {selectedDay.exercises.map((exercise) => (
              <GlassCard key={exercise.id} className="list-card">
                <div className="row" style={{ alignItems: 'flex-start' }}>
                  <img alt={exercise.name} className="panel-image" src={exercise.image} style={{ width: 110, height: 110 }} />
                  <div className="stack" style={{ gap: 10, flex: 1 }}>
                    <strong>{exercise.name}</strong>
                    <div className="muted">{exercise.focus}</div>
                    <div className="grid-3">
                      <div><span className="tiny-label">Series</span><div>{exercise.sets}</div></div>
                      <div><span className="tiny-label">Reps</span><div>{exercise.reps}</div></div>
                      <div><span className="tiny-label">Descanso</span><div>{exercise.rest}</div></div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
            <SecondaryButton
              onClick={() => addExercise({ ...exerciseLibrary[0], sets: 4, reps: '10', rest: '75s', focus: `${exerciseLibrary[0].group} • adicionado` })}
              type="button"
            >
              Adicionar exercicio
            </SecondaryButton>
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
