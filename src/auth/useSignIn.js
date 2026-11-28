import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { signIn } from './authApi'
import { useSession } from './useSession'

export default function useSignIn({ operationPortal = false } = {}) {
  const { acceptLogin } = useSession()
  const { state } = useLocation()

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const pending = useRef(null)

  useEffect(() => {
    return () => pending.current?.abort()
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return

    const data = new FormData(event.currentTarget)
    const controller = new AbortController()

    pending.current = controller
    setBusy(true)
    setError('')

    try {
      const user = await signIn(
        {
          user_name: data.get('username'),
          password: data.get('password'),
        },
        controller.signal,
        !operationPortal,
      )

      if (controller.signal.aborted) return

      acceptLogin(user)
    } catch (err) {
      if (!controller.signal.aborted) {
        const unavailable = err instanceof TypeError || err instanceof SyntaxError
        setError(unavailable ? 'The sign-in service is unavailable.' : err.message)
      }
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  return { busy, message: error || state?.notice, submit }
}
