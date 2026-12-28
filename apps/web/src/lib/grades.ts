export type GradeScale = {
  id: string
  label: string
  passing: number
  max: number
  step: number
}

export const GRADE_SCALES: [GradeScale, ...GradeScale[]] = [
  { id: 'five', label: '5-point diploma (3–5)', passing: 3, max: 5, step: 0.01 },
  { id: 'gpa', label: 'GPA out of 4.0', passing: 1, max: 4, step: 0.01 },
  { id: 'hundred', label: '100-point (50–100)', passing: 50, max: 100, step: 1 },
]

const ITALIAN_PASSING = 18
const ITALIAN_MAX = 30

/**
 * Estimates a grade on the Italian 18–30 scale by mapping the passing range of
 * the source scale onto it linearly. Returns null for grades outside that range.
 */
export function toItalianGrade(grade: number, { passing, max }: GradeScale): number | null {
  if (!Number.isFinite(grade) || grade < passing || grade > max) return null
  const share = (grade - passing) / (max - passing)
  const italian = ITALIAN_PASSING + share * (ITALIAN_MAX - ITALIAN_PASSING)
  return Math.round(italian * 10) / 10
}
