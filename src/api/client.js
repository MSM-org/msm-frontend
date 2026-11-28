const api = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
export async function request(path,{ method = 'GET', body, csrf, signal }= {}) {
    const headers={Accept:'application/json'};
    if (csrf) headers['X-CSRF-TOKEN'] = csrf
    if (body !== undefined) headers['Content-Type'] = 'application/json'
    const response= await fetch(`${api}${path}`,
        {
            method,
            headers,
            credentials: 'include',
            cache: 'no-store',
            signal,
            body: body === undefined ? undefined : JSON.stringify(body),
        }
    )
      if (!response.ok) {
    const details = await response.json().catch(() => ({}))
    const error = new Error(details.message || 'The request failed.')
    error.status = response.status
    throw error
  }

  if (response.status === 204) return null
  return response.json()

}

export async function getCSRF(signal)
{
    const {csrf_token}=await request('/auth/csrf',{signal});
    return csrf_token
}