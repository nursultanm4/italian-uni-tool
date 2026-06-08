import Fastify from 'fastify'
import cors from '@fastify/cors'

const app = Fastify({ logger: true })

app.register(cors, {
  origin: process.env.WEB_URL || 'http://localhost:3000',
})

app.get('/health', async () => {
  return { status: 'ok' }
})

app.get('/api/universities', async () => {
  return {
    data: [
      {
        id: 1,
        name: 'Politecnico di Milano',
        city: 'Milan',
        ranking: 1,
        programs: ['Computer Science', 'Engineering', 'Architecture'],
      },
      {
        id: 2,
        name: 'Università di Bologna',
        city: 'Bologna',
        ranking: 2,
        programs: ['Medicine', 'Law', 'Economics'],
      },
      {
        id: 3,
        name: 'Sapienza Università di Roma',
        city: 'Rome',
        ranking: 3,
        programs: ['Engineering', 'Arts', 'Sciences'],
      },
    ],
  }
})

const start = async () => {
  try {
    await app.listen({ port: 4000, host: '0.0.0.0' })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()
