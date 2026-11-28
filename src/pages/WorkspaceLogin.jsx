import useSignIn from '../auth/useSignIn'

export default function WorkspaceLogin() {
  const { busy, message, submit } = useSignIn({ operationPortal: true })

  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F7FA] p-6">
      <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-5 rounded-md border border-[#C4C6CF] border-t-4 border-t-[#0B2545] bg-white p-8 text-[#0B2545]">
        <h1 className="font-heading text-2xl font-bold">Staff &amp; Admin Sign In</h1>
        <label className="flex flex-col gap-2 font-heading text-sm font-semibold">
          Username
          <input className="rounded border border-[#C4C6CF] p-3 font-sans font-normal" type="text" name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} required />
        </label>
        <label className="flex flex-col gap-2 font-heading text-sm font-semibold">
          Password
          <input className="rounded border border-[#C4C6CF] p-3 font-sans font-normal" type="password" name="password" autoComplete="current-password" required />
        </label>
        {message && <p role="alert" className="text-sm text-[#44474E]">{message}</p>}
        <button disabled={busy} className="btn h-auto rounded border-0 bg-[#0B2545] py-3 font-heading text-white hover:bg-[#193151] disabled:opacity-60">
          {busy ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </main>
  )
}
