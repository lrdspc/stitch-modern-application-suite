import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { PrimaryButton, SecondaryButton } from '@/components/ui/primary-button'
import { RoleGuard } from '@/lib/auth/guards'
import { trainingPlan } from '@/mocks/plans'
import { useWorkoutSession } from '@/features/workout/use-workout-session'
import { useWorkoutStore } from '@/features/workout/player-store'

export function WorkoutRoute() {
  const { completedSets, restSeconds, confirmSet, skipRest } = useWorkoutSession()
  const currentIndex = useWorkoutStore((state) => state.currentIndex)
  const setCurrentIndex = useWorkoutStore((state) => state.setCurrentIndex)
  const exercise = trainingPlan.days[0].exercises[currentIndex] ?? trainingPlan.days[0].exercises[0]
  const [weight, setWeight] = useState(100)
  const [reps, setReps] = useState(8)

  return (
    <RoleGuard role="student">
      <AppShell title="Treino" topLeft={<Link to="/home"><span className="material-symbols-outlined">close</span></Link>}>
        <section className="stack">
          <div className="space-between">
            <div className="section-title">{currentIndex + 1}/8</div>
            <div className="chip lime">Series completas {completedSets}</div>
          </div>
          <GlassCard className="hero-card">
            <img alt={exercise.name} className="panel-image" src={exercise.image} style={{ aspectRatio: '4 / 3' }} />
            <div style={{ height: 16 }} />
            <div className="screen-title">{exercise.name}</div>
            <div className="subtle">{exercise.focus}</div>
            <div className="hero-kicker">Set 3 • alvo {exercise.reps}</div>
          </GlassCard>
          <div className="grid-2">
            <GlassCard style={{ padding: 20 }}>
              <label className="tiny-label">KG</label>
              <input className="input" onChange={(event) => setWeight(Number(event.target.value))} type="number" value={weight} />
            </GlassCard>
            <GlassCard style={{ padding: 20 }}>
              <label className="tiny-label">Reps</label>
              <input className="input" onChange={(event) => setReps(Number(event.target.value))} type="number" value={reps} />
            </GlassCard>
          </div>
          <PrimaryButton onClick={() => confirmSet(exercise.id, reps, weight)} style={{ width: '100%' }} type="button">
            Confirmar serie
          </PrimaryButton>
          <div className="space-between">
            <SecondaryButton onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))} type="button">Anterior</SecondaryButton>
            <SecondaryButton onClick={() => setCurrentIndex(Math.min(trainingPlan.days[0].exercises.length - 1, currentIndex + 1))} type="button">Proximo</SecondaryButton>
          </div>
          {restSeconds > 0 ? (
            <GlassCard style={{ padding: 24, textAlign: 'center', borderColor: 'rgba(201,242,54,0.25)' }}>
              <div className="hero-kicker">Descanso</div>
              <div className="display-title">{restSeconds}s</div>
              <SecondaryButton onClick={skipRest} type="button">Pular descanso</SecondaryButton>
            </GlassCard>
          ) : null}
        </section>
      </AppShell>
    </RoleGuard>
  )
}
