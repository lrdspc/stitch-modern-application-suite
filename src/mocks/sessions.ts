export interface WorkoutSet {
  setNumber: number
  reps: number
  weight: number
  completed: boolean
}

export interface WorkoutExercise {
  exerciseId: string
  exerciseName: string
  sets: WorkoutSet[]
}

export interface WorkoutSession {
  id: string
  planId: string
  planName: string
  startedAt: string
  completedAt: string
  exercises: WorkoutExercise[]
  totalVolume: number
  totalSets: number
  duration: number
}

export const mockSessions: WorkoutSession[] = [
  {
    id: 'session-1',
    planId: 'plan-1',
    planName: 'Hipertrofia - Fase 1',
    startedAt: new Date(Date.now() - 86400000).toISOString(), // Ontem
    completedAt: new Date(Date.now() - 86400000 + 3120000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-1',
        exerciseName: 'Supino Reto',
        sets: [
          { setNumber: 1, reps: 12, weight: 60, completed: true },
          { setNumber: 2, reps: 10, weight: 65, completed: true },
          { setNumber: 3, reps: 8, weight: 70, completed: true },
        ],
      },
      {
        exerciseId: 'ex-2',
        exerciseName: 'Crucifixo',
        sets: [
          { setNumber: 1, reps: 15, weight: 12, completed: true },
          { setNumber: 2, reps: 12, weight: 14, completed: true },
        ],
      },
    ],
    totalVolume: 4200,
    totalSets: 5,
    duration: 52,
  },
  {
    id: 'session-2',
    planId: 'plan-1',
    planName: 'Hipertrofia - Fase 1',
    startedAt: new Date(Date.now() - 172800000).toISOString(), // 2 dias atrás
    completedAt: new Date(Date.now() - 172800000 + 3900000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-3',
        exerciseName: 'Agachamento Livre',
        sets: [
          { setNumber: 1, reps: 12, weight: 80, completed: true },
          { setNumber: 2, reps: 10, weight: 90, completed: true },
          { setNumber: 3, reps: 8, weight: 100, completed: true },
        ],
      },
      {
        exerciseId: 'ex-4',
        exerciseName: 'Leg Press',
        sets: [
          { setNumber: 1, reps: 15, weight: 200, completed: true },
          { setNumber: 2, reps: 12, weight: 220, completed: true },
          { setNumber: 3, reps: 10, weight: 240, completed: true },
        ],
      },
    ],
    totalVolume: 6800,
    totalSets: 6,
    duration: 65,
  },
  {
    id: 'session-3',
    planId: 'plan-2',
    planName: 'Força - Fase 1',
    startedAt: new Date(Date.now() - 259200000).toISOString(), // 3 dias atrás
    completedAt: new Date(Date.now() - 259200000 + 2880000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-5',
        exerciseName: 'Levantamento Terra',
        sets: [
          { setNumber: 1, reps: 5, weight: 120, completed: true },
          { setNumber: 2, reps: 5, weight: 130, completed: true },
          { setNumber: 3, reps: 5, weight: 140, completed: true },
        ],
      },
      {
        exerciseId: 'ex-6',
        exerciseName: 'Remada Curvada',
        sets: [
          { setNumber: 1, reps: 10, weight: 60, completed: true },
          { setNumber: 2, reps: 8, weight: 65, completed: true },
        ],
      },
    ],
    totalVolume: 3900,
    totalSets: 5,
    duration: 48,
  },
  {
    id: 'session-4',
    planId: 'plan-1',
    planName: 'Hipertrofia - Fase 1',
    startedAt: new Date(Date.now() - 432000000).toISOString(), // 5 dias atrás
    completedAt: new Date(Date.now() - 432000000 + 3000000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-7',
        exerciseName: 'Desenvolvimento com Halteres',
        sets: [
          { setNumber: 1, reps: 12, weight: 20, completed: true },
          { setNumber: 2, reps: 10, weight: 22, completed: true },
          { setNumber: 3, reps: 8, weight: 24, completed: true },
        ],
      },
      {
        exerciseId: 'ex-8',
        exerciseName: 'Elevação Lateral',
        sets: [
          { setNumber: 1, reps: 15, weight: 8, completed: true },
          { setNumber: 2, reps: 12, weight: 10, completed: true },
        ],
      },
    ],
    totalVolume: 2800,
    totalSets: 5,
    duration: 50,
  },
  {
    id: 'session-5',
    planId: 'plan-1',
    planName: 'Hipertrofia - Fase 1',
    startedAt: new Date(Date.now() - 518400000).toISOString(), // 6 dias atrás
    completedAt: new Date(Date.now() - 518400000 + 3360000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-9',
        exerciseName: 'Cadeira Extensora',
        sets: [
          { setNumber: 1, reps: 15, weight: 60, completed: true },
          { setNumber: 2, reps: 12, weight: 70, completed: true },
          { setNumber: 3, reps: 10, weight: 80, completed: true },
        ],
      },
      {
        exerciseId: 'ex-10',
        exerciseName: 'Cadeira Flexora',
        sets: [
          { setNumber: 1, reps: 12, weight: 50, completed: true },
          { setNumber: 2, reps: 10, weight: 55, completed: true },
        ],
      },
    ],
    totalVolume: 3200,
    totalSets: 5,
    duration: 56,
  },
]

export const getRecentSessions = (count: number = 3) => {
  return mockSessions.slice(0, count)
}

export const getSessionById = (id: string) => {
  return mockSessions.find(s => s.id === id)
}

export const getTotalStats = () => {
  const totalVolume = mockSessions.reduce((acc, s) => acc + s.totalVolume, 0)
  const totalSets = mockSessions.reduce((acc, s) => acc + s.totalSets, 0)
  const totalDuration = mockSessions.reduce((acc, s) => acc + s.duration, 0)
  
  return {
    totalVolume,
    totalSets,
    totalDuration,
    sessionCount: mockSessions.length,
  }
}
