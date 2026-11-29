import { createPath, matchPath, Navigate, Outlet, useLocation } from 'react-router'
import { adminLoginPath, othersLogin } from './authApi'
import { useSession } from './useSession'
import useSignOut from './useSignOut'
import Brand from '../components/layout/Brand'
import { directoryPath, isOperationsRole, managesDirectory } from '../config/staffConfig'

function portalDestination(from, home, role) {
  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//')) return home

  try {
    const url = new URL(from, window.location.origin)
    if (!managesDirectory(role) && matchPath(directoryPath(role) + '/*', decodeURIComponent(url.pathname))) return home
    if (url.origin === window.location.origin && matchPath(home + '/*', url.pathname)) {
      return createPath(url)
    }
  } catch {
    // Invalid history state falls back to the user's portal.
  }
  return home
}

const actionStyle = 'btn h-auto rounded border-0 bg-[#0B2545] px-6 py-3 font-heading text-white hover:bg-[#193151] disabled:opacity-60'

function PortalMessage({ title, children }) {
  return (
    <main className="grid min-h-svh place-items-center bg-[#F5F7FA] p-6 text-[#0B2545]">
      <section className="w-full max-w-md overflow-hidden rounded-md border border-[#C4C6CF] bg-white">
        <header className="flex items-center gap-3 bg-[#0B2545] px-6 py-5 text-white">
          <Brand size={36} />
        </header>
        <div className="space-y-5 p-6">
          <h1 role="alert" className="font-heading text-2xl font-semibold">{title}</h1>
          {children}
        </div>
      </section>
    </main>
  )
}

function AccessDenied() {
  const { logout, leaving, error } = useSignOut()
  return (
    <PortalMessage title="Access denied">
      {error && <p role="alert">{error}</p>}
      <button className={actionStyle} type="button" onClick={logout} disabled={leaving}>{leaving ? 'Signing out…' : 'Logout'}</button>
    </PortalMessage>
  )
}

export default function WorkspaceGate({ guestOnly = false, requiredRole }) {
  const { status, user, retrySession, loginLocationKey, logoutUnconfirmed } = useSession()
  const location = useLocation()

  if (status === 'checking') {
    return (
      <main className="grid min-h-svh place-items-center bg-[#F5F7FA] text-[#0B2545]">
        <div role="status">
          <span aria-hidden="true" className="loading loading-spinner loading-lg" />
          <span className="sr-only">Loading</span>
        </div>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <PortalMessage title="Unable to load this page.">
        {logoutUnconfirmed && <p>Could not confirm logout.</p>}
        <button className={actionStyle} type="button" onClick={() => retrySession({ confirmLogout: logoutUnconfirmed })}>Try again</button>
      </PortalMessage>
    )
  }

  if (status === 'forbidden' || user?.status === 'inactive') {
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
  const portalRole = isOperationsRole(role) ? 'staff' : role

  if (status !== 'authenticated' || (portalRole !== 'admin' && portalRole !== 'staff')) {
    return <AccessDenied />
  }

  const home = role === 'admin' ? '/admin' : '/staff'

  if (guestOnly) {
    const from = loginLocationKey === location.key ? location.state?.from : null
    return <Navigate to={portalDestination(from, home, role)} replace />
  }

  if (portalRole !== requiredRole) {
    return <Navigate to={home} replace />
  }

  return <Outlet />
}
