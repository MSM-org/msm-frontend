import { useEffect, useRef, useState } from 'react'
import { signOut } from './authApi'
import { useSession } from './useSession'

export default function useSignOut() {
  const { finishLogout, retrySession, logoutUnconfirmed } = useSession()
  const [leaving, setLeaving] = useState(false)
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])

  async function logout() {
    if (pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setLeaving(true)
    try {
      await signOut(controller.signal)
      if (!controller.signal.aborted) finishLogout()
    } catch {
      if (!controller.signal.aborted) retrySession({ confirmLogout: true })
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setLeaving(false)
    }
  }

  return { logout, leaving, error: logoutUnconfirmed && 'Could not confirm logout. Please try again.' }
}
