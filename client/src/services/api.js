const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')

/**
 * Normalizes API error responses into an Error with .status and .message.
 */
export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

/**
 * Fetch wrapper configured for httpOnly cookie auth (credentials: 'include'),
 * AbortSignal forwarding, 15s request timeout, and normalized errors.
 */
export async function apiRequest(path, options = {}) {
  const { body, headers = {}, signal, timeoutMs = 15000, ...rest } = options
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`

  const controller = new AbortController()
  let timedOut = false

  const onExternalAbort = () => controller.abort()
  if (signal) {
    if (signal.aborted) {
      controller.abort()
    } else {
      signal.addEventListener('abort', onExternalAbort, { once: true })
    }
  }

  const timeoutId = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)

  const config = {
    credentials: 'include',
    signal: controller.signal,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    ...(body !== undefined ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}),
    ...rest,
  }

  let response
  try {
    response = await fetch(url, config)
  } catch (err) {
    if (err?.name === 'AbortError') {
      if (timedOut) {
        throw new ApiError('Request timed out', 408)
      }
      throw err
    }
    throw new ApiError('Network error, check your connection', 0)
  } finally {
    clearTimeout(timeoutId)
    if (signal) {
      signal.removeEventListener('abort', onExternalAbort)
    }
  }

  let data = null
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      data = await response.json()
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    const message =
      (data && typeof data.message === 'string' && data.message) ||
      response.statusText ||
      'Request failed'
    throw new ApiError(message, response.status, data)
  }

  return data
}
