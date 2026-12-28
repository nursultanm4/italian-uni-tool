import { createDb } from '../src/db.ts'
import { universities } from './universities.ts'

const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL is required to seed the database')

const db = createDb(url)

try {
  // Upsert by name so the seed can be re-run safely.
  await db.$transaction(
    universities.map((university) =>
      db.university.upsert({
        where: { name: university.name },
        create: university,
        update: university,
      }),
    ),
  )
  console.log(`Seeded ${universities.length} universities`)
} finally {
  await db.$disconnect()
}
