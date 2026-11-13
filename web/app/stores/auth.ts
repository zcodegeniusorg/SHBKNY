import { defineStore } from 'pinia'
import type {
  ApiEnvelope,
  AuthUser,
  LoginPayload,
  LoginResult,
  OtpPayload,
  OtpPurpose,
  RegisterPayload,
  ResendOtpPayload,
  VerifyOtpPayload,
  VerifyOtpResult,
} from '~/types/auth'
import {
  clearStoredAuth,
  readStoredToken,
  readStoredUser,
  writeStoredToken,
  writeStoredUser,
} from '~/utils/auth-storage'
import { api, fetchCsrfCookie, mapFetchError } from '~/utils/http'
import { useCartStore } from '~/stores/cart'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(readStoredToken())
  const user = ref<AuthUser | null>(readStoredUser())
  const pendingPurpose = ref<OtpPurpose | null>(null)
  const pendingContact = ref<string | null>(null)
  const pendingTicket = ref<string | null>(null)
  const restoreId = ref(0)

  // Auto-restore from localStorage on client if token is null but stored
  // This runs at store creation to fix SSR hydration race condition
  if (import.meta.client && !token.value) {
    restoreId.value = Date.now()
    const stored = readStoredToken()
    if (stored) {
      token.value = stored
      user.value = readStoredUser()
    }
  }

  const isAuthenticated = computed(() => token.value !== null)

  const authHeaders = (): Record<string, string> => {
    if (import.meta.client && !token.value) {
      const stored = readStoredToken()
      if (stored) {
        token.value = stored
        user.value = readStoredUser()
      }
    }
    return token.value ? { Authorization: `Bearer ${token.value}` } : {}
  }

  function setAuthenticated(newToken: string, newUser: AuthUser) {
    token.value = newToken
    user.value = newUser
    writeStoredToken(newToken)
    writeStoredUser(newUser)
    // أعد سلة جديدة للمستخدم الحالي (لا تبقَ منتجات حساب سابق في ذاكرة الواجهة)
    try {
      const cart = useCartStore()
      cart.reset()
      // ما أضافه الزائر قبل الدخول يُنقل إلى سلة حسابه، ثم تُحدَّث السلة (#71)
      cart.mergeGuestCart().catch(() => cart.refresh().catch(() => {}))
    } catch {
      /* خارج سياق بينيا — تُقلَّع السلة لاحقًا عند فتحها */
    }
  }

  function clearAuth() {
    token.value = null
    user.value = null
    pendingTicket.value = null
    clearStoredAuth()
    try {
      useCartStore().reset()
    } catch {
      /* خارج سياق بينيا */
    }
  }

  /**
   * Re-hydrate from localStorage on the client. Needed because the SSR
   * payload (token: null, from the server where localStorage is absent)
   * otherwise overwrites the client state on every refresh.
   *
   * Also validates the stored token with the backend: if it returns 401
   * (invalid/expired — e.g. the DB was restored and the token no longer
   * exists), the stale session is cleared immediately instead of the user
   * appearing "logged in" until the first protected request fails.
   * Any non-401 error (network/backend down) keeps the session untouched.
   */
  async function restore(): Promise<void> {
    const storedToken = readStoredToken()
    if (!storedToken) {
      return
    }
    token.value = storedToken
    user.value = readStoredUser()
    try {
      const res = await api<ApiEnvelope<AuthUser>>('/api/v1/auth/me', { headers: authHeaders() })
      user.value = res.data
      writeStoredUser(res.data)
    } catch (e) {
      const err = mapFetchError(e)
      if (err.status === 401 || err.code === 'unauthenticated') {
        clearAuth()
      }
    }
  }

  /** Returns the OTP to verify, or null when the server signed the user in directly (testing phase, no SMS). */
  async function register(payload: RegisterPayload): Promise<OtpPayload | null> {
    await fetchCsrfCookie()
    const res = await api<ApiEnvelope<{ user: AuthUser; otp: OtpPayload | null; contact: string; token?: string }>>(
      '/api/v1/auth/register',
      { method: 'POST', body: payload },
    )
    if (res.data.token) {
      setAuthenticated(res.data.token, res.data.user)
      return null
    }
    pendingPurpose.value = 'register'
    pendingContact.value = payload.email ?? payload.phone ?? null
    return res.data.otp
  }

  async function login(payload: LoginPayload): Promise<LoginResult> {
    await fetchCsrfCookie()
    const res = await api<ApiEnvelope<LoginResult>>('/api/v1/auth/login', {
      method: 'POST',
      body: { ...payload, ...(payload.otp ? { otp: payload.otp } : {}) },
    })
    setAuthenticated(res.data.token, res.data.user)
    return res.data
  }

  async function verifyOtp(payload: VerifyOtpPayload): Promise<VerifyOtpResult> {
    await fetchCsrfCookie()
    const res = await api<ApiEnvelope<VerifyOtpResult>>('/api/v1/auth/otp/verify', {
      method: 'POST',
      body: payload,
    })
    const data = res.data

    if (data.mode === 'forgot_password') {
      pendingTicket.value = data.ticket
      return data
    }

    setAuthenticated(data.token, data.user)
    pendingPurpose.value = null
    pendingContact.value = null
    return data
  }

  async function resendOtp(payload: ResendOtpPayload): Promise<OtpPayload> {
    const res = await api<ApiEnvelope<{ otp: OtpPayload }>>('/api/v1/auth/otp/resend', {
      method: 'POST',
      body: payload,
    })
    pendingPurpose.value = payload.purpose
    pendingContact.value = payload.contact
    return res.data.otp
  }

  async function forgotPassword(email: string): Promise<void> {
    await api<ApiEnvelope<{ otp: OtpPayload | null; contact: string }>>('/api/v1/auth/forgot-password', {
      method: 'POST',
      body: { email },
    })
    pendingPurpose.value = 'forgot_password'
    pendingContact.value = email
  }

  async function resetPassword(ticket: string, password: string, password_confirmation: string): Promise<LoginResult> {
    const res = await api<ApiEnvelope<LoginResult>>('/api/v1/auth/reset-password', {
      method: 'POST',
      body: { ticket, password, password_confirmation },
    })
    setAuthenticated(res.data.token, res.data.user)
    pendingTicket.value = null
    return res.data
  }

  async function changePassword(
    current_password: string,
    password: string,
    password_confirmation: string,
  ): Promise<AuthUser> {
    const res = await api<ApiEnvelope<AuthUser>>('/api/v1/auth/change-password', {
      method: 'POST',
      body: { current_password, password, password_confirmation },
      headers: authHeaders(),
    })
    user.value = res.data
    writeStoredUser(res.data)
    return res.data
  }

  async function fetchMe(): Promise<AuthUser | null> {
    if (!token.value) {
      return null
    }
    try {
      const res = await api<ApiEnvelope<AuthUser>>('/api/v1/auth/me', { headers: authHeaders() })
      user.value = res.data
      writeStoredUser(res.data)
      return res.data
    } catch {
      // لا نمسح التوكن هنا — http.ts يعالج 401 بحرّاس أكثر دقةً
      // (يتحقق أن التوكن المُستخدَم في الطلب = التوكن الحالي المخزّن)
      return null
    }
  }

  async function logout(all = false): Promise<void> {
    try {
      if (token.value) {
        await api('/api/v1/auth/logout', { method: 'POST', body: { all }, headers: authHeaders() })
      }
    } finally {
      clearAuth()
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    pendingPurpose,
    pendingContact,
    pendingTicket,
    restore,
    register,
    login,
    verifyOtp,
    resendOtp,
    forgotPassword,
    resetPassword,
    changePassword,
    fetchMe,
    logout,
  }
})