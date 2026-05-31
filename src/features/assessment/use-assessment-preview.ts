import { useMemo } from 'react'
import { buildOrientation } from './orientation'
import { calculateBmi, calculateBodyDensity, calculateBodyFatPct, calculateSomatotype, calculateWaistHipRatio, somatotypeLabel } from './calculations'
import type { AssessmentInput } from './types'

export function useAssessmentPreview(input: AssessmentInput) {
  return useMemo(() => {
    const bmi = calculateBmi(input.weightKg, input.heightCm)
    const density = calculateBodyDensity(input)
    const bodyFatPct = calculateBodyFatPct(density)
    const somatotype = calculateSomatotype(input, bodyFatPct)
    const orientation = buildOrientation(somatotype)
    const fatMass = input.weightKg * (bodyFatPct / 100)
    const leanMass = input.weightKg - fatMass
    const whr = calculateWaistHipRatio(input.waistCm, input.hipCm)
    return {
      bmi,
      density,
      bodyFatPct,
      fatMass,
      leanMass,
      whr,
      somatotype,
      somatotypeLabel: somatotypeLabel(somatotype),
      orientation,
    }
  }, [input])
}
