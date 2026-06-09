'use client'

import { useMemo, useState } from 'react'

export type University = {
  id: number
  name: string
  city: string
  region: string
  ranking: number
  programs: string[]
  languageRequirement: string
  tuition: string
}

export default function UniversityList({
  universities,
}: {
  universities: University[]
}) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return universities
    return universities.filter(
      (uni) =>
        uni.name.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q) ||
        uni.region.toLowerCase().includes(q) ||
        uni.programs.some((p) => p.toLowerCase().includes(q)),
    )
  }, [query, universities])

  if (universities.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-400">
        <div className="text-3xl mb-3">⚠️</div>
        <p className="text-sm font-medium">Could not load universities.</p>
        <p className="text-xs mt-1 text-slate-400">Is the API running on port 4000?</p>
      </div>
    )
  }

  return (
    <div>
      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <svg
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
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
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm outline-none transition-all duration-150 focus:border-indigo-400 focus:ring-3 focus:ring-indigo-100"
        />
      </div>

      {/* No results */}
      {filtered.length === 0 ? (
        <p className="text-sm text-slate-400">No universities match &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((uni) => (
            <div
              key={uni.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
            >
              {/* Top row */}
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-600">
                  #{uni.ranking}
                </span>
                <span className="text-xs text-slate-400">
                  {uni.city}, {uni.region}
                </span>
              </div>

              {/* Name */}
              <h3 className="mb-3 text-sm font-bold text-slate-900 leading-snug">
                {uni.name}
              </h3>

              {/* Programs */}
              <div className="mb-4 flex flex-wrap gap-1.5">
                {uni.programs.map((p) => (
                  <span
                    key={p}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                  >
                    {p}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-auto border-t border-slate-100 pt-3.5 space-y-1.5">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-slate-400">Language</span>
                  <span className="font-medium text-slate-700">{uni.languageRequirement}</span>
                </div>
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-slate-400">Tuition</span>
                  <span className="font-medium text-slate-700">{uni.tuition}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
