import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Italian Uni Tool',
  description: 'Find your path to Italian universities',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
          <span className="font-semibold text-lg">🇮🇹 Italian Uni Tool</span>
        </nav>
        <main className="max-w-5xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  )
}
