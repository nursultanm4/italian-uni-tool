import { expect, test } from 'bun:test'
import { loadConfig } from '../src/config.ts'

const DATABASE_URL = 'postgresql://postgres:postgres@localhost:5432/italian_uni'

test('applies defaults', () => {
  expect(loadConfig({ DATABASE_URL })).toEqual({
    DATABASE_URL,
    WEB_URL: 'http://localhost:3000',
    PORT: 4000,
  })
})

test('fails fast and names the bad variable', () => {
  expect(() => loadConfig({})).toThrow('DATABASE_URL')
  expect(() => loadConfig({ DATABASE_URL, PORT: 'abc' })).toThrow('PORT')
})
