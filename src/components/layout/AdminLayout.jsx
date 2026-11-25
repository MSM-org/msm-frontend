import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { signOut } from '../../auth/session'
import Icon from '../Icon'
import MaterialSymbol from '../MaterialSymbol'

const adminLinks = [
  { to: '/admin', icon: 'home', label: 'Home' },
  { to: '/admin/projects', icon: 'building', label: 'Projects' },
  { to: '/admin/staff', icon: 'groups', label: 'Staff' },
]
const staffLinks = [{ to: '/staff', icon: 'home', label: 'Home' }]
const row = 'flex items-center gap-3 rounded px-3 py-2.5 text-left font-heading text-sm font-semibold'
const inactive = 'text-[#D5E3FF] hover:bg-[#193151] hover:text-white'

function PanelNavigation({ links, closeMenu, logout }) {
  return (
    <>
      <nav aria-label="Workspace" className="flex flex-col gap-1.5 p-4">
        {links.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} end onClick={closeMenu} className={({ isActive }) =>
            `${row} border-l-2 ${isActive ? 'border-[#005CBC] bg-[#193151] text-white' : `border-transparent ${inactive}`}`
          }>
            <Icon name={icon} className="size-5" />{label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-1 border-t border-[#193151] p-4">
        <Link to="/" className={`${row} ${inactive}`}><Icon name="external" className="size-5" />View Public Site</Link>
        <button type="button" onClick={logout} className={`${row} ${inactive}`}><Icon name="logout" className="size-5" />Logout</button>
      </div>
    </>
  )
}

export default function AdminLayout({ staff = false }) {
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const toggle = useRef(null)
  const navigate = useNavigate()
  const links = staff ? staffLinks : adminLinks
  const panel = staff ? 'Staff' : 'Admin'
  useEffect(() => {
    const previous = document.title
    document.title = `${panel} Panel — MSM Technical Services L.L.C`
    return () => { document.title = previous }
  }, [panel])

  async function logout() {
    setLeaving(true)
    let notice
    try {
      await signOut()
    } catch {
      notice = 'Signed out on this device. Server logout could not be confirmed.'
    }
    navigate('/login', { replace: true, state: { notice } })
  }
  const menuProps = { links, closeMenu: () => setOpen(false), logout }
  const logo = <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="36" height="36" className="size-9 shrink-0 rounded bg-white" />

  if (leaving) return <main role="status" className="grid min-h-screen place-content-center bg-[#F5F7FA] text-[#0B2545]">Signing out…</main>
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FA] text-[#1B1B1E] lg:flex-row">
      <aside className="hidden min-h-screen justify-between border-r border-[#193151] bg-[#0B2545] text-white lg:flex lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex h-20 items-center gap-3 border-b border-[#193151] px-6">
          {logo}
          <div>
            <p className="font-heading text-sm font-semibold tracking-wide">MSM TECHNICAL</p>
            <p className="text-xs text-[#B1C7F0]">{panel} Panel</p>
          </div>
        </div>
        <PanelNavigation {...menuProps} />
      </aside>
      <header className="sticky top-0 z-50 border-b border-[#193151] bg-[#0B2545] text-white lg:hidden"
        onKeyDown={event => {
          if (event.key === 'Escape' && open) {
            setOpen(false)
            toggle.current?.focus()
          }
        }}>
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3 font-heading text-sm font-semibold tracking-wide uppercase">{logo} MSM {panel}</div>
          <button ref={toggle} type="button" aria-label="Toggle workspace navigation" aria-expanded={open} aria-controls={open ? 'workspace-menu' : undefined}
            onClick={() => setOpen(value => !value)} className="btn btn-square size-10 rounded border border-[#193151] bg-transparent text-white hover:bg-[#193151]">
            <MaterialSymbol name={open ? 'close' : 'menu'} className="text-xl" />
          </button>
        </div>
        {open && <div id="workspace-menu" className="border-t border-[#193151]"><PanelNavigation {...menuProps} /></div>}
      </header>
      <main className="flex min-w-0 flex-1 flex-col"><Outlet /></main>
    </div>
  )
}
