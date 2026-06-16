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
    founded: 1863,
    programs: ['Computer Science', 'Engineering', 'Architecture', 'Design'],
    languageRequirement: 'IELTS 6.0 / TOLC-I',
    tuition: '€900 – €4,000 / year',
    tuitionFrom: 900,
    website: 'https://www.polimi.it/en',
  },
  {
    id: 2,
    name: 'Università di Bologna',
    city: 'Bologna',
    region: 'Emilia-Romagna',
    ranking: 2,
    founded: 1088,
    programs: ['Medicine', 'Law', 'Economics', 'Computer Science'],
    languageRequirement: 'IELTS 6.0 / CISIA',
    tuition: '€1,000 – €3,000 / year',
    tuitionFrom: 1000,
    website: 'https://www.unibo.it/en',
  },
  {
    id: 3,
    name: 'Sapienza Università di Roma',
    city: 'Rome',
    region: 'Lazio',
    ranking: 3,
    founded: 1303,
    programs: ['Engineering', 'Arts', 'Sciences', 'Economics'],
    languageRequirement: 'IELTS 6.5 / TOLC-E',
    tuition: '€1,000 – €2,900 / year',
    tuitionFrom: 1000,
    website: 'https://www.uniroma1.it/en',
  },
  {
    id: 4,
    name: 'University of Padua',
    city: 'Padua',
    region: 'Veneto',
    ranking: 4,
    founded: 1222,
    programs: ['Psychology', 'Medicine', 'Data Science', 'Physics'],
    languageRequirement: 'IELTS 6.0',
    tuition: '€2,600 – €3,000 / year',
    tuitionFrom: 2600,
    website: 'https://www.unipd.it/en',
  },
  {
    id: 5,
    name: 'Politecnico di Torino',
    city: 'Turin',
    region: 'Piedmont',
    ranking: 5,
    founded: 1859,
    programs: ['Engineering', 'Computer Science', 'Architecture'],
    languageRequirement: 'IELTS 5.5 / TOLC-I',
    tuition: '€2,500 – €3,500 / year',
    tuitionFrom: 2500,
    website: 'https://www.polito.it/en',
  },
  {
    id: 6,
    name: 'University of Milan',
    city: 'Milan',
    region: 'Lombardy',
    ranking: 6,
    founded: 1924,
    programs: ['Medicine', 'Law', 'Biology', 'Economics'],
    languageRequirement: 'IELTS 6.5',
    tuition: '€900 – €4,000 / year',
    tuitionFrom: 900,
    website: 'https://www.unimi.it/en',
  },
  {
    id: 7,
    name: 'University of Trento',
    city: 'Trento',
    region: 'Trentino',
    ranking: 7,
    founded: 1962,
    programs: ['Computer Science', 'Data Science', 'Physics', 'Economics'],
    languageRequirement: 'IELTS 6.0 / TOLC-I',
    tuition: '€1,400 – €3,800 / year',
    tuitionFrom: 1400,
    website: 'https://www.unitn.it/en',
  },
  {
    id: 8,
    name: 'University of Pisa',
    city: 'Pisa',
    region: 'Tuscany',
    ranking: 8,
    founded: 1343,
    programs: ['Engineering', 'Computer Science', 'Physics', 'Medicine'],
    languageRequirement: 'IELTS 6.0 / TOLC-I',
    tuition: '€1,200 – €2,400 / year',
    tuitionFrom: 1200,
    website: 'https://www.unipi.it/index.php/english',
  },
  {
    id: 9,
    name: 'Ca’ Foscari University of Venice',
    city: 'Venice',
    region: 'Veneto',
    ranking: 9,
    founded: 1868,
    programs: ['Economics', 'Languages', 'Data Science', 'Arts'],
    languageRequirement: 'IELTS 6.0',
    tuition: '€1,800 – €2,600 / year',
    tuitionFrom: 1800,
    website: 'https://www.unive.it/pag/13526/',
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
