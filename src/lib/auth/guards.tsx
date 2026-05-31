import { Navigate } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useAuthStore } from './use-auth'
import type { Role } from './session'

export function RoleGuard({ role, children }: { role: Role; children: ReactNode }) {
  const currentRole = useAuthStore((state) => state.role)

  if (currentRole !== role) {
    return <Navigate to={role === 'trainer' ? '/t/login' : '/login'} />
  }

  return children
}
