import type { FastifyInstance } from 'fastify'
import type { UniversityRepository } from './repository.ts'
import { idParamSchema, listQuerySchema } from './schema.ts'

export function registerUniversityRoutes(app: FastifyInstance, universities: UniversityRepository) {
  app.get('/api/universities', async (request) => {
    return { data: await universities.list(listQuerySchema.parse(request.query)) }
  })

  app.get('/api/universities/:id', async (request, reply) => {
    const { id } = idParamSchema.parse(request.params)
    const university = await universities.findById(id)
    if (!university) {
      return reply.code(404).send({ error: 'University not found' })
    }
    return { data: university }
  })
}
