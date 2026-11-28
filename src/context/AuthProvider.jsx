import { useEffect, useRef, useState } from 'react'
import { AuthContext } from '../auth/useSession'
import { verifyAccount } from '../auth/authApi'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState({
    status: 'checking',
    user: null,
  })

  const [attempt, setAttempt] = useState(0)
  const pendingCheck = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    pendingCheck.current = controller

    async function restoreSession() {
      try {
        const user = await verifyAccount(controller.signal)

        if (controller.signal.aborted) return

        setSession({
          status: user ? 'authenticated' : 'guest',
          user,
        })
      } catch (error) {
        if (controller.signal.aborted) return

        setSession({
          status: error.status === 403 ? 'forbidden' : 'error',
          user: null,
        })
      }
    }

    restoreSession()
    return () => controller.abort()
  }, [attempt])

  function acceptLogin(user) {
    pendingCheck.current?.abort()
    setSession({ status: 'authenticated', user })
  }

  function finishLogout() {
    pendingCheck.current?.abort()
    setSession({ status: 'guest', user: null })
  }

  function retrySession() {
    pendingCheck.current?.abort()
    setSession({ status: 'checking', user: null })
    setAttempt(previous => previous + 1)
  }

  return (
    <AuthContext.Provider
      value={{ ...session, acceptLogin, finishLogout, retrySession }}
    >
      {children}
    </AuthContext.Provider>
  )
}