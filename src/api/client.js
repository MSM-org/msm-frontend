const api = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

export function documentUrl(viewUrl) {
  if (!viewUrl) return null
  const origin = new URL(api, window.location.href).origin
  try {
    const url = new URL(viewUrl, origin)
    return url.origin === origin && ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

export async function request(path, { method = 'GET', body, csrf, signal } = {}) {
  const headers = { Accept: 'application/json' }
  const multipart = body instanceof FormData
  if (csrf) headers['X-CSRF-TOKEN'] = csrf
  if (body !== undefined && !multipart) headers['Content-Type'] = 'application/json'

  const response = await fetch(`${api}${path}`, {
    method, headers, signal,
    credentials: 'include',
    cache: 'no-store',
    body: multipart ? body : JSON.stringify(body),
  })
  if (!response.ok) {
    const error = new Error('The request failed. Please try again.')
    error.status = response.status
    if (response.status === 422) {
      const details = await response.json().catch(() => null)
      if (details?.errors && typeof details.errors === 'object') {
        error.errors = Object.fromEntries(Object.keys(details.errors).map(field =>
          [field, ['Check this field and try again.']]
        ))
      }
    }
    throw error
  }
  if (response.status === 204) return null
  try {
    return await response.json()
  } catch {
    signal?.throwIfAborted()
    const error = new Error('The service returned an unreadable response. Please try again.')
    error.status = response.status
    throw error
  }
}

export async function getCSRF(signal) {
  const { csrf_token } = await request('/auth/csrf', { signal })
  return csrf_token
}
