import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type WorkoutState = {
  currentIndex: number
  completedSets: number
  setCurrentIndex: (value: number) => void
  completeSet: () => void
  reset: () => void
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set) => ({
      currentIndex: 0,
      completedSets: 0,
      setCurrentIndex: (currentIndex) => set({ currentIndex }),
      completeSet: () => set((state) => ({ completedSets: state.completedSets + 1 })),
      reset: () => set({ currentIndex: 0, completedSets: 0 }),
    }),
    { name: 'trainflow-workout' },
  ),
)
