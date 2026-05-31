export type Sex = 'M' | 'F'

export type Somatotype = 'ectomorph' | 'mesomorph' | 'endomorph' | 'ecto_meso' | 'endo_meso'

export interface AssessmentInput {
  fullName: string
  email: string
  age: number
  sex: Sex
  weightKg: number
  heightCm: number
  waistCm: number
  hipCm: number
  chest: number
  abdomen: number
  thigh: number
  triceps: number
  subscapular: number
  suprailiac: number
  midaxillary: number
}
