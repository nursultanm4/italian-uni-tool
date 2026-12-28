import Link from 'next/link'
import GoogleSignInButton from '@/components/GoogleSignInButton'
import { isAuthEnabled } from '@/lib/auth'

export default function LoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <div className="mb-4 text-4xl">🇮🇹</div>
        <h1 className="mb-2 text-xl font-bold text-slate-900">Sign in</h1>
        <p className="mb-8 text-sm text-slate-500">
          Keep a separate checklist for your account on this browser.
        </p>
        {isAuthEnabled() ? (
          <GoogleSignInButton />
        ) : (
          <p className="text-sm text-slate-500">
            Sign-in is not configured here. You can still use the{' '}
            <Link href="/#checklist" className="font-medium text-indigo-600">
              checklist
            </Link>{' '}
            as a guest.
          </p>
        )}
      </div>
    </div>
  )
}
