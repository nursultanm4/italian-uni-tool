import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Italian Uni Tool — Study in Italy',
  description:
    'A guide for Central Asian students applying to Italian universities.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-white text-slate-900 min-h-screen flex flex-col">
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2.5 font-bold text-base">
              <span className="text-xl leading-none">🇮🇹</span>
              <span className="text-slate-900">Italian Uni Tool</span>
            </a>
            <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-slate-500">
              <a href="#universities" className="hover:text-indigo-600 transition-colors duration-150">
                Universities
              </a>
              <a href="#requirements" className="hover:text-indigo-600 transition-colors duration-150">
                Requirements
              </a>
              <a href="#portal" className="hover:text-indigo-600 transition-colors duration-150">
                Apply
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-100 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} Italian Uni Tool</span>
            <span>Made for Central Asian students dreaming of Italy.</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
