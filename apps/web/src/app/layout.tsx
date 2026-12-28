import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Providers from '@/components/Providers'
import { isAuthEnabled } from '@/lib/auth'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Italian Uni Tool — Study in Italy',
  description: 'A guide for Central Asian students applying to Italian universities.',
}

// Read settings per request, not at build time, so one image fits every environment.
export const dynamic = 'force-dynamic'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
        <Providers authEnabled={isAuthEnabled()}>
          <Header />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-100 bg-slate-50">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
              <span>© {new Date().getFullYear()} Italian Uni Tool</span>
              <span>Figures are indicative. Confirm them on each university’s website.</span>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  )
}
