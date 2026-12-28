'use client'

import Link from 'next/link'
import { useState } from 'react'
import NavAuth from './NavAuth'

const links = [
  { href: '/#universities', label: 'Universities' },
  { href: '/#checklist', label: 'Checklist' },
  { href: '/#requirements', label: 'Requirements' },
  { href: '/#portal', label: 'How to apply' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-xs backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 text-base font-bold text-slate-900">
          <span className="text-xl leading-none">🇮🇹</span>
          Italian Uni Tool
        </Link>
        <div className="flex items-center gap-4 sm:gap-7">
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-500 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-indigo-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <NavAuth />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-slate-100 px-4 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
