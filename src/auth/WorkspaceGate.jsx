import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { clearSession, currentToken, verifyAccount } from './session'

function SessionCheck({ role, from }) {
  const token = currentToken()
  const [result, setResult] = useState({ status: 'checking' })
  useEffect(() => {
    if (!token) return
    const controller = new AbortController()
    let checking = false
    async function check() {
      if (checking) return
      checking = true
      try {
        const user = await verifyAccount(token, controller.signal)
        if (controller.signal.aborted || token !== currentToken()) return
        if (!user) clearSession()
        setResult({ status: 'verified', user })
      } catch {
        if (!controller.signal.aborted) setResult({ status: 'unavailable' })
      } finally {
        checking = false
      }
    }
    check()
    const interval = window.setInterval(check, 60000)
    window.addEventListener('focus', check)
    return () => {
      controller.abort()
      window.clearInterval(interval)
      window.removeEventListener('focus', check)
    }
  }, [token])

  if (!token || (result.status === 'verified' && !result.user)) {
    return <Navigate to="/login" replace state={{ from }} />
  }
  if (result.status !== 'verified') {
    return (
      <main className="grid min-h-screen place-content-center gap-4 bg-[#F5F7FA] p-6 text-center text-[#0B2545]">
        <p role="status">{result.status === 'checking' ? 'Checking your session…' : 'Unable to verify your session.'}</p>
        {result.status === 'unavailable' && <button className="underline" onClick={() => window.location.reload()}>Try again</button>}
      </main>
    )
  }
  if (result.user.role !== role) return <Navigate to={`/${result.user.role}`} replace />
  return <Outlet />
}

export default function WorkspaceGate({ role }) {
  const { pathname } = useLocation()
  return <SessionCheck key={pathname} role={role} from={pathname} />
}
