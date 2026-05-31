import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser, Role } from './session'
import { trainerUser } from '@/mocks/trainer'
import { studentUser } from '@/mocks/student'

type AuthState = {
  user: AuthUser | null
  role: Role | null
  loginAsStudent: () => void
  loginAsTrainer: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      role: null,
      loginAsStudent: () => set({ user: studentUser, role: 'student' }),
      loginAsTrainer: () => set({ user: trainerUser, role: 'trainer' }),
      logout: () => set({ user: null, role: null }),
    }),
    { name: 'trainflow-auth' },
  ),
)
