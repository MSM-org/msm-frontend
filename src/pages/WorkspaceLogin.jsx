import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import useSignIn from '../auth/useSignIn'
import Icon from '../components/Icon'

const inputStyle = 'w-full rounded border border-[#C4C6CF] bg-white py-2.5 font-sans text-[#1B1B1E] focus:border-[#005CBC] focus:ring-2 focus:ring-[#005CBC]/20 focus:outline-none'
const labelStyle = 'font-heading text-sm font-medium text-[#0B2545]'

export default function WorkspaceLogin({ operationPortal = false }) {
  const portalName = operationPortal ? 'Operations' : 'Admin'
  const fieldPrefix = operationPortal ? 'staff' : 'admin'
  const [showPassword, setShowPassword] = useState(false)
  const { submit, busy, message } = useSignIn({ operationPortal })
  useEffect(() => {
    const previous = document.title
    document.title = `${portalName} Login — MSM Technical Services L.L.C`
    return () => { document.title = previous }
  }, [portalName])

  return (
    <div className="bg-white">
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B2545]/90 p-6 font-sans">
        <div className="w-full max-w-md overflow-hidden rounded-md border border-[#C4C6CF] bg-white">
          <header className="flex flex-col items-center gap-3 border-b border-[#193151] bg-[#0B2545] px-8 py-7 text-center text-white">
            <img src={import.meta.env.BASE_URL + 'favicon.svg'} width="44" height="44" alt="" className="size-11 rounded bg-white" />
            <h1 className="font-heading text-xl font-semibold tracking-wide uppercase">MSM Technical Services L.L.C</h1>
            <p className="font-label text-xs text-[#B1C7F0]">{portalName} Portal — Authorized Access Only</p>
          </header>
          <div className="flex flex-col gap-6 p-8">
            <form onSubmit={submit} aria-busy={busy} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${fieldPrefix}-username`} className={labelStyle}>Username</label>
                <input id={`${fieldPrefix}-username`} name="username" type="text" required autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder={`Enter ${fieldPrefix} username`} className={`${inputStyle} px-3.5`} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${fieldPrefix}-password`} className={labelStyle}>Password</label>
                <div className="relative flex items-center">
                  <input id={`${fieldPrefix}-password`} name="password" type={showPassword ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter password" className={`${inputStyle} pr-11 pl-3.5`} />
                  <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(value => !value)} className="absolute right-2.5 flex size-8 items-center justify-center rounded text-[#44474E] hover:text-[#0B2545]">
                    <Icon name={showPassword ? 'eye-off' : 'eye'} className="size-5" />
                  </button>
                </div>
              </div>
              {message && <p role="alert" className="text-sm text-[#44474E]">{message}</p>}
              <button type="submit" disabled={busy} className="btn inline-flex h-auto w-full items-center justify-center gap-2 rounded border-0 bg-[#0B2545] px-6 py-3 font-heading text-sm font-semibold text-white hover:bg-[#193151] disabled:opacity-60">
                <Icon name="login" className="size-5" />{busy ? 'Signing in…' : 'Sign In'}
              </button>
            </form>
            <div className="border-t border-[#C4C6CF] pt-4 text-center">
              <Link to="/" className="inline-flex items-center justify-center gap-1.5 font-heading text-sm font-medium text-[#005CBC] hover:text-[#0B2545]">
                <Icon name="arrow" className="size-4 rotate-180" />Return to Public Website
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
