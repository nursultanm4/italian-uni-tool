import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.url(),
  WEB_URL: z.url().default('http://localhost:3000'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
})

export type Config = z.infer<typeof envSchema>

export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const result = envSchema.safeParse(env)
  if (!result.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`)
  }
  return result.data
}
