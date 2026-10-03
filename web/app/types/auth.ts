export interface AuthUser {
  id: number
  name: string
  email: string | null
  phone: string | null
  email_verified_at: string | null
  phone_verified_at: string | null
  role: string
  /**
   * صاحب الحساب يملك ملف مشهور ⇒ تُعرض له روابط لوحة المشهور والحملات في
   * الـnavbar. المشهور قد يكون عميلاً في نفس الوقت، فالحقل بديل عن دور.
   */
  has_influencer_profile?: boolean
  is_active: boolean
  locale: string
  currency: string
  created_at: string
}

export interface OtpPayload {
  expires_in: number
  debug_code?: string
}

export interface LoginResult {
  user: AuthUser
  token: string
  token_type: 'Bearer'
}

export type VerifyOtpResult =
  | { mode: 'authenticated'; user: AuthUser; token: string; token_type: 'Bearer' }
  | { mode: 'forgot_password'; ticket: string }

export type OtpPurpose = 'register' | 'login' | 'forgot_password' | 'update_phone' | 'update_email'

export type RegisterPayload = {
  name: string
  email?: string
  phone?: string
  password: string
  password_confirmation: string
  consents?: {
    policy_key: string
    policy_version: string
    consent_type?: 'agreement' | 'rejection'
  }[]
}

export type LoginPayload = {
  identifier: string
  password: string
  otp?: string
}

export type VerifyOtpPayload = {
  purpose: OtpPurpose
  contact: string
  code: string
}

export type ResendOtpPayload = {
  purpose: OtpPurpose
  contact: string
}

export type ApiErrorBody = {
  code: string
  message: string
  details?: Record<string, string[]>
}

export interface ApiEnvelope<T> {
  data: T
  meta: Record<string, unknown>
  errors: ApiErrorBody[]
}

export interface ContactUpdateFlow {
  purpose: OtpPurpose
  contact: string
}