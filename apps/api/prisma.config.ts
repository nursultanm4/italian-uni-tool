import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations', seed: 'bun prisma/seed.ts' },
  // `prisma generate` needs no database, so the URL is allowed to be missing here.
  datasource: { url: process.env.DATABASE_URL ?? '' },
})
