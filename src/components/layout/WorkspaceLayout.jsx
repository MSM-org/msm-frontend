import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { useSession } from '../../auth/useSession'
import useSignOut from '../../auth/useSignOut'
import WorkspaceSidebar from './WorkspaceSidebar'

export default function WorkspaceLayout({ panel, links }) {
  const { user } = useSession()
  const { logout, leaving, error } = useSignOut()
  const visibleLinks = links.filter(link => !link.visibleTo || link.visibleTo(user.role))

  useEffect(() => {
    const previous = document.title
    document.title = `${panel} Panel — MSM Technical Services L.L.C`
    return () => { document.title = previous }
  }, [panel])

  if (leaving) return <main role="status" className="grid min-h-screen place-content-center bg-[#F5F7FA] text-[#0B2545]">Signing out…</main>

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FA] text-[#1B1B1E] lg:flex-row">
      <WorkspaceSidebar panel={panel} links={visibleLinks} onLogout={logout} />
      <main className="flex min-w-0 flex-1 flex-col">
        {error && <p role="alert">{error}</p>}
        <Outlet />
      </main>
    </div>
  )
}
