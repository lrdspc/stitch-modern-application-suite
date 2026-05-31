import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { studentUser } from '@/mocks/student'
import { trainerUser } from '@/mocks/trainer'

export type UserRole = 'student' | 'trainer'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: UserRole
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  role: UserRole | null
  login: (user: User) => void
  logout: () => void
  setRole: (role: UserRole) => void
  loginAsStudent: () => void
  loginAsTrainer: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      role: null,
      login: (user) =>
        set({
          user,
          isAuthenticated: true,
          role: user.role,
        }),
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          role: null,
        }),
      setRole: (role) => set({ role }),
      loginAsStudent: () =>
        set({
          user: {
            id: studentUser.id,
            name: studentUser.fullName,
            email: studentUser.email,
            avatar: studentUser.avatarUrl,
            role: 'student',
          },
          isAuthenticated: true,
          role: 'student',
        }),
      loginAsTrainer: () =>
        set({
          user: {
            id: trainerUser.id,
            name: trainerUser.fullName,
            email: trainerUser.email,
            avatar: trainerUser.avatarUrl,
            role: 'trainer',
          },
          isAuthenticated: true,
          role: 'trainer',
        }),
    }),
    {
      name: 'auth-storage',
    }
  )
)
