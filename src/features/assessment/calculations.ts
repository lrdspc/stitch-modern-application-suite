import type { AssessmentInput, Somatotype } from './types'

export function calculateBmi(weightKg: number, heightCm: number) {
  const heightM = heightCm / 100
  if (!weightKg || !heightM) return 0
  return weightKg / (heightM * heightM)
}

export function calculateBodyDensity(input: AssessmentInput) {
  const sum7 = input.chest + input.abdomen + input.thigh + input.triceps + input.subscapular + input.suprailiac + input.midaxillary
  if (!sum7 || !input.age) return 0
  if (input.sex === 'M') {
    return 1.112 - 0.00043499 * sum7 + 0.00000055 * sum7 * sum7 - 0.00028826 * input.age
  }
  return 1.097 - 0.00046971 * sum7 + 0.00000056 * sum7 * sum7 - 0.00012828 * input.age
}

export function calculateBodyFatPct(bodyDensity: number) {
  if (!bodyDensity) return 0
  return (4.95 / bodyDensity - 4.5) * 100
}

export function calculateWaistHipRatio(waistCm: number, hipCm: number) {
  if (!waistCm || !hipCm) return 0
  return waistCm / hipCm
}

export function calculateSomatotype(input: AssessmentInput, bodyFatPct: number): Somatotype {
  const heightWeightIndex = input.heightCm / Math.cbrt(input.weightKg || 1)
  const endo = bodyFatPct >= 22 ? 5 : bodyFatPct >= 15 ? 3.8 : 2.4
  const meso = input.weightKg >= 80 ? 4.5 : 3.4
  const ecto = heightWeightIndex >= 40.75 ? 0.732 * heightWeightIndex - 28.58 : heightWeightIndex >= 38.28 ? 0.463 * heightWeightIndex - 17.63 : 0.1

  if (endo >= meso + 1 && endo >= ecto + 1) return 'endomorph'
  if (meso >= endo + 1 && meso >= ecto + 1) return 'mesomorph'
  if (ecto >= endo + 1 && ecto >= meso + 1) return 'ectomorph'
  if (ecto > endo) return 'ecto_meso'
  return 'endo_meso'
}

export function somatotypeLabel(value: Somatotype) {
  const map: Record<Somatotype, string> = {
    ectomorph: 'Ectomorfo',
    mesomorph: 'Mesomorfo',
    endomorph: 'Endomorfo',
    ecto_meso: 'Ecto-Meso',
    endo_meso: 'Endo-Meso',
  }
  return map[value]
}
