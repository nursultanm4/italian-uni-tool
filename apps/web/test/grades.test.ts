import { expect, test } from 'bun:test'
import { GRADE_SCALES, toItalianGrade } from '../src/lib/grades'

const [five] = GRADE_SCALES

test.each(GRADE_SCALES)('maps the ends of $id onto 18 and 30', (scale) => {
  expect(toItalianGrade(scale.passing, scale)).toBe(18)
  expect(toItalianGrade(scale.max, scale)).toBe(30)
})

test('interpolates and rounds to one decimal', () => {
  expect(toItalianGrade(4, five)).toBe(24)
  expect(toItalianGrade(4.56, five)).toBe(27.4)
})

test('rejects grades outside the passing range', () => {
  expect(toItalianGrade(2.9, five)).toBeNull()
  expect(toItalianGrade(5.1, five)).toBeNull()
  expect(toItalianGrade(Number.NaN, five)).toBeNull()
})
