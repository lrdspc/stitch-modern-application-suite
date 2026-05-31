export type Role = 'student' | 'trainer'

export interface AuthUser {
  id: string
  role: Role
  fullName: string
  email: string
  avatarUrl?: string
}
