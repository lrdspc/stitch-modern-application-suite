import type { AuthUser } from '@/lib/auth/session'

export const studentUser: AuthUser = {
  id: 'student-1',
  role: 'student',
  fullName: 'Lucas Pereira',
  email: 'lucas@trainflow.app',
  avatarUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ujQm-_qgfbXU2MxuX61F7AwOfz9JvgQeHE2YOEVZQR38r29DEWp3UdMh_umKRc2TTiJV_rqlS6dKNfNyHnSTNQ-1HpYPxjbfLM_0VcwRMOuytT34reAUd54titkRqKQr5K4-j5Bv7iD9qeciYwU-ZCNQ6oMRBxO7GOQkxd0rqFMjo0zittyIeZEUUuyuDZIIVIG4qXtKEaqV3c_2RqlaV3QX-kZv2Bm4MAZdeyRIaXRwTKIEsNkDPllB78'
}

export const studentHighlights = [
  'Foco em hipertrofia com baixa dispersao de energia.',
  'Descanso longo para maximizar carga e resposta neural.',
  'Aumentar peso ou repeticoes toda semana e prioridade absoluta.',
]

export const studentSessions = [
  { id: 's1', name: 'Costas e Biceps', duration: '52 min', volume: '4.2k', when: 'Ontem' },
  { id: 's2', name: 'Pernas Completas', duration: '65 min', volume: '6.8k', when: '24 Out' },
  { id: 's3', name: 'Peito e Ombros', duration: '48 min', volume: '3.9k', when: '22 Out' },
]
