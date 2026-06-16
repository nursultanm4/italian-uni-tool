import UniversityList, { type University } from './UniversityList'
import Checklist from './Checklist'

async function getUniversities(): Promise<University[]> {
  try {
    const res = await fetch(`${process.env.API_URL}/api/universities`, {
      cache: 'no-store',
    })
    const json = await res.json()
    return json.data
  } catch {
    return []
  }
}

const features = [
  {
    icon: '🎓',
    title: 'Find Universities & Programs',
    text: 'Browse Italian universities and English-taught programs, with rankings, cities, and tuition fees.',
    href: '#universities',
  },
  {
    icon: '🗂️',
    title: 'Track Your Application',
    text: 'An interactive checklist that saves your progress — documents, tests, portal steps, and visa.',
    href: '#checklist',
  },
  {
    icon: '✅',
    title: 'Entry Requirements',
    text: 'GPA equivalency, language certificates (IELTS / TOLC / CISIA), portfolios, and motivational letters.',
    href: '#requirements',
  },
]

const stats = [
  { value: '9', label: 'Top universities' },
  { value: '15+', label: 'English programs' },
  { value: '€900+', label: 'Tuition from / year' },
  { value: '5', label: 'Countries served' },
]

const requirements = [
  {
    label: 'GPA Equivalency',
    desc: 'Convert your Central Asian diploma grades to the Italian scale. Most programs expect the equivalent of a strong B average (28/30 in Italian grading).',
  },
  {
    label: 'Language Certificate',
    desc: 'English-taught programs typically require IELTS 6.0–6.5 or equivalent. Sciences and engineering often require TOLC-I or CISIA admission tests.',
  },
  {
    label: 'Portfolio',
    desc: 'Design, architecture, and arts programs require a portfolio. Start collecting and curating your work well before the application deadline.',
  },
  {
    label: 'Motivational Letter',
    desc: 'A focused letter explaining why this program, this university, and why Italy. Specific and personal beats generic every time.',
  },
]

const portalSteps = [
  {
    step: '01',
    title: 'Pre-enroll on Universitaly',
    desc: 'The national portal universitaly.it is where you declare your chosen university and program. Required for the study visa.',
  },
  {
    step: '02',
    title: 'Apply on the university portal',
    desc: 'Each university has its own application system for uploading documents, transcripts, and paying fees. Create your account early.',
  },
  {
    step: '03',
    title: 'Apply for a study visa',
    desc: 'With your pre-enrollment confirmed, book an appointment at the Italian consulate in your country for a type-D student visa.',
  },
]

export default async function HomePage() {
  const universities = await getUniversities()

  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-600 tracking-wide uppercase">
            For Central Asian students &nbsp; 🇰🇿 🇺🇿 🇰🇬 🇹🇯 🇹🇲
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-[3.25rem] sm:leading-[1.15]">
            Your path to studying in{' '}
            <span className="text-indigo-600">Italy</span>,<br className="hidden sm:block" /> made clear.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-500 leading-relaxed">
            Find universities and programs, understand what you need to apply,
            and navigate the Italian application portal — all in one place.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="#universities"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 hover:shadow-md"
            >
              Explore Universities
            </a>
            <a
              href="#checklist"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md"
            >
              Track My Application
            </a>
          </div>

          {/* Stats */}
          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white px-4 py-5">
                <dt className="text-2xl font-bold text-slate-900">{s.value}</dt>
                <dd className="mt-1 text-xs text-slate-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <a
              key={f.title}
              href={f.href}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all duration-200 hover:border-indigo-200 hover:bg-white hover:shadow-md"
            >
              <div className="mb-3 text-2xl">{f.icon}</div>
              <h3 className="mb-2 text-sm font-bold text-slate-900">{f.title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{f.text}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Universities */}
      <section id="universities" className="scroll-mt-16 border-t border-slate-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Universities</h2>
            <p className="mt-1 text-slate-500">
              Top Italian universities and their programs for international students.
            </p>
          </div>
          <UniversityList universities={universities} />
        </div>
      </section>

      {/* Checklist */}
      <section id="checklist" className="scroll-mt-16 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                Interactive
              </span>
              <h2 className="mt-4 text-2xl font-bold text-slate-900">
                Application Checklist
              </h2>
              <p className="mt-2 text-slate-500">
                Everything you need, in order. Tick items off as you go — your
                progress is saved to your account so you can pick up where you
                left off on any device.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-500">
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">✓</span> Sign in with Google
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">✓</span> Progress saved to your account
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">✓</span> Covers documents to visa
                </li>
              </ul>
            </div>
            <Checklist />
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section
        id="requirements"
        className="scroll-mt-16 border-t border-slate-100 bg-slate-50 py-16"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Entry Requirements</h2>
            <p className="mt-1 text-slate-500">
              What you typically need to prepare before applying.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {requirements.map((r) => (
              <div
                key={r.label}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="mb-2 text-sm font-bold text-slate-900">{r.label}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal */}
      <section id="portal" className="scroll-mt-16 border-t border-slate-100 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">How to Apply</h2>
            <p className="mt-1 text-slate-500">Three stages from decision to visa.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {portalSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="mb-4 text-3xl font-black text-indigo-200 leading-none select-none">
                  {s.step}
                </div>
                <h3 className="mb-2 text-sm font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
