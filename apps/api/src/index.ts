import Fastify from 'fastify'
import cors from '@fastify/cors'

const app = Fastify({ logger: true })

app.register(cors, {
  origin: process.env.WEB_URL || 'http://localhost:3000',
})

app.get('/health', async () => {
  return { status: 'ok' }
})

const universities = [
  {
    id: 1,
    name: 'Politecnico di Milano',
    city: 'Milan',
    region: 'Lombardy',
    ranking: 1,
    programs: ['Computer Science', 'Engineering', 'Architecture', 'Design'],
    languageRequirement: 'IELTS 6.0 / TOLC-I',
    tuition: '€900 – €4,000 / year',
  },
  {
    id: 2,
    name: 'Università di Bologna',
    city: 'Bologna',
    region: 'Emilia-Romagna',
    ranking: 2,
    programs: ['Medicine', 'Law', 'Economics', 'Computer Science'],
    languageRequirement: 'IELTS 6.0 / CISIA',
    tuition: '€1,000 – €3,000 / year',
  },
  {
    id: 3,
    name: 'Sapienza Università di Roma',
    city: 'Rome',
    region: 'Lazio',
    ranking: 3,
    programs: ['Engineering', 'Arts', 'Sciences', 'Economics'],
    languageRequirement: 'IELTS 6.5 / TOLC-E',
    tuition: '€1,000 – €2,900 / year',
  },
  {
    id: 4,
    name: 'University of Padua',
    city: 'Padua',
    region: 'Veneto',
    ranking: 4,
    programs: ['Psychology', 'Medicine', 'Data Science', 'Physics'],
    languageRequirement: 'IELTS 6.0',
    tuition: '€2,600 – €3,000 / year',
  },
  {
    id: 5,
    name: 'Politecnico di Torino',
    city: 'Turin',
    region: 'Piedmont',
    ranking: 5,
    programs: ['Engineering', 'Computer Science', 'Architecture'],
    languageRequirement: 'IELTS 5.5 / TOLC-I',
    tuition: '€2,500 – €3,500 / year',
  },
  {
    id: 6,
    name: 'University of Milan',
    city: 'Milan',
    region: 'Lombardy',
    ranking: 6,
    programs: ['Medicine', 'Law', 'Biology', 'Economics'],
    languageRequirement: 'IELTS 6.5',
    tuition: '€900 – €4,000 / year',
  },
]

app.get('/api/universities', async () => {
  return { data: universities }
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
