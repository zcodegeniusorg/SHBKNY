import type { AuthUser } from '~/types/auth'

const TOKEN_KEY = 'shbkny.auth.token'
const USER_KEY = 'shbkny.auth.user'

function storage(): Storage | null {
  if (typeof window === 'undefined') {
    return null
  }
  return window.localStorage
}

function read<T>(key: string): T | null {
  const value = storage()?.getItem(key)
  if (!value) {
    return null
  }
  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

export function readStoredToken(): string | null {
  return storage()?.getItem(TOKEN_KEY) ?? null
}

export function writeStoredToken(token: string | null): void {
  const store = storage()
  if (!store) {
    return
  }
  if (token === null) {
    store.removeItem(TOKEN_KEY)
  } else {
    store.setItem(TOKEN_KEY, token)
  }
}

export function readStoredUser(): AuthUser | null {
  return read<AuthUser>(USER_KEY)
}

export function writeStoredUser(user: AuthUser | null): void {
  const store = storage()
  if (!store) {
    return
  }
  if (user === null) {
    store.removeItem(USER_KEY)
  } else {
    store.setItem(USER_KEY, JSON.stringify(user))
  }
}

export function clearStoredAuth(): void {
  const store = storage()
  if (!store) {
    return
  }
  store.removeItem(TOKEN_KEY)
  store.removeItem(USER_KEY)
}