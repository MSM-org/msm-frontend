import { useRef, useState } from 'react'
import { Link, NavLink, useMatch } from 'react-router'
import Brand from './Brand'
import Icon from '../Icon'
import MaterialSymbol from '../MaterialSymbol'
import { email, navigation, operationsPortalPath, phones } from './site'

const desktopLink = ({ isActive }) =>
  `border-b-2 py-2 text-sm font-semibold tracking-[0.25px] transition-colors ${isActive
    ? 'border-[#005CBC] text-white'
    : 'border-transparent text-[#D5E3FF] hover:text-white'}`

const mobileLink = ({ isActive }) =>
  `py-1 pl-3 text-sm font-semibold tracking-[0.25px] ${isActive
    ? 'border-l-2 border-[#005CBC] text-white'
    : 'text-[#D5E3FF] hover:text-white'}`

export default function Navbar() {
  const onContactPage = Boolean(useMatch('/contact'))
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const toggle = useRef(null)
  const closeMenu = () => setMobileMenuOpen(false)

  function handleKeyDown(event) {
    if (event.key === 'Escape' && mobileMenuOpen) {
      closeMenu()
      toggle.current?.focus()
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-[#0B2545] text-white border-b border-[#193151]" onKeyDown={handleKeyDown}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" onClick={closeMenu} className="flex min-w-0 max-w-full items-center gap-3 justify-self-start">
          <Brand size={36} truncate />
        </Link>
        <nav aria-label="Primary" className="hidden items-center justify-center gap-6 font-heading lg:flex">
          {navigation.map(({ label, to, end = true }) => (
            <NavLink key={to} to={to} end={end} className={desktopLink}>{label}</NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3 justify-self-end">
          <Link
            to={operationsPortalPath}
            onClick={closeMenu}
            className="hidden items-center justify-center gap-2 rounded-md border border-[#D5E3FF] px-4 py-2 font-heading text-sm/5 font-semibold tracking-[0.25px] whitespace-nowrap text-white transition-colors hover:bg-[#193151] sm:inline-flex"
          >
            <Icon name="login" className="size-4 shrink-0" />
            Operations Portal
          </Link>
          <button
            type="button"
            ref={toggle}
            className="btn btn-ghost btn-square size-10 rounded-md border border-[#193151] bg-transparent text-white hover:bg-[#193151] focus-visible:outline-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuOpen ? 'mobile-navigation' : undefined}
            onClick={() => setMobileMenuOpen(open => !open)}
          >
            <MaterialSymbol name={mobileMenuOpen ? 'close' : 'menu'} className="text-lg font-semibold" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#0B2545] bg-[#193151] px-6 py-2.5 font-heading text-[13px]/[18px] font-semibold tracking-[0.25px] sm:hidden">
        <a href={phones[0].href} className="inline-flex items-center gap-1.5 text-[#D5E3FF] hover:text-white">
          <MaterialSymbol name="call" className="text-base font-normal" /> Call
        </a>
        <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 text-[#D5E3FF] hover:text-white">
          <MaterialSymbol name="mail" className="text-base font-normal" /> Email
        </a>
        <Link to={onContactPage ? '#rfq-form' : '/contact'} reloadDocument={onContactPage} onClick={closeMenu} className="inline-flex items-center justify-center rounded-md bg-[#005CBC] px-3.5 py-1.5 text-white hover:bg-[#0B2545]">
          Request a Quote
        </Link>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-[#193151] bg-[#0B2545] px-6 py-4 lg:hidden">
          <nav aria-label="Mobile primary" className="flex flex-col gap-3 font-heading">
            {navigation.map(({ label, to, end = true }) => (
              <NavLink key={to} to={to} end={end} className={mobileLink} onClick={closeMenu}>{label}</NavLink>
            ))}
            <div className="border-t border-[#193151] pt-3 sm:hidden">
              <Link
                to={operationsPortalPath}
                onClick={closeMenu}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#D5E3FF] px-4 py-2.5 text-sm/5 font-semibold tracking-[0.25px] text-white transition-colors hover:bg-[#193151]"
              >
                <Icon name="login" className="size-4 shrink-0" />
                Operations Portal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
