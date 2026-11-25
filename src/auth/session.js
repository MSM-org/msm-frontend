const api = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
const tokenKey = 'msm.workspace.token'

export function currentToken() {
  return sessionStorage.getItem(tokenKey)
}

export function clearSession() {
  sessionStorage.removeItem(tokenKey)
}

export async function verifyAccount(token, signal) {
  const response = await fetch(`${api}/user`, {
    headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
    cache: 'no-store',
    signal,
  })
  if ([401, 403].includes(response.status)) return null
  if (!response.ok) throw new Error('Unable to verify your session.')
  const user = await response.json()
  return user?.status === 'active' && ['admin', 'staff'].includes(user.role) ? user : null
}

export async function signIn(email, password, signal) {
  const response = await fetch(`${api}/login`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    signal,
  })
  if ([401, 422].includes(response.status)) throw new Error('Check your email and password.')
  if (!response.ok) throw new Error('The sign-in service is unavailable.')
  const { data: token } = await response.json()
  if (typeof token !== 'string' || !token) throw new Error('Unable to start a session.')
  const user = await verifyAccount(token, signal)
  if (!user) throw new Error('This account does not have workspace access.')
  sessionStorage.setItem(tokenKey, token)
  return user
}

export async function signOut() {
  const token = currentToken()
  clearSession()
  if (!token) return
  const response = await fetch(`${api}/logout`, {
    method: 'POST',
    headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok && response.status !== 401) throw new Error('Unable to confirm server logout.')
}
