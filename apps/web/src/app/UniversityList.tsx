'use client'

import { useEffect, useMemo, useState } from 'react'

export type University = {
  id: number
  name: string
  city: string
  region: string
  ranking: number
  founded?: number
  programs: string[]
  languageRequirement: string
  tuition: string
  tuitionFrom?: number
  website?: string
}

type SortKey = 'ranking' | 'tuition' | 'name'

const SORT_LABELS: Record<SortKey, string> = {
  ranking: 'Ranking',
  tuition: 'Tuition (low to high)',
  name: 'Name (A–Z)',
}

const STORAGE_KEY = 'iut.saved-universities'

function useSavedUniversities() {
  const [saved, setSaved] = useState<number[]>([])

  // Hydrate from localStorage on mount (client only).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setSaved(JSON.parse(raw))
    } catch {
      /* ignore malformed storage */
    }
  }, [])

  const toggle = (id: number) => {
    setSaved((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }

  return { saved, toggle }
}

export default function UniversityList({
  universities,
}: {
  universities: University[]
}) {
  const [query, setQuery] = useState('')
  const [program, setProgram] = useState<string | null>(null)
  const [sort, setSort] = useState<SortKey>('ranking')
  const [savedOnly, setSavedOnly] = useState(false)
  const { saved, toggle } = useSavedUniversities()

  const allPrograms = useMemo(() => {
    const set = new Set<string>()
    universities.forEach((u) => u.programs.forEach((p) => set.add(p)))
    return Array.from(set).sort()
  }, [universities])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = universities.filter((uni) => {
      if (savedOnly && !saved.includes(uni.id)) return false
      if (program && !uni.programs.includes(program)) return false
      if (!q) return true
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q) ||
        uni.region.toLowerCase().includes(q) ||
        uni.programs.some((p) => p.toLowerCase().includes(q))
      )
    })

    list = [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'tuition')
        return (a.tuitionFrom ?? Infinity) - (b.tuitionFrom ?? Infinity)
      return a.ranking - b.ranking
    })

    return list
  }, [universities, query, program, sort, savedOnly, saved])

  if (universities.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-400">
        <div className="mb-3 text-3xl">⚠️</div>
        <p className="text-sm font-medium">Could not load universities.</p>
        <p className="mt-1 text-xs text-slate-400">
          Is the API running on port 4000?
        </p>
      </div>
    )
  }

  const hasFilters = query || program || savedOnly

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city, program, or university…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-100"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm transition-colors duration-150 ${
              savedOnly
                ? 'border-amber-200 bg-amber-50 text-amber-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            <span aria-hidden>{savedOnly ? '★' : '☆'}</span>
            Saved
            {saved.length > 0 && (
              <span className="ml-0.5 rounded-full bg-amber-100 px-1.5 text-xs font-semibold text-amber-700">
                {saved.length}
              </span>
            )}
          </button>

          <label className="relative">
            <span className="sr-only">Sort universities</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm font-medium text-slate-600 shadow-sm outline-none transition-colors duration-150 hover:border-slate-300 focus:border-indigo-400"
            >
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  Sort: {SORT_LABELS[k]}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
        </div>
      </div>

      {/* Program filter chips */}
      <div className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setProgram(null)}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 ${
            program === null
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600'
          }`}
        >
          All programs
        </button>
        {allPrograms.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setProgram((cur) => (cur === p ? null : p))}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 ${
              program === p
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Result count */}
      <div className="mb-4 flex items-center justify-between text-sm text-slate-400">
        <span>
          {filtered.length}{' '}
          {filtered.length === 1 ? 'university' : 'universities'}
          {hasFilters ? ' found' : ''}
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setProgram(null)
              setSavedOnly(false)
            }}
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <div className="mb-2 text-2xl">🔍</div>
          <p className="text-sm font-medium text-slate-600">
            No universities match your filters.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Try a different program or clear your search.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((uni) => {
            const isSaved = saved.includes(uni.id)
            return (
              <div
                key={uni.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
              >
                {/* Top row */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-600">
                    #{uni.ranking} in Italy
                  </span>
                  <button
                    type="button"
                    onClick={() => toggle(uni.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Remove from saved' : 'Save university'}
                    className={`-mr-1 rounded-lg p-1 text-lg leading-none transition-colors duration-150 ${
                      isSaved
                        ? 'text-amber-400 hover:text-amber-500'
                        : 'text-slate-300 hover:text-amber-400'
                    }`}
                  >
                    {isSaved ? '★' : '☆'}
                  </button>
                </div>

                {/* Name */}
                <h3 className="text-sm font-bold leading-snug text-slate-900">
                  {uni.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {uni.city}, {uni.region}
                  {uni.founded ? ` · est. ${uni.founded}` : ''}
                </p>

                {/* Programs */}
                <div className="mb-4 mt-3 flex flex-wrap gap-1.5">
                  {uni.programs.map((p) => (
                    <span
                      key={p}
                      className={`rounded-md px-2 py-0.5 text-xs transition-colors ${
                        program === p
                          ? 'bg-indigo-100 font-medium text-indigo-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {p}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-auto space-y-1.5 border-t border-slate-100 pt-3.5">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-400">Language</span>
                    <span className="font-medium text-slate-700">
                      {uni.languageRequirement}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-400">Tuition</span>
                    <span className="font-medium text-slate-700">
                      {uni.tuition}
                    </span>
                  </div>
                </div>

                {uni.website && (
                  <a
                    href={uni.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    Visit website
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5h5v5m0-5L10 14M5 7v12h12"
                      />
                    </svg>
                  </a>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
