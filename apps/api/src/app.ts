import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import Fastify, { type FastifyError } from 'fastify'
import { ZodError, z } from 'zod'
import type { UniversityRepository } from './universities/repository.ts'
import { registerUniversityRoutes } from './universities/routes.ts'

type AppOptions = {
  universities: UniversityRepository
  webUrl: string
  logger?: boolean
}

export async function buildApp({ universities, webUrl, logger = false }: AppOptions) {
  const app = Fastify({ logger })

  app.setErrorHandler<FastifyError | ZodError>((error, request, reply) => {
    if (error instanceof ZodError) {
      return reply
        .code(400)
        .send({ error: 'Invalid request', details: z.flattenError(error).fieldErrors })
    }
    if (error.statusCode && error.statusCode < 500) {
      return reply.code(error.statusCode).send({ error: error.message })
    }
    request.log.error(error)
    return reply.code(500).send({ error: 'Internal server error' })
  })
  app.setNotFoundHandler((_request, reply) => reply.code(404).send({ error: 'Not found' }))

  await app.register(helmet)
  await app.register(cors, { origin: webUrl })

  app.get('/health', async (request, reply) => {
    try {
      await universities.ping()
      return { status: 'ok' }
    } catch (error) {
      request.log.error(error)
      return reply.code(503).send({ status: 'unavailable' })
    }
  })
  registerUniversityRoutes(app, universities)

  return app
}
