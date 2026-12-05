import { Link, NavLink, useMatch } from 'react-router'
import Brand from './Brand'
import Icon from '../Icon'
import { email, navigation, operationsPortalPath, phones } from './site'

const footerLink = ({ isActive }) =>
  `border-y-2 border-t-transparent py-1.5 text-sm/5 font-semibold tracking-[0.25px] transition-colors ${isActive
    ? 'border-b-[#005CBC] text-white'
    : 'border-b-transparent text-[#D5E3FF] hover:text-white'}`

export default function Footer() {
  const onContactPage = Boolean(useMatch('/contact'))

  return (
    <footer className="bg-[#0B2545] text-white border-t border-[#193151]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 py-12 md:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-4 md:col-span-7">
          <Link to="/" className="flex max-w-full items-center gap-3 self-start">
            <Brand size={32} />
          </Link>
          <p className="max-w-xl text-pretty text-sm/[22px] text-[#D5E3FF]">
            MSM Technical Services L.L.C - HVAC, Ventilation, Plumbing, Electrical &amp; Technical Services in Dubai, UAE.
          </p>
        </div>
        <section className="flex min-w-0 flex-col gap-3 md:col-span-5">
          <h2 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">Contact Details</h2>
          <address className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm/[22px] text-[#D5E3FF] not-italic sm:grid-cols-2">
            <p>Dubai, United Arab Emirates</p>
            <p className="sm:col-span-2">
              Email: <a href={`mailto:${email}`} className="wrap-anywhere text-white underline hover:text-[#B1C7F0]">{email}</a>
            </p>
            <p className="sm:col-span-2">
              Phone: <a href={phones[0].href} className="whitespace-nowrap text-white hover:text-[#B1C7F0]">{phones[0].label}</a>
              {' / '}
              <a href={phones[1].href} className="whitespace-nowrap text-white hover:text-[#B1C7F0]">{phones[1].label}</a>
            </p>
          </address>
          <div className="mt-1 flex flex-wrap items-center gap-3 font-heading">
            <Link
              to={onContactPage ? '#rfq-form' : '/contact'}
              reloadDocument={onContactPage}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-transparent bg-[#005CBC] px-5 py-2.5 text-sm/5 font-semibold tracking-[0.25px] text-white transition-colors hover:bg-[#193151]"
            >
              <Icon name="quote" className="size-4 shrink-0" />
              Request a Quote
            </Link>
            <Link
              to={onContactPage ? '#contact-company' : '/contact'}
              reloadDocument={onContactPage}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D5E3FF] px-5 py-2.5 text-sm/5 font-semibold tracking-[0.25px] text-white transition-colors hover:bg-[#193151]"
            >
              <Icon name="mail" className="size-4 shrink-0" />
              Contact Us
            </Link>
          </div>
        </section>
      </div>
      <div className="border-t border-[#193151]">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 py-5">
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-heading">
            {navigation.map(({ label, to, end = true }) => (
              <NavLink key={to} to={to} end={end} className={footerLink}>{label}</NavLink>
            ))}
            <Link
              to={operationsPortalPath}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[#D5E3FF] px-4 text-sm/5 font-semibold tracking-[0.25px] whitespace-nowrap text-white transition-colors hover:bg-[#193151]"
            >
              <Icon name="login" className="size-4 shrink-0" />
              Operations Portal
            </Link>
          </nav>
          <p className="text-center text-sm/[22px] text-[#D5E3FF]">© 2026 MSM Technical Services L.L.C. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
