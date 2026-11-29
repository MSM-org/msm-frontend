import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { signIn } from './authApi'
import { useSession } from './useSession'

export default function useSignIn({ operationPortal = false } = {}) {
  const { acceptLogin } = useSession()
  const location = useLocation()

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
        AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
        operationPortal,
      )

      if (controller.signal.aborted) return

      acceptLogin(user, location.key)
    } catch (err) {
      if (!controller.signal.aborted) {
        if (err.status === 401) setError('Check your username and password.')
        else if (err.status === 429) setError('Too many sign-in attempts. Please try again shortly.')
        else setError('Sign-in is temporarily unavailable. Please try again.')
      }
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  return { busy, message: error, submit }
}
