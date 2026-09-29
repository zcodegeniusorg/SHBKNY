import { $fetch, type FetchOptions } from 'ofetch'
import type { ApiErrorBody } from '~/types/auth'
import { clearStoredAuth, readStoredToken } from '~/utils/auth-storage'
import { useLoadingStore } from '~/stores/loading'

/**
 * Public runtime config, read on every call. `import.meta.env` never carries NUXT_PUBLIC_*
 * (Vite only exposes VITE_*), so reading it here made every production build call
 * http://localhost:8000. On the server, useRuntimeConfig() throws once the Nuxt context is
 * lost (after an await inside a store action); the same variables are then read from the
 * process environment, which is where the runtime config gets them from in the first place.
 */
function publicConfig(): { apiBase: string; spaCookie: boolean } {
  try {
    const config = useRuntimeConfig().public
    return { apiBase: config.apiBase, spaCookie: config.spaCookie === true }
  } catch (error) {
    if (import.meta.server) {
      return {
        apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'http://localhost:8000',
        spaCookie: process.env.NUXT_PUBLIC_SPA_COOKIE === 'true',
      }
    }
    throw error
  }
}

const AUTH_PATHS = [
  '/api/v1/auth/login',
  '/api/v1/auth/register',
  '/api/v1/auth/otp/',
  '/api/v1/auth/forgot-password',
  '/api/v1/auth/reset-password',
]

let lastSessionExpiredAt = 0

/**
 * Session expired on any authenticated path: clear localStorage auth and dispatch event.
 * Guard: (1) exclude /auth paths; (2) don't interact with requests without a token;
 * (3) only treat an actual 401 "unauthenticated" response as session expiry — any other
 * error (422/409/404/500) must NOT log the user out;
 * (4) don't interact if the stored token changed since request sent (old request from previous session
 * — unless after successful login, an old delayed request returns and re-logs us out);
 * (5) throttle to prevent clearing multiple times in quick succession.
 */
function handleUnauthorized(
  path: string,
  tokenUsed: string | null,
  error?: { response?: { status?: number }; data?: { errors?: { code?: string }[] } },
): void {
  if (!import.meta.client) {
    return
  }
  if (AUTH_PATHS.some((prefix) => path.startsWith(prefix))) {
    return
  }
  if (!tokenUsed) {
    return
  }
  const status = error?.response?.status
  const code = error?.data?.errors?.[0]?.code
  if (status !== 401 && code !== 'unauthenticated') {
    return
  }
  const now = Date.now()
  // If the stored token doesn't match the one used for the request, this is a stale request
  // from a previous session — don't clear the current auth state.
  if (readStoredToken() !== tokenUsed) {
    return
  }
  // Throttle: don't clear if less than 1.5s since last session expiry
  if (now - lastSessionExpiredAt < 1500) {
    return
  }
  // CRITICAL CHECK: Only clear auth if the user is actually NOT authenticated.
  // If there's a valid token in storage, something else is wrong — don't clear it.
  const currentToken = readStoredToken()
  if (currentToken && currentToken !== tokenUsed) {
    // Token exists but is different — this is a race condition from old request,
    // don't clear the current valid session
    return
  }
  // If we get here, the token matches and enough time has passed — clear auth
  lastSessionExpiredAt = now
  clearStoredAuth()
  window.dispatchEvent(new CustomEvent('shk:session-expired', { detail: { path } }))
}

function authHeaders(): Record<string, string> {
  const token = readStoredToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

function cookieAuthHeaders(spaCookie: boolean): Record<string, string> {
  if (!spaCookie || typeof document === 'undefined') {
    return {}
  }

  const xsrf = /(?:^|;\s*)XSRF-TOKEN=([^;]*)/.exec(document.cookie)?.[1]
  return xsrf ? { 'X-XSRF-TOKEN': decodeURIComponent(xsrf) } : {}
}

export async function api<T>(path: string, options: FetchOptions<'json'> = {}): Promise<T> {
  let loadingStore: any = null
  if (import.meta.client) {
    try {
      loadingStore = useLoadingStore()
    } catch {
      // Ignore if used outside setup/context
    }
  }

  const tokenUsed = readStoredToken()
  const { headers: optionHeaders, ...restOptions } = options
  const { apiBase, spaCookie } = publicConfig()

  return $fetch<T>(path, {
    baseURL: apiBase,
    headers: {
      Accept: 'application/json',
      ...authHeaders(),
      ...cookieAuthHeaders(spaCookie),
      ...(optionHeaders ?? {}),
    },
    credentials: spaCookie ? 'include' : 'omit',
    onRequest() {
      if (loadingStore) loadingStore.startRequest()
    },
    onResponse() {
      if (loadingStore) loadingStore.stopRequest()
    },
    onResponseError(error) {
      if (loadingStore) loadingStore.stopRequest()
      handleUnauthorized(path, tokenUsed, error)
    },
    onRequestError() {
      if (loadingStore) loadingStore.stopRequest()
    },
    ...restOptions,
  })
}

export async function fetchCsrfCookie(): Promise<void> {
  const { apiBase, spaCookie } = publicConfig()
  if (!spaCookie) {
    return
  }

  await $fetch<void>('/sanctum/csrf-cookie', {
    baseURL: apiBase,
    credentials: 'include',
  })
}

export class ShkHttpError extends Error {
  constructor(
    public code: string,
    message: string,
    public details: Record<string, string[]> = {},
    public status = 0,
  ) {
    super(message)
    this.name = 'ShkHttpError'
  }
}

export function mapFetchError(error: unknown): ShkHttpError {
  if (error instanceof ShkHttpError) {
    return error
  }

  const candidate = error as {
    response?: { status?: number }
    data?: { errors?: ApiErrorBody[] }
  }
  const first = candidate?.data?.errors?.[0]

  return new ShkHttpError(
    first?.code ?? 'request_failed',
    first?.message ?? 'تعذّر الاتصال بالخادم، حاول مجددًا.',
    first?.details ?? {},
    candidate?.response?.status ?? 0,
  )
}