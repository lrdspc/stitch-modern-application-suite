import type { Somatotype } from './types'

export function buildOrientation(type: Somatotype) {
  const common = {
    ectomorph: {
      summary: 'Metabolismo acelerado com dificuldade em ganho de massa. Foco total em hipertrofia com volume controlado.',
      highlights: ['Carga alta', 'Baixo cardio', 'Superavit calorico'],
    },
    mesomorph: {
      summary: 'Boa resposta muscular e facilidade para recomposicao corporal. Hipertrofia classica e a melhor base.',
      highlights: ['Recomposicao', 'Cardio moderado', 'Periodizacao'],
    },
    endomorph: {
      summary: 'Maior tendencia a acumular gordura. O treino deve combinar forca, circuito e densidade metabolica.',
      highlights: ['Circuitos', 'HIIT', 'Frequencia alta'],
    },
    ecto_meso: {
      summary: 'Boa base muscular com perfil ainda linear. Objetivo principal: ganho de massa com qualidade.',
      highlights: ['Forca funcional', 'Hipertrofia', 'Baixo cardio'],
    },
    endo_meso: {
      summary: 'Perfil forte com necessidade de reduzir gordura sem perder massa. Estrategia mista e ideal.',
      highlights: ['Forca + circuito', 'HIIT controlado', 'Consistencia alta'],
    },
  }

  return common[type]
}
