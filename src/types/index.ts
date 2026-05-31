// User Types
export type UserRole = 'student' | 'trainer'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: UserRole
  phone?: string
  birthDate?: Date
  createdAt: Date
}

// Student Types
export interface Student extends User {
  role: 'student'
  goal?: string
  trainerId?: string
  height?: number // cm
  weight?: number // kg
  bodyFat?: number // percentage
}

// Trainer Types
export interface Trainer extends User {
  role: 'trainer'
  bio?: string
  specialization?: string[]
  students?: Student[]
}

// Exercise Types
export type ExerciseCategory = 
  | 'chest' 
  | 'back' 
  | 'shoulders' 
  | 'biceps' 
  | 'triceps'
  | 'legs'
  | 'quadriceps'
  | 'hamstrings'
  | 'calves'
  | 'abs'
  | 'fullBody'
  | 'cardio'
  | 'other'

export type EquipmentType = 
  | 'barbell' 
  | 'dumbbell' 
  | 'machine' 
  | 'cable' 
  | 'bodyweight' 
  | 'kettlebell'
  | 'smith'
  | 'other'

export interface Exercise {
  id: string
  name: string
  description?: string
  category: ExerciseCategory
  equipment: EquipmentType
  muscles: string[]
  secondaryMuscles?: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  image?: string
  video?: string
  instructions?: string[]
  tips?: string[]
  isCustom?: boolean
  createdBy?: string
}

// Workout Plan Types
export interface WorkoutPlan {
  id: string
  name: string
  description?: string
  goal?: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number // weeks
  sessionsPerWeek: number
  workouts: WorkoutSession[]
  createdBy: string
  assignedTo?: string[]
  isTemplate?: boolean
  createdAt: Date
  updatedAt: Date
}

export interface WorkoutSession {
  id: string
  name: string
  dayOfWeek?: number // 0 = Sunday, 1 = Monday, etc.
  exercises: WorkoutExercise[]
  restBetweenSets?: number // seconds
  estimatedDuration?: number // minutes
}

export interface WorkoutExercise {
  id: string
  exerciseId: string
  exercise?: Exercise
  sets: number
  reps: number | string // can be "8-12" for ranges
  weight?: number
  rest: number // seconds
  rpe?: number // Rate of Perceived Exertion (1-10)
  notes?: string
  order: number
}

// Workout Log Types
export interface WorkoutLog {
  id: string
  userId: string
  planId?: string
  sessionId?: string
  name: string
  date: Date
  startTime: Date
  endTime?: Date
  duration?: number // minutes
  exercises: ExerciseLog[]
  notes?: string
  rating?: number // 1-5
  feeling?: 'great' | 'good' | 'average' | 'tired' | 'exhausted'
}

export interface ExerciseLog {
  id: string
  exerciseId: string
  exercise?: Exercise
  sets: SetLog[]
  notes?: string
  order: number
}

export interface SetLog {
  id: string
  setNumber: number
  reps: number
  weight: number
  rpe?: number
  completed: boolean
  restBefore?: number // seconds
  notes?: string
  isWarmup?: boolean
  isDropset?: boolean
  isFailure?: boolean
}

// Assessment Types
export interface Assessment {
  id: string
  userId: string
  trainerId?: string
  date: Date
  type: 'initial' | 'progress' | 'final' | 'other'
  measurements: BodyMeasurements
  fitnessTests?: FitnessTests
  notes?: string
  photos?: string[]
  createdAt: Date
}

export interface BodyMeasurements {
  weight: number // kg
  height: number // cm
  bodyFat?: number // percentage
  muscleMass?: number // kg
  bmi?: number
  visceralFat?: number
  metabolicAge?: number
  // Skinfolds (mm)
  skinfolds?: {
    triceps?: number
    biceps?: number
    subscapular?: number
    suprailiac?: number
    abdominal?: number
    thigh?: number
    calf?: number
  }
  // Circumferences (cm)
  circumferences?: {
    neck?: number
    shoulder?: number
    chest?: number
    waist?: number
    abdomen?: number
    hips?: number
    rightArm?: number
    leftArm?: number
    rightThigh?: number
    leftThigh?: number
    rightCalf?: number
    leftCalf?: number
  }
}

export interface FitnessTests {
  pushups?: number // reps
  situps?: number // reps in 1 min
  squats?: number // reps
  plank?: number // seconds
  mileRun?: number // minutes
  flexibility?: number // cm (sit and reach)
  vo2Max?: number
  benchPress?: number // kg
  deadlift?: number // kg
  squat?: number // kg
}

// Chat Types
export interface Conversation {
  id: string
  participants: string[]
  type: 'direct' | 'group'
  title?: string
  avatar?: string
  lastMessage?: Message
  unreadCount: number
  isPinned?: boolean
  isMuted?: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  content: string
  type: 'text' | 'image' | 'file' | 'workout' | 'assessment'
  metadata?: Record<string, unknown>
  replyTo?: string
  isEdited?: boolean
  editedAt?: Date
  readBy: string[]
  createdAt: Date
}

// Notification Types
export interface Notification {
  id: string
  userId: string
  type: 'workout' | 'message' | 'assessment' | 'plan' | 'system'
  title: string
  content: string
  data?: Record<string, unknown>
  isRead: boolean
  createdAt: Date
}

// Progress Types
export interface ProgressPhoto {
  id: string
  userId: string
  url: string
  date: Date
  type: 'front' | 'back' | 'side' | 'other'
  notes?: string
}

export interface WeightEntry {
  id: string
  userId: string
  weight: number
  date: Date
  notes?: string
  source?: 'manual' | 'scale' | 'import'
}

export interface BodyFatEntry {
  id: string
  userId: string
  bodyFat: number
  date: Date
  method?: 'skinfold' | 'bioimpedance' | 'dexa' | 'other'
  notes?: string
}

// Goal Types
export interface Goal {
  id: string
  userId: string
  type: 'weight' | 'bodyFat' | 'strength' | 'endurance' | 'other'
  title: string
  description?: string
  targetValue: number
  currentValue: number
  unit: string
  startDate: Date
  targetDate: Date
  isCompleted: boolean
  completedAt?: Date
  isArchived: boolean
  createdAt: Date
}

// Subscription Types
export interface Subscription {
  id: string
  userId: string
  plan: 'free' | 'premium' | 'pro'
  status: 'active' | 'cancelled' | 'expired' | 'trial'
  startDate: Date
  endDate?: Date
  autoRenew: boolean
  paymentMethod?: string
  createdAt: Date
  updatedAt: Date
}
