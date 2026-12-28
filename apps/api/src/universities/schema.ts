import { z } from 'zod'

export const listQuerySchema = z.object({
  q: z.string().trim().min(1).max(100).optional(),
  program: z.string().trim().min(1).max(100).optional(),
  maxTuition: z.coerce.number().int().positive().max(1_000_000).optional(),
  sort: z.enum(['ranking', 'tuition', 'name']).default('ranking'),
})

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive().max(2_147_483_647),
})

export type ListQuery = z.infer<typeof listQuerySchema>
