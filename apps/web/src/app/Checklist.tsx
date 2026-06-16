'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSession, signIn } from 'next-auth/react'

type ChecklistItem = {
  id: string
  label: string
  hint: string
}

type ChecklistGroup = {
  title: string
  items: ChecklistItem[]
}

const GROUPS: ChecklistGroup[] = [
  {
    title: 'Documents',
    items: [
      {
        id: 'transcript',
        label: 'Academic transcript & diploma',
        hint: 'Officially translated into English or Italian.',
      },
      {
        id: 'dov',
        label: 'Declaration of Value (DoV) or CIMEA statement',
        hint: 'Confirms your diploma is valid for Italian higher education.',
      },
      {
        id: 'passport',
        label: 'Valid passport',
        hint: 'Must stay valid for the whole study period.',
      },
    ],
  },
  {
    title: 'Tests & language',
    items: [
      {
        id: 'ielts',
        label: 'English certificate (IELTS / TOEFL)',
        hint: 'Most English programs ask for IELTS 6.0–6.5.',
      },
      {
        id: 'tolc',
        label: 'Admission test (TOLC / CISIA) if required',
        hint: 'Common for engineering, sciences, and economics.',
      },
    ],
  },
  {
    title: 'Application',
    items: [
      {
        id: 'motivation',
        label: 'Motivational letter',
        hint: 'Specific to the program and university.',
      },
      {
        id: 'portfolio',
        label: 'Portfolio (design / architecture / arts)',
        hint: 'Only for creative programs.',
      },
      {
        id: 'universitaly',
        label: 'Pre-enroll on Universitaly',
        hint: 'The national portal — required for the visa.',
      },
      {
        id: 'portal',
        label: 'Submit on the university portal',
        hint: 'Upload documents and pay the application fee.',
      },
    ],
  },
  {
    title: 'Visa & arrival',
    items: [
      {
        id: 'visa',
        label: 'Apply for a type-D study visa',
        hint: 'Book your consulate appointment early.',
      },
      {
        id: 'housing',
        label: 'Arrange housing & health insurance',
        hint: 'Many universities offer student housing support.',
      },
    ],
  },
]

const ALL_ITEMS = GROUPS.flatMap((g) => g.items)
const STORAGE_KEY = 'iut.checklist'

export default function Checklist() {
  const { data: session, status } = useSession()
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setDone(JSON.parse(raw))
    } catch {
      /* ignore malformed storage */
    }
    setHydrated(true)
  }, [])

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }

  const reset = () => {
    setDone({})
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
  }

  const completed = useMemo(
    () => ALL_ITEMS.filter((i) => done[i.id]).length,
    [done],
  )
  const total = ALL_ITEMS.length
  const percent = Math.round((completed / total) * 100)

  if (status === 'loading') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
        <div className="mx-auto h-4 w-32 animate-pulse rounded bg-slate-100" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <div className="mb-3 text-4xl">🔒</div>
        <h3 className="mb-2 text-base font-bold text-slate-900">
          Sign in to track your progress
        </h3>
        <p className="mb-6 text-sm text-slate-500">
          Your checklist is tied to your account so you never lose your progress.
        </p>
        <button
          onClick={() => signIn('google')}
          className="inline-flex items-center gap-2.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
            <path fill="currentColor" fillOpacity=".9" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="currentColor" fillOpacity=".9" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="currentColor" fillOpacity=".9" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="currentColor" fillOpacity=".9" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Sign in with Google
        </button>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Progress header */}
      <div className="border-b border-slate-100 bg-slate-50 p-5 sm:p-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Your progress
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {/* Avoid hydration mismatch: show neutral copy until hydrated */}
              {hydrated
                ? completed === total
                  ? 'All done — you’re ready to apply! 🎉'
                  : `${completed} of ${total} steps complete`
                : `${total} steps to complete`}
            </p>
          </div>
          <span className="text-2xl font-bold text-indigo-600">
            {hydrated ? percent : 0}%
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${hydrated ? percent : 0}%` }}
          />
        </div>
        {hydrated && completed > 0 && (
          <button
            type="button"
            onClick={reset}
            className="mt-3 text-xs font-medium text-slate-400 hover:text-slate-600"
          >
            Reset checklist
          </button>
        )}
      </div>

      {/* Groups */}
      <div className="divide-y divide-slate-100">
        {GROUPS.map((group) => (
          <div key={group.title} className="p-5 sm:p-6">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {group.title}
            </h4>
            <ul className="space-y-2">
              {group.items.map((item) => {
                const checked = !!done[item.id]
                return (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition-colors duration-150 hover:bg-slate-50">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden
                        className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-md border transition-colors duration-150 ${
                          checked
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && (
                          <svg
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </span>
                      <span>
                        <span
                          className={`block text-sm font-medium transition-colors ${
                            checked
                              ? 'text-slate-400 line-through'
                              : 'text-slate-800'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="block text-xs text-slate-400">
                          {item.hint}
                        </span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
