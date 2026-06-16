'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'

export default function NavAuth() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-100" />
  }

  if (session) {
    return (
      <div className="flex items-center gap-3">
        {session.user?.image && (
          <Image
            src={session.user.image}
            alt={session.user.name ?? 'User avatar'}
            width={28}
            height={28}
            className="rounded-full ring-2 ring-slate-100"
          />
        )}
        <span className="hidden text-sm text-slate-700 sm:block">
          {session.user?.name?.split(' ')[0]}
        </span>
        <button
          onClick={() => signOut()}
          className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-600"
        >
          Sign out
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => signIn('google', { callbackUrl: '/#checklist' })}
      className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
    >
      Get started
    </button>
  )
}
