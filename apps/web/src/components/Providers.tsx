'use client'

import { SessionProvider } from 'next-auth/react'
import { createContext, useContext } from 'react'

const AuthEnabledContext = createContext(false)

export const useAuthEnabled = () => useContext(AuthEnabledContext)

export default function Providers({
  authEnabled,
  children,
}: {
  authEnabled: boolean
  children: React.ReactNode
}) {
  return (
    <AuthEnabledContext value={authEnabled}>
      {/* A null session keeps guest mode from polling the auth endpoint. */}
      <SessionProvider session={authEnabled ? undefined : null} refetchOnWindowFocus={authEnabled}>
        {children}
      </SessionProvider>
    </AuthEnabledContext>
  )
}
