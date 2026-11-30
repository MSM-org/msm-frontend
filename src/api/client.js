const api = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

function resolveApiUrl(viewUrl, sameOrigin) {
  if (!viewUrl) return null
  const origin = new URL(api, window.location.href).origin
  try {
    const url = new URL(viewUrl, origin)
    return (!sameOrigin || url.origin === origin) && ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

export function documentUrl(path) {
  return resolveApiUrl(path, true)
}

export function projectImageUrl(url) {
  return resolveApiUrl(url, false)
}

export async function request(path, { method = 'GET', body, csrf, signal, credentials = 'include', fieldMessages = false } = {}) {
  const headers = { Accept: 'application/json' }
  const multipart = body instanceof FormData
  if (csrf) headers['X-CSRF-TOKEN'] = csrf
  if (body !== undefined && !multipart) headers['Content-Type'] = 'application/json'

  const response = await fetch(`${api}${path}`, {
    method, headers, signal,
    credentials,
    cache: 'no-store',
    body: multipart ? body : JSON.stringify(body),
  })
  if (!response.ok) {
    const error = new Error('The request failed. Please try again.')
    error.status = response.status
    if (response.status === 429) error.retryAfter = Number(response.headers.get('Retry-After'))
    if (response.status === 422) {
      const details = await response.json().catch(() => null)
      if (details?.errors && typeof details.errors === 'object') {
        error.errors = Object.fromEntries(Object.entries(details.errors).map(([field, messages]) => [
          field, fieldMessages && Array.isArray(messages) && messages.every(message => typeof message === 'string')
            ? messages : ['Check this field and try again.'],
        ]))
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

export async function writeWithCSRF(path, method, body, signal, options) {
  const csrf = await getCSRF(signal)
  return request(path, { ...options, method, body, csrf, signal })
}
