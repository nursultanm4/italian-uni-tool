export type University = {
  id: number
  name: string
  city: string
  region: string
  ranking: number
  founded: number
  programs: string[]
  languageRequirement: string
  tuitionMin: number
  tuitionMax: number
  website: string
}

/** Returns null when the API cannot be reached, so the page can still render. */
export async function getUniversities(): Promise<University[] | null> {
  const apiUrl = process.env.API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${apiUrl}/api/universities`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) throw new Error(`API responded with ${res.status}`)
    const json: { data: University[] } = await res.json()
    return json.data
  } catch (error) {
    console.error('Failed to load universities', error)
    return null
  }
}

const euros = new Intl.NumberFormat('en-US')

export function formatEuros(amount: number) {
  return `€${euros.format(amount)}`
}
