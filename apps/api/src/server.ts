import { buildApp } from './app.ts'
import { loadConfig } from './config.ts'
import { createDb } from './db.ts'
import { createUniversityRepository } from './universities/repository.ts'

const config = loadConfig()
const db = createDb(config.DATABASE_URL)
const app = await buildApp({
  universities: createUniversityRepository(db),
  webUrl: config.WEB_URL,
  logger: true,
})
app.addHook('onClose', () => db.$disconnect())

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, async () => {
    await app.close()
    process.exit(0)
  })
}

await app.listen({ port: config.PORT, host: '0.0.0.0' })
