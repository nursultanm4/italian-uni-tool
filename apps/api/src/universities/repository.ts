import type { Db } from '../db.ts'
import type { Prisma } from '../generated/prisma/client.ts'
import type { ListQuery } from './schema.ts'

const publicFields = {
  id: true,
  name: true,
  city: true,
  region: true,
  ranking: true,
  founded: true,
  programs: true,
  languageRequirement: true,
  tuitionMin: true,
  tuitionMax: true,
  website: true,
} satisfies Prisma.UniversitySelect

export type University = Prisma.UniversityGetPayload<{ select: typeof publicFields }>

export interface UniversityRepository {
  list(query: ListQuery): Promise<University[]>
  findById(id: number): Promise<University | null>
  /** Rejects when the underlying store is unreachable. */
  ping(): Promise<void>
}

const orderBy = {
  ranking: { ranking: 'asc' },
  tuition: { tuitionMin: 'asc' },
  name: { name: 'asc' },
} satisfies Record<ListQuery['sort'], Prisma.UniversityOrderByWithRelationInput>

export function createUniversityRepository(db: Db): UniversityRepository {
  return {
    list({ q, program, maxTuition, sort }) {
      const contains = { contains: q, mode: 'insensitive' } as const
      return db.university.findMany({
        select: publicFields,
        where: {
          ...(q && { OR: [{ name: contains }, { city: contains }, { region: contains }] }),
          ...(program && { programs: { has: program } }),
          ...(maxTuition && { tuitionMin: { lte: maxTuition } }),
        },
        orderBy: [orderBy[sort], { id: 'asc' }],
      })
    },
    findById(id) {
      return db.university.findUnique({ select: publicFields, where: { id } })
    },
    async ping() {
      await db.$queryRaw`SELECT 1`
    },
  }
}
