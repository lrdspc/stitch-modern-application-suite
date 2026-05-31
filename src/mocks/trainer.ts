import type { AuthUser } from '@/lib/auth/session'

export const trainerUser: AuthUser = {
  id: 'trainer-1',
  role: 'trainer',
  fullName: 'Marcos Silva',
  email: 'marcos@trainflow.app',
  avatarUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uhSN7qrsNcGMlANwDahHKMPJYGu2FKJtRBP_2mNKANvMk4TijUExhfqB5TB338Jg_MslgzJvbLj3e7d6yhYFj4G_eXRBY30Pzm2ouDaAsbQ504d99Y3hyPwCbRx8E9kGRpKyPHYq4UKCOKLmcxRmFvd9ecH81A_jbB6XWCgbYdkTJuj0VJqjkgTFhDAlw5F47QjdwpS2yGUGAH9qKwmQT51CgxLEriSjuduSz_JJIFRMz5b7TscfSZX5IQ'
}

export const trainerMetrics = [
  { label: 'Total de alunos', value: '42', helper: '+4 esta semana' },
  { label: 'Treinos hoje', value: '18', helper: '8 pendentes' },
  { label: 'Mensagens', value: '24', helper: '12 novas' },
]
