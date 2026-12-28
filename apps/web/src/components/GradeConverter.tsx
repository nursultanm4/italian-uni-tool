'use client'

import { useState } from 'react'
import { GRADE_SCALES, toItalianGrade } from '@/lib/grades'

const fieldClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-xs outline-hidden focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-100'

export default function GradeConverter() {
  const [scale, setScale] = useState(GRADE_SCALES[0])
  const [input, setInput] = useState('')
  const result = input === '' ? null : toItalianGrade(Number(input), scale)

  return (
    <div className="mb-4 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <h3 className="text-sm font-bold text-slate-900">Grade converter</h3>
        <p className="mt-1 text-sm text-slate-500">
          Estimate your average on the Italian 18–30 scale. Each university applies its own official
          conversion.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-medium text-slate-600">
            Your scale
            <select
              value={scale.id}
              onChange={(e) => {
                setScale(GRADE_SCALES.find((s) => s.id === e.target.value) ?? GRADE_SCALES[0])
                setInput('')
              }}
              className={fieldClass}
            >
              {GRADE_SCALES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-medium text-slate-600">
            Your average
            <input
              type="number"
              inputMode="decimal"
              min={scale.passing}
              max={scale.max}
              step={scale.step}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`${scale.passing} – ${scale.max}`}
              className={fieldClass}
            />
          </label>
        </div>
      </div>
      <output className="block rounded-xl bg-indigo-50 px-8 py-5 text-center md:min-w-48">
        <span className="block text-3xl font-bold text-indigo-600">{result ?? '—'}</span>
        <span className="mt-1 block text-xs text-slate-500">
          {input !== '' && result === null
            ? `Enter ${scale.passing} to ${scale.max}`
            : 'out of 30 (estimate)'}
        </span>
      </output>
    </div>
  )
}
