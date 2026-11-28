import { useState } from 'react'
import { signOut } from './authApi'
import { useSession } from './useSession'

export default function useSignOut() {
  const { finishLogout } = useSession()
  const [leaving, setLeaving] = useState(false)
  const [error, setError] = useState('')

  async function logout() {
    if (leaving) return
    setLeaving(true)
    setError('')
    try {
      await signOut()
      finishLogout()
    } catch {
      setError('Could not confirm logout. Please try again.')
    } finally {
      setLeaving(false)
    }
  }

  return { logout, leaving, error }
}
