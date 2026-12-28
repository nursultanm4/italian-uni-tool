import { afterAll, describe, expect, test } from 'bun:test'
import { universities } from '../prisma/universities.ts'
import { createDb } from '../src/db.ts'
import { createUniversityRepository } from '../src/universities/repository.ts'

// Needs a migrated and seeded database. CI provides one; locally the suite is
// skipped unless TEST_DATABASE_URL is set.
const url = process.env.TEST_DATABASE_URL

describe.skipIf(!url)('university repository', () => {
  const db = createDb(url ?? '')
  const repository = createUniversityRepository(db)
  afterAll(() => db.$disconnect())

  test('lists every seeded university by ranking', async () => {
    const rows = await repository.list({ sort: 'ranking' })
    expect(rows.map((u) => u.name)).toEqual(universities.map((u) => u.name))
  })

  test('searches case-insensitively', async () => {
    const rows = await repository.list({ q: 'MILAN', sort: 'ranking' })
    expect(rows.map((u) => u.name)).toEqual(['Politecnico di Milano', 'University of Milan'])
  })

  test('combines program and tuition filters', async () => {
    const rows = await repository.list({
      program: 'Data Science',
      maxTuition: 2000,
      sort: 'tuition',
    })
    expect(rows.map((u) => u.city)).toEqual(['Trento', 'Venice'])
  })

  test('finds by id', async () => {
    const [first] = await repository.list({ sort: 'ranking' })
    expect(await repository.findById(first?.id ?? 0)).toEqual(first ?? null)
    expect(await repository.findById(999_999)).toBeNull()
  })
})
