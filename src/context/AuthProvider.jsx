import { useCallback, useEffect, useRef, useState } from 'react'
import { AuthContext } from '../auth/useSession'
import { verifyAccount } from '../auth/authApi'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState({ status: 'checking', user: null })
  const pendingCheck = useRef(null)

  const checkAccount = useCallback((confirmLogout = false, loginLocationKey) => {
    pendingCheck.current?.abort()
    const controller = new AbortController()
    pendingCheck.current = controller
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)])

    return verifyAccount(signal).then(user => {
      if (controller.signal.aborted) return
      setSession(user === null
        ? { status: 'guest', user: null }
        : { status: 'authenticated', user, logoutUnconfirmed: confirmLogout, loginLocationKey })
    }, error => {
      if (controller.signal.aborted) return
      setSession({
        status: error.status === 403 ? 'forbidden' : 'error',
        user: null,
        logoutUnconfirmed: confirmLogout,
      })
    })
  }, [])

  useEffect(() => {
    checkAccount()
    return () => pendingCheck.current?.abort()
  }, [checkAccount])

  function acceptLogin(loginLocationKey) {
    setSession({ status: 'checking', user: null })
    return checkAccount(false, loginLocationKey)
  }

  const finishLogout = useCallback(() => {
    pendingCheck.current?.abort()
    setSession({ status: 'guest', user: null })
  }, [])

  function retrySession({ confirmLogout = false } = {}) {
    setSession({ status: 'checking', user: null })
    return checkAccount(confirmLogout)
  }

  return (
    <AuthContext.Provider value={{ ...session, acceptLogin, finishLogout, retrySession }}>
      {children}
    </AuthContext.Provider>
  )
}
