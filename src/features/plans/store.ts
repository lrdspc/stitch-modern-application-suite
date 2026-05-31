import { create } from 'zustand'
import { trainingPlan } from '@/mocks/plans'
import type { PlanExercise } from './types'

type Store = {
  selectedDayId: string
  plan: typeof trainingPlan
  selectDay: (id: string) => void
  addExercise: (exercise: PlanExercise) => void
}

export const usePlanStore = create<Store>((set) => ({
  selectedDayId: trainingPlan.days[0].id,
  plan: trainingPlan,
  selectDay: (selectedDayId) => set({ selectedDayId }),
  addExercise: (exercise) =>
    set((state) => ({
      plan: {
        ...state.plan,
        days: state.plan.days.map((day) =>
          day.id === state.selectedDayId ? { ...day, exercises: [...day.exercises, exercise] } : day,
        ),
      },
    })),
}))
