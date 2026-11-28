import { createPath, Link, matchPath, Navigate, Outlet, useLocation } from 'react-router'
import { adminLoginPath, othersLogin } from './authApi'
import { useSession } from './useSession'
import useSignOut from './useSignOut'

function portalDestination(from, home) {
  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//')) return home

  try {
    const url = new URL(from, window.location.origin)
    if (url.origin === window.location.origin && matchPath(home + '/*', url.pathname)) {
      return createPath(url)
    }
  } catch {
    // Invalid history state falls back to the user's portal.
  }
  return home
}

function AccessDenied() {
  const { logout, leaving, error } = useSignOut()
  return (
    <div role="alert">
      <p>Your account does not have portal access.</p>
      <button type="button" onClick={logout} disabled={leaving}>{leaving ? 'Signing out…' : 'Logout'}</button>
      {error && <p>{error}</p>}
    </div>
  )
}

export default function WorkspaceGate({ guestOnly = false, requiredRole }) {
  const { status, user, retrySession } = useSession()
  const location = useLocation()

  if (status === 'checking') {
    return <p role="status">Checking your session…</p>
  }

  if (status === 'error') {
    return (
      <div role="alert">
        <p>We couldn’t check your session.</p>
        <button type="button" onClick={retrySession}>Try again</button>
      </div>
    )
  }

  if (status === 'forbidden') {
    return <AccessDenied />
  }

  if (status === 'guest') {
    if (guestOnly) return <Outlet />

    const loginPath = requiredRole === 'admin' ? adminLoginPath : othersLogin

    return (
      <Navigate
        to={loginPath}
        replace
        state={{ from: createPath(location) }}
      />
    )
  }

  const role = user?.role

  if (status !== 'authenticated' || (role !== 'admin' && role !== 'staff')) {
    return <AccessDenied />
  }

  const home = role === 'admin' ? '/admin' : '/staff'

  if (guestOnly) {
    return <Navigate to={portalDestination(location.state?.from, home)} replace />
  }

  if (role !== requiredRole) {
    return (
      <div role="alert">
        <p>You don’t have access to this portal.</p>
        <Link to={home}>Go to my portal</Link>
      </div>
    )
  }

  return <Outlet />
}
