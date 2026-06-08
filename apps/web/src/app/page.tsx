type University = {
  id: number
  name: string
  city: string
  ranking: number
  programs: string[]
}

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

export default async function HomePage() {
  const universities = await getUniversities()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Find Your University in Italy</h1>
      <p className="text-gray-500 mb-8">
        A guide for Central Asian students applying to Italian universities.
      </p>

      <h2 className="text-xl font-semibold mb-4">Universities</h2>

      {universities.length === 0 ? (
        <p className="text-gray-400">Could not load universities. Is the API running?</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {universities.map((uni) => (
            <div
              key={uni.id}
              className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-400 font-medium">#{uni.ranking}</span>
                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                  {uni.city}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{uni.name}</h3>
              <ul className="text-sm text-gray-500 space-y-0.5">
                {uni.programs.map((p) => (
                  <li key={p}>· {p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
