import { describe, expect, test } from 'bun:test'
import { buildApp } from '../src/app.ts'
import type { University, UniversityRepository } from '../src/universities/repository.ts'
import type { ListQuery } from '../src/universities/schema.ts'

const trento: University = {
  id: 7,
  name: 'University of Trento',
  city: 'Trento',
  region: 'Trentino',
  ranking: 7,
  founded: 1962,
  programs: ['Computer Science'],
  languageRequirement: 'IELTS 6.0 / TOLC-I',
  tuitionMin: 1400,
  tuitionMax: 3800,
  website: 'https://www.unitn.it/en',
}

async function setup(overrides: Partial<UniversityRepository> = {}) {
  const queries: ListQuery[] = []
  const app = await buildApp({
    webUrl: 'http://localhost:3000',
    universities: {
      list: async (query) => {
        queries.push(query)
        return [trento]
      },
      findById: async (id) => (id === trento.id ? trento : null),
      ping: async () => {},
      ...overrides,
    },
  })
  return { app, queries }
}

describe('GET /health', () => {
  test('is ok when the database answers', async () => {
    const { app } = await setup()
    const res = await app.inject('/health')
    expect(res.statusCode).toBe(200)
    expect(res.json()).toEqual({ status: 'ok' })
  })

  test('is 503 when the database is down', async () => {
    const { app } = await setup({ ping: () => Promise.reject(new Error('down')) })
    expect((await app.inject('/health')).statusCode).toBe(503)
  })
})

describe('GET /api/universities', () => {
  test('returns the list sorted by ranking by default', async () => {
    const { app, queries } = await setup()
    const res = await app.inject('/api/universities')
    expect(res.json()).toEqual({ data: [trento] })
    expect(queries).toEqual([{ sort: 'ranking' }])
  })

  test('parses filters', async () => {
    const { app, queries } = await setup()
    await app.inject('/api/universities?q=%20milan%20&program=Design&maxTuition=2000&sort=tuition')
    expect(queries).toEqual([{ q: 'milan', program: 'Design', maxTuition: 2000, sort: 'tuition' }])
  })

  test('rejects invalid filters', async () => {
    const { app, queries } = await setup()
    const res = await app.inject('/api/universities?sort=price&maxTuition=-1')
    expect(res.statusCode).toBe(400)
    expect(Object.keys(res.json().details).sort()).toEqual(['maxTuition', 'sort'])
    expect(queries).toEqual([])
  })

  test('does not leak internal errors', async () => {
    const { app } = await setup({ list: () => Promise.reject(new Error('secret detail')) })
    const res = await app.inject('/api/universities')
    expect(res.statusCode).toBe(500)
    expect(res.body).not.toContain('secret detail')
  })
})

describe('GET /api/universities/:id', () => {
  test.each([
    ['7', 200],
    ['8', 404],
    ['abc', 400],
  ])('%s -> %i', async (id, status) => {
    const { app } = await setup()
    expect((await app.inject(`/api/universities/${id}`)).statusCode).toBe(status)
  })
})
