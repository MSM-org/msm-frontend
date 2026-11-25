import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { signIn } from '../auth/session'

export default function WorkspaceLogin() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const data = new FormData(event.currentTarget)
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setError('')
    try {
      const user = await signIn(data.get('email').trim(), data.get('password'), controller.signal)
      const home = `/${user.role}`
      const destinations = user.role === 'admin' ? ['/admin/projects', '/admin/staff'] : []
      navigate(destinations.includes(state?.from) ? state.from : home, { replace: true })
    } catch (err) {
      if (!controller.signal.aborted) setError(err instanceof TypeError || err instanceof SyntaxError ? 'The sign-in service is unavailable.' : err.message)
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F7FA] p-6">
      <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-5 rounded-md border border-[#C4C6CF] border-t-4 border-t-[#0B2545] bg-white p-8 text-[#0B2545]">
        <h1 className="font-heading text-2xl font-bold">Staff &amp; Admin Sign In</h1>
        <label className="flex flex-col gap-2 font-heading text-sm font-semibold">
          Email
          <input className="rounded border border-[#C4C6CF] p-3 font-sans font-normal" type="email" name="email" autoComplete="username" required />
        </label>
        <label className="flex flex-col gap-2 font-heading text-sm font-semibold">
          Password
          <input className="rounded border border-[#C4C6CF] p-3 font-sans font-normal" type="password" name="password" autoComplete="current-password" required />
        </label>
        {(error || state?.notice) && <p role="alert" className="text-sm text-[#44474E]">{error || state.notice}</p>}
        <button disabled={busy} className="btn h-auto rounded border-0 bg-[#0B2545] py-3 font-heading text-white hover:bg-[#193151] disabled:opacity-60">
          {busy ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </main>
  )
}
