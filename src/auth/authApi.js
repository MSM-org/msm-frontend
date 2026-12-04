import { getCSRF, request } from '../api/client'
import { encryptLogin } from './encryptLogin'

export const adminLoginPath = '/MSMAdmin2627/login'
export const othersLogin = '/login'

export async function verifyAccount(signal) {
  try {
    const user = await request('/user', { signal })
    if (!user || typeof user !== 'object' || Array.isArray(user)) {
      throw new Error('The account response was invalid.')
    }
    return user
  } catch (error) {
    if (error.status === 401) return null
    throw error
  }
}

export async function signIn(credentials, signal, operationPortal) {
  const csrf = await getCSRF(signal)
  const ticket = await request('/auth/challenge', { method: 'POST', csrf, signal })
  const jwe = await encryptLogin(credentials, ticket)
  const path = operationPortal ? '/operations/login' : '/admin/login'
  const { user } = await request(path, {
    method: 'POST', body: { jwe }, csrf, signal,
  })
  return user
}

export async function signOut(signal) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const attemptSignal = AbortSignal.any([signal, AbortSignal.timeout(8000)])
    try {
      const csrf = await getCSRF(attemptSignal)
      await request('/logout', { method: 'POST', csrf, signal: attemptSignal })
      return
    } catch (error) {
      // Retry once with a fresh CSRF token.
      if (error.status !== 419 || attempt > 0) throw error
    }
  }
}
