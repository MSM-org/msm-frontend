import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

export function useSession() {
  const session = useContext(AuthContext)

  if (session === null) {
    throw new Error('useSession must be used inside AuthProvider.')
  }

  return session
}